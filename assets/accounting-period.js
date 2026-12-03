import { accounts, creditLine, debitLine, firstPeriod, generalLedger, invoiceAmounts, invoiceJournal,
  invoiceParty, journalTotals, openingBalance, settlementLines, straightLine, validAmount } from './accounting-model.js';

export const stockAccounts = {
  supplies: { stock: '31111', variation: '6031' },
  products: { stock: '35513', variation: '71355' },
  growing: { stock: '331', variation: '7133' },
};

const classifications = {
  101: 'equity', 108: 'equity', 164: 'financial-debt', 211: 'fixed-asset', 215: 'fixed-asset',
  2815: 'accumulated-depreciation', 31111: 'inventory', 35513: 'inventory', 401: 'trade-payable',
  404: 'asset-payable', 411: 'trade-receivable', 44551: 'vat-payable', 44562: 'vat-deductible-asset',
  44566: 'vat-deductible-operating', 44567: 'vat-credit', 44571: 'vat-collected', 512: 'cash', 53: 'cash',
  60111: 'purchase', 6031: 'inventory-consumption', 606: 'purchase', 6611: 'interest',
  68112: 'depreciation', 701: 'sales', 71355: 'stored-production',
  131: 'equity', 139: 'equity', 261: 'fixed-asset', 331: 'inventory', 7133: 'stored-production',
  6135: 'services', 615: 'services', 616: 'services', 626: 'services', 635: 'tax',
  641: 'personnel', 646: 'personnel', 741: 'operating-grant', 747: 'investment-grant-release',
  73: 'own-consumption', 7587: 'indemnity',
  607: 'purchase', 707: 'sales',
};

const openingSections = {
  211: 'fixed', 215: 'fixed', 261: 'fixed', 2815: 'fixed', 31111: 'current', 331: 'current', 35513: 'current', 411: 'current',
  512: 'current', 53: 'current', 401: 'debt', 404: 'debt', 164: 'debt',
};

const currentTitles = {
  purchase: 'Facture d’achat', sale: 'Facture de vente', asset: 'Facture d’immobilisation', settlement: 'Règlement',
  loan: 'Mise à disposition du prêt', instalment: 'Échéance d’emprunt', contribution: 'Apport de l’exploitant',
  withdrawal: 'Prélèvement de l’exploitant',
  cost: 'Charge réglée', receipt: 'Encaissement justifié', 'grant-release': 'Quote-part de subvention', 'own-consumption': 'Prélèvement en nature',
};

const cashCosts = ['616', '626', '635', '641', '646'];
const cashReceipts = ['131', '741', '7587'];

const closingTitles = {
  'stock-out': 'Annulation du stock initial', 'stock-in': 'Constatation du stock final',
  depreciation: 'Dotation aux amortissements', vat: 'Liquidation de TVA', 'owner-transfer': 'Virement du compte de l’exploitant',
};

function assert(condition, message) {
  if (!condition) throw new RangeError(message);
}

export function inventoryValue({ quantity, unitCost }) {
  assert([quantity, unitCost, quantity * unitCost].every(validAmount), 'Quantité ou valeur unitaire invalide');
  return quantity * unitCost;
}

export function stockVariation(kind, initial, final) {
  assert(Object.hasOwn(stockAccounts, kind) && [initial, final].every(validAmount), 'Stock invalide');
  return kind === 'supplies' ? initial - final : final - initial;
}

export function validPosting(lines, plan = accounts) {
  if (lines.length < 2 || !lines.every(({ account, debit, credit }) =>
    Object.hasOwn(plan, account) && validAmount(debit) && validAmount(credit) && Boolean(debit) !== Boolean(credit))) return false;
  const { debit, credit } = journalTotals(lines);
  return validAmount(debit) && debit === credit;
}

function posting(piece, phase, lines) {
  const active = lines.filter(line => line.debit || line.credit);
  assert(validPosting(active), `Écriture invalide ou déséquilibrée · ${piece.reference}`);
  const { id, date, reference, kind, label, of } = piece;
  const titles = phase === 'current' ? currentTitles : closingTitles;
  return { id, date, reference, kind, phase, label, origin: { piece: id, ...(of ? { related: of } : {}) },
    title: `${titles[kind] ?? 'Ouverture'} · ${reference}`, why: label,
    lines: active.map(line => ({ ...line, label: accounts[line.account] })) };
}

function closingPiece(id, date, kind, label, of) {
  return { id, date, kind, label, reference: `OD-${id.toUpperCase()}`, of };
}

export function deriveLedger(entries, additional = []) {
  const codes = [...new Set([...additional, ...entries.flatMap(entry => entry.lines.map(line => line.account))])].sort();
  return codes.map(account => ({ account, label: accounts[account], classification: classifications[account],
    ...generalLedger(entries, account, true) }));
}

export function deriveBalance(ledger) {
  const rows = ledger.map(({ account, label, classification, debit, credit, balance, lines }) => ({
    account, label, classification, debit, credit, debitBalance: Math.max(balance, 0), creditBalance: Math.max(-balance, 0),
    entries: [...new Set(lines.map(line => line.entryId))],
  }));
  const totals = rows.reduce((total, row) => {
    for (const column of Object.keys(total)) total[column] += row[column];
    return total;
  }, { debit: 0, credit: 0, debitBalance: 0, creditBalance: 0 });
  return { rows, totals };
}

export function ledgerBalance(ledger, account) {
  return ledger.find(row => row.account === account)?.balance ?? 0;
}

export function vatPosition(ledger) {
  const operating = ledgerBalance(ledger, '44566');
  const capital = ledgerBalance(ledger, '44562');
  const collected = 0 - ledgerBalance(ledger, '44571');
  assert([operating, capital, collected].every(validAmount), 'Les comptes de TVA doivent être reportés dans leur sens attendu.');
  const net = collected - operating - capital;
  return { operating, capital, collected, net, payable: Math.max(0, net), carry: Math.max(0, -net) };
}

export function vatPosting(date, tax) {
  if (!tax.collected && !tax.operating && !tax.capital) return null;
  const piece = closingPiece('tva', date, 'vat', 'Solder la TVA collectée au débit et la TVA déductible au crédit. Reporter l’écart en 44567 ou constater la dette en 44551.');
  return posting(piece, 'closing', [debitLine('44571', tax.collected), creditLine('44562', tax.capital),
    creditLine('44566', tax.operating), debitLine('44567', tax.carry), creditLine('44551', tax.payable)]);
}

export function ownerPosting(date, balance) {
  if (!balance) return null;
  const piece = closingPiece('exploitant', date, 'owner-transfer', 'Virer au capital individuel le solde des apports et prélèvements du compte 108.');
  const lines = balance > 0 ? [debitLine('101', balance), creditLine('108', balance)] :
    [debitLine('108', -balance), creditLine('101', -balance)];
  return posting(piece, 'closing', lines);
}

export function stockPostings(date, { id, kind, label, initial, final }) {
  stockVariation(kind, initial, final);
  const { stock, variation } = stockAccounts[kind];
  return [
    ...(initial ? [posting(closingPiece(`${id}-si`, date, 'stock-out', `Annuler le stock d’ouverture · ${label}.`, id),
      'closing', [debitLine(variation, initial), creditLine(stock, initial)])] : []),
    ...(final ? [posting(closingPiece(`${id}-sf`, date, 'stock-in', `Constater le stock inventorié à la clôture · ${label}.`, id),
      'closing', [debitLine(stock, final), creditLine(variation, final)])] : []),
  ];
}

export function depreciationPosting(date, asset, annual = asset.annual) {
  assert(validAmount(annual) && annual <= asset.base - asset.prior, `Dotation incompatible avec la base disponible · ${asset.label}`);
  if (!annual) return null;
  return posting(closingPiece(`am-${asset.id}`, date, 'depreciation', `Constater la consommation de ${asset.label} sur l’exercice.`, asset.id),
    'closing', [debitLine('68112', annual), creditLine('2815', annual)]);
}

export function assetSchedule(asset, year) {
  const { gross, account, serviceDate, years, residual = 0 } = asset;
  assert(validAmount(gross) && gross > 0 && ['211', '215'].includes(account), 'Immobilisation invalide');
  if (account === '211') return { ...asset, base: 0, prior: 0, annual: 0, cumulative: 0, net: gross, days: 0 };
  const { days } = firstPeriod(serviceDate);
  const index = year - Number(serviceDate.slice(0, 4));
  assert(index >= 0, 'Mise en service postérieure à la clôture');
  const plan = straightLine({ gross, residual, years, days });
  const prior = index === 0 ? 0 : plan.rows[index - 1]?.cumulative ?? plan.base;
  const row = plan.rows[index] ?? { annual: 0, cumulative: plan.base, net: gross - plan.base, days: 0 };
  return { ...asset, prior, annual: row.annual, cumulative: row.cumulative, net: row.net, days: row.days, base: plan.base };
}

export function openingSectionsFor(account) {
  return openingSections[account];
}

export function openingInventory(period, items, stocks, existingAssets) {
  return [
    ...items.map(item => ({ ...item })),
    ...stocks.map(item => ({ id: item.id, label: item.label, account: stockAccounts[item.kind].stock, ...item.initial,
      amount: inventoryValue(item.initial), document: 'Inventaire physique et fiche de coût' })),
    ...existingAssets.flatMap(asset => {
      const { id, account, label, gross, prior } = asset;
      return [{ id, account, label, amount: gross, document: 'Registre des immobilisations' },
        ...(prior ? [{ id: `${id}-am`, account: '2815', label: `Amortissements déjà constatés · ${label}`, amount: prior,
          document: 'Plan d’amortissement à la dernière clôture' }] : [])];
    }),
  ].map(item => {
    assert(validAmount(item.amount) && Object.hasOwn(openingSections, item.account), 'Inventaire initial invalide');
    return { ...item, date: period.start, section: openingSections[item.account] };
  });
}

export function openingTotals(inventory) {
  return openingBalance(inventory.map(item => item.account === '2815' ? { ...item, amount: -item.amount } : item));
}

export function openingPosting(date, inventory, equity) {
  assert(Number.isSafeInteger(equity), 'Capital individuel invalide');
  const byAccount = new Map();
  for (const item of inventory) {
    const side = openingSections[item.account] === 'debt' || item.account === '2815' ? -1 : 1;
    byAccount.set(item.account, (byAccount.get(item.account) ?? 0) + side * item.amount);
  }
  byAccount.set('101', -equity);
  return posting({ id: 'ouverture', reference: 'AN-01', date, kind: 'opening', label: 'Reprise de l’inventaire et du capital individuel à l’ouverture.' },
    'opening', [...byAccount].map(([account, balance]) => (balance >= 0 ? debitLine : creditLine)(account, Math.abs(balance))));
}

function invoiceOperation(piece, outstanding, assets, year) {
  let net = piece.net;
  if (piece.kind === 'asset') {
    const fees = piece.fees ?? 0;
    assert(validAmount(fees) && validAmount(net) && net > 0, 'Prix ou frais accessoires invalides');
    net += fees;
    assert(piece.account === '215' && piece.serviceDate >= piece.date || piece.account === '211' && piece.rate === 0,
      'Hypothèses de l’immobilisation non prises en charge');
    assets.push(assetSchedule({ id: piece.id, label: piece.label, account: piece.account, gross: net,
      serviceDate: piece.serviceDate, years: piece.years, residual: piece.residual ?? 0 }, year));
  }
  if (piece.kind === 'purchase') assert(['60111', '606', '607', '6135', '615'].includes(piece.account), 'Compte d’achat incompatible');
  if (piece.kind === 'sale') assert(!piece.account || ['701', '707'].includes(piece.account), 'Compte de vente incompatible');
  assert([0, 550, 1000, 2000].includes(piece.rate) && typeof piece.immediate === 'boolean', 'Hypothèses de facture non prises en charge');
  if (!piece.immediate) {
    const { total } = invoiceAmounts(net, piece.rate);
    outstanding.set(piece.id, { id: piece.id, account: invoiceParty(piece.kind), total, remaining: total });
  }
  return invoiceJournal({ ...piece, net, purchaseAccount: piece.account, saleAccount: piece.account });
}

function recordOperation(piece, outstanding, loans, assets, year) {
  if (['sale', 'purchase', 'asset'].includes(piece.kind)) return invoiceOperation(piece, outstanding, assets, year);
  if (piece.kind === 'settlement') {
    const invoice = outstanding.get(piece.of);
    assert(invoice && validAmount(piece.amount) && piece.amount > 0 && piece.amount <= invoice.remaining, 'Règlement sans dette ou créance suffisante');
    invoice.remaining -= piece.amount;
    return settlementLines(invoice.account, piece.amount);
  }
  if (piece.kind === 'instalment') {
    const loan = loans.get(piece.of);
    const { principal, interest } = piece;
    assert(loan && validAmount(principal) && principal > 0 && principal <= loan.remaining && validAmount(interest), 'Échéance incompatible avec le prêt');
    loan.remaining -= principal;
    loan.interest += interest;
    return [debitLine('164', principal), debitLine('6611', interest), creditLine('512', principal + interest)];
  }
  const { amount } = piece;
  assert(validAmount(amount) && amount > 0, 'Montant de financement invalide');
  if (piece.kind === 'loan') {
    loans.set(piece.id, { id: piece.id, total: amount, remaining: amount, interest: 0 });
    return [debitLine('512', amount), creditLine('164', amount)];
  }
  if (piece.kind === 'contribution') return [debitLine('512', amount), creditLine('108', amount)];
  if (piece.kind === 'withdrawal') return [debitLine('108', amount), creditLine('512', amount)];
  if (piece.kind === 'cost' && cashCosts.includes(piece.account)) return [debitLine(piece.account, amount), creditLine('512', amount)];
  if (piece.kind === 'receipt' && cashReceipts.includes(piece.account)) return [debitLine('512', amount), creditLine(piece.account, amount)];
  if (piece.kind === 'grant-release') return [debitLine('139', amount), creditLine('747', amount)];
  if (piece.kind === 'own-consumption') return [debitLine('108', amount), creditLine('73', amount)];
  throw new RangeError('Nature de pièce inconnue');
}

/** Journal de référence et projections. Les pièces ne contiennent aucun mouvement préfabriqué. */
export function buildPeriod(scenario) {
  const { period, opening, stocks, existingAssets, operations, hypotheses } = scenario;
  const year = Number(period.start.slice(0, 4));
  assert(period.start === `${year}-01-01` && period.end === `${year}-12-31`, 'Exercice civil attendu');
  const assets = existingAssets.map(item => {
    assert(item.account === '211' || item.serviceDate < period.start, 'Immobilisation absente de l’ouverture');
    return assetSchedule(item, year);
  });
  const inventory = openingInventory(period, opening, stocks, assets);
  const totals = openingTotals(inventory);
  const start = openingPosting(period.start, inventory, totals.equity);
  const outstanding = new Map(inventory.filter(item => ['401', '404', '411'].includes(item.account)).map(item =>
    [item.id, { id: item.id, account: item.account, total: item.amount, remaining: item.amount }]));
  const loans = new Map(inventory.filter(item => item.account === '164').map(item =>
    [item.id, { id: item.id, total: item.amount, remaining: item.amount, interest: 0 }]));
  const ids = new Set(inventory.map(item => item.id));
  const investments = new Set(operations.filter(piece => piece.kind === 'asset').map(piece => piece.id));
  const references = new Set([start.reference]);
  assert(ids.size === inventory.length, 'Élément d’ouverture en double');
  let previous = period.start;
  const current = operations.map(piece => {
    firstPeriod(piece.date);
    assert(piece.date >= previous && piece.date <= period.end && !ids.has(piece.id) && !references.has(piece.reference),
      'Pièce hors période, non classée ou en double');
    assert(piece.kind !== 'loan' || !piece.of || investments.has(piece.of), 'Investissement financé introuvable');
    previous = piece.date;
    ids.add(piece.id);
    references.add(piece.reference);
    return posting(piece, 'current', recordOperation(piece, outstanding, loans, assets, year));
  });
  const interim = deriveLedger([start, ...current]);
  const tax = vatPosition(interim);
  const ownerBalance = ledgerBalance(interim, '108');
  const stockValues = stocks.map(item => ({ id: item.id, kind: item.kind, label: item.label,
    initial: inventoryValue(item.initial), final: inventoryValue(item.final) }));
  const closing = [
    ...assets.map(asset => depreciationPosting(period.end, asset)).filter(Boolean),
    ...stockValues.flatMap(item => stockPostings(period.end, item)),
    vatPosting(period.end, tax),
    ownerPosting(period.end, ownerBalance),
  ].filter(Boolean);
  const journal = [start, ...current, ...closing];
  assert(new Set(journal.map(entry => entry.id)).size === journal.length, 'Identifiant d’écriture en double');
  const ledger = deriveLedger(journal);
  const plan = Object.fromEntries(ledger.map(({ account, label, classification }) => [account, { label, classification }]));
  return { period, hypotheses, plan, inventory, opening: totals, journal, interim, ledger, balance: deriveBalance(ledger),
    assets, stocks: stockValues, tax, ownerBalance, outstanding: [...outstanding.values()], loans: [...loans.values()] };
}
