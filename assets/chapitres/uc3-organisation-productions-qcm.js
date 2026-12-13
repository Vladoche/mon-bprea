export const questions = [
  {
    "section": "planification",
    "q": "Quelle représentation décrit les surfaces occupées à une date donnée ?",
    "options": [
      "L’assolement.",
      "La rotation seule.",
      "L’itinéraire d’un matériel."
    ],
    "answer": 0,
    "why": "L’assolement décrit l’organisation dans l’espace pour la période choisie."
  },
  {
    "section": "planification",
    "q": "Quelle représentation suit les familles sur le même bloc au fil des campagnes ?",
    "options": [
      "Le planning de livraison.",
      "La rotation.",
      "Le tableau des charges."
    ],
    "answer": 1,
    "why": "Le suivi d’un bloc et de ses successions distingue la rotation d’une photographie spatiale."
  },
  {
    "section": "planification",
    "q": "Quel document situe les dates d’interventions ?",
    "options": [
      "Le registre du patrimoine.",
      "Le calendrier de production.",
      "La seule photo du plan de masse."
    ],
    "answer": 1,
    "why": "Les dates structurent le calendrier, avec les tâches opérationnelles."
  },
  {
    "section": "planification",
    "q": "Quel objet relie le calendrier et le plan spatial ?",
    "options": [
      "Le même identifiant stable de bloc et de série.",
      "Le titre de la ferme sans dates.",
      "Le nombre de couleurs du tableau."
    ],
    "answer": 0,
    "why": "L’identifiant assure la cohérence entre lieu, série, date et données de culture."
  },
  {
    "section": "planification",
    "q": "Un abri de 400 m² est occupé en entier jusqu’au 25 août. Quel repère prendre pour la suite ?",
    "options": [
      "Le début prévu de sa récolte précédente.",
      "Le début de la semaine suivant la plantation.",
      "Sa date effective de libération, transition comprise."
    ],
    "answer": 2,
    "why": "La nouvelle implantation exige un espace effectivement libéré et préparé."
  },
  {
    "section": "planification",
    "q": "Quelle donnée commerciale travailler avant de planifier les séries ?",
    "options": [
      "Le seul montant des amortissements.",
      "La date de fermeture de la pépinière après les récoltes.",
      "La quantité demandée, la qualité et la fenêtre de livraison."
    ],
    "answer": 2,
    "why": "Les exigences de vente permettent de remonter vers les dates de production."
  },
  {
    "section": "itineraire",
    "q": "Quel élément justifie un choix variétal ?",
    "options": [
      "La réputation seule, indépendamment du contexte.",
      "L’adéquation au créneau, au système et au débouché, documentée par observation.",
      "L’existence d’une variété de la même couleur."
    ],
    "answer": 1,
    "why": "La variété doit être choisie à partir de contraintes et d’objectifs décrits."
  },
  {
    "section": "itineraire",
    "q": "Comment adapter une référence variétale issue d’un climat plus chaud ?",
    "options": [
      "Reprendre les dates telles quelles.",
      "Convertir automatiquement toutes les récoltes en semaines plus tôt.",
      "Tester un volume limité et relever conditions, stade et résultat."
    ],
    "answer": 2,
    "why": "Les données d’essai sont situées et doivent être confrontées au contexte local."
  },
  {
    "section": "itineraire",
    "q": "À quoi correspond une tolérance variétale ?",
    "options": [
      "Un caractère utile dans certaines conditions, à vérifier avec la conduite réelle.",
      "Une garantie complète d’absence de maladie.",
      "Une dispense de suivi de la culture."
    ],
    "answer": 0,
    "why": "Une tolérance ne supprime pas l’influence de la pression et des conditions observées."
  },
  {
    "section": "itineraire",
    "q": "Quel contrôle faire avant de travailler le sol ?",
    "options": [
      "Suivre la date sans observation du bloc.",
      "Se limiter au chiffre d’affaires prévu.",
      "Vérifier le ressuyage et l’état réellement recherché."
    ],
    "answer": 2,
    "why": "L’état du sol change la faisabilité et les effets du passage."
  },
  {
    "section": "itineraire",
    "q": "Que faut-il indiquer au poste récolte et commercialisation de l’ITK ?",
    "options": [
      "Les dates, les volumes, les critères de tri et la destination.",
      "Uniquement l’espèce.",
      "Les prêts et la liste des espèces semées ailleurs."
    ],
    "answer": 0,
    "why": "Les paramètres de sortie complètent les opérations de conduite et permettent de défendre les choix."
  },
  {
    "section": "densite",
    "q": "À 0,50 m sur le rang et 0,60 m entre rangs, quelle densité théorique ?",
    "options": [
      "Environ 3,33 plants/m².",
      "0,30 plant/m².",
      "30 plants/m²."
    ],
    "answer": 0,
    "why": "Le produit des espacements vaut 0,30 m² par plant et son inverse vaut environ 3,33."
  },
  {
    "section": "densite",
    "q": "Quelle base utiliser si les planches couvrent 120 m² dans un tunnel de 180 m² ?",
    "options": [
      "120 m² pour calculer les plants cultivés.",
      "180 m² pour tous les calculs de densité.",
      "Zéro m² pour les zones accessibles à pied."
    ],
    "answer": 0,
    "why": "La densité d’implantation s’applique à la surface réellement cultivée."
  },
  {
    "section": "densite",
    "q": "120 m² à 4 plants/m² donnent combien de plants ?",
    "options": [
      "30 plants.",
      "480 plants.",
      "720 plants."
    ],
    "answer": 1,
    "why": "Multiplie les deux valeurs en respectant les unités."
  },
  {
    "section": "densite",
    "q": "Combien de plants reprennent avec 480 plantés et 95 % de reprise ?",
    "options": [
      "504 plants.",
      "456 plants.",
      "24 plants."
    ],
    "answer": 1,
    "why": "480 × 0,95 donne 456, et 24 est la perte."
  },
  {
    "section": "densite",
    "q": "Quelle production brute donnent 456 plants à 2,5 kg par plant repris ?",
    "options": [
      "1 140 kg.",
      "1 200 kg.",
      "182,4 kg."
    ],
    "answer": 0,
    "why": "La masse moyenne s’applique aux seuls plants ayant repris."
  },
  {
    "section": "densite",
    "q": "Combien reste-t-il à commercialiser si le brut vaut 1 140 kg avec 90 % de part vendable ?",
    "options": [
      "114 kg.",
      "1 266,7 kg.",
      "1 026 kg."
    ],
    "answer": 2,
    "why": "On multiplie le brut par 0,90, l’écart de tri vaut 114 kg."
  },
  {
    "section": "densite",
    "q": "Quel rendement commercialisable sur 120 m² pour 1 026 kg ?",
    "options": [
      "9,5 kg/m².",
      "5,7 kg/m².",
      "8,55 kg/m²."
    ],
    "answer": 2,
    "why": "1 026 ÷ 120 = 8,55. Les autres résultats correspondent à d’autres bases ou masses."
  },
  {
    "section": "densite",
    "q": "Combien de graines prévoir au minimum pour 600 plants valides avec 92 % de germination et 90 % de rendement après germination ?",
    "options": [
      "652 graines.",
      "725 graines.",
      "600 graines."
    ],
    "answer": 1,
    "why": "600 ÷ (0,92 × 0,90) ≈ 724,64, à arrondir à l’entier supérieur."
  },
  {
    "section": "protection",
    "q": "Quel premier indice comparer en présence de symptômes groupés près d’un bord ?",
    "options": [
      "La date d’achat du tracteur uniquement.",
      "La supposition que tous les bords ont le même ravageur.",
      "Répartition, état du réseau, passages récents et zone témoin."
    ],
    "answer": 2,
    "why": "La distribution spatiale aide à départager plusieurs mécanismes."
  },
  {
    "section": "protection",
    "q": "Que mobilise un faux-semis ?",
    "options": [
      "Une levée d’adventices avant implantation de la culture.",
      "Une suppression de toute végétation pour plusieurs années.",
      "Une récolte précoce des semences commerciales."
    ],
    "answer": 0,
    "why": "Le faux-semis vise certaines levées et dépend des conditions de préparation et de passage."
  },
  {
    "section": "protection",
    "q": "Quelle vérification est pertinente avant de poser un filet ?",
    "options": [
      "Taille du fonds de roulement uniquement.",
      "Nombre de années en entreprise individuelle.",
      "Stade et présence du ravageur, date de fermeture et besoins de pollinisation."
    ],
    "answer": 2,
    "why": "L’efficacité dépend de la fenêtre d’exposition et des conditions sous le filet."
  },
  {
    "section": "protection",
    "q": "Quels effets mettre en regard dans un changement de paillage ?",
    "options": [
      "Enherbement, eau, température, travail et gestion du matériau.",
      "L’âge de l’exploitant exclusivement.",
      "La suppression universelle des interventions."
    ],
    "answer": 0,
    "why": "Le paillage agit sur plusieurs paramètres et sa gestion crée des contraintes propres."
  },
  {
    "section": "protection",
    "q": "Comment tirer parti du référentiel botanique existant ?",
    "options": [
      "Vérifier l’identification probable et la confronter à l’observation.",
      "En déduire une prescription phytosanitaire automatique.",
      "Recréer un autre catalogue de plantes avec les mêmes fiches."
    ],
    "answer": 0,
    "why": "La reconnaissance est un appui au diagnostic et doit rester reliée au terrain."
  },
  {
    "section": "protection",
    "q": "Quelle information chercher dans E-Phy ?",
    "options": [
      "L’usage précis et son état d’autorisation ou de retrait.",
      "Un indice de besoin de main-d’œuvre.",
      "Les ventes de cultures à l’échelle de l’exploitation."
    ],
    "answer": 0,
    "why": "Le catalogue permet de vérifier un usage, à compléter avec l’étiquette."
  },
  {
    "section": "outil-itk",
    "q": "Quel format permet de modifier le calendrier exporté dans un tableur ?",
    "options": [
      "L’impression du navigateur seule.",
      "Le CSV.",
      "La capture d’écran du calendrier."
    ],
    "answer": 1,
    "why": "Le CSV ouvre des lignes et colonnes éditables."
  },
  {
    "section": "outil-itk",
    "q": "Que faut-il vérifier face à une date générée ?",
    "options": [
      "Seulement si la date est en semaine paire.",
      "L’observation locale, le matériel, le contexte et les échéances.",
      "Si la date sort dans le même ordre que le nom de la variété."
    ],
    "answer": 1,
    "why": "Le calendrier généré est indicatif, et la faisabilité dépend du contexte."
  },
  {
    "section": "outil-itk",
    "q": "Quel résultat est pertinent lorsqu’un chantier est décalé ?",
    "options": [
      "La date limite, l’impact sur la livraison et la nouvelle capacité disponible.",
      "La date initiale sans actualisation.",
      "L’abandon de toute date de repère."
    ],
    "answer": 0,
    "why": "Le décalage modifie les ressources et les engagements qui dépendent de l’opération."
  },
  {
    "section": "application-itk",
    "q": "Qu’ajouter au tableau pour rendre visible un conflit de ressources ?",
    "options": [
      "Le logo de l’atelier uniquement.",
      "Un total annuel sans détail des interventions.",
      "Le bloc, les besoins de temps, le matériel et le créneau."
    ],
    "answer": 2,
    "why": "Les contraintes apparaissent lorsqu’on suit le même matériel et les mêmes personnes dans le temps."
  },
  {
    "section": "application-itk",
    "q": "Comment vérifier une hausse de densité choisie pour un essai ?",
    "options": [
      "Se fier à la hausse du nombre de plants.",
      "Calculer seulement le nombre de livraisons à partir du nombre de rangs.",
      "Comparer la part commercialisable, le suivi sanitaire et le travail, à surface comparable."
    ],
    "answer": 2,
    "why": "Un peuplement accru modifie le fonctionnement et le tri autant que le potentiel de récolte."
  }
];
