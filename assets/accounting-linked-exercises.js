import { accounts, invoiceAmounts, money, roundRatio } from './accounting-model.js';
import { buildPeriod, stockVariation } from './accounting-period.js';
import { annualScenario, bank, dateText, euros, farmTypes, periodAssumptions, periodIn, piece, productsStock, suppliesStock,
  vatAssumptions } from './accounting-scenarios.js';
import { amount, balanceGroup, choice, facts, group, journalTable, ledgerGroups, ledgerTable, options, piecesTable } from './accounting-practice.js';

const journalOf = (book, phase) => book.journal.filter(entry => entry.phase === phase);
const sense = options([['debt', 'TVA à décaisser'], ['credit', 'Crédit de TVA à reporter'], ['even', 'Ni dette ni crédit']]);
const stockKinds = options([['supplies', 'Stock d’approvisionnements'], ['products', 'Stock de produits finis'], ['fixed', 'Immobilisation']]);

function trade(id, scenario, ctx) {
  const { random, level, make, draw, farm } = ctx;
  const kind = id === 'J06' || id === 'J07' && random.int(0, 1) ? 'sale' : 'purchase';
  const makeInvoice = (nature, code, day, immediate) => make(day, code, nature, nature === 'purchase' ? 'Engrais livrés' : `Livraison de ${farm.product}`, {
    account: nature === 'purchase' ? '60111' : undefined,
    immediate, net: draw(180, 2180), rate: nature === 'sale' ? 550 : 2000,
  });
  const invoice = makeInvoice(kind, kind === 'sale' ? 've-1' : 'ac-1', '03-02', false);
  const total = invoiceAmounts(invoice.net, invoice.rate).total;
  const pay = (day, code, paid) => make(day, code, 'settlement', `Règlement affecté à ${invoice.reference}`, { of: invoice.id, amount: paid });
  const partial = id === 'J07' || level === 2;
  const first = partial ? roundRatio(total, random.int(2, 6), 10) : total;
  const operations = [invoice, pay('03-18', 'bq-1', first)];
  if (id === 'J08' || id === 'J07' && level === 2) operations.push(makeInvoice(kind === 'sale' ? 'purchase' : 'sale', 'fa-2', '03-22', !level));
  if (partial && level) operations.push(pay('04-03', 'bq-2', level === 2 && id !== 'J07' ? total - first : roundRatio(total - first, 1, 3)));
  if (id === 'J08' && level === 2) operations.push(makeInvoice('purchase', 'ac-3', '05-02', true));
  scenario.operations = operations;
  const book = buildPeriod(scenario);
  const groups = id === 'J07' || level || id === 'J08' ? [group('Factures à rapprocher', book.outstanding.map(item =>
    amount(`due-${item.id}`, `Reste dû · ${item.id.toUpperCase()}`, item.remaining, 'Déduis du TTC uniquement les règlements affectés à cette pièce.')))] : [];
  return {
    task: 'Enregistre les pièces par date. Le règlement réduit le compte de tiers. Les avis bancaires indiquent la facture concernée.',
    hint: 'Commence par le TTC de chaque facture à terme. Un règlement crée une écriture entre le tiers et la banque.',
    tables: [piecesTable(operations)], groups, journals: id === 'J07' && level === 0 ? [] : journalOf(book, 'current'), book,
  };
}

function assetExercise(id, scenario, ctx) {
  const { random, level, draw, make, farm, period } = ctx;
  const land = id === 'I01' && level !== 0 && ctx.seed % 2 === 0;
  const day = level ? '07-01' : '01-01';
  const equipment = make(day, 'im-1', 'asset', land ? 'Parcelle agricole nue' : farm.equipment, {
    account: land ? '211' : '215', net: draw(3000, 8600), fees: draw(90, 490), immediate: !level,
    rate: land ? 0 : 2000, serviceDate: land ? undefined : period.start.slice(0, 5) + day, years: land ? undefined : random.int(3, 7),
    residual: !land && id === 'I04' && level === 2 ? draw(90, 380) : 0,
  });
  const operations = id === 'I03' ? [] : [equipment];
  if (id === 'I01' && level === 2) operations.push(make('08-03', 'bq-im', 'settlement', 'Affectation du virement à IM-1', {
    of: equipment.id, amount: invoiceAmounts(equipment.net + equipment.fees, equipment.rate).total,
  }));
  if (['I02', 'I03'].includes(id)) {
    const loan = make('01-01', 'pr-1', 'loan', id === 'I02' ? 'Versement d’un prêt destiné à l’achat IM-1' : 'Versement du prêt à la banque',
      { amount: draw(2300, 2900), ...(id === 'I02' ? { of: equipment.id } : {}) });
    operations.unshift(loan);
    if (id === 'I02' && level) operations.unshift(make('01-01', 'ap-1', 'contribution', 'Apport personnel viré à la banque', { amount: draw(500, 930) }));
    if (id === 'I02' && level === 2) operations.push(make('08-03', 'bq-im', 'settlement', 'Paiement de la facture IM-1', {
      of: equipment.id, amount: invoiceAmounts(equipment.net + equipment.fees, equipment.rate).total,
    }));
    const instalments = id === 'I03' ? level + 1 : Number(level === 2);
    for (let index = 0; index < instalments; index++) operations.push(make(`1${index}-14`, `ech-${index + 1}`, 'instalment', 'Échéance selon le contrat PR-1', {
      of: loan.id, principal: draw(320, 570), interest: draw(18, 83),
    }));
  }
  if (id === 'I04' && level) scenario.existingAssets.push({
    id: 'ancien', label: 'Ancienne balance de conditionnement', gross: draw(1300, 2500), account: '215', years: 5,
    serviceDate: `${Number(period.start.slice(0, 4)) - 1}-01-01`, residual: 0,
  });
  if (id === 'I04' && level === 2) scenario.existingAssets.push({
    id: 'parcelle', label: 'Terrain nu à durée d’utilisation non limitée', account: '211', gross: draw(4500, 7000),
  });
  scenario.operations = operations;
  const book = buildPeriod(scenario);
  const tables = [piecesTable(operations)];
  const groups = [];
  let journals = journalOf(book, 'current');
  if (id === 'I01') groups.push(group('Coût d’entrée et classement', [
    amount('gross', 'Valeur d’entrée de l’immobilisation', book.assets[0].gross, 'Additionne le prix net et les frais incorporés. La TVA récupérable est traitée à part.'),
    choice('asset-kind', 'Classement du bien', land ? '211' : '215', options([['211', accounts[211]], ['215', accounts[215]], ['606', accounts[606]]]),
      'Le bien est conservé sur plusieurs exercices. Choisis le compte selon la nature du bien.'),
  ]));
  if (book.loans.length) {
    const [loan] = book.loans;
    let remaining = loan.total;
    const rows = operations.filter(item => item.kind === 'instalment').map(item => {
      remaining -= item.principal;
      return { label: item.reference, cells: [
        amount(`${item.id}-payment`, 'Échéance totale', item.principal + item.interest, 'Additionne le capital remboursé et les intérêts de l’échéance.'),
        amount(`${item.id}-principal`, 'Capital restant dû', remaining, 'Déduis uniquement le principal remboursé du capital restant dû avant l’échéance.'),
      ] };
    });
    if (rows.length) groups.push({ title: 'Suivi du prêt', headers: ['Échéance', 'Montant débité', 'Capital restant dû'], rows });
    else groups.push(group('Suivi du prêt', [amount('principal', 'Capital restant dû', loan.remaining, 'Le versement crée une dette financière. Aucun remboursement n’a eu lieu.')]));
  }
  if (id === 'I04') {
    tables.push(facts('Fiches d’immobilisations', ['Bien', 'Valeur brute', 'Mise en service', 'Durée', 'Valeur résiduelle'],
      book.assets.map(item => [item.label, money(item.gross), item.serviceDate ? dateText(item.serviceDate) : 'Usage non limité',
        item.years ? `${item.years} ans` : '—', money(item.residual ?? 0)])));
    groups.push({
      title: 'Plan à la clôture', headers: ['Bien', 'Dotation', 'Cumul', 'VNC'], rows: book.assets.map(asset => ({
        label: asset.label, cells: [
          amount(`annual-${asset.id}`, 'Dotation annuelle', asset.annual, 'Applique la durée et les jours conventionnels. La parcelle nue ne s’amortit pas.'),
          amount(`cum-${asset.id}`, 'Cumul', asset.cumulative, 'Ajoute la dotation au cumul antérieur.', {
            propagation: { constant: asset.prior, terms: [[`annual-${asset.id}`, 1]] },
          }),
          amount(`net-${asset.id}`, 'VNC', asset.net, 'Retranche le cumul de la valeur brute.', {
            propagation: { constant: asset.gross, terms: [[`cum-${asset.id}`, -1]] },
          }),
        ],
      })),
    });
    journals = journalOf(book, 'closing').filter(entry => entry.kind === 'depreciation');
  }
  return {
    task: id === 'I03' ? 'L’échéancier donne directement principal et intérêts à chaque date. Comptabilise les mouvements du prêt.' :
      'Les frais indiqués sont incorporés au coût d’acquisition. Pour le terrain nu éventuel, le prix et les frais d’acte du cas sont sans TVA et la durée d’utilisation est non limitée.',
    hint: 'Sépare la valeur du bien, la dette financière et le mouvement de banque. À la clôture, la dotation augmente le cumul des amortissements.',
    tables, groups, journals, book,
  };
}

function stocksExercise(id, scenario, ctx) {
  const { level, random, draw, make, farm } = ctx;
  const small = random.int(1, 16);
  const large = random.int(small + 1, small + 20);
  const [initial, final] = [[0, small], [small, 0], [small, large], [large, small], [small, small]][ctx.seed % 5];
  const supplies = id === 'S03' ? [] : [suppliesStock(draw(19, 62), initial, final)];
  const products = id === 'S03' || id === 'S01' && level ? [productsStock(farm.stored, draw(3, 14), initial, final)] : [];
  scenario.stocks = [...supplies, ...products];
  if (level && ctx.seed % 5 !== 4) {
    for (const stock of scenario.stocks) stock.final.unitCost += draw(1, 3);
  }
  if (id === 'S02') scenario.operations = [make('04-04', 'ac-1', 'purchase', 'Engrais et amendements de la campagne', {
    account: '60111', net: (large + 10) * supplies[0].final.unitCost, rate: 2000, immediate: true,
  })];
  const book = buildPeriod(scenario);
  const tables = [facts('Relevés d’inventaire', ['Stock', 'Quantité au début', 'Coût unitaire initial', 'Quantité à la fin', 'Coût unitaire final'],
    scenario.stocks.map(item => [item.label, item.initial.quantity, money(item.initial.unitCost), item.final.quantity, money(item.final.unitCost)]))];
  if (scenario.operations.length) tables.push(piecesTable(scenario.operations, 'Achats de la campagne'));
  const groups = book.stocks.map(({ id: code, label, kind, initial: start, final: end }) => {
    const variation = stockVariation(kind, start, end);
    return group(label, [
      ...(id === 'S01' ? [choice(`${code}-kind`, 'Classement', kind, stockKinds, 'Identifie si le lot sert à produire ou provient de la production finie.')] : []),
      amount(`${code}-si`, 'Valeur au début', start, 'Multiplie quantité initiale et coût unitaire initial.'),
      amount(`${code}-sf`, 'Valeur à la clôture', end, 'Multiplie quantité finale et coût unitaire final.'),
      ...(id !== 'S01' || level ? [amount(`${code}-variation`, kind === 'supplies' ? 'Variation des charges (SI − SF)' : 'Production stockée (SF − SI)', variation,
        kind === 'supplies' ? 'Soustrais le stock final du stock initial.' : 'Soustrais le stock initial du stock final.', { signed: true })] : []),
      ...(id === 'S02' ? [amount('consumption', 'Charge consommée', scenario.operations[0].net + variation,
        'Ajoute la variation signée au montant HT des achats stockés.')] : []),
      ...(level === 2 ? [choice(`${code}-side`, 'Sens du solde du compte de variation',
        (kind === 'supplies' ? variation : -variation) > 0 ? 'debit' : variation === 0 ? 'zero' : 'credit',
        options([['debit', 'Débiteur'], ['credit', 'Créditeur'], ['zero', 'Nul']]),
        'Additionne les mouvements du compte de variation dans chaque colonne. Le côté le plus élevé indique le sens du solde.')] : []),
    ]);
  });
  return {
    task: 'Les coûts unitaires figurent sur les fiches d’inventaire. Applique l’inventaire intermittent. Une valeur de stock nulle ne donne aucune ligne à enregistrer pour cette valeur.',
    hint: 'Crédite le compte de stock pour annuler l’ouverture, puis débite-le pour reprendre la valeur finale. Utilise le compte de variation adapté à sa nature.',
    tables, groups, journals: id === 'S01' ? [] : journalOf(book, 'closing').filter(entry => entry.kind.startsWith('stock-')), book,
  };
}

function taxExercise(id, scenario, ctx) {
  const { level, draw, make, farm } = ctx;
  const mode = ctx.seed % 3;
  const rate = 550;
  const purchases = [
    make('02-02', 'ac-1', 'purchase', 'Engrais de la campagne', { account: '60111', net: draw(230, 930), rate: 2000, immediate: level === 0 }),
  ];
  if (level) purchases.push(make('04-02', 'im-1', 'asset', farm.equipment, {
    account: '215', net: draw(1900, 3100), rate: 2000, immediate: level === 1,
    serviceDate: `${scenario.period.start.slice(0, 4)}-04-02`, years: 5,
  }));
  const deduction = purchases.reduce((sum, item) => sum + invoiceAmounts(item.net, item.rate).vat, 0);
  const exact = roundRatio(deduction, 10_000, rate);
  const sales = [
    make('09-13', 've-1', 'sale', `Vente de ${farm.product}`,
      { net: mode === 0 ? exact : mode === 1 ? exact * 2 : roundRatio(exact, 1, 3), rate, immediate: !level }),
  ];
  if (level === 2 && mode !== 0) sales.push(make('10-10', 've-2', 'sale', `Vente de ${farm.stored}`, {
    net: mode === 1 ? draw(850, 1500) : draw(20, 130), rate: 550, immediate: true,
  }));
  scenario.operations = [...purchases, ...sales];
  const book = buildPeriod(scenario);
  const { tax } = book;
  return {
    task: 'Calcule les soldes de TVA de la période. Le crédit éventuel est reporté et la dette éventuelle reste due.',
    hint: 'Le compte 44571 se solde au débit. Les comptes 44562 et 44566 se soldent au crédit. Porte l’écart seulement s’il existe.',
    tables: [piecesTable(scenario.operations)],
    groups: [group('Position de TVA avant liquidation', [
      amount('tax-collect', 'TVA collectée', tax.collected, 'Additionne la TVA des ventes livrées.'),
      amount('tax-ops', 'TVA déductible sur autres achats', tax.operating, 'Additionne la TVA déductible des achats courants.'),
      amount('tax-capital', 'TVA déductible sur immobilisations', tax.capital, 'Isole la TVA déductible du matériel.'),
      amount('tax-net', 'Collectée − déductible', tax.net, 'Retranche les deux montants déductibles de la TVA collectée.', { signed: true,
        propagation: { constant: 0, terms: [['tax-collect', 1], ['tax-ops', -1], ['tax-capital', -1]] } }),
      choice('tax-sense', 'Position de TVA', tax.net > 0 ? 'debt' : tax.net < 0 ? 'credit' : 'even', sense,
        'Le signe de collectée moins déductible détermine la position. Si les montants se compensent, le solde est nul.'),
    ])],
    journals: id === 'T02' ? journalOf(book, 'closing').filter(entry => entry.kind === 'vat') : [], book,
  };
}

function closingExercise(id, scenario, level) {
  const book = buildPeriod(scenario);
  if (id === 'C01') {
    const codes = ['512', ...(level ? ['401'] : []), ...(level === 2 ? ['31111', '68112'] : ['31111'])];
    return {
      task: 'Reporte les mouvements du journal dans les comptes demandés. Saisis zéro sur le côté inutilisé de chaque mouvement.',
      hint: 'Conserve la date, la pièce et le sens des lignes. Le solde signé vaut débits moins crédits.',
      tables: [journalTable(book.journal)], groups: ledgerGroups(book.ledger, codes), book,
    };
  }
  return {
    task: 'Construis la balance de clôture à partir du grand livre. Présente un seul côté de solde par compte et contrôle les totaux.',
    hint: 'Les deux totaux de mouvements doivent être égaux. Les deux totaux de soldes doivent également être égaux.',
    tables: [ledgerTable(book.ledger)], groups: [balanceGroup(book.balance)], book,
  };
}

export function linkedExercise(id, { random, level, seed }) {
  const farm = random.pick(farmTypes);
  const period = periodIn(2032);
  const make = (...args) => piece(period, ...args);
  const draw = (min, max) => euros(random.int(min, max)) + (level ? random.int(1, 99) : 0);
  const scenario = id.startsWith('C') ? annualScenario(farm, random, level) : {
    farm, period, hypotheses: periodAssumptions, opening: [bank(draw(14000, 18500))], existingAssets: [], stocks: [], operations: [],
  };
  const ctx = { farm, period, random, level, seed, make, draw };
  let result;
  if (id.startsWith('J')) result = trade(id, scenario, ctx);
  if (id.startsWith('I')) result = assetExercise(id, scenario, ctx);
  if (id.startsWith('S')) result = stocksExercise(id, scenario, ctx);
  if (id.startsWith('T')) result = taxExercise(id, scenario, ctx);
  if (id.startsWith('C')) result = closingExercise(id, scenario, level);
  const { task, hint, tables, groups, journals, book } = result;
  const convention = id === 'I04' ? periodAssumptions[4] : id.startsWith('T') ? periodAssumptions[2] : '';
  const closingDate = journals?.some(entry => entry.phase === 'closing') ? `Date des opérations diverses ${dateText(book.period.end)}.` : '';
  return { context: [`${farm.name}. ${task}`, vatAssumptions, convention, closingDate].filter(Boolean).join(' '),
    hint, tables, groups, journals, data: { scenario, book } };
}
