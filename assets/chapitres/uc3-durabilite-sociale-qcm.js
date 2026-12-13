export const questions = [
  {
    "section": "travail",
    "q": "Une personne à plein temps et une personne à mi-temps annuel représentent combien d’équivalents ?",
    "options": [
      "1,5 UMO selon cette convention.",
      "2 UMO dans tous les cas.",
      "0,5 UMO."
    ],
    "answer": 0,
    "why": "Il faut additionner les fractions annuelles de travail."
  },
  {
    "section": "travail",
    "q": "26 semaines à 50 h et 26 à 20 h donnent combien d’heures annuelles ?",
    "options": [
      "2 600 h.",
      "1 820 h.",
      "910 h."
    ],
    "answer": 1,
    "why": "Le total est 26 × (50 + 20) = 1 820 heures."
  },
  {
    "section": "travail",
    "q": "Quelle est la moyenne hebdomadaire de 1 820 h sur 52 semaines ?",
    "options": [
      "70 h.",
      "35 h.",
      "50 h."
    ],
    "answer": 1,
    "why": "La moyenne est le total annuel divisé par 52."
  },
  {
    "section": "travail",
    "q": "Quelles données éclairent la pénibilité malgré une moyenne faible ?",
    "options": [
      "Pointes, postures, répétitions et possibilités de repos.",
      "Le seul montant des amortissements.",
      "La SAU disponible hors cultures."
    ],
    "answer": 0,
    "why": "Le cumul annuel peut masquer des pointes soutenues et des gestes pénibles."
  },
  {
    "section": "travail",
    "q": "Quel fait rend une solution de remplacement crédible ?",
    "options": [
      "Un nom figure sur une liste sans horaire.",
      "L’exploitation a remis ses comptes à temps.",
      "Le relais a été formé et a assuré une situation comparable."
    ],
    "answer": 2,
    "why": "Le remplacement dépend de la capacité réelle de relayer l’activité au bon moment."
  },
  {
    "section": "territoire",
    "q": "Comment calculer l’occupation du territoire dans le support ?",
    "options": [
      "UMO divisées par surface immobilisée.",
      "SAU divisée par le montant du foncier.",
      "SAU divisée par UMO ou actif équivalent."
    ],
    "answer": 2,
    "why": "Le calcul mesure des hectares par équivalent de travail."
  },
  {
    "section": "territoire",
    "q": "Quel résultat donne le cas de 3 ha et 2 UMO ?",
    "options": [
      "0,67 ha/UMO.",
      "1,5 ha/UMO.",
      "6 ha/UMO."
    ],
    "answer": 1,
    "why": "La surface est le numérateur et 3 ÷ 2 = 1,5."
  },
  {
    "section": "territoire",
    "q": "Quelle note reçoit exactement 1,5 ha/UMO dans l’outil ?",
    "options": [
      "4 points.",
      "5 points.",
      "3 points."
    ],
    "answer": 2,
    "why": "À la borne partagée, le palier moins favorable s’applique selon la convention du module."
  },
  {
    "section": "territoire",
    "q": "Pourquoi deux systèmes peuvent avoir des ratios SAU par UMO très différents ?",
    "options": [
      "Les productions, types de surface et besoins de travail diffèrent.",
      "Les hectares n’ont pas la même unité selon les fermes.",
      "Aucun atelier sous abri ne compte de travail."
    ],
    "answer": 0,
    "why": "Le ratio est lié au modèle de production et doit être interprété en fonction du système."
  },
  {
    "section": "transmission",
    "q": "Quel montant rapporte-t-on aux actifs équivalents ?",
    "options": [
      "Le prix du foncier et la dette ajoutés.",
      "Le montant des annuités par hectare.",
      "Le capital d’exploitation hors foncier selon une base documentée."
    ],
    "answer": 2,
    "why": "La fiche vise le capital productif sur un périmètre qui exclut le foncier."
  },
  {
    "section": "transmission",
    "q": "Que vaut le ratio pour 180 000 € de capital hors foncier et 2 actifs ?",
    "options": [
      "90 000 €/actif.",
      "180 000 €/actif.",
      "360 000 €/actif."
    ],
    "answer": 0,
    "why": "Le capital est divisé par le nombre d’actifs équivalents."
  },
  {
    "section": "transmission",
    "q": "Quel score normalisé représentent 4 points sur 5 ?",
    "options": [
      "80/100.",
      "4/100.",
      "20/100."
    ],
    "answer": 0,
    "why": "On multiplie le quotient 4 ÷ 5 par 100."
  },
  {
    "section": "transmission",
    "q": "Une machine réduit les manutentions et fait monter le ratio à 104 000 €/actif. Quel jugement est défendable ?",
    "options": [
      "La grille du capital et les conditions de travail peuvent évoluer en sens différents.",
      "La baisse de points prouve que l’achat augmente la pénibilité.",
      "La réduction de manutention prouve que le prix de reprise baisse."
    ],
    "answer": 0,
    "why": "Les deux effets concernent des critères distincts et doivent être mesurés séparément."
  },
  {
    "section": "vivabilite",
    "q": "Quel critère relève de la vivabilité autour de la ferme ?",
    "options": [
      "Densité d’implantation sous tunnel.",
      "Possibilité de travailler en entraide.",
      "Capital productif hors foncier."
    ],
    "answer": 1,
    "why": "Le volet périphérique inclut l’entraide, les services et l’accès aux axes."
  },
  {
    "section": "vivabilite",
    "q": "Quel est le maximum imprimé des deux groupes complets ?",
    "options": [
      "Cinq points sur la ferme et cinq autour.",
      "Huit points sur la ferme et quatre autour.",
      "Quatre sur la ferme et huit autour."
    ],
    "answer": 1,
    "why": "La synthèse sociale identifie deux groupes aux maxima de huit et quatre."
  },
  {
    "section": "vivabilite",
    "q": "Quel score local donne la moyenne de 6/8 et 1/4 ?",
    "options": [
      "50/100 avec les groupes normalisés à poids égal.",
      "58,33/100 avec ce même calcul.",
      "7/100."
    ],
    "answer": 0,
    "why": "Les deux pourcentages sont 75 et 25, dont la moyenne est 50."
  },
  {
    "section": "vivabilite",
    "q": "Une ligne applicable reste non renseignée. Que fait le module ?",
    "options": [
      "Il accorde un point pour neutraliser le manque.",
      "Il considère silencieusement la réponse négative.",
      "Il suspend le score concerné et affiche l’état de la donnée."
    ],
    "answer": 2,
    "why": "L’absence de renseignement et la non-applicabilité sont traitées séparément."
  },
  {
    "section": "vivabilite",
    "q": "Au seuil exact de 40 h en moyenne annualisée, que donne la ligne « moins de 40 h » ?",
    "options": [
      "La condition est remplie de plein droit.",
      "Il faut supprimer la période de pointe.",
      "La condition stricte n’est pas remplie."
    ],
    "answer": 2,
    "why": "Une limite strictement inférieure exclut la valeur égale."
  },
  {
    "section": "decision-sociale",
    "q": "Quel effet direct donne un transfert de 4 h par semaine de chaque période de pointe vers une période creuse de même durée ?",
    "options": [
      "Le total annuel diminue de 104 h.",
      "Le pic diminue et le total annuel reste identique.",
      "La SAU augmente automatiquement."
    ],
    "answer": 1,
    "why": "Les 26 × 4 heures enlevées au pic sont reportées sur les 26 semaines creuses."
  },
  {
    "section": "decision-sociale",
    "q": "Quelle information rendre visible pour répartir le travail entre ateliers ?",
    "options": [
      "Le seul nombre de personnes présentes lors d’une visite.",
      "Le volume de capitaux propres sans dates.",
      "Les heures réelles et les tâches partagées avec leur règle d’affectation."
    ],
    "answer": 2,
    "why": "La base de comparaison sociale se construit en suivant les heures, la période et le périmètre."
  }
];
