export const questions = [
  {
    "section": "uc4-debit-credit",
    "q": "Une facture d’achat à terme augmente la somme due au fournisseur. De quel côté mouvementer le compte fournisseur ?",
    "options": [
      "Au débit pour constater l’achat.",
      "Au crédit pour augmenter une dette.",
      "Au débit pour diminuer la banque."
    ],
    "answer": 1,
    "why": "La facture crée une dette, poste qui augmente au crédit. Dans l’écriture, la charge est généralement débitée, avec la TVA déductible le cas échéant. La banque interviendra au paiement."
  },
  {
    "section": "uc4-debit-credit",
    "q": "Le relevé montre un virement reçu au crédit. Comment la ferme l’inscrit-elle au compte 512 ?",
    "options": [
      "Au crédit, en reprenant le libellé de la banque.",
      "Au débit, car les disponibilités de la ferme augmentent.",
      "Au débit du compte 701 et au crédit de 512."
    ],
    "answer": 1,
    "why": "Le relevé et le compte 512 adoptent des points de vue différents. Le virement augmente l’actif dans les livres de la ferme, qui débite 512. La contrepartie dépend de l’origine établie par les pièces."
  },
  {
    "section": "uc4-debit-credit",
    "q": "Un client paie une facture qui figure déjà au compte 411. Quelles lignes enregistrer ?",
    "options": [
      "Débit 411 et crédit 512.",
      "Débit 512 et crédit 701.",
      "Débit 512 et crédit 411."
    ],
    "answer": 2,
    "why": "La banque augmente et la créance baisse. Le compte de vente est déjà mouvementé par la facture. Le créditer à nouveau doublerait une partie du produit."
  },
  {
    "section": "equilibre",
    "q": "Une facture de vente de 500 € HT comporte 27,50 € de TVA. Quel débit équilibre deux crédits, l’un de vente et l’autre de TVA ?",
    "options": [
      "527,50 €, soit la somme due.",
      "500 €, soit le produit hors taxe.",
      "472,50 €, soit le produit diminué de la taxe."
    ],
    "answer": 0,
    "why": "Le total du crédit vaut 500 + 27,50 = 527,50 €. La créance si la facture est à terme se trouve au débit pour le TTC. La taxe s’ajoute à la somme payée par le client."
  },
  {
    "section": "equilibre",
    "q": "Une écriture a 100 € au débit et 120 € au crédit. Quelle vérification entreprendre ?",
    "options": [
      "Ajouter 20 € en banque pour équilibrer provisoirement.",
      "Revoir la pièce et le calcul des contreparties avant de compléter l’écriture.",
      "Reporter l’écart dans la balance et corriger à la clôture."
    ],
    "answer": 1,
    "why": "Le déséquilibre signale une ligne manquante ou erronée. Cherche le montant dans le justificatif et vérifie la nature du compte. Une ligne sans fait économique rendrait les comptes trompeurs."
  },
  {
    "section": "uc4-grand-livre",
    "q": "Où voit-on ensemble les opérations ayant modifié le compte 512 pendant le mois ?",
    "options": [
      "Dans le journal de la dernière journée.",
      "Dans le compte de résultat.",
      "Dans le grand livre du compte 512."
    ],
    "answer": 2,
    "why": "Le grand livre réunit les lignes d’un compte et conserve les dates et pièces. Le journal les classe par écriture. Le compte de résultat retient les charges et produits."
  },
  {
    "section": "uc4-grand-livre",
    "q": "Un compte 401 présente un cumul débiteur de 400 € et un cumul créditeur de 530 €. Quel est son solde ?",
    "options": [
      "130 € créditeurs.",
      "130 € débiteurs.",
      "930 € créditeurs."
    ],
    "answer": 0,
    "why": "Le crédit l’emporte de 530 − 400 = 130 €. Les mouvements au débit représentent notamment des paiements. Leur somme avec les crédits ne mesure pas ce qui reste à payer."
  },
  {
    "section": "uc4-grand-livre",
    "q": "Un compte de tiers présente zéro de solde avec 240 € de chaque côté. Que sait-on ?",
    "options": [
      "Aucune opération n’a été imputée au compte.",
      "Le compte a eu des mouvements égaux de part et d’autre.",
      "Le compte comporte au moins un mouvement mal imputé."
    ],
    "answer": 1,
    "why": "Les cumuls positifs attestent des mouvements. Le zéro signifie qu’ils se compensent globalement. Examiner les pièces et le lettrage permet de confirmer que les bonnes factures ont été soldées."
  },
  {
    "section": "uc4-grand-livre",
    "q": "Un extrait mensuel de 512 présente 400 € au débit et 240 € au crédit. Avec un à-nouveau débiteur de 1 000 € hors extrait, quel est le solde de fin de mois ?",
    "options": [
      "160 € débiteurs.",
      "1 640 € débiteurs.",
      "1 160 € débiteurs."
    ],
    "answer": 2,
    "why": "Le mouvement net vaut 400 − 240 = 160 €. Ajoute ce résultat au solde d’ouverture de 1 000 €. Additionner les deux colonnes confond la variation et le volume des mouvements."
  },
  {
    "section": "uc4-ecritures-successives",
    "q": "Pour un achat réglé le jour même, quand l’écriture directe contre 512 peut-elle convenir dans les exercices ?",
    "options": [
      "Quand la consigne autorise ce traitement et que le règlement accompagne l’achat.",
      "Chaque fois que les échéances fournisseur sont probables.",
      "Quand la date de règlement est inconnue."
    ],
    "answer": 0,
    "why": "Dans le cas comptant annoncé, le mouvement bancaire est établi et la convention autorise la saisie directe. Un paiement attendu appelle un compte de tiers tant que la dette subsiste."
  },
  {
    "section": "uc4-ecritures-successives",
    "q": "Une facture fournisseur et son virement figurent sous deux dates. Quel justificatif vérifie le lien entre eux ?",
    "options": [
      "La nature de la charge seulement.",
      "Le rapprochement de la facture et du règlement, avec référence, tiers et montant.",
      "Le même jour du mois, même si les vendeurs diffèrent."
    ],
    "answer": 1,
    "why": "Le rapprochement identifie le fournisseur et la dette réellement payée. Une charge semblable ou une date proche ne suffisent pas, en particulier lors de paiements partiels ou groupés."
  },
  {
    "section": "achat-comptant",
    "q": "Un achat de 84 € HT est taxé à 20 %, intégralement déductible. Le paiement est comptant. Quelles lignes conviennent ?",
    "options": [
      "Débit 606 de 100,80 € et crédit 512 de 100,80 €.",
      "Débit 606 de 84 €, crédit 44566 de 16,80 € et crédit 512 de 67,20 €.",
      "Débit 606 de 84 € et 44566 de 16,80 €, crédit 512 de 100,80 €."
    ],
    "answer": 2,
    "why": "La taxe de 84 × 20 % = 16,80 € est portée au compte déductible au débit. Le paiement inclut la taxe et vaut 100,80 €. L’imputer en charge sous cette hypothèse gonflerait l’achat."
  },
  {
    "section": "achat-a-credit",
    "q": "Un achat de 250 € HT à 20 % a été facturé. Le fournisseur reçoit ensuite 180 €. Quel montant TTC reste dû ?",
    "options": [
      "120 €.",
      "70 €.",
      "50 €."
    ],
    "answer": 0,
    "why": "La dette initiale vaut 250 + 50 = 300 €. Le paiement diminue cette dette de 180 €, d’où 120 €. Retrancher le virement du HT mélange deux bases."
  },
  {
    "section": "achat-a-credit",
    "q": "Le règlement de 180 € a été imputé au débit de 606 et au crédit de 512, après la saisie complète de la facture d’achat. Quelle conséquence attendre ?",
    "options": [
      "Le fournisseur est soldé et la charge est identique.",
      "La dette est surévaluée de 180 € et la charge également.",
      "La banque et la TVA déductible sont surévaluées de 180 €."
    ],
    "answer": 1,
    "why": "Le crédit bancaire correspond au virement. Le débit aurait dû réduire le compte 401 de 180 €. L’imputation en 606 conserve une dette trop haute et crée une charge indue."
  },
  {
    "section": "serie-mixte",
    "q": "Pour 500 € HT au taux donné de 5,5 %, un paiement de 400 € est rapproché de la vente. Quel est le solde du compte client ?",
    "options": [
      "127,50 € créditeurs.",
      "100 € débiteurs.",
      "127,50 € débiteurs."
    ],
    "answer": 2,
    "why": "La taxe vaut 500 × 0,055 = 27,50 €. La créance est portée pour 527,50 € au débit, puis réduite de 400 € au crédit. Le solde reste débiteur de 127,50 €."
  },
  {
    "section": "serie-mixte",
    "q": "Dans la situation des Prés, quelle différence les écritures de vente et d’achat créent-elles dans les comptes de gestion ?",
    "options": [
      "300 € en faveur des produits.",
      "160 € en faveur des produits.",
      "287,50 € en faveur des produits."
    ],
    "answer": 0,
    "why": "Avec les hypothèses du cas, produits 500 € et charges 200 € donnent 300 €. Les 160 € concernent la banque. Les taxes de vente et d’achat restent dans les comptes de TVA."
  },
  {
    "section": "serie-mixte",
    "q": "Quelle somme de mouvements au débit doit retrouver la balance pour les quatre écritures de juin, hors ouverture ?",
    "options": [
      "1 160 €.",
      "1 407,50 €.",
      "527,50 €."
    ],
    "answer": 1,
    "why": "Additionne un côté de chaque écriture équilibrée, 527,50 + 240 + 400 + 240 = 1 407,50 €. Les 527,50 € correspondent aux soldes de mouvement de chaque côté, une autre colonne."
  },
  {
    "section": "application",
    "q": "Le virement de 400 € est affecté à la mauvaise fiche client. Quel contrôle révèle l’anomalie ?",
    "options": [
      "Vérifier uniquement l’égalité des colonnes de la balance.",
      "Comparer uniquement le solde de banque au relevé.",
      "Comparer l’identité du client, la facture et les lignes rapprochées dans les fiches de tiers."
    ],
    "answer": 2,
    "why": "L’argent et le total des créances peuvent être justes globalement. La mauvaise ventilation laisse la facture du bon client ouverte. Refaire le rapprochement identifie la correction du tiers."
  }
];
