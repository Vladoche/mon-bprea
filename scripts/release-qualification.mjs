import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const workflows = '.github/workflows/';
const checks = [
  { workflow: 'quality.yml', job: 'unit-integration', steps: [
    'Vérifier les tests unitaires et d’intégration', 'Vérifier le SDK navigateur verrouillé',
    'Vérifier le contenu, les liens et le rendu de la notice publique',
    'Vérifier la réutilisation des preuves de publication',
  ] },
  { workflow: 'quality.yml', job: 'e2e', steps: ['Vérifier les parcours navigateur'] },
  { workflow: 'quality.yml', job: 'ui-performance-lab', steps: [
    'Capturer la comparaison transversale pour revue', 'Comparer les mesures de laboratoire',
  ], artifact: run => `ui-performance-lab-${run.id}-${run.run_attempt}` },
  { workflow: 'auth-security.yml', job: 'supabase-security', steps: [
    'Démarrer une stack Supabase locale isolée', 'Vérifier les privilèges PostgreSQL avec pgTAP',
    'Vérifier Auth, RLS, backends et Chromium (expiration réelle chevauchée)',
  ] },
  { workflow: 'admin-windows.yml', job: 'admin-windows', steps: [
    'Tester et publier l’exécutable autonome sans secret PROD',
  ], artifact: (_run, tested) => `MonBPREAAdmin-2.3-win-x64-${tested}` },
];
const shaPattern = /^[a-f0-9]{40}$/;
const workflowFile = run => run.path?.split('@')[0];

function includesInput(check, path) {
  if (path.startsWith(workflows)) {
    return path === workflows + check.workflow
      || (check.job === 'unit-integration' && path === workflows + 'deploy.yml');
  }
  // Keep the publishable notice and the policy/fixtures exercised by tests.
  if (path.endsWith('.md') && !path.startsWith('docs/rgpd/') &&
      (path.startsWith('docs/') || ['AGENTS.md', 'README.md', 'CHANGELOG.md'].includes(path))) return false;
  if (path.startsWith('.agents/')) return false;
  if (check.job === 'unit-integration') return !path.startsWith('tests/e2e/');
  // SDK, shared test helpers, migrations, tooling and locked dependencies remain in scope.
  return !/^tests\/(?:unit|integration)\//.test(path)
    && (check.job === 'e2e' || !path.startsWith('tests/e2e/'));
}

function difference(check, tested, candidate) {
  return [...new Set([...tested.keys(), ...candidate.keys()])]
    .filter(path => includesInput(check, path) && tested.get(path) !== candidate.get(path));
}

function testedSha(run) {
  return /^Qualification ([a-f0-9]{40})$/.exec(run.display_title ?? '')?.[1];
}

function verifiedCheckout(run, commit) {
  if (run.event === 'workflow_dispatch') return commit.sha === run.head_sha;
  return run.event === 'pull_request' && commit.parents.length === 2
    && commit.parents[1].sha === run.head_sha
    && (!run.pull_requests?.length || run.pull_requests.some(pr => pr.base.ref === 'main'));
}

export async function qualify(api, candidate, { runIds = [], admin = false } = {}) {
  const cached = new Map();
  const read = path => {
    if (!cached.has(path)) cached.set(path, api(path, { optional: true }));
    return cached.get(path);
  };
  const tree = async sha => {
    const data = await read(`/git/trees/${sha}?recursive=1`);
    if (!data || data.truncated) return null;
    return new Map(data.tree.filter(entry => entry.type !== 'tree')
      .map(entry => [entry.path, `${entry.mode}:${entry.sha}`]));
  };
  const commit = sha => read(`/git/commits/${sha}`);
  const target = await commit(candidate);
  if (!target || target.sha !== candidate) throw new Error('Commit candidat introuvable.');
  const targetTree = await tree(target.tree.sha);
  if (!targetTree) throw new Error('Arbre du candidat indisponible ou tronqué.');
  const selected = admin ? checks : checks.filter(check => check.job !== 'admin-windows');
  const explicit = await Promise.all(runIds.map(id => read(`/actions/runs/${id}`)));

  async function qualifyWorkflow(workflow) {
    const wanted = selected.filter(check => check.workflow === workflow);
    const recent = await read(`/actions/workflows/${workflow}/runs?per_page=20&status=completed`);
    const runs = [...new Map([...(recent?.workflow_runs ?? []), ...explicit.filter(Boolean)]
      .filter(run => workflowFile(run) === workflows + workflow)
      .map(run => [run.id, run])).values()].sort((a, b) => b.id - a.id);
    const found = new Map();
    const gaps = new Map();

    for (const run of runs) {
      if (found.size === wanted.length) break;
      const tested = testedSha(run);
      if (!tested || run.status !== 'completed') continue;
      const source = await commit(tested);
      if (!source || !verifiedCheckout(run, source)) continue;
      const testedTree = source.tree.sha === target.tree.sha ? targetTree : await tree(source.tree.sha);
      if (!testedTree) continue;
      const equivalent = wanted.filter(check => {
        if (found.has(check.job)) return false;
        const changes = difference(check, testedTree, targetTree);
        if (changes.length && !gaps.has(check.job)) gaps.set(check.job, {
          reason: 'Entrées modifiées', changedCount: changes.length, paths: changes.slice(0, 8), runId: run.id,
        });
        return changes.length === 0;
      });
      if (!equivalent.length) continue;
      const jobs = await read(`/actions/runs/${run.id}/attempts/${run.run_attempt}/jobs?per_page=100`);
      for (const check of equivalent) {
        const job = jobs?.jobs.find(entry => entry.name === check.job);
        const info = { runId: run.id, jobId: job?.id, attempt: run.run_attempt, tested, tree: source.tree.sha,
          url: job?.html_url ?? run.html_url };
        if (!job || job.conclusion === 'skipped') {
          gaps.set(check.job, { ...info, reason: 'Contrôle absent ou ignoré' });
          continue;
        }
        if (job.status !== 'completed' || job.conclusion !== 'success') {
          found.set(check.job, { ...info, status: 'failed', reason: job.conclusion ?? job.status });
          continue;
        }
        if (!check.steps.every(name => job.steps?.some(step => step.name === name && step.conclusion === 'success'))) {
          found.set(check.job, { ...info, status: 'missing', reason: 'Étape requise absente, ignorée ou échouée' });
          continue;
        }
        if (check.artifact) {
          const artifacts = await read(`/actions/runs/${run.id}/artifacts?per_page=100`);
          const artifact = artifacts?.artifacts.find(entry => entry.name === check.artifact(run, tested) &&
            !entry.expired && entry.size_in_bytes > 0 && Date.parse(entry.created_at) >= Date.parse(job.started_at));
          if (!artifact) {
            gaps.set(check.job, { ...info, reason: 'Artefact requis indisponible pour cette tentative' });
            continue;
          }
          info.artifactId = artifact.id;
        }
        found.set(check.job, { ...info, status: tested === candidate ? 'ci' : 'reused' });
      }
    }
    return wanted.map(check => ({ control: check.job,
      ...(found.get(check.job) ?? { status: 'missing', ...gaps.get(check.job) }) }));
  }

  const controls = (await Promise.all([...new Set(selected.map(check => check.workflow))]
    .map(qualifyWorkflow))).flat();
  const passed = controls.filter(entry => ['ci', 'reused'].includes(entry.status)).length;
  const verdict = passed === controls.length ? 'sufficient'
    : !passed || controls.some(entry => entry.status === 'failed') ? 'insufficient' : 'partial';
  return { candidate, tree: target.tree.sha, environment: 'GitHub Actions', controls, verdict };
}

export function githubApi(repository, token) {
  if (!/^[\w.-]+\/[\w.-]+$/.test(repository) || !token) throw new Error('Dépôt GitHub ou GH_TOKEN manquant.');
  return async (path, { optional } = {}) => {
    const response = await fetch(`https://api.github.com/repos/${repository}${path}`, {
      headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28' }, signal: AbortSignal.timeout(15_000),
    });
    if (response.status === 404 && optional) return null;
    if (!response.ok) throw new Error(`Lecture des preuves GitHub impossible (${response.status}, ${path}).`);
    return response.json();
  };
}

async function main(args) {
  const runIds = [];
  let candidate;
  let admin = false;
  while (args.length) {
    const flag = args.shift();
    if (flag === '--candidate' && shaPattern.test(args[0])) candidate = args.shift();
    else if (flag === '--run' && /^\d+$/.test(args[0])) runIds.push(args.shift());
    else if (flag === '--admin') admin = true;
    else throw new Error(`Argument invalide : ${flag}`);
  }
  candidate ??= execFileSync('git', ['rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();
  const report = await qualify(githubApi(process.env.GITHUB_REPOSITORY ?? 'Vladoche/mon-bprea', process.env.GH_TOKEN),
    candidate, { runIds, admin });
  console.log(JSON.stringify(report, null, 2));
  if (report.verdict !== 'sufficient') process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).catch(error => { console.error(error.message); process.exitCode = 1; });
}
