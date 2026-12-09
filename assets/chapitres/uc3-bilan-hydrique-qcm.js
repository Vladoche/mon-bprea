export const questions = [
  {
    "section": "eau-dans-le-sol",
    "q": "Pourquoi de l’eau peut-elle ruisseler sur un sol qui manque d’eau en profondeur ?",
    "options": [
      "Le ruissellement exige toujours que tout le profil soit à sa capacité au champ.",
      "L’intensité reçue peut dépasser l’infiltration de la surface.",
      "La capillarité arrête toute infiltration après une période sèche."
    ],
    "answer": 1,
    "why": "Une croûte ou un passage tassé peut limiter l’entrée d’eau sans que la profondeur soit remplie."
  },
  {
    "section": "eau-dans-le-sol",
    "q": "Qu’est-ce qu’un sol ressuyé avant un passage ?",
    "options": [
      "Un sol nécessairement au point de flétrissement.",
      "Un sol saturé qui porte déjà un film d’eau.",
      "Un sol dont l’excès d’eau gravitaire s’est réduit et dont on vérifie la portance."
    ],
    "answer": 2,
    "why": "Le ressuyage rend le profil moins humide, et la possibilité de circuler dépend aussi de l’horizon travaillé."
  },
  {
    "section": "eau-dans-le-sol",
    "q": "Que décrit la capacité au champ pour le modèle ?",
    "options": [
      "La limite supérieure du stock disponible après drainage dans la convention.",
      "La quantité de pluie annuelle.",
      "La quantité d’eau immobilisée au point de flétrissement."
    ],
    "answer": 0,
    "why": "Le modèle borne le réservoir disponible par cette limite et enregistre l’excès."
  },
  {
    "section": "eau-dans-le-sol",
    "q": "Pourquoi un sol riche en argile peut-il conserver beaucoup d’eau sans tout livrer aux racines ?",
    "options": [
      "L’eau du sol argileux s’évapore instantanément.",
      "Le sol argileux ne possède aucun pore.",
      "Une fraction est retenue à un potentiel qui la rend difficilement accessible."
    ],
    "answer": 2,
    "why": "La quantité d’eau totale et la fraction utilisable décrivent des grandeurs différentes."
  },
  {
    "section": "ru-rfu-profondeur",
    "q": "Quelle unité correspond au coefficient lu par case du triangle de la page 7 ?",
    "options": [
      "mm d’eau par cm de terre fine.",
      "mm d’eau par ha et par heure.",
      "cm de racines par m³ d’eau."
    ],
    "answer": 0,
    "why": "Il faut multiplier le coefficient par une profondeur et une fraction volumique pour obtenir des mm."
  },
  {
    "section": "ru-rfu-profondeur",
    "q": "Deux cases portent le même nom. Quel repère consulter pour obtenir le coefficient ?",
    "options": [
      "La moyenne de toutes les cases de même nom.",
      "La position géométrique de la case dans le triangle.",
      "Le classement des cases par ordre alphabétique."
    ],
    "answer": 1,
    "why": "Le scan présente deux coefficients distincts pour les terres argilo-sableuses selon la zone."
  },
  {
    "section": "ru-rfu-profondeur",
    "q": "Que faut-il pour convertir une proportion massique de cailloux en fraction volumique ?",
    "options": [
      "Des masses volumiques pertinentes et la connaissance de la base initiale.",
      "Le seul coefficient Kc.",
      "Un facteur fixe de 60 %."
    ],
    "answer": 0,
    "why": "Une masse ne correspond à un volume qu’avec l’information de masse volumique."
  },
  {
    "section": "ru-rfu-profondeur",
    "q": "Coefficient 1,5, fraction fine volumique 0,80, profondeur 25 cm. Quelle RU ?",
    "options": [
      "37,5 mm.",
      "30 mm.",
      "20 mm."
    ],
    "answer": 1,
    "why": "1,5 × 0,80 × 25 = 30 mm."
  },
  {
    "section": "ru-rfu-profondeur",
    "q": "RU 45 mm et RFU 60 % dans le cas. Avec un déficit actuel de 12 mm, quelle marge avant le seuil ?",
    "options": [
      "27 mm.",
      "33 mm.",
      "15 mm."
    ],
    "answer": 2,
    "why": "Le seuil de déficit vaut 27 mm. La marge restante vaut 27 − 12."
  },
  {
    "section": "ru-rfu-profondeur",
    "q": "Un horizon supplémentaire est exploré avec RU 12 mm et stock disponible 5 mm. Que faire ?",
    "options": [
      "Augmenter le stock de 12 mm quels que soient les constats.",
      "Augmenter la RU de 12 mm et le stock de 5 mm.",
      "Remplacer l’ensemble du stock par 5 mm."
    ],
    "answer": 1,
    "why": "La réserve maximale et le stock présent sont deux grandeurs distinctes à ajuster."
  },
  {
    "section": "ru-rfu-profondeur",
    "q": "À 4 mm/j de consommation nette, il reste 10 mm avant le seuil. Quel délai théorique ?",
    "options": [
      "4 jours dans tous les cas.",
      "10 jours quel que soit le stade.",
      "2,5 jours, à vérifier avec la météo et la mesure."
    ],
    "answer": 2,
    "why": "Divise la marge restante par la vitesse de déstockage, en l’absence d’évolution des conditions."
  },
  {
    "section": "evapotranspiration-et-stade",
    "q": "Quels facteurs influencent l’ET de référence ?",
    "options": [
      "Rayonnement, température, vent et humidité de l’air.",
      "La seule couleur du sol.",
      "Le débit nominal du goutteur seul."
    ],
    "answer": 0,
    "why": "Ces paramètres gouvernent l’énergie et les transferts de vapeur et interviennent dans les méthodes d’ET₀."
  },
  {
    "section": "evapotranspiration-et-stade",
    "q": "Quel usage faire d’une moyenne mensuelle d’ETP ?",
    "options": [
      "L’additionner aux valeurs journalières du même mois.",
      "La lire comme une mesure de la pluie efficace.",
      "L’interpréter comme un repère de contexte et utiliser une série journalière pour une semaine particulière."
    ],
    "answer": 2,
    "why": "La moyenne masque les écarts journaliers et la météo propre à la parcelle."
  },
  {
    "section": "evapotranspiration-et-stade",
    "q": "Dans la convention historique ETR = K × ETP, comment interpréter le résultat ?",
    "options": [
      "Comme une demande calculée dans les hypothèses du support.",
      "Comme un prélèvement réel certain même si le sol est sec.",
      "Comme la pluie du jour multipliée par un facteur d’abri."
    ],
    "answer": 0,
    "why": "La terminologie historique ne distingue pas toujours la demande et la consommation effective sous stress."
  },
  {
    "section": "evapotranspiration-et-stade",
    "q": "Carotte après les premières semaines, au stade crayon inclus. Quel repère historique dans le module ?",
    "options": [
      "1,2.",
      "0,7.",
      "0,3 imposé pour tout le cycle."
    ],
    "answer": 1,
    "why": "Le support donne 0,7 jusqu’au stade crayon ; le module inclut la frontière de stade dans ce repère."
  },
  {
    "section": "evapotranspiration-et-stade",
    "q": "L’ETP sous abri donnée est déjà de 3 mm/j et Kc vaut 0,6. Quelle demande ?",
    "options": [
      "1,8 mm/j.",
      "1,44 mm/j.",
      "3,6 mm/j."
    ],
    "answer": 0,
    "why": "Utilise 3 × 0,6. Le facteur d’abri a déjà été pris en compte dans la valeur donnée."
  },
  {
    "section": "evapotranspiration-et-stade",
    "q": "Que décrit la nouaison ?",
    "options": [
      "Le premier gonflement des graines avant la levée.",
      "Le début de la formation du fruit après la floraison.",
      "L’atteinte du point de flétrissement."
    ],
    "answer": 1,
    "why": "La phase est un repère de développement à considérer dans les besoins des légumes-fruits."
  },
  {
    "section": "evapotranspiration-et-stade",
    "q": "Quelle grandeur est l’hygrométrie relative ?",
    "options": [
      "La part de terre fine dans le profil.",
      "La dose efficace de pluie au sol.",
      "Le rapport à la saturation en vapeur d’eau de l’air pour sa température."
    ],
    "answer": 2,
    "why": "Une variation de température change la saturation et peut changer l’humidité relative."
  },
  {
    "section": "evapotranspiration-et-stade",
    "q": "Comment ajuster le rythme en levée sur une couche mince ?",
    "options": [
      "Utiliser uniquement la RU d’un profil profond.",
      "Observer l’humidité de la ligne semée et répartir des apports compatibles avec l’infiltration.",
      "Attendre systématiquement la fermeture du couvert."
    ],
    "answer": 1,
    "why": "La germination dépend fortement de l’eau dans la zone des graines."
  },
  {
    "section": "evapotranspiration-et-stade",
    "q": "Quand instruire une irrigation volontairement déficitaire ?",
    "options": [
      "Pour toute culture quand l’efficience est inférieure à 100 %.",
      "À la place du facteur sous serre dans tous les calculs.",
      "Avec un objectif explicite, une culture et un stade compatibles, et un suivi."
    ],
    "answer": 2,
    "why": "Il s’agit d’une stratégie de pilotage et non d’un correctif matériel ou climatique."
  },
  {
    "section": "bilan-journalier",
    "q": "Quels paramètres sont nécessaires pour décrire le bilan journalier ?",
    "options": [
      "Stock initial, RU, entrées efficaces et demande, avec la convention d’ordre des flux.",
      "Seule la pluie annuelle.",
      "Uniquement le Kc et la surface."
    ],
    "answer": 0,
    "why": "Il faut fermer le réservoir par des entrées, des sorties et des limites explicites."
  },
  {
    "section": "bilan-journalier",
    "q": "RU 18 mm, stock 14, pluie efficace 7 et demande 4. Quel état final avec entrées d’abord ?",
    "options": [
      "17 mm de stock et zéro drainage.",
      "21 mm de stock et 4 mm de drainage.",
      "14 mm de stock et 3 mm de drainage."
    ],
    "answer": 2,
    "why": "14 + 7 = 21 ; 3 drainent au-dessus de 18, puis la consommation réduit le stock à 14."
  },
  {
    "section": "bilan-journalier",
    "q": "Stock 5 mm, aucune entrée et demande 8 mm. Que comptabiliser ?",
    "options": [
      "5 mm consommés, 3 mm non satisfaits, stock final nul.",
      "8 mm consommés et un stock de −3 mm.",
      "Aucune consommation à cause du stress."
    ],
    "answer": 0,
    "why": "Le modèle limite la consommation au stock disponible."
  },
  {
    "section": "bilan-journalier",
    "q": "La pluie mesurée est de 10 mm et 3 mm ruissellent sans entrer. Quelle entrée avant drainage si les autres pertes sont nulles ?",
    "options": [
      "13 mm.",
      "7 mm.",
      "10 mm intégralement."
    ],
    "answer": 1,
    "why": "Retranche la fraction qui n’atteint pas le réservoir. Un drainage éventuel se traite ensuite."
  },
  {
    "section": "bilan-journalier",
    "q": "Une dose nette de 9 mm est visée avec 75 % d’efficience. Quelle dose brute ?",
    "options": [
      "12 mm.",
      "6,75 mm.",
      "9,75 mm."
    ],
    "answer": 0,
    "why": "Divise 9 par 0,75 pour obtenir la dose à distribuer."
  },
  {
    "section": "bilan-journalier",
    "q": "Combien de m³ pour 6 mm bruts sur 1 800 m² ?",
    "options": [
      "108 m³.",
      "10,8 m³.",
      "1,08 m³."
    ],
    "answer": 1,
    "why": "6 × 1 800 donne 10 800 L, soit 10,8 m³."
  },
  {
    "section": "decision-hydrique",
    "q": "Pourquoi mesurer le sol en plus de tenir un bilan ?",
    "options": [
      "Le bilan garantit l’humidité à toutes les profondeurs.",
      "La mesure donne toujours le Kc directement.",
      "Une mesure ou observation permet de comparer le réservoir modélisé et la zone réellement humide."
    ],
    "answer": 2,
    "why": "Les pluies efficaces, racines et hétérogénéités peuvent différer des hypothèses."
  },
  {
    "section": "decision-hydrique",
    "q": "Si 1,62 mm/cm s’applique sur 30 cm, quel résultat retenir ?",
    "options": [
      "48,8 mm.",
      "48,6 mm.",
      "4,86 mm."
    ],
    "answer": 1,
    "why": "Le produit des unités et des nombres donne 48,6 mm."
  },
  {
    "section": "decision-hydrique",
    "q": "Quel intérêt principal du bilan avant l’arrosage ?",
    "options": [
      "Distribuer la même dose tous les jours.",
      "Produire une moyenne locale sans suivre les entrées.",
      "Estimer la marge hydrique et confronter dose et moment aux besoins."
    ],
    "answer": 2,
    "why": "Le stock et son évolution aident à décider d’une intervention conditionnelle."
  },
  {
    "section": "decision-hydrique",
    "q": "Pourquoi fractionner un apport sur une planche à infiltration lente ?",
    "options": [
      "Pour adapter l’intensité reçue dans le temps et vérifier la profondeur réellement humectée.",
      "Pour augmenter systématiquement le ruissellement.",
      "Pour multiplier la dose par le nombre d’impulsions."
    ],
    "answer": 0,
    "why": "Le fractionnement peut limiter flaquage et drainage ; la somme des impulsions conserve l’objectif de dose."
  }
];
