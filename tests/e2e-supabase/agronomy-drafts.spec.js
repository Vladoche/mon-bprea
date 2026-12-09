import { test, expect } from '@playwright/test';
import { createDrillStudent, configureDrillPage, signInDrill } from '../helpers/drill-local.js';
import { LOCAL_SITE } from '../helpers/auth-local.js';

const training = LOCAL_SITE + 'agronomie.html?famille=DIA02';
const library = page => page.locator('[data-drafts]');
const planDiagnosis = page => page.getByLabel('Diagnostic et objectifs prioritaires');

async function signOut(page) {
  const header = page.locator('header');
  await header.getByRole('button', { name: 'Afficher les sous-rubriques de Mon profil', exact: true }).click();
  await header.getByRole('button', { name: 'Déconnexion', exact: true }).click();
  await expect(page.locator('[data-draft-space]')).toContainText('Espace visiteur');
}

test('un même navigateur isole les diagnostics de deux comptes Auth locaux et du visiteur', async ({ page }) => {
  const students = [];
  try {
    const a = await createDrillStudent(); students.push(a);
    const b = await createDrillStudent(); students.push(b);
    await configureDrillPage(page, a.environment);
    await signInDrill(page, a);
    await page.goto(training);
    await expect(page.locator('[data-draft-space]')).toContainText('compte reconnu');
    await page.getByLabel('Numéro de variante').fill('212');
    await page.getByRole('button', { name: 'Ouvrir l’exercice', exact: true }).click();
    await expect(page.locator('[data-save]')).toContainText('Brouillon enregistré sur cet appareil.');
    const steps = page.getByRole('list', { name: 'Étapes du diagnostic' }).getByRole('button');
    await expect(steps).toHaveCount(14);
    await steps.last().click();
    await planDiagnosis(page).fill('Compte fictif A, profil de sol suivi.');
    await expect(page.locator('[data-save]')).toContainText('Brouillon enregistré sur cet appareil.');
    await signOut(page);
    await expect(library(page)).not.toContainText('212');
    await expect(page.locator('[data-answers]')).toHaveCount(0);

    await signInDrill(page, b);
    await page.goto(training);
    await expect(page.locator('[data-draft-space]')).toContainText('Aucun brouillon enregistré');
    await expect(library(page)).not.toContainText('212');
    await signOut(page);
    await signInDrill(page, a);
    await page.goto(training);
    await library(page).getByRole('button', { name: 'Reprendre la variante 212', exact: true }).click();
    await expect(planDiagnosis(page)).toHaveValue('Compte fictif A, profil de sol suivi.');
  } finally {
    for (const student of students) await student.cleanup();
  }
});
