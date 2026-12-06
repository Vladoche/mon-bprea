export const AGRONOMY_LEVELS = [
  { id: 'fundamentals', label: 'Fondamentaux' },
  { id: 'application', label: 'Application' },
  { id: 'advanced', label: 'Approfondissement' },
];

export const AGRONOMY_FAMILIES = [
  ['PHY01', 'Constituants et horizons du sol', 'qualitative'],
  ['PHY02', 'Calculer une granulométrie', 'numerical'],
  ['PHY03', 'Utiliser le triangle des textures', 'numerical'],
  ['PHY04', 'Interpréter les tests tactiles', 'qualitative'],
  ['PHY05', 'Diagnostiquer une structure', 'qualitative'],
  ['PHY06', 'Calculer l’indice de battance', 'numerical'],
  ['PHY07', 'Air, eau et travail du sol', 'qualitative'],
  ['BIO01', 'Interpréter le rapport C/N', 'qualitative'],
  ['BIO02', 'Identifier les agents de dégradation', 'qualitative'],
  ['BIO03', 'Reconnaître les groupes de vers', 'qualitative'],
  ['BIO04', 'Interpréter les indicateurs biologiques', 'qualitative'],
  ['BIO05', 'Calculer la masse de terre et le stock organique', 'numerical'],
  ['BIO06', 'Calculer les pertes et restitutions humiques', 'numerical'],
  ['BIO07', 'Construire un bilan humique', 'numerical'],
  ['CHI01', 'Interpréter le pH eau et KCl', 'qualitative'],
  ['CHI02', 'Exploiter une CEC', 'qualitative'],
  ['CHI03', 'Calculer le taux de saturation', 'numerical'],
  ['CHI04', 'Lire les teneurs et équilibres minéraux', 'numerical'],
  ['DIA01', 'Interpréter les observations bio-indicatrices', 'qualitative'],
  ['DIA02', 'Construire un diagnostic à partir d’une analyse de sol', 'diagnostic'],
].map(([id, label, type]) => ({ id, label, type }));
