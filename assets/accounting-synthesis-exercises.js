import { analyseBook } from './accounting-analytic.js';
import { annualDepreciationMinimum, decliningSchedule } from './accounting-declining.js';
import { baRegime, breakEven, constantLoanPayment, loanSchedule, renewal, vatReconciliation } from './accounting-financial-methods.js';
import { accounts, creditLine, debitLine, firstPeriod, money, straightLine } from './accounting-model.js';
import { buildPeriod, deriveBalance, deriveLedger } from './accounting-period.js';
import { amount, choice, facts, group, options } from './accounting-practice.js';
import { euros, farmTypes, generateAnnualCase, projectScenario } from './accounting-scenarios.js';
import { accountingStatements, balanceFromAnnexes, incomeCategory, incomeLabels, incomeStatement, indicators, nextOpening } from './accounting-synthesis.js';
import { analyticTables, balanceGroups, balancesTable, debtGroup, debtTables, financeGroup, incomeGroups, loanFacts, marginGroup,
  ratioGroup, sigGroup, signed, structureGroup } from './accounting-synthesis-practice.js';

const table = (title, headers, rows) => ({ title, headers, rows, layout: 'statement' });
const displayFacts = (caption, rows) => facts(caption, ['Élément', 'Valeur'], rows);
const noInformation = options([['yes', 'Calculable'], ['no', 'Informations insuffisantes']]);
const rowBalance = (account, value, label = accounts[account]) => ({ account, label, debitBalance: Math.max(value, 0), creditBalance: Math.max(-value, 0) });
const formatRate = value => `${(value / 100).toLocaleString('fr-FR')} %`;
const monthText = new Intl.DateTimeFormat('fr-FR', { month: 'long', timeZone: 'UTC' });
const amountCol = (id, label, answer, why, unit) => amount(id, label, answer, why, unit ? { unit } : {});
const integer = (id, label, answer, why, unit) => ({ kind: 'integer', id, label, answer, why, unit });
const farmFor = random => random.pick(farmTypes).id;

function priorManagementBalance(annual) {
  const other = generateAnnualCase((annual.seed + 104729) >>> 0, annual.level, annual.type, 2).scenario;
  const year = Number(annual.scenario.period.start.slice(0, 4)) - 1;
  const offset = year - Number(other.period.start.slice(0, 4));
  const convert = date => `${Number(date.slice(0, 4)) + offset}${date.slice(4)}`;
  const shift = item => ({
    ...item, ...(item.date ? { date: convert(item.date) } : {}), ...(item.serviceDate ? { serviceDate: convert(item.serviceDate) } : {}),
  });
  const period = { start: convert(other.period.start), end: convert(other.period.end) };
  const prior = buildPeriod({ ...other, period, operations: other.operations.map(shift), existingAssets: other.existingAssets.map(shift) });
  return prior.balance.rows.filter(row => /^[67]/.test(row.account));
}

function decliningExercise(id, random, level) {
  const gross = euros(random.int(5400, 36000)) + random.int(0, 99);
  const years = id === 'A08' ? random.pick(level ? [5, 6, 8, 10, 12] : [5, 6]) :
    random.pick(level === 0 ? [4, 5] : level === 1 ? [3, 5, 6, 7] : [6, 7, 9, 10, 15]);
  const month = id === 'A08' ? 1 : random.pick(level === 0 ? [1] : level === 1 ? [1, 4, 9] : [3, 6, 9, 12]);
  const acquisition = `2026-${String(month).padStart(2, '0')}-${month === 1 ? '01' : random.pick(['04', '14', '19', '26'])}`;
  const plan = decliningSchedule({ gross, years, acquisition });
  const months = monthText.format(new Date(`${acquisition}T00:00:00Z`));
  const tables = [displayFacts('Fiche d’immobilisation', [['Matériel', 'Trieuse agricole neuve dédiée à la production, entreprise au réel'],
    ['Coût HT amortissable', money(gross)], ['Acquisition et mise en service', acquisition], ['Durée', `${years} ans`],
    ['Clôture', '31 décembre, exercices de douze mois'], ['Valeur résiduelle finale', '0 €']])];
  const basics = group('Première annuité', [
    amountCol('a-rate-linear', 'Taux linéaire', plan.linearRate, 'Divise 100 par la durée.', '%'),
    amountCol('a-factor', 'Coefficient', plan.coefficient, '1,25 pour 3–4 ans, 1,75 pour 5–6 ans, 2,25 pour 7–15 ans.', '×'),
    amountCol('a-rate', 'Taux dégressif', plan.decliningRate, 'Multiplie le taux linéaire exact par le coefficient.', '%'),
    integer('a-months', 'Mois d’acquisition à décembre', plan.months, `Compte le mois de ${months} entier, puis les mois suivants.`, 'mois'),
    amount('a-first', 'Première annuité dégressive', plan.rows[0].annual, 'Prix × (coefficient ÷ durée) × mois ÷ 12. Arrondis uniquement à la fin.'),
  ]);
  const schedule = [table('Plan dégressif fiscal', ['Clôture', 'Annuité', 'Valeur fiscale restant à amortir', ...(level ? ['Méthode'] : [])],
    plan.rows.map(row => ({ label: String(row.year), cells: [
      amount(`a-deg-${row.year}`, 'Annuité', row.annual, row.method === 'linear' ?
        'La valeur restante divisée par les années restantes est supérieure à l’annuité dégressive.' :
        'Applique le taux exact à la base restante. La première annuité est proratisée par mois.'),
      amount(`a-deg-net-${row.year}`, 'Valeur fiscale restante', row.net, 'Retranche l’annuité de la base au début de la période.'),
      ...(level ? [choice(`a-method-${row.year}`, 'Méthode retenue', row.method,
        options([['declining', 'Dégressif'], ['linear', 'Linéaire sur le reliquat']]), 'À égalité, le scénario conserve le mode dégressif.')] : []),
    ] }))), table('Plan linéaire comparatif (30/360 inclusif)', ['Clôture', 'Annuité', 'Valeur nette'],
    plan.comparison.map(row => ({ label: String(row.year), cells: [
      amount(`a-lin-${row.year}`, 'Annuité', row.annual, 'Calcule le cumul linéaire à la clôture, puis retire le cumul précédent.'),
      amount(`a-lin-net-${row.year}`, 'Valeur nette', row.net, 'Coût d’entrée − amortissements cumulés.'),
    ] }))),
  group('Bascule', [integer('a-switch', 'Premier exercice au linéaire sur le reliquat', plan.switchYear,
    'Repère la première clôture après N où le quotient de la valeur restante par la durée restante est supérieur à l’annuité dégressive.', 'année')])];
  const hint = 'Le dégressif fiscal commence au premier jour du mois d’achat. Le linéaire comparatif commence à la mise en service selon la convention de l’énoncé.';
  if (id === 'A06') return { data: plan, context: 'Utilise les taux non arrondis dans les calculs. Saisis les taux et l’annuité à deux décimales.',
    tables, hint, groups: [basics] };
  if (id === 'A07') return { data: plan, context: 'Calcule au centime les deux plans. Le linéaire comparatif suit la convention 30/360 de ce module. Le plan fiscal suppose le dégressif théorique intégral.', tables, hint, groups: [basics, ...schedule] };
  const index = random.int(1, Math.min(3, years - 1));
  const row = plan.rows[index];
  const linearCumulative = plan.comparison[index].cumulative;
  const alreadyPractised = plan.rows[index - 1].cumulative;
  const minimum = Math.max(0, linearCumulative - alreadyPractised);
  const chosen = Math.max(0, minimum + random.pick([-100, 0, Math.floor((row.annual - minimum) / 2), row.annual - minimum + 100]));
  const test = annualDepreciationMinimum({ linearCumulative, alreadyPractised, theoretical: row.annual, chosen });
  tables.push(displayFacts('Annuité proposée', [['Clôture à contrôler', row.year],
    ['Situation antérieure', 'Le plan dégressif théorique a été intégralement pratiqué jusqu’à la clôture précédente'], ['Annuité proposée', money(chosen)]]));
  return { data: { plan, test, chosen, index }, tables, hint, context: 'Calcule les deux plans puis apprécie la modulation à la clôture demandée. Dans ce cas, achat et mise en service au 1er janvier fixent aussi le départ du minimum linéaire.',
    groups: [...schedule, group('Contrôle du minimum fiscal cumulé', [
      amount('a-min-cumul', 'Minimum linéaire à la clôture', linearCumulative, 'Cumule les annuités linéaires jusqu’à la clôture demandée.'),
      amount('a-min-year', 'Minimum annuel nécessaire', test.minimum, 'Maximum entre zéro et le minimum cumulé diminué des amortissements effectivement pratiqués.'),
      amount('a-practised', 'Cumul effectivement pratiqué après le choix', test.cumulative, 'Cumul déjà pratiqué + annuité proposée.'),
      choice('a-compliant', 'Annuité proposée conforme', test.compliant ? 'yes' : 'no', options([['yes', 'Oui'], ['no', 'Non']]),
        test.compliant ? 'Le cumul atteint le minimum et le choix reste dans la limite de l’annuité théorique du cas.' :
          test.sufficient ? 'L’annuité dépasse le plafond du cas, sans rattrapage antérieur à intégrer.' : 'Le cumul après choix reste inférieur au minimum linéaire.'),
    ])] };
}

function investmentExercise(random, level) {
  const input = { price: euros(random.int(23400, 39000)), rate: 2000, tradeIn: euros(random.int(3200, 5500)),
    oldGross: euros(random.int(7500, 11000)), oldDepreciation: euros(random.int(3800, 7100)), principal: euros(random.int(9800, 15900)) + random.int(0, 99) };
  const years = random.int(3, 5 + level);
  const rate = random.int(265, 530);
  const terms = { principal: input.principal, years, rate };
  const regular = level === 1 ? null : constantLoanPayment(terms);
  const plan = loanSchedule({ ...terms, payment: regular });
  const loanMethod = [
    'L’annuité contractuelle hors assurance est fournie. Calcule le principal par différence avec les intérêts de chaque échéance.',
    'Le prêt amortit un principal constant, obtenu par division par la durée.',
    'Calcule l’annuité constante hors assurance. Utilise capital × t ÷ [1 − (1 + t)⁻ⁿ], avec t en taux décimal et n en années.',
  ][level];
  const result = renewal(input);
  const fee = level === 2 ? euros(random.int(180, 400)) : 0;
  const annualInsurance = level === 2 ? euros(random.int(118, 250)) : 0;
  const date = level ? '2026-09-16' : '2026-01-01';
  const usage = 5 + level;
  const depreciation = straightLine({ gross: input.price, years: usage, days: firstPeriod(date).days });
  const first = depreciation.rows[0].annual;
  const dr = debitLine;
  const cr = creditLine;
  const entry = (ref, title, lines, why) => ({ id: ref.toLowerCase(), reference: ref, title, date, lines, why });
  const journals = [
    entry('IM-A', 'Facture du matériel neuf', [dr('215', input.price), dr('44562', result.purchase.vat), cr('404', result.purchase.total)], 'Acquisition au coût HT, TVA récupérable et dette envers le concessionnaire.'),
    entry('IM-R', 'Facture de cession du matériel repris', [dr('462', result.sale.total), cr('757', input.tradeIn), cr('44571', result.sale.vat)], 'Cession ordinaire, produit HT et TVA collectée sur la reprise.'),
    entry('IM-S', 'Sortie du matériel repris', [dr('2815', input.oldDepreciation), dr('657', result.netBookValue), cr('215', input.oldGross)], 'Solde la valeur brute et le cumul. La valeur nette est la charge de sortie.'),
    entry('IM-C', 'Compensation, prêt direct et règlement', [dr('404', result.purchase.total), cr('462', result.sale.total),
      cr('164', input.principal), cr('512', result.cash)], 'Solde du fournisseur par compensation, versement direct du prêteur et complément bancaire.'),
  ];
  journals.push({ ...entry('IM-D', 'Dotation du nouveau bien', [dr('68112', first), cr('2815', first)], 'Dotation linéaire à partir de la date de mise en service.'), date: '2026-12-31' });
  if (fee) journals.push(entry('IM-F', 'Frais de dossier payés séparément', [dr('627', fee), cr('512', fee)],
    'Le cas enregistre les frais bancaires sans TVA le jour du renouvellement.'));
  return { data: { input, plan, result, date, first, depreciation, fee, annualInsurance, regular, rate, years }, journals,
    context: `Le prêt est versé directement au concessionnaire et sa première période est une année pleine. ${loanMethod} La dernière échéance solde le reliquat. L’assurance et les frais sont suivis séparément. TVA intégralement récupérable sur l’achat et collectée sur la cession. Les factures sont compensées par accord.`,
    hint: 'Calcule les intérêts sur le principal avant paiement. Compense ensuite la reprise TTC et déduis le prêt du montant TTC au concessionnaire.',
    tables: [displayFacts('Factures et conditions du prêt', [
      ['Date des factures et mise en service', date], ['Achat HT', money(input.price)], ['Reprise HT', money(input.tradeIn)],
      ['TVA sur les deux factures', formatRate(input.rate)], ['Ancien matériel brut', money(input.oldGross)], ['Amortissements avant la cession', money(input.oldDepreciation)],
      ['Principal du prêt', money(input.principal)], ['Taux du prêt', formatRate(rate)], ['Durée du prêt', `${years} ans`],
      ...(level === 0 ? [['Annuité contractuelle hors assurance', money(regular)]] : []),
      ['Frais bancaires payés au départ', money(fee)], ['Assurance annuelle à payer à chaque échéance', money(annualInsurance)],
      ['Durée de vie du nouveau matériel', `${usage} ans, valeur résiduelle nulle, 30/360 inclusif`],
    ])],
    groups: [
      ...(level === 2 ? [group('Annuité de référence', [amount('i-payment', 'Annuité constante hors assurance', regular,
        'Calcule avec le taux décimal annuel et arrondis l’annuité au centime.')])] : []),
      table('Tableau du remboursement', ['Échéance', 'Annuité', 'Principal remboursé', 'Intérêts', 'Capital restant dû'],
      plan.rows.map(row => ({ label: `N+${row.year}`, cells: [
        amount(`i-ann-${row.year}`, 'Annuité', row.payment, 'Principal + intérêts.'),
        amount(`i-cap-${row.year}`, 'Principal remboursé', row.principal, row.year === years
          ? 'Rembourse tout le capital encore dû avant la dernière échéance.' : regular === null
            ? 'Principal initial ÷ durée, tronqué au centime.' : 'Annuité constante hors assurance − intérêts de l’échéance.'),
        amount(`i-int-${row.year}`, 'Intérêts', row.interest, 'Capital avant l’échéance × taux.'),
        amount(`i-res-${row.year}`, 'Capital restant dû', row.remaining, 'Capital avant l’échéance − principal remboursé.'),
      ] }))), group('Investissement et financement', [
      amount('i-total', 'Coût des intérêts', plan.interests, 'Additionne uniquement les intérêts de l’échéancier.'),
      amount('i-credit-cost', 'Coût total du crédit', plan.interests + fee + annualInsurance * years,
        'Intérêts + frais de dossier + assurance multipliée par le nombre d’échéances.'),
      amount('i-tva-achat', 'TVA déductible sur le neuf', result.purchase.vat, 'Applique le taux au coût HT neuf.'),
      amount('i-tva-vente', 'TVA collectée sur la reprise', result.sale.vat, 'Applique le taux au prix HT de reprise.'),
      amount('i-cash', 'Reste à payer', result.cash, 'Achat TTC − reprise TTC − prêt versé au concessionnaire.'),
      amount('i-old-vnc', 'Valeur nette du bien sorti', result.netBookValue, 'Brut − amortissements cumulés.'),
      signed('i-cess', 'Résultat comptable de cession', result.disposalResult, 'Prix de reprise HT − valeur nette comptable.'),
    ]), table('Plan d’amortissement du nouveau matériel', ['Exercice', 'Dotation', 'Cumul', 'Valeur nette'],
      depreciation.rows.map(row => ({ label: `Exercice ${row.year} · ${row.days} j`, cells: [
        amount(`i-dot-${row.year}`, 'Dotation', row.annual, 'Calcul linéaire en 30/360 inclusif depuis la mise en service.'),
        amount(`i-depr-${row.year}`, 'Cumul', row.cumulative, 'Ajoute la dotation au cumul précédent.'),
        amount(`i-net-${row.year}`, 'Valeur nette', row.net, 'Valeur brute − cumul des amortissements.'),
      ] })))],
  };
}

export function comparisonExercise(annual, analysis, working = null) {
  const { scenario, level } = annual;
  const forecast = projectScenario(scenario);
  const rubric = [
    'Indique une force et une fragilité en les reliant chacune à un montant, une échéance ou une donnée du dossier.',
    'Compare les effets sur le résultat, la trésorerie et le travail avant de retenir une option.',
    'Justifie les conditions de mise en œuvre. Un test limité, un report ou un lancement peuvent se défendre avec des hypothèses différentes.',
    'Précise les informations à obtenir et la période sur laquelle vérifier le besoin de financement.',
  ];
  if (!forecast) return { context: 'L’historique disponible décrit une seule campagne. Appuie ton diagnostic sur les indicateurs fournis.',
    rubric: [rubric[0], rubric[3]], tables: [displayFacts('Indicateurs disponibles', [['EBE', money(analysis.sig.ebe)],
      ['Résultat', money(analysis.income.result)], ['Trésorerie nette', money(analysis.finance.cash)]])], groups: [
      group('Informations nécessaires', [choice('diag-missing', 'Pour comparer les productions', 'no', noInformation,
        'Il manque une affectation documentée des produits et des charges aux ateliers.')])],
    reflection: 'Quels montants expliquent la situation observée ? Quelle information demanderais-tu avant de proposer une évolution ?' };
  const predicted = accountingStatements(buildPeriod(forecast).balance);
  const base = working ?? analysis;
  const project = scenario.project;
  const deltas = [
    ['result', 'Résultat', base.income.result, predicted.income.result - analysis.income.result],
    ['ebe', 'EBE', base.sig.ebe, predicted.sig.ebe - analysis.sig.ebe],
    ['cash', 'Trésorerie nette', base.finance.cash, predicted.finance.cash - analysis.finance.cash],
    ['debt', 'Total des dettes (TVA et découvert compris)', base.balance.debt, predicted.balance.debt - analysis.balance.debt],
    ['loans', 'Dettes financières', base.balance.financialDebt, predicted.balance.financialDebt - analysis.balance.financialDebt],
  ];
  return {
    data: { project, forecast: predicted, deltas }, rubric,
    reflection: 'Préconise le maintien ou un changement. Relie ta décision à deux indicateurs, à un risque de campagne et à une information à vérifier.',
    context: 'Compare le maintien de la situation et l’agrandissement de l’atelier principal. Selon l’hypothèse, le client paie tout ou partie en N. Les stocks demeurent inchangés. La TVA est liquidée en clôture, puis réglée ou reportée après la clôture. Le découvert et la TVA à payer entrent dans le total des dettes.',
    hint: 'Un produit peut améliorer le résultat sans être encaissé intégralement. Compare séparément le résultat et les flux de banque.',
    tables: [displayFacts('Projet d’agrandissement de l’atelier principal', [
      ['Surface en plus', `${project.extraArea} m²`], ['Ventes en plus', `${project.extraQuantity} lots à ${money(scenario.analytic.workshops[0].price)} HT · TVA 5,5 %`],
      ['Encaissement en N', `${project.paidShare * 20} % du TTC`], ['Intrants payés en N', `${money(project.extraCost)} HT · TVA 20 %`],
      ['Emprunt nouveau', 'Aucun'], ['Temps de travail supplémentaire', `${project.extraHours} h`],
    ])],
    groups: [table('Comparaison des deux options', ['Indicateur', 'Maintien', 'Projet', 'Écart projet − maintien'],
      deltas.slice(0, level ? 5 : 3).map(([key, label, initial, delta]) => ({ label, cells: [
        money(initial), signed(`diag-${key}`, 'Projet', initial + delta, 'Ajoute l’effet des opérations prévues à la valeur de maintien.'),
        signed(`diag-${key}-delta`, 'Écart', delta, 'Valeur projet moins valeur de maintien.'),
      ] })))],
  };
}

function partialBalance(book, level, opening) {
  const management = book.balance.rows.filter(row => /^[67]/.test(row.account));
  const netFixed = level === 2 ? [{ account: '215', label: accounts['215'], net: book.assets.filter(asset => asset.account === '215').reduce((n, asset) => n + asset.net, 0) }] : [];
  const excluded = new Set(['101', '108', ...(netFixed.length ? ['215', '2815'] : [])]);
  const annex = book.balance.rows.filter(row => !/^[67]/.test(row.account) && !excluded.has(row.account) && (row.debitBalance || row.creditBalance));
  const partial = management.concat(level && book.ownerBalance ? [rowBalance('108', book.ownerBalance)] : []);
  const result = balanceFromAnnexes(partial, { rows: annex, netFixed, missingCapital: true });
  return {
    data: { partial, annex, netFixed, result },
    context: `Tous les postes manquants figurent dans les annexes, sauf le capital. ${partial.some(row => row.account === '108') ?
      'Le compte 108 reste ouvert dans ce dossier.' : 'Le compte 108 est soldé dans ce dossier.'} Retrouve le capital et les totaux.`,
    tables: [balancesTable(partial, 'Balance partielle'), balancesTable(annex, 'Annexes · Soldes de patrimoine et de tiers'),
      ...(netFixed.length ? [displayFacts('Annexe · Immobilisations à valeur nette seule', netFixed.map(item => [item.label, money(item.net)]))] : []),
      facts('Annexe · Registre des immobilisations', ['Bien', 'Mise en service', 'Durée', 'Coût brut', 'Amortissements cumulés'],
        book.assets.filter(asset => !netFixed.some(item => item.account === asset.account)).map(asset =>
          [asset.label, asset.serviceDate ?? '—', asset.years ? `${asset.years} ans` : 'Durée non limitée', money(asset.gross), money(asset.cumulative)])),
      facts('Annexe · Inventaires', ['Stock', 'Début', 'Fin'], book.stocks.map(stock => [stock.label, money(stock.initial), money(stock.final)])),
      ...(book.loans.length ? [facts('Annexe · Prêts et règlements', ['Pièce', 'Principal remboursé en N', 'Intérêts N', 'Capital restant dû'],
        book.loans.map(loan => [loan.id.toUpperCase(), money(loan.total - loan.remaining), money(loan.interest), money(loan.remaining)]))] : []),
    ], groups: balanceGroups(result.balance, opening),
  };
}

function fiscalExercise(random, level) {
  const target = random.pick([110000, 152000, 430000]);
  const receipts = Array.from({ length: 3 }, () => euros(random.int(target - 7500, target + 7500)));
  const missing = level === 2 && random.int(0, 2) === 0;
  const { average, regime } = baRegime({ year: 2026, receipts, soleTrader: true, noSpecialRule: true, noOption: true });
  return { tables: [displayFacts('Régime BA · Exploitant individuel établi, sans option ni cas particulier', [
    ['Année d’imposition', '2026'], ['Recettes fiscales N−3', missing ? 'Non fournies' : money(receipts[0])],
    ['Recettes fiscales N−2', money(receipts[1])], ['Recettes fiscales N−1', money(receipts[2])],
    ['Barème 2026', 'Micro-BA jusqu’à 129 200 €, réel simplifié jusqu’à 421 000 €, puis réel normal'],
  ])], groups: [group('Régime d’imposition des bénéfices agricoles', [
    ...(!missing ? [amount('ba-mean', 'Moyenne des recettes retenues', average, 'Moyenne des trois années civiles précédentes.')] : []),
    choice('ba-regime', 'Régime de plein droit', missing ? 'missing' : regime,
      options([['micro', 'Micro-BA'], ['simplified', 'Réel simplifié'], ['normal', 'Réel normal'], ['missing', 'Informations insuffisantes']]),
      missing ? 'Les recettes de N−3 sont nécessaires. Le statut et l’absence d’option sont fournis.' :
        'Compare la moyenne exacte des trois exercices précédents au barème fiscal de 2026.'),
  ])], fiscal: { receipts: missing ? receipts.slice(1) : receipts, regime: missing ? null : regime, year: 2026 } };
}

export function synthesisExercise(id, { random, level, seed }) {
  if (['A06', 'A07', 'A08'].includes(id)) return decliningExercise(id, random, level);
  if (id === 'I05') return investmentExercise(random, level);
  const annual = generateAnnualCase(seed, level, farmFor(random), 2);
  const { solution: book, scenario } = annual;
  const analysis = accountingStatements(book.balance);
  const { income, balance, sig, finance } = analysis;
  const incomeInput = book.balance.rows.filter(row => /^[67]/.test(row.account));
  const opening = accountingStatements(deriveBalance(deriveLedger(book.journal.slice(0, 1)))).balance;
  const context = `${scenario.farm.name} · ${scenario.period.start.slice(0, 4)}. Soldes en euros. Saisis les montants signés au centime et les taux à deux décimales.`;
  const exercise = { data: { balance: book.balance, farm: annual.type }, context, tables: [balancesTable(book.balance.rows)],
    hint: 'Utilise les soldes nets débit/crédit. Vérifie les totaux et distingue les documents servant à chaque calcul.' };
  const incomeFacts = balancesTable(incomeInput, 'Balance partielle · Comptes de gestion');
  const managementFacts = displayFacts('Sous-totaux comptables', [
    ...[...'ABCDEFHIJKLMNPQ'].map(key => [`${key} · ${incomeLabels[key]}`, money(income.groups[key].total)]),
  ]);
  if (id === 'CR01') {
    const categories = options([...'ABCDEFHIJKLMNPQ'].map(key => [key, `${key} · ${incomeLabels[key]}`]).concat([['bilan', 'Bilan']]));
    const sample = book.balance.rows.filter(row => row.debitBalance || row.creditBalance)
      .filter(row => level || incomeCategory(row.account) || ['101', '164', '215'].includes(row.account));
    return { ...exercise, groups: [group('Classement des soldes', sample.map(row => choice(`cr-c-${row.account}`, `${row.account} · ${row.label}`,
      incomeCategory(row.account) ?? 'bilan', categories, 'Repère le poste selon la nature du compte. Préserve le signe du solde.')))] };
  }
  if (id === 'CR02') {
    const prior = level ? priorManagementBalance(annual) : null;
    return { ...exercise, data: { ...exercise.data, prior }, tables: [incomeFacts,
      ...(prior ? [balancesTable(prior, 'Historique fictif fourni · Soldes de gestion N−1')] : [])],
      groups: incomeGroups(income, prior ? incomeStatement(prior) : null) };
  }
  if (id === 'CR03') {
    const error = income.groups.A.variation === 0 ? euros(random.int(80, 460)) : -2 * income.groups.A.variation;
    return { ...exercise, data: { ...exercise.data, error },
      context: `${context} Le brouillon affiche ${money(income.charges + error)} de charges. L’écart provient du poste des achats et variations.`,
      tables: [incomeFacts], groups: [group('Compte de résultat à rectifier', [
        signed('cr-anomaly', 'Écart du brouillon sur les charges', error, 'Soustrais le total correct du total indiqué.'),
        signed('cr-charges', 'Charges corrigées', income.charges, 'Additionne les soldes signés des classes de charges.'),
        signed('cr-products', 'Total des produits', income.products, 'Additionne les soldes créditeurs moins débiteurs des comptes de produits.'),
        signed('cr-result', 'Résultat corrigé', income.result, 'Total des produits − total des charges.'),
      ])] };
  }
  if (id === 'BC01') return { ...exercise, groups: balanceGroups(balance) };
  if (id === 'BC02') return { ...exercise,
    context: `${context} Les postes d’ouverture reprennent la clôture N−1 après affectation du résultat antérieur. Compare-les avec les postes de clôture N.`,
    groups: [...balanceGroups(balance, opening), group('Évolution et ouverture N+1', [
    signed('bc-delta-equity', 'Variation des capitaux propres', balance.equity - opening.equity, 'Capitaux propres à la clôture − capitaux propres à l’ouverture.'),
    signed('bc-delta-cash', 'Variation de trésorerie nette', finance.cash - (opening.cashAssets - opening.cashDebts), 'Trésorerie nette à la clôture moins trésorerie nette à l’ouverture.'),
    signed('bc-next', 'Capital après affectation intégrale du résultat', nextOpening(balance).capital, 'Capital + solde éventuel du 108 + résultat. Les subventions inscrites en capitaux propres restent distinctes.'),
  ])] };
  if (id === 'BC03') return { ...exercise, ...partialBalance(book, level, opening) };
  const sigKeys = {
    SIG01: ['sales', 'commercialMargin', 'production', 'external', 'valueAdded'],
    SIG02: ['production', 'external', 'valueAdded', 'ebe', 'operating'],
  };
  if (id.startsWith('SIG')) return { ...exercise, tables: [incomeFacts, ...(level === 0 ? [managementFacts] : [])],
    groups: [sigGroup(sig, sigKeys[id])] };
  if (id === 'M03') {
    const volume = random.int(320, 900);
    const sales = volume * euros(random.int(12, 24));
    const variable = volume * euros(random.int(5, level === 2 ? 25 : 10));
    const fixed = euros(random.int(900, 2600));
    const result = breakEven({ volume, sales, variable, fixed });
    return { ...exercise, data: { volume, sales, variable, fixed, result },
      context: 'Atelier à produit unique, prix et coût variable unitaire constants. Tout est vendu. Les frais fixes annoncés couvrent le périmètre de l’activité.',
      tables: [displayFacts('Campagne de conditionnement', [['Lots vendus', volume], ['Chiffre d’affaires HT', money(sales)], ['Charges variables', money(variable)], ['Charges fixes', money(fixed)]])],
      groups: [group('Coût de production et seuil', [
        signed('m-contribution', 'Marge sur coût variable', result.contribution, 'Chiffre d’affaires − charges variables.'),
        amount('m-cost', 'Coût par lot', result.costPerUnit, '(Charges variables + charges fixes) ÷ volume.', { unit: '€/lot' }),
        result.breakEvenSales === null ? choice('m-break-missing', 'Seuil de rentabilité', 'no',
          options([['yes', 'Atteint avec un volume supérieur'], ['no', 'Aucun seuil atteignable dans le modèle']]),
          'La contribution est nulle ou négative. Aucun niveau de ventes ne couvre les charges fixes dans ce modèle.') :
          amount('m-break', 'Seuil de rentabilité en chiffre d’affaires', result.breakEvenSales, 'Charges fixes ÷ taux de marge sur coût variable.'),
      ])] };
  }
  if (id.startsWith('M')) {
    const margins = analyseBook(book, scenario.analytic);
    const order = property => Math.sign(margins.byWorkshop[0][property] - margins.byWorkshop[1][property]);
    const alternatives = options([['1', margins.byWorkshop[0].label], ['-1', margins.byWorkshop[1].label], ['0', 'Marges égales']]);
    const comparison = group('Comparer les productions', [
      choice('m-compare-total', 'Meilleure marge brute totale', String(order('margin')), alternatives, 'Compare les montants globaux calculés par atelier.'),
      choice('m-compare-surface', 'Meilleure marge par surface', String(order('perM2')), alternatives, 'Compare les marges par m². L’atelier en tête peut changer.'),
    ]);
    return { ...exercise, data: { ...exercise.data, margins }, context: `${context} ${scenario.hypotheses.slice(-2).join(' ')}`,
      tables: analyticTables(margins), groups: [marginGroup(margins, id === 'M02' ? Math.max(level, 1) : level, id === 'M01'),
        ...(id === 'M02' ? [comparison] : []),
        ...(id === 'M04' ? [structureGroup(margins)] : [])] };
  }
  if (id === 'FIN01') return { ...exercise, tables: [...exercise.tables, displayFacts('Rappel de synthèse', [['Résultat N', money(income.result)]])],
    groups: [financeGroup(finance, ['stableUses', 'stableResources', 'workingCapital'])] };
  if (id === 'FIN02') return { ...exercise, tables: [...exercise.tables, displayFacts('Rappel de synthèse', [['Résultat N', money(income.result)]])],
    groups: [financeGroup(finance, ['workingCapital', 'operatingNeed', 'otherNeed', 'need', 'cash'])] };
  if (id === 'D01') return { ...exercise, ...comparisonExercise(annual, analysis) };
  if (id === 'T03') {
    const sales = scenario.operations.filter(piece => piece.kind === 'sale');
    const values = { sales, equipment: book.tax.capital, operations: book.tax.operating,
      carry: level ? euros(random.int(30, 600)) : 0, instalments: level === 2 ? euros(random.int(100, 710)) : 0 };
    const vat = vatReconciliation(values);
    return { ...exercise, data: { values, vat }, context: 'Tableau pédagogique de régularisation annuelle. TVA au centime par facture. Un solde positif correspond à une dette, un solde négatif à un crédit.',
      tables: [facts('Ventes taxables de l’exercice', ['Facture', 'Base HT', 'Taux'], sales.map(item => [item.reference, money(item.net), formatRate(item.rate)])),
        displayFacts('Annexe de régularisation', [['TVA déductible sur immobilisations', money(values.equipment)],
          ['TVA déductible sur autres achats', money(values.operations)], ['Crédit antérieur à imputer', money(values.carry)], ['Acomptes versés', money(values.instalments)]])],
      groups: [table('TVA par taux', ['Taux', 'Base taxable', 'TVA collectée'], vat.taxable.map(row => ({ label: formatRate(row.rate), cells: [
        amount(`vat-base-${row.rate}`, 'Base taxable', row.base, 'Additionne les bases HT soumises à ce taux.'),
        amount(`vat-tax-${row.rate}`, 'TVA collectée', row.vat, 'Additionne les montants de TVA calculés et arrondis facture par facture.'),
      ] }))), group('Solde annuel', [
        amount('vat-collected', 'Total collecté', vat.collected, 'Additionne la TVA collectée à chaque taux.'),
        signed('vat-balance', 'Solde après crédit et acomptes', vat.balance, 'TVA collectée − TVA déductible sur les deux catégories − crédit antérieur − acomptes.'),
      ])] };
  }
  const loan = loanFacts(annual);
  const ratios = indicators(balance, finance, sig, loan);
  const financeTables = [...exercise.tables, displayFacts('Rappels du dossier', [['Résultat', money(income.result)],
    ['EBE', money(sig.ebe)], ['CAF calculée selon le cours', money(sig.caf)]]), ...debtTables(loan)];
  if (id === 'FIN03') return { ...exercise, data: { ...exercise.data, loan, ratios }, tables: financeTables,
    context: `${context} Saisis NC lorsqu’un ratio n’est pas calculable avec un dénominateur pertinent.`,
    groups: [debtGroup(ratios), ratioGroup(ratios)] };
  if (id === 'FIN04') {
    const fiscal = fiscalExercise(random, level);
    const margins = analyseBook(book, scenario.analytic);
    return { ...exercise, data: { ...exercise.data, loan, ratios, fiscal: fiscal.fiscal }, tables: [...financeTables, ...analyticTables(margins), ...fiscal.tables,
      displayFacts('Indicateurs à confirmer auprès du formateur', [
        ['CAF/CREN', 'Définition de CREN et convention de calcul du centre'], ['Ratio de solvabilité bancaire', 'Postes et formule du centre'],
        ['Revenu disponible', 'Périmètre des produits, charges et prélèvements à retenir'],
      ])],
      context: `${context} Le dossier fiscal distinct porte sur 2026. Les conventions du centre pour CAF/CREN, revenu disponible et solvabilité bancaire restent à confirmer.`,
      groups: [financeGroup(finance), sigGroup(sig, ['current']), debtGroup(ratios), structureGroup(margins), ...fiscal.groups],
    };
  }
  throw new RangeError('Famille de synthèse inconnue');
}
