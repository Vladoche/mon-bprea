import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import corpus from '../../assets/calendar-events.json';
import template from '../../assets/calendar-import-2026-2027.json';
import catalogue from '../../assets/parcours-catalogue.json';
import { daysBetween, loadCalendar, parseDate, selectUpcomingExams } from '../../assets/calendar-data.js';
import { calendarOverlaps, coversCalendarDay, emptyCalendar, personaliseCalendar, previewCalendarImport,
  validateCalendar } from '../../assets/calendar-model.js';
import { emptyParcours } from '../../assets/parcours-model.js';
import { projectLocal, projectRow } from '../../assets/export-model.js';
import { applyActions, planRestore } from '../../assets/restore-plan.js';
import { IDBFactory } from 'fake-indexeddb';
import { createCalendarRepository, createCalendarSession, emptyCalendarDocument } from '../../assets/calendar-service.js';
import { A, B, stamp, uuid } from '../fixtures/export.js';
import { getParisWeek } from '../../assets/drill-engine.js';

const uc1 = 'bprea-2026-s49';
const commonUc4 = 'bprea-2027-examen-uc4';
const examDate = '2027-06-23';
const activity = {
  title: 'Activité personnelle', type: 'stage-complementaire', start: '2026-11-30', end: '2026-12-04',
  unit: null, location: '', description: '', startTime: null, endTime: null,
};
let reference;
beforeEach(async () => {
  vi.stubGlobal('fetch', () => Promise.resolve(Response.json(corpus)));
  reference = await loadCalendar();
});
afterEach(() => vi.unstubAllGlobals());

function view(parcours, personal) {
  return personaliseCalendar(reference, { ...emptyParcours(), ...parcours }, catalogue, personal);
}
function block(result, id = uc1) { return result.events.find(event => event.id === id); }
const replace = (event = activity, status = 'exempt') => ({
  ...emptyCalendar(), overrides: [{ id: uc1, hidden: false, event, uc1: status }],
});

describe('Transcription ADM-01', () => {
  it('conserve les 40 semaines, les heures et les repères du document', () => {
    const stages = corpus.events.filter(event => event.type === 'stage');
    const weeks = corpus.events.filter(event => event.week);
    expect(weeks).toHaveLength(40);
    expect(weeks.reduce((sum, event) => sum + event.sourceHours, 0)).toBe(1296);
    expect(stages).toHaveLength(8);
    expect(stages.reduce((sum, event) => sum + event.sourceHours, 0)).toBe(280);
    expect(corpus.events.filter(event => event.type === 'ucare')).toHaveLength(4);
    expect(corpus.events.filter(event => event.type === 'evaluation')).toHaveLength(1);
    expect(block(reference)).toMatchObject({ start: '2026-11-30', end: '2026-12-04', title: 'UC1', unit: 'uc1' });
    expect(weeks.map(event => getParisWeek(parseDate(event.start)).id.replace('-W','-S'))).toEqual(weeks.map(event => event.week));
    expect(JSON.stringify(corpus)).not.toContain('C4 FOAD');
    expect(catalogue.ucare.filter(option => option.active)).toEqual([]);
  });

  it('exclut les interruptions de la grille et garde les bornes civiles inclusives', () => {
    const result = view({ uc1: 'attending' });
    expect(corpus.interruptions.map(item => item.date)).toEqual([
      '2026-11-11','2026-12-25','2027-01-01','2027-03-29','2027-05-06','2027-05-07','2027-05-17',
    ]);
    for (const day of corpus.interruptions.map(item => item.date)) {
      expect(result.events.filter(event => coversCalendarDay(event, day)).map(event => event.type))
        .toEqual([['2026-12-25','2027-01-01'].includes(day) ? 'vacances' : 'interruption']);
    }
    expect(coversCalendarDay(block(result), '2026-12-04')).toBe(true);
    expect(coversCalendarDay(block(result), '2026-12-05')).toBe(false);
    const custom = { ...emptyCalendar(), events: [{ id: 'ferie', ...activity, start: '2027-05-07', end: '2027-05-07' }] };
    expect(view({}, custom).events.filter(event => coversCalendarDay(event, '2027-05-07'))).toHaveLength(2);
    expect(daysBetween('2026-12-28', '2027-01-01')).toBe(4);
    expect(daysBetween('2027-03-27', '2027-03-29')).toBe(2);
    expect(parseDate('2028-02-29')).toBeTruthy();
  });
});

describe('Examen commun UC4', () => {
  it.each([
    {},
    { uc1: 'attending', units: ['uc4'], exams: ['uc4'] },
    { uc1: 'exempt', units: ['uc2'], ucare: ['ucare-test'] },
    { exams: ['uc4'], assignments: { uc4: { sessionId: null, personalDate: '2027-01-28' } } },
    { exams: ['uc4'], assignments: { uc4: { sessionId: null, personalDate: '2027-01-29' } } },
  ])('affiche une période officielle pour le parcours %j', preferences => {
    const parcours = { ...emptyParcours(), ...preferences };
    const previous = structuredClone(parcours);
    const { events, undated } = personaliseCalendar(reference, parcours, catalogue);
    const exams = events.filter(event => event.type === 'examen' && event.unit === 'uc4');
    expect(exams).toEqual([expect.objectContaining({
      id: commonUc4, title: 'Examen UC4', start: '2027-01-28', end: '2027-01-29', cohortWide: true,
    })]);
    expect(['27', '28', '29', '30'].map(day => coversCalendarDay(exams[0], '2027-01-' + day)))
      .toEqual([false, true, true, false]);
    expect(exams[0].startTime).toBeUndefined();
    expect(exams[0].endTime).toBeUndefined();
    expect(undated).toEqual([]);
    expect(parcours).toEqual(previous);
  });

  it('conserve les personnalisations qui chevauchent la période commune', () => {
    const week = 'bprea-2027-s04';
    const note = { ...activity, type: 'revision', start: '2027-01-28', end: '2027-01-29' };
    const personal = {
      ...emptyCalendar(),
      events: [{ ...note, id: 'revisions' }],
      overrides: [{ id: week, hidden: true, event: { ...note, title: 'Semaine personnalisée' }, uc1: null }],
      imports: [{ ...note, id: 'import-s04', referenceId: week }],
    };
    const previous = structuredClone(personal);
    const result = view({ uc1: 'exempt', units: ['uc2'] }, personal);
    expect(block(result, commonUc4)).toBeTruthy();
    expect(block(result, 'personnel-revisions')).toMatchObject(note);
    expect(result.hidden).toEqual([expect.objectContaining({ id: week, title: 'Semaine personnalisée' })]);
    expect(block(result, 'bprea-2027-s05')).toBeUndefined();
    expect(block(view({}), week)).toMatchObject({ title: 'C22', start: '2027-01-25', end: '2027-01-29' });
    expect(personal).toEqual(previous);
    expect(() => previewCalendarImport({ version: 1, events: [{ ...note, id: 'examen', referenceId: commonUc4 }] },
      personal, reference.events)).toThrow('examen commun');
  });

  it('conserve une date indicative différente et propose la période commune comme prochaine échéance', () => {
    const result = view({
      exams: ['uc4'], assignments: { uc4: { sessionId: null, personalDate: '2027-01-27' } },
    });
    expect(block(result, 'parcours-examen-uc4')).toMatchObject({ start: '2027-01-27', secondaryExamDate: true });
    for (const date of ['2027-01-26', '2027-01-29']) {
      expect(selectUpcomingExams(result.events, date).map(event => event.id)).toEqual([commonUc4]);
    }
    expect(selectUpcomingExams(result.events, '2027-01-30')).toEqual([]);
  });
});

describe('Composition du calendrier', () => {
  it.each([
    ['attending', 'UC1', 'cours', 35],
    ['exempt', 'UC1 dispensée', 'dispense', null],
    ['unknown', 'UC1 · Parcours à configurer', 'confirmation', null],
  ])('applique le statut %s et ne crée aucun stage supplémentaire', (uc1Status, title, type, sourceHours) => {
    const result = view({ uc1: uc1Status });
    expect(block(result)).toMatchObject({ title, type, sourceHours });
    expect(result.events.filter(event => event.type === 'stage')).toHaveLength(8);
    expect(JSON.stringify(result)).not.toContain('C4 FOAD');
  });

  it.each([
    ['stage-complementaire', 'Stage choisi'], ['vacances', 'Vacances'], ['personnel','C4 FOAD'],
  ])('préserve une substitution manuelle %s après changement de statut ou de source', (type, title) => {
    const local = replace({ ...activity, title, type });
    expect(block(view({ uc1: 'exempt' }, local))).toMatchObject({ title, type, status: 'Modifié' });
    const changed = view({ uc1: 'attending' }, local);
    expect(block(changed)).toMatchObject({ title, type });
    expect(changed.warnings).toHaveLength(1);
    expect(block(view({ uc1: 'attending' })).title).toBe('UC1');
    expect(block(view({ uc1: 'exempt' })).title).toBe('UC1 dispensée');
    const updatedReference = { ...reference, events: reference.events.filter(event => event.id !== uc1) };
    expect(block(personaliseCalendar(updatedReference, emptyParcours(), catalogue, local)).title).toBe(title);
  });

  it('garde les blocs mixtes et les stages quand seules des UC sont suivies', () => {
    const result = view({ units: ['uc5'] });
    expect(block(result, 'bprea-2026-s39')).toBeTruthy();
    expect(block(result, 'bprea-2026-s40')).toBeTruthy();
    expect(block(result, 'bprea-2026-s41')).toBeUndefined();
    expect(result.inactive).toContainEqual(expect.objectContaining({ id: 'bprea-2026-s41' }));
    expect(result.hidden).toEqual([]);
    expect(block(result, 'bprea-2026-s43')).toBeTruthy();
    expect(block(result, 'bprea-2027-s19')).toBeTruthy();
    expect(block(result, 'bprea-2027-s12').status).toBe('Affectation à confirmer');
  });

  it('gère fenêtre, échéances, dispense et réactivation de la sélection', () => {
    const assignments = { uc3: { sessionId: null, personalDate: examDate }, uc1: { sessionId: null, personalDate: examDate } };
    let result = view({ uc1: 'exempt', exams: ['uc1','uc3'], assignments });
    expect(result.warnings[0]).toContain('malgré la dispense');
    expect(selectUpcomingExams(result.events, '2027-06-20')).toEqual([
      expect.objectContaining({ examId: 'uc3', start: examDate, status: 'Date personnelle indicative' }),
    ]);
    expect(block(result, 'bprea-2027-s25')).toBeUndefined();
    result = view({ uc1: 'attending', exams: [], assignments });
    expect(selectUpcomingExams(result.events, '2027-06-20')).toEqual([]);
    expect(block(result, 'bprea-2027-s25').status).toBe('Fenêtre d’évaluation');
    expect(view({ uc1: 'attending', exams: ['uc3'], assignments }).events.some(event => event.start === examDate)).toBe(true);
    expect(view({ uc1: 'attending', exams: ['uc3'] }).undated[0].status).toBe('Date à confirmer');
  });

  it('présente la date indicative séparément quand une session officielle est choisie', () => {
    const official = { id: 'session-test', examId: 'uc3', label: 'Session fictive', active: true, date: '2027-06-24' };
    const parcours = { ...emptyParcours(), exams: ['uc3'], assignments: { uc3: { sessionId: official.id, personalDate: examDate } } };
    const result = personaliseCalendar(reference, parcours, { ...catalogue, sessions: [official] });
    expect(result.events.filter(event => event.examId === 'uc3').map(event => event.status)).toEqual([
      'Date personnelle indicative avec session officielle', 'Session officielle datée',
    ]);
    expect(selectUpcomingExams(result.events, '2027-06-20').map(event => event.start)).toEqual(['2027-06-24']);
    parcours.assignments.uc3.personalDate = official.date;
    expect(personaliseCalendar(reference, parcours, { ...catalogue, sessions: [official] })
      .events.filter(event => event.examId === 'uc3')).toHaveLength(1);
  });

  it('importe le modèle une fois, prévisualise et garde des identifiants stables', () => {
    const preview = previewCalendarImport(template, emptyCalendar(), reference.events);
    expect(preview.added).toHaveLength(40);
    expect(previewCalendarImport(template, preview.value, reference.events).duplicates).toBe(40);
    expect(block(view({ uc1: 'exempt' }, preview.value)).title).toBe('UC1 dispensée');
    expect(view({}, preview.value).events.filter(event => event.id === uc1)).toHaveLength(1);
    expect(() => previewCalendarImport({ version: 1, events: [template.events[0], template.events[0]] },
      emptyCalendar(), reference.events)).toThrow();
    expect(() => previewCalendarImport({ version: 1, events: [{ ...template.events[0], start: '2027-02-29' }] },
      emptyCalendar(), reference.events)).toThrow();
  });

  it('conserve un masquage et distingue des horaires qui se touchent', () => {
    const personal = { ...emptyCalendar(), overrides: [{ id: uc1, hidden: true, event: null, uc1: null }] };
    expect(view({ uc1: 'attending' }, personal).hidden[0].title).toBe('UC1');
    expect(block(view({ uc1: 'attending' }, personal))).toBeUndefined();
    const event = { ...activity, end: activity.start, startTime: '08:00', endTime: '10:00' };
    expect(calendarOverlaps(event, { ...event, startTime: '10:00', endTime: '11:00' })).toBe(false);
    expect(calendarOverlaps(event, { ...event, startTime: '09:00', endTime: '11:00' })).toBe(true);
    expect(calendarOverlaps({ ...event, start: '2026-11-29', endTime: '07:00' }, event)).toBe(false);
    expect(calendarOverlaps(block(view({}), 'bprea-2026-s46'), { start: '2026-11-11', end: '2026-11-11' })).toBe(false);
    expect(() => validateCalendar({ ...emptyCalendar(), events: [{ ...event, id: 'x', end: '2026-01-01' }] })).toThrow();
  });
});


it('exporte et restaure le calendrier du même compte comme brouillon explicite', () => {
  const scope = JSON.stringify(['development', 'https://fixture.invalid', A]);
  const preferences = validateCalendar({ ...emptyCalendar(), events: [{ id: 'scenario', ...activity }] });
  const row = { user_id: A, preferences, operation_id: uuid(7), revision: 2, updated_at: stamp };
  const archive = projectRow('calendar_preferences', row, A);
  expect(() => projectRow('calendar_preferences', row, B)).toThrow('ownership');
  const file = { coverage: [], data: { server: { calendar_preferences: [archive] }, personalLocal: {} } };
  const current = { local: { calendar: { status: 'available', document: null, privacy: null } },
    server: { calendar_preferences: [] } };
  const options = { scope, userId: A, at: stamp };
  const plan = planRestore(file, current, options);
  const target = emptyCalendarDocument(scope);
  applyActions(target, plan.domains.calendar.actions, current.server, A, stamp);
  expect(projectLocal('calendar', target, scope).data.draft).toMatchObject({ value: preferences, requested: false, base: 0 });
  expect(() => projectLocal('calendar', target, scope.replace(A, B))).toThrow('ownership');
  current.server.calendar_preferences.push({ ...row, preferences: emptyCalendar() });
  expect(planRestore(file, current, options).summary.groups.calendar.conflict).toBe(1);
});


it('conserve un formulaire ouvert pendant la confirmation exacte de son brouillon', async () => {
  vi.stubGlobal('indexedDB', new IDBFactory());
  const configuration = { environment: 'development', url: 'https://fixture.invalid', client: {} };
  const scope = JSON.stringify([configuration.environment, configuration.url, A]);
  const repository = createCalendarRepository(scope);
  const session = createCalendarSession(configuration, {}, A, { active: () => true });
  const firstValue = { ...emptyCalendar(), events: [{ id: 'scenario', ...activity }] };
  try {
    const initial = await session.read();
    await repository.change(doc => { doc.observed = true; });
    const pending = await session.saveLocally(initial, firstValue);
    const secondValue = { ...firstValue, events: [{ ...firstValue.events[0], title: 'Titre suivant' }] };
    await repository.change(doc => {
      doc.remote = { user_id: A, preferences: firstValue, operation_id: pending.draft.token, revision: 1, updated_at: stamp };
      doc.draft = null;
    });
    const next = await session.saveLocally(pending, secondValue);
    expect(next.draft).toMatchObject({ value: secondValue, base: 1, requested: true });
    await expect(session.saveLocally(pending, firstValue)).rejects.toMatchObject({ code: 'local_conflict' });
  } finally {
    await session.close();
    await repository.close();
  }
});
