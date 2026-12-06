const ROUNDING_EPSILON = 1e-8;

function bounded(value, label, min, max = Infinity) {
  if (!Number.isFinite(value) || value < min || value > max) {
    throw new RangeError(`${label} : valeur hors intervalle.`);
  }
  return value;
}

function positive(value, label) {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError(`${label} : valeur strictement positive requise.`);
  return value;
}

export function asFraction(value, unit, label = 'Coefficient') {
  if (unit === '%') return bounded(value, label, 0, 100) / 100;
  if (unit === 'fraction') return bounded(value, label, 0, 1);
  throw new RangeError(`${label} : préciser % ou fraction.`);
}

// Les fractions concernent exclusivement la terre fine. Le calcaire total est un dosage distinct.
export function groupGranulometry(fractions, { normalizeRounding = false } = {}) {
  const keys = ['clay', 'fineSilt', 'coarseSilt', 'fineSand', 'coarseSand'];
  const total = keys.reduce((sum, key) => sum + bounded(fractions[key], key, 0, 100), 0);
  const gap = Math.abs(total - 100);
  if (gap > ROUNDING_EPSILON && (!normalizeRounding || gap > 0.5 + ROUNDING_EPSILON)) {
    throw new RangeError('Les cinq fractions de terre fine doivent totaliser 100 %. Pour un écart d’arrondi de 0,5 point au plus, la normalisation doit être explicite.');
  }
  const normalized = gap > ROUNDING_EPSILON;
  const factor = normalized ? 100 / total : 1;
  return {
    clay: fractions.clay * factor,
    silt: (fractions.fineSilt + fractions.coarseSilt) * factor,
    sand: (fractions.fineSand + fractions.coarseSand) * factor,
    originalTotal: total,
    normalized,
  };
}

export function sandFromTexture(clay, silt) {
  bounded(clay, 'Argile', 0, 100);
  bounded(silt, 'Limons', 0, 100);
  if (clay + silt > 100 + ROUNDING_EPSILON) {
    throw new RangeError('Argile et limons ne peuvent pas dépasser 100 % de la terre fine.');
  }
  return Math.max(0, 100 - clay - silt);
}

export const BATTANCE_CLASSES = [
  { id: 'non', label: 'Non battant' },
  { id: 'moderate', label: 'Moyennement battant' },
  { id: 'high', label: 'Très battant' },
];

export function classifyBattance(index) {
  if (!Number.isFinite(index)) throw new RangeError('Indice de battance non calculable.');
  if (index < 1.4) return BATTANCE_CLASSES[0];
  return index > 1.8 ? BATTANCE_CLASSES[2] : BATTANCE_CLASSES[1];
}

export function battanceIndex({ clay, fineSilt, coarseSilt, moPercent, phWater }) {
  sandFromTexture(clay, bounded(fineSilt, 'Limons fins', 0, 100) + bounded(coarseSilt, 'Limons grossiers', 0, 100));
  const organicMatter = bounded(moPercent, 'Matière organique', 0, 100);
  bounded(phWater, 'pH eau', 0, 14);
  const denominator = positive(clay + 10 * organicMatter, 'Argile + 10 × MO');
  const index = (1.5 * fineSilt + 0.75 * coarseSilt) / denominator - 0.2 * Math.max(0, phWater - 7);
  return { index, classification: classifyBattance(index) };
}

// La densité est donnée par volume total du prélèvement. La correction éventuelle utilise une fraction massique sèche.
export function organicStock({ area, areaUnit, depth, depthUnit, bulkDensity, densityBasis, fineMassPercent, moPercent }) {
  const areaFactor = { m2: 1, ha: 10_000 }[areaUnit];
  const depthFactor = { cm: 0.01, m: 1 }[depthUnit];
  if (!Number.isFinite(areaFactor) || !Number.isFinite(depthFactor)) {
    throw new RangeError('Unités attendues : m² ou ha pour la surface, cm ou m pour la profondeur.');
  }
  const areaM2 = positive(area, 'Surface') * areaFactor;
  const depthM = positive(depth, 'Épaisseur') * depthFactor;
  const volumeM3 = areaM2 * depthM;
  const measuredMass = volumeM3 * positive(bulkDensity, 'Densité apparente');
  if (densityBasis !== 'total' && densityBasis !== 'fine') {
    throw new RangeError('Préciser si la densité s’applique à la terre fine ou au sol total.');
  }
  if (densityBasis === 'fine' && fineMassPercent !== undefined) {
    throw new RangeError('La densité exprime déjà la masse de terre fine par volume de sol en place.');
  }
  const fineMassT = densityBasis === 'total'
    ? measuredMass * asFraction(fineMassPercent, '%', 'Part massique de terre fine')
    : measuredMass;
  positive(fineMassT, 'Masse de terre fine');
  const stockKg = fineMassT * 1000 * asFraction(moPercent, '%', 'Matière organique');
  return {
    areaM2, depthM, volumeM3, fineMassT,
    totalMassT: densityBasis === 'total' ? measuredMass : null,
    stockKg, stockKgHa: stockKg * 10_000 / areaM2,
  };
}

export function organicInput({ massKg, basis, dryMatterPercent, organicDryPercent, k1, k1Unit }) {
  const mass = bounded(massKg, 'Masse de l’apport', 0);
  if (basis === 'stable-humus') return mass;
  if (!['fresh', 'dry', 'dry-organic'].includes(basis)) throw new RangeError('Base de masse de l’apport inconnue.');
  const dryMass = basis === 'fresh' ? mass * asFraction(dryMatterPercent, '%', 'Matière sèche') : mass;
  const dryOrganic = basis === 'dry-organic' ? dryMass : dryMass * asFraction(organicDryPercent, '%', 'MO de la matière sèche');
  return dryOrganic * asFraction(k1, k1Unit, 'K1');
}

// Modèle pédagogique : le stock de MO est employé comme stock humique de référence.
export function humicBalance({ stockKg, areaM2, k2, k2Unit, restitutions, inputs = [] }) {
  const area = positive(areaM2, 'Surface');
  const lossKg = bounded(stockKg, 'Stock de référence', 0) * asFraction(k2, k2Unit, 'K2');
  const formedKg = [...restitutions, ...inputs].reduce((sum, entry) => {
    const mass = bounded(entry.massKg, 'Restitution ou apport', 0);
    if (entry.unit !== 'kg/parcelle' && entry.unit !== 'kg/ha') throw new RangeError('Unité attendue : kg/parcelle ou kg/ha.');
    return sum + organicInput({ ...entry, massKg: entry.unit === 'kg/ha' ? mass * area / 10_000 : mass });
  }, 0);
  const difference = formedKg - lossKg;
  const balanceKg = Math.abs(difference) < ROUNDING_EPSILON ? 0 : difference;
  const deficitKg = balanceKg < 0 ? -balanceKg : 0;
  return {
    lossKg, formedKg, balanceKg, deficitKg,
    lossKgHa: lossKg * 10_000 / area,
    formedKgHa: formedKg * 10_000 / area,
    balanceKgHa: balanceKg * 10_000 / area,
    deficitKgHa: deficitKg * 10_000 / area,
  };
}

export const CHARGE_UNIT = 'cmol(+)/kg';

function charge(measurement) {
  if (![CHARGE_UNIT, 'meq/100 g'].includes(measurement?.unit)) {
    throw new RangeError('Base de charge requise : cmol(+)/kg ou meq/100 g de terre fine.');
  }
  return bounded(measurement.value, 'Charge', 0);
}

export function baseSaturation(cec, bases, includedCations = ['Ca', 'Mg', 'K', 'Na']) {
  const capacity = positive(charge(cec), 'CEC');
  if (!includedCations.length || new Set(includedCations).size !== includedCations.length ||
      includedCations.some(ion => !['Ca', 'Mg', 'K', 'Na'].includes(ion))) {
    throw new RangeError('Le référentiel doit préciser les cations basiques retenus.');
  }
  const sum = includedCations.reduce((total, ion) => total + charge(bases[ion]), 0);
  return { sum, percent: 100 * sum / capacity, exceedsCapacity: sum > capacity + ROUNDING_EPSILON };
}

function massConcentration(unit) {
  return ['mg/kg', 'ppm'].includes(unit);
}

export function assessMineral(measured, reference) {
  bounded(measured.value, 'Teneur mesurée', 0);
  if (!reference || !measured.method || measured.indicator !== reference.indicator ||
      measured.method !== reference.method || !massConcentration(measured.unit) || !massConcentration(reference.unit)) {
    return 'incomparable';
  }
  const low = bounded(reference.low, 'Borne basse', 0);
  const high = bounded(reference.high, 'Borne haute', low);
  if (measured.value < low) return 'below';
  return measured.value <= high ? 'within' : 'above';
}
