const euro = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' });
const sum = amounts => amounts.reduce((total, amount) => total + amount, 0);
const validAmount = amount => Number.isSafeInteger(amount) && amount >= 0;

export const money = cents => euro.format(cents / 100);

// Read decimal digits directly as cents, including conventional French grouping.
export function parseAmount(input) {
  const text = String(input ?? '').trim().replace(/[\u00a0\u202f]/g, ' ');
  if (!text) return { status: 'empty' };
  const parts = /^(-?)(\d+|\d{1,3}(?: \d{3})+)(?:[,.](\d{1,2}))?$/.exec(text);
  if (!parts) return { status: 'invalid' };
  const value = Number(parts[2].replaceAll(' ', '')) * 100 + Number((parts[3] ?? '').padEnd(2, '0'));
  if (!Number.isSafeInteger(value) || value > 99_999_999_999) return { status: 'invalid' };
  return { status: 'entered', value: parts[1] && value ? -value : value };
}

// Exact multiplication and half-up rounding for nonnegative rational quantities.
export function roundRatio(amount, numerator, denominator) {
  if (![amount, numerator, denominator].every(validAmount) || !denominator) throw new RangeError('Rapport invalide');
  const product = BigInt(amount) * BigInt(numerator);
  const divisor = BigInt(denominator);
  const rounded = Number((product * 2n + divisor) / (divisor * 2n));
  if (!validAmount(rounded)) throw new RangeError('Montant hors limites');
  return rounded;
}

export const balanceSections = {
  fixed: 'Actif immobilisé', current: 'Actif circulant', equity: 'Capitaux propres', debt: 'Dettes',
};

export function openingBalance(items) {
  const fixed = sum(items.filter(item => item.section === 'fixed').map(item => item.amount));
  const current = sum(items.filter(item => item.section === 'current').map(item => item.amount));
  const debt = sum(items.filter(item => item.section === 'debt').map(item => item.amount));
  const assets = fixed + current;
  const equity = assets - debt;
  return { fixed, current, debt, assets, equity, liabilities: equity + debt };
}

// Inclusive pedagogical 30/360. The last day of February and day 31 map to 30.
export function firstPeriod(date) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!match) throw new RangeError('Date de mise en service invalide');
  const [, year, month, day] = match.map(Number);
  const calendar = new Date(date + 'T00:00:00Z');
  if (calendar.getUTCFullYear() !== year || calendar.getUTCMonth() + 1 !== month || calendar.getUTCDate() !== day) {
    throw new RangeError('Date de mise en service invalide');
  }
  const lastFebruary = month === 2 && new Date(calendar.getTime() + 86_400_000).getUTCMonth() === 2;
  const countedDay = lastFebruary ? 30 : Math.min(day, 30);
  const months = 12 - month;
  const partial = 31 - countedDay;
  return { countedDay, months, partial, days: months * 30 + partial };
}

export function straightLine({ gross, residual = 0, years, days = 360 }) {
  if (![gross, residual, years, days].every(validAmount) || residual > gross || years < 1 || years > 100 || days < 1 || days > 360) {
    throw new RangeError('Paramètres d’amortissement invalides');
  }
  const base = gross - residual;
  const full = roundRatio(base, 1, years);
  const periods = days === 360 ? Array(years).fill(360) : [days, ...Array(years - 1).fill(360), 360 - days];
  let elapsed = 0;
  let cumulative = 0;
  const rows = periods.map((period, index) => {
    elapsed += period;
    // Round cumulative theoretical depreciation, then take the difference.
    // This allocates rounding cents without over-depreciating early periods.
    const next = roundRatio(base, elapsed, years * 360);
    const annual = next - cumulative;
    cumulative = next;
    return { year: index + 1, days: period, annual, cumulative, net: gross - cumulative };
  });
  return { base, full, rate: roundRatio(10_000, 1, years), rows };
}

export const accounts = {
  101: 'Capital', 164: 'Emprunts bancaires', 211: 'Terrains', 215: 'Installations techniques et matériel',
  401: 'Fournisseurs', 404: 'Fournisseurs d’immobilisations', 411: 'Clients',
  44562: 'TVA sur immobilisations', 44566: 'TVA sur autres biens et services', 44571: 'TVA collectée',
  512: 'Banque', 606: 'Achats non stockés de matières et fournitures', 701: 'Ventes de produits finis',
};

export function invoiceAmounts(net, rate) {
  const vat = roundRatio(net, rate, 10_000);
  const total = net + vat;
  if (!validAmount(total)) throw new RangeError('Total de facture hors limites');
  return { net, vat, total };
}

export function invoiceJournal({ kind, net, rate, immediate }) {
  const { vat, total } = invoiceAmounts(net, rate);
  if (!['purchase', 'asset', 'sale'].includes(kind) || net <= 0) throw new RangeError('Facture invalide');
  const debit = (account, amount) => ({ account, debit: amount, credit: 0 });
  const credit = (account, amount) => ({ account, debit: 0, credit: amount });
  const lines = kind === 'sale'
    ? [debit(immediate ? '512' : '411', total), credit('701', net), ...(vat ? [credit('44571', vat)] : [])]
    : [debit(kind === 'asset' ? '215' : '606', net), ...(vat ? [debit(kind === 'asset' ? '44562' : '44566', vat)] : []),
      credit(immediate ? '512' : kind === 'asset' ? '404' : '401', total)];
  return lines;
}

export function journalTotals(lines) {
  return { debit: sum(lines.map(line => line.debit)), credit: sum(lines.map(line => line.credit)) };
}

export function generalLedger(entries, account) {
  const lines = entries.flatMap(entry => entry.lines.filter(line => line.account === account)
    .map(line => ({ ...line, date: entry.date, reference: entry.reference })));
  const totals = journalTotals(lines);
  return { lines, ...totals, balance: totals.debit - totals.credit };
}
