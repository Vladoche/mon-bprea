# État du projet Mon BPREA

## A — Identification et sources

Mon BPREA est un site personnel de révision BPREA, facultatif et non commercial.
Il associe un frontend statique sans Node.js à l’exécution, Supabase Auth et
PostgreSQL pour l’espace personnel et une application opérateur Windows .NET/WinForms.

- [Dépôt GitHub](https://github.com/Vladoche/mon-bprea) et [site Pages](https://vladoche.github.io/mon-bprea/).
- Git, Supabase PROD, Admin Windows et recette Pages vérifiés le **30 novembre 2026**.
- Le [changelog](../../CHANGELOG.md) conserve les changements et le
  [registre Pages](../deploiement/EXPLOITATION-PRIVEE.md#registre-de-publication-pages)
  les déploiements. Les validations conservent leurs dates, périmètres et limites.

## B — État du code

| Repère | État vérifié |
| --- | --- |
| Référence du déploiement | `main` à `b97cc269636909ed9f31d8beaa41b99d990d6a1a` après la [PR documentaire #95](https://github.com/Vladoche/mon-bprea/pull/95). Le calendrier a été fusionné par la [PR #94](https://github.com/Vladoche/mon-bprea/pull/94) à `dda83d910ff91954e77c2ae9799c00a4e497fd62`. |
| Fusion du correctif Admin | [#89, requalification des sauvegardes](https://github.com/Vladoche/mon-bprea/pull/89), 22/11/2026 à 16:36:31 UTC |
| Fusions antérieures depuis Pages #67 | [#83, hygiène Git](https://github.com/Vladoche/mon-bprea/pull/83), [#84, Admin 2.3](https://github.com/Vladoche/mon-bprea/pull/84), [#85, audit technique du lot B](https://github.com/Vladoche/mon-bprea/pull/85), [#86, Mon parcours BPREA](https://github.com/Vladoche/mon-bprea/pull/86), [#87, assainissement documentaire](https://github.com/Vladoche/mon-bprea/pull/87) et [#88, contrôles documentaires automatiques](https://github.com/Vladoche/mon-bprea/pull/88). |

## C — Fusion, validation et publication

| État | Périmètre vérifié le 30 novembre 2026 |
| --- | --- |
| **Déployé** | [Pages #69](https://github.com/Vladoche/mon-bprea/actions/runs/46467693710), job terminé à 16:57:21 UTC. Planning de 40 semaines, calendrier personnel, notice V1.5 et configuration publique Auth PROD. [Registre et portée de la recette](../deploiement/EXPLOITATION-PRIVEE.md#registre-de-publication-pages). |
| **Distribution séparée** | Admin Windows 2.3.0 au contrat calendrier, point de reprise à douze tables reconnu sur le poste opérateur. [Requalification](../deploiement/EXPLOITATION-PRIVEE.md#qualification-prod-du-30-novembre-2026). |
| **En revue** | [PR #97, comptabilité agricole UC4-A](https://github.com/Vladoche/mon-bprea/pull/97). Quinze cours, quarante nouvelles questions Drill et quinze familles interactives. [Contrat](../architecture/ARCHITECTURE.md#entraînement-comptable-uc4) · [Sources et conventions](SOURCES-COMPTABILITE-UC4.md). |
| **Planifié** | Validation des disponibilités UCARE et des sessions officielles. La consolidation des tests du lot C est reportée. [Matrice de couverture](../validations/VALIDATION-AUDIT-TECHNIQUE-LOT-B.md#couverture-existante-et-préparation-du-lot-c). |

Après #68, la lecture HTTP du 22/11 a retrouvé le SHA publié dans les ressources
des 19 pages HTML. Elle a confirmé la notice V1.4, le callback, l’entrée
Parcours et les fichiers de son module. Les inscriptions publiques et anonymes
restent fermées. Le [registre](../deploiement/EXPLOITATION-PRIVEE.md#registre-de-publication-pages)
conserve la portée du relevé.

Avant le déploiement du 30/11, le calendrier public de #68 servait encore un
planning vide. Les cinq checks de la
[tête de #94](https://github.com/Vladoche/mon-bprea/pull/94/checks)
`9d76bff4d88f3bca00b8bbfc4d70946bf631eab5` ont réussi. La
[suite Supabase éphémère](https://github.com/Vladoche/mon-bprea/actions/runs/46376724958)
a exécuté 468 assertions PostgreSQL et 37 parcours Chromium. La
[CI Qualité](https://github.com/Vladoche/mon-bprea/actions/runs/46376724955)
et le [build Admin Windows](https://github.com/Vladoche/mon-bprea/actions/runs/46376725049)
ont aussi réussi sur cette tête.

Les cinq checks de la [tête de #86](https://github.com/Vladoche/mon-bprea/pull/86/checks)
`fbd6f23230699dc11ce432ee94671e676b6bbf17` ont réussi. Ils couvrent Qualité,
Sécurité Auth/RLS sur stack éphémère et Admin Windows. La
[recette connectée du 08/11](../deploiement/PLAN-PREOUVERTURE-PRIVEE.md#recette-du-seul-compte-exploitant--8-novembre-2026)
sur Pages #64 conserve la preuve des écritures pédagogiques de cette campagne.
Le [lot B](../validations/VALIDATION-AUDIT-TECHNIQUE-LOT-B.md) couvre le Profil #67
avec des fixtures Auth en boucle locale et des lectures publiques du site.

La [configuration versionnée](../../assets/auth-config.json) reste désactivée.
Le [workflow Pages](../../.github/workflows/deploy.yml) produit sa configuration
publique sur lancement manuel autorisé. Le [plan de publication](../deploiement/PLAN-PUBLICATION-2027.md)
fixe les vérifications avant lancement et la recette hébergée.

## D — Modules

Pages #69 sert les rubriques pédagogiques et le calendrier de formation.

| Module | État / dernier jalon majeur | Limites importantes | Référence |
| --- | --- | --- | --- |
| Navigation et accueil | Header/footer 2027, accueil panoramique ; #59–#61 | Reprise seulement depuis une activité datée fiable | [Navigation](../architecture/NAVIGATION.md) |
| Mes cours | Sept UC/UCARE, progression réelle, anecdote après les UC ; #60 | Quatre cours UC3 sur Pages, quinze cours UC4 en revue | [Architecture](../architecture/ARCHITECTURE.md) |
| Pages UC | Chapitres ouverts, cartes et unités vides modernisés (#63), chargement différé fusionné (#85) | Quatre chapitres comptables UC4 en revue | [Validation PR3](../validations/VALIDATION-UI-2027-PR3-LOT1.md) |
| Lecture des cours | Sommaire interne et mise en page de lecture ; #63 | Quatre cours illustratifs UC 03, complétion et persistance conservées | [Validation PR3](../validations/VALIDATION-UI-2027-PR3-LOT1.md) |
| QCM | Présentation 2027 PR3 lot 2 fusionnée #65, contrats historiques conservés | La reprise datée repose sur les tentatives historisées | [Cours/QCM](../architecture/COURSE-QUIZ-SYNCHRONISATION-CLIENT.md) |
| Drill | Dix exercices distincts par UC/semaine, brouillons et entraînements séparés | Banque UC3 sur Pages, quarante questions UC4 en revue | [Mode Drill](../architecture/MODE-DRILL.md) |
| Entraînement comptable | Bilans, amortissements et écritures à compléter, en revue | Réponses conservées dans la page ouverte | [Architecture](../architecture/ARCHITECTURE.md#entraînement-comptable-uc4) |
| Tableau de bord | Présentation 2027 fusionnée en PR3 lot 4 (#69), statistiques Drill et synthèse partagée | Les indicateurs portent sur les premières réponses validées. [Validation du lot 4](../validations/VALIDATION-UI-2027-PR3-LOT4.md) | [Dashboard](../architecture/DASHBOARD.md) |
| Calendrier | Quarante semaines publiées et personnalisation synchronisée depuis #69 | Les disponibilités UCARE et les sessions officielles restent à confirmer. Les écritures calendaires et les conflits sont qualifiés sur comptes fictifs. | [Architecture du calendrier](../architecture/ARCHITECTURE.md#calendrier-de-formation-personnel) |
| Générateur ITK | Interface 2027 fusionnée dans #72, génération, CSV, impression et réglages personnels | Repère pédagogique sans prescription | [Validation du générateur](../validations/VALIDATION-UI-2027-PR4-LOT2.md) |
| Ressources | Bibliothèque, filtres et aperçus (#73). Focus et recherche au tri corrigés sur main (#85) | Références éditoriales à entretenir | [Validation de la bibliothèque](../validations/VALIDATION-UI-2027-PR4-LOT3.md) |
| Reconnaissance botanique | Refonte 2027 fusionnée dans #74. Photothèque enrichie intégrée dans #76 | 24 plantes et série Légumineuses | [Botanique](../architecture/RECONNAISSANCE-PLANTES.md) |
| Mon profil | Compte, pseudo et paramètres d’apparence depuis #77 et #81 | Copie, effacement et clôture via le contact officiel | [Auth](../architecture/AUTHENTIFICATION.md) |
| Mon parcours BPREA | Paramètres du Profil publiés sur Pages #68, migration PROD appliquée le 22/11 | UCARE signalées à confirmer pour le calendrier. Les sessions officielles restent à renseigner | [Architecture](../architecture/ARCHITECTURE.md#mon-parcours-bprea) |
| Apparence | Luminosité, modes automatique et personnalisé, profils de couleur (#59, #81 et #82) | Mémorisation volontaire en visiteur ; préférences du compte synchronisables | [Thèmes](../architecture/THEMES.md) |
| Synchronisation | Cours/QCM, Drill, botanique, ITK/apparence, Parcours et calendrier personnel | Import volontaire, conflits et opérations en attente conservés ; confirmation distante requise | [Architecture](../architecture/ARCHITECTURE.md#stockage-et-conservation-des-données) |
| Authentification | Activation sur invitation, connexion et récupération assistée ; #49–#51 | Inscription publique/anonyme fermées ; pas de récupération réelle ni isolation A/B PROD recettées | [Auth](../architecture/AUTHENTIFICATION.md) |
| Admin Windows | 2.3 fusionnée (#84), inventaire complet et contrôle du quota. Renouvellement des invitations expirées depuis 2.2 (#70) | Exécutable non signé. Suppression PROD bloquée | [Guide Admin](../../tools/mon-bprea-admin/README.md) |

## E — Sécurité et exploitation

- **Accès.** La [décision du 20 novembre](../rgpd/CADRAGE-MON-BPREA.md#périmètre-acté)
  fixe dix comptes au maximum, dont l’exploitant et neuf participants. Le
  [contrat Auth](../architecture/AUTHENTIFICATION.md) décrit l’accès sur invitation.
  Le [relevé du 18 novembre](../validations/VALIDATION-PREMIERE-INVITATION-PROD.md)
  confirme à sa date le refus des inscriptions publiques et anonymes et un compte confirmé.
- **Backend PROD.** Installation et contrôles datés dans le
  [runbook PROD](../architecture/RUNBOOK-SUPABASE-PROD-6-6-0.md).
  La migration de l’apparence a été appliquée le 20 novembre selon la
  [validation #81](../validations/VALIDATION-PROFIL-COULEURS-THEME.md).
  Le 30 novembre, la migration calendrier a porté PROD à huit migrations et
  douze tables. Le catalogue et les droits concordent avec le contrat
  reconstruit. [Relevé de mise en service](../architecture/RUNBOOK-SUPABASE-PROD-6-6-0.md#exécution-du-30-novembre-2026).
- **Sauvegarde et invitations.** L’Admin reconnaît le point restauré du
  calendrier. Le contrôle de durée des liens d’invitation reste en attente.
  [Registre de sauvegarde](../deploiement/EXPLOITATION-PRIVEE.md#qualification-prod-du-30-novembre-2026).
- **Admin Windows.** Le [guide courant](../../tools/mon-bprea-admin/README.md)
  décrit la version 2.3, l’inventaire complet et le renouvellement.
  La durée de 24 h et le renouvellement réel demandent encore leur
  [décision propre](../validations/VALIDATION-ADMIN-INVITATIONS-EXPIREES.md).
  La suppression dans le binaire PROD reste bloquée. Les preuves de clôture
  locale et de restauration isolée sont dans le
  [guide d’exploitation](../deploiement/EXPLOITATION-PRIVEE.md#clôture-assistée-native).
- **Ouverture.** La matrice préparatoire 15/15 du 08/11 conserve son périmètre.
  Les éléments consultés ne documentent aucune décision d’accueil des participants.
  [Matrice et étapes avant ouverture](../deploiement/PLAN-PREOUVERTURE-PRIVEE.md).

## F — Prochaines actions

La [publication Pages #70](https://github.com/Vladoche/mon-bprea/actions/runs/46520239240)
sert l’UC4-A depuis le 30 novembre 2026. La [PR documentaire #98](https://github.com/Vladoche/mon-bprea/pull/98)
consigne cette recette et le SHA publié. Le [lot UC4-B en revue, PR #99](https://github.com/Vladoche/mon-bprea/pull/99)
propose sur sa branche neuf chapitres, 35 leçons, 105 questions de QCM,
90 questions Drill UC4 et 30 familles ciblées. Le cas annuel s’arrête à
la balance avant résultat et ses brouillons restent dans le navigateur.
La notice V1.6 accompagne le lot comme candidate.
[Contrat UC4](../architecture/ARCHITECTURE.md#entraînement-comptable-uc4).

1. Examiner la livraison UC4-B. Compléter les référentiels UCARE et sessions
   dès disponibilité de sources confirmées.
2. Préparer le renouvellement de la sauvegarde dès le 6 décembre et obtenir
   un point restauré avant le 7 décembre à 16:54:47 UTC.
   [Échéances de sauvegarde](../deploiement/EXPLOITATION-PRIVEE.md#qualification-prod-du-30-novembre-2026).
3. Obtenir les décisions d’ouverture et les autorisations individuelles de
   collecte et d’invitation. [Actions d’exploitation](../deploiement/ARBITRAGES-FINAUX-PREOUVERTURE.md).
