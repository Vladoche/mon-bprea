export const questions = [
  {
    "section": "uc3-pedogenese",
    "q": "Un profil est installé dans des dépôts alluviaux. Quel matériau parental rechercher en premier ?",
    "options": [
      "Les dépôts effectivement présents dans chaque couche.",
      "La roche visible la plus proche, même sous d’autres dépôts.",
      "La couche de résidus végétaux la plus récente."
    ],
    "answer": 0,
    "why": "Le sol peut se former sur des dépôts transportés. La roche locale peut appartenir à un autre ensemble. Décris les couches et vérifie leur origine avant de choisir un matériau."
  },
  {
    "section": "uc3-pedogenese",
    "q": "Quelle observation différencie une fragmentation et une altération chimique ?",
    "options": [
      "La fragmentation produit uniquement des argiles nouvelles.",
      "Une transformation de minéraux peut accompagner l’altération, tandis qu’une fragmentation réduit d’abord les dimensions.",
      "Les deux processus aboutissent toujours à un horizon B de même nature."
    ],
    "answer": 1,
    "why": "La fragmentation mécanique peut conserver la composition des morceaux. L’altération peut dissoudre ou transformer des minéraux. Un horizon résulte de l’histoire des processus, pas de leur simple présence."
  },
  {
    "section": "decrire-un-profil",
    "q": "Un horizon clair apparaît sous une couche sombre. Quel premier raisonnement utiliser ?",
    "options": [
      "Le nommer E d’après sa seule couleur.",
      "Conclure à un apport de calcaire en profondeur.",
      "Relever la profondeur, les limites, la structure, les constituants et la continuité avant d’interpréter."
    ],
    "answer": 2,
    "why": "La couleur aide à décrire, mais elle peut venir du matériau, d’un appauvrissement ou d’autres conditions. Plusieurs observations sont nécessaires pour défendre un mécanisme."
  },
  {
    "section": "couches-et-transferts",
    "q": "Un changement de texture s’accompagne d’une rupture dans la forme et l’abondance des cailloux. Quelle piste tester ?",
    "options": [
      "La présence de couches de dépôt différentes.",
      "L’augmentation immédiate du calcaire actif.",
      "La même roche altérée de façon uniforme."
    ],
    "answer": 0,
    "why": "Une différence nette des cailloux et de la matrice suggère un changement de matériau. Recherche la continuité de la limite et le contexte avant d’écarter un transfert interne ou d’autres hypothèses."
  },
  {
    "section": "uc3-constituants-phases",
    "q": "Une motte de 100 cm³ contient 45 cm³ de pores et 30 cm³ d’eau dans les pores. Quel volume d’air retenir dans le modèle ?",
    "options": [
      "45 cm³.",
      "15 cm³.",
      "25 cm³."
    ],
    "answer": 1,
    "why": "Les pores se partagent entre eau et air. Il reste 45 − 30 = 15 cm³ pour l’air. Les 25 cm³ correspondent à l’état après drainage de 10 cm³ dans l’exemple."
  },
  {
    "section": "uc3-constituants-phases",
    "q": "Comment associer porosité de 45 % et teneur de 3 % en MO ?",
    "options": [
      "En additionnant ces chiffres pour trouver la part active.",
      "En soustrayant la MO de la porosité pour retrouver l’air.",
      "En conservant les deux bases précisées par le bulletin, volume et masse le cas échéant."
    ],
    "answer": 2,
    "why": "La porosité rapporte un volume de pores au volume total. La teneur en matière organique se rapporte souvent à une masse. Leur somme ne décrit pas une propriété mesurée."
  },
  {
    "section": "fractions-et-proprietes",
    "q": "Le bulletin indique 5 % de calcaire total en plus des fractions de terre fine. Comment employer cette valeur ?",
    "options": [
      "La conserver comme dosage distinct de composition.",
      "La rajouter au sable pour retrouver la texture.",
      "La retrancher systématiquement de l’argile."
    ],
    "answer": 0,
    "why": "Le carbonate peut appartenir à des particules de différents diamètres. Le dosage ne forme pas une quatrième classe de taille et ne permet pas de corriger les proportions sans méthode définie."
  },
  {
    "section": "fractions-et-proprietes",
    "q": "Deux sols ont la même teneur granulométrique en argile. Quel facteur peut expliquer une CEC différente ?",
    "options": [
      "Une quantité identique de pores seule.",
      "La nature des minéraux, la matière organique et les conditions du milieu.",
      "Le choix du nom inscrit dans le triangle seul."
    ],
    "answer": 1,
    "why": "La proportion de fines ne détermine pas seule les charges et les sites d’échange. Les constituants organiques et minéraux ainsi que les conditions de mesure doivent être examinés."
  },
  {
    "section": "uc3-granulometrie-texture",
    "q": "Quelle quantité sert de dénominateur pour A, L et S dans le triangle du cours ?",
    "options": [
      "La masse totale du prélèvement avec les cailloux.",
      "Le volume apparent du profil.",
      "La masse de terre fine sur la base de l’analyse."
    ],
    "answer": 2,
    "why": "Le tamis sépare les éléments grossiers. On ramène les trois fractions à la même base de terre fine. Introduire masse totale ou volume mélange des grandeurs différentes."
  },
  {
    "section": "uc3-granulometrie-texture",
    "q": "Les fractions sur la même base totalisent 100,3 % par arrondi établi. Quelle méthode du module appliquer si l’énoncé le demande ?",
    "options": [
      "Multiplier chaque fraction par 100 ÷ 100,3 et garder les valeurs d’origine.",
      "Retirer 0,3 point à l’argile dans tous les cas.",
      "Rajouter 0,3 point à la matière organique."
    ],
    "answer": 0,
    "why": "Le facteur proportionnel conserve les rapports et ferme le total à 100 %. Corriger arbitrairement une seule fraction modifie ces rapports. La MO n’est pas une fraction du triangle."
  },
  {
    "section": "lecture-triangle-cfppa",
    "q": "Quels axes utilise le tracé du Menu pour placer un point ?",
    "options": [
      "Sable en abscisse et limons en ordonnée.",
      "Limons en abscisse et argile en ordonnée.",
      "Argile en abscisse et sable en ordonnée."
    ],
    "answer": 1,
    "why": "Le tracé CFPPA de Jamagne et Bétrémieux utilise L horizontal et A vertical. La fraction de sable est le complément à 100 %. Un autre triangle peut utiliser d’autres axes."
  },
  {
    "section": "lecture-triangle-cfppa",
    "q": "Un point correspond exactement à A = 25 %, L = 30 %. Quelle règle applique le module sur ce tracé ?",
    "options": [
      "Il reclasse le sol comme terre argilo-sableuse en déduisant les limons.",
      "Il calcule la moyenne des cases adjacentes.",
      "Il choisit la bande supérieure puis la colonne de droite, « argiles limono-sableuses »."
    ],
    "answer": 2,
    "why": "La convention traite les égalités sur la frontière. Les classes voisines restent à mentionner pour une interprétation, puisqu’un point proche peut changer de case après arrondi."
  },
  {
    "section": "question-laboratoire",
    "q": "Le total de terre fine indiqué vaut 98 % et la base d’une fraction est incertaine. Quelle action convient ?",
    "options": [
      "Vérifier le bulletin et la méthode avant de placer le point.",
      "Multiplier par 100 ÷ 98 pour publier un classement certain.",
      "Déclarer 2 % d’éléments grossiers sur la base de ce seul écart."
    ],
    "answer": 0,
    "why": "L’écart dépasse la tolérance de l’exercice et pourrait masquer une erreur de base ou une fraction manquante. Fermer numériquement le total ne rétablit pas la compatibilité des données."
  },
  {
    "section": "uc3-texture-terrain",
    "q": "La terre sèche est soyeuse et le boudin formé se fissure avant la moitié de l’anneau. Quelle interprétation propose le support ?",
    "options": [
      "Plus de 30 % d’argile et une dominance d’argile assurée.",
      "Une proportion notable de limons et une argile estimée entre les repères 10 et 30 %.",
      "Exactement 10 % d’argile et 50 % de limons."
    ],
    "answer": 1,
    "why": "Le toucher soyeux oriente vers les limons fins et la fissure précoce vers davantage de limons que d’argile dans la grille. Le geste fournit une estimation, pas des pourcentages exacts."
  },
  {
    "section": "uc3-texture-terrain",
    "q": "Un boudin ne tient pas après un malaxage à peine humide. Que faire avant de retenir un résultat ?",
    "options": [
      "Conclure à une forte argile parce que l’échantillon est sec.",
      "Classer directement le sol avec une valeur de 8 % d’argile.",
      "Ajuster progressivement l’humidité puis répéter sur la même couche."
    ],
    "answer": 2,
    "why": "L’humidité change la cohésion et peut empêcher le geste. Après répétition en conditions comparables, l’échec du boudin indique seulement un ordre de grandeur selon le support."
  },
  {
    "section": "tri-simple",
    "q": "A 8 %, LF 12 %, LG 10 %, SF 25 %, SG 45 %. Quel point obtient-on ?",
    "options": [
      "L = 22 %, A = 8 %, S = 70 %.",
      "L = 10 %, A = 8 %, S = 82 %.",
      "L = 70 %, A = 8 %, S = 22 %."
    ],
    "answer": 0,
    "why": "Les limons valent 12 + 10 = 22 %. Les sables valent 25 + 45 = 70 %. L et A déterminent l’intersection. Le complément confirme S = 70 %."
  },
  {
    "section": "tri-arrondi",
    "q": "Après normalisation, un point proche des frontières vaut A ≈ 24,93 % et L ≈ 30,01 %. Quelle présentation est la plus fidèle ?",
    "options": [
      "Arrondir à A 25 et L 30 avant d’appliquer la convention de frontière.",
      "Classer le point non arrondi et indiquer sa proximité avec les deux frontières.",
      "Classer la même case que le triangle GEPPA sans regarder ses axes."
    ],
    "answer": 1,
    "why": "La bande sous 25 % d’argile et la colonne à droite de 30 % de limons donnent la case correspondante. Un nouvel arrondi déplacerait le point sur une frontière. GEPPA possède ses propres limites."
  },
  {
    "section": "diagnostic-deux-horizons",
    "q": "Un kg sec contient 32 % de cailloux en masse. La terre fine restante a 28 % d’argile. Quelle masse d’argile de la fraction fine contient le prélèvement ?",
    "options": [
      "280 g.",
      "320 g.",
      "190,4 g."
    ],
    "answer": 2,
    "why": "La terre fine représente 1 000 − 320 = 680 g. Multiplie ces 680 g par 0,28 pour obtenir 190,4 g. Sur le triangle la teneur de terre fine reste 28 %."
  },
  {
    "section": "diagnostic-deux-horizons",
    "q": "Pour juger combien de volume les racines peuvent explorer dans une couche caillouteuse, quelle information manque si seuls 32 % massiques sont fournis ?",
    "options": [
      "La part volumique des cailloux ou les données compatibles permettant de l’estimer.",
      "Le résultat du triangle suffit.",
      "Le pourcentage de matière organique peut remplacer le volume des cailloux."
    ],
    "answer": 0,
    "why": "Une proportion massique n’est pas une proportion volumique sans information de densité compatible. Le profil, les pores et les racines doivent aussi être observés."
  },
  {
    "section": "test-tactile-contradictoire",
    "q": "Deux essais tactiles donnent des classes différentes sur le même horizon supposé. Quel compte rendu utiliser ?",
    "options": [
      "Le résultat qui concorde le mieux avec l’aspect désiré du sol.",
      "Les conditions des tests, leur dispersion et la vérification à entreprendre.",
      "La moyenne des bornes comme teneur mesurée."
    ],
    "answer": 1,
    "why": "La variabilité du geste et de l’échantillon est informative. Répéter à humidité et préparation comparables puis utiliser le laboratoire si nécessaire évite d’inventer une précision."
  }
];
