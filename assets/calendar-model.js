import { dateKey, eventTypes, parseDate } from './calendar-data.js';
import { emptyParcours, emptyCatalogue, summariseParcours } from './parcours-model.js';

const idPattern = /^[a-z0-9][a-z0-9_-]{0,95}$/;
const timePattern = /^([01]\d|2[0-3]):[0-5]\d$/;
const unitPattern = /^(uc[1-5]|ucare[12])$/;
const validId = value => typeof value === 'string' && idPattern.test(value);
const shape = (value, keys) => value && typeof value === 'object' && !Array.isArray(value) &&
  Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key));
const text = (value, limit) => typeof value === 'string' && [...value].length <= limit && !value.includes('\u0000');
const invalid = () => Object.assign(new Error('Vérifie les titres, les dates, les horaires et le format du calendrier.'), { code: 'calendar_invalid' });
const eventFields = ['title', 'type', 'start', 'end', 'unit', 'location', 'description', 'startTime', 'endTime'];
export const emptyCalendar = () => ({ version: 1, events: [], imports: [], overrides: [] });
export const eventDetails = row => Object.fromEntries(eventFields.map(key => [key, row[key]]));

export function validateCalendarEvent(event) {
  if (!shape(event, eventFields) || !text(event.title, 160) || !event.title.trim() ||
      !Object.hasOwn(eventTypes, event.type) || typeof event.type !== 'string' ||
      !parseDate(event.start) || !parseDate(event.end) || event.end < event.start ||
      !(event.unit === null || typeof event.unit === 'string' && unitPattern.test(event.unit)) ||
      !text(event.location, 200) || !text(event.description, 2000) ||
      !(event.startTime === null && event.endTime === null ||
        typeof event.startTime === 'string' && timePattern.test(event.startTime) &&
        typeof event.endTime === 'string' && timePattern.test(event.endTime) &&
        (event.start !== event.end || event.startTime < event.endTime))) throw invalid();
  return eventDetails(event);
}

function uniqueRows(rows, limit, validate) {
  if (!Array.isArray(rows) || rows.length > limit) throw invalid();
  const ids = new Set();
  return rows.map(row => {
    if (!validId(row?.id) || ids.has(row.id)) throw invalid();
    ids.add(row.id);
    return validate(row);
  });
}

export function validateCalendar(value) {
  if (!shape(value, ['version', 'events', 'imports', 'overrides']) || value.version !== 1) throw invalid();
  const events = uniqueRows(value.events, 300, row => {
    if (!shape(row, ['id', ...eventFields])) throw invalid();
    return { id: row.id, ...validateCalendarEvent(eventDetails(row)) };
  });
  const references = new Set();
  const imports = uniqueRows(value.imports, 300, row => {
    if (!shape(row, ['id', 'referenceId', ...eventFields]) || row.id.length > 89 ||
        !(row.referenceId === null || validId(row.referenceId) && !references.has(row.referenceId))) throw invalid();
    if (row.referenceId) references.add(row.referenceId);
    return { id: row.id, referenceId: row.referenceId, ...validateCalendarEvent(eventDetails(row)) };
  });
  const overrides = uniqueRows(value.overrides, 600, row => {
    if (!shape(row, ['id','hidden','event','uc1']) || typeof row.hidden !== 'boolean' ||
        !(row.uc1 === null || ['unknown', 'exempt', 'attending'].includes(row.uc1))) throw invalid();
    return { id: row.id, hidden: row.hidden, event: row.event === null ? null : validateCalendarEvent(row.event), uc1: row.uc1 };
  });
  const result = { version: 1, events, imports, overrides };
  // Keep headroom for JSONB's textual separators in the server constraint.
  if (new TextEncoder().encode(JSON.stringify(result)).length > 480000) throw invalid();
  return result;
}

export function previewCalendarImport(file, calendar, references) {
  if (!shape(file, ['version', 'events']) || file.version !== 1) throw invalid();
  const incoming = validateCalendar({ ...emptyCalendar(), imports: file.events }).imports;
  const referenceById = new Map(references.map(event => [event.id, event]));
  const next = [...calendar.imports];
  const added = [];
  for (const event of incoming) {
    if (event.referenceId) {
      const reference = referenceById.get(event.referenceId);
      if (!reference) throw new Error('Le fichier désigne une période de référence inconnue.');
      if (reference.cohortWide) throw new Error('Le fichier ne peut pas remplacer un examen commun à la promotion.');
    }
    const existing = next.find(item => item.id === event.id ||
      (event.referenceId && item.referenceId === event.referenceId));
    if (!existing) {
      next.push(event);
      added.push(event);
    } else if (JSON.stringify(existing) !== JSON.stringify(event)) {
      throw new Error('Une période importée porte déjà cet identifiant ou remplace ce bloc. Modifie-la depuis le calendrier.');
    }
  }
  return { value: validateCalendar({ ...calendar, imports: next }), added, duplicates: incoming.length - added.length };
}

export const coversCalendarDay = (event, day) => event.start <= day && event.end >= day && !event.excluded?.includes(day);

export function calendarOverlaps(first, second) {
  const start = first.start > second.start ? first.start : second.start;
  const end = first.end < second.end ? first.end : second.end;
  if (start > end) return false;
  const excluded = new Set([...(first.excluded ?? []), ...(second.excluded ?? [])]);
  const begins = (event, day) => event.start === day ? event.startTime ?? '00:00' : '00:00';
  const ends = (event, day) => event.end === day ? event.endTime ?? '24:00' : '24:00';
  for (const day = parseDate(start), last = parseDate(end); day <= last; day.setDate(day.getDate() + 1)) {
    const key = dateKey(day);
    if (!excluded.has(key) && begins(first, key) < ends(second, key) && begins(second, key) < ends(first, key)) return true;
  }
  return false;
}

const uc1Variants = {
  attending: ['UC1', 'cours'],
  exempt: ['UC1 dispensée', 'dispense'],
  unknown: ['UC1 · Parcours à configurer', 'confirmation'],
};
const possibleUnit = (event, parcours) => event.mixed || !event.unit ||
  !/^uc[2-5]$/.test(event.unit) || !parcours.units.length || parcours.units.includes(event.unit);

export function personaliseCalendar(reference, parcours = emptyParcours(), catalogue = emptyCatalogue, personal = emptyCalendar()) {
  const warnings = [...(reference.warnings ?? [])];
  const cohortExams = reference.events.filter(event => event.cohortWide);
  const events = cohortExams.map(event => ({
    ...event, provenance: 'Calendrier commun', status: 'Session officielle datée',
  }));
  const hidden = [], inactive = [], undated = [];
  const overrides = new Map(personal.overrides.map(row => [row.id, row]));
  const imports = new Map(personal.imports.filter(row => row.referenceId).map(row => [row.referenceId, row]));
  const summary = summariseParcours(parcours, catalogue);
  const dated = new Set();
  if (summary.uc1Conflict) warnings.push('L’examen UC1 est sélectionné dans le Profil malgré la dispense.');
  for (const exam of summary.dates) {
    if (exam.id === 'uc1' && parcours.uc1 !== 'attending') continue;
    if (!possibleUnit({ unit: exam.id }, parcours)) continue;
    const common = cohortExams.filter(event => event.unit === exam.id);
    const day = exam.official?.date ?? exam.personal;
    if (exam.unavailable) warnings.push(`${exam.label} : session choisie indisponible.`);
    if (!day) {
      if (common.length) continue;
      undated.push({ examId: exam.id, title: `Examen ${exam.label}`, status: 'Date à confirmer' });
      continue;
    }
    dated.add(exam.id);
    const event = { id: `parcours-examen-${exam.id}`, examId: exam.id, unit: exam.id, title: `Examen ${exam.label}`,
      type: 'examen', start: day, end: day, personalDate: exam.personal,
      description: exam.official?.label, provenance: 'Parcours BPREA',
      status: exam.official ? 'Session officielle datée' : 'Date personnelle indicative' };
    const coveredByCommon = date => common.some(period => coversCalendarDay(period, date));
    if (!coveredByCommon(day)) {
      events.push(!exam.official && common.length
        ? { ...event, status: 'Date personnelle indicative avec session officielle', secondaryExamDate: true }
        : event);
    }
    if (exam.official && exam.personal && exam.personal !== day && !coveredByCommon(exam.personal)) {
      events.push({ ...event, id: event.id + '-indicatif', start: exam.personal, end: exam.personal,
        description: 'Date ajoutée pour cette épreuve. La session officielle figure aussi dans le calendrier.',
        status: 'Date personnelle indicative avec session officielle', secondaryExamDate: true });
    }
  }

  function apply(base, applicable) {
    const override = overrides.get(base.id);
    overrides.delete(base.id);
    const effective = override?.event
      ? { ...base, ...override.event, excluded: ['start','end','type','title'].every(key => override.event[key] === base[key]) ? base.excluded : [], status: 'Modifié', example: false }
      : base;
    if (override?.event && override.uc1 && override.uc1 !== parcours.uc1) {
      warnings.push(`${effective.title} : le statut UC1 a changé. Tu peux conserver cette activité ou rétablir le planning selon le Profil actuel.`);
    } else if (override?.event && !applicable && base.type !== 'evaluation') {
      warnings.push(`${effective.title} : personnalisation conservée malgré les choix du Parcours.`);
    }
    if (override?.hidden) hidden.push(effective);
    else if (applicable || override?.event) events.push(effective);
    else inactive.push(effective);
  }

  for (const source of reference.events) {
    const imported = imports.get(source.id);
    imports.delete(source.id);
    if (source.cohortWide) {
      overrides.delete(source.id);
      continue;
    }
    const uc1 = source.id === 'bprea-2026-s49';
    const provenance = imported ? 'Planning individuel importé' :
      source.week || source.id.startsWith('interruption-') ? 'Planning de référence' : source.provenance;
    const base = { ...source, ...(imported ? eventDetails(imported) : {}), provenance };
    if (uc1) {
      [base.title, base.type] = uc1Variants[parcours.uc1];
      if (parcours.uc1 === 'exempt') base.description = 'Cette période est dispensée de formation. Tu peux la remplacer par une activité de ton choix.';
      if (parcours.uc1 !== 'attending') base.sourceHours = null;
    } else if (imported) base.sourceHours = null;
    base.excluded = imported && !uc1 ? [] : (reference.interruptions ?? []).map(entry => entry.date).filter(day =>
      source.type !== 'vacances' && source.type !== 'interruption' && source.start <= day && day <= source.end);
    if (source.type === 'evaluation') base.status = dated.has(source.unit) ? 'Fenêtre de référence · épreuve datée séparément' : 'Fenêtre d’évaluation';
    if (source.type === 'ucare' && !imported) {
      base.status = 'Affectation à confirmer';
      if (summary.ucare.length) base.description += ` Choix du Parcours : ${summary.ucare.join(', ')}.`;
    }
    apply(base, Boolean(imported) || possibleUnit(source, parcours) && !(source.type === 'evaluation' && dated.has(source.unit)));
  }
  for (const row of personal.imports) {
    if (row.referenceId && !imports.has(row.referenceId)) continue;
    apply({ ...row, id: row.referenceId || `import-${row.id}`, provenance: 'Planning individuel importé' }, true);
  }
  for (const override of overrides.values()) {
    // Keep custom activities usable when a newer reference no longer includes their origin.
    if (override.event) apply({ id: override.id, provenance: 'Ancienne période de référence' }, true);
  }
  events.push(...personal.events.map(event => ({ ...event, id: `personnel-${event.id}`, localId: event.id, provenance: 'Événement personnel' })));
  events.sort((a, b) => a.start.localeCompare(b.start) || a.end.localeCompare(b.end) || a.title.localeCompare(b.title, 'fr') || a.id.localeCompare(b.id));
  return { ...reference, events, hidden, inactive, undated, warnings };
}
