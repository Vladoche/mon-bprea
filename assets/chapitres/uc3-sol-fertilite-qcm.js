export const questions = [
  {
    "section": "uc3-ph-acidite",
    "q": "Deux pH eau comparables valent 5,6 et 6,6. Que signifie une unité de différence ?",
    "options": [
      "L’activité des ions H⁺ est environ dix fois plus forte à 5,6.",
      "La première masse d’acidité de réserve est dix fois plus forte.",
      "Les deux prélèvements ont le même pouvoir tampon."
    ],
    "answer": 0,
    "why": "L’échelle du pH est logarithmique pour l’activité des ions H⁺. La relation ne donne pas la réserve d’acidité ou la capacité à résister à une correction."
  },
  {
    "section": "uc3-ph-acidite",
    "q": "Le pH eau est 6,4 et le pH KCl 5,5. Quelle information apporte l’écart ?",
    "options": [
      "Une quantité de chaulage directement proportionnelle à 0,9.",
      "Une différence entre deux milieux de mesure qui peut renseigner sur l’acidité mobilisée.",
      "Un dosage en cmol(+)/kg de toute l’acidité de réserve."
    ],
    "answer": 1,
    "why": "Les suspensions et les interactions sont différentes. L’écart n’est pas une quantité de charges ou une masse à neutraliser."
  },
  {
    "section": "ph-prelevement",
    "q": "Deux échantillons de la même ferme sont pris à 0–15 et 0–30 cm. Que faut-il contrôler avant d’attribuer l’écart de pH à une pratique ?",
    "options": [
      "La taille des pages des bulletins.",
      "Le taux de saturation seul.",
      "Le périmètre, la profondeur et les méthodes d’analyse."
    ],
    "answer": 2,
    "why": "Les résultats peuvent porter sur des mélanges d’horizons différents et des méthodes différentes. Le prélèvement doit correspondre à l’objet comparé."
  },
  {
    "section": "uc3-cec",
    "q": "Une valeur de CEC annoncée à 12,5 meq/100 g correspond à quel résultat en cmol(+)/kg ?",
    "options": [
      "12,5.",
      "1,25.",
      "125."
    ],
    "answer": 0,
    "why": "En changeant de base de 100 g à un kg, les milléquivalents sont multipliés par dix. Ce nombre de milléquivalents se convertit en centimoles de charges à la même valeur numérique qu’au départ."
  },
  {
    "section": "uc3-cec",
    "q": "Pourquoi 1 cmol d’ions Ca²⁺ correspond-il à 2 cmol de charges positives ?",
    "options": [
      "Le sol est mesuré par kilogramme.",
      "Chaque ion Ca²⁺ porte deux charges positives.",
      "Une mole de chaque cation porte toujours deux charges."
    ],
    "answer": 1,
    "why": "La valence convertit la quantité d’ions en quantité de charges. Pour un ion monovalent, une quantité de 1 cmol correspond à 1 cmol de charges."
  },
  {
    "section": "uc3-cec",
    "q": "Quelle condition faut-il avant de comparer directement deux CEC ?",
    "options": [
      "Elles ont été écrites avec le sigle CEC, quel que soit le protocole.",
      "La masse totale du prélèvement est identique.",
      "Les méthodes, les conditions de mesure, les unités et les bases sont compatibles."
    ],
    "answer": 2,
    "why": "La CEC peut dépendre de la nature des sites et du pH du protocole. Une équivalence d’unités ne garantit pas la compatibilité des méthodes."
  },
  {
    "section": "cations-et-solution",
    "q": "Un bulletin donne une charge de Ca échangeable et une teneur en CaO. Comment les lire ?",
    "options": [
      "Les garder avec leurs unités, formes et méthodes, sans les additionner brutes.",
      "Les ajouter pour obtenir le calcium total disponible.",
      "Multiplier la plus forte valeur par la CEC."
    ],
    "answer": 0,
    "why": "La charge et la concentration massique décrivent deux grandeurs. Une éventuelle conversion exige la forme chimique et un protocole compatible."
  },
  {
    "section": "uc3-taux-saturation",
    "q": "Avec 7,4 de Ca, 1,3 de Mg, 0,55 de K et 0,25 de Na, pour une CEC de 12,5 sur la même base de charge, quel taux obtient-on ?",
    "options": [
      "95 %.",
      "76 %.",
      "60 %."
    ],
    "answer": 1,
    "why": "La somme vaut 9,5 cmol(+)/kg. Le quotient 9,5 ÷ 12,5, multiplié par 100, donne 76 %. Les valeurs sont déjà dans une unité numériquement commune."
  },
  {
    "section": "uc3-taux-saturation",
    "q": "Deux sols ont la même saturation de 75 %, pour des CEC de 8 et 16 cmol(+)/kg. Comment comparer leurs bases échangeables ?",
    "options": [
      "Les sommes sont égales puisque le pourcentage est égal.",
      "Le premier contient le double de charges basiques par kg.",
      "Les sommes sont 6 et 12 cmol(+)/kg respectivement."
    ],
    "answer": 2,
    "why": "On multiplie chaque CEC par 0,75. La saturation représente une occupation relative. La quantité absolue dépend du dénominateur."
  },
  {
    "section": "uc3-taux-saturation",
    "q": "Na figure parmi les bases exigées par le référentiel, mais son résultat manque. Que faire ?",
    "options": [
      "Indiquer que le numérateur est incomplet, sauf taux fourni selon un protocole compatible.",
      "Inscrire automatiquement zéro pour Na.",
      "Ajouter la concentration de CaO au numérateur."
    ],
    "answer": 0,
    "why": "Une absence n’est pas une mesure nulle. Il faut une valeur ou un taux calculé dans le référentiel. La ligne CaO est sur une autre grandeur."
  },
  {
    "section": "cations-ecarts",
    "q": "Le quotient brut donne 124 % avec une CEC d’une autre méthode. Quelle suite convient ?",
    "options": [
      "Tronquer à 100 % et conserver le résultat.",
      "Contrôler la compatibilité des charges et du dénominateur et signaler l’écart.",
      "Déduire que le sol contient 24 % de calcium en excès."
    ],
    "answer": 1,
    "why": "Le résultat signale d’abord une incohérence ou une question de méthode. Il ne chiffre pas un excès agronomique à partir des données mélangées."
  },
  {
    "section": "uc3-fertilite-minerale",
    "q": "Un bulletin donne P₂O₅ Olsen 80 mg/kg. Quel repère permet de lire la plage ?",
    "options": [
      "Une référence Dyer à 80 ppm de même grandeur nominale.",
      "Les mg/kg de phosphore total seulement.",
      "Un repère Olsen pour la même expression et des conditions compatibles."
    ],
    "answer": 2,
    "why": "Les méthodes extraient des fractions différentes. La valeur se compare à un repère du même indicateur et de la même méthode."
  },
  {
    "section": "uc3-fertilite-minerale",
    "q": "Le K₂O vaut 195 ppm massiques, et le repère de même méthode est 155–210 mg/kg. Où se situe la valeur ?",
    "options": [
      "Dans la plage, car 195 ppm massiques valent 195 mg/kg sur la même base.",
      "Sous la plage parce que ppm et mg/kg diffèrent d’un facteur dix.",
      "Au-dessus de la plage parce que K₂O est un équivalent massique."
    ],
    "answer": 0,
    "why": "Les unités sont numériquement équivalentes quand la base est massique et la substance identique. Le repère reste propre à la méthode."
  },
  {
    "section": "unites-minerales",
    "q": "Avec 80 mg/kg et 2,5 millions de kg de terre fine par hectare, quelle masse équivalente associer à l’indicateur ?",
    "options": [
      "20 kg/ha.",
      "200 kg/ha dans la couche et l’expression du bulletin.",
      "2 000 kg/ha intégralement disponibles."
    ],
    "answer": 1,
    "why": "Le produit donne 200 millions de mg, soit 200 kg. Ce résultat garde la méthode et le périmètre. Il ne décrit pas une disponibilité intégrale ou une dose."
  },
  {
    "section": "carences-et-contexte",
    "q": "Un élément est dans la plage mais des symptômes suivent une zone engorgée où les racines sont altérées. Quelle priorité ?",
    "options": [
      "Promettre une correction par apport minéral.",
      "Exclure toute limitation de la nutrition.",
      "Examiner une limitation d’absorption et vérifier la concordance avec le profil et les symptômes."
    ],
    "answer": 2,
    "why": "Une teneur convenable dans un extrait peut coexister avec un accès racinaire réduit. Le contrôle distingue l’offre mesurée de la capacité de prélèvement."
  },
  {
    "section": "carences-et-contexte",
    "q": "Une ligne fournit une cible mais aucune concentration mesurée. Quelle synthèse écrire ?",
    "options": [
      "Donnée manquante, donc la position par rapport au repère n’est pas établie.",
      "Teneur nulle et carence certaine.",
      "Teneur exactement au seuil demandé."
    ],
    "answer": 0,
    "why": "Une cible et une mesure jouent des rôles différents. La mesure doit être obtenue avec sa méthode pour classer l’indicateur."
  },
  {
    "section": "uc3-analyse-sol",
    "q": "« Des racines tournent à 18 cm » et « la couche dense empêche une partie de l’enracinement ». Quel statut leur donner ?",
    "options": [
      "Ce sont deux résultats calculés à partir de la CEC.",
      "Une observation, puis une hypothèse causale à vérifier.",
      "Une prescription puis une mesure de laboratoire."
    ],
    "answer": 1,
    "why": "La forme et la profondeur des racines sont observées. Relier cette forme à un mécanisme demande de rapprocher structure, humidité et comparaison avec une zone témoin."
  },
  {
    "section": "flore-indices",
    "q": "Le plantain majeur est observé surtout dans les allées. Quel contrôle faire ?",
    "options": [
      "Déduire de sa présence la teneur de potassium.",
      "Fabriquer un taux de saturation propre à l’espèce.",
      "Comparer les profils, les passages et l’humidité avant d’attribuer le contraste au tassement."
    ],
    "answer": 2,
    "why": "L’espèce et sa répartition orientent une hypothèse. Les pratiques et conditions expliquent aussi sa présence. Le tassement se confronte à une observation de structure."
  },
  {
    "section": "flore-indices",
    "q": "Qu’est-ce qui aide à exploiter des observations de rumex ?",
    "options": [
      "Vérifier l’espèce, sa répartition et des mesures indépendantes de drainage et de pH.",
      "Retenir un même diagnostic chimique pour toutes les espèces du genre.",
      "Remplacer l’analyse par le comptage des plantes."
    ],
    "answer": 0,
    "why": "Les pistes du support varient selon les espèces et leur milieu. La présence d’un rumex oriente une observation qui demande encore d’être vérifiée."
  },
  {
    "section": "cas-deux-ph",
    "q": "Le pH eau est 5,8, le pH KCl 4,9 et le repère pH eau 6,2–7,0. Quelle valeur comparer au repère ?",
    "options": [
      "4,9, car le KCl mesure l’azote échangeable.",
      "5,8, d’après la méthode annoncée pour le repère.",
      "0,9, différence entre les deux milieux."
    ],
    "answer": 1,
    "why": "Le repère concerne la suspension eau. L’écart de 0,9 relève d’une autre lecture. Le pH KCl n’est ni la valeur de référence eau ni un dosage de nutriment."
  },
  {
    "section": "cas-saturation-bulletin",
    "q": "L’indicateur MgO est bas et les feuilles âgées sont chlorotiques dans une seule bande. Quelle décision d’analyse convient ?",
    "options": [
      "Déduire la cause exacte de la CEC seule.",
      "Considérer tout le champ comme carencé et intervenir immédiatement.",
      "Confronter symptôme, racines et zones saines, noter la représentativité du prélèvement."
    ],
    "answer": 2,
    "why": "La convergence justifie l’hypothèse magnésium. Le caractère local et les contraintes physiques possibles appellent une comparaison ciblée avant une conclusion."
  },
  {
    "section": "cas-complet-carottes",
    "q": "Dans le cas, LF = 32, LG = 24, A = 17, MO = 2,2 et pH eau 6,4. Quel indice et quelle classe du cours ?",
    "options": [
      "Environ 1,69, moyennement battant.",
      "Environ 2,12, très battant.",
      "Environ 1,09, non battant."
    ],
    "answer": 0,
    "why": "Le numérateur vaut 48 + 18 = 66 et le dénominateur 17 + 22 = 39. Le quotient vaut 1,69 sans correction au pH 6,4. La classe intermédiaire couvre 1,4 à 1,8 inclus."
  },
  {
    "section": "cas-complet-carottes",
    "q": "Sur 0,6 ha, la perte vaut 825 kg et les deux entrées humifiées valent 450 et 162 kg. Quel bilan ?",
    "options": [
      "+213 kg/parcelle.",
      "−213 kg/parcelle, soit −355 kg/ha.",
      "−825 kg/parcelle."
    ],
    "answer": 1,
    "why": "Les entrées valent 612 kg. Le bilan 612 − 825 = −213 kg est ramené à l’hectare par division par 0,6. Le résultat ne décrit pas à lui seul un problème de levée immédiat."
  },
  {
    "section": "cas-complet-carottes",
    "q": "Dans le cas, la croûte coïncide avec la mauvaise levée et K₂O est sous le repère. Quelle priorité pour le prochain semis ?",
    "options": [
      "Attribuer la levée manquante au K dès la lecture du tableau.",
      "Utiliser la saturation comme facteur de rendement.",
      "Vérifier l’état du lit de semence, les zones nues et leurs comparaisons, en instruisant la piste K séparément."
    ],
    "answer": 2,
    "why": "La croûte coïncide avec le problème immédiat et correspond à un mécanisme plausible. L’indicateur K faible demande aussi des données, mais ne valide pas une cause unique."
  },
  {
    "section": "cas-methodes-conflictuelles",
    "q": "Une campagne fournit P₂O₅ Dyer 110 ppm, une autre Olsen 80 mg/kg et une plage Olsen de 85 à 115. Quel constat peut-on établir ?",
    "options": [
      "La valeur Olsen est 5 mg/kg sous son propre repère. Le changement de méthode empêche de chiffrer une tendance directe.",
      "Le phosphore a baissé de 30 mg/kg.",
      "Les deux résultats peuvent être moyennés pour retrouver directement le niveau de la dernière campagne."
    ],
    "answer": 0,
    "why": "La comparaison à la plage est valable pour Olsen dans le cas. La différence de méthodes interdit d’interpréter la soustraction comme une variation analytique comparable."
  }
];
