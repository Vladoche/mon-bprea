import { describe, expect, it } from 'vitest';
import { families } from '../../assets/accounting-catalog.js';
import { generateExercise } from '../../assets/accounting-exercises.js';
import { evaluateFields, evaluateJournal, exerciseFields, expectedText } from '../../assets/accounting-evaluation.js';
import { firstPeriod, generalLedger, invoiceAmounts, invoiceJournal, money, openingBalance, parseAmount, roundRatio, straightLine } from '../../assets/accounting-model.js';

describe('références comptables résolues indépendamment', () => {
  it('lit les saisies françaises, distingue zéro et vide et rejette les formats ambigus', () => {
    for (const value of ['1200', '1200,00', '1 200,00', '1\u202f200,00', '1200.00']) {
      expect(parseAmount(value)).toEqual({ status: 'entered', value: 120000 });
    }
    expect(parseAmount(' ')).toEqual({ status: 'empty' });
    expect(parseAmount('0,00')).toEqual({ status: 'entered', value: 0 });
    expect(parseAmount('-12,35')).toEqual({ status: 'entered', value: -1235 });
    expect(money(123450).replace(/\s/g, ' ')).toBe('1 234,50 €');
    for (const value of ['1200,001', '1,200.00', '1 20', '1e5', Infinity, '1--2', '.', '1000000000']) {
      expect(parseAmount(value)).toEqual({ status: 'invalid' });
    }
    expect(roundRatio(5, 1, 2)).toBe(3);
    expect(() => roundRatio(1, 1, 0)).toThrow(RangeError);
    expect(() => roundRatio(Number.MAX_SAFE_INTEGER, 2, 1)).toThrow(RangeError);
  });
  it('sépare les sept classes et la chaîne documentaire', () => {
    const chain = generateExercise('F01', 33, 2).groups[0].fields;
    expect(Object.fromEntries(chain.map(field => [field.label, field.answer]))).toEqual({
      'Pièce justificative': '1', Journal: '2', 'Grand livre': '3', Balance: '4', 'Documents de synthèse': '5',
    });
    const exemplar = Array.from({ length: 12 }, (_, seed) => exerciseFields(generateExercise('F02', seed, 2))).flat();
    const expected = { 'Capital individuel': '1', 'Parcelle achetée': '2', 'Stock de cartons': '3', 'Créance client': '4',
      'Avoir en banque': '5', 'Entretien courant facturé': '6', 'Recette de travaux agricoles réalisés': '7' };
    for (const [label, chosen] of Object.entries(expected)) {
      const matching = exemplar.filter(field => field.label === label);
      expect(matching.length).toBeGreaterThan(0);
      expect(matching.every(field => field.answer === chosen)).toBe(true);
    }
  });
  it('reconstitue le bilan à 45 000 € et le capital à 23 000 €', () => {
    const items = [
      [18000, 'fixed'], [12000, 'fixed'], [8000, 'fixed'], [2000, 'current'], [1500, 'current'], [3500, 'current'],
      [20000, 'debt'], [2000, 'debt'],
    ].map(([amount, section]) => ({ amount: amount * 100, section }));
    expect(openingBalance(items)).toEqual({
      fixed: 3800000, current: 700000, assets: 4500000, debt: 2200000, equity: 2300000, liabilities: 4500000,
    });
    expect(openingBalance([])).toEqual({ fixed: 0, current: 0, assets: 0, debt: 0, equity: 0, liabilities: 0 });
  });
  it('diagnostique un bien mal classé et une dette omise dans un brouillon équilibré', () => {
    const exercise = generateExercise('B04', 12, 1);
    const answers = Object.fromEntries(exerciseFields(exercise).map(field => [field.id, field.answer]));
    expect(exercise.data.draft.find(line => line.label === 'laveuse de légumes')).toMatchObject({ section: 'current', amount: 1156182 });
    expect(exercise.data.omitted).toMatchObject({ label: 'Emprunt bancaire restant dû', amount: 286476 });
    // 11 561,82 + 12 145,89 = 23 707,71 immobilisés. 3 080,26 + 5 868,67 = 8 948,93 circulants.
    // Actif 32 656,64, dettes 4 673,36, capital 27 983,28.
    expect(answers).toMatchObject({ omitted: '2', 'section-0': 'fixed', fixed: 2370771, current: 894893,
      debt: 467336, equity: 2798328, assets: 3265664, liabilities: 3265664 });
  });
  it('calcule les cas pleine année, demi-année, et centimes non divisibles', () => {
    const chamber = straightLine({ gross: 540000, years: 6 });
    expect(chamber.full).toBe(90000);
    expect(chamber.rate).toBe(1667);
    expect(chamber.rows[1]).toMatchObject({ annual: 90000, cumulative: 180000, net: 360000 });
    expect(chamber.rows[5].net).toBe(0);
    const water = straightLine({ gross: 1200000, years: 10, days: 180 });
    expect(water.full).toBe(120000);
    expect(water.rows[0]).toMatchObject({ annual: 60000, net: 1140000 });
    expect(water.rows[10]).toMatchObject({ annual: 60000, cumulative: 1200000, net: 0 });
    const residual = straightLine({ gross: 1001, residual: 1, years: 3 });
    expect(residual.rows.map(row => row.annual)).toEqual([333, 334, 333]);
    expect(residual.rows.map(row => row.net)).toEqual([668, 334, 1]);
    expect(straightLine({ gross: 0, years: 1 }).rows[0].net).toBe(0);
    expect(straightLine({ gross: 600, residual: 50, years: 1, days: 1 }).rows.map(row => row.annual)).toEqual([2, 548]);
    expect(() => straightLine({ gross: 100, years: 0 })).toThrow(RangeError);
    expect(() => straightLine({ gross: 100, residual: 101, years: 1 })).toThrow(RangeError);
  });
  it.each([
    ['2029-01-01', 360], ['2029-07-01', 180], ['2029-09-10', 111],
    ['2028-02-28', 303], ['2028-02-29', 301], ['2029-02-28', 301],
    ['2029-05-31', 211], ['2029-12-30', 1], ['2029-12-31', 1],
  ])('décompte %s sur une année d’exercice', (date, days) => expect(firstPeriod(date).days).toBe(days));
  it('rejette les dates réelles invalides', () => {
    for (const date of ['2029-02-29', '2029-04-31', '2029-00-01', '2029-12-00', '2029-01-1']) {
      expect(() => firstPeriod(date)).toThrow(RangeError);
    }
  });
  it('additionne les dotations de deux biens à une même clôture', () => {
    const exercise = generateExercise('A05', 5, 0);
    expect(exercise.data.assets.map(({ gross, years, date }) => [gross, years, date])).toEqual([
      [3540000, 4, '2031-01-01'], [1260000, 3, '2031-01-01'],
    ]);
    // 35 400 ÷ 4 = 8 850 et 12 600 ÷ 3 = 4 200. Total 13 050 €.
    expect(exerciseFields(exercise).map(field => field.answer)).toEqual([885000, 420000, 1305000]);
  });
  it('enregistre un achat au comptant de 250 € HT et rejette un mauvais compte malgré l’équilibre', () => {
    const lines = invoiceJournal({ kind: 'purchase', net: 25000, rate: 2000, immediate: true });
    expect(invoiceAmounts(25000, 2000)).toEqual({ net: 25000, vat: 5000, total: 30000 });
    expect(invoiceAmounts(1, 0)).toEqual({ net: 1, vat: 0, total: 1 });
    expect(invoiceAmounts(5, 1000)).toEqual({ net: 5, vat: 1, total: 6 });
    expect(lines).toEqual([
      { account: '606', debit: 25000, credit: 0 }, { account: '44566', debit: 5000, credit: 0 }, { account: '512', debit: 0, credit: 30000 },
    ]);
    const entry = { date: '2029-05-01', reference: 'AC-171', lines };
    const answer = { date: entry.date, reference: 'ac-171', rows: [
      { account: '512', label: 'Virement', credit: '300' }, { account: '44566', label: 'TVA', debit: '50' },
      { account: '606', label: 'Fournitures', debit: '250' }, { account: '', label: '', debit: '', credit: '' },
    ] };
    expect(evaluateJournal(entry, answer).correct).toBe(true);
    answer.rows[1].account = '44562';
    expect(evaluateJournal(entry, answer)).toMatchObject({ correct: false, totals: { debit: 30000, credit: 30000 } });
    answer.rows[2] = { account: '606', label: 'Fournitures', credit: '250' };
    expect(evaluateJournal(entry, answer).rows[2].message).toContain('inversés');
    answer.rows[2].credit = '-250';
    expect(evaluateJournal(entry, answer).rows[2].cells.credit).toBe('invalid');
  });
  it('repère le compte de vente, le fournisseur d’immobilisation et le report par compte', () => {
    const sale = invoiceJournal({ kind: 'sale', net: 100000, rate: 550, immediate: false });
    const asset = invoiceJournal({ kind: 'asset', net: 200000, rate: 2000, immediate: false });
    expect(sale.map(line => [line.account, line.debit, line.credit])).toEqual([
      ['411', 105500, 0], ['701', 0, 100000], ['44571', 0, 5500],
    ]);
    expect(asset.map(line => [line.account, line.debit, line.credit])).toEqual([
      ['215', 200000, 0], ['44562', 40000, 0], ['404', 0, 240000],
    ]);
    const receipt = [{ account: '512', debit: 32000, credit: 0 }, { account: '411', debit: 0, credit: 32000 }];
    expect(generalLedger([{ lines: sale }, { lines: asset }, { lines: receipt }], '411')).toMatchObject({
      debit: 105500, credit: 32000, balance: 73500,
    });
  });
  it('distingue erreur de départ, propagation confirmée, réponse vide et format invalide', () => {
    const exercise = { groups: [{ fields: [
      { id: 'annuity', label: 'Annuité', kind: 'money', answer: 4000 },
      { id: 'cumulative', label: 'Cumul', kind: 'money', answer: 4000, propagation: { constant: 0, terms: [['annuity', 1]] } },
      { id: 'net', label: 'VNC', kind: 'money', answer: 12000, propagation: { constant: 16000, terms: [['cumulative', -1]] } },
    ] }] };
    const answers = { annuity: '38', cumulative: '38', net: '122' };
    expect(evaluateFields(exercise, answers).map(field => field.status)).toEqual(['wrong', 'propagated', 'propagated']);
    expect(evaluateFields(exercise, { annuity: 'n/a', net: '120' }).map(field => field.status)).toEqual(['invalid', 'empty', 'correct']);
  });
  it('borne et versionne les paramètres acceptés', () => {
    for (const args of [['F03', 0], ['F01', -1], ['F01', 2 ** 32], ['B01', 0, '1'], ['B01', 0, 3], ['J01', 0, 0, 2]]) {
      expect(() => generateExercise(...args)).toThrow(RangeError);
    }
  });
});

// Independent relationships over the parameters and expected UI fields.
function verifyBalance(exercise, answers, check) {
  const { items, totals, draft, omitted } = exercise.data;
  const sum = (list, predicate) => list.reduce((value, item) => value + (predicate(item) ? item.amount : 0), 0);
  const investments = sum(items, item => item.section === 'fixed');
  const liquid = sum(items, item => item.section === 'current');
  const liabilities = sum(items, item => item.section === 'debt');
  const total = sum(items, item => item.section !== 'debt');
  check(total === investments + liquid && total === totals.liabilities && total === totals.assets);
  check(totals.equity === total - liabilities && totals.equity > 0 && totals.debt === liabilities);
  check(exercise.tables[0].rows.every(([label, shown], index) => items[index].label === label && money(items[index].amount) === shown));
  const target = { assets: total, liabilities: total, equity: total - liabilities, fixed: investments, current: liquid, debt: liabilities };
  for (const [id, answer] of answers) {
    if (id.startsWith('section-')) check(answer === (items[Number(id.slice(8))]?.section ?? 'equity'));
    else if (id.startsWith('post-')) check(answer === items[Number(id.slice(5))].amount);
    else if (id === 'omitted') check(items[Number(answer) - 1].label === omitted.label && !draft.some(item => item.label === omitted.label));
    else check(answer === target[id]);
  }
  if (draft) check(draft.some(item => items.find(original => original.label === item.label).section !== item.section));
}

function verifyDepreciation(exercise, answers, check) {
  const { assets, point } = exercise.data;
  const firstAssets = [];
  for (const asset of assets) {
    const { gross, residual, years, plan, date } = asset;
    const [, month, day] = date.split('-').map(Number);
    const februaryEnd = new Date(Date.UTC(asset.year, 2, 0)).getUTCDate();
    const firstDays = (12 - month) * 30 + (day === 31 || (month === 2 && day === februaryEnd) ? 1 : 31 - day);
    const base = gross - residual;
    let sum = 0;
    check(plan.base === base && plan.full === Math.round(base / years) && plan.rate === Math.round(10000 / years));
    check(plan.rows.length === years + Number(firstDays < 360));
    plan.rows.forEach((row, index) => {
      const end = Math.min(years * 360, firstDays + index * 360);
      const cumulative = Math.round(base * end / (years * 360));
      check(row.cumulative === cumulative && row.annual >= 0 && row.annual === cumulative - sum && row.net === gross - cumulative);
      if (exercise.family.id === 'A04') {
        check(answers.get(`cum-${index}`) === cumulative && answers.get(`net-${index}`) === gross - cumulative &&
          answers.get(`annual-${index}`) === cumulative - sum);
      }
      sum += row.annual;
    });
    check(sum === base && plan.rows.at(-1).net === residual);
    firstAssets.push(Math.round(base * firstDays / (years * 360)));
  }
  const [asset] = assets;
  const { plan, residual, gross } = asset;
  if (exercise.family.id === 'A01') check(answers.get('amortizable') === '1' && answers.get('rate') === plan.rate && answers.get('annual') === plan.full);
  if (exercise.family.id === 'A02') {
    const cumul = Math.round((gross - residual) * point / asset.years);
    check(answers.get('cumulative') === cumul && answers.get('net') === gross - cumul);
  }
  if (exercise.family.id === 'A03') check(answers.get('days') === plan.rows[0].days && answers.get('annual') === firstAssets[0]);
  if (exercise.family.id === 'A05') {
    check(assets.every(item => item.year === asset.year));
    check(answers.get('total') === firstAssets.reduce((sum, amount) => sum + amount, 0));
    firstAssets.forEach((amount, i) => check(answers.get(`annual-${i}`) === amount && (!answers.has(`net-${i}`) || answers.get(`net-${i}`) === assets[i].gross - amount)));
  }
}

function verifyJournal(exercise, answers, check) {
  const { kind, rate, net, immediate, entries, ledger } = exercise.data;
  const buyAsset = kind === 'asset', sale = kind === 'sale';
  const vat = Math.round(net * rate / 10000);
  const total = net + vat;
  const counter = immediate ? '512' : sale ? '411' : buyAsset ? '404' : '401';
  const expected = sale ? { [counter]: total, 701: -net } : { [counter]: -total, [buyAsset ? '215' : '606']: net };
  if (vat) expected[sale ? '44571' : buyAsset ? '44562' : '44566'] = vat * (sale ? -1 : 1);
  check(entries[0].lines.length === Object.keys(expected).length);
  check(entries[0].lines.every(line => expected[line.account] === line.debit - line.credit));
  entries.forEach(({ lines }, index) => {
    check(lines.every(line => [line.debit, line.credit].every(amount => Number.isSafeInteger(amount) && amount >= 0) &&
      Number(Boolean(line.debit)) + Number(Boolean(line.credit)) === 1));
    check(lines.reduce((sum, line) => sum + line.debit - line.credit, 0) === 0);
    if (index) {
      check(lines.length === 2 && entries[index - 1].date < entries[index].date);
      check(lines.some(line => line.account === counter && (sale ? line.credit : line.debit) > 0));
      check(lines.some(line => line.account === '512' && (sale ? line.debit : line.credit) > 0));
    }
  });
  if (exercise.family.id === 'J03') check(answers.get('net') === net && answers.get('vat') === vat && answers.get('total') === total);
  if (ledger) {
    const movements = entries.map(entry => entry.lines.find(line => line.account === counter));
    const debit = movements.reduce((sum, line) => sum + line.debit, 0);
    const credit = movements.reduce((sum, line) => sum + line.credit, 0);
    check(ledger.account === counter && answers.get('debit-total') === debit && answers.get('credit-total') === credit && answers.get('balance') === debit - credit);
    movements.forEach((line, index) => check(answers.get(`debit-${index}`) === line.debit && answers.get(`credit-${index}`) === line.credit));
  }
}

describe('45 000 variantes de référence', () => {
  it.each(families.filter(family => family.chapter < 4 && !family.version).flatMap(({ id }) => [0, 1, 2].map(level => [id, level])))('%s niveau %i · 1 000 graines', (id, level) => {
    const distinct = new Set();
    const checkers = { B: verifyBalance, A: verifyDepreciation, J: verifyJournal };
    for (let seed = 0; seed < 1000; seed++) {
      const check = condition => {
        if (!condition) throw new Error(`${id} v1 · niveau ${level} · graine ${seed} · ${new Error().stack.split('\n')[2].trim()}`);
      };
      const exercise = generateExercise(id, seed, level);
      const same = generateExercise(id, seed, level);
      check(JSON.stringify(same) === JSON.stringify(exercise));
      distinct.add(JSON.stringify(exercise.data));
      const fields = exerciseFields(exercise);
      const answers = new Map(fields.map(field => [field.id, field.answer]));
      check(fields.length === answers.size && fields.length + (exercise.journals?.length ?? 0) > 0);
      check(fields.every(field => field.why && expectedText(field) && (field.kind === 'choice' ? typeof field.answer === 'string' : Number.isSafeInteger(field.answer))));
      checkers[id[0]]?.(exercise, answers, check);
      if (id === 'F01') check(new Set(exercise.groups[0].fields.map(field => field.answer)).size === 5);
      if (id === 'F02') check(exercise.data.selected.length === [4, 6, 9][level] && exercise.data.selected.every(([label, value], index) =>
        typeof label === 'string' && answers.get(`class-${index}`) === String(value)));
    }
    expect(distinct.size).toBeGreaterThan(id === 'F01' ? 330 : 850);
  });
});
import { createHash } from 'node:crypto';

it('reproduit les variantes UC4-A avant et après le lot B', () => {
  // Empreintes relevées sur main e799bd8, six graines pour chacun des trois niveaux.
  const baseline = {
    F01: '4bf095c262efd2c382cb874e200fb4ea5db75543c18c8e52031f7de3d52bd690',
    F02: '31bc81c0662d9f74ddb71d4226abb4a0eecdd9ca7a1957df0a80da1cb8d53f4e',
    B01: '503618aa5a3d20a8102435e68f6a0af9fdd884b586d0979faff465bdf94c9ebe',
    B02: '615ec1672471b8329ee0ee797c95dac919363cfb4a1187f45c24b818a9fe0a39',
    B03: '062e131585ffb5a9cf8572482cb7248142aab04ad2f43f013097942adddc0ffb',
    B04: '9e821988a0e134e99feaebae93b21e1a8fbdc95b9f3803df9a3f25323b5643b3',
    A01: '37f652370992ca87ee5d89d257d6e0da10a77fbd6037e126e7c5c179fd630505',
    A02: '4624c2839709a149f9d001b464adc0a322dc593d1f99e20e9c65dd2cd69def59',
    A03: '64a617532a116293dddffdaf1655705201adee108d7668108444daa02085e7e1',
    A04: 'edfa739c05c7d12dde65efb33f7d7f46e54a54602452376f918f20e9fbb09127',
    A05: '580e9e72646b33b1aa654734f274d8dc772fdbde5b681d584c3408672c0e69f1',
    J01: 'caa9c3646f6c9f5c89bf93660f7f5cb1ab010fab1d4451c3d8c0e3c8c6a15a19',
    J02: '15564ab0d82b7d92422e3fa6f19ba554cc2caa209844107aa0d82d0c9ee77b67',
    J03: '8c52bd17160d5dc1bf6301865d54ee556fe45c87d23784f05d2c7ed959372577',
    J04: '9e0b383e2f74a7d8e45f5a49533af5bdd51ac8355f40e0a43289f576a8425de8',
  };
  for (const [id, expected] of Object.entries(baseline)) {
    const hash = createHash('sha256');
    for (const seed of [0, 1, 7, 42, 1000, 4294967295]) {
      for (const level of [0, 1, 2]) hash.update(JSON.stringify(generateExercise(id, seed, level, 1)));
    }
    expect(hash.digest('hex'), id).toBe(expected);
  }
});
