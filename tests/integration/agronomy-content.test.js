import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { AGRONOMY_FAMILIES } from '../../assets/agronomy/catalog.js';
import { findCourse, historicalLessons, quizQuestionCount } from '../../assets/content.js';
import { agronomyQuizzes } from '../../assets/content-uc3-quiz.js';
import { agronomyReadings } from '../../assets/content-uc3-reading.js';
import { validateDrillQuestion } from '../../assets/drill-bank.js';
import { selectWeeklyQuestions } from '../../assets/drill-engine.js';
import { unitLessons } from '../../assets/learning-pages.js';

const bank = JSON.parse(readFileSync(new URL('../../assets/drill-bank.json', import.meta.url), 'utf8'));
const courses = unitLessons(historicalLessons, 'uc3');
const historicalCourses = courses.filter(lesson => lesson.quiz);
const originalBank = bank.questions.filter(question => question.unit === 'uc3' && !/^uc3[ab]-drill-/.test(question.id));
const hash = data => createHash('sha256').update(JSON.stringify(data)).digest('hex');

it('conserve les identifiants, indices et réponses historiques de l’UC3', () => {
  expect(historicalCourses.map(lesson => lesson.id)).toEqual(['matiere-organique', 'rapport-cn', 'pedofaune', 'pedoflore']);
  expect(hash(historicalCourses.map(lesson => [lesson.id, lesson.quiz])))
    .toBe('f69a448084050709330e2626b0247115fbbb48721aa637ac8221dd87264ea122');
  expect(originalBank).toHaveLength(12);
  expect(hash(originalBank)).toBe('2cf2385e82f66dc2a072a2ff5097d66679bc57ffb760ffca69b1edc42df92f2e');
});

it('relie les 19 leçons, 57 QCM et 20 activités aux trois chapitres', () => {
  expect(courses.map(lesson => lesson.order)).toEqual(Array.from({ length: 19 }, (_, index) => index + 1));
  const chapters = [...new Set(courses.map(lesson => lesson.chapter))];
  expect(chapters.map(chapter => courses.filter(lesson => lesson.chapter === chapter).length)).toEqual([6, 8, 5]);
  const expectedNewIds = courses.filter(lesson => !lesson.body).map(lesson => lesson.id).sort();
  expect(Object.keys(agronomyReadings).sort()).toEqual(expectedNewIds);
  expect(Object.keys(agronomyQuizzes).sort()).toEqual(expectedNewIds);
  expect(expectedNewIds).toHaveLength(15);
  const exerciseIds = new Set();
  const prompts = new Set();
  for (const lesson of courses) {
    const body = lesson.body ?? agronomyReadings[lesson.id];
    expect(body).toMatch(/<(table|div class="soil-flow")/);
    expect(body).not.toMatch(/drive\.google\.com|docs\.google\.com|getAuthLink|libfile_/);
    if (!lesson.body) expect(body).toMatch(/Objectif[\s\S]*Comprendre la notion[\s\S]*Appliquer la méthode[\s\S]*Exemple maraîcher résolu[\s\S]*Erreurs fréquentes/);
    expect(lesson.practice.length).toBeGreaterThan(0);
    for (const id of lesson.practice) exerciseIds.add(id);
    const questions = lesson.quiz ?? agronomyQuizzes[lesson.id];
    expect(questions).toHaveLength(quizQuestionCount(lesson));
    expect(questions).toHaveLength(3);
    for (const { q, options, answer, why } of questions) {
      expect(q && why && Number.isInteger(answer) && options[answer]).toBeTruthy();
      expect(new Set(options).size).toBe(options.length);
      prompts.add(q);
    }
  }
  expect(prompts.size).toBe(57);
  expect([...exerciseIds].sort()).toEqual(AGRONOMY_FAMILIES.filter(family => /^(PHY|BIO|CHI|DIA)/.test(family.id)).map(family => family.id).sort());
});

it('sélectionne dix questions distinctes par semaine et dessert les cours UC3', async () => {
  const questions = bank.questions.filter(question => question.unit === 'uc3');
  expect(questions).toHaveLength(132);
  expect(new Set(questions.map(question => question.id)).size).toBe(132);
  expect(new Set(questions.map(question => question.prompt)).size).toBe(132);
  for (const question of questions) {
    expect(validateDrillQuestion(question)).toBeTruthy();
    if (question.id.startsWith('uc3b-drill-')) {
      const match = /^cours\.html\?id=(uc3-cours-[a-z-]+)#([a-z-]+)$/.exec(question.reference.url);
      expect(match).toBeTruthy();
      const course = findCourse(match[1]);
      const { body } = await course.reading();
      expect(body).toContain('id="' + match[2] + '"');
      continue;
    }
    const course = courses.find(lesson => lesson.id === question.sourceLesson);
    expect(question.reference).toEqual({ title: course.title, url: `cours.html?id=${course.id}` });
    expect(question.chapter).toBe(course.chapter);
  }
  const weeks = Array.from({ length: 16 }, (_, index) => selectWeeklyQuestions(questions, 'uc3', `2026-W${String(1 + index).padStart(2, '0')}`));
  expect(weeks.map(week => new Set(week.map(question => question.id)).size)).toEqual(Array(16).fill(10));
  expect(new Set(weeks.slice(0, 13).flat().map(question => question.id)).size).toBe(130);
  expect(new Set(weeks.flat().map(question => question.id)).size).toBe(132);
});
