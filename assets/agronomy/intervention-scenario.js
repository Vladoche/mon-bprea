import { assessMineral } from './calculations.js';
import { cropCoefficients, IRRIGATION_REFERENCE, reserveByTextureZone } from './irrigation-reference.js';

const products = [
  { label: 'Compost végétal mûr', organicMatter: 0.32, basis: 'dry', dryMatter: 0.55, k1: 0.52,
    composition: { N: 6, P: 3, K: 5 }, availability: { N: 0.15, P: 0.65, K: 0.8 } },
  { label: 'Fumier bovin composté', organicMatter: 0.2, basis: 'fresh', k1: 0.4,
    composition: { N: 7, P: 3.2, K: 7.2 }, availability: { N: 0.28, P: 0.65, K: 0.85 } },
];

const crops = [
  { name: 'Carotte', coefficient: 'Après six semaines jusqu’au repère crayon inclus', yieldTHa: [24, 42], uptakeKgT: 3.1, roots: [20, 32] },
  { name: 'Tomate', coefficient: 'Grossissement des fruits', yieldTHa: [36, 65], uptakeKgT: 2.7, roots: [26, 42] },
];

function cultureFor(random, soil) {
  // La carotte prolonge le profil grossier ; le scénario limoneux ou argileux peut accueillir de la tomate.
  const source = soil.location === 'Planches à terre grossière' ? crops[0] : random.pick(crops);
  const reference = cropCoefficients.find(item => item.crop === source.name && item.stage === source.coefficient);
  const yieldTHa = random.int(...source.yieldTHa);
  return { name: source.name, stage: reference.stage, context: 'Plein champ', coefficient: reference.range[0],
    referencePage: reference.page, reference: IRRIGATION_REFERENCE, yieldTHa,
    uptakeKgT: source.uptakeKgT, exploredCm: random.int(...source.roots) };
}

function pkTarget(random, laboratory, element, level) {
  const exportsKgHa = element === 'P' ? random.int(28, 54) : random.int(70, 122);
  const band = assessMineral(laboratory.measured, laboratory.reference);
  const ratio = band === 'above' ? 0 : band === 'below' ? (level === 'fundamentals' ? 1.2 : random.int(11, 15) / 10) : 1;
  // Grille fictive remise avec le bulletin. Aucun seuil réglementaire ou régional.
  return { exportsKgHa, ratio, band, referenceDoseKgHa: exportsKgHa * ratio };
}

export function buildInterventionInputs(soil, results, level, random) {
  const culture = cultureFor(random, soil);
  const advanced = level === 'advanced';
  const differentiated = level !== 'fundamentals';
  const acid = soil.chemistry.phWater < 6.1;
  const magnesium = soil.chemistry.minerals.find(item => item.measured.indicator === 'MgO');
  const magnesiumLow = magnesium.measured.value < magnesium.reference.low;
  const coefficient = reserveByTextureZone[results.texture.zoneId];
  const fineVolume = random.int(76, 96) / 100;
  const topCm = advanced ? Math.min(culture.exploredCm - 4, soil.soil.depth) : culture.exploredCm;
  const horizons = [{ mmPerCm: coefficient, fineVolume, exploredCm: topCm }];
  if (advanced) {
    // Mesure fictive indépendante pour le deuxième horizon. La texture de surface reste inchangée.
    horizons.push({ mmPerCm: random.int(9, 17) / 10, fineVolume: random.int(65, 87) / 100,
      exploredCm: culture.exploredCm - topCm });
  }
  return {
    culture,
    bases: { acid, magnesiumLow, needKgCaOHa: acid ? random.int(12, 38) * 100 : 0,
      products: [{ name: 'Calcaire broyé', vn: 50, magnesium: false }, { name: 'Dolomie broyée', vn: 60, magnesium: true }] },
    organic: differentiated ? random.pick(products) : products[1],
    nitrogen: {
      residualGoal: random.int(12, 28), initial: random.int(19, 61), soil: random.int(24, 57),
      residue: advanced ? random.int(-12, 18) : random.int(1, 12),
      oldOrganic: differentiated ? random.int(3, 14) : 0,
      intermediate: differentiated ? random.int(4, 22) : 0,
      grassland: advanced ? random.int(0, 7) : 0, irrigation: advanced ? random.int(1, 8) : 0,
      fertilizer: { label: 'Engrais fictif 20-0-0', fraction: 0.2, availability: 1 },
    },
    phosphorus: pkTarget(random, soil.chemistry.minerals[0], 'P', level),
    potassium: pkTarget(random, soil.chemistry.minerals[1], 'K', level),
    water: {
      horizons, readilyAvailableFraction: differentiated ? random.int(48, 65) / 100 : 0.6,
      initialDepletionMm: advanced ? random.int(8, 13) : 0,
      days: Array.from({ length: advanced ? 6 : differentiated ? 4 : 3 }, (_, index) => {
        const rainfall = index === 1 ? random.int(5, 14) : 0;
        return { referenceMm: random.int(31, 69) / 10, rainfall, effectiveRain: rainfall ? rainfall - 2 : 0,
          irrigationNet: advanced && index === 2 ? 3 : 0 };
      }),
    },
    irrigation: { efficiency: differentiated ? random.int(75, 88) / 100 : 0.8,
      densityM2: 2, nominalLh: random.pick([1, 1.6, 2]), sourceCapacityLh: random.int(900, 1900),
      availableHours: advanced ? 4 : 8 },
  };
}
