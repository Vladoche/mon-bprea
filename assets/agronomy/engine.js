import { randomFor } from '../seeded-random.js';
import { AGRONOMY_FAMILIES, AGRONOMY_LEVELS } from './catalog.js';
import { saturationExercise, mineralExercise } from './chemical-exercises.js';
import { buildDiagnostic } from './diagnostic.js';
import { balanceExercise, lossExercise, stockExercise } from './organic-exercises.js';
import { battanceExercise, grainExercise, triangleExercise } from './physical-exercises.js';
import { buildInterventionDiagnostic } from './intervention-diagnostic.js';
import { buildInterventionExercise } from './intervention-exercises.js';
import { generateSoilScenario } from './scenario.js';
import { qualitativeExercise } from './qualitative-exercises.js';

export { AGRONOMY_FAMILIES, AGRONOMY_LEVELS } from './catalog.js';
export { evaluateAgronomyStep } from './evaluation.js';
export const AGRONOMY_GENERATOR_VERSION = 'uc3a-1';
export const INTERVENTION_GENERATOR_VERSION = 'uc3b-1';
const newFamily = /^(BAS|HUM|N\d|PK|HYD|IRR)/;

const numericalExercises = {
  PHY02: grainExercise, PHY03: triangleExercise, PHY06: battanceExercise,
  BIO05: stockExercise, BIO06: lossExercise, BIO07: balanceExercise,
  CHI03: saturationExercise, CHI04: mineralExercise,
};

export function generateAgronomy(familyId, levelId, seed, { historical = false } = {}) {
  const family = AGRONOMY_FAMILIES.find(item => item.id === familyId);
  if (!family) throw new RangeError('Famille agronomique inconnue.');
  if (!AGRONOMY_LEVELS.some(item => item.id === levelId)) throw new RangeError('Niveau agronomique inconnu.');
  const rawSeed = String(seed);
  if (!/^\d{1,10}$/.test(rawSeed) || Number(rawSeed) > 0xffffffff) throw new RangeError('Choisis un numéro de variante entier entre 0 et 4 294 967 295.');
  const seedId = String(Number(rawSeed));
  const id = `${familyId}:${levelId}:${seedId}`;
  const complete = familyId === 'DIA02' && !historical;
  const added = newFamily.test(familyId);
  const version = complete || added ? INTERVENTION_GENERATOR_VERSION : AGRONOMY_GENERATOR_VERSION;
  const random = randomFor(`${version}:${id}`);
  let exercise;
  if (complete) exercise = buildInterventionDiagnostic(generateSoilScenario(random, levelId), levelId, random);
  else if (added) exercise = buildInterventionExercise(familyId, generateSoilScenario(random, levelId), levelId, random);
  else if (family.type === 'diagnostic') exercise = buildDiagnostic(generateSoilScenario(random, levelId), levelId);
  else if (family.type === 'numerical') exercise = numericalExercises[familyId](random, levelId);
  else exercise = qualitativeExercise(familyId, random, levelId);
  for (const stage of exercise.steps) {
    for (const field of stage.fields) {
      if (field.type === 'choice') field.choices = random.shuffle(field.choices).map(item => ({ ...item }));
    }
  }
  return { id, familyId, levelId, seed: seedId, version, title: family.label, ...exercise };
}
