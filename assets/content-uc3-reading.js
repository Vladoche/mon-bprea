const table = (caption, headers, rows) => `<table><caption>${caption}</caption><thead><tr>${headers.map(title => `<th scope="col">${title}</th>`).join('')}</tr></thead>
  <tbody>${rows.map(([label, ...cells]) => `<tr><th scope="row">${label}</th>${cells.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const steps = (...items) => `<ol>${items.map(item => `<li>${item}</li>`).join('')}</ol>`;
const reading = (objective, definitions, method, example, errors) => `
  <p><strong>Objectif.</strong> ${objective}</p>
  <h2>Comprendre la notion</h2>${definitions}
  <h2>Appliquer la méthode</h2>${method}
  <h2>Exemple maraîcher résolu</h2>${example}
  <h2>Erreurs fréquentes</h2><p>${errors}</p>`;

export const agronomyReadings = {
  'uc3-pedogenese': reading(
    'Repère les horizons d’un profil et argumente une hypothèse sur leur formation.',
    `<p>La <strong>pédogenèse</strong> est l’évolution du sol sous l’effet du climat, des organismes, du relief, du temps et des usages. Le matériau parental fournit une partie des constituants minéraux. Il peut s’agir d’une roche altérée sur place ou de sédiments apportés, par exemple par un cours d’eau.</p>
    ${table('Repères pour décrire un profil', ['Horizon ou matériau', 'Observation possible'], [
      ['O', 'Débris organiques de surface à divers stades de transformation'],
      ['A', 'Horizon minéral de surface enrichi en matière organique'],
      ['E', 'Horizon appauvri en certains constituants par transfert, parfois plus clair'],
      ['B', 'Horizon transformé en profondeur, avec accumulation possible selon le type de B'],
      ['C et R', 'Matériau peu transformé, puis roche continue si elle est atteinte'],
    ])}`,
    steps('Ouvre ou observe un profil dans une zone représentative. Note le relief, les dépôts éventuels, l’humidité et l’historique de travail.',
      'Décris chaque couche avec sa profondeur, ses limites, sa couleur, ses racines et ses constituants.',
      'Propose une interprétation et relève l’observation supplémentaire qui aiderait à la vérifier.'),
    '<p>Sous une planche de poireaux près d’un ruisseau, les 22 premiers centimètres sont sombres et remaniés par le travail. Plus bas, alternent des lits sableux et graveleux. Un horizon minéral de surface cultivé (Ap) recouvre probablement un matériau alluvial stratifié. Les changements de granulométrie en profondeur peuvent donc venir de dépôts successifs. Une seconde coupe en bordure de parcelle aidera à distinguer dépôts et remaniements locaux.</p>',
    'Évite d’assigner un horizon à partir de sa seule couleur. La succession O–A–E–B–C est un repère de lecture. Selon le sol, certains horizons sont absents ou ne correspondent pas au schéma.'),
  'uc3-constituants-phases': reading(
    'Distingue les trois phases et explique leur évolution après une pluie.',
    `<p>La <strong>phase solide</strong> comprend les constituants minéraux et organiques. Les vides entre eux constituent les <strong>pores</strong>. L’eau et ses solutés forment la phase liquide. L’air du sol forme la phase gazeuse.</p>
    ${table('Du constituant à la fonction', ['Constituant', 'Exemple', 'Effet à considérer'], [
      ['Minéraux de la terre fine', 'Argiles, limons et sables', 'Surface réactive, contact entre particules et circulation dans les pores'],
      ['Éléments grossiers', 'Graviers et cailloux', 'Volume occupé, contraintes pour les racines ou le travail'],
      ['Matières organiques', 'Résidus et produits de transformation', 'Ressource biologique et formation d’agrégats'],
      ['Solution du sol', 'Eau et ions dissous', 'Disponibilité en eau et transport des éléments'],
      ['Air du sol', 'O₂, CO₂ et autres gaz', 'Respiration et échanges avec l’atmosphère'],
    ])}`,
    steps('Repère les solides et les pores sur une motte.',
      'Décris l’état hydrique au moment de l’observation. Après une pluie, l’eau occupe davantage de pores.',
      'Regarde si les pores se drainent et restent reliés entre eux. La continuité compte autant que le nombre de vides.'),
    '<p>Une planche de choux a une porosité estimée à 45 % en volume. À la suite d’une pluie, l’eau occupe 34 % du volume de sol. Dans ce modèle à trois phases, il reste 11 % de volume occupé par l’air, et les solides représentent 55 %. Deux jours plus tard, une partie de l’eau se draine et l’air revient dans les pores libérés.</p>',
    'Vérifie la base des mesures. Une porosité volumique et une teneur en matière organique exprimée en pourcentage massique ne s’additionnent pas.'),
  'uc3-granulometrie-texture': reading(
    'Calcule les trois fractions de terre fine et lis une classe dans le triangle Jamagne et Bétrémieux du cours.',
    `<p>La <strong>granulométrie</strong> mesure la répartition des tailles de particules. Ici, la <strong>texture</strong> désigne leurs proportions sur la terre fine (particules de moins de 2 mm). La <strong>structure</strong> décrit leur assemblage.</p>
    ${table('Regroupement des fractions', ['Fraction', 'Diamètre usuel', 'Pour les exercices'], [
      ['Argiles', '&lt; 2 µm', 'A'],
      ['Limons fins et grossiers', '2–20 µm et 20–50 µm', 'L = LF + LG'],
      ['Sables fins et grossiers', '50–200 µm et 200–2 000 µm', 'S = SF + SG'],
      ['Éléments grossiers', 'Au-delà de la terre fine', 'À consigner séparément avec leur base de mesure'],
    ])}`,
    steps('Vérifie la base du bulletin et additionne les fractions fines et grossières de même nature.',
      'Vérifie que A + L + S = 100 %. Si le total présente un léger écart d’arrondi et que les fractions ont la même base, documente la normalisation proportionnelle « fraction × 100 / total ». Demande confirmation si l’écart est important ou si la base est incertaine.',
      'Dans le triangle du cours, croise l’horizontale du taux d’argile et la verticale du taux de limons. Vérifie S = 100 − A − L et relève la zone. Sur une limite, explicite les classes voisines. Pour donner un résultat reproductible, l’outil retient la bande supérieure ou la colonne de droite.'),
    '<p>Une planche de radis présente A = 20 %, LF = 30 %, LG = 20 %, SF = 18 %, SG = 12 %. L = 50 % et S = 30 %. Le triangle du cours situe le point dans la zone des terres argilo-limono-sableuses. La part de limons invite à examiner la surface après une pluie, en particulier le lit de semence. L’observation et l’indice de battance complètent la texture.</p>',
    'Le triangle GEPPA d’un bulletin peut donner un autre libellé que le triangle du cours (Jamagne et Bétrémieux). Conserve le référentiel de chaque résultat. Le calcaire total est un dosage de composition et les cailloux ont leur propre base. Les ajouter aux trois fractions fausserait le total.'),
  'uc3-texture-terrain': reading(
    'Estime les fractions dominantes en croisant plusieurs sensations et observations.',
    `<p>Le <strong>test tactile</strong> donne des indices de terrain. Le support associe toucher soyeux ou talqueux aux limons fins, toucher savonneux aux limons grossiers et toucher rugueux aux sables grossiers. L’argile humide donne de la cohésion et de la plasticité.</p>
    ${table('Repères indicatifs du support pour l’anneau', ['Forme obtenue', 'Estimation pédagogique'], [
      ['Boudin impossible', 'Argile inférieure à 10 %'],
      ['Boudin possible, fissure avant le demi-anneau', 'Argile entre les repères 10 et 30 % et limons supérieurs à l’argile'],
      ['Fissure aux trois quarts de l’anneau', 'Argile sous le repère 30 % et limons inférieurs à l’argile'],
      ['Anneau réalisable', 'Argile supérieure à 30 %'],
    ])}`,
    steps('Prélève de la terre dans la couche choisie et écarte les cailloux. Frotte une partie sèche entre les doigts et note les sensations.',
      'Humidifie progressivement une autre partie puis malaxe-la. Roule-la en boudin, en évitant la pâte détrempée.',
      'Courbe le boudin. Note si le boudin échoue, où les fissures apparaissent et si la boucle se ferme. Répète sur plusieurs prélèvements.'),
    `<div class="soil-flow" aria-label="Schéma du test tactile en trois observations"><div class="flow-node">Terre sèche frottée<br><small>Toucher soyeux</small></div>
    <div class="flow-arrow" aria-hidden="true">↓</div><div class="flow-node">Terre humide roulée<br><small>Boudin cohérent</small></div>
    <div class="flow-arrow" aria-hidden="true">↓</div><div class="flow-node">Boudin courbé<br><small>Fissure avant le demi-anneau</small></div></div>
    <p>Pour cette planche de laitues, les indices convergent vers une part notable de limons fins et une argile estimée au-dessus de 10 % mais sous 30 %, avec davantage de limons que d’argile selon la grille du cours. Un prélèvement granulométrique permettra de placer un point précis.</p>`,
    'L’humidité du test, la matière organique et les gestes influencent le résultat. Les repères de 10 et 30 % proviennent d’une estimation de terrain. Confirme les situations intermédiaires et évite d’attribuer un pourcentage exact au toucher.'),
  'uc3-structure-porosite': reading(
    'Diagnostique un problème de structure à partir des mottes, des pores et des racines.',
    `<p>La <strong>structure</strong> décrit les agrégats, leur stabilité et les vides qui les séparent. Les pores suffisamment larges et connectés facilitent drainage et aération. Les plus fins contribuent à retenir l’eau, dont une partie reste accessible aux plantes.</p>
    ${table('Raisonnement au champ', ['Repère', 'Sens', 'Indice à relever'], [
      ['Ressuyage', 'Drainage d’une partie de l’eau après humectation', 'La motte se défait sous pression plutôt que de former une pâte'],
      ['Portance', 'Aptitude à supporter une charge sans déformation excessive', 'Ornières, empreintes et état sous la roue'],
      ['RU', 'Eau maximale que le volume de sol exploré peut restituer aux plantes', 'Profondeur réellement enracinée, texture et éléments grossiers'],
      ['RFU', 'Part de la RU prélevée sans difficulté notable dans les conditions considérées', 'Culture et conditions de demande en eau pour choisir un repère'],
    ])}`,
    steps('Compare un bloc de terre sur la planche et dans une zone de passage, au même état d’humidité.',
      'Repère les grains peu liés d’une structure particulaire, les unités distinctes d’une structure fragmentaire et les blocs continus et denses d’une structure compacte.',
      'Observe continuité des pores, faces de rupture, couches denses, direction des racines et traces d’eau.',
      'Repère la profondeur de la contrainte. Croise la structure observée avec l’historique des passages avant de décider d’une intervention.'),
    '<p>Sur deux bandes de carottes de même texture, les racines sont bien réparties au centre, alors qu’elles se recourbent à 18 cm près du passage. Les agrégats à cette profondeur sont aplatis et les fissures horizontales. La comparaison oriente vers un tassement lié aux passages. Une observation à humidité comparable dans plusieurs fosses aidera à délimiter le problème. La profondeur d’exploration plus faible réduit aussi la réserve effectivement accessible.</p>',
    'Une surface grumeleuse peut recouvrir une couche compacte. Une croûte superficielle, une contrainte plus profonde et un sol simplement humide demandent des observations distinctes.'),
  'uc3-battance-erosion': reading(
    'Utilise les deux branches de l’indice et relie le résultat aux risques au semis.',
    `<p>La <strong>battance</strong> commence lorsque les pluies désagrègent la surface et que les particules dispersées ferment des pores. La croûte peut freiner la levée et l’infiltration. Le <strong>ruissellement</strong> peut ensuite emporter de la terre si la surface, la pente et la pluie s’y prêtent.</p>
    <div class="formula">pH ≤ 7 · IB = (1,5 × LF + 0,75 × LG) ÷ (A + 10 × MO)</div>
    <div class="formula">pH &gt; 7 · IB = (1,5 × LF + 0,75 × LG) ÷ (A + 10 × MO) − 0,2 × (pH − 7)</div>
    ${table('Classement pédagogique du cours', ['Indice brut', 'Interprétation'], [
      ['IB &lt; 1,4', 'Non battant'], ['1,4 ≤ IB ≤ 1,8', 'Moyennement battant'], ['IB &gt; 1,8', 'Très battant'],
    ])}`,
    steps('Transcris séparément LF (limons fins), LG (limons grossiers), A et MO en points de pourcentage. Vérifie que le dénominateur est positif.',
      'Applique la correction de pH seulement au-dessus de 7. Classe le résultat avant son arrondi.',
      'Croise cet indice théorique avec croûte, levée, état d’agrégation, pente, pluie et présence d’une couverture.'),
    '<p>Une planche d’oignons a LF = 30 %, LG = 20 %, A = 20 %, MO = 2 % et pH = 6,5. Le calcul donne (45 + 15) ÷ 40 = 1,50, soit moyennement battant selon le cours. À pH = 8, pour les mêmes valeurs, IB = 1,50 − 0,20 = 1,30. Dans le premier cas, une croûte visible après l’averse et des manques de levée justifient un examen de la surface. Les traces de ruissellement aident à choisir des zones à surveiller.</p>',
    'Le poids de LF et de LG diffère. Évite de remplacer les deux par le total des limons. Certains laboratoires emploient un seuil de 2 ou une autre convention. Lis leur légende et applique les seuils du cours dans cet entraînement.'),
  'uc3-formes-humus': reading(
    'Décris les formes de matières organiques en surface et explique les conditions de leur transformation.',
    `<p>Dans les descriptions de sol, une <strong>forme d’humus</strong> correspond à l’organisation des couches organiques de surface et de leur contact avec la terre minérale. Les descriptions de mull, moder et mor sont particulièrement utiles dans les milieux à litière. En milieu saturé en eau, le cours signale aussi des formes liées à l’anaérobiose, comme la tourbe et l’anmoor. En planche cultivée, les résidus, le paillis et le travail perturbent souvent ces profils.</p>
    ${table('Repères de description des horizons de surface', ['Forme', 'Disposition typique'], [
      ['Mull', 'Incorporation rapide des débris et transition vers un horizon organo-minéral bien individualisé'],
      ['Moder', 'Litière et couches de débris fragmentés plus persistantes, incorporation progressive'],
      ['Mor', 'Accumulation organique avec séparation plus nette de la couche minérale'],
    ])}`,
    steps('Repère la continuité d’une litière, la fragmentation des débris et leur mélange aux minéraux.',
      'Note humidité, température, pH, aération et nature des résidus. Observe la faune qui fragmente et les microorganismes qui transforment.',
      'Distingue la description historique des formes d’humus du fonctionnement moderne du stock. La persistance dépend notamment des contacts organo-minéraux, des agrégats et de l’accès des décomposeurs.'),
    '<p>Sous un paillis de feuilles sur courges, des feuilles encore entières surmontent des fragments discrets. Quelques centimètres plus bas, les agrégats sombres portent de petits débris mélangés à la terre. On décrit un gradient d’incorporation et de décomposition. La durée du paillage et la comparaison avant/après travail du sol sont nécessaires pour expliquer le profil.</p>',
    'Évite de classer une planche travaillée à partir d’une couche temporaire de paillis. Une forme d’humus ne donne, à elle seule, ni le stock organique ni sa vitesse annuelle d’évolution.'),
  'uc3-complexe-argilo-humique': reading(
    'Explique comment la matière organique et les minéraux contribuent aux agrégats et aux échanges.',
    `<p>Le terme <strong>complexe argilo-humique</strong> désigne dans l’enseignement des associations entre argiles et matières organiques, au sein d’un ensemble organo-minéral plus divers. Plusieurs mécanismes les relient, dont des interactions en présence de cations. Les surfaces chargées peuvent retenir temporairement certains ions et échanger avec la solution du sol.</p>
    ${table('Deux fonctions à distinguer', ['Fonction', 'Mécanisme', 'Observation ou mesure'], [
      ['Agrégation', 'Assemblage des constituants soutenu par racines, organismes, minéraux et matières organiques', 'Tenue des agrégats après humectation, pores et racines'],
      ['Échange de cations', 'Équilibre entre ions retenus et ions dissous', 'CEC et cations échangeables comparés selon leur méthode'],
    ])}`,
    steps('Repère les constituants et la structure. Compare des mottes à humidité similaire.',
      'Lis la CEC et le détail des cations échangeables pour la fonction de rétention chimique.',
      'Rapproche les deux observations en tenant compte du pH, de la minéralogie et des pratiques.'),
    '<p>Deux bandes de haricots présentent chacune 22 % d’argile. Après une pluie, les agrégats de la bande couverte tiennent davantage. Les bandes ont pourtant la même CEC analytique, 12 cmol(+)/kg. Le couvert, les racines et l’absence de passage humide sont des explications physiques à vérifier. La CEC renseigne une fonction différente de la stabilité observée.</p>',
    'Assimiler la CEC à un test direct de stabilité conduit à ignorer la structure. L’argile et la matière organique contribuent à la capacité d’échange, avec des contributions variables selon leurs propriétés et le pH.'),
  'uc3-stock-matiere-organique': reading(
    'Transforme une teneur en MO en stock pour la couche et la surface retenues.',
    `<p>La <strong>densité apparente</strong> relie la masse sèche au volume total considéré, pores compris. Avec une teneur mesurée sur terre fine, le calcul du stock nécessite la masse sèche de cette terre fine. En présence de cailloux, utilise des données dont la base est explicite.</p>
    ${table('Chaîne de calcul', ['Grandeur', 'Relation'], [
      ['Surface en m²', 'hectares × 10 000'],
      ['Profondeur en m', 'centimètres ÷ 100'],
      ['Volume en m³', 'surface en m² × profondeur en m'],
      ['Masse en tonnes', 'volume en m³ × densité en t/m³'],
      ['Stock en kg de MO', 'masse de terre fine en tonnes × 1 000 × (MO % ÷ 100)'],
    ])}`,
    steps('Définis le périmètre et note si la densité s’applique au volume du sol entier ou à la matrice de terre fine.',
      'Si la densité indique la masse sèche totale par m³ de sol et si la fraction massique sèche de terre fine est connue, multiplie la masse totale par cette fraction. Si la densité s’applique seulement au volume de la matrice, retranche le volume des éléments grossiers avant la multiplication.',
      'Multiplie la masse de terre fine par la fraction de MO. Ramène à l’hectare seulement lorsque le résultat le demande.'),
    '<p>Sur 0,10 ha de courgettes, on retient 25 cm et une densité apparente de 1,3 t/m³. En supposant les éléments grossiers négligeables, volume = 1 000 × 0,25 = 250 m³, masse = 250 × 1,3 = 325 t, stock à 3 % = 325 000 × 0,03 = 9 750 kg, soit 97 500 kg/ha pour cette couche.</p><p>Si la densité était mesurée sur le sol total et si sa masse sèche était composée de 90 % de terre fine, la même géométrie donnerait 292,5 t de terre fine et 8 775 kg de MO sur la parcelle.</p>',
    'Une proportion volumique de cailloux et une proportion massique ne sont pas interchangeables. La densité d’un énoncé dépend de l’état du sol et de la méthode. Évite de la déduire de la seule texture.'),
  'uc3-bilan-humique': reading(
    'Calcule un bilan annuel simplifié et défends son interprétation à l’échelle de la parcelle.',
    `<p>Le <strong>bilan humique</strong> du cours compare les pertes annuelles estimées et les restitutions. Pour ces exercices, le modèle assimile le stock de MO calculé au stock humique de référence. Les coefficients fournis par le cas décrivent des hypothèses de calcul.</p>
    ${table('Reconnaître la grandeur avant de convertir', ['Donnée de départ', 'Traitement'], [
      ['Masse brute', 'Multiplier par la fraction de matière sèche'],
      ['Masse sèche', 'Multiplier par la fraction de matière organique de cette matière sèche'],
      ['Masse de matière organique sèche', 'Multiplier par K1 pour obtenir l’humus formé dans le modèle'],
      ['Restitutions déjà en kg d’humus', 'Reporter directement, après contrôle de la surface et de la période'],
      ['Stock humique de référence', 'Multiplier par K2, fraction annuelle, pour estimer les pertes'],
    ])}`,
    steps('Compare le taux de MO au niveau souhaitable de l’énoncé, sur la même base.',
      'Calcule la masse de terre puis le stock de référence à la profondeur retenue.',
      'Estime les pertes annuelles avec K2 et rassemble les restitutions du précédent et des engrais verts. Convertis les apports déjà connus à la bonne base.',
      'Calcule le bilan annuel en soustrayant les pertes des entrées. Énonce le déficit, l’équilibre ou l’excédent selon le cas.'),
    '<p>Sur 1 000 m² de poireaux, le taux de MO de 3 % atteint le repère fictif de 3 %. Avec 25 cm et 1,3 t/m³, le stock de référence vaut 9 750 kg. Pour K2 = 2 % par an, la perte estimée est de 195 kg. Le précédent et l’engrais vert restituent ensemble 80 kg d’humus sur la parcelle. Le bilan est de −115 kg/an, soit −1 150 kg/ha/an. Le modèle indique une baisse du stock malgré une teneur actuelle au niveau visé.</p><p>Exemple de conversion indépendante. Un apport connu de 400 kg bruts, à 50 % de matière sèche et 70 % de MO dans la matière sèche, représente 140 kg de MO sèche. Avec K1 = 0,30, il forme 42 kg d’humus dans le modèle.</p>',
    'K1 s’applique à la matière organique de l’apport une seule fois. L’ISMO estime la fraction de MO d’un amendement susceptible de rester stable à partir d’analyses du produit, dont la minéralisation du carbone au début d’une incubation. Son interprétation passe par le protocole et la base indiqués. Les supports citent des valeurs indicatives sous abri allant jusqu’à 5 % ou 6 % pour K2. Garde celles de l’énoncé, y compris pour K2 et la densité.'),
  'uc3-ph-acidite': reading(
    'Distingue acidité de la solution, acidité mobilisée et acidité de réserve.',
    `<p>Le <strong>pH</strong> traduit l’activité des ions H⁺ sur une échelle logarithmique. Le pH eau renseigne sur l’acidité de la suspension dans l’eau. Les surfaces et certains composés du sol constituent aussi une réserve qui peut tamponner les variations de pH. Le KCl déplace une partie des ions associés aux surfaces, dont des formes d’acidité échangeable.</p>
    ${table('Identifier ce que le bulletin mesure', ['Résultat', 'Information'], [
      ['pH eau', 'Acidité active dans la suspension définie par le protocole'],
      ['pH KCl', 'pH de la suspension dans la solution de KCl, souvent plus bas que le pH eau'],
      ['Acidité échangeable', 'Quantité mesurée par extraction et dosage appropriés, en unités de charge'],
    ])}`,
    steps('Relève le protocole et compare chaque pH à un repère de même méthode.',
      'Interprète les deux mesures avec le calcaire, la CEC et la sensibilité de la culture.',
      'Si une décision demande de connaître le tampon du sol ou l’acidité échangeable, recherche la mesure ou le conseil analytique adapté.'),
    '<p>Une parcelle de haricots affiche pH eau 5,7 et pH KCl 4,8. L’écart de 0,9 unité est compatible avec une acidité mobilisée dans le KCl. Le pH eau est inférieur au repère fictif du cas, 6,2 à 7,0. Le diagnostic conclut à une acidité à examiner, en vérifiant aussi enracinement, calcaire et cations échangeables.</p>',
    'Une différence de pH ne représente ni des kg d’acidité ni une dose de chaux. À pH eau identique, la réponse peut différer selon le pouvoir tampon et la situation de la parcelle.'),
  'uc3-cec': reading(
    'Lis une capacité d’échange et la distingue des teneurs ou de la somme des bases.',
    `<p>La <strong>capacité d’échange cationique</strong> (CEC) exprime une quantité de charges positives que les sites du sol peuvent retenir selon la méthode de mesure. Les argiles et matières organiques y contribuent. Certaines charges varient avec le pH. Une CEC à pH fixé et une CEC effective au pH du sol répondent à des questions différentes.</p>
    ${table('Bases de lecture des unités', ['Notation', 'Comment la lire'], [
      ['1 meq/100 g', '1 milléquivalent de charge pour 100 g de terre'],
      ['1 cmol(+)/kg', '1 centimole de charge par kg de terre, de même valeur numérique'],
      ['1 mg/kg', '1 mg de substance par kg, soit 1 ppm sur la même base massique'],
    ])}`,
    steps('Identifie la méthode de la CEC et les unités du bulletin.',
      'Repère quels cations ont été mesurés comme échangeables. Compare des valeurs de charge obtenues sur la même base.',
      'Interprète conjointement la capacité, l’occupation et la composition des cations.'),
    '<p>Une planche de céleris présente 9 meq/100 g de CEC et une somme compatible de bases échangeables de 6,3 cmol(+)/kg. La CEC vaut 9 cmol(+)/kg et les bases représentent 70 % de cette capacité. Une seconde planche à 18 cmol(+)/kg et au même taux porte 12,6 cmol(+)/kg de bases sur une base analytique équivalente.</p>',
    'Une concentration en mg/kg renseigne une masse selon la substance déclarée. Pour la convertir en charge, il faut son identité chimique, sa masse molaire et sa valence, ainsi qu’une extraction compatible avec l’échangeable.'),
  'uc3-taux-saturation': reading(
    'Calcule et commente la part de la CEC occupée par les bases du référentiel.',
    `<p>Le <strong>taux de saturation</strong> décrit la part de la capacité d’échange occupée par des cations dits basiques. Les exercices incluent Ca, Mg, K et Na si le bulletin les prévoit. L’acidité échangeable demande sa propre mesure ou un bilan de charge compatible.</p>
    <div class="formula">Saturation (%) = somme des bases échangeables ÷ CEC × 100</div>
    ${table('Exemple de cations exprimés en cmol(+)/kg', ['Donnée', 'Ca', 'Mg', 'K', 'Na', 'CEC'], [
      ['Charge', '6', '1,5', '0,6', '0,3', '12'],
    ])}`,
    steps('Vérifie le dénominateur, le protocole, la base de terre et l’unité de charge.',
      'Additionne les seules bases nécessaires. Divise la somme par la capacité, puis multiplie par 100.',
      'Relis le résultat avec la composition des bases et le pH. Si le taux dépasse 100 %, interroge la compatibilité analytique ou la présence de carbonates.'),
    '<p>Sur une planche d’épinards, la somme du tableau vaut 8,4 cmol(+)/kg et 8,4 ÷ 12 × 100 = 70 %. Le bulletin laisse apprécier la répartition des bases. Pour conclure sur Mg ou K, compare chaque teneur à un repère de même méthode et prends en compte la culture.</p>',
    'Une CEC absente ou nulle empêche ce calcul. Un taux global favorable ne renseigne pas, à lui seul, sur la quantité absolue de bases, la disponibilité des nutriments ou l’équilibre de chaque cation.'),
  'uc3-fertilite-minerale': reading(
    'Interprète les teneurs minérales avec l’unité, l’extraction et les niveaux souhaitables du cas.',
    `<p>Dans un bulletin, P₂O₅, K₂O, CaO et MgO sont souvent des conventions d’expression des résultats. L’extraction du phosphore selon Dyer, Joret-Hébert ou Olsen fournit un indicateur différent. Une <strong>carence directe</strong> peut résulter d’une offre insuffisante. Une <strong>carence induite</strong> peut apparaître malgré une teneur apparemment suffisante, par exemple si le pH, l’état racinaire ou les interactions entre éléments freinent l’absorption.</p>
    ${table('Lecture d’un bulletin fictif de maraîchage', ['Ligne', 'Résultat', 'Niveau souhaitable du cas'], [
      ['P₂O₅ Olsen', '72 mg/kg', '90–130 mg/kg, méthode Olsen'],
      ['K₂O échangeable', '185 mg/kg', '160–210 mg/kg, même extraction'],
      ['MgO échangeable', '58 mg/kg', '75–110 mg/kg, même extraction'],
      ['CaO échangeable', '1 780 mg/kg', '1 500–2 300 mg/kg, même extraction'],
    ])}`,
    steps('Sur chaque ligne, fixe la forme déclarée, la méthode et l’unité. Sur la même base massique, 1 ppm = 1 mg/kg.',
      'Compare à un repère compatible, fourni ou documenté. Si le bulletin exprime une quantité à l’hectare, vérifie la masse de terre de référence et ce que cette quantité représente.',
      'Croise les écarts avec les symptômes, le pH, les racines et l’historique. Propose les vérifications qui départageraient une offre faible et un problème d’absorption.'),
    '<p>Dans le tableau, P₂O₅ Olsen et MgO sont sous leurs repères et K₂O et CaO dans leurs plages. Des feuilles âgées de courgettes présentent une chlorose internervaire. La teneur basse en MgO justifie d’examiner l’hypothèse magnésium, en vérifiant l’âge des feuilles atteintes, l’humidité et l’état des racines. Un extrait P₂O₅ Joret-Hébert d’une autre campagne ne permet pas de chiffrer directement une évolution par rapport à Olsen.</p>',
    'La quantité extraite ne représente ni le phosphore total ni la quantité intégralement disponible à la culture. Une teneur rapportée à l’hectare reste liée à la méthode et à la masse considérée. Elle ne s’interprète pas comme une dose à apporter.'),
  'uc3-analyse-sol': reading(
    'Construis une synthèse argumentée à partir de mesures, de calculs et d’observations de parcelle.',
    `<p>Un <strong>diagnostic agronomique</strong> relie les faits à une décision conditionnelle. Il documente la parcelle, le prélèvement et le référentiel. La présence d’une plante peut orienter l’observation. Identifie d’abord l’espèce et sa répartition, puis examine le milieu et les pratiques. Le <a href="reconnaissance-plantes.html">référentiel de reconnaissance botanique</a> reste l’outil de reconnaissance du site.</p>
    ${table('Statut de l’information dans la synthèse', ['Statut', 'Exemple'], [
      ['Mesure', 'MO de 2 % sur terre fine'],
      ['Calcul', 'IB de 1,50 avec les deux fractions de limons et les autres données'],
      ['Observation', 'Croûte et levée irrégulière sur les zones nues'],
      ['Hypothèse', 'La croûte entrave la levée'],
      ['Information manquante', 'Comparaison de deux lits de semence à profondeur et humidité similaires'],
      ['Proposition conditionnelle', 'Si la croûte est confirmée, préserver une surface agrégée et couverte quand le semis le permet'],
    ])}
    <h3>Croiser les indices de végétation</h3>
    ${table('Hypothèses issues des associations du support sur les plantes bio-indicatrices', ['Espèce observée', 'Piste à confronter à la parcelle'], [
      ['Petite oseille (<i>Rumex acetosella</i>)', 'Capacité de rétention et stock organique à examiner'],
      ['Rumex à feuilles obtuses (<i>Rumex obtusifolius</i>)', 'Engorgement à rechercher et acidité à mesurer'],
      ['Oseille commune (<i>Rumex acetosa</i>)', 'Équilibre entre état hydrique et fonctionnement organique à confronter aux observations'],
      ['Rumex crépu (<i>Rumex crispus</i>)', 'Engorgement à rechercher et hypothèse de contexte alcalin à tester'],
      ['Laiteron maraîcher', 'Profil humide, teneurs en K et en N à examiner sur des bases analytiques adaptées'],
      ['Carotte sauvage', 'Compactage et contrastes hydriques à vérifier. La fiche de la carotte cultivée dans le catalogue concerne une forme cultivée.'],
      ['Plantain lancéolé (<i>Plantago lanceolata</i>)', 'Équilibre eau, fertilité et matière organique à confronter au bulletin'],
      ['Plantain corne-de-bœuf (<i>Plantago coronopus</i>)', 'Compaction, gestion de l’eau et teneur en K à examiner'],
      ['Plantain majeur (<i>Plantago major</i>)', 'Tassement et fréquentation à vérifier par comparaison de zones'],
      ['Renoncule bulbeuse et trèfle blanc', 'Alternance de conditions hydriques à vérifier, et pour la renoncule traces de tassement ou de piétinement'],
      ['Porcelle enracinée et séneçon commun', 'Faible rétention à vérifier. Examiner aussi l’acidité pour la porcelle, les traces d’érosion pour le séneçon.'],
      ['Mouron des oiseaux (stellaire intermédiaire)', 'Dynamique de minéralisation à examiner dans un contexte aéré'],
    ])}<p>Compte les occurrences ou estime le recouvrement par zone, puis compare les secteurs avec et sans l’espèce. Les graines présentes, la tonte, le passage et l’historique cultural influencent aussi la végétation.</p>`,
    steps('Vérifie la représentativité de l’échantillon, la profondeur, les bases et les unités.',
      'Lis texture et structure, puis calcule l’IB. Analyse la MO, les indicateurs biologiques et le bilan humique.',
      'Lis le pH, la capacité d’échange, les cations et les teneurs comparables. Distingue les contraintes étayées et les hypothèses.',
      'Formule une priorité en fonction de la culture. Propose une observation ou mesure discriminante, puis l’action qui en dépend.'),
    '<p>Sur un semis de carottes, la surface est croûtée par plaques après pluie. Les racines des cultures précédentes pénètrent sous la croûte. Le bulletin fictif annonce IB = 1,50 calculé avec la convention du cours, et un P₂O₅ Olsen compatible avec le repère du cas. Les passages portent davantage de plantain que les planches. La priorité immédiate porte sur le lit de semence et la levée. L’hypothèse de tassement des passages demande une comparaison de profil à humidité égale et une identification botanique plus précise.</p><p>Ce raisonnement aide à expliquer des choix et des opérations dans les capacités C3.1 et C3.2. L’évaluation mobilise aussi le carnet de bord, les itinéraires et le système de production.</p>',
    'Un plantain indéterminé ou un rumex seul ne permet pas d’attribuer une cause. Conserve les identifications au rang disponible et croise l’ensemble des observations. Priorise une contrainte démontrée qui affecte la culture avant une hypothèse plus incertaine.'),
};
