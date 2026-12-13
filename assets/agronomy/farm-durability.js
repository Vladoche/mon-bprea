
const list = rows => rows.map(([id, label]) => ({ id, label }));

export const criteria = {
  onFarm: list([
    ['decisions', 'Autonomie dans les décisions'], ['ergonomics', 'Absence de travail pénible'],
    ['workingTime', 'Moins de 40 h par semaine en moyenne annuelle'], ['availability', 'Possibilité de se rendre disponible facilement'],
    ['training', 'Participation à des formations'], ['trainees', 'Accueil de stagiaires'],
    ['visits', 'Accueil de groupes d’agriculteurs'], ['community', 'Vie extraprofessionnelle'],
  ]),
  aroundFarm: list([
    ['mutualHelp', 'Possibilité de travailler en entraide'], ['farmServices', 'Services agricoles à proximité'],
    ['communityServices', 'Écoles, villages et activités culturelles proches'], ['transport', 'Axes de communication proches'],
  ]),
  crops: list([
    ['waterSaving', 'Système d’irrigation économe'], ['rinsingTank', 'Cuve de rinçage du pulvérisateur'],
    ['dirtyWater', 'Absence ou recyclage des eaux sales de l’exploitation'], ['waterOnFarm', 'Approvisionnement en eau sur l’exploitation'],
    ['plasticRecovery', 'Recyclage des bidons et plastiques'], ['noChemicalInput', 'Non-utilisation d’intrants chimiques (formulation du support)'],
    ['naturalPreparations', 'Utilisation de PNPP ou de biopesticides'], ['compost', 'Utilisation de fumiers et composts'],
    ['productStorage', 'Local de stockage des produits phytosanitaires'],
  ]),
  landscape: list([
    ['planting', 'Plantation de haies ou de bosquets'], ['maintenance', 'Entretien des haies et bosquets'],
    ['landscapeFeatures', 'Création et entretien d’aménagements paysagers'], ['localSpecies', 'Essences d’arbres locales ou rares'],
    ['waterHabitat', 'Création ou rénovation d’un écosystème aquatique (poids à confirmer)'],
  ]),
  diversity: list([
    ['species', 'Diversité des espèces cultivées'],
    ['cropTypes', 'Cultures variées, par exemple légumes, fruits ou aromatiques'],
    ['ownPlants', 'Production de plants sur l’exploitation'],
    ['beneficials', 'Utilisation d’auxiliaires de culture, par exemple des ruches'],
    ['animals', 'Élevage sur l’exploitation'],
  ]),
};

export const dimensions = ['Économique', 'Sociale', 'Environnementale'];
export const boundaryRule = 'Pour les bornes communes indistinctes, Mon BPREA retient le palier le moins favorable. Les inégalités strictes imprimées restent strictes. Le score utilise le ratio avant arrondi d’affichage.';
export const applicabilityRule = 'Oui vaut 1, non vaut 0. Une réponse non renseignée suspend le score. Un critère explicitement non applicable est exclu du maximum applicable (convention Mon BPREA).';
export const vivabilityRule = 'Mon BPREA donne le même poids aux deux groupes après leur normalisation séparée. Le support demande une moyenne sans préciser l’ordre des opérations.';
const noLandscape = 'L’écosystème aquatique n’a pas de poids imprimé dans la grille p. 1. La synthèse p. 2 illustre 4 points à 80/100. Le sous-total des quatre lignes pondérées reste lisible.';
const noDiversity = 'La grille montre cinq lignes à un point et définit la surface cultivée comme la SAU diminuée des prairies naturelles. Le périmètre et le dénominateur de la règle des 5 % restent à confirmer. Les observations sont affichées sans appliquer cette règle.';

export const ratioDefinitions = [
  { id: 'efficiency', label: 'Efficacité économique', group: 0, top: 'ebe', base: 'product', unit: '%',
    limits: [20, 30, 40, 50, 60], rising: true, helpful: 40,
    meaning: 'Part du produit brut transformée en EBE. Examine la structure des coûts et la comparabilité des exercices.' },
  { id: 'autonomy', label: 'Autonomie financière', group: 0, top: 'payments', base: 'ebe', unit: '%',
    limits: [20, 30, 40, 50, 60], helpful: 40,
    meaning: 'Part de l’EBE absorbée par les annuités. Vérifie aussi le financement des remplacements et le calendrier des paiements.' },
  { id: 'support', label: 'Sensibilité aux aides', group: 0, top: 'support', base: 'ebe', unit: '%',
    limits: [5, 15, 25, 35, 45], helpful: 25,
    meaning: 'Part des aides directes de production rapportée à l’EBE. Identifie séparément les aides ponctuelles et d’investissement.' },
  { id: 'territory', label: 'Occupation du territoire', group: 1, top: 'area', base: 'labor', unit: 'ha/UMO',
    limits: [1, 1.5, 2.5, 3.5, 4.5],
    meaning: 'Surface par équivalent de travail, à comparer avec la nature des ateliers et la répartition des emplois.' },
  { id: 'transfer', label: 'Transmissibilité', group: 1, top: 'capital', base: 'labor', unit: '€/actif équivalent',
    limits: [70000, 100000, 130000, 160000, 190000],
    meaning: 'Capital productif hors foncier par actif équivalent. Complète avec le foncier, les contrats et la capacité effective de reprise.' },
];

export const measurementLabels = {
  product: 'Produit brut courant (€)', ebe: 'EBE (€)', payments: 'Annuités (€)',
  support: 'Aides directes de production (€)', shortInterest: 'Frais financiers à court terme (€)',
  area: 'SAU (ha)', labor: 'Main-d’œuvre (UMO ou actifs équivalents)', capital: 'Capital productif hors foncier (€)',
};

export const criterionGroups = [
  ['onFarm', 'Sur la ferme'], ['aroundFarm', 'Autour de la ferme'], ['crops', 'Gestion des cultures'],
  ['landscape', 'Gestion du paysage'], ['diversity', 'Diversité culturale'],
];

export function normalizeScore(points, maximum) {
  return Number.isFinite(points) && Number.isFinite(maximum) && maximum > 0 && points >= 0 && points <= maximum
    ? 100 * (points / maximum) : null;
}

function ratioScore(value, { limits: [a, b, c, d, e], rising }) {
  if (value < a) return rising ? 0 : 5;
  if (value > e) return rising ? 5 : 0;
  if (rising) return value <= b ? 1 : value <= c ? 2 : value <= d ? 3 : 4;
  return value < b ? 4 : value < c ? 3 : value < d ? 2 : 1;
}

function ratio(definition, input, check = true) {
  const { top, base, unit } = definition;
  const source = { [top]: input.measures?.[top], [base]: input.measures?.[base] };
  const n = source[top];
  const d = source[base];
  const maximum = check ? 5 : null;
  let reason = null;
  if (input.scopeCompatible === false) reason = 'Périmètres ou périodes incompatibles.';
  else if (input.scopeCompatible !== true || !input.scope?.trim()) reason = 'Périmètre et période à préciser et à vérifier.';
  else if (!Number.isFinite(n) || !Number.isFinite(d)) reason = 'Une donnée source au moins manque.';
  else if (d <= 0) reason = 'Le dénominateur est nul ou négatif.';
  else if (n < 0 && top !== 'ebe') reason = 'Vérifie le signe du numérateur.';
  else if (top === 'paymentsWithInterest' && (input.measures.payments < 0 || input.measures.shortInterest < 0)) reason = 'Vérifie le signe des annuités et des frais.';
  const value = reason ? null : unit === '%' ? (100 * n) / d : n / d;
  if (!reason && !Number.isFinite(value)) reason = 'Résultat hors plage.';
  const raw = reason ? null : value;
  const points = check && raw !== null ? ratioScore(raw, definition) : null;
  const favorable = raw !== null && definition.helpful !== undefined
    ? definition.rising ? raw > definition.helpful : raw < definition.helpful
    : null;
  return { ...definition, source, raw, points, maximum, score: normalizeScore(points, maximum), reason, favorable };
}

export function countCriteria(definitions, values = {}) {
  const rows = definitions.map(({ id, label }) => ({ label, id, answer: values[id] ?? 'unknown' }));
  const yes = rows.filter(row => row.answer === 'yes').length;
  const no = rows.filter(row => row.answer === 'no').length;
  const na = rows.filter(row => row.answer === 'na').length;
  const missing = rows.length - yes - no - na;
  const maximum = rows.length - na;
  const points = missing === 0 && maximum > 0 ? yes : null;
  const reason = missing ? 'Des critères applicables sont à renseigner.' : maximum === 0 ? 'Tous les critères sont non applicables.' : null;
  return { rows, yes, no, na, missing, points, maximum, score: normalizeScore(points, maximum), reason };
}

export function diagnoseDurability(input) {
  const ratios = ratioDefinitions.map(definition => ratio(definition, input));
  const { payments, shortInterest } = input.measures || {};
  const banking = ratio({ top: 'paymentsWithInterest', base: 'ebe', unit: '%' }, {
    ...input, measures: { ...input.measures, paymentsWithInterest:
      Number.isFinite(payments) && Number.isFinite(shortInterest) ? payments + shortInterest : null },
  }, false);
  const onFarm = countCriteria(criteria.onFarm, input.answers);
  const aroundFarm = countCriteria(criteria.aroundFarm, input.answers);
  const vivability = {
    id: 'vivability', label: 'Vivabilité', group: 1, onFarm, aroundFarm,
    score: onFarm.score === null || aroundFarm.score === null ? null : (onFarm.score + aroundFarm.score) / 2,
    reason: onFarm.reason || aroundFarm.reason,
  };
  const crops = { ...countCriteria(criteria.crops, input.answers), id: 'crops', label: 'Gestion des cultures', group: 2 };
  const landscape = { ...countCriteria(criteria.landscape.slice(0, -1), input.answers), id: 'landscape',
    label: 'Gestion du paysage', group: 2, score: null, reason: noLandscape,
    observation: input.answers?.waterHabitat ?? 'unknown' };
  const diversity = { ...countCriteria(criteria.diversity, input.answers), id: 'diversity',
    label: 'Diversité culturale', group: 2, points: null, maximum: null, score: null, reason: noDiversity };
  return { indicators: [...ratios, vivability, crops, landscape, diversity], banking };
}

export function yieldEstimate({ area, density, establishment, perPlant, marketable }) {
  if (![area, density, establishment, perPlant, marketable].every(Number.isFinite) ||
      area <= 0 || density < 0 || perPlant < 0 || establishment < 0 || establishment > 1 || marketable < 0 || marketable > 1) {
    throw new RangeError('Surface, densité, taux et masses incompatibles.');
  }
  const planted = Math.floor(area * density);
  const established = Math.round(planted * establishment);
  const gross = established * perPlant;
  const sold = gross * marketable;
  return { planted, established, gross, sold, grossPerSquareMeter: gross / area, soldPerSquareMeter: sold / area };
}

export function annualTime(periods) {
  if (!periods.length || !periods.every(({ weeks, hours }) => Number.isFinite(weeks) && weeks > 0 && Number.isFinite(hours) && hours >= 0) ||
      periods.reduce((total, period) => total + period.weeks, 0) !== 52) {
    throw new RangeError('L’année pédagogique doit comporter 52 semaines renseignées.');
  }
  const total = periods.reduce((sum, { weeks, hours }) => sum + weeks * hours, 0);
  return { total, average: total / 52, peak: Math.max(...periods.map(({ hours }) => hours)) };
}
