
import { applicabilityRule, boundaryRule, criteria, criterionGroups, diagnoseDurability, dimensions, measurementLabels, vivabilityRule } from './farm-durability.js';
import { answerLabels, formatFarmNumber as fmt } from './farm-exercises.js';
import { escapeFarm as e } from './farm-present.js';

const available = value => value !== null && value !== undefined;
const score = value => available(value) ? fmt(value) + ' / 100' : 'Score indisponible';
const points = (item) => available(item.points) ? item.points + ' / ' + item.maximum : item.maximum ? 'Maximum ' + item.maximum : '—';

function options(values, selected) {
  return Object.entries(values).map(([id, label]) => '<option value="' + e(id) + '"' +
    (id === selected ? ' selected' : '') + '>' + e(label) + '</option>').join('');
}

export function freeFields(data) {
  const compatibility = data.scopeCompatible === null ? '' : String(data.scopeCompatible);
  return '<p>Ce diagnostic est une aide pédagogique. Les scores ne valent pas certification. Saisis uniquement ce dont tu as besoin. Les saisies restent dans cette page puis dans l’espace local indiqué si tu décides d’enregistrer.</p>' +
    '<div class="ag-fields"><label>Périmètre et période (ex. exploitation entière, exercice 2026)<input maxlength="220" name="scope" value="' + e(data.scope) + '"></label>' +
    '<label>Compatibilité des données<select name="compatibility">' + options({ '': 'À vérifier', true: 'Même périmètre et période compatibles', false: 'Périmètres ou périodes incompatibles' }, compatibility) +
    '</select></label></div><fieldset><legend>Données économiques, sociales et foncières</legend><div class="ag-fields">' +
    Object.entries(measurementLabels).map(([key, label]) => '<label>' + e(label) + '<input name="m-' + key + '" inputmode="decimal" maxlength="40" value="' +
      e(data.measures[key]) + '"></label>').join('') + '</div></fieldset>' + criterionGroups.map(([key, title]) =>
      '<fieldset><legend>' + e(title) + '</legend><div class="ag-fields">' + criteria[key].map(({ id, label }) => '<label>' + e(label) +
        '<select name="g-' + id + '">' + options(answerLabels, data.answers[id] ?? 'unknown') + '</select></label>').join('') + '</div></fieldset>').join('') +
    '<div class="ag-fields"><label>Notes de diagnostic et justification des réponses non applicables<textarea name="notes" rows="4" maxlength="2400">' +
    e(data.notes) + '</textarea></label></div>';
}

function intervals({ limits: [a, b, c, d, z], rising }) {
  const p = fmt;
  if (rising) return ['< ' + p(a), p(a) + ' à ' + p(b), '> ' + p(b) + ' à ' + p(c),
    '> ' + p(c) + ' à ' + p(d), '> ' + p(d) + ' à ' + p(z), '> ' + p(z)];
  return ['> ' + p(z), p(d) + ' à ' + p(z), p(c) + ' à < ' + p(d), p(b) + ' à < ' + p(c),
    p(a) + ' à < ' + p(b), '< ' + p(a)];
}

function countSummary(item) {
  return item.yes + ' oui · ' + item.no + ' non · ' + item.missing + ' non renseigné(s) · ' + item.na + ' non applicable(s)';
}

function gridRows(item) {
  return '<ul>' + item.rows.map(row => '<li>' + e(row.label) + ' · ' + e(answerLabels[row.answer]) + '</li>').join('') + '</ul>';
}

function detail(item, after = false) {
  if (item.source) {
    return '<p>' + e(measurementLabels[item.top]) + ' ÷ ' + e(measurementLabels[item.base]) + (item.unit === '%' ? ' × 100' : '') +
      ' · ' + Object.values(item.source).map(fmt).join(' ÷ ') + '</p><p>' + e(item.meaning) + '</p>' +
      (item.favorable !== null ? '<p>' + (item.favorable ? 'Repère strict du support atteint.' : 'Repère strict du support non atteint.') + '</p>' : '') +
      (after ? '' : '<p>Barème en ' + e(item.unit) + ' · ' + intervals(item).map((range, index) => e(range) + ' (' + index + ' pt)').join(' · ') + '</p>');
  }
  if (item.onFarm) {
    return '<p>' + e(vivabilityRule) + '</p><p>Sur la ferme · ' + countSummary(item.onFarm) + ' · ' + points(item.onFarm) + ' · ' + score(item.onFarm.score) +
      '</p>' + gridRows(item.onFarm) + '<p>Autour de la ferme · ' + countSummary(item.aroundFarm) + ' · ' + points(item.aroundFarm) +
      ' · ' + score(item.aroundFarm.score) + '</p>' + gridRows(item.aroundFarm);
  }
  return '<p>' + countSummary(item) + '</p>' + gridRows(item) +
    (item.observation ? '<p>Écosystème aquatique · ' + e(answerLabels[item.observation]) + '</p>' : '');
}

export function reportMarkup(before, comparison) {
  const report = diagnoseDurability(before);
  const after = comparison ? diagnoseDurability(comparison.after) : null;
  const rows = report.indicators.map((item, index) => {
    const next = after?.indicators[index];
    const raw = available(item.raw) ? fmt(item.raw) + ' ' + item.unit : item.rows ? countSummary(item) : '—';
    return '<tr><th scope="row">' + (index + 1) + '. ' + e(item.label) + '<small>' + e(dimensions[item.group]) + '</small></th>' +
      '<td>' + e(raw) + '</td><td>' + e(points(item)) + '</td><td>' + e(score(item.score)) +
      (item.reason ? '<small>' + e(item.reason) + '</small>' : '') + '</td>' + (next ? '<td>' +
        (available(next.raw) ? e(fmt(next.raw) + ' ' + next.unit) + '<br>' : '') + e(score(next.score)) +
        (next.reason ? '<small>' + e(next.reason) + '</small>' : '') + '</td>' : '') + '</tr>';
  }).join('');
  return '<h3 tabindex="-1" data-results-heading>Résultats par indicateur</h3>' +
    '<p>Périmètre et période · ' + e(before.scope || 'À préciser') + '</p>' +
    (comparison ? '<p><strong>Hypothèses de comparaison</strong> ' + e(comparison.assumptions) + '</p>' : '') +
    '<figure class="farm-radar"><canvas data-radar width="840" height="690" role="img" aria-label="Radar de durabilité à neuf axes. Les valeurs sont données dans le tableau immédiatement après le graphique."></canvas>' +
    '<figcaption>L’arc continu regroupe les axes 1 à 3 (économie), l’arc à tirets les axes 4 à 6 (social) et l’arc à points les axes 7 à 9 (environnement). Le point au centre représente zéro. Un axe sans point est indisponible.' +
    (after ? ' Le trait plein indique l’état initial et le trait pointillé l’état comparé.' : '') + '</figcaption></figure>' +
    '<div class="farm-table" tabindex="0" role="region" aria-label="Tableau des neuf indicateurs de durabilité"><table><caption>Résultats sur 100 et motifs d’indisponibilité</caption>' +
    '<thead><tr><th scope="col">Indicateur</th><th scope="col">Résultat brut</th><th scope="col">Points</th><th scope="col">' + (after ? 'Avant' : 'Score') + '</th>' +
    (after ? '<th scope="col">Après</th>' : '') + '</tr></thead><tbody>' + rows + '</tbody></table></div>' +
    '<p><strong>Variante bancaire, hors radar</strong> (annuités + frais financiers à court terme) ÷ EBE × 100. ' +
    (available(report.banking.raw) ? fmt(report.banking.raw) + ' %.' : e(report.banking.reason)) +
    (after && available(after.banking.raw) ? ' Après · ' + fmt(after.banking.raw) + ' %.' : '') + '</p>' +
    '<h4>Méthode et données sources</h4><p>' + e(boundaryRule) + ' ' + e(applicabilityRule) + '</p>' +
    report.indicators.map((item, i) => '<details><summary>' + e(item.label) + '</summary>' + detail(item) +
      (after ? '<h5>Après</h5>' + detail(after.indicators[i], true) : '') + '</details>').join('') +
    (before.notes ? '<h4>Notes saisies</h4><p class="farm-notes">' + e(before.notes) + '</p>' : '');
}

export function reportRows(data) {
  const { indicators, banking } = diagnoseDurability(data);
  return [
    ['Périmètre et période', data.scope], ['Notes', data.notes],
    ['Dimension', 'Indicateur', 'Brut', 'Unité', 'Points', 'Maximum', 'Score sur 100', 'Limite'],
    ...indicators.map(item => [dimensions[item.group], item.label, item.raw ?? (item.rows ? countSummary(item) : ''),
      item.unit, item.points, item.maximum, item.score, item.reason]),
    ['Économique', 'Variante bancaire', banking.raw, '%', '', '', '', banking.reason], [],
    ['Donnée source', 'Valeur'], ...Object.entries(measurementLabels).map(([key, label]) => [label, Number.isFinite(data.measures[key]) ? data.measures[key] : ""]),
    [], ['Critère', 'Réponse'], ...Object.values(criteria).flat().map(({ id, label }) => [label, answerLabels[data.answers?.[id] ?? 'unknown']]),
  ];
}

const angles = Array.from({ length: 9 }, (_, index) => -Math.PI / 2 + 2 * Math.PI * index / 9);
const radius = 248;
const coordinates = (index, ratio) => [420 + Math.cos(angles[index]) * radius * ratio, 341 + Math.sin(angles[index]) * radius * ratio];

export function drawRadar(canvas, data, comparison, print = false) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const brand = getComputedStyle(canvas);
  const color = print ? "#151515" : brand.color;
  const lines = print ? '#686868' : brand.getPropertyValue('--color-control-border').trim() || color;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = lines;
  ctx.lineWidth = 2;
  for (const ring of [0.25, 0.5, 0.75, 1]) {
    ctx.beginPath();
    angles.forEach((_, i) => ctx.lineTo(...coordinates(i, ring)));
    ctx.closePath();
    ctx.stroke();
  }
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  for (const [group, dash] of [[0, []], [1, [12, 6]], [2, [3, 5]]]) {
    ctx.setLineDash(dash);
    ctx.beginPath();
    ctx.arc(420, 341, radius * 1.23, angles[group * 3] - .14, angles[group * 3 + 2] + .14);
    ctx.stroke();
  }
  ctx.setLineDash([]);
  ctx.strokeStyle = lines;
  ctx.lineWidth = 2;
  ctx.font = 'bold 29px system-ui';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  angles.forEach((_, i) => {
    ctx.beginPath();
    ctx.moveTo(...coordinates(i, 0));
    ctx.lineTo(...coordinates(i, 1));
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.fillText(String(i + 1), ...coordinates(i, 1.14));
  });
  const series = [diagnoseDurability(data), ...(comparison ? [diagnoseDurability(comparison.after)] : [])];
  series.forEach(({ indicators }, index) => {
    const values = indicators.map(item => item.score);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = index ? 4 : 5;
    ctx.setLineDash(index ? [11, 8] : []);
    values.forEach((value, i) => {
      if (!available(value)) return;
      const next = (i + 1) % values.length;
      const point = coordinates(i, value / 100);
      if (available(values[next])) {
        ctx.beginPath();
        ctx.moveTo(...point);
        ctx.lineTo(...coordinates(next, values[next] / 100));
        ctx.stroke();
      }
      ctx.beginPath();
      if (index) {
        ctx.setLineDash([]);
        ctx.rect(point[0] - 8, point[1] - 8, 16, 16);
        ctx.stroke();
        ctx.setLineDash([11, 8]);
      } else {
        ctx.arc(...point, 7, 0, 2 * Math.PI);
        ctx.fill();
      }
    });
    ctx.setLineDash([]);
  });
  ctx.fillStyle = color;
  ctx.font = '21px system-ui';
  ctx.fillText('0', 442, 359);
  ctx.fillText('100', 456, 100);
}
