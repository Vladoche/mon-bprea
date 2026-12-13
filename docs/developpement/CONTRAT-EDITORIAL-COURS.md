# Contrat éditorial des cours

Partir des documents originaux et consigner la source, son repère utile et les divergences. Reformuler les explications et créer des exemples fictifs. Distinguer une convention du CFPPA, une simplification du module, un complément technique et une règle en vigueur. Signaler une donnée manquante ou une convention à confirmer. Les supports privés et leurs données nominatives restent hors du dépôt.

Regrouper les notions dépendantes dans un cours approfondi. Le sommaire de sections et sous-sections mène à des ancres stables. Développer les mécanismes et leurs conditions d’application, expliquer les unités, montrer les méthodes en situation et vérifier les résultats. Pour un sujet calculatoire, traiter au moins des exemples simple, intermédiaire et complexe. Conclure par une fiche de révision concise et des exercices ciblés.

Construire l’évaluation à partir des objectifs. Couvrir le vocabulaire, l’explication, l’application, l’interprétation et l’analyse d’erreurs. Fournir des corrections justifiées, des calculs intermédiaires pertinents et un lien de révision. Associer une production autonome à l’exercice pratique lorsque la compétence porte sur une écriture, un tableau ou un diagnostic.

Une nouvelle édition qui change le périmètre d’un cours ou de son évaluation reçoit un nouvel identifiant stable. Conserver l’ancienne évaluation sous son identifiant et sa route. Documenter les correspondances vers les sections, exercices et ressources. Les statistiques actives se fondent sur le catalogue actif. L’historique garde ses scores, totaux, UUID, dates et contexte d’origine.

## Mesure de la refonte UC3 et UC4

Le [relevé](../../scripts/course-volume-baseline.json) fige les comptes de mots par ancien identifiant sur la référence du 8 décembre 2026. La [cartographie](../../assets/course-chapters.js) attribue chaque leçon à un seul nouveau chapitre. L’identifiant historique sert d’ancre pour retrouver la compétence dans le nouveau cours.

`node scripts/qualify-course-edition.mjs` mesure les lectures enregistrées. `node scripts/qualify-course-edition.mjs --complete` exige la présence de tous les cours, leurs ancres, leurs QCM et le quadruplement de chaque regroupement. La mesure compte le texte du corps de lecture, dont le contenu pédagogique des tableaux et exemples. Elle exclut les titres, le balisage, la navigation, la fiche séparée, les métadonnées et les QCM. Le seuil de quadruplement concerne cette refonte et sa base historique. Pour les futurs cours, la profondeur se juge au regard des compétences à acquérir.

La relecture vérifie la continuité des compétences, les raisonnements, la validité des données et des méthodes, les exemples, les distracteurs et les corrections. Le contrôle automatisé mesure la couverture structurelle et le volume.

## Cours ajoutés après la refonte

Une entrée autonome peut avoir une liste de remplacements vide. Le catalogue garde les remplacements historiques actifs lorsqu’un cours autonome manque. Pour UC3-B, le contrôle vérifie les ancres, la couverture du QCM, quatre exemples résolus au minimum et la durée calculée à partir du texte. Le rapport affiche le volume par cours et son objectif indicatif. La commande `node scripts/qualify-course-edition.mjs --complete --editorial-targets` vérifie également les objectifs de volume publiés pour le lot. La relecture scientifique reste nécessaire.

UC3-C réutilise le même contrôle pour six cours, avec les minima éditoriaux de son lot. Le contrôle historique du quadruplement conserve les identifiants, les textes et la base de mesure de la refonte.
