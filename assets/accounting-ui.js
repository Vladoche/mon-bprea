import { renderBreadcrumbs } from './breadcrumbs.js';
import { chapters, families } from './accounting-catalog.js';
import { historicalLessons, courseLink } from './content.js';
import { accounts } from './accounting-model.js';
import { generateExercise, levels } from './accounting-exercises.js';
import { evaluateFields, evaluateJournal, exerciseFields, expectedText, journalSolution } from './accounting-evaluation.js';

export const clean = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const option = (label, value) => `<option value="${clean(value)}">${clean(label)}</option>`;
const statusText = {
  correct: 'Correct', wrong: 'À corriger', empty: 'Non renseigné', invalid: 'Format invalide', propagated: 'Écart propagé',
};

function table(caption, headers, rows, scroll) {
  const wrapper = scroll ? `class="accounting-table accounting-scroll" tabindex="0" role="region" aria-label="${clean(caption)}"` :
    'class="accounting-table"';
  return `<div ${wrapper}><table role="table"><caption>${clean(caption)}</caption><thead role="rowgroup"><tr role="row">${headers.map(label =>
    `<th scope="col" role="columnheader">${clean(label)}</th>`).join('')}</tr></thead><tbody role="rowgroup">${rows.join('')}</tbody></table></div>`;
}

export function readOnlyTable(caption, headers, rows, scroll = false) {
  return table(caption, headers, rows.map(row => `<tr>${row.map((value, index) => index === 0 ?
    `<th scope="row">${clean(value)}</th>` : `<td>${clean(value)}</td>`).join('')}</tr>`), scroll);
}

function input(id, label, markup, short = label) {
  return `<label class="accounting-field" for="${id}"><span aria-hidden="true">${clean(short)}</span>${markup}
    <small id="${id}-feedback" class="accounting-feedback" hidden></small></label>`;
}

function control(field, row) {
  const id = `answer-${field.id}`;
  const short = field.label + (field.unit || field.kind === 'money' ? ` (${field.unit || '€'})` : '');
  const label = row ? `${row} · ${short}` : short;
  const common = `id="${id}" name="${id}" aria-label="${clean(label)}" aria-describedby="${id}-feedback"`;
  const markup = field.kind === 'choice'
    ? `<select ${common}><option value="">Choisir</option>${field.options.map(item => option(item.label, item.value)).join('')}</select>`
    : `<input ${common} type="text" inputmode="${{ integer: 'numeric', money: 'decimal', ratio: 'text' }[field.kind]}" maxlength="24" autocomplete="off">`;
  return input(id, label, markup, short);
}

export function groupMarkup(group) {
  if (!group.rows) return `<fieldset class="accounting-panel"><legend>${clean(group.title)}</legend><div class="accounting-fields">${group.fields.map(field =>
    control(field)).join('')}</div></fieldset>`;
  const layout = group.layout === 'balance' ? ' accounting-balance-panel' : '';
  const scroll = group.layout === 'statement' && group.headers.length > 3;
  return `<section class="accounting-panel ${scroll ? 'accounting-wide-panel' : 'accounting-grid-panel'}${layout}">${table(group.title, group.headers, group.rows.map(({ label, description, cells }) => {
    const name = description ? `${label} · ${description}` : label;
    return `<tr role="row"><th scope="row" role="rowheader">${clean(label)}</th>${description !== undefined ? `<td role="cell">${clean(description)}</td>` : ''}
      ${cells.map(field => `<td role="cell">${typeof field === 'string' ? clean(field) : control(field, name)}</td>`).join('')}</tr>`;
  }), scroll)}</section>`;
}

const journalColumns = [['account', 'Compte'], ['label', 'Libellé'], ['debit', 'Débit (€)'], ['credit', 'Crédit (€)']];
function journalInput(index, key, label, row, kind = 'text', plan = accounts) {
  const id = `journal-${index}-${row ?? 'entry'}-${key}`;
  const name = row === undefined ? label : `Ligne ${row + 1} · ${label}`;
  const common = `id="${id}" name="${id}" aria-label="${clean(name)}" aria-describedby="${id}-feedback"`;
  const markup = key === 'account'
    ? `<select ${common}><option value="">Choisir</option>${Object.entries(plan).map(([code, title]) => option(`${code} · ${title}`, code)).join('')}</select>`
    : `<input ${common} type="${kind}" ${['debit', 'credit'].includes(key) ? 'inputmode="decimal"' : ''} maxlength="${key === 'label' ? 80 : 24}" autocomplete="off">`;
  return input(id, name, markup, label);
}

function journalRow(index, row, plan) {
  return `<tr role="row" data-line="${row}"><th scope="row" role="rowheader">${row + 1}</th>${journalColumns.map(([key, label]) => `<td role="cell">${journalInput(index, key, label, row, 'text', plan)}</td>`).join('')}
    <td role="cell"><button class="btn btn-surface" type="button" data-remove aria-label="Retirer la ligne ${row + 1}">Retirer</button>
    <p data-row-message hidden></p></td></tr>`;
}

export function journalMarkup(entry, index, level, plan, saved) {
  const initialRows = saved?.rows.length ?? (level === 0 ? entry.lines.length : 2);
  return `<fieldset class="accounting-panel accounting-grid-panel" data-journal="${index}" data-next="${initialRows}">
    <legend>${clean(entry.title)}</legend>
    <div class="accounting-fields">${journalInput(index, 'date', 'Date', undefined, 'date')}${journalInput(index, 'reference', 'Référence de facture ou d’avis')}</div>
    ${table('Lignes du journal', ['Ligne', ...journalColumns.map(([, label]) => label), 'Action'],
      Array.from({ length: initialRows }, (_, row) => journalRow(index, row, plan)))}
    <button type="button" class="btn btn-surface" data-add ${initialRows >= 8 ? 'disabled' : ''}>Ajouter une ligne</button>
    <p data-entry-message hidden></p></fieldset>`;
}

export function correction(exercise) {
  const fields = exercise.groups.map(group => {
    const rows = group.fields ? group.fields.map(field => [field.label, expectedText(field), field.why]) :
      group.rows.flatMap(row => row.cells.filter(field => typeof field !== 'string')
        .map(field => [row.label === field.label ? row.label : `${row.label} · ${field.label}`, expectedText(field), field.why]));
    return readOnlyTable(group.title, ['Réponse', 'Solution', 'Méthode'], rows);
  });
  const entries = (exercise.journals ?? []).map(entry => `<p>${clean(entry.reference)} · ${clean(entry.date.split('-').reverse().join('/'))}. ${clean(entry.why)}</p>
    ${readOnlyTable(entry.title, ['Compte', 'Libellé', 'Débit', 'Crédit'], journalSolution(entry))}`);
  const rubric = exercise.rubric ? `<h4>Grille d’autoévaluation</h4><ul>${exercise.rubric.map(item => `<li>${clean(item)}</li>`).join('')}</ul>` : '';
  return `<h3>Correction détaillée</h3>${fields.join('')}${entries.join('')}${rubric}`;
}

export function setFeedback(form, id, status, message = '') {
  const field = form.elements.namedItem(id);
  const note = form.querySelector(`#${id}-feedback`);
  note.hidden = false;
  note.textContent = statusText[status] + (message ? `. ${message}` : '');
  field.setAttribute('aria-invalid', ['wrong', 'invalid'].includes(status) ? 'true' : 'false');
}

export function journalAnswer(form, index, answer) {
  const root = form.querySelector(`[data-journal="${index}"]`);
  const prefix = `journal-${index}-`;
  const control = key => form.elements.namedItem(prefix + key);
  const value = key => control(key).value;
  const rows = [...root.querySelectorAll('[data-line]')];
  if (answer) {
    control('entry-date').value = answer.date;
    control('entry-reference').value = answer.reference;
    rows.forEach((row, i) => journalColumns.forEach(([key]) => {
      control(`${row.dataset.line}-${key}`).value = answer.rows[i][key];
    }));
    return;
  }
  return {
    date: value('entry-date'), reference: value('entry-reference'),
    rows: rows.map(row => Object.fromEntries(journalColumns.map(([key]) => [key, value(`${row.dataset.line}-${key}`)]))),
  };
}

export function showJournalFeedback(form, index, result) {
  const root = form.querySelector(`[data-journal="${index}"]`);
  const prefix = `journal-${index}-`;
  const rows = [...root.querySelectorAll('[data-line]')];
  setFeedback(form, prefix + 'entry-date', result.date, result.date === 'wrong' ? 'Relis la date de la pièce.' : '');
  setFeedback(form, prefix + 'entry-reference', result.reference, result.reference === 'wrong' ? 'Relis la référence de la pièce.' : '');
  result.rows.forEach((record, i) => {
    const row = rows[i];
    const message = row.querySelector('[data-row-message]');
    message.textContent = record.message ?? '';
    message.hidden = !record.message;
    for (const [key] of journalColumns) {
      const id = `${prefix}${row.dataset.line}-${key}`;
      if (!record.ignored) setFeedback(form, id, record.cells[key]);
      else {
        form.elements.namedItem(id).removeAttribute('aria-invalid');
        row.querySelector(`#${id}-feedback`).hidden = true;
      }
    }
  });
  const notice = root.querySelector('[data-entry-message]');
  notice.textContent = result.notices.join(' ');
  notice.hidden = !result.notices.length;
}

export function changeJournalRows(button, plan) {
  const journal = button.closest('[data-journal]');
  if (!journal) return false;
  const body = journal.querySelector('tbody');
  const add = journal.querySelector('[data-add]');
  if (Object.hasOwn(button.dataset, 'add')) {
    const row = Number(journal.dataset.next);
    body.insertAdjacentHTML('beforeend', journalRow(Number(journal.dataset.journal), row, plan));
    journal.dataset.next = String(row + 1);
    body.lastElementChild.querySelector('select').focus();
    add.disabled = body.rows.length >= 8;
  } else if (Object.hasOwn(button.dataset, 'remove')) {
    const row = button.closest('tr');
    if ([...row.querySelectorAll('input, select')].some(field => field.value) &&
        !window.confirm('Retirer cette ligne et ses réponses ?')) return false;
    row.remove();
    add.disabled = false;
    add.focus();
  } else return false;
  [...body.rows].forEach((row, index) => {
    row.querySelector('th').textContent = String(index + 1);
    row.querySelector('[data-remove]').setAttribute('aria-label', `Retirer la ligne ${index + 1}`);
    journalColumns.forEach(([, label], col) => row.cells[col + 1].querySelector('input,select')
      .setAttribute('aria-label', `Ligne ${index + 1} · ${label}`));
  });
  return true;
}

export function initAccounting(root) {
  const params = new URLSearchParams(location.search);
  const selected = families.find(item => item.id === params.get('famille')) ?? families[0];
  const requestedCourse = params.get('cours');
  const course = historicalLessons.find(lesson => lesson.unit === 'uc4' && lesson.id === requestedCourse && lesson.practice.includes(selected.id))?.id;
  root.innerHTML = `<section class="page-top wrap learning-intro">${renderBreadcrumbs('accounting')}<div class="learning-cover">
    <div class="learning-cover-copy"><h1>Entraînement comptable</h1><p>Travaille une compétence ou suis un exercice comptable entier dans une exploitation fictive.</p></div></div></section>
    <div class="wrap accounting-layout">
      <nav class="accounting-actions accounting-modes" aria-label="Modes d’entraînement">
        <button class="btn btn-surface btn-surface--accent" type="button" data-mode="targeted" aria-pressed="true" aria-controls="accounting-targeted">Exercices ciblés</button>
        <button class="btn btn-surface" type="button" data-mode="annual" aria-pressed="false" aria-controls="accounting-annual">Cas pratique complet</button>
      </nav>
      <div id="accounting-targeted" class="accounting-pane">
      <form class="accounting-panel accounting-config" id="accounting-config" aria-labelledby="accounting-config-title">
        <h2 id="accounting-config-title">Choisir un exercice</h2>
        <div class="accounting-fields">
          <label>Chapitre<select name="chapter">${chapters.map(option).join('')}</select></label>
          <label>Type d’exercice<select name="family"></select></label>
          <label>Difficulté<select name="level">${levels.map(option).join('')}</select></label>
        </div>
        <p id="accounting-skill"></p><button class="btn btn-surface btn-surface--accent" type="submit">Générer un exercice</button>
      </form>
      <section id="accounting-exercise" aria-label="Exercice généré"></section>
      <p class="accounting-storage">Tes réponses restent dans cette page. Une fermeture ou un rechargement les efface. Les scores et l’historique des cours et du Drill suivent leurs parcours habituels.</p>
      </div>
      <div id="accounting-annual" class="accounting-pane" hidden></div>
    </div>`;
  const targeted = root.querySelector('#accounting-targeted');
  const annual = root.querySelector('#accounting-annual');
  let annualLoading;
  function showMode(mode) {
    targeted.hidden = mode === 'annual';
    annual.hidden = mode !== 'annual';
    for (const button of root.querySelectorAll('[data-mode]')) {
      const active = button.dataset.mode === mode;
      button.setAttribute('aria-pressed', String(active));
      button.classList.toggle('btn-surface--accent', active);
    }
    if (mode === 'annual' && !annualLoading) {
      annual.innerHTML = '<p role="status">Chargement du cas pratique…</p>';
      annualLoading = import('./accounting-case-ui.js').then(module => module.initAnnualTraining(annual)).catch(() => {
        annual.textContent = 'Le cas pratique est indisponible. Réessaie d’ouvrir ce mode.';
        annualLoading = null;
      });
    }
  }
  root.querySelector('.accounting-modes').addEventListener('click', event => {
    const button = event.target.closest('[data-mode]');
    if (button) showMode(button.dataset.mode);
  });
  if (params.get('mode') === 'cas') showMode('annual');
  const config = root.querySelector('#accounting-config');
  const container = root.querySelector('#accounting-exercise');
  const [chapter, family, difficulty] = ['chapter', 'family', 'level'].map(name => config.elements.namedItem(name));
  let exercise;
  let dirty = false;
  const showSkill = () => {
    root.querySelector('#accounting-skill').textContent = families.find(item => item.id === family.value).description;
  };
  const showFamilies = selectedId => {
    family.innerHTML = families.filter(item => item.chapter === Number(chapter.value)).map(item => option(item.title, item.id)).join('');
    if (selectedId) family.value = selectedId;
    showSkill();
  };
  chapter.value = String(selected.chapter);
  showFamilies(selected.id);
  chapter.addEventListener('change', () => showFamilies());
  family.addEventListener('change', showSkill);
  const canReplace = () => !dirty || window.confirm('Effacer les réponses saisies dans cet exercice ?');
  const nextSeed = () => {
    const seed = crypto.getRandomValues(new Uint32Array(1))[0];
    return seed === exercise?.seed ? (seed + 1) >>> 0 : seed;
  };

  function render(focus = true) {
    const { family, tables = [], groups, journals = [], level, seed, version } = exercise;
    const returnCourse = family.id === selected.id && course ? course : family.lesson;
    dirty = false;
    container.innerHTML = `<div class="accounting-work">
      <div class="accounting-work-heading"><h2 id="accounting-title" tabindex="-1">${clean(family.title)}</h2>
      <p>${clean(levels[level])} · Variante ${seed} · Générateur v${version}</p></div>
      <p>${clean(exercise.context)}</p>${tables.map(item => readOnlyTable(item.caption, item.headers, item.rows, version >= 3 && item.headers.length > 4)).join('')}
      <form id="accounting-answers" novalidate aria-label="Réponses">
        ${groups.map(groupMarkup).join('')}${journals.map((entry, index) => journalMarkup(entry, index, level)).join('')}
        ${exercise.reflection ? `<label class="accounting-reflection">${clean(exercise.reflection)}
          <textarea rows="5" maxlength="1200"></textarea></label>` : ''}
        <div class="accounting-actions">
          <button class="btn btn-surface btn-surface--accent" type="submit">Vérifier mes réponses</button>
          <button class="btn btn-surface" type="button" data-command="hint" aria-expanded="false" aria-controls="accounting-hint">Afficher un indice</button>
          <button class="btn btn-surface" type="button" data-command="correction" aria-expanded="false" aria-controls="accounting-correction">Voir la correction</button>
        </div>
        <p id="accounting-status" role="status" tabindex="-1"></p>
        <p id="accounting-hint" hidden>${clean(exercise.hint)}</p>
        <section id="accounting-correction" class="accounting-correction" hidden></section>
      </form>
      <div class="accounting-actions accounting-next">
        <button class="btn btn-surface" type="button" data-command="restart">Recommencer cet exercice</button>
        <button class="btn btn-surface" type="button" data-command="new">Nouvel exercice</button>
        <a class="text-link" href="${courseLink(returnCourse, { fromHistorical: true })}">Revenir au cours</a>
      </div></div>`;
    if (focus) container.querySelector('#accounting-title').focus();
  }

  function generate(id, level, focus = true) {
    const seed = nextSeed();
    const previousData = exercise?.family.id === id && exercise.level === level ? JSON.stringify(exercise.data) : null;
    let candidate;
    for (let attempt = 0; attempt < 5; attempt++) {
      candidate = generateExercise(id, (seed + attempt) >>> 0, level);
      if (JSON.stringify(candidate.data) !== previousData && candidate.seed !== exercise?.seed) break;
      candidate = null;
    }
    if (!candidate) {
      container.querySelector('#accounting-status').textContent = 'La variante actuelle a été conservée. Relance la génération pour obtenir un autre exercice.';
      return;
    }
    exercise = candidate;
    render(focus);
  }
  config.addEventListener('submit', event => {
    event.preventDefault();
    if (canReplace()) generate(family.value, Number(difficulty.value));
  });
  container.addEventListener('input', () => { dirty = true; });
  container.addEventListener('submit', event => {
    event.preventDefault();
    const form = event.target;
    const answers = Object.fromEntries(exerciseFields(exercise).map(field => [field.id, form.elements.namedItem(`answer-${field.id}`).value]));
    const result = evaluateFields(exercise, answers);
    result.forEach(({ id, status, message }) => setFeedback(form, `answer-${id}`, status, message));
    const entries = (exercise.journals ?? []).map((entry, index) => {
      const result = evaluateJournal(entry, journalAnswer(form, index));
      showJournalFeedback(form, index, result);
      return result;
    });
    const defects = result.filter(item => item.status !== 'correct' && item.status !== 'propagated').length + entries.filter(item => !item.correct).length;
    const propagated = result.filter(item => item.status === 'propagated').length;
    const score = form.querySelector('#accounting-status');
    score.textContent = defects || propagated
      ? `${defects} réponse(s) ou écriture(s) à vérifier.${propagated ? ` ${propagated} écart(s) propagé(s) à partir d’autres cellules.` : ''} Les indications figurent sous les champs.`
      : exercise.reflection ? 'Les calculs sont corrects.' : 'Toutes les réponses sont correctes.';
    if (exercise.reflection) score.textContent += ' Relis ta justification avec la grille d’autoévaluation de la correction.';
    score.focus();
  });
  container.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    const command = button.dataset.command;
    if (command === 'restart' && canReplace()) render();
    if (command === 'new' && canReplace()) generate(exercise.family.id, exercise.level);
    if (command === 'hint' || command === 'correction') {
      const target = container.querySelector(`#accounting-${command}`);
      if (command === 'correction' && !target.hasChildNodes()) target.innerHTML = correction(exercise);
      target.hidden = !target.hidden;
      button.setAttribute('aria-expanded', String(!target.hidden));
      button.textContent = command === 'hint'
        ? target.hidden ? 'Afficher un indice' : 'Masquer l’indice'
        : target.hidden ? 'Voir la correction' : 'Masquer la correction';
    }
    if (changeJournalRows(button)) dirty = true;
  });
  if (params.has('famille')) generate(selected.id, 0, false);
}
