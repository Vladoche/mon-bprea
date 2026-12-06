import { asFraction, humicBalance, organicInput, organicStock } from './calculations.js';
import { generateSoilScenario } from './scenario.js';
import { choice, formatValue as f, formula, group, numberField as n, option, row, step, writing } from './schema.js';

const unitSwitch = [0.001, 1000];
const pctSwitch = [0.01, 100];

const opening = random => ({ areaM2: random.int(40, 250) * 10, stockKg: random.int(100, 350) * 50 });

export function stockExercise(random, level) {
  const { soil } = generateSoilScenario(random, level);
  const advanced = level === 'advanced';
  const basics = level === 'fundamentals';
  const input = level === 'application' ? { ...soil, area: soil.area / 10_000, areaUnit: 'ha' } : soil;
  const stock = organicStock(input);
  const share = advanced ? soil.fineMassPercent / 100 : 1;
  const bulletin = [group('Prélèvement fictif', [
    row('Surface', input.area, input.areaUnit === 'ha' ? 'ha' : 'm²'),
    row('Épaisseur échantillonnée', input.depth, 'cm'),
    row('Densité apparente', input.bulkDensity, 't/m³'),
    row('Densité rapportée à la masse sèche', advanced ? 'Sol total par volume de sol en place' : 'Terre fine par volume de sol en place'),
    ...(advanced ? [row('Part massique de terre fine dans le sol sec', input.fineMassPercent, '%')] : []),
    row('Matière organique sur terre fine', input.moPercent, '%'),
  ])];
  const fields = [
    n('soil-volume', 'Volume de sol', stock.volumeM3, 'm³', 'Convertis épaisseur et surface en m et m².', { conversions: [0.01, 100, 10_000] }),
    n('soil-mass', 'Masse sèche de terre fine', stock.fineMassT, 't/parcelle', 'Applique la densité et, si nécessaire, la part massique de terre fine.',
      { conversions: unitSwitch, follow: formula('product', 'soil-volume', input.bulkDensity, share) }),
    n('organic-stock', 'Stock de MO de référence', stock.stockKg, 'kg/parcelle', 'Passe des tonnes aux kg, puis applique la fraction de MO.',
      { conversions: [...unitSwitch, ...pctSwitch], follow: formula('product', 'soil-mass', 1000 * input.moPercent / 100) }),
  ];
  if (!basics) fields.push(n('organic-ha', 'Stock ramené à l’hectare', stock.stockKgHa, 'kg/ha', 'Rapporte le stock à la surface exprimée en ha.',
    { conversions: [10_000 / stock.areaM2], follow: formula('product', 'organic-stock', 10_000 / stock.areaM2) }));
  return {
    bulletin, steps: [step('practice', 'De la géométrie au stock', advanced
      ? 'Distingue la masse totale et la terre fine. Le taux de MO porte sur la terre fine.'
      : 'Calcule le volume, la masse de terre et le stock de matière organique.', fields,
    `${f(stock.areaM2)} m² × ${f(stock.depthM)} m = ${f(stock.volumeM3)} m³. ${advanced ? `La masse totale vaut ${f(stock.totalMassT)} t. Après correction pour la terre fine : ` : ''}${f(stock.fineMassT)} t de terre fine donnent ${f(stock.stockKg)} kg de MO, soit ${f(stock.stockKgHa)} kg/ha. La densité est donnée dans l’énoncé, elle ne se déduit pas de la seule texture.`)],
  };
}

export function lossExercise(random, level) {
  const { stockKg, areaM2 } = opening(random);
  const basics = level === 'fundamentals';
  const advanced = level === 'advanced';
  const k2Base = random.int(14, 34);
  const k2 = advanced ? k2Base / 1000 : k2Base / 10;
  const k2Unit = advanced ? 'fraction' : '%';
  const originalHumus = random.int(30, 95);
  const input = {
    massKg: random.int(18, 60) * 10, unit: advanced ? 'kg/ha' : 'kg/parcelle',
    basis: advanced ? 'fresh' : 'dry-organic',
    ...(advanced ? { dryMatterPercent: random.int(20, 50), organicDryPercent: random.int(61, 93) } : {}),
    k1: advanced ? random.int(18, 60) : random.int(14, 52) / 100, k1Unit: advanced ? '%' : 'fraction',
  };
  const existing = { massKg: originalHumus, unit: 'kg/parcelle', basis: 'stable-humus' };
  const total = humicBalance({ stockKg, areaM2, k2, k2Unit, restitutions: [existing], inputs: basics ? [] : [input] });
  const rows = [
    row('Surface', areaM2, 'm²'), row('Stock de MO employé comme référence', stockKg, 'kg/parcelle'),
    row('Coefficient annuel K2 fourni', k2, k2Unit),
    row('Restitution du précédent déjà exprimée en humus', originalHumus, 'kg/parcelle'),
  ];
  if (!basics) rows.push(row(advanced ? 'Couvert restitué (matière brute)' : 'Couvert restitué (matière organique sèche)', input.massKg, input.unit),
    row('K1 du couvert', input.k1, input.k1Unit));
  if (advanced) rows.push(row('Part de matière sèche dans le brut', input.dryMatterPercent, '%'),
    row('Part de MO dans la matière sèche', input.organicDryPercent, '%'));
  const fields = [
    n('humus-loss', 'Pertes annuelles estimées', total.lossKg, 'kg/parcelle/an', 'Applique K2 au stock de référence.',
      { conversions: [...pctSwitch, areaM2 / 10_000] }),
  ];
  const gross = advanced ? input.massKg * areaM2 / 10_000 : input.massKg;
  const dryMass = advanced ? gross * input.dryMatterPercent / 100 : gross;
  const moDry = advanced ? dryMass * input.organicDryPercent / 100 : dryMass;
  if (advanced) fields.push(
    n('new-dry', 'Matière sèche apportée sur la parcelle', dryMass, 'kg/parcelle', 'Convertis l’apport brut à la parcelle et applique le taux de MS.'),
    n('new-organic', 'Matière organique sèche apportée', moDry, 'kg/parcelle', 'Applique la proportion de MO à la masse sèche.',
      { follow: formula('product', 'new-dry', input.organicDryPercent / 100) }),
  );
  if (!basics) fields.push(n('stable-humus', 'Humus formé à partir du couvert', total.formedKg - originalHumus, 'kg/parcelle', 'Applique K1 à la MO sèche.',
    { conversions: pctSwitch, ...(advanced ? { follow: formula('product', 'new-organic', input.k1 / 100) } : {}) }));
  fields.push(n('humus-return', 'Restitutions annuelles d’humus', total.formedKg, 'kg/parcelle/an', 'Ajoute l’humus formé à la restitution déjà fournie en humus.',
    basics ? {} : { follow: formula('difference', 'stable-humus', -originalHumus) }));
  const correction = [
    `Pertes = ${f(stockKg)} × ${f(asFraction(k2, k2Unit))} = ${f(total.lossKg)} kg/an.`,
    ...(advanced ? [`Le couvert donne ${f(gross)} kg de matière brute, ${f(dryMass)} kg de matière sèche et ${f(moDry)} kg de matière organique sèche sur la parcelle.`] : []),
    ...(!basics ? [`K1 × MO sèche donne ${f(total.formedKg - originalHumus)} kg d’humus stable.`] : []),
    `Les restitutions totalisent ${f(total.formedKg)} kg d’humus sur la parcelle. La restitution du précédent est déjà convertie en humus.`,
  ].join(' ');
  return {
    bulletin: [group('Coefficients et masses fictifs', rows)],
    steps: [step('practice', 'Pertes et restitutions', 'Distingue la matière sèche, la MO sèche et l’humus stable.', fields, correction)],
  };
}

const balanceOptions = [
  option('loss', 'Pertes estimées supérieures aux restitutions'),
  option('equal', 'Pertes estimées égales aux restitutions'),
  option('gain', 'Restitutions estimées supérieures aux pertes'),
];

export function balanceExercise(random, level) {
  const { stockKg, areaM2 } = opening(random);
  const advanced = level === 'advanced';
  const basics = level === 'fundamentals';
  const k2Value = random.int(1, 3);
  const k2 = advanced ? k2Value / 100 : k2Value;
  const k2Unit = advanced ? 'fraction' : '%';
  const lossKg = stockKg * k2Value / 100;
  const desired = random.pick([-1, 0, 1]);
  const gap = Math.min(random.int(15, 105), Math.floor(lossKg / 2));
  const returnKg = lossKg + desired * gap;
  const coverKgHa = basics ? 0 : Math.min(random.int(12, 27) * 10, Math.floor(returnKg * 5000 / areaM2));
  const previous = returnKg - coverKgHa * areaM2 / 10_000;
  const restitutions = [
    { massKg: previous, unit: 'kg/parcelle', basis: 'stable-humus' },
    { massKg: coverKgHa, unit: 'kg/ha', basis: 'stable-humus' },
  ];
  const answer = humicBalance({ stockKg, areaM2, k2, k2Unit, restitutions });
  const rows = [
    row('Surface', areaM2, 'm²'), row('Stock humique de référence (MO du sol)', stockKg, 'kg/parcelle'),
    row('Coefficient annuel K2', k2, k2Unit), row('Précédent (déjà en humus)', previous, 'kg/parcelle'),
  ];
  if (!basics) rows.push(row('Couvert (déjà en humus)', coverKgHa, 'kg/ha'));
  const fields = [
    n('humus-loss', 'Pertes annuelles estimées', answer.lossKg, 'kg/parcelle/an', 'Multiplie le stock par K2 en fraction.', { conversions: pctSwitch }),
    n('humus-return', 'Restitutions', answer.formedKg, 'kg/parcelle/an', 'Ramène toutes les contributions à la parcelle avant addition.',
      { conversions: [areaM2 / 10_000, 10_000 / areaM2] }),
    n('humus-balance', 'Bilan signé', answer.balanceKg, 'kg/parcelle/an', 'Additionne les restitutions et retranche les pertes.',
      { minimum: -Infinity, conversions: [areaM2 / 10_000, 10_000 / areaM2], follow: formula('difference', 'humus-return', 'humus-loss') }),
    choice('humus-meaning', 'Interprétation du bilan', balanceOptions[desired + 1].id, balanceOptions, 'Compare les deux flux et garde le signe.'),
  ];
  if (advanced) fields.push(
    n('humus-ha', 'Bilan signé ramené à l’hectare', answer.balanceKgHa, 'kg/ha/an', 'Divise par la surface en ha.',
      { minimum: -Infinity, conversions: [10_000 / areaM2], follow: formula('product', 'humus-balance', 10_000 / areaM2) }),
    writing('hypothesis', 'Une donnée pour réviser l’interprétation du bilan', 'Examine le devenir des résidus ou les hypothèses du modèle.'));
  return {
    bulletin: [group('Historique annuel fictif', rows)],
    steps: [step('practice', 'Faire le bilan humique', 'Utilise les coefficients du cas. Les restitutions du cas sont déjà exprimées en humus stable.', fields,
      `On estime ${f(answer.lossKg)} kg/an de pertes et ${f(answer.formedKg)} kg/an de restitutions sur la parcelle. Le bilan signé vaut ${f(answer.balanceKg)} kg/an sur la parcelle ou ${f(answer.balanceKgHa)} kg/ha/an. Le déficit éventuel est de ${f(answer.deficitKg)} kg sur la parcelle. Il s’agit d’un bilan pédagogique : la teneur réelle peut évoluer autrement si K2, les restitutions ou le mode de conduite diffèrent.`,
      advanced ? ['Je garde le signe et la surface de référence.', 'Je distingue résultat du modèle et évolution mesurée.', 'Je nomme une incertitude sur le devenir des résidus ou la minéralisation.'] : undefined)],
  };
}
