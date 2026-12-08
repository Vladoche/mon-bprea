/** Static module paths allow versioning in the Pages build. */
export const chapterLoaders = {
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
