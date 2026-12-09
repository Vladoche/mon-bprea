import assert from 'node:assert/strict';
import { describe, test } from 'vitest';
import {
  asFraction, assessMineral, baseSaturation, battanceIndex, CHARGE_UNIT, classifyBattance,
  groupGranulometry, humicBalance, organicInput, organicStock,
} from '../../assets/agronomy/calculations.js';
import {
  AGRONOMY_FAMILIES, AGRONOMY_GENERATOR_VERSION, AGRONOMY_LEVELS, evaluateAgronomyStep, generateAgronomy,
} from '../../assets/agronomy/engine.js';
import { QUALITATIVE_SITUATIONS } from '../../assets/agronomy/qualitative-exercises.js';
import { classifyTexture, TEXTURE_ZONES } from '../../assets/agronomy/texture.js';

const near = (a, b, tolerance = 1e-8) => assert.ok(Math.abs(a - b) <= tolerance, `${a} vs ${b}`);
const charge = (value, unit = CHARGE_UNIT) => ({ value, unit });
const examples = {
  battance: { clay: 20, fineSilt: 30, coarseSilt: 20, moPercent: 2, phWater: 6.5 },
  stock: { area: 1000, areaUnit: 'm2', depth: 25, depthUnit: 'cm', bulkDensity: 1.3, densityBasis: 'fine', moPercent: 3 },
  bases: { Ca: charge(6), Mg: charge(1.5, 'meq/100 g'), K: charge(0.6), Na: charge(0.3) },
};
const stable = (massKg, unit = 'kg/parcelle') => ({ massKg, unit, basis: 'stable-humus' });

describe('résultats de référence calculés indépendamment', () => {
  test('fixture A et les deux branches de l’indice de battance', () => {
    near(battanceIndex(examples.battance).index, 1.5);
    assert.equal(battanceIndex(examples.battance).classification.id, 'moderate');
    near(battanceIndex({ ...examples.battance, phWater: 7 }).index, 1.5);
    near(battanceIndex({ ...examples.battance, phWater: 8 }).index, 1.3);
    assert.equal(battanceIndex({ ...examples.battance, phWater: 8 }).classification.id, 'non');
    for (const [value, expected] of [[1.399, 'non'], [1.4, 'moderate'], [1.8, 'moderate'], [1.801, 'high']]) {
      assert.equal(classifyBattance(value).id, expected);
    }
    assert.throws(() => battanceIndex({ clay: 0, fineSilt: 30, coarseSilt: 20, moPercent: 0, phWater: 7 }), RangeError);
    assert.throws(() => battanceIndex({ ...examples.battance, fineSilt: 90 }), RangeError);
    assert.throws(() => battanceIndex({ ...examples.battance, moPercent: -1 }), RangeError);
    assert.throws(() => battanceIndex({ ...examples.battance, phWater: 16 }), RangeError);
  });

  test('fixture B : conversions géométriques, masse, stock et bilan signé', () => {
    const stock = organicStock(examples.stock);
    assert.deepEqual(stock, { areaM2: 1000, depthM: 0.25, volumeM3: 250, fineMassT: 325, totalMassT: null, stockKg: 9750, stockKgHa: 97_500 });
    const data = { stockKg: 9750, areaM2: 1000, k2: 2, k2Unit: '%' };
    assert.deepEqual(humicBalance({ ...data, restitutions: [stable(80)] }), {
      lossKg: 195, formedKg: 80, balanceKg: -115, deficitKg: 115,
      lossKgHa: 1950, formedKgHa: 800, balanceKgHa: -1150, deficitKgHa: 1150,
    });
    const ha = organicStock({ ...examples.stock, area: 0.1, areaUnit: 'ha', depth: 0.25, depthUnit: 'm' });
    assert.deepEqual(ha, stock);
    assert.equal(humicBalance({ ...data, k2: 0.02, k2Unit: 'fraction', restitutions: [stable(800, 'kg/ha')] }).balanceKg, -115);
    assert.equal(humicBalance({ ...data, restitutions: [stable(1950, 'kg/ha')] }).balanceKg, 0);
    assert.equal(humicBalance({ ...data, restitutions: [stable(1950, 'kg/ha'), stable(7)] }).balanceKg, 7);
    assert.throws(() => humicBalance({ ...data, restitutions: [stable(80, 't/ha')] }), RangeError);
    assert.throws(() => organicStock({ ...examples.stock, densityBasis: 'total' }), RangeError);
    assert.throws(() => organicStock({ ...examples.stock, area: -1 }), RangeError);
    assert.throws(() => organicStock({ ...examples.stock, fineMassPercent: 80 }), RangeError);
    const coarse = organicStock({ ...examples.stock, densityBasis: 'total', fineMassPercent: 80 });
    assert.equal(coarse.totalMassT, 325);
    assert.equal(coarse.fineMassT, 260);
    assert.equal(coarse.stockKg, 7800);
  });

  test('K1 s’applique une fois et à la matière organique sèche', () => {
    assert.equal(asFraction(25, '%'), 0.25);
    assert.equal(asFraction(0.25, 'fraction'), 0.25);
    assert.throws(() => asFraction(2, 'fraction'), RangeError);
    assert.throws(() => asFraction(-1, '%'), RangeError);
    assert.throws(() => asFraction(20, 'kg'), RangeError);
    assert.equal(organicInput({ massKg: 80, basis: 'stable-humus', k1: 50, k1Unit: '%' }), 80);
    assert.equal(organicInput({ massKg: 1000, basis: 'fresh', dryMatterPercent: 30, organicDryPercent: 80, k1: 0.5, k1Unit: 'fraction' }), 120);
    assert.equal(organicInput({ massKg: 300, basis: 'dry', organicDryPercent: 80, k1: 50, k1Unit: '%' }), 120);
    assert.equal(organicInput({ massKg: 240, basis: 'dry-organic', k1: 50, k1Unit: '%' }), 120);
    assert.throws(() => organicInput({ massKg: 1000, basis: 'fresh', dryMatterPercent: 30, k1: 0.5, k1Unit: 'fraction' }), RangeError);
  });

  test('fixture C : charge, unités incompatibles et données manquantes', () => {
    const result = baseSaturation(charge(12), examples.bases);
    near(result.sum, 8.4);
    near(result.percent, 70);
    assert.equal(result.exceedsCapacity, false);
    assert.equal(baseSaturation(charge(6), examples.bases).exceedsCapacity, true);
    assert.equal(baseSaturation(charge(12), examples.bases, ['Ca', 'Mg']).sum, 7.5);
    assert.throws(() => baseSaturation(charge(0), examples.bases), RangeError);
    assert.throws(() => baseSaturation(undefined, examples.bases), RangeError);
    assert.throws(() => baseSaturation(charge(12), { ...examples.bases, Ca: charge(6, 'ppm') }), RangeError);
    assert.throws(() => baseSaturation(charge(12), { ...examples.bases, Na: undefined }), RangeError);
  });

  test('extraction de phosphore : méthode et base massique compatibles', () => {
    const p = { value: 55, indicator: 'P₂O₅', method: 'Olsen', unit: 'mg/kg' };
    const target = { indicator: 'P₂O₅', method: 'Olsen', unit: 'ppm', low: 55, high: 70 };
    assert.equal(assessMineral(p, target), 'within');
    assert.equal(assessMineral({ ...p, value: 54 }, target), 'below');
    assert.equal(assessMineral({ ...p, value: 71 }, target), 'above');
    assert.equal(assessMineral(p, { ...target, method: 'Dyer' }), 'incomparable');
    assert.equal(assessMineral(p, { ...target, method: 'Joret-Hébert' }), 'incomparable');
    assert.equal(assessMineral(p, { ...target, unit: 'kg/ha' }), 'incomparable');
    assert.equal(assessMineral(p, undefined), 'incomparable');
    assert.equal(assessMineral({ ...p, method: '' }, target), 'incomparable');
  });

  test('normalisation explicite, donnée incohérente et fraction grossière distincte', () => {
    const exact = { clay: 20, fineSilt: 30, coarseSilt: 20, fineSand: 15, coarseSand: 15, coarseFragments: 17 };
    assert.deepEqual(groupGranulometry(exact), { clay: 20, silt: 50, sand: 30, originalTotal: 100, normalized: false });
    const rounded = { ...exact, fineSand: 15.3 };
    const result = groupGranulometry(rounded, { normalizeRounding: true });
    near(result.originalTotal, 100.3);
    assert.equal(result.normalized, true);
    near(result.clay, 19.940179461615154);
    near(result.silt + result.sand + result.clay, 100);
    assert.throws(() => groupGranulometry(rounded), RangeError);
    assert.throws(() => groupGranulometry({ ...exact, fineSand: 15.6 }, { normalizeRounding: true }), RangeError);
    assert.throws(() => groupGranulometry({ ...exact, fineSand: -1 }), RangeError);
    assert.throws(() => classifyTexture(20, 90), RangeError);
    assert.throws(() => classifyTexture(-1, 50), RangeError);
  });
});

// Lecture indépendante des dix-huit plages sur Menu p. 2 / Récapitulatif p. 2.
const originalBands = [
  ['s', 'sl', 'ls', 'l'],
  ['sa', 'sla', 'lsa', 'la'],
  ['as', 'as', 'als', 'al'],
  ['as-argile', 'asl-argile', 'als-argile', 'al-argile'],
  ['a'],
  ['a-lourde'],
];

function originalClass(clay, silt) {
  const row = [5, 12.5, 25, 40, 60].filter(threshold => clay >= threshold).length;
  const col = [10, 30, 60].filter(threshold => silt >= threshold).length;
  return originalBands[row][row > 3 ? 0 : col];
}

test('géométrie du diagramme, 18 cellules, trois sommets et frontières de classe', () => {
  assert.equal(TEXTURE_ZONES.length, 18);
  const known = [
    [0, 0, 's'], [0, 100, 'l'], [100, 0, 'a-lourde'], [2, 10, 'sl'], [2, 30, 'ls'], [2, 60, 'l'],
    [5, 7, 'sa'], [5, 10, 'sla'], [9, 45, 'lsa'], [9, 63, 'la'],
    [12.4, 25, 'sla'], [12.5, 7, 'as'], [12.5, 10, 'as'], [12.5, 30, 'als'], [12.5, 60, 'al'],
    [25, 7, 'as-argile'], [25, 10, 'asl-argile'], [25, 30, 'als-argile'], [25, 60, 'al-argile'],
    [39.9, 60.1, 'al-argile'], [40, 60, 'a'], [59.99, 40, 'a'], [60, 40, 'a-lourde'],
  ];
  for (const [clay, silt, expected] of known) assert.equal(classifyTexture(clay, silt).id, expected);
  const doubleName = [classifyTexture(16, 8), classifyTexture(16, 20)];
  assert.equal(doubleName[0].label, doubleName[1].label);
  assert.notEqual(doubleName[0].zoneId, doubleName[1].zoneId);
  let area = 0;
  for (const zone of TEXTURE_ZONES) {
    for (const [clay, silt] of zone.points) assert.ok(clay >= 0 && silt >= 0 && clay + silt <= 100);
    area += Math.abs(zone.points.reduce((sum, [x, y], i) => {
      const [x2, y2] = zone.points[(i + 1) % zone.points.length];
      return sum + x * y2 - y * x2;
    }, 0)) / 2;
  }
  assert.equal(area, 5000);
});

function indexed(snapshot) {
  const rows = new Map(snapshot.bulletin.flatMap(group => group.rows).map(row => [row.label, row]));
  const fields = new Map(snapshot.steps.flatMap(step => step.fields).map(field => [field.id, field]));
  return {
    r: key => {
      assert.ok(rows.has(key), key);
      return rows.get(key).value;
    },
    unit: key => rows.get(key)?.unit,
    rowKeys: [...rows.keys()],
    v: key => {
      assert.ok(fields.has(key), key);
      return fields.get(key).expected;
    },
    has: key => fields.has(key),
  };
}

function checkAnswer(snapshot) {
  const fields = snapshot.steps.flatMap(item => item.fields);
  assert.equal(new Set(fields.map(item => item.id)).size, fields.length);
  const answers = Object.fromEntries(fields.map(item => [
    item.id,
    item.type === 'number' ? item.expected.toFixed(5).replace('.', ',') : item.expected ?? 'J’observerais le profil de référence.',
  ]));
  for (const step of snapshot.steps) {
    for (const result of evaluateAgronomyStep(snapshot, step.id, answers)) {
      const field = fields.find(item => item.id === result.id);
      assert.equal(result.status, field.type === 'text' ? 'self-assess' : 'correct', result.message);
    }
  }
}

function areaM2(data) {
  return data.r('Surface') * (data.unit('Surface') === 'ha' ? 10000 : 1);
}

const numericalChecks = {
  PHY02({ r, v, has }) {
    const silt = r('Limons fins') + r('Limons grossiers');
    const fineSand = has('fine-sand') ? 100 - silt - r('Argile') - r('Sables grossiers') : r('Sables fins');
    near(v('silt-total'), silt);
    near(v('sand-total'), r('Sables grossiers') + fineSand);
    near(v('sand-total') + v('silt-total') + r('Argile'), 100);
    if (has('fine-sand')) near(v('fine-sand'), fineSand);
  },
  PHY03({ r, v, has }) {
    const clay = r('Argile');
    const silt = has('silt-total') ? r('Limons fins') + r('Limons grossiers') : r('Limons totaux');
    if (has('silt-total')) near(v('silt-total'), silt);
    near(v('sand-total'), 100 - clay - silt);
    assert.equal(v('texture-class'), originalClass(clay, silt));
  },
  PHY06({ r, v, has }) {
    const base = (r('Limons fins') * 1.5 + r('Limons grossiers') * 0.75) / (r('Argile') + r('MO') * 10);
    const pH = r('pH eau');
    const index = pH > 7 ? base - (pH - 7) / 5 : base;
    near(v('battance-value'), index);
    assert.equal(v('battance-tendency'), index < 1.4 ? 'non' : index > 1.8 ? 'high' : 'moderate');
    if (has('second-battance')) {
      const secondPH = r('Comparaison mathématique : second pH eau fictif, autres valeurs identiques');
      near(v('second-battance'), secondPH > 7 ? base - (secondPH - 7) / 5 : base);
      assert.notEqual(pH > 7, secondPH > 7);
    }
  },
  BIO05(data) {
    const { r, v, has, rowKeys } = data;
    const volume = areaM2(data) * r('Épaisseur échantillonnée') / 100;
    const fineShare = rowKeys.includes('Part massique de terre fine dans le sol sec') ? r('Part massique de terre fine dans le sol sec') / 100 : 1;
    const mass = volume * r('Densité apparente') * fineShare;
    near(v('soil-volume'), volume);
    near(v('soil-mass'), mass);
    near(v('organic-stock'), mass * r('Matière organique sur terre fine') * 10);
    if (has('organic-ha')) near(v('organic-ha'), mass * r('Matière organique sur terre fine') * 100_000 / areaM2(data));
  },
  BIO06(data) {
    const { r, v, has, unit } = data;
    const k2 = r('Coefficient annuel K2 fourni') * (unit('Coefficient annuel K2 fourni') === '%' ? 0.01 : 1);
    near(v('humus-loss'), r('Stock de MO employé comme référence') * k2);
    let additional = 0;
    if (has('new-dry')) {
      const dry = r('Couvert restitué (matière brute)') * areaM2(data) / 10_000 * r('Part de matière sèche dans le brut') / 100;
      const organic = dry * r('Part de MO dans la matière sèche') / 100;
      near(v('new-dry'), dry);
      near(v('new-organic'), organic);
      additional = organic * r('K1 du couvert') / 100;
    } else if (has('stable-humus')) {
      additional = r('Couvert restitué (matière organique sèche)') * r('K1 du couvert');
    }
    if (has('stable-humus')) near(v('stable-humus'), additional);
    near(v('humus-return'), r('Restitution du précédent déjà exprimée en humus') + additional);
  },
  BIO07(data) {
    const { r, v, has, rowKeys, unit } = data;
    const coefficient = r('Coefficient annuel K2') / (unit('Coefficient annuel K2') === '%' ? 100 : 1);
    const loss = r('Stock humique de référence (MO du sol)') * coefficient;
    const cover = rowKeys.includes('Couvert (déjà en humus)') ? r('Couvert (déjà en humus)') * areaM2(data) / 10000 : 0;
    const total = r('Précédent (déjà en humus)') + cover;
    near(v('humus-loss'), loss);
    near(v('humus-return'), total);
    near(v('humus-balance'), total - loss);
    if (has('humus-ha')) near(v('humus-ha'), (total - loss) * 10000 / areaM2(data));
  },
  CHI03({ r, v }) {
    const bases = r('Ca échangeable') + r('Mg échangeable') + r('K échangeable') + r('Na échangeable');
    near(v('base-sum'), bases);
    near(v('saturation'), 100 * bases / r('CEC'));
  },
  CHI04({ r, v, has, rowKeys }) {
    const p = r(rowKeys.find(label => label.startsWith('P₂O₅ · ')));
    const bounds = r(rowKeys.find(label => label.startsWith('Repère P₂O₅ · '))).split(' à ').map(Number);
    const read = (value, [low, high]) => value < low ? 'below' : value <= high ? 'within' : 'above';
    assert.equal(v('mineral-p'), read(p, bounds));
    if (has('converted-k')) {
      const k = r(rowKeys.find(label => label.startsWith('K₂O · '))) * 1000;
      const kBounds = r(rowKeys.find(label => label.startsWith('Repère K₂O · '))).split(' à ').map(Number);
      near(v('converted-k'), k);
      assert.equal(v('mineral-k'), read(Math.round(k), kBounds));
    }
    if (has('phosphorus-trend')) assert.equal(v('phosphorus-trend'), 'incomparable');
  },
};

describe.each(AGRONOMY_LEVELS)('$label', ({ id: level }) => {
  const targets = AGRONOMY_FAMILIES.filter(item => item.type === 'numerical' && /^(PHY|BIO|CHI)/.test(item.id));
  test.each(targets)('$id : 1 000 variantes, cohérence et résultats du bulletin', ({ id }) => {
    const uniqueInputs = new Set();
    const balances = new Set();
    for (let seed = 0; seed < 1000; seed++) {
      const snapshot = generateAgronomy(id, level, seed);
      assert.deepEqual(generateAgronomy(id, level, String(seed)), snapshot);
      const data = indexed(snapshot);
      numericalChecks[id](data);
      checkAnswer(snapshot);
      uniqueInputs.add(JSON.stringify(snapshot.bulletin));
      if (id === 'BIO07') balances.add(Math.sign(data.v('humus-balance')));
    }
    assert.ok(uniqueInputs.size > 18);
    if (id === 'BIO07') assert.deepEqual([...balances].sort(), [-1, 0, 1]);
  });

  test('DIA02 : 1 000 bulletins complets, reproductibles et vérifiés à partir de leurs entrées', () => {
    const ids = ['lecture', 'texture', 'structure', 'biologie', 'humus', 'chimie', 'synthese'];
    const observed = new Set();
    for (let seed = 0; seed < 1000; seed++) {
      const snapshot = generateAgronomy('DIA02', level, seed, { historical: true });
      assert.deepEqual(generateAgronomy('DIA02', level, String(seed), { historical: true }), snapshot);
      assert.deepEqual(JSON.parse(JSON.stringify(snapshot)), snapshot);
      assert.deepEqual(snapshot.steps.map(step => step.id), ids);
      const { scenario, bulletin } = snapshot;
      const { soil, granulometry: fractions, chemistry, humic } = scenario;
      const { clay, fineSilt, coarseSilt, fineSand, coarseSand } = fractions;
      assert.equal(clay + fineSilt + coarseSilt + fineSand + coarseSand, 100);
      const data = indexed(snapshot);
      assert.equal(data.v('texture-class'), originalClass(clay, fineSilt + coarseSilt));
      assert.equal(data.v('silt-total'), fineSilt + coarseSilt);
      assert.equal(data.v('sand-total'), fineSand + coarseSand);
      const ib = (1.5 * fineSilt + 0.75 * coarseSilt) / (clay + 10 * soil.moPercent);
      near(data.v('battance-value'), ib - Math.max(0, chemistry.phWater - 7) / 5);
      assert.ok(chemistry.phWater > chemistry.phKcl);
      const surface = soil.areaUnit === 'ha' ? 10000 * soil.area : soil.area;
      const volume = surface * soil.depth / 100;
      const fineShare = soil.densityBasis === 'total' ? soil.fineMassPercent / 100 : 1;
      const mass = volume * soil.bulkDensity * fineShare;
      const stock = mass * soil.moPercent * 10;
      const loss = stock * humic.k2 / (humic.k2Unit === '%' ? 100 : 1);
      const returned = humic.restitutions.reduce((sum, item) => {
        assert.equal(item.basis, 'stable-humus');
        return sum + item.massKg * (item.unit === 'kg/ha' ? surface / 10000 : 1);
      }, 0);
      near(data.v('soil-volume'), volume);
      near(data.v('soil-mass'), mass);
      near(data.v('organic-stock'), stock);
      near(data.v('humus-loss'), loss);
      near(data.v('humus-balance'), returned - loss);
      if (data.has('humus-return')) near(data.v('humus-return'), returned);
      if (data.has('humus-per-ha')) near(data.v('humus-per-ha'), (returned - loss) * 10000 / surface);
      const bases = Object.values(chemistry.bases).reduce((sum, charge) => sum + charge.value, 0);
      near(data.v('base-sum'), bases);
      near(data.v('saturation'), 100 * bases / chemistry.cec.value);
      assert.ok(data.v('saturation') <= 100 + 1e-8);
      // Équivalents en oxydes recalculés d’après les masses molaires et la valence.
      const oxideGramsPerMole = [94.196, 40.304, 56.078];
      for (const [index, element] of ['K', 'Mg', 'Ca'].entries()) {
        const { measured } = chemistry.minerals[index + 1];
        near(measured.value, chemistry.bases[element].value * oxideGramsPerMole[index] * 5, 0.51);
      }
      assert.ok(!bulletin.some(group => group.rows.some(item => /indice de battance|taux de saturation|stock de matière organique/i.test(item.label))));
      assert.ok(snapshot.steps.at(-1).rubric.length >= 4);
      checkAnswer(snapshot);
      observed.add(scenario.location);
    }
    assert.equal(observed.size, 3);
  });

  test('situations qualitatives : chaque énoncé et chaque choix de la banque au niveau donné', () => {
    const kinds = Object.entries(QUALITATIVE_SITUATIONS);
    assert.equal(kinds.length, 11);
    for (const [id, levels] of kinds) {
      const source = levels[AGRONOMY_LEVELS.findIndex(item => item.id === level)];
      const covered = new Set();
      for (let seed = 0; seed < 64 && covered.size < source.length; seed++) {
        const snapshot = generateAgronomy(id, level, seed);
        const title = snapshot.bulletin[0].title;
        if (covered.has(title)) continue;
        covered.add(title);
        const example = source.find(item => item.title === title);
        assert.ok(example);
        const stage = snapshot.steps[0];
        const answer = stage.fields[0];
        for (const item of answer.choices) {
          const status = item.label === example.answers[0] ? 'correct' : 'incorrect';
          assert.equal(evaluateAgronomyStep(snapshot, stage.id, { [answer.id]: item.id })[0].status, status);
        }
        assert.equal(evaluateAgronomyStep(snapshot, stage.id)[0].status, 'missing');
        for (const writing of stage.fields.slice(1)) {
          assert.equal(evaluateAgronomyStep(snapshot, stage.id, { [writing.id]: 'Observation et contrôle comparatif.' })
            .find(item => item.id === writing.id).status, 'self-assess');
        }
        if (level !== 'fundamentals') assert.ok(stage.rubric.length >= 2);
      }
      assert.equal(covered.size, source.length);
    }
  });
});

test('la correction différencie méthode, unité, réponse reportée et autoévaluation après reprise', () => {
  const snapshot = JSON.parse(JSON.stringify(generateAgronomy('DIA02', 'advanced', 42, { historical: true })));
  const data = indexed(snapshot);
  const status = (step, id, replies) => evaluateAgronomyStep(snapshot, step, replies).find(item => item.id === id).status;
  const area = snapshot.scenario.soil.area;
  const result = data.v('humus-balance');
  const volume = data.v('soil-volume');
  assert.equal(status('humus', 'soil-volume', { 'soil-volume': String(volume * 100) }), 'conversion');
  assert.equal(status('humus', 'soil-volume', { 'soil-volume': String(volume + 5.432) }), 'incorrect');
  assert.equal(status('humus', 'soil-volume', { 'soil-volume': String(volume).replace('.', ',') }), 'correct');
  assert.equal(status('humus', 'humus-per-ha', { 'humus-balance': '-12', 'humus-per-ha': String(-12 / area) }), 'propagated');
  assert.equal(status('humus', 'humus-per-ha', { 'humus-balance': String(result), 'humus-per-ha': String(result / area) }), 'correct');
  assert.equal(status('synthese', 'diagnostic', { diagnostic: 'Évaluer les pores et les racines en plusieurs points.' }), 'self-assess');
  const fractions = generateAgronomy('PHY03', 'fundamentals', 42);
  assert.equal(evaluateAgronomyStep(fractions, 'practice', { 'sand-total': '-0,001' })[0].status, 'incorrect');
  const mass = data.v('soil-mass');
  const roundedMass = Number(mass.toFixed(2));
  assert.equal(status('humus', 'organic-stock', {
    'soil-mass': String(roundedMass), 'organic-stock': String(roundedMass * 10 * snapshot.scenario.soil.moPercent),
  }), 'correct');
  assert.equal(AGRONOMY_GENERATOR_VERSION, 'uc3a-1');
  assert.equal(generateAgronomy('PHY02', 'application', 0).seed, '0');
  assert.equal(generateAgronomy('PHY02', 'application', 0xffffffff).seed, '4294967295');
  for (const seed of [-1, 4294967296, '1.2', '', NaN]) assert.throws(() => generateAgronomy('PHY02', 'application', seed), RangeError);
});

test('une variante modifiée en mémoire ne modifie pas les futures variantes', () => {
  const snapshot = generateAgronomy('DIA02', 'advanced', 12, { historical: true });
  const reference = generateAgronomy('DIA02', 'advanced', 12, { historical: true });
  snapshot.scenario.observations[0] = 'Modifié';
  snapshot.steps[0].fields[0].choices[0].label = 'Modifié';
  assert.deepEqual(generateAgronomy('DIA02', 'advanced', 12, { historical: true }), reference);
});

test('la graine comptable existante est préservée par le module transversal', async () => {
  const { randomFor } = await import('../../assets/accounting-random.js');
  const values = randomFor('uc4-recorded-42');
  assert.deepEqual(Array.from({ length: 5 }, () => values.int(1, 100)), [42, 87, 59, 41, 22]);
});
