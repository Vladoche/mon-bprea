import assert from 'node:assert/strict';
import { describe, expect, it } from 'vitest';
import { families } from '../../assets/accounting-catalog.js';
import { generateExercise } from '../../assets/accounting-exercises.js';
import { exerciseFields } from '../../assets/accounting-evaluation.js';
import { buildPeriod, stockVariation, validPosting } from '../../assets/accounting-period.js';
import { farmTypes, generateAnnualCase, periodIn } from '../../assets/accounting-scenarios.js';

const period = periodIn(2032);
const bank = { id: 'banque', label: 'Banque', account: '512', amount: 1_000_000, document: 'Relevé initial' };
const supply = (initial, final) => ({ id: 'engrais', kind: 'supplies', label: 'Lots d’engrais',
  initial: { quantity: initial, unitCost: 10_000 }, final: { quantity: final, unitCost: 10_000 } });
const sell = (net, rate = 550, immediate = true) => ({
  id: 'v-1', reference: 'V-1', date: period.start, kind: 'sale', label: 'Vente livrée', net, rate, immediate,
});
const buy = (net, rate = 2000, immediate = true) => ({
  id: 'a-1', reference: 'A-1', date: period.start, kind: 'purchase', label: 'Amendements', account: '60111', net, rate, immediate,
});
const material = (serviceDate = period.start) => ({
  id: 'i-1', reference: 'I-1', date: period.start, kind: 'asset', label: 'Trieuse', account: '215',
  net: 300_000, rate: 2000, immediate: true, serviceDate, years: 3, residual: 0,
});
const scenario = (operations = [], stocks = []) => ({ farm: farmTypes[0], period, hypotheses: ['Factures de biens livrés.'],
  opening: [bank], existingAssets: [], stocks, operations });
const signed = (book, account) => book.ledger.find(row => row.account === account)?.balance ?? 0;
const lines = entry => Object.fromEntries(entry.lines.map(line => [line.account, line.debit - line.credit]));
const total = (list, select) => list.reduce((sum, item) => sum + select(item), 0);

describe('Références indépendantes en centimes', () => {
  it('chaîne annuelle de référence avec 13 500 € de chaque côté de la balance', () => {
    // Les pièces sont ordonnées le 1er janvier. Les résultats ci-dessous sont
    // les montants de contrôle fournis, transcrits en centimes sans le moteur.
    const book = buildPeriod(scenario([
      buy(100_000), sell(200_000, 550, false),
      { id: 'b-1', reference: 'B-1', date: period.start, kind: 'settlement', of: 'v-1', label: 'Encaissement intégral', amount: 211_000 },
      material(),
    ], [supply(5, 3)]));
    expect(book.opening).toMatchObject({ equity: 1_050_000, assets: 1_050_000 });
    expect(book.tax).toEqual({ capital: 60_000, operating: 20_000, collected: 11_000, net: -69_000, carry: 69_000, payable: 0 });
    expect(book.assets[0]).toMatchObject({ gross: 300_000, annual: 100_000, cumulative: 100_000, net: 200_000 });
    expect(book.outstanding[0]).toMatchObject({ id: 'v-1', remaining: 0 });
    expect(Object.fromEntries(book.ledger.filter(row => row.balance).map(row => [row.account, row.balance]))).toEqual({
      101: -1_050_000, 512: 731_000, 31111: 30_000, 215: 300_000, 2815: -100_000, 44567: 69_000,
      60111: 100_000, 6031: 20_000, 68112: 100_000, 701: -200_000,
    });
    expect(book.balance.totals).toMatchObject({ debitBalance: 1_350_000, creditBalance: 1_350_000 });
    expect(lines(book.journal.find(entry => entry.kind === 'vat'))).toEqual({ 44571: 11_000, 44566: -20_000, 44562: -60_000, 44567: 69_000 });
  });

  it.each([
    [300_000, { 44571: 60_000, 44566: -20_000, 44551: -40_000 }, 40_000],
    [100_000, { 44571: 20_000, 44566: -20_000 }, 0],
  ])('TVA due ou exactement compensée pour une vente de %i centimes HT', (net, entries, payable) => {
    const book = buildPeriod(scenario([buy(100_000), sell(net, 2000)]));
    expect(lines(book.journal.at(-1))).toEqual(entries);
    expect(signed(book, '44551')).toBe(payable ? -payable : 0);
    expect(signed(book, '44571')).toBe(0);
    expect(signed(book, '44566')).toBe(0);
  });

  it.each([
    ['supplies', 2, 6, 60_000, -40_000, -40_000],
    ['products', 7, 4, 40_000, 30_000, -30_000],
    ['supplies', 0, 5, 50_000, -50_000, -50_000],
    ['supplies', 3, 0, 0, 30_000, 30_000],
    ['products', 0, 2, 20_000, -20_000, 20_000],
    ['products', 5, 5, 50_000, 0, 0],
  ])('stocks %s de %i à %i lots', (kind, initial, final, closing, signedChange, pedagogical) => {
    const book = buildPeriod(scenario([], [{ ...supply(initial, final), kind }]));
    const [stock, change] = kind === 'supplies' ? ['31111', '6031'] : ['35513', '71355'];
    expect(signed(book, stock)).toBe(closing);
    expect(signed(book, change)).toBe(signedChange);
    expect(stockVariation(kind, initial * 10_000, final * 10_000)).toBe(pedagogical);
    expect(book.journal.filter(entry => entry.kind.startsWith('stock-'))).toHaveLength(Number(initial > 0) + Number(final > 0));
  });

  it('distingue l’achat à crédit du paiement partiel et conserve la dette', () => {
    const invoice = buy(63_000, 2000, false);
    const purchase = buildPeriod(scenario([invoice]));
    expect(signed(purchase, '401')).toBe(-75_600);
    expect(signed(purchase, '512')).toBe(1_000_000);
    const transfer = { id: 'b-1', reference: 'B-1', date: '2032-05-10', kind: 'settlement', of: 'a-1', label: 'Virement', amount: 21_600 };
    const book = buildPeriod(scenario([invoice, transfer]));
    expect(signed(book, '401')).toBe(-54_000);
    expect(signed(book, '60111')).toBe(63_000);
    expect(lines(book.journal[2])).toEqual({ 401: 21_600, 512: -21_600 });
    expect(book.journal[2].origin.related).toBe('a-1');
    expect(() => buildPeriod(scenario([{ ...transfer, amount: 1 }]))).toThrow(/sans dette/);
    expect(() => buildPeriod(scenario([invoice, { ...transfer, amount: 75_601 }]))).toThrow(/sans dette/);
  });

  it('sépare le prêt, le principal et les intérêts puis compte un prorata et un terrain', () => {
    const book = buildPeriod(scenario([
      material('2032-07-01'),
      { id: 'pr', reference: 'PR', date: '2032-02-01', kind: 'loan', label: 'Prêt', amount: 250_000, of: 'i-1' },
      { id: 'terrain', reference: 'TER', date: '2032-05-21', kind: 'asset', label: 'Terrain nu',
        account: '211', net: 620_000, fees: 30_000, rate: 0, immediate: true },
      { id: 'e-1', reference: 'E-1', date: '2032-12-01', kind: 'instalment', of: 'pr', label: 'Échéance', principal: 75_000, interest: 14_500 },
    ]));
    expect(book.loans[0]).toMatchObject({ total: 250_000, remaining: 175_000, interest: 14_500 });
    expect(lines(book.journal.find(entry => entry.id === 'e-1'))).toEqual({ 164: 75_000, 6611: 14_500, 512: -89_500 });
    expect(book.assets[0]).toMatchObject({ days: 180, annual: 50_000, net: 250_000 });
    expect(book.assets[1]).toMatchObject({ annual: 0, gross: 650_000, net: 650_000 });
    expect(signed(book, '215')).toBe(300_000);
    expect(signed(book, '2815')).toBe(-50_000);
  });

  it('rejette une écriture déséquilibrée, un jour impossible et une pièce en double', () => {
    expect(validPosting([{ account: '512', debit: 1000, credit: 0 }, { account: '411', debit: 0, credit: 999 }])).toBe(false);
    expect(() => buildPeriod(scenario([{ ...buy(100_000), date: '2032-04-31' }]))).toThrow(/Date/);
    expect(() => buildPeriod(scenario([buy(100_000), buy(250_000)]))).toThrow(/double/);
  });

  it.each([
    ['contribution', { 101: -48_000, 108: 48_000 }, -1_048_000],
    ['withdrawal', { 101: 48_000, 108: -48_000 }, -952_000],
  ])('vire le solde du 108 au capital après %s', (kind, expected, capital) => {
    const book = buildPeriod(scenario([{ id: 'mvt-1', reference: 'MVT-1', date: period.start, kind, label: 'Virement privé', amount: 48_000 }]));
    expect(lines(book.journal.at(-1))).toEqual(expected);
    expect(signed(book, '101')).toBe(capital);
    expect(signed(book, '108')).toBe(0);
  });
});

function assertBook(input, book) {
  const postingIds = new Set();
  const accumulated = new Map();
  const movements = new Map();
  const sources = new Map();
  const codeBalances = account => accumulated.get(account) ?? [0, 0];
  for (const entry of book.journal) {
    assert.ok(entry.date >= book.period.start && entry.date <= book.period.end && !Number.isNaN(Date.parse(entry.date)));
    assert.ok(!postingIds.has(entry.id) && entry.reference && entry.label && entry.origin.piece === entry.id);
    postingIds.add(entry.id);
    assert.equal(total(entry.lines, line => line.debit), total(entry.lines, line => line.credit));
    for (const line of entry.lines) {
      assert.ok(book.plan[line.account]?.classification);
      assert.ok(Number.isSafeInteger(line.debit) && Number.isSafeInteger(line.credit));
      assert.ok(line.debit >= 0 && line.credit >= 0 && Boolean(line.debit) !== Boolean(line.credit));
      const previous = codeBalances(line.account);
      accumulated.set(line.account, [previous[0] + line.debit, previous[1] + line.credit]);
      const trace = movements.get(line.account) ?? [];
      trace.push([entry.id, entry.date, entry.reference, line.debit, line.credit, entry.phase]);
      movements.set(line.account, trace);
    }
    if (entry.phase === 'current') sources.set(entry.id, entry);
  }
  assert.equal(book.balance.rows.length, accumulated.size);
  assert.equal(book.ledger.length, accumulated.size);
  for (const row of book.ledger) {
    assert.deepEqual(row.lines.map(line => [line.entryId, line.date, line.reference, line.debit, line.credit, line.phase]), movements.get(row.account));
    const [debit, credit] = codeBalances(row.account);
    assert.deepEqual([row.debit, row.credit, row.balance], [debit, credit, debit - credit]);
  }
  for (const row of book.balance.rows) {
    const [debit, credit] = codeBalances(row.account);
    assert.deepEqual([row.debit, row.credit, row.debitBalance, row.creditBalance], [debit, credit, Math.max(0, debit - credit), Math.max(0, credit - debit)]);
    assert.deepEqual(row.entries, [...new Set(movements.get(row.account).map(trace => trace[0]))]);
  }
  assert.equal(book.balance.totals.debit, book.balance.totals.credit);
  assert.equal(book.balance.totals.debitBalance, book.balance.totals.creditBalance);
  for (const account of ['44562', '44566', '44571']) assert.equal(signed(book, account), 0);

  const due = new Map(input.opening.filter(item => ['401', '404', '411'].includes(item.account)).map(item => [item.id, [item.account, item.amount]]));
  const loans = new Map(input.opening.filter(item => item.account === '164').map(item => [item.id, [item.amount, 0]]));
  const taxes = { capital: 0, operating: 0, collected: 0 };
  let netOwnerFunding = 0;
  for (const operation of input.operations) {
    const entry = sources.get(operation.id);
    assert.equal(entry.date, operation.date);
    assert.equal(entry.reference, operation.reference);
    const actual = lines(entry);
    if (['sale', 'asset', 'purchase'].includes(operation.kind)) {
      const net = operation.net + (operation.fees ?? 0);
      const tax = Math.floor((net * operation.rate + 5000) / 10000);
      const gross = net + tax;
      const sale = operation.kind === 'sale';
      const capital = operation.kind === 'asset';
      const party = sale ? '411' : capital ? '404' : '401';
      const account = operation.immediate ? '512' : party;
      const activity = sale ? '701' : operation.account;
      const taxAccount = sale ? '44571' : capital ? '44562' : '44566';
      const sign = sale ? -1 : 1;
      assert.deepEqual(actual, { [activity]: sign * net, [account]: -sign * gross, ...(tax ? { [taxAccount]: sign * tax } : {}) });
      taxes[sale ? 'collected' : capital ? 'capital' : 'operating'] += tax;
      if (!operation.immediate) due.set(operation.id, [party, gross]);
    }
    if (operation.kind === 'settlement') {
      const rest = due.get(operation.of);
      assert.ok(rest && rest[1] >= operation.amount && operation.amount > 0);
      assert.equal(entry.origin.related, operation.of);
      const [account] = rest;
      const sign = account === '411' ? -1 : 1;
      assert.deepEqual(actual, { [account]: operation.amount * sign, 512: -operation.amount * sign });
      rest[1] -= operation.amount;
    }
    if (operation.kind === 'loan') {
      loans.set(operation.id, [operation.amount, 0]);
      assert.deepEqual(actual, { 512: operation.amount, 164: -operation.amount });
    }
    if (operation.kind === 'instalment') {
      const loan = loans.get(operation.of);
      assert.ok(loan && loan[0] >= operation.principal);
      loan[0] -= operation.principal;
      loan[1] += operation.interest;
      assert.deepEqual(actual, { 164: operation.principal, 6611: operation.interest, 512: -operation.principal - operation.interest });
    }
    if (operation.kind === 'contribution') {
      assert.deepEqual(actual, { 512: operation.amount, 108: -operation.amount });
      netOwnerFunding += operation.amount;
    }
    if (operation.kind === 'withdrawal') {
      assert.deepEqual(actual, { 108: operation.amount, 512: -operation.amount });
      netOwnerFunding -= operation.amount;
    }
  }
  assert.equal(signed(book, '108'), 0);
  assert.equal(signed(book, '101'), -book.opening.equity - netOwnerFunding);
  assert.equal(sources.size, input.operations.length);
  for (const invoice of book.outstanding) assert.deepEqual([invoice.account, invoice.remaining], due.get(invoice.id));
  for (const account of ['411', '401', '404']) {
    const remaining = total([...due.values()].filter(([code]) => code === account), ([, amount]) => amount);
    assert.equal(Math.abs(signed(book, account)), remaining);
  }
  for (const loan of book.loans) assert.deepEqual([loan.remaining, loan.interest], loans.get(loan.id));
  assert.equal(-signed(book, '164') || 0, total([...loans.values()], ([left]) => left));
  const taxNet = taxes.collected - taxes.operating - taxes.capital;
  assert.deepEqual(book.tax, { ...taxes, net: taxNet, payable: Math.max(0, taxNet), carry: Math.max(0, -taxNet) });
  assert.equal(signed(book, '44551'), Math.min(0, -taxNet) || 0);
  assert.equal(signed(book, '44567'), Math.max(0, -taxNet));
  for (const item of input.stocks) {
    const supplied = item.kind === 'supplies';
    const initial = item.initial.quantity * item.initial.unitCost;
    const final = item.final.quantity * item.final.unitCost;
    assert.equal(signed(book, supplied ? '31111' : '35513'), final);
    assert.equal(signed(book, supplied ? '6031' : '71355'), initial - final);
    assert.ok(book.journal.filter(entry => entry.origin.related === item.id && entry.kind.startsWith('stock-')).length === Number(initial > 0) + Number(final > 0));
  }
  const inventoryNet = total(book.inventory.filter(item => item.section !== 'debt'), item => item.account === '2815' ? -item.amount : item.amount);
  assert.equal(book.opening.equity, inventoryNet - total(book.inventory.filter(item => item.section === 'debt'), item => item.amount));
  for (const asset of book.assets) {
    assert.ok(asset.cumulative <= asset.base && asset.net === asset.gross - asset.cumulative);
    const journal = book.journal.find(entry => entry.kind === 'depreciation' && entry.origin.related === asset.id);
    if (asset.account === '211') { assert.equal(asset.annual, 0); assert.equal(journal, undefined); continue; }
    const [year, month, day] = asset.serviceDate.split('-').map(Number);
    const initialDays = (12 - month) * 30 + 31 - Math.min(day, 30);
    const priorYears = Number(book.period.start.slice(0, 4)) - year;
    const days = priorYears ? 360 : initialDays;
    const earlierDays = priorYears ? (priorYears - 1) * 360 + initialDays : 0;
    const depreciation = elapsed => Math.floor(Math.min(elapsed, asset.years * 360) * (asset.gross - asset.residual) / (asset.years * 360) + 0.5);
    assert.equal(asset.annual, depreciation(earlierDays + days) - depreciation(earlierDays));
    if (asset.annual) assert.deepEqual(lines(journal), { 68112: asset.annual, 2815: -asset.annual });
  }
  assert.equal(signed(book, '215'), total(book.assets.filter(asset => asset.account === '215'), asset => asset.gross));
  assert.equal(-signed(book, '2815') || 0, total(book.assets, asset => asset.cumulative));
}

describe('45 000 variantes UC4-B', () => {
  const parameters = families.filter(item => item.chapter >= 4 && !item.version).flatMap(({ id }) => [0, 1, 2].map(level => [id, level]));
  it.each(parameters)('%s niveau %i · 1 000 graines', (id, level) => {
    for (let seed = 0; seed < 1000; seed++) {
      try {
        const exercise = generateExercise(id, seed, level, 2);
        assertBook(exercise.data.scenario, exercise.data.book);
        const fields = exerciseFields(exercise);
        assert.equal(new Set(fields.map(field => field.id)).size, fields.length);
        assert.ok(fields.length || exercise.journals?.length);
        for (const entry of exercise.journals ?? []) assert.ok(exercise.data.book.journal.includes(entry));
        if (seed % 333 === 0) assert.deepEqual(exercise, generateExercise(id, seed, level, 2));
      } catch (issue) { throw new Error(`${id} / v2 / niveau ${level} / seed ${seed}`, { cause: issue }); }
    }
  }, 90_000);
});

describe('3 000 cas annuels', () => {
  it.each([0, 1, 2])('niveau %i · 1 000 graines', level => {
    for (let seed = 0; seed < 1000; seed++) {
      const farm = farmTypes[seed % farmTypes.length].id;
      try {
        const annual = generateAnnualCase(seed, level, farm);
        assertBook(annual.scenario, annual.solution);
        const operations = annual.scenario.operations;
        const stocks = annual.scenario.stocks;
        assert.ok(operations.length >= [4, 9, 13][level] && stocks.length === (level ? 2 : 1));
        assert.ok(operations.every((item, index) => !index || item.date >= operations[index - 1].date));
        if (seed % 333 === 0) assert.deepEqual(annual, generateAnnualCase(seed, level, farm, 1));
      } catch (issue) { throw new Error(`Cas annuel / v1 / ${farm} / niveau ${level} / seed ${seed}`, { cause: issue }); }
    }
  }, 60_000);
});
