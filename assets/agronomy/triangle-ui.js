import { TEXTURE_ZONES, classifyTexture } from './texture.js';

const project = ([clay, silt]) => [46 + 3.2 * silt, 352 - 3.2 * clay];
const decimal = /^\d{1,3}(?:[.,]\d{1,2})?$/;
const pct = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 });
const classes = [...new Map(TEXTURE_ZONES.map(zone => [zone.classId, zone.label])).entries()];
const zoneNumber = zone => classes.findIndex(([id]) => id === zone.classId) + 1;

function chart() {
  const ticks = Array.from({ length: 11 }, (_, i) => i * 10);
  return `<svg class="ag-triangle-svg" viewBox="0 0 405 400" aria-hidden="true">
    <g class="ag-triangle-grid">${ticks.slice(1, -1).map(n => {
      const [x, y] = project([n, n]);
      const [, endY] = project([100 - n, 0]);
      const [endX] = project([0, 100 - n]);
      return `<path d="M46 ${y}H${endX}M${x} 352V${endY}" />`;
    }).join('')}</g>
    <g class="ag-triangle-zones">${TEXTURE_ZONES.map(zone => `<polygon data-zone="${zone.id}" points="${zone.points.map(point => project(point).join(',')).join(' ')}" />`).join('')}</g>
    <path d="M46 32V352H366Z" fill="none" stroke="currentColor" stroke-width="2" />
    <g class="ag-triangle-ticks">${ticks.filter(n => n % 20 === 0).map(n => {
      const [x, y] = project([n, n]);
      return `<text x="${x}" y="369" text-anchor="middle">${n}</text><text x="40" y="${y + 4}" text-anchor="end">${n}</text>`;
    }).join('')}</g>
    <text x="206" y="391" text-anchor="middle">Limons (%)</text>
    <text x="14" y="194" text-anchor="middle" transform="rotate(-90 14 194)">Argile (%)</text>
    <g class="ag-triangle-numbers">${TEXTURE_ZONES.map(zone => {
      const [x, y] = zone.points.reduce(([sx, sy], point) => {
        const [px, py] = project(point);
        return [sx + px / zone.points.length, sy + py / zone.points.length];
      }, [0, 0]);
      return `<text x="${x}" y="${y + 3}" text-anchor="middle">${zoneNumber(zone)}</text>`;
    }).join('')}</g>
    <circle class="ag-triangle-point" r="6" hidden />
  </svg>`;
}

export function triangleMarkup() {
  return `<details class="ag-panel ag-triangle" id="triangle-textures">
    <summary>Triangle interactif des textures</summary>
    <p>Classification du cours d’après Jamagne et Bétrémieux. Entre des pourcentages de terre fine. Additionne les limons fins et grossiers avant la saisie.</p>
    <div class="ag-triangle-layout">
      <div>
        <div class="ag-fields">
          <label>Argile (%)<input type="text" inputmode="decimal" maxlength="6" data-clay></label>
          <label>Limons (%)<input type="text" inputmode="decimal" maxlength="6" data-silt></label>
        </div>
        <p data-texture-result role="status">Le sable correspond à 100 % moins les deux fractions saisies.</p>
        <details><summary>Légende des classes</summary><ol>${classes.map(([, label]) => `<li>${label}</li>`).join('')}</ol></details>
      </div>
      ${chart()}
    </div>
  </details>`;
}

export function bindTriangle(root) {
  const panel = root.querySelector('#triangle-textures');
  const clay = panel.querySelector('[data-clay]');
  const silt = panel.querySelector('[data-silt]');
  const output = panel.querySelector('[data-texture-result]');
  const marker = panel.querySelector('.ag-triangle-point');
  let highlight;
  panel.addEventListener('input', () => {
    const values = [clay.value.trim(), silt.value.trim()];
    const valid = values.every(value => decimal.test(value));
    const numbers = values.map(value => Number(value.replace(',', '.')));
    const texture = valid && numbers[0] + numbers[1] <= 100 && classifyTexture(...numbers);
    marker.toggleAttribute('hidden', !texture);
    highlight?.classList.remove('ag-zone-active');
    if (!texture) {
      output.textContent = values.includes('') ? 'Renseigne les deux fractions pour placer le point.' :
        'Entre deux pourcentages positifs ou nuls, avec deux décimales au plus et un total inférieur ou égal à 100 %.';
      return;
    }
    const [x, y] = project(numbers);
    marker.setAttribute('cx', x);
    marker.setAttribute('cy', y);
    highlight = [...panel.querySelectorAll('[data-zone]')].find(zone => zone.dataset.zone === texture.zoneId);
    highlight?.classList.add('ag-zone-active');
    output.textContent = `Sable ${pct.format(texture.sand)} % · ${texture.label}. ${texture.guidance}`;
  });
}
