import { classifyTexture } from './texture.js';

export function readNumber(value) {
  const raw = String(value ?? '').trim().replace('−', '-');
  const frenchNumber = /^[-+]?(?:(?:\d{1,3}(?:[ \u00a0\u202f]\d{3})+|\d+)(?:[,.]\d+)?|[,.]\d+)$/;
  if (!frenchNumber.test(raw)) return NaN;
  return Number(raw.replace(/[ \u00a0\u202f]/g, '').replace(',', '.'));
}

function close(value, expected, tolerance) {
  return Number.isFinite(value) && Number.isFinite(expected) &&
    Math.abs(value - expected) <= tolerance + Number.EPSILON * 4 * Math.max(1, Math.abs(expected));
}

function followValue(follow, context) {
  const args = follow.args.map(value => {
    if (typeof value === 'number') return value;
    const field = context.fields.get(value);
    const input = readNumber(context.answers[value]);
    return field?.type === 'number' && input >= (field.minimum ?? -Infinity) && input <= (field.maximum ?? Infinity) ? input : NaN;
  });
  if (!args.every(Number.isFinite)) return undefined;
  switch (follow.operation) {
    case 'product': return args.reduce((product, value) => product * value, 1);
    case 'difference': return args.slice(1).reduce((total, value) => total - value, args[0]);
    case 'sum': return args.reduce((total, value) => total + value, 0);
    case 'positive-difference': return Math.max(0, args[0] - args[1]);
    case 'organic-mass': return args[0] === 0 ? 0 : args[1] > 0 ? args[0] / args[1] : undefined;
    case 'overflow': return Math.max(0, args[0] + args[1] - args[2]);
    case 'water-stock': return Math.max(0, Math.min(args[0] + args[1], args[2]) - args[3]);
    case 'ratio': return args[1] > 0 ? args[0] / args[1] * args[2] : undefined;
    case 'ceil-ratio': return args[1] > 0 ? Math.ceil(args[0] / args[1]) : undefined;
    case 'ratio-percent': return args[1] > 0 ? args[0] / args[1] * 100 : undefined;
    case 'texture': return args[0] + args[1] <= 100 ? classifyTexture(args[0], args[1]).id : undefined;
    default: return undefined;
  }
}

function evaluateField(field, context) {
  const { id, type, expected, tolerance, conversions, follow } = field;
  const raw = String(context.answers[id] ?? '').trim();
  if (!raw) return { id, status: 'missing', message: 'Réponse à renseigner.' };
  if (type === 'text') {
    return { id, status: 'self-assess', message: 'Relis ta réponse avec la grille. Plusieurs argumentations sont possibles.' };
  }
  const ownExpected = follow ? followValue(follow, context) : undefined;
  if (type === 'choice') {
    if (raw === expected) return { id, status: 'correct', message: 'Choix correct.' };
    const label = field.choices.find(item => item.id === expected)?.label;
    if (ownExpected !== undefined && raw === ownExpected) {
      return { id, status: 'propagated', expected: label, message: 'Choix cohérent avec les valeurs saisies. Vérifie les résultats précédents.' };
    }
    return { id, status: 'incorrect', expected: label, message: 'Reprends les données et le raisonnement du corrigé.' };
  }
  const value = readNumber(raw);
  if (!Number.isFinite(value)) {
    return { id, status: 'incorrect', expected, message: 'Saisis un nombre avec une virgule ou un point pour les décimales.' };
  }
  const inRange = value >= (field.minimum ?? -Infinity) && value <= (field.maximum ?? Infinity);
  if (inRange && close(value, expected, tolerance)) return { id, status: 'correct', message: 'Résultat correct.' };
  if (inRange && close(value, ownExpected, tolerance)) {
    const onlyRounding = follow.args.filter(term => typeof term === 'string').every(term => {
      const previous = context.fields.get(term);
      return close(readNumber(context.answers[term]), previous.expected, previous.tolerance);
    });
    if (onlyRounding) return { id, status: 'correct', message: 'Résultat cohérent avec l’arrondi de l’étape précédente.' };
    return { id, status: 'propagated', expected, message: 'Calcul cohérent avec ton résultat précédent. Vérifie la donnée reportée. Le résultat de référence figure dans le corrigé.' };
  }
  if (expected !== 0 && conversions.some(factor => close(value * factor, expected, tolerance))) {
    return { id, status: 'conversion', expected, message: `Écart compatible avec une erreur de conversion. Vérifie l’unité ${field.unit} demandée.` };
  }
  const message = inRange ? 'Vérifie les données de départ, la formule et l’ordre des opérations.'
    : 'Vérifie les valeurs possibles pour cette grandeur et son unité.';
  return { id, status: 'incorrect', expected, message };
}

export function evaluateAgronomyStep(snapshot, stepId, answers = {}) {
  const stage = snapshot.steps.find(item => item.id === stepId);
  if (!stage) throw new RangeError('Étape de diagnostic inconnue.');
  const fields = new Map(snapshot.steps.flatMap(item => item.fields).map(field => [field.id, field]));
  return stage.fields.map(field => evaluateField(field, { answers, fields }));
}
