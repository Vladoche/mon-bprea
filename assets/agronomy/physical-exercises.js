import { BATTANCE_CLASSES, battanceIndex, groupGranulometry } from './calculations.js';
import { classifyTexture, TEXTURE_CLASSES } from './texture.js';
import { choice, formatValue as f, formula, group, numberField as n, row, step, writing } from './schema.js';
import { generateSoilScenario } from './scenario.js';

const percent = { conversions: [0.01, 100], maximum: 100 };

const single = (bulletin, stage) => ({ bulletin, steps: [stage] });

export function grainExercise(random, level) {
  const scenario = generateSoilScenario(random, level);
  const source = scenario.granulometry;
  const fractions = groupGranulometry(source);
  const advanced = level === 'advanced';
  const basics = level === 'fundamentals';
  const rows = [
    row('Argile', source.clay, '%'), row('Limons fins', source.fineSilt, '%'),
    row('Limons grossiers', source.coarseSilt, '%'), row('Sables fins', advanced ? 'À retrouver' : source.fineSand, advanced ? undefined : '%'),
    row('Sables grossiers', source.coarseSand, '%'),
  ];
  if (!basics) {
    rows.push(row('Base des 5 fractions', 'Terre fine'));
    rows.push(row('Éléments grossiers · part massique du sol sec', 100 - (scenario.soil.fineMassPercent ?? 95), '% du sol total'));
  }
  const fields = [n('silt-total', 'Limons totaux', fractions.silt, '%', 'Additionne limons fins et grossiers.', percent)];
  if (advanced) {
    fields.push(n('fine-sand', 'Sables fins', source.fineSand, '%', 'Le total des fractions de terre fine vaut 100 %.',
      { ...percent, follow: formula('difference', 100, source.clay, source.coarseSand, 'silt-total') }));
  }
  fields.push(n('sand-total', 'Sables totaux', fractions.sand, '%', 'Le sable regroupe ses deux fractions.',
    { ...percent, follow: formula('difference', 100, source.clay, 'silt-total') }));
  if (!basics) fields.push(writing('separate-basis', 'Pourquoi la teneur en éléments grossiers ne s’ajoute-t-elle pas au total ?', 'Compare les deux bases.'));

  return single([group('Granulométrie fictive', rows)], step('practice', 'Regrouper et contrôler les fractions',
    advanced ? 'Complète la ligne manquante et justifie la base de calcul.' : 'Regroupe les fractions fines et grossières de la terre fine.', fields,
    `Limons : ${f(source.fineSilt)} + ${f(source.coarseSilt)} = ${f(fractions.silt)} %. Sables : ${f(source.fineSand)} + ${f(source.coarseSand)} = ${f(fractions.sand)} %. Avec ${f(fractions.clay)} % d’argile, le total vaut 100 %. Si un bulletin annonce un écart d’arrondi de 0,5 point au plus, on peut convenir de ramener chaque fraction à 100 × fraction ÷ total déclaré. Les éléments grossiers ont une autre base.`,
    basics ? undefined : ['Je garde un total sur 100 % de terre fine.', 'Je distingue un arrondi signalé d’une incohérence qui demande une vérification.']));
}

const clayBoundary = [5, 12.5, 25, 40, 60];
const siltBoundary = [10, 30, 60];

export function triangleExercise(random, level) {
  let clay = random.int(2, 72);
  let silt = random.int(4, 100 - clay);
  if (level === 'advanced') {
    if (random.int(0, 1)) {
      clay = random.pick(clayBoundary) + random.pick([-0.1, 0, 0.1]);
      silt = random.int(0, Math.floor(100 - clay));
    } else {
      silt = random.pick(siltBoundary) + random.pick([-0.1, 0, 0.1]);
      clay = random.int(3, Math.min(40, Math.floor(100 - silt)));
    }
  }
  const texture = classifyTexture(clay, silt);
  const basics = level === 'fundamentals';
  const fineSilt = Math.floor(silt * random.int(48, 77) / 100);
  const rows = [row('Argile', clay, '%')];
  if (basics) rows.push(row('Limons totaux', silt, '%'));
  else rows.push(row('Limons fins', fineSilt, '%'), row('Limons grossiers', Number((silt - fineSilt).toFixed(2)), '%'));
  const fields = [];
  if (!basics) fields.push(n('silt-total', 'Limons totaux', silt, '%', 'Additionne les deux fractions limoneuses.', percent));
  fields.push(n('sand-total', 'Sables totaux', texture.sand, '%', 'Complète jusqu’à 100 % de terre fine.',
    basics ? percent : { ...percent, follow: formula('difference', 100, clay, 'silt-total') }));
  const textureChoice = choice('texture-class', 'Classe texturale', texture.id, TEXTURE_CLASSES, 'Place les limons en abscisse et l’argile en ordonnée.');
  if (!basics) textureChoice.follow = formula('texture', clay, 'silt-total');
  fields.push(textureChoice);
  if (!basics) fields.push(writing('field-check', 'Une conséquence à vérifier dans le profil ou après pluie', 'Confronte ton hypothèse à la structure et à l’humidité.'));
  return single([group('Terre fine fictive', rows)], step('practice', 'Placer un point dans le triangle',
    'Saisis les pourcentages dans le triangle interactif du cours, puis reporte le résultat.',
    fields, `Avec ${f(clay)} % d’argile et ${f(silt)} % de limons, le sable représente ${f(texture.sand)} %. Classe : ${texture.label}. Sur une frontière, l’application retient la bande supérieure ou la colonne de droite. ${texture.guidance}`,
    basics ? undefined : ['Je mobilise la texture pour formuler une hypothèse.', 'Je vérifie cette hypothèse au regard de la structure, du profil ou du ressuyage.']));
}

export function battanceExercise(random, level) {
  const { granulometry, soil, chemistry } = generateSoilScenario(random, level);
  const { clay, fineSilt, coarseSilt } = granulometry;
  const { moPercent } = soil;
  const phWater = level === 'fundamentals' ? random.int(54, 70) / 10 : random.pick([chemistry.phWater, 7, random.int(71, 84) / 10]);
  const source = { clay, fineSilt, coarseSilt, moPercent, phWater };
  const { index, classification } = battanceIndex(source);
  const rows = [
    row('Argile', clay, '%'), row('Limons fins', fineSilt, '%'), row('Limons grossiers', coarseSilt, '%'),
    row('Sables totaux', 100 - clay - fineSilt - coarseSilt, '%'), row('MO', moPercent, '%'), row('pH eau', phWater),
  ];
  const fields = [
    n('battance-value', 'Indice de battance', index, 'sans unité', 'Utilise les pourcentages et corrige uniquement si pH eau > 7.', { minimum: -2 }),
    choice('battance-tendency', 'Classe du cours', classification.id, BATTANCE_CLASSES, 'Les seuils du cours sont 1,4 et 1,8.'),
  ];
  let extra = '';
  if (level === 'advanced') {
    const otherPh = phWater <= 7 ? random.int(72, 83) / 10 : random.int(56, 70) / 10;
    const second = battanceIndex({ ...source, phWater: otherPh });
    rows.push(row('Comparaison mathématique : second pH eau fictif, autres valeurs identiques', otherPh));
    fields.push(n('second-battance', 'Indice avec le second pH', second.index, 'sans unité', 'Vérifie si la correction alcaline s’applique.', { minimum: -2 }));
    extra = ` Avec pH ${f(otherPh)}, le calcul donne ${f(second.index)}. Cette comparaison illustre la formule et ne simule pas une intervention.`;
  }
  if (level !== 'fundamentals') fields.push(writing('confirm-battance', 'Quelle observation pourrait confirmer une battance de surface ?', 'Compare la terre nue et la terre couverte après une pluie.'));
  const suffix = phWater > 7 ? ` − 0,2 × (${f(phWater)} − 7)` : '';
  return single([group('Variables mesurées sur la terre fine', rows)], step('practice', 'Calculer et contextualiser l’indice',
    'Applique la formule du cours : IB < 1,4 non battant, 1,4 à 1,8 moyennement battant, IB > 1,8 très battant.', fields,
    `(1,5 × ${f(fineSilt)} + 0,75 × ${f(coarseSilt)}) ÷ (${f(clay)} + 10 × ${f(moPercent)})${suffix} = ${f(index)}. La classe est « ${classification.label.toLowerCase()} ».${extra} Observe une éventuelle croûte et l’infiltration. L’indice théorique et le tassement en profondeur renvoient à des phénomènes différents.`,
    level === 'fundamentals' ? undefined : ['Je distingue la valeur calculée de l’état observé.', 'J’utilise la convention du cours, distincte d’un seuil de laboratoire à 2.']));
}
