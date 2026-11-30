# Sources des contenus de comptabilité UC4

Mon BPREA propose un support de révision indépendant. Les scénarios, exploitations, factures, valeurs et corrections sont fictifs. La qualification ci-dessous porte sur les méthodes et la structure des tableaux. Les scans d’origine, leurs adresses privées et les annotations nominatives restent dans le corpus de travail.

## Supports consultés

Le **cours Comptabilité** du CFPPA de Tulle-Naves (U4-01) a été consulté dans le document d’origine. Les supports ci-dessous ont été consultés via l’extraction textuelle des PDF du Drive. Certains scans comportent des annotations et des caractères mal reconnus. Seuls les éléments lisibles et recoupés ont servi. Le registre et le plan de développement dans ChatGPT Library sont restés inaccessibles. Les références U4 de la commande et le corpus Drive ont permis de les retrouver.

| Références | Supports et apport vérifié |
| --- | --- |
| U4-02 à U4-04 | Schéma comptable, classes de comptes, modèle d’inventaire. Circuit documentaire, familles de comptes, relevé des éléments et colonnes de quantité et de valeur. |
| U4-05 à U4-07 | Présentation du bilan d’ouverture, bilan vierge, balance actifs/passifs. Distinction des postes, sous-totaux et contrôles. L’OCR du document de balance est partiel. |
| U4-08, U4-09 et U4-12 | Documentation et tableau vierge des amortissements, exercice de calcul. Durée donnée, annuités, cumul et valeur nette. Les anciennes durées indicatives ne fondent aucune règle réglementaire du moteur. |
| U4-10, U4-24 à U4-26 | Journal vierge et factures en partie double. Écriture par pièce et par compte, HT, TVA, TTC, modes de règlement et report au grand livre. |
| U4-13 à U4-16 | Cas d’inventaire et de bilan simple, bilan d’ouverture et cas agricoles à plusieurs postes. Postes d’ouverture, contrôles et calcul du capital. Les cas de subvention ou de découvert présents dans certains supports ne sont pas couverts par les exercices du lot. |
| U4-22 | Cas d’investissement. Distinction entre prêt et consommation du bien sur sa durée. Le plan de remboursement reste hors du lot. |

Les références suivantes restent disponibles pour les lots ultérieurs et n’ont pas été qualifiées pour ce lot. U4-11 (balance de clôture), U4-17 à U4-21 (stocks et synthèses), U4-23 (gestion des stocks), U4-27 à U4-31 (chaîne complète, terrain, analyse de balance et compte de résultat), U4-32 à U4-34 (amortissement dégressif).

## Traçabilité des leçons et des familles d’exercices

Les QCM et les références du Drill reprennent la leçon indiquée dans leurs liens publics. Les codes de la première colonne s’ajoutent au préfixe d’identifiant `uc4-`.

| Leçon | Références exploitées | Familles associées |
| --- | --- | --- |
| `pourquoi-comptabilite` | U4-01, § 1.1–1.2 | F02 |
| `chaine-comptable` | U4-01, § 1.2 et U4-02, U4-10 | F01 |
| `classes-comptes` | U4-01, § 1.2, U4-03, plan de comptes ANC | F02 |
| `exercice-patrimoine` | U4-01, § 1.2–1.3 et U4-02 | F01, F02 |
| `inventaire` | U4-01, § 1.4 et U4-04, U4-14 | B01 |
| `actif-passif` | U4-01, § 1.5 et U4-05, U4-07, U4-13 | B01, B03 |
| `construire-bilan` | U4-01, § 1.5 et U4-05, U4-06, U4-13 à U4-16 | B02, B04 |
| `immobilisations` | U4-01, § 1.6, U4-08 et U4-22, PCG art. 211-1 et suivants, 214-11 à 214-13 | A01, A05 |
| `lineaire-vnc` | U4-01, § 1.6, U4-08, U4-09, U4-12, PCG art. 214-4 et 214-13 | A01, A02 |
| `prorata` | U4-01, § 1.6, U4-12 et U4-22, PCG art. 214-12 | A03 |
| `tableau-amortissement` | U4-01, § 1.6 et U4-08, U4-09, U4-12, U4-16, U4-22 | A04, A05 |
| `debit-credit` | U4-01, § 1.2 et 1.7, U4-10 et U4-24 | J01, J02 |
| `achats-ventes` | U4-01, § 1.7, U4-10, U4-24 à U4-26, plan de comptes ANC | J01, J02 |
| `tva` | U4-01, § 1.7, U4-24 à U4-26, plan de comptes ANC | J03 |
| `grand-livre` | U4-01, § 1.2 et 1.7, U4-02, U4-10 et U4-24 à U4-26 | J04 |

## Écarts et conventions retenues

- **Bilan.** Dans un exemple de clôture des notes U4-01, les trois montants détaillés sous les dettes (14 400 €, 16,10 € et 285 €) donnent 14 701,10 € alors que le sous-total affiché est 14 697,10 €. Le lot traite le bilan d’ouverture. Il recalcule chaque sous-total depuis l’inventaire et le capital individuel après déduction des dettes du cas.
- **Prorata.** Les notes attribuent 96 jours à un bien daté du 23 septembre. Avec la convention inclusive définie pour ce module, une mise en service le 23 septembre donne 8 jours en septembre et 90 jours ensuite, soit 98 jours. La première période va de la mise en service à la fin de l’année conventionnelle, jour de départ compris. Le 31 et le dernier jour de février valent 30. Cette règle de décompte est une convention pédagogique. Le début de consommation des avantages économiques correspond généralement à la mise en service selon le PCG. [PCG consolidé au 1er janvier 2026, art. 214-11 à 214-13](https://www.anc.gouv.fr/plan-comptable-general-0).
- **Amortissements et centimes.** La base retire la valeur résiduelle retenue dans les paramètres. L’arrondi s’applique au cumul théorique à chaque clôture. L’annuité est la différence entre cumuls. La dernière période consomme exactement la base, même en présence de centimes résiduels. Les durées sont données pour des biens fictifs et les cas ne comportent aucune dépréciation.
- **Comptes et écritures.** Le cours indique parfois des subdivisions agricoles ou lie le débit aux entrées et le crédit aux sorties. Le module retient les numéros généraux 101, 164, 211, 215, 401, 404, 411, 44562, 44566, 44571, 512, 606 et 701. Les mouvements sont déterminés par la nature du compte. La saisie directe par banque est une hypothèse explicite des cas au comptant. Les autres cas passent par un tiers. Les comptes 6061 et 6063 sont regroupés en 606 pour l’initiation. [Plan de comptes ANC](https://www.anc.gouv.fr/files/anc/files/1_Normes_fran%C3%A7aises/Plans%20comptables/2026/Plan-de-comptes-2026.pdf) · [Règlement ANC relatif aux comptes annuels des exploitations agricoles](https://www.anc.gouv.fr/reglement-ndeg-2020-04-du-03-juillet-2020).
- **TVA.** Taux fourni dans chaque énoncé, taxe arrondie au centime sur le HT, puis ajoutée au HT. Quand seul le TTC est fourni, le HT est arrondi après division par un plus le taux et la TVA est la différence. Les exercices posent la déductibilité intégrale sur les achats taxables et l’enregistrement de la taxe de vente à la facturation. Ils ne qualifient pas les taux et régimes d’une exploitation réelle.
