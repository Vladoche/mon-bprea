import { test, expect } from '@playwright/test';
import { randomUUID } from 'node:crypto';
import { createDrillStudent, configureDrillPage, signInDrill } from '../helpers/drill-local.js';
import { LOCAL_SITE } from '../helpers/auth-local.js';
import { personalRecords } from '../helpers/personal-browser.js';
import { CALENDAR_DB } from '../../assets/export-sources.js';
import { emptyCalendar } from '../../assets/calendar-model.js';

test.use({ actionTimeout: 10000 });

const path = LOCAL_SITE + 'calendrier.html?month=2026-12';
const status = page => page.locator('[data-calendar-status]');
const agenda = page => page.locator('#calendar-agenda-content');
const event = (page, title) => agenda(page).getByRole('button', { name: new RegExp('^' + title + ' (Consulter|Modifier)') });
const dialog = page => page.locator('.calendar-edit-dialog');
const edit = page => page.getByRole('button', { name: 'Modifier mon calendrier', exact: true });
const month = page => page.getByLabel('Aller au mois');
const sync = async page => expect(status(page)).toContainText('Calendrier synchronisé');
const commit = async page => {
  await dialog(page).getByRole('button', { name: 'Enregistrer', exact: true }).click();
  await expect(dialog(page)).toBeHidden();
};

async function setUC1(page, label) {
  await page.goto(LOCAL_SITE + 'profil.html#mon-parcours');
  await expect(page.getByRole('radio', { name: label })).toBeEnabled();
  await page.getByRole('radio', { name: label }).check();
  await page.getByRole('button', { name: 'Enregistrer mon parcours', exact: true }).click();
  await expect(page.locator('[data-parcours-message]')).toContainText('enregistré et synchronisé');
}

async function add(page, title, start) {
  await page.getByRole('button', { name: 'Ajouter un événement' }).click();
  await dialog(page).getByLabel('Titre').fill(title);
  await dialog(page).getByLabel('Début', { exact: true }).fill(start);
  await dialog(page).getByLabel('Fin incluse').fill(start);
  await commit(page);
}

test('Calendrier personnel, deux comptes, opérations, import et échéances Parcours', async ({ page, browser }) => {
  test.setTimeout(120000);
  const students = [];
  const device = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true });
  try {
    const a = await createDrillStudent(); students.push(a);
    const b = await createDrillStudent(); students.push(b);
    await configureDrillPage(page, a.environment);
    await signInDrill(page, a);
    await setUC1(page, 'Je passe l’UC1');
    await page.goto(path);
    await sync(page);
    await expect(event(page, 'UC1')).toBeVisible();
    const mobile = await device.newPage();
    await configureDrillPage(mobile, b.environment);
    await signInDrill(mobile, b);
    await setUC1(mobile, 'Je suis dispensé de l’UC1');
    await mobile.goto(path);
    await sync(mobile);
    await expect(event(mobile, 'UC1 dispensée')).toBeVisible();
    await edit(mobile).press('Enter');
    await event(mobile, 'UC1 dispensée').press('Enter');
    await expect(dialog(mobile).getByRole('heading')).toBeFocused();
    await dialog(mobile).getByLabel('Titre').fill('Stage complémentaire');
    await dialog(mobile).getByLabel('Catégorie').selectOption('stage-complementaire');
    await dialog(mobile).getByLabel('Lieu').fill('Atelier synthétique');
    await commit(mobile);
    await sync(mobile);
    await expect(event(mobile, 'Stage complémentaire')).toBeVisible();
    await event(mobile, 'Stage complémentaire').click();
    await dialog(mobile).getByLabel('Titre').fill('Projet libre');
    await commit(mobile);
    await sync(mobile);

    await setUC1(mobile, 'Je passe l’UC1');
    await mobile.goto(path);
    await sync(mobile);
    await expect(event(mobile, 'Projet libre')).toBeVisible();
    await expect(mobile.getByText('Certaines informations sont incomplètes (1)')).toBeVisible();
    await edit(mobile).click();
    await event(mobile, 'Projet libre').click();
    await dialog(mobile).getByRole('button', { name: 'Rétablir le planning pour cette période' }).click();
    await expect(dialog(mobile)).toBeHidden();
    await sync(mobile);
    await expect(event(mobile, 'UC1')).toBeVisible();
    await event(mobile, 'UC1').click();
    await dialog(mobile).getByRole('button', { name: 'Masquer cette période' }).click();
    await expect(dialog(mobile)).toBeHidden();
    await sync(mobile);
    await expect(event(mobile, 'UC1')).toHaveCount(0);
    await mobile.getByText('Périodes masquées (1)').click();
    await mobile.getByRole('button', { name: 'Restaurer', exact: true }).click();
    await sync(mobile);
    await expect(event(mobile, 'UC1')).toBeVisible();

    await add(mobile, '<b>Note privée</b>', '2026-12-19');
    await sync(mobile);
    await expect(agenda(mobile).locator('h3 b')).toHaveCount(0);
    const note = agenda(mobile).getByRole('button', { name: /Note privée/ });
    await note.click();
    await dialog(mobile).getByLabel('Début', { exact: true }).fill('2026-12-20');
    await expect(dialog(mobile).getByLabel('Fin incluse')).toHaveValue('2026-12-20');
    await commit(mobile);
    await sync(mobile);
    await mobile.reload();
    await sync(mobile);
    await expect(note).toBeVisible();
    await expect(agenda(page).getByRole('button', { name: /Note privée|Projet libre/ })).toHaveCount(0);

    await edit(mobile).click();
    const loadImport = async value => {
      await mobile.getByRole('button', { name: 'Importer un planning individuel' }).click();
      await dialog(mobile).getByLabel('Fichier du planning').setInputFiles({
        name: 'planning.json', mimeType: 'application/json', buffer: Buffer.from(JSON.stringify(value)),
      });
    };
    await loadImport({ version: 1, events: [{}] });
    await expect(dialog(mobile).getByRole('alert')).toContainText('Vérifie');
    await mobile.keyboard.press('Escape');
    const imported = { id: 'revisions', referenceId: null, title: 'Import synthétique', type: 'revision',
      start: '2026-12-21', end: '2026-12-21', unit: null, location: '', description: '', startTime: null, endTime: null };
    const file = { version: 1, events: [imported] };
    await loadImport(file);
    await expect(dialog(mobile).getByText('Import synthétique', { exact: false })).toBeVisible();
    await dialog(mobile).getByRole('button', { name: 'Confirmer l’import' }).click();
    await sync(mobile);
    await loadImport(file);
    await expect(dialog(mobile).getByText(/0 période.*1 déjà/)).toBeVisible();
    await mobile.keyboard.press('Escape');
    await event(mobile, 'Import synthétique').click();
    await expect(dialog(mobile).getByText(/Chevauchement possible avec Noël/)).toBeVisible();
    await dialog(mobile).getByLabel('Titre').fill('Import modifié');
    await commit(mobile);
    await sync(mobile);
    await expect(event(mobile, 'Import modifié')).toBeVisible();

    await mobile.evaluate(() => window.BpreaAppearance.updatePreferences({
      brightness: 'dark', colorMode: 'custom', customColor: '#406780',
    }));
    await expect(mobile.locator('html')).toHaveAttribute('data-theme', 'dark');
    await event(mobile, 'Import modifié').click();
    expect(await dialog(mobile).evaluate(element => element.scrollWidth <= element.clientWidth + 1)).toBe(true);
    await mobile.keyboard.press('Escape');
    expect(await mobile.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
    await mobile.getByRole('button', { name: 'Réinitialiser les modifications du planning' }).click();
    await dialog(mobile).getByRole('button', { name: 'Confirmer la réinitialisation' }).click();
    await sync(mobile);
    await expect(event(mobile, 'Import synthétique')).toBeVisible();
    await expect(note).toBeVisible();
    await mobile.getByRole('button', { name: 'Effacer mes événements personnels' }).click();
    await dialog(mobile).getByRole('button', { name: 'Confirmer l’effacement' }).click();
    await sync(mobile);
    await expect(note).toHaveCount(0);

    await mobile.goto(LOCAL_SITE + 'profil.html#mon-parcours');
    await mobile.getByRole('group', { name: 'Mes épreuves' }).getByRole('checkbox', { name: 'UC01' }).check();
    await mobile.getByRole('button', { name: 'Enregistrer mon parcours', exact: true }).click();
    await expect(mobile.locator('[data-parcours-message]')).toContainText('enregistré et synchronisé');
    await mobile.goto(path);
    await sync(mobile);
    await mobile.getByText('Épreuves sans date confirmée').click();
    await mobile.getByRole('button', { name: 'Renseigner une date' }).click();
    const [today, next] = await mobile.evaluate(() => {
      const now = new Date();
      const iso = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Paris' });
      const current = iso.format(now);
      now.setDate(now.getDate() + 3);
      return [current, iso.format(now)];
    });
    await dialog(mobile).getByLabel('Date personnelle indicative').fill(next);
    await dialog(mobile).getByRole('button', { name: 'Enregistrer la date' }).click();
    await sync(mobile);
    await month(mobile).fill(next.slice(0, 7));
    await expect(agenda(mobile).getByText('Parcours BPREA · Date personnelle indicative')).toBeVisible();
    await mobile.getByText('Préparer mes examens', { exact: true }).click();
    const nextExam = mobile.locator('.exam-preparation');
    if (today <= '2027-01-29' && next >= '2027-01-28') {
      await expect(nextExam.getByRole('heading', { name: 'Examen UC4' })).toBeVisible();
    } else {
      await expect(nextExam.getByText(/Date personnelle indicative/)).toBeVisible();
    }

    await mobile.goto(LOCAL_SITE + 'profil.html');
    await mobile.getByRole('button', { name: 'Se déconnecter', exact: true }).click();
    await expect(mobile.getByRole('heading', { name: 'Connexion nécessaire' })).toBeVisible();
    await mobile.goto(path);
    await expect(event(mobile, 'UC1 · Parcours à configurer')).toBeVisible();
    await expect(event(mobile, 'Import synthétique')).toHaveCount(0);
    await signInDrill(mobile, a);
    await mobile.goto(path);
    await sync(mobile);
    await expect(event(mobile, 'Import synthétique')).toHaveCount(0);
  } finally {
    await device.close();
    for (const student of students.toReversed()) await student.cleanup();
  }
});

test('Calendrier hors connexion, conflit de révision et reprise sur un deuxième navigateur', async ({ page, browser }) => {
  test.setTimeout(90000);
  const device = await browser.newContext();
  let account;
  try {
    account = await createDrillStudent();
    await configureDrillPage(page, account.environment);
    await signInDrill(page, account);
    await page.goto(path);
    await sync(page);
    const second = await device.newPage();
    await configureDrillPage(second, account.environment);
    await signInDrill(second, account);
    await second.goto(path);
    await sync(second);

    const calendarRpc = '**/rest/v1/rpc/personal_save_calendar';
    const fail = route => route.abort();
    await page.route(calendarRpc, fail);
    await page.context().setOffline(true);
    await add(page, 'Édition en attente', '2026-12-19');
    await expect.poll(async () => (await personalRecords(page, CALENDAR_DB))[0]?.draft?.value.events[0]?.title).toBe('Édition en attente');
    await expect(status(page)).toContainText('Synchronisation en attente');
    await page.context().setOffline(false);
    await page.reload();
    await expect(event(page, 'Édition en attente')).toBeVisible();
    await add(second, 'Édition synchronisée', '2026-12-20');
    await sync(second);
    await page.unroute(calendarRpc, fail);
    await page.evaluate(() => window.dispatchEvent(new Event('online')));
    await expect(status(page)).toContainText('Un autre appareil');
    await expect(event(page, 'Édition en attente')).toBeVisible();
    page.once('dialog', confirmation => confirmation.accept());
    await page.getByRole('button', { name: 'Garder ma version' }).click();
    await sync(page);
    await second.reload();
    await sync(second);
    await expect(event(second, 'Édition en attente')).toBeVisible();
    await expect(event(second, 'Édition synchronisée')).toHaveCount(0);
    const result = await account.client.from('calendar_preferences').select('preferences,revision').single();
    expect(result.error).toBeNull();
    expect(result.data.revision).toBe(2);
    const retry = await account.client.rpc('personal_save_calendar', {
      p_user_id: account.userId, p_preferences: emptyCalendar(), p_operation_id: randomUUID(), p_expected_revision: 1,
    });
    expect(retry.data.status).toBe('conflict');
  } finally {
    await device.close();
    await account?.cleanup();
  }
});
