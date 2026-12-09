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
    // TERMINALE SPÉCIALITÉ — PARTIE B (tle-7 à tle-13) : 25 nouveaux exercices
    // =========================================================================

    // -------------------------------------------------------------------------
    // tle-7 : Fonctions trigonométriques (sin et cos) — 3 exercices
    // -------------------------------------------------------------------------
    {
      id: 'ex-tle-7-2',
      level: 'tle-spe',
      chapterId: 'tle-7',
      title: 'Dérivation de fonctions trigonométriques composées et tangente',
      difficulty: 1,
      duration: '15 min',
      tags: ['Trigonométrie', 'Dérivation composée', 'Tangente', 'Variations'],
      statement:
        'On considère trois fonctions trigonométriques définies sur $\\mathbb{R}$ :\n' +
        '$$\n' +
        'f(x) = \\sin\\!\\left(3x - \\frac{\\pi}{4}\\right), \\qquad g(x) = \\cos^2(x), \\qquad h(x) = \\frac{\\sin(x)}{2 + \\cos(x)}.\n' +
        '$$\n\n' +
        '1. Justifier que $f$ est dérivable sur $\\mathbb{R}$, calculer $f\'(x)$, puis déterminer l’équation réduite de la tangente $\\mathcal{T}$ à la courbe $\\mathcal{C}_f$ au point d’abscisse $x_0 = \\dfrac{\\pi}{12}$.\n\n' +
        '2. Calculer $g\'(x)$ pour tout $x \\in \\mathbb{R}$, l’exprimer à l’aide de $\\sin(2x)$, puis calculer la valeur exacte de $g\'\\!\\left(\\dfrac{\\pi}{6}\\right)$.\n\n' +
        '3. Justifier soigneusement que $h$ est bien définie et dérivable sur $\\mathbb{R}$, démontrer que pour tout $x \\in \\mathbb{R}$ :\n' +
        '$$\n' +
        'h\'(x) = \\frac{2\\cos(x) + 1}{(2 + \\cos(x))^2},\n' +
        '$$\n' +
        'puis étudier le signe de $h\'(x)$ et les variations de $h$ sur l’intervalle $[0\\,;\\, \\pi]$.',
      hints: [
        'Rappelez les dérivées composées : $\\big(\\sin(u)\\big)\' = u\'\\cos(u)$ et $(u^2)\' = 2u\'u$. N’oubliez jamais le signe moins dans $(\\cos x)\' = -\\sin x$ !',
        'Pour $h\'(x)$, appliquez la dérivée d’un quotient $\\left(\\dfrac{u}{v}\\right)\' = \\dfrac{u\'v - uv\'}{v^2}$, développez le numérateur et utilisez l’identité pythagoricienne $\\cos^2(x) + \\sin^2(x) = 1$.'
      ],
      solution:
        '**1. Dérivée de $f$ et équation de la tangente en $x_0 = \\dfrac{\\pi}{12}$**\n\n' +
        'La fonction affine $u(x) = 3x - \\dfrac{\\pi}{4}$ est dérivable sur $\\mathbb{R}$ avec $u\'(x) = 3$, et $\\sin$ est dérivable sur $\\mathbb{R}$ de dérivée $\\cos$. Par composition, $f = \\sin \\circ u$ est dérivable sur $\\mathbb{R}$ et :\n' +
        '$$\n' +
        '\\forall x \\in \\mathbb{R}, \\quad f\'(x) = 3\\cos\\!\\left(3x - \\frac{\\pi}{4}\\right).\n' +
        '$$\n' +
        'En $x_0 = \\dfrac{\\pi}{12}$, on a $3x_0 - \\dfrac{\\pi}{4} = \\dfrac{\\pi}{4} - \\dfrac{\\pi}{4} = 0$, donc :\n' +
        '- $f\\!\\left(\\dfrac{\\pi}{12}\\right) = \\sin(0) = 0$ ;\n' +
        '- $f\'\\!\\left(\\dfrac{\\pi}{12}\\right) = 3\\cos(0) = 3$.\n\n' +
        'L’équation réduite de la tangente $\\mathcal{T}$ en $x_0 = \\dfrac{\\pi}{12}$ est donc :\n' +
        '$$\n' +
        'y = f\'\\!\\left(\\frac{\\pi}{12}\\right)\\left(x - \\frac{\\pi}{12}\\right) + f\\!\\left(\\frac{\\pi}{12}\\right) = 3\\left(x - \\frac{\\pi}{12}\\right) = 3x - \\frac{\\pi}{4}.\n' +
        '$$\n\n' +
        '**2. Dérivée de $g(x) = \\cos^2(x)$**\n\n' +
        'Posons $u(x) = \\cos(x)$, dérivable sur $\\mathbb{R}$ avec $u\'(x) = -\\sin(x)$. Alors $g = u^2$ est dérivable sur $\\mathbb{R}$ et :\n' +
        '$$\n' +
        'g\'(x) = 2u\'(x)u(x) = 2(-\\sin(x))\\cos(x) = -2\\sin(x)\\cos(x) = -\\sin(2x).\n' +
        '$$\n' +
        'En $x = \\dfrac{\\pi}{6}$, on obtient la valeur exacte :\n' +
        '$$\n' +
        'g\'\\!\\left(\\frac{\\pi}{6}\\right) = -\\sin\\!\\left(\\frac{\\pi}{3}\\right) = -\\frac{\\sqrt{3}}{2}.\n' +
        '$$\n\n' +
        '**3. Étude de $h(x) = \\dfrac{\\sin(x)}{2 + \\cos(x)}$ sur $[0\\,;\\, \\pi]$**\n\n' +
        '- *Domaine et dérivabilité :* pour tout $x \\in \\mathbb{R}$, $-1 \\le \\cos(x) \\le 1$, donc $2 + \\cos(x) \\ge 1 > 0$. Le dénominateur ne s’annule jamais : comme quotient de deux fonctions dérivables sur $\\mathbb{R}$ à dénominateur non nul, $h$ est dérivable sur $\\mathbb{R}$.\n' +
        '- *Calcul de $h\'(x)$ :* pour tout $x \\in \\mathbb{R}$,\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'h\'(x) &= \\frac{\\cos(x)(2 + \\cos(x)) - \\sin(x)(-\\sin(x))}{(2 + \\cos(x))^2} \\\\\n' +
        '&= \\frac{2\\cos(x) + \\cos^2(x) + \\sin^2(x)}{(2 + \\cos(x))^2} = \\frac{2\\cos(x) + 1}{(2 + \\cos(x))^2}.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '- *Signe de $h\'(x)$ et variations sur $[0\\,;\\, \\pi]$ :* le dénominateur $(2 + \\cos(x))^2$ étant strictement positif, $h\'(x)$ a le même signe que $2\\cos(x) + 1$. Or sur $[0\\,;\\, \\pi]$, la fonction $\\cos$ est strictement décroissante et :\n' +
        '$$\n' +
        '2\\cos(x) + 1 \\ge 0 \\iff \\cos(x) \\ge -\\frac{1}{2} = \\cos\\!\\left(\\frac{2\\pi}{3}\\right) \\iff x \\in \\left[0\\,;\\, \\frac{2\\pi}{3}\\right].\n' +
        '$$\n' +
        '  - Sur $\\left[0\\,;\\, \\dfrac{2\\pi}{3}\\right]$, $h\'(x) \\ge 0$ : **$h$ est strictement croissante**, de $h(0) = 0$ jusqu’au maximum $h\\!\\left(\\dfrac{2\\pi}{3}\\right) = \\dfrac{\\sqrt{3}/2}{2 - 1/2} = \\dfrac{\\sqrt{3}}{3}$.\n' +
        '  - Sur $\\left[\\dfrac{2\\pi}{3}\\,;\\, \\pi\\right]$, $h\'(x) \\le 0$ : **$h$ est strictement décroissante**, de $\\dfrac{\\sqrt{3}}{3}$ à $h(\\pi) = 0$.',
      agregNote:
        'Sur la question 1, observez la cohérence géométrique : autour de $u = 0$, $\\sin(u) \\approx u$, donc autour de $x_0 = \\frac{\\pi}{12}$, $\\sin(3x - \\frac{\\pi}{4}) \\approx 3x - \\frac{\\pi}{4}$, qui est précisément l’équation de la tangente trouvée ! Et pour $g$, remarquer que $\\cos^2(x) = \\frac{1 + \\cos(2x)}{2}$ redonne instantanément $g\'(x) = -\\sin(2x)$.'
    },
    {
      id: 'ex-tle-7-3',
      level: 'tle-spe',
      chapterId: 'tle-7',
      title: 'Étude complète de $f(x) = x - 2\\sin(x)$ sur $[0\\,;\\, \\pi]$ : variations et TVI',
      difficulty: 2,
      duration: '20 min',
      tags: ['Trigonométrie', 'Variations', 'TVI', 'Parité'],
      statement:
        'On considère la fonction $f$ définie sur $\\mathbb{R}$ par :\n' +
        '$$\n' +
        'f(x) = x - 2\\sin(x).\n' +
        '$$\n\n' +
        '1. Étudier la parité de $f$ sur $\\mathbb{R}$ et en déduire une propriété géométrique de sa courbe représentative $\\mathcal{C}_f$.\n\n' +
        '2. Étudier les variations de $f$ sur l’intervalle $[0\\,;\\, \\pi]$ et dresser son tableau de variations complet en indiquant les valeurs exactes aux bornes et à l’extremum.\n\n' +
        '3. Démontrer que l’équation $f(x) = 0$ admet une unique solution non nulle $\\alpha$ dans l’intervalle $]0\\,;\\, \\pi]$, puis déterminer un encadrement de $\\alpha$ d’amplitude $10^{-2}$.\n\n' +
        '4. En déduire le nombre exact de solutions de l’équation $x = 2\\sin(x)$ sur l’ensemble $\\mathbb{R}$ tout entier.',
      hints: [
        'La dérivée vaut $f\'(x) = 1 - 2\\cos(x)$. Sur $[0\\,;\\, \\pi]$, résolvez $\\cos(x) = \\dfrac{1}{2}$ et utilisez la décroissance de la fonction cosinus sur $[0\\,;\\, \\pi]$.',
        'Pour la question 4, exploitez d’abord l’imparité de $f$ pour traiter $[-\\pi\\,;\\, 0[$, puis montrez que pour tout $x > \\pi$, on a $x - 2\\sin(x) \\ge x - 2 > \\pi - 2 > 0$ !'
      ],
      solution:
        '**1. Parité de $f$**\n\n' +
        'L’ensemble de définition $\\mathbb{R}$ est symétrique par rapport à $0$. Pour tout $x \\in \\mathbb{R}$, la fonction sinus étant impaire :\n' +
        '$$\n' +
        'f(-x) = -x - 2\\sin(-x) = -x + 2\\sin(x) = -(x - 2\\sin(x)) = -f(x).\n' +
        '$$\n' +
        'La fonction $f$ est donc **impaire** : sa courbe $\\mathcal{C}_f$ est symétrique par rapport à l’origine $O$ du repère.\n\n' +
        '**2. Variations de $f$ sur $[0\\,;\\, \\pi]$**\n\n' +
        '$f$ est dérivable sur $\\mathbb{R}$ comme somme de fonctions dérivables, et pour tout $x \\in [0\\,;\\, \\pi]$ :\n' +
        '$$\n' +
        'f\'(x) = 1 - 2\\cos(x).\n' +
        '$$\n' +
        'Sur $[0\\,;\\, \\pi]$, $\\cos$ est strictement décroissante de $1$ à $-1$ :\n' +
        '$$\n' +
        'f\'(x) \\ge 0 \\iff \\cos(x) \\le \\frac{1}{2} = \\cos\\!\\left(\\frac{\\pi}{3}\\right) \\iff x \\in \\left[\\frac{\\pi}{3}\\,;\\, \\pi\\right].\n' +
        '$$\n' +
        'Calculons les valeurs remarquables :\n' +
        '- $f(0) = 0 - 2\\sin(0) = 0$ ;\n' +
        '- $f\\!\\left(\\dfrac{\\pi}{3}\\right) = \\dfrac{\\pi}{3} - 2\\sin\\!\\left(\\dfrac{\\pi}{3}\\right) = \\dfrac{\\pi}{3} - \\sqrt{3} \\approx 1{,}047 - 1{,}732 = -0{,}685 < 0$ ;\n' +
        '- $f(\\pi) = \\pi - 2\\sin(\\pi) = \\pi > 0$.\n\n' +
        'Ainsi, **$f$ est strictement décroissante sur $\\left[0\\,;\\, \\dfrac{\\pi}{3}\\right]$** (de $0$ à $\\dfrac{\\pi}{3} - \\sqrt{3} < 0$) puis **strictement croissante sur $\\left[\\dfrac{\\pi}{3}\\,;\\, \\pi\\right]$** (de $\\dfrac{\\pi}{3} - \\sqrt{3}$ à $\\pi$).\n\n' +
        '**3. Existence, unicité et encadrement de $\\alpha$ sur $]0\\,;\\, \\pi]$**\n\n' +
        '- Sur $\\left]0\\,;\\, \\dfrac{\\pi}{3}\\right]$, $f$ est strictement décroissante avec $f(0) = 0$, donc pour tout $x \\in \\left]0\\,;\\, \\dfrac{\\pi}{3}\\right]$, $f(x) < f(0) = 0$ : l’équation $f(x) = 0$ n’admet **aucune solution** sur cet intervalle.\n' +
        '- Sur $\\left[\\dfrac{\\pi}{3}\\,;\\, \\pi\\right]$ :\n' +
        '  1. $f$ est **continue** (car dérivable) ;\n' +
        '  2. $f$ est **strictement croissante** ;\n' +
        '  3. $0$ est strictement compris entre $f\\!\\left(\\dfrac{\\pi}{3}\\right) = \\dfrac{\\pi}{3} - \\sqrt{3} < 0$ et $f(\\pi) = \\pi > 0$.\n' +
        '  D’après le **corollaire du théorème des valeurs intermédiaires**, l’équation $f(x) = 0$ admet une **unique solution $\\alpha$** dans $\\left[\\dfrac{\\pi}{3}\\,;\\, \\pi\\right]$, et donc une unique solution dans $]0\\,;\\, \\pi]$.\n' +
        '- *Encadrement à $10^{-2}$ près (calculatrice en radians) :*\n' +
        '  $f(1{,}89) = 1{,}89 - 2\\sin(1{,}89) \\approx -0{,}0090 < 0$ et $f(1{,}90) = 1{,}90 - 2\\sin(1{,}90) \\approx +0{,}0074 > 0$.\n' +
        '  Comme $f$ est strictement croissante sur $\\left[\\dfrac{\\pi}{3}\\,;\\, \\pi\\right]$, on conclut : **$1{,}89 < \\alpha < 1{,}90$** (en fait $\\alpha \\approx 1{,}8955$).\n\n' +
        '**4. Nombre total de solutions de $x = 2\\sin(x)$ sur $\\mathbb{R}$**\n\n' +
        'L’équation $x = 2\\sin(x)$ équivaut à $f(x) = 0$.\n' +
        '- Pour tout $x > \\pi$, comme $\\sin(x) \\le 1$, on a $f(x) = x - 2\\sin(x) > \\pi - 2 > 1 > 0$ : aucune solution sur $]\\pi\\,;\\, +\\infty[$.\n' +
        '- Sur $[0\\,;\\, +\\infty[$, les solutions sont donc exactement $0$ et $\\alpha$.\n' +
        '- Par imparité de $f$, $f(-x) = 0 \\iff f(x) = 0$, donc sur $]-\\infty\\,;\\, 0[$, l’unique solution est $-\\alpha$.\n\n' +
        'Conclusion : l’équation $x = 2\\sin(x)$ admet exactement **$3$ solutions réelles** : **$-\\alpha$, $0$ et $\\alpha$**.',
      agregNote:
        'Un piège fréquent le jour du Bac consiste à oublier de basculer la calculatrice en mode **radians** lors du balayage de $\\alpha$ ! Vérifiez toujours mentalement que $\\alpha$ doit se trouver au-delà de $\\frac{\\pi}{2} \\approx 1{,}57$ car $f(\\frac{\\pi}{2}) = \\frac{\\pi}{2} - 2 \\approx -0{,}43 < 0$.'
    },
    {
      id: 'ex-tle-7-4',
      level: 'tle-spe',
      chapterId: 'tle-7',
      title: 'Limite remarquable $\\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}$ et encadrements fins de $\\sin x$ (Défi Majorant)',
      difficulty: 4,
      duration: '25 min',
      tags: ['Limites trigonométriques', 'Encadrements', 'Dérivées successives', 'Défi Majorant'],
      statement:
        'On rappelle la formule de duplication $\\cos(2a) = 1 - 2\\sin^2(a)$ (valable pour tout $a \\in \\mathbb{R}$) et la limite remarquable $\\displaystyle \\lim_{u \\to 0} \\frac{\\sin(u)}{u} = 1$.\n\n' +
        '1. Démontrer que pour tout $x \\in \\mathbb{R}^*$,\n' +
        '$$\n' +
        '\\frac{1 - \\cos(x)}{x^2} = \\frac{1}{2}\\left(\\frac{\\sin(x/2)}{x/2}\\right)^2,\n' +
        '$$\n' +
        'puis en déduire que $\\displaystyle \\lim_{x \\to 0} \\frac{1 - \\cos(x)}{x^2} = \\frac{1}{2}$.\n\n' +
        '2. **Encadrements polynomiaux par dérivations successives.** En étudiant les variations de fonctions auxiliaires bien choisies sur $[0\\,;\\, +\\infty[$, démontrer successivement que pour tout $x \\ge 0$ :\n' +
        '- a) $\\sin(x) \\le x$ ;\n' +
        '- b) $1 - \\dfrac{x^2}{2} \\le \\cos(x) \\le 1$ ;\n' +
        '- c) $x - \\dfrac{x^3}{6} \\le \\sin(x) \\le x$ ;\n' +
        '- d) $1 - \\dfrac{x^2}{2} \\le \\cos(x) \\le 1 - \\dfrac{x^2}{2} + \\dfrac{x^4}{24}$.\n\n' +
        '3. Retrouver la limite $\\displaystyle \\lim_{x \\to 0} \\frac{1 - \\cos(x)}{x^2} = \\frac{1}{2}$ uniquement à l’aide de l’encadrement 2.d) et du théorème des gendarmes, puis en déduire $\\displaystyle \\lim_{x \\to 0} \\frac{\\sin(x) - x}{x^2}$.',
      hints: [
        'À la question 2, chaque inégalité se démontre en posant la différence (par exemple $\\varphi_1(x) = x - \\sin(x)$, $\\varphi_2(x) = \\cos(x) - 1 + \\dfrac{x^2}{2}$, $\\varphi_3(x) = \\sin(x) - x + \\dfrac{x^3}{6}$, $\\varphi_4(x) = 1 - \\dfrac{x^2}{2} + \\dfrac{x^4}{24} - \\cos(x)$) : sa dérivée est exactement la fonction précédente !',
        'Pour conclure à la question 3 lorsque $x < 0$, pensez à la **parité** de la fonction $x \\mapsto \\dfrac{1 - \\cos(x)}{x^2}$ et à l’**imparité** de $x \\mapsto \\sin(x) - x$ !'
      ],
      solution:
        '**1. Limite remarquable via la formule de duplication**\n\n' +
        'En appliquant $\\cos(2a) = 1 - 2\\sin^2(a)$ avec $a = \\dfrac{x}{2}$, on obtient $1 - \\cos(x) = 2\\sin^2\\!\\left(\\dfrac{x}{2}\\right)$. Pour tout $x \\neq 0$ :\n' +
        '$$\n' +
        '\\frac{1 - \\cos(x)}{x^2} = \\frac{2\\sin^2(x/2)}{4(x/2)^2} = \\frac{1}{2}\\left(\\frac{\\sin(x/2)}{x/2}\\right)^2.\n' +
        '$$\n' +
        'Posons $u = \\dfrac{x}{2}$ : lorsque $x \\to 0$, $u \\to 0$ et $\\dfrac{\\sin(u)}{u} \\to 1$. Par composition et produit :\n' +
        '$$\n' +
        '\\lim_{x \\to 0} \\frac{1 - \\cos(x)}{x^2} = \\frac{1}{2} \\times 1^2 = \\frac{1}{2}.\n' +
        '$$\n\n' +
        '**2. Cascade d’encadrements sur $[0\\,;\\, +\\infty[$**\n\n' +
        'Toutes les fonctions auxiliaires ci-dessous sont dérivables sur $[0\\,;\\, +\\infty[$ et s’annulent en $0$.\n' +
        '- **a)** Posons $\\varphi_1(x) = x - \\sin(x)$. Pour tout $x \\ge 0$, $\\varphi_1\'(x) = 1 - \\cos(x) \\ge 0$ (car $\\cos(x) \\le 1$). Donc $\\varphi_1$ est croissante sur $[0\\,;\\, +\\infty[$, d’où $\\varphi_1(x) \\ge \\varphi_1(0) = 0$, soit **$\\sin(x) \\le x$**.\n' +
        '- **b)** On sait déjà que $\\cos(x) \\le 1$. Posons $\\varphi_2(x) = \\cos(x) - 1 + \\dfrac{x^2}{2}$. Alors :\n' +
        '$$\n' +
        '\\varphi_2\'(x) = -\\sin(x) + x = \\varphi_1(x) \\ge 0.\n' +
        '$$\n' +
        'Donc $\\varphi_2$ est croissante sur $[0\\,;\\, +\\infty[$, d’où $\\varphi_2(x) \\ge \\varphi_2(0) = 0$, soit **$1 - \\dfrac{x^2}{2} \\le \\cos(x) \\le 1$**.\n' +
        '- **c)** Posons $\\varphi_3(x) = \\sin(x) - x + \\dfrac{x^3}{6}$. Alors :\n' +
        '$$\n' +
        '\\varphi_3\'(x) = \\cos(x) - 1 + \\frac{x^2}{2} = \\varphi_2(x) \\ge 0.\n' +
        '$$\n' +
        'Donc $\\varphi_3$ est croissante sur $[0\\,;\\, +\\infty[$, d’où $\\varphi_3(x) \\ge \\varphi_3(0) = 0$, soit **$x - \\dfrac{x^3}{6} \\le \\sin(x) \\le x$**.\n' +
        '- **d)** Posons $\\varphi_4(x) = 1 - \\dfrac{x^2}{2} + \\dfrac{x^4}{24} - \\cos(x)$. Alors :\n' +
        '$$\n' +
        '\\varphi_4\'(x) = -x + \\frac{x^3}{6} + \\sin(x) = \\varphi_3(x) \\ge 0.\n' +
        '$$\n' +
        'Donc $\\varphi_4$ est croissante sur $[0\\,;\\, +\\infty[$, d’où $\\varphi_4(x) \\ge \\varphi_4(0) = 0$, ce qui donne l’encadrement complet :\n' +
        '$$\n' +
        '\\forall x \\ge 0, \\qquad 1 - \\frac{x^2}{2} \\le \\cos(x) \\le 1 - \\frac{x^2}{2} + \\frac{x^4}{24}.\n' +
        '$$\n\n' +
        '**3. Retour aux limites par le théorème des gendarmes**\n\n' +
        '- De 2.d), comme les fonctions $x \\mapsto \\cos(x)$ et $x \\mapsto 1 - \\dfrac{x^2}{2} + \\dfrac{x^4}{24}$ sont **paires**, cet encadrement reste vrai pour tout $x \\in \\mathbb{R}$. En soustrayant $1$, en changeant les signes puis en divisant par $x^2 > 0$, on obtient pour tout $x \\neq 0$ :\n' +
        '$$\n' +
        '\\frac{1}{2} - \\frac{x^2}{24} \\le \\frac{1 - \\cos(x)}{x^2} \\le \\frac{1}{2}.\n' +
        '$$\n' +
        'Comme $\\lim_{x \\to 0} \\left(\\dfrac{1}{2} - \\dfrac{x^2}{24}\\right) = \\dfrac{1}{2}$, le **théorème des gendarmes** redonne immédiatement **$\\lim_{x \\to 0} \\dfrac{1 - \\cos(x)}{x^2} = \\dfrac{1}{2}$**.\n' +
        '- De 2.c), pour tout $x > 0$, $-\\dfrac{x^3}{6} \\le \\sin(x) - x \\le 0$, donc $-\\dfrac{x}{6} \\le \\dfrac{\\sin(x) - x}{x^2} \\le 0$.\n' +
        '  Pour $x < 0$, posons $t = -x > 0$ : par imparité de $\\sin(x) - x$, on obtient $0 \\le \\dfrac{\\sin(x) - x}{x^2} \\le \\dfrac{|x|}{6}$.\n' +
        '  Dans tous les cas, pour tout $x \\neq 0$, $\\left|\\dfrac{\\sin(x) - x}{x^2}\\right| \\le \\dfrac{|x|}{6} \\xrightarrow[x \\to 0]{} 0$, donc **$\\lim_{x \\to 0} \\dfrac{\\sin(x) - x}{x^2} = 0$**.',
      agregNote:
        'Vous venez d’établir, par de simples outils de Terminale, les premiers termes des **développements limités** (et séries de Taylor) de $\\sin$ et $\\cos$ au voisinage de $0$ : $\\sin(x) = x - \\frac{x^3}{6} + o(x^3)$ et $\\cos(x) = 1 - \\frac{x^2}{2} + \\frac{x^4}{24} + o(x^4)$, piliers de l’analyse en CPGE !'
    },

    // -------------------------------------------------------------------------
    // tle-8 : Primitives et équations différentielles — 4 exercices
    // -------------------------------------------------------------------------
    {
      id: 'ex-tle-8-3',
      level: 'tle-spe',
      chapterId: 'tle-8',
      title: 'Primitives de formes composées ($\\frac{u\'}{u}$, $u\'\\mathrm{e}^u$, $u\'u^n$, $\\frac{u\'}{\\sqrt{u}}$) et condition initiale',
      difficulty: 1,
      duration: '15 min',
      tags: ['Primitives', 'Formes composées', 'Condition initiale'],
      statement:
        '1. Pour chacune des fonctions suivantes définies et continues sur $\\mathbb{R}$, identifier précisément une forme composée usuelle (en posant $u(x)$ et en vérifiant le signe de $u$ lorsque cela est nécessaire), puis déterminer une primitive sur $\\mathbb{R}$ :\n' +
        '- a) $f_1(x) = \\dfrac{2x + 3}{x^2 + 3x + 5}$\n' +
        '- b) $f_2(x) = x^2\\mathrm{e}^{2x^3 - 1}$\n' +
        '- c) $f_3(x) = (4x + 2)(x^2 + x + 1)^3$\n' +
        '- d) $f_4(x) = \\dfrac{3x}{\\sqrt{x^2 + 4}}$\n\n' +
        '2. Déterminer l’unique primitive $G$ de $f_4$ sur $\\mathbb{R}$ qui vérifie la condition initiale $G(0) = 10$.',
      hints: [
        'Rappelez les 4 formes composées fondamentales : $\\dfrac{u\'}{u} \\mapsto \\ln(u)$ (si $u > 0$), $u\'\\mathrm{e}^u \\mapsto \\mathrm{e}^u$, $u\'u^n \\mapsto \\dfrac{u^{n+1}}{n+1}$ ($n \\neq -1$), et $\\dfrac{u\'}{\\sqrt{u}} \\mapsto 2\\sqrt{u}$ (si $u > 0$).',
        'Pour ajuster une constante manquante (comme dans $f_2$, $f_3$ et $f_4$), calculez d’abord $u\'(x)$ puis exprimez le facteur présent devant comme un multiple constant de $u\'(x)$ !'
      ],
      solution:
        '**1. Recherche d’une primitive sur $\\mathbb{R}$**\n\n' +
        '- **a) $f_1(x) = \\dfrac{2x + 3}{x^2 + 3x + 5}$ :** posons $u(x) = x^2 + 3x + 5$.\n' +
        '  Le discriminant de ce trinôme vaut $\\Delta = 3^2 - 4 \\times 1 \\times 5 = -11 < 0$ et son coefficient dominant est $1 > 0$, donc **$u(x) > 0$ pour tout $x \\in \\mathbb{R}$**.\n' +
        '  De plus $u\'(x) = 2x + 3$, donc $f_1 = \\dfrac{u\'}{u}$ sur $\\mathbb{R}$. Une primitive sur $\\mathbb{R}$ est :\n' +
        '$$\n' +
        'F_1(x) = \\ln(x^2 + 3x + 5).\n' +
        '$$\n\n' +
        '- **b) $f_2(x) = x^2\\mathrm{e}^{2x^3 - 1}$ :** posons $u(x) = 2x^3 - 1$, d’où $u\'(x) = 6x^2$.\n' +
        '  On écrit donc $f_2(x) = \\dfrac{1}{6}(6x^2)\\mathrm{e}^{2x^3 - 1} = \\dfrac{1}{6}u\'(x)\\mathrm{e}^{u(x)}$. Une primitive sur $\\mathbb{R}$ est :\n' +
        '$$\n' +
        'F_2(x) = \\frac{1}{6}\\mathrm{e}^{2x^3 - 1}.\n' +
        '$$\n\n' +
        '- **c) $f_3(x) = (4x + 2)(x^2 + x + 1)^3$ :** posons $u(x) = x^2 + x + 1$, d’où $u\'(x) = 2x + 1$.\n' +
        '  Comme $4x + 2 = 2(2x + 1) = 2u\'(x)$, on a $f_3 = 2\\,u\'u^3$. Or une primitive de $u\'u^3$ est $\\dfrac{1}{4}u^4$, donc une primitive de $f_3$ sur $\\mathbb{R}$ est :\n' +
        '$$\n' +
        'F_3(x) = 2 \\times \\frac{1}{4}(x^2 + x + 1)^4 = \\frac{1}{2}(x^2 + x + 1)^4.\n' +
        '$$\n\n' +
        '- **d) $f_4(x) = \\dfrac{3x}{\\sqrt{x^2 + 4}}$ :** posons $u(x) = x^2 + 4$. Pour tout $x \\in \\mathbb{R}$, $u(x) \\ge 4 > 0$, et $u\'(x) = 2x$.\n' +
        '  Ainsi $f_4(x) = \\dfrac{3}{2} \\cdot \\dfrac{2x}{\\sqrt{x^2 + 4}} = \\dfrac{3}{2} \\cdot \\dfrac{u\'(x)}{\\sqrt{u(x)}}$. Comme $(2\\sqrt{u})\' = \\dfrac{u\'}{\\sqrt{u}}$, une primitive sur $\\mathbb{R}$ est :\n' +
        '$$\n' +
        'F_4(x) = \\frac{3}{2} \\times 2\\sqrt{x^2 + 4} = 3\\sqrt{x^2 + 4}.\n' +
        '$$\n\n' +
        '**2. Primitive $G$ de $f_4$ vérifiant $G(0) = 10$**\n\n' +
        'Deux primitives d’une même fonction sur l’intervalle $\\mathbb{R}$ diffèrent d’une constante réelle $C$, donc il existe $C \\in \\mathbb{R}$ tel que, pour tout $x \\in \\mathbb{R}$, $G(x) = 3\\sqrt{x^2 + 4} + C$.\n' +
        'La condition initiale donne :\n' +
        '$$\n' +
        'G(0) = 10 \\iff 3\\sqrt{0 + 4} + C = 10 \\iff 6 + C = 10 \\iff C = 4.\n' +
        '$$\n' +
        'L’unique primitive cherchée est donc : **$G(x) = 3\\sqrt{x^2 + 4} + 4$**.',
      agregNote:
        'Pour $\\frac{u\'}{u}$ et $\\frac{u\'}{\\sqrt{u}}$, les jurys vérifient systématiquement que vous avez justifié la **stricte positivité** de $u(x)$ sur l’intervalle d’étude ! Et prenez le réflexe infaillible de redériver votre primitive au brouillon : $\\big(3\\sqrt{x^2 + 4}\\big)\' = 3 \\cdot \\frac{2x}{2\\sqrt{x^2 + 4}} = \\frac{3x}{\\sqrt{x^2 + 4}}$.'
    },
    {
      id: 'ex-tle-8-4',
      level: 'tle-spe',
      chapterId: 'tle-8',
      title: 'Équation différentielle $y\' = ay + b$ : loi de refroidissement de Newton',
      difficulty: 2,
      duration: '18 min',
      tags: ['Équations différentielles', 'Loi de Newton', 'Condition initiale', 'Modélisation'],
      statement:
        'Une pièce métallique sortie d’un four à $120\\,^\\circ\\text{C}$ est placée à l’instant $t = 0$ dans un atelier dont la température ambiante reste constante et égale à $20\\,^\\circ\\text{C}$.\n' +
        'D’après la loi de refroidissement de Newton, la température $\\theta(t)$ de la pièce (en $^\\circ\\text{C}$, où $t \\ge 0$ est exprimé en minutes) est solution sur $[0\\,;\\, +\\infty[$ de l’équation différentielle :\n' +
        '$$\n' +
        '(E) : \\quad y\' = -0{,}05\\,y + 1, \\qquad \\text{avec la condition initiale } \\theta(0) = 120.\n' +
        '$$\n\n' +
        '1. Résoudre complètement l’équation différentielle $(E)$ sur $[0\\,;\\, +\\infty[$ en rédigeant la méthode (solution particulière constante et équation homogène associée).\n\n' +
        '2. En déduire l’expression explicite de $\\theta(t)$ pour tout $t \\ge 0$.\n\n' +
        '3. Étudier le sens de variation de $\\theta$ et sa limite en $+\\infty$. Interpréter physiquement ces deux résultats.\n\n' +
        '4. Pour être manipulée en toute sécurité, la pièce doit avoir une température inférieure ou égale à $45\\,^\\circ\\text{C}$. Déterminer la durée minimale d’attente exacte, puis arrondie à la seconde près.',
      hints: [
        'Pour une équation $y\' = ay + b$ ($a \\neq 0$), la fonction constante $y_p(t) = -\\dfrac{b}{a}$ est solution particulière, et les solutions générales s’écrivent $y(t) = C\\mathrm{e}^{at} - \\dfrac{b}{a}$ ($C \\in \\mathbb{R}$).',
        'Pour la question 4, isolez $\\mathrm{e}^{-0{,}05 t}$, puis appliquez la fonction $\\ln$ en veillant à diviser par $-0{,}05 < 0$ (changement de sens de l’inégalité !).'
      ],
      solution:
        '**1. Résolution générale de $(E) : y\' = -0{,}05\\,y + 1$**\n\n' +
        'L’équation est de la forme $y\' = ay + b$ avec $a = -0{,}05 \\neq 0$ et $b = 1$.\n' +
        '- *Solution particulière constante :* cherchons une fonction constante $y_p(t) = k$ solution de $(E)$. Comme $y_p\' = 0$, cela équivaut à $0 = -0{,}05k + 1 \\iff k = \\dfrac{1}{0{,}05} = 20$.\n' +
        '- *Équation homogène associée :* $(E_0) : z\' = -0{,}05\\,z$ admet pour solutions sur $[0\\,;\\, +\\infty[$ les fonctions $t \\mapsto C\\mathrm{e}^{-0{,}05 t}$ ($C \\in \\mathbb{R}$).\n' +
        '- *Conclusion :* les solutions générales de $(E)$ sur $[0\\,;\\, +\\infty[$ sont les fonctions définies par :\n' +
        '$$\n' +
        'y(t) = C\\mathrm{e}^{-0{,}05 t} + 20, \\qquad C \\in \\mathbb{R}.\n' +
        '$$\n\n' +
        '**2. Expression de $\\theta(t)$**\n\n' +
        'La condition initiale $\\theta(0) = 120$ se traduit par :\n' +
        '$$\n' +
        'C\\mathrm{e}^{0} + 20 = 120 \\iff C + 20 = 120 \\iff C = 100.\n' +
        '$$\n' +
        'Pour tout $t \\ge 0$, on a donc : **$\\theta(t) = 100\\mathrm{e}^{-0{,}05 t} + 20$**.\n\n' +
        '**3. Variations et limite en $+\\infty$**\n\n' +
        '- Pour tout $t \\ge 0$, $\\theta\'(t) = 100 \\times (-0{,}05)\\mathrm{e}^{-0{,}05 t} = -5\\mathrm{e}^{-0{,}05 t} < 0$.\n' +
        '  La fonction $\\theta$ est donc **strictement décroissante** sur $[0\\,;\\, +\\infty[$ : la pièce se refroidit continûment.\n' +
        '- Comme $\\lim_{t \\to +\\infty} (-0{,}05 t) = -\\infty$, on a $\\lim_{t \\to +\\infty} \\mathrm{e}^{-0{,}05 t} = 0$, d’où :\n' +
        '$$\n' +
        '\\lim_{t \\to +\\infty} \\theta(t) = 20.\n' +
        '$$\n' +
        '  Physiquement, la température de la pièce tend asymptotiquement vers la température ambiante de l’atelier ($20\\,^\\circ\\text{C}$) sans jamais passer en dessous (équilibre thermique).\n\n' +
        '**4. Temps d’attente pour atteindre $45\\,^\\circ\\text{C}$**\n\n' +
        'Résolvons l’inéquation $\\theta(t) \\le 45$ sur $[0\\,;\\, +\\infty[$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '100\\mathrm{e}^{-0{,}05 t} + 20 \\le 45 &\\iff 100\\mathrm{e}^{-0{,}05 t} \\le 25 \\\\\n' +
        '&\\iff \\mathrm{e}^{-0{,}05 t} \\le \\frac{1}{4} \\\\\n' +
        '&\\iff -0{,}05 t \\le \\ln\\!\\left(\\frac{1}{4}\\right) = -\\ln(4) \\\\\n' +
        '&\\iff t \\ge \\frac{\\ln(4)}{0{,}05} = 20\\ln(4) = 40\\ln(2).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Numériquement, $40\\ln(2) \\approx 27{,}7259\\text{ min}$. Or $0{,}7259 \\times 60 \\approx 43{,}55\\text{ s}$.\n' +
        'La durée minimale d’attente est exactement $40\\ln(2)$ minutes, soit **$27\\text{ min } 44\\text{ s}$** arrondie à la seconde supérieure (à la seconde près).',
      agregNote:
        'Remarquez la forme physique de l’équation : $\\theta\'(t) = -0{,}05\\big(\\theta(t) - 20\\big)$. La vitesse de refroidissement est proportionnelle à l’**écart** entre la température de l’objet et la température ambiante. La constante de temps caractéristique vaut $\\tau = \\frac{1}{0{,}05} = 20\\text{ min}$ : au bout de $5\\tau = 100\\text{ min}$, l’écart initial a diminué de plus de $99\\,\\%$.'
    },
    {
      id: 'ex-tle-8-5',
      level: 'tle-spe',
      chapterId: 'tle-8',
      title: 'Équation différentielle $y\' - 3y = (2x + 1)\\mathrm{e}^{2x}$ : solution particulière polynôme $\\times$ exponentielle',
      difficulty: 3,
      duration: '22 min',
      tags: ['Équations différentielles', 'Second membre variable', 'Structure affine', 'Convexité'],
      statement:
        'On considère sur $\\mathbb{R}$ l’équation différentielle :\n' +
        '$$\n' +
        '(E) : \\quad y\' - 3y = (2x + 1)\\mathrm{e}^{2x}.\n' +
        '$$\n\n' +
        '1. Résoudre sur $\\mathbb{R}$ l’équation différentielle homogène associée $(E_0) : y\' - 3y = 0$.\n\n' +
        '2. Déterminer deux réels $a$ et $b$ tels que la fonction $g$ définie sur $\\mathbb{R}$ par $g(x) = (ax + b)\\mathrm{e}^{2x}$ soit une solution particulière de $(E)$.\n\n' +
        '3. Démontrer rigoureusement qu’une fonction $f$ dérivable sur $\\mathbb{R}$ est solution de $(E)$ si et seulement si $f - g$ est solution de $(E_0)$. En déduire l’ensemble de toutes les solutions de $(E)$ sur $\\mathbb{R}$.\n\n' +
        '4. Déterminer l’unique solution $f$ de $(E)$ vérifiant $f(0) = 0$, puis démontrer que pour tout $x \\ge 0$, $f(x) \\ge 0$.',
      hints: [
        'Pour la question 2, dérivez $g(x) = (ax + b)\\mathrm{e}^{2x}$ comme un produit : $g\'(x) = \\big(2ax + a + 2b\\big)\\mathrm{e}^{2x}$, formez $g\'(x) - 3g(x)$, simplifiez par $\\mathrm{e}^{2x} > 0$, puis identifiez les coefficients de $x$ et le terme constant !',
        'Pour le signe de $f(x)$ à la question 4, factorisez $f(x)$ par $\\mathrm{e}^{2x} > 0$ et utilisez l’inégalité classique de convexité $\\mathrm{e}^x \\ge 1 + x$ !'
      ],
      solution:
        '**1. Équation homogène $(E_0) : y\' = 3y$**\n\n' +
        'Les solutions sur $\\mathbb{R}$ de $(E_0)$ sont les fonctions de la forme :\n' +
        '$$\n' +
        'y_0(x) = C\\mathrm{e}^{3x}, \\qquad C \\in \\mathbb{R}.\n' +
        '$$\n\n' +
        '**2. Recherche d’une solution particulière $g(x) = (ax + b)\\mathrm{e}^{2x}$**\n\n' +
        'La fonction $g$ est dérivable sur $\\mathbb{R}$ comme produit de fonctions dérivables, et pour tout $x \\in \\mathbb{R}$ :\n' +
        '$$\n' +
        'g\'(x) = a\\mathrm{e}^{2x} + (ax + b) \\cdot 2\\mathrm{e}^{2x} = (2ax + a + 2b)\\mathrm{e}^{2x}.\n' +
        '$$\n' +
        'Calculons alors $g\'(x) - 3g(x)$ :\n' +
        '$$\n' +
        'g\'(x) - 3g(x) = \\big[(2ax + a + 2b) - 3(ax + b)\\big]\\mathrm{e}^{2x} = (-ax + a - b)\\mathrm{e}^{2x}.\n' +
        '$$\n' +
        'Puisque $\\mathrm{e}^{2x} \\neq 0$ pour tout $x \\in \\mathbb{R}$, la fonction $g$ est solution de $(E)$ sur $\\mathbb{R}$ si et seulement si :\n' +
        '$$\n' +
        '\\forall x \\in \\mathbb{R}, \\quad -ax + (a - b) = 2x + 1.\n' +
        '$$\n' +
        'Par unicité des coefficients d’un polynôme, cela équivaut au système :\n' +
        '$$\n' +
        '\\begin{cases} -a = 2 \\\\ a - b = 1 \\end{cases} \\iff \\begin{cases} a = -2 \\\\ b = a - 1 = -3. \\end{cases}\n' +
        '$$\n' +
        'Ainsi, la fonction **$g(x) = (-2x - 3)\\mathrm{e}^{2x}$** est une solution particulière de $(E)$.\n' +
        '*(Vérification éclair : $g\'(x) = (-4x - 8)\\mathrm{e}^{2x}$, donc $g\'(x) - 3g(x) = (-4x - 8 + 6x + 9)\\mathrm{e}^{2x} = (2x + 1)\\mathrm{e}^{2x}$.)*\n\n' +
        '**3. Structure affine et ensemble des solutions de $(E)$**\n\n' +
        'Soit $f$ une fonction dérivable sur $\\mathbb{R}$. Puisque $g$ vérifie $g\' - 3g = (2x + 1)\\mathrm{e}^{2x}$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'f \\text{ est solution de } (E) &\\iff f\' - 3f = g\' - 3g \\\\\n' +
        '&\\iff (f - g)\' - 3(f - g) = 0 \\\\\n' +
        '&\\iff f - g \\text{ est solution de } (E_0).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'D’après la question 1, il existe donc un réel $C$ tel que $f(x) - g(x) = C\\mathrm{e}^{3x}$, d’où toutes les solutions de $(E)$ sur $\\mathbb{R}$ :\n' +
        '$$\n' +
        'f(x) = C\\mathrm{e}^{3x} - (2x + 3)\\mathrm{e}^{2x}, \\qquad C \\in \\mathbb{R}.\n' +
        '$$\n\n' +
        '**4. Condition initiale $f(0) = 0$ et signe sur $[0\\,;\\, +\\infty[$**\n\n' +
        '- $f(0) = 0 \\iff C\\mathrm{e}^0 - 3\\mathrm{e}^0 = 0 \\iff C = 3$.\n' +
        '  L’unique solution cherchée est donc :\n' +
        '$$\n' +
        'f(x) = 3\\mathrm{e}^{3x} - (2x + 3)\\mathrm{e}^{2x} = \\mathrm{e}^{2x}\\big(3\\mathrm{e}^x - 2x - 3\\big).\n' +
        '$$\n' +
        '- Par convexité de la fonction exponentielle, sa courbe est au-dessus de sa tangente en $0$, soit $\\mathrm{e}^x \\ge 1 + x$ pour tout $x \\in \\mathbb{R}$. Ainsi, pour tout $x \\ge 0$ :\n' +
        '$$\n' +
        '3\\mathrm{e}^x - 2x - 3 \\ge 3(1 + x) - 2x - 3 = x \\ge 0.\n' +
        '$$\n' +
        '  Comme $\\mathrm{e}^{2x} > 0$, on en déduit que **pour tout $x \\ge 0$, $f(x) \\ge 0$** (avec égalité uniquement en $x = 0$).',
      agregNote:
        'Pourquoi chercher $g(x)$ de la forme $(ax + b)\\mathrm{e}^{2x}$ ? Parce que l’exposant $2$ du second membre est **différent** de la racine $3$ de l’équation homogène $y\' - 3y = 0$. En cas de **résonance** (par exemple si le second membre avait été $(2x + 1)\\mathrm{e}^{3x}$), il faudrait monter d’un degré et chercher $(ax^2 + bx)\\mathrm{e}^{3x}$ : c’est un réflexe incontournable en CPGE !'
    },
    {
      id: 'ex-tle-8-6',
      level: 'tle-spe',
      chapterId: 'tle-8',
      title: 'Méthode d’Euler en Python et majoration théorique de l’erreur sur $y\' = y$ (Défi Majorant)',
      difficulty: 4,
      duration: '28 min',
      tags: ['Méthode d’Euler', 'Python', 'Analyse numérique', 'Majoration d’erreur', 'Défi Majorant'],
      statement:
        'On considère le problème de Cauchy sur $[0\\,;\\, 1]$ :\n' +
        '$$\n' +
        'y\' = y \\qquad \\text{et} \\qquad y(0) = 1,\n' +
        '$$\n' +
        'dont la solution exacte est $y(x) = \\mathrm{e}^x$ (en particulier $y(1) = \\mathrm{e}$).\n' +
        'Pour un entier $n \\ge 1$, on découpe $[0\\,;\\, 1]$ en $n$ pas réguliers de longueur $h = \\dfrac{1}{n}$ ($x_k = kh$ pour $0 \\le k \\le n$) et on construit la suite d’approximations $(y_k)$ par la **méthode d’Euler explicite** :\n' +
        '$$\n' +
        'y_0 = 1 \\qquad \\text{et} \\qquad \\forall k \\in \\{0, \\dots, n - 1\\}, \\quad y_{k+1} = y_k + h\\, y_k.\n' +
        '$$\n\n' +
        '1. Exprimer $y_k$ en fonction de $k$ et $n$, et en déduire que l’approximation finale de $\\mathrm{e}$ vaut $y_n = \\left(1 + \\dfrac{1}{n}\\right)^n$.\n\n' +
        '2. Écrire une fonction Python `euler_exp(n)` qui calcule $y_n$ par itération et renvoie le couple `(y_n, abs(math.e - y_n))`. Calculer numériquement $y_n$ et l’erreur $E_n = \\mathrm{e} - y_n$ pour $n = 4$, $n = 10$ et $n = 100$.\n\n' +
        '3. **Démonstration de la convergence et de l’ordre $1$ de la méthode :**\n' +
        '- a) Démontrer que pour tout réel $u \\ge 0$, $u - \\dfrac{u^2}{2} \\le \\ln(1 + u) \\le u$.\n' +
        '- b) En appliquant cet encadrement à $u = \\dfrac{1}{n}$, démontrer que pour tout $n \\ge 1$ :\n' +
        '$$\n' +
        '\\mathrm{e}^{1 - \\frac{1}{2n}} \\le y_n \\le \\mathrm{e}.\n' +
        '$$\n' +
        '- c) En déduire que $\\lim_{n \\to +\\infty} y_n = \\mathrm{e}$, puis, à l’aide de l’inégalité $\\mathrm{e}^{-t} \\ge 1 - t$ (pour tout $t \\in \\mathbb{R}$), prouver que l’erreur globale vérifie :\n' +
        '$$\n' +
        '0 \\le \\mathrm{e} - y_n \\le \\frac{\\mathrm{e}}{2n} = \\frac{\\mathrm{e}}{2}\\,h.\n' +
        '$$\n' +
        '  Comment évolue l’erreur lorsque l’on divise le pas $h$ par $10$ ?',
      hints: [
        'Pour 3.a), étudiez le signe des dérivées de $g_1(u) = u - \\ln(1 + u)$ et $g_2(u) = \\ln(1 + u) - u + \\dfrac{u^2}{2}$ sur $[0\\,;\\, +\\infty[$ : remarquez que $g_2\'(u) = \\dfrac{1}{1 + u} - 1 + u = \\dfrac{u^2}{1 + u} \\ge 0$ !',
        'Pour 3.c), factorisez $\\mathrm{e} - \\mathrm{e}^{1 - \\frac{1}{2n}} = \\mathrm{e}\\left(1 - \\mathrm{e}^{-\\frac{1}{2n}}\\right)$ et majorez $1 - \\mathrm{e}^{-t}$ par $t$ !'
      ],
      solution:
        '**1. Formule explicite de $y_k$**\n\n' +
        'Pour tout $k \\in \\{0, \\dots, n - 1\\}$, $y_{k+1} = y_k + h\\,y_k = (1 + h)y_k = \\left(1 + \\dfrac{1}{n}\\right)y_k$.\n' +
        'La suite $(y_k)_{0 \\le k \\le n}$ est donc géométrique de raison $q = 1 + \\dfrac{1}{n}$ et de premier terme $y_0 = 1$, d’où :\n' +
        '$$\n' +
        'y_k = \\left(1 + \\frac{1}{n}\\right)^k \\qquad \\text{et en particulier} \\qquad y_n = \\left(1 + \\frac{1}{n}\\right)^n.\n' +
        '$$\n\n' +
        '**2. Implémentation Python et valeurs numériques**\n\n' +
        '```python\n' +
        'import math\n' +
        '\n' +
        'def euler_exp(n):\n' +
        '    h = 1 / n\n' +
        '    y = 1.0\n' +
        '    for _ in range(n):\n' +
        '        y = y + h * y\n' +
        '    erreur = abs(math.e - y)\n' +
        '    return y, erreur\n' +
        '```\n\n' +
        'Résultats numériques (rappel : $\\mathrm{e} \\approx 2{,}718282$) :\n\n' +
        '| $n$ | Pas $h = 1/n$ | Approximation $y_n$ | Erreur $E_n = \\mathrm{e} - y_n$ | Borne $\\mathrm{e}/(2n)$ |\n' +
        '| --- | --- | --- | --- | --- |\n' +
        '| $4$ | $0{,}25$ | $2{,}441406$ | $0{,}276876$ | $0{,}339785$ |\n' +
        '| $10$ | $0{,}1$ | $2{,}593742$ | $0{,}124539$ | $0{,}135914$ |\n' +
        '| $100$ | $0{,}01$ | $2{,}704814$ | $0{,}013468$ | $0{,}013591$ |\n\n' +
        '**3. Preuve de la convergence et de l’erreur en $O(h)$**\n\n' +
        '- **a) Encadrement de $\\ln(1 + u)$ sur $[0\\,;\\, +\\infty[$ :**\n' +
        '  - Posons $g_1(u) = u - \\ln(1 + u)$ sur $[0\\,;\\, +\\infty[$. Elle est dérivable et $g_1\'(u) = 1 - \\dfrac{1}{1 + u} = \\dfrac{u}{1 + u} \\ge 0$. Donc $g_1$ est croissante et $g_1(u) \\ge g_1(0) = 0$, soit $\\ln(1 + u) \\le u$.\n' +
        '  - Posons $g_2(u) = \\ln(1 + u) - u + \\dfrac{u^2}{2}$ sur $[0\\,;\\, +\\infty[$. Elle est dérivable et :\n' +
        '$$\n' +
        'g_2\'(u) = \\frac{1}{1 + u} - 1 + u = \\frac{1 - (1 - u^2)}{1 + u} = \\frac{u^2}{1 + u} \\ge 0.\n' +
        '$$\n' +
        '  Donc $g_2$ est croissante et $g_2(u) \\ge g_2(0) = 0$, d’où :\n' +
        '$$\n' +
        '\\forall u \\ge 0, \\qquad u - \\frac{u^2}{2} \\le \\ln(1 + u) \\le u.\n' +
        '$$\n\n' +
        '- **b) Encadrement de $y_n$ :** appliquons 3.a) à $u = \\dfrac{1}{n} > 0$, puis multiplions par $n > 0$ :\n' +
        '$$\n' +
        '1 - \\frac{1}{2n} \\le n\\ln\\!\\left(1 + \\frac{1}{n}\\right) = \\ln(y_n) \\le 1.\n' +
        '$$\n' +
        '  La fonction exponentielle étant strictement croissante sur $\\mathbb{R}$, on obtient :\n' +
        '$$\n' +
        '\\mathrm{e}^{1 - \\frac{1}{2n}} \\le y_n \\le \\mathrm{e}.\n' +
        '$$\n\n' +
        '- **c) Convergence et majoration de l’erreur :**\n' +
        '  Comme $\\lim_{n \\to +\\infty} \\left(1 - \\dfrac{1}{2n}\\right) = 1$, par continuité de l’exponentielle $\\lim_{n \\to +\\infty} \\mathrm{e}^{1 - \\frac{1}{2n}} = \\mathrm{e}$. Le **théorème des gendarmes** assure donc **$\\lim_{n \\to +\\infty} y_n = \\mathrm{e}$**.\n' +
        '  De plus, de 3.b) on tire $0 \\le \\mathrm{e} - y_n \\le \\mathrm{e} - \\mathrm{e}^{1 - \\frac{1}{2n}} = \\mathrm{e}\\left(1 - \\mathrm{e}^{-\\frac{1}{2n}}\\right)$.\n' +
        '  Or, par convexité de l’exponentielle, $\\mathrm{e}^{-t} \\ge 1 - t$ pour tout $t \\in \\mathbb{R}$, soit $1 - \\mathrm{e}^{-t} \\le t$. En appliquant ceci à $t = \\dfrac{1}{2n}$ :\n' +
        '$$\n' +
        '0 \\le \\mathrm{e} - y_n \\le \\frac{\\mathrm{e}}{2n} = \\frac{\\mathrm{e}}{2}\\,h.\n' +
        '$$\n' +
        '  Lorsque l’on divise le pas $h$ par $10$ (passage de $n = 10$ à $n = 100$), l’erreur $E_n$ est divisée par environ $10$ (de $0{,}125$ à $0{,}0135$) : la méthode d’Euler est une méthode numérique **d’ordre $1$**.',
      agregNote:
        'Cet exercice fait d’une pierre deux coups : il établit la limite célèbre $\\lim_{n \\to +\\infty} \\left(1 + \\frac{1}{n}\\right)^n = \\mathrm{e}$ **et** l’équivalent exact de l’erreur d’Euler $\\mathrm{e} - y_n \\sim \\frac{\\mathrm{e}}{2n}$ (comparez $0{,}013468$ et $0{,}013591$ pour $n = 100$ !). C’est aussi le point de départ vers les méthodes d’ordre supérieur (Heun, Runge-Kutta d’ordre 4) étudiées en CPGE et en école d’ingénieurs.'
    },

    // -------------------------------------------------------------------------
    // tle-9 : Calcul intégral — 4 exercices
    // -------------------------------------------------------------------------
    {
      id: 'ex-tle-9-3',
      level: 'tle-spe',
      chapterId: 'tle-9',
      title: 'Calcul direct d’intégrales : relation de Chasles, valeur moyenne et encadrement',
      difficulty: 1,
      duration: '16 min',
      tags: ['Intégrale', 'Relation de Chasles', 'Valeur moyenne', 'Encadrement'],
      statement:
        '1. Calculer les valeurs exactes des deux intégrales suivantes :\n' +
        '$$\n' +
        'I = \\int_0^2 (3x^2 - 4x + 1)\\,\\mathrm{d}x \\qquad \\text{et} \\qquad J = \\int_{-1}^2 |x|\\,\\mathrm{d}x.\n' +
        '$$\n\n' +
        '2. Calculer la valeur moyenne $\\mu$ de la fonction $f(x) = \\dfrac{1}{2x + 1}$ sur l’intervalle $[0\\,;\\, 4]$, sous forme exacte simplifiée puis arrondie à $10^{-3}$.\n\n' +
        '3. On considère l’intégrale $K = \\displaystyle \\int_0^1 \\mathrm{e}^{-x^2}\\,\\mathrm{d}x$ (dont on ne connaît pas de primitive exprimable avec les fonctions élémentaires).\n' +
        '- a) À l’aide des variations de $x \\mapsto \\mathrm{e}^{-x^2}$ sur $[0\\,;\\, 1]$, montrer que $\\dfrac{1}{\\mathrm{e}} \\le K \\le 1$.\n' +
        '- b) En comparant $x^2$ et $x$ sur $[0\\,;\\, 1]$, améliorer la minoration précédente afin de démontrer :\n' +
        '$$\n' +
        '1 - \\frac{1}{\\mathrm{e}} \\le K \\le 1.\n' +
        '$$',
      hints: [
        'Pour $J = \\int_{-1}^2 |x|\\,\\mathrm{d}x$, coupez l’intégrale en $0$ grâce à la **relation de Chasles** : $|x| = -x$ sur $[-1\\,;\\, 0]$ et $|x| = x$ sur $[0\\,;\\, 2]$ !',
        'Pour la question 3.b), sur $[0\\,;\\, 1]$ on a $x^2 \\le x$, donc $-x^2 \\ge -x$ : composez par la fonction croissante exponentielle puis intégrez entre $0$ et $1$ !'
      ],
      solution:
        '**1. Calculs directs de $I$ et $J$**\n\n' +
        '- Une primitive de $x \\mapsto 3x^2 - 4x + 1$ sur $[0\\,;\\, 2]$ est $x \\mapsto x^3 - 2x^2 + x$, donc :\n' +
        '$$\n' +
        'I = \\big[x^3 - 2x^2 + x\\big]_0^2 = (8 - 8 + 2) - 0 = 2.\n' +
        '$$\n' +
        '- La fonction $x \\mapsto |x|$ est continue sur $[-1\\,;\\, 2]$ et vaut $-x$ sur $[-1\\,;\\, 0]$ et $x$ sur $[0\\,;\\, 2]$. Par la **relation de Chasles** en $0$ :\n' +
        '$$\n' +
        'J = \\int_{-1}^0 (-x)\\,\\mathrm{d}x + \\int_0^2 x\\,\\mathrm{d}x = \\left[-\\frac{x^2}{2}\\right]_{-1}^0 + \\left[\\frac{x^2}{2}\\right]_0^2 = \\left(0 - \\left(-\\frac{1}{2}\\right)\\right) + (2 - 0) = \\frac{1}{2} + 2 = \\frac{5}{2}.\n' +
        '$$\n' +
        '*(Vérification géométrique : somme des aires de deux triangles rectangles isocèles de côtés $1$ et $2$, soit $\\frac{1}{2} + 2 = 2{,}5$.)*\n\n' +
        '**2. Valeur moyenne de $f(x) = \\dfrac{1}{2x + 1}$ sur $[0\\,;\\, 4]$**\n\n' +
        'Sur $[0\\,;\\, 4]$, $2x + 1 \\ge 1 > 0$, et $f(x) = \\dfrac{1}{2} \\cdot \\dfrac{2}{2x + 1}$ admet pour primitive $F(x) = \\dfrac{1}{2}\\ln(2x + 1)$. La valeur moyenne vaut :\n' +
        '$$\n' +
        '\\mu = \\frac{1}{4 - 0}\\int_0^4 \\frac{1}{2x + 1}\\,\\mathrm{d}x = \\frac{1}{4}\\left[\\frac{1}{2}\\ln(2x + 1)\\right]_0^4 = \\frac{1}{8}\\big(\\ln(9) - \\ln(1)\\big) = \\frac{2\\ln(3)}{8} = \\frac{\\ln(3)}{4} \\approx 0{,}275.\n' +
        '$$\n\n' +
        '**3. Encadrements de $K = \\int_0^1 \\mathrm{e}^{-x^2}\\,\\mathrm{d}x$**\n\n' +
        '- **a)** Pour tout $x \\in [0\\,;\\, 1]$, $0 \\le x^2 \\le 1 \\implies -1 \\le -x^2 \\le 0$. Par croissance de la fonction exponentielle :\n' +
        '$$\n' +
        '\\mathrm{e}^{-1} \\le \\mathrm{e}^{-x^2} \\le \\mathrm{e}^0 = 1.\n' +
        '$$\n' +
        '  Par **croissance de l’intégrale** (les bornes $0 < 1$ étant dans l’ordre croissant) :\n' +
        '$$\n' +
        '\\int_0^1 \\frac{1}{\\mathrm{e}}\\,\\mathrm{d}x \\le \\int_0^1 \\mathrm{e}^{-x^2}\\,\\mathrm{d}x \\le \\int_0^1 1\\,\\mathrm{d}x \\iff \\frac{1}{\\mathrm{e}} \\le K \\le 1.\n' +
        '$$\n' +
        '- **b)** Pour tout $x \\in [0\\,;\\, 1]$, $x(x - 1) \\le 0$, donc $x^2 \\le x$, d’où $-x^2 \\ge -x$. Par croissance de l’exponentielle, $\\mathrm{e}^{-x^2} \\ge \\mathrm{e}^{-x}$ sur $[0\\,;\\, 1]$. En intégrant entre $0$ et $1$ :\n' +
        '$$\n' +
        'K \\ge \\int_0^1 \\mathrm{e}^{-x}\\,\\mathrm{d}x = \\big[-\\mathrm{e}^{-x}\\big]_0^1 = -\\mathrm{e}^{-1} - (-1) = 1 - \\frac{1}{\\mathrm{e}}.\n' +
        '$$\n' +
        '  On obtient donc l’encadrement nettement plus précis : **$1 - \\dfrac{1}{\\mathrm{e}} \\le K \\le 1$** *(numériquement $0{,}632 \\le 0{,}747 \\le 1$, contre $0{,}368 \\le K \\le 1$ auparavant)* !',
      agregNote:
        'Lorsque vous appliquez la positivité ou la croissance de l’intégrale, mentionnez **impérativement** que les bornes sont dans l’ordre croissant ($a \\le b$). Encadrer une fonction non primitivable par une fonction *très proche* qui, elle, s’intègre exactement (ici $\\mathrm{e}^{-x}$) est un geste essentiel en analyse.'
    },
    {
      id: 'ex-tle-9-4',
      level: 'tle-spe',
      chapterId: 'tle-9',
      title: 'Double intégration par parties : calcul exact de $\\int_0^{\\pi} \\mathrm{e}^x \\sin(x)\\,\\mathrm{d}x$',
      difficulty: 2,
      duration: '20 min',
      tags: ['Intégrale', 'IPP double', 'Exponentielle', 'Trigonométrie'],
      statement:
        'On considère les deux intégrales :\n' +
        '$$\n' +
        'I = \\int_0^{\\pi} \\mathrm{e}^x \\sin(x)\\,\\mathrm{d}x \\qquad \\text{et} \\qquad J = \\int_0^{\\pi} \\mathrm{e}^x \\cos(x)\\,\\mathrm{d}x.\n' +
        '$$\n\n' +
        '1. À l’aide d’une première intégration par parties sur $I$ en posant $u(x) = \\sin(x)$ et $v\'(x) = \\mathrm{e}^x$, démontrer que $I = -J$.\n\n' +
        '2. En effectuant une seconde intégration par parties sur $J$ (en conservant le même choix de famille : dériver la fonction trigonométrique et primitiver l’exponentielle), exprimer $J$ en fonction de $I$.\n\n' +
        '3. En déduire les valeurs exactes de $I$ et de $J$.\n\n' +
        '4. Justifier directement (sans calcul de primitive) le signe de $I$ et vérifier la cohérence du signe de $J$.',
      hints: [
        'Piège numéro 1 de la double IPP : si vous inversez les rôles à la deuxième IPP (en dérivant $\\mathrm{e}^x$ au lieu de $\\cos x$), vous revenez simplement à l’identité inutile $I = I$ ! Gardez toujours le **même** choix de famille.',
        'Au terme de la deuxième IPP, vous obtenez une équation du premier degré d’inconnue $I$ : $I = \\mathrm{e}^{\\pi} + 1 - I$, qu’il suffit de résoudre !'
      ],
      solution:
        '**1. Première intégration par parties (relation entre $I$ et $J$)**\n\n' +
        'Posons sur $[0\\,;\\, \\pi]$ :\n' +
        '- $u(x) = \\sin(x) \\implies u\'(x) = \\cos(x)$ ;\n' +
        '- $v\'(x) = \\mathrm{e}^x \\implies v(x) = \\mathrm{e}^x$.\n\n' +
        'Les fonctions $u$ et $v$ sont dérivables à dérivées continues (de classe $\\mathcal{C}^1$) sur $[0\\,;\\, \\pi]$. Par intégration par parties :\n' +
        '$$\n' +
        'I = \\big[\\mathrm{e}^x \\sin(x)\\big]_0^{\\pi} - \\int_0^{\\pi} \\mathrm{e}^x \\cos(x)\\,\\mathrm{d}x = \\big(\\mathrm{e}^{\\pi}\\sin(\\pi) - \\mathrm{e}^0\\sin(0)\\big) - J = 0 - J = -J.\n' +
        '$$\n' +
        'Ainsi, **$I = -J$**.\n\n' +
        '**2. Seconde intégration par parties (sur $J$)**\n\n' +
        'Posons sur $[0\\,;\\, \\pi]$ :\n' +
        '- $u_1(x) = \\cos(x) \\implies u_1\'(x) = -\\sin(x)$ ;\n' +
        '- $v_1\'(x) = \\mathrm{e}^x \\implies v_1(x) = \\mathrm{e}^x$.\n\n' +
        'Ces deux fonctions sont de classe $\\mathcal{C}^1$ sur $[0\\,;\\, \\pi]$. Par intégration par parties :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'J &= \\big[\\mathrm{e}^x \\cos(x)\\big]_0^{\\pi} - \\int_0^{\\pi} \\mathrm{e}^x (-\\sin(x))\\,\\mathrm{d}x \\\\\n' +
        '&= \\big(\\mathrm{e}^{\\pi}\\cos(\\pi) - \\mathrm{e}^0\\cos(0)\\big) + \\int_0^{\\pi} \\mathrm{e}^x \\sin(x)\\,\\mathrm{d}x \\\\\n' +
        '&= -\\mathrm{e}^{\\pi} - 1 + I.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '**3. Valeurs exactes de $I$ et $J$**\n\n' +
        'En injectant $J = -I$ dans l’égalité précédente :\n' +
        '$$\n' +
        '-I = -\\mathrm{e}^{\\pi} - 1 + I \\iff 2I = \\mathrm{e}^{\\pi} + 1 \\iff I = \\frac{\\mathrm{e}^{\\pi} + 1}{2}.\n' +
        '$$\n' +
        'On en déduit aussitôt $J = -I$, soit :\n' +
        '$$\n' +
        'I = \\frac{\\mathrm{e}^{\\pi} + 1}{2} \\approx 12{,}070 \\qquad \\text{et} \\qquad J = -\\frac{\\mathrm{e}^{\\pi} + 1}{2} \\approx -12{,}070.\n' +
        '$$\n\n' +
        '**4. Contrôle de cohérence par les signes**\n\n' +
        '- Sur $[0\\,;\\, \\pi]$, $\\mathrm{e}^x > 0$ et $\\sin(x) \\ge 0$ (strictement positif sur $]0\\,;\\, \\pi[$) : par positivité de l’intégrale, $I$ doit être strictement positif, ce qui est bien vérifié par $\\dfrac{\\mathrm{e}^{\\pi} + 1}{2} > 0$.\n' +
        '- Pour $J$, $\\cos(x) \\ge 0$ sur $\\left[0\\,;\\, \\dfrac{\\pi}{2}\\right]$ et $\\cos(x) \\le 0$ sur $\\left[\\dfrac{\\pi}{2}\\,;\\, \\pi\\right]$. Or le facteur $\\mathrm{e}^x$ est strictement croissant et beaucoup plus grand sur $\\left[\\dfrac{\\pi}{2}\\,;\\, \\pi\\right]$ (jusqu’à $\\mathrm{e}^{\\pi} \\approx 23{,}14$) que sur $\\left[0\\,;\\, \\dfrac{\\pi}{2}\\right]$ (au plus $\\mathrm{e}^{\\pi/2} \\approx 4{,}81$) : la contribution négative l’emporte très largement, d’où $J < 0$.',
      agregNote:
        'En Terminale Maths Expertes (et en CPGE), on calcule $I$ et $J$ **simultanément** en une seule ligne grâce aux complexes : $J + \\mathrm{i}I = \\int_0^{\\pi} \\mathrm{e}^{(1 + \\mathrm{i})x}\\,\\mathrm{d}x = \\left[\\frac{\\mathrm{e}^{(1+\\mathrm{i})x}}{1+\\mathrm{i}}\\right]_0^{\\pi} = \\frac{-\\mathrm{e}^{\\pi} - 1}{1 + \\mathrm{i}} = \\frac{(-\\mathrm{e}^{\\pi} - 1)(1 - \\mathrm{i})}{2}$, dont les parties réelle et imaginaire donnent instantanément $J$ et $I$ !'
    },
    {
      id: 'ex-tle-9-5',
      level: 'tle-spe',
      chapterId: 'tle-9',
      title: 'Calculs d’aires entre deux courbes : parabole–droite et logarithme–tangente',
      difficulty: 3,
      duration: '22 min',
      tags: ['Intégrale', 'Aire entre courbes', 'Logarithme', 'Concavité'],
      statement:
        'Dans un repère orthonormé, on étudie deux domaines délimités par des courbes usuelles.\n\n' +
        '**Partie A — Domaine entre une parabole et une droite**\n' +
        'Soient $f(x) = 4 - x^2$ et $g(x) = x + 2$ définies sur $\\mathbb{R}$.\n' +
        '1. Déterminer les abscisses des points d’intersection de $\\mathcal{C}_f$ et $\\mathcal{C}_g$, puis préciser leur position relative entre ces deux points.\n' +
        '2. Calculer l’aire exacte $\\mathcal{A}_1$ (en unités d’aire) du domaine fermé délimité par $\\mathcal{C}_f$ et $\\mathcal{C}_g$.\n\n' +
        '**Partie B — Domaine entre la courbe $y = \\ln(x)$ et sa tangente en $1$**\n' +
        '3. Déterminer l’équation réduite de la tangente $T$ à la courbe $\\mathcal{C}_{\\ln}$ au point d’abscisse $1$, puis justifier rigoureusement que $T$ est située au-dessus de $\\mathcal{C}_{\\ln}$ sur $]0\\,;\\, +\\infty[$.\n' +
        '4. Vérifier que la fonction $L(x) = x\\ln(x) - x$ est une primitive de $\\ln$ sur $]0\\,;\\, +\\infty[$, puis calculer l’aire exacte $\\mathcal{A}_2$ (en u.a., puis arrondie à $10^{-3}$) du domaine compris entre $T$, $\\mathcal{C}_{\\ln}$ et les droites verticales $x = 1$ et $x = \\mathrm{e}$.',
      hints: [
        'Pour la Partie A, résoudre $f(x) = g(x)$ revient à résoudre $x^2 + x - 2 = 0$ : l’aire vaut $\\int_{x_1}^{x_2} \\big(f(x) - g(x)\\big)\\,\\mathrm{d}x$ uniquement si $f(x) \\ge g(x)$ sur $[x_1\\,;\\, x_2]$ !',
        'Pour la Partie B, la concavité de $\\ln$ (car $\\ln\'\'(x) = -\\dfrac{1}{x^2} < 0$) garantit immédiatement que $\\mathcal{C}_{\\ln}$ est entièrement **en dessous** de toutes ses tangentes !'
      ],
      solution:
        '**Partie A — Parabole et droite**\n\n' +
        '**1. Points d’intersection et position relative**\n\n' +
        'Étudions le signe de la différence $f(x) - g(x)$ pour tout $x \\in \\mathbb{R}$ :\n' +
        '$$\n' +
        'f(x) - g(x) = (4 - x^2) - (x + 2) = -x^2 - x + 2.\n' +
        '$$\n' +
        'Le discriminant vaut $\\Delta = (-1)^2 - 4(-1)(2) = 1 + 8 = 9 = 3^2$, d’où les deux racines :\n' +
        '$$\n' +
        'x_1 = \\frac{1 + 3}{-2} = -2 \\qquad \\text{et} \\qquad x_2 = \\frac{1 - 3}{-2} = 1.\n' +
        '$$\n' +
        'Les courbes $\\mathcal{C}_f$ et $\\mathcal{C}_g$ se coupent aux points $(-2\\,;\\, 0)$ et $(1\\,;\\, 3)$.\n' +
        'Comme le coefficient dominant de $-x^2 - x + 2$ est $-1 < 0$, ce trinôme est **positif entre les racines** : pour tout $x \\in [-2\\,;\\, 1]$, $f(x) \\ge g(x)$, donc $\\mathcal{C}_f$ est au-dessus de $\\mathcal{C}_g$.\n\n' +
        '**2. Calcul de l’aire $\\mathcal{A}_1$**\n\n' +
        'Puisque $f(x) - g(x) \\ge 0$ sur $[-2\\,;\\, 1]$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\mathcal{A}_1 &= \\int_{-2}^{1} \\big(f(x) - g(x)\\big)\\,\\mathrm{d}x = \\int_{-2}^{1} (-x^2 - x + 2)\\,\\mathrm{d}x \\\\\n' +
        '&= \\left[-\\frac{x^3}{3} - \\frac{x^2}{2} + 2x\\right]_{-2}^{1} \\\\\n' +
        '&= \\left(-\\frac{1}{3} - \\frac{1}{2} + 2\\right) - \\left(\\frac{8}{3} - 2 - 4\\right) \\\\\n' +
        '&= \\frac{7}{6} - \\left(-\\frac{10}{3}\\right) = \\frac{7 + 20}{6} = \\frac{27}{6} = \\frac{9}{2}\\text{ u.a.}\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '**Partie B — Courbe $y = \\ln(x)$ et sa tangente en $1$**\n\n' +
        '**3. Équation de $T$ et position relative**\n\n' +
        'Pour $h(x) = \\ln(x)$ sur $]0\\,;\\, +\\infty[$, on a $h(1) = \\ln(1) = 0$ et $h\'(x) = \\dfrac{1}{x}$, donc $h\'(1) = 1$.\n' +
        'La tangente $T$ en $x = 1$ a donc pour équation : **$y = 1(x - 1) + 0 = x - 1$**.\n' +
        'De plus, $h$ est deux fois dérivable sur $]0\\,;\\, +\\infty[$ et $h\'\'(x) = -\\dfrac{1}{x^2} < 0$ : la fonction $\\ln$ est **concave** sur $]0\\,;\\, +\\infty[$, donc sa courbe $\\mathcal{C}_{\\ln}$ est entièrement située **en dessous** de sa tangente $T$, c’est-à-dire :\n' +
        '$$\n' +
        '\\forall x > 0, \\qquad x - 1 \\ge \\ln(x).\n' +
        '$$\n\n' +
        '**4. Primitive de $\\ln$ et aire $\\mathcal{A}_2$**\n\n' +
        'La fonction $L(x) = x\\ln(x) - x$ est dérivable sur $]0\\,;\\, +\\infty[$ et :\n' +
        '$$\n' +
        'L\'(x) = 1 \\cdot \\ln(x) + x \\cdot \\frac{1}{x} - 1 = \\ln(x) + 1 - 1 = \\ln(x).\n' +
        '$$\n' +
        '$L$ est bien une primitive de $\\ln$ sur $]0\\,;\\, +\\infty[$. Comme $x - 1 - \\ln(x) \\ge 0$ sur $[1\\,;\\, \\mathrm{e}]$, l’aire cherchée vaut :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\mathcal{A}_2 &= \\int_{1}^{\\mathrm{e}} \\big(x - 1 - \\ln(x)\\big)\\,\\mathrm{d}x \\\\\n' +
        '&= \\left[\\frac{x^2}{2} - x - (x\\ln(x) - x)\\right]_{1}^{\\mathrm{e}} = \\left[\\frac{x^2}{2} - x\\ln(x)\\right]_{1}^{\\mathrm{e}} \\\\\n' +
        '&= \\left(\\frac{\\mathrm{e}^2}{2} - \\mathrm{e}\\ln(\\mathrm{e})\\right) - \\left(\\frac{1}{2} - 1\\cdot\\ln(1)\\right) \\\\\n' +
        '&= \\frac{\\mathrm{e}^2 - 2\\mathrm{e} - 1}{2} \\approx 0{,}476\\text{ u.a.}\n' +
        '\\end{aligned}\n' +
        '$$',
      agregNote:
        'Sur la Partie A, admirez la formule générale d’Archimède pour l’aire comprise entre une parabole $ax^2 + bx + c$ et une sécante coupant en $x_1 < x_2$ : $\\mathcal{A} = \\frac{|a|}{6}(x_2 - x_1)^3$. Ici $\\frac{1}{6}(1 - (-2))^3 = \\frac{27}{6} = \\frac{9}{2}$ ! Un moyen de vérification foudroyant au brouillon.'
    },
    {
      id: 'ex-tle-9-6',
      level: 'tle-spe',
      chapterId: 'tle-9',
      title: 'Sommes de Riemann : preuve de $\\lim_{n \\to +\\infty} \\frac{1}{n}\\sum_{k=1}^{n} \\frac{1}{1 + k/n} = \\ln(2)$ (Défi Majorant)',
      difficulty: 4,
      duration: '28 min',
      tags: ['Sommes de Riemann', 'Encadrement d’intégrale', 'Méthode des rectangles', 'Défi Majorant'],
      statement:
        'Pour tout entier naturel $n \\ge 1$, on définit les deux sommes finies :\n' +
        '$$\n' +
        'S_n = \\frac{1}{n}\\sum_{k=1}^{n} \\frac{1}{1 + \\frac{k}{n}} = \\sum_{k=1}^{n} \\frac{1}{n + k} \\qquad \\text{et} \\qquad T_n = \\frac{1}{n}\\sum_{k=0}^{n-1} \\frac{1}{1 + \\frac{k}{n}} = \\sum_{k=0}^{n-1} \\frac{1}{n + k}.\n' +
        '$$\n' +
        'On introduit la fonction $f$ définie sur $[0\\,;\\, 1]$ par $f(x) = \\dfrac{1}{1 + x}$.\n\n' +
        '1. Justifier la monotonie de $f$ sur $[0\\,;\\, 1]$ et calculer la valeur exacte de $I = \\displaystyle \\int_0^1 f(x)\\,\\mathrm{d}x$.\n\n' +
        '2. Soit $n \\ge 1$ et soit $k \\in \\{0, 1, \\dots, n - 1\\}$. Démontrer que :\n' +
        '$$\n' +
        '\\frac{1}{n}\\, f\\!\\left(\\frac{k + 1}{n}\\right) \\le \\int_{\\frac{k}{n}}^{\\frac{k+1}{n}} f(x)\\,\\mathrm{d}x \\le \\frac{1}{n}\\, f\\!\\left(\\frac{k}{n}\\right).\n' +
        '$$\n' +
        '  Donner une interprétation géométrique de cet encadrement en termes de rectangles.\n\n' +
        '3. En sommant ces $n$ inégalités pour $k$ allant de $0$ à $n - 1$, démontrer que pour tout $n \\ge 1$ :\n' +
        '$$\n' +
        'S_n \\le \\ln(2) \\le T_n.\n' +
        '$$\n\n' +
        '4. Calculer simplement $T_n - S_n$ en fonction de $n$, en déduire que $\\displaystyle \\lim_{n \\to +\\infty} S_n = \\ln(2)$, et déterminer un entier $n$ garantissant que $S_n$ approche $\\ln(2)$ à $10^{-3}$ près.',
      hints: [
        'Pour la question 2, comme $f$ est **décroissante** sur $\\left[\\dfrac{k}{n}\\,;\\, \\dfrac{k+1}{n}\\right]$, pour tout $x$ de cet intervalle on a $f\\!\\left(\\dfrac{k+1}{n}\\right) \\le f(x) \\le f\\!\\left(\\dfrac{k}{n}\\right)$, puis on intègre sur cet intervalle de longueur $\\dfrac{1}{n}$ !',
        'Pour la question 4, écrivez côte à côte les termes de $T_n$ et de $S_n$ : presque tous les termes s’annulent (somme télescopique), il ne reste que le terme $k = 0$ de $T_n$ moins le terme $k = n$ de $S_n$ !'
      ],
      solution:
        '**1. Monotonie de $f$ et calcul de $I$**\n\n' +
        'La fonction $f(x) = \\dfrac{1}{1 + x}$ est dérivable sur $[0\\,;\\, 1]$ et $f\'(x) = -\\dfrac{1}{(1 + x)^2} < 0$, donc **$f$ est strictement décroissante** (et positive) sur $[0\\,;\\, 1]$.\n' +
        'Une primitive de $f$ sur $[0\\,;\\, 1]$ est $x \\mapsto \\ln(1 + x)$, d’où :\n' +
        '$$\n' +
        'I = \\int_0^1 \\frac{1}{1 + x}\\,\\mathrm{d}x = \\big[\\ln(1 + x)\\big]_0^1 = \\ln(2) - \\ln(1) = \\ln(2).\n' +
        '$$\n\n' +
        '**2. Encadrement élémentaire sur $\\left[\\dfrac{k}{n}\\,;\\, \\dfrac{k+1}{n}\\right]$**\n\n' +
        'Pour tout $x \\in \\left[\\dfrac{k}{n}\\,;\\, \\dfrac{k+1}{n}\\right]$, la décroissance de $f$ sur $[0\\,;\\, 1]$ implique :\n' +
        '$$\n' +
        'f\\!\\left(\\frac{k + 1}{n}\\right) \\le f(x) \\le f\\!\\left(\\frac{k}{n}\\right).\n' +
        '$$\n' +
        'Par croissance de l’intégrale (puisque $\\dfrac{k}{n} < \\dfrac{k+1}{n}$), en intégrant ces deux fonctions constantes sur un intervalle de largeur $\\dfrac{k+1}{n} - \\dfrac{k}{n} = \\dfrac{1}{n}$ :\n' +
        '$$\n' +
        '\\frac{1}{n}\\, f\\!\\left(\\frac{k + 1}{n}\\right) \\le \\int_{\\frac{k}{n}}^{\\frac{k+1}{n}} f(x)\\,\\mathrm{d}x \\le \\frac{1}{n}\\, f\\!\\left(\\frac{k}{n}\\right).\n' +
        '$$\n' +
        '*Interprétation géométrique :* l’aire sous la courbe $\\mathcal{C}_f$ sur $\\left[\\dfrac{k}{n}\\,;\\, \\dfrac{k+1}{n}\\right]$ est encadrée par l’aire du rectangle inscrit (de base $\\dfrac{1}{n}$ et de hauteur $f\\!\\left(\\dfrac{k+1}{n}\\right)$) et celle du rectangle circonscrit (de hauteur $f\\!\\left(\\dfrac{k}{n}\\right)$).\n\n' +
        '**3. Sommation et encadrement de $\\ln(2)$**\n\n' +
        'Sommons les $n$ encadrements précédents pour $k = 0, 1, \\dots, n - 1$ :\n' +
        '- à gauche, par changement d’indice $j = k + 1$, $\\displaystyle \\frac{1}{n}\\sum_{k=0}^{n-1} f\\!\\left(\\frac{k + 1}{n}\\right) = \\frac{1}{n}\\sum_{j=1}^{n} f\\!\\left(\\frac{j}{n}\\right) = S_n$ ;\n' +
        '- au centre, par la **relation de Chasles** généralisée, $\\displaystyle \\sum_{k=0}^{n-1} \\int_{\\frac{k}{n}}^{\\frac{k+1}{n}} f(x)\\,\\mathrm{d}x = \\int_0^1 f(x)\\,\\mathrm{d}x = \\ln(2)$ ;\n' +
        '- à droite, on reconnaît directement $T_n$.\n\n' +
        'On obtient donc, pour tout entier $n \\ge 1$ : **$S_n \\le \\ln(2) \\le T_n$**.\n\n' +
        '**4. Calcul de $T_n - S_n$, convergence et précision $10^{-3}$**\n\n' +
        'Tous les indices communs $k \\in \\{1, \\dots, n - 1\\}$ s’annulent dans la différence :\n' +
        '$$\n' +
        'T_n - S_n = \\frac{1}{n}\\big(f(0) - f(1)\\big) = \\frac{1}{n}\\left(1 - \\frac{1}{2}\\right) = \\frac{1}{2n}.\n' +
        '$$\n' +
        'Ainsi $T_n = S_n + \\dfrac{1}{2n}$. L’encadrement $S_n \\le \\ln(2) \\le S_n + \\dfrac{1}{2n}$ se réécrit :\n' +
        '$$\n' +
        '\\ln(2) - \\frac{1}{2n} \\le S_n \\le \\ln(2).\n' +
        '$$\n' +
        'Comme $\\lim_{n \\to +\\infty} \\left(\\ln(2) - \\dfrac{1}{2n}\\right) = \\ln(2)$, le **théorème des gendarmes** démontre que :\n' +
        '$$\n' +
        '\\lim_{n \\to +\\infty} \\frac{1}{n}\\sum_{k=1}^{n} \\frac{1}{1 + \\frac{k}{n}} = \\lim_{n \\to +\\infty} \\sum_{k=1}^{n} \\frac{1}{n + k} = \\ln(2).\n' +
        '$$\n' +
        'Enfin, $0 \\le \\ln(2) - S_n \\le \\dfrac{1}{2n}$, donc il suffit que $\\dfrac{1}{2n} \\le 10^{-3} \\iff 2n \\ge 1000 \\iff n \\ge 500$. À partir de **$n = 500$**, $S_n$ approche $\\ln(2)$ à $10^{-3}$ près.',
      agregNote:
        'Vous venez de redémontrer dans le cas monotone le célèbre **théorème des sommes de Riemann** : pour toute fonction continue $f$ sur $[a\\,;\\, b]$, $\\frac{b - a}{n}\\sum_{k=1}^{n} f\\!\\left(a + k\\frac{b-a}{n}\\right) \\to \\int_a^b f(x)\\,\\mathrm{d}x$. C’est l’un des théorèmes les plus utilisés de toute la classe préparatoire !'
    },

    // -------------------------------------------------------------------------
    // tle-10 : Vecteurs, droites et plans de l'espace — 4 exercices
    // -------------------------------------------------------------------------
    {
      id: 'ex-tle-10-3',
      level: 'tle-spe',
      chapterId: 'tle-10',
      title: 'Base de l’espace, indépendance linéaire et décomposition vectorielle 3D',
      difficulty: 1,
      duration: '15 min',
      tags: ['Espace 3D', 'Base de l’espace', 'Combinaison linéaire', 'Système 3x3'],
      statement:
        'Dans un repère $(O\\,;\\, \\vec{i}, \\vec{j}, \\vec{k})$ de l’espace, on considère les vecteurs :\n' +
        '$$\n' +
        '\\vec{u}\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}, \\qquad \\vec{v}\\begin{pmatrix} 0 \\\\ 1 \\\\ 1 \\end{pmatrix}, \\qquad \\vec{w}\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}, \\qquad \\vec{t}\\begin{pmatrix} 3 \\\\ 5 \\\\ 4 \\end{pmatrix}, \\qquad \\vec{s}\\begin{pmatrix} 2 \\\\ 5 \\\\ 3 \\end{pmatrix}.\n' +
        '$$\n\n' +
        '1. Démontrer que les vecteurs $\\vec{u}$, $\\vec{v}$ et $\\vec{w}$ sont linéairement indépendants (non coplanaires) et forment donc une **base** de l’espace.\n\n' +
        '2. Déterminer les coordonnées $(x\\,;\\, y\\,;\\, z)$ du vecteur $\\vec{t}$ dans la base $(\\vec{u}, \\vec{v}, \\vec{w})$, c’est-à-dire l’unique triplet de réels tel que $\\vec{t} = x\\vec{u} + y\\vec{v} + z\\vec{w}$.\n\n' +
        '3. Les trois vecteurs $\\vec{u}$, $\\vec{v}$ et $\\vec{s}$ forment-ils une base de l’espace ? Justifier avec précision.',
      hints: [
        'Pour prouver que $(\\vec{u}, \\vec{v}, \\vec{w})$ est une base de l’espace, traduisez $a\\vec{u} + b\\vec{v} + c\\vec{w} = \\vec{0}$ en système $3 \\times 3$ et montrez que son unique solution est $a = b = c = 0$ !',
        'Pour résoudre facilement le système symétrique $\\begin{cases} x + z = 3 \\\\ x + y = 5 \\\\ y + z = 4 \\end{cases}$, additionnez les trois équations membre à membre afin de trouver directement $x + y + z$ !'
      ],
      solution:
        '**1. Indépendance linéaire de $(\\vec{u}, \\vec{v}, \\vec{w})$**\n\n' +
        'Soient $a, b, c \\in \\mathbb{R}$ tels que $a\\vec{u} + b\\vec{v} + c\\vec{w} = \\vec{0}$. En passant aux coordonnées, cela équivaut au système :\n' +
        '$$\n' +
        '\\begin{cases} a + c = 0 & (L_1) \\\\ a + b = 0 & (L_2) \\\\ b + c = 0 & (L_3) \\end{cases}\n' +
        '$$\n' +
        'Additionnons les trois équations : $2(a + b + c) = 0 \\iff a + b + c = 0$.\n' +
        'En retranchant successivement $(L_1)$, $(L_2)$ et $(L_3)$ à l’égalité $a + b + c = 0$, on obtient :\n' +
        '$$\n' +
        'b = 0, \\qquad c = 0, \\qquad a = 0.\n' +
        '$$\n' +
        'La seule combinaison linéaire nulle de $\\vec{u}, \\vec{v}, \\vec{w}$ est la combinaison triviale : les trois vecteurs ne sont pas coplanaires et forment bien une **base de l’espace**.\n\n' +
        '**2. Décomposition de $\\vec{t}$ dans la base $(\\vec{u}, \\vec{v}, \\vec{w})$**\n\n' +
        'Cherchons $(x, y, z) \\in \\mathbb{R}^3$ tel que $\\vec{t} = x\\vec{u} + y\\vec{v} + z\\vec{w}$, soit :\n' +
        '$$\n' +
        '\\begin{cases} x + z = 3 & (L_1) \\\\ x + y = 5 & (L_2) \\\\ y + z = 4 & (L_3) \\end{cases}\n' +
        '$$\n' +
        'La somme $(L_1) + (L_2) + (L_3)$ donne $2(x + y + z) = 12 \\iff x + y + z = 6$. Par soustraction :\n' +
        '- $y = (x + y + z) - (x + z) = 6 - 3 = 3$ ;\n' +
        '- $z = (x + y + z) - (x + y) = 6 - 5 = 1$ ;\n' +
        '- $x = (x + y + z) - (y + z) = 6 - 4 = 2$.\n\n' +
        '*Vérification :* $2\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix} + 3\\begin{pmatrix} 0 \\\\ 1 \\\\ 1 \\end{pmatrix} + 1\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 2 + 0 + 1 \\\\ 2 + 3 + 0 \\\\ 0 + 3 + 1 \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ 5 \\\\ 4 \\end{pmatrix} = \\vec{t}$.\n' +
        'Ainsi **$\\vec{t} = 2\\vec{u} + 3\\vec{v} + \\vec{w}$** : ses coordonnées dans $(\\vec{u}, \\vec{v}, \\vec{w})$ sont **$(2\\,;\\, 3\\,;\\, 1)$**.\n\n' +
        '**3. La famille $(\\vec{u}, \\vec{v}, \\vec{s})$ est-elle une base ?**\n\n' +
        'Testons si $\\vec{s}$ est combinaison linéaire de $\\vec{u}$ et $\\vec{v}$, c’est-à-dire s’il existe $(\\alpha, \\beta) \\in \\mathbb{R}^2$ tel que $\\vec{s} = \\alpha\\vec{u} + \\beta\\vec{v}$ :\n' +
        '$$\n' +
        '\\begin{cases} \\alpha = 2 \\\\ \\alpha + \\beta = 5 \\\\ \\beta = 3 \\end{cases}\n' +
        '$$\n' +
        'Les trois équations sont compatibles simultanément pour $\\alpha = 2$ et $\\beta = 3$ (car $2 + 3 = 5$) : **$\\vec{s} = 2\\vec{u} + 3\\vec{v}$**.\n' +
        'Les vecteurs $\\vec{u}, \\vec{v}, \\vec{s}$ sont donc **coplanaires** (linéairement dépendants) : ils ne forment **pas** une base de l’espace.',
      agregNote:
        'En géométrie de l’espace, trois vecteurs forment une base si et seulement s’ils sont **non coplanaires**, ce qui équivaut à $a\\vec{u} + b\\vec{v} + c\\vec{w} = \\vec{0} \\implies a = b = c = 0$. Dès que vous voyez un système cyclique ($x + z$, $x + y$, $y + z$), additionnez toutes les lignes : c’est un gain de temps considérable.'
    },
    {
      id: 'ex-tle-10-4',
      level: 'tle-spe',
      chapterId: 'tle-10',
      title: 'Positions relatives de deux droites paramétrées : parallèles, sécantes et non coplanaires',
      difficulty: 2,
      duration: '20 min',
      tags: ['Espace 3D', 'Droites paramétrées', 'Positions relatives', 'Système linéaire'],
      statement:
        'Dans un repère $(O\\,;\\, \\vec{i}, \\vec{j}, \\vec{k})$ de l’espace, on considère la droite $(d_1)$ de représentation paramétrique :\n' +
        '$$\n' +
        '(d_1) : \\begin{cases} x = 1 + 2t \\\\ y = -1 + t \\\\ z = 3 - t \\end{cases} \\quad (t \\in \\mathbb{R}),\n' +
        '$$\n' +
        'ainsi que les trois droites $(d_2)$, $(d_3)$ et $(d_4)$ définies par :\n' +
        '$$\n' +
        '(d_2) : \\begin{cases} x = 4 - 4s \\\\ y = 2 - 2s \\\\ z = 1 + 2s \\end{cases} \\quad (s \\in \\mathbb{R}), \\qquad\n' +
        '(d_3) : \\begin{cases} x = 4 + u \\\\ y = 3 - 2u \\\\ z = u \\end{cases} \\quad (u \\in \\mathbb{R}), \\qquad\n' +
        '(d_4) : \\begin{cases} x = 4 + v \\\\ y = 3 - 2v \\\\ z = 2 + v \\end{cases} \\quad (v \\in \\mathbb{R}).\n' +
        '$$\n\n' +
        'Étudier méthodiquement la position relative de la droite $(d_1)$ avec chacune des droites :\n' +
        '1. $(d_2)$ ;\n' +
        '2. $(d_3)$ (préciser l’éventuel point d’intersection) ;\n' +
        '3. $(d_4)$.',
      hints: [
        'Toujours commencer par comparer les **vecteurs directeurs** ! S’ils sont colinéaires, les droites sont parallèles (strictement ou confondues : il suffit de tester si un point de l’une appartient à l’autre).',
        'Si les vecteurs directeurs ne sont **pas** colinéaires, les droites sont soit **sécantes** (système à $3$ équations et $2$ inconnues compatible), soit **non coplanaires** (système incompatible).'
      ],
      solution:
        'Un vecteur directeur de $(d_1)$ est $\\vec{u}_1\\begin{pmatrix} 2 \\\\ 1 \\\\ -1 \\end{pmatrix}$.\n\n' +
        '**1. Position relative de $(d_1)$ et $(d_2)$**\n\n' +
        'Un vecteur directeur de $(d_2)$ est $\\vec{u}_2\\begin{pmatrix} -4 \\\\ -2 \\\\ 2 \\end{pmatrix}$. On observe immédiatement que :\n' +
        '$$\n' +
        '\\vec{u}_2 = -2\\vec{u}_1.\n' +
        '$$\n' +
        'Les vecteurs directeurs sont colinéaires : $(d_1)$ et $(d_2)$ sont **parallèles**. Reste à savoir si elles sont confondues ou strictement parallèles.\n' +
        'Prenons le point $B_2(4\\,;\\, 2\\,;\\, 1) \\in (d_2)$ (correspondant à $s = 0$) et testons si $B_2 \\in (d_1)$ :\n' +
        '$$\n' +
        '\\begin{cases} 1 + 2t = 4 \\\\ -1 + t = 2 \\\\ 3 - t = 1 \\end{cases} \\iff \\begin{cases} t = \\frac{3}{2} \\\\ t = 3 \\\\ t = 2 \\end{cases}\n' +
        '$$\n' +
        'Le système est incompatible ($\\dfrac{3}{2} \\neq 3$), donc $B_2 \\notin (d_1)$. Conclusion : **$(d_1)$ et $(d_2)$ sont strictement parallèles**.\n\n' +
        '**2. Position relative de $(d_1)$ et $(d_3)$**\n\n' +
        'Un vecteur directeur de $(d_3)$ est $\\vec{u}_3\\begin{pmatrix} 1 \\\\ -2 \\\\ 1 \\end{pmatrix}$. Les rapports des deux premières coordonnées sont $\\dfrac{1}{2} \\neq \\dfrac{-2}{1}$ : $\\vec{u}_1$ et $\\vec{u}_3$ ne sont **pas colinéaires**, donc $(d_1)$ et $(d_3)$ ne sont pas parallèles.\n' +
        'Cherchons un éventuel point d’intersection en résolvant le système d’inconnues $(t, u)$ :\n' +
        '$$\n' +
        '\\begin{cases} 1 + 2t = 4 + u & (L_1) \\\\ -1 + t = 3 - 2u & (L_2) \\\\ 3 - t = u & (L_3) \\end{cases}\n' +
        '$$\n' +
        'De $(L_3)$ on tire $t = 3 - u$. En substituant dans $(L_1)$ :\n' +
        '$$\n' +
        '1 + 2(3 - u) = 4 + u \\iff 7 - 2u = 4 + u \\iff 3u = 3 \\iff u = 1,\n' +
        '$$\n' +
        'ce qui donne $t = 3 - 1 = 2$.\n' +
        'Vérifions impérativement dans $(L_2)$ :\n' +
        '- membre de gauche : $-1 + 2 = 1$ ;\n' +
        '- membre de droite : $3 - 2(1) = 1$.\n' +
        'L’équation $(L_2)$ est satisfaite ! Les droites **$(d_1)$ et $(d_3)$ sont sécantes** en l’unique point **$I(5\\,;\\, 1\\,;\\, 1)$** (coplanaires).\n\n' +
        '**3. Position relative de $(d_1)$ et $(d_4)$**\n\n' +
        'Un vecteur directeur de $(d_4)$ est $\\vec{u}_4\\begin{pmatrix} 1 \\\\ -2 \\\\ 1 \\end{pmatrix} = \\vec{u}_3$, non colinéaire à $\\vec{u}_1$. Testons l’intersection :\n' +
        '$$\n' +
        '\\begin{cases} 1 + 2t = 4 + v & (L_1) \\\\ -1 + t = 3 - 2v & (L_2) \\\\ 3 - t = 2 + v & (L_3) \\end{cases}\n' +
        '$$\n' +
        'De $(L_3)$ on tire $t = 1 - v$. En substituant dans $(L_1)$ :\n' +
        '$$\n' +
        '1 + 2(1 - v) = 4 + v \\iff 3 - 2v = 4 + v \\iff 3v = -1 \\iff v = -\\frac{1}{3},\n' +
        '$$\n' +
        'd’où $t = 1 - \\left(-\\dfrac{1}{3}\\right) = \\dfrac{4}{3}$.\n' +
        'Vérifions dans $(L_2)$ :\n' +
        '- membre de gauche : $-1 + \\dfrac{4}{3} = \\dfrac{1}{3}$ ;\n' +
        '- membre de droite : $3 - 2\\left(-\\dfrac{1}{3}\\right) = \\dfrac{11}{3} \\neq \\dfrac{1}{3}$.\n' +
        'Le système n’a aucune solution : $(d_1)$ et $(d_4)$ n’ont aucun point commun et ne sont pas parallèles, elles sont donc **non coplanaires**.',
      agregNote:
        'Retenez l’arbre de décision absolu en 3D : (1) Tester la colinéarité des vecteurs directeurs $\\to$ si oui, parallèles (tester un point pour confondues vs strictement parallèles) ; (2) si non, résoudre le système avec **deux paramètres distincts** $\\to$ compatible = sécantes (donc coplanaires), incompatible = non coplanaires.'
    },
    {
      id: 'ex-tle-10-5',
      level: 'tle-spe',
      chapterId: 'tle-10',
      title: 'Section plane d’un tétraèdre dans un repère de l’espace et droites concourantes',
      difficulty: 3,
      duration: '22 min',
      tags: ['Tétraèdre', 'Repère 3D', 'Section plane', 'Théorème du toit'],
      statement:
        'Soit $ABCD$ un tétraèdre. On munit l’espace du repère $(A\\,;\\, \\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD})$ (non nécessairement orthonormé).\n' +
        'On note $I$ le milieu de l’arête $[AB]$, $J$ le milieu de l’arête $[AC]$, et $K$ le point de l’arête $[BD]$ défini par $\\overrightarrow{BK} = \\dfrac{1}{3}\\overrightarrow{BD}$.\n\n' +
        '1. Déterminer les coordonnées des sommets $A, B, C, D$ ainsi que celles des points $I, J, K$ dans ce repère.\n\n' +
        '2. Démontrer que les droites $(IJ)$ et $(BC)$ sont parallèles.\n\n' +
        '3. À l’aide du **théorème du toit** (ou d’une représentation paramétrique), déterminer la droite d’intersection du plan $(IJK)$ avec le plan $(BCD)$, puis trouver les coordonnées exactes du point $L$, intersection du plan $(IJK)$ avec l’arête $[CD]$. Quelle est la nature du quadrilatère $IJLK$ (section du tétraèdre par le plan $(IJK)$) ?\n\n' +
        '4. Démontrer que les trois droites $(IK)$, $(JL)$ et $(AD)$ sont concourantes en un point $M$ dont on précisera les coordonnées et la position géométrique par rapport au segment $[AD]$.',
      hints: [
        'Pour les coordonnées de $K$, utilisez la relation de Chasles $\\overrightarrow{AK} = \\overrightarrow{AB} + \\dfrac{1}{3}(\\overrightarrow{AD} - \\overrightarrow{AB}) = \\dfrac{2}{3}\\overrightarrow{AB} + \\dfrac{1}{3}\\overrightarrow{AD}$ !',
        'À la question 3, comme $(IJ) \\parallel (BC)$ avec $(IJ) \\subset (IJK)$ et $(BC) \\subset (BCD)$, le théorème du toit impose que l’intersection $(IJK) \\cap (BCD)$ est la droite passant par $K$ et dirigée par $\\overrightarrow{BC}$ !'
      ],
      solution:
        '**1. Coordonnées dans le repère $(A\\,;\\, \\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD})$**\n\n' +
        'Par définition du repère : $A(0\\,;\\, 0\\,;\\, 0)$, $B(1\\,;\\, 0\\,;\\, 0)$, $C(0\\,;\\, 1\\,;\\, 0)$ et $D(0\\,;\\, 0\\,;\\, 1)$.\n' +
        '- $I$ milieu de $[AB]$ : **$I\\!\\left(\\dfrac{1}{2}\\,;\\, 0\\,;\\, 0\\right)$**.\n' +
        '- $J$ milieu de $[AC]$ : **$J\\!\\left(0\\,;\\, \\dfrac{1}{2}\\,;\\, 0\\right)$**.\n' +
        '- $\\overrightarrow{AK} = \\overrightarrow{AB} + \\dfrac{1}{3}\\overrightarrow{BD} = \\overrightarrow{AB} + \\dfrac{1}{3}(\\overrightarrow{AD} - \\overrightarrow{AB}) = \\dfrac{2}{3}\\overrightarrow{AB} + \\dfrac{1}{3}\\overrightarrow{AD}$, donc **$K\\!\\left(\\dfrac{2}{3}\\,;\\, 0\\,;\\, \\dfrac{1}{3}\\right)$**.\n\n' +
        '**2. Parallélisme de $(IJ)$ et $(BC)$**\n\n' +
        'On calcule $\\overrightarrow{IJ}\\begin{pmatrix} -1/2 \\\\ 1/2 \\\\ 0 \\end{pmatrix}$ et $\\overrightarrow{BC}\\begin{pmatrix} -1 \\\\ 1 \\\\ 0 \\end{pmatrix}$.\n' +
        'Ainsi $\\overrightarrow{IJ} = \\dfrac{1}{2}\\overrightarrow{BC}$ : les vecteurs sont colinéaires, donc **$(IJ) \\parallel (BC)$** *(ce que confirme aussi le théorème des milieux dans le triangle $ABC$)*.\n\n' +
        '**3. Intersection $(IJK) \\cap (BCD)$, point $L$ et nature de la section**\n\n' +
        'Les plans $(IJK)$ et $(BCD)$ contiennent respectivement les droites parallèles $(IJ)$ et $(BC)$, et possèdent le point commun $K$ (avec $I \\notin (BCD)$, donc les deux plans sont sécants).\n' +
        'D’après le **théorème du toit**, leur droite d’intersection $(\\Delta)$ est la droite passant par $K$ et parallèle à $(BC)$, donc de vecteur directeur $\\overrightarrow{BC}\\begin{pmatrix} -1 \\\\ 1 \\\\ 0 \\end{pmatrix}$.\n' +
        'Une représentation paramétrique de $(\\Delta)$ est :\n' +
        '$$\n' +
        '(\\Delta) : \\begin{cases} x = \\frac{2}{3} - t \\\\ y = t \\\\ z = \\frac{1}{3} \\end{cases} \\quad (t \\in \\mathbb{R}).\n' +
        '$$\n' +
        'Or la droite $(CD)$, passant par $C(0\\,;\\, 1\\,;\\, 0)$ et dirigée par $\\overrightarrow{CD}\\begin{pmatrix} 0 \\\\ -1 \\\\ 1 \\end{pmatrix}$, admet pour représentation paramétrique :\n' +
        '$$\n' +
        '(CD) : \\begin{cases} x = 0 \\\\ y = 1 - s \\\\ z = s \\end{cases} \\quad (s \\in \\mathbb{R}).\n' +
        '$$\n' +
        'Le point $L = (\\Delta) \\cap (CD)$ vérifie $\\dfrac{2}{3} - t = 0 \\iff t = \\dfrac{2}{3}$ et $s = \\dfrac{1}{3}$ (ce qui donne bien $y = \\dfrac{2}{3} = 1 - \\dfrac{1}{3}$).\n' +
        'Comme $s = \\dfrac{1}{3} \\in [0\\,;\\, 1]$, $L$ appartient bien au segment $[CD]$ et ses coordonnées sont **$L\\!\\left(0\\,;\\, \\dfrac{2}{3}\\,;\\, \\dfrac{1}{3}\\right)$** (soit $\\overrightarrow{CL} = \\dfrac{1}{3}\\overrightarrow{CD}$).\n' +
        'Enfin, $\\overrightarrow{KL}\\begin{pmatrix} -2/3 \\\\ 2/3 \\\\ 0 \\end{pmatrix} = \\dfrac{4}{3}\\overrightarrow{IJ}$ : les côtés $[IJ]$ et $[KL]$ sont parallèles mais de longueurs inégales ($KL = \\dfrac{4}{3}IJ$), donc la section $IJLK$ est un **trapèze** (non parallélogramme).\n\n' +
        '**4. Concours des droites $(IK)$, $(JL)$ et $(AD)$**\n\n' +
        'On a $\\overrightarrow{IK}\\begin{pmatrix} 1/6 \\\\ 0 \\\\ 1/3 \\end{pmatrix}$, colinéaire à $\\vec{u}\\begin{pmatrix} 1 \\\\ 0 \\\\ 2 \\end{pmatrix}$, d’où la représentation paramétrique de $(IK)$ :\n' +
        '$$\n' +
        '(IK) : \\begin{cases} x = \\frac{1}{2} + \\lambda \\\\ y = 0 \\\\ z = 2\\lambda \\end{cases} \\quad (\\lambda \\in \\mathbb{R}).\n' +
        '$$\n' +
        'La droite $(AD)$ est caractérisée par $x = 0$ et $y = 0$. L’intersection de $(IK)$ et $(AD)$ s’obtient pour $\\dfrac{1}{2} + \\lambda = 0 \\iff \\lambda = -\\dfrac{1}{2}$, donnant le point **$M(0\\,;\\, 0\\,;\\, -1)$**.\n' +
        'Vérifions que $M \\in (JL)$ : on calcule $\\overrightarrow{JL}\\begin{pmatrix} 0 \\\\ 1/6 \\\\ 1/3 \\end{pmatrix}$ et $\\overrightarrow{JM}\\begin{pmatrix} 0 \\\\ -1/2 \\\\ -1 \\end{pmatrix}$.\n' +
        'On constate exactement que $\\overrightarrow{JM} = -3\\overrightarrow{JL}$ : les points $J, L, M$ sont alignés, donc $M \\in (JL)$.\n' +
        'Conclusion : les trois droites **$(IK)$, $(JL)$ et $(AD)$ sont concourantes en $M(0\\,;\\, 0\\,;\\, -1)$**, qui vérifie $\\overrightarrow{AM} = -\\overrightarrow{AD}$ (autrement dit, $A$ est le **milieu** du segment $[DM]$).',
      agregNote:
        'Notez que cet exercice n’utilise **aucun produit scalaire** ni aucune notion d’orthogonalité : tout est purement **affine** (repère quelconque $(A\\,;\\, \\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD})$). Choisir un tel repère adapté au tétraèdre transforme un problème délicat de géométrie synthétique 3D en calculs algébriques élémentaires !'
    },
    {
      id: 'ex-tle-10-6',
      level: 'tle-spe',
      chapterId: 'tle-10',
      title: 'Droite passant par un point et sécante à deux droites non coplanaires (Défi Majorant)',
      difficulty: 4,
      duration: '28 min',
      tags: ['Espace 3D', 'Droites non coplanaires', 'Existence et unicité', 'Défi Majorant'],
      statement:
        'Dans un repère $(O\\,;\\, \\vec{i}, \\vec{j}, \\vec{k})$ de l’espace, on donne le point $A(1\\,;\\, 2\\,;\\, 3)$ et les deux droites :\n' +
        '$$\n' +
        '(d_1) : \\begin{cases} x = 2 + t \\\\ y = 1 - t \\\\ z = 1 + 2t \\end{cases} \\quad (t \\in \\mathbb{R}) \\qquad \\text{et} \\qquad (d_2) : \\begin{cases} x = s \\\\ y = 3 + s \\\\ z = 2 - s \\end{cases} \\quad (s \\in \\mathbb{R}).\n' +
        '$$\n' +
        'On cherche s’il existe une droite $(\\Delta)$ passant par $A$ et sécante simultanément à $(d_1)$ et à $(d_2)$.\n\n' +
        '1. Démontrer que les droites $(d_1)$ et $(d_2)$ sont non coplanaires et vérifier que $A \\notin (d_1)$ et $A \\notin (d_2)$.\n\n' +
        '2. On note $\\mathcal{P}_1$ le plan défini par le point $A$ et la droite $(d_1)$, et $B_1(2\\,;\\, 1\\,;\\, 1) \\in (d_1)$.\n' +
        '- a) Justifier que toute droite $(\\Delta)$ passant par $A$ et coupant $(d_1)$ en un point $M$ et $(d_2)$ en un point $N$ est nécessairement incluse dans le plan $\\mathcal{P}_1$, et qu’en particulier $N \\in \\mathcal{P}_1 \\cap (d_2)$.\n' +
        '- b) En cherchant les réels $s, \\alpha, \\beta$ tels que $\\overrightarrow{AN_s} = \\alpha\\overrightarrow{AB_1} + \\beta\\vec{u}_1$ (où $N_s$ est le point de $(d_2)$ de paramètre $s$ et $\\vec{u}_1$ un vecteur directeur de $(d_1)$), démontrer que $\\mathcal{P}_1$ et $(d_2)$ se coupent en un unique point $N$ dont on donnera les coordonnées.\n\n' +
        '3. Donner une représentation paramétrique de la droite $(\\Delta) = (AN)$, démontrer qu’elle coupe bien $(d_1)$ en un point $M$ à déterminer, puis conclure sur l’existence et l’unicité de la droite $(\\Delta)$.',
      hints: [
        'Observez attentivement les coordonnées de $\\overrightarrow{AB_1}\\begin{pmatrix} 1 \\\\ -1 \\\\ -2 \\end{pmatrix}$ et $\\vec{u}_1\\begin{pmatrix} 1 \\\\ -1 \\\\ 2 \\end{pmatrix}$ : pour toute combinaison $\\alpha\\overrightarrow{AB_1} + \\beta\\vec{u}_1$, la somme de la première et de la deuxième coordonnée est toujours nulle !',
        'Une fois $N$ trouvé, il est **indispensable** de vérifier que la droite $(AN)$ n’est pas parallèle à $(d_1)$ (dans le plan $\\mathcal{P}_1$, deux droites peuvent être parallèles !) : calculez donc explicitement le point d’intersection $M = (AN) \\cap (d_1)$ !'
      ],
      solution:
        '**1. Non-coplanarité de $(d_1)$ et $(d_2)$, et position de $A$**\n\n' +
        '- Un vecteur directeur de $(d_1)$ est $\\vec{u}_1\\begin{pmatrix} 1 \\\\ -1 \\\\ 2 \\end{pmatrix}$ et un vecteur directeur de $(d_2)$ est $\\vec{u}_2\\begin{pmatrix} 1 \\\\ 1 \\\\ -1 \\end{pmatrix}$. Ils ne sont clairement pas colinéaires (car $\\dfrac{1}{1} \\neq \\dfrac{-1}{1}$).\n' +
        '- Cherchons $(d_1) \\cap (d_2)$ :\n' +
        '$$\n' +
        '\\begin{cases} 2 + t = s & (L_1) \\\\ 1 - t = 3 + s & (L_2) \\\\ 1 + 2t = 2 - s & (L_3) \\end{cases}\n' +
        '$$\n' +
        '  En sommant $(L_1) + (L_2)$, on obtient $3 = 3 + 2s \\iff s = 0$, d’où $t = -2$ par $(L_1)$. Or dans $(L_3)$ : $1 + 2(-2) = -3 \\neq 2 - 0 = 2$. Le système est incompatible : **$(d_1)$ et $(d_2)$ sont non coplanaires**.\n' +
        '- $A(1\\,;\\, 2\\,;\\, 3) \\in (d_1)$ imposerait $2 + t = 1 \\implies t = -1$, d’où $z = 1 + 2(-1) = -1 \\neq 3$ : $A \\notin (d_1)$.\n' +
        '- $A(1\\,;\\, 2\\,;\\, 3) \\in (d_2)$ imposerait $s = 1$, d’où $y = 3 + 1 = 4 \\neq 2$ : $A \\notin (d_2)$.\n\n' +
        '**2. Analyse par le plan $\\mathcal{P}_1 = (A, d_1)$ et point $N = \\mathcal{P}_1 \\cap (d_2)$**\n\n' +
        '- **a)** Comme $A \\notin (d_1)$, le point $A$ et la droite $(d_1)$ déterminent un unique plan $\\mathcal{P}_1$. Si une droite $(\\Delta)$ passe par $A$ et coupe $(d_1)$ en $M$ (distinct de $A$), alors $(\\Delta)$ possède deux points distincts $A$ et $M$ dans $\\mathcal{P}_1$, donc **$\\Delta \\subset \\mathcal{P}_1$**. Dès lors, le point $N \\in (\\Delta) \\cap (d_2)$ appartient nécessairement à **$\\mathcal{P}_1 \\cap (d_2)$**.\n\n' +
        '- **b)** Le plan $\\mathcal{P}_1$ passe par $A$ et est dirigé par les deux vecteurs non colinéaires $\\overrightarrow{AB_1}\\begin{pmatrix} 1 \\\\ -1 \\\\ -2 \\end{pmatrix}$ et $\\vec{u}_1\\begin{pmatrix} 1 \\\\ -1 \\\\ 2 \\end{pmatrix}$.\n' +
        '  Pour le point courant $N_s(s\\,;\\, 3 + s\\,;\\, 2 - s)$ de $(d_2)$, on a $\\overrightarrow{AN_s}\\begin{pmatrix} s - 1 \\\\ 1 + s \\\\ -1 - s \\end{pmatrix}$.\n' +
        '  $N_s \\in \\mathcal{P}_1$ si et seulement s’il existe $(\\alpha, \\beta) \\in \\mathbb{R}^2$ tel que $\\overrightarrow{AN_s} = \\alpha\\overrightarrow{AB_1} + \\beta\\vec{u}_1$, soit :\n' +
        '$$\n' +
        '\\begin{cases} s - 1 = \\alpha + \\beta & (L_1) \\\\ 1 + s = -\\alpha - \\beta & (L_2) \\\\ -1 - s = -2\\alpha + 2\\beta & (L_3) \\end{cases}\n' +
        '$$\n' +
        '  En additionnant $(L_1) + (L_2)$, les inconnues $\\alpha$ et $\\beta$ s’éliminent immédiatement : $2s = 0 \\iff s = 0$.\n' +
        '  Il reste alors $\\begin{cases} \\alpha + \\beta = -1 \\\\ -2\\alpha + 2\\beta = -1 \\end{cases}$, qui admet l’unique solution $\\alpha = -\\dfrac{1}{4}$ et $\\beta = -\\dfrac{3}{4}$.\n' +
        '  Ainsi $\\mathcal{P}_1$ et $(d_2)$ sont sécants en l’unique point **$N(0\\,;\\, 3\\,;\\, 2)$** (pour $s = 0$).\n\n' +
        '**3. Synthèse : droite $(\\Delta) = (AN)$ et intersection $M$ avec $(d_1)$**\n\n' +
        'La seule droite candidate est $(\\Delta) = (AN)$, de vecteur directeur $\\overrightarrow{AN}\\begin{pmatrix} -1 \\\\ 1 \\\\ -1 \\end{pmatrix}$ (ou son opposé $\\vec{v}\\begin{pmatrix} 1 \\\\ -1 \\\\ 1 \\end{pmatrix}$), d’où sa représentation paramétrique :\n' +
        '$$\n' +
        '(\\Delta) : \\begin{cases} x = 1 + k \\\\ y = 2 - k \\\\ z = 3 + k \\end{cases} \\quad (k \\in \\mathbb{R}).\n' +
        '$$\n' +
        'Comme $\\vec{v}\\begin{pmatrix} 1 \\\\ -1 \\\\ 1 \\end{pmatrix}$ et $\\vec{u}_1\\begin{pmatrix} 1 \\\\ -1 \\\\ 2 \\end{pmatrix}$ ne sont pas colinéaires et que $(\\Delta)$ et $(d_1)$ sont toutes deux incluses dans le même plan $\\mathcal{P}_1$, elles sont nécessairement sécantes ! Calculons leur point d’intersection $M$ :\n' +
        '$$\n' +
        '\\begin{cases} 1 + k = 2 + t \\\\ 2 - k = 1 - t \\\\ 3 + k = 1 + 2t \\end{cases} \\iff \\begin{cases} k = t + 1 \\\\ 2 - (t + 1) = 1 - t \\text{ (toujours vraie !)} \\\\ 3 + (t + 1) = 1 + 2t \\end{cases} \\iff \\begin{cases} t = 3 \\\\ k = 4. \\end{cases}\n' +
        '$$\n' +
        'Le point d’intersection avec $(d_1)$ est donc **$M(5\\,;\\, -2\\,;\\, 7)$**.\n' +
        '*(Garde-fou : $\\overrightarrow{AM}\\begin{pmatrix} 4 \\\\ -4 \\\\ 4 \\end{pmatrix} = -4\\overrightarrow{AN}$, les points $A, M, N$ sont bien alignés !)*\n\n' +
        '**Conclusion :** il existe une **unique** droite $(\\Delta)$ passant par $A$ et sécante à la fois à $(d_1)$ et à $(d_2)$ ; c’est la droite $(AN)$ de représentation paramétrique $x = 1 + k$, $y = 2 - k$, $z = 3 + k$ ($k \\in \\mathbb{R}$), coupant $(d_1)$ en $M(5\\,;\\, -2\\,;\\, 7)$ et $(d_2)$ en $N(0\\,;\\, 3\\,;\\, 2)$.',
      agregNote:
        'Ce grand classique de géométrie projective et de CPGE illustre la puissance du raisonnement par **analyse–synthèse** : géométriquement, $(\\Delta)$ est simplement la droite d’intersection des deux plans $\\mathcal{P}_1 = (A, d_1)$ et $\\mathcal{P}_2 = (A, d_2)$ ! Il existe une exception géométrique subtile : lorsque $(AN)$ est parallèle à $(d_1)$ (ou $(d_2)$), il n’y a **aucune** solution — d’où l’importance cruciale de la vérification finale en question 3.'
    },

    // -------------------------------------------------------------------------
    // tle-11 : Orthogonalité et distances dans l'espace — 4 exercices
    // -------------------------------------------------------------------------
    {
      id: 'ex-tle-11-3',
      level: 'tle-spe',
      chapterId: 'tle-11',
      title: 'Plan médiateur d’un segment, orthogonalité et parallélisme de deux plans',
      difficulty: 1,
      duration: '15 min',
      tags: ['Espace 3D', 'Plan médiateur', 'Vecteur normal', 'Plans perpendiculaires'],
      statement:
        'Dans un repère orthonormé $(O\\,;\\, \\vec{i}, \\vec{j}, \\vec{k})$ de l’espace, on considère les deux points $A(1\\,;\\, -2\\,;\\, 3)$ et $B(5\\,;\\, 2\\,;\\, -1)$.\n\n' +
        '1. Calculer les coordonnées du milieu $I$ du segment $[AB]$ et celles du vecteur $\\overrightarrow{AB}$.\n\n' +
        '2. Déterminer une équation cartésienne simplifiée du **plan médiateur** $\\mathcal{P}$ du segment $[AB]$ (le plan passant par $I$ et orthogonal à la droite $(AB)$), puis vérifier que l’équivalence géométrique $M(x\\,;\\, y\\,;\\, z) \\in \\mathcal{P} \\iff MA^2 = MB^2$ conduit exactement à la même équation.\n\n' +
        '3. On considère les deux plans :\n' +
        '$$\n' +
        '\\mathcal{Q}_1 : 2x - y + z - 5 = 0 \\qquad \\text{et} \\qquad \\mathcal{Q}_2 : -3x - 3y + 3z + 1 = 0.\n' +
        '$$\n' +
        '  Démontrer que $\\mathcal{P}$ et $\\mathcal{Q}_1$ sont **perpendiculaires**, et que $\\mathcal{P}$ et $\\mathcal{Q}_2$ sont **strictement parallèles**.',
      hints: [
        'Pour simplifier l’équation cartésienne du plan médiateur $\\mathcal{P}$, choisissez un vecteur normal colinéaire à $\\overrightarrow{AB}$ à coordonnées plus simples (en divisant par $4$ !).',
        'Deux plans de vecteurs normaux $\\vec{n}$ et $\\vec{n}\'$ sont **perpendiculaires** si et seulement si $\\vec{n} \\cdot \\vec{n}\' = 0$, et **parallèles** si et seulement si $\\vec{n}$ et $\\vec{n}\'$ sont colinéaires !'
      ],
      solution:
        '**1. Milieu $I$ et vecteur $\\overrightarrow{AB}$**\n\n' +
        '- Les coordonnées du milieu $I$ de $[AB]$ sont :\n' +
        '$$\n' +
        'I\\!\\left(\\frac{1 + 5}{2}\\,;\\, \\frac{-2 + 2}{2}\\,;\\, \\frac{3 + (-1)}{2}\\right) = I(3\\,;\\, 0\\,;\\, 1).\n' +
        '$$\n' +
        '- Le vecteur $\\overrightarrow{AB}$ a pour coordonnées $\\overrightarrow{AB}\\begin{pmatrix} 5 - 1 \\\\ 2 - (-2) \\\\ -1 - 3 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ 4 \\\\ -4 \\end{pmatrix}$.\n\n' +
        '**2. Équation cartésienne du plan médiateur $\\mathcal{P}$**\n\n' +
        '- *Méthode 1 (vecteur normal et point $I$) :* le vecteur $\\overrightarrow{AB}$ étant normal à $\\mathcal{P}$, le vecteur colinéaire $\\vec{n} = \\dfrac{1}{4}\\overrightarrow{AB}\\begin{pmatrix} 1 \\\\ 1 \\\\ -1 \\end{pmatrix}$ est également normal à $\\mathcal{P}$.\n' +
        '  Le plan $\\mathcal{P}$ admet donc une équation de la forme $x + y - z + d = 0$. Comme $I(3\\,;\\, 0\\,;\\, 1) \\in \\mathcal{P}$ :\n' +
        '$$\n' +
        '3 + 0 - 1 + d = 0 \\iff d = -2.\n' +
        '$$\n' +
        '  Une équation cartésienne simplifiée du plan médiateur $\\mathcal{P}$ est donc : **$x + y - z - 2 = 0$**.\n\n' +
        '- *Méthode 2 (caractérisation par l’équidistance $MA^2 = MB^2$) :* pour tout $M(x\\,;\\, y\\,;\\, z)$,\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'MA^2 = MB^2 &\\iff (x - 1)^2 + (y + 2)^2 + (z - 3)^2 = (x - 5)^2 + (y - 2)^2 + (z + 1)^2 \\\\\n' +
        '&\\iff -2x + 1 + 4y + 4 - 6z + 9 = -10x + 25 - 4y + 4 + 2z + 1 \\\\\n' +
        '&\\iff 8x + 8y - 8z + 14 - 30 = 0 \\\\\n' +
        '&\\iff 8x + 8y - 8z - 16 = 0 \\iff x + y - z - 2 = 0.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '  Les termes quadratiques $x^2, y^2, z^2$ s’éliminent et l’on retrouve exactement l’équation **$x + y - z - 2 = 0$**.\n\n' +
        '**3. Positions relatives de $\\mathcal{P}$ avec $\\mathcal{Q}_1$ et $\\mathcal{Q}_2$**\n\n' +
        '- **Plans $\\mathcal{P}$ et $\\mathcal{Q}_1$ :** un vecteur normal à $\\mathcal{P}$ est $\\vec{n}\\begin{pmatrix} 1 \\\\ 1 \\\\ -1 \\end{pmatrix}$ et un vecteur normal à $\\mathcal{Q}_1$ est $\\vec{n}_1\\begin{pmatrix} 2 \\\\ -1 \\\\ 1 \\end{pmatrix}$. Calculons leur produit scalaire (en repère orthonormé) :\n' +
        '$$\n' +
        '\\vec{n} \\cdot \\vec{n}_1 = 1 \\times 2 + 1 \\times (-1) + (-1) \\times 1 = 2 - 1 - 1 = 0.\n' +
        '$$\n' +
        '  Les vecteurs normaux sont orthogonaux : **les plans $\\mathcal{P}$ et $\\mathcal{Q}_1$ sont perpendiculaires**.\n\n' +
        '- **Plans $\\mathcal{P}$ et $\\mathcal{Q}_2$ :** un vecteur normal à $\\mathcal{Q}_2$ est $\\vec{n}_2\\begin{pmatrix} -3 \\\\ -3 \\\\ 3 \\end{pmatrix} = -3\\vec{n}$.\n' +
        '  Les vecteurs normaux étant colinéaires, $\\mathcal{P}$ et $\\mathcal{Q}_2$ sont **parallèles**. Testons si le point $I(3\\,;\\, 0\\,;\\, 1) \\in \\mathcal{P}$ appartient à $\\mathcal{Q}_2$ :\n' +
        '$$\n' +
        '-3(3) - 3(0) + 3(1) + 1 = -9 + 3 + 1 = -5 \\neq 0.\n' +
        '$$\n' +
        '  Donc $I \\notin \\mathcal{Q}_2$ : **les plans $\\mathcal{P}$ et $\\mathcal{Q}_2$ sont strictement parallèles**.',
      agregNote:
        'Pensez à toujours vérifier que le repère est **orthonormé** avant d’utiliser $ax + by + cz + d = 0$ avec le vecteur normal $\\vec{n}(a, b, c)$ et la formule analytique du produit scalaire $xx\' + yy\' + zz\'$ ! Si le repère n’est pas orthonormé, ces formules ne sont plus valables.'
    },
    {
      id: 'ex-tle-11-4',
      level: 'tle-spe',
      chapterId: 'tle-11',
      title: 'Intersection droite–plan, projeté orthogonal, distance et symétrique dans l’espace',
      difficulty: 2,
      duration: '18 min',
      tags: ['Espace 3D', 'Intersection droite-plan', 'Projeté orthogonal', 'Distance point-plan'],
      statement:
        'Dans un repère orthonormé $(O\\,;\\, \\vec{i}, \\vec{j}, \\vec{k})$, on considère le plan $\\mathcal{P}$, la droite $(d)$ et le point $S$ définis par :\n' +
        '$$\n' +
        '\\mathcal{P} : 2x - y + 2z - 6 = 0, \\qquad (d) : \\begin{cases} x = 1 + t \\\\ y = -2 + 3t \\\\ z = 4 - t \\end{cases} \\quad (t \\in \\mathbb{R}), \\qquad S(5\\,;\\, -2\\,;\\, 6).\n' +
        '$$\n\n' +
        '1. Démontrer que la droite $(d)$ et le plan $\\mathcal{P}$ sont sécants, puis déterminer les coordonnées exactes de leur point d’intersection $K$.\n\n' +
        '2. Déterminer une représentation paramétrique de la droite $(\\Delta)$ passant par $S$ et orthogonale au plan $\\mathcal{P}$, puis en déduire les coordonnées du projeté orthogonal $H$ de $S$ sur $\\mathcal{P}$.\n\n' +
        '3. Calculer la distance $SH$ de deux façons (directement par les coordonnées de $\\overrightarrow{SH}$, puis à l’aide de la formule de la distance d’un point à un plan).\n\n' +
        '4. Déterminer les coordonnées du point $S\'$, symétrique orthogonal de $S$ par rapport au plan $\\mathcal{P}$.',
      hints: [
        'Une droite de vecteur directeur $\\vec{u}$ et un plan de vecteur normal $\\vec{n}$ sont sécants si et seulement si $\\vec{u} \\cdot \\vec{n} \\neq 0$ (sinon la droite est parallèle au plan ou incluse dans le plan).',
        'Le symétrique orthogonal $S\'$ de $S$ par rapport à $\\mathcal{P}$ est caractérisé par le fait que le projeté orthogonal $H$ est le **milieu** du segment $[SS\']$, soit $\\overrightarrow{HS\'} = \\overrightarrow{SH}$ !'
      ],
      solution:
        '**1. Intersection de la droite $(d)$ et du plan $\\mathcal{P}$**\n\n' +
        'Un vecteur directeur de $(d)$ est $\\vec{u}\\begin{pmatrix} 1 \\\\ 3 \\\\ -1 \\end{pmatrix}$ et un vecteur normal à $\\mathcal{P}$ est $\\vec{n}\\begin{pmatrix} 2 \\\\ -1 \\\\ 2 \\end{pmatrix}$.\n' +
        'Calculons leur produit scalaire :\n' +
        '$$\n' +
        '\\vec{u} \\cdot \\vec{n} = 1 \\times 2 + 3 \\times (-1) + (-1) \\times 2 = 2 - 3 - 2 = -3 \\neq 0.\n' +
        '$$\n' +
        'Les vecteurs $\\vec{u}$ et $\\vec{n}$ ne sont pas orthogonaux : **$(d)$ et $\\mathcal{P}$ sont donc sécants** en un unique point $K$.\n' +
        'Substituons les coordonnées paramétriques d’un point de $(d)$ dans l’équation de $\\mathcal{P}$ :\n' +
        '$$\n' +
        '2(1 + t) - (-2 + 3t) + 2(4 - t) - 6 = 0 \\iff 2 + 2t + 2 - 3t + 8 - 2t - 6 = 0 \\iff 6 - 3t = 0 \\iff t = 2.\n' +
        '$$\n' +
        'En remplaçant $t = 2$ dans $(d)$, on obtient **$K(3\\,;\\, 4\\,;\\, 2)$**.\n' +
        '*(Vérification : $2(3) - 4 + 2(2) - 6 = 6 - 4 + 4 - 6 = 0$.)*\n\n' +
        '**2. Projeté orthogonal $H$ de $S(5\\,;\\, -2\\,;\\, 6)$ sur $\\mathcal{P}$**\n\n' +
        'La droite $(\\Delta)$ passant par $S$ et orthogonale à $\\mathcal{P}$ est dirigée par le vecteur normal $\\vec{n}\\begin{pmatrix} 2 \\\\ -1 \\\\ 2 \\end{pmatrix}$, d’où sa représentation paramétrique :\n' +
        '$$\n' +
        '(\\Delta) : \\begin{cases} x = 5 + 2s \\\\ y = -2 - s \\\\ z = 6 + 2s \\end{cases} \\quad (s \\in \\mathbb{R}).\n' +
        '$$\n' +
        'Le projeté orthogonal $H$ est l’unique point d’intersection $(\\Delta) \\cap \\mathcal{P}$ :\n' +
        '$$\n' +
        '2(5 + 2s) - (-2 - s) + 2(6 + 2s) - 6 = 0 \\iff 10 + 4s + 2 + s + 12 + 4s - 6 = 0 \\iff 9s + 18 = 0 \\iff s = -2.\n' +
        '$$\n' +
        'D’où les coordonnées du projeté orthogonal : **$H(1\\,;\\, 0\\,;\\, 2)$**.\n' +
        '*(Vérification : $2(1) - 0 + 2(2) - 6 = 0$.)*\n\n' +
        '**3. Distance $SH$ par deux méthodes**\n\n' +
        '- *Méthode 1 (directement via $\\overrightarrow{SH}$) :* $\\overrightarrow{SH}\\begin{pmatrix} 1 - 5 \\\\ 0 - (-2) \\\\ 2 - 6 \\end{pmatrix} = \\begin{pmatrix} -4 \\\\ 2 \\\\ -4 \\end{pmatrix} = -2\\vec{n}$, donc :\n' +
        '$$\n' +
        'SH = \\sqrt{(-4)^2 + 2^2 + (-4)^2} = \\sqrt{16 + 4 + 16} = \\sqrt{36} = 6.\n' +
        '$$\n' +
        '- *Méthode 2 (formule de la distance point–plan) :*\n' +
        '$$\n' +
        'd(S, \\mathcal{P}) = \\frac{|2x_S - y_S + 2z_S - 6|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{|2(5) - (-2) + 2(6) - 6|}{\\sqrt{9}} = \\frac{|18|}{3} = 6.\n' +
        '$$\n' +
        'Les deux méthodes concordent parfaitement : **$SH = 6$**.\n\n' +
        '**4. Symétrique orthogonal $S\'$ de $S$ par rapport à $\\mathcal{P}$**\n\n' +
        '$H$ est le milieu du segment $[SS\']$, donc $x_{S\'} = 2x_H - x_S$, $y_{S\'} = 2y_H - y_S$ et $z_{S\'} = 2z_H - z_S$ (ce qui correspond également au paramètre $2s = -4$ sur la droite $(\\Delta)$) :\n' +
        '$$\n' +
        'x_{S\'} = 2(1) - 5 = -3, \\qquad y_{S\'} = 2(0) - (-2) = 2, \\qquad z_{S\'} = 2(2) - 6 = -2.\n' +
        '$$\n' +
        'Le symétrique orthogonal est **$S\'(-3\\,;\\, 2\\,;\\, -2)$**.',
      agregNote:
        'Remarquez un contrôle ultra-rapide sur le symétrique $S\'$ : si $f(x, y, z) = 2x - y + 2z - 6$, on a $f(S) = +18$, $f(H) = 0$ et $f(S\') = 2(-3) - 2 + 2(-2) - 6 = -18 = -f(S)$. Les valeurs algébriques de l’équation du plan en deux points symétriques sont toujours **opposées** !'
    },
    {
      id: 'ex-tle-11-5',
      level: 'tle-spe',
      chapterId: 'tle-11',
      title: 'Intersection de deux plans sécants : droite d’intersection et projeté orthogonal',
      difficulty: 3,
      duration: '22 min',
      tags: ['Espace 3D', 'Intersection de plans', 'Représentation paramétrique', 'Orthogonalité'],
      statement:
        'Dans un repère orthonormé $(O\\,;\\, \\vec{i}, \\vec{j}, \\vec{k})$, on considère les deux plans :\n' +
        '$$\n' +
        '\\mathcal{P}_1 : x + 2y - z - 3 = 0 \\qquad \\text{et} \\qquad \\mathcal{P}_2 : 2x - y + z - 4 = 0.\n' +
        '$$\n\n' +
        '1. Démontrer que les plans $\\mathcal{P}_1$ et $\\mathcal{P}_2$ sont sécants selon une droite $(\\Delta)$. Les deux plans sont-ils perpendiculaires ?\n\n' +
        '2. En choisissant $x = t$ ($t \\in \\mathbb{R}$) comme paramètre, déterminer une représentation paramétrique de la droite d’intersection $(\\Delta) = \\mathcal{P}_1 \\cap \\mathcal{P}_2$.\n\n' +
        '3. Vérifier qu’un vecteur directeur $\\vec{u}$ de $(\\Delta)$ est bien orthogonal simultanément aux vecteurs normaux $\\vec{n}_1$ de $\\mathcal{P}_1$ et $\\vec{n}_2$ de $\\mathcal{P}_2$. Justifier géométriquement pourquoi cette double orthogonalité devait impérativement avoir lieu.\n\n' +
        '4. Soit le point $B(3\\,;\\, 3\\,;\\, 0)$. Déterminer une équation cartésienne du plan $\\mathcal{R}$ passant par $B$ et orthogonal à $(\\Delta)$, puis en déduire les coordonnées du projeté orthogonal $H$ de $B$ sur $(\\Delta)$ et la distance exacte $BH$.',
      hints: [
        'Pour éliminer $z$ immédiatement dans le système $\\begin{cases} x + 2y - z = 3 \\\\ 2x - y + z = 4 \\end{cases}$, additionnez simplement les deux lignes $(L_1) + (L_2)$ : vous exprimez $y$ directement en fonction de $x = t$, puis $z$ via $(L_1)$ !',
        'Pour la question 4, le plan $\\mathcal{R}$ orthogonal à $(\\Delta)$ a justement pour vecteur normal le vecteur directeur $\\vec{u}$ de $(\\Delta)$, et le projeté orthogonal $H$ de $B$ sur $(\\Delta)$ est l’unique point d’intersection $(\\Delta) \\cap \\mathcal{R}$ !'
      ],
      solution:
        '**1. Plans sécants et test de perpendicularité**\n\n' +
        'Des vecteurs normaux respectifs à $\\mathcal{P}_1$ et $\\mathcal{P}_2$ sont :\n' +
        '$$\n' +
        '\\vec{n}_1\\begin{pmatrix} 1 \\\\ 2 \\\\ -1 \\end{pmatrix} \\qquad \\text{et} \\qquad \\vec{n}_2\\begin{pmatrix} 2 \\\\ -1 \\\\ 1 \\end{pmatrix}.\n' +
        '$$\n' +
        '- Les deux premières coordonnées ne sont pas proportionnelles ($\\dfrac{2}{1} = 2 \\neq \\dfrac{-1}{2}$) : $\\vec{n}_1$ et $\\vec{n}_2$ ne sont pas colinéaires, donc **$\\mathcal{P}_1$ et $\\mathcal{P}_2$ ne sont pas parallèles ; ils sont sécants selon une droite $(\\Delta)$**.\n' +
        '- Produit scalaire : $\\vec{n}_1 \\cdot \\vec{n}_2 = 1(2) + 2(-1) + (-1)(1) = 2 - 2 - 1 = -1 \\neq 0$. Les deux plans ne sont donc **pas perpendiculaires**.\n\n' +
        '**2. Représentation paramétrique de $(\\Delta) = \\mathcal{P}_1 \\cap \\mathcal{P}_2$**\n\n' +
        'Un point $M(x\\,;\\, y\\,;\\, z)$ appartient à $(\\Delta)$ si et seulement si ses coordonnées vérifient le système :\n' +
        '$$\n' +
        '\\begin{cases} x + 2y - z = 3 & (L_1) \\\\ 2x - y + z = 4 & (L_2) \\end{cases}\n' +
        '$$\n' +
        'En formant $(L_1) + (L_2)$, la variable $z$ s’élimine :\n' +
        '$$\n' +
        '3x + y = 7 \\iff y = 7 - 3x.\n' +
        '$$\n' +
        'Posons $x = t$ ($t \\in \\mathbb{R}$). On obtient alors $y = 7 - 3t$, et en reportant dans $(L_1)$ :\n' +
        '$$\n' +
        'z = x + 2y - 3 = t + 2(7 - 3t) - 3 = 11 - 5t.\n' +
        '$$\n' +
        '*Vérification dans $(L_2)$ :* $2t - (7 - 3t) + (11 - 5t) - 4 = (2 + 3 - 5)t + (-7 + 11 - 4) = 0$ pour tout $t \\in \\mathbb{R}$.\n' +
        'Une représentation paramétrique de $(\\Delta)$ est donc :\n' +
        '$$\n' +
        '(\\Delta) : \\begin{cases} x = t \\\\ y = 7 - 3t \\\\ z = 11 - 5t \\end{cases} \\quad (t \\in \\mathbb{R}).\n' +
        '$$\n\n' +
        '**3. Double orthogonalité du vecteur directeur $\\vec{u}$**\n\n' +
        'Un vecteur directeur de $(\\Delta)$ est $\\vec{u}\\begin{pmatrix} 1 \\\\ -3 \\\\ -5 \\end{pmatrix}$. Calculons les produits scalaires :\n' +
        '- $\\vec{u} \\cdot \\vec{n}_1 = 1(1) + (-3)(2) + (-5)(-1) = 1 - 6 + 5 = 0$ ;\n' +
        '- $\\vec{u} \\cdot \\vec{n}_2 = 1(2) + (-3)(-1) + (-5)(1) = 2 + 3 - 5 = 0$.\n\n' +
        'Géométriquement, la droite $(\\Delta)$ est incluse à la fois dans $\\mathcal{P}_1$ et dans $\\mathcal{P}_2$ : son vecteur directeur $\\vec{u}$ est donc nécessairement orthogonal à tout vecteur normal à $\\mathcal{P}_1$ **et** à tout vecteur normal à $\\mathcal{P}_2$.\n\n' +
        '**4. Plan orthogonal $\\mathcal{R}$, projeté orthogonal $H$ de $B(3\\,;\\, 3\\,;\\, 0)$ et distance $BH$**\n\n' +
        '- Le plan $\\mathcal{R}$ orthogonal à $(\\Delta)$ admet $\\vec{u}\\begin{pmatrix} 1 \\\\ -3 \\\\ -5 \\end{pmatrix}$ comme vecteur normal, donc une équation de la forme $x - 3y - 5z + d = 0$.\n' +
        '  Comme $B(3\\,;\\, 3\\,;\\, 0) \\in \\mathcal{R}$, on a $3 - 3(3) - 5(0) + d = 0 \\iff d = 6$, d’où **$\\mathcal{R} : x - 3y - 5z + 6 = 0$**.\n' +
        '- Le projeté orthogonal $H$ de $B$ sur $(\\Delta)$ est l’unique point d’intersection $(\\Delta) \\cap \\mathcal{R}$ :\n' +
        '$$\n' +
        't - 3(7 - 3t) - 5(11 - 5t) + 6 = 0 \\iff (1 + 9 + 25)t + (-21 - 55 + 6) = 0 \\iff 35t - 70 = 0 \\iff t = 2.\n' +
        '$$\n' +
        '  Pour $t = 2$, on trouve **$H(2\\,;\\, 1\\,;\\, 1)$**.\n' +
        '- Le vecteur $\\overrightarrow{BH}$ a pour coordonnées $\\begin{pmatrix} -1 \\\\ -2 \\\\ 1 \\end{pmatrix}$, d’où la distance exacte de $B$ à la droite $(\\Delta)$ :\n' +
        '$$\n' +
        'BH = \\sqrt{(-1)^2 + (-2)^2 + 1^2} = \\sqrt{6}.\n' +
        '$$',
      agregNote:
        'La question 3 est un **garde-fou d’or** au Bac : chaque fois que vous calculez la droite d’intersection de deux plans, prenez 5 secondes pour vérifier que $\\vec{u} \\cdot \\vec{n}_1 = 0$ et $\\vec{u} \\cdot \\vec{n}_2 = 0$, et que le point de base $(0\\,;\\, 7\\,;\\, 11)$ vérifie les deux équations de plans. En cas d’erreur de signe dans la résolution du système, ce contrôle la repère immédiatement !'
    },
    {
      id: 'ex-tle-11-6',
      level: 'tle-spe',
      chapterId: 'tle-11',
      title: 'Sphère tangente à un plan, point de tangence et cercle d’intersection (Défi Majorant)',
      difficulty: 4,
      duration: '25 min',
      tags: ['Espace 3D', 'Sphère', 'Plan tangent', 'Section plane', 'Défi Majorant'],
      statement:
        'Dans un repère orthonormé $(O\\,;\\, \\vec{i}, \\vec{j}, \\vec{k})$, on considère l’ensemble $\\mathcal{S}$ des points $M(x\\,;\\, y\\,;\\, z)$ vérifiant l’équation :\n' +
        '$$\n' +
        'x^2 + y^2 + z^2 - 4x + 2y - 6z + 5 = 0,\n' +
        '$$\n' +
        'ainsi que le plan $\\mathcal{P}$ d’équation cartésienne $2x - 2y + z = 0$.\n\n' +
        '1. Par mise sous forme canonique, démontrer que $\\mathcal{S}$ est une sphère dont on précisera les coordonnées du centre $\\Omega$ et le rayon $R$.\n\n' +
        '2. Calculer la distance $d(\\Omega, \\mathcal{P})$ du centre $\\Omega$ au plan $\\mathcal{P}$, et en déduire que le plan $\\mathcal{P}$ est **tangent** à la sphère $\\mathcal{S}$.\n\n' +
        '3. Déterminer les coordonnées exactes du **point de tangence** $T$ entre la sphère $\\mathcal{S}$ et le plan $\\mathcal{P}$.\n\n' +
        '4. Pour tout paramètre réel $m$, on note $\\mathcal{Q}_m$ le plan parallèle à $\\mathcal{P}$ d’équation $2x - 2y + z + m = 0$.\n' +
        '- a) Déterminer l’ensemble des valeurs de $m$ pour lesquelles $\\mathcal{Q}_m$ coupe la sphère $\\mathcal{S}$ (préciser en particulier la seconde valeur de $m$ donnant un plan tangent, ainsi que son point de tangence $T\'$).\n' +
        '- b) Pour $m = -3$, démontrer que l’intersection $\\mathcal{S} \\cap \\mathcal{Q}_{-3}$ est un cercle dont on déterminera le centre $H$ et le rayon exact $r$.',
      hints: [
        'Pour la question 1, regroupez par variable : $x^2 - 4x = (x - 2)^2 - 4$, $y^2 + 2y = (y + 1)^2 - 1$, $z^2 - 6z = (z - 3)^2 - 9$ !',
        'Si $d = d(\\Omega, \\mathcal{Q}_m) < R$, tout point $M \\in \\mathcal{S} \\cap \\mathcal{Q}_m$ vérifie $\\Omega H \\perp HM$ (où $H$ est le projeté orthogonal de $\\Omega$ sur $\\mathcal{Q}_m$), donc par le théorème de Pythagore : $HM^2 = \\Omega M^2 - \\Omega H^2 = R^2 - d^2$ !'
      ],
      solution:
        '**1. Centre et rayon de la sphère $\\mathcal{S}$**\n\n' +
        'Regroupons les termes en $x$, $y$ et $z$ sous forme canonique :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'x^2 + y^2 + z^2 - 4x + 2y - 6z + 5 = 0 &\\iff (x - 2)^2 - 4 + (y + 1)^2 - 1 + (z - 3)^2 - 9 + 5 = 0 \\\\\n' +
        '&\\iff (x - 2)^2 + (y + 1)^2 + (z - 3)^2 = 9 = 3^2.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'L’ensemble $\\mathcal{S}$ est donc la **sphère de centre $\\Omega(2\\,;\\, -1\\,;\\, 3)$ et de rayon $R = 3$**.\n\n' +
        '**2. Tangence du plan $\\mathcal{P}$ à la sphère $\\mathcal{S}$**\n\n' +
        'Un vecteur normal à $\\mathcal{P} : 2x - 2y + z = 0$ est $\\vec{n}\\begin{pmatrix} 2 \\\\ -2 \\\\ 1 \\end{pmatrix}$, de norme $\\|\\vec{n}\\| = \\sqrt{2^2 + (-2)^2 + 1^2} = \\sqrt{9} = 3$.\n' +
        'La distance du centre $\\Omega(2\\,;\\, -1\\,;\\, 3)$ au plan $\\mathcal{P}$ vaut :\n' +
        '$$\n' +
        'd(\\Omega, \\mathcal{P}) = \\frac{|2(2) - 2(-1) + 3|}{3} = \\frac{|4 + 2 + 3|}{3} = \\frac{9}{3} = 3 = R.\n' +
        '$$\n' +
        'Puisque $d(\\Omega, \\mathcal{P}) = R$, le plan $\\mathcal{P}$ possède un unique point commun avec $\\mathcal{S}$ : **$\\mathcal{P}$ est tangent à la sphère $\\mathcal{S}$**.\n\n' +
        '**3. Point de tangence $T$**\n\n' +
        'Le point de tangence $T$ est le projeté orthogonal de $\\Omega$ sur $\\mathcal{P}$, c’est-à-dire l’intersection de $\\mathcal{P}$ avec la droite $(\\Omega T)$ passant par $\\Omega$ et dirigée par $\\vec{n}$ :\n' +
        '$$\n' +
        '(\\Omega T) : \\begin{cases} x = 2 + 2t \\\\ y = -1 - 2t \\\\ z = 3 + t \\end{cases} \\quad (t \\in \\mathbb{R}).\n' +
        '$$\n' +
        'En injectant dans $2x - 2y + z = 0$ :\n' +
        '$$\n' +
        '2(2 + 2t) - 2(-1 - 2t) + (3 + t) = 0 \\iff 9 + 9t = 0 \\iff t = -1.\n' +
        '$$\n' +
        'On obtient le point de tangence **$T(0\\,;\\, 1\\,;\\, 2)$**.\n' +
        '*(Vérification : $2(0) - 2(1) + 2 = 0$ donc $T \\in \\mathcal{P}$, et $\\Omega T^2 = (-2)^2 + 2^2 + (-1)^2 = 9 = R^2$ donc $T \\in \\mathcal{S}$.)*\n\n' +
        '**4. Famille de plans parallèles $\\mathcal{Q}_m : 2x - 2y + z + m = 0$**\n\n' +
        '- **a) Condition d’intersection :** la distance de $\\Omega$ à $\\mathcal{Q}_m$ vaut :\n' +
        '$$\n' +
        'd(\\Omega, \\mathcal{Q}_m) = \\frac{|2(2) - 2(-1) + 3 + m|}{3} = \\frac{|9 + m|}{3}.\n' +
        '$$\n' +
        '  Le plan $\\mathcal{Q}_m$ coupe $\\mathcal{S}$ si et seulement si $d(\\Omega, \\mathcal{Q}_m) \\le R = 3$, soit :\n' +
        '$$\n' +
        '|9 + m| \\le 9 \\iff -9 \\le 9 + m \\le 9 \\iff -18 \\le m \\le 0.\n' +
        '$$\n' +
        '  Les deux cas de tangence ($d = 3$) correspondent aux bornes $m = 0$ (plan $\\mathcal{P}$, point $T(0\\,;\\, 1\\,;\\, 2)$) et **$m = -18$** (plan $\\mathcal{Q}_{-18}$, point $T\'$ diamétralement opposé à $T$ sur $\\mathcal{S}$, obtenu pour $t = +1$ sur $(\\Omega T)$, soit **$T\'(4\\,;\\, -3\\,;\\, 4)$**).\n\n' +
        '- **b) Cas $m = -3$ :** on a $d = d(\\Omega, \\mathcal{Q}_{-3}) = \\dfrac{|9 - 3|}{3} = 2 < 3 = R$.\n' +
        '  Soit $H$ le projeté orthogonal de $\\Omega$ sur $\\mathcal{Q}_{-3}$. Pour tout point $M \\in \\mathcal{Q}_{-3}$, le triangle $\\Omega HM$ est rectangle en $H$, donc par le théorème de Pythagore :\n' +
        '$$\n' +
        'M \\in \\mathcal{S} \\cap \\mathcal{Q}_{-3} \\iff \\Omega M^2 = R^2 \\iff \\Omega H^2 + HM^2 = 9 \\iff HM^2 = 9 - 2^2 = 5 \\iff HM = \\sqrt{5}.\n' +
        '$$\n' +
        '  L’intersection $\\mathcal{S} \\cap \\mathcal{Q}_{-3}$ est donc le **cercle** du plan $\\mathcal{Q}_{-3}$ de rayon **$r = \\sqrt{5}$** et de centre $H$ obtenu en injectant $(\\Omega T)$ dans $2x - 2y + z - 3 = 0$ :\n' +
        '$$\n' +
        '9 + 9t - 3 = 0 \\iff t = -\\frac{2}{3} \\implies H\\!\\left(\\frac{2}{3}\\,;\\, \\frac{1}{3}\\,;\\, \\frac{7}{3}\\right).\n' +
        '$$',
      agregNote:
        'Retenez cette propriété fondamentale de géométrie euclidienne 3D : tout plan tangent en $T$ à une sphère de centre $\\Omega$ est orthogonal au rayon $[\\Omega T]$, et les deux plans tangents parallèles à une même direction découpent un diamètre $[TT\']$ dont $\\Omega$ est exactement le milieu ($\\frac{T + T\'}{2} = (2\\,;\\, -1\\,;\\, 3) = \\Omega$ !).'
    },

    // -------------------------------------------------------------------------
    // tle-12 : Succession d'épreuves indépendantes et loi binomiale — 3 exercices
    // -------------------------------------------------------------------------
    {
      id: 'ex-tle-12-2',
      level: 'tle-spe',
      chapterId: 'tle-12',
      title: 'Schéma de Bernoulli, calcul de $P(a \\le X \\le b)$ et intervalle de fluctuation à $95\\,\\%$',
      difficulty: 1,
      duration: '16 min',
      tags: ['Loi binomiale', 'Probabilités cumulées', 'Intervalle de fluctuation', 'Prise de décision'],
      statement:
        'On lance $20$ fois de suite, de façon indépendante, une pièce de monnaie supposée équilibrée. On note $X$ la variable aléatoire égale au nombre de « Pile » obtenus.\n\n' +
        'On donne ci-dessous un extrait du tableau des probabilités cumulées $P(X \\le k)$ (arrondies à $10^{-4}$) :\n\n' +
        '| $k$ | $4$ | $5$ | $6$ | $7$ | $12$ | $13$ | $14$ | $15$ |\n' +
        '| --- | --- | --- | --- | --- | --- | --- | --- | --- |\n' +
        '| $P(X \\le k)$ | $0{,}0059$ | $0{,}0207$ | $0{,}0577$ | $0{,}1316$ | $0{,}8684$ | $0{,}9423$ | $0{,}9793$ | $0{,}9941$ |\n\n' +
        '1. Justifier rigoureusement la loi de probabilité suivie par $X$, puis calculer $E(X)$, $V(X)$ et $\\sigma(X)$ (arrondi à $10^{-3}$).\n\n' +
        '2. Calculer la probabilité exacte $P(X = 10)$ (puis son arrondi à $10^{-4}$). À l’aide du tableau, calculer ensuite $P(8 \\le X \\le 12)$ et $P(X \\ge 13)$.\n\n' +
        '3. Déterminer le plus petit entier $a$ tel que $P(X \\le a) > 0{,}025$ et le plus petit entier $b$ tel que $P(X \\le b) \\ge 0{,}975$. En déduire $P(a \\le X \\le b)$.\n\n' +
        '4. Un joueur lance une pièce $20$ fois et obtient $16$ fois « Pile ». Peut-on remettre en doute l’équilibre de cette pièce au seuil de risque de $5\\,\\%$ ? Justifier.',
      hints: [
        'Piège classique des variables discrètes : $P(8 \\le X \\le 12) = P(X \\le 12) - P(X \\le 7)$ (et surtout **pas** $P(X \\le 8)$ !), et $P(X \\ge 13) = 1 - P(X \\le 12)$ !',
        'L’intervalle $[a\\,;\\, b]$ construit à la question 3 est un intervalle de fluctuation (en effectif) au seuil d’au moins $95\\,\\%$ : si l’observation $16$ se situe hors de $[a\\,;\\, b]$, on rejette l’hypothèse d’équilibre au risque de $5\\,\\%$.'
      ],
      solution:
        '**1. Loi de $X$, espérance, variance et écart-type**\n\n' +
        'On répète $n = 20$ fois, de manière **identique et indépendante**, une épreuve de Bernoulli à deux issues : « obtenir Pile » (succès, de probabilité $p = 0{,}5$) ou « obtenir Face » (échec, $1 - p = 0{,}5$).\n' +
        'La variable aléatoire $X$ comptant le nombre de succès suit la **loi binomiale $\\mathcal{B}(20\\,;\\, 0{,}5)$**.\n' +
        '- $E(X) = np = 20 \\times 0{,}5 = 10$ ;\n' +
        '- $V(X) = np(1 - p) = 20 \\times 0{,}5 \\times 0{,}5 = 5$ ;\n' +
        '- $\\sigma(X) = \\sqrt{V(X)} = \\sqrt{5} \\approx 2{,}236$.\n\n' +
        '**2. Calculs de probabilités**\n\n' +
        '- *Probabilité ponctuelle $P(X = 10)$ :*\n' +
        '$$\n' +
        'P(X = 10) = \\binom{20}{10} (0{,}5)^{10}(0{,}5)^{10} = \\frac{184\\,756}{2^{20}} = \\frac{184\\,756}{1\\,048\\,576} \\approx 0{,}1762.\n' +
        '$$\n' +
        '- *Probabilité d’encadrement $P(8 \\le X \\le 12)$ :* comme $X$ est à valeurs entières, l’événement $(8 \\le X \\le 12)$ est obtenu en retirant $(X \\le 7)$ à $(X \\le 12)$ :\n' +
        '$$\n' +
        'P(8 \\le X \\le 12) = P(X \\le 12) - P(X \\le 7) \\approx 0{,}8684 - 0{,}1316 = 0{,}7368.\n' +
        '$$\n' +
        '- *Probabilité de queue $P(X \\ge 13)$ :* par passage à l’événement contraire,\n' +
        '$$\n' +
        'P(X \\ge 13) = 1 - P(X \\le 12) \\approx 1 - 0{,}8684 = 0{,}1316.\n' +
        '$$\n\n' +
        '**3. Détermination de l’intervalle $[a\\,;\\, b]$ au seuil de $95\\,\\%$**\n\n' +
        '- D’après le tableau, $P(X \\le 5) \\approx 0{,}0207 \\le 0{,}025$ et $P(X \\le 6) \\approx 0{,}0577 > 0{,}025$, donc **$a = 6$**.\n' +
        '- De même, $P(X \\le 13) \\approx 0{,}9423 < 0{,}975$ et $P(X \\le 14) \\approx 0{,}9793 \\ge 0{,}975$, donc **$b = 14$**.\n' +
        '- Calculons la probabilité associée :\n' +
        '$$\n' +
        'P(6 \\le X \\le 14) = P(X \\le 14) - P(X \\le 5) \\approx 0{,}9793 - 0{,}0207 = 0{,}9586 \\ge 0{,}95.\n' +
        '$$\n' +
        '  *(En fréquences, l’intervalle de fluctuation au seuil de $95\\,\\%$ est $\\left[\\frac{6}{20}\\,;\\, \\frac{14}{20}\\right] = [0{,}30\\,;\\, 0{,}70]$.)*\n\n' +
        '**4. Prise de décision pour $16$ « Pile » observés**\n\n' +
        'Sous l’hypothèse que la pièce est équilibrée, le nombre de « Pile » appartient à $[6\\,;\\, 14]$ avec une probabilité d’environ $95{,}86\\,\\%$.\n' +
        'Comme le nombre observé $16 \\notin [6\\,;\\, 14]$, **on rejette l’hypothèse selon laquelle la pièce est équilibrée au seuil de risque de $5\\,\\%$**.',
      agregNote:
        'Remarquez la symétrie parfaite de $\\mathcal{B}(20\\,;\\, 0{,}5)$ autour de $E(X) = 10$ : $a = 10 - 4 = 6$ et $b = 10 + 4 = 14$, et $P(X \\ge 13) = P(X \\le 7) \\approx 0{,}1316$. Vérifier que $P(X \\le k) + P(X \\le 19 - k) = 1$ est un excellent moyen de contrôler une lecture de table !'
    },
    {
      id: 'ex-tle-12-3',
      level: 'tle-spe',
      chapterId: 'tle-12',
      title: 'Surréservation aérienne (overbooking) : seuil maximal de billets et espérance de gain',
      difficulty: 3,
      duration: '22 min',
      tags: ['Loi binomiale', 'Surréservation', 'Optimisation', 'Modélisation'],
      statement:
        'Une compagnie aérienne exploite un avion régional de **$50$ places**. Les statistiques montrent que chaque passager ayant réservé un billet se présente à l’embarquement avec une probabilité $p = 0{,}9$ (soit un taux de désistement de $10\\,\\%$), les comportements des passagers étant supposés mutuellement indépendants.\n' +
        'Pour compenser les désistements, la compagnie vend $n$ billets ($n \\ge 50$). On note $X_n$ le nombre de passagers qui se présentent à l’embarquement et $Y_n = n - X_n$ le nombre de passagers qui se désistent.\n\n' +
        '1. Préciser les lois de probabilité suivies par $X_n$ et $Y_n$. Expliquer pourquoi l’événement de surréservation $(X_n > 50)$ équivaut à $(Y_n \\le n - 51)$.\n\n' +
        '2. Calculer (à $10^{-4}$ près) la probabilité de surréservation $P(X_n > 50)$ pour $n = 51$, $n = 52$ et $n = 53$.\n\n' +
        '3. La direction impose que la probabilité de devoir refuser au moins un passager reste **strictement inférieure à $5\\,\\%$**. Quel est le nombre maximal de billets que la compagnie peut vendre ?\n\n' +
        '4. *Bilan économique :* chaque billet est vendu $200$ € (non remboursable en cas de désistement) et chaque passager refusé à l’embarquement entraîne une indemnité forfaitaire de $800$ €. Calculer le bénéfice moyen (espérance de recette nette) pour $n = 50$, puis pour $n = 52$, et conclure.',
      hints: [
        'Passer au nombre de désistements $Y_n \\sim \\mathcal{B}(n\\,;\\, 0{,}1)$ simplifie radicalement les calculs : pour $n = 52$, $P(X_{52} > 50) = P(Y_{52} \\le 1) = P(Y_{52} = 0) + P(Y_{52} = 1)$ ne comporte que deux termes !',
        'Pour la question 4 avec $n = 52$, la recette des ventes est certaine ($52 \\times 200 = 10\\,400$ €) ; seul le nombre $D$ de passagers refusés est aléatoire : $D = 1$ lorsque $Y_{52} = 1$ et $D = 2$ lorsque $Y_{52} = 0$ !'
      ],
      solution:
        '**1. Lois de $X_n$ et $Y_n$, et traduction de la surréservation**\n\n' +
        'On répète $n$ fois de manière identique et indépendante une épreuve de Bernoulli (chaque passager se présente avec probabilité $0{,}9$, ou se désiste avec probabilité $0{,}1$).\n' +
        '- **$X_n \\sim \\mathcal{B}(n\\,;\\, 0{,}9)$** ;\n' +
        '- **$Y_n = n - X_n \\sim \\mathcal{B}(n\\,;\\, 0{,}1)$**.\n\n' +
        'Il y a surréservation lorsque strictement plus de $50$ passagers se présentent (au moins $51$), ce qui équivaut à :\n' +
        '$$\n' +
        'X_n > 50 \\iff n - Y_n \\ge 51 \\iff Y_n \\le n - 51.\n' +
        '$$\n\n' +
        '**2. Probabilités de surréservation pour $n = 51, 52, 53$**\n\n' +
        '- **Pour $n = 51$ :**\n' +
        '$$\n' +
        'P(X_{51} > 50) = P(Y_{51} = 0) = 0{,}9^{51} \\approx 0{,}0046 \\quad (0{,}46\\,\\%).\n' +
        '$$\n' +
        '- **Pour $n = 52$ :**\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'P(X_{52} > 50) &= P(Y_{52} = 0) + P(Y_{52} = 1) \\\\\n' +
        '&= 0{,}9^{52} + \\binom{52}{1} (0{,}1)^1 (0{,}9)^{51} \\\\\n' +
        '&\\approx 0{,}004175 + 0{,}024120 = 0{,}0283 \\quad (2{,}83\\,\\%).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '- **Pour $n = 53$ :**\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'P(X_{53} > 50) &= P(Y_{53} = 0) + P(Y_{53} = 1) + P(Y_{53} = 2) \\\\\n' +
        '&= 0{,}9^{53} + 53(0{,}1)(0{,}9)^{52} + \\frac{53 \\times 52}{2}(0{,}1)^2(0{,}9)^{51} \\\\\n' +
        '&\\approx 0{,}003757 + 0{,}022125 + 0{,}063917 = 0{,}0898 \\quad (8{,}98\\,\\%).\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '**3. Nombre maximal de billets sous la contrainte de risque $< 5\\,\\%$**\n\n' +
        'La probabilité de surréservation $P(X_n > 50)$ est une fonction croissante de $n$ (vendre plus de billets augmente le risque de dépasser $50$ présents). Or $P(X_{52} > 50) \\approx 2{,}83\\,\\% < 5\\,\\%$ alors que $P(X_{53} > 50) \\approx 8{,}98\\,\\% > 5\\,\\%$.\n' +
        'La compagnie peut donc vendre au maximum **$n = 52$ billets**.\n\n' +
        '**4. Comparaison des recettes nettes espérées pour $n = 50$ et $n = 52$**\n\n' +
        '- **Pour $n = 50$ :** aucun passager n’est jamais refusé, donc la recette nette est certaine et vaut **$50 \\times 200 = 10\\,000$ €**.\n' +
        '- **Pour $n = 52$ :** la vente rapporte $52 \\times 200 = 10\\,400$ €. Soit $D$ le nombre de passagers refusés :\n' +
        '  - $D = 1$ lorsque $X_{52} = 51$ (soit $Y_{52} = 1$), de probabilité $p_1 \\approx 0{,}024120$ ;\n' +
        '  - $D = 2$ lorsque $X_{52} = 52$ (soit $Y_{52} = 0$), de probabilité $p_2 \\approx 0{,}004175$ ;\n' +
        '  - $D = 0$ sinon.\n' +
        '  Le nombre moyen de passagers refusés est $E(D) = 1 \\cdot p_1 + 2 \\cdot p_2 \\approx 0{,}024120 + 0{,}008349 = 0{,}032469$, d’où une indemnisation moyenne de $800 \\times E(D) \\approx 25{,}98$ €.\n' +
        '  Par linéarité de l’espérance, la recette nette moyenne pour $n = 52$ vaut :\n' +
        '$$\n' +
        'E(R_{52}) = 10\\,400 - 800\\,E(D) \\approx 10\\,400 - 25{,}98 = 10\\,374{,}02\\text{ euros.}\n' +
        '$$\n' +
        'Vendre $52$ billets procure en moyenne **$374{,}02$ € de bénéfice supplémentaire par vol** tout en maintenant le risque de surréservation sous $3\\,\\%$.',
      agregNote:
        'L’astuce consistant à passer à la variable complémentaire $Y_n = n - X_n$ (ici les *désistements*, événements rares de probabilité $0{,}1$) est un réflexe décisif en probabilités : elle remplace une somme de $50$ termes par une somme de $2$ ou $3$ termes !'
    },
    {
      id: 'ex-tle-12-4',
      level: 'tle-spe',
      chapterId: 'tle-12',
      title: 'Mode d’une loi binomiale $\\mathcal{B}(n\\,;\\, p)$ par étude du rapport $\\frac{P(X = k + 1)}{P(X = k)}$ (Défi Majorant)',
      difficulty: 4,
      duration: '25 min',
      tags: ['Loi binomiale', 'Mode', 'Coefficients binomiaux', 'Défi Majorant'],
      statement:
        'Soient $n \\in \\mathbb{N}^*$ et $p \\in ]0\\,;\\, 1[$, et soit $X$ une variable aléatoire suivant la loi binomiale $\\mathcal{B}(n\\,;\\, p)$.\n' +
        'Pour tout entier $k \\in \\{0, 1, \\dots, n\\}$, on note $p_k = P(X = k) = \\dbinom{n}{k} p^k (1 - p)^{n - k}$. On appelle **mode** de $X$ tout entier $k_0$ où $p_k$ atteint son maximum.\n\n' +
        '1. Démontrer que pour tout entier $k \\in \\{0, 1, \\dots, n - 1\\}$ :\n' +
        '$$\n' +
        '\\frac{p_{k+1}}{p_k} = \\frac{n - k}{k + 1} \\cdot \\frac{p}{1 - p}.\n' +
        '$$\n\n' +
        '2. En résolvant l’inéquation $\\dfrac{p_{k+1}}{p_k} \\ge 1$, démontrer que pour tout $k \\in \\{0, \\dots, n - 1\\}$ :\n' +
        '$$\n' +
        'p_{k+1} \\ge p_k \\iff k \\le (n + 1)p - 1,\n' +
        '$$\n' +
        'en précisant rigoureusement le cas d’égalité $p_{k+1} = p_k$.\n\n' +
        '3. En déduire le sens de variation de la suite finie $(p_k)_{0 \\le k \\le n}$ et caractériser le (ou les) mode(s) de $\\mathcal{B}(n\\,;\\, p)$ selon que $(n + 1)p$ est entier ou non.\n\n' +
        '4. *Applications :* déterminer le(s) mode(s) de $\\mathcal{B}(10\\,;\\, 0{,}3)$ et de $\\mathcal{B}(11\\,;\\, 0{,}25)$, et vérifier numériquement l’égalité des deux probabilités maximales dans le second cas.',
      hints: [
        'Pour la question 1, écrivez $\\dbinom{n}{k+1} / \\dbinom{n}{k} = \\dfrac{n!}{(k+1)!(n-k-1)!} \\times \\dfrac{k!(n-k)!}{n!}$ et simplifiez les factorielles grâce à $(k + 1)! = (k + 1)k!$ et $(n - k)! = (n - k)(n - k - 1)!$ !',
        'Pour la question 3, distinguez deux cas : si $(n + 1)p \\notin \\mathbb{N}$, la partie entière $k_0 = \\lfloor (n + 1)p \\rfloor$ vérifie $k_0 - 1 < (n + 1)p - 1 < k_0$ ; si $(n + 1)p = m \\in \\mathbb{N}$, alors pour $k = m - 1$ on obtient exactement $p_m = p_{m-1}$ !'
      ],
      solution:
        '**1. Calcul du rapport $\\dfrac{p_{k+1}}{p_k}$**\n\n' +
        'Comme $p \\in ]0\\,;\\, 1[$, tous les $p_k$ sont strictement positifs. Pour tout $k \\in \\{0, \\dots, n - 1\\}$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\frac{p_{k+1}}{p_k} &= \\frac{\\binom{n}{k+1} p^{k+1}(1 - p)^{n - k - 1}}{\\binom{n}{k} p^k (1 - p)^{n - k}} \\\\\n' +
        '&= \\frac{n!}{(k + 1)!(n - k - 1)!} \\cdot \\frac{k!(n - k)!}{n!} \\cdot \\frac{p}{1 - p} \\\\\n' +
        '&= \\frac{n - k}{k + 1} \\cdot \\frac{p}{1 - p}.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '**2. Résolution de $\\dfrac{p_{k+1}}{p_k} \\ge 1$**\n\n' +
        'Les quantités $k + 1$ et $1 - p$ étant strictement positives :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'p_{k+1} \\ge p_k \\iff \\frac{p_{k+1}}{p_k} \\ge 1 &\\iff (n - k)p \\ge (k + 1)(1 - p) \\\\\n' +
        '&\\iff np - kp \\ge k + 1 - kp - p \\\\\n' +
        '&\\iff np + p - 1 \\ge k \\\\\n' +
        '&\\iff k \\le (n + 1)p - 1.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Les termes $-kp$ se simplifient des deux côtés ! De plus, l’égalité $p_{k+1} = p_k$ a lieu si et seulement si $k = (n + 1)p - 1$, ce qui n’est possible que si $(n + 1)p$ est un entier (dans $\\{1, \\dots, n\\}$).\n\n' +
        '**3. Variations de $(p_k)$ et caractérisation des modes**\n\n' +
        'Notons $m = \\lfloor (n + 1)p \\rfloor$ la partie entière de $(n + 1)p$.\n' +
        '- **Cas 1 : $(n + 1)p \\notin \\mathbb{N}$.** Alors $m < (n + 1)p < m + 1$, donc $m - 1 < (n + 1)p - 1 < m$.\n' +
        '  - Pour tout $k \\le m - 1$, $k < (n + 1)p - 1 \\implies p_{k+1} > p_k$ (suite strictement croissante jusqu’au rang $m$).\n' +
        '  - Pour tout $k \\ge m$, $k > (n + 1)p - 1 \\implies p_{k+1} < p_k$ (suite strictement décroissante à partir du rang $m$).\n' +
        '  La loi admet donc un **unique mode $k_0 = \\lfloor (n + 1)p \\rfloor$**.\n\n' +
        '- **Cas 2 : $(n + 1)p = m \\in \\mathbb{N}$.** Alors $(n + 1)p - 1 = m - 1$ est entier :\n' +
        '  - pour $k \\le m - 2$, $p_{k+1} > p_k$ ;\n' +
        '  - pour $k = m - 1$, **$p_m = p_{m-1}$** ;\n' +
        '  - pour $k \\ge m$, $p_{k+1} < p_k$.\n' +
        '  La loi admet donc exactement **deux modes consécutifs** de même probabilité maximale : **$k_1 = (n + 1)p - 1$ et $k_2 = (n + 1)p$**.\n\n' +
        '**4. Applications numériques**\n\n' +
        '- **Pour $\\mathcal{B}(10\\,;\\, 0{,}3)$ :** $(n + 1)p = 11 \\times 0{,}3 = 3{,}3 \\notin \\mathbb{N}$.\n' +
        '  L’unique mode est **$k_0 = \\lfloor 3{,}3 \\rfloor = 3$** (avec $P(X = 3) = \\binom{10}{3} 0{,}3^3 0{,}7^7 \\approx 0{,}2668$).\n' +
        '- **Pour $\\mathcal{B}(11\\,;\\, 0{,}25)$ :** $(n + 1)p = 12 \\times 0{,}25 = 3 \\in \\mathbb{N}$.\n' +
        '  Il y a donc **deux modes égaux $k_1 = 2$ et $k_2 = 3$**.\n' +
        '  *Vérification :*\n' +
        '$$\n' +
        'P(X = 2) = \\binom{11}{2}\\left(\\frac{1}{4}\\right)^2\\left(\\frac{3}{4}\\right)^9 = \\frac{55 \\times 3^9}{4^{11}}, \\qquad P(X = 3) = \\binom{11}{3}\\left(\\frac{1}{4}\\right)^3\\left(\\frac{3}{4}\\right)^8 = \\frac{165 \\times 3^8}{4^{11}} = \\frac{55 \\times 3^9}{4^{11}} \\approx 0{,}2581.\n' +
        '$$\n' +
        '  Les deux probabilités sont bien rigoureusement égales !',
      agregNote:
        'Un résultat subtil et contre-intuitif à retenir : le mode d’une loi binomiale n’est pas toujours l’entier le plus proche de l’espérance $np$ (ici pour $\\mathcal{B}(11\\,;\\, 0{,}25)$, $E(X) = 2{,}75$ est plus proche de $3$ que de $2$, et pourtant $P(X = 2) = P(X = 3)$ exactement !). L’étude du rapport $\\frac{u_{k+1}}{u_k}$ est la technique standard pour étudier toute suite à termes positifs comportant des factorielles ou des puissances.'
    },

    // -------------------------------------------------------------------------
    // tle-13 : Sommes de variables aléatoires, concentration et LGN — 3 exercices
    // -------------------------------------------------------------------------
    {
      id: 'ex-tle-13-3',
      level: 'tle-spe',
      chapterId: 'tle-13',
      title: 'Linéarité de $E$ et pièges de la variance : différence $Y - X$ et somme vs multiple',
      difficulty: 1,
      duration: '16 min',
      tags: ['Sommes de VA', 'Variance', 'Indépendance', 'Pièges classiques'],
      statement:
        'Un atelier de mécanique de précision usine des boulons et des écrous.\n\n' +
        '**Partie A — Jeu mécanique entre un écrou et un boulon**\n' +
        'Le diamètre $X$ (en mm) d’un boulon pris au hasard a pour espérance $E(X) = 10{,}0$ et pour écart-type $\\sigma(X) = 0{,}06$.\n' +
        'Le diamètre intérieur $Y$ (en mm) d’un écrou pris au hasard a pour espérance $E(Y) = 10{,}2$ et pour écart-type $\\sigma(Y) = 0{,}08$.\n' +
        'On assemble un boulon et un écrou choisis **indépendamment**, et l’on note $J = Y - X$ le jeu mécanique.\n' +
        '1. Calculer $E(J)$, $V(J)$ et $\\sigma(J)$.\n\n' +
        '**Partie B — Masse d’un lot et distinction entre $B_1 + B_2 + B_3 + B_4$ et $4B_1$**\n' +
        'La masse $B$ d’un boulon a pour espérance $15\\text{ g}$ et pour écart-type $0{,}5\\text{ g}$. La masse $E$ d’un écrou a pour espérance $8\\text{ g}$ et pour écart-type $0{,}3\\text{ g}$.\n' +
        'Un sachet contient $4$ boulons et $4$ écrous choisis de manière **indépendante**, dans un emballage de masse constante égale à $20\\text{ g}$. On note :\n' +
        '$$\n' +
        'M = (B_1 + B_2 + B_3 + B_4) + (E_1 + E_2 + E_3 + E_4) + 20\n' +
        '$$\n' +
        'la masse totale du sachet.\n' +
        '2. Calculer $E(M)$, $V(M)$ et $\\sigma(M)$ (arrondi à $10^{-3}$).\n' +
        '3. Comparer $E(S)$ et $E(T)$, puis $V(S)$ et $V(T)$, pour les deux variables aléatoires $S = B_1 + B_2 + B_3 + B_4$ (somme des masses de $4$ boulons indépendants) et $T = 4B_1$ (quadruple de la masse d’un seul boulon). Commenter concrètement cette différence.',
      hints: [
        'Piège numéro 1 sur la variance d’une **différence** de deux variables indépendantes : $V(Y - X) = V\\big(Y + (-1)X\\big) = V(Y) + (-1)^2 V(X) = V(Y) + V(X)$ ! Les incertitudes s’**additionnent**, elles ne se soustraient jamais !',
        'Piège numéro 2 : la variance d’une constante additive est nulle ($V(Z + 20) = V(Z)$), tandis que $V(4B_1) = 4^2 V(B_1) = 16\\,V(B_1)$, alors que $V(B_1 + B_2 + B_3 + B_4) = 4\\,V(B_1)$ par indépendance !'
      ],
      solution:
        '**1. Espérance, variance et écart-type du jeu $J = Y - X$**\n\n' +
        '- Par **linéarité de l’espérance** :\n' +
        '$$\n' +
        'E(J) = E(Y - X) = E(Y) - E(X) = 10{,}2 - 10{,}0 = 0{,}2\\text{ mm}.\n' +
        '$$\n' +
        '- Les variables $X$ et $Y$ étant **indépendantes**, la variance de leur différence vaut :\n' +
        '$$\n' +
        'V(J) = V\\big(Y + (-1)X\\big) = V(Y) + (-1)^2 V(X) = V(Y) + V(X) = 0{,}08^2 + 0{,}06^2 = 0{,}0064 + 0{,}0036 = 0{,}01.\n' +
        '$$\n' +
        '- D’où l’écart-type exact :\n' +
        '$$\n' +
        '\\sigma(J) = \\sqrt{0{,}01} = 0{,}1\\text{ mm}.\n' +
        '$$\n' +
        '*(On remarque le triplet pythagoricien $(6, 8, 10)$ : les variances s’additionnent comme des carrés !)*\n\n' +
        '**2. Espérance, variance et écart-type de la masse $M$ du sachet**\n\n' +
        '- Par linéarité de l’espérance :\n' +
        '$$\n' +
        'E(M) = 4\\,E(B) + 4\\,E(E) + 20 = 4 \\times 15 + 4 \\times 8 + 20 = 60 + 32 + 20 = 112\\text{ g}.\n' +
        '$$\n' +
        '- Toutes les pièces étant **indépendantes** et la masse constante $20\\text{ g}$ n’ajoutant aucune dispersion ($V(Z + c) = V(Z)$) :\n' +
        '$$\n' +
        'V(M) = 4\\,V(B) + 4\\,V(E) = 4 \\times 0{,}5^2 + 4 \\times 0{,}3^2 = 4 \\times 0{,}25 + 4 \\times 0{,}09 = 1 + 0{,}36 = 1{,}36.\n' +
        '$$\n' +
        '- D’où l’écart-type :\n' +
        '$$\n' +
        '\\sigma(M) = \\sqrt{1{,}36} \\approx 1{,}166\\text{ g}.\n' +
        '$$\n\n' +
        '**3. Comparaison entre $S = B_1 + B_2 + B_3 + B_4$ et $T = 4B_1$**\n\n' +
        '- *Espérances :* $E(S) = 4\\,E(B) = 60\\text{ g}$ et $E(T) = 4\\,E(B_1) = 60\\text{ g}$. Les deux variables ont la **même espérance**.\n' +
        '- *Variances et écarts-types :*\n' +
        '  - Par indépendance de $B_1, B_2, B_3, B_4$ : $V(S) = 4\\,V(B) = 4 \\times 0{,}25 = 1$, soit **$\\sigma(S) = 1\\text{ g}$**.\n' +
        '  - Par propriété $V(aX) = a^2 V(X)$ : $V(T) = 4^2 V(B_1) = 16 \\times 0{,}25 = 4$, soit **$\\sigma(T) = 2\\text{ g}$**.\n\n' +
        '*Interprétation concrète :* pour $S$, les écarts aléatoires des $4$ boulons indépendants ont tendance à se **compenser partiellement** (un boulon un peu lourd peut être compensé par un boulon un peu léger), d’où un écart-type deux fois plus faible ($\\sqrt{4} = 2$ au lieu de $4$). Pour $T = 4B_1$, l’erreur sur le boulon unique est amplifiée d’un facteur $4$ sans aucune compensation possible.',
      agregNote:
        'Retenez ces deux réflexes de 20/20 pour le Bac : (1) pour deux variables indépendantes, $V(X - Y) = V(X) + V(Y)$ (et **jamais** $V(X) - V(Y)$, qui pourrait même être négatif !) ; (2) ne confondez **jamais** la somme $X_1 + \\dots + X_n$ de $n$ copies indépendantes (variance $n\\,V(X)$) avec la variable $n X_1$ (variance $n^2 V(X)$) !'
    },
    {
      id: 'ex-tle-13-4',
      level: 'tle-spe',
      chapterId: 'tle-13',
      title: 'Inégalité de Markov et comparaison avec l’inégalité de Bienaymé-Tchebychev',
      difficulty: 2,
      duration: '18 min',
      tags: ['Inégalité de Markov', 'Bienaymé-Tchebychev', 'Majoration', 'Probabilités'],
      statement:
        'Le temps d’attente $T$ (exprimé en minutes) au guichet d’un service public est modélisé par une variable aléatoire à valeurs positives ou nulles dont on connaît uniquement l’espérance $E(T) = 12\\text{ min}$ et l’écart-type $\\sigma(T) = 4\\text{ min}$.\n\n' +
        '1. En vérifiant les hypothèses d’application de l’**inégalité de Markov**, donner un majorant de chacune des probabilités $P(T \\ge 24)$, $P(T \\ge 36)$ et $P(T \\ge 15)$.\n\n' +
        '2. En remarquant que pour tout réel $a > 12$, l’événement $(T \\ge a)$ est inclus dans l’événement $\\big(|T - 12| \\ge a - 12\\big)$, utiliser l’**inégalité de Bienaymé-Tchebychev** pour obtenir un majorant de $P(T \\ge 24)$, de $P(T \\ge 36)$ et de $P(T \\ge 15)$.\n\n' +
        '3. Dresser un tableau comparatif des majorations obtenues par les deux inégalités pour $a = 15$, $a = 24$ et $a = 36$, et expliquer dans quelles situations chacune des deux inégalités est la plus pertinente.',
      hints: [
        'L’inégalité de Markov exige impérativement que la variable $T$ soit **positive ou nulle** ($T \\ge 0$) et donne $P(T \\ge a) \\le \\dfrac{E(T)}{a}$ pour tout $a > 0$ — elle n’utilise pas la variance !',
        'Si l’inégalité de Bienaymé-Tchebychev renvoie une borne supérieure ou égale à $1$ (ce qui arrive dès que $\\delta = a - E(T) \\le \\sigma(T)$), cette borne est mathématiquement vraie mais totalement **inutile** !'
      ],
      solution:
        '**1. Majorations par l’inégalité de Markov**\n\n' +
        'La variable aléatoire $T$ est **à valeurs positives ou nulles** ($T \\ge 0$) et admet une espérance $E(T) = 12$. Pour tout réel $a > 0$, l’inégalité de Markov assure :\n' +
        '$$\n' +
        'P(T \\ge a) \\le \\frac{E(T)}{a} = \\frac{12}{a}.\n' +
        '$$\n' +
        '- Pour $a = 24$ : $P(T \\ge 24) \\le \\dfrac{12}{24} = \\dfrac{1}{2} = 0{,}500$.\n' +
        '- Pour $a = 36$ : $P(T \\ge 36) \\le \\dfrac{12}{36} = \\dfrac{1}{3} \\approx 0{,}333$.\n' +
        '- Pour $a = 15$ : $P(T \\ge 15) \\le \\dfrac{12}{15} = \\dfrac{4}{5} = 0{,}800$.\n\n' +
        '**2. Majorations par l’inégalité de Bienaymé-Tchebychev**\n\n' +
        'On a $V(T) = \\sigma(T)^2 = 4^2 = 16$. Pour tout réel $a > 12$, posons $\\delta = a - 12 > 0$.\n' +
        'Si $T \\ge a$, alors $T - 12 \\ge a - 12 = \\delta$, donc $|T - 12| \\ge \\delta$ : l’événement $(T \\ge a)$ est inclus dans $\\big(|T - 12| \\ge \\delta\\big)$. Par croissance de la probabilité puis par l’inégalité de Bienaymé-Tchebychev :\n' +
        '$$\n' +
        'P(T \\ge a) \\le P\\big(|T - 12| \\ge a - 12\\big) \\le \\frac{V(T)}{(a - 12)^2} = \\frac{16}{(a - 12)^2}.\n' +
        '$$\n' +
        '- Pour $a = 24$ ($\\delta = 12$) : $P(T \\ge 24) \\le \\dfrac{16}{12^2} = \\dfrac{16}{144} = \\dfrac{1}{9} \\approx 0{,}111$.\n' +
        '- Pour $a = 36$ ($\\delta = 24$) : $P(T \\ge 36) \\le \\dfrac{16}{24^2} = \\dfrac{16}{576} = \\dfrac{1}{36} \\approx 0{,}028$.\n' +
        '- Pour $a = 15$ ($\\delta = 3$) : $P(T \\ge 15) \\le \\dfrac{16}{3^2} = \\dfrac{16}{9} \\approx 1{,}778$.\n\n' +
        '**3. Comparaison et analyse critique**\n\n' +
        '| Seuil $a$ | Majorant de Markov $\\frac{12}{a}$ | Majorant de Bienaymé-Tchebychev $\\frac{16}{(a - 12)^2}$ | Meilleure borne |\n' +
        '| --- | --- | --- | --- |\n' +
        '| $15\\text{ min}$ | **$0{,}800$** | $1{,}778$ *(triviale $> 1$)* | **Markov** |\n' +
        '| $24\\text{ min}$ | $0{,}500$ | **$0{,}111$** | **Bienaymé-Tchebychev** |\n' +
        '| $36\\text{ min}$ | $0{,}333$ | **$0{,}028$** | **Bienaymé-Tchebychev** |\n\n' +
        '*Conclusion :*\n' +
        '- Pour les **grands écarts** par rapport à la moyenne ($a = 24$, $a = 36$), l’inégalité de Bienaymé-Tchebychev est **nettement plus fine** que Markov car sa borne décroît en $\\dfrac{1}{a^2}$ au lieu de $\\dfrac{1}{a}$, en exploitant l’information supplémentaire apportée par la variance $V(T)$.\n' +
        '- En revanche, lorsque le seuil $a$ est **proche de la moyenne** ($a = 15$, où l’écart $\\delta = 3 < \\sigma = 4$), Bienaymé-Tchebychev donne une borne supérieure à $1$, sans aucune utilité, alors que Markov fournit encore une information non triviale ($P(T \\ge 15) \\le 80\\,\\%$). De plus, Markov reste applicable même lorsque l’on ne connaît pas la variance !',
      agregNote:
        'En CPGE, on renforce encore Bienaymé-Tchebychev pour une queue **unilatérale** $P(T - \\mu \\ge \\delta)$ grâce à l’**inégalité de Cantelli** : $P(T - \\mu \\ge \\delta) \\le \\dfrac{V(T)}{V(T) + \\delta^2}$, qui vaut toujours strictement moins que $1$ (pour $a = 15$, elle donne $\\frac{16}{25} = 0{,}64$ !).'
    },
    {
      id: 'ex-tle-13-5',
      level: 'tle-spe',
      chapterId: 'tle-13',
      title: 'Démonstration guidée des inégalités de Markov et de Bienaymé-Tchebychev et cas d’égalité (Défi Majorant)',
      difficulty: 4,
      duration: '25 min',
      tags: ['Démonstration exigible', 'Markov', 'Bienaymé-Tchebychev', 'Optimalité', 'Défi Majorant'],
      statement:
        'Dans tout l’exercice, on travaille sur des variables aléatoires discrètes prenant un nombre fini de valeurs réelles.\n\n' +
        '1. **Démonstration de l’inégalité de Markov.** Soit $Y$ une variable aléatoire prenant ses valeurs dans un ensemble fini $\\{y_1, y_2, \\dots, y_m\\} \\subset [0\\,;\\, +\\infty[$, et soit $a > 0$.\n' +
        '- a) Justifier que :\n' +
        '$$\n' +
        'E(Y) = \\sum_{y_i < a} y_i\\, P(Y = y_i) + \\sum_{y_i \\ge a} y_i\\, P(Y = y_i).\n' +
        '$$\n' +
        '- b) Minorer chacun des deux termes de cette somme en utilisant les hypothèses $y_i \\ge 0$ et $y_i \\ge a$, afin d’en déduire :\n' +
        '$$\n' +
        'P(Y \\ge a) \\le \\frac{E(Y)}{a}.\n' +
        '$$\n\n' +
        '2. **Démonstration de l’inégalité de Bienaymé-Tchebychev.** Soit $X$ une variable aléatoire discrète finie d’espérance $\\mu = E(X)$ et de variance $V(X)$, et soit $\\delta > 0$.\n' +
        '   En appliquant l’inégalité de Markov à la variable aléatoire $Y = (X - \\mu)^2$ pour un seuil $a > 0$ bien choisi, démontrer que :\n' +
        '$$\n' +
        'P\\big(|X - \\mu| \\ge \\delta\\big) \\le \\frac{V(X)}{\\delta^2}.\n' +
        '$$\n\n' +
        '3. **Optimalité (cas d’égalité).** Soit $p \\in ]0\\,;\\, 1]$. On considère une variable aléatoire $X$ prenant uniquement les valeurs $-1$, $0$ et $1$ avec les probabilités :\n' +
        '$$\n' +
        'P(X = -1) = \\frac{p}{2}, \\qquad P(X = 0) = 1 - p, \\qquad P(X = 1) = \\frac{p}{2}.\n' +
        '$$\n' +
        '  Calculer $E(X)$, $V(X)$ et $P\\big(|X - E(X)| \\ge 1\\big)$, puis vérifier que l’inégalité de Bienaymé-Tchebychev est alors une **égalité exacte**. Que peut-on en conclure ?',
      hints: [
        'Dans la question 1.b), la première somme ne contient que des termes positifs ou nuls ($y_i \\ge 0$ et $P(Y = y_i) \\ge 0$), donc elle est $\\ge 0$ ! Dans la seconde somme, chaque $y_i$ est supérieur ou égal à $a$, que l’on peut mettre en facteur !',
        'À la question 2, remarquez l’équivalence d’événements $|X - \\mu| \\ge \\delta \\iff (X - \\mu)^2 \\ge \\delta^2$ (par croissance stricte de $t \\mapsto t^2$ sur $[0\\,;\\, +\\infty[$) et le fait que $E\\big((X - \\mu)^2\\big) = V(X)$ par définition !'
      ],
      solution:
        '**1. Démonstration de l’inégalité de Markov**\n\n' +
        '- **a)** Par définition, $E(Y) = \\sum_{i=1}^{m} y_i\\,P(Y = y_i)$. En partitionnant l’ensemble fini des indices $\\{1, \\dots, m\\}$ en deux sous-ensembles disjoints — ceux pour lesquels $y_i < a$ et ceux pour lesquels $y_i \\ge a$ — on obtient bien :\n' +
        '$$\n' +
        'E(Y) = \\sum_{y_i < a} y_i\\, P(Y = y_i) + \\sum_{y_i \\ge a} y_i\\, P(Y = y_i).\n' +
        '$$\n' +
        '- **b)** Minorons chaque somme :\n' +
        '  - Puisque $Y$ est à valeurs **positives ou nulles**, pour tout $i$, $y_i \\ge 0$ et $P(Y = y_i) \\ge 0$, donc $\\displaystyle \\sum_{y_i < a} y_i\\,P(Y = y_i) \\ge 0$.\n' +
        '  - Dans la seconde somme, chaque terme vérifie $y_i \\ge a$ et $P(Y = y_i) \\ge 0$, donc $y_i\\,P(Y = y_i) \\ge a\\,P(Y = y_i)$.\n' +
        '  On en déduit :\n' +
        '$$\n' +
        'E(Y) \\ge 0 + \\sum_{y_i \\ge a} a\\, P(Y = y_i) = a \\sum_{y_i \\ge a} P(Y = y_i) = a\\, P(Y \\ge a).\n' +
        '$$\n' +
        '  En divisant les deux membres par $a > 0$, on obtient l’**inégalité de Markov** :\n' +
        '$$\n' +
        'P(Y \\ge a) \\le \\frac{E(Y)}{a}.\n' +
        '$$\n\n' +
        '**2. Déduction de l’inégalité de Bienaymé-Tchebychev**\n\n' +
        'Posons $Y = (X - \\mu)^2$ et $a = \\delta^2 > 0$.\n' +
        '- Comme un carré est toujours positif ou nul, $Y$ est une variable aléatoire discrète finie **à valeurs positives ou nulles**.\n' +
        '- Par définition même de la variance, son espérance vaut $E(Y) = E\\big((X - \\mu)^2\\big) = V(X)$.\n' +
        '- De plus, puisque $|X - \\mu| \\ge 0$ et $\\delta > 0$, la stricte croissance de la fonction carré sur $[0\\,;\\, +\\infty[$ assure l’égalité des événements :\n' +
        '$$\n' +
        '\\big(|X - \\mu| \\ge \\delta\\big) = \\big((X - \\mu)^2 \\ge \\delta^2\\big) = (Y \\ge a).\n' +
        '$$\n' +
        'En appliquant l’inégalité de Markov à $Y$ au seuil $a = \\delta^2 > 0$, on conclut immédiatement :\n' +
        '$$\n' +
        'P\\big(|X - \\mu| \\ge \\delta\\big) = P(Y \\ge \\delta^2) \\le \\frac{E(Y)}{\\delta^2} = \\frac{V(X)}{\\delta^2}.\n' +
        '$$\n\n' +
        '**3. Cas d’égalité et optimalité**\n\n' +
        'Vérifions d’abord que la loi est bien définie : $\\dfrac{p}{2} + (1 - p) + \\dfrac{p}{2} = 1$, et toutes les probabilités sont dans $[0\\,;\\, 1]$.\n' +
        '- *Espérance :* $E(X) = (-1)\\cdot\\dfrac{p}{2} + 0\\cdot(1 - p) + 1\\cdot\\dfrac{p}{2} = 0$.\n' +
        '- *Variance :* $V(X) = E(X^2) - [E(X)]^2 = (-1)^2\\cdot\\dfrac{p}{2} + 0^2\\cdot(1 - p) + 1^2\\cdot\\dfrac{p}{2} = p$.\n' +
        '- *Probabilité pour $\\delta = 1$ :*\n' +
        '$$\n' +
        'P\\big(|X - 0| \\ge 1\\big) = P(X = -1) + P(X = 1) = \\frac{p}{2} + \\frac{p}{2} = p = \\frac{V(X)}{1^2}.\n' +
        '$$\n' +
        'L’inégalité de Bienaymé-Tchebychev est donc **atteinte exactement** !\n' +
        '*Conclusion :* cette inégalité est **optimale** (ou « serrée ») dans le cadre général : sans hypothèse supplémentaire sur la loi de $X$, il est mathématiquement impossible de remplacer la constante $1$ au numérateur de $\\dfrac{V(X)}{\\delta^2}$ par une constante strictement plus petite.',
      agregNote:
        'Cette démonstration de Bienaymé-Tchebychev figure parmi les **démonstrations exigibles** du programme officiel de Terminale Spécialité ! La preuve en 4 lignes via Markov sur $(X - \\mu)^2$ est à connaître sur le bout des doigts : c’est aussi la porte d’entrée vers les inégalités de concentration exponentielles (Chernoff, Hoeffding) où l’on applique Markov à $\\mathrm{e}^{tX}$ !'
    },
    {
      id: 'ex-tle-13-6',
      level: 'tle-spe',
      chapterId: 'tle-13',
      title: 'Dimensionnement d’un échantillon par l’inégalité de concentration : contrôle qualité et borne uniforme',
      difficulty: 3,
      duration: '20 min',
      tags: ['Concentration', 'Échantillon', 'Loi de Bernoulli', 'Bienaymé-Tchebychev', 'Type Bac'],
      statement:
        'Une usine fabrique des composants électroniques en très grande série. La proportion inconnue de composants défectueux dans la production est notée $p \\in [0\\,;\\, 1]$. Pour estimer $p$, on prélève un échantillon de $n$ composants (tirage assimilé à un tirage avec remise). Pour tout $k \\in \\{1, \\dots, n\\}$, on note $X_k$ la variable aléatoire égale à $1$ si le $k$-ième composant est défectueux, et à $0$ sinon.\n\n' +
        'On note $S_n = \\displaystyle\\sum_{k=1}^{n} X_k$ et $M_n = \\dfrac{S_n}{n}$ la fréquence empirique de composants défectueux dans l’échantillon.\n\n' +
        '1. Justifier la loi de $X_k$, puis déterminer l’espérance $E(M_n)$ et la variance $V(M_n)$ en fonction de $p$ et $n$.\n\n' +
        '2. Démontrer que pour tout réel $p \\in [0\\,;\\, 1]$, on a $p(1 - p) \\le \\dfrac{1}{4}$, puis en déduire que pour tout $\\varepsilon > 0$ :\n' +
        '$$\n' +
        'P\\big(|M_n - p| \\ge \\varepsilon\\big) \\le \\frac{1}{4n\\varepsilon^2}.\n' +
        '$$\n\n' +
        '3. **Dimensionnement sans information a priori :** déterminer une taille d’échantillon $n$ suffisante pour garantir que la fréquence observée $M_n$ estime $p$ à $0{,}02$ près avec une probabilité d’au moins $0{,}95$ (c’est-à-dire $P(|M_n - p| < 0{,}02) \\ge 0{,}95$).\n\n' +
        '4. **Gain d’une information a priori :** le service qualité garantit désormais que le taux de défaut vérifie $p \\in [0\\,;\\, 0{,}1]$.\n' +
        '   En étudiant les variations de $g : p \\mapsto p(1 - p)$ sur $[0\\,;\\, 0{,}1]$, déterminer la nouvelle taille d’échantillon suffisante pour la même précision ($\\varepsilon = 0{,}02$) et le même niveau de confiance ($95\\,\\%$). Quel pourcentage de tests économise-t-on ?\n\n' +
        '5. **Regard critique :** pour $p = 0{,}5$, $n = 100$ et $\\varepsilon = 0{,}1$, comparer la borne donnée par l’inégalité de concentration avec la valeur exacte $P(|M_{100} - 0{,}5| \\ge 0{,}1) \\approx 0{,}0569$ obtenue via la loi binomiale. Comment interpréter cet écart ?',
      hints: [
        'Pour la question 2, écrivez $p(1 - p)$ sous forme canonique : $p(1 - p) = \\dfrac{1}{4} - \\left(p - \\dfrac{1}{2}\\right)^2$, puis appliquez l’inégalité de concentration $P(|M_n - E(M_n)| \\ge \\varepsilon) \\le \\dfrac{V(M_n)}{\\varepsilon^2}$.',
        'Pour la question 3, passez à l’événement contraire : $P(|M_n - p| < 0{,}02) \\ge 0{,}95 \\iff P(|M_n - p| \\ge 0{,}02) \\le 0{,}05$. Une condition suffisante est alors $\\dfrac{1}{4n(0{,}02)^2} \\le 0{,}05$ !'
      ],
      solution:
        '**1. Loi de $X_k$, espérance et variance de $M_n$**\n\n' +
        '- Chaque $X_k$ suit la **loi de Bernoulli** $\\mathcal{B}(p)$ : $P(X_k = 1) = p$ et $P(X_k = 0) = 1 - p$. Ainsi :\n' +
        '$$\n' +
        'E(X_k) = p \\qquad \\text{et} \\qquad V(X_k) = p(1 - p).\n' +
        '$$\n' +
        '- Les prélèvements étant assimilés à des tirages avec remise, les variables aléatoires $X_1, \\dots, X_n$ sont **indépendantes** et de même loi.\n' +
        '- Par linéarité de l’espérance :\n' +
        '$$\n' +
        'E(M_n) = E\\!\\left(\\frac{1}{n}\\sum_{k=1}^{n} X_k\\right) = \\frac{1}{n}\\sum_{k=1}^{n} E(X_k) = \\frac{np}{n} = p.\n' +
        '$$\n' +
        '- Par indépendance des $X_k$ et propriété $V(aX) = a^2 V(X)$ :\n' +
        '$$\n' +
        'V(M_n) = \\frac{1}{n^2}\\,V\\!\\left(\\sum_{k=1}^{n} X_k\\right) = \\frac{1}{n^2}\\sum_{k=1}^{n} V(X_k) = \\frac{n\\,p(1 - p)}{n^2} = \\frac{p(1 - p)}{n}.\n' +
        '$$\n\n' +
        '**2. Majoration uniforme et inégalité de concentration**\n\n' +
        'Pour tout réel $p$, la mise sous forme canonique donne :\n' +
        '$$\n' +
        'p(1 - p) = -p^2 + p = \\frac{1}{4} - \\left(p - \\frac{1}{2}\\right)^2.\n' +
        '$$\n' +
        'Comme $\\left(p - \\dfrac{1}{2}\\right)^2 \\ge 0$, on en déduit immédiatement que pour tout $p \\in [0\\,;\\, 1]$ :\n' +
        '$$\n' +
        'p(1 - p) \\le \\frac{1}{4} \\qquad \\left(\\text{avec égalité si et seulement si } p = \\frac{1}{2}\\right).\n' +
        '$$\n' +
        'En appliquant l’inégalité de Bienaymé-Tchebychev (inégalité de concentration) à $M_n$ pour tout $\\varepsilon > 0$ :\n' +
        '$$\n' +
        'P\\big(|M_n - p| \\ge \\varepsilon\\big) \\le \\frac{V(M_n)}{\\varepsilon^2} = \\frac{p(1 - p)}{n\\varepsilon^2} \\le \\frac{1}{4n\\varepsilon^2}.\n' +
        '$$\n\n' +
        '**3. Dimensionnement sans information a priori ($\\varepsilon = 0{,}02$, risque $\\alpha = 0{,}05$)**\n\n' +
        'Par passage à l’événement contraire :\n' +
        '$$\n' +
        'P\\big(|M_n - p| < 0{,}02\\big) \\ge 0{,}95 \\iff P\\big(|M_n - p| \\ge 0{,}02\\big) \\le 0{,}05.\n' +
        '$$\n' +
        'D’après la question 2, une **condition suffisante** est :\n' +
        '$$\n' +
        '\\frac{1}{4n\\,(0{,}02)^2} \\le 0{,}05 \\iff \\frac{1}{4n \\times 4 \\times 10^{-4}} \\le 0{,}05 \\iff n \\ge \\frac{1}{0{,}05 \\times 16 \\times 10^{-4}} = \\frac{1}{8 \\times 10^{-5}} = 12\\,500.\n' +
        '$$\n' +
        'Il suffit donc de contrôler **$n = 12\\,500$ composants** pour garantir la précision souhaitée quelle que soit la valeur inconnue de $p \\in [0\\,;\\, 1]$.\n\n' +
        '**4. Dimensionnement sachant $p \\in [0\\,;\\, 0{,}1]$**\n\n' +
        'La fonction $g(p) = p(1 - p) = -p^2 + p$ est dérivable sur $[0\\,;\\, 0{,}1]$ et $g\'(p) = 1 - 2p > 0$ sur $[0\\,;\\, 0{,}1]$ (puisque $0{,}1 < 0{,}5$). La fonction $g$ est donc strictement croissante sur $[0\\,;\\, 0{,}1]$ et son maximum sur cet intervalle vaut :\n' +
        '$$\n' +
        '\\max_{p \\in [0\\,;\\, 0{,}1]} p(1 - p) = g(0{,}1) = 0{,}1 \\times 0{,}9 = 0{,}09.\n' +
        '$$\n' +
        'L’inégalité de concentration donne alors $P(|M_n - p| \\ge 0{,}02) \\le \\dfrac{0{,}09}{n\\,(0{,}02)^2}$. La nouvelle condition suffisante est :\n' +
        '$$\n' +
        '\\frac{0{,}09}{n \\times 4 \\times 10^{-4}} \\le 0{,}05 \\iff n \\ge \\frac{0{,}09}{0{,}05 \\times 4 \\times 10^{-4}} = \\frac{0{,}09}{2 \\times 10^{-5}} = 4\\,500.\n' +
        '$$\n' +
        'Une taille de **$n = 4\\,500$ composants** suffit ! On économise ainsi $12\\,500 - 4\\,500 = 8\\,000$ tests, soit :\n' +
        '$$\n' +
        '\\frac{8\\,000}{12\\,500} = \\frac{16}{25} = 64\\,\\% \\text{ de composants testés en moins.}\n' +
        '$$\n\n' +
        '**5. Comparaison avec la loi binomiale pour $p = 0{,}5$, $n = 100$ et $\\varepsilon = 0{,}1$**\n\n' +
        '- *Borne de Bienaymé-Tchebychev :*\n' +
        '$$\n' +
        'P\\big(|M_{100} - 0{,}5| \\ge 0{,}1\\big) \\le \\frac{1}{4 \\times 100 \\times (0{,}1)^2} = \\frac{1}{4} = 0{,}25 \\quad (25\\,\\%).\n' +
        '$$\n' +
        '- *Valeur exacte via $S_{100} \\sim \\mathcal{B}(100\\,;\\, 0{,}5)$ :* $P(|M_{100} - 0{,}5| \\ge 0{,}1) = P(S_{100} \\le 40) + P(S_{100} \\ge 60) \\approx 0{,}0569$ (soit $5{,}69\\,\\%$).\n' +
        '- *Interprétation :* la borne de Bienaymé-Tchebychev ($25\\,\\%$) est ici **plus de 4 fois trop pessimiste** par rapport à la probabilité réelle ($5{,}69\\,\\%$). C’est le prix de son universalité : elle n’utilise que l’espérance et la variance, sans exploiter la décroissance exponentielle des queues de la loi binomiale (que capturent l’inégalité de Hoeffding ou le théorème central limite).',
      agregNote:
        'Au Bac, rédigez toujours avec précision le lien logique à la question 3 : « $\\dfrac{1}{4n\\varepsilon^2} \\le 0{,}05$ est une **condition suffisante** (et non nécessaire) pour que $P(|M_n - p| \\ge \\varepsilon) \\le 0{,}05$ ». Écrire « il faut au moins $12\\,500$ composants » est une erreur logique classique sanctionnée par le jury : en réalité, par le théorème central limite (hors programme de Terminale), environ $2\\,500$ composants suffisent pour un intervalle de confiance asymptotique à $95\\,\\%$ !'
    },

    // =========================================================================
    // TERMINALE MATHS COMPLÉMENTAIRES (tle-comp) — 12 nouveaux exercices
    // =========================================================================

    // -------------------------------------------------------------------------
    // comp-1 : Modèles d'évolution discrets et continus — 3 exercices
    // -------------------------------------------------------------------------
    {
      id: 'ex-comp-1-2',
      level: 'tle-comp',
      chapterId: 'comp-1',
      title: 'Modèle de Malthus : croissance exponentielle, temps de doublement et passage discret–continu',
      difficulty: 1,
      duration: '15 min',
      tags: ['Modèle de Malthus', 'Exponentielle', 'Temps de doublement', 'Suite géométrique'],
      statement:
        'Dans un bioréacteur disposant de nutriments en excès, une culture bactérienne évolue selon le **modèle exponentiel de Malthus** : son effectif $N(t)$ (où $t \\ge 0$ est exprimé en heures) vérifie l’équation différentielle :\n' +
        '$$\n' +
        'N\'(t) = k\\, N(t) \\qquad \\text{avec } k = 0{,}2\\text{ h}^{-1} \\text{ et } N(0) = 500.\n' +
        '$$\n\n' +
        '1. Donner l’expression explicite de $N(t)$ pour tout $t \\ge 0$, puis calculer l’effectif de la colonie au bout de $5$ heures (arrondi à l’entier).\n\n' +
        '2. **Temps de doublement :** démontrer que la durée $T_d$ nécessaire pour que la population double ne dépend ni de l’effectif initial $N(0)$ ni de l’instant $t$ choisi, et vaut :\n' +
        '$$\n' +
        'T_d = \\frac{\\ln(2)}{k}.\n' +
        '$$\n' +
        '  Calculer $T_d$ dans le cas présent, en heures puis en heures et minutes (arrondi à la minute près).\n\n' +
        '3. Pour tout entier naturel $n$, on pose $u_n = N(n)$ (relevé discret heure par heure). Montrer que la suite $(u_n)$ est géométrique, préciser sa raison $q$, et déterminer le **taux d’augmentation horaire exact** en pourcentage (à $0{,}01\\,\\%$ près). Pourquoi est-il strictement supérieur à $20\\,\\%$ ?',
      hints: [
        'Pour la question 2, résolvez l’équation $N(t + T_d) = 2\\,N(t)$ en simplifiant par $N(t) > 0$ grâce à la propriété $\\mathrm{e}^{k(t + T_d)} = \\mathrm{e}^{kt} \\cdot \\mathrm{e}^{kT_d}$ !',
        'À la question 3, le taux d’évolution horaire discret est $(q - 1) \\times 100\\,\\%$ avec $q = \\mathrm{e}^{0{,}2}$ : comparez $\\mathrm{e}^{0{,}2}$ à $1 + 0{,}2$ !'
      ],
      solution:
        '**1. Expression de $N(t)$ et effectif après $5$ heures**\n\n' +
        'Les solutions de $N\' = 0{,}2\\,N$ sur $[0\\,;\\, +\\infty[$ sont les fonctions $t \\mapsto C\\mathrm{e}^{0{,}2 t}$ ($C \\in \\mathbb{R}$).\n' +
        'La condition initiale $N(0) = 500$ impose $C\\mathrm{e}^0 = 500 \\iff C = 500$, d’où :\n' +
        '$$\n' +
        '\\forall t \\ge 0, \\qquad N(t) = 500\\mathrm{e}^{0{,}2 t}.\n' +
        '$$\n' +
        'Au bout de $t = 5$ heures : $N(5) = 500\\mathrm{e}^{0{,}2 \\times 5} = 500\\mathrm{e} \\approx 1\\,359{,}14$, soit environ **$1\\,359$ bactéries**.\n\n' +
        '**2. Temps de doublement $T_d$**\n\n' +
        'Soit $t \\ge 0$ un instant quelconque. Cherchons la durée $T_d > 0$ telle que $N(t + T_d) = 2\\,N(t)$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '500\\mathrm{e}^{k(t + T_d)} = 2 \\times 500\\mathrm{e}^{kt} &\\iff \\mathrm{e}^{kt} \\cdot \\mathrm{e}^{kT_d} = 2\\mathrm{e}^{kt} \\\\\n' +
        '&\\iff \\mathrm{e}^{kT_d} = 2 \\qquad (\\text{car } \\mathrm{e}^{kt} > 0) \\\\\n' +
        '&\\iff kT_d = \\ln(2) \\iff T_d = \\frac{\\ln(2)}{k}.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Cette durée est totalement **indépendante** de $N(0)$ et de $t$ (caractéristique de toute croissance exponentielle).\n' +
        'Pour $k = 0{,}2\\text{ h}^{-1}$ :\n' +
        '$$\n' +
        'T_d = \\frac{\\ln(2)}{0{,}2} = 5\\ln(2) \\approx 3{,}4657\\text{ h}.\n' +
        '$$\n' +
        'Or $0{,}4657 \\times 60 \\approx 27{,}94\\text{ min}$, donc le temps de doublement vaut environ **$3\\text{ h } 28\\text{ min}$**.\n\n' +
        '**3. Modèle discret associé et taux horaire exact**\n\n' +
        'Pour tout entier naturel $n$ :\n' +
        '$$\n' +
        'u_{n+1} = N(n + 1) = 500\\mathrm{e}^{0{,}2(n + 1)} = 500\\mathrm{e}^{0{,}2 n} \\cdot \\mathrm{e}^{0{,}2} = \\mathrm{e}^{0{,}2}\\, u_n.\n' +
        '$$\n' +
        'La suite $(u_n)$ est donc **géométrique** de premier terme $u_0 = 500$ et de raison **$q = \\mathrm{e}^{0{,}2} \\approx 1{,}2214$**.\n' +
        'Le taux d’augmentation horaire exact vaut $(q - 1) \\times 100\\,\\% \\approx +22{,}14\\,\\%$.\n' +
        '*Explication :* par convexité de l’exponentielle, $\\mathrm{e}^{0{,}2} > 1 + 0{,}2 = 1{,}20$. Dans le modèle continu, les nouvelles bactéries apparues *au cours* de l’heure se reproduisent immédiatement à leur tour (phénomène de capitalisation continue), ce qui produit un accroissement horaire de $22{,}14\\,\\%$ supérieur au taux instantané $k = 20\\,\\%$.',
      agregNote:
        'En finance comme en biologie, cette distinction entre taux instantané continu $k$ et taux effectif périodique $\\mathrm{e}^k - 1$ est fondamentale : un placement capitalisé en continu au taux annuel instantané de $k = 20\\,\\%$ rapporte réellement $\\mathrm{e}^{0{,}2} - 1 \\approx 22{,}14\\,\\%$ au bout d’un an !'
    },
    {
      id: 'ex-comp-1-3',
      level: 'tle-comp',
      chapterId: 'comp-1',
      title: 'Courbe logistique de Verhulst : point d’inflexion à $K/2$ et taux de croissance maximal',
      difficulty: 3,
      duration: '22 min',
      tags: ['Modèle de Verhulst', 'Logistique', 'Point d’inflexion', 'Convexité'],
      statement:
        'Pour modéliser l’évolution d’une population de poissons dans un lac aux ressources limitées, on utilise la **fonction logistique de Verhulst** définie sur $[0\\,;\\, +\\infty[$ par :\n' +
        '$$\n' +
        'f(t) = \\frac{K}{1 + 9\\mathrm{e}^{-0{,}5 t}}, \\qquad \\text{avec } K = 10,\n' +
        '$$\n' +
        'où $t$ est le temps (en années) et $f(t)$ l’effectif exprimé en milliers de poissons.\n\n' +
        '1. Calculer l’effectif initial $f(0)$ ainsi que la limite $\\displaystyle \\lim_{t \\to +\\infty} f(t)$, et interpréter la constante $K = 10$.\n\n' +
        '2. Calculer $f\'(t)$ pour tout $t \\ge 0$, vérifier que $f$ est solution de l’équation différentielle logistique :\n' +
        '$$\n' +
        'y\' = 0{,}5\\, y\\left(1 - \\frac{y}{10}\\right),\n' +
        '$$\n' +
        'et en déduire le sens de variation de $f$ sur $[0\\,;\\, +\\infty[$.\n\n' +
        '3. En dérivant la relation $f\'(t) = 0{,}5\\, f(t) - 0{,}05\\,[f(t)]^2$, montrer que pour tout $t \\ge 0$ :\n' +
        '$$\n' +
        'f\'\'(t) = 0{,}5\\, f\'(t)\\left(1 - \\frac{f(t)}{5}\\right).\n' +
        '$$\n\n' +
        '4. En déduire la convexité de $f$, démontrer que la courbe $\\mathcal{C}_f$ admet un unique **point d’inflexion** atteint lorsque la population vaut exactement la moitié de la capacité d’accueil ($f(t_0) = \\dfrac{K}{2} = 5$), puis calculer l’instant exact $t_0$ (arrondi à $10^{-2}$) et la vitesse de croissance maximale $f\'(t_0)$.',
      hints: [
        'À la question 3, dériver l’équation différentielle $f\' = 0{,}5 f - 0{,}05 f^2$ en utilisant $(f^2)\' = 2f\'f$ évite le calcul lourd de la dérivée d’un quotient au carré !',
        'À la question 4, puisque $f\'(t) > 0$ sur $[0\\,;\\, +\\infty[$, le signe de $f\'\'(t)$ est exactement celui de $1 - \\dfrac{f(t)}{5}$, qui change de signe lorsque $f(t) = 5$ !'
      ],
      solution:
        '**1. Population initiale et limite asymptotique**\n\n' +
        '- À $t = 0$ : $f(0) = \\dfrac{10}{1 + 9\\mathrm{e}^0} = \\dfrac{10}{10} = 1$, soit **$1\\,000$ poissons** initialement.\n' +
        '- Lorsque $t \\to +\\infty$, $-0{,}5 t \\to -\\infty$, donc $\\mathrm{e}^{-0{,}5 t} \\to 0$ et :\n' +
        '$$\n' +
        '\\lim_{t \\to +\\infty} f(t) = \\frac{10}{1 + 0} = 10.\n' +
        '$$\n' +
        '  La constante **$K = 10$** représente la **capacité d’accueil** (ou seuil de saturation) du lac : $10\\,000$ poissons.\n\n' +
        '**2. Dérivée, équation logistique et variations**\n\n' +
        'Pour tout $t \\ge 0$, $1 + 9\\mathrm{e}^{-0{,}5 t} > 1 > 0$, donc $f$ est dérivable sur $[0\\,;\\, +\\infty[$ et (forme $\\dfrac{10}{u}$ de dérivée $-\\dfrac{10u\'}{u^2}$) :\n' +
        '$$\n' +
        'f\'(t) = -\\frac{10 \\times 9(-0{,}5)\\mathrm{e}^{-0{,}5 t}}{(1 + 9\\mathrm{e}^{-0{,}5 t})^2} = \\frac{45\\mathrm{e}^{-0{,}5 t}}{(1 + 9\\mathrm{e}^{-0{,}5 t})^2}.\n' +
        '$$\n' +
        'Vérifions l’équation différentielle logistique :\n' +
        '$$\n' +
        '0{,}5\\, f(t)\\left(1 - \\frac{f(t)}{10}\\right) = 0{,}5 \\cdot \\frac{10}{1 + 9\\mathrm{e}^{-0{,}5 t}} \\cdot \\left(1 - \\frac{1}{1 + 9\\mathrm{e}^{-0{,}5 t}}\\right) = \\frac{5}{1 + 9\\mathrm{e}^{-0{,}5 t}} \\cdot \\frac{9\\mathrm{e}^{-0{,}5 t}}{1 + 9\\mathrm{e}^{-0{,}5 t}} = \\frac{45\\mathrm{e}^{-0{,}5 t}}{(1 + 9\\mathrm{e}^{-0{,}5 t})^2} = f\'(t).\n' +
        '$$\n' +
        'Comme $45\\mathrm{e}^{-0{,}5 t} > 0$ et $(1 + 9\\mathrm{e}^{-0{,}5 t})^2 > 0$, on a **$f\'(t) > 0$ pour tout $t \\ge 0$** : la fonction $f$ est **strictement croissante** de $1$ à $10$ sur $[0\\,;\\, +\\infty[$.\n\n' +
        '**3. Expression factorisée de la dérivée seconde $f\'\'(t)$**\n\n' +
        'En développant l’équation différentielle : $f\'(t) = 0{,}5\\,f(t) - 0{,}05\\,[f(t)]^2$. La fonction $f$ étant deux fois dérivable, on dérive membre à membre :\n' +
        '$$\n' +
        'f\'\'(t) = 0{,}5\\, f\'(t) - 0{,}05 \\times 2\\,f\'(t)f(t) = 0{,}5\\, f\'(t) - 0{,}1\\, f\'(t)f(t) = 0{,}5\\, f\'(t)\\left(1 - \\frac{f(t)}{5}\\right).\n' +
        '$$\n\n' +
        '**4. Convexité, point d’inflexion en $K/2$ et taux de croissance maximal**\n\n' +
        'Comme $0{,}5\\,f\'(t) > 0$ pour tout $t \\ge 0$, $f\'\'(t)$ a exactement le même signe que $1 - \\dfrac{f(t)}{5}$, c’est-à-dire le signe de $5 - f(t)$.\n' +
        'Résolvons $f(t_0) = 5 = \\dfrac{K}{2}$ :\n' +
        '$$\n' +
        '\\frac{10}{1 + 9\\mathrm{e}^{-0{,}5 t_0}} = 5 \\iff 1 + 9\\mathrm{e}^{-0{,}5 t_0} = 2 \\iff \\mathrm{e}^{-0{,}5 t_0} = \\frac{1}{9} \\iff -0{,}5 t_0 = -\\ln(9) \\iff t_0 = 2\\ln(9) = 4\\ln(3) \\approx 4{,}39\\text{ ans.}\n' +
        '$$\n' +
        'Puisque $f$ est strictement croissante :\n' +
        '- sur $[0\\,;\\, t_0[$, $f(t) < 5 \\implies f\'\'(t) > 0$ : **$f$ est convexe** (la croissance s’accélère) ;\n' +
        '- sur $]t_0\\,;\\, +\\infty[$, $f(t) > 5 \\implies f\'\'(t) < 0$ : **$f$ est concave** (la croissance ralentit vers la saturation).\n\n' +
        '$f\'\'$ s’annule en changeant de signe en $t_0 = 4\\ln(3)$ : la courbe en S (sigmoïde) admet un unique **point d’inflexion** de coordonnées $(4\\ln(3)\\,;\\, 5)$, correspondant à exactement **$50\\,\\%$ de la capacité d’accueil**.\n' +
        'À cet instant, la vitesse de croissance $f\'(t)$ passe par son **maximum**, égal à :\n' +
        '$$\n' +
        'f\'(t_0) = 0{,}5 \\times 5 \\times \\left(1 - \\frac{5}{10}\\right) = 1{,}25\\text{ millier/an} = 1\\,250\\text{ poissons par an.}\n' +
        '$$',
      agregNote:
        'En écologie et en gestion durable des pêches, le niveau $y = K/2$ (où la croissance naturelle $f\'(t)$ est maximale) s’appelle le **rendement maximal durable** (MSY) : c’est exactement le stock qui maximise le renouvellement annuel de la ressource !'
    },
    {
      id: 'ex-comp-1-4',
      level: 'tle-comp',
      chapterId: 'comp-1',
      title: 'Remboursement d’un emprunt à mensualités constantes : suite arithmético-géométrique',
      difficulty: 3,
      duration: '22 min',
      tags: ['Suite arithmético-géométrique', 'Emprunt', 'Mensualités', 'Mathématiques financières'],
      statement:
        'Pour financer ses études, une étudiante contracte un emprunt bancaire d’un capital $C_0 = 12\\,000$ €, remboursable en $N = 48$ mensualités constantes de montant $m$ (en €), au taux d’intérêt mensuel fixe $t = 0{,}5\\,\\%$ (soit $t = 0{,}005$).\n' +
        'À la fin de chaque mois, le capital restant dû augmente des intérêts du mois (soit $0{,}5\\,\\%$ de ce capital), puis est diminué de la mensualité $m$. On note $C_n$ le capital restant dû après le $n$-ième versement ($0 \\le n \\le 48$).\n\n' +
        '1. Justifier que pour tout entier $n \\in \\{0, 1, \\dots, 47\\}$,\n' +
        '$$\n' +
        'C_{n+1} = 1{,}005\\, C_n - m.\n' +
        '$$\n\n' +
        '2. On introduit la suite auxiliaire définie par $v_n = C_n - \\dfrac{m}{0{,}005} = C_n - 200m$. Démontrer que $(v_n)$ est géométrique de raison $q = 1{,}005$, puis en déduire que pour tout $n \\in \\{0, \\dots, 48\\}$ :\n' +
        '$$\n' +
        'C_n = C_0 \\cdot 1{,}005^n - m\\,\\frac{1{,}005^n - 1}{0{,}005}.\n' +
        '$$\n\n' +
        '3. Le prêt étant intégralement remboursé après la $48^{\\text{e}}$ mensualité ($C_{48} = 0$), démontrer la formule bancaire officielle de la mensualité :\n' +
        '$$\n' +
        'm = \\frac{C_0 \\cdot t}{1 - (1 + t)^{-N}},\n' +
        '$$\n' +
        'puis calculer la mensualité $m$ au centime près ainsi que le **coût total des intérêts** sur les $4$ années.\n\n' +
        '4. Décomposer la toute première mensualité ($n = 1$) en part d’intérêts et part de capital amorti, puis calculer $C_1$.',
      hints: [
        'Pour passer de $C_{48} = 0$ à la formule de la question 3, isolez $m = \\dfrac{C_0 \\cdot t \\cdot (1 + t)^{48}}{(1 + t)^{48} - 1}$, puis divisez le numérateur et le dénominateur par $(1 + t)^{48}$ !',
        'Le coût total du crédit (total des intérêts versés à la banque) est simplement égal à la somme totale remboursée ($48\\,m$) diminuée du capital initialement emprunté ($C_0 = 12\\,000$ €) !'
      ],
      solution:
        '**1. Relation de récurrence sur $C_n$**\n\n' +
        'Au cours du $(n + 1)$-ième mois, le capital restant dû $C_n$ produit un intérêt de $0{,}005\\,C_n$, ce qui le porte à $C_n + 0{,}005\\,C_n = 1{,}005\\,C_n$. Après paiement de la mensualité $m$, il reste :\n' +
        '$$\n' +
        'C_{n+1} = 1{,}005\\, C_n - m.\n' +
        '$$\n\n' +
        '**2. Suite auxiliaire $(v_n)$ et expression explicite de $C_n$**\n\n' +
        'Pour tout $n \\in \\{0, \\dots, 47\\}$ :\n' +
        '$$\n' +
        'v_{n+1} = C_{n+1} - 200m = (1{,}005\\,C_n - m) - 200m = 1{,}005\\,C_n - 201m = 1{,}005(C_n - 200m) = 1{,}005\\,v_n,\n' +
        '$$\n' +
        'car $1{,}005 \\times 200 = 201$. La suite $(v_n)$ est donc **géométrique** de raison $q = 1{,}005$ et de premier terme $v_0 = C_0 - 200m$.\n' +
        'Ainsi, pour tout $n \\in \\{0, \\dots, 48\\}$, $v_n = v_0 \\cdot 1{,}005^n = (C_0 - 200m)\\,1{,}005^n$, d’où :\n' +
        '$$\n' +
        'C_n = v_n + 200m = C_0 \\cdot 1{,}005^n - 200m(1{,}005^n - 1) = C_0 \\cdot 1{,}005^n - m\\,\\frac{1{,}005^n - 1}{0{,}005}.\n' +
        '$$\n\n' +
        '**3. Formule de la mensualité $m$ et coût total des intérêts**\n\n' +
        'En écrivant plus généralement $1{,}005 = 1 + t$ et en traduisant la condition de solde $C_N = 0$ :\n' +
        '$$\n' +
        'C_0(1 + t)^N - m\\,\\frac{(1 + t)^N - 1}{t} = 0 \\iff m = \\frac{C_0 \\cdot t \\cdot (1 + t)^N}{(1 + t)^N - 1}.\n' +
        '$$\n' +
        'En divisant numérateur et dénominateur par $(1 + t)^N > 0$, on obtient la formule bancaire classique :\n' +
        '$$\n' +
        'm = \\frac{C_0 \\cdot t}{1 - (1 + t)^{-N}}.\n' +
        '$$\n' +
        'Application numérique pour $C_0 = 12\\,000$, $t = 0{,}005$ et $N = 48$ :\n' +
        '$$\n' +
        'm = \\frac{12\\,000 \\times 0{,}005}{1 - 1{,}005^{-48}} = \\frac{60}{1 - 1{,}005^{-48}} \\approx 281{,}82\\text{ euros.}\n' +
        '$$\n' +
        'Le montant total remboursé sur $48$ mois vaut $48 \\times 281{,}82 = 13\\,527{,}36$ € (ou $13\\,527{,}38$ € sans arrondi intermédiaire), d’où un **coût total des intérêts d’environ $1\\,527{,}36$ €**.\n\n' +
        '**4. Décomposition de la première mensualité**\n\n' +
        '- *Intérêts du 1er mois :* $I_1 = 0{,}005 \\times 12\\,000 = 60{,}00$ €.\n' +
        '- *Capital amorti :* $A_1 = m - I_1 \\approx 281{,}82 - 60{,}00 = 221{,}82$ €.\n' +
        '- *Capital restant dû après le 1er mois :* $C_1 = C_0 - A_1 \\approx 12\\,000 - 221{,}82 = 11\\,778{,}18$ €.',
      agregNote:
        'Un résultat économique crucial à comprendre : au fil des mensualités, $C_n$ diminue, donc la part d’**intérêts** $I_{n+1} = t\\,C_n$ décroît chaque mois tandis que la part de **capital amorti** $A_{n+1} = m - t\\,C_n$ croît (en progression géométrique de raison $1 + t$ !). C’est pourquoi l’on paie le plus d’intérêts en début de prêt.'
    },

    // -------------------------------------------------------------------------
    // comp-2 : Lois de probabilité discrètes — 3 exercices
    // -------------------------------------------------------------------------
    {
      id: 'ex-comp-2-2',
      level: 'tle-comp',
      chapterId: 'comp-2',
      title: 'Loi uniforme discrète sur $\\{1, \\dots, n\\}$ : espérance $\\frac{n + 1}{2}$ et variance $\\frac{n^2 - 1}{12}$',
      difficulty: 2,
      duration: '20 min',
      tags: ['Loi uniforme discrète', 'Espérance', 'Variance', 'Récurrence'],
      statement:
        'Soit $n \\in \\mathbb{N}^*$ et soit $X$ une variable aléatoire suivant la **loi uniforme discrète** sur $\\{1, 2, \\dots, n\\}$, c’est-à-dire telle que $P(X = k) = \\dfrac{1}{n}$ pour tout $k \\in \\{1, 2, \\dots, n\\}$.\n\n' +
        '1. En utilisant la somme des $n$ premiers entiers $\\displaystyle \\sum_{k=1}^{n} k = \\frac{n(n + 1)}{2}$, démontrer que :\n' +
        '$$\n' +
        'E(X) = \\frac{n + 1}{2}.\n' +
        '$$\n\n' +
        '2. Démontrer par récurrence que pour tout entier $n \\ge 1$,\n' +
        '$$\n' +
        '\\sum_{k=1}^{n} k^2 = \\frac{n(n + 1)(2n + 1)}{6}.\n' +
        '$$\n\n' +
        '3. À l’aide de la formule de König-Huygens $V(X) = E(X^2) - \\big[E(X)\\big]^2$, démontrer que :\n' +
        '$$\n' +
        'V(X) = \\frac{n^2 - 1}{12}.\n' +
        '$$\n\n' +
        '4. *Application aux dés :* comparer les espérances et les écarts-types d’un dé équilibré à $6$ faces ($X_6$) et d’un dé équilibré à $12$ faces ($X_{12}$), puis calculer la probabilité $P\\big(|X_6 - E(X_6)| \\le \\sigma(X_6)\\big)$.',
      hints: [
        'Pour l’hérédité de la question 2, factorisez $\\dfrac{n(n + 1)(2n + 1)}{6} + (n + 1)^2$ par $\\dfrac{n + 1}{6}$ avant de développer l’intérieur : vous obtenez $2n^2 + 7n + 6 = (n + 2)(2n + 3)$ !',
        'Pour la question 3, mettez $\\dfrac{n + 1}{12}$ en facteur dans $\\dfrac{(n + 1)(2n + 1)}{6} - \\dfrac{(n + 1)^2}{4}$ : l’expression se simplifie instantanément en $\\dfrac{(n + 1)(n - 1)}{12}$ !'
      ],
      solution:
        '**1. Espérance de la loi uniforme discrète**\n\n' +
        'Par définition de l’espérance :\n' +
        '$$\n' +
        'E(X) = \\sum_{k=1}^{n} k\\, P(X = k) = \\frac{1}{n}\\sum_{k=1}^{n} k = \\frac{1}{n} \\cdot \\frac{n(n + 1)}{2} = \\frac{n + 1}{2}.\n' +
        '$$\n\n' +
        '**2. Somme des carrés par récurrence**\n\n' +
        'Notons $\\mathcal{P}(n)$ : « $\\sum_{k=1}^{n} k^2 = \\dfrac{n(n + 1)(2n + 1)}{6}$ ».\n' +
        '- *Initialisation ($n = 1$) :* $\\sum_{k=1}^{1} k^2 = 1^2 = 1$, et $\\dfrac{1 \\times 2 \\times 3}{6} = 1$. Donc $\\mathcal{P}(1)$ est vraie.\n' +
        '- *Hérédité :* supposons $\\mathcal{P}(n)$ vraie pour un entier $n \\ge 1$ fixé. Alors :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\sum_{k=1}^{n+1} k^2 &= \\left(\\sum_{k=1}^{n} k^2\\right) + (n + 1)^2 = \\frac{n(n + 1)(2n + 1)}{6} + (n + 1)^2 \\\\\n' +
        '&= \\frac{n + 1}{6}\\big[n(2n + 1) + 6(n + 1)\\big] \\\\\n' +
        '&= \\frac{n + 1}{6}\\big(2n^2 + 7n + 6\\big) = \\frac{(n + 1)(n + 2)(2n + 3)}{6},\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'car $(n + 2)(2n + 3) = 2n^2 + 3n + 4n + 6 = 2n^2 + 7n + 6$. Comme $2(n + 1) + 1 = 2n + 3$, $\\mathcal{P}(n + 1)$ est établie.\n' +
        '- *Conclusion :* par récurrence, la formule est vraie pour tout $n \\ge 1$.\n\n' +
        '**3. Variance par König-Huygens**\n\n' +
        'Calculons d’abord le moment d’ordre $2$ :\n' +
        '$$\n' +
        'E(X^2) = \\sum_{k=1}^{n} k^2\\, P(X = k) = \\frac{1}{n} \\cdot \\frac{n(n + 1)(2n + 1)}{6} = \\frac{(n + 1)(2n + 1)}{6}.\n' +
        '$$\n' +
        'Par la formule de König-Huygens :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'V(X) &= E(X^2) - \\big[E(X)\\big]^2 = \\frac{(n + 1)(2n + 1)}{6} - \\frac{(n + 1)^2}{4} \\\\\n' +
        '&= \\frac{n + 1}{12}\\big[2(2n + 1) - 3(n + 1)\\big] \\\\\n' +
        '&= \\frac{n + 1}{12}(4n + 2 - 3n - 3) = \\frac{(n + 1)(n - 1)}{12} = \\frac{n^2 - 1}{12}.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '**4. Application aux dés à $6$ et $12$ faces**\n\n' +
        '- **Dé à $6$ faces ($n = 6$) :** $E(X_6) = \\dfrac{7}{2} = 3{,}5$, $V(X_6) = \\dfrac{36 - 1}{12} = \\dfrac{35}{12}$, donc $\\sigma(X_6) = \\sqrt{\\dfrac{35}{12}} \\approx 1{,}708$.\n' +
        '- **Dé à $12$ faces ($n = 12$) :** $E(X_{12}) = \\dfrac{13}{2} = 6{,}5$, $V(X_{12}) = \\dfrac{144 - 1}{12} = \\dfrac{143}{12}$, donc $\\sigma(X_{12}) = \\sqrt{\\dfrac{143}{12}} \\approx 3{,}452$ (un peu plus du double de $\\sigma(X_6)$).\n' +
        '- **Probabilité dans un écart-type autour de la moyenne pour $X_6$ :**\n' +
        '$$\n' +
        '|X_6 - 3{,}5| \\le 1{,}708 \\iff 1{,}792 \\le X_6 \\le 5{,}208 \\iff X_6 \\in \\{2, 3, 4, 5\\}.\n' +
        '$$\n' +
        '  Donc **$P\\big(|X_6 - E(X_6)| \\le \\sigma(X_6)\\big) = \\dfrac{4}{6} = \\dfrac{2}{3} \\approx 66{,}7\\,\\%$**.',
      agregNote:
        'Testez toujours une formule générale sur le cas trivial $n = 1$ : pour $n = 1$, $X$ est constante égale à $1$, et nos formules donnent bien $E(X) = \\frac{1 + 1}{2} = 1$ et $V(X) = \\frac{1^2 - 1}{12} = 0$ ! De plus, remarquez le lien avec la loi uniforme continue $\\mathcal{U}([0\\,;\\, n])$ dont la variance vaut $\\frac{n^2}{12}$ : à grande échelle, le « $-1$ » disparaît.'
    },
    {
      id: 'ex-comp-2-3',
      level: 'tle-comp',
      chapterId: 'comp-2',
      title: 'Choix de modèle : loi binomiale, loi géométrique et loi géométrique tronquée',
      difficulty: 3,
      duration: '22 min',
      tags: ['Loi binomiale', 'Loi géométrique', 'Loi tronquée', 'Modélisation'],
      statement:
        'Une archère atteint le centre de sa cible avec une probabilité $p = 0{,}4$ à chaque tir, les tirs étant supposés indépendants et identiques.\n\n' +
        '1. **Scénario 1 (nombre de flèches fixé) :** l’archère tire exactement $10$ flèches et on note $X$ le nombre de fois où elle atteint le centre.\n' +
        '   Identifier la loi de $X$, puis calculer $E(X)$, $P(X = 4)$ et $P(X \\ge 1)$ (arrondis à $10^{-4}$).\n\n' +
        '2. **Scénario 2 (tir jusqu’au premier succès) :** elle tire indéfiniment jusqu’à atteindre le centre pour la première fois, et on note $Y$ le numéro du tir où ce premier succès survient.\n' +
        '   Identifier la loi de $Y$, calculer $E(Y)$, $P(Y = 4)$ et $P(Y \\le 4)$, puis expliquer clairement pourquoi les événements $(X = 4)$ et $(Y = 4)$ ont des significations (et des probabilités) totalement différentes.\n\n' +
        '3. **Scénario 3 (loi géométrique tronquée) :** en pratique, son carquois ne contient que **$4$ flèches**. Elle s’arrête dès qu’elle atteint le centre **ou** dès qu’elle a épuisé ses $4$ flèches. On note $Z$ le nombre de flèches effectivement tirées.\n' +
        '- a) Déterminer la loi de probabilité complète de $Z$ sous forme de tableau (en justifiant soigneusement $P(Z = 4)$).\n' +
        '- b) Calculer le nombre moyen de flèches tirées $E(Z)$ et le comparer à $E(Y)$.',
      hints: [
        'Pour ne jamais confondre loi binomiale et loi géométrique : la loi **binomiale** compte un **nombre de succès** sur $n$ essais fixés ($X \\in \\{0, \\dots, n\\}$), tandis que la loi **géométrique** compte le **rang du 1er succès** ($Y \\in \\mathbb{N}^*$).',
        'Pour la loi géométrique tronquée $Z$, attention à la dernière valeur $Z = 4$ : elle regroupe **deux** issues (échouer les $3$ premiers tirs puis réussir le $4^{\\text{e}}$, **ou** échouer les $4$ tirs), ce qui revient simplement à « échouer les $3$ premiers tirs », soit $P(Z = 4) = P(Y \\ge 4) = (1 - p)^3$ !'
      ],
      solution:
        '**1. Scénario 1 : loi binomiale**\n\n' +
        'On répète $n = 10$ épreuves de Bernoulli identiques et indépendantes de paramètre $p = 0{,}4$, et $X$ compte le nombre de succès : **$X \\sim \\mathcal{B}(10\\,;\\, 0{,}4)$**.\n' +
        '- $E(X) = np = 10 \\times 0{,}4 = 4$ centres atteints en moyenne.\n' +
        '- $P(X = 4) = \\binom{10}{4} (0{,}4)^4 (0{,}6)^6 = 210 \\times 0{,}0256 \\times 0{,}046656 \\approx 0{,}2508$.\n' +
        '- $P(X \\ge 1) = 1 - P(X = 0) = 1 - 0{,}6^{10} \\approx 1 - 0{,}006047 = 0{,}9940$.\n\n' +
        '**2. Scénario 2 : loi géométrique**\n\n' +
        '$Y$ compte le rang du **premier succès** dans une succession d’épreuves de Bernoulli indépendantes de paramètre $p = 0{,}4$ : **$Y \\sim \\mathcal{G}(0{,}4)$**.\n' +
        '- $E(Y) = \\dfrac{1}{p} = \\dfrac{1}{0{,}4} = 2{,}5$ flèches en moyenne.\n' +
        '- $P(Y = 4) = (1 - p)^3 p = 0{,}6^3 \\times 0{,}4 = 0{,}216 \\times 0{,}4 = 0{,}0864$.\n' +
        '- $P(Y \\le 4) = 1 - P(Y > 4) = 1 - 0{,}6^4 = 1 - 0{,}1296 = 0{,}8704$.\n\n' +
        '*Distinction conceptuelle :* $(X = 4)$ signifie « obtenir $4$ succès placés n’importe où parmi $10$ tirs » ($210$ scénarios possibles, probabilité $25{,}1\\,\\%$), alors que $(Y = 4)$ signifie « rater les $3$ premiers tirs puis réussir exactement le $4^{\\text{e}}$ » ($1$ seul scénario, probabilité $8{,}64\\,\\%$).\n\n' +
        '**3. Scénario 3 : loi géométrique tronquée $Z = \\min(Y, 4)$**\n\n' +
        '- **a) Loi de probabilité de $Z$ :** $Z$ prend ses valeurs dans $\\{1, 2, 3, 4\\}$.\n' +
        '  - $P(Z = 1) = P(Y = 1) = 0{,}4$ (succès dès la 1re flèche) ;\n' +
        '  - $P(Z = 2) = P(Y = 2) = 0{,}6 \\times 0{,}4 = 0{,}24$ (échec puis succès) ;\n' +
        '  - $P(Z = 3) = P(Y = 3) = 0{,}6^2 \\times 0{,}4 = 0{,}144$ ;\n' +
        '  - L’archère tire $4$ flèches si et seulement si elle a manqué ses $3$ premières flèches (peu importe l’issue de la $4^{\\text{e}}$ !) :\n' +
        '$$\n' +
        'P(Z = 4) = P(Y \\ge 4) = 0{,}6^3 = 0{,}216.\n' +
        '$$\n' +
        '  *(Contrôle : $0{,}4 + 0{,}24 + 0{,}144 + 0{,}216 = 1$.)*\n\n' +
        '| $k$ | $1$ | $2$ | $3$ | $4$ |\n' +
        '| --- | --- | --- | --- | --- |\n' +
        '| $P(Z = k)$ | $0{,}4$ | $0{,}24$ | $0{,}144$ | $0{,}216$ |\n\n' +
        '- **b) Espérance $E(Z)$ :**\n' +
        '$$\n' +
        'E(Z) = 1(0{,}4) + 2(0{,}24) + 3(0{,}144) + 4(0{,}216) = 0{,}4 + 0{,}48 + 0{,}432 + 0{,}864 = 2{,}176.\n' +
        '$$\n' +
        '  On constate que **$E(Z) = 2{,}176 < 2{,}5 = E(Y)$**, ce qui est parfaitement logique car $Z = \\min(Y, 4) \\le Y$ toujours (la troncature à $4$ flèches coupe toutes les longues séries d’échecs de $Y \\ge 5$).',
      agregNote:
        'Pour une loi géométrique tronquée à $n$ essais, retenez la formule élégante $E(Z) = \\sum_{k=0}^{n-1} (1 - p)^k = \\dfrac{1 - (1 - p)^n}{p}$ ! Ici $\\frac{1 - 0{,}6^4}{0{,}4} = \\frac{0{,}8704}{0{,}4} = 2{,}176$, ce qui retrouve en 3 secondes notre résultat et tend bien vers $\\frac{1}{p} = 2{,}5$ quand $n \\to +\\infty$ !'
    },
    {
      id: 'ex-comp-2-4',
      level: 'tle-comp',
      chapterId: 'comp-2',
      title: 'Problème du collectionneur de vignettes : décomposition en lois géométriques (Défi Majorant)',
      difficulty: 4,
      duration: '25 min',
      tags: ['Loi géométrique', 'Collectionneur', 'Somme de VA', 'Série harmonique', 'Défi Majorant'],
      statement:
        'Une marque de céréales glisse au hasard et de façon équiprobable l’une des **$3$ vignettes** d’une collection ($A$, $B$ et $C$) dans chaque boîte vendue, les tirages étant mutuellement indépendants.\n' +
        'On note $T$ le nombre total de boîtes qu’un collectionneur doit acheter pour réunir les $3$ vignettes différentes.\n\n' +
        '1. On décompose la collecte en trois phases successives : $T = T_1 + T_2 + T_3$, où :\n' +
        '- $T_1$ est le nombre de boîtes achetées pour obtenir une $1^{\\text{re}}$ vignette ;\n' +
        '- $T_2$ est le nombre de boîtes supplémentaires pour obtenir une $2^{\\text{e}}$ vignette différente de la première ;\n' +
        '- $T_3$ est le nombre de boîtes supplémentaires pour obtenir la $3^{\\text{e}}$ vignette manquante.\n\n' +
        '   Justifier rigoureusement les lois de $T_1$, $T_2$ et $T_3$ (en précisant leurs paramètres).\n\n' +
        '2. Par linéarité de l’espérance, calculer le nombre moyen $E(T)$ de boîtes nécessaires pour compléter la collection de $3$ vignettes.\n\n' +
        '3. En admettant que $T_2$ et $T_3$ sont indépendantes, calculer les probabilités exactes $P(T = 3)$ et $P(T = 4)$.\n\n' +
        '4. **Généralisation à $n$ vignettes :** par la même méthode, montrer que pour une collection de $n$ vignettes équiprobables, le nombre moyen de boîtes à acheter vaut :\n' +
        '$$\n' +
        'E\\big(T^{(n)}\\big) = n\\sum_{k=1}^{n} \\frac{1}{k}.\n' +
        '$$\n' +
        '   Combien de boîtes faut-il acheter en moyenne pour une collection de $6$ vignettes ?',
      hints: [
        'Une fois que l’on possède déjà $1$ vignette, chaque nouvelle boîte contient une vignette *nouvelle* avec probabilité $\\dfrac{2}{3}$, indépendamment des boîtes précédentes : $T_2$ suit donc la loi géométrique $\\mathcal{G}\\!\\left(\\dfrac{2}{3}\\right)$ !',
        'Pour la question 3, l’événement $(T = 4)$ équivaut à $(T_2 + T_3 = 3)$, ce qui se décompose en deux cas disjoints : $(T_2 = 1 \\text{ et } T_3 = 2)$ ou $(T_2 = 2 \\text{ et } T_3 = 1)$ !'
      ],
      solution:
        '**1. Lois des temps d’attente successifs $T_1, T_2, T_3$**\n\n' +
        '- **Phase 1 ($T_1$) :** la toute première boîte achetée fournit nécessairement une première vignette nouvelle, donc **$T_1 = 1$** (variable certaine, soit $\\mathcal{G}(1)$).\n' +
        '- **Phase 2 ($T_2$) :** une fois la $1^{\\text{re}}$ vignette obtenue, il reste $2$ vignettes nouvelles sur $3$. Chaque boîte achetée ensuite donne une nouvelle vignette avec probabilité $p_2 = \\dfrac{2}{3}$ (indépendamment des précédentes) : **$T_2 \\sim \\mathcal{G}\\!\\left(\\dfrac{2}{3}\\right)$**.\n' +
        '- **Phase 3 ($T_3$) :** une fois $2$ vignettes différentes réunies, seule la dernière vignette sur $3$ complète la collection. Chaque nouvelle boîte réussit avec probabilité $p_3 = \\dfrac{1}{3}$ : **$T_3 \\sim \\mathcal{G}\\!\\left(\\dfrac{1}{3}\\right)$**.\n\n' +
        '**2. Nombre moyen de boîtes $E(T)$**\n\n' +
        'Rappelons que pour $X \\sim \\mathcal{G}(p)$, $E(X) = \\dfrac{1}{p}$. Par **linéarité de l’espérance** :\n' +
        '$$\n' +
        'E(T) = E(T_1) + E(T_2) + E(T_3) = 1 + \\frac{1}{2/3} + \\frac{1}{1/3} = 1 + \\frac{3}{2} + 3 = \\frac{11}{2} = 5{,}5\\text{ boîtes.}\n' +
        '$$\n' +
        'Il faut acheter en moyenne **$5{,}5$ boîtes** pour compléter la collection de $3$ vignettes (la seule dernière vignette coûte déjà $3$ boîtes en moyenne !).\n\n' +
        '**3. Calculs exacts de $P(T = 3)$ et $P(T = 4)$**\n\n' +
        'Comme $T_1 = 1$, on a $T = 1 + T_2 + T_3$ avec $T_2 \\ge 1$ et $T_3 \\ge 1$.\n' +
        '- **Pour $T = 3$ :** cela impose $T_2 = 1$ et $T_3 = 1$. Par indépendance :\n' +
        '$$\n' +
        'P(T = 3) = P(T_2 = 1)\\, P(T_3 = 1) = \\frac{2}{3} \\times \\frac{1}{3} = \\frac{2}{9}.\n' +
        '$$\n' +
        '- **Pour $T = 4$ :** il faut $T_2 + T_3 = 3$, ce qui correspond aux deux événements incompatibles $(T_2 = 1 \\cap T_3 = 2)$ et $(T_2 = 2 \\cap T_3 = 1)$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'P(T = 4) &= P(T_2 = 1)\\,P(T_3 = 2) + P(T_2 = 2)\\,P(T_3 = 1) \\\\\n' +
        '&= \\left(\\frac{2}{3}\\right)\\left(\\frac{2}{3} \\cdot \\frac{1}{3}\\right) + \\left(\\frac{1}{3} \\cdot \\frac{2}{3}\\right)\\left(\\frac{1}{3}\\right) \\\\\n' +
        '&= \\frac{4}{27} + \\frac{2}{27} = \\frac{6}{27} = \\frac{2}{9}.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '*(Fait étonnant : il est exactement aussi probable de compléter la collection en $4$ boîtes qu’en $3$ boîtes !)*\n\n' +
        '**4. Généralisation à $n$ vignettes**\n\n' +
        'Pour une collection de $n$ vignettes, on décompose $T^{(n)} = T_1 + T_2 + \\dots + T_n$, où, lorsque l’on possède déjà $i - 1$ vignettes distinctes ($1 \\le i \\le n$), il reste $n - i + 1$ vignettes manquantes sur $n$, donc $T_i \\sim \\mathcal{G}\\!\\left(\\dfrac{n - i + 1}{n}\\right)$, d’espérance $\\dfrac{n}{n - i + 1}$.\n' +
        'Par linéarité de l’espérance (en posant $k = n - i + 1$, qui parcourt $\\{n, n - 1, \\dots, 1\\}$) :\n' +
        '$$\n' +
        'E\\big(T^{(n)}\\big) = \\sum_{i=1}^{n} \\frac{n}{n - i + 1} = n\\sum_{k=1}^{n} \\frac{1}{k}.\n' +
        '$$\n' +
        'Pour $n = 6$ vignettes :\n' +
        '$$\n' +
        'E\\big(T^{(6)}\\big) = 6\\left(1 + \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} + \\frac{1}{5} + \\frac{1}{6}\\right) = 6 + 3 + 2 + 1{,}5 + 1{,}2 + 1 = 14{,}7\\text{ boîtes.}\n' +
        '$$',
      agregNote:
        'Ce problème célèbre (*Coupon Collector’s Problem*, dû à Abraham de Moivre) montre à quel point les doublons pénalisent la fin d’une collection : comme $\\sum_{k=1}^n \\frac{1}{k} \\approx \\ln(n) + 0{,}577$, pour un album de $n = 500$ vignettes de football, il faut en moyenne environ $500(\\ln(500) + 0{,}577) \\approx 3\\,396$ vignettes achetées au hasard !'
    },

    // -------------------------------------------------------------------------
    // comp-3 : Lois de probabilité à densité : uniforme et exponentielle — 3 exercices
    // -------------------------------------------------------------------------
    {
      id: 'ex-comp-3-2',
      level: 'tle-comp',
      chapterId: 'comp-3',
      title: 'Fonction de densité $f(x) = kx(1 - x)$ sur $[0\\,;\\, 1]$ : constante $k$, espérance et médiane',
      difficulty: 2,
      duration: '20 min',
      tags: ['Loi à densité', 'Intégrale', 'Espérance', 'Médiane'],
      statement:
        'Soit $k$ un nombre réel et soit $f$ la fonction définie sur $[0\\,;\\, 1]$ par :\n' +
        '$$\n' +
        'f(x) = k\\, x(1 - x).\n' +
        '$$\n\n' +
        '1. Rappeler les trois conditions nécessaires et suffisantes pour que $f$ soit une **fonction de densité de probabilité** sur $[0\\,;\\, 1]$, puis déterminer l’unique valeur de $k$ pour laquelle ces conditions sont satisfaites.\n\n' +
        '2. On fixe désormais $k$ à la valeur trouvée, et on considère une variable aléatoire $X$ de densité $f$ sur $[0\\,;\\, 1]$.\n' +
        '- a) Déterminer, pour tout $x \\in [0\\,;\\, 1]$, la fonction de répartition $F(x) = P(X \\le x) = \\displaystyle \\int_0^x f(t)\\,\\mathrm{d}t$.\n' +
        '- b) Calculer les probabilités exactes $P\\!\\left(X \\le \\dfrac{1}{2}\\right)$ et $P\\!\\left(\\dfrac{1}{4} \\le X \\le \\dfrac{3}{4}\\right)$.\n\n' +
        '3. Calculer l’espérance $E(X) = \\displaystyle \\int_0^1 x\\,f(x)\\,\\mathrm{d}x$ et préciser la médiane $m$ de $X$. Quelle propriété de symétrie de $f$ explique que $E(X) = m = \\dfrac{1}{2}$ ?',
      hints: [
        'Développez $x(1 - x) = x - x^2$ avant de primitiver ! Pensez à vérifier explicitement la **positivité** de $f(x)$ sur $[0\\,;\\, 1]$ une fois $k > 0$ trouvé.',
        'Pour la question 2.b), utilisez la fonction de répartition $F$ déjà calculée : $P\\!\\left(\\dfrac{1}{4} \\le X \\le \\dfrac{3}{4}\\right) = F\\!\\left(\\dfrac{3}{4}\\right) - F\\!\\left(\\dfrac{1}{4}\\right)$ !'
      ],
      solution:
        '**1. Détermination de la constante $k$**\n\n' +
        'Une fonction $f$ définie sur $[0\\,;\\, 1]$ est une fonction de densité de probabilité si et seulement si :\n' +
        '1. $f$ est **continue** sur $[0\\,;\\, 1]$ ;\n' +
        '2. $f$ est **positive ou nulle** sur $[0\\,;\\, 1]$ ;\n' +
        '3. $\\displaystyle \\int_0^1 f(x)\\,\\mathrm{d}x = 1$.\n\n' +
        'Ici, $f(x) = k(x - x^2)$ est une fonction polynomiale, donc continue sur $[0\\,;\\, 1]$. Calculons son intégrale :\n' +
        '$$\n' +
        '\\int_0^1 k(x - x^2)\\,\\mathrm{d}x = k\\left[\\frac{x^2}{2} - \\frac{x^3}{3}\\right]_0^1 = k\\left(\\frac{1}{2} - \\frac{1}{3}\\right) = \\frac{k}{6}.\n' +
        '$$\n' +
        'La condition $\\dfrac{k}{6} = 1$ impose **$k = 6$**.\n' +
        'Vérifions la positivité pour $k = 6$ : pour tout $x \\in [0\\,;\\, 1]$, on a $x \\ge 0$ et $1 - x \\ge 0$, donc $f(x) = 6x(1 - x) \\ge 0$.\n' +
        'Les trois conditions sont remplies pour l’unique valeur **$k = 6$**.\n\n' +
        '**2. Fonction de répartition et calculs de probabilités**\n\n' +
        '- **a) Fonction de répartition $F(x)$ :** pour tout $x \\in [0\\,;\\, 1]$,\n' +
        '$$\n' +
        'F(x) = \\int_0^x (6t - 6t^2)\\,\\mathrm{d}t = \\big[3t^2 - 2t^3\\big]_0^x = 3x^2 - 2x^3.\n' +
        '$$\n' +
        '  *(Contrôle aux bornes : $F(0) = 0$ et $F(1) = 3 - 2 = 1$.)*\n\n' +
        '- **b) Probabilités demandées :**\n' +
        '  - $P\\!\\left(X \\le \\dfrac{1}{2}\\right) = F\\!\\left(\\dfrac{1}{2}\\right) = 3\\left(\\dfrac{1}{4}\\right) - 2\\left(\\dfrac{1}{8}\\right) = \\dfrac{3}{4} - \\dfrac{1}{4} = \\dfrac{1}{2} = 0{,}5$.\n' +
        '  - Calculons $F\\!\\left(\\dfrac{3}{4}\\right) = 3\\left(\\dfrac{9}{16}\\right) - 2\\left(\\dfrac{27}{64}\\right) = \\dfrac{108 - 54}{64} = \\dfrac{54}{64}$ et $F\\!\\left(\\dfrac{1}{4}\\right) = 3\\left(\\dfrac{1}{16}\\right) - 2\\left(\\dfrac{1}{64}\\right) = \\dfrac{12 - 2}{64} = \\dfrac{10}{64}$. D’où :\n' +
        '$$\n' +
        'P\\!\\left(\\frac{1}{4} \\le X \\le \\frac{3}{4}\\right) = F\\!\\left(\\frac{3}{4}\\right) - F\\!\\left(\\frac{1}{4}\\right) = \\frac{54 - 10}{64} = \\frac{44}{64} = \\frac{11}{16} = 0{,}6875.\n' +
        '$$\n\n' +
        '**3. Espérance, médiane et symétrie**\n\n' +
        '- *Espérance :*\n' +
        '$$\n' +
        'E(X) = \\int_0^1 x \\cdot 6x(1 - x)\\,\\mathrm{d}x = \\int_0^1 (6x^2 - 6x^3)\\,\\mathrm{d}x = \\left[2x^3 - \\frac{3}{2}x^4\\right]_0^1 = 2 - \\frac{3}{2} = \\frac{1}{2}.\n' +
        '$$\n' +
        '- *Médiane :* comme $F$ est strictement croissante sur $[0\\,;\\, 1]$ (car $F\' = f > 0$ sur $]0\\,;\\, 1[$) et $F\\!\\left(\\dfrac{1}{2}\\right) = \\dfrac{1}{2}$, la médiane unique est **$m = \\dfrac{1}{2}$**.\n' +
        '- *Symétrie :* pour tout $x \\in [0\\,;\\, 1]$, $f(1 - x) = 6(1 - x)\\big(1 - (1 - x)\\big) = 6(1 - x)x = f(x)$. La courbe de la densité est **symétrique par rapport à la droite verticale $x = \\dfrac{1}{2}$**, ce qui garantit immédiatement que l’aire totale est partagée en deux moitiés égales à $x = \\dfrac{1}{2}$ (médiane) et que le centre de gravité de la distribution vaut $\\dfrac{1}{2}$ (espérance) !',
      agregNote:
        'Cette loi porte un nom célèbre en statistique bayésienne : c’est la **loi Bêta $\\mathrm{Beta}(2, 2)$**. Retenez le réflexe de vérification des bornes $F(0) = 0$ et $F(1) = 1$, qui détecte immédiatement toute erreur de primitive ou de constante $k$.'
    },
    {
      id: 'ex-comp-3-3',
      level: 'tle-comp',
      chapterId: 'comp-3',
      title: 'Loi uniforme continue $\\mathcal{U}([a\\,;\\, b])$ : temps d’attente d’un bus et effet de mémoire',
      difficulty: 1,
      duration: '15 min',
      tags: ['Loi uniforme continue', 'Densité', 'Espérance', 'Probabilité conditionnelle'],
      statement:
        'Un bus urbain circule avec une régularité parfaite : il passe à un arrêt exactement toutes les $15$ minutes. Un voyageur arrive à l’arrêt à un instant aléatoire sans connaître les horaires. On modélise son temps d’attente $X$ (en minutes) par la **loi uniforme continue $\\mathcal{U}([0\\,;\\, 15])$**.\n\n' +
        '1. Préciser la fonction de densité $f$ de $X$ sur $[0\\,;\\, 15]$, puis calculer la probabilité que le voyageur attende :\n' +
        '- a) moins de $5$ minutes ;\n' +
        '- b) entre $4$ minutes et $10$ minutes ;\n' +
        '- c) exactement $7$ minutes.\n\n' +
        '2. Calculer le temps moyen d’attente $E(X)$.\n\n' +
        '3. Sachant que le voyageur attend déjà depuis $6$ minutes sans que le bus soit passé, quelle est la probabilité qu’il attende encore au moins $3$ minutes (soit au total au moins $9$ minutes) ? Comparer ce résultat à $P(X \\ge 3)$ et commenter.',
      hints: [
        'Pour $X \\sim \\mathcal{U}([a\\,;\\, b])$, la densité est constante égale à $\\dfrac{1}{b - a}$, la probabilité d’un intervalle $[c\\,;\\, d] \\subset [a\\,;\\, b]$ vaut $\\dfrac{d - c}{b - a}$, et pour **toute** loi à densité, la probabilité d’une valeur ponctuelle $P(X = x_0)$ est toujours **nulle** !',
        'Pour la question 3, calculez la probabilité conditionnelle $P_{X \\ge 6}(X \\ge 9) = \\dfrac{P(X \\ge 9)}{P(X \\ge 6)}$ (car $(X \\ge 9) \\subset (X \\ge 6)$) !'
      ],
      solution:
        '**1. Densité et calculs de probabilités**\n\n' +
        'Pour la loi uniforme sur $[0\\,;\\, 15]$, la fonction de densité est constante sur $[0\\,;\\, 15]$ et vaut :\n' +
        '$$\n' +
        '\\forall x \\in [0\\,;\\, 15], \\qquad f(x) = \\frac{1}{15 - 0} = \\frac{1}{15}.\n' +
        '$$\n' +
        '- **a)** $P(X < 5) = P(0 \\le X \\le 5) = \\dfrac{5 - 0}{15} = \\dfrac{1}{3} \\approx 0{,}333$.\n' +
        '- **b)** $P(4 \\le X \\le 10) = \\dfrac{10 - 4}{15} = \\dfrac{6}{15} = \\dfrac{2}{5} = 0{,}4$.\n' +
        '- **c)** $X$ étant une variable aléatoire **à densité**, la probabilité qu’elle prenne une valeur isolée exacte est nulle :\n' +
        '$$\n' +
        'P(X = 7) = \\int_7^7 \\frac{1}{15}\\,\\mathrm{d}x = 0.\n' +
        '$$\n\n' +
        '**2. Temps moyen d’attente**\n\n' +
        'Pour une loi uniforme sur $[a\\,;\\, b]$, l’espérance est le milieu de l’intervalle :\n' +
        '$$\n' +
        'E(X) = \\frac{a + b}{2} = \\frac{0 + 15}{2} = 7{,}5\\text{ minutes}\n' +
        '$$\n' +
        '*(soit $7\\text{ min } 30\\text{ s}$ ; on le retrouve aussi par $\\int_0^{15} \\frac{x}{15}\\,\\mathrm{d}x = \\left[\\frac{x^2}{30}\\right]_0^{15} = \\frac{225}{30} = 7{,}5$)*. \n\n' +
        '**3. Probabilité conditionnelle et effet de mémoire**\n\n' +
        'Comme l’événement $(X \\ge 9)$ est inclus dans $(X \\ge 6)$, on a $(X \\ge 6) \\cap (X \\ge 9) = (X \\ge 9)$, d’où :\n' +
        '$$\n' +
        'P_{X \\ge 6}(X \\ge 9) = \\frac{P(X \\ge 9)}{P(X \\ge 6)} = \\frac{(15 - 9)/15}{(15 - 6)/15} = \\frac{6}{9} = \\frac{2}{3} \\approx 0{,}667.\n' +
        '$$\n' +
        'Or $P(X \\ge 3) = \\dfrac{15 - 3}{15} = \\dfrac{12}{15} = \\dfrac{4}{5} = 0{,}8 \\neq \\dfrac{2}{3}$.\n' +
        '*Interprétation :* la loi uniforme n’est **pas sans mémoire** ! Sachant que l’on attend déjà depuis $6$ minutes, le temps restant suit la loi uniforme sur $[0\\,;\\, 9]$ : plus l’on attend un bus régulier, plus son arrivée devient imminente (contrairement à une loi exponentielle sans mémoire).',
      agregNote:
        'Insistez bien sur la question 1.c) : pour une loi à densité, $P(X = 7) = 0$ ne signifie pas que l’événement est *impossible*, mais qu’il est **négligeable** (de probabilité nulle), et c’est pour cette raison que les inégalités larges et strictes donnent exactement les mêmes probabilités : $P(X < 5) = P(X \\le 5)$.'
    },
    {
      id: 'ex-comp-3-4',
      level: 'tle-comp',
      chapterId: 'comp-3',
      title: 'Loi exponentielle et radioactivité : datation archéologique au carbone 14',
      difficulty: 3,
      duration: '22 min',
      tags: ['Loi exponentielle', 'Carbone 14', 'Demi-vie', 'Datation', 'Modélisation'],
      statement:
        'La durée de vie $T$ (en années) d’un noyau radioactif de carbone $14$ ($^{14}\\text{C}$) est modélisée par une **loi exponentielle $\\mathcal{E}(\\lambda)$** (avec $\\lambda > 0$). La **demi-vie** (période radioactive) du carbone $14$, c’est-à-dire la durée $T_{1/2}$ au bout de laquelle la moitié des noyaux se sont désintégrés ($P(T \\le T_{1/2}) = 0{,}5$), vaut $T_{1/2} = 5\\,730\\text{ ans}$.\n\n' +
        '1. Démontrer que $\\lambda = \\dfrac{\\ln(2)}{5\\,730}$, en donner une valeur approchée en notation scientifique à $10^{-7}$ près, puis calculer la durée de vie **moyenne** $E(T)$ d’un noyau de $^{14}\\text{C}$ (arrondie à l’année près).\n\n' +
        '2. À la mort d’un organisme vivant, l’assimilation de $^{14}\\text{C}$ cesse et la proportion $R(t)$ de noyaux de $^{14}\\text{C}$ encore présents au bout de $t$ années est égale à $P(T > t)$. Montrer que pour tout $t \\ge 0$ :\n' +
        '$$\n' +
        'R(t) = \\mathrm{e}^{-\\lambda t} = \\left(\\frac{1}{2}\\right)^{\\frac{t}{5\\,730}}.\n' +
        '$$\n\n' +
        '3. **Datation d’un foyer préhistorique :** dans un morceau de charbon de bois retrouvé dans une grotte ornée, on mesure qu’il reste exactement $12{,}5\\,\\%$ de la proportion initiale de carbone $14$. Déterminer l’âge **exact** de ce charbon.\n\n' +
        '4. Un second échantillon organique ne conserve plus que $20\\,\\%$ de son carbone $14$ initial. Déterminer son âge exact sous forme logarithmique, puis arrondi à la décennie près.',
      hints: [
        'Pour la question 2, remarquez que $\\mathrm{e}^{-\\lambda t} = \\mathrm{e}^{-\\frac{t}{5\\,730}\\ln(2)} = \\big(\\mathrm{e}^{-\\ln(2)}\\big)^{t/5\\,730} = \\left(\\dfrac{1}{2}\\right)^{t/5\\,730}$ !',
        'Pour la question 3, pas besoin de calculatrice : reconnaissez que $12{,}5\\,\\% = 0{,}125 = \\dfrac{1}{8} = \\left(\\dfrac{1}{2}\\right)^3$ !'
      ],
      solution:
        '**1. Constante radioactive $\\lambda$ et durée de vie moyenne $E(T)$**\n\n' +
        'Pour $T \\sim \\mathcal{E}(\\lambda)$, $P(T \\le t) = 1 - \\mathrm{e}^{-\\lambda t}$ pour tout $t \\ge 0$. La définition de la demi-vie $T_{1/2} = 5\\,730$ se traduit par :\n' +
        '$$\n' +
        '1 - \\mathrm{e}^{-5\\,730\\lambda} = \\frac{1}{2} \\iff \\mathrm{e}^{-5\\,730\\lambda} = \\frac{1}{2} \\iff -5\\,730\\lambda = -\\ln(2) \\iff \\lambda = \\frac{\\ln(2)}{5\\,730}.\n' +
        '$$\n' +
        '- *Valeur approchée :* **$\\lambda \\approx 1{,}210 \\times 10^{-4}\\text{ an}^{-1}$** (plus précisément $1{,}2097 \\times 10^{-4}\\text{ an}^{-1}$).\n' +
        '- *Durée de vie moyenne :* pour une loi exponentielle $\\mathcal{E}(\\lambda)$,\n' +
        '$$\n' +
        'E(T) = \\frac{1}{\\lambda} = \\frac{5\\,730}{\\ln(2)} \\approx 8\\,267\\text{ ans.}\n' +
        '$$\n\n' +
        '**2. Loi de décroissance radioactive $R(t)$**\n\n' +
        'Pour tout $t \\ge 0$ :\n' +
        '$$\n' +
        'R(t) = P(T > t) = \\mathrm{e}^{-\\lambda t} = \\mathrm{e}^{-\\frac{\\ln(2)}{5\\,730}t} = \\left(\\mathrm{e}^{-\\ln(2)}\\right)^{\\frac{t}{5\\,730}} = \\left(\\frac{1}{2}\\right)^{\\frac{t}{5\\,730}}.\n' +
        '$$\n' +
        '*(Cette écriture exprime limpidement que la quantité de $^{14}\\text{C}$ est divisée par $2$ chaque fois que $t$ augmente de $5\\,730$ ans.)*\n\n' +
        '**3. Datation du charbon de bois ($12{,}5\\,\\%$ restants)**\n\n' +
        'On cherche $t > 0$ tel que $R(t) = 0{,}125$. Or $0{,}125 = \\dfrac{1}{8} = \\left(\\dfrac{1}{2}\\right)^3$, donc :\n' +
        '$$\n' +
        '\\left(\\frac{1}{2}\\right)^{\\frac{t}{5\\,730}} = \\left(\\frac{1}{2}\\right)^3 \\iff \\frac{t}{5\\,730} = 3 \\iff t = 3 \\times 5\\,730 = 17\\,190\\text{ ans.}\n' +
        '$$\n' +
        'Le charbon a exactement **$17\\,190$ ans** *(époque des peintures de la grotte de Lascaux)*.\n\n' +
        '**4. Datation du second échantillon ($20\\,\\%$ restants)**\n\n' +
        'Résolvons $R(t) = 0{,}20 = \\dfrac{1}{5}$ :\n' +
        '$$\n' +
        '\\mathrm{e}^{-\\lambda t} = \\frac{1}{5} \\iff -\\lambda t = -\\ln(5) \\iff t = \\frac{\\ln(5)}{\\lambda} = 5\\,730\\,\\frac{\\ln(5)}{\\ln(2)}.\n' +
        '$$\n' +
        'Numériquement, $t \\approx 5\\,730 \\times 2{,}32193 \\approx 13\\,304{,}65$ ans, soit environ **$13\\,300$ ans** à la décennie près (ou $13\\,310$ ans si l’on arrondit au-dessus ; l’arrondi le plus proche est **$13\\,300$ ans** car $13\\,304{,}65 < 13\\,305$).',
      agregNote:
        'Pourquoi la loi exponentielle est-elle le **seul** modèle rigoureux pour la désintégration radioactive ? Parce qu’un noyau atomique ne vieillit pas : qu’il existe depuis $1$ seconde ou depuis $10\\,000$ ans, sa probabilité de se désintégrer dans la minute suivante reste identique — c’est précisément la propriété d’**absence de mémoire** qui caractérise la loi exponentielle !'
    },

    // -------------------------------------------------------------------------
    // comp-4 : Statistiques à deux variables — 3 exercices
    // -------------------------------------------------------------------------
    {
      id: 'ex-comp-4-2',
      level: 'tle-comp',
      chapterId: 'comp-4',
      title: 'Moindres carrés à la main : variances, covariance, droite de régression et corrélation $r$',
      difficulty: 2,
      duration: '22 min',
      tags: ['Statistiques bivariées', 'Covariance', 'Moindres carrés', 'Corrélation'],
      statement:
        'Une entreprise a relevé sur $5$ campagnes commerciales le budget publicitaire $x_i$ (en milliers d’euros) et le chiffre d’affaires additionnel généré $y_i$ (en dizaines de milliers d’euros) :\n\n' +
        '| Campagne $i$ | $1$ | $2$ | $3$ | $4$ | $5$ |\n' +
        '| --- | --- | --- | --- | --- | --- |\n' +
        '| Budget $x_i$ | $1$ | $2$ | $3$ | $4$ | $5$ |\n' +
        '| Ventes $y_i$ | $2$ | $5$ | $5$ | $8$ | $10$ |\n\n' +
        '1. Calculer les coordonnées du **point moyen** $G(\\bar{x}\\,;\\, \\bar{y})$.\n\n' +
        '2. En dressant un tableau de calculs des écarts $(x_i - \\bar{x})$ et $(y_i - \\bar{y})$, calculer **à la main** et de manière exacte les variances $V(x)$ et $V(y)$ ainsi que la covariance $\\mathrm{Cov}(x, y)$.\n\n' +
        '3. En déduire l’équation réduite exacte $y = ax + b$ de la **droite de régression de $y$ en $x$** par la méthode des moindres carrés, puis calculer la valeur exacte (et l’arrondi à $10^{-4}$) du coefficient de corrélation linéaire $r$. L’ajustement affine est-il pertinent ?\n\n' +
        '4. À l’aide de ce modèle, estimer le chiffre d’affaires additionnel pour un budget de $6\\,000$ € ($x = 6$). Calculer également les cinq résidus $e_i = y_i - (ax_i + b)$ et vérifier que leur somme est nulle.',
      hints: [
        'Rappelez les formules exactes : $a = \\dfrac{\\mathrm{Cov}(x, y)}{V(x)}$, $b = \\bar{y} - a\\bar{x}$ (la droite passe toujours par le point moyen $G$ !), et $r = \\dfrac{\\mathrm{Cov}(x, y)}{\\sqrt{V(x)\\,V(y)}}$.',
        'Pour éviter toute erreur de calcul, vérifiez avant d’élever au carré que les sommes des écarts $\\sum (x_i - \\bar{x})$ et $\\sum (y_i - \\bar{y})$ valent toutes les deux exactement **$0$** !'
      ],
      solution:
        '**1. Point moyen $G(\\bar{x}\\,;\\, \\bar{y})$**\n\n' +
        '$$\n' +
        '\\bar{x} = \\frac{1 + 2 + 3 + 4 + 5}{5} = \\frac{15}{5} = 3, \\qquad \\bar{y} = \\frac{2 + 5 + 5 + 8 + 10}{5} = \\frac{30}{5} = 6.\n' +
        '$$\n' +
        'Le point moyen est donc **$G(3\\,;\\, 6)$**.\n\n' +
        '**2. Tableau des écarts, variances et covariance**\n\n' +
        '| $x_i$ | $y_i$ | $x_i - \\bar{x}$ | $y_i - \\bar{y}$ | $(x_i - \\bar{x})^2$ | $(y_i - \\bar{y})^2$ | $(x_i - \\bar{x})(y_i - \\bar{y})$ |\n' +
        '| --- | --- | --- | --- | --- | --- | --- |\n' +
        '| $1$ | $2$ | $-2$ | $-4$ | $4$ | $16$ | $8$ |\n' +
        '| $2$ | $5$ | $-1$ | $-1$ | $1$ | $1$ | $1$ |\n' +
        '| $3$ | $5$ | $0$ | $-1$ | $0$ | $1$ | $0$ |\n' +
        '| $4$ | $8$ | $+1$ | $+2$ | $1$ | $4$ | $2$ |\n' +
        '| $5$ | $10$ | $+2$ | $+4$ | $4$ | $16$ | $8$ |\n' +
        '| **Total** | | **$0$** | **$0$** | **$10$** | **$38$** | **$19$** |\n\n' +
        'En divisant chaque somme par l’effectif $n = 5$ :\n' +
        '- $V(x) = \\dfrac{10}{5} = 2$ ;\n' +
        '- $V(y) = \\dfrac{38}{5} = 7{,}6$ ;\n' +
        '- $\\mathrm{Cov}(x, y) = \\dfrac{19}{5} = 3{,}8$.\n\n' +
        '**3. Droite des moindres carrés et coefficient de corrélation $r$**\n\n' +
        '- *Coefficient directeur $a$ :*\n' +
        '$$\n' +
        'a = \\frac{\\mathrm{Cov}(x, y)}{V(x)} = \\frac{3{,}8}{2} = 1{,}9.\n' +
        '$$\n' +
        '- *Ordonnée à l’origine $b$ (passage par $G(3\\,;\\, 6)$) :*\n' +
        '$$\n' +
        'b = \\bar{y} - a\\bar{x} = 6 - 1{,}9 \\times 3 = 6 - 5{,}7 = 0{,}3.\n' +
        '$$\n' +
        '  L’équation exacte de la droite de régression de $y$ en $x$ est : **$y = 1{,}9x + 0{,}3$**.\n' +
        '- *Coefficient de corrélation linéaire $r$ :*\n' +
        '$$\n' +
        'r = \\frac{\\mathrm{Cov}(x, y)}{\\sqrt{V(x)\\,V(y)}} = \\frac{3{,}8}{\\sqrt{2 \\times 7{,}6}} = \\frac{3{,}8}{\\sqrt{15{,}2}} = \\sqrt{\\frac{14{,}44}{15{,}2}} = \\sqrt{\\frac{19}{20}} = \\sqrt{0{,}95} \\approx 0{,}9747.\n' +
        '$$\n' +
        '  Comme $|r| \\approx 0{,}975$ est très proche de $1$ (avec un coefficient de détermination $r^2 = 0{,}95$, soit $95\\,\\%$ de la variance de $y$ expliquée par le modèle linéaire), **l’ajustement affine est très pertinent**.\n\n' +
        '**4. Prévision pour $x = 6$ et vérification des résidus**\n\n' +
        '- Pour $x = 6$ : $\\hat{y}(6) = 1{,}9 \\times 6 + 0{,}3 = 11{,}7$ dizaines de milliers d’euros, soit une estimation de **$117\\,000$ €**.\n' +
        '- Calcul des valeurs ajustées $\\hat{y}_i = 1{,}9 x_i + 0{,}3$ et des résidus $e_i = y_i - \\hat{y}_i$ :\n' +
        '  - $i = 1$ : $\\hat{y}_1 = 2{,}2 \\implies e_1 = -0{,}2$ ;\n' +
        '  - $i = 2$ : $\\hat{y}_2 = 4{,}1 \\implies e_2 = +0{,}9$ ;\n' +
        '  - $i = 3$ : $\\hat{y}_3 = 6{,}0 \\implies e_3 = -1{,}0$ ;\n' +
        '  - $i = 4$ : $\\hat{y}_4 = 7{,}9 \\implies e_4 = +0{,}1$ ;\n' +
        '  - $i = 5$ : $\\hat{y}_5 = 9{,}8 \\implies e_5 = +0{,}2$.\n' +
        '  Somme des résidus : $(-0{,}2) + 0{,}9 + (-1{,}0) + 0{,}1 + 0{,}2 = 0$.\n' +
        '  *(Cette nullité est toujours garantie théoriquement car $\\sum (y_i - ax_i - b) = n(\\bar{y} - a\\bar{x} - b) = 0$ !)*',
      agregNote:
        'Un autre contrôle infaillible sur la droite des moindres carrés : non seulement $\\sum e_i = 0$, mais encore $\\sum x_i e_i = 0$ ! En effet, minimiser $S(a, b) = \\sum (y_i - ax_i - b)^2$ annule ses deux dérivées partielles $\\frac{\\partial S}{\\partial b} = 0$ et $\\frac{\\partial S}{\\partial a} = 0$.'
    },
    {
      id: 'ex-comp-4-3',
      level: 'tle-comp',
      chapterId: 'comp-4',
      title: 'Ajustement puissance par double logarithme : redécouverte de la $3^{\\text{e}}$ loi de Kepler',
      difficulty: 3,
      duration: '22 min',
      tags: ['Ajustement puissance', 'Double logarithme', 'Loi de Kepler', 'Astrophysique'],
      statement:
        'En $1619$, Johannes Kepler établit la loi reliant le demi-grand axe $a$ de l’orbite d’une planète (en unités astronomiques $\\text{UA}$, distance Terre–Soleil) à sa période de révolution $T$ (en années terrestres). On donne les mesures astronomiques pour les cinq premières planètes du Système solaire :\n\n' +
        '| Planète | Mercure | Vénus | Terre | Mars | Jupiter |\n' +
        '| --- | --- | --- | --- | --- | --- |\n' +
        '| Demi-grand axe $a_i$ (UA) | $0{,}387$ | $0{,}723$ | $1{,}000$ | $1{,}524$ | $5{,}203$ |\n' +
        '| Période $T_i$ (ans) | $0{,}241$ | $0{,}615$ | $1{,}000$ | $1{,}881$ | $11{,}862$ |\n\n' +
        '1. Montrer que si deux grandeurs strictement positives $a$ et $T$ sont liées par une **loi de puissance** $T = C\\,a^{\\alpha}$ ($C > 0$, $\\alpha \\in \\mathbb{R}$), alors le changement de variables $X = \\ln(a)$ et $Y = \\ln(T)$ transforme cette relation en une relation affine $Y = \\alpha X + \\beta$ dont on précisera le lien entre $\\beta$ et $C$.\n\n' +
        '2. On donne le tableau transformé (valeurs arrondies à $10^{-4}$) :\n\n' +
        '| Planète | Mercure | Vénus | Terre | Mars | Jupiter |\n' +
        '| --- | --- | --- | --- | --- | --- |\n' +
        '| $X_i = \\ln(a_i)$ | $-0{,}9493$ | $-0{,}3243$ | $0{,}0000$ | $0{,}4213$ | $1{,}6492$ |\n' +
        '| $Y_i = \\ln(T_i)$ | $-1{,}4230$ | $-0{,}4861$ | $0{,}0000$ | $0{,}6318$ | $2{,}4733$ |\n\n' +
        '   On calcule à la calculatrice $\\bar{X} \\approx 0{,}1594$, $\\bar{Y} \\approx 0{,}2392$, $V(X) \\approx 0{,}7554$ et $\\mathrm{Cov}(X, Y) \\approx 1{,}1326$.\n' +
        '   Déterminer les coefficients $\\alpha$ et $\\beta$ de la droite de régression de $Y$ en $X$ (arrondis à $10^{-3}$), puis justifier que le modèle conduit à la **troisième loi de Kepler** :\n' +
        '$$\n' +
        '\\frac{T^2}{a^3} = 1.\n' +
        '$$\n\n' +
        '3. Utiliser cette loi pour :\n' +
        '- a) estimer la période de révolution de Saturne, sachant que son demi-grand axe vaut $a = 9{,}537\\text{ UA}$ (arrondi à $10^{-2}$) ;\n' +
        '- b) déterminer le demi-grand axe exact d’une exoplanète orbitant autour d’une étoile de même masse que le Soleil avec une période de révolution de $T = 8\\text{ ans}$.',
      hints: [
        'Pour la question 1, appliquez la fonction $\\ln$ aux deux membres de $T = C\\,a^{\\alpha}$ en utilisant les propriétés fondamentales $\\ln(uv) = \\ln(u) + \\ln(v)$ et $\\ln(a^{\\alpha}) = \\alpha\\ln(a)$ !',
        'Pour la question 2, une fois obtenus $\\alpha \\approx 1{,}5 = \\dfrac{3}{2}$ et $\\beta \\approx 0$ (donc $C = \\mathrm{e}^0 = 1$), revenez à $T = a^{3/2}$ puis élevez au carré !'
      ],
      solution:
        '**1. Linéarisation par double logarithme**\n\n' +
        'Comme $a > 0$, $T > 0$ et $C > 0$, la fonction $\\ln$ est bien définie sur chaque membre :\n' +
        '$$\n' +
        'T = C\\,a^{\\alpha} \\iff \\ln(T) = \\ln\\big(C\\,a^{\\alpha}\\big) \\iff \\ln(T) = \\ln(C) + \\alpha\\ln(a).\n' +
        '$$\n' +
        'En posant $X = \\ln(a)$, $Y = \\ln(T)$ et $\\beta = \\ln(C)$ (donc **$C = \\mathrm{e}^{\\beta}$**), la relation de puissance devient exactement la relation affine :\n' +
        '$$\n' +
        'Y = \\alpha X + \\beta.\n' +
        '$$\n\n' +
        '**2. Droite de régression en échelle log–log et $3^{\\text{e}}$ loi de Kepler**\n\n' +
        'Calculons les paramètres de la droite de régression de $Y$ en $X$ :\n' +
        '- *Pente $\\alpha$ :*\n' +
        '$$\n' +
        '\\alpha = \\frac{\\mathrm{Cov}(X, Y)}{V(X)} \\approx \\frac{1{,}1326}{0{,}7554} \\approx 1{,}499 \\approx \\frac{3}{2}.\n' +
        '$$\n' +
        '- *Ordonnée à l’origine $\\beta$ :*\n' +
        '$$\n' +
        '\\beta = \\bar{Y} - \\alpha\\bar{X} \\approx 0{,}2392 - 1{,}4994 \\times 0{,}1594 \\approx 0{,}0002 \\approx 0.\n' +
        '$$\n' +
        '*(Le coefficient de corrélation linéaire du nuage $(X_i, Y_i)$ vaut d’ailleurs $r \\approx 0{,}99999999$ : l’alignement est quasi parfait !)*\n\n' +
        'En arrondissant aux constantes physiques exactes $\\alpha = \\dfrac{3}{2}$ et $\\beta = 0$ (soit $C = \\mathrm{e}^0 = 1$), on obtient :\n' +
        '$$\n' +
        '\\ln(T) = \\frac{3}{2}\\ln(a) \\iff T = a^{3/2} \\iff T^2 = a^3 \\iff \\frac{T^2}{a^3} = 1.\n' +
        '$$\n' +
        'On retrouve exactement la **troisième loi de Kepler** (dans le système d’unités années et UA, où la constante pour la Terre vaut $1^2 / 1^3 = 1$).\n\n' +
        '**3. Applications astronomiques**\n\n' +
        '- **a) Période de Saturne ($a = 9{,}537\\text{ UA}$) :**\n' +
        '$$\n' +
        'T = a^{3/2} = \\sqrt{a^3} = \\sqrt{9{,}537^3} \\approx 29{,}45\\text{ ans.}\n' +
        '$$\n' +
        '  *(La période réelle mesurée de Saturne est de $29{,}46$ ans : accord remarquable !)*\n\n' +
        '- **b) Demi-grand axe de l’exoplanète ($T = 8\\text{ ans}$) :**\n' +
        '$$\n' +
        'a^3 = T^2 = 8^2 = 64 = 4^3 \\iff a = 4\\text{ UA.}\n' +
        '$$\n' +
        '  Le demi-grand axe de l’orbite vaut exactement **$4\\text{ UA}$**.',
      agregNote:
        'Distinguez bien les deux grands changements de variable logarithmiques du programme de Maths Complémentaires : (1) **semi-logarithmique** ($x$ intact, $Y = \\ln y$) pour identifier une loi **exponentielle** $y = C\\mathrm{e}^{ax}$ ; (2) **double logarithmique** ($X = \\ln x$, $Y = \\ln y$) pour identifier une loi de **puissance** $y = C x^{\\alpha}$ !'
    },
    {
      id: 'ex-comp-4-4',
      level: 'tle-comp',
      chapterId: 'comp-4',
      title: 'Esprit critique en statistiques : corrélation nulle non linéaire, extrapolation abusive et causalité (Défi Majorant)',
      difficulty: 4,
      duration: '22 min',
      tags: ['Esprit critique', 'Corrélation', 'Extrapolation', 'Causalité', 'Défi Majorant'],
      statement:
        'Cet exercice illustre trois erreurs majeures d’interprétation statistique fréquemment rencontrées dans la presse et les sciences expérimentales.\n\n' +
        '**Partie A — Corrélation nulle malgré une relation fonctionnelle exacte**\n' +
        'On considère la série statistique de $5$ points $(x_i\\,;\\, y_i)$ définie par :\n' +
        '$$\n' +
        '(-2\\,;\\, 4), \\quad (-1\\,;\\, 1), \\quad (0\\,;\\, 0), \\quad (1\\,;\\, 1), \\quad (2\\,;\\, 4).\n' +
        '$$\n' +
        '1. Calculer $\\bar{x}$, $\\bar{y}$, $\\mathrm{Cov}(x, y)$ et le coefficient de corrélation linéaire $r$.\n' +
        '2. Pourtant, tous ces points vérifient une relation mathématique exacte très simple : laquelle ? Expliquer pourquoi $r = 0$ ne prouve **jamais** l’absence de lien entre deux variables.\n\n' +
        '**Partie B — Le danger de l’extrapolation hors du domaine d’observation**\n' +
        'L’évolution du record du monde masculin du $100\\text{ m}$ entre $1912$ ($10{,}6\\text{ s}$) et $2009$ ($9{,}58\\text{ s}$) a été modélisée par une droite d’ajustement affine d’équation :\n' +
        '$$\n' +
        'y = -0{,}0105\\,x + 30{,}68,\n' +
        '$$\n' +
        'où $x$ désigne l’année et $y$ le temps du record en secondes.\n' +
        '3. Calculer les valeurs données par ce modèle pour $x = 2009$, puis par extrapolation pour $x = 2500$. Déterminer à partir de quelle année ce modèle linéaire prédit un temps **négatif** ! Conclure sur le domaine de validité d’un ajustement affine.\n\n' +
        '**Partie C — Corrélation n’est pas causalité**\n' +
        '4. Dans une commune littorale, une étude portant sur les $12$ mois de l’année révèle un coefficient de corrélation linéaire de $r = 0{,}94$ entre les ventes mensuelles de glaces ($x$) et le nombre mensuel de noyades ($y$). Peut-on en déduire que la consommation de glaces provoque des noyades ? Expliquer ce phénomène en identifiant une **variable de confusion**.',
      hints: [
        'Pour la Partie A, la symétrie des abscisses $\\{-2, -1, 0, 1, 2\\}$ autour de $\\bar{x} = 0$ entraîne immédiatement $\\sum x_i y_i = 0$ !',
        'Pour la Partie C, demandez-vous quel facteur extérieur (météorologique ou saisonnier) fait augmenter **en même temps** les achats de glaces et les baignades en mer !'
      ],
      solution:
        '**Partie A — Relation fonctionnelle exacte avec $r = 0$**\n\n' +
        '**1. Calculs de $\\bar{x}$, $\\bar{y}$, $\\mathrm{Cov}(x, y)$ et $r$**\n\n' +
        '- $\\bar{x} = \\dfrac{-2 - 1 + 0 + 1 + 2}{5} = 0$ ;\n' +
        '- $\\bar{y} = \\dfrac{4 + 1 + 0 + 1 + 4}{5} = \\dfrac{10}{5} = 2$.\n' +
        '- Calculons la covariance :\n' +
        '$$\n' +
        '\\mathrm{Cov}(x, y) = \\frac{1}{5}\\sum_{i=1}^{5} (x_i - 0)(y_i - 2) = \\frac{(-2)(2) + (-1)(-1) + 0(-2) + 1(-1) + 2(2)}{5} = \\frac{-4 + 1 + 0 - 1 + 4}{5} = 0.\n' +
        '$$\n' +
        '- Les variances $V(x) = \\dfrac{4 + 1 + 0 + 1 + 4}{5} = 2 > 0$ et $V(y) = \\dfrac{4 + 1 + 4 + 1 + 4}{5} = 2{,}8 > 0$ étant non nulles, on obtient exactement :\n' +
        '$$\n' +
        'r = \\frac{\\mathrm{Cov}(x, y)}{\\sqrt{V(x)\\,V(y)}} = 0.\n' +
        '$$\n\n' +
        '**2. Interprétation**\n\n' +
        'Tous les points obéissent pourtant à la relation déterministe exacte **$y_i = x_i^2$** (parabole parfaite) !\n' +
        'Le coefficient $r$ mesure **uniquement** l’intensité d’une liaison **affine** (alignement le long d’une droite). Lorsque la relation est non linéaire et symétrique (décroissante pour $x < 0$, croissante pour $x > 0$), les tendances opposées se compensent exactement et produisent $r = 0$. D’où la règle d’or : **toujours visualiser le nuage de points** avant d’interpréter $r$ !\n\n' +
        '**Partie B — Extrapolation abusive du $100\\text{ m}$**\n\n' +
        '**3. Calculs et absurdité de l’extrapolation lointaine**\n\n' +
        '- Pour $x = 2009$ (dans l’intervalle d’observation) : $y(2009) = -0{,}0105 \\times 2009 + 30{,}68 \\approx 9{,}59\\text{ s}$ (très proche du record réel de $9{,}58\\text{ s}$).\n' +
        '- Pour $x = 2500$ (extrapolation à $5$ siècles) : $y(2500) = -0{,}0105 \\times 2500 + 30{,}68 = 4{,}43\\text{ s}$, ce qui est physiologiquement irréaliste ($81\\text{ km/h}$ en moyenne !).\n' +
        '- Temps négatif : résolvons $-0{,}0105\\,x + 30{,}68 < 0$ :\n' +
        '$$\n' +
        'x > \\frac{30{,}68}{0{,}0105} \\approx 2921{,}9.\n' +
        '$$\n' +
        '  Dès l’année **$2922$**, la droite prédit un temps **négatif** (arriver avant le départ !).\n' +
        '*Conclusion :* un ajustement affine n’est valable que localement, au voisinage du domaine des données observées ; toute extrapolation lointaine ignore les **limites physiques** (asymptotes physiologiques) et conduit à des absurdités.\n\n' +
        '**Partie C — Corrélation et causalité**\n\n' +
        '**4. Identification de la variable de confusion**\n\n' +
        'Non, il est évidemment faux de conclure que manger des glaces provoque des noyades ! Une corrélation très forte ($r = 0{,}94$) entre deux variables $X$ et $Y$ n’établit jamais à elle seule un lien de cause à effet ($X \\to Y$).\n' +
        'Ici, une **troisième variable cachée** (appelée **variable de confusion** ou facteur confondant), à savoir la **saison estivale / température extérieure**, cause simultanément :\n' +
        '- une forte hausse des ventes de glaces ($\\text{chaleur} \\to X$) ;\n' +
        '- une forte hausse de la fréquentation des plages et des baignades, donc mécaniquement du nombre de noyades ($\\text{chaleur} \\to Y$).\n' +
        'Cette cause commune crée une corrélation statistique trompeuse (dite *corrélation fallacieuse*) entre $X$ et $Y$.',
      agregNote:
        'Cet exercice synthétise les trois réflexes d’esprit critique exigés en data science et au Grand Oral : (1) le **quartet d’Anscombe** montre que quatre nuages totalement différents peuvent avoir exactement les mêmes $\\bar{x}, \\bar{y}, V(x), V(y), r$ et droite de régression ; (2) ne jamais extrapoler aveuglément ; (3) distinguer **corrélation statistique** et **causalité** (qui exige un protocole expérimental ou une analyse de variables confondantes).'
    }
  );
})();
