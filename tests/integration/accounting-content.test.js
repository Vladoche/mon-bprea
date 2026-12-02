import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { expect, it } from 'vitest';
import { chapters, families } from '../../assets/accounting-catalog.js';
import { lessons, quizQuestionCount } from '../../assets/content.js';
import { accountingQuizzes } from '../../assets/content-uc4-quiz.js';
import { accountingReadings } from '../../assets/content-uc4-reading.js';
import { validateDrillQuestion } from '../../assets/drill-bank.js';
import { selectWeeklyQuestions } from '../../assets/drill-engine.js';
import { getUnitExamStats } from '../../assets/exam-stats.js';
import { learningOverview } from '../../assets/learning-overview.js';

const bank = JSON.parse(readFileSync(new URL('../../assets/drill-bank.json', import.meta.url), 'utf8'));
const courses = lessons.filter(lesson => lesson.unit === 'uc4');

it('relie les 35 leçons, 105 questions et 30 familles dans le catalogue', () => {
  expect(new Set(lessons.map(lesson => lesson.id)).size).toBe(lessons.length);
  expect(lessons.filter(lesson => lesson.unit === 'uc3').map(lesson => lesson.id))
    .toEqual(['matiere-organique', 'rapport-cn', 'pedofaune', 'pedoflore']);
  expect(courses).toHaveLength(35);
  expect(chapters.map(chapter => courses.filter(lesson => lesson.chapter === chapter).length)).toEqual([4, 3, 4, 4, 4, 4, 4, 4, 4]);
  expect(Object.keys(accountingReadings).sort()).toEqual(courses.map(lesson => lesson.id).sort());
  const practices = new Set();
  const prompts = new Set();
  for (const lesson of courses) {
    const body = accountingReadings[lesson.id];
    expect(body).toMatch(/Objectif[\s\S]*Comprendre la notion[\s\S]*Appliquer la méthode[\s\S]*Exemple agricole résolu[\s\S]*Erreurs fréquentes/);
    expect(body + JSON.stringify(lesson)).not.toMatch(/drive\.google\.com|docs\.google\.com|chatgpt\.com\/library|libfile_/);
    expect(lesson.essentials.length).toBeGreaterThanOrEqual(2);
    expect(lesson.practice.length).toBeGreaterThan(0);
    for (const id of lesson.practice) {
      expect(families.find(family => family.id === id)?.chapter).toBe(chapters.indexOf(lesson.chapter));
      practices.add(id);
    }
    const quiz = accountingQuizzes[lesson.id];
    expect(quiz).toHaveLength(quizQuestionCount(lesson));
    expect(quiz).toHaveLength(3);
    for (const question of quiz) {
      expect(question.q && question.why && Number.isInteger(question.answer) && question.options[question.answer]).toBeTruthy();
      expect(new Set(question.options.map(item => item.trim())).size).toBe(question.options.length);
      prompts.add(question.q);
    }
  }
  expect(prompts.size).toBe(105);
  expect([...practices].sort()).toEqual(families.map(family => family.id).sort());
  for (const family of families) expect(courses.find(lesson => lesson.id === family.lesson)?.practice).toContain(family.id);
});

it('valide les 90 questions UC4 et les références vers les leçons, avec une série de dix', () => {
  expect(bank.version).toBe(1);
  expect(bank.questions.every(validateDrillQuestion)).toBe(true);
  expect(new Set(bank.questions.map(question => question.id)).size).toBe(bank.questions.length);
  expect(bank.questions.filter(question => question.unit === 'uc3')).toHaveLength(12);
  const questions = bank.questions.filter(question => question.unit === 'uc4');
  const historical = bank.questions.filter(question => !question.id.startsWith('uc4b-drill-'));
  expect(createHash('sha256').update(JSON.stringify(historical)).digest('hex'))
    .toBe('22ea241c427cf7aed0152ba15e086d81602dca70a73411e0204245089c610e95');
  expect(chapters.map(chapter => questions.filter(question => question.chapter === chapter).length)).toEqual(Array(9).fill(10));
  expect(new Set(questions.map(question => question.prompt)).size).toBe(90);
  for (const { reference, chapter } of questions) {
    const course = courses.find(lesson => reference.url === `cours.html?id=${lesson.id}`);
    expect(course).toMatchObject({ chapter, title: reference.title });
  }
  const selected = selectWeeklyQuestions(bank.questions, 'uc4', '2026-W49');
  expect(selected).toHaveLength(10);
  expect(new Set(selected.map(question => question.id)).size).toBe(10);
  const nineWeeks = Array.from({ length: 9 }, (_, index) => `2026-W${40 + index}`);
  const rotation = nineWeeks.flatMap(week => selectWeeklyQuestions(bank.questions, 'uc4', week).map(question => question.id));
  expect(new Set(rotation).size).toBe(90);
});

it('retrouve la progression et les scores UC4 sans charger les questions', () => {
  const done = true;
  const completedAt = '2026-11-30T10:00:00.000Z';
  const progress = { 'uc4-construire-bilan': { done, quizAttempts: [{ score: 2, total: 3, completedAt }] } };
  const model = learningOverview({ mode: 'visitor', view: { progress } }, Date.parse('2026-11-30T11:00:00.000Z'));
  expect(model.units.find(item => item.unit.id === 'uc4')).toMatchObject({ count: 35, done: 1 });
  expect(model.resume?.lesson.id).toBe('uc4-construire-bilan');
  expect(getUnitExamStats('uc4', lessons, progress)).toMatchObject({
    availableQuestions: 105, completedQuestions: 3, correctAnswers: 2, answeredQuestions: 3, attemptCount: 1,
  });
});
