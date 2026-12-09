function nonnegative(value, label) {
  if (!Number.isFinite(value) || value < 0) throw new RangeError(label + ' doit être un nombre positif ou nul.');
  return value;
}

function positive(value, label) {
  if (nonnegative(value, label) === 0) throw new RangeError(label + ' doit être strictement positif.');
  return value;
}

function fraction(value, label) {
  if (nonnegative(value, label) > 1) throw new RangeError(label + ' doit être compris entre 0 et 1.');
  return value;
}

export function baseAmendment(needKgCaOHa, areaM2, neutralizingValue) {
  const needKgCaO = nonnegative(needKgCaOHa, 'Besoin en bases') * positive(areaM2, 'Surface') / 10_000;
  const productKg = needKgCaO * 100 / positive(neutralizingValue, 'Valeur neutralisante');
  return { needKgCaO, productKg, productTHa: productKg * 10 / areaM2 };
}

export function organicAmendment(balanceKg, areaM2, organicMatter, basis, k1, dryMatter) {
  if (!Number.isFinite(balanceKg)) throw new RangeError('Le bilan humique signé est nécessaire.');
  positive(areaM2, 'Surface');
  const mo = fraction(organicMatter, 'Fraction de matière organique');
  if (basis !== 'fresh' && basis !== 'dry') throw new RangeError('La base de la matière organique doit être précisée.');
  const moOnFresh = basis === 'fresh' ? mo : mo * fraction(dryMatter, 'Fraction de matière sèche');
  const yieldKg = moOnFresh * fraction(k1, 'K1');
  const deficitKg = Math.max(0, -balanceKg);
  const productKg = deficitKg === 0 ? 0 : deficitKg / positive(yieldKg, 'Rendement humique');
  return { deficitKg, moOnFresh, yieldKg, productKg, productTHa: productKg * 10 / areaM2 };
}

export function nutrientContribution(productKg, compositionKgT, availability) {
  const tonnes = nonnegative(productKg, 'Masse brute') / 1000;
  return Object.fromEntries(['N', 'P', 'K'].map(element => {
    const total = tonnes * nonnegative(compositionKgT[element], 'Teneur ' + element);
    return [element, { total, available: total * fraction(availability[element], 'Disponibilité ' + element) }];
  }));
}

// Tous les postes sont en kg N/ha pour une même fenêtre de bilan.
// Effets nets signés pour les résidus, anciens apports et couverts. Les pertes
// déjà incluses dans un coefficient de disponibilité ne figurent pas de nouveau au bilan.
export function nitrogenBalance({ uptake, residualGoal, initial, soil, residue, oldOrganic,
  intermediate, grassland, recent, irrigation }) {
  const need = nonnegative(uptake, 'Absorption') + nonnegative(residualGoal, 'Reliquat final');
  const supply = [initial, soil, grassland, recent, irrigation]
    .reduce((total, value) => total + nonnegative(value, 'Fourniture azotée'), 0);
  if (![residue, oldOrganic, intermediate].every(Number.isFinite)) {
    throw new RangeError('Les effets signés des résidus, du couvert et des anciens apports sont nécessaires.');
  }
  const totalSupply = supply + residue + oldOrganic + intermediate;
  return { need, supply: totalSupply, doseKgHa: Math.max(0, need - totalSupply), surplusKgHa: Math.max(0, totalSupply - need) };
}

// La grille est fournie par le cas, sur la même base analytique que la mesure.
// La dose de référence représente un objectif externe, déjà exprimé en équivalent
// fertilisant disponible. La masse de terre n’est pas utilisée pour convertir un écart analytique en dose.
export function pkBalance({ referenceDoseKgHa, availableKgHa }) {
  const difference = nonnegative(referenceDoseKgHa, 'Dose de référence') - nonnegative(availableKgHa, 'Apport disponible');
  return { remainingKgHa: Math.max(0, difference), surplusKgHa: Math.max(0, -difference) };
}

export function productQuantity(remainingKg, contentFraction, availability = 1) {
  return nonnegative(remainingKg, 'Besoin résiduel') /
    positive(fraction(contentFraction, 'Teneur') * fraction(availability, 'Disponibilité'), 'Teneur utile');
}

export function waterReserve(horizons, readilyAvailableFraction) {
  if (!horizons.length) throw new RangeError('Au moins un horizon prospecté est nécessaire.');
  const ru = horizons.reduce((total, { mmPerCm, fineVolume, exploredCm }) =>
    total + nonnegative(mmPerCm, 'Coefficient de RU') * fraction(fineVolume, 'Fraction volumique') *
      positive(exploredCm, 'Épaisseur prospectée'), 0);
  return { ru, rfu: ru * fraction(readilyAvailableFraction, 'Fraction facilement utilisable') };
}

export function cropDemand(referenceMm, coefficient, shelterFactor = 1) {
  return nonnegative(referenceMm, 'Évapotranspiration de référence') *
    nonnegative(coefficient, 'Coefficient cultural') * fraction(shelterFactor, 'Facteur abri');
}

// Modèle pédagogique quotidien. L’eau arrive avant la consommation du jour.
// On plafonne le stock à la capacité au champ et on constate la demande non satisfaite.
// La variation de profondeur éventuelle se traite entre deux bilans avec un nouveau stock qualifié.
export function waterBalance({ ru, rfu, initialStock, days }) {
  positive(ru, 'Réserve utile');
  if (nonnegative(rfu, 'Réserve facilement utilisable') > ru ||
      nonnegative(initialStock, 'Stock initial') > ru) throw new RangeError('RFU et stock doivent rester dans la RU.');
  let stock = initialStock;
  const entries = days.map(({ rainfall, effectiveRain, irrigationNet, demand }) => {
    if (nonnegative(effectiveRain, 'Pluie efficace') > nonnegative(rainfall, 'Pluie mesurée')) {
      throw new RangeError('La pluie efficace dépasse la pluie mesurée.');
    }
    const startingStock = stock;
    const incoming = stock + effectiveRain + nonnegative(irrigationNet, 'Irrigation nette');
    const drainage = Math.max(0, incoming - ru);
    const available = Math.min(ru, incoming);
    const actual = Math.min(available, nonnegative(demand, 'Demande'));
    stock = available - actual;
    const deficit = ru - stock;
    return { startingStock, stock, deficit, drainage, actual, unmet: demand - actual, thresholdReached: deficit >= rfu };
  });
  return { entries, stock, deficit: ru - stock };
}

export function irrigationDose(netMm, efficiency, areaM2) {
  const grossMm = nonnegative(netMm, 'Dose nette') / positive(fraction(efficiency, 'Efficience'), 'Efficience');
  return { grossMm, volumeM3: grossMm * positive(areaM2, 'Surface') / 1000 };
}

export function irrigationRuntime(grossMm, areaM2, activeEmitters, litersPerHour) {
  if (!Number.isSafeInteger(activeEmitters)) throw new RangeError('Le nombre de goutteurs doit être entier.');
  const rate = positive(activeEmitters, 'Nombre de goutteurs') * positive(litersPerHour, 'Débit unitaire');
  const volumeL = nonnegative(grossMm, 'Dose brute') * positive(areaM2, 'Surface');
  return { rate, mmPerHour: rate / areaM2, volumeL, hours: volumeL / rate };
}
