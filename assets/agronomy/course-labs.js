import { baseAmendment, cropDemand, irrigationRuntime, organicAmendment, waterBalance, waterReserve } from './intervention-calculations.js';

const format = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 2 });
const value = (amount, unit) => format.format(amount) + ' ' + unit;

const labs = {
  vn: {
    title: 'Comparer la VN à besoin constant',
    fields: [['VN (kg équivalent CaO pour 100 kg)', 60, 35, 115, 1]],
    describe: 'Besoin fixé à 2 000 kg équivalent CaO/ha sur 1 200 m².',
    compute: ([vn]) => {
      const result = baseAmendment(2000, 1200, vn);
      return value(result.productKg, 'kg de produit') + ' · ' + value(result.productTHa, 't/ha');
    },
  },
  compost: {
    title: 'Faire varier le rendement humique',
    fields: [['MO sèche sur brut (%)', 24, 5, 65, 1], ['K1 (%)', 32, 5, 65, 1]],
    describe: 'Déficit fictif de 90 kg d’humus sur 800 m².',
    compute: ([mo, k1]) => {
      const result = organicAmendment(-90, 800, mo / 100, 'fresh', k1 / 100);
      return value(result.yieldKg * 1000, 'g d’humus par kg brut') + ' · ' + value(result.productKg, 'kg brut');
    },
  },
  reserve: {
    title: 'Observer la réserve selon la profondeur explorée',
    fields: [['Profondeur (cm)', 24, 5, 60, 1]],
    describe: 'Horizon homogène : coefficient 1,5 mm/cm, terre fine 90 % en volume, RFU 60 %.',
    compute: ([exploredCm]) => {
      const result = waterReserve([{ mmPerCm: 1.5, fineVolume: 0.9, exploredCm }], 0.60);
      return 'RU ' + value(result.ru, 'mm') + ' · RFU ' + value(result.rfu, 'mm');
    },
  },
  semaine: {
    title: 'Voir l’effet d’une pluie sur cinq jours de bilan',
    fields: [['Pluie efficace le troisième jour (mm)', 6, 0, 25, 1]],
    describe: 'RU 24 mm, stock initial 18 mm, ETP 4,5 mm/j et Kc 0,8. Les autres jours sont secs.',
    compute: ([rain]) => {
      const options = { ru: 24, rfu: 14.4, initialStock: 18 };
      const days = [0, 0, rain, 0, 0].map(rainfall => ({
        rainfall, effectiveRain: rainfall, irrigationNet: 0, demand: cropDemand(4.5, 0.8),
      }));
      const result = waterBalance({ ...options, days });
      return { summary: 'Déficit final ' + value(result.deficit, 'mm') + '.',
        maximum: options.ru, stocks: result.entries.map(entry => entry.stock) };
    },
  },
  duree: {
    title: 'Ajuster le débit et les émetteurs en service',
    fields: [['Goutteurs en service', 120, 25, 300, 1], ['Débit d’un goutteur (L/h)', 1.6, 0.4, 4, 0.1]],
    describe: 'Dose brute de 7 mm sur une surface de référence de 150 m².',
    compute: ([emitters, unit]) => {
      const result = irrigationRuntime(7, 150, emitters, unit);
      return value(result.rate, 'L/h') + ' · ' + value(result.mmPerHour, 'mm/h') + ' · ' +
        value(result.hours * 60, 'minutes');
    },
  },
};

export function courseLabMarkup(id) {
  const { title, fields, describe } = labs[id];
  return '<figure data-course-lab="' + id + '" class="course-example-lab"><figcaption>' + title + '</figcaption><p>' + describe +
    '</p><form>' + fields.map(([label, initial, minimum, maximum, step]) =>
      '<label>' + label + ' <input type="number" value="' + initial + '" min="' + minimum + '" max="' + maximum +
      '" step="' + step + '" required></label>').join(' ') + ' <button class="btn btn-surface" type="submit">Comparer</button>' +
    '<p><output role="status"></output></p></form><ol class="course-lab-stocks" hidden></ol></figure>';
}

export function bindCourseLabs(root) {
  for (const lab of root.querySelectorAll('[data-course-lab]')) {
    const form = lab.querySelector('form');
    const inputs = [...form.querySelectorAll('input')];
    const output = form.querySelector('output');
    const { compute } = labs[lab.dataset.courseLab];
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const result = compute(inputs.map(input => input.valueAsNumber));
      if (typeof result === 'string') {
        output.value = result;
        return;
      }
      output.value = result.summary;
      const rows = lab.querySelector('.course-lab-stocks');
      rows.replaceChildren(...result.stocks.map((stock, index) => {
        const label = 'Jour ' + (index + 1);
        const row = document.createElement('li');
        row.textContent = label + ' · ' + value(stock, 'mm') + ' ';
        const scale = document.createElement('meter');
        scale.max = result.maximum;
        scale.value = stock;
        scale.setAttribute('aria-label', label + ' : stock disponible sur ' + value(result.maximum, 'mm'));
        row.append(scale);
        return row;
      }));
      rows.hidden = false;
    });
  }
}
