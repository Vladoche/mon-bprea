
import { randomFor } from '../seeded-random.js';
import { AGRONOMY_LEVELS } from './catalog.js';
import { classifyTexture } from './texture.js';
import { annualTime, criteria, yieldEstimate } from './farm-durability.js';

export const FARM_VERSION = 'uc3c-1';
export const FARM_CASE = 'FER-GLOBAL';

const systems = [
  { id: 'plateau', name: 'Les Planches du Plateau', status: 'Entreprise individuelle', context: 'Plateau venteux, printemps frais.',
    history: 'Création progressive sur deux blocs, puis ajout d’un abri.', tenure: 'Baux sur les deux blocs.',
    water: 'Prise d’eau partagée, créneau contractuel de quatre heures les jours d’arrosage.',
    tools: 'Porte-outil en prestation et petit matériel en propriété.',
    crops: ['Poireau', 'Courge', 'Laitue'], cropsFamilies: ['Amaryllidacées', 'Cucurbitacées', 'Astéracées'],
    second: 'Vente de plants', flow: 'La pépinière occupe l’abri tôt et partage ses tournées avec les légumes.',
    market: 'Paniers hebdomadaires et vente de plants en direct.', soil: [38, 17], soilIssue: 'Ressuyage lent du point bas.',
    channels: [75, 25], profile: 'dependent', peak: 47, slack: 25, capital: 86000, margin: 31, payment: 39, aid: 16,
    project: 'Formaliser un créneau de secours et prévoir un tour supplémentaire uniquement si le volume est confirmé.' },
  { id: 'vallee', name: 'Les Terrasses du Ruisseau', status: 'Société à deux associés', context: 'Fond de vallée, alternance de brouillards et d’étés chauds.',
    history: 'Reprise d’une ferme puis création d’un atelier de conserves.', tenure: 'Bloc sous abri en propriété, plein champ en fermage.',
    water: 'Ressource propre avec volume disponible suivi et conditions de prélèvement documentées.',
    tools: 'Station de lavage en propriété, chambre froide et atelier de transformation mutualisés.',
    crops: ['Carotte', 'Chou', 'Tomate'], cropsFamilies: ['Apiacées', 'Brassicacées', 'Solanacées'],
    second: 'Transformation contractualisée', flow: 'Les lots sains hors calibre passent à l’atelier sur un créneau convenu.',
    market: 'Marché et restauration, ventes de conserves séparées.', soil: [44, 21], soilIssue: 'Battance observée après gros orage.',
    channels: [56, 44], profile: 'surplus', peak: 43, slack: 24, capital: 145000, margin: 55, payment: 18, aid: 8,
    project: 'Partager le prix de revient par canal et sécuriser un remplacement à la préparation des commandes.' },
  { id: 'sables', name: 'Les Jardins du Vent', status: 'Entreprise individuelle avec salariat saisonnier', context: 'Terrasses sableuses, épisodes secs en début d’été.',
    history: 'Installation après reprise de tunnels, premiers débouchés en demi-gros.', tenure: 'Contrat long pour les terres, convention à vérifier pour le hangar.',
    water: 'Réseau collectif. Une interruption a déjà affecté la fenêtre de plantation.',
    tools: 'Planteuse louée sur deux semaines et stockage ventilé partagé.',
    crops: ['Oignon', 'Betterave', 'Concombre'], cropsFamilies: ['Amaryllidacées', 'Amaranthacées', 'Cucurbitacées'],
    second: 'Séchage et vente d’aromatiques', flow: 'Les aromatiques valorisent le hangar mais sollicitent le tri et les tournées.',
    market: 'Demi-gros et vente à la ferme, avec cahier des charges sur les calibres.', soil: [17, 9], soilIssue: 'Faible réserve dans l’horizon prospecté.',
    channels: [69, 31], profile: 'fragile', peak: 52, slack: 19, capital: 172000, margin: -4, payment: 55, aid: 24,
    project: 'Vérifier la marge réelle du demi-gros et dimensionner le premier tour de plantation avant d’élargir les surfaces.' },
  { id: 'coteau', name: 'La Ferme des Fossés Verts', status: 'Société familiale', context: 'Coteau limoneux avec pente et accès étroit.',
    history: 'Reconversion d’un système de plein champ vers une vente de proximité.', tenure: 'Parcelles en fermage et remise en convention d’usage.',
    water: 'La ferme possède une réserve. Le temps disponible pour changer de secteur est limité.',
    tools: 'Motoculteur en propriété, implantation et entretien des haies en entraide.',
    crops: ['Navet', 'Haricot', 'Poivron'], cropsFamilies: ['Brassicacées', 'Fabacées', 'Solanacées'],
    second: 'Petit atelier de fruits', flow: 'Les récoltes de fruits recouvrent le tri de légumes et partagent la chambre froide.',
    market: 'Magasin collectif et commandes pour restauration.', soil: [57, 14], soilIssue: 'Ruissellement concentré sur un accès en pente.',
    channels: [61, 39], profile: 'constraint', peak: 49, slack: 26, capital: 118000, margin: 42, payment: 34, aid: 13,
    project: 'Tester une circulation sur zones dédiées et prévoir un relais sur la semaine de pointe.' },
];

function generateYears(random, system, level) {
  const product = random.int(640, 1400) * 100;
  const count = level === 'fundamentals' ? 1 : level === 'application' ? 2 : 3;
  return Array.from({ length: count }, (_, index) => {
    const current = index === count - 1;
    const gross = current ? product : Math.round(product * (0.8 + index * 0.1) / 100) * 100;
    const rate = system.margin + random.int(-6, 6) - (current ? 0 : 7);
    const ebe = Math.round(gross * rate / 100);
    return {
      year: 2027 - count + index, product: gross, ebe, operatingBalance: gross - ebe,
      payments: Math.round(Math.max(10000, ebe) * (system.payment + random.int(-5, 5)) / 100),
      support: Math.round(Math.max(10000, ebe) * (system.aid + random.int(-3, 3)) / 100),
      shortInterest: Math.round(gross * random.int(2, 8) / 1000),
      exceptionalAid: level === 'advanced' && index === 0 ? random.int(70, 155) * 100 : 0,
    };
  });
}

function generatePlan(random, system, hectares) {
  const shelter = random.int(25, 70) * 10;
  const field = Math.round(hectares * 10000) - shelter;
  const blockA = Math.floor(field * 0.55);
  const blocks = [
    { id: 'A', covered: false, area: blockA },
    { id: 'B', covered: false, area: field - blockA },
    { id: 'T', covered: true, area: shelter },
  ];
  const entries = [
    { block: 'A', crop: system.crops[0], family: system.cropsFamilies[0], start: 13, end: 29, harvest: 25 },
    { block: 'B', crop: system.crops[1], family: system.cropsFamilies[1], start: 18, end: 44, harvest: 37 },
    { block: 'T', crop: system.crops[2], family: system.cropsFamilies[2], start: 14, end: 39, harvest: 27 },
    { block: 'A', crop: 'Couvert de seigle', family: 'Poacées', start: 32, end: 52, harvest: null },
  ];
  return { shelter, field, blocks, entries };
}

function generatedCriteria(system, random, level, time) {
  const answers = Object.fromEntries(Object.values(criteria).flat().map(({ id }) => [id, random.int(0, 9) < 6 ? 'yes' : 'no']));
  Object.assign(answers, {
    workingTime: time.average < 40 ? 'yes' : 'no',
    waterOnFarm: ['surplus', 'constraint'].includes(system.profile) ? 'yes' : 'no',
    mutualHelp: system.profile === 'surplus' || system.profile === 'constraint' ? 'yes' : 'no',
    species: 'yes', cropTypes: 'yes', animals: 'no',
    ownPlants: system.id === 'plateau' ? 'yes' : 'no',
  });
  if (answers.noChemicalInput === 'yes' && random.int(0, 1)) {
    answers.rinsingTank = 'na';
    answers.productStorage = 'na';
  }
  if (level === 'advanced') answers.waterHabitat = 'unknown';
  return answers;
}

export function generateFarmData(level, seed) {
  if (!AGRONOMY_LEVELS.some(item => item.id === level)) throw new RangeError('Niveau inconnu.');
  const raw = String(seed);
  if (!/^\d{1,10}$/.test(raw) || Number(raw) > 0xffffffff) throw new RangeError('Numéro de variante hors plage.');
  const seedId = String(Number(raw));
  const random = randomFor([FARM_VERSION, level, seedId].join(':'));
  const system = random.pick(systems);
  const area = random.int(12, 48) / 10;
  const labor = random.int(5, 13) / 5;
  const capital = system.capital + random.int(-15, 15) * 1000;
  const plan = generatePlan(random, system, area);
  const years = generateYears(random, system, level);
  const { year, product, ebe, payments, support, shortInterest } = years.at(-1);
  const scope = 'Exploitation entière, exercice ' + year + '. Main-d’œuvre en actifs équivalents, hors prestataires.';
  const periods = [{ weeks: 26, hours: system.peak + random.int(-3, 3) }, { weeks: 26, hours: system.slack + random.int(-2, 2) }];
  const time = annualTime(periods);
  const cropInput = { area: Math.floor(plan.shelter * 0.6), density: random.int(2, 4), establishment: 0.95,
    perPlant: random.int(11, 26) / 10, marketable: 0.9 };
  const expectedYield = yieldEstimate(cropInput);
  const data = { scope, scopeCompatible: true, measures: { area, labor, capital, product, ebe, payments, support, shortInterest },
    answers: generatedCriteria(system, random, level, time) };
  const [silt, clay] = system.soil;
  return {
    version: FARM_VERSION, seed: seedId, level, system, data, years, periods, time, plan, cropInput, expectedYield,
    soil: { silt, clay, sand: 100 - silt - clay, texture: classifyTexture(clay, silt).label },
  };
}

export const scenarioOptions = [
  ['water', 'Sécuriser un créneau d’eau'],
  ['work', 'Réorganiser une semaine de pointe'],
  ['equipment', 'Mécaniser une opération'],
];

export function compareFarmState(farm, action) {
  const after = structuredClone(farm.data);
  if (action === 'water') {
    // L’accord change le créneau disponible. La provenance effective reste identique.
    return { after, assumptions: 'Un créneau de secours est garanti par écrit. Aucune hypothèse de débit supplémentaire, de rendement ou de coût. Le radar reste identique, la continuité d’accès est mieux documentée.' };
  }
  if (action === 'work') {
    const initialPeak = farm.periods[0].hours;
    const periods = [{ weeks: 26, hours: initialPeak - 4 }, { weeks: 26, hours: farm.periods[1].hours + 4 }];
    after.answers.workingTime = annualTime(periods).average < 40 ? 'yes' : 'no';
    return { after, assumptions: 'Quatre heures de tâches transférables passent de chaque semaine de pointe à chaque semaine creuse. Le total est inchangé. Le pic passe de ' + initialPeak + ' à ' + periods[0].hours + ' h. La possibilité du transfert doit être validée sur le terrain.' };
  }
  if (action === 'equipment') {
    after.measures.capital += 28000;
    after.measures.payments += 5600;
    return { after, assumptions: 'Dans cet exercice, le capital productif augmente de 28 000 € et les annuités de 5 600 €. Aucune variation d’EBE ou du temps de travail n’est supposée. Il faudrait mesurer les gains et intégrer les frais de fonctionnement pour conclure.' };
  }
  throw new RangeError('Scénario de comparaison inconnu.');
}
