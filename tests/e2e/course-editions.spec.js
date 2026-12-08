import { expect, test } from '@playwright/test';
import { findCourse } from '../../assets/content.js';
import { createCourseQuizAPI } from './course-quiz-api.js';

const current = 'uc4-cours-fondements';
const previous = 'uc4-chaine-comptable';
const oldAttempt = { score: 3, total: 3, completedAt: '2026-12-01T10:00:00.000Z' };
const archives = '#archives-des-cours';

test('lecture approfondie, sections stables et navigation clavier en mode sombre', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() => localStorage.setItem('bprea-demo-appearance-device-v1',
    JSON.stringify({ version: 1, season: 'winter', brightness: 'dark' })));
  await page.goto('cours.html?id=' + current + '#' + previous);
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  const chapter = page.locator('#' + previous);
  await expect(chapter).toBeFocused();
  const toc = page.getByRole('navigation', { name: 'Sommaire' });
  const link = toc.getByRole('link', { name: 'Identifier ce que chaque pièce prouve' });
  await expect(toc.locator('ol ol').filter({ has: page.getByRole('link', { name: 'Identifier ce que chaque pièce prouve' }) })).toBeVisible();
  await link.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#pieces-et-preuves')).toBeFocused();
  await expect(page.getByRole('heading', { name: 'Fiche de révision' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);

  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto('exercices.html?id=uc4-cours-analytique-diagnostic');
  await expect(page.locator('[data-question]')).toHaveCount(28);
  await page.addStyleTag({ content: 'html{font-size:200%!important}' });
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('la bascule du catalogue expose les anciennes évaluations et leurs liens dans l’archive', async ({ page }) => {
  const requests = [];
  page.on('request', request => requests.push(request.url()));
  await page.goto('uc.html?id=uc4');
  const archive = page.locator(archives);
  await expect(archive).not.toHaveAttribute('open');
  await expect(page.locator('.unit-syllabus').getByRole('link', { name: findCourse(current).title })).toBeVisible();
  expect(requests.some(url => url.includes('/assets/chapitres/'))).toBe(false);

  await page.goto('uc.html?id=uc4#chapitre-les-fondamentaux-de-la-comptabilite');
  await expect(archive).toHaveAttribute('open', '');
  await archive.getByRole('link', { name: findCourse(previous).title }).click();
  await expect(page.getByText('Édition historique', { exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Étudier cette notion dans le cours approfondi' })).toHaveAttribute('href',
    'cours.html?id=' + current + '#' + previous);
  await page.getByRole('link', { name: 'Faire le QCM' }).click();
  await expect(page.getByRole('heading', { name: 'QCM de l’édition historique' })).toBeVisible();
  await expect(page.locator('[data-question]')).toHaveCount(3);
});

test('la nouvelle évaluation et l’ancien 3/3 restent indépendants après rechargement', async ({ page }) => {
  await page.addInitScript(({ id, attempt }) => {
    const key = 'bprea-demo-progress-v1';
    if (!localStorage.getItem(key)) {
      localStorage.setItem(key, JSON.stringify({ [id]: { done: true, score: 3, quizAttempts: [attempt] } }));
    }
  }, { id: previous, attempt: oldAttempt });
  await page.goto('exercices.html?id=' + current);
  await expect(page.locator('#quiz-history')).toContainText('Aucune tentative');
  const questions = await findCourse(current).questions();
  await expect(page.locator('[data-question]')).toHaveCount(questions.length);
  for (const [index, question] of questions.entries()) {
    await page.locator('input[name="q' + index + '"][value="' + question.answer + '"]').check();
  }
  await page.getByRole('button', { name: 'Corriger mes réponses' }).click();
  await expect(page.locator('#quiz-history')).toContainText('18 / 18');
  await expect(page.getByRole('link', { name: 'Revoir la section du cours' }).first()).toHaveAttribute('href',
    'cours.html?id=' + current + '#uc4-pourquoi-comptabilite');
  await page.reload();
  await expect(page.locator('#quiz-history')).toContainText('18 / 18');
  await page.goto('exercices.html?id=' + previous);
  await expect(page.locator('[data-question]')).toHaveCount(3);
  await expect(page.locator('#quiz-history')).toContainText('3 / 3');
});

test('une nouvelle tentative reprend le même UUID après perte d’acquittement et reste dans le compte', async ({ page, browser }) => {
  const api = createCourseQuizAPI();
  await api.install(page.context(), 'A');
  await page.goto('exercices.html?id=' + current);
  await expect(page.locator('#quiz-history-source')).toContainText('compte');
  api.loseQuizAck = true;
  const questions = await findCourse(current).questions();
  for (const [index, question] of questions.entries()) {
    await page.locator('input[name="q' + index + '"][value="' + question.answer + '"]').check();
  }
  await page.getByRole('button', { name: 'Corriger mes réponses' }).click();
  await expect(page.locator('#quiz-history')).toContainText('18 / 18');
  const attempt = page.locator('#quiz-history [data-attempt-id]');
  const id = await attempt.getAttribute('data-attempt-id');
  expect(id).toBeTruthy();
  await page.reload();
  await expect(page.locator('#quiz-history [data-attempt-id]')).toHaveAttribute('data-attempt-id', id);
  await expect.poll(() => api.attempts.size).toBe(1);

  const other = await browser.newContext({ baseURL: 'http://127.0.0.1:4173/' });
  try {
    await api.install(other, 'B');
    const pageB = await other.newPage();
    await pageB.goto('exercices.html?id=' + current);
    await expect(pageB.locator('#quiz-history-source')).toContainText('compte');
    await expect(pageB.locator('#quiz-history')).toContainText('Aucune tentative');
  } finally { await other.close(); }
});
