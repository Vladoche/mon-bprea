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

Le lot UC4-A a laissé l’exploitation de U4-11, U4-17 à U4-21, U4-23 et
U4-27 à U4-34 aux lots suivants. La qualification complémentaire pour UC4-B
figure ci-dessous.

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

## Qualification du lot UC4-B

Le 2 décembre 2026, lecture du cours original U4-01, § 1.7, § 1.8 et
§ 1.9.1. Les PDF du corpus ont été consultés par extraction de leur
contenu. Le scan U4-11 a aussi été vérifié visuellement. Les tableaux
suivent la structure des pièces du centre. Les exploitations, pièces et
corrections du site ont été créées pour le lot.

| Références | Apport exploité et limites |
| --- | --- |
| U4-01, § 1.7 et U4-03, U4-10, U4-24 à U4-26 | Pièce, facture et règlement, colonnes et reports vers le grand livre. Des annotations et des références de factures sont mal reconnues par l’OCR. Les comptes ont été recoupés avec les plans officiels. |
| U4-01, § 1.8, U4-17 et U4-23 | Relevés initial et final, annulation et constatation des stocks, amortissements et liquidation de TVA. L’absence de mouvement pour une valeur nulle et le sens des deux familles de variations sont explicités dans les exercices. |
| U4-18, U4-22 et U4-28 | Inventaires successifs, plan de remboursement, investissement et financement d’un terrain. Les montants, frais et comptes manuscrits n’ont pas été repris. Le prêt fournit directement le principal et les intérêts par échéance. |
| U4-01, § 1.9.1, U4-11 et U4-27 | Cas de l’ouverture à la balance et contrôle des mouvements et des soldes. Le scan U4-11 confirme les colonnes Compte, Libellé, mouvements débit/crédit, soldes débiteur/créditeur et totaux. Les synthèses qui suivent sont réservées à UC4-C. |

| Leçons | Références et familles |
| --- | --- |
| 16 à 19 — Factures à crédit, tiers, règlements et reports | U4-01 § 1.7, U4-10 et U4-24 à U4-27. J05 à J08. |
| 20 à 23 — Acquisition, financement, échéances et dotation | U4-01 § 1.8, U4-18, U4-22 et U4-28. I01 à I04. |
| 24 à 27 — Valorisation, consommation, production et écritures de stocks | U4-01 § 1.8, U4-17, U4-18 et U4-23. S01 à S03. |
| 28 à 31 — TVA, exigibilité, solde et liquidation | U4-01 § 1.7 et § 1.8, U4-24 à U4-27, PCG et BOFiP. T01 à T02. |
| 32 à 35 — Inventaire, opérations diverses, balance et anomalies | U4-01 § 1.8 et § 1.9.1, U4-10, U4-11 et U4-27. C01 à C02. |

### Règles et hypothèses de calcul du lot B

- **Achats et ventes.** Le règlement est lié à une facture et réduit le
  solde TTC dû. Le module utilise les comptes 401, 404, 411 et 512, avec
  un passage direct par la banque pour les opérations au comptant du
  scénario. [Plan de comptes ANC 2026](https://www.anc.gouv.fr/files/anc/files/1_Normes_fran%C3%A7aises/Plans%20comptables/2026/Plan-de-comptes-2026.pdf).
- **Terrains et amortissement.** L’art. 213-8 prévoit l’incorporation des
  coûts directement attribuables et encadre le choix de traitement des
  droits de mutation, honoraires, commissions et frais d’actes en comptes
  individuels. Pour U4-B, le cas terrain incorpore les frais d’acte fournis
  et pose un terrain nu, sans TVA dans ce scénario. Sa durée d’utilisation
  est non limitée. Le matériel relève du 215, la dotation du 68112 et le
  cumul du 2815. Le prorata 30/360 inclusif et l’arrondi du cumul restent les
  conventions pédagogiques du lot A. [PCG, art. 213-8 et 214-11 à 214-13](https://www.anc.gouv.fr/plan-comptable-general-0).
- **Stocks.** Les coûts unitaires sont fournis, hors TVA récupérable et
  sans dépréciation. Les approvisionnements des cas sont des amendements
  suivis en 31111 et 60111, avec variation au 6031. Leur variation de
  charges vaut SI − SF. Les produits finis transformés sont suivis en
  35513, avec production stockée SF − SI au 71355. L’inventaire intermittent
  conserve les deux mouvements et omet celui dont le montant est nul.
  [PCG, art. 213-30 à 213-35](https://www.anc.gouv.fr/plan-comptable-general-0) ·
  [Règlement ANC 2020-04, art. 131-1](https://www.anc.gouv.fr/reglement-ndeg-2020-04-du-03-juillet-2020).
- **TVA.** Les factures taxables simulées coïncident avec la livraison des
  biens, sans acompte, avec taxe exigible à la livraison et droit intégral
  à déduction exercé sur justificatif. L’exigibilité des services à
  l’encaissement et l’option pour les débits figurent dans le cours comme
  distinctions, sans écritures de services simulées. Les taux fournis,
  l’absence de report initial et la liquidation annuelle unique sont des
  hypothèses d’entraînement. [BOFiP, livraisons de biens](https://bofip.impots.gouv.fr/bofip/534-PGP.html/identifiant%3DBOI-TVA-BASE-20-10-20221221) ·
  [BOFiP, prestations de services](https://bofip.impots.gouv.fr/export/pdf/4849) ·
  [BOFiP, conditions d’exercice du droit à déduction](https://bofip.impots.gouv.fr/bofip/1133-PGP.html/identifiant%3DBOI-TVA-DED-40-20-20250108).
- **Liquidation.** La convention de U4-01 au 44583 pour un crédit est
  précisée. Le plan distingue la dette (44551), le crédit à reporter
  (44567), la demande de remboursement (44583) et les comptes de
  régularisation (4458). Les cas soldent 44571, 44562 et 44566, avec une
  seule contrepartie d’écart éventuelle. [Plan de comptes ANC 2026](https://www.anc.gouv.fr/files/anc/files/1_Normes_fran%C3%A7aises/Plans%20comptables/2026/Plan-de-comptes-2026.pdf).
- **Apports et prélèvements.** Les fonds privés virés dans l’entreprise
  individuelle passent par le 108. Le prêt versé engage la dette au 164.
  L’échéance sépare le principal du 6611. La production autoconsommée
  relève du 73 selon l’art. 132-3 agricole. Les cas traitent uniquement le
  prélèvement monétaire personnel, distinct de la valorisation et des
  incidences fiscales d’un prélèvement de biens. Le solde du 108 est viré
  au 101 à la clôture avant établissement de la balance. Les échéances
  fournies couvrent les intérêts de l’exercice.
  [PCG, compte 108](https://www.anc.gouv.fr/plan-comptable-general-0) ·
  [Règlement ANC 2020-04, art. 132-3](https://www.anc.gouv.fr/reglement-ndeg-2020-04-du-03-juillet-2020).

U4-19 à U4-21 et U4-29 à U4-31 restent des références pour UC4-C.
