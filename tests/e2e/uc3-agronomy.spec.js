import { test, expect } from '@playwright/test';
import { capture, textContrasts } from '../helpers/ui-review.js';
import { generateAgronomy } from '../../assets/agronomy/engine.js';
import { accounts, createCourseQuizAPI } from './course-quiz-api.js';

const prefix = '/mon-bprea/';
const caseRoute = prefix + 'agronomie.html?famille=DIA02&version=uc3a-1';
const saved = page => expect(page.locator('[data-save]')).toContainText('Brouillon enregistré sur cet appareil.');
const stepHeading = page => page.locator('[data-step-heading]');
const answers = page => page.locator('[data-answers]');

async function start(page, seed = '42') {
  await expect(page.locator('[data-draft-space]')).toContainText(/Espace visiteur|compte reconnu/);
  await page.getByLabel('Numéro de variante').fill(seed);
  await page.getByRole('button', { name: 'Ouvrir l’exercice', exact: true }).click();
  await expect(page.locator('[data-work] h2')).toBeFocused();
}

test('accès depuis les cours et les exercices, correction ciblée et lecture du triangle', async ({ page }, info) => {
  const requests = [];
  page.on('request', request => requests.push(new URL(request.url()).pathname));
  await page.goto(prefix + 'uc.html?id=uc3');
  await expect(page.locator('main a[href="agronomie.html"]')).toBeVisible();
  expect(requests.some(item => item.includes('/assets/agronomy/'))).toBe(false);
  await page.locator('a[href="cours.html?id=uc3-cours-sol-formation-texture"]').click();
  await page.locator('.course-finish a[href="agronomie.html?famille=PHY03&cours=uc3-granulometrie-texture"]').click();
  await expect(page.getByRole('link', { name: /Revenir au cours/ })).toHaveAttribute('href', 'cours.html?id=uc3-cours-sol-formation-texture#uc3-granulometrie-texture');
  await page.goto(prefix + 's-exercer.html');
  await page.locator('main a[href="agronomie.html"]').click();
  await expect(page.getByRole('heading', { name: 'Entraînement agronomique', exact: true })).toBeVisible();
  await page.getByRole('combobox', { name: 'Exercice', exact: true }).selectOption('PHY03');
  await start(page);
  await page.getByRole('link', { name: 'Ouvrir le triangle des textures' }).press('Enter');
  const chart = page.locator('#triangle-textures');
  await expect(chart.locator('summary').first()).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(chart.getByLabel('Argile (%)', { exact: true })).toBeFocused();
  await page.keyboard.type('20');
  await page.keyboard.press('Tab');
  await page.keyboard.type('50');
  await expect(chart.getByRole('status')).toContainText('Sable 30 %');
  await expect(chart.locator('polygon.ag-zone-active')).toHaveCount(1);
  await capture(chart, 'triangle-textures.png', info);
  await chart.getByLabel('Limons (%)', { exact: true }).fill('90');
  await expect(chart.getByRole('status')).toContainText('inférieur ou égal à 100 %');
  await expect(chart.locator('circle')).toBeHidden();
  await answers(page).getByRole('button', { name: 'Vérifier cette étape' }).click();
  await expect(page.locator('[data-feedback]')).toBeFocused();
  await expect(page.locator('[data-feedback]')).toContainText('Réponse manquante');
});

test('parcourt les sept étapes, reprend réponses et corrections, abandonne puis supprime', async ({ page }) => {
  await page.goto(caseRoute);
  await start(page);
  await saved(page);
  await expect(page.locator('#ag-bulletin')).toBeVisible();
  await expect(page.locator('#ag-bulletin')).not.toContainText(/Indice de battance|Taux de saturation|Stock de matière organique/i);
  const steps = page.getByRole('list', { name: 'Étapes du diagnostic' }).getByRole('button');
  await expect(steps).toHaveCount(7);
  const fixture = generateAgronomy('DIA02', 'fundamentals', 42, { historical: true });
  for (const [index, stage] of fixture.steps.entries()) {
    await steps.nth(index).press('Enter');
    await expect(stepHeading(page)).toBeFocused();
    for (const field of stage.fields) {
      const input = answers(page).locator(`[name="${field.id}"]`);
      if (field.type === 'choice') await input.selectOption(field.expected);
      else if (field.type === 'number') await input.fill(field.expected.toFixed(4).replace('.', ','));
      else await input.fill('Le ressuyage et l’enracinement sont à observer sur des zones comparables.');
    }
    await answers(page).getByRole('button', { name: 'Vérifier cette étape' }).click();
    await expect(page.locator('[data-feedback]')).not.toContainText(/À revoir|Réponse manquante|Conversion à revoir/);
  }
  const reasoning = answers(page).getByRole('textbox').last();
  await expect(page.locator('[data-feedback]')).toContainText('Grille d’autoévaluation');
  await expect(page.getByRole('button', { name: 'Terminer le diagnostic' })).toBeVisible();
  await saved(page);
  await page.reload();
  await page.getByRole('button', { name: 'Reprendre la variante 42', exact: true }).click();
  await expect(steps.last()).toHaveAttribute('aria-current', 'step');
  await expect(reasoning).toHaveValue(/ressuyage/);
  await expect(page.locator('[data-feedback]')).toContainText('Grille d’autoévaluation');
  page.once('dialog', dialog => dialog.accept());
  await page.getByRole('button', { name: 'Abandonner', exact: true }).click();
  await expect(page.locator('[data-drafts]')).toContainText('Abandonné');
  page.once('dialog', dialog => dialog.accept());
  await page.getByRole('button', { name: 'Supprimer la variante 42', exact: true }).click();
  await expect(page.locator('[data-draft-space]')).toContainText('Aucun brouillon enregistré');
  await page.reload();
  await expect(page.locator('[data-draft-space]')).toContainText('Aucun brouillon enregistré');
});

test('préserve les saisies d’un onglet dont le brouillon a été supprimé ailleurs', async ({ context, page }) => {
  await page.goto(caseRoute);
  await start(page, '423');
  const synthesis = page.getByRole('list', { name: 'Étapes du diagnostic' }).getByRole('button').last();
  await synthesis.click();
  await page.locator('[data-answers] textarea').fill('Observer les pores au niveau des racines.');
  await saved(page);
  const second = await context.newPage();
  await second.goto(caseRoute);
  second.once('dialog', dialog => dialog.accept());
  await second.getByRole('button', { name: 'Supprimer la variante 423', exact: true }).click();
  await expect(second.locator('[data-draft-space]')).toContainText('Aucun brouillon enregistré');
  await expect(page.locator('[data-save]')).toContainText('Ce diagnostic a changé dans un autre onglet');
  await expect(page.locator('[data-answers] textarea')).toHaveValue('Observer les pores au niveau des racines.');
  await page.getByRole('button', { name: 'Faire une copie', exact: true }).click();
  await saved(page);
  await expect(second.getByRole('button', { name: 'Reprendre la variante 423', exact: true })).toHaveCount(1);
  await second.close();
});

test('termine dans l’espace A une sauvegarde commencée avant la déconnexion', async ({ context, page }) => {
  const api = createCourseQuizAPI();
  await api.install(context, 'A', null, prefix);
  // Pause one call before the actual IndexedDB transaction. Sign-out then
  // completes first, making the two operations deterministic in this test.
  await page.route('**/assets/agronomy/draft-store.js?*', async route => {
    const response = await route.fetch();
    const body = (await response.text()).replace('    save(draft, revision, active) {',
      '    async save(draft, revision, active) { await window.agronomySaveGate;');
    await route.fulfill({ response, body });
  });
  const signInAs = email => page.evaluate(async ({ prefix, email }) => {
    const auth = await (await import(prefix + 'assets/auth-service.js?v=e2e-lot5-1')).getAuthService();
    if (email) await auth.signIn(email, 'synthetic-password');
    else await auth.signOut();
  }, { prefix, email });
  await page.goto(caseRoute);
  await start(page, '623');
  await page.getByRole('list', { name: 'Étapes du diagnostic' }).getByRole('button').last().click();
  await saved(page);
  await page.evaluate(() => {
    window.agronomySaveGate = new Promise(resolve => { window.agronomyReleaseSave = resolve; });
  });
  await answers(page).getByRole('textbox').fill('Observer la continuité des pores.');
  await expect(page.locator('[data-save]')).toHaveText('Enregistrement sur cet appareil…');
  await signInAs(null);
  await expect(page.locator('[data-draft-space]')).toContainText('Espace visiteur');
  await expect(answers(page)).toHaveCount(0);
  await page.evaluate(() => new Promise(resolve => {
    const channel = new BroadcastChannel('mon-bprea-agronomy-drafts-v1');
    channel.onmessage = event => {
      if (event.data?.changed) { channel.close(); resolve(); }
    };
    window.agronomyReleaseSave();
  }));
  await expect(page.locator('[data-drafts]')).not.toContainText('623');
  await signInAs(accounts.A.email);
  await page.getByRole('button', { name: 'Reprendre la variante 623', exact: true }).click();
  await expect(answers(page).getByRole('textbox')).toHaveValue('Observer la continuité des pores.');
});

for (const [width, brightness, season] of [[1280, 'light', 'spring'], [320, 'dark', 'autumn']]) {
  test(`diagnostic à ${width} px, préférence ${brightness}, focus et contraste`, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 900 });
    await page.addInitScript(settings => localStorage.setItem('bprea-demo-appearance-device-v1',
      JSON.stringify({ version: 1, ...settings })), { brightness, season });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto(caseRoute);
    await start(page);
    await saved(page);
    await expect(page.locator('html')).toHaveAttribute('data-theme', brightness);
    await expect(page.locator('html')).toHaveAttribute('data-season', season);
    await expect(page.locator('html')).toHaveAttribute('data-time', brightness === 'dark' ? 'night' : 'day');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    const contrast = await textContrasts(page.locator('.ag-stage h2, .ag-stage label, .ag-bulletin > summary, .ag-stage .ag-muted'));
    expect(contrast.every(({ ratio }) => ratio >= 4.5)).toBe(true);
    await capture(page.locator('[data-work]'), `agronomie-${brightness}-${width}.png`, info);
    expect(errors).toEqual([]);
  });
}
