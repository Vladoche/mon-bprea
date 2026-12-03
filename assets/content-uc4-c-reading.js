const table = (caption, headers, rows) => `<table><caption>${caption}</caption><thead><tr>${headers.map(header => `<th scope="col">${header}</th>`).join('')}</tr></thead>
  <tbody>${rows.map(([label, ...cells]) => `<tr><th scope="row">${label}</th>${cells.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

const body = (objective, notion, method, example, error) => `<p><strong>Objectif.</strong> ${objective}</p>
  <h2>Comprendre la notion</h2><p>${notion}</p>
  <h2>Appliquer la méthode</h2><p>${method}</p>
  <h2>Exemple agricole résolu</h2>${example}
  <h2>Erreurs fréquentes</h2><p>${error}</p>`;

export const synthesisReadings = {
  'uc4-balance-resultat': body(
    'Transformer les soldes de gestion en un compte de résultat et justifier chaque poste.',
    'Le compte de résultat décrit l’activité d’une période. Les classes 6 et 7 alimentent les charges et les produits. Une ristourne ou une reprise peut réduire un poste. La balance des seuls comptes de gestion suffit à ce tableau même si ses deux colonnes n’ont pas le même total.',
    'Retire le crédit du débit pour une charge et inverse la soustraction pour un produit. Dans la grille du cours, additionne les charges A à F en G, puis G + H + I. Pour les produits, additionne J à N en O, puis O + P + Q. Le poste N isole les cessions ordinaires et quotes-parts de subvention d’investissement du modèle. La grille pédagogique reprend des lettres du CFPPA avec les comptes actuels.',
    `<p>Les Serres des Galets disposent des soldes suivants. Les achats d’intrants sont de 1 800 €. Les stocks d’intrants valent 410 € au début et 560 € à la fin. Les ventes atteignent 6 300 €. Les produits récoltés stockés passent de 800 € à 670 €.</p>
    ${table('Passage des soldes aux postes', ['Poste', 'Achats ou ventes', 'Variation', 'Total N'], [
      ['A · Achats et stocks', '1 800 €', '−150 €', '1 650 €'],
      ['J · Production totale', '6 300 €', '−130 €', '6 170 €'],
    ])}`,
    'Garde le signe de chaque écart. L’augmentation d’un stock acheté réduit la charge consommée. La baisse d’un stock de production réduit les produits de l’exercice.'),
  'uc4-resultat-exercice': body(
    'Calculer un bénéfice, une perte ou un résultat nul, puis contrôler le report.',
    'Un produit peut être enregistré avant le paiement du client. Une charge peut être rattachée à la période alors que son paiement a lieu plus tard. Le résultat mesure la différence entre les produits et les charges de la période.',
    'Vérifie les sous-totaux exploitation, financier et exceptionnel. Calcule résultat = produits − charges. Contrôle le signe en rapprochant les deux totaux et reporte le même montant, avec le même signe, dans les capitaux propres.',
    '<p>La ferme des Grives compte 19 400 € de produits et 20 100 € de charges. Le résultat est −700 €. Un montant de 1 600 € remboursé en principal réduit la dette et la banque. Les 160 € d’intérêts figurent déjà dans ses charges. Le bilan reprend la perte de 700 €.</p>',
    'Une sortie bancaire peut correspondre à un remboursement de dette ou à un prélèvement privé. Identifie la pièce et le compte avant de la traiter comme une charge.'),
  'uc4-bilan-synthese': body(
    'Construire le bilan de clôture depuis les soldes et, le cas échéant, les annexes.',
    'Le bilan photographie emplois et financements à une date. À l’actif, le net des immobilisations correspond au brut diminué des amortissements cumulés et dépréciations. Les capitaux propres incluent le résultat. Pour une entreprise individuelle, le 108 encore ouvert influence les capitaux propres. Une fois viré au capital, son effet est compris dans le 101.',
    'Reconstitue les stocks et les tiers depuis les annexes lorsque la balance est partielle. Pour un bien documenté uniquement par sa valeur nette, renseigne le net et laisse le détail indisponible. Lorsque seul le capital manque et que tous les autres postes sont justifiés, calcule-le par différence. Contrôle ensuite l’actif net et le passif.',
    `<p>À la clôture, le matériel de la ferme des Frênes a une valeur nette justifiée de 16 000 €. Les stocks et liquidités valent 12 000 €, les dettes 9 400 €, le résultat +2 900 € et le compte 108 reste débiteur de 500 €.</p>
    ${table('Recherche du capital', ['Poste', 'Montant N'], [['Actif net', '28 000 €'], ['Capitaux propres', '18 600 €'],
      ['Capital individuel', '18 600 − 2 900 + 500 = 16 200 €'], ['Contrôle du passif', '16 200 − 500 + 2 900 + 9 400 = 28 000 €']])}`,
    'Un compte d’écart masquerait une omission. Vérifie la couverture des annexes et le statut du compte 108 avant de calculer le capital.'),
  'uc4-bilans-comparaison': body(
    'Analyser l’évolution des soldes et expliquer le passage à l’ouverture suivante.',
    'Une comparaison rapproche des montants à deux dates, pour un même périmètre et avec des méthodes cohérentes. Les nouveaux achats, les amortissements et les cessions se lisent séparément dans le registre des immobilisations.',
    'Calcule clôture moins ouverture par poste puis rapproche les écarts des pièces. À l’ouverture suivante, reprends les classes de bilan. Conserve le résultat à affecter quand l’affectation reste à enregistrer. L’exercice peut demander son virement au capital individuel et celui du 108 s’il subsiste.',
    '<p>Le capital est de 31 200 € à la clôture. Les prélèvements de l’année ont déjà été virés au 101. L’exploitation termine sur une perte de 1 650 €. Si elle affecte toute cette perte au capital en N+1, le capital devient 29 550 €. Les totaux du bilan restent les mêmes à la date de reprise.</p>',
    'Une baisse du net des immobilisations peut résulter d’une dotation ou d’une cession. Consulte le détail des mouvements avant de conclure à une réduction d’activité.'),
  'uc4-production-exercice': body(
    'Passer du chiffre d’affaires à la production de l’exercice.',
    'Le chiffre d’affaires correspond aux ventes nettes. La production de l’exercice rassemble la production vendue, la production stockée, la production immobilisée et, selon la présentation agricole du cas, l’autoconsommation. Les marchandises achetées puis revendues alimentent la marge commerciale.',
    'Isole les ventes de la production propre. Ajoute la variation stock final − stock initial des produits et des en-cours. Ajoute les montants documentés de production immobilisée et autoconsommée. Emploie le coût fourni pour les stocks.',
    '<p>Une ferme vend 18 600 € de légumes et 2 000 € de marchandises achetées. Elle déstocke 640 € de légumes récoltés et autoconsomme 180 € au coût. Son chiffre d’affaires est de 20 600 €. La production de l’exercice est de 18 600 − 640 + 180 = 18 140 €.</p>',
    'Saisis un déstockage comme une variation négative. Place les aides d’exploitation dans leur poste et non dans la production vendue.'),
  'uc4-valeur-ajoutee': body(
    'Calculer la valeur ajoutée à partir de la production, de la marge commerciale et des tiers.',
    'La valeur ajoutée mesure la richesse produite après consommation des biens et services achetés à des tiers. Le coût des marchandises revendues est déjà retranché dans la marge commerciale.',
    'Calcule les ventes de marchandises moins leur coût d’achat consommé. Additionne cette marge et la production. Soustrais les consommations de tiers, dont les intrants consommés, les locations et les prestations du cas.',
    '<p>À la ferme des Cascades, production 28 700 €, marge commerciale 1 050 €, intrants consommés 9 300 € et services extérieurs 4 200 €. VA = 28 700 + 1 050 − 9 300 − 4 200 = 16 250 €. Le coût des marchandises revendues a déjà servi au calcul des 1 050 €.</p>',
    'Classe les salaires, les dotations et les intérêts dans leurs niveaux de calcul. Une dépense peut être un service extérieur même quand elle est directement liée à un atelier.'),
  'uc4-excedent-brut': body(
    'Calculer l’EBE et expliquer le signe obtenu.',
    'L’EBE mesure l’excédent du cycle d’exploitation avant dotations, résultat financier et autres postes prévus dans le modèle. Une valeur négative est une insuffisance brute d’exploitation.',
    'Pars de la valeur ajoutée, ajoute les subventions d’exploitation, puis retranche impôts, taxes et charges de personnel, y compris les cotisations personnelles enregistrées en 646 dans les cas. Pour le résultat d’exploitation, reprends tous les produits et charges d’exploitation.',
    '<p>Un atelier dégage 12 000 € de VA. Il reçoit 1 100 € d’aide d’exploitation et comptabilise 500 € de taxes et 7 200 € de charges de personnel. EBE = 5 400 €. Avec une dotation de 6 300 € et aucun autre poste d’exploitation, le résultat d’exploitation est −900 €.</p>',
    'L’aide à l’achat d’un équipement est une subvention d’investissement. Dans le cas, sa quote-part au résultat intervient après l’EBE.'),
  'uc4-sig-resultat-caf': body(
    'Passer du résultat d’exploitation au résultat net et calculer la CAF.',
    'Le résultat courant avant impôt ajoute au résultat d’exploitation les produits financiers et retranche les charges financières. Le résultat net intègre aussi l’exceptionnel. Dans les cas, la CAF mesure un potentiel de financement interne de la période.',
    'Pars du résultat net. Réintègre les dotations et la valeur comptable des immobilisations cédées. Retire reprises, produits de cession et quote-part de subvention d’investissement. Les cas du module couvrent des immobilisations corporelles et une entreprise individuelle.',
    `<p>Une exploitation cède une remorque dans le cours ordinaire de son activité. Elle a déjà enregistré la cession en exploitation.</p>
    ${table('Passage à la CAF', ['Élément', 'Montant'], [['Résultat net', '3 000 €'], ['Dotations à réintégrer', '+2 600 €'],
      ['Valeur comptable du bien cédé', '+800 €'], ['Prix de cession à retirer', '−1 400 €'], ['Quote-part de subvention à retirer', '−300 €'], ['CAF', '4 700 €']])}`,
    'La CAF n’intègre pas le décalage d’encaissement lié aux stocks et créances. Vérifie la trésorerie et l’échéancier pour analyser les paiements.'),
  'uc4-charges-ateliers': body(
    'Justifier l’affectation d’une charge et construire le tableau des charges de structure.',
    'Une charge directe suit une production grâce à une pièce ou à une mesure. Une charge variable évolue avec l’activité suivant le modèle choisi. Une charge de structure finance des moyens communs ou durables. Les deux classements répondent à des questions différentes.',
    'Identifie les produits et charges par pièce, atelier et période. Indique la clé de ventilation si elle est établie. Rapproche les montants affectés, communs et hors périmètre avec la comptabilité générale. Regroupe les charges de structure par fonction.',
    `<p>Les salaires saisonniers de récolte des pois sont de 900 € et entièrement affectés aux pois. La mécanisation commune vaut 1 400 €, le bâtiment 800 €, le foncier 250 €, les cotisations communes 1 600 €, l’administration 350 € et les intérêts 400 €.</p>
    ${table('Charges de structure identifiées', ['Groupe', 'Solde'], [['Mécanisation', '1 400 €'], ['Bâtiments et foncier', '1 050 €'],
      ['Personnel et cotisations communes', '1 600 €'], ['Administration et financement', '750 €'], ['Total commun', '4 800 €']])}`,
    'Vérifie l’affectation avec le document qui la justifie. Une simple lecture du numéro de compte ne suffit pas pour ventiler une paie ou un service.'),
  'uc4-marge-brute': body(
    'Calculer le produit d’activité et la marge brute d’un atelier.',
    'Dans le périmètre pédagogique adopté, le produit d’activité comprend les ventes propres, la production stockée, l’autoconsommation au coût et les aides attribuables à l’atelier. L’indemnité générale de la ferme reste hors de l’activité étudiée.',
    'Additionne les produits affectés en conservant les variations signées. Calcule les charges opérationnelles à partir des intrants consommés et des prestations ou salaires affectés. Soustrais les charges opérationnelles. Signale les montants communs et les affectations manquantes.',
    '<p>Un atelier de petits fruits vend pour 7 500 €, stocke pour 350 € de plus, autoconsomme 50 € et reçoit 200 € d’aide affectée. Son produit d’activité est 8 100 €. Ses intrants consommés valent 1 850 € et ses salaires de récolte 1 120 €. La marge brute vaut 5 130 €, avant les charges de structure.</p>',
    'Annonce le périmètre des produits et des coûts avant de comparer des marges. La vente HT seule rend invisibles les stocks et les aides affectées.'),
  'uc4-ateliers-comparaison': body(
    'Comparer deux ateliers sur la surface, le volume vendu et le travail disponible.',
    'La meilleure marge totale peut utiliser plus de surface ou de travail. Un montant en euros par m² aide quand la terre ou les abris sont la contrainte. Un montant par lot suppose des lots comparables.',
    'Consigne les surfaces en m² ou en hectares puis divise chaque marge par la surface de l’atelier. Divise par les lots vendus pour une comparaison commerciale. Si les heures sont suivies sur la même base, rapproche aussi les marges et le travail.',
    '<p>Les aromates dégagent 3 600 € sur 900 m², soit 4 €/m². Les oignons dégagent 5 000 € sur 2 500 m², soit 2 €/m². Les oignons contribuent davantage en euros. Les aromates offrent la plus forte marge par m². L’arbitrage dépend des débouchés et de la disponibilité de main-d’œuvre à la récolte.</p>',
    'Vérifie que les unités, les périodes et le périmètre des charges sont identiques avant de classer les productions.'),
  'uc4-cout-seuil': body(
    'Calculer un coût unitaire et un seuil dans un modèle à un produit.',
    'Le coût unitaire divise les charges incluses par les unités produites ou vendues, suivant la question. Le seuil de rentabilité indique le chiffre d’affaires couvrant les coûts avec un prix, des coûts variables unitaires et des charges fixes stables.',
    'Calcule la marge sur coût variable = ventes − charges variables. Divise-la par le chiffre d’affaires pour déterminer son taux. Le seuil en euros est charges fixes ÷ taux de marge. Avec un taux nul ou négatif, la hausse de volume ne suffit pas à couvrir les coûts fixes.',
    '<p>Une ferme vend 600 caissettes à 18 € HT. Coûts variables 4 500 €, frais fixes 2 100 €. Le coût par caissette est 11 €. Le taux de contribution vaut 6 300 ÷ 10 800. Le seuil est 2 100 ÷ (6 300 ÷ 10 800) = 3 600 €, soit 200 caissettes à 18 €.</p>',
    'Sépare la question du coût moyen de celle de la contribution marginale. En cas de coût de structure supplémentaire par palier, recalculer le seuil pour le nouveau périmètre.'),
  'uc4-bilan-fonctionnel': body(
    'Reclasser le bilan selon la durée des financements et les cycles.',
    'La convention fonctionnelle du module reprend les immobilisations au brut et réintègre les amortissements cumulés dans les ressources stables. Elle distingue le cycle d’exploitation, les créances et dettes hors exploitation et la trésorerie.',
    'Mets les immobilisations dans les emplois stables. Regroupe capitaux propres, provisions, emprunts durables et amortissements cumulés en ressources stables. Classe les stocks et les tiers par nature. Ici, la TVA courante et liquidée relève du cycle d’exploitation, le fournisseur de matériel du hors exploitation, le découvert de la trésorerie passive.',
    '<p>Une chambre froide de 15 000 € est amortie pour 3 000 €. Dans le bilan comptable, son net vaut 12 000 €. Dans la vue fonctionnelle, elle apporte 15 000 € aux emplois stables et les 3 000 € d’amortissements sont reclassés en ressources stables.</p>',
    'Choisis la présentation nette ou la présentation fonctionnelle brute dès le départ. Garde la même base des deux côtés du calcul.'),
  'uc4-fonds-roulement': body(
    'Calculer le fonds de roulement et lire son évolution.',
    'Le fonds de roulement représente le financement stable disponible après couverture des immobilisations. Le montant doit être rapproché du besoin du cycle et des échéances.',
    'Additionne les ressources stables du bilan fonctionnel puis retire les immobilisations brutes. Vérifie qu’une acquisition d’immobilisation et son financement sont enregistrés pour leur propre montant.',
    '<p>Une ferme a 38 000 € de capitaux propres, 9 000 € d’amortissements et 18 000 € d’emprunts durables. Ses immobilisations brutes valent 59 000 €. Les ressources stables valent 65 000 €. Le FR est de 6 000 €. Un investissement comptant de 9 000 € ferait passer ce FR à −3 000 €, à autres données constantes.</p>',
    'L’emprunt et le découvert ont des fonctions distinctes dans ce tableau. Reprends la nature de chaque concours dans les annexes.'),
  'uc4-besoin-roulement': body(
    'Mesurer les décalages de financement du cycle et distinguer le hors exploitation.',
    'Les stocks et les créances d’exploitation mobilisent des fonds. Les dettes de la même activité en financent une part. Les dettes liées à l’achat de matériel sont hors exploitation dans le cas.',
    'Calcule BFRE = stocks + créances d’exploitation − dettes d’exploitation. Calcule BFRHE = créances hors exploitation − dettes hors exploitation. Additionne les deux en conservant leurs signes.',
    '<p>Stocks 4 100 €, clients 6 900 €, crédit courant de TVA 400 € et fournisseurs courants 7 200 €. BFRE = 4 200 €. L’achat d’un matériel laisse 1 500 € dû au fournisseur, sans créance hors exploitation. BFRHE = −1 500 €. BFR total = 2 700 €.</p>',
    'Un BFR expliqué par les délais de paiement de la campagne peut changer rapidement après les principaux encaissements ou achats saisonniers.'),
  'uc4-tresorerie-nette': body(
    'Contrôler la trésorerie nette avec deux calculs indépendants.',
    'La trésorerie nette rapproche les disponibilités et les concours bancaires. Le financement stable restant après couverture du cycle donne la même mesure quand le bilan fonctionnel est cohérent.',
    'Calcule FR − BFR. Calcule séparément disponibilités − trésorerie passive. En cas d’écart, reprends les reclassements, le signe du découvert et l’égalité entre l’actif et le passif.',
    '<p>Une exploitation dégage 4 800 € de bénéfice mais une part de ses ventes reste à encaisser. Son FR est de 5 300 € et son BFR de 7 100 €. La trésorerie nette est de −1 800 €. La caisse contient 200 € et le compte bancaire présente un découvert de 2 000 €, ce qui confirme ce montant.</p>',
    'La trésorerie du bilan est datée. Pour préparer les paiements de février, consulte aussi les échéances et les délais clients de février.'),
  'uc4-ratios-financiers': body(
    'Choisir et lire un ratio en précisant sa base et ses limites.',
    'Le taux d’endettement global rapporte les dettes au total du passif. Dans le modèle, l’autonomie rapporte les capitaux propres aux ressources stables. La rentabilité économique rapporte le résultat d’exploitation à l’actif économique net du cas. La rentabilité financière rapporte le résultat net aux capitaux propres.',
    'Vérifie la date, les postes et le dénominateur de chaque ratio. L’actif économique du modèle vaut immobilisations nettes + BFRE. Exprime les résultats à deux décimales en pourcentage. Avec des capitaux propres nuls ou négatifs, signale l’absence de rentabilité financière interprétable dans ce cadre.',
    '<p>Immobilisations nettes 44 000 €, BFRE 6 000 € et résultat d’exploitation 3 500 €. La rentabilité économique vaut 7,00 %. Le total des dettes vaut 28 000 € sur 65 000 € de passif, soit 43,08 %. Pour interpréter le remboursement, il faut aussi les échéances et les flux de la campagne.</p>',
    'Les conventions et les critères peuvent varier selon le dossier. Compare seulement des ratios calculés sur la même base et explicite le contexte.'),
  'uc4-endettement-remboursement': body(
    'Reconstituer les échéances et interpréter le poids du remboursement.',
    'L’encours correspond au capital restant dû à une date. L’annuité payée regroupe le capital et les intérêts dans les cas sans assurance ni frais. Les montants à payer dans les douze mois servent à distinguer dettes court terme et moyen ou long terme.',
    'Additionne le capital exigible sous douze mois, les dettes courantes et la trésorerie passive pour le court terme du modèle. Compare l’annuité à l’EBE ou à la CAF avec une définition annoncée. Vérifie ensuite les dates d’encaissement et le calendrier des prélèvements privés.',
    '<p>L’exploitation doit 18 000 € à son prêteur. Les prochains douze mois comprennent 4 000 € de principal. Les dettes courantes valent 3 000 €. Le court terme vaut 7 000 €, le moyen et long terme 14 000 €. L’annuité précédente était de 5 300 € et la CAF de 7 100 €. La CAF représente 133,96 % de cette annuité passée.</p>',
    'Ne confonds pas encours et annuité. Une couverture calculée sur l’année passée ne renseigne pas sur le risque de caisse du prochain mois.'),
  'uc4-comparaison-scenarios': body(
    'Chiffrer la différence entre maintien et projet dans un scénario explicite.',
    'Une prévision traduit les hypothèses en opérations. Une vente supplémentaire augmente le produit à la livraison dans le cas, tandis que son paiement peut arriver plus tard. Les coûts, l’investissement et les délais ont chacun un effet propre.',
    'Définis le scénario de départ puis indique volume, prix, coûts, date d’encaissement, besoin de travail et emprunt du projet. Calcule les deux options sur les mêmes dates. Vérifie les différences d’EBE, résultat, dette et trésorerie.',
    `<p>Une extension de culture apporte 4 000 € HT de ventes supplémentaires et 2 600 € HT de charges payées. Les clients règlent un quart des ventes avant la clôture. Le modèle simplifié n’intègre pas de TVA ni de nouvel investissement.</p>
    ${table('Effets du projet par rapport au maintien', ['Indicateur', 'Écart'], [
      ['Résultat et EBE', '+1 400 €'], ['Créances clients', '+3 000 €'], ['Trésorerie', '−1 600 €'], ['Dette bancaire', '0 €'],
    ])}`,
    'Un projet peut augmenter le résultat et dégrader la trésorerie au même moment. Recherche une date ou une modalité de financement avant de retenir un calendrier.'),
  'uc4-diagnostic-gestion': body(
    'Construire une proposition utile à partir de preuves chiffrées et d’informations manquantes.',
    'Le diagnostic décrit d’abord la situation actuelle et les conditions du projet. Les SIG éclairent l’activité, le bilan la structure et les échéances le risque de liquidité. Les marges aident à situer les effets par production.',
    'Présente une force et une fragilité, chacune reliée à un chiffre. Fais varier une hypothèse décisive, comme le délai client, et compare au maintien. Justifie une recommandation conditionnelle et indique quelles données compléter. Le travail prépare le diagnostic C4.1.',
    '<p>Un projet accroît l’EBE de 2 100 € mais absorbe 1 500 € de trésorerie avant la saison des remboursements. Avec un engagement de paiement plus rapide et une équipe disponible, un essai à petite surface est défendable. Si ces conditions restent incertaines, le report se justifie. Il reste à obtenir le calendrier de caisse et un devis de main-d’œuvre.</p>',
    'Le dossier du centre cite le revenu disponible, CAF/CREN et le ratio de solvabilité bancaire. Leurs conventions exactes doivent être confirmées avec le formateur avant de produire un calcul attribué au centre.'),
  'uc4-degressif-conditions': body(
    'Identifier l’éligibilité retenue et calculer la première annuité fiscale.',
    'Dans le cadre agricole du cas, l’entreprise est soumise au régime réel et le matériel neuf est éligible. La durée pédagogique va de trois à quinze ans. Les règles fiscales varient selon le bien et son usage. Le plan comptable reflète la consommation des avantages économiques et l’écart fiscal éventuel peut passer par l’amortissement dérogatoire.',
    'Calcule taux linéaire = 100 ÷ durée, puis multiplie par le coefficient exact. Pour le dégressif, compte les mois à partir du premier jour du mois d’achat jusqu’à la clôture civile, mois d’achat inclus. Applique prix de revient × taux × mois ÷ 12.',
    `<p>Une calibreuse neuve de 9 600 € HT, durée de cinq ans, est acquise le 18 septembre. Taux dégressif = 20 % × 1,75 = 35 %. Quatre mois donnent 9 600 × 0,35 × 4 ÷ 12 = 1 120 €.</p>
    ${table('Coefficients de l’exercice', ['Durée', 'Coefficient'], [['3 à 4 ans', '1,25'], ['5 à 6 ans', '1,75'], ['7 à 15 ans', '2,25']])}`,
    'Le prorata fiscal en mois commence à l’achat. Le linéaire comparatif utilise une convention propre et part ici de la mise en service.'),
  'uc4-degressif-tableau': body(
    'Compléter deux plans et comparer les annuités à chaque clôture.',
    'La valeur restant à amortir de début d’année est le prix de revient diminué des amortissements pratiqués. Elle sert au taux dégressif et au quotient linéaire sur la durée restante.',
    'Après la première année, calcule les deux annuités sans arrondir les taux. Le cas retient le quotient linéaire dès qu’il est strictement supérieur. À égalité, la méthode du cas garde le dégressif pour l’exercice. Arrondis chaque annuité au centime et solde le reliquat sur le dernier exercice.',
    `<p>Un semoir neuf de 8 000 € est acquis et mis en service le 1er janvier, sur quatre ans. Le taux dégressif exact est 31,25 %. La deuxième clôture utilise le quotient du reliquat par trois, supérieur à 31,25 %.</p>
    ${table('Plans comparatifs', ['Période', 'Annuité linéaire', 'Annuité fiscale', 'Valeur fiscale restante'], [
      ['N', '2 000 €', '2 500 €', '5 500 €'], ['N+1', '2 000 €', '1 833,33 €', '3 666,67 €'],
      ['N+2', '2 000 €', '1 833,34 €', '1 833,33 €'], ['N+3', '2 000 €', '1 833,33 €', '0 €'],
    ])}`,
    'Au moment de la bascule, le quotient porte sur le reliquat et le nombre d’exercices restant à courir. Utilise le taux de 29,166666… % pour une durée de six ans, puis arrondis l’annuité.'),
  'uc4-degressif-minimum': body(
    'Évaluer une annuité modulée avec la règle du minimum linéaire cumulé.',
    'L’article 39 B du CGI impose de vérifier le cumul à chaque clôture. Le modèle suppose un matériel éligible, acquis et mis en service au premier jour de l’exercice. Le plan linéaire comparatif mesure alors le minimum sans écart de prorata.',
    'Calcule le cumul linéaire à la clôture puis soustrais les amortissements effectivement pratiqués avant cette date. Retiens le maximum entre zéro et cette différence. Compare l’annuité minimale au maximum théorique disponible dans ce cas. Le traitement ultérieur des amortissements régulièrement différés dépend de leur situation fiscale et de l’historique.',
    '<p>Matériel neuf de 10 000 € sur cinq ans, acquis le 1er janvier. Première annuité effectivement pratiquée 3 500 €. À la seconde clôture, le minimum linéaire cumulé vaut 4 000 €, donc l’annuité minimale vaut 500 €. L’annuité dégressive théorique vaut 6 500 × 35 % = 2 275 €. Une annuité de 850 € donne 4 350 € de cumul et satisfait les limites de cet exemple.</p>',
    'La modulation étudiée concerne le dispositif fiscal. Le plan économique du bien doit continuer à suivre son utilisation. Le module contrôle la clôture du cas, sans calculer de report ultérieur.'),
  'uc4-regime-fiscal-ba': body(
    'Identifier le régime de plein droit pour une entreprise individuelle établie et un exercice daté.',
    'Les bénéfices agricoles relèvent notamment du micro-BA, du réel simplifié ou du réel normal. La forme juridique, les options, certaines activités et les situations de début d’activité peuvent modifier la règle applicable. Le régime de TVA se détermine séparément.',
    'Détermine l’année d’imposition. Pour le cas individuel sans option ni règle particulière, établis les recettes fiscales HT N−3 à N−1, calcule leur moyenne et compare-la aux seuils. Pour les années 2026 à 2028, le barème utilisé place les bornes à 129 200 € et 421 000 €, chacune incluse dans la tranche inférieure.',
    '<p>En 2026, une exploitation individuelle sans option présente 115 000 €, 133 000 € et 148 000 € de recettes fiscales sur les trois années précédentes. La moyenne est de 132 000 €. Selon les hypothèses du cas, elle relève du réel simplifié. Si 2023 manque, il faut obtenir ses recettes avant de conclure.</p>',
    'Vérifie les recettes retenues au sens fiscal et l’année du barème. Un montant de ventes du compte de résultat d’une seule année est insuffisant.'),
};
