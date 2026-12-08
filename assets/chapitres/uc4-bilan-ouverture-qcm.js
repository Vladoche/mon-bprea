export const questions = [
  {
    "section": "uc4-inventaire",
    "q": "Un inventaire physique est établi deux jours avant l’ouverture. Des livraisons sont intervenues ensuite. Quelle quantité retenir ?",
    "options": [
      "La quantité du relevé physique seulement.",
      "La quantité comptée ajustée des entrées et sorties établies jusqu’à l’ouverture.",
      "La quantité moyenne entre les dates."
    ],
    "answer": 1,
    "why": "Le bilan décrit une date. Rapprocher quantités physiques et mouvements datés permet de l’atteindre. Une moyenne ne représente aucune quantité justifiée à cette date."
  },
  {
    "section": "uc4-inventaire",
    "q": "La ferme utilise une motteuse en copropriété. Quel montant de départ inscrire dans le cas où elle en détient le quart ?",
    "options": [
      "Le coût entier, puisque la motteuse est utilisée régulièrement.",
      "Le montant du dernier versement uniquement.",
      "Le coût d’entrée justifié de sa quote-part."
    ],
    "answer": 2,
    "why": "Le poste relève du périmètre de l’exploitation et des droits établis. La facture totale est une pièce de départ. Le montant payé à une date donnée peut ne couvrir qu’une partie de la quote-part."
  },
  {
    "section": "uc4-inventaire",
    "q": "Une facture fournisseur est réglée deux jours après l’ouverture. Que vaut-elle à l’ouverture si rien n’a été payé jusque-là ?",
    "options": [
      "Une dette pour la somme restant due à cette date.",
      "Une charge à inscrire directement dans le bilan.",
      "Aucun poste puisque la facture a été payée ensuite."
    ],
    "answer": 0,
    "why": "L’ouverture décrit une date antérieure au règlement. La dette reste au bilan d’ouverture. Le paiement la réduit dans le journal du nouvel exercice."
  },
  {
    "section": "preuves-inventaire",
    "q": "Quel document détermine en priorité le montant du prêt à inscrire ?",
    "options": [
      "Le montant indiqué sur le devis du matériel financé.",
      "L’échéancier rapproché des règlements et du capital restant dû.",
      "La prochaine échéance entière, intérêts compris."
    ],
    "answer": 1,
    "why": "Le passif présente le principal restant dû dans le cas du cours. Le coût du bien et l’échéance future ne mesurent pas cette dette à la date retenue."
  },
  {
    "section": "preuves-inventaire",
    "q": "Il manque la pièce fixant la part détenue dans un outil dont le prix total est connu. Que faire ?",
    "options": [
      "Inscrire la valeur totale et la justifier par la présence du matériel.",
      "Diviser automatiquement la facture en deux.",
      "Consigner l’information manquante et vérifier les droits et la quote-part avant d’arrêter le bilan."
    ],
    "answer": 2,
    "why": "La valeur d’un poste dépend du périmètre et du montant justifié. Une hypothèse peut servir à une simulation explicite, mais il manque ici l’information nécessaire au montant définitif."
  },
  {
    "section": "uc4-actif-passif",
    "q": "Quelle paire de postes appartient à l’actif circulant dans les cas de bilan du cours ?",
    "options": [
      "Stocks de légumes et créances clients.",
      "Serre et emprunt bancaire.",
      "Matériel et dette fournisseur."
    ],
    "answer": 0,
    "why": "Le stock et les créances sont liés au cycle courant. Le matériel et la serre servent durablement et figurent à l’actif immobilisé. Les dettes appartiennent au passif."
  },
  {
    "section": "uc4-actif-passif",
    "q": "Quel bloc explique le financement d’un terrain inscrit à l’actif ?",
    "options": [
      "Les produits du compte de résultat uniquement.",
      "Le passif, avec les capitaux propres et les dettes identifiés dans le bilan.",
      "Le sous-total du seul actif circulant."
    ],
    "answer": 1,
    "why": "Le bilan présente les emplois à l’actif et leurs ressources au passif. Une recette, un emprunt ou un apport n’ont pas la même nature comptable."
  },
  {
    "section": "uc4-actif-passif",
    "q": "La ferme compte 975 € de créances et 620 € de banque. Elle doit verser 970 € demain. Quelle information guide la décision ?",
    "options": [
      "Le total immobilisé confirme le paiement à la date prévue.",
      "La somme des créances et de la banque suffit pour payer demain.",
      "Les encaissements réellement disponibles à cette échéance et les autres sorties de trésorerie."
    ],
    "answer": 2,
    "why": "Les créances sont des droits à encaisser. Leur total ne dit pas quand la ferme recevra l’argent. Vérifie le calendrier des flux et les disponibilités réellement mobilisables."
  },
  {
    "section": "brut-cumul-net",
    "q": "Un équipement de 12 000 € brut a déjà 3 000 € d’amortissements cumulés. Quelle valeur nette retenir dans le cas simple ?",
    "options": [
      "9 000 €.",
      "12 000 €.",
      "15 000 €."
    ],
    "answer": 0,
    "why": "La valeur nette vaut 12 000 − 3 000 = 9 000 €. Garder le brut ignore la consommation déjà comptabilisée. Ajouter le cumul inverse son effet sur l’actif."
  },
  {
    "section": "brut-cumul-net",
    "q": "Un acheteur propose 11 000 € pour un matériel à 9 000 € net au bilan. Comment lire ces deux nombres ?",
    "options": [
      "Le vendeur doit réévaluer automatiquement son bilan à 11 000 €.",
      "9 000 € est une valeur comptable et 11 000 € le prix proposé dans ce dossier.",
      "L’amortissement prouve une erreur de 2 000 €."
    ],
    "answer": 1,
    "why": "Le prix proposé dépend de l’acheteur, du marché et de l’état du bien. La valeur nette résulte du coût et des corrections comptables documentées. Les deux valeurs peuvent différer."
  },
  {
    "section": "brut-cumul-net",
    "q": "Un seul prix couvre un terrain nu et une serre. De quoi a-t-on besoin avant d’appliquer un taux à la serre ?",
    "options": [
      "Du seul prix d’ensemble.",
      "De la durée du prêt associé à l’achat.",
      "D’une ventilation justifiée entre le terrain et la serre."
    ],
    "answer": 2,
    "why": "Les deux éléments ont une nature et un traitement différents. Dans le cas courant, le terrain nu n’est pas amorti. La base du plan de la serre exige une valeur établie séparément."
  },
  {
    "section": "uc4-construire-bilan",
    "q": "Quand le capital individuel peut-il être calculé directement par actif net total moins dettes ?",
    "options": [
      "Quand le cas précise que le capital individuel est le seul poste de capitaux propres et que les autres postes sont connus.",
      "Chaque fois qu’un sous-total de bilan manque.",
      "Quand le prix des biens est encore à confirmer."
    ],
    "answer": 0,
    "why": "La différence donne les capitaux propres du cas simplifié. Si d’autres postes existent, ils doivent être identifiés. Un actif incertain ne fournit pas un capital justifié."
  },
  {
    "section": "uc4-construire-bilan",
    "q": "Le bilan est égal des deux côtés mais une serre a été présentée parmi les stocks. Quel effet subsiste ?",
    "options": [
      "L’égalité valide le classement.",
      "Le circulant est trop élevé et l’immobilisé trop faible.",
      "Le total d’actif est obligatoirement faux."
    ],
    "answer": 1,
    "why": "Le reclassement modifie les sous-totaux sans modifier leur somme. Le justificatif de l’usage durable montre la rubrique à corriger."
  },
  {
    "section": "ouverture-simple",
    "q": "Le bilan contient 2 600 € de matériel net, 840 € de stock, 3 100 € de banque, 1 800 € d’emprunt et 540 € de fournisseur. Quel capital d’équilibrage retenir dans le cas simple ?",
    "options": [
      "2 400 €.",
      "6 540 €.",
      "4 200 €."
    ],
    "answer": 2,
    "why": "Actif net total, 2 600 + 840 + 3 100 = 6 540 €. Dettes, 1 800 + 540 = 2 340 €. Le capital vaut 4 200 €. L’actif seul ignore le financement par dette."
  },
  {
    "section": "ouverture-brut-net",
    "q": "Le brut immobilisé vaut 14 850 €, le cumul 3 400 € et le circulant 3 470 €. Quel total d’actif net obtient-on ?",
    "options": [
      "14 920 €.",
      "18 320 €.",
      "11 450 €."
    ],
    "answer": 0,
    "why": "L’immobilisé net vaut 14 850 − 3 400 = 11 450 €. Ajoute le circulant de 3 470 €. En cumulant le brut et le circulant on oublierait l’amortissement déjà enregistré."
  },
  {
    "section": "ouverture-reprise",
    "q": "La ferme possède une quote-part de 4 000 € d’une machine de 16 000 €, avec 1 200 € d’amortissements relatifs à sa part. Quelle valeur nette retient-elle ?",
    "options": [
      "3 700 €.",
      "2 800 €.",
      "14 800 €."
    ],
    "answer": 1,
    "why": "La base de 4 000 € et le cumul de 1 200 € portent déjà sur la quote-part. Le calcul est 4 000 − 1 200 = 2 800 €. Une nouvelle proratisation du cumul serait une erreur."
  },
  {
    "section": "ouverture-reprise",
    "q": "Des factures clients de 1 350 € ont donné lieu à un virement de 375 € déjà inclus dans le solde de banque. Comment les reprendre ?",
    "options": [
      "Reprendre 1 350 € de créances et conserver la banque observée.",
      "Reprendre 975 € de créances et retrancher encore 375 € de la banque.",
      "Reprendre 975 € de créances et conserver le solde bancaire rapproché."
    ],
    "answer": 2,
    "why": "Il reste 1 350 − 375 = 975 € à recevoir. Le solde bancaire rapproché tient déjà compte des 375 €. Les retrancher de nouveau ferait disparaître le paiement."
  },
  {
    "section": "ouverture-reprise",
    "q": "L’actif est de 56 675 €, deux prêts sont dus pour 18 000 € et 3 600 €, les fournisseurs pour 2 350 € et les sommes sociales pour 425 €. Quel est le capital individuel du cas ?",
    "options": [
      "32 300 €.",
      "34 650 €.",
      "24 375 €."
    ],
    "answer": 0,
    "why": "Les dettes totalisent 18 000 + 3 600 + 2 350 + 425 = 24 375 €. Le capital vaut 56 675 − 24 375 = 32 300 €. Oublier le fournisseur donnerait 34 650 €."
  },
  {
    "section": "rapprochement-ouverture",
    "q": "Le comptage relève 110 sacs à 10 € l’unité. Avant l’ouverture, 30 entrent et 10 sortent. Avec le coût unitaire inchangé du cas, quelle valeur compter à l’ouverture ?",
    "options": [
      "1 100 €.",
      "1 300 €.",
      "1 500 €."
    ],
    "answer": 1,
    "why": "La quantité ajustée vaut 110 + 30 − 10 = 130 sacs. À 10 € par sac, le stock vaut 1 300 €. Les sorties diminuent le stock à la date du bilan."
  },
  {
    "section": "rapprochement-ouverture",
    "q": "Un prêt est présent à la clôture précédente et une échéance est payée le lendemain de l’ouverture. Que vérifier en premier si le prêt ne figure pas au bilan d’ouverture ?",
    "options": [
      "Le résultat de la prochaine clôture.",
      "La classe des immobilisations achetées avec le prêt.",
      "Le report du capital dû et la date du règlement dans le nouvel exercice."
    ],
    "answer": 2,
    "why": "Le paiement ultérieur ne supprime pas la dette à l’ouverture. Rapproche le capital restant dû à la date cible avec la clôture précédente et retrace ensuite le règlement à sa propre date."
  }
];
