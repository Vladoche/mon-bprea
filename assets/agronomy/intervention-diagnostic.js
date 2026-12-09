import { buildDiagnostic, relativeBand } from './diagnostic.js';
import { deriveSoilScenario } from './scenario.js';
import { buildInterventionInputs } from './intervention-scenario.js';
import { baseAmendment, cropDemand, irrigationDose, irrigationRuntime, nitrogenBalance,
  nutrientContribution, organicAmendment, pkBalance, productQuantity, waterBalance, waterReserve,
} from './intervention-calculations.js';
import { choice, formatValue as f, formula, group, numberField as n, option, row, step, writing } from './schema.js';

export const interventionStepIds = ['bases', 'apport-organique', 'azote', 'phosphopotasse', 'eau', 'irrigation', 'plan'];

const report = (operation, ...args) => ({ follow: formula(operation, ...args) });
const kgHa = 'kg/ha';
const kgPlot = 'kg/parcelle';
const nutrientLabel = { N: 'N', P: 'P₂O₅', K: 'K₂O' };

function basing(area, { acid, magnesiumLow, needKgCaOHa, products }) {
  const product = products[Number(magnesiumLow)];
  const result = baseAmendment(needKgCaOHa, area, product.vn);
  const title = 'Amendements basiques';
  return {
    result,
    document: group(title, [
      row('Avis agronomique fictif', acid ? 'Redressement à étudier, compte tenu des cultures prévues' : 'Pas de redressement prévu pour cette rotation'),
      row('Besoin validé dans le cas', needKgCaOHa, 'kg équivalent CaO/ha'),
      row('État magnésien', magnesiumLow ? 'Insuffisance confirmée' : 'Pas de déficit confirmé'),
      ...products.map(item => row(item.name, item.vn, 'kg équivalent CaO / 100 kg')),
      row('Règle de sélection du cas', 'Si un redressement est requis, privilégier la dolomie en cas de déficit magnésien confirmé, sinon choisir le calcaire.'),
    ]),
    stage: step('bases', title, 'Justifie l’intervention. Pour les deux calculs, utilise le besoin fourni et la surface du bulletin.',
      [choice('base-material', 'Stratégie adaptée au bulletin', result.productKg ? 'product-' + Number(magnesiumLow) : 'none',
        [option('none', 'Aucun redressement actuellement'), ...products.map((item, index) => option('product-' + index, item.name))],
        'Croise l’avis, le besoin en bases et le diagnostic magnésien.'),
      n('base-need', 'Besoin de la parcelle', result.needKgCaO, 'kg équivalent CaO', '1 ha = 10 000 m².'),
      n('base-product', 'Masse d’amendement basique sur la parcelle', result.productKg, kgPlot, 'La VN est exprimée pour 100 kg de produit.',
        report('product', 'base-need', 100 / product.vn)),
      writing('base-timing', 'Calendrier, justification et vérification', 'Considère le délai de réaction et la proximité d’un apport organique.')],
      (acid ? product.name + ' : ' + f(result.needKgCaO) + ' kg équiv. CaO ÷ (' + f(product.vn) + ' / 100) = ' + f(result.productKg) + ' kg de produit.' :
        'Le besoin de redressement indiqué vaut zéro. Une carence en Mg éventuelle s’instruit séparément.') +
      ' Vérifie la finesse et la fiche de sécurité. Fractionne si le contexte le demande. Contrôle le pH sur le même horizon après le délai de réaction.',
      ['Je relie l’objectif aux cultures et à l’analyse.', 'Je vérifie la compatibilité des interventions et je prévois un contrôle.']),
  };
}

function organic(area, balance, product, level) {
  const { organicMatter, basis, dryMatter, k1, composition, availability } = product;
  const result = organicAmendment(balance, area, organicMatter, basis, k1, dryMatter);
  const elements = nutrientContribution(result.productKg, composition, availability);
  const title = 'Amendement organique et apports associés';
  const fields = [
    n('organic-deficit', 'Déficit à compenser', result.deficitKg, kgPlot, 'Un bilan positif donne un déficit nul.',
      report('positive-difference', 0, 'humus-balance')),
    n('organic-yield', 'Rendement humique unitaire', result.yieldKg, 'kg humus/kg brut',
      'Convertis la MO sur brut si la fiche l’exprime sur sec, puis applique K1.', { decimals: 4 }),
    n('organic-product', 'Quantité brute à retenir', result.productKg, kgPlot, 'Divise le déficit par le rendement. Garde des chiffres non arrondis.',
      report('organic-mass', 'organic-deficit', 'organic-yield')),
    ...Object.entries(elements).map(([element, value]) => n('organic-total-' + element.toLowerCase(), 'Apport total ' +
      nutrientLabel[element], value.total, kgPlot, 'Multiplie les tonnes de produit par la teneur.',
      report('product', 'organic-product', composition[element] / 1000))),
  ];
  if (level !== 'fundamentals') fields.push(writing('organic-justification', 'Confirmer ou différer cet apport', 'Discute maturité, portance, charge fertilisante et possibilité d’étaler.'));
  return {
    result, elements,
    document: group(title, [
      row('Produit retenu par le scénario pour chiffrer le plan', product.label),
      row('MO sèche', organicMatter * 100, basis === 'fresh' ? '% du produit brut' : '% de la matière sèche'),
      ...(basis === 'dry' ? [row('Matière sèche', Math.round(dryMatter * 100), '% du brut')] : []),
      row('K1 (hypothèse fictive)', k1),
      ...Object.entries(composition).flatMap(([element, value]) => [
        row('Teneur totale ' + nutrientLabel[element], value, 'kg/t brute'),
        row('Part disponible après ouverture du bilan ' + element, Math.round(availability[element] * 100), '%'),
      ]),
    ]),
    stage: step('apport-organique', title, 'Reprends le bilan humique signé. Calcule d’abord le rendement sur produit brut, puis la masse et les éléments totaux.',
      fields, 'Déficit de référence ' + f(result.deficitKg) + ' kg ; rendement ' + f(result.yieldKg) +
      ' kg/kg brut ; dose ' + f(result.productKg) + ' kg. La part disponible après ouverture du bilan se calcule séparément. ' +
      'Un bilan positif est compatible avec une impasse de compensation. Vérifie la charge P et K avant de valider la logistique.',
      ['J’ai distingué produit brut, matière sèche et MO sèche.', 'J’ai justifié la décision avec les contraintes d’épandage et les autres éléments apportés.']),
  };
}

const nPostLabels = {
  residualGoal: 'Reliquat final cible', initial: 'Reliquat à l’ouverture', soil: 'Minéralisation de la MO du sol',
  residue: 'Résidus du précédent (effet net)', oldOrganic: 'Minéralisation résiduelle des anciens apports',
  intermediate: 'Couvert (effet net)', grassland: 'Retournement de prairie (effet résiduel)',
  irrigation: 'Azote minéral fourni par l’eau',
};

function nitrogen(area, culture, inputs, organicData, product) {
  const uptake = culture.yieldTHa * culture.uptakeKgT;
  const recent = organicData.elements.N.available * 10_000 / area;
  const result = nitrogenBalance({ ...inputs, uptake, recent });
  const unitFactor = product.composition.N * product.availability.N * 10 / area;
  const doseFactors = report('positive-difference', 'n-need', 'n-supply');
  const title = 'Bilan prévisionnel azoté';
  return {
    result,
    document: group(title, [
      row('Culture et stade', culture.name + ' · ' + culture.stage),
      row('Rendement visé', culture.yieldTHa, 't/ha'),
      row('Absorption par tonne de rendement (hypothèse)', culture.uptakeKgT, 'kg N/t'),
      ...Object.entries(nPostLabels).map(([id, label]) => row(label, inputs[id], 'kg N/ha')),
      row('Chronologie des postes', 'L’ancien apport, les résidus, le couvert et l’effet prairie sont nets après l’ouverture. Ils n’incluent ni le reliquat mesuré ni l’apport organique en projet.'),
      row('Engrais de complément', inputs.fertilizer.label + ' · disponibilité de 100 % dans le modèle'),
    ]),
    stage: step('azote', title, 'Raisonne entre l’ouverture du bilan et la récolte. L’étape précédente fournit la masse brute de l’apport organique en projet.',
      [n('n-need', 'Besoin avec reliquat final', result.need, 'kg N/ha', 'Absorption sur le rendement visé + reliquat final.'),
      n('n-recent', 'Azote disponible de l’amendement', recent, 'kg N/ha', 'Convertis à l’hectare et applique la disponibilité.',
        report('product', 'organic-product', unitFactor)),
      n('n-supply', 'Fournitures nettes totales', result.supply, 'kg N/ha', 'Additionne les postes du cas avec leur signe.',
        { minimum: -Infinity, ...report('sum', 'n-recent', result.supply - recent) }),
      n('n-dose', 'Complément disponible requis', result.doseKgHa, 'kg N/ha', 'Si les fournitures couvrent les besoins, le complément vaut zéro.', doseFactors),
      n('n-surplus', 'Excédent prévisionnel', result.surplusKgHa, 'kg N/ha', 'Vérifie le sens de l’écart.',
        report('positive-difference', 'n-supply', 'n-need')),
      n('n-fertilizer', 'Masse commerciale de complément sur la parcelle',
        productQuantity(result.doseKgHa * area / 10_000, inputs.fertilizer.fraction), kgPlot,
        'Passe à la parcelle puis divise par la fraction de N.', report('product', 'n-dose', area / 10_000 / inputs.fertilizer.fraction)),
      writing('n-plan', 'Fractionnement du complément et vérification', 'Relie les dates à l’absorption, au temps et au risque de transfert.')],
      'Besoin ' + f(result.need) + ' kg N/ha. Fournitures ' + f(result.supply) + ', dont ' + f(recent) +
      ' pour l’amendement projeté. Complément ' + f(result.doseKgHa) + ', excédent ' + f(result.surplusKgHa) +
      '. Contrôle la fourniture attendue et les conditions réelles d’intervention avant d’épandre.',
      ['Je rattache chaque poste à la période de bilan et je le compte une fois.', 'Je justifie les dates des apports par l’absorption et le risque de pertes.']),
  };
}

function phosphorusPotassium(area, values, product, contributions, soil) {
  const title = 'Fertilisation phosphatée et potassique';
  const nutrients = [
    ['p', 'P₂O₅', values.phosphorus, 'P'],
    ['k', 'K₂O', values.potassium, 'K'],
  ];
  const fields = [];
  const labels = [];
  const remaining = {};
  const data = [
    row('Mode de raisonnement', 'Grille fictive inspirée des principes d’exigence, d’historique et d’exportations. Une dose de référence est donnée avant déduction du produit en projet.'),
    row('Masse de terre fine dans le volume analysé', soil.stock.fineMassT, 't'),
  ];
  for (const [id, label, objective, element] of nutrients) {
    const availableKgHa = contributions[element].available * 10_000 / area;
    const resulta = pkBalance({ referenceDoseKgHa: objective.referenceDoseKgHa, availableKgHa });
    remaining[element] = resulta.remainingKgHa;
    const factor = product.composition[element] * product.availability[element] * 10 / area;
    data.push(row('Exportations attendues ' + label, objective.exportsKgHa, kgHa),
      row('Coefficient de la grille fictive ' + label + ' retenu selon analyse, exigence et historique', objective.ratio));
    fields.push(
      choice(id + '-band', 'Position analytique ' + label, objective.band, relativeBand, 'Vérifie que la méthode de la mesure et celle du repère concordent.'),
      n(id + '-target', 'Dose de référence ' + label, objective.referenceDoseKgHa, kgHa, 'Exportations × coefficient du cas.'),
      n(id + '-available', 'Crédit de l’amendement ' + label, availableKgHa, kgHa,
        'Utilise la masse retenue et la seule fraction disponible.', report('product', 'organic-product', factor)),
      n(id + '-remain', 'Complément ' + label, resulta.remainingKgHa, kgHa, 'Écarte les compléments négatifs.',
        report('positive-difference', id + '-target', id + '-available')),
      n(id + '-excess', 'Excédent ' + label, resulta.surplusKgHa, kgHa, 'Différence positive dans l’autre sens.',
        report('positive-difference', id + '-available', id + '-target')));
    labels.push(label + ' : crédit ' + f(availableKgHa) + ', complément ' + f(resulta.remainingKgHa) + ', excédent ' + f(resulta.surplusKgHa) + ' kg/ha.');
  }
  data.push(row('Produit composé à évaluer', '8-12-24 (pourcentages de N, P₂O₅, K₂O sur produit), disponibilité intégrale dans ce cas.'));
  const compoundKgHa = productQuantity(remaining.K, 0.24);
  fields.push(n('npk-compound', 'Masse de 8-12-24 si l’objectif est de couvrir K₂O', compoundKgHa, kgHa,
    'Le produit contient 24 % de K₂O.', report('product', 'k-remain', 1 / 0.24)),
  n('npk-p', 'P₂O₅ ajouté par ce produit', compoundKgHa * 0.12, kgHa, 'Applique la teneur de 12 %.',
    report('product', 'npk-compound', 0.12)),
  n('npk-n', 'N ajouté par ce produit', compoundKgHa * 0.08, kgHa, 'Applique la teneur de 8 %.',
    report('product', 'npk-compound', 0.08)),
  writing('npk-choice', 'Choix argumenté de produit', 'Compare N et P₂O₅ livrés à leurs compléments. Indique l’ajustement du programme N.'));
  return {
    remaining,
    document: group(title, data),
    stage: step('phosphopotasse', title, 'Lis le bulletin, puis utilise la grille du cas. La masse de terre renseigne le contexte analytique ; la grille donne le calcul de dose.',
      fields, labels.join(' ') + ' La dose qui couvre K₂O avec le composé ajoute ' + f(compoundKgHa * 0.12) + ' kg P₂O₅/ha et ' +
      f(compoundKgHa * 0.08) + ' kg N/ha. Si un de ces flux dépasse le complément, comparer avec un produit simple. Ajuster le complément N si le composé est retenu.',
      ['J’ai comparé les teneurs sur les mêmes bases.', 'Je contrôle le risque d’excédent pour chacun des éléments livrés par un produit composé.']),
  };
}

function hydrology(area, culture, inputs, texture) {
  const { ru, rfu } = waterReserve(inputs.horizons, inputs.readilyAvailableFraction);
  const days = inputs.days.map(day => ({ ...day, demand: cropDemand(day.referenceMm, culture.coefficient) }));
  const initialStock = Math.max(0, ru - inputs.initialDepletionMm);
  const result = waterBalance({ ru, rfu, initialStock, days });
  const title = 'Réserve et bilan hydrique journalier';
  const data = [
    row('Texture de l’horizon de surface (déterminée au diagnostic)', texture.label),
    row('Part de réserve facilement utilisable, hypothèse', Math.round(inputs.readilyAvailableFraction * 100), '%'),
    row('Déficit initial par rapport à la capacité au champ', inputs.initialDepletionMm, 'mm'),
    row('Coefficient cultural retenu', culture.coefficient, 'BLE–CIVAM 2011 p. ' + culture.referencePage),
    row('Profondeur racinaire observée dans le cas', culture.exploredCm, 'cm'),
    ...inputs.horizons.flatMap(({ mmPerCm, fineVolume, exploredCm }, index) => [
      row('Horizon ' + (index + 1) + ' · coefficient de RU', mmPerCm, 'mm/cm de terre fine'),
      row('Horizon ' + (index + 1) + ' · volume de terre fine', Math.round(fineVolume * 100), '%'),
      row('Horizon ' + (index + 1) + ' · épaisseur explorée', exploredCm, 'cm'),
    ]),
  ];
  const fields = [
    n('water-ru', 'Réserve utile', ru, 'mm', 'Additionne les contributions des horizons prospectés.'),
    n('water-rfu', 'Réserve facilement utilisable', rfu, 'mm', 'Applique la fraction à la RU.',
      report('product', 'water-ru', inputs.readilyAvailableFraction)),
    n('water-initial', 'Stock initial', initialStock, 'mm', 'Soustrais le déficit initial à la RU.',
      report('positive-difference', 'water-ru', inputs.initialDepletionMm)),
  ];
  days.forEach(({ referenceMm, rainfall, effectiveRain, irrigationNet, demand }, index) => {
    const day = index + 1;
    const entry = result.entries[index];
    const previous = index ? 'water-stock-' + index : 'water-initial';
    const incoming = effectiveRain + irrigationNet;
    data.push(row('J' + day + ' · ETP / pluie / pluie efficace / irrigation nette',
      [referenceMm, rainfall, effectiveRain, irrigationNet].map(f).join(' / '), 'mm'));
    fields.push(
      n('water-demand-' + day, 'J' + day + ' · Demande culturale', demand, 'mm', 'ETP × Kc.'),
      n('water-drain-' + day, 'J' + day + ' · Drainage modélisé', entry.drainage, 'mm', 'L’excès au-dessus de la RU draine.',
        report('overflow', previous, incoming, 'water-ru')),
      n('water-stock-' + day, 'J' + day + ' · Stock final', entry.stock, 'mm', 'Ajoute les entrées, plafonne à RU, puis retire la demande sans passer sous zéro.',
        report('water-stock', previous, incoming, 'water-ru', 'water-demand-' + day)));
  });
  const last = 'water-stock-' + days.length;
  fields.push(n('water-net', 'Dose nette pour le retour à la capacité au champ', result.deficit, 'mm', 'RU moins le dernier stock.',
    report('positive-difference', 'water-ru', last)));
  fields.push(n('water-net-volume', 'Volume net sur la parcelle', result.deficit * area / 1000, 'm³',
    '1 mm = 1 L par m².', report('product', 'water-net', area / 1000)));
  return {
    ru, rfu, result,
    document: group(title, data),
    stage: step('eau', title,
      'Modèle à stock disponible. Les entrées arrivent avant la consommation. La part au-delà de RU est drainée. Si le stock tombe à zéro, le manque reste non satisfait. L’objectif de recharge est imposé pour le calcul.',
      fields, 'RU ' + f(ru) + ' mm, RFU ' + f(rfu) + ' mm. ' + result.entries.map((entry, index) =>
        'J' + (index + 1) + ' : stock ' + f(entry.stock) + ', drainage ' + f(entry.drainage) + ', demande non satisfaite ' + f(entry.unmet) + ' mm.').join(' ') +
      ' Déficit final ' + f(result.deficit) + ' mm. ' + (result.deficit >= rfu ? 'Le seuil du cas est atteint.' : 'Le seuil du cas reste au-delà du déficit final.')),
  };
}

function irrigation(area, water, inputs) {
  const { efficiency, densityM2, nominalLh, sourceCapacityLh, availableHours } = inputs;
  const count = Math.ceil(area / densityM2);
  const dose = irrigationDose(water.result.deficit, efficiency, area);
  const runtime = irrigationRuntime(dose.grossMm, area, count, nominalLh);
  const perSector = Math.floor(sourceCapacityLh / nominalLh);
  const sectors = Math.ceil(count / perSector);
  const hoursPerSector = runtime.hours;
  // Secteurs de même densité. Le volume à distribuer suit la surface desservie.
  const totalHours = hoursPerSector * sectors;
  const title = 'Dimensionnement et plan d’irrigation';
  return {
    dose, runtime, totalHours, sectors,
    document: group(title, [
      row('Technologie à tester', 'Goutte-à-goutte avec filtration, dans un scénario fictif sans vérification hydraulique des conduites'),
      row('Surface cultivée de référence', area, 'm²'),
      row('Surface desservie nominale par goutteur', densityM2, 'm²'),
      row('Débit nominal par goutteur', nominalLh, 'L/h'),
      row('Capacité disponible', sourceCapacityLh, 'L/h'),
      row('Efficience de distribution', Math.round(efficiency * 100), '%'),
      row('Fenêtre quotidienne disponible', availableHours, 'h'),
    ]),
    stage: step('irrigation', title, 'Calcule sur la surface cultivée totale. Si nécessaire, répartis en secteurs de densité égale et fais-les tourner successivement.',
      [n('irrigation-emitters', 'Nombre de goutteurs actifs au total', count, 'goutteurs', 'Arrondis le nombre d’équipements à l’entier supérieur.', { decimals: 0 }),
      n('irrigation-rate', 'Débit si tout fonctionne en même temps', runtime.rate, 'L/h', 'Nombre de goutteurs × débit unitaire.',
        report('product', 'irrigation-emitters', nominalLh)),
      n('irrigation-mm-hour', 'Pluviométrie équivalente moyenne', runtime.mmPerHour, 'mm/h', 'L/h divisés par la surface en m².',
        report('product', 'irrigation-rate', 1 / area)),
      n('irrigation-gross', 'Dose brute', dose.grossMm, 'mm', 'Divise la dose nette par l’efficience.',
        report('product', 'water-net', 1 / efficiency)),
      n('irrigation-volume', 'Volume brut total', dose.volumeM3, 'm³', 'Multiplie par la surface, puis convertis les litres.',
        report('product', 'irrigation-gross', area / 1000)),
      n('irrigation-runtime', 'Durée pour un secteur de même densité', hoursPerSector, 'h', 'Volume en litres ÷ débit du secteur en L/h.',
        report('ratio', 'irrigation-volume', 'irrigation-rate', 1000)),
      n('irrigation-sectors', 'Nombre minimal de secteurs', sectors, 'secteurs',
        'Détermine le nombre entier de goutteurs que l’alimentation peut servir ensemble.',
        { decimals: 0, ...report('ceil-ratio', 'irrigation-emitters', perSector) }),
      n('irrigation-total-time', 'Durée totale pour des secteurs successifs', totalHours, 'h', 'Additionne le temps nécessaire à chaque secteur.',
        report('product', 'irrigation-runtime', 'irrigation-sectors')),
      writing('irrigation-calendar', 'Vérifier et programmer les tours', 'Compare avec la fenêtre disponible. Précise une mesure de terrain.')],
      f(count) + ' goutteurs, ' + f(runtime.rate) + ' L/h au total. Dose brute ' + f(dose.grossMm) + ' mm pour ' + f(dose.volumeM3) +
      ' m³. ' + sectors + ' secteur(s), ' + f(hoursPerSector) + ' h par secteur et ' + f(totalHours) + ' h au total. ' +
      (totalHours > availableHours ? 'La fenêtre annoncée est insuffisante. Revoir la succession des tours et la date, ou qualifier une autre configuration.' :
        'La combinaison débit–fenêtre est compatible selon le modèle. Vérifier la pression et l’uniformité sur site.'),
      ['Je vérifie le débit disponible à la pression de service.', 'Je tiens compte du vent ou du bulbe humide et de la fenêtre d’intervention.']),
  };
}

export function buildInterventionDiagnostic(scenario, level, random) {
  const original = buildDiagnostic(scenario, level);
  const soil = deriveSoilScenario(scenario);
  const inputs = buildInterventionInputs(scenario, soil, level, random);
  const area = soil.stock.areaM2;
  const basic = basing(area, inputs.bases);
  const amendment = organic(area, soil.balance.balanceKg, inputs.organic, level);
  const nPlan = nitrogen(area, inputs.culture, inputs.nitrogen, amendment, inputs.organic);
  const pk = phosphorusPotassium(area, inputs, inputs.organic, amendment.elements, soil);
  const hydric = hydrology(area, inputs.culture, inputs.water, soil.texture);
  const network = irrigation(area, hydric, inputs.irrigation);
  const parts = [basic, amendment, nPlan, pk, hydric, network];
  const plan = step('plan', 'Plan d’intervention et vérifications',
    'Organise les résultats antérieurs dans l’ordre où ils pourraient être mis en œuvre. Pour chaque décision donne un objectif, une quantité, une date ou condition, et un contrôle.',
    [writing('plan-soil', 'Diagnostic et objectifs prioritaires', 'Présente la situation initiale, les limites du bulletin et les points à vérifier au profil.'),
      writing('plan-amendments', 'Plan d’apports et stratégie NPK', 'Précise amendements, masses, N–P₂O₅–K₂O apportés, compléments, calendrier et conditions.'),
      writing('plan-water', 'Plan d’irrigation et contrôles', 'Indique besoins, volume, matériel, secteurs, fenêtres et observations à prévoir.')],
    'Plan de référence : pH eau initial ' + f(scenario.chemistry.phWater) + ', texture ' + soil.texture.label +
    '. Étudier ' + f(basic.result.productKg) + ' kg d’amendement basique et ' + f(amendment.result.productKg) + ' kg brut d’amendement organique, qui apportent ' +
    f(amendment.elements.N.total) + ' kg N, ' + f(amendment.elements.P.total) + ' kg P₂O₅ et ' + f(amendment.elements.K.total) +
    ' kg K₂O au total sur la parcelle. Les compléments de référence sont de ' + f(nPlan.result.doseKgHa) + ' kg N/ha, ' + f(pk.remaining.P) +
    ' kg P₂O₅/ha et ' + f(pk.remaining.K) + ' kg K₂O/ha. Vérifier portance et maturité des produits avant les apports ; positionner le complément N avec la culture. ' +
    'À partir de ' + f(hydric.result.deficit) + ' mm de déficit, le volume brut pour une recharge complète vaut ' + f(network.dose.volumeM3) + ' m³. ' +
    'Le goutte-à-goutte testé mobilise ' + network.sectors + ' secteur(s) pendant ' + f(network.totalHours) + ' h en tout. ' +
    'Contrôler le seuil, les débits réels et les conditions d’application avant de programmer.',
    ['Je relie chaque objectif à une donnée ou à une hypothèse identifiée.', 'Je distingue les apports totaux et les crédits disponibles.',
      'Je prévois un contrôle terrain et des dates conditionnelles.', 'Je vérifie la compatibilité des horaires et capacités.']);
  plan.summary = [
    row('Situation analysée', 'pH eau ' + f(scenario.chemistry.phWater) + ', ' + soil.texture.label + ', ' + f(area) + ' m²'),
    row('Culture et objectif', inputs.culture.name + ', ' + inputs.culture.stage + ', ' + f(inputs.culture.yieldTHa) + ' t/ha'),
    row('Amendement basique', f(basic.result.productKg) + ' kg · vérifier portance, délai de réaction et besoin de fractionner'),
    row('Produit organique', f(amendment.result.productKg) + ' kg brut · ' + inputs.organic.label + ' · confirmer la maturité du lot'),
    row('Apports totaux sur la parcelle', Object.entries(amendment.elements).map(([element, value]) =>
      nutrientLabel[element] + ' : ' + f(value.total) + ' kg').join(' ; ')),
    row('Compléments N–P₂O₅–K₂O par hectare', [nPlan.result.doseKgHa, pk.remaining.P, pk.remaining.K].map(f).join(' / '), 'kg/ha'),
    row('Réservoir exploité', 'RU ' + f(hydric.ru) + ' mm ; RFU ' + f(hydric.rfu) + ' mm'),
    row('Recharge complète du cas', f(hydric.result.deficit) + ' mm nets ; ' + f(network.dose.volumeM3) + ' m³ bruts'),
    row('Dimensionnement testé', 'Goutte-à-goutte, ' + network.sectors + ' secteur(s), ' + f(network.totalHours) + ' h cumulées'),
    row('Fenêtre et contrôle', f(inputs.irrigation.availableHours) + ' h disponibles. Vérifier humidité du profil, uniformité et pression en service.'),
  ];
  return {
    scenario: { ...scenario, interventions: inputs },
    bulletin: [...original.bulletin, ...parts.map(part => part.document)],
    steps: [...original.steps, ...parts.map(part => part.stage), plan],
    plan: {
      initial: { ph: scenario.chemistry.phWater, texture: soil.texture.label, area },
      baseKg: basic.result.productKg, organicKg: amendment.result.productKg, organicElements: amendment.elements,
      nitrogenKgHa: nPlan.result.doseKgHa, phosphorusKgHa: pk.remaining.P, potassiumKgHa: pk.remaining.K,
      ru: hydric.ru, rfu: hydric.rfu, netMm: hydric.result.deficit, grossM3: network.dose.volumeM3,
      sectors: network.sectors, hours: network.totalHours,
    },
  };
}
