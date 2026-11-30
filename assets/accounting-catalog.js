export const chapters = [
  'Les fondamentaux de la comptabilité',
  'L’inventaire et le bilan d’ouverture',
  'Les immobilisations et amortissements linéaires',
  'Initiation à la partie double',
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
].map(([id, chapter, title, description, lesson]) => ({ id, chapter, title, description, lesson }));
