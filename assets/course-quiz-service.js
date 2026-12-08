import { getAuthService } from './auth-service.js';
import { getSupabaseClient } from './supabase-client.js';
import { courseCatalogue } from './content.js';
import { recordQuizAttempt } from './exam-stats.js';
import { createCourseQuizRepository, personalScope, clone, LocalCourseQuizError } from './course-quiz-store.js';
import { mutateCourse, recordPersonalQuiz, prepareNextOperation, acknowledgeOperation, reconcileHistory, projectProgress, resolveConflict, validUUID, CourseQuizSyncError } from './course-quiz-model.js';
import { previewLegacyImport, applyLegacyImport } from './course-quiz-import.js';
import { createCourseQuizTransport, classifyCourseQuizError } from './course-quiz-transport.js';
import { delayFor } from './sync-runtime.js';
import { subscribePrivacy } from './privacy-events.js';

export const VISITOR_PROGRESS_KEY = 'bprea-demo-progress-v1';
export const IMPORT_PROVENANCE_KEY = 'bprea-demo-progress-provenance-v1';
const channelName = 'mon-bprea-course-quiz-personal-v1';
const unavailable = error => ({ progress: {}, error, warnings: [] });
const isRecord = value => value && typeof value === 'object' && !Array.isArray(value);
function openBroadcast() { try { return globalThis.BroadcastChannel ? new BroadcastChannel(channelName) : null; } catch { return null; } }

export function readVisitorProgress(storage = globalThis.localStorage) {
  try {
    const raw = storage.getItem(VISITOR_PROGRESS_KEY);
    if (raw === null) return { progress: {}, error: null, warnings: [] };
    try { const value = JSON.parse(raw); if (isRecord(value)) return { progress: value, error: null, warnings: [] }; } catch { /* Preserve the original text. */ }
    return { progress: { progressArchive: [raw] }, error: null, warnings: ['L’historique local illisible est conservé dans sa sauvegarde d’origine.'] };
  } catch { return unavailable('Le stockage local est inaccessible. La progression ne peut pas être enregistrée.'); }
}

export function createCourseQuizService({ auth, configuration, repositoryFactory = createCourseQuizRepository,
  transportFactory = createCourseQuizTransport, storage = globalThis.localStorage, catalogue = courseCatalogue,
  now = () => Date.now(), randomUUID = () => globalThis.crypto.randomUUID(),
  schedule = setTimeout, cancel = clearTimeout, broadcast = openBroadcast() } = {}) {
  let mode = 'blocked'; let scope = null; let document = null; let repository = null; let transport = null;
  let view = unavailable('Vérification du compte…'); let syncState = 'loading'; let syncError = null;
  let generation = 0; let stopped = false; let ready; let currentRun = null; let controller; let timer;
  let lastAuthStatus = null; let pullVersion = 1; let pulledVersion = 0; let lastPull = 0; let failures = 0; let localWrites = 0;
  const subscribers = new Set(); const listeners = [];
  const pending = () => document?.operations.filter(op => op.state === 'pending').length || 0;
  const active = current => !stopped && generation === current && mode === 'personal';
  const reliable = saved => !!saved && (!!saved.lastReconciledAt || saved.operations.length > 0 ||
    Object.keys(saved.courses).length > 0 || Object.keys(saved.attempts).length > 0 || saved.imports.length > 0);
  function snapshot() {
    const visible = !view.error && mode === 'personal';
    return { mode, scope, view: clone(view), sync: { state: localWrites && syncState !== 'session' ? 'saving' : syncState, error: syncError, pending: visible ? pending() : 0,
      conflicts: visible ? clone(document?.conflicts || []) : [], operations: visible ? clone(document?.operations.filter(op => ['error', 'blocked'].includes(op.state)) || []) : [],
      imports: (visible ? document?.imports || [] : []).map(manifest => ({ id: manifest.id, summary: clone(manifest.summary), warnings: clone(manifest.warnings || []) })) } };
  }
  function notify() { const state = snapshot(); subscribers.forEach(fn => fn(state)); }
  function update(saved) {
    document = saved;
    view = reliable(saved) ? { progress: projectProgress(saved), error: null, warnings: [] }
      : unavailable(syncState === 'offline' ? 'La connexion est indisponible et aucun cache personnel fiable n’est disponible sur cet appareil.'
        : ['error', 'storage-error'].includes(syncState) ? syncError || 'La progression du compte est indisponible et aucun cache personnel fiable n’est disponible sur cet appareil.'
          : 'Chargement de la progression personnelle…');
    if (syncState === 'session') view = unavailable('L’identité doit être vérifiée à nouveau. Reconnecte-toi au même compte pour retrouver la progression conservée.');
  }
  async function refresh(current = generation, repo = repository) {
    const saved = await repo.read();
    if (active(current)) { update(saved); notify(); }
  }
  function invalidate() { generation++; localWrites = 0; controller?.abort(); cancel(timer); timer = null; currentRun = null; }
  function writing() { localWrites++; syncState = 'saving'; syncError = null; notify(); }
  function wrote(current) {
    if (!active(current)) return;
    localWrites = Math.max(0, localWrites - 1);
    if (!localWrites && syncState === 'saving') syncState = auth.getState().status === 'offline' ? 'offline' : pending() ? 'pending' : 'local';
    notify();
  }
  async function identity(state) {
    const previous = lastAuthStatus; lastAuthStatus = state.status;
    const userId = ['authenticated', 'offline'].includes(state.status) ? state.user?.id : null;
    const nextScope = userId && configuration.client ? personalScope({ ...configuration, userId }) : null;
    if (nextScope && nextScope === scope && mode === 'personal') {
      if (state.status === 'offline') { invalidate(); syncState = 'offline'; if (document) update(document); notify(); }
      else if (previous === 'offline' || syncState === 'session') {
        syncState = 'pending'; if (document) update(document); notify(); requestSync(true);
      }
      return;
    }
    invalidate(); document = null; scope = nextScope; repository = null; transport = null;
    syncError = null; failures = 0; lastPull = 0; pullVersion = 1; pulledVersion = 0;
    if (!userId || !nextScope) {
      const visitor = state.status === 'anonymous' || state.status === 'unavailable' && configuration.configurationError !== 'network';
      mode = visitor ? 'visitor' : 'blocked'; syncState = visitor ? 'visitor' : 'session';
      view = visitor ? readVisitorProgress(storage) : unavailable(state.error || 'Identité indisponible. Aucune progression personnelle n’est affichée.');
      notify(); return;
    }
    mode = 'personal'; syncState = state.status === 'offline' ? 'offline' : 'loading';
    view = unavailable('Chargement du cache personnel…'); notify();
    const current = generation;
    const repo = repositoryFactory(scope, { onCommit: () => broadcast?.postMessage(nextScope) });
    repository = repo; transport = transportFactory(configuration.client, auth, userId);
    try {
      await refresh(current, repo);
      if (!active(current)) return;
      syncState = state.status === 'offline' ? 'offline' : pending() ? 'pending' : 'local';
      update(document); notify();
      if (state.status === 'authenticated') requestSync(true);
    } catch (error) {
      if (active(current)) { syncState = 'storage-error'; syncError = error.message; view = unavailable(error.message); notify(); }
    }
  }

  function requestSync(pull = false) {
    if (pull) pullVersion++;
    if (stopped || mode !== 'personal' || ['storage-error', 'session'].includes(syncState) || auth.getState().status !== 'authenticated') return;
    cancel(timer); timer = schedule(() => { timer = null; synchronize(); }, 0);
  }
  async function scan(connection, options) {
    // Re-read a complete scan to recover rows that became visible behind a
    // previous cursor. Bounded passes, then periodic complete scans converge.
    let history; let previous = null;
    const courses = new Map(); const attempts = new Map();
    const canonical = value => JSON.stringify(value, (_, item) => isRecord(item)
      ? Object.fromEntries(Object.keys(item).sort().map(key => [key, item[key]])) : item);
    const inconsistent = () => { throw Object.assign(new Error('Les lectures distantes divergent. Le cache précédent est conservé.'), { code: 'protocol' }); };
    for (let pass = 0; pass < 3; pass++) {
      history = await connection.readHistory(options);
      for (const row of history.courses) {
        const prior = courses.get(row.lesson_id);
        if (prior?.revision === row.revision && canonical(prior) !== canonical(row)) inconsistent();
        if (!prior || prior.revision < row.revision) courses.set(row.lesson_id, row);
      }
      for (const row of history.attempts) {
        const prior = attempts.get(row.attempt_id);
        if (prior && canonical(prior) !== canonical(row)) inconsistent();
        attempts.set(row.attempt_id, row);
      }
      const key = JSON.stringify(history);
      if (key === previous) break;
      previous = key;
    }
    return { courses: [...courses.values()], attempts: [...attempts.values()] };
  }
  function finishState() {
    syncState = document.conflicts.some(item => !item.resolved) ? 'conflict'
      : document.operations.some(op => op.state === 'error') ? 'error' : pending() ? 'pending' : 'synced';
    syncError = null; update(document);
  }
  async function synchronize() {
    if (currentRun) return currentRun.promise;
    if (stopped || mode !== 'personal' || ['storage-error', 'session'].includes(syncState) || auth.getState().status !== 'authenticated') return;
    const current = generation; const repo = repository; const connection = transport;
    const userId = auth.getState().user?.id;
    if (!repo || !userId) return;
    const abort = new AbortController(); controller = abort;
    const options = { signal: abort.signal, active: () => active(current) };
    const record = { promise: null }; currentRun = record;
    syncState = 'syncing'; syncError = null; notify();
    record.promise = (async () => {
      let operation = null;
      try {
        if (pullVersion > pulledVersion || now() - lastPull >= 60000) {
          const requested = pullVersion;
          const history = await scan(connection, options);
          if (!active(current)) return;
          await repo.change(saved => reconcileHistory(saved, history, userId, new Date(now()).toISOString()), options.active);
          if (!active(current)) return;
          lastPull = now(); pulledVersion = requested;
        }
        for (;;) {
          if (!active(current)) return;
          operation = await repo.change(saved => prepareNextOperation(saved, now()), options.active);
          if (!operation) break;
          const response = await connection.send(operation, options);
          if (!active(current)) return;
          await repo.change(saved => acknowledgeOperation(saved, operation.id, response, userId), options.active);
        }
        if (!active(current)) return;
        await refresh(current, repo);
        if (!active(current)) return;
        failures = 0; finishState();
      } catch (error) {
        if (!active(current)) return;
        const issue = classifyCourseQuizError(error);
        syncState = error.code === 'local_storage' ? 'storage-error' : issue.kind === 'session' ? 'session' : issue.kind === 'permanent' ? 'error' : 'offline';
        syncError = error.code === 'local_storage' ? error.message : issue.message;
        if (operation && error.code !== 'local_storage') {
          try {
            await repo.change(saved => {
              const op = saved.operations.find(item => item.id === operation.id && item.state === 'pending');
              if (op) { op.failures++; op.retryAt = now() + delayFor(op.failures); op.error = issue.code; if (issue.kind === 'permanent') op.state = 'error'; }
            }, options.active);
          } catch (storageError) { syncState = 'storage-error'; syncError = storageError.message; }
        }
        failures++;
        try { await refresh(current, repo); } catch { /* Keep the last committed view. */ }
        if (active(current) && !['storage-error', 'session', 'error'].includes(syncState)) {
          timer = schedule(() => { timer = null; synchronize(); }, delayFor(failures));
        }
      } finally {
        if (active(current)) {
          if (currentRun === record) currentRun = null;
          notify();
          if (!timer && document && !['storage-error', 'session', 'error', 'offline'].includes(syncState)) {
            const next = prepareNextOperation(clone(document), now());
            const retries = document.operations.filter(op => op.state === 'pending' && op.retryAt > now()).map(op => op.retryAt);
            const delay = pullVersion > pulledVersion || next ? 0 : retries.length ? Math.max(1, Math.min(...retries) - now()) : 60000;
            timer = schedule(() => { timer = null; synchronize(); }, delay);
          }
        }
      }
    })();
    return record.promise;
  }

  function visitorChange(action, lessonId, value) {
    const source = readVisitorProgress(storage);
    if (source.error) return { error: source.error };
    const previous = source.progress[lessonId];
    const entry = action === 'quiz' ? recordQuizAttempt(previous, value)
      : { ...(isRecord(previous) ? previous : {}), ...(previous != null && !isRecord(previous) ? { progressArchive: [previous] } : {}), done: value };
    const next = { ...source.progress, [lessonId]: entry };
    try { storage.setItem(VISITOR_PROGRESS_KEY, JSON.stringify(next)); }
    catch { return { error: 'La progression n’a pas été enregistrée : le stockage local est inaccessible ou plein.' }; }
    view = readVisitorProgress(storage); notify(); return { progress: next, error: null };
  }
  function committed(commit, current, pull = false) {
    if (active(current)) {
      // This snapshot is returned by the SAME committed IDB transaction as the
      // result. A second read cannot turn a durable save into a retryable save
      // failure, which would otherwise allocate a second quiz UUID.
      update(commit.saved); syncState = auth.getState().status === 'offline' ? 'offline' : 'pending';
      syncError = null; notify(); requestSync(pull);
    } else if (!stopped && mode === 'personal' && scope === commit.saved.scope) {
      // An offline transition may invalidate the generation after the commit.
      // Re-read the current same-account cache without revoking that success.
      const resumed = generation; const repo = repository;
      refresh(resumed, repo).then(() => {
        if (active(resumed)) { syncState = auth.getState().status === 'offline' ? 'offline' : 'pending'; notify(); requestSync(pull); }
      }).catch(() => {
        if (active(resumed)) { syncState = 'storage-error'; syncError = 'La progression est enregistrée sur cet appareil, mais sa relecture est indisponible. Actualise pour la retrouver.'; notify(); }
      });
    }
    return mode === 'personal' && scope === commit.saved.scope
      ? { ...commit.result, error: null, savedLocally: true }
      : { error: null, savedLocally: true, accountChanged: true };
  }
  async function change(action, lessonId, value) {
    const intendedGeneration = generation; const intendedScope = scope;
    await ready;
    if (intendedGeneration !== generation || intendedScope !== scope) return { error: 'Le compte a changé pendant le chargement. Aucune action n’a été enregistrée dans le nouveau compte.' };
    if (mode === 'visitor') {
      try { return visitorChange(action, lessonId, value); } catch (error) { return { error: error.message }; }
    }
    if (mode !== 'personal' || view.error || syncState === 'storage-error') return { error: view.error || syncError || 'La progression personnelle est indisponible.' };
    const current = generation; const repo = repository;
    const beforeSave = syncState; writing();
    try {
      const commit = await repo.change(saved => {
        const result = action === 'quiz' ? recordPersonalQuiz(saved, lessonId, value, randomUUID) : mutateCourse(saved, lessonId, value, randomUUID);
        return { result, saved: clone(saved) };
      }, () => active(current));
      return committed(commit, current);
    } catch (error) {
      if (active(current)) { syncError = error.message; syncState = error.code === 'local_storage' ? 'storage-error' : beforeSave; notify(); }
      return { error: error.message };
    } finally { wrote(current); }
  }

  function readProvenance() {
    const id = storage.getItem(IMPORT_PROVENANCE_KEY);
    if (id !== null && !validUUID(id)) throw new CourseQuizSyncError('import_ambiguous', 'La provenance de la sauvegarde locale est illisible. Aucun import n’est lancé.');
    return id;
  }
  function checkImportSource(preview) {
    if (storage.getItem(VISITOR_PROGRESS_KEY) !== preview.raw || readProvenance() !== preview.provenance) {
      throw new CourseQuizSyncError('import_source_changed', 'La sauvegarde locale a changé depuis la prévisualisation. Annule puis examine à nouveau son contenu.');
    }
  }
  const service = {
    async start() { await ready; return snapshot(); },
    getState: snapshot,
    subscribe(fn) { subscribers.add(fn); fn(snapshot()); return () => subscribers.delete(fn); },
    setCourseDone: (lessonId, done) => change('course', lessonId, done),
    recordQuiz: (lessonId, attempt) => change('quiz', lessonId, attempt),
    async previewImport() {
      const intendedGeneration = generation; const intendedScope = scope;
      await ready;
      if (intendedGeneration !== generation || intendedScope !== scope) return { available: false, error: 'Le compte a changé. Prévisualise à nouveau l’import pour ce compte.' };
      if (mode !== 'personal' || view.error) return { available: false, error: view.error || 'Un compte vérifié est nécessaire pour importer.' };
      try {
        const raw = storage.getItem(VISITOR_PROGRESS_KEY);
        const preview = previewLegacyImport(raw, catalogue);
        return { ...preview, scope, generation, provenance: preview.available ? readProvenance() : null };
      } catch (error) { return { available: false, error: error.message || 'La sauvegarde locale est inaccessible.' }; }
    },
    async confirmImport(preview) {
      const intendedGeneration = generation; const intendedScope = scope;
      await ready;
      if (intendedGeneration !== generation || intendedScope !== scope) return { error: 'Le compte a changé. Aucun import n’a été créé dans le nouveau compte.' };
      const current = generation; const repo = repository;
      let saving = false;
      if (mode !== 'personal' || view.error || !preview?.available || preview.error || preview.scope !== scope || preview.generation !== current) return { error: 'L’import doit être prévisualisé et confirmé pour ce compte.' };
      const source = { raw: preview.raw, provenance: preview.provenance };
      try {
        checkImportSource(source);
        const replay = document.imports.some(manifest => manifest.raw === source.raw && manifest.provenance === source.provenance);
        if (!replay) {
          if (auth.getState().status !== 'authenticated') return { error: 'Une connexion est nécessaire pour vérifier l’historique du compte avant un premier import. La sauvegarde locale reste intacte.' };
          const requested = ++pullVersion;
          await synchronize();
          // A run already in progress may have captured an older request.
          if (active(current) && pulledVersion < requested && !['offline', 'session', 'storage-error', 'error'].includes(syncState)) await synchronize();
          if (!active(current)) return { error: 'Le compte a changé. Prévisualise à nouveau la sauvegarde pour ce compte.' };
          if (pulledVersion < requested || syncState === 'session') return { error: 'L’historique distant n’a pas pu être vérifié. Aucun import nouveau n’est créé ; réessaie après le retour de la connexion.' };
        }
        const canCommit = () => active(current) && syncState !== 'session' && (replay || auth.getState().status === 'authenticated');
        if (!canCommit()) return { error: 'Le compte ou la session a changé. Prévisualise à nouveau la sauvegarde.' };
        writing(); saving = true;
        const commit = await repo.change(saved => {
          // Recheck inside the transaction, after the account and erasure guards.
          checkImportSource(source);
          const provenance = source.provenance ?? randomUUID();
          const result = applyLegacyImport(saved, { raw: source.raw, provenance, catalogue, replayOnly: replay }, randomUUID);
          checkImportSource(source);
          // An aborted IDB commit can leave this source marker alone. Only the
          // committed manifest proves that an import was accepted.
          if (source.provenance === null) storage.setItem(IMPORT_PROVENANCE_KEY, provenance);
          return { result, saved: clone(saved) };
        }, canCommit);
        return committed(commit, current);
      } catch (error) {
        if (active(current)) { syncError = error.message; syncState = error.code === 'local_storage' ? 'storage-error' : document?.conflicts.some(item => !item.resolved) ? 'conflict' : pending() ? 'pending' : 'local'; notify(); }
        return { error: error.message };
      } finally { if (saving) wrote(current); }
    },
    async resolveConflict(id, choice) {
      const intendedGeneration = generation; const intendedScope = scope;
      await ready;
      if (intendedGeneration !== generation || intendedScope !== scope) return { error: 'Le compte a changé. Aucune résolution n’a été créée dans le nouveau compte.' };
      if (mode !== 'personal' || view.error) return { error: 'La progression personnelle doit être disponible pour résoudre un conflit.' };
      const current = generation; const repo = repository;
      const beforeSave = syncState; writing();
      try {
        const commit = await repo.change(saved => {
          const result = resolveConflict(saved, id, choice, randomUUID);
          return { result, saved: clone(saved) };
        }, () => active(current));
        return committed(commit, current, true);
      } catch (error) {
        if (active(current)) { syncState = error.code === 'local_storage' ? 'storage-error' : beforeSave; syncError = error.message; }
        return { error: error.message };
      } finally { wrote(current); }
    },
    async retry() {
      const intendedGeneration = generation; const intendedScope = scope; const intendedUser = auth.getState().user?.id;
      await ready;
      if (intendedGeneration !== generation || intendedScope !== scope) return snapshot();
      if (mode !== 'personal' || ['session', 'offline'].includes(syncState) || auth.getState().status === 'offline') {
        try { await auth.retry(); await ready; } catch { return snapshot(); }
      }
      if (intendedScope && intendedScope !== scope || intendedUser && intendedUser !== auth.getState().user?.id) return snapshot();
      if (mode !== 'personal') return snapshot();
      const current = generation; const repo = repository;
      try {
        cancel(timer); timer = null;
        await refresh(current, repo);
        if (!active(current)) return snapshot();
        syncState = 'local'; update(document);
        await repo.change(saved => { for (const op of saved.operations) if (op.state === 'pending') op.retryAt = 0; }, () => active(current));
        if (!active(current)) return snapshot();
        pullVersion++; await synchronize();
      } catch (error) { if (active(current)) { syncState = 'storage-error'; syncError = 'Le cache personnel ne peut pas être relu. Les données déjà enregistrées sont conservées ; actualise pour réessayer.'; notify(); } }
      return snapshot();
    },
    synchronize,
    stop() { stopped = true; invalidate(); unsubscribe(); unPrivacy(); broadcast?.close(); listeners.forEach(remove => remove()); document = null; scope = null; mode = 'blocked'; view = unavailable('Recharge la page pour vérifier le compte.'); notify(); },
  };
  let privacyPaused = false;
  const unPrivacy = subscribePrivacy(phase => {
    privacyPaused = phase === 'suspend'; invalidate(); document = null; mode = 'blocked';
    view = unavailable('Vérification des caches après une action de confidentialité…'); syncState = 'storage-error'; notify();
    if (!privacyPaused) ready = identity(auth.getState());
  });
  const unsubscribe = auth.subscribe(state => {
    if (privacyPaused) return;
    ready = identity(state).catch(() => {
      invalidate(); mode = 'blocked'; scope = null; document = null; syncState = 'session';
      view = unavailable('L’identité personnelle est indisponible. Aucune donnée privée n’est affichée.'); notify();
    });
  });
  if (broadcast) broadcast.onmessage = event => {
    if (mode !== 'personal' || event.data !== scope) return;
    const current = generation; const repo = repository;
    refresh(current, repo).then(() => { if (active(current)) requestSync(); }).catch(error => {
      if (active(current)) { syncState = 'storage-error'; syncError = error.message; view = unavailable(error.message); notify(); }
    });
  };
  function listen(target, event, fn) { if (target?.addEventListener) { target.addEventListener(event, fn); listeners.push(() => target.removeEventListener(event, fn)); } }
  listen(globalThis.window, 'online', () => service.retry());
  listen(globalThis.window, 'storage', event => { if (mode === 'visitor' && event.key === VISITOR_PROGRESS_KEY) { view = readVisitorProgress(storage); notify(); } });
  listen(globalThis.document, 'visibilitychange', () => { if (!globalThis.document.hidden) requestSync(now() - lastPull >= 60000); });
  return service;
}

let servicePromise;
export function getCourseQuizService() {
  if (!servicePromise) servicePromise = (async () => {
    const [auth, configuration] = await Promise.all([getAuthService(), getSupabaseClient().catch(() => ({ client: null, configurationError: 'network' }))]);
    const service = createCourseQuizService({ auth, configuration }); await service.start(); return service;
  })();
  return servicePromise;
}
