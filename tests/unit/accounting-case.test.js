import { expect, it } from 'vitest';
import { annualStageReference, caseStage, checkCaseStage } from '../../assets/accounting-case-evaluation.js';
import { exerciseFields, readField } from '../../assets/accounting-evaluation.js';
import { generateAnnualCase } from '../../assets/accounting-scenarios.js';
import { newDraft } from '../../assets/accounting-draft-store.js';

const asInput = cents => (cents / 100).toFixed(2);
const answerFor = entry => ({
  date: entry.date, reference: entry.reference,
  rows: entry.lines.map(line => ({
    account: line.account, label: line.label, debit: line.debit ? asInput(line.debit) : '', credit: line.credit ? asInput(line.credit) : '',
  })).reverse(),
});

function fillFields(draft, stage) {
  for (const field of exerciseFields(stage)) draft.fields[field.id] = field.kind === 'money' ? asInput(field.answer) : String(field.answer);
}

function fillStage(draft, stage) {
  expect(stage.blocked).toBeUndefined();
  fillFields(draft, stage);
  for (const entry of stage.journals) draft.journals[entry.id] = answerFor(entry);
}

it('qualifie les sept étapes dans la projection personnelle avec les mêmes pièces', () => {
  const annual = generateAnnualCase(675, 2, 'arboriculture');
  const draft = newDraft(annual);
  for (let index = 0; index < 7; index++) {
    const stage = caseStage(annual, draft, index);
    fillStage(draft, stage);
    const checked = checkCaseStage(stage, draft, annual);
    expect(checked, stage.id).toMatchObject({ errors: 0, propagated: 0, warnings: [] });
  }
});

it('distingue erreur de dotation, écriture cohérente, bon report et reprise corrigée', () => {
  const annual = generateAnnualCase(20, 0, 'petits-fruits');
  const draft = newDraft(annual);
  for (let index = 0; index < 5; index++) fillStage(draft, caseStage(annual, draft, index));
  const inventory = caseStage(annual, draft, 4);
  const { assets } = annual.solution;
  const asset = assets.find(item => item.account === '215');
  const ownDotation = asset.annual - 10_000;
  draft.fields[`depr-${asset.id}-annual`] = asInput(ownDotation);
  draft.fields[`depr-${asset.id}-cumulative`] = asInput(ownDotation);
  draft.fields[`depr-${asset.id}-net`] = asInput(asset.gross - ownDotation);
  expect(checkCaseStage(inventory, draft, annual)).toMatchObject({ errors: 1, propagated: 2 });
  const adjustments = caseStage(annual, draft, 5);
  fillStage(draft, adjustments);
  expect(checkCaseStage(adjustments, draft, annual)).toMatchObject({ errors: 0, propagated: 1 });
  const balance = caseStage(annual, draft, 6);
  fillStage(draft, balance);
  expect(checkCaseStage(balance, draft, annual)).toMatchObject({ errors: 0 });
  expect(checkCaseStage(balance, draft, annual).fields.find(row => row.id === 'balance-68112-debit')).toMatchObject({ status: 'propagated' });
  draft.fields['balance-68112-debit'] = '0';
  expect(checkCaseStage(balance, draft, annual).fields.find(row => row.id === 'balance-68112-debit')).toMatchObject({
    status: 'wrong', message: expect.stringMatching(/report/),
  });
  const entered = structuredClone(draft.journals);
  draft.basis = 'corrected';
  const corrected = caseStage(annual, draft, 5);
  expect(checkCaseStage(corrected, draft, annual)).toMatchObject({ errors: 1, propagated: 0 });
  expect(draft.journals).toEqual(entered);
  expect(annualStageReference(annual, 1).journals[0].phase).toBe('opening');
});

it('signale les saisies vides, négatives, illisibles et incompatibles avant de projeter', () => {
  const annual = generateAnnualCase(1);
  const draft = newDraft(annual);
  expect(caseStage(annual, draft, 1).blocked).toMatch(/Renseigne/);
  const initial = caseStage(annual, draft, 0);
  const [field, other] = exerciseFields(initial).filter(item => item.kind === 'money');
  draft.fields[field.id] = '-1';
  draft.fields[other.id] = '24,1,1';
  const { fields } = checkCaseStage(initial, draft, annual);
  expect(fields).toEqual(expect.arrayContaining([
    { id: field.id, status: 'invalid' }, { id: other.id, status: 'invalid' }, expect.objectContaining({ status: 'empty' }),
  ]));
  expect(readField({ kind: 'money', signed: true }, '-1')).toEqual({ status: 'entered', value: -100 });
  expect(readField({ kind: 'money', signed: false }, '0')).toEqual({ status: 'entered', value: 0 });
  draft.basis = 'corrected';
  expect(caseStage(annual, draft, 6).blocked).toBeUndefined();
});

it('identifie une imputation incorrecte malgré un équilibre et une écriture déséquilibrée', () => {
  const annual = generateAnnualCase(42);
  const draft = newDraft(annual);
  const stage = caseStage(annual, draft, 2);
  fillStage(draft, stage);
  const purchase = draft.journals['ac-1'];
  purchase.rows.find(row => row.account === '60111').account = '215';
  const row = checkCaseStage(stage, draft, annual).journals[stage.journals.findIndex(entry => entry.id === 'ac-1')];
  expect(row.correct).toBe(false);
  expect(row.totals.debit).toBe(row.totals.credit);
  expect(row.rows.find(item => item.cells.account === 'wrong')).toBeDefined();
  purchase.rows.find(row => row.account === '512').credit = '0';
  expect(checkCaseStage(stage, draft, annual).journals.flatMap(item => item.notices).join(' ')).toMatch(/déséquilibrée/);
});
