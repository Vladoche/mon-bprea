import { invoiceAmounts, roundRatio, validAmount } from './accounting-model.js';
import { perUnit, sum } from './accounting-synthesis.js';

function validateLoan({ principal, rate, years }) {
  if (!validAmount(principal) || !principal || !validAmount(rate) || rate > 10_000 || !Number.isInteger(years) || years < 1 || years > 30) {
    throw new RangeError('Prêt invalide.');
  }
}

export function constantLoanPayment(terms) {
  validateLoan(terms);
  const { principal, rate, years } = terms;
  if (!rate) return roundRatio(principal, 1, years);
  const scale = 10_000n;
  const rateBasisPoints = BigInt(rate);
  const power = (scale + rateBasisPoints) ** BigInt(years);
  const numerator = BigInt(principal) * rateBasisPoints * power;
  const denominator = scale * (power - scale ** BigInt(years));
  const result = Number((numerator * 2n + denominator) / (denominator * 2n));
  if (!validAmount(result)) throw new RangeError('Annuité de prêt hors limites.');
  return result;
}

export function loanSchedule(terms) {
  validateLoan(terms);
  const { principal, rate, years, payment = null } = terms;
  if (payment !== null && (!validAmount(payment) || payment <= roundRatio(principal, rate, 10_000))) {
    throw new RangeError('L’annuité doit permettre d’amortir le capital.');
  }
  // La dernière échéance absorbe le reliquat, quel que soit le type de remboursement.
  const standardPrincipal = Math.floor(principal / years);
  let remaining = principal;
  const rows = Array.from({ length: years }, (_, index) => {
    const interest = roundRatio(remaining, rate, 10_000);
    const plannedPrincipal = payment === null ? standardPrincipal : payment - interest;
    const repaid = index === years - 1 ? remaining : Math.min(remaining, plannedPrincipal);
    remaining -= repaid;
    return { year: index + 1, opening: remaining + repaid, payment: repaid + interest, principal: repaid, interest, remaining };
  });
  return { rows, interests: sum(rows, row => row.interest), total: sum(rows, row => row.payment) };
}

export function renewal({ price, tradeIn, oldGross, oldDepreciation, rate, principal }) {
  if (![price, tradeIn, oldGross, oldDepreciation, principal].every(validAmount) || oldDepreciation > oldGross) {
    throw new RangeError('Renouvellement invalide.');
  }
  const purchase = invoiceAmounts(price, rate);
  const sale = invoiceAmounts(tradeIn, rate);
  const netBookValue = oldGross - oldDepreciation;
  const cash = purchase.total - sale.total - principal;
  if (cash < 0) throw new RangeError('La reprise et le prêt dépassent le montant demandé par le concessionnaire.');
  return { purchase, sale, netBookValue, disposalResult: tradeIn - netBookValue, cash };
}

export function vatReconciliation({ sales, equipment, operations, carry, instalments }) {
  if (![equipment, operations, carry, instalments].every(validAmount)) throw new RangeError('Montants de TVA invalides.');
  const buckets = new Map();
  for (const { net, rate } of sales) {
    const { vat } = invoiceAmounts(net, rate);
    const bucket = buckets.get(rate) ?? { rate, base: 0, vat: 0 };
    bucket.base += net;
    bucket.vat += vat;
    buckets.set(rate, bucket);
  }
  const taxable = [...buckets.values()].sort((a, b) => a.rate - b.rate);
  const collected = sum(taxable, item => item.vat);
  return { taxable, collected, equipment, operations, carry, instalments,
    balance: collected - equipment - operations - carry - instalments };
}

export function baRegime({ year, receipts, soleTrader, noSpecialRule, noOption }) {
  if (![2026, 2027, 2028].includes(year) || soleTrader !== true || noSpecialRule !== true || noOption !== true ||
      receipts?.length !== 3 || !receipts.every(validAmount)) return null;
  const total = sum(receipts);
  const average = roundRatio(total, 1, 3);
  const regime = total <= 12_920_000 * 3 ? 'micro' : total <= 42_100_000 * 3 ? 'simplified' : 'normal';
  return { average, regime };
}

export function breakEven({ volume, sales, variable, fixed }) {
  const contribution = sales - variable;
  const costPerUnit = perUnit(variable + fixed, volume);
  const breakEvenSales = contribution > 0 && sales > 0 ? roundRatio(fixed, sales, contribution) : null;
  return { contribution, costPerUnit, breakEvenSales };
}
