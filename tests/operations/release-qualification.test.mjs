import assert from 'node:assert/strict';
import test from 'node:test';
import { qualify } from '../../scripts/release-qualification.mjs';

const [candidate, tested, head, base, oldTree, nextTree] = ['a', 'b', 'c', 'd', 'e', 'f'].map(s => s.repeat(40));
const job = (name, labels) => ({ name, status: 'completed', conclusion: 'success', started_at: '2026-12-03T11:00:00Z',
  steps: labels.map(name => ({ name, conclusion: 'success' })) });
const quality = () => [
  job('unit-integration', ['Vérifier les tests unitaires et d’intégration', 'Vérifier le SDK navigateur verrouillé',
    'Vérifier le contenu, les liens et le rendu de la notice publique', 'Vérifier la réutilisation des preuves de publication']),
  job('e2e', ['Vérifier les parcours navigateur']),
  job('ui-performance-lab', ['Capturer la comparaison transversale pour revue', 'Comparer les mesures de laboratoire']),
];
const security = () => [job('supabase-security', ['Démarrer une stack Supabase locale isolée',
  'Vérifier les privilèges PostgreSQL avec pgTAP', 'Vérifier Auth, RLS, backends et Chromium (expiration réelle chevauchée)'])];
const entries = paths => ({ tree: Object.entries(paths).map(([path, sha]) => ({ path, sha, type: 'blob', mode: '100644' })) });

function fixture({ change = {}, sameSha = false, changeJobs = () => {}, artifact = true, withAuth = true, mismatch = false } = {}) {
  const paths = { 'assets/app.js': 'a', 'package-lock.json': 'b', 'tests/playwright.config.js': 'c',
    'docs/developpement/ETAT-DU-PROJET.md': 'd', 'tests/e2e/ux.spec.js': 'e' };
  const target = Object.keys(change).length ? nextTree : oldTree;
  const run = (id, name) => ({ id, path: '.github/workflows/' + name + '.yml', status: 'completed',
    event: sameSha ? 'workflow_dispatch' : 'pull_request', run_attempt: 2,
    display_title: 'Qualification ' + (sameSha ? candidate : tested), head_sha: sameSha ? candidate : mismatch ? base : head,
    pull_requests: [{ base: { ref: 'main' } }] });
  const jobs = quality();
  const auth = security();
  changeJobs(jobs, auth);
  const responses = {
    ['/git/commits/' + candidate]: { sha: candidate, tree: { sha: target }, parents: [] },
    ['/git/commits/' + tested]: { sha: tested, tree: { sha: oldTree }, parents: [{ sha: base }, { sha: head }] },
    ['/git/trees/' + oldTree + '?recursive=1']: entries(paths),
    ['/git/trees/' + nextTree + '?recursive=1']: entries({ ...paths, ...change }),
    '/actions/workflows/quality.yml/runs?per_page=20&status=completed': { workflow_runs: [run(7, 'quality')] },
    '/actions/workflows/auth-security.yml/runs?per_page=20&status=completed': { workflow_runs: withAuth ? [run(8, 'auth-security')] : [] },
    '/actions/runs/7/attempts/2/jobs?per_page=100': { jobs },
    '/actions/runs/8/attempts/2/jobs?per_page=100': { jobs: auth },
    '/actions/runs/7/artifacts?per_page=100': { artifacts: [{ name: 'ui-performance-lab-7-2',
      id: 21, expired: !artifact, size_in_bytes: 300, created_at: '2026-12-03T11:22:00Z' }] },
  };
  const requests = [];
  return { requests, run: () => qualify(async path => { requests.push(path); return responses[path] ?? null; }, candidate) };
}

test('réutilise la PR quand les SHA diffèrent et que les arbres sont identiques', async () => {
  const { requests, run } = fixture();
  const result = await run();
  assert.equal(result.verdict, 'sufficient');
  assert.ok(result.controls.every(check => check.status === 'reused'));
  assert.equal(requests.filter(path => path.startsWith('/git/trees/')).length, 1);
});

test('qualifie le SHA exact sur un lancement complémentaire', async () => {
  const result = await fixture({ sameSha: true }).run();
  assert.ok(result.controls.every(check => check.status === 'ci'));
});

test('un écart documentaire réutilise la qualification fonctionnelle', async () => {
  const result = await fixture({ change: { 'docs/developpement/ETAT-DU-PROJET.md': 'changed' } }).run();
  assert.equal(result.verdict, 'sufficient');
});

for (const path of ['assets/app.js', 'package-lock.json', 'tests/playwright.config.js', 'supabase/migrations/new.sql']) {
  test('invalide les preuves dépendant de ' + path, async () => {
    const result = await fixture({ change: { [path]: 'changed' } }).run();
    assert.equal(result.verdict, 'insufficient');
    assert.ok(result.controls.some(check => check.paths?.includes(path)));
  });
}

test('une modification du scénario E2E laisse les autres suites applicables', async () => {
  const result = await fixture({ change: { 'tests/e2e/ux.spec.js': 'changed' } }).run();
  assert.equal(result.verdict, 'partial');
  assert.deepEqual(result.controls.filter(check => check.status === 'missing').map(check => check.control), ['e2e']);
});

test('un job échoué ne qualifie pas le candidat', async () => {
  const result = await fixture({ changeJobs: jobs => { jobs[1].conclusion = 'failure'; } }).run();
  assert.equal(result.verdict, 'insufficient');
  assert.equal(result.controls[1].status, 'failed');
});

test('un job ignoré ou une étape ignorée laisse un complément', async () => {
  const result = await fixture({ changeJobs: jobs => {
    jobs[0].conclusion = 'skipped';
    jobs[1].steps[0].conclusion = 'skipped';
  } }).run();
  assert.equal(result.verdict, 'partial');
  assert.deepEqual(result.controls.slice(0, 2).map(check => check.status), ['missing', 'missing']);
});

test('un artefact expiré ou une preuve Auth absente bloquent la publication', async () => {
  const result = await fixture({ artifact: false, withAuth: false }).run();
  assert.equal(result.verdict, 'partial');
  assert.deepEqual(result.controls.slice(-2).map(check => check.status), ['missing', 'missing']);
  assert.match(result.controls.at(-2).reason, /Artefact/);
});

test('le SHA déclaré doit correspondre au commit de l’événement', async () => {
  const result = await fixture({ mismatch: true }).run();
  assert.equal(result.verdict, 'insufficient');
  assert.ok(result.controls.every(check => check.status === 'missing'));
});
