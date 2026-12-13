
import { downloadFarm, escapeFarm as e, farmCsv } from './farm-present.js';

const checklist = [
  ['Obligatoire', [
    ['entreprise', 'Présentation informatisée de l’entreprise (deux pages A3 au maximum). Indique l’identification, les coordonnées, le contexte géographique et climatique, le système et la commercialisation.'],
    ['calendrier', 'Calendrier de production construit dans un tableur.'],
    ['assolement', 'Assolement construit dans un tableur.'],
    ['itineraire', 'Itinéraire d’une production choisie et justifiée auprès du formateur, dans un tableur.'],
    ['diagnostic', 'Diagnostic de terrain dans la compilation technique.'],
    ['plan', 'Plan de masse, liste et caractéristiques du matériel, dont le mode d’utilisation et l’appartenance.'],
    ['avis', 'Trois fiches « avis du professionnel » complétées par le maître de stage ou d’apprentissage et remises avant l’entretien.'],
    ['remise', 'Carnet de bord apporté le jour de l’entretien.'],
  ]],
  ['Recommandé', [
    ['articulation', 'Expliquer comment les ateliers partagent le sol, l’eau, le matériel, le travail ou les débouchés.'],
    ['anomalie', 'Préparer un exemple concret d’écart observé, de signalement et de contrôle après adaptation.'],
    ['dechets', 'Préparer un exemple argumenté de gestion de déchets et la preuve de sa destination.'],
  ]],
  ['Complémentaire', [
    ['sol', 'Joindre une analyse de sol utile si elle est disponible.'],
    ['pieces', 'Choisir les étiquettes, fiches d’intrants et références végétales réellement utiles.'],
    ['abris', 'Ajouter un repère technique sur les bâtiments ou les abris lorsqu’il éclaire le raisonnement.'],
  ]],
  ['À confirmer auprès du formateur', [
    ['modalites', 'Confirmer le créneau, le mode de remise, la version du sujet applicable et les éléments de collecte demandés.'],
    ['production', 'Valider la production retenue pour l’itinéraire et les pièces de l’entreprise que tu peux présenter.'],
  ]],
];

export const templates = [
  ['presentation', 'Présentation de l’entreprise', ['Rubrique', 'Information vérifiée', 'Source ou date'],
    ['Identification et coordonnées', 'Contexte géographique et climatique', 'Système de production', 'Commercialisation', 'Interactions entre ateliers']],
  ['calendrier', 'Calendrier de production', ['Bloc', 'Culture', 'Série', 'Intervention', 'Semaine prévue', 'Semaine réelle', 'Ressource', 'Dépendance'], []],
  ['assolement', 'Assolement', ['Date de référence', 'Bloc', 'Surface brute (m²)', 'Surface cultivée (m²)', 'Plein champ ou abri', 'Culture', 'Famille', 'Précédent', 'Suivant'], []],
  ['itineraire', 'Itinéraire technique', ['Étape', 'Date prévue', 'Date réelle', 'Paramètre et unité', 'Décision justifiée', 'Contrôle'],
    ['Choix variétal', 'Préparation du sol', 'Implantation et densité', 'Opérations culturales', 'Enherbement', 'Bioagresseurs', 'Irrigation', 'Récolte et rendement', 'Commercialisation']],
  ['intervention', 'Observation d’une intervention', ['Contexte et date', 'Consigne', 'Moyens et chronologie', 'Critère de qualité', 'Fait observé', 'Anomalie et signalement', 'Suites'], []],
  ['documents', 'Collecte des documents techniques', ['Pièce', 'Date ou version', 'Périmètre', 'Usage dans le carnet', 'Disponibilité'],
    ['Diagnostic de terrain', 'Plan de masse', 'Liste et caractéristiques du matériel', 'Analyse de sol', 'Intrants et références végétales']],
  ['synthese', 'Synthèse des forces et fragilités', ['Fait et source', 'Mécanisme', 'Effet', 'Priorité', 'Alternative', 'Mesure de suivi'], []],
];

const oral = [
  { title: 'C3.1 · Eau et vente en paniers', minutes: 8,
    situation: 'Le créneau d’eau est réduit la semaine où deux séries sous abri demandent un suivi rapproché. Les paniers ont déjà été annoncés.',
    question: 'Présente le risque et propose une décision compatible avec le calendrier.',
    follow: 'Quelle information ferait changer de priorité entre les séries ?',
    correction: 'Identifie le volume effectivement livrable, le stade des séries et la réserve du sol. Compare les conséquences pour les paniers et une option réversible. Avec un débit inconnu, indique comment le mesurer et qui peut sécuriser le créneau.' },
  { title: 'C3.1 · Rotation, déchets et organisation', minutes: 9,
    situation: 'Deux cultures successives sont prévues sur le même abri. Le film du premier cycle est usé et des plantes présentent des symptômes.',
    question: 'Présente les décisions techniques et les conséquences pour l’assolement, le travail et la gestion du film.',
    follow: 'Quelles données manquent pour attribuer les symptômes à une cause précise ?',
    correction: 'Repars du plan des blocs, des familles et des dates. Décris les symptômes, vérifie leur répartition et le contexte avant d’attribuer une cause. Organise le retrait, le tri et le dépôt du film selon la filière, puis vérifie la fenêtre réelle pour la deuxième série.' },
  { title: 'C3.2 · Intervention et anomalie', minutes: 10,
    situation: 'Au premier contrôle après implantation, le nombre de plants est bon mais plusieurs mottes restent au-dessus de la surface.',
    question: 'Explique ta consigne, tes contrôles et ce que tu fais de l’écart.',
    follow: 'L’origine de l’écart reste incertaine. Dans quelles conditions autorises-tu la poursuite ?',
    correction: 'Décris la consigne de positionnement et l’échantillon observé. Vérifie la préparation du lit, la régularité des mottes et les réglages avec l’encadrant. Délimite les plants concernés, signale l’écart et contrôle une courte reprise autorisée avant de poursuivre.' },
  { title: 'C3.2 · Qualité du chantier et transmission', minutes: 10,
    situation: 'Une collègue reprend le chantier après toi. Après la première ligne, tu as modifié une étape validée par la personne responsable.',
    question: 'Comment prouves-tu la qualité du résultat et transmets-tu le changement de mode opératoire ?',
    follow: 'Distingue ce que tu peux décrire de ce qui relève de l’avis du professionnel.',
    correction: 'Indique la consigne initiale, l’écart constaté, l’autorisation d’ajustement, la partie traitée et la mesure de qualité après correction. Transmets les zones restant à faire et la règle d’arrêt. Le commentaire et la signature de l’avis appartiennent au professionnel.' },
];

const checklistFields = items => checklist.map(([category, entries]) =>
  '<fieldset><legend>' + e(category) + '</legend>' + entries.map(([id, label]) =>
    '<label class="farm-check"><input type="checkbox" name="' + id + '"' + (items[id] === true ? ' checked' : '') + '> ' + e(label) + '</label>').join('') + '</fieldset>').join('');

function templateRows(columns, labels) {
  return (labels.length ? labels : ['', '', '', '']).map(label => columns.map((_, index) => index === 0 ? label : ''));
}

function table(columns, rows) {
  return '<table><thead><tr>' + columns.map(column => '<th scope="col">' + e(column) + '</th>').join('') +
    '</tr></thead><tbody>' + rows.map(row => '<tr>' + row.map(value => '<td>' + (value ? e(value) : '&nbsp;') + '</td>').join('') +
    '</tr>').join('') + '</tbody></table>';
}

export function preparationMarkup() {
  return '<section class="ag-panel farm-prep" id="preparation" aria-labelledby="farm-preparation"><h2 id="farm-preparation" tabindex="-1">Préparer l’évaluation UC3</h2>' +
    '<p>Sujet SPE1b, épreuve 2/3 du CFPPA de Tulle-Naves. Prépare le carnet et les pièces dans tes outils locaux. La réalisation en entreprise, l’avis du professionnel et l’appréciation des formateurs font partie de l’évaluation.</p>' +
    '<h3>Checklist personnelle</h3><form data-checklist>' + checklistFields({}) + '<p data-check-status role="status">Vérification de l’espace local…</p>' +
    '<div class="ag-actions"><button class="btn btn-surface" type="submit">Enregistrer la checklist sur cet appareil</button>' +
    '<button class="btn btn-surface" type="button" data-check-reset>Effacer la checklist</button>' +
    '<button class="btn btn-surface" type="button" data-print="checklist">Imprimer la checklist</button></div></form>' +
    '<h3>Trames vierges</h3><div class="farm-templates">' + templates.map(([id, title, columns, labels]) =>
      '<details><summary>' + e(title) + '</summary><div class="farm-print-template" data-template="' + id + '"><h4>' + e(title) + '</h4>' +
      '<div class="farm-table" tabindex="0" role="region" aria-label="' + e(title) + '">' + table(columns, templateRows(columns, labels)) + '</div></div>' +
      '<div class="ag-actions"><button class="btn btn-surface" type="button" data-template-download="' + id +
      '">Télécharger le CSV</button><button class="btn btn-surface" type="button" data-print="' + id + '">Imprimer la trame</button></div></details>').join('') +
    '</div><p>Ouvre les CSV dans un tableur (UTF-8, séparateur point-virgule). Les trames se téléchargent sans données.</p>' +
    '<h3>Entraînement oral</h3><p>Travaille une situation à la fois, puis réunis les quatre situations pour une simulation. Prévois 5 min de présentation, 37 min d’échanges et 3 min de synthèse. Le découpage est une proposition d’entraînement.</p>' +
    '<div class="ag-actions"><button class="btn btn-surface" type="button" data-oral-start>Lancer la simulation (45 min)</button>' +
    '<button class="btn btn-surface" type="button" data-oral-stop hidden>Arrêter le chronomètre</button></div><p data-oral-time>45:00</p><p data-oral-status role="status"></p>' +
    oral.map((item, index) => '<details><summary>' + e(item.title) + ' · ' + item.minutes + ' min</summary><p>' + e(item.situation) + '</p><p>' +
      e(item.question) + '</p><p><strong>Relance</strong> ' + e(item.follow) + '</p><details data-oral-correction="' + index +
      '"><summary>Comparer avec le corrigé</summary><p>' + e(item.correction) + '</p></details></details>').join('') +
    '<h3>Grille d’autoévaluation</h3>' + table(['Capacité', 'Vérifie ta démonstration'], [
      ['C3.1 · Performances et déchets', 'J’étaye une force, une fragilité et un choix de gestion des déchets par des faits.'],
      ['C3.1 · Itinéraires', 'Je justifie le choix d’une production, ses dates, ses opérations et la cohérence avec les autres activités.'],
      ['C3.2 · Adaptation', 'Je relie ma décision au contexte, aux consignes et aux conditions d’intervention.'],
      ['C3.2 · Qualité', 'Je décris les contrôles du résultat, le signalement d’un écart et la suite convenue.'],
    ]) + '<p>Pour chaque ligne, formule à voix haute un point établi, un élément à vérifier et une pièce utile. La checklist sert à la préparation personnelle.</p></section>';
}

export function updateChecklist(form, items) {
  for (const field of form.querySelectorAll('input[type="checkbox"]')) field.checked = items[field.name] === true;
}

export function readChecklist(form) {
  return Object.fromEntries([...form.querySelectorAll('input[type="checkbox"]')].map(field => [field.name, field.checked]));
}

export function printFarm(element, title) {
  const region = document.createElement('section');
  region.className = 'farm-print';
  const heading = document.createElement('h1');
  heading.textContent = title;
  const content = element.cloneNode(true);
  const sourceCanvases = element.querySelectorAll('canvas');
  content.querySelectorAll('canvas').forEach((copy, index) => {
    const source = sourceCanvases[index];
    const image = document.createElement('img');
    image.src = source.toDataURL();
    image.alt = source.getAttribute('aria-label') || 'Radar de durabilité';
    copy.replaceWith(image);
  });
  for (const controls of content.querySelectorAll('button, [role="status"]')) controls.remove();
  for (const [index, input] of [...content.querySelectorAll('input[type="checkbox"]')].entries()) {
    input.checked = element.querySelectorAll('input[type="checkbox"]')[index].checked;
  }
  for (const details of content.querySelectorAll('details')) details.open = true;
  region.append(heading, content);
  document.body.append(region);
  window.addEventListener('afterprint', () => region.remove(), { once: true });
  window.print();
}

export function bindPreparation(root) {
  const start = root.querySelector('[data-oral-start]');
  const stop = root.querySelector('[data-oral-stop]');
  const clock = root.querySelector('[data-oral-time]');
  const live = root.querySelector('[data-oral-status]');
  let timer;
  function end(message) {
    clearInterval(timer);
    start.disabled = false;
    stop.hidden = true;
    live.textContent = message;
  }
  start.onclick = () => {
    const until = Date.now() + 45 * 60 * 1000;
    const tick = () => {
      const remaining = Math.max(0, Math.ceil((until - Date.now()) / 1000));
      clock.textContent = String(Math.floor(remaining / 60)).padStart(2, '0') + ':' + String(remaining % 60).padStart(2, '0');
      if (!remaining) end('Temps écoulé. Utilise la grille pour ton bilan.');
    };
    start.disabled = true;
    stop.hidden = false;
    live.textContent = 'Simulation démarrée.';
    tick();
    timer = setInterval(tick, 1000);
    stop.focus();
  };
  stop.onclick = () => { end('Chronomètre arrêté.'); start.focus(); };
  root.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.templateDownload) {
      const [id, , columns, labels] = templates.find(([id]) => id === button.dataset.templateDownload);
      downloadFarm('uc3-' + id + '.csv', farmCsv([columns, ...templateRows(columns, labels)]));
    }
    const print = button.dataset.print;
    if (print === 'checklist') printFarm(root.querySelector('[data-checklist]'), 'Checklist de préparation à l’UC3');
    else if (print) printFarm(root.querySelector('[data-template="' + print + '"]'), 'Trame de préparation à l’UC3');
  });
  return () => clearInterval(timer);
}
