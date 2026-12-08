export const questions = [
  {
    "section": "uc4-valoriser-stocks",
    "q": "Une partie des légumes présents en chambre froide appartient à un tiers. Quel contrôle faire avant l’inventaire comptable ?",
    "options": [
      "Vérifier le périmètre et les conditions du dépôt ou du transfert.",
      "Inscrire tous les lots physiquement présents.",
      "Affecter leur prix de vente au résultat."
    ],
    "answer": 0,
    "why": "La présence physique et le droit sur les biens sont des faits différents. La pièce de dépôt ou de transfert permet de déterminer les lots du périmètre."
  },
  {
    "section": "uc4-valoriser-stocks",
    "q": "Quel coût employer pour valoriser les produits finis de la ferme dans les cas du cours ?",
    "options": [
      "Le prix de vente au marché.",
      "Le coût de production du cas, avec sa base et son unité.",
      "La moyenne du prix de vente et du coût d’achat."
    ],
    "answer": 1,
    "why": "Les produits finis proviennent de la production. L’exercice fournit le coût correspondant, distinct du montant que la ferme espère encaisser."
  },
  {
    "section": "coupure-et-comptage",
    "q": "Le relevé du 29 décembre précède de deux jours la clôture. Le 30, des lots sont sortis du périmètre. Que retenir ?",
    "options": [
      "Toutes les unités comptées le 29 sans contrôle.",
      "Une moyenne des quantités relevées.",
      "Le relevé ajusté avec les mouvements justifiés jusqu’au 31."
    ],
    "answer": 2,
    "why": "L’inventaire décrit une date. Le relevé physique doit être rapproché des entrées et sorties effectivement intervenues entre le comptage et la clôture."
  },
  {
    "section": "uc4-approvisionnements-consommes",
    "q": "Achats 1 450 €, stock initial 324 € et stock final 290 €. Quelle valeur d’approvisionnements consommés ?",
    "options": [
      "1 484 €.",
      "1 416 €.",
      "1 450 €."
    ],
    "answer": 0,
    "why": "Les disponibilités de stock et achats valent 1 774 €. Retrancher le stock final de 290 € donne 1 484 €. La baisse du stock augmente la consommation par rapport aux achats."
  },
  {
    "section": "uc4-approvisionnements-consommes",
    "q": "Le stock d’intrants augmente de 300 €, à achats identiques. Quel effet dans le calcul de la charge consommée ?",
    "options": [
      "Elle augmente de 300 €.",
      "Elle diminue de 300 € par rapport aux achats.",
      "La variation crée une recette de banque."
    ],
    "answer": 1,
    "why": "La variation de charges est SI − SF. Une hausse du stock donne un terme négatif et une partie des achats reste pour l’activité future."
  },
  {
    "section": "uc4-stocks-production",
    "q": "Stock initial de produits finis 320 €, stock final 620 €, ventes 3 400 €. Quel agrégat de production vendue et stockée ?",
    "options": [
      "3 100 €.",
      "3 400 €.",
      "3 700 €."
    ],
    "answer": 2,
    "why": "La production stockée vaut 620 − 320 = 300 €. Elle s’ajoute aux 3 400 € vendus. Le calcul ne donne pas les encaissements."
  },
  {
    "section": "uc4-stocks-production",
    "q": "Peut-on compter intégralement le même lot en en-cours et en produit fini à la clôture ?",
    "options": [
      "Vérifier le stade et l’affecter au poste justifié une seule fois.",
      "Oui, pour refléter les deux phases successives.",
      "Oui, quand aucun produit n’a été vendu."
    ],
    "answer": 0,
    "why": "Les deux postes décrivent des stades différents et le stock à un instant donné. Un même ensemble compté deux fois surévalue la production et l’actif."
  },
  {
    "section": "uc4-ecritures-stocks",
    "q": "Quel sens utiliser pour annuler le stock initial d’approvisionnements de 800 € ?",
    "options": [
      "Débit 31111, crédit 6031.",
      "Débit 6031, crédit 31111.",
      "Débit 401, crédit 31111."
    ],
    "answer": 1,
    "why": "On retire l’ancien stock au crédit du compte de stock. La contrepartie est le débit de variation. Le fournisseur correspond aux factures et règlements."
  },
  {
    "section": "uc4-ecritures-stocks",
    "q": "Comment constater 570 € de produits finis en stock final ?",
    "options": [
      "Débit 71355, crédit 35513.",
      "Débit 701, crédit 512.",
      "Débit 35513, crédit 71355."
    ],
    "answer": 2,
    "why": "Le stock est inscrit à l’actif au débit. Le crédit de 71355 est sa contrepartie, distincte d’une vente ou d’un encaissement."
  },
  {
    "section": "uc4-inventaire-cloture",
    "q": "Une facture de vente reste ouverte et justifiée à la date d’inventaire. Que devient-elle dans la balance ?",
    "options": [
      "Elle reste un solde de créance à la clôture.",
      "Elle est soldée car les comptes doivent tous passer à zéro.",
      "Elle est transférée en vente une seconde fois."
    ],
    "answer": 0,
    "why": "Le droit à encaisser subsiste dans le patrimoine. La vente a déjà contribué à l’activité. La date de clôture n’éteint pas le droit."
  },
  {
    "section": "uc4-inventaire-cloture",
    "q": "Quel rapprochement vérifier pour un emprunt à la clôture ?",
    "options": [
      "Le prix d’achat de l’actif seul.",
      "Le capital restant dû et le détail des échéances et intérêts.",
      "Le chiffre d’affaires prévu en N+1."
    ],
    "answer": 1,
    "why": "Le capital dû est un poste de bilan. L’échéance distingue intérêts et remboursement. La valeur de l’actif et les ventes répondent à d’autres questions."
  },
  {
    "section": "uc4-ajustements-cloture",
    "q": "Le 108 a un solde débiteur de 350 € après un prélèvement net. Quelle écriture de transfert est prévue dans le cas individuel ?",
    "options": [
      "Débit 108, crédit 101.",
      "Débit 6611, crédit 108.",
      "Débit 101, crédit 108."
    ],
    "answer": 2,
    "why": "Le crédit solde le 108 débiteur et le débit réduit le capital individuel. Le flux de banque a déjà été inscrit au moment du retrait."
  },
  {
    "section": "uc4-ajustements-cloture",
    "q": "Pourquoi une dotation de clôture peut-elle réduire le résultat sans diminuer la banque ?",
    "options": [
      "Elle traduit la consommation du bien dans les comptes et alimente l’amortissement cumulé.",
      "Toute charge représente un retrait simultané sur 512.",
      "Elle remplace le principal de l’emprunt."
    ],
    "answer": 0,
    "why": "Le mouvement comptable porte sur la dotation et le cumul. Le paiement du bien et le remboursement de l’emprunt sont d’autres opérations."
  },
  {
    "section": "uc4-balance-cloture",
    "q": "Un compte a 900 € au débit cumulé et 1 210 € au crédit. Dans quelle colonne porter le solde ?",
    "options": [
      "310 € débiteurs.",
      "310 € créditeurs.",
      "2 110 € créditeurs."
    ],
    "answer": 1,
    "why": "Le crédit dépasse le débit de 1 210 − 900 = 310 €. La somme de 2 110 € représente un volume brut de mouvements, non le solde."
  },
  {
    "section": "uc4-balance-cloture",
    "q": "Pourquoi une balance partielle peut-elle présenter un total débiteur différent du total créditeur ?",
    "options": [
      "Une balance quelconque doit toujours équilibrer chaque compte.",
      "Les parts égales ne concernent que les écritures de banque.",
      "L’extrait ne comprend pas nécessairement les contreparties et les comptes de l’ouverture."
    ],
    "answer": 2,
    "why": "L’égalité d’ensemble suppose une balance complète et un périmètre défini. Il faut vérifier ce que présente le tableau avant de conclure à un déséquilibre."
  },
  {
    "section": "uc4-anomalies-balance",
    "q": "La dotation n’a pas été passée du tout. Quel contrôle montre l’écart ?",
    "options": [
      "Le rapprochement de la balance avec le registre et le plan par bien.",
      "L’égalité débit/crédit seule.",
      "Le total du relevé bancaire seul."
    ],
    "answer": 0,
    "why": "L’omission entière de l’écriture laisse les colonnes égales. Le registre d’immobilisations et la comparaison avant/après révèlent ce mouvement absent."
  },
  {
    "section": "uc4-anomalies-balance",
    "q": "Le même paiement a été enregistré contre deux tiers différents. Que contrôler ?",
    "options": [
      "La valeur du dernier stock.",
      "Les références, le tiers et les lignes du grand livre rapprochées du relevé.",
      "La seule somme des charges sans les pièces."
    ],
    "answer": 1,
    "why": "Le relevé et les pièces révèlent le doublon ou la mauvaise affectation. Une écriture équilibrée peut donner des soldes de tiers incorrects."
  },
  {
    "section": "cas-production-stockee",
    "q": "De 80 lots à 4 € à 124 lots à 5 €, quel effet de quantité au coût initial ?",
    "options": [
      "44 €.",
      "124 €.",
      "176 €."
    ],
    "answer": 2,
    "why": "L’effet de quantité vaut (124 − 80) × 4 = 176 €. Le reste de la variation de 300 € vient de l’effet de coût sur les 124 lots finaux dans la décomposition du cas."
  },
  {
    "section": "cas-balance-entiere",
    "q": "Ouverture 20 220 €, mouvements courants 22 972 €, opérations diverses 6 740 €. Quel cumul des mouvements de chaque côté après inventaire ?",
    "options": [
      "49 932 €.",
      "43 192 €.",
      "31 920 €."
    ],
    "answer": 0,
    "why": "Les cumuls s’additionnent sur une colonne entière. 43 192 € s’arrête avant inventaire. 31 920 € est le total des soldes, après compensation compte par compte."
  },
  {
    "section": "cas-balance-entiere",
    "q": "Achats 2 500 €, SI d’intrants 800 € et SF 1 100 €. Quelle consommation ?",
    "options": [
      "2 800 €.",
      "2 200 €.",
      "2 500 €."
    ],
    "answer": 1,
    "why": "La variation d’intrants vaut 800 − 1 100 = −300 €. Ajoute-la aux achats pour obtenir 2 200 €. L’inversion du signe donnerait 2 800 €."
  },
  {
    "section": "cas-balance-entiere",
    "q": "À la clôture, le 35513 affiche 990 € pour un stock final de 570 € et un stock initial de 420 €. Quelle piste vérifier ?",
    "options": [
      "Une vente de 420 € oubliée au 701 suffit à expliquer le stock.",
      "La dotation vaut sûrement 420 €.",
      "L’annulation du stock initial de 420 € peut manquer."
    ],
    "answer": 2,
    "why": "Les 990 € correspondent à l’ancien stock ajouté au nouveau. L’écriture d’annulation doit créditer le stock initial et débiter la production stockée."
  },
  {
    "section": "cas-rattachement",
    "q": "Une assurance de 600 € payée le 1er octobre couvre douze mois. Le cas clôture au 31 décembre. Quelle charge reste en N ?",
    "options": [
      "150 €, trois mois de la période.",
      "450 €, neuf mois.",
      "600 €, puisque tout a été payé."
    ],
    "answer": 0,
    "why": "600 × 3/12 = 150 € sont rattachés à N. Le reste de 450 € fait l’objet de l’ajustement du cas, sans changer le paiement."
  },
  {
    "section": "cas-rattachement",
    "q": "Un entretien est effectué et justifié avant la clôture, puis facturé après. Dans le cas simplifié, qu’est-ce qui doit rejoindre la clôture ?",
    "options": [
      "Le paiement seulement.",
      "La charge et la dette de facture non parvenue.",
      "Une nouvelle immobilisation."
    ],
    "answer": 1,
    "why": "Le service appartient à N dans l’énoncé. L’écriture reconnaît la charge et la dette même en l’absence de mouvement bancaire à cette date."
  },
  {
    "section": "couts-de-lots",
    "q": "40 sacs à 8 € et 60 à 10 € sont disponibles. Le final comporte 30 sacs. Quel stock au coût moyen de période du cas ?",
    "options": [
      "300 €.",
      "240 €.",
      "276 €."
    ],
    "answer": 2,
    "why": "La valeur de 920 € se répartit sur 100 sacs, soit 9,20 € par sac. 30 × 9,20 = 276 €. 300 € relève de l’autre scénario de valorisation."
  },
  {
    "section": "contre-controle-journal",
    "q": "Une échéance de 1 260 € est imputée entièrement au principal alors que la pièce indique 260 € d’intérêts. Quel écart reste visible ?",
    "options": [
      "La dette est réduite de 260 € de trop et la charge d’intérêts manque.",
      "Le relevé de banque devient inférieur de 260 € au solde calculé.",
      "La balance perd nécessairement son équilibre."
    ],
    "answer": 0,
    "why": "La banque a la bonne sortie de 1 260 €. L’échéance ne réduit le principal que de 1 000 €. Les comptes de dette et de charge doivent être corrigés à partir de la pièce."
  }
];
