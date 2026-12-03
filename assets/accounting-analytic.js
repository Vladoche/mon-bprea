import { perUnit, sum } from './accounting-synthesis.js';

export const structureLabels = {
  production: 'Charges communes de production', machinery: 'Mécanisation', buildings: 'Bâtiments et assurances',
  land: 'Foncier', personnel: 'Personnel et cotisations', administration: 'Administration et taxes', finance: 'Charges financières',
};

/** Une affectation vise une ligne de pièce et son compte. Les montants proviennent du journal. */
export function analyticLines(journal, assignments, scope) {
  const rows = [];
  const assigned = new Set();
  for (const entry of journal.filter(entry => entry.phase !== 'opening')) {
    for (const { account, debit, credit } of entry.lines) {
      if (!Object.hasOwn(scope, account)) continue;
      const source = `${entry.id}/${account}`;
      const rule = assignments[source] ?? scope[account];
      if (Object.hasOwn(assignments, source)) assigned.add(source);
      const direction = account.startsWith('7') ? -1 : 1;
      rows.push({ source, reference: entry.reference, account, amount: direction * (debit - credit), ...rule });
    }
  }
  return { rows, missing: Object.keys(assignments).filter(key => !assigned.has(key)) };
}

export function workshopMargins(workshops, rows, expected = null) {
  const ids = new Set(workshops.map(workshop => workshop.id));
  const bySource = new Set();
  let valid = ids.size === workshops.length && ids.size > 0;
  for (const row of rows) {
    valid &&= !bySource.has(row.source) && Number.isSafeInteger(row.amount) &&
      ['activity', 'operational', 'structure', 'outside'].includes(row.kind) &&
      (!row.workshop || ids.has(row.workshop) && ['activity', 'operational'].includes(row.kind)) &&
      (row.kind !== 'structure' || Object.hasOwn(structureLabels, row.category));
    bySource.add(row.source);
  }
  if (!valid) return null;
  const totals = (kind, workshop) => sum(rows.filter(row => row.kind === kind && (workshop === undefined || row.workshop === workshop)), row => row.amount);
  const byAccount = Object.create(null);
  for (const { account, amount } of rows) byAccount[account] = (byAccount[account] ?? 0) + amount;
  if (expected && [...new Set([...Object.keys(byAccount), ...Object.keys(expected)])]
    .some(account => (byAccount[account] ?? 0) !== (expected[account] ?? 0))) return null;
  const activity = totals('activity');
  const operational = totals('operational');
  const common = Object.fromEntries(Object.keys(structureLabels).map(category =>
    [category, sum(rows.filter(row => row.kind === 'structure' && row.category === category), row => row.amount)]));
  const structure = sum(Object.values(common));
  const byWorkshop = workshops.map(workshop => {
    const products = totals('activity', workshop.id);
    const charges = totals('operational', workshop.id);
    const margin = products - charges;
    return { ...workshop, products, charges, margin, perM2: perUnit(margin, workshop.surface),
      perHa: perUnit(margin, workshop.surface, 10_000), perUnit: perUnit(margin, workshop.quantity) };
  });
  return { activity, operational, margin: activity - operational, structure, common, afterStructure: activity - operational - structure,
    unallocated: { products: totals('activity', null), charges: totals('operational', null), outside: totals('outside') },
    byWorkshop, byAccount, rows };
}

export function analyseBook(book, analytic) {
  if (!analytic) return null;
  const { rows, missing } = analyticLines(book.journal, analytic.assignments, analytic.scope);
  if (missing.length) return null;
  const expected = Object.fromEntries(book.balance.rows.filter(row => Object.hasOwn(analytic.scope, row.account))
    .map(row => [row.account, (row.debitBalance - row.creditBalance) * (row.account.startsWith('7') ? -1 : 1)]));
  return workshopMargins(analytic.workshops, rows, expected);
}
