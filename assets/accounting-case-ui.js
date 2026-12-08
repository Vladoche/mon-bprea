import { courseLink } from './content.js';
import { getAuthService } from './auth-service.js';
import { getSupabaseClient } from './supabase-client.js';
import { subscribePrivacy } from './privacy-events.js';
import { annualPlan, annualStageReference, caseStage, stepsForCase, checkCaseStage } from './accounting-case-evaluation.js';
import { annualVersion, currentAnnualVersion } from './accounting-catalog.js';
import { accountingScope, createDraftStore, draftArchive, draftLimit, extendDraft, newDraft, readDraftArchive } from './accounting-draft-store.js';
import { levels } from './accounting-exercises.js';
import { exerciseFields } from './accounting-evaluation.js';
import { buildPeriod } from './accounting-period.js';
import { balanceTable } from './accounting-practice.js';
import { money } from './accounting-model.js';
import { accountingStatements } from './accounting-synthesis.js';
import { dateText, farmTypes, generateAnnualCase } from './accounting-scenarios.js';
import { changeJournalRows, clean, correction, groupMarkup, journalAnswer, journalMarkup, option, readOnlyTable, setFeedback, showJournalFeedback } from './accounting-ui.js';

const time = new Intl.DateTimeFormat('fr-FR', { dateStyle: 'short', timeStyle: 'short' });
const displayTable = table => readOnlyTable(table.caption, table.headers, table.rows, table.headers.length > 3);
const noAuth = 'Identité locale indisponible. Reconnecte-toi pour ouvrir les brouillons de ton compte.';

function assertSnapshot(draft) {
  const { scenario, solution, version, extension, seed, type, level } = draft.annual;
  // Verify the stored reference against the versioned model. The correction shown on
  // resume remains the original snapshot, and a mismatch never rewrites the draft.
  if (JSON.stringify(buildPeriod(scenario)) !== JSON.stringify(solution) ||
      version === currentAnnualVersion && !extension &&
      JSON.stringify(generateAnnualCase(seed, level, type, version).scenario) !== JSON.stringify(scenario)) {
    throw new Error('Le corrigé de ce fichier est incompatible ou incomplet. Le brouillon a été conservé.');
  }
}

function download(draft, scope) {
  const blob = new Blob([JSON.stringify(draftArchive(draft, scope))], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `mon-bprea-cas-${draft.annual.seed}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function progressText(result) {
  if (result.blocked) return result.blocked;
  const parts = [];
  if (result.errors) parts.push(`${result.errors} réponse(s) ou écriture(s) à vérifier.`);
  if (result.propagated) parts.push(`${result.propagated} écart(s) propagé(s). En suivant tes données, le raisonnement est cohérent.`);
  if (result.missingAdjustments.length) parts.push(`Pièce(s) du corrigé sans mouvement avec tes données : ${result.missingAdjustments.join(', ')}.`);
  parts.push(...result.warnings);
  if (!parts.length) parts.push(result.reflection ? 'Les calculs de cette étape sont corrects.' : 'Toutes les réponses de cette étape sont correctes.');
  if (result.reflection) parts.push('Relis ta justification avec la grille d’autoévaluation du corrigé.');
  return parts.join(' ');
}

function clearFeedback(form) {
  for (const field of form.querySelectorAll('[aria-invalid]')) field.removeAttribute('aria-invalid');
  for (const note of form.querySelectorAll('.accounting-feedback, [data-row-message], [data-entry-message]')) note.hidden = true;
  form.querySelector('[data-case-result]').textContent = '';
}

export async function initAnnualTraining(root) {
  root.innerHTML = `<section class="accounting-panel accounting-config" aria-labelledby="annual-config-title">
    <h2 id="annual-config-title">Générer un cas pratique</h2>
    <form data-case-config>
      <div class="accounting-fields">
        <label>Type d’exploitation<select name="farm">${farmTypes.map(farm => option(farm.type, farm.id)).join('')}</select></label>
        <label>Difficulté du cas<select name="level">${levels.map(option).join('')}</select></label>
        <label>Numéro de variante (facultatif)<input name="seed" inputmode="numeric" pattern="[0-9]{1,10}" maxlength="10" autocomplete="off"></label>
      </div>
      <button class="btn btn-surface btn-surface--accent" type="submit" disabled>Générer le cas</button>
    </form>
  </section>
  <section class="accounting-panel" aria-labelledby="draft-list-title">
    <h2 id="draft-list-title" tabindex="-1">Mes cas pratiques en cours</h2>
    <p data-case-space></p>
    <p data-library-status role="status">Vérification de l’espace local…</p>
    <ul class="accounting-draft-list" data-drafts></ul>
    <div class="accounting-actions">
      <button class="btn btn-surface" type="button" data-library="refresh" disabled>Relire les brouillons</button>
      <label class="accounting-import" hidden>Ouvrir une copie JSON<input type="file" accept=".json,application/json" data-case-import></label>
      <button class="btn btn-surface" type="button" data-library="clear" hidden>Effacer les brouillons de cet espace</button>
    </div>
  </section>
  <section aria-label="Cas pratique généré" data-annual-work></section>`;
  const config = root.querySelector('[data-case-config]');
  const library = root.querySelector('[data-drafts]');
  const libraryStatus = root.querySelector('[data-library-status]');
  const work = root.querySelector('[data-annual-work]');
  const upload = root.querySelector('[data-case-import]');
  const clear = root.querySelector('[data-library="clear"]');
  const refresh = root.querySelector('[data-library="refresh"]');
  const newButton = config.querySelector('button');
  const origin = { origin: location.origin, path: new URL('.', location.href).pathname };
  const channel = globalThis.BroadcastChannel ? new BroadcastChannel('mon-bprea-accounting-drafts-v1') : null;
  let space;
  let editor;
  let renderedStage;
  let suspended = false;
  let state;
  let readGeneration = 0;
  const [auth, configuration] = await Promise.all([
    getAuthService(), getSupabaseClient().catch(() => ({ client: null, configurationError: 'network' })),
  ]);
  const editIsActive = item => editor === item && item?.space === space && !suspended;
  const libraryMessage = message => { libraryStatus.textContent = message; };
  const countMessage = count => count ? `${count} cas conservé(s) sur ${draftLimit} possibles.` : `Aucun cas enregistré. Tu peux conserver jusqu’à ${draftLimit} cas.`;

  function showLibrary() {
    const records = Object.values(space?.records ?? {}).sort((left, right) => right.modifiedAt.localeCompare(left.modifiedAt));
    clear.hidden = records.length === 0;
    clear.disabled = Boolean(editor);
    library.innerHTML = records.map((draft, index) => {
      const { annual } = draft;
      const status = draft.status === 'abandoned' ? 'Mis de côté' : draft.status === 'finished' ? 'Synthèse consultée' : stepsForCase(annual)[draft.step].title;
      const extension = annual.version === annualVersion && draft.reached === 6
        ? `<button class="btn btn-surface" type="button" data-extend="${draft.id}">Prolonger une copie jusqu’au diagnostic</button>` : '';
      return `<li><div><strong>${clean(annual.scenario.farm.name)} · Variante ${annual.seed}</strong>
        <span>${clean(status)} · ${clean(levels[annual.level])} · Générateur v${annual.version} · ${clean(time.format(new Date(draft.modifiedAt)))}</span></div>
        <div class="accounting-draft-actions"><button class="btn btn-surface" type="button" data-open="${draft.id}"
          aria-label="Reprendre mon exercice · ${clean(annual.scenario.farm.name)} · variante ${annual.seed} · brouillon ${index + 1}">Reprendre mon exercice</button>
          ${extension}<button class="btn btn-surface" type="button" data-delete="${draft.id}"
          aria-label="Supprimer le brouillon de la variante ${annual.seed}">Supprimer le brouillon</button></div></li>`;
    }).join('');
  }

  async function readLibrary(message) {
    const intended = space;
    if (!intended || suspended) return;
    const job = ++readGeneration;
    try {
      const { drafts } = await intended.store.read();
      if (space !== intended || job !== readGeneration) return;
      intended.records = drafts;
      showLibrary();
      if (editor?.storedRevision && drafts[editor.draft.id]?.revision !== editor.storedRevision && !editor.pending) {
        editor.error = 'Une autre fenêtre a modifié ou retiré le brouillon. Fais une copie de ta saisie avant de rouvrir le cas.';
        editor.conflict = true;
        paintSave(editor);
      }
      const count = Object.keys(drafts).length;
      libraryMessage(message || countMessage(count));
    } catch (issue) {
      if (space === intended && job === readGeneration) libraryMessage(issue.message);
    }
  }

  function paintSave(item) {
    if (!editIsActive(item)) return;
    const out = work.querySelector('[data-case-save]');
    if (!out) return;
    out.textContent = item.error ? item.error : item.pending ? 'Enregistrement en cours…' :
      item.storedRevision ? 'Brouillon enregistré sur cet appareil.' : 'Brouillon en mémoire.';
    work.querySelector('[data-case="retry"]').hidden = !item.error || item.conflict;
  }

  function save(item = editor) {
    if (!editIsActive(item) || item.conflict) return;
    const snapshot = { ...item.draft, fields: { ...item.draft.fields }, journals: { ...item.draft.journals }, checked: { ...item.draft.checked } };
    item.pending++;
    item.error = '';
    paintSave(item);
    item.queue = item.queue.then(async () => {
      if (item.conflict) return;
      const revisionBeforeSave = item.storedRevision;
      const saved = await item.space.store.save(snapshot, revisionBeforeSave);
      item.storedRevision = saved.revision;
      item.error = '';
      Object.assign(item.draft, saved);
      item.space.records[item.draft.id] = { ...snapshot, ...saved };
      if (editIsActive(item) && revisionBeforeSave === null) libraryMessage(countMessage(Object.keys(item.space.records).length));
    }).catch(issue => {
      item.error = issue.message;
      item.conflict = ['conflict', 'local_erased'].includes(issue.code);
    }).finally(() => {
      item.pending--;
      if (editIsActive(item) && !item.pending) {
        showLibrary();
        paintSave(item);
      }
    });
  }

  function activate(draft, storedRevision = null) {
    editor = { draft: structuredClone(draft), storedRevision, space, pending: 0, queue: Promise.resolve(), error: '', conflict: false };
    if (editor.draft.status === 'abandoned') editor.draft.status = 'active';
    renderStage();
    showLibrary();
    if (storedRevision === null || draft.status === 'abandoned') save(editor);
  }

  function renderFeedback(result, focus) {
    const form = work.querySelector('[data-case-answers]');
    if (!form) return;
    const status = form.querySelector('[data-case-result]');
    for (const row of result.fields ?? []) setFeedback(form, `answer-${row.id}`, row.status, row.message);
    result.journals?.forEach((value, index) => showJournalFeedback(form, index, value));
    status.textContent = progressText(result);
    if (focus) status.focus();
  }

  function renderStage() {
    const { draft } = editor;
    const { annual } = draft;
    const { period } = annual.solution;
    const caseSteps = stepsForCase(annual);
    const stage = caseStage(annual, draft, draft.step);
    const plan = annualPlan(annual.solution);
    renderedStage = stage;
    const previous = draft.step ? '<button class="btn btn-surface" type="button" data-case="previous">Étape précédente</button>' : '';
    const next = draft.step < caseSteps.length - 1
      ? '<button class="btn btn-surface btn-surface--accent" type="button" data-case="next">Étape suivante</button>'
      : '<button class="btn btn-surface btn-surface--accent" type="button" data-case="finish">Voir la synthèse du cas</button>';
    work.innerHTML = `<div class="accounting-work">
      <div class="accounting-work-heading"><h2>${clean(annual.scenario.farm.name)}</h2>
        <p>${clean(levels[annual.level])} · Variante ${annual.seed} · Générateur annuel v${annual.version}</p></div>
      <p>${clean(annual.scenario.farm.type)} · Du ${dateText(period.start)} au ${dateText(period.end)}</p>
      <ol class="accounting-steps" aria-label="Étapes du cas">${caseSteps.map((step, index) =>
        `<li><button type="button" data-step="${index}" ${index === draft.step ? 'aria-current="step"' : ''}
          ${index > draft.reached ? 'disabled' : ''}>${index + 1}. ${clean(step.title)}</button></li>`).join('')}</ol>
      <details class="accounting-reference"><summary>Données de référence et plan de comptes</summary>
        <ul>${annual.solution.hypotheses.map(hypothesis => `<li>${clean(hypothesis)}</li>`).join('')}</ul>
        ${displayTable({ caption: 'Plan du cas', headers: ['Compte', 'Libellé'], rows: Object.entries(plan).sort(([a], [b]) => a.localeCompare(b)) })}
      </details>
      <div class="accounting-basis">
        <label for="annual-basis">Données utilisées pour la suite</label>
        <select id="annual-basis" data-case-basis>
          <option value="own" ${draft.basis === 'own' ? 'selected' : ''}>Continuer avec mes données</option>
          <option value="corrected" ${draft.basis === 'corrected' ? 'selected' : ''}>Reprendre avec les données corrigées</option>
        </select>
        <p>${draft.basis === 'own' ? 'Les écarts expliqués par tes choix précédents sont signalés lors de la vérification.' : 'Les données fournies viennent du corrigé. Les réponses déjà saisies restent disponibles.'}</p>
      </div>
      <h3 id="annual-step-heading" tabindex="-1">${clean(stage.title)}</h3>
      ${stage.blocked ? `<p class="accounting-message" role="status">${clean(stage.blocked)} Reviens à la saisie concernée ou choisis les données corrigées.</p>` : `
        ${stage.warning ? `<p class="accounting-message">${clean(stage.warning)}</p>` : ''}
        ${stage.context ? `<p>${clean(stage.context)}</p>` : ''}
        ${stage.tables.map(displayTable).join('')}
        <form data-case-answers novalidate aria-labelledby="annual-step-heading">
          ${stage.groups.map(groupMarkup).join('')}
          ${stage.journals.map((entry, index) => journalMarkup(entry, index, annual.level, plan, draft.journals[entry.id])).join('')}
          ${stage.reflection ? `<label class="accounting-reflection">${clean(stage.reflection)}
            <textarea name="answer-diagnostic-argument" rows="5" maxlength="1200">${clean(draft.fields['diagnostic-argument'] ?? '')}</textarea></label>` : ''}
          ${stage.id === 'adjustments' && !stage.journals.length ? '<p>Aucune écriture d’ajustement avec ces données.</p>' : ''}
          <div class="accounting-actions">
            <button type="submit" class="btn btn-surface btn-surface--accent">Vérifier cette étape</button>
          </div>
          <p data-case-result class="accounting-message" role="status" tabindex="-1"></p>
        </form>`}
      <details class="accounting-reference"><summary>Afficher un indice</summary><p>${clean(stage.hint)}</p></details>
      <details class="accounting-reference" data-stage-correction><summary>Voir le corrigé de cette étape</summary><div></div></details>
      <div class="accounting-actions accounting-next">${previous}${next}</div>
      <div data-case-summary></div>
      <div class="accounting-actions accounting-next">
        <button class="btn btn-surface" type="button" data-case="leave">Quitter et reprendre plus tard</button>
        <button class="btn btn-surface" type="button" data-case="abandon">Abandonner ce cas</button>
        <button class="btn btn-surface" type="button" data-case="download">Télécharger une copie du brouillon</button>
        <button class="btn btn-surface" type="button" data-case="retry" hidden>Réessayer l’enregistrement</button>
      </div>
      <p class="accounting-message" data-case-save role="status"></p>
    </div>`;
    const form = work.querySelector('[data-case-answers]');
    if (form) {
      for (const field of exerciseFields(stage)) form.elements.namedItem(`answer-${field.id}`).value = draft.fields[field.id] ?? '';
      stage.journals.forEach((entry, index) => {
        if (draft.journals[entry.id]) journalAnswer(form, index, draft.journals[entry.id]);
      });
      if (draft.checked[stage.id]) renderFeedback(checkCaseStage(stage, draft, annual), false);
    }
    const correctionDetails = work.querySelector('[data-stage-correction]');
    correctionDetails.addEventListener('toggle', () => {
      if (correctionDetails.open && !correctionDetails.lastElementChild.hasChildNodes()) {
        correctionDetails.lastElementChild.innerHTML = correction(annualStageReference(annual, stage.index));
      }
    });
    paintSave(editor);
    work.querySelector('#annual-step-heading').focus();
    if (draft.status === 'finished' && draft.step === caseSteps.length - 1) showSummary(false);
  }

  function showSummary(focus = true) {
    const { draft } = editor;
    const caseSteps = stepsForCase(draft.annual);
    const counters = caseSteps.map((step, index) => {
      if (!draft.checked[step.id]) return `<li><strong>${clean(step.skills)}</strong> · Étape à vérifier.</li>`;
      const stage = caseStage(draft.annual, draft, index);
      const result = checkCaseStage(stage, draft, draft.annual);
      return `<li><strong>${clean(step.skills)}</strong> · ${clean(progressText(result))}</li>`;
    });
    const summary = work.querySelector('[data-case-summary]');
    const synthesis = draft.annual.version === currentAnnualVersion ? accountingStatements(draft.annual.solution.balance) : null;
    const totals = synthesis ? [['Résultat de l’exercice', synthesis.income.result], ['Bilan net', synthesis.balance.active], ['EBE', synthesis.sig.ebe],
      ['Fonds de roulement', synthesis.finance.workingCapital], ['BFR', synthesis.finance.need], ['Trésorerie nette', synthesis.finance.cash]] : [];
    const reviewLink = id => courseLink(id, { fromHistorical: true });
    const courseLinks = synthesis ? `<p>À revoir selon tes réponses. <a href="${reviewLink('uc4-balance-resultat')}">Compte de résultat</a> · <a href="${reviewLink('uc4-tresorerie-nette')}">Trésorerie nette</a> · <a href="${reviewLink('uc4-diagnostic-gestion')}">Diagnostic</a>.</p>` : '';
    summary.innerHTML = `<section class="accounting-summary" aria-labelledby="annual-summary-heading">
      <h3 id="annual-summary-heading" tabindex="-1">Synthèse du cas</h3><ul>${counters.join('')}</ul>
      ${synthesis ? displayTable({ caption: 'Principaux résultats du corrigé', headers: ['Indicateur', 'Montant'],
        rows: totals.map(([label, amount]) => [label, money(amount)]) }) : displayTable(balanceTable(draft.annual.solution.balance))}
      ${courseLinks}
      <details class="accounting-reference" data-full-correction><summary>Ouvrir le corrigé complet</summary><div></div></details>
    </section>`;
    const details = summary.querySelector('[data-full-correction]');
    details.addEventListener('toggle', () => {
      if (details.open && !details.lastElementChild.hasChildNodes()) details.lastElementChild.innerHTML = caseSteps.map((step, index) =>
        `<section><h4>${clean(step.title)}</h4>${correction(annualStageReference(draft.annual, index))}</section>`).join('');
    });
    if (focus) summary.querySelector('h3').focus();
  }

  function navigate(index) {
    editor.draft.step = index;
    editor.draft.reached = Math.max(editor.draft.reached, index);
    renderStage();
    save();
  }

  async function canLeave() {
    if (!editor) return true;
    const item = editor;
    await item.queue;
    if (!editIsActive(item)) return false;
    return !item.error || window.confirm('Les modifications actuelles sont en mémoire seulement. Quitter et perdre les modifications non enregistrées ?');
  }

  function detachEditor() {
    editor = null;
    renderedStage = null;
    work.replaceChildren();
    showLibrary();
  }

  function applyIdentity(next) {
    state = next;
    let key;
    try { key = suspended ? null : accountingScope(next, configuration, origin); } catch { key = null; }
    if (key && space?.key === key) return;
    const old = space;
    const oldEditor = editor;
    ++readGeneration;
    space = key ? { key, records: {},
      store: createDraftStore(key, { onCommit: () => channel?.postMessage({ changed: true }) }) } : null;
    detachEditor();
    if (old) (oldEditor?.queue ?? Promise.resolve()).then(() => old.store.close()).catch(() => {});
    newButton.disabled = !space;
    refresh.disabled = !space;
    upload.parentElement.hidden = !space;
    const visitor = key && JSON.parse(key)[0] === 'visitor';
    root.querySelector('[data-case-space]').textContent = !space ? '' :
      visitor ? 'Espace visiteur de ce navigateur. Sur un appareil partagé, les personnes utilisant le même navigateur en visiteur peuvent voir ces brouillons.' :
        'Brouillons du compte reconnu sur cet appareil.';
    libraryMessage(space ? 'Lecture des brouillons locaux…' : suspended ? 'Effacement local en cours…' : noAuth);
    if (space) void readLibrary();
  }

  auth.subscribe(applyIdentity);
  subscribePrivacy(phase => {
    suspended = phase === 'suspend';
    applyIdentity(state);
  });
  if (channel) channel.onmessage = event => {
    if (event.data?.changed) void readLibrary();
  };
  window.addEventListener('pageshow', event => { if (event.persisted) void readLibrary(); });
  window.addEventListener('beforeunload', event => {
    if (!editor || !(editor.error || editor.pending)) return;
    event.preventDefault();
    event.returnValue = '';
  });

  config.addEventListener('submit', async event => {
    event.preventDefault();
    const intended = space;
    if (!intended || !await canLeave() || space !== intended) return;
    const fields = new FormData(config);
    const raw = fields.get('seed');
    const seed = raw ? Number(raw) : crypto.getRandomValues(new Uint32Array(1))[0];
    if (!Number.isInteger(seed) || seed < 0 || seed > 0xffffffff) {
      libraryMessage('Choisis un numéro entier entre 0 et 4 294 967 295.');
      config.elements.namedItem('seed').focus();
      return;
    }
    const existing = Object.values(space.records).find(item => item.annual.version === currentAnnualVersion && !item.annual.extension &&
      item.annual.seed === seed && item.annual.level === Number(fields.get('level')) && item.annual.type === fields.get('farm'));
    try {
      if (existing) {
        assertSnapshot(existing);
        activate(existing, existing.revision);
      } else activate(newDraft(generateAnnualCase(seed, Number(fields.get('level')), fields.get('farm'), currentAnnualVersion)));
    } catch (issue) { libraryMessage(issue.message); }
  });

  root.addEventListener('click', async event => {
    const button = event.target.closest('button');
    if (!button || !space) return;
    const intended = space;
    if (button === refresh) { await readLibrary(); return; }
    if (button === clear) {
      if (!window.confirm('Supprimer définitivement les brouillons de cet espace sur cet appareil ?')) return;
      try {
        const revisions = Object.fromEntries(Object.values(space.records).map(draft => [draft.id, draft.revision]));
        await space.store.clear(revisions);
        if (intended === space) await readLibrary('Brouillons de cet espace supprimés.');
      } catch (issue) { if (intended === space) libraryMessage(issue.message); }
      return;
    }
    const record = space.records[button.dataset.open ?? button.dataset.extend ?? button.dataset.delete];
    if (!record) return;
    if (button.dataset.extend) {
      if (!await canLeave() || space !== intended) return;
      try {
        assertSnapshot(record);
        activate(extendDraft(record));
        libraryMessage('Copie prolongée ouverte. Le brouillon à sept étapes reste disponible.');
      } catch (issue) { libraryMessage(issue.message); }
    } else if (button.dataset.open) {
      if (editor?.draft.id === record.id && !editor.conflict) { work.querySelector('#annual-step-heading').focus(); return; }
      if (!await canLeave() || space !== intended) return;
      try {
        assertSnapshot(record);
        activate(record, record.revision);
      } catch (issue) { libraryMessage(issue.message); }
    } else {
      if (!window.confirm(`Supprimer définitivement le brouillon de la variante ${record.annual.seed} sur cet appareil ?`)) return;
      const item = editor?.draft.id === record.id ? editor : null;
      await item?.queue;
      if (space !== intended) return;
      try {
        await space.store.remove(record.id, item?.storedRevision ?? record.revision);
        if (space !== intended) return;
        if (item && editor === item) detachEditor();
        await readLibrary('Brouillon supprimé sur cet appareil.');
        root.querySelector('#draft-list-title').focus();
      } catch (issue) { if (space === intended) libraryMessage(issue.message); }
    }
  });

  upload.addEventListener('change', async () => {
    const file = upload.files[0];
    upload.value = '';
    const intended = space;
    if (!file || !intended || !await canLeave() || space !== intended) return;
    try {
      if (file.size > 2_000_000) throw new Error('Ce fichier dépasse la taille maximale d’une copie de cas.');
      const archive = JSON.parse(await file.text());
      if (space !== intended) return;
      const draft = readDraftArchive(archive, intended.key);
      assertSnapshot(draft);
      activate({ ...draft, id: crypto.randomUUID(), status: 'active' });
      libraryMessage('Copie ouverte comme nouveau brouillon dans cet espace.');
    } catch (issue) {
      if (space === intended) libraryMessage(issue instanceof SyntaxError ? 'Ce fichier n’est pas une copie JSON lisible.' : issue.message);
    }
  });

  function changed(form, key, index) {
    const { draft } = editor;
    if (index !== undefined) draft.journals[renderedStage.journals[index].id] = journalAnswer(form, index);
    if (key) draft.fields[key] = form.elements.namedItem(`answer-${key}`).value;
    for (const step of stepsForCase(draft.annual).slice(draft.step)) delete draft.checked[step.id];
    if (draft.status === 'finished') {
      draft.status = 'active';
      work.querySelector('[data-case-summary]').replaceChildren();
    }
    clearFeedback(form);
    save();
  }

  work.addEventListener('input', event => {
    if (!editor || !event.target.form?.matches('[data-case-answers]')) return;
    const input = event.target;
    const journal = input.closest('[data-journal]');
    if (journal) changed(input.form, null, Number(journal.dataset.journal));
    else if (input.name.startsWith('answer-')) changed(input.form, input.name.slice(7));
  });
  work.addEventListener('change', event => {
    if (!editor || !event.target.matches('[data-case-basis]')) return;
    editor.draft.basis = event.target.value;
    renderStage();
    work.querySelector('[data-case-basis]').focus();
    save();
  });
  work.addEventListener('submit', event => {
    event.preventDefault();
    if (!editor) return;
    const { draft } = editor;
    draft.checked[renderedStage.id] = true;
    renderFeedback(checkCaseStage(renderedStage, draft, draft.annual), true);
    save();
  });
  work.addEventListener('click', async event => {
    const button = event.target.closest('button');
    if (!button || !editor) return;
    const item = editor;
    const { draft } = item;
    if (button.dataset.step !== undefined) { navigate(Number(button.dataset.step)); return; }
    if (changeJournalRows(button, annualPlan(draft.annual.solution))) {
      const fieldset = button.closest('[data-journal]') ?? document.activeElement?.closest('[data-journal]');
      if (fieldset) changed(work.querySelector('[data-case-answers]'), null, Number(fieldset.dataset.journal));
      return;
    }
    switch (button.dataset.case) {
      case 'previous': navigate(draft.step - 1); break;
      case 'next': navigate(draft.step + 1); break;
      case 'finish':
        if (!renderedStage.blocked) {
          draft.checked[renderedStage.id] = true;
          renderFeedback(checkCaseStage(renderedStage, draft, draft.annual), false);
        }
        draft.status = 'finished';
        showSummary();
        save();
        break;
      case 'download':
        try { download(draft, item.space.key); } catch (issue) { libraryMessage(issue.message); }
        break;
      case 'retry': save(item); break;
      case 'abandon':
        if (!window.confirm('Mettre ce cas de côté ? Son brouillon reste disponible jusqu’à sa suppression.')) return;
        draft.status = 'abandoned';
        save(item);
        if (await canLeave()) {
          detachEditor();
          root.querySelector('#draft-list-title').focus();
        }
        break;
      case 'leave':
        if (await canLeave()) {
          detachEditor();
          root.querySelector('#draft-list-title').focus();
        }
        break;
    }
  });
}
