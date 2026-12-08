export const questions = [
  {
    "section": "uc4-balance-resultat",
    "q": "Quel poste minore les achats dans le premier cas ?",
    "options": [
      "Le 6031 créditeur de 120 euros",
      "Le 713 débiteur de 90 euros",
      "Le 626 débiteur de 760 euros"
    ],
    "answer": 0,
    "why": "Le 6031 suit la variation des matières. Son crédit réduit la charge d’achat dans cette situation."
  },
  {
    "section": "uc4-balance-resultat",
    "q": "Quel solde minore les produits vendus dans le premier cas ?",
    "options": [
      "Le solde créditeur du 601",
      "Le 713 débiteur de 90 euros",
      "Le 6031 créditeur de 120 euros"
    ],
    "answer": 1,
    "why": "Le 713 débiteur traduit ici un déstockage de produits et s’impute avec un signe négatif dans les produits."
  },
  {
    "section": "uc4-balance-resultat",
    "q": "Pourquoi expliquer les signes même si le résultat est arithmétiquement correct ?",
    "options": [
      "Les reclassements changent toujours la somme des soldes",
      "Le compte de résultat impose que chaque groupe ait un solde créditeur",
      "Une erreur de classement peut déplacer la consommation ou la production sans modifier le résultat"
    ],
    "answer": 2,
    "why": "Le total peut rester juste quand des montants ont migré entre familles. Les soldes intermédiaires sont alors déformés."
  },
  {
    "section": "uc4-resultat-exercice",
    "q": "Avec 3 110 de produits et 2 040 de charges, quel est le résultat ?",
    "options": [
      "1 070 euros de bénéfice",
      "1 070 euros de perte",
      "5 150 euros de bénéfice"
    ],
    "answer": 0,
    "why": "Les produits excèdent les charges de 1 070 euros."
  },
  {
    "section": "uc4-resultat-exercice",
    "q": "Une facture de services de 300 manque au premier cas. Quel effet si elle est rattachée avant paiement ?",
    "options": [
      "Le résultat vaut 1 370 et l’encaisse baisse",
      "Le résultat vaut 770 et une dette est constatée",
      "Le résultat vaut toujours 1 070 et la banque diminue"
    ],
    "answer": 1,
    "why": "La charge supplémentaire réduit le résultat à 770 euros. La dette augmente et la banque attend le paiement."
  },
  {
    "section": "uc4-resultat-exercice",
    "q": "Quel document permet de vérifier que le résultat calculé sur un extrait inclut tous les postes ?",
    "options": [
      "Le seul relevé bancaire",
      "L’inventaire physique uniquement",
      "La balance complète après inventaire, avec les pièces justifiant les ajustements"
    ],
    "answer": 2,
    "why": "L’extrait peut exclure des charges, des produits et les opérations financières ou exceptionnelles."
  },
  {
    "section": "uc4-bilan-synthese",
    "q": "Quel actif immobilisé net obtient le deuxième cas ?",
    "options": [
      "27 000 euros",
      "35 000 euros",
      "16 000 euros"
    ],
    "answer": 0,
    "why": "24 000 − 8 000 + 11 000 = 27 000 euros. Les terres sont conservées au montant prévu."
  },
  {
    "section": "uc4-bilan-synthese",
    "q": "Quel est l’effet du 108 débiteur de 500 sur les capitaux propres avant affectation ?",
    "options": [
      "Il augmente les dettes bancaires de 500",
      "Il diminue de 500 les capitaux propres présentés",
      "Il diminue le stock de 500"
    ],
    "answer": 1,
    "why": "Le solde débiteur de l’exploitant diminue les capitaux propres de ce bilan individuel."
  },
  {
    "section": "uc4-bilan-synthese",
    "q": "Quel total de bilan net atteint le deuxième cas ?",
    "options": [
      "44 800 euros",
      "28 800 euros",
      "36 800 euros"
    ],
    "answer": 2,
    "why": "L’actif brut de 44 800 est diminué de 8 000. Le passif de 20 400 + 16 400 donne la même somme."
  },
  {
    "section": "uc4-bilans-comparaison",
    "q": "Après le virement du 108 et l’affectation du résultat prévus au capital, quel solde de capital obtient-on ?",
    "options": [
      "20 400 euros",
      "19 000 euros",
      "20 900 euros"
    ],
    "answer": 0,
    "why": "Le 108 débiteur entraîne une diminution de 500 puis l’affectation ajoute 1 400 au capital de 19 500."
  },
  {
    "section": "uc4-bilans-comparaison",
    "q": "L’immobilisé net augmente de 1 000. Que peut-on affirmer ?",
    "options": [
      "La ferme a payé des achats de 1 000 exactement",
      "Le poste net augmente de 1 000 sur le périmètre commun",
      "Le cumul des amortissements est resté stable"
    ],
    "answer": 1,
    "why": "La variation peut combiner achats, cessions et amortissements. Le tableau des immobilisations permet de les distinguer."
  },
  {
    "section": "uc4-bilans-comparaison",
    "q": "Quelles valeurs reprends-tu pour le matériel à l’ouverture suivante ?",
    "options": [
      "Le prix d’achat de 24 000 sans amortissement",
      "La seule VNC de 16 000 inscrite au compte de matériel",
      "Le brut de 24 000 et le cumul d’amortissements de 8 000 dans leurs comptes"
    ],
    "answer": 2,
    "why": "La reprise détaillée maintient le lien entre le bien et les amortissements déjà pratiqués."
  },
  {
    "section": "uc4-production-exercice",
    "q": "Quelle marge commerciale donne le troisième cas ?",
    "options": [
      "1 100 euros",
      "1 300 euros",
      "4 300 euros"
    ],
    "answer": 0,
    "why": "Ventes nettes 4 300 moins coût consommé 3 200. Le coût inclut le déstockage et la remise sur achats."
  },
  {
    "section": "uc4-production-exercice",
    "q": "Quel total représente la production de l’exercice dans le troisième cas ?",
    "options": [
      "42 300 euros",
      "40 000 euros",
      "41 100 euros"
    ],
    "answer": 1,
    "why": "Les ventes des produits propres, le stockage, l’autoconsommation et la production immobilisée donnent 40 000."
  },
  {
    "section": "uc4-production-exercice",
    "q": "La production stockée de 900 devient −100, toutes choses égales. Quelle est la nouvelle production ?",
    "options": [
      "40 000 euros",
      "39 900 euros",
      "39 000 euros"
    ],
    "answer": 2,
    "why": "La composante passe de +900 à −100, soit une baisse de 1 000 euros sur le total de 40 000."
  },
  {
    "section": "uc4-valeur-ajoutee",
    "q": "Quelles consommations de tiers retrancher de la marge commerciale et de la production dans le troisième cas ?",
    "options": [
      "15 700 euros",
      "18 900 euros",
      "16 100 euros"
    ],
    "answer": 0,
    "why": "8 900 − 400 + 7 200 = 15 700. Le coût des marchandises est déjà entré dans la marge commerciale."
  },
  {
    "section": "uc4-valeur-ajoutee",
    "q": "À quel niveau place-t-on les charges de personnel dans le pont du cas ?",
    "options": [
      "En déduction de la production de l’exercice",
      "Entre la valeur ajoutée et l’EBE",
      "En déduction du solde financier"
    ],
    "answer": 1,
    "why": "Les charges de personnel diminuent ici l’EBE à partir de la VA. Le solde financier est calculé plus tard."
  },
  {
    "section": "uc4-valeur-ajoutee",
    "q": "Quelle valeur ajoutée résulte du troisième cas ?",
    "options": [
      "24 300 euros",
      "28 600 euros",
      "25 400 euros"
    ],
    "answer": 2,
    "why": "Marge commerciale 1 100 plus production 40 000 moins consommations externes 15 700."
  },
  {
    "section": "uc4-excedent-brut",
    "q": "Quel EBE est obtenu dans le troisième cas ?",
    "options": [
      "14 900 euros",
      "12 950 euros",
      "15 500 euros"
    ],
    "answer": 0,
    "why": "La valeur ajoutée de 25 400 est augmentée de la subvention courante et diminuée des taxes et du personnel."
  },
  {
    "section": "uc4-excedent-brut",
    "q": "Quelle somme agit sur l’EBE dans la situation décrite ?",
    "options": [
      "La quote-part de 600 liée à un équipement",
      "La subvention courante de 1 200",
      "Le prix de vente de la machine, 1 500"
    ],
    "answer": 1,
    "why": "La subvention courante entre dans l’EBE. Les deux autres montants concernent des étapes ultérieures du cas."
  },
  {
    "section": "uc4-excedent-brut",
    "q": "Comment expliquer une exploitation à EBE positif qui connaît un découvert ?",
    "options": [
      "L’excédent oblige les clients à payer immédiatement",
      "La banque n’apparaît jamais dans les comptes après clôture",
      "La constitution des stocks, les délais de paiement ou les échéances d’emprunt peuvent absorber la trésorerie"
    ],
    "answer": 2,
    "why": "L’EBE vient des comptes de l’exercice. La disponibilité dépend des flux et du calendrier."
  },
  {
    "section": "uc4-sig-resultat-caf",
    "q": "Quel résultat d’exploitation donne le troisième cas ?",
    "options": [
      "12 950 euros",
      "12 250 euros",
      "14 200 euros"
    ],
    "answer": 0,
    "why": "Les éléments d’exploitation ajoutés et retranchés après l’EBE donnent une réduction nette de 1 950 euros."
  },
  {
    "section": "uc4-sig-resultat-caf",
    "q": "Après exploitation et financement, quel est le résultat courant ?",
    "options": [
      "12 000 euros",
      "12 250 euros",
      "13 650 euros"
    ],
    "answer": 1,
    "why": "Les produits financiers de 100 et les intérêts de 800 réduisent le résultat d’exploitation de 700."
  },
  {
    "section": "uc4-sig-resultat-caf",
    "q": "Quel calcul donne la CAF additive du troisième cas ?",
    "options": [
      "12 000 + 3 700 − 900 + 300 − 1 500 + 600",
      "12 000 + 3 700 + 900 − 300",
      "12 000 + 3 700 + 900 − 300 − 1 500 − 600"
    ],
    "answer": 2,
    "why": "La valeur nette et les dotations sont rajoutées. Les reprises, le produit de cession et la quote-part sont retirés."
  },
  {
    "section": "uc4-sig-resultat-caf",
    "q": "Le prix de cession baisse de 500, tout le reste est identique. Quelle CAF obtient-on ?",
    "options": [
      "14 200 euros",
      "13 700 euros",
      "14 700 euros"
    ],
    "answer": 0,
    "why": "Le résultat baisse de 500, comme le produit de cession retiré du calcul. Les deux effets s’annulent dans la CAF."
  }
];
