
import { createScopedRepository, readScopedSnapshot } from '../personal-idb.js';
import { uuidPattern } from '../drill-personal-store.js';
import { criteria, measurementLabels } from './farm-durability.js';
import { FARM_VERSION } from './farm-scenario.js';

export const FARM_DB = 'mon-bprea-farm-drafts-v1';
export const FARM_LIMIT = 8;
const version = 1;
const kinds = ['training', 'free'];
const statuses = ['active', 'abandoned', 'finished'];
const answerKeys = new Set(Object.values(criteria).flat().map(({ id }) => id));
const plain = (value, limit) => typeof value === 'string' && value.length <= limit && !value.includes('\0');
const record = value => Boolean(value && typeof value === 'object' && !Array.isArray(value));
const revisionValid = value => Number.isSafeInteger(value) && value >= 1;
const fieldsValid = (fields, test) => record(fields) && Object.entries(fields).every(test);
const identifier = key => /^[a-z][a-z0-9-]{0,80}$/i.test(key);

class FarmError extends Error {
  constructor(message = 'Impossible d’enregistrer sur cet appareil. Vérifie le stockage du navigateur.', code = 'storage') {
    super(message);
    this.code = code;
  }
}

function unknown() {
  return new FarmError('Version ou données locales illisibles. Les dossiers existants sont conservés sans modification.', 'format');
}

function validateSnapshot(snapshot) {
  return snapshot?.version === FARM_VERSION && plain(snapshot.id, 180) && plain(snapshot.title, 180) &&
    /^\d{1,10}$/.test(snapshot.seed) && Number(snapshot.seed) <= 0xffffffff &&
    record(snapshot.farm?.data) && Array.isArray(snapshot.bulletin) && snapshot.bulletin.length > 0 &&
    snapshot.bulletin.length <= 9 && snapshot.bulletin.every(group => plain(group?.title, 180) &&
      Array.isArray(group.rows) && group.rows.length <= 35 && group.rows.every(row => plain(row?.label, 240) &&
        (plain(row.value, 1200) || Number.isFinite(row.value)) && (row.unit === undefined || plain(row.unit, 80)))) &&
    Array.isArray(snapshot.steps) && snapshot.steps.length > 0 && snapshot.steps.length <= 11 &&
    snapshot.steps.every(step => identifier(step?.id) && plain(step.title, 180) && plain(step.instructions, 2400) && plain(step.correction, 2400) &&
      Array.isArray(step.rubric) && step.rubric.every(value => plain(value, 180)) &&
      Array.isArray(step.sources) && step.sources.every(value => Number.isInteger(value) && value >= 0 && value < snapshot.bulletin.length) &&
      Array.isArray(step.fields) && step.fields.length <= 24 && step.fields.every(field => field && identifier(field.id) && plain(field.label, 320) &&
        (field.type === 'text' || field.type === 'number' && Number.isFinite(field.expected) && Number.isFinite(field.tolerance) &&
          field.tolerance > 0 && Array.isArray(field.conversions) || field.type === 'choice' && Array.isArray(field.choices) &&
          field.choices.every(choice => identifier(choice?.id) && plain(choice.label, 360)) &&
          field.choices.some(choice => choice.id === field.expected))));
}

function validateDraft(draft, id) {
  if (draft?.id !== id || !uuidPattern.test(id) || !revisionValid(draft.revision) || !Number.isFinite(Date.parse(draft.modifiedAt)) ||
      !kinds.includes(draft.kind) || !statuses.includes(draft.status)) throw unknown();
  if (draft.kind === 'free') {
    const data = draft.data;
    const valid = plain(data?.scope, 220) && plain(data.notes, 2400) &&
      [null, true, false].includes(data.scopeCompatible) &&
      fieldsValid(data.measures, ([key, value]) => Object.hasOwn(measurementLabels, key) && plain(value, 40)) &&
      fieldsValid(data.answers, ([key, value]) => answerKeys.has(key) && ['yes', 'no', 'unknown', 'na'].includes(value));
    if (!valid) throw unknown();
    return draft;
  }
  if (!validateSnapshot(draft.snapshot) || !draft.snapshot.steps.some(step => step.id === draft.step) ||
      !fieldsValid(draft.answers, ([key, value]) => draft.snapshot.steps.some(step => step.fields.some(field => field.id === key)) && plain(value, 1200)) ||
      !fieldsValid(draft.corrections, ([key, value]) => {
        const step = draft.snapshot.steps.find(item => item.id === key);
        return step && Array.isArray(value) && value.length === step.fields.length && value.every((item, index) =>
          item?.id === step.fields[index].id && ['correct', 'incorrect', 'conversion', 'propagated', 'self-assess', 'missing'].includes(item.status) &&
          plain(item.message, 500) && (item.expected === undefined || Number.isFinite(item.expected) || plain(item.expected, 360)));
      })) throw unknown();
  return draft;
}

function check(previous, revision) {
  if ((previous?.revision ?? null) !== revision) {
    throw new FarmError('Ce dossier a changé dans un autre onglet. Fais une copie pour conserver les saisies présentes ici.', 'conflict');
  }
}

export function newFarmDraft(kind, snapshot, id = crypto.randomUUID()) {
  const base = { id, kind, status: 'active' };
  return kind === 'training' ? { ...base, snapshot, step: snapshot.steps[0].id, answers: {}, corrections: {} }
    : { ...base, data: { scope: '', scopeCompatible: null, measures: {}, answers: {}, notes: '' } };
}

export function farmStore(scope, options = {}) {
  const empty = () => ({ version, scope, drafts: {}, checklist: null });
  const validate = document => {
    if (document?.version !== version || document.scope !== scope || !record(document.drafts) ||
        Object.keys(document.drafts).length > FARM_LIMIT) throw unknown();
    for (const [id, draft] of Object.entries(document.drafts)) validateDraft(draft, id);
    if (document.checklist !== null && (!revisionValid(document.checklist?.revision) ||
        !fieldsValid(document.checklist.items, ([key, value]) => identifier(key) && typeof value === 'boolean') ||
        Object.keys(document.checklist.items).length > 40)) throw unknown();
    return document;
  };
  const repository = createScopedRepository(scope, { ...options, databaseName: FARM_DB, empty, validate, ErrorType: FarmError });
  let opened = false;
  function change(action, active) {
    opened = true;
    return repository.change(action, active);
  }
  return {
    async read() {
      const { document, privacy } = await readScopedSnapshot(FARM_DB, scope, options).catch(() => {
        throw new FarmError('Impossible de lire les dossiers de ce navigateur.');
      });
      if (privacy && (privacy.version !== 1 || typeof privacy.epoch !== 'string' || privacy.blocked !== false)) {
        throw new FarmError('Les dossiers de cet espace ont été retirés sur cet appareil.', 'local_erased');
      }
      return validate(document ?? empty());
    },
    close: () => opened ? repository.close() : Promise.resolve(),
    save(draft, revision, active) {
      return change(document => {
        const previous = document.drafts[draft.id];
        check(previous, revision);
        if (!previous && Object.keys(document.drafts).length >= FARM_LIMIT) {
          throw new FarmError('Supprime un dossier pour libérer une place parmi les huit de cet espace.', 'limit');
        }
        const updated = validateDraft({ ...draft, revision: (revision ?? 0) + 1, modifiedAt: new Date().toISOString() }, draft.id);
        document.drafts[updated.id] = updated;
        return updated;
      }, active);
    },
    remove(id, revision, active) {
      return change(document => {
        check(document.drafts[id], revision);
        delete document.drafts[id];
      }, active);
    },
    saveChecklist(items, revision, active) {
      return change(document => {
        check(document.checklist, revision);
        document.checklist = { revision: (revision ?? 0) + 1, items };
        return document.checklist;
      }, active);
    },
    clearChecklist(revision, active) {
      return change(document => {
        check(document.checklist, revision);
        document.checklist = null;
      }, active);
    },
  };
}
