# Architecture de Mon BPREA

## Organisation et points d’entrée

Le frontend est statique : les **19 pages HTML publiques** restent à la racine, avec leurs URL, paramètres et identifiants. Elles couvrent l’accueil, les rubriques, les cours et exercices, les outils, le calendrier, le Tableau de bord, les pages Auth/profil, le contact public et la confidentialité. Les modules ES sont chargés directement par le navigateur, sans framework ni compilation applicative. Le SDK Supabase est préparé et versionné dans `assets/vendor/supabase.js`.

Supabase Auth/PostgreSQL fournit le backend des espaces personnels lorsque l’environnement est explicitement configuré. Le défaut `assets/auth-config.json` reste désactivé. Le [contrat Auth](AUTHENTIFICATION.md) et les contrats de synchronisation décrivent les comportements du compte ; l’[état du projet](../developpement/ETAT-DU-PROJET.md) porte les jalons, la publication et les prochaines actions.

`assets/` regroupe déjà les domaines par préfixes (`drill-`, `dashboard-`, `calendar-`, `daily-`, etc.). Préserver les imports, liens HTML et chemins JSON limite le risque sur le préfixe GitHub Pages et le versionnement des ressources. Les PDF publics restent dans `documents/` avec leurs adresses existantes.

Les sources éditables de navigation, événements, ressources, questions Drill, botanique et anecdotes sont en JSON versionné. `content.js` conserve les UC, cours, QCM et données ITK. Aucun identifiant pédagogique ne doit être changé pour faciliter un déplacement ou un test.

## Dépendances et frontières

| Domaine | Données et calcul | Interface et contrat |
| --- | --- | --- |
| Auth et profils | `supabase-client.js`, `auth-service.js`, privilèges SQL/RLS | `auth-header.js`, `auth-pages.js` · [Auth](AUTHENTIFICATION.md) |
| Cours et QCM | `course-quiz-service.js`, cache personnel et historique visiteur ; `exam-stats.js` | `app.js`, présentation UC/lecture dans `learning-pages.js`, QCM dans `course-quiz-page.js` et styles dédiés · [Synchronisation cours/QCM](COURSE-QUIZ-SYNCHRONISATION-CLIENT.md) |
| Drill | `drill-bank.js`, `drill-engine.js`, stockage visiteur et service personnel | `drill.js` · [Moteur](MODE-DRILL.md), [client](DRILL-SYNCHRONISATION-CLIENT.md), [backend](DRILL-SYNCHRONISATION-BACKEND.md) |
| Comptabilité UC4 | Catalogue commun, `accounting-model.js`, `accounting-exercises.js`, `accounting-evaluation.js` | `accounting-ui.js` · [Contrat](#entraînement-comptable-uc4), [sources](../developpement/SOURCES-COMPTABILITE-UC4.md) |
| Tableau de bord | `dashboard-data.js`, `dashboard-stats.js` ; vue validée du visiteur ou du compte | `dashboard.js`, synthèse de `section-hubs.js` · [Dashboard](DASHBOARD.md) |
| Botanique | Banque, moteur et store visiteur ; synchronisation personnelle | `botanical.js` · [Reconnaissance](RECONNAISSANCE-PLANTES.md), [client](BOTANICAL-SYNCHRONISATION-CLIENT.md) |
| ITK et apparence | `content.js`, `settings-service.js`, `theme-init.js` | `app.js`, `appearance.js` · [Synchronisation](ITK-APPEARANCE-SYNCHRONISATION-CLIENT.md), [thèmes](THEMES.md) |
| Calendrier et examens | `calendar-data.js`, statistiques QCM et Drill distinctes | `calendar.js`, `exam-preparation.js` ; détails ci-dessous |
| Accueil et hubs 2027 | `learning-overview.js`, progression vérifiée issue du service cours/QCM | `section-hubs.js`, `section-hubs.css`, visuel local responsive ; reprise seulement depuis un QCM valide daté |
| Design system et apparence | Tokens sémantiques, saisons, luminosité et ambiance locale | `style.css`, `theme-init.js`, `appearance.js`, `footer.js` ; paramètres dans Profil, icône clair/sombre dans le header |
| Navigation | `navigation.json`, UC de `content.js` | `navigation.js`, `auth-header.js`, `navigation.css`, `breadcrumbs.js`, `section-hubs.js` · [Navigation](NAVIGATION.md) |
| Ressources | `resources.json`, PDF publics ; `resources.js` | `resource-library.js` · [Ressources](RESSOURCES.md) |
| Anecdote | `daily-facts.json`, date Paris, rotation et masquage en mémoire de page | `daily-fact.js` · [Anecdotes](ANECDOTES.md) |
| Données personnelles | Services d’export, restauration et effacement local | [Export](EXPORT-DONNEES-PERSONNELLES.md), [restauration](RESTAURATION-DONNEES-PERSONNELLES.md), [suppression](SUPPRESSION-DONNEES-PERSONNELLES.md) |

`app.js` orchestre le rendu selon `data-page` et charge les modules de domaine à la demande depuis #85. Il conserve la notation QCM, les interactions asynchrones de sauvegarde et le rendu ITK. La présentation QCM est déléguée à `course-quiz-page.js`, avec `course-quiz-page.css` chargé uniquement dans `exercices.html`. La présentation UC/lecture est déléguée à `learning-pages.js` ; `learning-pages.css` n’est chargée que par `uc.html` et `cours.html`. Le sommaire est dérivé des vrais titres après rendu, sans suivi ni clé de position. L’accueil et les hubs sont délégués à `section-hubs.js` ; `learning-overview.js` calcule une synthèse de cours et une reprise datée depuis la source vérifiée, sans nouvelle clé de suivi. Le hero utilise des WebP locaux ; l’anecdote est chargée uniquement après les UC dans Mes cours. La synchronisation cours/QCM continue en arrière-plan sur le profil et les pages pédagogiques. Les reprises et conflits se traitent dans les notices contextuelles des pages pédagogiques. Extraire seulement la logique utile au comportement modifié et la réutiliser dans le site ; ne pas importer un module d’interface uniquement pour calculer.

Les statistiques du Tableau de bord et la synthèse de S’exercer partagent les premières réponses Drill validées. Le taux global est pondéré par le nombre d’exercices réalisés. Les questions non réalisées, les tentatives QCM et les entraînements Drill ne doivent pas être mélangés. Les contrats de domaine précisent les dates et les limites d’interprétation.

Le démarrage conserve un header commun et charge les modules spécialisés à l’ouverture de leur rubrique. L’Apparence prépare toujours le thème avant les feuilles de style. Si le module d’une rubrique est indisponible, la navigation reste utilisable et le contenu peut être rechargé. S’exercer relit sa source après un retour navigateur et relance le service de synchronisation pour une lecture personnelle en erreur.

## Stockage et conservation des données

| Stockage | Données et invariants |
| --- | --- |
| `bprea-demo-progress-v1` | Cours terminés, meilleurs scores, tentatives QCM et archives visiteur compatibles |
| `bprea-demo-drill-v1` | Séries, copies versionnées des questions, brouillons, premières réponses et entraînements séparés |
| `monbprea.botanical.v1` | Historique botanique visiteur |
| Mémorisations ITK et apparence | Choix conservés sur demande ; anciens formats préservés et repris explicitement selon les guides de domaine |
| IndexedDB personnel | Caches, conflits et opérations en attente isolés par environnement/projet/UUID Auth |
| IndexedDB d’entraînement comptable | Jusqu’à huit instantanés de cas annuels par espace. Copie, reprise et effacement depuis l’entraînement. |
| Supabase/PostgreSQL | Données personnelles distantes ; RLS, grants et privilèges de colonnes contrôlent l’accès réel |

L’import visiteur vers un compte est volontaire. Les copies historiques et les données illisibles restent conservées. Une déconnexion masque les vues privées et invalide les requêtes sans supprimer la progression ni les opérations en attente. Une confirmation distante est nécessaire avant de promettre qu’une opération existe sur un autre appareil. Le cache personnel n’est pas chiffré ; l’appareil partagé et les XSS restent des risques à prendre en compte.

Le lecteur Drill valide les données avant les calculs. L’adaptateur Dashboard reste en lecture seule. Le stockage peut être bloqué, saturé ou contenir un ancien format : les tests vérifient les états d’erreur, la relecture persistée et la conservation des chaînes inconnues. Le repli `localStorage` ne garantit pas une transaction parfaite entre onglets, même lorsque les verrous Web Locks sont utilisés quand ils sont disponibles.

Les semaines Drill et l’anecdote suivent Europe/Paris ; les saisons et ambiances suivent le calendrier et l’heure du navigateur ; les événements utilisent des dates civiles et peuvent recevoir des horaires personnels. Les tests fixent l’instant et couvrent les transitions pertinentes sans changer ces conventions. L’expiration des JWT réels conserve le temps réel.

## Chemins, publication et outils

Les liens publics sont relatifs, sans `/` initial ni nom de dépôt codé en dur. Les JSON chargés par `new URL('./fichier.json', import.meta.url)` conservent leur relation au module. `scripts/prepare-pages.py` copie les HTML racine, les types publics autorisés dans `assets/` et les PDF de `documents/`, puis ajoute `.nojekyll`. Les versions CSS/JS/JSON s’appliquent à cette copie ; voir [CACHE.md](CACHE.md).

Le [workflow Pages](../../.github/workflows/deploy.yml) est déclenché uniquement par `workflow_dispatch` sur `main` avec `publish_auth_production=true`. Après contrôle de la décision et de la branche, il vérifie automatiquement la notice et calcule son SHA-256 LF. Il valide les paramètres publics et Auth PROD en lecture seule via `pages_release.py`, génère une configuration publique éphémère, puis prépare `site-public/` en mode production, versionne ses ressources au SHA, dépose l’artefact et le publie via `actions/deploy-pages`. Un push ou une fusion ne publie pas. Le [registre Pages](../deploiement/EXPLOITATION-PRIVEE.md#registre-de-publication-pages) sépare succès du workflow et recette hébergée. Les outils npm, configurations de tests, documentation, caches et rapports sont exclus de cette liste publique. La publication et les opérations PROD restent soumises à autorisation explicite.

Les configurations des outils sont dans `tests/`, les scripts locaux dans `scripts/`, et la structure attendue par Supabase CLI reste dans `supabase/`. Les migrations historiques ne sont ni renommées ni réécrites. Consulter les [commandes de test](../TESTS.md), la [politique de maintenance](../developpement/MAINTENANCE-DOSSIER-TMP.md) et le [guide des PDF](../../documents/README.md).

Les contrats de domaine sont dans ce dossier ; les preuves 6.6 restent dans [les validations en cours](../validations/), les rapports antérieurs dans [les archives](../archives/validations/). Chaque preuve garde la portée de son exécution et ne certifie pas les commits suivants.

## Entraînement comptable UC4

L’UC4 utilise le catalogue commun `lessons` de `content.js`. Les fiches
incluent l’identifiant stable, les liens d’exercice et le nombre de questions.
Le corps et les questions sont chargés à la demande, respectivement sur la
lecture du cours UC4 et son QCM. La progression des cours et les QCM conservent
leurs [contrats client](COURSE-QUIZ-SYNCHRONISATION-CLIENT.md). Les questions
hebdomadaires suivent le [contrat Drill](MODE-DRILL.md).

`comptabilite.html` charge le moteur d’entraînement dans le navigateur.
`generateExercise(id, seed, niveau, version)` renvoie une situation, ses
paramètres, ses champs attendus et ses corrections. Le niveau fait partie de
l’identité de la variante. Un changement des données générées à paramètres
identiques appelle une nouvelle version avant publication.
`accounting-model.js` calcule les montants en centimes entiers et arrondit les
rapports au plus proche, à la hausse en cas de demi-centime. La qualification
des conventions et des comptes figure dans le
[registre des sources](../developpement/SOURCES-COMPTABILITE-UC4.md).

Les 15 familles UC4-A utilisent le générateur v1, les 15 familles UC4-B
le générateur v2 et les 23 familles UC4-C le générateur v3. Les variantes restent
reproductibles par famille, seed, niveau et version. Les exercices ciblés
conservent leurs réponses pendant l’ouverture de la page. Le journal contrôle
les comptes, les montants, l’équilibre, la date et la référence indépendamment
de l’ordre des lignes. Le libellé libre est contrôlé pour sa présence.

### Cas pratique complet

Le parcours annuel est chargé à l’ouverture du mode dans
[`comptabilite.html?mode=cas`](../../comptabilite.html?mode=cas).
`generateAnnualCase(seed, niveau, type, version)` identifie une variante
`UC4B-ANNUEL` v1 par défaut pour les appels historiques ou `UC4C-ANNUEL` v2
pour les nouveaux cas créés dans l’interface. Les deux versions utilisent
les quatre mêmes types d’exploitation. Le niveau
ajoute des pièces, des tiers ouverts, un prêt, des échéances et des
ajustements. Les justificatifs, les inventaires et la période sont des
données fictives conservées avec le cas.

`buildPeriod(scenario)` produit le journal à partir de ces données.
Chaque écriture conserve son identifiant, sa date civile, la référence et
la nature de la pièce, sa phase, le libellé et le lien éventuel au fait
antérieur. De ce journal sont dérivés le grand livre courant, le grand livre
après opérations diverses et la balance avant résultat. Le contrat de
lecture expose `period`, `hypotheses`, `plan`, `journal`, `ledger` et
`balance`. Les lignes de balance portent compte, libellé, classification
métier, mouvements, soldes et identifiants des écritures sources. Les
postes soldés gardent leurs mouvements. Les montants des écritures sont en
centimes non négatifs et le solde d’un compte part de ses mouvements
effectifs. Les signes de variation des deux types de stock sont donnés dans
les énoncés.

Les sept premières étapes couvrent inventaire initial, bilan et écriture d’ouverture,
journal courant, grand livre, inventaire de clôture, opérations diverses et
balance. Le corrigé reste disponible à chaque étape. Le mode « Continuer
avec mes données » utilise les valeurs et écritures saisies en amont et
indique un écart propagé lorsque la réponse est cohérente avec cette base.
Une saisie inexploitable indique la pièce ou la valeur à corriger. Le
choix explicite des données corrigées recharge les tableaux fournis à
l’étape et conserve les réponses saisies. Le grand livre et la balance
gardent le journal comme source. Ils font apparaître les erreurs de report
sans injecter les reports erronés dans les mouvements comptables.

La version annuelle v2 poursuit avec compte de résultat, bilan de clôture,
indicateurs puis diagnostic. `accounting-synthesis.js` classe les soldes
signés et dérive les deux documents ainsi que les SIG et le bilan fonctionnel.
Une balance partielle de gestion peut produire un résultat. Le bilan
nécessite tous ses postes ou des annexes exhaustives. Le capital peut être
calculé s’il constitue la seule inconnue. Une immobilisation connue
uniquement en net conserve son brut et ses amortissements indéterminés.

`accounting-analytic.js` rapproche des lignes de journal identifiées et
les soldes du périmètre analytique. Les montants communs et les pièces
hors périmètre sont identifiés, avec une affectation par atelier explicite
dans les données. Le projet d’évolution recalcule son journal en ajoutant
des ventes, achats et encaissements fictifs à la même situation de départ.
L’argumentation du diagnostic reste en texte local. Le corrigé propose une
grille d’autoévaluation et les seules réponses structurées sont vérifiées.

Une erreur de résultat peut être correctement reportée au bilan et produire
un écart d’équilibre. L’étape de synthèse indique cet écart. La projection
financière requiert un bilan et des reclassements cohérents avec la base choisie.
Un ratio dont le dénominateur est inconnu, nul ou négatif est « Non calculable ».
Les exercices annoncent le centime et deux décimales pour les pourcentages.

### Brouillons de comptabilité

`mon-bprea-accounting-drafts-v1` réutilise la transaction IndexedDB
du projet. Le format v1 stocke paramètres, énoncé et corrigé instantanés,
étape ouverte, réponses, journal saisi, étapes vérifiées, choix de base,
date et révision. La reprise vérifie l’instantané avec son modèle versionné.
Une incompatibilité conserve la copie existante. Les révisions empêchent
un onglet obsolète d’écraser ou de recréer un brouillon. Le statut
d’enregistrement est confirmé après validation de la transaction.

Le format de stockage et d’export JSON reste v1. Le couple
`annual.family` et `annual.version` définit le modèle et les étapes admises.
Une copie explicite d’un ancien cas arrivé à la balance crée un brouillon
v2 distinct avec son instantané historique et ses sept étapes enregistrées.
La copie propose les quatre étapes suivantes à partir des données disponibles,
avec un diagnostic limité lorsque les annexes par atelier ou le projet chiffré
manquent. Le cas v1 peut toujours se rouvrir jusqu’à sa synthèse historique.

Un espace personnel suit l’environnement, l’origine du projet et l’UUID
Auth reconnu. Le visiteur utilise une portée distincte liée à l’origine et
au chemin du site. La déconnexion masque les réponses personnelles. Les
brouillons restent dans le navigateur et leur nombre est limité à huit par
espace. L’abandon met un cas de côté. La suppression d’un cas ou de
l’espace courant demande une action explicite. Une copie JSON facultative
se restaure comme nouveau brouillon dans l’espace indiqué par le fichier.
Les exercices et cas comptables utilisent des résultats locaux, hors
historique de QCM et de Drill. [Procédure d’export](EXPORT-DONNEES-PERSONNELLES.md#copies-des-cas-comptables).

## Entraînement agronomique UC3

[Entraînement agronomique](../../agronomie.html) charge son interface et son
moteur à la demande. Les cours et QCM restent dans le parcours pédagogique
commun et le Drill initialise ses nouvelles séries à partir de la banque
enrichie. Les identifiants historiques et les instantanés Drill restent
utilisables. Le [registre des sources](../developpement/SOURCES-AGRONOMIE-UC3.md)
relie les cours approfondis, les méthodes qualifiées et les exercices.

Le moteur propose 40 familles ciblées et le diagnostic complet DIA02. La
graine, le niveau, la famille et la version du générateur déterminent la
variante. Son contrat agronomique expose un instantané JSON sérialisable
avec des données sources, des groupes de bulletin et des étapes. Chaque
étape décrit ses champs, les unités, les indices et le corrigé. Les valeurs
déduites de la granulométrie, du bilan humique et du complexe d’échange
proviennent de la même situation fictive. Les étapes du diagnostic vont de
la lecture du bulletin à la synthèse du plan d’intervention. Le bulletin présente les entrées de
l’exercice. Les résultats à calculer apparaissent dans le retour après
vérification. Une copie de réponse attendue ou la détection d’un report
d’erreur ne modifie jamais la saisie.

Les travaux qui mobilisent une rédaction libre proposent un corrigé
argumenté et des critères d’autoévaluation. Les résultats de ce module
n’entrent pas dans les scores de QCM et de Drill.

### Fermoscopie et diagnostic global

La [fermoscopie](../../fermoscopie.html) charge un générateur déterministe `uc3c-1` avec trois niveaux, vingt familles ciblées et un parcours transverse en onze étapes. Le dossier contient les surfaces sur une base commune, les blocs et dates, des résultats au périmètre annoncé, les observations et les hypothèses. Les calculs objectifs réutilisent l’évaluateur agronomique. La grille d’autoévaluation traite les conclusions rédigées. Les diagnostics parcellaires `uc3a-1` et `uc3b-1` restent dans leur contrat d’origine.

Le module de durabilité rend neuf axes et leur tableau. Chaque ratio requiert des entrées compatibles et un dénominateur pertinent. Les calculs bancaires supplémentaires ont leur propre résultat. Chaque résultat normalisé indique l’état des données. Les scores du paysage et de la diversité attendent la clarification du support. Une comparaison modifie uniquement les hypothèses déclarées.

La base `mon-bprea-farm-drafts-v1` utilise le dépôt transactionnel de portée existant. Dossiers synthétiques et saisies libres sont enregistrés volontairement, jusqu’à huit dossiers par portée. Une sauvegarde compare la révision dans la transaction. Un conflit permet de sauvegarder une copie explicite avec un nouvel UUID. La checklist suit sa propre révision. Lors d’un changement normal de compte, une sauvegarde déjà lancée conserve sa portée d’origine et les saisies non enregistrées restent en mémoire, accessibles uniquement si la portée revient dans le même onglet. Une commande d’effacement suspend les écritures et libère cette mémoire. Une portée indisponible ne peut ni découvrir ni recevoir de dossiers. Les versions et structures inconnues restent sur place et bloquent leur réécriture. La lecture sans contenu ne crée pas de base. Les jeux fictifs, les trames et les résultats peuvent être consultés sans connexion à un compte.

La commande de suppression et l’effacement de la checklist agissent depuis cette rubrique. Les exports CSV neutralisent les chaînes interprétables comme des formules. Les documents réels et les avis professionnels circulent par les modalités de formation. [Sources et conventions](../developpement/SOURCES-AGRONOMIE-UC3.md#uc3-c--fermoscopie-durabilité-et-évaluation).

### Brouillons du diagnostic agronomique

La base IndexedDB `mon-bprea-agronomy-drafts-v1` réutilise la transaction
locale partagée. L’ouverture de la page consulte la bibliothèque en lecture
seule. La première écriture suit l’ouverture volontaire d’un diagnostic.
Le document v1 contient une portée et huit brouillons au
maximum. Chacun enregistre un UUID, une révision, une date de modification,
un statut, l’étape active, les réponses, les retours obtenus et l’instantané
du scénario avec son identifiant, sa graine et sa version de générateur
`uc3a-1` (sept étapes) ou `uc3b-1` (quatorze étapes). Reprendre un diagnostic utilise l’instantané enregistré. Un
format inconnu laisse la copie existante intacte. Toute version ultérieure
doit conserver le lecteur et le correcteur des instantanés encore repris.

La portée du compte repose sur l’environnement, l’origine du projet et
l’UUID Auth reconnu. Le visiteur dispose d’un espace distinct par origine
et chemin. Un changement de compte ferme l’éditeur de l’ancienne portée.
Une transaction confirme la sauvegarde et vérifie la révision. Si un autre
onglet a modifié ou supprimé le brouillon, une copie explicite permet de
conserver le travail courant. L’abandon met de côté un diagnostic. La
suppression est confirmée par diagnostic, dans l’espace ouvert. Les
brouillons et leurs corrections restent dans ce navigateur.

Le contrat de scénario sépare données de terrain, paramètres du modèle et
données analytiques. Avec `uc3b-1`, DIA02 prolonge le diagnostic par le
chaulage, les apports organiques, le bilan N, les compléments phosphatés et
potassiques, le bilan hydrique, l’organisation de l’irrigation et le plan
d’intervention. Les apports NPK dérivent de la même masse brute choisie. La
texture et la profondeur explorée relient le bulletin au réservoir hydrique.
Les entrées journalières excédant la RU sont drainées et la demande non
satisfaite reste distincte du stock. Les contrôles de correction comparent
la solution de référence et le calcul avec report. Le stagiaire peut aussi
vérifier une étape à partir des valeurs de référence des étapes déjà corrigées
sans écraser sa saisie. Les familles historiques et les instantanés `uc3a-1`
gardent leurs identités et leur ordre d’étapes.

UC3-C approfondira le diagnostic global, la durabilité, la fermoscopie et
la préparation de l’évaluation UC3.

## Modifier les événements et les examens

Les flèches, Aujourd’hui, Voir tout le mois, Réessayer et la fermeture du
détail utilisent la [surface neutre commune](THEMES.md#modifier-les-palettes-ou-les-horaires).
Les flèches gardent une cible de 44 × 44 px et le champ mois reste un
`input[type="month"]`. Les jours, événements et compteurs tactiles ont leurs
propres repères. Le lien de la grille mène à l’agenda.

Le fichier [calendar-events.json](../../assets/calendar-events.json) porte les périodes du planning commun. La vue personnelle applique les choix du Parcours et les personnalisations.

Ajoute des objets dans `events`. Exemple **entièrement fictif**, qui ne représente aucune date réelle de formation :

```json
{
  "version": 1,
  "events": [
    {
      "id": "exemple-examen-uc3",
      "title": "Exemple fictif — période d’examen UC 03",
      "type": "examen",
      "start": "2027-06-14",
      "end": "2027-06-16",
      "unit": "uc3",
      "location": "Lieu fictif",
      "description": "Exemple de structure uniquement. Dates à remplacer par celles du centre.",
      "example": true
    }
  ]
}
```

| Champ | Règle |
| --- | --- |
| `id` | Texte obligatoire, unique et stable. |
| `title` | Intitulé obligatoire, affiché comme du texte (pas de HTML). |
| `type` | Catégorie déclarée dans [calendar-data.js](../../assets/calendar-data.js), dont les catégories historiques `cours`, `stage`, `vacances` et `examen`. |
| `start` | Date obligatoire au format strict `YYYY-MM-DD`. |
| `end` | Facultatif ; même date que `start` si omis. Doit être postérieur ou égal au début. |
| `unit` | Facultatif : `uc1`, `uc2`, `uc3`, `uc4`, `uc5`, `ucare1` ou `ucare2`. Recommandé pour chaque examen afin d’afficher ses statistiques. |
| `location`, `description` | Textes facultatifs. Les retours à la ligne de la description sont conservés. |
| `cohortWide` | Booléen facultatif. Pour un examen réel commun à toute la promotion, conserve une période officielle visible dans chaque parcours et consultable en mode édition. |
| `example` | Booléen facultatif, `false` par défaut. `true` identifie visiblement un exemple fictif et l’exclut toujours du bandeau d’examen. |

Les journées de début **et** de fin sont incluses. Les périodes peuvent chevaucher des mois ou des années. Les dates du planning commun sont des journées civiles dans le fuseau du navigateur ; le compte à rebours reste exact lors d’un changement d’heure. Pour enregistrer un véritable examen, utilise uniquement les dates communiquées par le centre et omets `example` ou mets-le à `false`.

Le calendrier ouvre le mois courant et permet de revenir à aujourd’hui, d’avancer ou de reculer et de choisir directement un mois. Dans la grille compacte, le nombre d’événements ouvre l’agenda du jour. Sur grand écran, la commande de débordement joue le même rôle au-delà de deux événements dans une case. **Voir tout le mois** rétablit l’agenda complet, avec les titres, les périodes et l’accès au dialogue de détail. Un nouvel essai de chargement conserve le mois consulté. Les liens directs gardent leur forme `calendrier.html?month=2027-06`, `?date=2027-06-14` ou `?event=identifiant-evenement`.

Un événement invalide (date impossible, fin avant début, catégorie inconnue, identifiant répété…) est écarté de l’affichage avec un avertissement, sans modifier le fichier. Une UC inconnue laisse l’événement visible, sans lien ni statistiques d’UC. Un fichier vide, manquant ou illisible a un état explicite et une erreur de chargement peut être relancée. Recharge la page après modification du JSON.

Les chemins sont relatifs et fonctionnent sous le sous-dossier GitHub Pages. Le workflow copie et versionne les pages et les ressources publiques, y compris ce JSON. La modification se prépare sur la branche dédiée ; **ne pas fusionner vers `main`, pousser vers `main` ou lancer le workflow de publication sans validation préalable**.

## Calendrier de formation personnel

Le [planning de référence](../../assets/calendar-events.json) transcrit ADM-01
du CFPPA de Tulle-Naves, du 21 septembre 2026 au 25 juin 2027. Ses 40 semaines
totalisent 1 296 h, dont 280 h pour huit stages. Les heures sont des données de
source. Les périodes et interruptions utilisent des dates civiles inclusives.
Aucun horaire journalier ni calendrier individuel officiel n’est déduit du document.
Le calendrier commun de la promotion 2026–2027 inclut aussi l’examen UC4 des
28 et 29 janvier 2027, en journées complètes. Un examen commun est indépendant
des choix du Parcours et reste visible à côté des activités personnelles.
Les dates indicatives du Profil qui tombent pendant la période commune y restent
enregistrées. Dans le calendrier, la période commune suffit à les représenter.
Les dates indicatives en dehors de cette période restent visibles à titre personnel.

[Le moteur](../../assets/calendar-model.js) compose le planning commun et les
périodes importées, puis applique le Parcours et les modifications personnelles.
Les blocs mixtes restent visibles lorsque les autres UC sont filtrées. Le mode
édition permet de personnaliser aussi les périodes écartées par le Parcours. Le bloc
2026-S49 affiche « UC1 », « UC1 dispensée » ou « UC1 · Parcours à configurer ».
Une activité choisie par la personne prime sur cet affichage et garde
l’identifiant d’origine. Un changement d’UC1 conserve la surcharge et affiche un
signalement. La restauration recalcule le bloc selon le Profil courant.
Les UCARE relevées restent des suggestions tant que leur disponibilité et leurs
fenêtres sont à confirmer. Les sessions officielles choisies et les dates personnelles indicatives
viennent des affectations du Parcours. Une épreuve datée remplace
la fenêtre correspondante dans la vue personnelle. La préparation aux examens depuis le calendrier utilise le même
moteur pour les échéances. Le formulaire de date écrit dans le Parcours.

Le [modèle JSON](../../assets/calendar-import-2026-2027.json) contient
`version: 1` et une liste `events`. Chaque période a un `id` stable et
`referenceId` vaut l’identifiant du bloc à remplacer ou `null` pour une
période nouvelle. Les bornes sont `AAAA-MM-JJ`. Renseigner les deux heures
(`HH:MM`) ou deux valeurs `null` pour une journée entière. Pour conserver
une semaine sans horaires connus, garder les deux valeurs à `null`.
L’aperçu rejette les fichiers invalides et prévient les doublons. Une période
déjà importée se modifie dans le calendrier. La vue visiteur consulte le planning
commun et donne accès au Profil pour configurer le calendrier personnel.

Le document v1 enregistre trois listes indépendantes. Elles contiennent les
événements ajoutés, les périodes importées et les modifications ou masquages
par identifiant stable. À l’échelle du service, un instantané versionné permet
un import et une réinitialisation atomiques. En cas d’édition concurrente, le
choix porte sur l’instantané intégral. Le cache `mon-bprea-calendar-personal-v1`
est isolé par environnement, projet et UUID. Il conserve le dernier état
confirmé et le brouillon à synchroniser. La validation côté serveur, la RLS,
les droits par colonne et le RPC avec révision et identifiant d’opération
utilisent les primitives des autres domaines. La cascade Auth couvre la
nouvelle table. Lors d’une restauration assistée, le brouillon du même compte
requiert une confirmation de synchronisation dans le calendrier.

## Comprendre le bandeau de préparation

Le module de préparation est accessible à la demande depuis le calendrier du compte. Il réutilise les dates personnelles et les sessions officielles issues du Parcours. Le moteur choisit l’examen non fictif en cours ou à venir dont le début est le plus ancien. Une période en cours est donc prioritaire ; après sa date de fin, elle disparaît de la sélection. Si plusieurs périodes commencent ensemble ou sont en cours, un message renvoie au calendrier pour consulter toutes les UC. Le lien du bandeau ouvre le mois du début. Le compte à rebours se met à jour au retour sur l’onglet et au changement de jour (vérification chaque minute).

Les statistiques concernent **les questions des QCM disponibles de l’UC**, et non les cours cochés comme terminés :

- **Exercices terminés** : questions des QCM corrigés au moins une fois / questions disponibles dans l’UC. Une répétition n’augmente pas ce nombre. Un ancien meilleur score, y compris zéro, prouve qu’un QCM a été corrigé.
- **Taux de réussite** : total des bonnes réponses / total des questions de toutes les tentatives historisées, y compris celles avec des erreurs et les répétitions. Les exercices non réalisés ne sont jamais comptés comme des erreurs.
- **Indice indicatif sur 100** : fraction des exercices terminés × fraction de bonnes réponses observées × 100. Exemple de calcul, sans résultat utilisateur : 50 % terminés et 80 % de bonnes réponses donnent 40/100. Les calculs gardent leurs valeurs exactes ; seul l’affichage est arrondi.

L’indice est un repère pour organiser les révisions, **jamais une probabilité de réussir l’examen**. Il ne mesure ni la pratique ni l’oral, et sa portée dépend des QCM disponibles. Aucun seuil, badge ou récompense n’est associé à cet indice.

Le suivi du **Mode Drill** apparaît désormais dans une ligne distincte pour l’UC de l’examen. Ses premières réponses comptabilisées et ses entraînements restent séparés des QCM de cours et de leur indice : les questions réutilisées ne sont pas additionnées comme des questions uniques.

Sans examen, sans UC associée, sans QCM disponible ou sans tentative historisée, le bandeau explique ce qui manque. Avec des QCM disponibles mais non réalisés, la complétion est 0 %, tandis que réussite et indice restent non calculables. Les seuls anciens meilleurs scores ne suffisent pas à inventer un taux de réussite historique : ils contribuent à la complétion et un avertissement précise la portée des données. Dès qu’une nouvelle tentative est enregistrée, réussite et indice utilisent les tentatives documentées.

### Sauvegardes préservées

En visiteur, la clé existante `bprea-demo-progress-v1` reste utilisée. Les champs `done`, `score` (meilleur score) et les autres propriétés sont conservés ; chaque correction ajoute, sous l’identifiant du cours, une entrée à `quizAttempts` contenant `score`, `total` et `completedAt` (date ISO de correction). Les tentatives ne sont pas remplacées lors d’un nouveau QCM. `legacyQuizScore` conserve le meilleur score antérieur à cet historique, sans lui attribuer de date fictive. Les valeurs illisibles sont conservées dans des champs d’archive et exclues des calculs. Les écritures relisent la sauvegarde courante pour préserver les modifications réalisées dans un autre onglet avant l’enregistrement. Le compte configuré utilise un cache personnel IndexedDB par environnement/projet/UUID et ne lit pas cette clé comme progression personnelle.

Les clés `bprea-demo-itk-v1` et `bprea-demo-theme-v1` restent indépendantes. En visiteur, aucun résultat n’est envoyé au serveur et le stockage reste propre au navigateur et à l’adresse du site. Dans un compte configuré, cours et QCM sont disponibles sur un autre appareil après confirmation distante ; une panne conserve les opérations sur l’appareil en attente de reprise. Si l’espace local est indisponible ou saturé, le QCM signale que la tentative ne peut pas être conservée. L’historique grandit au fil des corrections, sans purge automatique.

Les parcours vérifiés et les limites de la vérification sont consignés dans [VALIDATION-LOT1.md](../archives/validations/VALIDATION-LOT1.md).

## Mon parcours BPREA

Le volet est fusionné via #86. Sa disponibilité hébergée est suivie dans
[l’état du projet](../developpement/ETAT-DU-PROJET.md#c--fusion-validation-et-publication).

Dans le Profil, le bouton des paramètres ouvre un panneau de pleine largeur. Le
statut associé reflète la dernière version synchronisée connue. Un parcours est
configuré si le statut UC1 est renseigné, une épreuve au moins est sélectionnée,
chaque épreuve a une date indicative ou une session active, et les choix respectent
le minimum d’UCARE éventuellement défini. Une dispense et une épreuve UC1
simultanées restent modifiables et signalées comme incohérentes.

[Le référentiel JSON v1](../../assets/parcours-catalogue.json) démarre avec trois mentions UCARE inactives issues d’ADM-01 et une liste de sessions vide. Dans `ucare`, chaque entrée contient `id`, `label`, `active` et
éventuellement `description` et `group`. `ucareMinimum` vaut `null` en l’absence de
règle. Dans `sessions`, chaque entrée contient `id`, `examId`, `label`, `date` au
format ISO civil et `active`. Réutiliser les identifiants stables et désactiver
une entrée retirée. Le clavier et le récapitulatif gardent les sélections
existantes quand un référentiel change. Les UCARE de formation ont leurs propres
identifiants, distincts des emplacements d’épreuve `ucare1` et `ucare2`.

[La migration](../../supabase/migrations/20261121171000_create_parcours_preferences.sql)
ajoute un instantané JSON v1 par UUID. `assignments` associe à l’identifiant
d’épreuve une référence de session et/ou une date personnelle. Un
désélectionnement préserve ces indications pour une reprise éventuelle. Pour
personnaliser le calendrier, lire l’instantané avec
[`createParcoursTransport`](../../assets/parcours-service.js), filtrer sur les
épreuves sélectionnées et rapprocher les références des entrées officielles.
Les futures affectations de groupes, reports, rattrapages et périodes de stage
pourront s’appuyer sur ces identifiants et sur le statut UC1.

Le cache IndexedDB garde le dernier instantané lu, le brouillon local et
l’éventuelle demande d’enregistrement. La révision attendue empêche le remplacement
silencieux d’une version plus récente. Une demande peut être rejouée avec le
même identifiant d’opération. Seul un résultat serveur validé confirme la
synchronisation. Les copies de compte incluent l’instantané et le brouillon.
La reprise assistée d’une archive de parcours produit un brouillon sur le
même compte et exige ensuite un enregistrement explicite. Le droit d’effacement
couvre le cache local et la cascade Auth. La sauvegarde opérateur doit couvrir
le nouveau schéma avant toute mise en service du parcours. La
[notice V1.4](../rgpd/POLITIQUE-CONFIDENTIALITE-PROJET.md) décrit ce traitement.
Les [contrôles automatiques](../rgpd/SPECIFICATION-INFORMATION-PUBLIQUE.md#versions-et-contrôles-automatiques)
et l’information des personnes concernées s’appliquent à sa mise en service.
