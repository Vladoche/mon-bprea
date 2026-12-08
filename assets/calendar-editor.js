import { units } from './content.js';
import { dateKey, daysBetween, eventTypes, parseDate } from './calendar-data.js';
import { calendarOverlaps, previewCalendarImport, validateCalendarEvent } from './calendar-model.js';

export const calendarEscape = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const esc = calendarEscape;
export const unitOptions = units.map(unit => `<option value="${unit.id}">${esc(unit.code)}</option>`).join('');
export const typeOptions = Object.entries(eventTypes).map(([key, label]) => `<option value="${key}">${esc(label)}</option>`).join('');
const button = (name, label) => `<button type="button" class="btn btn-surface" data-calendar-action="${name}">${label}</button>`;
const statusLabels = {
  visitor: 'Connecte-toi pour personnaliser ton calendrier.',
  loading: 'Vérification du calendrier du compte…',
  restored: 'Calendrier restauré sur cet appareil. Vérifie les activités avant de le synchroniser.',
  pending: 'Enregistré sur cet appareil. Synchronisation en attente.',
  synced: 'Calendrier synchronisé.',
  offline: 'Hors connexion. Les données de cet appareil sont disponibles.',
  unavailable: 'Serveur ou cache indisponible. Les modifications enregistrées restent conservées.',
  erased: 'Le cache a été retiré de cet appareil. Recharge après avoir repris le cache du compte.',
  conflict: 'Un autre appareil a enregistré une nouvelle version. Ton brouillon reste disponible sur cet appareil.',
};

export function calendarWorkspaceMarkup() {
  return `<div class="calendar-workspace">
    <div class="calendar-workspace-actions">
      <a class="text-link" href="profil.html#mon-parcours">Configurer mon parcours BPREA</a>
      <div data-calendar-editable hidden>
        ${button('add','Ajouter un événement')}
        <button type="button" class="btn btn-surface" data-calendar-action="edit" aria-pressed="false">Modifier mon calendrier</button>
      </div>
    </div>
    <p class="calendar-status" data-calendar-status role="status"></p>
    <div class="calendar-filters">
      <label>Catégorie <select aria-label="Filtrer par catégorie" data-calendar-filter="type"><option value="">Toutes</option>${typeOptions}</select></label>
      <label>Unité <select aria-label="Filtrer par UC" data-calendar-filter="unit"><option value="">Toutes</option>${unitOptions}</select></label>
    </div>
    <div data-calendar-sync-actions hidden>${button('sync','Réessayer la synchronisation')}</div>
    <div data-calendar-restored hidden>${button('save-restored','Synchroniser le calendrier restauré')}</div>
    <div data-calendar-conflict hidden>${button('use-remote','Utiliser la version synchronisée')} ${button('keep-local','Garder ma version')}</div>
    <div data-calendar-management hidden>
      <div class="calendar-workspace-actions">${button('import','Importer un planning individuel')}
        ${button('reset','Réinitialiser les modifications du planning')}
        ${button('delete-all','Effacer mes événements personnels')}
        <a class="text-link" href="assets/calendar-import-2026-2027.json" download>Modèle d’import JSON</a>
      </div>
      <div data-calendar-hidden></div>
      <div data-calendar-inactive></div>
    </div>
    <div data-calendar-undated></div>
  </div>
  <dialog class="calendar-dialog calendar-edit-dialog" aria-labelledby="calendar-edit-title">
    <div class="calendar-dialog-content">
      <h2 id="calendar-edit-title" tabindex="-1"></h2>
      <div data-calendar-editor-content></div>
      <p role="alert" data-calendar-editor-error></p>
      <div class="calendar-editor-buttons">${button('close','Fermer')}</div>
    </div>
  </dialog>`;
}

export function attachCalendarEditor(root, signal, getService, currentDay, onFilter) {
  const find = suffix => root.querySelector(`[data-calendar-${suffix}]`);
  const dialog = root.querySelector('.calendar-edit-dialog');
  const content = find('editor-content'), error = find('editor-error');
  const title = dialog.querySelector('h2');
  const status = find('status');
  let data, context, editMode = false, previousFocus, lastPaint, saving = false;
  const listen = (node, event, handler) => node.addEventListener(event, handler, { signal });

  function update(next) {
    const scopeChanged = data?.scope !== next.scope;
    data = next;
    if (scopeChanged) {
      editMode = false;
      if (dialog.open) dialog.close();
      context = null;
      content.replaceChildren();
      error.textContent = '';
    }
    const canEdit = next.editable && next.state !== 'erased';
    find('editable').hidden = !canEdit;
    find('management').hidden = !canEdit || !editMode;
    root.querySelector('[data-calendar-action="edit"]').setAttribute('aria-pressed', String(editMode && canEdit));
    const message = statusLabels[next.state] || '';
    const profileWarning = next.profileConflict ? ' Un conflit de dates du Parcours attend une résolution depuis le Profil.' : '';
    if (status.textContent !== message + profileWarning) status.textContent = message + profileWarning;
    find('sync-actions').hidden = !next.editable || !['pending','offline','unavailable'].includes(next.state);
    find('restored').hidden = next.state !== 'restored';
    find('conflict').hidden = !next.conflict;
    const paint = JSON.stringify([next.undated, next.hidden, next.inactive, editMode]);
    if (lastPaint === paint) return;
    lastPaint = paint;
    find('hidden').innerHTML = next.hidden.length ? `<details><summary>Périodes masquées (${next.hidden.length})</summary><ul>${
      next.hidden.map((event, index) => `<li>${esc(event.title)} <button type="button" class="btn btn-surface" data-calendar-restore="${index}">Restaurer</button></li>`).join('')}</ul></details>` : '';
    find('inactive').innerHTML = next.inactive.length ? `<details><summary>Périodes écartées par le Parcours (${next.inactive.length})</summary><ul>${
      next.inactive.map((event, index) => `<li>${esc(event.title)} · ${event.start}
        <button type="button" class="btn btn-surface" data-calendar-personalise="${index}"
          aria-label="Personnaliser ${esc(event.title)} du ${event.start}">Personnaliser</button></li>`).join('')}</ul></details>` : '';
    find('undated').innerHTML = next.undated.length ? `<details><summary>Épreuves sans date confirmée</summary><ul>${
      next.undated.map((exam, index) => `<li>${esc(exam.title)} · Date à confirmer ${canEdit ?
        `<button type="button" class="btn btn-surface" data-calendar-date="${index}">Renseigner une date</button>` : ''}</li>`).join('')}</ul></details>` : '';
  }

  function open(heading, html, extra = {}, trigger = document.activeElement) {
    if (!data?.editable || dialog.open) return;
    context = { scope: data.scope, version: data.version, profileVersion: data.profileVersion, ...extra };
    previousFocus = trigger;
    title.textContent = heading;
    content.innerHTML = html;
    error.textContent = '';
    dialog.showModal();
    title.focus();
  }

  function openExam(event, trigger) {
    const official = event.status === 'Session officielle datée';
    open(event.title, `<form data-calendar-editor-form>
      <p>${official ? 'La session officielle reste affichée. Tu peux aussi conserver une date indicative dans le Profil.'
        : 'Cette date indicative est enregistrée dans Mon parcours BPREA. Laisse le champ vide pour la retirer.'}</p>
      <label>Date personnelle indicative <input type="date" name="date" value="${esc(event.personalDate ?? '')}"></label>
      <button class="btn btn-primary" type="submit"${data.canEditDates ? '' : ' disabled'}>Enregistrer la date</button>
      ${data.canEditDates ? '' : '<p>Ouvre le <a href="profil.html#mon-parcours">Profil</a> pour vérifier la dernière version de ton parcours et ses brouillons.</p>'}
    </form>`, { kind: 'exam', event }, trigger);
  }

  function openEvent(event, trigger, force = false) {
    if (!data?.editable || event?.cohortWide || (!editMode && !force)) return false;
    if (event?.examId) {
      openExam(event, trigger);
      return true;
    }
    const start = event?.start ?? currentDay(), end = event?.end ?? start;
    const ucareOptions = [...data.catalogue.ucare].sort((a, b) =>
      Number(data.preferences.ucare.includes(b.id)) - Number(data.preferences.ucare.includes(a.id)));
    const options = event?.type === 'ucare' ? `<datalist id="calendar-ucare-options">${ucareOptions
      .map(item => `<option value="${esc(item.label)}">${data.preferences.ucare.includes(item.id) ? 'Ton choix dans le Parcours' :
        item.active ? 'Catalogue du Parcours' : 'Mention du planning à confirmer'}</option>`).join('')}</datalist>` : '';
    const base = data.personal.overrides.find(item => item.id === event?.id);
    open(event ? 'Modifier la période' : 'Ajouter un événement', `<form data-calendar-editor-form>
      ${event?.provenance ? `<p>${esc(event.provenance)}${event.status ? ' · ' + esc(event.status) : ''}</p>` : ''}
      <label>Titre <input name="title" required maxlength="160" value="${esc(event?.title ?? '')}"${options ? ' list="calendar-ucare-options"' : ''}></label>
      ${options}
      <label>Catégorie <select name="type">${typeOptions}</select></label>
      <div class="calendar-form-pair">
        <label>Début <input type="date" name="start" required value="${esc(start)}"></label>
        <label>Fin incluse <input type="date" name="end" required value="${esc(end)}"></label>
      </div>
      <label class="calendar-checkbox"><input type="checkbox" name="allDay"${event?.startTime ? '' : ' checked'}> Journée entière</label>
      <div class="calendar-form-pair" data-calendar-hours hidden>
        <label>Heure de début <input type="time" name="startTime" value="${event?.startTime || ''}"></label>
        <label>Heure de fin <input type="time" name="endTime" value="${event?.endTime || ''}"></label>
      </div>
      <label>UC associée <select name="unit"><option value="">Aucune</option>${unitOptions}</select></label>
      <label>Lieu <input name="location" maxlength="200" value="${esc(event?.location ?? '')}"></label>
      <label>Notes <textarea name="description" maxlength="2000" rows="3">${esc(event?.description ?? '')}</textarea></label>
      <p data-calendar-overlap role="status" hidden></p>
      <div class="calendar-editor-buttons"><button class="btn btn-primary" type="submit">Enregistrer</button>
        ${event?.localId ? button('delete-one','Supprimer cet événement') : event ? button('hide','Masquer cette période') : ''}
        ${base?.event ? button('restore-one','Rétablir le planning pour cette période') : ''}</div>
    </form>`, { kind: 'event', event, start, values: data.personal, uc1: data.preferences.uc1 }, trigger);
    const form = content.querySelector('form');
    if (form) {
      form.elements.type.value = event?.type ?? 'personnel';
      form.elements.unit.value = event?.unit ?? '';
      showHours(form);
      showOverlaps(form);
      if (event) {
        try { context.original = JSON.stringify(readForm(form)); }
        catch { /* Historical titles can exceed the length allowed for a new personal title. */ }
      }
    }
    return true;
  }

  function showHours(form) {
    const hidden = form.elements.allDay.checked;
    form.querySelector('[data-calendar-hours]').hidden = hidden;
    for (const key of ['startTime','endTime']) form.elements[key].required = !hidden;
  }

  function readForm(form) {
    const field = key => form.elements[key].value;
    const allDay = form.elements.allDay.checked;
    return validateCalendarEvent({ title: field('title').trim(), type: field('type'), start: field('start'), end: field('end'),
      unit: field('unit') || null, location: field('location').trim(), description: field('description').trim(),
      startTime: allDay ? null : field('startTime'), endTime: allDay ? null : field('endTime') });
  }

  function showOverlaps(form) {
    const warning = form.querySelector('[data-calendar-overlap]');
    let labels = [];
    try {
      const event = readForm(form);
      labels = data.events.filter(item => item.id !== context.event?.id && calendarOverlaps(item, event)).map(item => item.title);
    } catch { /* Incomplete fields are validated on submit. */ }
    warning.hidden = !labels.length;
    warning.textContent = labels.length ? `Chevauchement possible avec ${labels.slice(0, 3).join(', ')}${labels.length > 3 ? ' et d’autres activités' : ''}.` : '';
  }

  const without = (list, id) => list.filter(item => item.id !== id);
  function replaceOverride(personal, id, row) {
    const overrides = without(personal.overrides, id);
    if (row) overrides.push({ id, ...row });
    return { ...personal, overrides };
  }

  async function commit(run, { close = true } = {}) {
    if (saving) return;
    const active = context;
    saving = true;
    error.textContent = '';
    try {
      await run();
      if (close && context === active && dialog.open) dialog.close();
    } catch (problem) {
      if (context === active) {
        const message = problem.code === 'local_conflict' ? 'Une version plus récente est disponible. Rouvre le formulaire pour reprendre tes changements.'
          : problem.message || 'Impossible d’enregistrer la modification.';
        if (dialog.open) error.textContent = message;
        else status.textContent = message;
      }
    } finally { saving = false; }
  }

  const save = (ctx, value) => commit(() => getService().save(ctx.scope, ctx.version, value));

  function confirmAction(kind) {
    const reset = kind === 'reset';
    open(reset ? 'Réinitialiser les modifications du planning' : 'Effacer mes événements personnels', `<p>${
      reset ? 'Les périodes masquées et les surcharges seront rétablies selon ton Parcours actuel. Les périodes importées et les événements ajoutés seront conservés.'
        : 'Tous les événements ajoutés manuellement seront effacés. Les imports et modifications du planning seront conservés.'}</p>
      ${button('confirm-global',reset ? 'Confirmer la réinitialisation' : 'Confirmer l’effacement')}`,
    { kind, values: data.personal });
  }

  listen(root, 'click', click => {
    const trigger = click.target.closest('button');
    if (!trigger || !data) return;
    if ('calendarRestore' in trigger.dataset) {
      const event = data.hidden[Number(trigger.dataset.calendarRestore)];
      if (!event) return;
      const row = data.personal.overrides.find(item => item.id === event.id);
      const next = replaceOverride(data.personal, event.id, row.event ? { ...row, hidden: false } : null);
      const toggle = root.querySelector('[data-calendar-action="edit"]');
      void commit(async () => { await getService().save(data.scope, data.version, next); toggle.focus(); }, { close: false });
    }
    if ('calendarPersonalise' in trigger.dataset) {
      const event = data.inactive[Number(trigger.dataset.calendarPersonalise)];
      if (event) openEvent(event, trigger);
    }
    if ('calendarDate' in trigger.dataset) {
      const event = data.undated[Number(trigger.dataset.calendarDate)];
      if (event) openExam(event, trigger);
    }
    const action = trigger.dataset.calendarAction;
    if (!action) return;
    if (action === 'close') dialog.close();
    if (action === 'sync') getService().retry();
    if (action === 'save-restored') void commit(() => getService().saveRestored(data.scope, data.version));
    if (action === 'edit') { editMode = !editMode; update(data); onFilter(); }
    if (action === 'add') openEvent(null, trigger, true);
    if (action === 'reset' || action === 'delete-all') confirmAction(action);
    if (action === 'import') open('Importer un planning individuel', `<p>Choisis un fichier JSON au format du modèle. Tu pourras vérifier les périodes avant l’enregistrement.</p>
      <label>Fichier du planning <input type="file" accept=".json,application/json" data-calendar-file></label>
      <div data-calendar-preview></div>`, { kind: 'import', values: data.personal, references: data.reference.events });
    if (['use-remote','keep-local'].includes(action)) {
      const keep = action === 'keep-local';
      const message = keep ? 'Remplacer les modifications de la version synchronisée par les modifications de cet appareil ?'
        : 'Abandonner le brouillon de cet appareil et ouvrir la version synchronisée ?';
      if (window.confirm(message)) void commit(() => getService().resolve(data.scope, data.version, keep));
    }
    if (!context || !dialog.open) return;
    const { event, values } = context;
    if (action === 'confirm-global') void save(context, context.kind === 'reset' ? { ...values, overrides: [] } : { ...values, events: [] });
    if (action === 'delete-one' && window.confirm('Supprimer cet événement de ton calendrier ?')) {
      void save(context, { ...values, events: without(values.events, event.localId) });
    }
    if (action === 'hide') {
      const row = values.overrides.find(item => item.id === event.id);
      void save(context, replaceOverride(values, event.id, { hidden: true, event: row?.event ?? null, uc1: row?.uc1 ?? null }));
    }
    if (action === 'restore-one') void save(context, replaceOverride(values, event.id, null));
    if (action === 'confirm-import' && context.preview) void save(context, context.preview.value);
  });

  listen(root, 'change', onFilterIfNeeded);
  function onFilterIfNeeded(change) {
    if (change.target.matches('[data-calendar-filter]')) onFilter();
  }

  listen(dialog, 'change', async change => {
    if (!context) return;
    const form = change.target.form;
    if (context.kind === 'event' && form) {
      if (change.target.name === 'start') {
        const next = parseDate(form.elements.start.value);
        const duration = daysBetween(context.start, form.elements.end.value);
        if (next && Number.isFinite(duration) && duration >= 0) {
          next.setDate(next.getDate() + duration);
          const end = dateKey(next);
          if (parseDate(end)) form.elements.end.value = end;
        }
        context.start = form.elements.start.value;
      }
      showHours(form);
      showOverlaps(form);
    }
    if (!change.target.matches('[data-calendar-file]')) return;
    const file = change.target.files[0], current = context, preview = find('preview');
    current.preview = null;
    preview.replaceChildren();
    error.textContent = '';
    if (!file) return;
    try {
      if (file.size > 600000) throw new Error('Le fichier est trop volumineux.');
      const source = JSON.parse(await file.text());
      if (context !== current || change.target.files[0] !== file) return;
      current.preview = previewCalendarImport(source, current.values, current.references);
      const { added, duplicates } = current.preview;
      preview.innerHTML = `<p>${added.length} période(s) à ajouter · ${duplicates} déjà présente(s)</p>
        ${added.length ? `<ol>${added.map(event => `<li>${esc(event.title)} · ${event.start} au ${event.end}</li>`).join('')}</ol>
        ${button('confirm-import','Confirmer l’import')}` : ''}`;
    } catch (problem) {
      if (context === current && change.target.files[0] === file) error.textContent =
        problem instanceof SyntaxError ? 'Le fichier ne contient pas un calendrier JSON valide.' : problem.message;
    }
  });

  listen(dialog, 'input', event => {
    if (context?.kind === 'event' && event.target.form) showOverlaps(event.target.form);
  });
  listen(dialog, 'submit', event => {
    event.preventDefault();
    if (!context) return;
    const current = context, form = event.target;
    if (current.kind === 'exam') {
      void commit(() => getService().examDate(current.scope, current.profileVersion, current.event.examId, form.elements.date.value || null));
      return;
    }
    try {
      const value = readForm(form);
      if (current.original === JSON.stringify(value)) { dialog.close(); return; }
      const { event: original, values } = current;
      if (original && !original.localId) {
        void save(current, replaceOverride(values, original.id, { hidden: false, event: value,
          uc1: original.id === 'bprea-2026-s49' ? current.uc1 : null }));
      } else {
        const id = original?.localId ?? crypto.randomUUID();
        void save(current, { ...values, events: [...without(values.events, id), { id, ...value }] });
      }
    } catch (problem) { error.textContent = problem.message; }
  });

  listen(dialog, 'close', () => {
    if (dialog.open) return;
    context = null;
    content.replaceChildren();
    error.textContent = '';
    if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    else root.querySelector('[data-calendar-action="edit"]')?.focus({ preventScroll: true });
    previousFocus = null;
  });

  return { update, openEvent, isEditing: () => editMode, matches(event) {
    return ['type','unit'].every(key => {
      const filter = root.querySelector(`[data-calendar-filter="${key}"]`).value;
      return !filter || event[key] === filter;
    });
  } };
}
