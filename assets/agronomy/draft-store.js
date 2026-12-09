import { interventionStepIds } from './intervention-diagnostic.js';
import { createScopedRepository, readScopedSnapshot } from '../personal-idb.js';
import { personalScope, uuidPattern } from '../drill-personal-store.js';

export const AGRONOMY_DRAFTS_DB = 'mon-bprea-agronomy-drafts-v1';
export const draftLimit = 8;
const stepIds = ['lecture', 'texture', 'structure', 'biologie', 'humus', 'chimie', 'synthese'];
const stepIdsByVersion = { 'uc3a-1': stepIds, 'uc3b-1': [...stepIds, ...interventionStepIds] };
const statuses = ['active', 'abandoned', 'finished'];
const fieldTypes = ['number', 'choice', 'text'];
const resultStatuses = ['correct', 'incorrect', 'conversion', 'propagated', 'self-assess', 'missing'];
const object = value => Boolean(value && typeof value === 'object' && !Array.isArray(value));
const plainText = (value, limit = 4000) => typeof value === 'string' && value.length <= limit && !value.includes('\0');
const identifier = value => typeof value === 'string' && /^[a-z][a-z0-9-]{0,80}$/i.test(value);

class DraftError extends Error {
  constructor(message = 'Impossible d’enregistrer sur cet appareil. Vérifie le stockage du navigateur.', code = 'storage') {
    super(message);
    this.code = code;
  }
}

function invalidDraft() {
  return new DraftError('Les brouillons de cet espace sont illisibles ou d’une version inconnue. Leur copie locale est conservée.', 'format');
}

function checkRevision(previous, revision) {
  if ((previous?.revision ?? null) !== revision) {
    throw new DraftError('Ce diagnostic a changé dans un autre onglet. Fais une copie pour conserver les saisies de cet onglet.', 'conflict');
  }
}

function validField(field) {
  if (!identifier(field?.id) || !plainText(field.label, 320) || !fieldTypes.includes(field.type) ||
      (field.hint !== undefined && !plainText(field.hint)) ||
      (field.unit !== undefined && !plainText(field.unit, 80))) return false;
  if (field.type === 'choice') {
    return Array.isArray(field.choices) && field.choices.length >= 2 && field.choices.length <= 30 &&
      field.choices.every(choice => identifier(choice?.id) && plainText(choice.label, 400)) &&
      field.choices.some(choice => choice.id === field.expected);
  }
  if (field.type === 'number') {
    return Number.isFinite(field.expected) && Number.isFinite(field.tolerance) && field.tolerance > 0 &&
      Array.isArray(field.conversions) && field.conversions.every(value => Number.isFinite(value) && value > 0);
  }
  return true;
}

export function agronomyScope(state, configuration, { origin, path }) {
  if (['authenticated', 'offline'].includes(state.status) && state.user?.id && configuration.client) {
    return personalScope({ ...configuration, userId: state.user.id });
  }
  if (state.status === 'anonymous' || state.status === 'unavailable' && configuration.configurationError !== 'network') {
    return JSON.stringify(['visitor', origin, path]);
  }
  return null;
}

function validSnapshot(snapshot) {
  const expectedSteps = stepIdsByVersion[snapshot?.version];
  return Array.isArray(expectedSteps) && object(snapshot) && plainText(snapshot.id, 180) && snapshot.familyId === 'DIA02' &&
    ['fundamentals', 'application', 'advanced'].includes(snapshot.levelId) &&
    typeof snapshot.seed === 'string' && /^\d{1,10}$/.test(snapshot.seed) &&
    Number(snapshot.seed) <= 0xffffffff && plainText(snapshot.title, 220) &&
    object(snapshot.scenario) && Array.isArray(snapshot.bulletin) && snapshot.bulletin.length <= 16 &&
    snapshot.bulletin.every(group => plainText(group?.title, 160) && Array.isArray(group.rows) && group.rows.length <= 60 &&
      group.rows.every(row => plainText(row?.label, 240) && (plainText(row.value) || Number.isFinite(row.value)) &&
        (row.unit === undefined || plainText(row.unit, 80)))) &&
    Array.isArray(snapshot.steps) && snapshot.steps.length === expectedSteps.length &&
    snapshot.steps.every((step, index) => step?.id === expectedSteps[index] && plainText(step.title, 160) &&
      plainText(step.instructions) && plainText(step.correction) &&
      (step.rubric === undefined || Array.isArray(step.rubric) && step.rubric.length <= 20 && step.rubric.every(item => plainText(item))) &&
      (step.summary === undefined || Array.isArray(step.summary) && step.summary.length <= 20 &&
        step.summary.every(row => plainText(row?.label, 240) && (plainText(row.value) || Number.isFinite(row.value)) &&
          (row.unit === undefined || plainText(row.unit, 80)))) &&
      Array.isArray(step.fields) && step.fields.length > 0 && step.fields.length <= 30 && step.fields.every(validField));
}

function validateDraft(draft, key = draft?.id) {
  if (!object(draft) || draft.id !== key || !uuidPattern.test(key) ||
      !Number.isSafeInteger(draft.revision) || draft.revision < 1 ||
      !Number.isFinite(Date.parse(draft.modifiedAt)) || !validSnapshot(draft.snapshot) ||
      !draft.snapshot.steps.some(step => step.id === draft.step) || !statuses.includes(draft.status) ||
      !object(draft.answers) || !object(draft.corrections)) throw invalidDraft();
  const byStep = new Map(draft.snapshot.steps.map(step => [step.id, new Set(step.fields.map(field => field.id))]));
  const fields = new Set(draft.snapshot.steps.flatMap(step => step.fields.map(field => field.id)));
  for (const [id, value] of Object.entries(draft.answers)) {
    if (!fields.has(id) || !plainText(value, 1200)) throw invalidDraft();
  }
  for (const [id, items] of Object.entries(draft.corrections)) {
    if (!byStep.has(id) || !Array.isArray(items) || items.length > byStep.get(id).size ||
      items.some(item => !byStep.get(id).has(item?.id) || !resultStatuses.includes(item.status) ||
        !plainText(item.message) || (item.expected !== undefined && !plainText(item.expected) && !Number.isFinite(item.expected)))) throw invalidDraft();
  }
  return draft;
}

export function newAgronomyDraft(snapshot, id = crypto.randomUUID()) {
  return { id, snapshot, revision: 1, modifiedAt: new Date().toISOString(), step: 'lecture', status: 'active', answers: {}, corrections: {} };
}

export function createAgronomyDraftStore(scope, options = {}) {
  const empty = () => ({ version: 1, scope, drafts: {} });
  function validate(document) {
    if (document?.version !== 1 || document.scope !== scope || !object(document.drafts) ||
        Object.keys(document.drafts).length > draftLimit) throw invalidDraft();
    for (const [key, draft] of Object.entries(document.drafts)) validateDraft(draft, key);
    return document;
  }
  const repository = createScopedRepository(scope, { ...options,
    databaseName: AGRONOMY_DRAFTS_DB, ErrorType: DraftError, empty, validate });
  let writeOpened = false;
  function change(action, active) {
    writeOpened = true;
    return repository.change(action, active);
  }
  return {
    async read() {
      // Reading the library must leave a fresh browser without a database.
      const { document, privacy } = await readScopedSnapshot(AGRONOMY_DRAFTS_DB, scope, options)
        .catch(() => { throw new DraftError('Impossible de lire les diagnostics de ce navigateur.'); });
      if (privacy && (privacy.version !== 1 || typeof privacy.epoch !== 'string' || privacy.blocked !== false)) {
        throw new DraftError('Les brouillons de cet espace ont été retirés sur cet appareil.', 'local_erased');
      }
      return validate(document ?? empty());
    },
    async close() {
      if (writeOpened) await repository.close();
    },
    save(draft, revision, active) {
      return change(document => {
        const previous = document.drafts[draft.id];
        checkRevision(previous, revision);
        if (!previous && Object.keys(document.drafts).length >= draftLimit) {
          throw new DraftError(`Supprime un diagnostic pour libérer une place parmi les ${draftLimit} de cet espace.`, 'limit');
        }
        const saved = validateDraft({ ...draft, revision: (revision ?? 0) + 1, modifiedAt: new Date().toISOString() });
        document.drafts[saved.id] = saved;
        return saved;
      }, active);
    },
    remove(id, revision, active) {
      return change(document => {
        checkRevision(document.drafts[id], revision);
        delete document.drafts[id];
      }, active);
    },
  };
}
