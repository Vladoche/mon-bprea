import { getAuthService } from './auth-service.js';
import { getSupabaseClient } from './supabase-client.js';
import { loadCalendar } from './calendar-data.js';
import { emptyCalendar, personaliseCalendar, validateCalendar } from './calendar-model.js';
import { emptyCatalogue, emptyParcours, loadParcoursCatalogue } from './parcours-model.js';
import { createParcoursSession } from './parcours-service.js';
import { definePersonalSnapshot, snapshotConflict } from './personal-snapshot.js';
import { CALENDAR_DB, CALENDAR_TABLE, calendarColumns } from './export-sources.js';
import { personalScope } from './drill-personal-store.js';
import { subscribePrivacy } from './privacy-events.js';
import { classifySyncError, delayFor } from './sync-runtime.js';

export const { emptyDocument: emptyCalendarDocument, validateDocument: validateCalendarDocument,
  rowFrom: calendarRow, createRepository: createCalendarRepository, createSession: createCalendarSession } = definePersonalSnapshot({
    databaseName: CALENDAR_DB, table: CALENDAR_TABLE, columns: calendarColumns,
    saveRpc: 'personal_save_calendar', emptyValue: emptyCalendar, validateValue: validateCalendar,
  });

const connected = state => ['authenticated', 'offline'].includes(state.status);
const scopeChanged = () => Object.assign(new Error('Le compte ou le calendrier a changé. Rouvre cette modification.'), { code: 'local_conflict' });

export function watchCalendar(paint, signal) {
  let reference;
  let catalogue = emptyCatalogue;
  let catalogueRequested = false;
  let auth, job, suspended = false;
  let state = 'loading';

  function view() {
    if (!reference) return;
    const profile = job?.profile;
    const userCalendar = job?.calendar;
    const preferences = profile?.draft?.requested && !snapshotConflict(profile)
      ? profile.draft.value : profile?.remote?.preferences ?? emptyParcours();
    const personal = userCalendar?.draft?.value ?? userCalendar?.remote?.preferences ?? emptyCalendar();
    const result = personaliseCalendar(reference, preferences, catalogue, personal);
    paint({ ...result, catalogue, reference, personal, preferences, scope: job?.scope ?? null, accountScope: job?.accountScope ?? null,
      version: userCalendar, profileVersion: profile,
      editable: Boolean(userCalendar), canEditDates: Boolean(profile?.observed &&
        (!profile.draft || profile.draft.requested) && !snapshotConflict(profile)),
      conflict: snapshotConflict(userCalendar), profileConflict: snapshotConflict(profile),
      state: job?.error || (!job ? state : !userCalendar ? 'loading' : snapshotConflict(userCalendar) ? 'conflict' :
        userCalendar.draft && !userCalendar.draft.requested ? 'restored' : userCalendar.draft || profile?.draft?.requested ? 'pending' : !job.online ? 'offline' :
          !job.confirmed ? 'loading' : 'synced'),
    });
  }

  function stop() {
    if (!job) return;
    const old = job;
    job = null;
    old.controller.abort();
    clearTimeout(old.timer);
    old.calendarService?.close().catch(() => {});
    old.profileService?.close().catch(() => {});
  }

  function schedule(current, delay) {
    clearTimeout(current.timer);
    current.timer = setTimeout(() => void sync(current), delay);
  }

  async function sync(current) {
    if (!current?.active() || !current.calendar || current.busy || current.writing) return;
    current.busy = true;
    current.error = null;
    current.online = navigator.onLine && auth.getState().status === 'authenticated';
    try {
      const domains = [['calendar', current.calendarService], ['profile', current.profileService]];
      const results = await Promise.allSettled(domains.map(async ([key, service]) => {
        const generation = current.generation;
        let doc = await service.read();
        if (!current.active()) return;
        if (current.generation === generation) current[key] = doc;
        if (!current.online) return;
        doc = await service.refresh();
        if (!current.active()) return;
        if (current.generation === generation) current[key] = doc;
        if (doc.draft?.requested && !snapshotConflict(doc) && current.generation === generation) {
          const result = await service.sync(doc);
          if (current.generation === generation) current[key] = result.doc;
        }
      }));
      if (!current.active()) return;
      const failed = results.find(result => result.status === 'rejected');
      if (failed) throw failed.reason;
      current.confirmed = current.online;
      current.failures = 0;
    } catch (error) {
      if (!current.active()) return;
      current.confirmed = false;
      current.error = error.code === 'local_erased' ? 'erased' : 'unavailable';
      if (current.online && !['local_erased', '42P01', 'PGRST205', 'PGRST202'].includes(error.code) &&
          classifySyncError(error).kind === 'transient') schedule(current, delayFor(++current.failures));
    } finally {
      if (current.active()) {
        current.busy = false;
        view();
        if (current.resync) {
          current.resync = false;
          schedule(current, 0);
        }
      }
    }
  }

  async function open(current) {
    try {
      const configuration = await getSupabaseClient();
      if (!current.active()) return;
      current.accountScope = personalScope({ ...configuration, userId: current.id });
      const options = { active: current.active, signal: current.controller.signal };
      current.calendarService = createCalendarSession(configuration, auth, current.id, options);
      current.profileService = createParcoursSession(configuration, auth, current.id, options);
      const [calendar, profile] = await Promise.allSettled([current.calendarService.read(), current.profileService.read()]);
      if (!current.active()) return;
      if (calendar.status === 'fulfilled') current.calendar = calendar.value;
      if (profile.status === 'fulfilled') current.profile = profile.value;
      if (!current.calendar) current.error = calendar.reason?.code === 'local_erased' ? 'erased' : 'unavailable';
      view();
      await sync(current);
    } catch {
      if (!current.active()) return;
      current.error = 'unavailable';
      view();
    }
  }

  function identity(next) {
    if (signal.aborted) return;
    const id = !suspended && connected(next) ? next.user?.id : null;
    const version = auth.getIdentityVersion();
    if (job && job.id === id && job.version === version) {
      job.online = next.status === 'authenticated' && navigator.onLine;
      if (job.online) retry();
      else view();
      return;
    }
    stop();
    state = suspended || next.status === 'loading' ? 'loading' : 'visitor';
    if (id) {
      const current = { id, version, scope: Symbol(), controller: new AbortController(), failures: 0, generation: 0,
        online: next.status === 'authenticated' && navigator.onLine };
      current.active = () => !signal.aborted && job === current && auth.getIdentityVersion() === version &&
        auth.getState().user?.id === id && connected(auth.getState());
      job = current;
      if (!catalogueRequested) {
        catalogueRequested = true;
        void loadParcoursCatalogue(signal).then(value => {
          catalogue = value;
          if (!signal.aborted) view();
        }).catch(() => { catalogueRequested = false; });
      }
      void open(current);
    }
    view();
  }

  function retry() {
    if (!job) return;
    if (job.busy || job.writing) job.resync = true;
    else if (job.calendar) schedule(job, 0);
    else if (job.error) void open(job);
  }

  async function write(scope, key, previous, operation) {
    const current = job;
    if (!current?.active() || current.scope !== scope || !previous || current.writing) throw scopeChanged();
    current.writing = true;
    current.generation++;
    try {
      const service = key === 'calendar' ? current.calendarService : current.profileService;
      const saved = await operation(service, previous);
      if (!current.active()) throw scopeChanged();
      current[key] = saved;
      current.error = null;
      view();
    } finally {
      current.writing = false;
      if (current.active()) retry();
    }
  }

  let unsubscribeAuth;
  const unsubscribePrivacy = subscribePrivacy(phase => {
    suspended = phase === 'suspend';
    if (auth) identity(auth.getState());
  });
  signal.addEventListener('abort', () => { stop(); unsubscribeAuth?.(); unsubscribePrivacy(); }, { once: true });
  window.addEventListener('online', retry, { signal });
  window.addEventListener('offline', () => { if (job) { job.online = false; view(); } }, { signal });
  window.addEventListener('focus', retry, { signal });
  window.addEventListener('pageshow', event => { if (event.persisted) retry(); }, { signal });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) retry(); }, { signal });

  async function reload() {
    reference = await loadCalendar();
    if (!signal.aborted) view();
  }
  void reload();
  void getAuthService().then(service => {
    if (signal.aborted) return;
    auth = service;
    unsubscribeAuth = service.subscribe(identity);
  }).catch(() => { if (!signal.aborted) { state = 'visitor'; view(); } });

  return {
    reload, retry,
    save(scope, previous, value) {
      return write(scope, 'calendar', previous, (service, doc) =>
        service.saveLocally(doc, value, { requested: doc.draft?.requested ?? true }));
    },
    examDate(scope, previous, examId, personalDate) {
      return write(scope, 'profile', previous, (service, doc) => {
        if (!doc.observed || snapshotConflict(doc) || doc.draft && !doc.draft.requested) throw scopeChanged();
        const preferences = doc.draft?.value ?? doc.remote?.preferences;
        if (!preferences?.exams.includes(examId) || examId === 'uc1' && preferences.uc1 !== 'attending') throw scopeChanged();
        const assignments = { ...preferences.assignments,
          [examId]: { sessionId: preferences.assignments[examId]?.sessionId ?? null, personalDate } };
        return service.saveLocally(doc, { ...preferences, assignments });
      });
    },
    saveRestored(scope, previous) {
      if (!previous?.draft || previous.draft.requested) throw scopeChanged();
      return write(scope, 'calendar', previous, (service, doc) => service.resolveDraft(doc, true, false));
    },
    resolve(scope, previous, keep) {
      if (!snapshotConflict(previous)) throw scopeChanged();
      return write(scope, 'calendar', previous, (service, doc) =>
        service.resolveDraft(doc, keep, true));
    },
  };
}
