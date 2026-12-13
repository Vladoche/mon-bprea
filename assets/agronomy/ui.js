import { renderBreadcrumbs } from '../breadcrumbs.js';
import { findCourse, courseLink } from '../content.js';
import { getAuthService } from '../auth-service.js';
import { getSupabaseClient } from '../supabase-client.js';
import { subscribePrivacy } from '../privacy-events.js';
import { AGRONOMY_FAMILIES, AGRONOMY_LEVELS, evaluateAgronomyStep, generateAgronomy } from './engine.js';
import { agronomyScope, createAgronomyDraftStore, newAgronomyDraft } from './draft-store.js';
import { bindTriangle, triangleMarkup } from './triangle-ui.js';

const diagnostic = 'DIA02';
const labels = {
  correct: 'Réponse correcte', incorrect: 'À revoir', conversion: 'Conversion à revoir',
  propagated: 'Report cohérent', 'self-assess': 'À comparer au corrigé', missing: 'Réponse manquante',
};
const statusNames = { active: 'En cours', abandoned: 'Abandonné', finished: 'Terminé' };
const groups = {
  PHY: 'Physique du sol', BIO: 'Biologie du sol', CHI: 'Chimie du sol', DIA: 'Diagnostic',
  BAS: 'Chaulage', HUM: 'Amendements organiques', N: 'Azote', PK: 'Phosphore et potassium',
  HYD: 'Bilan hydrique', IRR: 'Irrigation',
};
const bulletinByStep = { lecture: [0, 3], texture: [1], structure: [0, 1], biologie: [2], humus: [1, 2], chimie: [3, 4], synthese: [0],
  bases: [5], 'apport-organique': [6], azote: [6, 7], phosphopotasse: [4, 6, 8], eau: [9], irrigation: [10], plan: [0] };
const clean = value => String(value ?? '').replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const number = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 4 });
const date = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'medium', timeStyle: 'short' });
const display = value => typeof value === 'number' ? number.format(value) : value;
const levelLabel = id => AGRONOMY_LEVELS.find(level => level.id === id)?.label;

function familyOptions(selected) {
  return Object.entries(groups).map(([prefix, label]) => `<optgroup label="${label}">${AGRONOMY_FAMILIES
    .filter(family => family.id.startsWith(prefix)).map(item =>
      `<option value="${item.id}" ${item.id === selected ? 'selected' : ''}>${clean(item.label)}</option>`).join('')}</optgroup>`).join('');
}

function pageMarkup(selected, course) {
  return `<section class="page-top wrap learning-intro">
    ${renderBreadcrumbs('agronomy')}
    <div class="learning-cover"><div class="learning-cover-copy">
      <h1>Entraînement agronomique</h1>
      <p>Interprète les analyses d’une parcelle maraîchère, puis construis son plan d’amendement, de fertilisation et d’irrigation.</p>
      ${course ? `<a class="text-link" href="${courseLink(course.id, { fromHistorical: true })}">Revenir au cours · ${clean(course.title)}</a>` :
        '<a class="text-link" href="uc.html?id=uc3">Retrouver les cours de l’UC3</a>'}
    </div></div>
  </section>
  <div class="ag-layout wrap">
    <section class="ag-panel" aria-labelledby="ag-farm-link">
      <h2 id="ag-farm-link">À l’échelle de l’exploitation</h2>
      <a class="text-link" href="fermoscopie.html">Ouvrir la fermoscopie et le diagnostic de durabilité</a>
      · <a class="text-link" href="fermoscopie.html#preparation">Préparer l’évaluation UC3</a>
    </section>
    <section class="ag-panel ag-setup" aria-labelledby="ag-setup-heading">
      <h2 id="ag-setup-heading">Choisir un exercice</h2>
      <form data-setup>
        <div class="ag-fields ag-setup-fields">
          <label>Exercice<select name="family">${familyOptions(selected)}</select></label>
          <label>Niveau<select name="level">${AGRONOMY_LEVELS.map(level =>
            `<option value="${level.id}">${clean(level.label)}</option>`).join('')}</select></label>
          <label>Numéro de variante <span>(facultatif)</span><input name="seed" inputmode="numeric" pattern="[0-9]{1,10}" maxlength="10" aria-describedby="ag-seed-help"></label>
        </div>
        <p id="ag-seed-help" class="ag-muted">Laisse vide pour tirer une variante. Un même numéro, une même famille et un même niveau reproduisent l’énoncé dans la version indiquée.</p>
        <div class="ag-actions"><button class="btn btn-surface btn-surface--accent" type="submit">Ouvrir l’exercice</button>
          <button class="btn btn-surface" type="button" data-choose-diagnostic>Choisir le diagnostic complet</button></div>
      </form>
      <p data-setup-status role="status"></p>
    </section>
    <details class="ag-panel" data-library ${selected === diagnostic ? 'open' : ''}>
      <summary>Brouillons de diagnostic</summary>
      <p>Les diagnostics se reprennent dans ce navigateur, dans l’espace indiqué ci-dessous. L’entraînement ciblé dure le temps de la page.</p>
      <p data-draft-space role="status">Vérification de l’espace local…</p>
      <ul class="ag-drafts" data-drafts></ul>
    </details>
    <section data-work class="ag-work" aria-label="Exercice en cours" hidden></section>
    ${triangleMarkup()}
  </div>`;
}

function fieldMarkup(field, value = '') {
  const hint = field.hint ? `<details class="ag-hint"><summary>Indice</summary><p>${clean(field.hint)}</p></details>` : '';
  const tolerance = field.type === 'number' && field.tolerance !== undefined ?
    `<small id="ag-help-${field.id}">Tolérance ± ${clean(display(field.tolerance))}${field.unit ? ` ${clean(field.unit)}` : ''}</small>` : '';
  let control;
  if (field.type === 'choice') {
    control = `<select name="${field.id}"><option value="">Choisir une réponse</option>${field.choices.map(choice =>
      `<option value="${clean(choice.id)}" ${choice.id === value ? 'selected' : ''}>${clean(choice.label)}</option>`).join('')}</select>`;
  } else if (field.type === 'text') {
    control = `<textarea name="${field.id}" rows="5" maxlength="1200">${clean(value)}</textarea>`;
  } else {
    control = `<input name="${field.id}" inputmode="decimal" maxlength="32" value="${clean(value)}"${tolerance ? ` aria-describedby="ag-help-${field.id}"` : ''}>`;
  }
  return `<div class="ag-field"><label>${clean(field.label)}${field.unit ? ` (${clean(field.unit)})` : ''}${control}</label>${tolerance}${hint}</div>`;
}

function bulletinMarkup(groups, isCase, open, expanded) {
  if (!groups.length) return '';
  return `<details id="ag-bulletin" class="ag-panel ag-bulletin" ${open ? 'open' : ''}>
    <summary>${isCase ? 'Bulletin fictif et observations' : 'Données de l’exercice'}</summary>
    ${groups.map((group, index) => `<details class="ag-bulletin-group" data-group="${index}" ${expanded.includes(index) ? 'open' : ''}>
      <summary id="ag-group-${index}">${clean(group.title)}</summary>
      <table aria-labelledby="ag-group-${index}">
        <thead><tr><th scope="col">Repère</th><th scope="col">Valeur</th></tr></thead>
        <tbody>${group.rows.map(row => `<tr><th scope="row">${clean(row.label)}</th><td>${clean(display(row.value))}${row.unit ? ` ${clean(row.unit)}` : ''}</td></tr>`).join('')}</tbody>
      </table>
    </details>`).join('')}
    <a class="text-link ag-bulletin-return" href="#ag-current-step" data-back-to-questions>Revenir aux questions</a>
  </details>`;
}

function feedbackMarkup(results, step) {
  if (!results) return '';
  return `<h4>Retour sur tes réponses</h4>
    <ul>${results.map(result => `<li><strong>${clean(step.fields.find(field => field.id === result.id)?.label)} · ${labels[result.status]}</strong>
      <p>${clean(result.message)}${result.expected !== undefined ? ` <span>Repère du corrigé : ${clean(display(result.expected))}.</span>` : ''}</p>
    </li>`).join('')}</ul>
    <h4>Corrigé argumenté</h4><p>${clean(step.correction)}</p>
    ${step.summary ? `<table><caption>Plan d’intervention de référence</caption><thead><tr><th scope="col">Poste</th><th scope="col">Décision ou quantité</th></tr></thead><tbody>${step.summary.map(item => `<tr><th scope="row">${clean(item.label)}</th><td>${clean(display(item.value))}${item.unit ? ` ${clean(item.unit)}` : ''}</td></tr>`).join('')}</tbody></table>` : ''}
    ${step.rubric?.length ? `<h4>Grille d’autoévaluation</h4><ul>${step.rubric.map(item => `<li>${clean(item)}</li>`).join('')}</ul>` : ''}`;
}

function waterFields(fields, answers) {
  const initial = fields.filter(field => !/-\d+$/.test(field.id));
  const daily = fields.filter(field => /-\d+$/.test(field.id));
  const rows = Array.from({ length: daily.length / 3 }, (_, index) => daily.slice(index * 3, index * 3 + 3));
  return `<div class="ag-fields">${initial.slice(0, 3).map(field => fieldMarkup(field, answers[field.id])).join('')}</div>
    <div class="ag-daily" tabindex="0" role="region" aria-label="Bilan journalier, défilement horizontal si nécessaire"><table><caption>Bilan journalier à compléter (mm)</caption><thead><tr><th scope="col">Jour</th><th scope="col">Demande</th><th scope="col">Drainage</th><th scope="col">Stock final</th></tr></thead><tbody>
    ${rows.map((row, index) => `<tr><th scope="row">${index + 1}</th>${row.map(field => `<td>${fieldMarkup(field, answers[field.id])}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <div class="ag-fields">${initial.slice(3).map(field => fieldMarkup(field, answers[field.id])).join('')}</div>`;
}

function stageMarkup(draft, persistent, caseReady) {
  const { snapshot, answers, corrections } = draft;
  const index = snapshot.steps.findIndex(step => step.id === draft.step);
  const step = snapshot.steps[index];
  return `<h2 tabindex="-1">${clean(snapshot.title)}</h2>
    <p class="ag-muted">${clean(levelLabel(snapshot.levelId))} · Variante ${clean(snapshot.seed)} · Version ${clean(snapshot.version)}</p>
    ${persistent ? `<ol class="ag-steps" aria-label="Étapes du diagnostic">${snapshot.steps.map((entry, order) =>
      `<li><button type="button" class="btn btn-surface" data-step="${entry.id}" ${entry.id === draft.step ? 'aria-current="step"' : ''}>
      ${order + 1}. ${clean(entry.title)}</button></li>`).join('')}</ol>` : ''}
    <h3 id="ag-current-step" data-step-heading tabindex="-1">${clean(step.title)}</h3>
    <p>${clean(step.instructions)}</p>
    ${snapshot.bulletin.length ? '<a href="#ag-bulletin" class="text-link" data-bulletin-link>Consulter les données</a>' : ''}
    ${draft.step === 'texture' || snapshot.familyId === 'PHY03' ? '<a href="#triangle-textures" data-triangle-link class="text-link">Ouvrir le triangle des textures</a>' : ''}
    <form data-answers>
      ${step.id === 'eau' && step.fields.some(field => field.id === 'water-drain-1') ? waterFields(step.fields, answers) : `<div class="ag-fields">${step.fields.map(field => fieldMarkup(field, answers[field.id])).join('')}</div>`}
      <div class="ag-actions">
        <button type="submit" class="btn btn-surface btn-surface--accent">Vérifier cette étape</button>
        ${persistent && index >= 7 && snapshot.steps.slice(0, index).some(previous => corrections[previous.id]) ?
          '<button type="submit" class="btn btn-surface" data-corrected-inputs>Vérifier avec les reports corrigés</button>' : ''}
        ${index > 0 ? `<button type="button" class="btn btn-surface" data-step="${snapshot.steps[index - 1].id}">Étape précédente</button>` : ''}
        ${index + 1 < snapshot.steps.length ? `<button type="button" class="btn btn-surface" data-step="${snapshot.steps[index + 1].id}">Étape suivante</button>` :
          persistent && caseReady && draft.status === 'active' ? '<button type="button" class="btn btn-surface" data-finish>Terminer le diagnostic</button>' : ''}
      </div>
    </form>
    <div class="ag-feedback" data-feedback tabindex="-1" ${corrections[step.id] ? '' : 'hidden'}>${feedbackMarkup(corrections[step.id], step)}</div>
    ${persistent ? `<p class="ag-muted" data-save role="status"></p>
      <div class="ag-actions ag-editor-actions">
        <button type="button" class="btn btn-surface" data-retry hidden>Réessayer l’enregistrement</button>
        <button type="button" class="btn btn-surface" data-copy hidden>Faire une copie</button>
        <button type="button" class="btn btn-surface" data-close-editor>Retour aux brouillons</button>
        ${draft.status === 'active' ? '<button type="button" class="btn btn-surface" data-abandon>Abandonner</button>' : ''}
      </div>` : ''}`;
}

export function initAgronomy(root) {
  const params = new URLSearchParams(location.search);
  const historical = params.get('version') === 'uc3a-1';
  const initialFamily = AGRONOMY_FAMILIES.some(item => item.id === params.get('famille')) ? params.get('famille') : 'PHY01';
  const requestedCourse = findCourse(params.get('cours'));
  const course = requestedCourse?.unit === 'uc3' ? requestedCourse : null;
  root.innerHTML = pageMarkup(initialFamily, course);
  bindTriangle(root);

  const get = selector => root.querySelector(selector);
  const setup = get('[data-setup]');
  const work = get('[data-work]');
  const library = get('[data-library]');
  const setupStatus = get('[data-setup-status]');
  const scopeStatus = get('[data-draft-space]');
  const site = { origin: location.origin, path: new URL('../..', import.meta.url).pathname };
  const notices = globalThis.BroadcastChannel ? new BroadcastChannel('mon-bprea-agronomy-drafts-v1') : null;
  let configuration, identity, suspended = false, space, editor, actionPending = false, loadEpoch = 0;
  let stopAuth, stopPrivacy;

  function setSave(item) {
    if (item !== editor || !item.space) return;
    get('[data-save]').textContent = item.error ? item.error.message : item.saving ?
      'Enregistrement sur cet appareil…' : item.revision ?
        `${statusNames[item.draft.status]} · Brouillon enregistré sur cet appareil.` : 'Brouillon en mémoire.';
    get('[data-retry]').hidden = !item.error || item.error.code === 'conflict';
    get('[data-copy]').hidden = item.error?.code !== 'conflict';
  }

  function renderEditor(focus) {
    work.hidden = !editor;
    if (!editor) { work.replaceChildren(); delete work.dataset.step; return; }
    const showBulletin = get('#ag-bulletin')?.open ?? !matchMedia('(max-width: 760px)').matches;
    const expanded = work.dataset.step === editor.draft.step
      ? [...work.querySelectorAll('[data-group][open]')].map(group => Number(group.dataset.group))
      : bulletinByStep[editor.draft.step] ?? [0];
    work.dataset.step = editor.draft.step;
    const caseReady = editor.draft.snapshot.steps.every(step =>
      editor.draft.corrections[step.id]?.every(item => item.status !== 'missing'));
    work.innerHTML = `<div class="ag-panel ag-stage">${stageMarkup(editor.draft, Boolean(editor.space), caseReady)}</div>
      ${bulletinMarkup(editor.draft.snapshot.bulletin, Boolean(editor.space), showBulletin, expanded)}`;
    if (focus) get(focus)?.focus();
    setSave(editor);
  }

  function renderLibrary() {
    const list = get('[data-drafts]');
    if (!space) { list.replaceChildren(); return; }
    const records = Object.values(space.drafts).sort((a, b) => b.modifiedAt.localeCompare(a.modifiedAt));
    list.innerHTML = records.map(draft => `<li>
      <div><strong>${clean(draft.snapshot.title)}</strong><small>${clean(levelLabel(draft.snapshot.levelId))} · Variante ${clean(draft.snapshot.seed)} · ${statusNames[draft.status]} · ${date.format(new Date(draft.modifiedAt))}</small></div>
      <div class="ag-actions"><button type="button" class="btn btn-surface" data-resume="${draft.id}">Reprendre<span class="ag-sr"> la variante ${clean(draft.snapshot.seed)}</span></button>
        <button type="button" class="btn btn-surface" data-remove="${draft.id}">Supprimer<span class="ag-sr"> la variante ${clean(draft.snapshot.seed)}</span></button></div>
    </li>`).join('');
  }

  async function readLibrary() {
    const intended = space;
    if (!intended) return;
    const request = ++loadEpoch;
    try {
      const result = await intended.store.read();
      if (space !== intended || request !== loadEpoch) return;
      intended.drafts = result.drafts;
      const locationLabel = JSON.parse(intended.key)[0] === 'visitor' ?
        'Espace visiteur partagé par les personnes qui utilisent ce profil de navigateur.' : 'Espace du compte reconnu sur cet appareil.';
      scopeStatus.textContent = Object.keys(result.drafts).length ? locationLabel : `${locationLabel} Aucun brouillon enregistré.`;
      renderLibrary();
      if (editor?.space === intended && editor.revision && !editor.saving &&
          intended.drafts[editor.draft.id]?.revision !== editor.revision) {
        editor.error = Object.assign(new Error('Ce diagnostic a changé dans un autre onglet. Fais une copie pour conserver les saisies de cet onglet.'), { code: 'conflict' });
        setSave(editor);
      }
    } catch (error) {
      if (space === intended && request === loadEpoch) scopeStatus.textContent = error.message;
    }
  }

  const active = item => item === editor && item.space === space;

  function save(item = editor) {
    if (!item?.space || !active(item)) return;
    item.dirty = true;
    if (item.saving || item.error?.code === 'conflict') return;
    item.error = null;
    item.saving = (async () => {
      while (item.dirty && !item.suspended) {
        item.dirty = false;
        try {
          // A normal identity change hides the editor immediately. Its queued
          // writes still belong to the repository captured for that editor.
          const saved = await item.space.store.save(structuredClone(item.draft), item.revision, () => !item.suspended);
          item.revision = saved.revision;
          item.space.drafts[saved.id] = saved;
        } catch (error) {
          item.error = error;
          break;
        }
      }
      item.saving = null;
      if (active(item)) { setSave(item); void readLibrary(); }
    })();
    setSave(item);
  }

  function openEditor(draft, intended = null, revision = null, focus = 'h2') {
    editor = { space: intended, draft: structuredClone(draft), revision, saving: null, dirty: false, error: null };
    renderEditor(`[data-work] ${focus}`);
    if (intended && revision === null) save();
  }

  async function canLeave() {
    const item = editor;
    if (!item) return true;
    await item.saving;
    return item === editor && (!item.error || window.confirm(
      'Des réponses de cet onglet sont encore en mémoire. Quitter sans les enregistrer ?'));
  }

  function changeSpace() {
    let key;
    try { key = suspended || !identity || !configuration ? null : agronomyScope(identity, configuration, site); }
    catch { key = null; }
    if (key === (space?.key ?? null)) {
      if (!key) scopeStatus.textContent = suspended ? 'Effacement local en cours…' : 'Espace de brouillons indisponible pendant la vérification de la session.';
      return;
    }
    const old = space;
    const previousEditor = editor?.space === old ? editor : null;
    if (previousEditor && suspended) previousEditor.suspended = true;
    if (editor?.space) { editor = null; renderEditor(); }
    space = key ? { key, drafts: {}, store: createAgronomyDraftStore(key, { onCommit: () => notices?.postMessage({ changed: true }) }) } : null;
    if (old) void Promise.resolve(previousEditor?.saving).then(() => old.store.close()).catch(() => {});
    if (space) {
      scopeStatus.textContent = 'Lecture des brouillons locaux…';
      void readLibrary();
    } else {
      ++loadEpoch;
      scopeStatus.textContent = suspended ? 'Effacement local en cours…' : 'Espace de brouillons indisponible pendant la vérification de la session.';
    }
    renderLibrary();
  }

  setup.addEventListener('submit', event => {
    event.preventDefault();
    void withAction(async () => {
      if (!await canLeave()) return;
      const { family, level, seed } = setup.elements;
      const raw = seed.value.trim();
      const value = raw === '' ? crypto.getRandomValues(new Uint32Array(1))[0] : Number(raw);
      if (!Number.isInteger(value) || value < 0 || value > 0xffffffff) {
        setupStatus.textContent = 'Choisis un numéro entier entre 0 et 4 294 967 295.';
        seed.focus();
        return;
      }
      setupStatus.textContent = '';
      if (family.value === diagnostic) {
        if (!space) { setupStatus.textContent = 'La source du brouillon doit être vérifiée pour ouvrir le diagnostic complet.'; return; }
        const snapshot = generateAgronomy(family.value, level.value, value, { historical });
        const previous = Object.values(space.drafts).find(draft =>
          draft.snapshot.id === snapshot.id && draft.snapshot.version === snapshot.version && draft.status !== 'abandoned');
        if (previous) { openEditor(previous, space, previous.revision); return; }
        openEditor(newAgronomyDraft(snapshot), space);
      } else {
        const snapshot = generateAgronomy(family.value, level.value, value);
        openEditor({ snapshot, step: snapshot.steps[0].id, answers: {}, corrections: {} });
      }
    }, setupStatus);
  });

  async function withAction(action, status = scopeStatus) {
    if (actionPending) return;
    actionPending = true;
    try { await action(); } catch (error) { status.textContent = error.message; }
    finally { actionPending = false; }
  }

  work.addEventListener('input', event => {
    if (!editor || !event.target.matches('[data-answers] :is(input, select, textarea)')) return;
    const draft = editor.draft;
    const { name, value } = event.target;
    draft.answers[name] = value;
    if (draft.status === 'finished') draft.status = 'active';
    const index = draft.snapshot.steps.findIndex(step => step.id === draft.step);
    for (const step of draft.snapshot.steps.slice(index)) delete draft.corrections[step.id];
    const feedback = get('[data-feedback]');
    feedback.hidden = true;
    feedback.replaceChildren();
    get('[data-finish]')?.remove();
    save();
  });

  work.addEventListener('submit', event => {
    if (!editor || !event.target.matches('[data-answers]')) return;
    event.preventDefault();
    const draft = editor.draft;
    const usingReference = event.submitter?.hasAttribute('data-corrected-inputs');
    const answers = { ...draft.answers };
    if (usingReference) {
      const current = draft.snapshot.steps.findIndex(step => step.id === draft.step);
      for (const stage of draft.snapshot.steps.slice(0, current)) {
        if (!draft.corrections[stage.id]) continue;
        for (const field of stage.fields) {
          if (field.type === 'number' && answers[field.id] !== undefined) answers[field.id] = String(field.expected);
        }
      }
    }
    draft.corrections[draft.step] = evaluateAgronomyStep(draft.snapshot, draft.step, answers);
    renderEditor('[data-feedback]');
    save();
  });

  root.addEventListener('click', event => {
    const target = event.target.closest('button, a');
    if (!target || !root.contains(target)) return;
    if (target.hasAttribute('data-choose-diagnostic')) {
      setup.elements.family.value = diagnostic;
      setup.elements.level.focus();
      library.open = true;
      return;
    }
    if (target.matches('[data-bulletin-link], [data-triangle-link]')) {
      const linkPanel = get(target.getAttribute('href'));
      linkPanel.open = true;
      linkPanel.querySelector('summary').focus();
      event.preventDefault();
      return;
    }
    if (target.hasAttribute('data-back-to-questions')) {
      get('#ag-current-step').focus();
      event.preventDefault();
      return;
    }
    const { step, resume, remove } = target.dataset;
    if (step && editor) {
      editor.draft.step = step;
      renderEditor('[data-step-heading]');
      save();
    } else if (target.hasAttribute('data-retry')) save();
    else if (target.hasAttribute('data-copy') && editor?.space === space) {
      openEditor({ ...editor.draft, id: crypto.randomUUID() }, space);
    } else if (resume && space?.drafts[resume]) {
      const intended = space;
      void withAction(async () => {
        if (await canLeave() && space === intended && space.drafts[resume]) {
          const draft = space.drafts[resume];
          openEditor(draft, space, draft.revision);
          if (draft.status === 'abandoned') { editor.draft.status = 'active'; save(); }
        }
      });
    } else if (remove && space?.drafts[remove]) {
      const intended = space;
      void withAction(async () => {
        const item = editor?.draft.id === remove ? editor : null;
        await item?.saving;
        if (space !== intended || !space.drafts[remove] || !window.confirm('Supprimer définitivement ce brouillon de cet appareil ?')) return;
        const revision = space.drafts[remove].revision;
        await space.store.remove(remove, revision, () => space === intended);
        if (space !== intended) return;
        if (item && item === editor) { editor = null; renderEditor(); }
        delete intended.drafts[remove];
        renderLibrary();
        library.querySelector('summary').focus();
        await readLibrary();
      });
    } else if (editor?.space && target.matches('[data-close-editor], [data-abandon], [data-finish]')) {
      const item = editor;
      void withAction(async () => {
        if (target.hasAttribute('data-close-editor')) {
          if (!await canLeave()) return;
        } else if (target.hasAttribute('data-abandon')) {
          if (!window.confirm('Abandonner ce diagnostic ? Le brouillon reste disponible pour une reprise ou une suppression.')) return;
          item.draft.status = 'abandoned';
          save(item);
          await item.saving;
        } else {
          item.draft.status = 'finished';
          renderEditor('[data-step-heading]');
          save(item);
          return;
        }
        if (!active(item) || item.error && !target.hasAttribute('data-close-editor')) return;
        editor = null;
        renderEditor();
        library.open = true;
        library.querySelector('summary').focus();
      });
    }
  });

  window.addEventListener('beforeunload', event => {
    if (!editor?.space || !(editor.error || editor.saving)) return;
    event.preventDefault();
    event.returnValue = '';
  });
  const refresh = event => { if (!event || event.persisted) void readLibrary(); };
  if (notices) notices.onmessage = event => { if (event.data?.changed) refresh(); };
  window.addEventListener('pageshow', refresh);
  window.addEventListener('pagehide', event => {
    if (!event.persisted) { stopAuth?.(); stopPrivacy?.(); notices?.close(); }
  });

  void Promise.all([getAuthService(), getSupabaseClient().catch(() => ({ client: null, configurationError: 'network' }))])
    .then(([auth, config]) => {
      configuration = config;
      stopPrivacy = subscribePrivacy(phase => { suspended = phase === 'suspend'; changeSpace(); });
      stopAuth = auth.subscribe(state => { identity = state; changeSpace(); });
    })
    .catch(() => { scopeStatus.textContent = 'La source des brouillons n’a pas pu être vérifiée.'; });
}
