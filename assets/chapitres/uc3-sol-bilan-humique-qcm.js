export const questions = [
  {
    "section": "matiere-organique",
    "q": "Après décomposition d’un couvert, quelles voies du carbone peuvent coexister ?",
    "options": [
      "Respiration, incorporation à la biomasse et stabilisation relative d’une partie de la matière.",
      "Stabilisation de tout le carbone dès la fragmentation.",
      "Minéralisation de tous les éléments et disparition complète du stock dès la première pluie."
    ],
    "answer": 0,
    "why": "Les voies de transformation agissent simultanément. Une partie du carbone est respirée, une autre associée à des organismes ou à des minéraux. Leur importance dépend de la matière et du milieu."
  },
  {
    "section": "matiere-organique",
    "q": "Que traduit une libération d’éléments vers des formes minérales ?",
    "options": [
      "Une hausse automatique et durable du stock humique.",
      "La minéralisation de composés organiques.",
      "La simple fragmentation physique d’un résidu."
    ],
    "answer": 1,
    "why": "La minéralisation transforme des constituants organiques et libère des formes minérales. Fragmenter facilite certains contacts sans libérer mécaniquement tous les nutriments."
  },
  {
    "section": "conditions-de-decomposition",
    "q": "Deux apports ont le même C/N mais se décomposent différemment. Quelle information vérifier ?",
    "options": [
      "Le C/N seul fixe toujours la vitesse.",
      "Le stock initial de MO indique à lui seul la vitesse.",
      "La nature des composés, leur contact avec le sol et les conditions d’humidité, d’air et de température."
    ],
    "answer": 2,
    "why": "Le rapport résume des masses relatives. La composition et les conditions du milieu commandent aussi l’accès des décomposeurs aux ressources."
  },
  {
    "section": "conditions-de-decomposition",
    "q": "Une incubation montre une respiration élevée. Quelle conclusion est étayée ?",
    "options": [
      "Les organismes ont utilisé des ressources dans les conditions du test. Le stock à long terme demande d’autres preuves.",
      "Le bilan humique de l’année est nécessairement excédentaire.",
      "Le stock est nécessairement en perte durable au champ."
    ],
    "answer": 0,
    "why": "La respiration renseigne sur une activité pour des conditions données. Les stocks au champ dépendent aussi des entrées, de la persistance et des conditions hors incubation."
  },
  {
    "section": "rapport-cn",
    "q": "Que signifie un C/N de 30 dans un lot organique ?",
    "options": [
      "Le lot contient toujours 30 % de matière organique.",
      "Il y a 30 unités de masse de carbone par unité de masse d’azote.",
      "Le lot libérera 30 kg d’azote minéral dès son incorporation."
    ],
    "answer": 1,
    "why": "C/N est un rapport de masses compatibles. Il n’indique pas de quantité absolue, de concentration donnée ni de quantité immédiatement disponible pour les plantes."
  },
  {
    "section": "rapport-cn",
    "q": "Pourquoi un résidu à carbone utilisable abondant et peu d’azote peut-il freiner temporairement l’alimentation azotée de la culture ?",
    "options": [
      "Le résidu convertit tout l’azote du sol en carbone.",
      "L’azote disparaît à proportion du C/N pour toutes les cultures.",
      "Les microorganismes peuvent assimiler temporairement de l’azote minéral du milieu."
    ],
    "answer": 2,
    "why": "La croissance microbienne utilise du carbone et de l’azote. Quand l’apport manque d’azote, les décomposeurs peuvent utiliser la réserve minérale accessible et la libérer ultérieurement selon les transformations."
  },
  {
    "section": "rapport-melange",
    "q": "Un lot fournit 18 kg de C et 1,2 kg de N, le second 36 kg de C et 0,6 kg de N. Quel C/N obtient-on ?",
    "options": [
      "30.",
      "37,5.",
      "54."
    ],
    "answer": 0,
    "why": "Le total est de 54 kg de C pour 1,8 kg de N, soit 30. La moyenne des rapports 15 et 60 négligerait les masses différentes d’azote."
  },
  {
    "section": "rapport-melange",
    "q": "On dispose seulement des rapports 12 et 40 de deux lots. Quelle donnée permet de calculer leur rapport combiné ?",
    "options": [
      "La moyenne des rapports suffit.",
      "Les masses de C et de N, ou une composition et des quantités sur bases compatibles.",
      "La seule teneur en matière organique du sol receveur."
    ],
    "answer": 1,
    "why": "Dans un mélange, on additionne les masses d’éléments avant de calculer le rapport. Sans leurs poids relatifs, la composition du mélange reste indéterminée."
  },
  {
    "section": "uc3-stock-matiere-organique",
    "q": "Quel volume de sol représentent 0,4 ha sur 25 cm ?",
    "options": [
      "100 m³.",
      "10 000 m³.",
      "1 000 m³."
    ],
    "answer": 2,
    "why": "La surface vaut 4 000 m² et l’épaisseur 0,25 m. Le produit donne 1 000 m³. Les hectares et les centimètres doivent être convertis avant la multiplication."
  },
  {
    "section": "uc3-stock-matiere-organique",
    "q": "La densité est donnée en tonnes de terre fine par m³ de sol en place. Faut-il appliquer à nouveau une fraction de terre fine ?",
    "options": [
      "Non, la base de densité inclut déjà cette correction.",
      "Oui, dans tous les cas de MO.",
      "Oui, mais seulement si la fraction grossière est volumique."
    ],
    "answer": 0,
    "why": "La densité donnée fait directement correspondre le volume en place à une masse de terre fine. Une correction supplémentaire retrancherait deux fois les éléments grossiers."
  },
  {
    "section": "uc3-stock-matiere-organique",
    "q": "Un bulletin donne une fraction massique de cailloux et une teneur en MO de la terre fine. À quoi appliquer la teneur ?",
    "options": [
      "À la masse sèche totale du prélèvement.",
      "À la masse de terre fine compatible avec l’analyse.",
      "Au volume total des vides."
    ],
    "answer": 1,
    "why": "Les éléments grossiers sont exclus de la base analytique. À partir de la masse totale, on obtient la masse de terre fine sèche avec sa fraction massique."
  },
  {
    "section": "stock-plusieurs-couches",
    "q": "Deux couches ont des masses de terre fine de 1 725 et 2 100 t et des teneurs MO de 3,2 et 1,5 %. Quel stock total ?",
    "options": [
      "89,89 t, en utilisant la moyenne simple des teneurs.",
      "55,2 t, en utilisant seulement la couche supérieure.",
      "86,7 t, en additionnant les stocks de chaque couche."
    ],
    "answer": 2,
    "why": "Les contributions valent 1 725 × 0,032 = 55,2 t et 2 100 × 0,015 = 31,5 t. Leur somme vaut 86,7 t. La moyenne simple traite à tort les deux masses comme identiques."
  },
  {
    "section": "uc3-bilan-humique",
    "q": "À quelles bases appliquer K1 et K2 dans le modèle ?",
    "options": [
      "K1 à la MO sèche d’un apport, K2 au stock humique de référence.",
      "K1 à la masse fraîche totale, K2 à la masse de terre fine.",
      "K1 au stock de référence, K2 à tous les résidus frais."
    ],
    "answer": 0,
    "why": "K1 estime une contribution humifiée de l’apport organique sur sa base sèche. K2 estime la fraction annuelle minéralisée du stock de référence retenu dans le cas."
  },
  {
    "section": "uc3-bilan-humique",
    "q": "Une restitution est donnée comme 700 kg d’humus/ha sur une parcelle de 0,4 ha. Quel flux entre dans le bilan parcellaire ?",
    "options": [
      "700 kg avec un nouveau K1.",
      "280 kg déjà humifiés.",
      "280 kg de MO fraîche à convertir."
    ],
    "answer": 1,
    "why": "La table donne une masse déjà humifiée par hectare. Multiplie par 0,4 pour obtenir 280 kg sur la parcelle. Un nouveau coefficient appliquerait de nouveau la conversion."
  },
  {
    "section": "uc3-bilan-humique",
    "q": "Le support et la fiche complémentaire donnent des repères différents pour K2 sous abri. Comment traiter un cas chiffré ?",
    "options": [
      "Prendre toujours la valeur la plus élevée.",
      "Faire une moyenne et l’appliquer à toutes les parcelles.",
      "Retenir le K2 donné, documenter sa base et comparer des alternatives comme scénarios."
    ],
    "answer": 2,
    "why": "K2 dépend du cadre du modèle et du milieu. Le scénario fixe la convention. Si l’on varie le taux, la comparaison doit clairement exposer l’hypothèse alternative."
  },
  {
    "section": "bilan-simple",
    "q": "Le stock vaut 60 000 kg, K2 est 2 % et les entrées humifiées valent 950 kg. Quel bilan ?",
    "options": [
      "−250 kg.",
      "+250 kg.",
      "−1 200 kg."
    ],
    "answer": 0,
    "why": "Les pertes valent 60 000 × 0,02 = 1 200 kg. Le bilan 950 − 1 200 vaut −250 kg. La perte brute ne tient pas compte des entrées."
  },
  {
    "section": "bilan-parcelle",
    "q": "Une couche contient 1 400 t de sol sec total, dont 85 % de terre fine. La MO vaut 2,4 % de la terre fine. Quel stock ?",
    "options": [
      "33,60 t.",
      "28,56 t.",
      "2,856 t."
    ],
    "answer": 1,
    "why": "La masse de terre fine vaut 1 400 × 0,85 = 1 190 t. La MO vaut 1 190 × 0,024 = 28,56 t. 33,60 t appliquerait la teneur à la masse totale."
  },
  {
    "section": "bilan-parcelle",
    "q": "Le bilan est +23,32 kg sur 0,4 ha. Quel résultat rapporté à l’hectare ?",
    "options": [
      "+9,328 kg/ha/an.",
      "+23,32 kg/ha/an.",
      "+58,30 kg/ha/an."
    ],
    "answer": 2,
    "why": "Une quantité sur 0,4 ha devient une quantité sur un hectare en divisant par 0,4. Multiplier sert au trajet inverse, de kg/ha vers la parcelle."
  },
  {
    "section": "bilan-deux-zones",
    "q": "Après répartition de l’apport commun, la somme des deux bilans de zone est négative. Que faire si une zone seule présente un excédent ?",
    "options": [
      "Garder les deux résultats de zone et la somme, avec les surfaces et hypothèses.",
      "Conclure que la zone en excédent est forcément en déficit.",
      "Faire la moyenne simple des bilans bruts et l’appliquer à chaque zone."
    ],
    "answer": 0,
    "why": "Les zones ont des surfaces, stocks, pertes et restitutions différents. Une somme nette conserve le total sans effacer des situations opposées."
  },
  {
    "section": "bilan-deux-zones",
    "q": "Dans le tunnel, quel effet a le passage de K2 de 3 % à 2,5 % pour un stock de 35 000 kg ?",
    "options": [
      "La perte augmente de 175 kg.",
      "La perte diminue de 175 kg et le bilan de zone augmente d’autant, à entrées égales.",
      "Le stock mesuré augmente de 175 kg sans nouvelle analyse."
    ],
    "answer": 1,
    "why": "Les deux pertes valent 1 050 et 875 kg. L’écart de 175 kg améliore le bilan calculé. C’est l’effet du coefficient, pas une variation mesurée du stock."
  },
  {
    "section": "bases-apports",
    "q": "2 000 kg frais à 45 % de matière sèche et 70 % de MO sèche reçoivent K1 = 0,25. Quelle masse humifiée ?",
    "options": [
      "500 kg.",
      "225 kg.",
      "157,5 kg."
    ],
    "answer": 2,
    "why": "2 000 × 0,45 = 900 kg secs, puis 900 × 0,70 = 630 kg de MO sèche. La dernière multiplication donne 630 × 0,25 = 157,5 kg humifiés. Les autres valeurs oublient une base."
  },
  {
    "section": "erreurs-et-controles",
    "q": "Un tableau donne la restitution humifiée des résidus d’un couvert. Une autre ligne décrit le poids brut de ces mêmes résidus. Quelle décision convient ?",
    "options": [
      "Identifier le doublon et compter une seule contribution cohérente avec l’énoncé.",
      "Additionner un flux humifié et le poids brut puisqu’ils sont en kg.",
      "Transformer le poids brut avec K2 et ajouter le résultat."
    ],
    "answer": 0,
    "why": "Les deux lignes décrivent le même lot sous des bases différentes. Comptabiliser l’une et l’autre augmente artificiellement les entrées. K2 représente une perte de stock, pas une conversion d’apport."
  },
  {
    "section": "sensibilite",
    "q": "Pourquoi un bilan calculé à +23,32 kg ne démontre-t-il pas une augmentation mesurable du stock ?",
    "options": [
      "Toute valeur positive est une erreur de signe.",
      "Les données et coefficients sont estimés et l’incertitude peut être supérieure à l’écart calculé.",
      "La MO ne peut jamais évoluer sur une parcelle."
    ],
    "answer": 1,
    "why": "La densité, les restitutions et K2 influencent un faible écart. Comparer les hypothèses et des mesures compatibles permet de discuter le résultat sans surinterpréter ses décimales."
  },
  {
    "section": "suivi-exploitation",
    "q": "Les mesures à deux dates portent sur une planche centrale et sur un mélange planche-bordure. Quel rapprochement est prudent ?",
    "options": [
      "Attribuer l’écart au changement de culture uniquement.",
      "Comparer les teneurs comme si les deux mesures avaient le même périmètre.",
      "Documenter les prélèvements et qualifier la comparaison d’indicative tant que le périmètre diffère."
    ],
    "answer": 2,
    "why": "La position et la profondeur changent ce que représente l’analyse. Une comparaison d’évolution suppose des bases et un périmètre compatibles."
  }
];
