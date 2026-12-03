import { analyseBook } from './accounting-analytic.js';
import { parseAmount, money } from './accounting-model.js';
import { deriveBalance, deriveLedger } from './accounting-period.js';
import { facts } from './accounting-practice.js';
import { comparisonExercise } from './accounting-synthesis-exercises.js';
import { accountingStatements, financialStructure, indicators } from './accounting-synthesis.js';
import { analyticTables, balanceGroups, balancesTable, debtGroup, debtTables, financeGroup, incomeGroups, loanFacts, marginGroup,
  sigGroup, ratioGroup } from './accounting-synthesis-practice.js';

function reported(draft, key, label) {
  const parsed = parseAmount(draft.fields[key]);
  if (parsed.status !== 'entered') throw new RangeError(`Renseigne ${label} à l’étape précédente.`);
  return parsed.value;
}

function reportedBalance(balance, draft) {
  const keys = ['gross', 'depreciation', 'fixed', 'inventory', 'operatingAssets', 'otherAssets', 'cashAssets', 'active',
    'capital', 'owner', 'result', 'investmentGrants', 'equity', 'financialDebt', 'operatingDebts', 'otherDebts', 'cashDebts', 'passive'];
  const entries = keys.map(key => {
    const label = { gross: 'le brut des immobilisations', depreciation: 'le cumul des amortissements', fixed: 'les immobilisations nettes',
      inventory: 'les stocks', operatingAssets: 'les créances d’exploitation', otherAssets: 'les créances hors exploitation',
      cashAssets: 'les disponibilités', active: 'le total actif', capital: 'le capital individuel', owner: 'le compte de l’exploitant',
      result: 'le résultat au bilan', investmentGrants: 'les subventions d’investissement nettes', equity: 'les capitaux propres', financialDebt: 'les dettes financières',
      operatingDebts: 'les dettes d’exploitation', otherDebts: 'les dettes hors exploitation', cashDebts: 'le découvert', passive: 'le total passif' }[key];
    return [key, reported(draft, `bc-${key}`, label)];
  });
  const projected = { ...balance, ...Object.fromEntries(entries) };
  projected.current = projected.inventory + projected.operatingAssets + projected.otherAssets + projected.cashAssets;
  projected.debt = projected.financialDebt + projected.operatingDebts + projected.otherDebts + projected.cashDebts;
  projected.difference = projected.active - projected.passive;
  if (projected.difference || projected.active !== projected.fixed + projected.current ||
      projected.passive !== projected.equity + projected.provisions + projected.debt ||
      projected.fixed !== projected.gross - projected.depreciation - projected.impairment ||
      projected.result !== reported(draft, 'cr-result', 'le résultat du compte de résultat')) {
    throw new RangeError('Le bilan saisi comporte un écart de report ou d’équilibre. Corrige-le avant le diagnostic.');
  }
  return projected;
}

const labeledFacts = (title, items) => facts(title, ['Poste', 'Valeur'], items.map(([name, value]) => [name, money(value)]));

export function synthesisStage(annual, draft, id, ownBook = null) {
  const book = annual.solution;
  const official = accountingStatements(book.balance);
  const source = ownBook ?? book;
  const learner = ownBook ? accountingStatements(source.balance) : official;
  const opening = accountingStatements(deriveBalance(deriveLedger(book.journal.slice(0, 1)))).balance;
  const journals = [];
  if (id === 'income') {
    const groups = incomeGroups(learner.income);
    return {
      reference: { groups: incomeGroups(official.income), journals },
      working: { groups, journals, tables: [balancesTable(source.balance.rows, 'Soldes de la balance utilisés')],
        context: 'Complète les postes puis calcule le résultat signé. Utilise zéro pour un poste sans solde. Les variations sont SD − SF pour les charges et SF − SD pour la production stockée.',
        warning: learner.balance.difference ? 'Les soldes utilisés présentent un écart. Vérifie la balance avant d’interpréter le résultat.' : '' },
    };
  }
  if (id === 'closing-balance') {
    const result = ownBook ? reported(draft, 'cr-result', 'le résultat du compte de résultat') : official.income.result;
    const workingBalance = ownBook ? accountingStatements(source.balance, result).balance : official.balance;
    return {
      reference: { groups: balanceGroups(official.balance, opening), journals },
      working: { groups: balanceGroups(workingBalance, opening), journals, tables: [
        balancesTable(source.balance.rows, 'Soldes de la balance utilisés'), labeledFacts('Report du compte de résultat', [['Résultat N', result]]),
      ], context: 'Construis l’actif et le passif puis contrôle leur égalité. Reporte le résultat et garde son signe. Compare ensuite avec le bilan d’ouverture.',
      warning: workingBalance.difference ? 'Avec les données utilisées, le bilan comporte un écart. Vérifie les soldes et le résultat reporté.' : '' },
    };
  }
  const loan = loanFacts(annual);
  const model = (statement, currentBook, isLearner) => {
    const balance = isLearner ? reportedBalance(statement.balance, draft) : statement.balance;
    const finance = financialStructure(balance);
    if (!finance?.consistent) throw new RangeError('Le bilan utilisé ne permet pas de retrouver la trésorerie par les deux calculs.');
    const sig = isLearner ? { ...statement.sig, net: balance.result, caf: statement.sig.caf + balance.result - statement.sig.net } : statement.sig;
    const inputs = isLearner && balance.financialDebt !== official.balance.financialDebt ? { ...loan, nearPrincipal: null } : loan;
    const ratios = indicators(balance, finance, sig, inputs);
    const analytic = analyseBook(currentBook, annual.scenario.analytic);
    return { ...statement, balance, finance, sig, ratios, analytic, inputs };
  };
  const referenceData = model(official, book, false);
  const userData = ownBook ? model(learner, ownBook, true) : referenceData;
  if (id === 'indicators') {
    const groups = ({ analytic, finance, sig, ratios }) => [
      sigGroup(sig, annual.level ? undefined : ['production', 'external', 'valueAdded', 'ebe', 'net', 'caf']),
      ...(analytic ? [marginGroup(analytic, annual.level)] : []),
      financeGroup(finance), debtGroup(ratios),
      ratioGroup(ratios, annual.level ? undefined : ['autonomy', 'gearing', 'liquidity']),
    ];
    const { analytic, inputs, balance, income } = userData;
    const tables = [
      labeledFacts('Synthèse du compte de résultat', Object.entries(income.groups)
        .map(([letter, section]) => [letter, section.total])),
      balancesTable(source.balance.rows.filter(row => /^[67]/.test(row.account)), 'Soldes des comptes de gestion'),
      labeledFacts('Postes du bilan servant aux reclassements', [
        ['Immobilisations brutes', balance.gross], ['Amortissements cumulés', balance.depreciation], ['Capitaux propres', balance.equity],
        ['Dettes financières', balance.financialDebt], ['Stocks et en-cours', balance.inventory], ['Créances d’exploitation', balance.operatingAssets],
        ['Créances hors exploitation', balance.otherAssets], ['Dettes d’exploitation', balance.operatingDebts], ['Dettes hors exploitation', balance.otherDebts],
        ['Disponibilités', balance.cashAssets], ['Trésorerie passive', balance.cashDebts],
      ]),
      ...(analytic ? analyticTables(analytic) : []),
      ...debtTables(inputs),
    ];
    const context = `Calcule les indicateurs au centime et les pourcentages à deux décimales. Saisis NC si le ratio n’est pas calculable. Le bilan fonctionnel retient les valeurs brutes. ${analytic ?
      'Les affectations de l’annexe se rapprochent des écritures.' : 'Données insuffisantes pour calculer des marges par atelier.'}`;
    return { reference: { groups: groups(referenceData), journals },
      working: { groups: groups(userData), journals, tables, context,
        warning: inputs.nearPrincipal === null ? 'L’échéancier fourni ne correspond plus aux dettes saisies. La ventilation par échéance n’est pas calculable.' : '' } };
  }
  const reference = { ...comparisonExercise(annual, referenceData), journals };
  if (!ownBook) return { reference, working: reference };
  const cash = reported(draft, 'fin-cash', 'la trésorerie nette');
  const fr = reported(draft, 'fin-workingCapital', 'le fonds de roulement');
  const need = reported(draft, 'fin-need', 'le BFR total');
  if (cash !== fr - need || cash !== userData.finance.cash) throw new RangeError('Vérifie la trésorerie nette, le FR et le BFR avant de comparer des décisions.');
  const working = comparisonExercise(annual, referenceData, { ...userData, income: { ...userData.income, result: userData.balance.result },
    sig: { ...userData.sig, ebe: reported(draft, 'sig-ebe', 'l’EBE') } });
  return { reference, working: { ...working, journals,
    warning: 'Le diagnostic est conditionnel aux comptes et indicateurs reportés. Vérifie leurs écarts avec le corrigé.' } };
}
