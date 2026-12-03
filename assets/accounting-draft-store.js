import { createScopedRepository } from './personal-idb.js';
import { personalScope, uuidPattern } from './drill-personal-store.js';
import { annualFamily, annualVersion, currentAnnualFamily, currentAnnualVersion, stepIdsFor } from './accounting-catalog.js';

export const ACCOUNTING_DRAFTS_DB = 'mon-bprea-accounting-drafts-v1';
export const draftLimit = 8;
const draftVersion = 1;
const types = ['maraichage', 'petits-fruits', 'arboriculture', 'vegetal-diversifie'];
const keyPattern = /^[a-z][a-zA-Z0-9-]{0,80}$/;
const isObject = value => Boolean(value && typeof value === 'object' && !Array.isArray(value));
const text = (value, limit) => typeof value === 'string' && value.length <= limit;
const revisions = value => Number.isSafeInteger(value) && value >= 1;
const date = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
const stamp = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value) && Number.isFinite(Date.parse(value));
const items = (value, max, check) => Array.isArray(value) && value.length <= max && value.every(check);
const record = (value, max, check) => isObject(value) && Object.keys(value).length <= max && Object.entries(value).every(([key, item]) =>
  keyPattern.test(key) && check(item, key));
const shape = (value, keys) => isObject(value) && Object.keys(value).every(key => keys.includes(key));
const short = value => text(value, 220);
const id = value => typeof value === 'string' && keyPattern.test(value);
const code = value => typeof value === 'string' && /^\d{2,5}$/.test(value);
const cents = value => Number.isSafeInteger(value) && value >= 0;
const boundedPeriod = value => date(value?.start) && date(value.end);

class DraftError extends Error {
  constructor(message = 'Impossible d’enregistrer sur cet appareil. Vérifie l’accès au stockage ou l’espace disponible.', code = 'storage') {
    super(message);
    this.code = code;
  }
}

function documentError() {
  return new DraftError('Les brouillons de cet espace sont illisibles ou d’une version inconnue. Leur copie locale est conservée.', 'format');
}

function currentRevision(stored, revision) {
  if ((stored?.revision ?? null) !== revision) {
    throw new DraftError('Ce brouillon a changé dans un autre onglet. Tes saisies actuelles sont conservées dans cette page. Fais une copie avant de relire la version enregistrée.', 'conflict');
  }
}

function validPart(value, maxLength) {
  return text(value, maxLength) && !value.includes('\0');
}

function validAnswer(answer) {
  return shape(answer, ['date', 'reference', 'rows']) && validPart(answer.date, 10) && validPart(answer.reference, 24) &&
    items(answer.rows, 8, row => shape(row, ['account', 'label', 'debit', 'credit']) &&
      validPart(row.account, 5) && validPart(row.label, 80) && validPart(row.debit, 24) && validPart(row.credit, 24));
}

function validSnapshot(data) {
  if (!isObject(data) || !((data.family === annualFamily && data.version === annualVersion) ||
      (data.family === currentAnnualFamily && data.version === currentAnnualVersion)) || !types.includes(data.type) ||
      ![0, 1, 2].includes(data.level) || !Number.isInteger(data.seed) || data.seed < 0 || data.seed > 0xffffffff) return false;
  const { scenario, solution } = data;
  const synthesis = data.version === currentAnnualVersion;
  if (data.extension !== undefined && (!synthesis || data.extension !== annualFamily)) return false;
  if (synthesis && data.extension !== annualFamily && (!isObject(scenario?.analytic) || !isObject(scenario?.project))) return false;
  if ((!synthesis || data.extension === annualFamily) && (scenario?.analytic || scenario?.project)) return false;
  if (!boundedPeriod(scenario?.period) || !boundedPeriod(solution?.period) || !short(scenario.farm?.name) ||
      !items(scenario.hypotheses, 10, value => text(value, 500))) return false;
  return items(scenario.operations, synthesis ? 32 : 24, item => id(item?.id) && short(item.label) && text(item.reference, 24) && date(item.date)) &&
    items(scenario.opening, 12, item => id(item?.id) && code(item.account)) &&
    items(scenario.stocks, 4, item => id(item?.id) && (['supplies', 'products'].includes(item.kind) || synthesis && item.kind === 'growing')) &&
    items(scenario.existingAssets, 8, item => id(item?.id) && code(item.account)) &&
    items(solution.inventory, 24, item => id(item?.id) && code(item.account) && cents(item.amount)) &&
    items(solution.stocks, 4, item => id(item?.id) && cents(item.initial) && cents(item.final)) &&
    items(solution.assets, 8, item => id(item?.id) && code(item.account) && cents(item.gross)) &&
    items(solution.journal, synthesis ? 48 : 40, entry => id(entry?.id) && date(entry.date) && text(entry.reference, 24) &&
      items(entry.lines, 20, line => code(line?.account) && cents(line.debit) && cents(line.credit))) &&
    Array.isArray(solution.interim) && Array.isArray(solution.ledger) && Array.isArray(solution.balance?.rows) &&
    isObject(solution.plan) && isObject(solution.opening) && isObject(solution.tax);
}

function validateDraft(draft, key = draft?.id) {
  if (!shape(draft, ['id', 'revision', 'modifiedAt', 'annual', 'step', 'reached', 'basis', 'status', 'fields', 'journals', 'checked']) ||
      draft.id !== key || !uuidPattern.test(key) || !revisions(draft.revision) || !stamp(draft.modifiedAt) || !validSnapshot(draft.annual)) throw documentError();
  const steps = stepIdsFor(draft.annual);
  if (!steps[draft.step] || !steps[draft.reached] ||
      !Number.isInteger(draft.step) || !Number.isInteger(draft.reached) || draft.reached < draft.step ||
      !['own', 'corrected'].includes(draft.basis) || !['active', 'abandoned', 'finished'].includes(draft.status) ||
      !record(draft.fields, 2000, (input, field) => validPart(input, draft.annual.version === currentAnnualVersion && field === 'diagnostic-argument' ? 1200 : 24)) ||
      !record(draft.journals, draft.annual.version === currentAnnualVersion ? 48 : 40, validAnswer) ||
      !record(draft.checked, steps.length, (value, step) => steps.includes(step) && value === true)) throw documentError();
  return draft;
}

export function validateDraftDocument(document, scope) {
  if (!shape(document, ['version', 'scope', 'drafts']) || document.version !== draftVersion || document.scope !== scope ||
      !isObject(document.drafts) || Object.keys(document.drafts).length > draftLimit) throw documentError();
  for (const [key, draft] of Object.entries(document.drafts)) validateDraft(draft, key);
  return document;
}

export function accountingScope(state, configuration, { origin, path }) {
  if (['authenticated', 'offline'].includes(state.status) && state.user?.id && configuration.client) {
    return personalScope({ ...configuration, userId: state.user.id });
  }
  if (state.status === 'anonymous' || state.status === 'unavailable' && configuration.configurationError !== 'network') {
    return JSON.stringify(['visitor', origin, path]);
  }
  return null;
}

export function newDraft(annual, id = crypto.randomUUID()) {
  return { id, revision: 1, modifiedAt: new Date().toISOString(), annual, step: 0, reached: 0, basis: 'own', status: 'active',
    fields: {}, journals: {}, checked: {} };
}

export function extendDraft(original, id = crypto.randomUUID()) {
  validateDraft(original);
  if (original.annual.version !== annualVersion || original.reached !== 6) throw documentError();
  const draft = structuredClone(original);
  return validateDraft({ ...draft, id, revision: 1, modifiedAt: new Date().toISOString(), status: 'active', step: 7, reached: 7,
    annual: { ...draft.annual, family: currentAnnualFamily, version: currentAnnualVersion, extension: annualFamily } });
}

export function draftArchive(draft, scope) {
  validateDraft(draft);
  return { format: 'mon-bprea-cas-comptable', version: draftVersion, scope, draft };
}

export function readDraftArchive(archive, scope) {
  if (!shape(archive, ['format', 'version', 'scope', 'draft']) || archive.format !== 'mon-bprea-cas-comptable' ||
      archive.version !== draftVersion) throw documentError();
  if (archive.scope !== scope) throw new DraftError('Ce fichier appartient à un autre espace. Ouvre l’espace d’origine pour le reprendre.', 'scope');
  return validateDraft(archive.draft);
}

export function createDraftStore(scope, { indexedDB, onCommit, now = () => new Date().toISOString() } = {}) {
  const repository = createScopedRepository(scope, { indexedDB, databaseName: ACCOUNTING_DRAFTS_DB,
    empty: () => ({ version: draftVersion, scope, drafts: {} }), validate: validateDraftDocument, ErrorType: DraftError, onCommit });
  return {
    read: repository.read,
    async save(draft, revision) {
      return repository.change(document => {
        const previous = document.drafts[draft.id];
        currentRevision(previous, revision);
        if (!previous && Object.keys(document.drafts).length >= draftLimit) {
          throw new DraftError(`Cet espace contient déjà ${draftLimit} cas. Télécharge ou supprime un brouillon avant d’enregistrer celui-ci.`, 'limit');
        }
        const saved = validateDraft({ ...draft, revision: (revision ?? 0) + 1, modifiedAt: now() });
        document.drafts[saved.id] = saved;
        return { revision: saved.revision, modifiedAt: saved.modifiedAt };
      });
    },
    async remove(id, revision) {
      return repository.change(document => {
        currentRevision(document.drafts[id], revision);
        delete document.drafts[id];
      });
    },
    async clear(expected) {
      return repository.change(document => {
        const actual = Object.fromEntries(Object.values(document.drafts).map(draft => [draft.id, draft.revision]));
        if (Object.keys(actual).length !== Object.keys(expected).length ||
            Object.entries(actual).some(([id, revision]) => expected[id] !== revision)) currentRevision(null, 1);
        document.drafts = {};
      });
    },
    close: repository.close,
  };
}
