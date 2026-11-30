import { createScopedRepository } from './personal-idb.js';
import { personalScope } from './drill-personal-store.js';
export function definePersonalSnapshot({ databaseName, table, columns, saveRpc, validateValue, emptyValue }) {
  const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
  const revision = value => Number.isSafeInteger(value) && value >= 0;
  const problem = code => Object.assign(new Error(code), { code });
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const emptyDocument = scope => ({ version: 1, scope, observed: false, remote: null, draft: null });

  function rowFrom(row, user) {
    if (!row || row.user_id !== user || !uuid.test(row.operation_id) ||
        !revision(row.revision) || row.revision === 0 || !Number.isFinite(Date.parse(row.updated_at))) throw problem('invalid');
    const { user_id, operation_id, revision: current, updated_at } = row;
    return { user_id, preferences: validateValue(row.preferences), operation_id, revision: current, updated_at };
  }

  function validateDocument(doc, scope) {
    if (doc?.version !== 1) throw problem('future');
    if (doc.scope !== scope) throw problem('ownership');
    if (typeof doc.observed !== 'boolean' || (!doc.observed && doc.remote !== null)) throw problem('invalid');
    const remote = doc.remote === null ? null : rowFrom(doc.remote, JSON.parse(scope)[2]);
    let draft = null;
    if (doc.draft !== null) {
      const { token, base, requested, value } = doc.draft || {};
      if (typeof token !== 'string' || !uuid.test(token) || (base !== null && !revision(base)) ||
          typeof requested !== 'boolean') throw problem('invalid');
      draft = { token, base, requested, value: validateValue(value) };
    }
    return { version: 1, scope, observed: doc.observed, remote, draft };
  }

  function createRepository(scope, options) {
    return createScopedRepository(scope, { ...options, databaseName: databaseName,
      empty: emptyDocument, validate: validateDocument });
  }

  function createTransport(client, auth, userId, { signal, active }) {
    async function checked(build) {
      if (!active()) throw problem('session_changed');
      const verified = await auth.verifiedSession(userId);
      if (!active() || verified.userId !== userId || !verified.accessToken) throw problem('session_changed');
      const timeout = AbortSignal.timeout(15000);
      const result = await build().retry(false).setHeader('Authorization', `Bearer ${verified.accessToken}`)
        .abortSignal(signal ? AbortSignal.any([timeout, signal]) : timeout);
      if (!active()) throw problem('session_changed');
      if (result.error) throw result.error;
      return result.data;
    }
    return {
      async read() {
        const rows = await checked(() => client.from(table).select(columns).eq('user_id', userId).limit(2));
        if (!Array.isArray(rows) || rows.length > 1) throw problem('invalid');
        return rows.length ? rowFrom(rows[0], userId) : null;
      },
      async save(draft, base) {
        const data = await checked(() => client.rpc(saveRpc, {
          p_user_id: userId, p_preferences: draft.value, p_operation_id: draft.token, p_expected_revision: base,
        }));
        if (!['saved', 'conflict'].includes(data?.status)) throw problem('invalid');
        const row = data.row === null ? null : rowFrom(data.row, userId);
        if (data.status === 'saved' && (row?.operation_id !== draft.token || row.revision !== base + 1 ||
            !same(row.preferences, draft.value))) throw problem('invalid');
        return { status: data.status, row };
      },
    };
  }

  function createSession(configuration, auth, userId, options) {
    const scope = personalScope({ ...configuration, userId });
    const repository = createRepository(scope);
    const transport = createTransport(configuration.client, auth, userId, options);
    const { active } = options;
    const read = () => repository.read();
    function change(edit) {
      return repository.change(doc => { edit(doc); return doc; }, active);
    }
    function expectDraft(doc, token) {
      if ((doc.draft?.token ?? null) !== token) throw problem('local_conflict');
    }
    function reconcile(doc, row) {
      if (doc.remote && (!row || row.revision < doc.remote.revision)) return;
      doc.observed = true;
      doc.remote = row;
      if (doc.draft?.requested && row?.operation_id === doc.draft.token && same(row.preferences, doc.draft.value)) doc.draft = null;
    }
    return {
      read,
      close: () => repository.close(),
      async refresh() {
        const remote = await transport.read();
        return change(doc => reconcile(doc, remote));
      },
      edit(token, base, value) {
        const preferences = validateValue(value);
        return change(doc => {
          expectDraft(doc, token);
          const matchesSaved = same(doc.remote?.preferences ?? emptyValue(), preferences);
          doc.draft = matchesSaved && (!doc.draft?.requested || same(doc.draft.value, preferences)) ? null
            : { token: crypto.randomUUID(), base, requested: false, value: preferences };
        });
      },
      saveLocally(previous, value, { requested = true } = {}) {
        const preferences = validateValue(value);
        return change(doc => {
          const before = previous.draft;
          const acknowledged = before?.requested && !doc.draft && doc.remote?.operation_id === before.token &&
            same(doc.remote.preferences, before.value);
          // Confirmation of the exact snapshot already displayed leaves the editor valid.
          if (!acknowledged) {
            expectDraft(doc, before?.token ?? null);
            if (!doc.draft && doc.remote?.revision !== previous.remote?.revision) throw problem('local_conflict');
          }
          if (same(doc.draft?.value ?? doc.remote?.preferences ?? emptyValue(), preferences)) return;
          doc.draft = { token: crypto.randomUUID(), base: doc.draft ? doc.draft.base :
            doc.remote?.revision ?? (doc.observed ? 0 : null), requested, value: preferences };
        });
      },
      resolveDraft(previous, keep, rebase) {
        return change(doc => {
          expectDraft(doc, previous.draft?.token ?? null);
          if (!doc.draft || doc.remote?.revision !== previous.remote?.revision) throw problem('local_conflict');
          if (!keep) { doc.draft = null; return; }
          doc.draft.token = crypto.randomUUID();
          if (rebase) doc.draft.base = doc.remote?.revision ?? 0;
          doc.draft.requested = true;
        });
      },
      reset(token) {
        return change(doc => { expectDraft(doc, token); doc.draft = null; });
      },
      async request(token, rebase = false) {
        return change(doc => {
          expectDraft(doc, token);
          if (!doc.draft) return;
          if (rebase || !doc.draft.requested) doc.draft.token = crypto.randomUUID();
          if (rebase) doc.draft.base = doc.remote?.revision ?? 0;
          doc.draft.requested = true;
        });
      },
      async sync(doc) {
        let pending = doc.draft;
        if (!pending?.requested) return { doc, status: 'idle' };
        // Read before the first write when the draft has no verified starting revision.
        if (!doc.observed) {
          doc = await this.refresh();
          if (doc.draft?.token !== pending.token) return { doc, status: 'idle' };
          pending = doc.draft;
        }
        if (pending.base === null && doc.remote) return { doc, status: 'conflict' };
        const response = await transport.save(pending, pending.base ?? 0);
        doc = await change(next => {
          // A response from one tab must never remove a newer draft from another.
          if (response.row || next.remote?.revision === pending.base) reconcile(next, response.row);
        });
        return { doc, status: response.status };
      },
    };
  }
  return { emptyDocument, rowFrom, validateDocument, createRepository, createTransport, createSession };
}

export function snapshotConflict(doc) {
  return Boolean(doc?.draft && doc.observed &&
    doc.draft.base !== (doc.remote?.revision ?? 0) &&
    (doc.draft.base !== null || doc.remote));
}
