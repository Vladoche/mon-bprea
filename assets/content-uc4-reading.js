import { synthesisReadings } from './content-uc4-c-reading.js';

const table = (caption, headers, rows) => `<table><caption>${caption}</caption><thead><tr>${headers.map(title => `<th scope="col">${title}</th>`).join('')}</tr></thead>
  <tbody>${rows.map(([row, ...values]) => `<tr><th scope="row">${row}</th>${values.map(value => `<td>${value}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const steps = (...items) => `<ol>${items.map(item => `<li>${item}</li>`).join('')}</ol>`;
const body = (objective, notions, method, example, errors) => `<p><strong>Objectif.</strong> ${objective}</p>
  <h2>Comprendre la notion</h2>${notions}
  <h2>Appliquer la méthode</h2>${method}
  <h2>Exemple agricole résolu</h2>${example}
  <h2>Erreurs fréquentes</h2><p>${errors}</p>`;

export const accountingReadings = {
  ...synthesisReadings,
  'uc4-achats-ventes-credit': body(
    'Saisir une facture à terme et son règlement dans deux écritures datées.',
    '<p>La <strong>facture à crédit</strong> établit le prix et la somme due. Dans ce cours, le bien est livré et facturé le même jour. Le montant HT alimente la charge ou le produit, la TVA figure dans son compte et le montant TTC est porté au compte du tiers. L’avis bancaire documente ensuite le paiement ou l’encaissement.</p>',
    steps('Relève la date de livraison et la référence de la facture.', 'Calcule la TVA au taux fourni, puis le TTC.', 'Passe l’écriture de facturation avec le compte du tiers. À la date du règlement, passe une seconde écriture entre ce tiers et la banque.'),
    `<p>Les Jardins du Vallon reçoivent des amendements stockés pour 480 € HT. La TVA de 20 % est intégralement déductible. Le virement a lieu trois semaines après la livraison.</p>
    ${table('Deux écritures pour la même facture', ['Pièce', 'Débit', 'Crédit'], [
      ['Facture du 5 mars', '60111 · 480 € et 44566 · 96 €', '401 · 576 €'],
      ['Avis du 26 mars', '401 · 576 €', '512 · 576 €'],
    ])}<p>Pour une vente à crédit, le 411 est débité du TTC à la livraison. À l’encaissement, le débit de 512 compense le crédit de 411.</p>`,
    'Saisir le virement dans le compte d’achats augmente artificiellement les charges. L’écriture du virement reprend le TTC réglé.'),
  'uc4-creances-dettes': body(
    'Choisir le compte de tiers et calculer ce qui reste à recevoir ou à payer.',
    '<p>Une <strong>créance client</strong> est une somme à recevoir pour une vente réalisée. Une <strong>dette fournisseur</strong> est une somme restant à payer. Dans ces exercices, 411 suit les clients, 401 les fournisseurs courants et 404 les fournisseurs d’immobilisations. La référence de facture permet de justifier le solde de chaque tiers.</p>',
    steps('Relève le TTC de chaque facture à terme.', 'Associe uniquement ses règlements.', 'Calcule le reste par pièce, puis rapproche le total des pièces du solde du compte correspondant.'),
    `<p>Le Verger du Haut Pont vend des fruits pour 1 477 € TTC. Il encaisse 620 € sur cette facture. Il doit aussi 840 € TTC à un fournisseur d’intrants et 2 400 € TTC à un vendeur de matériel. Les factures ont été enregistrées et les deux fournisseurs attendent leur paiement.</p>
    ${table('Situation des tiers après l’encaissement', ['Compte', 'Calcul', 'Solde'], [
      ['411', '1 477 − 620', '857 € débiteur'], ['401', '840 € restant dû', '840 € créditeur'],
      ['404', '2 400 € restant dû', '2 400 € créditeur'],
    ])}`,
    'Compenser ici la créance client avec les dettes masquerait les sommes que chaque tiers doit payer. Les comptes de facturation gardent le TTC.'),
  'uc4-reglements-rapprochement': body(
    'Affecter un ou plusieurs flux de banque à une facture et justifier le montant restant.',
    '<p>Le <strong>rapprochement</strong> rattache un encaissement ou un décaissement à sa pièce. Le <strong>lettrage</strong> peut ensuite matérialiser dans le compte de tiers les correspondances établies. La date de facture, la date d’échéance prévue et la date du mouvement bancaire peuvent être différentes.</p>',
    steps('Relève la pièce et le tiers mentionnés par l’avis bancaire.', 'Contrôle le montant et conserve la référence de la facture sur le justificatif du règlement.', 'Déduis les règlements affectés du TTC. Recherche l’origine d’un mouvement sans pièce avant de l’imputer.'),
    `<p>Une ferme de petits fruits a deux dettes courantes chez le même fournisseur, 960 € pour FF-14 et 780 € pour FF-23. Elle vire 300 €, puis 250 €, au titre de FF-14.</p>
    ${table('État après les deux virements', ['Facture', 'Montant TTC', 'Paiements affectés', 'Reste dû'], [
      ['FF-14', '960 €', '550 €', '410 €'], ['FF-23', '780 €', '0 €', '780 €'],
    ])}<p>Le solde créditeur du 401 pour ce fournisseur est de 1 190 €. Les deux virements débitent le 401 et créditent le 512.</p>`,
    'Le seul montant du virement peut correspondre à plusieurs pièces. Contrôle le tiers et le motif avant de retenir une affectation.'),
  'uc4-ecritures-successives': body(
    'Reporter plusieurs opérations dans le compte intéressé et expliquer son solde.',
    '<p>Le <strong>journal</strong> classe les écritures par date. Le <strong>grand livre</strong> regroupe les lignes du journal par compte et conserve pour chaque mouvement la pièce, la date et la colonne débit ou crédit. Plusieurs factures, encaissements ou paiements peuvent se suivre dans le même compte.</p>',
    steps('Numérote les pièces et vérifie l’équilibre de chaque écriture.', 'Rassemble dans le grand livre toutes les lignes du compte étudié.', 'Totalise séparément débit et crédit. Rapproche le solde des montants encore ouverts sur les pièces.'),
    `<p>La Ferme du Serrelet facture 540 € TTC le 8 août et 312 € TTC le 12 août. Elle encaisse 400 € sur la première le 19. Le grand livre du 411 se complète ainsi.</p>
    ${table('Compte 411 après trois pièces', ['Pièce', 'Débit', 'Crédit', 'Solde débiteur'], [
      ['VE-08', '540 €', '—', '540 €'], ['VE-12', '312 €', '—', '852 €'],
      ['BQ-19', '—', '400 €', '452 €'], ['Totaux', '852 €', '400 €', '452 €'],
    ])}<p>Les justificatifs détaillent 140 € sur VE-08 et 312 € sur VE-12.</p>`,
    'Un nouveau compte de vente lors de l’encaissement ferait apparaître deux produits pour la même livraison. Vérifie aussi qu’une pièce reportée figure une seule fois dans chaque compte.'),
  'uc4-acquisition-frais': body(
    'Évaluer le coût d’entrée et distinguer prix, frais et TVA récupérable.',
    '<p>Une <strong>immobilisation corporelle</strong> sert durablement à l’activité. Son coût d’entrée comprend le prix net des remises et les coûts directement attribuables à la mise en état d’utilisation. La TVA récupérable est suivie séparément. Pour les droits de mutation, honoraires, commissions et frais d’acte liés à l’acquisition, les comptes individuels admettent un choix de méthode. Dans le cas du terrain proposé, ces frais sont incorporés.</p>',
    steps('Identifie le bien, la date de mise en service et les coûts que le cas inclut.', 'Additionne les éléments retenus et calcule la TVA déductible au taux fourni.', 'Débite le compte du bien, puis le 44562 si la taxe est déductible. Crédite le 404 ou la banque selon le mode de règlement.'),
    `<p>Une ferme achète une trémie à 5 400 € HT, avec 300 € HT de transport et de mise en place sur la même facture. À 20 % de TVA intégralement déductible, le journal comporte 5 700 € au débit du 215, 1 140 € au débit du 44562 et 6 840 € au crédit du 404.</p>
    ${table('Terrain nu dans l’hypothèse chiffrée du cours', ['Prix', 'Frais d’acte incorporés', 'Coût sans TVA dans ce cas'], [
      ['16 500 €', '900 €', '17 400 € au 211'],
    ])}<p>La parcelle nue a une durée d’utilisation non limitée dans l’exemple. Une installation distincte peut suivre sa propre durée.</p>`,
    'Une révision d’entretien ordinaire relève des charges. Évite aussi de réutiliser les hypothèses de TVA du terrain pour une autre transaction foncière.'),
  'uc4-apport-emprunt': body(
    'Distinguer le mouvement qui apporte les fonds, l’achat et son éventuel règlement.',
    '<p>Un <strong>apport personnel</strong> est un transfert de fonds privés vers l’exploitation. Dans l’entreprise individuelle du cours, il crédite le 108 en cours d’exercice. L’<strong>emprunt bancaire</strong> crée une dette financière au 164 dès la réception des fonds. L’utilisation d’une somme déjà disponible en banque figure dans l’écriture de règlement du bien.</p>',
    steps('Repère les mouvements de fonds réellement attestés.', 'Enregistre le versement du prêt et, si elle existe, l’entrée d’argent personnel.', 'Enregistre ensuite l’acquisition d’après sa facture et rapproche son paiement.'),
    `<p>Les Baies de la Combe financent une cuve de 4 200 € HT. La TVA est de 840 €, entièrement récupérable. La banque verse 3 000 € de prêt et l’exploitante verse 1 200 € de son compte privé. La cuve est payée directement à la livraison.</p>
    ${table('Financements puis acquisition', ['Pièce', 'Débit', 'Crédit'], [
      ['Contrat et relevé', '512 · 3 000 €', '164 · 3 000 €'], ['Virement personnel', '512 · 1 200 €', '108 · 1 200 €'],
      ['Facture au comptant', '215 · 4 200 € et 44562 · 840 €', '512 · 5 040 €'],
    ])}<p>La banque diminue de 840 € sur ces trois opérations.</p>`,
    'Enregistrer la réception du prêt comme une vente fausse le produit de la période. Quand le prêt est versé en banque, il faut retracer séparément la réception et le paiement.'),
  'uc4-capital-interets': body(
    'Décomposer les échéances fournies et suivre le principal après chaque remboursement.',
    '<p>Le <strong>principal</strong> est la somme empruntée qui reste à rembourser. Les <strong>intérêts</strong> rémunèrent le prêteur. Les échéanciers de ce chapitre donnent directement la part de principal et d’intérêts à chaque date. On suppose les intérêts payés à l’échéance et l’absence de frais ou d’assurance.</p>',
    steps('Relève le capital restant dû avant l’échéance.', 'Additionne principal remboursé et intérêts pour trouver le montant bancaire.', 'Débite 164 du principal et 6611 des intérêts, puis crédite 512 du total. Déduis le seul principal du restant dû.'),
    `<p>La Ferme des Lauriers doit 8 200 € avant sa première échéance. Le contrat indique les mouvements suivants.</p>
    ${table('Échéancier fourni et contrôles', ['Date', 'Principal', 'Intérêts', 'Virement', 'Restant dû'], [
      ['15 juin', '1 100 €', '185 €', '1 285 €', '7 100 €'], ['15 décembre', '1 100 €', '148 €', '1 248 €', '6 000 €'],
    ])}<p>En décembre, le débit de 164 est de 1 100 € et celui de 6611 de 148 €. Le crédit de 512 est de 1 248 €.</p>`,
    'Déduire les intérêts du principal sous-estime la dette restante. Une échéance de ces cas peut comporter un montant différent malgré un principal remboursé identique.'),
  'uc4-dotation-cloture': body(
    'Calculer une dotation linéaire et relier le plan d’amortissement au journal.',
    '<p>La <strong>dotation</strong> mesure la consommation de l’immobilisation pour l’exercice. La base retire la valeur résiduelle retenue du coût d’entrée. Le tableau conserve l’annuité, le cumul et la valeur nette comptable (VNC). Dans les exercices, le prorata inclusif de 30 jours par mois rapporte la première période à 360 jours.</p>',
    steps('Calcule la base et la fraction de l’exercice depuis la mise en service.', 'Calcule et arrondis le cumul théorique au centime, puis déduis le cumul précédent.', 'Passe le débit de 68112 et le crédit de 2815. Soustrais ensuite le cumul de la valeur brute pour obtenir la VNC.'),
    `<p>Un pressoir de 7 200 € sans valeur résiduelle est mis en service le 1er juillet et amorti en six ans. La première période compte 180 jours conventionnels.</p>
    ${table('Première clôture du pressoir', ['Calcul', 'Montant'], [
      ['Annuité pleine · 7 200 ÷ 6', '1 200 €'], ['Dotation · 1 200 × 180 ÷ 360', '600 €'], ['VNC · 7 200 − 600', '6 600 €'],
    ])}<p>Les 600 € sont débités en 68112 et crédités en 2815. Le 215 conserve 7 200 €.</p>`,
    'Créditer le 215 diminuerait directement la valeur brute. La dotation est une écriture sans paiement bancaire.'),
  'uc4-valoriser-stocks': body(
    'Valoriser un relevé d’inventaire avec le coût correspondant à la nature du lot.',
    '<p>Un <strong>stock</strong> est détenu pour être vendu, transformé ou consommé dans la production. Les approvisionnements achetés sont valorisés à leur coût d’acquisition et les produits finis à leur coût de production. Pour des biens fongibles, le coût moyen pondéré ou le premier entré, premier sorti figurent parmi les méthodes du PCG. Les exercices donnent le coût unitaire retenu et supposent l’absence de dépréciation.</p>',
    steps('Classe le lot selon son usage et relève l’unité de mesure inscrite sur la fiche.', 'Vérifie que la quantité et le coût correspondent à la même unité.', 'Multiplie quantité par coût unitaire et totalise les lots du même poste.'),
    `<p>Le 31 décembre, la Ferme des Granges Blanches dispose de 18 sacs d’amendement et de 55 bouteilles de jus prêt à vendre. Une doseuse utilisée plusieurs campagnes est recensée dans les immobilisations.</p>
    ${table('Relevé de stocks', ['Lot', 'Quantité × coût', 'Valeur'], [
      ['Amendement', '18 × 16,50 €', '297 €'], ['Jus', '55 × 2,35 €', '129,25 €'],
      ['Total', '', '426,25 €'],
    ])}`,
    'Le prix de vente d’une bouteille et son coût de production répondent à deux questions différentes. Vérifie aussi une quantité nulle et les conversions entre lots, kilogrammes ou unités.'),
  'uc4-approvisionnements-consommes': body(
    'Calculer la consommation quand une partie des achats reste en stock.',
    '<p>Les <strong>charges consommées</strong> tiennent compte de ce qui était disponible à l’ouverture et de ce qu’il reste à la clôture. L’inventaire intermittent enregistre les achats stockés pendant l’année, puis la variation à la clôture. Pour les approvisionnements, le calcul est stock initial moins stock final.</p>',
    steps('Calcule les achats stockés HT si la TVA est récupérable.', 'Retranche le stock final du stock initial pour trouver la variation signée.', 'Ajoute cette variation aux achats. Contrôle que le montant représente la part consommée pendant la campagne.'),
    `<p>Une exploitation achète 1 740 € HT d’amendements stockés. Elle ouvre avec 220 € en stock et clôture avec 460 €.</p>
    ${table('Consommation des amendements', ['Poste', 'Calcul', 'Valeur'], [
      ['Variation', '220 − 460', '−240 €'], ['Charge consommée', '1 740 − 240', '1 500 €'],
    ])}<p>La hausse de stock diminue la charge consommée de 240 €. Si le stock de clôture était nul, la charge consommée s’élèverait à 1 960 €.</p>`,
    'La règle appliquée aux stocks d’approvisionnements diffère de celle des produits finis. Le crédit net du 6031 en cas d’augmentation traduit la baisse de la charge consommée.'),
  'uc4-stocks-production': body(
    'Interpréter la production stockée et le déstockage au coût de production fourni.',
    '<p>Le <strong>stock de produits finis</strong> contient des biens produits par l’exploitation et prêts à être vendus. Le compte de variation 71355 traduit la <strong>production stockée</strong> ou le déstockage. Il rapproche les stocks initial et final valorisés au coût de production. La vente reste constatée par sa propre facture.</p>',
    steps('Valorise le stock final et le stock initial au coût fourni pour chacun.', 'Calcule stock final moins stock initial.', 'Un résultat positif augmente la production stockée. Une valeur négative traduit une reprise de produits précédemment stockés.'),
    `<p>Une ferme prépare des bocaux de soupe. Le stock passe de 160 bocaux valorisés à 2,10 € à 100 bocaux au même coût. Elle vend également 780 € HT de produits pendant la campagne.</p>
    ${table('Lecture du déstockage', ['Poste', 'Calcul', 'Valeur'], [
      ['Stock initial', '160 × 2,10 €', '336 €'], ['Stock final', '100 × 2,10 €', '210 €'],
      ['Variation des produits finis', '210 − 336', '−126 €'],
    ])}<p>Le compte de variation présente 126 € nets au débit. Le montant des ventes demeure 780 € HT.</p>`,
    'Appliquer le prix de vente aux bocaux restants fausse la valorisation. Sur le tableau, conserve le signe du déstockage.'),
  'uc4-ecritures-stocks': body(
    'Enregistrer les deux écritures d’inventaire et retrouver le solde du stock.',
    '<p>Dans l’<strong>inventaire intermittent</strong>, le compte de stock conserve la valeur issue de l’ouverture jusqu’aux opérations diverses. On annule cette valeur et on constate la valeur de clôture. Le 6031 sert ici aux approvisionnements enregistrés comme matières et fournitures. Le 71355 sert aux produits finis.</p>',
    steps('Annule le stock initial par le crédit du compte de stock et le débit de son compte de variation.', 'Constate le stock final par le débit du compte de stock et le crédit de son compte de variation.', 'Contrôle le solde du stock après les deux mouvements. Une valeur nulle ne crée aucune ligne pour ce mouvement.'),
    `<p>La Ferme du Lac de Pierre passe de 490 € à 660 € d’amendements et de 240 € à 120 € de produits transformés.</p>
    ${table('Écritures à la clôture', ['Objet', 'Débit', 'Crédit'], [
      ['Annuler les amendements initiaux', '6031 · 490 €', '31111 · 490 €'],
      ['Constater les amendements finaux', '31111 · 660 €', '6031 · 660 €'],
      ['Annuler les produits initiaux', '71355 · 240 €', '35513 · 240 €'],
      ['Constater les produits finaux', '35513 · 120 €', '71355 · 120 €'],
    ])}<p>Le 6031 ressort créditeur de 170 € et le 71355 débiteur de 120 €. Avec deux stocks égaux et non nuls, les deux écritures laissent un solde de variation nul.</p>`,
    'Ajouter le stock final sans annuler l’ouverture additionne deux inventaires dans le compte de stock.'),
  'uc4-collectee-deductible': body(
    'Calculer HT, TVA et TTC et identifier le compte de taxe selon la pièce.',
    '<p>La <strong>TVA collectée</strong> est la taxe due sur les ventes taxables. La <strong>TVA déductible</strong> est celle qu’une exploitation peut déduire quand les conditions sont réunies, dont une facture valable et la naissance du droit à déduction. Les exercices supposent la déduction intégrale et donnent le taux de chaque facture.</p>',
    steps('Multiplie le HT par le taux donné et arrondis au centime.', 'Ajoute la TVA au HT. Si seul le TTC est donné, divise par un plus le taux puis calcule la TVA par différence.', 'Suis la taxe dans le compte de TVA approprié et place le TTC dans le compte de tiers ou de règlement.'),
    `<p>Un atelier achète des intrants pour 370 € HT et un équipement pour 2 350 € HT, tous deux à 20 %. Il livre pour 680 € HT de fruits au taux fourni de 5,5 %.</p>
    ${table('Taxe calculée facture par facture', ['Objet', 'TVA', 'TTC', 'Compte de TVA'], [
      ['Intrants', '74 €', '444 €', '44566 au débit'], ['Équipement', '470 €', '2 820 €', '44562 au débit'],
      ['Vente de fruits', '37,40 €', '717,40 €', '44571 au crédit'],
    ])}`,
    'Ajouter une taxe récupérable à la charge ou à la valeur brute surévalue le coût comptable dans ces cas.'),
  'uc4-exigibilite-tva': body(
    'Situer la TVA d’une opération dans le temps selon les faits et les hypothèses données.',
    '<p>Le <strong>fait générateur</strong> désigne l’événement qui réalise les conditions de taxation. L’<strong>exigibilité</strong> fixe quand l’administration peut réclamer la taxe. Pour les livraisons de biens sans acompte des exercices, la livraison et la facture ont lieu le même jour. La déduction suppose aussi une pièce conforme. Pour les prestations de services, l’exigibilité intervient en principe à l’encaissement, avec notamment une option possible pour les débits. Le module exclut les acomptes, ces options et les régularisations spécifiques de ses écritures simulées.</p>',
    steps('Identifie la nature de l’opération et les dates de livraison, facture et règlement.', 'Lis les hypothèses du cas sur l’exigibilité et la déduction.', 'Rattache la taxe à la période concernée, puis traite le règlement selon son propre justificatif.'),
    `<p>Des poires sont livrées et facturées le 19 décembre pour 800 € HT au taux fourni de 5,5 %. Le paiement intégral arrive le 7 janvier.</p>
    ${table('Vente sans acompte', ['Événement', 'Effet'], [
      ['19 décembre', '44 € au crédit de 44571 et 844 € au débit de 411'],
      ['7 janvier', '844 € au débit de 512 et au crédit de 411'],
    ])}<p>La TVA de 44 € figure dans la période de décembre du cas. Un service ordinaire taxable relevant de l’encaissement suivrait sa propre règle.</p>`,
    'La date figurant sur un relevé bancaire est la date du mouvement d’argent. Consulte la nature et les hypothèses de l’opération pour rattacher la TVA.'),
  'uc4-dette-credit-tva': body(
    'Lire les comptes et chiffrer le résultat de la liquidation avant toute écriture.',
    '<p>La <strong>position de TVA</strong> compare la taxe collectée et la taxe déductible de la période. Si la collecte est supérieure, l’exploitation constate une taxe à décaisser. Un excédent de déduction donne un crédit. L’énoncé suppose ici l’absence de dette ou de crédit antérieur.</p>',
    steps('Identifie la TVA collectée au crédit du compte 44571.', 'Additionne les soldes déductibles de 44562 et 44566.', 'Calcule collectée moins déductible et indique le sens de l’écart.'),
    `<p>Les documents de fin de période de la Ferme sous les Chênes donnent 402 € collectés, 176 € déductibles sur intrants et 310 € sur matériel.</p>
    ${table('Trois situations de contrôle', ['Collectée', 'Déductible', 'Différence', 'Position'], [
      ['402 €', '486 €', '−84 €', 'Crédit de 84 €'], ['550 €', '486 €', '64 €', 'Dette de 64 €'], ['486 €', '486 €', '0 €', 'Aucun reliquat'],
    ])}`,
    'Oublier la TVA sur immobilisations gonfle le solde de taxe à décaisser. Exprime le signe de la différence et donne le montant absolu lorsque tu nommes le crédit.'),
  'uc4-ecriture-liquidation': body(
    'Solder la TVA collectée et déductible et choisir la contrepartie de l’écart.',
    '<p>La <strong>liquidation</strong> solde les comptes courants de TVA de la période et constate la position nette. Dans les cas, un crédit est reporté en 44567. Le PCG distingue le 44583 pour un remboursement de taxe demandé. La dette de TVA va au crédit du 44551. Les exercices supposent l’absence d’acompte et de remboursement demandé.</p>',
    steps('Débite 44571 de la taxe collectée et crédite 44562 et 44566 de leurs soldes déductibles.', 'Si la collecte est supérieure, crédite 44551 de l’écart. Si la déduction est supérieure, débite 44567 de l’écart.', 'Contrôle l’équilibre de l’écriture et le solde nul des comptes soldés.'),
    `<p>Une ferme liquide 212 € de TVA collectée. La déduction comprend 200 € sur matériel et 58 € sur des achats courants. Le crédit à reporter est de 46 €.</p>
    ${table('Journal de liquidation', ['Compte', 'Débit', 'Crédit'], [
      ['44571', '212 €', '—'], ['44567', '46 €', '—'], ['44562', '—', '200 €'], ['44566', '—', '58 €'],
      ['Total', '258 €', '258 €'],
    ])}<p>Avec une collecte de 258 €, les trois comptes de TVA seraient soldés sans mouvement en 44551 ou 44567.</p>`,
    'Évite une ligne de banque lors de la liquidation. Le paiement d’une dette constatée est une opération ultérieure datée.'),
  'uc4-inventaire-cloture': body(
    'Construire la liste documentée des contrôles et ajustements du 31 décembre.',
    '<p>L’<strong>inventaire de clôture</strong> contrôle les biens, les droits et les dettes à la date d’arrêté. Les <strong>opérations diverses</strong> enregistrent les ajustements justifiés par cet inventaire et les calculs de fin de période. Dans le cas complet, il s’agit des stocks, des amortissements et de la TVA à liquider. Les créances et dettes qui restent ouvertes sont conservées dans leurs comptes.</p>',
    steps('Rapproche les quantités de clôture des fiches de valorisation.', 'Vérifie les dates de mise en service, les valeurs brutes et les cumuls antérieurs.', 'Rapproche les soldes de TVA des factures. Prépare les écritures et leurs pièces avant de totaliser les comptes.'),
    `<p>Le 31 décembre, Les Jardins du Mont d’Argile ont 12 lots d’amendements à 28 €, un équipement dont la dotation annuelle est de 960 € et un client qui doit encore 310 €.</p>
    ${table('Contrôles préalables au journal de clôture', ['Pièce', 'Donnée', 'Traitement'], [
      ['Inventaire physique', '12 × 28 € = 336 €', 'Constater le stock final après annulation du stock initial'],
      ['Plan d’amortissement', '960 € de dotation', 'Passer l’écriture de dotation'],
      ['Facture et avis partiel', '310 € encore dus', 'Vérifier le solde du 411'],
    ])}`,
    'Solder une créance encore ouverte créerait un encaissement sans pièce. Une écriture d’inventaire peut aussi corriger un écart sans mouvement de banque.'),
  'uc4-ajustements-cloture': body(
    'Passer des ajustements documentés et repérer les mouvements à reprendre dans le grand livre.',
    '<p>Un <strong>ajustement</strong> complète les comptes avant d’en lire les soldes définitifs. Une dotation enregistre la consommation du matériel. La variation de stock actualise la valeur physique. La liquidation constate la position de TVA. Un prélèvement bancaire privé de l’exploitant est suivi au 108 dans l’entreprise individuelle du cours. À la clôture, le solde du 108 est viré au capital individuel. Les prélèvements de produits pour la famille relèvent d’un cas distinct de production autoconsommée, prévu au compte 73 par le règlement agricole. Ils ne sont pas simulés ici.</p>',
    steps('Identifie le fait à enregistrer, sa pièce et sa date.', 'Construis l’écriture et vérifie l’égalité de ses deux côtés.', 'Reporte chaque ligne au grand livre et contrôle le solde obtenu.'),
    `<p>Le Verger des Hautes Haies a un dépôt bancaire de 4 700 € avant un virement privé de 150 €. La dotation de sa trieuse est de 720 €.</p>
    ${table('Écritures et contrôles', ['Fait', 'Écriture', 'Contrôle'], [
      ['Virement privé en cours d’exercice', 'Débit 108 · 150 € / crédit 512 · 150 €', 'Banque · 4 550 €'],
      ['Dotation de clôture', 'Débit 68112 · 720 € / crédit 2815 · 720 €', 'La banque reste à 4 550 €'],
      ['Virement du solde du 108 à la clôture', 'Débit 101 · 150 € / crédit 108 · 150 €', 'Le 108 est soldé et le capital diminue de 150 €'],
    ])}`,
    'Mélanger dépense personnelle et charge de production fausse les comptes de l’activité. Pour un prélèvement de biens, examine séparément les conditions comptables et fiscales applicables.'),
  'uc4-balance-cloture': body(
    'Construire la balance avant résultat depuis le grand livre complété.',
    '<p>La <strong>balance</strong> récapitule chaque compte avec son numéro, son libellé, les totaux de mouvements et le solde dans une seule colonne. À la clôture, elle reprend les opérations diverses. La balance de ce chapitre conserve les comptes de charges et de produits avant la détermination du résultat.</p>',
    steps('Reporte, par compte, le total des débits et celui des crédits du grand livre.', 'Si les débits dépassent les crédits, porte la différence au solde débiteur. Si les crédits dépassent les débits, porte la différence au solde créditeur.', 'Totalise les quatre colonnes. Compare les deux totaux de mouvements, puis ceux des soldes.'),
    `<p>Une ferme ouvre avec 800 € en banque pour 800 € de capital. Elle paie ensuite 120 € pour des fournitures consommées, dont 20 € de TVA récupérable. À la clôture, les 20 € sont reportés en crédit de TVA.</p>
    ${table('Balance avant résultat', ['Compte', 'Mvt débit', 'Mvt crédit', 'Solde débiteur', 'Solde créditeur'], [
      ['101 · Capital', '—', '800 €', '—', '800 €'], ['44566 · TVA déductible', '20 €', '20 €', '—', '—'],
      ['44567 · Crédit de TVA', '20 €', '—', '20 €', '—'], ['512 · Banque', '800 €', '120 €', '680 €', '—'],
      ['606 · Fournitures', '100 €', '—', '100 €', '—'], ['Totaux', '940 €', '940 €', '800 €', '800 €'],
    ])}<p><a href="comptabilite.html?mode=cas">Construire la balance dans un cas pratique complet</a></p>`,
    'Un solde nul peut résulter de mouvements qui se compensent. Conserve les mouvements de ces comptes dans la balance.'),
  'uc4-anomalies-balance': body(
    'Remonter de la balance au grand livre, au journal et à la pièce pour expliquer un écart.',
    '<p>Un <strong>contrôle arithmétique</strong> vérifie les égalités. Un <strong>contrôle des imputations</strong> vérifie la présence, la nature et le sens des écritures. Une pièce omise des deux côtés ou une écriture équilibrée sur des comptes inadaptés ne fait pas échouer les égalités. Les contrôles se complètent.</p>',
    steps('Vérifie les totaux de mouvements et de soldes.', 'Sélectionne les comptes à risque et compare chaque total au grand livre.', 'Rapproche les pièces du journal pour repérer les omissions, doublons, inversions et erreurs de comptes.'),
    `<p>Un client verse 470 € pour la facture VE-48. Le brouillon débite la banque et crédite le 701 de 470 €. Les deux colonnes de mouvements restent égales.</p>
    ${table('Vérification de la pièce bancaire', ['Point contrôlé', 'Constat', 'Correction'], [
      ['Montant', 'Le virement de 470 € est exact.', 'Conserver le débit du 512.'],
      ['Compte', 'La facture a déjà enregistré la vente.', 'Créditer 411 de 470 €.'],
      ['Solde du client', 'Le brouillon laisse 470 € ouverts.', 'Rapprocher le paiement de VE-48.'],
    ])}<p>Si seul le crédit de 411 avait été oublié lors du report, l’écart aurait aussi affecté les totaux de mouvements.</p>`,
    'Comparer uniquement les totaux laisserait passer la double constatation du produit dans cet exemple.'),
  'uc4-pourquoi-comptabilite': body(
    'Choisir le type d’information comptable qui répond à une question sur ton exploitation.',
    `<p>La comptabilité transforme des pièces dispersées en informations vérifiables. En rattachant les opérations à une période, elle permet de comparer deux campagnes et d’expliquer d’où viennent les différences. La même facture peut servir à établir les comptes de la ferme, à analyser un atelier et à construire un budget pour la saison suivante.</p>${table('Trois usages', ['Approche', 'Question', 'Information utilisée'], [
      ['Générale', 'Quel résultat pour la ferme ?', 'Charges et produits de l’exercice'],
      ['Analytique', 'Combien coûte l’atelier fruits ?', 'Charges directes et part justifiée des charges communes'],
      ['Prévisionnelle', 'Pourra-t-on financer un nouvel outil ?', 'Recettes, dépenses et délais prévus'],
    ])}`,
    steps('Formule une question et indique la période concernée.', 'Choisis le périmètre, exploitation entière ou atelier.', 'Identifie les opérations réalisées ou les hypothèses futures, puis relève les pièces utiles.'),
    '<p>Un atelier de petits fruits vend pour 9 600 €. Il supporte 2 700 € de charges directes et utilise un tiers d’une dépense commune de froid de 1 500 €, répartie selon le temps d’utilisation. Pour cette analyse partielle, le coût retenu est de 2 700 + 500 = 3 200 €. L’écart entre les ventes et ces coûts est de 6 400 €. La ferme doit encore tenir compte des autres coûts pour apprécier la rentabilité totale.</p><p>Si une autre chambre froide est envisagée, le prévisionnel pose une nouvelle question. Les ventes prévues arriveront-elles assez tôt pour régler les échéances ?</p>',
    'Le solde de banque et le résultat mesurent deux choses différentes. Un client peut devoir de l’argent à la ferme alors que la vente contribue déjà au résultat.'),
  'uc4-chaine-comptable': body(
    'Retrouver la pièce qui justifie une écriture et situer chaque document dans le circuit comptable.',
    `<p>Une <strong>pièce justificative</strong> établit un fait. Une facture renseigne la transaction et ses montants. Un relevé bancaire renseigne le règlement. Un document de caisse suit les espèces. Le <strong>journal</strong> ordonne les écritures par date. Le <strong>grand livre</strong> réunit les mouvements d’un même compte. La <strong>balance</strong> récapitule les mouvements et les soldes des comptes.</p>
    <ol class="feature-grid" aria-label="Circuit comptable simplifié"><li class="feature">Pièces justificatives</li><li class="feature">Journal</li><li class="feature">Grand livre</li><li class="feature">Balance</li><li class="feature">Documents de synthèse</li></ol>
    <p>À la clôture, le travail d’inventaire conduit à des ajustements avant la synthèse. Le bilan présente le patrimoine à cette date. Le compte de résultat présente les charges et produits de la période.</p>`,
    steps('Relève le numéro, la date et l’objet du justificatif.', 'Retrouve l’écriture au journal puis le compte concerné au grand livre.', 'Contrôle ses totaux dans la balance et repère le poste correspondant dans la synthèse.'),
    '<p>La Ferme des Roches reçoit une facture de réparation de 184 € le 8 avril. Elle la paie le 22. La facture justifie la charge et la dette du 8 avril. Le relevé bancaire justifie le mouvement du 22. Le grand livre du fournisseur réunit les deux écritures. Une fois la facture intégralement réglée, elle ne contribue plus au solde dû à ce fournisseur.</p>',
    'Une balance renseigne les soldes par compte. Le bilan effectue un regroupement différent. Le relevé bancaire ne porte généralement pas le détail du montant HT et de la TVA.'),
  'uc4-classes-comptes': body(
    'Associer chaque opération ou solde à une classe et expliquer à quoi sert ce classement.',
    `<p>Le plan de comptes fournit un langage commun. Le premier chiffre indique la classe. Plus le numéro est détaillé, plus il précise la nature du poste. Pour les opérations étudiées ici, les classes 1 à 5 alimentent principalement le bilan, les classes 6 et 7 le compte de résultat.</p>
    ${table('Classes utilisées dans les exercices', ['Classe', 'Famille', 'Exemple'], [
      ['1', 'Capitaux', '164 · Emprunt'], ['2', 'Immobilisations', '211 · Terrain'], ['3', 'Stocks et en-cours', 'Stocks de fournitures'],
      ['4', 'Tiers', '401 · Fournisseurs'], ['5', 'Financiers', '512 · Banque'], ['6', 'Charges', '606 · Fournitures non stockées'], ['7', 'Produits', '701 · Ventes de produits finis'],
    ])}`,
    steps('Décris le poste en quelques mots simples avant de chercher un numéro.', 'Choisis la famille qui correspond à sa nature.', 'Vérifie le numéro et le libellé précis dans le plan applicable au cas.'),
    '<p>Un verger vend pour 270 € de jus produit à la ferme. Le produit de la vente relève du compte 701, classe 7. Si le règlement est différé, la somme à recevoir relève de 411, classe 4. Après encaissement, le compte Banque 512, classe 5, intervient dans une écriture distincte.</p>',
    'La classe 4 contient des créances et des dettes. Le libellé du compte permet de distinguer leur rôle. La classe 1 comprend aussi des dettes financières, dont les emprunts.'),
  'uc4-exercice-patrimoine': body(
    'Dire si une information décrit le patrimoine à une date ou l’activité d’une période.',
    '<p>Un <strong>exercice comptable</strong> est la période couverte par les comptes. Dans les exemples qui suivent, il commence le 1er janvier et se clôt le 31 décembre. Le bilan photographie les biens et droits de l’exploitation et les moyens qui les financent à une date donnée. Le compte de résultat rapproche charges et produits sur toute la période.</p><p>Le résultat renseigne l’activité. La trésorerie renseigne les sommes disponibles. L’écart vient notamment des délais de règlement et des charges calculées.</p>',
    steps('Place les dates de livraison, de facturation et de paiement sur une ligne du temps.', 'Vérifie à quelle période se rattache l’opération.', 'Relève ce qui est encore dû à la clôture pour le bilan.'),
    '<p>Le 18 décembre, une exploitation livre et facture 840 € de chicorées dans un cas sans TVA. Le client paie le 10 janvier. Le résultat de l’exercice clos en décembre comprend le produit de 840 €. Au 31 décembre, le bilan comprend une créance de 840 €. L’encaissement a lieu en janvier et éteint cette créance.</p>',
    'Le produit réalisé et le paiement peuvent relever de deux périodes. Le solde de banque du 31 décembre ne mesure pas à lui seul la performance de la campagne.'),
  'uc4-inventaire': body(
    'Préparer un inventaire d’ouverture avec une valeur justifiée pour chaque poste.',
    '<p>L’<strong>inventaire</strong> décrit à une date les biens maîtrisés, les créances et les dettes de l’exploitation. Le recensement est physique pour le matériel et les stocks, documentaire pour les dettes, la banque et les factures à recevoir ou à payer. L’évaluation dépend de la nature de chaque poste. Dans les exercices d’ouverture, les valeurs à reprendre sont fournies.</p><p>Pour retrouver un écart, conserve l’unité, la quantité, la source et la date. Repère aussi les biens loués et les éléments personnels qui ne font pas partie du cas à inventorier.</p>',
    steps('Fais le tour des lieux et relève chaque élément détenu à la date retenue.', 'Vérifie les soldes de tiers et de banque sur les pièces. Pour un emprunt, isole le capital restant dû.', 'Valorise selon les hypothèses du cas et classe dans les postes du bilan.'),
    `<p>La Ferme des Airelles ouvre ses comptes. Son inventaire est établi avec les valeurs ci-dessous.</p>${table('Extrait de l’inventaire au 1er janvier', ['Élément', 'Évaluation', 'Poste'], [
      ['Balance de conditionnement', 'Valeur reprise de 780 €', 'Actif immobilisé'],
      ['Cartons', '120 × 0,45 € = 54 €', 'Actif circulant'],
      ['Facture client impayée', '420 € à recevoir', 'Actif circulant'],
      ['Facture d’électricité', '190 € à payer', 'Dettes'],
    ])}`,
    'Un remboursement d’emprunt peut inclure des intérêts. La valeur à reprendre comme dette financière dans ces cas est le capital restant dû à la date du bilan.'),
  'uc4-actif-passif': body(
    'Classer un inventaire dans les quatre grands postes et distinguer liquidité et exigibilité.',
    `<p>L’<strong>actif</strong> présente les emplois. Le <strong>passif</strong> présente les ressources qui les financent. L’actif immobilisé contient les biens destinés à servir durablement, comme les serres détenues. L’actif circulant comprend notamment stocks, créances et disponibilités. Au passif figurent les capitaux propres et les dettes.</p>
    ${table('Lecture du bilan', ['Actif · emplois', 'Passif · ressources'], [
      ['Immobilisé · terres, matériels', 'Capitaux propres · capital dans les cas simples'],
      ['Circulant · stocks, clients, banque positive', 'Dettes · emprunts et fournisseurs à payer'],
    ])}<p>La <strong>liquidité</strong> décrit la facilité et le délai pour disposer d’argent à partir d’un actif. L’<strong>exigibilité</strong> indique quand la dette doit être payée.</p>`,
    steps('Demande-toi si le poste est un bien ou un droit détenu, ou une source de financement.', 'Distingue le durable du circulant à l’actif, puis les dettes des capitaux propres au passif.', 'Pour une entreprise individuelle sans autre composante des capitaux propres, déduis les dettes de l’actif.'),
    '<p>Un petit élevage possède un bâtiment de 32 000 €, 2 000 € de créances et 3 000 € en banque. L’actif total est de 37 000 €. Un emprunt de 16 000 € et une dette de 2 000 € portent les dettes à 18 000 €. Le capital individuel du cas est donc de 19 000 €. La créance peut être liquide à court terme, selon son échéance et les possibilités de recouvrement.</p>',
    'Un emprunt reçu augmente les sommes disponibles et crée une dette. Le passif enregistre le financement, tandis que l’actif enregistre l’emploi des fonds.'),
  'uc4-construire-bilan': body(
    'Dresser un bilan d’ouverture et mener deux contrôles indépendants, le classement et l’équilibre.',
    '<p>Le bilan reprend, à la même date, les emplois à gauche et les ressources à droite. Chaque montant doit être relié à l’inventaire. Avant de lire le niveau des dettes ou la part du matériel dans l’actif, vérifie le classement, les additions et l’égalité finale.</p>',
    steps('Place chaque poste de l’inventaire une fois dans le bilan.', 'Calcule les deux sous-totaux de l’actif, puis le total des dettes.', 'Calcule le capital d’équilibrage si le cas le permet, puis additionne le passif.', 'Compare les totaux et recoupe chaque poste avec la pièce ou l’inventaire.'),
    `<p>Au démarrage d’une ferme florale, une parcelle vaut 21 000 €, une serre 9 000 €, les stocks 1 400 € et la banque 2 100 €. Il reste 14 000 € d’emprunt et 1 100 € à régler aux fournisseurs. Voici le bilan ouvert, avec le capital comme seul poste de capitaux propres.</p>
    ${table('Bilan d’ouverture simplifié', ['Poste', 'Actif', 'Passif'], [
      ['Immobilisé', '21 000 + 9 000 = 30 000 €', '—'], ['Circulant', '1 400 + 2 100 = 3 500 €', '—'],
      ['Capitaux propres', '—', '33 500 − 15 100 = 18 400 €'], ['Dettes', '—', '14 000 + 1 100 = 15 100 €'],
      ['Totaux', '33 500 €', '33 500 €'],
    ])}<p>Près de neuf dixièmes de l’actif sont immobilisés. La ferme doit examiner à part ses disponibilités et échéances pour évaluer ses moyens de paiement.</p>`,
    'Une serre saisie en circulant peut laisser le bilan équilibré. Une dette oubliée, compensée par un capital trop élevé, peut aussi se cacher derrière des totaux identiques.'),
  'uc4-immobilisations': body(
    'Identifier les immobilisations amortissables et décrire l’effet de leur amortissement.',
    '<p>Une <strong>immobilisation</strong> est un actif destiné à être utilisé durablement. Pour les cas de ce cours, son coût est identifiable et l’exploitation en tire des avantages futurs. Une dépense d’entretien courant permet de garder le bien en état et constitue une charge de la période. Un bien durable peut avoir une utilisation non limitée, comme un terrain nu dans le cas simple.</p><p>L’<strong>amortissement</strong> répartit la base d’un bien dont l’utilisation est limitée. La dotation constitue une charge de l’exercice. Le cumul réduit la valeur nette comptable au bilan.</p>',
    steps('Identifie le bien et ce que la dépense procure à l’exploitation.', 'Distingue l’entretien courant de l’acquisition d’un actif durable.', 'Pour un bien amortissable, fixe une durée cohérente avec l’usage du cas et repère le début d’utilisation.'),
    `<p>Une pépinière achète une table de rempotage mécanique de 4 200 €, utilisée sur six exercices, sans valeur résiduelle retenue. Elle paie aussi 120 € pour le nettoyage de son ancien équipement et achète un terrain nu de 15 000 €.</p>
    ${table('Affectation des dépenses', ['Dépense', 'Traitement dans le cas'], [
      ['Table mécanique', 'Immobilisation amortissable · 4 200 ÷ 6 = 700 € sur une année pleine'],
      ['Nettoyage courant', 'Charge de 120 € sur la période'], ['Terrain nu', 'Immobilisation à usage non limité, sans dotation'],
    ])}<p>À la première clôture pleine, 700 € réduisent le résultat. La table figure pour une valeur nette de 3 500 € dans cet exemple sans dépréciation.</p>`,
    'La durée d’amortissement dépend du bien et de son usage. Le fait de payer en plusieurs fois ou de financer par emprunt ne modifie pas la nature de la dépense.'),
  'uc4-lineaire-vnc': body(
    'Calculer une annuité linéaire et retrouver la VNC après plusieurs clôtures.',
    '<p>Le mode <strong>linéaire</strong> répartit la consommation au même rythme sur les périodes pleines. La base est la valeur brute diminuée de la valeur résiduelle retenue. Celle-ci représente le montant estimé récupérable à la fin de l’utilisation, net des coûts de sortie, lorsqu’il est significatif et mesurable. Le taux annuel théorique est 100 % divisé par la durée.</p><div class="formula">Base = valeur brute − valeur résiduelle<br>VNC = valeur brute − cumul des amortissements</div><p>La formule de VNC vaut ici pour des cas sans dépréciation.</p>',
    steps('Calcule la base, puis divise-la par la durée pour obtenir l’annuité théorique pleine.', 'Calcule le montant cumulé à la date demandée.', 'Déduis le cumul de la valeur brute et vérifie la valeur finale.'),
    '<p>Une trieuse de pommes vaut 6 900 €. La ferme retient une valeur résiduelle de 900 € et une durée de cinq ans, avec une première période entière. La base est de 6 000 €, le taux de 20 % et l’annuité de 1 200 €. Après trois clôtures, le cumul est de 3 600 € et la VNC de 3 300 €. À l’issue des cinq ans, la VNC de 900 € rejoint la valeur résiduelle retenue.</p>',
    'Le taux affiché peut être arrondi. Pour une durée de six ans, calcule l’annuité par division par six afin d’éviter de réutiliser un taux arrondi.'),
  'uc4-prorata': body(
    'Décompter les jours de la première période selon la convention indiquée.',
    '<p>Le <strong>prorata temporis</strong> répartit l’amortissement sur une fraction d’année. Le début est la mise en service dans les cas du module. Les exercices ferment au 31 décembre.</p><div class="note"><strong>Convention pédagogique de cet entraînement.</strong> On compte 12 mois de 30 jours. Le jour de mise en service et le dernier jour conventionnel sont inclus. Le 31 et le dernier jour de février sont ramenés au jour 30. Le décompte retenu est 30 × (12 − mois) + (31 − jour conventionnel).</div>',
    steps('Repère la date de mise en service et ramène les jours concernés à 30.', 'Compte les jours restants du mois inclus, puis les mois complets après celui-ci.', 'Calcule directement base × jours ÷ (durée × 360), puis arrondis au centime.'),
    '<p>Une bineuse de 9 240 €, sans valeur résiduelle, est mise en service le 10 septembre pour sept ans. Septembre compte 31 − 10 = 21 jours. Octobre, novembre et décembre apportent 90 jours. La première période est de 111 jours. Première dotation = 9 240 × 111 ÷ (7 × 360) = 407,00 €. VNC à la clôture = 9 240 − 407 = 8 833 €.</p><p>En 2028, le 28 février n’est pas le dernier jour du mois. Le 29 février est ramené au jour 30. En 2029, c’est le 28 février qui est ramené au jour 30.</p>',
    'Relis la convention demandée pour chaque exercice. Compter les jours réels ou démarrer à la date de facturation produit un résultat différent.'),
  'uc4-tableau-amortissement': body(
    'Construire un plan complet à partir des fractions d’année et contrôler ses centimes.',
    '<p>Chaque ligne correspond à une clôture. L’annuité est la charge de l’exercice. Le cumul additionne les dotations jusqu’à cette date. La VNC part de la valeur brute. Dans l’entraînement, on arrondit chaque <strong>cumul théorique</strong> au centime avant d’en déduire le cumul précédent.</p>',
    steps('Reporte les fractions d’année de chaque clôture. Après un départ en cours d’année, la dernière période complète la première.', 'Calcule le cumul exact à chaque date en multipliant la base par la fraction de durée totale écoulée. Arrondis au centime.', 'Fais la différence avec le cumul précédent pour obtenir l’annuité. Déduis le cumul courant de la valeur brute.', 'Contrôle que le dernier cumul égale la base et que la dernière VNC rejoint la valeur résiduelle.'),
    `<p>Un doseur de 2 000 € est utilisé sur trois années complètes, sans valeur résiduelle. Le cumul de la deuxième année est 2 000 × 2/3, soit 1 333,33 € arrondis. La dotation de cette ligne est donc de 1 333,33 − 666,67 = 666,66 €.</p>
    ${table('Plan complet du doseur', ['Année', 'Annuité', 'Cumul', 'VNC'], [
      ['1', '666,67 €', '666,67 €', '1 333,33 €'], ['2', '666,66 €', '1 333,33 €', '666,67 €'], ['3', '666,67 €', '2 000,00 €', '0,00 €'],
    ])}`,
    'Recopier la même annuité arrondie trois fois peut créer un écart. Dans un parc, prépare un plan par bien avant d’additionner les dotations d’une même année.'),
  'uc4-debit-credit': body(
    'Choisir un côté pour chaque compte puis contrôler l’égalité des deux colonnes.',
    `<p>Une opération comptable touche au moins deux comptes. <strong>Débit</strong> et <strong>crédit</strong> désignent les deux côtés d’un compte. Le côté utilisé découle de la nature du compte et du sens de sa variation.</p>${table('Sens des variations usuelles', ['Nature du compte', 'Augmentation', 'Diminution'], [
      ['Actif, dont banque positive et clients', 'Débit', 'Crédit'], ['Dette ou capitaux propres', 'Crédit', 'Débit'],
      ['Charge', 'Débit', 'Crédit'], ['Produit', 'Crédit', 'Débit'],
    ])}`,
    steps('Lis la pièce et identifie les comptes touchés.', 'Indique pour chaque compte s’il augmente ou diminue.', 'Applique le sens prévu et additionne séparément chaque colonne.'),
    '<p>Une ferme règle 96 € de fournitures prises en charge sur la période, selon un exemple sans TVA. La charge 606 augmente de 96 € au débit. La banque 512 diminue de 96 € au crédit. Dans un autre cas, un client règle une créance de 210 € déjà enregistrée. La banque augmente au débit et la créance client diminue au crédit, chacune de 210 €.</p>',
    'Décrire le débit comme une entrée d’argent conduirait à mal interpréter la charge débitée. Un compte inadapté peut produire une écriture arithmétiquement équilibrée.'),
  'uc4-achats-ventes': body(
    'Distinguer la facture à terme de son règlement et compléter les deux écritures.',
    '<p>Une facture d’achat à terme fait naître une dette envers un fournisseur. Une facture de vente à terme fait naître une créance sur un client. Lors du paiement, on diminue la dette ou la créance et on enregistre le mouvement bancaire. Pour un comptant simple, certains exercices proposent une saisie directe avec la banque en contrepartie, conformément à leur hypothèse.</p>',
    steps('Identifie une charge, une immobilisation ou un produit en lisant la facture.', 'Sélectionne le compte de tiers si le paiement vient plus tard. Pour un achat d’immobilisation à terme, utilise 404 dans les cas du module.', 'Enregistre la pièce avec date, référence, comptes, libellés et montants. Si un avis bancaire est fourni, traite-le à sa propre date.'),
    `<p>Une ferme livre et facture 340 € d’asperges le 5 mai, sans TVA dans le cas donné. Le client paie le 16 mai. Les références suivantes sont fictives.</p>
    ${table('Facture et encaissement', ['Pièce', 'Débit', 'Crédit'], [
      ['5 mai · VE-208', '411 Clients · 340 €', '701 Ventes · 340 €'],
      ['16 mai · BQ-143', '512 Banque · 340 €', '411 Clients · 340 €'],
    ])}<p>Les mouvements du client se compensent. Le produit de 340 € figure une seule fois dans les comptes.</p>`,
    'À l’encaissement, vérifier qu’il existe déjà une facture. Si c’est le cas, la ligne client est l’opération à solder.'),
  'uc4-tva': body(
    'Déterminer la TVA et le TTC à partir d’une hypothèse donnée, puis choisir le compte de taxe.',
    '<p>Le montant <strong>HT</strong> est la base du calcul. La TVA s’applique au taux fixé par l’énoncé. Le montant <strong>TTC</strong> est la somme. Dans un achat taxable intégralement déductible du module, la TVA est débitée en 44566 pour les autres biens et services ou en 44562 pour une immobilisation. Dans une vente taxable du module, la TVA collectée se crédite en 44571.</p><div class="formula">TVA = HT × taux<br>TTC = HT + TVA</div><p>Si seul le TTC est fourni, retrouve le HT en divisant le TTC par (1 + taux), arrondis au centime, puis prends la différence.</p>',
    steps('Repère si l’opération est un achat ou une vente et lis ses hypothèses de TVA.', 'Calcule les trois montants et contrôle que HT plus TVA donne TTC.', 'Sépare le HT et la TVA dans leurs comptes respectifs, puis porte le TTC dans le compte de tiers ou de banque.'),
    `<p>Un atelier achète un équipement de tri de 1 380 € HT. Le taux fourni est 20 %, la TVA est supposée intégralement déductible et le paiement est à terme. TVA = 276 €. TTC = 1 656 €.</p>
    ${table('Journal de la facture d’équipement', ['Compte', 'Débit', 'Crédit'], [
      ['215 · Matériel', '1 380 €', '—'], ['44562 · TVA sur immobilisations', '276 €', '—'], ['404 · Fournisseurs d’immobilisations', '—', '1 656 €'],
    ])}`,
    'Le taux est une donnée du cas, à distinguer du taux applicable à une exploitation réelle. Vérifie aussi le montant TTC utilisé pour la dette.'),
  'uc4-grand-livre': body(
    'Reporter les écritures d’un compte, conserver leur sens et interpréter le solde.',
    '<p>Le <strong>journal</strong> donne la vue par événement et par date. Le <strong>grand livre</strong> donne la vue par compte. En reportant, conserve date, pièce et sens. La balance reprend ensuite les totaux et soldes de tous les comptes.</p>',
    steps('Sélectionne le numéro de compte à étudier.', 'Recopie toutes ses lignes depuis le journal, avec débits et crédits à leur place.', 'Additionne les deux colonnes. Si le débit dépasse le crédit, le solde est débiteur. Si le crédit dépasse le débit, il est créditeur.'),
    `<p>Une fromagerie suit le compte 411 d’un client. Elle facture 520 €, puis reçoit deux virements de 170 € et 310 €. On suppose un solde d’ouverture nul.</p>
    ${table('Grand livre du client', ['Pièce', 'Débit', 'Crédit'], [
      ['VE-401', '520 €', '—'], ['BQ-102', '—', '170 €'], ['BQ-108', '—', '310 €'],
      ['Totaux', '520 €', '480 €'],
    ])}<p>Le solde est débiteur de 40 €. La créance reste donc ouverte pour 40 €. Dans le compte Banque, les deux règlements se retrouvent au débit.</p>`,
    'Additionner les deux colonnes mesure des mouvements cumulés. Le solde provient de leur différence. Le report porte seulement sur les lignes du compte demandé.'),
};
