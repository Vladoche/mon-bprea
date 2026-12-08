# Cours et QCM — synchronisation personnelle (lot 6.3.2)

Le client consomme exclusivement `course_states`, `quiz_attempts`, `personal_save_course` et `personal_record_quiz` du [contrat backend 6.3.1](PERSONAL-DATA-BACKEND.md). Il reste statique et conserve les calculs de `getUnitExamStats()`. Les [preuves exécutées](../archives/validations/VALIDATION-LOT6-3-2.md) distinguent tests applicatifs et PostgreSQL/Auth réels.

Les cours UC3 et UC4 utilisent ces mêmes opérations. L’édition approfondie
charge séparément les corps de lecture et les QCM à la demande. Elle dispose
d’identifiants distincts des 78 leçons historiques. L’import explicite connaît
les deux éditions. La progression et la reprise sur les pages du parcours
principal utilisent le catalogue actif. Les anciennes pages présentent
leurs résultats avec les mêmes identifiants, dates et totaux, et proposent
un lien vers la section approfondie. Les familles et les instantanés Drill
conservent leurs références historiques. [Correspondances et qualification](../developpement/REFONTE-COURS-UC3-UC4.md).

Les feuilles de réponse de l’[entraînement comptable](ARCHITECTURE.md#entraînement-comptable-uc4)
restent dans la page ouverte et ne relèvent pas de ces contrats de suivi.

## Modules et sources

| Module | Responsabilité |
| --- | --- |
| `course-quiz-model.js` | Validation, intentions, révisions, dépendances, confirmations, réconciliation et projection au format statistique existant |
| `course-quiz-store.js` | Cache personnel IndexedDB et contrat du document |
| `personal-idb.js` | Mécanisme transactionnel partagé avec le Drill ; aucune dépendance frontend ajoutée |
| `course-quiz-import.js` | Analyse prudente de la source historique, manifeste et import volontaire |
| `course-quiz-transport.js` | Session vérifiée, JWT fixé, RPC et scans paginés |
| `course-quiz-service.js` | Identité active, choix de source, abonnements, reprise et erreurs |
| `sync-runtime.js` | Classification d’erreurs et backoff partagés avec le Drill |
| `course-quiz-ui.js`, `course-quiz-page.js`, `app.js`, `section-hubs.js`, `learning-pages.js`, `exam-preparation.js` | Messages accessibles, import, conflits et parcours pédagogiques ; présentation UC/lecture distincte, sans nouveau contrat de stockage |

Le visiteur conserve la clé `bprea-demo-progress-v1`, son format, ses archives et ses fonctionnalités. Un compte utilise uniquement son espace personnel. Aucune lecture visiteur ne remplit implicitement un espace personnel. L’identité incertaine masque les données privées ; une identité locale reconnue par le service Auth permet la consultation et l’écriture du cache fiable pendant une panne, sans autorisation d’envoyer.

Le service expose une vue `{progress,error,warnings}` ; l’adaptateur reconstruit les champs `done`, `score`, `legacyQuizScore` et `quizAttempts` attendus par `exam-stats.js`. Les tentatives distantes et locales sont réunies par UUID, jamais par score/date. Les pages ne lisent pas directement un record IndexedDB arbitraire.

L’accueil, les UC, les cours, les QCM et leurs résultats utilisent cette source. Le moteur de préparation conservé utilise la vue Drill personnelle existante pour le compte ; s’il ne peut vérifier cette source, il indique son indisponibilité. Depuis PR2, son bandeau et son initialisation sont retirés de l’accueil ; cela ne change pas le contrat de calcul du moteur. Les QCM personnels ne sont jamais associés au Drill visiteur. Le Tableau de bord reste consacré aux premières réponses du Drill ; ses formules et son périmètre ne sont pas changés.

## Persistance atomique

La base `mon-bprea-course-quiz-personal-v1` contient un store `accounts`. La clé de compte est `JSON.stringify([environment, origineSupabase, UUIDAuth])`, selon la même validation de portée que le Drill. Les projets, environnements et comptes restent indépendants.

Le document versionné conserve les cours, tentatives par UUID, lignes distantes, opérations, conflits, manifestes d’import et date de dernière réconciliation. Une mutation relit et valide ce record dans une transaction IndexedDB `readwrite`, puis persiste données et opérations ensemble. Le résultat n’est annoncé enregistré qu’après `transaction.oncomplete`. Une exception ou un échec du `put` annule la transaction entière. La fermeture, le rechargement et la déconnexion n’effacent aucune opération.

Les opérations conservent leur UUID, type cours/tentative, intention, payload RPC figé, dépendances, état, nombre d’échecs, échéance de retry et diagnostic. Les écritures de plusieurs onglets sont sérialisées par IndexedDB. BroadcastChannel annonce seulement la portée à relire, sans contenu privé ni token. Un cache illisible ou d’une version inconnue bloque l’écriture sans réinitialisation.

## Cours réversibles et conflits

Une nouvelle intention conserve un UUID et un payload complet figé dans la transaction de création, avant tout envoi. La première création utilise la révision attendue 0. Les suivantes utilisent une révision serveur connue ou, en présence d’une intention précédente, sa révision attendue augmentée de un et une dépendance explicite. Le retry ne change ni UUID, ni base, ni contenu.

Les mutations locales successives d’un cours forment une chaîne. Une intention dépendante ne part pas comme une opération indépendante avec la même base. Après confirmation vérifiée, le client exige que la révision obtenue corresponde exactement à sa base déjà persistée. Si le prédécesseur est en conflit, ses dépendants sont conservés et suspendus. « Conserver mon choix » crée une nouvelle intention sur la base actualisée avec un nouvel UUID. « Garder la version du compte » résout le conflit sans nouvelle mutation distante ; les anciennes intentions restent archivées.

La ligne serveur et sa révision font autorité lors d’un conflit ; l’intention locale incompatible reste dans une archive consultable. Une réponse d’UUID/payload/propriétaire/base incohérente n’acquitte jamais l’opération. `done:false` est une intention explicite : aucun OR des états terminés et aucune priorité donnée à l’horloge de l’appareil. Un score parfait ancien n’est pas une nouvelle action de complétion.

Les singletons backend conservent seulement leur dernier reçu : une opération déjà acceptée puis remplacée peut devenir conflictuelle après perte de son acquittement. Le client ne réapplique pas automatiquement cette ancienne intention et conserve les informations nécessaires à une résolution volontaire.

## Tentatives et scores

Chaque correction effective crée un UUID durable et une tentative immuable contenant uniquement cours, score, total et date réelle de validation. Deux corrections avec valeurs identiques gardent deux UUID. Un retry exact ne crée aucun doublon. Une collision d’UUID détectée localement est refusée en annulant la transaction, sans nouvelle archive ; un conflit distant avec un contenu différent conserve l’opération d’origine dans une archive.

Le meilleur score absolu ne diminue pas. La base ancienne `legacy_score/legacy_total` reste distincte des tentatives. Un ancien score sans date n’engendre ni tentative, ni date inventée, ni snapshot de questions ou réponses individuelles. Le moteur statistique existant garde ses dénominateurs et ses avertissements d’historique partiel.

Un nouveau QCM parfait peut créer une intention de cours terminé, séparée de l’insertion de tentative. Ces deux opérations sont persistées ensemble localement, mais restent indépendantes dans PostgreSQL. La confirmation de la tentative ne confirme pas le cours ; en cas de CAS conflictuel, la tentative acceptée reste comptée une fois et le cours demande une décision.

## Import volontaire et provenance

Le bouton d’import ouvre une prévisualisation : cours terminés, tentatives exploitables, scores anciens et données conservées hors import. Elle rappelle que l’historique vient de cet appareil et peut appartenir à une autre personne. Annuler ne crée pas d’opérations. Confirmer est indispensable ; une connexion n’importe rien.

Avant tout envoi, une seule transaction IndexedDB conserve l’instantané brut de la clé visiteur, sa provenance et la correspondance entre positions source et UUID attribués. Deux entrées de même contenu restent deux positions distinctes. Reprendre le même manifeste réutilise les UUID et ne réinsère pas un nouvel historique. La clé d’origine n’est jamais modifiée par l’import.

La provenance est une identité locale de sauvegarde, pas une empreinte des scores ou des dates et pas une empreinte matérielle de l’appareil. Un premier import exige une passe distante complète réussie au moment de la confirmation. Si le compte possède déjà des tentatives sans manifeste local établissant la provenance commune, l’import de nouvelles tentatives est refusé : une copie sur un deuxième appareil n’est pas fusionnée par supposition. Un instantané changé ou une provenance incompatible s’arrête aussi avec une explication. Aucune interface de fusion approximative de sauvegardes indépendantes n’est ajoutée. La reprise certaine d’un manifeste inchangé reste possible hors ligne ; un premier import attend la connexion.

`progressArchive`, `quizAttemptsArchive`, `quizScoreArchive`, `legacyQuizScore`, propriétés inconnues et valeurs non interprétables restent dans l’instantané brut. Seuls les champs connus et validés alimentent les RPC. Les anciennes dates de précision supérieure à six décimales sont signalées et conservées sans arrondi ni envoi, pour ne pas promettre un retry identique après une conversion de précision PostgreSQL non établie. Les dates créées par le site ont trois décimales. Une archive brute ne devient pas une preuve pédagogique. Les états personnels préexistants incompatibles ne sont pas écrasés par l’import ; leur résolution reste explicite.

## Réseau, session et réconciliation

Chaque accès distant appelle le service Auth partagé pour vérifier l’UUID attendu et capture un JWT fixé à la requête. Les générations et AbortController invalident le travail après déconnexion/changement de compte/sortie de page ; une réponse tardive d’A ne peut s’appliquer à B. Les tokens ne sont jamais copiés dans le cache pédagogique.

Les lectures utilisent un filtre `user_id` en complément de RLS. Les cours sont parcourus par `lesson_id`. Les tentatives utilisent l’ordre ascendant `(created_at,attempt_id)` et le filtre lexicographique contractuel, par pages bornées poursuivies jusqu’à une page vide. Une erreur de page invalide la passe entière ; aucune absence partielle ne remplace un historique fiable. Les confirmations et la réconciliation sont transactionnelles.

Les scans complets reprennent au chargement, à l’actualisation, au retour réseau/Auth et périodiquement au retour sur la page. Ils réunissent les tentatives par UUID et les cours par identité/révision, en conservant les opérations non confirmées. `created_at` n’est pas un journal transactionnel : des passes complètes suivantes retrouvent les insertions devenues visibles tardivement. Aucune garantie d’instantané global n’est revendiquée.

Le backoff partagé est borné à 60 secondes (1, 2, 4, 8, 16, 32, 60). Une erreur permanente suspend l’opération ; un retry générique ne modifie jamais son payload. Une session expirée suspend les envois et demande la vérification du même compte. Le retour Auth `offline → authenticated` relance une lecture/reprise même sans événement navigateur `online`.

Les messages distinguent stockage local, en attente, en cours, synchronisé, panne, conflit et erreur de sauvegarde. Une simple écriture IndexedDB n’est jamais annoncée comme une réussite Supabase. Sans cache fiable et sans réseau, la vue indique son indisponibilité au lieu d’afficher des statistiques nulles.

## Limites et suivi actuel

Le cache n’est pas chiffré et reste accessible à une personne contrôlant le profil navigateur, à une extension ou à un XSS. La déconnexion masque les vues et conserve l’historique/outbox. Aucun service worker n’est ajouté : les modules et pages doivent être disponibles pour travailler pendant une panne API. Les résultats déclarés par le navigateur ne sont pas des examens certifiés.

Les parcours d’[export](EXPORT-DONNEES-PERSONNELLES.md), de [restauration](RESTAURATION-DONNEES-PERSONNELLES.md) et de [retrait local](SUPPRESSION-DONNEES-PERSONNELLES.md) disposent désormais de leurs contrats. Le [guide d’exploitation](../deploiement/EXPLOITATION-PRIVEE.md) porte les preuves datées de sauvegarde et de clôture assistée, ainsi que leurs limites. Les scopes par UUID ne constituent pas à eux seuls une procédure d’effacement ; aucune purge automatique n’est introduite.

Le défaut `assets/auth-config.json` reste désactivé. Aucune migration/RLS/RPC ni configuration hébergée n’est modifiée. Les essais réels utilisent exclusivement la stack locale éphémère et les comptes fictifs gardés par `tests/helpers/auth-local.js`. DEV et PROD ne sont pas des cibles de recette de ce lot. Les prérequis et décisions d’ouverture sont suivis dans l’[état du projet](../developpement/ETAT-DU-PROJET.md), sans autorisation déduite des anciens numéros de lots.

## Commandes contextuelles

Le profil lance la synchronisation automatiquement en arrière-plan.
Les pages qui utilisent la progression montrent un message en cas d’attente,
de panne ou de conflit. Ces notices permettent de relancer une sauvegarde ou
de départager les versions d’un cours au moment où c’est utile. Une demande
d’assistance reste possible pour un conflit d’identifiant de tentative ou une
opération refusée. Le panneau de profil et ses commandes de relecture,
d’import, d’archives et d’information sur le cache ont été retirés de
l’interface. Les manifestes et sources existants restent disponibles.

## Récupération assistée

Passer par [Contact et assistance](../../contact.html). Vérifier que la
personne contrôle le profil de navigateur d’origine, que la source lui
appartient, qu’elle consent à la reprise et que le bon compte est vérifié
sur la page pédagogique de ce navigateur. Travailler sur place ou en partage
d’écran. Garder l’historique brut, les jetons et les données d’autres personnes
dans le navigateur. En cas de doute sur l’attribution, conserver la source et
s’arrêter à l’aperçu. Une source absente n’est pas recréée.

Une personne compétente peut accéder aux méthodes de service existantes dans
le navigateur concerné. Depuis une page Mes cours ou QCM, importer
`assets/course-quiz-service.js` avec la même URL de version que le module
`assets/app.js`, puis appeler `getCourseQuizService()`. Contrôler que
`getState()` indique un mode personnel et un cache disponible. Appeler
`previewImport()` et vérifier uniquement son résumé, ses avertissements et
`available` avec le titulaire. Aucune écriture n’est nécessaire à cette étape.
Après son accord explicite, transmettre le même objet à `confirmImport()`
dans la même page, attendre la synchronisation et vérifier les tentatives et
cours concernés depuis l’interface. La confirmation vérifie à nouveau la
portée, la provenance, la source et la lecture distante. Un refus laisse la
source intacte. Éviter un changement de compte, un effacement du navigateur
ou une copie brute dans le chat pendant l’assistance.

Pour l’apparence, préférer la ressaisie dans les réglages. Le service
`settings-service.js` garde `previewImport('appearance')` et
`confirmImport(aperçu)` pour une récupération autorisée avec les mêmes
contrôles. Les imports ITK et botanique conservent leurs parcours distincts.

## Présentation QCM 2027 — PR3 lot 2

`course-quiz-page.js` rend uniquement les cartes et libellés ; `app.js` garde la
notation, `validAttempt()`, l’ordre de l’historique, les abonnements et les
protections `progressEpoch`. `course-quiz-page.css` est chargé par la seule page
`exercices.html`. Aucun nouveau stockage ou service n’est introduit.

Le compteur mesure les questions renseignées, sans annoncer de réussite. La
correction seule révèle les bonnes réponses et `q.why`. Le panneau du résultat
reçoit le focus et garde son DOM pendant l’écriture/retry ; sa région de statut
annonce le suivi, sans répéter le score ni doubler les annonces de la notice
partagée. Un retry réutilise le même objet tentative et sa date. L’état local
confirmé reste distinct de l’état distant `synced` sans opération en attente.
Un score parfait n’est plus présenté comme une terminaison distante du cours.
Voir la [validation et ses limites](../validations/VALIDATION-UI-2027-PR3-LOT2.md).
