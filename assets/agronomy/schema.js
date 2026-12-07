const numberFormat = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 4 });
export const formatValue = value => numberFormat.format(value);
export const option = (id, label) => ({ id, label });
export const row = (label, value, unit) => unit ? { label, value, unit } : { label, value };
export const group = (title, rows) => ({ title, rows });

export function numberField(id, label, expected, unit, hint, settings = {}) {
  const { decimals = 2, conversions = [], minimum = 0, maximum, follow } = settings;
  return { id, label, type: 'number', expected, unit, tolerance: 0.5 * 10 ** -decimals, decimals, hint, conversions,
    ...(Number.isFinite(minimum) ? { minimum } : {}), ...(maximum === undefined ? {} : { maximum }), ...(follow ? { follow } : {}) };
}

export const choice = (id, label, expected, choices, hint) => ({ id, label, type: 'choice', expected, choices, hint });
export const writing = (id, label, hint) => ({ id, label, type: 'text', hint });

export function step(id, title, instructions, fields, correction, rubric) {
  return { id, title, instructions, fields, correction, ...(rubric ? { rubric } : {}) };
}

export const formula = (operation, ...args) => ({ operation, args });
