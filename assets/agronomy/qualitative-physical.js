const situation = (title, evidence, question, answers, explanation) => ({ title, evidence, question, answers, explanation });

export const physicalSituations = {
  PHY01: [
    [
      situation('Profil sous une allée herbacée', 'Sous la litière se trouve une couche sombre grumeleuse, mêlant matière minérale et matière organique. Plus bas, un matériau peu transformé est visible.',
        'Quel horizon désigne la couche sombre minérale ?', ['Horizon A', 'Horizon O', 'Horizon C'],
        'L’horizon A mêle matière minérale et organique. Une litière organique en surface peut constituer un horizon O. Le matériau sous-jacent peu transformé peut correspondre à un C.'),
      situation('Anthropisation d’un sol de jardin', 'La surface nue d’une planche est sombre jusqu’à 20 cm. Le jardinier y incorpore des résidus chaque année. Plus bas, les fragments de roche sont abondants.',
        'Quel constituant explique en partie la teinte sombre de la couche supérieure ?', ['La matière organique intégrée à la terre minérale', 'L’air de la phase gazeuse', 'Les éléments grossiers seuls'],
        'La matière organique contribue souvent à la couleur sombre. L’horizon cultivé présente aussi des minéraux, des pores occupés par l’eau ou l’air et des organismes.'),
    ],
    [
      situation('Flanc de coteau', 'Une couche claire pauvre en argiles est surmontée d’un niveau sombre et repose sur une couche enrichie en argiles avec des revêtements observés.',
        'Quel couple d’hypothèses décrit le mieux les deux couches minérales inférieures ?', ['Appauvrissement dans E, accumulation dans B', 'Accumulation dans E, roche intacte dans B', 'Litière O au-dessus de roche R sans transformation'],
        'La succession et les revêtements orientent vers un horizon éluvial E et un horizon B enrichi. Des observations et analyses par horizon sont nécessaires pour confirmer les transferts.'),
      situation('Terrasse alluviale du potager', 'Une couche de sable alterne avec une couche de limons. Les galets sont roulés et le site se trouve près d’un ancien chenal. Le pH des horizons n’a pas été mesuré.',
        'Quel processus peut expliquer la superposition ?', ['Des dépôts successifs de matériaux différents', 'Une montée certaine de l’argile depuis la roche', 'Une différence de pH prouvée par la seule couleur'],
        'L’alternance granulométrique et les galets roulés justifient une hypothèse de dépôts. La description du relief, des limites et du tri des constituants peut l’étayer.'),
    ],
    [
      situation('Marge entre deux parcelles', 'Une transition très nette sépare une couche sombre d’un sable clair contenant du charbon. Les témoins évoquent un ancien nivellement. Aucun profil adjacent n’a été décrit.',
        'Quelle première vérification départagerait remblai et différenciation pédologique ?', ['Ouvrir des profils voisins et observer la continuité des couches et artefacts', 'Attribuer les deux couches à la même roche sans inspection', 'Conclure à un E sur la seule teinte claire'],
        'La répétition des limites, leur géométrie et les éléments anthropiques sont des indices. Un niveau clair peut provenir d’un apport ou d’un transfert, et la couleur seule ne permet pas de trancher.'),
      situation('Passage ancien et planche témoin', 'Dans le passage, une couche dense débute à profondeur constante et les racines bifurquent. Sous la planche témoin, la couche de même couleur reste poreuse.',
        'Quelle interprétation s’appuie sur la comparaison ?', ['Contrainte physique liée au trafic à vérifier', 'Un horizon de roche mère démontré', 'Une acidité de réserve mesurée'],
        'La profondeur, la géométrie et le contraste entre passage et témoin favorisent l’hypothèse mécanique. Ouvre des profils à humectation comparable et observe les pores et les racines.'),
    ],
  ],
  PHY04: [
    [
      situation('Échantillon sec soyeux', 'La terre sèche laisse une sensation douce comparable au talc. Une seconde fraction paraît rugueuse.',
        'À quelle fraction la sensation soyeuse renvoie-t-elle dans le repère du cours ?', ['Limons fins', 'Sables grossiers', 'Éléments grossiers'],
        'Dans ce repère, le toucher soyeux oriente vers les limons fins et le toucher rugueux vers les sables grossiers. On examine ensuite la terre humectée.'),
      situation('Échantillon sec savonneux', 'Au frottement à sec, le prélèvement évoque un toucher savonneux. Il n’a pas encore été humidifié.',
        'Quelle fraction ce toucher invite-t-il à rechercher selon le support ?', ['Limons grossiers', 'Argile majoritaire démontrée', 'Sables grossiers'],
        'Le support associe le toucher savonneux à un indice de limons grossiers. Le boudin, les fissures et la granulométrie complètent l’observation.'),
    ],
    [
      situation('Boudin qui se fissure tôt', 'Échantillon correctement humecté : le boudin tient. Les fissures apparaissent avant le demi-anneau.',
        'Quelle lecture correspond aux repères du cours ?', ['Limons probablement plus abondants que l’argile, avec A < 30 % comme repère', 'Argile au-dessus de 30 % prouvée', 'Sables grossiers exactement à 30 %'],
        'Le boudin oriente vers une teneur en argile supérieure à 10 %. Les fissures précoces orientent vers L > A avec A < 30 %. Ces seuils décrivent une estimation de terrain.'),
      situation('Anneau aux trois quarts', 'Le boudin est réalisable mais les fissures apparaissent autour de trois quarts de tour. Le toucher sec est hétérogène.',
        'Quel repère du support correspond à cet essai ?', ['Moins de limons que d’argile, et A < 30 % comme repère', 'Plus de limons que d’argile avec A > 30 %', 'Une teneur mesurée de 10 % d’argile'],
        'La fissuration vers trois quarts de tour est interprétée comme L < A et A < 30 %. Le toucher sec et l’échantillon représentatif aident à qualifier cette hypothèse.'),
    ],
    [
      situation('Un anneau se ferme, un essai se défait', 'Deux poignées de la même planche réagissent différemment. La première gorgée d’eau ferme l’anneau, la seconde sèche se défait avant le boudin.',
        'Que faire avant d’inférer la texture ?', ['Refaire avec humectation comparable et terre fine représentative', 'Faire la moyenne 10–30 % pour annoncer 20 % mesurés', 'Classer au triangle sans connaître les fractions'],
        'Un anneau qui ferme peut orienter vers A > 30 % dans les conditions du support. Un boudin impossible peut orienter vers A < 10 %. Ici les préparations rendent les résultats non comparables.'),
      situation('Touchers contrastés près d’un chemin', 'Près du chemin, la terre humide ne forme aucun boudin et paraît rugueuse à sec. À l’opposé elle forme un anneau sans fissures rapides.',
        'Quelle démarche permet de conserver cette hétérogénéité ?', ['Échantillonner séparément les deux zones et confronter au laboratoire si le choix technique en dépend', 'Mélanger et attribuer les deux diagnostics tactiles à toute la parcelle', 'Calculer directement l’indice de battance avec ces seules sensations'],
        'La rugosité et l’absence de boudin orientent vers un secteur plus sableux ou à faible fraction argileuse. L’anneau fermé suggère une proportion d’argiles plus élevée ailleurs. Une mesure séparée vérifie ces hypothèses.'),
    ],
  ],
  PHY05: [
    [
      situation('Croûte sur planche nue', 'Après la pluie, une mince pellicule continue se forme en surface. En dessous, des agrégats friables restent visibles.',
        'Quel phénomène est directement compatible avec l’observation ?', ['Battance superficielle', 'Une semelle profonde établie', 'Un changement de la granulométrie'],
        'La croûte suggère une réorganisation des particules en surface. Le profil sous-jacent doit être examiné séparément.'),
      situation('Agrégats dans une planche paillée', 'La motte se sépare en petits agrégats avec des pores visibles et des racines réparties. L’échantillon est ressuyé.',
        'Quelle observation relève de la structure ?', ['Organisation en agrégats et pores', 'Pourcentage exact d’argile', 'Teneur du sol en phosphore'],
        'La structure décrit l’organisation des constituants et des vides. Les proportions granulométriques appartiennent à la texture.'),
    ],
    [
      situation('Trace de roue et témoin', 'À 14 cm sous la roue, le profil est lamellaire et les racines sont horizontales. À même profondeur hors passage, elles traversent un réseau de pores.',
        'Quel diagnostic provisoire s’appuie sur le témoin ?', ['Tassement localisé lié au trafic', 'Battance uniforme liée seulement aux limons', 'Carence en calcium déjà démontrée'],
        'La localisation sous la roue et le changement de direction des racines concordent avec une contrainte mécanique locale. Note l’humidité lors des passages.'),
      situation('Pores visibles mais surfaces lissées', 'Des mottes anguleuses présentent des surfaces lissées et peu de pores connectés. L’eau progresse préférentiellement le long de quelques fissures.',
        'Quelle hypothèse examiner ?', ['Circulation d’eau préférentielle avec exploration inégale du sol', 'Aération homogène déduite des seules fissures', 'Texture déterminée par les faces lisses'],
        'La continuité des pores est aussi importante que leur présence. Les fissures peuvent canaliser le flux sans que l’ensemble du volume soit bien aéré.'),
    ],
    [
      situation('Mottes dures après sécheresse', 'Le sol sec est difficile à pénétrer. Les racines descendent dans des fissures. Aucune observation n’a été répétée après ressuyage.',
        'Qu’est-ce qui aide à départager sécheresse et tassement persistant ?', ['Répéter le test sur plusieurs zones à humidité comparable et décrire la continuité des racines', 'Conclure avec la seule résistance à sec', 'Mesurer uniquement le pH eau'],
        'Une mesure de résistance à sec peut confondre cohésion et tassement. Les comparaisons par profil et à teneur en eau similaire limitent ce biais.'),
      situation('Planches et point bas', 'Flaques dans une cuvette, racines plutôt verticales sur les planches. La couche superficielle devient lisse uniquement sur le sol nu.',
        'Quels mécanismes faut-il vérifier séparément ?', ['Accumulation liée au relief, et battance possible en surface nue', 'Un tassement profond uniforme déjà certain', 'Une incapacité d’infiltration démontrée par la seule texture'],
        'La cuvette peut recevoir des flux venant d’ailleurs. Une croûte sur la zone nue peut aussi freiner l’infiltration locale. Compare terrain, profils et comportement après pluie.'),
    ],
  ],
  PHY07: [
    [
      situation('Intervention le lendemain d’une pluie', 'Une poignée de terre se déforme et luit quand elle est pressée. Des traces profondes se forment sous les bottes.',
        'Quelle décision immédiate est la mieux étayée ?', ['Attendre puis vérifier portance et ressuyage avant de travailler', 'Passer l’outil pour accélérer le ressuyage sans contrôle', 'Programmer le travail selon la texture seule'],
        'La plasticité et les empreintes témoignent d’un état défavorable au passage. Vérifie que le sol se fragmente et supporte la charge au moment choisi.'),
      situation('Deux planches après pluie', 'Sur une planche, l’eau a disparu et la terre se fragmente. Sur l’autre, la couche est collante et les traces persistent.',
        'Quelle propriété décrit le mieux la différence utile pour l’intervention ?', ['État de ressuyage et portance', 'Réserve facilement utilisable directement mesurée', 'Ratio C/N du sol'],
        'Le ressuyage est la perte de l’excès d’eau vers un état plus praticable. La portance est la capacité à supporter une charge sans déformation excessive.'),
    ],
    [
      situation('Eau utile dans le profil', 'Une analyse du profil indique 72 mm de réserve utile pour la profondeur explorée. Une estimation de 36 mm est retenue pour la réserve facilement utilisable.',
        'Comment lire le repère de 36 mm ?', ['Part de la réserve utile que la culture mobilise plus facilement dans ce cas', 'Volume de pluie nécessaire à chaque intervention', 'Réserve totale jusqu’au point de flétrissement'],
        'La RFU fait partie de la RU. Le repère dépend du sol, de la culture et du contexte. Le choix d’irrigation demanderait d’autres données.'),
      situation('Profil poreux et sol nu', 'Des macropores sont visibles sous la couverture. Dans le témoin nu une croûte se forme, et l’eau ruisselle lors du même épisode pluvieux.',
        'Quelle lecture relie air et eau ?', ['La continuité des pores et l’état de surface conditionnent infiltration et aération', 'Un pourcentage de sable suffit à décrire les flux', 'Une croûte améliore forcément le ressuyage'],
        'Les gros pores connectés peuvent contribuer au transfert d’eau et au retour de l’air. Une croûte limite d’abord l’entrée de l’eau, tandis que le ressuyage dépend du profil entier.'),
    ],
    [
      situation('Même texture, deux profondeurs', 'Deux planches ont la même classe texturale. Les racines arrivent à 22 cm près d’une couche compacte et à 45 cm dans le témoin. Aucune mesure de rétention n’a été fournie.',
        'Que peut-on défendre à ce stade ?', ['La profondeur explorée peut modifier la réserve utile réellement accessible', 'La classe suffit à calculer la même RU partout', 'Le témoin doit recevoir deux fois plus d’eau'],
        'Compare la profondeur d’enracinement et la rétention des horizons. Une différence de profondeur accessible peut modifier la réserve utile, même lorsque la texture de surface est similaire.'),
      situation('Sol en cuvette et bas de profil', 'La surface ressuyée s’émiette mais le bas du profil reste humide et contient peu de racines actives. Une bande voisine mieux drainée est plus aérée à profondeur égale.',
        'Quelle décision est proportionnée ?', ['Vérifier l’état hydrique en profondeur et la portance avant un passage lourd', 'Se fier à la seule sécheresse de surface', 'Confondre eau excédentaire et RFU disponible'],
        'Une couche profonde humide peut limiter la portance et l’aération sans rester visible en surface. Observe les traces d’engorgement, les racines et les déformations éventuelles.'),
    ],
  ],
};

export const plantSituations = {
  DIA01: [
    [
      situation('Tassement possible dans les allées', 'Plantain majeur (Plantago major) abondant sous les pas. La planche échantillonnée est grumeleuse. Dans l’allée, les racines bifurquent vers 10 cm.',
        'Quelle hypothèse est la mieux circonscrite ?', ['Contrainte mécanique possible dans les allées', 'Carence certaine en potassium dans toute la parcelle', 'Acidité certaine de la planche'],
        'La distribution du plantain majeur et les racines appuient une vérification du tassement local. Ouvre un profil de l’allée et compare-le à la planche à humidité comparable.'),
      situation('Haut de pente filtrant', 'Petite oseille (Rumex acetosella) et porcelle enracinée en haut de pente. Le sol y sèche vite en surface. La teneur en MO n’a pas été mesurée.',
        'Quel indice peut être mis à l’épreuve ?', ['Réserve ou rétention possiblement faible sur ce secteur', 'Espèce preuve d’un excès d’azote', 'Engorgement de toute la parcelle certain'],
        'Surface séchant vite et espèces du support orientent vers une rétention à vérifier. Observe l’épaisseur exploitable et la teneur en eau en profondeur, puis examine le bulletin local.'),
    ],
    [
      situation('Deux espèces de rumex près d’une cuvette', 'Rumex à feuilles obtuses (R. obtusifolius) surtout dans un bas-fond à pH eau 5,9. Rumex crépu (R. crispus) surtout dans une cuvette voisine à pH 7,7. L’eau persiste après pluie dans les deux points.',
        'Quel raisonnement conserve les distinctions du support ?', ['Un engorgement est à vérifier dans les deux zones, avec des contextes de pH différents', 'Les deux rumex impliquent le même pH', 'Le rumex crépu démontre un excès de magnésium'],
        'Le support distingue les espèces et les contextes d’acidité ou d’alcalinité envisagés. Les flaques motivent une description des profils, qui peut distinguer accumulation de surface et engorgement persistant.'),
      situation('Plantains dans deux parties du jardin', 'Plantain lancéolé (P. lanceolata) dispersé dans un secteur grumeleux au taux de MO dans la plage du cas. Plantain corne-de-bœuf (P. coronopus) abondant sur une allée déformée.',
        'Quelle lecture est cohérente ?', ['Comparer portance et circulation de l’eau entre zones avant d’inférer une cause', 'Déclarer la même structure sur tout le site', 'Diagnostiquer une carence en potassium grâce à l’identification'],
        'Le plantain lancéolé peut accompagner un équilibre dans le support. Le corne-de-bœuf invite à vérifier compaction et gestion de l’eau, ainsi que le potassium si le contexte le justifie et les mesures sont compatibles.'),
    ],
    [
      situation('Indices différents près d’un abri', 'Stellaire dans une bande aérée riche en résidus et renoncule bulbeuse sur les passages humides. Un bulletin composite indique une MO dans sa plage souhaitable.',
        'Quelle information manque pour hiérarchiser les contraintes ?', ['Comparaisons par zone avec profils, humidité et prélèvements séparés', 'Le nombre brut de plantes comme seul indicateur', 'Une dose d’amendement dérivée du pH'],
        'La stellaire peut orienter vers une dynamique de minéralisation en sol aéré et la renoncule bulbeuse vers les contrastes hydriques ou le piétinement. La moyenne composite ne localise pas ces phénomènes.'),
      situation('Oseilles et plantain en transect', 'Oseille commune (Rumex acetosa) sur une prairie bordant le jardin. Petite oseille et séneçon commun sur un talus dénudé. Plantain majeur sur une entrée compactée. Seule la prairie a été analysée.',
        'Quelle priorité est défendable à partir de ces données ?', ['Examiner à part l’érosion du talus et le tassement de l’entrée, avec prélèvements ciblés si nécessaire', 'Reporter le bulletin de la prairie sur les trois milieux', 'Attribuer une carence unique à toutes les espèces'],
        'L’oseille commune et la petite oseille renvoient à des indices distincts. Inspecter le relief, la couverture, l’enracinement et l’état de surface aide à départager les processus. Le bulletin ne vaut que pour la zone échantillonnée.'),
    ],
  ],
};

export { situation };
