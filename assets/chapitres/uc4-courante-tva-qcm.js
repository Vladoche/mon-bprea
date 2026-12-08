export const questions = [
  {
    "section": "uc4-achats-ventes",
    "q": "Une facture à terme porte sur une balance utilisée plusieurs années. Quel tiers utiliser dans le scénario pour le TTC ?",
    "options": [
      "404 fournisseur d’immobilisations.",
      "401 dans tous les achats.",
      "512 dès la facture."
    ],
    "answer": 0,
    "why": "L’actif durable relève du scénario d’immobilisation. La dette est en 404, tandis que 512 est mouvementé au paiement."
  },
  {
    "section": "uc4-achats-ventes",
    "q": "Quelle pièce prouve principalement que le mouvement bancaire a eu lieu ?",
    "options": [
      "Le devis accepté.",
      "Le relevé ou l’avis de règlement rapproché de la facture.",
      "Le bon de livraison à lui seul."
    ],
    "answer": 1,
    "why": "Les pièces de commande et de livraison retracent l’opération économique. Le justificatif bancaire établit le montant et la date du flux."
  },
  {
    "section": "uc4-tva",
    "q": "Une facture à taux unique de 20 % indique 432 € TTC. Combien représentent le HT et la TVA ?",
    "options": [
      "345,60 € et 86,40 €.",
      "432 € et 86,40 €.",
      "360 € et 72 €."
    ],
    "answer": 2,
    "why": "Divise 432 par 1,20 pour le HT. La TVA vaut 432 − 360 = 72 €. Retrancher 20 % du TTC appliquerait le taux à la mauvaise base."
  },
  {
    "section": "uc4-tva",
    "q": "Deux factures de 1 € HT au taux de 5,5 % sont arrondies au centime par pièce dans le modèle. Quel total de taxe rapporter ?",
    "options": [
      "0,12 €.",
      "0,11 €.",
      "0,055 €."
    ],
    "answer": 0,
    "why": "Chaque calcul brut produit 0,055 €, arrondi à 0,06 €. La somme des pièces est 0,12 €. Le calcul sur la base agrégée donne 0,11 € avant ce découpage."
  },
  {
    "section": "uc4-achats-ventes-credit",
    "q": "Une vente facturée et enregistrée à crédit est encaissée le mois suivant. Quel mouvement comptabilise le paiement ?",
    "options": [
      "Débit 411 et crédit 512.",
      "Débit 512 et crédit 411.",
      "Débit 512 et crédit 701."
    ],
    "answer": 1,
    "why": "Le mouvement augmente la banque et réduit le droit à encaisser. Le produit est déjà rattaché à la vente et ne se répète pas au virement."
  },
  {
    "section": "uc4-achats-ventes-credit",
    "q": "Un achat de 700 € HT à 20 % est facturé à terme avec déduction intégrale. Quel montant crédite le fournisseur ?",
    "options": [
      "700 €.",
      "140 €.",
      "840 €."
    ],
    "answer": 2,
    "why": "La taxe est 140 € sur la base HT. La dette correspond à la somme à payer TTC, soit 700 + 140. Les comptes d’achat et de déduction séparent le HT et la taxe."
  },
  {
    "section": "uc4-creances-dettes",
    "q": "Une facture fournisseur de 840 € TTC est payée à hauteur de 500 €. Quel reliquat suivre ?",
    "options": [
      "340 € au crédit du fournisseur.",
      "200 € au crédit du fournisseur.",
      "340 € au débit du fournisseur."
    ],
    "answer": 0,
    "why": "Le paiement réduit au débit une dette initiale créditeur de 840 €. La différence est 340 € encore à payer. Soustraire du HT mélangerait des bases."
  },
  {
    "section": "uc4-creances-dettes",
    "q": "Une ferme a 2 000 € de créances et 1 800 € de fournisseurs à régler demain. Quelle information guide le paiement ?",
    "options": [
      "La différence nette de 200 € démontre que le paiement est couvert.",
      "Les dates d’encaissement effectives et les disponibilités réellement mobilisables.",
      "Le montant total des ventes du mois en HT."
    ],
    "answer": 1,
    "why": "Les créances sont des droits. Leur conversion en banque peut intervenir après les paiements. La planification tient compte de la date de chaque flux."
  },
  {
    "section": "uc4-reglements-rapprochement",
    "q": "Un virement couvre plusieurs factures, dont une corrigée par un avoir. Comment le pointer ?",
    "options": [
      "L’imputer à la dernière facture pour la totalité.",
      "Affecter la différence au compte bancaire sans rechercher de pièce.",
      "Rapprocher le tiers, les références des factures et de l’avoir, puis vérifier les montants nets."
    ],
    "answer": 2,
    "why": "L’avoir corrige une facture précise et le règlement couvre un ensemble. La ventilation permet de retrouver le reliquat de chaque pièce."
  },
  {
    "section": "uc4-reglements-rapprochement",
    "q": "Un chèque figure au journal mais n’apparaît pas encore sur le relevé à la clôture. Quelle première action ?",
    "options": [
      "Le relever comme écart de rapprochement à expliquer à l’aide du justificatif et des dates.",
      "Effacer la ligne de journal pour obtenir le même solde.",
      "Repasser la dépense dans un autre mois sans vérifier."
    ],
    "answer": 0,
    "why": "Le décalage d’enregistrement bancaire peut expliquer l’écart. Le rapprochement documente sa provenance et confirme ensuite si une correction s’impose."
  },
  {
    "section": "uc4-collectee-deductible",
    "q": "Quel compte suit la taxe déductible sur une immobilisation dans le modèle ?",
    "options": [
      "44571.",
      "44562.",
      "44566 pour toutes les factures."
    ],
    "answer": 1,
    "why": "44562 suit la déduction d’immobilisation. 44566 suit les autres biens et services. 44571 reçoit la taxe collectée dans les cas de vente."
  },
  {
    "section": "uc4-collectee-deductible",
    "q": "La facture d’un achat comporte un taux et une taxe. Quel autre point doit être établi pour retenir une déduction réelle ?",
    "options": [
      "Le fournisseur figure dans le même journal que les ventes.",
      "Le coût est toujours supérieur à 100 €.",
      "L’usage et les conditions du droit, l’exigibilité et la pièce justificative."
    ],
    "answer": 2,
    "why": "Le montant facturé ne suffit pas à lui seul. Le module suppose le droit intégral dans ses exercices, et un dossier réel exige de vérifier les conditions."
  },
  {
    "section": "uc4-exigibilite-tva",
    "q": "Sur une vente de biens du scénario à la livraison, sans acompte, quel événement déclenche l’exigibilité ?",
    "options": [
      "La livraison dans les conditions du cas.",
      "Le paiement intégral, quel que soit le régime.",
      "La commande du client."
    ],
    "answer": 0,
    "why": "Le cas applique le régime général des livraisons dans ses hypothèses. Le règlement à terme suit un autre calendrier. Un régime particulier ou un acompte peut changer l’analyse."
  },
  {
    "section": "uc4-exigibilite-tva",
    "q": "Un service ordinaire relève du cas à l’encaissement, sans option. Quel document aide à dater la taxe exigible ?",
    "options": [
      "Le devis uniquement.",
      "Le règlement et sa date, rapprochés de la prestation et de la facture.",
      "La date de comptage des stocks."
    ],
    "answer": 1,
    "why": "Le cadre du cas rattache l’exigibilité aux sommes encaissées. La réalisation et la facture documentent l’opération, et le versement détermine ici la période."
  },
  {
    "section": "uc4-exigibilite-tva",
    "q": "Une vente agricole de 2026 relève de la règle du RSA à l’encaissement. Peut-on appliquer l’hypothèse de livraison du générateur ?",
    "options": [
      "Oui, car toutes les opérations concernent des biens.",
      "Oui, si le client est en retard.",
      "Il faut suivre la règle du régime et du dossier. Les conditions du générateur sont distinctes."
    ],
    "answer": 2,
    "why": "Le générateur retient l’exigibilité à la livraison dans son scénario. Les ventes agricoles concernées suivent la règle à l’encaissement citée pour 2026."
  },
  {
    "section": "uc4-dette-credit-tva",
    "q": "Collectée 132 €, déductible exploitation 140 €, déductible immobilisations 240 €. Quel solde courant ?",
    "options": [
      "Crédit de 248 €.",
      "Dette de 248 €.",
      "Crédit de 8 €."
    ],
    "answer": 0,
    "why": "Le calcul est 132 − 140 − 240 = −248 €. Oublier la déduction d’immobilisations laisse −8 €, qui ne couvre pas les pièces du cas."
  },
  {
    "section": "uc4-dette-credit-tva",
    "q": "Un crédit est inscrit au compte 44567. Quel effet direct sur le solde de banque dans l’écriture de liquidation ?",
    "options": [
      "Il l’augmente du montant du crédit.",
      "Il ne le modifie pas.",
      "Il le réduit de la TVA déductible."
    ],
    "answer": 1,
    "why": "La liquidation règle la présentation des comptes de taxe et constitue le crédit. Un paiement bancaire demande un autre justificatif et une date distincte."
  },
  {
    "section": "uc4-ecriture-liquidation",
    "q": "Dans le cas d’une dette, quelle ligne constate l’écart à la liquidation ?",
    "options": [
      "Débit 44567 comme crédit à reporter.",
      "Crédit 512 dès la déclaration.",
      "Crédit 44551 pour la TVA à décaisser."
    ],
    "answer": 2,
    "why": "Le compte 44551 reçoit la dette de taxe. La banque sera créditée au paiement. 44567 correspond au crédit reporté dans les cas du module."
  },
  {
    "section": "uc4-ecriture-liquidation",
    "q": "Quel compte correspond au crédit à reporter dans les générateurs ?",
    "options": [
      "44567.",
      "44583 dans tous les cas de crédit.",
      "44551 au débit par convention unique."
    ],
    "answer": 0,
    "why": "Le crédit à reporter suit 44567 dans le plan utilisé. 44583 identifie la demande de remboursement lorsque son traitement correspond au dossier."
  },
  {
    "section": "cas-credit-report",
    "q": "Facture V10 de 2 532 € TTC, paiement de 1 200 €. Quel reste à encaisser ?",
    "options": [
      "1 200 €.",
      "1 332 €.",
      "2 532 € jusqu’au paiement intégral."
    ],
    "answer": 1,
    "why": "La créance est réduite de chaque règlement. Son reliquat est 2 532 − 1 200 = 1 332 €. Le chiffre facturé conserve son historique dans les pièces."
  },
  {
    "section": "cas-regroupement-taux",
    "q": "1 243 € collectés, 399,50 € et 500 € déductibles, 120 € reportés et 180 € déjà versés. Quel solde du tableau ?",
    "options": [
      "343,50 € à payer.",
      "163,50 € à payer.",
      "43,50 € à payer."
    ],
    "answer": 2,
    "why": "La position courante est 343,50 €. Retirer le report et les acomptes donne 343,50 − 120 − 180 = 43,50 €. Les rubriques suivent des pièces distinctes."
  },
  {
    "section": "cas-periodes-exigibilite",
    "q": "Une vente à 5,5 % soumise à l’encaissement reçoit 422 € TTC. Quelle taxe attribuer à ce paiement dans le cas ?",
    "options": [
      "22 €.",
      "23,21 €.",
      "55 €."
    ],
    "answer": 0,
    "why": "La base de la fraction payée vaut 422 ÷ 1,055 = 400 €. La taxe est 422 − 400 = 22 €. Appliquer 5,5 % au TTC surestime la fraction."
  },
  {
    "section": "cas-avoir",
    "q": "Deux factures créent 480 € de dette et un avoir de 60 € est établi. Quel paiement solde le fournisseur ?",
    "options": [
      "480 €.",
      "420 €.",
      "430 €."
    ],
    "answer": 1,
    "why": "L’avoir réduit la dette de son TTC de 60 €. Le montant net est 420 €. Oublier la taxe de l’avoir donnerait une somme de règlement incorrecte."
  },
  {
    "section": "cas-dette-tva",
    "q": "Les taxes courantes donnent 260 € à payer. Quelle écriture enregistre le virement ultérieur à l’administration ?",
    "options": [
      "Débit 44571, crédit 44566.",
      "Débit d’une charge de 260 €, crédit banque.",
      "Débit 44551 de 260 €, crédit 512 de 260 €."
    ],
    "answer": 2,
    "why": "La liquidation a constaté la dette. Le virement réduit 44551 et la banque. Il ne crée ni une nouvelle charge ni une nouvelle liquidation."
  },
  {
    "section": "controle-par-taux",
    "q": "Une taxe de 500 € sur équipement a été inscrite en 44566. Le solde final de TVA est inchangé. Quel contrôle révèle l’anomalie ?",
    "options": [
      "Rapprocher les rubriques d’exploitation et d’investissement avec la facture et le registre du matériel.",
      "Vérifier uniquement le montant net à payer.",
      "Vérifier uniquement le taux moyen des ventes."
    ],
    "answer": 0,
    "why": "La somme des déductions peut rester correcte et leur classement erroné. Le contrôle par nature identifie la taxe à imputer en 44562 dans le scénario."
  }
];
