import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { expect, it } from 'vitest';
import { chapters, families } from '../../assets/accounting-catalog.js';
import { historicalLessons as lessons, quizQuestionCount } from '../../assets/content.js';
import { accountingQuizzes } from '../../assets/content-uc4-quiz.js';
import { accountingReadings } from '../../assets/content-uc4-reading.js';
import { validateDrillQuestion } from '../../assets/drill-bank.js';
import { selectWeeklyQuestions } from '../../assets/drill-engine.js';
import { getUnitExamStats } from '../../assets/exam-stats.js';
import { learningOverview } from '../../assets/learning-overview.js';

const bank = JSON.parse(readFileSync(new URL('../../assets/drill-bank.json', import.meta.url), 'utf8'));
const courses = lessons.filter(lesson => lesson.unit === 'uc4');

it('relie 59 leçons, 177 questions et 53 familles dans le catalogue', () => {
  expect(new Set(lessons.map(lesson => lesson.id)).size).toBe(lessons.length);
  expect(lessons.filter(lesson => lesson.unit === 'uc3' && !lesson.id.startsWith('uc3-')).map(lesson => lesson.id))
    .toEqual(['matiere-organique', 'rapport-cn', 'pedofaune', 'pedoflore']);
  expect(courses).toHaveLength(59);
  expect(chapters.map(chapter => courses.filter(lesson => lesson.chapter === chapter).length)).toEqual([4, 3, 7, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 5]);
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
  expect(prompts.size).toBe(177);
  expect(families).toHaveLength(53);
  expect([...practices].sort()).toEqual(families.map(family => family.id).sort());
  for (const family of families) expect(courses.find(lesson => lesson.id === family.lesson)?.practice).toContain(family.id);
});

it('valide les 150 questions UC4, la banque historique et la rotation de séries de dix', () => {
  expect(bank.version).toBe(1);
  expect(bank.questions.every(validateDrillQuestion)).toBe(true);
  expect(new Set(bank.questions.map(question => question.id)).size).toBe(bank.questions.length);
  const questions = bank.questions.filter(question => question.unit === 'uc4');
  const historical = bank.questions.filter(question => !/^(?:uc3a|uc3b|uc3c|uc4c)-drill-/.test(question.id));
  expect(createHash('sha256').update(JSON.stringify(historical)).digest('hex'))
    .toBe('2d1b3d3ad2e2ec38ccc709c508cc521798485b9d05821f8b90dfc89bd334fe72');
  expect(chapters.map(chapter => questions.filter(question => question.chapter === chapter).length)).toEqual([10, 10, 17, 10, 10, 12, 10, 11, 10, 10, 10, 10, 10, 10]);
  expect(new Set(questions.map(question => question.prompt)).size).toBe(150);
  for (const { reference, chapter } of questions) {
    const course = courses.find(lesson => reference.url === `cours.html?id=${lesson.id}`);
    expect(course).toMatchObject({ chapter, title: reference.title });
  }
  const selected = selectWeeklyQuestions(bank.questions, 'uc4', '2026-W49');
  expect(selected).toHaveLength(10);
  expect(new Set(selected.map(question => question.id)).size).toBe(10);
  const weeks = Array.from({ length: 15 }, (_, index) => `2026-W${30 + index}`);
  const rotation = weeks.flatMap(week => selectWeeklyQuestions(bank.questions, 'uc4', week).map(question => question.id));
  expect(new Set(rotation).size).toBe(150);
});

it('retrouve la progression et les scores UC4 sans charger les questions', () => {
  const done = true;
  const completedAt = '2026-11-30T10:00:00.000Z';
  const progress = { 'uc4-construire-bilan': { done, quizAttempts: [{ score: 2, total: 3, completedAt }] } };
  const model = learningOverview({ mode: 'visitor', view: { progress } }, Date.parse('2026-11-30T11:00:00.000Z'));
  expect(model.units.find(item => item.unit.id === 'uc4')).toMatchObject({ count: 9, done: 0 });
  expect(model.archived.find(item => item.lesson.id === 'uc4-construire-bilan')).toMatchObject({ done: true });
  expect(model.resume).toBeNull();
  expect(getUnitExamStats('uc4', lessons, progress)).toMatchObject({
    availableQuestions: 177, completedQuestions: 3, correctAnswers: 2, answeredQuestions: 3, attemptCount: 1,
  });
});
