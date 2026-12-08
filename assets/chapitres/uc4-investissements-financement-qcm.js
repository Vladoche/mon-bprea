export const questions = [
  {
    "section": "uc4-acquisition-frais",
    "q": "Dans le cas du cours, quels frais joindre au prix net de l’équipement ?",
    "options": [
      "La livraison directement attribuable à sa mise en place.",
      "L’entretien annuel souscrit séparément.",
      "Toute dépense payée au même fournisseur durant l’année."
    ],
    "answer": 0,
    "why": "Vérifie si le coût est directement attribuable à l’installation et à la mise en état du bien. Un contrat d’entretien annuel distinct répond aux besoins d’utilisation courante."
  },
  {
    "section": "uc4-acquisition-frais",
    "q": "Comment traiter la TVA intégralement récupérable sur une immobilisation ?",
    "options": [
      "L’imputer au coût du bien puisque le TTC a été réglé.",
      "L’isoler dans le compte prévu, et suivre le TTC à payer.",
      "La retrancher une seconde fois du montant HT."
    ],
    "answer": 1,
    "why": "La facture crée un total à régler TTC. La taxe déductible figure séparément au compte 44562 dans le cas. La retrancher du HT réduirait deux fois la base."
  },
  {
    "section": "uc4-acquisition-frais",
    "q": "Une machine est livrée à crédit dans le scénario. Quel compte est crédité du TTC ?",
    "options": [
      "512, dès la facture.",
      "401, comme toute fourniture consommée.",
      "404, fournisseur d’immobilisations."
    ],
    "answer": 2,
    "why": "La facture constatée à terme crée une dette. Le module distingue le fournisseur d’immobilisations en 404 du compte 401 des fournisseurs d’exploitation. 512 intervient au règlement."
  },
  {
    "section": "uc4-acquisition-frais",
    "q": "L’ancien équipement est repris contre l’achat d’un neuf. Quel chiffre permet de déterminer la valeur du neuf dans le scénario ?",
    "options": [
      "Le prix net du neuf augmenté des frais incorporables, sur sa base propre.",
      "Le virement net de la reprise.",
      "Le montant total du prêt."
    ],
    "answer": 0,
    "why": "Le paiement net combine plusieurs flux. L’ancien bien sort avec ses propres données, et le financement décrit les ressources. Aucun n’est la base d’entrée indépendante du bien neuf."
  },
  {
    "section": "pieces-et-echeances",
    "q": "Avant de signer, quel point doit être vérifié si le prêt et le TTC sont connus ?",
    "options": [
      "La date moyenne de tous les paiements de la ferme suffit.",
      "Les dates de mise à disposition du prêt, de règlement du fournisseur et de première échéance.",
      "Le taux d’amortissement suffit pour dater les virements."
    ],
    "answer": 1,
    "why": "Un financement suffisant en montant peut arriver après le besoin. La décomposition par date permet d’anticiper les fonds à mobiliser. L’amortissement suit une autre chronologie."
  },
  {
    "section": "uc4-apport-emprunt",
    "q": "Quel enregistrement correspond au prêt versé sur le compte de l’exploitation ?",
    "options": [
      "Débit au 512 et crédit au 701.",
      "Débit au 164 et crédit au 512.",
      "Débit au 512 et crédit au 164."
    ],
    "answer": 2,
    "why": "La ferme reçoit des disponibilités et souscrit une dette. L’écriture de remboursement réduit le 164, tandis qu’une vente répondrait à une opération différente."
  },
  {
    "section": "uc4-apport-emprunt",
    "q": "L’exploitant individuel apporte 4 000 € par virement privé dans le cas du module. Quel enregistrement convient ?",
    "options": [
      "Débit 512 et crédit 108 de 4 000 €.",
      "Débit 512 et crédit 701 de 4 000 €.",
      "Débit 512 et crédit 164 de 4 000 €."
    ],
    "answer": 0,
    "why": "L’apport est un mouvement avec l’exploitant individuel, suivi en 108 dans le cas. Aucun produit de vente ni engagement de prêt bancaire n’est établi."
  },
  {
    "section": "uc4-apport-emprunt",
    "q": "Pourquoi tenir séparément le coût d’entrée et le montant du prêt ?",
    "options": [
      "Le prêt est la seule base à amortir.",
      "Le coût concerne le bien et le prêt décrit une source de financement qui peut n’en couvrir qu’une partie.",
      "La valeur du bien baisse du principal à chaque échéance."
    ],
    "answer": 1,
    "why": "Les deux plans ont des bases et des dates différentes. La valeur nette suit le plan d’amortissement du bien. Le capital du prêt évolue avec les remboursements."
  },
  {
    "section": "uc4-capital-interets",
    "q": "Quelle partie d’une échéance de prêt diminue le capital restant dû ?",
    "options": [
      "Le TTC de l’immobilisation.",
      "Le total du paiement au prêteur.",
      "Le principal effectivement remboursé."
    ],
    "answer": 2,
    "why": "Les intérêts représentent le prix du financement. Le principal diminue la dette. Le paiement total combine au moins ces deux éléments dans l’exercice."
  },
  {
    "section": "uc4-capital-interets",
    "q": "Dans un prêt annuel à capital constant et taux fixe sans frais, comment évolue l’échéance ?",
    "options": [
      "Elle baisse parce que les intérêts sont calculés sur un capital restant plus faible.",
      "Elle augmente au rythme de l’amortissement du bien.",
      "Elle garde toujours la valeur du premier paiement."
    ],
    "answer": 0,
    "why": "Le principal payé est constant. Seule la part d’intérêts change ici, à la baisse. Une échéance constante relève d’un autre plan."
  },
  {
    "section": "uc4-capital-interets",
    "q": "Une échéance mensuelle comporte une assurance et un différé de capital. Quelle base permet d’établir le calcul ?",
    "options": [
      "Appliquer le taux annuel à chaque échéance sans prorata.",
      "Étudier le contrat et l’échéancier pour distinguer période, principal, intérêts et assurance.",
      "Appliquer au prêt le prorata du plan d’amortissement du matériel."
    ],
    "answer": 1,
    "why": "Les clauses du prêt fixent les règles de période et les flux. La convention annuelle du cours et le prorata de l’immobilisation concernent des hypothèses différentes."
  },
  {
    "section": "exemple-terrain",
    "q": "Terrain nu 16 000 €, frais d’acte incorporés de 900 € et aucune TVA dans le cas. Quelle valeur inscrire ?",
    "options": [
      "16 000 €.",
      "16 900 € diminués d’une première dotation.",
      "16 900 €."
    ],
    "answer": 2,
    "why": "Selon la convention donnée, le coût d’entrée totalise 16 000 + 900 = 16 900 €. Le terrain nu du scénario a une durée d’utilisation non limitée et ne donne pas de dotation."
  },
  {
    "section": "exemple-capital-constant",
    "q": "Sur 9 000 € à 4 %, avec 3 000 € de principal remboursé la première année, quel est le premier paiement annuel ?",
    "options": [
      "3 360 €.",
      "3 120 €.",
      "3 000 €."
    ],
    "answer": 0,
    "why": "Sur la première période, les intérêts valent 9 000 × 0,04 = 360 €. Le paiement est 3 000 + 360. Les 3 120 € correspondent à la dernière année avec 3 000 € restant dus au début."
  },
  {
    "section": "exemple-capital-constant",
    "q": "Avec les mêmes hypothèses, quel est le coût total des intérêts ?",
    "options": [
      "9 720 €.",
      "720 €.",
      "360 €."
    ],
    "answer": 1,
    "why": "L’intérêt est de 360 €, 240 € puis 120 €. La somme vaut 720 €. Les 9 720 € comprennent également la restitution des 9 000 € prêtés."
  },
  {
    "section": "exemple-capital-constant",
    "q": "Comment enregistrer un versement de 3 240 € avec 240 € d’intérêts ?",
    "options": [
      "Débit 6611 et crédit 512 pour 3 240 €.",
      "Débit 164 et crédit 512 pour 3 240 €.",
      "Débit 164 de 3 000 € et 6611 de 240 €, crédit 512 de 3 240 €."
    ],
    "answer": 2,
    "why": "Sépare le principal du coût financier, puis crédite la banque du total décaissé. Imputer toute l’échéance en charge gonfle le coût. Imputer toute la somme en principal réduit trop le capital restant."
  },
  {
    "section": "exemple-financement-complet",
    "q": "Un matériel vaut 24 000 € HT et sa livraison incorporable 600 € HT. La TVA est de 20 % et intégralement déductible. Quel couple coût et TTC retenir ?",
    "options": [
      "24 600 € et 29 520 €.",
      "29 520 € et 29 520 €.",
      "24 000 € et 28 800 €."
    ],
    "answer": 0,
    "why": "Le coût vaut 24 600 €, la TVA 24 600 × 0,20 = 4 920 € et le TTC 29 520 €. Le premier distracteur incorpore la taxe au coût et le second oublie la livraison."
  },
  {
    "section": "exemple-financement-complet",
    "q": "Après 10 000 € d’ouverture, 4 000 € d’apport et 18 000 € empruntés, combien reste-t-il en banque juste après la facture de 29 520 € réglée ?",
    "options": [
      "7 400 €.",
      "2 480 €.",
      "1 880 €."
    ],
    "answer": 1,
    "why": "Les disponibilités avant achat valent 32 000 €. Le versement pour la facture est TTC, donc 32 000 − 29 520 = 2 480 €. L’écart avec 7 400 € est précisément la TVA à avancer."
  },
  {
    "section": "exemple-financement-complet",
    "q": "Pour la première année entière du prêt de 18 000 € à 3 %, avec 3 600 € de principal payé, quel couple échéance et capital restant obtenir ?",
    "options": [
      "3 600 € et 14 400 €.",
      "4 140 € et 13 860 €.",
      "4 140 € et 14 400 €."
    ],
    "answer": 2,
    "why": "L’intérêt vaut 540 €. L’échéance vaut 3 600 + 540 = 4 140 €. Seul le principal retranche 3 600 € du capital, d’où 14 400 €."
  },
  {
    "section": "exemple-financement-complet",
    "q": "Le solde avant échéance est 2 480 €, et les 5 200 € attendus arriveront après le virement de 4 140 €. Quel besoin temporaire apparaît ?",
    "options": [
      "1 660 €.",
      "3 540 €.",
      "Aucun, puisque les recettes seront reçues pendant l’exercice."
    ],
    "answer": 0,
    "why": "Le manque à la date du virement vaut 4 140 − 2 480 = 1 660 €. Le futur solde de 3 540 € intervient après l’encaissement. Le total annuel ne résout pas la coupure de trésorerie."
  },
  {
    "section": "exemple-financement-complet",
    "q": "Quelles charges du cas associer au matériel et au prêt sur l’année, hors activité courante ?",
    "options": [
      "4 140 € au total, montant de l’échéance.",
      "5 460 €, soit 4 920 € de dotation et 540 € d’intérêts.",
      "9 060 €, soit dotation et échéance complète."
    ],
    "answer": 1,
    "why": "Une année de dotation vaut 24 600 ÷ 5 = 4 920 €. Les intérêts sont de 540 €. Le capital remboursé de 3 600 € ne constitue pas une charge."
  },
  {
    "section": "reprise-et-tva",
    "q": "Une facture de matériel de 14 400 € TTC est compensée avec 3 600 € TTC de reprise. Le prêt fournit 8 000 € avant paiement. Combien financer avec les disponibilités de la ferme ?",
    "options": [
      "4 000 €.",
      "6 400 €.",
      "2 800 €."
    ],
    "answer": 2,
    "why": "La somme due au concessionnaire vaut 14 400 − 3 600 = 10 800 €. Après 8 000 € financés, il reste 2 800 €. Cette somme ne donne pas le coût d’entrée du neuf."
  },
  {
    "section": "reprise-et-tva",
    "q": "Quelle donnée manque pour apprécier le résultat de cession de l’ancien matériel repris pour 3 000 € HT ?",
    "options": [
      "Sa valeur nette à la date de cession, avec les pièces justifiant sa sortie.",
      "Le numéro de compte bancaire sur lequel le prêt a été versé.",
      "Le solde de TVA de l’achat du neuf seul."
    ],
    "answer": 0,
    "why": "Le montant de reprise décrit le prix de cession. La valeur nette et le traitement de la sortie sont à établir pour interpréter l’effet sur le résultat."
  }
];
