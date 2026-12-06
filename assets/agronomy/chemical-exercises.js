import { assessMineral, baseSaturation, CHARGE_UNIT } from './calculations.js';
import { mineralOptions } from './diagnostic.js';
import { choice, formatValue as f, formula, group, numberField as n, option, row, step, writing } from './schema.js';
import { generateSoilScenario } from './scenario.js';

export function saturationExercise(random, level) {
  const { chemistry } = generateSoilScenario(random, level);
  const { cec, bases } = chemistry;
  const basics = level === 'fundamentals';
  const advanced = level === 'advanced';
  const chargeRows = Object.entries(bases).map(([element, item], index) =>
    row(`${element} échangeable`, item.value, !basics && index % 2 ? 'meq/100 g' : item.unit));
  const rows = [row('Méthode', chemistry.exchangeMethod), row('CEC', cec.value, cec.unit), ...chargeRows];
  if (!basics) {
    const calcium = chemistry.minerals.find(item => item.measured.indicator === 'CaO').measured;
    rows.push(row('CaO (concentration massique du bulletin)', calcium.value, calcium.unit));
  }
  const answer = baseSaturation(cec, bases);
  const fields = [
    n('base-sum', 'Somme des bases échangeables', answer.sum, CHARGE_UNIT, 'Additionne les charges de Ca, Mg, K et Na.'),
    n('saturation', 'Taux de saturation', answer.percent, '%', 'Rapporte la somme à la CEC sur une même base de charge.',
      { conversions: [0.01, 100], maximum: 100, follow: formula('ratio-percent', 'base-sum', cec.value) }),
  ];
  if (!basics) fields.push(choice('cec-unit', 'Donnée à exclure de la somme des charges', 'oxide', [
    option('magnesium', 'Mg échangeable en meq/100 g'),
    option('oxide', 'CaO en mg/kg'),
    option('potassium', 'K échangeable en cmol(+)/kg'),
  ], 'Identifie une concentration en masse.'));
  if (advanced) fields.push(writing('saturation-limit', 'La saturation suffit-elle à recommander une intervention ?', 'Précise une donnée complémentaire à vérifier.'));
  return {
    bulletin: [group('Résultats analytiques fictifs', rows)],
    steps: [step('practice', 'Rapporter le contenu à la capacité', 'Seules les charges sur une base commune entrent dans le taux de saturation.', fields,
      `Les quatre charges totalisent ${f(answer.sum)} ${CHARGE_UNIT}. Le taux vaut 100 × ${f(answer.sum)} ÷ ${f(cec.value)} = ${f(answer.percent)} %. 1 meq/100 g et 1 cmol(+)/kg sont numériquement équivalents. Le CaO en mg/kg relève d’une base massique. La saturation seule ne permet ni d’identifier une dose ni de conclure à une carence.`,
      advanced ? ['Je distingue capacité et charges réellement occupées.', 'Je demande une observation ou une analyse compatible avant de conclure.'] : undefined)],
  };
}

export function mineralExercise(random, level) {
  const { chemistry } = generateSoilScenario(random, level);
  const { measured: p, reference: pTarget } = chemistry.minerals[0];
  const { measured: k, reference: kTarget } = chemistry.minerals[1];
  const basics = level === 'fundamentals';
  const advanced = level === 'advanced';
  const pStatus = assessMineral(p, pTarget);
  const kStatus = assessMineral(k, kTarget);
  const rows = [
    row(`P₂O₅ · ${p.method}`, p.value, 'mg/kg'),
    row(`Repère P₂O₅ · ${pTarget.method}`, `${f(pTarget.low)} à ${f(pTarget.high)}`, 'ppm'),
  ];
  const fields = [choice('mineral-p', 'Position du phosphore extrait dans la plage', pStatus, mineralOptions, 'Compare les unités équivalentes et vérifie la méthode.')];
  if (!basics) {
    rows.push(row(`K₂O · ${k.method}`, k.value / 1000, 'g/kg'), row(`Repère K₂O · ${kTarget.method}`, `${f(kTarget.low)} à ${f(kTarget.high)}`, 'mg/kg'));
    fields.push(n('converted-k', 'K₂O converti en mg/kg', k.value, 'mg/kg', 'Un gramme correspond à 1 000 mg.', { conversions: [1000, 0.001] }),
      choice('mineral-k', 'Position de K₂O', kStatus, mineralOptions, 'Convertis d’abord tes unités.'));
  }
  if (advanced) {
    const incompatible = p.method === 'Olsen' ? 'Dyer' : 'Olsen';
    rows.push(row(`Ancien bulletin P₂O₅ · autre extraction (${incompatible})`, random.int(40, 120), 'mg/kg'));
    fields.push(choice('phosphorus-trend', 'Peut-on comparer directement les deux valeurs de P₂O₅ dans le temps ?', 'incomparable',
      [option('use-ratios', 'Oui, en divisant chacune par sa date'), option('incomparable', 'Non, les méthodes d’extraction diffèrent'), option('same', 'Oui, l’unité est identique')],
      'Est-ce le même dosage, même si les valeurs ont la même unité ?'),
    writing('nutrient-check', 'Observation ou analyse à ajouter avant d’évoquer une carence', 'Précise la culture, ses symptômes ou l’état du profil.'));
  }
  return {
    bulletin: [group('Extrait fictif de bulletin', rows)],
    steps: [step('practice', 'Comparer teneurs, méthodes et repères', 'Utilise uniquement les limites du cas pour une méthode compatible.', fields,
      `P₂O₅ ${p.method} : ${f(p.value)} mg/kg, ${mineralOptions.find(item => item.id === pStatus).label.toLowerCase()}. ${basics ? '' : `K₂O : ${f(k.value / 1000)} g/kg = ${f(k.value)} mg/kg, ${mineralOptions.find(item => item.id === kStatus).label.toLowerCase()}. `}${advanced ? 'Un résultat d’une autre méthode ne permet pas d’établir une tendance directe. ' : ''}Une teneur extraite ne représente ni le stock total ni une réserve entièrement accessible à la culture.`,
      advanced ? ['Je distingue une concentration extraite, un niveau souhaitable et un symptôme.', 'Je cite l’élément, l’unité et la méthode avant toute comparaison.'] : undefined)],
  };
}
