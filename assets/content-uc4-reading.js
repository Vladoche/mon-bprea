const table = (caption, headers, rows) => `<table><caption>${caption}</caption><thead><tr>${headers.map(title => `<th scope="col">${title}</th>`).join('')}</tr></thead>
  <tbody>${rows.map(([row, ...values]) => `<tr><th scope="row">${row}</th>${values.map(value => `<td>${value}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const steps = (...items) => `<ol>${items.map(item => `<li>${item}</li>`).join('')}</ol>`;
const body = (objective, notions, method, example, errors) => `<p><strong>Objectif.</strong> ${objective}</p>
  <h2>Comprendre la notion</h2>${notions}
  <h2>Appliquer la méthode</h2>${method}
  <h2>Exemple agricole résolu</h2>${example}
  <h2>Erreurs fréquentes</h2><p>${errors}</p>`;

export const accountingReadings = {
  'uc4-pourquoi-comptabilite': body(
    'Choisir le type d’information comptable qui répond à une question sur ton exploitation.',
    `<p>La comptabilité transforme des pièces dispersées en informations vérifiables. En rattachant les opérations à une période, elle permet de comparer deux campagnes et d’expliquer d’où viennent les différences. La même facture peut servir à établir les comptes de la ferme, à analyser un atelier et à construire un budget pour la saison suivante.</p>${table('Trois usages', ['Approche', 'Question', 'Information utilisée'], [
      ['Générale', 'Quel résultat pour la ferme ?', 'Charges et produits de l’exercice'],
      ['Analytique', 'Combien coûte l’atelier fruits ?', 'Charges directes et part justifiée des charges communes'],
      ['Prévisionnelle', 'Pourra-t-on financer un nouvel outil ?', 'Recettes, dépenses et délais prévus'],
    ])}`,
    steps('Formule une question et indique la période concernée.', 'Choisis le périmètre, exploitation entière ou atelier.', 'Identifie les opérations réalisées ou les hypothèses futures, puis relève les pièces utiles.'),
    '<p>Un atelier de petits fruits vend pour 9 600 €. Il supporte 2 700 € de charges directes et utilise un tiers d’une dépense commune de froid de 1 500 €, répartie selon le temps d’utilisation. Pour cette analyse partielle, le coût retenu est de 2 700 + 500 = 3 200 €. L’écart entre les ventes et ces coûts est de 6 400 €. La ferme doit encore tenir compte des autres coûts pour apprécier la rentabilité totale.</p><p>Si une autre chambre froide est envisagée, le prévisionnel pose une nouvelle question. Les ventes prévues arriveront-elles assez tôt pour régler les échéances ?</p>',
    'Le solde de banque et le résultat mesurent deux choses différentes. Un client peut devoir de l’argent à la ferme alors que la vente contribue déjà au résultat.'),
  'uc4-chaine-comptable': body(
    'Retrouver la pièce qui justifie une écriture et situer chaque document dans le circuit comptable.',
    `<p>Une <strong>pièce justificative</strong> établit un fait. Une facture renseigne la transaction et ses montants. Un relevé bancaire renseigne le règlement. Un document de caisse suit les espèces. Le <strong>journal</strong> ordonne les écritures par date. Le <strong>grand livre</strong> réunit les mouvements d’un même compte. La <strong>balance</strong> récapitule les mouvements et les soldes des comptes.</p>
    <ol class="feature-grid" aria-label="Circuit comptable simplifié"><li class="feature">Pièces justificatives</li><li class="feature">Journal</li><li class="feature">Grand livre</li><li class="feature">Balance</li><li class="feature">Documents de synthèse</li></ol>
    <p>À la clôture, le travail d’inventaire conduit à des ajustements avant la synthèse. Le bilan présente le patrimoine à cette date. Le compte de résultat présente les charges et produits de la période.</p>`,
    steps('Relève le numéro, la date et l’objet du justificatif.', 'Retrouve l’écriture au journal puis le compte concerné au grand livre.', 'Contrôle ses totaux dans la balance et repère le poste correspondant dans la synthèse.'),
    '<p>La Ferme des Roches reçoit une facture de réparation de 184 € le 8 avril. Elle la paie le 22. La facture justifie la charge et la dette du 8 avril. Le relevé bancaire justifie le mouvement du 22. Le grand livre du fournisseur réunit les deux écritures. Une fois la facture intégralement réglée, elle ne contribue plus au solde dû à ce fournisseur.</p>',
    'Une balance renseigne les soldes par compte. Le bilan effectue un regroupement différent. Le relevé bancaire ne porte généralement pas le détail du montant HT et de la TVA.'),
  'uc4-classes-comptes': body(
    'Associer chaque opération ou solde à une classe et expliquer à quoi sert ce classement.',
    `<p>Le plan de comptes fournit un langage commun. Le premier chiffre indique la classe. Plus le numéro est détaillé, plus il précise la nature du poste. Pour les opérations étudiées ici, les classes 1 à 5 alimentent principalement le bilan, les classes 6 et 7 le compte de résultat.</p>
    ${table('Classes utilisées dans les exercices', ['Classe', 'Famille', 'Exemple'], [
      ['1', 'Capitaux', '164 · Emprunt'], ['2', 'Immobilisations', '211 · Terrain'], ['3', 'Stocks et en-cours', 'Stocks de fournitures'],
      ['4', 'Tiers', '401 · Fournisseurs'], ['5', 'Financiers', '512 · Banque'], ['6', 'Charges', '606 · Fournitures non stockées'], ['7', 'Produits', '701 · Ventes de produits finis'],
    ])}`,
    steps('Décris le poste en quelques mots simples avant de chercher un numéro.', 'Choisis la famille qui correspond à sa nature.', 'Vérifie le numéro et le libellé précis dans le plan applicable au cas.'),
    '<p>Un verger vend pour 270 € de jus produit à la ferme. Le produit de la vente relève du compte 701, classe 7. Si le règlement est différé, la somme à recevoir relève de 411, classe 4. Après encaissement, le compte Banque 512, classe 5, intervient dans une écriture distincte.</p>',
    'La classe 4 contient des créances et des dettes. Le libellé du compte permet de distinguer leur rôle. La classe 1 comprend aussi des dettes financières, dont les emprunts.'),
  'uc4-exercice-patrimoine': body(
    'Dire si une information décrit le patrimoine à une date ou l’activité d’une période.',
    '<p>Un <strong>exercice comptable</strong> est la période couverte par les comptes. Dans les exemples qui suivent, il commence le 1er janvier et se clôt le 31 décembre. Le bilan photographie les biens et droits de l’exploitation et les moyens qui les financent à une date donnée. Le compte de résultat rapproche charges et produits sur toute la période.</p><p>Le résultat renseigne l’activité. La trésorerie renseigne les sommes disponibles. L’écart vient notamment des délais de règlement et des charges calculées.</p>',
    steps('Place les dates de livraison, de facturation et de paiement sur une ligne du temps.', 'Vérifie à quelle période se rattache l’opération.', 'Relève ce qui est encore dû à la clôture pour le bilan.'),
    '<p>Le 18 décembre, une exploitation livre et facture 840 € de chicorées dans un cas sans TVA. Le client paie le 10 janvier. Le résultat de l’exercice clos en décembre comprend le produit de 840 €. Au 31 décembre, le bilan comprend une créance de 840 €. L’encaissement a lieu en janvier et éteint cette créance.</p>',
    'Le produit réalisé et le paiement peuvent relever de deux périodes. Le solde de banque du 31 décembre ne mesure pas à lui seul la performance de la campagne.'),
  'uc4-inventaire': body(
    'Préparer un inventaire d’ouverture avec une valeur justifiée pour chaque poste.',
    '<p>L’<strong>inventaire</strong> décrit à une date les biens maîtrisés, les créances et les dettes de l’exploitation. Le recensement est physique pour le matériel et les stocks, documentaire pour les dettes, la banque et les factures à recevoir ou à payer. L’évaluation dépend de la nature de chaque poste. Dans les exercices d’ouverture, les valeurs à reprendre sont fournies.</p><p>Pour retrouver un écart, conserve l’unité, la quantité, la source et la date. Repère aussi les biens loués et les éléments personnels qui ne font pas partie du cas à inventorier.</p>',
    steps('Fais le tour des lieux et relève chaque élément détenu à la date retenue.', 'Vérifie les soldes de tiers et de banque sur les pièces. Pour un emprunt, isole le capital restant dû.', 'Valorise selon les hypothèses du cas et classe dans les postes du bilan.'),
    `<p>La Ferme des Airelles ouvre ses comptes. Son inventaire est établi avec les valeurs ci-dessous.</p>${table('Extrait de l’inventaire au 1er janvier', ['Élément', 'Évaluation', 'Poste'], [
      ['Balance de conditionnement', 'Valeur reprise de 780 €', 'Actif immobilisé'],
      ['Cartons', '120 × 0,45 € = 54 €', 'Actif circulant'],
      ['Facture client impayée', '420 € à recevoir', 'Actif circulant'],
      ['Facture d’électricité', '190 € à payer', 'Dettes'],
    ])}`,
    'Un remboursement d’emprunt peut inclure des intérêts. La valeur à reprendre comme dette financière dans ces cas est le capital restant dû à la date du bilan.'),
  'uc4-actif-passif': body(
    'Classer un inventaire dans les quatre grands postes et distinguer liquidité et exigibilité.',
    `<p>L’<strong>actif</strong> présente les emplois. Le <strong>passif</strong> présente les ressources qui les financent. L’actif immobilisé contient les biens destinés à servir durablement, comme les serres détenues. L’actif circulant comprend notamment stocks, créances et disponibilités. Au passif figurent les capitaux propres et les dettes.</p>
    ${table('Lecture du bilan', ['Actif · emplois', 'Passif · ressources'], [
      ['Immobilisé · terres, matériels', 'Capitaux propres · capital dans les cas simples'],
      ['Circulant · stocks, clients, banque positive', 'Dettes · emprunts et fournisseurs à payer'],
    ])}<p>La <strong>liquidité</strong> décrit la facilité et le délai pour disposer d’argent à partir d’un actif. L’<strong>exigibilité</strong> indique quand la dette doit être payée.</p>`,
    steps('Demande-toi si le poste est un bien ou un droit détenu, ou une source de financement.', 'Distingue le durable du circulant à l’actif, puis les dettes des capitaux propres au passif.', 'Pour une entreprise individuelle sans autre composante des capitaux propres, déduis les dettes de l’actif.'),
    '<p>Un petit élevage possède un bâtiment de 32 000 €, 2 000 € de créances et 3 000 € en banque. L’actif total est de 37 000 €. Un emprunt de 16 000 € et une dette de 2 000 € portent les dettes à 18 000 €. Le capital individuel du cas est donc de 19 000 €. La créance peut être liquide à court terme, selon son échéance et les possibilités de recouvrement.</p>',
    'Un emprunt reçu augmente les sommes disponibles et crée une dette. Le passif enregistre le financement, tandis que l’actif enregistre l’emploi des fonds.'),
  'uc4-construire-bilan': body(
    'Dresser un bilan d’ouverture et mener deux contrôles indépendants, le classement et l’équilibre.',
    '<p>Le bilan reprend, à la même date, les emplois à gauche et les ressources à droite. Chaque montant doit être relié à l’inventaire. Avant de lire le niveau des dettes ou la part du matériel dans l’actif, vérifie le classement, les additions et l’égalité finale.</p>',
    steps('Place chaque poste de l’inventaire une fois dans le bilan.', 'Calcule les deux sous-totaux de l’actif, puis le total des dettes.', 'Calcule le capital d’équilibrage si le cas le permet, puis additionne le passif.', 'Compare les totaux et recoupe chaque poste avec la pièce ou l’inventaire.'),
    `<p>Au démarrage d’une ferme florale, une parcelle vaut 21 000 €, une serre 9 000 €, les stocks 1 400 € et la banque 2 100 €. Il reste 14 000 € d’emprunt et 1 100 € à régler aux fournisseurs. Voici le bilan ouvert, avec le capital comme seul poste de capitaux propres.</p>
    ${table('Bilan d’ouverture simplifié', ['Poste', 'Actif', 'Passif'], [
      ['Immobilisé', '21 000 + 9 000 = 30 000 €', '—'], ['Circulant', '1 400 + 2 100 = 3 500 €', '—'],
      ['Capitaux propres', '—', '33 500 − 15 100 = 18 400 €'], ['Dettes', '—', '14 000 + 1 100 = 15 100 €'],
      ['Totaux', '33 500 €', '33 500 €'],
    ])}<p>Près de neuf dixièmes de l’actif sont immobilisés. La ferme doit examiner à part ses disponibilités et échéances pour évaluer ses moyens de paiement.</p>`,
    'Une serre saisie en circulant peut laisser le bilan équilibré. Une dette oubliée, compensée par un capital trop élevé, peut aussi se cacher derrière des totaux identiques.'),
  'uc4-immobilisations': body(
    'Identifier les immobilisations amortissables et décrire l’effet de leur amortissement.',
    '<p>Une <strong>immobilisation</strong> est un actif destiné à être utilisé durablement. Pour les cas de ce cours, son coût est identifiable et l’exploitation en tire des avantages futurs. Une dépense d’entretien courant permet de garder le bien en état et constitue une charge de la période. Un bien durable peut avoir une utilisation non limitée, comme un terrain nu dans le cas simple.</p><p>L’<strong>amortissement</strong> répartit la base d’un bien dont l’utilisation est limitée. La dotation constitue une charge de l’exercice. Le cumul réduit la valeur nette comptable au bilan.</p>',
    steps('Identifie le bien et ce que la dépense procure à l’exploitation.', 'Distingue l’entretien courant de l’acquisition d’un actif durable.', 'Pour un bien amortissable, fixe une durée cohérente avec l’usage du cas et repère le début d’utilisation.'),
    `<p>Une pépinière achète une table de rempotage mécanique de 4 200 €, utilisée sur six exercices, sans valeur résiduelle retenue. Elle paie aussi 120 € pour le nettoyage de son ancien équipement et achète un terrain nu de 15 000 €.</p>
    ${table('Affectation des dépenses', ['Dépense', 'Traitement dans le cas'], [
      ['Table mécanique', 'Immobilisation amortissable · 4 200 ÷ 6 = 700 € sur une année pleine'],
      ['Nettoyage courant', 'Charge de 120 € sur la période'], ['Terrain nu', 'Immobilisation à usage non limité, sans dotation'],
    ])}<p>À la première clôture pleine, 700 € réduisent le résultat. La table figure pour une valeur nette de 3 500 € dans cet exemple sans dépréciation.</p>`,
    'La durée d’amortissement dépend du bien et de son usage. Le fait de payer en plusieurs fois ou de financer par emprunt ne modifie pas la nature de la dépense.'),
  'uc4-lineaire-vnc': body(
    'Calculer une annuité linéaire et retrouver la VNC après plusieurs clôtures.',
    '<p>Le mode <strong>linéaire</strong> répartit la consommation au même rythme sur les périodes pleines. La base est la valeur brute diminuée de la valeur résiduelle retenue. Celle-ci représente le montant estimé récupérable à la fin de l’utilisation, net des coûts de sortie, lorsqu’il est significatif et mesurable. Le taux annuel théorique est 100 % divisé par la durée.</p><div class="formula">Base = valeur brute − valeur résiduelle<br>VNC = valeur brute − cumul des amortissements</div><p>La formule de VNC vaut ici pour des cas sans dépréciation.</p>',
    steps('Calcule la base, puis divise-la par la durée pour obtenir l’annuité théorique pleine.', 'Calcule le montant cumulé à la date demandée.', 'Déduis le cumul de la valeur brute et vérifie la valeur finale.'),
    '<p>Une trieuse de pommes vaut 6 900 €. La ferme retient une valeur résiduelle de 900 € et une durée de cinq ans, avec une première période entière. La base est de 6 000 €, le taux de 20 % et l’annuité de 1 200 €. Après trois clôtures, le cumul est de 3 600 € et la VNC de 3 300 €. À l’issue des cinq ans, la VNC de 900 € rejoint la valeur résiduelle retenue.</p>',
    'Le taux affiché peut être arrondi. Pour une durée de six ans, calcule l’annuité par division par six afin d’éviter de réutiliser un taux arrondi.'),
  'uc4-prorata': body(
    'Décompter les jours de la première période selon la convention indiquée.',
    '<p>Le <strong>prorata temporis</strong> répartit l’amortissement sur une fraction d’année. Le début est la mise en service dans les cas du module. Les exercices ferment au 31 décembre.</p><div class="note"><strong>Convention pédagogique de cet entraînement.</strong> On compte 12 mois de 30 jours. Le jour de mise en service et le dernier jour conventionnel sont inclus. Le 31 et le dernier jour de février sont ramenés au jour 30. Le décompte retenu est 30 × (12 − mois) + (31 − jour conventionnel).</div>',
    steps('Repère la date de mise en service et ramène les jours concernés à 30.', 'Compte les jours restants du mois inclus, puis les mois complets après celui-ci.', 'Calcule directement base × jours ÷ (durée × 360), puis arrondis au centime.'),
    '<p>Une bineuse de 9 240 €, sans valeur résiduelle, est mise en service le 10 septembre pour sept ans. Septembre compte 31 − 10 = 21 jours. Octobre, novembre et décembre apportent 90 jours. La première période est de 111 jours. Première dotation = 9 240 × 111 ÷ (7 × 360) = 407,00 €. VNC à la clôture = 9 240 − 407 = 8 833 €.</p><p>En 2028, le 28 février n’est pas le dernier jour du mois. Le 29 février est ramené au jour 30. En 2029, c’est le 28 février qui est ramené au jour 30.</p>',
    'Relis la convention demandée pour chaque exercice. Compter les jours réels ou démarrer à la date de facturation produit un résultat différent.'),
  'uc4-tableau-amortissement': body(
    'Construire un plan complet à partir des fractions d’année et contrôler ses centimes.',
    '<p>Chaque ligne correspond à une clôture. L’annuité est la charge de l’exercice. Le cumul additionne les dotations jusqu’à cette date. La VNC part de la valeur brute. Dans l’entraînement, on arrondit chaque <strong>cumul théorique</strong> au centime avant d’en déduire le cumul précédent.</p>',
    steps('Reporte les fractions d’année de chaque clôture. Après un départ en cours d’année, la dernière période complète la première.', 'Calcule le cumul exact à chaque date en multipliant la base par la fraction de durée totale écoulée. Arrondis au centime.', 'Fais la différence avec le cumul précédent pour obtenir l’annuité. Déduis le cumul courant de la valeur brute.', 'Contrôle que le dernier cumul égale la base et que la dernière VNC rejoint la valeur résiduelle.'),
    `<p>Un doseur de 2 000 € est utilisé sur trois années complètes, sans valeur résiduelle. Le cumul de la deuxième année est 2 000 × 2/3, soit 1 333,33 € arrondis. La dotation de cette ligne est donc de 1 333,33 − 666,67 = 666,66 €.</p>
    ${table('Plan complet du doseur', ['Année', 'Annuité', 'Cumul', 'VNC'], [
      ['1', '666,67 €', '666,67 €', '1 333,33 €'], ['2', '666,66 €', '1 333,33 €', '666,67 €'], ['3', '666,67 €', '2 000,00 €', '0,00 €'],
    ])}`,
    'Recopier la même annuité arrondie trois fois peut créer un écart. Dans un parc, prépare un plan par bien avant d’additionner les dotations d’une même année.'),
  'uc4-debit-credit': body(
    'Choisir un côté pour chaque compte puis contrôler l’égalité des deux colonnes.',
    `<p>Une opération comptable touche au moins deux comptes. <strong>Débit</strong> et <strong>crédit</strong> désignent les deux côtés d’un compte. Le côté utilisé découle de la nature du compte et du sens de sa variation.</p>${table('Sens des variations usuelles', ['Nature du compte', 'Augmentation', 'Diminution'], [
      ['Actif, dont banque positive et clients', 'Débit', 'Crédit'], ['Dette ou capitaux propres', 'Crédit', 'Débit'],
      ['Charge', 'Débit', 'Crédit'], ['Produit', 'Crédit', 'Débit'],
    ])}`,
    steps('Lis la pièce et identifie les comptes touchés.', 'Indique pour chaque compte s’il augmente ou diminue.', 'Applique le sens prévu et additionne séparément chaque colonne.'),
    '<p>Une ferme règle 96 € de fournitures prises en charge sur la période, selon un exemple sans TVA. La charge 606 augmente de 96 € au débit. La banque 512 diminue de 96 € au crédit. Dans un autre cas, un client règle une créance de 210 € déjà enregistrée. La banque augmente au débit et la créance client diminue au crédit, chacune de 210 €.</p>',
    'Décrire le débit comme une entrée d’argent conduirait à mal interpréter la charge débitée. Un compte inadapté peut produire une écriture arithmétiquement équilibrée.'),
  'uc4-achats-ventes': body(
    'Distinguer la facture à terme de son règlement et compléter les deux écritures.',
    '<p>Une facture d’achat à terme fait naître une dette envers un fournisseur. Une facture de vente à terme fait naître une créance sur un client. Lors du paiement, on diminue la dette ou la créance et on enregistre le mouvement bancaire. Pour un comptant simple, certains exercices proposent une saisie directe avec la banque en contrepartie, conformément à leur hypothèse.</p>',
    steps('Identifie une charge, une immobilisation ou un produit en lisant la facture.', 'Sélectionne le compte de tiers si le paiement vient plus tard. Pour un achat d’immobilisation à terme, utilise 404 dans les cas du module.', 'Enregistre la pièce avec date, référence, comptes, libellés et montants. Si un avis bancaire est fourni, traite-le à sa propre date.'),
    `<p>Une ferme livre et facture 340 € d’asperges le 5 mai, sans TVA dans le cas donné. Le client paie le 16 mai. Les références suivantes sont fictives.</p>
    ${table('Facture et encaissement', ['Pièce', 'Débit', 'Crédit'], [
      ['5 mai · VE-208', '411 Clients · 340 €', '701 Ventes · 340 €'],
      ['16 mai · BQ-143', '512 Banque · 340 €', '411 Clients · 340 €'],
    ])}<p>Les mouvements du client se compensent. Le produit de 340 € figure une seule fois dans les comptes.</p>`,
    'À l’encaissement, vérifier qu’il existe déjà une facture. Si c’est le cas, la ligne client est l’opération à solder.'),
  'uc4-tva': body(
    'Déterminer la TVA et le TTC à partir d’une hypothèse donnée, puis choisir le compte de taxe.',
    '<p>Le montant <strong>HT</strong> est la base du calcul. La TVA s’applique au taux fixé par l’énoncé. Le montant <strong>TTC</strong> est la somme. Dans un achat taxable intégralement déductible du module, la TVA est débitée en 44566 pour les autres biens et services ou en 44562 pour une immobilisation. Dans une vente taxable du module, la TVA collectée se crédite en 44571.</p><div class="formula">TVA = HT × taux<br>TTC = HT + TVA</div><p>Si seul le TTC est fourni, retrouve le HT en divisant le TTC par (1 + taux), arrondis au centime, puis prends la différence.</p>',
    steps('Repère si l’opération est un achat ou une vente et lis ses hypothèses de TVA.', 'Calcule les trois montants et contrôle que HT plus TVA donne TTC.', 'Sépare le HT et la TVA dans leurs comptes respectifs, puis porte le TTC dans le compte de tiers ou de banque.'),
    `<p>Un atelier achète un équipement de tri de 1 380 € HT. Le taux fourni est 20 %, la TVA est supposée intégralement déductible et le paiement est à terme. TVA = 276 €. TTC = 1 656 €.</p>
    ${table('Journal de la facture d’équipement', ['Compte', 'Débit', 'Crédit'], [
      ['215 · Matériel', '1 380 €', '—'], ['44562 · TVA sur immobilisations', '276 €', '—'], ['404 · Fournisseurs d’immobilisations', '—', '1 656 €'],
    ])}`,
    'Le taux est une donnée du cas, à distinguer du taux applicable à une exploitation réelle. Vérifie aussi le montant TTC utilisé pour la dette.'),
  'uc4-grand-livre': body(
    'Reporter les écritures d’un compte, conserver leur sens et interpréter le solde.',
    '<p>Le <strong>journal</strong> donne la vue par événement et par date. Le <strong>grand livre</strong> donne la vue par compte. En reportant, conserve date, pièce et sens. La balance reprend ensuite les totaux et soldes de tous les comptes.</p>',
    steps('Sélectionne le numéro de compte à étudier.', 'Recopie toutes ses lignes depuis le journal, avec débits et crédits à leur place.', 'Additionne les deux colonnes. Si le débit dépasse le crédit, le solde est débiteur. Si le crédit dépasse le débit, il est créditeur.'),
    `<p>Une fromagerie suit le compte 411 d’un client. Elle facture 520 €, puis reçoit deux virements de 170 € et 310 €. On suppose un solde d’ouverture nul.</p>
    ${table('Grand livre du client', ['Pièce', 'Débit', 'Crédit'], [
      ['VE-401', '520 €', '—'], ['BQ-102', '—', '170 €'], ['BQ-108', '—', '310 €'],
      ['Totaux', '520 €', '480 €'],
    ])}<p>Le solde est débiteur de 40 €. La créance reste donc ouverte pour 40 €. Dans le compte Banque, les deux règlements se retrouvent au débit.</p>`,
    'Additionner les deux colonnes mesure des mouvements cumulés. Le solde provient de leur différence. Le report porte seulement sur les lignes du compte demandé.'),
};
