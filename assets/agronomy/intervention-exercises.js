import { choice, group, option, row, step, writing } from './schema.js';
import { buildInterventionDiagnostic } from './intervention-diagnostic.js';

const scenarios = {
  BAS01: ['bases', ['base-material'], 'Évalue l’intérêt d’un redressement et choisis la famille de produit adaptée.'],
  BAS02: ['bases', ['base-need', 'base-product'], 'Convertis un besoin surfacique en masse commerciale.'],
  BAS03: ['bases', ['base-material', 'base-need', 'base-product', 'base-timing'], 'Compare les deux produits, propose une stratégie de chantier et un contrôle.'],
  HUM02: ['apport-organique', ['organic-deficit', 'organic-yield', 'organic-product'], 'Calcule la dose de compensation à partir du bilan signé fourni.'],
  HUM03: ['apport-organique', null, 'Calcule le produit et les apports totaux, puis discute la stratégie de chantier.'],
  N02: ['azote', ['n-need', 'n-recent', 'n-supply'], 'Calcule le besoin et les fournitures sur la même période.'],
  N03: ['azote', ['n-need', 'n-recent', 'n-supply', 'n-dose', 'n-surplus'], 'Établis le bilan de l’ouverture à la récolte.'],
  N04: ['azote', ['n-dose', 'n-fertilizer', 'n-plan'], 'À partir du besoin et des fournitures indiqués, détermine et fractionne le complément.'],
  PK01: ['phosphopotasse', ['p-band', 'k-band'], 'Mets en relation méthode, concentration et repère du bulletin.'],
  PK02: ['phosphopotasse', ['p-band', 'p-target', 'p-available', 'p-remain', 'p-excess'], 'Raisonne le complément phosphaté avec la grille du cas.'],
  PK03: ['phosphopotasse', ['k-band', 'k-target', 'k-available', 'k-remain', 'k-excess'], 'Raisonne le complément potassique avec la grille du cas.'],
  PK04: ['phosphopotasse', ['k-remain', 'npk-compound', 'npk-p', 'npk-n', 'npk-choice'], 'Compare le composé au besoin résiduel pour chacun des éléments.'],
  HYD01: ['eau', ['water-ru', 'water-rfu'], 'Estime les réserves à partir de la profondeur réellement explorée.'],
  HYD02: ['eau', /water-demand-/, 'Calcule la demande journalière avec l’ETP et le repère cultural du bulletin.'],
  HYD03: ['eau', null, 'Complète les stocks, demandes et drainages jour après jour.'],
  HYD04: ['irrigation', ['irrigation-gross', 'irrigation-volume'], 'Convertis une dose nette fournie en dose et volume bruts.'],
  IRR02: ['irrigation', ['irrigation-emitters', 'irrigation-rate', 'irrigation-mm-hour', 'irrigation-gross', 'irrigation-volume', 'irrigation-runtime'], 'Vérifie les débits et la durée d’arrosage.'],
  IRR03: ['irrigation', null, 'Vérifie la capacité, construis les secteurs et décide si l’arrosage tient dans la fenêtre annoncée.'],
};

const context = {
  bases: [1, 3, 5],
  'apport-organique': [6],
  azote: [6, 7],
  phosphopotasse: [4, 6, 8],
  eau: [9],
  irrigation: [10],
};

const situations = {
  HUM01: [
    ['Le stock est bas et le P du sol élevé. Les apports doivent alimenter lentement le stock sans charger le sol en P.',
      'Un compost mûr analysé avec rendement humique satisfaisant et faible charge P au kg d’humus',
      'Un engrais organique riche en P, choisi sur la seule masse livrée',
      'Un compost jeune choisi sur le seul rapport C/N',
      'Compare la matière organique persistante produite par kg brut et le P livré pour un même objectif de stockage.'],
    ['Un lit de semence de radis est prévu bientôt. Le seul lot végétal est jeune, très actif et sa maturité n’est pas évaluée.',
      'Différer le lot ou choisir un produit mûr compatible avec le semis',
      'Enfouir le lot jeune dans la ligne de semis immédiatement',
      'Supposer une maturité suffisante à cause de sa couleur brune',
      'Un produit jeune peut continuer à consommer de l’oxygène ou immobiliser de l’azote. Vérifie le lot et le calendrier.'],
    ['Une exploitation compare un fumier local et un compost plus sec. Le transport est facturé à la tonne brute.',
      'Comparer coût livré par kg d’humus espéré, capacité de stockage et charges NPK',
      'Comparer seulement le coût brut par tonne',
      'Choisir le K1 le plus élevé quelle que soit la teneur de MO',
      'L’eau augmente la masse transportée et la matière minérale sèche ne constitue pas de MO.'],
  ],
  N01: [
    ['Après incorporation de résidus ligneux, le nitrate diminue rapidement en sol aéré.',
      'Immobilisation microbienne temporaire', 'Dénitrification systématique', 'Fixation symbiotique directe par la culture',
      'Les microorganismes utilisent le carbone des résidus et prélèvent temporairement du N minéral. Vérifie l’humidité et le bilan de période.'],
    ['Une parcelle sans racines actives reçoit plusieurs fortes pluies. Le nitrate baisse en surface et augmente sous la zone racinaire.',
      'Lixiviation du nitrate', 'Volatilisation d’ammoniac', 'Minéralisation de la matière organique',
      'Le nitrate peut suivre l’eau percolante. Il faut vérifier le profil avant de décider s’il est encore accessible.'],
    ['Une parcelle riche en nitrate reste saturée et mal aérée après un épisode pluvieux.',
      'Dénitrification possible dans les microsites pauvres en oxygène', 'Nitrification accélérée par le manque d’oxygène', 'Exportation par récolte',
      'Les organismes dénitrifiants utilisent le nitrate en conditions réductrices. Saturation et carbone disponible favorisent le processus.'],
  ],
  IRR01: [
    ['Semis sur planche étroite, priorité à une humidité régulière de surface. On peut intervenir sans vent et contrôler l’intensité.',
      'Microaspersion uniforme à faible intensité, contrôlée au pluviomètre', 'Un seul goutteur au centre de la planche',
      'Arroseur puissant avec grosses gouttes à forte intensité', 'La couverture de la ligne semée et le respect de l’infiltration priment pendant la levée.'],
    ['Tomate installée sous abri humide, feuillage sensible aux maladies et eau filtrable.',
      'Goutte-à-goutte avec vérification du profil mouillé', 'Aspersion prolongée au coucher du soleil', 'Tuyau poreux choisi sans vérifier débit ni longueur',
      'Le système localisé limite le mouillage du feuillage. Vérifie la filtration et l’humectation sous la ligne.'],
    ['Plusieurs longues planches de plein champ doivent être couvertes. Le vent est fréquent et la pression varie.',
      'Comparer les modèles à la pression réelle et mesurer l’uniformité en conditions représentatives', 'Choisir le plus grand rayon annoncé sans mesures',
      'Déduire le débit réel à partir de la seule vitesse du vent', 'La portée et l’homogénéité dépendent du débit, de la plage de pression, du maillage et du vent.'],
  ],
};

function qualitative(id, level, random) {
  const cases = random.shuffle(situations[id]);
  const count = { fundamentals: 1, application: 2, advanced: 3 }[level];
  const selected = cases.slice(0, count);
  const fields = selected.map((item, index) => {
    const [context, correct, alternative, misconception] = item;
    return choice('decision-' + (index + 1), context, 'correct',
      [option('correct', correct), option('alternative', alternative), option('misconception', misconception)],
      'Repère les conditions déterminantes avant de choisir.');
  });
  if (count > 1) fields.push(writing('verification', 'Quels contrôles avant d’agir ?', 'Propose un contrôle différent pour chaque situation.'));
  return { bulletin: [], steps: [step('analyse', 'Comparer les situations',
    'Pour chaque cas, choisis l’interprétation ou l’action la mieux étayée.', fields, selected.map(item => item[4]).join(' '),
    ['Je justifie chaque décision à partir de la donnée qui la rend possible.', 'Je précise une vérification concrète avant intervention.'])] };
}

export function buildInterventionExercise(id, soil, level, random) {
  if (Object.hasOwn(situations, id)) return qualitative(id, level, random);
  const [stageId, selection, instructions] = scenarios[id];
  const snapshot = buildInterventionDiagnostic(soil, level, random);
  const original = snapshot.steps.find(item => item.id === stageId);
  let fields = original.fields.filter(field => !selection || (Array.isArray(selection) ? selection.includes(field.id) : selection.test(field.id)));
  const provided = [];
  if (stageId === 'apport-organique') provided.push(row('Bilan humique signé', snapshot.steps[4].fields.find(field => field.id === 'humus-balance').expected, 'kg/parcelle'));
  if (stageId === 'azote' || stageId === 'phosphopotasse') provided.push(row('Quantité d’amendement retenue', snapshot.plan.organicKg, 'kg brut/parcelle'));
  if (stageId === 'phosphopotasse') provided.push(row('Surface', snapshot.plan.initial.area, 'm²'));
  if (stageId === 'azote') provided.push(row('Surface', snapshot.plan.initial.area, 'm²'));
  if (stageId === 'irrigation') provided.push(row('Dose nette imposée', snapshot.plan.netMm, 'mm'));
  if (id === 'N04') {
    provided.push(...['n-need', 'n-supply'].map(key => {
      const field = original.fields.find(item => item.id === key);
      return row(field.label, field.expected, field.unit);
    }));
  }
  if (id === 'PK04') {
    for (const key of ['k-target', 'k-available', 'p-remain']) {
      const field = original.fields.find(item => item.id === key);
      provided.push(row(field.label, field.expected, field.unit));
    }
    provided.push(row('Complément azoté résultant du bilan', snapshot.plan.nitrogenKgHa, 'kg N/ha'));
  }
  const suitable = new Set(fields.map(field => field.id));
  fields = fields.map(field => {
    if (!field.follow?.args.some(argument => typeof argument === 'string' && !suitable.has(argument))) return field;
    const { follow: unused, ...standalone } = field;
    return standalone;
  });
  if (level !== 'fundamentals' && !fields.some(field => field.type === 'text')) {
    fields.push(writing('control', 'Donner un contrôle ou une limite', 'Explique quelle observation ou donnée pourrait changer le résultat ou la décision.'));
  }
  return {
    bulletin: [...context[stageId].map(index => snapshot.bulletin[index]), ...(provided.length ? [group('Données reportées', provided)] : [])],
    steps: [{ ...original, instructions, fields }],
  };
}
