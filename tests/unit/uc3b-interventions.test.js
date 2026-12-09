import assert from 'node:assert/strict';
import { test } from 'vitest';
import { IDBFactory } from 'fake-indexeddb';
import { AGRONOMY_FAMILIES, AGRONOMY_LEVELS, evaluateAgronomyStep, generateAgronomy } from '../../assets/agronomy/engine.js';
import { createAgronomyDraftStore, newAgronomyDraft } from '../../assets/agronomy/draft-store.js';
import { baseAmendment, cropDemand, irrigationDose, irrigationRuntime, nitrogenBalance, nutrientContribution,
  organicAmendment, pkBalance, productQuantity, waterBalance, waterReserve,
} from '../../assets/agronomy/intervention-calculations.js';

const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-6, actual + ' ≠ ' + expected);

test('VN, humus, NPK et concentration commerciale sur leurs bases indépendantes', () => {
  assert.deepEqual(baseAmendment(3000, 1000, 60), { needKgCaO: 300, productKg: 500, productTHa: 5 });
  assert.throws(() => baseAmendment(3000, 1000, 0), RangeError);
  const organic = organicAmendment(-115, 1000, 0.20, 'fresh', 0.25);
  assert.deepEqual(organic, { deficitKg: 115, moOnFresh: 0.2, yieldKg: 0.05, productKg: 2300, productTHa: 23 });
  assert.deepEqual(organicAmendment(-115, 1000, 0.5, 'dry', 0.25, 0.4), organic);
  assert.equal(organicAmendment(50, 1000, 0, 'fresh', 0.25).productKg, 0);
  assert.throws(() => organicAmendment(-115, 1000, 0, 'fresh', 0.25), RangeError);
  assert.throws(() => organicAmendment(-115, 1000, 0.2, 'dry', 0.25), RangeError);
  const nutrients = nutrientContribution(2300, { N: 7, P: 2.6, K: 7.2 }, { N: 0.25, P: 0.5, K: 0.75 });
  for (const [actual, expected] of [[nutrients.N.total, 16.1], [nutrients.P.total, 5.98], [nutrients.K.total, 16.56],
    [nutrients.N.available, 4.025], [nutrients.P.available, 2.99], [nutrients.K.available, 12.42]]) close(actual, expected);
  assert.deepEqual(pkBalance({ referenceDoseKgHa: 48, availableKgHa: 54 }), { remainingKgHa: 0, surplusKgHa: 6 });
  assert.deepEqual(pkBalance({ referenceDoseKgHa: 48, availableKgHa: 32 }), { remainingKgHa: 16, surplusKgHa: 0 });
  close(productQuantity(6, 0.2, 0.75), 40);
  assert.throws(() => productQuantity(6, 0.2, 0), RangeError);
});

test('bilan N additif, effets récents et anciens, immobilisation, manque et excédent', () => {
  const data = { uptake: 120, residualGoal: 20, initial: 28, soil: 45, residue: -5,
    oldOrganic: 7, intermediate: 10, grassland: 5, recent: 20, irrigation: 4 };
  assert.deepEqual(nitrogenBalance(data), { need: 140, supply: 114, doseKgHa: 26, surplusKgHa: 0 });
  close(nitrogenBalance(data).doseKgHa * 0.15, 3.9);
  assert.deepEqual(nitrogenBalance({ ...data, initial: 54 }), { need: 140, supply: 140, doseKgHa: 0, surplusKgHa: 0 });
  assert.deepEqual(nitrogenBalance({ ...data, recent: 52 }), { need: 140, supply: 146, doseKgHa: 0, surplusKgHa: 6 });
  assert.throws(() => nitrogenBalance({ ...data, oldOrganic: undefined }), RangeError);
  assert.throws(() => nitrogenBalance({ ...data, initial: null }), RangeError);
});

test('réserve, bilan journalier, drainage, déficit, efficience et durée', () => {
  const { ru, rfu } = waterReserve([{ mmPerCm: 1.5, fineVolume: 0.9, exploredCm: 30 }], 0.6);
  close(ru, 40.5);
  close(rfu, 24.3);
  assert.throws(() => waterReserve([{ mmPerCm: 1.5, fineVolume: 90, exploredCm: 30 }], 0.6), RangeError);
  close(cropDemand(4, 0.8), 3.2);
  const days = [0, 0, 4, 0, 0].map(rainfall => ({ rainfall, effectiveRain: rainfall, irrigationNet: 0, demand: 3.2 }));
  const bilan = waterBalance({ ru, rfu, initialStock: ru, days });
  close(bilan.deficit, 12);
  close(bilan.entries.reduce((sum, day) => sum + day.drainage, 0), 0);
  const result = irrigationDose(bilan.deficit, 0.75, 1000);
  close(result.volumeM3, 16);
  close(result.grossMm, 16);
  assert.throws(() => irrigationDose(5, 0, 1000), RangeError);
  assert.deepEqual(irrigationRuntime(8, 120, 240, 1.6), { rate: 384, mmPerHour: 3.2, volumeL: 960, hours: 2.5 });
  assert.throws(() => irrigationRuntime(8, 120, 0, 1.6), RangeError);
  const wetDry = waterBalance({ ru: 12, rfu: 7, initialStock: 8, days: [
    { rainfall: 14, effectiveRain: 9, irrigationNet: 0, demand: 5 },
    { rainfall: 0, effectiveRain: 0, irrigationNet: 0, demand: 8 },
  ] });
  assert.deepEqual(wetDry.entries[0], { startingStock: 8, stock: 7, deficit: 5, drainage: 5, actual: 5, unmet: 0, thresholdReached: false });
  assert.deepEqual(wetDry.entries[1], { startingStock: 7, stock: 0, deficit: 12, drainage: 0, actual: 7, unmet: 1, thresholdReached: true });
  assert.throws(() => waterBalance({ ru, rfu, initialStock: ru, days: [{ ...days[0], effectiveRain: 1 }] }), RangeError);
});

const newFamilies = AGRONOMY_FAMILIES.filter(({ id }) => /^(BAS|HUM|N\d|PK|HYD|IRR)/.test(id));

function answerKey(snapshot) {
  return Object.fromEntries(snapshot.steps.flatMap(step => step.fields)
    .map(field => [field.id, field.type === 'text' ? 'Observation et justification' : field.type === 'number' ? field.expected.toFixed(8) : String(field.expected)]));
}

for (const { id: level } of AGRONOMY_LEVELS) {
  test(level + ' : 1 000 nouveaux diagnostics, conservation des flux et correction', () => {
    for (let seed = 0; seed < 1000; seed++) {
      const exercise = generateAgronomy('DIA02', level, seed);
      assert.deepEqual(generateAgronomy('DIA02', level, String(seed)), exercise);
      assert.equal(exercise.version, 'uc3b-1');
      assert.equal(exercise.steps.length, 14);
      const answers = answerKey(exercise);
      const fields = exercise.steps.flatMap(step => step.fields);
      assert.equal(Object.keys(answers).length, fields.length);
      const { interventions, chemistry, soil } = exercise.scenario;
      const { plan } = exercise;
      const area = soil.areaUnit === 'ha' ? 10000 * soil.area : soil.area;
      close(plan.initial.ph, chemistry.phWater);
      close(plan.initial.area, area);
      const organic = interventions.organic;
      close(plan.organicElements.N.total, plan.organicKg * organic.composition.N / 1000);
      close(plan.organicElements.P.total, plan.organicKg * organic.composition.P / 1000);
      close(plan.organicElements.K.total, plan.organicKg * organic.composition.K / 1000);
      for (const [element, prefix] of [['N', 'n-recent'], ['P', 'p-available'], ['K', 'k-available']]) {
        close(Number(answers[prefix]), plan.organicElements[element].total * organic.availability[element] / (area / 10000));
      }
      const n = interventions.nitrogen;
      const nNeed = interventions.culture.uptakeKgT * interventions.culture.yieldTHa + n.residualGoal;
      const nSupply = n.initial + n.soil + n.residue + n.oldOrganic + n.intermediate + n.grassland + n.irrigation + Number(answers['n-recent']);
      close(plan.nitrogenKgHa, Math.max(0, nNeed - nSupply));
      close(plan.ru, interventions.water.horizons.reduce((sum, h) => sum + h.exploredCm * h.mmPerCm * h.fineVolume, 0));
      let stock = Number(answers['water-initial']);
      for (const [index, day] of interventions.water.days.entries()) {
        const demand = day.referenceMm * interventions.culture.coefficient;
        const beforeCrop = stock + day.effectiveRain + day.irrigationNet;
        const drainage = Math.max(0, beforeCrop - plan.ru);
        const consumed = Math.min(beforeCrop - drainage, demand);
        stock = beforeCrop - drainage - consumed;
        close(Number(answers['water-drain-' + (index + 1)]), drainage);
        close(Number(answers['water-stock-' + (index + 1)]), stock);
      }
      close(plan.netMm, plan.ru - stock);
      close(plan.grossM3 * 1000 * interventions.irrigation.efficiency, plan.netMm * area);
      for (const stage of exercise.steps) {
        assert.ok(evaluateAgronomyStep(exercise, stage.id, answers).every(item => ['correct', 'self-assess'].includes(item.status)));
      }
    }
  }, 30000);

  test(level + ' : 1 000 variantes par famille numérique et situations qualitatives distinctes', () => {
    for (const family of newFamilies) {
      const count = family.type === 'numerical' ? 1000 : 32;
      const distinct = new Set();
      for (let seed = 0; seed < count; seed++) {
        const exercise = generateAgronomy(family.id, level, seed);
        assert.equal(exercise.version, 'uc3b-1');
        const { id, fields } = exercise.steps[0];
        distinct.add(JSON.stringify([exercise.bulletin, fields.map(field => field.label)]));
        assert.ok(evaluateAgronomyStep(exercise, id, answerKey(exercise)).every(item => ['correct', 'self-assess'].includes(item.status)));
        if (seed % 50 === 0) assert.deepEqual(generateAgronomy(family.id, level, String(seed)), exercise);
      }
      assert.ok(distinct.size >= (family.type === 'numerical' ? 100 : 3), family.id);
    }
  }, 60000);
}

test('reconnaît un report de masse incorrecte mais cohérent entre bilan organique et azote', () => {
  const snapshot = generateAgronomy('DIA02', 'advanced', 42);
  const answers = answerKey(snapshot);
  const amendedMass = Number(answers['organic-product']) + 1000;
  answers['organic-product'] = String(amendedMass);
  const { availability, composition } = snapshot.scenario.interventions.organic;
  answers['n-recent'] = String(amendedMass * composition.N / 1000 * availability.N / (snapshot.plan.initial.area / 10000));
  const result = evaluateAgronomyStep(snapshot, 'azote', answers);
  assert.equal(result.find(item => item.id === 'n-recent').status, 'propagated');
  assert.equal(evaluateAgronomyStep(snapshot, 'azote', { ...answers, 'n-recent': '-2' }).find(item => item.id === 'n-recent').status, 'incorrect');
});

test('relit côte à côte une ancienne révision et un nouveau plan local dans leur seul espace', async () => {
  const options = { indexedDB: new IDBFactory() };
  const shared = createAgronomyDraftStore('visitor', options);
  const other = createAgronomyDraftStore('other', options);
  const historical = newAgronomyDraft(generateAgronomy('DIA02', 'fundamentals', 42, { historical: true }));
  const current = newAgronomyDraft(generateAgronomy('DIA02', 'fundamentals', 42));
  const old = await shared.save({ ...historical, step: 'texture' }, null);
  const active = await shared.save({ ...current, step: 'azote', answers: { 'n-need': '120' } }, null);
  await shared.close();
  const reopened = createAgronomyDraftStore('visitor', options);
  const { drafts } = await reopened.read();
  assert.deepEqual(drafts[old.id], old);
  assert.deepEqual(drafts[active.id], active);
  assert.deepEqual((await other.read()).drafts, {});
  await Promise.all([reopened.close(), other.close()]);
});
