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
    // SIXIÈME (6e) — 18 nouveaux exercices (6e-1 à 6e-5)
    // =========================================================================

    // --- Chapitre 6e-1 (4 exercices : ex-6e-1-3 à ex-6e-1-6) ---
    {
      id: 'ex-6e-1-3',
      level: '6e',
      chapterId: '6e-1',
      title: 'Calculs astucieux avec les décimaux, ordre et encadrements',
      difficulty: 1,
      duration: '12 min',
      tags: ['Décimaux', 'Calcul astucieux', 'Encadrement'],
      statement:
        '1. Calculer astucieusement sans calculatrice en faisant apparaître les regroupements utilisés :\n' +
        '- $A = 4{,}7 + 18{,}35 + 5{,}3 + 1{,}65$\n' +
        '- $B = 25 \\times 7{,}8 \\times 4$\n' +
        '- $C = 12{,}5 \\times 3{,}4 \\times 8$\n' +
        '- $D = 0{,}25 \\times 19 \\times 4 \\times 0{,}5 \\times 2$\n\n' +
        '2. Ranger dans l’ordre croissant les nombres décimaux suivants :\n' +
        '$$\n' +
        '7{,}4\\;;\\quad 7{,}38\\;;\\quad 7{,}045\\;;\\quad 7{,}402\\;;\\quad 7{,}399\\;;\\quad 7{,}40.\n' +
        '$$\n\n' +
        '3. On considère le nombre $x = 13{,}648$.\n' +
        'a) Encadrer $x$ au centième près (entre deux décimaux consécutifs à deux chiffres après la virgule).\n' +
        'b) Donner la troncature au dixième de $x$, puis son arrondi au dixième et son arrondi au centième.',
      hints: [
        'L’addition et la multiplication étant commutatives et associatives, regrouper les nombres qui fabriquent des dizaines ou des centaines : $25 \\times 4 = 100$, $12{,}5 \\times 8 = 100$, $0{,}25 \\times 4 = 1$, $0{,}5 \\times 2 = 1$.',
        'Pour comparer des décimaux qui ont la même partie entière, comparer chiffre par chiffre à partir des dixièmes — ou compléter par des zéros inutiles pour avoir trois chiffres après la virgule ($7{,}4 = 7{,}400$).'
      ],
      solution:
        '**1. Calculs astucieux par regroupement**\n\n' +
        '- Pour $A$, on regroupe les décimaux qui complètent à des entiers :\n' +
        '$$\n' +
        'A = (4{,}7 + 5{,}3) + (18{,}35 + 1{,}65) = 10 + 20 = 30.\n' +
        '$$\n' +
        '- Pour $B$, on utilise $25 \\times 4 = 100$ :\n' +
        '$$\n' +
        'B = (25 \\times 4) \\times 7{,}8 = 100 \\times 7{,}8 = 780.\n' +
        '$$\n' +
        '- Pour $C$, on utilise $12{,}5 \\times 8 = 100$ :\n' +
        '$$\n' +
        'C = (12{,}5 \\times 8) \\times 3{,}4 = 100 \\times 3{,}4 = 340.\n' +
        '$$\n' +
        '- Pour $D$, on associe $0{,}25 \\times 4 = 1$ et $0{,}5 \\times 2 = 1$ :\n' +
        '$$\n' +
        'D = (0{,}25 \\times 4) \\times (0{,}5 \\times 2) \\times 19 = 1 \\times 1 \\times 19 = 19.\n' +
        '$$\n\n' +
        '**2. Rangement dans l’ordre croissant**\n\n' +
        'Écrivons chaque nombre avec trois chiffres après la virgule : $7{,}400$ ; $7{,}380$ ; $7{,}045$ ; $7{,}402$ ; $7{,}399$ ; $7{,}400$.\n' +
        'On remarque que $7{,}4 = 7{,}40$ (zéro inutile). On obtient donc :\n' +
        '$$\n' +
        '7{,}045 < 7{,}38 < 7{,}399 < 7{,}4 = 7{,}40 < 7{,}402.\n' +
        '$$\n\n' +
        '**3. Encadrement, troncature et arrondis de $x = 13{,}648$**\n\n' +
        'a) Encadrement au centième près :\n' +
        '$$\n' +
        '13{,}64 < 13{,}648 < 13{,}65.\n' +
        '$$\n' +
        'b) - **Troncature au dixième** (on coupe après les dixièmes) : **$13{,}6$**.\n' +
        '- **Arrondi au dixième** : le chiffre des centièmes est $4 < 5$, donc l’arrondi au dixième vaut **$13{,}6$**.\n' +
        '- **Arrondi au centième** : le chiffre des millièmes est $8 \\ge 5$, donc on arrondit par excès à **$13{,}65$**.',
      agregNote:
        'Un piège classique consiste à arrondir « en cascade » ($13{,}648 \\to 13{,}65 \\to 13{,}7$) : c’est **faux** ! Pour arrondir $13{,}648$ au dixième, on regarde directement le nombre exact : $13{,}648$ est plus proche de $13{,}600$ (écart $0{,}048$) que de $13{,}700$ (écart $0{,}052$).'
    },
    {
      id: 'ex-6e-1-4',
      level: '6e',
      chapterId: '6e-1',
      title: 'Critères de divisibilité par $2$, $3$, $4$, $5$, $9$ et $10$',
      difficulty: 2,
      duration: '15 min',
      tags: ['Divisibilité', 'Arithmétique', 'Raisonnement'],
      statement:
        '1. Sans poser de division, déterminer pour chacun des trois entiers $1\\,476$, $2\\,535$ et $8\\,120$ s’il est divisible par $2$, par $3$, par $4$, par $5$, par $9$ et par $10$. Justifier brièvement chaque réponse.\n\n' +
        '2. On considère un nombre entier à quatre chiffres qui s’écrit $4\\,5a2$, où $a$ désigne le chiffre inconnu des dizaines (compris entre $0$ et $9$).\n' +
        'a) Quelles sont toutes les valeurs possibles de $a$ pour que $4\\,5a2$ soit divisible par $3$ ?\n' +
        'b) Quelles valeurs de $a$ rendent $4\\,5a2$ divisible par $9$ ?\n' +
        'c) Quelles valeurs de $a$ rendent $4\\,5a2$ divisible **à la fois par $4$ et par $9$** ?\n\n' +
        '3. Un cadenas possède un code à trois chiffres compris entre $400$ et $499$. On sait que ce code est divisible par $5$, divisible par $9$, mais **pas** divisible par $2$, et que son chiffre des dizaines est pair. Quel est ce code ?',
      hints: [
        'Rappeler les critères : divisibilité par $4$ $\\to$ regarder le nombre formé par les **deux derniers chiffres** ; divisibilité par $3$ ou $9$ $\\to$ calculer la **somme des chiffres**.',
        'Pour le cadenas, un nombre divisible par $5$ mais non divisible par $2$ se termine obligatoirement par $5$ !'
      ],
      solution:
        '**1. Étude des trois entiers**\n\n' +
        '- **$1\\,476$** : chiffre des unités $6$ (pair, ni $0$ ni $5$), deux derniers chiffres $76 = 4 \\times 19$, somme des chiffres $1 + 4 + 7 + 6 = 18 = 9 \\times 2$.\n' +
        '  Il est donc divisible par **$2$, $3$, $4$ et $9$** (et non par $5$ ni $10$).\n' +
        '- **$2\\,535$** : chiffre des unités $5$ (impair), somme des chiffres $2 + 5 + 3 + 5 = 15 = 3 \\times 5$ (non multiple de $9$).\n' +
        '  Il est donc divisible par **$3$ et $5$** uniquement.\n' +
        '- **$8\\,120$** : chiffre des unités $0$, deux derniers chiffres $20 = 4 \\times 5$, somme des chiffres $8 + 1 + 2 + 0 = 11$ (ni multiple de $3$, ni de $9$).\n' +
        '  Il est donc divisible par **$2$, $4$, $5$ et $10$**.\n\n' +
        '**2. Recherche du chiffre $a$ dans $4\\,5a2$**\n\n' +
        'La somme des chiffres de $4\\,5a2$ vaut $4 + 5 + a + 2 = 11 + a$, avec $0 \\le a \\le 9$, donc $11 \\le 11 + a \\le 20$.\n' +
        'a) *Divisible par $3$ :* les multiples de $3$ compris entre $11$ et $20$ sont $12$, $15$ et $18$.\n' +
        'On obtient $a = 1$, $a = 4$ ou $a = 7$ (nombres $4\\,512$, $4\\,542$ et $4\\,572$).\n' +
        'b) *Divisible par $9$ :* l’unique multiple de $9$ entre $11$ et $20$ est $18$, ce qui donne **$a = 7$** (nombre $4\\,572$).\n' +
        'c) *Divisible par $4$ et par $9$ :* le seul candidat divisible par $9$ est $4\\,572$. Vérifions la divisibilité par $4$ sur ses deux derniers chiffres : $72 = 4 \\times 18$, donc $4\\,572$ est bien divisible par $4$ ! L’unique solution est **$a = 7$**.\n\n' +
        '**3. Code du cadenas**\n\n' +
        '- Le code est compris entre $400$ et $499$, donc son chiffre des centaines est $4$.\n' +
        '- Divisible par $5$ (termine par $0$ ou $5$) mais pas par $2$ (impair) : son chiffre des unités est obligatoirement **$5$**.\n' +
        '- Le code s’écrit donc $4d5$. La somme de ses chiffres vaut $4 + d + 5 = 9 + d$. Pour qu’il soit divisible par $9$, comme $0 \\le d \\le 9$, il faut $9 + d = 9$ ou $9 + d = 18$, soit $d = 0$ ou $d = 9$.\n' +
        '- Or le chiffre des dizaines $d$ est **pair** : on élimine $9$ et on retient $d = 0$.\n' +
        'Le code du cadenas est donc **$405$** *(vérification : $405 = 5 \\times 81 = 9 \\times 45$, impair, dizaines $0$ pair)*.',
      agregNote:
        'N’oubliez jamais que **$0$ est un chiffre pair** (car $0 = 2 \\times 0$) ! Beaucoup d’élèves oublient $d = 0$ dans la question 3 et pensent à tort que le problème n’a pas de solution.'
    },
    {
      id: 'ex-6e-1-5',
      level: '6e',
      chapterId: '6e-1',
      title: 'Division euclidienne, cycles et problèmes de calendrier',
      difficulty: 3,
      duration: '18 min',
      tags: ['Division euclidienne', 'Cycles', 'Calendrier'],
      statement:
        '1. Une année non bissextile compte $365$ jours et débute un jeudi ($1^{\\text{er}}$ janvier = jour n°$1$).\n' +
        'a) Quel jour de la semaine tombe le $100^{\\text{e}}$ jour de cette année ?\n' +
        'b) Quel jour de la semaine tombe le $31$ décembre de cette même année (jour n°$365$) ? En déduire le jour du $1^{\\text{er}}$ janvier de l’année suivante.\n\n' +
        '2. Une guirlande lumineuse comporte $200$ ampoules numérotées de $1$ à $200$ qui répètent indéfiniment le cycle de $6$ couleurs dans l’ordre :\n' +
        '$$\n' +
        '\\text{1 : Rouge} \\;\\to\\; \\text{2 : Bleu} \\;\\to\\; \\text{3 : Vert} \\;\\to\\; \\text{4 : Jaune} \\;\\to\\; \\text{5 : Blanc} \\;\\to\\; \\text{6 : Violet}.\n' +
        '$$\n' +
        'a) Quelle est la couleur de la $200^{\\text{e}}$ ampoule ?\n' +
        'b) Combien y a-t-il au total d’ampoules vertes sur cette guirlande ?\n\n' +
        '3. Dans une division euclidienne par $13$, le quotient vaut $17$ et le reste est le plus grand possible. Quel est le dividende ?',
      hints: [
        'Attention au piège du calendrier : pour aller du jour n°$1$ au jour n°$100$, il s’écoule **$99$ jours** (et non $100$ !). Effectuer la division euclidienne de $99$ par $7$.',
        'Pour la guirlande, poser la division euclidienne de $200$ par $6$ : le quotient donne le nombre de cycles complets de $6$ couleurs, et le reste indique la position dans le cycle incomplet.'
      ],
      solution:
        '**1. Problème du calendrier**\n\n' +
        'Les jours de la semaine se répètent de façon périodique tous les $7$ jours.\n' +
        'a) Pour passer du jour n°$1$ (jeudi) au jour n°$100$, on avance de $100 - 1 = 99$ jours.\n' +
        'Effectuons la division euclidienne de $99$ par $7$ :\n' +
        '$$\n' +
        '99 = 7 \\times 14 + 1 \\qquad (0 \\le 1 < 7).\n' +
        '$$\n' +
        'Au bout de $14$ semaines complètes ($98$ jours), on retrouve un jeudi ; $1$ jour plus tard, on est un **vendredi**.\n' +
        'Le $100^{\\text{e}}$ jour de l’année est donc un **vendredi**.\n\n' +
        'b) Pour aller du jour n°$1$ au jour n°$365$, on avance de $365 - 1 = 364$ jours. Or :\n' +
        '$$\n' +
        '364 = 7 \\times 52 + 0.\n' +
        '$$\n' +
        'Il s’écoule exactement $52$ semaines complètes : le $31$ décembre est donc lui aussi un **jeudi** !\n' +
        'Par conséquent, le $1^{\\text{er}}$ janvier de l’année suivante tombe le lendemain, c’est-à-dire un **vendredi**.\n\n' +
        '**2. Guirlande lumineuse de $200$ ampoules**\n\n' +
        'Effectuons la division euclidienne de $200$ par $6$ :\n' +
        '$$\n' +
        '200 = 6 \\times 33 + 2 \\qquad (0 \\le 2 < 6).\n' +
        '$$\n' +
        'a) La guirlande contient $33$ cycles complets de $6$ couleurs (soit $198$ ampoules), puis $2$ ampoules supplémentaires : la $199^{\\text{e}}$ est Rouge et la $200^{\\text{e}}$ est **Bleue**.\n' +
        'b) Chaque cycle complet contient $1$ ampoule verte (en $3^{\\text{e}}$ position). Les $2$ dernières ampoules étant Rouge et Bleue (positions $1$ et $2$), le cycle incomplet ne contient pas d’ampoule verte.\n' +
        'Il y a donc exactement **$33$ ampoules vertes**.\n\n' +
        '**3. Reconstitution du dividende**\n\n' +
        'Dans une division euclidienne par $d = 13$, le reste $r$ vérifie strictement $0 \\le r < 13$. Le plus grand reste possible est donc $r = 12$.\n' +
        'Avec $q = 17$, le dividende vaut :\n' +
        '$$\n' +
        'D = d \\times q + r = 13 \\times 17 + 12 = 221 + 12 = 233.\n' +
        '$$',
      agregNote:
        'Ce raisonnement par reste dans la division euclidienne est la porte d’entrée directe vers les **congruences** ($a \\equiv r \\pmod{n}$) étudiées en Terminale Maths Expertes — et explique pourquoi nos dates d’anniversaire se décalent d’un jour chaque année ordinaire ($365 = 7 \\times 52 + 1$) et de deux jours lors d’une année bissextile !'
    },
    {
      id: 'ex-6e-1-6',
      level: '6e',
      chapterId: '6e-1',
      title: 'Numération décimale de position et cryptarithme (Défi Majorant)',
      difficulty: 4,
      duration: '22 min',
      tags: ['Défi', 'Numération', 'Cryptarithme'],
      statement:
        '1. **Énigme de numération :** Un nombre entier $N$ à trois chiffres vérifie simultanément les trois propriétés suivantes :\n' +
        '- son chiffre des centaines est le double de son chiffre des unités ;\n' +
        '- son chiffre des dizaines est égal à la somme de son chiffre des centaines et de son chiffre des unités ;\n' +
        '- la somme de ses trois chiffres vaut $18$.\n' +
        'Déterminer l’unique entier $N$ possible en rédigeant votre raisonnement.\n\n' +
        '2. **Cryptarithme :** Dans l’addition posée ci-dessous, chaque lettre $A$, $B$ et $C$ remplace un chiffre différent compris entre $1$ et $9$ :\n' +
        '$$\n' +
        '\\begin{array}{cccc}\n' +
        ' & & A & B \\\\\n' +
        '+ & & B & A \\\\\n' +
        '\\hline\n' +
        ' & C & B & C\n' +
        '\\end{array}\n' +
        '$$\n' +
        'Déterminer rigoureusement la valeur de $C$, puis celles de $B$ et de $A$, sans tâtonner au hasard.\n\n' +
        '3. **Comptage de chiffres :** On écrit à la suite tous les nombres entiers de $1$ à $200$. Combien de fois écrit-on le chiffre $7$ au total ?',
      hints: [
        'Pour la question 1, exprimer les trois chiffres comme des multiples du chiffre des unités : si les unités représentent $1$ part, les centaines représentent $2$ parts et les dizaines $3$ parts.',
        'Pour le cryptarithme, la somme de deux nombres à deux chiffres est toujours strictement inférieure à $200$ : que vaut donc forcément le chiffre des centaines $C$ ?'
      ],
      solution:
        '**1. Détermination de l’entier $N$**\n\n' +
        'Notons $u$ le chiffre des unités de $N$.\n' +
        '- Le chiffre des centaines vaut le double de $u$, soit $2$ parts.\n' +
        '- Le chiffre des dizaines vaut la somme des centaines et des unités, soit $2 + 1 = 3$ parts.\n' +
        '- La somme des trois chiffres représente donc $2 + 3 + 1 = 6$ parts égales, et elle vaut $18$.\n' +
        'On en déduit la valeur d’une part : $u = 18 \\div 6 = 3$.\n' +
        'D’où le chiffre des centaines $2 \\times 3 = 6$ et le chiffre des dizaines $3 \\times 3 = 9$ (tous compris entre $0$ et $9$).\n' +
        'L’unique nombre entier solution est **$N = 693$** *(vérification : $6 = 2 \\times 3$, $9 = 6 + 3$ et $6 + 9 + 3 = 18$)*.\n\n' +
        '**2. Résolution déductive du cryptarithme**\n\n' +
        '- *Étape 1 (chiffre $C$) :* chaque nombre à deux chiffres est inférieur ou égal à $99$, donc leur somme est inférieure ou égale à $99 + 99 = 198 < 200$. Comme la somme possède trois chiffres, le chiffre des centaines est obligatoirement **$C = 1$**.\n' +
        '- *Étape 2 (colonne des unités) :* la somme $B + A$ doit se terminer par le chiffre $C = 1$. Or $A$ et $B$ sont des chiffres compris entre $1$ et $9$, donc $2 \\le A + B \\le 18$. La seule somme se terminant par $1$ dans cet intervalle est donc :\n' +
        '$$\n' +
        'A + B = 11.\n' +
        '$$\n' +
        'On pose $1$ aux unités et on retient $1$ pour la colonne des dizaines.\n' +
        '- *Étape 3 (colonne des dizaines) :* on calcule $A + B + 1\\text{ (retenue)} = 11 + 1 = 12$. On pose donc $2$ aux dizaines et on retient $1$ aux centaines (ce qui confirme $C = 1$). On obtient ainsi **$B = 2$**.\n' +
        '- *Étape 4 (chiffre $A$) :* puisque $A + B = 11$ et $B = 2$, il vient **$A = 9$**.\n' +
        '- *Vérification :* $92 + 29 = 121$, avec $A = 9$, $B = 2$, $C = 1$ tous distincts et non nuls.\n\n' +
        '**3. Nombre d’apparitions du chiffre $7$ de $1$ à $200$**\n\n' +
        'Comptons méthodiquement position par position (ce qui évite d’oublier que $77$ et $177$ contiennent **deux** chiffres $7$) :\n' +
        '- *En position des unités :* $7, 17, 27, \\dots, 97$ ($10$ fois), puis $107, 117, \\dots, 197$ ($10$ fois), soit **$20$ apparitions**.\n' +
        '- *En position des dizaines :* de $70$ à $79$ ($10$ fois), puis de $170$ à $179$ ($10$ fois), soit **$20$ apparitions**.\n' +
        '- *En position des centaines :* aucune apparition (car tous les nombres sont $\\le 200$).\n' +
        'Au total, le chiffre $7$ est écrit **$20 + 20 = 40$ fois**.',
      agregNote:
        'Dans la question 3, le piège classique est de compter le *nombre d’entiers contenant un $7$* ($38$ nombres, car on retire le double comptage de $77$ et $177$) au lieu du *nombre de fois qu’on écrit le chiffre $7$* ($40$ fois). Toujours lire chaque mot d’un énoncé de dénombrement !'
    },

    // --- Chapitre 6e-2 (4 exercices : ex-6e-2-3 à ex-6e-2-6) ---
    {
      id: 'ex-6e-2-3',
      level: '6e',
      chapterId: '6e-2',
      title: 'Fractions égales, fractions décimales et écriture décimale',
      difficulty: 1,
      duration: '12 min',
      tags: ['Fractions égales', 'Fraction décimale', 'Simplification'],
      statement:
        '1. Parmi les huit fractions ci-dessous, regrouper ensemble celles qui sont égales (il y a exactement deux familles) :\n' +
        '$$\n' +
        '\\frac{3}{4}\\;;\\quad \\frac{12}{15}\\;;\\quad \\frac{15}{20}\\;;\\quad \\frac{4}{5}\\;;\\quad \\frac{9}{12}\\;;\\quad \\frac{24}{30}\\;;\\quad \\frac{21}{28}\\;;\\quad \\frac{80}{100}.\n' +
        '$$\n\n' +
        '2. Sans poser de division, réécrire chaque fraction sous forme de fraction décimale (de dénominateur $10$, $100$ ou $1\\,000$), puis donner son écriture décimale exacte :\n' +
        '$$\n' +
        '\\frac{3}{5}\\;;\\qquad \\frac{7}{4}\\;;\\qquad \\frac{9}{20}\\;;\\qquad \\frac{11}{25}\\;;\\qquad \\frac{3}{8}.\n' +
        '$$\n\n' +
        '3. La fraction $\\dfrac{2}{3}$ admet-elle une écriture décimale exacte ? Justifier et donner un encadrement de $\\dfrac{2}{3}$ au centième près.',
      hints: [
        'Pour la question 1, simplifier au maximum chaque fraction pour reconnaître sa forme irréductible ($\\dfrac{3}{4}$ ou $\\dfrac{4}{5}$).',
        'Pour transformer un dénominateur en $10$, $100$ ou $1\\,000$, retenir les produits clés : $5 \\times 2 = 10$, $4 \\times 25 = 100$, $20 \\times 5 = 100$ et $8 \\times 125 = 1\\,000$.'
      ],
      solution:
        '**1. Regroupement en deux familles de fractions égales**\n\n' +
        'Simplifions chaque fraction :\n' +
        '- *Famille de $\\dfrac{3}{4}$ :*\n' +
        '$$\n' +
        '\\frac{3}{4} = \\frac{9}{12}\\;(\\div 3) = \\frac{15}{20}\\;(\\div 5) = \\frac{21}{28}\\;(\\div 7).\n' +
        '$$\n' +
        '- *Famille de $\\dfrac{4}{5}$ :*\n' +
        '$$\n' +
        '\\frac{4}{5} = \\frac{12}{15}\\;(\\div 3) = \\frac{24}{30}\\;(\\div 6) = \\frac{80}{100}\\;(\\div 20).\n' +
        '$$\n\n' +
        '**2. Passage aux fractions décimales puis écritures décimales**\n\n' +
        '- $\\dfrac{3}{5} = \\dfrac{3 \\times 2}{5 \\times 2} = \\dfrac{6}{10} = 0{,}6$ ;\n' +
        '- $\\dfrac{7}{4} = \\dfrac{7 \\times 25}{4 \\times 25} = \\dfrac{175}{100} = 1{,}75$ ;\n' +
        '- $\\dfrac{9}{20} = \\dfrac{9 \\times 5}{20 \\times 5} = \\dfrac{45}{100} = 0{,}45$ ;\n' +
        '- $\\dfrac{11}{25} = \\dfrac{11 \\times 4}{25 \\times 4} = \\dfrac{44}{100} = 0{,}44$ ;\n' +
        '- $\\dfrac{3}{8} = \\dfrac{3 \\times 125}{8 \\times 125} = \\dfrac{375}{1\\,000} = 0{,}375$.\n\n' +
        '**3. Cas de la fraction $\\dfrac{2}{3}$**\n\n' +
        'Quand on pose la division décimale de $2$ par $3$, le reste vaut toujours $2$ et la division ne s’arrête jamais : $\\dfrac{2}{3} = 0{,}6666\\dots$\n' +
        'De même, aucune puissance de $10$ ($10, 100, 1\\,000, \\dots$) n’est divisible par $3$ (car la somme de ses chiffres vaut toujours $1$). La fraction $\\dfrac{2}{3}$ n’est donc **pas un nombre décimal**.\n' +
        'Son encadrement au centième près est :\n' +
        '$$\n' +
        '0{,}66 < \\frac{2}{3} < 0{,}67.\n' +
        '$$',
      agregNote:
        'Ne jamais écrire $\\frac{2}{3} = 0{,}67$ ! Le signe « $=$ » est réservé à l’égalité exacte ; dès qu’on arrondit, on écrit $\\frac{2}{3} \\approx 0{,}67$. La fraction $\\frac{2}{3}$ est la **seule** écriture exacte simple de ce nombre.'
    },
    {
      id: 'ex-6e-2-4',
      level: '6e',
      chapterId: '6e-2',
      title: 'Comparaison de fractions à l’unité et décomposition en entier plus fraction',
      difficulty: 2,
      duration: '15 min',
      tags: ['Fractions', 'Comparaison', 'Encadrement'],
      statement:
        '1. Sans effectuer de division, classer les fractions suivantes en trois catégories : strictement inférieures à $1$, égales à $1$, ou strictement supérieures à $1$ :\n' +
        '$$\n' +
        '\\frac{13}{15}\\;;\\quad \\frac{19}{17}\\;;\\quad \\frac{24}{24}\\;;\\quad \\frac{7}{11}\\;;\\quad \\frac{41}{9}\\;;\\quad \\frac{100}{101}.\n' +
        '$$\n\n' +
        '2. À l’aide de la division euclidienne, écrire chacune des fractions suivantes comme la somme d’un nombre entier et d’une fraction strictement inférieure à $1$, puis l’encadrer entre deux entiers consécutifs :\n' +
        '$$\n' +
        '\\frac{17}{5}\\;;\\qquad \\frac{39}{7}\\;;\\qquad \\frac{53}{8}\\;;\\qquad \\frac{100}{9}.\n' +
        '$$\n\n' +
        '3. Sans calculer de quotient décimal, utiliser la décomposition en entier plus fraction pour ranger dans l’ordre croissant les quatre nombres suivants :\n' +
        '$$\n' +
        '\\frac{17}{5}\\;;\\qquad \\frac{19}{6}\\;;\\qquad \\frac{29}{8}\\;;\\qquad 3.\n' +
        '$$',
      hints: [
        'Pour comparer une fraction positive $\\dfrac{a}{b}$ à $1$, comparer simplement son numérateur $a$ et son dénominateur $b$.',
        'Pour la question 3, décomposer chaque fraction sous la forme $3 + \\text{fraction}$, puis comparer les parties fractionnaires à $\\dfrac{1}{2}$ (ou sur le même dénominateur $30$ pour les deux plus petites) !'
      ],
      solution:
        '**1. Comparaison à l’unité**\n\n' +
        '- *Strictement inférieures à $1$* (numérateur $<$ dénominateur) : $\\dfrac{13}{15}$, $\\dfrac{7}{11}$ et $\\dfrac{100}{101}$.\n' +
        '- *Égale à $1$* (numérateur $=$ dénominateur) : $\\dfrac{24}{24} = 1$.\n' +
        '- *Strictement supérieures à $1$* (numérateur $>$ dénominateur) : $\\dfrac{19}{17}$ et $\\dfrac{41}{9}$.\n\n' +
        '**2. Décompositions et encadrements entre deux entiers consécutifs**\n\n' +
        '- $17 = 5 \\times 3 + 2$, donc $\\dfrac{17}{5} = 3 + \\dfrac{2}{5}$ et **$3 < \\dfrac{17}{5} < 4$**.\n' +
        '- $39 = 7 \\times 5 + 4$, donc $\\dfrac{39}{7} = 5 + \\dfrac{4}{7}$ et **$5 < \\dfrac{39}{7} < 6$**.\n' +
        '- $53 = 8 \\times 6 + 5$, donc $\\dfrac{53}{8} = 6 + \\dfrac{5}{8}$ et **$6 < \\dfrac{53}{8} < 7$**.\n' +
        '- $100 = 9 \\times 11 + 1$, donc $\\dfrac{100}{9} = 11 + \\dfrac{1}{9}$ et **$11 < \\dfrac{100}{9} < 12$**.\n\n' +
        '**3. Rangement astucieux sans calcul décimal**\n\n' +
        'Décomposons chaque fraction :\n' +
        '$$\n' +
        '\\frac{17}{5} = 3 + \\frac{2}{5}\\;;\\qquad \\frac{19}{6} = 3 + \\frac{1}{6}\\;;\\qquad \\frac{29}{8} = 3 + \\frac{5}{8}.\n' +
        '$$\n' +
        'Les trois fractions sont strictement supérieures à $3$. Comparons leurs parties fractionnaires :\n' +
        '- $\\dfrac{5}{8} > \\dfrac{4}{8} = \\dfrac{1}{2}$, tandis que $\\dfrac{2}{5} < \\dfrac{1}{2}$ (car $2 < 2{,}5$) et $\\dfrac{1}{6} < \\dfrac{1}{2}$. Donc $\\dfrac{5}{8}$ est la plus grande.\n' +
        '- Entre $\\dfrac{1}{6}$ et $\\dfrac{2}{5}$, mettons au dénominateur $30$ : $\\dfrac{1}{6} = \\dfrac{5}{30}$ et $\\dfrac{2}{5} = \\dfrac{12}{30}$, donc $\\dfrac{1}{6} < \\dfrac{2}{5}$.\n' +
        'On conclut dans l’ordre croissant :\n' +
        '$$\n' +
        '3 < \\frac{19}{6} < \\frac{17}{5} < \\frac{29}{8}.\n' +
        '$$',
      agregNote:
        'La décomposition $\\frac{a}{b} = q + \\frac{r}{b}$ avec $0 \\le r < b$ réunit directement deux chapitres majeurs de 6e : la division euclidienne et les fractions. C’est aussi la meilleure méthode pour placer précisément une fraction sur une demi-droite graduée !'
    },
    {
      id: 'ex-6e-2-5',
      level: '6e',
      chapterId: '6e-2',
      title: 'Problèmes de partage en fractions et fraction du reste',
      difficulty: 3,
      duration: '18 min',
      tags: ['Fractions', 'Partage', 'Fraction du reste'],
      statement:
        'Pour une réception, un pâtissier prépare $180$ macarons répartis en quatre parfums :\n' +
        '- le tiers ($\\dfrac{1}{3}$) des macarons sont au chocolat ;\n' +
        '- le quart ($\\dfrac{1}{4}$) des macarons sont à la pistache ;\n' +
        '- parmi les macarons **restants**, les $\\dfrac{3}{5}$ sont à la framboise ;\n' +
        '- tous les autres macarons sont à la vanille.\n\n' +
        '1. Calculer le nombre de macarons au chocolat, puis le nombre de macarons à la pistache.\n\n' +
        '2. Combien reste-t-il de macarons une fois mis de côté ceux au chocolat et à la pistache ?\n\n' +
        '3. Calculer le nombre de macarons à la framboise, puis le nombre de macarons à la vanille.\n\n' +
        '4. Exprimer le nombre de macarons à la vanille sous forme d’une fraction la plus simple possible du total de $180$ macarons.\n\n' +
        '5. Le pâtissier range les $180$ macarons dans des coffrets contenant chacun $12$ macarons. Combien de coffrets complets remplit-il ?',
      hints: [
        'Lire très attentivement la troisième condition : les $\\dfrac{3}{5}$ s’appliquent aux macarons **restants** (calculés à la question 2), et non aux $180$ macarons de départ !',
        'Pour la question 4, écrire la fraction $\\dfrac{\\text{vanille}}{180}$ puis simplifier d’abord par $10$, puis par $3$.'
      ],
      solution:
        '**1. Macarons au chocolat et à la pistache**\n\n' +
        '- Chocolat : $\\dfrac{1}{3} \\times 180 = 180 \\div 3 = 60$ macarons.\n' +
        '- Pistache : $\\dfrac{1}{4} \\times 180 = 180 \\div 4 = 45$ macarons.\n\n' +
        '**2. Nombre de macarons restants**\n\n' +
        '$$\n' +
        '180 - (60 + 45) = 180 - 105 = 75\\text{ macarons restants.}\n' +
        '$$\n\n' +
        '**3. Macarons à la framboise et à la vanille**\n\n' +
        '- Framboise ($\\dfrac{3}{5}$ du reste de $75$ macarons) :\n' +
        '$$\n' +
        '\\frac{3}{5} \\times 75 = 3 \\times (75 \\div 5) = 3 \\times 15 = 45\\text{ macarons à la framboise.}\n' +
        '$$\n' +
        '- Vanille (le complément dans le reste) :\n' +
        '$$\n' +
        '75 - 45 = 30\\text{ macarons à la vanille.}\n' +
        '$$\n' +
        '*(Vérification : $60 + 45 + 45 + 30 = 180$ macarons.)*\n\n' +
        '**4. Fraction simplifiée correspondant aux macarons à la vanille**\n\n' +
        '$$\n' +
        '\\frac{30}{180} = \\frac{3}{18} = \\frac{3 \\times 1}{3 \\times 6} = \\frac{1}{6}.\n' +
        '$$\n' +
        'Les macarons à la vanille représentent exactement **$\\dfrac{1}{6}$** de la production totale.\n\n' +
        '**5. Nombre de coffrets de $12$ macarons**\n\n' +
        '$$\n' +
        '180 \\div 12 = 15.\n' +
        '$$\n' +
        'Le pâtissier remplit exactement **$15$ coffrets complets** (sans reste).',
      agregNote:
        'Le grand classique des sujets de collège consiste à glisser « les $\\frac{3}{5}$ **du reste** ». Soulignez toujours au crayon de quel ensemble on prend la fraction : du *total* ou du *reste* !'
    },
    {
      id: 'ex-6e-2-6',
      level: '6e',
      chapterId: '6e-2',
      title: 'Fraction d’une fraction et remontée à l’état initial (Défi Majorant)',
      difficulty: 4,
      duration: '22 min',
      tags: ['Défi', 'Fraction d’une fraction', 'Problème inverse'],
      statement:
        '1. **Fraction d’une fraction sur un quadrillage :**\n' +
        'Un terrain rectangulaire est découpé en $4$ colonnes égales et $3$ lignes égales (soit $12$ cases identiques).\n' +
        'On aménage un jardin sur les $\\dfrac{3}{4}$ du terrain, puis on installe un potager sur les $\\dfrac{2}{3}$ de ce jardin.\n' +
        'a) Combien de cases occupe le jardin ? Combien de cases occupe le potager ?\n' +
        'b) Quelle fraction simplifiée du terrain total représente le potager ? Quelle fraction simplifiée du terrain total représente la partie du jardin hors potager ?\n' +
        'c) Vérifier ces résultats en calculant les aires en $\\text{m}^2$ lorsque le terrain total a une aire de $240\\text{ m}^2$.\n\n' +
        '2. **Remontée à la somme initiale :**\n' +
        'Léa dispose d’une somme d’argent pour acheter des livres. Le matin, elle dépense la moitié ($\\dfrac{1}{2}$) de son argent. L’après-midi, elle dépense le tiers ($\\dfrac{1}{3}$) de ce qui lui reste. Le soir, il lui reste exactement $24\\text{ euros}$.\n' +
        'a) En représentant sa somme initiale par une barre découpée en $6$ parts égales, déterminer quelle fraction simplifiée de sa somme initiale lui reste le soir.\n' +
        'b) Quelle somme d’argent Léa possédait-elle au départ ? Vérifier en rejouant l’énoncé.',
      hints: [
        'Pour la question 1, le jardin occupe $3$ colonnes sur $4$, soit $9$ cases sur $12$ ; prendre les $\\dfrac{2}{3}$ de $9$ cases donne $6$ cases sur $12$.',
        'Pour la question 2, sur $6$ parts au départ : le matin Léa dépense $3$ parts (il en reste $3$), puis l’après-midi elle dépense $\\dfrac{1}{3}$ des $3$ parts restantes, soit $1$ part !'
      ],
      solution:
        '**1. Terrain, jardin et potager**\n\n' +
        'a) Le terrain compte $12$ cases identiques.\n' +
        '- Le jardin couvre $\\dfrac{3}{4}$ des $12$ cases, soit $3 \\times (12 \\div 4) = 9$ cases.\n' +
        '- Le potager couvre $\\dfrac{2}{3}$ des $9$ cases du jardin, soit $2 \\times (9 \\div 3) = 6$ cases.\n\n' +
        'b) - Le potager représente $\\dfrac{6}{12} = \\dfrac{1}{2}$ du terrain total.\n' +
        '- La partie du jardin qui n’est pas occupée par le potager compte $9 - 6 = 3$ cases, soit $\\dfrac{3}{12} = \\dfrac{1}{4}$ du terrain total.\n\n' +
        'c) Pour un terrain de $240\\text{ m}^2$ :\n' +
        '- Aire du jardin : $\\dfrac{3}{4} \\times 240 = 180\\text{ m}^2$.\n' +
        '- Aire du potager : $\\dfrac{2}{3} \\times 180 = 120\\text{ m}^2$, ce qui vaut bien $\\dfrac{1}{2} \\times 240\\text{ m}^2$.\n' +
        '- Jardin hors potager : $180 - 120 = 60\\text{ m}^2$, ce qui vaut bien $\\dfrac{1}{4} \\times 240\\text{ m}^2$.\n\n' +
        '**2. Remontée à la somme initiale de Léa**\n\n' +
        'a) Découpons la somme initiale en $6$ parts égales :\n' +
        '- Le matin, Léa dépense $\\dfrac{1}{2}$ des $6$ parts, soit $3$ parts. Il lui reste $6 - 3 = 3$ parts.\n' +
        '- L’après-midi, elle dépense $\\dfrac{1}{3}$ des $3$ parts restantes, soit $1$ part.\n' +
        '- Le soir, il lui reste $3 - 1 = 2$ parts sur les $6$ parts de départ, soit :\n' +
        '$$\n' +
        '\\frac{2}{6} = \\frac{1}{3}\n' +
        '$$\n' +
        'de sa somme initiale.\n\n' +
        'b) Puisque $\\dfrac{1}{3}$ de la somme initiale vaut $24\\text{ euros}$, la somme de départ vaut :\n' +
        '$$\n' +
        '3 \\times 24 = 72\\text{ euros}.\n' +
        '$$\n' +
        '*Vérification :* au départ $72\\text{ euros}$ $\\to$ le matin elle dépense $36\\text{ euros}$, il reste $36\\text{ euros}$ $\\to$ l’après-midi elle dépense $\\dfrac{1}{3} \\times 36 = 12\\text{ euros}$, il reste bien $36 - 12 = 24\\text{ euros}$ !',
      agregNote:
        'Le découpage en quadrillage $4 \\times 3 = 12$ cases démontre visuellement la règle de multiplication des fractions étudiée au cycle 4 : $\\frac{2}{3} \\times \\frac{3}{4} = \\frac{2 \\times 3}{3 \\times 4} = \\frac{6}{12} = \\frac{1}{2}$.'
    },

    // --- Chapitre 6e-3 (4 exercices : ex-6e-3-3 à ex-6e-3-6) ---
    {
      id: 'ex-6e-3-3',
      level: '6e',
      chapterId: '6e-3',
      title: 'Reconnaître et compléter un tableau de proportionnalité',
      difficulty: 1,
      duration: '12 min',
      tags: ['Proportionnalité', 'Tableau', 'Coefficient'],
      statement:
        '1. Indiquer pour chacun des deux tableaux suivants s’il s’agit d’un tableau de proportionnalité. Justifier rigoureusement.\n\n' +
        '*Tableau A — Achat de cahiers identiques :*\n\n' +
        '| Nombre de cahiers | $3$ | $5$ | $8$ |\n' +
        '|---|---|---|---|\n' +
        '| Prix payé (en €) | $7{,}20$ | $12{,}00$ | $19{,}20$ |\n\n' +
        '*Tableau B — Croissance d’un enfant :*\n\n' +
        '| Âge (en années) | $2$ | $5$ | $10$ |\n' +
        '|---|---|---|---|\n' +
        '| Taille (en cm) | $85$ | $110$ | $140$ |\n\n' +
        '2. Chez un primeur, le prix des pommes est proportionnel à la masse achetée. Compléter le tableau de proportionnalité ci-dessous en précisant la méthode utilisée pour chaque case :\n\n' +
        '| Masse de pommes (en kg) | $4$ | $6$ | $10$ | ? | $15$ |\n' +
        '|---|---|---|---|---|---|\n' +
        '| Prix à payer (en €) | $9{,}60$ | ? | ? | $28{,}80$ | ? |',
      hints: [
        'Un tableau est un tableau de proportionnalité si tous les quotients $\\dfrac{\\text{ligne } 2}{\\text{ligne } 1}$ sont égaux au même nombre (le coefficient de proportionnalité). Un seul contre-exemple suffit pour prouver que ce n’est PAS proportionnel !',
        'Dans le tableau 2, calculer le prix de $1\\text{ kg}$ ($9{,}60 \\div 4$), puis combiner coefficient de proportionnalité et propriétés de linéarité ($4 + 6 = 10$, $28{,}80 = 2 \\times 14{,}40$).'
      ],
      solution:
        '**1. Reconnaissance de tableaux de proportionnalité**\n\n' +
        '- *Tableau A :* calculons le quotient $\\dfrac{\\text{Prix}}{\\text{Nombre de cahiers}}$ dans chaque colonne :\n' +
        '$$\n' +
        '\\frac{7{,}20}{3} = 2{,}40\\;;\\qquad \\frac{12{,}00}{5} = 2{,}40\\;;\\qquad \\frac{19{,}20}{8} = 2{,}40.\n' +
        '$$\n' +
        'Les trois quotients sont égaux : le tableau A **est un tableau de proportionnalité**, de coefficient $2{,}40$ (un cahier coûte $2{,}40\\text{ euros}$).\n\n' +
        '- *Tableau B :* comparons les quotients des deux premières colonnes :\n' +
        '$$\n' +
        '\\frac{85}{2} = 42{,}5 \\qquad \\text{et} \\qquad \\frac{110}{5} = 22.\n' +
        '$$\n' +
        'Comme $42{,}5 \\neq 22$, le tableau B **n’est pas un tableau de proportionnalité** (la taille d’un être humain n’est heureusement pas proportionnelle à son âge !).\n\n' +
        '**2. Complétion du tableau des pommes**\n\n' +
        'Le coefficient de proportionnalité (prix d’un kilogramme) vaut :\n' +
        '$$\n' +
        '\\frac{9{,}60}{4} = 2{,}40\\text{ euros/kg}.\n' +
        '$$\n' +
        '- Pour $6\\text{ kg}$ : $6 \\times 2{,}40 = 14{,}40\\text{ euros}$.\n' +
        '- Pour $10\\text{ kg}$ (par linéarité additive $4 + 6 = 10$, ou par le coefficient) : $9{,}60 + 14{,}40 = 24{,}00\\text{ euros}$.\n' +
        '- Pour $28{,}80\\text{ euros}$ : on divise par le coefficient (ou on remarque que $28{,}80 = 2 \\times 14{,}40$) : $28{,}80 \\div 2{,}40 = 12\\text{ kg}$.\n' +
        '- Pour $15\\text{ kg}$ : $15 \\times 2{,}40 = 36{,}00\\text{ euros}$.\n\n' +
        '| Masse de pommes (en kg) | $4$ | $6$ | $10$ | **$12$** | $15$ |\n' +
        '|---|---|---|---|---|---|\n' +
        '| Prix à payer (en €) | $9{,}60$ | **$14{,}40$** | **$24{,}00$** | $28{,}80$ | **$36{,}00$** |',
      agregNote:
        'Pour prouver qu’un tableau **est** proportionnel, il est obligatoire de tester **toutes** les colonnes ; en revanche, pour prouver qu’il **ne l’est pas**, deux colonnes aux quotients différents suffisent.'
    },
    {
      id: 'ex-6e-3-4',
      level: '6e',
      chapterId: '6e-3',
      title: 'Plan d’architecte, maquette et calculs d’échelles',
      difficulty: 2,
      duration: '15 min',
      tags: ['Échelles', 'Proportionnalité', 'Architecture'],
      statement:
        'Un architecte dessine le plan d’une maison à l’échelle $\\dfrac{1}{50}$.\n\n' +
        '1. Expliquer par une phrase précise la signification de l’échelle $\\dfrac{1}{50}$. Quelle longueur réelle (en mètres) représente $1\\text{ cm}$ sur ce plan ?\n\n' +
        '2. Sur le plan, le salon rectangulaire mesure $14{,}4\\text{ cm}$ de longueur et $9{,}6\\text{ cm}$ de largeur.\n' +
        'Calculer ses dimensions réelles en mètres, puis son aire réelle en $\\text{m}^2$.\n\n' +
        '3. La maison dispose d’une terrasse réelle de $6{,}5\\text{ m}$ de longueur. Quelle longueur aura cette terrasse sur le plan (en centimètres) ?\n\n' +
        '4. Dans un musée d’architecture, une maquette de la tour Eiffel mesure $66\\text{ cm}$ de haut alors que la hauteur réelle du monument est de $330\\text{ m}$. Déterminer l’échelle de cette maquette sous la forme d’une fraction $\\dfrac{1}{N}$.',
      hints: [
        'À l’échelle $\\dfrac{1}{50}$, toutes les longueurs réelles sont $50$ fois plus grandes que sur le plan (exprimées dans la **même unité** !).',
        'Pour calculer l’échelle de la maquette de la tour Eiffel, convertir d’abord $330\\text{ m}$ en centimètres avant d’écrire le quotient $\\dfrac{\\text{longueur maquette}}{\\text{longueur réelle}}$.'
      ],
      solution:
        '**1. Signification de l’échelle $\\dfrac{1}{50}$**\n\n' +
        'L’échelle $\\dfrac{1}{50}$ signifie que $1\\text{ cm}$ sur le plan représente $50\\text{ cm}$ en réalité, soit **$0{,}5\\text{ m}$**.\n\n' +
        '**2. Dimensions et aire réelles du salon**\n\n' +
        '- Longueur réelle : $14{,}4 \\times 50 = 720\\text{ cm} = 7{,}2\\text{ m}$.\n' +
        '- Largeur réelle : $9{,}6 \\times 50 = 480\\text{ cm} = 4{,}8\\text{ m}$.\n' +
        '- Aire réelle du salon :\n' +
        '$$\n' +
        '\\mathcal{A} = 7{,}2 \\times 4{,}8 = 34{,}56\\text{ m}^2.\n' +
        '$$\n\n' +
        '**3. Longueur de la terrasse sur le plan**\n\n' +
        'Convertissons la longueur réelle en centimètres : $6{,}5\\text{ m} = 650\\text{ cm}$.\n' +
        'On divise par $50$ pour passer au plan :\n' +
        '$$\n' +
        '650 \\div 50 = 13\\text{ cm}.\n' +
        '$$\n' +
        'La terrasse mesure **$13\\text{ cm}$** sur le plan.\n\n' +
        '**4. Échelle de la maquette de la tour Eiffel**\n\n' +
        'Exprimons les deux hauteurs dans la même unité (en centimètres) : $330\\text{ m} = 33\\,000\\text{ cm}$.\n' +
        'L’échelle vaut donc :\n' +
        '$$\n' +
        '\\frac{66}{33\\,000} = \\frac{66 \\div 66}{33\\,000 \\div 66} = \\frac{1}{500}.\n' +
        '$$\n' +
        '*(Astuce : $33\\,000 = 33 \\times 1\\,000 = 66 \\times 500$.)*\n' +
        'La maquette est réalisée à l’échelle **$\\dfrac{1}{500}$**.',
      agregNote:
        'Piège majeur à la question 2 : on ne calcule **jamais** l’aire sur le plan puis $\\times 50$ ! Quand les longueurs sont multipliées par $50$, les aires sont multipliées par $50^2 = 2\\,500$ (vérification : $14{,}4 \\times 9{,}6 = 138{,}24\\text{ cm}^2$, et $138{,}24 \\times 2\\,500 = 345\\,600\\text{ cm}^2 = 34{,}56\\text{ m}^2$).'
    },
    {
      id: 'ex-6e-3-5',
      level: '6e',
      chapterId: '6e-3',
      title: 'Pourcentages : proportions, augmentations, réductions et prix initial',
      difficulty: 3,
      duration: '18 min',
      tags: ['Pourcentages', 'Évolutions', 'Proportionnalité'],
      statement:
        '1. Dans un collège de $640$ élèves, $416$ élèves sont demi-pensionnaires et les autres sont externes.\n' +
        'Quel pourcentage des élèves du collège représentent les demi-pensionnaires ? En déduire le pourcentage d’externes.\n\n' +
        '2. Un abonnement annuel à un club de natation coûtait $180\\text{ euros}$ l’an dernier. Cette année, son tarif augmente de $12\\,\\%$. Quel est le nouveau tarif ?\n\n' +
        '3. Une veste affichée à $128\\text{ euros}$ bénéficie d’une réduction de $25\\,\\%$, suivie d’une remise fidélité de $15\\text{ euros}$ déduite en caisse. Combien paie un client détenteur de la carte de fidélité ?\n\n' +
        '4. *(Question de réflexion)* Après une réduction de $10\\,\\%$, une paire de chaussures est vendue $45\\text{ euros}$.\n' +
        'Quel était son prix **avant** la réduction ? *(Attention : ce n’est pas $45 + 10\\,\\%$ de $45$ !)*',
      hints: [
        'Pour la question 1, calculer la proportion $\\dfrac{416}{640}$ puis l’écrire sur $100$ (ou effectuer la division décimale). Pour la question 3, $25\\,\\%$ d’un nombre correspond exactement à son quart ($\\div 4$).',
        'Pour la question 4, après une baisse de $10\\,\\%$, le prix payé ($45\\text{ euros}$) représente **$90\\,\\%$** du prix initial. Chercher d’abord combien vaut $10\\,\\%$ du prix initial en divisant $45$ par $9$ !'
      ],
      solution:
        '**1. Pourcentage de demi-pensionnaires et d’externes**\n\n' +
        'La proportion de demi-pensionnaires est :\n' +
        '$$\n' +
        '\\frac{416}{640} = 416 \\div 640 = 0{,}65 = \\frac{65}{100} = 65\\,\\%.\n' +
        '$$\n' +
        'Il y a donc **$65\\,\\%$ de demi-pensionnaires** et $100\\,\\% - 65\\,\\% =$ **$35\\,\\%$ d’externes**.\n\n' +
        '**2. Augmentation de $12\\,\\%$ sur $180\\text{ euros}$**\n\n' +
        'Montant de la hausse :\n' +
        '$$\n' +
        '\\frac{12}{100} \\times 180 = 0{,}12 \\times 180 = 21{,}60\\text{ euros}.\n' +
        '$$\n' +
        'Le nouveau tarif annuel s’élève donc à $180 + 21{,}60 =$ **$201{,}60\\text{ euros}$**.\n\n' +
        '**3. Prix final de la veste**\n\n' +
        '- Réduction de $25\\,\\%$ (soit un quart du prix) : $128 \\div 4 = 32\\text{ euros}$.\n' +
        '- Prix soldé avant remise caisse : $128 - 32 = 96\\text{ euros}$.\n' +
        '- Prix final après remise fidélité : $96 - 15 =$ **$81\\text{ euros}$**.\n\n' +
        '**4. Retour au prix initial avant une réduction de $10\\,\\%$**\n\n' +
        'Une réduction de $10\\,\\%$ laisse payer $100\\,\\% - 10\\,\\% = 90\\,\\%$ du prix initial.\n' +
        'Par proportionnalité :\n' +
        '- $90\\,\\%$ du prix initial correspondent à $45\\text{ euros}$ ;\n' +
        '- en divisant par $9$, $10\\,\\%$ du prix initial correspondent à $45 \\div 9 = 5\\text{ euros}$ ;\n' +
        '- en multipliant par $10$, $100\\,\\%$ du prix initial correspondent à $10 \\times 5 =$ **$50\\text{ euros}$**.\n\n' +
        '*Vérification :* $10\\,\\%$ de $50\\text{ euros}$ vaut $5\\text{ euros}$, et $50 - 5 = 45\\text{ euros}$. *(Alors qu’ajouter $10\\,\\%$ à $45$ aurait donné $49{,}50\\text{ euros}$, ce qui est faux !)*',
      agregNote:
        'La question 4 introduit dès la 6e l’un des raisonnements les plus rentables du Brevet : passer par le pourcentage restant ($90\\,\\% \\to 45\\text{ euros}$) dans un tableau de proportionnalité évite la célèbre erreur consistant à appliquer le taux de baisse au prix réduit.'
    },
    {
      id: 'ex-6e-3-6',
      level: '6e',
      chapterId: '6e-3',
      title: 'Mouvement uniforme, durées sexagésimales et heures décimales (Défi Majorant)',
      difficulty: 4,
      duration: '22 min',
      tags: ['Défi', 'Vitesse', 'Durées'],
      statement:
        '1. Convertir les durées décimales suivantes en heures et minutes :\n' +
        '$$\n' +
        '2{,}25\\text{ h}\\;;\\qquad 1{,}4\\text{ h}\\;;\\qquad 3{,}75\\text{ h}.\n' +
        '$$\n\n' +
        '2. Convertir les durées suivantes en heures décimales :\n' +
        '$$\n' +
        '1\\text{ h } 15\\text{ min}\\;;\\qquad 2\\text{ h } 36\\text{ min}\\;;\\qquad 45\\text{ min}.\n' +
        '$$\n\n' +
        '3. Un train roule à vitesse constante (la distance parcourue est proportionnelle à la durée du trajet). Il parcourt $180\\text{ km}$ en $1\\text{ h } 12\\text{ min}$.\n' +
        'a) Quelle distance parcourt-il en $1\\text{ h}$ (quelle est sa vitesse en $\\text{km/h}$) ?\n' +
        'b) Quelle distance parcourt-il en $2\\text{ h } 24\\text{ min}$ ?\n' +
        'c) Quelle durée exacte (exprimée en heures et minutes) lui faut-il pour parcourir $425\\text{ km}$ ?',
      hints: [
        'Puisque $1\\text{ h} = 60\\text{ min}$, pour convertir des dixièmes/centièmes d’heure en minutes on multiplie par $60$ ($0{,}4\\text{ h} = 0{,}4 \\times 60 = 24\\text{ min}$, et surtout pas $40\\text{ min}$ !). Inversement, on divise les minutes par $60$.',
        'Pour la question 3, convertir $1\\text{ h } 12\\text{ min}$ en minutes ($72\\text{ min}$) ou en heures décimales ($1{,}2\\text{ h}$). Pour le 3.c, calculer la distance parcourue en $1\\text{ minute}$ ($2{,}5\\text{ km/min}$) rend le calcul exact immédiat !'
      ],
      solution:
        '**1. Conversions d’heures décimales en heures et minutes**\n\n' +
        '- $2{,}25\\text{ h} = 2\\text{ h} + 0{,}25 \\times 60\\text{ min} = 2\\text{ h } 15\\text{ min}$.\n' +
        '- $1{,}4\\text{ h} = 1\\text{ h} + 0{,}4 \\times 60\\text{ min} = 1\\text{ h } 24\\text{ min}$.\n' +
        '- $3{,}75\\text{ h} = 3\\text{ h} + 0{,}75 \\times 60\\text{ min} = 3\\text{ h } 45\\text{ min}$.\n\n' +
        '**2. Conversions en heures décimales**\n\n' +
        '- $1\\text{ h } 15\\text{ min} = 1 + \\dfrac{15}{60} = 1 + 0{,}25 = 1{,}25\\text{ h}$.\n' +
        '- $2\\text{ h } 36\\text{ min} = 2 + \\dfrac{36}{60} = 2 + \\dfrac{6}{10} = 2{,}6\\text{ h}$.\n' +
        '- $45\\text{ min} = \\dfrac{45}{60} = \\dfrac{3}{4} = 0{,}75\\text{ h}$.\n\n' +
        '**3. Problème du train à vitesse constante**\n\n' +
        'Exprimons la durée de référence en heures décimales et en minutes :\n' +
        '$$\n' +
        '1\\text{ h } 12\\text{ min} = 72\\text{ min} = 1 + \\frac{12}{60} = 1{,}2\\text{ h}.\n' +
        '$$\n' +
        'a) *Distance parcourue en $1\\text{ h}$ :*\n' +
        '$$\n' +
        '180 \\div 1{,}2 = 1\\,800 \\div 12 = 150\\text{ km}.\n' +
        '$$\n' +
        'Le train roule donc à **$150\\text{ km/h}$** *(ce qui équivaut à $150 \\div 60 = 2{,}5\\text{ km}$ par minute)*.\n\n' +
        'b) *Distance parcourue en $2\\text{ h } 24\\text{ min}$ :*\n' +
        'On remarque que $2\\text{ h } 24\\text{ min} = 2 \\times (1\\text{ h } 12\\text{ min})$. Par proportionnalité :\n' +
        '$$\n' +
        'd = 2 \\times 180 = 360\\text{ km}.\n' +
        '$$\n' +
        '*(Vérification : $150 \\times 2{,}4 = 360\\text{ km}$.)*\n\n' +
        'c) *Durée exacte pour parcourir $425\\text{ km}$ :*\n' +
        '- *Méthode 1 (par minute) :* à raison de $2{,}5\\text{ km/min}$, il faut :\n' +
        '$$\n' +
        '425 \\div 2{,}5 = 4\\,250 \\div 25 = 170\\text{ min}.\n' +
        '$$\n' +
        'Comme $170 = 60 \\times 2 + 50$, la durée exacte est **$2\\text{ h } 50\\text{ min}$**.\n' +
        '- *Méthode 2 (par décomposition) :* en $2\\text{ h}$, le train parcourt $2 \\times 150 = 300\\text{ km}$. Il reste $125\\text{ km}$, soit $\\dfrac{125}{150} = \\dfrac{5}{6}$ d’heure, c’est-à-dire $\\dfrac{5}{6} \\times 60 = 50\\text{ min}$, d’où **$2\\text{ h } 50\\text{ min}$**.',
      agregNote:
        'Pourquoi la question 3.c est-elle un vrai défi ? Parce que $425 \\div 150 = 2{,}8333\\dots\\text{ h}$ n’est pas un nombre décimal ! Passer par les minutes ($2{,}5\\text{ km/min}$) ou par la fraction $\\frac{5}{6}\\text{ h} = 50\\text{ min}$ permet d’obtenir la durée **exacte** sans aucune perte de précision.'
    },

    // --- Chapitre 6e-4 (3 exercices : ex-6e-4-2 à ex-6e-4-4) ---
    {
      id: 'ex-6e-4-2',
      level: '6e',
      chapterId: '6e-4',
      title: 'Programme de construction et notations géométriques rigoureuses',
      difficulty: 1,
      duration: '15 min',
      tags: ['Programme de construction', 'Cercle', 'Médiatrice'],
      statement:
        '1. On considère le programme de construction suivant :\n' +
        '- Tracer un segment $[AB]$ de longueur $6\\text{ cm}$ et placer son milieu $O$.\n' +
        '- Tracer le cercle $\\mathcal{C}$ de centre $O$ et de diamètre $[AB]$.\n' +
        '- Tracer la droite $(d)$ perpendiculaire à $(AB)$ passant par $O$ ; elle coupe le cercle $\\mathcal{C}$ en deux points $C$ et $D$.\n' +
        '- Tracer les segments $[AC]$, $[CB]$, $[BD]$ et $[DA]$.\n\n' +
        'a) Quel est le rayon du cercle $\\mathcal{C}$ ? En déduire les longueurs $OA$, $OB$, $OC$ et $OD$.\n' +
        'b) Que représente la droite $(d)$ pour le segment $[AB]$ ? En déduire que $CA = CB$ et $DA = DB$.\n' +
        'c) Quelle est la nature précise du triangle $OAC$ ? Justifier.\n\n' +
        '2. Rédiger à votre tour un programme de construction clair et rigoureux (en utilisant exactement les notations $[\\dots]$, $(\\dots)$ et $\\perp$) permettant de construire un rectangle $EFGH$ tel que $EF = 7\\text{ cm}$ et $FG = 4\\text{ cm}$ uniquement à l’aide de la règle graduée et de l’équerre.',
      hints: [
        'Tous les points situés sur un cercle de centre $O$ sont à la même distance du centre $O$ (égale au rayon $R$).',
        'Pour rédiger un programme de construction sans ambiguïté, distinguer soigneusement le segment $[EF]$ (limité), la droite $(EF)$ (infinie) et la longueur $EF$ (un nombre).'
      ],
      solution:
        '**1. Exploitation du programme de construction**\n\n' +
        'a) Le cercle $\\mathcal{C}$ a pour diamètre $[AB]$ de longueur $6\\text{ cm}$, donc son rayon vaut :\n' +
        '$$\n' +
        'R = \\frac{AB}{2} = \\frac{6}{2} = 3\\text{ cm}.\n' +
        '$$\n' +
        'Les points $A$, $B$, $C$ et $D$ appartiennent tous au cercle $\\mathcal{C}$ de centre $O$, donc :\n' +
        '$$\n' +
        'OA = OB = OC = OD = 3\\text{ cm}.\n' +
        '$$\n\n' +
        'b) *On sait que* $(d) \\perp (AB)$ et que $(d)$ passe par le milieu $O$ du segment $[AB]$.\n' +
        '*Or* la droite perpendiculaire à un segment passant par son milieu est sa médiatrice.\n' +
        '*Donc* la droite $(d)$ est la **médiatrice du segment $[AB]$**.\n' +
        'Comme $C \\in (d)$ et $D \\in (d)$, tout point de la médiatrice étant équidistant des extrémités du segment, on en déduit **$CA = CB$** et **$DA = DB$**.\n\n' +
        'c) Dans le triangle $OAC$, on a $(OC) \\perp (OA)$ (car $C \\in (d)$ et $(d) \\perp (AB)$) et $OA = OC = 3\\text{ cm}$.\n' +
        'Le triangle $OAC$ possède un angle droit en $O$ et deux côtés égaux issus de $O$ : c’est donc un **triangle rectangle isocèle en $O$**.\n\n' +
        '**2. Programme de construction du rectangle $EFGH$**\n\n' +
        '1. Tracer un segment $[EF]$ de longueur $EF = 7\\text{ cm}$.\n' +
        '2. À l’aide de l’équerre, tracer la droite $(d_1)$ perpendiculaire à $(EF)$ passant par $F$, puis placer sur $(d_1)$ un point $G$ tel que $FG = 4\\text{ cm}$.\n' +
        '3. Tracer la droite $(d_2)$ perpendiculaire à $(EF)$ passant par $E$, puis la droite $(d_3)$ perpendiculaire à $(d_1)$ passant par $G$.\n' +
        '4. Nommer $H$ le point d’intersection des droites $(d_2)$ et $(d_3)$, puis repasser le contour du rectangle $EFGH$.',
      agregNote:
        'Dans le programme de construction de la question 2, tracer trois angles droits successifs garantit automatiquement le quatrième angle droit (car $(d_2) \\parallel (d_1)$ et $(d_3) \\perp (d_1) \\implies (d_3) \\perp (d_2)$) ainsi que l’égalité $EH = FG = 4\\text{ cm}$ !'
    },
    {
      id: 'ex-6e-4-3',
      level: '6e',
      chapterId: '6e-4',
      title: 'Médiatrice : équidistance, concours et cercle circonscrit',
      difficulty: 3,
      duration: '18 min',
      tags: ['Médiatrice', 'Cercle circonscrit', 'Démonstration'],
      statement:
        'On considère un triangle $ABC$ quelconque. On trace la médiatrice $(d_1)$ du segment $[AB]$ et la médiatrice $(d_2)$ du segment $[AC]$. On admet que ces deux droites sont sécantes en un point $O$.\n\n' +
        '1. En citant précisément la propriété directe de la médiatrice, démontrer que $OA = OB$, puis que $OA = OC$.\n\n' +
        '2. En déduire l’égalité de longueurs $OB = OC$.\n\n' +
        '3. En citant la propriété réciproque de la médiatrice, démontrer que le point $O$ appartient aussi à la médiatrice $(d_3)$ du segment $[BC]$. Que peut-on alors dire des trois médiatrices d’un triangle ?\n\n' +
        '4. Justifier que le cercle de centre $O$ passant par $A$ passe également par $B$ et $C$. Comment nomme-t-on ce cercle ?\n\n' +
        '5. **Application :** Trois villages $A$, $B$ et $C$ non alignés décident de construire un château d’eau situé exactement à la même distance de chacun des trois villages. Où doivent-ils le construire ? Pourraient-ils trouver un tel emplacement si les trois villages étaient alignés ?',
      hints: [
        'Bien distinguer les deux sens de la propriété caractéristique : *direct* (« si $M$ est sur la médiatrice de $[AB]$, alors $MA = MB$ ») et *réciproque* (« si $MA = MB$, alors $M$ est sur la médiatrice de $[AB]$ »).',
        'Pour la question 5, si $A$, $B$ et $C$ étaient alignés sur une même droite $(d)$, que pourrait-on dire des médiatrices de $[AB]$ et de $[AC]$, toutes deux perpendiculaires à $(d)$ ?'
      ],
      solution:
        '**1. Égalités $OA = OB$ et $OA = OC$**\n\n' +
        '- *On sait que* $O$ appartient à $(d_1)$, la médiatrice du segment $[AB]$.\n' +
        '  *Or* tout point appartenant à la médiatrice d’un segment est équidistant de ses extrémités.\n' +
        '  *Donc* **$OA = OB$**.\n' +
        '- *On sait que* $O$ appartient à $(d_2)$, la médiatrice du segment $[AC]$.\n' +
        '  *Or* par la même propriété, tout point de la médiatrice de $[AC]$ est équidistant de $A$ et de $C$.\n' +
        '  *Donc* **$OA = OC$**.\n\n' +
        '**2. Déduction de $OB = OC$**\n\n' +
        'Puisque $OB = OA$ et $OA = OC$, on en déduit par transitivité de l’égalité que **$OB = OC$**.\n\n' +
        '**3. Appartenance à $(d_3)$ et concours des médiatrices**\n\n' +
        '- *On sait que* $OB = OC$, c’est-à-dire que le point $O$ est équidistant des extrémités $B$ et $C$ du segment $[BC]$.\n' +
        '- *Or* si un point est équidistant des extrémités d’un segment, alors il appartient à la médiatrice de ce segment.\n' +
        '- *Donc* **$O \\in (d_3)$**.\n' +
        'Les trois médiatrices $(d_1)$, $(d_2)$ et $(d_3)$ du triangle $ABC$ passent toutes par le même point $O$ : on dit qu’elles sont **concourantes en $O$**.\n\n' +
        '**4. Cercle circonscrit au triangle $ABC$**\n\n' +
        'Comme $OA = OB = OC$, les points $A$, $B$ et $C$ sont situés à la même distance du point $O$. Ils appartiennent donc tous au cercle de centre $O$ et de rayon $OA$. Ce cercle s’appelle le **cercle circonscrit au triangle $ABC$**.\n\n' +
        '**5. Problème du château d’eau**\n\n' +
        '- Les trois villages n’étant pas alignés, ils forment un triangle $ABC$ : le château d’eau doit être implanté au point $O$, **intersection des médiatrices** de $[AB]$ et $[AC]$ (centre du cercle circonscrit).\n' +
        '- Si les trois villages étaient alignés sur une même droite $(d)$, alors les médiatrices $(d_1)$ de $[AB]$ et $(d_2)$ de $[AC]$ seraient toutes deux perpendiculaires à $(d)$, donc **parallèles entre elles** (et distinctes puisque $B \\neq C$). Elles ne se couperaient jamais : il serait **impossible** de trouver un point équidistant des trois villages !',
      agregNote:
        'Vous venez de rédiger l’une des plus belles démonstrations classiques de la géométrie euclidienne ! Notez la logique parfaite de la question 5 : l’hypothèse « non alignés » n’est pas un détail décoratif, c’est exactement ce qui garantit que $(d_1)$ et $(d_2)$ ne sont pas parallèles.'
    },
    {
      id: 'ex-6e-4-4',
      level: '6e',
      chapterId: '6e-4',
      title: 'Angles adjacents, complémentaires, supplémentaires et bissectrices (Défi Majorant)',
      difficulty: 4,
      duration: '20 min',
      tags: ['Défi', 'Angles', 'Bissectrice'],
      statement:
        '1. Deux angles adjacents $\\widehat{xOy}$ et $\\widehat{yOz}$ sont complémentaires (leur somme vaut $90^\\circ$). On sait que l’angle $\\widehat{yOz}$ mesure le double de l’angle $\\widehat{xOy}$. Calculer la mesure de chacun des deux angles.\n\n' +
        '2. Trois points $A$, $O$, $B$ sont alignés dans cet ordre. Une demi-droite $[OC)$ forme avec $[OA)$ un angle $\\widehat{AOC} = 52^\\circ$.\n' +
        'On trace la bissectrice $[OD)$ de l’angle $\\widehat{AOC}$ (la demi-droite qui partage cet angle en deux angles égaux) et la bissectrice $[OE)$ de l’angle $\\widehat{COB}$.\n' +
        'a) Calculer la mesure de l’angle $\\widehat{COB}$.\n' +
        'b) Calculer les mesures des angles $\\widehat{DOC}$ et $\\widehat{COE}$.\n' +
        'c) En déduire la mesure de l’angle $\\widehat{DOE}$. Que peut-on dire des demi-droites $[OD)$ et $[OE)$ ?\n\n' +
        '3. **Généralisation (Défi) :** On reprend la configuration de la question 2 en remplaçant $52^\\circ$ par $74^\\circ$, puis par n’importe quelle mesure d’angle $\\widehat{AOC}$ comprise entre $0^\\circ$ et $180^\\circ$.\n' +
        'La mesure de l’angle $\\widehat{DOE}$ change-t-elle ? Justifier rigoureusement.',
      hints: [
        'Pour la question 1, représenter $\\widehat{xOy}$ par $1$ part et $\\widehat{yOz}$ par $2$ parts : les $3$ parts forment un angle droit de $90^\\circ$.',
        'Pour la question 3, exprimer $\\widehat{DOE} = \\widehat{DOC} + \\widehat{COE}$ comme la somme de la moitié de $\\widehat{AOC}$ et de la moitié de $\\widehat{COB}$, c’est-à-dire la moitié de leur somme !'
      ],
      solution:
        '**1. Deux angles complémentaires**\n\n' +
        'Si $\\widehat{xOy}$ représente $1$ part, alors $\\widehat{yOz}$ représente $2$ parts. Les deux angles étant complémentaires, la somme représente $1 + 2 = 3$ parts égales pour un total de $90^\\circ$.\n' +
        'Une part vaut donc $90^\\circ \\div 3 = 30^\\circ$. On obtient :\n' +
        '$$\n' +
        '\\widehat{xOy} = 30^\\circ \\qquad \\text{et} \\qquad \\widehat{yOz} = 2 \\times 30^\\circ = 60^\\circ.\n' +
        '$$\n' +
        '*(Vérification : $30^\\circ + 60^\\circ = 90^\\circ$.)*\n\n' +
        '**2. Bissectrices de deux angles supplémentaires ($\\widehat{AOC} = 52^\\circ$)**\n\n' +
        'a) Les points $A$, $O$, $B$ étant alignés dans cet ordre, $\\widehat{AOB} = 180^\\circ$ est un angle plat. Les angles $\\widehat{AOC}$ et $\\widehat{COB}$ sont adjacents et supplémentaires, donc :\n' +
        '$$\n' +
        '\\widehat{COB} = 180^\\circ - 52^\\circ = 128^\\circ.\n' +
        '$$\n\n' +
        'b) Par définition de la bissectrice :\n' +
        '- $[OD)$ partage $\\widehat{AOC}$ en deux angles égaux : $\\widehat{DOC} = \\dfrac{52^\\circ}{2} = 26^\\circ$ ;\n' +
        '- $[OE)$ partage $\\widehat{COB}$ en deux angles égaux : $\\widehat{COE} = \\dfrac{128^\\circ}{2} = 64^\\circ$.\n\n' +
        'c) Les angles $\\widehat{DOC}$ et $\\widehat{COE}$ étant adjacents :\n' +
        '$$\n' +
        '\\widehat{DOE} = \\widehat{DOC} + \\widehat{COE} = 26^\\circ + 64^\\circ = 90^\\circ.\n' +
        '$$\n' +
        'L’angle $\\widehat{DOE}$ est un angle droit : les demi-droites $[OD)$ et $[OE)$ sont **perpendiculaires**.\n\n' +
        '**3. Généralisation à tout angle $\\widehat{AOC}$**\n\n' +
        '- *Avec $\\widehat{AOC} = 74^\\circ$ :* $\\widehat{COB} = 180^\\circ - 74^\\circ = 106^\\circ$, donc $\\widehat{DOC} = 37^\\circ$ et $\\widehat{COE} = 53^\\circ$, ce qui donne encore $\\widehat{DOE} = 37^\\circ + 53^\\circ = 90^\\circ$.\n' +
        '- *Preuve générale :* quelle que soit la mesure de $\\widehat{AOC}$ :\n' +
        '$$\n' +
        '\\widehat{DOE} = \\widehat{DOC} + \\widehat{COE} = \\frac{1}{2}\\widehat{AOC} + \\frac{1}{2}\\widehat{COB} = \\frac{1}{2}\\left(\\widehat{AOC} + \\widehat{COB}\\right) = \\frac{1}{2} \\times 180^\\circ = 90^\\circ.\n' +
        '$$\n' +
        'La mesure de $\\widehat{DOE}$ vaut **toujours $90^\\circ$** : les bissectrices de deux angles adjacents et supplémentaires sont toujours perpendiculaires !',
      agregNote:
        'Ce théorème classique (les bissectrices de deux angles supplémentaires sont perpendiculaires) repose sur une idée omniprésente en mathématiques : la moitié d’une somme est égale à la somme des moitiés — un avant-goût de la distributivité étudiée en 5e.'
    },

    // --- Chapitre 6e-5 (3 exercices : ex-6e-5-2 à ex-6e-5-4) ---
    {
      id: 'ex-6e-5-2',
      level: '6e',
      chapterId: '6e-5',
      title: 'Conversions d’aires, de volumes et de contenances ($\\text{m}^2$, $\\text{cm}^2$, $\\text{dm}^3$, $\\text{L}$)',
      difficulty: 1,
      duration: '15 min',
      tags: ['Conversions', 'Aires', 'Volumes'],
      statement:
        '1. Effectuer les conversions d’aires suivantes (on rappelle que $1\\text{ ha} = 1\\text{ hm}^2 = 10\\,000\\text{ m}^2$) :\n' +
        '- $3{,}4\\text{ m}^2 = \\dots\\text{ dm}^2 = \\dots\\text{ cm}^2$\n' +
        '- $45\\,000\\text{ cm}^2 = \\dots\\text{ m}^2$\n' +
        '- $0{,}85\\text{ ha} = \\dots\\text{ m}^2$\n\n' +
        '2. Effectuer les conversions de volumes et de contenances suivantes (on rappelle que $1\\text{ L} = 1\\text{ dm}^3$) :\n' +
        '- $2{,}5\\text{ m}^3 = \\dots\\text{ dm}^3 = \\dots\\text{ L}$\n' +
        '- $750\\text{ cm}^3 = \\dots\\text{ dm}^3 = \\dots\\text{ cL}$\n' +
        '- $4{,}2\\text{ L} = \\dots\\text{ cm}^3$\n\n' +
        '3. Une piscine en forme de pavé droit mesure $8\\text{ m}$ de longueur, $4{,}5\\text{ m}$ de largeur et contient une hauteur d’eau de $1{,}5\\text{ m}$.\n' +
        'a) Calculer le volume d’eau contenu dans la piscine en $\\text{m}^3$, puis en litres.\n' +
        'b) Combien d’heures faut-il pour remplir cette piscine avec un tuyau d’arrosage qui débite $45\\text{ L}$ d’eau par minute ?',
      hints: [
        'Pour les **aires** (exposant $2$), chaque changement d’unité multiplie ou divise par $100$ ($1\\text{ m}^2 = 100\\text{ dm}^2 = 10\\,000\\text{ cm}^2$). Pour les **volumes** (exposant $3$), chaque changement d’unité multiplie ou divise par $1\\,000$ ($1\\text{ m}^3 = 1\\,000\\text{ dm}^3 = 1\\,000\\text{ L}$).',
        'Pour la question 3.b, diviser le volume en litres par $45$ pour obtenir la durée en minutes, puis diviser par $60$ pour la convertir en heures.'
      ],
      solution:
        '**1. Conversions d’aires**\n\n' +
        '- $3{,}4\\text{ m}^2 = 3{,}4 \\times 100\\text{ dm}^2 = \\mathbf{340\\text{ dm}^2} = 340 \\times 100\\text{ cm}^2 = \\mathbf{34\\,000\\text{ cm}^2}$.\n' +
        '- $45\\,000\\text{ cm}^2 = 45\\,000 \\div 10\\,000\\text{ m}^2 = \\mathbf{4{,}5\\text{ m}^2}$.\n' +
        '- $0{,}85\\text{ ha} = 0{,}85 \\times 10\\,000\\text{ m}^2 = \\mathbf{8\\,500\\text{ m}^2}$.\n\n' +
        '**2. Conversions de volumes et contenances**\n\n' +
        '- $2{,}5\\text{ m}^3 = 2{,}5 \\times 1\\,000\\text{ dm}^3 = \\mathbf{2\\,500\\text{ dm}^3} = \\mathbf{2\\,500\\text{ L}}$.\n' +
        '- $750\\text{ cm}^3 = 750 \\div 1\\,000\\text{ dm}^3 = \\mathbf{0{,}75\\text{ dm}^3} = 0{,}75\\text{ L} = \\mathbf{75\\text{ cL}}$.\n' +
        '- $4{,}2\\text{ L} = 4{,}2\\text{ dm}^3 = 4{,}2 \\times 1\\,000\\text{ cm}^3 = \\mathbf{4\\,200\\text{ cm}^3}$.\n\n' +
        '**3. Volume et remplissage de la piscine**\n\n' +
        'a) Volume d’eau en $\\text{m}^3$ :\n' +
        '$$\n' +
        '\\mathcal{V} = L \\times \\ell \\times h = 8 \\times 4{,}5 \\times 1{,}5 = 36 \\times 1{,}5 = 54\\text{ m}^3.\n' +
        '$$\n' +
        'Comme $1\\text{ m}^3 = 1\\,000\\text{ L}$, la piscine contient **$54\\,000\\text{ L}$** d’eau.\n\n' +
        'b) Durée de remplissage à raison de $45\\text{ L/min}$ :\n' +
        '$$\n' +
        '54\\,000 \\div 45 = 1\\,200\\text{ min}.\n' +
        '$$\n' +
        'Convertissons en heures ($1\\text{ h} = 60\\text{ min}$) :\n' +
        '$$\n' +
        '1\\,200 \\div 60 = 20\\text{ h}.\n' +
        '$$\n' +
        'Il faut exactement **$20$ heures** pour remplir la piscine.',
      agregNote:
        'Retenez ces trois ponts magiques entre géométrie et vie courante : $1\\text{ m}^3 = 1\\,000\\text{ L}$ (une grande cuve cubique), $1\\text{ dm}^3 = 1\\text{ L}$ (une brique de lait), et $1\\text{ cm}^3 = 1\\text{ mL}$ (un petit dé à jouer).'
    },
    {
      id: 'ex-6e-5-3',
      level: '6e',
      chapterId: '6e-5',
      title: 'Périmètre et aire d’une piste d’athlétisme et d’une couronne circulaire',
      difficulty: 3,
      duration: '18 min',
      tags: ['Disque', 'Périmètre', 'Aire'],
      statement:
        '1. La piste intérieure d’un stade d’athlétisme entoure une pelouse composée d’un rectangle de longueur $100\\text{ m}$ et de largeur $64\\text{ m}$, bordé à ses deux extrémités (le long des largeurs de $64\\text{ m}$) par deux demi-disques de diamètre $64\\text{ m}$.\n' +
        'a) Calculer le **périmètre exact** de cette piste en fonction de $\\pi$, puis sa valeur arrondie au mètre près.\n' +
        'b) Calculer l’**aire exacte** de la pelouse intérieure en $\\text{m}^2$, puis sa valeur arrondie au $\\text{m}^2$ près (on prendra $\\pi \\approx 3{,}1416$).\n\n' +
        '2. On découpe dans un disque en bois de rayon $10\\text{ cm}$ un disque central de rayon $6\\text{ cm}$, ce qui laisse un anneau appelé **couronne circulaire**.\n' +
        'a) Calculer l’aire exacte (en fonction de $\\pi$) de cette couronne en $\\text{cm}^2$.\n' +
        'b) Cette couronne a-t-elle une aire plus grande, plus petite ou égale à celle d’un disque plein de rayon $8\\text{ cm}$ ? Justifier sans arrondir.',
      hints: [
        'Deux demi-cercles identiques mis bout à bout forment un cercle entier ! Attention pour le périmètre de la piste : on ne compte que le contour extérieur (les deux longueurs de $100\\text{ m}$ et les deux demi-cercles, **jamais** les deux largeurs intérieures de $64\\text{ m}$).',
        'Pour le disque de diamètre $D = 64\\text{ m}$, le rayon vaut $R = 32\\text{ m}$. Rappeler : périmètre $= \\pi \\times D = 2\\pi R$, aire $= \\pi \\times R^2$.'
      ],
      solution:
        '**1. Piste d’athlétisme et pelouse**\n\n' +
        'Les deux demi-disques de diamètre $D = 64\\text{ m}$ (donc de rayon $R = 32\\text{ m}$) forment ensemble un disque complet.\n\n' +
        'a) *Périmètre de la piste :* il est constitué des deux lignes droites de $100\\text{ m}$ et du contour du cercle complet de diamètre $64\\text{ m}$ :\n' +
        '$$\n' +
        '\\mathcal{P} = 2 \\times 100 + \\pi \\times 64 = (200 + 64\\pi)\\text{ m}.\n' +
        '$$\n' +
        'Calcul approché : $64 \\times 3{,}1416 \\approx 201{,}06$, d’où $\\mathcal{P} \\approx 401{,}06\\text{ m}$, soit **$401\\text{ m}$** arrondi au mètre près.\n\n' +
        'b) *Aire de la pelouse :* somme de l’aire du rectangle et de l’aire du disque complet de rayon $R = 32\\text{ m}$ :\n' +
        '$$\n' +
        '\\mathcal{A} = 100 \\times 64 + \\pi \\times 32^2 = (6\\,400 + 1\\,024\\pi)\\text{ m}^2.\n' +
        '$$\n' +
        'Comme $1\\,024 \\times 3{,}1416 \\approx 3\\,217{,}00$ (plus précisément $1\\,024\\pi \\approx 3\\,216{,}99$), on obtient $\\mathcal{A} \\approx 9\\,616{,}99\\text{ m}^2$, soit **$9\\,617\\text{ m}^2$** arrondi au $\\text{m}^2$ près.\n\n' +
        '**2. Aire de la couronne circulaire**\n\n' +
        'a) On soustrait l’aire du disque retiré à celle du grand disque :\n' +
        '$$\n' +
        '\\mathcal{A}_{\\text{couronne}} = \\pi \\times 10^2 - \\pi \\times 6^2 = 100\\pi - 36\\pi = 64\\pi\\text{ cm}^2.\n' +
        '$$\n\n' +
        'b) L’aire d’un disque plein de rayon $8\\text{ cm}$ vaut :\n' +
        '$$\n' +
        '\\mathcal{A}_{\\text{disque}} = \\pi \\times 8^2 = 64\\pi\\text{ cm}^2.\n' +
        '$$\n' +
        'Les deux surfaces ont donc **exactement la même aire** ($64\\pi\\text{ cm}^2$) !',
      agregNote:
        'Le résultat surprenant de la question 2.b ($100\\pi - 36\\pi = 64\\pi$, car $10^2 - 6^2 = 8^2$) n’est pas un hasard : $(6, 8, 10)$ est un célèbre triplet pythagoricien ! Travailler en valeur exacte avec $\\pi$ révèle immédiatement cette égalité parfaite.'
    },
    {
      id: 'ex-6e-5-4',
      level: '6e',
      chapterId: '6e-5',
      title: 'Symétrie axiale : conservation des aires, des angles et hauteur cachée (Défi Majorant)',
      difficulty: 4,
      duration: '20 min',
      tags: ['Défi', 'Symétrie axiale', 'Aires'],
      statement:
        'Soit $ABC$ un triangle rectangle en $B$ tel que $AB = 6\\text{ cm}$, $BC = 8\\text{ cm}$ et $AC = 10\\text{ cm}$.\n' +
        'On construit le point $D$, symétrique du point $B$ par rapport à la droite $(AC)$.\n\n' +
        '1. Quels sont les symétriques des points $A$ et $C$ par rapport à la droite $(AC)$ ? Justifier.\n\n' +
        '2. En citant précisément les propriétés de conservation de la symétrie axiale :\n' +
        'a) donner les longueurs $AD$ et $CD$, puis calculer le périmètre du quadrilatère $ABCD$ ;\n' +
        'b) déterminer la mesure de l’angle $\\widehat{ADC}$ et préciser la nature du triangle $ADC$.\n\n' +
        '3. Calculer l’aire du triangle $ABC$, puis en déduire l’aire totale du quadrilatère $ABCD$ (en $\\text{cm}^2$).\n\n' +
        '4. **Défi :** On note $H$ le point d’intersection des segments $[AC]$ et $[BD]$.\n' +
        'a) Que représente la droite $(AC)$ pour le segment $[BD]$ ? En déduire la position des droites $(AC)$ et $(BD)$, ainsi que le lien entre les longueurs $BH$ et $BD$.\n' +
        'b) En utilisant l’aire du triangle $ABC$ calculée à la question 3, déterminer la longueur exacte du segment $[BH]$, puis la longueur exacte de la diagonale $BD$.',
      hints: [
        'Tout point appartenant à l’axe de symétrie est son propre symétrique. La symétrie axiale conserve les longueurs, les mesures d’angles et les aires !',
        'Pour la question 4.b, le segment $[BH]$ est perpendiculaire à $(AC)$ : c’est donc la hauteur du triangle $ABC$ relative à la base $AC = 10\\text{ cm}$, d’où $\\mathcal{A}_{ABC} = \\dfrac{AC \\times BH}{2}$ !'
      ],
      solution:
        '**1. Symétriques de $A$ et $C$**\n\n' +
        'Les points $A$ et $C$ appartiennent tous deux à l’axe de symétrie $(AC)$ : ils sont donc **leurs propres symétriques** (invariants par la symétrie d’axe $(AC)$).\n\n' +
        '**2. Propriétés de conservation**\n\n' +
        'Le triangle $ADC$ est le symétrique du triangle $ABC$ par rapport à la droite $(AC)$.\n' +
        'a) *Or* la symétrie axiale conserve les longueurs. On en déduit :\n' +
        '$$\n' +
        'AD = AB = 6\\text{ cm} \\qquad \\text{et} \\qquad CD = CB = 8\\text{ cm}.\n' +
        '$$\n' +
        'Le périmètre du quadrilatère (cerf-volant) $ABCD$ vaut donc :\n' +
        '$$\n' +
        '\\mathcal{P}_{ABCD} = AB + BC + CD + DA = 6 + 8 + 8 + 6 = 28\\text{ cm}.\n' +
        '$$\n\n' +
        'b) *Or* la symétrie axiale conserve les mesures d’angles. Comme $ABC$ est rectangle en $B$ ($\\widehat{ABC} = 90^\\circ$), son symétrique vérifie :\n' +
        '$$\n' +
        '\\widehat{ADC} = \\widehat{ABC} = 90^\\circ.\n' +
        '$$\n' +
        'Le triangle $ADC$ est donc **rectangle en $D$**.\n\n' +
        '**3. Aire de $ABC$ et aire de $ABCD$**\n\n' +
        '- Aire du triangle rectangle $ABC$ :\n' +
        '$$\n' +
        '\\mathcal{A}_{ABC} = \\frac{AB \\times BC}{2} = \\frac{6 \\times 8}{2} = 24\\text{ cm}^2.\n' +
        '$$\n' +
        '- *Or* la symétrie axiale conserve les aires, donc $\\mathcal{A}_{ADC} = \\mathcal{A}_{ABC} = 24\\text{ cm}^2$.\n' +
        'Les deux triangles étant accolés le long de $[AC]$ sans recouvrement, l’aire totale vaut :\n' +
        '$$\n' +
        '\\mathcal{A}_{ABCD} = 24 + 24 = 48\\text{ cm}^2.\n' +
        '$$\n\n' +
        '**4. Calcul exact de $BH$ et de la diagonale $BD$**\n\n' +
        'a) Par définition de la symétrie axiale, le point $D$ étant le symétrique de $B$ par rapport à $(AC)$, la droite $(AC)$ est la **médiatrice du segment $[BD]$**.\n' +
        'On en déduit que $(AC) \\perp (BD)$ et que $H$ est le milieu de $[BD]$, donc **$BD = 2 \\times BH$**.\n\n' +
        'b) Comme $(BH) \\perp (AC)$, $[BH]$ est la hauteur issue de $B$ dans le triangle $ABC$. L’aire de $ABC$ peut donc aussi s’écrire :\n' +
        '$$\n' +
        '\\mathcal{A}_{ABC} = \\frac{AC \\times BH}{2} = \\frac{10 \\times BH}{2} = 5 \\times BH.\n' +
        '$$\n' +
        'Or nous avons déjà trouvé $\\mathcal{A}_{ABC} = 24\\text{ cm}^2$, donc :\n' +
        '$$\n' +
        '5 \\times BH = 24 \\implies BH = \\frac{24}{5} = 4{,}8\\text{ cm}.\n' +
        '$$\n' +
        'On en déduit finalement la longueur exacte de la diagonale $[BD]$ :\n' +
        '$$\n' +
        'BD = 2 \\times 4{,}8 = 9{,}6\\text{ cm}.\n' +
        '$$',
      agregNote:
        'La technique utilisée à la question 4.b s’appelle le **double calcul d’aire** : exprimer la même aire de deux façons différentes permet de trouver une longueur cachée sans aucun théorème avancé. Retenez-la, elle rapporte des points jusqu’au Bac !'
    },

    // =========================================================================
    // CINQUIÈME (5e) — 22 nouveaux exercices (5e-1 à 5e-6)
    // =========================================================================

    // --- Chapitre 5e-1 (4 exercices : ex-5e-1-3 à ex-5e-1-6) ---
    {
      id: 'ex-5e-1-3',
      level: '5e',
      chapterId: '5e-1',
      title: 'Comparaison, opposé, encadrement et rangement de nombres relatifs',
      difficulty: 1,
      duration: '12 min',
      tags: ['Relatifs', 'Comparaison', 'Encadrement'],
      statement:
        '1. Pour chacun des nombres relatifs suivants, donner sa **distance à zéro** et son **opposé** :\n' +
        '$$\n' +
        '-7{,}4\\;;\\qquad +3{,}05\\;;\\qquad -0{,}8\\;;\\qquad 0.\n' +
        '$$\n\n' +
        '2. Compléter chaque comparaison par l’un des symboles $<$, $>$ ou $=$ en justifiant :\n' +
        '- $-5{,}4 \\;\\dots\\; -5{,}38$\n' +
        '- $-0{,}09 \\;\\dots\\; -0{,}1$\n' +
        '- $-12{,}7 \\;\\dots\\; +0{,}2$\n' +
        '- $-4{,}50 \\;\\dots\\; -4{,}5$\n\n' +
        '3. Ranger les sept nombres relatifs suivants dans l’ordre **décroissant** (du plus grand au plus petit) :\n' +
        '$$\n' +
        '-2{,}6\\;;\\quad -2{,}06\\;;\\quad 1{,}4\\;;\\quad -2{,}61\\;;\\quad -3\\;;\\quad 0{,}9\\;;\\quad -2{,}59.\n' +
        '$$\n\n' +
        '4. Encadrer chacun des nombres $-4{,}3$, $-0{,}7$ et $-12{,}01$ entre deux entiers relatifs consécutifs.',
      hints: [
        'Pour comparer deux nombres **négatifs**, l’ordre est inversé par rapport à leurs distances à zéro : le plus petit est celui qui est le plus éloigné de zéro (le plus à gauche sur une droite graduée).',
        'Pour encadrer $-4{,}3$ entre deux entiers consécutifs, visualiser la droite graduée : $-4{,}3$ se situe entre $-5$ (à gauche) et $-4$ (à droite), et non entre $-4$ et $-3$ !'
      ],
      solution:
        '**1. Distance à zéro et opposé**\n\n' +
        '| Nombre | Distance à zéro | Opposé |\n' +
        '|---|---|---|\n' +
        '| $-7{,}4$ | $7{,}4$ | $+7{,}4$ |\n' +
        '| $+3{,}05$ | $3{,}05$ | $-3{,}05$ |\n' +
        '| $-0{,}8$ | $0{,}8$ | $+0{,}8$ |\n' +
        '| $0$ | $0$ | $0$ |\n\n' +
        '**2. Comparaisons justifiées**\n\n' +
        '- **$-5{,}4 < -5{,}38$** car deux nombres négatifs sont rangés dans l’ordre inverse de leurs distances à zéro, et $5{,}40 > 5{,}38$.\n' +
        '- **$-0{,}09 > -0{,}1$** car $0{,}09 < 0{,}10$ (donc $-0{,}09$ est plus proche de zéro que $-0{,}10$).\n' +
        '- **$-12{,}7 < +0{,}2$** car tout nombre négatif est strictement inférieur à tout nombre positif.\n' +
        '- **$-4{,}50 = -4{,}5$** car le zéro en fin de partie décimale est inutile.\n\n' +
        '**3. Rangement dans l’ordre décroissant**\n\n' +
        'Classons d’abord les positifs ($1{,}4 > 0{,}9$), puis les négatifs de la plus petite distance à zéro ($2{,}06$) à la plus grande ($3$) :\n' +
        '$$\n' +
        '1{,}4 > 0{,}9 > -2{,}06 > -2{,}59 > -2{,}6 > -2{,}61 > -3.\n' +
        '$$\n\n' +
        '**4. Encadrements entre deux entiers relatifs consécutifs**\n\n' +
        '- **$-5 < -4{,}3 < -4$**\n' +
        '- **$-1 < -0{,}7 < 0$**\n' +
        '- **$-13 < -12{,}01 < -12$**',
      agregNote:
        'L’erreur n°$1$ des copies de 5e sur la question 4 consiste à écrire $-4 < -4{,}3 < -5$ (ce qui est absurde puisque $-4 > -5$ !). Pensez toujours au thermomètre : $-4{,}3^\\circ\\text{C}$ est plus froid que $-4^\\circ\\text{C}$ et moins froid que $-5^\\circ\\text{C}$.'
    },
    {
      id: 'ex-5e-1-4',
      level: '5e',
      chapterId: '5e-1',
      title: 'Sommes algébriques avec parenthèses et regroupements astucieux',
      difficulty: 2,
      duration: '15 min',
      tags: ['Relatifs', 'Somme algébrique', 'Parenthèses'],
      statement:
        '1. Calculer en simplifiant d’abord l’écriture puis en regroupant astucieusement les termes :\n' +
        '- $A = (-13) + (+27) - (-13) + (-19) - (+8)$\n' +
        '- $B = 5{,}4 - (-3{,}7) + (-8{,}4) - (+6{,}7) + (-1{,}5)$\n\n' +
        '2. Calculer les expressions comportant des parenthèses emboîtées en détaillant les étapes :\n' +
        '- $C = 14 - [(-5) + 9] - [(-8) - (-3)]$\n' +
        '- $D = -(7 - 12) + (-4 - 9) - (-6 + 11)$\n\n' +
        '3. Déterminer le nombre relatif $x$ qui rend vraie chacune des trois égalités suivantes :\n' +
        '- $(-9) + x = -2$\n' +
        '- $5 - x = 13$\n' +
        '- $x - (-7) = -4$',
      hints: [
        'Pour simplifier les signes qui se suivent : $+(+a) = +a$, $+(-a) = -a$, $-(+a) = -a$ et $-(-a) = +a$. Repérer ensuite les nombres opposés (comme $-13$ et $+13$) ou les paires qui donnent des entiers !',
        'Pour $C$ et $D$, calculer en priorité l’intérieur de chaque paire de parenthèses ou de crochets avant de gérer le signe « $-$ » situé devant.'
      ],
      solution:
        '**1. Sommes algébriques par regroupements astucieux**\n\n' +
        '- *Calcul de $A$ :* supprimons les parenthèses puis regroupons $-13$ et $+13$ (somme nulle) :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'A &= -13 + 27 + 13 - 19 - 8 \\\\\n' +
        '&= (-13 + 13) + 27 - (19 + 8) \\\\\n' +
        '&= 0 + 27 - 27 = 0.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '- *Calcul de $B$ :* regroupons les décimaux ayant le même chiffre des dixièmes :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'B &= 5{,}4 + 3{,}7 - 8{,}4 - 6{,}7 - 1{,}5 \\\\\n' +
        '&= (5{,}4 - 8{,}4) + (3{,}7 - 6{,}7) - 1{,}5 \\\\\n' +
        '&= (-3) + (-3) - 1{,}5 = -7{,}5.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '**2. Expressions à parenthèses emboîtées**\n\n' +
        '- *Calcul de $C$ :*\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'C &= 14 - [(-5) + 9] - [(-8) + 3] \\\\\n' +
        '&= 14 - (+4) - (-5) \\\\\n' +
        '&= 14 - 4 + 5 = 15.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '- *Calcul de $D$ :*\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'D &= -(7 - 12) + (-4 - 9) - (-6 + 11) \\\\\n' +
        '&= -(-5) + (-13) - (+5) \\\\\n' +
        '&= 5 - 13 - 5 = (5 - 5) - 13 = -13.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '**3. Recherche du nombre relatif manquant $x$**\n\n' +
        '- $(-9) + x = -2 \\implies x = -2 - (-9) = -2 + 9 = \\mathbf{7}$ *(vérification : $-9 + 7 = -2$)*.\n' +
        '- $5 - x = 13 \\implies x = 5 - 13 = \\mathbf{-8}$ *(vérification : $5 - (-8) = 5 + 8 = 13$)*.\n' +
        '- $x - (-7) = -4 \\iff x + 7 = -4 \\implies x = -4 - 7 = \\mathbf{-11}$ *(vérification : $-11 - (-7) = -11 + 7 = -4$)*.',
      agregNote:
        'Dans $B$, associer $5{,}4 - 8{,}4 = -3$ et $3{,}7 - 6{,}7 = -3$ élimine instantanément les décimales ! Avant de foncer tête baissée de gauche à droite, accordez-vous toujours trois secondes d’observation pour repérer les compensations.'
    },
    {
      id: 'ex-5e-1-5',
      level: '5e',
      chapterId: '5e-1',
      title: 'Distance sur une droite graduée, milieu et abscisses inconnues',
      difficulty: 3,
      duration: '18 min',
      tags: ['Droite graduée', 'Distance', 'Milieu'],
      statement:
        'Sur une droite graduée d’origine $O$ (d’abscisse $0$), on place les quatre points :\n' +
        '$$\n' +
        'A(-4{,}5)\\;;\\qquad B(2{,}5)\\;;\\qquad C(-7{,}2)\\;;\\qquad D(-1{,}8).\n' +
        '$$\n\n' +
        '1. Calculer les distances $AB$, $AC$, $CD$ et $BD$.\n\n' +
        '2. Calculer l’abscisse du milieu $M$ du segment $[AB]$, puis celle du milieu $N$ du segment $[CD]$. Que remarque-t-on à propos du point $N$ ?\n\n' +
        '3. Déterminer les abscisses de **tous** les points $P$ de la droite graduée situés à une distance exactement égale à $3{,}5$ du point $D(-1{,}8)$.\n\n' +
        '4. Soit $E$ le symétrique du point $A(-4{,}5)$ par rapport au point $B(2{,}5)$. Quelle est l’abscisse du point $E$ ? Justifier.',
      hints: [
        'Sur une droite graduée, la distance entre deux points est toujours **positive** et égale à : $(\\text{plus grande abscisse}) - (\\text{plus petite abscisse})$. L’abscisse du milieu de $[XY]$ vaut la moyenne $\\dfrac{x_X + x_Y}{2}$.',
        'Pour la question 3, il y a **deux** sens possibles à partir de $D$ : vers la droite ($+3{,}5$) et vers la gauche ($-3{,}5$) !'
      ],
      solution:
        '**1. Calculs de distances sur la droite graduée**\n\n' +
        'Rappelons que $XY = x_{\\text{max}} - x_{\\text{min}}$ :\n' +
        '- $AB = x_B - x_A = 2{,}5 - (-4{,}5) = 2{,}5 + 4{,}5 = \\mathbf{7}$.\n' +
        '- Comme $-4{,}5 > -7{,}2$, on a $AC = x_A - x_C = -4{,}5 - (-7{,}2) = -4{,}5 + 7{,}2 = \\mathbf{2{,}7}$.\n' +
        '- Comme $-1{,}8 > -7{,}2$, on a $CD = x_D - x_C = -1{,}8 - (-7{,}2) = -1{,}8 + 7{,}2 = \\mathbf{5{,}4}$.\n' +
        '- Comme $2{,}5 > -1{,}8$, on a $BD = x_B - x_D = 2{,}5 - (-1{,}8) = 2{,}5 + 1{,}8 = \\mathbf{4{,}3}$.\n\n' +
        '**2. Abscisses des milieux $M$ et $N$**\n\n' +
        '- Milieu $M$ de $[AB]$ :\n' +
        '$$\n' +
        'x_M = \\frac{x_A + x_B}{2} = \\frac{-4{,}5 + 2{,}5}{2} = \\frac{-2}{2} = -1.\n' +
        '$$\n' +
        '*(Vérification : $MA = -1 - (-4{,}5) = 3{,}5$ et $MB = 2{,}5 - (-1) = 3{,}5$.)*\n\n' +
        '- Milieu $N$ de $[CD]$ :\n' +
        '$$\n' +
        'x_N = \\frac{x_C + x_D}{2} = \\frac{-7{,}2 + (-1{,}8)}{2} = \\frac{-9}{2} = -4{,}5.\n' +
        '$$\n' +
        'On constate que $x_N = x_A = -4{,}5$, donc **$N$ est confondu avec le point $A$** : le point $A$ est le milieu exact du segment $[CD]$ *(on vérifie d’ailleurs que $AC = 2{,}7 = \\dfrac{5{,}4}{2} = \\dfrac{CD}{2}$)* !\n\n' +
        '**3. Points situés à la distance $3{,}5$ de $D(-1{,}8)$**\n\n' +
        'Il existe exactement **deux** points répondant à la condition :\n' +
        '- à droite de $D$ : $x_{P_1} = -1{,}8 + 3{,}5 = \\mathbf{1{,}7}$ ;\n' +
        '- à gauche de $D$ : $x_{P_2} = -1{,}8 - 3{,}5 = \\mathbf{-5{,}3}$.\n\n' +
        '**4. Abscisse du symétrique $E$ de $A$ par rapport à $B$**\n\n' +
        'Par définition de la symétrie par rapport à $B$, le point $B$ est le milieu du segment $[AE]$. Comme $x_A = -4{,}5 < x_B = 2{,}5$, on avance de la distance $AB = 7$ au-delà de $B$ :\n' +
        '$$\n' +
        'x_E = x_B + AB = 2{,}5 + 7 = 9{,}5.\n' +
        '$$\n' +
        '*(Vérification : $\\dfrac{x_A + x_E}{2} = \\dfrac{-4{,}5 + 9{,}5}{2} = \\dfrac{5}{2} = 2{,}5 = x_B$.)*',
      agregNote:
        'La question 3 préfigure directement l’équation avec valeur absolue étudiée en Seconde : $|x - (-1{,}8)| = 3{,}5 \\iff x \\in \\{-5{,}3\\,;\\, 1{,}7\\}$. Retenez qu’une distance n’est **jamais** négative !'
    },
    {
      id: 'ex-5e-1-6',
      level: '5e',
      chapterId: '5e-1',
      title: 'Bilan financier et géométrie d’un polygone dans un repère (Défi Majorant)',
      difficulty: 4,
      duration: '22 min',
      tags: ['Défi', 'Relatifs', 'Repère'],
      statement:
        '**Partie A — Trésorerie d’une association**\n\n' +
        'Le $1^{\\text{er}}$ octobre, le compte bancaire d’un club de théâtre présente un découvert de $45\\text{ euros}$ (soit un solde de $-45\\text{ euros}$). Au cours du mois d’octobre, les opérations suivantes sont enregistrées :\n' +
        '- versement d’une subvention municipale : $+320\\text{ euros}$ ;\n' +
        '- achat de décors : $-185{,}50\\text{ euros}$ ;\n' +
        '- vente de $18$ billets d’entrée à $7{,}50\\text{ euros}$ l’unité ;\n' +
        '- location de projecteurs : $-240\\text{ euros}$ ;\n' +
        '- remboursement d’une caution : $+60\\text{ euros}$.\n\n' +
        '1. Calculer le solde du compte au $31$ octobre.\n' +
        '2. De combien d’euros (avec signe) le solde a-t-il évolué entre le $1^{\\text{er}}$ et le $31$ octobre ?\n\n' +
        '**Partie B — Parallélogramme dans un repère orthogonal**\n\n' +
        'Dans un repère orthogonal d’unité $1\\text{ cm}$ sur chaque axe, on place les quatre points :\n' +
        '$$\n' +
        'A(-2\\,;\\, 3)\\;;\\qquad B(4\\,;\\, 3)\\;;\\qquad C(2\\,;\\, -2)\\;;\\qquad D(-4\\,;\\, -2).\n' +
        '$$\n' +
        '1. Calculer les longueurs $AB$ et $DC$. Justifier que le quadrilatère $ABCD$ est un parallélogramme.\n' +
        '2. Quelle est la hauteur de ce parallélogramme relative à la base $[AB]$ (c’est-à-dire la distance entre les droites horizontales $(AB)$ et $(DC)$) ? En déduire l’aire exacte de $ABCD$ en $\\text{cm}^2$.\n' +
        '3. Déterminer les coordonnées du centre de symétrie $I$ du parallélogramme $ABCD$.',
      hints: [
        'Pour la Partie A, calculer d’abord la recette des $18$ billets ($18 \\times 7{,}50$), puis regrouper séparément les recettes (positives) et les dépenses (négatives). L’évolution du mois vaut $\\text{solde final} - \\text{solde initial}$.',
        'Pour la Partie B, remarquer que $A$ et $B$ ont la même ordonnée ($y = 3$) et que $C$ et $D$ ont la même ordonnée ($y = -2$) : les côtés $[AB]$ et $[DC]$ sont donc horizontaux et parallèles !'
      ],
      solution:
        '**Partie A — Bilan mensuel du club de théâtre**\n\n' +
        '1. Calculons la recette de la billetterie :\n' +
        '$$\n' +
        '18 \\times 7{,}50 = 18 \\times 7 + 18 \\times 0{,}50 = 126 + 9 = 135\\text{ euros}.\n' +
        '$$\n' +
        'Le solde au $31$ octobre vaut donc :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'S &= -45 + 320 - 185{,}50 + 135 - 240 + 60 \\\\\n' +
        '&= (320 + 135 + 60) - (45 + 185{,}50 + 240) \\\\\n' +
        '&= 515 - 470{,}50 = +44{,}50\\text{ euros}.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Au $31$ octobre, le compte est créditeur de **$+44{,}50\\text{ euros}$**.\n\n' +
        '2. Évolution du solde sur le mois :\n' +
        '$$\n' +
        '44{,}50 - (-45) = 44{,}50 + 45 = +89{,}50\\text{ euros}.\n' +
        '$$\n' +
        'Le solde a augmenté de **$89{,}50\\text{ euros}$** sur le mois *(ce qui correspond bien au bilan des seules opérations d’octobre : $320 - 185{,}50 + 135 - 240 + 60 = +89{,}50\\text{ euros}$)*.\n\n' +
        '**Partie B — Étude du quadrilatère $ABCD$ dans le repère**\n\n' +
        '1. - Les points $A(-2\\,;\\, 3)$ et $B(4\\,;\\, 3)$ ont tous deux pour ordonnée $3$ : le segment $[AB]$ est horizontal (parallèle à l’axe des abscisses) et sa longueur vaut $AB = 4 - (-2) = 6\\text{ cm}$.\n' +
        '- Les points $D(-4\\,;\\, -2)$ et $C(2\\,;\\, -2)$ ont tous deux pour ordonnée $-2$ : le segment $[DC]$ est également horizontal et sa longueur vaut $DC = 2 - (-4) = 6\\text{ cm}$.\n' +
        '- *Or* les côtés opposés $[AB]$ et $[DC]$ sont parallèles (tous deux parallèles à l’axe des abscisses), de même longueur ($6\\text{ cm}$), et parcourus dans le même sens (de gauche à droite, donc $ABCD$ est non croisé). Un quadrilatère non croisé ayant deux côtés opposés parallèles et de même longueur est un **parallélogramme**.\n\n' +
        '2. La distance entre les droites horizontales d’ordonnées $3$ et $-2$ vaut :\n' +
        '$$\n' +
        'h = 3 - (-2) = 5\\text{ cm}.\n' +
        '$$\n' +
        'L’aire du parallélogramme $ABCD$ vaut donc :\n' +
        '$$\n' +
        '\\mathcal{A}_{ABCD} = \\text{base} \\times \\text{hauteur} = AB \\times h = 6 \\times 5 = 30\\text{ cm}^2.\n' +
        '$$\n\n' +
        '3. Le centre de symétrie $I$ d’un parallélogramme est le milieu commun de ses diagonales $[AC]$ et $[BD]$ :\n' +
        '$$\n' +
        'x_I = \\frac{x_A + x_C}{2} = \\frac{-2 + 2}{2} = 0\\;;\\qquad y_I = \\frac{y_A + y_C}{2} = \\frac{3 + (-2)}{2} = \\frac{1}{2} = 0{,}5.\n' +
        '$$\n' +
        '*(Vérification sur $[BD]$ : $\\dfrac{4 + (-4)}{2} = 0$ et $\\dfrac{3 + (-2)}{2} = 0{,}5$.)*\n' +
        'Le centre de symétrie a donc pour coordonnées **$I(0\\,;\\, 0{,}5)$**.',
      agregNote:
        'Dans la Partie B, la formule du milieu $\\left(\\frac{x_A + x_C}{2}\\,;\\,\\frac{y_A + y_C}{2}\\right)$ donne une vérification infaillible : si les deux diagonales $[AC]$ et $[BD]$ ont le même milieu, cela confirme à nouveau que $ABCD$ est bien un parallélogramme !'
    },

    // --- Chapitre 5e-2 (4 exercices : ex-5e-2-3 à ex-5e-2-6) ---
    {
      id: 'ex-5e-2-3',
      level: '5e',
      chapterId: '5e-2',
      title: 'Enchaînements d’opérations avec crochets et traits de fraction',
      difficulty: 1,
      duration: '12 min',
      tags: ['Priorités opératoires', 'Crochets', 'Quotient'],
      statement:
        '1. Calculer les expressions suivantes en détaillant chaque étape de priorité :\n' +
        '- $A = 45 - [3 \\times (12 - 7) + 4 \\times 2]$\n' +
        '- $B = [18 + 2 \\times (9 - 4)] \\div (11 - 4)$\n' +
        '- $C = \\dfrac{36 - 4 \\times 3}{2 \\times (5 - 2)} + \\dfrac{15 + 9}{8 - 2}$\n\n' +
        '2. Traduire l’expression $D = 5 \\times (8 + 3) - 12$ par une phrase précise en français utilisant le vocabulaire des opérations (*différence*, *produit*, *somme*), puis calculer $D$.\n\n' +
        '3. En plaçant judicieusement des parenthèses dans l’expression $18 - 6 \\div 2 + 1$, obtenir successivement les trois résultats suivants :\n' +
        'a) $7$ ; b) $16$ ; c) $4$.',
      hints: [
        'Un grand trait de fraction joue exactement le rôle de parenthèses autour du numérateur et autour du dénominateur : calculer le haut et le bas séparément avant d’effectuer la division.',
        'Pour la question 2, le nom d’une expression est toujours donné par la **dernière** opération que l’on effectuerait si on la calculait !'
      ],
      solution:
        '**1. Calculs enchaînés avec crochets et quotients**\n\n' +
        '- *Calcul de $A$ :* on commence par la parenthèse la plus intérieure $(12 - 7)$, puis les multiplications dans les crochets :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'A &= 45 - [3 \\times 5 + 4 \\times 2] \\\\\n' +
        '&= 45 - [15 + 8] \\\\\n' +
        '&= 45 - 23 = 22.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '- *Calcul de $B$ :*\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'B &= [18 + 2 \\times 5] \\div 7 \\\\\n' +
        '&= [18 + 10] \\div 7 \\\\\n' +
        '&= 28 \\div 7 = 4.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '- *Calcul de $C$ :* chaque trait de fraction isole son numérateur et son dénominateur :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'C &= \\frac{36 - 12}{2 \\times 3} + \\frac{24}{6} \\\\\n' +
        '&= \\frac{24}{6} + 4 = 4 + 4 = 8.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '**2. Traduction en français et calcul de $D$**\n\n' +
        'La dernière opération effectuée dans $D = 5 \\times (8 + 3) - 12$ est la soustraction : $D$ est donc **la différence entre le produit de $5$ par la somme de $8$ et de $3$, et $12$**.\n' +
        'Sa valeur vaut :\n' +
        '$$\n' +
        'D = 5 \\times 11 - 12 = 55 - 12 = 43.\n' +
        '$$\n\n' +
        '**3. Placement de parenthèses dans $18 - 6 \\div 2 + 1$**\n\n' +
        '- a) $(18 - 6) \\div 2 + 1 = 12 \\div 2 + 1 = 6 + 1 = \\mathbf{7}$.\n' +
        '- b) $18 - (6 \\div 2) + 1 = 18 - 3 + 1 = \\mathbf{16}$ *(les parenthèses sont même facultatives ici car la division est déjà prioritaire !)*.\n' +
        '- c) $(18 - 6) \\div (2 + 1) = 12 \\div 3 = \\mathbf{4}$.',
      agregNote:
        'Savoir reconnaître instantanément si une expression est une *somme*, une *différence*, un *produit* ou un *quotient* est fondamental : plus tard en calcul littéral, c’est exactement ce qui indique s’il faut **développer** (un produit) ou **factoriser** (une somme) !'
    },
    {
      id: 'ex-5e-2-4',
      level: '5e',
      chapterId: '5e-2',
      title: 'Calcul mental par distributivité et factorisation $ka + kb$',
      difficulty: 2,
      duration: '15 min',
      tags: ['Distributivité', 'Factorisation', 'Calcul mental'],
      statement:
        '1. Calculer astucieusement sans calculatrice en explicitant l’utilisation de la simple distributivité (développement ou factorisation) :\n' +
        '- $E = 37 \\times 99$\n' +
        '- $F = 24 \\times 102$\n' +
        '- $G = 17{,}4 \\times 63 + 17{,}4 \\times 37$\n' +
        '- $H = 4{,}8 \\times 125 - 4{,}8 \\times 25$\n\n' +
        '2. Factoriser au maximum chacune des expressions littérales suivantes en mettant en évidence le plus grand facteur commun :\n' +
        '- $I = 9x + 27$\n' +
        '- $J = 15y - 10$\n' +
        '- $K = 8a + 12b - 4$\n' +
        '- $L = 7x + x$\n' +
        '- $M = 5t^2 + 15t$',
      hints: [
        'Pour $E$ et $F$, écrire $99 = 100 - 1$ et $102 = 100 + 2$, puis développer $k(a \\pm b) = ka \\pm kb$. Pour $G$ et $H$, repérer le facteur commun et factoriser !',
        'Dans $K = 8a + 12b - 4$ et $L = 7x + x$, ne jamais oublier le facteur $1$ caché : $4 = 4 \\times 1$ et $x = 1 \\times x$ !'
      ],
      solution:
        '**1. Calcul mental par simple distributivité**\n\n' +
        '- $E = 37 \\times (100 - 1) = 37 \\times 100 - 37 \\times 1 = 3\\,700 - 37 = \\mathbf{3\\,663}$.\n' +
        '- $F = 24 \\times (100 + 2) = 24 \\times 100 + 24 \\times 2 = 2\\,400 + 48 = \\mathbf{2\\,448}$.\n' +
        '- $G = 17{,}4 \\times (63 + 37) = 17{,}4 \\times 100 = \\mathbf{1\\,740}$.\n' +
        '- $H = 4{,}8 \\times (125 - 25) = 4{,}8 \\times 100 = \\mathbf{480}$.\n\n' +
        '**2. Factorisations maximales**\n\n' +
        '- $I = 9 \\times x + 9 \\times 3 = \\mathbf{9(x + 3)}$.\n' +
        '- $J = 5 \\times 3y - 5 \\times 2 = \\mathbf{5(3y - 2)}$.\n' +
        '- $K = 4 \\times 2a + 4 \\times 3b - 4 \\times 1 = \\mathbf{4(2a + 3b - 1)}$.\n' +
        '- $L = 7 \\times x + 1 \\times x = x(7 + 1) = \\mathbf{8x}$ *(c’est précisément la factorisation qui justifie la règle de réduction des termes en $x$ !)*.\n' +
        '- $M = 5t \\times t + 5t \\times 3 = \\mathbf{5t(t + 3)}$.',
      agregNote:
        'Pour être certain à $100\\,\\%$ de ne jamais faire d’erreur lors d’une factorisation, redéveloppez mentalement votre résultat : $4(2a + 3b - 1) = 8a + 12b - 4$. Si vous aviez oublié le « $-1$ », vous auriez perdu le terme « $-4$ » !'
    },
    {
      id: 'ex-5e-2-5',
      level: '5e',
      chapterId: '5e-2',
      title: 'Expressions littérales en géométrie : périmètres et aires paramétrés',
      difficulty: 3,
      duration: '18 min',
      tags: ['Calcul littéral', 'Géométrie', 'Périmètre et aire'],
      statement:
        'Soit $x$ un nombre strictement positif (en centimètres). On considère deux figures :\n' +
        '- un rectangle $ABCD$ de longueur $AB = 2x + 2$ et de largeur $AD = 4$ ;\n' +
        '- un carré $EFGH$ de côté $EF = x + 3$.\n\n' +
        '1. Exprimer en fonction de $x$, sous forme développée et réduite :\n' +
        'a) le périmètre $\\mathcal{P}_1$ du rectangle $ABCD$ ;\n' +
        'b) le périmètre $\\mathcal{P}_2$ du carré $EFGH$.\n\n' +
        '2. Que remarque-t-on en comparant $\\mathcal{P}_1$ et $\\mathcal{P}_2$ ? Cette propriété est-elle vraie pour **toute** valeur de $x > 0$ ?\n\n' +
        '3. Exprimer en fonction de $x$ l’aire $\\mathcal{A}_1$ du rectangle $ABCD$ sous forme développée et réduite.\n\n' +
        '4. Calculer l’aire $\\mathcal{A}_1$ du rectangle et l’aire $\\mathcal{A}_2 = (x + 3)^2$ du carré pour $x = 1$, puis pour $x = 3$, puis pour $x = 5$. Les deux figures ont-elles toujours la même aire ?',
      hints: [
        'Le périmètre d’un rectangle de côtés $L$ et $\\ell$ vaut $2 \\times (L + \\ell)$ : ne pas oublier de mettre des parenthèses autour de la somme $(2x + 2) + 4$ avant de multiplier par $2$ !',
        'Pour comparer deux expressions littérales pour toutes les valeurs de $x$, il faut comparer leurs formes **développées et réduites**.'
      ],
      solution:
        '**1. Périmètres en fonction de $x$**\n\n' +
        'a) Périmètre du rectangle $ABCD$ :\n' +
        '$$\n' +
        '\\mathcal{P}_1 = 2 \\times (AB + AD) = 2 \\times (2x + 2 + 4) = 2(2x + 6) = 4x + 12.\n' +
        '$$\n' +
        'b) Périmètre du carré $EFGH$ :\n' +
        '$$\n' +
        '\\mathcal{P}_2 = 4 \\times EF = 4(x + 3) = 4x + 12.\n' +
        '$$\n\n' +
        '**2. Comparaison des périmètres**\n\n' +
        'On obtient $\\mathcal{P}_1 = 4x + 12$ et $\\mathcal{P}_2 = 4x + 12$ : les deux expressions littérales sont **strictement identiques**.\n' +
        'Par conséquent, le rectangle $ABCD$ et le carré $EFGH$ ont **toujours exactement le même périmètre**, quelle que soit la valeur choisie pour $x > 0$ !\n\n' +
        '**3. Aire $\\mathcal{A}_1$ du rectangle $ABCD$**\n\n' +
        '$$\n' +
        '\\mathcal{A}_1 = AD \\times AB = 4(2x + 2) = 8x + 8.\n' +
        '$$\n\n' +
        '**4. Comparaison des aires pour $x = 1$, $x = 3$ et $x = 5$**\n\n' +
        '- *Pour $x = 1$ :* $\\mathcal{A}_1 = 8 \\times 1 + 8 = 16\\text{ cm}^2$ et $\\mathcal{A}_2 = (1 + 3)^2 = 4^2 = 16\\text{ cm}^2$. *(C’est logique : pour $x = 1$, le rectangle a pour côtés $4$ et $4$, c’est le même carré !)*\n' +
        '- *Pour $x = 3$ :* $\\mathcal{A}_1 = 8 \\times 3 + 8 = 32\\text{ cm}^2$ et $\\mathcal{A}_2 = (3 + 3)^2 = 6^2 = 36\\text{ cm}^2$.\n' +
        '- *Pour $x = 5$ :* $\\mathcal{A}_1 = 8 \\times 5 + 8 = 48\\text{ cm}^2$ et $\\mathcal{A}_2 = (5 + 3)^2 = 8^2 = 64\\text{ cm}^2$.\n\n' +
        'Non, les deux figures **n’ont pas toujours la même aire** : dès que $x \\neq 1$, le carré a une aire strictement supérieure à celle du rectangle bien qu’ils aient exactement le même périmètre !',
      agregNote:
        'Ce phénomène illustre un théorème célèbre appelé l’**inégalité isopérimétrique** : parmi tous les rectangles de même périmètre, c’est toujours le **carré** qui enferme la plus grande aire ! En 3e, les identités remarquables vous permettront de le prouver en une ligne : $\\mathcal{A}_2 - \\mathcal{A}_1 = (x + 3)^2 - (8x + 8) = x^2 - 2x + 1 = (x - 1)^2 \\ge 0$.'
    },
    {
      id: 'ex-5e-2-6',
      level: '5e',
      chapterId: '5e-2',
      title: 'Démonstrations littérales de divisibilité par $3$, $9$ et $11$ (Défi Majorant)',
      difficulty: 4,
      duration: '22 min',
      tags: ['Défi', 'Calcul littéral', 'Arithmétique'],
      statement:
        '1. **Somme de trois entiers consécutifs :**\n' +
        'a) Calculer $4 + 5 + 6$, puis $11 + 12 + 13$, puis $29 + 30 + 31$. Que remarque-t-on quant à la divisibilité par $3$ de ces trois sommes ?\n' +
        'b) Soit $n$ un nombre entier quelconque. Exprimer en fonction de $n$ les deux entiers qui suivent immédiatement $n$, calculer leur somme $S = n + (n + 1) + (n + 2)$, puis **factoriser** $S$ par $3$ pour démontrer que la somme de trois entiers consécutifs est toujours divisible par $3$.\n\n' +
        '2. **Différence entre un nombre à deux chiffres et son « renversé » :**\n' +
        'On considère un nombre entier à deux chiffres dont le chiffre des dizaines est $a$ et le chiffre des unités est $b$ (avec $1 \\le a \\le 9$, $0 \\le b \\le 9$ et $a > b$). Son « renversé » est le nombre obtenu en échangeant ses deux chiffres (par exemple le renversé de $72$ est $27$).\n' +
        'a) Calculer $72 - 27$ et $94 - 49$, puis vérifier que chaque résultat est divisible par $9$.\n' +
        'b) Expliquer pourquoi le nombre initial s’écrit $10a + b$ et son renversé s’écrit $10b + a$.\n' +
        'c) Calculer $(10a + b) - (10b + a)$, réduire l’expression puis factoriser par $9$. Conclure.\n\n' +
        '3. **Bonus :** En utilisant la même méthode, démontrer que la **somme** d’un nombre à deux chiffres et de son renversé est toujours divisible par $11$.',
      hints: [
        'Pour prouver qu’un entier est divisible par $3$ (ou par $9$, ou par $11$), il suffit de réussir à l’écrire sous la forme $3 \\times (\\text{un entier})$ (ou $9 \\times (\\text{un entier})$) grâce à une factorisation !',
        'Dans la question 2.c, attention au signe « $-$ » devant les parenthèses : soustraire $(10b + a)$, c’est soustraire $10b$ **et** soustraire $a$ : $(10a + b) - (10b + a) = 10a + b - 10b - a$.'
      ],
      solution:
        '**1. Somme de trois entiers consécutifs**\n\n' +
        'a) $4 + 5 + 6 = 15 = 3 \\times 5$ ; $11 + 12 + 13 = 36 = 3 \\times 12$ ; $29 + 30 + 31 = 90 = 3 \\times 30$. Ces trois sommes sont toutes des multiples de $3$ (et valent même le triple du nombre central !).\n\n' +
        'b) Les deux entiers suivant immédiatement $n$ sont $n + 1$ et $n + 2$. Leur somme vaut :\n' +
        '$$\n' +
        'S = n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1).\n' +
        '$$\n' +
        'Comme $n + 1$ est un nombre entier, $S$ est le produit de $3$ par un entier : la somme de trois entiers consécutifs est donc **toujours divisible par $3$**.\n\n' +
        '**2. Différence entre un nombre à deux chiffres et son renversé**\n\n' +
        'a) $72 - 27 = 45 = 9 \\times 5$ et $94 - 49 = 45 = 9 \\times 5$ : les deux différences sont divisibles par $9$.\n\n' +
        'b) Par définition de la numération décimale de position, $a$ dizaines et $b$ unités valent $10a + b$. En échangeant les deux chiffres, on obtient $b$ dizaines et $a$ unités, soit $10b + a$.\n\n' +
        'c) Calculons la différence :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '(10a + b) - (10b + a) &= 10a + b - 10b - a \\\\\n' +
        '&= 9a - 9b \\\\\n' +
        '&= 9(a - b).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Comme $a$ et $b$ sont des entiers avec $a > b$, $a - b$ est un entier positif non nul, donc $9(a - b)$ est **toujours divisible par $9$** !\n\n' +
        '**3. Somme d’un nombre à deux chiffres et de son renversé**\n\n' +
        '$$\n' +
        '(10a + b) + (10b + a) = 11a + 11b = 11(a + b).\n' +
        '$$\n' +
        'Comme $a + b$ est un entier, cette somme est **toujours un multiple de $11$** *(exemple : $72 + 27 = 99 = 11 \\times 9$)* !',
      agregNote:
        'Ce réflexe — traduire un entier décimal sous la forme $10a + b$ (ou $100c + 10d + u$) puis factoriser — est le socle même des preuves d’arithmétique du Brevet jusqu’aux Olympiades et à la Terminale Maths Expertes !'
    },

    // --- Chapitre 5e-3 (4 exercices : ex-5e-3-3 à ex-5e-3-6) ---
    {
      id: 'ex-5e-3-3',
      level: '5e',
      chapterId: '5e-3',
      title: 'Addition et soustraction de fractions : dénominateurs multiples et quelconques',
      difficulty: 1,
      duration: '12 min',
      tags: ['Fractions', 'Addition', 'Soustraction'],
      statement:
        'Calculer les expressions suivantes en détaillant la mise au même dénominateur, et donner chaque résultat sous la forme d’une **fraction irréductible** :\n\n' +
        '1. *Cas où un dénominateur est multiple de l’autre :*\n' +
        '- $A = \\dfrac{3}{4} + \\dfrac{5}{12}$\n' +
        '- $B = \\dfrac{7}{3} - \\dfrac{5}{9}$\n' +
        '- $C = \\dfrac{11}{15} - \\dfrac{2}{5}$\n' +
        '- $D = 3 - \\dfrac{7}{6}$\n\n' +
        '2. *Cas de dénominateurs quelconques :*\n' +
        '- $E = \\dfrac{2}{3} + \\dfrac{3}{5}$\n' +
        '- $F = \\dfrac{5}{4} - \\dfrac{2}{7}$\n' +
        '- $G = \\dfrac{7}{6} - \\dfrac{5}{8}$',
      hints: [
        'On n’additionne et on ne soustrait **jamais** les dénominateurs : on ramène d’abord les deux fractions au même dénominateur, puis on additionne ou on soustrait uniquement les numérateurs.',
        'Pour $G$, chercher le plus petit multiple commun à $6$ et $8$ : c’est $24$ (et non $6 \\times 8 = 48$, même si $48$ fonctionne aussi au prix d’une simplification finale).'
      ],
      solution:
        '**1. Dénominateurs multiples**\n\n' +
        '- $A = \\dfrac{3 \\times 3}{4 \\times 3} + \\dfrac{5}{12} = \\dfrac{9}{12} + \\dfrac{5}{12} = \\dfrac{14}{12} = \\mathbf{\\dfrac{7}{6}}$ *(simplification par $2$)*. \n' +
        '- $B = \\dfrac{7 \\times 3}{3 \\times 3} - \\dfrac{5}{9} = \\dfrac{21}{9} - \\dfrac{5}{9} = \\mathbf{\\dfrac{16}{9}}$.\n' +
        '- $C = \\dfrac{11}{15} - \\dfrac{2 \\times 3}{5 \\times 3} = \\dfrac{11}{15} - \\dfrac{6}{15} = \\dfrac{5}{15} = \\mathbf{\\dfrac{1}{3}}$ *(simplification par $5$)*.\n' +
        '- $D = \\dfrac{3}{1} - \\dfrac{7}{6} = \\dfrac{18}{6} - \\dfrac{7}{6} = \\mathbf{\\dfrac{11}{6}}$.\n\n' +
        '**2. Dénominateurs quelconques**\n\n' +
        '- *Pour $E$ (dénominateur commun $15$) :*\n' +
        '$$\n' +
        'E = \\frac{2 \\times 5}{3 \\times 5} + \\frac{3 \\times 3}{5 \\times 3} = \\frac{10}{15} + \\frac{9}{15} = \\frac{19}{15}.\n' +
        '$$\n\n' +
        '- *Pour $F$ (dénominateur commun $28$) :*\n' +
        '$$\n' +
        'F = \\frac{5 \\times 7}{4 \\times 7} - \\frac{2 \\times 4}{7 \\times 4} = \\frac{35}{28} - \\frac{8}{28} = \\frac{27}{28}.\n' +
        '$$\n\n' +
        '- *Pour $G$ (plus petit dénominateur commun $24$) :*\n' +
        '$$\n' +
        'G = \\frac{7 \\times 4}{6 \\times 4} - \\frac{5 \\times 3}{8 \\times 3} = \\frac{28}{24} - \\frac{15}{24} = \\frac{13}{24}.\n' +
        '$$',
      agregNote:
        'En fin de calcul, vérifiez systématiquement si la fraction obtenue peut encore être simplifiée par $2$, $3$ ou $5$ : laisser $\\frac{14}{12}$ ou $\\frac{5}{15}$ fait perdre des points d’exigence au contrôle et au Brevet !'
    },
    {
      id: 'ex-5e-3-4',
      level: '5e',
      chapterId: '5e-3',
      title: 'Enchaînements de trois fractions et simplification avant calcul',
      difficulty: 2,
      duration: '15 min',
      tags: ['Fractions', 'Enchaînements', 'Simplification'],
      statement:
        'Calculer les quatre expressions suivantes et donner chaque résultat sous forme de nombre entier ou de fraction irréductible :\n\n' +
        '- $A = \\dfrac{1}{2} + \\dfrac{2}{3} - \\dfrac{3}{4}$\n' +
        '- $B = \\dfrac{5}{6} - \\dfrac{3}{10} + \\dfrac{7}{15}$\n' +
        '- $C = \\dfrac{12}{18} + \\dfrac{15}{25} - \\dfrac{14}{21}$\n' +
        '- $D = 4 - \\left(\\dfrac{5}{6} + \\dfrac{7}{9}\\right)$',
      hints: [
        'Pour $B$, le plus petit multiple commun à $6$, $10$ et $15$ est $30$ (inutile de multiplier $6 \\times 10 \\times 15 = 900$ !).',
        'Pour $C$, **observer avant de calculer** : chacune des trois fractions se simplifie très simplement avant même de chercher un dénominateur commun !'
      ],
      solution:
        '- **Calcul de $A$** (dénominateur commun $12$) :\n' +
        '$$\n' +
        'A = \\frac{6}{12} + \\frac{8}{12} - \\frac{9}{12} = \\frac{6 + 8 - 9}{12} = \\frac{5}{12}.\n' +
        '$$\n\n' +
        '- **Calcul de $B$** (dénominateur commun $30$) :\n' +
        '$$\n' +
        'B = \\frac{5 \\times 5}{6 \\times 5} - \\frac{3 \\times 3}{10 \\times 3} + \\frac{7 \\times 2}{15 \\times 2} = \\frac{25 - 9 + 14}{30} = \\frac{30}{30} = 1.\n' +
        '$$\n\n' +
        '- **Calcul de $C$** (simplification préalable !) :\n' +
        'Simplifions chaque fraction avant toute opération :\n' +
        '$$\n' +
        '\\frac{12}{18} = \\frac{2}{3}\\;(\\div 6)\\;;\\qquad \\frac{15}{25} = \\frac{3}{5}\\;(\\div 5)\\;;\\qquad \\frac{14}{21} = \\frac{2}{3}\\;(\\div 7).\n' +
        '$$\n' +
        'Les deux fractions $\\dfrac{2}{3}$ et $-\\dfrac{2}{3}$ s’annulent immédiatement :\n' +
        '$$\n' +
        'C = \\frac{2}{3} + \\frac{3}{5} - \\frac{2}{3} = \\frac{3}{5}.\n' +
        '$$\n\n' +
        '- **Calcul de $D$** (priorité aux parenthèses, dénominateur commun $18$) :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'D &= 4 - \\left(\\frac{15}{18} + \\frac{14}{18}\\right) = 4 - \\frac{29}{18} \\\\\n' +
        '&= \\frac{72}{18} - \\frac{29}{18} = \\frac{43}{18}.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '*(Comme $43$ est un nombre premier ne divisant pas $18$, la fraction $\\dfrac{43}{18}$ est irréductible.)*',
      agregNote:
        'Le calcul $C$ illustre une règle d’or de tout bon mathématicien : **simplifier AVANT de mettre au même dénominateur**. Sans ce réflexe, on aurait cherché un dénominateur commun à $18$, $25$ et $21$ ($3\\,150$ !), multipliant par dix le risque d’erreur.'
    },
    {
      id: 'ex-5e-3-5',
      level: '5e',
      chapterId: '5e-3',
      title: 'Comparaisons fines de fractions : quatre stratégies expertes',
      difficulty: 3,
      duration: '18 min',
      tags: ['Fractions', 'Comparaison', 'Raisonnement'],
      statement:
        'Sans jamais utiliser de valeur approchée décimale, comparer chacune des paires de fractions suivantes en choisissant la stratégie la plus rapide et la plus rigoureuse :\n\n' +
        '1. $\\dfrac{13}{19}$ et $\\dfrac{13}{21}$.\n\n' +
        '2. $\\dfrac{27}{28}$ et $\\dfrac{29}{27}$.\n\n' +
        '3. $\\dfrac{19}{20}$ et $\\dfrac{24}{25}$.\n\n' +
        '4. $\\dfrac{11}{24}$ et $\\dfrac{17}{32}$.\n\n' +
        '5. $\\dfrac{14}{15}$ et $\\dfrac{15}{16}$, puis ranger dans l’ordre croissant les cinq fractions :\n' +
        '$$\n' +
        '\\frac{7}{12}\\;;\\qquad \\frac{1}{2}\\;;\\qquad \\frac{5}{8}\\;;\\qquad \\frac{11}{24}\\;;\\qquad \\frac{13}{24}.\n' +
        '$$',
      hints: [
        'Pour les questions 1 à 4, nul besoin de multiplier des grands dénominateurs ! Penser aux quatre outils experts : (1) même numérateur, (2) comparaison à $1$, (3) écart à $1$ ($1 - \\text{fraction}$), (4) comparaison à $\\dfrac{1}{2}$.',
        'Pour ranger la liste de la question 5, les cinq dénominateurs ($12, 2, 8, 24, 24$) divisent tous le même entier très simple : $24$ !'
      ],
      solution:
        '**1. Même numérateur ($\\dfrac{13}{19}$ et $\\dfrac{13}{21}$)**\n\n' +
        'Lorsque deux fractions positives ont le même numérateur, la plus grande est celle qui a le **plus petit dénominateur** (on partage en moins de parts, donc chaque part est plus grande).\n' +
        'Comme $19 < 21$, on a **$\\dfrac{13}{19} > \\dfrac{13}{21}$**.\n\n' +
        '**2. Comparaison à l’unité ($\\dfrac{27}{28}$ et $\\dfrac{29}{27}$)**\n\n' +
        'On a $\\dfrac{27}{28} < 1$ (car $27 < 28$) et $\\dfrac{29}{27} > 1$ (car $29 > 27$).\n' +
        'Par transitivité, **$\\dfrac{27}{28} < \\dfrac{29}{27}$**.\n\n' +
        '**3. Comparaison par l’écart à $1$ ($\\dfrac{19}{20}$ et $\\dfrac{24}{25}$)**\n\n' +
        'Les deux fractions sont inférieures à $1$. Calculons ce qu’il manque à chacune pour atteindre $1$ :\n' +
        '$$\n' +
        '1 - \\frac{19}{20} = \\frac{1}{20} \\qquad \\text{et} \\qquad 1 - \\frac{24}{25} = \\frac{1}{25}.\n' +
        '$$\n' +
        'Comme $25 > 20$, on a $\\dfrac{1}{25} < \\dfrac{1}{20}$ : il manque moins à $\\dfrac{24}{25}$ qu’à $\\dfrac{19}{20}$ pour atteindre $1$, donc **$\\dfrac{19}{20} < \\dfrac{24}{25}$**.\n\n' +
        '**4. Comparaison au pivot $\\dfrac{1}{2}$ ($\\dfrac{11}{24}$ et $\\dfrac{17}{32}$)**\n\n' +
        'La moitié de $24$ est $12$, et la moitié de $32$ est $16$. On compare donc chaque fraction à $\\dfrac{1}{2}$ :\n' +
        '$$\n' +
        '\\frac{11}{24} < \\frac{12}{24} = \\frac{1}{2} = \\frac{16}{32} < \\frac{17}{32}.\n' +
        '$$\n' +
        'On en conclut immédiatement que **$\\dfrac{11}{24} < \\dfrac{17}{32}$**.\n\n' +
        '**5. Comparaison de $\\dfrac{14}{15}$ et $\\dfrac{15}{16}$, puis rangement**\n\n' +
        '- *Écart à $1$ :* $1 - \\dfrac{14}{15} = \\dfrac{1}{15}$ et $1 - \\dfrac{15}{16} = \\dfrac{1}{16}$. Comme $\\dfrac{1}{16} < \\dfrac{1}{15}$, on a **$\\dfrac{14}{15} < \\dfrac{15}{16}$**.\n' +
        '- *Rangement des cinq fractions sur le dénominateur commun $24$ :*\n' +
        '$$\n' +
        '\\frac{7}{12} = \\frac{14}{24}\\;;\\quad \\frac{1}{2} = \\frac{12}{24}\\;;\\quad \\frac{5}{8} = \\frac{15}{24}\\;;\\quad \\frac{11}{24}\\;;\\quad \\frac{13}{24}.\n' +
        '$$\n' +
        'Comme $11 < 12 < 13 < 14 < 15$, on obtient dans l’ordre croissant :\n' +
        '$$\n' +
        '\\frac{11}{24} < \\frac{1}{2} < \\frac{13}{24} < \\frac{7}{12} < \\frac{5}{8}.\n' +
        '$$',
      agregNote:
        'La technique du pivot ($1$ ou $\\frac{1}{2}$) et celle de l’écart à $1$ distinguent immédiatement un élève qui réfléchit d’un élève qui calcule mécaniquement : elles permettent par exemple de comparer instantanément $\\frac{2025}{2026}$ et $\\frac{2026}{2027}$ sans aucun produit géant !'
    },
    {
      id: 'ex-5e-3-6',
      level: '5e',
      chapterId: '5e-3',
      title: 'Problème de citerne d’eau de pluie et fractions complémentaires (Défi Majorant)',
      difficulty: 4,
      duration: '22 min',
      tags: ['Défi', 'Fractions', 'Problème'],
      statement:
        'Au début du mois de juillet, une citerne de récupération d’eau de pluie est remplie aux $\\dfrac{5}{6}$ de sa capacité totale.\n' +
        '- Durant la première semaine, on prélève un volume égal à $\\dfrac{1}{4}$ de la capacité totale pour arroser le potager.\n' +
        '- Durant la deuxième semaine, un orage apporte un volume égal à $\\dfrac{1}{8}$ de la capacité totale.\n' +
        '- Durant la troisième semaine, on prélève encore $\\dfrac{5}{12}$ de la capacité totale.\n\n' +
        '1. Quelle fraction irréductible de la capacité totale de la citerne reste remplie d’eau à la fin de la troisième semaine ?\n\n' +
        '2. À cet instant, la jauge indique qu’il reste exactement $420\\text{ L}$ d’eau dans la citerne. Calculer la capacité totale de la citerne en litres, puis en $\\text{m}^3$.\n\n' +
        '3. Combien de litres d’eau faudrait-il ajouter pour que la citerne soit de nouveau remplie aux $\\dfrac{3}{4}$ de sa capacité ?\n\n' +
        '4. **Question Défi :** Une seconde citerne de capacité totale $C$ est remplie aux $\\dfrac{7}{12}$. On en vide $\\dfrac{1}{3}$ de sa capacité totale, puis on y verse $150\\text{ L}$ d’eau : la citerne est alors exactement à moitié pleine ($\\dfrac{1}{2}$ de sa capacité). Quelle est la capacité totale $C$ de cette seconde citerne ?',
      hints: [
        'Toutes les fractions de la première partie portant sur la **capacité totale**, on peut les additionner et les soustraire directement sur le dénominateur commun $24$ !',
        'Pour la question 4, calculer la fraction de $C$ restante après la vidange ($\\dfrac{7}{12} - \\dfrac{1}{3}$), puis déterminer quelle fraction de $C$ représentent les $150\\text{ L}$ ajoutés pour passer de ce niveau à $\\dfrac{1}{2}$.'
      ],
      solution:
        '**1. Fraction restante à la fin de la troisième semaine**\n\n' +
        'Toutes les fractions étant exprimées par rapport à la capacité totale, mettons sur le plus petit dénominateur commun $24$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\frac{5}{6} - \\frac{1}{4} + \\frac{1}{8} - \\frac{5}{12} &= \\frac{20}{24} - \\frac{6}{24} + \\frac{3}{24} - \\frac{10}{24} \\\\\n' +
        '&= \\frac{20 - 6 + 3 - 10}{24} = \\frac{7}{24}.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Il reste donc exactement les **$\\dfrac{7}{24}$** de la capacité totale de la citerne.\n\n' +
        '**2. Capacité totale de la citerne**\n\n' +
        'Puisque $\\dfrac{7}{24}$ de la capacité correspondent à $420\\text{ L}$, un vingt-quatrième ($\\dfrac{1}{24}$) correspond à :\n' +
        '$$\n' +
        '420 \\div 7 = 60\\text{ L}.\n' +
        '$$\n' +
        'La capacité totale ($\\dfrac{24}{24}$) vaut donc :\n' +
        '$$\n' +
        '24 \\times 60 = 1\\,440\\text{ L} = 1{,}44\\text{ m}^3.\n' +
        '$$\n\n' +
        '**3. Volume à ajouter pour atteindre $\\dfrac{3}{4}$ de la capacité**\n\n' +
        '- *Méthode par les fractions :* $\\dfrac{3}{4} - \\dfrac{7}{24} = \\dfrac{18}{24} - \\dfrac{7}{24} = \\dfrac{11}{24}$, soit $11 \\times 60 =$ **$660\\text{ L}$**.\n' +
        '- *Vérification en litres :* $\\dfrac{3}{4} \\times 1\\,440 = 1\\,080\\text{ L}$, et $1\\,080 - 420 = 660\\text{ L}$.\n\n' +
        '**4. Capacité totale $C$ de la seconde citerne**\n\n' +
        '- Après avoir vidé $\\dfrac{1}{3}$ de la capacité totale en partant de $\\dfrac{7}{12}$, le niveau d’eau représente :\n' +
        '$$\n' +
        '\\frac{7}{12} - \\frac{1}{3} = \\frac{7}{12} - \\frac{4}{12} = \\frac{3}{12} = \\frac{1}{4}\n' +
        '$$\n' +
        'de la capacité $C$.\n' +
        '- En ajoutant $150\\text{ L}$, le niveau passe de $\\dfrac{1}{4}$ à $\\dfrac{1}{2}$ de la capacité $C$. Les $150\\text{ L}$ représentent donc :\n' +
        '$$\n' +
        '\\frac{1}{2} - \\frac{1}{4} = \\frac{2}{4} - \\frac{1}{4} = \\frac{1}{4}\n' +
        '$$\n' +
        'de la capacité totale $C$.\n' +
        '- Puisqu’un quart de la citerne vaut $150\\text{ L}$, sa capacité totale vaut :\n' +
        '$$\n' +
        'C = 4 \\times 150 = 600\\text{ L}.\n' +
        '$$\n' +
        '*(Vérification : départ $\\frac{7}{12} \\times 600 = 350\\text{ L}$ $\\to$ on enlève $\\frac{1}{3} \\times 600 = 200\\text{ L}$, reste $150\\text{ L}$ $\\to$ on ajoute $150\\text{ L}$, total $300\\text{ L} = \\frac{1}{2} \\times 600\\text{ L}$.)*',
      agregNote:
        'La clé d’un problème de réservoir consiste à toujours ramener chaque volume concret (ici $150\\text{ L}$) à la **différence de fractions** qu’il fait franchir : $\\frac{1}{2} - \\frac{1}{4} = \\frac{1}{4}$. On obtient alors la totalité sans même avoir besoin de poser d’équation !'
    },

    // --- Chapitre 5e-4 (4 exercices : ex-5e-4-3 à ex-5e-4-6) ---
    {
      id: 'ex-5e-4-3',
      level: '5e',
      chapterId: '5e-4',
      title: 'Symétrie centrale : centre de symétrie et propriétés de conservation',
      difficulty: 1,
      duration: '12 min',
      tags: ['Symétrie centrale', 'Centre de symétrie', 'Parallélogramme'],
      statement:
        '1. Indiquer, pour chacune des figures ci-dessous, si elle possède un **centre de symétrie**, et préciser où il se situe lorsqu’il existe :\n' +
        'a) un segment $[AB]$ ;\n' +
        'b) un triangle équilatéral ;\n' +
        'c) un rectangle ;\n' +
        'd) un parallélogramme ;\n' +
        'e) un cercle ;\n' +
        'f) les lettres capitales **H**, **N**, **A**, **Z** et **S**.\n\n' +
        '2. Soit $ABC$ un triangle tel que $AB = 5\\text{ cm}$, $BC = 7\\text{ cm}$ et $\\widehat{ABC} = 62^\\circ$, et soit $O$ un point extérieur à ce triangle. On construit le triangle $A\'B\'C\'$, symétrique du triangle $ABC$ par rapport au point $O$.\n' +
        'a) Déterminer, en citant précisément la propriété du cours, les longueurs $A\'B\'$ et $B\'C\'$, ainsi que la mesure de l’angle $\\widehat{A\'B\'C\'}$.\n' +
        'b) Quelle est la position relative des droites $(AB)$ et $(A\'B\')$ ? Justifier.\n' +
        'c) Démontrer que le quadrilatère $ABA\'B\'$ est un parallélogramme.',
      hints: [
        'Une figure admet un centre de symétrie si elle se superpose exactement à elle-même après un **demi-tour** ($180^\\circ$) autour de ce point.',
        'Pour la question 2.c, penser aux diagonales $[AA\']$ et $[BB\']$ du quadrilatère $ABA\'B\'$ : quel point est leur milieu commun ?'
      ],
      solution:
        '**1. Recherche de centres de symétrie**\n\n' +
        '- a) **Un segment $[AB]$** : **oui**, son centre de symétrie est le milieu du segment $[AB]$.\n' +
        '- b) **Un triangle équilatéral** : **non** ! Il possède trois axes de symétrie, mais **aucun triangle** ne possède de centre de symétrie (un demi-tour inverse la pointe vers le bas).\n' +
        '- c) **Un rectangle** : **oui**, le point d’intersection de ses diagonales.\n' +
        '- d) **Un parallélogramme** : **oui**, le point d’intersection de ses diagonales.\n' +
        '- e) **Un cercle** : **oui**, son centre.\n' +
        '- f) **Lettres capitales** : **H**, **N**, **Z** et **S** possèdent un centre de symétrie (au milieu de la lettre). En revanche, **A** possède un axe de symétrie vertical mais **pas de centre de symétrie**.\n\n' +
        '**2. Triangle symétrique par rapport à $O$**\n\n' +
        'a) *On sait que* $A\'$, $B\'$, $C\'$ sont les symétriques respectifs de $A$, $B$, $C$ par rapport au point $O$.\n' +
        '*Or* la symétrie centrale conserve les longueurs et les mesures d’angles.\n' +
        '*Donc* **$A\'B\' = AB = 5\\text{ cm}$**, **$B\'C\' = BC = 7\\text{ cm}$** et **$\\widehat{A\'B\'C\'} = \\widehat{ABC} = 62^\\circ$**.\n\n' +
        'b) *Or* par symétrie centrale, l’image d’une droite est une droite qui lui est parallèle.\n' +
        '*Donc* **$(AB) \\parallel (A\'B\')$**.\n\n' +
        'c) *On sait que* $A\'$ est le symétrique de $A$ par rapport à $O$ et $B\'$ est le symétrique de $B$ par rapport à $O$, donc $O$ est le milieu du segment $[AA\']$ et le milieu du segment $[BB\']$.\n' +
        '*Or* $[AA\']$ et $[BB\']$ sont les diagonales du quadrilatère $ABA\'B\'$, et si un quadrilatère a ses diagonales qui se coupent en leur milieu, alors c’est un parallélogramme.\n' +
        '*Donc* **$ABA\'B\'$ est un parallélogramme**.',
      agregNote:
        'Beaucoup d’élèves confondent **axe de symétrie** et **centre de symétrie** : le triangle équilatéral et la lettre **A** ont un axe sans centre ; à l’inverse, le parallélogramme quelconque et les lettres **N**, **Z**, **S** ont un centre sans aucun axe !'
    },
    {
      id: 'ex-5e-4-4',
      level: '5e',
      chapterId: '5e-4',
      title: 'Reconnaître un rectangle, un losange ou un carré à partir des côtés et des angles',
      difficulty: 2,
      duration: '15 min',
      tags: ['Parallélogramme', 'Rectangle', 'Carré'],
      statement:
        '1. On considère un quadrilatère $ABCD$ dont les côtés opposés sont parallèles deux à deux : $(AB) \\parallel (CD)$ et $(AD) \\parallel (BC)$. De plus, on sait que $\\widehat{BAD} = 90^\\circ$, $AB = 6\\text{ cm}$ et $AD = 4\\text{ cm}$.\n' +
        'a) Démontrer que $ABCD$ est un parallélogramme, puis qu’il est un rectangle.\n' +
        'b) En déduire les longueurs $BC$ et $CD$, ainsi que la mesure des angles $\\widehat{ABC}$, $\\widehat{BCD}$ et $\\widehat{CDA}$.\n\n' +
        '2. Soit $EFGH$ un parallélogramme tel que $EF = 5\\text{ cm}$, $FG = 5\\text{ cm}$ et $\\widehat{EFG} = 90^\\circ$.\n' +
        'Démontrer rigoureusement en deux temps que $EFGH$ est un carré.\n\n' +
        '3. **Vrai ou Faux (vigilance jury) :**\n' +
        '« Si un quadrilatère possède deux côtés consécutifs de même longueur et un angle droit, alors c’est obligatoirement un carré. »\n' +
        'Cette affirmation est-elle vraie ou fausse ? Justifier avec précision (par une preuve ou un contre-exemple construit).',
      hints: [
        'Pour passer d’un parallélogramme à un parallélogramme particulier : un angle droit $\\implies$ **rectangle** ; deux côtés consécutifs égaux $\\implies$ **losange** ; les deux propriétés réunies $\\implies$ **carré** !',
        'Pour la question 3, relire le premier mot de l’affirmation : on parle d’un « quadrilatère » quelconque, et **pas** d’un parallélogramme ! Essayer de dessiner un cerf-volant ayant un angle droit.'
      ],
      solution:
        '**1. Démonstration et propriétés du rectangle $ABCD$**\n\n' +
        'a) - *Parallélogramme :* on sait que $(AB) \\parallel (CD)$ et $(AD) \\parallel (BC)$. Or un quadrilatère dont les côtés opposés sont parallèles deux à deux est un parallélogramme. Donc $ABCD$ est un **parallélogramme**.\n' +
        '- *Rectangle :* on sait que $ABCD$ est un parallélogramme et qu’il possède un angle droit ($\\widehat{BAD} = 90^\\circ$). Or un parallélogramme qui a un angle droit est un rectangle. Donc **$ABCD$ est un rectangle**.\n\n' +
        'b) Dans un rectangle, les côtés opposés ont la même longueur et les quatre angles sont droits :\n' +
        '$$\n' +
        'BC = AD = 4\\text{ cm}\\;;\\qquad CD = AB = 6\\text{ cm}\\;;\\qquad \\widehat{ABC} = \\widehat{BCD} = \\widehat{CDA} = 90^\\circ.\n' +
        '$$\n\n' +
        '**2. Nature exacte de $EFGH$**\n\n' +
        '- *Étape 1 (losange) :* on sait que $EFGH$ est un parallélogramme et que $EF = FG = 5\\text{ cm}$ (deux côtés consécutifs de même longueur). Or un parallélogramme ayant deux côtés consécutifs égaux est un losange. Donc **$EFGH$ est un losange**.\n' +
        '- *Étape 2 (rectangle) :* on sait que $EFGH$ est un parallélogramme et que $\\widehat{EFG} = 90^\\circ$ (un angle droit). Or un parallélogramme ayant un angle droit est un rectangle. Donc **$EFGH$ est un rectangle**.\n' +
        '- *Conclusion :* un quadrilatère qui est à la fois un losange et un rectangle est un **carré**.\n\n' +
        '**3. Vrai ou Faux : l’affirmation est FAUSSE**\n\n' +
        'L’affirmation est **fausse**, car il manque l’hypothèse essentielle que le quadrilatère est un **parallélogramme**.\n' +
        '*Contre-exemple :* construisons deux segments $[AB]$ et $[AD]$ perpendiculaires en $A$ de même longueur $AB = AD = 5\\text{ cm}$ (donc $\\widehat{BAD} = 90^\\circ$ et deux côtés consécutifs égaux), puis choisissons un point $C$ sur la médiatrice de $[BD]$ tel que $CB = CD = 8\\text{ cm}$. Le quadrilatère $ABCD$ (un cerf-volant) vérifie toutes les hypothèses de l’énoncé mais n’est **pas un carré** (puisque $CB = 8\\text{ cm} \\neq 5\\text{ cm}$).',
      agregNote:
        'La question 3 dévoile le piège le plus sanctionné au collège : oublier l’étape « c’est d’abord un parallélogramme » ! Un seul angle droit ou deux côtés consécutifs égaux ne suffisent jamais pour un quadrilatère quelconque.'
    },
    {
      id: 'ex-5e-4-5',
      level: '5e',
      chapterId: '5e-4',
      title: 'Démonstration chaînée avec deux parallélogrammes accolés',
      difficulty: 3,
      duration: '20 min',
      tags: ['Parallélogramme', 'Alignement', 'Médiatrice'],
      statement:
        'Soit $ABCD$ un parallélogramme. On construit le point $E$ tel que le quadrilatère $ABEC$ soit également un parallélogramme.\n' +
        '*(Commencer par faire une figure soigneusement codée à main levée en respectant l’ordre des sommets de $ABCD$ puis de $ABEC$ !)*\n\n' +
        '1. En utilisant les propriétés du parallélogramme $ABCD$, que peut-on dire des droites $(AB)$ et $(DC)$ d’une part, et des longueurs $AB$ et $DC$ d’autre part ?\n\n' +
        '2. En utilisant les propriétés du parallélogramme $ABEC$, que peut-on dire des droites $(AB)$ et $(CE)$, et des longueurs $AB$ et $CE$ ?\n\n' +
        '3. Déduire des deux questions précédentes :\n' +
        'a) que les points $D$, $C$ et $E$ sont **alignés** ;\n' +
        'b) que le point $C$ est le **milieu** du segment $[DE]$.\n\n' +
        '4. On suppose de plus dans cette dernière question que le parallélogramme $ABCD$ est un **rectangle**.\n' +
        'Démontrer que la droite $(BC)$ est la médiatrice du segment $[DE]$, puis en déduire la nature exacte du triangle $BDE$.',
      hints: [
        'Pour prouver que trois points $D$, $C$ et $E$ sont alignés, utiliser l’axiome d’Euclide : par un même point $C$, il ne passe qu’une **seule** droite parallèle à une droite donnée $(AB)$ !',
        'Pour la question 4, si $ABCD$ est un rectangle, alors $(BC) \\perp (DC)$ ; or les droites $(DC)$ et $(DE)$ sont confondues et $C$ est le milieu de $[DE]$ !'
      ],
      solution:
        '**1. Propriétés issues du parallélogramme $ABCD$**\n\n' +
        'Dans le parallélogramme $ABCD$, les côtés opposés $[AB]$ et $[DC]$ sont parallèles et de même longueur :\n' +
        '$$\n' +
        '(AB) \\parallel (DC) \\qquad \\text{et} \\qquad AB = DC.\n' +
        '$$\n\n' +
        '**2. Propriétés issues du parallélogramme $ABEC$**\n\n' +
        'En lisant les sommets dans l’ordre $A \\to B \\to E \\to C$, les côtés opposés à $[AB]$ sont $[CE]$, donc :\n' +
        '$$\n' +
        '(AB) \\parallel (CE) \\qquad \\text{et} \\qquad AB = CE.\n' +
        '$$\n\n' +
        '**3. Alignement de $D$, $C$, $E$ et milieu $C$ de $[DE]$**\n\n' +
        'a) *Alignement :* les deux droites $(DC)$ et $(CE)$ sont toutes deux parallèles à la même droite $(AB)$ et passent par le point commun $C$.\n' +
        '*Or* par un point donné, il passe une unique droite parallèle à une droite donnée.\n' +
        '*Donc* les droites $(DC)$ et $(CE)$ sont **confondues**, ce qui prouve que les points **$D$, $C$ et $E$ sont alignés**.\n\n' +
        'b) *Milieu :* des égalités $DC = AB$ et $CE = AB$, on déduit $DC = CE$. De plus, comme $ABCD$ et $ABEC$ sont deux parallélogrammes non croisés partageant le côté $[AB]$, les points $D$ et $E$ sont situés de part et d’autre du point $C$ sur la droite $(DC)$ *(le déplacement de $A$ vers $B$ correspond à celui de $D$ vers $C$ puis de $C$ vers $E$)*. Comme $D$, $C$, $E$ sont alignés dans cet ordre et $DC = CE$, le point **$C$ est le milieu du segment $[DE]$**.\n\n' +
        '**4. Cas où $ABCD$ est un rectangle**\n\n' +
        '- *On sait que* $ABCD$ est un rectangle, donc $(BC) \\perp (DC)$. Comme $D$, $C$ et $E$ sont alignés, les droites $(DC)$ et $(DE)$ sont confondues, d’où $(BC) \\perp (DE)$.\n' +
        '- De plus, d’après la question 3.b, la droite $(BC)$ passe par le milieu $C$ du segment $[DE]$.\n' +
        '- *Or* la droite perpendiculaire à un segment passant par son milieu est sa médiatrice.\n' +
        '- *Donc* la droite **$(BC)$ est la médiatrice du segment $[DE]$**.\n' +
        '- Enfin, comme $B \\in (BC)$, tout point de la médiatrice de $[DE]$ est équidistant de $D$ et de $E$, donc **$BD = BE$** : le triangle **$BDE$ est isocèle en $B$**.',
      agregNote:
        'En Seconde, cette démonstration géométrique se traduira en une ligne par l’égalité vectorielle $\\overrightarrow{DC} = \\overrightarrow{AB} = \\overrightarrow{CE}$, qui établit simultanément l’alignement, l’ordre des points et le fait que $C$ est le milieu de $[DE]$ !'
    },
    {
      id: 'ex-5e-4-6',
      level: '5e',
      chapterId: '5e-4',
      title: 'Pavage du plan par un quadrilatère quelconque grâce à la symétrie centrale (Défi Majorant)',
      difficulty: 4,
      duration: '22 min',
      tags: ['Défi', 'Symétrie centrale', 'Pavage'],
      statement:
        'On dit qu’une figure géométrique **pave le plan** si l’on peut recouvrir entièrement le plan par des copies identiques de cette figure, sans trou ni chevauchement.\n' +
        'Un carré ou un rectangle pavent facilement le plan ; mais étonnamment, **n’importe quel quadrilatère convexe** $ABCD$ (même totalement irrégulier !) pave aussi le plan ! Démontrons-le autour d’un sommet.\n\n' +
        '1. En traçant la diagonale $[AC]$ du quadrilatère convexe $ABCD$, démontrer que la somme de ses quatre angles intérieurs vaut :\n' +
        '$$\n' +
        '\\widehat{A} + \\widehat{B} + \\widehat{C} + \\widehat{D} = 360^\\circ.\n' +
        '$$\n\n' +
        '2. On note $I$ le milieu du côté $[BC]$, et on construit le quadrilatère $Q_1 = A_1 C B D_1$, image du quadrilatère initial $Q_0 = ABCD$ par la symétrie centrale de centre $I$ (les sommets $A, B, C, D$ ayant pour images respectives $A_1, C, B, D_1$).\n' +
        'a) Justifier que $B$ et $C$ s’échangent par la symétrie de centre $I$, et expliquer pourquoi la pièce $Q_1$ s’accole exactement à $Q_0$ le long du côté $[BC]$ sans trou ni chevauchement.\n' +
        'b) Quel angle du quadrilatère initial $Q_0$ se retrouve placé au sommet $C$ dans la pièce $Q_1$ ?\n' +
        'c) Que peut-on dire des segments $[A_1 D_1]$ et $[AD]$ (position et longueur) ?\n\n' +
        '3. On construit de même la pièce $Q_2$, symétrique de $Q_0$ par rapport au milieu $J$ du côté $[CD]$ (l’image de $A$ étant notée $A_2$, et celle de $B$ étant notée $B_2$). Quel angle du quadrilatère initial se retrouve placé au sommet $C$ dans $Q_2$ ?\n\n' +
        '4. Enfin, on construit une quatrième pièce $Q_3$, symétrique de la pièce $Q_1$ par rapport au milieu $K$ du côté $[C A_1]$.\n' +
        'a) Justifier que le sommet $A_1$ de $Q_1$ a pour image le sommet $C$ dans $Q_3$, et en déduire quel angle du quadrilatère initial arrive au sommet $C$ grâce à $Q_3$.\n' +
        'b) En combinant le résultat de la question 1 avec les quatre angles réunis autour du point $C$, conclure pourquoi les quatre pièces $Q_0, Q_1, Q_2, Q_3$ ferment exactement un tour complet autour du sommet $C$ sans laisser aucun espace vide !',
      hints: [
        'Pour la question 1, la diagonale $[AC]$ partage le quadrilatère convexe $ABCD$ en deux triangles $ABC$ et $ADC$, dont la somme des angles de chacun vaut $180^\\circ$.',
        'Pour les questions 2.b, 3 et 4.a, suivre l’image de chaque sommet : la symétrie centrale conserve les mesures d’angles ! Ainsi, si $B \\mapsto C$, l’angle $\\widehat{B}$ de $Q_0$ devient l’angle au sommet $C$ de $Q_1$.'
      ],
      solution:
        '**1. Somme des angles d’un quadrilatère convexe**\n\n' +
        'La diagonale $[AC]$ découpe le quadrilatère convexe $ABCD$ en deux triangles $ABC$ et $ADC$.\n' +
        'Comme la somme des angles d’un triangle vaut $180^\\circ$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\widehat{A} + \\widehat{B} + \\widehat{C} + \\widehat{D} &= \\left(\\widehat{BAC} + \\widehat{CAD}\\right) + \\widehat{ABC} + \\left(\\widehat{BCA} + \\widehat{ACD}\\right) + \\widehat{ADC} \\\\\n' +
        '&= \\left(\\widehat{BAC} + \\widehat{ABC} + \\widehat{BCA}\\right) + \\left(\\widehat{CAD} + \\widehat{ACD} + \\widehat{ADC}\\right) \\\\\n' +
        '&= 180^\\circ + 180^\\circ = 360^\\circ.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '**2. Pièce $Q_1$, symétrique de $Q_0$ par rapport au milieu $I$ de $[BC]$**\n\n' +
        'a) Comme $I$ est le milieu du segment $[BC]$, le symétrique de $B$ par rapport à $I$ est $C$, et le symétrique de $C$ par rapport à $I$ est $B$. Le segment $[BC]$ est donc sa propre image (avec extrémités échangées), et le demi-tour envoie l’intérieur de $Q_0$ de l’autre côté de la droite $(BC)$ : la pièce $Q_1$ s’accole donc parfaitement le long de $[BC]$, sans trou ni chevauchement.\n\n' +
        'b) Par conservation des mesures d’angles, l’angle au sommet $C$ dans $Q_1$ est l’image de l’angle au sommet $B$ dans $Q_0$ : sa mesure vaut **$\\widehat{B}$**.\n\n' +
        'c) Le segment $[A_1 D_1]$ est le symétrique de $[AD]$ par rapport à $I$ : la symétrie centrale conservant les longueurs et envoyant une droite sur une droite parallèle, on a **$(A_1 D_1) \\parallel (AD)$** et **$A_1 D_1 = AD$**.\n\n' +
        '**3. Pièce $Q_2$, symétrique de $Q_0$ par rapport au milieu $J$ de $[CD]$**\n\n' +
        'Par la symétrie de centre $J$ (milieu de $[CD]$), $D$ a pour image $C$ et $C$ a pour image $D$. La pièce $Q_2$ s’accole donc exactement le long du côté $[CD]$, et l’angle au sommet $C$ dans $Q_2$ est l’image de l’angle au sommet $D$ de $Q_0$ : sa mesure vaut **$\\widehat{D}$**.\n\n' +
        '**4. Pièce $Q_3$ et fermeture parfaite autour du sommet $C$**\n\n' +
        'a) Comme $K$ est le milieu du segment $[C A_1]$, la symétrie de centre $K$ échange les points $A_1$ et $C$ (elle accole $Q_3$ à $Q_1$ le long du côté $[C A_1]$). Or l’angle au sommet $A_1$ de $Q_1$ était l’image de l’angle $\\widehat{A}$ de $Q_0$ (donc de mesure $\\widehat{A}$). Par conservation des angles, l’angle au sommet $C$ dans $Q_3$ mesure **$\\widehat{A}$**.\n' +
        '*(De plus, l’autre côté de $Q_3$ issu de $C$ est l’image de $[A_1 D_1]$ par symétrie centrale : il est donc parallèle à $[AD]$ et de longueur $AD$, tout comme le côté $[C A_2]$ de $Q_2$ ! Les deux côtés coïncident exactement.)*\n\n' +
        'b) Autour du point $C$, les quatre pièces accolées $Q_0$, $Q_1$, $Q_2$ et $Q_3$ réunissent respectivement les quatre angles :\n' +
        '$$\n' +
        '\\widehat{C} + \\widehat{B} + \\widehat{D} + \\widehat{A} = 360^\\circ.\n' +
        '$$\n' +
        'La somme vaut exactement un **tour complet** ($360^\\circ$) : les quatre quadrilatères se referment hermétiquement autour de $C$ sans aucun espace vide ni chevauchement ! En répétant ces demi-tours autour des milieux de chaque côté, on pave ainsi **tout le plan** avec n’importe quel quadrilatère convexe.',
      agregNote:
        'Ce théorème fascinant fonctionne même pour les quadrilatères **non convexes** (en pointe de flèche) ! En revanche, pour les pentagones convexes, le problème du pavage est beaucoup plus difficile et n’a été entièrement résolu qu’en $2017$ (il n’existe que $15$ familles de pentagones convexes qui pavent le plan).'
    },

    // --- Chapitre 5e-5 (3 exercices : ex-5e-5-2 à ex-5e-5-4) ---
    {
      id: 'ex-5e-5-2',
      level: '5e',
      chapterId: '5e-5',
      title: 'Inégalité triangulaire : constructibilité, alignement et valeurs possibles d’un côté',
      difficulty: 1,
      duration: '12 min',
      tags: ['Inégalité triangulaire', 'Alignement', 'Triangle isocèle'],
      statement:
        '1. Dans chacun des trois cas suivants, dire s’il est possible de construire un triangle $ABC$ non aplati, si les trois points sont alignés (en précisant alors quel point appartient au segment formé par les deux autres), ou si la construction est impossible. Justifier par un calcul clair :\n' +
        '- *Cas a :* $AB = 6{,}5\\text{ cm}$, $BC = 4{,}8\\text{ cm}$, $AC = 9{,}2\\text{ cm}$.\n' +
        '- *Cas b :* $AB = 3{,}7\\text{ cm}$, $BC = 8{,}5\\text{ cm}$, $AC = 4{,}8\\text{ cm}$.\n' +
        '- *Cas c :* $AB = 11\\text{ cm}$, $BC = 5{,}4\\text{ cm}$, $AC = 5{,}2\\text{ cm}$.\n\n' +
        '2. On souhaite construire un triangle $EFG$ non aplati dont deux côtés mesurent $EF = 5\\text{ cm}$ et $FG = 8\\text{ cm}$.\n' +
        'a) Entre quelles deux valeurs strictes la longueur $EG$ doit-elle obligatoirement se situer ?\n' +
        'b) Donner la liste complète de toutes les valeurs **entières** (en centimètres) possibles pour $EG$.\n' +
        'c) Parmi ces valeurs entières, lesquelles permettent d’obtenir un triangle $EFG$ **isocèle** ?',
      hints: [
        'Pour tester la constructibilité, repérer d’abord la **plus grande** des trois longueurs, puis la comparer à la somme des deux autres : strictement inférieure $\\to$ triangle constructible ; égale $\\to$ points alignés ; strictement supérieure $\\to$ impossible.',
        'Pour la question 2.a, il y a **deux** contraintes : $EG$ doit être strictement inférieur à la somme $EF + FG$, mais aussi strictement supérieur à la différence $FG - EF$ (sinon $FG$ serait plus grand que $EF + EG$ !).'
      ],
      solution:
        '**1. Étude des trois cas par l’inégalité triangulaire**\n\n' +
        '- *Cas a :* le plus grand côté est $AC = 9{,}2\\text{ cm}$. La somme des deux autres vaut :\n' +
        '$$\n' +
        'AB + BC = 6{,}5 + 4{,}8 = 11{,}3\\text{ cm}.\n' +
        '$$\n' +
        'Comme $9{,}2 < 11{,}3$, l’inégalité triangulaire est strictement vérifiée : le triangle $ABC$ est **constructible** (non aplati).\n\n' +
        '- *Cas b :* la plus grande longueur est $BC = 8{,}5\\text{ cm}$. La somme des deux autres vaut :\n' +
        '$$\n' +
        'BA + AC = 3{,}7 + 4{,}8 = 8{,}5\\text{ cm}.\n' +
        '$$\n' +
        'Il y a **cas d’égalité** ($BA + AC = BC$) : les trois points sont **alignés** et le point **$A$ appartient au segment $[BC]$** (triangle aplati).\n\n' +
        '- *Cas c :* la plus grande longueur est $AB = 11\\text{ cm}$. La somme des deux autres vaut :\n' +
        '$$\n' +
        'AC + CB = 5{,}2 + 5{,}4 = 10{,}6\\text{ cm}.\n' +
        '$$\n' +
        'Comme $11 > 10{,}6$, l’inégalité triangulaire n’est pas respectée : la construction est **impossible**.\n\n' +
        '**2. Encadrement du troisième côté $EG$**\n\n' +
        'a) Pour que le triangle $EFG$ soit constructible (non aplati), les trois inégalités triangulaires strictes doivent être vérifiées :\n' +
        '- $EG < EF + FG = 5 + 8 = 13\\text{ cm}$ ;\n' +
        '- $FG < EF + EG \\iff 8 < 5 + EG \\iff EG > 8 - 5 = 3\\text{ cm}$ ;\n' +
        '- (la troisième, $5 < 8 + EG$, est automatiquement vraie).\n' +
        'La longueur $EG$ doit donc vérifier :\n' +
        '$$\n' +
        '3\\text{ cm} < EG < 13\\text{ cm}.\n' +
        '$$\n\n' +
        'b) Les valeurs entières strictement comprises entre $3$ et $13$ sont :\n' +
        '$$\n' +
        '4\\;;\\; 5\\;;\\; 6\\;;\\; 7\\;;\\; 8\\;;\\; 9\\;;\\; 10\\;;\\; 11\\;;\\; 12\\quad (\\text{en cm, soit } 9\\text{ valeurs possibles}).\n' +
        '$$\n\n' +
        'c) Le triangle $EFG$ est isocèle si deux de ses côtés sont égaux, ce qui se produit pour **$EG = 5\\text{ cm}$** (triangle isocèle en $E$) ou **$EG = 8\\text{ cm}$** (triangle isocèle en $G$) — ces deux longueurs appartiennent bien à la liste précédente.',
      agregNote:
        'Retenez ce double encadrement très utile : dans tout triangle $EFG$ non aplati, $|FG - EF| < EG < FG + EF$. C’est le cœur même de l’inégalité triangulaire utilisée en analyse jusqu’en classe préparatoire !'
    },
    {
      id: 'ex-5e-5-3',
      level: '5e',
      chapterId: '5e-5',
      title: 'Angles alternes-internes, correspondants, parallélisme et alignement',
      difficulty: 3,
      duration: '18 min',
      tags: ['Angles', 'Parallélisme', 'Somme des angles'],
      statement:
        '1. **Démontrer un parallélisme :** Deux droites $(d_1)$ et $(d_2)$ sont coupées par une sécante $(\\Delta)$ respectivement en $A$ et en $B$. En $A$, l’un des angles formés par $(d_1)$ et $(\\Delta)$ mesure $124^\\circ$. En $B$, l’angle adjacent supplémentaire à l’angle correspondant à celui de $124^\\circ$ mesure $56^\\circ$.\n' +
        'Les droites $(d_1)$ et $(d_2)$ sont-elles parallèles ? Justifier rigoureusement.\n\n' +
        '2. **Trois triangles accolés et alignement :** Autour d’un sommet commun $A$, on accole sans chevauchement (dans cet ordre autour de $A$) trois triangles :\n' +
        '- le triangle $ABC$, isocèle en $A$, tel que $\\widehat{ABC} = 70^\\circ$ ;\n' +
        '- le triangle $ACD$, équilatéral ;\n' +
        '- le triangle $ADE$, isocèle en $A$, tel que $\\widehat{AED} = 50^\\circ$.\n' +
        'a) Calculer la mesure de chacun des trois angles au sommet $A$ : $\\widehat{BAC}$, $\\widehat{CAD}$ et $\\widehat{DAE}$.\n' +
        'b) Les points $B$, $A$ et $E$ sont-ils alignés ? Justifier par un calcul précis.\n\n' +
        '3. Dans la figure de la question 2, on trace la droite $(d)$ parallèle à $(BC)$ passant par $A$. Quelle est la mesure de l’angle aigu formé par la droite $(d)$ et le côté $[AB]$ (du côté extérieur au triangle $ABC$) ? Citer la propriété exacte utilisée.',
      hints: [
        'Pour la question 1, calculer d’abord la mesure de l’angle correspondant en $B$ grâce aux angles supplémentaires ($180^\\circ - 56^\\circ$), puis appliquer la réciproque des angles correspondants.',
        'Pour la question 2, dans un triangle isocèle, les deux angles à la base ont la même mesure ; dans un triangle équilatéral, chaque angle vaut $60^\\circ$. Trois points $B$, $A$, $E$ sont alignés si l’angle $\\widehat{BAE}$ est un angle plat ($180^\\circ$) !'
      ],
      solution:
        '**1. Démonstration du parallélisme de $(d_1)$ et $(d_2)$**\n\n' +
        '- En $B$, l’angle correspondant à celui de $124^\\circ$ est adjacent et supplémentaire à l’angle de $56^\\circ$. Sa mesure vaut donc :\n' +
        '$$\n' +
        '180^\\circ - 56^\\circ = 124^\\circ.\n' +
        '$$\n' +
        '- *On sait que* les droites $(d_1)$ et $(d_2)$ coupées par la sécante $(\\Delta)$ forment deux angles **correspondants** de même mesure ($124^\\circ$).\n' +
        '- *Or* si deux droites coupées par une sécante forment deux angles correspondants de même mesure, alors ces deux droites sont parallèles.\n' +
        '- *Donc* **$(d_1) \\parallel (d_2)$**.\n\n' +
        '**2. Calculs d’angles et alignement des points $B$, $A$ et $E$**\n\n' +
        'a) Calculons chaque angle au sommet $A$ en utilisant la somme des angles d’un triangle ($180^\\circ$) :\n' +
        '- *Dans $ABC$ isocèle en $A$ :* les angles à la base sont égaux, donc $\\widehat{ACB} = \\widehat{ABC} = 70^\\circ$. D’où :\n' +
        '$$\n' +
        '\\widehat{BAC} = 180^\\circ - (70^\\circ + 70^\\circ) = 180^\\circ - 140^\\circ = 40^\\circ.\n' +
        '$$\n' +
        '- *Dans $ACD$ équilatéral :* les trois angles sont égaux à $180^\\circ \\div 3 = 60^\\circ$, donc :\n' +
        '$$\n' +
        '\\widehat{CAD} = 60^\\circ.\n' +
        '$$\n' +
        '- *Dans $ADE$ isocèle en $A$ :* les angles à la base sont égaux, donc $\\widehat{ADE} = \\widehat{AED} = 50^\\circ$. D’où :\n' +
        '$$\n' +
        '\\widehat{DAE} = 180^\\circ - (50^\\circ + 50^\\circ) = 180^\\circ - 100^\\circ = 80^\\circ.\n' +
        '$$\n\n' +
        'b) Les trois angles étant adjacents sans chevauchement autour du sommet $A$, la mesure de l’angle $\\widehat{BAE}$ vaut :\n' +
        '$$\n' +
        '\\widehat{BAE} = \\widehat{BAC} + \\widehat{CAD} + \\widehat{DAE} = 40^\\circ + 60^\\circ + 80^\\circ = 180^\\circ.\n' +
        '$$\n' +
        'L’angle $\\widehat{BAE}$ étant un **angle plat**, les points **$B$, $A$ et $E$ sont alignés** !\n\n' +
        '**3. Angle formé par la parallèle $(d)$ à $(BC)$ et le côté $[AB]$**\n\n' +
        'Les droites $(d)$ et $(BC)$ sont parallèles et coupées par la sécante $(AB)$. L’angle aigu formé par $(d)$ et $[AB]$ (à l’extérieur du triangle $ABC$) et l’angle $\\widehat{ABC}$ sont **alternes-internes**.\n' +
        '*Or* deux droites parallèles coupées par une sécante forment des angles alternes-internes de même mesure.\n' +
        '*Donc* cet angle mesure **$\\widehat{ABC} = 70^\\circ$**.',
      agregNote:
        'Démontrer un alignement en prouvant qu’une somme d’angles adjacents vaut exactement $180^\\circ$ est un grand classique du Brevet (notamment avec des assemblages de triangles isocèles, équilatéraux et carrés) : ne vous fiez **jamais** à un dessin, calculez toujours la somme exacte !'
    },
    {
      id: 'ex-5e-5-4',
      level: '5e',
      chapterId: '5e-5',
      title: 'Hauteurs, double calcul d’aire et cercle circonscrit d’un triangle (Défi Majorant)',
      difficulty: 4,
      duration: '22 min',
      tags: ['Défi', 'Hauteurs', 'Médiatrices'],
      statement:
        '1. **Double calcul d’aire :** Soit $ABC$ un triangle tel que $BC = 10\\text{ cm}$, $AC = 8\\text{ cm}$, et la hauteur $[AH]$ issue de $A$ (perpendiculaire au côté $(BC)$) mesure $AH = 6\\text{ cm}$.\n' +
        'a) Calculer l’aire exacte du triangle $ABC$ en $\\text{cm}^2$.\n' +
        'b) En exprimant cette même aire à l’aide du côté $[AC]$ et de la hauteur $[BK]$ issue de $B$, calculer la longueur exacte de la hauteur $BK$.\n\n' +
        '2. **Hauteur d’un triangle obtusangle :** On considère un triangle $EFG$ tel que $EF = 7\\text{ cm}$, l’angle $\\widehat{EFG} = 120^\\circ$ (angle obtus), et la distance du point $G$ à la droite $(EF)$ vaut $4\\text{ cm}$.\n' +
        'a) Le pied $H\'$ de la hauteur issue de $G$ appartient-il au segment $[EF]$ ? Expliquer brièvement.\n' +
        'b) Calculer l’aire exacte du triangle $EFG$ en $\\text{cm}^2$.\n\n' +
        '3. **Médiatrices et triangle rectangle (Défi) :** Soit $RST$ un triangle rectangle en $R$, et $O$ le milieu du côté $[ST]$. On admet (en complétant $RST$ en un rectangle par symétrie centrale de centre $O$) que $OR = OS = OT$.\n' +
        'a) Démontrer que $O$ est le centre du cercle circonscrit au triangle $RST$.\n' +
        'b) En déduire que la médiatrice $(d)$ du côté $[RS]$ passe par le point $O$ et qu’elle est parallèle au côté $(RT)$.',
      hints: [
        'Pour la question 1.b, l’aire d’un triangle ne dépend pas du choix de la base ! On a donc $\\mathcal{A}_{ABC} = \\dfrac{BC \\times AH}{2} = \\dfrac{AC \\times BK}{2}$.',
        'Pour la question 3.b, utiliser d’abord la réciproque de la médiatrice ($OR = OS \\implies O \\in (d)$), puis la propriété de deux droites perpendiculaires à une même troisième droite $(RS)$ !'
      ],
      solution:
        '**1. Double calcul d’aire dans le triangle $ABC$**\n\n' +
        'a) Avec la base $BC = 10\\text{ cm}$ et sa hauteur associée $AH = 6\\text{ cm}$ :\n' +
        '$$\n' +
        '\\mathcal{A}_{ABC} = \\frac{BC \\times AH}{2} = \\frac{10 \\times 6}{2} = 30\\text{ cm}^2.\n' +
        '$$\n\n' +
        'b) Exprimons la même aire en prenant la base $AC = 8\\text{ cm}$ et la hauteur associée $BK$ :\n' +
        '$$\n' +
        '\\mathcal{A}_{ABC} = \\frac{AC \\times BK}{2} = \\frac{8 \\times BK}{2} = 4 \\times BK.\n' +
        '$$\n' +
        'Puisque $\\mathcal{A}_{ABC} = 30\\text{ cm}^2$, on obtient :\n' +
        '$$\n' +
        '4 \\times BK = 30 \\implies BK = \\frac{30}{4} = 7{,}5\\text{ cm}.\n' +
        '$$\n' +
        'La hauteur issue de $B$ mesure exactement **$7{,}5\\text{ cm}$**.\n\n' +
        '**2. Triangle obtusangle $EFG$**\n\n' +
        'a) L’angle $\\widehat{EFG} = 120^\\circ$ étant **obtus** ($> 90^\\circ$), la perpendiculaire à $(EF)$ passant par $G$ coupe la droite $(EF)$ **à l’extérieur du segment $[EF]$** (sur le prolongement au-delà de $F$). Le pied $H\'$ n’appartient donc pas au segment $[EF]$.\n\n' +
        'b) La formule de l’aire reste intégralement valable même lorsque la hauteur est extérieure au triangle :\n' +
        '$$\n' +
        '\\mathcal{A}_{EFG} = \\frac{EF \\times GH\'}{2} = \\frac{7 \\times 4}{2} = 14\\text{ cm}^2.\n' +
        '$$\n\n' +
        '**3. Cercle circonscrit et médiatrice dans le triangle rectangle $RST$**\n\n' +
        'a) Par hypothèse, $OR = OS = OT$ : les trois sommets $R$, $S$ et $T$ sont tous situés à la même distance du point $O$. Ils appartiennent donc au cercle de centre $O$ et de rayon $OS$, qui n’est autre que le **cercle circonscrit au triangle $RST$** *(son diamètre est l’hypoténuse $[ST]$ !)*.\n\n' +
        'b) - *Appartenance de $O$ à $(d)$ :* on sait que $OR = OS$. Or tout point équidistant des extrémités d’un segment appartient à sa médiatrice. Donc **$O \\in (d)$**.\n' +
        '- *Parallélisme de $(d)$ et $(RT)$ :* par définition de la médiatrice, $(d) \\perp (RS)$. De plus, le triangle $RST$ étant rectangle en $R$, on a $(RT) \\perp (RS)$.\n' +
        '*Or* deux droites perpendiculaires à une même troisième droite sont parallèles entre elles.\n' +
        '*Donc* **$(d) \\parallel (RT)$**.',
      agregNote:
        'Dans la question 3, vous venez d’anticiper deux théorèmes majeurs de 4e : le cercle circonscrit à un triangle rectangle a pour diamètre son hypoténuse, et la droite passant par le milieu d’un côté parallèlement à un deuxième côté coupe le troisième en son milieu (théorème des milieux) !'
    },

    // --- Chapitre 5e-6 (3 exercices : ex-5e-6-2 à ex-5e-6-4) ---
    {
      id: 'ex-5e-6-2',
      level: '5e',
      chapterId: '5e-6',
      title: 'Ratios à deux et trois termes : écrans, mélanges et partages',
      difficulty: 1,
      duration: '15 min',
      tags: ['Ratio', 'Proportionnalité', 'Mélanges'],
      statement:
        '1. **Format d’écran :** Un écran de télévision respecte le ratio $\\text{largeur} : \\text{hauteur}$ de $16 : 9$. Sachant que sa largeur mesure $48\\text{ cm}$, quelle est sa hauteur ?\n\n' +
        '2. **Vinaigrette :** On prépare $240\\text{ mL}$ de vinaigrette en mélangeant de l’huile et du vinaigre selon le ratio $3 : 1$. Quel volume d’huile et quel volume de vinaigre faut-il verser ?\n\n' +
        '3. **Mortier et béton (ratio à 3 termes) :** Un maçon fabrique du béton en mélangeant du ciment, du sable et du gravier selon le ratio en masses $1 : 2 : 3$.\n' +
        'a) Quelles masses de ciment, de sable et de gravier faut-il pour obtenir $420\\text{ kg}$ de béton ?\n' +
        'b) S’il utilise un sac entier de $35\\text{ kg}$ de ciment en respectant exactement ce ratio, quelles masses de sable et de gravier doit-il ajouter, et quelle masse totale de béton obtiendra-t-il ?\n\n' +
        '4. **Simplifier un ratio :** Dans une classe de $28$ élèves, on compte $16$ filles et $12$ garçons. Exprimer le ratio $\\text{filles} : \\text{garçons}$ sous sa forme la plus simple (avec des entiers les plus petits possibles).',
      hints: [
        'Dire que deux grandeurs $a$ et $b$ sont dans le ratio $16 : 9$ signifie que $\\dfrac{a}{16} = \\dfrac{b}{9}$ : on calcule la valeur d’**une part** ($48 \\div 16 = 3\\text{ cm}$), puis on multiplie par $9$ !',
        'Pour un partage d’un total selon le ratio $1 : 2 : 3$, sommer d’abord les termes du ratio ($1 + 2 + 3 = 6$ parts) pour trouver la masse d’une part.'
      ],
      solution:
        '**1. Hauteur de l’écran au ratio $16 : 9$**\n\n' +
        'La largeur de $48\\text{ cm}$ correspond à $16$ parts, donc $1$ part vaut :\n' +
        '$$\n' +
        '48 \\div 16 = 3\\text{ cm}.\n' +
        '$$\n' +
        'La hauteur correspond à $9$ parts, soit $9 \\times 3 =$ **$27\\text{ cm}$**.\n\n' +
        '**2. Vinaigrette au ratio $3 : 1$**\n\n' +
        'Le mélange comprend $3 + 1 = 4$ parts égales pour un total de $240\\text{ mL}$.\n' +
        'Une part vaut $240 \\div 4 = 60\\text{ mL}$. Il faut donc :\n' +
        '- Huile ($3$ parts) : $3 \\times 60 =$ **$180\\text{ mL}$** ;\n' +
        '- Vinaigre ($1$ part) : $1 \\times 60 =$ **$60\\text{ mL}$**.\n\n' +
        '**3. Béton au ratio $1 : 2 : 3$**\n\n' +
        'a) Nombre total de parts : $1 + 2 + 3 = 6$ parts. Masse d’une part : $420 \\div 6 = 70\\text{ kg}$.\n' +
        'Pour $420\\text{ kg}$ de béton, il faut :\n' +
        '- Ciment ($1$ part) : **$70\\text{ kg}$** ;\n' +
        '- Sable ($2$ parts) : $2 \\times 70 =$ **$140\\text{ kg}$** ;\n' +
        '- Gravier ($3$ parts) : $3 \\times 70 =$ **$210\\text{ kg}$**.\n' +
        '*(Vérification : $70 + 140 + 210 = 420\\text{ kg}$.)*\n\n' +
        'b) Si le ciment ($1$ part) pèse $35\\text{ kg}$, alors :\n' +
        '- Sable ($2$ parts) : $2 \\times 35 =$ **$70\\text{ kg}$** ;\n' +
        '- Gravier ($3$ parts) : $3 \\times 35 =$ **$105\\text{ kg}$** ;\n' +
        '- Masse totale de béton ($6$ parts) : $6 \\times 35 =$ **$210\\text{ kg}$** *(vérification : $35 + 70 + 105 = 210\\text{ kg}$)*.\n\n' +
        '**4. Simplification du ratio $16 : 12$**\n\n' +
        'Divisons les deux termes par leur plus grand diviseur commun, qui est $4$ :\n' +
        '$$\n' +
        '16 : 12 = (16 \\div 4) : (12 \\div 4) = 4 : 3.\n' +
        '$$\n' +
        'Le ratio simplifié $\\text{filles} : \\text{garçons}$ est **$4 : 3$**.',
      agregNote:
        'L’ordre des termes dans un ratio est **capital** : un ratio huile : vinaigre de $3 : 1$ n’a rien à voir avec $1 : 3$ ! Toujours vérifier que le nombre total de parts divise bien la quantité totale et que la somme des parts calculées redonne exactement le total.'
    },
    {
      id: 'ex-5e-6-3',
      level: '5e',
      chapterId: '5e-6',
      title: 'Tableau d’effectifs, fréquences, diagramme circulaire et moyenne pondérée',
      difficulty: 3,
      duration: '18 min',
      tags: ['Statistiques', 'Fréquences', 'Moyenne pondérée'],
      statement:
        'Une enquête menée auprès de tous les adhérents d’un club sportif recense le nombre de séances d’entraînement effectuées par semaine :\n\n' +
        '| Nombre de séances par semaine | $1$ | $2$ | $3$ | $4$ | $5$ |\n' +
        '|---|---|---|---|---|---|\n' +
        '| Effectif (nombre d’adhérents) | $8$ | $16$ | $12$ | $10$ | $4$ |\n\n' +
        '1. Calculer l’effectif total $N$ des adhérents du club.\n\n' +
        '2. Calculer la **fréquence** de chaque catégorie sous forme de fraction irréductible, puis en pourcentage. Vérifier que la somme des fréquences vaut $100\\,\\%$.\n\n' +
        '3. Calculer le nombre moyen de séances d’entraînement par semaine dans ce club.\n\n' +
        '4. On représente cette répartition à l’aide d’un **diagramme circulaire** (angle total de $360^\\circ$). Calculer la mesure exacte de l’angle au centre du secteur correspondant à « $2$ séances », puis de celui correspondant à « $3$ séances ».\n\n' +
        '5. **Approfondissement :** Un nouveau groupe de $10$ compétiteurs rejoint le club ; ils s’entraînent tous $5$ fois par semaine. Calculer la nouvelle moyenne du club *(piège classique : ne surtout pas faire la moyenne entre l’ancienne moyenne et $5$ !)*.',
      hints: [
        'La fréquence d’une valeur vaut $\\dfrac{\\text{effectif}}{\\text{effectif total}}$. L’angle d’un secteur dans un diagramme circulaire est proportionnel à la fréquence : $\\text{angle} = \\text{fréquence} \\times 360^\\circ$.',
        'Pour la question 5, calculer la nouvelle somme totale des séances (ancienne somme $+ 10 \\times 5$) et diviser par le nouvel effectif total ($50 + 10 = 60$) !'
      ],
      solution:
        '**1. Effectif total $N$**\n\n' +
        '$$\n' +
        'N = 8 + 16 + 12 + 10 + 4 = 50\\text{ adhérents.}\n' +
        '$$\n\n' +
        '**2. Tableau des fréquences (fractions irréductibles et pourcentages)**\n\n' +
        'Comme $N = 50$, multiplier numérateur et dénominateur par $2$ donne directement le pourcentage :\n\n' +
        '| Séances | Effectif | Fréquence (fraction) | Fréquence (en %) |\n' +
        '|---|---|---|---|\n' +
        '| $1$ | $8$ | $\\dfrac{8}{50} = \\dfrac{4}{25}$ | $16\\,\\%$ |\n' +
        '| $2$ | $16$ | $\\dfrac{16}{50} = \\dfrac{8}{25}$ | $32\\,\\%$ |\n' +
        '| $3$ | $12$ | $\\dfrac{12}{50} = \\dfrac{6}{25}$ | $24\\,\\%$ |\n' +
        '| $4$ | $10$ | $\\dfrac{10}{50} = \\dfrac{1}{5}$ | $20\\,\\%$ |\n' +
        '| $5$ | $4$ | $\\dfrac{4}{50} = \\dfrac{2}{25}$ | $8\\,\\%$ |\n\n' +
        '*Vérification :* $16\\,\\% + 32\\,\\% + 24\\,\\% + 20\\,\\% + 8\\,\\% = 100\\,\\%$.\n\n' +
        '**3. Nombre moyen de séances par semaine**\n\n' +
        'Calculons la moyenne pondérée par les effectifs :\n' +
        '$$\n' +
        '\\bar{x} = \\frac{1 \\times 8 + 2 \\times 16 + 3 \\times 12 + 4 \\times 10 + 5 \\times 4}{50} = \\frac{8 + 32 + 36 + 40 + 20}{50} = \\frac{136}{50} = 2{,}72.\n' +
        '$$\n' +
        'Les adhérents effectuent en moyenne **$2{,}72$ séances par semaine** *(valeur bien comprise entre $1$ et $5$)*.\n\n' +
        '**4. Angles du diagramme circulaire**\n\n' +
        '- Catégorie « $2$ séances » ($32\\,\\%$) : $0{,}32 \\times 360^\\circ =$ **$115{,}2^\\circ$**.\n' +
        '- Catégorie « $3$ séances » ($24\\,\\%$) : $0{,}24 \\times 360^\\circ =$ **$86{,}4^\\circ$**.\n\n' +
        '**5. Nouvelle moyenne après l’arrivée des $10$ compétiteurs**\n\n' +
        '- Nouvel effectif total : $N\' = 50 + 10 = 60$ adhérents.\n' +
        '- Nouvelle somme totale des séances : $136 + 10 \\times 5 = 136 + 50 = 186$ séances.\n' +
        '- Nouvelle moyenne pondérée :\n' +
        '$$\n' +
        '\\bar{x}\' = \\frac{186}{60} = \\frac{31}{10} = 3{,}1.\n' +
        '$$\n' +
        'La nouvelle moyenne du club est de **$3{,}1$ séances par semaine**.',
      agregNote:
        'Pourquoi la moyenne naïve $\\frac{2{,}72 + 5}{2} = 3{,}86$ est-elle fausse à la question 5 ? Parce que les deux groupes n’ont pas le même effectif ($50$ contre $10$) ! On ne fait **jamais** la moyenne de deux moyennes sans les pondérer par leurs effectifs respectifs : $\\frac{50 \\times 2{,}72 + 10 \\times 5}{50 + 10} = \\frac{186}{60} = 3{,}1$.'
    },
    {
      id: 'ex-5e-6-4',
      level: '5e',
      chapterId: '5e-6',
      title: 'Volumes d’un prisme droit à base triangulaire et d’un cylindre creux (Défi Majorant)',
      difficulty: 4,
      duration: '22 min',
      tags: ['Défi', 'Prisme droit', 'Cylindre'],
      statement:
        '**Partie A — Tente canadienne (prisme droit)**\n\n' +
        'Une tente de randonnée a la forme d’un prisme droit de profondeur $3{,}5\\text{ m}$ dont la base est un triangle isocèle de base $2{,}4\\text{ m}$ et de hauteur $1{,}8\\text{ m}$.\n' +
        '1. Calculer l’aire de la face triangulaire d’entrée en $\\text{m}^2$.\n' +
        '2. En déduire le volume intérieur de la tente en $\\text{m}^3$, puis en litres.\n\n' +
        '**Partie B — Canalisation en acier (cylindre creux)**\n\n' +
        'Un tuyau métallique a la forme d’un **cylindre creux** de longueur $h = 2\\text{ m}$, obtenu en évidant un cylindre intérieur concentrique dans un grand cylindre plein. Le rayon extérieur du tuyau vaut $R = 6\\text{ cm}$ et l’épaisseur de la paroi d’acier vaut $e = 1\\text{ cm}$.\n' +
        '1. Déterminer le rayon intérieur $r$ du tuyau (en cm), puis convertir la longueur $h$ en centimètres.\n' +
        '2. Calculer le volume exact d’acier (en $\\text{cm}^3$, en fonction de $\\pi$) à l’aide de la formule factorisée $\\mathcal{V}_{\\text{acier}} = \\pi h (R^2 - r^2)$, puis sa valeur arrondie au $\\text{cm}^3$ près.\n' +
        '3. Sachant que $1\\text{ cm}^3$ d’acier a une masse de $7{,}8\\text{ g}$, calculer la masse totale de ce tuyau arrondie au dixième de kilogramme près.\n' +
        '4. Quel volume maximal d’eau (en litres, arrondi au dixième) ce tuyau de $2\\text{ m}$ peut-il contenir à l’intérieur ?',
      hints: [
        'Pour tout solide droit (prisme droit ou cylindre), retenir la formule unifiée : $\\mathcal{V} = \\mathcal{A}_{\\text{base}} \\times h$. Dans la Partie B, attention à tout convertir dans la même unité (cm) avant de calculer !',
        'Piège classique sur le rayon intérieur : pour passer du **rayon** extérieur $R$ au rayon intérieur $r$, on retire une seule fois l’épaisseur $e$ ($r = R - e$, et non $R - 2e$ qui concerne le diamètre !).'
      ],
      solution:
        '**Partie A — Volume de la tente (prisme droit)**\n\n' +
        '1. Aire de la base triangulaire :\n' +
        '$$\n' +
        '\\mathcal{A}_{\\text{base}} = \\frac{\\text{base} \\times \\text{hauteur}}{2} = \\frac{2{,}4 \\times 1{,}8}{2} = 1{,}2 \\times 1{,}8 = 2{,}16\\text{ m}^2.\n' +
        '$$\n\n' +
        '2. Volume du prisme droit (hauteur du prisme = profondeur $3{,}5\\text{ m}$) :\n' +
        '$$\n' +
        '\\mathcal{V}_{\\text{tente}} = \\mathcal{A}_{\\text{base}} \\times 3{,}5 = 2{,}16 \\times 3{,}5 = 7{,}56\\text{ m}^3.\n' +
        '$$\n' +
        'Comme $1\\text{ m}^3 = 1\\,000\\text{ L}$, le volume intérieur vaut **$7\\,560\\text{ L}$**.\n\n' +
        '**Partie B — Tuyau en acier (cylindre creux)**\n\n' +
        '1. Rayon intérieur et conversion de la longueur :\n' +
        '$$\n' +
        'r = R - e = 6 - 1 = 5\\text{ cm} \\qquad \\text{et} \\qquad h = 2\\text{ m} = 200\\text{ cm}.\n' +
        '$$\n\n' +
        '2. Le volume d’acier est la différence entre le volume du cylindre extérieur ($\\pi R^2 h$) et celui du cylindre vide intérieur ($\\pi r^2 h$) :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\mathcal{V}_{\\text{acier}} &= \\pi R^2 h - \\pi r^2 h = \\pi h (R^2 - r^2) \\\\\n' +
        '&= \\pi \\times 200 \\times (6^2 - 5^2) \\\\\n' +
        '&= \\pi \\times 200 \\times (36 - 25) = 200 \\times 11\\pi = 2\\,200\\pi\\text{ cm}^3.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Valeur approchée : $2\\,200 \\times 3{,}14159\\dots \\approx 6\\,911{,}50\\text{ cm}^3$, soit **$6\\,912\\text{ cm}^3$** arrondi au $\\text{cm}^3$ près.\n\n' +
        '3. Calcul de la masse en conservant la valeur exacte jusqu’à la fin :\n' +
        '$$\n' +
        'm = 2\\,200\\pi \\times 7{,}8 = 17\\,160\\pi \\approx 53\\,909{,}7\\text{ g} \\approx 53{,}91\\text{ kg}.\n' +
        '$$\n' +
        'Le tuyau pèse environ **$53{,}9\\text{ kg}$** (arrondi au dixième de kilogramme).\n\n' +
        '4. Contenance intérieure en eau (cylindre de rayon $r = 5\\text{ cm}$ et hauteur $h = 200\\text{ cm}$) :\n' +
        '$$\n' +
        '\\mathcal{V}_{\\text{eau}} = \\pi \\times r^2 \\times h = \\pi \\times 5^2 \\times 200 = 5\\,000\\pi\\text{ cm}^3 \\approx 15\\,708\\text{ cm}^3.\n' +
        '$$\n' +
        'Comme $1\\text{ L} = 1\\,000\\text{ cm}^3$, le tuyau peut contenir environ **$15{,}7\\text{ L}$** d’eau.',
      agregNote:
        'Trois réflexes de niveau Brevet/Lycée sont réunis dans la Partie B : (1) harmoniser toutes les unités avant tout calcul ($2\\text{ m} = 200\\text{ cm}$), (2) factoriser $\\pi h(R^2 - r^2)$ pour éviter les erreurs de calcul, et (3) conserver la valeur exacte avec $\\pi$ jusqu’au calcul final de la masse !'
    }
  );
})();
