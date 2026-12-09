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
    // EXP-1 : Nombres complexes — point de vue algébrique & polynômes
    // =========================================================================
    {
      id: 'ex-exp-1-1',
      level: 'tle-exp',
      chapterId: 'exp-1',
      title: 'Forme algébrique, conjugué et équations dans $\\mathbb{C}$',
      difficulty: 2,
      duration: '15 min',
      tags: ['Complexes', 'Conjugué', 'Second degré'],
      statement:
        '1. Écrire sous forme algébrique $a + ib$ (avec $a, b \\in \\mathbb{R}$) les nombres complexes :\n' +
        '- $z_1 = \\dfrac{3 + 2i}{1 - i}$\n' +
        '- $z_2 = (1 + i)^4 - (1 - i)^4$\n\n' +
        '2. Résoudre dans $\\mathbb{C}$ l’équation du second degré $(E_1) : z^2 - 4z + 13 = 0$.\n\n' +
        '3. Résoudre dans $\\mathbb{C}$ l’équation $(E_2) : 2z + i\\overline{z} = 4 - i$.',
      hints: [
        'Pour $z_1$, multiplier numérateur et dénominateur par le conjugué du dénominateur ; pour $z_2$, calculer d’abord $(1+i)^2 = 2i$ et $(1-i)^2 = -2i$.',
        'Pour $(E_2)$, poser $z = x + iy$ avec $(x, y) \\in \\mathbb{R}^2$, puis utiliser l’unicité de l’écriture algébrique en identifiant parties réelles et parties imaginaires.'
      ],
      solution:
        '**1. Formes algébriques**\n\n' +
        '- Pour $z_1$, on multiplie numérateur et dénominateur par le conjugué $\\overline{1 - i} = 1 + i$ :\n' +
        '$$\n' +
        'z_1 = \\frac{(3 + 2i)(1 + i)}{(1 - i)(1 + i)} = \\frac{3 + 3i + 2i + 2i^2}{1^2 + 1^2} = \\frac{1 + 5i}{2} = \\frac{1}{2} + \\frac{5}{2}i.\n' +
        '$$\n\n' +
        '- Pour $z_2$, remarquons que $(1 + i)^2 = 1 + 2i - 1 = 2i$ et $(1 - i)^2 = -2i$. Ainsi :\n' +
        '$$\n' +
        'z_2 = (2i)^2 - (-2i)^2 = (-4) - (-4) = 0.\n' +
        '$$\n\n' +
        '**2. Résolution de $(E_1) : z^2 - 4z + 13 = 0$**\n\n' +
        'L’équation est à coefficients réels. Son discriminant vaut :\n' +
        '$$\n' +
        '\\Delta = (-4)^2 - 4 \\times 1 \\times 13 = 16 - 52 = -36 = (6i)^2 < 0.\n' +
        '$$\n' +
        'L’équation admet donc deux solutions complexes conjuguées :\n' +
        '$$\n' +
        'z_1 = \\frac{4 - 6i}{2} = 2 - 3i \\quad \\text{et} \\quad z_2 = \\frac{4 + 6i}{2} = 2 + 3i.\n' +
        '$$\n' +
        'D’où $\\mathcal{S}_1 = \\{2 - 3i\\,;\\, 2 + 3i\\}$.\n\n' +
        '**3. Résolution de $(E_2) : 2z + i\\overline{z} = 4 - i$**\n\n' +
        'Posons $z = x + iy$ avec $x, y \\in \\mathbb{R}$, de sorte que $\\overline{z} = x - iy$. On a :\n' +
        '$$\n' +
        '2z + i\\overline{z} = 2(x + iy) + i(x - iy) = 2x + 2iy + ix - i^2 y = (2x + y) + i(x + 2y).\n' +
        '$$\n' +
        'Par unicité de la forme algébrique d’un nombre complexe, $(E_2)$ équivaut au système réel :\n' +
        '$$\n' +
        '\\begin{cases} 2x + y = 4 \\\\ x + 2y = -1 \\end{cases}\n' +
        '$$\n' +
        'En formant $2L_1 - L_2$, on obtient $3x = 9$, soit $x = 3$, puis $y = 4 - 2x = 4 - 6 = -2$.\n\n' +
        '**Vérification :** $2(3 - 2i) + i(3 + 2i) = 6 - 4i + 3i - 2 = 4 - i$.\n' +
        'Conclusion : $\\mathcal{S}_2 = \\{3 - 2i\\}$.',
      agregNote:
        'Pour $(E_2)$, on peut aussi conjuguer l’équation : $2\\overline{z} - iz = 4 + i$, ce qui fournit un système linéaire $2 \\times 2$ d’inconnues $(z, \\overline{z})$ sans passer par les coordonnées réelles. Retenez également que la vérification par substitution évite toute erreur de signe sur $i^2 = -1$.'
    },
    {
      id: 'ex-exp-1-2',
      level: 'tle-exp',
      chapterId: 'exp-1',
      title: 'Polynôme de degré 3 et configuration géométrique des racines',
      difficulty: 3,
      duration: '25 min',
      tags: ['Polynômes', 'Factorisation', 'Géométrie complexe'],
      statement:
        'On considère le polynôme $P$ défini sur $\\mathbb{C}$ par :\n' +
        '$$\n' +
        'P(z) = z^3 - 10z^2 + 36z - 40.\n' +
        '$$\n' +
        '1. Vérifier que $2$ est une racine de $P$, puis déterminer trois réels $a, b, c$ tels que pour tout $z \\in \\mathbb{C}$, $P(z) = (z - 2)(az^2 + bz + c)$.\n\n' +
        '2. Résoudre l’équation $P(z) = 0$ dans $\\mathbb{C}$.\n\n' +
        '3. Dans le plan complexe muni d’un repère orthonormé direct $(O; \\vec{u}, \\vec{v})$, on note $A$, $B$ et $C$ les images des solutions, avec $z_A \\in \\mathbb{R}$ et $\\operatorname{Im}(z_B) > 0$.\n' +
        'Déterminer la nature exacte du triangle $ABC$ ainsi que le centre et le rayon de son cercle circonscrit.',
      hints: [
        'Développer $(z - 2)(az^2 + bz + c)$ et identifier les coefficients degré par degré (ou effectuer une division euclidienne de polynômes).',
        'Pour la nature de $ABC$, calculer le quotient $\\dfrac{z_C - z_A}{z_B - z_A}$ et interpréter son module et son argument.'
      ],
      solution:
        '**1. Racine évidente et factorisation**\n\n' +
        'Calculons $P(2)$ :\n' +
        '$$\n' +
        'P(2) = 2^3 - 10 \\times 2^2 + 36 \\times 2 - 40 = 8 - 40 + 72 - 40 = 0.\n' +
        '$$\n' +
        'Donc $2$ est racine de $P$, et $P(z)$ est divisible par $z - 2$. Développons :\n' +
        '$$\n' +
        '(z - 2)(az^2 + bz + c) = az^3 + (b - 2a)z^2 + (c - 2b)z - 2c.\n' +
        '$$\n' +
        'Par identification des coefficients de deux polynômes égaux :\n' +
        '$$\n' +
        '\\begin{cases} a = 1 \\\\ b - 2a = -10 \\\\ c - 2b = 36 \\\\ -2c = -40 \\end{cases} \\iff \\begin{cases} a = 1 \\\\ b = -8 \\\\ c = 20 \\end{cases}\n' +
        '$$\n' +
        '(On vérifie la troisième ligne : $c - 2b = 20 - 2(-8) = 36$, cohérent !)\n' +
        'Ainsi, pour tout $z \\in \\mathbb{C}$, $P(z) = (z - 2)(z^2 - 8z + 20)$.\n\n' +
        '**2. Résolution de $P(z) = 0$**\n\n' +
        'Un produit est nul si et seulement si l’un de ses facteurs est nul :\n' +
        '- $z - 2 = 0 \\iff z = 2$.\n' +
        '- $z^2 - 8z + 20 = 0$ : son discriminant vaut $\\Delta = (-8)^2 - 4 \\times 1 \\times 20 = 64 - 80 = -16 = (4i)^2 < 0$. Les racines sont :\n' +
        '$$\n' +
        'z_B = \\frac{8 + 4i}{2} = 4 + 2i \\quad \\text{et} \\quad z_C = \\frac{8 - 4i}{2} = 4 - 2i.\n' +
        '$$\n' +
        'D’où $\\mathcal{S} = \\{2\\,;\\, 4 + 2i\\,;\\, 4 - 2i\\}$.\n\n' +
        '**3. Nature du triangle $ABC$ et cercle circonscrit**\n\n' +
        'On a $z_A = 2$, $z_B = 4 + 2i$ et $z_C = 4 - 2i$. Calculons le rapport complexe :\n' +
        '$$\n' +
        '\\frac{z_C - z_A}{z_B - z_A} = \\frac{(4 - 2i) - 2}{(4 + 2i) - 2} = \\frac{2 - 2i}{2 + 2i} = \\frac{1 - i}{1 + i} = \\frac{(1 - i)^2}{1^2 + 1^2} = \\frac{-2i}{2} = -i = e^{-i\\frac{\\pi}{2}}.\n' +
        '$$\n' +
        'On en déduit simultanément :\n' +
        '- $\\dfrac{AC}{AB} = \\left|\\dfrac{z_C - z_A}{z_B - z_A}\\right| = |-i| = 1$, donc $AB = AC$ ;\n' +
        '- $(\\overrightarrow{AB}, \\overrightarrow{AC}) \\equiv \\arg(-i) \\equiv -\\dfrac{\\pi}{2} \\pmod{2\\pi}$, donc $(AB) \\perp (AC)$.\n\n' +
        'Le triangle $ABC$ est donc **rectangle isocèle en $A$**.\n' +
        'Son cercle circonscrit admet l’hypoténuse $[BC]$ pour diamètre. Son centre $\\Omega$ est donc le milieu de $[BC]$, d’affixe :\n' +
        '$$\n' +
        'z_\\Omega = \\frac{z_B + z_C}{2} = \\frac{(4 + 2i) + (4 - 2i)}{2} = 4,\n' +
        '$$\n' +
        'et son rayon vaut $R = \\dfrac{BC}{2} = \\dfrac{|z_C - z_B|}{2} = \\dfrac{|-4i|}{2} = 2$.',
      agregNote:
        'Un polynôme à coefficients réels admet toujours ses racines non réelles par paires conjuguées ($P(\\overline{z}) = \\overline{P(z)}$). La méthode du quotient $\\frac{z_C - z_A}{z_B - z_A}$ est infiniment plus élégante et rapide que le calcul séparé des trois longueurs $AB$, $AC$, $BC$ et la réciproque de Pythagore.'
    },
    {
      id: 'ex-exp-1-3',
      level: 'tle-exp',
      chapterId: 'exp-1',
      title: 'Équation polynomiale réciproque de degré 4 (Passerelle MPSI)',
      difficulty: 4,
      duration: '35 min',
      tags: ['Polynômes', 'Changement de variable', 'Passerelle MPSI'],
      statement:
        'On appelle *polynôme réciproque* de degré $4$ un polynôme de la forme $P(z) = a z^4 + b z^3 + c z^2 + b z + a$ avec $a \\neq 0$.\n' +
        'On considère ici l’équation $(E) : z^4 - 5z^3 + 6z^2 - 5z + 1 = 0$ dans $\\mathbb{C}$.\n\n' +
        '1. Montrer que $0$ n’est pas solution de $(E)$ et que si $z_0$ est solution de $(E)$, alors $\\dfrac{1}{z_0}$ et $\\overline{z_0}$ sont aussi solutions de $(E)$.\n\n' +
        '2. Montrer que $(E)$ équivaut à :\n' +
        '$$\n' +
        '\\left(z + \\frac{1}{z}\\right)^2 - 5\\left(z + \\frac{1}{z}\\right) + 4 = 0.\n' +
        '$$\n\n' +
        '3. En posant $u = z + \\dfrac{1}{z}$, résoudre intégralement $(E)$ dans $\\mathbb{C}$.\n\n' +
        '4. En déduire la factorisation complète de $P(z)$ dans $\\mathbb{C}[z]$, puis dans $\\mathbb{R}[z]$ en produit de polynômes irréductibles sur $\\mathbb{R}$.',
      hints: [
        'Pour la question 2, diviser l’équation par $z^2 \\neq 0$, regrouper les termes symétriques $z^2 + \\dfrac{1}{z^2}$ et utiliser l’identité $\\left(z + \\dfrac{1}{z}\\right)^2 = z^2 + 2 + \\dfrac{1}{z^2}$.',
        'Pour chaque valeur trouvée de $u$, l’équation $z + \\dfrac{1}{z} = u$ se ramène à l’équation du second degré $z^2 - uz + 1 = 0$.'
      ],
      solution:
        '**1. Symétries des racines**\n\n' +
        'On a $P(0) = 1 \\neq 0$, donc $0$ n’est pas racine de $P$.\n' +
        'Soit $z_0 \\in \\mathbb{C}^*$ tel que $P(z_0) = 0$. Alors :\n' +
        '$$\n' +
        'P\\!\\left(\\frac{1}{z_0}\\right) = \\frac{1}{z_0^4} - \\frac{5}{z_0^3} + \\frac{6}{z_0^2} - \\frac{5}{z_0} + 1 = \\frac{1 - 5z_0 + 6z_0^2 - 5z_0^3 + z_0^4}{z_0^4} = \\frac{P(z_0)}{z_0^4} = 0.\n' +
        '$$\n' +
        'De plus, $P$ étant à coefficients réels, par compatibilité de la conjugaison avec la somme et le produit :\n' +
        '$$\n' +
        'P(\\overline{z_0}) = \\overline{P(z_0)} = \\overline{0} = 0.\n' +
        '$$\n' +
        'Ainsi, $\\dfrac{1}{z_0}$ et $\\overline{z_0}$ sont également solutions de $(E)$.\n\n' +
        '**2. Réduction par division par $z^2$**\n\n' +
        'Comme $z = 0$ n’est pas solution, $(E)$ équivaut (en divisant par $z^2 \\neq 0$) à :\n' +
        '$$\n' +
        'z^2 - 5z + 6 - \\frac{5}{z} + \\frac{1}{z^2} = 0 \\iff \\left(z^2 + \\frac{1}{z^2}\\right) - 5\\left(z + \\frac{1}{z}\\right) + 6 = 0.\n' +
        '$$\n' +
        'Or $\\left(z + \\dfrac{1}{z}\\right)^2 = z^2 + 2 + \\dfrac{1}{z^2}$, d’où $z^2 + \\dfrac{1}{z^2} = \\left(z + \\dfrac{1}{z}\\right)^2 - 2$. En substituant :\n' +
        '$$\n' +
        '\\left(z + \\frac{1}{z}\\right)^2 - 5\\left(z + \\frac{1}{z}\\right) + 4 = 0.\n' +
        '$$\n\n' +
        '**3. Résolution complète**\n\n' +
        'Posons $u = z + \\dfrac{1}{z}$. L’équation auxiliaire $u^2 - 5u + 4 = 0$ se factorise en $(u - 1)(u - 4) = 0$, d’où $u = 1$ ou $u = 4$.\n\n' +
        '- **Cas $u = 1$ :** $z + \\dfrac{1}{z} = 1 \\iff z^2 - z + 1 = 0$.\n' +
        'Discriminant $\\Delta_1 = 1 - 4 = -3 = (i\\sqrt{3})^2 < 0$. Les racines sont :\n' +
        '$$\n' +
        'z_1 = \\frac{1 + i\\sqrt{3}}{2} = e^{i\\frac{\\pi}{3}} \\quad \\text{et} \\quad z_2 = \\frac{1 - i\\sqrt{3}}{2} = e^{-i\\frac{\\pi}{3}}.\n' +
        '$$\n' +
        '(Remarquons que $z_2 = \\overline{z_1} = \\dfrac{1}{z_1}$ car $|z_1| = 1$.)\n\n' +
        '- **Cas $u = 4$ :** $z + \\dfrac{1}{z} = 4 \\iff z^2 - 4z + 1 = 0$.\n' +
        'Discriminant $\\Delta_2 = 16 - 4 = 12 = (2\\sqrt{3})^2 > 0$. Les racines sont :\n' +
        '$$\n' +
        'z_3 = \\frac{4 + 2\\sqrt{3}}{2} = 2 + \\sqrt{3} \\quad \\text{et} \\quad z_4 = \\frac{4 - 2\\sqrt{3}}{2} = 2 - \\sqrt{3}.\n' +
        '$$\n' +
        '(On vérifie que $z_3 z_4 = 4 - 3 = 1$, donc $z_4 = \\dfrac{1}{z_3}$.)\n\n' +
        'Ainsi $\\mathcal{S} = \\left\\{e^{i\\frac{\\pi}{3}}\\,;\\, e^{-i\\frac{\\pi}{3}}\\,;\\, 2 + \\sqrt{3}\\,;\\, 2 - \\sqrt{3}\\right\\}$.\n\n' +
        '**4. Factorisations dans $\\mathbb{C}[z]$ et dans $\\mathbb{R}[z]$**\n\n' +
        '- Dans $\\mathbb{C}[z]$ :\n' +
        '$$\n' +
        'P(z) = \\left(z - e^{i\\frac{\\pi}{3}}\\right)\\left(z - e^{-i\\frac{\\pi}{3}}\\right)\\left(z - 2 - \\sqrt{3}\\right)\\left(z - 2 + \\sqrt{3}\\right).\n' +
        '$$\n' +
        '- Dans $\\mathbb{R}[z]$, on regroupe les deux racines complexes conjuguées (qui forment le facteur irréductible $z^2 - z + 1$ de discriminant négatif) :\n' +
        '$$\n' +
        'P(z) = (z^2 - z + 1)\\left(z - 2 - \\sqrt{3}\\right)\\left(z - 2 + \\sqrt{3}\\right).\n' +
        '$$',
      agregNote:
        'En MPSI/MP2I, on démontre que tout polynôme réciproque de degré impair admet $-1$ pour racine, et que tout polynôme réciproque de degré pair $2m$ s’exprime comme $z^m Q(z + z^{-1})$, ce qui divise par deux le degré de l’équation à résoudre !'
    },

    // =========================================================================
    // EXP-2 : Nombres complexes — point de vue géométrique, exponentielle & trigo
    // =========================================================================
    {
      id: 'ex-exp-2-1',
      level: 'tle-exp',
      chapterId: 'exp-2',
      title: 'Forme exponentielle et valeurs exactes de $\\cos\\!\\left(\\frac{\\pi}{12}\\right)$ et $\\sin\\!\\left(\\frac{\\pi}{12}\\right)$',
      difficulty: 2,
      duration: '15 min',
      tags: ['Forme exponentielle', 'Trigonométrie', 'Module et argument'],
      statement:
        'On considère les nombres complexes $z_1 = 1 + i\\sqrt{3}$ et $z_2 = 1 + i$, puis on pose $Z = \\dfrac{z_1}{z_2}$.\n\n' +
        '1. Écrire $z_1$, $z_2$ et $Z$ sous forme exponentielle.\n\n' +
        '2. Écrire $Z$ sous forme algébrique.\n\n' +
        '3. En déduire les valeurs exactes de $\\cos\\!\\left(\\dfrac{\\pi}{12}\\right)$ et $\\sin\\!\\left(\\dfrac{\\pi}{12}\\right)$.\n\n' +
        '4. Calculer $Z^{12}$ et préciser s’il s’agit d’un réel ou d’un imaginaire pur.',
      hints: [
        'Pour mettre $z = a + ib$ sous forme exponentielle, factoriser par son module $|z| = \\sqrt{a^2 + b^2}$ pour faire apparaître un angle remarquable.',
        'Comparer les parties réelles et imaginaires des deux écritures de $Z$ : $Z = |Z|(\\cos\\theta + i\\sin\\theta)$.'
      ],
      solution:
        '**1. Formes exponentielles**\n\n' +
        '- $|z_1| = \\sqrt{1^2 + (\\sqrt{3})^2} = 2$, donc :\n' +
        '$$\n' +
        'z_1 = 2\\left(\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}\\right) = 2e^{i\\frac{\\pi}{3}}.\n' +
        '$$\n' +
        '- $|z_2| = \\sqrt{1^2 + 1^2} = \\sqrt{2}$, donc :\n' +
        '$$\n' +
        'z_2 = \\sqrt{2}\\left(\\frac{\\sqrt{2}}{2} + i\\frac{\\sqrt{2}}{2}\\right) = \\sqrt{2}e^{i\\frac{\\pi}{4}}.\n' +
        '$$\n' +
        '- Par quotient de formes exponentielles :\n' +
        '$$\n' +
        'Z = \\frac{2e^{i\\frac{\\pi}{3}}}{\\sqrt{2}e^{i\\frac{\\pi}{4}}} = \\sqrt{2}\\,e^{i\\left(\\frac{\\pi}{3} - \\frac{\\pi}{4}\\right)} = \\sqrt{2}\\,e^{i\\frac{\\pi}{12}}.\n' +
        '$$\n\n' +
        '**2. Forme algébrique de $Z$**\n\n' +
        '$$\n' +
        'Z = \\frac{(1 + i\\sqrt{3})(1 - i)}{(1 + i)(1 - i)} = \\frac{1 - i + i\\sqrt{3} - i^2\\sqrt{3}}{2} = \\frac{1 + \\sqrt{3}}{2} + i\\frac{\\sqrt{3} - 1}{2}.\n' +
        '$$\n\n' +
        '**3. Valeurs exactes de $\\cos\\!\\left(\\dfrac{\\pi}{12}\\right)$ et $\\sin\\!\\left(\\dfrac{\\pi}{12}\\right)$**\n\n' +
        'D’après la question 1, $Z = \\sqrt{2}\\cos\\!\\left(\\dfrac{\\pi}{12}\\right) + i\\sqrt{2}\\sin\\!\\left(\\dfrac{\\pi}{12}\\right)$. Par identification des parties réelle et imaginaire avec la question 2 :\n' +
        '$$\n' +
        '\\cos\\!\\left(\\frac{\\pi}{12}\\right) = \\frac{1 + \\sqrt{3}}{2\\sqrt{2}} = \\frac{\\sqrt{6} + \\sqrt{2}}{4}, \\qquad \\sin\\!\\left(\\frac{\\pi}{12}\\right) = \\frac{\\sqrt{3} - 1}{2\\sqrt{2}} = \\frac{\\sqrt{6} - \\sqrt{2}}{4}.\n' +
        '$$\n' +
        '*(Vérification : $\\cos^2(\\frac{\\pi}{12}) + \\sin^2(\\frac{\\pi}{12}) = \\frac{(6+2+2\\sqrt{12})+(6+2-2\\sqrt{12})}{16} = \\frac{16}{16} = 1$.)*\n\n' +
        '**4. Calcul de $Z^{12}$**\n\n' +
        'Grâce à la forme exponentielle (formule de Moivre) :\n' +
        '$$\n' +
        'Z^{12} = \\left(\\sqrt{2}\\,e^{i\\frac{\\pi}{12}}\\right)^{12} = (\\sqrt{2})^{12} e^{i\\pi} = 2^6 \\times (-1) = -64.\n' +
        '$$\n' +
        'Ainsi $Z^{12} = -64$ est un **nombre réel négatif**.',
      agregNote:
        'Toujours rationaliser les dénominateurs en multipliant numérateur et dénominateur par $\\sqrt{2}$ afin d’exhiber la forme canonique $\\frac{\\sqrt{6} \\pm \\sqrt{2}}{4}$. On vérifie instantanément que $\\cos(\\frac{\\pi}{12}) > \\sin(\\frac{\\pi}{12}) > 0$ car $0 < \\frac{\\pi}{12} < \\frac{\\pi}{4}$.'
    },
    {
      id: 'ex-exp-2-2',
      level: 'tle-exp',
      chapterId: 'exp-2',
      title: 'Formules d’Euler, linéarisation et calcul d’une intégrale de Wallis',
      difficulty: 3,
      duration: '25 min',
      tags: ['Euler', 'Linéarisation', 'Intégration'],
      statement:
        'Soit $x \\in \\mathbb{R}$.\n\n' +
        '1. À l’aide des formules d’Euler, linéariser $\\cos^4(x)$, c’est-à-dire l’exprimer comme combinaison linéaire de $\\cos(kx)$.\n\n' +
        '2. En déduire la valeur exacte de l’intégrale $I = \\displaystyle\\int_0^{\\frac{\\pi}{2}} \\cos^4(x)\\,\\mathrm{d}x$.\n\n' +
        '3. Linéariser de même $\\sin^3(x)\\cos(x)$ et vérifier le résultat en $x = \\dfrac{\\pi}{4}$ et $x = \\dfrac{\\pi}{6}$.',
      hints: [
        'Écrire $\\cos(x) = \\dfrac{e^{ix} + e^{-ix}}{2}$, développer la puissance $4$ à l’aide des coefficients binomiaux $(1, 4, 6, 4, 1)$, puis regrouper les termes conjugués $e^{ikx} + e^{-ikx} = 2\\cos(kx)$.',
        'Pour $\\sin^3(x)\\cos(x)$, ne pas oublier le facteur $\\dfrac{1}{(2i)^3} = \\dfrac{1}{-8i} = \\dfrac{i}{8}$, puis regrouper $e^{ikx} - e^{-ikx} = 2i\\sin(kx)$.'
      ],
      solution:
        '**1. Linéarisation de $\\cos^4(x)$**\n\n' +
        'Par la formule d’Euler et la formule du binôme de Newton :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\cos^4(x) &= \\left(\\frac{e^{ix} + e^{-ix}}{2}\\right)^4 = \\frac{1}{16}\\left(e^{4ix} + 4e^{2ix} + 6 + 4e^{-2ix} + e^{-4ix}\\right) \\\\\n' +
        '&= \\frac{1}{16}\\Bigl((e^{4ix} + e^{-4ix}) + 4(e^{2ix} + e^{-2ix}) + 6\\Bigr) \\\\\n' +
        '&= \\frac{1}{16}\\Bigl(2\\cos(4x) + 8\\cos(2x) + 6\\Bigr) \\\\\n' +
        '&= \\frac{1}{8}\\cos(4x) + \\frac{1}{2}\\cos(2x) + \\frac{3}{8}.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '*(Garde-fou en $x = 0$ : $\\frac{1}{8} + \\frac{1}{2} + \\frac{3}{8} = 1 = \\cos^4(0)$ ; en $x = \\frac{\\pi}{2}$ : $\\frac{1}{8} - \\frac{1}{2} + \\frac{3}{8} = 0 = \\cos^4(\\frac{\\pi}{2})$.)*\n\n' +
        '**2. Calcul de l’intégrale $I$**\n\n' +
        'Grâce à la linéarisation, une primitive immédiate est obtenue terme à terme :\n' +
        '$$\n' +
        'I = \\int_0^{\\frac{\\pi}{2}} \\left(\\frac{1}{8}\\cos(4x) + \\frac{1}{2}\\cos(2x) + \\frac{3}{8}\\right)\\mathrm{d}x = \\left[\\frac{\\sin(4x)}{32} + \\frac{\\sin(2x)}{4} + \\frac{3x}{8}\\right]_0^{\\frac{\\pi}{2}}.\n' +
        '$$\n' +
        'Or $\\sin(2\\pi) = \\sin(\\pi) = \\sin(0) = 0$, donc :\n' +
        '$$\n' +
        'I = \\frac{3}{8} \\times \\frac{\\pi}{2} = \\frac{3\\pi}{16}.\n' +
        '$$\n\n' +
        '**3. Linéarisation de $\\sin^3(x)\\cos(x)$**\n\n' +
        'D’après les formules d’Euler :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\sin^3(x)\\cos(x) &= \\left(\\frac{e^{ix} - e^{-ix}}{2i}\\right)^3 \\cdot \\frac{e^{ix} + e^{-ix}}{2} \\\\\n' +
        '&= \\frac{1}{-16i}\\left(e^{3ix} - 3e^{ix} + 3e^{-ix} - e^{-3ix}\\right)\\left(e^{ix} + e^{-ix}\\right) \\\\\n' +
        '&= \\frac{i}{16}\\left(e^{4ix} + e^{2ix} - 3e^{2ix} - 3 + 3 + 3e^{-2ix} - e^{-2ix} - e^{-4ix}\\right) \\\\\n' +
        '&= \\frac{i}{16}\\Bigl((e^{4ix} - e^{-4ix}) - 2(e^{2ix} - e^{-2ix})\\Bigr) \\\\\n' +
        '&= \\frac{i}{16}\\Bigl(2i\\sin(4x) - 4i\\sin(2x)\\Bigr) \\\\\n' +
        '&= \\frac{1}{4}\\sin(2x) - \\frac{1}{8}\\sin(4x).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '**Vérifications :**\n' +
        '- En $x = \\dfrac{\\pi}{4}$ : $\\sin^3\\!\\left(\\dfrac{\\pi}{4}\\right)\\cos\\!\\left(\\dfrac{\\pi}{4}\\right) = \\left(\\dfrac{\\sqrt{2}}{2}\\right)^4 = \\dfrac{1}{4}$, et $\\dfrac{1}{4}\\sin\\!\\left(\\dfrac{\\pi}{2}\\right) - \\dfrac{1}{8}\\sin(\\pi) = \\dfrac{1}{4}$.\n' +
        '- En $x = \\dfrac{\\pi}{6}$ : $\\left(\\dfrac{1}{2}\\right)^3 \\cdot \\dfrac{\\sqrt{3}}{2} = \\dfrac{\\sqrt{3}}{16}$, et $\\dfrac{1}{4}\\sin\\!\\left(\\dfrac{\\pi}{3}\\right) - \\dfrac{1}{8}\\sin\\!\\left(\\dfrac{2\\pi}{3}\\right) = \\dfrac{\\sqrt{3}}{8} - \\dfrac{\\sqrt{3}}{16} = \\dfrac{\\sqrt{3}}{16}$.',
      agregNote:
        'La linéarisation est l’outil roi pour intégrer toute expression polynomiale en $\\cos(x)$ et $\\sin(x)$ — et c’est aussi la porte d’entrée vers l’analyse de Fourier. Pensez toujours à vérifier la parité : $\\sin^3(x)\\cos(x)$ est impaire, donc sa linéarisation ne peut contenir que des $\\sin(kx)$ !'
    },
    {
      id: 'ex-exp-2-3',
      level: 'tle-exp',
      chapterId: 'exp-2',
      title: 'Somme $\\sum_{k=0}^{n} \\cos(k\\theta)$ et technique de l’angle moitié (Passerelle MPSI)',
      difficulty: 4,
      duration: '35 min',
      tags: ['Sommes trigonométriques', 'Angle moitié', 'Passerelle MPSI'],
      statement:
        'Pour tout entier naturel $n$ et tout réel $\\theta$, on pose :\n' +
        '$$\n' +
        'C_n(\\theta) = \\sum_{k=0}^{n} \\cos(k\\theta) \\qquad \\text{et} \\qquad S_n(\\theta) = \\sum_{k=0}^{n} \\sin(k\\theta).\n' +
        '$$\n' +
        '1. Calculer $C_n(\\theta)$ et $S_n(\\theta)$ lorsque $\\theta \\equiv 0 \\pmod{2\\pi}$.\n\n' +
        '2. On suppose désormais $\\theta \\not\\equiv 0 \\pmod{2\\pi}$. En calculant $C_n(\\theta) + iS_n(\\theta)$ comme somme des termes d’une suite géométrique complexe puis en factorisant par l’arc moitié, démontrer que :\n' +
        '$$\n' +
        'C_n(\\theta) = \\cos\\!\\left(\\frac{n\\theta}{2}\\right)\\frac{\\sin\\!\\left(\\frac{(n+1)\\theta}{2}\\right)}{\\sin\\!\\left(\\frac{\\theta}{2}\\right)} \\qquad \\text{et} \\qquad S_n(\\theta) = \\sin\\!\\left(\\frac{n\\theta}{2}\\right)\\frac{\\sin\\!\\left(\\frac{(n+1)\\theta}{2}\\right)}{\\sin\\!\\left(\\frac{\\theta}{2}\\right)}.\n' +
        '$$\n\n' +
        '3. Application : pour tout entier $n \\ge 2$, démontrer que :\n' +
        '$$\n' +
        '\\sum_{k=1}^{n-1} \\sin\\!\\left(\\frac{k\\pi}{n}\\right) = \\frac{1}{\\tan\\!\\left(\\frac{\\pi}{2n}\\right)}.\n' +
        '$$',
      hints: [
        'Reconnaître $C_n(\\theta) + iS_n(\\theta) = \\sum_{k=0}^{n} (e^{i\\theta})^k$ et vérifier que la raison $e^{i\\theta}$ est différente de $1$ lorsque $\\theta \\not\\equiv 0 \\pmod{2\\pi}$.',
        'Utiliser l’identité de l’angle moitié : pour tout réel $\\alpha$, $1 - e^{i\\alpha} = e^{i\\frac{\\alpha}{2}}\\left(e^{-i\\frac{\\alpha}{2}} - e^{i\\frac{\\alpha}{2}}\\right) = -2i\\sin\\!\\left(\\dfrac{\\alpha}{2}\\right)e^{i\\frac{\\alpha}{2}}$.'
      ],
      solution:
        '**1. Cas singulier $\\theta \\equiv 0 \\pmod{2\\pi}$**\n\n' +
        'Si $\\theta = 2m\\pi$ ($m \\in \\mathbb{Z}$), alors pour tout $k \\in \\{0, \\dots, n\\}$, $\\cos(k\\theta) = 1$ et $\\sin(k\\theta) = 0$. La somme comporte $n + 1$ termes, donc :\n' +
        '$$\n' +
        'C_n(\\theta) = n + 1 \\qquad \\text{et} \\qquad S_n(\\theta) = 0.\n' +
        '$$\n\n' +
        '**2. Cas général $\\theta \\not\\equiv 0 \\pmod{2\\pi}$**\n\n' +
        'Dans ce cas, $e^{i\\theta} \\neq 1$ et $\\sin\\!\\left(\\dfrac{\\theta}{2}\\right) \\neq 0$. Calculons la somme complexe :\n' +
        '$$\n' +
        'C_n(\\theta) + iS_n(\\theta) = \\sum_{k=0}^{n} \\bigl(\\cos(k\\theta) + i\\sin(k\\theta)\\bigr) = \\sum_{k=0}^{n} e^{ik\\theta} = \\sum_{k=0}^{n} \\left(e^{i\\theta}\\right)^k = \\frac{1 - e^{i(n+1)\\theta}}{1 - e^{i\\theta}}.\n' +
        '$$\n' +
        'Appliquons la factorisation par l’angle moitié au numérateur et au dénominateur :\n' +
        '$$\n' +
        '1 - e^{i(n+1)\\theta} = e^{i\\frac{(n+1)\\theta}{2}}\\left(e^{-i\\frac{(n+1)\\theta}{2}} - e^{i\\frac{(n+1)\\theta}{2}}\\right) = -2i\\sin\\!\\left(\\frac{(n+1)\\theta}{2}\\right)e^{i\\frac{(n+1)\\theta}{2}},\n' +
        '$$\n' +
        '$$\n' +
        '1 - e^{i\\theta} = e^{i\\frac{\\theta}{2}}\\left(e^{-i\\frac{\\theta}{2}} - e^{i\\frac{\\theta}{2}}\\right) = -2i\\sin\\!\\left(\\frac{\\theta}{2}\\right)e^{i\\frac{\\theta}{2}}.\n' +
        '$$\n' +
        'En effectuant le quotient, les facteurs $-2i$ se simplifient et les exponentielles se regroupent :\n' +
        '$$\n' +
        'C_n(\\theta) + iS_n(\\theta) = e^{i\\frac{(n+1)\\theta - \\theta}{2}} \\frac{\\sin\\!\\left(\\frac{(n+1)\\theta}{2}\\right)}{\\sin\\!\\left(\\frac{\\theta}{2}\\right)} = \\left(\\cos\\!\\left(\\frac{n\\theta}{2}\\right) + i\\sin\\!\\left(\\frac{n\\theta}{2}\\right)\\right)\\frac{\\sin\\!\\left(\\frac{(n+1)\\theta}{2}\\right)}{\\sin\\!\\left(\\frac{\\theta}{2}\\right)}.\n' +
        '$$\n' +
        'Le quotient des sinus étant réel, on conclut par identification des parties réelle et imaginaire :\n' +
        '$$\n' +
        'C_n(\\theta) = \\cos\\!\\left(\\frac{n\\theta}{2}\\right)\\frac{\\sin\\!\\left(\\frac{(n+1)\\theta}{2}\\right)}{\\sin\\!\\left(\\frac{\\theta}{2}\\right)} \\qquad \\text{et} \\qquad S_n(\\theta) = \\sin\\!\\left(\\frac{n\\theta}{2}\\right)\\frac{\\sin\\!\\left(\\frac{(n+1)\\theta}{2}\\right)}{\\sin\\!\\left(\\frac{\\theta}{2}\\right)}.\n' +
        '$$\n\n' +
        '**3. Application à $\\displaystyle\\sum_{k=1}^{n-1} \\sin\\!\\left(\\dfrac{k\\pi}{n}\\right)$**\n\n' +
        'Soit $n \\ge 2$. Posons $\\theta = \\dfrac{\\pi}{n} \\in \\left]0, \\dfrac{\\pi}{2}\\right]$, donc $\\theta \\not\\equiv 0 \\pmod{2\\pi}$. Comme le terme pour $k = 0$ est $\\sin(0) = 0$, la somme vaut $S_{n-1}\\!\\left(\\dfrac{\\pi}{n}\\right)$ :\n' +
        '$$\n' +
        '\\sum_{k=1}^{n-1} \\sin\\!\\left(\\frac{k\\pi}{n}\\right) = S_{n-1}\\!\\left(\\frac{\\pi}{n}\\right) = \\sin\\!\\left(\\frac{(n-1)\\pi}{2n}\\right)\\frac{\\sin\\!\\left(\\frac{n\\pi}{2n}\\right)}{\\sin\\!\\left(\\frac{\\pi}{2n}\\right)}.\n' +
        '$$\n' +
        'Or $\\sin\\!\\left(\\dfrac{\\pi}{2}\\right) = 1$ et $\\sin\\!\\left(\\dfrac{(n-1)\\pi}{2n}\\right) = \\sin\\!\\left(\\dfrac{\\pi}{2} - \\dfrac{\\pi}{2n}\\right) = \\cos\\!\\left(\\dfrac{\\pi}{2n}\\right)$. D’où :\n' +
        '$$\n' +
        '\\sum_{k=1}^{n-1} \\sin\\!\\left(\\frac{k\\pi}{n}\\right) = \\frac{\\cos\\!\\left(\\frac{\\pi}{2n}\\right)}{\\sin\\!\\left(\\frac{\\pi}{2n}\\right)} = \\frac{1}{\\tan\\!\\left(\\frac{\\pi}{2n}\\right)}.\n' +
        '$$',
      agregNote:
        'Ce calcul est l’un des grands classiques de première semaine de MPSI/PCSI. Notez bien la disjonction de cas impérative $\\theta \\equiv 0 \\pmod{2\\pi}$ avant de diviser par $1 - e^{i\\theta}$ : l’omettre est immédiatement sanctionné en concours. En analyse de Fourier, $D_n(\\theta) = 2C_n(\\theta) - 1 = \\frac{\\sin((n+1/2)\\theta)}{\\sin(\\theta/2)}$ porte le nom de noyau de Dirichlet.'
    },

    // =========================================================================
    // EXP-3 : Racines n-ièmes de l'unité et géométrie complexe
    // =========================================================================
    {
      id: 'ex-exp-3-1',
      level: 'tle-exp',
      chapterId: 'exp-3',
      title: 'Nombre $j$, racines cubiques de l’unité et triangle équilatéral',
      difficulty: 2,
      duration: '20 min',
      tags: ['Racines de l’unité', 'Nombre j', 'Triangle équilatéral'],
      statement:
        'On note $j = e^{i\\frac{2\\pi}{3}} = -\\dfrac{1}{2} + i\\dfrac{\\sqrt{3}}{2}$.\n\n' +
        '1. Vérifier que $j^3 = 1$, $j^2 = \\overline{j}$ et $1 + j + j^2 = 0$.\n\n' +
        '2. Calculer $(1 + j)^{2025}$ et $1 + j + j^2 + \\dots + j^{2026}$.\n\n' +
        '3. Soient $A(a)$, $B(b)$ et $C(c)$ trois points distincts du plan complexe. Démontrer que le triangle $ABC$ est équilatéral direct (c’est-à-dire $AC = AB$ et $(\\overrightarrow{AB}, \\overrightarrow{AC}) \\equiv \\dfrac{\\pi}{3} \\pmod{2\\pi}$) si et seulement si :\n' +
        '$$\n' +
        'a + jb + j^2 c = 0.\n' +
        '$$',
      hints: [
        'Pour $(1 + j)^{2025}$, remplacer $1 + j$ par $-j^2$ grâce à la relation $1 + j + j^2 = 0$, puis réduire l’exposant modulo $3$.',
        'Traduire que $C$ est l’image de $B$ par la rotation de centre $A$ et d’angle $\\dfrac{\\pi}{3}$ : $c - a = e^{i\\frac{\\pi}{3}}(b - a)$, et remarquer que $e^{i\\frac{\\pi}{3}} = -j^2$.'
      ],
      solution:
        '**1. Propriétés fondamentales de $j$**\n\n' +
        '- $j^3 = \\left(e^{i\\frac{2\\pi}{3}}\\right)^3 = e^{i2\\pi} = 1$.\n' +
        '- $j^2 = e^{i\\frac{4\\pi}{3}} = e^{-i\\frac{2\\pi}{3}} = \\overline{j}$.\n' +
        '- Comme $j^3 - 1 = (j - 1)(1 + j + j^2) = 0$ et que $j \\neq 1$, on obtient immédiatement $1 + j + j^2 = 0$.\n\n' +
        '**2. Calculs de puissances et de somme**\n\n' +
        '- D’après $1 + j + j^2 = 0$, on a $1 + j = -j^2$. Par conséquent :\n' +
        '$$\n' +
        '(1 + j)^{2025} = (-j^2)^{2025} = (-1)^{2025} j^{4050} = -\\left(j^3\\right)^{1350} = -1^{1350} = -1.\n' +
        '$$\n' +
        '- Comme $j \\neq 1$, la somme géométrique vaut :\n' +
        '$$\n' +
        '\\sum_{k=0}^{2026} j^k = \\frac{1 - j^{2027}}{1 - j}.\n' +
        '$$\n' +
        'Or $2027 = 3 \\times 675 + 2$, donc $j^{2027} = j^2$. Ainsi :\n' +
        '$$\n' +
        '\\sum_{k=0}^{2026} j^k = \\frac{1 - j^2}{1 - j} = 1 + j = -j^2 = \\frac{1}{2} + i\\frac{\\sqrt{3}}{2}.\n' +
        '$$\n' +
        '*(On retrouve le même résultat en regroupant les $2027$ termes par blocs de $3$ de somme nulle : il reste $j^{2025} + j^{2026} = 1 + j = -j^2$.)*\n\n' +
        '**3. Caractérisation du triangle équilatéral direct**\n\n' +
        'Remarquons d’abord que $-j^2 = -e^{i\\frac{4\\pi}{3}} = e^{i\\pi}e^{i\\frac{4\\pi}{3}} = e^{i\\frac{7\\pi}{3}} = e^{i\\frac{\\pi}{3}}$.\n' +
        'Le triangle $ABC$ est équilatéral direct si et seulement si $C$ est l’image de $B$ par la rotation de centre $A$ et d’angle $\\dfrac{\\pi}{3}$, ce qui s’écrit :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'c - a = e^{i\\frac{\\pi}{3}}(b - a) &\\iff c - a = -j^2(b - a) \\\\\n' +
        '&\\iff (-1 - j^2)a + j^2 b + c = 0 \\\\\n' +
        '&\\iff ja + j^2 b + c = 0 \\quad (\\text{car } -1 - j^2 = j).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'En multipliant les deux membres par $j^2 \\neq 0$ (et comme $j^3 = 1$ et $j^4 = j$), cette égalité équivaut exactement à :\n' +
        '$$\n' +
        'a + jb + j^2 c = 0.\n' +
        '$$',
      agregNote:
        'Par symétrie, le triangle $ABC$ est équilatéral (direct ou indirect) si et seulement si $(a + jb + j^2c)(a + j^2b + jc) = 0$, ce qui se développe en la célèbre relation symétrique $a^2 + b^2 + c^2 = ab + bc + ca$ !'
    },
    {
      id: 'ex-exp-3-2',
      level: 'tle-exp',
      chapterId: 'exp-3',
      title: 'Lieux géométriques complexes : médiatrice, droite et cercle',
      difficulty: 3,
      duration: '25 min',
      tags: ['Lieux géométriques', 'Module', 'Argument'],
      statement:
        'Dans le plan complexe muni d’un repère orthonormé direct $(O; \\vec{u}, \\vec{v})$, on considère les points $A$ d’affixe $z_A = -1$ et $B$ d’affixe $z_B = i$.\n' +
        'À tout point $M$ d’affixe $z \\neq -1$, on associe le nombre complexe :\n' +
        '$$\n' +
        'z\' = \\frac{z - i}{z + 1}.\n' +
        '$$\n' +
        'Déterminer (géométriquement puis en précisant leur équation cartésienne) les ensembles suivants :\n\n' +
        '1. $\\mathcal{E}_1 = \\{M(z) \\mid |z\'| = 1\\}$ ;\n\n' +
        '2. $\\mathcal{E}_2 = \\{M(z) \\mid z\' \\in \\mathbb{R}\\}$ ;\n\n' +
        '3. $\\mathcal{E}_3 = \\{M(z) \\mid z\' \\in i\\mathbb{R}\\}$.',
      hints: [
        'Interpréter géométriquement le module $|z\'| = \\dfrac{|z - z_B|}{|z - z_A|} = \\dfrac{BM}{AM}$ et l’argument $\\arg(z\') \\equiv (\\overrightarrow{AM}, \\overrightarrow{BM}) \\pmod{2\\pi}$ pour $M \\neq A$ et $M \\neq B$.',
        'Ne jamais oublier d’examiner les points particuliers : $A$ est exclu du domaine ($z \\neq -1$), tandis que $B$ donne $z\' = 0$, qui est à la fois réel et imaginaire pur !'
      ],
      solution:
        'Pour tout $z \\neq -1$, on écrit $z\' = \\dfrac{z - z_B}{z - z_A}$.\n\n' +
        '**1. Détermination de $\\mathcal{E}_1$ ($|z\'| = 1$)**\n\n' +
        'Pour $z \\neq -1$ :\n' +
        '$$\n' +
        '|z\'| = 1 \\iff \\frac{|z - z_B|}{|z - z_A|} = 1 \\iff BM = AM.\n' +
        '$$\n' +
        'L’ensemble $\\mathcal{E}_1$ est donc la **médiatrice du segment $[AB]$** (qui ne passe pas par $A$).\n' +
        'Déterminons son équation cartésienne : le milieu $I$ de $[AB]$ a pour coordonnées $\\left(-\\dfrac{1}{2}, \\dfrac{1}{2}\\right)$ et $\\overrightarrow{AB}\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$ est un vecteur normal à $\\mathcal{E}_1$. L’équation est donc $x + y = -\\dfrac{1}{2} + \\dfrac{1}{2} = 0$, soit $y = -x$.\n\n' +
        '**2. Détermination de $\\mathcal{E}_2$ ($z\' \\in \\mathbb{R}$)**\n\n' +
        '- Si $M = B$ ($z = i$), alors $z\' = 0 \\in \\mathbb{R}$, donc $B \\in \\mathcal{E}_2$.\n' +
        '- Si $M \\neq A$ et $M \\neq B$, alors $z\' \\neq 0$, et :\n' +
        '$$\n' +
        'z\' \\in \\mathbb{R}^* \\iff \\arg(z\') \\equiv 0 \\pmod{\\pi} \\iff (\\overrightarrow{AM}, \\overrightarrow{BM}) \\equiv 0 \\pmod{\\pi},\n' +
        '$$\n' +
        'ce qui équivaut à l’alignement des points $A$, $B$ et $M$.\n\n' +
        'En réunissant les deux cas (et en excluant $A$), $\\mathcal{E}_2$ est la **droite $(AB)$ privée du point $A$**.\n' +
        'Passant par $A(-1, 0)$ et $B(0, 1)$, son équation cartésienne est $y = x + 1$ (avec $(x, y) \\neq (-1, 0)$).\n\n' +
        '**3. Détermination de $\\mathcal{E}_3$ ($z\' \\in i\\mathbb{R}$)**\n\n' +
        '- Si $M = B$ ($z = i$), alors $z\' = 0 = 0 \\cdot i \\in i\\mathbb{R}$, donc $B \\in \\mathcal{E}_3$.\n' +
        '- Si $M \\neq A$ et $M \\neq B$, alors $z\' \\neq 0$, et :\n' +
        '$$\n' +
        'z\' \\in i\\mathbb{R}^* \\iff \\arg(z\') \\equiv \\frac{\\pi}{2} \\pmod{\\pi} \\iff (\\overrightarrow{AM}, \\overrightarrow{BM}) \\equiv \\frac{\\pi}{2} \\pmod{\\pi} \\iff \\overrightarrow{AM} \\perp \\overrightarrow{BM}.\n' +
        '$$\n' +
        'Ainsi, $\\mathcal{E}_3$ est le **cercle de diamètre $[AB]$ privé du point $A$**.\n' +
        'Son centre est $I\\left(-\\dfrac{1}{2}, \\dfrac{1}{2}\\right)$ et son rayon est $R = \\dfrac{AB}{2} = \\dfrac{\\sqrt{2}}{2}$. Son équation cartésienne est :\n' +
        '$$\n' +
        '\\left(x + \\frac{1}{2}\\right)^2 + \\left(y - \\frac{1}{2}\\right)^2 = \\frac{1}{2} \\quad \\text{(soit } x^2 + y^2 + x - y = 0\\text{), privée de } A(-1, 0).\n' +
        '$$',
      agregNote:
        'Le piège n°1 des jurys sur cet exercice consiste à oublier d’exclure $A$ (qui annule le dénominateur) ou d’inclure $B$ (car $0$ appartient à la fois à $\\mathbb{R}$ et à $i\\mathbb{R}$). La méthode algébrique $z = x + iy$ confirme d’un seul coup les deux dernières réponses : $\\operatorname{Re}(z\') = \\frac{x^2+y^2+x-y}{(x+1)^2+y^2}$ et $\\operatorname{Im}(z\') = \\frac{y-x-1}{(x+1)^2+y^2}$.'
    },
    {
      id: 'ex-exp-3-3',
      level: 'tle-exp',
      chapterId: 'exp-3',
      title: 'Racines $n$-ièmes de l’unité, pentagone régulier et produit des sinus (Passerelle MPSI)',
      difficulty: 4,
      duration: '40 min',
      tags: ['Racines de l’unité', 'Pentagone régulier', 'Passerelle MPSI'],
      statement:
        '**Partie A — Racines cinquièmes de l’unité et nombre d’or**\n' +
        'On note $\\omega = e^{i\\frac{2\\pi}{5}}$.\n' +
        '1. Montrer que $1 + \\omega + \\omega^2 + \\omega^3 + \\omega^4 = 0$.\n' +
        '2. On pose $u = \\omega + \\omega^4$ et $v = \\omega^2 + \\omega^3$. Montrer que $u = 2\\cos\\!\\left(\\dfrac{2\\pi}{5}\\right)$, puis calculer $u + v$ et $uv$.\n' +
        '3. En déduire que $u$ et $v$ sont les racines de $X^2 + X - 1 = 0$, puis déterminer la valeur exacte de $\\cos\\!\\left(\\dfrac{2\\pi}{5}\\right)$.\n\n' +
        '**Partie B — Produit des cordes d’un polygone régulier**\n' +
        'Soit $n \\ge 2$ un entier et $\\omega_k = e^{i\\frac{2k\\pi}{n}}$ ($0 \\le k \\le n - 1$) les racines $n$-ièmes de l’unité.\n' +
        '4. En utilisant la factorisation $z^n - 1 = \\displaystyle\\prod_{k=0}^{n-1} (z - \\omega_k)$, démontrer que :\n' +
        '$$\n' +
        '\\prod_{k=1}^{n-1} (1 - \\omega_k) = n.\n' +
        '$$\n' +
        '5. En déduire le produit trigonométrique :\n' +
        '$$\n' +
        '\\prod_{k=1}^{n-1} \\sin\\!\\left(\\frac{k\\pi}{n}\\right) = \\frac{n}{2^{n-1}}.\n' +
        '$$',
      hints: [
        'Pour la Partie A, remarquer que $\\omega^4 = \\omega^{-1} = \\overline{\\omega}$ et développer $uv = (\\omega + \\omega^4)(\\omega^2 + \\omega^3)$ en utilisant $\\omega^5 = 1$.',
        'Pour la Partie B, simplifier $z^n - 1 = (z - 1)(1 + z + \\dots + z^{n-1})$ par $(z - 1)$ pour $z \\neq 1$, faire tendre $z \\to 1$ (ou évaluer l’égalité polynomiale en $z = 1$), puis prendre le module en utilisant $|1 - e^{i\\alpha}| = 2\\left|\\sin\\!\\left(\\frac{\\alpha}{2}\\right)\\right|$.'
      ],
      solution:
        '**Partie A — Calcul de $\\cos\\!\\left(\\dfrac{2\\pi}{5}\\right)$**\n\n' +
        '**1.** Comme $\\omega^5 = e^{2i\\pi} = 1$ et $\\omega \\neq 1$, la somme géométrique donne :\n' +
        '$$\n' +
        '1 + \\omega + \\omega^2 + \\omega^3 + \\omega^4 = \\frac{1 - \\omega^5}{1 - \\omega} = 0.\n' +
        '$$\n\n' +
        '**2.** Comme $\\omega^5 = 1$, on a $\\omega^4 = \\omega^{-1} = e^{-i\\frac{2\\pi}{5}} = \\overline{\\omega}$, donc par la formule d’Euler :\n' +
        '$$\n' +
        'u = \\omega + \\overline{\\omega} = 2\\cos\\!\\left(\\frac{2\\pi}{5}\\right).\n' +
        '$$\n' +
        'Calculons la somme et le produit de $u$ et $v$ :\n' +
        '$$\n' +
        'u + v = \\omega + \\omega^2 + \\omega^3 + \\omega^4 = -1.\n' +
        '$$\n' +
        '$$\n' +
        'uv = (\\omega + \\omega^4)(\\omega^2 + \\omega^3) = \\omega^3 + \\omega^4 + \\omega^6 + \\omega^7 = \\omega^3 + \\omega^4 + \\omega + \\omega^2 = -1\n' +
        '$$\n' +
        '(car $\\omega^6 = \\omega$ et $\\omega^7 = \\omega^2$).\n\n' +
        '**3.** Deux nombres de somme $S = -1$ et de produit $P = -1$ sont exactement les racines du trinôme $X^2 - SX + P = X^2 + X - 1 = 0$.\n' +
        'Son discriminant vaut $\\Delta = 1 + 4 = 5$, donc ses racines sont $\\dfrac{-1 + \\sqrt{5}}{2}$ et $\\dfrac{-1 - \\sqrt{5}}{2}$.\n' +
        'Or $0 < \\dfrac{2\\pi}{5} < \\dfrac{\\pi}{2}$, donc $u = 2\\cos\\!\\left(\\dfrac{2\\pi}{5}\\right) > 0$. Nécessairement :\n' +
        '$$\n' +
        'u = \\frac{\\sqrt{5} - 1}{2} \\implies \\cos\\!\\left(\\frac{2\\pi}{5}\\right) = \\frac{\\sqrt{5} - 1}{4}.\n' +
        '$$\n\n' +
        '**Partie B — Produit des cordes et des sinus**\n\n' +
        '**4.** Les $n$ racines distinctes du polynôme unitaire $z^n - 1$ étant $\\omega_0 = 1, \\omega_1, \\dots, \\omega_{n-1}$, on dispose de l’identité polynomiale :\n' +
        '$$\n' +
        '(z - 1)\\left(1 + z + z^2 + \\dots + z^{n-1}\\right) = z^n - 1 = (z - 1)\\prod_{k=1}^{n-1}(z - \\omega_k).\n' +
        '$$\n' +
        'Pour tout $z \\neq 1$, en simplifiant par $z - 1$ :\n' +
        '$$\n' +
        '1 + z + z^2 + \\dots + z^{n-1} = \\prod_{k=1}^{n-1}(z - \\omega_k).\n' +
        '$$\n' +
        'Deux polynômes coïncidant sur $\\mathbb{C} \\setminus \\{1\\}$ étant égaux partout (ou par continuité lorsque $z \\to 1$), on évalue en $z = 1$ :\n' +
        '$$\n' +
        '\\prod_{k=1}^{n-1}(1 - \\omega_k) = \\underbrace{1 + 1 + \\dots + 1}_{n \\text{ termes}} = n.\n' +
        '$$\n\n' +
        '**5.** Prenons le module de chaque membre de l’égalité précédente :\n' +
        '$$\n' +
        '\\prod_{k=1}^{n-1} |1 - \\omega_k| = |n| = n.\n' +
        '$$\n' +
        'Or, pour tout $k \\in \\{1, \\dots, n - 1\\}$, par la technique de l’angle moitié :\n' +
        '$$\n' +
        '1 - \\omega_k = 1 - e^{i\\frac{2k\\pi}{n}} = -2i\\sin\\!\\left(\\frac{k\\pi}{n}\\right)e^{i\\frac{k\\pi}{n}}.\n' +
        '$$\n' +
        'Comme $0 < \\dfrac{k\\pi}{n} < \\pi$, on a $\\sin\\!\\left(\\dfrac{k\\pi}{n}\\right) > 0$, donc $|1 - \\omega_k| = 2\\sin\\!\\left(\\dfrac{k\\pi}{n}\\right)$. Il vient :\n' +
        '$$\n' +
        '\\prod_{k=1}^{n-1} \\left(2\\sin\\!\\left(\\frac{k\\pi}{n}\\right)\\right) = n \\iff 2^{n-1}\\prod_{k=1}^{n-1} \\sin\\!\\left(\\frac{k\\pi}{n}\\right) = n \\iff \\prod_{k=1}^{n-1} \\sin\\!\\left(\\frac{k\\pi}{n}\\right) = \\frac{n}{2^{n-1}}.\n' +
        '$$',
      agregNote:
        'Géométriquement, la question 4 signifie que dans un polygone régulier à $n$ côtés inscrit dans le cercle unité, le produit des longueurs des $n - 1$ cordes issues d’un même sommet vaut exactement $n$ ! Quant à la Partie A, elle explique pourquoi le pentagone régulier est constructible à la règle et au compas (grâce à $\\sqrt{5}$).'
    },

    // =========================================================================
    // EXP-4 : Divisibilité et congruences dans Z
    // =========================================================================
    {
      id: 'ex-exp-4-1',
      level: 'tle-exp',
      chapterId: 'exp-4',
      title: 'Congruences, périodicité des puissances et divisibilité par 7',
      difficulty: 2,
      duration: '15 min',
      tags: ['Congruences', 'Divisibilité', 'Division euclidienne'],
      statement:
        '1. Déterminer, suivant les valeurs de l’entier naturel $n$, le reste de la division euclidienne de $3^n$ par $7$.\n\n' +
        '2. En déduire le reste de la division euclidienne de $3^{2026}$ par $7$.\n\n' +
        '3. Démontrer, sans récurrence (uniquement à l’aide des congruences), que pour tout entier naturel $n$, l’entier $A_n = 3^{2n+1} + 2^{n+2}$ est divisible par $7$.',
      hints: [
        'Calculer successivement $3^0, 3^1, 3^2, 3^3, 3^4, 3^5, 3^6$ modulo $7$ jusqu’à obtenir $1 \\pmod{7}$, puis effectuer la division euclidienne de $n$ par la période obtenue.',
        'Pour $A_n$, réécrire $3^{2n+1} = 3 \\times 9^n$ et remarquer que $9 \\equiv 2 \\pmod{7}$.'
      ],
      solution:
        '**1. Restes de $3^n$ modulo $7$**\n\n' +
        'Calculons les premières puissances de $3$ modulo $7$ :\n' +
        '- $3^0 \\equiv 1 \\pmod{7}$\n' +
        '- $3^1 \\equiv 3 \\pmod{7}$\n' +
        '- $3^2 = 9 \\equiv 2 \\pmod{7}$\n' +
        '- $3^3 \\equiv 2 \\times 3 = 6 \\pmod{7}$\n' +
        '- $3^4 \\equiv 6 \\times 3 = 18 \\equiv 4 \\pmod{7}$\n' +
        '- $3^5 \\equiv 4 \\times 3 = 12 \\equiv 5 \\pmod{7}$\n' +
        '- $3^6 \\equiv 5 \\times 3 = 15 \\equiv 1 \\pmod{7}$.\n\n' +
        'Soit $n \\in \\mathbb{N}$. Par division euclidienne de $n$ par $6$, il existe $(q, r) \\in \\mathbb{N} \\times \\{0, 1, 2, 3, 4, 5\\}$ tels que $n = 6q + r$. Alors :\n' +
        '$$\n' +
        '3^n = (3^6)^q \\times 3^r \\equiv 1^q \\times 3^r \\equiv 3^r \\pmod{7}.\n' +
        '$$\n' +
        'Comme chacun des entiers $1, 3, 2, 6, 4, 5$ appartient à $\\{0, 1, \\dots, 6\\}$, le reste de la division euclidienne de $3^n$ par $7$ est respectivement $1, 3, 2, 6, 4, 5$ selon que $n \\equiv 0, 1, 2, 3, 4, 5 \\pmod{6}$.\n\n' +
        '**2. Reste de $3^{2026}$ par $7$**\n\n' +
        'Effectuons la division euclidienne de $2026$ par $6$ : $2026 = 6 \\times 337 + 4$ (car $6 \\times 337 = 2022$). Donc :\n' +
        '$$\n' +
        '3^{2026} = (3^6)^{337} \\times 3^4 \\equiv 1^{337} \\times 4 \\equiv 4 \\pmod{7}.\n' +
        '$$\n' +
        'Comme $0 \\le 4 < 7$, le reste de la division euclidienne de $3^{2026}$ par $7$ est **$4$**.\n\n' +
        '**3. Divisibilité de $A_n = 3^{2n+1} + 2^{n+2}$ par $7$**\n\n' +
        'Pour tout $n \\in \\mathbb{N}$, on a $3^{2n+1} = 3 \\times (3^2)^n = 3 \\times 9^n$. Or $9 \\equiv 2 \\pmod{7}$, donc par compatibilité des congruences avec les puissances :\n' +
        '$$\n' +
        '9^n \\equiv 2^n \\pmod{7} \\implies 3^{2n+1} \\equiv 3 \\times 2^n \\pmod{7}.\n' +
        '$$\n' +
        'Par ailleurs, $2^{n+2} = 4 \\times 2^n$. En additionnant :\n' +
        '$$\n' +
        'A_n = 3^{2n+1} + 2^{n+2} \\equiv 3 \\times 2^n + 4 \\times 2^n = 7 \\times 2^n \\equiv 0 \\pmod{7}.\n' +
        '$$\n' +
        'Par conséquent, $7$ divise $A_n$ pour tout entier naturel $n$.',
      agregNote:
        'Attention à la rigueur de la rédaction : pour affirmer qu’un nombre $r$ est le *reste* de la division euclidienne de $N$ par $7$, il ne suffit pas d’écrire $N \\equiv r \\pmod{7}$ ; il faut explicitement vérifier la condition d’encadrement $0 \\le r < 7$.'
    },
    {
      id: 'ex-exp-4-2',
      level: 'tle-exp',
      chapterId: 'exp-4',
      title: 'Carrés modulo 8 et équations sans solution entière',
      difficulty: 3,
      duration: '25 min',
      tags: ['Congruences', 'Résidus quadratiques', 'Absurde'],
      statement:
        '1. Dresser la table des congruences de $x^2$ modulo $8$ suivant le reste de $x$ dans la division euclidienne par $8$.\n\n' +
        '2. En déduire qu’aucun entier de la forme $8k + 7$ (avec $k \\in \\mathbb{Z}$) ne peut s’écrire comme somme de trois carrés d’entiers : autrement dit, l’équation $x^2 + y^2 + z^2 = 8k + 7$ n’admet aucune solution dans $\\mathbb{Z}^3$.\n\n' +
        '3. En travaillant modulo un entier bien choisi, montrer de même que l’équation $x^2 - 3y^2 = 2$ n’admet aucune solution dans $\\mathbb{Z}^2$.',
      hints: [
        'Observer que $(-x)^2 = x^2$ permet de n’étudier que $x \\equiv 0, \\pm 1, \\pm 2, \\pm 3, 4 \\pmod{8}$.',
        'Pour la question 3, réduire l’équation modulo $3$ : le terme $-3y^2$ disparaît immédiatement !'
      ],
      solution:
        '**1. Table des carrés modulo $8$**\n\n' +
        'Tout entier $x \\in \\mathbb{Z}$ est congru modulo $8$ à un élément de $\\{0, 1, 2, 3, 4, 5, 6, 7\\}$ :\n' +
        '- $x \\equiv 0 \\pmod{8} \\implies x^2 \\equiv 0 \\pmod{8}$ ;\n' +
        '- $x \\equiv \\pm 1 \\pmod{8}$ (soit $1$ ou $7$) $\\implies x^2 \\equiv 1 \\pmod{8}$ ;\n' +
        '- $x \\equiv \\pm 2 \\pmod{8}$ (soit $2$ ou $6$) $\\implies x^2 \\equiv 4 \\pmod{8}$ ;\n' +
        '- $x \\equiv \\pm 3 \\pmod{8}$ (soit $3$ ou $5$) $\\implies x^2 \\equiv 9 \\equiv 1 \\pmod{8}$ ;\n' +
        '- $x \\equiv 4 \\pmod{8} \\implies x^2 \\equiv 16 \\equiv 0 \\pmod{8}$.\n\n' +
        'Ainsi, pour tout $x \\in \\mathbb{Z}$, on a $x^2 \\equiv 0, 1 \\text{ ou } 4 \\pmod{8}$.\n\n' +
        '**2. Impossibilité de $x^2 + y^2 + z^2 = 8k + 7$**\n\n' +
        'Supposons par l’absurde qu’il existe $(x, y, z) \\in \\mathbb{Z}^3$ tels que $x^2 + y^2 + z^2 = 8k + 7$. Alors :\n' +
        '$$\n' +
        'x^2 + y^2 + z^2 \\equiv 7 \\pmod{8}.\n' +
        '$$\n' +
        'Or chacun des trois termes $x^2, y^2, z^2$ est congru modulo $8$ à un élément de $\\{0, 1, 4\\}$. En listant toutes les sommes de trois éléments (non ordonnés) de $\\{0, 1, 4\\}$ réduites modulo $8$ :\n' +
        '- $0 + 0 + 0 = 0$, $0 + 0 + 1 = 1$, $0 + 1 + 1 = 2$, $1 + 1 + 1 = 3$ ;\n' +
        '- $0 + 0 + 4 = 4$, $0 + 1 + 4 = 5$, $1 + 1 + 4 = 6$ ;\n' +
        '- $0 + 4 + 4 \\equiv 0$, $1 + 4 + 4 \\equiv 1$, $4 + 4 + 4 \\equiv 4 \\pmod{8}$.\n\n' +
        'Aucune combinaison ne donne $7 \\pmod{8}$. Contradiction !\n' +
        'Donc aucun entier de la forme $8k + 7$ n’est somme de trois carrés d’entiers.\n\n' +
        '**3. Étude de $x^2 - 3y^2 = 2$ dans $\\mathbb{Z}^2$**\n\n' +
        'Supposons par l’absurde qu’il existe $(x, y) \\in \\mathbb{Z}^2$ tels que $x^2 - 3y^2 = 2$.\n' +
        'En réduisant cette égalité modulo $3$, puisque $-3y^2 \\equiv 0 \\pmod{3}$, on obtient :\n' +
        '$$\n' +
        'x^2 \\equiv 2 \\pmod{3}.\n' +
        '$$\n' +
        'Or les carrés modulo $3$ sont uniquement $0^2 \\equiv 0 \\pmod{3}$ et $(\\pm 1)^2 \\equiv 1 \\pmod{3}$. Il n’existe donc aucun entier $x$ tel que $x^2 \\equiv 2 \\pmod{3}$.\n' +
        'Contradiction ! L’équation $x^2 - 3y^2 = 2$ n’a aucune solution dans $\\mathbb{Z}^2$.',
      agregNote:
        'Le résultat de la question 2 constitue le sens facile du célèbre théorème des trois carrés de Legendre (1798) : un entier naturel $n$ est somme de trois carrés si et seulement s’il n’est PAS de la forme $4^a(8k + 7)$. La méthode des congruences est une arme redoutable pour prouver l’absence de solution entière (principe des obstructions locales).'
    },
    {
      id: 'ex-exp-4-3',
      level: 'tle-exp',
      chapterId: 'exp-4',
      title: 'Identité de Sophie Germain et primalité de $n^4 + 4$ (Défi Majorant)',
      difficulty: 4,
      duration: '35 min',
      tags: ['Sophie Germain', 'Factorisation', 'Nombres premiers', 'Défi Majorant'],
      statement:
        '1. Démontrer l’**identité de Sophie Germain** : pour tous réels (ou entiers) $a$ et $b$,\n' +
        '$$\n' +
        'a^4 + 4b^4 = (a^2 - 2ab + 2b^2)(a^2 + 2ab + 2b^2).\n' +
        '$$\n\n' +
        '2. Déterminer tous les entiers naturels $n$ tels que $n^4 + 4$ soit un nombre premier.\n\n' +
        '3. Démontrer que le nombre colossal $N = 4^{545} + 545^4$ n’est pas premier.\n\n' +
        '4. Généralisation : montrer que pour tout entier naturel $k \\ge 1$, l’entier $M_k = 2^{4k+2} + 1$ n’est jamais premier.',
      hints: [
        'Pour établir l’identité de Sophie Germain par factorisation directe, compléter le carré : $a^4 + 4b^4 = (a^2 + 2b^2)^2 - (2ab)^2$, puis appliquer $X^2 - Y^2 = (X - Y)(X + Y)$.',
        'Pour prouver qu’un produit de deux entiers naturels $AB$ est composé, il faut absolument démontrer que $A > 1$ et $B > 1$ (penser à réécrire $a^2 - 2ab + 2b^2 = (a - b)^2 + b^2$).'
      ],
      solution:
        '**1. Démonstration de l’identité de Sophie Germain**\n\n' +
        'Pour tous $a, b \\in \\mathbb{R}$, complétons le carré :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'a^4 + 4b^4 &= (a^2)^2 + 4a^2 b^2 + (2b^2)^2 - 4a^2 b^2 \\\\\n' +
        '&= (a^2 + 2b^2)^2 - (2ab)^2 \\\\\n' +
        '&= (a^2 - 2ab + 2b^2)(a^2 + 2ab + 2b^2).\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '**2. Entiers $n \\in \\mathbb{N}$ tels que $n^4 + 4$ soit premier**\n\n' +
        'Appliquons l’identité de Sophie Germain avec $a = n$ et $b = 1$ :\n' +
        '$$\n' +
        'n^4 + 4 = (n^2 - 2n + 2)(n^2 + 2n + 2) = \\bigl((n - 1)^2 + 1\\bigr)\\bigl((n + 1)^2 + 1\\bigr).\n' +
        '$$\n' +
        'Examinons les petites valeurs et le cas général :\n' +
        '- Pour $n = 0$ : $0^4 + 4 = 4 = 2 \\times 2$, qui n’est pas premier.\n' +
        '- Pour $n = 1$ : $1^4 + 4 = 5$, qui **est premier** (le premier facteur vaut $1$).\n' +
        '- Pour tout entier $n \\ge 2$ : $n - 1 \\ge 1$, donc :\n' +
        '$$\n' +
        '(n - 1)^2 + 1 \\ge 1^2 + 1 = 2 > 1 \\qquad \\text{et} \\qquad (n + 1)^2 + 1 \\ge 3^2 + 1 = 10 > 1.\n' +
        '$$\n' +
        'Ainsi $n^4 + 4$ est produit de deux entiers strictement supérieurs à $1$ : il est composé.\n' +
        'Conclusion : **$n = 1$ est l’unique entier naturel tel que $n^4 + 4$ soit premier**.\n\n' +
        '**3. Non-primalité de $N = 4^{545} + 545^4$**\n\n' +
        'Comme $545 = 4 \\times 136 + 1$, on réécrit :\n' +
        '$$\n' +
        '4^{545} = 4 \\times 4^{4 \\times 136} = 4 \\times \\left(4^{136}\\right)^4.\n' +
        '$$\n' +
        'En posant $a = 545$ et $b = 4^{136}$, on a $N = a^4 + 4b^4 = \\bigl((a - b)^2 + b^2\\bigr)\\bigl((a + b)^2 + b^2\\bigr)$.\n' +
        'Or $b = 4^{136} \\ge 4$, donc les deux facteurs vérifient :\n' +
        '$$\n' +
        '(a - b)^2 + b^2 \\ge b^2 \\ge 16 > 1 \\qquad \\text{et} \\qquad (a + b)^2 + b^2 > b^2 > 1.\n' +
        '$$\n' +
        'Étant produit de deux entiers strictement supérieurs à $1$, $N$ n’est pas premier.\n\n' +
        '**4. Non-primalité de $M_k = 2^{4k+2} + 1$ pour $k \\ge 1$**\n\n' +
        'Observons que $2^{4k+2} + 1 = 1^4 + 4 \\times (2^k)^4$. En appliquant l’identité de Sophie Germain avec $a = 1$ et $b = 2^k$ :\n' +
        '$$\n' +
        'M_k = \\bigl((2^k - 1)^2 + 2^{2k}\\bigr)\\bigl((2^k + 1)^2 + 2^{2k}\\bigr) = \\left(2^{2k+1} - 2^{k+1} + 1\\right)\\left(2^{2k+1} + 2^{k+1} + 1\\right).\n' +
        '$$\n' +
        'Pour tout $k \\ge 1$, on a $2^k \\ge 2$, d’où :\n' +
        '$$\n' +
        '(2^k - 1)^2 + 2^{2k} \\ge (2 - 1)^2 + 4 = 5 > 1 \\qquad \\text{et} \\qquad (2^k + 1)^2 + 2^{2k} \\ge 9 + 4 = 13 > 1.\n' +
        '$$\n' +
        '*(Par exemple, pour $k = 1$, $M_1 = 2^6 + 1 = 65 = 5 \\times 13$.)*\n' +
        'Donc pour tout entier $k \\ge 1$, $M_k$ est composé.',
      agregNote:
        'Sophie Germain (1776–1831), pionnière de la théorie des nombres et de l’élasticité, découvrit cette identité dans ses travaux sur le dernier théorème de Fermat. C’est un classique absolu des Olympiades et des concours généraux : la réécriture $a^2 - 2ab + 2b^2 = (a - b)^2 + b^2$ est l’astuce qui rend immédiate la minoration stricte par $1$.'
    },

    // =========================================================================
    // EXP-5 : PGCD, théorèmes de Bézout et de Gauss, équations diophantiennes
    // =========================================================================
    {
      id: 'ex-exp-5-1',
      level: 'tle-exp',
      chapterId: 'exp-5',
      title: 'Algorithme d’Euclide, identité de Bézout et inverse modulaire',
      difficulty: 2,
      duration: '15 min',
      tags: ['Euclide', 'Bézout', 'Inverse modulaire'],
      statement:
        '1. À l’aide de l’algorithme d’Euclide, montrer que $59$ et $23$ sont premiers entre eux.\n\n' +
        '2. En remontant l’algorithme d’Euclide, déterminer un couple d’entiers relatifs $(u, v)$ tel que :\n' +
        '$$\n' +
        '23u + 59v = 1.\n' +
        '$$\n\n' +
        '3. En déduire l’inverse de $23$ modulo $59$, puis résoudre dans $\\mathbb{Z}$ l’équation de congruence :\n' +
        '$$\n' +
        '23x \\equiv 5 \\pmod{59}.\n' +
        '$$',
      hints: [
        'Effectuer les divisions euclidiennes successives en partant de $59$ par $23$, puis exprimer chaque reste à partir du bas.',
        'Une fois $23u \\equiv 1 \\pmod{59}$ obtenu, multiplier les deux membres de $23x \\equiv 5 \\pmod{59}$ par $u$ — sans oublier de justifier la réciproque !'
      ],
      solution:
        '**1. Algorithme d’Euclide**\n\n' +
        'Effectuons les divisions euclidiennes successives :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '59 &= 2 \\times 23 + 13 \\\\\n' +
        '23 &= 1 \\times 13 + 10 \\\\\n' +
        '13 &= 1 \\times 10 + 3 \\\\\n' +
        '10 &= 3 \\times 3 + 1 \\\\\n' +
        '3 &= 3 \\times 1 + 0.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Le dernier reste non nul vaut $1$, donc $\\operatorname{PGCD}(59, 23) = 1$ : les entiers $59$ et $23$ sont premiers entre eux.\n\n' +
        '**2. Identité de Bézout**\n\n' +
        'Remontons les égalités à partir de $1 = 10 - 3 \\times 3$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '1 &= 10 - 3 \\times 3 \\\\\n' +
        '&= 10 - 3(13 - 10) = 4 \\times 10 - 3 \\times 13 \\\\\n' +
        '&= 4(23 - 13) - 3 \\times 13 = 4 \\times 23 - 7 \\times 13 \\\\\n' +
        '&= 4 \\times 23 - 7(59 - 2 \\times 23) = 18 \\times 23 - 7 \\times 59.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '**Vérification :** $18 \\times 23 = 414$ et $7 \\times 59 = 413$, donc $414 - 413 = 1$.\n' +
        'Le couple $(u, v) = (18, -7)$ convient.\n\n' +
        '**3. Inverse modulaire et résolution de $23x \\equiv 5 \\pmod{59}$**\n\n' +
        'L’égalité $18 \\times 23 - 7 \\times 59 = 1$ entraîne $23 \\times 18 \\equiv 1 \\pmod{59}$. L’entier $18$ est donc un inverse de $23$ modulo $59$.\n\n' +
        'Résolvons par équivalence (ou analyse-synthèse) :\n' +
        '- *Sens direct :* si $23x \\equiv 5 \\pmod{59}$, alors en multipliant par $18$ :\n' +
        '$$\n' +
        '18 \\times 23 x \\equiv 18 \\times 5 \\pmod{59} \\implies x \\equiv 90 \\equiv 31 \\pmod{59}\n' +
        '$$\n' +
        '(puisque $90 = 1 \\times 59 + 31$).\n' +
        '- *Réciproque :* si $x \\equiv 31 \\pmod{59}$, alors $23x \\equiv 23 \\times 31 = 713 = 12 \\times 59 + 5 \\equiv 5 \\pmod{59}$.\n\n' +
        'L’ensemble des solutions est donc $\\mathcal{S} = \\{31 + 59k \\mid k \\in \\mathbb{Z}\\}$.',
      agregNote:
        'En arithmétique modulaire, multiplier une congruence par un entier $u$ n’est a priori qu’une implication. Ici l’équivalence tient précisément parce que $u = 18$ est inversible modulo $59$ (d’inverse $23$) : rédiger la réciproque en une ligne garantit tous les points de rigueur.'
    },
    {
      id: 'ex-exp-5-2',
      level: 'tle-exp',
      chapterId: 'exp-5',
      title: 'Équation diophantienne $17x - 11y = 5$ et PGCD paramétré',
      difficulty: 3,
      duration: '25 min',
      tags: ['Équation diophantienne', 'Gauss', 'Bézout'],
      statement:
        '1. Résoudre dans $\\mathbb{Z}^2$ l’équation diophantienne $(E) : 17x - 11y = 5$.\n\n' +
        '2. Déterminer tous les couples solutions $(x, y)$ de $(E)$ tels que $0 \\le x \\le 50$ et $y \\ge 0$.\n\n' +
        '3. Soit $n \\in \\mathbb{Z}$. Montrer que $\\operatorname{PGCD}(5n + 3, 2n + 1) = 1$, puis déterminer les valeurs possibles de $d_n = \\operatorname{PGCD}(3n + 4, 2n + 1)$.',
      hints: [
        'Pour $(E)$, trouver une solution particulière simple (par exemple en testant $x = -1$ ou par l’algorithme d’Euclide), soustraire les deux égalités, puis appliquer le théorème de Gauss.',
        'Pour la question 3, former une combinaison linéaire des deux expressions qui élimine $n$ : si $d$ divise $A$ et $B$, alors $d$ divise $\\alpha A + \\beta B$.'
      ],
      solution:
        '**1. Résolution de $(E) : 17x - 11y = 5$**\n\n' +
        '- *Solution particulière :* on observe immédiatement que $17 \\times (-1) - 11 \\times (-2) = -17 + 22 = 5$, donc $(-1, -2)$ est une solution particulière de $(E)$.\n' +
        '*(On la trouve aussi via $17(2) - 11(3) = 1 \\implies 17(10) - 11(15) = 5$.)*\n\n' +
        '- *Analyse (sens direct) :* soit $(x, y) \\in \\mathbb{Z}^2$ une solution de $(E)$. En soustrayant membre à membre $17x - 11y = 5$ et $17(-1) - 11(-2) = 5$, on obtient :\n' +
        '$$\n' +
        '17(x + 1) = 11(y + 2).\n' +
        '$$\n' +
        'Ainsi $11$ divise $17(x + 1)$. Or $11$ et $17$ sont deux nombres premiers distincts, donc $\\operatorname{PGCD}(11, 17) = 1$. D’après le **théorème de Gauss**, $11$ divise $x + 1$ : il existe $k \\in \\mathbb{Z}$ tel que $x + 1 = 11k$, soit $x = 11k - 1$.\n' +
        'En reportant dans $17(x + 1) = 11(y + 2)$, on obtient $17 \\times 11k = 11(y + 2)$, soit après division par $11 \\neq 0$ : $y + 2 = 17k$, c’est-à-dire $y = 17k - 2$.\n\n' +
        '- *Synthèse (réciproque) :* pour tout $k \\in \\mathbb{Z}$,\n' +
        '$$\n' +
        '17(11k - 1) - 11(17k - 2) = 187k - 17 - 187k + 22 = 5.\n' +
        '$$\n' +
        'Conclusion : $\\mathcal{S} = \\{(11k - 1\\,;\\, 17k - 2) \\mid k \\in \\mathbb{Z}\\}$.\n\n' +
        '**2. Solutions vérifiant $0 \\le x \\le 50$ et $y \\ge 0$**\n\n' +
        'Les contraintes s’écrivent :\n' +
        '$$\n' +
        '\\begin{cases} 0 \\le 11k - 1 \\le 50 \\\\ 17k - 2 \\ge 0 \\end{cases} \\iff \\begin{cases} \\dfrac{1}{11} \\le k \\le \\dfrac{51}{11} \\approx 4{,}64 \\\\ k \\ge \\dfrac{2}{17} \\end{cases}\n' +
        '$$\n' +
        'Comme $k \\in \\mathbb{Z}$, on obtient $k \\in \\{1, 2, 3, 4\\}$, ce qui fournit exactement $4$ couples :\n' +
        '$$\n' +
        '(10, 15), \\quad (21, 32), \\quad (32, 49), \\quad (43, 66).\n' +
        '$$\n\n' +
        '**3. Étude des PGCD paramétrés**\n\n' +
        '- Pour $5n + 3$ et $2n + 1$, formons la combinaison linéaire éliminant $n$ :\n' +
        '$$\n' +
        '2(5n + 3) - 5(2n + 1) = 10n + 6 - 10n - 5 = 1.\n' +
        '$$\n' +
        'D’après le **théorème de Bézout**, $\\operatorname{PGCD}(5n + 3, 2n + 1) = 1$ pour tout $n \\in \\mathbb{Z}$.\n\n' +
        '- Posons $d_n = \\operatorname{PGCD}(3n + 4, 2n + 1)$. Alors $d_n$ divise toute combinaison linéaire de $3n + 4$ et $2n + 1$, en particulier :\n' +
        '$$\n' +
        '2(3n + 4) - 3(2n + 1) = 6n + 8 - 6n - 3 = 5.\n' +
        '$$\n' +
        'Comme $d_n$ est un diviseur positif de $5$ (qui est premier), les seules valeurs possibles sont $d_n = 1$ ou $d_n = 5$.\n' +
        'De plus, $5$ divise $2n + 1 \\iff 2n \\equiv -1 \\equiv 4 \\pmod{5} \\iff n \\equiv 2 \\pmod{5}$ (et alors $3n + 4 \\equiv 10 \\equiv 0 \\pmod{5}$). Les deux valeurs sont donc effectivement atteintes : $d_n = 5$ si $n \\equiv 2 \\pmod{5}$ et $d_n = 1$ sinon.',
      agregNote:
        'Dans la résolution d’une équation diophantienne, ne zappez JAMAIS la synthèse (vérification que tout couple $(11k-1, 17k-2)$ est bien solution) et vérifiez toujours que $\\operatorname{PGCD}(a, b) = 1$ avant d’invoquer le théorème de Gauss.'
    },
    {
      id: 'ex-exp-5-3',
      level: 'tle-exp',
      chapterId: 'exp-5',
      title: 'Théorème des restes chinois et équations diophantiennes non linéaires (Défi Majorant)',
      difficulty: 4,
      duration: '35 min',
      tags: ['Restes chinois', 'Équations diophantiennes', 'Factorisation'],
      statement:
        '**Partie A — Système de congruences (Restes chinois)**\n' +
        '1. Résoudre dans $\\mathbb{Z}$ le système :\n' +
        '$$\n' +
        '(S) : \\begin{cases} x \\equiv 3 \\pmod{7} \\\\ x \\equiv 5 \\pmod{11} \\end{cases}\n' +
        '$$\n' +
        'et justifier rigoureusement l’unicité de la solution modulo $77$.\n\n' +
        '**Partie B — Équations diophantiennes non linéaires**\n' +
        '2. Résoudre dans $\\mathbb{N}^2$ l’équation $(E_1) : x^2 - y^2 = 60$.\n\n' +
        '3. Résoudre dans $\\mathbb{N}^2$ l’équation $(E_2) : xy - 2x - 3y = 7$.',
      hints: [
        'Pour $(S)$, traduire la première congruence par $x = 3 + 7k$ ($k \\in \\mathbb{Z}$), puis substituer dans la seconde congruence pour déterminer $k$ modulo $11$.',
        'Pour $(E_1)$, factoriser $(x - y)(x + y) = 60$ et remarquer que $x - y$ et $x + y$ ont la même parité. Pour $(E_2)$, forcer la factorisation $(x - 3)(y - 2) = \\dots$'
      ],
      solution:
        '**Partie A — Résolution du système $(S)$**\n\n' +
        'Soit $x \\in \\mathbb{Z}$. La première congruence $x \\equiv 3 \\pmod{7}$ équivaut à l’existence d’un entier $k \\in \\mathbb{Z}$ tel que $x = 3 + 7k$.\n' +
        'Reportons cette expression dans la deuxième congruence :\n' +
        '$$\n' +
        '3 + 7k \\equiv 5 \\pmod{11} \\iff 7k \\equiv 2 \\pmod{11}.\n' +
        '$$\n' +
        'Or $7 \\times 8 = 56 = 5 \\times 11 + 1 \\equiv 1 \\pmod{11}$ (ainsi $8$ est l’inverse de $7$ modulo $11$). Multiplions par $8$ :\n' +
        '$$\n' +
        '7k \\equiv 2 \\pmod{11} \\iff k \\equiv 16 \\equiv 5 \\pmod{11}\n' +
        '$$\n' +
        '(l’équivalence est assurée car $8$ et $7$ sont inverses l’un de l’autre modulo $11$).\n' +
        'Il existe donc $m \\in \\mathbb{Z}$ tel que $k = 5 + 11m$, d’où :\n' +
        '$$\n' +
        'x = 3 + 7(5 + 11m) = 38 + 77m.\n' +
        '$$\n' +
        '**Vérification et unicité :** $38 = 5 \\times 7 + 3 \\equiv 3 \\pmod{7}$ et $38 = 3 \\times 11 + 5 \\equiv 5 \\pmod{11}$. Si $x$ et $x\'$ sont deux solutions de $(S)$, alors $7 \\mid (x - x\')$ et $11 \\mid (x - x\')$ ; comme $\\operatorname{PGCD}(7, 11) = 1$, le corollaire du théorème de Gauss implique $77 \\mid (x - x\')$, d’où l’unicité modulo $77$.\n' +
        'Conclusion : $\\mathcal{S} = \\{38 + 77m \\mid m \\in \\mathbb{Z}\\}$.\n\n' +
        '**Partie B — Équations diophantiennes non linéaires**\n\n' +
        '**2. Résolution de $(E_1) : x^2 - y^2 = 60$ dans $\\mathbb{N}^2$**\n\n' +
        'L’équation s’écrit $(x - y)(x + y) = 60$. Comme $x, y \\in \\mathbb{N}$ et $x^2 - y^2 = 60 > 0$, on a $x + y > 0$ donc nécessairement $0 < x - y \\le x + y$.\n' +
        'De plus, $(x + y) + (x - y) = 2x$ est pair, donc les deux diviseurs positifs $a = x - y$ et $b = x + y$ de $60$ ont **la même parité**.\n' +
        'Puisque $ab = 60$ est pair, $a$ et $b$ ne peuvent pas être tous deux impairs : ils sont donc **tous deux pairs**.\n' +
        'Les décompositions $60 = ab$ avec $0 < a \\le b$ et $a, b$ pairs sont exactement :\n' +
        '- $(a, b) = (2, 30) \\implies x = \\dfrac{a + b}{2} = 16$ et $y = \\dfrac{b - a}{2} = 14$ ;\n' +
        '- $(a, b) = (6, 10) \\implies x = \\dfrac{a + b}{2} = 8$ et $y = \\dfrac{b - a}{2} = 2$.\n\n' +
        '*(Vérification : $16^2 - 14^2 = 256 - 196 = 60$ et $8^2 - 2^2 = 64 - 4 = 60$.)*\n' +
        'Conclusion : $\\mathcal{S}_1 = \\{(16, 14)\\,;\\, (8, 2)\\}$.\n\n' +
        '**3. Résolution de $(E_2) : xy - 2x - 3y = 7$ dans $\\mathbb{N}^2$**\n\n' +
        'Effectuons une factorisation forcée en ajoutant $6$ aux deux membres :\n' +
        '$$\n' +
        'xy - 2x - 3y + 6 = 7 + 6 \\iff x(y - 2) - 3(y - 2) = 13 \\iff (x - 3)(y - 2) = 13.\n' +
        '$$\n' +
        'Comme $13$ est un nombre premier, les diviseurs de $13$ dans $\\mathbb{Z}$ sont $\\pm 1$ et $\\pm 13$. Or $x, y \\in \\mathbb{N}$ impose $x - 3 \\ge -3$ et $y - 2 \\ge -2$, ce qui exclut les couples $(-1, -13)$ et $(-13, -1)$.\n' +
        'Il reste exactement deux cas :\n' +
        '- $\\begin{cases} x - 3 = 1 \\\\ y - 2 = 13 \\end{cases} \\iff (x, y) = (4, 15)$ ;\n' +
        '- $\\begin{cases} x - 3 = 13 \\\\ y - 2 = 1 \\end{cases} \\iff (x, y) = (16, 3)$.\n\n' +
        '*(Vérification : $4 \\times 15 - 8 - 45 = 7$ et $16 \\times 3 - 32 - 9 = 7$.)*\n' +
        'Conclusion : $\\mathcal{S}_2 = \\{(4, 15)\\,;\\, (16, 3)\\}$.',
      agregNote:
        'La technique utilisée dans $(E_2)$ porte le nom anglo-saxon de *Simon’s Favorite Factoring Trick* : toute équation $axy + bx + cy = d$ se factorise en multipliant par $a$ sous la forme $(ax + c)(ay + b) = ad + bc$. C’est un réflexe incontournable en arithmétique avancée.'
    },

    // =========================================================================
    // EXP-6 : Nombres premiers, petit théorème de Fermat et cryptographie RSA
    // =========================================================================
    {
      id: 'ex-exp-6-1',
      level: 'tle-exp',
      chapterId: 'exp-6',
      title: 'Décomposition en facteurs premiers et infinité des nombres premiers $4k + 3$',
      difficulty: 2,
      duration: '20 min',
      tags: ['Nombres premiers', 'Diviseurs', 'Théorème d’Euclide'],
      statement:
        '1. Décomposer $N = 2520$ en produit de facteurs premiers.\n\n' +
        '2. En déduire le nombre total de diviseurs positifs de $2520$, ainsi que la somme de tous ses diviseurs positifs.\n\n' +
        '3. En s’inspirant de la démonstration d’Euclide, démontrer qu’il existe une infinité de nombres premiers congrus à $3$ modulo $4$.',
      hints: [
        'Si $N = p_1^{\\alpha_1} \\cdots p_r^{\\alpha_r}$, un diviseur positif est de la forme $p_1^{\\beta_1} \\cdots p_r^{\\beta_r}$ avec $0 \\le \\beta_i \\le \\alpha_i$.',
        'Pour la question 3, raisonner par l’absurde en supposant qu’il n’existe qu’un nombre fini $p_1, \\dots, p_r$ de nombres premiers congrus à $3$ modulo $4$, et considérer $M = 4 p_1 p_2 \\cdots p_r - 1$.'
      ],
      solution:
        '**1. Décomposition en facteurs premiers de $2520$**\n\n' +
        'On a $2520 = 10 \\times 252 = (2 \\times 5) \\times (4 \\times 63) = 2 \\times 5 \\times 2^2 \\times 9 \\times 7$, soit :\n' +
        '$$\n' +
        '2520 = 2^3 \\times 3^2 \\times 5^1 \\times 7^1.\n' +
        '$$\n\n' +
        '**2. Nombre et somme des diviseurs positifs**\n\n' +
        '- Tout diviseur positif $d$ de $2520$ s’écrit de façon unique $d = 2^a 3^b 5^c 7^e$ avec $a \\in \\{0, 1, 2, 3\\}$, $b \\in \\{0, 1, 2\\}$, $c \\in \\{0, 1\\}$ et $e \\in \\{0, 1\\}$. Par principe multiplicatif, le nombre de diviseurs positifs vaut :\n' +
        '$$\n' +
        '\\tau(2520) = (3 + 1)(2 + 1)(1 + 1)(1 + 1) = 4 \\times 3 \\times 2 \\times 2 = 48.\n' +
        '$$\n' +
        '- En développant le produit de sommes géométriques, chaque diviseur positif apparaît exactement une fois :\n' +
        '$$\n' +
        '\\sigma(2520) = (1 + 2 + 2^2 + 2^3)(1 + 3 + 3^2)(1 + 5)(1 + 7) = 15 \\times 13 \\times 6 \\times 8 = 9360.\n' +
        '$$\n\n' +
        '**3. Infinité des nombres premiers de la forme $4k + 3$**\n\n' +
        'Supposons par l’absurde qu’il n’existe qu’un nombre fini de nombres premiers congrus à $3$ modulo $4$, que nous notons $p_1 < p_2 < \\dots < p_r$ (cet ensemble est non vide car $3$ est premier et $3 \\equiv 3 \\pmod{4}$).\n' +
        'Considérons l’entier :\n' +
        '$$\n' +
        'M = 4 p_1 p_2 \\cdots p_r - 1.\n' +
        '$$\n' +
        'Comme $p_1 \\ge 3$, on a $M \\ge 11 > 1$, donc $M$ admet une décomposition en produit de facteurs premiers : $M = q_1 q_2 \\cdots q_s$.\n' +
        '- $M$ est impair, donc aucun $q_i$ n’est égal à $2$. Tout facteur premier $q_i$ de $M$ est donc congru à $1$ ou à $3$ modulo $4$.\n' +
        '- Si tous les $q_i$ étaient congrus à $1$ modulo $4$, leur produit $M$ serait congru à $1^s = 1 \\pmod{4}$. Or $M \\equiv -1 \\equiv 3 \\pmod{4}$, contradiction !\n' +
        '- Il existe donc au moins un facteur premier $q$ de $M$ tel que $q \\equiv 3 \\pmod{4}$.\n' +
        '- Par hypothèse, $q$ appartient à la liste $\\{p_1, \\dots, p_r\\}$, donc $q$ divise $4 p_1 \\cdots p_r$. Comme $q$ divise aussi $M = 4 p_1 \\cdots p_r - 1$, $q$ divise la différence $4 p_1 \\cdots p_r - M = 1$, ce qui est absurde car $q \\ge 3$.\n\n' +
        'Il existe donc une infinité de nombres premiers de la forme $4k + 3$.',
      agregNote:
        'Ce résultat est un cas particulier du profond théorème de la progression arithmétique de Dirichlet (1837) : si $\\operatorname{PGCD}(a, b) = 1$, la suite $(an + b)$ contient une infinité de nombres premiers. Notez que $2520 = \\operatorname{PPCM}(1, 2, \\dots, 10)$ est un nombre « hautement composé » (plus de diviseurs que tout entier inférieur).'
    },
    {
      id: 'ex-exp-6-2',
      level: 'tle-exp',
      chapterId: 'exp-6',
      title: 'Petit théorème de Fermat et propriétés de divisibilité',
      difficulty: 3,
      duration: '25 min',
      tags: ['Fermat', 'Congruences', 'Divisibilité'],
      statement:
        '1. À l’aide du petit théorème de Fermat, déterminer le reste de la division euclidienne de $5^{2026}$ par $13$, puis montrer que $2^{70} + 3^{70}$ est divisible par $13$.\n\n' +
        '2. Démontrer que pour tout entier relatif $n$, l’entier $n^7 - n$ est divisible par $42$.\n\n' +
        '3. Démontrer que pour tout nombre premier $p \\ge 5$, on a $p^2 \\equiv 1 \\pmod{24}$.',
      hints: [
        'Pour la question 1, comme $13$ est premier et ne divise ni $2$, ni $3$, ni $5$, on a $a^{12} \\equiv 1 \\pmod{13}$ ; penser aussi aux raccourcis comme $5^2 = 25 \\equiv -1 \\pmod{13}$ et $3^3 = 27 \\equiv 1 \\pmod{13}$.',
        'Pour la question 2, décomposer $42 = 2 \\times 3 \\times 7$ (premiers deux à deux) et appliquer Fermat modulo $2$, $3$ et $7$. Pour la question 3, écrire $p^2 - 1 = (p - 1)(p + 1)$ et étudier la divisibilité par $8$ et par $3$.'
      ],
      solution:
        '**1. Calculs modulo $13$**\n\n' +
        '- Comme $13$ est premier et ne divise pas $5$, le petit théorème de Fermat donne $5^{12} \\equiv 1 \\pmod{13}$.\n' +
        'Effectuons la division euclidienne de $2026$ par $12$ : $2026 = 12 \\times 168 + 10$ (car $12 \\times 168 = 2016$). Ainsi :\n' +
        '$$\n' +
        '5^{2026} = (5^{12})^{168} \\times 5^{10} \\equiv 1^{168} \\times (5^2)^5 = 25^5 \\equiv (-1)^5 = -1 \\equiv 12 \\pmod{13}.\n' +
        '$$\n' +
        'Comme $0 \\le 12 < 13$, le reste de la division euclidienne de $5^{2026}$ par $13$ est **$12$**.\n\n' +
        '- Pour $2^{70} + 3^{70}$ modulo $13$ : on a $70 = 12 \\times 5 + 10$.\n' +
        'Par Fermat, $2^{12} \\equiv 1 \\pmod{13}$, d’où $2^{70} \\equiv 2^{10} \\pmod{13}$. Or $2^6 = 64 = 5 \\times 13 - 1 \\equiv -1 \\pmod{13}$, donc :\n' +
        '$$\n' +
        '2^{10} = 2^6 \\times 2^4 \\equiv (-1) \\times 16 \\equiv -3 \\equiv 10 \\pmod{13}.\n' +
        '$$\n' +
        'Par ailleurs, $3^3 = 27 = 2 \\times 13 + 1 \\equiv 1 \\pmod{13}$ et $70 = 3 \\times 23 + 1$, donc :\n' +
        '$$\n' +
        '3^{70} = (3^3)^{23} \\times 3 \\equiv 1^{23} \\times 3 = 3 \\pmod{13}.\n' +
        '$$\n' +
        'Par addition : $2^{70} + 3^{70} \\equiv 10 + 3 = 13 \\equiv 0 \\pmod{13}$. Ainsi $13$ divise $2^{70} + 3^{70}$.\n\n' +
        '**2. Divisibilité de $n^7 - n$ par $42$**\n\n' +
        'On a $42 = 2 \\times 3 \\times 7$, et les entiers $2, 3, 7$ sont premiers distincts (donc premiers entre eux deux à deux). Soit $n \\in \\mathbb{Z}$ :\n' +
        '- *Modulo $7$ :* par le petit théorème de Fermat (forme faible, valable pour tout $n \\in \\mathbb{Z}$), $n^7 \\equiv n \\pmod{7}$, donc $7 \\mid (n^7 - n)$.\n' +
        '- *Modulo $3$ :* par Fermat, $n^3 \\equiv n \\pmod{3}$, donc $n^7 = (n^3)^2 \\cdot n \\equiv n^2 \\cdot n = n^3 \\equiv n \\pmod{3}$, d’où $3 \\mid (n^7 - n)$.\n' +
        '- *Modulo $2$ :* $n^2 \\equiv n \\pmod{2}$, d’où par récurrence immédiate $n^7 \\equiv n \\pmod{2}$, donc $2 \\mid (n^7 - n)$.\n\n' +
        'Par corollaire du théorème de Gauss, le produit $2 \\times 3 \\times 7 = 42$ divise $n^7 - n$.\n\n' +
        '**3. Congruence $p^2 \\equiv 1 \\pmod{24}$ pour $p \\ge 5$ premier**\n\n' +
        'Soit $p \\ge 5$ un nombre premier. On factorise $p^2 - 1 = (p - 1)(p + 1)$.\n' +
        '- Comme $p \\ge 5$ est premier, $p$ est impair, donc $p = 2k + 1$ ($k \\in \\mathbb{N}$). Alors $p^2 - 1 = 2k(2k + 2) = 4k(k + 1)$. Or $k(k + 1)$ est le produit de deux entiers consécutifs, donc il est pair : par suite $8 \\mid (p^2 - 1)$.\n' +
        '- Comme $p \\ge 5$ est premier, $3$ ne divise pas $p$. Par le petit théorème de Fermat pour $3$, $p^{3-1} = p^2 \\equiv 1 \\pmod{3}$, donc $3 \\mid (p^2 - 1)$.\n\n' +
        'Puisque $\\operatorname{PGCD}(8, 3) = 1$, le corollaire du théorème de Gauss assure que $24 \\mid (p^2 - 1)$, soit $p^2 \\equiv 1 \\pmod{24}$.',
      agregNote:
        'Faites toujours bien la distinction entre les deux énoncés du petit théorème de Fermat pour $p$ premier : $a^p \\equiv a \\pmod{p}$ est vrai pour **tout** $a \\in \\mathbb{Z}$, tandis que $a^{p-1} \\equiv 1 \\pmod{p}$ exige l’hypothèse cruciale $p \\nmid a$ !'
    },
    {
      id: 'ex-exp-6-3',
      level: 'tle-exp',
      chapterId: 'exp-6',
      title: 'Cryptographie RSA et preuve complète du déchiffrement (Défi Majorant)',
      difficulty: 4,
      duration: '40 min',
      tags: ['Cryptographie RSA', 'Fermat', 'Bézout', 'Passerelle MPSI'],
      statement:
        'Dans le protocole RSA, Alice choisit deux nombres premiers distincts $p = 11$ et $q = 17$. Elle calcule le module $n = pq = 187$ et l’indicatrice d’Euler $\\varphi(n) = (p - 1)(q - 1) = 160$, puis choisit l’exposant public $e = 7$.\n\n' +
        '1. Vérifier que $\\operatorname{PGCD}(e, \\varphi(n)) = 1$ et déterminer la clé privée $d \\in \\{1, \\dots, 159\\}$ telle que $ed \\equiv 1 \\pmod{160}$.\n\n' +
        '2. Bob souhaite envoyer le message $M = 15$ à Alice. Calculer le message chiffré $C \\in \\{0, \\dots, 186\\}$ défini par $C \\equiv M^7 \\pmod{187}$ par exponentiation rapide.\n\n' +
        '3. **Théorème de déchiffrement RSA :** soient $p, q$ deux nombres premiers distincts, $n = pq$, et $e, d \\in \\mathbb{N}^*$ tels que $ed \\equiv 1 \\pmod{(p - 1)(q - 1)}$. Démontrer rigoureusement que pour **tout** entier $M \\in \\{0, \\dots, n - 1\\}$ (y compris lorsque $\\operatorname{PGCD}(M, n) \\neq 1$ !), on a :\n' +
        '$$\n' +
        '(M^e)^d \\equiv M \\pmod{n}.\n' +
        '$$\n\n' +
        '4. Alice reçoit le message chiffré $C\' = 2$. Déterminer le message clair $M\' \\in \\{0, \\dots, 186\\}$ envoyé par Bob en calculant $2^{23} \\pmod{187}$.',
      hints: [
        'Pour la question 1, une seule division euclidienne de $160$ par $7$ suffit presque : $160 = 22 \\times 7 + 6$, donc $7 \\times 22 \\equiv -6 \\equiv \\dots$ ou $7 - (160 - 22 \\times 7) = 1$.',
        'Pour la question 3, écrire $ed = 1 + k(p - 1)(q - 1)$ avec $k \\in \\mathbb{N}$, puis démontrer séparément $M^{ed} \\equiv M \\pmod{p}$ (en distinguant $p \\mid M$ et $p \\nmid M$ via Fermat) et $M^{ed} \\equiv M \\pmod{q}$, avant de conclure par Gauss.'
      ],
      solution:
        '**1. Clé privée $d$**\n\n' +
        'Appliquons l’algorithme d’Euclide à $160$ et $7$ :\n' +
        '$$\n' +
        '160 = 22 \\times 7 + 6, \\qquad 7 = 1 \\times 6 + 1.\n' +
        '$$\n' +
        'Donc $\\operatorname{PGCD}(7, 160) = 1$. En remontant :\n' +
        '$$\n' +
        '1 = 7 - 6 = 7 - (160 - 22 \\times 7) = 23 \\times 7 - 160.\n' +
        '$$\n' +
        'Ainsi $7 \\times 23 \\equiv 1 \\pmod{160}$ et $1 \\le 23 \\le 159$, donc la clé privée d’Alice est **$d = 23$**.\n\n' +
        '**2. Chiffrement de $M = 15$**\n\n' +
        'Écrivons l’exposant $7 = 4 + 2 + 1$ et calculons les puissances successives modulo $187$ :\n' +
        '- $15^1 = 15$ ;\n' +
        '- $15^2 = 225 = 187 + 38 \\equiv 38 \\pmod{187}$ ;\n' +
        '- $15^4 \\equiv 38^2 = 1444 = 7 \\times 187 + 135 \\equiv 135 \\equiv -52 \\pmod{187}$.\n\n' +
        'On en déduit :\n' +
        '$$\n' +
        '15^6 = 15^4 \\times 15^2 \\equiv (-52) \\times 38 = -1976 = -11 \\times 187 + 81 \\equiv 81 \\pmod{187},\n' +
        '$$\n' +
        'puis :\n' +
        '$$\n' +
        '15^7 = 15^6 \\times 15 \\equiv 81 \\times 15 = 1215 = 6 \\times 187 + 93 \\equiv 93 \\pmod{187}.\n' +
        '$$\n' +
        'Comme $0 \\le 93 < 187$, le message chiffré est **$C = 93$**.\n\n' +
        '**3. Preuve générale du déchiffrement RSA**\n\n' +
        'Comme $ed \\equiv 1 \\pmod{(p - 1)(q - 1)}$ et $ed \\ge 1$, il existe un entier naturel $k \\in \\mathbb{N}$ tel que :\n' +
        '$$\n' +
        'ed = 1 + k(p - 1)(q - 1).\n' +
        '$$\n' +
        'Montrons que $p$ divise $M^{ed} - M$ :\n' +
        '- **Cas 1 : $p$ divise $M$.** Alors $M \\equiv 0 \\pmod{p}$ et $M^{ed} \\equiv 0 \\pmod{p}$ (car $ed \\ge 1$), donc $M^{ed} \\equiv M \\pmod{p}$.\n' +
        '- **Cas 2 : $p$ ne divise pas $M$.** Comme $p$ est premier, le petit théorème de Fermat donne $M^{p-1} \\equiv 1 \\pmod{p}$. Dès lors :\n' +
        '$$\n' +
        'M^{ed} = M \\cdot M^{k(p-1)(q-1)} = M \\cdot \\left(M^{p-1}\\right)^{k(q-1)} \\equiv M \\cdot 1^{k(q-1)} = M \\pmod{p}.\n' +
        '$$\n' +
        'Dans tous les cas, $p \\mid (M^{ed} - M)$. Par un raisonnement strictement symétrique en échangeant $p$ et $q$, on obtient également $q \\mid (M^{ed} - M)$.\n' +
        'Enfin, $p$ et $q$ étant deux nombres premiers distincts, $\\operatorname{PGCD}(p, q) = 1$ ; par le corollaire du théorème de Gauss, $pq$ divise $M^{ed} - M$, c’est-à-dire :\n' +
        '$$\n' +
        '(M^e)^d = M^{ed} \\equiv M \\pmod{n}.\n' +
        '$$\n\n' +
        '**4. Déchiffrement de $C\' = 2$**\n\n' +
        'On calcule $M\' \\equiv 2^{23} \\pmod{187}$ en écrivant $23 = 16 + 4 + 2 + 1$ :\n' +
        '- $2^1 = 2$, $2^2 = 4$, $2^4 = 16$ ;\n' +
        '- $2^8 = 256 = 187 + 69 \\equiv 69 \\pmod{187}$ ;\n' +
        '- $2^{16} \\equiv 69^2 = 4761 = 25 \\times 187 + 86 \\equiv 86 \\pmod{187}$ (car $25 \\times 187 = 4675$).\n\n' +
        'Par conséquent :\n' +
        '$$\n' +
        '2^{23} = 2^{16} \\times 2^4 \\times 2^2 \\times 2^1 \\equiv 86 \\times 128 \\pmod{187}.\n' +
        '$$\n' +
        'Or $86 \\times 128 = 11008 = 58 \\times 187 + 162$ (en effet, $58 \\times 187 = 10846$ et $11008 - 10846 = 162$).\n' +
        '*(Astuce de calcul plus rapide : $2^7 = 128 \\equiv -59 \\pmod{187}$, donc $86 \\times (-59) = -5074 = -28 \\times 187 + 162$.)*\n' +
        'Le message clair est donc **$M\' = 162$**.',
      agregNote:
        'La sécurité réelle de RSA (clés de 2048 ou 4096 bits) repose sur l’asymétrie algorithmique entre la multiplication de deux grands premiers (quasi instantanée) et la factorisation de $n = pq$ (hors de portée des ordinateurs classiques). La disjonction $p \\mid M$ vs $p \\nmid M$ dans la question 3 est un point de rigueur essentiel souvent négligé !'
    },

    // =========================================================================
    // EXP-7 : Calcul matriciel, systèmes linéaires et puissances de matrices
    // =========================================================================
    {
      id: 'ex-exp-7-1',
      level: 'tle-exp',
      chapterId: 'exp-7',
      title: 'Inverse d’une matrice $2 \\times 2$ et systèmes linéaires',
      difficulty: 2,
      duration: '20 min',
      tags: ['Matrices', 'Inverse', 'Systèmes linéaires'],
      statement:
        'On considère la matrice $A = \\begin{pmatrix} 3 & 2 \\\\ 5 & 4 \\end{pmatrix}$.\n\n' +
        '1. Justifier que $A$ est inversible et déterminer son inverse $A^{-1}$.\n\n' +
        '2. À l’aide de $A^{-1}$, résoudre le système linéaire :\n' +
        '$$\n' +
        '(S) : \\begin{cases} 3x + 2y = 1 \\\\ 5x + 4y = 3 \\end{cases}\n' +
        '$$\n\n' +
        '3. Résoudre l’équation matricielle $AX - 2X = C$, d’inconnue $X = \\begin{pmatrix} x \\\\ y \\end{pmatrix}$, où $C = \\begin{pmatrix} 4 \\\\ 12 \\end{pmatrix}$.',
      hints: [
        'Pour une matrice $2 \\times 2$, $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ est inversible si et seulement si $\\det(A) = ad - bc \\neq 0$, et alors $A^{-1} = \\dfrac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$.',
        'Pour la question 3, ne pas oublier d’introduire la matrice identité $I_2$ lors de la factorisation : $AX - 2X = (A - 2I_2)X$ (et jamais « $A - 2$ » !).'
      ],
      solution:
        '**1. Inversibilité et inverse de $A$**\n\n' +
        'Calculons le déterminant de $A$ :\n' +
        '$$\n' +
        '\\det(A) = 3 \\times 4 - 2 \\times 5 = 12 - 10 = 2 \\neq 0.\n' +
        '$$\n' +
        'La matrice $A$ est donc inversible et son inverse est :\n' +
        '$$\n' +
        'A^{-1} = \\frac{1}{2}\\begin{pmatrix} 4 & -2 \\\\ -5 & 3 \\end{pmatrix} = \\begin{pmatrix} 2 & -1 \\\\ -\\frac{5}{2} & \\frac{3}{2} \\end{pmatrix}.\n' +
        '$$\n' +
        '*(Vérification : $A A^{-1} = \\frac{1}{2}\\begin{pmatrix} 12 - 10 & -6 + 6 \\\\ 20 - 20 & -10 + 12 \\end{pmatrix} = I_2$.)*\n\n' +
        '**2. Résolution matricielle de $(S)$**\n\n' +
        'En posant $X = \\begin{pmatrix} x \\\\ y \\end{pmatrix}$ et $B = \\begin{pmatrix} 1 \\\\ 3 \\end{pmatrix}$, le système $(S)$ s’écrit $AX = B$. Puisque $A$ est inversible :\n' +
        '$$\n' +
        'AX = B \\iff X = A^{-1}B = \\frac{1}{2}\\begin{pmatrix} 4 & -2 \\\\ -5 & 3 \\end{pmatrix}\\begin{pmatrix} 1 \\\\ 3 \\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix} 4 - 6 \\\\ -5 + 9 \\end{pmatrix} = \\begin{pmatrix} -1 \\\\ 2 \\end{pmatrix}.\n' +
        '$$\n' +
        'L’unique solution du système $(S)$ est donc $(x, y) = (-1, 2)$.\n\n' +
        '**3. Résolution de $AX - 2X = C$**\n\n' +
        'Factorisons à droite en utilisant $X = I_2 X$ :\n' +
        '$$\n' +
        'AX - 2X = C \\iff (A - 2I_2)X = C.\n' +
        '$$\n' +
        'Posons $M = A - 2I_2 = \\begin{pmatrix} 3 - 2 & 2 \\\\ 5 & 4 - 2 \\end{pmatrix} = \\begin{pmatrix} 1 & 2 \\\\ 5 & 2 \\end{pmatrix}$.\n' +
        'Son déterminant vaut $\\det(M) = 1 \\times 2 - 2 \\times 5 = -8 \\neq 0$, donc $M$ est inversible d’inverse :\n' +
        '$$\n' +
        'M^{-1} = -\\frac{1}{8}\\begin{pmatrix} 2 & -2 \\\\ -5 & 1 \\end{pmatrix}.\n' +
        '$$\n' +
        'Par conséquent :\n' +
        '$$\n' +
        'X = M^{-1}C = -\\frac{1}{8}\\begin{pmatrix} 2 & -2 \\\\ -5 & 1 \\end{pmatrix}\\begin{pmatrix} 4 \\\\ 12 \\end{pmatrix} = -\\frac{1}{8}\\begin{pmatrix} 8 - 24 \\\\ -20 + 12 \\end{pmatrix} = -\\frac{1}{8}\\begin{pmatrix} -16 \\\\ -8 \\end{pmatrix} = \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}.\n' +
        '$$\n' +
        '*(Vérification : $AX - 2X = \\begin{pmatrix} 8 \\\\ 14 \\end{pmatrix} - \\begin{pmatrix} 4 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ 12 \\end{pmatrix} = C$.)*',
      agregNote:
        'L’erreur la plus sanctionnée en calcul matriciel consiste à écrire $(A - 2)X$ au lieu de $(A - 2I_2)X$ : on ne soustrait jamais un scalaire à une matrice ! De même, pensez toujours à vérifier la non-commutativité : pour isoler $X$ dans $AX = B$, on multiplie **à gauche** par $A^{-1}$.'
    },
    {
      id: 'ex-exp-7-2',
      level: 'tle-exp',
      chapterId: 'exp-7',
      title: 'Décomposition $A = 2I_3 + N$, matrice nilpotente et binôme de Newton',
      difficulty: 3,
      duration: '25 min',
      tags: ['Matrices', 'Matrice nilpotente', 'Binôme de Newton'],
      statement:
        'On considère les matrices carrées d’ordre $3$ :\n' +
        '$$\n' +
        'A = \\begin{pmatrix} 2 & 1 & 0 \\\\ 0 & 2 & 1 \\\\ 0 & 0 & 2 \\end{pmatrix} \\qquad \\text{et} \\qquad N = A - 2I_3 = \\begin{pmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 0 \\end{pmatrix}.\n' +
        '$$\n' +
        '1. Calculer $N^2$ et $N^3$. Que vaut $N^k$ pour tout entier $k \\ge 3$ ?\n\n' +
        '2. Justifier rigoureusement que l’on peut appliquer la formule du binôme de Newton à $(2I_3 + N)^n$, et en déduire l’expression explicite de $A^n$ pour tout entier $n \\ge 2$ (puis vérifier qu’elle reste valable pour $n = 0$ et $n = 1$).\n\n' +
        '3. Montrer que $A$ est inversible en calculant le produit $(2I_3 + N)\\left(\\dfrac{1}{2}I_3 - \\dfrac{1}{4}N + \\dfrac{1}{8}N^2\\right)$, puis écrire explicitement $A^{-1}$.',
      hints: [
        'La formule du binôme de Newton $(B + C)^n = \\sum_{k=0}^n \\binom{n}{k} B^{n-k} C^k$ n’est valable pour deux matrices que si elles **commutent** ($BC = CB$).',
        'Puisque $N^k = O_3$ dès que $k \\ge 3$, la somme du binôme se tronque aux trois premiers termes ($k = 0, 1, 2$) !'
      ],
      solution:
        '**1. Puissances de la matrice nilpotente $N$**\n\n' +
        'Calculons directement :\n' +
        '$$\n' +
        'N^2 = \\begin{pmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 0 \\end{pmatrix}\\begin{pmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 0 \\end{pmatrix} = \\begin{pmatrix} 0 & 0 & 1 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix},\n' +
        '$$\n' +
        '$$\n' +
        'N^3 = N^2 \\cdot N = \\begin{pmatrix} 0 & 0 & 1 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix}\\begin{pmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 0 \\end{pmatrix} = \\begin{pmatrix} 0 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix} = O_3.\n' +
        '$$\n' +
        'Par récurrence immédiate, pour tout entier $k \\ge 3$, $N^k = N^{k-3} N^3 = O_3$ (on dit que $N$ est *nilpotente d’indice $3$*).\n\n' +
        '**2. Calcul de $A^n$ par le binôme de Newton**\n\n' +
        'Les matrices $2I_3$ et $N$ **commutent** : en effet $(2I_3)N = 2N = N(2I_3)$. On peut donc appliquer la formule du binôme de Newton matriciel pour tout $n \\ge 2$ :\n' +
        '$$\n' +
        'A^n = (2I_3 + N)^n = \\sum_{k=0}^{n} \\binom{n}{k} (2I_3)^{n-k} N^k.\n' +
        '$$\n' +
        'Comme $N^k = O_3$ pour tout $k \\ge 3$, seuls les termes $k = 0, 1, 2$ subsistent :\n' +
        '$$\n' +
        'A^n = 2^n I_3 + n \\cdot 2^{n-1} N + \\frac{n(n - 1)}{2} 2^{n-2} N^2 = \\begin{pmatrix} 2^n & n 2^{n-1} & n(n-1) 2^{n-3} \\\\ 0 & 2^n & n 2^{n-1} \\\\ 0 & 0 & 2^n \\end{pmatrix}.\n' +
        '$$\n' +
        'Vérification pour $n = 0$ et $n = 1$ : pour $n = 0$, la formule donne $\\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix} = I_3 = A^0$ ; pour $n = 1$, elle donne $\\begin{pmatrix} 2 & 1 & 0 \\\\ 0 & 2 & 1 \\\\ 0 & 0 & 2 \\end{pmatrix} = A^1$. Elle est donc valable pour tout $n \\in \\mathbb{N}$.\n\n' +
        '**3. Calcul de $A^{-1}$**\n\n' +
        'Développons le produit (sachant que $N^3 = O_3$) :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '(2I_3 + N)\\left(\\frac{1}{2}I_3 - \\frac{1}{4}N + \\frac{1}{8}N^2\\right) &= I_3 - \\frac{1}{2}N + \\frac{1}{4}N^2 + \\frac{1}{2}N - \\frac{1}{4}N^2 + \\frac{1}{8}N^3 \\\\\n' +
        '&= I_3 + \\frac{1}{8}O_3 = I_3.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Comme $A$ est une matrice carrée, l’existence d’une matrice $B$ telle que $AB = I_3$ prouve que $A$ est inversible d’inverse $A^{-1} = B$ :\n' +
        '$$\n' +
        'A^{-1} = \\frac{1}{2}I_3 - \\frac{1}{4}N + \\frac{1}{8}N^2 = \\begin{pmatrix} \\frac{1}{2} & -\\frac{1}{4} & \\frac{1}{8} \\\\ 0 & \\frac{1}{2} & -\\frac{1}{4} \\\\ 0 & 0 & \\frac{1}{2} \\end{pmatrix}.\n' +
        '$$',
      agregNote:
        'L’astuce de la question 3 est la série géométrique tronquée : $(I_3 + M)^{-1} = I_3 - M + M^2$ dès que $M^3 = O_3$ (ici $M = \\frac{1}{2}N$). C’est une méthode fondamentale en algèbre linéaire de CPGE (réduction de Jordan et blocs de Jordan non diagonalisables).'
    },
    {
      id: 'ex-exp-7-3',
      level: 'tle-exp',
      chapterId: 'exp-7',
      title: 'Puissances de matrices : polynôme annulateur et diagonalisation (Passerelle MPSI)',
      difficulty: 4,
      duration: '40 min',
      tags: ['Polynôme annulateur', 'Diagonalisation', 'Suites couplées', 'Passerelle MPSI'],
      statement:
        'On considère la matrice $A = \\begin{pmatrix} 4 & -2 \\\\ 3 & -1 \\end{pmatrix}$.\n\n' +
        '1. **Méthode 1 (Polynôme annulateur et division euclidienne) :**\n' +
        'a) Vérifier que $A^2 - 3A + 2I_2 = O_2$.\n' +
        'b) Pour tout $n \\in \\mathbb{N}$, on admet que le reste de la division euclidienne du polynôme $X^n$ par $P(X) = X^2 - 3X + 2 = (X - 1)(X - 2)$ est de la forme $a_n X + b_n$ : il existe un polynôme $Q_n(X)$ tel que $X^n = (X - 1)(X - 2)Q_n(X) + a_n X + b_n$. Déterminer $a_n$ et $b_n$ en évaluant en $X = 1$ et $X = 2$.\n' +
        'c) Démontrer par récurrence que $A^n = a_n A + b_n I_2$ pour tout $n \\in \\mathbb{N}$, et en déduire l’expression explicite des coefficients de $A^n$.\n\n' +
        '2. **Méthode 2 (Diagonalisation $A = PDP^{-1}$) :**\n' +
        'On pose $P = \\begin{pmatrix} 2 & 1 \\\\ 3 & 1 \\end{pmatrix}$. Calculer $P^{-1}$ et $D = P^{-1}AP$, puis retrouver l’expression de $A^n = P D^n P^{-1}$.\n\n' +
        '3. **Application aux suites couplées :** déterminer les termes généraux des suites $(u_n)$ et $(v_n)$ définies par $u_0 = 1$, $v_0 = 2$ et, pour tout $n \\in \\mathbb{N}$, $\\begin{cases} u_{n+1} = 4u_n - 2v_n \\\\ v_{n+1} = 3u_n - v_n \\end{cases}$.',
      hints: [
        'En évaluant $X^n = (X - 1)(X - 2)Q_n(X) + a_n X + b_n$ en $X = 1$ et $X = 2$, on obtient immédiatement le système $a_n + b_n = 1$ et $2a_n + b_n = 2^n$.',
        'Pour l’hérédité de $A^n = a_n A + b_n I_2$, multiplier par $A$ et remplacer $A^2$ par $3A - 2I_2$ !'
      ],
      solution:
        '**1. Méthode par polynôme annulateur**\n\n' +
        'a) Calculons $A^2$ :\n' +
        '$$\n' +
        'A^2 = \\begin{pmatrix} 4 & -2 \\\\ 3 & -1 \\end{pmatrix}\\begin{pmatrix} 4 & -2 \\\\ 3 & -1 \\end{pmatrix} = \\begin{pmatrix} 16 - 6 & -8 + 2 \\\\ 12 - 3 & -6 + 1 \\end{pmatrix} = \\begin{pmatrix} 10 & -6 \\\\ 9 & -5 \\end{pmatrix}.\n' +
        '$$\n' +
        'D’autre part :\n' +
        '$$\n' +
        '3A - 2I_2 = \\begin{pmatrix} 12 & -6 \\\\ 9 & -3 \\end{pmatrix} - \\begin{pmatrix} 2 & 0 \\\\ 0 & 2 \\end{pmatrix} = \\begin{pmatrix} 10 & -6 \\\\ 9 & -5 \\end{pmatrix} = A^2.\n' +
        '$$\n' +
        'On a donc bien $A^2 - 3A + 2I_2 = O_2$.\n\n' +
        'b) En évaluant l’identité $X^n = (X - 1)(X - 2)Q_n(X) + a_n X + b_n$ en $X = 1$ puis en $X = 2$, on obtient :\n' +
        '$$\n' +
        '\\begin{cases} a_n + b_n = 1 \\\\ 2a_n + b_n = 2^n \\end{cases} \\iff \\begin{cases} a_n = 2^n - 1 \\\\ b_n = 2 - 2^n \\end{cases}\n' +
        '$$\n\n' +
        'c) Démontrons par récurrence la propriété $\\mathcal{P}(n)$ : « $A^n = (2^n - 1)A + (2 - 2^n)I_2$ ».\n' +
        '- *Initialisation ($n = 0$) :* $(2^0 - 1)A + (2 - 2^0)I_2 = 0 \\cdot A + I_2 = I_2 = A^0$. Vrai.\n' +
        '- *Hérédité :* supposons $\\mathcal{P}(n)$ vraie pour un rang $n \\in \\mathbb{N}$. Alors :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'A^{n+1} &= A \\cdot A^n = (2^n - 1)A^2 + (2 - 2^n)A \\\\\n' +
        '&= (2^n - 1)(3A - 2I_2) + (2 - 2^n)A \\\\\n' +
        '&= (3 \\cdot 2^n - 3 + 2 - 2^n)A + (-2 \\cdot 2^n + 2)I_2 \\\\\n' +
        '&= (2^{n+1} - 1)A + (2 - 2^{n+1})I_2.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Donc $\\mathcal{P}(n + 1)$ est vraie. Par récurrence, $\\mathcal{P}(n)$ est vraie pour tout $n \\in \\mathbb{N}$.\n' +
        'En explicitant les coefficients :\n' +
        '$$\n' +
        'A^n = (2^n - 1)\\begin{pmatrix} 4 & -2 \\\\ 3 & -1 \\end{pmatrix} + (2 - 2^n)\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 3 \\cdot 2^n - 2 & 2 - 2^{n+1} \\\\ 3 \\cdot 2^n - 3 & 3 - 2^{n+1} \\end{pmatrix}.\n' +
        '$$\n\n' +
        '**2. Méthode par diagonalisation**\n\n' +
        'On a $\\det(P) = 2 \\times 1 - 1 \\times 3 = -1 \\neq 0$, donc :\n' +
        '$$\n' +
        'P^{-1} = -\\begin{pmatrix} 1 & -1 \\\\ -3 & 2 \\end{pmatrix} = \\begin{pmatrix} -1 & 1 \\\\ 3 & -2 \\end{pmatrix}.\n' +
        '$$\n' +
        'Calculons $D = P^{-1}AP$ :\n' +
        '$$\n' +
        'AP = \\begin{pmatrix} 4 & -2 \\\\ 3 & -1 \\end{pmatrix}\\begin{pmatrix} 2 & 1 \\\\ 3 & 1 \\end{pmatrix} = \\begin{pmatrix} 2 & 2 \\\\ 3 & 2 \\end{pmatrix}, \\qquad D = P^{-1}(AP) = \\begin{pmatrix} -1 & 1 \\\\ 3 & -2 \\end{pmatrix}\\begin{pmatrix} 2 & 2 \\\\ 3 & 2 \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 2 \\end{pmatrix}.\n' +
        '$$\n' +
        'Comme $A = PDP^{-1}$, une récurrence immédiate assure $A^n = P D^n P^{-1}$ pour tout $n \\in \\mathbb{N}$ :\n' +
        '$$\n' +
        'A^n = \\begin{pmatrix} 2 & 1 \\\\ 3 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 0 \\\\ 0 & 2^n \\end{pmatrix}\\begin{pmatrix} -1 & 1 \\\\ 3 & -2 \\end{pmatrix} = \\begin{pmatrix} 2 & 2^n \\\\ 3 & 2^n \\end{pmatrix}\\begin{pmatrix} -1 & 1 \\\\ 3 & -2 \\end{pmatrix} = \\begin{pmatrix} 3 \\cdot 2^n - 2 & 2 - 2^{n+1} \\\\ 3 \\cdot 2^n - 3 & 3 - 2^{n+1} \\end{pmatrix}.\n' +
        '$$\n' +
        'On retrouve exactement le même résultat !\n\n' +
        '**3. Suites couplées**\n\n' +
        'En posant $U_n = \\begin{pmatrix} u_n \\\\ v_n \\end{pmatrix}$, la relation de récurrence s’écrit $U_{n+1} = A U_n$, d’où $U_n = A^n U_0$ :\n' +
        '$$\n' +
        '\\begin{pmatrix} u_n \\\\ v_n \\end{pmatrix} = \\begin{pmatrix} 3 \\cdot 2^n - 2 & 2 - 2^{n+1} \\\\ 3 \\cdot 2^n - 3 & 3 - 2^{n+1} \\end{pmatrix}\\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 3 \\cdot 2^n - 2 + 4 - 4 \\cdot 2^n \\\\ 3 \\cdot 2^n - 3 + 6 - 4 \\cdot 2^n \\end{pmatrix} = \\begin{pmatrix} 2 - 2^n \\\\ 3 - 2^n \\end{pmatrix}.\n' +
        '$$\n' +
        '*(Vérification : $u_0 = 1$, $v_0 = 2$ ; $u_1 = 0 = 4(1) - 2(2)$ et $v_1 = 1 = 3(1) - 2$.)*',
      agregNote:
        'La méthode du polynôme annulateur est un joyau de l’algèbre linéaire : elle ne nécessite même pas de calculer les vecteurs propres ni d’inverser une matrice de passage ! Notez que pour toute matrice $2 \\times 2$, le théorème de Cayley-Hamilton garantit que $A^2 - \\operatorname{tr}(A)A + \\det(A)I_2 = O_2$ : ici $\\operatorname{tr}(A) = 3$ et $\\det(A) = 2$.'
    },

    // =========================================================================
    // EXP-8 : Théorie des graphes et matrice d'adjacence
    // =========================================================================
    {
      id: 'ex-exp-8-1',
      level: 'tle-exp',
      chapterId: 'exp-8',
      title: 'Degrés, matrice d’adjacence et théorème d’Euler',
      difficulty: 2,
      duration: '20 min',
      tags: ['Graphes', 'Degrés', 'Chaîne eulérienne'],
      statement:
        'Un réseau local reliant cinq serveurs $A, B, C, D, E$ est modélisé par le graphe non orienté $G$ dont l’ensemble des arêtes est :\n' +
        '$$\n' +
        '\\{AB,\\; AC,\\; BC,\\; BD,\\; CD,\\; CE,\\; DE\\}.\n' +
        '$$\n' +
        '1. Dresser le tableau des degrés des sommets et vérifier le lemme des poignées de main.\n\n' +
        '2. Écrire la matrice d’adjacence $M$ du graphe $G$ (sommets ordonnés alphabétiquement de $A$ à $E$) et calculer les coefficients $(M^2)_{1,4}$ et $(M^2)_{3,3}$. Interpréter ces deux nombres.\n\n' +
        '3. Un technicien peut-il inspecter chaque câble exactement une fois en un seul parcours continu ? Peut-il revenir à son point de départ ? Justifier à l’aide du théorème d’Euler et exhiber un parcours valide s’il existe.',
      hints: [
        'Dans un graphe non orienté simple, le coefficient $(M^2)_{i,j}$ compte le nombre de chaînes de longueur $2$ entre le sommet $i$ et le sommet $j$ ; en particulier $(M^2)_{i,i}$ égale le degré du sommet $i$.',
        'Rappeler le théorème d’Euler pour un graphe **connexe** : cycle eulérien $\\iff$ $0$ sommet de degré impair ; chaîne eulérienne non fermée $\\iff$ exactement $2$ sommets de degré impair (qui sont alors obligatoirement les extrémités).'
      ],
      solution:
        '**1. Tableau des degrés et lemme des poignées de main**\n\n' +
        'En comptant les arêtes incidentes à chaque sommet :\n' +
        '- $d(A) = 2$ (voisins $B, C$) ;\n' +
        '- $d(B) = 3$ (voisins $A, C, D$) ;\n' +
        '- $d(C) = 4$ (voisins $A, B, D, E$) ;\n' +
        '- $d(D) = 3$ (voisins $B, C, E$) ;\n' +
        '- $d(E) = 2$ (voisins $C, D$).\n\n' +
        'La somme des degrés vaut $2 + 3 + 4 + 3 + 2 = 14$, ce qui est bien égal au double du nombre d’arêtes ($2 \\times 7 = 14$).\n\n' +
        '**2. Matrice d’adjacence et chaînes de longueur $2$**\n\n' +
        'Dans l’ordre $(A, B, C, D, E)$, la matrice d’adjacence symétrique est :\n' +
        '$$\n' +
        'M = \\begin{pmatrix} 0 & 1 & 1 & 0 & 0 \\\\ 1 & 0 & 1 & 1 & 0 \\\\ 1 & 1 & 0 & 1 & 1 \\\\ 0 & 1 & 1 & 0 & 1 \\\\ 0 & 0 & 1 & 1 & 0 \\end{pmatrix}.\n' +
        '$$\n' +
        '- Le coefficient $(M^2)_{1,4}$ est le produit scalaire de la ligne $1$ par la colonne $4$ :\n' +
        '$$\n' +
        '(M^2)_{1,4} = 0\\times 0 + 1\\times 1 + 1\\times 1 + 0\\times 0 + 0\\times 1 = 2.\n' +
        '$$\n' +
        'Il existe donc **$2$ chaînes de longueur $2$** reliant $A$ à $D$ : $A - B - D$ et $A - C - D$.\n' +
        '- Le coefficient $(M^2)_{3,3}$ vaut :\n' +
        '$$\n' +
        '(M^2)_{3,3} = 1^2 + 1^2 + 0^2 + 1^2 + 1^2 = 4.\n' +
        '$$\n' +
        'Il existe **$4$ chaînes fermées de longueur $2$** de $C$ à $C$ (aller-retour vers chacun des $4$ voisins de $C$ : on retrouve bien $d(C) = 4$).\n\n' +
        '**3. Existence d’une chaîne eulérienne**\n\n' +
        'Le graphe $G$ est **connexe** (par exemple $A - B - C - D - E$ passe par tous les sommets) et possède exactement **deux sommets de degré impair**, à savoir $B$ (degré $3$) et $D$ (degré $3$).\n' +
        'D’après le **théorème d’Euler** :\n' +
        '- Il n’existe pas de cycle eulérien : le technicien ne peut pas parcourir chaque câble une seule fois en revenant à son point de départ.\n' +
        '- Il existe en revanche une **chaîne eulérienne** reliant obligatoirement $B$ et $D$ (dans un sens ou dans l’autre).\n\n' +
        'Exemple de parcours valide de longueur $7$ (empruntant les $7$ arêtes) :\n' +
        '$$\n' +
        'B - A - C - B - D - C - E - D.\n' +
        '$$',
      agregNote:
        'Ne jamais omettre de mentionner l’hypothèse de **connexité** avant d’appliquer le théorème d’Euler : un graphe formé de deux triangles disjoints a tous ses sommets de degré pair ($2$), mais ne possède évidemment aucun cycle eulérien !'
    },
    {
      id: 'ex-exp-8-2',
      level: 'tle-exp',
      chapterId: 'exp-8',
      title: 'Graphe orienté, chemins de longueur 3 et trace de $M^3$',
      difficulty: 3,
      duration: '25 min',
      tags: ['Graphes orientés', 'Matrice d’adjacence', 'Chemins'],
      statement:
        'Un mini-site web comporte $4$ pages $P_1, P_2, P_3, P_4$. Les liens hypertextes orientés sont les suivants :\n' +
        '- $P_1$ pointe vers $P_2$ et $P_3$ ;\n' +
        '- $P_2$ pointe vers $P_3$ et $P_4$ ;\n' +
        '- $P_3$ pointe vers $P_1$ et $P_4$ ;\n' +
        '- $P_4$ pointe uniquement vers $P_2$.\n\n' +
        '1. Écrire la matrice d’adjacence $M$ de ce graphe orienté.\n\n' +
        '2. Calculer $M^2$ puis $M^3$.\n\n' +
        '3. Combien existe-t-il de chemins orientés de longueur $3$ allant de $P_1$ à $P_2$ ? Les lister tous pour vérifier.\n\n' +
        '4. Calculer la trace $\\operatorname{tr}(M^3)$ (somme des coefficients diagonaux de $M^3$) et en déduire le nombre de circuits orientés élémentaires de longueur $3$ dans ce graphe.',
      hints: [
        'Pour un graphe orienté, le coefficient $M_{i,j}$ vaut $1$ s’il existe un arc de $P_i$ vers $P_j$, et $0$ sinon.',
        'Chaque circuit élémentaire de longueur $3$ (triangle orienté $P_a \\to P_b \\to P_c \\to P_a$) est compté $3$ fois dans $\\operatorname{tr}(M^3)$, une fois pour chacun de ses trois sommets de départ !'
      ],
      solution:
        '**1. Matrice d’adjacence $M$**\n\n' +
        'En plaçant $M_{i,j} = 1$ lorsqu’il existe un arc $P_i \\to P_j$ :\n' +
        '$$\n' +
        'M = \\begin{pmatrix} 0 & 1 & 1 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 1 & 0 & 0 & 1 \\\\ 0 & 1 & 0 & 0 \\end{pmatrix}.\n' +
        '$$\n\n' +
        '**2. Calculs de $M^2$ et $M^3$**\n\n' +
        '$$\n' +
        'M^2 = \\begin{pmatrix} 0 & 1 & 1 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 1 & 0 & 0 & 1 \\\\ 0 & 1 & 0 & 0 \\end{pmatrix}\\begin{pmatrix} 0 & 1 & 1 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 1 & 0 & 0 & 1 \\\\ 0 & 1 & 0 & 0 \\end{pmatrix} = \\begin{pmatrix} 1 & 0 & 1 & 2 \\\\ 1 & 1 & 0 & 1 \\\\ 0 & 2 & 1 & 0 \\\\ 0 & 0 & 1 & 1 \\end{pmatrix}.\n' +
        '$$\n' +
        'Puis :\n' +
        '$$\n' +
        'M^3 = M^2 M = \\begin{pmatrix} 1 & 0 & 1 & 2 \\\\ 1 & 1 & 0 & 1 \\\\ 0 & 2 & 1 & 0 \\\\ 0 & 0 & 1 & 1 \\end{pmatrix}\\begin{pmatrix} 0 & 1 & 1 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 1 & 0 & 0 & 1 \\\\ 0 & 1 & 0 & 0 \\end{pmatrix} = \\begin{pmatrix} 1 & 3 & 1 & 1 \\\\ 0 & 2 & 2 & 1 \\\\ 1 & 0 & 2 & 3 \\\\ 1 & 1 & 0 & 1 \\end{pmatrix}.\n' +
        '$$\n\n' +
        '**3. Chemins de longueur $3$ de $P_1$ à $P_2$**\n\n' +
        'Le nombre de chemins orientés de longueur $3$ de $P_1$ à $P_2$ est le coefficient $(M^3)_{1,2} = 3$.\n' +
        'Listons-les explicitement en explorant les successeurs de $P_1$ :\n' +
        '- $P_1 \\to P_2 \\to P_4 \\to P_2$ ;\n' +
        '- $P_1 \\to P_3 \\to P_1 \\to P_2$ ;\n' +
        '- $P_1 \\to P_3 \\to P_4 \\to P_2$.\n' +
        'On retrouve bien exactement $3$ chemins distincts.\n\n' +
        '**4. Trace de $M^3$ et circuits de longueur $3$**\n\n' +
        'La trace de $M^3$ vaut :\n' +
        '$$\n' +
        '\\operatorname{tr}(M^3) = (M^3)_{1,1} + (M^3)_{2,2} + (M^3)_{3,3} + (M^3)_{4,4} = 1 + 2 + 2 + 1 = 6.\n' +
        '$$\n' +
        'Or, le graphe étant sans boucle ($M_{i,i} = 0$), tout chemin fermé de longueur $3$ de $P_i$ à $P_i$ passe nécessairement par trois sommets deux à deux distincts (car $P_i \\to P_j \\to P_k \\to P_i$ impose $j \\neq i$, $k \\neq j$, $k \\neq i$).\n' +
        'Chaque circuit élémentaire de longueur $3$ possède $3$ points de départ possibles, donc le nombre de circuits orientés distincts de longueur $3$ est $\\dfrac{\\operatorname{tr}(M^3)}{3} = \\dfrac{6}{3} = 2$.\n' +
        'Ce sont effectivement : $P_1 \\to P_2 \\to P_3 \\to P_1$ et $P_2 \\to P_3 \\to P_4 \\to P_2$.',
      agregNote:
        'Dans un graphe non orienté simple, la même formule donne le nombre de triangles : $\\frac{1}{6}\\operatorname{tr}(M^3)$ (on divise par $6 = 3 \\times 2$ car chaque triangle a $3$ sommets de départ et $2$ sens de parcours). C’est un outil standard en analyse de réseaux sociaux (coefficient de clustering).'
    },
    {
      id: 'ex-exp-8-3',
      level: 'tle-exp',
      chapterId: 'exp-8',
      title: 'Nombre exact de chemins de longueur $n$ dans le graphe complet $K_m$ (Passerelle MPSI)',
      difficulty: 4,
      duration: '40 min',
      tags: ['Graphe complet', 'Nombre de chemins', 'Binôme', 'Passerelle MPSI'],
      statement:
        'Soit $m \\ge 2$ un entier. On considère le **graphe complet $K_m$** à $m$ sommets, dans lequel toute paire de sommets distincts est reliée par une arête (et sans boucle). Sa matrice d’adjacence est $A = J_m - I_m$, où $J_m$ désigne la matrice carrée d’ordre $m$ dont tous les coefficients valent $1$.\n\n' +
        '1. Calculer $J_m^2$, puis démontrer par récurrence que $J_m^k = m^{k-1} J_m$ pour tout entier $k \\ge 1$.\n\n' +
        '2. En appliquant la formule du binôme de Newton à $A = J_m - I_m$ (en justifiant son utilisation), démontrer que pour tout entier $n \\ge 1$ :\n' +
        '$$\n' +
        'A^n = \\frac{(m - 1)^n - (-1)^n}{m} J_m + (-1)^n I_m.\n' +
        '$$\n\n' +
        '3. En déduire le nombre $d_n$ de chemins fermés de longueur $n$ reliant un sommet $i$ à lui-même, et le nombre $c_n$ de chemins de longueur $n$ reliant deux sommets distincts $i$ et $j$.\n\n' +
        '4. Application numérique : dans le graphe complet $K_4$, combien existe-t-il de chemins de longueur $5$ reliant deux sommets distincts ? de longueur $6$ revenant au sommet de départ ?\n\n' +
        '5. Montrer que dans $K_m$ ($m \\ge 3$), la proportion de chemins de longueur $n$ issus d’un sommet $i$ qui reviennent en $i$ tend vers $\\dfrac{1}{m}$ lorsque $n \\to +\\infty$.',
      hints: [
        'Pour la question 2, écrire $(J_m - I_m)^n = (-1)^n I_m + \\sum_{k=1}^{n} \\binom{n}{k} (-1)^{n-k} J_m^k$, remplacer $J_m^k$ par $m^{k-1} J_m$, puis factoriser par $\\dfrac{1}{m}$ pour reconnaître le développement de $(m - 1)^n$ !',
        'Pour la question 5, le nombre total de chemins de longueur $n$ issus d’un sommet donné dans $K_m$ vaut $(m - 1)^n$ (à chaque étape, $m - 1$ voisins possibles).'
      ],
      solution:
        '**1. Puissances de $J_m$**\n\n' +
        'Pour tous $i, j \\in \\{1, \\dots, m\\}$, le coefficient $(J_m^2)_{i,j}$ vaut $\\sum_{r=1}^{m} 1 \\times 1 = m$, donc $J_m^2 = m J_m$.\n' +
        'Démontrons par récurrence que $J_m^k = m^{k-1} J_m$ pour tout $k \\ge 1$ :\n' +
        '- *Initialisation ($k = 1$) :* $m^0 J_m = J_m = J_m^1$. Vrai.\n' +
        '- *Hérédité :* si $J_m^k = m^{k-1} J_m$, alors $J_m^{k+1} = J_m^k J_m = m^{k-1} J_m^2 = m^{k-1}(m J_m) = m^k J_m$. Vrai.\n' +
        'La formule est donc démontrée pour tout $k \\ge 1$.\n\n' +
        '**2. Formule explicite de $A^n$**\n\n' +
        'Les matrices $J_m$ et $-I_m$ commutent (car $I_m$ commute avec toute matrice carrée d’ordre $m$). Pour tout $n \\ge 1$, la formule du binôme de Newton s’applique :\n' +
        '$$\n' +
        'A^n = (J_m - I_m)^n = (-1)^n I_m + \\sum_{k=1}^{n} \\binom{n}{k} (-1)^{n-k} J_m^k.\n' +
        '$$\n' +
        'En remplaçant $J_m^k$ par $m^{k-1} J_m = \\dfrac{1}{m} m^k J_m$ pour chaque $k \\ge 1$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'A^n &= (-1)^n I_m + \\frac{1}{m}\\left(\\sum_{k=1}^{n} \\binom{n}{k} m^k (-1)^{n-k}\\right) J_m \\\\\n' +
        '&= (-1)^n I_m + \\frac{1}{m}\\left((m - 1)^n - (-1)^n\\right) J_m,\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'car $\\displaystyle\\sum_{k=0}^{n} \\binom{n}{k} m^k (-1)^{n-k} = (m - 1)^n$ et le terme $k = 0$ vaut $(-1)^n$.\n\n' +
        '**3. Nombre de chemins de longueur $n$**\n\n' +
        '- Sur la diagonale ($i = j$), $(J_m)_{i,i} = 1$ et $(I_m)_{i,i} = 1$, d’où :\n' +
        '$$\n' +
        'd_n = (A^n)_{i,i} = \\frac{(m - 1)^n - (-1)^n}{m} + (-1)^n = \\frac{(m - 1)^n + (m - 1)(-1)^n}{m}.\n' +
        '$$\n' +
        '- Hors diagonale ($i \\neq j$), $(J_m)_{i,j} = 1$ et $(I_m)_{i,j} = 0$, d’où :\n' +
        '$$\n' +
        'c_n = (A^n)_{i,j} = \\frac{(m - 1)^n - (-1)^n}{m}.\n' +
        '$$\n' +
        '*(Garde-fou pour $n = 1$ : $d_1 = 0$ et $c_1 = 1$ ; pour $n = 2$ : $d_2 = m - 1$ et $c_2 = m - 2$.)*\n\n' +
        '**4. Application à $K_4$ ($m = 4$)**\n\n' +
        '- Pour $n = 5$ entre deux sommets distincts :\n' +
        '$$\n' +
        'c_5 = \\frac{3^5 - (-1)^5}{4} = \\frac{243 + 1}{4} = \\frac{244}{4} = 61.\n' +
        '$$\n' +
        '- Pour $n = 6$ revenant au sommet de départ :\n' +
        '$$\n' +
        'd_6 = \\frac{3^6 + 3(-1)^6}{4} = \\frac{729 + 3}{4} = \\frac{732}{4} = 183.\n' +
        '$$\n\n' +
        '**5. Comportement asymptotique ($m \\ge 3$)**\n\n' +
        'Depuis un sommet $i$, il y a $(m - 1)$ choix à chaque étape, soit $(m - 1)^n$ chemins de longueur $n$ au total (on vérifie bien que $d_n + (m - 1)c_n = (m - 1)^n$). La proportion cherchée vaut :\n' +
        '$$\n' +
        '\\frac{d_n}{(m - 1)^n} = \\frac{1}{m} + \\frac{m - 1}{m}\\left(\\frac{-1}{m - 1}\\right)^n.\n' +
        '$$\n' +
        'Or, pour $m \\ge 3$, $\\left|\\dfrac{-1}{m - 1}\\right| = \\dfrac{1}{m - 1} \\le \\dfrac{1}{2} < 1$, donc $\\left(\\dfrac{-1}{m - 1}\\right)^n \\xrightarrow[n \\to +\\infty]{} 0$. La proportion tend donc vers $\\dfrac{1}{m}$ (équidistribution asymptotique sur les $m$ sommets !).',
      agregNote:
        'Observez pourquoi $m = 2$ est exclu de la question 5 : dans $K_2$ (une seule arête), une marche aléatoire oscille périodiquement entre les deux sommets, donc $d_n / 1^n$ alterne entre $0$ et $1$ sans converger ! Ce phénomène d’apériodicité fait le pont direct avec le chapitre suivant sur les chaînes de Markov.'
    },

    // =========================================================================
    // EXP-9 : Chaînes de Markov
    // =========================================================================
    {
      id: 'ex-exp-9-1',
      level: 'tle-exp',
      chapterId: 'exp-9',
      title: 'Chaîne de Markov à 2 états et convergence vers l’état stationnaire',
      difficulty: 2,
      duration: '20 min',
      tags: ['Chaînes de Markov', 'Matrice de transition', 'État stationnaire'],
      statement:
        'On étudie la fidélité des utilisateurs d’une plateforme de streaming (état $A$ : abonné, état $B$ : non abonné). Chaque mois :\n' +
        '- $80\\,\\%$ des abonnés renouvellent leur abonnement et $20\\,\\%$ le résilient ;\n' +
        '- $30\\,\\%$ des non-abonnés souscrivent un abonnement et $70\\,\\%$ restent non abonnés.\n' +
        'À l’instant initial ($n = 0$), la répartition est $\\pi_0 = \\begin{pmatrix} 0{,}5 & 0{,}5 \\end{pmatrix}$.\n\n' +
        '1. Écrire la matrice de transition $P$ de cette chaîne de Markov et vérifier qu’elle est stochastique.\n\n' +
        '2. Calculer $\\pi_1$ et $\\pi_2$ (répartitions au bout d’un mois et de deux mois).\n\n' +
        '3. Déterminer l’unique distribution invariante $\\pi = \\begin{pmatrix} x & y \\end{pmatrix}$ vérifiant $\\pi P = \\pi$.\n\n' +
        '4. On note $\\pi_n = \\begin{pmatrix} a_n & b_n \\end{pmatrix}$ la distribution au mois $n$. Montrer que $a_{n+1} = 0{,}5 a_n + 0{,}3$, exprimer $a_n$ en fonction de $n$ et déterminer sa limite.',
      hints: [
        'Chaque ligne de la matrice de transition $P$ donne les probabilités de transition depuis un état donné : la somme des coefficients de chaque ligne doit valoir $1$.',
        'Pour la question 4, utiliser $b_n = 1 - a_n$ dans $\\pi_{n+1} = \\pi_n P$, puis poser la suite auxiliaire $u_n = a_n - 0{,}6$.'
      ],
      solution:
        '**1. Matrice de transition**\n\n' +
        'Dans l’ordre des états $(A, B)$, la matrice de transition vaut :\n' +
        '$$\n' +
        'P = \\begin{pmatrix} 0{,}8 & 0{,}2 \\\\ 0{,}3 & 0{,}7 \\end{pmatrix}.\n' +
        '$$\n' +
        'Tous ses coefficients sont dans $[0, 1]$ et chaque ligne a pour somme $1$ ($0{,}8 + 0{,}2 = 1$ et $0{,}3 + 0{,}7 = 1$) : $P$ est bien stochastique.\n\n' +
        '**2. Calculs de $\\pi_1$ et $\\pi_2$**\n\n' +
        '$$\n' +
        '\\pi_1 = \\pi_0 P = \\begin{pmatrix} 0{,}5 & 0{,}5 \\end{pmatrix}\\begin{pmatrix} 0{,}8 & 0{,}2 \\\\ 0{,}3 & 0{,}7 \\end{pmatrix} = \\begin{pmatrix} 0{,}55 & 0{,}45 \\end{pmatrix}.\n' +
        '$$\n' +
        '$$\n' +
        '\\pi_2 = \\pi_1 P = \\begin{pmatrix} 0{,}55 & 0{,}45 \\end{pmatrix}\\begin{pmatrix} 0{,}8 & 0{,}2 \\\\ 0{,}3 & 0{,}7 \\end{pmatrix} = \\begin{pmatrix} 0{,}44 + 0{,}135 & 0{,}11 + 0{,}315 \\end{pmatrix} = \\begin{pmatrix} 0{,}575 & 0{,}425 \\end{pmatrix}.\n' +
        '$$\n\n' +
        '**3. Distribution invariante $\\pi = \\begin{pmatrix} x & y \\end{pmatrix}$**\n\n' +
        'Une distribution invariante vérifie $\\pi P = \\pi$ avec $x, y \\ge 0$ et $x + y = 1$, soit :\n' +
        '$$\n' +
        '\\begin{cases} 0{,}8x + 0{,}3y = x \\\\ 0{,}2x + 0{,}7y = y \\\\ x + y = 1 \\end{cases} \\iff \\begin{cases} -0{,}2x + 0{,}3(1 - x) = 0 \\\\ y = 1 - x \\end{cases} \\iff \\begin{cases} 0{,}5x = 0{,}3 \\\\ y = 1 - x \\end{cases}\n' +
        '$$\n' +
        'D’où $x = \\dfrac{0{,}3}{0{,}5} = 0{,}6$ et $y = 0{,}4$. L’unique distribution invariante est $\\pi = \\begin{pmatrix} 0{,}6 & 0{,}4 \\end{pmatrix}$.\n\n' +
        '**4. Expression explicite de $a_n$ et limite**\n\n' +
        'De $\\pi_{n+1} = \\pi_n P$, la première composante donne $a_{n+1} = 0{,}8 a_n + 0{,}3 b_n$. Comme $b_n = 1 - a_n$ :\n' +
        '$$\n' +
        'a_{n+1} = 0{,}8 a_n + 0{,}3(1 - a_n) = 0{,}5 a_n + 0{,}3.\n' +
        '$$\n' +
        'Posons $u_n = a_n - 0{,}6$. Pour tout $n \\in \\mathbb{N}$ :\n' +
        '$$\n' +
        'u_{n+1} = a_{n+1} - 0{,}6 = 0{,}5 a_n + 0{,}3 - 0{,}6 = 0{,}5(a_n - 0{,}6) = 0{,}5 u_n.\n' +
        '$$\n' +
        'La suite $(u_n)$ est géométrique de raison $0{,}5$ et de premier terme $u_0 = a_0 - 0{,}6 = -0{,}1$, d’où $u_n = -0{,}1 \\times 0{,}5^n$, soit :\n' +
        '$$\n' +
        'a_n = 0{,}6 - 0{,}1 \\times 0{,}5^n.\n' +
        '$$\n' +
        'Comme $-1 < 0{,}5 < 1$, $\\lim_{n \\to +\\infty} 0{,}5^n = 0$, donc $\\lim_{n \\to +\\infty} a_n = 0{,}6$ et $\\lim_{n \\to +\\infty} b_n = 0{,}4$ : à long terme, la part d’abonnés se stabilise à $60\\,\\%$, indépendamment de l’état initial.',
      agregNote:
        'Vérifiez toujours qu’un vecteur ligne $\\pi_n$ se multiplie **à droite** par la matrice de transition $P$ ($\\pi_{n+1} = \\pi_n P$), et non à gauche ! En outre, la formule générale pour une matrice $2 \\times 2$ de paramètres $(1 - a, a ; b, 1 - b)$ donne immédiatement l’état stationnaire $\\left(\\frac{b}{a+b}, \\frac{a}{a+b}\\right)$ : ici $\\left(\\frac{0{,}3}{0{,}5}, \\frac{0{,}2}{0{,}5}\\right) = (0{,}6\\,;\\, 0{,}4)$.'
    },
    {
      id: 'ex-exp-9-2',
      level: 'tle-exp',
      chapterId: 'exp-9',
      title: 'Chaîne de Markov avec état absorbant et vitesse d’absorption',
      difficulty: 3,
      duration: '25 min',
      tags: ['Chaînes de Markov', 'État absorbant', 'Majoration'],
      statement:
        'Un capteur industriel peut se trouver chaque jour dans l’un des trois états : $E_1$ (fonctionnement nominal), $E_2$ (mode dégradé), ou $E_3$ (panne irréversible). Son évolution est modélisée par la chaîne de Markov $(X_n)_{n \\ge 0}$ de matrice de transition :\n' +
        '$$\n' +
        'P = \\begin{pmatrix} 0{,}7 & 0{,}3 & 0 \\\\ 0{,}2 & 0{,}5 & 0{,}3 \\\\ 0 & 0 & 1 \\end{pmatrix}.\n' +
        '$$\n' +
        '1. Justifier que l’état $E_3$ est absorbant et déterminer toutes les distributions invariantes de cette chaîne.\n\n' +
        '2. Calculer $P^2$. Le capteur étant initialement dans l’état $E_1$, quelle est la probabilité qu’il soit en panne au bout de $2$ jours ?\n\n' +
        '3. On note $q_n = \\mathbb{P}(X_n \\neq E_3) = \\mathbb{P}(X_n = E_1) + \\mathbb{P}(X_n = E_2)$ la probabilité que le capteur fonctionne encore au jour $n$.\n' +
        'À l’aide de $P^2$, montrer que pour tout $n \\in \\mathbb{N}$, $q_{n+2} \\le 0{,}91\\, q_n$. En déduire que $\\lim_{n \\to +\\infty} \\mathbb{P}(X_n = E_3) = 1$.',
      hints: [
        'Un état $i$ est absorbant si $P_{i,i} = 1$. Pour les distributions invariantes, résoudre $\\pi P = \\pi$ avec $x + y + z = 1$ et montrer que $x = y = 0$.',
        'Pour la question 3, écrire $\\pi_{n+2} = \\pi_n P^2$ : exprimer $\\mathbb{P}(X_{n+2} \\neq E_3)$ en fonction de $\\mathbb{P}(X_n = E_1)$ et $\\mathbb{P}(X_n = E_2)$ à l’aide des deux premières lignes de $P^2$.'
      ],
      solution:
        '**1. État absorbant et distribution invariante**\n\n' +
        'Comme $P_{3,3} = 1$ (et $P_{3,1} = P_{3,2} = 0$), une fois dans l’état $E_3$, le système y demeure définitivement : $E_3$ est un état absorbant.\n' +
        'Cherchons les distributions invariantes $\\pi = \\begin{pmatrix} x & y & z \\end{pmatrix}$ vérifiant $\\pi P = \\pi$ et $x + y + z = 1$ :\n' +
        '$$\n' +
        '\\begin{cases} 0{,}7x + 0{,}2y = x \\\\ 0{,}3x + 0{,}5y = y \\\\ 0{,}3y + z = z \\end{cases}\n' +
        '$$\n' +
        'La troisième équation donne immédiatement $0{,}3y = 0$, soit $y = 0$. En reportant dans la première équation, $0{,}7x = x \\implies x = 0$. Enfin $x + y + z = 1$ impose $z = 1$.\n' +
        'Il existe donc une **unique distribution invariante** : $\\pi = \\begin{pmatrix} 0 & 0 & 1 \\end{pmatrix}$.\n\n' +
        '**2. Calcul de $P^2$**\n\n' +
        '$$\n' +
        'P^2 = \\begin{pmatrix} 0{,}7 & 0{,}3 & 0 \\\\ 0{,}2 & 0{,}5 & 0{,}3 \\\\ 0 & 0 & 1 \\end{pmatrix}\\begin{pmatrix} 0{,}7 & 0{,}3 & 0 \\\\ 0{,}2 & 0{,}5 & 0{,}3 \\\\ 0 & 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 0{,}55 & 0{,}36 & 0{,}09 \\\\ 0{,}24 & 0{,}31 & 0{,}45 \\\\ 0 & 0 & 1 \\end{pmatrix}.\n' +
        '$$\n' +
        '*(Vérification : les sommes des lignes valent bien $0{,}55 + 0{,}36 + 0{,}09 = 1$ et $0{,}24 + 0{,}31 + 0{,}45 = 1$.)*\n' +
        'Si $X_0 = E_1$, la probabilité que le capteur soit en panne au jour $2$ est le coefficient $(P^2)_{1,3} = 0{,}09$ (soit $9\\,\\%$, correspondant au seul chemin $E_1 \\to E_2 \\to E_3$ de probabilité $0{,}3 \\times 0{,}3 = 0{,}09$).\n\n' +
        '**3. Absorption presque sûre en temps long**\n\n' +
        'Notons $\\pi_n = \\begin{pmatrix} a_n & b_n & c_n \\end{pmatrix}$, de sorte que $q_n = a_n + b_n$. Puisque $\\pi_{n+2} = \\pi_n P^2$, les deux premières composantes de $\\pi_{n+2}$ valent :\n' +
        '$$\n' +
        'a_{n+2} = 0{,}55 a_n + 0{,}24 b_n \\qquad \\text{et} \\qquad b_{n+2} = 0{,}36 a_n + 0{,}31 b_n.\n' +
        '$$\n' +
        'En additionnant :\n' +
        '$$\n' +
        'q_{n+2} = a_{n+2} + b_{n+2} = 0{,}91 a_n + 0{,}55 b_n \\le 0{,}91 a_n + 0{,}91 b_n = 0{,}91\\, q_n\n' +
        '$$\n' +
        '(car $b_n \\ge 0$ et $0{,}55 \\le 0{,}91$). De plus, comme la probabilité d’être absorbé est croissante ($c_{n+1} = c_n + 0{,}3b_n \\ge c_n$), la suite $(q_n)$ est décroissante.\n' +
        'Une récurrence immédiate donne, pour tout $k \\in \\mathbb{N}$, $0 \\le q_{2k} \\le (0{,}91)^k q_0 \\le (0{,}91)^k$, et par décroissance, $0 \\le q_{2k+1} \\le q_{2k} \\le (0{,}91)^k$.\n' +
        'Comme $0 < 0{,}91 < 1$, $(0{,}91)^k \\to 0$ ; par le théorème des gendarmes, $\\lim_{n \\to +\\infty} q_n = 0$, donc :\n' +
        '$$\n' +
        '\\lim_{n \\to +\\infty} \\mathbb{P}(X_n = E_3) = \\lim_{n \\to +\\infty} (1 - q_n) = 1.\n' +
        '$$\n' +
        'La panne finit donc par survenir avec une probabilité tendant vers $1$.',
      agregNote:
        'Cette majoration géométrique via $P^2$ est la démonstration canonique de l’absorption d’une chaîne de Markov finie : dès que tout état transitoire peut atteindre un état absorbant en au plus $r$ étapes, la probabilité de survie décroît géométriquement par pas de $r$ étapes.'
    },
    {
      id: 'ex-exp-9-3',
      level: 'tle-exp',
      chapterId: 'exp-9',
      title: 'Chaîne de Markov à 3 états (Modèle d’Ehrenfest), diagonalisation et vitesse de convergence (Passerelle MPSI)',
      difficulty: 4,
      duration: '40 min',
      tags: ['Chaînes de Markov', '3 états', 'Diagonalisation', 'Passerelle MPSI'],
      statement:
        'Dans le modèle d’Ehrenfest simplifié (diffusion de $2$ particules entre deux compartiments), on considère la chaîne de Markov à $3$ états $\\{E_0, E_1, E_2\\}$ (nombre de particules dans le compartiment gauche) de matrice de transition :\n' +
        '$$\n' +
        'P = \\begin{pmatrix} \\frac{1}{2} & \\frac{1}{2} & 0 \\\\ \\frac{1}{4} & \\frac{1}{2} & \\frac{1}{4} \\\\ 0 & \\frac{1}{2} & \\frac{1}{2} \\end{pmatrix}.\n' +
        '$$\n' +
        'On note $\\pi_n = \\begin{pmatrix} a_n & b_n & c_n \\end{pmatrix}$ la loi de probabilité à l’étape $n$, avec $a_0 + b_0 + c_0 = 1$.\n\n' +
        '1. Calculer $P^2$ et en déduire que la chaîne est régulière (tous les coefficients de $P^2$ sont strictement positifs).\n\n' +
        '2. Déterminer l’unique distribution invariante $\\pi = \\begin{pmatrix} a & b & c \\end{pmatrix}$ vérifiant $\\pi P = \\pi$.\n\n' +
        '3. Montrer que pour tout $n \\ge 0$, $b_{n+1} = \\dfrac{1}{2}$, et que la suite $u_n = a_n - c_n$ est géométrique de raison $\\dfrac{1}{2}$. En déduire les expressions explicites de $a_n, b_n, c_n$ pour tout $n \\ge 1$, ainsi que la forme explicite de $P^n$ pour tout $n \\ge 1$.\n\n' +
        '4. **Approche matricielle :** vérifier que $Q = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 0 & -1 \\\\ 1 & -1 & 1 \\end{pmatrix}$ est inversible d’inverse $Q^{-1} = \\dfrac{1}{4}\\begin{pmatrix} 1 & 2 & 1 \\\\ 2 & 0 & -2 \\\\ 1 & -2 & 1 \\end{pmatrix}$ et calculer $D = Q^{-1}PQ$. Expliquer comment on en déduit immédiatement la convergence de $P^n$ vers $\\begin{pmatrix} \\pi \\\\ \\pi \\\\ \\pi \\end{pmatrix}$.\n\n' +
        '5. Si les $2$ particules sont initialement à gauche ($\\pi_0 = \\begin{pmatrix} 1 & 0 & 0 \\end{pmatrix}$), déterminer le plus petit entier $n \\ge 1$ tel que $\\left|a_n - \\dfrac{1}{4}\\right| < 10^{-3}$.',
      hints: [
        'Pour la question 3, écrire les trois relations de $\\pi_{n+1} = \\pi_n P$ et utiliser le fait que $a_n + b_n + c_n = 1$ dans l’expression de $b_{n+1}$ !',
        'Pour obtenir $P^n$ à partir de $(a_n, b_n, c_n)$, choisir successivement les trois lois initiales élémentaires $\\pi_0 = (1, 0, 0)$, $(0, 1, 0)$ et $(0, 0, 1)$, qui donnent exactement les trois lignes de $P^n$.'
      ],
      solution:
        '**1. Calcul de $P^2$ et régularité**\n\n' +
        '$$\n' +
        'P^2 = \\begin{pmatrix} \\frac{1}{2} & \\frac{1}{2} & 0 \\\\ \\frac{1}{4} & \\frac{1}{2} & \\frac{1}{4} \\\\ 0 & \\frac{1}{2} & \\frac{1}{2} \\end{pmatrix}\\begin{pmatrix} \\frac{1}{2} & \\frac{1}{2} & 0 \\\\ \\frac{1}{4} & \\frac{1}{2} & \\frac{1}{4} \\\\ 0 & \\frac{1}{2} & \\frac{1}{2} \\end{pmatrix} = \\begin{pmatrix} \\frac{3}{8} & \\frac{1}{2} & \\frac{1}{8} \\\\ \\frac{1}{4} & \\frac{1}{2} & \\frac{1}{4} \\\\ \\frac{1}{8} & \\frac{1}{2} & \\frac{3}{8} \\end{pmatrix}.\n' +
        '$$\n' +
        'Tous les coefficients de $P^2$ sont strictement positifs : la chaîne de Markov est donc régulière (et admettra une unique distribution invariante vers laquelle converge toute distribution initiale).\n\n' +
        '**2. Distribution invariante $\\pi$**\n\n' +
        'Résolvons $\\pi P = \\pi$ avec $a + b + c = 1$ :\n' +
        '$$\n' +
        '\\begin{cases} \\frac{1}{2}a + \\frac{1}{4}b = a \\\\ \\frac{1}{2}a + \\frac{1}{2}b + \\frac{1}{2}c = b \\\\ \\frac{1}{4}b + \\frac{1}{2}c = c \\end{cases}\n' +
        '$$\n' +
        'La deuxième équation s’écrit $\\dfrac{1}{2}(a + b + c) = b$, soit immédiatement $b = \\dfrac{1}{2}$.\n' +
        'La première donne $\\dfrac{1}{2}a = \\dfrac{1}{4}b = \\dfrac{1}{8} \\implies a = \\dfrac{1}{4}$, et la troisième donne de même $c = \\dfrac{1}{4}$.\n' +
        'L’unique distribution invariante est $\\pi = \\begin{pmatrix} \\frac{1}{4} & \\frac{1}{2} & \\frac{1}{4} \\end{pmatrix}$ (c’est la loi binomiale $\\mathcal{B}(2\\,;\\, 1/2)$ !).\n\n' +
        '**3. Formules explicites de $\\pi_n$ et de $P^n$ ($n \\ge 1$)**\n\n' +
        'La relation $\\pi_{n+1} = \\pi_n P$ donne, pour tout $n \\in \\mathbb{N}$ :\n' +
        '$$\n' +
        '\\begin{cases} a_{n+1} = \\frac{1}{2}a_n + \\frac{1}{4}b_n \\\\ b_{n+1} = \\frac{1}{2}(a_n + b_n + c_n) = \\frac{1}{2} \\\\ c_{n+1} = \\frac{1}{4}b_n + \\frac{1}{2}c_n \\end{cases}\n' +
        '$$\n' +
        'Ainsi $b_n = \\dfrac{1}{2}$ pour tout $n \\ge 1$, d’où $a_n + c_n = 1 - b_n = \\dfrac{1}{2}$.\n' +
        'De plus, en soustrayant la troisième équation à la première :\n' +
        '$$\n' +
        'u_{n+1} = a_{n+1} - c_{n+1} = \\frac{1}{2}(a_n - c_n) = \\frac{1}{2}u_n.\n' +
        '$$\n' +
        'La suite $(u_n)$ est donc géométrique de raison $\\dfrac{1}{2}$, d’où $a_n - c_n = \\dfrac{a_0 - c_0}{2^n}$. En combinant avec $a_n + c_n = \\dfrac{1}{2}$ (pour $n \\ge 1$) :\n' +
        '$$\n' +
        'a_n = \\frac{1}{4} + \\frac{a_0 - c_0}{2^{n+1}}, \\qquad b_n = \\frac{1}{2}, \\qquad c_n = \\frac{1}{4} - \\frac{a_0 - c_0}{2^{n+1}} \\qquad (\\forall n \\ge 1).\n' +
        '$$\n' +
        'En choisissant successivement $\\pi_0 = (1, 0, 0)$, $(0, 1, 0)$ et $(0, 0, 1)$, on obtient directement les trois lignes de $P^n$ pour tout $n \\ge 1$ :\n' +
        '$$\n' +
        'P^n = \\begin{pmatrix} \\frac{1}{4} + \\frac{1}{2^{n+1}} & \\frac{1}{2} & \\frac{1}{4} - \\frac{1}{2^{n+1}} \\\\ \\frac{1}{4} & \\frac{1}{2} & \\frac{1}{4} \\\\ \\frac{1}{4} - \\frac{1}{2^{n+1}} & \\frac{1}{2} & \\frac{1}{4} + \\frac{1}{2^{n+1}} \\end{pmatrix}.\n' +
        '$$\n\n' +
        '**4. Diagonalisation de $P$**\n\n' +
        'Calculons le produit :\n' +
        '$$\n' +
        'Q \\cdot \\frac{1}{4}\\begin{pmatrix} 1 & 2 & 1 \\\\ 2 & 0 & -2 \\\\ 1 & -2 & 1 \\end{pmatrix} = \\frac{1}{4}\\begin{pmatrix} 4 & 0 & 0 \\\\ 0 & 4 & 0 \\\\ 0 & 0 & 4 \\end{pmatrix} = I_3,\n' +
        '$$\n' +
        'donc $Q$ est inversible et $Q^{-1}$ est bien la matrice annoncée. Calculons $PQ$ :\n' +
        '$$\n' +
        'PQ = \\begin{pmatrix} \\frac{1}{2} & \\frac{1}{2} & 0 \\\\ \\frac{1}{4} & \\frac{1}{2} & \\frac{1}{4} \\\\ 0 & \\frac{1}{2} & \\frac{1}{2} \\end{pmatrix}\\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 0 & -1 \\\\ 1 & -1 & 1 \\end{pmatrix} = \\begin{pmatrix} 1 & \\frac{1}{2} & 0 \\\\ 1 & 0 & 0 \\\\ 1 & -\\frac{1}{2} & 0 \\end{pmatrix} = Q\\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & \\frac{1}{2} & 0 \\\\ 0 & 0 & 0 \\end{pmatrix}.\n' +
        '$$\n' +
        'D’où $D = Q^{-1}PQ = \\operatorname{diag}\\!\\left(1, \\frac{1}{2}, 0\\right)$. Pour tout $n \\ge 1$, $D^n = \\operatorname{diag}\\!\\left(1, \\frac{1}{2^n}, 0\\right)$, donc lorsque $n \\to +\\infty$, $D^n \\to \\operatorname{diag}(1, 0, 0)$ et :\n' +
        '$$\n' +
        'P^n = Q D^n Q^{-1} \\xrightarrow[n \\to +\\infty]{} Q\\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix}Q^{-1} = \\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix}\\begin{pmatrix} \\frac{1}{4} & \\frac{1}{2} & \\frac{1}{4} \\end{pmatrix} = \\begin{pmatrix} \\frac{1}{4} & \\frac{1}{2} & \\frac{1}{4} \\\\ \\frac{1}{4} & \\frac{1}{2} & \\frac{1}{4} \\\\ \\frac{1}{4} & \\frac{1}{2} & \\frac{1}{4} \\end{pmatrix}.\n' +
        '$$\n\n' +
        '**5. Vitesse de convergence**\n\n' +
        'Pour $\\pi_0 = (1, 0, 0)$, on a $a_0 - c_0 = 1$, donc $\\left|a_n - \\dfrac{1}{4}\\right| = \\dfrac{1}{2^{n+1}}$. On résout :\n' +
        '$$\n' +
        '\\frac{1}{2^{n+1}} < 10^{-3} \\iff 2^{n+1} > 1000.\n' +
        '$$\n' +
        'Or $2^9 = 512 \\le 1000$ et $2^{10} = 1024 > 1000$, donc $n + 1 \\ge 10$, soit **$n = 9$** (vérification : $2^{-10} = \\frac{1}{1024} \\approx 9{,}77 \\times 10^{-4} < 10^{-3}$).',
      agregNote:
        'Cet exercice illustre le **trou spectral** d’une chaîne de Markov : la vitesse de convergence vers l’équilibre est entièrement gouvernée par la deuxième plus grande valeur propre en module $|\\lambda_2|$ (ici $\\lambda_2 = \\frac{1}{2}$, d’où une erreur en $O(2^{-n})$). Le modèle d’Ehrenfest (1907) fut conçu pour réconcilier la réversibilité microscopique de la mécanique avec l’irréversibilité thermodynamique.'
    }
  );
})();
