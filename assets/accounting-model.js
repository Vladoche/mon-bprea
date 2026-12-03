const euro = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' });
const sum = amounts => amounts.reduce((total, amount) => total + amount, 0);
export const validAmount = amount => Number.isSafeInteger(amount) && amount >= 0;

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
  108: 'Compte de l’exploitant', 2815: 'Amortissements du matériel',
  31111: 'Stock d’engrais et amendements', 35513: 'Stock de produits finis transformés',
  401: 'Fournisseurs', 404: 'Fournisseurs d’immobilisations', 411: 'Clients',
  44562: 'TVA sur immobilisations', 44566: 'TVA sur autres biens et services', 44571: 'TVA collectée',
  44551: 'TVA à décaisser', 44567: 'Crédit de TVA à reporter', 53: 'Caisse',
  512: 'Banque', 606: 'Achats non stockés de matières et fournitures', 701: 'Ventes de produits finis',
  60111: 'Achats stockés d’engrais et amendements', 6031: 'Variation des stocks de matières premières et fournitures',
  6611: 'Intérêts des emprunts et dettes', 68112: 'Dotations aux amortissements corporels',
  71355: 'Variation des stocks de produits finis',
  131: 'Subventions d’investissement octroyées', 139: 'Subventions d’investissement inscrites au résultat',
  261: 'Parts sociales', 331: 'En-cours de production végétale', 7133: 'Variation des en-cours de production de biens',
  6135: 'Locations mobilières', 615: 'Entretien et réparations', 616: 'Primes d’assurance',
  626: 'Frais postaux et de télécommunications', 635: 'Autres impôts et taxes',
  641: 'Rémunérations du personnel', 646: 'Cotisations sociales personnelles de l’exploitant',
  741: 'Subventions d’exploitation', 747: 'Quote-part des subventions d’investissement virée au résultat',
  73: 'Produits des prélèvements en nature', 7587: 'Indemnités d’assurance',
  657: 'Valeurs comptables des immobilisations corporelles cédées', 757: 'Produits des cessions d’immobilisations corporelles',
  462: 'Créances sur cessions d’immobilisations',
  607: 'Achats de marchandises', 707: 'Ventes de marchandises',
  627: 'Services bancaires et assimilés',
};

export const debitLine = (account, debit) => ({ account, debit, credit: 0 });
export const creditLine = (account, credit) => ({ account, debit: 0, credit });

export function invoiceAmounts(net, rate) {
  const vat = roundRatio(net, rate, 10_000);
  const total = net + vat;
  if (!validAmount(total)) throw new RangeError('Total de facture hors limites');
  return { net, vat, total };
}

export function invoiceJournal({ kind, net, rate, immediate, purchaseAccount, saleAccount = '701' }) {
  const { vat, total } = invoiceAmounts(net, rate);
  if (!['purchase', 'asset', 'sale'].includes(kind) || net <= 0) throw new RangeError('Facture invalide');
  const thirdParty = invoiceParty(kind);
  if (kind === 'sale') {
    return [debitLine(immediate ? '512' : thirdParty, total), creditLine(saleAccount, net), ...(vat ? [creditLine('44571', vat)] : [])];
  }
  const asset = kind === 'asset';
  return [debitLine(purchaseAccount ?? (asset ? '215' : '606'), net),
    ...(vat ? [debitLine(asset ? '44562' : '44566', vat)] : []), creditLine(immediate ? '512' : thirdParty, total)];
}

export function invoiceParty(kind) {
  return { purchase: '401', asset: '404', sale: '411' }[kind];
}

export function settlementLines(account, paid) {
  if (!['411', '401', '404'].includes(account) || !validAmount(paid) || !paid) throw new RangeError('Règlement invalide');
  return account === '411' ? [creditLine(account, paid), debitLine('512', paid)] : [debitLine(account, paid), creditLine('512', paid)];
}

export function journalTotals(lines) {
  return { debit: sum(lines.map(line => line.debit)), credit: sum(lines.map(line => line.credit)) };
}

export function generalLedger(entries, account, includeOrigin = false) {
  const lines = entries.flatMap(entry => entry.lines.filter(line => line.account === account)
    .map(line => ({ ...line, date: entry.date, reference: entry.reference,
      ...(includeOrigin ? { entryId: entry.id, kind: entry.kind, phase: entry.phase, origin: entry.origin } : {}) })));
  const totals = journalTotals(lines);
  return { lines, ...totals, balance: totals.debit - totals.credit };
}
