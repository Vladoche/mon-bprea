import { test, expect } from '@playwright/test';
import { generateExercise } from '../../assets/accounting-exercises.js';
import { exerciseFields } from '../../assets/accounting-evaluation.js';
import { findCourse } from '../../assets/content.js';
import { capture, textContrasts } from '../helpers/ui-review.js';

const prefix = '/mon-bprea/';
const training = prefix + 'comptabilite.html';
const status = page => page.locator('#accounting-status');
const verify = page => page.getByRole('button', { name: 'Vérifier mes réponses' }).click();

async function shownExercise(page, family, level = 0) {
  const heading = page.locator('#accounting-title');
  await expect(heading).toBeVisible();
  const variant = await heading.locator('..').locator('p').innerText();
  return generateExercise(family, Number(variant.match(/Variante (\d+)/)[1]), level);
}

async function completeFields(page, exercise) {
  for (const field of exerciseFields(exercise)) {
    const control = page.locator(`#answer-${field.id}`);
    if (field.kind === 'choice') await control.selectOption(field.answer);
    else await control.fill(field.kind === 'money' ? (field.answer / 100).toFixed(2).replace('.', ',') : String(field.answer));
  }
}

test.beforeEach(async ({ page }) => {
  await page.clock.install({ time: new Date('2026-11-30T12:00:00Z') });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1' ? route.fallback() : route.abort());
});

test('accès UC4, lecture différée, QCM et progression, entraînement ciblé et retour au cours', async ({ page }) => {
  const requests = [];
  page.on('request', request => requests.push(new URL(request.url()).pathname));
  await page.goto(prefix + 'mes-cours.html');
  await expect(page.locator('[data-learning-unit="uc4"]')).toContainText('9 cours disponibles');
  await page.locator('[data-learning-unit="uc4"]').press('Enter');
  await expect(page.locator('.course-chapter')).toHaveCount(3);
  await expect(page.locator('.unit-syllabus .lesson-row')).toHaveCount(9);
  await expect(page.locator('main').getByRole('link', { name: 'Entraînement comptable', exact: true })).toBeVisible();
  expect(requests.some(path => /content-uc4-reading|accounting-ui|accounting-exercises/.test(path))).toBe(false);
  await page.getByRole('link', { name: 'Inventaire, patrimoine et bilan d’ouverture', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Fiche de révision' })).toBeVisible();
  expect(requests.some(path => path.includes('/chapitres/uc4-bilan-ouverture.js'))).toBe(true);
  expect(requests.some(path => /accounting-ui|accounting-exercises/.test(path))).toBe(false);
  await page.getByRole('checkbox', { name: 'Marquer ce cours comme terminé' }).check();
  await expect(page.locator('#done-state')).toHaveText('Terminé ✓');
  await page.getByRole('link', { name: 'Faire le QCM' }).click();
  const quiz = await findCourse('uc4-cours-bilan-ouverture').questions();
  await expect(page.locator('#quiz-questions')).toBeVisible();
  expect(requests.some(path => path.includes('/chapitres/uc4-bilan-ouverture-qcm.js'))).toBe(true);
  for (const [index, question] of quiz.entries()) await page.locator(`input[name="q${index}"][value="${question.answer}"]`).check();
  await page.locator('#check-quiz').click();
  await expect(page.locator('#quiz-history li')).toHaveCount(1);
  await expect(page.locator('#quiz-history li')).toContainText('20 / 20');
  await page.goBack();
  await page.getByRole('link', { name: 'Bilan d’ouverture', exact: true }).click();
  await expect(page.locator('#accounting-title')).toHaveText('Bilan d’ouverture');
  await page.getByRole('link', { name: 'Revenir au cours' }).click();
  await expect(page.locator('h1')).toHaveText('Inventaire, patrimoine et bilan d’ouverture');
  await page.goto(prefix + 'uc.html?id=uc3');
  await expect(page.locator('.unit-syllabus .lesson-row')).toHaveCount(11);
  await page.getByRole('link', { name: 'Matière organique, rapport C/N et bilan humique', exact: true }).click();
  await expect(page.locator('h1')).toHaveText('Matière organique, rapport C/N et bilan humique');
});

test('complète un bilan, diagnostique les réponses et protège la saisie lors d’un changement', async ({ page }, info) => {
  await page.goto(training + '?famille=B02');
  const exercise = await shownExercise(page, 'B02');
  await page.locator('#answer-equity').fill('0');
  await page.locator('#answer-fixed').fill('abc');
  await verify(page);
  await expect(page.locator('#answer-equity-feedback')).toContainText('À corriger');
  await expect(page.locator('#answer-fixed-feedback')).toHaveText('Format invalide');
  await expect(page.locator('#answer-assets-feedback')).toHaveText('Non renseigné');
  await expect(status(page)).toBeFocused();
  await page.getByRole('button', { name: 'Afficher un indice' }).press('Enter');
  await expect(page.locator('#accounting-hint')).toBeVisible();
  await page.getByRole('button', { name: 'Voir la correction' }).click();
  await expect(page.locator('#accounting-correction')).toContainText('Total actif − dettes');
  await completeFields(page, exercise);
  await verify(page);
  await expect(status(page)).toHaveText('Toutes les réponses sont correctes.');
  await capture(page.locator('.accounting-work'), 'uc4-bilan-desktop.png', info);
  page.once('dialog', dialog => dialog.dismiss());
  await page.getByRole('button', { name: 'Nouvel exercice' }).click();
  const same = await shownExercise(page, 'B02');
  expect(same.seed).toBe(exercise.seed);
  await expect(page.locator('#answer-equity')).not.toHaveValue('');
  page.once('dialog', dialog => dialog.accept());
  await page.getByRole('button', { name: 'Recommencer cet exercice' }).click();
  expect((await shownExercise(page, 'B02')).seed).toBe(exercise.seed);
  await expect(page.locator('#answer-equity')).toHaveValue('');
  await page.getByRole('button', { name: 'Nouvel exercice' }).click();
  expect((await shownExercise(page, 'B02')).seed).not.toBe(exercise.seed);
});

test('tableau d’amortissement à 320 px dans les palettes sombre et personnalisée', async ({ page }, info) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await page.addInitScript(() => localStorage.setItem('bprea-demo-appearance-device-v1',
    JSON.stringify({ version: 1, brightness: 'dark', season: 'winter', colorMode: 'custom', customColor: '#9153a5' })));
  await page.goto(training);
  await page.getByRole('combobox', { name: 'Chapitre', exact: true }).selectOption('2');
  await page.getByRole('combobox', { name: 'Type d’exercice', exact: true }).selectOption('A04');
  const difficulty = page.getByRole('combobox', { name: 'Difficulté', exact: true });
  await expect(difficulty.locator('option')).toHaveText(['Fondamentaux', 'Application', 'Approfondissement']);
  await difficulty.selectOption('2');
  await page.getByRole('button', { name: 'Générer un exercice' }).press('Enter');
  const exercise = await shownExercise(page, 'A04', 2);
  await expect(page.locator('#accounting-title')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.locator('#answer-annual-0')).toBeFocused();
  expect(await page.locator('#answer-annual-0').evaluate(node => getComputedStyle(node).outlineStyle)).toBe('solid');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('html')).toHaveAttribute('data-color-mode', 'custom');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await completeFields(page, exercise);
  await verify(page);
  await expect(status(page)).toHaveText('Toutes les réponses sont correctes.');
  await page.getByRole('button', { name: 'Voir la correction' }).click();
  await expect(page.locator('#accounting-correction')).toContainText('Base ×');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  const contrasts = await textContrasts(page.locator('.accounting-work :is(h2, th, caption), .accounting-field span:visible'));
  for (const contrast of contrasts) expect(contrast.ratio, contrast.text).toBeGreaterThanOrEqual(4.5);
  await capture(page.locator('.accounting-grid-panel').first(), 'uc4-amortissement-mobile.png', info);
});

test('depuis S’exercer, journal au clavier avec ajout et retrait, puis série Drill UC4', async ({ page }, info) => {
  await page.goto(prefix + 's-exercer.html');
  await page.locator('main a[href="comptabilite.html"]').click();
  await page.getByRole('combobox', { name: 'Chapitre', exact: true }).selectOption('3');
  await page.getByRole('combobox', { name: 'Type d’exercice', exact: true }).selectOption('J03');
  await page.getByRole('combobox', { name: 'Difficulté', exact: true }).selectOption('1');
  await page.getByRole('button', { name: 'Générer un exercice' }).click();
  const exercise = await shownExercise(page, 'J03', 1);
  await completeFields(page, exercise);
  const entry = exercise.journals[0];
  await page.getByLabel('Date', { exact: true }).fill(entry.date);
  await page.getByLabel('Référence de facture ou d’avis').fill(entry.reference);
  await page.getByRole('button', { name: 'Ajouter une ligne' }).press('Enter');
  await expect(page.getByLabel('Ligne 3 · Compte', { exact: true })).toBeFocused();
  await page.getByRole('button', { name: 'Retirer la ligne 3' }).press('Enter');
  await page.getByRole('button', { name: 'Ajouter une ligne' }).press('Enter');
  for (const [index, item] of [...entry.lines].reverse().entries()) {
    const row = page.locator('[data-line]').nth(index);
    await row.getByRole('combobox').selectOption(item.account);
    await row.getByLabel(/Libellé/).fill('Opération du jour');
    if (item.debit) await row.getByLabel(/Débit/).fill(String(item.debit / 100));
    if (item.credit) await row.getByLabel(/Crédit/).fill(String(item.credit / 100));
  }
  await verify(page);
  await expect(status(page)).toHaveText('Toutes les réponses sont correctes.');
  await page.setViewportSize({ width: 390, height: 860 });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
  await capture(page.locator('[data-journal]'), 'uc4-journal-mobile.png', info);
  await page.goto(prefix + 'drill.html?unit=uc4&week=2026-W49');
  await expect(page.locator('.drill-unit-selected')).toContainText('150 questions disponibles');
  await page.locator('[data-drill-start]').click();
  await expect(page.locator('.drill-question')).toHaveCount(10);
  const ids = await page.locator('.drill-question form[data-question]').evaluateAll(forms => forms.map(form => form.dataset.question));
  expect(new Set(ids).size).toBe(10);
  expect(ids.every(id => /^uc4[bc]?-drill-/.test(id))).toBe(true);
});
