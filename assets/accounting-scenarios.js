import { invoiceAmounts, roundRatio } from './accounting-model.js';
import { buildPeriod } from './accounting-period.js';
import { randomFor } from './accounting-random.js';
import { annualFamily, annualVersion } from './accounting-catalog.js';
export const farmTypes = [
  { id: 'maraichage', type: 'Maraîchage', name: 'Les Jardins de la Sagne Claire', product: 'caisses de légumes', stored: 'soupes en bocaux', equipment: 'laveuse à légumes' },
  { id: 'petits-fruits', type: 'Petits fruits', name: 'Les Baies du Puy des Sources', product: 'barquettes de baies', stored: 'coulis pasteurisés', equipment: 'tamiseuse' },
  { id: 'arboriculture', type: 'Arboriculture', name: 'Le Verger des Roches Bleues', product: 'plateaux de pommes', stored: 'jus en bouteilles', equipment: 'pressoir' },
  { id: 'vegetal-diversifie', type: 'Productions végétales diversifiées', name: 'La Ferme des Deux Crêtes', product: 'lots de légumes secs', stored: 'farine conditionnée', equipment: 'trieur à grains' },
];

export const vatAssumptions = 'Les factures taxables du scénario portent sur des biens livrés et facturés le même jour, sans acompte. La TVA est exigible à la livraison. Le droit à déduction est intégral et les factures sont détenues à cette date. Applique les taux fournis et arrondis la TVA de chaque facture au centime.';
export const periodAssumptions = [
  'Entreprise individuelle. Exercice civil. Une opération au comptant peut être enregistrée directement en banque. Les montants sont en euros.',
  vatAssumptions,
  'La liquidation annuelle unique est une convention de l’exercice. Aucun report antérieur ni remboursement de crédit demandé.',
  'Inventaire intermittent. Les coûts unitaires d’acquisition ou de production sont fournis, hors TVA récupérable et sans dépréciation.',
  'Amortissement linéaire en 30/360 inclusif, à compter de la mise en service. Le 31 et le dernier jour de février valent jour 30. Les cumuls sont arrondis au centime.',
  'Les échéances fournies couvrent les intérêts de l’exercice. À la clôture, le solde éventuel du compte de l’exploitant est viré au capital individuel.',
];

export const euros = number => Math.round(number * 100);
export const dateText = date => date.split('-').reverse().join('/');
export const periodIn = year => ({ start: `${year}-01-01`, end: `${year}-12-31` });
export const piece = (period, day, id, kind, label, details) => ({
  id, date: period.start.slice(0, 5) + day, reference: id.toUpperCase(), kind, label, ...details,
});
export const bank = amount => ({ id: 'solde-banque', account: '512', label: 'Avoir en banque', document: 'Relevé de banque', amount });

function stock(id, label, kind, unitCost, initial, final) {
  return { id, label, kind, initial: { quantity: initial, unitCost }, final: { quantity: final, unitCost } };
}

export function suppliesStock(unitCost, initial, final) {
  return stock('intrants', 'Lots d’engrais et amendements', 'supplies', unitCost, initial, final);
}

export function productsStock(label, unitCost, initial, final) {
  return stock('produits', label, 'products', unitCost, initial, final);
}

export function annualScenario(farm, random, level) {
  const year = random.pick([2029, 2030, 2031, 2032]);
  const period = periodIn(year);
  const make = (...args) => piece(period, ...args);
  const draw = (min, max) => euros(random.int(min, max)) + (level ? random.int(0, 99) : 0);
  const opening = [bank(draw(18000, 28000))];
  if (level) opening.push(
    { id: 'solde-caisse', account: '53', label: 'Espèces en caisse', amount: draw(80, 450), document: 'Inventaire de caisse' },
    { id: 'ancien-client', account: '411', label: 'Créance sur une vente antérieure', amount: draw(350, 1100), document: 'Facture antérieure OU-CL' },
    { id: 'ancien-fournisseur', account: '401', label: 'Dette envers un fournisseur', amount: draw(250, 800), document: 'Facture antérieure OU-FR' },
  );
  if (level === 2) opening.push({
    id: 'ancien-pret', account: '164', label: 'Capital restant dû sur le prêt antérieur', amount: draw(2700, 4800), document: 'Échéancier antérieur OU-PR',
  });
  const supply = suppliesStock(draw(22, 38), random.int(0, 16), random.int(0, 19));
  const stocks = [supply];
  if (level) stocks.push(productsStock(farm.stored, draw(3, 8), random.int(0, 120), random.int(0, 160)));
  const existingAssets = [{ id: 'parcelle', label: 'Parcelle agricole nue, durée d’utilisation non limitée', account: '211', gross: draw(9000, 18000) }];
  if (level) existingAssets.push({
    id: 'ancien-materiel', label: 'Balance de conditionnement', account: '215', gross: draw(1900, 3100),
    serviceDate: `${year - (level === 2 ? 2 : 1)}-01-01`, residual: 0, years: 5,
  });

  const equipmentDay = level ? '05-01' : '01-01';
  const equipment = make(equipmentDay, 'im-1', 'asset', farm.equipment, {
    account: '215', net: draw(3100, 6300), fees: level ? draw(100, 350) : 0, rate: 2000, immediate: level === 0,
    serviceDate: `${year}-${level === 2 ? '07-01' : equipmentDay}`, years: level ? random.int(4, 7) : 5,
    residual: level === 2 ? draw(180, 400) : 0,
  });
  const purchase = make('02-12', 'ac-1', 'purchase', 'Achat d’engrais et amendements', {
    account: '60111', net: random.int(22, 90) * supply.final.unitCost, rate: 2000, immediate: level === 0,
  });
  const sale = make('07-10', 've-1', 'sale', `Livraison de ${farm.product}`, {
    net: draw(2600, 6200), rate: 550, immediate: false,
  });
  const saleTotal = invoiceAmounts(sale.net, sale.rate).total;
  const operations = [equipment, purchase, sale, make('08-08', 'bq-cl1', 'settlement', 'Encaissement rattaché à VE-1', {
    of: sale.id, amount: level ? roundRatio(saleTotal, 3, 5) : saleTotal,
  })];
  if (level) {
    const loan = make('04-18', 'pr-1', 'loan', 'Versement du prêt pour le matériel IM-1', { amount: draw(2000, 2900), of: equipment.id });
    operations.push(loan,
      make('03-05', 'bq-fr1', 'settlement', 'Paiement partiel de AC-1', {
        of: purchase.id, amount: roundRatio(invoiceAmounts(purchase.net, purchase.rate).total, 1, 2),
      }),
      make('06-09', 'bq-im1', 'settlement', 'Virement pour IM-1', {
        of: equipment.id, amount: invoiceAmounts(equipment.net + equipment.fees, equipment.rate).total,
      }),
      make('09-22', 've-2', 'sale', `Vente de ${farm.stored} réglée par carte`, { net: draw(570, 2300), rate: 550, immediate: true }),
      make('11-03', 'bq-pr1', 'instalment', 'Échéance prévue au contrat PR-1', {
        of: loan.id, principal: draw(350, 650), interest: draw(40, 100),
      }));
  }
  if (level === 2) operations.push(
    make('01-24', 'bq-ap', 'contribution', 'Apport de fonds personnels sur le compte de l’exploitation', { amount: draw(900, 1300) }),
    make('04-02', 'bq-ou-fr', 'settlement', 'Paiement de la dette antérieure OU-FR', { of: 'ancien-fournisseur', amount: opening[3].amount }),
    make('12-03', 'bq-ou-pr', 'instalment', 'Échéance prévue au contrat antérieur OU-PR', { of: 'ancien-pret', principal: draw(450, 800), interest: draw(70, 130) }),
    make('12-14', 'bq-prel', 'withdrawal', 'Virement du compte professionnel vers le compte privé', { amount: draw(130, 430) }),
  );

  operations.sort((left, right) => left.date.localeCompare(right.date));
  return { farm, period, hypotheses: periodAssumptions, opening, stocks, existingAssets, operations };
}

export function generateAnnualCase(seed, level = 0, type = farmTypes[0].id, version = annualVersion) {
  const farm = farmTypes.find(item => item.id === type);
  if (!farm || !Number.isInteger(seed) || seed < 0 || seed > 0xffffffff ||
      ![0, 1, 2].includes(level) || version !== annualVersion) throw new RangeError('Paramètres de cas non pris en charge');
  const random = randomFor(`${annualFamily}/${version}/${seed}/${level}/${type}`);
  const scenario = annualScenario(farm, random, level);
  return { family: annualFamily, seed, version, level, type, scenario, solution: buildPeriod(scenario) };
}
