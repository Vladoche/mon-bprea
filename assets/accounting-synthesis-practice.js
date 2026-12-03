import { money } from './accounting-model.js';
import { loanSchedule } from './accounting-financial-methods.js';
import { amount, facts, group } from './accounting-practice.js';
import { incomeLabels, sum } from './accounting-synthesis.js';
import { structureLabels } from './accounting-analytic.js';

export const displayed = value => value === null ? 'Non calculable' : money(value);
export const percent = value => value === null ? 'Non calculable' : `${(value / 100).toLocaleString('fr-FR')} %`;
export const signed = (id, label, value, why, extra) => amount(id, label, value, why, { signed: true, ...extra });
const total = (terms, constant = 0) => ({ propagation: { terms, constant } });
const grid = (title, headers, rows) => ({ title, headers, rows, layout: 'statement' });

export function balancesTable(rows, caption = 'Soldes avant résultat') {
  return facts(caption, ['Compte', 'Libellé', 'Débiteur', 'Créditeur'],
    rows.filter(row => row.debitBalance || row.creditBalance).map(row =>
      [row.account, row.label, row.debitBalance ? money(row.debitBalance) : '—', row.creditBalance ? money(row.creditBalance) : '—']));
}

export function incomeGroups(income, prior = null) {
  const { groups } = income;
  const layout = (title, keys, headers, sign) => grid(title, ['Poste', ...headers, 'Total N', ...(prior ? ['Rappel N−1'] : [])],
    [...keys].map(key => {
      const { lines, main, variation } = groups[key];
      const source = lines.map(line => `${line.account} ${money(line.value)}`).join(', ');
      const why = source ? `Soldes à retenir · ${source}.` : 'Aucun solde dans ce poste.';
      return { label: `${key} · ${incomeLabels[key]}`, cells: [
        key === sign ? signed(`cr-${key}-main`, headers[0], main, 'Additionne les soldes de facturation HT de ce poste.') : '—',
        key === sign ? signed(`cr-${key}-variation`, headers[1], variation, 'Reprends la somme signée des comptes de variation.') : '—',
        signed(`cr-${key}`, 'Total N', groups[key].total, why),
        ...(prior ? [money(prior.groups[key].total)] : []),
      ] };
    }));
  const terms = keys => [...keys].map(key => [`cr-${key}`, 1]);
  return [
    layout('Compte de résultat · Charges', 'ABCDEFGHI', ['Achats', 'Variation SD − SF'], 'A'),
    layout('Compte de résultat · Produits', 'JKLMNOPQ', ['Ventes', 'Variation SF − SD'], 'J'),
    group('Résultat de l’exercice', [
      signed('cr-charges', 'Total des charges', income.charges, 'G + H + I.', total(terms('GHI'))),
      signed('cr-products', 'Total des produits', income.products, 'O + P + Q.', total(terms('OPQ'))),
      signed('cr-result', 'Résultat', income.result, 'Total des produits moins total des charges.', total([['cr-products', 1], ['cr-charges', -1]])),
    ]),
  ];
}

export function balanceGroups(balance, opening = null) {
  const previous = key => opening && money(opening[key]);
  const asset = (key, label, note) => {
    const cells = key === 'fixed' ? [
      balance.gross === null ? 'Non fourni' : signed('bc-gross', 'Brut', balance.gross, 'Additionne les valeurs des comptes d’immobilisations.'),
      balance.depreciation === null ? 'Non fournis' : signed('bc-depreciation', 'Amortissements', balance.depreciation, 'Reprends le cumul des comptes 28.'),
    ] : ['—', '—'];
    const propagation = key === 'fixed' && balance.gross !== null
      ? total([['bc-gross', 1], ['bc-depreciation', -1]], -balance.impairment) : undefined;
    return { label, cells: [...cells, signed(`bc-${key}`, 'Net N', balance[key], note, propagation),
      ...(opening ? [previous(key)] : [])] };
  };
  const liability = (key, label, note, propagation) => ({ label, cells: [
    signed(`bc-${key}`, 'Montant N', balance[key], note, propagation),
    ...(opening ? [previous(key)] : []),
  ] });
  const details = parts => parts.map(key => [`bc-${key}`, 1]);
  return [
    grid('Bilan · Actif', ['Poste', 'Brut', 'Amortissements', 'Net N', ...(opening ? ['Net à l’ouverture'] : [])], [
      asset('fixed', 'Immobilisations nettes', 'Brut moins amortissements et dépréciations, ou valeur nette justifiée.'),
      asset('inventory', 'Stocks et en-cours', 'Soldes des stocks d’approvisionnement, de production et des en-cours.'),
      asset('operatingAssets', 'Créances d’exploitation', 'Reprends notamment les clients et les créances courantes de TVA.'),
      asset('otherAssets', 'Créances hors exploitation', 'Reprends les créances liées notamment aux immobilisations.'),
      asset('cashAssets', 'Disponibilités', 'Banque débitrice et caisse.'),
      asset('active', 'Total actif net', 'Additionne les postes nets ci-dessus.'),
    ]),
    grid('Bilan · Passif', ['Poste', 'Montant N', ...(opening ? ['À l’ouverture'] : [])], [
      liability('capital', 'Capital individuel', 'Solde du compte 101. Si le virement du 108 a été passé, celui-ci est déjà compris.'),
      liability('owner', 'Solde du compte de l’exploitant', 'Reprends le 108 uniquement s’il est encore ouvert.'),
      liability('result', 'Résultat de l’exercice', 'Reporte le résultat avec son signe.'),
      liability('investmentGrants', 'Subventions d’investissement nettes', 'Solde des comptes 13, après déduction des quotes-parts déjà virées au résultat.'),
      liability('equity', 'Total des capitaux propres', 'Capital, compte 108 s’il subsiste, résultat et autres capitaux propres.',
        total(details(['capital', 'owner', 'result', 'investmentGrants']), balance.equity - balance.capital - balance.owner - balance.result - balance.investmentGrants)),
      liability('financialDebt', 'Dettes financières', 'Principal restant dû sur les emprunts.'),
      liability('operatingDebts', 'Dettes d’exploitation', 'Fournisseurs courants, dettes sociales et dettes courantes de TVA selon le cas.'),
      liability('otherDebts', 'Dettes hors exploitation', 'Comprend les fournisseurs d’immobilisations.'),
      liability('cashDebts', 'Trésorerie passive', 'Découvert et concours bancaires.'),
      liability('passive', 'Total passif', 'Capitaux propres, provisions et dettes.',
        total(details(['equity', 'financialDebt', 'operatingDebts', 'otherDebts', 'cashDebts']), balance.provisions)),
    ]),
    group('Contrôle', [signed('bc-difference', 'Actif net − passif', balance.difference,
      'Un écart signale une saisie incohérente. Recherche sa cause dans les comptes et les reports.', total([['bc-active', 1], ['bc-passive', -1]]))]),
  ];
}

const sigRows = [
  ['sales', 'Chiffre d’affaires HT', 'Additionne les ventes nettes.'],
  ['commercialMargin', 'Marge commerciale', 'Ventes de marchandises moins coût des marchandises vendues.'],
  ['production', 'Production de l’exercice', 'Production vendue + stockée + immobilisée + autoconsommée.'],
  ['external', 'Consommations en provenance de tiers', 'Achats consommés hors marchandises et services extérieurs.'],
  ['valueAdded', 'Valeur ajoutée', 'Marge commerciale + production de l’exercice − consommations de tiers.'],
  ['ebe', 'Excédent brut d’exploitation', 'Valeur ajoutée + subventions d’exploitation − impôts et taxes − charges de personnel.'],
  ['operating', 'Résultat d’exploitation', 'Produits d’exploitation − charges d’exploitation.'],
  ['current', 'Résultat courant avant impôt', 'Résultat d’exploitation + résultat financier.'],
  ['exceptional', 'Résultat exceptionnel', 'Produits exceptionnels − charges exceptionnelles.'],
  ['net', 'Résultat net', 'Somme des résultats courant et exceptionnel pour ces cas.'],
  ['caf', 'Capacité d’autofinancement', 'Résultat corrigé des dotations, reprises, cessions et quote-part de subvention d’investissement.'],
];

export const sigGroup = (sig, keys = sigRows.map(([key]) => key)) => grid('Soldes intermédiaires de gestion', ['Solde', 'Montant'],
  sigRows.filter(([key]) => keys.includes(key)).map(([key, label, why]) => ({ label, cells: [signed(`sig-${key}`, 'Montant', sig[key], why)] })));

const financeRows = [
  ['stableUses', 'Emplois stables', 'Immobilisations en valeurs brutes.'],
  ['stableResources', 'Ressources stables', 'Capitaux propres + provisions + emprunts durables + amortissements et dépréciations des immobilisations.'],
  ['workingCapital', 'Fonds de roulement', 'Ressources stables − emplois stables.'],
  ['operatingNeed', 'BFR d’exploitation', 'Stocks + créances d’exploitation − dettes d’exploitation.'],
  ['otherNeed', 'BFR hors exploitation', 'Créances hors exploitation − dettes hors exploitation.'],
  ['need', 'BFR total', 'BFR d’exploitation + BFR hors exploitation.'],
  ['cash', 'Trésorerie nette', 'Disponibilités − trésorerie passive. Vérifie également FR − BFR.'],
];

export const financeGroup = (finance, keys = financeRows.map(([key]) => key)) => grid('Bilan fonctionnel · Valeurs brutes', ['Indicateur', 'Montant'],
  financeRows.filter(([key]) => keys.includes(key)).map(([key, label, why]) => ({
    label, cells: [signed(`fin-${key}`, 'Montant', finance[key], why)],
  })));

const ratioRows = [
  ['autonomy', 'Autonomie financière', 'Capitaux propres ÷ ressources stables.'],
  ['gearing', 'Taux d’endettement global', 'Dettes ÷ total du passif.'],
  ['economicReturn', 'Rentabilité économique', 'Résultat d’exploitation ÷ (immobilisations nettes + BFRE).'],
  ['equityReturn', 'Rentabilité financière', 'Résultat net ÷ capitaux propres.'],
  ['liquidity', 'Liquidité générale', 'Actif circulant ÷ dettes à court terme.'],
  ['paymentBurden', 'Poids de l’annuité', 'Annuités de l’exercice ÷ EBE.'],
  ['paymentCover', 'Couverture des annuités par la CAF', 'CAF ÷ annuités de l’exercice.'],
];

export function ratioGroup(ratios, keys = ratioRows.map(([key]) => key)) {
  return grid('Ratios · Conventions de l’exercice', ['Indicateur', 'Réponse'], ratioRows.filter(([key]) => keys.includes(key)).map(([key, label, why]) => ({
    label, cells: [signed(`ratio-${key}`, 'Taux ou NC', ratios[key], `${why} Il faut un dénominateur connu et strictement positif.`, { kind: 'ratio', unit: '%' })],
  })));
}

export function loanFacts(annual) {
  const payments = annual.scenario.operations.filter(piece => piece.kind === 'instalment');
  const loans = annual.solution.loans.filter(loan => loan.remaining).map(loan => {
    const years = loan.id === 'ancien-pret' ? 1 : 4;
    const first = loanSchedule({ principal: loan.remaining, rate: 320, years }).rows[0];
    return { id: loan.id, remaining: loan.remaining, years, nextPrincipal: first.principal };
  });
  return { loans, payments, nearPrincipal: sum(loans, loan => loan.nextPrincipal),
    annualPayment: sum(payments, payment => payment.principal + payment.interest) };
}

export function debtTables({ loans, payments }) {
  return [
    facts('Échéances payées en N', ['Pièce', 'Principal', 'Intérêts'], payments.length
      ? payments.map(piece => [piece.reference, money(piece.principal), money(piece.interest)]) : [['Aucune', '—', '—']]),
    facts('Échéancier à la clôture', ['Prêt', 'Capital restant dû', 'Principal exigible dans les douze mois'], loans.length
      ? loans.map(loan => [loan.id.toUpperCase(), money(loan.remaining), money(loan.nextPrincipal)]) : [['Aucun', '—', '—']]),
  ];
}

export function debtGroup(ratios) {
  const rows = [
    ['totalDebt', 'Endettement global', 'Additionne toutes les dettes, y compris le découvert.'],
    ['shortDebt', 'Dettes à court terme', 'Dettes courantes et découvert + principal exigible dans les douze mois.'],
    ['longDebt', 'Dettes à moyen et long terme', 'Retranche du total le montant à court terme.'],
    ['financialShortDebt', 'Dettes financières à court terme', 'Principal sous douze mois et découvert.'],
    ['financialLongDebt', 'Dettes financières à moyen et long terme', 'Principal exigible après les douze prochains mois.'],
    ['nonFinancialDebt', 'Dettes non financières', 'Dettes courantes et dettes hors exploitation non bancaires.'],
    ['annualPayment', 'Annuités payées sur l’exercice', 'Additionne le capital exigible payé en N et les intérêts payés en N.'],
  ];
  return grid('Endettement et échéances', ['Indicateur', 'Montant'], rows.filter(([key]) => ratios[key] !== null)
    .map(([key, label, why]) => ({ label, cells: [signed(`dette-${key}`, 'Montant', ratios[key], why)] })));
}

const analyticCategory = { activity: 'Produit d’activité', operational: 'Charge opérationnelle', structure: 'Structure', outside: 'Hors produit d’activité' };
export function analyticTables(analytic) {
  const { byWorkshop, rows } = analytic;
  return [
    facts('Annexe des ateliers', ['Atelier', 'Surface', 'Volume vendu', 'Rendement commercialisé', 'Prix HT par lot', 'Travail'], byWorkshop.map(workshop =>
      [workshop.label, `${workshop.surface} m²`, `${workshop.quantity} lots`, `${workshop.yield.toLocaleString('fr-FR')} lots/ha`,
        money(workshop.price), `${workshop.hours} h`])),
    facts('Affectations et postes communs', ['Pièce et compte', 'Nature', 'Affectation', 'Montant signé'], rows.map(row =>
      [`${row.reference} · ${row.account}`, analyticCategory[row.kind],
        byWorkshop.find(item => item.id === row.workshop)?.label ?? structureLabels[row.category] ?? 'Non affecté', money(row.amount)])),
  ];
}

export function marginGroup(analytic, level, onlyFirst = false) {
  const rows = (onlyFirst ? analytic.byWorkshop.slice(0, 1) : analytic.byWorkshop).map(item => ({
    label: item.label,
    cells: [
      signed(`m-${item.id}-prod`, 'Produit d’activité', item.products, 'Additionne les produits affectés, y compris les variations signées.'),
      signed(`m-${item.id}-charges`, 'Charges opérationnelles', item.charges, 'Additionne les charges de l’atelier selon l’annexe.'),
      signed(`m-${item.id}-margin`, 'Marge brute', item.margin, 'Produit d’activité − charges opérationnelles.',
        total([[`m-${item.id}-prod`, 1], [`m-${item.id}-charges`, -1]])),
      ...(level ? [signed(`m-${item.id}-surface`, level === 1 ? '€/m²' : '€/ha', level === 1 ? item.perM2 : item.perHa,
        level === 1 ? 'Divise la marge par la surface en m².' : 'Divise la marge par la surface exprimée en hectares.',
        { unit: level === 1 ? '€/m²' : '€/ha' })] : []),
      ...(level === 2 ? [signed(`m-${item.id}-unit`, 'Marge par lot', item.perUnit, 'Divise la marge par le nombre de lots vendus.', { unit: '€/lot' })] : []),
    ],
  }));
  return grid('Marges par atelier', ['Atelier', 'Produit d’activité', 'Charges opérationnelles', 'Marge brute',
    ...(level ? [level === 1 ? '€/m²' : '€/ha'] : []), ...(level === 2 ? ['€/lot'] : [])], rows);
}

export function structureGroup(analytic) {
  return grid('Récapitulatif des charges de structure', ['Poste', 'Montant'], [
    ...Object.entries(structureLabels).map(([key, label]) => ({ label, cells: [
      signed(`m-struct-${key}`, 'Montant', analytic.common[key], 'Reprends les montants communs affectés à cette catégorie de structure.'),
    ] })),
    ...[
      ['activity', 'Produit d’activité global', 'Additionne les produits retenus dans le périmètre de l’activité.'],
      ['operational', 'Charges opérationnelles globales', 'Additionne les charges opérationnelles, affectées et communes.'],
      ['margin', 'Marge brute globale', 'Produit d’activité global − charges opérationnelles globales.'],
      ['structure', 'Total des charges de structure', 'Additionne les montants du tableau de structure.'],
      ['afterStructure', 'Solde après charges de structure', 'Marge brute globale − total des charges de structure, avant les postes exclus.'],
    ].map(([key, label, why]) => ({ label, cells: [signed(`m-${key}`, 'Montant', analytic[key], why)] })),
  ]);
}
