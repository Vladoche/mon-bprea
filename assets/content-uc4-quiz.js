const questions = items => items.map(([q, options, answer, why]) => ({ q, options, answer, why }));

export const accountingQuizzes = {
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
