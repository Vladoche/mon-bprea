const questions = rows => rows.map(([q, options, answer, why]) => ({ q, options, answer, why }));

export const synthesisQuizzes = {
  'uc4-balance-resultat': questions([
    ['Le compte 6031 est créditeur de 240 €. Quel signe prend-il dans les charges ?', ['−240 €', '+240 €', '0 €'], 0, 'Un solde créditeur réduit les achats consommés.'],
    ['Pour un stock de légumes de 820 € au début et 640 € à la fin, quelle variation figure dans les produits ?', ['+180 €', '−180 €', '+640 €'], 1, 'La production stockée vaut stock final moins stock initial.'],
    ['La balance des comptes de gestion présente des totaux de soldes différents. Que peux-tu établir si ces comptes sont exhaustifs ?', ['Le bilan complet', 'L’échéancier des dettes', 'Le compte de résultat'], 2, 'Les classes de bilan absentes expliquent que les deux totaux soient différents.'],
  ]),
  'uc4-resultat-exercice': questions([
    ['Les charges totalisent 32 800 € et les produits 34 250 €. Quel résultat reporter ?', ['−1 450 €', '+1 450 €', '+67 050 €'], 1, '34 250 − 32 800 = 1 450 € de bénéfice.'],
    ['Une échéance de 2 000 € se compose de 1 850 € de principal et 150 € d’intérêts. Quelle charge en découle ?', ['150 €', '1 850 €', '2 000 €'], 0, 'Les intérêts sont une charge. Le principal rembourse une dette.'],
    ['Un client doit encore 3 400 € pour une vente livrée et facturée. Quel poste traduit le montant à encaisser ?', ['La caisse', 'Une dotation', 'Une créance client'], 2, 'Le montant dû subsiste dans le compte client.'],
  ]),
  'uc4-bilan-synthese': questions([
    ['Un matériel a coûté 13 500 € et ses amortissements cumulés valent 4 200 €. Quel net, sans dépréciation ?', ['4 200 €', '9 300 €', '17 700 €'], 1, 'Le net vaut le brut moins le cumul, soit 9 300 €.'],
    ['L’annexe indique seulement que la VNC est de 6 400 €. Que renseigner ?', ['Brut 6 400 € et amortissements nuls', 'Amortissements de 6 400 €', 'Net 6 400 €, brut et amortissements indisponibles'], 2, 'Plusieurs couples brut et amortissements peuvent donner le même net.'],
    ['Le 108 a été soldé par virement au 101. Que faut-il faire au bilan ?', ['Retenir le capital après virement', 'Ajouter le virement une deuxième fois', 'Annuler le résultat de l’exercice'], 0, 'Le 101 reprend déjà l’effet du virement.'],
  ]),
  'uc4-bilans-comparaison': questions([
    ['Les dettes passent de 24 200 € à 19 800 €. Quelle variation clôture moins ouverture ?', ['+4 400 €', '−4 400 €', '−19 800 €'], 1, '19 800 − 24 200 = −4 400 €.'],
    ['Un capital de 27 000 € reçoit tout le bénéfice de 2 150 € lors de l’affectation. Quel nouveau capital ?', ['24 850 €', '27 000 €', '29 150 €'], 2, 'Le bénéfice est transféré au capital pour un montant de 2 150 €.'],
    ['Quel document permet de distinguer cession et amortissement derrière une baisse du matériel net ?', ['Le registre des immobilisations', 'Le relevé des heures de récolte', 'Le calendrier des paiements clients'], 0, 'Le registre suit les entrées, sorties et amortissements par bien.'],
  ]),
  'uc4-production-exercice': questions([
    ['Une ferme vend 9 300 € de sa récolte, déstocke pour 750 € et autoconsomme 120 € au coût. Quelle production ?', ['9 300 €', '10 170 €', '8 670 €'], 2, '9 300 − 750 + 120 = 8 670 €.'],
    ['Quel poste correspond aux produits fabriqués durant N et conservés en stock au-delà de N ?', ['La production stockée', 'Les ventes de marchandises', 'Les produits financiers'], 0, 'Les inventaires enregistrent la variation de la production stockée au coût retenu.'],
    ['Où intervient le coût des marchandises revendues ?', ['Dans la production immobilisée', 'Dans la marge commerciale', 'Dans le remboursement du principal'], 1, 'La marge commerciale mesure les ventes de marchandises diminuées de leur coût.'],
  ]),
  'uc4-valeur-ajoutee': questions([
    ['Production 14 800 €, marge commerciale 600 €, consommations de tiers 6 900 €. Quelle VA ?', ['7 900 €', '8 500 €', '15 400 €'], 1, '14 800 + 600 − 6 900 = 8 500 €.'],
    ['Quel coût relève ici des consommations de tiers ?', ['Les intérêts d’emprunt', 'La dotation du tracteur', 'Le service de conditionnement facturé par un prestataire'], 2, 'Le conditionnement sous-traité est un service extérieur consommé.'],
    ['Le coût de revente figure déjà dans la marge commerciale. Comment l’intégrer à la VA ?', ['Garder la marge commerciale telle quelle', 'Retrancher le coût une nouvelle fois', 'Ajouter le coût à la production stockée'], 0, 'Une seconde soustraction diminuerait artificiellement la VA.'],
  ]),
  'uc4-excedent-brut': questions([
    ['VA 10 400 €, subventions d’exploitation 750 €, taxes 650 €, personnel 6 800 €. Quel EBE ?', ['3 700 €', '4 350 €', '2 950 €'], 0, '10 400 + 750 − 650 − 6 800 = 3 700 €.'],
    ['Une quote-part de subvention d’investissement est virée au résultat. Où intervient-elle dans la grille ?', ['Dans les subventions ajoutées à la VA pour l’EBE', 'Après l’EBE, dans le résultat d’exploitation du cas', 'Directement en trésorerie à la clôture'], 1, 'L’aide d’investissement suit un traitement distinct du soutien au fonctionnement.'],
    ['Comment nommer un EBE de −620 € ?', ['Résultat financier', 'Revenu disponible', 'Insuffisance brute d’exploitation'], 2, 'Le signe négatif traduit une insuffisance à ce niveau de calcul.'],
  ]),
  'uc4-sig-resultat-caf': questions([
    ['Résultat d’exploitation 3 450 €, intérêts 620 €, produits financiers 70 €. Quel résultat courant ?', ['3 450 €', '4 000 €', '2 900 €'], 2, '3 450 + 70 − 620 = 2 900 €.'],
    ['Résultat 2 400 €, dotations 1 300 €, prix de cession 900 € et VNC sortie 500 €. CAF du cas ?', ['3 300 €', '5 100 €', '2 000 €'], 0, '2 400 + 1 300 + 500 − 900 = 3 300 €.'],
    ['Quel document complète la CAF pour connaître la date des paiements possibles ?', ['Le registre des parts sociales seul', 'Le plan de trésorerie', 'Le détail du taux d’amortissement seul'], 1, 'Le plan de trésorerie situe les entrées et sorties dans le temps.'],
  ]),
  'uc4-charges-ateliers': questions([
    ['Le bulletin de paie concerne exclusivement la récolte de framboises. Quel traitement analytique est possible ?', ['Tout mettre au foncier', 'Affecter la charge à l’atelier framboises selon cette pièce', 'Ventiler également sur tous les ateliers'], 1, 'La pièce permet une affectation directe à la récolte concernée.'],
    ['Quelle caractéristique rend une charge variable dans un modèle ?', ['Son numéro de compte', 'L’existence d’un seul document', 'Son évolution en fonction du niveau d’activité'], 2, 'Le comportement du coût par rapport au volume fonde ce classement.'],
    ['Une assurance commune est de 960 € sans clé documentée. Comment la présenter ?', ['Charge de structure commune identifiée', '480 € par atelier même si leurs risques diffèrent', 'Charge ignorée pour améliorer le rapprochement'], 0, 'Conserve sa traçabilité et son montant global.'],
  ]),
  'uc4-marge-brute': questions([
    ['Produit d’activité 6 800 €, charges opérationnelles 2 450 €. Quelle marge brute ?', ['9 250 €', '4 350 €', '2 450 €'], 1, '6 800 − 2 450 = 4 350 €.'],
    ['Dans le périmètre du module, les ventes valent 4 800 €, la production stockée −250 € et l’aide affectée 350 €. Quel produit d’activité ?', ['4 900 €', '4 800 €', '5 400 €'], 0, '4 800 − 250 + 350 = 4 900 €.'],
    ['Quel montant reste à confronter à la marge brute globale ?', ['Le stock initial seul', 'Uniquement les ventes TTC', 'Les charges de structure et postes hors périmètre'], 2, 'Ces charges et produits interviennent dans d’autres postes de l’exploitation.'],
  ]),
  'uc4-ateliers-comparaison': questions([
    ['L’atelier A dégage 3 300 € sur 1 100 m², B 4 200 € sur 2 100 m². Quel atelier a la meilleure marge au m² ?', ['A', 'B', 'Égalité'], 0, 'A atteint 3 €/m² et B 2 €/m².'],
    ['Une production occupe 0,35 ha. Combien de m² ?', ['350 m²', '3 500 m²', '35 000 m²'], 1, '0,35 × 10 000 = 3 500 m².'],
    ['Que faut-il pour comparer la marge par heure de deux ateliers ?', ['La TVA de chaque atelier', 'Les dates de plantation uniquement', 'Des heures par atelier calculées sur le même périmètre'], 2, 'Le dénominateur doit correspondre aux opérations qui ont produit la marge.'],
  ]),
  'uc4-cout-seuil': questions([
    ['Charges totales 4 900 € pour 700 lots vendables. Quel coût moyen par lot ?', ['70 €', '7 €', '0,14 €'], 1, '4 900 ÷ 700 = 7 € par lot.'],
    ['Frais fixes de 3 000 € et taux de contribution de 25 %. Quel seuil de chiffre d’affaires ?', ['12 000 €', '750 €', '3 750 €'], 0, '3 000 ÷ 0,25 = 12 000 €.'],
    ['Le coût variable par unité dépasse le prix. Quel effet a une augmentation des ventes à paramètres constants ?', ['Elle garantit d’atteindre le seuil', 'Elle annule les frais fixes', 'Elle aggrave la perte du modèle'], 2, 'Chaque unité ajoute une contribution négative.'],
  ]),
  'uc4-bilan-fonctionnel': questions([
    ['Dans la présentation fonctionnelle du module, quelle valeur prendre pour les emplois stables ?', ['Le brut des immobilisations', 'Le net augmenté des stocks', 'Le total de la banque'], 0, 'Les immobilisations sont reprises au brut avec reclassement du cumul des amortissements.'],
    ['Où est classée la dette due au fournisseur du nouveau pressoir ?', ['Dettes d’exploitation', 'Dettes hors exploitation', 'Disponibilités'], 1, 'Elle découle de l’acquisition d’une immobilisation.'],
    ['Où apparaissent les découverts du cas ?', ['Dans les stocks', 'Dans les ressources stables', 'En trésorerie passive'], 2, 'Le financement bancaire de trésorerie est suivi dans son propre poste.'],
  ]),
  'uc4-fonds-roulement': questions([
    ['Ressources stables de 54 000 € et immobilisations brutes de 48 600 €. Quel FR ?', ['−5 400 €', '+5 400 €', '+102 600 €'], 1, '54 000 − 48 600 = 5 400 €.'],
    ['Quel effet a une acquisition supplémentaire comptant de 6 000 € à autres postes stables inchangés ?', ['FR en hausse de 6 000 €', 'FR inchangé', 'FR en baisse de 6 000 €'], 2, 'Les emplois stables augmentent du montant de l’acquisition.'],
    ['Que faut-il rapprocher d’un FR de 2 000 € pour expliquer la trésorerie nette ?', ['Le BFR', 'Le taux d’amortissement du seul tracteur', 'La surface totale uniquement'], 0, 'La trésorerie nette se retrouve par FR − BFR.'],
  ]),
  'uc4-besoin-roulement': questions([
    ['Stocks 1 800 €, clients 2 300 €, fournisseurs courants 2 900 €. Quel BFRE simple ?', ['1 200 €', '4 100 €', '7 000 €'], 0, '1 800 + 2 300 − 2 900 = 1 200 €.'],
    ['Un client règle 900 € d’une vente déjà comptabilisée. À autres postes fixes, quel effet sur le BFRE ?', ['Hausse de 900 €', 'Baisse de 900 €', 'Aucun effet'], 1, 'La créance client diminue de 900 €.'],
    ['Le BFRE vaut 5 100 € et le BFRHE −2 400 €. Quel BFR total ?', ['7 500 €', '−2 700 €', '2 700 €'], 2, '5 100 + (−2 400) = 2 700 €.'],
  ]),
  'uc4-tresorerie-nette': questions([
    ['FR 1 600 €, BFR 2 900 €. Quelle trésorerie nette ?', ['+1 300 €', '−1 300 €', '+4 500 €'], 1, '1 600 − 2 900 = −1 300 €.'],
    ['La caisse vaut 450 € et le découvert bancaire 1 900 €. Quelle TN ?', ['−1 450 €', '+1 450 €', '+2 350 €'], 0, 'Les disponibilités de 450 € sont diminuées du découvert de 1 900 €.'],
    ['Quel phénomène peut expliquer un bénéfice et une trésorerie tendue à la même date ?', ['Un tableau de dettes à zéro et toutes ventes payées sans décaissements', 'Le seul numéro du compte capital', 'Des créances en hausse et des remboursements à payer'], 2, 'Le résultat peut être positif alors que les recettes ne sont pas encore encaissées.'],
  ]),
  'uc4-ratios-financiers': questions([
    ['Dettes de 31 500 € et total du passif de 70 000 €. Quel taux d’endettement global selon le cours ?', ['45,00 %', '55,00 %', '22,22 %'], 0, '31 500 ÷ 70 000 = 45 %.'],
    ['Les capitaux propres sont nuls. Comment présenter la rentabilité financière ?', ['0 %', 'Non calculable dans le modèle', '100 %'], 1, 'Une division par zéro ne donne aucun taux interprétable.'],
    ['Sur quoi s’appuie la rentabilité économique du cours ?', ['Le résultat net et les seules disponibilités', 'La dette et les produits exceptionnels', 'Le résultat d’exploitation et l’actif économique'], 2, 'L’actif économique retenu vaut immobilisations nettes plus BFRE.'],
  ]),
  'uc4-endettement-remboursement': questions([
    ['Il reste 16 000 € de principal, dont 3 200 € exigibles sous douze mois. Quel principal au-delà ?', ['19 200 €', '12 800 €', '3 200 €'], 1, '16 000 − 3 200 = 12 800 €.'],
    ['Le capital remboursé en N est 5 000 € et les intérêts 900 €. Total payé hors assurance ?', ['4 100 €', '5 000 €', '5 900 €'], 2, 'Le paiement de l’emprunt additionne principal et intérêts.'],
    ['Quel document permet d’anticiper les mois sous tension malgré une CAF positive ?', ['L’échéancier de dette rapproché des encaissements prévus', 'Le premier numéro du compte de produits', 'Le résultat exceptionnel seul'], 0, 'Les dates et les sommes exigibles déterminent le besoin de caisse.'],
  ]),
  'uc4-comparaison-scenarios': questions([
    ['Un projet ajoute 2 600 € de ventes et 1 500 € de coûts variables, à autres postes constants. Quel supplément d’EBE ?', ['1 100 €', '4 100 €', '2 600 €'], 0, 'En l’absence d’autres changements, les produits supplémentaires moins les coûts donnent 1 100 €.'],
    ['Seuls 800 € de ces ventes sont encaissés et les 1 500 € sont payés. Quel effet de caisse hors TVA ?', ['+1 100 €', '−700 €', '+800 €'], 1, '800 − 1 500 = −700 €.'],
    ['Quel élément garder constant pour comparer un projet au maintien ?', ['Le résultat, quel que soit le projet', 'La dette, même lorsque le projet est financé', 'La période et le périmètre de comparaison'], 2, 'Un rapprochement interprétable repose sur la même période et le même périmètre.'],
  ]),
  'uc4-diagnostic-gestion': questions([
    ['Quel ensemble est utile pour concilier activité rentable et risque de paiement ?', ['La seule marge par m²', 'EBE, BFR, échéancier et calendrier des encaissements', 'Le nom du matériel et sa date de mise en service uniquement'], 1, 'L’analyse relie les performances, le financement du cycle et les dates de règlement.'],
    ['Quelle préconisation est argumentée lorsque le projet crée une tension de trésorerie ?', ['Lancer sans réserve dès que l’EBE croît', 'Abandonner sur la base de la surface seule', 'Tester le projet si l’échéancier et l’acompte client couvrent la période de tension'], 2, 'La décision tient compte d’une contrainte mesurable et d’une condition à vérifier.'],
    ['L’énoncé cite CAF/CREN sans définir CREN. Que faire ?', ['Demander la convention du centre et traiter les indicateurs définis', 'Choisir comme dénominateur les charges courantes', 'Assimiler automatiquement le ratio au taux de rentabilité'], 0, 'La signification et la formule doivent être établies avant le calcul.'],
  ]),
  'uc4-degressif-conditions': questions([
    ['Un matériel agricole éligible sur six ans a quel coefficient dans l’exercice ?', ['1,25', '1,75', '2,25'], 1, 'Cinq et six ans relèvent du coefficient 1,75.'],
    ['Un bien neuf éligible est acquis le 27 décembre. Quel prorata fiscal annuel avec clôture au 31 décembre ?', ['1/12', '5/360', '0/12'], 0, 'Le mois d’acquisition compte intégralement.'],
    ['Quelle hypothèse est requise dans le cas agricole proposé ?', ['Matériel d’occasion au micro-BA', 'Valeur de revente imposée par le cours', 'Matériel éligible et exploitation imposée au réel'], 2, 'L’éligibilité du bien et le régime fiscal font partie des données du cas.'],
  ]),
  'uc4-degressif-tableau': questions([
    ['Base restante 4 800 €, taux dégressif 35 %, deux ans restants. Quelle annuité retenir ?', ['1 680 €', '3 120 €', '2 400 €'], 2, 'Le linéaire sur le reliquat vaut 2 400 € et dépasse 1 680 €.'],
    ['Les deux annuités sont exactement égales. Quelle convention suit le tableau du module ?', ['Conserver le dégressif pour cette clôture', 'Appliquer les deux montants', 'Reporter toute l’annuité'], 0, 'Le modèle bascule lorsque le quotient linéaire devient strictement supérieur.'],
    ['À quoi applique-t-on le taux en deuxième année intégralement dégressive ?', ['Au coût d’origine chaque année', 'À la valeur restante avant annuité', 'À l’annuité de première année'], 1, 'La première annuité a diminué la valeur restant à amortir.'],
  ]),
  'uc4-degressif-minimum': questions([
    ['Minimum linéaire cumulé de 7 200 €, cumul déjà pratiqué 6 650 €. Quel minimum annuel ?', ['550 €', '6 650 €', '7 200 €'], 0, '7 200 − 6 650 = 550 €, que la clôture doit encore couvrir.'],
    ['Minimum cumulé 4 000 €, cumul déjà pratiqué 4 300 €. Quel minimum annuel nécessaire ?', ['300 €', '0 €', '4 300 €'], 1, 'Le cumul passé dépasse déjà la limite cumulée.'],
    ['Un minimum annuel de 450 € et un plafond de 1 300 € sont établis. Quel choix satisfait les deux limites ?', ['1 400 €', '400 €', '450 €'], 2, 'L’égalité au minimum est permise et le plafond n’est pas franchi.'],
  ]),
  'uc4-regime-fiscal-ba': questions([
    ['Pour le régime de plein droit du cas individuel établi en 2026, quelles années entrent dans la moyenne ?', ['2026 seulement', '2023, 2024 et 2025', '2024, 2025 et 2026'], 1, 'L’appréciation du régime prend les trois années précédant l’année d’imposition.'],
    ['Moyenne des recettes retenues de 129 200 € pour 2026, sans option ni cas particulier. Quel régime ?', ['Micro-BA', 'Réel simplifié', 'Réel normal'], 0, 'La limite du micro-BA comprend le seuil de 129 200 €.'],
    ['Il manque la forme juridique, les options et deux années de recettes. Quel constat faire ?', ['Réel normal de plein droit', 'Micro-BA confirmé par le chiffre d’affaires disponible', 'Informations insuffisantes pour conclure'], 2, 'Le barème seul ne permet pas de trancher sans les données déterminantes.'],
  ]),
};
