import { families } from './accounting-catalog.js';
import { accounts, balanceSections, firstPeriod, generalLedger, invoiceAmounts, invoiceJournal, money, openingBalance, straightLine } from './accounting-model.js';

export const levels = ['Fondamentaux', 'Application', 'Approfondissement'];
export const version = 1;

const farms = [
  ['La Ferme des Fauvettes', 'laitues', 'bottes de blettes', 'irrigation fixe', 'tunnel de culture'],
  ['Les Jardins du Ruisselet', 'fraises', 'barquettes de myrtilles', 'chambre froide', 'désherbeur mécanique'],
  ['Le Verger des Hirondelles', 'poires', 'cageots de prunes', 'trieuse à fruits', 'broyeur à branches'],
  ['La Ferme du Petit Plateau', 'courges', 'bottes de poireaux', 'laveuse de légumes', 'planteuse'],
  ['Les Prés de l’Orme', 'œufs', 'boîtes de six œufs', 'convoyeur à œufs', 'laveuse à œufs'],
];
const classes = ['Capitaux', 'Immobilisations', 'Stocks et en-cours', 'Tiers', 'Financiers', 'Charges', 'Produits'];
const documents = ['Journal', 'Grand livre', 'Balance', 'Bilan', 'Compte de résultat'];
const chain = ['Pièce justificative', 'Journal', 'Grand livre', 'Balance', 'Documents de synthèse'];
const facts = (caption, headers, rows) => ({ caption, headers, rows });
const group = (title, fields) => ({ title, fields });
const choice = (id, label, answer, options, why) => ({ id, label, answer, options, why, kind: 'choice' });
const amount = (id, label, answer, why, extra = {}) => ({ id, label, answer, why, kind: 'money', ...extra });
const integer = (id, label, answer, why, unit) => ({ id, label, answer, why, kind: 'integer', unit });
const options = values => values.map((label, index) => ({ label, value: String(index + 1) }));
const sectionOptions = Object.entries(balanceSections).map(([value, label]) => ({ value, label }));

function randomFor(key) {
  let state = 2166136261;
  for (const character of key) state = Math.imul(state ^ character.codePointAt(0), 16777619);
  const int = (min, max) => {
    state = (state + 0x6d2b79f5) | 0;
    let bits = Math.imul(state ^ state >>> 15, state | 1);
    bits ^= bits + Math.imul(bits ^ bits >>> 7, bits | 61);
    return min + ((bits ^ bits >>> 14) >>> 0) % (max - min + 1);
  };
  const pick = values => values[int(0, values.length - 1)];
  const shuffle = values => {
    const result = [...values];
    for (let index = result.length - 1; index > 0; index--) {
      const other = int(0, index);
      [result[index], result[other]] = [result[other], result[index]];
    }
    return result;
  };
  return { int, pick, shuffle };
}

function fundamentals(id, { farm, random, level }) {
  const [name, crop, product, equipment] = farm;
  if (id === 'F01') {
    const cases = [
      ['le paiement d’un fournisseur par virement', 'Relevé bancaire'],
      [`la somme due par le client pour une livraison de ${crop}`, 'Facture de vente'],
      [`le prix facturé par le fournisseur pour le lot de ${product}`, 'Facture d’achat'],
      ['les recettes encaissées en espèces', 'Relevé de caisse'],
    ];
    const position = random.int(0, 3);
    const selected = cases.filter((_, index) => index === position || (level > 0 && index === (position + 1) % 4));
    const records = ['Facture d’achat', 'Facture de vente', 'Relevé bancaire', 'Relevé de caisse'];
    const stageOptions = options(chain.map((_, index) => `Étape ${index + 1}`));
    const stages = random.shuffle(chain);
    const questions = stages.map((label, index) => choice(`stage-${index}`, label, String(chain.indexOf(label) + 1), stageOptions,
      'Pars de la preuve de l’opération, puis passe de la saisie par date au regroupement par compte et à la synthèse.'));
    const uses = selected.map(([use, record], index) => choice(`evidence-${index}`, `Quel document justifie ${use} ?`, String(records.indexOf(record) + 1), options(records),
      `Le document qui établit cette information est le suivant → ${record}.`));
    if (level === 2) uses.push(choice('closing', 'Où résumer le patrimoine à la clôture ?', '4', options(documents), 'Le bilan présente le patrimoine à une date.'));
    return { context: `L’exploitation « ${name} » rassemble ses justificatifs avant la clôture.`, data: { stages, selected },
      groups: [group('Classer les étapes du circuit simplifié', questions), group('Justifier une opération', uses)] };
  }
  const entries = [
    ['Capital individuel', 1], ['Emprunt restant dû', 1], [equipment, 2], ['Parcelle achetée', 2],
    [`Stock de la ferme à la clôture · ${product}`, 3], ['Stock de cartons', 3], ['Créance client', 4],
    ['Dette fournisseur', 4], ['Avoir en banque', 5], ['Espèces en caisse', 5], ['Entretien courant facturé', 6],
    ['Facture d’électricité consommée', 6], [`Vente de ${crop} produits à la ferme`, 7], ['Recette de travaux agricoles réalisés', 7],
  ];
  const selected = random.shuffle(entries).slice(0, [4, 6, 9][level]);
  const fields = selected.map(([label, number], index) => choice(`class-${index}`, label, String(number),
    options(classes.map((item, i) => `${i + 1} · ${item}`)), `Ce poste relève de la classe ${number} · ${classes[number - 1]}.`));
  const uses = [
    ['Quel document permet de retrouver la date d’une écriture ?', '1', 'Le journal présente les écritures par date.'],
    ['Quel document détaille les mouvements d’un seul compte ?', '2', 'Le grand livre regroupe les écritures par compte.'],
    ['Quel document récapitule les soldes de tous les comptes ?', '3', 'La balance récapitule les totaux et soldes par compte.'],
    ['Quel document montre les biens détenus et les dettes à une date ?', '4', 'Le bilan photographie le patrimoine à une date.'],
    ['Quel document présente les charges et produits de la période ?', '5', 'Le compte de résultat compare les charges et les produits de l’exercice.'],
  ];
  const selectedUses = random.shuffle(uses).slice(0, level === 2 ? 2 : 1);
  return { context: `L’exploitation « ${name} » trie les comptes liés à sa production.`, data: { selected, selectedUses },
    groups: [group('Classes de comptes', fields), group('Choisir un document', selectedUses.map(([label, answer, why], index) =>
      choice(`document-${index}`, label, answer, options(documents), why)))] };
}

function balance(id, { farm, random, level }) {
  const [name, crop, , equipment, second] = farm;
  const value = (min, max) => random.int(min, max) * 10_000 + (level ? random.int(1, 9_999) : 0);
  const items = [
    { label: equipment, section: 'fixed', amount: value(60, 150) },
    { label: 'Avoir en banque', section: 'current', amount: value(15, 60) },
    { label: 'Emprunt bancaire restant dû', section: 'debt', amount: value(15, 43) },
  ];
  if (level >= 1) items.push(
    { label: 'Parcelle achetée', section: 'fixed', amount: value(80, 170) },
    { label: `Créances sur ventes de ${crop}`, section: 'current', amount: value(12, 44) },
    { label: 'Fournisseurs à payer', section: 'debt', amount: value(8, 32) });
  if (level === 2) items.push(
    { label: second, section: 'fixed', amount: value(12, 68) },
    { label: 'Stock de cartons valorisé', section: 'current', amount: value(4, 19) },
    { label: 'Dette envers un fournisseur de matériel', section: 'debt', amount: value(7, 18) });
  const shuffled = random.shuffle(items);
  const totals = openingBalance(items);
  const data = { items: shuffled, totals };
  const context = `Voici l’inventaire d’ouverture de « ${name} ». Le capital individuel est la seule composante des capitaux propres. Les biens sont repris à leur valeur d’ouverture, sans amortissements à déduire dans ce cas.`;
  const tables = [facts('Inventaire d’ouverture', ['Élément', 'Montant'], shuffled.map(item => [item.label, money(item.amount)]))];
  const fields = [amount('fixed', 'Sous-total actif immobilisé', totals.fixed, 'Additionne les biens destinés à un usage durable.'),
    amount('current', 'Sous-total actif circulant', totals.current, 'Additionne les disponibilités, créances et stocks présents.'),
    amount('assets', 'Total actif', totals.assets, `Actif immobilisé + actif circulant = ${money(totals.fixed)} + ${money(totals.current)}.`),
    amount('debt', 'Total des dettes', totals.debt, 'Additionne les montants restant dus à des tiers.'),
    amount('equity', 'Capital individuel', totals.equity, `Total actif − dettes = ${money(totals.assets)} − ${money(totals.debt)}.`),
    amount('liabilities', 'Total passif', totals.liabilities, `Capital + dettes = ${money(totals.equity)} + ${money(totals.debt)}. Il doit égaler le total actif.`)];
  if (id === 'B03') return { context, tables, data, groups: [group('Calculer le capital', fields.slice(level ? 2 : 4, 5))] };
  if (id === 'B04') {
    const wrong = random.shuffle(items.filter(item => item.section !== 'debt')).slice(0, level === 2 ? 2 : 1);
    const draft = shuffled.map(item => ({ ...item, section: wrong.includes(item) ? item.section === 'fixed' ? 'current' : 'fixed' : item.section }));
    const omitted = level ? draft.find(item => item.section === 'debt') : null;
    if (omitted) draft.splice(draft.indexOf(omitted), 1);
    const draftTotals = openingBalance(draft);
    tables.push(facts('Brouillon à contrôler', ['Élément', 'Poste proposé', 'Montant'], [
      ...draft.map(item => [item.label, balanceSections[item.section], money(item.amount)]),
      ['Capital individuel proposé', 'Capitaux propres', money(draftTotals.equity)],
      ['Total actif proposé', 'Actif', money(draftTotals.assets)],
      ['Total passif proposé', 'Passif', money(draftTotals.liabilities)],
    ]));
    data.draft = draft;
    data.omitted = omitted;
  }
  const classificationItems = id === 'B01' ? [...shuffled, { label: 'Capital individuel', section: 'equity' }] : shuffled;
  const classifications = classificationItems.map(({ label, section }, index) => choice(`section-${index}`, label, section, sectionOptions,
    `Dans ce bilan, « ${label} » appartient au poste ${balanceSections[section].toLowerCase()}.`));
  const groups = [group('Classer les postes', classifications)];
  if (data.omitted) {
    groups.unshift(group('Diagnostiquer le brouillon', [choice('omitted', 'Quel élément manque dans le brouillon ?',
      String(shuffled.findIndex(item => item.label === data.omitted.label) + 1), options(shuffled.map(item => item.label)),
      'Une dette de l’inventaire a été omise. Le capital calculé dans le brouillon a absorbé cet écart.')]));
  }
  if (id === 'B02' || id === 'B04') {
    groups.push({
      title: 'Bilan à compléter',
      headers: ['Poste', 'Montant en euros'],
      rows: ['fixed', 'current', 'equity', 'debt'].flatMap(section => {
        const detail = id === 'B02' && level > 0 ? shuffled.filter(item => item.section === section).map(item =>
          ({ label: item.label, cells: [amount(`post-${shuffled.indexOf(item)}`, 'Montant', item.amount, 'Reprends la valeur d’ouverture dans l’inventaire.')] })) : [];
        return [...detail, { label: balanceSections[section], cells: [fields.find(field => field.id === section)] }];
      }).concat([fields[2], fields[5]].map(field => ({ label: field.label, cells: [field] }))),
    });
  }
  return { context, tables, data, groups };
}

const dateText = date => date.split('-').reverse().join('/');
const pad = value => String(value).padStart(2, '0');
const convention = 'Convention de l’exercice pour le prorata · année de 360 jours, mois de 30 jours, mise en service et dernier jour conventionnel inclus. Le 31 et le dernier jour de février valent jour 30. La clôture est au 31 décembre.';

function depreciation(id, { farm, random, level }) {
  const [name, , , equipment, second] = farm;
  const count = id === 'A05' ? [2, 2, 3][level] : 1;
  const commonYear = count > 1 ? random.int(2027, 2031) : null;
  const assets = Array.from({ length: count }, (_, index) => {
    const gross = random.int(9, [76, 42, 32][index]) * 60_000 + (level ? random.int(1, 19_999) : 0);
    const residual = level === 2 ? random.int(2, 8) * 10_000 : 0;
    const years = level ? random.int(3, 7) : random.pick([3, 4, 5, 6]);
    const year = commonYear ?? random.int(2027, 2031);
    const prorated = id === 'A03' || (level && ['A04', 'A05'].includes(id));
    const dates = ['02-28', '03-31', '05-01', '07-01', '09-10', '10-17', '12-31'];
    if (year % 4 === 0) dates.push('02-29');
    const date = `${year}-${prorated ? random.pick(dates) : '01-01'}`;
    const period = firstPeriod(date);
    return { label: [equipment, second, 'convoyeur de manutention'][index], gross, residual, years, year, date, period,
      plan: straightLine({ gross, residual, years, days: period.days }) };
  });
  const [asset] = assets;
  const { plan, period, years, gross, residual } = asset;
  const first = plan.rows[0];
  const point = id === 'A02' ? random.int(2, years - 1) : 1;
  const row = plan.rows[point - 1];
  const formula = `Base = ${money(gross)} − ${money(residual)} = ${money(plan.base)}. Annuité théorique pleine = base ÷ ${years}.`;
  const dayWhy = `Jour conventionnel ${period.countedDay}, soit ${period.partial} jour(s) dans le mois de départ. Ajoute ${period.months} × 30 jours entiers.`;
  const dateRelevant = ['A03', 'A04', 'A05'].includes(id);
  const showBase = id === 'A04' || id === 'A05';
  const tables = [facts('Données des immobilisations',
    ['Bien', 'Valeur brute', 'Valeur résiduelle', ...(showBase ? ['Base amortissable'] : []), 'Durée', 'Mise en service'],
    assets.map(item => [item.label, money(item.gross), money(item.residual), ...(showBase ? [money(item.plan.base)] : []), `${item.years} ans`, dateText(item.date)]))];
  let groups;
  if (id === 'A01') groups = [group('Taux et annuité', [
    choice('amortizable', 'Quel bien est amortissable dans ce cas ?', '1', options([asset.label, 'Terrain agricole nu à usage non limité', 'Consommables de la campagne']),
      'Le matériel est utilisé sur plusieurs exercices et sa durée d’utilisation est limitée.'),
    { ...amount('rate', 'Taux annuel arrondi à deux décimales', plan.rate, `100 ÷ ${years} donne le taux en pourcentage.`), unit: '%' },
    amount('annual', 'Annuité pleine', plan.full, formula),
  ])];
  if (id === 'A02') groups = [group(`À la clôture de la ${point}ᵉ année`, [
    ...(level ? [amount('base', 'Base amortissable', plan.base, formula)] : []),
    amount('cumulative', 'Amortissements cumulés', row.cumulative, `Multiplie la base de ${money(plan.base)} par ${point}/${years}, puis arrondis.`),
    amount('net', 'VNC', row.net, `Valeur brute − amortissements cumulés = ${money(gross)} − ${money(row.cumulative)}.`),
  ])];
  if (id === 'A03') groups = [group('Première clôture', [
    integer('days', 'Nombre de jours conventionnels', period.days, dayWhy, 'jours'),
    amount('annual', 'Première annuité', first.annual, `${dayWhy} Calcule ${money(plan.base)} × ${period.days} ÷ (${years} × 360), puis arrondis au centime.`),
    ...(level ? [amount('net', 'VNC après la première annuité', first.net, `Valeur brute − première annuité = ${money(gross)} − ${money(first.annual)}.`)] : []),
  ])];
  if (id === 'A04') groups = [{
    title: 'Plan d’amortissement', headers: ['Exercice', 'Annuité (€)', 'Cumul (€)', 'VNC (€)'],
    rows: plan.rows.map((current, index) => {
      const previous = plan.rows[index - 1];
      const elapsed = plan.rows.slice(0, index + 1).reduce((total, entry) => total + entry.days, 0);
      return { label: `${asset.year + index} · ${current.days} j`, cells: [
        amount(`annual-${index}`, 'Annuité', current.annual, `Cumul après ${elapsed} j moins cumul précédent = ${money(current.cumulative)} − ${money(previous?.cumulative ?? 0)}.`),
        amount(`cum-${index}`, 'Cumul', current.cumulative, `Base × ${elapsed} ÷ (${years} × 360), arrondi au centime.`, {
          propagation: { constant: 0, terms: [[`annual-${index}`, 1], ...(index ? [[`cum-${index - 1}`, 1]] : [])] },
        }),
        amount(`net-${index}`, 'VNC', current.net, `Valeur brute − cumul = ${money(gross)} − ${money(current.cumulative)}.`, {
          propagation: { constant: gross, terms: [[`cum-${index}`, -1]] },
        }),
      ] };
    }),
  }];
  if (id === 'A05') {
    const total = assets.reduce((sum, item) => sum + item.plan.rows[0].annual, 0);
    groups = [group(`Dotations et valeurs nettes à la clôture ${commonYear}`, [
      ...assets.flatMap((item, index) => {
        const firstRow = item.plan.rows[0];
        return [amount(`annual-${index}`, `Annuité · ${item.label}`, firstRow.annual,
          `${money(item.plan.base)} × ${item.period.days} ÷ (${item.years} × 360). ${item.period.partial} jour(s) dans le mois de départ + ${item.period.months} × 30.`),
        ...(level ? [amount(`net-${index}`, `VNC · ${item.label}`, firstRow.net, `Valeur brute − annuité = ${money(item.gross)} − ${money(firstRow.annual)}.`)] : [])];
      }),
      amount('total', 'Total des dotations', total, `Additionne les dotations de chaque bien → ${assets.map(item => money(item.plan.rows[0].annual)).join(' + ')}.`),
    ])];
  }
  return { context: `L’exploitation « ${name} » met en service le matériel ci-dessous. ${dateRelevant ? convention + ' Porte chaque cumul théorique au centime avant de déduire le cumul précédent.' : 'Les périodes sont entières.'}`,
    tables, data: { assets, point }, groups };
}

function journals(id, { farm, random, level, seed }) {
  const [name, , product, equipment] = farm;
  const kind = id === 'J02' || (['J03', 'J04'].includes(id) && random.int(0, 1)) ? 'sale'
    : level > 0 && random.int(0, 1) ? 'asset' : 'purchase';
  const rate = id === 'J03' || level ? random.pick([550, 1000, 2000]) : 0;
  const net = random.int(25, 430) * (kind === 'asset' ? 1000 : 100) + (level ? random.int(1, 99) : 0);
  const immediate = level === 2 || id === 'J04' ? false : Boolean(random.int(0, 1));
  const reference = `${kind === 'sale' ? 'VE' : 'AC'}-${random.int(110, 999)}`;
  const date = `2029-${pad(random.int(2, 10))}-${pad(random.int(1, 14))}`;
  const designation = kind === 'sale' ? `Vente ferme · ${product}` : kind === 'asset' ? `Matériel durable · ${equipment}` : random.pick(['Électricité consommée', 'Fournitures d’entretien consommées']);
  const data = { kind, rate, net, immediate, reference, date, designation };
  const values = invoiceAmounts(net, rate);
  const lines = invoiceJournal(data);
  const rateText = (rate / 100).toLocaleString('fr-FR');
  const terms = immediate ? 'Règlement bancaire immédiat, saisie directe en banque pour cette initiation.' :
    'Facture à terme, sans mouvement bancaire à la date de facturation.';
  const context = `L’exploitation « ${name} » traite une ${kind === 'sale' ? 'vente' : 'facture d’achat'} fictive. ${terms} ${rate ?
    'Applique le taux fourni pour le cas. La TVA d’achat est supposée intégralement déductible et la TVA de vente est enregistrée à la facturation.' :
    'Le cas suppose une opération sans TVA.'}`;
  const tables = [facts('Facture fictive', ['Date', 'Référence', 'Désignation', id === 'J03' && level === 2 ? 'TTC' : 'HT', 'Taux de TVA'],
    [[dateText(date), reference, designation, money(id === 'J03' && level === 2 ? values.total : net), `${rateText} %`]])];
  const entries = [{ date, reference, lines, title: 'Écriture de facturation', why: `${designation} · détail HT ${money(net)}, TVA ${money(values.vat)}, TTC ${money(values.total)}. ${terms}` }];
  if (id === 'J04' || (level === 2 && id !== 'J03')) {
    const account = kind === 'sale' ? '411' : kind === 'asset' ? '404' : '401';
    const paid = id === 'J04' && level ? random.int(1, values.total - 1) : values.total;
    const later = `${date.slice(0, -2)}${pad(random.int(16, 27))}`;
    const settlement = { date: later, reference: `BQ-${seed % 800 + 100}`, title: 'Écriture de règlement', why: 'Le règlement réduit la créance ou la dette et fait varier la banque en sens opposé.' };
    const sale = kind === 'sale';
    settlement.lines = [{ account, debit: sale ? 0 : paid, credit: sale ? paid : 0 },
      { account: '512', debit: sale ? paid : 0, credit: sale ? 0 : paid }];
    entries.push(settlement);
    tables.push(facts('Avis de règlement', ['Date', 'Référence', 'Montant réglé'], [[dateText(later), settlement.reference, money(paid)]]));
    if (id === 'J04' && level === 2) {
      const final = { ...settlement, date: `${date.slice(0, -2)}28`, reference: `BQ-${seed % 800 + 101}` };
      final.lines = settlement.lines.map(line => ({ ...line, debit: line.debit ? values.total - paid : 0, credit: line.credit ? values.total - paid : 0 }));
      entries.push(final);
      tables[1].rows.push([dateText(final.date), final.reference, money(values.total - paid)]);
    }
  }
  data.entries = entries;
  if (id === 'J04') {
    const account = kind === 'sale' ? '411' : kind === 'asset' ? '404' : '401';
    const ledger = generalLedger(entries, account);
    data.ledger = { account, ...ledger };
    tables.push(facts('Journal fourni', ['Date', 'Référence', 'Compte', 'Débit', 'Crédit'], entries.flatMap(entry => entry.lines.map(line =>
      [dateText(entry.date), entry.reference, line.account, line.debit ? money(line.debit) : '—', line.credit ? money(line.credit) : '—']))));
    const groups = [{
      title: `Grand livre · ${account} ${accounts[account]}`, headers: ['Mouvement', 'Débit (€)', 'Crédit (€)'],
      rows: ledger.lines.map((line, index) => ({ label: `${dateText(line.date)} · ${line.reference}`, cells: [
        amount(`debit-${index}`, 'Débit', line.debit, `Recopie le débit du compte ${account} pour ${line.reference}. Entre 0 lorsque le côté est vide.`),
        amount(`credit-${index}`, 'Crédit', line.credit, `Recopie le crédit du compte ${account} pour ${line.reference}. Entre 0 lorsque le côté est vide.`),
      ] })),
    }, group('Totaux et solde', [
      amount('debit-total', 'Total des débits', ledger.debit, 'Additionne les seuls mouvements débiteurs de ce compte.'),
      amount('credit-total', 'Total des crédits', ledger.credit, 'Additionne les seuls mouvements créditeurs de ce compte.'),
      amount('balance', 'Solde (positif si débiteur, négatif si créditeur)', ledger.balance, `Débit − crédit = ${money(ledger.debit)} − ${money(ledger.credit)}.`),
    ])];
    return { context, tables, groups, data };
  }
  const groups = id === 'J03' ? [group('Calculer les montants de la facture', [
    amount('net', 'Montant HT', net, level === 2 ? 'Divise le TTC par (1 + taux), puis arrondis au centime.' : 'Reprends le montant HT donné sur la facture.'),
    amount('vat', 'TVA', values.vat, level === 2 ? 'Soustrais le HT arrondi du TTC.' : `Multiplie ${money(net)} par ${rateText} %, puis arrondis au centime.`),
    amount('total', 'Montant TTC', values.total, `HT + TVA = ${money(net)} + ${money(values.vat)}.`),
  ])] : [];
  return { context, tables, groups, journals: entries, data };
}

const generators = { F: fundamentals, B: balance, A: depreciation, J: journals };
const hints = {
  F: 'Pars de la question à résoudre. Une pièce prouve l’opération, le journal la date, le grand livre la classe par compte.',
  B: 'Classe les éléments, puis additionne chaque groupe. Le capital du cas simple est obtenu après déduction des dettes.',
  A: 'Pars de la valeur brute moins la valeur résiduelle. Applique la durée et, si nécessaire, la fraction conventionnelle de l’exercice.',
  J: 'Identifie la nature de l’opération et son mode de règlement. Repère les colonnes à utiliser avant de saisir les montants.',
};

export function generateExercise(id, seed, level = 0, generatorVersion = version) {
  const family = families.find(item => item.id === id);
  if (!family || generatorVersion !== version || !Number.isInteger(seed) || seed < 0 || seed > 0xffffffff ||
      !Number.isInteger(level) || level < 0 || level >= levels.length) {
    throw new RangeError('Paramètres d’exercice non pris en charge');
  }
  const random = randomFor(`${id}/${generatorVersion}/${seed}/${level}`);
  const farm = random.pick(farms);
  return { family, seed, level, version: generatorVersion, hint: hints[id[0]],
    ...generators[id[0]](id, { farm, random, level, seed }) };
}
