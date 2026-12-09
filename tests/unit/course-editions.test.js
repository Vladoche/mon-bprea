import { describe, expect, it } from 'vitest';
import { chapterPlan } from '../../assets/course-chapters.js';
import { findCourse, historicalLessons } from '../../assets/content.js';
import { learningOverview } from '../../assets/learning-overview.js';
import { getUnitExamStats } from '../../assets/exam-stats.js';
import { countCourseWords } from '../../scripts/course-word-count.mjs';
import { battanceIndex, groupGranulometry, organicStock, humicBalance, baseSaturation, assessMineral } from '../../assets/agronomy/calculations.js';
import { classifyTexture } from '../../assets/agronomy/texture.js';
import { openingBalance, invoiceJournal, invoiceAmounts, settlementLines, straightLine, firstPeriod } from '../../assets/accounting-model.js';
import { deriveLedger, deriveBalance, ledgerBalance, stockPostings } from '../../assets/accounting-period.js';
import { decliningSchedule, annualDepreciationMinimum } from '../../assets/accounting-declining.js';

import { vatReconciliation, breakEven, baRegime } from '../../assets/accounting-financial-methods.js';
import { incomeStatement, managementBalances, accountingStatements, financialStructure, indicators } from '../../assets/accounting-synthesis.js';

describe('Éditions des cours et des QCM', () => {
  it('attribue chaque ancienne leçon à un seul nouveau chapitre de la même UC', () => {
    const ids = chapterPlan.flatMap(chapter => chapter.replaces);
    expect(ids).toHaveLength(78);
    expect(new Set(ids)).toEqual(new Set(historicalLessons.map(lesson => lesson.id)));
    expect(chapterPlan.filter(chapter => chapter.unit === 'uc3')).toHaveLength(11);
    expect(chapterPlan.filter(chapter => chapter.unit === 'uc4')).toHaveLength(9);
    for (const chapter of chapterPlan) {
      expect(ids).not.toContain(chapter.id);
      for (const id of chapter.replaces) expect(findCourse(id).unit).toBe(chapter.unit);
    }
  });

  it('calcule la progression et les questions sur la bonne édition', () => {
    const legacy = findCourse('uc4-chaine-comptable');
    const active = findCourse('uc4-cours-fondements');
    const before = { score: 3, total: 3, completedAt: '2026-12-01T10:00:00.000Z' };
    const after = { score: 12, total: 18, completedAt: '2026-12-08T10:00:00.000Z' };
    const snapshot = { mode: 'visitor', view: { progress: { [legacy.id]: { done: true, score: 3, quizAttempts: [before] } } } };
    let overview = learningOverview(snapshot, undefined, [active], [legacy]);
    expect(overview.units.find(item => item.unit.id === 'uc4')).toMatchObject({ count: 1, done: 0 });
    expect(overview.archived[0]).toMatchObject({ lesson: legacy, done: true });
    expect(overview.resume).toBeNull();

    snapshot.view.progress[active.id] = { score: 12, quizAttempts: [after] };
    const stats = getUnitExamStats('uc4', [active], snapshot.view.progress);
    expect(stats).toMatchObject({ availableQuestions: 18, attemptCount: 1, correctAnswers: 12, answeredQuestions: 18 });
    expect(getUnitExamStats('uc4', [legacy], snapshot.view.progress)).toMatchObject({ attemptCount: 1, correctAnswers: 3, answeredQuestions: 3 });
    overview = learningOverview(snapshot, Date.parse('2026-12-09'), [active], [legacy]);
    expect(overview.resume?.lesson.id).toBe(active.id);
    expect(snapshot.view.progress[legacy.id].quizAttempts).toEqual([before]);
  });

  it('rapproche les calculs des cas physiques avec les moteurs UC3', () => {
    const grouped = groupGranulometry({ clay: 25, fineSilt: 12, coarseSilt: 18.1, fineSand: 17, coarseSand: 28.2 }, { normalizeRounding: true });
    expect(grouped.originalTotal).toBeCloseTo(100.3);
    expect(grouped.clay).toBeCloseTo(24.93, 2);
    expect(grouped.silt).toBeCloseTo(30.01, 2);
    expect(classifyTexture(grouped.clay, grouped.silt).label).toBe('Terres argilo-limono-sableuses');
    expect(classifyTexture(25, 30).label).toBe('Argiles limono-sableuses');
    expect((1_000 - 320) * 28 / 100).toBeCloseTo(190.4);

    const scenarios = [
      { clay: 14, fineSilt: 36, coarseSilt: 24, moPercent: 2, phWater: 6.5, expected: 2.12, label: 'high' },
      { clay: 20, fineSilt: 25, coarseSilt: 30, moPercent: 2.5, phWater: 7.8, expected: 1.17, label: 'non' },
      { clay: 12, fineSilt: 38, coarseSilt: 30, moPercent: 1.5, phWater: 6.7, expected: 2.94, label: 'high' },
      { clay: 22, fineSilt: 24, coarseSilt: 20, moPercent: 2.4, phWater: 7.4, expected: 1.03, label: 'non' },
    ];
    for (const data of scenarios) {
      const result = battanceIndex(data);
      expect(result.index).toBeCloseTo(data.expected, 2);
      expect(result.classification.id).toBe(data.label);
    }
  });

  it('rapproche les stocks, flux et charges du diagnostic de carottes avec les moteurs UC3', () => {
    const stock = organicStock({ area: 0.6, areaUnit: 'ha', depth: 25, depthUnit: 'cm',
      bulkDensity: 1.25, densityBasis: 'fine', moPercent: 2.2 });
    expect(stock.stockKg).toBeCloseTo(41_250, 8);
    const balance = humicBalance({ stockKg: stock.stockKg, areaM2: stock.areaM2, k2: 2, k2Unit: '%',
      restitutions: [{ massKg: 750, unit: 'kg/ha', basis: 'stable-humus' }],
      inputs: [{ massKg: 1_800, unit: 'kg/parcelle', basis: 'fresh', dryMatterPercent: 50, organicDryPercent: 60, k1: 30, k1Unit: '%' }],
    });
    expect(balance).toMatchObject({ formedKg: expect.closeTo(612, 8), lossKg: expect.closeTo(825, 8),
      balanceKg: expect.closeTo(-213, 8), balanceKgHa: expect.closeTo(-355, 8) });
    const load = value => ({ value, unit: 'cmol(+)/kg' });
    const { sum, percent } = baseSaturation(load(14), { Ca: load(8.3), Mg: load(1.6), K: load(0.7), Na: load(0.2) });
    expect(sum).toBeCloseTo(10.8);
    expect(percent).toBeCloseTo(77.14, 2);
    expect(assessMineral({ value: 100, unit: 'mg/kg', indicator: 'P₂O₅', method: 'Olsen' },
      { low: 90, high: 120, unit: 'mg/kg', indicator: 'P₂O₅', method: 'Olsen' })).toBe('within');
  });

  it('rapproche les totaux de l’ouverture, du journal et de l’investissement avec les moteurs UC4', () => {
    const opening = [
      { section: 'fixed', amount: 4_980_000 },
      { section: 'current', amount: 687_500 },
      { section: 'debt', amount: 2_437_500 },
    ];
    expect(openingBalance(opening)).toMatchObject({ assets: 5_667_500, liabilities: 5_667_500, equity: 3_230_000 });

    const lines = [
      invoiceJournal({ kind: 'sale', net: 50_000, rate: 550 }),
      invoiceJournal({ kind: 'purchase', net: 20_000, rate: 2_000 }),
      settlementLines('411', 40_000),
      settlementLines('401', 24_000),
    ];
    const ledger = deriveLedger(lines.map((item, index) => ({ id: index, lines: item })));
    expect(ledgerBalance(ledger, '411')).toBe(12_750);
    expect(ledgerBalance(ledger, '512')).toBe(16_000);
    expect(deriveBalance(ledger).totals).toEqual({ debit: 140_750, credit: 140_750, debitBalance: 52_750, creditBalance: 52_750 });

    const asset = invoiceJournal({ kind: 'asset', net: 2_460_000, rate: 2_000 });
    expect(asset.find(line => line.account === '404').credit).toBe(2_952_000);
    expect(asset.find(line => line.account === '44562').debit).toBe(492_000);
    expect(straightLine({ gross: 2_460_000, years: 5 }).rows[0].annual).toBe(492_000);
    expect(10_000 + 4_000 + 18_000 - 29_520 + 5_200 - (3_600 + 540)).toBe(3_540);
  });

  it('rapproche les proratas, la bascule et le minimum des cas UC4 avec les moteurs', () => {
    const days = firstPeriod('2026-09-23').days;
    expect(days).toBe(98);
    const linear = straightLine({ gross: 1_700_000, years: 5, days });
    expect(linear.rows.map(row => row.annual)).toEqual([92_556, 340_000, 340_000, 340_000, 340_000, 247_444]);

    const plan = decliningSchedule({ gross: 1_920_000, years: 6, acquisition: '2026-09-18', service: '2026-10-12' });
    expect(plan).toMatchObject({ months: 4, switchYear: 2029 });
    expect(plan.rows.map(row => row.annual)).toEqual([186_667, 505_555, 358_102, 289_892, 289_892, 289_892]);
    expect(plan.comparison[0]).toMatchObject({ days: 79, annual: 70_222 });
    expect(plan.rows.at(-1)).toMatchObject({ cumulative: 1_920_000, net: 0 });
    const equality = decliningSchedule({ gross: 2_560_000, years: 9, acquisition: '2026-01-01' });
    expect(equality.rows[5]).toMatchObject({ declining: 151_875, linearRemaining: 151_875, method: 'declining' });
    expect(equality.rows[6].method).toBe('linear');
    expect(annualDepreciationMinimum({ linearCumulative: 800_000, alreadyPractised: 700_000,
      theoretical: 455_000, chosen: 100_000 })).toMatchObject({ minimum: 100_000, cumulative: 800_000, compliant: true });
  });

  it('vérifie la liquidation de la TVA par taux et les opérations de clôture', () => {
    const amounts = (pairs) => pairs.map(([euros, rate]) => ({ net: euros * 100, rate }));
    const vat = vatReconciliation({
      sales: amounts([[9000, 550], [5600, 550], [2200, 2000]]),
      equipment: invoiceAmounts(250_000, 2000).vat,
      operations: invoiceAmounts(175_000, 2000).vat + invoiceAmounts(90_000, 550).vat,
      carry: 12_000, instalments: 18_000,
    });
    expect(vat).toMatchObject({ collected: 124_300, equipment: 50_000, operations: 39_950,
      balance: 4_350 });
    expect(124_300 - (39_950 + 50_000 + 12_000 + 18_000)).toBe(4_350);

    const posting = (debits, credits) => ({ lines: [
      ...debits.map(([account, amount]) => ({ account, debit: amount * 100, credit: 0 })),
      ...credits.map(([account, amount]) => ({ account, debit: 0, credit: amount * 100 })),
    ] });
    const journal = [
      posting([['215', 15_000], ['31111', 800], ['35513', 420], ['512', 4_000]],
        [['2815', 3_000], ['164', 6_500], ['401', 600], ['101', 10_120]]),
      posting([['60111', 2_500], ['44566', 500]], [['401', 3_000]]),
      posting([['411', 8_862]], [['701', 8_400], ['44571', 462]]),
      posting([['512', 6_200]], [['411', 6_200]]),
      posting([['401', 1_800]], [['512', 1_800]]),
      posting([['626', 900], ['616', 600]], [['512', 1_500]]),
      posting([['164', 1_000], ['6611', 260]], [['512', 1_260]]),
      posting([['108', 350]], [['512', 350]]),
    ];
    const numbered = entries => entries.map((entry, id) => ({ ...entry, id }));
    expect(deriveBalance(deriveLedger(numbered(journal))).totals)
      .toMatchObject({ debit: 4_319_200, credit: 4_319_200 });
    journal.push(
      ...stockPostings('2026-12-31', { id: 's1', kind: 'supplies', label: 'Approvisionnements', initial: 80_000, final: 110_000 }),
      ...stockPostings('2026-12-31', { id: 's2', kind: 'products', label: 'Produits', initial: 42_000, final: 57_000 }),
      posting([['68112', 3_000]], [['2815', 3_000]]),
      posting([['44571', 462], ['44567', 38]], [['44566', 500]]),
      posting([['101', 350]], [['108', 350]]),
    );
    const ledger = deriveLedger(numbered(journal));
    const closed = deriveBalance(ledger);
    expect(ledgerBalance(ledger, '512')).toBe(529_000);
    expect(closed.totals).toEqual({ debit: 4_993_200, credit: 4_993_200, debitBalance: 3_192_000, creditBalance: 3_192_000 });
    expect(accountingStatements(closed).balance).toMatchObject({ inventory: 167_000, result: 159_000, active: 1_866_000, passive: 1_866_000 });
  });

  it('recalcule le pont entre la production, les SIG, le résultat et la CAF', () => {
    const data = [
      ['701', -38_000], ['707', -4_500], ['7097', 200], ['607', 3_100], ['6037', 200],
      ['6097', -100], ['713', -900], ['73', -400], ['72', -700], ['60111', 8_900],
      ['6031', -400], ['626', 7_200], ['741', -1_200], ['63', 900], ['64', 10_800],
      ['68112', 3_700], ['781', -300], ['657', 900], ['757', -1_500], ['747', -600],
      ['7587', -250], ['6611', 800], ['76', -100], ['678', 450], ['778', -200],
    ];
    const income = incomeStatement(data.map(([account, amount]) => ({
      account, debitBalance: Math.max(amount, 0) * 100, creditBalance: Math.max(-amount, 0) * 100,
    })));
    expect(income.result).toBe(1_200_000);
    expect(managementBalances(income)).toMatchObject({
      sales: 4_230_000, commercialMargin: 110_000, production: 4_000_000, external: 1_570_000,
      valueAdded: 2_540_000, ebe: 1_490_000, operating: 1_295_000, current: 1_225_000,
      exceptional: -25_000, net: 1_200_000, caf: 1_420_000,
    });
  });

  it('vérifie le seuil, les deux calculs de TN, les ratios et la limite fiscale', () => {
    expect(breakEven({ volume: 1_200, sales: 3_600_000, variable: 2_160_000, fixed: 900_000 }))
      .toEqual({ contribution: 1_440_000, costPerUnit: 2_550, breakEvenSales: 2_250_000 });
    const balance = { difference: 0, gross: 12_000_000, fixed: 8_400_000, equity: 7_000_000,
      provisions: 200_000, financialDebt: 3_400_000, depreciation: 3_600_000, impairment: 0,
      inventory: 1_800_000, operatingAssets: 1_800_000, operatingDebts: 2_100_000,
      otherAssets: 250_000, otherDebts: 650_000, cashAssets: 1_300_000, cashDebts: 200_000,
      current: 5_150_000, debt: 6_350_000, passive: 13_550_000 };
    const finance = financialStructure(balance);
    expect(finance).toMatchObject({ workingCapital: 2_200_000, operatingNeed: 1_500_000,
      otherNeed: -400_000, need: 1_100_000, cash: 1_100_000, consistent: true });
    expect(indicators(balance, finance, { operating: 1_400_000, net: 1_050_000, ebe: 2_000_000, caf: 1_650_000 },
      { nearPrincipal: 800_000, annualPayment: 950_000 })).toMatchObject({
      autonomy: 4930, gearing: 4686, economicReturn: 1414, equityReturn: 1500, liquidity: 13733,
      paymentBurden: 4750, paymentCover: 17368, shortDebt: 3_750_000, longDebt: 2_600_000,
    });
    const fiscalCase = { year: 2027, soleTrader: true, noSpecialRule: true, noOption: true };
    expect(baRegime({ ...fiscalCase, receipts: [12_600_000, 13_060_000, 13_100_000] }))
      .toEqual({ average: 12_920_000, regime: 'micro' });
    expect(baRegime({ ...fiscalCase, receipts: [41_600_000, 42_100_000, 42_600_300] }))
      .toEqual({ average: 42_100_100, regime: 'normal' });
  });

  it('compte les cellules et les formules dans le cours, hors titres et navigation', () => {
    const html = '<h2>Un titre</h2><p>L’<em>humus</em> contient du carbone.</p><table><tr><th>Entrée</th><td>12,5 kg</td></tr></table><nav><p>Un lien hors contenu</p></nav>';
    expect(countCourseWords(html)).toBe(7);
  });
});
