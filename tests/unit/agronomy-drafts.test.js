import { describe, expect, it } from 'vitest';
import { IDBFactory } from 'fake-indexeddb';
import { agronomyScope, createAgronomyDraftStore, newAgronomyDraft } from '../../assets/agronomy/draft-store.js';
import { generateAgronomy } from '../../assets/agronomy/engine.js';

const host = { origin: 'https://test.invalid', path: '/mon-bprea/' };
const configuration = { client: {}, environment: 'development', url: 'https://project.invalid' };
const identity = (suffix, status = 'authenticated') => ({ status, user: { id: '00000000-0000-4000-8000-00000000000' + suffix } });
const fresh = () => newAgronomyDraft(generateAgronomy('DIA02', 'fundamentals', 42, { historical: true }));

describe('stockage local du diagnostic agronomique', () => {
  it('ne crée pas de base à la simple lecture de la bibliothèque ni à sa fermeture', async () => {
    const indexedDB = new IDBFactory();
    const store = createAgronomyDraftStore('visitor', { indexedDB });
    expect((await store.read()).drafts).toEqual({});
    await store.close();
    expect(await indexedDB.databases()).toEqual([]);
  });

  it('isole compte, projet, environnement, visiteur et chemin', async () => {
    const indexedDB = new IDBFactory();
    const keys = [
      agronomyScope(identity('1'), configuration, host),
      agronomyScope(identity('2'), configuration, host),
      agronomyScope(identity('1'), { ...configuration, environment: 'production' }, host),
      agronomyScope(identity('1'), { ...configuration, url: 'https://other.invalid' }, host),
      agronomyScope({ status: 'anonymous' }, configuration, host),
      agronomyScope({ status: 'anonymous' }, configuration, { ...host, path: '/autre/' }),
    ];
    expect(new Set(keys).size).toBe(keys.length);
    expect(agronomyScope(identity('1', 'offline'), configuration, host)).toBe(keys[0]);
    expect(agronomyScope({ status: 'loading' }, configuration, host)).toBeNull();
    expect(agronomyScope({ status: 'unavailable' }, { configurationError: 'network' }, host)).toBeNull();
    const owner = createAgronomyDraftStore(keys[0], { indexedDB });
    const draft = fresh();
    await owner.save(draft, null);
    for (const key of keys.slice(1)) {
      const other = createAgronomyDraftStore(key, { indexedDB });
      expect((await other.read()).drafts).toEqual({});
      await other.close();
    }
    expect((await owner.read()).drafts[draft.id].snapshot).toEqual(draft.snapshot);
    await owner.close();
  });

  it('refuse l’écriture périmée, la recréation après suppression et une action devenue inactive', async () => {
    const indexedDB = new IDBFactory();
    const a = createAgronomyDraftStore('visitor', { indexedDB });
    const b = createAgronomyDraftStore('visitor', { indexedDB });
    const draft = fresh();
    await a.save(draft, null);
    const changed = await b.save({ ...draft, step: 'texture' }, 1);
    expect(changed.revision).toBe(2);
    await expect(a.save(draft, 1)).rejects.toMatchObject({ code: 'conflict' });
    await expect(a.remove(draft.id, 1)).rejects.toMatchObject({ code: 'conflict' });
    await expect(a.save(fresh(), null, () => false)).rejects.toThrow('Le compte a changé');
    expect((await a.read()).drafts[draft.id].step).toBe('texture');
    await b.remove(draft.id, 2);
    await expect(a.save(changed, 2)).rejects.toMatchObject({ code: 'conflict' });
    expect((await a.read()).drafts).toEqual({});
    await a.close();
    await b.close();
  });
});
