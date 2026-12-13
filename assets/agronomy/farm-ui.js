
import { getAuthService } from '../auth-service.js';
import { getSupabaseClient } from '../supabase-client.js';
import { subscribePrivacy } from '../privacy-events.js';
import { AGRONOMY_LEVELS } from './catalog.js';
import { agronomyScope } from './draft-store.js';
import { readNumber } from './evaluation.js';
import { criteria, measurementLabels } from './farm-durability.js';
import { buildFarmExercise, correctFarmStep, FARM_FAMILIES, formatFarmNumber as fmt } from './farm-exercises.js';
import { bindPreparation, preparationMarkup, printFarm, readChecklist, updateChecklist } from './farm-preparation.js';
import { downloadFarm, escapeFarm as e, farmCsv } from './farm-present.js';
import { drawRadar, freeFields, reportMarkup, reportRows } from './farm-report.js';
import { FARM_CASE, compareFarmState, scenarioOptions } from './farm-scenario.js';
import { FARM_DB, farmStore, newFarmDraft } from './farm-store.js';

const statusLabels = { active: 'En cours', abandoned: 'Abandonné', finished: 'Terminé' };
const button = (label, attribute, primary = false) =>
  '<button class="btn btn-surface' + (primary ? ' btn-surface--accent' : '') + '" type="button" ' + attribute + '>' + label + '</button>';
const course = new URLSearchParams(location.search).get('cours');
const courseLinks = [
  'fermoscopie', 'durabilite-economique', 'durabilite-sociale', 'durabilite-environnementale', 'organisation-productions', 'evaluation',
].map(id => 'uc3-cours-' + id);

function page(family) {
  return '<section class="page-top wrap learning-intro"><nav aria-label="Fil d’Ariane"><a href="uc.html?id=uc3">UC3</a> · ' +
    '<a href="agronomie.html">Entraînement agronomique</a></nav><div class="learning-cover"><div class="learning-cover-copy">' +
    '<h1>Fermoscopie et durabilité</h1><p>Étudie une exploitation maraîchère fictive ou calcule les indicateurs d’un diagnostic libre.</p>' +
    '<div class="ag-actions"><a class="btn btn-surface" href="#preparation">Préparer l’évaluation UC3</a>' +
    (courseLinks.includes(course) ? '<a class="btn btn-surface" href="cours.html?id=' + e(course) + '">Revenir au cours</a>' : '') +
    '</div></div></div></section><div class="wrap ag-layout farm-page">' +
    '<section class="ag-panel" aria-labelledby="farm-training-title"><h2 id="farm-training-title">Mode entraînement</h2>' +
    '<form data-training><div class="ag-fields"><label>Exercice<select name="family">' +
    [{ id: FARM_CASE, label: 'Diagnostic global en onze étapes' }, ...FARM_FAMILIES].map(({ id, label }) => '<option value="' + id + '"' +
      (family === id ? ' selected' : '') + '>' + e(label) + '</option>').join('') +
    '</select></label><label>Niveau<select name="level">' + AGRONOMY_LEVELS.map(({ id, label }) =>
      '<option value="' + id + '">' + e(label) + '</option>').join('') +
    '</select></label><label>Numéro de variante (facultatif)<input name="seed" inputmode="numeric" pattern="[0-9]{1,10}" maxlength="10"></label></div>' +
    '<p>Laisse le numéro vide pour tirer un dossier. Le niveau et le numéro reproduisent les données dans la version indiquée.</p>' +
    '<div class="ag-actions"><button class="btn btn-surface btn-surface--accent" type="submit">Ouvrir l’entraînement</button></div></form>' +
    '<p data-setup-status role="status"></p></section><section class="ag-panel"><h2>Mode diagnostic libre</h2>' +
    '<p>Saisis tes observations avec des libellés anonymisés. Utilise les trames locales pour travailler sur les documents de stage.</p>' +
    button('Ouvrir un diagnostic libre', 'data-action="free"') + '</section>' +
    '<section class="ag-panel"><h2 tabindex="-1" data-library-heading>Dossiers enregistrés</h2>' +
    '<p data-scope role="status">Vérification de l’espace local…</p><ul class="ag-drafts" data-library></ul></section>' +
    '<section data-work hidden aria-label="Dossier en cours"></section>' + preparationMarkup() + '</div>';
}

function answerField(field, value) {
  const name = e(field.id);
  let control;
  if (field.type === 'text') control = '<textarea name="' + name + '" rows="4" maxlength="1200">' + e(value) + '</textarea>';
  else if (field.type === 'number') control = '<input name="' + name + '" inputmode="decimal" maxlength="40" value="' + e(value) + '">';
  else control = '<select name="' + name + '"><option value="">Choisir…</option>' + field.choices.map(({ id, label }) =>
    '<option value="' + e(id) + '"' + (value === id ? ' selected' : '') + '>' + e(label) + '</option>').join('') + '</select>';
  return '<label class="ag-field">' + e(field.label) + (field.unit ? ' (' + e(field.unit) + ')' : '') + control + '</label>';
}

function trainingMarkup(draft) {
  const { snapshot, answers, corrections } = draft;
  const index = snapshot.steps.findIndex(step => step.id === draft.step);
  const step = snapshot.steps[index];
  const feedback = corrections[step.id];
  const dossier = snapshot.bulletin.map(({ title, rows }, position) =>
    '<details' + (step.sources.includes(position) && snapshot.steps.length > 1 ? ' open' : '') + '><summary>' + e(title) + '</summary>' +
    '<dl>' + rows.map(row => '<dt>' + e(row.label) + '</dt><dd>' + e(typeof row.value === 'number' ? fmt(row.value) : row.value) +
      (row.unit ? ' ' + e(row.unit) : '') + '</dd>').join('') + '</dl></details>').join('');
  return '<h2 tabindex="-1" data-editor-heading>' + e(snapshot.title) + '</h2><p>Exploitation fictive · Variante ' + e(snapshot.seed) +
    ' · ' + e(snapshot.version) + '</p><div class="farm-training-grid"><section aria-label="Réponses">' +
    (snapshot.steps.length > 1 ? '<label class="farm-step-select">Étape <select data-step>' + snapshot.steps.map(({ id, title }, i) =>
      '<option value="' + e(id) + '"' + (i === index ? ' selected' : '') + '>' + (i + 1) + '. ' + e(title) + '</option>').join('') + '</select></label>' : '') +
    '<h3 tabindex="-1" data-stage-heading>' + e(step.title) + '</h3><p>' + e(step.instructions) + '</p>' +
    '<form data-answers><div class="ag-fields">' + step.fields.map(field => answerField(field, answers[field.id])).join('') + '</div><div class="ag-actions">' +
    '<button class="btn btn-surface btn-surface--accent" type="submit">Afficher la correction</button>' +
    (index > 0 ? button('Précédent', 'data-action="previous"') : '') +
    (index < snapshot.steps.length - 1 ? button('Suivant', 'data-action="next"') : '') + '</div></form>' +
    '<section data-feedback ' + (feedback ? '' : 'hidden') + '><h4 tabindex="-1">Corrigé et autoévaluation</h4>' +
    (feedback ? '<ul>' + feedback.map((item, i) => '<li><strong>' + e(step.fields[i].label) + '</strong> · ' + e(item.message) +
      ((item.expected ?? step.fields[i].expected) !== undefined ? ' Réponse de référence · ' +
        e(step.fields[i].type === 'choice' ? step.fields[i].choices.find(option => option.id === step.fields[i].expected).label : fmt(step.fields[i].expected)) : '') +
      '</li>').join('') + '</ul><p>' + e(step.correction) + '</p><ul>' + step.rubric.map(item => '<li>' + e(item) + '</li>').join('') + '</ul>' : '') +
    '</section></section><section aria-label="Pièces du dossier" class="farm-evidence"><h3>Dossier d’exploitation</h3>' + dossier +
    '<p><a href="itk.html">Ouvrir le générateur d’itinéraires techniques</a></p></section></div>' +
    '<div class="ag-actions">' + button('Voir le diagnostic corrigé et comparer', 'data-action="report"') + '</div>';
}

function freeMarkup(draft) {
  return '<h2 tabindex="-1" data-editor-heading>Diagnostic libre</h2><form data-free>' + freeFields(draft.data) +
    '<div class="ag-actions"><button class="btn btn-surface btn-surface--accent" type="submit">Calculer les indicateurs</button></div></form>';
}

function dataFromFree(form) {
  const values = new FormData(form);
  return {
    scope: values.get('scope').trim(),
    scopeCompatible: ({ true: true, false: false })[values.get('compatibility')] ?? null,
    notes: values.get('notes'),
    measures: Object.fromEntries(Object.keys(measurementLabels).map(key => [key, values.get('m-' + key)])),
    answers: Object.fromEntries(Object.values(criteria).flat().map(({ id }) => [id, values.get('g-' + id)])),
  };
}

function numericFree(data) {
  return { ...data, measures: Object.fromEntries(Object.entries(data.measures).map(([key, value]) => [key, readNumber(value)])) };
}

export function initFarms(root) {
  const family = new URLSearchParams(location.search).get('famille');
  root.innerHTML = page(family);
  if (location.hash === "#preparation") requestAnimationFrame(() => {
    root.querySelector("#farm-preparation").focus({ preventScroll: true });
    root.querySelector("#preparation").scrollIntoView();
  });
  const get = selector => root.querySelector(selector);
  const work = get('[data-work]');
  const checkForm = get('[data-checklist]');
  const checkStatus = get('[data-check-status]');
  const scopeStatus = get('[data-scope]');
  const site = { origin: location.origin, path: new URL('../..', import.meta.url).pathname };
  const notices = globalThis.BroadcastChannel ? new BroadcastChannel(FARM_DB) : null;
  let configuration, identity, suspended = false, space = null, editor = null, checklistDirty = false;
  let checkRevision = null, readEpoch = 0, pending = false, stopAuth, stopPrivacy, repairedFocus = false;
  let currentReport;
  let privacyGeneration = 0;
  const heldEditors = new Map();
  const heldChecklists = new Map();
  const stopOral = bindPreparation(root);

  function setStatus(message) {
    const target = get('[data-save-status]');
    if (target) target.textContent = message;
  }

  function renderEditor(focus = '[data-editor-heading]') {
    currentReport = null;
    work.hidden = !editor;
    if (!editor) { work.replaceChildren(); return; }
    const { draft, revision, dirty, bound, conflict } = editor;
    const complete = draft.kind === 'training' && draft.snapshot.steps.every(step =>
      draft.corrections[step.id]?.every(item => item.status !== 'missing'));
    work.innerHTML = '<div class="ag-panel">' + (draft.kind === 'training' ? trainingMarkup(draft) : freeMarkup(draft)) +
      '<div data-results hidden></div><div class="farm-save"><p data-save-status role="status">' +
      (conflict ? 'Dossier modifié dans un autre onglet.' : dirty ? 'Saisies non enregistrées.' :
        revision ? e(statusLabels[draft.status]) + ' · Enregistré sur cet appareil.' : 'Dossier en mémoire.') +
      '</p><div class="ag-actions">' + (bound ? button('Enregistrer sur cet appareil', 'data-action="save"', true) +
        button('Enregistrer une copie', 'data-action="copy"') +
        (draft.status === 'active' ? button('Abandonner le dossier', 'data-action="abandon"') : button('Rouvrir le dossier', 'data-action="reactivate"')) +
        (complete && draft.status === 'active' ? button('Marquer le diagnostic terminé', 'data-action="finish"') : '')
        : '<p>La session locale doit être reconnue à l’ouverture du dossier pour activer l’enregistrement.</p>') +
      button('Fermer le dossier', 'data-action="close"') + '</div></div></div>';
    if (focus) get(focus)?.focus();
  }

  function renderLibrary() {
    const list = get('[data-library]');
    const dossiers = Object.values(space?.document?.drafts || {}).sort((a, b) => b.modifiedAt.localeCompare(a.modifiedAt));
    list.innerHTML = dossiers.map(draft => '<li><div><strong>' + e(draft.snapshot?.title || 'Diagnostic libre') + '</strong><small>' +
      e(statusLabels[draft.status]) + ' · ' + e(new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(draft.modifiedAt))) +
      (draft.snapshot ? ' · Variante ' + e(draft.snapshot.seed) : '') + '</small></div><div class="ag-actions">' +
      button('Reprendre', 'data-resume="' + e(draft.id) + '"') + button('Supprimer', 'data-delete="' + e(draft.id) + '"') + '</div></li>').join('');
  }

  async function refresh(intended = space) {
    if (!intended) return;
    const ticket = ++readEpoch;
    try {
      const result = await intended.store.read();
      if (space !== intended || ticket !== readEpoch) return;
      intended.document = result;
      const isVisitor = JSON.parse(intended.key)[0] === 'visitor';
      scopeStatus.textContent = (isVisitor ? 'Espace visiteur de ce profil de navigateur.' : 'Espace du compte reconnu sur cet appareil.') +
        (Object.keys(result.drafts).length ? '' : ' Aucun dossier enregistré.');
      renderLibrary();
      if (editor?.bound === intended && editor.revision && !pending &&
          result.drafts[editor.draft.id]?.revision !== editor.revision) {
        editor.conflict = true;
        setStatus('Ce dossier a changé dans un autre onglet. Fais une copie pour conserver les saisies présentes ici.');
      }
      if (!checklistDirty) {
        checkRevision = result.checklist?.revision ?? null;
        updateChecklist(checkForm, result.checklist?.items || {});
        checkStatus.textContent = result.checklist ? 'Checklist enregistrée sur cet appareil.' : 'Aucune checklist enregistrée.';
      }
    } catch (error) {
      if (space === intended && ticket === readEpoch) {
        scopeStatus.textContent = error.message;
        checkStatus.textContent = error.message;
      }
    }
  }

  function changeScope() {
    let key = null;
    if (!suspended && identity && configuration) {
      try { key = agronomyScope(identity, configuration, site); } catch { /* Wait for a recognized scope. */ }
    }
    if (key === (space?.key ?? null)) {
      if (!key) scopeStatus.textContent = 'Espace local indisponible pendant la vérification de la session.';
      return;
    }
    const previous = space;
    if (previous) {
      if (!suspended && editor?.bound === previous && editor.dirty) heldEditors.set(previous.key, editor);
      if (!suspended && checklistDirty) heldChecklists.set(previous.key, { items: readChecklist(checkForm), revision: checkRevision });
      repairedFocus = work.contains(document.activeElement);
      editor = null;
    }
    space = key ? { key, store: farmStore(key, { onCommit: () => notices?.postMessage({ changed: true }) }) } : null;
    const heldList = heldChecklists.get(key);
    checklistDirty = Boolean(heldList);
    checkRevision = heldList?.revision ?? null;
    updateChecklist(checkForm, heldList?.items || {});
    heldChecklists.delete(key);
    checkStatus.textContent = heldList ? 'Checklist non enregistrée, reprise dans cet onglet.' : 'Vérification de l’espace local…';
    if (heldEditors.has(key)) {
      editor = heldEditors.get(key);
      editor.bound = space;
      heldEditors.delete(key);
    }
    renderEditor(null);
    if (previous) void Promise.resolve(previous.pendingWrite).catch(() => {}).then(() => previous.store.close()).catch(() => {});
    renderLibrary();
    if (repairedFocus) get('[data-library-heading]').focus();
    repairedFocus = false;
    if (space) void refresh(space);
    else scopeStatus.textContent = 'Espace local indisponible pendant la vérification de la session.';
  }

  function canLeave() {
    return !pending && (!editor?.dirty || confirm('Quitter ce dossier avec des changements non enregistrés ?'));
  }

  function openDraft(draft, revision = null) {
    if (!canLeave()) return;
    editor = { draft: structuredClone(draft), bound: space, revision, dirty: false, conflict: false };
    renderEditor();
  }

  function dirty() {
    editor.dirty = true;
    setStatus('Saisies non enregistrées.');
  }

  function lock(value) {
    pending = value;
    for (const control of work.querySelectorAll('button, input, select, textarea')) control.disabled = value;
  }

  async function saveDraft(action) {
    const item = editor;
    if (!item?.bound || pending) return;
    const copy = action === 'copy';
    if (item.conflict && !copy) { setStatus('Fais une copie pour conserver tes saisies.'); return; }
    const draft = structuredClone(item.draft);
    if (copy) draft.id = crypto.randomUUID();
    if (action === 'abandon') draft.status = 'abandoned';
    if (action === 'reactivate') draft.status = 'active';
    if (action === 'finish') draft.status = 'finished';
    const target = item.bound;
    const guard = privacyGeneration;
    const visible = () => editor === item;
    lock(true);
    try {
      const saving = target.store.save(draft, copy ? null : item.revision, () => guard === privacyGeneration);
      target.pendingWrite = saving;
      const saved = await saving;
      Object.assign(item, { draft: saved, revision: saved.revision, dirty: false, conflict: false });
      if (heldEditors.get(target.key) === item) heldEditors.delete(target.key);
      if (visible()) {
        if (['abandon', 'reactivate', 'finish'].includes(action)) renderEditor(null);
        setStatus(copy ? 'Copie enregistrée sur cet appareil.' : statusLabels[saved.status] + ' · Enregistré sur cet appareil.');
      }
    } catch (error) {
      if (error.code === 'conflict') item.conflict = true;
      if (visible()) setStatus(error.message);
    } finally {
      lock(false);
      if (space) void refresh(space);
    }
  }

  function setStep(id) {
    editor.draft.step = id;
    editor.dirty = true;
    renderEditor('[data-stage-heading]');
  }

  function renderReport(focus = false) {
    const target = get('[data-results]');
    const data = editor.draft.kind === 'free' ? numericFree(editor.draft.data) : editor.draft.snapshot.farm.data;
    const scenario = currentReport?.scenario || '';
    const comparison = scenario ? compareFarmState(editor.draft.snapshot.farm, scenario) : null;
    currentReport = { data, scenario, comparison };
    target.hidden = false;
    target.innerHTML = (editor.draft.kind === 'training' ? '<label>Comparer à un scénario <select data-scenario><option value="">État initial seul</option>' +
      scenarioOptions.map(([id, label]) => '<option value="' + id + '"' + (id === scenario ? ' selected' : '') + '>' + e(label) + '</option>').join('') +
      '</select></label>' : '') + '<div data-print-results>' + reportMarkup(data, comparison) + '</div><div class="ag-actions">' +
      button('Exporter les résultats CSV', 'data-action="export"') + button('Imprimer les résultats', 'data-action="print"') + '</div>';
    drawRadar(get('[data-radar]'), data, comparison);
    if (focus) get('[data-results-heading]').focus();
  }

  get('[data-training]').onsubmit = event => {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    try {
      const snapshot = buildFarmExercise(values.get('family'), values.get('level'),
        values.get('seed') || crypto.getRandomValues(new Uint32Array(1))[0]);
      openDraft(newFarmDraft('training', snapshot));
      get('[data-setup-status]').textContent = '';
    } catch (error) { get('[data-setup-status]').textContent = error.message; }
  };

  work.addEventListener('input', ({ target }) => {
    if (target.form?.hasAttribute('data-free')) {
      editor.draft.data = dataFromFree(target.form);
      get('[data-results]').hidden = true;
      currentReport = null;
      dirty();
    } else if (target.form?.hasAttribute('data-answers') && target.name) {
      editor.draft.answers[target.name] = target.value;
      delete editor.draft.corrections[editor.draft.step];
      get('[data-feedback]').hidden = true;
      dirty();
    }
  });
  work.addEventListener('change', ({ target }) => {
    if (target.hasAttribute('data-step')) setStep(target.value);
    else if (target.hasAttribute('data-scenario') && currentReport) {
      currentReport.scenario = target.value;
      renderReport();
      get('[data-scenario]').focus();
    }
  });
  work.addEventListener('submit', event => {
    event.preventDefault();
    if (!editor || pending) return;
    if (editor.draft.kind === 'free') renderReport(true);
    else {
      const draft = editor.draft;
      draft.corrections[draft.step] = correctFarmStep(draft.snapshot, draft.step, draft.answers);
      editor.dirty = true;
      renderEditor('[data-feedback] h4');
    }
  });

  async function saveChecklist(clear) {
    const intended = space;
    if (!intended || pending) { checkStatus.textContent = 'Espace local indisponible.'; return; }
    const active = () => space?.key === intended.key;
    const guard = privacyGeneration;
    const revision = checkRevision;
    const items = readChecklist(checkForm);
    pending = true;
    for (const control of checkForm.elements) control.disabled = true;
    let refreshList = false;
    try {
      const allowed = () => guard === privacyGeneration;
      const saving = clear ? intended.store.clearChecklist(revision, allowed)
        : intended.store.saveChecklist(items, revision, allowed);
      intended.pendingWrite = saving;
      const result = await saving;
      heldChecklists.delete(intended.key);
      if (active()) {
        checklistDirty = false;
        checkRevision = result?.revision ?? null;
        if (clear) updateChecklist(checkForm, {});
        refreshList = true;
      }
    } catch (error) {
      if (active()) checkStatus.textContent = error.code === 'conflict'
        ? 'Checklist modifiée dans un autre onglet. Recharge la page pour relire la version enregistrée.' : error.message;
    } finally {
      pending = false;
      for (const control of checkForm.elements) control.disabled = false;
      if (refreshList) void refresh(intended);
    }
  }

  checkForm.addEventListener('change', () => { checklistDirty = true; checkStatus.textContent = 'Checklist non enregistrée.'; });
  checkForm.onsubmit = event => { event.preventDefault(); void saveChecklist(false); };
  root.addEventListener('click', async event => {
    const clicked = event.target.closest('button');
    if (!clicked) return;
    if (clicked.hasAttribute('data-check-reset') && confirm('Effacer la checklist de cet espace local ?')) {
      await saveChecklist(true);
      return;
    }
    if (clicked.dataset.resume) {
      const previous = space?.document?.drafts[clicked.dataset.resume];
      if (previous) openDraft(previous, previous.revision);
      return;
    }
    if (clicked.dataset.delete && !pending) {
      const target = space;
      const previous = target?.document?.drafts[clicked.dataset.delete];
      if (!previous || !confirm('Supprimer définitivement ce dossier de cet espace local ?')) return;
      if (editor?.draft.id === previous.id && !canLeave()) return;
      pending = true;
      try {
        await target.store.remove(previous.id, previous.revision, () => space === target);
        if (space === target) {
          if (editor?.draft.id === previous.id) { editor = null; renderEditor(null); }
          get('[data-library-heading]').focus();
          await refresh(target);
        }
      } catch (error) { if (space === target) scopeStatus.textContent = error.message; }
      finally { pending = false; }
      return;
    }
    const action = clicked.dataset.action;
    if (action === 'free') openDraft(newFarmDraft('free'));
    if (!action || !editor || pending) return;
    if (action === 'close' && canLeave()) {
      editor = null;
      renderEditor(null);
      get('[data-library-heading]').focus();
    } else if (['save', 'copy', 'abandon', 'finish', 'reactivate'].includes(action)) await saveDraft(action);
    else if (action === 'previous' || action === 'next') {
      const steps = editor.draft.snapshot.steps;
      const index = steps.findIndex(step => step.id === editor.draft.step);
      setStep(steps[index + (action === 'previous' ? -1 : 1)].id);
    } else if (action === 'report') renderReport(true);
    else if (action === 'print' && currentReport) {
      const canvas = get('[data-radar]');
      drawRadar(canvas, currentReport.data, currentReport.comparison, true);
      printFarm(get('[data-print-results]'), 'Diagnostic de durabilité UC3');
      drawRadar(canvas, currentReport.data, currentReport.comparison);
    }
    else if (action === 'export' && currentReport) {
      const { data, comparison } = currentReport;
      const table = reportRows(data);
      downloadFarm('uc3-durabilite.csv', farmCsv(comparison
        ? [['État initial'], ...table, [], ['État comparé', comparison.assumptions], ...reportRows(comparison.after)] : table));
    }
  });

  if (notices) notices.onmessage = () => { void refresh(); };
  const theme = new MutationObserver(() => {
    if (currentReport && !get('[data-results]').hidden) drawRadar(get('[data-radar]'), currentReport.data, currentReport.comparison);
  });
  theme.observe(document.documentElement, { attributes: true });
  const unloaded = event => {
    if (editor?.dirty || checklistDirty || pending) event.preventDefault();
  };
  window.addEventListener('beforeunload', unloaded);
  window.addEventListener('pageshow', event => { if (event.persisted) void refresh(); });
  window.addEventListener('pagehide', event => {
    if (!event.persisted) { stopAuth?.(); stopPrivacy?.(); notices?.close(); theme.disconnect(); stopOral(); }
  });

  void Promise.all([getAuthService(), getSupabaseClient().catch(() => ({ client: null, configurationError: 'network' }))])
    .then(([auth, config]) => {
      configuration = config;
      stopPrivacy = subscribePrivacy(phase => {
        suspended = phase === 'suspend';
        if (suspended) {
          privacyGeneration++;
          heldEditors.clear();
          heldChecklists.clear();
        }
        changeScope();
      });
      stopAuth = auth.subscribe(state => { identity = state; changeScope(); });
    })
    .catch(() => { scopeStatus.textContent = 'La source de l’espace local n’a pas pu être vérifiée.'; });
}
