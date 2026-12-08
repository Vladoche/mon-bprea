export const questions = [
  {
    "section": "uc4-pourquoi-comptabilite",
    "q": "Une cantine règle aujourd’hui une facture déjà comptabilisée. Quels postes changent au moment du règlement ?",
    "options": [
      "La banque augmente et la créance baisse.",
      "Les ventes et la banque augmentent.",
      "Les ventes augmentent et la créance baisse."
    ],
    "answer": 0,
    "why": "La livraison a déjà donné lieu à un produit et une créance. Le paiement transforme la créance en disponibilité. Le passer en vente doublerait une partie du chiffre d’affaires."
  },
  {
    "section": "uc4-pourquoi-comptabilite",
    "q": "La ferme reçoit un emprunt de 8 000 €. Quelle lecture est cohérente au jour du versement ?",
    "options": [
      "Produit de 8 000 € avec hausse de la banque.",
      "Hausse de la banque et dette de 8 000 €.",
      "Hausse de la banque et apport en capitaux propres."
    ],
    "answer": 1,
    "why": "Le contrat prévoit un remboursement. Le prêt crée une dette financière et une disponibilité de 8 000 €. Un produit suppose une contribution à l’activité ou au résultat selon sa nature. L’apport relève d’une autre source de financement."
  },
  {
    "section": "uc4-pourquoi-comptabilite",
    "q": "Le compte de résultat montre un bénéfice et la trésorerie baisse. Quel dossier permet de vérifier en priorité d’où vient l’écart ?",
    "options": [
      "Une estimation du prix de revente des équipements.",
      "Le journal des ventes du mois de clôture seulement.",
      "Les échéances des créances, dettes, emprunts et investissements avec les mouvements de banque."
    ],
    "answer": 2,
    "why": "Le compte de résultat rattache les charges et les produits à l’exercice. Les règlements et financements suivent leurs propres dates. Les pièces et les échéances permettent de relier les deux lectures."
  },
  {
    "section": "uc4-chaine-comptable",
    "q": "Quel ordre respecte le schéma comptable du cours ?",
    "options": [
      "Pièces, journal, grand livre, balance, ajustements, balance ajustée, synthèse.",
      "Pièces, balance, journal, grand livre, ajustements, synthèse.",
      "Pièces, grand livre, compte de résultat, journal, balance."
    ],
    "answer": 0,
    "why": "Le journal enregistre par date et le grand livre regroupe par compte. La balance agrège cette saisie. Les ajustements d’inventaire servent à établir la balance de clôture avant les comptes annuels."
  },
  {
    "section": "uc4-chaine-comptable",
    "q": "L’équipe cherche tous les mouvements ayant modifié le compte d’un client. Où commence-t-elle ?",
    "options": [
      "Dans le journal, filtré par date de clôture.",
      "Dans le grand livre du compte correspondant.",
      "Dans le compte de résultat, en ouvrant le poste ventes."
    ],
    "answer": 1,
    "why": "Le grand livre réunit les lignes imputées au compte. Le journal les répartit par date. Le poste ventes synthétise des produits et ne montre pas les règlements du client."
  },
  {
    "section": "pieces-et-preuves",
    "q": "Un virement entrant correspond peut-être à trois factures. Quel rapprochement permet de solder les bonnes créances ?",
    "options": [
      "Associer le montant à la facture la plus récente pour la totalité.",
      "Se fonder sur le montant cumulé des ventes du jour.",
      "Associer le virement à son émetteur, puis retrouver les références et les montants réglés."
    ],
    "answer": 2,
    "why": "Plusieurs factures peuvent être payées à la fois ou partiellement. Les références et le tiers permettent de déterminer le montant à déduire sur chaque compte. La proximité des dates ou des totaux ne suffit pas."
  },
  {
    "section": "verifier-la-balance",
    "q": "La même facture a été saisie intégralement deux fois. Quel contrôle met l’erreur en évidence ?",
    "options": [
      "Chercher les références répétées et rapprocher les écritures des pièces.",
      "Comparer les totaux de débit et de crédit.",
      "Refaire la somme des soldes de la balance sans la facture."
    ],
    "answer": 0,
    "why": "Les deux écritures sont équilibrées individuellement, donc l’égalité globale peut subsister. La comparaison des écritures et des justificatifs montre que deux saisies utilisent une seule facture."
  },
  {
    "section": "uc4-classes-comptes",
    "q": "Quel trio de classes correspond à l’ordre suivant : créance client, banque, ventes ?",
    "options": [
      "Classe 7, classe 5, classe 4.",
      "Classe 4, classe 5, classe 7.",
      "Classe 4, classe 7, classe 5."
    ],
    "answer": 1,
    "why": "Une créance client est une relation avec un tiers, la banque est un compte financier et les ventes sont des produits. La facture peut mobiliser ces classes à des moments distincts selon le paiement."
  },
  {
    "section": "uc4-classes-comptes",
    "q": "Une machine payée comptant est utilisée pendant plusieurs exercices. Quel classement traduit cette utilisation dans le cas ordinaire du cours ?",
    "options": [
      "La dépense est entièrement une charge de la classe 6 dès son paiement.",
      "Le paiement crée seulement une ligne en classe 5, sans autre effet.",
      "La machine entre en classe 2. La dotation liée à la période constitue une charge de classe 6."
    ],
    "answer": 2,
    "why": "Le coût du bien durable entre à l’actif. Le paiement réduit les disponibilités. Le plan d’amortissement répartit la consommation de ses avantages sur les périodes d’utilisation."
  },
  {
    "section": "uc4-exercice-patrimoine",
    "q": "Quel événement fixe la frontière entre deux exercices ?",
    "options": [
      "La date de clôture prévue pour le dossier.",
      "Le règlement de la dernière facture envoyée pendant l’année.",
      "La date à laquelle le comptable commence le bilan."
    ],
    "answer": 0,
    "why": "L’exercice couvre une période déterminée. Les dettes, créances et écritures de régularisation permettent de rattacher les événements malgré les dates de règlement ou de préparation des comptes."
  },
  {
    "section": "uc4-exercice-patrimoine",
    "q": "Une créance se retrouve au bilan d’ouverture suivant et est encaissée un mois plus tard. Quel est son effet sur les produits du nouvel exercice ?",
    "options": [
      "Le produit est constaté de nouveau puisque l’argent arrive dans le nouvel exercice.",
      "Aucun nouveau produit du fait de cet encaissement.",
      "Le produit est annulé le jour de l’encaissement."
    ],
    "answer": 1,
    "why": "La créance reportée appartient au patrimoine d’ouverture. Le virement augmente la banque et éteint cette créance. Le produit reste rattaché à l’exercice de la vente."
  },
  {
    "section": "perimetre-et-valeurs",
    "q": "Une ferme utilise le matériel d’un autre maraîcher avec un contrat de location. Que vérifier avant de l’inscrire parmi ses immobilisations ?",
    "options": [
      "Le nombre d’heures d’utilisation seule.",
      "La valeur marchande déclarée par le propriétaire seule.",
      "Les droits de l’entité, les modalités du contrat et les règles qui lui sont applicables."
    ],
    "answer": 2,
    "why": "L’usage physique ne règle pas à lui seul la reconnaissance comptable. Lis les droits et obligations du contrat, puis détermine ce qui appartient au périmètre et sur quelle base."
  },
  {
    "section": "exemple-vente",
    "q": "Une facture de 540 € est payée à hauteur de 300 €. Quels montants relèvent des produits et de la créance restante, sans TVA ?",
    "options": [
      "540 € de produits et 240 € de créance.",
      "300 € de produits et 240 € de créance.",
      "840 € de produits et 240 € de créance."
    ],
    "answer": 0,
    "why": "La vente entière crée 540 € de produits. Le règlement de 300 € ne crée pas de produit supplémentaire. La créance est réduite de 540 − 300 = 240 €."
  },
  {
    "section": "exemple-coupure",
    "q": "Une vente de 950 € est livrée et facturée en septembre, payée en octobre. La ferme clôture le 30 septembre. Une autre commande de 400 € est seulement livrée en octobre. Quel produit de septembre retenir ?",
    "options": [
      "0 €, puisque les deux recettes arrivent en octobre.",
      "950 €, selon la livraison de septembre.",
      "1 350 €, en ajoutant la commande signée."
    ],
    "answer": 1,
    "why": "Dans le cas, la première vente est réalisée en septembre et laisse une créance de 950 €. Les 400 € sont rattachés à la livraison d’octobre. Le virement d’octobre est un mouvement de trésorerie."
  },
  {
    "section": "exemple-coupure",
    "q": "Une maintenance est réalisée le 29 septembre pour 270 €. La facture est reçue en octobre, après la clôture du 30 septembre. Quelles données faut-il vérifier ?",
    "options": [
      "Le relevé du 30 septembre suffit à conclure à l’absence de charge.",
      "La date de paiement suffit pour rattacher le coût à octobre.",
      "La prestation a été effectuée et son montant est justifié, pour rattacher la charge et la dette à septembre."
    ],
    "answer": 2,
    "why": "Le travail réalisé concerne l’exercice clos. Rapproche le bon d’intervention, l’accord sur le prix et la facture reçue ensuite. Le paiement ultérieur éteint la dette."
  },
  {
    "section": "exemple-chaine-complete",
    "q": "Le Potager des Tilleuls ouvre avec 2 000 € en banque, reçoit 6 000 € de prêt, paie 4 800 € de matériel et 600 € de frais, puis encaisse 900 €. Quel est son solde bancaire ?",
    "options": [
      "3 500 €.",
      "2 700 €.",
      "4 100 €."
    ],
    "answer": 0,
    "why": "La lecture banque donne 2 000 + 6 000 − 4 800 − 600 + 900 = 3 500 €. Retrancher 800 € d’amortissement confond une dotation avec un paiement. Oublier les frais ajoute 600 €."
  },
  {
    "section": "exemple-chaine-complete",
    "q": "La même ferme a facturé 1 500 €, payé et consommé 600 € de frais, et comptabilisé 800 € de dotation. Sans autres charges ou produits, quel est le résultat ?",
    "options": [
      "900 €.",
      "100 €.",
      "3 500 €."
    ],
    "answer": 1,
    "why": "Les produits s’élèvent à 1 500 €. Les charges valent 600 + 800 = 1 400 €. Le résultat est 100 €. Le solde bancaire inclut des flux de financement et d’investissement."
  },
  {
    "section": "relecture",
    "q": "Un paiement client de 900 € a été enregistré contre un compte de vente après l’écriture de facturation. Quelles erreurs restent visibles malgré l’équilibre ?",
    "options": [
      "La banque et les dettes fournisseurs sont surestimées.",
      "La banque est sous-estimée et le résultat inchangé.",
      "Le résultat et la créance sont surestimés, même si le solde de banque est juste."
    ],
    "answer": 2,
    "why": "Le virement devait réduire la créance. L’imputation en vente laisse cette créance ouverte et ajoute un produit de 900 €. Le rapprochement des pièces permet de corriger les deux effets."
  }
];
