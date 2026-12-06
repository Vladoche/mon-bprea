import { biochemistrySituations } from './qualitative-biochemistry.js';
import { physicalSituations, plantSituations } from './qualitative-physical.js';
import { choice, group, option, row, step, writing } from './schema.js';
import { AGRONOMY_LEVELS } from './catalog.js';

export const QUALITATIVE_SITUATIONS = { ...physicalSituations, ...biochemistrySituations, ...plantSituations };

export function qualitativeExercise(id, random, level) {
  const cases = QUALITATIVE_SITUATIONS[id][AGRONOMY_LEVELS.findIndex(item => item.id === level)];
  const example = random.pick(cases);
  const fields = [choice('reading', example.question, 'answer-1',
    example.answers.map((label, index) => option(`answer-${index + 1}`, label)), 'Appuie-toi sur les observations et les méthodes décrites.')];
  const rubric = ['Je cite un fait concret du cas et le lien avec mon raisonnement.',
    'Je précise une vérification qui peut confirmer ou infirmer mon interprétation.'];
  if (level !== 'fundamentals') fields.push(writing('explanation', 'Justifie ta lecture et propose une vérification', 'Appuie-toi sur une observation, une mesure comparable ou un protocole.'));
  if (level === 'advanced') {
    fields.push(writing('alternative', 'Quelle information pourrait modifier ta conclusion ?', 'Donne une autre hypothèse ou une information manquante et son intérêt.'));
    rubric.push('Je distingue le fait établi de l’hypothèse et je donne une donnée susceptible de changer mon avis.');
  }
  return {
    bulletin: [group(example.title, [row('Situation fictive', example.evidence)])],
    steps: [step('practice', 'Observer, interpréter et vérifier',
      'Compare les interprétations aux informations de la situation.', fields, example.explanation,
      level === 'fundamentals' ? undefined : rubric)],
  };
}
