# État du projet Mon BPREA

## A — Identification et sources

Mon BPREA est un site personnel de révision BPREA, facultatif et non commercial.
Il associe un frontend statique sans Node.js à l’exécution, Supabase Auth et
PostgreSQL pour l’espace personnel et une application opérateur Windows .NET/WinForms.

- [Dépôt GitHub](https://github.com/Vladoche/mon-bprea) et [site Pages](https://vladoche.github.io/mon-bprea/).
- Git et recette publique Pages vérifiés le **13 décembre 2026**. Dernier relevé du schéma Supabase PROD en lecture seule le **7 décembre 2026**. Admin Windows requalifié le **30 novembre 2026**.
- Le [changelog](../../CHANGELOG.md) conserve les changements et le
  [registre Pages](../deploiement/EXPLOITATION-PRIVEE.md#registre-de-publication-pages)
  les déploiements. Les validations conservent leurs dates, périmètres et limites.

## B — État du code

La [refonte des cours UC3 et UC4](REFONTE-COURS-UC3-UC4.md) est publiée
sur Pages depuis le 8 décembre 2026. Elle réunit
cinq cours d’agronomie, neuf cours de comptabilité et leurs archives.

Le [lot UC3-B, PR #110](https://github.com/Vladoche/mon-bprea/pull/110) ajoute
six cours et porte le diagnostic d’intervention à quatorze étapes. Il a été publié
par [Pages #77](https://github.com/Vladoche/mon-bprea/actions/runs/48362307069).
[Sources et couverture](SOURCES-AGRONOMIE-UC3.md#uc3-b--amendements-fertilisation-et-eau).

| Repère | État vérifié |
| --- | --- |
| Publication Pages #78 | `970963da6d59f841c9a644812065e265bcabf6e7`, fusion de la [PR #112](https://github.com/Vladoche/mon-bprea/pull/112) le 13 décembre 2026. |
| Référence de la publication Pages #77 | `f096381f31115696581c07f2d69ac53a98a8b720`, fusion de la [PR #110](https://github.com/Vladoche/mon-bprea/pull/110) sur `main` le 9 décembre 2026. |
| Référence de la publication Pages #76 | `010c85fe22e9f75eda568de335377471155dfd94`, fusion de la [PR #108](https://github.com/Vladoche/mon-bprea/pull/108) sur main le 8 décembre 2026. |
| Référence de la publication Pages #74 | `a50e5f9a718bd5efdf9f2c1ffba05a16285061e1`, fusion de la [PR #106](https://github.com/Vladoche/mon-bprea/pull/106) sur main le 8 décembre 2026. |
| Référence du déploiement UC3-A | `e55b44f327d8dfd1a5924818fe814ab5584b5138`, fusion de la [PR #104](https://github.com/Vladoche/mon-bprea/pull/104) sur main le 7 décembre à 06:59:29 UTC. |
| Référence du déploiement UC4-C | `a52ecb729f78ea3bb19f180160efc2d3d3c19903`, fusion de la [PR #100](https://github.com/Vladoche/mon-bprea/pull/100) sur `main` le 3 décembre à 10:23:39 UTC. |
| Fusion du correctif Admin | [#89, requalification des sauvegardes](https://github.com/Vladoche/mon-bprea/pull/89), 22/11/2026 à 16:36:31 UTC |
| Fusions antérieures depuis Pages #67 | [#83, hygiène Git](https://github.com/Vladoche/mon-bprea/pull/83), [#84, Admin 2.3](https://github.com/Vladoche/mon-bprea/pull/84), [#85, audit technique du lot B](https://github.com/Vladoche/mon-bprea/pull/85), [#86, Mon parcours BPREA](https://github.com/Vladoche/mon-bprea/pull/86), [#87, assainissement documentaire](https://github.com/Vladoche/mon-bprea/pull/87) et [#88, contrôles documentaires automatiques](https://github.com/Vladoche/mon-bprea/pull/88). |

## C — Fusion, validation et publication

La couverture pédagogique et les conventions du lot fermoscopie UC3-C figurent dans les [sources de l’UC3](SOURCES-AGRONOMIE-UC3.md#uc3-c--fermoscopie-durabilité-et-évaluation). La référence de l’édition servie reste portée par le registre Pages.

| État | Périmètre vérifié au 13 décembre 2026 |
| --- | --- |
| **Déployé** | [Pages #78](https://github.com/Vladoche/mon-bprea/actions/runs/49145298382), le 13 décembre à 18:12:44 UTC. 17 cours UC3, 422 QCM actifs, 192 questions Drill UC3, 60 familles ciblées et diagnostic global en onze étapes. Notice V1.8 et Auth PROD. [Registre](../deploiement/EXPLOITATION-PRIVEE.md#registre-de-publication-pages). |
| **Publication du 9 décembre** | [Pages #77](https://github.com/Vladoche/mon-bprea/actions/runs/48362307069), le 9 décembre. Onze cours UC3, 267 QCM actifs, 132 questions Drill UC3 et diagnostic en quatorze étapes. Notice V1.7. Recette publique Chromium sur ordinateur et à 390 px. [Registre](../deploiement/EXPLOITATION-PRIVEE.md#registre-de-publication-pages). |
| **Publication du 8 décembre** | [Pages #76](https://github.com/Vladoche/mon-bprea/actions/runs/48127120670), le 8 décembre. Cinq cours UC3, neuf cours UC4, 313 questions corrigées et maintien des archives. Notice V1.7. Contrôles publics sur ordinateur et à 390 px. [Registre](../deploiement/EXPLOITATION-PRIVEE.md#registre-de-publication-pages). |
| **Publication du 3 décembre** | [Pages #72](https://github.com/Vladoche/mon-bprea/actions/runs/47088612642), le 3 décembre. Synthèse, SIG, analyse financière et diagnostic dans le cas annuel v2 à onze étapes. Notice V1.6. [Registre et portée de la recette](../deploiement/EXPLOITATION-PRIVEE.md#registre-de-publication-pages) · [Matrice de couverture](SOURCES-COMPTABILITE-UC4.md#qualification-du-lot-uc4-c). |
| **Déployé** | [Pages #74](https://github.com/Vladoche/mon-bprea/actions/runs/48012254574), le 8 décembre. Examen UC4 les 28 et 29 janvier 2027 pour toute la promotion. Recette publique sur ordinateur et à 390 px. |
| **Publication du 7 décembre** | [Pages #73](https://github.com/Vladoche/mon-bprea/actions/runs/47768900180), le 7 décembre. Agronomie et diagnostic de sol, [PR #104](https://github.com/Vladoche/mon-bprea/pull/104). 19 leçons, 57 questions de QCM, 72 questions Drill, 19 familles ciblées et un diagnostic en sept étapes. Notice V1.7. [Sources](SOURCES-AGRONOMIE-UC3.md) · [Architecture](../architecture/ARCHITECTURE.md#entraînement-agronomique-uc3). |
| **Distribution séparée** | Admin Windows 2.3.0 au contrat calendrier, point de reprise à douze tables reconnu sur le poste opérateur. [Requalification](../deploiement/EXPLOITATION-PRIVEE.md#qualification-prod-du-30-novembre-2026). |
| **Planifié** | Validation des disponibilités UCARE et des autres sessions officielles. La consolidation des tests du lot C est reportée. [Matrice de couverture](../validations/VALIDATION-AUDIT-TECHNIQUE-LOT-B.md#couverture-existante-et-préparation-du-lot-c). |

La recette du 3 décembre retrouve le SHA de #72 dans un navigateur neuf
et après rechargement d’un onglet UC4-B. Sur le SHA de fusion, 927 tests
Vitest et 301 scénarios Chromium ont réussi. Les huit migrations et les
douze tables applicatives concordent avec le schéma présent en PROD.
La recette hébergée en visiteur a été complétée par la lecture de la
progression, du Drill, du Calendrier et du Parcours dans la session de
l’exploitant. [Résultat de la recette connectée](../deploiement/EXPLOITATION-PRIVEE.md#recette-connectée-du-3-décembre-2026).
La récupération avec lien, les écritures et l’isolation entre comptes ont
été exercées sur une stack Supabase de CI avec des comptes fictifs.

Après #68, la lecture HTTP du 22/11 a retrouvé le SHA publié dans les ressources
des 19 pages HTML. Elle a confirmé la notice V1.4, le callback, l’entrée
Parcours et les fichiers de son module. Les inscriptions publiques et anonymes
restent fermées. Le [registre](../deploiement/EXPLOITATION-PRIVEE.md#registre-de-publication-pages)
conserve la portée du relevé.

La recette publique UC4-A du 30/11 a confirmé le SHA Pages #70 sur les
20 routes HTML. Elle a vérifié l’UC4, la lecture d’un cours, l’ouverture
de son QCM, l’entraînement sur le bilan et l’aperçu du Drill en visiteur.
Les tests de synchronisation relèvent de la [CI de la PR #97](https://github.com/Vladoche/mon-bprea/pull/97/checks) sur stack isolée.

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

Pages #74 sert les rubriques pédagogiques, le calendrier de formation et le Parcours.

| Module | État / dernier jalon majeur | Limites importantes | Référence |
| --- | --- | --- | --- |
| Navigation et accueil | Header/footer 2027, accueil panoramique ; #59–#61 | Reprise seulement depuis une activité datée fiable | [Navigation](../architecture/NAVIGATION.md) |
| Mes cours | Sept UC/UCARE, progression réelle, anecdote après les UC ; #60 | 11 cours approfondis UC3 et 9 cours approfondis UC4 sur Pages | [Architecture](../architecture/ARCHITECTURE.md) |
| Pages UC | Quatorze chapitres de comptabilité UC4 sur Pages | Les 59 leçons sont accessibles sans compte | [Sources et conventions](SOURCES-COMPTABILITE-UC4.md) |
| Lecture des cours | Sommaire interne et mise en page de lecture ; #63 | Textes et QCM UC4 chargés à la demande, complétion et persistance existantes | [Architecture](../architecture/ARCHITECTURE.md#entraînement-comptable-uc4) |
| QCM | Présentation 2027 PR3 lot 2 fusionnée #65, contrats historiques conservés | La reprise datée repose sur les tentatives historisées | [Cours/QCM](../architecture/COURSE-QUIZ-SYNCHRONISATION-CLIENT.md) |
| Drill | Dix exercices distincts par UC/semaine, brouillons et entraînements séparés | 132 questions UC3 et 150 questions UC4 sur Pages | [Mode Drill](../architecture/MODE-DRILL.md) |
| Entraînement agronomique | 19 familles et diagnostic de sol complet | Huit brouillons locaux par espace, sur le navigateur utilisé | [Architecture](../architecture/ARCHITECTURE.md#entraînement-agronomique-uc3) |
| Entraînement comptable | 53 familles ciblées et cas annuel v2 sur Pages | Brouillons dans le navigateur. Le cas v1 reste lisible et peut être prolongé sur une copie. | [Architecture](../architecture/ARCHITECTURE.md#entraînement-comptable-uc4) |
| Tableau de bord | Présentation 2027 fusionnée en PR3 lot 4 (#69), statistiques Drill et synthèse partagée | Les indicateurs portent sur les premières réponses validées. [Validation du lot 4](../validations/VALIDATION-UI-2027-PR3-LOT4.md) | [Dashboard](../architecture/DASHBOARD.md) |
| Calendrier | Quarante semaines, personnalisation synchronisée depuis #69, examen UC4 commun depuis #74 | Les disponibilités UCARE et les autres sessions officielles restent à confirmer. Les écritures calendaires et les conflits sont qualifiés sur comptes fictifs. | [Architecture du calendrier](../architecture/ARCHITECTURE.md#calendrier-de-formation-personnel) |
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

L’UC4 compte 59 leçons, 177 questions de QCM, 150 questions Drill et 53
familles. Le cas annuel va jusqu’au diagnostic. Les conventions CFPPA de
CAF/CREN, du ratio de solvabilité bancaire et du revenu disponible restent
à confirmer. La notice V1.6 couvre les réponses et brouillons locaux. [Contrat UC4](../architecture/ARCHITECTURE.md#entraînement-comptable-uc4).

Le lot UC3-B développe les amendements, la fertilisation et l’irrigation.
UC3-C couvre la fermoscopie, la durabilité, le carnet de bord et l’évaluation UC3. Le poids de la ligne aquatique et le périmètre de la règle des 5 % pour la diversité restent à confirmer auprès du CFPPA. Un chantier distinct est prévu pour les fiches de révision par UC.

1. Compléter les référentiels UCARE et sessions dès disponibilité de
   sources confirmées.
2. Préparer le renouvellement de la sauvegarde dès le 6 décembre et obtenir
   un point restauré avant le 7 décembre à 16:54:47 UTC.
   [Échéances de sauvegarde](../deploiement/EXPLOITATION-PRIVEE.md#qualification-prod-du-30-novembre-2026).
3. Obtenir les décisions d’ouverture et les autorisations individuelles de
   collecte et d’invitation. [Actions d’exploitation](../deploiement/ARBITRAGES-FINAUX-PREOUVERTURE.md).
