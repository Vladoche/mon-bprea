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

## Qualification du lot UC4-C

Le cours original U4-01, § 1.9.2, § 1.9.2.1, § 1.9.2.2 et § 1.9.3
établit les conventions de présentation et de signes. L’OCR individuel
des PDF U4-11, U4-17 à U4-22, U4-27, U4-29 à U4-31 et U2-01 permet de
retrouver leurs consignes. Les copies locales ont permis de voir les
grilles de synthèse, la ventilation des dettes et l’annexe d’investissement,
avec vérification des postes et des colonnes indépendamment des montants
manuscrits. Pour U4-32 à U4-34, le détail des pages et les écarts
signalés viennent de la relecture visuelle consignée dans l’addendum du
mandat. Les résultats du lot sont recalculés à partir des hypothèses des
exercices et des textes officiels.

### Registre des leçons et des exercices

Les leçons portent le préfixe public `uc4-`. « Corpus » désigne une activité
dont la méthode ou la structure figure dans les consignes ou tableaux.
« Complément » désigne une méthode explicitement définie pour le module,
avec rapprochement normatif lorsque nécessaire. Tous les exemples sont fictifs.

| Leçon | Support, page ou section | Méthode, présentation et hypothèses | Famille |
| --- | --- | --- | --- |
| `balance-resultat` | U4-01 § 1.9.2 ; U4-19, p. 1 et annexe ; U4-20/21, p. 1 | Corpus. Classes 6 et 7, colonnes signées SD − SF et SF − SD, sous-totaux A à Q avec comptes actuels. | CR01, CR02 |
| `resultat-exercice` | U4-01 § 1.9.2 ; U4-31, p. 1 | Corpus. Produits moins charges, signe et contrôle d’un brouillon d’annexe. | CR03 |
| `bilan-synthese` | U4-01 § 1.9.3 ; U4-11, tableau ; U4-17/19/30, p. 1 et annexes | Corpus. Brut, cumul et net, résultat et capital, reconstitution si les annexes couvrent tous les postes. | BC01, BC03 |
| `bilans-comparaison` | U4-18, p. 1 ; U4-29, p. 1 et bilans | Corpus. Écarts entre deux dates, reprise N+1 avec affectation intégrale si l’énoncé la demande. | BC02 |
| `production-exercice` | U4-01 § 1.9.2.2 ; U4-19, tableau des produits ; U4-31, annexe | Corpus et complément. Production vendue, stockée, immobilisée et autoconsommée. Marge commerciale séparée. | SIG01 |
| `valeur-ajoutee` | U4-19/29, p. 1 et SIG | Corpus. Marge commerciale + production − consommations de tiers hors coût déjà déduit des marchandises. | SIG01 |
| `excedent-brut` | U4-19/29/30, p. 1 et SIG | Corpus. VA + aides de fonctionnement − taxes − personnel. Quote-part d’aide à l’investissement après l’EBE. | SIG02 |
| `sig-resultat-caf` | U4-19/30, p. 1 et annexes | Corpus et complément. Résultat courant et résultat net, CAF additive sur le périmètre des comptes documentés. CAF/CREN reste à qualifier. | SIG03 |
| `charges-ateliers` | U4-19/29/30, p. 1 et récapitulatifs | Corpus. Tableau de structure par fonction. Ventilation directe par pièce ou maintien en commun. | M04 |
| `marge-brute` | U4-20/21/30, p. 1 | Corpus et complément. Produit d’activité incluant stocks, autoconsommation au coût et aides attribuables dans les cas. | M01, M04 |
| `ateliers-comparaison` | U4-29, p. 1 et annexes | Corpus. Marges globales, au m², à l’hectare et par lot selon le volume. Contrainte de travail explicite. | M02 |
| `cout-seuil` | U4-29, analyse demandée p. 1 | Complément. Coût par lot et seuil sur prix et coût variable unitaire constants. | M03 |
| `bilan-fonctionnel` | U4-17/18/29/30, p. 1 et bilans | Complément. Reclassement aux valeurs brutes, amortissements dans les ressources stables. | FIN01, FIN02 |
| `fonds-roulement` | U4-17/18/29/30, p. 1 | Corpus et complément. Ressources stables moins emplois stables. | FIN01 |
| `besoin-roulement` | U4-17/18/29/30, p. 1 | Corpus et complément. Stocks et tiers, distinction exploitation et hors exploitation. | FIN02 |
| `tresorerie-nette` | U4-17/29/30, p. 1 | Corpus. FR − BFR et disponibilités − trésorerie passive. | FIN02 |
| `ratios-financiers` | U4-29/30, p. 1 | Complément. Ratios définis dans l’énoncé et dénominateurs pertinents. Pas de seuil universel. | FIN03, FIN04 |
| `endettement-remboursement` | U4-22, p. 1 et échéancier ; U4-30, p. 1 | Corpus et complément. Séparer principal, intérêts, encours et dettes sous douze mois. | FIN03 |
| `comparaison-scenarios` | U2-01, critères C4.1 et projet d’évolution | Corpus. Comparaison avec volumes, coûts, délais et travail explicites. | D01 |
| `diagnostic-gestion` | U2-01, C4.1 ; U4-29/30, p. 1 | Corpus. Constats chiffrés, limites et décision conditionnelle, grille d’autoévaluation. | D01, FIN04 |
| `degressif-conditions` | U4-32 et U4-33, page unique selon l’addendum | Corpus signalé et qualification normative. Éligibilité posée, taux exact, prorata mensuel d’achat. | A06 |
| `degressif-tableau` | U4-33 et U4-34, page unique selon l’addendum | Corpus signalé et qualification normative. Deux plans pour le même bien, bascule et reliquat. | A07 |
| `degressif-minimum` | U4-34, graphique de modulation selon l’addendum | Corpus signalé et qualification normative. Minimum cumulé, annuité minimale et plafond pour une clôture donnée. | A08 |
| `regime-fiscal-ba` | U4-30, p. 1 ; U2-01, C4.2 | Complément. Année 2026, statut, recettes des trois exercices précédents et absence d’option. | FIN04 |
| `capital-interets` et prolongement ciblé | U4-22, p. 1–2, tableaux d’échéances et d’amortissement | Corpus. Annuité constante fournie comme dans le support ou calculée. Variante à principal constant annoncée. Reprise, prêt direct, facturation, frais et écritures au PCG actuel. | I05 |
| `ecriture-liquidation` et prolongement ciblé | U4-27, consigne § 3.6 après le bilan | Corpus et complément. Tableau pédagogique de régularisation par taux, avec crédit antérieur et acomptes. | T03 |

### Règles et conventions UC4-C

- **Compte de résultat.** G = A + B + C + D + E + F et O = J + K + L + M + N.
  Charges G + H + I, produits O + P + Q. Le résultat conserve les soldes
  créditeurs en diminution des charges et les soldes débiteurs en diminution
  des produits. Dans cette grille, L regroupe la gestion courante, M les
  reprises d’exploitation et N les cessions ordinaires et quotes-parts
  d’aides à l’investissement. Une cession ordinaire de matériel relève des
  comptes 657 et 757 dans les cas. Le résultat exceptionnel se limite aux
  opérations classées comme telles selon le PCG. Les anciennes présentations
  en 675/775 et les transferts de charges ne constituent pas le cadre
  de ces variantes. [PCG consolidé au 1er janvier 2026](https://www.anc.gouv.fr/plan-comptable-general-0) ·
  [Plan de comptes officiel](https://www.anc.gouv.fr/files/anc/files/1_Normes_fran%C3%A7aises/Plans%20comptables/2026/Plan-de-comptes-2026.pdf).
- **Bilan.** Le résultat se déduit des comptes 6/7 avant transfert et figure
  une fois au passif. Un 108 encore ouvert contribue avec son signe.
  Dans le cas annuel, le virement au 101 est déjà dans le journal.
  Les en-cours végétaux du cas suivent 331 et 7133, les produits finis
  35513 et 71355, les parts sociales 261. La reprise N+1 suppose une
  affectation intégrale au capital lorsque l’énoncé la prévoit.
  [Comptes annuels des exploitations agricoles, ANC 2020-04](https://www.anc.gouv.fr/reglement-ndeg-2020-04-du-03-juillet-2020) ·
  [Recueil ANC 2026, art. 618-13 et 618-14](https://www.anc.gouv.fr/files/anc/files/1_Normes_fran%C3%A7aises/Reglements/Recueils/PCG_janvier2026/Recueil-PCG-Janvier-2026.pdf#page=242).
- **Aides, prélèvements et cessions.** La subvention d’exploitation du cas
  relève de 741 et entre dans l’EBE. Une subvention d’investissement
  inscrite en capitaux propres suit 131/139, avec quote-part 747. Le
  prélèvement familial au coût est comptabilisé en 73 et 108 dans un cas
  où l’incidence de TVA est donnée comme nulle. L’indemnité générale
  retenue suit 7587 et reste hors produit des ateliers. La CAF réintègre
  dotations et valeur comptable des immobilisations corporelles cédées
  puis retire reprises, prix de cession et quote-part de subvention.
  [PCG consolidé](https://www.anc.gouv.fr/plan-comptable-general-0) ·
  [Règlement agricole ANC 2020-04, art. 132-3](https://www.anc.gouv.fr/reglement-ndeg-2020-04-du-03-juillet-2020).
- **Analytique.** Les lignes sont affectées à un atelier par pièce et
  compte, ou restent communes. Les variations d’approvisionnement du
  scénario concernent l’atelier principal et les salaires saisonniers
  documentés concernent la récolte de l’autre atelier. Les périmètres
  d’activité, de structure et d’exclusion sont indiqués. Le solde après
  structure peut différer du résultat comptable. La définition exacte du
  produit d’activité employée au centre dans tous les cas reste à confirmer.
- **Financement.** Le modèle fonctionnel utilise les immobilisations
  brutes. TVA courante et liquidée en BFRE, TVA d’achat d’immobilisations
  encore isolée et fournisseurs d’immobilisations en BFRHE. Découvert
  en trésorerie passive. Le classement des dettes par échéance reprend
  le principal sous douze mois à partir d’une annexe. L’autonomie
  rapporte les capitaux propres aux ressources stables. L’endettement
  global rapporte les dettes au passif. Les deux rentabilités utilisent
  respectivement le résultat d’exploitation et l’actif économique net,
  puis le résultat net et les capitaux propres. Les ratios sont arrondis
  à deux décimales si leur dénominateur est positif et connu.
- **Dégressif.** Le matériel fictif est neuf, éligible et utilisé dans
  une exploitation agricole au réel. Valeur résiduelle finale nulle dans
  les variantes. Coefficients 1,25, 1,75 et 2,25, avec la borne pédagogique
  de quinze ans. Taux non arrondi et prorata mois d’achat inclus. Sur les
  exercices suivants, comparaison du taux au quotient du reliquat par
  les exercices restants. À égalité le cas garde la méthode dégressive.
  En six ans, le taux exact est de 29,166666… %, au lieu des 29,15 % de
  U4-33. Avec un prix de 20 000 €, une annuité de 7 000 € et un taux de
  35 %, la deuxième annuité est de 4 550 € et non 4 450 € comme dans
  l’exemple signalé de U4-34. Le linéaire comptable comparatif applique
  le 30/360 inclusif du module dès la mise en service. Les cas de
  minimum fiscal font coïncider achat et mise en service au 1er janvier,
  avec exercices pleins et même durée. Le différé régulier dépend ensuite
  de la situation de l’exercice et de l’historique. Il n’est pas calculé
  dans le module. [CGI art. 39 A](https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000037987291) ·
  [CGI art. 39 B](https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000006302320) ·
  [Ann. II, art. 23](https://www.legifrance.gouv.fr/loda/article_lc/LEGIARTI000006293690) ·
  [BA, dégressif agricole](https://bofip.impots.gouv.fr/bofip/10527-PGP.html) ·
  [BOI-BIC-AMT-20-20-30](https://bofip.impots.gouv.fr/bofip/4699-PGP.html) ·
  [BOI-BIC-AMT-10-50-30](https://bofip.impots.gouv.fr/bofip/4711-PGP.html) ·
  [BOI-BIC-AMT-10-50-40](https://bofip.impots.gouv.fr/bofip/4693-PGP.html).
- **TVA et fiscalité.** L’exercice T03 assemble des bases et taxes par
  taux, TVA sur immobilisations et exploitation, crédit et acomptes.
  Il s’agit d’un tableau d’entraînement. Le régime BA de FIN04 est un
  dossier fictif séparé, daté de 2026, avec comparaison des recettes
  N−3 à N−1 aux bornes 129 200 € et 421 000 €. Les années ou statuts
  hors hypothèses et les dossiers incomplets donnent un état non déterminé.
  [Formulaire DGFiP de référence](https://www.impots.gouv.fr/formulaire/3517-agr-sd/tva-regime-simplifie-de-lagriculture) ·
  [BOFiP, régime BA](https://bofip.impots.gouv.fr/bofip/1848-PGP.html) ·
  [Barème BA 2026 à 2028](https://bofip.impots.gouv.fr/bofip/14069-PGP.html).

### Matrice de couverture

`synthèse` et `variantes` renvoient à
[accounting-synthesis.test.js](../../tests/unit/accounting-synthesis.test.js)
et [accounting-synthesis-variants.test.js](../../tests/unit/accounting-synthesis-variants.test.js).
Le contrat pédagogique et les références sont vérifiés par
[accounting-content.test.js](../../tests/integration/accounting-content.test.js).
La recette navigateur du cas et des familles complémentaires se trouve dans
[uc4-accounting-annual.spec.js](../../tests/e2e/uc4-accounting-annual.spec.js).

| Compétence | État | Exercices et preuve |
| --- | --- | --- |
| Balance complète ou limitée à la gestion, charges et produits signés, résultat | COUVERT ET TESTÉ | U4-01, U4-11, U4-19 à U4-21, U4-31. CR01–CR03, synthèse et variantes. |
| Présentation du bilan, annexes, net seul, capital inconnu, 108 présent ou viré, contrôle et reprise N+1 | COUVERT ET TESTÉ | U4-01, U4-17/18/19/29/30. BC01–BC03, synthèse et variantes. |
| Variations des stocks achetés et produits, végétaux en terre, parts sociales, prélèvements en nature | COUVERT AVEC CONVENTION EXPLICITE | U4-17–U4-21, U4-27, U4-31. Cas annuel, CR02, BC01, variantes. |
| Marges commerciales, production, VA, EBE, résultats et CAF | COUVERT AVEC CONVENTION EXPLICITE | U4-19/29/30. SIG01–SIG03, synthèse et variantes. |
| Produit d’activité, paie affectée, charges communes, contrôle des marges et ratios d’atelier | COUVERT AVEC CONVENTION EXPLICITE | U4-19–U4-21, U4-29/30. M01, M02, M04, fixture indépendante et variantes. |
| Coûts et seuil de rentabilité simple | COUVERT AVEC CONVENTION EXPLICITE | M03, complément de l’analyse U4-29, seuil sans contribution testé. |
| FR, BFRE, BFRHE et TN, deux calculs et reclassements | COUVERT AVEC CONVENTION EXPLICITE | U4-17/18/29/30. FIN01, FIN02, FIN04, synthèse et variantes. |
| Endettement global, LMT, CT et annuités, ratios courants | COUVERT AVEC CONVENTION EXPLICITE | U4-22, U4-30. FIN03, FIN04, contrôles des échéances et dénominateurs. |
| Reprise, achat, TVA, financement, remboursement et écritures | COUVERT ET TESTÉ | U4-22. I05, échéancier indépendant, variantes et parcours Chromium. |
| Régularisation annuelle de TVA | COUVERT AVEC CONVENTION EXPLICITE | U4-27 § 3.6. T03, calcul indépendant par facture, crédit et acomptes. |
| Prorata dégressif, taux, bascule, comparaison linéaire et minimum cumulé | COUVERT AVEC CONVENTION EXPLICITE | U4-32–U4-34 selon l’addendum, textes fiscaux. A06–A08, fixtures et variantes. |
| Statut fiscal de plein droit du cas individuel établi | COUVERT AVEC CONVENTION EXPLICITE | U4-30, barème 2026. FIN04, seuils et pièces manquantes testés. |
| Diagnostic C4.1, projet chiffré, effets sur les résultats, la trésorerie et le travail | COUVERT ET TESTÉ | U2-01, U4-29/30. D01, cas annuel v2, différences calculées et autoévaluation. |
| Comparaison N−1/N et colonnes de rappel | COUVERT AVEC CONVENTION EXPLICITE | CR02 présente un historique de gestion N−1 apporté par un exercice fictif distinct. BC02 rapproche le bilan d’ouverture repris de N−1 du bilan N. Les anciens cas continuent avec leurs données historiques. |
| Rattrapage des amortissements régulièrement différés et autres dimensions C2/C4 | PARTIELLEMENT COUVERT | A08 contrôle la clôture étudiée. L’organisation du travail et les choix juridiques de l’épreuve restent hors de ce lot. |
| CREN, CAF/CREN, ratio de solvabilité bancaire et revenu disponible selon le centre | NON QUALIFIÉ FAUTE DE SOURCE | U4-30, p. 1, identifie ces demandes. FIN04 indique les conventions à demander avant correction ou interprétation. |

### Recette locale du 3 décembre 2026

La suite Vitest a réussi avec 927 tests et un test ignoré. Le lot UC4-C
ajoute 69 000 variantes ciblées, soit mille par famille et niveau, et
3 000 nouveaux cas, soit mille par niveau en alternant les quatre
exploitations. La qualification vérifie les signes, la chaîne comptable
jusqu’à la clôture, la cohérence du projet, les onze étapes et la
reproductibilité à paramètres identiques. Les fixtures indépendantes
couvrent notamment le résultat, le bilan, les marges, le dégressif, la
modulation et l’échéancier.

Les 30 parcours Chromium comptables ont réussi sur l’artefact Pages local.
Ils couvrent notamment les cours et QCM, le Drill, les documents et
exercices ciblés, les onze étapes, la reprise des deux versions, les
conflits, le quota, les espaces de comptes fictifs, le clavier et le
mode sombre personnalisé sur mobile. Safari et le lecteur d’écran natif
restent à vérifier. Le contrôle automatisé de la notice V1.6 a réussi.

Sur Node.js 24 et mille essais mixtes, le temps médian de génération
d’un cas est passé de 0,101 ms en v1 à 0,175 ms en v2. Le 95e centile
vaut respectivement 0,224 ms et 0,367 ms. La synthèse depuis la balance
vaut 0,014 ms en médiane et 0,029 ms au 95e centile. La projection de
l’étape des indicateurs vaut 0,099 ms et 0,183 ms. Le module du cas passe
d’environ 26 à 29 kB en source locale et la banque Drill de 94 à 149 kB,
hors compression et selon les fins de ligne du checkout.

Dans Chromium de bureau, sur sept répétitions par opération et une
variante approfondie, la médiane action et rendu de la balance vaut
26,2 ms en v1 et 30,0 ms en v2. La saisie d’un solde jusqu’au statut
d’enregistrement vaut 35,3 ms et 43,4 ms respectivement. Pour le compte
de résultat v2, les deux mesures sont 15,4 ms et 32,5 ms. Ces mesures
de laboratoire incluent le coût du navigateur et de l’automatisation.
