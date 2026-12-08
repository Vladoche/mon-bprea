export const questions = [
  {
    "section": "uc4-charges-ateliers",
    "q": "Quelle règle convient pour une dépense commune sans base fiable de ventilation ?",
    "options": [
      "La laisser parmi les charges communes et conserver sa pièce",
      "L’affecter entièrement à l’atelier qui a le plus de ventes",
      "La supprimer du rapprochement avec la balance"
    ],
    "answer": 0,
    "why": "La charge reste visible dans le bon périmètre et aucune marge d’atelier ne dépend d’une estimation arbitraire."
  },
  {
    "section": "uc4-charges-ateliers",
    "q": "Un tunnel est loué à l’année pour un seul atelier. Comment qualifier ce loyer dans l’étude du seuil à capacité constante ?",
    "options": [
      "Une charge directe et toujours variable",
      "Une charge directe qui peut être fixe sur la plage de volumes étudiée",
      "Une charge de trésorerie à exclure de tout coût"
    ],
    "answer": 1,
    "why": "Le lien à l’atelier et le comportement face au volume relèvent de deux classements différents."
  },
  {
    "section": "uc4-marge-brute",
    "q": "Quel produit d’activité est attribué au plein champ dans le cas 1 ?",
    "options": [
      "28 600 euros",
      "17 800 euros",
      "29 800 euros"
    ],
    "answer": 2,
    "why": "28 000 de ventes plus 1 200 de variation positive et 600 d’aide donnent 29 800."
  },
  {
    "section": "uc4-marge-brute",
    "q": "Quel est le solde de marge après structure quand les 600 euros de recette et les 400 de charges non attribuées sont intégrés ?",
    "options": [
      "15 200 euros",
      "15 000 euros",
      "34 100 euros"
    ],
    "answer": 0,
    "why": "33 700 + 600 − 400 − 18 700 = 15 200. Les marges des deux ateliers restent séparément inchangées."
  },
  {
    "section": "uc4-ateliers-comparaison",
    "q": "Quel rapport éclaire une décision si le principal facteur rare est la main-d’œuvre ?",
    "options": [
      "La seule marge totale par atelier",
      "La marge par heure, complétée par les heures de pointe",
      "La marge par lot en mélangeant deux conditionnements différents"
    ],
    "answer": 1,
    "why": "Le rapport cible la ressource disponible. Les heures de pointe vérifient la capacité à déplacer ou augmenter l’activité."
  },
  {
    "section": "uc4-ateliers-comparaison",
    "q": "Quelle marge brute par hectare résulte du plein champ dans le cas 1 ?",
    "options": [
      "15 900 euros par hectare",
      "17 800 euros par hectare",
      "8 900 euros par hectare"
    ],
    "answer": 2,
    "why": "La marge totale de 17 800 est divisée par 2 hectares."
  },
  {
    "section": "uc4-cout-seuil",
    "q": "Au prix de 30 euros et au coût variable de 18 euros, quel est le seuil de volume pour 9 000 euros de frais fixes ?",
    "options": [
      "750 lots",
      "1 000 lots",
      "1 200 lots"
    ],
    "answer": 0,
    "why": "Le lot apporte 12 euros de contribution. 9 000 ÷ 12 = 750."
  },
  {
    "section": "uc4-cout-seuil",
    "q": "Quel solde obtient-on avec 900 lots à 27 euros, 18 euros de variable par lot et 9 000 euros de fixe ?",
    "options": [
      "900 euros de bénéfice",
      "900 euros de déficit",
      "1 800 euros de bénéfice"
    ],
    "answer": 1,
    "why": "La contribution vaut 900 × 9 = 8 100 et laisse un déficit de 900 après les frais fixes."
  },
  {
    "section": "uc4-cout-seuil",
    "q": "Au prix égal au coût variable unitaire, avec frais fixes positifs, quel seuil le modèle fournit-il ?",
    "options": [
      "Zéro lot",
      "Le volume actuel divisé par les frais fixes",
      "Aucun volume rentable avec ces paramètres"
    ],
    "answer": 2,
    "why": "La contribution unitaire vaut zéro. Aucune quantité ne permet de couvrir les frais fixes positifs."
  },
  {
    "section": "uc4-bilan-fonctionnel",
    "q": "Où figurent les 36 000 euros d’amortissements dans le reclassement du cas 3 ?",
    "options": [
      "Dans les ressources stables, avec l’emploi immobilisé repris en brut",
      "Dans les dettes d’exploitation",
      "En soustraction des disponibilités"
    ],
    "answer": 0,
    "why": "Le passage au brut réintègre symétriquement ces montants aux deux côtés de la lecture fonctionnelle."
  },
  {
    "section": "uc4-bilan-fonctionnel",
    "q": "Quelle donnée faut-il demander si seul le net de l’immobilisé est fourni ?",
    "options": [
      "Le tarif bancaire de la ferme",
      "Le brut et ses amortissements et dépréciations",
      "Le nombre de factures de vente du dernier mois"
    ],
    "answer": 1,
    "why": "La lecture fonctionnelle ne peut pas retrouver le brut et ses correctifs à partir du seul net."
  },
  {
    "section": "uc4-fonds-roulement",
    "q": "Quel fonds de roulement résulte du cas 3 ?",
    "options": [
      "11 000 euros",
      "−22 000 euros",
      "22 000 euros"
    ],
    "answer": 2,
    "why": "La différence entre 142 000 de ressources stables et 120 000 d’emplois stables est de 22 000."
  },
  {
    "section": "uc4-fonds-roulement",
    "q": "Quel effet l’achat de 18 000 financé par 12 000 de dette nouvelle produit-il sur le FR ?",
    "options": [
      "Il diminue de 6 000 euros",
      "Il augmente de 12 000 euros",
      "Il diminue de 18 000 euros"
    ],
    "answer": 0,
    "why": "Les emplois stables croissent de 18 000 et les ressources seulement de 12 000."
  },
  {
    "section": "uc4-besoin-roulement",
    "q": "Quel BFR hors exploitation résulte de 2 500 euros de TVA d’équipement et de 6 500 euros de dette d’équipement ?",
    "options": [
      "9 000 euros",
      "−4 000 euros",
      "4 000 euros"
    ],
    "answer": 1,
    "why": "Les créances moins dettes hors exploitation donnent 2 500 − 6 500."
  },
  {
    "section": "uc4-besoin-roulement",
    "q": "Le règlement du fournisseur d’équipement élève le BFR total à combien, avant récupération de TVA et sans autre mouvement ?",
    "options": [
      "4 500 euros",
      "15 000 euros",
      "17 500 euros"
    ],
    "answer": 2,
    "why": "La dette hors exploitation se solde, ce qui élève le BFR de 6 500 à partir de 11 000."
  },
  {
    "section": "uc4-tresorerie-nette",
    "q": "Quel double contrôle donne la trésorerie nette de référence ?",
    "options": [
      "22 000 − 11 000 et 13 000 − 2 000",
      "22 000 + 11 000 et 13 000 + 2 000",
      "15 000 − 4 000 et 2 000 − 13 000"
    ],
    "answer": 0,
    "why": "Chaque calcul donne 11 000 euros, par les cycles de financement puis par les soldes de trésorerie."
  },
  {
    "section": "uc4-tresorerie-nette",
    "q": "Quels flux peuvent dégrader le point bas malgré un solde final positif ?",
    "options": [
      "Les seules charges d’amortissement de l’année",
      "Un paiement qui précède le prêt ou l’encaissement attendu",
      "Le seul calcul du total de capitaux propres"
    ],
    "answer": 1,
    "why": "Le budget en dates et heures met en évidence des besoins que le solde final peut masquer."
  },
  {
    "section": "uc4-ratios-financiers",
    "q": "Quel dénominateur est utilisé pour la rentabilité économique dans ce module ?",
    "options": [
      "Les ventes de l’année",
      "Les capitaux propres seuls",
      "L’actif immobilisé net augmenté du BFRE"
    ],
    "answer": 2,
    "why": "La convention retenue rapporte le résultat d’exploitation à l’immobilisé net et au besoin du cycle."
  },
  {
    "section": "uc4-ratios-financiers",
    "q": "Quelle lecture de la liquidité de 137,33 % est justifiée à la date du cas ?",
    "options": [
      "L’actif circulant dépasse les dettes à court terme selon la convention, et les échéances restent à examiner",
      "Toutes les dettes peuvent nécessairement être réglées le jour même",
      "Le résultat net égale 137,33 % des dettes"
    ],
    "answer": 0,
    "why": "Le rapport entre deux masses ne démontre ni leur disponibilité simultanée ni leur vitesse de réalisation."
  },
  {
    "section": "uc4-endettement-remboursement",
    "q": "Quel montant de l’annuité de 9 500 réduit l’encours de principal du cas ?",
    "options": [
      "1 500 euros",
      "8 000 euros",
      "9 500 euros"
    ],
    "answer": 1,
    "why": "Le principal payé vaut 8 000. Les intérêts de 1 500 sont un coût du financement."
  },
  {
    "section": "uc4-endettement-remboursement",
    "q": "Quel calcul donne la couverture de l’annuité du cas ?",
    "options": [
      "9 500 ÷ 20 000",
      "70 000 ÷ 142 000",
      "16 500 ÷ 9 500"
    ],
    "answer": 2,
    "why": "La couverture rapproche la CAF et l’annuité, soit environ 173,68 % dans ce scénario."
  },
  {
    "section": "uc4-comparaison-scenarios",
    "q": "Quel effet isolé un retard client de 8 000 produit-il dans le cas ?",
    "options": [
      "Le BFRE augmente à 23 000 et la TN diminue à 3 000",
      "Le FR augmente à 30 000 et le BFRE reste à 15 000",
      "Le résultat diminue forcément de 8 000"
    ],
    "answer": 0,
    "why": "Le même montant se déplace des disponibilités vers les créances à la date comparée, à autres données constantes."
  },
  {
    "section": "uc4-comparaison-scenarios",
    "q": "À combien revient la TN si le retard client et l’investissement se cumulent ?",
    "options": [
      "5 000 euros",
      "−3 000 euros",
      "3 000 euros"
    ],
    "answer": 1,
    "why": "Le FR de 16 000 moins le BFR total de 19 000 donne −3 000."
  },
  {
    "section": "uc4-diagnostic-gestion",
    "q": "Quelle réponse articule un constat et une condition de décision ?",
    "options": [
      "L’atelier est rentable donc l’équipement est payable",
      "Le projet devrait être mieux défini sans autre chiffrage",
      "Le cumul dégrade la TN à −3 000, vérifie le prêt et les dates de règlement avant d’engager l’achat"
    ],
    "answer": 2,
    "why": "Le constat associe une mesure de financement, les éléments qui peuvent la modifier et une décision vérifiable."
  },
  {
    "section": "uc4-diagnostic-gestion",
    "q": "Dans le budget de la semaine, quelle TVA est disponible pour payer le matériel si son arrivée n’a pas été confirmée ?",
    "options": [
      "Aucun montant de TVA dans le scénario de flux certains",
      "2 500 euros dès le lundi",
      "6 500 euros au moment où le fournisseur est payé"
    ],
    "answer": 0,
    "why": "La TVA attendue fait l’objet d’une variante conditionnelle. Seuls les flux confirmés entrent dans le scénario certain."
  },
  {
    "section": "uc4-regime-fiscal-ba",
    "q": "Pour une ferme individuelle sans option ni règle particulière en 2027, quel régime pour 129 200 euros de recettes moyennes au sens fiscal ?",
    "options": [
      "Réel simplifié",
      "Micro-BA",
      "Réel normal"
    ],
    "answer": 1,
    "why": "La première borne du régime de droit commun est incluse pour 2026 à 2028."
  },
  {
    "section": "uc4-regime-fiscal-ba",
    "q": "Quelle conclusion pour une moyenne de 421 001 euros en 2027 sous les hypothèses du cas ?",
    "options": [
      "Micro-BA",
      "Réel simplifié",
      "Réel normal"
    ],
    "answer": 2,
    "why": "La moyenne dépasse le plafond du réel simplifié de 421 000 euros."
  },
  {
    "section": "uc4-regime-fiscal-ba",
    "q": "Quelles années de recettes servent au calcul du cas 2027 ?",
    "options": [
      "2024, 2025 et 2026",
      "2025, 2026 et 2027",
      "2026, 2027 et 2028"
    ],
    "answer": 0,
    "why": "La moyenne de droit commun se construit sur les trois années consécutives précédant l’année examinée."
  }
];
