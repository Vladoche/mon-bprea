
import assert from 'node:assert/strict';
import { describe, expect, it } from 'vitest';
import { IDBFactory } from 'fake-indexeddb';
import { annualTime, countCriteria, criteria, diagnoseDurability, normalizeScore, yieldEstimate } from '../../assets/agronomy/farm-durability.js';
import { agronomyScope } from '../../assets/agronomy/draft-store.js';
import { buildFarmExercise, correctFarmStep } from '../../assets/agronomy/farm-exercises.js';
import { FARM_FAMILIES } from '../../assets/agronomy/farm-families.js';
import { farmCsv } from '../../assets/agronomy/farm-present.js';
import { compareFarmState, FARM_CASE } from '../../assets/agronomy/farm-scenario.js';
import { FARM_DB, farmStore, newFarmDraft } from '../../assets/agronomy/farm-store.js';

const independent = { scope: 'Exploitation entière, année 2026', scopeCompatible: true,
  measures: { product: 100000, ebe: 45000, payments: 13500, shortInterest: 1800, support: 9000, area: 3, labor: 2, capital: 180000 },
  answers: {} };
const result = (id, measures = {}) => diagnoseDurability({ ...independent, measures: { ...independent.measures, ...measures } })
  .indicators.find(item => item.id === id);

describe('Indicateurs UC3-C · fixtures indépendantes', () => {
  it('rapproche les cinq ratios, les barèmes et le ratio bancaire distinct', () => {
    const { indicators, banking } = diagnoseDurability(independent);
    expect(indicators.map(item => item.score)).toEqual([60, 60, 60, 60, 80, null, null, null, null]);
    expect(indicators.slice(0, 5).map(item => item.raw)).toEqual([45, 30, 20, 1.5, 90000]);
    expect(banking).toMatchObject({ raw: 34, score: null, points: null });
    expect(result('efficiency').favorable).toBe(true);
    expect(result('autonomy').favorable).toBe(true);
    expect(result('support').favorable).toBe(true);
  });

  it.each([
    ['efficiency', 'ebe', { product: 10000 }, [20, 30, 40, 50, 60], [[0, 1, 1], [1, 1, 2], [2, 2, 3], [3, 3, 4], [4, 4, 5]], 100],
    ['autonomy', 'payments', { ebe: 10000 }, [20, 30, 40, 50, 60], [[5, 4, 4], [4, 3, 3], [3, 2, 2], [2, 1, 1], [1, 1, 0]], 100],
    ['support', 'support', { ebe: 10000 }, [5, 15, 25, 35, 45], [[5, 4, 4], [4, 3, 3], [3, 2, 2], [2, 1, 1], [1, 1, 0]], 100],
    ['territory', 'area', { labor: 2 }, [1, 1.5, 2.5, 3.5, 4.5], [[5, 4, 4], [4, 3, 3], [3, 2, 2], [2, 1, 1], [1, 1, 0]], 2],
    ['transfer', 'capital', { labor: 2 }, [70000, 100000, 130000, 160000, 190000], [[5, 4, 4], [4, 3, 3], [3, 2, 2], [2, 1, 1], [1, 1, 0]], 2],
  ])('vérifie chaque côté et la valeur exacte aux bornes de %s', (id, key, base, edges, points, multiplier) => {
    for (const [index, threshold] of edges.entries()) {
      const expected = [-0.001, 0, 0.001].map(offset => result(id, { ...base, [key]: (threshold + offset) * multiplier }).points);
      expect(expected).toEqual(points[index]);
    }
  });

  it('traite l’EBE nul ou négatif, le produit nul, les primes nulles et les incompatibilités', () => {
    for (const ebe of [0, -10000]) {
      expect(result('efficiency', { ebe }).points).toBe(0);
      expect(result('autonomy', { ebe }).score).toBeNull();
      expect(result('support', { ebe }).score).toBeNull();
    }
    expect(result('efficiency', { product: 0 }).raw).toBeNull();
    expect(result('autonomy', { payments: 0 }).raw).toBe(0);
    expect(result('support', { support: 0 }).raw).toBe(0);
    expect(result('territory', { labor: 0 }).raw).toBeNull();
    for (const override of [{ scopeCompatible: false }, { scopeCompatible: null }, { scope: '' }]) {
      expect(diagnoseDurability({ ...independent, ...override }).indicators.slice(0, 5).map(item => item.score))
        .toEqual([null, null, null, null, null]);
    }
  });

  it('normalise seulement quand le maximum applicable et toutes les réponses nécessaires sont établis', () => {
    expect([normalizeScore(4, 5), normalizeScore(0, 5), normalizeScore(5, 5), normalizeScore(1, 0), normalizeScore(1)])
      .toEqual([80, 0, 100, null, null]);
    expect(countCriteria(criteria.aroundFarm, { mutualHelp: 'yes', farmServices: 'no', communityServices: 'na' }))
      .toMatchObject({ score: null, missing: 1, maximum: 3 });
    expect(countCriteria(criteria.aroundFarm, { mutualHelp: 'yes', farmServices: 'no', communityServices: 'na', transport: 'yes' }))
      .toMatchObject({ points: 2, maximum: 3, na: 1 });
    const allYes = Object.fromEntries(Object.values(criteria).flat().map(({ id }) => [id, 'yes']));
    const { indicators } = diagnoseDurability({ ...independent, answers: { ...allYes, training: 'no', trainees: 'no',
      farmServices: 'no', communityServices: 'no', transport: 'no' } });
    expect(indicators[5]).toMatchObject({ score: 50, onFarm: { points: 6, maximum: 8 }, aroundFarm: { points: 1, maximum: 4 } });
    expect(indicators[6]).toMatchObject({ score: 100, maximum: 9 });
    expect(indicators[7]).toMatchObject({ score: null, maximum: 4, points: 4 });
    expect(indicators[8]).toMatchObject({ score: null, maximum: null, points: null });
  });

  it('rapproche les effectifs, les rendements brut et vendable, et les charges annuelles', () => {
    expect(yieldEstimate({ area: 120, density: 4, establishment: .95, perPlant: 2.5, marketable: .9 }))
      .toEqual({ planted: 480, established: 456, gross: 1140, sold: 1026, grossPerSquareMeter: 9.5, soldPerSquareMeter: 8.55 });
    expect(annualTime([{ weeks: 26, hours: 50 }, { weeks: 26, hours: 20 }]))
      .toEqual({ total: 1820, average: 35, peak: 50 });
    expect(() => yieldEstimate({ area: 0, density: 4, establishment: .95, perPlant: 2.5, marketable: .9 })).toThrow();
    expect(() => annualTime([{ weeks: 51, hours: 40 }])).toThrow();
  });
});

describe('Variantes de fermoscopie', () => {
  it.each(['fundamentals', 'application', 'advanced'])('vérifie 1 000 fermoscopies et les familles numériques par niveau %s', level => {
    const profiles = new Set();
    const tasks = new Set();
    const objective = ['FER02', 'ECO01', 'ECO02', 'ECO03', 'ECO04', 'SOC01', 'SOC02', 'SOC03', 'SOC04', 'ORG01', 'ORG02'];
    for (let seed = 0; seed < 1000; seed++) {
      const full = buildFarmExercise(FARM_CASE, level, seed);
      const { farm, steps } = full;
      const { plan, data, years, expectedYield } = farm;
      profiles.add(farm.system.profile);
      assert.equal(steps.length, 11);
      assert.equal(plan.field + plan.shelter, Math.round(data.measures.area * 10000));
      assert.equal(plan.blocks.reduce((sum, block) => sum + block.area, 0), plan.field + plan.shelter);
      for (const block of plan.blocks) {
        const entries = plan.entries.filter(entry => entry.block === block.id);
        entries.forEach((entry, index) => {
          assert(entry.start <= entry.end && entry.end <= 52);
          if (entry.harvest) assert(entry.harvest >= entry.start && entry.harvest <= entry.end);
          if (index) assert(entry.start > entries[index - 1].end);
        });
      }
      assert.equal(data.measures.ebe, years.at(-1).product - years.at(-1).operatingBalance);
      assert.equal(data.measures.labor > 0, true);
      assert(expectedYield.sold <= expectedYield.gross);
      const original = JSON.stringify(data);
      const compared = compareFarmState(farm, 'equipment');
      assert.equal(compared.after.measures.payments, data.measures.payments + 5600);
      assert.equal(compared.after.measures.capital, data.measures.capital + 28000);
      assert.deepEqual({ ...compared.after.measures, payments: data.measures.payments, capital: data.measures.capital }, data.measures);
      assert.deepEqual(compareFarmState(farm, 'water').after, data);
      assert.equal(JSON.stringify(data), original);
      for (const id of objective) {
        const exercise = buildFarmExercise(id, level, seed);
        const stage = exercise.steps[0];
        const answers = Object.fromEntries(stage.fields.map(field => [field.id, String(field.expected ?? 'analyse')]));
        const corrected = correctFarmStep(exercise, stage.id, answers);
        assert(corrected.every(item => ['correct', 'self-assess'].includes(item.status)));
      }
      if (seed % 79 === 0) {
        assert.deepEqual(buildFarmExercise(FARM_CASE, level, seed), full);
        for (const family of FARM_FAMILIES) {
          const exercise = buildFarmExercise(family.id, level, seed);
          assert.deepEqual(exercise.farm, full.farm);
          tasks.add(family.id);
        }
      }
    }
    expect(profiles).toEqual(new Set(['dependent', 'surplus', 'fragile', 'constraint']));
    expect(tasks.size).toBe(20);
  }, 30000);

  it('protège les cellules CSV qui pourraient être interprétées comme des formules', () => {
    expect(farmCsv([['=HYPERLINK("https://test.invalid")', '\t=1', '-1', -1, '<img onerror=alert(1)>']]))
      .toBe('\uFEFF"\'=HYPERLINK(""https://test.invalid"")";"\'\t=1";"\'-1";"-1";"<img onerror=alert(1)>"\r\n');
  });
});

it('conserve les instantanés et les corrections dans une portée isolée et refuse les conflits', async () => {
  const indexedDB = new IDBFactory();
  const host = { origin: 'https://exemple.invalid', path: '/mon-bprea/' };
  const config = { client: {}, environment: 'development', url: 'https://project.invalid' };
  const visitor = agronomyScope({ status: 'anonymous' }, config, host);
  const keys = [1, 2].map(n => agronomyScope({ status: 'authenticated',
    user: { id: '00000000-0000-4000-8000-00000000000' + n } }, config, host));
  const options = { indexedDB };
  const [owner, other, publicStore, tab] = [keys[0], keys[1], visitor, keys[0]].map(key => farmStore(key, options));
  expect((await owner.read()).drafts).toEqual({});
  expect(await indexedDB.databases()).toEqual([]);
  const draft = newFarmDraft('training', buildFarmExercise(FARM_CASE, 'advanced', 94));
  draft.answers['lecture-argument'] = 'Observation datée';
  draft.corrections.lecture = correctFarmStep(draft.snapshot, 'lecture', draft.answers);
  const saved = await owner.save(draft, null);
  const abandoned = await tab.save({ ...saved, status: 'abandoned' }, 1);
  expect((await owner.read()).drafts[draft.id]).toEqual(abandoned);
  expect(abandoned.revision).toBe(2);
  await expect(owner.save(saved, 1)).rejects.toMatchObject({ code: 'conflict' });
  await expect(owner.save(newFarmDraft('free'), null, () => false)).rejects.toThrow('Le compte a changé');
  await owner.saveChecklist({ entreprise: true }, null);
  await expect(tab.clearChecklist(null)).rejects.toMatchObject({ code: 'conflict' });
  expect((await tab.read()).checklist.items).toEqual({ entreprise: true });
  for (const store of [other, publicStore]) expect(await store.read()).toMatchObject({ drafts: {}, checklist: null });
  const free = newFarmDraft('free');
  free.data.notes = '<img src=x onerror=alert(1)>';
  const copy = await owner.save(free, null);
  expect((await owner.read()).drafts[copy.id].data.notes).toBe(free.data.notes);
  await tab.remove(draft.id, 2);
  await expect(owner.save(abandoned, 2)).rejects.toMatchObject({ code: 'conflict' });
  await owner.clearChecklist(1);
  const request = indexedDB.open(FARM_DB);
  const db = await new Promise(resolve => { request.onsuccess = () => resolve(request.result); });
  await new Promise(resolve => {
    const transaction = db.transaction('accounts', 'readwrite');
    transaction.objectStore('accounts').put({ version: 99 }, keys[0]);
    transaction.oncomplete = resolve;
  });
  await expect(owner.read()).rejects.toMatchObject({ code: 'format' });
  await expect(owner.save(free, null)).rejects.toMatchObject({ code: 'format' });
  const raw = db.transaction('accounts').objectStore('accounts').get(keys[0]);
  expect(await new Promise(resolve => { raw.onsuccess = () => resolve(raw.result); })).toEqual({ version: 99 });
  db.close();
  await Promise.all([owner, other, publicStore, tab].map(store => store.close()));
});
