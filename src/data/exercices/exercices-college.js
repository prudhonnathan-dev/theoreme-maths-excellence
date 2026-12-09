(function () {
  window.THEOREME_DATA = window.THEOREME_DATA || {
    levels: [],
    courses: [],
    exercises: [],
    brevet: [],
    bac: [],
    methods: { methodSheets: [], formulas: [] }
  };

  window.THEOREME_DATA.exercises.push(
    // =========================================================================
    // SIXIÈME (6e) — 8 exercices (6e-1 à 6e-5)
    // =========================================================================
    {
      id: 'ex-6e-1-1',
      level: '6e',
      chapterId: '6e-1',
      title: 'Priorités opératoires et calcul avec les décimaux',
      difficulty: 1,
      duration: '12 min',
      tags: ['Priorités opératoires', 'Décimaux', 'Calcul'],
      statement:
        '1. Calculer en détaillant chaque étape et en respectant les règles de priorité :\n' +
        '- $A = 12{,}5 + 3{,}4 \\times 5 - 4{,}5 \\div 3$\n' +
        '- $B = 24 - 2 \\times (3{,}5 + 4{,}5) + 1{,}2$\n\n' +
        '2. Un collège organise une sortie scolaire pour $142$ élèves accompagnés de $11$ professeurs. Chaque car peut transporter au maximum $48$ passagers.\n' +
        'Combien de cars faut-il réserver, et combien restera-t-il de places vides ?',
      hints: [
        'Dans un enchaînement sans parenthèses, on effectue d’abord les multiplications et les divisions, puis les additions et soustractions de gauche à droite.',
        'Pour la question 2, calculer d’abord le nombre total de passagers, puis effectuer la division euclidienne de ce total par $48$.'
      ],
      solution:
        '**1. Calculs enchaînés**\n\n' +
        '- Pour $A$, les multiplications et divisions sont prioritaires sur l’addition et la soustraction :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'A &= 12{,}5 + 3{,}4 \\times 5 - 4{,}5 \\div 3 \\\\\n' +
        '&= 12{,}5 + 17 - 1{,}5 \\\\\n' +
        '&= 29{,}5 - 1{,}5 = 28.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '- Pour $B$, on calcule d’abord l’expression entre parenthèses, puis la multiplication :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'B &= 24 - 2 \\times (3{,}5 + 4{,}5) + 1{,}2 \\\\\n' +
        '&= 24 - 2 \\times 8 + 1{,}2 \\\\\n' +
        '&= 24 - 16 + 1{,}2 \\\\\n' +
        '&= 8 + 1{,}2 = 9{,}2.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '**2. Problème des cars**\n\n' +
        'Le nombre total de passagers vaut $142 + 11 = 153$.\n' +
        'Effectuons la division euclidienne de $153$ par $48$ :\n' +
        '$$\n' +
        '153 = 48 \\times 3 + 9 \\qquad (\\text{avec } 0 \\le 9 < 48).\n' +
        '$$\n' +
        'Trois cars complets transportent $144$ personnes ; il reste $9$ personnes qui nécessitent un quatrième car.\n' +
        'Il faut donc réserver **$4$ cars**.\n' +
        'Le nombre total de places disponibles est $4 \\times 48 = 192$, il restera donc $192 - 153 = 39$ places vides (ou directement $48 - 9 = 39$ places libres dans le quatrième car).',
      agregNote:
        'Un grand piège en 6e consiste à oublier d’ajouter les accompagnateurs au nombre d’élèves, ou à répondre « $3$ cars » sans interpréter le reste ! Toujours écrire l’égalité de la division euclidienne $D = d \\times q + r$ avec $r < d$ avant de conclure par une phrase en français.'
    },
    {
      id: 'ex-6e-1-2',
      level: '6e',
      chapterId: '6e-1',
      title: 'Division euclidienne, division décimale et problème de conditionnement',
      difficulty: 2,
      duration: '15 min',
      tags: ['Division euclidienne', 'Division décimale', 'Problème'],
      statement:
        'Un producteur récolte $385$ œufs fermiers qu’il souhaite ranger dans des boîtes de $12$ œufs.\n\n' +
        '1. Combien de boîtes complètes peut-il remplir ? Combien d’œufs manque-t-il pour compléter une boîte supplémentaire ?\n\n' +
        '2. Il vend chaque boîte complète $4{,}20\\text{ euros}$. Quel est le prix d’un seul œuf (en euros) ?\n\n' +
        '3. S’il avait vendu exactement $28$ boîtes, quelle recette totale aurait-il encaissée ?',
      hints: [
        'Poser la division euclidienne de $385$ par $12$ et vérifier que le reste est strictement inférieur à $12$.',
        'Pour trouver le prix d’un œuf, effectuer la division décimale $4{,}20 \\div 12$.'
      ],
      solution:
        '**1. Conditionnement en boîtes de $12$**\n\n' +
        'Effectuons la division euclidienne de $385$ par $12$ :\n' +
        '- $12 \\times 30 = 360$, il reste $385 - 360 = 25$ ;\n' +
        '- $12 \\times 2 = 24$, il reste $25 - 24 = 1$.\n' +
        'D’où l’égalité euclidienne :\n' +
        '$$\n' +
        '385 = 12 \\times 32 + 1 \\qquad (0 \\le 1 < 12).\n' +
        '$$\n' +
        'Le producteur peut remplir **$32$ boîtes complètes** et il lui reste $1$ œuf.\n' +
        'Pour compléter une $33^{\\text{e}}$ boîte, il lui manque $12 - 1 = 11$ œufs.\n\n' +
        '**2. Prix unitaire d’un œuf**\n\n' +
        'Effectuons la division décimale de $4{,}20$ par $12$ :\n' +
        '$$\n' +
        '4{,}20 \\div 12 = 0{,}35.\n' +
        '$$\n' +
        '*(Vérification : $12 \\times 0{,}35 = 12 \\times 0{,}3 + 12 \\times 0{,}05 = 3{,}6 + 0{,}6 = 4{,}20$.)*\n' +
        'Un œuf coûte exactement **$0{,}35\\text{ euros}$** (soit $35$ centimes).\n\n' +
        '**3. Recette pour $28$ boîtes**\n\n' +
        '$$\n' +
        '28 \\times 4{,}20 = 28 \\times 4 + 28 \\times 0{,}20 = 112 + 5{,}60 = 117{,}60.\n' +
        '$$\n' +
        'La recette totale serait de **$117{,}60\\text{ euros}$**.',
      agregNote:
        'Savoir distinguer quand un problème appelle une *division euclidienne* (objets indivisibles : boîtes, cars, équipes) et quand il appelle une *division décimale* (prix, longueurs, masses) est une compétence fondamentale évaluée jusqu’au Brevet.'
    },
    {
      id: 'ex-6e-2-1',
      level: '6e',
      chapterId: '6e-2',
      title: 'Égalité de fractions, simplification et fraction d’une quantité',
      difficulty: 1,
      duration: '12 min',
      tags: ['Fractions', 'Simplification', 'Proportion'],
      statement:
        '1. Simplifier au maximum les fractions suivantes :\n' +
        '$$\n' +
        '\\frac{18}{24}, \\qquad \\frac{35}{49}, \\qquad \\frac{45}{60}.\n' +
        '$$\n\n' +
        '2. Compléter les égalités suivantes :\n' +
        '$$\n' +
        '\\frac{3}{5} = \\frac{\\dots}{35} = \\frac{27}{\\dots}.\n' +
        '$$\n\n' +
        '3. Une bibliothèque possède $420$ livres. Les $\\dfrac{3}{7}$ sont des romans et les $\\dfrac{2}{5}$ sont des bandes dessinées. Combien y a-t-il de romans ? de bandes dessinées ? d’autres ouvrages ?',
      hints: [
        'Pour simplifier une fraction, diviser le numérateur et le dénominateur par un même diviseur commun (penser aux critères de divisibilité par $2$, $3$, $5$, $7$).',
        'Prendre une fraction $\\dfrac{a}{b}$ d’une quantité $Q$, c’est calculer $\\dfrac{a}{b} \\times Q = (Q \\div b) \\times a$ : diviser d’abord quand la division tombe juste simplifie énormément les calculs !'
      ],
      solution:
        '**1. Simplifications**\n\n' +
        '- $\\dfrac{18}{24} = \\dfrac{6 \\times 3}{6 \\times 4} = \\dfrac{3}{4}$ ;\n' +
        '- $\\dfrac{35}{49} = \\dfrac{7 \\times 5}{7 \\times 7} = \\dfrac{5}{7}$ ;\n' +
        '- $\\dfrac{45}{60} = \\dfrac{15 \\times 3}{15 \\times 4} = \\dfrac{3}{4}$.\n\n' +
        '**2. Égalités de quotients**\n\n' +
        '- Pour passer de $5$ à $35$, on multiplie par $7$, donc $\\dfrac{3}{5} = \\dfrac{3 \\times 7}{5 \\times 7} = \\dfrac{21}{35}$.\n' +
        '- Pour passer de $3$ à $27$, on multiplie par $9$, donc $\\dfrac{3}{5} = \\dfrac{3 \\times 9}{5 \\times 9} = \\dfrac{27}{45}$.\n\n' +
        '**3. Répartition des livres de la bibliothèque**\n\n' +
        '- Nombre de romans : $\\dfrac{3}{7} \\times 420 = 3 \\times (420 \\div 7) = 3 \\times 60 = 180$ romans.\n' +
        '- Nombre de bandes dessinées : $\\dfrac{2}{5} \\times 420 = 2 \\times (420 \\div 5) = 2 \\times 84 = 168$ bandes dessinées.\n' +
        '- Nombre d’autres ouvrages : $420 - (180 + 168) = 420 - 348 = 72$ autres ouvrages.',
      agregNote:
        'Diviser avant de multiplier dans $\\frac{3}{7} \\times 420 = 3 \\times (420 \\div 7) = 3 \\times 60$ évite de manipuler de grands nombres ($1260 \\div 7$) et réduit drastiquement les erreurs de calcul mental.'
    },
    {
      id: 'ex-6e-2-2',
      level: '6e',
      chapterId: '6e-2',
      title: 'Partage en fractions et repérage sur une demi-droite graduée',
      difficulty: 2,
      duration: '15 min',
      tags: ['Fractions', 'Demi-droite graduée', 'Problème'],
      statement:
        'Lors d’une randonnée cycliste de $45\\text{ km}$ découpée en trois étapes :\n' +
        '- la première étape représente $\\dfrac{1}{3}$ du parcours total ;\n' +
        '- la deuxième étape représente $\\dfrac{2}{5}$ du parcours total ;\n' +
        '- la troisième étape couvre la distance restante.\n\n' +
        '1. Calculer la longueur en kilomètres de chacune des trois étapes.\n\n' +
        '2. Exprimer la troisième étape sous forme d’une fraction simplifiée du parcours total.\n\n' +
        '3. Si l’on représente tout le parcours sur un segment gradué en $15$ parts égales de $0$ à $1$, à quelle graduation (en quinzièmes) se situe la fin de la première étape ? puis la fin de la deuxième étape ?',
      hints: [
        'Mettre $\\dfrac{1}{3}$ et $\\dfrac{2}{5}$ sur le dénominateur commun $15$ permet de répondre facilement aux questions 2 et 3 !',
        'La fin de la deuxième étape correspond au cumul de la première ET de la deuxième étape.'
      ],
      solution:
        '**1. Longueur de chaque étape**\n\n' +
        '- Première étape : $\\dfrac{1}{3} \\times 45 = 45 \\div 3 = 15\\text{ km}$.\n' +
        '- Deuxième étape : $\\dfrac{2}{5} \\times 45 = 2 \\times (45 \\div 5) = 2 \\times 9 = 18\\text{ km}$.\n' +
        '- Troisième étape : $45 - (15 + 18) = 45 - 33 = 12\\text{ km}$.\n\n' +
        '**2. Fraction correspondant à la troisième étape**\n\n' +
        'La troisième étape représente $\\dfrac{12}{45}$ du parcours. Simplifions par $3$ :\n' +
        '$$\n' +
        '\\frac{12}{45} = \\frac{3 \\times 4}{3 \\times 15} = \\frac{4}{15}.\n' +
        '$$\n' +
        '*(On vérifie : $\\frac{1}{3} + \\frac{2}{5} + \\frac{4}{15} = \\frac{5}{15} + \\frac{6}{15} + \\frac{4}{15} = \\frac{15}{15} = 1$.)*\n\n' +
        '**3. Repérage sur la demi-droite graduée en quinzièmes**\n\n' +
        '- Fin de la première étape : $\\dfrac{1}{3} = \\dfrac{5}{15}$, soit à la **$5^{\\text{e}}$ graduation**.\n' +
        '- Fin de la deuxième étape (cumul) : $\\dfrac{1}{3} + \\dfrac{2}{5} = \\dfrac{5}{15} + \\dfrac{6}{15} = \\dfrac{11}{15}$, soit à la **$11^{\\text{e}}$ graduation**.',
      agregNote:
        'La demi-droite graduée donne un sens concret à la mise au même dénominateur : partager l’unité en $15$ sous-intervalles rend simultanément lisibles les tiers ($5/15$) et les cinquièmes ($3/15$).'
    },
    {
      id: 'ex-6e-3-1',
      level: '6e',
      chapterId: '6e-3',
      title: 'Proportionnalité, passage à l’unité et remise en pourcentage',
      difficulty: 1,
      duration: '12 min',
      tags: ['Proportionnalité', 'Pourcentages', 'Coefficient'],
      statement:
        '1. Pour préparer $6$ crêpes, il faut $150\\text{ g}$ de farine et $30\\text{ cL}$ de lait. Les quantités étant proportionnelles au nombre de crêpes, quelle masse de farine et quel volume de lait faut-il pour $15$ crêpes ?\n\n' +
        '2. Un vélo affiché à $240\\text{ euros}$ bénéficie d’une remise de $15\\,\\%$ pendant les soldes. Calculer le montant de la remise puis le nouveau prix du vélo.',
      hints: [
        'Pour $15$ crêpes, on peut passer par l’unité ($1$ crêpe), ou remarquer que $15 = 6 + 6 + 3$ (deux fois la recette plus une demi-recette) !',
        'Prendre $15\\,\\%$ de $240$, c’est calculer $\\dfrac{15}{100} \\times 240$ (ou mentalement $10\\,\\% + 5\\,\\%$).'
      ],
      solution:
        '**1. Recette pour $15$ crêpes**\n\n' +
        'Déterminons les quantités pour $1$ crêpe (passage à l’unité) :\n' +
        '- Farine par crêpe : $150 \\div 6 = 25\\text{ g}$. Pour $15$ crêpes : $25 \\times 15 = 375\\text{ g}$.\n' +
        '- Lait par crêpe : $30 \\div 6 = 5\\text{ cL}$. Pour $15$ crêpes : $5 \\times 15 = 75\\text{ cL}$.\n' +
        '*(Vérification par linéarité : $15 = 2{,}5 \\times 6$, et $2{,}5 \\times 150 = 375\\text{ g}$, $2{,}5 \\times 30 = 75\\text{ cL}$.)*\n\n' +
        '**2. Prix soldé du vélo**\n\n' +
        'Calculons le montant de la remise :\n' +
        '$$\n' +
        '\\frac{15}{100} \\times 240 = 0{,}15 \\times 240 = 36\\text{ euros}.\n' +
        '$$\n' +
        '*(Mentalement : $10\\,\\%$ de $240$ vaut $24\\text{ euros}$, $5\\,\\%$ vaut la moitié soit $12\\text{ euros}$, et $24 + 12 = 36\\text{ euros}$.)*\n' +
        'Le nouveau prix du vélo est donc :\n' +
        '$$\n' +
        '240 - 36 = 204\\text{ euros}.\n' +
        '$$',
      agregNote:
        'La décomposition mentale $15\\,\\% = 10\\,\\% + 5\\,\\%$ (moitié de $10\\,\\%$) est un automatisme précieux pour vérifier instantanément tout calcul de pourcentage sans calculatrice.'
    },
    {
      id: 'ex-6e-3-2',
      level: '6e',
      chapterId: '6e-3',
      title: 'Échelle d’une carte IGN et piège des deux pourcentages successifs',
      difficulty: 3,
      duration: '18 min',
      tags: ['Échelles', 'Pourcentages', 'Piège classique'],
      statement:
        '1. Une carte topographique est à l’échelle $\\dfrac{1}{25\\,000}$.\n' +
        'a) Sur cette carte, un sentier mesure $14{,}4\\text{ cm}$. Quelle est sa longueur réelle en kilomètres ?\n' +
        'b) Quelle distance sur la carte sépare deux sommets distants en réalité de $4{,}25\\text{ km}$ ?\n\n' +
        '2. Un manteau coûte $80\\text{ euros}$. Son prix augmente d’abord de $20\\,\\%$ en hiver, puis diminue de $20\\,\\%$ au printemps.\n' +
        'Retrouve-t-il son prix initial de $80\\text{ euros}$ ? Justifier par un calcul précis.',
      hints: [
        'Une échelle $\\dfrac{1}{25\\,000}$ signifie que $1\\text{ cm}$ sur la carte représente $25\\,000\\text{ cm}$ en réalité, soit $250\\text{ m}$ (ou $0{,}25\\text{ km}$).',
        'Pour la question 2, calculer d’abord le prix après la hausse de $20\\,\\%$, puis appliquer la baisse de $20\\,\\%$ sur ce **nouveau** prix (et non sur $80\\text{ euros}$ !).'
      ],
      solution:
        '**1. Calculs d’échelle ($1/25\\,000$)**\n\n' +
        'Rappelons que $1\\text{ km} = 100\\,000\\text{ cm}$ et que $25\\,000\\text{ cm} = 250\\text{ m} = 0{,}25\\text{ km}$.\n' +
        'a) Longueur réelle du sentier :\n' +
        '$$\n' +
        '14{,}4 \\times 25\\,000\\text{ cm} = 360\\,000\\text{ cm} = 3\\,600\\text{ m} = 3{,}6\\text{ km}.\n' +
        '$$\n' +
        'b) Distance sur la carte pour $4{,}25\\text{ km} = 425\\,000\\text{ cm}$ :\n' +
        '$$\n' +
        '425\\,000 \\div 25\\,000 = 425 \\div 25 = 17\\text{ cm}.\n' +
        '$$\n\n' +
        '**2. Hausse de $20\\,\\%$ suivie d’une baisse de $20\\,\\%$**\n\n' +
        '- *Étape 1 (hausse de $20\\,\\%$) :* l’augmentation vaut $\\dfrac{20}{100} \\times 80 = 16\\text{ euros}$. Le prix d’hiver est donc $80 + 16 = 96\\text{ euros}$.\n' +
        '- *Étape 2 (baisse de $20\\,\\%$ sur le nouveau prix) :* la réduction s’applique à $96\\text{ euros}$ et vaut $\\dfrac{20}{100} \\times 96 = 19{,}20\\text{ euros}$. Le prix de printemps est donc :\n' +
        '$$\n' +
        '96 - 19{,}20 = 76{,}80\\text{ euros}.\n' +
        '$$\n' +
        'Non, le manteau **ne retrouve pas** son prix initial : il a globalement baissé de $3{,}20\\text{ euros}$ (soit une baisse nette de $4\\,\\%$), car la baisse de $20\\,\\%$ s’est appliquée à un prix plus élevé ($96\\text{ euros}$) que la hausse ($80\\text{ euros}$).',
      agregNote:
        'Ce piège des « $+20\\,\\%$ puis $-20\\,\\%$ » traverse tout le secondaire jusqu’en Seconde et Terminale : les pourcentages ne s’additionnent jamais, ce sont les coefficients multiplicateurs qui se multiplient ($1{,}2 \\times 0{,}8 = 0{,}96$, soit $-4\\,\\%$).'
    },
    {
      id: 'ex-6e-4-1',
      level: '6e',
      chapterId: '6e-4',
      title: 'Droites parallèles et perpendiculaires, médiatrice et angles',
      difficulty: 2,
      duration: '15 min',
      tags: ['Géométrie plane', 'Médiatrice', 'Angles'],
      statement:
        'On considère trois droites $(d_1)$, $(d_2)$ et $(d_3)$ telles que $(d_1) \\perp (d_3)$ et $(d_2) \\perp (d_3)$.\n' +
        '1. Que peut-on dire des droites $(d_1)$ et $(d_2)$ ? Citer la propriété exacte du cours.\n\n' +
        '2. Soit un segment $[AB]$ de longueur $8\\text{ cm}$ et $(\\Delta)$ sa médiatrice, qui coupe $[AB]$ en $I$. On place un point $M$ sur $(\\Delta)$ tel que $MA = 5\\text{ cm}$.\n' +
        'Que valent les longueurs $IA$ et $MB$ ? Justifier chaque réponse.\n\n' +
        '3. Trois points $E$, $O$, $F$ sont alignés dans cet ordre. Une demi-droite $[OG)$ forme avec $[OE)$ un angle $\\widehat{EOG} = 58^\\circ$. Calculer la mesure de l’angle $\\widehat{GOF}$ et préciser sa nature (aigu, droit, obtus).',
      hints: [
        'Rappeler la propriété : « Si deux droites sont perpendiculaires à une même troisième droite, alors... ».',
        'Tout point de la médiatrice d’un segment est équidistant de ses extrémités. Deux angles adjacents formant un angle plat sont supplémentaires (somme égale à $180^\\circ$).'
      ],
      solution:
        '**1. Position relative de $(d_1)$ et $(d_2)$**\n\n' +
        'On sait que $(d_1) \\perp (d_3)$ et $(d_2) \\perp (d_3)$.\n' +
        '*Propriété :* « Si deux droites sont perpendiculaires à une même troisième droite, alors elles sont parallèles entre elles. »\n' +
        'On en déduit que **$(d_1) \\parallel (d_2)$**.\n\n' +
        '**2. Propriétés de la médiatrice $(\\Delta)$**\n\n' +
        '- Par définition, la médiatrice d’un segment est la droite perpendiculaire à ce segment passant par son milieu. Donc $I$ est le milieu de $[AB]$, d’où :\n' +
        '$$\n' +
        'IA = \\frac{AB}{2} = \\frac{8}{2} = 4\\text{ cm}.\n' +
        '$$\n' +
        '- *Propriété :* « Tout point appartenant à la médiatrice d’un segment est équidistant des extrémités de ce segment. » Comme $M \\in (\\Delta)$, on a **$MB = MA = 5\\text{ cm}$**.\n\n' +
        '**3. Calcul de l’angle $\\widehat{GOF}$**\n\n' +
        'Les points $E$, $O$, $F$ étant alignés dans cet ordre, l’angle $\\widehat{EOF}$ est un angle plat, donc $\\widehat{EOF} = 180^\\circ$. Les angles $\\widehat{EOG}$ et $\\widehat{GOF}$ étant adjacents et supplémentaires :\n' +
        '$$\n' +
        '\\widehat{GOF} = 180^\\circ - \\widehat{EOG} = 180^\\circ - 58^\\circ = 122^\\circ.\n' +
        '$$\n' +
        'Comme $90^\\circ < 122^\\circ < 180^\\circ$, l’angle $\\widehat{GOF}$ est un **angle obtus**.',
      agregNote:
        'Dès la 6e, adoptez la structure démonstrative en trois temps exigée jusqu’au Bac : **On sait que** (données) $\\to$ **Or** (propriété du cours citée précisément) $\\to$ **Donc** (conclusion).'
    },
    {
      id: 'ex-6e-5-1',
      level: '6e',
      chapterId: '6e-5',
      title: 'Aire d’une figure composée et volume d’un aquarium en litres',
      difficulty: 2,
      duration: '15 min',
      tags: ['Aires', 'Volumes', 'Conversions'],
      statement:
        '1. Une terrasse est composée de trois parties accolées sans recouvrement :\n' +
        '- un rectangle de longueur $8\\text{ m}$ et de largeur $6\\text{ m}$ ;\n' +
        '- un triangle rectangle dont les côtés de l’angle droit mesurent $6\\text{ m}$ et $4\\text{ m}$ ;\n' +
        '- un demi-disque de diamètre $6\\text{ m}$.\n' +
        'Calculer l’aire exacte de cette terrasse en $\\text{m}^2$, puis sa valeur arrondie au dixième de $\\text{m}^2$ (prendre $\\pi \\approx 3{,}1416$).\n\n' +
        '2. Un aquarium en forme de pavé droit mesure $50\\text{ cm}$ de long, $30\\text{ cm}$ de large et $40\\text{ cm}$ de haut.\n' +
        'Calculer son volume en $\\text{cm}^3$, puis en litres (on rappelle que $1\\text{ L} = 1\\text{ dm}^3 = 1\\,000\\text{ cm}^3$). S’il est rempli aux $\\dfrac{3}{4}$ de sa hauteur, combien de litres d’eau contient-il ?',
      hints: [
        'Pour le demi-disque de diamètre $6\\text{ m}$, attention : le rayon vaut $R = 3\\text{ m}$, et son aire vaut $\\dfrac{1}{2} \\times \\pi \\times R^2$ !',
        'Volume d’un pavé droit : $\\mathcal{V} = L \\times \\ell \\times h$. Pour passer des $\\text{cm}^3$ aux $\\text{dm}^3$ (litres), on divise par $1\\,000$.'
      ],
      solution:
        '**1. Aire totale de la terrasse**\n\n' +
        '- Aire du rectangle : $\\mathcal{A}_1 = 8 \\times 6 = 48\\text{ m}^2$.\n' +
        '- Aire du triangle rectangle : $\\mathcal{A}_2 = \\dfrac{6 \\times 4}{2} = 12\\text{ m}^2$.\n' +
        '- Aire du demi-disque de rayon $R = \\dfrac{6}{2} = 3\\text{ m}$ :\n' +
        '$$\n' +
        '\\mathcal{A}_3 = \\frac{\\pi \\times R^2}{2} = \\frac{\\pi \\times 3^2}{2} = 4{,}5\\pi\\text{ m}^2.\n' +
        '$$\n' +
        'L’aire exacte de la terrasse vaut donc :\n' +
        '$$\n' +
        '\\mathcal{A} = 48 + 12 + 4{,}5\\pi = (60 + 4{,}5\\pi)\\text{ m}^2.\n' +
        '$$\n' +
        'Comme $4{,}5 \\times 3{,}1416 \\approx 14{,}137$, l’aire arrondie au dixième vaut **$74{,}1\\text{ m}^2$**.\n\n' +
        '**2. Volume de l’aquarium**\n\n' +
        '- Volume total :\n' +
        '$$\n' +
        '\\mathcal{V} = 50 \\times 30 \\times 40 = 60\\,000\\text{ cm}^3.\n' +
        '$$\n' +
        'En convertissant en litres ($1\\text{ L} = 1\\,000\\text{ cm}^3$), on obtient $\\mathcal{V} = 60\\text{ L}$.\n' +
        '- Rempli aux $\\dfrac{3}{4}$ de sa hauteur, il contient :\n' +
        '$$\n' +
        '\\frac{3}{4} \\times 60 = 3 \\times 15 = 45\\text{ L}.\n' +
        '$$',
      agregNote:
        'Conservez toujours la valeur **exacte** avec $\\pi$ jusqu’à la toute dernière ligne avant d’arrondir : c’est une exigence stricte au Brevet et au Bac pour éviter les erreurs d’arrondis intermédiaires.'
    },

    // =========================================================================
    // CINQUIÈME (5e) — 10 exercices (5e-1 à 5e-6)
    // =========================================================================
    {
      id: 'ex-5e-1-1',
      level: '5e',
      chapterId: '5e-1',
      title: 'Sommes algébriques de nombres relatifs et variations de température',
      difficulty: 1,
      duration: '12 min',
      tags: ['Relatifs', 'Somme algébrique', 'Ordre'],
      statement:
        '1. Ranger dans l’ordre croissant les nombres relatifs suivants :\n' +
        '$$\n' +
        '-3{,}4\\;;\\quad 2{,}1\\;;\\quad -3{,}08\\;;\\quad 0\\;;\\quad -4\\;;\\quad -3{,}45.\n' +
        '$$\n\n' +
        '2. Calculer en simplifiant d’abord l’écriture (suppression des parenthèses) :\n' +
        '- $A = (-7) + (+12) - (-5) - (+9) + (-3)$\n' +
        '- $B = -14{,}5 + 8{,}2 - (-6{,}3) - 11{,}4$\n\n' +
        '3. À $6\\text{ h}$, le thermomètre d’un refuge de montagne affiche $-8{,}5^\\circ\\text{C}$. À midi, la température a monté de $11{,}2^\\circ\\text{C}$, puis à $22\\text{ h}$ elle a chuté de $7{,}9^\\circ\\text{C}$. Quelle température fait-il à $22\\text{ h}$ ?',
      hints: [
        'Pour ranger des nombres négatifs, attention : plus la distance à zéro est grande, plus le nombre est petit ($-3{,}45 < -3{,}40 < -3{,}08$).',
        'Règle d’or : soustraire un nombre relatif revient à ajouter son opposé : $-(-a) = +a$ et $-(+a) = -a$.'
      ],
      solution:
        '**1. Rangement dans l’ordre croissant**\n\n' +
        '$$\n' +
        '-4 < -3{,}45 < -3{,}4 < -3{,}08 < 0 < 2{,}1.\n' +
        '$$\n\n' +
        '**2. Calculs de sommes algébriques**\n\n' +
        '- Pour $A$, on supprime les parenthèses puis on regroupe positifs et négatifs :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'A &= -7 + 12 + 5 - 9 - 3 \\\\\n' +
        '&= (12 + 5) - (7 + 9 + 3) \\\\\n' +
        '&= 17 - 19 = -2.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '- Pour $B$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'B &= -14{,}5 + 8{,}2 + 6{,}3 - 11{,}4 \\\\\n' +
        '&= (8{,}2 + 6{,}3) - (14{,}5 + 11{,}4) \\\\\n' +
        '&= 14{,}5 - 25{,}9 = -11{,}4.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '*(Astuce : $8{,}2 + 6{,}3 = 14{,}5$ s’annule immédiatement avec $-14{,}5$, laissant $-11{,}4$ !)*\n\n' +
        '**3. Évolution de la température**\n\n' +
        'La température à $22\\text{ h}$ est :\n' +
        '$$\n' +
        '-8{,}5 + 11{,}2 - 7{,}9 = 2{,}7 - 7{,}9 = -5{,}2^\\circ\\text{C}.\n' +
        '$$\n' +
        'À $22\\text{ h}$, il fait donc **$-5{,}2^\\circ\\text{C}$**.',
      agregNote:
        'Regrouper séparément les termes positifs et négatifs (ou repérer des sommes opposées comme $-14{,}5 + 8{,}2 + 6{,}3 = 0$) est la meilleure garantie contre les fautes de signe.'
    },
    {
      id: 'ex-5e-1-2',
      level: '5e',
      chapterId: '5e-1',
      title: 'Repérage dans le plan et quadrilatère symétrique',
      difficulty: 2,
      duration: '15 min',
      tags: ['Repérage', 'Coordonnées', 'Symétrie'],
      statement:
        'Dans un repère orthogonal du plan d’origine $O(0\\,;\\, 0)$, on place les points $A(-3\\,;\\, 2)$ et $B(4\\,;\\, 2)$.\n\n' +
        '1. Calculer la longueur $AB$ en unités du repère.\n\n' +
        '2. On place le point $C$ symétrique de $B$ par rapport à l’axe des abscisses, et le point $D$ symétrique de $A$ par rapport à l’axe des abscisses.\n' +
        'Donner les coordonnées des points $C$ et $D$.\n\n' +
        '3. Quelle est la nature exacte du quadrilatère $ABCD$ ? Calculer son périmètre et son aire (en unités d’aire).\n\n' +
        '4. Donner les coordonnées du point $E$, symétrique de $A$ par rapport à l’origine $O$.',
      hints: [
        'La distance entre deux points de même ordonnée est la différence entre la plus grande abscisse et la plus petite : $x_B - x_A$.',
        'La symétrie par rapport à l’axe des abscisses conserve l’abscisse et change l’ordonnée en son opposé ; la symétrie par rapport à l’origine $O$ change les deux coordonnées en leurs opposés.'
      ],
      solution:
        '**1. Longueur $AB$**\n\n' +
        'Les points $A(-3\\,;\\, 2)$ et $B(4\\,;\\, 2)$ ont la même ordonnée ($y = 2$). La distance $AB$ vaut :\n' +
        '$$\n' +
        'AB = x_B - x_A = 4 - (-3) = 4 + 3 = 7\\text{ unités}.\n' +
        '$$\n\n' +
        '**2. Coordonnées de $C$ et $D$**\n\n' +
        'Par symétrie par rapport à l’axe des abscisses, l’abscisse est conservée et l’ordonnée est changée en son opposé :\n' +
        '$$\n' +
        'C(4\\,;\\, -2) \\qquad \\text{et} \\qquad D(-3\\,;\\, -2).\n' +
        '$$\n\n' +
        '**3. Nature, périmètre et aire de $ABCD$**\n\n' +
        '- Les côtés $[AB]$ et $[CD]$ sont horizontaux (ordonnées constantes $2$ et $-2$) et de même longueur $7$.\n' +
        '- Les côtés $[BC]$ et $[AD]$ sont verticaux (abscisses constantes $4$ et $-3$) et de même longueur $BC = 2 - (-2) = 4$.\n' +
        '- Le repère étant orthogonal, les côtés horizontaux et verticaux sont perpendiculaires.\n' +
        'Le quadrilatère $ABCD$ possède quatre angles droits : c’est un **rectangle** de longueur $7$ et de largeur $4$.\n' +
        '- Périmètre : $\\mathcal{P} = 2 \\times (7 + 4) = 22\\text{ unités}$.\n' +
        '- Aire : $\\mathcal{A} = 7 \\times 4 = 28\\text{ unités d’aire}$.\n\n' +
        '**4. Coordonnées de $E$**\n\n' +
        'Le symétrique de $A(-3\\,;\\, 2)$ par rapport à l’origine $O$ a pour coordonnées opposées : **$E(3\\,;\\, -2)$**.',
      agregNote:
        'Retenez bien que la longueur d’un segment horizontal vaut $x_{\\text{droite}} - x_{\\text{gauche}}$ : ici $4 - (-3) = 7$, et non $4 - 3 = 1$ !'
    },
    {
      id: 'ex-5e-2-1',
      level: '5e',
      chapterId: '5e-2',
      title: 'Simple distributivité, réduction et test d’égalité',
      difficulty: 1,
      duration: '12 min',
      tags: ['Calcul littéral', 'Distributivité', 'Test d’égalité'],
      statement:
        '1. Développer et réduire les expressions suivantes :\n' +
        '- $A = 4(2x + 3) + 5(x - 1)$\n' +
        '- $B = 3(x + 6) + 2(4x - 5) - 7x$\n\n' +
        '2. Factoriser les expressions suivantes en mettant un facteur commun en évidence :\n' +
        '- $C = 14x + 21$\n' +
        '- $D = 6x^2 - 15x$\n\n' +
        '3. Tester si l’égalité $5x - 2 = 2x + 7$ est vraie pour $x = 2$, puis pour $x = 3$.',
      hints: [
        'Pour développer $k(a + b) = ka + kb$, bien multiplier $k$ par **chacun** des deux termes entre parenthèses.',
        'Pour tester une égalité, calculer séparément le membre de gauche et le membre de droite — ne jamais écrire le signe « $=$ » entre les deux avant d’avoir conclu !'
      ],
      solution:
        '**1. Développements et réductions**\n\n' +
        '- $A = 4 \\times 2x + 4 \\times 3 + 5 \\times x - 5 \\times 1 = 8x + 12 + 5x - 5 = 13x + 7$.\n' +
        '- $B = 3x + 18 + 8x - 10 - 7x = (3 + 8 - 7)x + (18 - 10) = 4x + 8$.\n\n' +
        '**2. Factorisations**\n\n' +
        '- $C = 7 \\times 2x + 7 \\times 3 = 7(2x + 3)$.\n' +
        '- $D = 3x \\times 2x - 3x \\times 5 = 3x(2x - 5)$.\n\n' +
        '**3. Tests d’égalité pour $5x - 2 = 2x + 7$**\n\n' +
        '- *Pour $x = 2$ :*\n' +
        '  - Membre de gauche : $5 \\times 2 - 2 = 10 - 2 = 8$.\n' +
        '  - Membre de droite : $2 \\times 2 + 7 = 4 + 7 = 11$.\n' +
        '  Comme $8 \\neq 11$, l’égalité est **fausse** pour $x = 2$.\n' +
        '- *Pour $x = 3$ :*\n' +
        '  - Membre de gauche : $5 \\times 3 - 2 = 15 - 2 = 13$.\n' +
        '  - Membre de droite : $2 \\times 3 + 7 = 6 + 7 = 13$.\n' +
        '  Les deux membres étant égaux à $13$, l’égalité est **vraie** pour $x = 3$.',
      agregNote:
        'Exiger deux calculs **séparés** (membre de gauche d’une part, membre de droite d’autre part) lors d’un test d’égalité est une règle d’or de rédaction : écrire $5 \\times 2 - 2 = 2 \\times 2 + 7$ reviendrait à affirmer $8 = 11$ !'
    },
    {
      id: 'ex-5e-2-2',
      level: '5e',
      chapterId: '5e-2',
      title: 'Programme de calcul : de la conjecture à la preuve littérale',
      difficulty: 3,
      duration: '18 min',
      tags: ['Programme de calcul', 'Calcul littéral', 'Démonstration'],
      statement:
        'On considère le programme de calcul suivant :\n' +
        '- Choisir un nombre ;\n' +
        '- Ajouter $4$ à ce nombre ;\n' +
        '- Multiplier le résultat par $5$ ;\n' +
        '- Soustraire $20$ au résultat ;\n' +
        '- Ajouter le triple du nombre de départ.\n\n' +
        '1. Tester ce programme en choisissant $3$, puis $10$, puis $-2$.\n\n' +
        '2. Quelle conjecture peut-on formuler sur le lien entre le nombre de départ et le résultat final ?\n\n' +
        '3. Démontrer cette conjecture pour **n’importe quel nombre** $x$ à l’aide du calcul littéral.\n\n' +
        '4. Quel nombre faut-il choisir au départ pour obtenir $52$ comme résultat final ?',
      hints: [
        'Traduire le programme en une expression en fonction de $x$ : ne pas oublier les parenthèses autour de $x + 4$ avant de multiplier par $5$ !',
        'Une fois l’expression développée et réduite sous la forme $ax$, trouver le nombre de départ pour obtenir $52$ revient à une simple division.'
      ],
      solution:
        '**1. Essais numériques**\n\n' +
        '- Avec $3$ : $3 \\xrightarrow{+4} 7 \\xrightarrow{\\times 5} 35 \\xrightarrow{-20} 15 \\xrightarrow{+3\\times 3} 15 + 9 = 24$.\n' +
        '- Avec $10$ : $10 \\xrightarrow{+4} 14 \\xrightarrow{\\times 5} 70 \\xrightarrow{-20} 50 \\xrightarrow{+3\\times 10} 50 + 30 = 80$.\n' +
        '- Avec $-2$ : $-2 \\xrightarrow{+4} 2 \\xrightarrow{\\times 5} 10 \\xrightarrow{-20} -10 \\xrightarrow{+3\\times(-2)} -10 - 6 = -16$.\n\n' +
        '**2. Conjecture**\n\n' +
        'On observe que $24 = 8 \\times 3$, $80 = 8 \\times 10$ et $-16 = 8 \\times (-2)$. On conjecture que le programme renvoie toujours **huit fois le nombre de départ**.\n\n' +
        '**3. Démonstration générale**\n\n' +
        'Soit $x$ un nombre quelconque choisi au départ. Les étapes successives donnent :\n' +
        '$$\n' +
        'R(x) = 5(x + 4) - 20 + 3x.\n' +
        '$$\n' +
        'Développons et réduisons :\n' +
        '$$\n' +
        'R(x) = 5x + 20 - 20 + 3x = 8x.\n' +
        '$$\n' +
        'La conjecture est donc rigoureusement démontrée pour tout nombre $x$ : le résultat vaut toujours $8x$.\n\n' +
        '**4. Nombre de départ pour obtenir $52$**\n\n' +
        'On cherche $x$ tel que $8x = 52$, soit :\n' +
        '$$\n' +
        'x = \\frac{52}{8} = 6{,}5.\n' +
        '$$\n' +
        'Il faut donc choisir **$6{,}5$** au départ.',
      agregNote:
        'Cet exercice illustre la puissance du calcul littéral : vérifier une propriété sur trois ou mille exemples ne suffit jamais à la prouver, tandis que trois lignes d’algèbre établissent la vérité pour une infinité de nombres.'
    },
    {
      id: 'ex-5e-3-1',
      level: '5e',
      chapterId: '5e-3',
      title: 'Comparaison, addition et soustraction de fractions',
      difficulty: 2,
      duration: '15 min',
      tags: ['Fractions', 'Dénominateur commun', 'Calcul'],
      statement:
        '1. Comparer les fractions $\\dfrac{5}{6}$ et $\\dfrac{7}{9}$, puis comparer $\\dfrac{11}{12}$ et $\\dfrac{17}{18}$.\n\n' +
        '2. Calculer et donner le résultat sous forme de fraction irréductible :\n' +
        '- $A = \\dfrac{5}{6} - \\dfrac{3}{4} + \\dfrac{7}{12}$\n' +
        '- $B = 2 - \\dfrac{5}{8} - \\dfrac{3}{4}$\n' +
        '- $C = \\dfrac{7}{15} + \\dfrac{4}{5} - \\dfrac{2}{3}$',
      hints: [
        'Pour comparer ou additionner deux fractions, chercher le plus petit multiple commun aux dénominateurs (par exemple $18$ pour $6$ et $9$, et $12$ pour $6, 4, 12$).',
        'Pour $B$, écrire l’entier $2$ sous la forme $\\dfrac{16}{8}$ !'
      ],
      solution:
        '**1. Comparaisons**\n\n' +
        '- Mise au dénominateur $18$ : $\\dfrac{5}{6} = \\dfrac{15}{18}$ et $\\dfrac{7}{9} = \\dfrac{14}{18}$. Comme $15 > 14$, on a **$\\dfrac{5}{6} > \\dfrac{7}{9}$**.\n' +
        '- Mise au dénominateur $36$ : $\\dfrac{11}{12} = \\dfrac{33}{36}$ et $\\dfrac{17}{18} = \\dfrac{34}{36}$. Comme $33 < 34$, on a **$\\dfrac{11}{12} < \\dfrac{17}{18}$**.\n\n' +
        '**2. Additions et soustractions**\n\n' +
        '- Pour $A$ (dénominateur commun $12$) :\n' +
        '$$\n' +
        'A = \\frac{10}{12} - \\frac{9}{12} + \\frac{7}{12} = \\frac{10 - 9 + 7}{12} = \\frac{8}{12} = \\frac{2}{3}.\n' +
        '$$\n\n' +
        '- Pour $B$ (dénominateur commun $8$) :\n' +
        '$$\n' +
        'B = \\frac{16}{8} - \\frac{5}{8} - \\frac{6}{8} = \\frac{16 - 5 - 6}{8} = \\frac{5}{8}.\n' +
        '$$\n\n' +
        '- Pour $C$ (dénominateur commun $15$) :\n' +
        '$$\n' +
        'C = \\frac{7}{15} + \\frac{12}{15} - \\frac{10}{15} = \\frac{7 + 12 - 10}{15} = \\frac{9}{15} = \\frac{3}{5}.\n' +
        '$$',
      agregNote:
        'On peut aussi comparer $\\frac{11}{12}$ et $\\frac{17}{18}$ mentalement par leur écart à $1$ : $1 - \\frac{11}{12} = \\frac{1}{12}$ et $1 - \\frac{17}{18} = \\frac{1}{18} < \\frac{1}{12}$, donc $\\frac{17}{18}$ est plus proche de $1$ que $\\frac{11}{12}$ !'
    },
    {
      id: 'ex-5e-3-2',
      level: '5e',
      chapterId: '5e-3',
      title: 'Partage d’une somme en fractions et retour au total',
      difficulty: 3,
      duration: '18 min',
      tags: ['Fractions', 'Problème', 'Proportionnalité'],
      statement:
        'Trois associés, Alice, Bruno et Chloé, se partagent les bénéfices annuels de leur librairie :\n' +
        '- Alice reçoit les $\\dfrac{2}{5}$ du bénéfice total ;\n' +
        '- Bruno reçoit le tiers ($\\dfrac{1}{3}$) du bénéfice total ;\n' +
        '- Chloé reçoit le reste.\n\n' +
        '1. Quelle fraction du bénéfice total revient à Chloé ?\n\n' +
        '2. Sachant que la part de Chloé s’élève à $3\\,600\\text{ euros}$, calculer le montant total du bénéfice annuel, puis les parts respectives d’Alice et de Bruno.',
      hints: [
        'Additionner les parts d’Alice et de Bruno sur le dénominateur $15$, puis soustraire le résultat à $1 = \\dfrac{15}{15}$.',
        'Si $\\dfrac{4}{15}$ du total représentent $3\\,600\\text{ euros}$, calculer d’abord ce que représente $\\dfrac{1}{15}$ du total (en divisant par $4$), puis multiplier par $15$ !'
      ],
      solution:
        '**1. Fraction revenant à Chloé**\n\n' +
        'La part cumulée d’Alice et Bruno vaut :\n' +
        '$$\n' +
        '\\frac{2}{5} + \\frac{1}{3} = \\frac{6}{15} + \\frac{5}{15} = \\frac{11}{15}.\n' +
        '$$\n' +
        'Il reste donc pour Chloé :\n' +
        '$$\n' +
        '1 - \\frac{11}{15} = \\frac{15}{15} - \\frac{11}{15} = \\frac{4}{15}.\n' +
        '$$\n' +
        'Chloé reçoit les **$\\dfrac{4}{15}$** du bénéfice total.\n\n' +
        '**2. Montant total et parts d’Alice et Bruno**\n\n' +
        'Puisque $\\dfrac{4}{15}$ du bénéfice valent $3\\,600\\text{ euros}$, un quinzième ($\\dfrac{1}{15}$) du bénéfice vaut :\n' +
        '$$\n' +
        '3\\,600 \\div 4 = 900\\text{ euros}.\n' +
        '$$\n' +
        'Le bénéfice total ($\\dfrac{15}{15}$) s’élève donc à :\n' +
        '$$\n' +
        '15 \\times 900 = 13\\,500\\text{ euros}.\n' +
        '$$\n' +
        'On en déduit les parts des deux autres associés :\n' +
        '- Alice ($\\dfrac{6}{15}$) : $6 \\times 900 = 5\\,400\\text{ euros}$ (soit $\\dfrac{2}{5} \\times 13\\,500 = 5\\,400\\text{ euros}$) ;\n' +
        '- Bruno ($\\dfrac{5}{15}$) : $5 \\times 900 = 4\\,500\\text{ euros}$ (soit $\\dfrac{1}{3} \\times 13\\,500 = 4\\,500\\text{ euros}$).\n\n' +
        '*(Vérification : $5\\,400 + 4\\,500 + 3\\,600 = 13\\,500\\text{ euros}$.)*',
      agregNote:
        'La méthode de « la valeur d’une part » ($\\frac{1}{15} \\to 900\\text{ euros}$) prépare directement la division par une fraction vue en 4e : $3\\,600 \\div \\frac{4}{15} = 3\\,600 \\times \\frac{15}{4} = 13\\,500$.'
    },
    {
      id: 'ex-5e-4-1',
      level: '5e',
      chapterId: '5e-4',
      title: 'Symétrie centrale et démonstration d’un losange',
      difficulty: 2,
      duration: '15 min',
      tags: ['Symétrie centrale', 'Parallélogramme', 'Losange'],
      statement:
        'Soit $ABC$ un triangle isocèle en $A$ tel que $AB = AC = 6\\text{ cm}$ et $BC = 5\\text{ cm}$.\n' +
        'On note $I$ le milieu du côté $[BC]$, et $D$ le symétrique du point $A$ par rapport au point $I$.\n\n' +
        '1. Démontrer que le quadrilatère $ABDC$ est un parallélogramme.\n\n' +
        '2. Démontrer ensuite que $ABDC$ est un losange.\n\n' +
        '3. Que peut-on en déduire sur les droites $(AD)$ et $(BC)$ ?',
      hints: [
        'Utiliser la caractérisation du parallélogramme par ses diagonales : si un quadrilatère a ses diagonales qui se coupent en leur milieu, alors c’est un parallélogramme.',
        'Un parallélogramme qui a deux côtés consécutifs de même longueur est un losange !'
      ],
      solution:
        '**1. $ABDC$ est un parallélogramme**\n\n' +
        '- *On sait que* $I$ est le milieu de $[BC]$ (par hypothèse) et que $D$ est le symétrique de $A$ par rapport à $I$, donc $I$ est également le milieu de $[AD]$.\n' +
        '- *Or* les segments $[AD]$ et $[BC]$ sont les diagonales du quadrilatère $ABDC$, et si un quadrilatère a ses diagonales qui se coupent en leur milieu, alors c’est un parallélogramme.\n' +
        '- *Donc* **$ABDC$ est un parallélogramme**.\n\n' +
        '**2. $ABDC$ est un losange**\n\n' +
        '- *On sait que* $ABDC$ est un parallélogramme et que $AB = AC = 6\\text{ cm}$ (triangle $ABC$ isocèle en $A$).\n' +
        '- *Or* $[AB]$ et $[AC]$ sont deux côtés consécutifs de $ABDC$, et si un parallélogramme possède deux côtés consécutifs de même longueur, alors c’est un losange.\n' +
        '- *Donc* **$ABDC$ est un losange**.\n\n' +
        '**3. Position des droites $(AD)$ et $(BC)$**\n\n' +
        '- *Or* dans un losange, les diagonales sont perpendiculaires.\n' +
        '- *Donc* **$(AD) \\perp (BC)$** (on retrouve ainsi que dans un triangle isocèle, la médiane issue du sommet principal est aussi hauteur !).',
      agregNote:
        'Attention à l’ordre des lettres : le quadrilatère s’appelle $ABDC$ (et non $ABCD$ !) car ses diagonales sont $[AD]$ et $[BC]$. Toujours faire un schéma à main levée codé avant de rédiger une démonstration.'
    },
    {
      id: 'ex-5e-4-2',
      level: '5e',
      chapterId: '5e-4',
      title: 'Diagonales et démonstration chaînée : du parallélogramme au carré',
      difficulty: 3,
      duration: '20 min',
      tags: ['Parallélogrammes particuliers', 'Rectangle', 'Carré'],
      statement:
        'On trace un cercle $\\mathcal{C}$ de centre $O$ et de rayon $4\\text{ cm}$.\n' +
        'On trace deux diamètres $[AC]$ et $[BD]$ de ce cercle qui sont perpendiculaires.\n\n' +
        '1. Démontrer en étapes rigoureuses que le quadrilatère $ABCD$ est un parallélogramme.\n\n' +
        '2. Démontrer que $ABCD$ est à la fois un rectangle et un losange, puis conclure sur sa nature exacte.\n\n' +
        '3. Calculer l’aire exacte du quadrilatère $ABCD$ en $\\text{cm}^2$ sans connaître la longueur du côté $AB$.',
      hints: [
        'Les diamètres d’un même cercle ont pour milieu commun le centre $O$ et ont tous la même longueur $2R = 8\\text{ cm}$.',
        'Pour l’aire, découper le carré $ABCD$ le long de la diagonale $[AC]$ en deux triangles rectangles isocèles (ou utiliser la formule de l’aire d’un losange : $\\dfrac{d_1 \\times d_2}{2}$).'
      ],
      solution:
        '**1. $ABCD$ est un parallélogramme**\n\n' +
        'Les segments $[AC]$ et $[BD]$ étant deux diamètres du cercle $\\mathcal{C}$ de centre $O$, le point $O$ est le milieu commun des deux diagonales $[AC]$ et $[BD]$ du quadrilatère $ABCD$.\n' +
        'Or un quadrilatère dont les diagonales se coupent en leur milieu est un parallélogramme. Donc **$ABCD$ est un parallélogramme**.\n\n' +
        '**2. Nature exacte de $ABCD$**\n\n' +
        '- *Rectangle :* $[AC]$ et $[BD]$ sont deux diamètres d’un même cercle de rayon $4\\text{ cm}$, donc $AC = BD = 8\\text{ cm}$. Un parallélogramme dont les diagonales ont la même longueur est un **rectangle**.\n' +
        '- *Losange :* par hypothèse, les diagonales $[AC]$ et $[BD]$ sont perpendiculaires. Un parallélogramme dont les diagonales sont perpendiculaires est un **losange**.\n' +
        '- *Conclusion :* un quadrilatère qui est à la fois un rectangle et un losange est un **carré**.\n\n' +
        '**3. Calcul de l’aire de $ABCD$**\n\n' +
        'Le carré $ABCD$ est partagé par la diagonale $[AC]$ en deux triangles $ABC$ et $ADC$ de base $AC = 8\\text{ cm}$ et de hauteur respective $OB = 4\\text{ cm}$ et $OD = 4\\text{ cm}$ (car $(BD) \\perp (AC)$).\n' +
        'L’aire de $ABCD$ vaut donc :\n' +
        '$$\n' +
        '\\mathcal{A}_{ABCD} = \\frac{AC \\times OB}{2} + \\frac{AC \\times OD}{2} = \\frac{AC \\times BD}{2} = \\frac{8 \\times 8}{2} = 32\\text{ cm}^2.\n' +
        '$$',
      agregNote:
        'Cette aire de $32\\text{ cm}^2$ permet de deviner avant même la classe de 4e que le côté $AB$ vérifie $AB^2 = 32$ (soit $AB = \\sqrt{32} = 4\\sqrt{2}\\text{ cm} \\approx 5{,}66\\text{ cm}$) : un joli clin d’œil au futur théorème de Pythagore !'
    },
    {
      id: 'ex-5e-5-1',
      level: '5e',
      chapterId: '5e-5',
      title: 'Inégalité triangulaire, somme des angles et parallélisme',
      difficulty: 2,
      duration: '15 min',
      tags: ['Triangles', 'Inégalité triangulaire', 'Angles'],
      statement:
        '1. Peut-on construire un triangle de côtés $4{,}5\\text{ cm}$, $3{,}2\\text{ cm}$ et $8\\text{ cm}$ ? Et un triangle de côtés $5\\text{ cm}$, $7\\text{ cm}$ et $12\\text{ cm}$ ? Justifier chaque réponse avec précision.\n\n' +
        '2. On considère deux droites parallèles $(d_1)$ et $(d_2)$ coupées par une sécante $(AB)$ en $A \\in (d_1)$ et $B \\in (d_2)$, ainsi qu’un point $C \\in (d_2)$ tel que dans le triangle $ABC$, l’angle $\\widehat{BAC} = 64^\\circ$ et l’angle alterne-interne formé par $(d_1)$ et $(AC)$ (du côté extérieur au triangle) mesure $48^\\circ$.\n' +
        'Calculer la mesure de l’angle $\\widehat{ACB}$, puis celle de l’angle $\\widehat{ABC}$.',
      hints: [
        'Pour l’inégalité triangulaire, comparer toujours la plus grande longueur à la somme des deux autres : si elle est égale, les points sont alignés (triangle aplati).',
        'Deux droites parallèles coupées par une sécante forment des angles alternes-internes de même mesure ; puis utiliser que la somme des angles d’un triangle vaut $180^\\circ$.'
      ],
      solution:
        '**1. Constructibilité par l’inégalité triangulaire**\n\n' +
        '- *Cas 1 ($4{,}5\\text{ cm}$, $3{,}2\\text{ cm}$, $8\\text{ cm}$) :* le plus grand côté mesure $8\\text{ cm}$, tandis que la somme des deux autres vaut $4{,}5 + 3{,}2 = 7{,}7\\text{ cm}$. Comme $8 > 7{,}7$, l’inégalité triangulaire n’est pas vérifiée : le triangle **n’est pas constructible**.\n' +
        '- *Cas 2 ($5\\text{ cm}$, $7\\text{ cm}$, $12\\text{ cm}$) :* on a $5 + 7 = 12$. Il y a cas d’égalité dans l’inégalité triangulaire : les trois sommets sont **alignés** (le triangle est aplati, d’aire nulle).\n\n' +
        '**2. Calculs d’angles dans le triangle $ABC$**\n\n' +
        '- Les droites $(d_1)$ et $(d_2) = (BC)$ sont parallèles et coupées par la sécante $(AC)$. L’angle $\\widehat{ACB}$ et l’angle de $48^\\circ$ formé par $(d_1)$ et $(AC)$ sont **alternes-internes**, donc ils ont la même mesure :\n' +
        '$$\n' +
        '\\widehat{ACB} = 48^\\circ.\n' +
        '$$\n' +
        '- Dans le triangle $ABC$, la somme des mesures des trois angles vaut $180^\\circ$ :\n' +
        '$$\n' +
        '\\widehat{ABC} = 180^\\circ - \\left(\\widehat{BAC} + \\widehat{ACB}\\right) = 180^\\circ - (64^\\circ + 48^\\circ) = 180^\\circ - 112^\\circ = 68^\\circ.\n' +
        '$$',
      agregNote:
        'La propriété des angles alternes-internes est précisément l’outil qui permet de démontrer au programme de 5e que la somme des angles de tout triangle vaut $180^\\circ$, en traçant par un sommet la parallèle au côté opposé !'
    },
    {
      id: 'ex-5e-6-1',
      level: '5e',
      chapterId: '5e-6',
      title: 'Partage en ratio $2 : 3 : 5$, moyenne pondérée et volume d’un cylindre',
      difficulty: 2,
      duration: '15 min',
      tags: ['Ratio', 'Statistiques', 'Cylindre'],
      statement:
        '1. On partage une prime de $450\\text{ euros}$ entre trois employés selon le ratio $2 : 3 : 5$. Combien reçoit chacun ?\n\n' +
        '2. Voici les notes sur $20$ d’un élève ce trimestre, accompagnées de leurs coefficients :\n' +
        '- $12$ (coefficient $2$) ; $15$ (coefficient $3$) ; $18$ (coefficient $1$) ; $14$ (coefficient $4$).\n' +
        'Calculer sa moyenne pondérée.\n\n' +
        '3. Une gourde a la forme d’un cylindre de révolution de rayon $5\\text{ cm}$ et de hauteur $12\\text{ cm}$. Calculer son volume exact en $\\text{cm}^3$, puis sa contenance arrondie au millilitre près (on rappelle que $1\\text{ cm}^3 = 1\\text{ mL}$).',
      hints: [
        'Pour un partage en ratio $2 : 3 : 5$, calculer d’abord le nombre total de parts ($2 + 3 + 5 = 10$), puis la valeur d’une part.',
        'Moyenne pondérée : diviser la somme des produits (note $\\times$ coefficient) par la somme des coefficients. Volume d’un cylindre : $\\mathcal{V} = \\pi R^2 h$.'
      ],
      solution:
        '**1. Partage selon le ratio $2 : 3 : 5$**\n\n' +
        'Le nombre total de parts vaut $2 + 3 + 5 = 10$ parts. Chaque part vaut $450 \\div 10 = 45\\text{ euros}$.\n' +
        'Les trois employés reçoivent respectivement :\n' +
        '- $2 \\times 45 = 90\\text{ euros}$ ;\n' +
        '- $3 \\times 45 = 135\\text{ euros}$ ;\n' +
        '- $5 \\times 45 = 225\\text{ euros}$.\n' +
        '*(Vérification : $90 + 135 + 225 = 450\\text{ euros}$.)*\n\n' +
        '**2. Moyenne pondérée**\n\n' +
        'La somme des coefficients vaut $2 + 3 + 1 + 4 = 10$. La moyenne pondérée est :\n' +
        '$$\n' +
        '\\bar{x} = \\frac{12 \\times 2 + 15 \\times 3 + 18 \\times 1 + 14 \\times 4}{2 + 3 + 1 + 4} = \\frac{24 + 45 + 18 + 56}{10} = \\frac{143}{10} = 14{,}3.\n' +
        '$$\n' +
        'La moyenne pondérée de l’élève est **$14{,}3/20$**.\n\n' +
        '**3. Volume de la gourde cylindrique**\n\n' +
        '$$\n' +
        '\\mathcal{V} = \\pi \\times R^2 \\times h = \\pi \\times 5^2 \\times 12 = 300\\pi\\text{ cm}^3.\n' +
        '$$\n' +
        'Comme $300 \\times 3{,}14159\\dots \\approx 942{,}48$, la contenance arrondie au millilitre près vaut **$942\\text{ mL}$** (soit environ $0{,}94\\text{ L}$).',
      agregNote:
        'Vérifiez toujours que la moyenne obtenue est comprise entre la note minimale ($12$) et la note maximale ($18$) : cette vérification de bon sens débusque immédiatement un oubli dans la somme des coefficients au dénominateur.'
    },

    // =========================================================================
    // QUATRIÈME (4e) — 10 exercices (4e-1 à 4e-6)
    // =========================================================================
    {
      id: 'ex-4e-1-1',
      level: '4e',
      chapterId: '4e-1',
      title: 'Produits de relatifs et opérations complètes sur les fractions',
      difficulty: 1,
      duration: '12 min',
      tags: ['Relatifs', 'Fractions', 'Priorités'],
      statement:
        'Calculer les expressions suivantes en détaillant les étapes et en donnant chaque résultat sous forme simplifiée (ou fraction irréductible) :\n\n' +
        '- $A = (-3) \\times (-4) + (-2) \\times 5 - (-18) \\div (-6)$\n' +
        '- $B = \\dfrac{4}{3} - \\dfrac{5}{3} \\times \\dfrac{9}{10}$\n' +
        '- $C = \\dfrac{-7}{8} \\div \\dfrac{14}{-12}$',
      hints: [
        'Pour $B$, la multiplication est **prioritaire** sur la soustraction : surtout ne pas faire $\\dfrac{4}{3} - \\dfrac{5}{3}$ en premier !',
        'Diviser par une fraction non nulle revient à multiplier par son **inverse** : $\\dfrac{a}{b} \\div \\dfrac{c}{d} = \\dfrac{a}{b} \\times \\dfrac{d}{c}$.'
      ],
      solution:
        '- **Calcul de $A$ :**\n' +
        '$$\n' +
        'A = (+12) + (-10) - (+3) = 12 - 10 - 3 = -1.\n' +
        '$$\n\n' +
        '- **Calcul de $B$ :** on effectue d’abord le produit en simplifiant avant de multiplier :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'B &= \\frac{4}{3} - \\frac{5 \\times 9}{3 \\times 10} = \\frac{4}{3} - \\frac{5 \\times 3 \\times 3}{3 \\times 5 \\times 2} \\\\\n' +
        '&= \\frac{4}{3} - \\frac{3}{2} = \\frac{8}{6} - \\frac{9}{6} = -\\frac{1}{6}.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '- **Calcul de $C$ :** le quotient de deux négatifs est positif, et on multiplie par l’inverse :\n' +
        '$$\n' +
        'C = \\frac{-7}{8} \\times \\frac{-12}{14} = +\\frac{7 \\times 12}{8 \\times 14} = \\frac{7 \\times 4 \\times 3}{4 \\times 2 \\times 7 \\times 2} = \\frac{3}{4}.\n' +
        '$$',
      agregNote:
        'Toujours déterminer le **signe global** d’un produit ou quotient de fractions en comptant le nombre de facteurs négatifs (pair $\\to +$, impair $\\to -$) et simplifier en décomposant avant de multiplier !'
    },
    {
      id: 'ex-4e-1-2',
      level: '4e',
      chapterId: '4e-1',
      title: 'Fractions à étages et problème de débits combinés',
      difficulty: 2,
      duration: '15 min',
      tags: ['Fractions', 'Division', 'Problème'],
      statement:
        '1. Calculer et mettre sous forme de fraction irréductible :\n' +
        '$$\n' +
        'D = \\frac{\\dfrac{2}{3} - \\dfrac{5}{6}}{\\dfrac{1}{4} + \\dfrac{1}{2}}.\n' +
        '$$\n\n' +
        '2. Un robinet $R_1$ remplit seul une citerne en $3$ heures. Un robinet $R_2$ la remplit seul en $6$ heures.\n' +
        'a) Quelle fraction de la citerne est remplie en $1$ heure lorsque les deux robinets coulent ensemble ?\n' +
        'b) En combien d’heures la citerne sera-t-elle entièrement remplie si l’on ouvre les deux robinets simultanément ?',
      hints: [
        'Pour $D$, calculer séparément le numérateur et le dénominateur en fractions simples avant de transformer la grande barre de fraction en multiplication par l’inverse.',
        'Pour la question 2, en $1$ heure, $R_1$ remplit $\\dfrac{1}{3}$ de la citerne et $R_2$ en remplit $\\dfrac{1}{6}$ : les débits (fractions par heure) s’additionnent !'
      ],
      solution:
        '**1. Calcul de $D$**\n\n' +
        'Calculons le numérateur et le dénominateur séparément :\n' +
        '$$\n' +
        '\\frac{2}{3} - \\frac{5}{6} = \\frac{4}{6} - \\frac{5}{6} = -\\frac{1}{6}, \\qquad \\frac{1}{4} + \\frac{1}{2} = \\frac{1}{4} + \\frac{2}{4} = \\frac{3}{4}.\n' +
        '$$\n' +
        'Puis on divise en multipliant par l’inverse :\n' +
        '$$\n' +
        'D = \\left(-\\frac{1}{6}\\right) \\div \\frac{3}{4} = -\\frac{1}{6} \\times \\frac{4}{3} = -\\frac{4}{18} = -\\frac{2}{9}.\n' +
        '$$\n\n' +
        '**2. Remplissage de la citerne**\n\n' +
        'a) En $1$ heure, $R_1$ remplit $\\dfrac{1}{3}$ de la citerne et $R_2$ en remplit $\\dfrac{1}{6}$. Ensemble, en $1$ heure, ils remplissent :\n' +
        '$$\n' +
        '\\frac{1}{3} + \\frac{1}{6} = \\frac{2}{6} + \\frac{1}{6} = \\frac{3}{6} = \\frac{1}{2}\n' +
        '$$\n' +
        'de la citerne.\n\n' +
        'b) Puisque la moitié de la citerne est remplie en $1$ heure, il faut $1 \\div \\dfrac{1}{2} = 2$ heures pour la remplir intégralement.',
      agregNote:
        'Le problème des deux robinets est un grand classique : il ne faut surtout pas faire la moyenne des durées ($4{,}5\\text{ h}$ serait absurde, plus long que le robinet le plus rapide seul !), mais additionner les **débits** ($\\frac{1}{T} = \\frac{1}{T_1} + \\frac{1}{T_2}$), exactement comme deux résistances en parallèle en physique.'
    },
    {
      id: 'ex-4e-2-1',
      level: '4e',
      chapterId: '4e-2',
      title: 'Puissances de 10, notation scientifique et distance Terre–Soleil',
      difficulty: 1,
      duration: '12 min',
      tags: ['Puissances', 'Notation scientifique', 'Astronomie'],
      statement:
        '1. Écrire sous forme d’une seule puissance de $10$ :\n' +
        '- $A = 10^5 \\times 10^{-2} \\times 10^4$\n' +
        '- $B = \\dfrac{(10^{-3})^4}{10^{-7}}$\n\n' +
        '2. Donner l’écriture scientifique des nombres suivants : $45\\,600\\,000$ ; $0{,}000\\,32$ ; $720 \\times 10^{-5}$.\n\n' +
        '3. La lumière se propage à la vitesse de $3 \\times 10^5\\text{ km/s}$ et met environ $500$ secondes pour parcourir la distance Soleil–Terre. Calculer cette distance en kilomètres et l’écrire en notation scientifique.',
      hints: [
        'Rappeler les règles : $10^a \\times 10^b = 10^{a+b}$, $(10^a)^b = 10^{a \\times b}$ et $\\dfrac{10^a}{10^b} = 10^{a - b}$ (attention au signe moins de $-(-7)$ !).',
        'Une écriture scientifique est de la forme $a \\times 10^n$ avec $1 \\le a < 10$ et $n \\in \\mathbb{Z}$.'
      ],
      solution:
        '**1. Calculs de puissances de $10$**\n\n' +
        '- $A = 10^{5 + (-2) + 4} = 10^7$.\n' +
        '- $B = \\dfrac{10^{-3 \\times 4}}{10^{-7}} = \\dfrac{10^{-12}}{10^{-7}} = 10^{-12 - (-7)} = 10^{-12 + 7} = 10^{-5}$.\n\n' +
        '**2. Écritures scientifiques**\n\n' +
        '- $45\\,600\\,000 = 4{,}56 \\times 10^7$ ;\n' +
        '- $0{,}000\\,32 = 3{,}2 \\times 10^{-4}$ ;\n' +
        '- $720 \\times 10^{-5} = (7{,}2 \\times 10^2) \\times 10^{-5} = 7{,}2 \\times 10^{-3}$.\n\n' +
        '**3. Distance Soleil–Terre**\n\n' +
        'Avec $d = v \\times t$ et $500 = 5 \\times 10^2$ :\n' +
        '$$\n' +
        'd = (3 \\times 10^5) \\times (5 \\times 10^2) = 15 \\times 10^7 = 1{,}5 \\times 10^8\\text{ km}.\n' +
        '$$\n' +
        'La distance Soleil–Terre vaut environ **$1{,}5 \\times 10^8\\text{ km}$** (soit $150$ millions de kilomètres).',
      agregNote:
        'Piège très fréquent : laisser $15 \\times 10^7$ comme réponse finale ! Ce n’est pas une écriture scientifique car $15 \\ge 10$ ; il faut encore convertir $15 = 1{,}5 \\times 10^1$ pour obtenir $1{,}5 \\times 10^8$.'
    },
    {
      id: 'ex-4e-2-2',
      level: '4e',
      chapterId: '4e-2',
      title: 'Quotient complexe de puissances et puissances d’exposant négatif',
      difficulty: 3,
      duration: '18 min',
      tags: ['Puissances', 'Notation scientifique', 'Calcul'],
      statement:
        '1. Donner l’écriture décimale puis l’écriture scientifique de :\n' +
        '$$\n' +
        'E = \\frac{15 \\times (10^{-3})^2 \\times 4 \\times 10^8}{25 \\times 10^{-2}}.\n' +
        '$$\n\n' +
        '2. Sans calculatrice, exprimer sous la forme d’une fraction irréductible puis d’une puissance de $2$ ou $3$ :\n' +
        '- $F = 2^{-3} + 4^{-1}$\n' +
        '- $G = \\dfrac{8^4 \\times 2^{-5}}{4^3}$\n\n' +
        '3. Comparer $2^{300}$ et $3^{200}$ sans calculatrice.',
      hints: [
        'Pour $E$, séparer les facteurs numériques $\\dfrac{15 \\times 4}{25}$ des puissances de $10$ : $\\dfrac{(10^{-3})^2 \\times 10^8}{10^{-2}}$.',
        'Pour $G$, tout convertir en puissances de $2$ ($8 = 2^3$, $4 = 2^2$). Pour la question 3, écrire $2^{300} = (2^3)^{100}$ et $3^{200} = (3^2)^{100}$ !'
      ],
      solution:
        '**1. Calcul de $E$**\n\n' +
        'Séparons les nombres décimaux et les puissances de $10$ :\n' +
        '$$\n' +
        'E = \\frac{15 \\times 4}{25} \\times \\frac{10^{-6} \\times 10^8}{10^{-2}} = \\frac{60}{25} \\times \\frac{10^2}{10^{-2}} = 2{,}4 \\times 10^{2 - (-2)} = 2{,}4 \\times 10^4.\n' +
        '$$\n' +
        '- Écriture scientifique : **$2{,}4 \\times 10^4$**.\n' +
        '- Écriture décimale : **$24\\,000$**.\n\n' +
        '**2. Calculs de $F$ et $G$**\n\n' +
        '- $F = \\dfrac{1}{2^3} + \\dfrac{1}{4^1} = \\dfrac{1}{8} + \\dfrac{1}{4} = \\dfrac{1}{8} + \\dfrac{2}{8} = \\dfrac{3}{8}$.\n' +
        '- En utilisant $8 = 2^3$ et $4 = 2^2$ :\n' +
        '$$\n' +
        'G = \\frac{(2^3)^4 \\times 2^{-5}}{(2^2)^3} = \\frac{2^{12} \\times 2^{-5}}{2^6} = \\frac{2^7}{2^6} = 2^{7 - 6} = 2^1 = 2.\n' +
        '$$\n\n' +
        '**3. Comparaison de $2^{300}$ et $3^{200}$**\n\n' +
        'Réécrivons les deux nombres avec le même exposant $100$ :\n' +
        '$$\n' +
        '2^{300} = (2^3)^{100} = 8^{100} \\qquad \\text{et} \\qquad 3^{200} = (3^2)^{100} = 9^{100}.\n' +
        '$$\n' +
        'Comme $0 < 8 < 9$, on en déduit que $8^{100} < 9^{100}$, donc **$2^{300} < 3^{200}$**.',
      agregNote:
        'L’astuce de la question 3 (ramener deux puissances géantes au même exposant grâce au PGCD des exposants, ici $\\operatorname{PGCD}(300, 200) = 100$) est un grand classique des concours Kangourou et Olympiades de 4e–3e.'
    },
    {
      id: 'ex-4e-3-1',
      level: '4e',
      chapterId: '4e-3',
      title: 'Double distributivité et équations du premier degré',
      difficulty: 2,
      duration: '15 min',
      tags: ['Double distributivité', 'Équations', 'Calcul littéral'],
      statement:
        '1. Développer et réduire l’expression suivante :\n' +
        '$$\n' +
        'A = (2x - 3)(x + 4) - (x - 5)(2x + 1).\n' +
        '$$\n\n' +
        '2. Résoudre les équations suivantes :\n' +
        '- $(E_1) : 5x - 7 = 2x + 11$\n' +
        '- $(E_2) : 3(2x - 1) - 4 = 5 - 2(x + 3)$\n' +
        '- $(E_3) : \\dfrac{x + 1}{3} = \\dfrac{2x - 5}{4}$',
      hints: [
        'Pour $A$, conserver impérativement des crochets après le signe « $-$ » devant $(x - 5)(2x + 1)$ : $-\\bigl[\\dots\\bigr]$, puis changer tous les signes en les retirant !',
        'Pour $(E_3)$, multiplier les deux membres par $12$ (ou appliquer l’égalité des produits en croix).'
      ],
      solution:
        '**1. Développement et réduction de $A$**\n\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'A &= (2x^2 + 8x - 3x - 12) - \\bigl[2x^2 + x - 10x - 5\\bigr] \\\\\n' +
        '&= (2x^2 + 5x - 12) - (2x^2 - 9x - 5) \\\\\n' +
        '&= 2x^2 + 5x - 12 - 2x^2 + 9x + 5 \\\\\n' +
        '&= 14x - 7.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '*(Garde-fou en $x = 0$ : $(-3)(4) - (-5)(1) = -12 + 5 = -7$, et $14(0) - 7 = -7$.)*\n\n' +
        '**2. Résolution des équations**\n\n' +
        '- **$(E_1) : 5x - 7 = 2x + 11$**\n' +
        '$$\n' +
        '5x - 2x = 11 + 7 \\iff 3x = 18 \\iff x = 6.\n' +
        '$$\n' +
        'Solution : $x = 6$.\n\n' +
        '- **$(E_2) : 3(2x - 1) - 4 = 5 - 2(x + 3)$**\n' +
        'Développons chaque membre :\n' +
        '$$\n' +
        '6x - 3 - 4 = 5 - 2x - 6 \\iff 6x - 7 = -2x - 1 \\iff 8x = 6 \\iff x = \\frac{6}{8} = \\frac{3}{4}.\n' +
        '$$\n' +
        '*(Vérification : membre de gauche $= 3(1{,}5 - 1) - 4 = -2{,}5$ ; membre de droite $= 5 - 2(3{,}75) = -2{,}5$.)*\n\n' +
        '- **$(E_3) : \\dfrac{x + 1}{3} = \\dfrac{2x - 5}{4}$**\n' +
        'Par produit en croix (ou multiplication par $12$) :\n' +
        '$$\n' +
        '4(x + 1) = 3(2x - 5) \\iff 4x + 4 = 6x - 15 \\iff 19 = 2x \\iff x = \\frac{19}{2} = 9{,}5.\n' +
        '$$\n' +
        'Solution : $x = \\dfrac{19}{2}$.',
      agregNote:
        'Le signe « $-$ » devant un produit de deux parenthèses est la source n°1 d’erreurs en 4e et 3e. Le réflexe des crochets $-\\bigl[\\dots\\bigr]$ suivi du test numérique en $x = 0$ (et $x = 1$) garantit le sans-faute.'
    },
    {
      id: 'ex-4e-3-2',
      level: '4e',
      chapterId: '4e-3',
      title: 'Mise en équation d’un problème géométrique',
      difficulty: 3,
      duration: '18 min',
      tags: ['Mise en équation', 'Géométrie', 'Périmètre et aire'],
      statement:
        'On considère un rectangle de longueur $2x + 5$ et de largeur $4$, ainsi qu’un carré de côté $x + 3$ (où $x$ désigne un nombre positif, les longueurs étant exprimées en centimètres).\n\n' +
        '1. Exprimer en fonction de $x$ le périmètre $\\mathcal{P}_1$ du rectangle et le périmètre $\\mathcal{P}_2$ du carré.\n\n' +
        '2. Pour quelle valeur de $x$ les deux figures ont-elles le même périmètre ? Quelle est alors la valeur commune de ce périmètre ?\n\n' +
        '3. Pour la valeur de $x$ trouvée à la question 2, les deux figures ont-elles aussi la même aire ?',
      hints: [
        'Périmètre d’un rectangle $= 2 \\times (\\text{longueur} + \\text{largeur})$ ; périmètre d’un carré $= 4 \\times \\text{côté}$.',
        'Résoudre l’équation $\\mathcal{P}_1 = \\mathcal{P}_2$, puis calculer séparément l’aire du rectangle et l’aire du carré pour cette valeur de $x$.'
      ],
      solution:
        '**1. Expressions des périmètres**\n\n' +
        '- Périmètre du rectangle :\n' +
        '$$\n' +
        '\\mathcal{P}_1 = 2\\bigl((2x + 5) + 4\\bigr) = 2(2x + 9) = 4x + 18.\n' +
        '$$\n' +
        '- Périmètre du carré :\n' +
        '$$\n' +
        '\\mathcal{P}_2 = 4(x + 3) = 4x + 12.\n' +
        '$$\n\n' +
        '**2. Égalité des périmètres — attention à la surprise !**\n\n' +
        'Résolvons $\\mathcal{P}_1 = \\mathcal{P}_2$ :\n' +
        '$$\n' +
        '4x + 18 = 4x + 12 \\iff 18 = 12,\n' +
        '$$\n' +
        'ce qui est **impossible** ! En effet, quelle que soit la valeur de $x > 0$, $\\mathcal{P}_1 - \\mathcal{P}_2 = 6\\text{ cm}$ : le périmètre du rectangle dépasse toujours de $6\\text{ cm}$ celui du carré.\n' +
        'Il n’existe donc **aucune valeur de $x$** pour laquelle les deux figures ont le même périmètre !\n\n' +
        '**3. Étude comparative des aires (complément)**\n\n' +
        'Puisqu’aucun $x$ ne convient à la question 2, cherchons plutôt s’il existe un $x > 0$ tel que leurs **aires** soient égales :\n' +
        '- Aire du rectangle : $4(2x + 5) = 8x + 20$.\n' +
        '- Aire du carré : $(x + 3)^2 = x^2 + 6x + 9$.\n' +
        'Par exemple pour $x = 5$, le rectangle a pour dimensions $15 \\times 4$ (aire $60\\text{ cm}^2$, périmètre $38\\text{ cm}$) et le carré a pour côté $8$ (aire $64\\text{ cm}^2$, périmètre $32\\text{ cm}$) : deux figures peuvent avoir des aires très différentes tout en gardant un écart de périmètre constant !',
      agregNote:
        'Un exercice volontairement déstabilisant pour entraîner l’esprit critique : une équation peut n’avoir **aucune solution** ($0 \\cdot x = -6$) ! Un élève rigoureux ne panique pas lorsque les termes en $x$ se simplifient : il conclut proprement à l’impossibilité.'
    },
    {
      id: 'ex-4e-4-1',
      level: '4e',
      chapterId: '4e-4',
      title: 'Théorème de Pythagore direct, réciproque et contraposée',
      difficulty: 2,
      duration: '15 min',
      tags: ['Pythagore', 'Réciproque', 'Contraposée'],
      statement:
        '1. Une échelle de longueur $5\\text{ m}$ est appuyée contre un mur vertical ; son pied est posé sur le sol horizontal à $1{,}4\\text{ m}$ du mur. À quelle hauteur exactement l’échelle touche-t-elle le mur ?\n\n' +
        '2. Un charpentier mesure les trois côtés d’une ferme triangulaire $EFG$ : $EF = 7{,}2\\text{ m}$, $EG = 9{,}6\\text{ m}$ et $FG = 12\\text{ m}$.\n' +
        'Ce triangle est-il rectangle ? Si oui, en quel sommet ?\n\n' +
        '3. Un autre triangle $IJK$ a pour côtés $IJ = 6\\text{ cm}$, $IK = 8\\text{ cm}$ et $JK = 10{,}5\\text{ cm}$. Est-il rectangle ?',
      hints: [
        'Pour la question 1, attention : l’échelle est l’hypoténuse ($5\\text{ m}$), donc la hauteur cherchée s’obtient par une **soustraction** de carrés !',
        'Pour tester si un triangle est rectangle, calculer **séparément** le carré du plus grand côté et la somme des carrés des deux autres : s’il y a égalité, invoquer la *réciproque* ; sinon, la *contraposée* du théorème de Pythagore.'
      ],
      solution:
        '**1. Hauteur atteinte par l’échelle**\n\n' +
        'Le mur étant vertical et le sol horizontal, le triangle $ABC$ formé par le mur, le sol et l’échelle est rectangle au pied du mur $A$, d’hypoténuse $[BC]$ avec $BC = 5\\text{ m}$ et $AB = 1{,}4\\text{ m}$.\n' +
        'D’après le **théorème de Pythagore** :\n' +
        '$$\n' +
        'BC^2 = AB^2 + AC^2 \\implies AC^2 = BC^2 - AB^2 = 5^2 - 1{,}4^2 = 25 - 1{,}96 = 23{,}04.\n' +
        '$$\n' +
        'Comme $AC > 0$, on obtient $AC = \\sqrt{23{,}04} = 4{,}8\\text{ m}$ (en effet $4{,}8^2 = 23{,}04$).\n' +
        'L’échelle atteint exactement **$4{,}8\\text{ m}$** de hauteur.\n\n' +
        '**2. Nature du triangle $EFG$**\n\n' +
        'Le plus grand côté est $[FG]$. Calculons séparément :\n' +
        '- $FG^2 = 12^2 = 144$ ;\n' +
        '- $EF^2 + EG^2 = 7{,}2^2 + 9{,}6^2 = 51{,}84 + 92{,}16 = 144$.\n\n' +
        'On constate que $FG^2 = EF^2 + EG^2$. D’après la **réciproque du théorème de Pythagore**, le triangle $EFG$ est **rectangle en $E$**.\n\n' +
        '**3. Nature du triangle $IJK$**\n\n' +
        'Le plus grand côté est $[JK]$. Calculons séparément :\n' +
        '- $JK^2 = 10{,}5^2 = 110{,}25$ ;\n' +
        '- $IJ^2 + IK^2 = 6^2 + 8^2 = 36 + 64 = 100$.\n\n' +
        'Comme $JK^2 \\neq IJ^2 + IK^2$, d’après la **contraposée du théorème de Pythagore** (ou le théorème de Pythagore), le triangle $IJK$ **n’est pas rectangle**.',
      agregNote:
        'Trois réflexes qui rapportent tous les points au Brevet : (1) préciser explicitement en quel sommet le triangle est rectangle avant d’appliquer Pythagore ; (2) ne jamais écrire $FG^2 = EF^2 + EG^2$ avant de l’avoir vérifié par deux calculs séparés ; (3) distinguer *réciproque* (cas d’égalité) et *contraposée* (cas d’inégalité).'
    },
    {
      id: 'ex-4e-4-2',
      level: '4e',
      chapterId: '4e-4',
      title: 'Double Pythagore dans un quadrilatère et aire exacte',
      difficulty: 3,
      duration: '20 min',
      tags: ['Pythagore', 'Quadrilatère', 'Réciproque'],
      statement:
        'Un terrain quadrilatéral $ABCD$ possède les dimensions suivantes : $AB = 6\\text{ m}$, $BC = 8\\text{ m}$, $CD = 24\\text{ m}$, $AD = 26\\text{ m}$, et l’angle $\\widehat{ABC}$ est un angle droit.\n\n' +
        '1. Calculer la longueur de la diagonale $[AC]$.\n\n' +
        '2. Démontrer que le triangle $ACD$ est rectangle en $C$.\n\n' +
        '3. En déduire l’aire totale du terrain $ABCD$ en $\\text{m}^2$, puis le coût de son engazonnement sachant qu’un sac de graines couvre $35\\text{ m}^2$ et coûte $18\\text{ euros}$.',
      hints: [
        'Appliquer d’abord le théorème de Pythagore dans le triangle rectangle $ABC$ pour trouver $AC$, puis utiliser cette longueur dans le triangle $ACD$.',
        'L’aire du quadrilatère $ABCD$ est la somme des aires de deux triangles rectangles !'
      ],
      solution:
        '**1. Calcul de $AC$**\n\n' +
        'Le triangle $ABC$ est rectangle en $B$, donc d’après le théorème de Pythagore :\n' +
        '$$\n' +
        'AC^2 = AB^2 + BC^2 = 6^2 + 8^2 = 36 + 64 = 100.\n' +
        '$$\n' +
        'Comme $AC > 0$, on a **$AC = \\sqrt{100} = 10\\text{ m}$**.\n\n' +
        '**2. Nature du triangle $ACD$**\n\n' +
        'Dans le triangle $ACD$, le plus grand côté est $[AD]$. Calculons séparément :\n' +
        '- $AD^2 = 26^2 = 676$ ;\n' +
        '- $AC^2 + CD^2 = 10^2 + 24^2 = 100 + 576 = 676$.\n\n' +
        'Ainsi $AD^2 = AC^2 + CD^2$. D’après la **réciproque du théorème de Pythagore**, le triangle $ACD$ est **rectangle en $C$**.\n\n' +
        '**3. Aire du terrain et coût de l’engazonnement**\n\n' +
        'Le quadrilatère $ABCD$ est la réunion des deux triangles rectangles $ABC$ et $ACD$ :\n' +
        '$$\n' +
        '\\mathcal{A}_{ABCD} = \\mathcal{A}_{ABC} + \\mathcal{A}_{ACD} = \\frac{6 \\times 8}{2} + \\frac{10 \\times 24}{2} = 24 + 120 = 144\\text{ m}^2.\n' +
        '$$\n' +
        'Effectuons la division euclidienne de $144$ par $35$ : $144 = 35 \\times 4 + 4$. Quatre sacs ne couvrent que $140\\text{ m}^2$, il faut donc acheter **$5$ sacs**.\n' +
        'Le coût total s’élève à $5 \\times 18 = 90\\text{ euros}$.',
      agregNote:
        'Les triplets $(6, 8, 10)$ et $(10, 24, 26)$ sont des multiples des célèbres triplets pythagoriciens primitifs $(3, 4, 5)$ et $(5, 12, 13)$. Les connaître par cœur permet de reconnaître immédiatement un triangle rectangle !'
    },
    {
      id: 'ex-4e-5-1',
      level: '4e',
      chapterId: '4e-5',
      title: 'Théorème de Thalès (triangles emboîtés) et cosinus d’un angle aigu',
      difficulty: 2,
      duration: '15 min',
      tags: ['Thalès', 'Cosinus', 'Triangle rectangle'],
      statement:
        '1. Dans un triangle $ABC$, on place un point $M \\in [AB]$ et un point $N \\in [AC]$ tels que $(MN) \\parallel (BC)$. On donne $AM = 3{,}6\\text{ cm}$, $AB = 9\\text{ cm}$, $AN = 4{,}4\\text{ cm}$ et $BC = 7{,}5\\text{ cm}$.\n' +
        'Calculer les longueurs exactes $AC$ et $MN$.\n\n' +
        '2. Une rampe d’accès droite de longueur $8\\text{ m}$ relie le sol horizontal à une plateforme. Elle forme avec le sol un angle de $15^\\circ$.\n' +
        'Calculer la distance horizontale au sol couverte par cette rampe (arrondie au centimètre près ; on donne $\\cos(15^\\circ) \\approx 0{,}9659$).',
      hints: [
        'Vérifier les trois conditions d’application de Thalès : alignement $A, M, B$ et $A, N, C$, et parallélisme $(MN) \\parallel (BC)$, puis écrire les trois rapports $\\dfrac{AM}{AB} = \\dfrac{AN}{AC} = \\dfrac{MN}{BC}$.',
        'Dans un triangle rectangle, $\\cos(\\text{angle}) = \\dfrac{\\text{côté adjacent}}{\\text{hypoténuse}}$.'
      ],
      solution:
        '**1. Application du théorème de Thalès**\n\n' +
        'Les points $A, M, B$ d’une part et $A, N, C$ d’autre part sont alignés, et les droites $(MN)$ et $(BC)$ sont parallèles. D’après le **théorème de Thalès** :\n' +
        '$$\n' +
        '\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}, \\qquad \\text{soit} \\qquad \\frac{3{,}6}{9} = \\frac{4{,}4}{AC} = \\frac{MN}{7{,}5}.\n' +
        '$$\n' +
        'Remarquons que le coefficient de réduction vaut $\\dfrac{3{,}6}{9} = 0{,}4$ :\n' +
        '- $AC = \\dfrac{4{,}4 \\times 9}{3{,}6} = \\dfrac{4{,}4}{0{,}4} = 11\\text{ cm}$ ;\n' +
        '- $MN = 0{,}4 \\times 7{,}5 = 3\\text{ cm}$.\n\n' +
        '**2. Distance horizontale de la rampe**\n\n' +
        'Modélisons la situation par un triangle $PRS$ rectangle en $S$, où $PR = 8\\text{ m}$ est la rampe (hypoténuse) et $\\widehat{RPS} = 15^\\circ$. Le côté adjacent à cet angle est la distance horizontale $PS$ :\n' +
        '$$\n' +
        '\\cos\\!\\left(\\widehat{RPS}\\right) = \\frac{PS}{PR} \\implies PS = PR \\times \\cos(15^\\circ) = 8 \\times \\cos(15^\\circ) \\approx 8 \\times 0{,}9659 = 7{,}7272\\text{ m}.\n' +
        '$$\n' +
        'Arrondie au centimètre près, la distance horizontale au sol est **$7{,}73\\text{ m}$**.',
      agregNote:
        'Toujours garder le même sens dans les trois rapports de Thalès (par exemple « petit triangle au numérateur, grand triangle au dénominateur ») et vérifier la cohérence finale : ici $MN = 3 < BC = 7{,}5$ et $AN = 4{,}4 < AC = 11$.'
    },
    {
      id: 'ex-4e-6-1',
      level: '4e',
      chapterId: '4e-6',
      title: 'Vitesse moyenne (piège classique), médiane et volume d’un cône',
      difficulty: 2,
      duration: '15 min',
      tags: ['Vitesse moyenne', 'Médiane', 'Cône'],
      statement:
        '1. Une automobiliste parcourt $60\\text{ km}$ sur route nationale à la vitesse constante de $60\\text{ km/h}$, puis $60\\text{ km}$ sur autoroute à la vitesse constante de $120\\text{ km/h}$.\n' +
        'Sa vitesse moyenne sur l’ensemble du trajet est-elle de $90\\text{ km/h}$ ? Justifier par un calcul précis.\n\n' +
        '2. Déterminer la médiane de la série de tailles (en cm) : $164\\,;\\, 172\\,;\\, 158\\,;\\, 181\\,;\\, 169\\,;\\, 175$.\n\n' +
        '3. Calculer le volume exact en $\\text{cm}^3$ d’un cône de révolution de rayon de base $6\\text{ cm}$ et de hauteur $10\\text{ cm}$.',
      hints: [
        'La vitesse moyenne est le quotient de la **distance totale** par la **durée totale** ($v_{\\text{moy}} = \\dfrac{d_{\\text{tot}}}{t_{\\text{tot}}}$) — jamais la moyenne des deux vitesses !',
        'Pour la médiane, **trier impérativement les valeurs dans l’ordre croissant** avant de chercher le milieu. Volume du cône : $\\mathcal{V} = \\dfrac{1}{3}\\pi R^2 h$.'
      ],
      solution:
        '**1. Vitesse moyenne sur le trajet complet**\n\n' +
        'Calculons la durée de chaque étape à l’aide de $t = \\dfrac{d}{v}$ :\n' +
        '- Étape 1 : $t_1 = \\dfrac{60}{60} = 1\\text{ h}$.\n' +
        '- Étape 2 : $t_2 = \\dfrac{60}{120} = 0{,}5\\text{ h}$ (soit $30\\text{ min}$).\n\n' +
        'La distance totale est $d_{\\text{tot}} = 60 + 60 = 120\\text{ km}$, pour une durée totale $t_{\\text{tot}} = 1 + 0{,}5 = 1{,}5\\text{ h}$. Donc :\n' +
        '$$\n' +
        'v_{\\text{moy}} = \\frac{120}{1{,}5} = 80\\text{ km/h}.\n' +
        '$$\n' +
        'Non, la vitesse moyenne n’est pas $90\\text{ km/h}$ mais **$80\\text{ km/h}$**, car l’automobiliste a passé deux fois plus de temps à $60\\text{ km/h}$ qu’à $120\\text{ km/h}$ !\n\n' +
        '**2. Médiane de la série statistique**\n\n' +
        'Ordonnons les $6$ valeurs dans l’ordre croissant :\n' +
        '$$\n' +
        '158 \\le 164 \\le 169 \\le 172 \\le 175 \\le 181.\n' +
        '$$\n' +
        'L’effectif total $N = 6$ est pair ; la médiane est la demi-somme des $3^{\\text{e}}$ et $4^{\\text{e}}$ valeurs :\n' +
        '$$\n' +
        '\\text{Me} = \\frac{169 + 172}{2} = 170{,}5\\text{ cm}.\n' +
        '$$\n\n' +
        '**3. Volume du cône de révolution**\n\n' +
        '$$\n' +
        '\\mathcal{V} = \\frac{1}{3} \\times \\pi \\times R^2 \\times h = \\frac{1}{3} \\times \\pi \\times 6^2 \\times 10 = \\frac{360\\pi}{3} = 120\\pi\\text{ cm}^3.\n' +
        '$$',
      agregNote:
        'Sur deux trajets de même distance à vitesses $v_1$ et $v_2$, la vitesse moyenne est la **moyenne harmonique** $\\frac{2 v_1 v_2}{v_1 + v_2}$, toujours strictement inférieure à la moyenne arithmétique $\\frac{v_1 + v_2}{2}$ dès que $v_1 \\neq v_2$ !'
    },

    // =========================================================================
    // TROISIÈME (3e — Objectif Brevet Mention Très Bien) — 16 exercices (3e-1 à 3e-8)
    // =========================================================================
    {
      id: 'ex-3e-1-1',
      level: '3e',
      chapterId: '3e-1',
      title: 'Décomposition en facteurs premiers, PGCD (coffrets) et PPCM (bus)',
      difficulty: 2,
      duration: '15 min',
      tags: ['Arithmétique', 'Nombres premiers', 'Brevet'],
      statement:
        '1. Décomposer $504$ et $360$ en produits de facteurs premiers.\n\n' +
        '2. En déduire la forme irréductible de la fraction $\\dfrac{504}{360}$.\n\n' +
        '3. Un chocolatier dispose de $504$ pralines et $360$ ganaches. Il veut réaliser le plus grand nombre possible de coffrets identiques en utilisant tous ses chocolats. Combien de coffrets réalisera-t-il et quelle sera la composition de chacun ?\n\n' +
        '4. Deux lignes de bus partent ensemble de la gare à $8\\text{ h }00$. La ligne A passe toutes les $18\\text{ min}$ et la ligne B toutes les $24\\text{ min}$. À quelle heure repartiront-elles ensemble pour la première fois ?',
      hints: [
        'Le nombre maximal de coffrets est le plus grand diviseur commun ($\\operatorname{PGCD}$) de $504$ et $360$, obtenu en prenant les facteurs premiers communs avec le plus petit exposant.',
        'Pour la question 4, chercher le plus petit multiple commun ($\\operatorname{PPCM}$) de $18$ et $24$.'
      ],
      solution:
        '**1. Décompositions en facteurs premiers**\n\n' +
        '- $504 = 2 \\times 252 = 2^2 \\times 126 = 2^3 \\times 63 = 2^3 \\times 3^2 \\times 7$.\n' +
        '- $360 = 36 \\times 10 = (2^2 \\times 3^2) \\times (2 \\times 5) = 2^3 \\times 3^2 \\times 5$.\n\n' +
        '**2. Fraction irréductible**\n\n' +
        '$$\n' +
        '\\frac{504}{360} = \\frac{2^3 \\times 3^2 \\times 7}{2^3 \\times 3^2 \\times 5} = \\frac{7}{5}.\n' +
        '$$\n' +
        'Comme $7$ et $5$ sont premiers distincts, $\\dfrac{7}{5}$ est irréductible.\n\n' +
        '**3. Coffrets du chocolatier**\n\n' +
        'Le nombre de coffrets doit diviser à la fois $504$ et $360$. Le plus grand diviseur commun vaut :\n' +
        '$$\n' +
        '\\operatorname{PGCD}(504, 360) = 2^3 \\times 3^2 = 8 \\times 9 = 72.\n' +
        '$$\n' +
        'Le chocolatier pourra confectionner **$72$ coffrets identiques**, contenant chacun :\n' +
        '- $504 \\div 72 = 7$ pralines ;\n' +
        '- $360 \\div 72 = 5$ ganaches.\n\n' +
        '**4. Prochain départ simultané des deux bus**\n\n' +
        'On décompose $18 = 2 \\times 3^2$ et $24 = 2^3 \\times 3$. Le plus petit multiple commun est :\n' +
        '$$\n' +
        '\\operatorname{PPCM}(18, 24) = 2^3 \\times 3^2 = 72\\text{ minutes} = 1\\text{ h }12\\text{ min}.\n' +
        '$$\n' +
        'Les deux bus repartiront donc ensemble à **$9\\text{ h }12$**.',
      agregNote:
        'Cet exercice rassemble les deux archétypes du Brevet en arithmétique : le *partage équitable* (diviseur commun $\\to \\operatorname{PGCD}$) et la *rencontre périodique* (multiple commun $\\to \\operatorname{PPCM}$).'
    },
    {
      id: 'ex-3e-1-2',
      level: '3e',
      chapterId: '3e-1',
      title: 'Preuves de divisibilité et nombre de diviseurs (Défi Mention Très Bien)',
      difficulty: 4,
      duration: '25 min',
      tags: ['Arithmétique', 'Démonstration', 'Mention Très Bien'],
      statement:
        '1. Démontrer que pour tout entier naturel $n \\ge 1$, le nombre $n^3 - n$ est toujours divisible par $6$.\n\n' +
        '2. Démontrer que le carré de tout nombre impair diminué de $1$ est toujours un multiple de $8$.\n\n' +
        '3. Décomposer $720$ en produit de facteurs premiers, puis en déduire le nombre exact de diviseurs positifs de $720$ sans avoir à les lister un par un.',
      hints: [
        'Pour la question 1, factoriser $n^3 - n = n(n^2 - 1) = (n - 1)n(n + 1)$ : que dire du produit de trois entiers consécutifs vis-à-vis de $2$ et de $3$ ?',
        'Pour la question 2, écrire un entier impair sous la forme $2k + 1$ ($k \\in \\mathbb{N}$), développer $(2k + 1)^2 - 1 = 4k(k + 1)$ et observer la parité de $k(k + 1)$ !'
      ],
      solution:
        '**1. Divisibilité de $n^3 - n$ par $6$**\n\n' +
        'Factorisons $n^3 - n$ à l’aide d’une mise en facteur puis de l’identité $a^2 - b^2$ :\n' +
        '$$\n' +
        'n^3 - n = n(n^2 - 1) = (n - 1) \\times n \\times (n + 1).\n' +
        '$$\n' +
        'Il s’agit du produit de **trois entiers consécutifs** :\n' +
        '- Parmi trois entiers consécutifs, au moins l’un d’eux est pair, donc le produit est multiple de $2$.\n' +
        '- Parmi trois entiers consécutifs, exactement l’un d’eux est multiple de $3$, donc le produit est multiple de $3$.\n\n' +
        'Un entier qui est à la fois multiple de $2$ et de $3$ (qui n’ont aucun diviseur commun autre que $1$) est nécessairement **multiple de $2 \\times 3 = 6$**.\n\n' +
        '**2. Carré d’un impair diminué de $1$**\n\n' +
        'Tout entier naturel impair s’écrit sous la forme $2k + 1$ avec $k \\in \\mathbb{N}$. Alors :\n' +
        '$$\n' +
        '(2k + 1)^2 - 1 = (4k^2 + 4k + 1) - 1 = 4k^2 + 4k = 4k(k + 1).\n' +
        '$$\n' +
        'Or $k$ et $k + 1$ sont deux entiers consécutifs, donc l’un des deux est pair : leur produit $k(k + 1)$ est pair, c’est-à-dire qu’il existe un entier $m$ tel que $k(k + 1) = 2m$.\n' +
        'Par conséquent :\n' +
        '$$\n' +
        '(2k + 1)^2 - 1 = 4 \\times 2m = 8m,\n' +
        '$$\n' +
        'ce qui prouve que $(2k + 1)^2 - 1$ est toujours un **multiple de $8$**.\n\n' +
        '**3. Nombre de diviseurs positifs de $720$**\n\n' +
        'Décomposons $720 = 72 \\times 10 = (2^3 \\times 3^2) \\times (2 \\times 5) = 2^4 \\times 3^2 \\times 5^1$.\n' +
        'Tout diviseur positif de $720$ est de la forme $2^a \\times 3^b \\times 5^c$, où :\n' +
        '- $a \\in \\{0, 1, 2, 3, 4\\}$ ($5$ choix) ;\n' +
        '- $b \\in \\{0, 1, 2\\}$ ($3$ choix) ;\n' +
        '- $c \\in \\{0, 1\\}$ ($2$ choix).\n\n' +
        'Par principe multiplicatif, $720$ possède exactement $5 \\times 3 \\times 2 = 30$ diviseurs positifs.',
      agregNote:
        'Ce défi de 3e pose les jalons directs de la Seconde (arithmétique) et de la Terminale Maths Expertes (petit théorème de Fermat et congruences modulo $8$). S’habituer dès le collège à traduire « impair » par $2k + 1$ est un réflexe décisif.'
    },
    {
      id: 'ex-3e-2-1',
      level: '3e',
      chapterId: '3e-2',
      title: 'Identités remarquables, factorisation et équation produit nul',
      difficulty: 2,
      duration: '15 min',
      tags: ['Identités remarquables', 'Factorisation', 'Équations'],
      statement:
        'On considère l’expression $A(x) = (2x - 3)^2 - (2x - 3)(x + 1)$.\n\n' +
        '1. Développer et réduire $A(x)$.\n\n' +
        '2. Factoriser $A(x)$.\n\n' +
        '3. Résoudre l’équation $A(x) = 0$.\n\n' +
        '4. Résoudre dans $\\mathbb{R}$ les équations : $(E_1) : x^2 = 49$, $(E_2) : 3x^2 - 15 = 0$ et $(E_3) : x^2 + 9 = 0$.',
      hints: [
        'Pour factoriser $A(x)$, repérer le facteur commun $(2x - 3)$ et écrire $(2x - 3)^2 = (2x - 3)(2x - 3)$ avant de mettre $(2x - 3)$ en facteur.',
        'Une équation $x^2 = a$ possède deux solutions ($\\sqrt{a}$ et $-\\sqrt{a}$) si $a > 0$, une seule ($0$) si $a = 0$, et aucune si $a < 0$ !'
      ],
      solution:
        '**1. Développement et réduction de $A(x)$**\n\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'A(x) &= (4x^2 - 12x + 9) - \\bigl[2x^2 + 2x - 3x - 3\\bigr] \\\\\n' +
        '&= 4x^2 - 12x + 9 - (2x^2 - x - 3) \\\\\n' +
        '&= 4x^2 - 12x + 9 - 2x^2 + x + 3 \\\\\n' +
        '&= 2x^2 - 11x + 12.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '**2. Factorisation de $A(x)$**\n\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'A(x) &= (2x - 3)(2x - 3) - (2x - 3)(x + 1) \\\\\n' +
        '&= (2x - 3)\\bigl[(2x - 3) - (x + 1)\\bigr] \\\\\n' +
        '&= (2x - 3)(2x - 3 - x - 1) \\\\\n' +
        '&= (2x - 3)(x - 4).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '*(Vérification : $(2x - 3)(x - 4) = 2x^2 - 8x - 3x + 12 = 2x^2 - 11x + 12$. Concordance parfaite !)*\n\n' +
        '**3. Résolution de $A(x) = 0$**\n\n' +
        'Utilisons la forme factorisée : $(2x - 3)(x - 4) = 0$.\n' +
        'Un produit de facteurs est nul si et seulement si au moins l’un des facteurs est nul :\n' +
        '$$\n' +
        '2x - 3 = 0 \\quad \\text{ou} \\quad x - 4 = 0 \\iff x = \\frac{3}{2} \\quad \\text{ou} \\quad x = 4.\n' +
        '$$\n' +
        'Les solutions sont **$x = 1{,}5$** et **$x = 4$**.\n\n' +
        '**4. Résolution des équations $x^2 = a$**\n\n' +
        '- $(E_1) : x^2 = 49$. Comme $49 > 0$, il y a deux solutions : $x = 7$ et $x = -7$.\n' +
        '- $(E_2) : 3x^2 - 15 = 0 \\iff x^2 = 5$. Comme $5 > 0$, il y a deux solutions : $x = \\sqrt{5}$ et $x = -\\sqrt{5}$.\n' +
        '- $(E_3) : x^2 + 9 = 0 \\iff x^2 = -9$. Un carré étant toujours positif ou nul, cette équation n’admet **aucune solution réelle**.',
      agregNote:
        'Piège redoutable du Brevet sur $x^2 = 49$ : oublier la solution négative $-7$ ! Et sur $A(x) = 0$, toujours rédiger la phrase rituelle : « Un produit de facteurs est nul si et seulement si l’un au moins des facteurs est nul. »'
    },
    {
      id: 'ex-3e-2-2',
      level: '3e',
      chapterId: '3e-2',
      title: 'Calcul astucieux, différence de carrés et inégalité algébrique (Défi Mention Très Bien)',
      difficulty: 4,
      duration: '25 min',
      tags: ['Identités remarquables', 'Factorisation', 'Mention Très Bien'],
      statement:
        '1. Sans calculatrice, calculer la valeur exacte de $N = 9\\,997^2 - 9\\,996 \\times 9\\,998$ en posant $x = 9\\,997$.\n\n' +
        '2. Factoriser $B(x) = (3x - 2)^2 - (x + 5)^2$, puis résoudre l’équation $B(x) = 0$.\n\n' +
        '3. Démontrer que pour tous nombres réels $a$ et $b$, on a toujours $a^2 + b^2 \\ge 2ab$, et préciser dans quel cas il y a égalité.\n\n' +
        '4. Application : en déduire que pour tout nombre réel strictement positif $x$, on a $x + \\dfrac{1}{x} \\ge 2$.',
      hints: [
        'Pour la question 1, écrire $9\\,996 = x - 1$ et $9\\,998 = x + 1$, puis utiliser $(x - 1)(x + 1) = x^2 - 1$.',
        'Pour la question 3, étudier le signe de la différence $(a^2 + b^2) - 2ab$ en reconnaissant une identité remarquable ! Pour la question 4, appliquer ce résultat avec $a = \\sqrt{x}$ et $b = \\dfrac{1}{\\sqrt{x}}$ (ou mettre $x + \\dfrac{1}{x} - 2$ au même dénominateur).'
      ],
      solution:
        '**1. Calcul astucieux de $N$**\n\n' +
        'Posons $x = 9\\,997$. Alors $9\\,996 = x - 1$ et $9\\,998 = x + 1$. Par l’identité remarquable $(x - 1)(x + 1) = x^2 - 1$ :\n' +
        '$$\n' +
        'N = x^2 - (x - 1)(x + 1) = x^2 - (x^2 - 1) = x^2 - x^2 + 1 = 1.\n' +
        '$$\n' +
        'Ainsi **$N = 1$** (ce résultat vaut $1$ pour n’importe quel nombre $x$ !).\n\n' +
        '**2. Factorisation et résolution de $B(x) = 0$**\n\n' +
        'Reconnaissons une différence de deux carrés $U^2 - V^2 = (U - V)(U + V)$ avec $U = 3x - 2$ et $V = x + 5$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'B(x) &= \\bigl[(3x - 2) - (x + 5)\\bigr]\\bigl[(3x - 2) + (x + 5)\\bigr] \\\\\n' +
        '&= (3x - 2 - x - 5)(3x - 2 + x + 5) \\\\\n' +
        '&= (2x - 7)(4x + 3).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Par règle du produit nul, $B(x) = 0 \\iff 2x - 7 = 0 \\text{ ou } 4x + 3 = 0 \\iff x = \\dfrac{7}{2} \\text{ ou } x = -\\dfrac{3}{4}$.\n\n' +
        '**3. Preuve de $a^2 + b^2 \\ge 2ab$**\n\n' +
        'Pour tous réels $a$ et $b$, calculons la différence :\n' +
        '$$\n' +
        '(a^2 + b^2) - 2ab = a^2 - 2ab + b^2 = (a - b)^2.\n' +
        '$$\n' +
        'Or un carré est toujours positif ou nul : $(a - b)^2 \\ge 0$, d’où **$a^2 + b^2 \\ge 2ab$**.\n' +
        'Il y a égalité si et seulement si $(a - b)^2 = 0$, c’est-à-dire **$a = b$**.\n\n' +
        '**4. Preuve de $x + \\dfrac{1}{x} \\ge 2$ pour $x > 0$**\n\n' +
        'Pour tout réel $x > 0$, réduisons au même dénominateur :\n' +
        '$$\n' +
        'x + \\frac{1}{x} - 2 = \\frac{x^2 - 2x + 1}{x} = \\frac{(x - 1)^2}{x}.\n' +
        '$$\n' +
        'Comme $(x - 1)^2 \\ge 0$ et $x > 0$, ce quotient est positif ou nul, donc **$x + \\dfrac{1}{x} \\ge 2$** (avec égalité si et seulement si $x = 1$).',
      agregNote:
        'Pour comparer deux quantités $A$ et $B$, le réflexe universel du lycée et de la prépa consiste à étudier le signe de $A - B$ en cherchant à faire apparaître un carré. La question 3 est l’inégalité arithmético-géométrique (IAG), pilier de l’optimisation !'
    },
    {
      id: 'ex-3e-3-1',
      level: '3e',
      chapterId: '3e-3',
      title: 'Notion de fonction : images, antécédents et tableau de valeurs',
      difficulty: 1,
      duration: '12 min',
      tags: ['Fonctions', 'Image', 'Antécédent'],
      statement:
        'On considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = 3x^2 - 5x + 2$.\n\n' +
        '1. Calculer les images de $0$, $2$ et $-1$ par la fonction $f$.\n\n' +
        '2. Le point $M(3\\,;\\, 14)$ appartient-il à la courbe représentative $\\mathcal{C}_f$ de la fonction $f$ ?\n\n' +
        '3. Montrer que $f(x) - 2 = x(3x - 5)$, puis déterminer tous les antécédents de $2$ par la fonction $f$.',
      hints: [
        'Pour calculer $f(-1)$, mettre impérativement des parenthèses autour de $-1$ : $(-1)^2 = +1$ (et non $-1$ !).',
        'Chercher les antécédents de $2$ par $f$, c’est résoudre l’équation $f(x) = 2$, c’est-à-dire $f(x) - 2 = 0$.'
      ],
      solution:
        '**1. Calculs d’images**\n\n' +
        '- $f(0) = 3 \\times 0^2 - 5 \\times 0 + 2 = 2$.\n' +
        '- $f(2) = 3 \\times 2^2 - 5 \\times 2 + 2 = 12 - 10 + 2 = 4$.\n' +
        '- $f(-1) = 3 \\times (-1)^2 - 5 \\times (-1) + 2 = 3 \\times 1 + 5 + 2 = 10$.\n\n' +
        '**2. Appartenance du point $M(3\\,;\\, 14)$ à $\\mathcal{C}_f$**\n\n' +
        'Calculons l’image de l’abscisse $x_M = 3$ :\n' +
        '$$\n' +
        'f(3) = 3 \\times 3^2 - 5 \\times 3 + 2 = 27 - 15 + 2 = 14 = y_M.\n' +
        '$$\n' +
        'Comme $f(x_M) = y_M$, le point $M(3\\,;\\, 14)$ **appartient** à la courbe $\\mathcal{C}_f$.\n\n' +
        '**3. Antécédents de $2$ par $f$**\n\n' +
        'Pour tout $x \\in \\mathbb{R}$, $f(x) - 2 = 3x^2 - 5x = x(3x - 5)$.\n' +
        'Résolvons $f(x) = 2 \\iff f(x) - 2 = 0 \\iff x(3x - 5) = 0$.\n' +
        'Par règle du produit nul, $x = 0$ ou $3x - 5 = 0$, soit $x = 0$ ou $x = \\dfrac{5}{3}$.\n' +
        'Le nombre $2$ admet donc **deux antécédents** par $f$ : **$0$** et **$\\dfrac{5}{3}$**.',
      agregNote:
        'Retenez la dissymétrie fondamentale : un nombre $x$ possède au plus **une seule image** $f(x)$, tandis qu’un nombre $y$ peut posséder $0$, $1$, $2$ ou même une infinité d’**antécédents** !'
    },
    {
      id: 'ex-3e-3-2',
      level: '3e',
      chapterId: '3e-3',
      title: 'Optimisation d’aire d’un enclos : démonstration algébrique du maximum',
      difficulty: 3,
      duration: '20 min',
      tags: ['Fonctions', 'Optimisation', 'Aire'],
      statement:
        'Un fermier dispose de $40\\text{ m}$ de grillage pour délimiter un enclos rectangulaire adossé contre un long mur de pierre (il ne pose donc du grillage que sur les $3$ autres côtés).\n' +
        'On note $x$ la longueur (en mètres) de chacun des deux côtés perpendiculaires au mur.\n\n' +
        '1. Quelles sont les valeurs possibles pour $x$ ? Exprimer en fonction de $x$ la longueur du côté parallèle au mur, puis montrer que l’aire de l’enclos est donnée par $A(x) = 40x - 2x^2$.\n\n' +
        '2. Calculer $A(5)$, $A(10)$ et $A(15)$.\n\n' +
        '3. Vérifier par développement que pour tout réel $x$, $A(x) = 200 - 2(x - 10)^2$.\n\n' +
        '4. En déduire rigoureusement l’aire maximale possible de l’enclos ainsi que les dimensions optimales correspondantes.',
      hints: [
        'Le grillage couvre deux côtés de longueur $x$ et un côté parallèle au mur, donc ce troisième côté mesure $40 - 2x$ (qui doit rester positif !).',
        'Pour la question 4, utiliser le fait que $(x - 10)^2 \\ge 0$ pour tout $x$, donc $-2(x - 10)^2 \\le 0$, d’où $A(x) \\le 200$ !'
      ],
      solution:
        '**1. Ensemble de définition et expression de $A(x)$**\n\n' +
        'Les deux côtés perpendiculaires au mur utilisent $2x$ mètres de grillage, donc le côté parallèle au mur mesure $40 - 2x$ mètres.\n' +
        'Les longueurs devant être positives, on impose $x > 0$ et $40 - 2x > 0$, soit **$0 < x < 20$**.\n' +
        'L’aire du rectangle vaut donc :\n' +
        '$$\n' +
        'A(x) = x(40 - 2x) = 40x - 2x^2.\n' +
        '$$\n\n' +
        '**2. Calculs d’images**\n\n' +
        '- $A(5) = 5 \\times 30 = 150\\text{ m}^2$ ;\n' +
        '- $A(10) = 10 \\times 20 = 200\\text{ m}^2$ ;\n' +
        '- $A(15) = 15 \\times 10 = 150\\text{ m}^2$.\n\n' +
        '**3. Forme canonique**\n\n' +
        'Développons le membre de droite :\n' +
        '$$\n' +
        '200 - 2(x - 10)^2 = 200 - 2(x^2 - 20x + 100) = 200 - 2x^2 + 40x - 200 = 40x - 2x^2 = A(x).\n' +
        '$$\n\n' +
        '**4. Aire maximale et dimensions optimales**\n\n' +
        'Pour tout $x \\in ]0\\,;\\, 20[$, un carré étant toujours positif ou nul, $(x - 10)^2 \\ge 0$, donc $-2(x - 10)^2 \\le 0$. En ajoutant $200$ :\n' +
        '$$\n' +
        'A(x) = 200 - 2(x - 10)^2 \\le 200.\n' +
        '$$\n' +
        'De plus, cette borne est effectivement atteinte pour $x = 10$ (car $A(10) = 200$). L’aire maximale de l’enclos est donc **$200\\text{ m}^2$**, obtenue pour une largeur $x = 10\\text{ m}$ et une longueur parallèle au mur de $40 - 2 \\times 10 = 20\\text{ m}$.',
      agregNote:
        'Ce problème d’optimisation fait merveilleusement le pont entre la 3e et la 1re Spécialité (forme canonique du second degré et dérivation). Remarquez la symétrie : $A(5) = A(15) = 150$, car $x = 10$ est l’axe de symétrie de la parabole !'
    },
    {
      id: 'ex-3e-4-1',
      level: '3e',
      chapterId: '3e-4',
      title: 'Fonction affine par deux points et comparaison de tarifs',
      difficulty: 2,
      duration: '15 min',
      tags: ['Fonctions affines', 'Coefficient directeur', 'Brevet'],
      statement:
        '1. Déterminer l’expression algébrique de la fonction affine $f(x) = ax + b$ sachant que $f(-2) = 7$ et $f(3) = -3$.\n\n' +
        '2. Un club de natation propose deux tarifs pour une saison :\n' +
        '- **Tarif A :** $6{,}50\\text{ euros}$ par entrée sans abonnement ;\n' +
        '- **Tarif B :** un abonnement de $36\\text{ euros}$ puis $3{,}50\\text{ euros}$ par entrée.\n' +
        'a) Exprimer le prix $P_A(x)$ et le prix $P_B(x)$ en fonction du nombre $x$ d’entrées, et préciser la nature de chaque fonction.\n' +
        'b) À partir de combien d’entrées le tarif B devient-il strictement plus avantageux que le tarif A ?',
      hints: [
        'Pour une fonction affine, le coefficient directeur vaut $a = \\dfrac{f(x_2) - f(x_1)}{x_2 - x_1}$, puis on trouve l’ordonnée à l’origine $b$ en remplaçant $x$ par $3$ (ou $-2$).',
        'Pour la question 2b, résoudre l’inéquation $P_B(x) < P_A(x)$ et interpréter avec un nombre **entier** d’entrées.'
      ],
      solution:
        '**1. Détermination de $f(x) = ax + b$**\n\n' +
        '- Calcul du coefficient directeur $a$ :\n' +
        '$$\n' +
        'a = \\frac{f(3) - f(-2)}{3 - (-2)} = \\frac{-3 - 7}{3 + 2} = \\frac{-10}{5} = -2.\n' +
        '$$\n' +
        '- Calcul de l’ordonnée à l’origine $b$ : on a $f(x) = -2x + b$. Or $f(3) = -3$, donc :\n' +
        '$$\n' +
        '-2 \\times 3 + b = -3 \\iff -6 + b = -3 \\iff b = 3.\n' +
        '$$\n' +
        'D’où **$f(x) = -2x + 3$**. *(Vérification : $f(-2) = -2(-2) + 3 = 7$ et $f(3) = -6 + 3 = -3$.)*\n\n' +
        '**2. Comparaison des deux tarifs**\n\n' +
        'a) Pour $x$ entrées :\n' +
        '- $P_A(x) = 6{,}5x$ : c’est une **fonction linéaire** (situation de proportionnalité) ;\n' +
        '- $P_B(x) = 3{,}5x + 36$ : c’est une **fonction affine**.\n\n' +
        'b) Le tarif B est strictement plus avantageux que le tarif A lorsque $P_B(x) < P_A(x)$ :\n' +
        '$$\n' +
        '3{,}5x + 36 < 6{,}5x \\iff 36 < 3x \\iff x > 12.\n' +
        '$$\n' +
        'Pour $12$ entrées, les deux tarifs sont égaux ($78\\text{ euros}$). Le tarif B devient strictement plus avantageux à partir de **$13$ entrées**.',
      agregNote:
        'Distinguez bien « strictement plus avantageux » ($x > 12 \\implies$ dès $13$ entrées) de « au moins aussi avantageux » ($x \\ge 12$). Au Brevet, cette précision sur le seuil entier vaut souvent un point complet !'
    },
    {
      id: 'ex-3e-4-2',
      level: '3e',
      chapterId: '3e-4',
      title: 'Pourcentages d’évolution, coefficients multiplicateurs et prix initial',
      difficulty: 3,
      duration: '18 min',
      tags: ['Pourcentages', 'Fonction linéaire', 'Évolutions'],
      statement:
        'Un article subit deux variations de prix successives : d’abord une augmentation de $15\\,\\%$, puis une baisse de $20\\,\\%$.\n\n' +
        '1. Par quel coefficient multiplicateur global $k$ le prix initial a-t-il été multiplié ? En déduire le pourcentage global d’évolution.\n\n' +
        '2. Après ces deux variations, l’article est vendu $138\\text{ euros}$. Quel était son prix initial avant les deux variations ?\n\n' +
        '3. Quel pourcentage d’augmentation (arrondi au dixième de pour cent) faudrait-il appliquer au prix de $138\\text{ euros}$ pour revenir exactement au prix initial ?',
      hints: [
        'Augmenter de $t\\,\\%$ revient à multiplier par $1 + \\dfrac{t}{100}$ ; diminuer de $t\\,\\%$ revient à multiplier par $1 - \\dfrac{t}{100}$.',
        'Pour retrouver le prix initial $P_0$ connaissant le prix final $P_2 = k \\times P_0$, il faut **diviser** par $k$ (et surtout pas rajouter $+8\\,\\%$ !).'
      ],
      solution:
        '**1. Coefficient multiplicateur global et taux global**\n\n' +
        '- Une hausse de $15\\,\\%$ correspond au coefficient multiplicateur $k_1 = 1 + 0{,}15 = 1{,}15$.\n' +
        '- Une baisse de $20\\,\\%$ correspond au coefficient multiplicateur $k_2 = 1 - 0{,}20 = 0{,}80$.\n' +
        'Le coefficient multiplicateur global vaut :\n' +
        '$$\n' +
        'k = k_1 \\times k_2 = 1{,}15 \\times 0{,}80 = 0{,}92.\n' +
        '$$\n' +
        'Comme $0{,}92 = 1 - 0{,}08$, le prix a subi une **baisse globale de $8\\,\\%$**.\n\n' +
        '**2. Calcul du prix initial $P_0$**\n\n' +
        'On a $0{,}92 \\times P_0 = 138$, d’où :\n' +
        '$$\n' +
        'P_0 = \\frac{138}{0{,}92} = 150\\text{ euros}.\n' +
        '$$\n' +
        '*(Vérification : $150 \\times 1{,}15 = 172{,}50\\text{ euros}$, puis $172{,}50 \\times 0{,}80 = 138\\text{ euros}$.)*\n\n' +
        '**3. Taux d’évolution réciproque**\n\n' +
        'Pour passer de $138\\text{ euros}$ à $150\\text{ euros}$, le coefficient multiplicateur vaut :\n' +
        '$$\n' +
        'k\' = \\frac{150}{138} = \\frac{1}{0{,}92} = \\frac{25}{23} \\approx 1{,}08696.\n' +
        '$$\n' +
        'Or $k\' - 1 \\approx 0{,}08696$, soit une augmentation d’environ **$8{,}7\\,\\%$**.',
      agregNote:
        'Retenir que le pourcentage réciproque d’une baisse de $8\\,\\%$ est $+8{,}7\\,\\%$ (et non $+8\\,\\%$) est l’une des notions les plus récurrentes de la 3e à la Seconde (Information chiffrée).'
    },
    {
      id: 'ex-3e-5-1',
      level: '3e',
      chapterId: '3e-5',
      title: 'Théorème de Thalès (configuration papillon), réciproque et homothétie',
      difficulty: 2,
      duration: '18 min',
      tags: ['Thalès', 'Papillon', 'Homothétie'],
      statement:
        'Deux droites $(AD)$ et $(BE)$ sont sécantes en un point $C$ tel que $C \\in [AD]$ et $C \\in [BE]$ (configuration papillon).\n' +
        'On donne $CA = 4{,}5\\text{ cm}$, $CB = 6\\text{ cm}$, $CD = 3\\text{ cm}$ et $AB = 7{,}5\\text{ cm}$.\n\n' +
        '1. On suppose que $(AB) \\parallel (DE)$. Calculer les longueurs exactes $CE$ et $DE$.\n\n' +
        '2. Par quelle homothétie de centre $C$ le triangle $CDE$ est-il l’image du triangle $CAB$ ? Préciser le signe et la valeur exacte de son rapport $k$.\n\n' +
        '3. On place sur la demi-droite $[CA)$ le point $F$ tel que $CF = 7{,}5\\text{ cm}$ et sur la demi-droite $[CB)$ le point $G$ tel que $CG = 10\\text{ cm}$. Les droites $(FG)$ et $(AB)$ sont-elles parallèles ?',
      hints: [
        'Dans une homothétie en configuration papillon (points de part et d’autre du centre $C$), le rapport $k$ est **négatif** !',
        'Pour la question 3, comparer les quotients $\\dfrac{CA}{CF}$ et $\\dfrac{CB}{CG}$ **et** vérifier impérativement que les points sont alignés dans le même ordre !'
      ],
      solution:
        '**1. Calculs de $CE$ et $DE$ par le théorème de Thalès**\n\n' +
        'Les droites $(AD)$ et $(BE)$ sont sécantes en $C$, et $(AB) \\parallel (DE)$. D’après le **théorème de Thalès** :\n' +
        '$$\n' +
        '\\frac{CD}{CA} = \\frac{CE}{CB} = \\frac{DE}{AB}, \\qquad \\text{soit} \\qquad \\frac{3}{4{,}5} = \\frac{CE}{6} = \\frac{DE}{7{,}5}.\n' +
        '$$\n' +
        'Or $\\dfrac{3}{4{,}5} = \\dfrac{2}{3}$, donc :\n' +
        '- $CE = \\dfrac{2}{3} \\times 6 = 4\\text{ cm}$ ;\n' +
        '- $DE = \\dfrac{2}{3} \\times 7{,}5 = 5\\text{ cm}$.\n\n' +
        '**2. Homothétie transformant $CAB$ en $CDE$**\n\n' +
        'Puisque $D$ et $A$ sont de part et d’autre du centre $C$ (ainsi que $E$ et $B$) et que $\\dfrac{CD}{CA} = \\dfrac{2}{3}$, le triangle $CDE$ est l’image du triangle $CAB$ par l’**homothétie de centre $C$ et de rapport $k = -\\dfrac{2}{3}$**.\n\n' +
        '**3. Parallélisme de $(FG)$ et $(AB)$**\n\n' +
        'Calculons séparément les rapports :\n' +
        '- $\\dfrac{CA}{CF} = \\dfrac{4{,}5}{7{,}5} = \\dfrac{45}{75} = \\dfrac{3}{5} = 0{,}6$ ;\n' +
        '- $\\dfrac{CB}{CG} = \\dfrac{6}{10} = \\dfrac{3}{5} = 0{,}6$.\n\n' +
        'On a $\\dfrac{CA}{CF} = \\dfrac{CB}{CG}$. De plus, les points $C, A, F$ d’une part et $C, B, G$ d’autre part sont alignés **dans le même ordre** (puisque $F \\in [CA)$ avec $CF > CA$ et $G \\in [CB)$ avec $CG > CB$).\n' +
        'D’après la **réciproque du théorème de Thalès**, les droites **$(FG)$ et $(AB)$ sont parallèles**.',
      agregNote:
        'Dans la réciproque de Thalès, la phrase « alignés dans le même ordre » est indispensable et vérifiée systématiquement par les correcteurs du Brevet : deux rapports égaux sans le même ordre ne donnent pas deux droites parallèles !'
    },
    {
      id: 'ex-3e-5-2',
      level: '3e',
      chapterId: '3e-5',
      title: 'Double Thalès, rapport d’aires et homothétie (Défi Mention Très Bien)',
      difficulty: 4,
      duration: '25 min',
      tags: ['Thalès', 'Homothétie', 'Aires', 'Mention Très Bien'],
      statement:
        'Dans un triangle $ABC$, la parallèle à $(BC)$ passant par un point $M \\in [AB]$ coupe $[AC]$ en $N$. On suppose que $\\dfrac{AM}{AB} = \\dfrac{3}{5}$ et que l’aire du triangle $ABC$ vaut $50\\text{ cm}^2$.\n\n' +
        '1. Montrer que le triangle $AMN$ est une réduction du triangle $ABC$, puis calculer l’aire exacte du triangle $AMN$ et celle du trapèze $BMNC$.\n\n' +
        '2. On trace ensuite la parallèle à $(AB)$ passant par $N$ ; elle coupe $[BC]$ en $P$.\n' +
        'Calculer les rapports $\\dfrac{CN}{CA}$ et $\\dfrac{CP}{CB}$, puis démontrer que $\\dfrac{BP}{BC} = \\dfrac{AM}{AB}$.\n\n' +
        '3. Démontrer que le quadrilatère $MBPN$ est un parallélogramme et calculer son aire exacte en $\\text{cm}^2$.',
      hints: [
        'Dans une réduction de rapport $k$, les longueurs sont multipliées par $k$, mais les **aires sont multipliées par $k^2$** !',
        'Pour l’aire du parallélogramme $MBPN$, soustraire les aires des deux triangles réduits $AMN$ et $NPC$ à l’aire totale du triangle $ABC$ !'
      ],
      solution:
        '**1. Aires du triangle $AMN$ et du trapèze $BMNC$**\n\n' +
        'Par le théorème de Thalès dans $ABC$ avec $(MN) \\parallel (BC)$, $\\dfrac{AM}{AB} = \\dfrac{AN}{AC} = \\dfrac{MN}{BC} = \\dfrac{3}{5}$. Le triangle $AMN$ est donc l’image de $ABC$ par l’homothétie de centre $A$ et de rapport $k = \\dfrac{3}{5}$.\n' +
        'Les aires sont multipliées par $k^2 = \\left(\\dfrac{3}{5}\\right)^2 = \\dfrac{9}{25}$ :\n' +
        '$$\n' +
        '\\mathcal{A}_{AMN} = \\frac{9}{25} \\times 50 = 18\\text{ cm}^2.\n' +
        '$$\n' +
        'L’aire du trapèze $BMNC$ vaut donc :\n' +
        '$$\n' +
        '\\mathcal{A}_{BMNC} = \\mathcal{A}_{ABC} - \\mathcal{A}_{AMN} = 50 - 18 = 32\\text{ cm}^2.\n' +
        '$$\n\n' +
        '**2. Double configuration de Thalès**\n\n' +
        'Comme $N \\in [AC]$ et $\\dfrac{AN}{AC} = \\dfrac{3}{5}$, on a :\n' +
        '$$\n' +
        '\\frac{CN}{CA} = 1 - \\frac{AN}{AC} = 1 - \\frac{3}{5} = \\frac{2}{5}.\n' +
        '$$\n' +
        'Dans le triangle $ABC$, $N \\in [CA]$, $P \\in [CB]$ et $(NP) \\parallel (AB)$. Par le théorème de Thalès :\n' +
        '$$\n' +
        '\\frac{CP}{CB} = \\frac{CN}{CA} = \\frac{2}{5}.\n' +
        '$$\n' +
        'Enfin, comme $P \\in [BC]$, $\\dfrac{BP}{BC} = 1 - \\dfrac{CP}{CB} = 1 - \\dfrac{2}{5} = \\dfrac{3}{5} = \\dfrac{AM}{AB}$.\n\n' +
        '**3. Parallélogramme $MBPN$ et calcul de son aire**\n\n' +
        '- Par construction, $(MN) \\parallel (BC)$ donc $(MN) \\parallel (BP)$, et $(NP) \\parallel (AB)$ donc $(NP) \\parallel (MB)$. Un quadrilatère ayant ses côtés opposés deux à deux parallèles est un **parallélogramme**.\n' +
        '- Le triangle $NPC$ est une réduction de $ABC$ de rapport $k\' = \\dfrac{2}{5}$, donc son aire vaut :\n' +
        '$$\n' +
        '\\mathcal{A}_{NPC} = \\left(\\frac{2}{5}\\right)^2 \\times 50 = \\frac{4}{25} \\times 50 = 8\\text{ cm}^2.\n' +
        '$$\n' +
        'Comme le triangle $ABC$ est partitionné en $AMN$, $NPC$ et $MBPN$, l’aire du parallélogramme vaut :\n' +
        '$$\n' +
        '\\mathcal{A}_{MBPN} = 50 - 18 - 8 = 24\\text{ cm}^2.\n' +
        '$$',
      agregNote:
        'En généralisant avec $k = \\frac{AM}{AB} \\in ]0, 1[$, l’aire du parallélogramme vaut $\\bigl(1 - k^2 - (1 - k)^2\\bigr)\\mathcal{A}_{ABC} = 2k(1 - k)\\mathcal{A}_{ABC}$, qui est maximale pour $k = \\frac{1}{2}$ (la moitié de l’aire du triangle !).'
    },
    {
      id: 'ex-3e-6-1',
      level: '3e',
      chapterId: '3e-6',
      title: 'Trigonométrie dans le triangle rectangle : problème du phare',
      difficulty: 2,
      duration: '15 min',
      tags: ['Trigonométrie', 'Tangente', 'Brevet'],
      statement:
        'Du sommet $S$ d’un phare vertical $[PS]$ de hauteur $PS = 45\\text{ m}$ (pied $P$ au niveau de la mer), un gardien observe un bateau $B$ en mer. L’angle de dépression (entre l’horizontale au sommet et la ligne de visée $[SB]$) mesure $18^\\circ$.\n\n' +
        '1. Justifier que l’angle $\\widehat{PBS}$ vaut également $18^\\circ$.\n\n' +
        '2. Calculer la distance horizontale $PB$ du bateau au pied du phare, arrondie au mètre près (on donne $\\tan(18^\\circ) \\approx 0{,}3249$).\n\n' +
        '3. Un deuxième bateau $C$ se situe dans le même alignement à $90\\text{ m}$ du pied du phare. Calculer la mesure de l’angle $\\widehat{PCS}$ arrondie au degré près (on donne $\\arctan(0{,}5) \\approx 26{,}57^\\circ$).',
      hints: [
        'L’horizontale au sommet $S$ et la surface horizontale $(PB)$ sont parallèles : les angles de dépression et d’élévation sont alternes-internes !',
        'Dans le triangle $PSB$ rectangle en $P$, on connaît le côté **opposé** ($PS$) et on cherche le côté **adjacent** ($PB$) : utiliser $\\tan$.'
      ],
      solution:
        '**1. Égalité des angles**\n\n' +
        'La droite horizontale passant par $S$ et la droite $(PB)$ (surface de la mer) sont parallèles et coupées par la sécante $(SB)$. L’angle de dépression en $S$ et l’angle $\\widehat{PBS}$ sont **alternes-internes**, donc $\\widehat{PBS} = 18^\\circ$.\n\n' +
        '**2. Distance $PB$ du premier bateau**\n\n' +
        'Dans le triangle $PSB$ rectangle en $P$ :\n' +
        '$$\n' +
        '\\tan\\!\\left(\\widehat{PBS}\\right) = \\frac{PS}{PB} \\implies PB = \\frac{PS}{\\tan(18^\\circ)} = \\frac{45}{\\tan(18^\\circ)} \\approx \\frac{45}{0{,}3249} \\approx 138{,}5\\text{ m}.\n' +
        '$$\n' +
        'Arrondie au mètre près, la distance du bateau $B$ au pied du phare est **$138\\text{ m}$** (ou $138{,}5\\text{ m}$ au dixième près, $138{,}496\\dots$ arrondi à $138\\text{ m}$).\n\n' +
        '**3. Angle $\\widehat{PCS}$ pour le deuxième bateau**\n\n' +
        'Dans le triangle $PSC$ rectangle en $P$ :\n' +
        '$$\n' +
        '\\tan\\!\\left(\\widehat{PCS}\\right) = \\frac{PS}{PC} = \\frac{45}{90} = 0{,}5.\n' +
        '$$\n' +
        'À la calculatrice (touche $\\arctan$ ou $\\tan^{-1}$ en mode **Degrés**), on trouve $\\widehat{PCS} \\approx 26{,}57^\\circ$, soit **$27^\\circ$** arrondi au degré près.',
      agregNote:
        'Vérification de cohérence au Brevet : un angle de $18^\\circ$ est petit, donc le bateau est nettement plus loin que la hauteur du phare ($138\\text{ m} > 45\\text{ m}$) ; si vous aviez multiplié par $\\tan(18^\\circ)$ au lieu de diviser, vous auriez trouvé $14{,}6\\text{ m}$, incohérent ! Et vérifiez toujours que la calculatrice est réglée en **Degrés**.'
    },
    {
      id: 'ex-3e-6-2',
      level: '3e',
      chapterId: '3e-6',
      title: 'Relations fondamentales $\\cos^2(\\alpha) + \\sin^2(\\alpha) = 1$ et calculs exacts',
      difficulty: 3,
      duration: '18 min',
      tags: ['Trigonométrie', 'Calcul exact', 'Identités'],
      statement:
        'Soit $\\alpha$ la mesure d’un angle aigu d’un triangle rectangle telle que $\\cos(\\alpha) = \\dfrac{5}{13}$.\n\n' +
        '1. Sans déterminer la mesure de l’angle $\\alpha$, calculer les valeurs **exactes** (sous forme de fractions irréductibles) de $\\sin(\\alpha)$ et $\\tan(\\alpha)$.\n\n' +
        '2. Démontrer que pour tout angle aigu $\\alpha$, on a l’identité :\n' +
        '$$\n' +
        '1 + \\tan^2(\\alpha) = \\frac{1}{\\cos^2(\\alpha)}.\n' +
        '$$\n\n' +
        '3. Vérifier cette identité avec les valeurs exactes obtenues à la question 1.',
      hints: [
        'Utiliser la relation fondamentale $\\cos^2(\\alpha) + \\sin^2(\\alpha) = 1$, puis se rappeler que pour un angle aigu, $\\sin(\\alpha) > 0$.',
        'Pour la question 2, remplacer $\\tan(\\alpha)$ par $\\dfrac{\\sin(\\alpha)}{\\cos(\\alpha)}$ et réduire $1 + \\dfrac{\\sin^2(\\alpha)}{\\cos^2(\\alpha)}$ au même dénominateur !'
      ],
      solution:
        '**1. Calculs exacts de $\\sin(\\alpha)$ et $\\tan(\\alpha)$**\n\n' +
        'D’après la relation fondamentale de la trigonométrie, $\\cos^2(\\alpha) + \\sin^2(\\alpha) = 1$, d’où :\n' +
        '$$\n' +
        '\\sin^2(\\alpha) = 1 - \\cos^2(\\alpha) = 1 - \\left(\\frac{5}{13}\\right)^2 = 1 - \\frac{25}{169} = \\frac{144}{169}.\n' +
        '$$\n' +
        'Comme $\\alpha$ est un angle aigu, $\\sin(\\alpha) > 0$, donc :\n' +
        '$$\n' +
        '\\sin(\\alpha) = \\sqrt{\\frac{144}{169}} = \\frac{12}{13}.\n' +
        '$$\n' +
        'Puis, à l’aide de $\\tan(\\alpha) = \\dfrac{\\sin(\\alpha)}{\\cos(\\alpha)}$ :\n' +
        '$$\n' +
        '\\tan(\\alpha) = \\frac{\\frac{12}{13}}{\\frac{5}{13}} = \\frac{12}{5}.\n' +
        '$$\n\n' +
        '**2. Démonstration de $1 + \\tan^2(\\alpha) = \\dfrac{1}{\\cos^2(\\alpha)}$**\n\n' +
        'Comme $\\alpha$ est aigu, $\\cos(\\alpha) \\neq 0$, et :\n' +
        '$$\n' +
        '1 + \\tan^2(\\alpha) = 1 + \\frac{\\sin^2(\\alpha)}{\\cos^2(\\alpha)} = \\frac{\\cos^2(\\alpha) + \\sin^2(\\alpha)}{\\cos^2(\\alpha)} = \\frac{1}{\\cos^2(\\alpha)}.\n' +
        '$$\n\n' +
        '**3. Vérification numérique**\n\n' +
        '- Membre de gauche : $1 + \\left(\\dfrac{12}{5}\\right)^2 = 1 + \\dfrac{144}{25} = \\dfrac{169}{25}$.\n' +
        '- Membre de droite : $\\dfrac{1}{(5/13)^2} = \\dfrac{1}{25/169} = \\dfrac{169}{25}$.\n' +
        'Les deux membres sont bien identiques.',
      agregNote:
        'L’identité $1 + \\tan^2(\\alpha) = \\frac{1}{\\cos^2(\\alpha)}$ est un classique qui réapparaîtra en Terminale (dérivée de la fonction tangente) et en Prépa. Remarquez encore le triplet pythagoricien $(5, 12, 13)$ !'
    },
    {
      id: 'ex-3e-7-1',
      level: '3e',
      chapterId: '3e-7',
      title: 'Section plane d’une sphère et volume d’une boule',
      difficulty: 2,
      duration: '15 min',
      tags: ['Espace', 'Sphère', 'Pythagore'],
      statement:
        'On considère une sphère $\\mathcal{S}$ de centre $O$ et de rayon $R = 13\\text{ cm}$.\n' +
        'On coupe cette sphère par un plan $\\mathcal{P}$ situé à une distance $OH = 5\\text{ cm}$ du centre $O$ (où $H$ est le projeté orthogonal de $O$ sur $\\mathcal{P}$).\n\n' +
        '1. Quelle est la nature de la section de la sphère $\\mathcal{S}$ par le plan $\\mathcal{P}$ ?\n\n' +
        '2. Soit $M$ un point de cette section. Calculer le rayon exact $r = HM$ du cercle de section.\n\n' +
        '3. Calculer l’aire exacte de la sphère $\\mathcal{S}$ et le volume exact (en $\\text{cm}^3$) de la boule de rayon $13\\text{ cm}$, puis arrondir ce volume au $\\text{cm}^3$ près.',
      hints: [
        'Le segment $[OH]$ est perpendiculaire au plan $\\mathcal{P}$, donc le triangle $OHM$ est rectangle en $H$, d’hypoténuse $OM = R = 13\\text{ cm}$.',
        'Rappeler les formules : aire d’une sphère $\\mathcal{A} = 4\\pi R^2$, volume d’une boule $\\mathcal{V} = \\dfrac{4}{3}\\pi R^3$.'
      ],
      solution:
        '**1. Nature de la section**\n\n' +
        'Comme la distance $OH = 5\\text{ cm}$ est strictement inférieure au rayon $R = 13\\text{ cm}$, la section de la sphère $\\mathcal{S}$ par le plan $\\mathcal{P}$ est un **cercle de centre $H$**.\n\n' +
        '**2. Rayon $r = HM$ du cercle de section**\n\n' +
        'La droite $(OH)$ étant perpendiculaire au plan $\\mathcal{P}$, elle est perpendiculaire à la droite $(HM)$ contenue dans $\\mathcal{P}$ : le triangle $OHM$ est donc rectangle en $H$.\n' +
        'De plus, $M$ appartient à la sphère $\\mathcal{S}$, donc $OM = R = 13\\text{ cm}$. D’après le théorème de Pythagore :\n' +
        '$$\n' +
        'OM^2 = OH^2 + HM^2 \\implies HM^2 = 13^2 - 5^2 = 169 - 25 = 144.\n' +
        '$$\n' +
        'Comme $HM > 0$, le rayon du cercle de section vaut exactement **$r = 12\\text{ cm}$**.\n\n' +
        '**3. Aire de la sphère et volume de la boule**\n\n' +
        '- Aire de la sphère :\n' +
        '$$\n' +
        '\\mathcal{A} = 4\\pi R^2 = 4\\pi \\times 13^2 = 676\\pi\\text{ cm}^2.\n' +
        '$$\n' +
        '- Volume de la boule :\n' +
        '$$\n' +
        '\\mathcal{V} = \\frac{4}{3}\\pi R^3 = \\frac{4}{3}\\pi \\times 13^3 = \\frac{8\\,788}{3}\\pi\\text{ cm}^3.\n' +
        '$$\n' +
        'Comme $\\dfrac{8\\,788}{3} \\times \\pi \\approx 9\\,202{,}77$, le volume arrondi au $\\text{cm}^3$ près est **$9\\,203\\text{ cm}^3$** (soit environ $9{,}2\\text{ L}$).',
      agregNote:
        'Ne confondez pas *sphère* (la surface creuse, qui a une aire $4\\pi R^2$) et *boule* (le solide plein, qui a un volume $\\frac{4}{3}\\pi R^3$). Moyen mnémotechnique : l’aire a un exposant $2$ ($R^2$), le volume un exposant $3$ ($R^3$) avec un $3$ au dénominateur !'
    },
    {
      id: 'ex-3e-7-2',
      level: '3e',
      chapterId: '3e-7',
      title: 'Verre conique à mi-hauteur vs mi-volume (Défi Mention Très Bien)',
      difficulty: 4,
      duration: '25 min',
      tags: ['Agrandissement-réduction', 'Cône', 'Volumes', 'Mention Très Bien'],
      statement:
        'Un verre à cocktail a la forme d’un cône de révolution de hauteur $H = 12\\text{ cm}$ et de rayon de base $R = 6\\text{ cm}$ (pointe vers le bas).\n\n' +
        '1. Calculer le volume exact $\\mathcal{V}$ de ce verre en $\\text{cm}^3$, puis vérifier qu’il dépasse $45\\text{ cL}$.\n\n' +
        '2. On verse du jus de fruits jusqu’à **mi-hauteur** ($h = 6\\text{ cm}$).\n' +
        'a) Quel est le rapport de réduction $k$ du petit cône de liquide par rapport au verre entier ?\n' +
        'b) Quelle fraction exacte du volume total du verre est remplie ? Calculer le volume de liquide $\\mathcal{V}_1$ en $\\text{cm}^3$.\n\n' +
        '3. On souhaite maintenant remplir le verre exactement à **la moitié de son volume total**. On note $h_2$ la hauteur de liquide correspondante et $k_2 = \\dfrac{h_2}{12}$ le rapport de réduction associé.\n' +
        'Montrer que $k_2^3 = \\dfrac{1}{2}$, puis déterminer un encadrement de $h_2$ au millimètre près (on donne $0{,}79^3 \\approx 0{,}4930$ et $0{,}80^3 = 0{,}512$).',
      hints: [
        'Dans une réduction de rapport $k$, les longueurs sont multipliées par $k$, les aires par $k^2$, et les **volumes par $k^3$** !',
        'Pour la question 3, écrire $\\mathcal{V}_2 = k_2^3 \\mathcal{V} = \\dfrac{1}{2}\\mathcal{V}$ pour obtenir $k_2^3 = 0{,}5$, puis encadrer $k_2$ entre $0{,}79$ et $0{,}80$ avant de multiplier par $12$ !'
      ],
      solution:
        '**1. Volume total du verre**\n\n' +
        '$$\n' +
        '\\mathcal{V} = \\frac{1}{3}\\pi R^2 H = \\frac{1}{3}\\pi \\times 6^2 \\times 12 = 144\\pi\\text{ cm}^3.\n' +
        '$$\n' +
        'Or $144\\pi \\approx 452{,}4\\text{ cm}^3 = 452{,}4\\text{ mL} = 45{,}24\\text{ cL} > 45\\text{ cL}$.\n\n' +
        '**2. Remplissage à mi-hauteur ($h = 6\\text{ cm}$)**\n\n' +
        'a) La surface du liquide étant parallèle à la base du cône, le cône de liquide est une réduction du cône initial de rapport :\n' +
        '$$\n' +
        'k = \\frac{h}{H} = \\frac{6}{12} = \\frac{1}{2}.\n' +
        '$$\n' +
        'b) Dans une réduction de rapport $k$, les volumes sont multipliés par $k^3 = \\left(\\dfrac{1}{2}\\right)^3 = \\dfrac{1}{8}$.\n' +
        'Ainsi, à mi-hauteur, le verre n’est rempli qu’au **huitième ($12{,}5\\,\\%$)** de sa capacité ! Le volume de liquide vaut :\n' +
        '$$\n' +
        '\\mathcal{V}_1 = \\frac{1}{8}\\mathcal{V} = \\frac{144\\pi}{8} = 18\\pi\\text{ cm}^3 \\approx 56{,}5\\text{ cm}^3.\n' +
        '$$\n\n' +
        '**3. Hauteur $h_2$ correspondant à la moitié du volume**\n\n' +
        'Le volume de liquide vaut $\\mathcal{V}_2 = k_2^3 \\mathcal{V}$. On impose $\\mathcal{V}_2 = \\dfrac{1}{2}\\mathcal{V}$, soit (après simplification par $\\mathcal{V} > 0$) :\n' +
        '$$\n' +
        'k_2^3 = \\frac{1}{2} = 0{,}5.\n' +
        '$$\n' +
        'D’après les valeurs données, $0{,}79^3 \\approx 0{,}4930 < 0{,}5 < 0{,}512 = 0{,}80^3$, donc $0{,}79 < k_2 < 0{,}80$.\n' +
        'En multipliant par $H = 12\\text{ cm}$ :\n' +
        '$$\n' +
        '12 \\times 0{,}79 < h_2 < 12 \\times 0{,}80 \\iff 9{,}48 < h_2 < 9{,}60.\n' +
        '$$\n' +
        '*(Plus précisément, $h_2 = 12 \\times 2^{-1/3} \\approx 9{,}52\\text{ cm}$.)*\n' +
        'Il faut donc remplir le verre sur environ **$9{,}5\\text{ cm}$** (soit près de $80\\,\\%$ de la hauteur !) pour obtenir la moitié du volume !',
      agregNote:
        'Un résultat contre-intuitif qui a piégé plus d’un convive : dans un verre conique, les $2{,}5$ derniers centimètres du haut contiennent exactement autant de liquide que les $9{,}5$ premiers centimètres du bas ! C’est l’illustration parfaite de la loi cubique $k^3$.'
    },
    {
      id: 'ex-3e-8-1',
      level: '3e',
      chapterId: '3e-8',
      title: 'Statistiques complètes et probabilités à deux épreuves sans remise',
      difficulty: 2,
      duration: '15 min',
      tags: ['Probabilités', 'Statistiques', 'Arbre pondéré', 'Brevet'],
      statement:
        '**Partie A — Statistiques**\n' +
        'Voici les temps (en secondes) réalisés par $7$ nageurs sur $50\\text{ m}$ : $26{,}4\\,;\\, 28{,}1\\,;\\, 25{,}9\\,;\\, 27{,}5\\,;\\, 26{,}8\\,;\\, 29{,}4\\,;\\, 27{,}0$.\n' +
        'Calculer la moyenne (au dixième près), la médiane et l’étendue de cette série.\n\n' +
        '**Partie B — Probabilités à deux épreuves**\n' +
        'Une urne opaque contient $3$ boules rouges et $2$ boules bleues, indiscernables au toucher. On tire successivement et **sans remise** deux boules de l’urne.\n' +
        '1. Construire l’arbre pondéré modélisant cette expérience (ou préciser les probabilités sur chaque branche).\n' +
        '2. Calculer la probabilité de tirer deux boules de la même couleur.\n' +
        '3. En déduire la probabilité de tirer deux boules de couleurs différentes.',
      hints: [
        'Pour l’étendue : différence entre la valeur maximale et la valeur minimale.',
        'Attention aux mots **« sans remise »** : au deuxième tirage, il ne reste plus que $4$ boules dans l’urne !'
      ],
      solution:
        '**Partie A — Statistiques**\n\n' +
        'Ordonnons les $7$ temps par ordre croissant :\n' +
        '$$\n' +
        '25{,}9 < 26{,}4 < 26{,}8 < 27{,}0 < 27{,}5 < 28{,}1 < 29{,}4.\n' +
        '$$\n' +
        '- **Moyenne :** $\\bar{x} = \\dfrac{25{,}9 + 26{,}4 + 26{,}8 + 27{,}0 + 27{,}5 + 28{,}1 + 29{,}4}{7} = \\dfrac{191{,}1}{7} = 27{,}3\\text{ s}$ (valeur exacte !).\n' +
        '- **Médiane :** $7$ étant impair, la médiane est la $4^{\\text{e}}$ valeur, soit **$\\text{Me} = 27{,}0\\text{ s}$**.\n' +
        '- **Étendue :** $e = 29{,}4 - 25{,}9 = 3{,}5\\text{ s}$.\n\n' +
        '**Partie B — Probabilités sans remise**\n\n' +
        '**1.** Au $1^{\\text{er}}$ tirage ($5$ boules) : $P(R_1) = \\dfrac{3}{5}$ et $P(B_1) = \\dfrac{2}{5}$.\n' +
        'Au $2^{\\text{e}}$ tirage ($4$ boules restantes) :\n' +
        '- si la $1^{\\text{re}}$ était rouge (il reste $2$ rouges et $2$ bleues) : $P_{R_1}(R_2) = \\dfrac{2}{4} = \\dfrac{1}{2}$ et $P_{R_1}(B_2) = \\dfrac{2}{4} = \\dfrac{1}{2}$ ;\n' +
        '- si la $1^{\\text{re}}$ était bleue (il reste $3$ rouges et $1$ bleue) : $P_{B_1}(R_2) = \\dfrac{3}{4}$ et $P_{B_1}(B_2) = \\dfrac{1}{4}$.\n\n' +
        '**2.** L’événement $M$ « tirer deux boules de la même couleur » réunit les issues incompatibles $(R, R)$ et $(B, B)$ :\n' +
        '$$\n' +
        'P(M) = P(R, R) + P(B, B) = \\frac{3}{5} \\times \\frac{2}{4} + \\frac{2}{5} \\times \\frac{1}{4} = \\frac{6}{20} + \\frac{2}{20} = \\frac{8}{20} = \\frac{2}{5} = 0{,}4.\n' +
        '$$\n\n' +
        '**3.** L’événement « deux boules de couleurs différentes » est l’événement contraire $\\overline{M}$, donc :\n' +
        '$$\n' +
        'P(\\overline{M}) = 1 - P(M) = 1 - \\frac{2}{5} = \\frac{3}{5} = 0{,}6.\n' +
        '$$\n' +
        '*(Vérification directe : $P(R, B) + P(B, R) = \\frac{3}{5}\\times\\frac{2}{4} + \\frac{2}{5}\\times\\frac{3}{4} = \\frac{12}{20} = \\frac{3}{5}$.)*',
      agregNote:
        'En probabilités au Brevet, vérifiez systématiquement que la somme des probabilités des $4$ feuilles de l’arbre vaut exactement $1$ ($\\frac{6+6+6+2}{20} = 1$). Et utilisez l’événement contraire $1 - P(M)$ dès que l’énoncé dit « En déduire » !'
    },
    {
      id: 'ex-3e-8-2',
      level: '3e',
      chapterId: '3e-8',
      title: 'Algorithmique Scratch : frise géométrique et boucle de calcul',
      difficulty: 3,
      duration: '18 min',
      tags: ['Scratch', 'Algorithmique', 'Polygones', 'Brevet'],
      statement:
        '**Partie A — Tracé d’une frise sous Scratch**\n' +
        'On définit un bloc `Motif` (longueur $L$) :\n' +
        '```scratch\n' +
        'Répéter 3 fois\n' +
        '  Avancer de L pas\n' +
        '  Tourner gauche de 120 degrés\n' +
        '```\n' +
        'Puis le script principal :\n' +
        '```scratch\n' +
        'Quand le drapeau vert est cliqué\n' +
        'Mettre L à 40\n' +
        'Répéter 4 fois\n' +
        '  Motif\n' +
        '  Avancer de L pas\n' +
        '  Ajouter 20 à L\n' +
        '```\n' +
        '1. Quelle figure géométrique exacte trace le bloc `Motif` ? Pourquoi tourne-t-on de $120^\\circ$ et non de $60^\\circ$ ?\n' +
        '2. Quelles sont les longueurs des côtés des $4$ figures tracées par le script principal ? Quelle distance totale horizontale le lutin a-t-il parcourue entre le point de départ et sa position finale ?\n\n' +
        '**Partie B — Script de calcul**\n' +
        'Un autre script met `S` à $0$ et `k` à $1$, puis répète $5$ fois : « Ajouter `k * k` à `S` ; Ajouter $1$ à `k` ».\n' +
        '3. Dresser le tableau d’évolution des variables `k` et `S` et donner la valeur finale de `S`.',
      hints: [
        'Pour tracer un polygone régulier à $n$ côtés sous Scratch, le lutin tourne à chaque sommet de l’**angle extérieur** $\\dfrac{360^\\circ}{n}$ (ici $\\dfrac{360^\\circ}{3} = 120^\\circ$).',
        'Dans le script principal, suivre pas à pas la valeur de $L$ : au $1^{\\text{er}}$ tour $L = 40$, puis après `Avancer de L pas`, $L$ augmente de $20$ !'
      ],
      solution:
        '**1. Figure tracée par `Motif`**\n\n' +
        'Le bloc répète $3$ fois un déplacement de même longueur $L$ suivi d’une rotation de $120^\\circ$ : il trace un **triangle équilatéral de côté $L$** (et revient à son point de départ dans son orientation initiale car $3 \\times 120^\\circ = 360^\\circ$).\n' +
        'On tourne de $120^\\circ$ et non de $60^\\circ$ car le lutin tourne par rapport à son **prolongement** (angle extérieur $= 180^\\circ - 60^\\circ = 120^\\circ$) afin de former un angle intérieur de $60^\\circ$.\n\n' +
        '**2. Longueurs des $4$ triangles et distance totale**\n\n' +
        'Suivons les $4$ itérations de la boucle :\n' +
        '- Tour 1 : triangle de côté $L = 40$ pas, puis le lutin avance de $40$ pas, puis $L$ devient $60$.\n' +
        '- Tour 2 : triangle de côté $L = 60$ pas, puis avance de $60$ pas, puis $L$ devient $80$.\n' +
        '- Tour 3 : triangle de côté $L = 80$ pas, puis avance de $80$ pas, puis $L$ devient $100$.\n' +
        '- Tour 4 : triangle de côté $L = 100$ pas, puis avance de $100$ pas, puis $L$ devient $120$.\n\n' +
        'Les $4$ triangles équilatéraux accolés ont pour côtés **$40$, $60$, $80$ et $100$ pas**.\n' +
        'La distance horizontale entre le départ et la position finale vaut :\n' +
        '$$\n' +
        '40 + 60 + 80 + 100 = 280\\text{ pas}.\n' +
        '$$\n\n' +
        '**3. Suivi des variables du script de calcul**\n\n' +
        '| Étape | `k` avant | `k * k` ajouté | `S` après | `k` après |\n' +
        '| --- | --- | --- | --- | --- |\n' +
        '| Initialisation | — | — | $0$ | $1$ |\n' +
        '| Tour 1 | $1$ | $1$ | $1$ | $2$ |\n' +
        '| Tour 2 | $2$ | $4$ | $5$ | $3$ |\n' +
        '| Tour 3 | $3$ | $9$ | $14$ | $4$ |\n' +
        '| Tour 4 | $4$ | $16$ | $30$ | $5$ |\n' +
        '| Tour 5 | $5$ | $25$ | $55$ | $6$ |\n\n' +
        'La valeur finale de `S` est **$55$** (c’est la somme des cinq premiers carrés : $1^2 + 2^2 + 3^2 + 4^2 + 5^2 = 55$).',
      agregNote:
        'L’angle extérieur $180^\\circ - \\text{angle intérieur}$ est le grand piège classique de l’exercice Scratch au Brevet ! Et dans une boucle de calcul, un tableau de trace ligne par ligne évite toute confusion sur l’ordre entre l’accumulation dans `S` et l’incrémentation de `k`.'
    }
  );
})();
