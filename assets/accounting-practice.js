import { accounts, money } from './accounting-model.js';
import { dateText } from './accounting-scenarios.js';

export const facts = (caption, headers, rows) => ({ caption, headers, rows });
export const group = (title, fields) => ({ title, fields });
export const amount = (id, label, answer, why, extra) => ({ id, label, answer, why, kind: 'money', signed: false, ...extra });
export const choice = (id, label, answer, options, why) => ({ id, label, answer, options, why, kind: 'choice' });
export const options = entries => entries.map(([value, label]) => ({ value, label }));
const show = value => value ? money(value) : '—';

function pieceDetails(item) {
  switch (item.kind) {
    case 'purchase':
    case 'sale':
    case 'asset':
      return `${money(item.net)} HT${item.fees ? ` + ${money(item.fees)} de frais incorporés` : ''} · TVA ${(item.rate / 100).toLocaleString('fr-FR')} % · ${item.immediate ? 'Banque au comptant' : 'À crédit'}`;
    case 'instalment':
      return `Principal ${money(item.principal)} · intérêts ${money(item.interest)}`;
    default:
      return money(item.amount);
  }
}

export function piecesTable(operations, caption = 'Pièces justificatives') {
  return facts(caption, ['Date', 'Pièce', 'Objet', 'Données'], operations.map(item =>
    [dateText(item.date), item.reference, item.label, pieceDetails(item)]));
}

export function journalTable(entries, caption = 'Journal fourni') {
  return facts(caption, ['Date et pièce', 'Compte', 'Libellé', 'Débit', 'Crédit'],
    entries.flatMap(entry => entry.lines.map(line => [
      `${dateText(entry.date)} · ${entry.reference}`, line.account, accounts[line.account], show(line.debit), show(line.credit),
    ])));
}

export function ledgerTable(ledger) {
  return facts('Grand livre · totaux des comptes', ['Compte et libellé', 'Débits', 'Crédits', 'Solde signé'],
    ledger.map(row => [`${row.account} · ${row.label}`, money(row.debit), money(row.credit), money(row.balance)]));
}

export function balanceTable(balance) {
  const row = item => [money(item.debit), money(item.credit), money(item.debitBalance), money(item.creditBalance)];
  return facts('Balance de clôture avant résultat', ['Compte', 'Libellé', 'Mouvements débit', 'Mouvements crédit', 'Solde débiteur', 'Solde créditeur'], [
    ...balance.rows.map(item => [item.account, item.label, ...row(item)]), ['Totaux', '', ...row(balance.totals)],
  ]);
}

export function balanceGroup(balance, accountsToShow = balance.rows.map(row => row.account)) {
  const columns = [
    ['debit', 'Mouvements débit', 'Additionne les mouvements au débit de ce compte.'],
    ['credit', 'Mouvements crédit', 'Additionne les mouvements au crédit de ce compte.'],
    ['debitBalance', 'Solde débiteur', 'Si le débit est supérieur au crédit, porte la différence au solde débiteur.'],
    ['creditBalance', 'Solde créditeur', 'Si le crédit est supérieur au débit, porte la différence au solde créditeur.'],
  ];
  const zero = { debit: 0, credit: 0, debitBalance: 0, creditBalance: 0 };
  const byCode = new Map(balance.rows.map(row => [row.account, row]));
  return {
    title: 'Balance de clôture avant résultat',
    layout: 'balance',
    headers: ['Compte', 'Libellé', ...columns.map(([, title]) => title)],
    rows: [
      ...accountsToShow.map(account => ({ account, label: account, description: accounts[account], source: byCode.get(account) ?? zero })),
      { account: 'total', label: 'Totaux', description: '', source: balance.totals },
    ].map(({ account, label, description, source }) => ({ label, description, cells: columns.map(([id, title, why]) =>
      amount(`balance-${account}-${id}`, title, source[id], account === 'total' ? 'Additionne les valeurs de cette colonne.' : why)) })),
  };
}

export function ledgerGroups(ledger, accountsToShow, reportRows = null) {
  const byCode = new Map(ledger.map(row => [row.account, row]));
  return accountsToShow.map(account => {
    const joined = byCode.get(account) ?? { lines: [], debit: 0, credit: 0, balance: 0 };
    const moves = new Map(joined.lines.map(line => [line.entryId, line]));
    const lines = reportRows?.get(account) ?? joined.lines;
    let running = 0;
    return {
      title: `Grand livre · ${account} ${accounts[account]}`, headers: ['Mouvement', 'Débit', 'Crédit', 'Solde signé'],
      rows: [
        ...lines.map(line => {
          const move = moves.get(line.entryId);
          running += (move?.debit ?? 0) - (move?.credit ?? 0);
          return {
            label: `${dateText(line.date)} · ${line.reference}`,
            cells: [
              amount(`move-${account}-${line.entryId}-d`, 'Débit', move?.debit ?? 0, 'Reporte le débit de ce compte pour cette pièce.'),
              amount(`move-${account}-${line.entryId}-c`, 'Crédit', move?.credit ?? 0, 'Reporte le crédit de ce compte pour cette pièce.'),
              amount(`move-${account}-${line.entryId}-b`, 'Solde signé', running, 'Ajoute le débit et retranche le crédit au solde précédent.', { signed: true }),
            ],
          };
        }),
        { label: 'Totaux et solde', cells: [
          amount(`ledger-${account}-d`, 'Total des débits', joined.debit, 'Additionne les mouvements au débit.'),
          amount(`ledger-${account}-c`, 'Total des crédits', joined.credit, 'Additionne les mouvements au crédit.'),
          amount(`ledger-${account}-b`, 'Solde signé', joined.balance, 'Soustrais les crédits des débits. Le résultat peut être négatif.', { signed: true }),
        ] },
      ],
    };
  });
}
