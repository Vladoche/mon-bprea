import { mkdtemp, readFile, realpath, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { chromium, expect, test } from '@playwright/test';
import { annualPlan, caseStage, stepsForCase } from '../../assets/accounting-case-evaluation.js';
import { draftArchive, newDraft } from '../../assets/accounting-draft-store.js';
import { exerciseFields } from '../../assets/accounting-evaluation.js';
import { generateExercise } from '../../assets/accounting-exercises.js';
import { generateAnnualCase } from '../../assets/accounting-scenarios.js';
import { accountingQuizzes } from '../../assets/content-uc4-quiz.js';
import { capture, textContrasts } from '../helpers/ui-review.js';
import { accounts, createCourseQuizAPI } from './course-quiz-api.js';

const prefix = '/mon-bprea/';
const training = prefix + 'comptabilite.html';
const annualPath = training + '?mode=cas';
const heading = page => page.locator('#annual-step-heading');
const saveStatus = page => page.locator('[data-case-save]');
const feedback = page => page.locator('[data-case-result]');
const drafts = page => page.locator('[data-drafts]');
const input = cents => (cents / 100).toFixed(2).replace('.', ',');
const saved = page => expect(saveStatus(page)).toHaveText('Brouillon enregistré sur cet appareil.');

async function openLegacy(page, draft) {
  const scope = JSON.stringify(['visitor', new URL(page.url()).origin, prefix]);
  await page.locator('[data-case-import]').setInputFiles({ name: 'cas-v1.json', mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(draftArchive(draft, scope))) });
  await saved(page);
}

async function start(page, seed, level = '0', farm = 'maraichage') {
  await page.getByLabel('Type d’exploitation').selectOption(farm);
  await page.getByLabel('Difficulté du cas').selectOption(level);
  await page.getByLabel('Numéro de variante').fill(String(seed));
  await page.getByRole('button', { name: 'Générer le cas' }).click();
  await expect(heading(page)).toHaveText('Inventaire initial');
}

async function fillFields(page, stage, draft) {
  for (const field of exerciseFields(stage)) {
    const raw = field.answer === null ? 'NC' : ['money', 'ratio'].includes(field.kind) ? input(field.answer) : String(field.answer);
    const control = page.locator(`#answer-${field.id}`);
    if (field.kind === 'choice') await control.selectOption(raw);
    else await control.fill(raw);
    if (draft) draft.fields[field.id] = raw;
  }
}

async function fillJournals(page, journals, draft) {
  for (const [index, entry] of (journals ?? []).entries()) {
    const form = page.locator(`[data-journal="${index}"]`);
    await form.getByLabel('Date', { exact: true }).fill(entry.date);
    await form.getByLabel(/Référence de facture/).fill(entry.reference);
    const rows = [...entry.lines].reverse().map(line => ({
      account: line.account, label: line.label || 'Pièce comptable',
      debit: line.debit ? input(line.debit) : '', credit: line.credit ? input(line.credit) : '',
    }));
    while (await form.locator('[data-line]').count() < rows.length) await form.getByRole('button', { name: 'Ajouter une ligne' }).click();
    for (const [i, line] of rows.entries()) {
      const row = form.locator('[data-line]').nth(i);
      await row.getByRole('combobox').selectOption(line.account);
      await row.getByLabel(/Libellé/).fill(line.label);
      if (line.debit) await row.getByLabel(/Débit/).fill(line.debit);
      if (line.credit) await row.getByLabel(/Crédit/).fill(line.credit);
    }
    if (draft) draft.journals[entry.id] = { date: entry.date, reference: entry.reference, rows };
  }
}

test.beforeEach(async ({ page }) => {
  await page.clock.install({ time: new Date('2026-12-02T10:00:00Z') });
  await page.emulateMedia({ reducedMotion: 'reduce' });
});

test('accès aux chapitres UC4, QCM historique, exercices associés et chargement différé', async ({ page }) => {
  const requests = [];
  await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1' ? route.fallback() : route.abort());
  page.on('request', request => requests.push(new URL(request.url()).pathname));
  await page.goto(prefix + 'uc.html?id=uc4');
  await expect(page.locator('.course-chapter')).toHaveCount(3);
  const archive = page.locator('#archives-des-cours');
  await archive.locator('summary').click();
  await expect(archive.getByRole('link', { name: 'Les documents et la chaîne comptable', exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Construire une balance de clôture', exact: true }).click();
  await expect(page.locator('.course-article')).toContainText('940 €');
  expect(requests.some(path => /accounting-case-ui|accounting-period/.test(path))).toBe(false);
  await page.getByRole('link', { name: 'Faire le QCM' }).click();
  const quiz = accountingQuizzes['uc4-balance-cloture'];
  for (const [index, question] of quiz.entries()) await page.locator(`input[name="q${index}"][value="${question.answer}"]`).check();
  await page.locator('#check-quiz').click();
  await expect(page.locator('#quiz-history li')).toContainText('3 / 3');
  await page.goBack();
  await page.getByRole('link', { name: 'Balance de clôture', exact: true }).click();
  await expect(page.locator('#accounting-title')).toHaveText('Balance de clôture');
  expect(requests.some(path => path.includes('accounting-case-ui'))).toBe(false);
  await page.getByRole('button', { name: 'Cas pratique complet', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Mes cas pratiques en cours' })).toBeVisible();
  expect(requests.some(path => path.includes('accounting-case-ui'))).toBe(true);
});

test('ouvre les chapitres UC4-C et qualifie le QCM dégressif', async ({ page }) => {
  await page.goto(prefix + 'uc.html?id=uc4');
  await page.locator('#archives-des-cours summary').click();
  for (const chapter of ['Les documents de synthèse', 'Soldes intermédiaires de gestion', 'Marges et comptabilité analytique',
    'Structure financière et trésorerie', 'Diagnostic économique et financier']) {
    await expect(page.getByRole('heading', { name: chapter, exact: true })).toBeVisible();
  }
  await page.getByRole('link', { name: 'Vérifier le minimum linéaire cumulé', exact: true }).click();
  await expect(page.locator('.course-article')).toContainText('Article 39 B', { ignoreCase: true });
  await page.getByRole('link', { name: 'Faire le QCM' }).click();
  for (const [index, question] of accountingQuizzes['uc4-degressif-minimum'].entries()) {
    await page.locator(`input[name="q${index}"][value="${question.answer}"]`).check();
  }
  await page.locator('#check-quiz').click();
  await expect(page.locator('#quiz-history li')).toContainText('3 / 3');
});

for (const [id, title] of [
  ['J08', 'Série de factures'], ['I02', 'Investissement financé'], ['S02', 'Variation des stocks d’approvisionnement'],
  ['T02', 'Liquidation de TVA'], ['C02', 'Balance de clôture'],
]) {
  test(`résout ${id} · ${title}`, async ({ page }) => {
    await page.goto(`${training}?famille=${id}`);
    const heading = page.locator('#accounting-title');
    await expect(heading).toHaveText(title);
    const identity = await heading.locator('..').locator('p').innerText();
    const seed = Number(identity.match(/Variante (\d+)/)[1]);
    const exercise = generateExercise(id, seed, 0, 2);
    await fillFields(page, exercise);
    await fillJournals(page, exercise.journals);
    await page.getByRole('button', { name: 'Vérifier mes réponses' }).click();
    await expect(page.locator('#accounting-status')).toHaveText('Toutes les réponses sont correctes.');
  });
}

test('réalise les sept étapes, reporte une dotation erronée et consulte le corrigé', async ({ page }, info) => {
  test.setTimeout(120_000);
  await page.goto(annualPath);
  const annual = generateAnnualCase(675, 0, 'arboriculture');
  const draft = newDraft(annual);
  await openLegacy(page, draft);
  const asset = annual.solution.assets.find(item => item.account === '215');
  expect(annualPlan(annual.solution)['68112']).toBeTruthy();
  for (let index = 0; index < 7; index++) {
    const stage = caseStage(annual, draft, index);
    await expect(heading(page)).toHaveText(stage.title);
    await fillFields(page, stage, draft);
    await fillJournals(page, stage.journals, draft);
    if (index === 4) {
      const values = { annual: asset.annual - 10_000, cumulative: asset.annual - 10_000, net: asset.net + 10_000 };
      for (const [name, cents] of Object.entries(values)) {
        const key = `depr-${asset.id}-${name}`;
        draft.fields[key] = input(cents);
        await page.locator(`#answer-${key}`).fill(input(cents));
      }
    }
    await page.getByRole('button', { name: 'Vérifier cette étape' }).click();
    if (index < 4) await expect(feedback(page)).toHaveText('Toutes les réponses de cette étape sont correctes.');
    if (index === 4) await expect(feedback(page)).toContainText('1 réponse(s) ou écriture(s) à vérifier.');
    if (index >= 5) await expect(feedback(page)).toContainText('écart(s) propagé(s)');
    if (index === 5) {
      await page.getByLabel('Données utilisées pour la suite').selectOption('corrected');
      await page.getByRole('button', { name: 'Vérifier cette étape' }).click();
      await expect(feedback(page)).toContainText('1 réponse(s) ou écriture(s) à vérifier.');
      await page.getByLabel('Données utilisées pour la suite').selectOption('own');
      await expect(feedback(page)).toContainText('écart(s) propagé(s)');
    }
    if (index < 6) await page.getByRole('button', { name: 'Étape suivante' }).click();
  }
  await saved(page);
  await capture(page.locator('[data-case-answers] .accounting-grid-panel').first(), 'uc4b-balance-desktop.png', info);
  await page.getByRole('button', { name: 'Voir la synthèse du cas' }).click();
  await expect(page.getByRole('heading', { name: 'Synthèse du cas' })).toBeFocused();
  await expect(page.locator('[data-case-summary]')).toContainText('Stocks et amortissements');
  await page.getByText('Ouvrir le corrigé complet', { exact: true }).click();
  await expect(page.locator('[data-full-correction]')).toContainText('Bilan et écritures d’ouverture');
  await page.getByRole('button', { name: '5. Inventaire de clôture' }).click();
  await expect(heading(page)).toHaveText('Inventaire de clôture');
  await expect(page.locator(`#answer-depr-${asset.id}-annual`)).toHaveValue(input(asset.annual - 10_000));
  await saved(page);
});

test('réalise les onze étapes UC4-C, reprend les indicateurs et conserve l’argumentation comme texte', async ({ page }) => {
  test.setTimeout(150_000);
  await page.goto(annualPath);
  const annual = generateAnnualCase(783, 0, 'maraichage', 2);
  const draft = newDraft(annual);
  await start(page, annual.seed);
  await expect(page.getByRole('list', { name: 'Étapes du cas' }).locator('button')).toHaveCount(11);
  for (const [index, step] of stepsForCase(annual).entries()) {
    const stage = caseStage(annual, draft, index);
    await expect(heading(page)).toHaveText(step.title);
    await fillFields(page, stage, draft);
    await fillJournals(page, stage.journals, draft);
    if (index === 9) {
      await saved(page);
      await page.reload();
      await drafts(page).getByRole('button', { name: /Reprendre mon exercice/ }).click();
      await expect(heading(page)).toHaveText(step.title);
      await expect(page.locator('#answer-fin-cash')).toHaveValue(draft.fields['fin-cash']);
    }
    if (index === 10) await page.locator('textarea').fill('<img src=x onerror=alert(1)> Comparer les règlements et l’EBE.');
    await page.getByRole('button', { name: 'Vérifier cette étape' }).click();
    await expect(feedback(page)).toContainText(index === 10 ? 'Les calculs de cette étape sont corrects.' : 'Toutes les réponses de cette étape sont correctes.');
    if (index < 10) await page.getByRole('button', { name: 'Étape suivante' }).click();
  }
  await expect(page.getByRole('heading', { name: 'Grille d’autoévaluation' })).toHaveCount(0);
  await page.getByText('Voir le corrigé de cette étape', { exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Grille d’autoévaluation' })).toBeVisible();
  await page.getByRole('button', { name: 'Voir la synthèse du cas' }).click();
  await expect(page.getByRole('heading', { name: 'Synthèse du cas' })).toBeFocused();
  await expect(page.getByRole('table', { name: 'Principaux résultats du corrigé' })).toContainText('Trésorerie nette');
  await saved(page);
  await page.reload();
  await drafts(page).getByRole('button', { name: /Reprendre mon exercice/ }).click();
  await expect(page.locator('textarea')).toHaveValue('<img src=x onerror=alert(1)> Comparer les règlements et l’EBE.');
  await expect(page.locator('[data-annual-work] img[src="x"]')).toHaveCount(0);
});

test('prolonge une copie v1 depuis sa balance sans modifier le brouillon historique', async ({ page }) => {
  await page.goto(annualPath);
  const draft = newDraft(generateAnnualCase(812));
  Object.assign(draft, { step: 6, reached: 6, basis: 'corrected' });
  draft.fields['balance-512-debitBalance'] = '6700,12';
  await openLegacy(page, draft);
  await expect(heading(page)).toHaveText('Balance de clôture');
  await expect(page.locator('#answer-balance-512-debitBalance')).toHaveValue('6700,12');
  await page.getByRole('button', { name: 'Prolonger une copie jusqu’au diagnostic' }).click();
  await expect(heading(page)).toHaveText('Compte de résultat');
  await saved(page);
  await expect(drafts(page).locator('li')).toHaveCount(2);
  await page.getByRole('button', { name: 'Étape précédente' }).click();
  await expect(page.locator('#answer-balance-512-debitBalance')).toHaveValue('6700,12');
  await expect(drafts(page)).toContainText('Générateur v1');
});

for (const id of ['CR02', 'BC03', 'SIG03', 'M02', 'FIN02', 'FIN03', 'A07', 'A08', 'I05', 'T03']) {
  test(`corrige la famille UC4-C ${id} dans le navigateur`, async ({ page }) => {
    await page.goto(`${training}?famille=${id}`);
    const title = page.locator('#accounting-title');
    await expect(title).toBeVisible();
    const seed = Number((await title.locator('..').locator('p').innerText()).match(/Variante (\d+)/)[1]);
    const exercise = generateExercise(id, seed, 0, 3);
    await expect(page.getByRole('heading', { name: 'Correction détaillée' })).toHaveCount(0);
    await fillFields(page, exercise);
    await fillJournals(page, exercise.journals);
    await page.getByRole('button', { name: 'Vérifier mes réponses' }).click();
    await expect(page.locator('#accounting-status')).toHaveText('Toutes les réponses sont correctes.');
    await page.getByRole('button', { name: 'Voir la correction', exact: true }).click();
    await expect(page.getByRole('heading', { name: 'Correction détaillée' })).toBeVisible();
  });
}

test('retour de cours, fermeture, recréation depuis copie et suppression volontaire', async ({ page, context }) => {
  await page.goto(annualPath);
  await start(page, 9009);
  await page.getByRole('button', { name: 'Étape suivante' }).click();
  await expect(page.locator('[data-annual-work]')).toContainText('Renseigne la valeur d’ouverture');
  await page.getByLabel('Données utilisées pour la suite').selectOption('corrected');
  await page.locator('#answer-opening-equity').fill('17004,31');
  await saved(page);
  await page.goto(prefix + 'cours.html?id=uc4-acquisition-frais');
  await page.goBack();
  await drafts(page).getByRole('button', { name: /Reprendre mon exercice/ }).click();
  await expect(heading(page)).toHaveText('Bilan et écritures d’ouverture');
  await expect(page.locator('#answer-opening-equity')).toHaveValue('17004,31');
  await page.close();
  const reopened = await context.newPage();
  await reopened.goto(annualPath);
  await drafts(reopened).getByRole('button', { name: /Reprendre mon exercice/ }).click();
  await expect(reopened.getByLabel('Données utilisées pour la suite')).toHaveValue('corrected');
  await expect(reopened.locator('#answer-opening-equity')).toHaveValue('17004,31');
  const waiting = reopened.waitForEvent('download');
  await reopened.getByRole('button', { name: 'Télécharger une copie du brouillon' }).click();
  const file = await waiting;
  const copy = await readFile(await file.path());
  expect(JSON.parse(copy.toString()).draft.fields['opening-equity']).toBe('17004,31');
  reopened.once('dialog', dialog => dialog.accept());
  await reopened.getByRole('button', { name: 'Abandonner ce cas' }).click();
  await expect(drafts(reopened)).toContainText('Mis de côté');
  reopened.once('dialog', dialog => dialog.accept());
  await drafts(reopened).getByRole('button', { name: /Supprimer le brouillon/ }).click();
  await expect(drafts(reopened).locator('li')).toHaveCount(0);
  await reopened.locator('[data-case-import]').setInputFiles({ name: 'cas.json', mimeType: 'application/json', buffer: copy });
  await saved(reopened);
  await expect(reopened.locator('#answer-opening-equity')).toHaveValue('17004,31');
  await reopened.reload();
  await expect(drafts(reopened).locator('li')).toHaveCount(1);
});

test('relance Chromium avec le même profil isolé et retrouve le journal du cas', async () => {
  const temporary = await realpath(tmpdir());
  const profile = await mkdtemp(join(temporary, 'mon-bprea-uc4b-browser-'));
  const launch = () => chromium.launchPersistentContext(profile, { baseURL: 'http://127.0.0.1:4173/', locale: 'fr-FR' });
  let context;
  try {
    context = await launch();
    const [page] = context.pages();
    await page.goto(annualPath);
    await start(page, 71900);
    await page.getByLabel('Données utilisées pour la suite').selectOption('corrected');
    await page.getByRole('button', { name: 'Étape suivante' }).click();
    await page.getByRole('button', { name: 'Étape suivante' }).click();
    const journal = page.locator('[data-journal]').first();
    await journal.getByLabel(/Référence de facture/).fill('IM-1');
    await journal.getByLabel('Ligne 1 · Compte', { exact: true }).selectOption('215');
    await journal.getByLabel('Ligne 1 · Débit (€)', { exact: true }).fill('3400,65');
    await saved(page);
    await context.close();
    context = await launch();
    const [reopened] = context.pages();
    await reopened.goto(annualPath);
    await drafts(reopened).getByRole('button', { name: /Reprendre mon exercice/ }).click();
    await expect(heading(reopened)).toHaveText('Opérations de l’exercice');
    const resumed = reopened.locator('[data-journal]').first();
    await expect(resumed.getByLabel(/Référence de facture/)).toHaveValue('IM-1');
    await expect(resumed.getByLabel('Ligne 1 · Compte', { exact: true })).toHaveValue('215');
    await expect(resumed.getByLabel('Ligne 1 · Débit (€)', { exact: true })).toHaveValue('3400,65');
  } finally {
    await context?.close();
    const target = await realpath(profile);
    if (dirname(target) === temporary) await rm(target, { recursive: true, maxRetries: 3 });
  }
});

test('changement de compte, déconnexion et visiteur restent isolés dans le navigateur', async ({ page }) => {
  const api = createCourseQuizAPI();
  await api.install(page.context(), 'A', null, prefix);
  await page.goto(annualPath);
  await start(page, 64001);
  await page.locator('#answer-open-solde-banque-value').fill('12345,67');
  await saved(page);
  const changeAccount = email => page.evaluate(async ({ prefix, email }) => {
    const auth = await (await import(prefix + 'assets/auth-service.js?v=e2e-lot5-1')).getAuthService();
    if (auth.getState().status === 'authenticated') await auth.signOut();
    if (email) await auth.signIn(email, 'synthetic-password');
  }, { prefix, email });
  await changeAccount(null);
  await expect(page.locator('[data-case-space]')).toContainText('Espace visiteur');
  await expect(page.locator('#answer-open-solde-banque-value')).toHaveCount(0);
  await expect(drafts(page)).not.toContainText('64001');
  await start(page, 64002);
  await saved(page);
  await changeAccount(accounts.B.email);
  await expect(page.locator('[data-case-space]')).toContainText('compte reconnu');
  await expect(drafts(page)).not.toContainText(/64001|64002/);
  await start(page, 64003);
  await saved(page);
  await changeAccount(accounts.A.email);
  await expect(drafts(page)).not.toContainText(/64002|64003/);
  await drafts(page).getByRole('button', { name: /Reprendre mon exercice/ }).click();
  await expect(page.locator('#answer-open-solde-banque-value')).toHaveValue('12345,67');
  expect(api.courses.size + api.attempts.size).toBe(0);
});

test('avertit pendant l’enregistrement puis conserve la saisie après une panne de stockage', async ({ page }) => {
  await page.addInitScript(() => {
    const put = IDBObjectStore.prototype.put;
    IDBObjectStore.prototype.put = function (...args) {
      if (window.simulateAccountingQuota && this.transaction.db.name === 'mon-bprea-accounting-drafts-v1') {
        throw new DOMException('Panne synthétique', 'QuotaExceededError');
      }
      return put.apply(this, args);
    };
  });
  await page.goto(annualPath);
  await start(page, 71001);
  await saved(page);
  const field = page.locator('#answer-open-solde-banque-value');
  const unloadAllowed = await field.evaluate(input => {
    window.simulateAccountingQuota = true;
    input.value = '1875,04';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    return window.dispatchEvent(new Event('beforeunload', { cancelable: true }));
  });
  expect(unloadAllowed).toBe(false);
  await expect(saveStatus(page)).toContainText('espace disponible');
  await expect(field).toHaveValue('1875,04');
  await page.evaluate(() => { window.simulateAccountingQuota = false; });
  await page.getByRole('button', { name: 'Réessayer l’enregistrement' }).click();
  await saved(page);
  await page.reload();
  await drafts(page).getByRole('button', { name: /Reprendre mon exercice/ }).click();
  await expect(field).toHaveValue('1875,04');
});

test('protège les réponses d’un autre onglet et conserve la saisie concurrente en mémoire', async ({ page, context }) => {
  await page.goto(annualPath);
  await start(page, 71002);
  await saved(page);
  const second = await context.newPage();
  await second.goto(annualPath);
  await drafts(second).getByRole('button', { name: /Reprendre mon exercice/ }).click();
  await page.locator('#answer-open-solde-banque-value').fill('1240,50');
  await saved(page);
  await expect(saveStatus(second)).toContainText(/autre (fenêtre|onglet)/);
  const staleField = second.locator('#answer-open-solde-banque-value');
  await staleField.fill('4990');
  await expect(staleField).toHaveValue('4990');
  await expect(saveStatus(second)).toContainText(/autre (fenêtre|onglet)/);
  second.once('dialog', dialog => dialog.accept());
  await drafts(second).getByRole('button', { name: /Reprendre mon exercice/ }).click();
  await expect(staleField).toHaveValue('1240,50');
  await saved(second);
});

test('mobile, clavier, thème sombre et couleur personnalisée', async ({ page }, info) => {
  await page.setViewportSize({ width: 390, height: 860 });
  await page.addInitScript(() => localStorage.setItem('bprea-demo-appearance-device-v1',
    JSON.stringify({ version: 1, brightness: 'dark', season: 'winter', colorMode: 'custom', customColor: '#9153a5' })));
  await page.goto(training);
  await page.getByRole('button', { name: 'Cas pratique complet', exact: true }).press('Enter');
  await start(page, 820031, '2');
  await expect(heading(page)).toBeFocused();
  await page.getByLabel('Données utilisées pour la suite').selectOption('corrected');
  for (let index = 0; index < 5; index++) await page.getByRole('button', { name: 'Étape suivante' }).press('Enter');
  await expect(page.getByText('Compte de l’exploitant à clôturer', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Étape suivante' }).press('Enter');
  await expect(heading(page)).toBeFocused();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('html')).toHaveAttribute('data-color-mode', 'custom');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await expect(page.locator('[data-case-answers]').getByLabel(/101.*Mouvements débit/)).toBeVisible();
  const contrast = await textContrasts(page.locator('#annual-step-heading, [data-case-answers] .accounting-field span:visible').first());
  expect(contrast.every(({ ratio }) => ratio >= 4.5)).toBe(true);
  await saved(page);
  await capture(page.locator('[data-case-answers] .accounting-grid-panel').first(), 'uc4b-balance-mobile-dark.png', info);
  await page.getByRole('button', { name: 'Étape suivante' }).press('Enter');
  await expect(heading(page)).toHaveText('Compte de résultat');
  const table = page.getByRole('region', { name: 'Compte de résultat · Charges' });
  await table.focus();
  await expect(table).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('#answer-cr-A-main')).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await capture(table, 'uc4c-compte-resultat-mobile-dark.png', info);
});
