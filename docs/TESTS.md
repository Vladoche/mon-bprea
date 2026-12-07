# Développement et stratégie de tests

## Installer les outils

Le site reste statique ; Node.js sert uniquement aux vérifications locales et à la CI. Installer **Node.js 24 LTS** et utiliser son npm, puis depuis la racine du dépôt :

```bash
npm ci
npx playwright install chromium
```

Le verrou `package-lock.json` est versionné. Utiliser `npm ci` pour reproduire l’installation ; lors d’un changement volontaire de dépendance de développement, mettre à jour le manifeste et le verrou ensemble. En CI, `node scripts/install-chromium.mjs` télécharge le Chromium de ce verrou, puis vérifie réellement son lancement, JavaScript et le rendu. Sous Linux, il utilise `playwright install-deps chromium` seulement si le lancement signale des bibliothèques manquantes, puis recommence la validation réelle. L’installation complète manuelle `npx playwright install --with-deps chromium` reste disponible pour préparer un poste Linux. Aucune clé secrète n’est nécessaire.

```bash
npm test
npm run test:watch
npm run test:e2e
```

`npm test` exécute les tests unitaires et d’intégration une fois ; `test:watch` utilise le mode interactif de Vitest ; `test:e2e` lance les parcours Playwright Test dans Chromium. Le serveur HTTP des E2E est démarré et arrêté par Playwright : il n’est pas nécessaire de lancer Python à la main. Le lancement manuel du site avec `python -m http.server 8000` reste possible sans installation npm.

`tests/vitest.config.js` sélectionne les suites unitaires et d’intégration ; `tests/playwright.config.js` configure Chromium, les artefacts d’échec et le serveur `scripts/test-server.mjs`. Celui-ci utilise `http://127.0.0.1:4173/` pour les sources et `/mon-bprea/` pour un artefact préparé avec la version `e2e-lot5-1`. Python 3.10 ou plus récent doit donc être disponible sous la commande `python` (ou via la variable d’environnement `PYTHON`). Le port 4173 doit être libre ; aucun serveur préexistant n’est réutilisé. Aucune URL distante de remplacement n’est prévue.

## Choisir le bon niveau

Partir du changement et des preuves disponibles. Pour un calcul, une fixture
ou un contrat local, lancer les tests natifs ciblés. Pour un contenu de cours,
contrôler les sources pédagogiques, les exercices et les liens affectés. Pour
une interface ou une persistance, qualifier les parcours, la reprise et les
conditions d'affichage concernées. Pour Auth/RLS ou une migration, utiliser
les essais réels et le runbook applicable. Réserver la qualification complète
aux changements dont les risques la justifient.

### Recette locale Docker

| Besoin | Commande |
| --- | --- |
| Vitest ciblé | `npm run recipe:docker -- frontend -- tests/unit/retention-plan.test.js` |
| Chromium ciblé | `npm run recipe:docker -- navigateur -- tests/e2e/contact.spec.js` |
| Auth, RLS, pgTAP et Chromium réels | `npm run recipe:docker -- auth` |
| Qualification locale étendue | `npm run recipe:docker -- etendue` |

Les profils frontend et navigateur acceptent un ou plusieurs chemins après
`--`. Ils utilisent Node 24, `npm ci`, Python et les versions du verrou, ainsi
que Chromium installé par Playwright pour le profil navigateur. Le serveur et
la préparation Pages existants tournent dans le même conteneur. Le contexte de
construction contient uniquement la recette et les manifestes npm. Le snapshot
monté en lecture seule prend les fichiers utiles suivis par Git, avec leurs
modifications locales. Indexer les nouveaux fichiers à qualifier. Le rapport
indique le SHA, l'arbre de `HEAD`, l'état des modifications et l'empreinte du
snapshot. Un snapshot modifié prouve les tests de son contenu identifié.

Le profil Auth pilote la stack Supabase Docker depuis Node natif pour conserver
les mêmes ports loopback, garde-fous et suites qu'en CI. Il exige Python et les
dépendances système de Chromium sur le poste, ainsi que les ports locaux libres.
Le projet éphémère possède son propre identifiant Docker et ses comptes fictifs.
L'arrêt vise cet identifiant et ses seules ressources jetables. Une stack
existante sur ces ports doit être gérée par son propriétaire.

Le résumé et les rapports détaillés sont dans `.tmp/docker-recipe-*/`. Ouvrir
les journaux en cas de besoin. Un Docker absent ou inaccessible laisse la
recette locale non exécutée. Les preuves CI valides restent utilisables. Voir
la [maintenance](developpement/MAINTENANCE-DOSSIER-TMP.md#ressources-des-recettes-docker).

Pendant le développement, exécuter la suite liée au risque modifié. Réserver les contrôles complets aux changements transversaux, de sécurité, de publication ou à la qualification finale d’une release. Une modification documentaire seule appelle une relecture, le contrôle des liens et `git diff --check`.

| Besoin | Commande |
| --- | --- |
| Unité ou intégration ciblée | `npm test -- tests/unit/settings-model.test.js -t "apparence"` |
| Parcours navigateur ciblé | `npm run test:e2e -- tests/e2e/critical-paths.spec.js --workers=2` |
| Drill 2027 : rendu, brouillons, premières réponses, entraînements et reflow | `npm run test:e2e -- tests/e2e/ui-2027-drill.spec.js --workers=2` |
| Répéter un scénario observé | `npm run test:e2e -- tests/e2e/settings-sync.spec.js --grep "panne API" --repeat-each=3 --workers=2` |
| Auth désactivée, sans stack | `npm run test:e2e -- tests/e2e/auth.spec.js` |
| Validation locale complète | `npm test`, puis `npm run test:e2e`, puis `npm run build:auth-sdk` et `git diff --exit-code -- assets/vendor/supabase.js` |
| Fin de livraison confirmée, processus arrêtés | `npm run delivery:complete -- --confirmed` |

La sélection par titre doit afficher au moins un test exécuté. Les tests Vitest vérifient calculs et persistance dans `tests/unit/` et `tests/integration/`. Le volet Parcours est couvert par `tests/unit/parcours.test.js`, `tests/e2e/parcours.spec.js`, `supabase/tests/database/parcours.test.sql` et `tests/e2e-supabase/parcours.spec.js`. Les captures de qualification restent locales dans le worktree de la campagne. Les parcours Chromium autonomes sont dans `tests/e2e/`, les fixtures synthétiques dans `tests/fixtures/` et les helpers partagés dans `tests/helpers/`. Les suites utilisant HTTP simulé ou fake-indexeddb ne prouvent pas Auth/RLS. Playwright MCP reste une exploration et une vérification visuelle manuelle distincte de la suite CI.

La maintenance utilise des répertoires synthétiques dans `tests/integration/tmp-maintenance.test.js`. `tests/integration/git-delivery.test.js` vérifie les garde-fous Git avec un dépôt distant local. `npm run maintenance:tmp` simule et `delivery:complete -- --confirmed` applique la liste blanche et les gardes de processus aux builds attribués à la tâche. Ne pas lancer le nettoyage pendant les tests. Signaler les refus de garde, les preuves protégées et les dépassements de plafond. Voir la [politique de maintenance](developpement/MAINTENANCE-DOSSIER-TMP.md).

## Déterminisme et isolation

Fixer l’instant dans chaque test dépendant du temps, puis restaurer l’horloge. Distinguer la date civile Europe/Paris (Drill, anecdote), l’heure locale du navigateur (apparence) et les dates civiles des événements. Couvrir les transitions pertinentes : lundi à minuit Paris, changement d’année ISO, passages heure d’été/hiver, mois et année du calendrier. Ne pas remplacer ces cas par la date réelle de la machine.

Les tests de stockage préparent leur propre état, vérifient les valeurs persistées et simulent une nouvelle lecture. Ils doivent préserver les données inconnues et les anciennes clés. Une série non réalisée ne crée pas d’erreur ; une nouvelle tentative d’entraînement ne remplace pas la première réponse. Les tests du Dashboard doivent vérifier la concordance avec les mêmes réponses Drill et un taux global pondéré par le nombre de réponses.

Chaque scénario E2E utilise un contexte de navigateur isolé. Préparer explicitement le stockage avant d’ouvrir l’application lorsque le scénario exige des résultats, et utiliser un contexte vide pour vérifier l’absence de statistiques inventées. Les tests ne doivent jamais viser GitHub Pages ni effacer le profil réel du navigateur de l’utilisateur. Les ressources externes ne doivent pas être nécessaires à la réussite des parcours ; vérifier les PDF déjà présents dans le dépôt.

Le serveur de test sert le dépôt local et prépare automatiquement un artefact sous le préfixe représentatif `/mon-bprea/`. Un contrôle sous ce préfixe vérifie pages, imports, JSON, styles et PDF, avec les références `?v=e2e-lot5-1`. Pour une inspection manuelle distincte, la préparation d’un artefact versionné reste décrite dans [architecture/CACHE.md](architecture/CACHE.md) : utiliser un dossier temporaire neuf, car le script refuse d’écraser une sortie non vide. Les tests ne remplacent pas une inspection de l’artefact final.

## Ajouter un test utile

1. Identifier le risque fonctionnel et le résultat observable : calcul, donnée conservée ou parcours bloqué.
2. Importer la fonction réellement appelée par le site. Si elle dépend du DOM sans nécessité, extraire seulement la partie requise et faire utiliser cette fonction par l’interface. Ne pas recopier une formule dans le test.
3. Choisir `tests/unit/`, `tests/integration/` ou `tests/e2e/`, puis préparer un jeu de données minimal. Pour un défaut corrigé, faire porter le cas sur le comportement qui échouait.
4. Vérifier des attentes explicites : totaux, absence de résultat sans données, structure préservée ou correction visible. Éviter les assertions qui se limitent à confirmer la structure du code.
5. Exécuter la commande concernée puis les suites pertinentes avant la PR. Actualiser la documentation si une règle métier change dans un futur lot autorisé.

Pour les E2E, privilégier les rôles, noms accessibles, libellés et liens stables. Attendre un état visible ou une réponse réseau pertinente ; ne pas ajouter de délai arbitraire pour masquer une course. Garder la suite courte et stable. En cas d’échec, inspecter la capture et la trace avant de modifier le scénario : l’erreur peut provenir de l’application.

Les rapports et artefacts de Playwright sont placés dans `playwright-report/` et `test-results/`, ignorés par Git. Une trace disponible peut être ouverte avec `npx playwright show-trace chemin/vers/trace.zip` ; un rapport HTML avec `npx playwright show-report`. Ces éléments servent au diagnostic et ne sont pas publiés sur le site.

## Authentification : tests applicatifs et sécurité réelle

Les tests unitaires Auth importent les vrais modules de validation, de configuration et de service, avec un client Supabase simulé. Ils vérifient les champs, états, erreurs compréhensibles, restauration, réponses incohérentes et déconnexion sans modifier les préférences pédagogiques. Les mocks Auth restent réservés à ces unités. `tests/e2e/auth.spec.js` exerce le défaut réellement désactivé du dépôt, les pages publiques, l’absence de données privées et d’inscription libre, le nettoyage des liens, le mobile et les préférences, sans simuler de réponse Supabase. **Cette suite autonome ne fait tourner ni Supabase Auth ni PostgreSQL et ne prouve pas RLS.** Les parcours avec compte connecté, invitation et récupération utilisent la suite distincte reliée au vrai Supabase local.

Le SDK versionné provient de `@supabase/supabase-js` 2.118.0, préparé avec esbuild 0.28.2 par `npm run build:auth-sdk`. Le reconstruire lors d’un changement volontaire du SDK, puis vérifier manifeste, verrou et fichier généré ensemble. Les ressources publiques n’exigent pas d’installation npm chez l’étudiant.

Pour exercer la sécurité réelle, démarrer **uniquement** la stack `mon-bprea-lot6-1-local`, avec Docker disponible et les ports locaux libres. Les commandes de référence utilisent la même CLI 2.121.0 que la CI :

```bash
npx --yes supabase@2.121.0 start
npx --yes supabase@2.121.0 migration up --local
npx --yes supabase@2.121.0 test db
```

Ne pas relancer `supabase init` : la configuration et les migrations sont déjà versionnées. Ne pas réinitialiser une base contenant des données à conserver. `supabase/config.toml` réserve les expirations JWT 120 secondes et OTP 60 secondes aux vérifications locales ; ces durées ne doivent pas être reportées telles quelles en production.

Copier `supabase/tests/.env.example` dans `.env.supabase-test.local` à la racine, puis remplir les clés **de cette stack locale** obtenues via `npx --yes supabase@2.121.0 status`. Le fichier privé est ignoré par Git. Garder la sortie des commandes et les clés hors des journaux partagés. Conserver la confirmation de projet et les endpoints locaux du modèle ; les clés d’un projet hébergé, même DEV, ne sont jamais admises par le runner. Une clé administrative locale n’est utilisée que pour créer les invitations natives et supprimer les seuls comptes fictifs créés pendant cette exécution.

```powershell
Copy-Item -LiteralPath supabase/tests/.env.example -Destination .env.supabase-test.local
```

Une fois les valeurs renseignées :

```bash
npm run test:supabase
npm run test:drill:supabase
npm run test:personal:supabase
npm run test:e2e:supabase
```

`scripts/test-drill-supabase.mjs` est exécuté par `npm run test:drill:supabase` et dans le même job `supabase-security`. Il réutilise les gardes strictes de la stack locale et deux invitations Auth fictives ; ses requêtes étudiantes emploient de vrais JWT et la clé publishable. Il vérifie les snapshots, les privilèges, les opérations idempotentes, l'immutabilité, RLS A/B et les écritures réellement concurrentes par PostgREST, puis relit les lignes gagnantes. Les tests pgTAP complémentaires restent distincts de ceux des profils. Le [contrat backend](architecture/DRILL-SYNCHRONISATION-BACKEND.md) et la [validation du lot](archives/validations/VALIDATION-LOT6-2-1.md) précisent le périmètre et les résultats exécutés. Aucun de ces runners ne peut viser un projet hébergé, même DEV.

Le runner de sécurité vérifie les lectures A/B, l’accès anonyme, les UUID arbitraires, le pseudo propre, le refus de modification des autres profils et colonnes techniques, les contraintes, les métadonnées falsifiées, un JWT falsifié et une session invalide. Il exerce aussi le refus d’inscription directe, les invitations natives, les mails capturés, l’activation depuis un contexte neuf, les liens invalides/réutilisés, la récupération et le refresh après déconnexion. L’expiration est réellement attendue avec les durées locales ; réserver plusieurs minutes et ne pas remplacer cette preuve par une horloge JavaScript simulée. Les requêtes étudiant utilisent leurs vrais jetons, jamais la clé administrative.

Les E2E dédiés utilisent `tests/playwright.supabase.config.js` et la même stack locale. Ils complètent le runner par le parcours du navigateur et les e-mails capturés. Les journaux et captures d’un parcours réel peuvent contenir des liens sensibles : ne pas les publier ni conserver des traces contenant des jetons. Aucun test ne doit utiliser un navigateur personnel, une adresse étudiante, le site publié ou une base de production. Ne pas supprimer globalement les comptes ou les messages de la capture SMTP pour préparer un scénario.

Si les volumes du projet canonique doivent être préservés, démarrer une copie neuve des fixtures versionnées avec la CLI et un identifiant Docker commençant par `mon-bprea-recette`, aux mêmes ports locaux disponibles. Renseigner `SUPABASE_TEST_DOCKER_PROJECT` uniquement pour la suite E2E, avec les clés de cette copie. La fixture de liens manuels vérifie le moteur Docker local, le label du projet et le port PostgreSQL avant la lecture du profil fictif. `SUPABASE_TEST_CONFIRM_LOCAL` garde sa valeur canonique du dépôt.

Si Docker, la CLI, les clés locales ou les services requis manquent, la sécurité réelle reste **non exécutée / non validée** ; noter le blocage dans la validation. Des suites Vitest/Playwright simulées réussies ne changent pas cet état. Le critère d’acceptation exige les preuves réelles d’invitation, récupération, refus d’inscription et isolation A/B avant toute ouverture.

Le runner personnel vérifie également les six tables du [contrat backend personnel](architecture/PERSONAL-DATA-BACKEND.md), les privilèges directs, les données invalides, l’idempotence, les historiques immuables et les conflits de révision. Les tests navigateur relisent les vrais enregistrements IndexedDB jusqu’à `transaction.oncomplete`, puis les données serveur avec les JWT étudiants : un simple statut « synchronisé » ne prouve pas le contenu persistant.

La clôture locale est préparée par `node --env-file-if-exists=.env.supabase-test.local scripts/prepare-closure-local.mjs`, puis `npx --yes supabase@2.121.0 functions serve --env-file .env.closure-test.local` dans un terminal dédié. Les tests concernés restent exclusivement locaux et les fichiers `.env` restent ignorés. La recette complète et l’ordre des branches sont exécutés en CI avec `node scripts/test-supabase-ci.mjs` après pgTAP. L’orchestrateur attend la fin des nettoyages de ses deux branches, même en cas d’échec, avant l’arrêt de la stack ; le workflow conserve sa garde `always()`.

## Qualification du lot UC3-A

Les [tests agronomiques](../tests/unit/agronomy.test.js) vérifient les trois
fixtures indépendantes, les frontières du triangle et les conversions. Ils
qualifient 1 000 variantes par niveau pour chacune des huit familles
numériques, 1 000 diagnostics complets par niveau et les 66 situations
qualitatives. Les [tests de brouillons](../tests/unit/agronomy-drafts.test.js)
couvrent la portée et les révisions. Les
[parcours Chromium](../tests/e2e/uc3-agronomy.spec.js) couvrent le triangle,
les sept étapes, la reprise, la suppression, la concurrence entre onglets et
les thèmes. Le [parcours Auth local](../tests/e2e-supabase/agronomy-drafts.spec.js)
utilise deux comptes fictifs sur la stack éphémère.

## CI et protection de `main`

### Application Windows Admin V2

La [chaîne de développement Windows](../tools/mon-bprea-admin/DEVELOPPEMENT.md#reproduire-les-vérifications-de-développement)
est distincte des E2E du site. `tools/mon-bprea-admin/publish.ps1` utilise le SDK
.NET épinglé, exécute les vecteurs Node, les tests C#/coffre/DPAPI et les contrôles
WinForms, puis compile et inspecte le binaire x64 autonome et son ZIP. Son smoke
test utilise un namespace local aléatoire sans clé : aucune lecture du coffre
PROD ni requête hébergée. Le workflow `admin-windows` ne déploie pas Pages.

La recette intégrale utilise le **binaire distribué** en mode de qualification
explicitement local, la stack distincte `mon-bprea-admin-v2-local`, des comptes
fictifs et des navigateurs participants jetables. Elle vérifie les effets réels
sur Auth, UUID, dix tables, sessions/refresh, sauvegarde/restauration et témoin B ;
les transports simulés ne remplacent pas ces preuves. Les sorties privées de la
campagne restent ignorées, les captures publiables excluent clés et liens.
La [validation Admin V2](validations/VALIDATION-ADMIN-V2.md) porte les résultats
réellement exécutés et les limites. Cette qualification n’active aucune capacité
PROD et ne qualifie pas un futur rôle PostgreSQL hébergé.

### Workflows du site

Le workflow [Qualité](../.github/workflows/quality.yml) exécute `unit-integration` et `e2e` sur les PR vers `main`, ainsi que le job `ui-performance-lab` (identifiant YAML `ui-performance`) pour les mesures comparatives de laboratoire. Les captures visuelles attendent une revue humaine ; elles ne deviennent pas des références approuvées automatiquement. Le workflow distinct [Sécurité Auth et RLS](../.github/workflows/auth-security.yml) exécute `supabase-security`, y compris pour les PR documentaires : stack Docker éphémère, pgTAP, runners réels et parcours navigateur, puis arrêt de la stack. Ils utilisent Node.js 24 LTS et `npm ci`, sans secret de production ni déploiement.

Le profil partagé est exercé sous `profil.html`. Les suites d’export, de
restauration, d’effacement et de clôture chargent sur une page réservée à
Playwright les interfaces retirées du profil. Les moteurs et données de test
sont ceux de leurs suites de référence. [Validation PR5 lot 1](validations/VALIDATION-UI-2027-PR5-LOT1.md).

Conserver les noms des trois checks. Vérifier leur résultat sur le dernier commit de la PR ; une réussite historique ne valide pas la tête courante. Le [registre des Actions](architecture/ACTIONS-NODE24.md) décrit les versions utilisées. Ne modifier ni protection de `main` ni fusion automatique sans autorisation.

Le workflow [Publier le site BPREA](../.github/workflows/deploy.yml) reste distinct : seul un `workflow_dispatch` autorisé sur `main`, avec `publish_auth_production=true`, peut publier après les contrôles automatiques de la notice et du préflight PROD. Le SHA-256 LF est calculé par le contrôle de notice. Push et fusion ne le déclenchent pas. Les tests locaux, unités/intégration, E2E, Auth/RLS, captures et mesures de laboratoire ne prouvent pas une publication. Le [registre Pages](deploiement/EXPLOITATION-PRIVEE.md#registre-de-publication-pages) et l’[état du projet](developpement/ETAT-DU-PROJET.md) distinguent SHA publié et recette hébergée. Fusion et déploiement exigent l’accord applicable. La préparation Pages exclut documentation, outils, tests, rapports, caches et configurations locales.

### Réutiliser les preuves avant publication

Avec un `GH_TOKEN` en lecture des contenus et d'Actions, utiliser
`npm run release:qualification -- --candidate <SHA complet>`. Par défaut la
commande prend `HEAD`. Elle consulte les 20 dernières exécutions terminées de
chaque workflow applicable. `--run <ID>` (répétable) ajoute une preuve plus
ancienne. `--admin` inclut la qualification native et la distribution Windows
pour une livraison qui les concerne. Pages évalue les quatre contrôles de son
périmètre et bloque la publication si le verdict est partiel ou insuffisant.

Le titre de chaque run enregistre le SHA récupéré par checkout. Pour une PR,
c'est le commit de fusion de test et le deuxième parent doit correspondre à la
tête de la PR associée au run. Pour un lancement manuel, le SHA doit correspondre
à la tête du run. Le garde-fou compare les arbres du run et du candidat, puis
les fichiers pertinents lorsque les arbres diffèrent. Les documents internes
peuvent évoluer indépendamment. Les entrées partagées, le verrou npm, les
fixtures, les migrations et la configuration en lien avec le contrôle restent
dans la comparaison. Étendre cette sélection si un nouveau test dépend d'un
chemin actuellement exclu.

Les étapes obligatoires doivent avoir réussi lors de la tentative contrôlée.
En cas d'artefact obligatoire, vérifier aussi qu'il existe et appartient à cette
tentative. Les verdicts distinguent validation CI, preuve réutilisée, complément
requis et échec. La recette locale produit son propre résultat. La CLI Pages
prend ses preuves bloquantes dans Actions, où elles peuvent être vérifiées
indépendamment. Utiliser le lancement manuel de Qualité pour un seul des trois
jobs, Sécurité Auth et RLS pour le contrôle réel, ou Admin Windows pour sa
qualification native. Relancer uniquement les compléments applicables au SHA
candidat. Les runs historiques sans SHA de checkout identifiable restent hors
de la décision automatique.

Avant la publication, vérifier les écarts et l'applicabilité réelle de la
preuve, en particulier les besoins de revue visuelle et les dépendances PROD.
Après la publication, vérifier le SHA servi, les routes et fonctions touchées,
les ressources, les erreurs bloquantes et l'actualisation des caches et du
service worker si applicable. Appliquer le
[plan de publication](deploiement/PLAN-PUBLICATION-2027.md).

## Avant une pull request

Pour une livraison documentaire, vérifier liens, ancres et commandes contre les sources. Vérifier les parcours affectés et les données réellement conservées, les chemins relatifs sous `/mon-bprea/`, les pages Auth/callback et l’artefact public si concernés. Pour une interface modifiée, contrôler ordinateur/mobile, clavier, mode sombre et préférences. Exécuter les contrôles proportionnés, `git diff --check`, puis la [procédure de clôture](developpement/MAINTENANCE-DOSSIER-TMP.md) après l’arrêt des processus concernés.

Résumer les contrôles exécutés, leurs résultats et les limites dans la PR. Déclarer toute vérification impossible avec sa cause. Aucun seuil global de couverture ni nouveau rapport permanent n’est imposé pour une petite correction.

Les preuves anciennes restent dans [les archives de validations](archives/validations/) ; les preuves de la campagne en cours dans [validations/](validations/). Elles ne valent pas résultat pour une autre configuration ou un commit ultérieur. L’état de livraison et les prochaines actions sont dans l’[état du projet](developpement/ETAT-DU-PROJET.md), accessible depuis la [fiche de reprise](developpement/REPRISE-CODEX.md).
