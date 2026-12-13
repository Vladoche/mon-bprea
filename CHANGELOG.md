# Changelog

Historique synthétique du code et de sa documentation, sans versionnement SemVer
du frontend. Les rubriques datées suivent les fusions UTC, sauf repère de
publication explicite. Une fusion ne prouve pas une publication : consulter
l’[état actuel](docs/developpement/ETAT-DU-PROJET.md) et le
[registre Pages](docs/deploiement/EXPLOITATION-PRIVEE.md#registre-de-publication-pages).
La version de l’application Windows reste propre à cet outil.

## Non publié

- **Requalification des sauvegardes Admin après migration**. L’outil contrôle le
  schéma à partir des migrations embarquées, conserve les générations précédentes
  et active la nouvelle preuve après restauration isolée. Le point avant Parcours
  conserve son propre périmètre de dix tables.
  [PR #89](https://github.com/Vladoche/mon-bprea/pull/89).

- **Contrôles automatiques des mises à jour documentaires**. Pages calcule
  l’empreinte de la notice et vérifie son contenu, ses liens et son rendu.
  Les préflights Pages, hors ligne et Windows retirent l’approbation
  documentaire. La V1.4 précise les fonctions disponibles dans le Parcours.
  [PR #88](https://github.com/Vladoche/mon-bprea/pull/88) · [Procédure](docs/rgpd/SPECIFICATION-INFORMATION-PUBLIQUE.md#versions-et-contrôles-automatiques).

- **Mon parcours BPREA**. Le Profil permet de déclarer les UC suivies, la dispense
  d’UC1, les UCARE, les épreuves et leurs échéances. Les choix et le brouillon
  sont isolés par compte, avec synchronisation explicite et contrôle des révisions.
  La notice V1.4 décrit ce traitement. [PR #86](https://github.com/Vladoche/mon-bprea/pull/86) · [Architecture](docs/architecture/ARCHITECTURE.md#mon-parcours-bprea).

- **Audit technique et chargement des rubriques**. Chargement des modules
  selon la page avec état de reprise, sauvegardes de cours isolées après un
  changement de compte, synthèse Drill relue au retour et après une panne,
  recherche et focus conservés dans la bibliothèque. [PR #85](https://github.com/Vladoche/mon-bprea/pull/85) · [Mesures et matrice E2E](docs/validations/VALIDATION-AUDIT-TECHNIQUE-LOT-B.md).
- **Admin Windows 2.3 et capacité de dix comptes**. Décision du 20 novembre
  2026, avec une place exploitant et neuf places participantes. Inventaire Auth
  complet exigé dans les circuits de création et places restantes affichées dans
  Admin. Cadrage, registre et notice V1.3 candidate mis à jour. [PR #84](https://github.com/Vladoche/mon-bprea/pull/84) · [Décision](docs/rgpd/CADRAGE-MON-BPREA.md#périmètre-acté).

- **Hygiène Git après livraison**. Inventaire au démarrage, isolation des tâches
  et contrôle du distant avant le nettoyage des builds et worktrees de la tâche.
  [PR #83](https://github.com/Vladoche/mon-bprea/pull/83).

- **Assainissement documentaire**. Guides d’exploitation et de cadrage renommés,
  état Git/Pages et procédures de publication actualisés, références historiques
  conservées. [PR #87](https://github.com/Vladoche/mon-bprea/pull/87).

## Publication Pages du 13 décembre 2026 — #78

- **UC3-C · Fermoscopie, durabilité et évaluation**. Six cours approfondis, 155 QCM, 60 questions Drill et 20 familles ciblées. Diagnostic global en onze étapes, radar, comparaison de scénarios, préparation au carnet de bord et à l’entretien. Brouillons locaux volontaires et notice V1.8. [PR #112](https://github.com/Vladoche/mon-bprea/pull/112) · [Sources](docs/developpement/SOURCES-AGRONOMIE-UC3.md#uc3-c--fermoscopie-durabilité-et-évaluation).

[Publication Pages #78](https://github.com/Vladoche/mon-bprea/actions/runs/49145298382).

## Publication Pages du 9 décembre 2026 — #77

- **UC3-B · Amendements, fertilisation et pilotage de l’irrigation**. Six cours
  approfondis et 160 questions de QCM portent l’UC3 à onze cours et 267 questions.
  Le Drill UC3 passe à 132 questions. Le diagnostic suit la parcelle sur
  quatorze étapes et reprend les brouillons historiques à sept étapes.
  [PR #110](https://github.com/Vladoche/mon-bprea/pull/110) · [Sources](docs/developpement/SOURCES-AGRONOMIE-UC3.md#uc3-b--amendements-fertilisation-et-eau).

[Publication Pages #77](https://github.com/Vladoche/mon-bprea/actions/runs/48362307069). Notice V1.7.

## Publication Pages du 8 décembre 2026 — #76

- **Cours UC3 et UC4 approfondis**. Les 78 leçons donnent cinq cours
  d’agronomie et neuf de comptabilité, avec sommaires, cas résolus et QCM
  associés. Les archives conservent les URL, la progression et les QCM
  d’origine. [PR #108](https://github.com/Vladoche/mon-bprea/pull/108) ·
  [Relevé et qualification](docs/developpement/REFONTE-COURS-UC3-UC4.md).

[Publication Pages #76](https://github.com/Vladoche/mon-bprea/actions/runs/48127120670). Notice V1.7.

## Publication Pages du 8 décembre 2026 — #74

- **Examen UC4 les 28 et 29 janvier 2027**. Deux journées complètes dans
  le calendrier commun de la promotion 2026–2027. Une date indicative
  du Parcours sur ces jours reste enregistrée et la période officielle
  s’affiche une seule fois dans l’agenda.
  [PR #106](https://github.com/Vladoche/mon-bprea/pull/106) · [Publication Pages](https://github.com/Vladoche/mon-bprea/actions/runs/48012254574).

## Publication Pages du 7 décembre 2026 — #73

- **UC3-A — Agronomie et diagnostic de fertilité**. Quinze nouvelles leçons,
  quatre leçons historiques enrichies, 45 questions de QCM et 60 questions
  Drill supplémentaires. L’entraînement comporte un triangle des textures,
  19 familles ciblées et des diagnostics complets de parcelles fictives. Les
  brouillons restent dans le navigateur. La notice V1.7 décrit leur reprise. [PR #104](https://github.com/Vladoche/mon-bprea/pull/104).
  [Sources](docs/developpement/SOURCES-AGRONOMIE-UC3.md) · [Architecture](docs/architecture/ARCHITECTURE.md#entraînement-agronomique-uc3). [Publication et recette](https://github.com/Vladoche/mon-bprea/actions/runs/47768900180).

## Publication Pages du 3 décembre 2026 — #72

- **UC4-C — Synthèse et diagnostic agricoles**. Cinq chapitres, 24 leçons,
  72 questions de QCM, 60 questions Drill et 23 familles ciblées autour
  des comptes annuels, des SIG, des ateliers, du financement et du dégressif.
  Le cas annuel v2 va jusqu’au diagnostic et accepte la prolongation d’une
  copie des cas v1. [Architecture](docs/architecture/ARCHITECTURE.md#entraînement-comptable-uc4) ·
  [Couverture et conventions](docs/developpement/SOURCES-COMPTABILITE-UC4.md#qualification-du-lot-uc4-c) ·
  [PR #100](https://github.com/Vladoche/mon-bprea/pull/100).

## Publication Pages du 2 décembre 2026 — #71

- **Comptabilité agricole UC4-B**. Cinq chapitres, vingt leçons, soixante
  questions de QCM et cinquante questions Drill. Quinze familles ciblées et
  un cas annuel interactif de l’inventaire d’ouverture à la balance de clôture,
  avec correction des reports et sauvegarde des brouillons sur l’appareil.
  La notice V1.6 documente ce stockage. [PR #99](https://github.com/Vladoche/mon-bprea/pull/99) · [Architecture](docs/architecture/ARCHITECTURE.md#entraînement-comptable-uc4).

## Publication Pages du 30 novembre 2026 — #70

- **Comptabilité agricole UC4**. Quatre chapitres, quinze leçons et leurs
  QCM, quarante questions Drill et quinze familles d’exercices interactifs
  à trois niveaux. Les bilans, plans d’amortissement et journaux se
  complètent dans le navigateur avec indices et corrections.
  [PR #97](https://github.com/Vladoche/mon-bprea/pull/97) · [Registre Pages](docs/deploiement/EXPLOITATION-PRIVEE.md#registre-de-publication-pages).

## Publication Pages du 30 novembre 2026 — #69

- **Calendrier de formation personnel**. Le planning CFPPA 2026–2027 suit les
  choix du Parcours, dont les trois statuts UC1. Le calendrier permet de modifier
  ou masquer un bloc, d’ajouter une activité et d’importer un planning JSON.
  Les données sont synchronisées par compte avec résolution des conflits.
  La notice V1.5 et le contrat de sauvegarde couvrent le nouveau domaine.
  [PR #94](https://github.com/Vladoche/mon-bprea/pull/94) · [Registre Pages](docs/deploiement/EXPLOITATION-PRIVEE.md#registre-de-publication-pages).

## Publication Pages du 20 novembre 2026 — #65 à #67

La refonte 2027 jusqu’à #82, dont les changements des 15 et 16 novembre ci-dessous,
est servie par Pages #67. [Registre Pages](docs/deploiement/EXPLOITATION-PRIVEE.md#registre-de-publication-pages).

- **Continuité des palettes entre les pages**. La palette du compte reconnu
  s’applique avant les feuilles de style. Les modes saisonnier et personnalisé
  sont exclusifs, avec une luminosité indépendante. [PR #82](https://github.com/Vladoche/mon-bprea/pull/82).

- **Profil simplifié, couleurs personnalisées et continuité clair/sombre**.
  Retrait du panneau cours/QCM et des imports d’apparence du profil.
  Sauvegardes automatiques et reprises contextuelles, roue chromatique et
  préférences synchronisables après migration. La luminosité d’une session
  déjà vérifiée est reprise avant CSS. [PR #81](https://github.com/Vladoche/mon-bprea/pull/81) ·
  [Validation](docs/validations/VALIDATION-PROFIL-COULEURS-THEME.md).

- **Approbation de la notice V1.2**. Décision du 20 novembre 2026 enregistrée
  pour le texte exact, avec contrôles ciblés du profil et de l’artefact Pages.
  V1.2 publiée à partir du run #65.
  [PR #80](https://github.com/Vladoche/mon-bprea/pull/80) ·
  [Validation](docs/validations/VALIDATION-APPROBATION-NOTICE-V1-2.md).

- **Recette finale de préproduction 2027**. Notice V1.2 candidate et parcours
  de copie, d’effacement et de clôture via le contact officiel. Vérification
  de la conservation des données et répétition locale de la mise à niveau et
  du repli Pages. Approbation recueillie ensuite dans #80.
  [PR #79](https://github.com/Vladoche/mon-bprea/pull/79) ·
  [Recette](docs/validations/VALIDATION-RECETTE-FINALE-2027.md).

- **Harmonisation graphique 2027, PR5 lot 2**. Les commandes autonomes des
  parcours pédagogiques, du calendrier et du compte reprennent les surfaces
  du header. Les flèches du calendrier restent compactes et le champ mois
  natif adopte les repères communs des formulaires. [PR #78](https://github.com/Vladoche/mon-bprea/pull/78) ·
  [Validation](docs/validations/VALIDATION-UI-2027-PR5-LOT2.md).

- **Mon profil 2027, PR5 lot 1**. Compte, apparence et synchronisation des
  cours et QCM dans trois sections avec accès direct. Le profil affiche le
  pseudo confirmé et guide la sauvegarde. Export JSON, restauration JSON et
  effacement sortent du profil partagé. Le contact reste accessible pour les
  demandes de copie ou de suppression.
  [PR #77](https://github.com/Vladoche/mon-bprea/pull/77) ·
  [Validation](docs/validations/VALIDATION-UI-2027-PR5-LOT1.md).

- **Photothèque botanique enrichie**. 24 plantes à reconnaître, ouverture des
  Légumineuses et 11 comparaisons documentées qui favorisent les propositions
  proches. Les corrections distinguent bonnes et mauvaises réponses par une
  animation brève qui respecte la préférence de mouvement réduit.
  [PR #75](https://github.com/Vladoche/mon-bprea/pull/75) ·
  [Intégration à main #76](https://github.com/Vladoche/mon-bprea/pull/76).

- **Reconnaissance botanique 2027, PR4 lot 4**. Sélection des catégories et des
  modes accessible au clavier, photographies non recadrées avec des crédits dépliables,
  corrections structurées et résultats lisibles sur mobile. La durée mesurée
  figure à côté du nombre d’expirations du chrono. Les commandes de jeu et
  d’import reprennent les surfaces du header. Le suivi est réservé aux comptes
  et aux problèmes de stockage. [PR #74](https://github.com/Vladoche/mon-bprea/pull/74) ·
  [Validation](docs/validations/VALIDATION-UI-2027-PR4-LOT4.md).
- **Ressources documentaires 2027, PR4 lot 3**. Recherche et filtres plus
  lisibles, critères avancés actifs visibles, cartes et aperçus pédagogiques
  harmonisés avec les commandes du header et de l’ITK. La vérification des PDF
  applique sa limite de lecture en octets. [PR #73](https://github.com/Vladoche/mon-bprea/pull/73) ·
  [Validation](docs/validations/VALIDATION-UI-2027-PR4-LOT3.md).
- **Générateur ITK 2027, PR4 lot 2**. Paramètres de culture regroupés,
  synthèse et chronologie adaptées au mobile, boutons assortis au header,
  feuille imprimée allégée et actions de sauvegarde explicites. Les calculs,
  exports CSV et décisions de synchronisation suivent les contrats existants.
  [PR #72](https://github.com/Vladoche/mon-bprea/pull/72) et
  [validation](docs/validations/VALIDATION-UI-2027-PR4-LOT2.md).
- **Calendrier de formation 2027, PR4 lot 1**. Navigation mensuelle et grille
  modernisées, accès à l’agenda du jour depuis les compteurs, fiches détaillées
  adaptées au clavier et au mobile. Les dates de formation proviennent du même
  fichier JSON. [PR #71](https://github.com/Vladoche/mon-bprea/pull/71) et
  [validation](docs/validations/VALIDATION-UI-2027-PR4-LOT1.md).
## Administration Windows — fusions des 17 et 18 novembre 2026

- **Mon BPREA Admin 2.2 — invitations expirées**. Renouvellement depuis **Récupérer un compte** sur le même UUID Auth. La copie vérifie l’invitation en cours, le journal garde les générations protégées et le réglage de 24 heures est relu auprès de Supabase. [PR #70](https://github.com/Vladoche/mon-bprea/pull/70) · [Validation](docs/validations/VALIDATION-ADMIN-INVITATIONS-EXPIREES.md).
- **Tableau de bord 2027, clôture de PR3 (lot 4)**. Synthèse responsive,
  graphiques hebdomadaires consultables au clavier et au toucher, comparaison
  des UC et repères de révision par notion. Les mêmes données et calculs
  alimentent les indicateurs. [PR #69](https://github.com/Vladoche/mon-bprea/pull/69)
  et [validation](docs/validations/VALIDATION-UI-2027-PR3-LOT4.md).
- **Mon BPREA Admin 2.1**, fusionné le 18/11 à 12:27:27 UTC sur `fc5fcad`.
  Raccordement de l’historique protégé sur Windows,
  configuration et maintenance des sauvegardes depuis l’application. La création
  PROD dépend d’une archive récente restaurée et vérifiée, du journal et de
  l’inventaire courant. [PR #68](https://github.com/Vladoche/mon-bprea/pull/68)
  et [qualification de la première invitation](docs/validations/VALIDATION-PREMIERE-INVITATION-PROD.md).
- **Mon BPREA Admin V2 — administration simplifiée** : trois actions principales,
  configuration Windows intégrée et mémorisation automatique chiffrée de la clé,
  liens protégés par DPAPI, récupération du mot de passe, de l’adresse ou des deux
  sans cases d’attestation. Journaux et barrières de non-répétition conservés,
  sans preuve de consentement inventée. Exécutable autonome et recette locale
  réelle avec conservation des UUID/données, suppression d’A, témoin B préservé
  et restauration réconciliée. Suppression PROD toujours bloquée, aucun changement
  PROD ni publication Pages. [PR #67](https://github.com/Vladoche/mon-bprea/pull/67).
  [Guide](tools/mon-bprea-admin/README.md),
  [architecture et limites](tools/mon-bprea-admin/DEVELOPPEMENT.md),
  [validation](docs/validations/VALIDATION-ADMIN-V2.md).

## 2026-11-16

### Modifié — [#66](https://github.com/Vladoche/mon-bprea/pull/66), Drill hebdomadaire PR3 lot 3

Sélection UC et semaines, cartes de questions, progression des premières réponses,
corrections, entraînements et historique modernisés. Brouillons, snapshots et
synchronisation conservés ; mises à jour ciblées pour préserver focus et lecture.
Fusion le 16/11 à 20:39:05 UTC,
`7115b722352ba5e951a1ae29bdc4e69f07938c02`, sans publication Pages.
[Validation](docs/validations/VALIDATION-UI-2027-PR3-LOT3.md).

### Modifié — [#65](https://github.com/Vladoche/mon-bprea/pull/65), QCM de cours PR3 lot 2

Cartes de questions/réponses, compteur de saisie, corrections explicites, résultat
et sauvegarde distincts, historique et retry conservés. Fusion le 16/11 à
18:52:04 UTC, `2322aab6424961f2afdc78a4bfe49e608262c0ef`, sans publication Pages.
[Validation](docs/validations/VALIDATION-UI-2027-PR3-LOT2.md).

### Corrigé — [#64](https://github.com/Vladoche/mon-bprea/pull/64), clair/sombre entre pages

Le clic lune/soleil conserve le choix visiteur via la clé existante ; préférences
personnelles et refus de stockage préservés. Fusion le 16/11 à 15:04:49 UTC,
`456e844152a5be65598e891c9c53b8fb619524f0`, sans publication Pages.

### Modifié — [#63](https://github.com/Vladoche/mon-bprea/pull/63), UC et lecture PR3 lot 1

Chapitres et cartes de cours délimités, unités vides, typographie de lecture,
sommaire interne, tableaux défilants et fin de cours. Contenus, ressources,
progression et synchronisation conservés ; interfaces QCM/Drill/statistiques
hors refonte. Fusion le 16/11 à 14:38:57 UTC,
`9de353168d5ddc9a9ecd02ac7fdaa6f0e1bc9d98`, sans publication Pages.
[Validation](docs/validations/VALIDATION-UI-2027-PR3-LOT1.md).

### Documenté — [#62](https://github.com/Vladoche/mon-bprea/pull/62), état et historique

État central du projet, changelog, registre Pages et guides synchronisés avec le
code. Fusion le 16/11 à 13:53:25 UTC, `ae1d66f8c98360928d64a395a155c52f8eb972f4`.
Cette maintenance ne publie pas le site et ne renouvelle pas les preuves PROD.

### Corrigé — [#61](https://github.com/Vladoche/mon-bprea/pull/61), PR2b/PR2c

Accueil panoramique avec visuel local, carnets et hubs harmonisés ; menus ancrés
à leurs contrôles, états actif/ouvert distincts et hover stable. URL, données et
calculs conservés. [Validation](docs/validations/VALIDATION-UI-2027-PR2B.md).

## 2026-11-15

### Modifié — [#60](https://github.com/Vladoche/mon-bprea/pull/60), accueil et hubs PR2

Refonte de l’accueil, Mes cours, S’exercer et Outils, avec progression et reprise
fiables. Anecdote réservée à Mes cours, bandeau d’examen retiré de l’accueil et
commandes détaillées cours/QCM déplacées dans Profil ; sauvegardes automatiques
conservées. [Validation](docs/validations/VALIDATION-UI-2027-PR2.md).

### Ajouté — [#59](https://github.com/Vladoche/mon-bprea/pull/59), fondations graphiques PR1

Tokens, header/footer communs, navigation, paramètres d’apparence dans Profil et
harmonisation de Contact/Confidentialité sans changement du texte approuvé.
[Validation](docs/validations/VALIDATION-UI-2027-PR1.md).

### Ajouté — [#58](https://github.com/Vladoche/mon-bprea/pull/58), Admin Windows V1.2

Préparation graphique de clôture, journal compatible et stockage Auth Windows
facultatif. **Suppression PROD bloquée** dans la distribution ; exécuteur testé
uniquement sur stack fictive locale. [Guide et limites](tools/mon-bprea-admin/README.md).

## 2026-11-14

### Ajouté — [#57](https://github.com/Vladoche/mon-bprea/pull/57), Admin Windows V1.1

Récupération assistée d’un compte confirmé sélectionné, contrôles d’identité,
lien privé et journal durable partagé avec le circuit Node.
[Guide](tools/mon-bprea-admin/README.md).

## 2026-11-12

### Ajouté — [#56](https://github.com/Vladoche/mon-bprea/pull/56), Admin Windows V1

Application autonome pour consulter les comptes Auth et inviter individuellement,
avec préflight, confirmation et conservation privée des opérations.
[Guide et distribution](tools/mon-bprea-admin/README.md).

## 2026-11-08

### Qualifié — [#55](https://github.com/Vladoche/mon-bprea/pull/55), circuit de clôture

Circuit opérateur droits/clôture, suppression native et réconciliation après
restauration qualifiés avec comptes fictifs isolés ; aucune suppression réelle
PROD. [Preuves](docs/deploiement/EXPLOITATION-PRIVEE.md#qualification-opérationnelle-de-p0-13--8-novembre-2026).

### Qualifié — [#54](https://github.com/Vladoche/mon-bprea/pull/54), sauvegarde applicative

Premier point applicatif des dix tables restauré et vérifié en PostgreSQL isolé.
RPO satisfait à cet instant ; Auth et reprise complète hébergée restent exclus.
[Preuve datée](docs/deploiement/EXPLOITATION-PRIVEE.md#point-de-reprise-applicatif-du-8-novembre-2026).

### Qualifié — [#53](https://github.com/Vladoche/mon-bprea/pull/53), premier compte réel

Activation de l’exploitant et persistance cours/QCM/Drill après reconnexion sur
deux navigateurs ; pas de second compte ni de récupération réelle qualifiés.
[Recette](docs/deploiement/PLAN-PREOUVERTURE-PRIVEE.md#recette-du-seul-compte-exploitant--8-novembre-2026).

### Corrigé / préparé — [#50](https://github.com/Vladoche/mon-bprea/pull/50), [#51](https://github.com/Vladoche/mon-bprea/pull/51), [#52](https://github.com/Vladoche/mon-bprea/pull/52)

Préparation du frontend Auth PROD et de la notice approuvée, verrouillage du
workflow sur lancement manuel autorisé, puis correction de la validation de
notice avant dépôt Pages. #52 consigne la première publication Auth réussie,
événement distinct tracé dans le [registre Pages](docs/deploiement/EXPLOITATION-PRIVEE.md#registre-de-publication-pages).

### Ajouté — [#49](https://github.com/Vladoche/mon-bprea/pull/49), Auth sur invitation

Configuration d’accès privé, inscriptions publiques et anonymat fermés, et
exécuteur administratif distinct de liens individuels. Aucun quota serveur
de sept comptes déduit du plafond administratif.
[Contrat et preuves Auth](docs/architecture/AUTHENTIFICATION.md).

## 2026-11-07

### Qualifié — [#48](https://github.com/Vladoche/mon-bprea/pull/48), installation initiale PROD

Installation autorisée P puis M1–M5 et contrôles de structure, permissions et RLS,
avec archive initiale préservée. La qualification locale préalable et les limites
de reprise restent distinctes des comportements hébergés.
[Runbook et résultat](docs/architecture/RUNBOOK-SUPABASE-PROD-6-6-0.md).
