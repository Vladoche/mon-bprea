export const chapters = [
  'Les fondamentaux de la comptabilité',
  'L’inventaire et le bilan d’ouverture',
  'Les immobilisations et amortissements linéaires',
  'Initiation à la partie double',
  'Comptabilité courante approfondie',
  'Investissements et financement',
  'Inventaire et gestion des stocks',
  'TVA et régularisation',
  'Opérations de clôture et balance',
  'Les documents de synthèse',
  'Soldes intermédiaires de gestion',
  'Marges et comptabilité analytique',
  'Structure financière et trésorerie',
  'Diagnostic économique et financier',
];

export const families = [
  ['F01', 0, 'Chaîne comptable', 'Remettre les documents en ordre et choisir le bon justificatif.', 'uc4-chaine-comptable'],
  ['F02', 0, 'Classes de comptes', 'Reconnaître la nature d’un compte et le document où le retrouver.', 'uc4-classes-comptes'],
  ['B01', 1, 'Inventaire', 'Classer les éléments de l’inventaire par poste du bilan.', 'uc4-inventaire'],
  ['B02', 1, 'Bilan d’ouverture', 'Construire un bilan équilibré à partir de l’inventaire.', 'uc4-construire-bilan'],
  ['B03', 1, 'Capital individuel', 'Isoler le capital individuel dans un bilan simple.', 'uc4-actif-passif'],
  ['B04', 1, 'Bilan avec erreurs', 'Repérer les mauvais classements et rectifier les totaux.', 'uc4-construire-bilan'],
  ['A01', 2, 'Annuité linéaire', 'Identifier les biens amortissables et calculer le taux et l’annuité pleine.', 'uc4-lineaire-vnc'],
  ['A02', 2, 'VNC et cumul', 'Calculer le cumul des dotations et la valeur nette comptable.', 'uc4-lineaire-vnc'],
  ['A03', 2, 'Prorata temporis', 'Compter les jours conventionnels et calculer la première dotation.', 'uc4-prorata'],
  ['A04', 2, 'Tableau d’amortissement', 'Compléter les annuités, les cumuls et les valeurs nettes à chaque clôture.', 'uc4-tableau-amortissement'],
  ['A05', 2, 'Parc de matériel', 'Calculer les dotations de plusieurs biens et leur total.', 'uc4-immobilisations'],
  ['J01', 3, 'Achat', 'Enregistrer une facture d’achat et, le cas échéant, son règlement.', 'uc4-achats-ventes'],
  ['J02', 3, 'Vente', 'Enregistrer une vente et, le cas échéant, son encaissement.', 'uc4-achats-ventes'],
  ['J03', 3, 'Facture avec TVA', 'Calculer les montants HT, TVA et TTC, puis passer l’écriture.', 'uc4-tva'],
  ['J04', 3, 'Grand livre', 'Reporter les mouvements d’un compte puis calculer ses totaux et son solde.', 'uc4-grand-livre'],
  ['J05', 4, 'Achat à crédit et règlement', 'Suivre la facture d’achat et les paiements qui diminuent la dette.', 'uc4-achats-ventes-credit'],
  ['J06', 4, 'Vente à crédit et encaissement', 'Passer la facture puis suivre les encaissements dans le compte client.', 'uc4-creances-dettes'],
  ['J07', 4, 'Règlement partiel', 'Rapprocher les avis bancaires des factures et calculer ce qui reste dû.', 'uc4-reglements-rapprochement'],
  ['J08', 4, 'Série de factures', 'Enregistrer et rapprocher plusieurs pièces dans l’ordre des opérations.', 'uc4-ecritures-successives'],
  ['I01', 5, 'Acquisition d’immobilisation', 'Calculer le coût d’entrée et passer l’écriture d’acquisition.', 'uc4-acquisition-frais'],
  ['I02', 5, 'Investissement financé', 'Distinguer l’achat de matériel, l’apport et le versement du prêt.', 'uc4-apport-emprunt'],
  ['I03', 5, 'Remboursement d’emprunt', 'Suivre le capital restant dû et enregistrer les échéances fournies.', 'uc4-capital-interets'],
  ['I04', 5, 'Dotations aux amortissements', 'Compléter le tableau de l’exercice et comptabiliser la dotation.', 'uc4-dotation-cloture'],
  ['S01', 6, 'Valorisation d’inventaire', 'Valoriser des quantités relevées et choisir le poste correspondant.', 'uc4-valoriser-stocks'],
  ['S02', 6, 'Variation des stocks d’approvisionnement', 'Calculer la charge consommée et enregistrer les deux valeurs d’inventaire.', 'uc4-approvisionnements-consommes'],
  ['S03', 6, 'Variation des stocks de produits', 'Mesurer le stockage ou le déstockage et passer les écritures d’inventaire.', 'uc4-stocks-production'],
  ['T01', 7, 'Solde des comptes de TVA', 'Déterminer si la période laisse une dette ou un crédit de TVA.', 'uc4-dette-credit-tva'],
  ['T02', 7, 'Liquidation de TVA', 'Solder la TVA collectée et déductible, puis constater l’écart.', 'uc4-ecriture-liquidation'],
  ['C01', 8, 'Grand livre multi-opérations', 'Reporter des pièces courantes et des ajustements puis contrôler leur sens.', 'uc4-ajustements-cloture'],
  ['C02', 8, 'Balance de clôture', 'Construire la balance avant résultat et contrôler ses quatre colonnes.', 'uc4-balance-cloture'],
].map(([id, chapter, title, description, lesson]) => ({ id, chapter, title, description, lesson }));

families.push(...[
  ['A06', 2, 'Première annuité dégressive', 'Calcule le taux, les mois et la première annuité fiscale.', 'degressif-conditions'],
  ['A07', 2, 'Plans dégressif et linéaire', 'Complète les deux tableaux et repère la bascule.', 'degressif-tableau'],
  ['A08', 2, 'Minimum linéaire cumulé', 'Contrôle une annuité fiscale modulée à une clôture.', 'degressif-minimum'],
  ['I05', 5, 'Renouvellement et échéancier', 'Calcule la reprise, le financement, les intérêts et les écritures.', 'capital-interets'],
  ['T03', 7, 'Régularisation annuelle de TVA', 'Regroupe les opérations par taux et calcule le solde de la période.', 'ecriture-liquidation'],
  ['CR01', 9, 'Classement des charges et produits', 'Affecte chaque solde à son poste.', 'balance-resultat'],
  ['CR02', 9, 'Compte de résultat', 'Construis les tableaux des charges et des produits.', 'balance-resultat'],
  ['CR03', 9, 'Contrôle du résultat', 'Retrouve une erreur et calcule le résultat avec son signe.', 'resultat-exercice'],
  ['BC01', 9, 'Bilan de clôture', 'Calcule les immobilisations nettes, les capitaux propres et l’équilibre.', 'bilan-synthese'],
  ['BC02', 9, 'Comparaison de bilans', 'Compare l’ouverture et la clôture et calcule la reprise de N+1.', 'bilans-comparaison'],
  ['BC03', 9, 'Balance partielle et annexes', 'Complète le bilan et retrouve le capital individuel.', 'bilan-synthese'],
  ['SIG01', 10, 'Production et valeur ajoutée', 'Distingue production, marge commerciale et consommations de tiers.', 'valeur-ajoutee'],
  ['SIG02', 10, 'EBE et exploitation', 'Explique le passage de la valeur ajoutée au résultat d’exploitation.', 'excedent-brut'],
  ['SIG03', 10, 'SIG et CAF', 'Calcule les niveaux de résultat et la capacité d’autofinancement.', 'sig-resultat-caf'],
  ['M01', 11, 'Marge brute d’un atelier', 'Calcule le produit d’activité, les charges et la marge brute.', 'marge-brute'],
  ['M02', 11, 'Comparer les ateliers', 'Compare les marges totales et les marges par unité.', 'ateliers-comparaison'],
  ['M03', 11, 'Coût et seuil de rentabilité', 'Calcule un coût unitaire et le seuil d’un modèle simple.', 'cout-seuil'],
  ['M04', 11, 'Produit d’activité et structure', 'Rapproche les ateliers et dresse les charges de structure.', 'charges-ateliers'],
  ['FIN01', 12, 'Fonds de roulement', 'Reclasse emplois et ressources en valeurs brutes.', 'fonds-roulement'],
  ['FIN02', 12, 'BFR et trésorerie nette', 'Distingue les cycles et retrouve la trésorerie par deux calculs.', 'tresorerie-nette'],
  ['FIN03', 13, 'Endettement et remboursement', 'Distingue les échéances et vérifie la portée des ratios.', 'endettement-remboursement'],
  ['FIN04', 13, 'Diagnostic financier approfondi', 'Documente les ratios, le régime fiscal et les données manquantes.', 'regime-fiscal-ba'],
  ['D01', 13, 'Comparaison et diagnostic', 'Chiffre une évolution et argumente une décision sous conditions.', 'diagnostic-gestion'],
].map(([id, chapter, title, description, lesson]) => ({ id, chapter, title, description, lesson: `uc4-${lesson}`, version: 3 })));

export const annualFamily = 'UC4B-ANNUEL';
export const annualVersion = 1;
export const currentAnnualVersion = 2;
export const currentAnnualFamily = 'UC4C-ANNUEL';
export const annualSteps = ['initial', 'opening', 'journal', 'ledger', 'inventory', 'adjustments', 'balance'];
export const synthesisSteps = ['income', 'closing-balance', 'indicators', 'diagnosis'];
export const stepIdsFor = annual => annual.version === currentAnnualVersion ? [...annualSteps, ...synthesisSteps] : annualSteps;
