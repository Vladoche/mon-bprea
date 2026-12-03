import { IDBFactory, IDBObjectStore } from 'fake-indexeddb';
import { expect, it, vi } from 'vitest';
import { ACCOUNTING_DRAFTS_DB, accountingScope, createDraftStore, draftArchive, draftLimit, extendDraft, newDraft, readDraftArchive } from '../../assets/accounting-draft-store.js';
import { createScopedRepository } from '../../assets/personal-idb.js';
import { generateAnnualCase } from '../../assets/accounting-scenarios.js';

const userA = '00000000-0000-4000-8000-000000000001';
const userB = '00000000-0000-4000-8000-000000000002';
const config = { client: {}, environment: 'development', url: 'https://uc4-dev.example' };
const origin = { origin: 'https://site.example', path: '/mon-bprea/' };
const state = (id, status = 'authenticated') => ({ status, user: id ? { id } : null });
const visitor = accountingScope(state(null, 'anonymous'), config, origin);
const scopeA = accountingScope(state(userA), config, origin);
const scopeB = accountingScope(state(userB), config, origin);

function fixtures() {
  const indexedDB = new IDBFactory();
  const first = createDraftStore(scopeA, { indexedDB, now: () => '2026-12-02T10:00:00.000Z' });
  const store = scope => createDraftStore(scope, { indexedDB });
  const draft = newDraft(generateAnnualCase(580, 2));
  return { indexedDB, first, store, draft };
}

it('sauvegarde, ferme, rouvre à la même étape puis efface la copie courante', async () => {
  const { first, store, draft } = fixtures();
  const created = await first.save(draft, null);
  expect(created.revision).toBe(1);
  draft.step = 2;
  draft.reached = 3;
  draft.basis = 'corrected';
  draft.fields['opening-equity'] = '14230,80';
  draft.fields['balance-512-debitBalance'] = '11230,10';
  draft.checked.opening = true;
  draft.journals['ac-1'] = { date: '2032-03-02', reference: 'ac-1',
    rows: [{ account: '401', label: 'Dette', debit: '', credit: '380' }] };
  await first.save(draft, created.revision);
  await first.close();
  const reopened = store(scopeA);
  const persisted = (await reopened.read()).drafts[draft.id];
  expect(persisted).toEqual({ ...draft, revision: 2, modifiedAt: '2026-12-02T10:00:00.000Z' });
  const copy = JSON.parse(JSON.stringify(draftArchive(persisted, scopeA)));
  expect(JSON.stringify(readDraftArchive(copy, scopeA))).toBe(JSON.stringify(persisted));
  expect(() => readDraftArchive(copy, scopeB)).toThrow(/autre espace/);
  expect(() => readDraftArchive({ ...copy, version: 3 }, scopeA)).toThrow(/version inconnue/);
  await reopened.remove(draft.id, 2);
  expect((await reopened.read()).drafts).toEqual({});
});

it('isole compte, environnement, projet, visiteur, déconnexion et identité hors ligne', async () => {
  const { first, store, draft } = fixtures();
  await first.save(draft, null);
  expect(accountingScope(state(userA, 'offline'), config, origin)).toBe(scopeA);
  expect(accountingScope(state(null, 'loading'), config, origin)).toBeNull();
  expect(accountingScope(state(null, 'unavailable'), { configurationError: 'network' }, origin)).toBeNull();
  const places = [scopeB, visitor,
    accountingScope(state(userA), { ...config, environment: 'production' }, origin),
    accountingScope(state(userA), { ...config, url: 'https://uc4-dev-other.example' }, origin)];
  for (const scope of places) expect((await store(scope).read()).drafts).toEqual({});
  const visitorDraft = newDraft(generateAnnualCase(42));
  await store(visitor).save(visitorDraft, null);
  expect(Object.keys((await first.read()).drafts)).toEqual([draft.id]);
  expect(Object.keys((await store(visitor).read()).drafts)).toEqual([visitorDraft.id]);
  await first.clear({ [draft.id]: 1 });
  expect(Object.keys((await store(visitor).read()).drafts)).toEqual([visitorDraft.id]);
});

it('conserve les instantanés v1, les copies prolongées et le nouveau cas dans le même espace', async () => {
  const { first, store, draft } = fixtures();
  Object.assign(draft, { step: 6, reached: 6 });
  draft.fields['balance-512-debitBalance'] = '5210,16';
  await first.save(draft, null);
  const original = (await first.read()).drafts[draft.id];
  const copy = extendDraft(original);
  const current = newDraft(generateAnnualCase(580, 2, 'arboriculture', 2));
  Object.assign(current, { step: 10, reached: 10 });
  current.fields['diagnostic-argument'] = 'Comparer le paiement client et les remboursements. '.repeat(5);
  await first.save(copy, null);
  await first.save(current, null);
  await first.close();
  const stored = (await store(scopeA).read()).drafts;
  expect(stored[draft.id]).toEqual(original);
  expect(stored[copy.id].annual.solution).toEqual(original.annual.solution);
  expect(stored[copy.id]).toMatchObject({ step: 7, reached: 7, fields: original.fields });
  expect(stored[current.id]).toMatchObject({ step: 10, reached: 10, fields: current.fields });
  const archive = draftArchive(stored[current.id], scopeA);
  expect(archive.version).toBe(1);
  expect(readDraftArchive(JSON.parse(JSON.stringify(archive)), scopeA).annual.version).toBe(2);
  expect(() => readDraftArchive({ ...archive, draft: { ...stored[current.id], annual: { ...current.annual, version: 3 } } }, scopeA))
    .toThrow(/version inconnue/);
});

it('sérialise deux onglets et refuse une révision devenue obsolète, y compris après suppression', async () => {
  const { first, store, draft } = fixtures();
  const second = store(scopeA);
  await first.save(draft, null);
  const outcomes = await Promise.allSettled([
    first.save({ ...draft, step: 1, reached: 1 }, 1),
    second.save({ ...draft, step: 2, reached: 2 }, 1),
  ]);
  expect(outcomes.filter(item => item.status === 'fulfilled')).toHaveLength(1);
  expect(outcomes.find(item => item.status === 'rejected').reason.code).toBe('conflict');
  await expect(second.clear({ [draft.id]: 1 })).rejects.toMatchObject({ code: 'conflict' });
  const winner = (await second.read()).drafts[draft.id];
  await second.remove(draft.id, winner.revision);
  await expect(first.save(winner, winner.revision)).rejects.toMatchObject({ code: 'conflict' });
  expect((await first.read()).drafts).toEqual({});
});

it('refuse la surcharge et conserve les données si IndexedDB est indisponible ou le quota dépassé', async () => {
  const { first, draft } = fixtures();
  await expect(createDraftStore(scopeA, { indexedDB: null }).save(draft, null)).rejects.toMatchObject({ code: 'storage' });
  const persisted = await first.save(draft, null);
  const put = vi.spyOn(IDBObjectStore.prototype, 'put').mockImplementationOnce(() => { throw new DOMException('Quota', 'QuotaExceededError'); });
  await expect(first.save({ ...draft, step: 1, reached: 1 }, persisted.revision)).rejects.toMatchObject({ code: 'storage' });
  put.mockRestore();
  expect((await first.read()).drafts[draft.id].step).toBe(0);
  for (let seed = 0; seed < draftLimit - 1; seed++) await first.save(newDraft(generateAnnualCase(seed)), null);
  await expect(first.save(newDraft(generateAnnualCase(99)), null)).rejects.toMatchObject({ code: 'limit' });
  expect(Object.keys((await first.read()).drafts)).toHaveLength(draftLimit);
});

it.each([2, 1])('conserve un document inconnu ou corrompu de version %i', async version => {
  const { first, indexedDB, draft } = fixtures();
  const raw = createScopedRepository(scopeA, { indexedDB, databaseName: ACCOUNTING_DRAFTS_DB, validate: value => value,
    empty: () => ({ version, scope: scopeA, drafts: {} }) });
  await raw.change(document => { document.drafts[draft.id] = { revision: 0, fields: 'illisible' }; });
  const initial = await raw.read();
  await expect(first.read()).rejects.toMatchObject({ code: 'format' });
  await expect(first.save(draft, null)).rejects.toMatchObject({ code: 'format' });
  expect(await raw.read()).toEqual(initial);
});
