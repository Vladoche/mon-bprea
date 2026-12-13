import { chapterLoaders } from './course-chapter-loaders.js';

/** Stable course/QCM identities. Historical identities double as section anchors. */
export const chapterPlan = [
  {
    id: "uc3-cours-sol-formation-texture",
    unit: "uc3",
    order: 1,
    title: "Formation du sol, constituants, granulométrie et texture",
    chapter: "Les propriétés physiques du sol",
    minimumQuestions: 20,
    replaces: ['uc3-pedogenese', 'uc3-constituants-phases', 'uc3-granulometrie-texture', 'uc3-texture-terrain'],
  },
  {
    id: "uc3-cours-sol-structure",
    unit: "uc3",
    order: 2,
    title: "Structure, porosité, battance et fonctionnement physique du sol",
    chapter: "Les propriétés physiques du sol",
    minimumQuestions: 18,
    replaces: ['uc3-structure-porosite', 'uc3-battance-erosion'],
  },
  {
    id: "uc3-cours-sol-biologie",
    unit: "uc3",
    order: 3,
    title: "Biologie du sol, organismes, humus et complexe argilo-humique",
    chapter: "Le sol vivant",
    minimumQuestions: 20,
    replaces: ['pedofaune', 'pedoflore', 'uc3-formes-humus', 'uc3-complexe-argilo-humique'],
  },
  {
    id: "uc3-cours-sol-bilan-humique",
    unit: "uc3",
    order: 4,
    title: "Matière organique, rapport C/N et bilan humique",
    chapter: "Le sol vivant",
    minimumQuestions: 24,
    replaces: ['matiere-organique', 'rapport-cn', 'uc3-stock-matiere-organique', 'uc3-bilan-humique'],
  },
  {
    id: "uc3-cours-sol-fertilite",
    unit: "uc3",
    order: 5,
    title: "Propriétés chimiques et diagnostic de fertilité du sol",
    chapter: "Les propriétés chimiques du sol",
    minimumQuestions: 25,
    replaces: ['uc3-ph-acidite', 'uc3-cec', 'uc3-taux-saturation', 'uc3-fertilite-minerale', 'uc3-analyse-sol'],
  },
  {
    id: "uc3-cours-chaulage", unit: "uc3", order: 6,
    title: "Amendements basiques et stratégie de chaulage",
    chapter: "Amendements du sol", minimumQuestions: 25,
    replaces: [], indicativeWordMinimum: 4500,
  },
  {
    id: "uc3-cours-apports-organiques", unit: "uc3", order: 7,
    title: "Amendements organiques et stratégie humique",
    chapter: "Amendements du sol", minimumQuestions: 25,
    replaces: [], indicativeWordMinimum: 5000,
  },
  {
    id: "uc3-cours-azote", unit: "uc3", order: 8,
    title: "Nutrition azotée et bilan prévisionnel",
    chapter: "Nutrition et fertilisation", minimumQuestions: 30,
    replaces: [], indicativeWordMinimum: 6000,
  },
  {
    id: "uc3-cours-phosphore-potassium", unit: "uc3", order: 9,
    title: "Fertilisation phosphatée et potassique",
    chapter: "Nutrition et fertilisation", minimumQuestions: 25,
    replaces: [], indicativeWordMinimum: 5000,
  },
  {
    id: "uc3-cours-bilan-hydrique", unit: "uc3", order: 10,
    title: "Besoins en eau et bilan hydrique",
    chapter: "Gestion de l’irrigation", minimumQuestions: 30,
    replaces: [], indicativeWordMinimum: 6000,
  },
  {
    id: "uc3-cours-irrigation", unit: "uc3", order: 11,
    title: "Matériel, dimensionnement et pilotage de l’irrigation",
    chapter: "Gestion de l’irrigation", minimumQuestions: 25,
    replaces: [], indicativeWordMinimum: 5000,
  },
  {
    id: 'uc3-cours-fermoscopie', unit: 'uc3', order: 12,
    title: "Fermoscopie et fonctionnement d’une exploitation maraîchère", chapter: "Diagnostic global d’exploitation",
    minimumQuestions: 25, replaces: [], indicativeWordMinimum: 4500,
  },
  {
    id: 'uc3-cours-durabilite-economique', unit: 'uc3', order: 13,
    title: "Durabilité économique et autonomie financière", chapter: "Diagnostic global d’exploitation",
    minimumQuestions: 25, replaces: [], indicativeWordMinimum: 4500,
  },
  {
    id: 'uc3-cours-durabilite-sociale', unit: 'uc3', order: 14,
    title: "Durabilité sociale, vivabilité et transmissibilité", chapter: "Diagnostic global d’exploitation",
    minimumQuestions: 20, replaces: [], indicativeWordMinimum: 4000,
  },
  {
    id: 'uc3-cours-durabilite-environnementale', unit: 'uc3', order: 15,
    title: "Durabilité environnementale et performance agroécologique", chapter: "Diagnostic global d’exploitation",
    minimumQuestions: 30, replaces: [], indicativeWordMinimum: 5000,
  },
  {
    id: 'uc3-cours-organisation-productions', unit: 'uc3', order: 16,
    title: "Organisation des productions et itinéraires techniques", chapter: "Organisation des productions",
    minimumQuestions: 30, replaces: [], indicativeWordMinimum: 6000,
  },
  {
    id: 'uc3-cours-evaluation', unit: 'uc3', order: 17,
    title: "Conduite des interventions, carnet de bord et préparation à l’UC3", chapter: "Préparation à l’évaluation",
    minimumQuestions: 25, replaces: [], indicativeWordMinimum: 5000,
  },
  {
    id: "uc4-cours-fondements",
    unit: "uc4",
    order: 1,
    title: "Fondements et organisation de la comptabilité agricole",
    chapter: "Organisation et patrimoine",
    minimumQuestions: 18,
    replaces: ['uc4-pourquoi-comptabilite', 'uc4-chaine-comptable', 'uc4-classes-comptes', 'uc4-exercice-patrimoine'],
  },
  {
    id: "uc4-cours-bilan-ouverture",
    unit: "uc4",
    order: 2,
    title: "Inventaire, patrimoine et bilan d’ouverture",
    chapter: "Organisation et patrimoine",
    minimumQuestions: 20,
    replaces: ['uc4-inventaire', 'uc4-actif-passif', 'uc4-construire-bilan'],
  },
  {
    id: "uc4-cours-amortissements",
    unit: "uc4",
    order: 3,
    title: "Immobilisations et amortissements linéaires et dégressifs",
    chapter: "Organisation et patrimoine",
    minimumQuestions: 25,
    replaces: ['uc4-immobilisations', 'uc4-lineaire-vnc', 'uc4-prorata', 'uc4-tableau-amortissement', 'uc4-dotation-cloture', 'uc4-degressif-conditions', 'uc4-degressif-tableau', 'uc4-degressif-minimum'],
  },
  {
    id: "uc4-cours-partie-double",
    unit: "uc4",
    order: 4,
    title: "Partie double, journal et grand livre",
    chapter: "Écritures de l’exercice",
    minimumQuestions: 18,
    replaces: ['uc4-debit-credit', 'uc4-grand-livre', 'uc4-ecritures-successives'],
  },
  {
    id: "uc4-cours-courante-tva",
    unit: "uc4",
    order: 5,
    title: "Comptabilité courante et TVA",
    chapter: "Écritures de l’exercice",
    minimumQuestions: 25,
    replaces: ['uc4-achats-ventes', 'uc4-tva', 'uc4-achats-ventes-credit', 'uc4-creances-dettes', 'uc4-reglements-rapprochement', 'uc4-collectee-deductible', 'uc4-exigibilite-tva', 'uc4-dette-credit-tva', 'uc4-ecriture-liquidation'],
  },
  {
    id: "uc4-cours-investissements-financement",
    unit: "uc4",
    order: 6,
    title: "Investissements, emprunts et financement",
    chapter: "Écritures de l’exercice",
    minimumQuestions: 22,
    replaces: ['uc4-acquisition-frais', 'uc4-apport-emprunt', 'uc4-capital-interets'],
  },
  {
    id: "uc4-cours-cloture",
    unit: "uc4",
    order: 7,
    title: "Stocks, opérations de clôture et balance",
    chapter: "Clôture et diagnostic",
    minimumQuestions: 25,
    replaces: ['uc4-valoriser-stocks', 'uc4-approvisionnements-consommes', 'uc4-stocks-production', 'uc4-ecritures-stocks', 'uc4-inventaire-cloture', 'uc4-ajustements-cloture', 'uc4-balance-cloture', 'uc4-anomalies-balance'],
  },
  {
    id: "uc4-cours-synthese-sig",
    unit: "uc4",
    order: 8,
    title: "Documents de synthèse et soldes intermédiaires de gestion",
    chapter: "Clôture et diagnostic",
    minimumQuestions: 25,
    replaces: ['uc4-balance-resultat', 'uc4-resultat-exercice', 'uc4-bilan-synthese', 'uc4-bilans-comparaison', 'uc4-production-exercice', 'uc4-valeur-ajoutee', 'uc4-excedent-brut', 'uc4-sig-resultat-caf'],
  },
  {
    id: "uc4-cours-analytique-diagnostic",
    unit: "uc4",
    order: 9,
    title: "Comptabilité analytique et diagnostic économique et financier",
    chapter: "Clôture et diagnostic",
    minimumQuestions: 26,
    replaces: ['uc4-charges-ateliers', 'uc4-marge-brute', 'uc4-ateliers-comparaison', 'uc4-cout-seuil', 'uc4-bilan-fonctionnel', 'uc4-fonds-roulement', 'uc4-besoin-roulement', 'uc4-tresorerie-nette', 'uc4-ratios-financiers', 'uc4-endettement-remboursement', 'uc4-comparaison-scenarios', 'uc4-diagnostic-gestion', 'uc4-regime-fiscal-ba'],
  },
];

/** Reading and question banks are fetched separately, on their respective pages. */
const authored = {
  'uc3-cours-chaulage': {
    summary: "Comprendre l’acidification, convertir un besoin en bases et organiser un chantier de chaulage.",
    minutes: 26,
    applicationMinutes: 45,
    quizSize: 25,
    practice: ["BAS01","BAS02","BAS03"],
  },
  'uc3-cours-apports-organiques': {
    summary: "Choisir un amendement, calculer une dose et reporter les éléments fertilisants apportés.",
    minutes: 28,
    applicationMinutes: 45,
    quizSize: 25,
    practice: ["HUM01","HUM02","HUM03"],
  },
  'uc3-cours-azote': {
    summary: "Relier le cycle de l’azote aux fournitures, au besoin et au fractionnement des apports.",
    minutes: 34,
    applicationMinutes: 45,
    quizSize: 30,
    practice: ["N01","N02","N03","N04"],
  },
  'uc3-cours-phosphore-potassium': {
    summary: "Lire un bulletin, établir les compléments phosphatés et potassiques et comparer les compositions.",
    minutes: 28,
    applicationMinutes: 45,
    quizSize: 25,
    practice: ["PK01","PK02","PK03","PK04"],
  },
  'uc3-cours-bilan-hydrique': {
    summary: "Dimensionner la réserve explorée, estimer la demande et suivre le bilan journalier.",
    minutes: 34,
    applicationMinutes: 45,
    quizSize: 30,
    practice: ["HYD01","HYD02","HYD03","HYD04"],
  },
  'uc3-cours-irrigation': {
    summary: "Comparer les matériels, calculer les durées et planifier les secteurs d’irrigation.",
    minutes: 29,
    applicationMinutes: 45,
    quizSize: 25,
    practice: ["IRR01","IRR02","IRR03","DIA02"],
  },
  'uc3-cours-fermoscopie': {
    summary: "Décrire le système de production, fiabiliser les données et défendre une priorité de diagnostic.",
    minutes: 26, applicationMinutes: 55, quizSize: 25,
    practice: ["FER01","FER02","FER03","FER04"], practicePage: 'fermoscopie.html',
  },
  'uc3-cours-durabilite-economique': {
    summary: "Calculer et interpréter les trois indicateurs économiques à partir de comptes comparables.",
    minutes: 26, applicationMinutes: 45, quizSize: 25,
    practice: ["ECO01","ECO02","ECO03","ECO04"], practicePage: 'fermoscopie.html',
  },
  'uc3-cours-durabilite-sociale': {
    summary: "Raisonner les équivalents de travail, la reprise et la qualité de vie sur et autour de la ferme.",
    minutes: 23, applicationMinutes: 45, quizSize: 20,
    practice: ["SOC01","SOC02","SOC03","SOC04"], practicePage: 'fermoscopie.html',
  },
  'uc3-cours-durabilite-environnementale': {
    summary: "Documenter les pratiques, interpréter les grilles et relier le paysage et les déchets au fonctionnement agricole.",
    minutes: 28, applicationMinutes: 50, quizSize: 30,
    practice: ["ENV01","ENV02","ENV03","ENV04"], practicePage: 'fermoscopie.html',
  },
  'uc3-cours-organisation-productions': {
    summary: "Construire un assolement, planifier les opérations et calculer les rendements de population à la vente.",
    minutes: 34, applicationMinutes: 60, quizSize: 30,
    practice: ["ORG01","ORG02"], practicePage: 'fermoscopie.html',
  },
  'uc3-cours-evaluation': {
    summary: "Préparer un chantier, mettre en évidence les résultats et structurer le carnet de bord et l’entretien.",
    minutes: 28, applicationMinutes: 55, quizSize: 25,
    practice: ["CON01","EXA01"], practicePage: 'fermoscopie.html',
  },
  'uc4-cours-analytique-diagnostic': {
    summary: 'Comparer les ateliers, calculer un seuil, reclasser le bilan et justifier une décision de gestion chiffrée.',
    minutes: 47,
    applicationMinutes: 55,
    quizSize: 28,
  },
  'uc4-cours-synthese-sig': {
    summary: 'Construire le compte de résultat et le bilan de clôture, expliquer les SIG puis rapprocher la CAF.',
    minutes: 31,
    applicationMinutes: 45,
    quizSize: 25,
  },
  'uc4-cours-cloture': {
    summary: 'Valoriser les stocks, passer les opérations d’inventaire et contrôler la balance de clôture.',
    minutes: 37,
    applicationMinutes: 45,
    quizSize: 25,
  },
  'uc4-cours-courante-tva': {
    summary: 'Suivre achats, ventes et règlements, distinguer les règles d’exigibilité et établir le solde de TVA.',
    minutes: 41,
    applicationMinutes: 45,
    quizSize: 25,
  },
  'uc4-cours-amortissements': {
    summary: 'Établir le plan linéaire, comparer le dégressif fiscal et contrôler le minimum cumulé.',
    minutes: 38,
    applicationMinutes: 45,
    quizSize: 25,
  },
  'uc3-cours-sol-fertilite': {
    summary: 'Interpréter le pH, la capacité d’échange et les teneurs, puis défendre un diagnostic de fertilité complet.',
    minutes: 37,
    applicationMinutes: 45,
    quizSize: 25,
  },
  'uc3-cours-sol-biologie': {
    summary: 'Relier les organismes aux formes d’humus, aux échanges et au fonctionnement observable du profil.',
    minutes: 24,
    applicationMinutes: 30,
    quizSize: 20,
  },
  'uc3-cours-sol-bilan-humique': {
    summary: 'Suivre le carbone organique, interpréter le rapport C/N et calculer un bilan humique par zone.',
    minutes: 29,
    applicationMinutes: 45,
    quizSize: 24,
  },
  'uc3-cours-sol-formation-texture': {
    summary: 'Expliquer la formation d’un profil et classer sa texture à partir du laboratoire et des observations de terrain.',
    minutes: 25,
    applicationMinutes: 35,
    quizSize: 20,
  },
  'uc4-cours-investissements-financement': {
    summary: 'Justifier un coût d’entrée, suivre le financement et contrôler le capital restant dû et la trésorerie.',
    minutes: 15,
    applicationMinutes: 35,
    quizSize: 22,
  },
  'uc3-cours-sol-structure': {
    summary: 'Décrire les agrégats et les pores, calculer la battance et vérifier les obstacles dans le profil.',
    minutes: 13,
    applicationMinutes: 30,
    quizSize: 18,
  },
  'uc4-cours-bilan-ouverture': {
    summary: 'Justifier l’inventaire d’ouverture, classer les postes de patrimoine et contrôler l’égalité du bilan.',
    minutes: 17,
    applicationMinutes: 35,
    quizSize: 20,
  },
  'uc4-cours-partie-double': {
    summary: 'Écrire les opérations dans les deux colonnes et contrôler les comptes jusqu’à la balance.',
    minutes: 13,
    applicationMinutes: 30,
    quizSize: 18,
  },
  'uc4-cours-fondements': {
    summary: 'Suivre une pièce jusqu’aux comptes annuels et distinguer activité, patrimoine et trésorerie.',
    minutes: 21,
    applicationMinutes: 25,
    quizSize: 18,
  },
};

export const authoredChapters = chapterPlan.filter(chapter => Object.hasOwn(authored, chapter.id) &&
  typeof chapterLoaders[chapter.id]?.reading === 'function' && typeof chapterLoaders[chapter.id]?.questions === 'function')
  .map(chapter => ({
    ...chapter, ...authored[chapter.id], level: 'Cours approfondi',
    reading: chapterLoaders[chapter.id].reading,
    questions: chapterLoaders[chapter.id].questions,
  }));

// A new standalone course can be absent while the historical replacements remain active.
export const chapterEditionReady = chapterPlan.filter(chapter => chapter.replaces.length)
  .every(chapter => authoredChapters.some(authoredChapter => authoredChapter.id === chapter.id));

export function replacementFor(lessonId) {
  return authoredChapters.find(chapter => chapter.replaces.includes(lessonId));
}
