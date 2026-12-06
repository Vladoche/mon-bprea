import { asFraction, BATTANCE_CLASSES, CHARGE_UNIT } from './calculations.js';
import { deriveSoilScenario } from './scenario.js';
import { TEXTURE_CLASSES } from './texture.js';
import { choice, formatValue as f, formula, group, numberField as n, option, row, step, writing } from './schema.js';

export const relativeBand = [
  option('below', 'Sous la plage souhaitable du cas'),
  option('within', 'Dans la plage souhaitable du cas'),
  option('above', 'Au-dessus de la plage souhaitable du cas'),
];

export const mineralOptions = [...relativeBand, option('incomparable', 'Comparaison impossible avec ces informations')];

const fracOptions = { decimals: 2, conversions: [0.01, 100], maximum: 100 };

function groupLab(scenario) {
  const { soil, granulometry: fractions, chemistry, humic } = scenario;
  const { cec, bases, minerals } = chemistry;
  const geometry = [
    row('Surface de la parcelle', soil.area, soil.areaUnit === 'm2' ? 'm²' : 'ha'),
    row('Prélèvement composite en surface', `0 à ${soil.depth}`, 'cm'),
    row('Densité apparente', soil.bulkDensity, 't/m³'),
    row('Base de la densité', soil.densityBasis === 'fine' ? 'Masse sèche de terre fine par volume de sol en place' : 'Masse sèche totale par volume de sol en place'),
  ];
  if (soil.fineMassPercent !== undefined) geometry.push(row('Part massique sèche de terre fine', soil.fineMassPercent, '%'));
  return [
    group('Terrain et historique fictifs', [row('Parcelle', scenario.location), row('Historique cultural', scenario.history),
      ...scenario.observations.map((observation, index) => row(`Observation ${index + 1}`, observation))]),
    group('Prélèvement et mesures physiques', [...geometry,
      row('Argile', fractions.clay, '%'), row('Limons fins', fractions.fineSilt, '%'), row('Limons grossiers', fractions.coarseSilt, '%'),
      row('Sables fins', fractions.fineSand, '%'), row('Sables grossiers', fractions.coarseSand, '%'),
      row('Base granulométrique', 'Les cinq fractions portent sur la terre fine. Les éléments grossiers sont exclus du total.')]),
    group('Matière organique et hypothèses de bilan', [
      row('Matière organique mesurée (terre fine)', soil.moPercent, '%'), row('Rapport C/N mesuré', scenario.cn),
      row('Plage indicative de MO retenue pour le cas', `${f(scenario.moBand.low)} à ${f(scenario.moBand.high)}`, '%'),
      row('Hypothèse pédagogique K2 annuel', humic.k2, humic.k2Unit),
      ...humic.restitutions.map(item => row(`${item.label} · humus déjà estimé`, item.massKg, item.unit)),
    ]),
    group('pH et complexe d’échange', [
      row('pH eau', chemistry.phWater), row('pH KCl', chemistry.phKcl),
      row('Méthode d’échange', chemistry.exchangeMethod), row('CEC', cec.value, cec.unit),
      ...Object.entries(bases).map(([element, measurement]) => row(`${element} échangeable`, measurement.value, measurement.unit)),
    ]),
    group('Teneurs minérales et références fictives de même méthode', minerals.flatMap(({ measured, reference }) => [
      row(`${measured.indicator} · ${measured.method}`, measured.value, measured.unit),
      row(`Plage souhaitable ${reference.indicator} · ${reference.method}`, `${f(reference.low)} à ${f(reference.high)}`, reference.unit),
    ])),
  ];
}

function readingStep() {
  const origin = [
    option('measured', 'Résultat mesuré au laboratoire'),
    option('observation', 'Observation de terrain'),
    option('assumption', 'Hypothèse fournie pour le modèle'),
    option('calculation', 'Résultat calculé à partir du bulletin'),
    option('missing', 'Information à rechercher'),
    option('conditional', 'Préconisation conditionnelle'),
  ];
  return step('lecture', 'Lecture du bulletin', 'Repère les unités et le statut des entrées du diagnostic.', [
    choice('measurement-source', 'Le pH eau du bulletin', 'measured', origin, 'Le nombre provient d’une méthode analytique.'),
    choice('field-source', 'La localisation des plantes sur la parcelle', 'observation', origin, 'Le relevé décrit une situation vue sur place.'),
    choice('model-source', 'Le coefficient K2 employé dans le bilan', 'assumption', origin, 'Repère si le bulletin l’annonce comme une mesure.'),
    choice('unit-charge', 'Unité du calcium échangeable dans la rubrique CEC', 'charge', [
      option('charge', CHARGE_UNIT), option('oxide', 'mg/kg'), option('stock', 'kg/ha'),
    ], 'Repère la ligne du calcium échangeable, distincte du CaO massique.'),
  ], 'Le pH est mesuré, les plantes sont observées et K2 est une hypothèse de calcul. Le stock, la texture par classement et le taux de saturation sont à établir. Les concentrations se lisent sur terre fine et les cations échangeables s’expriment sur une base de charge.');
}

function textureStep({ fractions, texture }, scenario, level) {
  const instructions = level === 'fundamentals'
    ? 'Regroupe les fractions fines et grossières par famille, puis reporte argile et limons dans le triangle du cours.'
    : 'Repère la base du bulletin. Regroupe les fractions, utilise le triangle et explique le statut des éléments grossiers.';
  const fields = [
    n('silt-total', 'Limons totaux', fractions.silt, '%', 'Additionne limons fins et grossiers.', fracOptions),
    n('sand-total', 'Sables totaux', fractions.sand, '%', 'Additionne les sables ou déduis leur part du total.', {
      ...fracOptions, follow: formula('difference', 100, fractions.clay, 'silt-total'),
    }),
    choice('texture-class', 'Classe selon Jamagne et Bétrémieux', texture.id, TEXTURE_CLASSES, 'Lis le croisement des axes limons et argile.'),
  ];
  fields[2].follow = formula('texture', fractions.clay, 'silt-total');
  if (level !== 'fundamentals') fields.push(writing('texture-basis', 'Pourquoi la fraction grossière est-elle traitée séparément ?', 'Précise le dénominateur des pourcentages.'));
  const extra = scenario.soil.fineMassPercent === undefined ? '' : ' La fraction massique de terre fine servira à calculer la masse sur la parcelle.';
  return step('texture', 'Granulométrie et texture', instructions, fields,
    `Argile ${f(fractions.clay)} % + limons ${f(fractions.silt)} % + sables ${f(fractions.sand)} % = 100 % de la terre fine. Le diagramme du cours place ce point en « ${texture.label} ».${extra} ${texture.guidance}`,
    level === 'fundamentals' ? undefined : ['Je distingue terre fine et masse totale.', 'Je regroupe les fractions dans la même base sans ajouter les éléments grossiers.']);
}

function physicalStep(scenario, { battance }, level) {
  const phHigh = scenario.chemistry.phWater > 7;
  const fields = [
    n('battance-value', 'Indice de battance', battance.index, 'sans unité', 'Utilise les pourcentages du bulletin, avec correction uniquement si pH eau > 7.', { minimum: -2 }),
    choice('battance-tendency', 'Classe avec la convention du cours', battance.classification.id, BATTANCE_CLASSES,
      'IB < 1,4 : non battant ; 1,4 ≤ IB ≤ 1,8 : moyennement battant ; IB > 1,8 : très battant.'),
    writing('structure-observation', 'Confronte l’indice et les observations de terrain', 'Distingue croûte superficielle, état structural et état hydrique.'),
  ];
  if (level === 'advanced') fields.push(writing('structure-check', 'Observation qui permettrait de départager deux hypothèses', 'Compare des emplacements ou des dates.'));
  return step('structure', 'Structure et battance', 'Calcule l’indice du cours, puis confronte cette sensibilité théorique au terrain.', fields,
    `IB = (1,5 × LF + 0,75 × LG) ÷ (A + 10 × MO)${phHigh ? ' − 0,2 × (pH eau − 7)' : ''} = ${f(battance.index)} (${battance.classification.label.toLowerCase()}). ${scenario.hypothesis}`,
    ['Je justifie la branche de calcul par le pH eau.', 'Je distingue sensibilité à la battance et structure observée.', 'Je propose une observation qui testerait mon hypothèse.']);
}

function biologyStep(scenario, level) {
  const { moPercent } = scenario.soil;
  const { moBand } = scenario;
  const moStatus = moPercent < moBand.low ? 'below' : moPercent <= moBand.high ? 'within' : 'above';
  const fields = [
    choice('organic-level', 'Position du taux de MO', moStatus, relativeBand, 'Compare à la plage fournie pour le cas.'),
    choice('cn-reading', 'Que dit le rapport C/N du sol ?', 'context', [
      option('context', 'C’est un indicateur à confronter à la teneur en MO et aux conditions biologiques'),
      option('speed', 'Il donne directement la quantité d’azote libérée cette semaine'),
      option('animal', 'Il identifie le groupe de vers dominant'),
    ], 'Un rapport C/N est un rapport de stocks, sans unité.'),
  ];
  if (level !== 'fundamentals') fields.push(writing('biology-check', 'Un indicateur biologique à relever et son contexte', 'Propose aussi une condition de comparaison.'));
  return step('biologie', 'Matière organique et vie du sol', 'Interprète les indicateurs avec les observations du bulletin.', fields,
    `Le bulletin donne ${f(moPercent)} % de MO pour une plage indicative de ${f(moBand.low)} à ${f(moBand.high)} %. C/N = ${f(scenario.cn)}. Un comptage de vers avec un protocole, une humidité et une saison comparables complète le relevé ; les plantes seules n’établissent aucun niveau d’activité microbienne.`,
    ['Je distingue taux de MO, stock et activité.', 'J’indique une mesure ou une observation répétable, par exemple biomasse microbienne, respiration ou comptage de vers.']);
}

function humusStep(scenario, { stock, balance }, level) {
  const { soil, humic } = scenario;
  const fineFactor = soil.densityBasis === 'fine' ? 1 : soil.fineMassPercent / 100;
  const k2 = asFraction(humic.k2, humic.k2Unit, 'K2');
  const label = soil.areaUnit === 'ha' ? 'ha' : 'm²';
  const fields = [
    n('soil-volume', 'Volume de sol', stock.volumeM3, 'm³', 'Surface en m² × épaisseur en m.', { conversions: [0.01, 100, 10_000] }),
    n('soil-mass', 'Masse sèche de terre fine', stock.fineMassT, 't/parcelle', 'Volume × densité × part de terre fine si la densité porte sur le sol total.',
      { conversions: [0.001, 1000], follow: formula('product', 'soil-volume', soil.bulkDensity, fineFactor) }),
    n('organic-stock', 'Stock de MO de référence', stock.stockKg, 'kg/parcelle', 'Masse de terre fine en kg × MO en fraction.',
      { conversions: [0.001, 1000, 0.01, 100, stock.areaM2 / 10_000], follow: formula('product', 'soil-mass', 1000 * soil.moPercent / 100) }),
    n('humus-loss', 'Pertes annuelles estimées', balance.lossKg, 'kg/parcelle/an', 'Applique K2 au stock de référence.',
      { conversions: [0.01, 100, stock.areaM2 / 10_000], follow: formula('product', 'organic-stock', k2) }),
  ];
  if (level !== 'fundamentals') {
    fields.push(n('humus-return', 'Total des restitutions', balance.formedKg, 'kg/parcelle/an', 'Convertis en kg sur la parcelle. Les valeurs sont déjà en humus.',
      { conversions: [stock.areaM2 / 10_000, 10_000 / stock.areaM2] }));
  }
  fields.push(n('humus-balance', 'Bilan humique signé', balance.balanceKg, 'kg/parcelle/an', 'Restitutions moins pertes annuelles.',
    { minimum: -Infinity, conversions: [stock.areaM2 / 10_000, 10_000 / stock.areaM2],
      follow: formula('difference', level === 'fundamentals' ? balance.formedKg : 'humus-return', 'humus-loss') }));
  if (level === 'advanced') fields.push(n('humus-per-ha', 'Bilan ramené à 1 ha', balance.balanceKgHa, 'kg/ha/an', 'Divise le bilan de parcelle par sa surface en ha.',
    { minimum: -Infinity, conversions: [10_000 / stock.areaM2], follow: formula('product', 'humus-balance', 10_000 / stock.areaM2) }));
  return step('humus', 'Bilan humique', 'Utilise le stock de MO comme stock humique de référence dans le modèle du cours. Les restitutions fournies sont déjà exprimées en humus stable.', fields,
    `Les ${f(soil.area)} ${label} et ${f(soil.depth)} cm donnent ${f(stock.volumeM3)} m³. La masse de terre fine est ${f(stock.fineMassT)} t et le stock ${f(stock.stockKg)} kg. K2 donne ${f(balance.lossKg)} kg de pertes annuelles. Les restitutions totalisent ${f(balance.formedKg)} kg/an. Bilan : ${f(balance.balanceKg)} kg sur la parcelle par an, soit ${f(balance.balanceKgHa)} kg/ha/an. ${balance.balanceKg < 0 ? 'Les pertes estimées excèdent les restitutions.' : balance.balanceKg > 0 ? 'Les restitutions estimées dépassent les pertes.' : 'Le modèle aboutit à un équilibre.'}`);
}

function chemistryStep(scenario, { saturation, minerals }, level) {
  const { cec, phWater, phKcl, minerals: readings } = scenario.chemistry;
  const p = readings[0].measured;
  const fields = [
    n('base-sum', 'Somme des cations basiques échangeables', saturation.sum, CHARGE_UNIT, 'Additionne Ca, Mg, K et Na de la rubrique échangeable.'),
    n('saturation', 'Taux de saturation', saturation.percent, '%', 'Divise la somme par la CEC, puis multiplie par 100.',
      { ...fracOptions, follow: formula('ratio-percent', 'base-sum', cec.value) }),
    choice('mineral-p', `Position du ${p.indicator} (${p.method})`, minerals[0], mineralOptions, 'Compare la teneur au repère de la même méthode et sur la même base.'),
    choice('ph-reading', 'Comment interpréter les deux mesures de pH ?', 'methods', [
      option('methods', 'Les deux milieux de mesure diffèrent. L’écart ne quantifie pas une dose.'),
      option('average', 'La moyenne constitue une mesure de l’acidité de réserve.'),
      option('dose', 'Le pH KCl donne une quantité directe de chaux.'),
    ], 'Identifie les milieux eau et KCl avant de comparer.'),
  ];
  if (level !== 'fundamentals') fields.push(choice('mineral-k', 'Position du K₂O', minerals[1], mineralOptions, 'Les mg/kg et les ppm massiques sont numériquement équivalents.'));
  if (level === 'advanced') fields.push(
    choice('mineral-mg', 'Position du MgO', minerals[2], mineralOptions, 'Compare à la plage du cas.'),
    choice('mineral-ca', 'Position du CaO', minerals[3], mineralOptions, 'Le CaO massique est distinct du Ca échangeable sur base de charge.'),
    writing('chemistry-limit', 'Une limite du bulletin avant de recommander une intervention', 'Interroge la méthode, les symptômes et le contexte cultural.'));
  const reference = readings[0].reference;
  const comparisons = level === 'fundamentals' ? '' : readings.slice(1, level === 'advanced' ? 4 : 2).map(({ measured }, index) =>
    `Le ${measured.indicator} (${f(measured.value)} mg/kg) se situe ${mineralOptions.find(item => item.id === minerals[index + 1]).label.toLowerCase()}.`
  ).join(' ');
  return step('chimie', 'Complexe d’échange et fertilité', 'Calcule la saturation à partir des charges échangeables. Lis les teneurs massiques dans leur rubrique.', fields,
    `La somme des bases vaut ${f(saturation.sum)} ${CHARGE_UNIT}. Rapportée à la CEC de ${f(cec.value)} ${CHARGE_UNIT}, elle donne ${f(saturation.percent)} %. Le ${p.indicator} ${p.method} vaut ${f(p.value)} mg/kg et se situe ${mineralOptions.find(item => item.id === minerals[0]).label.toLowerCase()}. Le repère ${f(reference.low)} à ${f(reference.high)} s’applique à cette extraction. Ce dosage ne décrit ni le phosphore total ni la réserve intégralement disponible. ${comparisons} Les pH eau (${f(phWater)}) et KCl (${f(phKcl)}) décrivent deux milieux de mesure. L’écart n’est ni une mesure massique de l’acidité de réserve ni une dose de chaux.`,
    ['Je garde bases échangeables et concentrations massiques distinctes.', 'J’associe méthode et repère.', 'Je cherche une corroboration de terrain si je suspecte une carence.']);
}

function synthesisStep(scenario, { balance, minerals }, level) {
  const p = scenario.chemistry.minerals[0].measured;
  const fields = [
    writing('diagnostic', 'Synthèse de ton diagnostic', 'Relie deux observations ou mesures à une contrainte prioritaire, puis propose une vérification et une action conditionnelle.'),
  ];
  if (level === 'advanced') fields.push(writing('alternative', 'Hypothèse alternative et condition qui ferait changer la priorité', 'Identifie une information réellement manquante.'));
  return step('synthese', 'Synthèse et propositions', 'Rédige un raisonnement en séparant les observations, les mesures, les résultats calculés et les hypothèses.', fields,
    `${scenario.hypothesis} Le bilan calculé vaut ${f(balance.balanceKg)} kg sur la parcelle par an, avec les hypothèses indiquées. Le ${p.indicator} est ${mineralOptions.find(item => item.id === minerals[0]).label.toLowerCase()}. ${scenario.priority} Une autre priorité peut être défendue à partir de résultats concordants et du prochain objectif cultural.`,
    ['Je hiérarchise une contrainte avec au moins deux éléments concordants.',
      'Je distingue observation, mesure, calcul, hypothèse et donnée manquante.',
      'Je propose un contrôle concret et une action qui dépend de son résultat.',
      'Je justifie ma décision en lien avec la prochaine culture ou les opérations sur les planches.']);
}

export function buildDiagnostic(scenario, level) {
  const results = deriveSoilScenario(scenario);
  return {
    bulletin: groupLab(scenario),
    steps: [
      readingStep(), textureStep(results, scenario, level), physicalStep(scenario, results, level),
      biologyStep(scenario, level), humusStep(scenario, results, level),
      chemistryStep(scenario, results, level), synthesisStep(scenario, results, level),
    ],
    scenario,
  };
}
