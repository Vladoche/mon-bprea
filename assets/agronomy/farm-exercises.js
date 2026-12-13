
import { annualTime, criteria, diagnoseDurability, measurementLabels } from './farm-durability.js';
import { farmExerciseSpecs as specs, FARM_FAMILIES } from './farm-families.js';
import { FARM_CASE, compareFarmState, generateFarmData } from './farm-scenario.js';
export { evaluateAgronomyStep as correctFarmStep } from './evaluation.js';

const number = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 3 });
export const formatFarmNumber = value => Number.isFinite(value) ? number.format(value) : 'Non renseigné';
export const answerLabels = { yes: 'Oui', no: 'Non', unknown: 'Non renseigné', na: 'Non applicable' };
const text = (id, label) => ({ id, label, type: 'text' });
const numeric = (id, label, unit, expected, tolerance = 0.02) =>
  ({ id, label, unit, expected, tolerance, conversions: [], type: 'number' });
const select = (id, label, choices, expected) => ({ id, label, choices, expected, type: 'choice' });
const selectState = (id, label, expected) => select(id, label,
  Object.entries(answerLabels).map(([id, label]) => ({ id, label })), expected);

const row = (label, value, unit) => unit ? { label, value, unit } : { label, value };
const group = (title, rows) => ({ title, rows });

function bulletin(farm) {
  const { system, data, years, soil, plan, periods, cropInput } = farm;
  return [
    group('Identité, foncier et ressources', [
      row('Exploitation fictive', system.name), row('Statut de l’exercice', system.status), row('Historique', system.history),
      row('Contexte', system.context), row('Accès au foncier', system.tenure),
      row('SAU', data.measures.area, 'ha'), row('Plein champ', plan.field, 'm²'), row('Abri', plan.shelter, 'm²'),
      row('Main-d’œuvre', data.measures.labor, 'UMO'), row('Eau', system.water), row('Matériel', system.tools),
      row('Texture (terrain à vérifier)', soil.texture), row('Observation', system.soilIssue),
      row('Limons', soil.silt, '%'), row('Argile', soil.clay, '%'), row('Sable', soil.sand, '%'),
    ]),
    group('Ateliers, pratiques et débouchés', [
      row('Maraîchage', system.crops.join(', ')), row('Atelier complémentaire', system.second), row('Flux', system.flow),
      row('Circuits de vente', system.market), row('Répartition des deux circuits', system.channels.join(' % / ') + ' %'),
      row('Rotation', 'Conserver l’identité des blocs et alterner les familles sur plusieurs campagnes. Le plan joint décrit cette seule campagne.'),
      row('Pratiques', 'Implantation calibrée sous abri, surveillance du sol avant intervention et couvert de seigle sur A après la première culture.'),
      row('Fiche d’hypothèses de l’abri', cropInput.area + ' m² réellement cultivés, ' + cropInput.density +
        ' plants/m², reprise à 95 %, ' + formatFarmNumber(cropInput.perPlant) + ' kg par plant repris, 90 % commercialisable.'),
      row('Piste de travail', system.project),
    ]),
    ...years.map(year => group('Exercice ' + year.year + ' · exploitation entière', [
      ...Object.entries(measurementLabels).filter(([id]) => id in year).map(([id, label]) => row(label, year[id])),
      row('Solde des consommations, charges et autres postes d’exploitation déjà rapprochés (€)', year.operatingBalance),
      row('Aide exceptionnelle présentée à part (€)', year.exceptionalAid),
    ])),
    group('Occupation des blocs', plan.entries.map(entry => row('Bloc ' + entry.block + ' · ' + entry.crop,
      'Semaines ' + entry.start + ' à ' + entry.end + (entry.harvest ? ', première récolte semaine ' + entry.harvest : ' (couvert)')))),
    group('Travail, capital et perspectives', [
      row('Période de pointe', periods[0].weeks + ' semaines à ' + periods[0].hours + ' h/semaine'),
      row('Période creuse', periods[1].weeks + ' semaines à ' + periods[1].hours + ' h/semaine'),
      row(measurementLabels.capital, data.measures.capital), row('Périmètre', data.scope),
    ]),
    group('Entretien et observations pour les grilles', Object.values(criteria).flat().map(({ id, label }) => row(label, answerLabels[data.answers[id]]))),
  ];
}

export { FARM_FAMILIES };
const levels = ['fundamentals', 'application', 'advanced'];

function ratioFields(indicator) {
  if (indicator.raw === null) return [
    select(indicator.id + '-state', 'État du calcul · ' + indicator.label,
      [{ id: 'zero', label: 'Le résultat vaut zéro' }, { id: 'pending', label: 'Le ratio est indisponible' }], 'pending'),
  ];
  return [numeric(indicator.id + '-ratio', indicator.label, indicator.unit, indicator.raw),
    numeric(indicator.id + '-points', 'Barème · ' + indicator.label, 'points', indicator.points, 0.001)];
}

function objective(id, farm, results) {
  const [efficiency, autonomy, support, territory, transfer] = results.indicators;
  const { time, expectedYield, years, data, plan } = farm;
  switch (id) {
    case 'FER02': return [numeric('field-area', 'Surface en plein champ', 'm²', plan.field)];
    case 'ECO01': return ratioFields(efficiency);
    case 'ECO02': return ratioFields(autonomy);
    case 'ECO03': return ratioFields(support);
    case 'ECO04': return years.length > 1
      ? [numeric('ebe-change', 'Écart d’EBE, dernier exercice moins précédent', '€', years.at(-1).ebe - years.at(-2).ebe)]
      : [numeric('ebe-derived', 'Produit brut moins solde des postes', '€', years[0].product - years[0].operatingBalance)];
    case 'SOC01': return ratioFields(territory);
    case 'SOC02': return ratioFields(transfer);
    case 'SOC03': return [numeric('annual-hours', 'Temps annuel', 'h', time.total), numeric('average-hours', 'Moyenne par semaine', 'h', time.average)];
    case 'SOC04': return [numeric('after-peak', 'Pointe après transfert', 'h', time.peak - 4)];
    case 'ENV01': return gridFields('crops', data.answers);
    case 'ENV02': return gridFields('landscape', data.answers);
    case 'ENV03': return gridFields('diversity', data.answers);
    case 'ENV04': return [select('unknown-meaning', 'Une donnée manque. Quel traitement ?',
      [{ id: 'zero', label: 'Attribuer zéro' }, { id: 'pending', label: 'Laisser le score en attente et préciser la donnée' }], 'pending')];
    case 'ORG01': return [numeric('occupied-first', 'Nombre de blocs occupés en semaine 20', 'blocs', 3)];
    case 'ORG02': return [
      numeric('planted', 'Plants implantés', 'plants', expectedYield.planted, 0.001),
      numeric('established', 'Plants repris', 'plants', expectedYield.established, 0.001),
      numeric('gross', 'Production brute', 'kg', expectedYield.gross),
      numeric('sold', 'Production commercialisable', 'kg', expectedYield.sold),
      ...(farm.level === 'fundamentals' ? [] : [
        numeric('gross-density', 'Rendement brut', 'kg/m²', expectedYield.grossPerSquareMeter),
        numeric('sold-density', 'Rendement commercialisable', 'kg/m²', expectedYield.soldPerSquareMeter),
      ]),
    ];
    default: return [];
  }
}

function gridFields(groupId, answers) {
  return criteria[groupId].map(({ id, label }) => selectState('grid-' + id, label, answers[id]));
}

const rubric = ['Identifie une preuve du dossier et son périmètre.', 'Explique le mécanisme et son effet sur une autre activité.',
  'Indique une hypothèse alternative ou un contrôle observable.'];

function step(id, title, instructions, correction, fields, sources) {
  return { id, title, instructions, correction, fields: [...fields, text(id + '-argument', 'Justification et contrôle à proposer')], rubric, sources };
}

function globalSteps(farm, results) {
  const sources = { context: [0], resources: [0, 1], production: [1], accounts: farm.years.map((_, i) => 2 + i),
    planning: [2 + farm.years.length], social: [3 + farm.years.length], grids: [4 + farm.years.length] };
  return [
    step('lecture', 'Présenter l’exploitation', 'Présente le système, le contexte et le périmètre du dossier en quatre phrases.',
      farm.system.history + ' ' + farm.system.market + ' Le périmètre comptable couvre toute la ferme.', [], sources.context),
    step('ressources', 'Situer les moyens de production', 'Distingue la SAU, les abris et le plein champ. Choisis une ressource limitante.',
      farm.system.water + ' ' + farm.system.soilIssue + ' L’effet sur le calendrier se juge avec le créneau disponible.', objective('FER02', farm, results), sources.resources),
    step('interactions', 'Identifier les interactions entre ateliers', 'Décris un flux et une tension sur les ressources communes.',
      farm.system.flow + ' Un suivi par semaine ou par tournée aide à quantifier la tension.', [], sources.production),
    step('gestion', 'Lire les résultats technico-économiques', 'Rapproche produit, EBE et événements ponctuels. Localise un facteur à vérifier.',
      specs.find(x => x[0] === 'ECO04').at(-1), objective('ECO04', farm, results), sources.accounts),
    step('economie', 'Calculer les indicateurs économiques', 'Renseigne les trois indicateurs avec leur unité et le même exercice. Un EBE négatif bloque les ratios qui le prennent comme base.',
      'Le produit brut, les charges et les trois ratios éclairent des décisions différentes. Les aides d’investissement sont présentées séparément.',
      results.indicators.slice(0, 3).flatMap(ratioFields), sources.accounts),
    step('social', 'Évaluer les conditions de travail', 'Renseigne les deux ratios, les deux volets de la vivabilité et une mesure de la fréquence des astreintes.',
      'Une moyenne annualisée inférieure à 40 h satisfait une ligne de la grille. L’organisation des repos et le pic doivent être analysés à part.',
      [...results.indicators.slice(3, 5).flatMap(ratioFields), ...objective('SOC03', farm, results),
        ...gridFields('onFarm', farm.data.answers), ...gridFields('aroundFarm', farm.data.answers)], [0, ...sources.social, ...sources.grids]),
    step('environnement', 'Renseigner les grilles environnementales', 'Reporte les observations avec leur statut et identifie une mesure de suivi.',
      'Les pratiques peuvent être documentées même quand la règle de calcul du score reste à confirmer.',
      ['crops', 'landscape', 'diversity'].flatMap(id => gridFields(id, farm.data.answers)), sources.grids),
    step('organisation', 'Relier l’assolement, le calendrier et l’itinéraire', 'Calcule la récolte attendue et vérifie les dates de libération du bloc A.',
      specs.find(x => x[0] === 'ORG02').at(-1), [...objective('ORG01', farm, results), ...objective('ORG02', farm, results)], [...sources.production, ...sources.planning]),
    step('priorites', 'Identifier les forces et fragilités', 'Hiérarchise une force, deux fragilités et la prochaine information utile.',
      'Une rupture de ressource peut bloquer tout un atelier. Compare fréquence, conséquence et capacité de réaction avant de choisir une priorité.', [], sources.resources),
    step('strategies', 'Comparer deux stratégies', 'Compare le coût certain de la mécanisation à une réorganisation de la charge de pointe.',
      compareFarmState(farm, 'equipment').assumptions + ' ' + compareFarmState(farm, 'work').assumptions, objective('SOC04', farm, results), sources.social),
    step('synthese', 'Présenter une proposition argumentée', 'Présente ta recommandation, l’alternative étudiée, les preuves et les limites.',
      farm.system.project + ' Une autre décision peut se défendre avec une preuve datée et un critère d’arrêt ou de révision.', [], sources.context),
  ];
}

export function buildFarmExercise(family, level, seed) {
  const farm = generateFarmData(level, seed);
  const evidence = bulletin(farm);
  const results = diagnoseDurability(farm.data);
  const full = family === FARM_CASE;
  const spec = specs.find(item => item[0] === family);
  if (!full && !spec) throw new RangeError('Famille de fermoscopie inconnue.');
  const training = spec ? step('exercice', spec[1], spec[3 + levels.indexOf(level)], spec.at(-1), objective(family, farm, results),
    evidence.map((_, index) => index)) : null;
  return { id: [family, level, farm.seed].join(':'), version: farm.version, family, level, seed: farm.seed,
    title: full ? farm.system.name : spec[1], farm, bulletin: evidence, steps: full ? globalSteps(farm, results) : [training] };
}
