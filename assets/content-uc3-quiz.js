const questions = items => items.map(([q, options, answer, why]) => ({ q, options, answer, why }));

export const agronomyQuizzes = {
  'uc3-pedogenese': questions([
    ['Quelle observation permet de décrire un horizon avant de proposer son origine ?', ['La couleur des feuilles après récolte', 'La profondeur, la limite et la présence de racines', 'Le pH d’une autre parcelle'], 1, 'Une description d’horizon s’appuie sur des traits du profil visibles à sa profondeur.'],
    ['Sous une planche de poireaux, on trouve plusieurs lits de sable et graviers déposés par un ruisseau. Quel matériau parental envisager ?', ['Des alluvions', 'Un paillis décomposé', 'Une roche continue altérée uniquement sur place'], 0, 'Un matériau parental peut être transporté. Le ruisseau apporte des sédiments et peut les déposer en lits successifs.'],
    ['La surface minérale est sombre, enracinée et remaniée jusqu’à 22 cm. Quel horizon correspond le mieux à la description ?', ['R', 'C', 'Ap'], 2, 'Ap repère un horizon minéral de surface enrichi en matière organique et travaillé.'],
  ]),
  'uc3-constituants-phases': questions([
    ['Quels constituants se partagent le volume des pores ?', ['Les argiles et les sables', 'La matière organique et les cailloux', 'L’eau et l’air'], 2, 'L’eau et l’air occupent les interstices entre les constituants solides.'],
    ['Un bloc contient 48 % de pores et 31 % d’eau, tous deux rapportés à son volume total. Quelle part représente l’air ?', ['17 %', '31 %', '52 %'], 0, 'Dans le modèle des trois phases, l’air occupe le volume des pores qui reste après retrait de l’eau, soit 48 − 31.'],
    ['Quelle grandeur est donnée par « 3 % de MO par rapport à la masse sèche de terre » ?', ['Une porosité volumique', 'Une fraction massique organique', 'La part du volume occupée par l’eau'], 1, 'La base de cette mesure est une masse sèche.'],
  ]),
  'uc3-granulometrie-texture': questions([
    ['A vaut 18 %, LF 26 %, LG 21 % et SF 23 %. Quelle valeur manque pour obtenir exactement 100 % ?', ['SG = 9 %', 'SG = 12 %', 'SG = 35 %'], 1, 'La somme des quatre fractions connues est de 88 %. Les sables grossiers complètent à 100 %.'],
    ['Sur quels axes place-t-on le point du diagramme Jamagne et Bétrémieux du cours ?', ['Limons en abscisse et argile en ordonnée', 'Sables en abscisse et limons en ordonnée', 'Calcaire en abscisse et argile en ordonnée'], 0, 'Dans le triangle fourni au cours, les limons sont lus en bas et l’argile à gauche. Le sable complète la composition.'],
    ['Le laboratoire indique A = 10 %, L = 65 % et S = 25 %. Quelle classe donne le triangle du cours ?', ['Terre sableuse', 'Terre argileuse', 'Terre limono-argileuse'], 2, 'Le point associe peu d’argile et une forte proportion de limons dans la zone limono-argileuse de ce diagramme.'],
  ]),
  'uc3-texture-terrain': questions([
    ['Quel toucher sec le support associe-t-il aux limons fins ?', ['Soyeux ou talqueux', 'Rugueux et granuleux', 'Savonneux'], 0, 'Le toucher soyeux oriente vers les limons fins. Le toucher savonneux oriente vers les limons grossiers.'],
    ['Le boudin humide se fissure avant d’atteindre le demi-anneau. Quelle estimation suit la grille du cours ?', ['Argile au-dessus de 30 %', 'Limons supérieurs à l’argile et argile sous 30 %', 'Sables égaux à 30 %'], 1, 'Le moment de rupture de l’anneau donne un repère approximatif sur les proportions relatives.'],
    ['Sur quel résultat fonder la classe texturale précise si le test tactile reste ambigu ?', ['La finesse apparente du lit de semence', 'Le nombre de pores vus dans une motte', 'Une granulométrie sur prélèvement représentatif'], 2, 'Le laboratoire mesure les fractions granulométriques à placer dans le référentiel choisi.'],
  ]),
  'uc3-structure-porosite': questions([
    ['Sur la planche et le passage on mesure la même texture. Sous le passage, les racines se replient au-dessus d’une couche dense. Quel diagnostic prioritaire travailler ?', ['Une différence de classe de texture', 'Un tassement localisé à la profondeur de la couche', 'Une réserve utile identique pour les deux zones'], 1, 'La comparaison à texture semblable et le changement de direction des racines orientent vers une contrainte de structure localisée.'],
    ['De quelle propriété parle-t-on quand une planche supporte un passage sans ornière ni déformation excessive ?', ['La granulométrie', 'La battance', 'La portance'], 2, 'La portance décrit la réponse du sol à une charge dans son état du moment.'],
    ['Quelle donnée aide à estimer l’eau réellement accessible aux cultures ?', ['La profondeur effectivement explorée par les racines', 'Le nombre total de couches dessinées dans un profil type', 'La seule CEC'], 0, 'La réserve accessible dépend du volume de sol exploré, de ses propriétés et du peuplement.'],
  ]),
  'uc3-battance-erosion': questions([
    ['A = 20 %, MO = 2 %, LF = 24 %, LG = 16 % et pH = 7. Quel indice de battance obtient-on ?', ['1,20', '1,00', '2,00'], 0, 'On calcule (36 + 12) ÷ (20 + 20) = 1,20. À pH = 7 la correction vaut zéro.'],
    ['Le quotient de départ vaut 1,90 et le pH 8,5. Quel IB et quel classement donne le cours ?', ['1,90, très battant', '1,60, moyennement battant', '2,20, très battant'], 1, 'La correction est −0,2 × 1,5, soit −0,30. Le résultat de 1,60 est compris entre 1,4 et 1,8.'],
    ['Quel constat de terrain permet de vérifier un effet de battance sur un semis ?', ['Une couche dure à 30 cm observée avant la pluie', 'Une hausse de la teneur en sable mesurée au laboratoire', 'Une croûte en surface et des plantules bloquées sous cette croûte après une averse'], 2, 'La croûte de surface explique une difficulté de levée par un obstacle physique directement observé.'],
  ]),
  'uc3-formes-humus': questions([
    ['Quel profil est le plus compatible avec un mull ?', ['Une accumulation épaisse avec limite abrupte sur minéral', 'Une litière vite incorporée et un horizon organo-minéral individualisé', 'Une accumulation tourbeuse en milieu saturé'], 1, 'Le mull est associé à une incorporation rapide des débris dans la terre minérale.'],
    ['Qu’est-ce qui aide à expliquer la persistance d’une partie de la matière organique ?', ['Ses interactions avec les surfaces minérales et les agrégats', 'Le seul nom attribué à sa forme de surface', 'Sa couleur à l’état sec'], 0, 'Les associations avec les minéraux et la protection physique dans les agrégats influencent le devenir du carbone organique.'],
    ['Une bâche vient d’être retirée d’une planche paillée. Quelle démarche aide à interpréter la couche de feuilles ?', ['La classer immédiatement comme mor', 'La considérer intégralement comme humus stable', 'Examiner le mélange à la terre et la durée du paillage'], 2, 'La couche peut résulter de la conduite récente de la planche. La description du contact avec la terre et l’historique éclairent son interprétation.'],
  ]),
  'uc3-complexe-argilo-humique': questions([
    ['Quel rôle une surface organo-minérale chargée peut-elle jouer ?', ['Fixer exactement la profondeur des racines', 'Indiquer à elle seule la stabilité structurale', 'Retenir et échanger des cations avec la solution'], 2, 'Les sites d’échange peuvent retenir certains ions, lesquels sont en équilibre avec la solution du sol.'],
    ['Deux bandes ont une CEC identique. Un test d’humectation montre des agrégats plus stables sur la bande couverte. Que décrire ?', ['Une différence de stabilité physique à examiner avec les pratiques', 'Une erreur de CEC certaine', 'Une différence de teneur en K déjà démontrée'], 0, 'La stabilité mesurée complète la CEC. Les racines, le couvert et l’historique de travail apportent d’autres indices.'],
    ['Quelles données documentent le mieux les fonctions d’agrégation et d’échange dans une même parcelle ?', ['C/N seul et pH seul', 'Description des agrégats et couple CEC–cations échangeables', 'Densité des semis et phosphore total'], 1, 'L’observation des agrégats décrit une propriété physique, tandis que CEC et bases documentent capacité et occupation des sites.'],
  ]),
  'uc3-stock-matiere-organique': questions([
    ['Quel volume correspond à 0,08 ha et à une couche de 20 cm ?', ['1 600 m³', '16 m³', '160 m³'], 2, '0,08 ha vaut 800 m² et 20 cm valent 0,20 m. Le produit est 160 m³.'],
    ['On dispose de 280 t de sol sec total avec 95 % de terre fine en masse. La terre fine contient 2,5 % de MO. Quel stock ?',['7 000 kg', '6 650 kg', '665 kg'], 1, 'La terre fine représente 266 t. Le stock est 266 × 1 000 × 0,025 = 6 650 kg.'],
    ['Sur 2 000 m², le stock calculé vaut 8 000 kg. Quelle est la valeur à l’hectare pour la même couche ?', ['40 000 kg/ha', '1 600 kg/ha', '16 000 kg/ha'], 0, 'Les 2 000 m² correspondent à 0,20 ha. On divise la masse par 0,20.'],
  ]),
  'uc3-bilan-humique': questions([
    ['Le stock de référence est de 12 000 kg, K2 vaut 1,5 %/an, et les restitutions valent déjà 180 kg d’humus sur la parcelle. Quel bilan ?', ['0 kg/an', '−180 kg/an', '+180 kg/an'], 0, 'La perte est de 12 000 × 0,015 = 180 kg. Elle est compensée dans le modèle par 180 kg déjà exprimés en humus.'],
    ['Un apport de 600 kg brut contient 40 % de MS dont 75 % de MO. Avec K1 = 0,25, combien d’humus se forme dans le modèle ?', ['150 kg', '60 kg', '45 kg'], 2, 'La MO sèche représente 600 × 0,40 × 0,75 = 180 kg. L’humus formé vaut 180 × 0,25.'],
    ['En calculant un bilan humique, sur quelle donnée appliquer K2 ?', ['Le volume total en m³', 'Le stock organique de référence défini dans le cas', 'La restitution annuelle déjà en kg humus/ha'], 1, 'K2 est la fraction annuelle de pertes du stock assimilé au stock humique dans le modèle.'],
  ]),
  'uc3-ph-acidite': questions([
    ['Quel pH du bulletin vient d’une suspension dans l’eau ?', ['pH KCl', 'pH eau', 'La différence des deux pH'], 1, 'Le pH eau est mesuré dans la suspension préparée à l’eau selon le protocole.'],
    ['pH eau 5,8, pH KCl 4,9. Quel commentaire est défendable ?', ['Le changement de suspension renseigne sur une acidité mobilisée par l’électrolyte', 'L’écart de 0,9 donne un dosage de 0,9 t/ha', 'Les matières organiques représentent exactement 0,9 %'], 0, 'Le KCl mobilise une partie de l’acidité associée aux sites d’échange. Les deux valeurs demeurent des pH de suspension.'],
    ['Deux parcelles ont le même pH eau. Quelle propriété aide à anticiper leur réponse différente à une modification de pH ?', ['La largeur de leur accès', 'Le nombre de planches', 'Leur pouvoir tampon'], 2, 'Le pouvoir tampon dépend notamment du complexe d’échange, de la matière organique et des carbonates.'],
  ]),
  'uc3-cec': questions([
    ['Que décrit une CEC de 11 meq/100 g ?', ['11 mg de Ca par kg de sol', 'Une capacité de 11 cmol de charge par kg', 'Une saturation de 11 %'], 1, '11 meq/100 g = 11 cmol(+)/kg. La CEC décrit une capacité mesurée.'],
    ['Un bulletin donne une CEC en cmol(+)/kg et du K₂O en mg/kg. Que rechercher avant de calculer la saturation ?', ['Le potassium échangeable sur une base de charge compatible', 'Une densité constante de la terre', 'Un second pH eau'], 0, 'La somme des bases doit être calculée dans l’unité de charge et selon une méthode compatible.'],
    ['Dans quel cas faut-il vérifier particulièrement la méthode avant de comparer deux nombres de CEC ?', ['Deux échantillons donnent des CEC identiques avec le même protocole', 'Le même bulletin imprime le résultat en meq/100 g et cmol(+)/kg', 'Une CEC est mesurée à pH fixé et l’autre est effective au pH du sol'], 2, 'Le pH du protocole peut modifier l’expression des charges échangeables.'],
  ]),
  'uc3-taux-saturation': questions([
    ['La CEC vaut 10. Les charges de Ca, Mg, K, Na valent 6, 1, 0,4 et 0,1. Quel taux de saturation ?', ['75 %', '74 %', '7,5 %'], 0, 'La somme des bases compatibles atteint 7,5. Le taux vaut 7,5 ÷ 10 × 100 = 75 %.'],
    ['Le bulletin indique les cations échangeables mais la CEC est absente. Que peut-on chiffrer ?', ['Le taux de saturation en remplaçant la CEC par le pH eau', 'Le taux de saturation en prenant la somme des bases comme CEC', 'La somme des bases compatibles. La CEC reste nécessaire pour le taux.'], 2, 'La somme fournit le numérateur. Il faut une capacité mesurée et compatible pour établir la proportion.'],
    ['Deux sols ont 70 % de saturation. L’un a une CEC de 8 et l’autre de 16. Que peut-on conclure ?', ['Les deux portent la même somme de bases', 'Le second porte deux fois plus de bases sur une base compatible', 'Le premier est plus riche en K dans tous les cas'], 1, 'Une même fraction de deux capacités dans un rapport de deux donne une somme de bases dans ce même rapport.'],
  ]),
  'uc3-fertilite-minerale': questions([
    ['Une ligne P₂O₅ donne 105 mg/kg Olsen, une autre campagne 180 mg/kg Dyer. Quelle conclusion est fondée ?', ['La teneur a baissé de 75 mg/kg', 'Les deux valeurs nécessitent des repères propres à leur extraction', 'Le stock total de P vaut leur moyenne'], 1, 'Les extractants interrogent des fractions différentes. La comparaison directe ne démontre pas une évolution.'],
    ['Le K₂O échangeable vaut 175 ppm. Sur la même base massique, quelle écriture est équivalente ?', ['175 mg/kg', '175 kg/ha', '175 cmol(+)/kg'], 0, 'Une partie par million en masse correspond à un milligramme par kilogramme.'],
    ['Le bulletin situe MgO dans la plage du cas, mais des racines courtes et un sol engorgé accompagnent une chlorose. Que faire ?', ['Écarter tout problème d’absorption', 'Conclure à un manque de phosphore', 'Examiner les contraintes racinaires et vérifier l’hypothèse de carence induite'], 2, 'Un sol mal aéré peut limiter l’absorption même si la teneur est compatible avec le repère du cas.'],
  ]),
  'uc3-analyse-sol': questions([
    ['Quel élément est une observation de terrain ?', ['Une croûte visible après l’averse', 'Un IB de 1,62 obtenu par formule', 'Une proposition de couverture du sol'], 0, 'La croûte est directement observée. Le calcul et la proposition ont chacun un autre statut dans le diagnostic.'],
    ['Des plantains majeurs sont plus abondants dans les passages où l’eau stagne. Quel contrôle aide le plus ?', ['Calculer une dose de K à partir du recouvrement', 'Comparer structure, racines et humidité du passage à celles de la planche', 'Extrapoler l’abondance à toute la ferme'], 1, 'La localisation et des profils comparables aident à tester les hypothèses de tassement et d’engorgement.'],
    ['La levée de carottes est freinée sous une croûte, et le P₂O₅ Olsen est dans la plage du cas. Quelle priorité est étayée ?', ['Changer de méthode d’extraction du phosphore sans autre observation', 'Fixer une dose d’amendement calcique', 'Traiter la contrainte de surface dans l’organisation des prochains semis'], 2, 'L’obstacle superficiel a un effet constaté sur cette culture. Le phosphore du cas ne fournit pas d’indice comparable.'],
  ]),
};
