import { sandFromTexture } from './calculations.js';

const sandy = 'Vérifie la vitesse de drainage, la profondeur exploitable et la réserve en eau. Le ressuyage peut être rapide.';
const silty = 'Observe la stabilité de surface et la couverture après pluie. Les limons peuvent favoriser la battance en sol nu.';
const clayey = 'Vérifie la structure, l’aération et la portance. L’état d’humidité peut limiter la fenêtre de travail.';
const mixed = 'Observe les agrégats, l’enracinement et le ressuyage. Les propriétés dépendent aussi de la matière organique et de la structure.';

// Menu p. 2 / ExerciceRecap p. 2, Jamagne et Bétrémieux. Les deux zones « argilo-sableuses » restent distinctes.
const bands = [
  { clay: [0, 5], classes: [
    ['s', 'Terres sableuses', sandy], ['sl', 'Terres sablo-limoneuses', sandy],
    ['ls', 'Terres limono-sableuses', silty], ['l', 'Terres limoneuses', silty],
  ] },
  { clay: [5, 12.5], classes: [
    ['sa', 'Terres sablo-argileuses', sandy], ['sla', 'Terres sablo-limono-argileuses', mixed],
    ['lsa', 'Terres limono-sablo-argileuses', mixed], ['la', 'Terres limono-argileuses', silty],
  ] },
  { clay: [12.5, 25], classes: [
    ['as', 'Terres argilo-sableuses', mixed], ['as', 'Terres argilo-sableuses', mixed],
    ['als', 'Terres argilo-limono-sableuses', mixed], ['al', 'Terres argilo-limoneuses', silty],
  ] },
  { clay: [25, 40], classes: [
    ['as-argile', 'Argiles sableuses', clayey], ['asl-argile', 'Argiles sablo-limoneuses', clayey],
    ['als-argile', 'Argiles limono-sableuses', clayey], ['al-argile', 'Argiles limoneuses', clayey],
  ] },
  { clay: [40, 60], classes: [['a', 'Terres argileuses', clayey]] },
  { clay: [60, 100], classes: [['a-lourde', 'Terres argileuses lourdes', clayey]] },
];
const siltRanges = [[0, 10], [10, 30], [30, 60], [60, 100]];

function zonePoints([minClay, maxClay], [minSilt, maxSilt]) {
  const cornerClay = 100 - maxSilt;
  const points = [
    [minClay, minSilt],
    [minClay, Math.min(maxSilt, 100 - minClay)],
  ];
  if (cornerClay > minClay && cornerClay < maxClay) points.push([cornerClay, maxSilt]);
  points.push([maxClay, Math.min(maxSilt, 100 - maxClay)], [maxClay, minSilt]);
  return points.filter(([clay, silt], index) => !index || clay !== points[index - 1][0] || silt !== points[index - 1][1]);
}

const zonesByBand = bands.map(({ clay, classes }, band) =>
  classes.map(([classId, label, guidance], column) => {
    const silt = classes.length === 1 ? [0, 100] : siltRanges[column];
    return { id: `zone-${band + 1}-${column + 1}`, classId, label, points: zonePoints(clay, silt), guidance };
  })
);

export const TEXTURE_ZONES = zonesByBand.flat();
export const TEXTURE_CLASSES = Array.from(new Map(TEXTURE_ZONES.map(({ classId, label }) => [classId, { id: classId, label }])).values());

export function classifyTexture(clay, silt) {
  const sand = sandFromTexture(clay, silt);
  // Les frontières appartiennent conventionnellement à la bande supérieure ou à la colonne de droite.
  const band = bands.findIndex(({ clay: [, upper] }) => clay < upper);
  const candidates = zonesByBand[band === -1 ? bands.length - 1 : band];
  const column = candidates.length === 1 ? 0 : siltRanges.findIndex(([, upper]) => silt < upper);
  const { id: zoneId, classId: id, label, guidance } = candidates[column === -1 ? candidates.length - 1 : column];
  return { id, zoneId, label, guidance, sand };
}
