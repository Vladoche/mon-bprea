# Refonte des cours UC3 et UC4

La [cartographie machine](../../assets/course-chapters.js) et le [relevé historique](../../scripts/course-volume-baseline.json) couvrent les 78 leçons. Les cinq cours d’agronomie et les neuf cours de comptabilité constituent le parcours principal. Les archives conservent les deux catalogues antérieurs.

## Relevé avant et après

Le contrôle `node scripts/qualify-course-edition.mjs` applique le même compteur aux corps de lecture historiques et aux cours approfondis. Les sous-sections sont incluses dans le nombre de titres. Le compteur écarte les titres eux-mêmes, la navigation et les QCM du volume visible. Le mode `--complete` exige les quatorze cours.

| UC | Cours approfondi | Anciennes leçons | Mots avant | Mots après | Coefficient | Sections et sous-sections | Exemples | QCM | Sources du chapitre | Convention ou limite |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- | --- |
| UC3 | Formation du sol, constituants, granulométrie et texture | 4 | 1102 | 4444 | 4,03 | 15 | 4 | 20 | ODT « Pédogenèse » et § 1 A–B, Menu p. 1–2, Récapitulatif p. 1–2, AstuceTextureSol p. 1 | Fleury et Fournier, repères tactiles. Frontières du triangle traitées selon la convention de l’outil. |
| UC3 | Structure, porosité, battance et fonctionnement physique du sol | 2 | 571 | 2314 | 4,05 | 11 | 3 | 18 | ODT § 1 B–C et réserve facilement utilisable, Récapitulatif p. 1–2 | Indices empiriques de sensibilité. La grille du laboratoire peut différer. |
| UC3 | Biologie du sol, organismes, humus et complexe argilo-humique | 4 | 1035 | 4170 | 4,03 | 15 | 4 | 20 | ODT § 1 C et § 2 A–C, Récapitulatif p. 3, Lexique p. 3, Méthode p. 1 | Comparaisons sous protocole. Les formes typiques sont à adapter au milieu observé. |
| UC3 | Matière organique, rapport C/N et bilan humique | 4 | 1266 | 5073 | 4,01 | 15 | 4 | 24 | ODT § 2 A et D, Récapitulatif p. 3, Méthode p. 2–7 | K1 et K2 donnés par scénario. Le modèle prend la MO comme stock humique de référence. |
| UC3 | Propriétés chimiques et diagnostic de fertilité du sol | 5 | 1632 | 6556 | 4,02 | 19 | 4 | 25 | Menu p. 1, Lexique p. 2–3 et 6, les trois bulletins, Récapitulatif p. 1–3, Plantes bio-indicatrices, Fiche évaluation p. 1–4 et 9 | Repères propres aux méthodes. Les symptômes et plantes orientent des hypothèses. |
| UC4 | Fondements et organisation de la comptabilité agricole | 4 | 925 | 3731 | 4,03 | 14 | 3 | 18 | U4-01 § 1.1–1.3, schéma U4-02, classes U4-03 | Plan de comptes applicable à l’entité. Les écritures détaillées sont traitées dans les cours concernés. |
| UC4 | Inventaire, patrimoine et bilan d’ouverture | 3 | 713 | 2896 | 4,06 | 10 | 3 | 20 | U4-01 § 1.4–1.5, modèle d’inventaire U4-04, bilan U4-05–06 et exercice U4-14 | Cas individuels simplifiés. Traitement général des subventions et découverts hors périmètre des exercices d’ouverture. |
| UC4 | Immobilisations et amortissements linéaires et dégressifs | 8 | 1694 | 6806 | 4,02 | 21 | 6 | 25 | U4-01 § 1.6, U4-08–09, U4-12, U4-22, U4-32 à U4-34 et addendum UC4-C | Distinguer le plan économique, le dégressif fiscal et la modulation à une clôture selon les hypothèses du cas. |
| UC4 | Partie double, journal et grand livre | 3 | 550 | 2228 | 4,05 | 9 | 3 | 18 | U4-01 § 1.2 et 1.7, U4-02, U4-10, U4-24 à U4-27 | Les taux et le droit à déduction sont des données des exemples. |
| UC4 | Comptabilité courante et TVA | 9 | 1834 | 7346 | 4,01 | 22 | 6 | 25 | U4-01 § 1.7, U4-24 à U4-27, règles d’exigibilité et liquidation | Consignes de taux et d’exigibilité documentées par cas. |
| UC4 | Investissements, emprunts et financement | 3 | 639 | 2582 | 4,04 | 9 | 3 | 22 | U4-01, investissement U4-22 et cas annuel U4-27 | Frais d’acte incorporés et terrain nu pour le cas du module. Les dossiers réels suivent leurs pièces et règles. |
| UC4 | Stocks, opérations de clôture et balance | 8 | 1645 | 6583 | 4,00 | 20 | 5 | 25 | U4-01 § 1.8 et § 1.9.1, U4-10–11, stocks U4-23 et cas U4-27 | Valorisation des stocks et ajustements selon le scénario. |
| UC4 | Documents de synthèse et soldes intermédiaires de gestion | 8 | 1377 | 5550 | 4,03 | 14 | 3 | 25 | U4-01, U4-11 et U4-17–19, U4-29–30 et addendum UC4-C | Versions des comptes de synthèse selon le PCG et le modèle agricole. |
| UC4 | Comptabilité analytique et diagnostic économique et financier | 13 | 2108 | 8445 | 4,01 | 17 | 4 | 28 | U4-01 § 2, U4-17/18/29/30, addendum UC4-C et barème BA daté | Conventions du centre à confirmer pour CAF/CREN, solvabilité bancaire, revenu disponible et périmètre du produit d’activité. |

L’UC3 passe de 5 606 à 22 557 mots, avec 107 questions et 19 exemples résolus. L’UC4 passe de 11 485 à 46 167 mots, avec 206 questions et 36 exemples résolus. Les sous-totaux incluent uniquement les corps de lecture.

## Matrice de reprise des compétences et liens

Chaque ancien identifiant est à la fois la clé de sa tentative historique et l’ancre de la section correspondante dans le nouveau cours. Les registres [agronomie](SOURCES-AGRONOMIE-UC3.md#traçabilité-des-compétences) et [comptabilité](SOURCES-COMPTABILITE-UC4.md#traçabilité-des-leçons-et-des-familles-dexercices) détaillent la compétence et le repère de source par identifiant. Les exercices reprennent leurs familles à cet emplacement. La bibliothèque conserve ses relations historiques et les résout dans le cours regroupé. Chaque correction du nouveau QCM renvoie à la section à relire.

| Cours | Anciennes leçons et ancres de compétence | Exercices | État |
| --- | --- | --- | --- |
| Formation du sol, constituants, granulométrie et texture | `uc3-pedogenese`, `uc3-constituants-phases`, `uc3-granulometrie-texture`, `uc3-texture-terrain` | PHY01, PHY02, PHY03, PHY04 | Corps et QCM présents |
| Structure, porosité, battance et fonctionnement physique du sol | `uc3-structure-porosite`, `uc3-battance-erosion` | PHY05, PHY07, PHY06 | Corps et QCM présents |
| Biologie du sol, organismes, humus et complexe argilo-humique | `pedofaune`, `pedoflore`, `uc3-formes-humus`, `uc3-complexe-argilo-humique` | BIO02, BIO03, BIO04, CHI02 | Corps et QCM présents |
| Matière organique, rapport C/N et bilan humique | `matiere-organique`, `rapport-cn`, `uc3-stock-matiere-organique`, `uc3-bilan-humique` | BIO02, BIO06, BIO01, BIO05, BIO07 | Corps et QCM présents |
| Propriétés chimiques et diagnostic de fertilité du sol | `uc3-ph-acidite`, `uc3-cec`, `uc3-taux-saturation`, `uc3-fertilite-minerale`, `uc3-analyse-sol` | CHI01, CHI02, CHI03, CHI04, DIA01, DIA02 | Corps et QCM présents |
| Fondements et organisation de la comptabilité agricole | `uc4-pourquoi-comptabilite`, `uc4-chaine-comptable`, `uc4-classes-comptes`, `uc4-exercice-patrimoine` | F02, F01 | Corps et QCM présents |
| Inventaire, patrimoine et bilan d’ouverture | `uc4-inventaire`, `uc4-actif-passif`, `uc4-construire-bilan` | B01, B03, B02, B04 | Corps et QCM présents |
| Immobilisations et amortissements linéaires et dégressifs | `uc4-immobilisations`, `uc4-lineaire-vnc`, `uc4-prorata`, `uc4-tableau-amortissement`, `uc4-dotation-cloture`, `uc4-degressif-conditions`, `uc4-degressif-tableau`, `uc4-degressif-minimum` | A01, A05, A02, A03, A04, I04, A06, A07, A08 | Corps et QCM présents |
| Partie double, journal et grand livre | `uc4-debit-credit`, `uc4-grand-livre`, `uc4-ecritures-successives` | J01, J02, J04, J08 | Corps et QCM présents |
| Comptabilité courante et TVA | `uc4-achats-ventes`, `uc4-tva`, `uc4-achats-ventes-credit`, `uc4-creances-dettes`, `uc4-reglements-rapprochement`, `uc4-collectee-deductible`, `uc4-exigibilite-tva`, `uc4-dette-credit-tva`, `uc4-ecriture-liquidation` | J01, J02, J03, J05, J06, J07, J08, T01, T02, T03 | Corps et QCM présents |
| Investissements, emprunts et financement | `uc4-acquisition-frais`, `uc4-apport-emprunt`, `uc4-capital-interets` | I01, I02, I03, I05 | Corps et QCM présents |
| Stocks, opérations de clôture et balance | `uc4-valoriser-stocks`, `uc4-approvisionnements-consommes`, `uc4-stocks-production`, `uc4-ecritures-stocks`, `uc4-inventaire-cloture`, `uc4-ajustements-cloture`, `uc4-balance-cloture`, `uc4-anomalies-balance` | S01, S02, S03, C01, C02 | Corps et QCM présents |
| Documents de synthèse et soldes intermédiaires de gestion | `uc4-balance-resultat`, `uc4-resultat-exercice`, `uc4-bilan-synthese`, `uc4-bilans-comparaison`, `uc4-production-exercice`, `uc4-valeur-ajoutee`, `uc4-excedent-brut`, `uc4-sig-resultat-caf` | CR01, CR02, CR03, BC01, BC03, BC02, SIG01, SIG02, SIG03 | Corps et QCM présents |
| Comptabilité analytique et diagnostic économique et financier | `uc4-charges-ateliers`, `uc4-marge-brute`, `uc4-ateliers-comparaison`, `uc4-cout-seuil`, `uc4-bilan-fonctionnel`, `uc4-fonds-roulement`, `uc4-besoin-roulement`, `uc4-tresorerie-nette`, `uc4-ratios-financiers`, `uc4-endettement-remboursement`, `uc4-comparaison-scenarios`, `uc4-diagnostic-gestion`, `uc4-regime-fiscal-ba` | M04, M01, M02, M03, FIN01, FIN02, FIN03, FIN04, D01 | Corps et QCM présents |

| Cours rédigé | Exemples résolus et compétences évaluées |
| --- | --- |
| Formation et texture | Tri d’une planche légère, normalisation à une frontière, diagnostic à deux horizons et test tactile contradictoire. Le QCM mobilise l’origine du profil, les trois phases, les bases granulométriques, les axes et l’incertitude du toucher. |
| Structure et battance | Croûte, couche dense à indice faible et comparaison entre zones. Le QCM mobilise les agrégats, la circulation de l’eau, les calculs aux seuils et la qualification des observations. |
| Biologie du sol | Comptage de vers, respiration rapportée à la biomasse, lecture de l’humus et comparaison organo-minérale. Le QCM mobilise les groupes, les indicateurs, l’engorgement et le complexe d’échange. |
| Bilan humique | Calcul à l’hectare, à la parcelle et par zones, équivalence des bases d’un apport. Le QCM distingue C/N, matière sèche et humifiée, quotités K1/K2, facteurs de conversion et sensibilité. |
| Fertilité | Comparaison des pH, bulletin ventilé en rubriques de charge et de masse, diagnostic carottes et comparaison de campagnes. Le QCM couvre les pH, les méthodes, les cations, la saturation et les vérifications de terrain. |
| Fondements comptables | Facture et encaissement, coupure d’exercice et circuit du prêt et du matériel jusqu’au bilan. Le QCM couvre pièces, classes, exercice, patrimoine, activité et trésorerie. |
| Bilan d’ouverture | Capital d’équilibrage, brut et net, reprise et copropriété. Le QCM couvre périmètre, inventaire, classement, calcul et rapprochement. |
| Partie double | Achat comptant, règlement partiel et série mêlant clients et fournisseurs. Le QCM couvre colonnes, grand livre, rapprochements et cumul de balance. |
| Amortissements | Valeur résiduelle, deux proratas, plans comparatifs, minimum, deux durées et égalité avant bascule. Le QCM couvre les écritures, l’éligibilité, les coefficients, les calculs, la modulation et le rapprochement. |
| Financement | Terrain, échéancier à capital constant et investissement avec apport, prêt et tension de paiement. Le QCM couvre frais, TVA, financement, intérêts et trésorerie. |

| Comptabilité courante et TVA | Factures et avoir, dette, déclaration multiligne, régularisation simple et crédit. Le QCM vérifie les dates d’exigibilité, le rapprochement et les écritures. |
| Stocks et clôture | Entrées et sorties, variations, valorisation, cas annuel de l’ouverture au contrôle des soldes et anomalies. Le QCM demande de vérifier les signes, les pièces, la période, le cumul et le solde. |
| Synthèse et SIG | Compte de résultat, bilan net avec reprise et SIG jusqu’à la CAF. Le QCM couvre les deux variations de stock, le passage du brut au net, les couches de résultat et les ajustements de CAF. |
| Analytique et diagnostic | Deux ateliers, prix et seuil, bilan fonctionnel contrôlé par deux calculs, budget de trésorerie et deux bornes de régime BA. Le QCM combine ventilation, coefficients, retraitements et décision sous condition. |

Pour retrouver les questions et corrections d’une compétence précise, ouvre le module QCM associé dans le [dossier des chapitres](../../assets/chapitres/) et cherche la valeur de `section` indiquée dans la matrice. L’ordre dans le module correspond à celui du questionnaire. Les exercices reprennent ces mêmes ancres depuis leurs pages de résultat.

## Relecture des mécanismes

- En agronomie, le diagnostic relie les mesures physiques et biologiques à la lecture des résultats de laboratoire. Les contrôles refont notamment la normalisation granulométrique, la classification sur une frontière de texture, des indices de battance et le bilan de matière organique du cas de carottes. Les repères du CFPPA sont distingués des interprétations de laboratoire. Le document original « Introduction à l’agronomie » fournit les mécanismes de base, complétés par la méthode de bilan, les bulletins et les ressources indiquées dans le tableau.
- En comptabilité, les cas écrivent les mouvements avant de commenter leur effet sur le résultat et la banque. Les contrôles refont les proratas, les annuités et la bascule au linéaire, la liquidation de TVA, les cumuls et soldes de clôture, le pont SIG–CAF et la double trésorerie. La lecture de U4-32 à U4-34 a permis de séparer la règle du dégressif des écarts arithmétiques repérés dans les supports.
- En diagnostic, les cas distinguent activité, cycle et disponibilités. Le simulateur fiscal vérifie les bornes, tandis que les indicateurs propres au centre indiqués dans la matrice demandent encore une convention. Les corrections renvoient à la partie utile du cours et les compétences de production d’un document ou d’un diagnostic se travaillent dans les exercices associés.

## Historiques et recette

Le catalogue de progression bascule avec l’édition complète. La route de chaque ancien cours et de son QCM continue à utiliser son identifiant. L’archive l’associe à son nouveau cours. Aucun score n’est transposé entre les éditions. Les références du Drill changent à l’affichage seulement, sans modification de la banque ni des instantanés. Les services existants conservent le catalogue historique pour l’import volontaire, et leurs écritures inchangées. Les calculs de progression utilisent uniquement le catalogue actif. Les QCM continuent d’afficher les totaux de leurs tentatives.

En Chromium sur la stack Supabase locale dédiée, deux comptes fictifs ont permis de vérifier qu’une ancienne tentative 3/3 et une nouvelle 12/18 restent distinctes, qu’une perte d’acquittement conserve le même UUID et qu’un compte ne voit pas les tentatives de l’autre. La qualification automatique associe le corps de chaque cours, ses titres, ses questions, ses corrections et les ancres historiques. Les vérifications numériques utilisent des résultats attendus indépendants des générateurs.
