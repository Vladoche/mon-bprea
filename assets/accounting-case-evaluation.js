import { accounts, balanceSections, money, parseAmount } from './accounting-model.js';
import { assetSchedule, depreciationPosting, deriveBalance, deriveLedger, ledgerBalance, openingPosting, openingTotals, ownerPosting, stockAccounts,
  stockPostings, stockVariation, validPosting, vatPosition, vatPosting } from './accounting-period.js';
import { evaluateFields, evaluateJournal, exerciseFields, readField } from './accounting-evaluation.js';
import { amount, balanceGroup, choice, facts, group, journalTable, ledgerGroups, ledgerTable, options, piecesTable } from './accounting-practice.js';
import { dateText } from './accounting-scenarios.js';
import { stepIdsFor, synthesisSteps } from './accounting-catalog.js';
import { synthesisStage } from './accounting-case-synthesis.js';

export const caseSteps = [
  { id: 'initial', title: 'Inventaire initial', skills: 'Classement et valorisation',
    hint: 'Repère les biens durables, les stocks, les disponibilités et les sommes dues. Multiplie les quantités de stock par le coût unitaire fourni.' },
  { id: 'opening', title: 'Bilan et écritures d’ouverture', skills: 'Calcul du capital et équilibre à l’ouverture',
    hint: 'Le capital individuel est égal à l’actif net des amortissements antérieurs diminué des dettes.' },
  { id: 'journal', title: 'Opérations de l’exercice', skills: 'Choix des comptes et équilibre des écritures',
    hint: 'Sépare la date de livraison et de facturation de la date du règlement. Le TTC entre dans le compte Banque ou le compte de tiers.' },
  { id: 'ledger', title: 'Grand livre', skills: 'Reports et soldes intermédiaires',
    hint: 'Reporte chaque mouvement dans le même sens que dans le journal. Le solde signé vaut débits moins crédits.' },
  { id: 'inventory', title: 'Inventaire de clôture', skills: 'Stocks et amortissements',
    hint: 'Les approvisionnements modifient les charges consommées. Les produits finis modifient la production stockée. Calcule chaque dotation depuis la mise en service.' },
  { id: 'adjustments', title: 'Opérations diverses', skills: 'Ajustements, équilibre et TVA',
    hint: 'Annule la valeur initiale des stocks et constate la valeur finale. Solde les comptes de TVA et vire au capital l’éventuel solde du compte de l’exploitant.' },
  { id: 'balance', title: 'Balance de clôture', skills: 'Construction et contrôle de la balance',
    hint: 'Pour chaque compte, compare les deux mouvements et présente le solde d’un seul côté. Vérifie les deux égalités dans la ligne des totaux.' },
];

const laterSteps = [
  ['Compte de résultat', 'Classement des soldes et résultat', 'Retrouve les charges et produits dans la balance. Garde le signe de chaque variation.'],
  ['Bilan de clôture', 'Actif net, passif et résultat', 'Vérifie que le résultat figure une seule fois dans les capitaux propres.'],
  ['Indicateurs économiques et financiers', 'SIG, marges et structure financière', 'Compare les ressources et emplois stables. Retrouve la trésorerie nette par deux calculs.'],
  ['Diagnostic et préconisations', 'Analyse et choix de gestion', 'Compare les effets sur la marge, les paiements et le travail avant de retenir une option.'],
].map(([title, skills, hint], index) => ({ id: synthesisSteps[index], title, skills, hint }));
const allSteps = new Map([...caseSteps, ...laterSteps].map(step => [step.id, step]));
export const stepsForCase = annual => stepIdsFor(annual).map(id => allSteps.get(id));

const sectionOptions = options(Object.entries(balanceSections).filter(([id]) => id !== 'equity'));
const openingFields = [
  ['fixed', 'Actif immobilisé net', 'Additionne les valeurs des immobilisations puis retranche les amortissements antérieurs.'],
  ['current', 'Actif circulant', 'Additionne stocks, créances, banque et caisse.'],
  ['assets', 'Total actif', 'Additionne actif immobilisé net et actif circulant.'],
  ['debt', 'Dettes', 'Additionne les sommes dues aux fournisseurs et aux prêteurs.'],
  ['equity', 'Capital individuel', 'Soustrais les dettes du total actif.'],
  ['liabilities', 'Total passif', 'Additionne capital individuel et dettes.'],
];

const phase = (book, type) => book.journal.filter(entry => entry.phase === type);
const emptyResponse = { date: '', reference: '', rows: [] };
const normalized = text => String(text ?? '').trim();
const mergedCodes = (...ledgers) => [...new Set(ledgers.flatMap(rows => rows.map(row => row.account)))].sort();
const totalsNote = 'Saisis zéro sur le côté inutilisé. Les soldes signés sont positifs au débit et négatifs au crédit.';

export function annualPlan(book) {
  const supplemental = book.tax.collected || book.tax.operating || book.tax.capital ? ['44551', '44567'] : [];
  for (const stock of book.stocks) supplemental.push(...Object.values(stockAccounts[stock.kind]));
  if (book.assets.some(asset => asset.account === '215')) supplemental.push('215', '2815', '68112');
  return Object.fromEntries([...new Set([...Object.keys(book.plan), ...supplemental])].sort().map(code => [code, accounts[code]]));
}

function openingTable(inventory, title = 'Justificatifs d’ouverture') {
  return facts(title, ['Élément', 'Justificatif', 'Montant ou relevé'], inventory.map(item => [
    item.label, item.document, item.quantity === undefined ? money(item.amount) : `${item.quantity} × ${money(item.unitCost)}`,
  ]));
}

function required(field, fields, message) {
  const result = readField(field, fields[field.id]);
  if (result.status !== 'entered') throw new RangeError(message);
  return result.value;
}

function ownInventory(book, fields) {
  return book.inventory.map(item => ({
    ...item, amount: required(amount(`open-${item.id}-value`), fields, `Renseigne la valeur d’ouverture · ${item.label}.`),
    section: required(choice(`open-${item.id}-class`, '', '', sectionOptions), fields, `Classe le poste d’ouverture · ${item.label}.`),
  }));
}

function currentPosting(entry, raw, plan) {
  const problem = `Vérifie la date, la référence et les lignes équilibrées de la pièce ${entry.reference}.`;
  if (!raw || raw.date !== entry.date || normalized(raw.reference).toUpperCase() !== entry.reference) throw new RangeError(problem);
  const rows = raw.rows.filter(row => Object.values(row).some(normalized));
  const lines = rows.map(row => {
    const side = key => {
      const parsed = parseAmount(row[key]);
      return parsed.status === 'empty' ? 0 : parsed.value;
    };
    return { account: normalized(row.account), label: normalized(row.label), debit: side('debit'), credit: side('credit') };
  });
  if (!validPosting(lines, plan) || !lines.every(line => line.label) ||
      new Set(lines.map(line => line.account)).size !== lines.length) throw new RangeError(problem);
  return { ...entry, lines };
}

function ownCurrent(book, draft) {
  const inventory = ownInventory(book, draft.fields);
  const equity = required(amount('opening-equity', '', 0, '', { signed: true }), draft.fields, 'Renseigne le capital individuel dans le bilan d’ouverture.');
  let opening;
  try { opening = openingPosting(book.period.start, inventory, equity); }
  catch { throw new RangeError('Les valeurs d’inventaire et le capital saisi ne permettent pas une écriture d’ouverture équilibrée.'); }
  const plan = annualPlan(book);
  return [opening, ...phase(book, 'current').map(entry => currentPosting(entry, draft.journals[entry.id], plan))];
}

function ownStockStart(book, draft, stock) {
  const item = book.inventory.find(row => row.id === stock.id);
  return required(amount(`open-${stock.id}-value`), draft.fields, `Renseigne le stock initial · ${item.label}.`);
}

function ownAssets(book, journal) {
  const year = Number(book.period.start.slice(0, 4));
  return book.assets.map(asset => {
    if (asset.account === '211') return asset;
    const acquisition = journal.find(entry => entry.id === asset.id);
    const opening = journal[0];
    if (acquisition) {
      const assetLine = acquisition.lines.find(line => line.account === '215' && line.debit);
      if (!assetLine || assetLine.debit < asset.residual) throw new RangeError(`Le compte 215 de ${acquisition.reference} doit fournir une base amortissable exploitable.`);
      return assetSchedule({ ...asset, gross: assetLine.debit }, year);
    }
    // The scenario has at most one pre-existing depreciable asset.
    const gross = opening.lines.find(line => line.account === '215')?.debit;
    const prior = opening.lines.find(line => line.account === '2815')?.credit ?? 0;
    if (!gross || prior > gross - asset.residual) throw new RangeError(`Vérifie les montants d’ouverture du matériel · ${asset.label}.`);
    const plan = assetSchedule({ ...asset, gross }, year);
    const { annual } = plan;
    if (annual > plan.base - prior) throw new RangeError(`Le cumul d’ouverture et la dotation dépassent la base amortissable · ${asset.label}.`);
    return { ...plan, prior, annual, cumulative: prior + annual, net: gross - prior - annual };
  });
}

function closingInputs(annual, draft) {
  const { solution: book } = annual;
  const current = ownCurrent(book, draft);
  const assets = ownAssets(book, current);
  const stocks = book.stocks.map(stock => ({ ...stock, initial: ownStockStart(book, draft, stock),
    final: required(amount(`stock-${stock.id}-final`), draft.fields, `Renseigne le stock final · ${stock.label}.`) }));
  const ledger = deriveLedger(current);
  if (ledger.some(row => ['44551', '44567'].includes(row.account) && row.balance)) {
    throw new RangeError('La TVA à décaisser et le crédit à reporter se constatent lors de la liquidation. Vérifie leur report au journal courant.');
  }
  const tax = vatPosition(ledger);
  const ownerBalance = ledgerBalance(ledger, '108');
  const closing = [
    ...assets.map(asset => depreciationPosting(book.period.end, asset,
      asset.account === '211' ? 0 : required(amount(`depr-${asset.id}-annual`), draft.fields, `Renseigne la dotation annuelle · ${asset.label}.`))),
    ...stocks.flatMap(stock => stockPostings(book.period.end, stock)),
    vatPosting(book.period.end, tax),
    ownerPosting(book.period.end, ownerBalance),
  ].filter(Boolean);
  return { current, stocks, tax, closing, assets, ownerBalance };
}

function openingGroups(totals) {
  const field = (key, label, why) => amount(`opening-${key}`, label, totals[key], why, { signed: ['equity', 'fixed'].includes(key) });
  return [{ title: 'Bilan d’ouverture', headers: ['Poste', 'Montant'], rows: openingFields.map(([key, label, why]) =>
    ({ label, cells: [field(key, label, why)] })) }];
}

function closingInventory(annual, stocks, assets) {
  const { solution: book, scenario } = annual;
  const stocksTable = facts('Relevé de fin d’exercice', ['Stock', 'Valeur d’ouverture utilisée', 'Quantité finale', 'Coût unitaire final'],
    stocks.map((stock, index) => [stock.label, money(stock.initial), scenario.stocks[index].final.quantity, money(scenario.stocks[index].final.unitCost)]));
  const assetsTable = facts('Registre des immobilisations', ['Bien', 'Valeur brute utilisée', 'Amortissements d’ouverture', 'Mise en service', 'Durée', 'Valeur résiduelle'],
    assets.map(item => [item.label, money(item.gross), money(item.prior), item.serviceDate ? dateText(item.serviceDate) : 'Usage non limité',
      item.years ? `${item.years} ans` : '—', money(item.residual ?? 0)]));
  return {
    tables: [stocksTable, assetsTable],
    groups: [
      ...stocks.map(stock => {
        const finalId = `stock-${stock.id}-final`;
        const supplies = stock.kind === 'supplies';
        return group(stock.label, [
          amount(finalId, 'Valeur du stock final', stock.final, 'Quantité finale × coût unitaire final.'),
          amount(`stock-${stock.id}-variation`, supplies ? 'Variation des charges (SI − SF)' : 'Production stockée (SF − SI)',
            stockVariation(stock.kind, stock.initial, stock.final), supplies ? 'Soustrais le stock final du stock initial.' :
              'Soustrais le stock initial du stock final.', { signed: true, propagation: {
              constant: supplies ? stock.initial : -stock.initial, terms: [[finalId, supplies ? -1 : 1]],
            } }),
        ]);
      }),
      { title: `Amortissements au ${dateText(book.period.end)}`, headers: ['Bien', 'Dotation', 'Cumul', 'VNC'], rows: assets.map(asset => ({
        label: asset.label, cells: [
          amount(`depr-${asset.id}-annual`, 'Dotation de l’exercice', asset.annual,
            asset.account === '211' ? 'Le terrain nu à durée non limitée ne s’amortit pas.' : 'Applique la durée et les jours de service de l’exercice.'),
          amount(`depr-${asset.id}-cumulative`, 'Amortissements cumulés', asset.cumulative, 'Ajoute la dotation au cumul d’ouverture.',
            { propagation: { constant: asset.prior, terms: [[`depr-${asset.id}-annual`, 1]] } }),
          amount(`depr-${asset.id}-net`, 'Valeur nette comptable', asset.net, 'Retranche le cumul de la valeur brute.',
            { propagation: { constant: asset.gross, terms: [[`depr-${asset.id}-cumulative`, -1]] } }),
        ],
      })) },
    ],
  };
}

function adjustments(annual, inputs) {
  const { stocks, tax, assets, closing, ownerBalance } = inputs;
  return { journals: closing, tables: [
    facts('Valeurs à reprendre aux opérations diverses', ['Poste', 'Valeur initiale ou antérieure', 'Valeur finale ou dotation'], [
      ...stocks.map(stock => [stock.label, money(stock.initial), money(stock.final)]),
      ...assets.filter(asset => asset.account === '215').map(asset => [asset.label, money(asset.prior),
        money(closing.find(entry => entry.kind === 'depreciation' && entry.origin.related === asset.id)?.lines[0].debit ?? 0)]),
    ]),
    facts('Comptes de TVA avant liquidation', ['Compte', 'Montant à solder'], [
      ['44571 · Collectée', money(tax.collected)], ['44562 · Déductible sur immobilisations', money(tax.capital)],
      ['44566 · Déductible sur autres biens', money(tax.operating)],
    ]),
    ...(ownerBalance ? [facts('Compte de l’exploitant à clôturer', ['Compte', 'Solde avant virement au capital'], [
      ['108 · Compte de l’exploitant', `${money(Math.abs(ownerBalance))} ${ownerBalance > 0 ? 'débiteur' : 'créditeur'}`],
    ])] : []),
  ], context: `Date de clôture ${dateText(annual.solution.period.end)}. Chaque zone du journal indique la référence de sa pièce d’inventaire ou de liquidation.` };
}

const ledgerRows = (reference, learner, codes) => new Map(codes.map(code => {
  const all = [...reference, ...learner].filter(row => row.account === code).flatMap(row => row.lines);
  return [code, [...new Map(all.map(line => [line.entryId, line])).values()].sort((a, b) => a.date.localeCompare(b.date))];
}));

function learnerClosingJournal(annual, draft) {
  const { current, closing } = closingInputs(annual, draft);
  const plan = annualPlan(annual.solution);
  return [...current, ...closing.map(entry => currentPosting(entry, draft.journals[entry.id], plan))];
}

function learnerSynthesisBook(annual, draft) {
  const journal = learnerClosingJournal(annual, draft);
  const rows = deriveBalance(deriveLedger(journal, annual.solution.ledger.map(row => row.account))).rows.map(row => {
    const values = ['debitBalance', 'creditBalance'].map(key => required(amount(`balance-${row.account}-${key}`),
      draft.fields, `Renseigne les deux soldes du compte ${row.account} dans ta balance.`));
    if (values.every(Boolean)) throw new RangeError(`Le compte ${row.account} ne peut pas avoir deux soldes non nuls.`);
    return { ...row, debitBalance: values[0], creditBalance: values[1] };
  });
  return { journal, balance: { rows } };
}

/** Rebuild the learner projection from their actual entries. A missing dependency never becomes a zero by default. */
export function caseStage(annual, draft, index) {
  const { solution: book, scenario } = annual;
  const step = stepsForCase(annual)[index];
  if (!step) throw new RangeError('Étape de cas inconnue.');
  const own = draft.basis === 'own';
  const stage = { ...step, index, groups: [], journals: [], tables: [], context: '' };
  const bookCurrent = book.journal.filter(entry => entry.phase !== 'closing');
  let reference;
  let working;
  try {
    switch (step.id) {
      case 'initial':
        working = { tables: [openingTable(book.inventory)], groups: book.inventory.map(item => group(item.label, [
          choice(`open-${item.id}-class`, 'Poste du bilan', item.section, sectionOptions, 'Classe selon la nature du poste et le document qui établit sa valeur.'),
          amount(`open-${item.id}-value`, 'Valeur d’ouverture', item.amount, 'Reprends la valeur fournie ou multiplie quantité et coût unitaire.'),
        ])) };
        break;
      case 'opening': {
        const inventory = own ? ownInventory(book, draft.fields) : book.inventory;
        const totals = openingTotals(inventory);
        reference = { groups: openingGroups(book.opening), journals: phase(book, 'opening') };
        working = { context: 'Complète le bilan. L’écriture d’ouverture est produite à partir de l’inventaire et du capital saisis.',
          tables: [facts('Valeurs à classer au bilan', ['Élément', 'Classement utilisé', 'Valeur'], inventory.map(item =>
            [item.label, balanceSections[item.section], money(item.amount)]))], groups: openingGroups(totals) };
        break;
      }
      case 'journal':
        working = { tables: [piecesTable(scenario.operations)], journals: phase(book, 'current'),
          context: 'Saisis les écritures des pièces dans l’ordre présenté. Les justificatifs d’ouverture sont repris dans le grand livre.' };
        break;
      case 'ledger': {
        const current = own ? ownCurrent(book, draft) : bookCurrent;
        const ledger = own ? deriveLedger(current) : book.interim;
        const codes = mergedCodes(book.interim, ledger);
        const rows = ledgerRows(book.interim, ledger, codes);
        reference = { groups: ledgerGroups(book.interim, codes, rows), journals: [] };
        working = { tables: [journalTable(current)], groups: ledgerGroups(ledger, codes, rows), context: totalsNote };
        break;
      }
      case 'inventory': {
        reference = closingInventory(annual, book.stocks, book.assets);
        const stocks = own ? book.stocks.map(stock => ({ ...stock, initial: ownStockStart(book, draft, stock) })) : book.stocks;
        const assets = own ? ownAssets(book, ownCurrent(book, draft)) : book.assets;
        working = { ...closingInventory(annual, stocks, assets), context: 'Complète les valeurs à la clôture. Les dotations et valeurs finales serviront à préparer les opérations diverses.' };
        break;
      }
      case 'adjustments':
        reference = { groups: [], ...adjustments(annual, { ...book, closing: phase(book, 'closing') }) };
        working = own ? adjustments(annual, closingInputs(annual, draft)) : reference;
        break;
      case 'balance': {
        let ledger = book.ledger;
        if (own) ledger = deriveLedger(learnerClosingJournal(annual, draft));
        const codes = mergedCodes(book.ledger, ledger);
        const balance = own ? deriveBalance(ledger) : book.balance;
        reference = { groups: [balanceGroup(book.balance, codes)], journals: [] };
        working = { tables: [ledgerTable(ledger)], groups: [balanceGroup(balance, codes)],
          context: 'Le grand livre inclut les écritures de clôture. Pour chaque compte, saisis les mouvements puis le solde sur le côté correspondant.' };
        break;
      }
      default: {
        const synthesis = synthesisStage(annual, draft, step.id, own ? learnerSynthesisBook(annual, draft) : null);
        ({ working, reference } = synthesis);
      }
    }
  } catch (issue) {
    if (!own || !(issue instanceof RangeError)) throw issue;
    return { ...stage, blocked: issue.message };
  }
  return { ...stage, ...working, reference };
}

export function annualStageReference(annual, index) {
  const stage = caseStage(annual, { basis: 'corrected' }, index);
  return { ...stage, ...stage.reference };
}

function compareJournal(used, reference, response, own) {
  const answer = response ?? emptyResponse;
  const result = evaluateJournal(used, answer);
  const previous = reference ? evaluateJournal(reference, answer) : null;
  if (!own || !result.correct || previous?.correct) return { ...result, propagated: false };
  return { ...result, propagated: true, rows: result.rows.map((row, index) => row.ignored ? row : ({
    ...row, cells: { ...row.cells, ...Object.fromEntries(['debit', 'credit']
      .filter(side => previous?.rows[index]?.cells?.[side] !== 'correct').map(side => [side, 'propagated'])) },
  })), notices: ['Écriture cohérente avec tes données précédentes. Les montants ou les comptes diffèrent du corrigé.'] };
}

export function checkCaseStage(stage, draft, annual) {
  if (stage.blocked) return { blocked: stage.blocked };
  const own = draft.basis === 'own';
  const reference = stage.reference ?? stage;
  const checks = new Map(evaluateFields(reference, draft.fields).map(item => [item.id, item]));
  const fields = new Map(exerciseFields(reference).map(field => [field.id, field]));
  const currentFields = new Map(exerciseFields(stage).map(field => [field.id, field]));
  const reports = ['ledger', 'balance'].includes(stage.id);
  const results = evaluateFields(stage, draft.fields).map(item => {
    if (item.status === 'empty' || item.status === 'invalid' || !own) {
      return reports && item.status === 'wrong' ? { ...item, message: 'Vérifie le report et le calcul à partir du tableau fourni.' } : item;
    }
    const authoritative = checks.get(item.id);
    if (['correct', 'propagated'].includes(item.status)) {
      if (authoritative?.status === 'correct') return authoritative;
      const field = fields.get(item.id);
      const current = currentFields.get(item.id);
      const entered = readField(current, draft.fields[item.id]).value;
      const delta = field?.kind === 'money' && current.kind === 'money' && !field.unit ? ` Écart avec la référence ${money(entered - field.answer)}.` : '';
      return { id: item.id, status: 'propagated', message: `Réponse cohérente avec tes données précédentes.${delta}` };
    }
    return reports ? { ...item, message: 'Vérifie le report et le calcul à partir du tableau fourni.' } :
      item.status === 'wrong' && authoritative?.status === 'correct' ? { ...item, message: 'Ce montant correspond au corrigé. Tes données de départ donnent une autre valeur.' } : item;
  });
  // The opening posting is produced by the engine. A learner only enters the balance.
  const journals = stage.journals.map(entry => compareJournal(entry, reference.journals.find(item => item.id === entry.id),
    draft.journals[entry.id], own));
  const missingAdjustments = own && stage.id === 'adjustments'
    ? reference.journals.filter(entry => !stage.journals.some(item => item.id === entry.id)).map(entry => entry.reference) : [];
  const warnings = [];
  if (stage.id === 'opening') {
    const capital = parseAmount(draft.fields['opening-equity']);
    if (capital.status === 'entered') {
      try {
        const inventory = own ? ownInventory(annual.solution, draft.fields) : annual.solution.inventory;
        openingPosting(annual.solution.period.start, inventory, capital.value);
      } catch {
        warnings.push('L’inventaire et le capital saisis ne donnent pas une écriture d’ouverture équilibrée.');
      }
    }
  }
  if (stage.id === 'balance') {
    for (const [left, right, message] of [
      ['debit', 'credit', 'Les deux totaux de mouvements saisis doivent être égaux.'],
      ['debitBalance', 'creditBalance', 'Les deux totaux de soldes saisis doivent être égaux.'],
    ]) {
      const totals = [left, right].map(side => parseAmount(draft.fields[`balance-total-${side}`]));
      if (totals.every(item => item.status === 'entered') && totals[0].value !== totals[1].value) warnings.push(message);
    }
  }
  return { fields: results, journals, warnings, reflection: Boolean(stage.reflection),
    errors: results.filter(item => !['correct', 'propagated'].includes(item.status)).length + journals.filter(item => !item.correct).length,
    propagated: results.filter(item => item.status === 'propagated').length + journals.filter(item => item.propagated).length + missingAdjustments.length,
    missingAdjustments,
  };
}
