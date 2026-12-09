(function () {
  window.THEOREME_DATA = window.THEOREME_DATA || {
    levels: [],
    courses: [],
    exercises: [],
    brevet: [],
    bac: [],
    methods: { methodSheets: [], formulas: [] }
  };

  window.THEOREME_DATA.courses.push(
    {
      id: 'tle-8',
      level: 'tle-spe',
      number: 8,
      title: 'Primitives et équations différentielles',
      subtitle: 'Primitives usuelles et composées, résolution complète de y\' = ay, y\' = ay + b et y\' = ay + f (structure affine démontrée)',
      duration: '4h00 d’étude',
      prerequisites: [
        'Dérivation des fonctions usuelles et composées (Chapitre 5)',
        'Fonctions exponentielle, logarithme et trigonométriques (Chapitres 6 et 7)',
        'Notion de continuité sur un intervalle (Chapitre 4)'
      ],
      objectives: [
        'Déterminer une primitive d’une fonction usuelle ou d’une forme composée ($u\'e^u$, $u\'/u$, $u\'u^n$, $u\'/\\sqrt{u}$)',
        'Démontrer la forme générale des solutions de $y\' = ay$, $y\' = ay + b$ et $y\' = ay + f$ (structure d’espace affine)',
        'Déterminer l’unique solution vérifiant une condition initiale $y(x_0) = y_0$',
        'Modéliser un phénomène physique ou biologique par une équation différentielle et approcher sa solution par la méthode d’Euler en Python'
      ],
      agregIntro: 'Avec les primitives et les équations différentielles, l’analyse inverse son regard : au lieu de connaître un phénomène pour calculer sa vitesse d’évolution, on connaît la **loi d’évolution** (qui relie une grandeur à sa dérivée) et l’on remonte à la fonction elle-même. C’est le langage universel de la physique (loi de refroidissement de Newton, circuits RC, désintégration radioactive), de la biologie et de l’économie. La structure « solution particulière + solution homogène » préfigure directement les espaces affines et l’algèbre linéaire de CPGE.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Primitives d’une fonction continue sur un intervalle',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Primitive sur un intervalle I',
              content: 'Soit $f$ une fonction définie sur un **intervalle** $I$. On appelle **primitive** de $f$ sur $I$ toute fonction $F$ **dérivable sur $I$** telle que :\n\n$$\n\\forall x \\in I, \\quad F\'(x) = f(x).\n$$'
            },
            {
              type: 'theorem',
              title: 'Théorème — Existence, structure des primitives et unicité sous condition initiale',
              badge: 'Exigible',
              content: '1. **Existence** *(démontrée au chapitre 9)* : toute fonction **continue** sur un intervalle $I$ admet au moins une primitive sur $I$.\n2. **Structure** : si $F$ est une primitive de $f$ sur un **intervalle** $I$, alors l’ensemble de toutes les primitives de $f$ sur $I$ est exactement l’ensemble des fonctions $x \\mapsto F(x) + C$, où $C \\in \\mathbb{R}$ parcourt l’ensemble des constantes réelles.\n3. **Unicité sous condition initiale** : soient $x_0 \\in I$ et $y_0 \\in \\mathbb{R}$. Si $f$ est continue sur $I$, il existe une **unique** primitive $F$ de $f$ sur $I$ telle que $F(x_0) = y_0$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Deux primitives sur un intervalle diffèrent d’une constante',
              exigible: true,
              content: 'Soit $F$ une primitive de $f$ sur l’intervalle $I$.\n- **Sens réciproque** : pour tout $C \\in \\mathbb{R}$, la fonction $G = F + C$ est dérivable sur $I$ et $G\' = F\' + 0 = f$, donc $G$ est une primitive de $f$ sur $I$.\n- **Sens direct** : soit $G$ une primitive quelconque de $f$ sur $I$. Posons $H = G - F$. La fonction $H$ est dérivable sur $I$ et pour tout $x \\in I$, $H\'(x) = G\'(x) - F\'(x) = f(x) - f(x) = 0$. Comme $I$ est un **intervalle**, une fonction de dérivée identiquement nulle sur $I$ est constante : il existe $C \\in \\mathbb{R}$ tel que $\\forall x \\in I,\\; H(x) = C$, soit $G(x) = F(x) + C$.\n- **Condition initiale** : $G(x_0) = y_0 \\iff F(x_0) + C = y_0 \\iff C = y_0 - F(x_0)$, ce qui fixe de façon unique la constante $C$.'
            },
            {
              type: 'property',
              title: 'Formulaire — Tableau complet des primitives usuelles et composées',
              content: '**Primitives usuelles** (à une constante additive $C \\in \\mathbb{R}$ près, sur un intervalle $I$ inclus dans le domaine indiqué) :\n\n$$\n\\begin{array}{|l|l|l|}\n\\hline\n\\textbf{Fonction } f(x) & \\textbf{Une primitive } F(x) & \\textbf{Intervalle } I \\\\\n\\hline\nk \\; (k \\in \\mathbb{R}) & k x & \\mathbb{R} \\\\\n\\hline\nx^n \\; (n \\in \\mathbb{N}) & \\dfrac{x^{n+1}}{n+1} & \\mathbb{R} \\\\\n\\hline\n\\dfrac{1}{x^n} \\; (n \\in \\mathbb{N},\\; n \\ge 2) & -\\dfrac{1}{(n-1)x^{n-1}} & ]-\\infty; 0[ \\text{ ou } ]0; +\\infty[ \\\\\n\\hline\n\\dfrac{1}{\\sqrt{x}} & 2\\sqrt{x} & ]0; +\\infty[ \\\\\n\\hline\n\\dfrac{1}{x} & \\ln|x| & ]0; +\\infty[ \\; (\\ln x) \\text{ ou } ]-\\infty; 0[ \\; (\\ln(-x)) \\\\\n\\hline\ne^{ax} \\; (a \\neq 0) & \\dfrac{1}{a} e^{ax} & \\mathbb{R} \\\\\n\\hline\n\\cos(ax + b) \\; (a \\neq 0) & \\dfrac{1}{a} \\sin(ax + b) & \\mathbb{R} \\\\\n\\hline\n\\sin(ax + b) \\; (a \\neq 0) & -\\dfrac{1}{a} \\cos(ax + b) & \\mathbb{R} \\\\\n\\hline\n\\end{array}\n$$\n\n**Primitives composées** (avec $u$ dérivable sur $I$) :\n\n$$\n\\begin{array}{|l|l|l|}\n\\hline\n\\textbf{Forme reconnue} & \\textbf{Une primitive} & \\textbf{Condition sur } I \\\\\n\\hline\nu\'\\, u^n \\; (n \\in \\mathbb{Z} \\setminus \\{-1\\}) & \\dfrac{u^{n+1}}{n+1} & u \\neq 0 \\text{ si } n < 0 \\\\\n\\hline\n\\dfrac{u\'}{\\sqrt{u}} & 2\\sqrt{u} & u > 0 \\\\\n\\hline\n\\dfrac{u\'}{u} & \\ln|u| & u \\text{ ne s\'annule pas sur } I \\\\\n\\hline\nu\'\\, e^{u} & e^{u} & \\text{Aucune} \\\\\n\\hline\nu\'\\, \\cos(u) & \\sin(u) & \\text{Aucune} \\\\\n\\hline\nu\'\\, \\sin(u) & -\\cos(u) & \\text{Aucune} \\\\\n\\hline\n\\end{array}\n$$'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Reconnaissance de formes composées et ajustement multiplicatif',
              statement: 'Déterminer une primitive de chacune des fonctions suivantes sur l’intervalle indiqué :\n1. $f_1(x) = x\\, e^{3x^2 - 1}$ sur $\\mathbb{R}$.\n2. $f_2(x) = \\frac{2x + 1}{x^2 + x + 5}$ sur $\\mathbb{R}$.\n3. $f_3(x) = \\frac{x}{(x^2 + 1)^3}$ sur $\\mathbb{R}$.\n4. $f_4(x) = \\frac{1}{2x - 3}$ sur $\\left]-\\infty; \\frac{3}{2}\\right[$.',
              solution: '1. On pose $u(x) = 3x^2 - 1$, d’où $u\'(x) = 6x$. On ajuste la constante multiplicative :\n\n$$\nf_1(x) = \\frac{1}{6} (6x)\\, e^{3x^2 - 1} = \\frac{1}{6} u\'(x) e^{u(x)} \\implies F_1(x) = \\frac{1}{6} e^{3x^2 - 1}.\n$$\n\n2. On pose $u(x) = x^2 + x + 5$. Son discriminant vaut $\\Delta = 1 - 20 = -19 < 0$, donc $u(x) > 0$ sur $\\mathbb{R}$. Comme $u\'(x) = 2x + 1$, on reconnaît exactement $\\frac{u\'}{u}$ :\n\n$$\nF_2(x) = \\ln(x^2 + x + 5).\n$$\n\n3. On pose $u(x) = x^2 + 1 > 0$, $u\'(x) = 2x$, et l’on écrit $f_3(x) = \\frac{1}{2} u\'(x) u(x)^{-3}$ :\n\n$$\nF_3(x) = \\frac{1}{2} \\cdot \\frac{u(x)^{-2}}{-2} = -\\frac{1}{4(x^2 + 1)^2}.\n$$\n\n4. Sur $\\left]-\\infty; \\frac{3}{2}\\right[$, on a $u(x) = 2x - 3 < 0$ (strictement négatif !), donc $|u(x)| = 3 - 2x$. Comme $u\'(x) = 2$, $f_4(x) = \\frac{1}{2}\\frac{u\'(x)}{u(x)}$, d’où :\n\n$$\nF_4(x) = \\frac{1}{2} \\ln(3 - 2x).\n$$\n\n*(Réflexe absolu : dériver mentalement chaque résultat obtenu pour contrôler à 100 % les signes et coefficients !)*'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Intervalle et valeur absolue dans ln|u|',
              content: '1. **L’hypothèse « intervalle » est cruciale** : sur $\\mathbb{R}^* = ]-\\infty; 0[ \\cup ]0; +\\infty[$ (qui n’est PAS un intervalle), la fonction définie par $F(x) = \\ln(x) + 1$ si $x > 0$ et $F(x) = \\ln(-x) - 5$ si $x < 0$ est une primitive de $x \\mapsto \\frac{1}{x}$ avec **deux constantes différentes** sur chaque composante !\n2. **Vérifier le signe de $u(x)$** avant d’écrire $\\ln(u(x))$ : si $u(x) < 0$ sur $I$, la primitive est $\\ln(-u(x))$, car $(\\ln(-u))\' = \\frac{-u\'}{-u} = \\frac{u\'}{u}$.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Équations différentielles linéaires du premier ordre',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Résolution de l’équation homogène y\' = ay',
              badge: 'Exigible',
              content: 'Soit $a \\in \\mathbb{R}$. Les solutions sur $\\mathbb{R}$ de l’équation différentielle homogène $(E_0) : y\' = a y$ sont exactement les fonctions :\n\n$$\ny : x \\longmapsto C\\, e^{ax}, \\qquad C \\in \\mathbb{R}.\n$$\n\nPour tous réels $x_0$ et $y_0$, il existe une **unique** solution de $(E_0)$ vérifiant la condition initiale $y(x_0) = y_0$, donnée par $y(x) = y_0\\, e^{a(x - x_0)}$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Solutions de y\' = ay',
              exigible: true,
              content: '- **Synthèse (réciproque)** : pour toute constante $C \\in \\mathbb{R}$, la fonction $y(x) = C e^{ax}$ est dérivable sur $\\mathbb{R}$ et $y\'(x) = a C e^{ax} = a y(x)$, donc $y$ est bien solution de $(E_0)$.\n- **Analyse (sens direct)** : soit $y$ une fonction dérivable sur $\\mathbb{R}$ solution de $y\' = ay$. Considérons la fonction auxiliaire $g$ définie sur $\\mathbb{R}$ par :\n\n$$\ng(x) = y(x)\\, e^{-ax}.\n$$\n\nLa fonction $g$ est dérivable sur $\\mathbb{R}$ comme produit de fonctions dérivables et, pour tout $x \\in \\mathbb{R}$ :\n\n$$\ng\'(x) = y\'(x)\\, e^{-ax} + y(x)\\big(-a e^{-ax}\\big) = \\big(y\'(x) - a y(x)\\big)\\, e^{-ax} = 0 \\cdot e^{-ax} = 0.\n$$\n\nPuisque $\\mathbb{R}$ est un intervalle et que $g\' = 0$ sur $\\mathbb{R}$, $g$ est constante : il existe $C \\in \\mathbb{R}$ tel que $\\forall x \\in \\mathbb{R},\\; y(x) e^{-ax} = C$. En multipliant par $e^{ax}$, on conclut :\n\n$$\n\\forall x \\in \\mathbb{R}, \\quad y(x) = C\\, e^{ax}.\n$$\n\nEnfin, $y(x_0) = y_0 \\iff C e^{ax_0} = y_0 \\iff C = y_0 e^{-ax_0}$, d’où l’unicité et la formule $y(x) = y_0 e^{a(x - x_0)}$.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Équations avec second membre : y\' = ay + b et y\' = ay + f',
              badge: 'Exigible',
              content: '1. **Cas d’un second membre constant** : soient $a \\in \\mathbb{R}^*$ et $b \\in \\mathbb{R}$. Les solutions sur $\\mathbb{R}$ de $(E) : y\' = ay + b$ sont exactement les fonctions :\n\n$$\ny : x \\longmapsto C\\, e^{ax} - \\frac{b}{a}, \\qquad C \\in \\mathbb{R}.\n$$\n\n2. **Cas général avec second membre fonctionnel $(E) : y\' = a y + f$** (où $f$ est une fonction définie sur un intervalle $I$) : si $y_p$ est **une solution particulière** de $(E)$ sur $I$, alors les solutions de $(E)$ sur $I$ sont exactement les fonctions de la forme :\n\n$$\ny(x) = y_p(x) + C\\, e^{ax}, \\qquad C \\in \\mathbb{R}\n$$\n\n(autrement dit : **Solution générale = Solution particulière + Solution générale de l’équation homogène**).'
            },
            {
              type: 'proof',
              title: 'Démonstration — Structure d’espace affine des solutions de y\' = ay + f',
              exigible: true,
              content: 'Soit $y_p$ une solution particulière de $(E) : y\' = a y + f$ sur $I$, donc $y_p\' = a y_p + f$. Soit $y$ une fonction dérivable sur $I$. On raisonne par équivalences :\n\n$$\n\\begin{aligned}\ny \\text{ est solution de } (E) &\\iff y\' = a y + f \\\\\n&\\iff y\' - y_p\' = (a y + f) - (a y_p + f) \\\\\n&\\iff (y - y_p)\' = a(y - y_p) \\\\\n&\\iff y - y_p \\text{ est solution de l\'équation homogène } (E_0) : z\' = a z \\\\\n&\\iff \\exists C \\in \\mathbb{R}, \\quad \\forall x \\in I, \\; y(x) - y_p(x) = C\\, e^{ax} \\\\\n&\\iff \\exists C \\in \\mathbb{R}, \\quad \\forall x \\in I, \\; y(x) = y_p(x) + C\\, e^{ax}.\n\\end{aligned}\n$$\n\nLe cas $(E) : y\' = ay + b$ ($a \\neq 0$) en est le corollaire immédiat : la fonction constante $y_p(x) = -\\frac{b}{a}$ vérifie $y_p\' = 0 = a\\left(-\\frac{b}{a}\\right) + b$, donc $y(x) = C e^{ax} - \\frac{b}{a}$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Résolution complète de y\' + 2y = 4x − 1 avec condition initiale (type Bac)',
              statement: 'On considère l’équation différentielle $(E) : y\' + 2y = 4x - 1$ sur $\\mathbb{R}$.\n1. Déterminer une solution particulière $y_p$ de $(E)$ sous la forme d’une fonction affine $y_p(x) = \\alpha x + \\beta$.\n2. En déduire toutes les solutions de $(E)$ sur $\\mathbb{R}$.\n3. Déterminer l’unique solution $f$ vérifiant $f(0) = 3$.',
              solution: 'Réécrivons $(E)$ sous la forme canonique $y\' = -2y + 4x - 1$ (ici $a = -2$).\n\n1. Pour $y_p(x) = \\alpha x + \\beta$, on a $y_p\'(x) = \\alpha$. Ainsi $y_p$ est solution de $(E)$ sur $\\mathbb{R}$ si et seulement si :\n\n$$\n\\forall x \\in \\mathbb{R}, \\quad \\alpha + 2(\\alpha x + \\beta) = 4x - 1 \\iff (2\\alpha) x + (\\alpha + 2\\beta) = 4x - 1.\n$$\n\nPar identification des coefficients polynomiaux :\n\n$$\n\\begin{cases} 2\\alpha = 4 \\\\ \\alpha + 2\\beta = -1 \\end{cases} \\iff \\begin{cases} \\alpha = 2 \\\\ \\beta = -\\dfrac{3}{2} \\end{cases} \\implies y_p(x) = 2x - \\frac{3}{2}.\n$$\n\n2. L’équation homogène associée est $(E_0) : y\' = -2y$, dont les solutions sur $\\mathbb{R}$ sont $x \\mapsto C e^{-2x}$ ($C \\in \\mathbb{R}$). D’après le théorème de structure, les solutions de $(E)$ sur $\\mathbb{R}$ sont exactement :\n\n$$\ny(x) = C\\, e^{-2x} + 2x - \\frac{3}{2}, \\qquad C \\in \\mathbb{R}.\n$$\n\n3. Condition initiale : $f(0) = 3 \\iff C e^0 + 0 - \\frac{3}{2} = 3 \\iff C = \\frac{9}{2}$. L’unique solution cherchée est :\n\n$$\nf(x) = \\frac{9}{2} e^{-2x} + 2x - \\frac{3}{2}.\n$$'
            },
            {
              type: 'code',
              lang: 'python',
              title: 'Méthode d’Euler explicite pour y\' = −2y + 4x − 1 et comparaison à la solution exacte',
              code: 'import math\n\ndef euler_explicite(x0, y0, h, n):\n    """Approche la solution de y\' = -2y + 4x - 1 avec y(x0) = y0 au pas h."""\n    x, y = x0, y0\n    for _ in range(n):\n        pente = -2 * y + 4 * x - 1\n        y = y + h * pente\n        x = x + h\n    return x, y\n\ndef exacte(x):\n    return 4.5 * math.exp(-2 * x) + 2 * x - 1.5\n\nfor h in [0.1, 0.01, 0.001]:\n    n = round(2.0 / h)\n    xf, yf = euler_explicite(0.0, 3.0, h, n)\n    err = abs(yf - exacte(xf))\n    print(f"pas h={h:5.3f} -> y_euler(2)={yf:.6f}, exact={exacte(xf):.6f}, erreur={err:.2e}")',
              explanation: 'La méthode d’Euler remplace localement la courbe intégrale par sa tangente : $y_{k+1} = y_k + h\\, y\'(x_k)$. L’erreur globale est proportionnelle au pas $h$ (méthode d’ordre $1$).'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa) — Variation de la constante et algèbre linéaire',
              content: 'En CPGE, l’opérateur $L : y \\mapsto y\' - a y$ est une **application linéaire** de $\\mathcal{C}^1(I, \\mathbb{R})$ dans $\\mathcal{C}^0(I, \\mathbb{R})$. Résoudre $(E_0)$ revient à déterminer son **noyau** $\\ker(L) = \\mathrm{Vect}(x \\mapsto e^{ax})$ (droite vectorielle), et l’ensemble des solutions de $L(y) = f$ est le sous-espace **affine** $y_p + \\ker(L)$.\n\nPour trouver une solution particulière de $y\' - a(x) y = f(x)$ sans la deviner, la **méthode de variation de la constante** consiste à chercher $y_p(x) = C(x) e^{A(x)}$ (où $A\' = a$) : la substitution donne immédiatement $C\'(x) = f(x) e^{-A(x)}$, réduisant toute équation différentielle linéaire d’ordre $1$ à un simple calcul de primitive !'
            }
          ]
        }
      ],
      summary: [
        'Toute fonction continue sur un **intervalle** $I$ admet des primitives sur $I$, qui diffèrent toutes d’une constante additive $C \\in \\mathbb{R}$.',
        'Toujours contrôler le signe de $u$ pour $\\int \\frac{u\'}{u} = \\ln|u|$ et vérifier chaque primitive en la dérivant.',
        'Équations différentielles (preuves exigibles) : $y\' = ay \\iff y(x) = C e^{ax}$ ; $y\' = ay + b \\; (a \\neq 0) \\iff y(x) = C e^{ax} - \\frac{b}{a}$.',
        'Structure affine : si $y_p$ est une solution particulière de $y\' = ay + f$, les solutions générales sont $y(x) = y_p(x) + C e^{ax}$ ($C \\in \\mathbb{R}$), et $y(x_0) = y_0$ fixe $C$ de façon unique.'
      ]
    },
    {
      id: 'tle-9',
      level: 'tle-spe',
      number: 9,
      title: 'Calcul intégral',
      subtitle: 'Intégrale et aire, théorème fondamental, linéarité, Chasles, positivité, valeur moyenne, intégration par parties (ALPES), aires entre courbes et suites d’intégrales',
      duration: '4h30 d’étude',
      prerequisites: [
        'Primitives des fonctions usuelles et composées (Chapitre 8)',
        'Continuité, théorème des gendarmes et suites monotones (Chapitres 2 et 4)',
        'Dérivation d’un produit $(uv)\' = u\'v + uv\'$'
      ],
      objectives: [
        'Interpréter géométriquement l’intégrale d’une fonction continue positive et calculer l’aire comprise entre deux courbes',
        'Démontrer le théorème fondamental $\\frac{\\mathrm{d}}{\\mathrm{d}x} \\int_a^x f(t)\\,\\mathrm{d}t = f(x)$ dans le cas positif croissant',
        'Mobiliser linéarité, relation de Chasles, positivité, comparaison, inégalité et valeur moyenne',
        'Démontrer et appliquer l’intégration par parties (stratégie ALPES) et étudier des suites d’intégrales $I_n$'
      ],
      agregIntro: 'Le calcul intégral constitue l’apothéose de l’analyse au lycée. Par le théorème fondamental découvert indépendamment par Newton et Leibniz, le calcul d’aires courbes — problème géométrique vieux de deux millénaires — s’identifie au calcul de primitives ! Au Baccalauréat, ce chapitre brille dans deux grands classiques : les calculs d’aires/valeurs moyennes avec IPP, et les **suites d’intégrales** ($I_n$), qui fusionnent tous les savoirs de l’année (récurrence, monotonie, encadrement, IPP, limites).',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Intégrale d’une fonction continue et Théorème Fondamental de l’Analyse',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Intégrale d’une fonction continue positive (aire sous la courbe)',
              content: 'Soit $f$ une fonction **continue et positive** sur un segment $[a; b]$ ($a \\le b$), représentée dans un repère orthogonal $(O; \\vec{i}, \\vec{j})$. On appelle **intégrale de $f$ entre $a$ et $b$**, notée :\n\n$$\n\\int_a^b f(t)\\,\\mathrm{d}t,\n$$\n\nl’**aire**, exprimée en **unités d’aire (u.a.)** (aire du rectangle bâti sur $\\vec{i}$ et $\\vec{j}$), du domaine délimité par la courbe $\\mathcal{C}_f$, l’axe des abscisses et les droites verticales $x = a$ et $x = b$.\n\nLa variable $t$ est une **variable muette** : on peut la renommer librement ($\\int_a^b f(t)\\,\\mathrm{d}t = \\int_a^b f(u)\\,\\mathrm{d}u = \\int_a^b f(x)\\,\\mathrm{d}x$), mais **jamais** utiliser le même nom qu’une borne !'
            },
            {
              type: 'svg',
              title: 'Figure — Interprétation géométrique de l’intégrale et preuve du théorème fondamental',
              caption: 'Pour f continue, positive et croissante, l’accroissement d’aire F(x₀ + h) − F(x₀) est encadré par deux rectangles de largeur h et de hauteurs f(x₀) et f(x₀ + h).',
              svg: '<svg viewBox="0 0 400 205" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="205" fill="#F8FAFC" rx="8"/><line x1="30" y1="172" x2="375" y2="172" stroke="#64748B" stroke-width="1.3"/><line x1="50" y1="18" x2="50" y2="188" stroke="#64748B" stroke-width="1.3"/><path d="M 85 172 L 85 142 C 140 135, 195 112, 235 90 L 235 172 Z" fill="#DBEAFE" opacity="0.75"/><rect x="235" y="90" width="48" height="82" fill="#99F6E4" opacity="0.65" stroke="#0F766E" stroke-width="1.2"/><rect x="235" y="64" width="48" height="26" fill="none" stroke="#B45309" stroke-width="1.4" stroke-dasharray="4,3"/><path d="M 75 144 C 145 138, 220 105, 340 30" fill="none" stroke="#1D4ED8" stroke-width="2.5"/><line x1="85" y1="172" x2="85" y2="142" stroke="#1E3A8A" stroke-width="1.4"/><line x1="235" y1="172" x2="235" y2="90" stroke="#0F766E" stroke-width="1.4"/><line x1="283" y1="172" x2="283" y2="64" stroke="#B45309" stroke-width="1.4"/><text x="85" y="188" font-family="system-ui, sans-serif" font-size="11" fill="#1E3A8A" text-anchor="middle">a</text><text x="235" y="188" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#0F766E" text-anchor="middle">x₀</text><text x="283" y="188" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#B45309" text-anchor="middle">x₀ + h</text><text x="160" y="150" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#1E3A8A" text-anchor="middle">F(x₀)</text><text x="322" y="26" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#1D4ED8">y = f(t)</text><text x="288" y="82" font-family="system-ui, sans-serif" font-size="10" fill="#B45309">h · f(x₀+h)</text><text x="288" y="132" font-family="system-ui, sans-serif" font-size="10" fill="#0F766E">h · f(x₀)</text></svg>'
            },
            {
              type: 'theorem',
              title: 'Théorème — Théorème fondamental de l’analyse (Existence d’une primitive et formule de Newton-Leibniz)',
              badge: 'Exigible',
              content: '1. **Dérivation par rapport à la borne supérieure** : soit $f$ une fonction **continue** sur un intervalle $I$ et $a \\in I$. La fonction :\n\n$$\nF : x \\longmapsto \\int_a^x f(t)\\,\\mathrm{d}t\n$$\n\nest l’**unique primitive** de $f$ sur $I$ qui s’annule en $a$ : $F$ est dérivable sur $I$, $F(a) = 0$ et :\n\n$$\n\\forall x \\in I, \\quad \\frac{\\mathrm{d}}{\\mathrm{d}x}\\left(\\int_a^x f(t)\\,\\mathrm{d}t\\right) = F\'(x) = f(x).\n$$\n\n2. **Extension aux fonctions de signe quelconque (Formule de Newton-Leibniz)** : pour toute fonction $f$ continue sur $I$, toute primitive $G$ de $f$ sur $I$ et tous $a, b \\in I$ :\n\n$$\n\\int_a^b f(t)\\,\\mathrm{d}t = \\Big[G(t)\\Big]_a^b = G(b) - G(a).\n$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Théorème fondamental dans le cas f continue, positive et croissante',
              exigible: true,
              content: 'Supposons $f$ continue, positive et croissante sur $[a; b]$, et fixons $x_0 \\in [a; b[$. Soit $h > 0$ tel que $x_0 + h \\in [a; b]$.\n\nL’accroissement $F(x_0 + h) - F(x_0) = \\int_{x_0}^{x_0 + h} f(t)\\,\\mathrm{d}t$ représente l’aire sous la courbe de $f$ entre $x_0$ et $x_0 + h$. Comme $f$ est **croissante** sur $[x_0; x_0 + h]$, pour tout $t \\in [x_0; x_0 + h]$, on a $0 \\le f(x_0) \\le f(t) \\le f(x_0 + h)$.\n\nPar comparaison des aires avec les rectangles inscrit et circonscrit de base $h$ et de hauteurs respectives $f(x_0)$ et $f(x_0 + h)$ :\n\n$$\nh\\, f(x_0) \\le F(x_0 + h) - F(x_0) \\le h\\, f(x_0 + h).\n$$\n\nEn divisant par $h > 0$ :\n\n$$\nf(x_0) \\le \\frac{F(x_0 + h) - F(x_0)}{h} \\le f(x_0 + h).\n$$\n\n*(Pour $h < 0$ tel que $x_0 + h \\in [a; b]$, on obtient de manière analogue $f(x_0 + h) \\le \\frac{F(x_0 + h) - F(x_0)}{h} \\le f(x_0)$.)*\n\nOr $f$ est **continue en $x_0$**, donc $\\lim_{h \\to 0} f(x_0 + h) = f(x_0)$. D’après le **théorème des gendarmes**, le taux d’accroissement admet une limite finie égale à $f(x_0)$ :\n\n$$\n\\lim_{h \\to 0} \\frac{F(x_0 + h) - F(x_0)}{h} = f(x_0) \\implies F\'(x_0) = f(x_0).\n$$\n\nEnfin, si $G$ est une primitive quelconque de $f$, alors $G(x) = F(x) + C$ ; comme $F(a) = 0$, on a $G(b) - G(a) = (F(b) + C) - (0 + C) = F(b) = \\int_a^b f(t)\\,\\mathrm{d}t$.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Propriétés algébriques, d’ordre, valeur moyenne et aires',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Linéarité, relation de Chasles, positivité et comparaison',
              content: 'Soient $f$ et $g$ deux fonctions continues sur un intervalle $I$, $a, b, c \\in I$ et $\\lambda, \\mu \\in \\mathbb{R}$.\n\n1. **Bornes** : $\\int_a^a f(t)\\,\\mathrm{d}t = 0$ et $\\int_b^a f(t)\\,\\mathrm{d}t = -\\int_a^b f(t)\\,\\mathrm{d}t$.\n2. **Linéarité** : $\\int_a^b \\big(\\lambda f(t) + \\mu g(t)\\big)\\,\\mathrm{d}t = \\lambda \\int_a^b f(t)\\,\\mathrm{d}t + \\mu \\int_a^b g(t)\\,\\mathrm{d}t$.\n3. **Relation de Chasles** : $\\int_a^c f(t)\\,\\mathrm{d}t + \\int_c^b f(t)\\,\\mathrm{d}t = \\int_a^b f(t)\\,\\mathrm{d}t$.\n4. **Positivité** : si **$a \\le b$** et $\\forall t \\in [a; b],\\; f(t) \\ge 0$, alors $\\int_a^b f(t)\\,\\mathrm{d}t \\ge 0$.\n5. **Comparaison (croissance)** : si **$a \\le b$** et $\\forall t \\in [a; b],\\; f(t) \\le g(t)$, alors $\\int_a^b f(t)\\,\\mathrm{d}t \\le \\int_a^b g(t)\\,\\mathrm{d}t$.\n6. **Inégalité de la moyenne** : si $a \\le b$ et $m \\le f(t) \\le M$ sur $[a; b]$, alors :\n\n$$\nm(b - a) \\le \\int_a^b f(t)\\,\\mathrm{d}t \\le M(b - a).\n$$\n\n7. **Inégalité triangulaire** : si $a \\le b$, $\\left|\\int_a^b f(t)\\,\\mathrm{d}t\\right| \\le \\int_a^b |f(t)|\\,\\mathrm{d}t$.'
            },
            {
              type: 'definition',
              title: 'Définition — Valeur moyenne et aire entre deux courbes',
              content: '1. **Valeur moyenne** : pour $f$ continue sur $[a; b]$ avec $a < b$, la **valeur moyenne** de $f$ sur $[a; b]$ est le réel :\n\n$$\n\\mu = \\frac{1}{b - a} \\int_a^b f(t)\\,\\mathrm{d}t.\n$$\n\n*(Si $f \\ge 0$, $\\mu$ est la hauteur du rectangle de base $[a; b]$ ayant la même aire que le domaine sous $\\mathcal{C}_f$.)*\n\n2. **Aire comprise entre deux courbes** : si $f$ et $g$ sont continues sur $[a; b]$ et si $g(x) \\le f(x)$ pour tout $x \\in [a; b]$ (i.e. $\\mathcal{C}_f$ est au-dessus de $\\mathcal{C}_g$), alors l’aire (en u.a.) du domaine compris entre $\\mathcal{C}_f$, $\\mathcal{C}_g$, $x = a$ et $x = b$ vaut :\n\n$$\n\\mathcal{A} = \\int_a^b \\big(f(x) - g(x)\\big)\\,\\mathrm{d}x.\n$$\n\n*(Plus généralement, si les courbes se croisent, on découpe $[a; b]$ aux points d’intersection avec la relation de Chasles pour intégrer $|f(x) - g(x)|$.)*'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Intégration par parties (IPP) et suites d’intégrales',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Formule d’intégration par parties (IPP)',
              badge: 'Exigible',
              content: 'Soient $u$ et $v$ deux fonctions **dérivables à dérivées continues** (de classe $\\mathcal{C}^1$) sur un intervalle $[a; b]$. Alors :\n\n$$\n\\int_a^b u(t)\\, v\'(t)\\,\\mathrm{d}t = \\Big[u(t)\\, v(t)\\Big]_a^b - \\int_a^b u\'(t)\\, v(t)\\,\\mathrm{d}t.\n$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Formule d’intégration par parties',
              exigible: true,
              content: 'Comme $u$ et $v$ sont dérivables sur $[a; b]$, leur produit $uv$ est dérivable sur $[a; b]$ et :\n\n$$\n(uv)\' = u\'v + uv\' \\iff uv\' = (uv)\' - u\'v.\n$$\n\nLes fonctions $u, v, u\', v\'$ étant continues sur $[a; b]$, les produits $uv\'$, $(uv)\'$ et $u\'v$ sont continus sur $[a; b]$. On intègre l’égalité entre $a$ et $b$ en utilisant la linéarité :\n\n$$\n\\int_a^b u(t)\\, v\'(t)\\,\\mathrm{d}t = \\int_a^b (uv)\'(t)\\,\\mathrm{d}t - \\int_a^b u\'(t)\\, v(t)\\,\\mathrm{d}t.\n$$\n\nOr $uv$ est une primitive de $(uv)\'$, donc $\\int_a^b (uv)\'(t)\\,\\mathrm{d}t = [u(t)v(t)]_a^b$, ce qui donne exactement la formule annoncée.'
            },
            {
              type: 'method',
              title: 'Méthode — Stratégie ALPES pour choisir u (à dériver) et v\' (à primitiver)',
              steps: [
                'Dans un produit à intégrer par parties, il faut décider quel facteur jouer le rôle de $u(t)$ (que l’on **dérive**) et quel facteur joue le rôle de $v\'(t)$ (que l’on **primitive**).',
                'Appliquer l’ordre de priorité **ALPES** pour le choix de **$u$ (la fonction à dériver)** : **A**rctan (ou réciproques trigonométriques, en CPGE) $\\succ$ **L**ogarithme ($\\ln$) $\\succ$ **P**olynôme ($t^n$) $\\succ$ **E**xponentielle ($e^{at}$) $\\succ$ **S**inus / Cosinus.',
                'Vérifier : dériver $\\ln t$ fait disparaître le logarithme ($\\frac{1}{t}$) ; dériver un polynôme fait baisser son degré ; primitiver $e^{at}$ ou $\\cos/\\sin$ est instantané !',
                '**Astuce classique** : pour intégrer $\\ln(t)$ seul, écrire $\\ln(t) = 1 \\times \\ln(t)$ avec $u(t) = \\ln(t)$ et $v\'(t) = 1$ ($v(t) = t$).'
              ]
            },
            {
              type: 'example',
              title: 'Exemple résolu 1 — Primitive de ln et calcul par IPP',
              statement: '1. À l’aide d’une intégration par parties, calculer $I = \\int_1^e \\ln(t)\\,\\mathrm{d}t$ et en déduire une primitive de $\\ln$ sur $]0; +\\infty[$.\n2. Calculer $J = \\int_0^1 t\\, e^{-t}\\,\\mathrm{d}t$.',
              solution: '1. Écrivons $\\ln(t) = \\ln(t) \\times 1$. D’après **ALPES**, posons sur $[1; e]$ (fonctions $\\mathcal{C}^1$) :\n\n$$\n\\begin{cases} u(t) = \\ln(t) & \\implies u\'(t) = \\dfrac{1}{t} \\\\ v\'(t) = 1 & \\implies v(t) = t. \\end{cases}\n$$\n\nPar intégration par parties :\n\n$$\nI = \\Big[t\\ln(t)\\Big]_1^e - \\int_1^e \\frac{1}{t} \\cdot t\\,\\mathrm{d}t = (e\\ln e - 1\\ln 1) - \\int_1^e 1\\,\\mathrm{d}t = e - (e - 1) = 1.\n$$\n\nPlus généralement, $x \\mapsto x\\ln(x) - x$ est une primitive de $\\ln$ sur $]0; +\\infty[$ (vérification : $(x\\ln x - x)\' = \\ln x + 1 - 1 = \\ln x$ !).\n\n2. Pour $J$, d’après **ALPES** (**P**olynôme avant **E**xponentielle), on pose $u(t) = t$ ($u\'(t) = 1$) et $v\'(t) = e^{-t}$ ($v(t) = -e^{-t}$) :\n\n$$\nJ = \\Big[-t e^{-t}\\Big]_0^1 - \\int_0^1 (-e^{-t})\\,\\mathrm{d}t = -e^{-1} + \\Big[-e^{-t}\\Big]_0^1 = -e^{-1} + (-e^{-1} + 1) = 1 - \\frac{2}{e}.\n$$'
            },
            {
              type: 'example',
              title: 'Exemple résolu 2 — Suite d’intégrales (grand classique du Baccalauréat)',
              statement: 'Pour tout entier $n \\in \\mathbb{N}$, on pose $I_n = \\int_0^1 t^n e^{-t}\\,\\mathrm{d}t$.\n1. Montrer que pour tout $n \\in \\mathbb{N}$, $0 \\le I_n \\le \\frac{1}{n+1}$ et en déduire $\\lim_{n \\to +\\infty} I_n$.\n2. Étudier le sens de variation de $(I_n)$.\n3. À l’aide d’une IPP, montrer que pour tout $n \\in \\mathbb{N}$, $I_{n+1} = (n+1)I_n - \\frac{1}{e}$.',
              solution: '1. **Encadrement et limite** : pour tout $t \\in [0; 1]$, on a $-t \\le 0$, donc $0 < e^{-t} \\le e^0 = 1$. En multipliant par $t^n \\ge 0$, il vient :\n\n$$\n\\forall t \\in [0; 1], \\quad 0 \\le t^n e^{-t} \\le t^n.\n$$\n\nLes bornes vérifiant $0 \\le 1$, par croissance de l’intégrale :\n\n$$\n0 \\le \\int_0^1 t^n e^{-t}\\,\\mathrm{d}t \\le \\int_0^1 t^n\\,\\mathrm{d}t = \\left[\\frac{t^{n+1}}{n+1}\\right]_0^1 = \\frac{1}{n+1}.\n$$\n\nComme $\\lim_{n \\to +\\infty} \\frac{1}{n+1} = 0$, le théorème des gendarmes donne $\\lim_{n \\to +\\infty} I_n = 0$.\n\n2. **Monotonie** : par linéarité de l’intégrale, pour tout $n \\in \\mathbb{N}$ :\n\n$$\nI_{n+1} - I_n = \\int_0^1 (t^{n+1} - t^n)e^{-t}\\,\\mathrm{d}t = \\int_0^1 t^n(t - 1)e^{-t}\\,\\mathrm{d}t.\n$$\n\nSur $[0; 1]$, $t^n \\ge 0$, $e^{-t} > 0$ et $t - 1 \\le 0$, donc l’intégrande est négatif. Comme $0 \\le 1$, par positivité (opposée), $I_{n+1} - I_n \\le 0$ : la suite $(I_n)$ est **décroissante**.\n\n3. **Relation de récurrence par IPP** : dans $I_{n+1} = \\int_0^1 t^{n+1} e^{-t}\\,\\mathrm{d}t$, posons $u(t) = t^{n+1}$ ($u\'(t) = (n+1)t^n$) et $v\'(t) = e^{-t}$ ($v(t) = -e^{-t}$), de classe $\\mathcal{C}^1$ sur $[0; 1]$ :\n\n$$\nI_{n+1} = \\Big[-t^{n+1} e^{-t}\\Big]_0^1 - \\int_0^1 (n+1)t^n(-e^{-t})\\,\\mathrm{d}t = -e^{-1} + (n+1)\\int_0^1 t^n e^{-t}\\,\\mathrm{d}t = (n+1)I_n - \\frac{1}{e}.\n$$'
            },
            {
              type: 'code',
              lang: 'python',
              title: 'Approximation numérique d’une intégrale (méthodes des rectangles et des trapèzes)',
              code: 'import math\n\ndef rectangles_gauche(f, a, b, n):\n    h = (b - a) / n\n    return h * sum(f(a + k * h) for k in range(n))\n\ndef trapezes(f, a, b, n):\n    h = (b - a) / n\n    somme = 0.5 * (f(a) + f(b)) + sum(f(a + k * h) for k in range(1, n))\n    return h * somme\n\nf = lambda t: t * math.exp(-t)\nexact = 1 - 2 / math.e\nfor n in [10, 100, 1000]:\n    r = rectangles_gauche(f, 0, 1, n)\n    tr = trapezes(f, 0, 1, n)\n    print(f"n={n:4d} | err_rect={abs(r - exact):.2e} | err_trap={abs(tr - exact):.2e}")',
              explanation: 'La méthode des trapèzes converge beaucoup plus vite (erreur en $O(1/n^2)$) que celle des rectangles (erreur en $O(1/n)$) : avec $n = 1000$, les trapèzes atteignent déjà une précision de l’ordre de $10^{-7}$.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Aire vs intégrale et ordre des bornes',
              content: '1. **Une intégrale peut être négative, une aire est TOUJOURS positive !** Si $f \\le 0$ sur $[a; b]$, l’aire entre $\\mathcal{C}_f$ et l’axe des abscisses vaut $-\\int_a^b f(t)\\,\\mathrm{d}t$ (et non $+\\int_a^b f(t)\\,\\mathrm{d}t$).\n2. **Vérifier l’ordre des bornes ($a \\le b$)** avant d’invoquer la positivité ou la comparaison d’intégrales ! Si $a > b$, l’inégalité est renversée.\n3. **Ne jamais utiliser la même variable** dans une borne et sous le signe somme : écrire $\\int_0^x f(x)\\,\\mathrm{d}x$ est une faute de notation sanctionnée ; écrire $\\int_0^x f(t)\\,\\mathrm{d}t$.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa) — Sommes de Riemann et changement de variable',
              content: 'La méthode des rectangles implémentée ci-dessus porte en CPGE le nom de **sommes de Riemann** : pour toute fonction $f$ continue sur $[a; b]$,\n\n$$\n\\lim_{n \\to +\\infty} \\frac{b - a}{n} \\sum_{k=0}^{n-1} f\\left(a + k\\frac{b - a}{n}\\right) = \\int_a^b f(t)\\,\\mathrm{d}t.\n$$\n\nElle permet de calculer des limites de sommes spectaculaires, comme $\\lim_{n \\to +\\infty} \\sum_{k=1}^{n} \\frac{1}{n + k} = \\int_0^1 \\frac{1}{1+t}\\,\\mathrm{d}t = \\ln(2)$ ! En MPSI/MP2I, l’IPP se complètera également du **théorème de changement de variable** et des célèbres intégrales de Wallis $W_n = \\int_0^{\\pi/2} \\sin^n(t)\\,\\mathrm{d}t$.'
            }
          ]
        }
      ],
      summary: [
        'Théorème fondamental (preuve exigible pour $f \\ge 0$ croissante) : $F(x) = \\int_a^x f(t)\\,\\mathrm{d}t$ vérifie $F\'(x) = f(x)$, et $\\int_a^b f(t)\\,\\mathrm{d}t = G(b) - G(a)$ pour toute primitive $G$.',
        'Propriétés : linéarité, Chasles, positivité et comparaison (en vérifiant toujours $a \\le b$ !), valeur moyenne $\\mu = \\frac{1}{b-a}\\int_a^b f(t)\\,\\mathrm{d}t$.',
        'Aire entre deux courbes (avec $g \\le f$ sur $[a; b]$) : $\\mathcal{A} = \\int_a^b (f(x) - g(x))\\,\\mathrm{d}x$ (en u.a.).',
        'Intégration par parties (preuve exigible) : $\\int_a^b u v\' = [uv]_a^b - \\int_a^b u\' v$ pour $u, v$ de classe $\\mathcal{C}^1$ ; stratégie **ALPES** pour choisir $u$.'
      ]
    },
    {
      id: 'tle-10',
      level: 'tle-spe',
      number: 10,
      title: 'Vecteurs, droites et plans de l’espace',
      subtitle: 'Combinaisons linéaires, coplanarité, bases et repères 3D, positions relatives de droites/plans, représentations paramétriques et systèmes linéaires',
      duration: '4h00 d’étude',
      prerequisites: [
        'Calcul vectoriel, colinéarité et repères du plan (Seconde et Première)',
        'Résolution de systèmes linéaires $2 \\times 2$ (Seconde)',
        'Solides usuels de l’espace (cube, pavé droit, tétraèdre)'
      ],
      objectives: [
        'Manipuler les combinaisons linéaires de vecteurs dans l’espace et déterminer si trois vecteurs sont coplanaires ou forment une base',
        'Lire et déterminer des coordonnées de points et vecteurs dans un repère de l’espace (notamment dans un cube ou tétraèdre)',
        'Caractériser les positions relatives de deux droites, d’une droite et d’un plan, et de deux plans',
        'Écrire la représentation paramétrique d’une droite et résoudre des systèmes linéaires 3D pour déterminer des intersections'
      ],
      agregIntro: 'La géométrie dans l’espace est le point de rencontre entre la vision 3D et l’algèbre linéaire. En passant de la dimension 2 à la dimension 3, un phénomène nouveau apparaît : deux droites peuvent n’être **ni parallèles ni sécantes** (elles sont non coplanaires !), et trois vecteurs non coplanaires engendrent tout l’espace. Au Baccalauréat, la géométrie dans l’espace constitue systématiquement un exercice de 4 à 5 points, très rentable dès lors que vos calculs de systèmes linéaires sont méthodiques et vérifiés.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Combinaisons linéaires, coplanarité, bases et repères de l’espace',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Combinaison linéaire, vecteurs coplanaires et base de l’espace',
              content: 'Les opérations vectorielles du plan (addition, relation de Chasles $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$, multiplication par un scalaire, colinéarité) s’étendent à l’identique à l’espace.\n\n- Un vecteur $\\vec{w}$ est **combinaison linéaire** de deux vecteurs $\\vec{u}$ et $\\vec{v}$ s’il existe deux réels $\\alpha$ et $\\beta$ tels que :\n\n$$\n\\vec{w} = \\alpha\\vec{u} + \\beta\\vec{v}.\n$$\n\n- Trois vecteurs $\\vec{u}, \\vec{v}, \\vec{w}$ sont **coplanaires** si leurs représentants issus d’un même point $O$ appartiennent à un même plan. Si $\\vec{u}$ et $\\vec{v}$ ne sont pas colinéaires, alors :\n\n$$\n\\vec{u}, \\vec{v}, \\vec{w} \\text{ sont coplanaires} \\iff \\exists (\\alpha, \\beta) \\in \\mathbb{R}^2, \\quad \\vec{w} = \\alpha\\vec{u} + \\beta\\vec{v}.\n$$\n\n- **Base de l’espace** : tout triplet $(\\vec{i}, \\vec{j}, \\vec{k})$ de trois vecteurs **non coplanaires** forme une **base** de l’espace (on dit aussi famille libre). En choisissant une origine $O$, le quadruplet $(O; \\vec{i}, \\vec{j}, \\vec{k})$ est un **repère** de l’espace.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Décomposition unique dans une base et coordonnées 3D',
              badge: 'Fondamental',
              content: 'Soit $(\\vec{i}, \\vec{j}, \\vec{k})$ une base de l’espace. Pour tout vecteur $\\vec{u}$ de l’espace, il existe un **unique** triplet de réels $(x, y, z) \\in \\mathbb{R}^3$ tel que :\n\n$$\n\\vec{u} = x\\vec{i} + y\\vec{j} + z\\vec{k}.\n$$\n\nOn note $\\vec{u}\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix}$ (abscisse, ordonnée, cote). Dans un repère $(O; \\vec{i}, \\vec{j}, \\vec{k})$, tout point $M$ a d’uniques coordonnées $(x_M, y_M, z_M)$ définies par $\\overrightarrow{OM} = x_M\\vec{i} + y_M\\vec{j} + z_M\\vec{k}$, et :\n- $\\overrightarrow{AB}\\begin{pmatrix} x_B - x_A \\\\ y_B - y_A \\\\ z_B - z_A \\end{pmatrix}$,\n- Milieu $I$ de $[AB]$ : $I\\left(\\frac{x_A+x_B}{2}; \\frac{y_A+y_B}{2}; \\frac{z_A+z_B}{2}\\right)$.'
            },
            {
              type: 'method',
              title: 'Méthode — Prouver que 3 vecteurs forment une base ou que 4 points sont coplanaires',
              steps: [
                'Pour tester si $\\vec{u}, \\vec{v}, \\vec{w}$ sont coplanaires : vérifier d’abord si $\\vec{u}$ et $\\vec{v}$ sont non colinéaires (leurs coordonnées ne sont pas proportionnelles).',
                'Résoudre le système de 3 équations à 2 inconnues $(\\alpha, \\beta)$ issu de $\\vec{w} = \\alpha\\vec{u} + \\beta\\vec{v}$ : tirer $\\alpha$ et $\\beta$ de deux équations, puis **tester impérativement dans la 3e équation**.',
                'Si la 3e équation est vérifiée, $\\vec{w}$ est combinaison linéaire de $\\vec{u}, \\vec{v}$ (coplanaires) ; sinon le système est incompatible et $(\\vec{u}, \\vec{v}, \\vec{w})$ forme une **base** de l’espace !',
                'Pour montrer que **4 points $A, B, C, D$ sont coplanaires**, il suffit de montrer que les 3 vecteurs $\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}$ sont coplanaires.'
              ]
            },
            {
              type: 'example',
              title: 'Exemple résolu — Coplanarité et base dans un repère de l’espace',
              statement: 'Dans un repère de l’espace, on donne $A(1; 0; 2)$, $B(2; 1; 0)$, $C(0; 2; 3)$ et $D(2; 3; -1)$.\n1. Les points $A, B, C$ définissent-ils un plan ?\n2. Le point $D$ appartient-il au plan $(ABC)$ ?',
              solution: '1. Calculons les coordonnées des vecteurs :\n\n$$\n\\overrightarrow{AB}\\begin{pmatrix} 1 \\\\ 1 \\\\ -2 \\end{pmatrix}, \\qquad \\overrightarrow{AC}\\begin{pmatrix} -1 \\\\ 2 \\\\ 1 \\end{pmatrix}, \\qquad \\overrightarrow{AD}\\begin{pmatrix} 1 \\\\ 3 \\\\ -3 \\end{pmatrix}.\n$$\n\nPuisque $\\frac{-1}{1} = -1 \\neq \\frac{2}{1} = 2$, $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ ne sont **pas colinéaires** : les points $A, B, C$ ne sont pas alignés et définissent donc un unique plan $(ABC)$.\n\n2. $D \\in (ABC) \\iff \\exists (\\alpha, \\beta) \\in \\mathbb{R}^2$ tel que $\\overrightarrow{AD} = \\alpha\\overrightarrow{AB} + \\beta\\overrightarrow{AC}$, soit :\n\n$$\n\\begin{cases} \\alpha - \\beta = 1 & (L_1) \\\\ \\alpha + 2\\beta = 3 & (L_2) \\\\ -2\\alpha + \\beta = -3 & (L_3). \\end{cases}\n$$\n\nDe $(L_2) - (L_1)$, on tire $3\\beta = 2 \\implies \\beta = \\frac{2}{3}$, puis $(L_1)$ donne $\\alpha = 1 + \\frac{2}{3} = \\frac{5}{3}$.\nTestons dans $(L_3)$ : $-2\\left(\\frac{5}{3}\\right) + \\frac{2}{3} = -\\frac{8}{3} \\neq -3$. Le système n’a pas de solution ! Ainsi $D \\notin (ABC)$, et $(\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD})$ forme une **base** de l’espace.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Caractérisation et positions relatives de droites et plans',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Caractérisation vectorielle et positions relatives',
              content: '- **Droite** passant par $A$ de vecteur directeur $\\vec{u} \\neq \\vec{0}$ : $M \\in d \\iff \\exists t \\in \\mathbb{R},\\; \\overrightarrow{AM} = t\\vec{u}$.\n- **Plan** passant par $A$ dirigé par deux vecteurs non colinéaires $\\vec{u}, \\vec{v}$ : $M \\in \\mathcal{P} \\iff \\exists (s, t) \\in \\mathbb{R}^2,\\; \\overrightarrow{AM} = s\\vec{u} + t\\vec{v}$.\n\n**Positions relatives dans l’espace** :\n\n$$\n\\begin{array}{|l|l|}\n\\hline\n\\textbf{Objets} & \\textbf{Positions relatives possibles} \\\\\n\\hline\n\\text{Deux droites } d_1(A; \\vec{u}_1),\\; d_2(B; \\vec{u}_2) & \\text{Coplanaires (parallèles/confondues si } \\vec{u}_1, \\vec{u}_2 \\text{ colinéaires, ou sécantes en 1 point) ;} \\\\\n & \\textbf{Non coplanaires} \\text{ (ni parallèles, ni sécantes : intersection vide).} \\\\\n\\hline\n\\text{Droite } d(A; \\vec{u}) \\text{ et plan } \\mathcal{P}(B; \\vec{v}, \\vec{w}) & d \\parallel \\mathcal{P} \\text{ (strictement ou } d \\subset \\mathcal{P}\\text{) } \\iff \\vec{u}, \\vec{v}, \\vec{w} \\text{ coplanaires ; sinon sécants en 1 point.} \\\\\n\\hline\n\\text{Deux plans } \\mathcal{P}_1 \\text{ et } \\mathcal{P}_2 & \\text{Parallèles (strictement ou confondus) ou sécants selon une } \\textbf{droite}. \\\\\n\\hline\n\\end{array}\n$$'
            },
            {
              type: 'svg',
              title: 'Figure — Cube ABCDEFGH : repère 3D et deux droites non coplanaires',
              caption: 'Dans le repère (A ; AB, AD, AE), les droites (AB) et (CG) ne sont ni parallèles ni sécantes : elles sont non coplanaires.',
              svg: '<svg viewBox="0 0 380 220" xmlns="http://www.w3.org/2000/svg"><rect width="380" height="220" fill="#F8FAFC" rx="8"/><polygon points="95,165 215,165 265,125 145,125" fill="#EFF6FF" stroke="none"/><line x1="95" y1="165" x2="215" y2="165" stroke="#DC2626" stroke-width="2.5"/><line x1="215" y1="165" x2="265" y2="125" stroke="#334155" stroke-width="1.5"/><line x1="265" y1="125" x2="145" y2="125" stroke="#94A3B8" stroke-width="1.3" stroke-dasharray="5,4"/><line x1="145" y1="125" x2="95" y2="165" stroke="#94A3B8" stroke-width="1.3" stroke-dasharray="5,4"/><line x1="95" y1="65" x2="215" y2="65" stroke="#334155" stroke-width="1.5"/><line x1="215" y1="65" x2="265" y2="25" stroke="#334155" stroke-width="1.5"/><line x1="265" y1="25" x2="145" y2="25" stroke="#334155" stroke-width="1.5"/><line x1="145" y1="25" x2="95" y2="65" stroke="#334155" stroke-width="1.5"/><line x1="95" y1="165" x2="95" y2="65" stroke="#1D4ED8" stroke-width="2"/><line x1="215" y1="165" x2="215" y2="65" stroke="#334155" stroke-width="1.5"/><line x1="265" y1="125" x2="265" y2="25" stroke="#0F766E" stroke-width="2.5"/><line x1="145" y1="125" x2="145" y2="25" stroke="#94A3B8" stroke-width="1.3" stroke-dasharray="5,4"/><text x="80" y="178" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#1E3A8A">A</text><text x="220" y="178" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#DC2626">B</text><text x="272" y="130" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#0F766E">C</text><text x="132" y="120" font-family="system-ui, sans-serif" font-size="12" fill="#64748B">D</text><text x="80" y="65" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#1D4ED8">E</text><text x="222" y="68" font-family="system-ui, sans-serif" font-size="12" fill="#334155">F</text><text x="272" y="28" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#0F766E">G</text><text x="132" y="24" font-family="system-ui, sans-serif" font-size="12" fill="#334155">H</text><text x="285" y="80" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#0F766E">(CG)</text><text x="155" y="185" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#DC2626">(AB)</text></svg>'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Représentation paramétrique d’une droite et intersections',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Représentation paramétrique d’une droite dans l’espace',
              badge: 'Exigible',
              content: 'Dans un repère $(O; \\vec{i}, \\vec{j}, \\vec{k})$, la droite $d$ passant par le point $A(x_A; y_A; z_A)$ et de vecteur directeur non nul $\\vec{u}\\begin{pmatrix} a \\\\ b \\\\ c \\end{pmatrix}$ est l’ensemble des points $M(x; y; z)$ vérifiant :\n\n$$\n\\begin{cases}\nx = x_A + a t \\\\\ny = y_A + b t \\\\\nz = z_A + c t\n\\end{cases} \\qquad (t \\in \\mathbb{R}).\n$$\n\nUne droite admet une **infinité** de représentations paramétriques (on peut choisir n’importe quel point de $d$ et n’importe quel vecteur directeur colinéaire non nul à $\\vec{u}$).'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Position relative et intersection de deux droites paramétrées',
              statement: 'Dans un repère de l’espace, on donne les droites $d_1$ et $d_2$ par :\n\n$$\nd_1 : \\begin{cases} x = 1 + 2t \\\\ y = -1 + t \\\\ z = 3 - t \\end{cases} \\; (t \\in \\mathbb{R}) \\qquad \\text{et} \\qquad d_2 : \\begin{cases} x = 4 - s \\\\ y = 2 + 2s \\\\ z = 3 + s \\end{cases} \\; (s \\in \\mathbb{R}).\n$$\n\nÉtudier la position relative de $d_1$ et $d_2$, et déterminer leur éventuel point d’intersection.',
              solution: '1. **Vecteurs directeurs** : $d_1$ est dirigée par $\\vec{u}_1\\begin{pmatrix} 2 \\\\ 1 \\\\ -1 \\end{pmatrix}$ et $d_2$ par $\\vec{u}_2\\begin{pmatrix} -1 \\\\ 2 \\\\ 1 \\end{pmatrix}$.\nPuisque $\\frac{2}{-1} = -2 \\neq \\frac{1}{2}$, $\\vec{u}_1$ et $\\vec{u}_2$ ne sont **pas colinéaires** : $d_1$ et $d_2$ ne sont pas parallèles (elles sont soit sécantes, soit non coplanaires).\n\n2. **Recherche d’intersection** *(avec deux paramètres **distincts** $t$ et $s$ !)* : un point $M(x; y; z)$ appartient à $d_1 \\cap d_2$ si et seulement si il existe $(t, s) \\in \\mathbb{R}^2$ tel que :\n\n$$\n\\begin{cases}\n1 + 2t = 4 - s & (L_1) \\\\\n-1 + t = 2 + 2s & (L_2) \\\\\n3 - t = 3 + s & (L_3).\n\\end{cases}\n$$\n\nL’équation $(L_3)$ donne immédiatement $s = -t$. En reportant dans $(L_1)$ : $1 + 2t = 4 + t \\implies t = 3$, donc $s = -3$.\n**Vérification indispensable dans $(L_2)$** :\n- membre de gauche : $-1 + 3 = 2$ ;\n- membre de droite : $2 + 2(-3) = -4 \\neq 2$.\n\nLe système n’a aucune solution : $d_1 \\cap d_2 = \\emptyset$. Comme elles ne sont pas parallèles, $d_1$ et $d_2$ sont **non coplanaires**.\n\n*(Si la constante dans $y$ de $d_2$ avait été $8$ au lieu de $2$, $(L_2)$ aurait donné $2 = 8 + 2(-3) = 2$, et les droites auraient été sécantes au point $I(7; 2; 0)$ obtenu en remplaçant $t = 3$ dans $d_1$ !)*'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Utiliser le MÊME paramètre t pour deux droites !',
              content: 'C’est l’erreur n°1 en géométrie dans l’espace au Bac : si l’énoncé donne $d_1$ avec le paramètre $t$ et $d_2$ **également** avec le paramètre $t$, vous devez **impérativement renommer** l’un des deux paramètres (par exemple $s$ ou $t\'$) avant d’égaliser les coordonnées ! Garder le même $t$ reviendrait à chercher si deux avions se croisent *au même instant*, au lieu de tester si leurs trajectoires se coupent !'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa) — Indépendance linéaire et déterminant 3×3',
              content: 'En CPGE (algèbre linéaire), dire que $(\\vec{u}, \\vec{v}, \\vec{w})$ forme une base de $\\mathbb{R}^3$ signifie que cette famille est **libre** : $\\alpha\\vec{u} + \\beta\\vec{v} + \\gamma\\vec{w} = \\vec{0} \\implies \\alpha = \\beta = \\gamma = 0$. Numériquement, on le teste en un clin d’œil par le **déterminant $3 \\times 3$** (produit mixte $\\det(\\vec{u}, \\vec{v}, \\vec{w})$) : trois vecteurs sont coplanaires si et seulement si leur déterminant est nul !'
            }
          ]
        }
      ],
      summary: [
        'Trois vecteurs non coplanaires forment une **base** de l’espace ; tout vecteur s’y décompose de manière unique $\\vec{u} = x\\vec{i} + y\\vec{j} + z\\vec{k}$.',
        'Deux droites de l’espace peuvent être parallèles (confondues ou strictes), sécantes (coplanaires), ou **non coplanaires** (ni parallèles ni sécantes).',
        'Représentation paramétrique de $d(A; \\vec{u})$ : $x = x_A + at$, $y = y_A + bt$, $z = z_A + ct$ ($t \\in \\mathbb{R}$).',
        'Pour l’intersection de deux droites, toujours utiliser **deux paramètres distincts** $t$ et $s$, résoudre deux équations et contrôler dans la troisième.'
      ]
    },
    {
      id: 'tle-11',
      level: 'tle-spe',
      number: 11,
      title: 'Orthogonalité et distances dans l’espace',
      subtitle: 'Produit scalaire 3D, orthogonalité droite/plan, vecteur normal, équation cartésienne de plan, projeté orthogonal, distance point-plan et intersections',
      duration: '4h30 d’étude',
      prerequisites: [
        'Vecteurs, droites, plans et représentations paramétriques 3D (Chapitre 10)',
        'Produit scalaire dans le plan et théorème de Pythagore (Première)',
        'Résolution de systèmes linéaires'
      ],
      objectives: [
        'Calculer un produit scalaire, une norme et un angle dans un repère orthonormé de l’espace',
        'Caractériser et démontrer l’orthogonalité d’une droite et d’un plan via deux vecteurs non colinéaires',
        'Déterminer un vecteur normal et une équation cartésienne de plan $ax + by + cz + d = 0$',
        'Déterminer le projeté orthogonal d’un point sur une droite ou un plan, démontrer et appliquer la formule de distance point-plan et calculer des intersections'
      ],
      agregIntro: 'En dotant l’espace d’un produit scalaire (donc d’un repère **orthonormé**), la géométrie devient métrique : on mesure longueurs, angles, aires et volumes, et chaque plan se résume miraculeusement à une **unique équation linéaire** $ax + by + cz + d = 0$ portée par son vecteur normal $\\vec{n}(a; b; c)$. Ce chapitre est le cœur des sujets de géométrie au Baccalauréat : vecteur normal, intersection droite-plan, projeté orthogonal, distance et volume d’un tétraèdre forment un enchaînement classique qu’il faut exécuter avec une précision chirurgicale.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Produit scalaire et orthogonalité dans l’espace',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Produit scalaire dans l’espace et expression en base orthonormée',
              content: 'Soient $\\vec{u}$ et $\\vec{v}$ deux vecteurs de l’espace. Ils admettent toujours des représentants coplanaires issus d’un même point $O$, ce qui permet d’étendre directement le produit scalaire du plan :\n\n$$\n\\vec{u} \\cdot \\vec{v} = \\begin{cases} \\|\\vec{u}\\|\\,\\|\\vec{v}\\|\\cos(\\vec{u}, \\vec{v}) & \\text{si } \\vec{u} \\neq \\vec{0} \\text{ et } \\vec{v} \\neq \\vec{0}, \\\\ 0 & \\text{sinon.} \\end{cases}\n$$\n\n**Identités de polarisation** : $\\vec{u}\\cdot\\vec{v} = \\frac{1}{2}\\big(\\|\\vec{u}+\\vec{v}\\|^2 - \\|\\vec{u}\\|^2 - \\|\\vec{v}\\|^2\\big) = \\frac{1}{2}\\big(\\|\\vec{u}\\|^2 + \\|\\vec{v}\\|^2 - \\|\\vec{u}-\\vec{v}\\|^2\\big)$.\n\n**Expression analytique en repère ORTHONORMÉ** $(O; \\vec{i}, \\vec{j}, \\vec{k})$ : si $\\vec{u}\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix}$ et $\\vec{v}\\begin{pmatrix} x\' \\\\ y\' \\\\ z\' \\end{pmatrix}$, alors :\n\n$$\n\\vec{u} \\cdot \\vec{v} = xx\' + yy\' + zz\', \\qquad \\|\\vec{u}\\| = \\sqrt{x^2 + y^2 + z^2}, \\qquad AB = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}.\n$$\n\nDeux vecteurs $\\vec{u}$ et $\\vec{v}$ sont **orthogonaux** ($\\vec{u} \\perp \\vec{v}$) si et seulement si $\\vec{u} \\cdot \\vec{v} = 0$. Deux droites sont **orthogonales** si leurs vecteurs directeurs sont orthogonaux *(elles sont dites **perpendiculaires** si elles sont en outre sécantes)*.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Orthogonalité d’une droite et d’un plan',
              badge: 'Exigible',
              content: 'Une droite $d$ de vecteur directeur $\\vec{n}$ est **orthogonale à un plan $\\mathcal{P}$** (c’est-à-dire orthogonale à *toutes* les droites de $\\mathcal{P}$) **si et seulement si** $\\vec{n}$ est orthogonal à **deux vecteurs non colinéaires** $\\vec{u}$ et $\\vec{v}$ qui dirigent le plan $\\mathcal{P}$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Caractérisation de l’orthogonalité droite-plan',
              exigible: true,
              content: '- **Sens direct** : si $d \\perp \\mathcal{P}$, alors $\\vec{n}$ est orthogonal à tout vecteur de $\\mathcal{P}$, donc en particulier à $\\vec{u}$ et $\\vec{v}$.\n- **Sens réciproque** : supposons $\\vec{n} \\cdot \\vec{u} = 0$ et $\\vec{n} \\cdot \\vec{v} = 0$, où $(\\vec{u}, \\vec{v})$ dirige $\\mathcal{P}$. Soit $\\vec{w}$ un vecteur directeur quelconque d’une droite de $\\mathcal{P}$. Alors $\\vec{w}$ est combinaison linéaire de $\\vec{u}$ et $\\vec{v}$ : il existe $(\\alpha, \\beta) \\in \\mathbb{R}^2$ tel que $\\vec{w} = \\alpha\\vec{u} + \\beta\\vec{v}$. Par bilinéarité du produit scalaire :\n\n$$\n\\vec{n} \\cdot \\vec{w} = \\vec{n} \\cdot (\\alpha\\vec{u} + \\beta\\vec{v}) = \\alpha(\\vec{n}\\cdot\\vec{u}) + \\beta(\\vec{n}\\cdot\\vec{v}) = \\alpha \\cdot 0 + \\beta \\cdot 0 = 0.\n$$\n\nDonc $\\vec{n}$ est orthogonal à tout vecteur directeur d’une droite de $\\mathcal{P}$ : la droite $d$ est orthogonale au plan $\\mathcal{P}$.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Vecteur normal et équation cartésienne d’un plan',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Vecteur normal à un plan',
              content: 'On appelle **vecteur normal** à un plan $\\mathcal{P}$ tout vecteur non nul $\\vec{n}$ orthogonal à deux vecteurs non colinéaires dirigeant $\\mathcal{P}$ (donc orthogonal à tout vecteur du plan $\\mathcal{P}$). Si $A \\in \\mathcal{P}$, alors :\n\n$$\nM \\in \\mathcal{P} \\iff \\overrightarrow{AM} \\cdot \\vec{n} = 0.\n$$'
            },
            {
              type: 'theorem',
              title: 'Théorème — Équation cartésienne d’un plan dans un repère orthonormé',
              badge: 'Exigible',
              content: 'Dans un repère **orthonormé** $(O; \\vec{i}, \\vec{j}, \\vec{k})$ :\n1. Tout plan $\\mathcal{P}$ de vecteur normal $\\vec{n}\\begin{pmatrix} a \\\\ b \\\\ c \\end{pmatrix} \\neq \\vec{0}$ admet une **équation cartésienne** de la forme :\n\n$$\na x + b y + c z + d = 0 \\qquad (d \\in \\mathbb{R}).\n$$\n\n2. **Réciproquement**, pour tous réels $a, b, c, d$ tels que $(a, b, c) \\neq (0, 0, 0)$, l’ensemble des points $M(x; y; z)$ vérifiant $ax + by + cz + d = 0$ est un plan de vecteur normal $\\vec{n}\\begin{pmatrix} a \\\\ b \\\\ c \\end{pmatrix}$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Équation cartésienne d’un plan',
              exigible: true,
              content: '1. Soit $\\mathcal{P}$ passant par $A(x_A; y_A; z_A)$ de vecteur normal $\\vec{n}(a; b; c) \\neq \\vec{0}$. Comme le repère est orthonormé :\n\n$$\n\\begin{aligned}\nM(x; y; z) \\in \\mathcal{P} &\\iff \\overrightarrow{AM} \\cdot \\vec{n} = 0 \\\\\n&\\iff a(x - x_A) + b(y - y_A) + c(z - z_A) = 0 \\\\\n&\\iff ax + by + cz + d = 0, \\quad \\text{en posant } d = -(ax_A + by_A + cz_A).\n\\end{aligned}\n$$\n\n2. Réciproquement, si $(a, b, c) \\neq (0, 0, 0)$ (par exemple $a \\neq 0$), le point $A\\left(-\\frac{d}{a}; 0; 0\\right)$ vérifie l’équation $ax_A + by_A + cz_A + d = 0$, donc $d = -(ax_A + by_A + cz_A)$ et l’équation se réécrit $\\overrightarrow{AM} \\cdot \\vec{n} = 0$, qui caractérise exactement le plan passant par $A$ de vecteur normal $\\vec{n}(a; b; c)$.'
            },
            {
              type: 'property',
              title: 'Propriété — Positions relatives via les vecteurs normaux',
              content: 'Soient deux plans $\\mathcal{P}_1, \\mathcal{P}_2$ de vecteurs normaux respectifs $\\vec{n}_1, \\vec{n}_2$, et une droite $d$ de vecteur directeur $\\vec{u}$ :\n- $\\mathcal{P}_1 \\parallel \\mathcal{P}_2 \\iff \\vec{n}_1$ et $\\vec{n}_2$ sont **colinéaires** ;\n- $\\mathcal{P}_1 \\perp \\mathcal{P}_2 \\iff \\vec{n}_1 \\cdot \\vec{n}_2 = 0$ ;\n- $d \\parallel \\mathcal{P}_1 \\iff \\vec{u} \\cdot \\vec{n}_1 = 0$ *(attention à ne pas confondre ! Pour une droite et un plan, parallélisme $\\leftrightarrow$ produit scalaire nul entre directeur et normal)* ;\n- $d \\perp \\mathcal{P}_1 \\iff \\vec{u}$ et $\\vec{n}_1$ sont **colinéaires**.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Projeté orthogonal, distance point-plan et intersections',
          blocks: [
            {
              type: 'definition',
              title: 'Définition & Propriété — Projeté orthogonal et minimisation de la distance',
              content: '- Le **projeté orthogonal** d’un point $M_0$ sur un plan $\\mathcal{P}$ est l’unique point $H \\in \\mathcal{P}$ tel que la droite $(M_0 H)$ soit orthogonale à $\\mathcal{P}$ (c’est-à-dire $\\overrightarrow{HM_0}$ colinéaire à un vecteur normal $\\vec{n}$).\n- Le **projeté orthogonal** de $M_0$ sur une droite $d(A; \\vec{u})$ est l’unique point $H \\in d$ tel que $\\overrightarrow{HM_0} \\cdot \\vec{u} = 0$.\n- **Minimisation de la distance** : pour tout point $M \\in \\mathcal{P}$ (respectivement $M \\in d$), le triangle $M_0 H M$ est rectangle en $H$, donc par le théorème de Pythagore :\n\n$$\nM_0 M^2 = M_0 H^2 + H M^2 \\ge M_0 H^2 \\implies M_0 H \\le M_0 M,\n$$\n\navec égalité si et seulement si $M = H$. Ainsi $M_0 H$ est la **plus courte distance** de $M_0$ au plan $\\mathcal{P}$ (notée $d(M_0, \\mathcal{P})$).'
            },
            {
              type: 'svg',
              title: 'Figure — Plan P, vecteur normal n, projeté orthogonal H et distance d(M₀, P)',
              caption: 'H est l’intersection de P avec la droite passant par M₀ dirigée par n. Pour tout point M ∈ P, M₀M ≥ M₀H.',
              svg: '<svg viewBox="0 0 380 210" xmlns="http://www.w3.org/2000/svg"><rect width="380" height="210" fill="#F8FAFC" rx="8"/><polygon points="45,165 285,165 340,112 100,112" fill="#DBEAFE" stroke="#1E3A8A" stroke-width="1.5"/><text x="65" y="155" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#1E3A8A">P : ax + by + cz + d = 0</text><line x1="190" y1="138" x2="190" y2="34" stroke="#DC2626" stroke-width="2" stroke-dasharray="5,3"/><line x1="190" y1="138" x2="270" y2="144" stroke="#0F766E" stroke-width="1.6"/><line x1="190" y1="34" x2="270" y2="144" stroke="#64748B" stroke-width="1.4" stroke-dasharray="4,3"/><polyline points="190,126 202,127 202,139" fill="none" stroke="#DC2626" stroke-width="1.3"/><line x1="120" y1="136" x2="120" y2="78" stroke="#B45309" stroke-width="2.4"/><polygon points="120,72 115,83 125,83" fill="#B45309"/><text x="102" y="96" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#B45309">n</text><circle cx="190" cy="34" r="4" fill="#DC2626"/><text x="200" y="34" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#DC2626">M₀(x₀, y₀, z₀)</text><circle cx="190" cy="138" r="4" fill="#1E3A8A"/><text x="174" y="152" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#1E3A8A">H</text><circle cx="270" cy="144" r="3.5" fill="#0F766E"/><text x="278" y="148" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#0F766E">M</text><text x="198" y="88" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#DC2626">d(M₀, P)</text></svg>'
            },
            {
              type: 'theorem',
              title: 'Théorème — Distance d’un point à un plan',
              badge: 'Exigible',
              content: 'Dans un repère orthonormé, la distance d’un point $M_0(x_0; y_0; z_0)$ au plan $\\mathcal{P}$ d’équation cartésienne $ax + by + cz + d = 0$ est donnée par :\n\n$$\nd(M_0, \\mathcal{P}) = M_0 H = \\frac{|ax_0 + by_0 + cz_0 + d|}{\\sqrt{a^2 + b^2 + c^2}}.\n$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Formule de la distance point-plan',
              exigible: true,
              content: 'Soit $H(x_H; y_H; z_H)$ le projeté orthogonal de $M_0$ sur $\\mathcal{P}$ et $\\vec{n}\\begin{pmatrix} a \\\\ b \\\\ c \\end{pmatrix}$ le vecteur normal associé à l’équation de $\\mathcal{P}$.\n\nCalculons $|\\overrightarrow{HM_0} \\cdot \\vec{n}|$ de **deux manières** :\n\n1. **Géométriquement** : puisque $(HM_0) \\perp \\mathcal{P}$, les vecteurs $\\overrightarrow{HM_0}$ et $\\vec{n}$ sont **colinéaires**, donc :\n\n$$\n|\\overrightarrow{HM_0} \\cdot \\vec{n}| = \\|\\overrightarrow{HM_0}\\| \\times \\|\\vec{n}\\| = M_0 H \\times \\sqrt{a^2 + b^2 + c^2}.\n$$\n\n2. **Analytiquement** (en repère orthonormé) : comme $H \\in \\mathcal{P}$, on a $ax_H + by_H + cz_H + d = 0$, soit $-(ax_H + by_H + cz_H) = d$. Dès lors :\n\n$$\n\\begin{aligned}\n\\overrightarrow{HM_0} \\cdot \\vec{n} &= a(x_0 - x_H) + b(y_0 - y_H) + c(z_0 - z_H) \\\\\n&= (ax_0 + by_0 + cz_0) - (ax_H + by_H + cz_H) \\\\\n&= ax_0 + by_0 + cz_0 + d.\n\\end{aligned}\n$$\n\nEn égalisant les valeurs absolues des deux expressions et en divisant par $\\|\\vec{n}\\| = \\sqrt{a^2 + b^2 + c^2} > 0$, on conclut :\n\n$$\nM_0 H = \\frac{|ax_0 + by_0 + cz_0 + d|}{\\sqrt{a^2 + b^2 + c^2}}.\n$$'
            },
            {
              type: 'method',
              title: 'Méthode — Calculer les intersections (droite/plan et plan/plan)',
              steps: [
                '**Intersection d’une droite $d$ et d’un plan $\\mathcal{P}$** : substituer les expressions paramétriques $x(t), y(t), z(t)$ de $d$ dans l’équation cartésienne $ax + by + cz + d = 0$ de $\\mathcal{P}$. On obtient une équation du premier degré en $t$ : une unique solution $t_0$ donne le point d’intersection ; $0 \\cdot t = k \\neq 0$ signifie $d \\parallel \\mathcal{P}$ strictement ; $0 \\cdot t = 0$ signifie $d \\subset \\mathcal{P}$.',
                '**Intersection de deux plans sécants $\\mathcal{P}_1$ et $\\mathcal{P}_2$** : vérifier que $\\vec{n}_1$ et $\\vec{n}_2$ ne sont pas colinéaires, puis choisir l’une des coordonnées comme paramètre (par exemple $z = t$) et exprimer les deux autres ($x$ et $y$) en fonction de $t$ pour obtenir directement une représentation paramétrique de la droite d’intersection !'
              ]
            },
            {
              type: 'example',
              title: 'Exemple résolu — Plan (ABC), projeté orthogonal, distance et volume d’un tétraèdre (type Bac)',
              statement: 'Dans un repère orthonormé, on considère $A(1; 0; 2)$, $B(2; 1; 0)$, $C(0; 2; 1)$ et $D(4; 2; 3)$.\n1. Vérifier que $\\vec{n}\\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix}$ est normal au plan $(ABC)$ et donner une équation cartésienne de $(ABC)$.\n2. Déterminer les coordonnées du projeté orthogonal $H$ de $D$ sur $(ABC)$.\n3. Calculer la distance $d\\big(D, (ABC)\\big)$ de deux façons, puis le volume du tétraèdre $ABCD$.',
              solution: '1. On a $\\overrightarrow{AB}\\begin{pmatrix} 1 \\\\ 1 \\\\ -2 \\end{pmatrix}$ et $\\overrightarrow{AC}\\begin{pmatrix} -1 \\\\ 2 \\\\ -1 \\end{pmatrix}$. Comme $\\frac{-1}{1} \\neq \\frac{2}{1}$, ces deux vecteurs ne sont pas colinéaires et dirigent le plan $(ABC)$. De plus :\n\n$$\n\\vec{n} \\cdot \\overrightarrow{AB} = 1(1) + 1(1) + 1(-2) = 0, \\qquad \\vec{n} \\cdot \\overrightarrow{AC} = 1(-1) + 1(2) + 1(-1) = 0.\n$$\n\nDonc $\\vec{n}$ est bien normal au plan $(ABC)$, qui admet une équation de la forme $x + y + z + d = 0$. Comme $A(1; 0; 2) \\in (ABC)$, on a $1 + 0 + 2 + d = 0 \\implies d = -3$, d’où :\n\n$$\n(ABC) : \\; x + y + z - 3 = 0.\n$$\n\n*(Contrôle rapide : $B(2; 1; 0) \\implies 2+1+0-3 = 0$ et $C(0; 2; 1) \\implies 0+2+1-3 = 0$.)*\n\n2. La droite $\\Delta$ passant par $D(4; 2; 3)$ et orthogonale à $(ABC)$ a pour vecteur directeur $\\vec{n}(1; 1; 1)$, donc une représentation paramétrique :\n\n$$\n\\Delta : \\begin{cases} x = 4 + t \\\\ y = 2 + t \\\\ z = 3 + t \\end{cases} \\qquad (t \\in \\mathbb{R}).\n$$\n\nLe projeté orthogonal $H$ est l’unique point de $\\Delta \\cap (ABC)$ :\n\n$$\n(4 + t) + (2 + t) + (3 + t) - 3 = 0 \\iff 3t + 6 = 0 \\iff t = -2.\n$$\n\nEn remplaçant $t = -2$ dans $\\Delta$, on obtient $H(2; 0; 1)$.\n\n3. **Distance $DH$** : $\\overrightarrow{HD}\\begin{pmatrix} 2 \\\\ 2 \\\\ 2 \\end{pmatrix}$, donc $DH = \\sqrt{2^2 + 2^2 + 2^2} = \\sqrt{12} = 2\\sqrt{3}$.\n*Vérification par la formule directe* :\n\n$$\nd\\big(D, (ABC)\\big) = \\frac{|1(4) + 1(2) + 1(3) - 3|}{\\sqrt{1^2 + 1^2 + 1^2}} = \\frac{6}{\\sqrt{3}} = 2\\sqrt{3}.\n$$\n\n**Volume du tétraèdre** : on remarque que $AB = \\sqrt{1+1+4} = \\sqrt{6}$, $AC = \\sqrt{1+4+1} = \\sqrt{6}$ et $BC = \\sqrt{(-2)^2+1^2+1^2} = \\sqrt{6}$ : le triangle $ABC$ est **équilatéral** de côté $c = \\sqrt{6}$, donc son aire vaut $\\mathcal{A}_{ABC} = \\frac{\\sqrt{3}}{4} c^2 = \\frac{6\\sqrt{3}}{4} = \\frac{3\\sqrt{3}}{2}$. Dès lors :\n\n$$\n\\mathcal{V}_{ABCD} = \\frac{1}{3} \\mathcal{A}_{ABC} \\times DH = \\frac{1}{3} \\times \\frac{3\\sqrt{3}}{2} \\times 2\\sqrt{3} = 3 \\text{ unités de volume.}\n$$'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Repère orthonormé et confusions normal/directeur',
              content: '1. **Vérifier que le repère est orthonormé** avant d’écrire $\\vec{u}\\cdot\\vec{v} = xx\' + yy\' + zz\'$ ou $ax + by + cz + d = 0$ ! Dans un repère quelconque (par exemple un pavé droit non cubique si les vecteurs de base ne sont pas unitaires), ces formules sont FAUSSES.\n2. **Ne jamais oublier les valeurs absolues** au numérateur de la distance point-plan : $\\frac{|ax_0+by_0+cz_0+d|}{\\sqrt{a^2+b^2+c^2}}$ (une distance est toujours $\\ge 0$).\n3. **Droite // Plan** : $d \\parallel \\mathcal{P} \\iff \\vec{u} \\cdot \\vec{n} = 0$ (et non colinéaires !).'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa) — Produit vectoriel et équation de sphère',
              content: 'En CPGE (et en physique), le **produit vectoriel** $\\vec{u} \\wedge \\vec{v}$ de deux vecteurs $\\vec{u}(x,y,z)$ et $\\vec{v}(x\',y\',z\')$ dans une base orthonormée directe est le vecteur de coordonnées $(yz\' - zy\',\\; zx\' - xz\',\\; xy\' - yx\')$. Il est automatiquement orthogonal à $\\vec{u}$ et $\\vec{v}$ — fournissant en 5 secondes un vecteur normal à $(ABC)$ — et sa norme vaut le double de l’aire du triangle : $\\mathcal{A}_{ABC} = \\frac{1}{2}\\|\\overrightarrow{AB} \\wedge \\overrightarrow{AC}\\|$.\n\nPar ailleurs, l’ensemble des points $M(x; y; z)$ situés à distance $R$ d’un centre $\\Omega(a; b; c)$ est la **sphère** d’équation $(x-a)^2 + (y-b)^2 + (z-c)^2 = R^2$, et la sphère de diamètre $[AB]$ est caractérisée par $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$.'
            }
          ]
        }
      ],
      summary: [
        'En repère orthonormé : $\\vec{u}\\cdot\\vec{v} = xx\' + yy\' + zz\'$, $\\|\\vec{u}\\| = \\sqrt{x^2+y^2+z^2}$, $\\vec{u} \\perp \\vec{v} \\iff \\vec{u}\\cdot\\vec{v} = 0$.',
        'Une droite de vecteur directeur $\\vec{n}$ est orthogonale à un plan $\\mathcal{P}$ ssi $\\vec{n}$ est orthogonal à **deux vecteurs non colinéaires** de $\\mathcal{P}$.',
        'Équation cartésienne de plan de vecteur normal $\\vec{n}(a; b; c) \\neq \\vec{0}$ : $ax + by + cz + d = 0$.',
        'Projeté orthogonal $H$ de $M_0$ sur $\\mathcal{P}$ = intersection de $\\mathcal{P}$ et de la droite $(M_0; \\vec{n})$ ; distance point-plan (preuve exigible) : $d(M_0, \\mathcal{P}) = \\frac{|ax_0+by_0+cz_0+d|}{\\sqrt{a^2+b^2+c^2}}$.'
      ]
    },
    {
      id: 'tle-12',
      level: 'tle-spe',
      number: 12,
      title: 'Succession d’épreuves indépendantes et loi binomiale',
      subtitle: 'Épreuve et schéma de Bernoulli, loi binomiale B(n, p), espérance np, variance np(1 − p), recherche de seuil et algorithmes Python',
      duration: '3h30 d’étude',
      prerequisites: [
        'Probabilités conditionnelles, indépendance et variables aléatoires (Première)',
        'Combinaisons et coefficients binomiaux (Chapitre 1)',
        'Fonction logarithme népérien pour les recherches de seuil (Chapitre 6)'
      ],
      objectives: [
        'Modéliser une succession d’épreuves indépendantes et justifier rigoureusement le recours à une loi binomiale $\\mathcal{B}(n, p)$',
        'Calculer des probabilités ponctuelles $P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}$ et cumulées ($P(X \\le k)$, $P(X \\ge k)$, $P(a \\le X \\le b)$)',
        'Connaître et démontrer l’espérance $E(X) = np$, connaître la variance $V(X) = np(1-p)$ et l’écart-type $\\sigma(X) = \\sqrt{np(1-p)}$',
        'Résoudre des problèmes de seuil (algébriquement avec $\\ln$ ou numériquement à la calculatrice / en Python)'
      ],
      agregIntro: 'La loi binomiale est la pierre angulaire des probabilités du Baccalauréat : presque aucun sujet n’échappe à un exercice articulant probabilités conditionnelles (arbre pondéré) puis répétition indépendante menant à $\\mathcal{B}(n, p)$ et à une recherche de seuil. La rigueur rédactionnelle est ici décisive : le jury attend les mots-clés exacts de la justification du schéma de Bernoulli et sanctionne impitoyablement le décalage d’une unité dans les inégalités discrètes ($P(X \\ge k) = 1 - P(X \\le k-1)$).',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Succession d’épreuves indépendantes et schéma de Bernoulli',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Épreuve de Bernoulli et schéma de Bernoulli',
              content: '- **Succession d’épreuves indépendantes** : lorsqu’on réalise $n$ épreuves aléatoires indépendantes d’univers $\\Omega_1, \\dots, \\Omega_n$, la probabilité d’une issue $(x_1, \\dots, x_n) \\in \\Omega_1 \\times \\dots \\times \\Omega_n$ est le produit des probabilités individuelles :\n\n$$\nP\\big(\\{(x_1, \\dots, x_n)\\}\\big) = P_1(\\{x_1\\}) \\times P_2(\\{x_2\\}) \\times \\dots \\times P_n(\\{x_n\\}).\n$$\n\n- **Épreuve de Bernoulli de paramètre $p \\in [0; 1]$** : expérience aléatoire n’ayant que **deux issues** : le *Succès* ($S$, de probabilité $p$) et l’*Échec* ($\\overline{S}$, de probabilité $q = 1 - p$). La variable aléatoire $X$ valant $1$ si $S$ et $0$ sinon suit la **loi de Bernoulli $\\mathcal{B}(1, p)$**, d’espérance $E(X) = p$ et de variance $V(X) = p(1-p)$.\n- **Schéma de Bernoulli de paramètres $n \\in \\mathbb{N}^*$ et $p \\in [0; 1]$** : répétition de $n$ épreuves de Bernoulli **identiques et indépendantes** de même paramètre $p$.'
            },
            {
              type: 'svg',
              title: 'Figure — Arbre pondéré d’un schéma de Bernoulli (n = 3)',
              caption: 'Chaque chemin réalisant exactement k = 2 succès a la même probabilité p²(1−p), et il existe C(3, 2) = 3 tels chemins (SSĒ, SĒS, ĒSS).',
              svg: '<svg viewBox="0 0 400 220" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="220" fill="#F8FAFC" rx="8"/><circle cx="30" cy="110" r="3.5" fill="#1E3A8A"/><line x1="30" y1="110" x2="115" y2="55" stroke="#1D4ED8" stroke-width="1.8"/><line x1="30" y1="110" x2="115" y2="165" stroke="#64748B" stroke-width="1.6"/><text x="64" y="74" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#1D4ED8">p</text><text x="62" y="152" font-family="system-ui, sans-serif" font-size="11" fill="#64748B">1−p</text><line x1="115" y1="55" x2="205" y2="28" stroke="#1D4ED8" stroke-width="1.6"/><line x1="115" y1="55" x2="205" y2="82" stroke="#64748B" stroke-width="1.5"/><line x1="115" y1="165" x2="205" y2="138" stroke="#1D4ED8" stroke-width="1.6"/><line x1="115" y1="165" x2="205" y2="192" stroke="#64748B" stroke-width="1.5"/><line x1="205" y1="28" x2="295" y2="15" stroke="#1D4ED8" stroke-width="1.5"/><line x1="205" y1="28" x2="295" y2="41" stroke="#B45309" stroke-width="2"/><line x1="205" y1="82" x2="295" y2="69" stroke="#B45309" stroke-width="2"/><line x1="205" y1="82" x2="295" y2="95" stroke="#64748B" stroke-width="1.5"/><line x1="205" y1="138" x2="295" y2="125" stroke="#B45309" stroke-width="2"/><line x1="205" y1="138" x2="295" y2="151" stroke="#64748B" stroke-width="1.5"/><line x1="205" y1="192" x2="295" y2="179" stroke="#1D4ED8" stroke-width="1.5"/><line x1="205" y1="192" x2="295" y2="205" stroke="#64748B" stroke-width="1.5"/><text x="115" y="48" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#1D4ED8" text-anchor="middle">S</text><text x="115" y="180" font-family="system-ui, sans-serif" font-size="11" fill="#475569" text-anchor="middle">E</text><text x="305" y="19" font-family="system-ui, sans-serif" font-size="10" fill="#334155">SSS (k=3) : p³</text><text x="305" y="45" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#B45309">SSE (k=2) : p²(1−p)</text><text x="305" y="73" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#B45309">SES (k=2) : p²(1−p)</text><text x="305" y="99" font-family="system-ui, sans-serif" font-size="10" fill="#334155">SEE (k=1) : p(1−p)²</text><text x="305" y="129" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#B45309">ESS (k=2) : p²(1−p)</text><text x="305" y="155" font-family="system-ui, sans-serif" font-size="10" fill="#334155">ESE (k=1) : p(1−p)²</text><text x="305" y="183" font-family="system-ui, sans-serif" font-size="10" fill="#334155">EES (k=1) : p(1−p)²</text><text x="305" y="209" font-family="system-ui, sans-serif" font-size="10" fill="#334155">EEE (k=0) : (1−p)³</text></svg>'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Loi binomiale B(n, p) : formule, espérance et variance',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Loi binomiale B(n, p), espérance et variance',
              badge: 'Exigible',
              content: 'Dans un schéma de Bernoulli de paramètres $n \\in \\mathbb{N}^*$ et $p \\in [0; 1]$, la variable aléatoire $X$ comptant le **nombre de succès** sur les $n$ répétitions prend ses valeurs dans $\\{0, 1, \\dots, n\\}$ et suit la **loi binomiale** de paramètres $n$ et $p$, notée $X \\sim \\mathcal{B}(n, p)$.\n\n1. **Loi de probabilité** : pour tout entier $k \\in \\{0, 1, \\dots, n\\}$,\n\n$$\nP(X = k) = \\binom{n}{k} p^k (1 - p)^{n - k}.\n$$\n\n2. **Paramètres de position et de dispersion** :\n\n$$\nE(X) = n p, \\qquad V(X) = n p (1 - p), \\qquad \\sigma(X) = \\sqrt{n p (1 - p)}.\n$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Formule de la loi binomiale et calcul direct de l’espérance',
              exigible: true,
              content: '**1. Formule de $P(X = k)$** : dans l’arbre pondéré à $n$ niveaux, chaque chemin réalisant exactement $k$ succès comporte $k$ branches de probabilité $p$ et $n - k$ branches de probabilité $1 - p$. Par indépendance, la probabilité d’un tel chemin vaut $p^k(1-p)^{n-k}$. Or choisir un tel chemin revient à choisir les $k$ rangs des succès parmi les $n$ essais : il y a exactement $\\binom{n}{k}$ chemins disjoints réalisant $k$ succès. Par additivité :\n\n$$\nP(X = k) = \\binom{n}{k} p^k (1 - p)^{n-k}.\n$$\n\n**2. Espérance $E(X) = np$ (preuve algébrique via la formule du capitaine)** : pour $k \\ge 1$, remarquons que $k\\binom{n}{k} = k \\frac{n!}{k!(n-k)!} = n \\frac{(n-1)!}{(k-1)!((n-1)-(k-1))!} = n\\binom{n-1}{k-1}$. Dès lors :\n\n$$\n\\begin{aligned}\nE(X) &= \\sum_{k=0}^{n} k \\binom{n}{k} p^k (1-p)^{n-k} = \\sum_{k=1}^{n} n \\binom{n-1}{k-1} p^k (1-p)^{n-k} \\\\\n&= n p \\sum_{j=0}^{n-1} \\binom{n-1}{j} p^j (1-p)^{(n-1)-j} \\qquad (\\text{en posant } j = k - 1) \\\\\n&= n p \\,(p + 1 - p)^{n-1} = n p \\times 1 = np.\n\\end{aligned}\n$$\n\n*(Au chapitre 13, la linéarité de l’espérance et l’additivité de la variance donneront une preuve encore plus rapide en 3 lignes pour $E(X)$ ET $V(X)$ !)*'
            },
            {
              type: 'method',
              title: 'Méthode — Rédaction type Bac pour justifier une loi binomiale et calculer des seuils',
              steps: [
                '**Justification canonique (3 phrases obligatoires)** : (1) On répète $n$ fois de manière **identique et indépendante** la même épreuve de Bernoulli ; (2) le succès est « … » de probabilité $p = \\dots$ ; (3) $X$ compte le **nombre de succès**, donc $X \\sim \\mathcal{B}(n, p)$.',
                '**Probabilités cumulées (attention au décalage de $1$ !)** : $P(X \\ge 1) = 1 - P(X = 0) = 1 - (1-p)^n$ ; $P(X \\ge k) = 1 - P(X \\le k - 1)$ ; $P(X > k) = 1 - P(X \\le k)$ ; $P(a \\le X \\le b) = P(X \\le b) - P(X \\le a - 1)$ (pour $a \\ge 1$).',
                '**Recherche de seuil sur $n$** pour $P(X \\ge 1) \\ge s$ : réécrire $1 - (1-p)^n \\ge s \\iff (1-p)^n \\le 1 - s$, puis appliquer $\\ln$ en pensant à **inverser le sens** car $\\ln(1-p) < 0$ !'
              ]
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Exemple résolu, seuils et simulation Python',
          blocks: [
            {
              type: 'example',
              title: 'Exemple résolu — Contrôle qualité, probabilités cumulées et recherche de seuil (type Bac)',
              statement: 'Dans une usine, $4\\,\\%$ des pièces produites présentent un défaut. On prélève un lot de $n$ pièces (la production est assez grande pour assimiler ce prélèvement à un tirage avec remise). Soit $X$ le nombre de pièces défectueuses dans le lot.\n1. Pour $n = 25$, justifier la loi de $X$, calculer $E(X)$, $P(X = 2)$ et $P(X \\ge 2)$ à $10^{-4}$ près.\n2. Pour quelle taille minimale $n$ du lot a-t-on $P(X \\ge 1) \\ge 0{,}95$ ?',
              solution: '1. On répète $n = 25$ fois de manière **identique et indépendante** (tirage assimilé avec remise) la même épreuve de Bernoulli dont le succès est « la pièce est défectueuse » de probabilité $p = 0{,}04$. La variable aléatoire $X$ compte le nombre de succès : elle suit donc la loi binomiale $\\mathcal{B}(25; 0{,}04)$.\n\n- **Espérance** : $E(X) = np = 25 \\times 0{,}04 = 1$ (en moyenne, une pièce défectueuse par lot de $25$).\n- **Probabilité ponctuelle** :\n\n$$\nP(X = 2) = \\binom{25}{2} (0{,}04)^2 (0{,}96)^{23} = 300 \\times 0{,}0016 \\times 0{,}96^{23} \\approx 0{,}1877.\n$$\n\n- **Au moins $2$ pièces défectueuses** :\n\n$$\n\\begin{aligned}\nP(X \\ge 2) &= 1 - P(X \\le 1) = 1 - \\big(P(X = 0) + P(X = 1)\\big) \\\\\n&= 1 - \\big(0{,}96^{25} + 25 \\times 0{,}04 \\times 0{,}96^{24}\\big) \\approx 1 - (0{,}3604 + 0{,}3754) \\approx 0{,}2642.\n\\end{aligned}\n$$\n\n2. Pour un lot de taille $n$, $X \\sim \\mathcal{B}(n; 0{,}04)$ et :\n\n$$\n\\begin{aligned}\nP(X \\ge 1) \\ge 0{,}95 &\\iff 1 - P(X = 0) \\ge 0{,}95 \\iff 0{,}96^n \\le 0{,}05 \\\\\n&\\iff n\\,\\ln(0{,}96) \\le \\ln(0{,}05) \\\\\n&\\iff n \\ge \\frac{\\ln(0{,}05)}{\\ln(0{,}96)} \\qquad (\\text{car } \\ln(0{,}96) < 0).\n\\end{aligned}\n$$\n\nOr $\\frac{\\ln(0{,}05)}{\\ln(0{,}96)} \\approx 73{,}38$. Il faut donc prélever au minimum **$n = 74$ pièces**.'
            },
            {
              type: 'code',
              lang: 'python',
              title: 'Calcul exact de B(n, p), recherche de seuil et simulation Monte Carlo en Python',
              code: 'import math, random\n\ndef binom_pmf(n, p, k):\n    return math.comb(n, k) * (p ** k) * ((1 - p) ** (n - k))\n\ndef binom_cdf(n, p, k):\n    return sum(binom_pmf(n, p, i) for i in range(k + 1))\n\ndef seuil_cumule(n, p, alpha):\n    """Plus petit entier k tel que P(X <= k) >= alpha."""\n    cumul = 0.0\n    for k in range(n + 1):\n        cumul += binom_pmf(n, p, k)\n        if cumul >= alpha:\n            return k, cumul\n\nprint("P(X = 2) =", round(binom_pmf(25, 0.04, 2), 4))\nprint("P(X >= 2) =", round(1 - binom_cdf(25, 0.04, 1), 4))\nprint("Plus petit k tel que P(X <= k) >= 0.95 :", seuil_cumule(25, 0.04, 0.95))\n\n# Simulation Monte Carlo de 20 000 tirages de B(25, 0.04)\nN_sim = 20000\nechantillon = [sum(1 for _ in range(25) if random.random() < 0.04) for _ in range(N_sim)]\nprint("Moyenne simulée :", round(sum(echantillon) / N_sim, 3))',
              explanation: '`math.comb(n, k)` calcule exactement $\\binom{n}{k}$ en Python 3.8+. La fonction `seuil_cumule` détermine le quantile d’ordre $\\alpha$ utilisé dans les intervalles de fluctuation et les tests d’hypothèse.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — L’erreur de décalage P(X ≥ k) = 1 − P(X ≤ k − 1)',
              content: 'Pour une variable aléatoire **discrète** à valeurs entières, le contraire de l’événement $\\{X \\ge k\\}$ est $\\{X \\le k - 1\\}$, et **JAMAIS** $\\{X \\le k\\}$ ! Écrire $P(X \\ge 3) = 1 - P(X \\le 3)$ retranche en trop $P(X = 3)$ et fausse entièrement la réponse. Écrivez toujours la liste des entiers concernés au brouillon : pour $k = 3$, le complémentaire de $\\{3, 4, \\dots, n\\}$ est $\\{0, 1, 2\\} = \\{X \\le 2\\}$.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa) — Approximations de Poisson et de Moivre-Laplace',
              content: 'Lorsque $n$ devient très grand, la loi binomiale $\\mathcal{B}(n, p)$ admet deux limites célèbres en CPGE et en statistique :\n1. **Loi des événements rares (Poisson)** : si $n \\to +\\infty$ et $p \\to 0$ avec $np \\to \\lambda > 0$ (ex : $n = 25, p = 0{,}04 \\implies \\lambda = 1$), alors $P(X = k) \\to e^{-\\lambda} \\frac{\\lambda^k}{k!}$ (ici $e^{-1}/2 \\approx 0{,}1839$, tout proche du $0{,}1877$ exact !).\n2. **Théorème de Moivre-Laplace** : pour $p$ fixé et $n$ grand ($np \\ge 5$ et $n(1-p) \\ge 5$), la variable centrée réduite $Z_n = \\frac{X - np}{\\sqrt{np(1-p)}}$ converge en loi vers la loi normale standard $\\mathcal{N}(0, 1)$ (cloche de Gauss).'
            }
          ]
        }
      ],
      summary: [
        'Schéma de Bernoulli : $n$ répétitions **identiques et indépendantes** d’une épreuve à deux issues (succès $p$, échec $1-p$) $\\implies$ nombre de succès $X \\sim \\mathcal{B}(n, p)$.',
        'Formules exigibles : $P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}$, $E(X) = np$, $V(X) = np(1-p)$, $\\sigma(X) = \\sqrt{np(1-p)}$.',
        'Inégalités discrètes : $P(X \\ge k) = 1 - P(X \\le k-1)$ et $P(X \\ge 1) = 1 - (1-p)^n$.',
        'Recherche de seuil sur $n$ : passer au logarithme en n’oubliant jamais que $\\ln(1-p) < 0$ inverse le sens de l’inégalité.'
      ]
    },
    {
      id: 'tle-13',
      level: 'tle-spe',
      number: 13,
      title: 'Sommes de variables aléatoires, concentration et Loi des Grands Nombres',
      subtitle: 'Linéarité de E, additivité de V sous indépendance, moyenne empirique M_n, inégalités de Markov et Bienaymé-Tchebychev et Loi faible des Grands Nombres',
      duration: '4h00 d’étude',
      prerequisites: [
        'Variables aléatoires finies, espérance, variance et écart-type (Première)',
        'Loi binomiale et indépendance (Chapitre 12)',
        'Théorème des gendarmes (Chapitre 2)'
      ],
      objectives: [
        'Utiliser la linéarité de l’espérance (toujours vraie) et l’additivité de la variance (sous hypothèse d’indépendance)',
        'Déterminer l’espérance, la variance et l’écart-type de la somme $S_n$ et de la moyenne empirique $M_n$ d’un échantillon i.i.d.',
        'Démontrer intégralement les inégalités de Markov et de Bienaymé-Tchebychev ainsi que la Loi faible des Grands Nombres',
        'Majorer une probabilité de déviation et déterminer une taille d’échantillon $n$ garantissant une précision fixée'
      ],
      agregIntro: 'Ce dernier chapitre de Spécialité couronne tout l’édifice probabiliste du lycée en donnant enfin une **démonstration mathématique** à l’intuition qui fonde les probabilités depuis la Seconde : lorsque l’on répète un grand nombre de fois une expérience aléatoire, la moyenne observée (ou la fréquence empirique) se concentre inéluctablement autour de l’espérance théorique. Les démonstrations de Markov, de Bienaymé-Tchebychev et de la Loi faible des Grands Nombres sont d’une élégance limpide et constituent un grand classique des épreuves du Baccalauréat.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Sommes de variables aléatoires et échantillons aléatoires',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Linéarité de l’espérance et propriétés de la variance',
              badge: 'Exigible',
              content: 'Soient $X$ et $Y$ deux variables aléatoires réelles définies sur le même univers fini, et $a, b \\in \\mathbb{R}$.\n\n1. **Linéarité de l’espérance** *(TOUJOURS vraie, **sans** aucune hypothèse d’indépendance !)* :\n\n$$\nE(a X + b) = a E(X) + b, \\qquad E(X + Y) = E(X) + E(Y), \\qquad E(a X + b Y) = a E(X) + b E(Y).\n$$\n\n2. **Transformation affine de la variance et de l’écart-type** :\n\n$$\nV(a X + b) = a^2\\, V(X) \\qquad \\text{et} \\qquad \\sigma(a X + b) = |a|\\, \\sigma(X).\n$$\n\n3. **Additivité de la variance (SOUS INDÉPENDANCE)** : si $X$ et $Y$ sont **indépendantes**, alors :\n\n$$\nV(X + Y) = V(X) + V(Y) \\qquad \\text{et} \\qquad V(X - Y) = V(X) + V(-Y) = V(X) + V(Y).\n$$\n\nPlus généralement, pour $n$ variables deux à deux indépendantes $X_1, \\dots, X_n$, $V(X_1 + \\dots + X_n) = \\sum_{i=1}^{n} V(X_i)$.'
            },
            {
              type: 'example',
              title: 'Application immédiate — Preuve en 3 lignes de E(X) = np et V(X) = np(1 − p) pour B(n, p)',
              statement: 'Retrouver $E(X)$ et $V(X)$ pour $X \\sim \\mathcal{B}(n, p)$ en décomposant $X$ en somme de variables de Bernoulli.',
              solution: 'Par définition du schéma de Bernoulli, $X = X_1 + X_2 + \\dots + X_n$, où les $X_i$ sont des variables de Bernoulli $\\mathcal{B}(1, p)$ **indépendantes** (valant $1$ si le $i$-ième essai réussit, $0$ sinon), chacune d’espérance $E(X_i) = p$ et de variance $V(X_i) = p(1 - p)$.\n\n- Par linéarité de l’espérance : $E(X) = \\sum_{i=1}^{n} E(X_i) = \\sum_{i=1}^{n} p = n p$.\n- Par **indépendance** des $X_i$, la variance est additive : $V(X) = \\sum_{i=1}^{n} V(X_i) = \\sum_{i=1}^{n} p(1 - p) = n p (1 - p)$.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Somme S_n et moyenne empirique M_n d’un échantillon de taille n',
              badge: 'Exigible',
              content: 'Soit $(X_1, X_2, \\dots, X_n)$ un **échantillon de taille $n$** d’une loi de probabilité d’espérance $\\mu$ et de variance $\\sigma^2$ (c’est-à-dire $n$ variables aléatoires **indépendantes et de même loi**, noté i.i.d.).\n\nOn pose la somme $S_n = \\sum_{i=1}^{n} X_i$ et la **moyenne empirique** $M_n = \\frac{S_n}{n} = \\frac{1}{n}\\sum_{i=1}^{n} X_i$. Alors :\n\n$$\n\\begin{array}{|c|c|c|c|}\n\\hline\n\\textbf{Variable} & \\textbf{Espérance} & \\textbf{Variance} & \\textbf{Écart-type} \\\\\n\\hline\nS_n = X_1 + \\dots + X_n & E(S_n) = n\\mu & V(S_n) = n\\sigma^2 & \\sigma(S_n) = \\sigma\\sqrt{n} \\\\\n\\hline\nM_n = \\dfrac{S_n}{n} & E(M_n) = \\mu & V(M_n) = \\dfrac{\\sigma^2}{n} & \\sigma(M_n) = \\dfrac{\\sigma}{\\sqrt{n}} \\\\\n\\hline\n\\end{array}\n$$\n\n**Preuve rapide** : $E(M_n) = E\\left(\\frac{1}{n} S_n\\right) = \\frac{1}{n} E(S_n) = \\frac{n\\mu}{n} = \\mu$, et $V(M_n) = V\\left(\\frac{1}{n} S_n\\right) = \\frac{1}{n^2} V(S_n) = \\frac{n\\sigma^2}{n^2} = \\frac{\\sigma^2}{n}$. Ainsi, l’écart-type de la moyenne empirique décroît en $\\frac{1}{\\sqrt{n}}$ : pour diviser l’incertitude par $2$, il faut **quadrupler** la taille de l’échantillon !'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Inégalités de Markov et de Bienaymé-Tchebychev',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Inégalité de Markov',
              badge: 'Exigible',
              content: 'Soit $Y$ une variable aléatoire à valeurs **positives ou nulles** ($Y \\ge 0$). Pour tout réel strictement positif $a > 0$ :\n\n$$\nP(Y \\ge a) \\le \\frac{E(Y)}{a}.\n$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Inégalité de Markov',
              exigible: true,
              content: 'Soient $y_1, \\dots, y_r \\ge 0$ les valeurs prises par $Y$ avec les probabilités $p_i = P(Y = y_i) \\ge 0$. Par définition de l’espérance :\n\n$$\nE(Y) = \\sum_{i=1}^{r} y_i\\, p_i = \\sum_{y_i < a} y_i\\, p_i + \\sum_{y_i \\ge a} y_i\\, p_i.\n$$\n\nComme tous les termes $y_i p_i$ sont **positifs ou nuls** :\n- la première somme est $\\ge 0$ (on peut la minorer par $0$) ;\n- dans la seconde somme, chaque $y_i$ vérifie $y_i \\ge a$, donc $y_i p_i \\ge a p_i$.\n\nD’où :\n\n$$\nE(Y) \\ge \\sum_{y_i \\ge a} a\\, p_i = a \\sum_{y_i \\ge a} p_i = a\\, P(Y \\ge a).\n$$\n\nEn divisant par $a > 0$, on conclut : $P(Y \\ge a) \\le \\frac{E(Y)}{a}$.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Inégalité de Bienaymé-Tchebychev',
              badge: 'Exigible',
              content: 'Soit $X$ une variable aléatoire réelle d’espérance $E(X)$ et de variance $V(X)$. Pour tout réel strictement positif $\\delta > 0$ :\n\n$$\nP\\big(|X - E(X)| \\ge \\delta\\big) \\le \\frac{V(X)}{\\delta^2}.\n$$\n\n**Forme complémentaire** : $P\\big(|X - E(X)| < \\delta\\big) \\ge 1 - \\frac{V(X)}{\\delta^2}$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Inégalité de Bienaymé-Tchebychev (à partir de Markov)',
              exigible: true,
              content: 'Considérons la variable aléatoire $Y = \\big(X - E(X)\\big)^2$.\n- Comme un carré est toujours positif ou nul, on a $Y \\ge 0$.\n- Par définition même de la variance, $E(Y) = E\\big((X - E(X))^2\\big) = V(X)$.\n- Pour tout $\\delta > 0$, la fonction carré étant strictement croissante sur $[0; +\\infty[$, les événements suivants sont égaux :\n\n$$\n\\big\\{|X - E(X)| \\ge \\delta\\big\\} = \\big\\{(X - E(X))^2 \\ge \\delta^2\\big\\} = \\big\\{Y \\ge \\delta^2\\big\\}.\n$$\n\nEn appliquant l’inégalité de Markov à la variable positive $Y$ avec le seuil $a = \\delta^2 > 0$, on obtient immédiatement :\n\n$$\nP\\big(|X - E(X)| \\ge \\delta\\big) = P(Y \\ge \\delta^2) \\le \\frac{E(Y)}{\\delta^2} = \\frac{V(X)}{\\delta^2}.\n$$'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Inégalité de concentration et Loi faible des Grands Nombres',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Inégalité de concentration et Loi faible des Grands Nombres',
              badge: 'Exigible',
              content: 'Soit $(X_1, \\dots, X_n)$ un échantillon de taille $n$ d’une loi d’espérance $\\mu$ et de variance $\\sigma^2$, et soit $M_n = \\frac{1}{n}\\sum_{i=1}^{n} X_i$ sa moyenne empirique.\n\n1. **Inégalité de concentration** : pour tout $\\delta > 0$,\n\n$$\nP\\big(|M_n - \\mu| \\ge \\delta\\big) \\le \\frac{\\sigma^2}{n\\,\\delta^2}.\n$$\n\n2. **Loi faible des Grands Nombres (LGN)** : pour tout réel $\\delta > 0$ (aussi petit soit-il),\n\n$$\n\\lim_{n \\to +\\infty} P\\big(|M_n - \\mu| \\ge \\delta\\big) = 0 \\qquad \\Longleftrightarrow \\qquad \\lim_{n \\to +\\infty} P\\big(|M_n - \\mu| < \\delta\\big) = 1.\n$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Inégalité de concentration et Loi faible des Grands Nombres',
              exigible: true,
              content: 'On sait que $E(M_n) = \\mu$ et $V(M_n) = \\frac{\\sigma^2}{n}$. En appliquant l’inégalité de Bienaymé-Tchebychev à la variable aléatoire $M_n$ pour tout $\\delta > 0$ :\n\n$$\nP\\big(|M_n - \\mu| \\ge \\delta\\big) \\le \\frac{V(M_n)}{\\delta^2} = \\frac{\\sigma^2}{n\\,\\delta^2}.\n$$\n\nDe plus, une probabilité étant toujours positive ou nulle, on dispose de l’encadrement valable pour tout $n \\in \\mathbb{N}^*$ :\n\n$$\n0 \\le P\\big(|M_n - \\mu| \\ge \\delta\\big) \\le \\frac{\\sigma^2}{n\\,\\delta^2}.\n$$\n\nOr $\\delta > 0$ et $\\sigma^2 \\ge 0$ étant fixés, $\\lim_{n \\to +\\infty} \\frac{\\sigma^2}{n\\,\\delta^2} = 0$. D’après le **théorème des gendarmes**, on conclut :\n\n$$\n\\lim_{n \\to +\\infty} P\\big(|M_n - \\mu| \\ge \\delta\\big) = 0,\n$$\n\net par passage à l’événement contraire, $\\lim_{n \\to +\\infty} P\\big(|M_n - \\mu| < \\delta\\big) = \\lim_{n \\to +\\infty} \\Big(1 - P\\big(|M_n - \\mu| \\ge \\delta\\big)\\Big) = 1$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Taille d’échantillon pour estimer une proportion inconnue p (type Bac)',
              statement: 'On souhaite estimer la proportion inconnue $p \\in ]0; 1[$ d’électeurs favorables à un projet en interrogeant $n$ personnes indépendamment. Soit $F_n = \\frac{S_n}{n}$ la fréquence empirique observée (où $S_n \\sim \\mathcal{B}(n, p)$).\n1. Montrer que pour tout $p \\in [0; 1]$, $p(1 - p) \\le \\frac{1}{4}$.\n2. En déduire une taille d’échantillon $n$ suffisante pour garantir que $P\\big(|F_n - p| < 0{,}05\\big) \\ge 0{,}95$, **quelle que soit** la valeur inconnue de $p$.',
              solution: '1. Pour tout $p \\in [0; 1]$, la forme canonique donne :\n\n$$\np(1 - p) = -p^2 + p = \\frac{1}{4} - \\left(p - \\frac{1}{2}\\right)^2 \\le \\frac{1}{4}.\n$$\n\n*(Maximum $\\frac{1}{4}$ atteint en $p = \\frac{1}{2}$.)*\n\n2. La fréquence $F_n = \\frac{S_n}{n}$ est la moyenne empirique d’un échantillon de taille $n$ de la loi de Bernoulli $\\mathcal{B}(1, p)$ (d’espérance $p$ et de variance $\\sigma^2 = p(1 - p) \\le \\frac{1}{4}$). Par l’inégalité de concentration avec $\\delta = 0{,}05$ :\n\n$$\nP\\big(|F_n - p| \\ge 0{,}05\\big) \\le \\frac{p(1 - p)}{n \\times 0{,}05^2} \\le \\frac{1}{4 n \\times 0{,}0025} = \\frac{100}{n}.\n$$\n\nPour garantir $P\\big(|F_n - p| < 0{,}05\\big) \\ge 0{,}95$, c’est-à-dire $P\\big(|F_n - p| \\ge 0{,}05\\big) \\le 0{,}05$, il **suffit** que :\n\n$$\n\\frac{100}{n} \\le 0{,}05 \\iff n \\ge \\frac{100}{0{,}05} = 2\\,000.\n$$\n\nUn échantillon de $n = 2\\,000$ personnes suffit donc (par Bienaymé-Tchebychev) à assurer une marge d’erreur inférieure à $5\\,\\%$ au niveau de confiance $95\\,\\%$.'
            },
            {
              type: 'code',
              lang: 'python',
              title: 'Vérification numérique de la LGN et comparaison avec la borne de Bienaymé-Tchebychev',
              code: 'import random\n\ndef test_lgn(n, p=0.5, delta=0.05, nb_essais=5000):\n    """Estime P(|F_n - p| >= delta) et compare à la borne de Bienaymé-Tchebychev."""\n    ecarts = 0\n    for _ in range(nb_essais):\n        fn = sum(1 for _ in range(n) if random.random() < p) / n\n        if abs(fn - p) >= delta:\n            ecarts += 1\n    proba_emp = ecarts / nb_essais\n    borne_bt = (p * (1 - p)) / (n * delta**2)\n    return proba_emp, borne_bt\n\nfor n in [100, 400, 1000, 2000]:\n    emp, bt = test_lgn(n)\n    print(f"n={n:4d} | P_empirique={emp:.4f} | Borne Bienaymé-Tchebychev={bt:.4f}")',
              explanation: 'On constate expérimentalement que la probabilité réelle de déviation tend vers $0$ bien plus vite que la borne de Bienaymé-Tchebychev (pour $n = 1000$, la probabilité réelle est autour de $0{,}0016$ tandis que la borne vaut $0{,}10$). Bienaymé-Tchebychev est une borne **universelle** (valable pour toute loi sans hypothèse sur sa forme), donc prudente.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Variance de aX et variance d’une différence',
              content: '1. **Carré dans la variance** : $V(aX + b) = a^2 V(X)$ et **jamais** $a V(X)$ ! En particulier $V(M_n) = V\\left(\\frac{1}{n}S_n\\right) = \\frac{1}{n^2} V(S_n) = \\frac{\\sigma^2}{n}$.\n2. **Différence de variables indépendantes** : $V(X - Y) = V(X) + V(Y)$ (signe **PLUS**, jamais moins : soustraire deux mesures indépendantes **additionne** leurs incertitudes !).\n3. **Ne jamais omettre l’indépendance** : si $Y = X$, alors $V(X + X) = V(2X) = 4V(X) \\neq 2V(X)$ ; et si $Y = -X$, $V(X + Y) = V(0) = 0 \\neq 2V(X)$ !'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa) — De Bienaymé-Tchebychev au Théorème Central Limite',
              content: 'Dans l’exemple du sondage ci-dessus, Bienaymé-Tchebychev a demandé $n = 2\\,000$ personnes alors que les instituts de sondage n’en interrogent qu’environ $400$ pour une précision de $\\pm 5\\,\\%$ à $95\\,\\%$ ! Pourquoi cet écart d’un facteur $5$ ? Parce que Bienaymé-Tchebychev n’exploite que la variance et donne une décroissance lente en $O(1/n)$, alors que pour des variables bornées l’**inégalité de Hoeffding** (CPGE / IA) assure une décroissance **exponentielle** $P(|F_n - p| \\ge \\delta) \\le 2 e^{-2n\\delta^2}$, et le **Théorème Central Limite** ramène le seuil à $n \\approx \\frac{1{,}96^2}{4 \\times 0{,}05^2} \\approx 385$ !\n\nEnfin, la Loi **faible** des Grands Nombres exprime une *convergence en probabilité*, plus faible que la Loi **forte** de Kolmogorov ($P(\\lim_{n \\to +\\infty} M_n = \\mu) = 1$, convergence presque sûre).'
            }
          ]
        }
      ],
      summary: [
        'Espérance linéaire ($E(aX+bY) = aE(X)+bE(Y)$, toujours vrai) ; variance quadratique ($V(aX+b) = a^2 V(X)$) et additive **sous indépendance** ($V(X \\pm Y) = V(X) + V(Y)$).',
        'Pour un échantillon i.i.d. de loi $(\\mu, \\sigma^2)$ : $E(M_n) = \\mu$, $V(M_n) = \\frac{\\sigma^2}{n}$, $\\sigma(M_n) = \\frac{\\sigma}{\\sqrt{n}}$.',
        'Inégalités (preuves exigibles) : Markov ($Y \\ge 0, a > 0$) $P(Y \\ge a) \\le \\frac{E(Y)}{a}$ ; Bienaymé-Tchebychev ($\\delta > 0$) $P(|X - E(X)| \\ge \\delta) \\le \\frac{V(X)}{\\delta^2}$.',
        'Loi faible des Grands Nombres (preuve par Bienaymé-Tchebychev + gendarmes) : $\\forall \\delta > 0,\\; \\lim_{n \\to +\\infty} P(|M_n - \\mu| \\ge \\delta) = 0$. Pour une fréquence $F_n$, majoration universelle $P(|F_n - p| \\ge \\delta) \\le \\frac{1}{4n\\delta^2}$.'
      ]
    },
    {
      id: 'comp-1',
      level: 'tle-comp',
      number: 1,
      title: 'Modèles d’évolution discrets et continus',
      subtitle: 'Suites arithmético-géométriques et équilibre, modèle exponentiel de Malthus et modèle logistique de Verhulst',
      duration: '3h30 d’étude',
      prerequisites: [
        'Suites géométriques et raisonnement par récurrence',
        'Fonctions exponentielle et logarithme népérien',
        'Équations différentielles linéaires $y\' = ay + b$'
      ],
      objectives: [
        'Modéliser une évolution discrète par une suite arithmético-géométrique $u_{n+1} = a u_n + b$, calculer son équilibre et sa limite',
        'Passer d’un modèle discret géométrique au modèle continu de Malthus $y\' = k y$ et calculer temps de doublement ou demi-vie',
        'Résoudre complètement l’équation logistique de Verhulst $y\' = r y(1 - y/K)$ par le changement de variable $z = 1/y$',
        'Étudier la courbe sigmoïde (asymptote $K$, croissance, point d’inflexion à mi-capacité $y = K/2$)'
      ],
      agregIntro: 'Ce module fondateur de Mathématiques Complémentaires montre comment un même phénomène concret — dynamique d’une population, diffusion d’une épidémie ou d’une innovation, élimination d’un médicament, capitalisation financière — se modélise soit en **temps discret** (suites), soit en **temps continu** (équations différentielles). Comprendre le passage du modèle illimité de Malthus au modèle autorégulé de Verhulst est un classique des études de médecine (PASS/LAS), d’économie et de biologie.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Modèles discrets : suites arithmético-géométriques et état d’équilibre',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Suite arithmético-géométrique et modélisation',
              content: 'Une grandeur évoluant d’une étape $n$ à l’étape $n+1$ par un **taux d’évolution relatif constant** $t$ (facteur multiplicatif $a = 1 + t$) combiné à un **apport ou retrait constant** $b$ est modélisée par une **suite arithmético-géométrique** :\n\n$$\nu_{n+1} = a\\, u_n + b \\qquad (a \\in \\mathbb{R},\\; b \\in \\mathbb{R}).\n$$\n\n*Exemples* : renouvellement d’une population avec migration annuelle constante ; dose quotidienne d’un médicament éliminé à $20\\,\\%$ par jour ($u_{n+1} = 0{,}8\\, u_n + d$) ; capital restant dû d’un emprunt à mensualités constantes.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Formule explicite et comportement à long terme (a ≠ 1)',
              badge: 'Fondamental',
              content: 'Soit $(u_n)$ définie par $u_{n+1} = a u_n + b$ avec $a \\neq 1$.\n1. L’équation d’**équilibre** (point fixe) $\\alpha = a\\alpha + b$ admet l’unique solution :\n\n$$\n\\alpha = \\frac{b}{1 - a}.\n$$\n\n2. La suite auxiliaire $v_n = u_n - \\alpha$ est **géométrique de raison $a$** : $v_{n+1} = a v_n$, d’où pour tout $n \\in \\mathbb{N}$ :\n\n$$\nu_n = \\alpha + (u_0 - \\alpha)\\, a^n.\n$$\n\n3. **Convergence vers l’équilibre** : si $|a| < 1$, alors $\\lim_{n \\to +\\infty} a^n = 0$ et $(u_n)$ **converge vers l’équilibre $\\alpha$**, indépendamment de la condition initiale $u_0$. Si $a > 1$ et $u_0 \\neq \\alpha$, $(u_n)$ diverge vers $\\pm\\infty$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Posologie d’un médicament (modèle pharmacocinétique discret)',
              statement: 'Un patient reçoit chaque matin une dose de $200\\,\\text{mg}$ d’un médicament. En $24$ heures, l’organisme en élimine $25\\,\\%$. On note $u_n$ la quantité (en mg) présente dans le sang juste après la $(n+1)$-ième prise ($u_0 = 200$).\n1. Exprimer $u_{n+1}$ en fonction de $u_n$, puis exprimer $u_n$ en fonction de $n$.\n2. Quelle est la quantité limite d’équilibre ? Au bout de combien de jours dépasse-t-on $750\\,\\text{mg}$ ?',
              solution: '1. Chaque jour, il reste $1 - 0{,}25 = 0{,}75$ de la dose précédente avant l’injection de $200\\,\\text{mg}$, donc :\n\n$$\nu_{n+1} = 0{,}75\\, u_n + 200.\n$$\n\nLe point d’équilibre vérifie $\\alpha = 0{,}75\\alpha + 200 \\iff 0{,}25\\alpha = 200 \\iff \\alpha = 800$. En posant $v_n = u_n - 800$, on a $v_{n+1} = 0{,}75 v_n$ avec $v_0 = 200 - 800 = -600$, donc :\n\n$$\n\\forall n \\in \\mathbb{N}, \\quad u_n = 800 - 600 \\times 0{,}75^n.\n$$\n\n2. Comme $0 < 0{,}75 < 1$, $\\lim_{n \\to +\\infty} 0{,}75^n = 0$, donc $\\lim_{n \\to +\\infty} u_n = 800\\,\\text{mg}$ (dose d’équilibre thérapeutique). Résolvons $u_n > 750$ :\n\n$$\n800 - 600 \\times 0{,}75^n > 750 \\iff 0{,}75^n < \\frac{50}{600} = \\frac{1}{12} \\iff n > \\frac{\\ln(1/12)}{\\ln(0{,}75)} \\approx 8{,}64.\n$$\n\nLe seuil est dépassé à partir de $n = 9$ (soit à la $10$-ième prise, le $10$-ième jour).'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Modèle continu de Malthus (croissance ou décroissance exponentielle)',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Modèle de Malthus y\'(t) = k y(t) et temps caractéristiques',
              badge: 'Exigible',
              content: 'Dans le **modèle de Malthus** (1798), la vitesse d’évolution $y\'(t)$ d’une population (ou d’une grandeur $y(t) > 0$) est proportionnelle à son effectif instantané :\n\n$$\ny\'(t) = k\\, y(t) \\quad (k \\in \\mathbb{R}^*), \\qquad y(0) = y_0 > 0.\n$$\n\nL’unique solution sur $[0; +\\infty[$ est la fonction exponentielle :\n\n$$\ny(t) = y_0\\, e^{k t}.\n$$\n\n- **Correspondance discret $\\leftrightarrow$ continu** : $y(n) = y_0 (e^k)^n = y_0 (1 + r)^n$ avec $k = \\ln(1 + r)$ (taux instantané $k$ vs taux périodique $r = e^k - 1$).\n- **Si $k > 0$ (croissance exponentielle)** : le **temps de doublement** $T_2$ vérifiant $y(t + T_2) = 2 y(t)$ est constant et vaut :\n\n$$\nT_2 = \\frac{\\ln(2)}{k}.\n$$\n\n- **Si $k < 0$ (décroissance exponentielle)** : le **temps de demi-vie** $T_{1/2}$ vérifiant $y(t + T_{1/2}) = \\frac{1}{2} y(t)$ est constant et vaut :\n\n$$\nT_{1/2} = \\frac{\\ln(2)}{|k|} = -\\frac{\\ln(2)}{k}.\n$$'
            },
            {
              type: 'prose',
              content: '**Limite du modèle de Malthus** : si $k > 0$, $\\lim_{t \\to +\\infty} y(t) = +\\infty$. En réalité, aucun écosystème ni aucun marché n’a des ressources infinies : la compétition et la saturation freinent la croissance à mesure que l’effectif approche d’une **capacité d’accueil** $K > 0$. C’est précisément ce que corrige le modèle de Verhulst.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Modèle logistique de Verhulst (croissance freinée)',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Équation différentielle de Verhulst et solution logistique (sigmoïde)',
              badge: 'Exigible',
              content: 'Dans le **modèle logistique de Verhulst** (1838), le taux de croissance relatif $\\frac{y\'(t)}{y(t)}$ décroît linéairement avec l’effectif pour s’annuler lorsque $y$ atteint la **capacité d’accueil** $K > 0$ :\n\n$$\n(V) : \\quad y\'(t) = r\\, y(t)\\left(1 - \\frac{y(t)}{K}\\right), \\qquad y(0) = y_0 \\in ]0; K[,\n$$\n\noù $r > 0$ est le taux de croissance intrinsèque.\n\nL’unique solution strictement positive de $(V)$ sur $[0; +\\infty[$ est la **fonction logistique** :\n\n$$\ny(t) = \\frac{K}{1 + C\\, e^{-r t}}, \\qquad \\text{avec } C = \\frac{K - y_0}{y_0} > 0.\n$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Résolution complète de l’équation de Verhulst par z = 1/y',
              exigible: true,
              content: 'Supposons $y$ dérivable et strictement positive sur $[0; +\\infty[$, et posons $z(t) = \\frac{1}{y(t)}$. La fonction $z$ est dérivable sur $[0; +\\infty[$ et $z\'(t) = -\\frac{y\'(t)}{y(t)^2}$.\n\nEn divisant les deux membres de $(V)$ par $y(t)^2 > 0$, on obtient :\n\n$$\n\\frac{y\'(t)}{y(t)^2} = r \\left(\\frac{1}{y(t)} - \\frac{1}{K}\\right) \\iff -z\'(t) = r\\, z(t) - \\frac{r}{K} \\iff z\'(t) = -r\\, z(t) + \\frac{r}{K}.\n$$\n\nC’est une **équation différentielle linéaire** du type $z\' = a z + b$ avec $a = -r \\neq 0$ et $b = \\frac{r}{K}$, dont la solution particulière constante vaut $-\\frac{b}{a} = \\frac{1}{K}$. Les solutions en $z$ sont donc :\n\n$$\nz(t) = \\frac{1}{K} + \\lambda\\, e^{-r t} \\qquad (\\lambda \\in \\mathbb{R}).\n$$\n\nAvec la condition initiale $z(0) = \\frac{1}{y_0}$, on trouve $\\lambda = \\frac{1}{y_0} - \\frac{1}{K} = \\frac{K - y_0}{K y_0} > 0$. En posant $C = K\\lambda = \\frac{K - y_0}{y_0} > 0$, il vient $z(t) = \\frac{1 + C e^{-rt}}{K}$, et par passage à l’inverse :\n\n$$\ny(t) = \\frac{1}{z(t)} = \\frac{K}{1 + C\\, e^{-r t}}.\n$$'
            },
            {
              type: 'property',
              title: 'Propriété — Étude complète de la sigmoïde : croissance, saturation et point d’inflexion en K/2',
              content: 'Pour $0 < y_0 < K$ (donc $C > 0$) et $r > 0$ :\n1. **Sens de variation** : pour tout $t \\ge 0$, $0 < y(t) < K$, donc $y\'(t) = r y(t)\\big(1 - \\frac{y(t)}{K}\\big) > 0$ : la population est **strictement croissante**.\n2. **Saturation asymptotique** : comme $e^{-rt} \\to 0$ quand $t \\to +\\infty$, $\\lim_{t \\to +\\infty} y(t) = K$ (asymptote horizontale $y = K$).\n3. **Point d’inflexion à mi-capacité** : en dérivant $y\' = r y - \\frac{r}{K} y^2$, on obtient :\n\n$$\ny\'\'(t) = r\\, y\'(t)\\left(1 - \\frac{2 y(t)}{K}\\right).\n$$\n\nComme $r y\'(t) > 0$, $y\'\'(t)$ est du signe de $K - 2 y(t)$ : si $y_0 < \\frac{K}{2}$, la courbe est d’abord **convexe** (croissance accélérée) jusqu’à l’instant $t_I = \\frac{\\ln(C)}{r}$ où **$y(t_I) = \\frac{K}{2}$**, puis **concave** (croissance ralentie) au-delà. La vitesse de croissance $y\'(t)$ est **maximale** à mi-capacité ($y = \\frac{K}{2}$), et vaut $y\'_{\\max} = \\frac{r K}{4}$ !'
            },
            {
              type: 'svg',
              title: 'Figure — Comparaison du modèle de Malthus et du modèle logistique de Verhulst',
              caption: 'Tandis que Malthus (pointillé rouge) explose vers +∞, la courbe logistique de Verhulst (bleu) accélère jusqu’au point d’inflexion y = K/2 puis sature vers la capacité d’accueil K.',
              svg: '<svg viewBox="0 0 400 215" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="215" fill="#F8FAFC" rx="8"/><line x1="40" y1="185" x2="380" y2="185" stroke="#64748B" stroke-width="1.3"/><line x1="45" y1="18" x2="45" y2="195" stroke="#64748B" stroke-width="1.3"/><line x1="45" y1="45" x2="375" y2="45" stroke="#0F766E" stroke-width="1.5" stroke-dasharray="5,4"/><text x="36" y="49" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#0F766E" text-anchor="end">K</text><line x1="45" y1="115" x2="190" y2="115" stroke="#B45309" stroke-width="1.2" stroke-dasharray="4,3"/><line x1="190" y1="115" x2="190" y2="185" stroke="#B45309" stroke-width="1.2" stroke-dasharray="4,3"/><text x="36" y="119" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#B45309" text-anchor="end">K/2</text><text x="190" y="200" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#B45309" text-anchor="middle">t_I</text><path d="M 45 170 C 95 162, 130 130, 165 22" fill="none" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="6,4"/><text x="172" y="32" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#DC2626">Malthus (y₀ eʳᵗ)</text><path d="M 45 170 C 110 168, 150 152, 190 115 C 230 78, 275 50, 370 46" fill="none" stroke="#1D4ED8" stroke-width="2.6"/><circle cx="190" cy="115" r="4.5" fill="#B45309"/><text x="200" y="122" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#B45309">Point d’inflexion I</text><text x="275" y="38" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#1D4ED8">Verhulst (sigmoïde)</text><text x="36" y="174" font-family="system-ui, sans-serif" font-size="10" fill="#334155" text-anchor="end">y₀</text></svg>'
            },
            {
              type: 'variation',
              title: 'Tableau de variations et convexité — Courbe logistique de Verhulst (pour 0 < y₀ < K/2)',
              x: ['0', 't_I', '+\\infty'],
              rows: [
                { label: "$y'(t)$", type: 'sign', values: ['+', '', '+'] },
                {
                  label: '$y(t)$',
                  type: 'var',
                  points: [
                    { pos: 'bottom', val: '$y_0$' },
                    { pos: 'mid', val: '$\\frac{K}{2}$' },
                    { pos: 'top', val: '$K$' }
                  ]
                },
                { label: "$y''(t)$", type: 'sign', values: ['+', '0', '-'] }
              ]
            },
            {
              type: 'code',
              lang: 'python',
              title: 'Simulation numérique du modèle de Verhulst (méthode d’Euler vs formule exacte)',
              code: 'import math\n\nK, r, y0 = 1000.0, 0.5, 50.0\nC = (K - y0) / y0\n\ndef verhulst_exact(t):\n    return K / (1 + C * math.exp(-r * t))\n\ndef verhulst_euler(t_max, h=0.05):\n    t, y = 0.0, y0\n    while t < t_max - 1e-12:\n        y = y + h * r * y * (1 - y / K)\n        t += h\n    return y\n\nt_inflexion = math.log(C) / r\nprint(f"Instant d’inflexion (y = K/2 = 500) : t_I = {t_inflexion:.3f}")\nfor t in [2, 6, 10, 15]:\n    print(f"t={t:2d} | exact={verhulst_exact(t):7.2f} | euler={verhulst_euler(t):7.2f}")',
              explanation: 'Avec $K = 1000$, $r = 0{,}5$ et $y_0 = 50$, on a $C = 19$, donc le point d’inflexion survient à $t_I = \\frac{\\ln(19)}{0{,}5} \\approx 5{,}889$, instant exact où la population atteint $500$ individus.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — De la logistique continue au chaos discret',
              content: 'Si la version **continue** de Verhulst $y\' = r y(1 - y/K)$ est parfaitement sage et monotone vers $K$, son analogue **discret** — la suite logistique $u_{n+1} = \\mu\\, u_n (1 - u_n)$ sur $[0; 1]$ — réserve l’une des plus grandes surprises des mathématiques du XXe siècle : lorsque le paramètre $\\mu$ dépasse $3$, l’équilibre perd sa stabilité, la suite oscille entre $2$, puis $4$, puis $8$ valeurs (doublements de période de Feigenbaum), avant de basculer dans le **chaos déterministe** pour $\\mu > 3{,}57$ !'
            }
          ]
        }
      ],
      summary: [
        'Suite arithmético-géométrique $u_{n+1} = a u_n + b$ ($a \\neq 1$) : équilibre $\\alpha = \\frac{b}{1-a}$, formule explicite $u_n = \\alpha + (u_0 - \\alpha)a^n$, convergence vers $\\alpha$ si $|a| < 1$.',
        'Modèle de Malthus : $y\' = ky \\implies y(t) = y_0 e^{kt}$, temps de doublement ou demi-vie constant $\\frac{\\ln 2}{|k|}$.',
        'Modèle logistique de Verhulst : $y\' = r y(1 - y/K)$ résolu via $z = 1/y$ $\\implies y(t) = \\frac{K}{1 + C e^{-rt}}$ avec $C = \\frac{K - y_0}{y_0}$.',
        'La sigmoïde croît de $y_0$ vers l’asymptote $K$ et présente un point d’inflexion (vitesse maximale) exactement à mi-capacité $y = \\frac{K}{2}$.'
      ]
    },
    {
      id: 'comp-2',
      level: 'tle-comp',
      number: 2,
      title: 'Lois de probabilité discrètes : uniforme, géométrique et binomiale',
      subtitle: 'Loi uniforme sur {1, …, n}, loi géométrique G(p) et propriété d’absence de mémoire démontrée, loi binomiale B(n, p) et choix de modèle',
      duration: '3h30 d’étude',
      prerequisites: [
        'Probabilités conditionnelles, indépendance et variables aléatoires finies (Première)',
        'Somme des termes d’une suite géométrique et séries géométriques $\\sum q^k$',
        'Combinaisons et schéma de Bernoulli'
      ],
      objectives: [
        'Maîtriser la loi uniforme discrète sur $\\{1, \\dots, n\\}$ et démontrer son espérance $\\frac{n+1}{2}$',
        'Modéliser le rang du premier succès par la loi géométrique $\\mathcal{G}(p)$, calculer $P(X = k)$ et $P(X > k) = (1-p)^k$',
        'Démontrer intégralement la propriété d’absence de mémoire de la loi géométrique et connaître son espérance $1/p$',
        'Distinguer sans ambiguïté loi uniforme, loi binomiale et loi géométrique dans un problème concret'
      ],
      agregIntro: 'Dans une répétition indépendante d’épreuves de Bernoulli, deux questions duales se posent naturellement : « **Combien** de succès obtient-on en $n$ essais fixés ? » (réponse : la loi **binomiale** $\\mathcal{B}(n, p)$) et « **Combien d’essais** faut-il attendre pour observer le **premier succès** ? » (réponse : la loi **géométrique** $\\mathcal{G}(p)$). La loi géométrique est votre première rencontre avec une variable aléatoire à **support infini** ($\\mathbb{N}^*$) et possède une propriété fascinante qui la caractérise parmi toutes les lois discrètes : l’**absence de mémoire**.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Loi uniforme discrète sur {1, 2, …, n}',
          blocks: [
            {
              type: 'definition',
              title: 'Définition & Propriétés — Loi uniforme discrète U({1, …, n})',
              content: 'Soit $n \\in \\mathbb{N}^*$. On dit qu’une variable aléatoire $X$ à valeurs dans $\\{1, 2, \\dots, n\\}$ suit la **loi uniforme discrète** sur $\\{1, \\dots, n\\}$ si toutes ses issues sont équiprobables :\n\n$$\n\\forall k \\in \\{1, 2, \\dots, n\\}, \\quad P(X = k) = \\frac{1}{n}.\n$$\n\n**Paramètres** :\n\n$$\nE(X) = \\frac{n + 1}{2}, \\qquad V(X) = \\frac{n^2 - 1}{12}.\n$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Espérance et variance de la loi uniforme discrète',
              exigible: true,
              content: 'On utilise les sommes classiques $\\sum_{k=1}^{n} k = \\frac{n(n+1)}{2}$ et $\\sum_{k=1}^{n} k^2 = \\frac{n(n+1)(2n+1)}{6}$ :\n\n$$\nE(X) = \\sum_{k=1}^{n} k\\, P(X = k) = \\frac{1}{n} \\sum_{k=1}^{n} k = \\frac{1}{n} \\cdot \\frac{n(n+1)}{2} = \\frac{n + 1}{2}.\n$$\n\nPar la formule de König-Huygens $V(X) = E(X^2) - \\big(E(X)\\big)^2$ :\n\n$$\n\\begin{aligned}\nV(X) &= \\frac{1}{n} \\sum_{k=1}^{n} k^2 - \\left(\\frac{n+1}{2}\\right)^2 = \\frac{(n+1)(2n+1)}{6} - \\frac{(n+1)^2}{4} \\\\\n&= \\frac{(n+1)\\big[2(2n+1) - 3(n+1)\\big]}{12} = \\frac{(n+1)(n-1)}{12} = \\frac{n^2 - 1}{12}.\n\\end{aligned}\n$$'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Loi géométrique G(p) et propriété d’absence de mémoire',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Loi géométrique de paramètre p ∈ ]0 ; 1[',
              content: 'On répète de manière **indépendante** une même épreuve de Bernoulli de paramètre $p \\in ]0; 1[$ jusqu’à obtenir le **premier succès**. La variable aléatoire $X$ égale au **rang du premier succès** prend ses valeurs dans $\\mathbb{N}^* = \\{1, 2, 3, \\dots\\}$ et suit la **loi géométrique** de paramètre $p$, notée $X \\sim \\mathcal{G}(p)$ :\n\n$$\n\\forall k \\in \\mathbb{N}^*, \\quad P(X = k) = (1 - p)^{k - 1}\\, p.\n$$\n\n*(Explication : obtenir le premier succès au $k$-ième essai signifie obtenir $k - 1$ échecs consécutifs, chacun de probabilité $1 - p$, suivis d’un succès de probabilité $p$.)*\n\n**Normalisation** : comme $0 < 1 - p < 1$, la série géométrique converge vers :\n\n$$\n\\sum_{k=1}^{+\\infty} P(X = k) = p \\sum_{j=0}^{+\\infty} (1 - p)^j = p \\times \\frac{1}{1 - (1 - p)} = \\frac{p}{p} = 1.\n$$'
            },
            {
              type: 'theorem',
              title: 'Théorème — Fonction de survie, absence de mémoire, espérance et variance de G(p)',
              badge: 'Exigible',
              content: 'Soit $X \\sim \\mathcal{G}(p)$ avec $p \\in ]0; 1[$.\n\n1. **Probabilité de survie (au-delà du rang $k$)** : pour tout entier $k \\in \\mathbb{N}$,\n\n$$\nP(X > k) = (1 - p)^k \\qquad \\text{et} \\qquad P(X \\le k) = 1 - (1 - p)^k.\n$$\n\n2. **Propriété d’absence de mémoire** : pour tous entiers $n \\in \\mathbb{N}$ et $k \\in \\mathbb{N}$,\n\n$$\nP_{X > n}(X > n + k) = P(X > k).\n$$\n\n3. **Espérance et variance** :\n\n$$\nE(X) = \\frac{1}{p}, \\qquad V(X) = \\frac{1 - p}{p^2}.\n$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Fonction de survie, absence de mémoire et justification de E(X) = 1/p',
              exigible: true,
              content: '**1. Fonction de survie** : l’événement $\\{X > k\\}$ signifie que le premier succès n’a pas encore eu lieu lors des $k$ premiers essais, c’est-à-dire que les **$k$ premiers essais sont tous des échecs**. Par indépendance :\n\n$$\nP(X > k) = (1 - p)^k.\n$$\n\n*(Vérification algébrique : $P(X > k) = \\sum_{j=k+1}^{+\\infty} (1-p)^{j-1}p = p(1-p)^k \\sum_{m=0}^{+\\infty} (1-p)^m = (1-p)^k$.)*\n\n**2. Propriété d’absence de mémoire** : comme $P(X > n) = (1 - p)^n > 0$ et que l’événement $\\{X > n + k\\}$ est inclus dans $\\{X > n\\}$ (car $k \\ge 0$), on a $\\{X > n + k\\} \\cap \\{X > n\\} = \\{X > n + k\\}$. Par définition de la probabilité conditionnelle :\n\n$$\nP_{X > n}(X > n + k) = \\frac{P\\big((X > n + k) \\cap (X > n)\\big)}{P(X > n)} = \\frac{P(X > n + k)}{P(X > n)} = \\frac{(1 - p)^{n + k}}{(1 - p)^n} = (1 - p)^k = P(X > k).\n$$\n\n*Interprétation* : sachant qu’on a déjà subi $n$ échecs (ou qu’un composant a déjà fonctionné $n$ cycles sans panne), la probabilité d’attendre encore plus de $k$ essais supplémentaires est **exactement la même** que si l’on repartait de zéro : le processus ne s’use pas et « n’a pas de mémoire ».\n\n**3. Espérance $E(X) = \\frac{1}{p}$** : pour tout $q \\in ]0; 1[$, en dérivant terme à terme $\\sum_{k=0}^{+\\infty} q^k = \\frac{1}{1-q}$, on obtient $\\sum_{k=1}^{+\\infty} k q^{k-1} = \\frac{1}{(1-q)^2}$. Avec $q = 1 - p$ :\n\n$$\nE(X) = \\sum_{k=1}^{+\\infty} k\\, (1 - p)^{k-1} p = p \\times \\frac{1}{(1 - (1 - p))^2} = \\frac{p}{p^2} = \\frac{1}{p}.\n$$\n\n*(Intuition : pour obtenir un $6$ avec un dé équilibré où $p = \\frac{1}{6}$, il faut en moyenne $E(X) = 6$ lancers !)*'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Synthèse comparative avec la loi binomiale et applications',
          blocks: [
            {
              type: 'property',
              title: 'Tableau comparatif — Les 3 grandes lois discrètes de Terminale',
              content: '$$\n\\begin{array}{|l|c|c|c|c|}\n\\hline\n\\textbf{Loi} & \\textbf{Support} & P(X = k) & E(X) & V(X) \\\\\n\\hline\n\\text{Uniforme } \\mathcal{U}(\\{1,\\dots,n\\}) & \\{1,\\dots,n\\} & \\dfrac{1}{n} & \\dfrac{n+1}{2} & \\dfrac{n^2-1}{12} \\\\\n\\hline\n\\text{Binomiale } \\mathcal{B}(n, p) & \\{0, 1,\\dots,n\\} & \\dbinom{n}{k}p^k(1-p)^{n-k} & np & np(1-p) \\\\\n\\hline\n\\text{Géométrique } \\mathcal{G}(p) & \\mathbb{N}^* & (1-p)^{k-1}p & \\dfrac{1}{p} & \\dfrac{1-p}{p^2} \\\\\n\\hline\n\\end{array}\n$$'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Temps d’attente d’un dépistage positif et absence de mémoire',
              statement: 'Un laboratoire teste indépendamment des échantillons dont chacun a une probabilité $p = 0{,}2$ d’être porteur d’un marqueur génétique. Soit $X$ le rang du premier échantillon porteur.\n1. Quelle est la loi de $X$ ? Calculer $E(X)$, $P(X = 4)$ et $P(X \\le 5)$.\n2. Les $6$ premiers échantillons se sont révélés négatifs. Quelle est la probabilité qu’il faille tester au total plus de $10$ échantillons ?',
              solution: '1. On répète indépendamment une épreuve de Bernoulli de paramètre $p = 0{,}2$ jusqu’au premier succès : $X \\sim \\mathcal{G}(0{,}2)$.\n- Espérance : $E(X) = \\frac{1}{0{,}2} = 5$ (il faut en moyenne $5$ tests).\n- $P(X = 4) = (1 - 0{,}2)^3 \\times 0{,}2 = 0{,}8^3 \\times 0{,}2 = 0{,}1024$.\n- $P(X \\le 5) = 1 - P(X > 5) = 1 - 0{,}8^5 = 1 - 0{,}32768 = 0{,}67232$.\n\n2. On cherche $P_{X > 6}(X > 10) = P_{X > 6}(X > 6 + 4)$. D’après la **propriété d’absence de mémoire** de la loi géométrique :\n\n$$\nP_{X > 6}(X > 6 + 4) = P(X > 4) = 0{,}8^4 = 0{,}4096.\n$$'
            },
            {
              type: 'code',
              lang: 'python',
              title: 'Simulation d’une loi géométrique G(p) et vérification de E(X) = 1/p',
              code: 'import random\n\ndef simuler_geometrique(p):\n    """Renvoie le rang du premier succès pour une épreuve de Bernoulli(p)."""\n    k = 1\n    while random.random() >= p:\n        k += 1\n    return k\n\np = 0.2\nN = 50000\nech = [simuler_geometrique(p) for _ in range(N)]\nprint(f"Moyenne empirique : {sum(ech)/N:.3f} (théorique 1/p = {1/p:.3f})")\n# Vérification empirique de P(X > 10 | X > 6) vs P(X > 4)\nsup6 = [x for x in ech if x > 6]\ncond = sum(1 for x in sup6 if x > 10) / len(sup6)\nprint(f"P_emp(X > 10 | X > 6) = {cond:.4f} | Théorique (1-p)^4 = {(1-p)**4:.4f}")',
              explanation: 'La boucle `while` compte exactement le nombre d’essais jusqu’au premier succès (`random.random() < p`). On observe la convergence vers $E(X) = 5$ et vers $P(X > 4) = 0{,}4096$.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Support N* et distinction > vs ≥',
              content: 'Dans le programme français, la loi géométrique $\\mathcal{G}(p)$ compte le **rang du premier succès**, donc son support commence à **$k = 1$** (jamais $0$ !). Attention également aux inégalités : $P(X > k) = (1-p)^k$, alors que $P(X \\ge k) = P(X > k - 1) = (1-p)^{k-1}$ !'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — Le problème du collectionneur de vignettes',
              content: 'Si vous collectionnez $n$ vignettes équiprobables (une par paquet), combien de paquets faut-il acheter en moyenne pour compléter l’album ? Après avoir obtenu $i - 1$ vignettes distinctes, la probabilité de tomber sur une nouvelle vignette vaut $p_i = \\frac{n - i + 1}{n}$ : le temps d’attente $T_i$ suit $\\mathcal{G}(p_i)$, d’espérance $\\frac{n}{n - i + 1}$. Par linéarité de l’espérance :\n\n$$\nE(T) = \\sum_{i=1}^{n} \\frac{n}{n - i + 1} = n \\sum_{k=1}^{n} \\frac{1}{k} \\approx n\\,\\ln(n) + \\gamma n.\n$$\n\nPour $n = 100$ vignettes, il faut en moyenne **$519$ paquets** !'
            }
          ]
        }
      ],
      summary: [
        'Loi uniforme sur $\\{1, \\dots, n\\}$ : $P(X = k) = \\frac{1}{n}$, $E(X) = \\frac{n+1}{2}$, $V(X) = \\frac{n^2-1}{12}$.',
        'Loi géométrique $\\mathcal{G}(p)$ (rang du 1er succès, $k \\in \\mathbb{N}^*$) : $P(X = k) = (1-p)^{k-1}p$, $P(X > k) = (1-p)^k$, $E(X) = \\frac{1}{p}$, $V(X) = \\frac{1-p}{p^2}$.',
        'Absence de mémoire (preuve exigible) : $P_{X > n}(X > n + k) = P(X > k)$.',
        'Ne pas confondre binomiale (nombre de succès sur $n$ essais fixés) et géométrique (nombre d’essais jusqu’au 1er succès).'
      ]
    },
    {
      id: 'comp-3',
      level: 'tle-comp',
      number: 3,
      title: 'Lois de probabilité à densité : uniforme et exponentielle',
      subtitle: 'Fonction de densité, loi uniforme sur [a, b] et loi exponentielle E(λ) (absence de mémoire, demi-vie, espérance 1/λ démontrée)',
      duration: '4h00 d’étude',
      prerequisites: [
        'Calcul intégral et primitives (notamment intégration par parties et croissances comparées)',
        'Fonction exponentielle et logarithme népérien',
        'Probabilités conditionnelles et loi géométrique (Module 2)'
      ],
      objectives: [
        'Vérifier qu’une fonction est une densité de probabilité sur un intervalle $I$ et calculer $P(c \\le X \\le d) = \\int_c^d f(t)\\,\\mathrm{d}t$',
        'Maîtriser la loi uniforme continue $\\mathcal{U}([a, b])$ et démontrer son espérance $\\frac{a+b}{2}$',
        'Maîtriser la loi exponentielle $\\mathcal{E}(\\lambda)$, démontrer sa propriété d’absence de mémoire, sa demi-vie $\\frac{\\ln 2}{\\lambda}$ et son espérance $\\frac{1}{\\lambda}$',
        'Simuler une loi exponentielle en Python par la méthode de la transformée inverse'
      ],
      agregIntro: 'Comment modéliser une durée de vie, une taille, un temps d’attente ou un instant d’arrivée qui peut prendre n’importe quelle valeur réelle dans un intervalle ? Les lois discrètes ne suffisent plus : la probabilité d’un réel isolé devient **nulle**, et c’est l’**aire sous une courbe de densité** (une intégrale !) qui mesure la probabilité d’un intervalle. La loi exponentielle $\\mathcal{E}(\\lambda)$ est l’exact pendant continu de la loi géométrique : elle modélise universellement la radioactivité, la fiabilité des composants électroniques et les files d’attente.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Variable aléatoire à densité sur un intervalle I',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Fonction de densité et loi à densité',
              content: 'Soit $I$ un intervalle de $\\mathbb{R}$ (par exemple $[a; b]$ ou $[0; +\\infty[$). Une fonction $f$ définie sur $I$ est une **fonction de densité de probabilité** sur $I$ si elle vérifie les **3 conditions** :\n1. $f$ est **continue** sur $I$ (ou continue par morceaux) ;\n2. $f$ est **positive** sur $I$ : $\\forall t \\in I,\\; f(t) \\ge 0$ ;\n3. L’**aire totale** sous sa courbe sur $I$ vaut $1$ :\n\n$$\n\\int_I f(t)\\,\\mathrm{d}t = 1 \\qquad \\left(\\text{pour } I = [0; +\\infty[,\\; \\lim_{A \\to +\\infty} \\int_0^A f(t)\\,\\mathrm{d}t = 1\\right).\n$$\n\nUne variable aléatoire $X$ à valeurs dans $I$ suit la **loi de densité $f$** si pour tout sous-intervalle $[c; d] \\subset I$ :\n\n$$\nP(c \\le X \\le d) = \\int_c^d f(t)\\,\\mathrm{d}t.\n$$\n\n**Conséquence fondamentale du continu** : pour tout réel $c \\in I$, $P(X = c) = \\int_c^c f(t)\\,\\mathrm{d}t = 0$. Dès lors, inégalités larges et strictes ont **exactement la même probabilité** :\n\n$$\nP(c \\le X \\le d) = P(c < X < d) = P(c \\le X < d) = P(c < X \\le d).\n$$\n\nLa **fonction de répartition** $F$ est définie par $F(x) = P(X \\le x) = \\int_{\\inf I}^x f(t)\\,\\mathrm{d}t$ (c’est une primitive croissante de $f$, allant de $0$ à $1$), et l’**espérance** vaut $E(X) = \\int_I t\\, f(t)\\,\\mathrm{d}t$ (lorsque cette intégrale converge).'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Vérifier une densité et calculer probabilités et espérance',
              statement: 'Soit $f(t) = k\\, t$ définie sur $[0; 2]$.\n1. Déterminer la constante $k$ pour que $f$ soit une densité de probabilité sur $[0; 2]$.\n2. Pour $X$ de densité $f$, calculer $P(0{,}5 \\le X < 1{,}5)$ et $E(X)$.',
              solution: '1. La fonction $f$ est polynomiale donc continue sur $[0; 2]$. Elle est positive sur $[0; 2]$ si et seulement si $k \\ge 0$. Calculons l’aire totale :\n\n$$\n\\int_0^2 k\\, t\\,\\mathrm{d}t = k \\left[\\frac{t^2}{2}\\right]_0^2 = 2k.\n$$\n\nAinsi $\\int_0^2 f(t)\\,\\mathrm{d}t = 1 \\iff 2k = 1 \\iff k = \\frac{1}{2}$ (qui est bien positif). Donc $f(t) = \\frac{t}{2}$.\n\n2. Par définition (l’inégalité stricte ne change rien en continu) :\n\n$$\nP(0{,}5 \\le X < 1{,}5) = \\int_{0{,}5}^{1{,}5} \\frac{t}{2}\\,\\mathrm{d}t = \\left[\\frac{t^2}{4}\\right]_{0{,}5}^{1{,}5} = \\frac{2{,}25 - 0{,}25}{4} = \\frac{2}{4} = 0{,}5.\n$$\n\nEspérance :\n\n$$\nE(X) = \\int_0^2 t \\cdot \\frac{t}{2}\\,\\mathrm{d}t = \\int_0^2 \\frac{t^2}{2}\\,\\mathrm{d}t = \\left[\\frac{t^3}{6}\\right]_0^2 = \\frac{8}{6} = \\frac{4}{3}.\n$$'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Loi uniforme continue sur [a ; b]',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Loi uniforme continue U([a, b])',
              badge: 'Exigible',
              content: 'Soient $a < b$ deux réels. La **loi uniforme sur $[a; b]$**, notée $X \\sim \\mathcal{U}([a; b])$, est la loi à densité constante :\n\n$$\n\\forall t \\in [a; b], \\quad f(t) = \\frac{1}{b - a}.\n$$\n\n1. **Probabilité d’un sous-intervalle $[c; d] \\subset [a; b]$** (proportionnelle à sa longueur) :\n\n$$\nP(c \\le X \\le d) = \\int_c^d \\frac{1}{b - a}\\,\\mathrm{d}t = \\frac{d - c}{b - a}.\n$$\n\n2. **Espérance et variance** :\n\n$$\nE(X) = \\frac{a + b}{2} \\qquad \\text{et} \\qquad V(X) = \\frac{(b - a)^2}{12}.\n$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Espérance de la loi uniforme sur [a ; b]',
              exigible: true,
              content: '$$\nE(X) = \\int_a^b t \\cdot \\frac{1}{b - a}\\,\\mathrm{d}t = \\frac{1}{b - a} \\left[\\frac{t^2}{2}\\right]_a^b = \\frac{b^2 - a^2}{2(b - a)} = \\frac{(b - a)(b + a)}{2(b - a)} = \\frac{a + b}{2}.\n$$'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Loi exponentielle E(λ) : absence de mémoire, demi-vie et espérance',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Loi exponentielle de paramètre λ > 0',
              content: 'Soit $\\lambda > 0$. On dit qu’une variable aléatoire $X$ à valeurs dans $[0; +\\infty[$ suit la **loi exponentielle de paramètre $\\lambda$**, notée $X \\sim \\mathcal{E}(\\lambda)$, si sa fonction de densité sur $[0; +\\infty[$ est :\n\n$$\nf(t) = \\lambda\\, e^{-\\lambda t}.\n$$\n\n**Vérification de la densité** : $f$ est continue et strictement positive sur $[0; +\\infty[$, et pour tout $A > 0$ :\n\n$$\n\\int_0^A \\lambda\\, e^{-\\lambda t}\\,\\mathrm{d}t = \\Big[-e^{-\\lambda t}\\Big]_0^A = 1 - e^{-\\lambda A} \\xrightarrow[A \\to +\\infty]{} 1 \\qquad (\\text{car } \\lambda > 0).\n$$'
            },
            {
              type: 'theorem',
              title: 'Théorème — Formules clés, absence de mémoire, demi-vie et espérance de E(λ)',
              badge: 'Exigible',
              content: 'Soit $X \\sim \\mathcal{E}(\\lambda)$ avec $\\lambda > 0$.\n\n1. **Probabilités et survie** : pour tous réels $0 \\le a \\le b$ et $t \\ge 0$,\n\n$$\nP(a \\le X \\le b) = e^{-\\lambda a} - e^{-\\lambda b}, \\qquad P(X \\le t) = 1 - e^{-\\lambda t}, \\qquad P(X > t) = e^{-\\lambda t}.\n$$\n\n2. **Propriété d’absence de mémoire (durée de vie sans vieillissement)** : pour tous réels $t \\ge 0$ et $h \\ge 0$,\n\n$$\nP_{X > t}(X > t + h) = P(X > h).\n$$\n\n3. **Demi-vie (médiane $t_{1/2}$)** : l’unique réel $t_{1/2} > 0$ tel que $P(X \\le t_{1/2}) = P(X > t_{1/2}) = \\frac{1}{2}$ vaut :\n\n$$\nt_{1/2} = \\frac{\\ln(2)}{\\lambda}.\n$$\n\n4. **Espérance** :\n\n$$\nE(X) = \\frac{1}{\\lambda} \\qquad \\left(\\text{et } V(X) = \\frac{1}{\\lambda^2}\\right).\n$$'
            },
            {
              type: 'proof',
              title: 'Démonstrations — Absence de mémoire, demi-vie et espérance E(X) = 1/λ par IPP',
              exigible: true,
              content: '**1. Absence de mémoire** : comme $P(X > t) = e^{-\\lambda t} > 0$ et $\\{X > t + h\\} \\subset \\{X > t\\}$ :\n\n$$\nP_{X > t}(X > t + h) = \\frac{P(X > t + h)}{P(X > t)} = \\frac{e^{-\\lambda(t + h)}}{e^{-\\lambda t}} = e^{-\\lambda h} = P(X > h).\n$$\n\n**2. Demi-vie** : $P(X > t_{1/2}) = \\frac{1}{2} \\iff e^{-\\lambda t_{1/2}} = \\frac{1}{2} \\iff -\\lambda t_{1/2} = -\\ln(2) \\iff t_{1/2} = \\frac{\\ln(2)}{\\lambda}$.\n\n**3. Espérance $E(X) = \\frac{1}{\\lambda}$** : par définition, $E(X) = \\lim_{A \\to +\\infty} \\int_0^A \\lambda\\, t\\, e^{-\\lambda t}\\,\\mathrm{d}t$. Calculons $I(A) = \\int_0^A t\\,(\\lambda e^{-\\lambda t})\\,\\mathrm{d}t$ par **intégration par parties** en posant $u(t) = t$ ($u\'(t) = 1$) et $v\'(t) = \\lambda e^{-\\lambda t}$ ($v(t) = -e^{-\\lambda t}$) :\n\n$$\n\\begin{aligned}\nI(A) &= \\Big[-t\\, e^{-\\lambda t}\\Big]_0^A - \\int_0^A (-e^{-\\lambda t})\\,\\mathrm{d}t = -A e^{-\\lambda A} + \\left[-\\frac{1}{\\lambda} e^{-\\lambda t}\\right]_0^A \\\\\n&= -A e^{-\\lambda A} - \\frac{1}{\\lambda} e^{-\\lambda A} + \\frac{1}{\\lambda}.\n\\end{aligned}\n$$\n\nLorsque $A \\to +\\infty$, $\\lambda A \\to +\\infty$, donc $e^{-\\lambda A} \\to 0$ et, par croissance comparée, $A e^{-\\lambda A} = \\frac{1}{\\lambda} (\\lambda A) e^{-\\lambda A} \\to 0$. On conclut :\n\n$$\nE(X) = \\lim_{A \\to +\\infty} I(A) = \\frac{1}{\\lambda}.\n$$'
            },
            {
              type: 'svg',
              title: 'Figure — Densité de la loi exponentielle E(λ), demi-vie t₁/₂ et aire P(X > t)',
              caption: 'La demi-vie t₁/₂ = ln(2)/λ partage exactement en deux l’aire totale (égale à 1) sous la courbe f(t) = λe⁻λᵗ.',
              svg: '<svg viewBox="0 0 400 205" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="205" fill="#F8FAFC" rx="8"/><line x1="35" y1="172" x2="378" y2="172" stroke="#64748B" stroke-width="1.3"/><line x1="50" y1="18" x2="50" y2="186" stroke="#64748B" stroke-width="1.3"/><path d="M 50 172 L 50 38 C 72 72, 95 98, 122 118 L 122 172 Z" fill="#DBEAFE" opacity="0.8"/><path d="M 122 172 L 122 118 C 175 148, 250 165, 365 170 L 365 172 Z" fill="#FEF3C7" opacity="0.85"/><path d="M 50 38 C 78 82, 118 122, 180 148 C 240 164, 305 169, 368 171" fill="none" stroke="#1D4ED8" stroke-width="2.5"/><line x1="122" y1="118" x2="122" y2="172" stroke="#B45309" stroke-width="1.6" stroke-dasharray="4,3"/><text x="42" y="42" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#1D4ED8" text-anchor="end">λ</text><text x="122" y="188" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#B45309" text-anchor="middle">t₁/₂ = ln(2)/λ</text><text x="86" y="148" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#1E3A8A" text-anchor="middle">0,5</text><text x="185" y="160" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#B45309" text-anchor="middle">0,5</text><text x="270" y="65" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#1D4ED8">f(t) = λ e⁻λᵗ</text></svg>'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Fiabilité d’un composant électronique sans vieillissement',
              statement: 'La durée de vie $T$ (en années) d’une diode LED suit une loi exponentielle $\\mathcal{E}(\\lambda)$ d’espérance $10$ ans.\n1. Déterminer $\\lambda$ et la demi-vie $t_{1/2}$ de cette diode.\n2. Calculer $P(T \\le 5)$ puis la probabilité que la diode fonctionne encore au moins $5$ ans sachant qu’elle a déjà fonctionné $8$ ans.',
              solution: '1. On a $E(T) = \\frac{1}{\\lambda} = 10$, donc **$\\lambda = \\frac{1}{10} = 0{,}1\\,\\text{an}^{-1}$**.\nLa demi-vie (durée au bout de laquelle $50\\,\\%$ des diodes sont encore en état de marche) vaut :\n\n$$\nt_{1/2} = \\frac{\\ln(2)}{0{,}1} = 10\\ln(2) \\approx 6{,}93 \\text{ ans.}\n$$\n\n*(Remarquez que la médiane $6{,}93$ ans est strictement inférieure à la moyenne $10$ ans, car la distribution est asymétrique avec une longue queue à droite.)*\n\n2. $P(T \\le 5) = 1 - e^{-0{,}1 \\times 5} = 1 - e^{-0{,}5} \\approx 0{,}3935$.\nPar la propriété d’**absence de mémoire** de $\\mathcal{E}(\\lambda)$ :\n\n$$\nP_{T > 8}(T > 8 + 5) = P(T > 5) = e^{-0{,}5} \\approx 0{,}6065.\n$$'
            },
            {
              type: 'code',
              lang: 'python',
              title: 'Simulation d’une loi exponentielle E(λ) par transformée inverse en Python',
              code: 'import math, random\n\ndef simuler_exponentielle(lam):\n    """Méthode de la transformée inverse : si U ~ U([0,1[), -ln(1-U)/lam ~ E(lam)."""\n    u = random.random()\n    return -math.log(1.0 - u) / lam\n\nlam = 0.1\nN = 100000\nech = [simuler_exponentielle(lam) for _ in range(N)]\nech_trie = sorted(ech)\nprint(f"Moyenne empirique : {sum(ech)/N:.3f} (théorique 1/λ = {1/lam:.3f})")\nprint(f"Médiane empirique : {ech_trie[N//2]:.3f} (théorique ln(2)/λ = {math.log(2)/lam:.3f})")',
              explanation: 'Preuve de l’algorithme : pour $U \\sim \\mathcal{U}([0; 1[)$ et $X = -\\frac{\\ln(1-U)}{\\lambda}$, on a $P(X > t) = P\\big(1 - U < e^{-\\lambda t}\\big) = P\\big(U > 1 - e^{-\\lambda t}\\big) = e^{-\\lambda t}$ : $X$ suit exactement $\\mathcal{E}(\\lambda)$ !'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Confondre λ avec la moyenne 1/λ ou la demi-vie',
              content: 'Si un énoncé indique « la durée de vie moyenne est $5$ heures », alors $E(X) = 5 \\implies \\lambda = \\frac{1}{5} = 0{,}2$, et **surtout pas** $\\lambda = 5$ ! Vérifiez toujours l’unité : si $t$ est en heures, $\\lambda$ s’exprime en $\\text{h}^{-1}$ pour que le produit $\\lambda t$ dans $e^{-\\lambda t}$ soit sans dimension.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — Unicité de la propriété sans mémoire et lien géométrique/exponentielle',
              content: 'Les lois exponentielles $\\mathcal{E}(\\lambda)$ sont les **seules** lois continues sur $[0; +\\infty[$ possédant la propriété d’absence de mémoire (l’équation fonctionnelle $S(t+h) = S(t)S(h)$ pour $S$ continue décroissante impose $S(t) = e^{-\\lambda t}$). Elles sont par ailleurs la limite continue des lois géométriques lorsque l’on subdivise le temps en pas $\\Delta t \\to 0$ avec probabilité de panne $p = \\lambda \\Delta t$ : $(1 - \\lambda \\Delta t)^{t/\\Delta t} \\to e^{-\\lambda t}$ !'
            }
          ]
        }
      ],
      summary: [
        'Densité $f$ sur $I$ : continue, $f \\ge 0$ et $\\int_I f(t)\\,\\mathrm{d}t = 1$. En continu, $P(X = c) = 0$ et $P(c \\le X \\le d) = \\int_c^d f(t)\\,\\mathrm{d}t$.',
        'Loi uniforme $\\mathcal{U}([a, b])$ : $f(t) = \\frac{1}{b-a}$, $P(c \\le X \\le d) = \\frac{d-c}{b-a}$, $E(X) = \\frac{a+b}{2}$.',
        'Loi exponentielle $\\mathcal{E}(\\lambda)$ ($\\lambda > 0$) : $f(t) = \\lambda e^{-\\lambda t}$ sur $[0; +\\infty[$, $P(X > t) = e^{-\\lambda t}$, $P(X \\le t) = 1 - e^{-\\lambda t}$.',
        'Propriétés exigibles de $\\mathcal{E}(\\lambda)$ : absence de mémoire $P_{X>t}(X > t+h) = P(X > h)$, demi-vie $t_{1/2} = \\frac{\\ln 2}{\\lambda}$, espérance $E(X) = \\frac{1}{\\lambda}$ (preuve par IPP).'
      ]
    },
    {
      id: 'comp-4',
      level: 'tle-comp',
      number: 4,
      title: 'Statistiques à deux variables',
      subtitle: 'Nuage de points, point moyen G(x̄, ȳ), droite de régression par moindres carrés, covariance, corrélation et ajustement par changement de variable (ln)',
      duration: '3h30 d’étude',
      prerequisites: [
        'Statistiques à une variable : moyenne, variance et écart-type (Seconde et Première)',
        'Forme canonique d’un trinôme du second degré',
        'Fonctions logarithme népérien et exponentielle'
      ],
      objectives: [
        'Représenter un nuage de points, calculer le point moyen $G(\\bar{x}, \\bar{y})$, les variances et la covariance $\\mathrm{Cov}(x, y)$',
        'Démontrer et appliquer les formules de la droite de régression par la méthode des moindres carrés ($a = \\mathrm{Cov}(x, y)/V(x)$, $b = \\bar{y} - a\\bar{x}$)',
        'Calculer et interpréter le coefficient de corrélation linéaire $r$ (et distinguer corrélation et causalité)',
        'Réaliser un ajustement non linéaire (exponentiel ou puissance) par changement de variable logarithmique et effectuer une prévision critique'
      ],
      agregIntro: 'La régression par moindres carrés, inventée par Legendre et Gauss au début du XIXe siècle pour déterminer l’orbite de l’astéroïde Cérès, est aujourd’hui le socle de toute la statistique appliquée, de l’économétrie et de l’apprentissage automatique (*Machine Learning*). Vous verrez dans ce cours que ses célèbres formules ne tombent pas du ciel : elles se démontrent rigoureusement par de simples identités algébriques niveau lycée !',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Nuage de points, point moyen et covariance',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Série double, point moyen, variances et covariance',
              content: 'On considère une **série statistique à deux variables quantitatives** $(x_1, y_1), (x_2, y_2), \\dots, (x_n, y_n)$ ($n \\ge 2$). Dans un repère orthogonal, l’ensemble des points $M_i(x_i; y_i)$ forme le **nuage de points**.\n\n- **Point moyen** $G(\\bar{x}; \\bar{y})$ :\n\n$$\n\\bar{x} = \\frac{1}{n} \\sum_{i=1}^{n} x_i \\qquad \\text{et} \\qquad \\bar{y} = \\frac{1}{n} \\sum_{i=1}^{n} y_i.\n$$\n\n- **Variances et écarts-types marginaux** :\n\n$$\nV(x) = \\frac{1}{n} \\sum_{i=1}^{n} (x_i - \\bar{x})^2 = \\frac{1}{n}\\sum_{i=1}^{n} x_i^2 - \\bar{x}^2, \\qquad \\sigma_x = \\sqrt{V(x)}\n$$\n\n(et formules analogues pour $V(y)$ et $\\sigma_y$).\n\n- **Covariance** de $x$ et $y$ :\n\n$$\n\\mathrm{Cov}(x, y) = \\frac{1}{n} \\sum_{i=1}^{n} (x_i - \\bar{x})(y_i - \\bar{y}).\n$$\n\n**Formule développée (König-Huygens)** :\n\n$$\n\\mathrm{Cov}(x, y) = \\left(\\frac{1}{n} \\sum_{i=1}^{n} x_i y_i\\right) - \\bar{x}\\,\\bar{y}.\n$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Formule de König-Huygens pour la covariance',
              exigible: false,
              content: 'En développant chaque terme du produit et en utilisant $\\sum_{i=1}^n x_i = n\\bar{x}$ et $\\sum_{i=1}^n y_i = n\\bar{y}$ :\n\n$$\n\\begin{aligned}\n\\mathrm{Cov}(x, y) &= \\frac{1}{n} \\sum_{i=1}^{n} (x_i y_i - x_i \\bar{y} - \\bar{x} y_i + \\bar{x}\\bar{y}) \\\\\n&= \\frac{1}{n}\\sum_{i=1}^{n} x_i y_i - \\bar{y}\\left(\\frac{1}{n}\\sum_{i=1}^{n} x_i\\right) - \\bar{x}\\left(\\frac{1}{n}\\sum_{i=1}^{n} y_i\\right) + \\bar{x}\\bar{y} \\\\\n&= \\frac{1}{n}\\sum_{i=1}^{n} x_i y_i - \\bar{x}\\bar{y} - \\bar{x}\\bar{y} + \\bar{x}\\bar{y} = \\frac{1}{n}\\sum_{i=1}^{n} x_i y_i - \\bar{x}\\bar{y}.\n\\end{aligned}\n$$'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Droite de régression par moindres carrés et corrélation linéaire',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Droite de régression de y en x par la méthode des moindres carrés',
              badge: 'Exigible',
              content: 'On suppose que les valeurs $x_i$ ne sont pas toutes égales ($V(x) > 0$). Parmi toutes les droites d’équation $y = ax + b$, il existe une **unique** droite qui minimise la **somme des carrés des résidus verticaux** :\n\n$$\nS(a, b) = \\sum_{i=1}^{n} \\big(y_i - (a x_i + b)\\big)^2.\n$$\n\nAppelée **droite de régression de $y$ en $x$** (ou droite d’ajustement par moindres carrés), elle passe par le **point moyen $G(\\bar{x}; \\bar{y})$** et ses coefficients sont donnés par :\n\n$$\na = \\frac{\\mathrm{Cov}(x, y)}{V(x)} \\qquad \\text{et} \\qquad b = \\bar{y} - a\\,\\bar{x}.\n$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Preuve algébrique complète des moindres carrés (sans dérivées partielles !)',
              exigible: true,
              content: 'Posons $c = b + a\\bar{x} - \\bar{y}$ (de sorte que $b = \\bar{y} - a\\bar{x} + c$ ; $c$ mesure l’écart vertical entre la droite et le point moyen $G$). Réécrivons chaque résidu en faisant apparaître les écarts centrés $X_i = x_i - \\bar{x}$ et $Y_i = y_i - \\bar{y}$ (qui vérifient $\\sum X_i = 0$ et $\\sum Y_i = 0$) :\n\n$$\ny_i - (a x_i + b) = (y_i - \\bar{y}) - a(x_i - \\bar{x}) - c = (Y_i - a X_i) - c.\n$$\n\nEn élevant au carré et en sommant de $i = 1$ à $n$, le double produit $-2c \\sum (Y_i - a X_i)$ est **identiquement nul** car $\\sum Y_i = 0$ et $\\sum X_i = 0$ ! Il reste :\n\n$$\nS(a, b) = \\sum_{i=1}^{n} (Y_i - a X_i)^2 + n\\, c^2.\n$$\n\n1. Pour tout $a$ fixé, comme $n c^2 \\ge 0$, $S(a, b)$ est minimal si et seulement si $c = 0$, soit **$b = \\bar{y} - a\\bar{x}$** (ce qui prouve que la droite optimale passe **obligatoirement** par $G(\\bar{x}; \\bar{y})$ !).\n2. Il reste alors à minimiser le trinôme du second degré en $a$ :\n\n$$\nP(a) = \\frac{1}{n} \\sum_{i=1}^{n} (Y_i - a X_i)^2 = V(x)\\, a^2 - 2\\,\\mathrm{Cov}(x, y)\\, a + V(y).\n$$\n\nComme $V(x) > 0$, ce trinôme atteint son minimum unique au sommet de la parabole :\n\n$$\na = -\\frac{-2\\,\\mathrm{Cov}(x, y)}{2\\, V(x)} = \\frac{\\mathrm{Cov}(x, y)}{V(x)}.\n$$'
            },
            {
              type: 'definition',
              title: 'Définition & Propriété — Coefficient de corrélation linéaire r et qualité d’ajustement',
              content: 'Lorsque $V(x) > 0$ et $V(y) > 0$, on appelle **coefficient de corrélation linéaire** de la série $(x, y)$ le nombre sans dimension :\n\n$$\nr = \\frac{\\mathrm{Cov}(x, y)}{\\sigma_x\\, \\sigma_y}.\n$$\n\n- **Encadrement** : on a toujours **$-1 \\le r \\le 1$** (preuve immédiate à partir de la démonstration ci-dessus : le minimum $P(a_{\\min}) = V(y) - \\frac{\\mathrm{Cov}(x, y)^2}{V(x)} \\ge 0$ donne $\\mathrm{Cov}(x, y)^2 \\le V(x)V(y)$, d’où $r^2 \\le 1$ !).\n- **Interprétation** : plus $|r|$ est proche de $1$ (soit $r^2$ proche de $1$, souvent appelé *coefficient de détermination*), plus les points du nuage sont alignés autour de la droite de régression. Si $|r| = 1$, tous les points sont **exactement alignés** ; le signe de $r$ est celui de la pente $a$ ($r > 0$ : variation dans le même sens ; $r < 0$ : sens contraires).'
            },
            {
              type: 'svg',
              title: 'Figure — Nuage de points, point moyen G, droite de régression et résidus verticaux',
              caption: 'La droite des moindres carrés passe exactement par G(x̄, ȳ) et minimise la somme des carrés des segments rouges verticaux eᵢ = yᵢ − (axᵢ + b).',
              svg: '<svg viewBox="0 0 390 210" xmlns="http://www.w3.org/2000/svg"><rect width="390" height="210" fill="#F8FAFC" rx="8"/><line x1="35" y1="180" x2="365" y2="180" stroke="#64748B" stroke-width="1.3"/><line x1="45" y1="18" x2="45" y2="190" stroke="#64748B" stroke-width="1.3"/><line x1="65" y1="162" x2="345" y2="38" stroke="#1D4ED8" stroke-width="2.4"/><line x1="95" y1="149" x2="95" y2="156" stroke="#DC2626" stroke-width="1.8"/><line x1="150" y1="124" x2="150" y2="140" stroke="#DC2626" stroke-width="1.8"/><line x1="205" y1="100" x2="205" y2="100" stroke="#DC2626" stroke-width="1.8"/><line x1="260" y1="76" x2="260" y2="92" stroke="#DC2626" stroke-width="1.8"/><line x1="315" y1="51" x2="315" y2="32" stroke="#DC2626" stroke-width="1.8"/><circle cx="95" cy="156" r="4" fill="#0F172A"/><circle cx="150" cy="140" r="4" fill="#0F172A"/><circle cx="205" cy="100" r="4" fill="#0F172A"/><circle cx="260" cy="92" r="4" fill="#0F172A"/><circle cx="315" cy="32" r="4" fill="#0F172A"/><circle cx="205" cy="100" r="6" fill="none" stroke="#B45309" stroke-width="2.2"/><text x="216" y="106" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#B45309">G(x̄, ȳ)</text><text x="255" y="28" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#1D4ED8">y = ax + b</text><text x="322" y="46" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#DC2626">résidu eᵢ</text></svg>'
            },
            {
              type: 'example',
              title: 'Exemple résolu 1 — Calcul complet à la main d’une droite de régression et de r',
              statement: 'On observe la série suivante de $5$ points : $x = (1; 2; 3; 4; 5)$ et $y = (2; 3; 5; 6; 9)$.\nDéterminer le point moyen $G$, la covariance, la droite de régression de $y$ en $x$ et le coefficient de corrélation linéaire $r$.',
              solution: '- **Point moyen** : $\\bar{x} = \\frac{1+2+3+4+5}{5} = 3$ et $\\bar{y} = \\frac{2+3+5+6+9}{5} = 5$, donc $G(3; 5)$.\n- **Écarts centrés** : $x_i - \\bar{x} = (-2; -1; 0; 1; 2)$ et $y_i - \\bar{y} = (-3; -2; 0; 1; 4)$.\n- **Variances et covariance** :\n\n$$\nV(x) = \\frac{4 + 1 + 0 + 1 + 4}{5} = 2, \\qquad V(y) = \\frac{9 + 4 + 0 + 1 + 16}{5} = 6,\n$$\n\n$$\n\\mathrm{Cov}(x, y) = \\frac{(-2)(-3) + (-1)(-2) + 0 + 1(1) + 2(4)}{5} = \\frac{17}{5} = 3{,}4.\n$$\n\n- **Droite de régression** :\n\n$$\na = \\frac{\\mathrm{Cov}(x, y)}{V(x)} = \\frac{3{,}4}{2} = 1{,}7, \\qquad b = \\bar{y} - a\\bar{x} = 5 - 1{,}7 \\times 3 = -0{,}1 \\implies y = 1{,}7 x - 0{,}1.\n$$\n\n- **Coefficient de corrélation** :\n\n$$\nr = \\frac{3{,}4}{\\sqrt{2}\\sqrt{6}} = \\frac{3{,}4}{\\sqrt{12}} \\approx 0{,}9815 \\qquad (r^2 \\approx 0{,}9633).\n$$\n\nComme $r \\approx 0{,}982$ est très proche de $1$, l’ajustement affine est d’excellente qualité.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Ajustements non linéaires par changement de variable (ln)',
          blocks: [
            {
              type: 'method',
              title: 'Méthode — Linéariser un nuage exponentiel ou puissance avec le logarithme',
              steps: [
                '**Ajustement exponentiel ($y = C\\, e^{\\alpha x}$ ou $y = C\\, k^x$ avec $y_i > 0$)** : on applique $\\ln$ aux ordonnées en posant **$z_i = \\ln(y_i)$**. L’équation devient affine en $(x, z)$ : $z = \\alpha x + \\beta$ avec $\\beta = \\ln(C)$ !',
                'On détermine la droite de régression de $z$ en $x$ : $z = a x + b$.',
                '**Retour à la variable initiale $y$** : $y = e^{ax + b} = e^b \\cdot e^{ax} = C\\, k^x$ où $C = e^b$ et $k = e^a$.',
                '**Ajustement puissance ($y = C\\, x^\\alpha$ avec $x_i > 0, y_i > 0$)** : on applique un double logarithme $X_i = \\ln(x_i)$ et $Z_i = \\ln(y_i)$, ce qui donne la relation affine $Z = \\alpha X + \\ln(C)$, d’où $y = e^b x^a$.'
              ]
            },
            {
              type: 'example',
              title: 'Exemple résolu 2 — Ajustement exponentiel par changement de variable z = ln(y)',
              statement: 'Le nombre de bactéries (en milliers) d’une culture aux instants $x = 0, 1, 2, 3$ heures vaut respectivement $y = 10; 15; 23; 34$.\nRéaliser un ajustement exponentiel via $z_i = \\ln(y_i)$, puis estimer la population à $x = 5$ heures.',
              solution: 'Calculons les valeurs $z_i = \\ln(y_i)$ (arrondies à $10^{-4}$) :\n\n$$\n\\begin{array}{|c|c|c|c|c|}\n\\hline\nx_i & 0 & 1 & 2 & 3 \\\\\n\\hline\ny_i & 10 & 15 & 23 & 34 \\\\\n\\hline\nz_i = \\ln(y_i) & 2{,}3026 & 2{,}7081 & 3{,}1355 & 3{,}5264 \\\\\n\\hline\n\\end{array}\n$$\n\nLa série $(x_i, z_i)$ a pour paramètres $\\bar{x} = 1{,}5$, $\\bar{z} \\approx 2{,}9181$, $V(x) = 1{,}25$ et $\\mathrm{Cov}(x, z) \\approx 0{,}5123$, d’où la droite de régression de $z$ en $x$ :\n\n$$\na = \\frac{\\mathrm{Cov}(x, z)}{V(x)} \\approx 0{,}4099, \\qquad b = \\bar{z} - a\\bar{x} \\approx 2{,}3033 \\qquad (r \\approx 0{,}9999 !).\n$$\n\nEn repassant à $y = e^z$ :\n\n$$\ny(x) = e^{0{,}4099 x + 2{,}3033} = e^{2{,}3033}\\, e^{0{,}4099 x} \\approx 10{,}01\\, e^{0{,}4099 x} \\approx 10{,}01 \\times 1{,}5066^x.\n$$\n\n**Prévision à $x = 5$ heures** : $y(5) \\approx 10{,}01 \\times e^{0{,}4099 \\times 5} \\approx 77{,}7$ milliers de bactéries *(en gardant à l’esprit qu’une extrapolation suppose que le modèle exponentiel reste valide sans saturation !)*.'
            },
            {
              type: 'code',
              lang: 'python',
              title: 'Régression linéaire et ajustement exponentiel from scratch en Python',
              code: 'import math\n\ndef regression_lineaire(xs, ys):\n    n = len(xs)\n    xm, ym = sum(xs) / n, sum(ys) / n\n    vx = sum((x - xm)**2 for x in xs) / n\n    vy = sum((y - ym)**2 for y in ys) / n\n    cov = sum((x - xm) * (y - ym) for x, y in zip(xs, ys)) / n\n    a = cov / vx\n    b = ym - a * xm\n    r = cov / math.sqrt(vx * vy)\n    return a, b, r\n\nxs = [0, 1, 2, 3]\nys = [10, 15, 23, 34]\na_lin, b_lin, r_lin = regression_lineaire(xs, ys)\na_exp, b_exp, r_exp = regression_lineaire(xs, [math.log(y) for y in ys])\nprint(f"Modèle affine      : y = {a_lin:.3f}x + {b_lin:.3f} (r² = {r_lin**2:.5f})")\nprint(f"Modèle exponentiel : y = {math.exp(b_exp):.2f} * exp({a_exp:.4f}x) (r² = {r_exp**2:.5f})")',
              explanation: 'Comparer $r^2$ entre le nuage brut $(x, y)$ et le nuage transformé $(x, \\ln y)$ confirme objectivement la supériorité de l’ajustement exponentiel ($r^2 \\approx 0{,}9997$ contre $0{,}973$).'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Corrélation ≠ causalité et pièges de régression',
              content: '1. **Corrélation n’est PAS causalité** : deux variables peuvent afficher $r = 0{,}99$ parce qu’une troisième variable cachée (facteur de confusion) les fait évoluer toutes les deux, ou par simple coïncidence temporelle.\n2. **Asymétrie des deux droites de régression** : la droite de régression de $y$ en $x$ ($y = ax + b$, qui minimise les résidus *verticaux*) n’est **pas** la même que celle de $x$ en $y$ ($x = a\'y + b\'$, qui minimise les résidus *horizontaux*) ! En effet $a \\cdot a\' = r^2$, donc elles ne coïncident que si $|r| = 1$.\n3. **Prudence sur l’extrapolation** : un ajustement fiable sur $[0; 3]$ peut devenir absurde loin du domaine observé.\n4. **Oublier de revenir à $y = e^z$** après un ajustement sur $z = \\ln(y)$ !'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — Géométrie euclidienne des moindres carrés et décomposition de la variance',
              content: 'Dans l’enseignement supérieur, les vecteurs centrés $X = (x_1-\\bar{x}, \\dots, x_n-\\bar{x})$ et $Y = (y_1-\\bar{y}, \\dots, y_n-\\bar{y})$ vivent dans l’espace euclidien $\\mathbb{R}^n$. La covariance n’est autre que leur **produit scalaire** (divisé par $n$), le coefficient $r = \\cos(\\theta)$ est exactement le **cosinus de l’angle** entre $X$ et $Y$ (d’où $|r| \\le 1$ par l’inégalité de Cauchy-Schwarz !), et le vecteur des valeurs ajustées $\\widehat{Y} = a X$ est le **projeté orthogonal** de $Y$ sur la droite dirigée par $X$ !\n\nLe théorème de Pythagore donne alors la décomposition fondamentale de la variance : $V(y) = V(\\hat{y}) + V(e)$, où $r^2 = \\frac{V(\\hat{y})}{V(y)}$ représente exactement la **part de variance expliquée** par le modèle linéaire.'
            }
          ]
        }
      ],
      summary: [
        'Point moyen $G(\\bar{x}; \\bar{y})$ et covariance $\\mathrm{Cov}(x, y) = \\frac{1}{n}\\sum(x_i - \\bar{x})(y_i - \\bar{y}) = \\frac{1}{n}\\sum x_i y_i - \\bar{x}\\bar{y}$.',
        'Droite de régression de $y$ en $x$ par moindres carrés (preuve algébrique exigible) : passe par $G(\\bar{x}; \\bar{y})$, $a = \\frac{\\mathrm{Cov}(x, y)}{V(x)}$ et $b = \\bar{y} - a\\bar{x}$.',
        'Coefficient de corrélation $r = \\frac{\\mathrm{Cov}(x, y)}{\\sigma_x \\sigma_y} \\in [-1; 1]$ : mesure la force de la liaison **linéaire** (jamais une preuve de causalité !).',
        'Ajustement exponentiel : poser $z = \\ln(y)$, ajuster $z = ax + b$, puis revenir impérativement à $y = e^b\\, e^{ax}$.'
      ]
    }
  );
})();
