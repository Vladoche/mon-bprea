export const essentials = [
  'Débit et crédit désignent les colonnes du compte. Identifie sa nature et le sens du mouvement.',
  'La somme des débits égale celle des crédits pour chaque écriture. Rapproche aussi les références et les tiers.',
  'Le journal classe par date, le grand livre par compte. Le solde retranche le plus faible des deux cumuls du plus élevé.',
  'Une facture à crédit et son règlement affectent le tiers à deux dates. Le règlement ne crée pas une deuxième charge ou vente.',
];

export const body = `
<p>Une maraîchère reçoit une facture d’emballages, en règle une partie et encaisse la vente d’un lot de tomates. En suivant le seul relevé bancaire, elle voit deux règlements. Pour connaître ce qu’elle doit encore, expliquer sa marge et réparer une erreur de saisie, elle doit reconstituer trois opérations. Ce cours suppose que tu connais le rôle du bilan, du compte de résultat et des pièces. Tu vas déterminer les comptes touchés, établir des écritures équilibrées, puis vérifier les mouvements dans le grand livre et la balance.</p>
<p>Les numéros de comptes et les pièces reprennent les conventions des exercices du CFPPA. Les situations sont fictives. Les exercices annoncent le taux de TVA et l’hypothèse de déduction lorsqu’ils font intervenir une taxe. Le cours de comptabilité courante revient sur l’exigibilité et la liquidation.</p>

<h2 id="uc4-debit-credit">Lire un mouvement au débit ou au crédit</h2>
<p>Un compte comporte deux colonnes. Choisir le débit ou le crédit demande de répondre à deux questions. Quelle est la nature du compte ? Le poste augmente-t-il ou diminue-t-il dans l’opération observée ? Dans les cas usuels, un actif augmente au débit, tandis qu’une dette augmente au crédit. Dans les comptes de gestion, une charge s’enregistre généralement au débit, un produit au crédit. Une diminution ou une correction utilise le côté opposé. Une même expression comme « entrée d’argent » peut ainsi décrire un débit de banque accompagné tantôt d’un crédit de créance, tantôt d’un crédit de dette ou d’un crédit de vente.</p>
<table>
  <caption>Choisir la colonne en partant du poste affecté</caption>
  <thead><tr><th scope="col">Poste</th><th scope="col">Mouvement au débit</th><th scope="col">Mouvement au crédit</th></tr></thead>
  <tbody>
    <tr><th scope="row">Créance client 411</th><td>Une facture de vente augmente ce que le client doit à la ferme.</td><td>Le client règle tout ou partie de ce montant.</td></tr>
    <tr><th scope="row">Dette fournisseur 401</th><td>La ferme paie et réduit ce qu’elle doit.</td><td>Une facture à terme augmente le montant qu’elle doit.</td></tr>
    <tr><th scope="row">Banque 512</th><td>Le compte de l’exploitation reçoit un virement.</td><td>Le compte de l’exploitation émet un virement.</td></tr>
    <tr><th scope="row">Charge d’achat 606 dans le cas</th><td>La ferme enregistre un achat de petit matériel imputé en charge.</td><td>Une correction peut réduire tout ou partie du montant initial.</td></tr>
    <tr><th scope="row">Vente 701 dans le cas</th><td>Une diminution du produit corrige une vente selon sa nature.</td><td>La production vendue est enregistrée lors de la vente.</td></tr>
  </tbody>
</table>
<p>Le relevé montre les opérations du point de vue de la banque. Un montant reçu peut y figurer comme un crédit, alors qu’il augmente le compte 512 au débit dans les livres de l’exploitation. Vérifie le sens du flux du point de vue de l’entité que tu tiens. Ce changement de perspective évite de déduire le signe d’une écriture en recopiant le mot figurant sur un justificatif.</p>
<h3 id="equilibre">Égalité des montants et contrepartie</h3>
<p>Chaque écriture décrit plusieurs conséquences du même événement. Quand la ferme effectue une vente à crédit, le montant de la vente et la créance sont liés. Le raisonnement change si de la TVA figure dans la facture. Dans un cas simple, la vente hors taxe est un produit, la TVA collectée est portée au compte prévu pour la taxe, et le total TTC est la somme à encaisser auprès du client. L’équilibre s’obtient en vérifiant le total cumulé des lignes, quel que soit leur nombre.</p>
<p>Une méthode de préparation consiste à relever la date et la référence, à nommer qui achète ou vend, à identifier une charge, un produit, une immobilisation ou un règlement puis à rechercher la contrepartie. Inscris d’abord les montants préparés avec leurs unités. Contrôle le montant TTC si la pièce comporte une taxe. Indique ensuite quels comptes augmentent ou diminuent. Reporte les lignes et compare le total des deux colonnes pour la seule écriture. Si les totaux diffèrent, reviens à la pièce ou à la contrepartie. Une ligne ajoutée pour faire apparaître l’équilibre ne justifie aucun mouvement.</p>

<h2 id="uc4-grand-livre">Du journal au grand livre et à la balance</h2>
<p>Le journal ordonne les écritures par date. Le grand livre prend ces mêmes lignes et les organise par compte sans en changer le montant, la colonne, la date ou la référence. Une écriture comprenant trois lignes se retrouve donc répartie entre trois comptes. En consultant la fiche 411, on voit le montant facturé et le règlement sur deux lignes différentes. En revenant à la référence du règlement dans le journal, on retrouve la seconde ligne dans la banque. Le chemin entre les vues reste traçable.</p>
<p>Pour préparer une balance, on additionne le débit et le crédit de chaque compte. Si le débit cumulé est supérieur au crédit cumulé, la différence est un solde débiteur. Si le crédit cumulé est supérieur, la différence est un solde créditeur. Les deux cumuls peuvent être non nuls pour un compte soldé. Un fournisseur entièrement réglé a encore un historique de facture et de paiement. La balance des cumuls doit rester équilibrée globalement. Dans une balance complète après définition des soldes, la somme des soldes débiteurs égale celle des soldes créditeurs.</p>
<p>Vérifie la période avant d’interpréter un mouvement ou un solde. Un grand livre qui couvre mars seulement peut commencer avec un solde reporté de février. La somme des lignes de mars explique la variation du compte durant ce mois. Le solde au 31 mars combine le report et cette variation. Dans un extrait incomplet, annoncer que le fournisseur est soldé à partir du paiement seul revient à supposer une dette d’ouverture qui n’est pas donnée.</p>
<p>Les aides de rapprochement servent à associer la facture et le règlement. Deux règlements peuvent solder une facture et un seul virement peut couvrir plusieurs factures. Le lettrage consiste à relier les mouvements qui se compensent sur le compte de tiers. Les échéances ou reliquats qui restent non rapprochés servent à la relance ou au suivi des paiements. Pour distinguer deux tiers dont les factures se ressemblent, vérifie le fournisseur ou le client, le numéro de pièce, la date et les montants soldés.</p>

<h2 id="uc4-ecritures-successives">Écritures successives et contrôles</h2>
<p>Dans le journal, on inscrit une livraison et son paiement ultérieur à leurs dates respectives dans les cas de crédit. Un virement intervenant un mois plus tard porte sur la banque et le compte de tiers. Le montant hors taxe déjà comptabilisé en charge ou en produit n’est pas enregistré à nouveau. Pour une facture au comptant, les générateurs proposent dans certains cas une écriture directe avec 512 en contrepartie. Cette convention donne le même montant final en banque qu’une facture immédiatement suivie de son règlement correctement apparié. Les deux journaux décrivent différemment le passage par le tiers.</p>

<div class="course-example">
  <h3 id="achat-comptant">Situation simple — achat réglé le jour même</h3>
  <p>Les Serres de Clairière achètent 84 € HT de petit matériel le 4 avril. Le taux fourni est 20 %, intégralement déductible. Le virement de 100,80 € a lieu le même jour. Le dossier autorise la saisie directe au comptant. Montant de TVA, 84 × 0,20 = 16,80 €. Montant TTC, 84 + 16,80 = 100,80 €. On débite le compte 606 de 84 € et 44566 de 16,80 €. On crédite 512 de 100,80 €. Le débit cumulé vaut le crédit. La charge est de 84 € et la banque diminue de 100,80 €. Pour contrôler la différence de 16,80 €, retrouve la ligne de TVA déductible.</p>
</div>

<div class="course-example">
  <h3 id="achat-a-credit">Situation intermédiaire — achat à crédit et règlement partiel</h3>
  <p>Le Jardin de l’Orme reçoit 250 € HT de petit matériel à 20 % de TVA intégralement déductible le 6 mai, puis vire 180 € au fournisseur le 20 mai. TVA, 250 × 0,20 = 50 €. TTC, 250 + 50 = 300 €. Le 6 mai, débit de 606 pour 250 € et de 44566 pour 50 €, crédit de 401 pour 300 €. Le 20 mai, débit de 401 pour 180 € et crédit de 512 pour 180 €. Le compte fournisseur a 180 € au débit et 300 € au crédit. Il reste créditeur de 120 €. Le compte de charge n’a qu’une seule ligne de 250 €.</p>
  <p>Au contrôle, le total des factures rapprochées doit expliquer le solde de 120 € à payer. Si le brouillon indique 300 € à payer et 430 € de charges, recherche si le virement a été saisi comme un nouvel achat. La banque affiche pourtant le bon décaissement. Corriger la contrepartie du virement rétablit le solde fournisseur et la charge.</p>
</div>

<div class="course-example">
  <h3 id="serie-mixte">Situation complexe — deux tiers et deux règlements</h3>
  <p>La ferme des Prés ouvre le mois avec 1 000 € en banque, sans créance ni dette de tiers. Elle facture 500 € HT de ventes à un client le 2 juin, au taux de 5,5 % donné. Elle reçoit le 4 juin une facture de petit matériel de 200 € HT, au taux de 20 % intégralement déductible. Le client vire 400 € le 12 juin. La ferme règle toute la dette fournisseur le 17 juin. Reconstitue les écritures du mois avec le solde reporté de 1 000 € au débit de la banque. Les taxes sont étudiées séparément dans le cours suivant.</p>
  <table>
    <caption>Journal des opérations du mois, montants en euros</caption>
    <thead><tr><th scope="col">Date et pièce</th><th scope="col">Débit</th><th scope="col">Crédit</th></tr></thead>
    <tbody>
      <tr><th scope="row">2 juin, facture de vente V23</th><td>411 · 527,50</td><td>701 · 500 et 44571 · 27,50</td></tr>
      <tr><th scope="row">4 juin, facture d’achat A14</th><td>606 · 200 et 44566 · 40</td><td>401 · 240</td></tr>
      <tr><th scope="row">12 juin, virement sur V23</th><td>512 · 400</td><td>411 · 400</td></tr>
      <tr><th scope="row">17 juin, règlement A14</th><td>401 · 240</td><td>512 · 240</td></tr>
    </tbody>
  </table>
  <p>Le TTC de V23 vaut 500 + 500 × 0,055 = 527,50 €. Le TTC de A14 vaut 200 + 200 × 0,20 = 240 €. À la fin du mois, 411 cumule 527,50 € au débit et 400 € au crédit. Le reliquat à encaisser vaut 127,50 € et son solde est débiteur. Les deux colonnes de 401 valent 240 € et le fournisseur est soldé. L’activité apporte 500 − 200 = 300 € au résultat dans ce périmètre. La banque évolue de 400 − 240 = 160 €, pour un solde final de 1 160 €.</p>
  <p>Contrôle indépendant. Additionne les montants des quatre pièces inscrits au journal, 527,50 + 240 + 400 + 240 = 1 407,50 €, et retrouve ce cumul dans chaque colonne des mouvements de la balance. Les soldes de mouvement débiteurs sont 127,50 € au compte client, 160 € en banque, 200 € de charge et 40 € de TVA déductible, soit 527,50 €. Les soldes créditeurs de mouvement sont 500 € de vente et 27,50 € de TVA collectée, soit également 527,50 €. Le report d’ouverture est une autre écriture équilibrée. Dans la vue qui l’inclut, le compte 512 affiche 1 160 € débiteurs avec sa contrepartie d’ouverture.</p>
</div>

<h3 id="corrections">Corriger une imputation et expliquer la preuve</h3>
<p>Imagine que, le 12 juin, les 400 € aient été crédités au compte 401 du fournisseur au lieu du compte 411 du client. L’écriture erronée comporte encore un débit de banque de 400 €. Le grand livre de banque et les totaux de mouvements sont inchangés. Cependant, le fournisseur doit sembler créditeur de 400 € à l’issue du mois alors que A14 a été entièrement réglée. Le client semble devoir 527,50 €, puisque la réception du virement ne figure pas sur sa fiche. Avant toute correction, liste les écarts séparément et rapproche le libellé et la référence du virement de V23.</p>
<p>Dans le journal de correction du cas, on débite 401 de 400 € pour annuler le crédit imputé par erreur et on crédite 411 de 400 € pour réduire la créance. L’écriture de correction est équilibrée et ne comporte aucune nouvelle ligne bancaire. Le fournisseur revient à un solde nul et le client à 127,50 € débiteurs. Le total des mouvements de la balance complète augmente de 400 € par colonne par rapport au journal mal imputé. Les soldes retrouvent la situation attendue. Consigne la référence de l’écriture de départ pour comprendre cette différence entre cumuls et soldes au contrôle.</p>
<p>Une autre procédure consiste à extourner l’écriture erronée en inversant ses lignes puis à saisir de nouveau l’écriture avec la bonne contrepartie. Une extourne complète du virement comporte un crédit de 512 et un débit de 401. La ressaisie comporte le débit de 512 et le crédit de 411. Les deux écritures supplémentaires se compensent sur 512, avec le même solde final que la correction directe. La procédure appropriée dépend de la validation des écritures et du cadre du dossier. Conserve une piste qui permet de retrouver la saisie erronée, son annulation ou sa correction, et le justificatif retenu.</p>
<p>Pour mettre en place ce contrôle à la ferme, une personne prépare les écritures à partir des pièces et une autre revoit un échantillon de règlements avec les fiches de tiers. Si l’exploitation sépare journaux des ventes, achats, banque et opérations diverses, conserve un repère de journal en plus du numéro d’écriture. Cela permet de partir d’une ligne de grand livre et de retrouver l’écriture entière même quand les références se répètent. Lorsqu’une facture reste ouverte après paiement, cherche d’abord la référence et la période dans les journaux concernés. Puis vérifie le reliquat des paiements partiels ou groupés. Le contrôle répond à un objectif concret, éviter une relance injustifiée ou un double paiement et justifier le solde de la clôture.</p>

<h3 id="application">Repérer les erreurs et s’entraîner</h3>
<p>Avant de clôturer une journée de marché, compare les encaissements rapprochés aux justificatifs de caisse et de carte. Un versement de caisse sur le compte bancaire déplace une disponibilité entre deux comptes financiers. Il n’augmente pas la vente du jour si celle-ci est déjà comptabilisée. Note l’origine de ces transferts pour expliquer un montant important au crédit du relevé bancaire sans chercher une facture client correspondante.</p>
<p>Dans la situation des Prés, un virement effectivement rapproché de V23 laisse 127,50 € à relancer. Si un brouillon le rattache à un autre client, la balance générale peut rester identique tandis que les deux fiches clients deviennent incorrectes. Si le règlement A14 est comptabilisé une deuxième fois comme charge, le fournisseur reste crédité et le résultat diminue. Reviens à la référence, puis compare les lignes du journal et du grand livre. Prépare une trace de la correction avec sa pièce et son motif.</p>
<p>Construis d’abord une facture et contrôle les lignes dans l’<a href="comptabilite.html?famille=J01&amp;cours=uc4-debit-credit">exercice d’achat</a>. Passe ensuite à la <a href="comptabilite.html?famille=J08&amp;cours=uc4-ecritures-successives">série de factures et règlements</a>. Dresse à la main la fiche d’un tiers, indique ce qui reste à payer ou à encaisser, et compare ton résultat avec le générateur. Le QCM évalue la lecture et les choix. Le journal complet permet de s’exercer à produire des écritures contrôlables.</p>
<nav aria-label="Sources du cours">
  <p>CFPPA, U4-01 § 1.2 et 1.7, U4-02, U4-10, U4-24 à U4-27. Comptes du cas selon les conventions documentées du module.</p>
</nav>
`;
