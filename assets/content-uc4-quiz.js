import { synthesisQuizzes } from './content-uc4-c-quiz.js';

const questions = items => items.map(([q, options, answer, why]) => ({ q, options, answer, why }));

export const accountingQuizzes = {
  ...synthesisQuizzes,
  'uc4-achats-ventes-credit': questions([
    ['Une facture d’intrants livrés à terme indique 320 € HT et 64 € de TVA déductible. Quel compte est crédité à la facturation ?', ['512 pour 384 €', '401 pour 384 €', '401 pour 320 €'], 1, 'Une facture à crédit ouvre une dette TTC. La banque interviendra au paiement.'],
    ['Quel événement justifie l’entrée en banque pour une vente facturée à terme ?', ['La livraison', 'La date d’échéance imprimée', 'L’encaissement confirmé'], 2, 'Le justificatif bancaire établit le mouvement de banque et sa date.'],
    ['La ferme paie 216 € pour une dette d’achat déjà enregistrée. Quelle écriture convient ?', ['Débit 401 et crédit 512 de 216 €', 'Débit 60111 et crédit 512 de 216 €', 'Débit 512 et crédit 401 de 216 €'], 0, 'Le débit 401 réduit la dette et le crédit 512 traduit le virement sortant.'],
  ]),
  'uc4-creances-dettes': questions([
    ['Une facture de matériel à terme laisse 2 640 € à payer. Quel compte suit le fournisseur ?', ['404', '401', '411'], 0, 'Le 404 suit le fournisseur de l’immobilisation.'],
    ['Une facture client de 738 € TTC a été réglée pour 500 €. Quel est son reste dû ?', ['1 238 €', '500 €', '238 €'], 2, 'La créance TTC diminue de la somme encaissée.'],
    ['Le client doit 116 € et un fournisseur doit être payé 90 €. Quels soldes suivre ?', ['Un seul solde de 26 €', 'Deux soldes, 116 € débiteur et 90 € créditeur', 'Deux soldes créditeurs'], 1, 'Le 411 porte la créance et le 401 la dette. Les deux pièces restent à suivre.'],
  ]),
  'uc4-reglements-rapprochement': questions([
    ['Deux factures du même fournisseur ont le même TTC. Quelle donnée permet d’affecter un virement ?', ['Sa seule date bancaire', 'Le taux de TVA', 'La référence de la facture indiquée dans l’avis'], 2, 'La référence rattache le paiement à la pièce concernée.'],
    ['Un règlement partiel de 375 € porte sur une dette de 850 €. Quel montant reste à payer ?', ['475 €', '375 €', '1 225 €'], 0, 'La dette TTC diminue du paiement partiel, soit 850 − 375.'],
    ['Le relevé montre un paiement de 122 € sans référence claire. Quelle démarche adopter ?', ['Solder la plus ancienne facture immédiatement', 'Identifier le bénéficiaire et rechercher le justificatif', 'Enregistrer un nouvel achat HT de 122 €'], 1, 'Le rapprochement doit établir à quelle opération le mouvement appartient.'],
  ]),
  'uc4-ecritures-successives': questions([
    ['Deux lignes de 411 au débit font 120 € et 450 €. Un encaissement de 300 € figure au crédit. Quel solde ?', ['270 € débiteur', '570 € créditeur', '270 € créditeur'], 0, 'Les débits totalisent 570 € et dépassent les crédits de 270 €.'],
    ['Le virement BQ-06 crédite 512. Comment identifier sa ligne dans le grand livre ?', ['Par le taux de TVA de l’achat', 'Par BQ-06, sa date et le crédit du compte 512', 'Par le nom du compte de produits uniquement'], 1, 'Le report garde la référence, la date et la colonne du mouvement.'],
    ['Une vente à crédit et son règlement sont enregistrés. Combien d’écritures augmentent les ventes ?', ['Une par ligne de règlement', 'Deux', 'Une'], 2, 'La facture porte le produit. Le règlement éteint tout ou partie de la créance.'],
  ]),
  'uc4-acquisition-frais': questions([
    ['Une laveuse coûte 6 000 € HT et le transport incorporé 280 € HT. La TVA est entièrement récupérable. Quel coût d’entrée ?', ['6 000 €', '6 280 €', '7 536 €'], 1, 'Le prix HT et les coûts directement attribuables forment 6 280 €. La TVA récupérable est isolée.'],
    ['Le cas donne 14 000 € de terrain nu et 1 050 € de frais d’acte incorporés, sans TVA. Quelle valeur inscrire au 211 ?', ['15 050 €', '14 000 €', '1 050 €'], 0, 'L’hypothèse du cas retient l’incorporation des frais d’acte au terrain.'],
    ['Quel bien du cas reste sans dotation annuelle ?', ['La planteuse utilisée cinq ans', 'La chambre froide à durée définie', 'La parcelle nue dont la durée d’utilisation est non limitée'], 2, 'L’utilisation de la parcelle nue n’est pas limitée dans le scénario.'],
  ]),
  'uc4-apport-emprunt': questions([
    ['L’exploitant vire 750 € de son compte privé vers l’exploitation. Quelle écriture correspond à ce mouvement ?', ['Débit 512, crédit 164', 'Débit 215, crédit 512', 'Débit 512, crédit 108'], 2, 'Dans le cas individuel, l’apport de fonds alimente le compte de l’exploitant.'],
    ['Un prêt de 4 200 € est versé en banque. Quelle dette apparaît ?', ['4 200 € au crédit de 164', '4 200 € au débit de 401', '4 200 € de TVA à décaisser'], 0, 'Le crédit 164 enregistre le principal emprunté.'],
    ['Un prêt apporte 2 000 €. Un équipement réglé ensuite coûte 3 600 € TTC. Quel effet bancaire net ?', ['+1 600 €', '−1 600 €', '−5 600 €'], 1, 'L’encaissement de 2 000 € et le paiement de 3 600 € réduisent la banque de 1 600 € au total.'],
  ]),
  'uc4-capital-interets': questions([
    ['Une échéance comprend 430 € de principal et 70 € d’intérêts. Combien sort de la banque ?', ['430 €', '360 €', '500 €'], 2, 'Le montant payé est la somme du principal et des intérêts.'],
    ['Un prêt présente 3 700 € avant le paiement de 850 € de principal et 75 € d’intérêts. Quel capital après paiement ?', ['2 850 €', '2 775 €', '3 625 €'], 0, 'Seul le principal payé réduit la dette.'],
    ['Quel compte est débité des intérêts au moment de payer l’échéance ?', ['215', '6611', '164'], 1, 'Le 6611 suit la charge d’intérêts. Le 164 suit le principal.'],
  ]),
  'uc4-dotation-cloture': questions([
    ['Un matériel de 4 800 € sans valeur résiduelle dure quatre ans. Il est mis en service le 1er octobre, soit 90 jours retenus. Quelle première dotation ?', ['300 €', '1 200 €', '900 €'], 0, '4 800 ÷ 4 × 90 ÷ 360 = 300 €.'],
    ['Une dotation de 450 € est calculée. Quelle écriture la constate ?', ['Débit 215, crédit 512', 'Débit 68112, crédit 2815', 'Débit 2815, crédit 68112'], 1, 'La dotation augmente la charge et les amortissements cumulés.'],
    ['Matériel brut 9 000 €, cumul antérieur 1 000 €, dotation 900 €. Quelle VNC ?', ['8 100 €', '8 000 €', '7 100 €'], 2, 'Le cumul devient 1 900 €. La valeur nette est de 9 000 − 1 900.'],
  ]),
  'uc4-valoriser-stocks': questions([
    ['Quel lot figure dans les stocks de produits finis ?', ['Du compost acheté pour la prochaine campagne', 'Des bouteilles de jus prêtes à vendre', 'Le pressoir utilisé six ans'], 1, 'Les bouteilles sont issues de la production et prêtes à être vendues.'],
    ['Quel est le stock de 27 sacs au coût unitaire de 12,40 € ?', ['334,80 €', '39,40 €', '322,40 €'], 0, 'Valorisation du lot = 27 × 12,40 €.'],
    ['La fiche donne un coût de 8 € par lot de dix bouteilles. L’inventaire contient 30 bouteilles. Quelle valeur ?', ['240 €', '30 €', '24 €'], 2, 'Les 30 bouteilles représentent trois unités de la fiche.'],
  ]),
  'uc4-approvisionnements-consommes': questions([
    ['Les achats d’intrants sont de 950 € HT, le stock initial de 260 € et le final de 420 €. Quelle charge consommée ?', ['790 €', '1 110 €', '1 630 €'], 0, '950 + 260 − 420 = 790 €.'],
    ['Le stock d’amendements passe de 180 € à zéro. Quelle variation des charges ?', ['−180 €', '0 €', '+180 €'], 2, 'Le stock initial est entièrement repris dans les charges consommées.'],
    ['La hausse du stock d’approvisionnements affecte comment les achats consommés ?', ['Elle les augmente du stock final entier', 'Elle les diminue de la hausse du stock', 'Elle les laisse toujours identiques'], 1, 'La hausse correspond à des achats conservés pour une période suivante.'],
  ]),
  'uc4-stocks-production': questions([
    ['Le stock de coulis passe de 300 € à 450 €. Quelle production stockée ?', ['−150 €', '450 €', '+150 €'], 2, 'Dans les comptes de produits, la variation est le stock final diminué du stock initial.'],
    ['Le stock de produits finis passe de 320 € à 200 €. Comment qualifier l’écart ?', ['Déstockage de 120 €', 'Hausse de production stockée de 120 €', 'Stockage de 200 €'], 0, 'Le stock final est inférieur de 120 € à l’initial.'],
    ['Quelle valeur sert à calculer la variation de produits finis des cas ?', ['Le prix de vente TTC', 'Le coût de production fourni', 'Le futur chiffre d’affaires prévu'], 1, 'Les stocks de produits finis sont calculés ici au coût de production.'],
  ]),
  'uc4-ecritures-stocks': questions([
    ['Comment annuler un stock initial d’amendements de 380 € ?', ['Débit 31111, crédit 6031', 'Débit 6031, crédit 31111', 'Débit 512, crédit 31111'], 1, 'Le compte d’actif est crédité pour annuler la valeur reprise à l’ouverture.'],
    ['Quel sens permet de constater 280 € de jus au stock final ?', ['Débit 35513, crédit 71355', 'Débit 71355, crédit 35513', 'Débit 701, crédit 512'], 0, 'Le compte de stock augmente au débit, en contrepartie de la variation de produits finis.'],
    ['Les stocks initial et final valent chacun 350 €. Quel est le résultat de l’annulation et de la constatation ?', ['Le stock final est nul', 'Le compte de variation est débiteur de 700 €', 'Le compte de variation a un solde nul'], 2, 'Les mouvements de 350 € de part et d’autre se compensent dans le compte de variation.'],
  ]),
  'uc4-collectee-deductible': questions([
    ['Une facture d’équipement de 1 750 € HT porte une TVA intégralement déductible à 20 %. Quel compte reçoit 350 € au débit ?', ['44562', '44566', '44571'], 0, 'Le 44562 suit la TVA déductible sur les immobilisations.'],
    ['Une vente de 560 € HT supporte le taux fourni de 5,5 %. Quel montant TTC ?', ['565,50 €', '590,80 €', '672 €'], 1, 'La TVA arrondie vaut 30,80 €. Le TTC est de 590,80 €.'],
    ['Une livraison taxable et facturée à 330 € TTC au taux de 10 % comporte combien de TVA ?', ['33 €', '36,30 €', '30 €'], 2, '330 ÷ 1,10 = 300 € HT. La taxe vaut 330 − 300.'],
  ]),
  'uc4-exigibilite-tva': questions([
    ['Un bien est livré et facturé le 30 novembre, sans acompte, puis payé le 15 décembre. Où placer la TVA collectée du cas ?', ['Dans la période de décembre', 'Dans celle de novembre', 'Pour moitié dans chaque période'], 1, 'Dans ce cas, la TVA devient exigible à la livraison du bien en novembre.'],
    ['Pour une prestation de services ordinaire relevant de l’encaissement, quel événement rend en principe la taxe exigible ?', ['Le paiement encaissé', 'Le dernier jour du mois', 'L’achat des fournitures par le prestataire'], 0, 'Les encaissements déterminent l’exigibilité en règle générale pour ces services.'],
    ['Une facture indique de la TVA déductible. Quel autre élément du cas sur biens faut-il contrôler en plus de la pièce ?', ['Que le client de la ferme a payé ses achats', 'Que les ventes sont au même taux', 'Que le fait rendant la taxe exigible chez le fournisseur est intervenu'], 2, 'Le droit à déduction naît à l’exigibilité et la facture permet de l’exercer dans les conditions du cas.'],
  ]),
  'uc4-dette-credit-tva': questions([
    ['Collectée 700 €, déductible sur achats 360 € et sur matériel 170 €. Quelle position ?', ['Crédit de 170 €', 'Dette de 170 €', 'Dette de 530 €'], 1, '700 − 360 − 170 = 170 € à décaisser.'],
    ['La TVA déductible vaut 460 € et la collectée 290 €. Quelle valeur a collectée moins déductible ?', ['−170 €', '+170 €', '+750 €'], 0, '290 − 460 = −170 €, ce qui donne un crédit de 170 €.'],
    ['Deux soldes déductibles de 75 € et 105 € font face à 180 € collectés. Quelle position ?', ['Un crédit de 75 €', 'Une dette de 105 €', 'Un solde nul'], 2, 'La déduction totale de 180 € compense la collecte.'],
  ]),
  'uc4-ecriture-liquidation': questions([
    ['La ferme liquide un crédit de 123 € et choisit de le reporter. Quel compte reçoit l’écart ?', ['44583 au débit', '44551 au crédit', '44567 au débit'], 2, 'Le crédit à reporter va au débit du 44567. Le 44583 concerne un remboursement demandé.'],
    ['Sur la période, 44571 présente 390 € au crédit. Quelle ligne le solde ?', ['Débit 44571 de 390 €', 'Crédit 44571 de 390 €', 'Débit 512 de 390 €'], 0, 'Un mouvement inverse de 390 € ramène le compte de TVA collectée à zéro.'],
    ['Si la liquidation dégage une dette de 84 €, où porte-t-on cet écart ?', ['Au débit du 44566', 'Au crédit du 44551', 'Au crédit du 512 à la date de liquidation'], 1, 'Le 44551 constate la dette. Le mouvement de banque intervient au règlement.'],
  ]),
  'uc4-inventaire-cloture': questions([
    ['Un client doit encore 295 € au 31 décembre. Le paiement interviendra en janvier. Quel contrôle faire ?', ['Justifier les 295 € au 411 à la clôture', 'Saisir 295 € en banque au 31 décembre', 'Retirer la vente du journal'], 0, 'La créance reste ouverte jusqu’à l’encaissement justifié.'],
    ['Quelle pièce établit le nombre de sacs restants au 31 décembre ?', ['Le tableau du prêt', 'Le relevé physique d’inventaire', 'La fiche d’amortissement'], 1, 'Le relevé physique donne la quantité encore détenue à la date d’inventaire.'],
    ['Quels éléments permettent de calculer la dotation du nouveau matériel à la clôture ?', ['Les seuls règlements du fournisseur', 'La taxe collectée et la date du prêt', 'Le coût d’entrée, la durée, la date de mise en service et la valeur résiduelle retenue'], 2, 'Le calcul linéaire dépend de la base nette et du temps de service.'],
  ]),
  'uc4-ajustements-cloture': questions([
    ['Un prélèvement privé de 190 € est viré depuis la banque professionnelle. Quelle écriture convient dans le cas individuel ?', ['Débit 606 et crédit 512', 'Débit 108 et crédit 512', 'Débit 512 et crédit 108'], 1, 'Le prélèvement débite le compte de l’exploitant et diminue la banque.'],
    ['Quel effet une dotation de 740 € produit-elle sur le 2815 ?', ['Un crédit de 740 €', 'Un débit de 740 €', 'Aucun mouvement'], 0, 'Le cumul des amortissements du matériel augmente au crédit.'],
    ['Le stock final est constaté au débit au journal. Dans quel sens se reporte ce montant au compte de stock ?', ['Au crédit lors du report', 'En solde directement', 'Au débit pour le même montant'], 2, 'Le report conserve le sens de la ligne du journal.'],
  ]),
  'uc4-balance-cloture': questions([
    ['Un compte totalise 580 € au débit et 670 € au crédit. Quelle cellule de solde remplir ?', ['Solde créditeur 90 €', 'Solde débiteur 90 €', 'Les deux soldes, 580 € et 670 €'], 0, 'Le crédit dépasse le débit de 90 €.'],
    ['Le 411 présente 1 000 € de mouvements de chaque côté. Comment le présenter ?', ['Omettre le compte du tableau', 'Deux mouvements de 1 000 € et un solde nul', 'Un solde débiteur de 1 000 €'], 1, 'Le compte soldé conserve ses lignes de mouvements.'],
    ['Quelles égalités contrôler sur la ligne de totaux ?', ['Mouvements débit = soldes créditeurs uniquement', 'Mouvements crédit = soldes débiteurs uniquement', 'Total débit = total crédit pour les mouvements, puis pour les soldes'], 2, 'Chaque paire de colonnes a son propre contrôle arithmétique.'],
  ]),
  'uc4-anomalies-balance': questions([
    ['Une facture équilibrée a été oubliée entièrement. Quel contrôle peut la retrouver ?', ['Comparer les seuls totaux de soldes', 'Rapprocher le dossier des factures du journal', 'Comparer uniquement les totaux de mouvements'], 1, 'L’omission des deux côtés laisse les égalités intactes. Le rapprochement retrouve la pièce.'],
    ['Le journal débite 512 à l’encaissement. Le grand livre de 512 contient le même montant au crédit. Quel défaut ?', ['Un écart de taux', 'Un stock manquant', 'Une inversion de report'], 2, 'Le sens change entre les deux documents alors que la pièce est identique.'],
    ['Un virement reçu est crédité au 701 au lieu du 411. Pourquoi les mouvements peuvent-ils s’équilibrer ?', ['L’erreur touche l’imputation sans changer le montant crédité', 'Le 701 annule toujours 411', 'Les crédits de 701 sortent de la balance'], 0, 'Un équilibre numérique est possible même si l’écriture ne solde pas la bonne créance.'],
  ]),
  'uc4-pourquoi-comptabilite': questions([
    ['Quel outil utiliser pour comparer les coûts de deux ateliers ?', ['Le relevé bancaire', 'La comptabilité analytique', 'Le bilan d’ouverture'], 1, 'L’analytique affecte des charges et produits à chaque atelier.'],
    ['Quel outil préparer avant d’acheter une serre l’an prochain ?', ['Un budget prévisionnel', 'Le grand livre des achats passés', 'La balance de l’an dernier'], 0, 'Le budget met en regard les dépenses et les ressources attendues.'],
    ['Où les ventes déjà facturées sont-elles enregistrées ?', ['Dans le budget de trésorerie à venir', 'Dans l’inventaire physique', 'Dans la comptabilité générale'], 2, 'La comptabilité générale enregistre les opérations réalisées, y compris les ventes à terme.'],
  ]),
  'uc4-chaine-comptable': questions([
    ['Quelle pièce établit qu’un virement est passé en banque ?', ['Le bon de livraison', 'La facture', 'Le relevé bancaire'], 2, 'Le relevé témoigne du mouvement bancaire et de sa date.'],
    ['Quel document regroupe les mouvements du compte Banque ?', ['Le grand livre', 'L’inventaire physique', 'Le compte de résultat'], 0, 'Le grand livre permet de consulter les mouvements d’un compte en particulier.'],
    ['Quel ordre correspond à la chaîne simplifiée ?', ['Balance → journal → facture', 'Facture → journal → grand livre → balance', 'Journal → bilan → facture'], 1, 'La pièce justifie la saisie, qui est ensuite regroupée puis synthétisée.'],
  ]),
  'uc4-classes-comptes': questions([
    ['Dans quelle classe se trouve le compte 512 ?', ['Classe 4 · Tiers', 'Classe 5 · Financiers', 'Classe 1 · Capitaux'], 1, '512 commence par 5 et représente la banque.'],
    ['Dans quelle classe ranger une vente de produits finis ?', ['Classe 7', 'Classe 4', 'Classe 3'], 0, 'La vente est un produit. La créance issue de la vente relève d’un autre compte.'],
    ['Quel groupe accueille un emprunt bancaire restant dû (164) ?', ['Immobilisations', 'Comptes financiers', 'Capitaux'], 2, 'Le premier chiffre est 1. L’emprunt reste une dette au bilan.'],
  ]),
  'uc4-exercice-patrimoine': questions([
    ['Quel document répond à « combien me doit-on au 31 décembre » ?', ['Le bilan', 'Le compte de résultat', 'Le budget d’investissement'], 0, 'Le montant des créances à une date figure à l’actif du bilan.'],
    ['Une vente livrée et facturée en décembre est payée en janvier. Quand reconnaître son produit ?', ['En janvier', 'Pour moitié en décembre', 'En décembre'], 2, 'Dans le cas donné, la vente est réalisée en décembre. Le paiement de janvier solde la créance.'],
    ['Quel document porte sur une période ?', ['L’inventaire du 31 décembre', 'Le compte de résultat annuel', 'Le bilan d’ouverture'], 1, 'Il réunit les charges et produits rattachés à l’exercice.'],
  ]),
  'uc4-inventaire': questions([
    ['Quelle preuve utiliser pour l’emprunt restant dû ?', ['La facture du matériel', 'Le tableau de remboursement actualisé', 'Le prix de revente estimé'], 1, 'Le tableau actualisé permet d’isoler le capital restant dû à la date retenue.'],
    ['Quel poste peut être contrôlé par comptage physique ?', ['Les stocks de plateaux', 'Une créance', 'Le capital individuel'], 0, 'Les quantités détenues se vérifient par comptage.'],
    ['À quelle date relever les dettes pour le bilan d’ouverture ?', ['À la date d’achat de l’équipement', 'À la prochaine échéance', 'À la date du bilan'], 2, 'Tout l’inventaire doit décrire la même date.'],
  ]),
  'uc4-actif-passif': questions([
    ['Où classer une créance client exigible dans 30 jours ?', ['Au passif, dette à court terme', 'À l’actif immobilisé', 'À l’actif circulant'], 2, 'Le client devra payer l’exploitation. La créance est un actif circulant.'],
    ['Actif de 36 000 €, dettes de 14 000 €, aucun autre poste de capitaux propres. Quel capital ?', ['22 000 €', '50 000 €', '14 000 €'], 0, 'Capital = 36 000 − 14 000 = 22 000 €.'],
    ['Que signifie l’exigibilité d’une dette ?', ['La vitesse de vente du matériel', 'La date à laquelle le créancier peut en demander le paiement', 'Le temps de recouvrement d’une créance'], 1, 'L’échéance concerne le paiement dû par l’exploitation.'],
  ]),
  'uc4-construire-bilan': questions([
    ['Actif immobilisé de 26 000 €, circulant de 4 000 €. Quel total actif ?', ['26 000 €', '30 000 €', '22 000 €'], 1, 'Le total est la somme des deux sous-totaux d’actif.'],
    ['Quel écart peut subsister alors que le bilan est équilibré ?', ['Une serre classée en actif circulant', 'Un total actif supérieur au total passif', 'Deux totaux généraux différents'], 0, 'Déplacer un montant entre deux postes d’actif laisse le total général identique.'],
    ['Si une dette de 600 € a été omise et que l’actif est exact, comment rectifier le capital calculé ?', ['L’augmenter de 600 €', 'Le laisser identique', 'Le diminuer de 600 €'], 2, 'Le capital d’équilibrage diminue lorsque les dettes augmentent, à actif constant.'],
  ]),
  'uc4-immobilisations': questions([
    ['Quelle dépense relève ici d’une immobilisation ?', ['Un remplacement de courroie à l’identique', 'Une trieuse mise en service pour sept ans', 'Le lavage de la trieuse après usage'], 1, 'La trieuse forme un matériel durable.'],
    ['Quel bien est normalement non amorti dans ce cas simple ?', ['Une chambre froide', 'Une serre', 'Un terrain agricole nu sans limitation d’usage'], 2, 'L’utilisation du terrain nu donnée dans l’énoncé est sans limite prévisible.'],
    ['Que représente une dotation à l’amortissement ?', ['La part calculée de consommation du bien sur la période', 'Le remboursement du prêt', 'La somme versée au fournisseur'], 0, 'La dotation est une charge calculée qui suit le plan du bien.'],
  ]),
  'uc4-lineaire-vnc': questions([
    ['Quelle base retenir pour un bien de 8 400 € avec une valeur résiduelle retenue de 400 € ?', ['8 800 €', '8 000 €', '8 400 €'], 1, 'La valeur résiduelle se déduit de la valeur brute.'],
    ['Quel est le taux linéaire sur cinq ans ?', ['5 %', '25 %', '20 %'], 2, '100 % ÷ 5 = 20 % par année entière.'],
    ['Valeur brute 9 000 €, cumul 2 700 €. Quelle VNC ?', ['6 300 €', '11 700 €', '2 700 €'], 0, 'La VNC se calcule en retirant les amortissements cumulés de la valeur brute.'],
  ]),
  'uc4-prorata': questions([
    ['Le bien est acheté en mars et mis en service en mai. Quel point de départ retenir ici ?', ['La date de mise en service en mai', 'La date de règlement', 'Le 1er janvier'], 0, 'Dans ce cas, les avantages commencent à être consommés à la mise en service.'],
    ['Avec la convention du cours, combien de jours du 1er juillet à la clôture ?', ['181', '180', '184'], 1, 'Six mois conventionnels complets font 180 jours.'],
    ['Annuité théorique de 720 €, période retenue de 90 jours sur 360. Quelle première dotation ?', ['360 €', '90 €', '180 €'], 2, '720 × 90 ÷ 360 = 180 €.'],
  ]),
  'uc4-tableau-amortissement': questions([
    ['Quelle opération produit l’annuité de l’année ?', ['Cumul courant − cumul précédent', 'Valeur brute + cumul courant', 'VNC + valeur brute'], 0, 'L’annuité est l’augmentation du cumul.'],
    ['Base de 3 000 €, cumul précédent de 2 700 €, dernière année. Quelle dotation reste-t-il ?', ['2 700 €', '600 €', '300 €'], 2, 'La dernière année solde la base de 3 000 €, soit 300 € restants.'],
    ['VNC finale si la valeur brute est de 5 500 € et la résiduelle de 500 € ?', ['0 €', '500 €', '5 000 €'], 1, 'Le cumul final est 5 000 €, donc la VNC finale est 500 €.'],
  ]),
  'uc4-debit-credit': questions([
    ['Comment augmente une dette fournisseur ?', ['Au crédit du compte fournisseur', 'Au débit du compte fournisseur', 'Au débit de la banque'], 0, 'Une dette augmente au crédit de son compte de passif.'],
    ['Comment enregistrer l’augmentation d’une charge ?', ['Au crédit de la charge', 'Au débit de la charge', 'Au crédit du client'], 1, 'Le compte de charge augmente au débit.'],
    ['À quoi sert le contrôle débit = crédit ?', ['À certifier le choix des comptes', 'À démontrer le règlement effectif', 'À vérifier l’équilibre arithmétique'], 2, 'Les comptes, dates et pièces justificatives se contrôlent séparément.'],
  ]),
  'uc4-achats-ventes': questions([
    ['Compte à créditer pour un achat d’électricité à terme ?', ['512 Banque', '401 Fournisseurs', '411 Clients'], 1, 'La facture fait naître une dette fournisseur avant le paiement.'],
    ['Quel compte débiter pour une vente de produits à terme ?', ['512 Banque', '701 Ventes', '411 Clients'], 2, 'La créance augmente au débit du compte client.'],
    ['Au paiement d’une facture fournisseur déjà saisie, quel compte débiter ?', ['401 Fournisseurs', '606 Fournitures', '512 Banque'], 0, 'Le débit du fournisseur réduit la dette. Le crédit de la banque traduit la sortie.'],
  ]),
  'uc4-tva': questions([
    ['375 € HT à 20 %. Quel TTC ?', ['450 €', '395 €', '300 €'], 0, '75 € de TVA s’ajoutent aux 375 € HT.'],
    ['Quel compte pour la TVA d’un achat d’immobilisation intégralement déductible ?', ['44571', '44566', '44562'], 2, '44562 correspond à la TVA sur immobilisations.'],
    ['Pour une vente taxable du cas, où porter la TVA ?', ['Au débit de 44566', 'Au crédit de 44571', 'Au débit du produit'], 1, 'La TVA collectée est constatée au crédit de 44571.'],
  ]),
  'uc4-grand-livre': questions([
    ['Sur quelle base regrouper les lignes dans le grand livre ?', ['Le montant TTC', 'Le numéro de compte', 'Le fournisseur uniquement'], 1, 'Chaque compte permet de retrouver ses mouvements.'],
    ['Débit client de 720 € et crédit de 300 €. Quel solde ?', ['420 € créditeur', '1 020 € débiteur', '420 € débiteur'], 2, 'Le débit dépasse le crédit de 420 €, ce qui donne un solde débiteur.'],
    ['Quel montant reporter dans 512 pour un encaissement déjà saisi au débit pour 221 € ?', ['221 € au débit', '221 € au crédit', 'Le montant HT au débit'], 0, 'Le report reprend la ligne source sans changer ni le sens ni le montant.'],
  ]),
};
