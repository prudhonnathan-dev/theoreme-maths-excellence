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
    // SECONDE GÉNÉRALE (2de) — 14 exercices (2de-1 à 2de-10)
    // =========================================================================
    {
      id: 'ex-2de-1-1',
      level: '2de',
      chapterId: '2de-1',
      title: 'Intervalles, intersection/réunion et valeur absolue',
      difficulty: 1,
      duration: '15 min',
      tags: ['Intervalles', 'Valeur absolue', 'Distance'],
      statement:
        '1. On considère les intervalles $I = [-3\\,;\\, 5[$ et $J = ]1\\,;\\, 8]$. Déterminer $I \\cap J$ et $I \\cup J$.\n\n' +
        '2. Traduire à l’aide d’une distance, puis d’un intervalle (ou d’une réunion d’intervalles), chacun des ensembles de réels $x$ définis par :\n' +
        '- $|x - 3| \\le 2$\n' +
        '- $|x + 1| > 4$\n\n' +
        '3. Réciproquement, écrire l’intervalle $[-2\\,;\\, 10]$ sous la forme $|x - c| \\le r$ en précisant le centre $c$ et le rayon $r$.',
      hints: [
        'Représenter $I$ et $J$ en deux couleurs sur la droite réelle : $I \\cap J$ est la zone commune, $I \\cup J$ l’ensemble de toute la zone coloriée.',
        'Interpréter $|x - a|$ comme la distance entre $x$ et $a$ ; attention : $|x + 1| = |x - (-1)|$ est la distance entre $x$ et $-1$ !'
      ],
      solution:
        '**1. Intersection et réunion de $I$ et $J$**\n\n' +
        'Sur la droite réelle :\n' +
        '- $I \\cap J = ]1\\,;\\, 5[$ (les réels appartenant simultanément à $I$ et à $J$ ; $1$ est exclu de $J$ et $5$ est exclu de $I$) ;\n' +
        '- $I \\cup J = [-3\\,;\\, 8]$ (les réels appartenant à $I$ ou à $J$, les deux intervalles se chevauchant).\n\n' +
        '**2. Inéquations avec valeur absolue**\n\n' +
        '- $|x - 3| \\le 2 \\iff d(x, 3) \\le 2 \\iff 3 - 2 \\le x \\le 3 + 2 \\iff x \\in [1\\,;\\, 5]$.\n' +
        '- $|x + 1| > 4 \\iff |x - (-1)| > 4 \\iff d(x, -1) > 4$. Les réels situés à une distance strictement supérieure à $4$ de $-1$ vérifient $x < -1 - 4 = -5$ ou $x > -1 + 4 = 3$, soit :\n' +
        '$$\n' +
        '\\mathcal{S} = ]-\\infty\\,;\\, -5[ \\;\\cup\\; ]3\\,;\\, +\\infty[.\n' +
        '$$\n\n' +
        '**3. Centre et rayon de $[-2\\,;\\, 10]$**\n\n' +
        'Le centre est le milieu des bornes et le rayon est la demi-amplitude :\n' +
        '$$\n' +
        'c = \\frac{-2 + 10}{2} = 4, \\qquad r = \\frac{10 - (-2)}{2} = 6.\n' +
        '$$\n' +
        'Ainsi $x \\in [-2\\,;\\, 10] \\iff |x - 4| \\le 6$.',
      agregNote:
        'Penser systématiquement « distance » devant $|x - a|$ évite l’erreur classique sur le signe dans $|x + 1|$ : le centre est $-1$, pas $+1$ !'
    },
    {
      id: 'ex-2de-1-2',
      level: '2de',
      chapterId: '2de-1',
      title: 'Arithmétique et démonstration exigible de l’irrationalité de $\\sqrt{2}$',
      difficulty: 3,
      duration: '25 min',
      tags: ['Arithmétique', 'Irrationalité', 'Absurde'],
      statement:
        '1. Démontrer que le nombre rationnel $\\dfrac{1}{3}$ n’est pas un nombre décimal (raisonnement par l’absurde).\n\n' +
        '2. Démontrer que pour tout entier naturel $a$, si $a^2$ est pair, alors $a$ est pair (utiliser la contraposée).\n\n' +
        '3. En déduire la démonstration exigible que $\\sqrt{2}$ est un nombre **irrationnel** (c’est-à-dire $\\sqrt{2} \\notin \\mathbb{Q}$).',
      hints: [
        'Un nombre décimal s’écrit $\\dfrac{k}{10^n}$ avec $k \\in \\mathbb{Z}$ et $n \\in \\mathbb{N}$ : si $\\dfrac{1}{3} = \\dfrac{k}{10^n}$, alors $3k = 10^n$ — étudier la divisibilité de $10^n$ par $3$ !',
        'Pour $\\sqrt{2}$, supposer par l’absurde $\\sqrt{2} = \\dfrac{p}{q}$ sous forme **irréductible**, élever au carré pour obtenir $p^2 = 2q^2$, et montrer que $p$ puis $q$ sont tous deux pairs.'
      ],
      solution:
        '**1. Preuve que $\\dfrac{1}{3} \\notin \\mathbb{D}$**\n\n' +
        'Supposons par l’absurde que $\\dfrac{1}{3}$ soit un nombre décimal. Il existe alors $k \\in \\mathbb{Z}$ et $n \\in \\mathbb{N}$ tels que :\n' +
        '$$\n' +
        '\\frac{1}{3} = \\frac{k}{10^n} \\iff 10^n = 3k.\n' +
        '$$\n' +
        'Cela signifie que $3$ divise $10^n$. Or la somme des chiffres de $10^n = 100\\dots 0$ vaut $1$, qui n’est pas multiple de $3$ : contradiction !\n' +
        'Donc $\\dfrac{1}{3}$ n’est pas un nombre décimal.\n\n' +
        '**2. Lemme de parité ($a^2$ pair $\\implies a$ pair)**\n\n' +
        'Démontrons la contraposée : « si $a$ est impair, alors $a^2$ est impair ».\n' +
        'Soit $a$ un entier impair : il existe $k \\in \\mathbb{N}$ tel que $a = 2k + 1$. Alors :\n' +
        '$$\n' +
        'a^2 = (2k + 1)^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1,\n' +
        '$$\n' +
        'qui est de la forme $2m + 1$ ($m \\in \\mathbb{N}$), donc impair. Par contraposée, si $a^2$ est pair, alors $a$ est nécessairement pair.\n\n' +
        '**3. Irrationalité de $\\sqrt{2}$**\n\n' +
        'Supposons par l’absurde que $\\sqrt{2} \\in \\mathbb{Q}$. Il existe alors deux entiers naturels non nuls $p$ et $q$ tels que $\\sqrt{2} = \\dfrac{p}{q}$ avec la fraction $\\dfrac{p}{q}$ **irréductible** (donc $p$ et $q$ n’ont aucun diviseur commun autre que $1$, en particulier ils ne sont pas tous deux pairs).\n' +
        'En élevant au carré :\n' +
        '$$\n' +
        '2 = \\frac{p^2}{q^2} \\iff p^2 = 2q^2.\n' +
        '$$\n' +
        '- Ainsi $p^2$ est pair. D’après le lemme de la question 2, $p$ est pair : il existe $k \\in \\mathbb{N}^*$ tel que $p = 2k$.\n' +
        '- En remplaçant dans $p^2 = 2q^2$, on obtient $(2k)^2 = 2q^2 \\iff 4k^2 = 2q^2 \\iff q^2 = 2k^2$.\n' +
        '- Donc $q^2$ est pair, et par le même lemme, $q$ est aussi pair.\n\n' +
        'Les entiers $p$ et $q$ sont donc tous deux divisibles par $2$, ce qui contredit l’irréductibilité de la fraction $\\dfrac{p}{q}$.\n' +
        'Conclusion : **$\\sqrt{2}$ est irrationnel**.',
      agregNote:
        'Cette démonstration — l’une des plus célèbres de toute l’histoire des mathématiques (attribuée à l’école pythagoricienne au Ve siècle av. J.-C.) — est **exigible** en Seconde. Retenez bien l’hypothèse clé qui déclenche la contradiction : la fraction $\\frac{p}{q}$ est prise *irréductible*.'
    },
    {
      id: 'ex-2de-2-1',
      level: '2de',
      chapterId: '2de-2',
      title: 'Calculs de racines carrées, quantité conjuguée et équation quotient',
      difficulty: 2,
      duration: '18 min',
      tags: ['Racines carrées', 'Quantité conjuguée', 'Équation quotient'],
      statement:
        '1. Écrire $A = \\sqrt{75} - 2\\sqrt{12} + \\sqrt{48}$ sous la forme $a\\sqrt{3}$ avec $a \\in \\mathbb{Z}$.\n\n' +
        '2. Écrire sans radical au dénominateur :\n' +
        '$$\n' +
        'B = \\frac{1}{\\sqrt{3} - \\sqrt{2}} \\qquad \\text{et} \\qquad C = \\frac{4}{\\sqrt{5} + 1}.\n' +
        '$$\n\n' +
        '3. Résoudre dans $\\mathbb{R}$ l’équation $(E) : \\dfrac{2x - 1}{x + 3} = 1$, en précisant d’abord la valeur interdite.',
      hints: [
        'Extraire les carrés parfaits sous chaque radical : $75 = 25 \\times 3$, $12 = 4 \\times 3$, $48 = 16 \\times 3$.',
        'Pour supprimer un radical du dénominateur de la forme $\\sqrt{u} - \\sqrt{v}$, multiplier numérateur et dénominateur par la quantité conjuguée $\\sqrt{u} + \\sqrt{v}$.'
      ],
      solution:
        '**1. Simplification de $A$**\n\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'A &= \\sqrt{25 \\times 3} - 2\\sqrt{4 \\times 3} + \\sqrt{16 \\times 3} \\\\\n' +
        '&= 5\\sqrt{3} - 2 \\times 2\\sqrt{3} + 4\\sqrt{3} \\\\\n' +
        '&= (5 - 4 + 4)\\sqrt{3} = 5\\sqrt{3}.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '**2. Rationalisation des dénominateurs**\n\n' +
        '- Pour $B$, multiplions par la quantité conjuguée $\\sqrt{3} + \\sqrt{2}$ :\n' +
        '$$\n' +
        'B = \\frac{\\sqrt{3} + \\sqrt{2}}{(\\sqrt{3} - \\sqrt{2})(\\sqrt{3} + \\sqrt{2})} = \\frac{\\sqrt{3} + \\sqrt{2}}{3 - 2} = \\sqrt{3} + \\sqrt{2}.\n' +
        '$$\n' +
        '- Pour $C$, multiplions par $\\sqrt{5} - 1$ :\n' +
        '$$\n' +
        'C = \\frac{4(\\sqrt{5} - 1)}{(\\sqrt{5} + 1)(\\sqrt{5} - 1)} = \\frac{4(\\sqrt{5} - 1)}{5 - 1} = \\frac{4(\\sqrt{5} - 1)}{4} = \\sqrt{5} - 1.\n' +
        '$$\n\n' +
        '**3. Résolution de $(E) : \\dfrac{2x - 1}{x + 3} = 1$**\n\n' +
        '- *Valeur interdite :* $x + 3 = 0 \\iff x = -3$. On résout donc sur $\\mathbb{R} \\setminus \\{-3\\}$.\n' +
        '- Pour $x \\neq -3$ :\n' +
        '$$\n' +
        '\\frac{2x - 1}{x + 3} = 1 \\iff \\frac{2x - 1}{x + 3} - 1 = 0 \\iff \\frac{(2x - 1) - (x + 3)}{x + 3} = 0 \\iff \\frac{x - 4}{x + 3} = 0.\n' +
        '$$\n' +
        'Un quotient est nul si et seulement si son numérateur est nul et son dénominateur non nul, soit $x - 4 = 0 \\iff x = 4$ (qui est bien différent de $-3$).\n' +
        'Conclusion : $\\mathcal{S} = \\{4\\}$.',
      agregNote:
        'Attention à l’erreur catastrophique $\\sqrt{a + b} = \\sqrt{a} + \\sqrt{b}$ : la racine carrée n’est PAS additive ! Seul le produit et le quotient se séparent ($\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$ pour $a, b \\ge 0$).'
    },
    {
      id: 'ex-2de-2-2',
      level: '2de',
      chapterId: '2de-2',
      title: 'Tableaux de signes : inéquation produit et inéquation quotient',
      difficulty: 3,
      duration: '20 min',
      tags: ['Inéquations', 'Tableau de signes', 'Quotient'],
      statement:
        '1. Résoudre dans $\\mathbb{R}$ l’inéquation produit $(I_1) : (2x - 5)(3 - x) \\ge 0$.\n\n' +
        '2. Résoudre dans $\\mathbb{R}$ l’inéquation quotient :\n' +
        '$$\n' +
        '(I_2) : \\frac{3x + 2}{x - 1} \\le 2.\n' +
        '$$\n' +
        '*(Vigilance : expliquer pourquoi il est interdit de multiplier directement les deux membres par $x - 1$ !)*',
      hints: [
        'Pour $(I_1)$, déterminer la racine et le signe de chaque facteur affine (attention : le coefficient directeur de $3 - x$ est $-1 < 0$ !).',
        'Pour $(I_2)$, tout ramener dans le membre de gauche afin d’obtenir un **unique quotient comparé à $0$**, puis dresser le tableau de signes avec la double barre sous la valeur interdite $x = 1$.'
      ],
      solution:
        '**1. Résolution de $(I_1) : (2x - 5)(3 - x) \\ge 0$**\n\n' +
        'Étudions le signe de chacun des deux facteurs affines :\n' +
        '- $2x - 5 = 0 \\iff x = \\dfrac{5}{2} = 2{,}5$ ; comme $a = 2 > 0$, $2x - 5$ est négatif sur $]-\\infty\\,;\\, 2{,}5[$ et positif sur $]2{,}5\\,;\\, +\\infty[$.\n' +
        '- $3 - x = 0 \\iff x = 3$ ; comme $a = -1 < 0$, $3 - x$ est positif sur $]-\\infty\\,;\\, 3[$ et négatif sur $]3\\,;\\, +\\infty[$.\n\n' +
        'Par la règle des signes d’un produit :\n' +
        '- sur $]-\\infty\\,;\\, 2{,}5[$ : $(-) \\times (+) = (-)$ ;\n' +
        '- sur $]2{,}5\\,;\\, 3[$ : $(+) \\times (+) = (+)$ ;\n' +
        '- sur $]3\\,;\\, +\\infty[$ : $(+) \\times (-) = (-)$.\n' +
        'L’inégalité étant large ($\\ge 0$), les racines sont incluses : **$\\mathcal{S}_1 = \\left[\\dfrac{5}{2}\\,;\\, 3\\right]$**.\n\n' +
        '**2. Résolution de $(I_2) : \\dfrac{3x + 2}{x - 1} \\le 2$**\n\n' +
        'On ne peut PAS multiplier les deux membres par $x - 1$ car le signe de $x - 1$ dépend de $x$ (il faudrait inverser le sens de l’inégalité lorsque $x < 1$ !).\n' +
        'La valeur interdite est $x = 1$. Pour tout $x \\neq 1$, ramenons à zéro et réduisons au même dénominateur :\n' +
        '$$\n' +
        '\\frac{3x + 2}{x - 1} \\le 2 \\iff \\frac{3x + 2}{x - 1} - 2 \\le 0 \\iff \\frac{(3x + 2) - 2(x - 1)}{x - 1} \\le 0 \\iff \\frac{x + 4}{x - 1} \\le 0.\n' +
        '$$\n' +
        'Étudions les signes sur $\\mathbb{R} \\setminus \\{1\\}$ :\n' +
        '- $x + 4 = 0 \\iff x = -4$ ($-$ avant $-4$, $+$ après) ;\n' +
        '- $x - 1 = 0 \\iff x = 1$ ($-$ avant $1$, $+$ après, **valeur interdite**).\n\n' +
        'Tableau de signes du quotient $\\dfrac{x + 4}{x - 1}$ :\n' +
        '- sur $]-\\infty\\,;\\, -4[$ : $\\dfrac{(-)}{(-)} = (+)$ ;\n' +
        '- en $x = -4$ : le quotient s’annule ;\n' +
        '- sur $]-4\\,;\\, 1[$ : $\\dfrac{(+)}{(-)} = (-)$ ;\n' +
        '- en $x = 1$ : **double barre** (valeur exclue !) ;\n' +
        '- sur $]1\\,;\\, +\\infty[$ : $\\dfrac{(+)}{(+)} = (+)$.\n\n' +
        'Conclusion : **$\\mathcal{S}_2 = [-4\\,;\\, 1[$** (crochet fermé en $-4$, **ouvert** en $1$ !).',
      agregNote:
        'Deux réflexes vitaux au lycée : (1) ne jamais multiplier une inéquation par une expression dont on ne connaît pas le signe ; (2) même pour une inégalité large ($\\le 0$), la valeur interdite du dénominateur est **toujours exclue** (crochet ouvert).'
    },
    {
      id: 'ex-2de-3-1',
      level: '2de',
      chapterId: '2de-3',
      title: 'Ensemble de définition, parité et résolution algébrique $f(x) = g(x)$',
      difficulty: 1,
      duration: '15 min',
      tags: ['Fonctions', 'Parité', 'Domaine de définition'],
      statement:
        '1. Déterminer l’ensemble de définition de chacune des fonctions suivantes :\n' +
        '- $u(x) = \\dfrac{1}{2x - 6}$\n' +
        '- $v(x) = \\sqrt{5 - x}$\n\n' +
        '2. Étudier la parité (paire, impaire, ou ni l’une ni l’autre) des fonctions définies sur $\\mathbb{R}$ par :\n' +
        '- $f(x) = \\dfrac{x}{x^2 + 1}$\n' +
        '- $g(x) = x^4 - 3x^2 + 1$\n' +
        'Que peut-on en déduire graphiquement pour leurs courbes représentatives $\\mathcal{C}_f$ et $\\mathcal{C}_g$ ?\n\n' +
        '3. Résoudre algébriquement l’équation $f(x) = 0$, puis $g(x) = 1$.',
      hints: [
        'Pour qu’une fonction soit paire ou impaire, il faut d’abord vérifier que son domaine de définition $\\mathcal{D}$ est **symétrique par rapport à $0$**, puis calculer $f(-x)$ et le comparer à $f(x)$ et $-f(x)$.',
        'Pour $g(x) = 1$, soustraire $1$ puis factoriser par $x^2$ !'
      ],
      solution:
        '**1. Ensembles de définition**\n\n' +
        '- $u(x)$ existe si et seulement si $2x - 6 \\neq 0 \\iff x \\neq 3$, donc $\\mathcal{D}_u = \\mathbb{R} \\setminus \\{3\\} = ]-\\infty\\,;\\, 3[ \\cup ]3\\,;\\, +\\infty[$.\n' +
        '- $v(x)$ existe si et seulement si $5 - x \\ge 0 \\iff x \\le 5$, donc $\\mathcal{D}_v = ]-\\infty\\,;\\, 5]$.\n\n' +
        '**2. Étude de la parité**\n\n' +
        '- *Pour $f$ :* $\\mathcal{D}_f = \\mathbb{R}$ (car $x^2 + 1 \\ge 1 > 0$) est symétrique par rapport à $0$. Pour tout $x \\in \\mathbb{R}$ :\n' +
        '$$\n' +
        'f(-x) = \\frac{-x}{(-x)^2 + 1} = \\frac{-x}{x^2 + 1} = -f(x).\n' +
        '$$\n' +
        'Donc $f$ est **impaire** : sa courbe $\\mathcal{C}_f$ est symétrique par rapport à l’origine $O$ du repère.\n' +
        '- *Pour $g$ :* $\\mathcal{D}_g = \\mathbb{R}$ est symétrique par rapport à $0$. Pour tout $x \\in \\mathbb{R}$ :\n' +
        '$$\n' +
        'g(-x) = (-x)^4 - 3(-x)^2 + 1 = x^4 - 3x^2 + 1 = g(x).\n' +
        '$$\n' +
        'Donc $g$ est **paire** : sa courbe $\\mathcal{C}_g$ est symétrique par rapport à l’axe des ordonnées.\n\n' +
        '**3. Résolutions algébriques**\n\n' +
        '- $f(x) = 0 \\iff \\dfrac{x}{x^2 + 1} = 0 \\iff x = 0$ (car $x^2 + 1 > 0$). D’où $\\mathcal{S} = \\{0\\}$.\n' +
        '- $g(x) = 1 \\iff x^4 - 3x^2 = 0 \\iff x^2(x^2 - 3) = 0 \\iff x^2 = 0 \\text{ ou } x^2 = 3$, soit $x \\in \\{-\\sqrt{3}\\,;\\, 0\\,;\\, \\sqrt{3}\\}$ (remarquez que cet ensemble de solutions est symétrique par rapport à $0$, ce qui est cohérent avec la parité de $g$ !).',
      agregNote:
        'N’oubliez jamais la première étape de toute étude de parité : « $\\mathcal{D}$ est symétrique par rapport à $0$ ». Par exemple, la fonction $x \\mapsto x^2$ restreinte à $[0\\,;\\, +\\infty[$ n’est PAS paire !'
    },
    {
      id: 'ex-2de-3-2',
      level: '2de',
      chapterId: '2de-3',
      title: 'Variations et extremum d’une fonction rationnelle sans dérivée',
      difficulty: 3,
      duration: '20 min',
      tags: ['Variations', 'Extremum', 'Comparaison'],
      statement:
        'On considère la fonction $f$ définie sur $\\mathbb{R}$ par :\n' +
        '$$\n' +
        'f(x) = 3 - \\frac{4}{x^2 + 1}.\n' +
        '$$\n' +
        '1. Justifier que $f$ est définie sur tout $\\mathbb{R}$ et montrer qu’elle est paire.\n\n' +
        '2. Démontrer (par enchaînement d’inégalités, sans dérivée) que $f$ est strictement croissante sur $[0\\,;\\, +\\infty[$, puis en déduire son sens de variation sur $]-\\infty\\,;\\, 0]$.\n\n' +
        '3. Démontrer que pour tout $x \\in \\mathbb{R}$, $-1 \\le f(x) < 3$. La fonction $f$ admet-elle un minimum sur $\\mathbb{R}$ ? Un maximum sur $\\mathbb{R}$ ?',
      hints: [
        'Prendre deux réels $0 \\le a < b$ et appliquer successivement les opérations : carré (croissante sur $\\mathbb{R}_+$), ajout de $1$, passage à l’inverse (décroissante sur $\\mathbb{R}_+^*$), multiplication par $-4$ (inverse l’ordre !), ajout de $3$.',
        'Pour savoir si $3$ est un maximum, résoudre l’équation $f(x) = 3$ : la borne $3$ est-elle atteinte ?'
      ],
      solution:
        '**1. Domaine et parité**\n\n' +
        'Pour tout $x \\in \\mathbb{R}$, $x^2 \\ge 0$ donc $x^2 + 1 \\ge 1 > 0$ : le dénominateur ne s’annule jamais, donc $\\mathcal{D}_f = \\mathbb{R}$.\n' +
        '$\\mathbb{R}$ est symétrique par rapport à $0$ et $f(-x) = 3 - \\dfrac{4}{(-x)^2 + 1} = f(x)$, donc $f$ est **paire**.\n\n' +
        '**2. Sens de variation**\n\n' +
        'Soient $a, b \\in [0\\,;\\, +\\infty[$ tels que $0 \\le a < b$. Par opérations successives :\n' +
        '- $a^2 < b^2$ (fonction carré strictement croissante sur $[0\\,;\\, +\\infty[$) ;\n' +
        '- $0 < a^2 + 1 < b^2 + 1$ ;\n' +
        '- $\\dfrac{1}{a^2 + 1} > \\dfrac{1}{b^2 + 1}$ (fonction inverse strictement décroissante sur $]0\\,;\\, +\\infty[$) ;\n' +
        '- $-\\dfrac{4}{a^2 + 1} < -\\dfrac{4}{b^2 + 1}$ (multiplication par $-4 < 0$, change le sens) ;\n' +
        '- $3 - \\dfrac{4}{a^2 + 1} < 3 - \\dfrac{4}{b^2 + 1}$, c’est-à-dire $f(a) < f(b)$.\n\n' +
        'Ainsi $f$ est **strictement croissante sur $[0\\,;\\, +\\infty[$**.\n' +
        'Par parité (symétrie par rapport à l’axe des ordonnées), $f$ est **strictement décroissante sur $]-\\infty\\,;\\, 0]$**.\n\n' +
        '**3. Encadrement et extrema**\n\n' +
        'Pour tout $x \\in \\mathbb{R}$, $x^2 \\ge 0 \\implies x^2 + 1 \\ge 1 \\implies 0 < \\dfrac{1}{x^2 + 1} \\le 1 \\implies -4 \\le -\\dfrac{4}{x^2 + 1} < 0$, et en ajoutant $3$ :\n' +
        '$$\n' +
        '-1 \\le f(x) < 3.\n' +
        '$$\n' +
        '- **Minimum :** $f(x) \\ge -1$ pour tout $x \\in \\mathbb{R}$ et $f(0) = 3 - 4 = -1$, donc $f$ admet un **minimum global égal à $-1$**, atteint en $x = 0$.\n' +
        '- **Maximum :** $f$ est majorée par $3$, mais $f(x) < 3$ strictement pour tout $x$ (et $f(x)$ se rapproche arbitrairement de $3$ quand $x$ devient grand) : **$f$ n’admet pas de maximum sur $\\mathbb{R}$**.',
      agregNote:
        'La distinction entre *majorant* ($3$ majore $f$) et *maximum* (un majorant **atteint** par la fonction) est une subtilité conceptuelle majeure qui préparera directement le terrain de l’analyse en Terminale et en CPGE.'
    },
    {
      id: 'ex-2de-4-1',
      level: '2de',
      chapterId: '2de-4',
      title: 'Inéquations et encadrements avec les fonctions de référence',
      difficulty: 2,
      duration: '15 min',
      tags: ['Fonctions de référence', 'Inéquations', 'Encadrements'],
      statement:
        '1. Résoudre dans $\\mathbb{R}$ les inéquations suivantes à l’aide des courbes et variations des fonctions de référence :\n' +
        '- $(I_1) : x^2 \\le 7$\n' +
        '- $(I_2) : \\dfrac{1}{x} > \\dfrac{1}{3}$\n' +
        '- $(I_3) : \\sqrt{x} \\ge 2{,}5$\n\n' +
        '2. Sachant que $-3 \\le x \\le 2$, donner le meilleur encadrement possible de $x^2$, puis celui de $x^3$.',
      hints: [
        'Piège sur $(I_2)$ : si $x < 0$, alors $\\dfrac{1}{x} < 0 < \\dfrac{1}{3}$ ! Ne pas oublier la contrainte $x > 0$ avant d’inverser l’inégalité.',
        'Piège classique sur $-3 \\le x \\le 2$ : la fonction carré change de sens de variation en $0 \\in [-3\\,;\\, 2]$, donc le minimum de $x^2$ est $0$ (et non $4$ !).'
      ],
      solution:
        '**1. Résolutions d’inéquations**\n\n' +
        '- **$(I_1) : x^2 \\le 7$**\n' +
        'Les solutions de $x^2 = 7$ sont $-\\sqrt{7}$ et $\\sqrt{7}$. La parabole $y = x^2$ se situe sous la droite $y = 7$ entre ces deux racines :\n' +
        '$$\n' +
        '\\mathcal{S}_1 = [-\\sqrt{7}\\,;\\, \\sqrt{7}].\n' +
        '$$\n\n' +
        '- **$(I_2) : \\dfrac{1}{x} > \\dfrac{1}{3}$**\n' +
        'La valeur $0$ est interdite. Si $x < 0$, alors $\\dfrac{1}{x} < 0 < \\dfrac{1}{3}$, donc aucun réel négatif n’est solution. Si $x > 0$, la fonction inverse étant strictement décroissante sur $]0\\,;\\, +\\infty[$ :\n' +
        '$$\n' +
        '\\frac{1}{x} > \\frac{1}{3} \\iff 0 < x < 3.\n' +
        '$$\n' +
        'D’où **$\\mathcal{S}_2 = ]0\\,;\\, 3[$**.\n\n' +
        '- **$(I_3) : \\sqrt{x} \\ge 2{,}5$**\n' +
        'Domaine : $x \\ge 0$. La fonction racine carrée étant strictement croissante sur $[0\\,;\\, +\\infty[$ (et $2{,}5^2 = 6{,}25$) :\n' +
        '$$\n' +
        '\\sqrt{x} \\ge 2{,}5 \\iff x \\ge 6{,}25 \\implies \\mathcal{S}_3 = [6{,}25\\,;\\, +\\infty[.\n' +
        '$$\n\n' +
        '**2. Encadrements pour $-3 \\le x \\le 2$**\n\n' +
        '- *Encadrement de $x^2$ :* coupons $[-3\\,;\\, 2]$ en $[-3\\,;\\, 0]$ (où $x^2 \\in [0\\,;\\, 9]$) et $[0\\,;\\, 2]$ (où $x^2 \\in [0\\,;\\, 4]$). En réunissant les deux intervalles images, on obtient :\n' +
        '$$\n' +
        '0 \\le x^2 \\le 9.\n' +
        '$$\n' +
        '- *Encadrement de $x^3$ :* la fonction cube étant strictement croissante sur tout $\\mathbb{R}$, l’ordre est conservé directement :\n' +
        '$$\n' +
        '(-3)^3 \\le x^3 \\le 2^3 \\iff -27 \\le x^3 \\le 8.\n' +
        '$$',
      agregNote:
        'Sur un intervalle contenant $0$ comme $[-3\\,;\\, 2]$, élever naïvement les bornes au carré conduirait à l’absurdité $9 \\le x^2 \\le 4$ ! Toujours vérifier si la fonction est monotone sur tout l’intervalle avant d’encadrer.'
    },
    {
      id: 'ex-2de-4-2',
      level: '2de',
      chapterId: '2de-4',
      title: 'Positions relatives des courbes $y = x$, $y = x^2$ et $y = x^3$ sur $[0\\,;\\, +\\infty[$',
      difficulty: 3,
      duration: '20 min',
      tags: ['Fonctions de référence', 'Positions relatives', 'Démonstration'],
      statement:
        'On considère sur $[0\\,;\\, +\\infty[$ les trois fonctions de référence $f(x) = x$, $g(x) = x^2$ et $h(x) = x^3$.\n\n' +
        '1. Étudier le signe de $g(x) - f(x) = x^2 - x$ sur $[0\\,;\\, +\\infty[$. En déduire la position relative de $\\mathcal{C}_g$ par rapport à $\\mathcal{C}_f$.\n\n' +
        '2. Étudier de même le signe de $h(x) - g(x) = x^3 - x^2$ sur $[0\\,;\\, +\\infty[$.\n\n' +
        '3. En déduire le rangement exact des nombres $x$, $x^2$ et $x^3$ selon que $x \\in ]0\\,;\\, 1[$ ou $x \\in ]1\\,;\\, +\\infty[$, puis comparer sans calculatrice $0{,}97$, $0{,}97^2$ et $0{,}97^3$.',
      hints: [
        'Pour comparer deux courbes $\\mathcal{C}_u$ et $\\mathcal{C}_v$, on étudie systématiquement le signe de la différence $u(x) - v(x)$ en la factorisant !',
        'Ici $x^2 - x = x(x - 1)$ et $x^3 - x^2 = x^2(x - 1)$ : sur $[0\\,;\\, +\\infty[$, les facteurs $x$ et $x^2$ sont positifs ou nuls.'
      ],
      solution:
        '**1. Position relative de $\\mathcal{C}_g$ ($y = x^2$) et $\\mathcal{C}_f$ ($y = x$)**\n\n' +
        'Pour tout $x \\ge 0$, factorisons :\n' +
        '$$\n' +
        'x^2 - x = x(x - 1).\n' +
        '$$\n' +
        '- En $x = 0$ et $x = 1$, $x^2 = x$ : les courbes se coupent aux points $O(0\\,;\\, 0)$ et $A(1\\,;\\, 1)$.\n' +
        '- Pour $x \\in ]0\\,;\\, 1[$, $x > 0$ et $x - 1 < 0$, donc $x^2 - x < 0 \\iff x^2 < x$ : $\\mathcal{C}_g$ est strictement **en dessous** de $\\mathcal{C}_f$.\n' +
        '- Pour $x > 1$, $x > 0$ et $x - 1 > 0$, donc $x^2 - x > 0 \\iff x^2 > x$ : $\\mathcal{C}_g$ est strictement **au-dessus** de $\\mathcal{C}_f$.\n\n' +
        '**2. Position relative de $\\mathcal{C}_h$ ($y = x^3$) et $\\mathcal{C}_g$ ($y = x^2$)**\n\n' +
        'Pour tout $x \\ge 0$, factorisons :\n' +
        '$$\n' +
        'x^3 - x^2 = x^2(x - 1).\n' +
        '$$\n' +
        'Comme $x^2 > 0$ pour tout $x > 0$, le signe de $x^3 - x^2$ est exactement celui de $x - 1$ :\n' +
        '- Pour $x \\in ]0\\,;\\, 1[$, $x^3 < x^2$ ($\\mathcal{C}_h$ est strictement en dessous de $\\mathcal{C}_g$).\n' +
        '- Pour $x > 1$, $x^3 > x^2$ ($\\mathcal{C}_h$ est strictement au-dessus de $\\mathcal{C}_g$).\n\n' +
        '**3. Rangement et application numérique**\n\n' +
        'Par transitivité des inégalités :\n' +
        '- si $0 < x < 1$, alors **$0 < x^3 < x^2 < x < 1$** ;\n' +
        '- si $x > 1$, alors **$1 < x < x^2 < x^3$** ;\n' +
        '- si $x = 0$ ou $x = 1$, les trois nombres sont égaux.\n\n' +
        'Comme $0 < 0{,}97 < 1$, on a immédiatement sans aucun calcul : **$0{,}97^3 < 0{,}97^2 < 0{,}97$**.',
      agregNote:
        'Cette inversion complète de hiérarchie au passage de $x = 1$ est un grand classique au programme de 2de. Ajoutez $\\sqrt{x}$ à la chaîne : sur $]0\\,;\\, 1[$, $x^3 < x^2 < x < \\sqrt{x}$, et sur $]1\\,;\\, +\\infty[$, $\\sqrt{x} < x < x^2 < x^3$ !'
    },
    {
      id: 'ex-2de-5-1',
      level: '2de',
      chapterId: '2de-5',
      title: 'Vecteurs du plan, colinéarité et alignement par le déterminant',
      difficulty: 2,
      duration: '18 min',
      tags: ['Vecteurs', 'Colinéarité', 'Déterminant'],
      statement:
        'Dans un repère $(O; \\vec{i}, \\vec{j})$ du plan, on donne les points $A(1\\,;\\, 2)$, $B(4\\,;\\, 0)$, $C(-5\\,;\\, 6)$ et $D(2\\,;\\, -1)$.\n\n' +
        '1. Calculer les coordonnées des vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$, puis calculer leur déterminant $\\det(\\overrightarrow{AB}, \\overrightarrow{AC})$. Que peut-on en conclure pour les points $A$, $B$ et $C$ ?\n\n' +
        '2. Déterminer les coordonnées du point $E$ tel que le quadrilatère $ABED$ soit un parallélogramme.\n\n' +
        '3. Déterminer le réel $y$ tel que le point $F(7\\,;\\, y)$ rende les droites $(DF)$ et $(AB)$ parallèles.',
      hints: [
        'Pour deux vecteurs $\\vec{u}\\begin{pmatrix} x \\\\ y \\end{pmatrix}$ et $\\vec{v}\\begin{pmatrix} x\' \\\\ y\' \\end{pmatrix}$, ils sont colinéaires si et seulement si $\\det(\\vec{u}, \\vec{v}) = xy\' - yx\' = 0$.',
        'Attention à l’ordre des lettres dans le parallélogramme $ABED$ : cela équivaut à l’égalité vectorielle $\\overrightarrow{AB} = \\overrightarrow{DE}$ (et non $\\overrightarrow{ED}$ !).'
      ],
      solution:
        '**1. Alignement des points $A$, $B$ et $C$**\n\n' +
        'Calculons les coordonnées des vecteurs :\n' +
        '$$\n' +
        '\\overrightarrow{AB}\\begin{pmatrix} 4 - 1 \\\\ 0 - 2 \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ -2 \\end{pmatrix}, \\qquad \\overrightarrow{AC}\\begin{pmatrix} -5 - 1 \\\\ 6 - 2 \\end{pmatrix} = \\begin{pmatrix} -6 \\\\ 4 \\end{pmatrix}.\n' +
        '$$\n' +
        'Leur déterminant vaut :\n' +
        '$$\n' +
        '\\det\\!\\left(\\overrightarrow{AB}, \\overrightarrow{AC}\\right) = 3 \\times 4 - (-2) \\times (-6) = 12 - 12 = 0.\n' +
        '$$\n' +
        'Les vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ sont donc **colinéaires** (en effet $\\overrightarrow{AC} = -2\\overrightarrow{AB}$), et comme ils ont le point $A$ en commun, les points **$A$, $B$ et $C$ sont alignés**.\n\n' +
        '**2. Coordonnées de $E$ pour que $ABED$ soit un parallélogramme**\n\n' +
        '$ABED$ est un parallélogramme si et seulement si $\\overrightarrow{AB} = \\overrightarrow{DE}$. En notant $E(x_E\\,;\\, y_E)$ :\n' +
        '$$\n' +
        '\\begin{cases} x_E - 2 = 3 \\\\ y_E - (-1) = -2 \\end{cases} \\iff \\begin{cases} x_E = 5 \\\\ y_E = -3 \\end{cases}\n' +
        '$$\n' +
        'Donc **$E(5\\,;\\, -3)$**.\n\n' +
        '**3. Parallélisme de $(DF)$ et $(AB)$**\n\n' +
        'Le vecteur $\\overrightarrow{DF}$ a pour coordonnées $\\begin{pmatrix} 7 - 2 \\\\ y - (-1) \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ y + 1 \\end{pmatrix}$.\n' +
        'Les droites $(DF)$ et $(AB)$ sont parallèles si et seulement si $\\overrightarrow{DF}$ et $\\overrightarrow{AB}$ sont colinéaires, soit $\\det(\\overrightarrow{DF}, \\overrightarrow{AB}) = 0$ :\n' +
        '$$\n' +
        '5 \\times (-2) - (y + 1) \\times 3 = 0 \\iff -10 - 3y - 3 = 0 \\iff 3y = -13 \\iff y = -\\frac{13}{3}.\n' +
        '$$',
      agregNote:
        'Le déterminant $xy\' - yx\' = 0$ est la méthode universelle, valable même si les vecteurs sont verticaux ou horizontaux (contrairement à la division des coordonnées qui expose à une division par zéro !).'
    },
    {
      id: 'ex-2de-6-1',
      level: '2de',
      chapterId: '2de-6',
      title: 'Équations cartésiennes de droites et système linéaire $2 \\times 2$',
      difficulty: 2,
      duration: '18 min',
      tags: ['Droites', 'Équation cartésienne', 'Système linéaire'],
      statement:
        '1. Dans un repère du plan, on donne $A(-1\\,;\\, 3)$ et $B(2\\,;\\, 1)$. Déterminer une équation cartésienne $ax + by + c = 0$ de la droite $(AB)$, puis son équation réduite $y = mx + p$.\n\n' +
        '2. On considère les droites $(d_1) : 2x + 3y - 7 = 0$ et $(d_2) : 5x - 2y - 8 = 0$.\n' +
        'a) Justifier à l’aide de vecteurs directeurs que $(d_1)$ et $(d_2)$ sont sécantes.\n' +
        'b) Déterminer les coordonnées exactes de leur point d’intersection $I$ en résolvant le système associé.',
      hints: [
        'Si $\\vec{u}\\begin{pmatrix} -b \\\\ a \\end{pmatrix}$ est un vecteur directeur d’une droite, son équation cartésienne est $ax + by + c = 0$, où $c$ s’obtient en injectant les coordonnées d’un point de la droite.',
        'Pour résoudre $\\begin{cases} 2x + 3y = 7 \\\\ 5x - 2y = 8 \\end{cases}$ par combinaisons linéaires, calculer $2L_1 + 3L_2$ pour éliminer immédiatement $y$ !'
      ],
      solution:
        '**1. Équations de la droite $(AB)$**\n\n' +
        'Un vecteur directeur de $(AB)$ est $\\overrightarrow{AB}\\begin{pmatrix} 2 - (-1) \\\\ 1 - 3 \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ -2 \\end{pmatrix}$.\n' +
        'En identifiant $\\begin{pmatrix} -b \\\\ a \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ -2 \\end{pmatrix}$, on prend $a = -2$ et $b = -3$ (ou plus simplement, en multipliant par $-1$, $a = 2$ et $b = 3$).\n' +
        'L’équation est de la forme $2x + 3y + c = 0$. Comme $A(-1\\,;\\, 3) \\in (AB)$ :\n' +
        '$$\n' +
        '2(-1) + 3(3) + c = 0 \\iff 7 + c = 0 \\iff c = -7.\n' +
        '$$\n' +
        '- Équation cartésienne : **$2x + 3y - 7 = 0$** (vérification en $B(2\\,;\\, 1)$ : $4 + 3 - 7 = 0$).\n' +
        '- Équation réduite : $3y = -2x + 7 \\iff$ **$y = -\\dfrac{2}{3}x + \\dfrac{7}{3}$**.\n\n' +
        '**2. Intersection de $(d_1)$ et $(d_2)$**\n\n' +
        'a) Un vecteur directeur de $(d_1)$ est $\\vec{u}_1\\begin{pmatrix} -3 \\\\ 2 \\end{pmatrix}$ et un vecteur directeur de $(d_2)$ est $\\vec{u}_2\\begin{pmatrix} 2 \\\\ 5 \\end{pmatrix}$.\n' +
        'Leur déterminant vaut :\n' +
        '$$\n' +
        '\\det(\\vec{u}_1, \\vec{u}_2) = (-3) \\times 5 - 2 \\times 2 = -15 - 4 = -19 \\neq 0.\n' +
        '$$\n' +
        'Les vecteurs directeurs n’étant pas colinéaires, les droites $(d_1)$ et $(d_2)$ sont **sécantes** en un unique point $I$.\n\n' +
        'b) Résolvons le système par combinaisons linéaires :\n' +
        '$$\n' +
        '\\begin{cases} 2x + 3y = 7 & (L_1) \\\\ 5x - 2y = 8 & (L_2) \\end{cases}\n' +
        '$$\n' +
        'En formant $2L_1 + 3L_2$, on élimine $y$ :\n' +
        '$$\n' +
        '(4x + 15x) + (6y - 6y) = 14 + 24 \\iff 19x = 38 \\iff x = 2.\n' +
        '$$\n' +
        'En reportant $x = 2$ dans $(L_1)$ : $4 + 3y = 7 \\iff 3y = 3 \\iff y = 1$.\n' +
        '*(Vérification dans $(L_2)$ : $5(2) - 2(1) = 8$.)*\n' +
        'Le point d’intersection est donc **$I(2\\,;\\, 1)$**.',
      agregNote:
        'Savoir jongler sans erreur de signe entre $ax + by + c = 0$ et son vecteur directeur $\\vec{u}\\begin{pmatrix} -b \\\\ a \\end{pmatrix}$ est une compétence essentielle qui servira encore en Terminale pour les vecteurs normaux !'
    },
    {
      id: 'ex-2de-7-1',
      level: '2de',
      chapterId: '2de-7',
      title: 'Triangle repéré, projeté orthogonal et distance d’un point à une droite',
      difficulty: 3,
      duration: '20 min',
      tags: ['Géométrie repérée', 'Projeté orthogonal', 'Distances'],
      statement:
        'Dans un repère orthonormé $(O; \\vec{i}, \\vec{j})$, on considère les points $A(1\\,;\\, 2)$, $B(5\\,;\\, 4)$ et $C(3\\,;\\, 8)$.\n\n' +
        '1. Calculer les longueurs exactes $AB$, $BC$ et $AC$, puis en déduire la nature exacte du triangle $ABC$.\n\n' +
        '2. Déterminer les coordonnées du milieu $H$ du segment $[AC]$.\n\n' +
        '3. Justifier sans calcul supplémentaire (par une propriété géométrique du triangle $ABC$) que $H$ est le **projeté orthogonal** du point $B$ sur la droite $(AC)$, puis calculer la distance du point $B$ à la droite $(AC)$ et l’aire du triangle $ABC$.',
      hints: [
        'Dans un repère orthonormé, $AB^2 = (x_B - x_A)^2 + (y_B - y_A)^2$ : conserver les carrés des longueurs pour appliquer la réciproque de Pythagore sans approximation !',
        'Dans un triangle isocèle en $B$, la médiane issue du sommet principal $B$ est aussi hauteur (et médiatrice de la base $[AC]$) !'
      ],
      solution:
        '**1. Longueurs et nature du triangle $ABC$**\n\n' +
        'Le repère étant orthonormé :\n' +
        '- $AB^2 = (5 - 1)^2 + (4 - 2)^2 = 4^2 + 2^2 = 16 + 4 = 20 \\implies AB = \\sqrt{20} = 2\\sqrt{5}$.\n' +
        '- $BC^2 = (3 - 5)^2 + (8 - 4)^2 = (-2)^2 + 4^2 = 4 + 16 = 20 \\implies BC = \\sqrt{20} = 2\\sqrt{5}$.\n' +
        '- $AC^2 = (3 - 1)^2 + (8 - 2)^2 = 2^2 + 6^2 = 4 + 36 = 40 \\implies AC = \\sqrt{40} = 2\\sqrt{10}$.\n\n' +
        'On observe que $AB = BC$, donc $ABC$ est isocèle en $B$. De plus, $AB^2 + BC^2 = 20 + 20 = 40 = AC^2$, donc d’après la réciproque du théorème de Pythagore, $ABC$ est rectangle en $B$.\n' +
        'Conclusion : **$ABC$ est un triangle rectangle isocèle en $B$**.\n\n' +
        '**2. Coordonnées du milieu $H$ de $[AC]$**\n\n' +
        '$$\n' +
        'x_H = \\frac{x_A + x_C}{2} = \\frac{1 + 3}{2} = 2, \\qquad y_H = \\frac{y_A + y_C}{2} = \\frac{2 + 8}{2} = 5.\n' +
        '$$\n' +
        'Donc **$H(2\\,;\\, 5)$**.\n\n' +
        '**3. Projeté orthogonal, distance et aire**\n\n' +
        'Le triangle $ABC$ étant isocèle en $B$, la médiane $(BH)$ issue du sommet principal $B$ est également la hauteur issue de $B$, donc $(BH) \\perp (AC)$ avec $H \\in (AC)$.\n' +
        'Par définition, **$H$ est donc le projeté orthogonal de $B$ sur la droite $(AC)$**.\n' +
        'La distance du point $B$ à la droite $(AC)$ vaut $BH$ :\n' +
        '$$\n' +
        'BH = \\sqrt{(2 - 5)^2 + (5 - 4)^2} = \\sqrt{9 + 1} = \\sqrt{10}.\n' +
        '$$\n' +
        '*(On retrouve bien $BH = \\dfrac{AC}{2} = \\sqrt{10}$, car la médiane relative à l’hypoténuse mesure la moitié de l’hypoténuse !)*\n' +
        'Enfin, l’aire du triangle rectangle $ABC$ vaut :\n' +
        '$$\n' +
        '\\mathcal{A}_{ABC} = \\frac{AB \\times BC}{2} = \\frac{2\\sqrt{5} \\times 2\\sqrt{5}}{2} = \\frac{20}{2} = 10\\text{ unités d’aire}\n' +
        '$$\n' +
        '(et on vérifie bien que $\\dfrac{AC \\times BH}{2} = \\dfrac{2\\sqrt{10} \\times \\sqrt{10}}{2} = 10$).',
      agregNote:
        'Toujours penser à préciser « le repère étant **orthonormé** » avant d’utiliser la formule de la distance $AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$ : dans un repère quelconque, cette formule est fausse !'
    },
    {
      id: 'ex-2de-8-1',
      level: '2de',
      chapterId: '2de-8',
      title: 'Information chiffrée : proportions de proportions, évolutions et taux réciproque',
      difficulty: 2,
      duration: '15 min',
      tags: ['Information chiffrée', 'Proportions', 'Taux réciproque'],
      statement:
        '1. Dans un lycée de $800$ élèves, $60\\,\\%$ sont demi-pensionnaires, et parmi les demi-pensionnaires, $35\\,\\%$ pratiquent un sport en association sportive.\n' +
        'Quelle est la proportion (en pourcentage) d’élèves du lycée qui sont à la fois demi-pensionnaires et inscrits à l’association sportive ? Combien d’élèves cela représente-t-il ?\n\n' +
        '2. Le chiffre d’affaires d’une entreprise augmente de $25\\,\\%$ la première année, puis diminue de $12\\,\\%$ la deuxième année.\n' +
        'a) Déterminer le taux d’évolution global sur les deux années.\n' +
        'b) Quel taux d’évolution (arrondi à $0{,}01\\,\\%$ près) la troisième année permettrait de revenir exactement au chiffre d’affaires initial ?',
      hints: [
        'Si $A \\subset B \\subset E$, la proportion de $A$ dans $E$ est le **produit** $p_E(A) = p_E(B) \\times p_B(A)$.',
        'Multiplier les coefficients multiplicateurs : $CM = (1 + t_1)(1 + t_2)$. Le coefficient multiplicateur réciproque est $CM\' = \\dfrac{1}{CM}$.'
      ],
      solution:
        '**1. Proportion de proportion**\n\n' +
        'Notons $E$ l’ensemble des élèves, $D$ les demi-pensionnaires ($p_1 = 0{,}60$) et $S$ les sportifs parmi les demi-pensionnaires ($p_2 = 0{,}35$). La proportion d’élèves dans $D \\cap S$ au sein du lycée vaut :\n' +
        '$$\n' +
        'p = p_1 \\times p_2 = 0{,}60 \\times 0{,}35 = 0{,}21 = 21\\,\\%.\n' +
        '$$\n' +
        'Cela représente $0{,}21 \\times 800 = 168$ élèves.\n\n' +
        '**2. Évolutions successives et taux réciproque**\n\n' +
        'a) Les coefficients multiplicateurs sont $CM_1 = 1 + 0{,}25 = 1{,}25$ et $CM_2 = 1 - 0{,}12 = 0{,}88$. Le coefficient multiplicateur global vaut :\n' +
        '$$\n' +
        'CM = 1{,}25 \\times 0{,}88 = 1{,}10.\n' +
        '$$\n' +
        'Le taux d’évolution global est $t = CM - 1 = +0{,}10$, soit une **hausse globale de $10\\,\\%$**.\n\n' +
        'b) Le coefficient multiplicateur réciproque est l’inverse de $CM$ :\n' +
        '$$\n' +
        'CM\' = \\frac{1}{1{,}10} = \\frac{10}{11} \\approx 0{,}90909.\n' +
        '$$\n' +
        'Le taux réciproque vaut $t\' = CM\' - 1 = -\\dfrac{1}{11} \\approx -0{,}09091$, soit une **baisse d’environ $9{,}09\\,\\%$**.',
      agregNote:
        'Pour les élèves qui poursuivent en 1re Spé ou en SES, retenez la règle d’or : le taux réciproque d’une hausse de $+t$ n’est jamais $-t$, mais $\\frac{1}{1+t} - 1 = \\frac{-t}{1+t}$ (en valeur absolue, toujours plus petit que $t$ après une hausse, et plus grand que $t$ après une baisse).'
    },
    {
      id: 'ex-2de-9-1',
      level: '2de',
      chapterId: '2de-9',
      title: 'Statistiques descriptives complètes : quartiles, écart-type et fluctuation',
      difficulty: 2,
      duration: '18 min',
      tags: ['Statistiques', 'Écart-type', 'Quartiles'],
      statement:
        'Les notes (sur $20$) obtenues par un groupe de $20$ élèves à un devoir sont regroupées ci-dessous :\n\n' +
        '| Note $x_i$ | $8$ | $10$ | $12$ | $14$ | $16$ |\n' +
        '| --- | --- | --- | --- | --- | --- |\n' +
        '| Effectif $n_i$ | $2$ | $4$ | $6$ | $5$ | $3$ |\n\n' +
        '1. Calculer la moyenne $\\bar{x}$, la variance $V$ et l’écart-type $\\sigma$ (arrondi au centième) de cette série.\n\n' +
        '2. Déterminer la médiane $\\text{Me}$, le premier quartile $Q_1$, le troisième quartile $Q_3$ et l’écart interquartile $Q_3 - Q_1$.\n\n' +
        '3. Dans un sondage portant sur $n = 400$ personnes, on suppose que la proportion réelle de favorables est $p = 0{,}52$. Déterminer l’intervalle $\\left[p - \\dfrac{1}{\\sqrt{n}}\\,;\\, p + \\dfrac{1}{\\sqrt{n}}\\right]$ et interpréter une fréquence observée de $f = 0{,}55$.',
      hints: [
        'Pour la variance, la formule de König-Huygens $V = \\dfrac{1}{N}\\sum n_i x_i^2 - \\bar{x}^2$ est souvent plus rapide (et sans décimales intermédiaires) que $\\dfrac{1}{N}\\sum n_i (x_i - \\bar{x})^2$ !',
        'Pour les quartiles avec $N = 20$ : dresser d’abord la ligne des **effectifs cumulés croissants** ($2, 6, 12, 17, 20$) ; $Q_1$ est la $5^{\\text{e}}$ valeur ($0{,}25 \\times 20 = 5$) et $Q_3$ la $15^{\\text{e}}$ ($0{,}75 \\times 20 = 15$).'
      ],
      solution:
        '**1. Moyenne, variance et écart-type**\n\n' +
        '- Effectif total : $N = 2 + 4 + 6 + 5 + 3 = 20$.\n' +
        '- Moyenne :\n' +
        '$$\n' +
        '\\bar{x} = \\frac{2\\times 8 + 4\\times 10 + 6\\times 12 + 5\\times 14 + 3\\times 16}{20} = \\frac{16 + 40 + 72 + 70 + 48}{20} = \\frac{246}{20} = 12{,}3.\n' +
        '$$\n' +
        '- Variance (par König-Huygens) :\n' +
        '$$\n' +
        '\\frac{1}{20}\\sum n_i x_i^2 = \\frac{2\\times 64 + 4\\times 100 + 6\\times 144 + 5\\times 196 + 3\\times 256}{20} = \\frac{128 + 400 + 864 + 980 + 768}{20} = \\frac{3\\,140}{20} = 157.\n' +
        '$$\n' +
        'D’où :\n' +
        '$$\n' +
        'V = 157 - 12{,}3^2 = 157 - 151{,}29 = 5{,}71, \\qquad \\sigma = \\sqrt{5{,}71} \\approx 2{,}39.\n' +
        '$$\n\n' +
        '**2. Médiane et quartiles**\n\n' +
        'Les effectifs cumulés croissants sont : $2$ (pour $8$), $6$ (pour $10$), $12$ (pour $12$), $17$ (pour $14$), $20$ (pour $16$).\n' +
        '- $Q_1$ : $\\dfrac{20}{4} = 5$, la $5^{\\text{e}}$ valeur vaut **$Q_1 = 10$**.\n' +
        '- $\\text{Me}$ : $N = 20$ pair, la $10^{\\text{e}}$ et la $11^{\\text{e}}$ valeurs valent toutes deux $12$, donc **$\\text{Me} = 12$**.\n' +
        '- $Q_3$ : $\\dfrac{3 \\times 20}{4} = 15$, la $15^{\\text{e}}$ valeur vaut **$Q_3 = 14$**.\n' +
        '- Écart interquartile : **$Q_3 - Q_1 = 14 - 10 = 4$**.\n\n' +
        '**3. Fluctuation d’échantillonnage**\n\n' +
        'Pour $n = 400$, $\\dfrac{1}{\\sqrt{n}} = \\dfrac{1}{20} = 0{,}05$. L’intervalle vaut :\n' +
        '$$\n' +
        '[0{,}52 - 0{,}05\\,;\\, 0{,}52 + 0{,}05] = [0{,}47\\,;\\, 0{,}57].\n' +
        '$$\n' +
        'La fréquence observée $f = 0{,}55$ appartient à cet intervalle : elle est donc compatible avec l’hypothèse $p = 0{,}52$ au seuil d’environ $95\\,\\%$.',
      agregNote:
        'Toujours associer les couples d’indicateurs cohérents : le couple *(moyenne, écart-type)* (sensible aux valeurs extrêmes) et le couple *(médiane, écart interquartile)* (robuste aux valeurs aberrantes).'
    },
    {
      id: 'ex-2de-10-1',
      level: '2de',
      chapterId: '2de-10',
      title: 'Probabilités sur un univers fini : tableau croisé et formule de l’union',
      difficulty: 2,
      duration: '15 min',
      tags: ['Probabilités', 'Tableau croisé', 'Union et intersection'],
      statement:
        'Dans une médiathèque de $500$ abonnés :\n' +
        '- $300$ abonnés empruntent des romans ($R$) ;\n' +
        '- $180$ abonnés empruntent des films ($F$) ;\n' +
        '- $90$ abonnés empruntent à la fois des romans et des films.\n' +
        'On choisit un abonné au hasard (situation d’équiprobabilité).\n\n' +
        '1. Compléter le tableau croisé d’effectifs des événements $R, \\overline{R}, F, \\overline{F}$.\n\n' +
        '2. Calculer $P(R)$, $P(F)$ et $P(R \\cap F)$, puis en déduire $P(R \\cup F)$ par la formule du cours.\n\n' +
        '3. Décrire par une phrase l’événement $\\overline{R \\cup F} = \\overline{R} \\cap \\overline{F}$ et calculer sa probabilité de deux façons.',
      hints: [
        'Attention : parmi les $300$ qui empruntent des romans, $90$ empruntent aussi des films, donc $300 - 90 = 210$ empruntent des romans mais pas de films !',
        'Formule fondamentale de la réunion : $P(R \\cup F) = P(R) + P(F) - P(R \\cap F)$.'
      ],
      solution:
        '**1. Tableau croisé d’effectifs**\n\n' +
        '| | $F$ | $\\overline{F}$ | Total |\n' +
        '| --- | --- | --- | --- |\n' +
        '| $R$ | $90$ | $210$ | $300$ |\n' +
        '| $\\overline{R}$ | $90$ | $110$ | $200$ |\n' +
        '| Total | $180$ | $320$ | $500$ |\n\n' +
        '**2. Calculs de probabilités et de $P(R \\cup F)$**\n\n' +
        'En situation d’équiprobabilité :\n' +
        '$$\n' +
        'P(R) = \\frac{300}{500} = 0{,}60, \\qquad P(F) = \\frac{180}{500} = 0{,}36, \\qquad P(R \\cap F) = \\frac{90}{500} = 0{,}18.\n' +
        '$$\n' +
        'Par la formule de la réunion (principe d’inclusion-exclusion) :\n' +
        '$$\n' +
        'P(R \\cup F) = P(R) + P(F) - P(R \\cap F) = 0{,}60 + 0{,}36 - 0{,}18 = 0{,}78.\n' +
        '$$\n' +
        'La probabilité qu’un abonné emprunte au moins un roman ou un film vaut **$0{,}78$**.\n\n' +
        '**3. Événement contraire $\\overline{R} \\cap \\overline{F}$**\n\n' +
        'L’événement $\\overline{R} \\cap \\overline{F}$ signifie : « l’abonné choisi n’emprunte ni romans ni films ».\n' +
        '- *Méthode 1 (événement contraire) :* $P(\\overline{R \\cup F}) = 1 - P(R \\cup F) = 1 - 0{,}78 = 0{,}22$.\n' +
        '- *Méthode 2 (lecture du tableau) :* $P(\\overline{R} \\cap \\overline{F}) = \\dfrac{110}{500} = 0{,}22$.\n' +
        'Les deux résultats coïncident parfaitement.',
      agregNote:
        'Remarquez la loi de De Morgan à l’œuvre dans la question 3 : le contraire de « $R$ ou $F$ » est « non-$R$ **et** non-$F$ » ($\\overline{R \\cup F} = \\overline{R} \\cap \\overline{F}$).'
    },

    // =========================================================================
    // PREMIÈRE SPÉCIALITÉ (1re) — 16 exercices (1re-1 à 1re-10)
    // =========================================================================
    {
      id: 'ex-1re-1-1',
      level: '1re',
      chapterId: '1re-1',
      title: 'Second degré : forme canonique, discriminant, factorisation et signe',
      difficulty: 2,
      duration: '18 min',
      tags: ['Second degré', 'Forme canonique', 'Signe'],
      statement:
        'On considère le polynôme du second degré défini sur $\\mathbb{R}$ par $P(x) = -2x^2 + 5x + 3$.\n\n' +
        '1. Mettre $P(x)$ sous forme canonique $a(x - \\alpha)^2 + \\beta$, et en déduire les coordonnées du sommet de sa parabole ainsi que son maximum.\n\n' +
        '2. Calculer le discriminant $\\Delta$, déterminer les racines de $P$ et donner sa forme factorisée.\n\n' +
        '3. Résoudre dans $\\mathbb{R}$ l’inéquation $-2x^2 + 5x + 3 > 0$, puis $\\dfrac{-2x^2 + 5x + 3}{x - 1} \\ge 0$.',
      hints: [
        'Pour la forme canonique, factoriser d’abord par $a = -2$ : $-2\\left(x^2 - \\dfrac{5}{2}x\\right) + 3$, puis reconnaître le début du carré $\\left(x - \\dfrac{5}{4}\\right)^2$.',
        'Règle de signe du trinôme : $P(x)$ est du signe de $a$ ($< 0$) à l’extérieur des racines, et du signe de $-a$ ($> 0$) entre les racines !'
      ],
      solution:
        '**1. Forme canonique et sommet**\n\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'P(x) &= -2\\left(x^2 - \\frac{5}{2}x\\right) + 3 \\\\\n' +
        '&= -2\\left[\\left(x - \\frac{5}{4}\\right)^2 - \\frac{25}{16}\\right] + 3 \\\\\n' +
        '&= -2\\left(x - \\frac{5}{4}\\right)^2 + \\frac{25}{8} + \\frac{24}{8} = -2\\left(x - \\frac{5}{4}\\right)^2 + \\frac{49}{8}.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Comme $a = -2 < 0$, la parabole est tournée vers le bas, son sommet est $S\\!\\left(\\dfrac{5}{4}\\,;\\, \\dfrac{49}{8}\\right)$, et $P$ admet un **maximum égal à $\\dfrac{49}{8} = 6{,}125$** atteint en $x = \\dfrac{5}{4}$.\n\n' +
        '**2. Discriminant, racines et factorisation**\n\n' +
        '$$\n' +
        '\\Delta = 5^2 - 4(-2)(3) = 25 + 24 = 49 = 7^2 > 0.\n' +
        '$$\n' +
        'Le trinôme possède deux racines réelles distinctes :\n' +
        '$$\n' +
        'x_1 = \\frac{-5 + 7}{2(-2)} = \\frac{2}{-4} = -\\frac{1}{2}, \\qquad x_2 = \\frac{-5 - 7}{2(-2)} = \\frac{-12}{-4} = 3.\n' +
        '$$\n' +
        'Forme factorisée (ne pas oublier le coefficient dominant $a = -2$ !) :\n' +
        '$$\n' +
        'P(x) = -2\\left(x + \\frac{1}{2}\\right)(x - 3) = -(2x + 1)(x - 3).\n' +
        '$$\n\n' +
        '**3. Inéquations**\n\n' +
        '- Comme $a = -2 < 0$, $P(x) > 0$ strictement entre les racines : **$\\mathcal{S}_1 = \\left]-\\dfrac{1}{2}\\,;\\, 3\\right[$**.\n' +
        '- Pour $\\dfrac{P(x)}{x - 1} \\ge 0$ (valeur interdite $x = 1$), croisons le signe de $P(x)$ (négatif sur $]-\\infty, -\\frac{1}{2}[$ et $]3, +\\infty[$, positif sur $]-\\frac{1}{2}, 3[$) avec celui de $x - 1$ (négatif avant $1$, positif après $1$) :\n' +
        '  - sur $\\left]-\\infty\\,;\\, -\\dfrac{1}{2}\\right]$ : $\\dfrac{(-)}{(-)} = (+)$ ;\n' +
        '  - sur $\\left]-\\dfrac{1}{2}\\,;\\, 1\\right[$ : $\\dfrac{(+)}{(-)} = (-)$ ;\n' +
        '  - sur $]1\\,;\\, 3]$ : $\\dfrac{(+)}{(+)} = (+)$ ;\n' +
        '  - sur $]3\\,;\\, +\\infty[$ : $\\dfrac{(-)}{(+)} = (-)$.\n' +
        'D’où **$\\mathcal{S}_2 = \\left]-\\infty\\,;\\, -\\dfrac{1}{2}\\right] \\;\\cup\\; ]1\\,;\\, 3]$**.',
      agregNote:
        'Vérification express des racines grâce aux relations somme-produit : $x_1 + x_2 = -\\frac{1}{2} + 3 = \\frac{5}{2} = -\\frac{b}{a}$ et $x_1 x_2 = -\\frac{3}{2} = \\frac{c}{a}$. Ce double contrôle prend 3 secondes et éradique les erreurs de signe dans les formules de racines !'
    },
    {
      id: 'ex-1re-1-2',
      level: '1re',
      chapterId: '1re-1',
      title: 'Équation bicarrée et discussion paramétrique d’une tangence',
      difficulty: 3,
      duration: '25 min',
      tags: ['Second degré', 'Paramètre', 'Bicarrée'],
      statement:
        '1. Résoudre dans $\\mathbb{R}$ l’équation bicarrée $x^4 - 5x^2 + 4 = 0$ à l’aide du changement d’inconnue $X = x^2$.\n\n' +
        '2. Dans le plan repéré, on considère la parabole $\\mathcal{P}$ d’équation $y = x^2 - 2x + 3$ et la famille de droites $(D_m)$ d’équation $y = mx + 2$, où $m$ est un paramètre réel.\n' +
        'a) Montrer que les abscisses des points d’intersection de $\\mathcal{P}$ et $(D_m)$ sont solutions de $x^2 - (m + 2)x + 1 = 0$.\n' +
        'b) Discuter, suivant les valeurs du paramètre $m$, le nombre de points d’intersection entre $\\mathcal{P}$ et $(D_m)$.\n' +
        'c) Pour quelles valeurs de $m$ la droite $(D_m)$ est-elle tangente à $\\mathcal{P}$ ? Donner les coordonnées des points de contact correspondants.',
      hints: [
        'Pour l’équation bicarrée, chaque racine positive $X > 0$ fournit **deux** solutions réelles $x = \\pm\\sqrt{X}$.',
        'Pour la question 2b, calculer le discriminant $\\Delta_m$ en fonction de $m$, le factoriser sous la forme $m(m + 4)$ et dresser son tableau de signes par rapport à $m$ !'
      ],
      solution:
        '**1. Équation bicarrée $x^4 - 5x^2 + 4 = 0$**\n\n' +
        'Posons $X = x^2 \\ge 0$. L’équation devient $X^2 - 5X + 4 = 0$, qui se factorise en $(X - 1)(X - 4) = 0$, d’où $X = 1$ ou $X = 4$.\n' +
        '- $x^2 = 1 \\iff x = -1 \\text{ ou } x = 1$ ;\n' +
        '- $x^2 = 4 \\iff x = -2 \\text{ ou } x = 2$.\n' +
        'Conclusion : $\\mathcal{S} = \\{-2\\,;\\, -1\\,;\\, 1\\,;\\, 2\\}$.\n\n' +
        '**2. Intersection de $\\mathcal{P}$ et $(D_m)$**\n\n' +
        'a) Un point $M(x\\,;\\, y)$ appartient à $\\mathcal{P} \\cap (D_m)$ si et seulement si $y = mx + 2$ et :\n' +
        '$$\n' +
        'x^2 - 2x + 3 = mx + 2 \\iff x^2 - (m + 2)x + 1 = 0.\n' +
        '$$\n\n' +
        'b) Le discriminant de cette équation du second degré en $x$ vaut :\n' +
        '$$\n' +
        '\\Delta_m = (-(m + 2))^2 - 4 \\times 1 \\times 1 = (m + 2)^2 - 4 = m^2 + 4m = m(m + 4).\n' +
        '$$\n' +
        'Étudions le signe du trinôme $m(m + 4)$ (de racines $-4$ et $0$, coefficient dominant $+1 > 0$) :\n' +
        '- Si $m \\in ]-\\infty\\,;\\, -4[ \\cup ]0\\,;\\, +\\infty[$, alors $\\Delta_m > 0$ : **deux points d’intersection distincts**.\n' +
        '- Si $m = -4$ ou $m = 0$, alors $\\Delta_m = 0$ : **un unique point d’intersection** (position de tangence).\n' +
        '- Si $m \\in ]-4\\,;\\, 0[$, alors $\\Delta_m < 0$ : **aucun point d’intersection**.\n\n' +
        'c) Les deux droites tangentes passant par le point pivot $A(0\\,;\\, 2)$ correspondent à :\n' +
        '- **$m = 0$** (droite $y = 2$) : racine double $x = \\dfrac{0 + 2}{2} = 1$, point de contact $T_1(1\\,;\\, 2)$.\n' +
        '- **$m = -4$** (droite $y = -4x + 2$) : racine double $x = \\dfrac{-4 + 2}{2} = -1$, point de contact $T_2(-1\\,;\\, 6)$.',
      agregNote:
        'Un grand classique de 1re Spé : la méthode du discriminant $\\Delta_m = 0$ permet de trouver les tangentes à une parabole sans même recourir à la dérivation ! On vérifiera facilement que $f\'(x) = 2x - 2$ donne bien $f\'(1) = 0$ et $f\'(-1) = -4$.'
    },
    {
      id: 'ex-1re-2-1',
      level: '1re',
      chapterId: '1re-2',
      title: 'Taux d’accroissement, dérivées usuelles et équation de tangente',
      difficulty: 2,
      duration: '18 min',
      tags: ['Dérivation', 'Taux d’accroissement', 'Tangente'],
      statement:
        '1. En revenant à la définition du nombre dérivé (limite du taux d’accroissement lorsque $h \\to 0$), démontrer que la fonction $f(x) = x^2 - 3x$ est dérivable en $a = 2$ et calculer $f\'(2)$.\n\n' +
        '2. Calculer les fonctions dérivées (en précisant le domaine de dérivabilité) de :\n' +
        '- $g(x) = (2x + 1)\\sqrt{x}$ sur $]0\\,;\\, +\\infty[$\n' +
        '- $k(x) = \\dfrac{3x - 1}{x^2 + 1}$ sur $\\mathbb{R}$\n\n' +
        '3. Déterminer l’équation réduite de la tangente à la courbe de $k$ au point d’abscisse $0$.',
      hints: [
        'Pour la question 1, calculer $\\tau(h) = \\dfrac{f(2 + h) - f(2)}{h}$ pour $h \\neq 0$, simplifier par $h$, puis faire tendre $h$ vers $0$.',
        'Rappeler $(uv)\' = u\'v + uv\'$ et $\\left(\\dfrac{u}{v}\\right)\' = \\dfrac{u\'v - uv\'}{v^2}$ ; équation de la tangente en $a$ : $y = k\'(a)(x - a) + k(a)$.'
      ],
      solution:
        '**1. Nombre dérivé $f\'(2)$ par le taux d’accroissement**\n\n' +
        'On a $f(2) = 2^2 - 3 \\times 2 = -2$. Pour tout réel $h \\neq 0$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\frac{f(2 + h) - f(2)}{h} &= \\frac{(2 + h)^2 - 3(2 + h) - (-2)}{h} \\\\\n' +
        '&= \\frac{(4 + 4h + h^2 - 6 - 3h) + 2}{h} = \\frac{h + h^2}{h} = 1 + h.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Lorsque $h \\to 0$, $1 + h \\to 1 \\in \\mathbb{R}$. Donc $f$ est dérivable en $2$ et **$f\'(2) = 1$**.\n\n' +
        '**2. Calculs de dérivées**\n\n' +
        '- Pour $g(x) = (2x + 1)\\sqrt{x}$, produit de fonctions dérivables sur $]0\\,;\\, +\\infty[$ :\n' +
        '$$\n' +
        'g\'(x) = 2\\sqrt{x} + (2x + 1)\\frac{1}{2\\sqrt{x}} = \\frac{4x + 2x + 1}{2\\sqrt{x}} = \\frac{6x + 1}{2\\sqrt{x}}.\n' +
        '$$\n' +
        '- Pour $k(x) = \\dfrac{3x - 1}{x^2 + 1}$, quotient de fonctions dérivables sur $\\mathbb{R}$ avec $x^2 + 1 > 0$ :\n' +
        '$$\n' +
        'k\'(x) = \\frac{3(x^2 + 1) - (3x - 1)(2x)}{(x^2 + 1)^2} = \\frac{3x^2 + 3 - 6x^2 + 2x}{(x^2 + 1)^2} = \\frac{-3x^2 + 2x + 3}{(x^2 + 1)^2}.\n' +
        '$$\n\n' +
        '**3. Tangente à $\\mathcal{C}_k$ en $a = 0$**\n\n' +
        'On calcule $k(0) = \\dfrac{-1}{1} = -1$ et $k\'(0) = \\dfrac{3}{1^2} = 3$.\n' +
        'La tangente en $0$ a pour équation $y = k\'(0)(x - 0) + k(0)$, soit :\n' +
        '$$\n' +
        'y = 3x - 1.\n' +
        '$$',
      agregNote:
        'Attention à la dérivabilité de $x \\mapsto \\sqrt{x}$ : elle est définie sur $[0\\,;\\, +\\infty[$, mais dérivable seulement sur l’ouvert **$]0\\,;\\, +\\infty[$** (tangente verticale en $0$).'
    },
    {
      id: 'ex-1re-2-2',
      level: '1re',
      chapterId: '1re-2',
      title: 'Tangentes à une parabole passant par un point extérieur',
      difficulty: 3,
      duration: '22 min',
      tags: ['Tangente', 'Dérivation', 'Second degré'],
      statement:
        'Soit $\\mathcal{P}$ la parabole représentative de la fonction $f(x) = x^2$ sur $\\mathbb{R}$, et soit le point $P(1\\,;\\, -3)$.\n\n' +
        '1. Vérifier que le point $P$ n’appartient pas à $\\mathcal{P}$.\n\n' +
        '2. Pour un réel $a$ quelconque, déterminer l’équation réduite de la tangente $T_a$ à $\\mathcal{P}$ au point d’abscisse $a$.\n\n' +
        '3. Déterminer toutes les tangentes à $\\mathcal{P}$ qui passent par le point $P$, et vérifier que les points de tangence trouvés sont bien deux points distincts de $\\mathcal{P}$.',
      hints: [
        'Ne surtout pas calculer $f\'(1)$ : $P(1\\,;\\, -3)$ n’est PAS sur la courbe ! Il faut introduire une inconnue $a$ représentant l’abscisse du point de tangence inconnu.',
        'Écrire que $P(1\\,;\\, -3) \\in T_a$ en remplaçant $x$ par $1$ et $y$ par $-3$ dans l’équation de $T_a$, ce qui donne une équation du second degré en $a$.'
      ],
      solution:
        '**1. Position de $P$**\n\n' +
        'On a $f(1) = 1^2 = 1 \\neq -3$, donc $P(1\\,;\\, -3) \\notin \\mathcal{P}$.\n\n' +
        '**2. Équation de la tangente $T_a$ en un point d’abscisse $a$**\n\n' +
        'La fonction $f$ est dérivable sur $\\mathbb{R}$ de dérivée $f\'(x) = 2x$. En tout réel $a$, $f(a) = a^2$ et $f\'(a) = 2a$, donc $T_a$ a pour équation :\n' +
        '$$\n' +
        'y = 2a(x - a) + a^2 \\iff y = 2ax - a^2.\n' +
        '$$\n\n' +
        '**3. Tangentes passant par $P(1\\,;\\, -3)$**\n\n' +
        'Le point $P(1\\,;\\, -3)$ appartient à $T_a$ si et seulement si ses coordonnées vérifient l’équation de $T_a$ :\n' +
        '$$\n' +
        '-3 = 2a(1) - a^2 \\iff a^2 - 2a - 3 = 0.\n' +
        '$$\n' +
        'Résolvons cette équation du second degré en $a$ : $\\Delta = (-2)^2 - 4(1)(-3) = 16 = 4^2$, d’où :\n' +
        '$$\n' +
        'a_1 = \\frac{2 - 4}{2} = -1 \\qquad \\text{et} \\qquad a_2 = \\frac{2 + 4}{2} = 3.\n' +
        '$$\n' +
        'Il existe donc exactement **deux tangentes** à $\\mathcal{P}$ passant par $P(1\\,;\\, -3)$ :\n' +
        '- au point $A(-1\\,;\\, 1)$ : $T_{-1}$ d’équation **$y = -2x - 1$** (vérification en $x = 1$ : $y = -3$) ;\n' +
        '- au point $B(3\\,;\\, 9)$ : $T_3$ d’équation **$y = 6x - 9$** (vérification en $x = 1$ : $y = -3$).',
      agregNote:
        'C’est l’un des exercices les plus sélectifs de Première Spécialité : le réflexe fondamental est de distinguer l’**abscisse $a$ du point de tangence** de la **variable courante $x$** de l’équation de la tangente.'
    },
    {
      id: 'ex-1re-3-1',
      level: '1re',
      chapterId: '1re-3',
      title: 'Étude complète d’une fonction cubique et extrema sur un intervalle',
      difficulty: 2,
      duration: '20 min',
      tags: ['Variations', 'Dérivation', 'Extrema'],
      statement:
        'On considère la fonction $f$ définie sur l’intervalle $[-2\\,;\\, 5]$ par :\n' +
        '$$\n' +
        'f(x) = x^3 - 3x^2 - 9x + 5.\n' +
        '$$\n' +
        '1. Calculer $f\'(x)$ et la factoriser.\n\n' +
        '2. Étudier le signe de $f\'(x)$ sur $[-2\\,;\\, 5]$, puis dresser le tableau complet des variations de $f$ sur $[-2\\,;\\, 5]$.\n\n' +
        '3. Préciser le minimum et le maximum globaux de $f$ sur $[-2\\,;\\, 5]$, ainsi que le nombre de solutions de l’équation $f(x) = 0$ sur $[-2\\,;\\, 5]$.',
      hints: [
        'Après avoir calculé $f\'(x) = 3x^2 - 6x - 9$, mettre $3$ en facteur avant de chercher les racines ($x = -1$ est une racine évidente !).',
        'Pour les extrema **globaux** sur un segment $[-2\\,;\\, 5]$, comparer impérativement les extrema locaux **et** les valeurs aux bornes $f(-2)$ et $f(5)$ !'
      ],
      solution:
        '**1. Dérivée et factorisation**\n\n' +
        '$f$ est une fonction polynôme, donc dérivable sur $\\mathbb{R}$ :\n' +
        '$$\n' +
        'f\'(x) = 3x^2 - 6x - 9 = 3(x^2 - 2x - 3) = 3(x + 1)(x - 3).\n' +
        '$$\n\n' +
        '**2. Signe de $f\'(x)$ et variations sur $[-2\\,;\\, 5]$**\n\n' +
        'Le trinôme $3(x + 1)(x - 3)$ (coefficient dominant $+3 > 0$) s’annule en $-1$ et $3$ :\n' +
        '- $f\'(x) > 0$ sur $[-2\\,;\\, -1[$ et sur $]3\\,;\\, 5]$ ;\n' +
        '- $f\'(x) < 0$ sur $]-1\\,;\\, 3[$.\n\n' +
        'Calculons les valeurs remarquables :\n' +
        '- $f(-2) = -8 - 12 + 18 + 5 = 3$ ;\n' +
        '- $f(-1) = -1 - 3 + 9 + 5 = 10$ ;\n' +
        '- $f(3) = 27 - 27 - 27 + 5 = -22$ ;\n' +
        '- $f(5) = 125 - 75 - 45 + 5 = 10$.\n\n' +
        'Ainsi $f$ est strictement croissante sur $[-2\\,;\\, -1]$ (de $3$ à $10$), strictement décroissante sur $[-1\\,;\\, 3]$ (de $10$ à $-22$), puis strictement croissante sur $[3\\,;\\, 5]$ (de $-22$ à $10$).\n\n' +
        '**3. Extrema globaux et solutions de $f(x) = 0$**\n\n' +
        '- **Minimum global sur $[-2\\,;\\, 5]$ :** $-22$, atteint uniquement en $x = 3$.\n' +
        '- **Maximum global sur $[-2\\,;\\, 5]$ :** $10$, atteint **deux fois**, en $x = -1$ et à la borne $x = 5$ !\n' +
        '- **Équation $f(x) = 0$ :** sur $[-2\\,;\\, -1]$, $f(x) \\ge 3 > 0$ (aucune solution) ; sur $[-1\\,;\\, 3]$, $f$ décroît strictement de $10$ à $-22$ ($1$ solution) ; sur $[3\\,;\\, 5]$, $f$ croît strictement de $-22$ à $10$ ($1$ solution). L’équation $f(x) = 0$ admet donc exactement **$2$ solutions** sur $[-2\\,;\\, 5]$.',
      agregNote:
        'Un bel exemple où un extremum global est atteint simultanément en un point intérieur critique ($x = -1$) et à une borne de l’intervalle ($x = 5$) : d’où l’importance capitale de toujours calculer les images aux bornes du domaine !'
    },
    {
      id: 'ex-1re-3-2',
      level: '1re',
      chapterId: '1re-3',
      title: 'Optimisation industrielle : boîte de conserve cylindrique minimale (Défi Majorant)',
      difficulty: 4,
      duration: '30 min',
      tags: ['Optimisation', 'Dérivation', 'Géométrie', 'Défi Majorant'],
      statement:
        'Un industriel fabrique des boîtes de conserve cylindriques fermées (avec fond et couvercle) de volume fixé $V = 1\\text{ L} = 1\\,000\\text{ cm}^3$.\n' +
        'On note $r > 0$ le rayon de la base et $h > 0$ la hauteur du cylindre (en centimètres).\n\n' +
        '1. Exprimer la hauteur $h$ en fonction de $r$.\n\n' +
        '2. Montrer que l’aire totale de tôle utilisée (surface latérale $+$ deux disques de base) est donnée pour tout $r > 0$ par :\n' +
        '$$\n' +
        'S(r) = 2\\pi r^2 + \\frac{2\\,000}{r}.\n' +
        '$$\n\n' +
        '3. Calculer $S\'(r)$, étudier son signe sur $]0\\,;\\, +\\infty[$ et en déduire la valeur exacte $r_0$ qui minimise la quantité de métal utilisée.\n\n' +
        '4. **Résultat remarquable :** démontrer que pour cette boîte optimale, on a exactement **$h_0 = 2r_0$** (la hauteur est égale au diamètre de la base !).',
      hints: [
        'Le volume vaut $V = \\pi r^2 h = 1\\,000$, et l’aire totale vaut $2 \\times \\pi r^2 + (2\\pi r) \\times h$.',
        'Pour étudier le signe de $S\'(r) = 4\\pi r - \\dfrac{2\\,000}{r^2} = \\dfrac{4\\pi r^3 - 2\\,000}{r^2}$, utiliser la stricte croissance de la fonction cube sur $]0\\,;\\, +\\infty[$ !'
      ],
      solution:
        '**1. Hauteur $h$ en fonction de $r$**\n\n' +
        'Puisque $V = \\pi r^2 h = 1\\,000$ avec $r > 0$, on obtient :\n' +
        '$$\n' +
        'h = \\frac{1\\,000}{\\pi r^2}.\n' +
        '$$\n\n' +
        '**2. Aire totale de tôle $S(r)$**\n\n' +
        'La boîte comprend deux disques de base d’aire $\\pi r^2$ chacun et une face latérale rectangulaire (une fois déroulée) de dimensions $2\\pi r$ par $h$, donc :\n' +
        '$$\n' +
        'S(r) = 2\\pi r^2 + 2\\pi r h = 2\\pi r^2 + 2\\pi r \\cdot \\frac{1\\,000}{\\pi r^2} = 2\\pi r^2 + \\frac{2\\,000}{r}.\n' +
        '$$\n\n' +
        '**3. Étude des variations de $S$ sur $]0\\,;\\, +\\infty[$**\n\n' +
        'La fonction $S$ est dérivable sur $]0\\,;\\, +\\infty[$ et pour tout $r > 0$ :\n' +
        '$$\n' +
        'S\'(r) = 4\\pi r - \\frac{2\\,000}{r^2} = \\frac{4\\pi r^3 - 2\\,000}{r^2} = \\frac{4\\pi\\left(r^3 - \\frac{500}{\\pi}\\right)}{r^2}.\n' +
        '$$\n' +
        'Comme $\\dfrac{4\\pi}{r^2} > 0$, $S\'(r)$ est du signe de $r^3 - \\dfrac{500}{\\pi}$.\n' +
        'Posons $r_0 = \\sqrt[3]{\\dfrac{500}{\\pi}} \\approx 5{,}42\\text{ cm}$. Par stricte croissance de $r \\mapsto r^3$ sur $]0\\,;\\, +\\infty[$ :\n' +
        '- $S\'(r) < 0$ sur $]0\\,;\\, r_0[$ ($S$ strictement décroissante) ;\n' +
        '- $S\'(r_0) = 0$ ;\n' +
        '- $S\'(r) > 0$ sur $]r_0\\,;\\, +\\infty[$ ($S$ strictement croissante).\n\n' +
        'L’aire $S(r)$ admet donc un **minimum global unique** sur $]0\\,;\\, +\\infty[$ atteint en $r_0 = \\sqrt[3]{\\dfrac{500}{\\pi}} \\approx 5{,}42\\text{ cm}$.\n\n' +
        '**4. Rapport optimal hauteur / diamètre**\n\n' +
        'Par définition de $r_0$, on a $\\pi r_0^3 = 500$, donc $1\\,000 = 2\\pi r_0^3$. Reportons dans l’expression de $h_0$ :\n' +
        '$$\n' +
        'h_0 = \\frac{1\\,000}{\\pi r_0^2} = \\frac{2\\pi r_0^3}{\\pi r_0^2} = 2r_0.\n' +
        '$$\n' +
        'La boîte la plus économe en métal s’inscrit donc exactement dans un profil carré ($h_0 = \\text{diamètre} \\approx 10{,}84\\text{ cm}$), **indépendamment du volume $V$ choisi** !',
      agregNote:
        'Un chef-d’œuvre d’optimisation : en remplaçant $1\\,000$ par n’importe quel volume $V > 0$, on obtient toujours $\\pi r_0^3 = \\frac{V}{2}$ et $h_0 = 2r_0$ ! En pratique, si les boîtes réelles sont parfois un peu plus hautes, c’est à cause du coût de la soudure et des chutes lors de la découpe des disques dans des tôles rectangulaires.'
    },
    {
      id: 'ex-1re-4-1',
      level: '1re',
      chapterId: '1re-4',
      title: 'Fonction exponentielle : équations et étude de $(2x - 1)e^{-x}$',
      difficulty: 2,
      duration: '18 min',
      tags: ['Exponentielle', 'Équations', 'Variations'],
      statement:
        '1. Résoudre dans $\\mathbb{R}$ les équations et inéquations suivantes :\n' +
        '- $(E_1) : e^{3x - 1} = e^{x + 5}$\n' +
        '- $(I_1) : e^{x^2 - 4} \\ge 1$\n' +
        '- $(E_2) : e^{2x} - 3e^x + 2 = 0$\n\n' +
        '2. Étudier les variations sur $\\mathbb{R}$ de la fonction $f(x) = (2x - 1)e^{-x}$ et préciser son extremum.',
      hints: [
        'Utiliser la stricte croissance de $\\exp$ : $e^A = e^B \\iff A = B$ et $e^A \\ge e^B \\iff A \\ge B$ (en écrivant $1 = e^0$). Pour $(E_2)$, poser $X = e^x > 0$ !',
        'Pour dériver $f(x) = (2x - 1)e^{-x}$, appliquer la dérivée d’un produit en n’oubliant pas $(e^{-x})\' = -e^{-x}$, puis **factoriser par $e^{-x} > 0$** !'
      ],
      solution:
        '**1. Équations et inéquations exponentielles**\n\n' +
        '- $(E_1) : e^{3x - 1} = e^{x + 5} \\iff 3x - 1 = x + 5 \\iff 2x = 6 \\iff x = 3$. D’où $\\mathcal{S}_1 = \\{3\\}$.\n' +
        '- $(I_1) : e^{x^2 - 4} \\ge e^0 \\iff x^2 - 4 \\ge 0 \\iff (x - 2)(x + 2) \\ge 0 \\iff x \\in ]-\\infty\\,;\\, -2] \\cup [2\\,;\\, +\\infty[$.\n' +
        '- $(E_2)$ : posons $X = e^x > 0$. L’équation devient $X^2 - 3X + 2 = 0 \\iff (X - 1)(X - 2) = 0$, soit $X = 1$ ou $X = 2$ :\n' +
        '  - $e^x = 1 = e^0 \\iff x = 0$ ;\n' +
        '  - $e^x = 2 \\iff x = \\ln(2)$ (en 1re, on note aussi l’unique solution réelle dont l’exponentielle vaut $2$).\n\n' +
        '**2. Étude des variations de $f(x) = (2x - 1)e^{-x}$**\n\n' +
        '$f$ est dérivable sur $\\mathbb{R}$ comme produit de fonctions dérivables :\n' +
        '$$\n' +
        'f\'(x) = 2e^{-x} + (2x - 1)(-e^{-x}) = (2 - 2x + 1)e^{-x} = (3 - 2x)e^{-x}.\n' +
        '$$\n' +
        'Comme $e^{-x} > 0$ pour tout $x \\in \\mathbb{R}$, $f\'(x)$ est strictement du signe de $3 - 2x$ :\n' +
        '- $f\'(x) > 0$ sur $\\left]-\\infty\\,;\\, \\dfrac{3}{2}\\right[$ ($f$ strictement croissante) ;\n' +
        '- $f\'(x) < 0$ sur $\\left]\\dfrac{3}{2}\\,;\\, +\\infty\\right[$ ($f$ strictement décroissante).\n\n' +
        'La fonction $f$ admet donc un **maximum global sur $\\mathbb{R}$** en $x = \\dfrac{3}{2}$, de valeur exacte :\n' +
        '$$\n' +
        'f\\!\\left(\\frac{3}{2}\\right) = 2e^{-3/2} = \\frac{2}{e\\sqrt{e}} \\approx 0{,}446.\n' +
        '$$',
      agregNote:
        'Toujours **factoriser par l’exponentielle** après avoir dérivé un produit $(ax + b)e^{kx}$, et toujours écrire explicitement « Or $e^{-x} > 0$ pour tout $x \\in \\mathbb{R}$, donc $f\'(x)$ est du signe de... ».'
    },
    {
      id: 'ex-1re-4-2',
      level: '1re',
      chapterId: '1re-4',
      title: 'Étude de la tangente hyperbolique $f(x) = \\frac{e^x - 1}{e^x + 1}$',
      difficulty: 3,
      duration: '22 min',
      tags: ['Exponentielle', 'Parité', 'Variations'],
      statement:
        'On considère la fonction $f$ définie sur $\\mathbb{R}$ par :\n' +
        '$$\n' +
        'f(x) = \\frac{e^x - 1}{e^x + 1}.\n' +
        '$$\n' +
        '1. Justifier que $f$ est définie sur $\\mathbb{R}$ et démontrer que $f$ est une fonction **impaire**.\n\n' +
        '2. Montrer que pour tout $x \\in \\mathbb{R}$, $f(x) = 1 - \\dfrac{2}{e^x + 1}$, puis en déduire que pour tout $x \\in \\mathbb{R}$, $-1 < f(x) < 1$.\n\n' +
        '3. Calculer $f\'(x)$, démontrer que $f$ est strictement croissante sur $\\mathbb{R}$ et déterminer l’équation de sa tangente au point d’abscisse $0$.',
      hints: [
        'Pour l’imparité, calculer $f(-x) = \\dfrac{e^{-x} - 1}{e^{-x} + 1}$ et multiplier numérateur et dénominateur par $e^x$ !',
        'La forme $f(x) = 1 - \\dfrac{2}{e^x + 1}$ rend à la fois l’encadrement et la dérivation encore plus simples !'
      ],
      solution:
        '**1. Domaine et imparité**\n\n' +
        'Pour tout $x \\in \\mathbb{R}$, $e^x > 0$ donc $e^x + 1 > 1 > 0$ : $f$ est bien définie sur $\\mathbb{R}$ (symétrique par rapport à $0$).\n' +
        'Pour tout $x \\in \\mathbb{R}$, multiplions numérateur et dénominateur de $f(-x)$ par $e^x$ (en utilisant $e^{-x} e^x = 1$) :\n' +
        '$$\n' +
        'f(-x) = \\frac{e^{-x} - 1}{e^{-x} + 1} = \\frac{e^x(e^{-x} - 1)}{e^x(e^{-x} + 1)} = \\frac{1 - e^x}{1 + e^x} = -\\frac{e^x - 1}{e^x + 1} = -f(x).\n' +
        '$$\n' +
        'Donc **$f$ est impaire**.\n\n' +
        '**2. Réécriture et encadrement**\n\n' +
        'Pour tout $x \\in \\mathbb{R}$ :\n' +
        '$$\n' +
        '1 - \\frac{2}{e^x + 1} = \\frac{(e^x + 1) - 2}{e^x + 1} = \\frac{e^x - 1}{e^x + 1} = f(x).\n' +
        '$$\n' +
        'Or, comme $e^x > 0$, on a $e^x + 1 > 1 > 0$, d’où $0 < \\dfrac{1}{e^x + 1} < 1$, puis $-2 < -\\dfrac{2}{e^x + 1} < 0$, et en ajoutant $1$ :\n' +
        '$$\n' +
        '-1 < f(x) < 1.\n' +
        '$$\n\n' +
        '**3. Dérivée, variations et tangente en $0$**\n\n' +
        'En dérivant $f(x) = 1 - \\dfrac{2}{e^x + 1}$ (ou directement le quotient) :\n' +
        '$$\n' +
        'f\'(x) = 0 - 2 \\times \\frac{-e^x}{(e^x + 1)^2} = \\frac{2e^x}{(e^x + 1)^2}.\n' +
        '$$\n' +
        'Comme $2e^x > 0$ et $(e^x + 1)^2 > 0$ pour tout $x \\in \\mathbb{R}$, on a $f\'(x) > 0$ sur tout $\\mathbb{R}$ : **$f$ est strictement croissante sur $\\mathbb{R}$**.\n' +
        'En $x = 0$, $f(0) = 0$ et $f\'(0) = \\dfrac{2}{2^2} = \\dfrac{1}{2}$, donc la tangente à $\\mathcal{C}_f$ en $0$ a pour équation **$y = \\dfrac{1}{2}x$**.',
      agregNote:
        'Cette fonction n’est autre que $\\tanh(x/2)$, omniprésente en intelligence artificielle (fonction d’activation des réseaux de neurones) et en relativité restreinte (composition des vitesses !).'
    },
    {
      id: 'ex-1re-5-1',
      level: '1re',
      chapterId: '1re-5',
      title: 'Suites arithmétiques, suites géométriques et sommes de termes',
      difficulty: 2,
      duration: '18 min',
      tags: ['Suites', 'Arithmétique', 'Géométrique', 'Sommes'],
      statement:
        '1. Soit $(u_n)$ une suite arithmétique telle que $u_3 = 11$ et $u_{10} = 32$.\n' +
        'Déterminer sa raison $r$, son premier terme $u_0$, l’expression de $u_n$ en fonction de $n$, puis calculer la somme $S = u_0 + u_1 + \\dots + u_{20}$.\n\n' +
        '2. Un capital de $5\\,000$ € est placé sur un livret rémunéré à intérêts composés au taux annuel de $4\\,\\%$. On note $C_n$ le capital au bout de $n$ années ($C_0 = 5\\,000$).\n' +
        'a) Justifier que $(C_n)$ est géométrique et exprimer $C_n$ en fonction de $n$.\n' +
        'b) Calculer la somme exacte (puis arrondie à l’euro) des montants annuels $T = C_0 + C_1 + \\dots + C_9$.',
      hints: [
        'Pour une suite arithmétique, $u_p - u_k = (p - k)r$ ; et la somme vaut $(\\text{nombre de termes}) \\times \\dfrac{\\text{premier} + \\text{dernier}}{2}$ (attention : de $u_0$ à $u_{20}$, il y a **$21$ termes** !).',
        'Pour une suite géométrique de raison $q \\neq 1$, $\\sum_{k=0}^{n} q^k = \\dfrac{1 - q^{n+1}}{1 - q}$ (attention à l’exposant égal au **nombre de termes** !).'
      ],
      solution:
        '**1. Suite arithmétique $(u_n)$**\n\n' +
        '- Comme $(u_n)$ est arithmétique, $u_{10} - u_3 = (10 - 3)r$, soit :\n' +
        '$$\n' +
        '32 - 11 = 7r \\iff 21 = 7r \\iff r = 3.\n' +
        '$$\n' +
        '- Premier terme : $u_3 = u_0 + 3r \\implies u_0 = 11 - 9 = 2$.\n' +
        '- Terme général : $u_n = 2 + 3n$ pour tout $n \\in \\mathbb{N}$.\n' +
        '- Somme $S = u_0 + u_1 + \\dots + u_{20}$ : il y a $20 - 0 + 1 = 21$ termes, et $u_{20} = 2 + 60 = 62$, donc :\n' +
        '$$\n' +
        'S = 21 \\times \\frac{u_0 + u_{20}}{2} = 21 \\times \\frac{2 + 62}{2} = 21 \\times 32 = 672.\n' +
        '$$\n\n' +
        '**2. Suite géométrique $(C_n)$**\n\n' +
        'a) Chaque année, le capital augmente de $4\\,\\%$, c’est-à-dire est multiplié par $q = 1 + 0{,}04 = 1{,}04$ : pour tout $n \\in \\mathbb{N}$, $C_{n+1} = 1{,}04\\, C_n$.\n' +
        'Donc $(C_n)$ est **géométrique de raison $q = 1{,}04$** et de premier terme $C_0 = 5\\,000$, d’où :\n' +
        '$$\n' +
        'C_n = 5\\,000 \\times 1{,}04^n.\n' +
        '$$\n' +
        'b) La somme $T$ comporte $10$ termes ($k = 0$ à $9$) :\n' +
        '$$\n' +
        'T = 5\\,000 \\sum_{k=0}^{9} 1{,}04^k = 5\\,000 \\times \\frac{1{,}04^{10} - 1}{1{,}04 - 1} = 125\\,000\\left(1{,}04^{10} - 1\\right).\n' +
        '$$\n' +
        'Comme $1{,}04^{10} \\approx 1{,}480244$, on obtient $T \\approx 60\\,031$ €.',
      agregNote:
        'Le piège n°1 sur les sommes de suites est le **comptage du nombre de termes** : de l’indice $p$ à l’indice $n$, il y a toujours $(n - p + 1)$ termes (donc $n + 1$ termes de $0$ à $n$, et $n$ termes de $1$ à $n$ !).'
    },
    {
      id: 'ex-1re-5-2',
      level: '1re',
      chapterId: '1re-5',
      title: 'Suite arithmético-géométrique $u_{n+1} = 0{,}8 u_n + 60$ et somme cumulée',
      difficulty: 3,
      duration: '25 min',
      tags: ['Suite arithmético-géométrique', 'Suite auxiliaire', 'Somme'],
      statement:
        'Un club de lecture compte $100$ membres à sa création ($u_0 = 100$). Chaque année, $20\\,\\%$ des membres ne renouvellent pas leur adhésion, tandis que $60$ nouveaux adhérents s’inscrivent.\n' +
        'On modélise l’effectif l’année $n$ par la suite $(u_n)$ définie par $u_0 = 100$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = 0{,}8 u_n + 60$.\n\n' +
        '1. Calculer $u_1$ et $u_2$, et vérifier que $(u_n)$ n’est ni arithmétique ni géométrique.\n\n' +
        '2. On introduit la suite auxiliaire $v_n = u_n - 300$. Démontrer que $(v_n)$ est une suite géométrique dont on précisera la raison et le premier terme.\n\n' +
        '3. En déduire l’expression explicite de $u_n$ en fonction de $n$, puis déterminer le sens de variation et la limite de $(u_n)$.\n\n' +
        '4. Calculer en fonction de $n$ le nombre total d’adhésions cumulées $S_n = u_0 + u_1 + \\dots + u_n$.',
      hints: [
        'Pour prouver que $(v_n)$ est géométrique, calculer $v_{n+1} = u_{n+1} - 300 = 0{,}8 u_n - 240$ et factoriser par $0{,}8$ !',
        'Pour calculer $S_n$, substituer $u_k = 300 - 200 \\times 0{,}8^k$ et séparer la somme constante ($n + 1$ fois $300$) de la somme géométrique !'
      ],
      solution:
        '**1. Premiers termes et nature de $(u_n)$**\n\n' +
        '- $u_1 = 0{,}8 \\times 100 + 60 = 140$ ;\n' +
        '- $u_2 = 0{,}8 \\times 140 + 60 = 112 + 60 = 172$.\n' +
        'On observe que $u_1 - u_0 = 40 \\neq 32 = u_2 - u_1$ (non arithmétique) et $\\dfrac{u_1}{u_0} = 1{,}4 \\neq \\dfrac{172}{140} \\approx 1{,}23$ (non géométrique).\n\n' +
        '**2. Nature de la suite auxiliaire $(v_n)$**\n\n' +
        'Pour tout $n \\in \\mathbb{N}$ :\n' +
        '$$\n' +
        'v_{n+1} = u_{n+1} - 300 = (0{,}8 u_n + 60) - 300 = 0{,}8 u_n - 240 = 0{,}8(u_n - 300) = 0{,}8\\, v_n.\n' +
        '$$\n' +
        'Donc $(v_n)$ est **géométrique de raison $q = 0{,}8$** et de premier terme $v_0 = u_0 - 300 = -200$.\n\n' +
        '**3. Expression de $u_n$, variations et limite**\n\n' +
        'Pour tout $n \\in \\mathbb{N}$, $v_n = -200 \\times 0{,}8^n$, d’où :\n' +
        '$$\n' +
        'u_n = v_n + 300 = 300 - 200 \\times 0{,}8^n.\n' +
        '$$\n' +
        '- *Sens de variation :* pour tout $n \\in \\mathbb{N}$,\n' +
        '$$\n' +
        'u_{n+1} - u_n = -200 \\times 0{,}8^{n+1} + 200 \\times 0{,}8^n = 200 \\times 0{,}8^n (1 - 0{,}8) = 40 \\times 0{,}8^n > 0.\n' +
        '$$\n' +
        'La suite $(u_n)$ est donc **strictement croissante**.\n' +
        '- *Limite :* comme $-1 < 0{,}8 < 1$, $\\lim_{n \\to +\\infty} 0{,}8^n = 0$, donc $\\lim_{n \\to +\\infty} u_n = 300$ : l’effectif se stabilise vers $300$ membres.\n\n' +
        '**4. Somme cumulée $S_n$**\n\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'S_n &= \\sum_{k=0}^{n} \\left(300 - 200 \\times 0{,}8^k\\right) = 300(n + 1) - 200\\sum_{k=0}^{n} 0{,}8^k \\\\\n' +
        '&= 300(n + 1) - 200 \\times \\frac{1 - 0{,}8^{n+1}}{1 - 0{,}8} \\\\\n' +
        '&= 300(n + 1) - 1\\,000\\left(1 - 0{,}8^{n+1}\\right).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '*(Vérification en $n = 0$ : $300 - 1\\,000(0{,}2) = 100 = u_0$ ; en $n = 1$ : $600 - 1\\,000(0{,}36) = 240 = 100 + 140$ !)*',
      agregNote:
        'D’où sort le nombre magique $300$ ? C’est le **point fixe** solution de $\\ell = 0{,}8\\ell + 60 \\iff 0{,}2\\ell = 60 \\iff \\ell = 300$. Ce schéma de résolution est l’un des piliers du Baccalauréat !'
    },
    {
      id: 'ex-1re-6-1',
      level: '1re',
      chapterId: '1re-6',
      title: 'Radians, cercle trigonométrique et équations trigonométriques',
      difficulty: 2,
      duration: '18 min',
      tags: ['Trigonométrie', 'Radians', 'Équations'],
      statement:
        '1. Déterminer la mesure principale (appartenant à $]-\\pi\\,;\\, \\pi]$) de $\\alpha = \\dfrac{29\\pi}{6}$ et $\\beta = -\\dfrac{17\\pi}{4}$, puis calculer les valeurs exactes de $\\cos(\\alpha)$, $\\sin(\\alpha)$, $\\cos(\\beta)$ et $\\sin(\\beta)$.\n\n' +
        '2. Résoudre dans $]-\\pi\\,;\\, \\pi]$ l’équation $(E_1) : \\cos(x) = -\\dfrac{\\sqrt{3}}{2}$.\n\n' +
        '3. Résoudre dans $]-\\pi\\,;\\, \\pi]$ l’équation $(E_2) : \\sin(2x) = \\dfrac{1}{2}$.',
      hints: [
        'Pour trouver la mesure principale d’un angle $\\dfrac{p\\pi}{q}$, soustraire ou ajouter un multiple pair de $\\pi$ ($2k\\pi$) afin d’atterrir dans $]-\\pi\\,;\\, \\pi]$.',
        'Pour $(E_2)$, résoudre d’abord dans $\\mathbb{R}$ ($2x = \\dfrac{\\pi}{6} + 2k\\pi$ ou $2x = \\dfrac{5\\pi}{6} + 2k\\pi$), diviser **tout** par $2$ (y compris le $+2k\\pi$ qui devient $+k\\pi$ !), puis sélectionner les valeurs de $k \\in \\mathbb{Z}$ donnant $x \\in ]-\\pi\\,;\\, \\pi]$.'
      ],
      solution:
        '**1. Mesures principales et valeurs exactes**\n\n' +
        '- Pour $\\alpha = \\dfrac{29\\pi}{6}$ : on repère le multiple de $12$ le plus proche de $29$, à savoir $24$ :\n' +
        '$$\n' +
        '\\frac{29\\pi}{6} = \\frac{24\\pi + 5\\pi}{6} = 4\\pi + \\frac{5\\pi}{6} = 2 \\times 2\\pi + \\frac{5\\pi}{6}.\n' +
        '$$\n' +
        'Comme $\\dfrac{5\\pi}{6} \\in ]-\\pi\\,;\\, \\pi]$, la mesure principale est **$\\dfrac{5\\pi}{6}$**. Comme $\\dfrac{5\\pi}{6} = \\pi - \\dfrac{\\pi}{6}$ :\n' +
        '$$\n' +
        '\\cos(\\alpha) = -\\frac{\\sqrt{3}}{2} \\qquad \\text{et} \\qquad \\sin(\\alpha) = \\frac{1}{2}.\n' +
        '$$\n\n' +
        '- Pour $\\beta = -\\dfrac{17\\pi}{4}$ : le multiple de $8$ le plus proche de $-17$ est $-16$ :\n' +
        '$$\n' +
        '-\\frac{17\\pi}{4} = -\\frac{16\\pi + \\pi}{4} = -4\\pi - \\frac{\\pi}{4} = (-2)\\times 2\\pi - \\frac{\\pi}{4}.\n' +
        '$$\n' +
        'La mesure principale est **$-\\dfrac{\\pi}{4}$**, d’où :\n' +
        '$$\n' +
        '\\cos(\\beta) = \\frac{\\sqrt{2}}{2} \\qquad \\text{et} \\qquad \\sin(\\beta) = -\\frac{\\sqrt{2}}{2}.\n' +
        '$$\n\n' +
        '**2. Résolution de $(E_1) : \\cos(x) = -\\dfrac{\\sqrt{3}}{2}$ sur $]-\\pi\\,;\\, \\pi]$**\n\n' +
        'On sait que $\\cos\\!\\left(\\dfrac{5\\pi}{6}\\right) = -\\dfrac{\\sqrt{3}}{2}$. Or $\\cos(x) = \\cos(a) \\iff x = a + 2k\\pi \\text{ ou } x = -a + 2k\\pi$ ($k \\in \\mathbb{Z}$).\n' +
        'Sur $]-\\pi\\,;\\, \\pi]$, les deux solutions sont : **$\\mathcal{S}_1 = \\left\\{-\\dfrac{5\\pi}{6}\\,;\\, \\dfrac{5\\pi}{6}\\right\\}$**.\n\n' +
        '**3. Résolution de $(E_2) : \\sin(2x) = \\dfrac{1}{2}$ sur $]-\\pi\\,;\\, \\pi]$**\n\n' +
        'Comme $\\sin\\!\\left(\\dfrac{\\pi}{6}\\right) = \\dfrac{1}{2}$, résolvons d’abord dans $\\mathbb{R}$ :\n' +
        '$$\n' +
        '\\sin(2x) = \\sin\\!\\left(\\frac{\\pi}{6}\\right) \\iff \\begin{cases} 2x = \\frac{\\pi}{6} + 2k\\pi \\\\ \\text{ou } 2x = \\pi - \\frac{\\pi}{6} + 2k\\pi = \\frac{5\\pi}{6} + 2k\\pi \\end{cases} \\iff \\begin{cases} x = \\frac{\\pi}{12} + k\\pi \\\\ \\text{ou } x = \\frac{5\\pi}{12} + k\\pi \\end{cases} \\quad (k \\in \\mathbb{Z}).\n' +
        '$$\n' +
        'Sélectionnons les valeurs dans $]-\\pi\\,;\\, \\pi]$ :\n' +
        '- Famille $1$ ($\\dfrac{\\pi}{12} + k\\pi$) : $k = 0 \\to \\dfrac{\\pi}{12}$ ; $k = -1 \\to -\\dfrac{11\\pi}{12}$.\n' +
        '- Famille $2$ ($\\dfrac{5\\pi}{12} + k\\pi$) : $k = 0 \\to \\dfrac{5\\pi}{12}$ ; $k = -1 \\to -\\dfrac{7\\pi}{12}$.\n\n' +
        'Conclusion : **$\\mathcal{S}_2 = \\left\\{-\\dfrac{11\\pi}{12}\\,;\\, -\\dfrac{7\\pi}{12}\\,;\\, \\dfrac{\\pi}{12}\\,;\\, \\dfrac{5\\pi}{12}\\right\\}$**.',
      agregNote:
        'Erreur archi-classique sur $\\sin(2x) = \\frac{1}{2}$ : oublier de diviser $+2k\\pi$ par $2$ (ce qui fait perdre la moitié des solutions !). Résoudre toujours dans $\\mathbb{R}$ avec $+2k\\pi$ avant de restreindre à l’intervalle demandé.'
    },
    {
      id: 'ex-1re-7-1',
      level: '1re',
      chapterId: '1re-7',
      title: 'Produit scalaire par trois méthodes et calcul d’angle en repère orthonormé',
      difficulty: 2,
      duration: '18 min',
      tags: ['Produit scalaire', 'Orthogonalité', 'Angle'],
      statement:
        '1. Soit $ABCD$ un rectangle tel que $AB = 6$ et $AD = 4$, et soit $I$ le milieu de $[CD]$. Calculer par projection orthogonale et relation de Chasles les produits scalaires $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$ et $\\overrightarrow{AI} \\cdot \\overrightarrow{BD}$.\n\n' +
        '2. Dans un repère orthonormé, on considère $E(1\\,;\\, 1)$, $F(4\\,;\\, 2)$ et $G(2\\,;\\, 4)$.\n' +
        'Calculer $\\overrightarrow{EF} \\cdot \\overrightarrow{EG}$, les normes $EF$ et $EG$, puis en déduire la mesure de l’angle $\\widehat{FEG}$ (exacte si remarquable, sinon arrondie au dixième de degré).',
      hints: [
        'Pour $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$, projeter $C$ orthogonalement sur $(AB)$ : son projeté est $B$ ! Pour $\\overrightarrow{AI} \\cdot \\overrightarrow{BD}$, décomposer dans la base orthogonale $(\\overrightarrow{AB}, \\overrightarrow{AD})$.',
        'Dans la question 2, utiliser les deux expressions du produit scalaire : $\\overrightarrow{EF} \\cdot \\overrightarrow{EG} = xx\' + yy\' = EF \\times EG \\times \\cos\\!\\left(\\widehat{FEG}\\right)$ !'
      ],
      solution:
        '**1. Produits scalaires dans le rectangle $ABCD$**\n\n' +
        '- Le projeté orthogonal de $C$ sur la droite $(AB)$ est le point $B$ (car $(BC) \\perp (AB)$), donc :\n' +
        '$$\n' +
        '\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\overrightarrow{AB} \\cdot \\overrightarrow{AB} = AB^2 = 6^2 = 36.\n' +
        '$$\n' +
        '- Décomposons $\\overrightarrow{AI} = \\overrightarrow{AD} + \\dfrac{1}{2}\\overrightarrow{AB}$ et $\\overrightarrow{BD} = \\overrightarrow{AD} - \\overrightarrow{AB}$. Comme $\\overrightarrow{AB} \\perp \\overrightarrow{AD}$, leur produit scalaire est nul, d’où :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\overrightarrow{AI} \\cdot \\overrightarrow{BD} &= \\left(\\overrightarrow{AD} + \\frac{1}{2}\\overrightarrow{AB}\\right) \\cdot \\left(\\overrightarrow{AD} - \\overrightarrow{AB}\\right) \\\\\n' +
        '&= AD^2 - \\frac{1}{2}AB^2 = 4^2 - \\frac{1}{2}\\times 6^2 = 16 - 18 = -2.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '**2. Calcul de l’angle $\\widehat{FEG}$**\n\n' +
        'On a $\\overrightarrow{EF}\\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix}$ et $\\overrightarrow{EG}\\begin{pmatrix} 1 \\\\ 3 \\end{pmatrix}$. Dans ce repère orthonormé :\n' +
        '- $\\overrightarrow{EF} \\cdot \\overrightarrow{EG} = 3 \\times 1 + 1 \\times 3 = 6$ ;\n' +
        '- $EF = \\sqrt{3^2 + 1^2} = \\sqrt{10}$ et $EG = \\sqrt{1^2 + 3^2} = \\sqrt{10}$.\n\n' +
        'Or $\\overrightarrow{EF} \\cdot \\overrightarrow{EG} = EF \\times EG \\times \\cos\\!\\left(\\widehat{FEG}\\right)$, d’où :\n' +
        '$$\n' +
        '\\cos\\!\\left(\\widehat{FEG}\\right) = \\frac{6}{\\sqrt{10}\\times\\sqrt{10}} = \\frac{6}{10} = 0{,}6.\n' +
        '$$\n' +
        'À la calculatrice, $\\widehat{FEG} = \\arccos(0{,}6) \\approx 53{,}1^\\circ$.',
      agregNote:
        'La décomposition sur deux directions orthogonales (comme $(\\overrightarrow{AB}, \\overrightarrow{AD})$ dans un rectangle ou un carré) transforme n’importe quel problème de géométrie en un calcul algébrique de deux lignes, sans même introduire de coordonnées !'
    },
    {
      id: 'ex-1re-7-2',
      level: '1re',
      chapterId: '1re-7',
      title: 'Théorème d’Al-Kashi et théorème de la médiane (lieu de points)',
      difficulty: 3,
      duration: '25 min',
      tags: ['Al-Kashi', 'Théorème de la médiane', 'Lieu géométrique'],
      statement:
        '**Partie A — Théorème d’Al-Kashi**\n' +
        '1. Soit $ABC$ un triangle tel que $BC = 7$, $AC = 5$ et $AB = 3$. Calculer $\\cos\\!\\left(\\widehat{BAC}\\right)$ à l’aide du théorème d’Al-Kashi, puis en déduire la mesure exacte de l’angle $\\widehat{BAC}$.\n\n' +
        '**Partie B — Théorème de la médiane et ensemble de points**\n' +
        'Soient $A$ et $B$ deux points du plan tels que $AB = 6$, et $I$ le milieu du segment $[AB]$.\n' +
        '2. Démontrer, en insérant le point $I$ par la relation de Chasles dans $\\overrightarrow{MA}$ et $\\overrightarrow{MB}$, que pour tout point $M$ du plan :\n' +
        '$$\n' +
        'MA^2 + MB^2 = 2MI^2 + \\frac{AB^2}{2}.\n' +
        '$$\n' +
        '3. En déduire la nature exacte (centre et rayon) de l’ensemble $\\mathcal{E}$ des points $M$ du plan vérifiant $MA^2 + MB^2 = 50$.',
      hints: [
        'Al-Kashi : $BC^2 = AB^2 + AC^2 - 2 \\cdot AB \\cdot AC \\cdot \\cos\\!\\left(\\widehat{BAC}\\right)$.',
        'Pour le théorème de la médiane, développer $(\\overrightarrow{MI} + \\overrightarrow{IA})^2 + (\\overrightarrow{MI} + \\overrightarrow{IB})^2$ et utiliser que $\\overrightarrow{IA} + \\overrightarrow{IB} = \\vec{0}$ !'
      ],
      solution:
        '**Partie A — Angle exact par Al-Kashi**\n\n' +
        'D’après le théorème d’Al-Kashi dans le triangle $ABC$ :\n' +
        '$$\n' +
        'BC^2 = AB^2 + AC^2 - 2 \\cdot AB \\cdot AC \\cdot \\cos\\!\\left(\\widehat{BAC}\\right).\n' +
        '$$\n' +
        'En substituant $BC = 7$, $AC = 5$, $AB = 3$ :\n' +
        '$$\n' +
        '49 = 9 + 25 - 2 \\times 3 \\times 5 \\cos\\!\\left(\\widehat{BAC}\\right) \\iff 49 = 34 - 30\\cos\\!\\left(\\widehat{BAC}\\right) \\iff \\cos\\!\\left(\\widehat{BAC}\\right) = -\\frac{15}{30} = -\\frac{1}{2}.\n' +
        '$$\n' +
        'L’angle $\\widehat{BAC}$ appartenant à $]0^\\circ\\,;\\, 180^\\circ[$, son unique valeur exacte est **$\\widehat{BAC} = 120^\\circ$** (soit $\\dfrac{2\\pi}{3}$ rad).\n\n' +
        '**Partie B — Théorème de la médiane et lieu géométrique**\n\n' +
        '**2.** Pour tout point $M$ du plan, par la relation de Chasles :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'MA^2 + MB^2 &= \\left(\\overrightarrow{MI} + \\overrightarrow{IA}\\right)^2 + \\left(\\overrightarrow{MI} + \\overrightarrow{IB}\\right)^2 \\\\\n' +
        '&= MI^2 + 2\\overrightarrow{MI}\\cdot\\overrightarrow{IA} + IA^2 + MI^2 + 2\\overrightarrow{MI}\\cdot\\overrightarrow{IB} + IB^2 \\\\\n' +
        '&= 2MI^2 + 2\\overrightarrow{MI}\\cdot\\underbrace{\\left(\\overrightarrow{IA} + \\overrightarrow{IB}\\right)}_{=\\,\\vec{0}} + IA^2 + IB^2.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Or $I$ est le milieu de $[AB]$, donc $\\overrightarrow{IA} + \\overrightarrow{IB} = \\vec{0}$ et $IA = IB = \\dfrac{AB}{2}$, d’où $IA^2 + IB^2 = 2 \\times \\dfrac{AB^2}{4} = \\dfrac{AB^2}{2}$. Ainsi :\n' +
        '$$\n' +
        'MA^2 + MB^2 = 2MI^2 + \\frac{AB^2}{2}.\n' +
        '$$\n\n' +
        '**3.** Avec $AB = 6$, on a $\\dfrac{AB^2}{2} = 18$, donc :\n' +
        '$$\n' +
        'M \\in \\mathcal{E} \\iff 2MI^2 + 18 = 50 \\iff 2MI^2 = 32 \\iff MI^2 = 16 \\iff MI = 4\n' +
        '$$\n' +
        '(car $MI \\ge 0$). L’ensemble $\\mathcal{E}$ est donc le **cercle de centre $I$ (milieu de $[AB]$) et de rayon $R = 4$**.',
      agregNote:
        'Le triangle de côtés entiers $(3, 5, 7)$ possède un angle exact de $120^\\circ$, tout comme $(3, 4, 5)$ possède un angle exact de $90^\\circ$ ! Quant au théorème de la médiane, il est aussi connu sous le nom d’*identité du parallélogramme* en algèbre bilinéaire.'
    },
    {
      id: 'ex-1re-8-1',
      level: '1re',
      chapterId: '1re-8',
      title: 'Géométrie repérée : vecteur normal, équation de cercle et tangente',
      difficulty: 2,
      duration: '20 min',
      tags: ['Vecteur normal', 'Cercle', 'Tangente'],
      statement:
        'Dans un repère orthonormé $(O; \\vec{i}, \\vec{j})$ :\n\n' +
        '1. On donne les points $B(1\\,;\\, 2)$ et $C(5\\,;\\, -4)$. Déterminer une équation cartésienne de la médiatrice $(\\Delta)$ du segment $[BC]$ en utilisant un vecteur normal.\n\n' +
        '2. On considère l’ensemble $\\mathcal{C}$ des points $M(x\\,;\\, y)$ tels que :\n' +
        '$$\n' +
        'x^2 + y^2 - 4x + 6y - 12 = 0.\n' +
        '$$\n' +
        'Montrer que $\\mathcal{C}$ est un cercle dont on précisera le centre $\\Omega$ et le rayon $R$.\n\n' +
        '3. Vérifier que le point $A(5\\,;\\, 1)$ appartient au cercle $\\mathcal{C}$, puis déterminer une équation cartésienne de la tangente $(T)$ à $\\mathcal{C}$ au point $A$.',
      hints: [
        'La médiatrice de $[BC]$ passe par le milieu $I$ de $[BC]$ et admet $\\overrightarrow{BC}$ pour vecteur normal !',
        'Pour identifier le cercle, mettre $x^2 - 4x$ et $y^2 + 6y$ sous forme canonique : $(x - 2)^2 - 4 + (y + 3)^2 - 9 - 12 = 0$. La tangente en $A$ admet $\\overrightarrow{\\Omega A}$ pour vecteur normal !'
      ],
      solution:
        '**1. Équation de la médiatrice $(\\Delta)$ de $[BC]$**\n\n' +
        '- Milieu $I$ de $[BC]$ : $I\\!\\left(\\dfrac{1 + 5}{2}\\,;\\, \\dfrac{2 - 4}{2}\\right) = I(3\\,;\\, -1)$.\n' +
        '- Vecteur normal : $\\overrightarrow{BC}\\begin{pmatrix} 4 \\\\ -6 \\end{pmatrix}$, ou plus simplement le vecteur colinéaire $\\vec{n}\\begin{pmatrix} 2 \\\\ -3 \\end{pmatrix}$.\n' +
        '- Une équation de $(\\Delta)$ est de la forme $2x - 3y + c = 0$. Comme $I(3\\,;\\, -1) \\in (\\Delta)$ :\n' +
        '$$\n' +
        '2(3) - 3(-1) + c = 0 \\iff 9 + c = 0 \\iff c = -9.\n' +
        '$$\n' +
        'Équation cartésienne de $(\\Delta)$ : **$2x - 3y - 9 = 0$**.\n\n' +
        '**2. Centre et rayon du cercle $\\mathcal{C}$**\n\n' +
        'Complétons les carrés :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'x^2 - 4x + y^2 + 6y - 12 = 0 &\\iff (x - 2)^2 - 4 + (y + 3)^2 - 9 - 12 = 0 \\\\\n' +
        '&\\iff (x - 2)^2 + (y + 3)^2 = 25 = 5^2.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '$\\mathcal{C}$ est donc le **cercle de centre $\\Omega(2\\,;\\, -3)$ et de rayon $R = 5$**.\n\n' +
        '**3. Tangente $(T)$ au point $A(5\\,;\\, 1)$**\n\n' +
        '- Vérification : $(5 - 2)^2 + (1 + 3)^2 = 3^2 + 4^2 = 9 + 16 = 25$, donc $A \\in \\mathcal{C}$.\n' +
        '- La tangente $(T)$ au cercle $\\mathcal{C}$ en $A$ est la droite passant par $A$ et orthogonale au rayon $[\\Omega A]$ : elle admet donc $\\overrightarrow{\\Omega A}\\begin{pmatrix} 5 - 2 \\\\ 1 - (-3) \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$ comme vecteur normal.\n' +
        '- Pour tout $M(x\\,;\\, y)$ :\n' +
        '$$\n' +
        'M \\in (T) \\iff \\overrightarrow{\\Omega A} \\cdot \\overrightarrow{AM} = 0 \\iff 3(x - 5) + 4(y - 1) = 0 \\iff 3x + 4y - 19 = 0.\n' +
        '$$\n' +
        'Équation de la tangente $(T)$ : **$3x + 4y - 19 = 0$**.',
      agregNote:
        'Rappel de vigilance : si après complétion des carrés on obtient $(x - a)^2 + (y - b)^2 = k$, ce n’est un cercle que si $k > 0$ ! Si $k = 0$, l’ensemble est réduit au seul point $\\Omega(a\\,;\\, b)$ ; si $k < 0$, il est vide.'
    },
    {
      id: 'ex-1re-9-1',
      level: '1re',
      chapterId: '1re-9',
      title: 'Probabilités conditionnelles, probabilités totales et formule de Bayes',
      difficulty: 2,
      duration: '20 min',
      tags: ['Probabilités conditionnelles', 'Probabilités totales', 'Bayes'],
      statement:
        'Une maladie touche $2\\,\\%$ d’une population. On dispose d’un test de dépistage aux caractéristiques suivantes :\n' +
        '- si une personne est malade ($M$), le test est positif ($T$) dans $95\\,\\%$ des cas ;\n' +
        '- si une personne n’est pas malade ($\\overline{M}$), le test est faussement positif dans $5\\,\\%$ des cas.\n' +
        'On choisit une personne au hasard dans cette population.\n\n' +
        '1. Traduire l’énoncé en probabilités (dont conditionnelles) et décrire l’arbre pondéré associé.\n\n' +
        '2. Calculer $P(M \\cap T)$, puis démontrer à l’aide de la formule des probabilités totales que $P(T) = 0{,}068$.\n\n' +
        '3. Sachant que le test d’une personne est positif, quelle est la probabilité (à $10^{-3}$ près) qu’elle soit réellement malade ? Commenter ce résultat surprenant.\n\n' +
        '4. Les événements $M$ et $T$ sont-ils indépendants ?',
      hints: [
        'Traduire soigneusement les mots « si une personne est malade » par $P_M(T) = 0{,}95$ (et non $P(M \\cap T)$ !).',
        'Pour la question 3, on cherche la probabilité conditionnelle inversée $P_T(M) = \\dfrac{P(M \\cap T)}{P(T)}$ !'
      ],
      solution:
        '**1. Traduction probabiliste**\n\n' +
        'On a $P(M) = 0{,}02$, donc $P(\\overline{M}) = 0{,}98$.\n' +
        'Les probabilités conditionnelles sont :\n' +
        '- $P_M(T) = 0{,}95$ et $P_M(\\overline{T}) = 0{,}05$ ;\n' +
        '- $P_{\\overline{M}}(T) = 0{,}05$ et $P_{\\overline{M}}(\\overline{T}) = 0{,}95$.\n\n' +
        '**2. Formule des probabilités totales**\n\n' +
        'D’une part, $P(M \\cap T) = P(M) \\times P_M(T) = 0{,}02 \\times 0{,}95 = 0{,}019$.\n' +
        'D’autre part, les événements $M$ et $\\overline{M}$ forment une partition de l’univers. D’après la **formule des probabilités totales** :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'P(T) &= P(M \\cap T) + P(\\overline{M} \\cap T) = P(M)P_M(T) + P(\\overline{M})P_{\\overline{M}}(T) \\\\\n' +
        '&= 0{,}02 \\times 0{,}95 + 0{,}98 \\times 0{,}05 = 0{,}019 + 0{,}049 = 0{,}068.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '**3. Valeur prédictive positive $P_T(M)$ (Formule de Bayes)**\n\n' +
        '$$\n' +
        'P_T(M) = \\frac{P(M \\cap T)}{P(T)} = \\frac{0{,}019}{0{,}068} = \\frac{19}{68} \\approx 0{,}279.\n' +
        '$$\n' +
        'Ainsi, même avec un test fiable à $95\\,\\%$, une personne testée positive n’a qu’environ **$27{,}9\\,\\%$ de chances d’être réellement malade** ! Cela s’explique par la faible prévalence ($2\\,\\%$) : les $5\\,\\%$ de faux positifs parmi les $98\\,\\%$ de personnes saines ($0{,}049$) sont plus de deux fois plus nombreux que les vrais positifs ($0{,}019$).\n\n' +
        '**4. Test d’indépendance**\n\n' +
        'On a $P_M(T) = 0{,}95 \\neq 0{,}068 = P(T)$ (ou $P(M)P(T) = 0{,}00136 \\neq 0{,}019 = P(M \\cap T)$) : les événements $M$ et $T$ **ne sont pas indépendants** (heureusement, sinon le test serait totalement inutile !).',
      agregNote:
        'Ce paradoxe des faux positifs (ou *sophisme du taux de base*) est le grand classique du Bac en probabilités conditionnelles : pensez toujours à citer explicitement « $M$ et $\\overline{M}$ forment une partition de l’univers, donc d’après la formule des probabilités totales... ».'
    },
    {
      id: 'ex-1re-10-1',
      level: '1re',
      chapterId: '1re-10',
      title: 'Variable aléatoire discrète : loi, espérance, variance et jeu équitable',
      difficulty: 2,
      duration: '18 min',
      tags: ['Variables aléatoires', 'Espérance', 'Variance'],
      statement:
        'Une loterie utilise une urne contenant $10$ jetons indiscernables au toucher : $1$ jeton Or (qui rapporte $10$ €), $3$ jetons Argent (qui rapportent $2$ €) et $6$ jetons Bronze (qui ne rapportent rien).\n' +
        'Pour jouer une partie, un joueur paie une mise de $2$ € et tire un jeton au hasard. On note $G$ la variable aléatoire égale au **gain algébrique** du joueur (somme gagnée diminuée de la mise).\n\n' +
        '1. Déterminer la loi de probabilité de $G$.\n\n' +
        '2. Calculer l’espérance $E(G)$ et interpréter ce résultat. Ce jeu est-il équitable ?\n\n' +
        '3. Calculer la variance $V(G)$ et l’écart-type $\\sigma(G)$ arrondi au centième.\n\n' +
        '4. Quelle devrait être la mise $m$ pour que le jeu soit exactement équitable ?',
      hints: [
        'Ne pas oublier de retrancher la mise de $2$ € à chaque gain brut : le jeton Or donne $10 - 2 = +8$ €, l’Argent donne $2 - 2 = 0$ €, le Bronze donne $0 - 2 = -2$ € !',
        'Un jeu est équitable si et seulement si $E(G) = 0$. Pour $V(G)$, utiliser $V(G) = E(G^2) - [E(G)]^2$.'
      ],
      solution:
        '**1. Loi de probabilité de $G$**\n\n' +
        'Les valeurs prises par $G$ sont $8$, $0$ et $-2$ :\n\n' +
        '| $x_i$ (gain algébrique en €) | $-2$ | $0$ | $8$ |\n' +
        '| --- | --- | --- | --- |\n' +
        '| $P(G = x_i)$ | $0{,}6$ | $0{,}3$ | $0{,}1$ |\n\n' +
        '*(Vérification : $0{,}6 + 0{,}3 + 0{,}1 = 1$.)*\n\n' +
        '**2. Espérance et équité**\n\n' +
        '$$\n' +
        'E(G) = (-2) \\times 0{,}6 + 0 \\times 0{,}3 + 8 \\times 0{,}1 = -1{,}2 + 0 + 0{,}8 = -0{,}4.\n' +
        '$$\n' +
        'En moyenne, sur un très grand nombre de parties, le joueur perd **$0{,}40$ € par partie**. Comme $E(G) \\neq 0$, le jeu n’est **pas équitable** (il est défavorable au joueur et favorable à l’organisateur).\n\n' +
        '**3. Variance et écart-type**\n\n' +
        'Calculons d’abord $E(G^2)$ :\n' +
        '$$\n' +
        'E(G^2) = (-2)^2 \\times 0{,}6 + 0^2 \\times 0{,}3 + 8^2 \\times 0{,}1 = 2{,}4 + 0 + 6{,}4 = 8{,}8.\n' +
        '$$\n' +
        'Par la formule de König-Huygens :\n' +
        '$$\n' +
        'V(G) = E(G^2) - [E(G)]^2 = 8{,}8 - (-0{,}4)^2 = 8{,}8 - 0{,}16 = 8{,}64,\n' +
        '$$\n' +
        'et l’écart-type vaut $\\sigma(G) = \\sqrt{8{,}64} \\approx 2{,}94$ €.\n\n' +
        '**4. Mise équitable $m$**\n\n' +
        'Avec une mise $m$, le gain brut a pour espérance $10 \\times 0{,}1 + 2 \\times 0{,}3 + 0 \\times 0{,}6 = 1{,}60$ €, donc le gain algébrique a pour espérance $E(G_m) = 1{,}60 - m$.\n' +
        'Le jeu est équitable si et seulement si $E(G_m) = 0 \\iff$ **$m = 1{,}60$ €**.',
      agregNote:
        'Retenez la propriété de linéarité de l’espérance $E(X - m) = E(X) - m$ : décaler tous les gains d’une constante $-m$ décale l’espérance de $-m$, mais laisse la variance $V(X - m) = V(X)$ **strictement inchangée** !'
    }
  );
})();
