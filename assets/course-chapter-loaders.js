/** Static module paths allow versioning in the Pages build. */
export const chapterLoaders = {
  'uc3-cours-chaulage': {
    reading: () => import('./chapitres/uc3-chaulage.js'),
    questions: () => import('./chapitres/uc3-chaulage-qcm.js').then(module => module.questions),
  },
  'uc3-cours-apports-organiques': {
    reading: () => import('./chapitres/uc3-apports-organiques.js'),
    questions: () => import('./chapitres/uc3-apports-organiques-qcm.js').then(module => module.questions),
  },
  'uc3-cours-azote': {
    reading: () => import('./chapitres/uc3-azote.js'),
    questions: () => import('./chapitres/uc3-azote-qcm.js').then(module => module.questions),
  },
  'uc3-cours-phosphore-potassium': {
    reading: () => import('./chapitres/uc3-phosphore-potassium.js'),
    questions: () => import('./chapitres/uc3-phosphore-potassium-qcm.js').then(module => module.questions),
  },
  'uc3-cours-bilan-hydrique': {
    reading: () => import('./chapitres/uc3-bilan-hydrique.js'),
    questions: () => import('./chapitres/uc3-bilan-hydrique-qcm.js').then(module => module.questions),
  },
  'uc3-cours-irrigation': {
    reading: () => import('./chapitres/uc3-irrigation.js'),
    questions: () => import('./chapitres/uc3-irrigation-qcm.js').then(module => module.questions),
  },
  'uc3-cours-fermoscopie': {
    reading: () => import('./chapitres/uc3-fermoscopie.js'),
    questions: () => import('./chapitres/uc3-fermoscopie-qcm.js').then(module => module.questions),
  },
  'uc3-cours-durabilite-economique': {
    reading: () => import('./chapitres/uc3-durabilite-economique.js'),
    questions: () => import('./chapitres/uc3-durabilite-economique-qcm.js').then(module => module.questions),
  },
  'uc3-cours-durabilite-sociale': {
    reading: () => import('./chapitres/uc3-durabilite-sociale.js'),
    questions: () => import('./chapitres/uc3-durabilite-sociale-qcm.js').then(module => module.questions),
  },
  'uc3-cours-durabilite-environnementale': {
    reading: () => import('./chapitres/uc3-durabilite-environnementale.js'),
    questions: () => import('./chapitres/uc3-durabilite-environnementale-qcm.js').then(module => module.questions),
  },
  'uc3-cours-organisation-productions': {
    reading: () => import('./chapitres/uc3-organisation-productions.js'),
    questions: () => import('./chapitres/uc3-organisation-productions-qcm.js').then(module => module.questions),
  },
  'uc3-cours-evaluation': {
    reading: () => import('./chapitres/uc3-evaluation.js'),
    questions: () => import('./chapitres/uc3-evaluation-qcm.js').then(module => module.questions),
  },
  'uc4-cours-analytique-diagnostic': {
    reading: () => import('./chapitres/uc4-analytique-diagnostic.js'),
    questions: () => import('./chapitres/uc4-analytique-diagnostic-qcm.js').then(module => module.questions),
  },
  'uc4-cours-synthese-sig': {
    reading: () => import('./chapitres/uc4-synthese-sig.js'),
    questions: () => import('./chapitres/uc4-synthese-sig-qcm.js').then(module => module.questions),
  },
  'uc4-cours-cloture': {
    reading: () => import('./chapitres/uc4-cloture.js'),
    questions: () => import('./chapitres/uc4-cloture-qcm.js').then(module => module.questions),
  },
  'uc4-cours-courante-tva': {
    reading: () => import('./chapitres/uc4-courante-tva.js'),
    questions: () => import('./chapitres/uc4-courante-tva-qcm.js').then(module => module.questions),
  },
  'uc4-cours-amortissements': {
    reading: () => import('./chapitres/uc4-amortissements.js'),
    questions: () => import('./chapitres/uc4-amortissements-qcm.js').then(module => module.questions),
  },
  'uc3-cours-sol-fertilite': {
    reading: () => import('./chapitres/uc3-sol-fertilite.js'),
    questions: () => import('./chapitres/uc3-sol-fertilite-qcm.js').then(module => module.questions),
  },
  'uc3-cours-sol-biologie': {
    reading: () => import('./chapitres/uc3-sol-biologie.js'),
    questions: () => import('./chapitres/uc3-sol-biologie-qcm.js').then(module => module.questions),
  },
  'uc3-cours-sol-bilan-humique': {
    reading: () => import('./chapitres/uc3-sol-bilan-humique.js'),
    questions: () => import('./chapitres/uc3-sol-bilan-humique-qcm.js').then(module => module.questions),
  },
  'uc3-cours-sol-formation-texture': {
    reading: () => import('./chapitres/uc3-sol-formation-texture.js'),
    questions: () => import('./chapitres/uc3-sol-formation-texture-qcm.js').then(module => module.questions),
  },
  'uc4-cours-investissements-financement': {
    reading: () => import('./chapitres/uc4-investissements-financement.js'),
    questions: () => import('./chapitres/uc4-investissements-financement-qcm.js').then(module => module.questions),
  },
  'uc3-cours-sol-structure': {
    reading: () => import('./chapitres/uc3-sol-structure.js'),
    questions: () => import('./chapitres/uc3-sol-structure-qcm.js').then(module => module.questions),
  },
  'uc4-cours-bilan-ouverture': {
    reading: () => import('./chapitres/uc4-bilan-ouverture.js'),
    questions: () => import('./chapitres/uc4-bilan-ouverture-qcm.js').then(module => module.questions),
  },
  'uc4-cours-partie-double': {
    reading: () => import('./chapitres/uc4-partie-double.js'),
    questions: () => import('./chapitres/uc4-partie-double-qcm.js').then(module => module.questions),
  },
  'uc4-cours-fondements': {
    reading: () => import('./chapitres/uc4-fondements.js'),
    questions: () => import('./chapitres/uc4-fondements-qcm.js').then(module => module.questions),
  },
};
