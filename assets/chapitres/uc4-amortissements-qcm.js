export const questions = [
  {
    "section": "uc4-immobilisations",
    "q": "Une réparation d’entretien qui maintient le fonctionnement courant est facturée le même jour que l’achat d’une machine durable. Quelle lecture employer ?",
    "options": [
      "Distinguer la prestation d’entretien de l’acquisition et examiner les pièces.",
      "Immobiliser automatiquement les deux sommes puisqu’elles sont payées ensemble.",
      "Passer les deux montants en charge parce que la banque est débitée."
    ],
    "answer": 0,
    "why": "Le mode ou la date de paiement ne change pas la nature de la dépense. Dans le cas courant, l’entretien conserve le potentiel du bien, tandis que le nouvel équipement est un emploi durable."
  },
  {
    "section": "uc4-immobilisations",
    "q": "Un matériel entre pour 12 400 €, avec une valeur résiduelle de 400 € retenue dans le plan comptable. Quelle est sa base ?",
    "options": [
      "12 400 €.",
      "12 000 €.",
      "12 800 €."
    ],
    "answer": 1,
    "why": "La base comptable se calcule en retranchant la valeur résiduelle retenue du coût d’entrée. La VNC évolue ensuite d’une clôture à l’autre."
  },
  {
    "section": "uc4-immobilisations",
    "q": "Une facture porte sur une serre et un terrain nu. Quelle donnée vérifier avant d’amortir ?",
    "options": [
      "Le total seul suffit si un emprunt finance tout l’achat.",
      "La date du premier remboursement détermine la base.",
      "La répartition justifiée entre le bien amortissable et le terrain non amorti dans le cas."
    ],
    "answer": 2,
    "why": "Les deux biens ont des modalités différentes d’utilisation. Mettre la totalité du prix dans la base de la serre amortirait aussi la part du terrain nu."
  },
  {
    "section": "uc4-lineaire-vnc",
    "q": "Un bien de 10 000 € s’amortit sur cinq ans sans valeur résiduelle. Quelle VNC après trois annuités pleines ?",
    "options": [
      "4 000 €.",
      "6 000 €.",
      "2 000 €."
    ],
    "answer": 0,
    "why": "L’annuité vaut 2 000 €. Le cumul de trois lignes est de 6 000 €. Le brut moins le cumul donne 4 000 €."
  },
  {
    "section": "uc4-lineaire-vnc",
    "q": "La VNC d’un bien est de 400 € en fin de plan. Une offre d’achat atteint 700 €. Que montrent les chiffres ?",
    "options": [
      "La VNC doit être modifiée à 700 € avant de lire l’offre.",
      "Deux grandeurs, une valeur comptable et un prix de cession proposé.",
      "Une nouvelle dotation de 300 € à enregistrer automatiquement."
    ],
    "answer": 1,
    "why": "La VNC résulte du coût et du cumul. L’offre de prix dépend de la transaction et se traite séparément lors de l’analyse de cession."
  },
  {
    "section": "uc4-prorata",
    "q": "Combien de jours retenir pour une mise en service le 23 septembre dans le 30/360 inclusif du module ?",
    "options": [
      "96 jours.",
      "97 jours.",
      "98 jours."
    ],
    "answer": 2,
    "why": "Septembre compte 30 − 23 + 1 = 8 jours. Ajoute trois mois pleins de 30 jours. Exclure le jour de départ donne 97, ce qui contredit la convention."
  },
  {
    "section": "uc4-prorata",
    "q": "L’équipement est acheté en septembre et utilisable en octobre. Quel début retenir dans le plan linéaire comptable de l’exercice ?",
    "options": [
      "Le début d’utilisation en octobre, selon la date de mise en service.",
      "Le premier jour de septembre dans tous les cas.",
      "La date du premier versement fournisseur."
    ],
    "answer": 0,
    "why": "Le plan économique du cas commence à la consommation des avantages. Le dégressif fiscal de l’exercice suit séparément le mois d’achat."
  },
  {
    "section": "uc4-tableau-amortissement",
    "q": "Pour une base de 1 000 € sur trois exercices pleins, quelles annuités respecte le modèle du cumul arrondi ?",
    "options": [
      "333,33 €, 333,33 €, 333,33 €.",
      "333,33 €, 333,34 €, 333,33 €.",
      "333,34 €, 333,34 €, 333,34 €."
    ],
    "answer": 1,
    "why": "Les cumuls s’arrondissent à 333,33 €, 666,67 € et 1 000 €. Les différences successives évitent un reliquat ou un dépassement."
  },
  {
    "section": "uc4-tableau-amortissement",
    "q": "Quelle vérification porte spécifiquement sur la dernière ligne ?",
    "options": [
      "Chaque annuité doit être identique même si le premier exercice est partiel.",
      "Le montant du prêt doit égaler le cumul.",
      "Le cumul rejoint la base et la VNC la valeur résiduelle dans les hypothèses du cas."
    ],
    "answer": 2,
    "why": "L’intégralité de la base doit être répartie selon le plan, centimes compris. Le prêt correspond à une autre information."
  },
  {
    "section": "uc4-dotation-cloture",
    "q": "Quelle écriture enregistre la dotation comptable pour du matériel dans le plan du module ?",
    "options": [
      "Débit 68112, crédit 2815.",
      "Débit 215, crédit 512.",
      "Débit 2815, crédit 68112."
    ],
    "answer": 0,
    "why": "La charge d’exploitation augmente au débit, et le cumul d’amortissement est crédité. L’achat concerne la valeur brute et le règlement suit une autre pièce."
  },
  {
    "section": "uc4-dotation-cloture",
    "q": "La balance de 2815 regroupe plusieurs biens. Qu’est-ce qui aide à vérifier l’origine d’un écart ?",
    "options": [
      "Se limiter au solde du compte banque.",
      "Rapprocher registre par bien, pièces, dates et écritures de dotation et de sortie.",
      "Remplacer les dotations par le montant moyen des factures d’achat."
    ],
    "answer": 1,
    "why": "Le cumul d’un compte regroupe plusieurs mouvements. Le détail par un identifiant de bien permet de relier une différence à son écriture et à sa base."
  },
  {
    "section": "uc4-degressif-conditions",
    "q": "Quel dossier remplit les hypothèses des exercices dégressifs étudiés ?",
    "options": [
      "Un bien quelconque acheté d’occasion, quelle que soit sa catégorie.",
      "Un terrain nu non amortissable dans le cas courant.",
      "Un matériel fictif neuf, éligible, utilisé par une exploitation agricole au réel."
    ],
    "answer": 2,
    "why": "L’exercice donne l’admissibilité et le régime. Un dossier réel demande de vérifier la catégorie, la durée et les textes au lieu de généraliser la grille."
  },
  {
    "section": "uc4-degressif-conditions",
    "q": "Quel taux utiliser pour un matériel fictif éligible sur six ans dans le cas ?",
    "options": [
      "1,75 ÷ 6, soit environ 29,1667 % avant présentation.",
      "29,15 % comme valeur exacte.",
      "35 %, car le coefficient est 1,75."
    ],
    "answer": 0,
    "why": "Le coefficient multiplie 1 ÷ 6. Le calcul conserve ce rapport exact. 35 % correspond à cinq ans avec le même coefficient."
  },
  {
    "section": "uc4-degressif-tableau",
    "q": "L’équipement est acquis le 18 septembre, mis en service le 12 octobre, et l’exercice est civil. Quel prorata fiscal initial du cas ?",
    "options": [
      "3 mois depuis octobre.",
      "4 mois, achat de septembre inclus.",
      "79 jours sur 360."
    ],
    "answer": 1,
    "why": "Le régime étudié compte septembre, octobre, novembre et décembre dans le premier exercice. Les 79 jours décrivent l’autre plan, le linéaire comptable depuis le 12 octobre."
  },
  {
    "section": "uc4-degressif-tableau",
    "q": "Quel calcul décide de la bascule à partir de la deuxième ligne ?",
    "options": [
      "Comparer les taux au prix brut du bien sans tenir compte de la durée restante.",
      "Comparer l’annuité au remboursement du prêt.",
      "Comparer reliquat × taux dégressif à reliquat ÷ exercices restants, en comptant l’exercice en cours."
    ],
    "answer": 2,
    "why": "Les deux candidats partent du même reliquat. Le quotient strictement supérieur prépare la bascule dans le module. La durée du prêt est indépendante."
  },
  {
    "section": "uc4-degressif-tableau",
    "q": "Les deux candidats valent exactement 1 518,75 € à la même clôture. Quelle méthode l’outil indique-t-il ?",
    "options": [
      "Dégressif à l’égalité, selon la convention du module.",
      "Linéaire du reliquat dès l’égalité.",
      "Aucune annuité pour cette année."
    ],
    "answer": 0,
    "why": "Le seuil de bascule est strict. L’annuité garde la même valeur lors de l’égalité mais l’étiquette de méthode reste dégressive dans le tableau."
  },
  {
    "section": "cas-comparaison-degressif",
    "q": "Sur 19 200 € et six ans, avec 4 mois et un taux de 7/24, quelle première annuité fiscale ?",
    "options": [
      "5 600 €.",
      "1 866,67 €.",
      "702,22 €."
    ],
    "answer": 1,
    "why": "Le montant plein serait 19 200 × 7/24 = 5 600 €. Applique 4/12, soit environ 1 866,67 €. 702,22 € vaut pour le plan comptable de l’exemple."
  },
  {
    "section": "cas-comparaison-degressif",
    "q": "Au début de N+3, le reliquat est de 8 696,76 €, avec trois exercices restants et un taux dégressif de 7/24. Quel montant retenir ?",
    "options": [
      "2 536,56 €, en restant dégressif.",
      "3 200 €, annuité du linéaire comptable initial.",
      "2 898,92 €, quotient du reliquat qui dépasse le candidat dégressif."
    ],
    "answer": 2,
    "why": "Le candidat dégressif est d’environ 2 536,56 €. Le quotient du reliquat par trois donne 2 898,92 €, est supérieur et indique la bascule pour ce cas."
  },
  {
    "section": "uc4-degressif-minimum",
    "q": "Le cumul linéaire de référence est de 8 000 € et 7 000 € ont été pratiqués avant la clôture. Quel minimum pour l’exercice ?",
    "options": [
      "1 000 €.",
      "4 000 €.",
      "8 000 €."
    ],
    "answer": 0,
    "why": "Le minimum de la période est l’écart positif entre le seuil cumulé de 8 000 € et le cumul réalisé de 7 000 €. Il ne correspond pas au cumul entier."
  },
  {
    "section": "uc4-degressif-minimum",
    "q": "Le prix est 20 000 €, la première annuité est 7 000 € et le taux dégressif 35 %. Quel plafond théorique donne le cas pour l’année suivante ?",
    "options": [
      "4 450 €.",
      "4 550 €.",
      "7 000 €."
    ],
    "answer": 1,
    "why": "La base de deuxième année vaut 13 000 €. Multiplie par 0,35 pour trouver 4 550 €. Utiliser le brut donne à tort le montant de la première année."
  },
  {
    "section": "cas-modulation",
    "q": "Minimum 1 000 € et plafond théorique 4 550 €. Quel montant proposé respecte les deux bornes ?",
    "options": [
      "800 €.",
      "4 700 €.",
      "1 000 €."
    ],
    "answer": 2,
    "why": "1 000 € atteint exactement le minimum et ne dépasse pas le plafond. 800 € échoue au cumul et 4 700 € dépasse le plafond, même s’il atteint le minimum."
  },
  {
    "section": "cas-modulation",
    "q": "Après une modulation réalisée, quel historique utiliser pour étudier un exercice ultérieur ?",
    "options": [
      "Le cumul réellement pratiqué et les règles de différé applicables.",
      "Le tableau théorique initial seul, comme si la modulation n’avait pas eu lieu.",
      "Un montant ajusté librement pour atteindre le cumul de fin de durée."
    ],
    "answer": 0,
    "why": "Le montant théorique d’origine et l’historique pratiqué diffèrent. Les calculs ultérieurs nécessitent de connaître les montants déjà inscrits et les conditions du dossier."
  },
  {
    "section": "deux-plans-et-ecart-cumule",
    "q": "En fin de N+1, le cumul fiscal théorique est 6 922,22 € et le cumul linéaire comptable 3 902,22 €. Quel est l’écart cumulé ?",
    "options": [
      "1 855,55 €.",
      "3 020 €.",
      "10 824,44 €."
    ],
    "answer": 1,
    "why": "La différence 6 922,22 − 3 902,22 vaut 3 020 €. 1 855,55 € est seulement l’écart des annuités de N+1. Leur somme répond à une autre question."
  },
  {
    "section": "controle-par-bien",
    "q": "Deux biens cumulent 7 800 € et 9 200 € de dotations, pour un minimum de 8 000 € par bien. Quel contrôle effectuer ?",
    "options": [
      "Les deux biens satisfont la règle puisque le total dépasse 16 000 €.",
      "Le bien à 9 200 € compense mécaniquement le déficit de l’autre.",
      "Le premier est sous son seuil de 200 €, même si le total dépasse les minima additionnés."
    ],
    "answer": 2,
    "why": "Le minimum du cas est apprécié par bien. Additionner les lignes peut cacher un déficit individuel qu’il faut identifier et traiter selon ses conditions."
  },
  {
    "section": "revision-du-plan",
    "q": "Une base restant à amortir de 7 200 € est répartie linéairement sur quatre années restantes dans une révision validée. Quel montant annuel plein ?",
    "options": [
      "1 800 €.",
      "3 000 €.",
      "7 200 €."
    ],
    "answer": 0,
    "why": "Le nouveau montant de référence à répartir vaut 7 200 €. Diviser par quatre donne 1 800 €. Repartir du brut de 12 000 € compterait de nouveau la part déjà amortie."
  }
];
