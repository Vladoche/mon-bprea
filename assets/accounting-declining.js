import { firstPeriod, roundRatio, straightLine, validAmount } from './accounting-model.js';

export function decliningSchedule({ gross, years, acquisition, service = acquisition }) {
  if (!validAmount(gross) || gross === 0 || !Number.isInteger(years) || years < 3 || years > 15) {
    throw new RangeError('Indique un prix de revient positif et une durée comprise entre 3 et 15 ans.');
  }
  firstPeriod(acquisition);
  const { days } = firstPeriod(service);
  if (service < acquisition) throw new RangeError('La mise en service précède l’acquisition.');
  const year = Number(acquisition.slice(0, 4));
  const months = 13 - Number(acquisition.slice(5, 7));
  const coefficient = years < 5 ? 125 : years < 7 ? 175 : 225;
  const divisor = 100 * years;
  let net = gross;
  const rows = Array.from({ length: years }, (_, index) => {
    const remaining = years - index;
    const base = net;
    const declining = index ? roundRatio(base, coefficient, divisor) : roundRatio(base, coefficient * months, divisor * 12);
    const linearRemaining = index ? roundRatio(base, 1, remaining) : null;
    // Compare the rates exactly. A tie keeps the declining method for this exercise.
    const switchNow = index > 0 && divisor > coefficient * remaining;
    const annual = switchNow ? linearRemaining : declining;
    net -= annual;
    return { year: year + index, base, remaining, declining, linearRemaining, method: switchNow ? 'linear' : 'declining',
      annual, cumulative: gross - net, net };
  });
  const linear = straightLine({ gross, years, days });
  const comparison = linear.rows.map((row, index) => ({ ...row, year: Number(service.slice(0, 4)) + index }));
  return { gross, years, acquisition, service, months, coefficient, linearRate: roundRatio(10_000, 1, years),
    decliningRate: roundRatio(10_000, coefficient, divisor), switchYear: rows.find(row => row.method === 'linear').year,
    rows, comparison };
}

/** Une clôture donnée. Les périodes ultérieures dépendent des amortissements effectivement différés. */
export function annualDepreciationMinimum({ linearCumulative, alreadyPractised, theoretical, chosen }) {
  if (![linearCumulative, alreadyPractised, theoretical, chosen].every(validAmount)) {
    throw new RangeError('Les amortissements doivent être des montants positifs ou nuls.');
  }
  const minimum = Math.max(0, linearCumulative - alreadyPractised);
  return { minimum, cumulative: alreadyPractised + chosen, sufficient: chosen >= minimum,
    withinCeiling: chosen <= theoretical, compliant: chosen >= minimum && chosen <= theoretical };
}
