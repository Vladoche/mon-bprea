
import { readFile } from 'node:fs/promises';
import { test, expect } from '@playwright/test';

const prefix = '/mon-bprea/';

test.beforeEach(async ({ page }) => {
  await page.route('**/*', route => new URL(route.request().url()).hostname === '127.0.0.1' ? route.fallback() : route.abort());
});

test('UC3 ouvre les nouveaux cours, les QCM et le diagnostic global sans changer DIA02', async ({ page }) => {
  await page.goto(prefix + 'uc.html?id=uc3');
  await expect(page.getByRole('link', { name: 'Fermoscopie et durabilité', exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Fermoscopie et fonctionnement d’une exploitation maraîchère' }).click();
  await expect(page.getByRole('heading', { name: 'L’exploitation comme système de production' })).toBeVisible();
  await page.getByRole('link', { name: 'Faire le QCM' }).click();
  await expect(page.locator('.quiz-course-title')).toContainText('Fermoscopie');
  await page.goto(prefix + 'agronomie.html?famille=DIA02');
  await expect(page.getByRole('link', { name: 'Ouvrir la fermoscopie et le diagnostic de durabilité' })).toBeVisible();
  await page.getByRole('button', { name: 'Ouvrir l’exercice' }).click();
  await expect(page.locator('.ag-steps button')).toHaveCount(14);
  await page.getByRole('link', { name: 'Ouvrir la fermoscopie et le diagnostic de durabilité' }).click();
  await expect(page.locator('[data-scope]')).toContainText('visiteur');
  await page.getByLabel('Numéro de variante').fill('42');
  await page.getByRole('button', { name: 'Ouvrir l’entraînement' }).press('Enter');
  await expect(page.locator('[data-step] option')).toHaveCount(11);
  await page.getByLabel('Justification et contrôle à proposer').fill('Une justification basée sur le dossier.');
  await page.getByRole('button', { name: 'Afficher la correction' }).click();
  await expect(page.getByRole('heading', { name: 'Corrigé et autoévaluation' })).toBeFocused();
  await page.getByRole('button', { name: 'Enregistrer sur cet appareil', exact: true }).click();
  await expect(page.locator('[data-save-status]')).toContainText('Enregistré');
  await page.reload();
  await page.getByRole('button', { name: 'Reprendre', exact: true }).click();
  await expect(page.getByLabel('Justification et contrôle à proposer')).toHaveValue('Une justification basée sur le dossier.');
  await page.getByRole('button', { name: 'Voir le diagnostic corrigé et comparer' }).click();
  await page.getByLabel('Comparer à un scénario').selectOption('equipment');
  await expect(page.getByRole('columnheader', { name: 'Après', exact: true })).toBeVisible();
  await expect(page.getByText('Dans cet exercice, le capital productif augmente', { exact: false })).toBeVisible();
});

test('Diagnostic libre mobile et sombre · tableaux, texte neutralisé et export local', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ colorScheme: 'dark', reducedMotion: 'reduce' });
  await page.addInitScript(() => localStorage.setItem('bprea-demo-appearance-device-v1', JSON.stringify({ version: 1, season: 'winter', brightness: 'dark' })));
  await page.goto(prefix + 'fermoscopie.html');
  await expect(page.locator('[data-scope]')).toContainText('Espace visiteur');
  await page.getByRole('button', { name: 'Ouvrir un diagnostic libre' }).click();
  await page.getByLabel('Périmètre et période (ex. exploitation entière, exercice 2026)').fill('Ferme fictive, 2026');
  await page.getByLabel('Compatibilité des données').selectOption('true');
  await page.getByLabel('Produit brut courant (€)', { exact: true }).fill('100 000');
  await page.getByLabel('EBE (€)', { exact: true }).fill('45 000');
  await page.getByLabel('Annuités (€)', { exact: true }).fill('13 500');
  const evil = '=HYPERLINK("https://example.invalid") <img src=x onerror=alert(1)>';
  await page.getByLabel('Notes de diagnostic et justification des réponses non applicables').fill(evil);
  await page.getByRole('button', { name: 'Calculer les indicateurs' }).press('Enter');
  await expect(page.getByRole('heading', { name: 'Résultats par indicateur' })).toBeFocused();
  await expect(page.getByRole('row', { name: /Efficacité économique/ })).toContainText('60 / 100');
  await expect(page.getByRole('row', { name: /Gestion du paysage/ })).toContainText('Score indisponible');
  await expect(page.locator('.farm-notes')).toHaveText(evil);
  await expect(page.locator('[data-results] img')).toHaveCount(0);
  await expect(page.getByRole('img', { name: /Radar de durabilité/ })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(391);
  const started = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Exporter les résultats CSV' }).click();
  const download = await started;
  expect(download.suggestedFilename()).toBe('uc3-durabilite.csv');
  expect(await readFile(await download.path(), 'utf8')).toContain('"\'=HYPERLINK');
  await page.evaluate(() => { window.print = () => {}; });
  await page.getByRole('button', { name: 'Imprimer les résultats' }).click();
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.farm-print')).toBeVisible();
  await expect(page.locator('.farm-print table')).toBeVisible();
  await expect(page.locator('.farm-print img')).toBeVisible();
});

test('Préparation UC3 · checklist après rechargement, trame modifiable et simulation', async ({ page }) => {
  await page.goto(prefix + 'fermoscopie.html#preparation');
  await expect(page.getByRole('heading', { name: 'Préparer l’évaluation UC3' })).toBeFocused();
  await expect(page.locator('[data-check-status]')).toContainText('Aucune checklist enregistrée');
  const check = page.getByRole('checkbox', { name: 'Calendrier de production construit dans un tableur.' });
  await check.press('Space');
  await page.getByRole('button', { name: 'Enregistrer la checklist sur cet appareil' }).click();
  await expect(page.locator('[data-check-status]')).toContainText('enregistrée');
  await page.reload();
  await expect(check).toBeChecked();
  const template = page.locator('.farm-templates > details').filter({ has: page.getByText('Calendrier de production', { exact: true }) });
  await template.locator('summary').press('Enter');
  const started = page.waitForEvent('download');
  await template.getByRole('button', { name: 'Télécharger le CSV' }).click();
  expect(await readFile(await (await started).path(), 'utf8')).toContain('"Semaine prévue";"Semaine réelle"');
  await page.getByRole('button', { name: 'Lancer la simulation (45 min)' }).click();
  await expect(page.locator('[data-oral-status]')).toContainText('démarrée');
  await page.getByRole('button', { name: 'Arrêter le chronomètre' }).click();
  await expect(page.locator('[data-oral-status]')).toContainText('arrêté');
});
