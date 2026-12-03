import { accounts, roundRatio, validAmount } from './accounting-model.js';

export const sum = (items, value = item => item) => items.reduce((total, item) => total + value(item), 0);

export const incomeLabels = {
  A: 'Achats et variations de stocks', B: 'Services extérieurs', C: 'Impôts et taxes', D: 'Charges de personnel',
  E: 'Dotations de l’exercice', F: 'Autres charges de gestion courante', G: 'Total des charges d’exploitation',
  H: 'Charges financières', I: 'Charges exceptionnelles', J: 'Production totale et ventes de marchandises',
  K: 'Indemnités et subventions d’exploitation', L: 'Autres produits de gestion courante',
  M: 'Reprises d’exploitation', N: 'Cessions et quote-part des subventions d’investissement',
  O: 'Total des produits d’exploitation', P: 'Produits financiers', Q: 'Produits exceptionnels',
};

const starts = (code, ...prefixes) => prefixes.some(prefix => code.startsWith(prefix));
const amountOf = (lines, ...prefixes) => sum(lines.filter(line => starts(line.account, ...prefixes)), line => line.value);

export function incomeCategory(code) {
  if (starts(code, '60')) return 'A';
  if (starts(code, '61', '62')) return 'B';
  if (starts(code, '63')) return 'C';
  if (starts(code, '64')) return 'D';
  if (starts(code, '681')) return 'E';
  if (starts(code, '65')) return 'F';
  if (starts(code, '66', '686')) return 'H';
  if (starts(code, '67', '687')) return 'I';
  if (starts(code, '70', '71', '72', '73')) return 'J';
  if (starts(code, '741', '742', '748', '7587') || code === '74') return 'K';
  if (starts(code, '747', '757')) return 'N';
  if (starts(code, '75')) return 'L';
  if (starts(code, '781')) return 'M';
  if (starts(code, '76', '786')) return 'P';
  if (starts(code, '77', '787')) return 'Q';
  return null;
}

function sourceRows(rows) {
  const seen = new Set();
  return rows.map(({ account, label = accounts[account] ?? account, debitBalance, creditBalance, entries = [] }) => {
    if (!/^\d{2,8}$/.test(account) || seen.has(account) || !validAmount(debitBalance) || !validAmount(creditBalance) ||
        (debitBalance && creditBalance)) throw new RangeError(`Solde non exploitable pour le compte ${account}.`);
    seen.add(account);
    return { account, label, entries, signed: debitBalance - creditBalance };
  });
}

function incomeFromSources(rows) {
  const groups = Object.fromEntries(Object.keys(incomeLabels).map(key => [key, { main: 0, variation: 0, total: 0, lines: [] }]));
  const lines = [];
  for (const row of rows) {
    const { account, signed } = row;
    if (!signed || !starts(account, '6', '7')) continue;
    const category = incomeCategory(account);
    if (!category) throw new RangeError(`Compte de gestion hors du périmètre documenté · ${account}.`);
    const value = account.startsWith('7') ? -signed : signed;
    const line = { ...row, value, category };
    const bucket = groups[category];
    bucket.lines.push(line);
    bucket.total += value;
    if (starts(account, '603', '71')) bucket.variation += value;
    if (starts(account, '60', '70') && !starts(account, '603')) bucket.main += value;
    lines.push(line);
  }
  for (const [key, inputs] of [['G', 'ABCDEF'], ['O', 'JKLMN']]) {
    for (const input of inputs) {
      groups[key].total += groups[input].total;
      groups[key].main += groups[input].main;
      groups[key].variation += groups[input].variation;
      groups[key].lines.push(...groups[input].lines);
    }
  }
  const charges = groups.G.total + groups.H.total + groups.I.total;
  const products = groups.O.total + groups.P.total + groups.Q.total;
  return { groups, lines, charges, products, result: products - charges };
}

/** Une balance de gestion peut être partielle et n'a pas à s'équilibrer. */
export function incomeStatement(rows) {
  return incomeFromSources(sourceRows(rows));
}

const balanceCategory = (account, signed) => {
  if (starts(account, '10', '11', '13', '14')) return 'equity';
  if (starts(account, '12')) return 'result';
  if (starts(account, '15')) return 'stableProvision';
  if (starts(account, '16', '17')) return 'financialDebt';
  if (starts(account, '28', '29')) return 'fixedReduction';
  if (starts(account, '2')) return 'fixed';
  if (starts(account, '3')) return 'inventory';
  if (starts(account, '50', '51', '53', '58')) return signed >= 0 ? 'cashAsset' : 'cashDebt';
  if (starts(account, '404', '405', '462', '44562', '455')) return signed >= 0 ? 'otherAsset' : 'otherDebt';
  if (starts(account, '40', '41', '42', '43', '445', '447')) return signed >= 0 ? 'operatingAsset' : 'operatingDebt';
  if (starts(account, '44', '46', '48')) return signed >= 0 ? 'otherAsset' : 'otherDebt';
  return null;
};

function closingBalance(rows, income, netFixed = []) {
  const groups = { equity: [], result: [], stableProvision: [], financialDebt: [], fixedReduction: [], fixed: [],
    inventory: [], cashAsset: [], cashDebt: [], otherAsset: [], otherDebt: [], operatingAsset: [], operatingDebt: [] };
  for (const row of rows) {
    if (!row.signed || starts(row.account, '6', '7')) continue;
    const category = balanceCategory(row.account, row.signed);
    if (!category) throw new RangeError(`Compte de bilan hors du périmètre documenté · ${row.account}.`);
    groups[category].push(row);
  }
  const get = key => sum(groups[key], row => row.signed);
  if (groups.result.length && income.lines.length) throw new RangeError('Présente une balance avant résultat ou une balance avec le résultat viré.');
  const result = groups.result.length ? -get('result') : income.result;
  const knownGross = get('fixed');
  const depreciation = 0 - amountOf(groups.fixedReduction.map(row => ({ ...row, value: row.signed })), '28');
  const impairment = 0 - get('fixedReduction') - depreciation;
  const fixed = knownGross - depreciation - impairment + sum(netFixed, item => item.net);
  const inventory = get('inventory');
  const operatingAssets = get('operatingAsset');
  const otherAssets = get('otherAsset');
  const cashAssets = get('cashAsset');
  const current = inventory + operatingAssets + otherAssets + cashAssets;
  const capital = 0 - amountOf(groups.equity.map(row => ({ ...row, value: row.signed })), '101');
  const owner = 0 - sum(groups.equity.filter(row => row.account === '108'), row => row.signed);
  const investmentGrants = 0 - sum(groups.equity.filter(row => row.account.startsWith('13')), row => row.signed);
  const equity = -get('equity') + result;
  const provisions = 0 - get('stableProvision');
  const financialDebt = 0 - get('financialDebt');
  const operatingDebts = 0 - get('operatingDebt');
  const otherDebts = 0 - get('otherDebt');
  const cashDebts = 0 - get('cashDebt');
  const debt = financialDebt + operatingDebts + otherDebts + cashDebts;
  const active = fixed + current;
  const passive = equity + provisions + debt;
  return { groups, netFixed, gross: netFixed.length ? null : knownGross, depreciation: netFixed.length ? null : depreciation,
    impairment, fixed, inventory, operatingAssets, otherAssets, cashAssets, current, capital, owner, investmentGrants, result, equity, provisions,
    financialDebt, operatingDebts, otherDebts, cashDebts, debt, active, passive, difference: active - passive };
}

export function managementBalances(income) {
  const { groups: g, lines } = income;
  const sales = amountOf(lines, '70');
  const tradeSales = amountOf(lines, '707', '7097');
  const merchandise = amountOf(lines, '607', '6037', '6097');
  const commercialMargin = tradeSales - merchandise;
  const production = sales - tradeSales + amountOf(lines, '71', '72', '73');
  const external = g.A.total - merchandise + g.B.total;
  const valueAdded = commercialMargin + production - external;
  const grants = amountOf(lines, '741', '742', '748') + sum(lines.filter(line => line.account === '74'), line => line.value);
  const ebe = valueAdded + grants - g.C.total - g.D.total;
  const operating = g.O.total - g.G.total;
  const current = operating + g.P.total - g.H.total;
  const exceptional = g.Q.total - g.I.total;
  const caf = income.result + amountOf(lines, '68', '657', '6671') - amountOf(lines, '78', '757', '7671', '747');
  return { sales, commercialMargin, production, external, valueAdded, grants, ebe, operating, current, exceptional, net: income.result, caf };
}

export function financialStructure(balance) {
  if (balance.difference || balance.gross === null) return null;
  const stableUses = balance.gross;
  const stableResources = balance.equity + balance.provisions + balance.financialDebt + balance.depreciation + balance.impairment;
  const workingCapital = stableResources - stableUses;
  const operatingNeed = balance.inventory + balance.operatingAssets - balance.operatingDebts;
  const otherNeed = balance.otherAssets - balance.otherDebts;
  const need = operatingNeed + otherNeed;
  const cash = balance.cashAssets - balance.cashDebts;
  return { stableUses, stableResources, workingCapital, operatingNeed, otherNeed, need, cash, consistent: workingCapital - need === cash };
}

/** Two decimal places in the displayed unit, rounded once from the signed quotient. */
export function perUnit(numerator, denominator, scale = 1) {
  if (!Number.isSafeInteger(numerator) || !Number.isSafeInteger(denominator) || denominator <= 0) return null;
  const magnitude = roundRatio(Math.abs(numerator), scale, denominator);
  return magnitude && numerator < 0 ? -magnitude : magnitude;
}

export function indicators(balance, finance, sig, { nearPrincipal = null, annualPayment = null } = {}) {
  if (!finance?.consistent) return null;
  const splitAvailable = validAmount(nearPrincipal) && nearPrincipal <= balance.financialDebt;
  const financialShortDebt = splitAvailable ? nearPrincipal + balance.cashDebts : null;
  const financialLongDebt = splitAvailable ? balance.financialDebt - nearPrincipal : null;
  const nonFinancialDebt = balance.operatingDebts + balance.otherDebts;
  const shortDebt = splitAvailable ? financialShortDebt + nonFinancialDebt : null;
  const longDebt = shortDebt === null ? null : balance.debt - shortDebt;
  return { shortDebt, longDebt, financialShortDebt, financialLongDebt, nonFinancialDebt, totalDebt: balance.debt, annualPayment,
    autonomy: perUnit(balance.equity, finance.stableResources, 10_000),
    gearing: perUnit(balance.debt, balance.passive, 10_000),
    economicReturn: perUnit(sig.operating, balance.fixed + finance.operatingNeed, 10_000),
    equityReturn: perUnit(sig.net, balance.equity, 10_000),
    liquidity: perUnit(balance.current, shortDebt, 10_000),
    paymentBurden: perUnit(annualPayment, sig.ebe, 10_000),
    paymentCover: perUnit(sig.caf, annualPayment, 10_000),
  };
}

export function accountingStatements(balance, resultOverride) {
  const sources = sourceRows(balance.rows);
  const income = incomeFromSources(sources);
  const statement = closingBalance(sources, resultOverride === undefined ? income : { ...income, result: resultOverride });
  return { income, balance: statement, sig: managementBalances(income), finance: financialStructure(statement) };
}

/** L'énoncé atteste que les annexes couvrent tous les postes qui manquent. */
export function balanceFromAnnexes(partial, { rows, netFixed = [], missingCapital = false }) {
  const sources = sourceRows([...partial, ...rows]);
  const codes = new Set(sources.map(row => row.account));
  for (const item of netFixed) {
    if (!starts(item.account, '2') || starts(item.account, '28', '29') || !validAmount(item.net) ||
        codes.has(item.account) || codes.has(`28${item.account.slice(1)}`) || codes.has(`29${item.account.slice(1)}`)) {
      throw new RangeError('Les immobilisations nettes des annexes se recoupent avec des soldes déjà fournis.');
    }
    codes.add(item.account);
  }
  const income = incomeFromSources(sources);
  let balance = closingBalance(sources, income, netFixed);
  if (missingCapital) {
    if (codes.has('101')) throw new RangeError('Le capital est déjà renseigné.');
    sources.push({ account: '101', label: accounts['101'], entries: [], signed: -balance.difference });
    balance = closingBalance(sources, income, netFixed);
  }
  return { income, balance, sig: managementBalances(income), finance: financialStructure(balance) };
}

export function nextOpening(balance) {
  if (balance.difference) throw new RangeError('Résous l’écart du bilan avant la reprise.');
  return { active: balance.active, passive: balance.passive, capital: balance.capital + balance.owner + balance.result,
    equity: balance.equity, result: 0 };
}
