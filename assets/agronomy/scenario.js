import { assessMineral, baseSaturation, battanceIndex, CHARGE_UNIT, groupGranulometry, humicBalance, organicStock } from './calculations.js';
import { classifyTexture } from './texture.js';

const profiles = [
  {
    label: 'Planches limoneuses',
    clay: [11, 24], silt: [55, 67], fineSiltShare: [59, 76], organic: [165, 295], ph: [57, 68], fineMass: [94, 100],
    density: [125, 147], cec: [85, 145], baseShare: [58, 84], calciumShare: [74, 81], phosphorus: ['Dyer', 'Olsen'],
    history: 'Laitue après carotte, planches laissées nues entre les deux cultures. Un couvert était en place avant la carotte. Une zone de passage a été reprise humide.',
    observations: ['Après une averse, une croûte lisse apparaît sur plusieurs planches nues. Les passages présentent des racines coudées à 12 cm.',
      'Le plantain majeur (Plantago major) est abondant dans les passages. La planche témoin, moins circulée, présente quelques turricules.'],
    hypothesis: 'Croûte superficielle après pluie et couche tassée dans les passages sont deux hypothèses distinctes. Compare une planche couverte, un passage et une zone sans circulation.',
    priority: 'Protéger la surface par une couverture et vérifier la profondeur du tassement avant d’ajuster les passages.',
  },
  {
    label: 'Planches à terre grossière',
    clay: [6, 14], silt: [12, 26], fineSiltShare: [37, 61], organic: [145, 312], ph: [54, 65], fineMass: [77, 93],
    density: [128, 155], cec: [45, 98], baseShare: [51, 79], calciumShare: [61, 77], phosphorus: ['Dyer', 'Olsen'],
    history: 'Carotte sur une planche en légère pente après un couvert hivernal. Les résidus ont été laissés en surface.',
    observations: ['De petits fragments de roche sont visibles. La terre devient friable rapidement en surface, mais l’état hydrique en profondeur n’a pas été mesuré.',
      'Des plages de petite oseille (Rumex acetosella) et de porcelle enracinée sont relevées sur le haut de pente.'],
    hypothesis: 'La fraction grossière et les observations orientent vers une réserve en eau potentiellement limitée. Son estimation exige une profondeur exploitable et une observation de l’eau dans le profil.',
    priority: 'Observer le profil et l’humidité en profondeur et comparer avec le bas de pente avant d’adapter les interventions.',
  },
  {
    label: 'Planches argileuses sur calcaire',
    clay: [34, 47], silt: [32, 48], fineSiltShare: [40, 62], organic: [214, 398], ph: [74, 82], fineMass: [88, 98],
    density: [110, 142], cec: [155, 237], baseShare: [87, 100], calciumShare: [79, 88], phosphorus: ['Joret-Hébert', 'Olsen'],
    history: 'Choux après poireau, avec un couvert court restitué. Une cuvette reçoit les écoulements d’une allée lors des pluies fortes.',
    observations: ['Des flaques persistent en cuvette et des agrégats se lissent après un passage humide. Des fentes apparaissent pendant les périodes sèches.',
      'Le rumex crépu (Rumex crispus) se concentre dans la cuvette ; ailleurs, les racines descendent dans des fissures.'],
    hypothesis: 'L’accumulation d’eau en cuvette peut dépendre de la topographie et de la continuité des pores. La texture et le pH seuls ne démontrent ni tassement ni engorgement durable.',
    priority: 'Comparer les profils en cuvette et hors cuvette, et éviter les interventions tant que le sol manque de portance.',
  },
];

const range = (random, limits) => random.int(...limits);
const share = (total, percent) => Math.round(total * percent / 100);
const charge = cents => ({ value: cents / 100, unit: CHARGE_UNIT });

function mineralReadings(random, profile, bases) {
  const PMethod = random.pick(profile.phosphorus);
  const lowP = { Dyer: 85, Olsen: 35, 'Joret-Hébert': 60 }[PMethod];
  // Les trois oxydes expriment les mêmes cations échangeables sur une base massique.
  // mg d’oxyde/kg par cmol(+) de cation/kg, en tenant compte de la valence et de la stœchiométrie.
  const ranges = [
    ['P₂O₅', PMethod, lowP, lowP * 2, random.int(20, lowP * 3)],
    ['K₂O', 'Cobaltihexammine (équivalent oxyde)', 130, 280, Math.round(bases.K.value * 470.98)],
    ['MgO', 'Cobaltihexammine (équivalent oxyde)', 75, 160, Math.round(bases.Mg.value * 201.52)],
    ['CaO', 'Cobaltihexammine (équivalent oxyde)', 900, 2800, Math.round(bases.Ca.value * 280.39)],
  ];
  return ranges.map(([indicator, method, low, high, value]) => {
    const measured = { indicator, method, value, unit: 'mg/kg' };
    const reference = { indicator, method, unit: 'ppm', low, high };
    return { measured, reference };
  });
}

// Instantané des données d’entrée. Les résultats se calculent à partir de ces seules données.
export function generateSoilScenario(random, level) {
  const profile = random.pick(profiles);
  const clay = range(random, profile.clay);
  const silt = range(random, profile.silt);
  const sand = 100 - silt - clay;
  const fineSilt = share(silt, range(random, profile.fineSiltShare));
  const fineSand = share(sand, random.int(34, 70));
  const moPercent = range(random, profile.organic) / 100;
  const phWater = range(random, profile.ph) / 10;
  const phKcl = (Math.round(phWater * 10) - random.int(2, 8)) / 10;
  const fineMassPercent = level === 'advanced' ? range(random, profile.fineMass) : undefined;
  const areaM2 = random.int(40, 240) * 10;
  const k2 = random.int(14, 28);
  const cecCents = range(random, profile.cec) * 10;
  const baseCents = share(cecCents, range(random, profile.baseShare));
  const caCents = share(baseCents, range(random, profile.calciumShare));
  const naCents = share(baseCents, random.int(1, 2));
  const kCents = share(baseCents, random.int(4, 8));
  const bases = { Ca: charge(caCents), Mg: charge(baseCents - caCents - naCents - kCents), K: charge(kCents), Na: charge(naCents) };
  const moBand = clay < 15 ? { low: 1.2, high: 2.6 } : clay <= 30 ? { low: 1.8, high: 3.9 } : { low: 2.5, high: 5.9 };
  return {
    location: profile.label,
    history: profile.history,
    observations: [...profile.observations],
    hypothesis: profile.hypothesis,
    priority: profile.priority,
    granulometry: { clay, fineSilt, coarseSilt: silt - fineSilt, fineSand, coarseSand: sand - fineSand },
    soil: {
      area: level === 'advanced' ? areaM2 / 10_000 : areaM2,
      areaUnit: level === 'advanced' ? 'ha' : 'm2',
      depth: random.int(18, 30),
      depthUnit: 'cm',
      bulkDensity: range(random, profile.density) / 100,
      densityBasis: level === 'advanced' ? 'total' : 'fine',
      ...(fineMassPercent === undefined ? {} : { fineMassPercent }),
      moPercent,
    },
    cn: random.int(86, 149) / 10,
    moBand,
    chemistry: {
      phWater, phKcl,
      cec: charge(cecCents),
      exchangeMethod: 'Cobaltihexammine, terre fine',
      bases,
      minerals: mineralReadings(random, profile, bases),
    },
    humic: {
      k2: level === 'advanced' ? k2 / 1000 : k2 / 10,
      k2Unit: level === 'advanced' ? 'fraction' : '%',
      restitutions: [
        { label: 'Racines du précédent', massKg: random.int(18, 60), unit: 'kg/parcelle', basis: 'stable-humus' },
        { label: 'Couvert restitué', massKg: random.int(290, 1090), unit: 'kg/ha', basis: 'stable-humus' },
      ].slice(0, level === 'fundamentals' ? 1 : 2),
    },
  };
}

export function deriveSoilScenario(scenario) {
  const { soil, granulometry, chemistry, humic } = scenario;
  const fractions = groupGranulometry(granulometry);
  const texture = classifyTexture(fractions.clay, fractions.silt);
  const battance = battanceIndex({ ...granulometry, moPercent: soil.moPercent, phWater: chemistry.phWater });
  const stock = organicStock(soil);
  const balance = humicBalance({ ...stock, ...humic });
  const saturation = baseSaturation(chemistry.cec, chemistry.bases);
  const minerals = chemistry.minerals.map(({ measured, reference }) => assessMineral(measured, reference));
  return { fractions, texture, battance, stock, balance, saturation, minerals };
}
