(function () {
  window.THEOREME_DATA = window.THEOREME_DATA || {
    levels: [],
    courses: [],
    exercises: [],
    brevet: [],
    bac: [],
    methods: { methodSheets: [], formulas: [] }
  };
  window.THEOREME_DATA.courses = window.THEOREME_DATA.courses || [];

  window.THEOREME_DATA.courses.push(
    /* =====================================================================
       CLASSE DE SIXIÈME (6e-1 à 6e-5)
       ===================================================================== */
    {
      id: '6e-1',
      level: '6e',
      number: 1,
      title: 'Nombres entiers, décimaux, priorités de calcul et division euclidienne',
      subtitle: 'Nombres à virgule, ordre des opérations, division euclidienne et critères de divisibilité',
      duration: '3h d’étude',
      prerequisites: [
        'Lire et écrire les grands nombres entiers',
        'Connaître ses tables d’addition et de multiplication jusqu’à 10',
        'Poser une addition, une soustraction et une multiplication'
      ],
      objectives: [
        'Lire, comparer, encadrer et arrondir des nombres à virgule',
        'Respecter l’ordre des opérations dans un calcul en ligne',
        'Poser une division euclidienne et vérifier la règle sur le reste',
        'Reconnaître vite si un nombre se divise par 2, 3, 4, 5, 9 ou 10'
      ],
      agregIntro:
        'Les nombres à virgule sont partout : sur les prix en euros, sur ta règle graduée ou au chronomètre ! Dans ce chapitre, tu vas apprendre à les comparer sans tomber dans les pièges, à faire tes calculs dans le bon ordre et à réussir les partages grâce à la division euclidienne.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Écriture décimale, comparaison et valeurs approchées',
          blocks: [
            {
              type: 'prose',
              content:
                'Dans un nombre, la place de chaque chiffre compte : c’est comme avec les euros et les centimes ! Un billet de $10$ € vaut dix pièces de $1$ €, et une pièce de $1$ € vaut dix pièces de $10$ centimes (les dixièmes).'
            },
            {
              type: 'definition',
              title: 'Comment s’écrit un nombre décimal',
              content:
                'Un **nombre décimal** est un nombre que l’on peut écrire avec un nombre **fini** de chiffres après la virgule (ou comme une fraction sur $10$, $100$, $1\\,000$…, c’est-à-dire $\\dfrac{a}{10^n}$).\n\n- Avant la virgule se trouve la **partie entière** (les unités, dizaines, centaines…).\n- Après la virgule se trouve la **partie décimale** (les dixièmes, centièmes, millièmes…).\n\n*Exemple* : dans $345{,}208$, la partie entière est $345$ et la partie décimale est $0{,}208$ :\n$$345{,}208 = 3 \\times 100 + 4 \\times 10 + 5 \\times 1 + \\frac{2}{10} + \\frac{0}{100} + \\frac{8}{1\\,000}$$'
            },
            {
              type: 'property',
              title: 'Zéros inutiles et comparaison de deux décimaux',
              content:
                'Ajouter ou enlever des zéros tout à gauche ou tout à droite après la virgule ne change jamais le nombre (comme $4{,}70$ € et $4{,}7$ € : $04{,}700 = 4{,}7$).\n\nPour comparer deux nombres décimaux positifs :\n- Regarde d’abord leurs **parties entières** : le plus grand nombre a la plus grande partie entière.\n- Si elles sont égales, compare **chiffre par chiffre** après la virgule (dixièmes, puis centièmes, puis millièmes…), en ajoutant des zéros à droite si besoin.\n\n*Exemple* : $12{,}4 > 12{,}38$ car $12{,}40 > 12{,}38$ ($4$ dixièmes, c’est plus grand que $3$ dixièmes).'
            },
            {
              type: 'definition',
              title: 'Encadrer, tronquer et arrondir',
              content:
                'Sur une règle graduée, **encadrer** un nombre $x$ au dixième, c’est le coincer entre deux graduations consécutives $a$ et $b$ (avec $b - a = 0{,}1$) telles que $a \\le x \\le b$.\n\n- $a$ est la **valeur approchée par défaut** (ou **troncature** : on coupe juste après le rang voulu).\n- $b$ est la **valeur approchée par excès** (la graduation juste au-dessus).\n- L’**arrondi** est le plus proche de $x$ entre $a$ et $b$ (si le chiffre suivant vaut $5$, on choisit $b$, au-dessus).\n\n*Exemple* : $7{,}3 < 7{,}38 < 7{,}4$. La troncature au dixième de $7{,}38$ est $7{,}3$, et son arrondi au dixième est $7{,}4$.'
            },
            {
              type: 'example',
              title: 'Ranger des nombres à virgule et arrondir au centième',
              statement:
                '1. Ranger du plus petit au plus grand : $14{,}25$ ; $14{,}3$ ; $14{,}098$ ; $14{,}254$.\n2. Encadrer $7{,}386$ au centième, puis donner son arrondi au centième.',
              solution:
                '1. Les quatre nombres commencent tous par $14$. Complétons-les avec des zéros pour avoir $3$ chiffres après la virgule :\n$$14{,}250 \\quad ; \\quad 14{,}300 \\quad ; \\quad 14{,}098 \\quad ; \\quad 14{,}254$$\nComme $98 < 250 < 254 < 300$, on obtient :\n$$14{,}098 < 14{,}25 < 14{,}254 < 14{,}3$$\n\n2. Le chiffre des centièmes de $7{,}386$ est $8$. L’encadrement au centième est :\n$$7{,}38 < 7{,}386 < 7{,}39$$\nLe chiffre suivant (millièmes) est $6$, et $6 \\ge 5$ : donc $7{,}386$ est plus proche de $7{,}39$. Son **arrondi au centième** est $7{,}39$.'
            },
            {
              type: 'warning',
              title: 'Ne compte pas le nombre de chiffres après la virgule !',
              content:
                'Un nombre plus « long » n’est pas forcément plus grand : $14{,}098 < 14{,}3$ car $0$ dixième est plus petit que $3$ dixièmes ! Pense à ajouter des zéros à droite pour comparer tranquillement, et écris toujours $\\approx$ (jamais $=$) pour un arrondi : $7{,}386 \\approx 7{,}39$.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Vocabulaire des opérations et priorités de calcul',
          blocks: [
            {
              type: 'definition',
              title: 'Somme, différence, produit et quotient',
              content:
                'Chaque opération et son résultat portent un nom précis à connaître :\n\n- **Addition** : le résultat est une **somme**, les nombres sont des **termes** (ex. dans $5 + 3 = 8$, la somme est $8$).\n- **Soustraction** : le résultat est une **différence**, les nombres sont des **termes** (ex. dans $9 - 4 = 5$, la différence est $5$).\n- **Multiplication** : le résultat est un **produit**, les nombres sont des **facteurs** (ex. dans $6 \\times 7 = 42$, le produit est $42$).\n- **Division** : le résultat est un **quotient** du **dividende** par le **diviseur** (ex. dans $20 \\div 4 = 5$, le quotient est $5$).'
            },
            {
              type: 'property',
              title: 'L’ordre de priorité des opérations',
              content:
                'Quand un calcul contient plusieurs opérations, on ne calcule pas n’importe comment : il y a un ordre à respecter !\n\n1. D’abord les calculs **entre parenthèses** (en commençant par celles le plus à l’intérieur).\n2. Ensuite les **multiplications et divisions**, de gauche à droite.\n3. Enfin les **additions et soustractions**, de gauche à droite.\n\n*Exemple* : $2 + 3 \\times 4 = 2 + 12 = 14$ (la multiplication passe avant l’addition !).'
            },
            {
              type: 'method',
              title: 'Bien présenter un calcul en ligne',
              steps: [
                'Donne une lettre majuscule au calcul (par exemple $A = \\dots$).',
                'À chaque ligne, repère l’opération prioritaire, calcule-la et recopie **tout le reste** exactement à sa place.',
                'Aligne les signes $=$ les uns sous les autres : ton calcul rétrécit peu à peu jusqu’au résultat.'
              ],
              content:
                'Présente ton calcul « en entonnoir », une étape par ligne, pour éviter les oublis.'
            },
            {
              type: 'example',
              title: 'Calculer une expression avec parenthèses',
              statement:
                'Calculer $A = 45 - 3 \\times (12 - 2 \\times 4) + 18 \\div 3$.',
              solution:
                'On commence par la multiplication dans les parenthèses, puis on suit les priorités pas à pas :\n$$\\begin{aligned} A &= 45 - 3 \\times (12 - 8) + 18 \\div 3 \\\\ &= 45 - 3 \\times 4 + 18 \\div 3 \\\\ &= 45 - 12 + 6 \\\\ &= 33 + 6 \\\\ &= 39 \\end{aligned}$$'
            },
            {
              type: 'warning',
              title: 'Attention au signe « = » et au calcul de gauche à droite',
              content:
                'N’écris jamais $3 \\times 4 = 12 + 6 = 18$, car $3 \\times 4$ ne vaut pas $18$ : les deux côtés d’un $=$ doivent toujours valoir le même nombre ! Et dans $45 - 12 + 6$, on calcule bien de gauche à droite ($33 + 6 = 39$, et non $45 - 18 = 27$).'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Division euclidienne, multiples et critères de divisibilité',
          blocks: [
            {
              type: 'theorem',
              title: 'La division euclidienne',
              badge: 'Fondamental',
              content:
                'Faire la **division euclidienne** de $a$ par $b$, c’est partager un nombre entier d’objets (des bonbons, des livres…) en paquets égaux sans rien casser.\n\nPour tout entier $a$ (le **dividende**) et tout entier non nul $b$ (le **diviseur**), il existe un seul **quotient entier** $q$ et un seul **reste** $r$ tels que :\n$$a = b \\times q + r \\quad \\text{et} \\quad 0 \\le r < b$$\n*Exemple* : si on partage $23$ billes en paquets de $5$, on fait $4$ paquets et il reste $3$ billes : $23 = 5 \\times 4 + 3$ (avec $0 \\le 3 < 5$).'
            },
            {
              type: 'definition',
              title: 'Multiple et diviseur',
              content:
                'Quand le partage tombe juste (le reste vaut $r = 0$, donc $a = b \\times q$ avec $b \\neq 0$), on peut le dire de trois façons :\n\n- $a$ est un **multiple** de $b$ ;\n- $b$ est un **diviseur** de $a$ ;\n- $a$ est **divisible** par $b$.\n\n*Exemple* : $24 = 6 \\times 4$, donc $24$ est un multiple de $6$, et $6$ est un diviseur de $24$.'
            },
            {
              type: 'property',
              title: 'Les astuces de divisibilité',
              content:
                'Pas besoin de poser la division pour savoir si un entier se divise par $2, 3, 4, 5, 9$ ou $10$ :\n\n- **Par $2$** : il se termine par $0, 2, 4, 6$ ou $8$ (ex. $148$).\n- **Par $5$** : il se termine par $0$ ou $5$ (ex. $365$).\n- **Par $10$** : il se termine par $0$ (ex. $420$).\n- **Par $4$** : ses **deux derniers chiffres** forment un multiple de $4$ (ex. $724$, car $24 = 4 \\times 6$).\n- **Par $3$** (ou **par $9$**) : la **somme de ses chiffres** est divisible par $3$ (ou par $9$) (ex. $531$ est divisible par $9$ car $5 + 3 + 1 = 9$).'
            },
            {
              type: 'proof',
              title: 'Pourquoi l’astuce de la divisibilité par 9 fonctionne',
              exigible: false,
              content:
                'Prenons un nombre à trois chiffres $n = \\overline{cdu} = 100c + 10d + u$.\nComme $100 = 99 + 1$ et $10 = 9 + 1$, on peut séparer les multiples de $9$ :\n$$\\begin{aligned} n &= (99 + 1)c + (9 + 1)d + u \\\\ &= (99c + 9d) + (c + d + u) \\\\ &= 9 \\times (11c + d) + (c + d + u) \\end{aligned}$$\nLe premier morceau $9 \\times (11c + d)$ est toujours dans la table de $9$. Donc $n$ est divisible par $9$ seulement si le reste, la somme des chiffres $c + d + u$, est divisible par $9$. C’est pareil pour $3$, car $99$ et $9$ sont aussi dans la table de $3$ !'
            },
            {
              type: 'example',
              title: 'Ranger des livres dans des cartons',
              statement:
                'Un libraire doit ranger $285$ livres dans des cartons de $18$ livres maximum.\n1. Combien de cartons seront pleins et combien restera-t-il de livres ?\n2. Combien de cartons faut-il au total pour tout ranger ?',
              solution:
                '1. On fait la division euclidienne de $285$ par $18$ :\n$$285 = 18 \\times 15 + 15 \\quad \\text{avec} \\quad 0 \\le 15 < 18$$\nOn remplit donc **$15$ cartons pleins**, et il reste **$15$ livres**.\n\n2. Il faut un carton en plus pour les $15$ livres restants : $15 + 1 = 16$.\nLe libraire a besoin de **$16$ cartons** au total.'
            },
            {
              type: 'agrege',
              title: 'Le petit plus : pourquoi le reste doit être plus petit que le diviseur',
              content:
                'Écrire $285 = 18 \\times 14 + 33$ est un calcul juste, mais ce n’est **pas** la division euclidienne par $18$ : avec $33$ livres restants, on peut encore remplir un carton ! La règle $0 \\le r < b$ garantit qu’il n’existe qu’une seule bonne réponse.'
            }
          ]
        }
      ],
      summary: [
        'Pour comparer des décimaux : compare d’abord la partie entière, puis chiffre par chiffre après la virgule.',
        'Priorités : parenthèses $\\to$ multiplications et divisions $\\to$ additions et soustractions (de gauche à droite).',
        'Division euclidienne : $a = b \\times q + r$ avec toujours $0 \\le r < b$.',
        'Quand le reste vaut $0$ ($a = b \\times q$), $a$ est un **multiple** de $b$ et $b$ est un **diviseur** de $a$.',
        'Divisibilité : dernier chiffre ($2, 5, 10$), deux derniers chiffres ($4$), somme des chiffres ($3, 9$).'
      ]
    },

    {
      id: '6e-2',
      level: '6e',
      number: 2,
      title: 'Fractions : partage, égalité, simplification et repérage',
      subtitle: 'Comprendre une fraction, trouver des fractions égales, simplifier et prendre une fraction d’une quantité',
      duration: '3h d’étude',
      prerequisites: [
        'Faire une division euclidienne et connaître multiples et diviseurs',
        'Utiliser les critères de divisibilité (2, 3, 5, 9, 10)',
        'Placer un nombre sur une demi-droite graduée'
      ],
      objectives: [
        'Comprendre la fraction $\\dfrac{a}{b}$ comme un partage et comme un vrai nombre',
        'Trouver des fractions égales et simplifier une fraction',
        'Placer une fraction sur une droite graduée et l’encadrer entre deux entiers',
        'Calculer facilement une fraction d’une quantité (prix, durée, masse…)'
      ],
      agregIntro:
        'Quand tu coupes une pizza en parts égales ou que tu partages une tablette de chocolat, tu utilises des fractions ! En 6e, tu vas découvrir qu’une fraction est aussi un vrai nombre exact, bien plus pratique qu’un nombre à virgule qui ne s’arrête jamais.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. La fraction : un partage et un vrai nombre',
          blocks: [
            {
              type: 'definition',
              title: 'Ce que signifie la fraction $\\dfrac{a}{b}$',
              content:
                'Une **fraction** $\\dfrac{a}{b}$ (avec $a$ et $b$ entiers et **$b \\neq 0$**), c’est à la fois un partage équitable et le **quotient exact** de $a$ par $b$ : c’est le seul nombre qui, multiplié par $b$, donne $a$.\n$$b \\times \\frac{a}{b} = a$$\n- En haut, $a$ est le **numérateur** : il compte combien de parts on prend.\n- En bas, $b$ est le **dénominateur** : il dit en combien de parts égales on a coupé l’unité.\n\n*Exemple* : prendre $\\dfrac{3}{4}$ d’une pizza, c’est la couper en $4$ parts égales et en prendre $3$. Et $4 \\times \\dfrac{3}{4} = 3$.'
            },
            {
              type: 'property',
              title: 'Fractions qui tombent juste et fractions infinies',
              content:
                'Certaines fractions s’écrivent exactement avec une virgule, d’autres jamais !\n\n- **Fractions décimales** (la division s’arrête) : $\\dfrac{3}{4} = 0{,}75$ ou $\\dfrac{7}{5} = 1{,}4$.\n- **Fractions non décimales** (la division continue à l’infini) : $\\dfrac{1}{3} \\approx 0{,}333$ ou $\\dfrac{5}{7} \\approx 0{,}714$. Pour elles, la fraction est la **seule écriture exacte**.'
            },
            {
              type: 'warning',
              title: 'Ne confonds pas valeur exacte et arrondi !',
              content:
                'Écrire $\\dfrac{1}{3} = 0{,}33$ est **faux**, car $3 \\times 0{,}33 = 0{,}99$ et non $1$ ! Utilise $\\approx$ pour un arrondi ($\\dfrac{1}{3} \\approx 0{,}33$) et garde toujours la fraction exacte dans tes calculs. Et rappelle-toi : on ne peut **jamais** avoir $0$ au dénominateur.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Fractions égales et simplification',
          blocks: [
            {
              type: 'theorem',
              title: 'Deux fractions égales',
              badge: 'Exigible',
              content:
                'Si tu recoupes chaque part d’un gâteau en $2$, tu as $2$ fois plus de parts, mais exactement la même quantité à manger !\n\nUne fraction ne change pas quand on multiplie (ou divise) le haut **et** le bas par un **même nombre non nul** $k$ :\n$$\\frac{a}{b} = \\frac{a \\times k}{b \\times k} \\qquad (b \\neq 0, \\; k \\neq 0)$$\n*Exemple* : $\\dfrac{1}{2} = \\dfrac{1 \\times 3}{2 \\times 3} = \\dfrac{3}{6}$ (une moitié de pizza, c’est pareil que $3$ sixièmes).'
            },
            {
              type: 'proof',
              title: 'Pourquoi multiplier en haut et en bas ne change rien',
              exigible: false,
              content:
                'Notons $q = \\dfrac{a}{b}$. Par définition de la fraction, on a $b \\times q = a$.\nMultiplions les deux côtés de cette égalité par un même nombre non nul $k$ :\n$$(b \\times k) \\times q = a \\times k$$\nLe nombre $q$ est donc aussi celui qui, multiplié par $b \\times k$, donne $a \\times k$. C’est exactement la définition de $\\dfrac{a \\times k}{b \\times k}$, donc :\n$$\\frac{a}{b} = \\frac{a \\times k}{b \\times k}$$'
            },
            {
              type: 'method',
              title: 'Simplifier une fraction',
              content:
                'Simplifier une fraction, c’est la rendre plus lisible avec des nombres les plus petits possible.',
              steps: [
                'Cherche un **diviseur commun** (autre que $1$) au numérateur et au dénominateur grâce aux tables ou aux critères de divisibilité ($2, 3, 5, 9, 10$).',
                'Réécris le haut et le bas comme des **multiplications** faisant apparaître ce nombre commun.',
                'Divise le haut et le bas par ce nombre, puis recommence tant que c’est encore possible.'
              ]
            },
            {
              type: 'example',
              title: 'Simplifier $\\dfrac{54}{72}$ pas à pas',
              statement:
                'Simplifier au maximum la fraction $\\dfrac{54}{72}$.',
              solution:
                'Les nombres $54$ et $72$ sont dans la table de $9$ ($5 + 4 = 9$ et $7 + 2 = 9$) :\n$$\\frac{54}{72} = \\frac{9 \\times 6}{9 \\times 8} = \\frac{6}{8}$$\nPuis $6$ et $8$ sont tous les deux pairs (divisibles par $2$) :\n$$\\frac{6}{8} = \\frac{2 \\times 3}{2 \\times 4} = \\frac{3}{4}$$\nOn ne peut plus diviser $3$ et $4$ par un même nombre : la fraction simplifiée est $\\dfrac{3}{4}$. *(Plus rapide : $\\dfrac{54}{72} = \\dfrac{18 \\times 3}{18 \\times 4} = \\dfrac{3}{4}$.)*'
            },
            {
              type: 'warning',
              title: 'On ne simplifie jamais dans une addition !',
              content:
                'Tu ne peux simplifier que des **multiplications**, JAMAIS des additions ou des soustractions ! Par exemple, dans $\\dfrac{3 + 5}{3 + 7}$, on n’a surtout pas le droit de barrer les $3$ : $\\dfrac{8}{10} = 0{,}8$, alors que $\\dfrac{5}{7} \\approx 0{,}714$.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Placer une fraction, l’encadrer et calculer une fraction d’une quantité',
          blocks: [
            {
              type: 'property',
              title: 'Encadrer une fraction entre deux entiers',
              content:
                'Avec la division euclidienne, tu peux séparer les gâteaux entiers et les parts qui restent !\n\nSi la division euclidienne de $a$ par $b$ donne $a = b \\times q + r$ (avec $0 \\le r < b$), alors :\n$$\\frac{a}{b} = q + \\frac{r}{b} \\quad \\text{avec} \\quad 0 \\le \\frac{r}{b} < 1$$\n- Si $r \\neq 0$, on obtient tout de suite l’encadrement : **$q < \\dfrac{a}{b} < q + 1$**.\n- Pour comparer à $1$ : $\\dfrac{a}{b} < 1$ si $a < b$, $\\dfrac{a}{b} = 1$ si $a = b$, et $\\dfrac{a}{b} > 1$ si $a > b$.\n\n*Exemple* : $7 = 3 \\times 2 + 1$, donc $\\dfrac{7}{3} = 2 + \\dfrac{1}{3}$ et $2 < \\dfrac{7}{3} < 3$.'
            },
            {
              type: 'property',
              title: 'Prendre une fraction d’une quantité',
              content:
                'Prendre la fraction $\\dfrac{a}{b}$ d’une quantité $Q$, c’est calculer **$\\dfrac{a}{b} \\times Q$** en choisissant l’ordre de calcul le plus facile :\n$$\\frac{a}{b} \\times Q = (a \\div b) \\times Q = (a \\times Q) \\div b = a \\times (Q \\div b)$$\nAstuce : commence presque toujours par **$Q \\div b$** quand $Q$ est dans la table de $b$ !\n\n*Exemple* : $\\dfrac{3}{4}$ de $20$ €, c’est $3 \\times (20 \\div 4) = 3 \\times 5 = 15$ €.'
            },
            {
              type: 'example',
              title: 'Placer $\\dfrac{29}{6}$ et calculer une fraction d’heure',
              statement:
                '1. Encadrer $\\dfrac{29}{6}$ entre deux entiers consécutifs et expliquer où la placer sur une demi-droite graduée.\n2. Combien de minutes font $\\dfrac{5}{12}$ d’une heure ?',
              solution:
                '1. On fait la division euclidienne de $29$ par $6$ : $29 = 6 \\times 4 + 5$, donc :\n$$\\frac{29}{6} = 4 + \\frac{5}{6}$$\nAinsi **$4 < \\dfrac{29}{6} < 5$**. Sur la droite graduée, on coupe chaque unité en $6$ parts égales, on part de $4$ et on avance de $5$ graduations.\n\n2. Une heure vaut $60\\text{ min}$. Comme $60 \\div 12 = 5$ tombe juste, on divise d’abord par $12$ :\n$$\\frac{5}{12} \\times 60 = 5 \\times (60 \\div 12) = 5 \\times 5 = 25\\text{ min}$$'
            },
            {
              type: 'agrege',
              title: 'Le petit plus : le nom de la grande famille des fractions',
              content:
                'Plus tard au lycée, tu verras que tous les nombres qui s’écrivent en fraction $\\dfrac{a}{b}$ (avec $a$ et $b$ entiers, $b \\neq 0$) forment une grande famille appelée les **nombres rationnels**, notée $\\mathbb{Q}$ (comme *Quotient*). Savoir choisir le bon ordre dans $\\dfrac{a}{b} \\times Q$ te fera gagner un temps fou sans calculatrice !'
            }
          ]
        }
      ],
      summary: [
        'Pour $b \\neq 0$, $\\dfrac{a}{b}$ est le seul nombre tel que $b \\times \\dfrac{a}{b} = a$.',
        'Fractions égales : $\\dfrac{a}{b} = \\dfrac{a \\times k}{b \\times k}$ pour $k \\neq 0$ (jamais avec $+$ ou $-$ !).',
        'Division euclidienne $a = bq + r \\implies \\dfrac{a}{b} = q + \\dfrac{r}{b}$, donc $q < \\dfrac{a}{b} < q + 1$ si $r \\neq 0$.',
        'Fraction d’une quantité : choisis le calcul le plus simple parmi $(Q \\div b) \\times a$, $(a \\times Q) \\div b$ ou $(a \\div b) \\times Q$.'
      ]
    },

    {
      id: '6e-3',
      level: '6e',
      number: 3,
      title: 'Proportionnalité, pourcentages et échelles',
      subtitle: 'Reconnaître la proportionnalité, compléter un tableau, calculer un pourcentage et lire un plan',
      duration: '3h d’étude',
      prerequisites: [
        'Multiplier et diviser des nombres décimaux',
        'Calculer une fraction d’une quantité',
        'Convertir les longueurs ($\\text{mm}, \\text{cm}, \\text{m}, \\text{km}$)'
      ],
      objectives: [
        'Reconnaître si deux grandeurs sont proportionnelles ou non',
        'Compléter un tableau de proportionnalité avec la méthode la plus rapide',
        'Calculer un pourcentage (soldes, réductions, proportions)',
        'Utiliser et calculer l’échelle d’une carte ou d’une maquette'
      ],
      agregIntro:
        'Acheter des fruits au kilo, calculer un prix soldé en magasin ou lire la carte d’une randonnée : la proportionnalité sert tous les jours ! Tu vas apprendre à la repérer vite et à choisir l’astuce de calcul la plus facile.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Reconnaître une situation de proportionnalité',
          blocks: [
            {
              type: 'definition',
              title: 'Deux grandeurs proportionnelles',
              content:
                'Si tu achètes $2$ fois plus de pommes et que tu paies exactement $2$ fois plus cher, le prix et la masse sont proportionnels !\n\nDeux grandeurs sont **proportionnelles** quand on passe toujours de la première à la deuxième en multipliant par un **même nombre non nul**, appelé **coefficient de proportionnalité**.\n\n*Exemple* : à $2{,}50$ € le kilo, $1\\text{ kg}$ coûte $2{,}50$ €, $2\\text{ kg}$ coûtent $5$ € et $3\\text{ kg}$ coûtent $7{,}50$ € (on multiplie toujours par $2{,}5$).'
            },
            {
              type: 'method',
              title: 'Vérifier si un tableau est proportionnel',
              content:
                'Pour vérifier qu’un tableau est bien un tableau de proportionnalité, teste chaque colonne avec une division :',
              steps: [
                'Dans **chaque colonne**, divise le nombre de la 2e ligne par celui de la 1re ligne.',
                'Si tu obtiens **toujours le même résultat**, c’est proportionnel (et ce nombre est le coefficient de proportionnalité).',
                'Dès que **deux résultats sont différents**, tu peux conclure que ce n’est **pas** proportionnel.'
              ]
            },
            {
              type: 'warning',
              title: 'Attention aux faux amis de la proportionnalité !',
              content:
                'Deux grandeurs qui augmentent ensemble ne sont pas forcément proportionnelles :\n- L’**âge** et la **taille** d’une personne (heureusement, on ne mesure pas $3\\text{ m}$ à $30$ ans !).\n- Le **côté** $c$ et l’**aire** $c^2$ d’un carré : si tu doubles le côté, l’aire est multipliée par $4$, pas par $2$.\n- Un abonnement avec frais fixes ($10$ € plus $0{,}20$ € par minute) n’est pas proportionnel à la durée.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Compléter un tableau : les quatre astuces',
          blocks: [
            {
              type: 'property',
              title: 'Les quatre méthodes pour calculer une quatrième proportionnelle',
              content:
                'Dans un tableau de proportionnalité, tu as le choix entre quatre stratégies : prends toujours la plus simple selon les nombres !\n\n1. **Coefficient de proportionnalité** : on multiplie (ou divise) d’une ligne à l’autre par $k = \\dfrac{y_1}{x_1}$.\n2. **Passage à l’unité** : on calcule d’abord pour $1$ (par exemple le prix de $1\\text{ kg}$), puis on multiplie.\n3. **Linéarité multiplicative** : si on multiplie une colonne par $2$ ou $3$, on fait pareil sur les deux lignes.\n4. **Linéarité additive** : on peut additionner (ou soustraire) deux colonnes entre elles pour trouver une nouvelle colonne.\n\n*Exemple* : si $2$ cahiers coûtent $3$ € et $5$ cahiers coûtent $7{,}50$ €, alors $7$ cahiers ($2 + 5$) coûtent $3 + 7{,}50 = 10{,}50$ €.'
            },
            {
              type: 'example',
              title: 'Chez le primeur : choisir la bonne astuce',
              statement:
                'Chez un primeur, $3\\text{ kg}$ d’oranges coûtent $5{,}40$ € (le prix est proportionnel à la masse).\n1. Combien coûtent $6\\text{ kg}$ d’oranges ?\n2. Combien coûtent $5\\text{ kg}$ d’oranges ?\n3. Combien coûtent $11\\text{ kg}$ d’oranges ?',
              solution:
                '1. **En multipliant une colonne** : $6\\text{ kg}$, c’est le double de $3\\text{ kg}$ ($2 \\times 3$), donc le prix double :\n$$2 \\times 5{,}40 = 10{,}80\\text{ euros}$$\n\n2. **En passant par $1\\text{ kg}$** : $1\\text{ kg}$ coûte $5{,}40 \\div 3 = 1{,}80$ € (c’est le coefficient de proportionnalité). Donc $5\\text{ kg}$ coûtent :\n$$5 \\times 1{,}80 = 9{,}00\\text{ euros}$$\n\n3. **En additionnant deux colonnes** : comme $11 = 6 + 5$, on additionne les prix de $6\\text{ kg}$ et de $5\\text{ kg}$ :\n$$10{,}80 + 9{,}00 = 19{,}80\\text{ euros}$$\n*(Vérification : $11 \\times 1{,}80 = 19{,}80$ €.)*'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Pourcentages et échelles',
          blocks: [
            {
              type: 'definition',
              title: 'Appliquer un pourcentage',
              content:
                'Un **pourcentage** est simplement une fraction sur $100$ : prendre $t\\%$ d’une quantité $Q$, c’est multiplier $Q$ par $\\dfrac{t}{100}$ :\n$$t\\% \\text{ de } Q = \\frac{t}{100} \\times Q$$\n**Pourcentages à connaître par cœur pour le calcul mental** :\n- $50\\% = \\dfrac{1}{2}$ (la moitié) ; $25\\% = \\dfrac{1}{4}$ (le quart) ; $75\\% = \\dfrac{3}{4}$ (les trois quarts) ;\n- $10\\% = \\dfrac{1}{10}$ (on divise par $10$) ; $20\\% = \\dfrac{1}{5}$ ; $100\\% = 1$ (le tout).\n\n*Exemple* : $25\\%$ de $40$ €, c’est le quart de $40$ €, donc $10$ €.'
            },
            {
              type: 'definition',
              title: 'L’échelle d’une carte ou d’une maquette',
              content:
                'Sur un plan de ville ou une maquette de voiture, les longueurs dessinées sont proportionnelles aux vraies longueurs. L’**échelle** $e$ est ce quotient, **exprimé dans la même unité** :\n$$e = \\frac{\\text{distance sur le plan}}{\\text{distance réelle}}$$\n- Si $e < 1$ (ex. $\\dfrac{1}{25\\,000}$), c’est une **réduction** : $1\\text{ cm}$ sur la carte vaut $25\\,000\\text{ cm} = 250\\text{ m}$ en vrai.\n- Si $e > 1$ (ex. $\\dfrac{10}{1}$), c’est un **agrandissement** (comme sous un microscope).'
            },
            {
              type: 'example',
              title: 'Prix d’un vélo soldé et distance sur une carte',
              statement:
                '1. Un vélo coûte $320$ €. Pendant les soldes, il a une réduction de $15\\%$. Quel est son nouveau prix ?\n2. Sur une carte à l’échelle $\\dfrac{1}{50\\,000}$, deux villages sont séparés de $7{,}4\\text{ cm}$. Quelle est la vraie distance en kilomètres ?',
              solution:
                '1. Calculons la réduction de $15\\%$ :\n$$\\frac{15}{100} \\times 320 = 0{,}15 \\times 320 = 48\\text{ euros}$$\n*(Astuce mentale : $10\\%$ de $320$ vaut $32$, $5\\%$ vaut la moitié soit $16$, et $32 + 16 = 48$ €.)*\nLe nouveau prix est :\n$$320 - 48 = 272\\text{ euros}$$\n\n2. À l’échelle $\\dfrac{1}{50\\,000}$, $1\\text{ cm}$ sur la carte vaut $50\\,000\\text{ cm}$ en réalité. Donc $7{,}4\\text{ cm}$ représentent :\n$$7{,}4 \\times 50\\,000 = 370\\,000\\text{ cm}$$\nOn convertit en kilomètres ($1\\text{ km} = 100\\,000\\text{ cm}$) :\n$$370\\,000\\text{ cm} = 3\\,700\\text{ m} = 3{,}7\\text{ km}$$'
            },
            {
              type: 'warning',
              title: 'Toujours convertir dans la même unité pour une échelle !',
              content:
                'Si un plan indique « $2\\text{ cm}$ représentent $5\\text{ m}$ », l’échelle n’est **surtout pas** $\\dfrac{2}{5}$ ! Convertis d’abord tout en centimètres : $5\\text{ m} = 500\\text{ cm}$, donc $e = \\dfrac{2}{500} = \\dfrac{1}{250}$.'
            },
            {
              type: 'agrege',
              title: 'Le petit plus : l’astuce des soldes en une seule multiplication',
              content:
                'En 3e, tu verras que la proportionnalité s’écrit $y = k \\times x$ (une *fonction linéaire*). Et pour enlever $15\\%$ à un prix, il suffit de remarquer qu’on garde $85\\%$ du prix : on multiplie directement par $0{,}85$ ($320 \\times 0{,}85 = 272$ €) !'
            }
          ]
        }
      ],
      summary: [
        'Deux grandeurs sont proportionnelles si le quotient $\\dfrac{y}{x}$ est le même dans chaque colonne (coefficient $k$).',
        'Quatre astuces : coefficient $k$, passage à l’unité, multiplier une colonne, ou additionner deux colonnes.',
        'Prendre $t\\%$ de $Q$, c’est calculer $\\dfrac{t}{100} \\times Q$.',
        'Échelle : $e = \\dfrac{\\text{distance sur le plan}}{\\text{distance réelle}}$ **dans la même unité**.'
      ]
    },

    {
      id: '6e-4',
      level: '6e',
      number: 4,
      title: 'Géométrie : droites parallèles et perpendiculaires, médiatrice, angles et cercle',
      subtitle: 'Bien noter les figures, prouver que des droites sont parallèles ou perpendiculaires, cercle, médiatrice et angles',
      duration: '3h30 d’étude',
      prerequisites: [
        'Utiliser la règle, l’équerre, le compas et le rapporteur',
        'Connaître les mots : point, segment, milieu, cercle, angle droit'
      ],
      objectives: [
        'Écrire sans faute les notations $(AB)$, $[AB]$, $[AB)$, $AB$, $\\in$, $\\perp$, $\\parallel$',
        'Prouver que deux droites sont parallèles ou perpendiculaires en 3 étapes',
        'Utiliser le cercle et la médiatrice grâce aux égalités de longueurs',
        'Reconnaître, mesurer et tracer un angle ou sa bissectrice'
      ],
      agregIntro:
        'En géométrie, tes yeux peuvent parfois te tromper, mais les propriétés, elles, disent toujours la vérité ! Dans ce chapitre, tu vas apprendre le langage exact des figures, à prouver que des droites sont parallèles ou perpendiculaires, et à maîtriser le cercle, la médiatrice et les angles.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Bien noter et utiliser les droites parallèles et perpendiculaires',
          blocks: [
            {
              type: 'definition',
              title: 'Les notations indispensables en géométrie',
              content:
                'En géométrie, chaque parenthèse ou crochet change complètement le sens !\n\nPour deux points différents $A$ et $B$ :\n- **$(AB)$** : la **droite** passant par $A$ et $B$ (elle continue à l’infini des deux côtés) ;\n- **$[AB)$** : la **demi-droite** qui part de $A$ et passe par $B$ ;\n- **$[AB]$** : le **segment** qui commence en $A$ et s’arrête en $B$ ;\n- **$AB$** (sans parenthèses ni crochets) : la **longueur** du segment $[AB]$ (un nombre, ex. $AB = 4\\text{ cm}$).\n\nOn écrit aussi $M \\in (d)$ (« $M$ appartient à $(d)$ »), $(d_1) \\perp (d_2)$ (« perpendiculaires », comme deux murs d’un coin de pièce) et $(d_1) \\parallel (d_2)$ (« parallèles », comme des rails de train).'
            },
            {
              type: 'theorem',
              title: 'Les trois propriétés des droites parallèles et perpendiculaires',
              badge: 'Exigible',
              content:
                'Quand trois droites $(d_1)$, $(d_2)$ et $(d_3)$ se coupent à angle droit ou restent parallèles, elles se transmettent leurs propriétés :\n\n1. **Deux perpendiculaires à une même droite** : si $(d_1) \\perp (d_3)$ et $(d_2) \\perp (d_3)$, alors **$(d_1) \\parallel (d_2)$** *(comme deux barreaux d’une échelle : tous deux perpendiculaires au montant, donc parallèles entre eux !)*. \n2. **Perpendiculaire à l’une de deux parallèles** : si $(d_1) \\parallel (d_2)$ et $(d_3) \\perp (d_1)$, alors **$(d_3) \\perp (d_2)$**.\n3. **Deux parallèles à une même droite** : si $(d_1) \\parallel (d_3)$ et $(d_2) \\parallel (d_3)$, alors **$(d_1) \\parallel (d_2)$**.'
            },
            {
              type: 'method',
              title: 'Rédiger une preuve en 3 étapes (« On sait que / Or / Donc »)',
              content:
                'Pour prouver un résultat en géométrie, suis toujours ce petit plan clair en 3 phrases :',
              steps: [
                '**On sait que** : écris uniquement ce que dit l’énoncé ou ce qui est codé sur la figure (jamais ce qui « a l’air » vrai à l’œil nu).',
                '**Or** : cite la propriété du cours qui correspond exactement à tes données.',
                '**Donc** : écris ta conclusion avec la bonne notation mathématique.'
              ]
            },
            {
              type: 'warning',
              title: 'Ne confonds pas le segment $[AB]$ et sa longueur $AB$ !',
              content:
                'On écrit $AB = 5\\text{ cm}$ et **jamais** $[AB] = 5\\text{ cm}$ (un segment est un trait, pas un nombre !). À l’inverse, on dit « $I$ est le milieu du segment $[AB]$ » et jamais « le milieu de $AB$ ».'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Cercle, disque et médiatrice d’un segment',
          blocks: [
            {
              type: 'definition',
              title: 'Cercle et disque',
              content:
                'Imagine un chien attaché à un piquet $O$ par une laisse tendue de longueur $R$ : le contour qu’il peut tracer est le **cercle**, et toute la pelouse qu’il peut atteindre est le **disque** !\n\n- Le **cercle** $\\mathcal{C}(O, R)$ rassemble tous les points $M$ situés à la distance **exacte** $R$ du centre $O$ : $M \\in \\mathcal{C}(O, R) \\iff OM = R$.\n- Le **disque** rassemble tous les points $M$ à l’intérieur ou sur le bord : $OM \\le R$.\n- Un **diamètre** est un segment qui relie deux points du cercle en passant par le centre $O$ ; il vaut le double du rayon ($D = 2R$, ex. rayon $3\\text{ cm} \\implies$ diamètre $6\\text{ cm}$).'
            },
            {
              type: 'definition',
              title: 'La médiatrice d’un segment',
              content:
                'La **médiatrice** d’un segment $[AB]$ est la droite qui le coupe exactement en son **milieu** et à **angle droit** (elle est perpendiculaire à $(AB)$).\n\n*Image concrète* : si tu plies une feuille pour que le point $A$ se pose sur le point $B$, le pli est la médiatrice de $[AB]$ !'
            },
            {
              type: 'theorem',
              title: 'Être à égale distance de $A$ et de $B$',
              badge: 'Exigible',
              content:
                'Si deux amis habitent en $A$ et en $B$, tous les lieux de rendez-vous situés à la **même distance** de chez chacun forment exactement la médiatrice $(d)$ de $[AB]$ !\n\n- **Sens direct** : si un point $M$ est sur la médiatrice $(d)$ de $[AB]$, alors **$MA = MB$**.\n- **Sens réciproque** : si un point $M$ vérifie **$MA = MB$**, alors $M$ est forcément sur la médiatrice de $[AB]$.\n\n*Astuce compas* : c’est grâce à cette règle qu’on trace la médiatrice au compas avec deux arcs de même rayon depuis $A$ et $B$ !'
            },
            {
              type: 'svg',
              title: 'La médiatrice du segment [AB] et ses points à égale distance',
              caption: 'La médiatrice $(d)$ coupe $[AB]$ à angle droit en son milieu $I$. Tout point $M$ sur $(d)$ est à la même distance de $A$ et de $B$ ($MA = MB$).',
              svg: '<svg viewBox="0 0 420 250" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;">' +
                '<defs><marker id="arr6e4" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1E3A8A"/></marker></defs>' +
                '<!-- Cercle de centre M passant par A et B (arc pointillé) -->' +
                '<circle cx="210" cy="82" r="144.6" fill="none" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="5 4"/>' +
                '<!-- Droite médiatrice (d) -->' +
                '<line x1="210" y1="16" x2="210" y2="236" stroke="#1E3A8A" stroke-width="2.2"/>' +
                '<!-- Segment [AB] -->' +
                '<line x1="95" y1="170" x2="325" y2="170" stroke="#0F172A" stroke-width="2.4"/>' +
                '<!-- Segments [MA] et [MB] -->' +
                '<line x1="210" y1="82" x2="95" y2="170" stroke="#0F766E" stroke-width="2" stroke-dasharray="6 3"/>' +
                '<line x1="210" y1="82" x2="325" y2="170" stroke="#0F766E" stroke-width="2" stroke-dasharray="6 3"/>' +
                '<!-- Codage angle droit en I -->' +
                '<polyline points="210,156 224,156 224,170" fill="none" stroke="#1E3A8A" stroke-width="1.8"/>' +
                '<!-- Codage égalité AI = IB (double trait) -->' +
                '<line x1="149" y1="164" x2="155" y2="176" stroke="#0F172A" stroke-width="1.8"/>' +
                '<line x1="155" y1="164" x2="161" y2="176" stroke="#0F172A" stroke-width="1.8"/>' +
                '<line x1="262" y1="164" x2="268" y2="176" stroke="#0F172A" stroke-width="1.8"/>' +
                '<line x1="268" y1="164" x2="274" y2="176" stroke="#0F172A" stroke-width="1.8"/>' +
                '<!-- Codage égalité MA = MB (simple trait) -->' +
                '<line x1="148" y1="120" x2="157" y2="132" stroke="#0F766E" stroke-width="1.9"/>' +
                '<line x1="272" y1="120" x2="263" y2="132" stroke="#0F766E" stroke-width="1.9"/>' +
                '<!-- Points -->' +
                '<circle cx="95" cy="170" r="4" fill="#0F172A"/>' +
                '<circle cx="325" cy="170" r="4" fill="#0F172A"/>' +
                '<circle cx="210" cy="170" r="4" fill="#1E3A8A"/>' +
                '<circle cx="210" cy="82" r="4.5" fill="#0F766E"/>' +
                '<!-- Labels -->' +
                '<text x="76" y="185" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#0F172A">A</text>' +
                '<text x="332" y="185" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#0F172A">B</text>' +
                '<text x="193" y="191" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#1E3A8A">I</text>' +
                '<text x="220" y="78" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#0F766E">M</text>' +
                '<text x="220" y="34" font-family="system-ui, sans-serif" font-size="14" font-style="italic" font-weight="600" fill="#1E3A8A">(d)</text>' +
                '<text x="108" y="114" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="#0F766E">MA = MB</text>' +
                '<text x="285" y="48" font-family="system-ui, sans-serif" font-size="12" fill="#64748B">Cercle C(M, MA)</text>' +
                '</svg>'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Les angles et la bissectrice',
          blocks: [
            {
              type: 'definition',
              title: 'Nommer et classer un angle',
              content:
                'Un **angle** mesure l’ouverture entre deux demi-droites $[BA)$ et $[BC)$ qui partent du même point $B$ (le **sommet**), comme les deux aiguilles d’une horloge ! On le note $\\widehat{ABC}$ ou $\\widehat{CBA}$ (la lettre du milieu est toujours le sommet).\n\nLes 5 types d’angles selon leur mesure en degrés :\n- **Angle nul** : $0^\\circ$ ;\n- **Angle aigu** : entre $0^\\circ$ et $90^\\circ$ (ex. $35^\\circ$) ;\n- **Angle droit** : exactement $90^\\circ$ ;\n- **Angle obtus** : entre $90^\\circ$ et $180^\\circ$ (ex. $120^\\circ$) ;\n- **Angle plat** : exactement $180^\\circ$ (les points $A, B, C$ sont alignés dans cet ordre).'
            },
            {
              type: 'definition',
              title: 'La bissectrice d’un angle',
              content:
                'La **bissectrice** d’un angle $\\widehat{ABC}$ est la demi-droite d’origine $B$ qui le partage exactement en **deux angles adjacents de même mesure**.\n\n*Exemple* : la bissectrice d’un angle de $80^\\circ$ le coupe en deux angles de $40^\\circ$.'
            },
            {
              type: 'example',
              title: 'Prouver que deux droites sont parallèles',
              statement:
                'Soit un segment $[AB]$ de $6\\text{ cm}$ et $(d)$ sa médiatrice. On trace la droite $(\\Delta)$ perpendiculaire à $(AB)$ passant par $A$.\nDémontrer que $(d)$ et $(\\Delta)$ sont parallèles.',
              solution:
                '- **On sait que** $(d)$ est la médiatrice de $[AB]$, donc $(d) \\perp (AB)$.\n- **On sait aussi** par l’énoncé que $(\\Delta) \\perp (AB)$.\n- **Or**, si deux droites sont perpendiculaires à une même troisième droite, alors elles sont parallèles entre elles.\n- **Donc** $(d) \\parallel (\\Delta)$.'
            },
            {
              type: 'agrege',
              title: 'Le petit plus : fais confiance aux codages, pas au dessin !',
              content:
                'En géométrie, une figure peut être dessinée « à main levée » et un peu de travers exprès ! Ne te fie jamais à ce que tu crois voir à l’œil nu : appuie-toi toujours sur l’énoncé et les **codages** (angle droit, petits traits d’égalité).'
            }
          ]
        }
      ],
      summary: [
        'Notations : droite $(AB)$, segment $[AB]$, demi-droite $[AB)$, longueur $AB$.',
        'Deux perpendiculaires à une même droite sont parallèles ; une perpendiculaire à l’une de deux parallèles est perpendiculaire à l’autre.',
        'Médiatrice de $[AB]$ : droite perpendiculaire à $(AB)$ passant par le milieu $I$ ; tous ses points vérifient $MA = MB$.',
        'Cercle $\\mathcal{C}(O, R)$ : tous les points $M$ à la distance $OM = R$ du centre $O$.',
        'Angles : aigu ($< 90^\\circ$), droit ($90^\\circ$), obtus (entre $90^\\circ$ et $180^\\circ$), plat ($180^\\circ$).'
      ]
    },

    {
      id: '6e-5',
      level: '6e',
      number: 5,
      title: 'Périmètres, aires, volumes (pavé droit) et symétrie axiale',
      subtitle: 'Mesurer un contour, une surface ou un volume, convertir les unités et tracer un symétrique par pliage',
      duration: '3h d’étude',
      prerequisites: [
        'Multiplier des nombres décimaux et connaître $\\pi \\approx 3{,}14$',
        'Connaître la médiatrice d’un segment et l’angle droit',
        'Convertir les unités de longueur ($\\text{mm}$ à $\\text{km}$)'
      ],
      objectives: [
        'Ne plus confondre périmètre, aire et volume',
        'Convertir les unités d’aire ($\\text{m}^2$, $\\text{cm}^2$) et de volume ($\\text{dm}^3$, litres)',
        'Calculer le périmètre et l’aire des figures simples (y compris le disque)',
        'Calculer le volume d’un pavé droit et tracer le symétrique d’une figure par pliage'
      ],
      agregIntro:
        'Poser une clôture autour d’un jardin (périmètre), acheter du gazon (aire) ou savoir combien de litres tient un aquarium (volume) : voici à quoi servent ces mesures ! Tu vas aussi découvrir la symétrie axiale, comme quand on plie une feuille en deux avec une tache de peinture.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Périmètres, aires et conversions',
          blocks: [
            {
              type: 'property',
              title: 'Les formules de périmètre et d’aire à connaître',
              content:
                'Le **périmètre** $\\mathcal{P}$ mesure le **tour** d’une figure (en $\\text{cm}$, $\\text{m}$…), tandis que l’**aire** $\\mathcal{A}$ mesure la **surface** à l’intérieur (en $\\text{cm}^2$, $\\text{m}^2$…) :\n\n- **Carré** de côté $c$ : $\\mathcal{P} = 4c$ ; $\\mathcal{A} = c \\times c = c^2$ *(ex. côté $5\\text{ cm} \\implies \\mathcal{P} = 20\\text{ cm}$, $\\mathcal{A} = 25\\text{ cm}^2$)*.\n- **Rectangle** de longueur $L$ et largeur $\\ell$ : $\\mathcal{P} = 2(L + \\ell)$ ; $\\mathcal{A} = L \\times \\ell$.\n- **Triangle rectangle** de côtés de l’angle droit $a$ et $b$ : $\\mathcal{A} = \\dfrac{a \\times b}{2}$.\n- **Triangle quelconque** de base $b$ et hauteur $h$ : $\\mathcal{A} = \\dfrac{b \\times h}{2}$.\n- **Cercle et disque** de rayon $R$ (et diamètre $D = 2R$) :\n$$\\mathcal{P}_{\\text{cercle}} = 2 \\times \\pi \\times R = \\pi \\times D \\qquad ; \\qquad \\mathcal{A}_{\\text{disque}} = \\pi \\times R \\times R = \\pi R^2$$'
            },
            {
              type: 'property',
              title: 'Convertir les unités d’aire',
              content:
                'Un carré de $1\\text{ m}$ de côté mesure $10\\text{ dm}$ de côté : on peut y ranger $10 \\times 10 = 100$ petits carrés de $1\\text{ dm}^2$ !\n\nPour les aires, chaque changement d’unité décale donc la virgule de **2 rangs** (on multiplie ou on divise par **$100$**) :\n$$1\\text{ m}^2 = 100\\text{ dm}^2 = 10\\,000\\text{ cm}^2 \\quad ; \\quad 1\\text{ ha} = 1\\text{ hm}^2 = 10\\,000\\text{ m}^2$$\n*Exemple* : $3{,}5\\text{ m}^2 = 350\\text{ dm}^2$.'
            },
            {
              type: 'example',
              title: 'Périmètre et aire d’un terrain de stade',
              statement:
                'Un stade est formé d’un rectangle de $100\\text{ m}$ sur $60\\text{ m}$, avec un demi-disque de diamètre $60\\text{ m}$ à chaque bout.\nCalculer la valeur exacte puis l’arrondi à l’unité de son périmètre et de son aire.',
              solution:
                'Les deux demi-disques de diamètre $D = 60\\text{ m}$ (rayon $R = 30\\text{ m}$) forment ensemble **un disque entier** de rayon $30\\text{ m}$.\n\n- **Périmètre** : les deux longueurs droites du rectangle $+$ le tour du cercle complet :\n$$\\mathcal{P} = 2 \\times 100 + \\pi \\times 60 = 200 + 60\\pi\\text{ m} \\approx 388\\text{ m}$$\n- **Aire** : l’aire du rectangle $+$ l’aire du disque complet :\n$$\\mathcal{A} = 100 \\times 60 + \\pi \\times 30^2 = 6\\,000 + 900\\pi\\text{ m}^2 \\approx 8\\,827\\text{ m}^2$$'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Pavé droit, cube et volumes',
          blocks: [
            {
              type: 'definition',
              title: 'Pavé droit et cube',
              content:
                'Un **parallélépipède rectangle** (ou **pavé droit**) a la forme d’une boîte à chaussures : il a $6$ faces rectangulaires, $8$ sommets et $12$ arêtes.\n\nUn **cube** (comme un dé à jouer) est un pavé droit dont les $6$ faces sont des carrés tous égaux de côté $c$.'
            },
            {
              type: 'property',
              title: 'Volume du pavé droit et conversions en litres',
              content:
                'Pour calculer le volume d’un pavé droit, on multiplie ses trois dimensions (exprimées **dans la même unité**) :\n$$\\mathcal{V}_{\\text{pavé}} = L \\times \\ell \\times h \\qquad ; \\qquad \\mathcal{V}_{\\text{cube}} = c \\times c \\times c = c^3$$\nPour les volumes, chaque unité vaut **$1\\,000$ fois** la suivante ($3$ rangs dans le tableau). Retiens bien ce repère : une brique de lait de **$1\\text{ L}$**, c’est exactement un cube de $1\\text{ dm}$ ($10\\text{ cm}$) de côté !\n$$1\\text{ m}^3 = 1\\,000\\text{ dm}^3 = 1\\,000\\text{ L} \\qquad ; \\qquad 1\\text{ dm}^3 = 1\\text{ L} \\qquad ; \\qquad 1\\text{ cm}^3 = 1\\text{ mL}$$'
            },
            {
              type: 'example',
              title: 'Combien de litres dans un aquarium ?',
              statement:
                'Un aquarium en forme de pavé droit mesure $80\\text{ cm}$ de long, $35\\text{ cm}$ de large et $40\\text{ cm}$ de haut. On le remplit d’eau jusqu’à $5\\text{ cm}$ du bord. Combien de litres d’eau contient-il ?',
              solution:
                '1. La hauteur d’eau est : $h_{\\text{eau}} = 40 - 5 = 35\\text{ cm}$.\n2. Le volume d’eau en $\\text{cm}^3$ vaut :\n$$\\mathcal{V} = 80 \\times 35 \\times 35 = 98\\,000\\text{ cm}^3$$\n3. Comme $1\\text{ dm}^3 = 1\\,000\\text{ cm}^3$ et $1\\text{ dm}^3 = 1\\text{ L}$, on divise par $1\\,000$ :\n$$\\mathcal{V} = 98\\text{ dm}^3 = 98\\text{ L}$$'
            },
            {
              type: 'warning',
              title: 'Ne confonds pas $2\\pi R$ et $\\pi R^2$, ni $10$ et $1\\,000$ !',
              content:
                '- **Astuce unités** : $\\pi R^2$ multiplie deux longueurs ($R \\times R \\to \\text{m}^2$), c’est donc l’**aire** ; $2\\pi R$ n’a qu’une longueur ($\\text{m}$), c’est donc le **périmètre** !\n- Pour les volumes, n’oublie jamais que $1\\text{ m}^3 = 1\\,000\\text{ L}$ (jamais $10\\text{ L}$ ni $100\\text{ L}$).'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. La symétrie axiale (par pliage)',
          blocks: [
            {
              type: 'definition',
              title: 'Le symétrique d’un point par rapport à une droite',
              content:
                'Si tu plies ta feuille le long d’une droite $(d)$, le point $M$ vient se poser exactement sur son **symétrique** $M\'$ !\n\n- Si $M \\notin (d)$, la droite $(d)$ est la **médiatrice du segment $[MM\']$** : $(MM\') \\perp (d)$ et $(d)$ passe par le milieu de $[MM\']$.\n- Si $M \\in (d)$ (le point est sur le pli), il ne bouge pas : son symétrique est $M$ lui-même ($M\' = M$).'
            },
            {
              type: 'theorem',
              title: 'Ce que la symétrie axiale ne change pas',
              badge: 'Exigible',
              content:
                'Quand on plie une figure par symétrie axiale, elle ne se déforme jamais : son image a exactement la même forme et la même taille !\n\nLa symétrie axiale conserve :\n- l’**alignement** (le symétrique d’une droite est une droite) ;\n- les **longueurs** (un segment garde sa longueur, un cercle garde son rayon) ;\n- les **milieux** ;\n- les **mesures d’angles** (et donc les angles droits) ;\n- les **périmètres** et les **aires**.'
            },
            {
              type: 'agrege',
              title: 'Le petit plus : vérifie toujours tes formules avec les unités !',
              content:
                'Regarder si ta formule donne bien des $\\text{m}$ (contour), des $\\text{m}^2$ (surface) ou des $\\text{m}^3$ (volume) est un super réflexe anti-erreur. Il te sauvera souvent en maths comme en physique-chimie !'
            }
          ]
        }
      ],
      summary: [
        'Cercle : $\\mathcal{P} = 2\\pi R = \\pi D$ ; disque : $\\mathcal{A} = \\pi R^2$ ; triangle : $\\mathcal{A} = \\dfrac{b \\times h}{2}$.',
        'Aires : on décale de $2$ rangs par unité ($1\\text{ m}^2 = 100\\text{ dm}^2$).',
        'Volumes : $\\mathcal{V}_{\\text{pavé}} = L \\times \\ell \\times h$, on décale de $3$ rangs par unité, et $1\\text{ dm}^3 = 1\\text{ L}$.',
        'Symétrie axiale : $M\'$ est le symétrique de $M$ par rapport à $(d)$ quand $(d)$ est la médiatrice de $[MM\']$.',
        'La symétrie axiale conserve alignement, longueurs, milieux, angles, périmètres et aires.'
      ]
    },

    /* =====================================================================
       CLASSE DE CINQUIÈME (5e-1 à 5e-6)
       ===================================================================== */
    {
      id: '5e-1',
      level: '5e',
      number: 1,
      title: 'Nombres relatifs : comparer, additionner, soustraire et se repérer',
      subtitle: 'Nombres positifs et négatifs, sommes algébriques, distances et coordonnées dans un repère',
      duration: '3h d’étude',
      prerequisites: [
        'Comparer et placer des nombres décimaux sur une demi-droite graduée (6e)',
        'Additionner et soustraire des nombres décimaux positifs'
      ],
      objectives: [
        'Comparer des nombres positifs et négatifs sans se tromper',
        'Trouver l’opposé et la distance à zéro d’un nombre relatif',
        'Additionner, soustraire et calculer une suite de nombres relatifs',
        'Lire et placer un point grâce à ses coordonnées $(x\\,;\\,y)$'
      ],
      agregIntro:
        'Les nombres négatifs existent partout autour de toi : sur un thermomètre en hiver ($-5^\\circ\\text{C}$), dans un ascenseur pour aller au sous-sol (étage $-2$) ou dans un jeu quand on perd des points ! Grâce à eux, même $3 - 7$ a maintenant une réponse.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Nombres relatifs, opposé et comparaison',
          blocks: [
            {
              type: 'definition',
              title: 'Nombre relatif, distance à zéro et opposé',
              content:
                'Un **nombre relatif** est formé d’un **signe** ($+$ ou $-$) et d’une **distance à zéro** (comme un étage au-dessus ou en dessous du rez-de-chaussée $0$). Le nombre $0$ est à la fois positif et négatif.\n\n- Deux nombres **opposés** ont la **même distance à zéro** mais des **signes contraires** : leur somme vaut $0$ (ex. $-4$ et $+4$ sont opposés ; l’opposé de $a$ s’écrit $-a$).\n- Sur une droite graduée d’origine $O$, chaque point $M$ est repéré par un nombre appelé son **abscisse**, notée $x_M$.'
            },
            {
              type: 'property',
              title: 'Comparer deux nombres relatifs',
              content:
                'Sur une droite graduée orientée de gauche à droite, le plus petit nombre est toujours le plus à gauche :\n\n1. Tout nombre **négatif** est plus petit que tout nombre **positif**.\n2. Entre deux nombres **positifs**, le plus grand est celui qui a la **plus grande** distance à zéro.\n3. Entre deux nombres **négatifs**, le plus grand est celui qui a la **plus petite** distance à zéro (le plus proche de $0$).\n\n*Exemple* : $-8 < -3 < 0 < +2 < +5$.'
            },
            {
              type: 'warning',
              title: 'Chez les négatifs, l’ordre s’inverse !',
              content:
                'On a bien $8 > 3$, mais **$-8 < -3$** ! Pense au thermomètre : il fait plus froid à $-8^\\circ\\text{C}$ qu’à $-3^\\circ\\text{C}$. Attention aussi : $-a$ n’est pas toujours négatif ; si $a = -5$, alors son opposé vaut $-a = +5$.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Additionner et soustraire des nombres relatifs',
          blocks: [
            {
              type: 'property',
              title: 'Additionner deux nombres relatifs',
              content:
                'Pense à un jeu de société : $+$ tu gagnes des points, $-$ tu perds des points !\n\n- **Même signe** : tu gardes le **signe commun** et tu **additionnes** les distances à zéro.\n$$(-7) + (-4) = -11$$\n- **Signes contraires** : le signe du nombre le plus « fort » (la **plus grande distance à zéro**) gagne, et tu **soustrais** la petite distance à la grande.\n$$(-12) + (+5) = -7 \\qquad ; \\qquad (-4) + (+9{,}5) = +5{,}5$$'
            },
            {
              type: 'theorem',
              title: 'Soustraire un nombre relatif',
              badge: 'Exigible',
              content:
                '**Soustraire un nombre relatif revient à ajouter son opposé** :\n$$a - b = a + (-b)$$\n*Exemple* : $5 - (-3) = 5 + (+3) = 8$.\n\nSur une droite graduée, la distance $AB$ entre deux points $A(x_A)$ et $B(x_B)$ est toujours égale à « **plus grande abscisse moins plus petite abscisse** » (un résultat toujours positif).'
            },
            {
              type: 'method',
              title: 'Calculer une somme algébrique sans erreur',
              content:
                'Quand plusieurs additions et soustractions s’enchaînent, organise ton calcul en 3 réflexes simples :',
              steps: [
                'Transforme toutes les soustractions en additions de l’opposé (raccourcis : $+(-a) = -a$ et $-(-a) = +a$).',
                'Repère et barre les **nombres opposés** qui s’annulent ($-14 + 14 = 0$).',
                'Regroupe tous les **positifs** ensemble et tous les **négatifs** ensemble, puis termine par une seule addition.'
              ]
            },
            {
              type: 'example',
              title: 'Calculer une somme algébrique et une distance',
              statement:
                '1. Calculer $S = (-14) - (-9) + (-6) - (+11) + (+14)$.\n2. Sur une droite graduée, $A$ a pour abscisse $-7{,}5$ et $B$ a pour abscisse $-2{,}2$. Calculer la longueur $AB$.',
              solution:
                '1. On transforme d’abord les soustractions en additions de l’opposé :\n$$\\begin{aligned} S &= (-14) + (+9) + (-6) + (-11) + (+14) \\\\ &= \\underbrace{(-14) + (+14)}_{=\\,0} + (+9) + (-6) + (-11) \\\\ &= 9 + (-17) \\\\ &= -8 \\end{aligned}$$\n\n2. Comparons les abscisses : $-2{,}2 > -7{,}5$, donc $B$ est à droite de $A$. On calcule « grande abscisse $-$ petite abscisse » :\n$$AB = x_B - x_A = (-2{,}2) - (-7{,}5) = (-2{,}2) + (+7{,}5) = 5{,}3$$'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Se repérer dans le plan',
          blocks: [
            {
              type: 'definition',
              title: 'Repère orthogonal et coordonnées d’un point',
              content:
                'Comme à la bataille navale ou sur une carte au trésor, on utilise deux axes gradués perpendiculaires qui se croisent à l’origine $O(0\\,;\\,0)$ :\n\n- l’axe **horizontal** est l’**axe des abscisses** ;\n- l’axe **vertical** est l’**axe des ordonnées**.\n\nChaque point $M$ est repéré par ses deux **coordonnées** $(x_M\\,;\\,y_M)$ : son **abscisse** $x_M$ (en premier, horizontalement) puis son **ordonnée** $y_M$ (en second, verticalement).\n\n*Exemple* : pour placer $A(3\\,;\\,-2)$, on part de $O$, on avance de $3$ vers la droite, puis on descend de $2$.'
            },
            {
              type: 'warning',
              title: 'Ne mélange pas abscisse et ordonnée !',
              content:
                'L’ordre compte : $A(3\\,;\\,-2)$ et $B(-2\\,;\\,3)$ ne sont **pas** au même endroit ! Astuce : ordre alphabétique **A**bscisse avant **O**rdonnée (**x** avant **y**), comme quand tu marches jusqu’à l’ascenseur avant de monter ou descendre !'
            },
            {
              type: 'agrege',
              title: 'Le petit plus : vers la valeur absolue et les graphiques du lycée',
              content:
                'En Seconde, la « distance à zéro » portera un nom officiel : la **valeur absolue** $|a|$, et la distance sur la droite s’écrira simplement $AB = |x_B - x_A|$. Quant au repère à deux axes, inventé par Descartes, il te servira bientôt à tracer toutes tes courbes et fonctions !'
            }
          ]
        }
      ],
      summary: [
        'Entre deux nombres négatifs, le plus grand est le plus proche de $0$ : $-8 < -3$.',
        'Addition : même signe $\\to$ on additionne ; signes contraires $\\to$ le plus fort gagne et on soustrait.',
        'Soustraction : on ajoute l’opposé ($a - b = a + (-b)$ et $-(-a) = +a$).',
        'Distance sur une droite graduée : $AB = x_{\\text{max}} - x_{\\text{min}} \\ge 0$.',
        'Coordonnées $M(x_M\\,;\\,y_M)$ : **abscisse** $x_M$ d’abord (horizontal), **ordonnée** $y_M$ ensuite (vertical).'
      ]
    },

    {
      id: '5e-2',
      level: '5e',
      number: 2,
      title: 'Enchaînements de calculs, distributivité et début du calcul littéral',
      subtitle: 'Calculer avec des lettres, tester une égalité, développer, factoriser et réduire',
      duration: '3h d’étude',
      prerequisites: [
        'Connaître les priorités de calcul (6e)',
        'Additionner et soustraire des nombres relatifs (5e-1)'
      ],
      objectives: [
        'Calculer des expressions avec parenthèses et grands traits de fraction',
        'Écrire simplement une expression avec une lettre et remplacer la lettre par un nombre',
        'Tester si une égalité est vraie pour une valeur donnée',
        'Développer, factoriser et réduire avec la formule $k(a + b) = ka + kb$'
      ],
      agregIntro:
        'En 5e, les lettres entrent dans les calculs ! Une lettre comme $x$ représente un nombre mystère : cela permet d’écrire une formule valable pour tous les nombres d’un coup, et même d’inventer des astuces de calcul mental.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Traits de fraction, expressions littérales et test d’égalité',
          blocks: [
            {
              type: 'property',
              title: 'Le grand trait de fraction cache des parenthèses',
              content:
                'Quand un calcul a un grand trait de fraction, on calcule tout le numérateur et tout le dénominateur **comme s’ils étaient entre parenthèses**, puis on divise à la fin :\n$$\\frac{18 + 6}{10 - 2} = (18 + 6) \\div (10 - 2) = 24 \\div 8 = 3$$'
            },
            {
              type: 'definition',
              title: 'Bien écrire une expression littérale',
              content:
                'Une **expression littérale** est un calcul dans lequel un ou plusieurs nombres sont remplacés par des lettres.\n\nLes 3 règles pour simplifier son écriture :\n- On peut cacher le signe $\\times$ devant une lettre ou une parenthèse : $3 \\times x = 3x$, $a \\times b = ab$, $5 \\times (x + 2) = 5(x + 2)$ *(jamais entre deux chiffres : $3 \\times 5 \\neq 35$ !)*.\n- On écrit plus simplement : $1 \\times x = x$, $0 \\times x = 0$, $x \\times x = x^2$ (« $x$ au carré ») et $x \\times x \\times x = x^3$ (« $x$ au cube »).\n- Dans une multiplication, le nombre se place toujours devant la lettre : $x \\times 7 = 7x$.'
            },
            {
              type: 'method',
              title: 'Tester si une égalité est vraie',
              steps: [
                'Calcule **à part** le **côté gauche** en remplaçant la lettre par le nombre donné (pense à remettre les $\\times$ cachés !).',
                'Calcule **à part** le **côté droit**.',
                'Compare tes deux résultats : s’ils sont égaux, l’égalité est **vraie** pour cette valeur ; sinon elle est **fausse**.'
              ],
              content:
                'Pense à une balance à deux plateaux : pèse chaque côté séparément, et n’écris jamais $=$ entre les deux avant d’avoir vérifié !'
            },
            {
              type: 'example',
              title: 'Tester l’égalité $3x^2 - 2 = 4x + 5$',
              statement:
                'L’égalité $3x^2 - 2 = 4x + 5$ est-elle vraie pour $x = 2$ ? Et pour $x = 3$ ?',
              solution:
                '- **Pour $x = 2$** :\n  - Côté gauche : $3 \\times 2^2 - 2 = 3 \\times 4 - 2 = 12 - 2 = 10$.\n  - Côté droit : $4 \\times 2 + 5 = 8 + 5 = 13$.\n  Comme $10 \\neq 13$, l’égalité est **fausse** pour $x = 2$.\n\n- **Pour $x = 3$** :\n  - Côté gauche : $3 \\times 3^2 - 2 = 3 \\times 9 - 2 = 27 - 2 = 25$.\n  - Côté droit : $4 \\times 3 + 5 = 12 + 5 = 17$.\n  Comme $25 \\neq 17$, l’égalité est aussi **fausse** pour $x = 3$.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Simple distributivité : développer, factoriser et réduire',
          blocks: [
            {
              type: 'theorem',
              title: 'La simple distributivité',
              badge: 'Exigible',
              content:
                'Multiplier une parenthèse par un nombre $k$, c’est **distribuer** $k$ à chaque terme à l’intérieur !\n\nPour tous nombres $k$, $a$ et $b$ :\n$$k(a + b) = ka + kb \\qquad \\text{et} \\qquad k(a - b) = ka - kb$$\n- De gauche à droite, on **développe** (on transforme un produit en somme ou différence).\n- De droite à gauche, on **factorise** (on remet le **facteur commun** $k$ devant les parenthèses pour obtenir un produit).\n\n*Exemple* : $3(x + 4) = 3 \\times x + 3 \\times 4 = 3x + 12$.'
            },
            {
              type: 'proof',
              title: 'Comprendre la formule avec l’aire d’un rectangle (pour $k, a, b > 0$)',
              exigible: false,
              content:
                'Imagine un grand rectangle de largeur $k$ et de longueur $a + b$.\nSon aire totale vaut $\\mathcal{A} = k \\times (a + b)$.\nSi tu le coupes en deux petits rectangles de largeur $k$ et de longueurs $a$ et $b$, leurs aires valent $k \\times a$ et $k \\times b$.\nEn les recollant, l’aire ne change pas, donc $k(a + b) = ka + kb$ !'
            },
            {
              type: 'example',
              title: 'Développer, factoriser, réduire et prouver une règle',
              statement:
                '1. Développer $A = 4(3x - 5)$.\n2. Factoriser $B = 15x + 25$ et réduire $C = 7x + 3 - 2x + 5$.\n3. Prouver que la somme de trois entiers qui se suivent est toujours dans la table de $3$.',
              solution:
                '1. On distribue $4$ à $3x$ et à $5$ :\n$$A = 4 \\times 3x - 4 \\times 5 = 12x - 20$$\n\n2. Pour $B$, $15$ et $25$ sont tous deux dans la table de $5$ (facteur commun $5$) :\n$$B = 5 \\times 3x + 5 \\times 5 = 5(3x + 5)$$\nPour $C$, on regroupe les $x$ ensemble et les nombres seuls ensemble :\n$$C = (7 - 2)x + (3 + 5) = 5x + 8$$\n\n3. Notons $n$ le plus petit des trois entiers. Les deux suivants sont $n + 1$ et $n + 2$. Leur somme vaut :\n$$S = n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)$$\nComme $n + 1$ est un entier, $S$ s’écrit $3 \\times (\\text{un entier})$ : c’est donc **toujours un multiple de $3$** !'
            },
            {
              type: 'warning',
              title: 'On ne mélange pas les $x$ et les nombres seuls !',
              content:
                '- On ne peut pas additionner des familles différentes : $5x + 8$ ne vaut **jamais** $13x$ (comme $5$ pommes $+$ $8$ € !), et $x^2 + x$ ne vaut pas $x^3$.\n- Ne confonds pas $2x = x + x$ avec $x^2 = x \\times x$, ni $3x^2 = 3 \\times x \\times x$ avec $(3x)^2 = 9x^2$.\n- Un exemple chiffré ($4 + 5 + 6 = 15$) ne suffit jamais à prouver une règle générale : il faut utiliser une lettre $n$.'
            },
            {
              type: 'agrege',
              title: 'Le petit plus : briller en calcul mental avec la distributivité',
              content:
                'La distributivité est une super astuce de calcul mental ! Pour calculer $27 \\times 99$ de tête, fais $27 \\times (100 - 1) = 2\\,700 - 27 = 2\\,673$. Et pour $13 \\times 47 + 13 \\times 53$, factorise : $13 \\times (47 + 53) = 13 \\times 100 = 1\\,300$ en deux secondes !'
            }
          ]
        }
      ],
      summary: [
        'Un grand trait de fraction joue le rôle de parenthèses autour du haut et du bas.',
        'Simple distributivité : $k(a + b) = ka + kb$ (développer $\\leftrightarrow$ factoriser).',
        'Pour tester une égalité : calcule chaque côté **séparément**, puis compare.',
        'On ne regroupe que les termes de même famille ($3x + 5x = 8x$, mais $5x + 8$ ne se simplifie plus).'
      ]
    },

    {
      id: '5e-3',
      level: '5e',
      number: 3,
      title: 'Fractions : comparer, additionner et soustraire',
      subtitle: 'Mettre au même dénominateur, utiliser les produits en croix et additionner ou soustraire des fractions',
      duration: '3h d’étude',
      prerequisites: [
        'Trouver des fractions égales et simplifier une fraction (6e-2)',
        'Connaître les multiples communs et les nombres relatifs (5e-1)'
      ],
      objectives: [
        'Comparer deux fractions facilement (même dénominateur ou par rapport à $1$)',
        'Vérifier si deux fractions sont égales avec les produits en croix',
        'Additionner et soustraire deux fractions en les mettant au même dénominateur',
        'Résoudre des problèmes de partage avec des fractions'
      ],
      agregIntro:
        'Tu ne peux pas additionner des quarts et des tiers de pizza directement : les parts n’ont pas la même taille ! Dans ce chapitre, tu vas apprendre à recouper les parts à la même taille (le même dénominateur) pour comparer, additionner et soustraire toutes les fractions.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Reconnaître des fractions égales et les comparer',
          blocks: [
            {
              type: 'theorem',
              title: 'Les produits en croix',
              badge: 'Exigible',
              content:
                'Deux fractions sont égales si et seulement si leurs multiplications en diagonale donnent le même résultat !\n\nPour tous nombres $a, b, c, d$ (avec $b \\neq 0$ et $d \\neq 0$) :\n$$\\frac{a}{b} = \\frac{c}{d} \\iff a \\times d = b \\times c$$\n*Exemple* : $\\dfrac{3}{4} = \\dfrac{9}{12}$ car $3 \\times 12 = 36$ et $4 \\times 9 = 36$.'
            },
            {
              type: 'proof',
              title: 'Pourquoi les produits en croix fonctionnent',
              exigible: false,
              content:
                'Mettons les deux fractions sur le même dénominateur non nul $b \\times d$ :\n$$\\frac{a}{b} = \\frac{a \\times d}{b \\times d} \\qquad \\text{et} \\qquad \\frac{c}{d} = \\frac{b \\times c}{b \\times d}$$\nComme elles ont maintenant le même dénominateur, elles sont égales si et seulement si leurs numérateurs sont égaux, c’est-à-dire $a \\times d = b \\times c$.'
            },
            {
              type: 'property',
              title: 'Comparer deux fractions positives',
              content:
                'Pour savoir quelle part de gâteau est la plus grande, regarde d’abord ce que les fractions ont en commun :\n\n- **Même dénominateur** ($b > 0$) : les parts ont la même taille, donc la plus grande fraction a le plus grand numérateur (ex. $\\dfrac{3}{7} < \\dfrac{5}{7}$).\n- **Même numérateur** ($a > 0$) : plus on coupe le gâteau en beaucoup de parts, plus chaque part est petite ! Donc l’ordre est inversé (ex. $\\dfrac{1}{3} > \\dfrac{1}{5}$).\n- **Cas général** : on les met d’abord au **même dénominateur** (le plus petit multiple commun).'
            },
            {
              type: 'example',
              title: 'Comparer deux fractions avec astuce',
              statement:
                'Comparer $\\dfrac{5}{6}$ et $\\dfrac{7}{8}$, puis comparer $\\dfrac{17}{18}$ et $\\dfrac{23}{21}$.',
              solution:
                '- **Pour $\\dfrac{5}{6}$ et $\\dfrac{7}{8}$** : le plus petit multiple commun à $6$ et $8$ est $24$ ($6 \\times 4 = 24$ et $8 \\times 3 = 24$) :\n$$\\frac{5}{6} = \\frac{5 \\times 4}{6 \\times 4} = \\frac{20}{24} \\qquad \\text{et} \\qquad \\frac{7}{8} = \\frac{7 \\times 3}{8 \\times 3} = \\frac{21}{24}$$\nComme $20 < 21$, on obtient $\\dfrac{5}{6} < \\dfrac{7}{8}$.\n\n- **Pour $\\dfrac{17}{18}$ et $\\dfrac{23}{21}$** : pas besoin de calculer ! On compare à $1$ :\n$$\\frac{17}{18} < 1 \\quad (\\text{car } 17 < 18) \\qquad \\text{et} \\qquad \\frac{23}{21} > 1 \\quad (\\text{car } 23 > 21)$$\nDonc tout de suite : $\\dfrac{17}{18} < \\dfrac{23}{21}$.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Additionner et soustraire des fractions',
          blocks: [
            {
              type: 'theorem',
              title: 'Même dénominateur : on additionne juste les numérateurs',
              badge: 'Exigible',
              content:
                'Quand deux fractions ont le même dénominateur, les parts ont la même taille : on compte juste combien de parts on a !\n\nPour tous nombres $a, b$ et $d \\neq 0$ :\n$$\\frac{a}{d} + \\frac{b}{d} = \\frac{a + b}{d} \\qquad ; \\qquad \\frac{a}{d} - \\frac{b}{d} = \\frac{a - b}{d}$$\n*Exemple* : $\\dfrac{2}{7} + \\dfrac{3}{7} = \\dfrac{5}{7}$ ($2$ septièmes $+$ $3$ septièmes $=$ $5$ septièmes).'
            },
            {
              type: 'method',
              title: 'Additionner ou soustraire avec des dénominateurs différents',
              content:
                'Si les dénominateurs sont différents, on recoupe d’abord toutes les parts à la même taille :',
              steps: [
                'Trouve le **plus petit multiple commun** aux dénominateurs (si tu as un entier $n$, écris-le $\\dfrac{n}{1}$).',
                'Transforme chaque fraction pour lui donner ce dénominateur commun (en multipliant en haut et en bas par le même nombre).',
                'Additionne ou soustrais les numérateurs en gardant le dénominateur commun.',
                '**Simplifie toujours** la fraction finale si c’est possible.'
              ]
            },
            {
              type: 'example',
              title: 'Calculer et simplifier des sommes et différences',
              statement:
                'Calculer et simplifier au maximum : $A = \\dfrac{5}{6} + \\dfrac{7}{9}$ et $B = 2 - \\dfrac{5}{12} - \\dfrac{1}{4}$.',
              solution:
                '- **Pour $A$**, le plus petit multiple commun à $6$ et $9$ est $18$ :\n$$A = \\frac{5 \\times 3}{6 \\times 3} + \\frac{7 \\times 2}{9 \\times 2} = \\frac{15}{18} + \\frac{14}{18} = \\frac{29}{18}$$\nOn ne peut plus simplifier $\\dfrac{29}{18}$.\n\n- **Pour $B$**, $12$ est dans la table de $1$ et de $4$ :\n$$B = \\frac{2 \\times 12}{12} - \\frac{5}{12} - \\frac{1 \\times 3}{4 \\times 3} = \\frac{24 - 5 - 3}{12} = \\frac{16}{12} = \\frac{4 \\times 4}{4 \\times 3} = \\frac{4}{3}$$'
            },
            {
              type: 'warning',
              title: 'On n’additionne JAMAIS les dénominateurs !',
              content:
                'Deux moitiés de pizza font une pizza entière : $\\dfrac{1}{2} + \\dfrac{1}{2} = \\dfrac{2}{2} = 1$, et certainement pas $\\dfrac{1+1}{2+2} = \\dfrac{2}{4} = \\dfrac{1}{2}$ ! Garde toujours le dénominateur commun tel quel.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Résoudre un problème de partage',
          blocks: [
            {
              type: 'example',
              title: 'Partager un budget mensuel',
              statement:
                'Une famille dépense $\\dfrac{1}{3}$ de son budget mensuel pour le logement, $\\dfrac{1}{4}$ pour la nourriture et $\\dfrac{1}{6}$ pour les transports et loisirs. Le reste est mis de côté.\n1. Quelle fraction du budget est mise de côté ?\n2. Cette somme représente $750$ €. Quel est le budget total du mois ?',
              solution:
                '1. Calculons la fraction dépensée (dénominateur commun $12$) :\n$$\\frac{1}{3} + \\frac{1}{4} + \\frac{1}{6} = \\frac{4}{12} + \\frac{3}{12} + \\frac{2}{12} = \\frac{9}{12} = \\frac{3}{4}$$\nIl reste donc :\n$$1 - \\frac{3}{4} = \\frac{4}{4} - \\frac{3}{4} = \\frac{1}{4}$$\n\n2. Un quart ($\\dfrac{1}{4}$) du budget vaut $750$ €. Le budget total vaut donc $4$ fois plus :\n$$4 \\times 750 = 3\\,000\\text{ euros}$$'
            },
            {
              type: 'agrege',
              title: 'Le petit plus : choisis toujours le plus petit dénominateur commun !',
              content:
                'Pour calculer $\\dfrac{5}{6} + \\dfrac{7}{9}$, prendre $6 \\times 9 = 54$ marche aussi, mais oblige à manipuler de gros nombres puis à simplifier par $3$. En choisissant directement $18$, le calcul est trois fois plus simple et plus sûr !'
            }
          ]
        }
      ],
      summary: [
        'Produits en croix : $\\dfrac{a}{b} = \\dfrac{c}{d} \\iff a \\times d = b \\times c$ ($b, d \\neq 0$).',
        'Pour additionner ou soustraire des fractions : mets-les au **même dénominateur** (le plus petit possible).',
        'Formule : $\\dfrac{a}{d} \\pm \\dfrac{b}{d} = \\dfrac{a \\pm b}{d}$ — on n’additionne **jamais** les dénominateurs !',
        'Pense toujours à simplifier la fraction obtenue à la fin.'
      ]
    },

    {
      id: '5e-4',
      level: '5e',
      number: 4,
      title: 'Symétrie centrale, parallélogrammes et quadrilatères particuliers',
      subtitle: 'Demi-tour autour d’un point, parallélogramme, rectangle, losange et carré',
      duration: '3h30 d’étude',
      prerequisites: [
        'Connaître la symétrie axiale et les droites parallèles ou perpendiculaires (6e)',
        'Repérer le milieu d’un segment et lire les codages d’une figure'
      ],
      objectives: [
        'Construire le symétrique d’une figure par un demi-tour autour d’un point',
        'Utiliser les propriétés du parallélogramme pour trouver des longueurs ou des angles',
        'Prouver qu’un quadrilatère est un parallélogramme',
        'Prouver qu’un parallélogramme est un rectangle, un losange ou un carré'
      ],
      agregIntro:
        'Regarde une carte à jouer comme la dame de cœur : si tu lui fais faire un demi-tour, elle reste exactement pareille ! C’est la symétrie centrale, et c’est elle qui explique tous les secrets du parallélogramme, du rectangle, du losange et du carré.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. La symétrie centrale (le demi-tour)',
          blocks: [
            {
              type: 'definition',
              title: 'Le symétrique d’un point par rapport à un point $O$',
              content:
                'Faire le symétrique d’un point $M$ par rapport à un **centre de symétrie** $O$, c’est faire tourner $M$ d’un **demi-tour** ($180^\\circ$) autour de $O$ !\n\n- Le point symétrique $M\'$ est le seul point tel que **$O$ est le milieu du segment $[MM\']$**.\n- Le point $O$ ne bouge pas : son symétrique est $O$ lui-même.\n\n*Pour le tracer* : prolonge $[MO]$ à la règle au-delà de $O$ et reporte la longueur $MO$ au compas de l’autre côté.'
            },
            {
              type: 'theorem',
              title: 'Ce que la symétrie centrale conserve',
              badge: 'Exigible',
              content:
                'Un demi-tour ne déforme jamais une figure : son image garde exactement la même forme et la même taille !\n\n- La symétrie centrale conserve l’**alignement**, les **longueurs**, les **milieux**, les **mesures d’angles** et les **aires**.\n- **Propriété spéciale** : le symétrique d’une droite $(d)$ par rapport à $O$ est toujours une droite $(d\')$ **parallèle** à $(d)$ (ou la même droite si $O \\in (d)$).'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Le parallélogramme : propriétés et preuves',
          blocks: [
            {
              type: 'definition',
              title: 'Qu’est-ce qu’un parallélogramme ?',
              content:
                'Un **parallélogramme** est un quadrilatère (non croisé) dont les **côtés opposés sont parallèles deux à deux**.\n\n*Attention à l’ordre des lettres* : on lit toujours les sommets en faisant le tour ! Dans le parallélogramme $ABCD$, les côtés opposés sont $[AB]$ et $[CD]$, puis $[BC]$ et $[AD]$ ; les diagonales sont $[AC]$ et $[BD]$.'
            },
            {
              type: 'svg',
              title: 'Le parallélogramme ABCD et son centre de symétrie O',
              caption: 'Dans le parallélogramme $ABCD$, les diagonales $[AC]$ et $[BD]$ se coupent en leur milieu $O$, centre de symétrie : $AB = CD$, $AD = BC$, $(AB) \\parallel (CD)$ et $(AD) \\parallel (BC)$.',
              svg: '<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;">' +
                '<!-- Remplissage léger -->' +
                '<polygon points="115,48 335,48 295,172 75,172" fill="#EFF6FF" stroke="#1E3A8A" stroke-width="2.4"/>' +
                '<!-- Diagonales -->' +
                '<line x1="115" y1="48" x2="295" y2="172" stroke="#0F766E" stroke-width="1.8" stroke-dasharray="6 4"/>' +
                '<line x1="335" y1="48" x2="75" y2="172" stroke="#0F766E" stroke-width="1.8" stroke-dasharray="6 4"/>' +
                '<!-- Codage côtés AB = DC (double trait) -->' +
                '<line x1="220" y1="42" x2="225" y2="54" stroke="#1E3A8A" stroke-width="1.8"/>' +
                '<line x1="226" y1="42" x2="231" y2="54" stroke="#1E3A8A" stroke-width="1.8"/>' +
                '<line x1="180" y1="166" x2="185" y2="178" stroke="#1E3A8A" stroke-width="1.8"/>' +
                '<line x1="186" y1="166" x2="191" y2="178" stroke="#1E3A8A" stroke-width="1.8"/>' +
                '<!-- Codage côtés AD = BC (simple trait) -->' +
                '<line x1="89" y1="108" x2="101" y2="112" stroke="#1E3A8A" stroke-width="1.8"/>' +
                '<line x1="309" y1="108" x2="321" y2="112" stroke="#1E3A8A" stroke-width="1.8"/>' +
                '<!-- Codage diagonales OA = OC (petit cercle) -->' +
                '<circle cx="160" cy="79" r="3.5" fill="none" stroke="#0F766E" stroke-width="1.7"/>' +
                '<circle cx="250" cy="141" r="3.5" fill="none" stroke="#0F766E" stroke-width="1.7"/>' +
                '<!-- Codage diagonales OB = OD (croix) -->' +
                '<line x1="266" y1="76" x2="274" y2="82" stroke="#B45309" stroke-width="1.8"/>' +
                '<line x1="274" y1="76" x2="266" y2="82" stroke="#B45309" stroke-width="1.8"/>' +
                '<line x1="136" y1="138" x2="144" y2="144" stroke="#B45309" stroke-width="1.8"/>' +
                '<line x1="144" y1="138" x2="136" y2="144" stroke="#B45309" stroke-width="1.8"/>' +
                '<!-- Sommets et centre O -->' +
                '<circle cx="115" cy="48" r="4" fill="#0F172A"/>' +
                '<circle cx="335" cy="48" r="4" fill="#0F172A"/>' +
                '<circle cx="295" cy="172" r="4" fill="#0F172A"/>' +
                '<circle cx="75" cy="172" r="4" fill="#0F172A"/>' +
                '<circle cx="205" cy="110" r="4.5" fill="#0F766E"/>' +
                '<!-- Labels -->' +
                '<text x="98" y="42" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#0F172A">A</text>' +
                '<text x="342" y="45" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#0F172A">B</text>' +
                '<text x="303" y="187" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#0F172A">C</text>' +
                '<text x="58" y="187" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#0F172A">D</text>' +
                '<text x="200" y="96" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#0F766E">O</text>' +
                '<text x="160" y="205" font-family="system-ui, sans-serif" font-size="12" fill="#475569">O milieu de [AC] et de [BD]</text>' +
                '</svg>'
            },
            {
              type: 'theorem',
              title: 'Ce qu’on sait dès qu’on a un parallélogramme',
              badge: 'Exigible',
              content:
                'Dès que $ABCD$ est un parallélogramme, son centre de symétrie $O$ lui donne quatre propriétés très utiles :\n\n1. Ses **diagonales se coupent en leur milieu** $O$ (son **centre de symétrie**).\n2. Ses **côtés opposés ont la même longueur** : $AB = CD$ et $AD = BC$.\n3. Ses **angles opposés sont égaux** ($\\widehat{A} = \\widehat{C}$ et $\\widehat{B} = \\widehat{D}$) et deux angles qui se suivent font **$180^\\circ$** ensemble ($\\widehat{A} + \\widehat{B} = 180^\\circ$, ils sont **supplémentaires**).\n4. Son aire vaut $\\mathcal{A} = \\text{base} \\times \\text{hauteur}$.\n\n*Exemple* : si $\\widehat{A} = 60^\\circ$, alors $\\widehat{C} = 60^\\circ$ et $\\widehat{B} = 180^\\circ - 60^\\circ = 120^\\circ$.'
            },
            {
              type: 'theorem',
              title: 'Comment prouver qu’un quadrilatère est un parallélogramme',
              badge: 'Clé Brevet',
              content:
                'Pour prouver qu’un quadrilatère non croisé $ABCD$ est un parallélogramme, il suffit de vérifier **une seule** de ces quatre conditions :\n\n1. Ses **diagonales ont le même milieu**.\n2. Ses côtés opposés sont **parallèles deux à deux**.\n3. Ses côtés opposés ont la **même longueur deux à deux** ($AB = CD$ et $AD = BC$).\n4. **Deux** côtés opposés sont à la fois **parallèles et de même longueur** (ex. $(AB) \\parallel (CD)$ et $AB = CD$).'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Rectangle, losange et carré',
          blocks: [
            {
              type: 'property',
              title: 'Passer du parallélogramme aux quadrilatères particuliers',
              content:
                'Le rectangle, le losange et le carré sont tous des **parallélogrammes** avec un petit truc en plus :\n\n- **Rectangle** = un parallélogramme avec **un angle droit**, OU des **diagonales de même longueur**.\n- **Losange** = un parallélogramme avec **deux côtés consécutifs de même longueur**, OU des **diagonales perpendiculaires**.\n- **Carré** = un quadrilatère qui est **à la fois un rectangle et un losange** (diagonales de même milieu, de même longueur et perpendiculaires).'
            },
            {
              type: 'example',
              title: 'Prouver qu’un quadrilatère est un losange en 2 étapes',
              statement:
                'Soit $ABC$ un triangle isocèle en $A$ ($AB = AC$), et $I$ le milieu de $[BC]$. On trace le point $D$, symétrique de $A$ par rapport à $I$.\nDémontrer que $ABDC$ est un losange.',
              solution:
                '**Étape 1 : Prouvons que $ABDC$ est un parallélogramme.**\n- On sait que $I$ est le milieu de $[BC]$.\n- Comme $D$ est le symétrique de $A$ par rapport à $I$, $I$ est aussi le milieu de $[AD]$.\n- Or, si un quadrilatère a ses diagonales qui se coupent en leur milieu, alors c’est un parallélogramme.\n- Donc **$ABDC$ est un parallélogramme**.\n\n**Étape 2 : Prouvons que c’est un losange.**\n- On sait que $ABDC$ est un parallélogramme et que $AB = AC$ (deux côtés qui se suivent sont égaux).\n- Or, un parallélogramme qui a deux côtés consécutifs de même longueur est un losange.\n- Donc **$ABDC$ est un losange**.'
            },
            {
              type: 'warning',
              title: 'N’oublie jamais l’étape « parallélogramme » !',
              content:
                'Des diagonales égales ne suffisent pas pour un rectangle (pense à un trapèze isocèle !), et des diagonales perpendiculaires ne suffisent pas pour un losange (pense à un cerf-volant !). Prouve **d’abord** que les diagonales ont le même milieu (donc que c’est un parallélogramme).'
            },
            {
              type: 'agrege',
              title: 'Le petit plus : la règle n°4 annonce les vecteurs du lycée !',
              content:
                'Dire que deux côtés opposés sont à la fois parallèles et de même longueur ($(AB) \\parallel (CD)$ et $AB = CD$), c’est exactement l’idée des **vecteurs** que tu découvriras en Seconde : $\\overrightarrow{AB} = \\overrightarrow{DC}$ (même direction, même sens, même longueur) !'
            }
          ]
        }
      ],
      summary: [
        'Symétrie centrale de centre $O$ : $O$ est le milieu de $[MM\']$ ; le symétrique d’une droite est une droite parallèle.',
        'Parallélogramme : diagonales de même milieu $\\iff$ côtés opposés parallèles $\\iff$ côtés opposés égaux $\\iff$ deux côtés opposés parallèles et égaux.',
        'Parallélogramme $+$ ($1$ angle droit OU diagonales égales) $\\implies$ **rectangle**.',
        'Parallélogramme $+$ ($2$ côtés consécutifs égaux OU diagonales perpendiculaires) $\\implies$ **losange**.',
        'Rectangle $+$ losange $\\implies$ **carré**.'
      ]
    },

    {
      id: '5e-5',
      level: '5e',
      number: 5,
      title: 'Triangles : inégalité triangulaire, somme des angles et droites remarquables',
      subtitle: 'Savoir si un triangle existe, calculer ses angles (180°), tracer ses médiatrices et ses hauteurs',
      duration: '3h30 d’étude',
      prerequisites: [
        'Connaître les types d’angles et la médiatrice d’un segment (6e-4)',
        'Calculer l’aire d’un triangle et reconnaître des droites parallèles'
      ],
      objectives: [
        'Vérifier si on peut construire un triangle avec trois longueurs données',
        'Reconnaître les angles opposés par le sommet, alternes-internes et correspondants',
        'Calculer un angle manquant grâce à la somme de $180^\\circ$ et savoir la démontrer',
        'Tracer le cercle circonscrit (médiatrices) et les hauteurs d’un triangle'
      ],
      agregIntro:
        'Peut-on fabriquer un triangle avec n’importe quelles baguettes ? Et pourquoi la somme des trois angles d’un triangle vaut-elle toujours exactement $180^\\circ$ ? Tu vas découvrir ces deux secrets et apprendre l’une des plus célèbres preuves des maths !',
      sections: [
        {
          id: 'sec-1',
          title: 'I. L’inégalité triangulaire',
          blocks: [
            {
              type: 'theorem',
              title: 'Le chemin le plus court est la ligne droite',
              badge: 'Exigible',
              content:
                'Pour aller d’un point $A$ à un point $B$, faire un détour par un point $C$ est toujours plus long (ou égal) que d’y aller tout droit !\n$$AB \\le AC + CB$$\n- Si **$AB < AC + CB$** : on peut former un vrai triangle.\n- Si **$AB = AC + CB$** : pas de détour, le point $C$ est posé sur le **segment $[AB]$** (les points $A, C, B$ sont alignés dans cet ordre).\n\n*Exemple* : avec $3\\text{ cm}$, $4\\text{ cm}$ et $5\\text{ cm}$, comme $5 < 3 + 4$, on peut bien construire le triangle.'
            },
            {
              type: 'method',
              title: 'Vérifier vite si un triangle est constructible',
              content:
                'Pas besoin de tester les trois côtés : il suffit de vérifier le plus long !',
              steps: [
                'Repère la **plus grande** des trois longueurs.',
                'Additionne les **deux autres** longueurs.',
                'Si $\\text{plus grande longueur} < \\text{somme des deux autres}$, le triangle existe ; s’il y a égalité, les points sont alignés ; sinon, c’est impossible.'
              ]
            },
            {
              type: 'example',
              title: 'Ce triangle existe-t-il ?',
              statement:
                'Peut-on construire un triangle $EFG$ avec $EF = 9\\text{ cm}$, $FG = 4{,}5\\text{ cm}$ et $EG = 4{,}2\\text{ cm}$ ?',
              solution:
                '1. La plus grande longueur est $EF = 9\\text{ cm}$.\n2. La somme des deux autres vaut :\n$$FG + EG = 4{,}5 + 4{,}2 = 8{,}7\\text{ cm}$$\n3. Comme $9 > 8{,}7$ ($EF > FG + EG$), les deux petits côtés sont trop courts pour se rejoindre : le triangle $EFG$ est **impossible à construire**.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Angles, parallèles et somme des angles d’un triangle',
          blocks: [
            {
              type: 'property',
              title: 'Angles opposés par le sommet, alternes-internes et correspondants',
              content:
                'Quand des droites se croisent, certains angles jumeaux ont exactement la même mesure !\n\n1. Deux angles **opposés par le sommet** (face à face à un croisement en X) ont toujours la **même mesure**.\n2. Quand deux droites $(d_1)$ et $(d_2)$ sont coupées par une sécante $(\\Delta)$ :\n   - **Si $(d_1) \\parallel (d_2)$**, alors deux angles **alternes-internes** (ou **correspondants**) ont la **même mesure**.\n   - **Et réciproquement** : si deux angles alternes-internes (ou correspondants) ont la même mesure, alors **$(d_1) \\parallel (d_2)$**.'
            },
            {
              type: 'theorem',
              title: 'La somme des angles d’un triangle vaut $180^\\circ$',
              badge: 'Exigible',
              content:
                'Si tu découpes les trois coins d’un triangle en papier et que tu les colles côte à côte, ils forment toujours une ligne droite (un angle plat de $180^\\circ$) !\n\nDans tout triangle $ABC$ :\n$$\\widehat{ABC} + \\widehat{BCA} + \\widehat{CAB} = 180^\\circ$$\n*Exemple* : si deux angles mesurent $50^\\circ$ et $60^\\circ$, le troisième vaut forcément $180^\\circ - (50^\\circ + 60^\\circ) = 70^\\circ$.'
            },
            {
              type: 'svg',
              title: 'Pourquoi la somme des angles d’un triangle vaut 180°',
              caption: 'En traçant la parallèle $(xy)$ à $(BC)$ passant par $A$, les angles alternes-internes reportent $\\widehat{B}$ et $\\widehat{C}$ de chaque côté de $\\widehat{A}$ pour former un angle plat de $180^\\circ$.',
              svg: '<svg viewBox="0 0 420 230" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;">' +
                '<!-- Droite (xy) parallèle à (BC) passant par A -->' +
                '<line x1="40" y1="54" x2="380" y2="54" stroke="#1E3A8A" stroke-width="2" stroke-dasharray="6 4"/>' +
                '<!-- Triangle ABC -->' +
                '<polygon points="185,54 75,186 335,186" fill="#F8FAFC" stroke="#0F172A" stroke-width="2.4"/>' +
                '<!-- Arcs d’angles : alpha (en B et xAB) -->' +
                '<path d="M 107 186 A 32 32 0 0 0 95.5 161.5" fill="rgba(30,58,138,0.16)" stroke="#1E3A8A" stroke-width="1.8"/>' +
                '<path d="M 153 54 A 32 32 0 0 0 164.5 78.5" fill="rgba(30,58,138,0.16)" stroke="#1E3A8A" stroke-width="1.8"/>' +
                '<!-- Arcs d’angles : beta (en C et yAC) -->' +
                '<path d="M 303 186 A 32 32 0 0 1 311 164.8" fill="rgba(15,118,110,0.18)" stroke="#0F766E" stroke-width="1.8"/>' +
                '<path d="M 217 54 A 32 32 0 0 1 209 75.2" fill="rgba(15,118,110,0.18)" stroke="#0F766E" stroke-width="1.8"/>' +
                '<!-- Arc angle A (BAC) -->' +
                '<path d="M 167 75.5 A 28 28 0 0 0 206 72.5" fill="rgba(180,83,9,0.16)" stroke="#B45309" stroke-width="1.8"/>' +
                '<!-- Sommets -->' +
                '<circle cx="185" cy="54" r="4" fill="#0F172A"/>' +
                '<circle cx="75" cy="186" r="4" fill="#0F172A"/>' +
                '<circle cx="335" cy="186" r="4" fill="#0F172A"/>' +
                '<!-- Labels -->' +
                '<text x="180" y="38" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#0F172A">A</text>' +
                '<text x="58" y="198" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#0F172A">B</text>' +
                '<text x="342" y="198" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#0F172A">C</text>' +
                '<text x="45" y="45" font-family="system-ui, sans-serif" font-size="13" font-style="italic" font-weight="600" fill="#1E3A8A">x</text>' +
                '<text x="366" y="45" font-family="system-ui, sans-serif" font-size="13" font-style="italic" font-weight="600" fill="#1E3A8A">y</text>' +
                '<text x="111" y="176" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#1E3A8A">β</text>' +
                '<text x="140" y="75" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#1E3A8A">β</text>' +
                '<text x="291" y="176" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#0F766E">γ</text>' +
                '<text x="220" y="75" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#0F766E">γ</text>' +
                '<text x="181" y="95" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#B45309">α</text>' +
                '<text x="115" y="216" font-family="system-ui, sans-serif" font-size="12" fill="#475569">(xy) // (BC)  ⇒  β + α + γ = 180°</text>' +
                '</svg>'
            },
            {
              type: 'proof',
              title: 'Somme des angles d’un triangle = $180^\\circ$',
              exigible: true,
              content:
                'Prenons un triangle $ABC$. Traçons la droite $(xy)$ qui passe par $A$ et qui est **parallèle** à $(BC)$ (avec $x$ du côté de $B$ et $y$ du côté de $C$).\n\n1. Les droites parallèles $(xy)$ et $(BC)$ sont coupées par $(AB)$ : les angles $\\widehat{xAB}$ et $\\widehat{ABC}$ sont **alternes-internes**, donc :\n$$\\widehat{xAB} = \\widehat{ABC}$$\n2. De la même façon, avec la sécante $(AC)$, les angles $\\widehat{yAC}$ et $\\widehat{ACB}$ sont **alternes-internes**, donc :\n$$\\widehat{yAC} = \\widehat{ACB}$$\n3. Les points $x, A, y$ sont alignés dans cet ordre : ils forment un **angle plat** de $180^\\circ$ :\n$$\\widehat{xAB} + \\widehat{BAC} + \\widehat{yAC} = 180^\\circ$$\n4. En remplaçant $\\widehat{xAB}$ par $\\widehat{ABC}$ et $\\widehat{yAC}$ par $\\widehat{ACB}$, on obtient :\n$$\\widehat{ABC} + \\widehat{BAC} + \\widehat{ACB} = 180^\\circ$$'
            },
            {
              type: 'property',
              title: 'Angles des triangles particuliers',
              content:
                'La règle des $180^\\circ$ donne tout de suite les angles des triangles spéciaux :\n\n- **Triangle rectangle** : les deux angles aigus font **$90^\\circ$** ensemble (ils sont **complémentaires**).\n- **Triangle isocèle** en $A$ : les deux angles à la base sont égaux ($\\widehat{B} = \\widehat{C}$), et réciproquement.\n- **Triangle équilatéral** : les trois angles mesurent chacun $\\dfrac{180^\\circ}{3} = 60^\\circ$, et réciproquement.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Médiatrices, cercle circonscrit et hauteurs',
          blocks: [
            {
              type: 'theorem',
              title: 'Médiatrices et cercle circonscrit',
              badge: 'Fondamental',
              content:
                'Imagine $3$ villages $A, B$ et $C$ qui veulent construire une piscine exactement à la même distance de chacun : elle se trouve au croisement des trois médiatrices !\n\nLes **trois médiatrices** des côtés d’un triangle $ABC$ se coupent en un même point $O$ (elles sont **concourantes**). Ce point $O$ est le **centre du cercle circonscrit**, le cercle qui passe par les trois sommets $A, B, C$ ($OA = OB = OC$).'
            },
            {
              type: 'proof',
              title: 'Pourquoi les trois médiatrices se coupent au même point',
              exigible: false,
              content:
                'Appelons $O$ le point où se coupent la médiatrice de $[AB]$ et celle de $[BC]$.\n- Comme $O$ est sur la médiatrice de $[AB]$, on a $OA = OB$.\n- Comme $O$ est sur la médiatrice de $[BC]$, on a $OB = OC$.\n- Donc $OA = OC$ ! D’après la propriété de la médiatrice, $O$ est forcément aussi sur la **médiatrice de $[AC]$** : les trois médiatrices se croisent bien en $O$, et $OA = OB = OC$.'
            },
            {
              type: 'definition',
              title: 'Hauteur d’un triangle et calcul d’aire',
              content:
                'Dans un triangle, une **hauteur** est la droite qui passe par un sommet et descend à **angle droit** sur le côté opposé (ou sur son prolongement si le triangle a un angle obtus).\n\nElle permet de calculer l’aire du triangle :\n$$\\mathcal{A}_{ABC} = \\frac{\\text{côté} \\times \\text{hauteur relative}}{2}$$\n*Exemple* : pour une base de $6\\text{ cm}$ et une hauteur de $4\\text{ cm}$, $\\mathcal{A} = \\dfrac{6 \\times 4}{2} = 12\\text{ cm}^2$.'
            },
            {
              type: 'warning',
              title: 'Ne confonds pas médiatrice et hauteur !',
              content:
                'La **médiatrice** passe par le **milieu** du côté (et presque jamais par le sommet opposé). La **hauteur** passe par le **sommet opposé** (et presque jamais par le milieu). Elles ne se confondent que dans un triangle isocèle (pour la base) ou équilatéral.'
            },
            {
              type: 'agrege',
              title: 'Le petit plus : sur la Terre, un triangle peut dépasser $180^\\circ$ !',
              content:
                'La règle des $180^\\circ$ ne marche que sur une surface plate ! Sur un globe terrestre, un triangle tracé entre le pôle Nord et deux points de l’équateur séparés d’un quart de tour possède **trois angles droits** : $90^\\circ + 90^\\circ + 90^\\circ = 270^\\circ$ !'
            }
          ]
        }
      ],
      summary: [
        'Inégalité triangulaire : $AB \\le AC + CB$ (et $AB = AC + CB$ quand $C$ est sur $[AB]$).',
        'Deux droites parallèles donnent des angles alternes-internes et correspondants égaux (et réciproquement).',
        'Somme des angles d’un triangle : $\\widehat{A} + \\widehat{B} + \\widehat{C} = 180^\\circ$ (preuve par la parallèle à connaître par cœur !).',
        'Les trois médiatrices se coupent au centre du cercle circonscrit ($OA = OB = OC$).',
        'Hauteur : passe par un sommet et coupe le côté opposé à angle droit ; $\\mathcal{A} = \\dfrac{b \\times h}{2}$.'
      ]
    },

    {
      id: '5e-6',
      level: '5e',
      number: 6,
      title: 'Proportionnalité, ratios, statistiques et solides (prismes et cylindres)',
      subtitle: 'Partages en ratio, heures et minutes, moyennes, graphiques, prismes droits et cylindres',
      duration: '3h d’étude',
      prerequisites: [
        'Utiliser la proportionnalité et les pourcentages (6e-3)',
        'Calculer l’aire d’un triangle ou d’un disque et le volume d’un pavé droit (6e-5)'
      ],
      objectives: [
        'Partager une quantité selon un ratio et convertir des durées (heures et minutes)',
        'Calculer des fréquences et une moyenne simple ou pondérée',
        'Construire un diagramme en bâtons ou un diagramme circulaire',
        'Calculer l’aire latérale et le volume d’un prisme droit et d’un cylindre'
      ],
      agregIntro:
        'Doser une recette de cuisine (ratio), convertir un temps de course, calculer la moyenne d’une classe ou trouver la contenance d’une boîte de conserve : ce dernier chapitre de 5e rassemble des outils super utiles dans la vie de tous les jours !',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Ratios et conversions de durées',
          blocks: [
            {
              type: 'definition',
              title: 'Partager selon un ratio',
              content:
                'Mélanger de l’huile et du vinaigre dans le **ratio** $3 : 2$ (lire « $3$ pour $2$ »), c’est mettre $3$ doses d’huile pour $2$ doses de vinaigre — donc $3 + 2 = 5$ parts égales en tout !\n\nDeux nombres positifs $x$ et $y$ sont dans le ratio $a : b$ lorsque :\n$$\\frac{x}{a} = \\frac{y}{b}$$\nLa quantité totale est partagée en **$a + b$ parts égales** : $x$ reçoit $a$ parts et $y$ reçoit $b$ parts. C’est pareil pour trois quantités dans le ratio $a : b : c$ ($\\dfrac{x}{a} = \\dfrac{y}{b} = \\dfrac{z}{c}$).\n\n*Exemple* : partager $10$ € dans le ratio $3 : 2$ donne $5$ parts de $2$ €, soit $6$ € et $4$ €.'
            },
            {
              type: 'example',
              title: 'Faire une vinaigrette en ratio et convertir des durées',
              statement:
                '1. On prépare $750\\text{ mL}$ de vinaigrette en mélangeant huile et vinaigre dans le ratio $3 : 2$. Quels volumes d’huile et de vinaigre faut-il ?\n2. Convertir $2\\text{ h }24\\text{ min}$ en heures décimales, puis $1{,}75\\text{ h}$ en heures et minutes.',
              solution:
                '1. Il y a $3 + 2 = 5$ parts égales en tout.\nUne part vaut : $750 \\div 5 = 150\\text{ mL}$.\n- **Huile** ($3$ parts) : $3 \\times 150 = 450\\text{ mL}$.\n- **Vinaigre** ($2$ parts) : $2 \\times 150 = 300\\text{ mL}$.\n*(Vérification : $450 + 300 = 750\\text{ mL}$ et $\\dfrac{450}{300} = \\dfrac{3}{2}$.)*\n\n2. On rappelle que $1\\text{ h} = 60\\text{ min}$ :\n- $24\\text{ min} = \\dfrac{24}{60}\\text{ h} = 0{,}4\\text{ h}$, donc $2\\text{ h }24\\text{ min} = 2{,}4\\text{ h}$.\n- $0{,}75\\text{ h} = 0{,}75 \\times 60\\text{ min} = 45\\text{ min}$, donc $1{,}75\\text{ h} = 1\\text{ h }45\\text{ min}$.'
            },
            {
              type: 'warning',
              title: 'Les heures se comptent sur $60$, pas sur $100$ !',
              content:
                '$1\\text{ h }30\\text{ min}$, c’est une heure et demie, donc **$1{,}5\\text{ h}$** et jamais $1{,}3\\text{ h}$ ! Pour passer des minutes aux heures décimales, on **divise par $60$** ; pour revenir aux minutes, on **multiplie par $60$**.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Statistiques : fréquences, graphiques et moyenne pondérée',
          blocks: [
            {
              type: 'definition',
              title: 'Effectif, fréquence, moyenne pondérée et diagramme circulaire',
              content:
                'Quand on rassemble des résultats (comme les notes d’une classe de $N$ élèves), on résume le tableau avec quelques outils simples :\n\n- L’**effectif** $n_i$ est le nombre de fois qu’une valeur $x_i$ apparaît ; l’**effectif total** est $N = n_1 + n_2 + \\dots + n_p$.\n- La **fréquence** de $x_i$ est la proportion $f_i = \\dfrac{n_i}{N}$ (entre $0$ et $1$, ou en pourcentage $\\times 100$). La somme de toutes les fréquences vaut toujours **$1$** (ou $100\\%$).\n- La **moyenne pondérée** tient compte de l’effectif de chaque valeur :\n$$\\bar{x} = \\frac{n_1 x_1 + n_2 x_2 + \\dots + n_p x_p}{N} = f_1 x_1 + f_2 x_2 + \\dots + f_p x_p$$\n- Dans un **diagramme circulaire** (un « camembert » de $360^\\circ$), l’angle de chaque part est proportionnel à la fréquence : $\\alpha_i = 360^\\circ \\times f_i$.'
            },
            {
              type: 'example',
              title: 'Moyenne d’une classe et angle d’un diagramme circulaire',
              statement:
                'Voici les notes d’une classe de $25$ élèves à un contrôle :\n- Note $10$ : $4$ élèves ; Note $12$ : $8$ élèves ; Note $15$ : $9$ élèves ; Note $18$ : $4$ élèves.\nCalculer la moyenne de la classe et l’angle de la part « note $15$ » dans un diagramme circulaire.',
              solution:
                'On vérifie l’effectif total : $N = 4 + 8 + 9 + 4 = 25$ élèves.\n- **Moyenne pondérée** :\n$$\\bar{x} = \\frac{4 \\times 10 + 8 \\times 12 + 9 \\times 15 + 4 \\times 18}{25} = \\frac{40 + 96 + 135 + 72}{25} = \\frac{343}{25} = 13{,}72$$\n- **Angle pour la note $15$** : la fréquence est $f = \\dfrac{9}{25} = 0{,}36$ (soit $36\\%$), donc :\n$$\\alpha = 0{,}36 \\times 360^\\circ = 129{,}6^\\circ$$'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Prismes droits et cylindres de révolution',
          blocks: [
            {
              type: 'definition',
              title: 'Prisme droit et cylindre de révolution',
              content:
                'Imagine une boîte triangulaire de chocolat pour le prisme droit, et une boîte de conserve pour le cylindre !\n\n- Un **prisme droit** a deux **bases** polygonales identiques et parallèles, reliées par des faces rectangulaires perpendiculaires aux bases.\n- Un **cylindre de révolution** s’obtient en faisant tourner un rectangle autour d’un de ses côtés : ses deux bases sont deux disques parallèles de rayon $R$. Si tu déplies son étiquette, tu obtiens un rectangle de longueur $2\\pi R$ (le tour du cercle) et de hauteur $h$.'
            },
            {
              type: 'theorem',
              title: 'Une seule formule pour tous les volumes droits',
              badge: 'Exigible',
              content:
                'Pour calculer le volume d’un prisme droit ou d’un cylindre, on multiplie toujours l’**aire d’une base** par la **hauteur** :\n$$\\mathcal{V} = \\mathcal{A}_{\\text{base}} \\times h$$\nEn particulier, pour un **cylindre** de rayon $R$ et de hauteur $h$ :\n$$\\mathcal{V}_{\\text{cylindre}} = \\pi R^2 h \\qquad ; \\qquad \\mathcal{A}_{\\text{latérale}} = 2\\pi R h$$\n*Exemple* : un cylindre de rayon $2\\text{ cm}$ et de hauteur $5\\text{ cm}$ a pour volume $\\mathcal{V} = \\pi \\times 2^2 \\times 5 = 20\\pi\\text{ cm}^3 \\approx 62{,}8\\text{ cm}^3$.'
            },
            {
              type: 'example',
              title: 'Contenance d’une citerne cylindrique',
              statement:
                'Une citerne cylindrique a un diamètre de $1{,}2\\text{ m}$ et une hauteur de $2{,}5\\text{ m}$. Calculer sa contenance exacte en $\\text{m}^3$, puis arrondie au litre.',
              solution:
                '1. On calcule d’abord le **rayon** (la moitié du diamètre) : $R = \\dfrac{1{,}2}{2} = 0{,}6\\text{ m}$.\n2. On applique la formule du volume :\n$$\\mathcal{V} = \\pi \\times R^2 \\times h = \\pi \\times 0{,}6^2 \\times 2{,}5 = \\pi \\times 0{,}36 \\times 2{,}5 = 0{,}9\\pi\\text{ m}^3$$\n3. En valeur approchée : $0{,}9\\pi \\approx 2{,}8274\\text{ m}^3$.\nComme $1\\text{ m}^3 = 1\\,000\\text{ L}$, la citerne contient environ **$2\\,827\\text{ L}$**.'
            },
            {
              type: 'agrege',
              title: 'Le petit plus : deux réflexes magiques pour éviter les pièges',
              content:
                '1. Une moyenne est **toujours** comprise entre la plus petite et la plus grande valeur ($10 \\le 13{,}72 \\le 18$) : si tu trouves $25$, tu as oublié de diviser par l’effectif total !\n2. Pour un cylindre ou un disque, vérifie toujours si l’énoncé donne le **rayon** ou le **diamètre** avant de calculer $\\pi R^2 h$.'
            }
          ]
        }
      ],
      summary: [
        'Ratio $a : b$ : on partage le tout en $a + b$ parts égales ($\\dfrac{x}{a} = \\dfrac{y}{b}$).',
        'Durées : $1\\text{ h} = 60\\text{ min}$ (on divise par $60$ pour passer des minutes aux heures décimales).',
        'Fréquence $f_i = \\dfrac{n_i}{N}$ (somme $= 1$) ; moyenne pondérée $\\bar{x} = \\dfrac{\\sum n_i x_i}{N}$ ; angle du camembert $= 360^\\circ \\times f_i$.',
        'Prisme droit et cylindre : $\\mathcal{V} = \\mathcal{A}_{\\text{base}} \\times h$, donc $\\mathcal{V}_{\\text{cylindre}} = \\pi R^2 h$.'
      ]
    }
  );
})();
