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
      title: 'Nombres entiers, décimaux, priorités opératoires et division euclidienne',
      subtitle: 'Système décimal de position, ordre, enchaînements de calculs et arithmétique élémentaire',
      duration: '3h d’étude',
      prerequisites: [
        'Lecture et écriture des grands nombres entiers',
        'Tables d’addition et de multiplication jusqu’à 10',
        'Opérations posées élémentaires (addition, soustraction, multiplication)'
      ],
      objectives: [
        'Décomposer, comparer, encadrer et arrondir des nombres décimaux avec rigueur',
        'Respecter l’ordre de priorité des opérations et présenter un calcul en ligne sans erreur de logique',
        'Poser et écrire l’égalité fondamentale de la division euclidienne avec sa condition sur le reste',
        'Mobiliser les critères de divisibilité par 2, 3, 4, 5, 9 et 10 pour justifier ou simplifier'
      ],
      agregIntro:
        'Ce premier chapitre du collège pose les fondations absolues de tout l’édifice mathématique : la maîtrise du nombre décimal, la syntaxe rigoureuse d’un calcul enchaîné et le premier théorème d’arithmétique — la division euclidienne. Les automatismes acquis ici conditionnent directement la réussite en calcul littéral au cycle 4, au Brevet des Collèges et jusqu’en Terminale.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Écriture décimale, comparaison et valeurs approchées',
          blocks: [
            {
              type: 'prose',
              content:
                'Notre système de numération est un **système décimal de position** : la valeur d’un chiffre dépend de son rang par rapport à la virgule. Chaque rang vaut dix fois le rang immédiatement à sa droite.'
            },
            {
              type: 'definition',
              title: 'Définition — Nombre décimal et décomposition canonique',
              content:
                'Un **nombre décimal** est un nombre qui peut s’écrire sous la forme d’une fraction décimale $\\dfrac{a}{10^n}$ (où $a$ est un entier et $n$ un entier naturel), autrement dit avec un nombre **fini** de chiffres après la virgule.\n\nTout nombre décimal positif se décompose selon les puissances de $10$ :\n$$345{,}208 = 3 \\times 100 + 4 \\times 10 + 5 \\times 1 + \\frac{2}{10} + \\frac{0}{100} + \\frac{8}{1\\,000}$$\nOn distingue la **partie entière** ($345$) et la **partie décimale** ($0{,}208$).'
            },
            {
              type: 'property',
              title: 'Propriété — Zéros inutiles et comparaison de deux décimaux',
              content:
                'On ne change pas la valeur d’un nombre décimal en ajoutant ou en supprimant des zéros **à gauche de la partie entière** ou **à droite de la partie décimale** : par exemple, $04{,}700 = 4{,}7$.\n\nPour comparer deux nombres décimaux positifs :\n- On compare d’abord leurs **parties entières** : le plus grand est celui qui a la plus grande partie entière.\n- En cas d’égalité des parties entières, on compare successivement les chiffres de **même rang** après la virgule (dixièmes, puis centièmes, puis millièmes…), éventuellement en complétant par des zéros à droite pour avoir le même nombre de décimales.'
            },
            {
              type: 'definition',
              title: 'Définition — Encadrement, troncature et arrondi',
              content:
                'Soit un nombre décimal (ou non décimal) $x$. **Encadrer $x$ au dixième** consiste à trouver deux nombres consécutifs au dixième $a$ et $b$ (avec $b - a = 0{,}1$) tels que $a \\le x \\le b$.\n- $a$ est la **valeur approchée par défaut** (ou troncature) au dixième ;\n- $b$ est la **valeur approchée par excès** au dixième ;\n- l’**arrondi** au dixième est celui des deux nombres $a$ ou $b$ le plus proche de $x$ (par convention, si le chiffre suivant vaut $5$, on arrondit par excès).'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Comparaison et encadrement au centième',
              statement:
                '1. Ranger dans l’ordre croissant : $14{,}25$ ; $14{,}3$ ; $14{,}098$ ; $14{,}254$.\n2. Encadrer $x = 7{,}386$ au centième près, puis donner son arrondi au centième.',
              solution:
                '1. Les quatre nombres ont la même partie entière ($14$). Écrivons-les tous au millième :\n$$14{,}250 \\quad ; \\quad 14{,}300 \\quad ; \\quad 14{,}098 \\quad ; \\quad 14{,}254$$\nEn comparant les parties décimales ($98 < 250 < 254 < 300$), on obtient :\n$$14{,}098 < 14{,}25 < 14{,}254 < 14{,}3$$\n\n2. Le chiffre des centièmes de $7{,}386$ est $8$. L’encadrement au centième est :\n$$7{,}38 < 7{,}386 < 7{,}39$$\nLe chiffre des millièmes étant $6 \\ge 5$, le nombre $7{,}386$ est plus proche de $7{,}39$ que de $7{,}38$. Son **arrondi au centième** est donc $7{,}39$.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — La fausse comparaison de longueurs',
              content:
                'Ne jamais croire que « plus il y a de chiffres après la virgule, plus le nombre est grand » ! Ainsi $14{,}098 < 14{,}3$ car au rang des dixièmes $0 < 3$. De même, utiliser le symbole $\\approx$ (et jamais $=$) lorsqu’on écrit un arrondi : $7{,}386 \\approx 7{,}39$.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Vocabulaire des opérations et priorités opératoires',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Nom des opérations et de leurs composantes',
              content:
                '- Le résultat d’une **addition** est une **somme** ; les nombres additionnés sont les **termes**.\n- Le résultat d’une **soustraction** est une **différence** ; les nombres sont les **termes**.\n- Le résultat d’une **multiplication** est un **produit** ; les nombres multipliés sont les **facteurs**.\n- Le résultat d’une **division** est un **quotient** (du **dividende** par le **diviseur**).'
            },
            {
              type: 'property',
              title: 'Propriété — Ordre de priorité des opérations',
              content:
                'Dans une expression numérique comportant plusieurs opérations, on effectue dans l’ordre :\n1. Les calculs **entre parenthèses**, en commençant par les parenthèses les plus intérieures.\n2. Les **multiplications et divisions**, de la gauche vers la droite si elles se suivent.\n3. Les **additions et soustractions**, de la gauche vers la droite.'
            },
            {
              type: 'method',
              title: 'Méthode — Rédiger un calcul enchaîné en colonne',
              steps: [
                'Nommer l’expression par une lettre majuscule (par exemple $A = \\dots$).',
                'À chaque ligne, souligner mentalement l’opération prioritaire, effectuer **un seul niveau de calcul**, et recopier **intégralement** tout ce qui n’a pas encore été calculé à sa place exacte.',
                'Aligner verticalement les signes $=$ pour garantir la lisibilité et l’équivalence stricte d’une ligne à l’autre.'
              ],
              content:
                'Cette présentation « en entonnoir » est la norme exigée dès la 6e jusqu’au Baccalauréat.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Enchaînement avec parenthèses',
              statement:
                'Calculer $A = 45 - 3 \\times (12 - 2 \\times 4) + 18 \\div 3$.',
              solution:
                'On commence par la multiplication à l’intérieur des parenthèses :\n$$\\begin{aligned} A &= 45 - 3 \\times (12 - 8) + 18 \\div 3 \\\\ &= 45 - 3 \\times 4 + 18 \\div 3 \\\\ &= 45 - 12 + 6 \\\\ &= 33 + 6 \\\\ &= 39 \\end{aligned}$$'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Le signe « = » mal chaîné',
              content:
                'Il est **strictement interdit** d’écrire des égalités fausses en chaîne comme $3 \\times 4 = 12 + 6 = 18$ (car $3 \\times 4$ ne vaut pas $18$ !). Deux membres reliés par le symbole $=$ doivent toujours représenter **exactement le même nombre**. Attention également à $45 - 12 + 6$ : l’addition et la soustraction ont le même rang, donc on calcule de gauche à droite ($33 + 6 = 39$, et non $45 - 18 = 27$).'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Division euclidienne, multiples, diviseurs et critères de divisibilité',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Division euclidienne',
              badge: 'Fondamental',
              content:
                'Soient $a$ un entier naturel (le **dividende**) et $b$ un entier naturel **non nul** (le **diviseur**). Il existe un **unique** couple d’entiers naturels $(q, r)$ — appelés respectivement **quotient euclidien** et **reste** — tels que :\n$$a = b \\times q + r \\quad \\text{et} \\quad 0 \\le r < b$$'
            },
            {
              type: 'definition',
              title: 'Définition — Multiple et diviseur',
              content:
                'Lorsque le reste de la division euclidienne de $a$ par $b$ ($b \\neq 0$) est nul ($r = 0$), c’est-à-dire lorsqu’il existe un entier $q$ tel que $a = b \\times q$, on dit indifféremment que :\n- $a$ est un **multiple** de $b$ ;\n- $b$ est un **diviseur** de $a$ ;\n- $a$ est **divisible** par $b$.'
            },
            {
              type: 'property',
              title: 'Propriété — Critères de divisibilité usuels',
              content:
                'Soit $n$ un entier naturel écrit en base $10$ :\n- **Par $2$** : son chiffre des unités est pair ($0, 2, 4, 6$ ou $8$).\n- **Par $5$** : son chiffre des unités est $0$ ou $5$.\n- **Par $10$** : son chiffre des unités est $0$.\n- **Par $4$** : le nombre formé par ses **deux derniers chiffres** est divisible par $4$.\n- **Par $3$** (resp. **par $9$**) : la **somme de ses chiffres** est divisible par $3$ (resp. par $9$).'
            },
            {
              type: 'proof',
              title: 'Démonstration — Pourquoi le critère de divisibilité par 9 fonctionne-t-il ?',
              exigible: false,
              content:
                'Considérons un entier à trois chiffres $n = \\overline{cdu} = 100c + 10d + u$.\nRemarquons que $100 = 99 + 1$ et $10 = 9 + 1$. On peut donc réécrire :\n$$\\begin{aligned} n &= (99 + 1)c + (9 + 1)d + u \\\\ &= (99c + 9d) + (c + d + u) \\\\ &= 9 \\times (11c + d) + (c + d + u) \\end{aligned}$$\nLe premier terme $9 \\times (11c + d)$ est toujours un multiple de $9$. Par conséquent, $n$ est divisible par $9$ si et seulement si la somme de ses chiffres $c + d + u$ est divisible par $9$. Le même raisonnement prouve le critère par $3$, puisque $99$ et $9$ sont aussi des multiples de $3$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Problème de conditionnement avec division euclidienne',
              statement:
                'Un libraire doit ranger $285$ livres dans des cartons pouvant contenir chacun $18$ livres au maximum.\n1. Combien de cartons seront entièrement remplis et combien restera-t-il de livres ?\n2. Combien de cartons faudra-t-il au total pour ranger tous les livres ?',
              solution:
                '1. On effectue la division euclidienne de $285$ par $18$ :\n$$285 = 18 \\times 15 + 15 \\quad \\text{avec} \\quad 0 \\le 15 < 18$$\nOn remplit donc entièrement **$15$ cartons**, et il reste **$15$ livres**.\n\n2. Pour ranger également les $15$ livres restants, un carton supplémentaire (non plein) est indispensable : $15 + 1 = 16$.\nIl faut donc **$16$ cartons** au total.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — De la 6e aux Maths Expertes',
              content:
                'Ne sous-estimez jamais la condition $0 \\le r < b$ dans l’égalité euclidienne : écrire $285 = 18 \\times 14 + 33$ est une égalité arithmétique exacte, mais ce n’est **pas** la division euclidienne de $285$ par $18$ car $33 \\ge 18$. C’est précisément cette condition d’inégalité stricte qui garantit l’**unicité** du quotient et du reste, pilier de l’algorithme d’Euclide (3e) et des congruences en Terminale Maths Expertes.'
            }
          ]
        }
      ],
      summary: [
        'Pour comparer des décimaux : comparer d’abord les parties entières, puis rang par rang après la virgule.',
        'Priorités : parenthèses (des plus intérieures aux plus extérieures) $\\to$ multiplications/divisions $\\to$ additions/soustractions de gauche à droite.',
        'Division euclidienne : $a = b \\times q + r$ avec la condition impérative $0 \\le r < b$.',
        '$a$ est multiple de $b$ (et $b$ divise $a$) lorsque le reste de la division euclidienne est nul ($r = 0$).',
        'Critères de divisibilité : dernier chiffre ($2, 5, 10$), deux derniers chiffres ($4$), somme des chiffres ($3, 9$).'
      ]
    },

    {
      id: '6e-2',
      level: '6e',
      number: 2,
      title: 'Fractions : partage, égalité de quotients, simplification et repérage',
      subtitle: 'Sens du nombre quotient, fractions égales, simplification et fraction d’une quantité',
      duration: '3h d’étude',
      prerequisites: [
        'Division euclidienne, multiples et diviseurs',
        'Critères de divisibilité par 2, 3, 5, 9, 10',
        'Repérage sur une demi-droite graduée'
      ],
      objectives: [
        'Concevoir la fraction $\\dfrac{a}{b}$ à la fois comme un partage équitable et comme le quotient exact de $a$ par $b$',
        'Établir l’égalité de deux fractions et simplifier une fraction grâce aux diviseurs communs',
        'Placer une fraction sur une demi-droite graduée et l’encadrer entre deux entiers consécutifs',
        'Calculer efficacement une fraction d’une grandeur donnée'
      ],
      agregIntro:
        'En 6e, la fraction change de statut : elle n’est plus seulement une « part de gâteau », elle devient un **véritable nombre**, l’unique solution exacte de la multiplication à trou $b \\times ? = a$. Comprendre dès maintenant qu’une fraction est une écriture exacte — bien supérieure à un arrondi décimal — est un réflexe décisif pour tout le secondaire.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. La fraction comme partage et comme nombre quotient',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Nombre quotient (écriture fractionnaire)',
              content:
                'Soient $a$ et $b$ deux nombres entiers avec **$b \\neq 0$**. La fraction $\\dfrac{a}{b}$ désigne le **quotient exact** de $a$ par $b$, c’est-à-dire l’unique nombre qui, multiplié par $b$, donne $a$ :\n$$b \\times \\frac{a}{b} = a$$\nL’entier $a$ est le **numérateur** (il compte le nombre de parts) et l’entier non nul $b$ est le **dénominateur** (il nomme la taille d’une part, obtenue en partageant l’unité en $b$ parts égales).'
            },
            {
              type: 'property',
              title: 'Propriété — Fractions décimales et fractions non décimales',
              content:
                'Certaines fractions admettent une écriture décimale exacte (par exemple $\\dfrac{3}{4} = 0{,}75$ ou $\\dfrac{7}{5} = 1{,}4$), tandis que d’autres **ne sont pas des nombres décimaux** : leur division décimale ne s’arrête jamais (par exemple $\\dfrac{1}{3} \\approx 0{,}333$ ou $\\dfrac{5}{7} \\approx 0{,}714$). Pour ces nombres, la fraction est la **seule écriture exacte**.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Confondre valeur exacte et arrondi',
              content:
                'Écrire $\\dfrac{1}{3} = 0{,}33$ est **faux** ! En effet, $3 \\times 0{,}33 = 0{,}99 \\neq 1$. On écrit $\\dfrac{1}{3} \\approx 0{,}33$ (arrondi au centième) et, dans tous les calculs intermédiaires, on conserve impérativement la valeur exacte $\\dfrac{1}{3}$. Par ailleurs, le dénominateur ne peut **jamais** être égal à $0$.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Égalité de quotients et simplification de fractions',
          blocks: [
            {
              type: 'theorem',
              title: 'Propriété fondamentale — Quotients égaux',
              badge: 'Exigible',
              content:
                'Un quotient ne change pas lorsqu’on multiplie (ou divise) son numérateur **et** son dénominateur par un **même nombre non nul** $k$ :\n$$\\frac{a}{b} = \\frac{a \\times k}{b \\times k} \\qquad (b \\neq 0, \\; k \\neq 0)$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Justification par la définition du quotient',
              exigible: false,
              content:
                'Posons $q = \\dfrac{a}{b}$. Par définition du quotient, $b \\times q = a$.\nMultiplions les deux membres de cette égalité par un même nombre non nul $k$ :\n$$(b \\times k) \\times q = a \\times k$$\nAinsi, le nombre $q$ est le nombre qui, multiplié par $b \\times k$, donne $a \\times k$. Par définition et unicité du quotient, on conclut que :\n$$q = \\frac{a \\times k}{b \\times k}, \\quad \\text{soit} \\quad \\frac{a}{b} = \\frac{a \\times k}{b \\times k}$$'
            },
            {
              type: 'method',
              title: 'Méthode — Simplifier une fraction',
              steps: [
                'Chercher un **diviseur commun** (autre que $1$) au numérateur et au dénominateur à l’aide des tables de multiplication ou des critères de divisibilité ($2, 3, 5, 9, 10$).',
                'Écrire le numérateur et le dénominateur sous forme de **produits** faisant apparaître ce facteur commun.',
                'Diviser numérateur et dénominateur par ce facteur commun, puis recommencer jusqu’à ce qu’ils n’aient plus aucun diviseur commun autre que $1$.'
              ]
            },
            {
              type: 'example',
              title: 'Exemple résolu — Simplification pas à pas',
              statement:
                'Simplifier au maximum la fraction $\\dfrac{54}{72}$.',
              solution:
                'On repère que $54$ et $72$ sont tous deux divisibles par $9$ (sommes de chiffres égales à $9$) :\n$$\\frac{54}{72} = \\frac{9 \\times 6}{9 \\times 8} = \\frac{6}{8}$$\nPuis $6$ et $8$ sont tous deux pairs (divisibles par $2$) :\n$$\\frac{6}{8} = \\frac{2 \\times 3}{2 \\times 4} = \\frac{3}{4}$$\nLes entiers $3$ et $4$ n’ont plus de diviseur commun autre que $1$ : la fraction simplifiée est $\\dfrac{3}{4}$. *(Directement : $\\dfrac{54}{72} = \\dfrac{18 \\times 3}{18 \\times 4} = \\dfrac{3}{4}$.)*'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Ne jamais « barrer » dans une somme !',
              content:
                'La propriété des quotients égaux s’applique uniquement avec des **multiplications** ou des **divisions**, JAMAIS avec des additions ou des soustractions ! Ainsi $\\dfrac{3 + 5}{3 + 7} = \\dfrac{8}{10} = 0{,}8$, ce qui est totalement différent de $\\dfrac{5}{7} \\approx 0{,}714$.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Repérage, encadrement et fraction d’une quantité',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Décomposition et encadrement entre deux entiers consécutifs',
              content:
                'Soit $\\dfrac{a}{b}$ une fraction positive ($b \\neq 0$). En effectuant la division euclidienne $a = b \\times q + r$ (avec $0 \\le r < b$), on obtient :\n$$\\frac{a}{b} = q + \\frac{r}{b} \\quad \\text{avec} \\quad 0 \\le \\frac{r}{b} < 1$$\nSi $r \\neq 0$, cela fournit immédiatement l’encadrement entre deux entiers consécutifs :\n$$q < \\frac{a}{b} < q + 1$$\nEn particulier : $\\dfrac{a}{b} < 1 \\iff a < b$, $\\dfrac{a}{b} = 1 \\iff a = b$, et $\\dfrac{a}{b} > 1 \\iff a > b$.'
            },
            {
              type: 'property',
              title: 'Propriété — Prendre une fraction d’une quantité',
              content:
                'Calculer la fraction $\\dfrac{a}{b}$ d’une quantité $Q$ revient à calculer le produit $\\dfrac{a}{b} \\times Q$. Trois stratégies donnent le même résultat exact :\n$$\\frac{a}{b} \\times Q = (a \\div b) \\times Q = (a \\times Q) \\div b = a \\times (Q \\div b)$$\nOn choisit systématiquement la stratégie qui fait apparaître une division exacte simple (de préférence $Q \\div b$ lorsque $Q$ est multiple de $b$).'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Encadrement et calcul d’une fraction de durée',
              statement:
                '1. Encadrer $\\dfrac{29}{6}$ entre deux entiers consécutifs et expliquer comment la placer sur une demi-droite graduée.\n2. Calculer $\\dfrac{5}{12}$ d’une heure en minutes.',
              solution:
                '1. La division euclidienne de $29$ par $6$ donne $29 = 6 \\times 4 + 5$ (avec $5 < 6$), donc :\n$$\\frac{29}{6} = 4 + \\frac{5}{6}$$\nOn en déduit l’encadrement $4 < \\dfrac{29}{6} < 5$. Pour la placer sur une demi-droite graduée, on partage l’unité en $6$ segments égaux, on part de l’abscisse $4$ et on avance de $5$ sixièmes.\n\n2. Une heure correspond à $60\\text{ min}$. Comme $60$ est un multiple de $12$ ($60 \\div 12 = 5$), on privilégie la division par $12$ en premier :\n$$\\frac{5}{12} \\times 60 = 5 \\times (60 \\div 12) = 5 \\times 5 = 25\\text{ min}$$'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — Vers l’ensemble des nombres rationnels $\\mathbb{Q}$',
              content:
                'L’écriture $q + \\dfrac{r}{b}$ fait le pont entre deux grands chapitres de 6e : la division euclidienne et les fractions. Au lycée, les nombres pouvant s’écrire sous la forme $\\dfrac{a}{b}$ (avec $a \\in \\mathbb{Z}$ et $b \\in \\mathbb{Z}^*$) formeront l’ensemble des **nombres rationnels** noté $\\mathbb{Q}$ (initiale de *quotient*). Savoir choisir instantanément l’ordre des opérations dans $\\dfrac{a}{b} \\times Q$ économise des minutes précieuses au Brevet sans calculatrice.'
            }
          ]
        }
      ],
      summary: [
        'Pour $b \\neq 0$, $\\dfrac{a}{b}$ est l’unique nombre vérifiant $b \\times \\dfrac{a}{b} = a$.',
        'Quotients égaux : $\\dfrac{a}{b} = \\dfrac{a \\times k}{b \\times k}$ pour tout $k \\neq 0$ (jamais par addition !).',
        'Division euclidienne $a = bq + r \\implies \\dfrac{a}{b} = q + \\dfrac{r}{b}$, d’où l’encadrement $q < \\dfrac{a}{b} < q + 1$ si $r \\neq 0$.',
        'Pour calculer $\\dfrac{a}{b} \\times Q$, choisir l’ordre le plus malin : $(Q \\div b) \\times a$, $(a \\times Q) \\div b$ ou $(a \\div b) \\times Q$.'
      ]
    },

    {
      id: '6e-3',
      level: '6e',
      number: 3,
      title: 'Proportionnalité, pourcentages et échelles',
      subtitle: 'Reconnaître une situation de proportionnalité, quatrième proportionnelle, taux et plans',
      duration: '3h d’étude',
      prerequisites: [
        'Multiplication et division des nombres décimaux',
        'Fractions d’une quantité',
        'Conversions d’unités de longueur ($\\text{mm}, \\text{cm}, \\text{m}, \\text{km}$)'
      ],
      objectives: [
        'Distinguer rigoureusement une situation de proportionnalité d’une situation qui ne l’est pas',
        'Calculer une quatrième proportionnelle par quatre méthodes complémentaires (passage à l’unité, coefficient, linéarités)',
        'Appliquer un pourcentage et calculer une proportion exprimée en pourcentage',
        'Utiliser et déterminer l’échelle d’une carte ou d’une maquette en maîtrisant les conversions d’unités'
      ],
      agregIntro:
        'La proportionnalité est le fil rouge du collège : elle se retrouve dans les pourcentages, les vitesses (4e), le théorème de Thalès (4e–3e) et les fonctions linéaires (3e). Dès la 6e, l’exigence d’un bon élève consiste à choisir la stratégie la plus fluide selon les données et à ne jamais appliquer une recette mécanique sans vérifier que la situation est bien proportionnelle.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Reconnaître une situation de proportionnalité',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Grandeurs proportionnelles',
              content:
                'Deux grandeurs sont **proportionnelles** lorsque les valeurs de l’une s’obtiennent en multipliant les valeurs de l’autre par un **même nombre non nul**, appelé **coefficient de proportionnalité**.'
            },
            {
              type: 'method',
              title: 'Méthode — Vérifier si un tableau est un tableau de proportionnalité',
              steps: [
                'Pour **chaque colonne**, calculer le quotient de la valeur de la seconde ligne par la valeur correspondante de la première ligne.',
                'Si **tous les quotients sont égaux**, le tableau est un tableau de proportionnalité et cette valeur commune est le coefficient de proportionnalité.',
                'Si **au moins deux quotients diffèrent**, il suffit de les comparer pour conclure immédiatement que les grandeurs ne sont **pas** proportionnelles.'
              ]
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Contre-exemples célèbres',
              content:
                'De nombreuses grandeurs courantes évoluent ensemble sans être proportionnelles !\n- L’**âge** et la **taille** d’une personne ne sont pas proportionnels.\n- Le **côté** $c$ d’un carré et son **aire** $c^2$ ne sont pas proportionnels : si on double le côté ($c \\to 2c$), l’aire est multipliée par $4$ (et non par $2$).\n- Un abonnement téléphonique avec frais fixes ($10$ € plus $0{,}20$ € par minute) n’est pas proportionnel à la durée.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Calculer une quatrième proportionnelle : les quatre stratégies',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Les quatre outils de calcul dans un tableau de proportionnalité',
              content:
                'Dans une situation de proportionnalité, on dispose de quatre méthodes exactes :\n1. **Coefficient de proportionnalité** : on multiplie (ou divise) verticalement par le coefficient $k = \\dfrac{y_1}{x_1}$.\n2. **Passage à l’unité** : on calcule d’abord la valeur pour $1$ unité, puis on multiplie par la quantité souhaitée.\n3. **Linéarité multiplicative** : si une grandeur est multipliée par $m$, l’autre l’est aussi par $m$.\n4. **Linéarité additive** : on peut additionner (ou soustraire) deux colonnes terme à terme pour en former une nouvelle.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Combiner les stratégies avec intelligence',
              statement:
                'Chez un primeur, $3\\text{ kg}$ d’oranges coûtent $5{,}40$ € (prix proportionnel à la masse).\n1. Combien coûtent $6\\text{ kg}$ d’oranges ?\n2. Combien coûtent $5\\text{ kg}$ d’oranges ?\n3. Combien coûtent $11\\text{ kg}$ d’oranges ?',
              solution:
                '1. **Linéarité multiplicative** : $6\\text{ kg} = 2 \\times 3\\text{ kg}$, donc le prix est doublé :\n$$2 \\times 5{,}40 = 10{,}80\\text{ euros}$$\n\n2. **Passage à l’unité** : $1\\text{ kg}$ coûte $5{,}40 \\div 3 = 1{,}80$ € (qui est aussi le coefficient de proportionnalité en euros par kilogramme). Ainsi, $5\\text{ kg}$ coûtent :\n$$5 \\times 1{,}80 = 9{,}00\\text{ euros}$$\n\n3. **Linéarité additive** : puisque $11 = 6 + 5$, le prix de $11\\text{ kg}$ est la somme des prix de $6\\text{ kg}$ et de $5\\text{ kg}$ :\n$$10{,}80 + 9{,}00 = 19{,}80\\text{ euros}$$\n*(Vérification par le coefficient : $11 \\times 1{,}80 = 19{,}80$ €.)*'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Pourcentages et échelles',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Appliquer un pourcentage',
              content:
                'Prendre $t\\%$ d’une quantité $Q$, c’est multiplier cette quantité par la fraction $\\dfrac{t}{100}$ :\n$$t\\% \\text{ de } Q = \\frac{t}{100} \\times Q$$\n**Pourcentages remarquables à connaître par cœur (calcul mental)** :\n- $50\\% = \\dfrac{1}{2}$ (la moitié) ; $25\\% = \\dfrac{1}{4}$ (le quart) ; $75\\% = \\dfrac{3}{4}$ (les trois quarts) ;\n- $10\\% = \\dfrac{1}{10}$ (le dixième) ; $20\\% = \\dfrac{1}{5}$ (le cinquième) ; $100\\% = 1$ (la totalité).'
            },
            {
              type: 'definition',
              title: 'Définition — Échelle d’une carte ou d’un plan',
              content:
                'Sur une carte ou une maquette, les distances représentées sont proportionnelles aux distances réelles. L’**échelle** $e$ est le coefficient de proportionnalité exprimé **dans la même unité de longueur** :\n$$e = \\frac{\\text{distance sur le plan}}{\\text{distance réelle}}$$\n- Si $e < 1$ (par exemple $\\dfrac{1}{25\\,000}$), il s’agit d’une **réduction** : $1\\text{ cm}$ sur la carte représente $25\\,000\\text{ cm} = 250\\text{ m}$ en réalité.\n- Si $e > 1$ (par exemple $\\dfrac{10}{1}$), il s’agit d’un **agrandissement** (vue au microscope).'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Réduction commerciale et échelle d’une carte',
              statement:
                '1. Un vélo affiché à $320$ € bénéficie d’une remise de $15\\%$. Quel est son nouveau prix ?\n2. Sur une carte à l’échelle $\\dfrac{1}{50\\,000}$, deux villages sont séparés de $7{,}4\\text{ cm}$. Quelle est la distance réelle en kilomètres ?',
              solution:
                '1. Calculons le montant de la remise :\n$$\\frac{15}{100} \\times 320 = 0{,}15 \\times 320 = 48\\text{ euros}$$\n*(Astuce mentale : $10\\%$ de $320$ vaut $32$, $5\\%$ vaut la moitié soit $16$, et $32 + 16 = 48$ €.)*\nLe prix réduit vaut donc :\n$$320 - 48 = 272\\text{ euros}$$\n\n2. À l’échelle $\\dfrac{1}{50\\,000}$, $1\\text{ cm}$ sur la carte représente $50\\,000\\text{ cm}$ en réalité. Donc $7{,}4\\text{ cm}$ représentent :\n$$7{,}4 \\times 50\\,000 = 370\\,000\\text{ cm}$$\nConvertissons en kilomètres ($1\\text{ km} = 100\\,000\\text{ cm}$) :\n$$370\\,000\\text{ cm} = 3\\,700\\text{ m} = 3{,}7\\text{ km}$$'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — L’unité oubliée dans une échelle',
              content:
                'Si un plan indique « $2\\text{ cm}$ représentent $5\\text{ m}$ », l’échelle n’est **surtout pas** $\\dfrac{2}{5}$ ! Il faut impérativement convertir dans la même unité : $5\\text{ m} = 500\\text{ cm}$, d’où $e = \\dfrac{2}{500} = \\dfrac{1}{250}$.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — Vers les fonctions linéaires (3e)',
              content:
                'Traduire la proportionnalité par la relation $y = k \\times x$ préfigure directement la notion de **fonction linéaire** $f(x) = ax$ étudiée en 3e, dont la représentation graphique est une droite passant par l’origine. De même, diminuer un prix de $15\\%$ reviendra en 3e à multiplier directement par $1 - 0{,}15 = 0{,}85$ : un gain de temps redoutable au Brevet et au Lycée !'
            }
          ]
        }
      ],
      summary: [
        'Deux grandeurs sont proportionnelles si le quotient $\\dfrac{y}{x}$ est constant (égal au coefficient de proportionnalité $k$).',
        'Quatre outils : coefficient $k$, passage à l’unité, linéarité multiplicative et linéarité additive.',
        'Prendre $t\\%$ de $Q$ revient à calculer $\\dfrac{t}{100} \\times Q$.',
        'Échelle : $e = \\dfrac{\\text{longueur sur le plan}}{\\text{longueur réelle}}$ **exprimées dans la même unité**.'
      ]
    },

    {
      id: '6e-4',
      level: '6e',
      number: 4,
      title: 'Géométrie plane : droites parallèles et perpendiculaires, médiatrice, angles et cercle',
      subtitle: 'Notations rigoureuses, premiers raisonnements déductifs, équidistance et mesure d’angles',
      duration: '3h30 d’étude',
      prerequisites: [
        'Manipulation de la règle graduée, de l’équerre, du compas et du rapporteur',
        'Vocabulaire de base : point, segment, milieu, cercle, angle droit'
      ],
      objectives: [
        'Maîtriser sans faute les notations géométriques $(AB)$, $[AB]$, $[AB)$, $AB$, $\\in$, $\\perp$, $\\parallel$',
        'Rédiger une première démonstration déductive à l’aide des trois propriétés des droites parallèles et perpendiculaires',
        'Caractériser le cercle et la médiatrice d’un segment par des égalités de longueurs',
        'Nommer, classer, mesurer et construire des angles avec précision'
      ],
      agregIntro:
        'En 6e s’opère une véritable révolution intellectuelle : la géométrie cesse d’être uniquement une activité de dessin pour devenir une **science déductive**. Un dessin permet de conjecturer et de visualiser, mais seule une **propriété** appliquée à des **données** permet de démontrer. La précision des notations est la première marque de rigueur attendue.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Notations et propriétés des droites parallèles et perpendiculaires',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Conventions fondamentales de notation',
              content:
                'Soient $A$ et $B$ deux points distincts du plan :\n- **$(AB)$** désigne la **droite** passant par $A$ et $B$ (infinie des deux côtés) ;\n- **$[AB)$** désigne la **demi-droite** d’origine $A$ passant par $B$ ;\n- **$[AB]$** désigne le **segment** d’extrémités $A$ et $B$ ;\n- **$AB$** (sans parenthèses ni crochets) désigne un **nombre** : la **longueur** du segment $[AB]$.\n\nOn note $M \\in (d)$ pour « le point $M$ appartient à la droite $(d)$ », $(d_1) \\perp (d_2)$ pour « perpendiculaires » et $(d_1) \\parallel (d_2)$ pour « parallèles ».'
            },
            {
              type: 'theorem',
              title: 'Propriétés — Les trois axiomes d’enchaînement des droites',
              badge: 'Exigible',
              content:
                'Soient $(d_1)$, $(d_2)$ et $(d_3)$ trois droites du plan :\n1. **Deux perpendiculaires à une même troisième** : si $(d_1) \\perp (d_3)$ et $(d_2) \\perp (d_3)$, alors **$(d_1) \\parallel (d_2)$**.\n2. **Perpendiculaire à l’une de deux parallèles** : si $(d_1) \\parallel (d_2)$ et $(d_3) \\perp (d_1)$, alors **$(d_3) \\perp (d_2)$**.\n3. **Deux parallèles à une même troisième** : si $(d_1) \\parallel (d_3)$ et $(d_2) \\parallel (d_3)$, alors **$(d_1) \\parallel (d_2)$**.'
            },
            {
              type: 'method',
              title: 'Méthode — Rédiger une démonstration en 3 temps (« On sait que / Or / Donc »)',
              steps: [
                '**On sait que** : recenser uniquement les données issues de l’énoncé ou du codage officiel (jamais ce qu’on « voit à l’œil nu »).',
                '**Or** : citer intégralement et exactement la propriété qui relie ces données à la conclusion voulue.',
                '**Donc** : énoncer clairement la conclusion en utilisant la notation mathématique adaptée.'
              ]
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Confondre objet géométrique et longueur',
              content:
                'On écrit $AB = 5\\text{ cm}$ et **jamais** $[AB] = 5\\text{ cm}$ (un segment est un ensemble de points, pas un nombre !). Inversement, on écrit « $I$ est le milieu du segment $[AB]$ » et **jamais** « le milieu de $AB$ ».'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Cercle, disque et médiatrice d’un segment',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Cercle et disque',
              content:
                'Soient $O$ un point et $R > 0$ un nombre.\n- Le **cercle** $\\mathcal{C}(O, R)$ de centre $O$ et de rayon $R$ est l’ensemble de tous les points $M$ du plan situés à la distance **exactement égale** à $R$ du point $O$ : $M \\in \\mathcal{C}(O, R) \\iff OM = R$.\n- Le **disque** de centre $O$ et de rayon $R$ est l’ensemble de tous les points $M$ vérifiant $OM \\le R$.\nUn **diamètre** est une corde passant par le centre ; sa longueur vaut $D = 2R$.'
            },
            {
              type: 'definition',
              title: 'Définition — Médiatrice d’un segment',
              content:
                'La **médiatrice** d’un segment $[AB]$ est la droite qui passe par le **milieu** de $[AB]$ et qui est **perpendiculaire** à la droite $(AB)$.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Propriété caractéristique d’équidistance de la médiatrice',
              badge: 'Exigible',
              content:
                'Soit $(d)$ la médiatrice d’un segment $[AB]$ :\n- **Sens direct** : Si un point $M$ appartient à la médiatrice $(d)$ de $[AB]$, alors $M$ est équidistant de $A$ et de $B$, c’est-à-dire **$MA = MB$**.\n- **Sens réciproque** : Si un point $M$ vérifie **$MA = MB$**, alors $M$ appartient à la médiatrice de $[AB]$.\n\n*C’est cette réciproque qui justifie la construction rapide et précise de la médiatrice au compas (en traçant deux arcs de même rayon centrés en $A$ et en $B$).* '
            },
            {
              type: 'svg',
              title: 'Figure — Médiatrice d’un segment $[AB]$ et propriété d’équidistance',
              caption: 'La médiatrice $(d)$ coupe $[AB]$ perpendiculairement en son milieu $I$. Tout point $M \\in (d)$ vérifie $MA = MB$ : le cercle de centre $M$ passant par $A$ passe aussi par $B$.',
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
          title: 'III. Angles : vocabulaire, classification et mesure',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Angle, notation et classification',
              content:
                'Un **angle** est une portion de plan délimitée par deux demi-droites $[BA)$ et $[BC)$ de même origine $B$ (le **sommet**). On le note $\\widehat{ABC}$ ou $\\widehat{CBA}$ (la lettre centrale désigne toujours le sommet).\n\nClassification selon la mesure en degrés :\n- **Angle nul** : $0^\\circ$ ;\n- **Angle aigu** : entre $0^\\circ$ et $90^\\circ$ (strictement) ;\n- **Angle droit** : exactement $90^\\circ$ ;\n- **Angle obtus** : entre $90^\\circ$ et $180^\\circ$ (strictement) ;\n- **Angle plat** : exactement $180^\\circ$ (les points $A, B, C$ sont alors alignés dans cet ordre).'
            },
            {
              type: 'definition',
              title: 'Définition — Bissectrice d’un angle',
              content:
                'La **bissectrice** d’un angle $\\widehat{ABC}$ est la demi-droite d’origine $B$ qui partage cet angle en **deux angles adjacents de même mesure**.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Démonstration de parallélisme',
              statement:
                'Soit un segment $[AB]$ de longueur $6\\text{ cm}$ et $(d)$ sa médiatrice. On trace la droite $(\\Delta)$ perpendiculaire à $(AB)$ passant par $A$.\nDémontrer que les droites $(d)$ et $(\\Delta)$ sont parallèles.',
              solution:
                '- **On sait que** $(d)$ est la médiatrice du segment $[AB]$. Par définition de la médiatrice, on a donc $(d) \\perp (AB)$.\n- **On sait aussi** par hypothèse que $(\\Delta) \\perp (AB)$.\n- **Or**, si deux droites sont perpendiculaires à une même troisième droite, alors elles sont parallèles entre elles.\n- **Donc** $(d) \\parallel (\\Delta)$.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — Le véritable sens du mot « démontrer »',
              content:
                'En géométrie, la figure peut être volontairement dessinée « à main levée » sans respecter les angles ou les proportions : c’est un excellent entraînement ! Ne lisez jamais une propriété sur l’apparence du dessin ; fiez-vous exclusivement au texte de l’énoncé et aux **codages** (angle droit, petits traits d’égalité). Cette discipline intellectuelle sera votre meilleur atout pour réussir Pythagore, Thalès et les vecteurs.'
            }
          ]
        }
      ],
      summary: [
        'Notations : droite $(AB)$, segment $[AB]$, demi-droite $[AB)$, longueur $AB$.',
        'Deux perpendiculaires à une même droite sont parallèles ; toute perpendiculaire à l’une de deux parallèles est perpendiculaire à l’autre.',
        'Médiatrice de $[AB]$ : droite perpendiculaire à $(AB)$ passant par le milieu $I$ ; caractérisée par $MA = MB$.',
        'Cercle $\\mathcal{C}(O, R)$ : ensemble des points $M$ tels que $OM = R$.',
        'Angles : aigu ($0^\\circ < \\alpha < 90^\\circ$), droit ($90^\\circ$), obtus ($90^\\circ < \\alpha < 180^\\circ$), plat ($180^\\circ$).'
      ]
    },

    {
      id: '6e-5',
      level: '6e',
      number: 5,
      title: 'Périmètres, aires, volumes (pavé droit) et symétrie axiale',
      subtitle: 'Mesures de grandeurs géométriques, conversions, patrons et transformations par pliage',
      duration: '3h d’étude',
      prerequisites: [
        'Multiplication des décimaux et valeur approchée de $\\pi \\approx 3{,}14$',
        'Médiatrice d’un segment et angle droit',
        'Unités de longueur ($\\text{mm}$ à $\\text{km}$)'
      ],
      objectives: [
        'Distinguer périmètre, aire et volume, et convertir sans erreur les unités de surface et de volume/contenance',
        'Calculer exactement puis de façon approchée le périmètre et l’aire des figures usuelles (dont le disque)',
        'Calculer le volume d’un pavé droit et d’un cube, et relier décimètres cubes et litres',
        'Construire le symétrique d’une figure par symétrie axiale et exploiter ses propriétés de conservation'
      ],
      agregIntro:
        'Savoir mesurer un contour, une surface ou une capacité tout en conservant des **valeurs exactes** (en fonction de $\\pi$ pour le disque) est un incontournable du Brevet. Quant à la symétrie axiale, c’est votre première rencontre avec les **isométries** du plan : des transformations géométriques qui préservent intégralement les formes et les dimensions.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Périmètres, aires et conversions d’unités',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Formulaire des périmètres et aires usuels',
              content:
                '- **Carré** de côté $c$ : $\\mathcal{P} = 4c$ ; $\\mathcal{A} = c \\times c = c^2$.\n- **Rectangle** de longueur $L$ et largeur $\\ell$ : $\\mathcal{P} = 2(L + \\ell)$ ; $\\mathcal{A} = L \\times \\ell$.\n- **Triangle rectangle** de côtés de l’angle droit $a$ et $b$ : $\\mathcal{A} = \\dfrac{a \\times b}{2}$.\n- **Triangle quelconque** de base $b$ et hauteur associée $h$ : $\\mathcal{A} = \\dfrac{b \\times h}{2}$.\n- **Cercle et disque** de rayon $R$ (et diamètre $D = 2R$) :\n$$\\mathcal{P}_{\\text{cercle}} = 2 \\times \\pi \\times R = \\pi \\times D \\qquad ; \\qquad \\mathcal{A}_{\\text{disque}} = \\pi \\times R \\times R = \\pi R^2$$'
            },
            {
              type: 'property',
              title: 'Propriété — Conversions d’unités d’aire',
              content:
                'Un carré de $1\\text{ m}$ de côté mesure $10\\text{ dm}$ de côté, donc son aire vaut $10 \\times 10 = 100\\text{ dm}^2$. Chaque changement d’unité d’aire décale donc la virgule de **deux rangs** (facteur $100$) :\n$$1\\text{ m}^2 = 100\\text{ dm}^2 = 10\\,000\\text{ cm}^2 \\quad ; \\quad 1\\text{ ha} = 1\\text{ hm}^2 = 10\\,000\\text{ m}^2$$'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Aire d’une figure composite',
              statement:
                'Un stade est formé d’un rectangle de longueur $100\\text{ m}$ et de largeur $60\\text{ m}$, accolé à deux demi-disques de diamètre $60\\text{ m}$ situés à ses extrémités.\nCalculer la valeur exacte puis l’arrondi à l’unité du périmètre et de l’aire du stade.',
              solution:
                'Les deux demi-disques de diamètre $D = 60\\text{ m}$ (donc de rayon $R = 30\\text{ m}$) forment ensemble **un disque complet** de rayon $30\\text{ m}$.\n\n- **Périmètre** : il comprend les deux longueurs droites du rectangle et la circonférence du cercle complet :\n$$\\mathcal{P} = 2 \\times 100 + \\pi \\times 60 = 200 + 60\\pi\\text{ m} \\approx 388\\text{ m}$$\n- **Aire** : c’est la somme de l’aire du rectangle et de l’aire du disque :\n$$\\mathcal{A} = 100 \\times 60 + \\pi \\times 30^2 = 6\\,000 + 900\\pi\\text{ m}^2 \\approx 8\\,827\\text{ m}^2$$'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Parallélépipède rectangle (pavé droit) et volumes',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Pavé droit et cube',
              content:
                'Un **parallélépipède rectangle** (ou **pavé droit**) est un solide à $6$ faces rectangulaires, $8$ sommets et $12$ arêtes. Un **cube** est un pavé droit dont toutes les faces sont des carrés de même côté $c$.'
            },
            {
              type: 'property',
              title: 'Propriété — Volume du pavé droit et conversions de contenances',
              content:
                'Le volume d’un pavé droit de dimensions $L$, $\\ell$ et $h$ (exprimées **dans la même unité**) est :\n$$\\mathcal{V}_{\\text{pavé}} = L \\times \\ell \\times h \\qquad ; \\qquad \\mathcal{V}_{\\text{cube}} = c \\times c \\times c = c^3$$\nPour les volumes, chaque unité vaut **$1\\,000$ fois** l’unité immédiatement inférieure ($10^3 = 1\\,000$), et le lien avec les litres est fondamental :\n$$1\\text{ m}^3 = 1\\,000\\text{ dm}^3 = 1\\,000\\text{ L} \\qquad ; \\qquad 1\\text{ dm}^3 = 1\\text{ L} \\qquad ; \\qquad 1\\text{ cm}^3 = 1\\text{ mL}$$'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Capacité d’un aquarium',
              statement:
                'Un aquarium en forme de pavé droit mesure $80\\text{ cm}$ de long, $35\\text{ cm}$ de large et $40\\text{ cm}$ de haut. On le remplit d’eau jusqu’à $5\\text{ cm}$ du bord supérieur. Combien de litres d’eau contient-il ?',
              solution:
                'La hauteur d’eau est $h_{\\text{eau}} = 40 - 5 = 35\\text{ cm}$.\nLe volume d’eau en $\\text{cm}^3$ vaut :\n$$\\mathcal{V} = 80 \\times 35 \\times 35 = 98\\,000\\text{ cm}^3$$\nComme $1\\text{ dm}^3 = 1\\,000\\text{ cm}^3$ et $1\\text{ dm}^3 = 1\\text{ L}$, on divise par $1\\,000$ :\n$$\\mathcal{V} = 98\\text{ dm}^3 = 98\\text{ L}$$'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Confondre $2\\pi R$ et $\\pi R^2$, ou facteur 10 vs 1000',
              content:
                '- Pour vérifier une formule par les **unités** : $\\pi R^2$ multiplie deux longueurs ($\\text{m} \\times \\text{m} = \\text{m}^2$), c’est donc forcément une **aire** ; $2\\pi R$ n’a qu’une longueur ($\\text{m}$), c’est donc un **périmètre** !\n- Dans une conversion de volume, $1\\text{ m}^3 = 1\\,000\\text{ L}$ (et jamais $10\\text{ L}$ ou $100\\text{ L}$).'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Symétrie axiale',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Symétrique d’un point par rapport à une droite',
              content:
                'Soit $(d)$ une droite du plan et $M$ un point.\n- Si $M \\notin (d)$, le **symétrique** $M\'$ de $M$ par rapport à la droite $(d)$ est l’unique point tel que **$(d)$ est la médiatrice du segment $[MM\']$** (autrement dit $(MM\') \\perp (d)$ et $(d)$ passe par le milieu de $[MM\']$).\n- Si $M \\in (d)$, le symétrique de $M$ est $M$ lui-même ($M\' = M$ : tout point de l’axe est invariant).'
            },
            {
              type: 'theorem',
              title: 'Propriété — Conservation par symétrie axiale',
              badge: 'Exigible',
              content:
                'La symétrie axiale conserve :\n- l’**alignement** (le symétrique d’une droite est une droite) ;\n- les **longueurs** (le symétrique d’un segment est un segment de même longueur ; le symétrique d’un cercle est un cercle de même rayon) ;\n- les **milieux** ;\n- les **mesures d’angles** (en particulier les angles droits) ;\n- les **périmètres** et les **aires**.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — L’analyse dimensionnelle, arme secrète des majorants',
              content:
                'Vérifier la cohérence des unités (longueurs en $\\text{m}$, aires en $\\text{m}^2$, volumes en $\\text{m}^3$) s’appelle l’**analyse dimensionnelle**. Ce réflexe acquis dès la 6e vous évitera 90\\% des erreurs de formules au Brevet, en physique-chimie et en classes préparatoires scientifiques.'
            }
          ]
        }
      ],
      summary: [
        'Cercle : $\\mathcal{P} = 2\\pi R = \\pi D$ ; disque : $\\mathcal{A} = \\pi R^2$ ; triangle : $\\mathcal{A} = \\dfrac{b \\times h}{2}$.',
        'Aires : facteur $100$ par changement d’unité ($1\\text{ m}^2 = 100\\text{ dm}^2$).',
        'Volumes : $\\mathcal{V}_{\\text{pavé}} = L \\times \\ell \\times h$, facteur $1\\,000$ par unité, et $1\\text{ dm}^3 = 1\\text{ L}$.',
        'Symétrie axiale : $M\'$ symétrique de $M$ par rapport à $(d) \\iff (d)$ médiatrice de $[MM\']$.',
        'La symétrie axiale conserve alignement, longueurs, milieux, angles et aires.'
      ]
    },

    /* =====================================================================
       CLASSE DE CINQUIÈME (5e-1 à 5e-6)
       ===================================================================== */
    {
      id: '5e-1',
      level: '5e',
      number: 1,
      title: 'Nombres relatifs : comparaison, addition, soustraction et repérage dans le plan',
      subtitle: 'Nombres signés, ordre sur la droite graduée, sommes algébriques et coordonnées cartésiennes',
      duration: '3h d’étude',
      prerequisites: [
        'Nombres décimaux et demi-droite graduée (6e)',
        'Addition et soustraction des décimaux positifs'
      ],
      objectives: [
        'Comparer et ranger des nombres relatifs et déterminer leur opposé et leur distance à zéro',
        'Additionner et soustraire des nombres relatifs et simplifier une somme algébrique',
        'Calculer la distance entre deux points sur une droite graduée',
        'Lire et placer les coordonnées $(x\\,;\\,y)$ d’un point dans un repère orthogonal du plan'
      ],
      agregIntro:
        'L’introduction des nombres négatifs marque l’entrée dans le cycle 4 : désormais, toute soustraction possède un résultat ! Maîtriser sans hésitation les signes dans une somme algébrique est absolument indispensable — la majorité des erreurs en algèbre jusqu’en Terminale proviennent d’une faute de signe évitable.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Nombres relatifs, opposé et comparaison',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Nombre relatif, distance à zéro et opposé',
              content:
                'Un **nombre relatif** est formé d’un **signe** ($+$ ou $-$) et d’une **distance à zéro** (nombre positif). Le nombre $0$ est à la fois positif et négatif.\n- Deux nombres relatifs sont **opposés** lorsqu’ils ont la **même distance à zéro** et des **signes contraires** : leur somme vaut $0$. L’opposé d’un nombre $a$ se note $-a$.\n- Sur une droite graduée d’origine $O$, chaque point $M$ est repéré par un unique nombre relatif appelé son **abscisse**, notée $x_M$.'
            },
            {
              type: 'property',
              title: 'Propriété — Règles de comparaison de deux nombres relatifs',
              content:
                'Sur une droite graduée orientée de gauche à droite, le plus petit nombre est celui situé le plus à gauche :\n1. Tout nombre **négatif** est strictement inférieur à tout nombre **positif**.\n2. Entre deux nombres **positifs**, le plus grand est celui qui a la **plus grande** distance à zéro.\n3. Entre deux nombres **négatifs**, le plus grand est celui qui a la **plus petite** distance à zéro (le plus proche de $0$).'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — L’inversion de l’ordre chez les négatifs',
              content:
                'On a bien $8 > 3$, mais **$-8 < -3$** ! Pensez à un thermomètre : il fait plus froid à $-8^\\circ\\text{C}$ qu’à $-3^\\circ\\text{C}$. De même, $-a$ n’est pas forcément négatif : si $a = -5$, alors son opposé vaut $-a = +5 > 0$.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Addition, soustraction et sommes algébriques',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Règles d’addition de deux nombres relatifs',
              content:
                '- **Même signe** : on garde le **signe commun** et on **additionne** les distances à zéro.\n$$(-7) + (-4) = -11$$\n- **Signes contraires** : on garde le signe du nombre qui a la **plus grande distance à zéro**, et on **soustrait** la plus petite distance à zéro de la plus grande.\n$$(-12) + (+5) = -7 \\qquad ; \\qquad (-4) + (+9{,}5) = +5{,}5$$'
            },
            {
              type: 'theorem',
              title: 'Propriété fondamentale — Soustraction de deux nombres relatifs',
              badge: 'Exigible',
              content:
                '**Soustraire un nombre relatif revient à ajouter son opposé** :\n$$a - b = a + (-b)$$\nEn particulier, sur une droite graduée, la distance $AB$ entre deux points $A(x_A)$ et $B(x_B)$ est toujours égale à la différence « **plus grande abscisse moins plus petite abscisse** » (un résultat toujours positif).'
            },
            {
              type: 'method',
              title: 'Méthode — Calculer efficacement une somme algébrique',
              steps: [
                'Transformer toutes les soustractions en additions de l’opposé (ou supprimer les parenthèses : $+(-a) = -a$ et $-(-a) = +a$).',
                'Repérer et neutraliser les **termes opposés** dont la somme vaut $0$.',
                'Regrouper tous les termes **positifs** ensemble et tous les termes **négatifs** ensemble, puis conclure par une seule addition finale.'
              ]
            },
            {
              type: 'example',
              title: 'Exemple résolu — Somme algébrique et distance sur une droite',
              statement:
                '1. Calculer $S = (-14) - (-9) + (-6) - (+11) + (+14)$.\n2. Sur une droite graduée, les points $A$ et $B$ ont pour abscisses $x_A = -7{,}5$ et $x_B = -2{,}2$. Calculer la longueur $AB$.',
              solution:
                '1. On transforme les soustractions en additions de l’opposé :\n$$\\begin{aligned} S &= (-14) + (+9) + (-6) + (-11) + (+14) \\\\ &= \\underbrace{(-14) + (+14)}_{=\\,0} + (+9) + (-6) + (-11) \\\\ &= 9 + (-17) \\\\ &= -8 \\end{aligned}$$\n\n2. Comparons les abscisses : $-2{,}2 > -7{,}5$, donc $x_B > x_A$. La distance $AB$ vaut :\n$$AB = x_B - x_A = (-2{,}2) - (-7{,}5) = (-2{,}2) + (+7{,}5) = 5{,}3$$'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Repérage dans le plan',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Repère orthogonal et coordonnées d’un point',
              content:
                'Un **repère orthogonal** du plan est constitué de deux droites graduées perpendiculaires sécantes en leur origine commune $O(0\\,;\\,0)$ :\n- l’axe horizontal est l’**axe des abscisses** ;\n- l’axe vertical est l’**axe des ordonnées**.\n\nTout point $M$ du plan est repéré de manière unique par un couple ordonné de nombres relatifs $(x_M\\,;\\,y_M)$ appelés ses **coordonnées** : $x_M$ est son **abscisse** (lue en premier, horizontalement) et $y_M$ son **ordonnée** (lue en second, verticalement).'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Inverser abscisse et ordonnée',
              content:
                'L’ordre dans le couple $(x\\,;\\,y)$ est **impératif** : le point $A(3\\,;\\,-2)$ et le point $B(-2\\,;\\,3)$ sont deux points distincts ! Moyens mnémotechniques : ordre alphabétique **A**bscisse avant **O**rdonnée, et **x** avant **y**.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — Vers la valeur absolue et la géométrie analytique',
              content:
                'La « distance à zéro » étudiée en 5e deviendra en Seconde la **valeur absolue** notée $|a|$, et la distance sur la droite graduée s’écrira simplement $AB = |x_B - x_A|$. Quant au repère de Descartes introduit ici, il est la passerelle entre la géométrie et l’algèbre : grâce à lui, droites, cercles et fonctions deviennent des équations.'
            }
          ]
        }
      ],
      summary: [
        'Entre deux nombres négatifs, le plus grand a la plus petite distance à zéro : $-8 < -3$.',
        'Soustraire un nombre relatif revient à ajouter son opposé : $a - b = a + (-b)$ et $-(-a) = +a$.',
        'Distance sur une droite graduée : $AB = x_{\\text{max}} - x_{\\text{min}} \\ge 0$.',
        'Coordonnées dans un repère : $M(x_M\\,;\\,y_M)$ avec **abscisse** $x_M$ en premier et **ordonnée** $y_M$ en second.'
      ]
    },

    {
      id: '5e-2',
      level: '5e',
      number: 2,
      title: 'Enchaînements d’opérations, distributivité et initiation au calcul littéral',
      subtitle: 'Syntaxe des expressions, simple distributivité, réduction et test d’égalité',
      duration: '3h d’étude',
      prerequisites: [
        'Priorités opératoires (6e)',
        'Nombres relatifs : addition et soustraction (5e-1)'
      ],
      objectives: [
        'Calculer des expressions numériques contenant des parenthèses emboîtées et des traits de fraction',
        'Écrire, simplifier et substituer une valeur numérique dans une expression littérale',
        'Tester si une égalité est vraie pour une valeur donnée avec une rédaction rigoureuse',
        'Développer, factoriser et réduire à l’aide de la simple distributivité $k(a+b) = ka + kb$'
      ],
      agregIntro:
        'Le calcul littéral — calculer avec des lettres représentant des nombres — est l’outil qui a permis aux mathématiques modernes de démontrer des propriétés **valables pour une infinité de nombres à la fois**. Ce chapitre est l’entrée dans l’algèbre : chaque convention d’écriture y est un gage de clarté.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Enchaînements d’opérations et expressions littérales',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Trait de fraction et parenthèses implicites',
              content:
                'Dans une expression comportant un grand trait de fraction, le numérateur et le dénominateur doivent être traités **comme s’ils étaient entre parenthèses** :\n$$\\frac{18 + 6}{10 - 2} = (18 + 6) \\div (10 - 2) = 24 \\div 8 = 3$$'
            },
            {
              type: 'definition',
              title: 'Définition — Conventions d’écriture littérale',
              content:
                'Une **expression littérale** est une expression mathématique dans laquelle un ou plusieurs nombres sont désignés par des lettres.\nConventions de simplification :\n- On peut supprimer le signe $\\times$ devant une lettre ou une parenthèse : $3 \\times x = 3x$, $a \\times b = ab$, $5 \\times (x + 2) = 5(x + 2)$ (mais jamais entre deux chiffres : $3 \\times 5 \\neq 35$ !).\n- Par convention : $1 \\times x = x$, $0 \\times x = 0$, $x \\times x = x^2$ (se lit « $x$ au carré ») et $x \\times x \\times x = x^3$ (« $x$ au cube »).\n- Dans un produit, on écrit toujours le nombre en premier : $x \\times 7 = 7x$.'
            },
            {
              type: 'method',
              title: 'Méthode — Tester une égalité pour une valeur donnée',
              steps: [
                'Calculer **séparément** la valeur du **membre de gauche** en remplaçant la lettre par le nombre proposé (en rétablissant les signes $\\times$ cachés).',
                'Calculer **séparément** la valeur du **membre de droite**.',
                'Comparer les deux résultats obtenus : s’ils sont égaux, l’égalité est **vérifiée** pour cette valeur ; sinon elle ne l’est pas.'
              ],
              content:
                'Il est formellement interdit d’écrire le signe $=$ entre les deux membres avant d’avoir prouvé qu’ils sont égaux !'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Test d’une égalité',
              statement:
                'L’égalité $3x^2 - 2 = 4x + 5$ est-elle vraie pour $x = 2$ ? Et pour $x = 3$ ?',
              solution:
                '- **Pour $x = 2$** :\n  - Membre de gauche : $3 \\times 2^2 - 2 = 3 \\times 4 - 2 = 12 - 2 = 10$.\n  - Membre de droite : $4 \\times 2 + 5 = 8 + 5 = 13$.\n  Comme $10 \\neq 13$, l’égalité est **fausse** pour $x = 2$.\n\n- **Pour $x = 3$** :\n  - Membre de gauche : $3 \\times 3^2 - 2 = 3 \\times 9 - 2 = 27 - 2 = 25$.\n  - Membre de droite : $4 \\times 3 + 5 = 12 + 5 = 17$.\n  Comme $25 \\neq 17$, l’égalité est aussi **fausse** pour $x = 3$.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Simple distributivité : développer, factoriser et réduire',
          blocks: [
            {
              type: 'theorem',
              title: 'Propriété — Simple distributivité de la multiplication sur l’addition et la soustraction',
              badge: 'Exigible',
              content:
                'Pour tous nombres $k$, $a$ et $b$ :\n$$k(a + b) = ka + kb \\qquad \\text{et} \\qquad k(a - b) = ka - kb$$\n- Lire l’égalité de gauche à droite, c’est **développer** (transformer un produit en une somme ou une différence).\n- Lire l’égalité de droite à gauche, c’est **factoriser** (transformer une somme ou une différence en un produit grâce au **facteur commun** $k$).'
            },
            {
              type: 'proof',
              title: 'Démonstration — Interprétation géométrique (pour $k, a, b > 0$)',
              exigible: false,
              content:
                'Considérons un grand rectangle de largeur $k$ et de longueur $a + b$.\nSon aire totale vaut $\\mathcal{A} = k \\times (a + b)$.\nSi l’on découpe ce rectangle en deux rectangles adjacents de même largeur $k$ et de longueurs respectives $a$ et $b$, la somme de leurs aires vaut $k \\times a + k \\times b$.\nL’aire globale étant conservée par découpage, on obtient $k(a + b) = ka + kb$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Développer, factoriser et démontrer une propriété générale',
              statement:
                '1. Développer $A = 4(3x - 5)$.\n2. Factoriser $B = 15x + 25$ et réduire $C = 7x + 3 - 2x + 5$.\n3. Démontrer que la somme de trois entiers consécutifs est toujours un multiple de $3$.',
              solution:
                '1. $A = 4 \\times 3x - 4 \\times 5 = 12x - 20$.\n\n2. Pour $B$, le facteur commun est $5$ :\n$$B = 5 \\times 3x + 5 \\times 5 = 5(3x + 5)$$\nPour $C$, on regroupe les termes en $x$ (en factorisant par $x$) et les termes constants :\n$$C = (7 - 2)x + (3 + 5) = 5x + 8$$\n\n3. Soit $n$ le plus petit des trois entiers consécutifs. Les deux entiers suivants sont $n + 1$ et $n + 2$. Leur somme vaut :\n$$S = n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)$$\nPuisque $n + 1$ est un entier, $S$ s’écrit $3 \\times (\\text{un entier})$ : la somme de trois entiers consécutifs est donc **toujours un multiple de $3$**.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Erreurs de réduction et de carrés',
              content:
                '- On ne peut **pas** additionner des termes de natures différentes : $5x + 8$ ne vaut **jamais** $13x$ ! De même, $x^2 + x$ ne se réduit pas en $x^3$.\n- Ne jamais confondre $2x = x + x$ et $x^2 = x \\times x$, ni $3x^2 = 3 \\times x \\times x$ et $(3x)^2 = 3x \\times 3x = 9x^2$.\n- Un exemple numérique vérifié (comme $4 + 5 + 6 = 15 = 3 \\times 5$) **ne démontre jamais** une propriété générale ; il faut passer par une lettre $n$.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — Calcul mental et distributivité',
              content:
                'La distributivité n’est pas qu’un outil algébrique : c’est le secret du calcul mental rapide ! Calculer $27 \\times 99 = 27 \\times (100 - 1) = 2\\,700 - 27 = 2\\,673$, ou encore $13 \\times 47 + 13 \\times 53 = 13 \\times (47 + 53) = 1\\,300$ en deux secondes, voilà l’élégance mathématique.'
            }
          ]
        }
      ],
      summary: [
        'Le trait de fraction équivaut à des parenthèses autour du numérateur et du dénominateur.',
        'Simple distributivité : $k(a+b) = ka + kb$ (développer $\\leftrightarrow$ factoriser).',
        'Pour tester une égalité : calculer **séparément** chaque membre, puis comparer.',
        'On ne peut réduire ensemble que des termes de même nature ($3x + 5x = 8x$, mais $5x + 8$ est irréductible).'
      ]
    },

    {
      id: '5e-3',
      level: '5e',
      number: 3,
      title: 'Fractions : comparaison, addition et soustraction',
      subtitle: 'Mise au même dénominateur, critère d’égalité et opérations additives sur les quotients',
      duration: '3h d’étude',
      prerequisites: [
        'Quotients égaux et simplification de fractions (6e-2)',
        'Multiples communs et nombres relatifs (5e-1)'
      ],
      objectives: [
        'Comparer deux fractions en les mettant au même dénominateur ou par rapport à $1$',
        'Reconnaître deux fractions égales à l’aide du critère des produits en croix',
        'Additionner et soustraire des fractions (même dénominateur ou dénominateurs différents)',
        'Résoudre des problèmes concrets faisant intervenir des sommes et différences de proportions'
      ],
      agregIntro:
        'Savoir additionner et soustraire deux fractions sans erreur et simplifier systématiquement le résultat est l’une des compétences les plus sollicitées de la 5e jusqu’au supérieur (calcul de dérivées, intégrales, probabilités). Tout repose sur une idée simple : on ne peut additionner que des parts de **même taille**, donc de **même dénominateur**.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Égalité et comparaison de fractions',
          blocks: [
            {
              type: 'theorem',
              title: 'Propriété — Égalité des produits en croix',
              badge: 'Exigible',
              content:
                'Soient $a, b, c, d$ des nombres avec $b \\neq 0$ et $d \\neq 0$ :\n$$\\frac{a}{b} = \\frac{c}{d} \\iff a \\times d = b \\times c$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Preuve par mise au même dénominateur',
              exigible: false,
              content:
                'Mettons les deux fractions au même dénominateur non nul $b \\times d$ :\n$$\\frac{a}{b} = \\frac{a \\times d}{b \\times d} \\qquad \\text{et} \\qquad \\frac{c}{d} = \\frac{b \\times c}{b \\times d}$$\nDeux fractions ayant le même dénominateur non nul sont égales si et seulement si leurs numérateurs sont égaux, soit $a \\times d = b \\times c$.'
            },
            {
              type: 'property',
              title: 'Propriété — Comparer deux fractions positives',
              content:
                '- **Même dénominateur** ($b > 0$) : elles sont rangées dans le **même ordre** que leurs numérateurs ($a < c \\iff \\dfrac{a}{b} < \\dfrac{c}{b}$).\n- **Même numérateur** ($a > 0$) : elles sont rangées dans l’**ordre inverse** de leurs dénominateurs ($b < d \\iff \\dfrac{a}{b} > \\dfrac{a}{d}$ : plus on partage en de parts, plus chaque part est petite).\n- **Cas général** : on les réduit au même dénominateur (de préférence le plus petit multiple commun des dénominateurs).'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Comparaison astucieuse de fractions',
              statement:
                'Comparer $\\dfrac{5}{6}$ et $\\dfrac{7}{8}$, puis comparer $\\dfrac{17}{18}$ et $\\dfrac{23}{21}$.',
              solution:
                '- Pour $\\dfrac{5}{6}$ et $\\dfrac{7}{8}$ : le plus petit multiple commun non nul de $6$ et $8$ est $24$ ($6 \\times 4 = 24$ et $8 \\times 3 = 24$) :\n$$\\frac{5}{6} = \\frac{5 \\times 4}{6 \\times 4} = \\frac{20}{24} \\qquad \\text{et} \\qquad \\frac{7}{8} = \\frac{7 \\times 3}{8 \\times 3} = \\frac{21}{24}$$\nComme $20 < 21$, on en déduit $\\dfrac{5}{6} < \\dfrac{7}{8}$.\n\n- Pour $\\dfrac{17}{18}$ et $\\dfrac{23}{21}$ : nul besoin de grand calcul ! On compare à $1$ :\n$$\\frac{17}{18} < 1 \\quad (\\text{car } 17 < 18) \\qquad \\text{et} \\qquad \\frac{23}{21} > 1 \\quad (\\text{car } 23 > 21)$$\nPar transitivité, on conclut immédiatement $\\dfrac{17}{18} < \\dfrac{23}{21}$.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Addition et soustraction de fractions',
          blocks: [
            {
              type: 'theorem',
              title: 'Propriété — Somme et différence de fractions de même dénominateur',
              badge: 'Exigible',
              content:
                'Pour tous nombres $a, b$ et tout nombre non nul $d$ :\n$$\\frac{a}{d} + \\frac{b}{d} = \\frac{a + b}{d} \\qquad ; \\qquad \\frac{a}{d} - \\frac{b}{d} = \\frac{a - b}{d}$$\nOn additionne (ou soustrait) uniquement les **numérateurs** et on **conserve le dénominateur commun**.'
            },
            {
              type: 'method',
              title: 'Méthode — Additionner ou soustraire deux fractions de dénominateurs différents',
              steps: [
                'Chercher le **plus petit multiple commun** aux deux dénominateurs (si un entier $n$ intervient, l’écrire d’abord $\\dfrac{n}{1}$).',
                'Réécrire chaque fraction avec ce dénominateur commun en multipliant numérateur et dénominateur par le même facteur.',
                'Additionner ou soustraire les numérateurs en conservant le dénominateur commun.',
                '**Simplifier impérativement** la fraction finale si le numérateur et le dénominateur partagent un diviseur commun.'
              ]
            },
            {
              type: 'example',
              title: 'Exemple résolu — Calculs de sommes et différences',
              statement:
                'Calculer et simplifier au maximum : $A = \\dfrac{5}{6} + \\dfrac{7}{9}$ et $B = 2 - \\dfrac{5}{12} - \\dfrac{1}{4}$.',
              solution:
                '- Pour $A$, le plus petit multiple commun à $6$ et $9$ est $18$ :\n$$A = \\frac{5 \\times 3}{6 \\times 3} + \\frac{7 \\times 2}{9 \\times 2} = \\frac{15}{18} + \\frac{14}{18} = \\frac{29}{18}$$\n$29$ et $18$ n’ont aucun diviseur commun autre que $1$, donc $\\dfrac{29}{18}$ est irréductible.\n\n- Pour $B$, $12$ est multiple de $1$ et de $4$ :\n$$B = \\frac{2 \\times 12}{12} - \\frac{5}{12} - \\frac{1 \\times 3}{4 \\times 3} = \\frac{24 - 5 - 3}{12} = \\frac{16}{12} = \\frac{4 \\times 4}{4 \\times 3} = \\frac{4}{3}$$'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — L’erreur capitale d’additionner les dénominateurs',
              content:
                'On n’additionne **JAMAIS** les dénominateurs entre eux ! Par exemple, $\\dfrac{1}{2} + \\dfrac{1}{2} = \\dfrac{2}{2} = 1$, et certainement pas $\\dfrac{1+1}{2+2} = \\dfrac{2}{4} = \\dfrac{1}{2}$ (deux moitiés font un entier, pas une moitié !).'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Résolution de problèmes de partage',
          blocks: [
            {
              type: 'example',
              title: 'Exemple résolu — Partage d’un budget mensuel',
              statement:
                'Une famille consacre $\\dfrac{1}{3}$ de son budget mensuel au logement, $\\dfrac{1}{4}$ à l’alimentation et $\\dfrac{1}{6}$ aux transports et loisirs. Le reste est épargné.\n1. Quelle fraction du budget est épargnée ?\n2. Sachant que cette épargne s’élève à $750$ €, quel est le budget total mensuel ?',
              solution:
                '1. Calculons d’abord la fraction totale dépensée (dénominateur commun $12$) :\n$$\\frac{1}{3} + \\frac{1}{4} + \\frac{1}{6} = \\frac{4}{12} + \\frac{3}{12} + \\frac{2}{12} = \\frac{9}{12} = \\frac{3}{4}$$\nLa fraction épargnée est donc le complément à l’unité :\n$$1 - \\frac{3}{4} = \\frac{4}{4} - \\frac{3}{4} = \\frac{1}{4}$$\n\n2. Un quart du budget représente $750$ €. Le budget total mensuel vaut donc :\n$$4 \\times 750 = 3\\,000\\text{ euros}$$'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — Choisir le plus petit dénominateur commun',
              content:
                'Pour calculer $\\dfrac{5}{6} + \\dfrac{7}{9}$, un élève pressé prendra $6 \\times 9 = 54$ comme dénominateur commun, ce qui donne $\\dfrac{45 + 42}{54} = \\dfrac{87}{54}$, puis devra simplifier par $3$. Un élève stratège choisit dès le départ le **PPCM** ($18$), divisant par $3$ la taille des nombres manipulés et le risque d’erreur de calcul !'
            }
          ]
        }
      ],
      summary: [
        'Produits en croix : $\\dfrac{a}{b} = \\dfrac{c}{d} \\iff ad = bc$ ($b, d \\neq 0$).',
        'Pour additionner ou soustraire des fractions : mettre au **même dénominateur** (le plus petit possible), puis additionner/soustraire les numérateurs.',
        'Formule : $\\dfrac{a}{d} \\pm \\dfrac{b}{d} = \\dfrac{a \\pm b}{d}$ — ne **jamais** additionner les dénominateurs.',
        'Toujours penser à simplifier la fraction obtenue en fin de calcul.'
      ]
    },

    {
      id: '5e-4',
      level: '5e',
      number: 4,
      title: 'Symétrie centrale, parallélogrammes et parallélogrammes particuliers',
      subtitle: 'Demi-tour, propriétés de conservation, caractérisations du parallélogramme, rectangle, losange et carré',
      duration: '3h30 d’étude',
      prerequisites: [
        'Symétrie axiale et droites parallèles/perpendiculaires (6e)',
        'Milieu d’un segment et codages géométriques'
      ],
      objectives: [
        'Construire l’image d’une figure par symétrie centrale et utiliser ses propriétés de conservation',
        'Démontrer qu’un quadrilatère est un parallélogramme à l’aide de ses caractérisations',
        'Identifier et démontrer la nature précise d’un parallélogramme particulier (rectangle, losange, carré)'
      ],
      agregIntro:
        'Ce chapitre introduit le raisonnement géométrique structuré à travers la famille des parallélogrammes. La distinction entre **propriété directe** (« si c’est un parallélogramme, alors… ») et **propriété réciproque** (« pour prouver que c’est un parallélogramme, il suffit que… ») est une étape capitale de la formation logique au collège.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. La symétrie centrale',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Symétrique d’un point par rapport à un point',
              content:
                'Soit $O$ un point fixe appelé **centre de symétrie**. Le symétrique $M\'$ d’un point $M$ par rapport à $O$ est l’unique point tel que **$O$ est le milieu du segment $[MM\']$**. Le symétrique de $O$ est $O$ lui-même.\n\nGéométriquement, la symétrie centrale de centre $O$ correspond à un **demi-tour** (rotation de $180^\\circ$) autour du point $O$.'
            },
            {
              type: 'theorem',
              title: 'Propriétés — Conservation et parallélisme par symétrie centrale',
              badge: 'Exigible',
              content:
                'La symétrie centrale conserve l’**alignement**, les **longueurs**, les **milieux**, les **mesures d’angles** et les **aires**.\n\n**Propriété propre à la symétrie centrale** : le symétrique d’une droite $(d)$ par rapport à un point $O$ est une droite $(d\')$ **parallèle** à $(d)$ (et confondue avec $(d)$ si $O \\in (d)$).'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Le parallélogramme : propriétés directes et caractérisations',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Parallélogramme',
              content:
                'Un **parallélogramme** est un quadrilatère non croisé dont les **côtés opposés sont parallèles deux à deux**. Attention à l’ordre des sommets : dans le parallélogramme $ABCD$, les côtés opposés sont $[AB]$ et $[CD]$ d’une part, $[BC]$ et $[AD]$ d’autre part ; les diagonales sont $[AC]$ et $[BD]$.'
            },
            {
              type: 'svg',
              title: 'Figure — Parallélogramme $ABCD$ et centre de symétrie $O$',
              caption: 'Dans le parallélogramme $ABCD$, les diagonales $[AC]$ et $[BD]$ se coupent en leur milieu $O$, centre de symétrie de la figure : $AB = CD$, $AD = BC$, $(AB) \\parallel (CD)$ et $(AD) \\parallel (BC)$.',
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
              title: 'Théorème — Propriétés directes du parallélogramme',
              badge: 'Exigible',
              content:
                'Si $ABCD$ est un parallélogramme, alors :\n1. Ses **diagonales se coupent en leur milieu** $O$, qui est son **centre de symétrie**.\n2. Ses **côtés opposés ont la même longueur** : $AB = CD$ et $AD = BC$.\n3. Ses **angles opposés ont la même mesure** ($\\widehat{A} = \\widehat{C}$ et $\\widehat{B} = \\widehat{D}$) et deux angles consécutifs sont **supplémentaires** ($\\widehat{A} + \\widehat{B} = 180^\\circ$).\n4. Son aire vaut $\\mathcal{A} = \\text{base} \\times \\text{hauteur}$.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Comment démontrer qu’un quadrilatère est un parallélogramme ?',
              badge: 'Clé Brevet',
              content:
                'Un quadrilatère non croisé $ABCD$ est un parallélogramme dès que **l’une** des quatre conditions suivantes est vérifiée :\n1. Ses **diagonales ont le même milieu**.\n2. Ses côtés opposés sont **parallèles deux à deux**.\n3. Ses côtés opposés ont la **même longueur deux à deux** ($AB = CD$ et $AD = BC$).\n4. **Deux** côtés opposés sont à la fois **parallèles et de même longueur** (par exemple $(AB) \\parallel (CD)$ et $AB = CD$).'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Parallélogrammes particuliers : rectangle, losange et carré',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Passer du parallélogramme aux quadrilatères particuliers',
              content:
                'Tout rectangle, tout losange et tout carré est d’abord un **parallélogramme** :\n- **Rectangle** = parallélogramme possédant **un angle droit**, OU des **diagonales de même longueur**.\n- **Losange** = parallélogramme possédant **deux côtés consécutifs de même longueur**, OU des **diagonales perpendiculaires**.\n- **Carré** = quadrilatère qui est **à la fois un rectangle et un losange** (ses diagonales ont le même milieu, la même longueur et sont perpendiculaires).'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Démonstration en deux étapes (parallélogramme puis losange)',
              statement:
                'Soit $ABC$ un triangle isocèle en $A$ (donc $AB = AC$), et $I$ le milieu du segment $[BC]$. On construit le point $D$, symétrique de $A$ par rapport à $I$.\nDémontrer que le quadrilatère $ABDC$ est un losange.',
              solution:
                '**Étape 1 : Montrons que $ABDC$ est un parallélogramme.**\n- On sait que $I$ est le milieu de $[BC]$.\n- De plus, $D$ est le symétrique de $A$ par rapport à $I$, donc $I$ est aussi le milieu de $[AD]$.\n- Or, un quadrilatère dont les diagonales se coupent en leur milieu est un parallélogramme.\n- Donc **$ABDC$ est un parallélogramme**.\n\n**Étape 2 : Montrons que ce parallélogramme est un losange.**\n- On sait que $ABDC$ est un parallélogramme et que $AB = AC$ (deux côtés consécutifs de même longueur).\n- Or, un parallélogramme qui a deux côtés consécutifs de même longueur est un losange.\n- Donc **$ABDC$ est un losange**.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Oublier l’étape « parallélogramme » !',
              content:
                'Un quadrilatère dont les diagonales ont la même longueur n’est **pas forcément** un rectangle (pensez à un trapèze isocèle !). De même, un quadrilatère dont les diagonales sont perpendiculaires n’est **pas forcément** un losange (pensez à un cerf-volant !). Il faut **d’abord** démontrer que les diagonales ont le même milieu (donc que c’est un parallélogramme) avant de conclure.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — L’annonce des vecteurs en Seconde',
              content:
                'La caractérisation n°4 (« deux côtés opposés parallèles et de même longueur » dans un quadrilatère non croisé $ABCD$) correspond exactement à l’**égalité vectorielle** $\\overrightarrow{AB} = \\overrightarrow{DC}$ que vous étudierez en Seconde : même direction, même sens, même norme !'
            }
          ]
        }
      ],
      summary: [
        'Symétrie centrale de centre $O$ : $O$ est le milieu de $[MM\']$ ; l’image d’une droite est une droite parallèle.',
        'Parallélogramme : diagonales de même milieu $\\iff$ côtés opposés parallèles $\\iff$ côtés opposés égaux $\\iff$ deux côtés opposés parallèles et égaux.',
        'Parallélogramme + ($1$ angle droit OU diagonales égales) $\\implies$ **rectangle**.',
        'Parallélogramme + ($2$ côtés consécutifs égaux OU diagonales perpendiculaires) $\\implies$ **losange**.',
        'Rectangle + losange $\\implies$ **carré**.'
      ]
    },

    {
      id: '5e-5',
      level: '5e',
      number: 5,
      title: 'Triangles : inégalité triangulaire, somme des angles et droites remarquables',
      subtitle: 'Constructibilité, angles et parallélisme, démonstration exigible des 180°, médiatrices et hauteurs',
      duration: '3h30 d’étude',
      prerequisites: [
        'Angles (aigu, droit, obtus, plat) et médiatrice (6e-4)',
        'Aire d’un triangle et droites parallèles'
      ],
      objectives: [
        'Vérifier la constructibilité d’un triangle et l’alignement de trois points grâce à l’inégalité triangulaire',
        'Reconnaître et exploiter les angles opposés par le sommet, alternes-internes et correspondants',
        'Connaître et savoir rédiger intégralement la démonstration de la somme des angles d’un triangle ($180^\\circ$)',
        'Construire et utiliser le cercle circonscrit (médiatrices) et les hauteurs d’un triangle'
      ],
      agregIntro:
        'Ce chapitre renferme l’une des plus célèbres démonstrations de toute l’histoire des mathématiques — la preuve due à Euclide que la somme des angles d’un triangle vaut exactement $180^\\circ$. Maîtriser cette démonstration exigible, c’est comprendre comment l’axiome des parallèles gouverne toute la géométrie plane.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Inégalité triangulaire',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Inégalité triangulaire',
              badge: 'Exigible',
              content:
                'Pour tous points $A, B, C$ du plan :\n$$AB \\le AC + CB$$\n- **Inégalité stricte** ($AB < AC + CB$) : les trois points forment un véritable triangle non aplati.\n- **Cas d’égalité** ($AB = AC + CB$) : le point $C$ appartient au **segment $[AB]$** (les points $A, C, B$ sont alignés dans cet ordre).'
            },
            {
              type: 'method',
              title: 'Méthode — Tester rapidement si trois longueurs forment un triangle',
              steps: [
                'Repérer la **plus grande** des trois longueurs.',
                'Calculer la somme des **deux autres** longueurs.',
                'Si $\\text{plus grande longueur} < \\text{somme des deux autres}$, le triangle est constructible ; en cas d’égalité, les points sont alignés ; sinon, la construction est impossible.'
              ]
            },
            {
              type: 'example',
              title: 'Exemple résolu — Test de constructibilité',
              statement:
                'Peut-on construire un triangle $EFG$ tel que $EF = 9\\text{ cm}$, $FG = 4{,}5\\text{ cm}$ et $EG = 4{,}2\\text{ cm}$ ?',
              solution:
                'La plus grande longueur est $EF = 9\\text{ cm}$.\nLa somme des deux autres longueurs vaut :\n$$FG + EG = 4{,}5 + 4{,}2 = 8{,}7\\text{ cm}$$\nComme $EF > FG + EG$ ($9 > 8{,}7$), l’inégalité triangulaire n’est pas respectée : le triangle $EFG$ n’est **pas constructible**.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Angles, parallélisme et somme des angles d’un triangle',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Angles opposés par le sommet, alternes-internes et correspondants',
              content:
                '1. Deux angles **opposés par le sommet** ont toujours la **même mesure**.\n2. Soient deux droites $(d_1)$ et $(d_2)$ coupées par une sécante $(\\Delta)$ :\n   - **Sens direct** : Si $(d_1) \\parallel (d_2)$, alors deux angles **alternes-internes** (ou deux angles **correspondants**) ont la **même mesure**.\n   - **Sens réciproque** : Si deux angles alternes-internes (ou deux angles correspondants) ont la même mesure, alors **$(d_1) \\parallel (d_2)$**.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Somme des mesures des angles d’un triangle',
              badge: 'Exigible',
              content:
                'Dans tout triangle $ABC$, la somme des mesures des trois angles vaut **$180^\\circ$** :\n$$\\widehat{ABC} + \\widehat{BCA} + \\widehat{CAB} = 180^\\circ$$'
            },
            {
              type: 'svg',
              title: 'Figure — Démonstration de la somme des angles d’un triangle',
              caption: 'En traçant la parallèle $(xy)$ à $(BC)$ passant par $A$, les angles alternes-internes reportent $\\widehat{B}$ et $\\widehat{C}$ de part et d’autre de $\\widehat{A}$ pour former un angle plat de $180^\\circ$.',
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
              title: 'Démonstration exigible — Somme des angles d’un triangle',
              exigible: true,
              content:
                'Soit $ABC$ un triangle quelconque. Traçons la droite $(xy)$ passant par le sommet $A$ et **parallèle** à la droite $(BC)$ (avec $x$ du côté de $B$ et $y$ du côté de $C$).\n\n1. Les droites parallèles $(xy)$ et $(BC)$ sont coupées par la sécante $(AB)$ : les angles $\\widehat{xAB}$ et $\\widehat{ABC}$ sont **alternes-internes**, donc :\n$$\\widehat{xAB} = \\widehat{ABC}$$\n2. De même, les droites parallèles $(xy)$ et $(BC)$ sont coupées par la sécante $(AC)$ : les angles $\\widehat{yAC}$ et $\\widehat{ACB}$ sont **alternes-internes**, donc :\n$$\\widehat{yAC} = \\widehat{ACB}$$\n3. Or, les points $x, A, y$ étant alignés dans cet ordre, l’angle $\\widehat{xAy}$ est un **angle plat**, de mesure $180^\\circ$ :\n$$\\widehat{xAB} + \\widehat{BAC} + \\widehat{yAC} = 180^\\circ$$\n4. En remplaçant $\\widehat{xAB}$ par $\\widehat{ABC}$ et $\\widehat{yAC}$ par $\\widehat{ACB}$, on conclut :\n$$\\widehat{ABC} + \\widehat{BAC} + \\widehat{ACB} = 180^\\circ$$'
            },
            {
              type: 'property',
              title: 'Conséquences — Triangles particuliers',
              content:
                '- **Triangle rectangle** : les deux angles aigus sont **complémentaires** (leur somme vaut $90^\\circ$).\n- **Triangle isocèle** en $A$ : les deux angles à la base ont la même mesure ($\\widehat{B} = \\widehat{C}$), et réciproquement.\n- **Triangle équilatéral** : les trois angles mesurent exactement $\\dfrac{180^\\circ}{3} = 60^\\circ$, et réciproquement.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Droites remarquables : médiatrices et hauteurs',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Médiatrices et cercle circonscrit à un triangle',
              badge: 'Fondamental',
              content:
                'Les **trois médiatrices** des côtés d’un triangle $ABC$ sont **concourantes** en un même point $O$, appelé **centre du cercle circonscrit** au triangle $ABC$. Ce cercle passe par les trois sommets $A, B, C$ ($OA = OB = OC$).'
            },
            {
              type: 'proof',
              title: 'Démonstration — Concours des trois médiatrices',
              exigible: false,
              content:
                'Soit $O$ le point d’intersection des médiatrices de $[AB]$ et de $[BC]$ (qui sont sécantes car $A, B, C$ ne sont pas alignés).\n- Comme $O$ appartient à la médiatrice de $[AB]$, on a $OA = OB$.\n- Comme $O$ appartient à la médiatrice de $[BC]$, on a $OB = OC$.\n- Par transitivité, $OA = OC$. D’après la réciproque de la propriété d’équidistance, $O$ appartient donc aussi à la **médiatrice de $[AC]$** ! Les trois médiatrices sont bien concourantes en $O$, et $OA = OB = OC$.'
            },
            {
              type: 'definition',
              title: 'Définition — Hauteur d’un triangle et calcul d’aire',
              content:
                'Dans un triangle, une **hauteur** est une droite passant par un sommet et **perpendiculaire au côté opposé** (ou à son prolongement lorsque le triangle possède un angle obtus). L’aire du triangle vaut :\n$$\\mathcal{A}_{ABC} = \\frac{\\text{côté} \\times \\text{hauteur relative}}{2}$$'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Confondre médiatrice et hauteur',
              content:
                'La **médiatrice** passe par le **milieu** du côté (et en général pas par le sommet opposé). La **hauteur** passe par le **sommet opposé** (et en général pas par le milieu). Elles ne coïncident que dans le cas particulier d’un triangle isocèle (pour la base) ou équilatéral.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — Et sur une sphère ?',
              content:
                'La démonstration de $\\widehat{A}+\\widehat{B}+\\widehat{C} = 180^\\circ$ utilise de manière cruciale l’**unicité de la parallèle** à $(BC)$ passant par $A$ (5e postulat d’Euclide). En géométrie **sphérique** (sur le globe terrestre, où les « droites » sont les grands cercles comme l’équateur et les méridiens), il n’existe pas de parallèles et la somme des angles d’un triangle est toujours **strictement supérieure** à $180^\\circ$ (un triangle formé par le pôle Nord et deux points sur l’équateur à $90^\\circ$ d’écart possède trois angles droits : somme $= 270^\\circ$ !).'
            }
          ]
        }
      ],
      summary: [
        'Inégalité triangulaire : $AB \\le AC + CB$, avec égalité ssi $C \\in [AB]$.',
        'Si deux droites sont parallèles, les angles alternes-internes et correspondants sont égaux (et réciproquement).',
        'Somme des angles d’un triangle : $\\widehat{A} + \\widehat{B} + \\widehat{C} = 180^\\circ$ (démonstration exigible par la parallèle !).',
        'Les trois médiatrices sont concourantes au centre du cercle circonscrit ($OA = OB = OC$).',
        'Hauteur : passe par un sommet et est perpendiculaire au côté opposé ; $\\mathcal{A} = \\dfrac{b \\times h}{2}$.'
      ]
    },

    {
      id: '5e-6',
      level: '5e',
      number: 6,
      title: 'Proportionnalité, ratios, statistiques et solides (prismes et cylindres)',
      subtitle: 'Partage en ratio, durées sexagésimales, fréquences, moyenne pondérée et volumes de révolution',
      duration: '3h d’étude',
      prerequisites: [
        'Proportionnalité et pourcentages (6e-3)',
        'Aire du triangle, du disque et volume du pavé droit (6e-5)'
      ],
      objectives: [
        'Résoudre des problèmes de proportionnalité incluant des ratios et des conversions de durées',
        'Calculer des effectifs, des fréquences et une moyenne simple ou pondérée',
        'Représenter une série statistique par un diagramme en bâtons ou un diagramme circulaire',
        'Calculer l’aire latérale et le volume exact et approché d’un prisme droit et d’un cylindre de révolution'
      ],
      agregIntro:
        'Ce dernier chapitre de 5e réunit trois compétences majeures du Brevet : les **ratios** (très prisés dans les sujets concrets du DNB), les bases de la **statistique descriptive** et la formule unifiée du volume des solides droits ($\\mathcal{V} = \\mathcal{A}_{\\text{base}} \\times h$).',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Ratios et conversions de durées',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Partage selon un ratio',
              content:
                'On dit que deux nombres positifs $x$ et $y$ sont dans le **ratio** $a : b$ (lire « $a$ pour $b$ ») lorsque :\n$$\\frac{x}{a} = \\frac{y}{b}$$\nCela signifie que la quantité totale est partagée en **$a + b$ parts égales** : $x$ reçoit $a$ parts et $y$ reçoit $b$ parts. La définition s’étend naturellement à trois grandeurs dans le ratio $a : b : c$ ($\\frac{x}{a} = \\frac{y}{b} = \\frac{z}{c}$).'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Partage en ratio et conversion de durée',
              statement:
                '1. On prépare $750\\text{ mL}$ de vinaigrette en mélangeant huile et vinaigre dans le ratio $3 : 2$. Quels volumes d’huile et de vinaigre faut-il ?\n2. Convertir $2\\text{ h }24\\text{ min}$ en heures décimales, puis $1{,}75\\text{ h}$ en heures et minutes.',
              solution:
                '1. Le nombre total de parts égales est $3 + 2 = 5$.\nUne part représente $750 \\div 5 = 150\\text{ mL}$.\n- Volume d’huile ($3$ parts) : $3 \\times 150 = 450\\text{ mL}$.\n- Volume de vinaigre ($2$ parts) : $2 \\times 150 = 300\\text{ mL}$.\n*(Vérification : $450 + 300 = 750\\text{ mL}$ et $\\dfrac{450}{300} = \\dfrac{3}{2}$.)*\n\n2. Comme $1\\text{ h} = 60\\text{ min}$ :\n- $24\\text{ min} = \\dfrac{24}{60}\\text{ h} = 0{,}4\\text{ h}$, donc $2\\text{ h }24\\text{ min} = 2{,}4\\text{ h}$.\n- $0{,}75\\text{ h} = 0{,}75 \\times 60\\text{ min} = 45\\text{ min}$, donc $1{,}75\\text{ h} = 1\\text{ h }45\\text{ min}$.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — La base 60 des durées !',
              content:
                '$1\\text{ h }30\\text{ min}$ vaut **$1{,}5\\text{ h}$** et surtout pas $1{,}3\\text{ h}$ ! Les minutes se comptent sur $60$ et non sur $100$. Pour passer des minutes aux heures décimales, on **divise par $60$** ; pour l’inverse, on **multiplie par $60$**.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Statistiques : fréquences, diagrammes et moyenne pondérée',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Effectif, fréquence et moyenne pondérée',
              content:
                'Pour une série statistique d’**effectif total** $N$ comportant des valeurs $x_1, x_2, \\dots, x_p$ d’effectifs respectifs $n_1, n_2, \\dots, n_p$ (avec $n_1 + n_2 + \\dots + n_p = N$) :\n- La **fréquence** d’une valeur $x_i$ est le quotient $f_i = \\dfrac{n_i}{N}$ (compris entre $0$ et $1$, ou exprimé en pourcentage en multipliant par $100$). La somme de toutes les fréquences vaut toujours **$1$** (ou $100\\%$).\n- La **moyenne pondérée** est :\n$$\\bar{x} = \\frac{n_1 x_1 + n_2 x_2 + \\dots + n_p x_p}{N} = f_1 x_1 + f_2 x_2 + \\dots + f_p x_p$$\nDans un **diagramme circulaire**, l’angle au centre associé à chaque catégorie est proportionnel à son effectif : $\\alpha_i = 360^\\circ \\times f_i$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Moyenne pondérée et diagramme circulaire',
              statement:
                'Voici la répartition des notes d’une classe de $25$ élèves à un devoir :\n- Note $10$ : $4$ élèves ; Note $12$ : $8$ élèves ; Note $15$ : $9$ élèves ; Note $18$ : $4$ élèves.\nCalculer la moyenne de la classe et l’angle au centre représentant la note $15$ dans un diagramme circulaire.',
              solution:
                'Vérifions l’effectif total : $N = 4 + 8 + 9 + 4 = 25$.\n- **Moyenne pondérée** :\n$$\\bar{x} = \\frac{4 \\times 10 + 8 \\times 12 + 9 \\times 15 + 4 \\times 18}{25} = \\frac{40 + 96 + 135 + 72}{25} = \\frac{343}{25} = 13{,}72$$\n- **Angle pour la note $15$** : la fréquence vaut $f = \\dfrac{9}{25} = 0{,}36$ (soit $36\\%$), d’où un angle de :\n$$\\alpha = 0{,}36 \\times 360^\\circ = 129{,}6^\\circ$$'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Prismes droits et cylindres de révolution',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Prisme droit et cylindre de révolution',
              content:
                '- Un **prisme droit** est un solide possédant deux **bases** polygonales parallèles et superposables, reliées par des faces latérales rectangulaires perpendiculaires aux bases.\n- Un **cylindre de révolution** est engendré par la rotation d’un rectangle autour de l’un de ses côtés : ses deux bases sont deux disques parallèles de même rayon $R$, et sa surface latérale dépliée est un rectangle de dimensions $2\\pi R$ (périmètre de la base) et $h$ (hauteur).'
            },
            {
              type: 'theorem',
              title: 'Propriété — Formule unifiée des volumes droits',
              badge: 'Exigible',
              content:
                'Le volume d’un prisme droit ou d’un cylindre de révolution de hauteur $h$ est égal au produit de l’**aire d’une base** par la **hauteur** :\n$$\\mathcal{V} = \\mathcal{A}_{\\text{base}} \\times h$$\nEn particulier, pour un **cylindre de révolution** de rayon $R$ et de hauteur $h$ :\n$$\\mathcal{V}_{\\text{cylindre}} = \\pi R^2 h \\qquad ; \\qquad \\mathcal{A}_{\\text{latérale}} = 2\\pi R h$$'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Contenance d’une citerne cylindrique',
              statement:
                'Une citerne cylindrique a un diamètre de $1{,}2\\text{ m}$ et une hauteur de $2{,}5\\text{ m}$. Calculer sa contenance exacte en $\\text{m}^3$, puis arrondie au litre près.',
              solution:
                'Attention : le **rayon** est la moitié du diamètre, donc $R = \\dfrac{1{,}2}{2} = 0{,}6\\text{ m}$.\n$$\\mathcal{V} = \\pi \\times R^2 \\times h = \\pi \\times 0{,}6^2 \\times 2{,}5 = \\pi \\times 0{,}36 \\times 2{,}5 = 0{,}9\\pi\\text{ m}^3$$\nValeur approchée : $0{,}9\\pi \\approx 2{,}8274\\text{ m}^3$.\nComme $1\\text{ m}^3 = 1\\,000\\text{ L}$, la citerne contient environ **$2\\,827\\text{ L}$**.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — Un garde-fou pour la moyenne et pour le rayon',
              content:
                'Deux réflexes anti-erreur de majorant :\n1. Une moyenne est **toujours** comprise entre la plus petite et la plus grande valeur de la série ($10 \\le 13{,}72 \\le 18$) : si vous trouvez $25$, vous avez oublié de diviser par l’effectif total !\n2. Dans un exercice sur un cylindre ou un disque, **surlignez** immédiatement si l’énoncé donne le **rayon** ou le **diamètre** : 40\\% des erreurs au Brevet proviennent d’un diamètre injecté à la place du rayon dans $\\pi R^2 h$.'
            }
          ]
        }
      ],
      summary: [
        'Ratio $a : b$ : on partage en $a + b$ parts égales ($\\dfrac{x}{a} = \\dfrac{y}{b}$).',
        'Durées : $1\\text{ h} = 60\\text{ min}$ (diviser par $60$ pour passer en heures décimales).',
        'Fréquence $f_i = \\dfrac{n_i}{N}$ ($\\sum f_i = 1$) ; moyenne pondérée $\\bar{x} = \\dfrac{\\sum n_i x_i}{N}$ ; angle circulaire $= 360^\\circ \\times f_i$.',
        'Prisme droit et cylindre : $\\mathcal{V} = \\mathcal{A}_{\\text{base}} \\times h$, d’où $\\mathcal{V}_{\\text{cylindre}} = \\pi R^2 h$.'
      ]
    }
  );
})();
