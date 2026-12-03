import { accounts, journalTotals, money, parseAmount } from './accounting-model.js';

export function exerciseFields(exercise) {
  return exercise.groups.flatMap(group => group.fields ?? group.rows.flatMap(row => row.cells.filter(cell => typeof cell !== 'string')));
}

export function readField(field, raw) {
  const text = String(raw ?? '').trim();
  if (!text) return { status: 'empty' };
  if (field.kind === 'ratio' && /^(nc|non calculable)$/i.test(text)) return { status: 'entered', value: null };
  if (field.kind === 'money' || field.kind === 'ratio') {
    const parsed = parseAmount(text);
    return parsed.value < 0 && field.signed === false ? { status: 'invalid' } : parsed;
  }
  if (field.kind === 'integer') {
    const value = Number(text);
    return /^\d+$/.test(text) && Number.isSafeInteger(value) ? { status: 'entered', value } : { status: 'invalid' };
  }
  return field.options.some(option => option.value === text) ? { status: 'entered', value: text } : { status: 'invalid' };
}

export function expectedText(field) {
  if (field.kind === 'choice') return field.options.find(option => option.value === field.answer).label;
  if (field.kind === 'integer') return `${field.answer} ${field.unit}`;
  if (field.answer === null) return 'Non calculable';
  if (field.unit === '%') return `${(field.answer / 100).toLocaleString('fr-FR')} %`;
  if (field.unit && field.unit !== '€') return `${(field.answer / 100).toLocaleString('fr-FR', { minimumFractionDigits: 2 })} ${field.unit}`;
  return money(field.answer);
}

export function evaluateFields(exercise, answers) {
  const fields = exerciseFields(exercise);
  const parsed = new Map(fields.map(field => [field.id, readField(field, answers[field.id])]));
  return fields.map(field => {
    const { status, value } = parsed.get(field.id);
    if (status !== 'entered') return { id: field.id, status };
    if (value === field.answer) return { id: field.id, status: 'correct' };
    if (field.propagation) {
      const { terms, constant } = field.propagation;
      if (terms.every(([id]) => parsed.get(id)?.status === 'entered') &&
          terms.reduce((total, [id, sign]) => total + parsed.get(id).value * sign, constant) === value) {
        return { id: field.id, status: 'propagated', message: 'Calcul cohérent avec tes cellules précédentes. Corrige d’abord leur écart.' };
      }
    }
    const detail = field.kind === 'money' && Math.abs(value - field.answer) === 1
      ? 'Écart d’un centime. Vérifie à quelle étape arrondir.'
      : field.id.startsWith('section-') ? 'Distingue les emplois et leur financement, puis vérifie le poste.'
      : field.id.startsWith('stage-') ? 'Vérifie le rôle du document dans le circuit.'
      : field.id === 'equity' ? 'Recalcule l’actif et les dettes avant de déterminer le capital.'
      : field.id === 'vat' ? 'Vérifie la base utilisée et le taux de l’énoncé.'
      : field.id.startsWith('net') ? 'Vérifie la différence demandée et le sens de la soustraction.' : '';
    return { id: field.id, status: 'wrong', message: detail };
  });
}

function compareCell(raw, expected, parse = value => ({ status: 'entered', value })) {
  const text = String(raw ?? '').trim();
  if (!text) return 'empty';
  const input = parse(text);
  if (input.status !== 'entered') return 'invalid';
  return input.value === expected ? 'correct' : 'wrong';
}

export function evaluateJournal(entry, answer) {
  const date = compareCell(answer.date, entry.date);
  const reference = compareCell(answer.reference, entry.reference, value => ({ status: 'entered', value: value.toUpperCase() }));
  const used = new Set();
  const totals = { debit: 0, credit: 0 };
  let amountsEntered = false;
  const notices = [];
  const rows = answer.rows.map(row => {
    if (!Object.values(row).some(value => String(value ?? '').trim())) return { ignored: true };
    const account = String(row.account ?? '').trim();
    const index = entry.lines.findIndex(line => line.account === account);
    const expected = entry.lines[index];
    const duplicate = used.has(index);
    const cells = {
      account: !account ? 'empty' : !Object.hasOwn(accounts, account) ? 'invalid' : !expected || duplicate ? 'wrong' : 'correct',
      label: String(row.label ?? '').trim() ? 'correct' : 'empty',
    };
    if (expected && !duplicate) used.add(index);
    const entered = {};
    for (const side of ['debit', 'credit']) {
      const parsed = parseAmount(row[side]);
      entered[side] = parsed.value ?? 0;
      if (parsed.status === 'entered' && parsed.value >= 0) {
        totals[side] += parsed.value;
        amountsEntered = true;
      }
      cells[side] = parsed.status === 'invalid' || entered[side] < 0 ? 'invalid'
        : !expected ? parsed.status === 'empty' ? 'empty' : 'wrong'
        : entered[side] === expected[side] ? 'correct'
        : parsed.status === 'empty' ? 'empty' : 'wrong';
    }
    const message = duplicate ? 'Ce compte figure déjà dans cette écriture.'
      : expected && entered.debit === expected.credit && entered.credit === expected.debit ? 'Débit et crédit sont inversés pour cette ligne.'
      : !expected && account ? 'Vérifie le compte selon la nature de la facture et son règlement.' : '';
    return { cells, message };
  });
  if (used.size < entry.lines.length) notices.push(`${entry.lines.length - used.size} compte(s) attendu(s) sans ligne correspondante.`);
  if (amountsEntered && totals.debit !== totals.credit) notices.push(`Écriture déséquilibrée · débit ${money(totals.debit)}, crédit ${money(totals.credit)}.`);
  const correct = date === 'correct' && reference === 'correct' && notices.length === 0 &&
    rows.every(row => row.ignored || Object.values(row.cells).every(status => status === 'correct'));
  return { date, reference, rows, notices, totals, correct };
}

export function journalSolution(entry) {
  const totals = journalTotals(entry.lines);
  const show = value => value ? money(value) : '—';
  return [
    ...entry.lines.map(line => [line.account, accounts[line.account], show(line.debit), show(line.credit)]),
    ['', 'Totaux', money(totals.debit), money(totals.credit)],
  ];
}
