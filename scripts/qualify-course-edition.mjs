import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { authoredChapters, chapterPlan } from '../assets/course-chapters.js';
import { historicalLessons, quizQuestionCount } from '../assets/content.js';
import { agronomyReadings } from '../assets/content-uc3-reading.js';
import { accountingReadings } from '../assets/content-uc4-reading.js';
import { countCourseWords } from './course-word-count.mjs';

const { wordsByLesson } = JSON.parse(await readFile(new URL('course-volume-baseline.json', import.meta.url), 'utf8'));
const legacyById = new Map(historicalLessons.map(lesson => [lesson.id, lesson]));
const replacements = chapterPlan.flatMap(chapter => chapter.replaces);
assert.equal(new Set(replacements).size, replacements.length, 'Les anciennes leçons doivent avoir une seule destination.');
assert.deepEqual([...replacements].sort(), [...legacyById.keys()].sort(), 'Cartographie historique incomplète.');
assert.deepEqual(Object.keys(wordsByLesson).sort(), [...legacyById.keys()].sort(), 'Relevé de référence incomplet.');
assert.equal(new Set(chapterPlan.map(chapter => chapter.id)).size, chapterPlan.length);
for (const chapter of chapterPlan) {
  assert(!legacyById.has(chapter.id), 'L’évaluation doit avoir une nouvelle identité.');
  for (const id of chapter.replaces) {
    assert.equal(chapter.unit, legacyById.get(id).unit);
    const historicalLesson = legacyById.get(id);
    const reading = historicalLesson.body ?? agronomyReadings[id] ?? accountingReadings[id];
    assert(Number.isSafeInteger(wordsByLesson[id]) && wordsByLesson[id] > 0);
    assert.equal(countCourseWords(reading), wordsByLesson[id], id + ' — écart du corps de lecture historique.');
    assert.equal(quizQuestionCount(historicalLesson), 3, 'La taille historique du QCM doit être conservée.');
  }
}

const authoredById = new Map(authoredChapters.map(chapter => [chapter.id, chapter]));
const results = [];
const missing = [];
for (const planned of chapterPlan) {
  const before = planned.replaces.reduce((total, id) => total + wordsByLesson[id], 0);
  const target = before ? before * 4 : planned.indicativeWordMinimum;
  const chapter = authoredById.get(planned.id);
  if (!chapter) {
    missing.push(planned.id);
    results.push({ unit: planned.unit, course: planned.id, lessons: planned.replaces.length, before, target });
    continue;
  }

  const [{ body: html, essentials }, quiz] = await Promise.all([chapter.reading(), chapter.questions()]);
  assert(essentials.length >= 3 && essentials.every(point => point.trim()), chapter.id + ' — fiche de révision incomplète.');
  const headings = [...html.matchAll(/<h[23]\b([^>]*)>/gi)];
  const anchors = headings.map(([, attributes]) => /\bid="([a-z0-9-]+)"/.exec(attributes)?.[1]);
  const after = countCourseWords(html);
  assert(anchors.every(Boolean), chapter.id + ' — chaque titre doit avoir une ancre explicite.');
  assert.equal(new Set(anchors).size, anchors.length, chapter.id + ' — ancre dupliquée.');
  assert(planned.replaces.every(id => anchors.includes(id)), chapter.id + ' — ancre historique manquante.');
  if (before) assert(after >= target, chapter.id + ' — ' + after + ' mots mesurés pour un seuil de ' + target);
  assert.equal(chapter.minutes, Math.ceil(after / 180), chapter.id + ' — durée de lecture à recalculer.');
  assert.equal(quiz.length, quizQuestionCount(chapter), chapter.id + ' — taille réelle du QCM.');
  assert(quiz.length >= planned.minimumQuestions, chapter.id + ' — couverture du QCM à compléter.');
  assert.equal(new Set(quiz.map(question => question.q)).size, quiz.length, chapter.id + ' — question répétée.');
  for (const question of quiz) {
    assert(question.q?.trim() && anchors.includes(question.section) && question.why?.trim(), chapter.id + ' — correction ou section manquante.');
    assert(Array.isArray(question.options) && question.options.length >= 3);
    assert(question.options.every(option => typeof option === 'string' && option.trim()));
    assert.equal(new Set(question.options).size, question.options.length);
    assert(Number.isInteger(question.answer) && question.answer >= 0 && question.answer < question.options.length);
  }
  assert(planned.replaces.every(id => quiz.some(question => question.section === id)),
    chapter.id + ' — une compétence historique est absente des liens de correction.');
  const examples = (html.match(/\bclass="course-example"/g) ?? []).length;
  assert(examples >= (before ? 2 : 4), chapter.id + ' — exemples résolus insuffisants.');
  if (!before) {
    const sections = anchors.filter(anchor => quiz.some(question => question.section === anchor));
    assert(sections.length >= 5, chapter.id + ' — couverture du QCM à compléter.');
    if (after < target && process.argv.includes('--editorial-targets')) process.exitCode = 1;
  }
  results.push({ unit: planned.unit, course: chapter.id, lessons: planned.replaces.length, before, target,
    after, ...(before ? { ratio: Number((after / before).toFixed(2)) } : { indicativeTargetReached: after >= target }), sections: headings.length, examples, questions: quiz.length });
}

for (const row of results) console.log(JSON.stringify(row));
if (missing.length && process.argv.includes('--complete')) {
  console.error('Édition incomplète — ' + missing.length + ' cours manquants.');
  process.exitCode = 1;
}
