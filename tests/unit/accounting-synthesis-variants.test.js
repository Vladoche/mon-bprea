import assert from 'node:assert/strict';
import { it } from 'vitest';
import { analyseBook, workshopMargins } from '../../assets/accounting-analytic.js';
import { annualStageReference, caseStage, checkCaseStage, stepsForCase } from '../../assets/accounting-case-evaluation.js';
import { families } from '../../assets/accounting-catalog.js';
import { annualDepreciationMinimum, decliningSchedule } from '../../assets/accounting-declining.js';
import { evaluateFields, exerciseFields } from '../../assets/accounting-evaluation.js';
import { generateExercise } from '../../assets/accounting-exercises.js';
import { baRegime, breakEven, constantLoanPayment, loanSchedule } from '../../assets/accounting-financial-methods.js';
import { buildPeriod } from '../../assets/accounting-period.js';
import { farmTypes, generateAnnualCase, projectScenario } from '../../assets/accounting-scenarios.js';
import { accountingStatements, sum } from '../../assets/accounting-synthesis.js';

const encode = field => field.answer === null ? 'NC' : ['money', 'ratio'].includes(field.kind) ? (field.answer / 100).toFixed(2) : String(field.answer);
const answerFor = stage => Object.fromEntries(exerciseFields(stage).map(field => [field.id, encode(field)]));

it('recalcule les plans du mandat, le prorata, la bascule et le minimum fiscal', () => {
  const plan = decliningSchedule({ gross: 1_200_000, years: 5, acquisition: '2026-01-01' });
  assert.deepEqual(plan.rows.map(row => [row.annual, row.net]), [
    [420_000, 780_000], [273_000, 507_000], [177_450, 329_550], [164_775, 164_775], [164_775, 0],
  ]);
  assert.equal(plan.switchYear, 2029);
  const september = decliningSchedule({ gross: 1_200_000, years: 5, acquisition: '2026-09-28' });
  const december = decliningSchedule({ gross: 1_200_000, years: 5, acquisition: '2026-12-27' });
  assert.deepEqual([september.months, september.rows.length, september.rows[0].annual], [4, 5, 140_000]);
  assert.deepEqual([december.months, december.rows.length, december.rows[0].annual], [1, 5, 35_000]);
  assert.equal(december.comparison.length, 6);
  const equal = decliningSchedule({ gross: 1_200_000, years: 9, acquisition: '2026-01-01' });
  assert.equal(equal.rows[5].remaining, 4);
  assert.equal(equal.rows[5].method, 'declining');
  assert.equal(equal.rows[6].method, 'linear');
  for (const [years, coefficient] of [[3, 125], [4, 125], [5, 175], [6, 175], [7, 225], [15, 225]]) {
    const result = decliningSchedule({ gross: 1_234_567, years, acquisition: '2026-04-04' });
    assert.equal(result.coefficient, coefficient);
    assert.equal(result.rows.at(-1).cumulative, 1_234_567);
  }
  assert.equal(decliningSchedule({ gross: 600_000, years: 6, acquisition: '2026-01-01' }).rows[0].annual, 175_000);
  for (const invalid of [{ gross: 0 }, { years: 2 }, { years: 16 }, { acquisition: '2026-02-31' }, { service: '2025-01-01' }]) {
    assert.throws(() => decliningSchedule({ gross: 1_234_567, years: 5, acquisition: '2026-01-01', ...invalid }), RangeError);
  }
  const modulation = decliningSchedule({ gross: 1_500_000, years: 5, acquisition: '2026-01-01' });
  assert.equal(modulation.rows[0].annual, 525_000);
  assert.equal(modulation.rows[1].annual, 341_250);
  const input = { linearCumulative: 600_000, alreadyPractised: 525_000, theoretical: 341_250 };
  for (const [chosen, compliant] of [[74_999, false], [75_000, true], [92_015, true], [341_251, false]]) {
    const result = annualDepreciationMinimum({ ...input, chosen });
    assert.equal(result.minimum, 75_000);
    assert.equal(result.compliant, compliant);
  }
  assert.equal(annualDepreciationMinimum({ ...input, alreadyPractised: 605_000, chosen: 0 }).minimum, 0);
});

it('calcule les marges indépendantes et refuse une ventilation incomplète ou incohérente', () => {
  const workshops = [{ id: 'fruits', surface: 1000 }, { id: 'salades', surface: 2000 }];
  const rows = [
    { source: 'v1', kind: 'activity', workshop: 'fruits', account: '701', amount: 600_000 },
    { source: 'a1', kind: 'operational', workshop: 'fruits', account: '601', amount: 200_000 },
    { source: 'v2', kind: 'activity', workshop: 'salades', account: '701', amount: 800_000 },
    { source: 'a2', kind: 'operational', workshop: 'salades', account: '601', amount: 300_000 },
    { source: 's1', kind: 'structure', category: 'machinery', account: '615', amount: 450_000 },
  ];
  const sums = { 701: 1_400_000, 601: 500_000, 615: 450_000 };
  const results = workshopMargins(workshops, rows, sums);
  assert.deepEqual(results.byWorkshop.map(item => [item.margin, item.perM2, item.perUnit]), [[400_000, 400, null], [500_000, 250, null]]);
  assert.equal(results.margin, 900_000);
  assert.equal(results.afterStructure, 450_000);
  assert.equal(workshopMargins(workshops, rows.slice(0, -1), sums), null);
  assert.equal(workshopMargins(workshops, [...rows, rows[0]], sums), null);
  assert.equal(workshopMargins(workshops, rows, { ...sums, 701: 1_400_001 }), null);
});

it('vérifie les échéances au centime, un seuil sans contribution et le millésime BA', () => {
  const loan = loanSchedule({ principal: 900_001, years: 3, rate: 400 });
  assert.deepEqual(loan.rows.map(row => [row.principal, row.interest, row.remaining]), [
    [300_000, 36_000, 600_001], [300_000, 24_000, 300_001], [300_001, 12_000, 0],
  ]);
  assert.equal(loan.interests, 72_000);
  const terms = { principal: 300_000, years: 3, rate: 1000 };
  assert.equal(constantLoanPayment(terms), 120_634);
  const constant = loanSchedule({ ...terms, payment: 120_634 });
  assert.deepEqual(constant.rows.map(row => [row.payment, row.principal, row.interest, row.remaining]), [
    [120_634, 90_634, 30_000, 209_366], [120_634, 99_697, 20_937, 109_669], [120_636, 109_669, 10_967, 0],
  ]);
  assert.equal(breakEven({ volume: 100, sales: 30_000, variable: 30_000, fixed: 4_000 }).breakEvenSales, null);
  const input = { year: 2026, soleTrader: true, noSpecialRule: true, noOption: true };
  assert.equal(baRegime({ ...input, receipts: [12_920_000, 12_920_000, 12_920_000] }).regime, 'micro');
  assert.equal(baRegime({ ...input, receipts: [12_920_001, 12_920_000, 12_920_000] }).regime, 'simplified');
  assert.equal(baRegime({ ...input, receipts: [42_100_000, 42_100_000, 42_100_001] }).regime, 'normal');
  assert.equal(baRegime({ ...input, receipts: [42_100_000], noOption: false }), null);
  assert.equal(baRegime({ ...input, year: 2029, receipts: [4, 3, 2] }), null);
});

function checkVariant(exercise, id) {
  const fields = exerciseFields(exercise);
  const amounts = Object.fromEntries(fields.map(field => [field.id, field.answer]));
  const { data } = exercise;
  assert.ok(fields.length);
  assert.equal(new Set(fields.map(field => field.id)).size, fields.length);
  for (const field of fields) {
    if (field.kind === 'choice') assert.ok(field.options.some(item => item.value === field.answer), field.id);
    else assert.ok(Number.isSafeInteger(field.answer) || field.kind === 'ratio' && field.answer === null, field.id);
  }
  if (/^A0[678]$/.test(id)) {
    const plan = data.plan ?? data;
    const ratio = (plan.years < 5 ? 1.25 : plan.years < 7 ? 1.75 : 2.25) / plan.years;
    const expected = Math.floor(plan.gross * ratio * (13 - Number(plan.acquisition.slice(5, 7))) / 12 + 0.50000001);
    assert.equal(plan.rows[0].annual, expected);
    let remaining = plan.gross;
    for (const row of plan.rows) {
      remaining -= row.annual;
      assert.equal(row.net, remaining);
      assert.ok(remaining >= 0);
    }
    assert.equal(remaining, 0);
    if (id === 'A08') assert.equal(data.test.compliant, data.chosen >= data.test.minimum && data.chosen <= plan.rows[data.index].annual);
  } else if (id === 'I05') {
    let remaining = data.input.principal;
    let interest = 0;
    for (const row of data.plan.rows) {
      remaining -= row.principal;
      interest += row.interest;
      assert.equal(row.remaining, remaining);
      assert.equal(row.payment, row.principal + row.interest);
    }
    assert.equal(remaining, 0);
    assert.equal(amounts['i-total'], interest);
    if (data.regular !== null) {
      const rate = data.rate / 10_000;
      assert.equal(data.regular, Math.round(data.input.principal * rate / (1 - (1 + rate) ** -data.years)));
      assert.ok(data.plan.rows.slice(0, -1).every(row => row.payment === data.regular));
    }
    assert.equal(data.depreciation.rows.at(-1).cumulative, data.input.price);
    assert.equal(amounts['i-credit-cost'], interest + data.fee + data.annualInsurance * data.plan.rows.length);
    assert.equal(data.result.cash + data.result.sale.total + data.input.principal, data.result.purchase.total);
    assert.ok(exercise.journals.every(entry => sum(entry.lines, line => line.debit - line.credit) === 0));
  } else if (id === 'T03') {
    const { values, vat } = data;
    const tax = sum(values.sales, sale => Math.floor(sale.net * sale.rate / 10_000 + 0.5));
    assert.equal(amounts['vat-balance'], tax - values.equipment - values.operations - values.carry - values.instalments);
    assert.equal(sum(vat.taxable, row => row.base), sum(values.sales, row => row.net));
  } else if (id === 'M03') {
    assert.equal(amounts['m-contribution'], data.sales - data.variable);
    assert.equal(amounts['m-cost'], Math.floor((data.variable + data.fixed) / data.volume + 0.5));
  } else if (data.margins) {
    const { rows, margin, afterStructure, structure, byWorkshop } = data.margins;
    const result = sum(rows.filter(row => row.kind === 'activity'), row => row.amount) - sum(rows.filter(row => row.kind === 'operational'), row => row.amount);
    assert.equal(margin, result);
    assert.equal(afterStructure, result - structure);
    for (const item of byWorkshop) assert.equal(item.margin, item.products - item.charges);
  } else if (id === 'BC03') {
    assert.equal(amounts['bc-active'], amounts['bc-passive']);
    assert.equal(amounts['bc-capital'], data.result.balance.equity - amounts['bc-result'] - amounts['bc-owner'] -
      sum(data.annex.filter(row => ['131', '139'].includes(row.account)), row => row.creditBalance - row.debitBalance));
  } else if (id === 'D01') {
    const [, , cash, debt, loans] = data.deltas;
    assert.equal(data.forecast.finance.cash, cash[2] + cash[3]);
    assert.equal(data.forecast.balance.debt, debt[2] + debt[3]);
    assert.equal(loans[3], 0);
  } else {
    const source = data.balance.rows;
    const byClass = type => sum(source.filter(row => row.account.startsWith(type)), row => row.debitBalance - row.creditBalance);
    assert.equal(data.balance.totals.debitBalance, data.balance.totals.creditBalance);
    for (const key of ['cr-result', 'bc-result', 'sig-net']) if (Object.hasOwn(amounts, key)) {
      assert.equal(amounts[key], -byClass('6') - byClass('7'));
    }
    if (id === 'FIN01') assert.equal(amounts['fin-workingCapital'], amounts['fin-stableResources'] - amounts['fin-stableUses']);
    if (id === 'FIN02' || id === 'FIN04') {
      assert.equal(amounts['fin-cash'], amounts['fin-workingCapital'] - amounts['fin-need']);
      assert.equal(amounts['fin-cash'], sum(source.filter(row => ['512', '53'].includes(row.account)), row => row.debitBalance - row.creditBalance));
    }
    if (id === 'FIN03' || id === 'FIN04') {
      assert.equal(amounts['dette-longDebt'] + amounts['dette-shortDebt'], amounts['dette-totalDebt']);
      assert.equal(amounts['dette-financialShortDebt'] + amounts['dette-financialLongDebt'] + amounts['dette-nonFinancialDebt'], amounts['dette-totalDebt']);
      assert.equal(amounts['dette-annualPayment'], sum(data.loan.payments, row => row.principal + row.interest));
    }
  }
}

for (const { id } of families.filter(item => item.version === 3)) {
  it.each([0, 1, 2])(`${id} niveau %i · mille variantes`, level => {
    let signature;
    for (let seed = 0; seed < 1000; seed++) {
      try {
        const exercise = generateExercise(id, seed, level, 3);
        checkVariant(exercise, id);
        if (seed % 250 === 0) {
          assert.deepEqual(exercise, generateExercise(id, seed, level, 3));
          assert.ok(evaluateFields(exercise, answerFor(exercise)).every(check => check.status === 'correct'));
          assert.notEqual(signature, JSON.stringify(exercise.data));
          signature = JSON.stringify(exercise.data);
        }
      } catch (issue) { throw new Error(`${id}/v3/${level}/${seed} · ${issue.message}`, { cause: issue }); }
    }
  }, 30_000);
}

it('qualifie 3 000 cas UC4-C par la chaîne comptable et les onze étapes', () => {
  const diversity = new Set();
  for (const level of [0, 1, 2]) {
    for (let seed = 0; seed < 1000; seed++) {
      const { id } = farmTypes[seed % farmTypes.length];
      try {
        const annual = generateAnnualCase(seed, level, id, 2);
        const book = annual.solution;
        const { income, balance, sig, finance } = accountingStatements(book.balance);
        const ledgerNet = account => book.ledger.find(row => row.account === account)?.balance ?? 0;
        const journalResult = -sum(book.journal.flatMap(entry => entry.lines).filter(line => /^[67]/.test(line.account)), line => line.debit - line.credit);
        assert.ok(book.journal.every(entry => sum(entry.lines, line => line.debit - line.credit) === 0));
        assert.deepEqual([income.result, balance.result, sig.net], Array(3).fill(journalResult));
        assert.equal(balance.depreciation, sum(book.assets, item => item.cumulative));
        assert.equal(ledgerNet('108'), 0);
        assert.equal(balance.active, balance.passive);
        assert.equal(finance.cash, ledgerNet('512') + ledgerNet('53'));
        assert.equal(finance.cash, finance.workingCapital - finance.operatingNeed - finance.otherNeed);
        assert.ok(analyseBook(book, annual.scenario.analytic));
        const planned = accountingStatements(buildPeriod(projectScenario(annual.scenario)).balance);
        assert.equal(planned.balance.difference, 0);
        assert.equal(planned.sig.ebe - sig.ebe, annual.scenario.project.extraQuantity * annual.scenario.analytic.workshops[0].price - annual.scenario.project.extraCost);
        assert.equal(stepsForCase(annual).length, 11);
        for (const index of stepsForCase(annual).keys()) {
          const stage = annualStageReference(annual, index);
          assert.ok(exerciseFields(stage).length || stage.journals.length);
        }
        diversity.add(`résultat ${Math.sign(income.result)} / TN ${Math.sign(finance.cash)}`);
        diversity.add(`BFR ${Math.sign(finance.need)}`);
        diversity.add(`FR ${Math.sign(finance.workingCapital)}`);
        if (seed % 333 === 0) assert.deepEqual(annual, generateAnnualCase(seed, level, id, 2));
      } catch (issue) { throw new Error(`UC4-C/v2/${level}/${id}/${seed} · ${issue.message}`, { cause: issue }); }
    }
  }
  for (const variant of ['résultat -1 / TN 1', 'résultat 1 / TN -1', 'BFR -1', 'BFR 1', 'FR -1', 'FR 1']) {
    assert.ok(diversity.has(variant), variant);
  }
}, 120_000);

it('distingue l’erreur de résultat de son report au bilan et bloque des indicateurs incohérents', () => {
  const annual = generateAnnualCase(783, 0, 'maraichage', 2);
  const draft = { basis: 'own', fields: {}, journals: {} };
  for (let index = 0; index <= 6; index++) {
    const step = caseStage(annual, draft, index);
    Object.assign(draft.fields, answerFor(step));
    for (const entry of step.journals) draft.journals[entry.id] = { date: entry.date, reference: entry.reference,
      rows: entry.lines.map(line => ({ account: line.account, label: line.label, debit: (line.debit / 100).toFixed(2), credit: (line.credit / 100).toFixed(2) })) };
  }
  const result = caseStage(annual, draft, 7);
  Object.assign(draft.fields, answerFor(result));
  draft.fields['cr-result'] = (Number(draft.fields['cr-result']) + 500).toFixed(2);
  assert.equal(checkCaseStage(result, draft, annual).fields.find(row => row.id === 'cr-result').status, 'wrong');
  const projected = caseStage(annual, draft, 8);
  Object.assign(draft.fields, answerFor(projected));
  const checks = checkCaseStage(projected, draft, annual);
  assert.equal(checks.fields.find(row => row.id === 'bc-result').status, 'propagated');
  assert.equal(draft.fields['bc-difference'], '-500.00');
  assert.match(caseStage(annual, draft, 9).blocked, /écart.*équilibre/);
});
