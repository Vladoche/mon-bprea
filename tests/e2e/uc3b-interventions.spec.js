import { test, expect } from '@playwright/test';
import { generateAgronomy } from '../../assets/agronomy/engine.js';

const prefix = '/mon-bprea/';

test('le cours actif charge sa lecture, son QCM et les exercices ciblés', async ({ page }) => {
  const requests = [];
  page.on('request', request => requests.push(new URL(request.url()).pathname));
  await page.goto(prefix + 'cours.html?id=uc3-cours-chaulage#vn-produit');
  await expect(page.getByRole('heading', { name: 'Valeur neutralisante et choix du produit' })).toBeVisible();
  await page.getByLabel('VN (kg équivalent CaO pour 100 kg)').fill('50');
  await page.getByRole('button', { name: 'Comparer', exact: true }).click();
  await expect(page.locator('[data-course-lab="vn"] output')).toContainText('480 kg de produit');
  expect(requests.some(url => url.includes('uc3-chaulage-qcm.js'))).toBe(false);
  await page.getByRole('link', { name: 'Faire le QCM' }).click();
  await expect(page.locator('[data-question]')).toHaveCount(25);
  await page.goto(prefix + 'agronomie.html?famille=BAS02&cours=uc3-cours-chaulage');
  await expect(page.getByRole('link', { name: /Revenir au cours/ })).toHaveAttribute('href', 'cours.html?id=uc3-cours-chaulage');
  await expect(page.locator('select[name="family"]')).toHaveValue('BAS02');
});

test('en petit écran sombre, le nouveau bilan permet une saisie au clavier puis une reprise locale', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.goto(prefix + 'agronomie.html?famille=DIA02');
  await expect(page.locator('[data-draft-space]')).toContainText('Espace visiteur');
  await page.getByLabel('Numéro de variante').fill('4242');
  await page.getByLabel('Numéro de variante').press('Enter');
  await expect(page.getByRole('list', { name: 'Étapes du diagnostic' }).getByRole('button')).toHaveCount(14);
  await page.getByRole('button', { name: /12\. Réserve et bilan hydrique/ }).press('Enter');
  await expect(page.getByRole('table', { name: 'Bilan journalier à compléter (mm)' })).toBeVisible();
  await expect(page.getByText('Corrigé argumenté')).toHaveCount(0);
  const exercise = generateAgronomy('DIA02', 'fundamentals', 4242);
  const field = exercise.steps.find(stage => stage.id === 'eau').fields.find(item => item.id === 'water-demand-1');
  await page.getByLabel(/J1 · Demande culturale/).fill(String(field.expected).replace('.', ','));
  await page.getByRole('button', { name: 'Vérifier cette étape' }).click();
  await expect(page.locator('[data-feedback]')).toContainText('Réponse correcte');
  await expect(page.locator('[data-save]')).toContainText('Brouillon enregistré');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.reload();
  await page.getByRole('button', { name: 'Reprendre la variante 4242' }).click();
  await expect(page.getByLabel(/J1 · Demande culturale/)).toHaveValue(String(field.expected).replace('.', ','));
  await expect(page.locator('[data-feedback]')).toContainText('Corrigé argumenté');
});
