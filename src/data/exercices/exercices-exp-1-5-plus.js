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
    // TERMINALE MATHS EXPERTES — EXP-1 à EXP-5 (30 nouveaux exercices)
    // =========================================================================

    // -------------------------------------------------------------------------
    // EXP-1 : Nombres complexes — point de vue algébrique (ex-exp-1-4 à ex-exp-1-9)
    // -------------------------------------------------------------------------
    {
      id: 'ex-exp-1-4',
      level: 'tle-exp',
      chapterId: 'exp-1',
      title: 'Calculs algébriques et équations linéaires avec $z$ et $\\overline{z}$',
      difficulty: 1,
      duration: '15 min',
      tags: ['Forme algébrique', 'Conjugué', 'Équation linéaire'],
      statement:
        '1. Déterminer la forme algébrique $a + ib$ (avec $a, b \\in \\mathbb{R}$) de chacun des nombres complexes suivants :\n' +
        '- $z_1 = (2 - 3i)(4 + i) - (1 - 2i)^2$\n' +
        '- $z_2 = \\dfrac{5 - i}{2 + 3i}$\n' +
        '- $z_3 = \\dfrac{1}{3 - 4i} + \\dfrac{1}{3 + 4i}$\n\n' +
        '2. Résoudre dans $\\mathbb{C}$ l’équation $(E_1) : 2z + i\\overline{z} = 5 - i$ en posant $z = x + iy$ avec $(x, y) \\in \\mathbb{R}^2$.\n\n' +
        '3. Résoudre dans $\\mathbb{C}$ l’équation $(E_2) : 3z - 2i\\overline{z} = 10 + 5i$ par la méthode de conjugaison (en formant un système d’inconnues $(z, \\overline{z})$ sans passer par les parties réelle et imaginaire).',
      hints: [
        'Pour $z_3$, reconnaître la somme de deux nombres complexes conjugués : $w + \\overline{w} = 2\\operatorname{Re}(w)$, ce qui garantit un résultat réel !',
        'Pour $(E_2)$, conjuguer membre à membre l’équation afin d’obtenir une seconde équation en $z$ et $\\overline{z}$, puis éliminer $\\overline{z}$ par combinaison linéaire.'
      ],
      solution:
        '**1. Formes algébriques**\n\n' +
        '- **Calcul de $z_1$ :** on développe chaque terme en utilisant $i^2 = -1$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '(2 - 3i)(4 + i) &= 8 + 2i - 12i - 3i^2 = 11 - 10i, \\\\\n' +
        '(1 - 2i)^2 &= 1 - 4i + 4i^2 = -3 - 4i.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Par différence :\n' +
        '$$\n' +
        'z_1 = (11 - 10i) - (-3 - 4i) = 14 - 6i.\n' +
        '$$\n\n' +
        '- **Calcul de $z_2$ :** on multiplie numérateur et dénominateur par le conjugué $\\overline{2 + 3i} = 2 - 3i$ :\n' +
        '$$\n' +
        'z_2 = \\frac{(5 - i)(2 - 3i)}{(2 + 3i)(2 - 3i)} = \\frac{10 - 15i - 2i + 3i^2}{2^2 + 3^2} = \\frac{7 - 17i}{13} = \\frac{7}{13} - \\frac{17}{13}i.\n' +
        '$$\n\n' +
        '- **Calcul de $z_3$ :** en réduisant au même dénominateur (ou en remarquant que les deux termes sont conjugués) :\n' +
        '$$\n' +
        'z_3 = \\frac{(3 + 4i) + (3 - 4i)}{(3 - 4i)(3 + 4i)} = \\frac{6}{3^2 + 4^2} = \\frac{6}{25}.\n' +
        '$$\n\n' +
        '**2. Résolution de $(E_1) : 2z + i\\overline{z} = 5 - i$**\n\n' +
        'Posons $z = x + iy$ avec $(x, y) \\in \\mathbb{R}^2$, d’où $\\overline{z} = x - iy$. Le membre de gauche s’écrit :\n' +
        '$$\n' +
        '2(x + iy) + i(x - iy) = 2x + 2iy + ix - i^2 y = (2x + y) + i(x + 2y).\n' +
        '$$\n' +
        'Par unicité de l’écriture algébrique d’un nombre complexe, $(E_1)$ équivaut au système réel :\n' +
        '$$\n' +
        '\\begin{cases} 2x + y = 5 \\\\ x + 2y = -1 \\end{cases}\n' +
        '$$\n' +
        'En formant $2L_1 - L_2$, on obtient $3x = 11$, soit $x = \\dfrac{11}{3}$. On en déduit :\n' +
        '$$\n' +
        'y = 5 - 2x = 5 - \\frac{22}{3} = -\\frac{7}{3}.\n' +
        '$$\n' +
        '*Vérification :* $2\\left(\\dfrac{11}{3} - \\dfrac{7}{3}i\\right) + i\\left(\\dfrac{11}{3} + \\dfrac{7}{3}i\\right) = \\dfrac{22 - 7}{3} + i\\dfrac{-14 + 11}{3} = 5 - i$.\n' +
        'Conclusion : $\\mathcal{S}_1 = \\left\\{\\dfrac{11}{3} - \\dfrac{7}{3}i\\right\\}$.\n\n' +
        '**3. Résolution de $(E_2) : 3z - 2i\\overline{z} = 10 + 5i$ par conjugaison**\n\n' +
        'En prenant le conjugué de chaque membre de $(E_2)$, on obtient l’équation équivalente :\n' +
        '$$\n' +
        '\\overline{3z - 2i\\overline{z}} = \\overline{10 + 5i} \\iff 3\\overline{z} + 2iz = 10 - 5i.\n' +
        '$$\n' +
        'Ainsi, toute solution $z$ de $(E_2)$ vérifie le système :\n' +
        '$$\n' +
        '\\begin{cases} 3z - 2i\\overline{z} = 10 + 5i & (L_1) \\\\ 2iz + 3\\overline{z} = 10 - 5i & (L_2) \\end{cases}\n' +
        '$$\n' +
        'Pour éliminer $\\overline{z}$, formons la combinaison linéaire $3L_1 + 2iL_2$ :\n' +
        '$$\n' +
        '\\bigl(9 + 4i^2\\bigr)z + (-6i + 6i)\\overline{z} = 3(10 + 5i) + 2i(10 - 5i) \\iff 5z = 30 + 15i + 20i - 10i^2 = 40 + 35i,\n' +
        '$$\n' +
        'd’où $z = 8 + 7i$.\n\n' +
        '*Synthèse (vérification indispensable) :*\n' +
        '$$\n' +
        '3(8 + 7i) - 2i(8 - 7i) = 24 + 21i - 16i + 14i^2 = (24 - 14) + (21 - 16)i = 10 + 5i.\n' +
        '$$\n' +
        'Conclusion : $\\mathcal{S}_2 = \\{8 + 7i\\}$.',
      agregNote:
        'La méthode de conjugaison de la question 3 est redoutablement efficace lorsque les coefficients devant $z$ et $\\overline{z}$ sont complexes : elle ne raisonne toutefois par implication que si l’on ne vérifie pas la réciproque. Un test de substitution de deux secondes clôt l’analyse-synthèse et garantit l’absence d’erreur de calcul.'
    },
    {
      id: 'ex-exp-1-5',
      level: 'tle-exp',
      chapterId: 'exp-1',
      title: 'Lieux géométriques par partie réelle et partie imaginaire',
      difficulty: 2,
      duration: '20 min',
      tags: ['Lieux géométriques', 'Partie réelle', 'Partie imaginaire', 'Équation de cercle'],
      statement:
        'Dans le plan complexe muni d’un repère orthonormé direct $(O; \\vec{u}, \\vec{v})$, on note $M$ le point d’affixe $z = x + iy$ (avec $x, y \\in \\mathbb{R}$), $A$ le point d’affixe $-i$ et $B$ le point d’affixe $2$.\n\n' +
        'Pour tout complexe $z \\neq -i$, on pose :\n' +
        '$$\n' +
        'Z = \\frac{z - 2}{z + i}.\n' +
        '$$\n' +
        '1. Exprimer la partie réelle $\\operatorname{Re}(Z)$ et la partie imaginaire $\\operatorname{Im}(Z)$ en fonction de $x$ et $y$.\n\n' +
        '2. Déterminer la nature précise et une équation cartésienne de chacun des ensembles suivants :\n' +
        '- $\\mathcal{E}_1 = \\{M(z) \\mid Z \\in \\mathbb{R}\\}$ ;\n' +
        '- $\\mathcal{E}_2 = \\{M(z) \\mid Z \\in i\\mathbb{R}\\}$.\n' +
        'On précisera soigneusement le sort des points $A$ et $B$.\n\n' +
        '3. Déterminer par deux méthodes (par coordonnées $z = x + iy$, puis par la caractérisation $\\overline{w} = w$) l’ensemble $\\mathcal{E}_3 = \\{M(z) \\mid z^2 - 2z \\in \\mathbb{R}\\}$.',
      hints: [
        'Pour écrire $Z$ sous forme algébrique, multiplier numérateur et dénominateur par $\\overline{x + i(y + 1)} = x - i(y + 1)$ : le dénominateur $x^2 + (y + 1)^2$ est alors réel strictement positif.',
        'Mettre $x^2 - 2x + y^2 + y = 0$ sous forme canonique $(x - x_\\Omega)^2 + (y - y_\\Omega)^2 = R^2$ pour identifier le centre et le rayon du cercle. Ne pas oublier que $0$ est à la fois réel et imaginaire pur !'
      ],
      solution:
        '**1. Forme algébrique de $Z$**\n\n' +
        'Pour tout $z = x + iy \\neq -i$ (c’est-à-dire $(x, y) \\neq (0, -1)$), on a $x^2 + (y + 1)^2 > 0$. Multiplions numérateur et dénominateur par le conjugué du dénominateur $x - i(y + 1)$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'Z &= \\frac{\\bigl((x - 2) + iy\\bigr)\\bigl(x - i(y + 1)\\bigr)}{x^2 + (y + 1)^2} \\\\\n' +
        '&= \\frac{\\bigl[x(x - 2) + y(y + 1)\\bigr] + i\\bigl[xy - (x - 2)(y + 1)\\bigr]}{x^2 + (y + 1)^2}.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Simplifions chaque numérateur :\n' +
        '- $x(x - 2) + y(y + 1) = x^2 - 2x + y^2 + y$ ;\n' +
        '- $xy - (xy + x - 2y - 2) = -x + 2y + 2$.\n\n' +
        'Par conséquent, pour tout $(x, y) \\neq (0, -1)$ :\n' +
        '$$\n' +
        '\\operatorname{Re}(Z) = \\frac{x^2 - 2x + y^2 + y}{x^2 + (y + 1)^2} \\qquad \\text{et} \\qquad \\operatorname{Im}(Z) = \\frac{-x + 2y + 2}{x^2 + (y + 1)^2}.\n' +
        '$$\n\n' +
        '**2. Détermination de $\\mathcal{E}_1$ et $\\mathcal{E}_2$**\n\n' +
        '- **Ensemble $\\mathcal{E}_1$ ($Z \\in \\mathbb{R}$) :** pour $(x, y) \\neq (0, -1)$,\n' +
        '$$\n' +
        'Z \\in \\mathbb{R} \\iff \\operatorname{Im}(Z) = 0 \\iff -x + 2y + 2 = 0 \\iff y = \\frac{1}{2}x - 1.\n' +
        '$$\n' +
        'Vérifions les points $A(0, -1)$ et $B(2, 0)$ : leurs coordonnées vérifient l’équation $y = \\frac{1}{2}x - 1$, mais $A$ est exclu du domaine de définition ($z \\neq -i$), tandis que pour $M = B$ ($z = 2$), on a $Z = 0 \\in \\mathbb{R}$ donc $B \\in \\mathcal{E}_1$.\n' +
        'Ainsi, $\\mathcal{E}_1$ est la **droite $(AB)$ d’équation $x - 2y - 2 = 0$, privée du point $A(0\\,;\\, -1)$**.\n\n' +
        '- **Ensemble $\\mathcal{E}_2$ ($Z \\in i\\mathbb{R}$) :** pour $(x, y) \\neq (0, -1)$,\n' +
        '$$\n' +
        'Z \\in i\\mathbb{R} \\iff \\operatorname{Re}(Z) = 0 \\iff x^2 - 2x + y^2 + y = 0.\n' +
        '$$\n' +
        'Passons à la forme canonique :\n' +
        '$$\n' +
        '(x - 1)^2 - 1 + \\left(y + \\frac{1}{2}\\right)^2 - \\frac{1}{4} = 0 \\iff (x - 1)^2 + \\left(y + \\frac{1}{2}\\right)^2 = \\frac{5}{4}.\n' +
        '$$\n' +
        'On reconnaît l’équation du cercle de centre $\\Omega\\!\\left(1\\,;\\, -\\dfrac{1}{2}\\right)$ (milieu du segment $[AB]$) et de rayon $R = \\dfrac{\\sqrt{5}}{2} = \\dfrac{AB}{2}$.\n' +
        'Comme $A$ est exclu et que $B$ vérifie $Z = 0 \\in i\\mathbb{R}$, $\\mathcal{E}_2$ est le **cercle de diamètre $[AB]$ privé du point $A(0\\,;\\, -1)$**.\n\n' +
        '**3. Détermination de $\\mathcal{E}_3 = \\{M(z) \\mid z^2 - 2z \\in \\mathbb{R}\\}$**\n\n' +
        '- *Méthode 1 (forme algébrique) :* pour $z = x + iy$,\n' +
        '$$\n' +
        'z^2 - 2z = (x^2 - y^2 + 2ixy) - 2(x + iy) = (x^2 - y^2 - 2x) + i\\bigl(2y(x - 1)\\bigr).\n' +
        '$$\n' +
        'D’où :\n' +
        '$$\n' +
        'z^2 - 2z \\in \\mathbb{R} \\iff 2y(x - 1) = 0 \\iff y = 0 \\text{ ou } x = 1.\n' +
        '$$\n\n' +
        '- *Méthode 2 (caractérisation par le conjugué) :* un complexe $w$ est réel si et seulement si $w = \\overline{w}$. Ainsi :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'z^2 - 2z \\in \\mathbb{R} &\\iff z^2 - 2z = \\overline{z}^2 - 2\\overline{z} \\\\\n' +
        '&\\iff (z^2 - \\overline{z}^2) - 2(z - \\overline{z}) = 0 \\\\\n' +
        '&\\iff (z - \\overline{z})(z + \\overline{z} - 2) = 0 \\\\\n' +
        '&\\iff z = \\overline{z} \\quad \\text{ou} \\quad z + \\overline{z} = 2 \\\\\n' +
        '&\\iff \\operatorname{Im}(z) = 0 \\quad \\text{ou} \\quad \\operatorname{Re}(z) = 1.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'L’ensemble $\\mathcal{E}_3$ est donc la **réunion de l’axe des abscisses (droite d’équation $y = 0$) et de la droite verticale d’équation $x = 1$**.',
      agregNote:
        'La méthode 2 de la question 3 ($w \\in \\mathbb{R} \\iff w = \\overline{w}$) est un réflexe précieux de CPGE : elle factorise instantanément des expressions polynomiales en $z$ sans développer $(x + iy)^n$. Retenez aussi la double nature de $0$, qui appartient à la fois à $\\mathbb{R}$ et à $i\\mathbb{R}$, et donc garantit l’inclusion de $B$ dans $\\mathcal{E}_1$ et dans $\\mathcal{E}_2$.'
    },
    {
      id: 'ex-exp-1-6',
      level: 'tle-exp',
      chapterId: 'exp-1',
      title: 'Second degré à coefficients réels, paramètre et relations de Viète',
      difficulty: 2,
      duration: '20 min',
      tags: ['Second degré', 'Somme et produit', 'Paramètre réel'],
      statement:
        '**1. Équation paramétrique :** Soit $m \\in \\mathbb{R}$. On considère dans $\\mathbb{C}$ l’équation :\n' +
        '$$\n' +
        '(E_m) : z^2 - 2mz + 5 = 0.\n' +
        '$$\n' +
        'a) Résoudre $(E_m)$ dans $\\mathbb{C}$ en discutant suivant les valeurs du paramètre réel $m$.\n' +
        'b) Lorsque $(E_m)$ admet deux solutions complexes non réelles $z_1$ et $z_2$, démontrer que leurs images $M_1$ et $M_2$ dans le plan complexe appartiennent à un cercle indépendant de $m$, dont on précisera le centre et le rayon.\n\n' +
        '**2. Relations coefficients–racines :** Soient $\\alpha$ et $\\beta$ les deux solutions complexes de l’équation $z^2 - 6z + 13 = 0$.\n' +
        'Sans calculer explicitement $\\alpha$ et $\\beta$, déterminer les valeurs exactes de :\n' +
        '$$\n' +
        'S = \\alpha + \\beta, \\qquad P = \\alpha\\beta, \\qquad \\alpha^2 + \\beta^2, \\qquad \\frac{1}{\\alpha} + \\frac{1}{\\beta}, \\qquad \\alpha^3 + \\beta^3 \\qquad \\text{et} \\qquad |\\alpha|.\n' +
        '$$\n\n' +
        '**3. Problème inverse :** Former une équation du second degré à coefficients réels dont l’une des solutions est $z_0 = \\dfrac{1 + 3i}{1 - i}$.',
      hints: [
        'Pour 1.b, lorsque les deux racines $z_1, z_2$ sont complexes conjuguées ($z_2 = \\overline{z_1}$), leur produit vaut $z_1 z_2 = z_1 \\overline{z_1} = |z_1|^2$ !',
        'Pour la question 2, exprimer les sommes symétriques en fonction de $S = \\alpha + \\beta$ et $P = \\alpha\\beta$ : $\\alpha^2 + \\beta^2 = S^2 - 2P$ et $\\alpha^3 + \\beta^3 = S^3 - 3SP$.'
      ],
      solution:
        '**1. Étude de l’équation paramétrique $(E_m) : z^2 - 2mz + 5 = 0$**\n\n' +
        'a) L’équation est du second degré à coefficients réels. Son discriminant vaut :\n' +
        '$$\n' +
        '\\Delta = (-2m)^2 - 4 \\times 1 \\times 5 = 4(m^2 - 5).\n' +
        '$$\n' +
        'Discutons selon le signe de $m^2 - 5$ :\n' +
        '- **Cas 1 : $|m| > \\sqrt{5}$** (soit $m \\in ]-\\infty\\,;\\, -\\sqrt{5}[ \\cup ]\\sqrt{5}\\,;\\, +\\infty[$). Alors $\\Delta > 0$ et $(E_m)$ admet deux solutions réelles distinctes :\n' +
        '$$\n' +
        'z_1 = \\frac{2m - 2\\sqrt{m^2 - 5}}{2} = m - \\sqrt{m^2 - 5} \\qquad \\text{et} \\qquad z_2 = m + \\sqrt{m^2 - 5}.\n' +
        '$$\n' +
        '- **Cas 2 : $m = \\sqrt{5}$ ou $m = -\\sqrt{5}$.** Alors $\\Delta = 0$ et $(E_m)$ admet une unique solution réelle double : $z_0 = m$.\n' +
        '- **Cas 3 : $|m| < \\sqrt{5}$** (soit $m \\in ]-\\sqrt{5}\\,;\\, \\sqrt{5}[$). Alors $\\Delta = -4(5 - m^2) = \\bigl(2i\\sqrt{5 - m^2}\\bigr)^2 < 0$, et $(E_m)$ admet deux solutions complexes conjuguées non réelles :\n' +
        '$$\n' +
        'z_1 = m + i\\sqrt{5 - m^2} \\qquad \\text{et} \\qquad z_2 = \\overline{z_1} = m - i\\sqrt{5 - m^2}.\n' +
        '$$\n\n' +
        'b) Pour $m \\in ]-\\sqrt{5}\\,;\\, \\sqrt{5}[$, on calcule directement :\n' +
        '$$\n' +
        '|z_1|^2 = m^2 + \\left(\\sqrt{5 - m^2}\\right)^2 = m^2 + 5 - m^2 = 5 \\implies |z_1| = |z_2| = \\sqrt{5}.\n' +
        '$$\n' +
        '*(Ou plus rapidement : comme $z_2 = \\overline{z_1}$, $|z_1|^2 = z_1 \\overline{z_1} = z_1 z_2 = 5$.)*\n' +
        'Ainsi, les points $M_1(z_1)$ et $M_2(z_2)$ appartiennent au **cercle de centre $O$ et de rayon $\\sqrt{5}$** (indépendant de $m$ ; plus précisément, lorsque $m$ parcourt $]-\\sqrt{5}\\,;\\, \\sqrt{5}[$, ils décrivent ce cercle privé des deux points d’affixes $-\\sqrt{5}$ et $\\sqrt{5}$).\n\n' +
        '**2. Relations de Viète pour $z^2 - 6z + 13 = 0$**\n\n' +
        'Pour un trinôme unitaire $z^2 - Sz + P = (z - \\alpha)(z - \\beta)$, on lit directement :\n' +
        '$$\n' +
        'S = \\alpha + \\beta = 6 \\qquad \\text{et} \\qquad P = \\alpha\\beta = 13.\n' +
        '$$\n' +
        'On en déduit, sans résoudre l’équation :\n' +
        '- $\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta = S^2 - 2P = 6^2 - 2 \\times 13 = 36 - 26 = 10$.\n' +
        '- Comme $P = 13 \\neq 0$, $\\alpha$ et $\\beta$ sont non nuls et :\n' +
        '$$\n' +
        '\\frac{1}{\\alpha} + \\frac{1}{\\beta} = \\frac{\\alpha + \\beta}{\\alpha\\beta} = \\frac{6}{13}.\n' +
        '$$\n' +
        '- En développant $(\\alpha + \\beta)^3 = \\alpha^3 + 3\\alpha^2\\beta + 3\\alpha\\beta^2 + \\beta^3 = \\alpha^3 + \\beta^3 + 3\\alpha\\beta(\\alpha + \\beta)$ :\n' +
        '$$\n' +
        '\\alpha^3 + \\beta^3 = S^3 - 3SP = 6^3 - 3 \\times 6 \\times 13 = 216 - 234 = -18.\n' +
        '$$\n' +
        '- Enfin, le discriminant vaut $\\Delta = 36 - 52 = -16 < 0$, donc $\\alpha$ et $\\beta$ sont complexes conjuguées ($\\beta = \\overline{\\alpha}$). Par suite :\n' +
        '$$\n' +
        '|\\alpha|^2 = \\alpha\\overline{\\alpha} = \\alpha\\beta = 13 \\implies |\\alpha| = \\sqrt{13}.\n' +
        '$$\n' +
        '*(Vérification : les racines sont $3 \\pm 2i$, on a bien $(3+2i)^2 + (3-2i)^2 = (5+12i)+(5-12i) = 10$, $(3+2i)^3 + (3-2i)^3 = (-9+46i)+(-9-46i) = -18$ et $|3+2i| = \\sqrt{13}$.)*\n\n' +
        '**3. Formation d’une équation du second degré réelle de racine $z_0$**\n\n' +
        'Mettons d’abord $z_0$ sous forme algébrique :\n' +
        '$$\n' +
        'z_0 = \\frac{(1 + 3i)(1 + i)}{(1 - i)(1 + i)} = \\frac{1 + i + 3i + 3i^2}{2} = \\frac{-2 + 4i}{2} = -1 + 2i.\n' +
        '$$\n' +
        'Une équation du second degré à coefficients réels admettant la racine non réelle $z_0 = -1 + 2i$ admet nécessairement pour seconde racine son conjugué $\\overline{z_0} = -1 - 2i$.\n' +
        'Calculons la somme et le produit :\n' +
        '$$\n' +
        'S_0 = z_0 + \\overline{z_0} = 2\\operatorname{Re}(z_0) = -2 \\qquad \\text{et} \\qquad P_0 = z_0 \\overline{z_0} = |z_0|^2 = (-1)^2 + 2^2 = 5.\n' +
        '$$\n' +
        'Ainsi, l’équation unitaire cherchée est :\n' +
        '$$\n' +
        'z^2 - S_0 z + P_0 = 0 \\iff z^2 + 2z + 5 = 0.\n' +
        '$$',
      agregNote:
        'Retenez cette règle d’or pour le second degré réel : tout trinôme $az^2 + bz + c$ à discriminant strictement négatif se met sous la forme $a(z - z_1)(z - \\overline{z_1}) = a\\bigl(z^2 - 2\\operatorname{Re}(z_1)z + |z_1|^2\\bigr)$. Le rapport $c/a$ donne donc immédiatement le **carré du module** des racines complexes conjuguées !'
    },
    {
      id: 'ex-exp-1-7',
      level: 'tle-exp',
      chapterId: 'exp-1',
      title: 'Formule du binôme de Newton dans $\\mathbb{C}$ et puissances de $1 + i$',
      difficulty: 3,
      duration: '25 min',
      tags: ['Binôme de Newton', 'Puissances complexes', 'Sommes binomiales'],
      statement:
        '1. Développer $(1 + i)^6$ à l’aide de la formule du binôme de Newton, puis en déduire la valeur exacte de $(1 + i)^{12}$. Retrouver ce résultat en deux lignes grâce à $(1 + i)^2$.\n\n' +
        '2. Pour tout entier naturel $n \\ge 1$, on pose :\n' +
        '$$\n' +
        'A_n = \\sum_{k=0}^{\\lfloor n/2 \\rfloor} (-1)^k \\binom{n}{2k} \\qquad \\text{et} \\qquad B_n = \\sum_{k=0}^{\\lfloor (n-1)/2 \\rfloor} (-1)^k \\binom{n}{2k+1},\n' +
        '$$\n' +
        'où $\\lfloor x \\rfloor$ désigne la partie entière de $x$.\n' +
        'À l’aide de la formule du binôme de Newton appliquée à $(1 + i)^n$, démontrer que pour tout $n \\ge 1$ :\n' +
        '$$\n' +
        '(1 + i)^n = A_n + i B_n.\n' +
        '$$\n\n' +
        '3. Calculer $(1 + i)^4$. En effectuant la division euclidienne de $n$ par $4$ ($n = 4q + r$ avec $r \\in \\{0, 1, 2, 3\\}$), déterminer l’expression explicite (sans symbole $\\sum$) de $A_n$ et de $B_n$ en fonction de $q$ et $r$.\n\n' +
        '4. Application : en déduire les valeurs exactes des trois sommes :\n' +
        '$$\n' +
        'S_1 = \\sum_{k=0}^{6} (-1)^k \\binom{12}{2k}, \\qquad S_2 = \\sum_{k=0}^{5} (-1)^k \\binom{12}{2k+1}, \\qquad S_3 = \\sum_{k=0}^{4} (-1)^k \\binom{9}{2k}.\n' +
        '$$',
      hints: [
        'Pour la question 2, séparer les termes d’indice pair $j = 2k$ (pour lesquels $i^{2k} = (-1)^k$ est réel) et les termes d’indice impair $j = 2k + 1$ (pour lesquels $i^{2k+1} = i(-1)^k$ est imaginaire pur).',
        'Pour la question 3, utiliser $(1 + i)^4 = -4$, de sorte que $(1 + i)^{4q+r} = (-4)^q (1 + i)^r$, puis identifier parties réelle et imaginaire pour $r = 0, 1, 2, 3$.'
      ],
      solution:
        '**1. Calcul de $(1 + i)^6$ et $(1 + i)^{12}$**\n\n' +
        'Appliquons la formule du binôme de Newton avec les coefficients de la ligne $6$ du triangle de Pascal $(1, 6, 15, 20, 15, 6, 1)$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '(1 + i)^6 &= \\sum_{j=0}^{6} \\binom{6}{j} i^j = 1 + 6i + 15i^2 + 20i^3 + 15i^4 + 6i^5 + i^6 \\\\\n' +
        '&= 1 + 6i - 15 - 20i + 15 + 6i - 1 \\\\\n' +
        '&= (1 - 15 + 15 - 1) + i(6 - 20 + 6) = -8i.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'On en déduit immédiatement :\n' +
        '$$\n' +
        '(1 + i)^{12} = \\bigl((1 + i)^6\\bigr)^2 = (-8i)^2 = 64i^2 = -64.\n' +
        '$$\n' +
        '*Méthode rapide :* $(1 + i)^2 = 1 + 2i + i^2 = 2i$, donc $(1 + i)^{12} = \\bigl((1 + i)^2\\bigr)^6 = (2i)^6 = 2^6 (i^2)^3 = 64 \\times (-1)^3 = -64$.\n\n' +
        '**2. Lien entre $(1 + i)^n$ et les sommes $A_n$, $B_n$**\n\n' +
        'Soit $n \\ge 1$. Par la formule du binôme de Newton :\n' +
        '$$\n' +
        '(1 + i)^n = \\sum_{j=0}^{n} \\binom{n}{j} i^j.\n' +
        '$$\n' +
        'Séparons cette somme selon la parité de l’indice $j$ :\n' +
        '- Les indices pairs s’écrivent $j = 2k$ avec $0 \\le 2k \\le n$, soit $0 \\le k \\le \\lfloor n/2 \\rfloor$, et vérifient $i^{2k} = (i^2)^k = (-1)^k$.\n' +
        '- Les indices impairs s’écrivent $j = 2k + 1$ avec $1 \\le 2k + 1 \\le n$, soit $0 \\le k \\le \\lfloor (n - 1)/2 \\rfloor$, et vérifient $i^{2k+1} = i(i^2)^k = i(-1)^k$.\n\n' +
        'Par regroupement :\n' +
        '$$\n' +
        '(1 + i)^n = \\sum_{k=0}^{\\lfloor n/2 \\rfloor} (-1)^k \\binom{n}{2k} + i \\sum_{k=0}^{\\lfloor (n-1)/2 \\rfloor} (-1)^k \\binom{n}{2k+1} = A_n + i B_n.\n' +
        '$$\n' +
        'Les sommes $A_n$ et $B_n$ étant réelles, elles représentent respectivement la partie réelle et la partie imaginaire de $(1 + i)^n$.\n\n' +
        '**3. Formules explicites de $A_n$ et $B_n$ selon $n \\pmod{4}$**\n\n' +
        'On a $(1 + i)^4 = \\bigl((1 + i)^2\\bigr)^2 = (2i)^2 = -4$.\n' +
        'Écrivons la division euclidienne de $n$ par $4$ : $n = 4q + r$ avec $q \\in \\mathbb{N}$ et $r \\in \\{0, 1, 2, 3\\}$. Alors :\n' +
        '$$\n' +
        '(1 + i)^n = \\bigl((1 + i)^4\\bigr)^q (1 + i)^r = (-4)^q (1 + i)^r.\n' +
        '$$\n' +
        'Calculons $(1 + i)^r$ pour chaque valeur de $r$ et identifions partie réelle $A_n$ et partie imaginaire $B_n$ :\n' +
        '- **Si $n = 4q$ ($r = 0$) :** $(1 + i)^n = (-4)^q$, donc $A_{4q} = (-4)^q$ et $B_{4q} = 0$.\n' +
        '- **Si $n = 4q + 1$ ($r = 1$) :** $(1 + i)^n = (-4)^q(1 + i)$, donc $A_{4q+1} = (-4)^q$ et $B_{4q+1} = (-4)^q$.\n' +
        '- **Si $n = 4q + 2$ ($r = 2$) :** $(1 + i)^n = (-4)^q(2i)$, donc $A_{4q+2} = 0$ et $B_{4q+2} = 2(-4)^q$.\n' +
        '- **Si $n = 4q + 3$ ($r = 3$) :** comme $(1 + i)^3 = 2i(1 + i) = -2 + 2i$, on a $(1 + i)^n = (-4)^q(-2 + 2i)$, donc $A_{4q+3} = -2(-4)^q$ et $B_{4q+3} = 2(-4)^q$.\n\n' +
        '**4. Applications numériques**\n\n' +
        '- Pour $n = 12 = 4 \\times 3 + 0$ ($q = 3, r = 0$) :\n' +
        '$$\n' +
        'S_1 = A_{12} = (-4)^3 = -64 \\qquad \\text{et} \\qquad S_2 = B_{12} = 0.\n' +
        '$$\n' +
        '- Pour $n = 9 = 4 \\times 2 + 1$ ($q = 2, r = 1$) :\n' +
        '$$\n' +
        'S_3 = A_9 = (-4)^2 = 16.\n' +
        '$$\n' +
        '*(Vérification directe pour $S_3$ : $\\binom{9}{0} - \\binom{9}{2} + \\binom{9}{4} - \\binom{9}{6} + \\binom{9}{8} = 1 - 36 + 126 - 84 + 9 = 16$.)*',
      agregNote:
        'Ce calcul illustre la puissance du passage par $\\mathbb{C}$ en combinatoire : pour évaluer des sommes binomiales alternées prises un terme sur deux, il suffit d’évaluer $(1 + i)^n$ ! Avec le chapitre suivant (forme exponentielle), l’écriture $1 + i = \\sqrt{2}\\,\\mathrm{e}^{i\\frac{\\pi}{4}}$ condense d’ailleurs les quatre cas en une seule formule : $A_n = 2^{n/2}\\cos\\!\\left(\\frac{n\\pi}{4}\\right)$ et $B_n = 2^{n/2}\\sin\\!\\left(\\frac{n\\pi}{4}\\right)$.'
    },
    {
      id: 'ex-exp-1-8',
      level: 'tle-exp',
      chapterId: 'exp-1',
      title: 'Équations bicarrées et factorisation de degré 4 dans $\\mathbb{C}$ et $\\mathbb{R}$',
      difficulty: 3,
      duration: '25 min',
      tags: ['Équation bicarrée', 'Racine carrée complexe', 'Factorisation'],
      statement:
        '1. Résoudre dans $\\mathbb{C}$ l’équation bicarrée $(E_1) : z^4 + 5z^2 - 36 = 0$.\n\n' +
        '2. On considère désormais l’équation bicarrée $(E_2) : z^4 + 6z^2 + 25 = 0$.\n' +
        'a) En posant $Z = z^2$, déterminer les deux solutions complexes $Z_1$ et $Z_2$ de l’équation auxiliaire (avec $\\operatorname{Im}(Z_1) > 0$).\n' +
        'b) En posant $z = a + ib$ ($a, b \\in \\mathbb{R}$) et en utilisant l’égalité des modules $|z|^2 = |Z_1|$, déterminer par voie algébrique les deux racines carrées complexes de $Z_1$. En déduire les quatre solutions de $(E_2)$ dans $\\mathbb{C}$.\n' +
        'c) **Seconde méthode (factorisation dans $\\mathbb{R}[z]$) :** écrire $z^4 + 6z^2 + 25$ comme une différence de deux carrés $(z^2 + 5)^2 - (2z)^2$, en déduire sa factorisation en produit de deux trinômes réels irréductibles, et retrouver les solutions de $(E_2)$.\n\n' +
        '3. Montrer que les quatre images des solutions de $(E_2)$ dans le plan complexe forment un rectangle dont on calculera l’aire et le rayon du cercle circonscrit.',
      hints: [
        'Pour chercher $z = a + ib$ tel que $z^2 = -3 + 4i$, écrire le système des trois équations : $a^2 - b^2 = -3$, $a^2 + b^2 = |-3 + 4i| = 5$, et $2ab = 4 > 0$ (qui donne le signe relatif de $a$ et $b$ !).',
        'Pour les racines de $Z_2 = \\overline{Z_1}$, inutile de refaire le calcul : si $z^2 = Z_1$, alors $\\overline{z}^2 = \\overline{Z_1} = Z_2$ !'
      ],
      solution:
        '**1. Résolution de $(E_1) : z^4 + 5z^2 - 36 = 0$**\n\n' +
        'Posons $Z = z^2$. L’équation auxiliaire $Z^2 + 5Z - 36 = 0$ a pour discriminant $\\Delta = 25 + 144 = 169 = 13^2$, d’où les deux racines réelles :\n' +
        '$$\n' +
        'Z_1 = \\frac{-5 + 13}{2} = 4 \\qquad \\text{et} \\qquad Z_2 = \\frac{-5 - 13}{2} = -9.\n' +
        '$$\n' +
        'Revenons à l’inconnue $z$ :\n' +
        '- $z^2 = 4 \\iff z = 2 \\text{ ou } z = -2$ ;\n' +
        '- $z^2 = -9 = (3i)^2 \\iff z = 3i \\text{ ou } z = -3i$.\n\n' +
        'Conclusion : $\\mathcal{S}_1 = \\{-2\\,;\\, 2\\,;\\, -3i\\,;\\, 3i\\}$.\n\n' +
        '**2. Résolution complète de $(E_2) : z^4 + 6z^2 + 25 = 0$**\n\n' +
        'a) En posant $Z = z^2$, on résout $Z^2 + 6Z + 25 = 0$. Son discriminant vaut :\n' +
        '$$\n' +
        '\\Delta = 6^2 - 4 \\times 1 \\times 25 = 36 - 100 = -64 = (8i)^2 < 0.\n' +
        '$$\n' +
        'Les deux solutions complexes conjuguées sont :\n' +
        '$$\n' +
        'Z_1 = \\frac{-6 + 8i}{2} = -3 + 4i \\qquad \\text{et} \\qquad Z_2 = \\overline{Z_1} = -3 - 4i.\n' +
        '$$\n\n' +
        'b) Cherchons $z = a + ib$ ($a, b \\in \\mathbb{R}$) tel que $z^2 = -3 + 4i$. On a $z^2 = (a^2 - b^2) + 2iab$ et $|z|^2 = |z^2| = |-3 + 4i| = \\sqrt{(-3)^2 + 4^2} = 5$. Ainsi, $z^2 = -3 + 4i$ équivaut au système :\n' +
        '$$\n' +
        '\\begin{cases} a^2 - b^2 = -3 \\\\ a^2 + b^2 = 5 \\\\ 2ab = 4 \\end{cases}\n' +
        '$$\n' +
        'Par addition et soustraction des deux premières lignes :\n' +
        '$$\n' +
        '2a^2 = 2 \\implies a^2 = 1 \\implies a = \\pm 1, \\qquad 2b^2 = 8 \\implies b^2 = 4 \\implies b = \\pm 2.\n' +
        '$$\n' +
        'La troisième équation $ab = 2 > 0$ impose que $a$ et $b$ soient **de même signe**. Les deux racines carrées de $Z_1 = -3 + 4i$ sont donc :\n' +
        '$$\n' +
        'z_1 = 1 + 2i \\qquad \\text{et} \\qquad z_2 = -1 - 2i.\n' +
        '$$\n' +
        '*(Vérification : $(1 + 2i)^2 = 1 + 4i - 4 = -3 + 4i$.)*\n\n' +
        'Comme $Z_2 = \\overline{Z_1}$, on a $z^2 = Z_2 \\iff \\overline{z}^2 = Z_1$, donc les deux racines carrées de $Z_2 = -3 - 4i$ sont les conjugués des précédentes :\n' +
        '$$\n' +
        'z_3 = \\overline{z_1} = 1 - 2i \\qquad \\text{et} \\qquad z_4 = \\overline{z_2} = -1 + 2i.\n' +
        '$$\n' +
        'D’où $\\mathcal{S}_2 = \\{1 + 2i\\,;\\, 1 - 2i\\,;\\, -1 + 2i\\,;\\, -1 - 2i\\}$.\n\n' +
        'c) **Seconde méthode (factorisation dans $\\mathbb{R}[z]$) :** complétons le carré sur $z^4 + 25$ :\n' +
        '$$\n' +
        'z^4 + 6z^2 + 25 = (z^4 + 10z^2 + 25) - 4z^2 = (z^2 + 5)^2 - (2z)^2 = (z^2 - 2z + 5)(z^2 + 2z + 5).\n' +
        '$$\n' +
        'Ces deux trinômes réels ont chacun pour discriminant $\\Delta\' = 4 - 20 = -16 = (4i)^2 < 0$ (ils sont donc irréductibles sur $\\mathbb{R}$) et donnent immédiatement :\n' +
        '- $z^2 - 2z + 5 = 0 \\iff z = 1 \\pm 2i$ ;\n' +
        '- $z^2 + 2z + 5 = 0 \\iff z = -1 \\pm 2i$.\n\n' +
        '**3. Configuration géométrique des quatre racines**\n\n' +
        'Les quatre images sont $A(1\\,;\\, 2)$, $B(-1\\,;\\, 2)$, $C(-1\\,;\\, -2)$ et $D(1\\,;\\, -2)$.\n' +
        'Les côtés $[AB]$ et $[CD]$ sont horizontaux de longueur $1 - (-1) = 2$, et les côtés $[BC]$ et $[DA]$ sont verticaux de longueur $2 - (-2) = 4$ : le quadrilatère $ABCD$ est donc un **rectangle** centré en l’origine $O$.\n' +
        '- Son aire vaut $\\mathcal{A} = AB \\times BC = 2 \\times 4 = 8$ unités d’aire.\n' +
        '- Son cercle circonscrit a pour centre $O$ et pour rayon $R = OA = |1 + 2i| = \\sqrt{1^2 + 2^2} = \\sqrt{5}$.',
      agregNote:
        'La méthode algébrique d’extraction de racine carrée complexe (question 2.b) est un incontournable de début de MPSI/MP2I : l’ajout de l’équation des modules $a^2 + b^2 = |Z_1|$ évite de résoudre une équation bicarrée intermédiaire, et la condition sur le signe de $2ab$ sélectionne exactement les deux bonnes combinaisons de signes parmi quatre !'
    },
    {
      id: 'ex-exp-1-9',
      level: 'tle-exp',
      chapterId: 'exp-1',
      title: 'Identité de Brahmagupta et sommes de deux carrés (Défi Majorant)',
      difficulty: 4,
      duration: '35 min',
      tags: ['Module complexe', 'Brahmagupta', 'Entiers de Gauss', 'Passerelle MPSI'],
      statement:
        'On note $\\Sigma = \\{a^2 + b^2 \\mid (a, b) \\in \\mathbb{N}^2\\}$ l’ensemble des entiers naturels qui peuvent s’écrire comme somme de deux carrés d’entiers naturels.\n\n' +
        '1. Soient $a, b, c, d \\in \\mathbb{Z}$. En appliquant la multiplicativité du module $|z_1 z_2|^2 = |z_1|^2 |z_2|^2$ aux nombres complexes $z_1 = a + ib$ et $z_2 = c + id$ (puis à $z_1$ et $\\overline{z_2}$), démontrer la **double identité de Brahmagupta–Fibonacci** :\n' +
        '$$\n' +
        '(a^2 + b^2)(c^2 + d^2) = (ac - bd)^2 + (ad + bc)^2 = (ac + bd)^2 + (ad - bc)^2.\n' +
        '$$\n\n' +
        '2. En déduire que l’ensemble $\\Sigma$ est stable par multiplication : si $m \\in \\Sigma$ et $n \\in \\Sigma$, alors $mn \\in \\Sigma$.\n\n' +
        '3. **Applications numériques :**\n' +
        'a) Écrire $65 = 5 \\times 13$ de **deux manières distinctes** comme somme de deux carrés d’entiers naturels.\n' +
        'b) En remarquant que $1105 = 65 \\times 17$ et $17 = 4^2 + 1^2$, exhiber **quatre écritures distinctes** de $1105$ comme somme de deux carrés d’entiers naturels.\n\n' +
        '4. Démontrer que pour tout entier naturel $k$, $5^k \\in \\Sigma$. En calculant $(2 + i)^3$, déterminer deux écritures distinctes de $125$ comme somme de deux carrés non nuls.\n\n' +
        '5. *(Passerelle MPSI)* En raisonnant modulo $4$, démontrer qu’aucun entier de la forme $4q + 3$ ($q \\in \\mathbb{N}$) n’appartient à $\\Sigma$. En déduire que $2027 \\notin \\Sigma$.',
      hints: [
        'Pour la question 1, calculer le produit $(a + ib)(c + id) = (ac - bd) + i(ad + bc)$ puis prendre le carré du module ; recommencer avec $(a + ib)(c - id)$ en notant que $|\\overline{z_2}| = |z_2|$.',
        'Pour la question 4, remarquer que $5^k = |2 + i|^{2k} = \\left|(2 + i)^k\\right|^2$, et que la partie réelle et la partie imaginaire de $(2 + i)^k$ sont toujours des entiers relatifs !'
      ],
      solution:
        '**1. Démonstration de l’identité de Brahmagupta–Fibonacci**\n\n' +
        'Posons $z_1 = a + ib$ et $z_2 = c + id$ avec $a, b, c, d \\in \\mathbb{Z}$. On a $|z_1|^2 = a^2 + b^2$ et $|z_2|^2 = |\\overline{z_2}|^2 = c^2 + d^2$.\n' +
        '- D’une part, $z_1 z_2 = (a + ib)(c + id) = (ac - bd) + i(ad + bc)$. La multiplicativité du module donne $|z_1|^2 |z_2|^2 = |z_1 z_2|^2$, soit :\n' +
        '$$\n' +
        '(a^2 + b^2)(c^2 + d^2) = (ac - bd)^2 + (ad + bc)^2.\n' +
        '$$\n' +
        '- D’autre part, $z_1 \\overline{z_2} = (a + ib)(c - id) = (ac + bd) + i(bc - ad)$. Comme $|\\overline{z_2}| = |z_2|$, l’égalité $|z_1|^2 |\\overline{z_2}|^2 = |z_1 \\overline{z_2}|^2$ fournit :\n' +
        '$$\n' +
        '(a^2 + b^2)(c^2 + d^2) = (ac + bd)^2 + (bc - ad)^2 = (ac + bd)^2 + (ad - bc)^2.\n' +
        '$$\n\n' +
        '**2. Stabilité de $\\Sigma$ par multiplication**\n\n' +
        'Soient $m, n \\in \\Sigma$. Il existe $(a, b) \\in \\mathbb{N}^2$ et $(c, d) \\in \\mathbb{N}^2$ tels que $m = a^2 + b^2$ et $n = c^2 + d^2$.\n' +
        'D’après la question 1 :\n' +
        '$$\n' +
        'mn = |ac - bd|^2 + (ad + bc)^2.\n' +
        '$$\n' +
        'Comme $|ac - bd| \\in \\mathbb{N}$ et $ad + bc \\in \\mathbb{N}$, on a bien $mn \\in \\Sigma$.\n\n' +
        '**3. Décompositions de $65$ et de $1105$**\n\n' +
        'a) On écrit $5 = 2^2 + 1^2$ et $13 = 3^2 + 2^2$. Les deux formes de l’identité de Brahmagupta appliquées à $(a, b) = (2, 1)$ et $(c, d) = (3, 2)$ donnent :\n' +
        '- $(2 \\times 3 - 1 \\times 2)^2 + (2 \\times 2 + 1 \\times 3)^2 = 4^2 + 7^2 = 16 + 49 = 65$ ;\n' +
        '- $(2 \\times 3 + 1 \\times 2)^2 + (2 \\times 2 - 1 \\times 3)^2 = 8^2 + 1^2 = 64 + 1 = 65$.\n\n' +
        'Ainsi, **$65 = 1^2 + 8^2 = 4^2 + 7^2$**.\n\n' +
        'b) Combinons chacune des deux écritures de $65$ avec $17 = 4^2 + 1^2$ grâce aux deux variantes de l’identité :\n' +
        '- Avec $65 = 8^2 + 1^2$ et $17 = 4^2 + 1^2$ :\n' +
        '  - $(8 \\times 4 - 1 \\times 1)^2 + (8 \\times 1 + 1 \\times 4)^2 = 31^2 + 12^2 = 961 + 144 = 1105$ ;\n' +
        '  - $(8 \\times 4 + 1 \\times 1)^2 + (8 \\times 1 - 1 \\times 4)^2 = 33^2 + 4^2 = 1089 + 16 = 1105$.\n' +
        '- Avec $65 = 7^2 + 4^2$ et $17 = 4^2 + 1^2$ :\n' +
        '  - $(7 \\times 4 - 4 \\times 1)^2 + (7 \\times 1 + 4 \\times 4)^2 = 24^2 + 23^2 = 576 + 529 = 1105$ ;\n' +
        '  - $(7 \\times 4 + 4 \\times 1)^2 + (7 \\times 1 - 4 \\times 4)^2 = 32^2 + (-9)^2 = 32^2 + 9^2 = 1024 + 81 = 1105$.\n\n' +
        'On obtient quatre décompositions distinctes :\n' +
        '$$\n' +
        '1105 = 33^2 + 4^2 = 32^2 + 9^2 = 31^2 + 12^2 = 24^2 + 23^2.\n' +
        '$$\n\n' +
        '**4. Puissances de $5$ et décompositions de $125$**\n\n' +
        'Comme $1 = 1^2 + 0^2 \\in \\Sigma$ et $5 = 2^2 + 1^2 \\in \\Sigma$, une récurrence immédiate fondée sur la stabilité de $\\Sigma$ (question 2) montre que $5^k \\in \\Sigma$ pour tout $k \\in \\mathbb{N}$.\n' +
        '*(Variante directe par les entiers de Gauss : pour tout $k \\in \\mathbb{N}$, $(2 + i)^k = x_k + iy_k$ avec $x_k, y_k \\in \\mathbb{Z}$, d’où $5^k = |2 + i|^{2k} = |(2 + i)^k|^2 = |x_k|^2 + |y_k|^2 \\in \\Sigma$.)*\n\n' +
        'Calculons $(2 + i)^3$ par la formule du binôme :\n' +
        '$$\n' +
        '(2 + i)^3 = 2^3 + 3 \\times 2^2 i + 3 \\times 2 i^2 + i^3 = 8 + 12i - 6 - i = 2 + 11i.\n' +
        '$$\n' +
        'En prenant le carré du module : $125 = 5^3 = |2 + 11i|^2 = 2^2 + 11^2$.\n' +
        'Par ailleurs, $125 = 5^2 \\times 5 = 5^2(2^2 + 1^2) = 10^2 + 5^2$.\n' +
        'Les deux décompositions cherchées sont donc **$125 = 11^2 + 2^2 = 10^2 + 5^2$**.\n\n' +
        '**5. Obstruction modulo $4$**\n\n' +
        'Tout entier $a \\in \\mathbb{N}$ est soit pair ($a = 2p$, donc $a^2 = 4p^2 \\equiv 0 \\pmod{4}$), soit impair ($a = 2p + 1$, donc $a^2 = 4p(p + 1) + 1 \\equiv 1 \\pmod{4}$).\n' +
        'Ainsi, pour tout couple $(a, b) \\in \\mathbb{N}^2$, on a $a^2 \\in \\{0, 1\\} \\pmod{4}$ et $b^2 \\in \\{0, 1\\} \\pmod{4}$, d’où :\n' +
        '$$\n' +
        'a^2 + b^2 \\equiv 0, 1 \\text{ ou } 2 \\pmod{4}.\n' +
        '$$\n' +
        'En particulier, $a^2 + b^2$ ne peut **jamais** être congru à $3$ modulo $4$ : aucun entier de la forme $4q + 3$ n’appartient à $\\Sigma$.\n' +
        'Or $2027 = 4 \\times 506 + 3 \\equiv 3 \\pmod{4}$, donc **$2027 \\notin \\Sigma$**.',
      agregNote:
        'Cette identité, déjà connue de Diophante (IIIe siècle) puis de Brahmagupta (628) et Fibonacci (1225), s’interprète en algèbre moderne par la multiplicativité de la norme $N(a + ib) = a^2 + b^2$ dans l’anneau des **entiers de Gauss** $\\mathbb{Z}[i]$. En CPGE et à l’Agrégation, elle constitue la clé du théorème des deux carrés de Fermat : un nombre premier impair $p$ appartient à $\\Sigma$ si et seulement si $p \\equiv 1 \\pmod{4}$ — et $1105 = 5 \\times 13 \\times 17$ est justement le plus petit entier admettant quatre décompositions distinctes !'
    },

    // -------------------------------------------------------------------------
    // EXP-2 : Nombres complexes — point de vue géométrique, Euler & Moivre
    //         (ex-exp-2-4 à ex-exp-2-9)
    // -------------------------------------------------------------------------
    {
      id: 'ex-exp-2-4',
      level: 'tle-exp',
      chapterId: 'exp-2',
      title: 'Formes algébrique et exponentielle, calcul de puissances',
      difficulty: 1,
      duration: '15 min',
      tags: ['Forme exponentielle', 'Module et argument', 'Puissances'],
      statement:
        '1. Écrire sous forme exponentielle $r\\mathrm{e}^{i\\theta}$ (avec $r > 0$ et $\\theta \\in ]-\\pi\\,;\\, \\pi]$) les nombres complexes suivants :\n' +
        '- $z_1 = 1 + i\\sqrt{3}$\n' +
        '- $z_2 = 1 - i$\n' +
        '- $z_3 = -\\sqrt{3} + i$\n' +
        '- $z_4 = -2i$\n\n' +
        '2. Réciproquement, écrire sous forme algébrique :\n' +
        '$$\n' +
        'w_1 = 4\\mathrm{e}^{-i\\frac{2\\pi}{3}} \\qquad \\text{et} \\qquad w_2 = 3\\sqrt{2}\\,\\mathrm{e}^{i\\frac{3\\pi}{4}}.\n' +
        '$$\n\n' +
        '3. On pose $Z = \\dfrac{1 + i\\sqrt{3}}{1 - i}$.\n' +
        'a) Déterminer la forme exponentielle de $Z$.\n' +
        'b) Calculer la valeur exacte de $Z^{12} = \\left(\\dfrac{1 + i\\sqrt{3}}{1 - i}\\right)^{12}$.\n' +
        'c) Déterminer tous les entiers naturels $n$ tels que $Z^n$ soit un réel strictement positif.',
      hints: [
        'Pour passer de $a + ib$ à $r\\mathrm{e}^{i\\theta}$, commencer par calculer $r = \\sqrt{a^2 + b^2}$, puis factoriser par $r$ pour lire $\\cos\\theta = \\dfrac{a}{r}$ et $\\sin\\theta = \\dfrac{b}{r}$ sur le cercle trigonométrique.',
        'Un nombre complexe non nul $r\\mathrm{e}^{i\\alpha}$ ($r > 0$) est un réel strictement positif si et seulement si son argument $\\alpha$ est un multiple entier de $2\\pi$ ($\\alpha \\equiv 0 \\pmod{2\\pi}$).'
      ],
      solution:
        '**1. Passages à la forme exponentielle**\n\n' +
        '- **$z_1 = 1 + i\\sqrt{3}$ :** $|z_1| = \\sqrt{1^2 + (\\sqrt{3})^2} = 2$, d’où :\n' +
        '$$\n' +
        'z_1 = 2\\left(\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}\\right) = 2\\mathrm{e}^{i\\frac{\\pi}{3}}.\n' +
        '$$\n' +
        '- **$z_2 = 1 - i$ :** $|z_2| = \\sqrt{1^2 + (-1)^2} = \\sqrt{2}$, d’où :\n' +
        '$$\n' +
        'z_2 = \\sqrt{2}\\left(\\frac{\\sqrt{2}}{2} - i\\frac{\\sqrt{2}}{2}\\right) = \\sqrt{2}\\,\\mathrm{e}^{-i\\frac{\\pi}{4}}.\n' +
        '$$\n' +
        '- **$z_3 = -\\sqrt{3} + i$ :** $|z_3| = \\sqrt{(-\\sqrt{3})^2 + 1^2} = 2$, d’où :\n' +
        '$$\n' +
        'z_3 = 2\\left(-\\frac{\\sqrt{3}}{2} + i\\frac{1}{2}\\right) = 2\\mathrm{e}^{i\\frac{5\\pi}{6}}.\n' +
        '$$\n' +
        '- **$z_4 = -2i$ :** $|z_4| = 2$ et $-i = \\mathrm{e}^{-i\\frac{\\pi}{2}}$, donc $z_4 = 2\\mathrm{e}^{-i\\frac{\\pi}{2}}$.\n\n' +
        '**2. Passages à la forme algébrique**\n\n' +
        '- $w_1 = 4\\mathrm{e}^{-i\\frac{2\\pi}{3}} = 4\\left(\\cos\\!\\left(-\\dfrac{2\\pi}{3}\\right) + i\\sin\\!\\left(-\\dfrac{2\\pi}{3}\\right)\\right) = 4\\left(-\\dfrac{1}{2} - i\\dfrac{\\sqrt{3}}{2}\\right) = -2 - 2i\\sqrt{3}$.\n' +
        '- $w_2 = 3\\sqrt{2}\\,\\mathrm{e}^{i\\frac{3\\pi}{4}} = 3\\sqrt{2}\\left(-\\dfrac{\\sqrt{2}}{2} + i\\dfrac{\\sqrt{2}}{2}\\right) = -3 + 3i$.\n\n' +
        '**3. Étude de $Z = \\dfrac{1 + i\\sqrt{3}}{1 - i}$ et de ses puissances**\n\n' +
        'a) En utilisant le quotient des formes exponentielles de $z_1$ et $z_2$ :\n' +
        '$$\n' +
        'Z = \\frac{2\\mathrm{e}^{i\\frac{\\pi}{3}}}{\\sqrt{2}\\,\\mathrm{e}^{-i\\frac{\\pi}{4}}} = \\sqrt{2}\\,\\mathrm{e}^{i\\left(\\frac{\\pi}{3} - \\left(-\\frac{\\pi}{4}\\right)\\right)} = \\sqrt{2}\\,\\mathrm{e}^{i\\frac{7\\pi}{12}}.\n' +
        '$$\n\n' +
        'b) Par la formule de Moivre (puissance d’une forme exponentielle) :\n' +
        '$$\n' +
        'Z^{12} = \\left(\\sqrt{2}\\,\\mathrm{e}^{i\\frac{7\\pi}{12}}\\right)^{12} = (\\sqrt{2})^{12}\\mathrm{e}^{i 7\\pi} = 2^6 \\times (-1) = -64\n' +
        '$$\n' +
        '(car $7\\pi \\equiv \\pi \\pmod{2\\pi}$, donc $\\mathrm{e}^{i 7\\pi} = -1$).\n\n' +
        'c) Pour tout $n \\in \\mathbb{N}$, on a $Z^n = (\\sqrt{2})^n\\,\\mathrm{e}^{i\\frac{7n\\pi}{12}}$ avec $(\\sqrt{2})^n > 0$.\n' +
        'Ainsi, $Z^n$ est un réel strictement positif si et seulement si son argument est multiple de $2\\pi$ :\n' +
        '$$\n' +
        '\\frac{7n\\pi}{12} \\equiv 0 \\pmod{2\\pi} \\iff \\exists k \\in \\mathbb{Z},\\; \\frac{7n}{12} = 2k \\iff \\exists k \\in \\mathbb{Z},\\; 7n = 24k.\n' +
        '$$\n' +
        'Comme $7$ et $24$ sont premiers entre eux (en effet, $7 \\times 7 - 2 \\times 24 = 1$, donc $24 \\mid 7n \\implies 24 \\mid n$), cette condition équivaut à $24 \\mid n$.\n' +
        'Réciproquement, si $n = 24p$ ($p \\in \\mathbb{N}$), alors $Z^{24p} = \\left(Z^{12}\\right)^{2p} = (-64)^{2p} = 4096^p > 0$.\n' +
        'Conclusion : $Z^n \\in \\mathbb{R}_+^*$ si et seulement si **$n$ est un multiple entier naturel de $24$** ($n \\in \\{0, 24, 48, 72, \\dots\\}$).',
      agregNote:
        'Attention au signe de la différence d’arguments dans un quotient : $\\arg(z_1/z_2) = \\arg(z_1) - \\arg(z_2)$, donc ici $\\frac{\\pi}{3} - (-\\frac{\\pi}{4}) = +\\frac{7\\pi}{12}$ ! Et pour vérifier si $Z^n \\in \\mathbb{R}_+^*$, ne confondez jamais $\\arg(Z^n) \\equiv 0 \\pmod{\\pi}$ (qui caractérise $\\mathbb{R}^*$, positifs OU négatifs) avec $\\arg(Z^n) \\equiv 0 \\pmod{2\\pi}$ (qui impose la stricte positivité).'
    },
    {
      id: 'ex-exp-2-5',
      level: 'tle-exp',
      chapterId: 'exp-2',
      title: 'Technique de l’angle moitié : module et argument selon le signe du cosinus',
      difficulty: 2,
      duration: '20 min',
      tags: ['Angle moitié', 'Euler', 'Module et argument'],
      statement:
        '1. Pour tout réel $\\theta$, démontrer à l’aide des formules d’Euler les deux factorisations dites de l’**angle moitié** :\n' +
        '$$\n' +
        '1 + \\mathrm{e}^{i\\theta} = 2\\cos\\!\\left(\\frac{\\theta}{2}\\right)\\mathrm{e}^{i\\frac{\\theta}{2}} \\qquad \\text{et} \\qquad 1 - \\mathrm{e}^{i\\theta} = -2i\\sin\\!\\left(\\frac{\\theta}{2}\\right)\\mathrm{e}^{i\\frac{\\theta}{2}}.\n' +
        '$$\n\n' +
        '2. Soit $\\theta \\in [0\\,;\\, 2\\pi[$. On pose $z(\\theta) = 1 + \\mathrm{e}^{i\\theta}$.\n' +
        'Déterminer le **module** et un **argument** (lorsqu’il existe) de $z(\\theta)$, en prenant grand soin de discuter suivant les valeurs de $\\theta$ dans $[0\\,;\\, 2\\pi[$.\n\n' +
        '3. Généralisation : pour tous réels $a$ et $b$, factoriser $\\mathrm{e}^{ia} + \\mathrm{e}^{ib}$ et $\\mathrm{e}^{ia} - \\mathrm{e}^{ib}$ par $\\mathrm{e}^{i\\frac{a+b}{2}}$.\n\n' +
        '4. **Applications :**\n' +
        'a) Déterminer la forme exponentielle (module et argument principal dans $]-\\pi\\,;\\, \\pi]$) des complexes $u = \\mathrm{e}^{i\\frac{\\pi}{6}} + \\mathrm{e}^{i\\frac{5\\pi}{6}}$ et $v = 1 + \\mathrm{e}^{i\\frac{4\\pi}{3}}$.\n' +
        'b) Retrouver immédiatement la formule trigonométrique $\\cos(a) + \\cos(b) = 2\\cos\\!\\left(\\dfrac{a + b}{2}\\right)\\cos\\!\\left(\\dfrac{a - b}{2}\\right)$.',
      hints: [
        'Pour la question 1, mettre $\\mathrm{e}^{i\\frac{\\theta}{2}}$ en facteur : $1 + \\mathrm{e}^{i\\theta} = \\mathrm{e}^{i\\frac{\\theta}{2}}\\left(\\mathrm{e}^{-i\\frac{\\theta}{2}} + \\mathrm{e}^{i\\frac{\\theta}{2}}\\right)$, puis reconnaître une formule d’Euler.',
        'Piège majeur de la question 2 : un module est toujours **positif ou nul** ! Si $\\cos\\!\\left(\\frac{\\theta}{2}\\right) < 0$, alors $2\\cos\\!\\left(\\frac{\\theta}{2}\\right)\\mathrm{e}^{i\\frac{\\theta}{2}}$ n’est PAS une forme exponentielle : écrire $-1 = \\mathrm{e}^{i\\pi}$ pour basculer le signe moins dans l’argument !'
      ],
      solution:
        '**1. Factorisations par l’angle moitié**\n\n' +
        'Pour tout $\\theta \\in \\mathbb{R}$, factorisons par $\\mathrm{e}^{i\\frac{\\theta}{2}}$ et appliquons les formules d’Euler :\n' +
        '$$\n' +
        '1 + \\mathrm{e}^{i\\theta} = \\mathrm{e}^{i\\frac{\\theta}{2}}\\left(\\mathrm{e}^{-i\\frac{\\theta}{2}} + \\mathrm{e}^{i\\frac{\\theta}{2}}\\right) = 2\\cos\\!\\left(\\frac{\\theta}{2}\\right)\\mathrm{e}^{i\\frac{\\theta}{2}},\n' +
        '$$\n' +
        '$$\n' +
        '1 - \\mathrm{e}^{i\\theta} = \\mathrm{e}^{i\\frac{\\theta}{2}}\\left(\\mathrm{e}^{-i\\frac{\\theta}{2}} - \\mathrm{e}^{i\\frac{\\theta}{2}}\\right) = -2i\\sin\\!\\left(\\frac{\\theta}{2}\\right)\\mathrm{e}^{i\\frac{\\theta}{2}}.\n' +
        '$$\n\n' +
        '**2. Module et argument de $z(\\theta) = 1 + \\mathrm{e}^{i\\theta}$ pour $\\theta \\in [0\\,;\\, 2\\pi[$**\n\n' +
        'Lorsque $\\theta$ parcourt $[0\\,;\\, 2\\pi[$, le demi-angle $\\dfrac{\\theta}{2}$ parcourt $[0\\,;\\, \\pi[$. Le signe de $\\cos\\!\\left(\\dfrac{\\theta}{2}\\right)$ impose trois cas :\n\n' +
        '- **Cas 1 : $\\theta \\in [0\\,;\\, \\pi[$.** Alors $\\dfrac{\\theta}{2} \\in \\left[0\\,;\\, \\dfrac{\\pi}{2}\\right[$, donc $2\\cos\\!\\left(\\dfrac{\\theta}{2}\\right) > 0$. L’écriture précédente est directement la forme exponentielle :\n' +
        '$$\n' +
        '|z(\\theta)| = 2\\cos\\!\\left(\\frac{\\theta}{2}\\right) \\qquad \\text{et} \\qquad \\arg\\bigl(z(\\theta)\\bigr) \\equiv \\frac{\\theta}{2} \\pmod{2\\pi}.\n' +
        '$$\n\n' +
        '- **Cas 2 : $\\theta = \\pi$.** Alors $z(\\pi) = 1 + \\mathrm{e}^{i\\pi} = 1 - 1 = 0$. Son module est nul et $0$ **n’admet pas d’argument**.\n\n' +
        '- **Cas 3 : $\\theta \\in ]\\pi\\,;\\, 2\\pi[$.** Alors $\\dfrac{\\theta}{2} \\in \\left]\\dfrac{\\pi}{2}\\,;\\, \\pi\\right[$, donc $\\cos\\!\\left(\\dfrac{\\theta}{2}\\right) < 0$ et $-2\\cos\\!\\left(\\dfrac{\\theta}{2}\\right) > 0$. En utilisant $-1 = \\mathrm{e}^{-i\\pi}$ (ou $\\mathrm{e}^{i\\pi}$), on obtient :\n' +
        '$$\n' +
        'z(\\theta) = \\left(-2\\cos\\!\\left(\\frac{\\theta}{2}\\right)\\right)\\mathrm{e}^{-i\\pi}\\mathrm{e}^{i\\frac{\\theta}{2}} = \\left(-2\\cos\\!\\left(\\frac{\\theta}{2}\\right)\\right)\\mathrm{e}^{i\\left(\\frac{\\theta}{2} - \\pi\\right)}.\n' +
        '$$\n' +
        'Par conséquent :\n' +
        '$$\n' +
        '|z(\\theta)| = -2\\cos\\!\\left(\\frac{\\theta}{2}\\right) = 2\\left|\\cos\\!\\left(\\frac{\\theta}{2}\\right)\\right| \\qquad \\text{et} \\qquad \\arg\\bigl(z(\\theta)\\bigr) \\equiv \\frac{\\theta}{2} - \\pi \\equiv \\frac{\\theta}{2} + \\pi \\pmod{2\\pi}.\n' +
        '$$\n\n' +
        '**3. Factorisation de $\\mathrm{e}^{ia} \\pm \\mathrm{e}^{ib}$**\n\n' +
        'Pour tous réels $a$ et $b$, comme $a - \\dfrac{a + b}{2} = \\dfrac{a - b}{2}$ et $b - \\dfrac{a + b}{2} = -\\dfrac{a - b}{2}$ :\n' +
        '$$\n' +
        '\\mathrm{e}^{ia} + \\mathrm{e}^{ib} = \\mathrm{e}^{i\\frac{a+b}{2}}\\left(\\mathrm{e}^{i\\frac{a-b}{2}} + \\mathrm{e}^{-i\\frac{a-b}{2}}\\right) = 2\\cos\\!\\left(\\frac{a - b}{2}\\right)\\mathrm{e}^{i\\frac{a+b}{2}},\n' +
        '$$\n' +
        '$$\n' +
        '\\mathrm{e}^{ia} - \\mathrm{e}^{ib} = \\mathrm{e}^{i\\frac{a+b}{2}}\\left(\\mathrm{e}^{i\\frac{a-b}{2}} - \\mathrm{e}^{-i\\frac{a-b}{2}}\\right) = 2i\\sin\\!\\left(\\frac{a - b}{2}\\right)\\mathrm{e}^{i\\frac{a+b}{2}}.\n' +
        '$$\n\n' +
        '**4. Applications**\n\n' +
        'a) - **Pour $u = \\mathrm{e}^{i\\frac{\\pi}{6}} + \\mathrm{e}^{i\\frac{5\\pi}{6}}$ :** ici $\\dfrac{a + b}{2} = \\dfrac{\\pi}{2}$ et $\\dfrac{a - b}{2} = -\\dfrac{\\pi}{3}$. Donc :\n' +
        '$$\n' +
        'u = 2\\cos\\!\\left(-\\frac{\\pi}{3}\\right)\\mathrm{e}^{i\\frac{\\pi}{2}} = 2 \\times \\frac{1}{2}\\,\\mathrm{e}^{i\\frac{\\pi}{2}} = \\mathrm{e}^{i\\frac{\\pi}{2}}.\n' +
        '$$\n' +
        '*(Vérification : $\\left(\\frac{\\sqrt{3}}{2} + \\frac{i}{2}\\right) + \\left(-\\frac{\\sqrt{3}}{2} + \\frac{i}{2}\\right) = i = \\mathrm{e}^{i\\frac{\\pi}{2}}$.)*\n\n' +
        '- **Pour $v = 1 + \\mathrm{e}^{i\\frac{4\\pi}{3}}$ :** ici $\\theta = \\dfrac{4\\pi}{3} \\in ]\\pi\\,;\\, 2\\pi[$ (Cas 3 de la question 2 !). On a $\\dfrac{\\theta}{2} = \\dfrac{2\\pi}{3}$ et $\\cos\\!\\left(\\dfrac{2\\pi}{3}\\right) = -\\dfrac{1}{2} < 0$. D’où :\n' +
        '$$\n' +
        '|v| = -2\\left(-\\frac{1}{2}\\right) = 1 \\qquad \\text{et} \\qquad \\arg(v) \\equiv \\frac{2\\pi}{3} - \\pi = -\\frac{\\pi}{3} \\pmod{2\\pi},\n' +
        '$$\n' +
        'soit **$v = \\mathrm{e}^{-i\\frac{\\pi}{3}}$**.\n' +
        '*(Vérification : $1 + \\left(-\\frac{1}{2} - i\\frac{\\sqrt{3}}{2}\\right) = \\frac{1}{2} - i\\frac{\\sqrt{3}}{2} = \\mathrm{e}^{-i\\frac{\\pi}{3}}$.)*\n\n' +
        'b) En prenant la partie réelle des deux membres de $\\mathrm{e}^{ia} + \\mathrm{e}^{ib} = 2\\cos\\!\\left(\\dfrac{a - b}{2}\\right)\\mathrm{e}^{i\\frac{a+b}{2}}$, on obtient directement :\n' +
        '$$\n' +
        '\\cos(a) + \\cos(b) = 2\\cos\\!\\left(\\frac{a - b}{2}\\right)\\cos\\!\\left(\\frac{a + b}{2}\\right).\n' +
        '$$',
      agregNote:
        'C’est l’un des pièges les plus célèbres des écrits et oraux de concours (et du Bac Expertes) : écrire sans réfléchir que $|1 + \\mathrm{e}^{i\\theta}| = 2\\cos(\\theta/2)$ coûte presque tous les points de la question dès que $\\cos(\\theta/2)$ peut être négatif ! Vérifiez toujours le signe du facteur réel devant l’exponentielle avant d’annoncer module et argument.'
    },
    {
      id: 'ex-exp-2-6',
      level: 'tle-exp',
      chapterId: 'exp-2',
      title: 'Formules d’Euler : linéarisation de $\\sin^4(\\theta)$, $\\sin^5(\\theta)$ et intégrales',
      difficulty: 2,
      duration: '20 min',
      tags: ['Euler', 'Linéarisation', 'Calcul intégral'],
      statement:
        'Soit $\\theta \\in \\mathbb{R}$.\n\n' +
        '1. À l’aide des formules d’Euler et du binôme de Newton, linéariser $\\sin^4(\\theta)$.\n' +
        'Vérifier la formule obtenue pour $\\theta = 0$, $\\theta = \\dfrac{\\pi}{4}$ et $\\theta = \\dfrac{\\pi}{2}$.\n\n' +
        '2. En déduire la valeur exacte des deux intégrales :\n' +
        '$$\n' +
        'I = \\int_0^{\\frac{\\pi}{2}} \\sin^4(\\theta)\\,\\mathrm{d}\\theta \\qquad \\text{et} \\qquad J = \\int_0^{\\frac{\\pi}{3}} \\sin^4(\\theta)\\,\\mathrm{d}\\theta.\n' +
        '$$\n\n' +
        '3. Linéariser de même $\\sin^5(\\theta)$, puis en déduire la valeur exacte de $K = \\displaystyle\\int_0^{\\frac{\\pi}{2}} \\sin^5(\\theta)\\,\\mathrm{d}\\theta$.',
      hints: [
        'Pour $\\sin^4(\\theta)$, utiliser $\\sin(\\theta) = \\dfrac{\\mathrm{e}^{i\\theta} - \\mathrm{e}^{-i\\theta}}{2i}$ et ne pas oublier que $(2i)^4 = 16i^4 = 16$ (positif !), tandis que pour $\\sin^5(\\theta)$, $(2i)^5 = 32i$.',
        'Regrouper les termes conjugués deux à deux : $\\mathrm{e}^{ik\\theta} + \\mathrm{e}^{-ik\\theta} = 2\\cos(k\\theta)$ (pour une puissance paire de $\\sin$) et $\\mathrm{e}^{ik\\theta} - \\mathrm{e}^{-ik\\theta} = 2i\\sin(k\\theta)$ (pour une puissance impaire de $\\sin$).'
      ],
      solution:
        '**1. Linéarisation de $\\sin^4(\\theta)$**\n\n' +
        'Par la formule d’Euler $\\sin(\\theta) = \\dfrac{\\mathrm{e}^{i\\theta} - \\mathrm{e}^{-i\\theta}}{2i}$ et comme $(2i)^4 = 16$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\sin^4(\\theta) &= \\left(\\frac{\\mathrm{e}^{i\\theta} - \\mathrm{e}^{-i\\theta}}{2i}\\right)^4 = \\frac{1}{16}\\left(\\mathrm{e}^{4i\\theta} - 4\\mathrm{e}^{2i\\theta} + 6 - 4\\mathrm{e}^{-2i\\theta} + \\mathrm{e}^{-4i\\theta}\\right) \\\\\n' +
        '&= \\frac{1}{16}\\Bigl(\\left(\\mathrm{e}^{4i\\theta} + \\mathrm{e}^{-4i\\theta}\\right) - 4\\left(\\mathrm{e}^{2i\\theta} + \\mathrm{e}^{-2i\\theta}\\right) + 6\\Bigr) \\\\\n' +
        '&= \\frac{1}{16}\\Bigl(2\\cos(4\\theta) - 8\\cos(2\\theta) + 6\\Bigr) \\\\\n' +
        '&= \\frac{1}{8}\\cos(4\\theta) - \\frac{1}{2}\\cos(2\\theta) + \\frac{3}{8}.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '**Vérifications :**\n' +
        '- En $\\theta = 0$ : $\\dfrac{1}{8}(1) - \\dfrac{1}{2}(1) + \\dfrac{3}{8} = 0 = \\sin^4(0)$.\n' +
        '- En $\\theta = \\dfrac{\\pi}{4}$ : $\\dfrac{1}{8}(-1) - \\dfrac{1}{2}(0) + \\dfrac{3}{8} = \\dfrac{1}{4} = \\left(\\dfrac{\\sqrt{2}}{2}\\right)^4$.\n' +
        '- En $\\theta = \\dfrac{\\pi}{2}$ : $\\dfrac{1}{8}(1) - \\dfrac{1}{2}(-1) + \\dfrac{3}{8} = 1 = \\sin^4\\!\\left(\\dfrac{\\pi}{2}\\right)$.\n\n' +
        '**2. Calcul des intégrales $I$ et $J$**\n\n' +
        'Une primitive sur $\\mathbb{R}$ de $\\theta \\mapsto \\sin^4(\\theta)$ est :\n' +
        '$$\n' +
        'F(\\theta) = \\frac{\\sin(4\\theta)}{32} - \\frac{\\sin(2\\theta)}{4} + \\frac{3\\theta}{8}.\n' +
        '$$\n' +
        '- **Calcul de $I$ :** comme $F(0) = 0$ et $\\sin(2\\pi) = \\sin(\\pi) = 0$,\n' +
        '$$\n' +
        'I = F\\!\\left(\\frac{\\pi}{2}\\right) - F(0) = \\frac{3}{8} \\times \\frac{\\pi}{2} = \\frac{3\\pi}{16}.\n' +
        '$$\n' +
        '- **Calcul de $J$ :** en utilisant $\\sin\\!\\left(\\dfrac{4\\pi}{3}\\right) = -\\dfrac{\\sqrt{3}}{2}$ et $\\sin\\!\\left(\\dfrac{2\\pi}{3}\\right) = \\dfrac{\\sqrt{3}}{2}$,\n' +
        '$$\n' +
        'J = F\\!\\left(\\frac{\\pi}{3}\\right) - F(0) = \\frac{-\\sqrt{3}/2}{32} - \\frac{\\sqrt{3}/2}{4} + \\frac{3}{8} \\times \\frac{\\pi}{3} = \\frac{\\pi}{8} - \\frac{\\sqrt{3}}{64} - \\frac{8\\sqrt{3}}{64} = \\frac{\\pi}{8} - \\frac{9\\sqrt{3}}{64}.\n' +
        '$$\n\n' +
        '**3. Linéarisation de $\\sin^5(\\theta)$ et calcul de $K$**\n\n' +
        'Avec les coefficients binomiaux $(1, 5, 10, 10, 5, 1)$ et $(2i)^5 = 32i$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\sin^5(\\theta) &= \\frac{1}{32i}\\left(\\mathrm{e}^{5i\\theta} - 5\\mathrm{e}^{3i\\theta} + 10\\mathrm{e}^{i\\theta} - 10\\mathrm{e}^{-i\\theta} + 5\\mathrm{e}^{-3i\\theta} - \\mathrm{e}^{-5i\\theta}\\right) \\\\\n' +
        '&= \\frac{1}{32i}\\Bigl(\\left(\\mathrm{e}^{5i\\theta} - \\mathrm{e}^{-5i\\theta}\\right) - 5\\left(\\mathrm{e}^{3i\\theta} - \\mathrm{e}^{-3i\\theta}\\right) + 10\\left(\\mathrm{e}^{i\\theta} - \\mathrm{e}^{-i\\theta}\\right)\\Bigr) \\\\\n' +
        '&= \\frac{1}{32i}\\Bigl(2i\\sin(5\\theta) - 10i\\sin(3\\theta) + 20i\\sin(\\theta)\\Bigr) \\\\\n' +
        '&= \\frac{1}{16}\\sin(5\\theta) - \\frac{5}{16}\\sin(3\\theta) + \\frac{5}{8}\\sin(\\theta).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '*(Vérification en $\\theta = \\frac{\\pi}{6}$ : $\\frac{1}{16}\\cdot\\frac{1}{2} - \\frac{5}{16}\\cdot 1 + \\frac{5}{8}\\cdot\\frac{1}{2} = \\frac{1}{32} = \\sin^5(\\frac{\\pi}{6})$.)*\n\n' +
        'Calculons alors $K$ en intégrant terme à terme :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'K &= \\int_0^{\\frac{\\pi}{2}} \\left(\\frac{1}{16}\\sin(5\\theta) - \\frac{5}{16}\\sin(3\\theta) + \\frac{5}{8}\\sin(\\theta)\\right)\\mathrm{d}\\theta \\\\\n' +
        '&= \\left[-\\frac{\\cos(5\\theta)}{80} + \\frac{5\\cos(3\\theta)}{48} - \\frac{5\\cos(\\theta)}{8}\\right]_0^{\\frac{\\pi}{2}}.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'En $\\theta = \\dfrac{\\pi}{2}$, tous les cosinus $\\cos\\!\\left(\\frac{5\\pi}{2}\\right)$, $\\cos\\!\\left(\\frac{3\\pi}{2}\\right)$ et $\\cos\\!\\left(\\frac{\\pi}{2}\\right)$ sont nuls ; en $\\theta = 0$, ils valent $1$. Donc :\n' +
        '$$\n' +
        'K = 0 - \\left(-\\frac{1}{80} + \\frac{5}{48} - \\frac{5}{8}\\right) = \\frac{1}{80} - \\frac{5}{48} + \\frac{5}{8} = \\frac{3 - 25 + 150}{240} = \\frac{128}{240} = \\frac{8}{15}.\n' +
        '$$',
      agregNote:
        'Contrôle instantané par la parité : $\\sin^4$ est paire, donc sa linéarisation ne contient que des $\\cos(k\\theta)$ ; $\\sin^5$ est impaire, donc sa linéarisation ne contient que des $\\sin(k\\theta)$. Remarquez aussi qu’on retrouve les intégrales de Wallis $W_4 = \\frac{3\\pi}{16}$ et $W_5 = \\frac{8}{15}$, cette fois sans aucune intégration par parties !'
    },
    {
      id: 'ex-exp-2-7',
      level: 'tle-exp',
      chapterId: 'exp-2',
      title: 'Formule de Moivre, polynômes de Tchebychev et valeurs exactes en $\\frac{\\pi}{8}$',
      difficulty: 3,
      duration: '25 min',
      tags: ['Moivre', 'Tchebychev', 'Trigonométrie'],
      statement:
        '1. À l’aide de la formule de Moivre $(\\cos\\theta + i\\sin\\theta)^4 = \\cos(4\\theta) + i\\sin(4\\theta)$ et du binôme de Newton, exprimer $\\cos(4\\theta)$ et $\\sin(4\\theta)$ en fonction de $\\cos(\\theta)$ et $\\sin(\\theta)$.\n\n' +
        '2. En utilisant l’identité $\\sin^2(\\theta) = 1 - \\cos^2(\\theta)$, démontrer que pour tout réel $\\theta$ :\n' +
        '$$\n' +
        '\\cos(4\\theta) = 8\\cos^4(\\theta) - 8\\cos^2(\\theta) + 1 \\qquad \\text{et} \\qquad \\sin(4\\theta) = \\sin(\\theta)\\bigl(8\\cos^3(\\theta) - 4\\cos(\\theta)\\bigr).\n' +
        '$$\n' +
        '*(Le polynôme $T_4(X) = 8X^4 - 8X^2 + 1$ est le quatrième polynôme de Tchebychev de première espèce.)*\n\n' +
        '3. **Application :** on considère l’équation polynomiale $(E) : 8X^4 - 8X^2 + 1 = 0$ dans $\\mathbb{R}$.\n' +
        'a) Déterminer quatre valeurs distinctes de $\\theta \\in [0\\,;\\, \\pi]$ telles que $\\cos(4\\theta) = 0$, et en déduire que les quatre solutions de $(E)$ sont $\\cos\\!\\left(\\dfrac{\\pi}{8}\\right)$, $\\cos\\!\\left(\\dfrac{3\\pi}{8}\\right)$, $\\cos\\!\\left(\\dfrac{5\\pi}{8}\\right)$ et $\\cos\\!\\left(\\dfrac{7\\pi}{8}\\right)$.\n' +
        'b) Résoudre algébriquement l’équation bicarrée $(E)$ en posant $Y = X^2$.\n' +
        'c) En comparant les deux expressions des solutions, déterminer les valeurs exactes de $\\cos\\!\\left(\\dfrac{\\pi}{8}\\right)$ et $\\cos\\!\\left(\\dfrac{3\\pi}{8}\\right)$.',
      hints: [
        'Pour la question 1, développer $(\\cos\\theta + i\\sin\\theta)^4$ avec la ligne $(1, 4, 6, 4, 1)$ du triangle de Pascal puis séparer soigneusement partie réelle et partie imaginaire.',
        'Pour la question 3.c, classer les quatre cosinus dans l’ordre décroissant sur $[0\\,;\\, \\pi]$ (la fonction cosinus y est strictement décroissante) et les faire correspondre aux quatre racines algébriques ordonnées.'
      ],
      solution:
        '**1. Développement par la formule de Moivre**\n\n' +
        'Pour tout $\\theta \\in \\mathbb{R}$, la formule de Moivre et le binôme de Newton donnent :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\cos(4\\theta) + i\\sin(4\\theta) &= (\\cos\\theta + i\\sin\\theta)^4 \\\\\n' +
        '&= \\cos^4\\theta + 4i\\cos^3\\theta\\sin\\theta + 6i^2\\cos^2\\theta\\sin^2\\theta + 4i^3\\cos\\theta\\sin^3\\theta + i^4\\sin^4\\theta \\\\\n' +
        '&= \\left(\\cos^4\\theta - 6\\cos^2\\theta\\sin^2\\theta + \\sin^4\\theta\\right) + i\\left(4\\cos^3\\theta\\sin\\theta - 4\\cos\\theta\\sin^3\\theta\\right).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Par identification des parties réelle et imaginaire :\n' +
        '$$\n' +
        '\\cos(4\\theta) = \\cos^4\\theta - 6\\cos^2\\theta\\sin^2\\theta + \\sin^4\\theta \\qquad \\text{et} \\qquad \\sin(4\\theta) = 4\\cos^3\\theta\\sin\\theta - 4\\cos\\theta\\sin^3\\theta.\n' +
        '$$\n\n' +
        '**2. Expression en polynômes de $\\cos\\theta$ (Tchebychev)**\n\n' +
        'Substituons $\\sin^2\\theta = 1 - \\cos^2\\theta$ dans chacune des deux égalités :\n' +
        '- Pour $\\cos(4\\theta)$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\cos(4\\theta) &= \\cos^4\\theta - 6\\cos^2\\theta(1 - \\cos^2\\theta) + (1 - \\cos^2\\theta)^2 \\\\\n' +
        '&= \\cos^4\\theta - 6\\cos^2\\theta + 6\\cos^4\\theta + 1 - 2\\cos^2\\theta + \\cos^4\\theta \\\\\n' +
        '&= 8\\cos^4\\theta - 8\\cos^2\\theta + 1.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '- Pour $\\sin(4\\theta)$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\sin(4\\theta) &= 4\\cos\\theta\\sin\\theta\\left(\\cos^2\\theta - \\sin^2\\theta\\right) = 4\\cos\\theta\\sin\\theta\\left(2\\cos^2\\theta - 1\\right) \\\\\n' +
        '&= \\sin(\\theta)\\bigl(8\\cos^3(\\theta) - 4\\cos(\\theta)\\bigr).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '*(Vérification en $\\theta = \\frac{\\pi}{4}$ : $\\cos(\\pi) = -1$ et $8(\\frac{1}{4}) - 8(\\frac{1}{2}) + 1 = -1$ ; en $\\theta = \\frac{\\pi}{6}$ : $\\sin(\\frac{2\\pi}{3}) = \\frac{\\sqrt{3}}{2}$ et $\\frac{1}{2}(8 \\cdot \\frac{3\\sqrt{3}}{8} - 4 \\cdot \\frac{\\sqrt{3}}{2}) = \\frac{\\sqrt{3}}{2}$.)*\n\n' +
        '**3. Racines de $T_4$ et valeurs exactes de $\\cos\\!\\left(\\dfrac{\\pi}{8}\\right)$ et $\\cos\\!\\left(\\dfrac{3\\pi}{8}\\right)$**\n\n' +
        'a) Résolvons $\\cos(4\\theta) = 0$ pour $\\theta \\in [0\\,;\\, \\pi]$ :\n' +
        '$$\n' +
        '\\cos(4\\theta) = 0 \\iff 4\\theta \\equiv \\frac{\\pi}{2} \\pmod{\\pi} \\iff \\exists k \\in \\mathbb{Z},\\; \\theta = \\frac{\\pi}{8} + k\\frac{\\pi}{4}.\n' +
        '$$\n' +
        'Les valeurs appartenant à $[0\\,;\\, \\pi]$ correspondent à $k \\in \\{0, 1, 2, 3\\}$, soit :\n' +
        '$$\n' +
        '\\theta_0 = \\frac{\\pi}{8}, \\qquad \\theta_1 = \\frac{3\\pi}{8}, \\qquad \\theta_2 = \\frac{5\\pi}{8}, \\qquad \\theta_3 = \\frac{7\\pi}{8}.\n' +
        '$$\n' +
        'Comme $T_4(\\cos\\theta_k) = \\cos(4\\theta_k) = 0$, les quatre nombres $\\cos\\!\\left(\\frac{\\pi}{8}\\right), \\cos\\!\\left(\\frac{3\\pi}{8}\\right), \\cos\\!\\left(\\frac{5\\pi}{8}\\right), \\cos\\!\\left(\\frac{7\\pi}{8}\\right)$ sont racines de $T_4$. La fonction cosinus étant strictement décroissante sur $[0\\,;\\, \\pi]$, ces quatre racines sont **deux à deux distinctes**. Or un polynôme de degré $4$ possède au plus $4$ racines : ce sont donc **exactement** les quatre solutions de $(E)$.\n\n' +
        'b) Posons $Y = X^2 \\ge 0$. L’équation devient $8Y^2 - 8Y + 1 = 0$, de discriminant $\\Delta = (-8)^2 - 4 \\times 8 \\times 1 = 32 = (4\\sqrt{2})^2$. On obtient :\n' +
        '$$\n' +
        'Y_1 = \\frac{8 + 4\\sqrt{2}}{16} = \\frac{2 + \\sqrt{2}}{4} > 0 \\qquad \\text{et} \\qquad Y_2 = \\frac{8 - 4\\sqrt{2}}{16} = \\frac{2 - \\sqrt{2}}{4} > 0.\n' +
        '$$\n' +
        'Les quatre solutions réelles de $(E)$, rangées par ordre décroissant, sont donc :\n' +
        '$$\n' +
        '\\frac{\\sqrt{2 + \\sqrt{2}}}{2} > \\frac{\\sqrt{2 - \\sqrt{2}}}{2} > -\\frac{\\sqrt{2 - \\sqrt{2}}}{2} > -\\frac{\\sqrt{2 + \\sqrt{2}}}{2}.\n' +
        '$$\n\n' +
        'c) Par décroissance stricte de $\\cos$ sur $[0\\,;\\, \\pi]$, on a également :\n' +
        '$$\n' +
        '\\cos\\!\\left(\\frac{\\pi}{8}\\right) > \\cos\\!\\left(\\frac{3\\pi}{8}\\right) > \\cos\\!\\left(\\frac{5\\pi}{8}\\right) > \\cos\\!\\left(\\frac{7\\pi}{8}\\right).\n' +
        '$$\n' +
        'En identifiant les deux listes ordonnées :\n' +
        '$$\n' +
        '\\cos\\!\\left(\\frac{\\pi}{8}\\right) = \\frac{\\sqrt{2 + \\sqrt{2}}}{2} \\qquad \\text{et} \\qquad \\cos\\!\\left(\\frac{3\\pi}{8}\\right) = \\frac{\\sqrt{2 - \\sqrt{2}}}{2}.\n' +
        '$$',
      agregNote:
        'Plus généralement, la formule de Moivre montre que pour tout entier $n \\ge 0$, il existe un unique polynôme $T_n \\in \\mathbb{R}[X]$ de degré $n$ tel que $\\cos(n\\theta) = T_n(\\cos\\theta)$ : ce sont les **polynômes de Tchebychev**, omniprésents en analyse numérique (interpolation polynomiale optimale sans phénomène de Runge) et aux concours CPGE !'
    },
    {
      id: 'ex-exp-2-8',
      level: 'tle-exp',
      chapterId: 'exp-2',
      title: 'Inégalité triangulaire, cas d’égalité et identité du parallélogramme',
      difficulty: 3,
      duration: '25 min',
      tags: ['Inégalité triangulaire', 'Module', 'Parallélogramme', 'Cas d’égalité'],
      statement:
        '1. **Identité du parallélogramme :** Pour tous $z_1, z_2 \\in \\mathbb{C}$, développer $|z_1 + z_2|^2$ et $|z_1 - z_2|^2$ à l’aide de la relation $|w|^2 = w\\overline{w}$, puis démontrer que :\n' +
        '$$\n' +
        '|z_1 + z_2|^2 + |z_1 - z_2|^2 = 2\\bigl(|z_1|^2 + |z_2|^2\\bigr).\n' +
        '$$\n' +
        'Donner une interprétation géométrique de cette identité dans un parallélogramme $OACB$.\n\n' +
        '2. **Inégalité triangulaire et cas d’égalité :**\n' +
        'a) Démontrer que pour tout $w \\in \\mathbb{C}$, $\\operatorname{Re}(w) \\le |w|$, avec égalité si et seulement si $w \\in \\mathbb{R}_+$ (c’est-à-dire $w$ est un réel positif ou nul).\n' +
        'b) En déduire l’**inégalité triangulaire** :\n' +
        '$$\n' +
        '\\forall (z_1, z_2) \\in \\mathbb{C}^2, \\qquad |z_1 + z_2| \\le |z_1| + |z_2|,\n' +
        '$$\n' +
        'et démontrer que l’égalité $|z_1 + z_2| = |z_1| + |z_2|$ a lieu si et seulement si $z_1 \\overline{z_2} \\in \\mathbb{R}_+$, c’est-à-dire si et seulement si $z_2 = 0$ ou il existe $\\lambda \\in \\mathbb{R}_+$ tel que $z_1 = \\lambda z_2$.\n\n' +
        '3. En déduire la seconde inégalité triangulaire : pour tous $z_1, z_2 \\in \\mathbb{C}$, $\\bigl||z_1| - |z_2|\\bigr| \\le |z_1 - z_2|$.\n\n' +
        '4. **Application :** résoudre dans $\\mathbb{C}$ l’équation $|z - 1| + |z - 5| = 4$ et interpréter géométriquement l’ensemble des solutions.',
      hints: [
        'Pour la question 1, utiliser $(z_1 + z_2)(\\overline{z_1} + \\overline{z_2}) = |z_1|^2 + |z_2|^2 + 2\\operatorname{Re}(z_1\\overline{z_2})$, car $z_1\\overline{z_2} + \\overline{z_1}z_2 = 2\\operatorname{Re}(z_1\\overline{z_2})$.',
        'Pour la question 4, remarquer que $(z - 1) + (5 - z) = 4$ et appliquer le cas d’égalité de l’inégalité triangulaire aux deux complexes $u = z - 1$ et $v = 5 - z$ !'
      ],
      solution:
        '**1. Identité du parallélogramme**\n\n' +
        'Soient $z_1, z_2 \\in \\mathbb{C}$. Développons $|z_1 + z_2|^2$ et $|z_1 - z_2|^2$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '|z_1 + z_2|^2 &= (z_1 + z_2)(\\overline{z_1} + \\overline{z_2}) = |z_1|^2 + |z_2|^2 + z_1\\overline{z_2} + \\overline{z_1\\overline{z_2}} = |z_1|^2 + |z_2|^2 + 2\\operatorname{Re}(z_1\\overline{z_2}), \\\\\n' +
        '|z_1 - z_2|^2 &= (z_1 - z_2)(\\overline{z_1} - \\overline{z_2}) = |z_1|^2 + |z_2|^2 - 2\\operatorname{Re}(z_1\\overline{z_2}).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'En additionnant ces deux égalités membre à membre, les termes croisés s’éliminent et l’on obtient l’**identité du parallélogramme** :\n' +
        '$$\n' +
        '|z_1 + z_2|^2 + |z_1 - z_2|^2 = 2\\bigl(|z_1|^2 + |z_2|^2\\bigr).\n' +
        '$$\n' +
        '*Interprétation géométrique :* si $A(z_1)$, $B(z_2)$ et $C(z_1 + z_2)$, alors $\\overrightarrow{OC} = \\overrightarrow{OA} + \\overrightarrow{OB}$, donc $OACB$ est un parallélogramme. Les diagonales mesurent $OC = |z_1 + z_2|$ et $AB = |z_2 - z_1| = |z_1 - z_2|$, tandis que les côtés mesurent $OA = |z_1|$ et $OB = |z_2|$. L’identité signifie que **dans tout parallélogramme, la somme des carrés des deux diagonales est égale à la somme des carrés des quatre côtés** ($OC^2 + AB^2 = 2OA^2 + 2OB^2$).\n\n' +
        '**2. Inégalité triangulaire et cas d’égalité**\n\n' +
        'a) Soit $w = x + iy \\in \\mathbb{C}$ ($x, y \\in \\mathbb{R}$). On a :\n' +
        '$$\n' +
        '\\operatorname{Re}(w) = x \\le |x| = \\sqrt{x^2} \\le \\sqrt{x^2 + y^2} = |w|.\n' +
        '$$\n' +
        'Il y a égalité $\\operatorname{Re}(w) = |w|$ si et seulement si les deux inégalités sont des égalités simultanément, soit $x = |x|$ (c’est-à-dire $x \\ge 0$) **et** $\\sqrt{x^2} = \\sqrt{x^2 + y^2}$ (c’est-à-dire $y = 0$), ce qui équivaut exactement à **$w \\in \\mathbb{R}_+$**.\n\n' +
        'b) Soient $z_1, z_2 \\in \\mathbb{C}$. D’après les questions 1 et 2.a appliquées à $w = z_1\\overline{z_2}$ (en notant $|z_1\\overline{z_2}| = |z_1||\\overline{z_2}| = |z_1||z_2|$) :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '|z_1 + z_2|^2 &= |z_1|^2 + |z_2|^2 + 2\\operatorname{Re}(z_1\\overline{z_2}) \\\\\n' +
        '&\\le |z_1|^2 + |z_2|^2 + 2|z_1||z_2| = (|z_1| + |z_2|)^2.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Les deux membres étant positifs ou nuls, la croissance stricte de la fonction racine carrée sur $[0\\,;\\, +\\infty[$ entraîne :\n' +
        '$$\n' +
        '|z_1 + z_2| \\le |z_1| + |z_2|.\n' +
        '$$\n' +
        'De plus, l’égalité $|z_1 + z_2| = |z_1| + |z_2|$ équivaut à $|z_1 + z_2|^2 = (|z_1| + |z_2|)^2$, soit $\\operatorname{Re}(z_1\\overline{z_2}) = |z_1\\overline{z_2}|$, c’est-à-dire $z_1\\overline{z_2} \\in \\mathbb{R}_+$.\n' +
        '- Si $z_2 = 0$, cette condition est automatiquement vérifiée ($0 \\in \\mathbb{R}_+$).\n' +
        '- Si $z_2 \\neq 0$, alors $|z_2|^2 > 0$, donc $z_1\\overline{z_2} \\in \\mathbb{R}_+ \\iff \\dfrac{z_1}{z_2} = \\dfrac{z_1\\overline{z_2}}{|z_2|^2} \\in \\mathbb{R}_+ \\iff \\exists \\lambda \\in \\mathbb{R}_+,\\; z_1 = \\lambda z_2$.\n' +
        '*(Géométriquement : les vecteurs d’affixes $z_1$ et $z_2$ sont colinéaires et **de même sens**.)*\n\n' +
        '**3. Seconde inégalité triangulaire**\n\n' +
        'Appliquons l’inégalité triangulaire à $z_1 = (z_1 - z_2) + z_2$ :\n' +
        '$$\n' +
        '|z_1| \\le |z_1 - z_2| + |z_2| \\implies |z_1| - |z_2| \\le |z_1 - z_2|.\n' +
        '$$\n' +
        'En échangeant les rôles de $z_1$ et $z_2$ (et comme $|z_2 - z_1| = |z_1 - z_2|$), on obtient aussi $|z_2| - |z_1| \\le |z_1 - z_2|$.\n' +
        'Réunissant ces deux inégalités, il vient :\n' +
        '$$\n' +
        '\\bigl||z_1| - |z_2|\\bigr| \\le |z_1 - z_2|.\n' +
        '$$\n\n' +
        '**4. Résolution de $|z - 1| + |z - 5| = 4$**\n\n' +
        'Posons $u = z - 1$ et $v = 5 - z$. On a $|v| = |z - 5|$ et $u + v = 4$, donc $|u + v| = 4$. L’équation s’écrit exactement comme le **cas d’égalité** de l’inégalité triangulaire :\n' +
        '$$\n' +
        '|u| + |v| = |u + v|.\n' +
        '$$\n' +
        'D’après la question 2.b, cela équivaut à : $v = 0$ (c’est-à-dire $z = 5$) ou il existe $\\lambda \\in \\mathbb{R}_+$ tel que $u = \\lambda v$.\n' +
        'Résolvons $z - 1 = \\lambda(5 - z)$ pour $\\lambda \\ge 0$ :\n' +
        '$$\n' +
        '(1 + \\lambda)z = 1 + 5\\lambda \\iff z = \\frac{1 + 5\\lambda}{1 + \\lambda} = 5 - \\frac{4}{1 + \\lambda}.\n' +
        '$$\n' +
        'Lorsque $\\lambda$ décrit $[0\\,;\\, +\\infty[$, $\\dfrac{4}{1 + \\lambda}$ décrit $]0\\,;\\, 4]$, donc $z$ décrit l’intervalle réel $[1\\,;\\, 5[$. En adjoignant le cas $z = 5$, l’ensemble des solutions est **l’intervalle réel $[1\\,;\\, 5]$**.\n' +
        '*Interprétation géométrique :* en notant $A(1)$ et $B(5)$, l’équation se lit $AM + BM = AB = 4$, ce qui caractérise le **segment $[AB]$** !',
      agregNote:
        'En analyse fonctionnelle (niveau L3/Agrégation), le théorème de Jordan–von Neumann établit que l’identité du parallélogramme caractérise exactement les normes issues d’un produit scalaire (espaces préhilbertiens). Quant au cas d’égalité de l’inégalité triangulaire, exigez toujours $\\lambda \\ge 0$ (même sens) et non simplement la colinéarité : pour $z_1 = 1$ et $z_2 = -1$, on a $|z_1 + z_2| = 0 < 2 = |z_1| + |z_2|$ !'
    },
    {
      id: 'ex-exp-2-9',
      level: 'tle-exp',
      chapterId: 'exp-2',
      title: 'Sommes trigonométriques binomiales $\\sum_{k=0}^{n} \\binom{n}{k}\\cos(k\\theta)$ (Passerelle MPSI)',
      difficulty: 4,
      duration: '35 min',
      tags: ['Sommes trigonométriques', 'Binôme complexe', 'Angle moitié', 'Passerelle MPSI'],
      statement:
        'Pour tout entier naturel $n \\ge 1$ et tout réel $\\theta$, on pose :\n' +
        '$$\n' +
        'C_n(\\theta) = \\sum_{k=0}^{n} \\binom{n}{k}\\cos(k\\theta) \\qquad \\text{et} \\qquad S_n(\\theta) = \\sum_{k=0}^{n} \\binom{n}{k}\\sin(k\\theta).\n' +
        '$$\n' +
        '1. Exprimer la somme complexe $C_n(\\theta) + iS_n(\\theta)$ à l’aide de la formule du binôme de Newton.\n\n' +
        '2. En appliquant la technique de l’angle moitié à $1 + \\mathrm{e}^{i\\theta}$, démontrer que pour **tout** $\\theta \\in \\mathbb{R}$ et tout $n \\ge 1$ :\n' +
        '$$\n' +
        'C_n(\\theta) = 2^n \\cos^n\\!\\left(\\frac{\\theta}{2}\\right)\\cos\\!\\left(\\frac{n\\theta}{2}\\right) \\qquad \\text{et} \\qquad S_n(\\theta) = 2^n \\cos^n\\!\\left(\\frac{\\theta}{2}\\right)\\sin\\!\\left(\\frac{n\\theta}{2}\\right).\n' +
        '$$\n' +
        '*(Expliquer pourquoi aucune disjonction de cas sur le signe de $\\cos(\\theta/2)$ n’est nécessaire ici.)*\n\n' +
        '3. **Applications :** déterminer, pour tout $n \\ge 1$, une forme fermée simple des trois sommes :\n' +
        '- $U_n = \\displaystyle\\sum_{k=0}^{n} \\binom{n}{k}\\cos\\!\\left(\\frac{k\\pi}{3}\\right)$ ;\n' +
        '- $V_n = \\displaystyle\\sum_{k=0}^{n} \\binom{n}{k}\\cos\\!\\left(\\frac{2k\\pi}{3}\\right)$ ;\n' +
        '- $W_n = \\displaystyle\\sum_{k=0}^{n} \\binom{n}{k}\\cos\\!\\left(\\frac{k\\pi}{2}\\right)$.\n\n' +
        '4. *(Prolongement MPSI)* Calculer de manière analogue la somme alternée :\n' +
        '$$\n' +
        'D_n(\\theta) = \\sum_{k=0}^{n} (-1)^k \\binom{n}{k}\\cos(k\\theta) \\qquad (n \\ge 1,\\; \\theta \\in \\mathbb{R}).\n' +
        '$$',
      hints: [
        'Pour la question 1, écrire $C_n(\\theta) + iS_n(\\theta) = \\sum_{k=0}^{n} \\binom{n}{k}\\left(\\mathrm{e}^{i\\theta}\\right)^k = (1 + \\mathrm{e}^{i\\theta})^n$.',
        'Pour la question 4, reconnaître $D_n(\\theta) = \\operatorname{Re}\\bigl((1 - \\mathrm{e}^{i\\theta})^n\\bigr)$ et utiliser $1 - \\mathrm{e}^{i\\theta} = -2i\\sin\\!\\left(\\frac{\\theta}{2}\\right)\\mathrm{e}^{i\\frac{\\theta}{2}} = 2\\sin\\!\\left(\\frac{\\theta}{2}\\right)\\mathrm{e}^{i\\left(\\frac{\\theta}{2} - \\frac{\\pi}{2}\\right)}$.'
      ],
      solution:
        '**1. Passage par les complexes**\n\n' +
        'Pour tout $n \\ge 1$ et tout $\\theta \\in \\mathbb{R}$, par linéarité de la somme et par la formule du binôme de Newton :\n' +
        '$$\n' +
        'C_n(\\theta) + iS_n(\\theta) = \\sum_{k=0}^{n} \\binom{n}{k}\\bigl(\\cos(k\\theta) + i\\sin(k\\theta)\\bigr) = \\sum_{k=0}^{n} \\binom{n}{k}\\left(\\mathrm{e}^{i\\theta}\\right)^k = \\left(1 + \\mathrm{e}^{i\\theta}\\right)^n.\n' +
        '$$\n\n' +
        '**2. Factorisation par l’angle moitié et identification**\n\n' +
        'Factorisons $1 + \\mathrm{e}^{i\\theta}$ par l’angle moitié :\n' +
        '$$\n' +
        '1 + \\mathrm{e}^{i\\theta} = \\mathrm{e}^{i\\frac{\\theta}{2}}\\left(\\mathrm{e}^{-i\\frac{\\theta}{2}} + \\mathrm{e}^{i\\frac{\\theta}{2}}\\right) = 2\\cos\\!\\left(\\frac{\\theta}{2}\\right)\\mathrm{e}^{i\\frac{\\theta}{2}}.\n' +
        '$$\n' +
        'En élevant à la puissance $n \\ge 1$ :\n' +
        '$$\n' +
        'C_n(\\theta) + iS_n(\\theta) = 2^n \\cos^n\\!\\left(\\frac{\\theta}{2}\\right)\\mathrm{e}^{i\\frac{n\\theta}{2}} = 2^n \\cos^n\\!\\left(\\frac{\\theta}{2}\\right)\\left(\\cos\\!\\left(\\frac{n\\theta}{2}\\right) + i\\sin\\!\\left(\\frac{n\\theta}{2}\\right)\\right).\n' +
        '$$\n' +
        'Comme le facteur $2^n \\cos^n\\!\\left(\\dfrac{\\theta}{2}\\right)$ est un **nombre réel** (quel que soit son signe — nous ne cherchons pas ici le module ni l’argument, mais simplement les parties réelle et imaginaire !), on identifie directement parties réelle et imaginaire pour **tout** $\\theta \\in \\mathbb{R}$ :\n' +
        '$$\n' +
        'C_n(\\theta) = 2^n \\cos^n\\!\\left(\\frac{\\theta}{2}\\right)\\cos\\!\\left(\\frac{n\\theta}{2}\\right) \\qquad \\text{et} \\qquad S_n(\\theta) = 2^n \\cos^n\\!\\left(\\frac{\\theta}{2}\\right)\\sin\\!\\left(\\frac{n\\theta}{2}\\right).\n' +
        '$$\n' +
        '*(Notons même que pour $\\theta \\equiv \\pi \\pmod{2\\pi}$, la formule donne $C_n(\\pi) = 0$ puisque $\\cos(\\pi/2) = 0$ et $n \\ge 1$, ce qui concorde avec $\\sum_{k=0}^n (-1)^k \\binom{n}{k} = (1 - 1)^n = 0$.)*\n\n' +
        '**3. Applications numériques**\n\n' +
        '- **Pour $\\theta = \\dfrac{\\pi}{3}$ :** $\\cos\\!\\left(\\dfrac{\\pi}{6}\\right) = \\dfrac{\\sqrt{3}}{2}$, d’où :\n' +
        '$$\n' +
        'U_n = C_n\\!\\left(\\frac{\\pi}{3}\\right) = 2^n \\left(\\frac{\\sqrt{3}}{2}\\right)^n \\cos\\!\\left(\\frac{n\\pi}{6}\\right) = 3^{\\frac{n}{2}}\\cos\\!\\left(\\frac{n\\pi}{6}\\right).\n' +
        '$$\n' +
        '- **Pour $\\theta = \\dfrac{2\\pi}{3}$ :** $\\cos\\!\\left(\\dfrac{\\pi}{3}\\right) = \\dfrac{1}{2}$, donc $2^n \\cos^n\\!\\left(\\dfrac{\\pi}{3}\\right) = 1$, et il reste simplement :\n' +
        '$$\n' +
        'V_n = C_n\\!\\left(\\frac{2\\pi}{3}\\right) = \\cos\\!\\left(\\frac{n\\pi}{3}\\right).\n' +
        '$$\n' +
        '*(Remarque étonnante : $V_n$ est $6$-périodique et ne prend que les valeurs $1, \\frac{1}{2}, -\\frac{1}{2}, -1$ !)*\n\n' +
        '- **Pour $\\theta = \\dfrac{\\pi}{2}$ :** $\\cos\\!\\left(\\dfrac{\\pi}{4}\\right) = \\dfrac{\\sqrt{2}}{2}$, d’où :\n' +
        '$$\n' +
        'W_n = C_n\\!\\left(\\frac{\\pi}{2}\\right) = 2^n \\left(\\frac{\\sqrt{2}}{2}\\right)^n \\cos\\!\\left(\\frac{n\\pi}{4}\\right) = 2^{\\frac{n}{2}}\\cos\\!\\left(\\frac{n\\pi}{4}\\right).\n' +
        '$$\n' +
        '*(Puisque $\\cos(k\\pi/2)$ vaut $0$ pour $k$ impair et $(-1)^p$ pour $k = 2p$, on retrouve la somme $A_n = \\operatorname{Re}\\bigl((1 + i)^n\\bigr)$ !)*\n\n' +
        '**4. Calcul de la somme alternée $D_n(\\theta)$**\n\n' +
        'Pour tout $n \\ge 1$ et tout $\\theta \\in \\mathbb{R}$, on a :\n' +
        '$$\n' +
        'D_n(\\theta) = \\operatorname{Re}\\!\\left(\\sum_{k=0}^{n} \\binom{n}{k}\\left(-\\mathrm{e}^{i\\theta}\\right)^k\\right) = \\operatorname{Re}\\!\\Bigl((1 - \\mathrm{e}^{i\\theta})^n\\Bigr).\n' +
        '$$\n' +
        'Or, par la technique de l’angle moitié et comme $-i = \\mathrm{e}^{-i\\frac{\\pi}{2}}$ :\n' +
        '$$\n' +
        '1 - \\mathrm{e}^{i\\theta} = -2i\\sin\\!\\left(\\frac{\\theta}{2}\\right)\\mathrm{e}^{i\\frac{\\theta}{2}} = 2\\sin\\!\\left(\\frac{\\theta}{2}\\right)\\mathrm{e}^{i\\frac{\\theta - \\pi}{2}}.\n' +
        '$$\n' +
        'En élevant à la puissance $n$ :\n' +
        '$$\n' +
        '(1 - \\mathrm{e}^{i\\theta})^n = 2^n \\sin^n\\!\\left(\\frac{\\theta}{2}\\right)\\mathrm{e}^{i\\frac{n(\\theta - \\pi)}{2}}.\n' +
        '$$\n' +
        'Le facteur $2^n \\sin^n\\!\\left(\\dfrac{\\theta}{2}\\right)$ étant réel, on prend directement la partie réelle :\n' +
        '$$\n' +
        'D_n(\\theta) = 2^n \\sin^n\\!\\left(\\frac{\\theta}{2}\\right)\\cos\\!\\left(\\frac{n(\\theta - \\pi)}{2}\\right).\n' +
        '$$\n' +
        '*(Vérification pour $n = 1$ : $D_1(\\theta) = 1 - \\cos\\theta = 2\\sin^2(\\theta/2)$, et $2\\sin(\\theta/2)\\cos\\!\\left(\\frac{\\theta}{2} - \\frac{\\pi}{2}\\right) = 2\\sin^2(\\theta/2)$.)*',
      agregNote:
        'Ce calcul constitue, avec la somme géométrique $\\sum \\cos(k\\theta)$, le deuxième grand pilier des sommes trigonométriques de MPSI/PCSI. Notez la subtilité logique de la question 2 : contrairement à la recherche du module et de l’argument, l’extraction de la partie réelle de $\\lambda\\mathrm{e}^{i\\varphi}$ vaut $\\lambda\\cos\\varphi$ pour tout réel $\\lambda$, même négatif ou nul !'
    },

    // -------------------------------------------------------------------------
    // EXP-3 : Polynômes dans C, racines de l'unité et géométrie complexe
    //         (ex-exp-3-4 à ex-exp-3-9)
    // -------------------------------------------------------------------------
    {
      id: 'ex-exp-3-4',
      level: 'tle-exp',
      chapterId: 'exp-3',
      title: 'Polynôme complexe de degré 3 admettant une racine imaginaire pure',
      difficulty: 1,
      duration: '15 min',
      tags: ['Polynômes', 'Racine imaginaire pure', 'Factorisation'],
      statement:
        'On considère le polynôme $P$ défini sur $\\mathbb{C}$ par :\n' +
        '$$\n' +
        'P(z) = z^3 - (2 + 2i)z^2 + (5 + 4i)z - 10i.\n' +
        '$$\n' +
        '1. Montrer que l’équation $P(z) = 0$ admet une unique solution imaginaire pure $z_0 = iy$ (avec $y \\in \\mathbb{R}$), que l’on déterminera.\n\n' +
        '2. Déterminer les trois nombres complexes $a$, $b$ et $c$ tels que pour tout $z \\in \\mathbb{C}$ :\n' +
        '$$\n' +
        'P(z) = (z - z_0)(az^2 + bz + c).\n' +
        '$$\n\n' +
        '3. Résoudre intégralement l’équation $P(z) = 0$ dans $\\mathbb{C}$, puis vérifier les relations coefficients–racines (somme et produit des trois racines).\n\n' +
        '4. Dans le plan complexe, on note $A$, $B$ et $C$ les images des trois racines (avec $A$ d’affixe $z_0$ et $\\operatorname{Im}(z_B) > 0$). Déterminer la nature exacte et l’aire du triangle $ABC$.',
      hints: [
        'Pour la question 1, calculer $P(iy)$ en séparant partie réelle et partie imaginaire : un nombre complexe est nul si et seulement si sa partie réelle ET sa partie imaginaire sont nulles simultanément !',
        'Pour la question 2, développer $(z - 2i)(az^2 + bz + c)$ et identifier les coefficients puissance par puissance ; les coefficients $a, b, c$ trouvés sont ici tous réels.'
      ],
      solution:
        '**1. Recherche d’une racine imaginaire pure $z_0 = iy$ ($y \\in \\mathbb{R}$)**\n\n' +
        'Calculons $P(iy)$ pour $y \\in \\mathbb{R}$, en utilisant $(iy)^2 = -y^2$ et $(iy)^3 = -iy^3$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'P(iy) &= -iy^3 - (2 + 2i)(-y^2) + (5 + 4i)(iy) - 10i \\\\\n' +
        '&= -iy^3 + 2y^2 + 2iy^2 + 5iy - 4y - 10i \\\\\n' +
        '&= (2y^2 - 4y) + i(-y^3 + 2y^2 + 5y - 10).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Un nombre complexe est nul si et seulement si ses parties réelle et imaginaire sont simultanément nulles. Ainsi :\n' +
        '$$\n' +
        'P(iy) = 0 \\iff \\begin{cases} 2y^2 - 4y = 0 \\\\ -y^3 + 2y^2 + 5y - 10 = 0 \\end{cases}\n' +
        '$$\n' +
        'La première équation s’écrit $2y(y - 2) = 0$, d’où $y = 0$ ou $y = 2$. Testons ces deux valeurs dans la seconde équation :\n' +
        '- Pour $y = 0$ : $-0 + 0 + 0 - 10 = -10 \\neq 0$ (rejeté).\n' +
        '- Pour $y = 2$ : $-8 + 8 + 10 - 10 = 0$ (vérifié !).\n\n' +
        'L’équation $P(z) = 0$ admet donc une **unique racine imaginaire pure : $z_0 = 2i$**.\n\n' +
        '**2. Factorisation de $P(z)$ par $z - 2i$**\n\n' +
        'Développons $(z - 2i)(az^2 + bz + c)$ :\n' +
        '$$\n' +
        '(z - 2i)(az^2 + bz + c) = az^3 + (b - 2ia)z^2 + (c - 2ib)z - 2ic.\n' +
        '$$\n' +
        'Par identification des coefficients avec $P(z) = z^3 - (2 + 2i)z^2 + (5 + 4i)z - 10i$ :\n' +
        '$$\n' +
        '\\begin{cases} a = 1 \\\\ b - 2ia = -2 - 2i \\\\ c - 2ib = 5 + 4i \\\\ -2ic = -10i \\end{cases} \\iff \\begin{cases} a = 1 \\\\ b = -2 \\\\ c = 5 \\end{cases}\n' +
        '$$\n' +
        '*(On contrôle la troisième ligne : $c - 2ib = 5 - 2i(-2) = 5 + 4i$, exact !)*\n' +
        'Ainsi, pour tout $z \\in \\mathbb{C}$, $P(z) = (z - 2i)(z^2 - 2z + 5)$.\n\n' +
        '**3. Résolution complète et vérification**\n\n' +
        'Résolvons $z^2 - 2z + 5 = 0$ (trinôme à coefficients réels) : son discriminant vaut $\\Delta = (-2)^2 - 4 \\times 1 \\times 5 = -16 = (4i)^2 < 0$. Les deux autres racines sont donc :\n' +
        '$$\n' +
        'z_1 = \\frac{2 + 4i}{2} = 1 + 2i \\qquad \\text{et} \\qquad z_2 = \\frac{2 - 4i}{2} = 1 - 2i.\n' +
        '$$\n' +
        'L’ensemble des solutions est $\\mathcal{S} = \\{2i\\,;\\, 1 + 2i\\,;\\, 1 - 2i\\}$.\n' +
        '*Vérification par les relations de Viète :*\n' +
        '- Somme des racines : $z_0 + z_1 + z_2 = 2i + (1 + 2i) + (1 - 2i) = 2 + 2i$, égal à l’opposé du coefficient de $z^2$.\n' +
        '- Produit des racines : $z_0 z_1 z_2 = 2i(1 + 2i)(1 - 2i) = 2i(1 + 4) = 10i$, égal à l’opposé du terme constant.\n\n' +
        '**4. Nature et aire du triangle $ABC$**\n\n' +
        'Les trois points ont pour affixes $z_A = 2i$, $z_B = 1 + 2i$ et $z_C = 1 - 2i$. Calculons le quotient :\n' +
        '$$\n' +
        '\\frac{z_C - z_B}{z_A - z_B} = \\frac{(1 - 2i) - (1 + 2i)}{2i - (1 + 2i)} = \\frac{-4i}{-1} = 4i \\in i\\mathbb{R}^*.\n' +
        '$$\n' +
        'On en déduit $(\\overrightarrow{BA}, \\overrightarrow{BC}) \\equiv \\arg(4i) \\equiv \\dfrac{\\pi}{2} \\pmod{2\\pi}$, donc le triangle $ABC$ est **rectangle en $B$**.\n' +
        'De plus, $BA = |z_A - z_B| = |-1| = 1$ et $BC = |z_C - z_B| = |-4i| = 4$, d’où l’aire :\n' +
        '$$\n' +
        '\\mathcal{A}(ABC) = \\frac{BA \\times BC}{2} = \\frac{1 \\times 4}{2} = 2.\n' +
        '$$',
      agregNote:
        'Attention : puisque $P$ n’est **pas** à coefficients réels, le conjugué $\\overline{z_0} = -2i$ de la racine $z_0 = 2i$ n’a aucune raison d’être racine (et en effet $P(-2i) \\neq 0$). En revanche, une fois le facteur $(z - 2i)$ extrait, le quotient $z^2 - 2z + 5$ est à coefficients réels, ce qui explique pourquoi les deux autres racines sont conjuguées !'
    },
    {
      id: 'ex-exp-3-5',
      level: 'tle-exp',
      chapterId: 'exp-3',
      title: 'Racines cubiques de $-8i$, racines quatrièmes de $-4$ et factorisation',
      difficulty: 2,
      duration: '20 min',
      tags: ['Racines n-ièmes', 'Forme exponentielle', 'Polygones réguliers'],
      statement:
        '1. Résoudre dans $\\mathbb{C}$ l’équation $(E_1) : z^3 = -8i$.\n' +
        'Donner les solutions sous forme exponentielle puis sous forme algébrique, et préciser la nature géométrique du polygone formé par leurs images dans le plan complexe.\n\n' +
        '2. Résoudre dans $\\mathbb{C}$ l’équation $(E_2) : z^4 = -4$.\n' +
        'Donner les quatre solutions sous forme exponentielle puis sous forme algébrique, et déterminer le côté et l’aire du polygone formé par leurs images.\n\n' +
        '3. À l’aide des solutions de $(E_2)$, factoriser le polynôme $Q(z) = z^4 + 4$ dans $\\mathbb{C}[z]$, puis dans $\\mathbb{R}[z]$ en produit de deux trinômes du second degré à coefficients réels.',
      hints: [
        'Pour résoudre $z^n = r_0\\mathrm{e}^{i\\varphi}$ ($r_0 > 0$), écrire $z = r\\mathrm{e}^{i\\theta}$ ($r > 0$), ce qui conduit à $r = r_0^{1/n}$ et $n\\theta \\equiv \\varphi \\pmod{2\\pi}$, soit $\\theta = \\dfrac{\\varphi}{n} + \\dfrac{2k\\pi}{n}$ pour $k \\in \\{0, 1, \\dots, n - 1\\}$.',
        'Pour la question 3, regrouper les quatre facteurs linéaires $(z - z_k)$ par paires de racines conjuguées afin d’obtenir des facteurs à coefficients réels.'
      ],
      solution:
        '**1. Résolution de $(E_1) : z^3 = -8i$**\n\n' +
        'Comme $0$ n’est pas solution, cherchons $z = r\\mathrm{e}^{i\\theta}$ avec $r > 0$ et $\\theta \\in \\mathbb{R}$. Or $-8i = 8\\mathrm{e}^{-i\\frac{\\pi}{2}}$. Par unicité du module et congruence de l’argument modulo $2\\pi$ :\n' +
        '$$\n' +
        'z^3 = -8i \\iff r^3 \\mathrm{e}^{i 3\\theta} = 8\\mathrm{e}^{-i\\frac{\\pi}{2}} \\iff \\begin{cases} r^3 = 8 \\\\ 3\\theta \\equiv -\\dfrac{\\pi}{2} \\pmod{2\\pi} \\end{cases} \\iff \\begin{cases} r = 2 \\\\ \\theta = -\\dfrac{\\pi}{6} + \\dfrac{2k\\pi}{3},\\; k \\in \\mathbb{Z} \\end{cases}\n' +
        '$$\n' +
        'On obtient exactement **trois** solutions distinctes en faisant parcourir $k \\in \\{0, 1, 2\\}$ :\n' +
        '- $k = 0$ : $z_0 = 2\\mathrm{e}^{-i\\frac{\\pi}{6}} = 2\\left(\\dfrac{\\sqrt{3}}{2} - \\dfrac{i}{2}\\right) = \\sqrt{3} - i$ ;\n' +
        '- $k = 1$ : $z_1 = 2\\mathrm{e}^{i\\frac{\\pi}{2}} = 2i$ ;\n' +
        '- $k = 2$ : $z_2 = 2\\mathrm{e}^{i\\frac{7\\pi}{6}} = 2\\mathrm{e}^{-i\\frac{5\\pi}{6}} = 2\\left(-\\dfrac{\\sqrt{3}}{2} - \\dfrac{i}{2}\\right) = -\\sqrt{3} - i$.\n\n' +
        '*(Vérification : $(2i)^3 = -8i$, et $(\\sqrt{3} - i)^3 = 3\\sqrt{3} - 9i - 3\\sqrt{3} + i = -8i$.)*\n' +
        'Les trois images ont même module $2$ et leurs arguments progressent de $\\dfrac{2\\pi}{3}$ : elles forment un **triangle équilatéral inscrit dans le cercle de centre $O$ et de rayon $2$**.\n\n' +
        '**2. Résolution de $(E_2) : z^4 = -4$**\n\n' +
        'On écrit $-4 = 4\\mathrm{e}^{i\\pi}$ et $z = r\\mathrm{e}^{i\\theta}$ ($r > 0$) :\n' +
        '$$\n' +
        'z^4 = -4 \\iff \\begin{cases} r^4 = 4 \\\\ 4\\theta \\equiv \\pi \\pmod{2\\pi} \\end{cases} \\iff \\begin{cases} r = \\sqrt{2} \\\\ \\theta = \\dfrac{\\pi}{4} + \\dfrac{k\\pi}{2},\\; k \\in \\mathbb{Z} \\end{cases}\n' +
        '$$\n' +
        'Pour $k \\in \\{0, 1, 2, 3\\}$, on obtient les quatre solutions distinctes :\n' +
        '- $w_0 = \\sqrt{2}\\,\\mathrm{e}^{i\\frac{\\pi}{4}} = 1 + i$ ;\n' +
        '- $w_1 = \\sqrt{2}\\,\\mathrm{e}^{i\\frac{3\\pi}{4}} = -1 + i$ ;\n' +
        '- $w_2 = \\sqrt{2}\\,\\mathrm{e}^{-i\\frac{3\\pi}{4}} = -1 - i$ ;\n' +
        '- $w_3 = \\sqrt{2}\\,\\mathrm{e}^{-i\\frac{\\pi}{4}} = 1 - i$.\n\n' +
        'Leurs images sont les quatre points $(1, 1)$, $(-1, 1)$, $(-1, -1)$ et $(1, -1)$ : elles forment un **carré** centré en $O$, inscrit dans le cercle de rayon $\\sqrt{2}$, de côté $c = |(1 + i) - (-1 + i)| = 2$ et d’aire $\\mathcal{A} = c^2 = 4$.\n\n' +
        '**3. Factorisations de $Q(z) = z^4 + 4$**\n\n' +
        '- **Dans $\\mathbb{C}[z]$ :** les racines de $Q$ étant exactement les quatre solutions de $(E_2)$ et $Q$ étant unitaire :\n' +
        '$$\n' +
        'z^4 + 4 = \\bigl(z - (1 + i)\\bigr)\\bigl(z - (1 - i)\\bigr)\\bigl(z - (-1 + i)\\bigr)\\bigl(z - (-1 - i)\\bigr).\n' +
        '$$\n' +
        '- **Dans $\\mathbb{R}[z]$ :** regroupons chaque paire de racines conjuguées :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\bigl(z - (1 + i)\\bigr)\\bigl(z - (1 - i)\\bigr) &= (z - 1)^2 - i^2 = z^2 - 2z + 2, \\\\\n' +
        '\\bigl(z - (-1 + i)\\bigr)\\bigl(z - (-1 - i)\\bigr) &= (z + 1)^2 - i^2 = z^2 + 2z + 2.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'D’où la factorisation irréductible dans $\\mathbb{R}[z]$ :\n' +
        '$$\n' +
        'z^4 + 4 = (z^2 - 2z + 2)(z^2 + 2z + 2).\n' +
        '$$',
      agregNote:
        'Regardez la beauté du lien entre analyse complexe et arithmétique : la factorisation réelle $z^4 + 4 = (z^2 - 2z + 2)(z^2 + 2z + 2)$ obtenue ici via les racines quatrièmes de $-4$ n’est autre que l’**identité de Sophie Germain** (pour $b = 1$) ! Par ailleurs, n’oubliez jamais de diviser aussi la période $2\\pi$ par $n$ lorsque vous divisez $n\\theta \\equiv \\varphi \\pmod{2\\pi}$ par $n$ : c’est elle qui engendre les $n$ sommets du polygone régulier.'
    },
    {
      id: 'ex-exp-3-6',
      level: 'tle-exp',
      chapterId: 'exp-3',
      title: 'Nombre $j$, caractérisation symétrique du triangle équilatéral et polynôme cubique',
      difficulty: 2,
      duration: '20 min',
      tags: ['Nombre j', 'Triangle équilatéral', 'Polynômes'],
      statement:
        'On note $j = \\mathrm{e}^{i\\frac{2\\pi}{3}} = -\\dfrac{1}{2} + i\\dfrac{\\sqrt{3}}{2}$, qui vérifie $j^3 = 1$, $j^2 = \\overline{j}$ et $1 + j + j^2 = 0$.\n\n' +
        '1. En utilisant uniquement les relations $j^3 = 1$ et $1 + j + j^2 = 0$ (sans revenir à la forme algébrique), calculer :\n' +
        '$$\n' +
        'A = (1 - j)^6 \\qquad \\text{et} \\qquad B = \\frac{1}{1 + j} + \\frac{1}{1 + j^2}.\n' +
        '$$\n\n' +
        '2. Soient $A(a)$, $B(b)$ et $C(c)$ trois points distincts du plan complexe.\n' +
        'a) Démontrer que le triangle $ABC$ est équilatéral **direct** si et seulement si $a + bj + cj^2 = 0$, et équilatéral **indirect** si et seulement si $a + bj^2 + cj = 0$.\n' +
        'b) En développant le produit $(a + bj + cj^2)(a + bj^2 + cj)$, démontrer la caractérisation symétrique :\n' +
        '$$\n' +
        'ABC \\text{ est équilatéral (direct ou indirect)} \\iff a^2 + b^2 + c^2 = ab + bc + ca.\n' +
        '$$\n\n' +
        '3. **Application :** on considère le polynôme $P(z) = z^3 - 3z^2 + 3z - 9$.\n' +
        'a) Sans même calculer ses racines $a, b, c$, démontrer à l’aide des relations coefficients–racines ($a + b + c = 3$ et $ab + bc + ca = 3$) qu’elles vérifient $a^2 + b^2 + c^2 = ab + bc + ca$.\n' +
        'b) En remarquant que $P(z) = (z - 1)^3 - 8$, calculer explicitement les trois racines de $P$ et vérifier qu’elles sont bien distinctes et forment un triangle équilatéral.',
      hints: [
        'Pour $A = (1 - j)^6$, calculer d’abord $(1 - j)^2 = 1 - 2j + j^2$ et remplacer $1 + j^2$ par $-j$ ! Pour $B$, remplacer $1 + j = -j^2$ et $1 + j^2 = -j$.',
        'Pour la question 3.a, utiliser l’identité $a^2 + b^2 + c^2 = (a + b + c)^2 - 2(ab + bc + ca)$.'
      ],
      solution:
        '**1. Calculs algébriques avec $j$**\n\n' +
        '- Comme $1 + j + j^2 = 0$, on a $1 + j^2 = -j$. Calculons $(1 - j)^2$ :\n' +
        '$$\n' +
        '(1 - j)^2 = 1 - 2j + j^2 = (1 + j^2) - 2j = -j - 2j = -3j.\n' +
        '$$\n' +
        'En élevant au cube et en utilisant $j^3 = 1$ :\n' +
        '$$\n' +
        'A = (1 - j)^6 = \\bigl((1 - j)^2\\bigr)^3 = (-3j)^3 = -27j^3 = -27.\n' +
        '$$\n' +
        '- De même, $1 + j = -j^2$ et $1 + j^2 = -j$ (tous deux non nuls). Comme $j^3 = 1$ donne $\\dfrac{1}{j^2} = j$ et $\\dfrac{1}{j} = j^2$ :\n' +
        '$$\n' +
        'B = \\frac{1}{-j^2} + \\frac{1}{-j} = -j - j^2 = -(j + j^2) = -(-1) = 1.\n' +
        '$$\n\n' +
        '**2. Caractérisations algébriques d’un triangle équilatéral**\n\n' +
        'a) Observons que $-j^2 = \\mathrm{e}^{i\\pi}\\mathrm{e}^{i\\frac{4\\pi}{3}} = \\mathrm{e}^{i\\frac{7\\pi}{3}} = \\mathrm{e}^{i\\frac{\\pi}{3}}$, et par conjugaison $-j = \\mathrm{e}^{-i\\frac{\\pi}{3}}$.\n' +
        '- Le triangle $ABC$ est **équilatéral direct** si et seulement si $C$ est l’image de $B$ par la rotation de centre $A$ et d’angle $+\\dfrac{\\pi}{3}$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'c - a = \\mathrm{e}^{i\\frac{\\pi}{3}}(b - a) &\\iff c - a = -j^2(b - a) \\\\\n' +
        '&\\iff (-1 - j^2)a + j^2 b + c = 0 \\\\\n' +
        '&\\iff ja + j^2 b + c = 0 \\quad (\\text{car } -1 - j^2 = j) \\\\\n' +
        '&\\iff a + bj + cj^2 = 0 \\quad (\\text{en multipliant par } j^2 \\neq 0).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '- Le triangle $ABC$ est **équilatéral indirect** si et seulement si $C$ est l’image de $B$ par la rotation de centre $A$ et d’angle $-\\dfrac{\\pi}{3}$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'c - a = \\mathrm{e}^{-i\\frac{\\pi}{3}}(b - a) &\\iff c - a = -j(b - a) \\\\\n' +
        '&\\iff (-1 - j)a + jb + c = 0 \\\\\n' +
        '&\\iff j^2 a + jb + c = 0 \\quad (\\text{car } -1 - j = j^2) \\\\\n' +
        '&\\iff a + bj^2 + cj = 0 \\quad (\\text{en multipliant par } j \\neq 0).\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        'b) Ainsi, $ABC$ est équilatéral (direct ou indirect) si et seulement si $(a + bj + cj^2)(a + bj^2 + cj) = 0$. Développons ce produit en utilisant $j^3 = 1$, $j^4 = j$ et $j + j^2 = -1$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '(a + bj + cj^2)(a + bj^2 + cj) &= a^2 + ab(j^2 + j) + ac(j + j^2) + b^2 j^3 + bc(j^2 + j^4) + c^2 j^3 \\\\\n' +
        '&= a^2 + b^2 + c^2 + (j + j^2)(ab + ac + bc) \\\\\n' +
        '&= a^2 + b^2 + c^2 - (ab + bc + ca).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'On obtient bien l’équivalence symétrique :\n' +
        '$$\n' +
        'ABC \\text{ est équilatéral} \\iff a^2 + b^2 + c^2 = ab + bc + ca.\n' +
        '$$\n\n' +
        '**3. Application au polynôme $P(z) = z^3 - 3z^2 + 3z - 9$**\n\n' +
        'a) Si $P(z) = (z - a)(z - b)(z - c) = z^3 - (a + b + c)z^2 + (ab + bc + ca)z - abc$, l’identification donne $a + b + c = 3$ et $ab + bc + ca = 3$. Dès lors :\n' +
        '$$\n' +
        'a^2 + b^2 + c^2 = (a + b + c)^2 - 2(ab + bc + ca) = 3^2 - 2 \\times 3 = 9 - 6 = 3 = ab + bc + ca.\n' +
        '$$\n' +
        'b) Remarquons que $(z - 1)^3 - 8 = (z^3 - 3z^2 + 3z - 1) - 8 = P(z)$. Donc :\n' +
        '$$\n' +
        'P(z) = 0 \\iff (z - 1)^3 = 8 = 2^3 \\iff \\left(\\frac{z - 1}{2}\\right)^3 = 1 \\iff z - 1 \\in \\{2\\,;\\, 2j\\,;\\, 2j^2\\}.\n' +
        '$$\n' +
        'Les trois racines de $P$ sont :\n' +
        '- $a = 1 + 2 = 3$ ;\n' +
        '- $b = 1 + 2j = 1 + 2\\left(-\\dfrac{1}{2} + i\\dfrac{\\sqrt{3}}{2}\\right) = i\\sqrt{3}$ ;\n' +
        '- $c = 1 + 2j^2 = -i\\sqrt{3}$.\n\n' +
        'Elles sont bien deux à deux distinctes, et l’on contrôle directement les longueurs : $|a - b| = |3 - i\\sqrt{3}| = \\sqrt{12} = 2\\sqrt{3}$, $|a - c| = |3 + i\\sqrt{3}| = 2\\sqrt{3}$ et $|b - c| = |2i\\sqrt{3}| = 2\\sqrt{3}$. Le triangle $ABC$ est bien équilatéral !',
      agregNote:
        'Attention à une hypothèse subtile de la question 2 : si $a = b = c$ (triangle dégénéré en un point), l’égalité $a^2 + b^2 + c^2 = ab + bc + ca$ est aussi vérifiée ! C’est pourquoi la question 3.b est indispensable pour s’assurer que les trois racines de $P$ sont distinctes — en général, un polynôme $z^3 + \\alpha z^2 + \\beta z + \\gamma$ a ses racines aux sommets d’un triangle équilatéral non dégénéré si et seulement si $\\alpha^2 = 3\\beta$ et $\\alpha^3 \\neq 27\\gamma$.'
    },
    {
      id: 'ex-exp-3-7',
      level: 'tle-exp',
      chapterId: 'exp-3',
      title: 'Géométrie complexe : triangle rectangle isocèle, alignement et cocyclicité',
      difficulty: 3,
      duration: '25 min',
      tags: ['Géométrie complexe', 'Alignement', 'Cocyclicité', 'Birapport'],
      statement:
        'Dans le plan complexe muni d’un repère orthonormé direct $(O; \\vec{u}, \\vec{v})$, on considère les cinq points $A$, $B$, $C$, $D$ et $E$ d’affixes respectives :\n' +
        '$$\n' +
        'z_A = 1 + i, \\qquad z_B = 4 + 3i, \\qquad z_C = -1 + 4i, \\qquad z_D = 4 + 4i, \\qquad z_E = -5 - 3i.\n' +
        '$$\n' +
        '1. Calculer le quotient $\\dfrac{z_C - z_A}{z_B - z_A}$ sous forme algébrique puis exponentielle. En déduire la nature exacte du triangle $ABC$.\n\n' +
        '2. Calculer $\\dfrac{z_E - z_A}{z_B - z_A}$. En déduire que les points $A$, $B$ et $E$ sont alignés, et préciser la position du point $A$ sur la droite $(BE)$.\n\n' +
        '3. Calculer le quotient $\\dfrac{z_C - z_D}{z_B - z_D}$, puis le **birapport** :\n' +
        '$$\n' +
        '\\Lambda = \\frac{z_C - z_A}{z_B - z_A} \\div \\frac{z_C - z_D}{z_B - z_D}.\n' +
        '$$\n' +
        'Montrer que $(\\overrightarrow{AB}, \\overrightarrow{AC}) \\equiv (\\overrightarrow{DB}, \\overrightarrow{DC}) \\pmod{\\pi}$ (et expliquer pourquoi cela se lit directement sur $\\Lambda \\in \\mathbb{R}^*$). En déduire que les quatre points $A$, $B$, $D$ et $C$ sont **cocycliques**, et déterminer le centre $\\Omega$ et le rayon $R$ de leur cercle commun.\n\n' +
        '4. Déterminer l’affixe du point $F$ tel que le quadrilatère $ABFC$ soit un carré, puis vérifier par le calcul que $F$ appartient également à ce même cercle.',
      hints: [
        'Rappel géométrique fondamental : pour trois points distincts $M, N, P$, $\\left|\\dfrac{z_P - z_M}{z_N - z_M}\\right| = \\dfrac{MP}{MN}$ et $\\arg\\!\\left(\\dfrac{z_P - z_M}{z_N - z_M}\\right) \\equiv (\\overrightarrow{MN}, \\overrightarrow{MP}) \\pmod{2\\pi}$.',
        'Pour la question 3, utiliser le fait que $ABC$ est rectangle en $A$ et $DBC$ est rectangle en $D$ : deux triangles rectangles partageant la même hypoténuse $[BC]$ sont inscrits dans le cercle de diamètre $[BC]$ !'
      ],
      solution:
        '**1. Nature du triangle $ABC$**\n\n' +
        'Calculons les affixes des vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ :\n' +
        '$$\n' +
        'z_B - z_A = (4 + 3i) - (1 + i) = 3 + 2i \\qquad \\text{et} \\qquad z_C - z_A = (-1 + 4i) - (1 + i) = -2 + 3i.\n' +
        '$$\n' +
        'Formons leur quotient :\n' +
        '$$\n' +
        '\\frac{z_C - z_A}{z_B - z_A} = \\frac{-2 + 3i}{3 + 2i} = \\frac{(-2 + 3i)(3 - 2i)}{3^2 + 2^2} = \\frac{-6 + 4i + 9i - 6i^2}{13} = \\frac{13i}{13} = i = \\mathrm{e}^{i\\frac{\\pi}{2}}.\n' +
        '$$\n' +
        'On en déduit simultanément :\n' +
        '- $\\dfrac{AC}{AB} = |i| = 1$, donc $AB = AC$ ;\n' +
        '- $(\\overrightarrow{AB}, \\overrightarrow{AC}) \\equiv \\arg(i) \\equiv \\dfrac{\\pi}{2} \\pmod{2\\pi}$, donc $(AB) \\perp (AC)$.\n\n' +
        'Le triangle $ABC$ est donc **rectangle isocèle direct en $A$**.\n\n' +
        '**2. Alignement des points $A$, $B$ et $E$**\n\n' +
        'On a $z_E - z_A = (-5 - 3i) - (1 + i) = -6 - 4i = -2(3 + 2i)$, d’où :\n' +
        '$$\n' +
        '\\frac{z_E - z_A}{z_B - z_A} = -2 \\in \\mathbb{R}^*.\n' +
        '$$\n' +
        'Par conséquent, $(\\overrightarrow{AB}, \\overrightarrow{AE}) \\equiv \\arg(-2) \\equiv \\pi \\pmod{2\\pi}$ : les points $A$, $B$ et $E$ sont **alignés**. Plus précisément, $\\overrightarrow{AE} = -2\\overrightarrow{AB}$, donc $A$ appartient au segment $[BE]$ et se situe au tiers de $[BE]$ en partant de $B$ ($AE = 2AB$, soit $BA = \\dfrac{1}{3}BE$).\n\n' +
        '**3. Cocyclicité des points $A$, $B$, $D$ et $C$**\n\n' +
        'Calculons $z_C - z_D = (-1 + 4i) - (4 + 4i) = -5$ et $z_B - z_D = (4 + 3i) - (4 + 4i) = -i$. Ainsi :\n' +
        '$$\n' +
        '\\frac{z_C - z_D}{z_B - z_D} = \\frac{-5}{-i} = \\frac{5}{i} = -5i = 5\\mathrm{e}^{-i\\frac{\\pi}{2}}.\n' +
        '$$\n' +
        'Le birapport vaut donc :\n' +
        '$$\n' +
        '\\Lambda = \\frac{i}{-5i} = -\\frac{1}{5} \\in \\mathbb{R}^*.\n' +
        '$$\n' +
        'Comme $\\Lambda$ est un réel non nul, son argument est congru à $0$ modulo $\\pi$ :\n' +
        '$$\n' +
        '\\arg\\!\\left(\\frac{z_C - z_A}{z_B - z_A}\\right) - \\arg\\!\\left(\\frac{z_C - z_D}{z_B - z_D}\\right) \\equiv \\arg(\\Lambda) \\equiv 0 \\pmod{\\pi},\n' +
        '$$\n' +
        'ce qui s’écrit exactement :\n' +
        '$$\n' +
        '(\\overrightarrow{AB}, \\overrightarrow{AC}) \\equiv (\\overrightarrow{DB}, \\overrightarrow{DC}) \\pmod{\\pi}.\n' +
        '$$\n' +
        '*(Ici, plus simplement encore, $(\\overrightarrow{AB}, \\overrightarrow{AC}) \\equiv +\\frac{\\pi}{2} \\pmod{2\\pi}$ et $(\\overrightarrow{DB}, \\overrightarrow{DC}) \\equiv -\\frac{\\pi}{2} \\pmod{2\\pi}$ : les triangles $ABC$ et $DBC$ sont tous deux rectangles, respectivement en $A$ et en $D$, avec pour hypoténuse commune $[BC]$ !)*\n\n' +
        'Les points $A, B, D, C$ ne sont pas alignés (car $ABC$ est rectangle non aplati) : par le théorème de l’angle inscrit (ou la propriété du triangle rectangle inscrit dans un demi-cercle), les quatre points **$A$, $B$, $D$ et $C$ sont cocycliques**, situés sur le **cercle $\\mathcal{C}$ de diamètre $[BC]$**.\n' +
        '- Centre $\\Omega$ (milieu de $[BC]$) :\n' +
        '$$\n' +
        'z_\\Omega = \\frac{z_B + z_C}{2} = \\frac{(4 + 3i) + (-1 + 4i)}{2} = \\frac{3}{2} + \\frac{7}{2}i.\n' +
        '$$\n' +
        '- Rayon $R = \\dfrac{BC}{2}$ : $z_C - z_B = (-1 + 4i) - (4 + 3i) = -5 + i$, donc :\n' +
        '$$\n' +
        'R = \\frac{|-5 + i|}{2} = \\frac{\\sqrt{(-5)^2 + 1^2}}{2} = \\frac{\\sqrt{26}}{2}.\n' +
        '$$\n\n' +
        '**4. Point $F$ tel que $ABFC$ soit un carré**\n\n' +
        'Puisque $ABC$ est déjà rectangle isocèle en $A$, le quadrilatère $ABFC$ est un carré si et seulement si c’est un parallélogramme, c’est-à-dire $\\overrightarrow{CF} = \\overrightarrow{AB}$ :\n' +
        '$$\n' +
        'z_F - z_C = z_B - z_A \\iff z_F = z_B + z_C - z_A = (4 + 3i) + (-1 + 4i) - (1 + i) = 2 + 6i.\n' +
        '$$\n' +
        'Vérifions que $F \\in \\mathcal{C}$ en calculant la distance $\\Omega F$ :\n' +
        '$$\n' +
        '\\Omega F = |z_F - z_\\Omega| = \\left|(2 + 6i) - \\left(\\frac{3}{2} + \\frac{7}{2}i\\right)\\right| = \\left|\\frac{1}{2} + \\frac{5}{2}i\\right| = \\frac{\\sqrt{1^2 + 5^2}}{2} = \\frac{\\sqrt{26}}{2} = R.\n' +
        '$$\n' +
        'Le point $F(2 + 6i)$ appartient bien au cercle $\\mathcal{C}$.',
      agregNote:
        'Le **critère du birapport** est un joyau de la géométrie complexe : quatre points deux à deux distincts $A, B, C, D$ sont **alignés ou cocycliques** si et seulement si leur birapport $\\frac{z_C - z_A}{z_B - z_A} \\div \\frac{z_C - z_D}{z_B - z_D}$ appartient à $\\mathbb{R}^*$. De plus, son signe distingue deux configurations : ici $\\Lambda = -\\frac{1}{5} < 0$ indique que $A$ et $D$ se trouvent de part et d’autre de la corde $[BC]$ sur le cercle !'
    },
    {
      id: 'ex-exp-3-8',
      level: 'tle-exp',
      chapterId: 'exp-3',
      title: 'Transformation complexe $z\' = \\mathrm{e}^{i\\frac{\\pi}{3}}z + 2$, rotation et hexagone régulier',
      difficulty: 3,
      duration: '25 min',
      tags: ['Transformations', 'Rotation', 'Isométrie', 'Suites complexes'],
      statement:
        'Dans le plan complexe muni d’un repère orthonormé direct $(O; \\vec{u}, \\vec{v})$, on considère la transformation $f$ qui à tout point $M$ d’affixe $z$ associe le point $M\'$ d’affixe $z\'$ définie par :\n' +
        '$$\n' +
        'z\' = \\mathrm{e}^{i\\frac{\\pi}{3}}z + 2.\n' +
        '$$\n' +
        '1. Montrer que $f$ admet un unique point invariant (point fixe) $\\Omega$, dont on déterminera l’affixe $\\omega$ sous forme exponentielle puis sous forme algébrique.\n\n' +
        '2. Exprimer $z\' - \\omega$ en fonction de $z - \\omega$, puis reconnaître précisément la nature géométrique de la transformation $f$ et ses éléments caractéristiques.\n\n' +
        '3. Démontrer que $f$ conserve les distances ($M\'N\' = MN$ pour tous points $M, N$) ainsi que les angles orientés. En déduire que pour tout point $M \\neq \\Omega$, le triangle $\\Omega M M\'$ est équilatéral direct.\n\n' +
        '4. On définit la suite de points $(M_n)_{n \\in \\mathbb{N}}$ par $M_0 = O$ (d’affixe $z_0 = 0$) et $M_{n+1} = f(M_n)$ pour tout $n \\in \\mathbb{N}$.\n' +
        'a) Exprimer $z_n$ en fonction de $n$ et de $\\omega$.\n' +
        'b) Montrer que la suite $(M_n)$ est périodique de période $6$, que tous les points $M_n$ appartiennent à un même cercle dont on précisera le centre et le rayon, et calculer les affixes algébriques exactes des six sommets de l’hexagone régulier $M_0 M_1 M_2 M_3 M_4 M_5$.',
      hints: [
        'Pour la question 1, résoudre $\\omega = \\mathrm{e}^{i\\frac{\\pi}{3}}\\omega + 2$ en remarquant que $1 - \\mathrm{e}^{i\\frac{\\pi}{3}} = \\dfrac{1}{2} - i\\dfrac{\\sqrt{3}}{2} = \\mathrm{e}^{-i\\frac{\\pi}{3}}$ !',
        'Pour la question 4.a, la relation $z_{n+1} - \\omega = \\mathrm{e}^{i\\frac{\\pi}{3}}(z_n - \\omega)$ montre que la suite auxiliaire $(z_n - \\omega)_{n \\in \\mathbb{N}}$ est géométrique de raison $\\mathrm{e}^{i\\frac{\\pi}{3}}$.'
      ],
      solution:
        '**1. Unique point fixe $\\Omega$ de $f$**\n\n' +
        'Un point d’affixe $\\omega$ est invariant par $f$ si et seulement si :\n' +
        '$$\n' +
        '\\omega = \\mathrm{e}^{i\\frac{\\pi}{3}}\\omega + 2 \\iff \\left(1 - \\mathrm{e}^{i\\frac{\\pi}{3}}\\right)\\omega = 2.\n' +
        '$$\n' +
        'Calculons $1 - \\mathrm{e}^{i\\frac{\\pi}{3}}$ :\n' +
        '$$\n' +
        '1 - \\mathrm{e}^{i\\frac{\\pi}{3}} = 1 - \\left(\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}\\right) = \\frac{1}{2} - i\\frac{\\sqrt{3}}{2} = \\mathrm{e}^{-i\\frac{\\pi}{3}} \\neq 0.\n' +
        '$$\n' +
        'L’équation admet donc une unique solution :\n' +
        '$$\n' +
        '\\omega = \\frac{2}{\\mathrm{e}^{-i\\frac{\\pi}{3}}} = 2\\mathrm{e}^{i\\frac{\\pi}{3}} = 2\\left(\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}\\right) = 1 + i\\sqrt{3}.\n' +
        '$$\n' +
        'Ainsi, $f$ admet l’unique point invariant $\\Omega(1\\,;\\, \\sqrt{3})$.\n\n' +
        '**2. Nature géométrique de $f$**\n\n' +
        'Puisque $\\omega = \\mathrm{e}^{i\\frac{\\pi}{3}}\\omega + 2$, soustrayons membre à membre :\n' +
        '$$\n' +
        'z\' - \\omega = \\left(\\mathrm{e}^{i\\frac{\\pi}{3}}z + 2\\right) - \\left(\\mathrm{e}^{i\\frac{\\pi}{3}}\\omega + 2\\right) = \\mathrm{e}^{i\\frac{\\pi}{3}}(z - \\omega).\n' +
        '$$\n' +
        'Pour tout point $M \\neq \\Omega$ :\n' +
        '- $|z\' - \\omega| = \\left|\\mathrm{e}^{i\\frac{\\pi}{3}}\\right| |z - \\omega| = |z - \\omega|$, soit $\\Omega M\' = \\Omega M$ ;\n' +
        '- $(\\overrightarrow{\\Omega M}, \\overrightarrow{\\Omega M\'}) \\equiv \\arg\\!\\left(\\dfrac{z\' - \\omega}{z - \\omega}\\right) \\equiv \\dfrac{\\pi}{3} \\pmod{2\\pi}$.\n\n' +
        'La transformation $f$ est donc la **rotation de centre $\\Omega(1 + i\\sqrt{3})$ et d’angle $+\\dfrac{\\pi}{3}$**.\n\n' +
        '**3. Conservation des distances, des angles et triangle $\\Omega M M\'$**\n\n' +
        '- **Distances :** soient $M(z_1)$ et $N(z_2)$ deux points quelconques, d’images $M\'(z_1\')$ et $N\'(z_2\')$. Alors :\n' +
        '$$\n' +
        'z_2\' - z_1\' = \\mathrm{e}^{i\\frac{\\pi}{3}}(z_2 - z_1) \\implies M\'N\' = |z_2\' - z_1\'| = \\left|\\mathrm{e}^{i\\frac{\\pi}{3}}\\right| |z_2 - z_1| = MN.\n' +
        '$$\n' +
        'Donc $f$ est une **isométrie**.\n' +
        '- **Angles orientés :** pour trois points $A, B, C$ avec $B \\neq A$ et $C \\neq A$, leurs images vérifient :\n' +
        '$$\n' +
        '\\frac{z_C\' - z_A\'}{z_B\' - z_A\'} = \\frac{\\mathrm{e}^{i\\frac{\\pi}{3}}(z_C - z_A)}{\\mathrm{e}^{i\\frac{\\pi}{3}}(z_B - z_A)} = \\frac{z_C - z_A}{z_B - z_A},\n' +
        '$$\n' +
        'donc $(\\overrightarrow{A\'B\'}, \\overrightarrow{A\'C\'}) \\equiv (\\overrightarrow{AB}, \\overrightarrow{AC}) \\pmod{2\\pi}$ : $f$ conserve les angles orientés (c’est un **déplacement**).\n' +
        '- **Triangle $\\Omega M M\'$ ($M \\neq \\Omega$) :** d’après la question 2, $\\Omega M = \\Omega M\'$ et $(\\overrightarrow{\\Omega M}, \\overrightarrow{\\Omega M\'}) \\equiv \\dfrac{\\pi}{3} \\pmod{2\\pi}$. Un triangle isocèle ayant un angle au sommet de $\\dfrac{\\pi}{3}$ est **équilatéral** (et ici direct).\n\n' +
        '**4. Suite de points $(M_n)$ et hexagone régulier**\n\n' +
        'a) Pour tout $n \\in \\mathbb{N}$, on a $z_{n+1} - \\omega = \\mathrm{e}^{i\\frac{\\pi}{3}}(z_n - \\omega)$. La suite complexe $(z_n - \\omega)_{n \\in \\mathbb{N}}$ est donc géométrique de raison $q = \\mathrm{e}^{i\\frac{\\pi}{3}}$ et de premier terme $z_0 - \\omega = -\\omega$. Par suite :\n' +
        '$$\n' +
        'z_n - \\omega = -\\omega\\,\\mathrm{e}^{i\\frac{n\\pi}{3}} \\implies z_n = \\omega\\left(1 - \\mathrm{e}^{i\\frac{n\\pi}{3}}\\right).\n' +
        '$$\n\n' +
        'b) - **Périodicité :** pour tout $n \\in \\mathbb{N}$, $\\mathrm{e}^{i\\frac{(n+6)\\pi}{3}} = \\mathrm{e}^{i\\frac{n\\pi}{3}}\\mathrm{e}^{2i\\pi} = \\mathrm{e}^{i\\frac{n\\pi}{3}}$, donc $z_{n+6} = z_n$ (et pour $1 \\le k \\le 5$, $\\mathrm{e}^{i\\frac{k\\pi}{3}} \\neq 1$, donc $z_k \\neq z_0$). La suite $(M_n)$ est périodique de période minimale $6$.\n' +
        '- **Cercle commun :** pour tout $n \\in \\mathbb{N}$, $\\Omega M_n = |z_n - \\omega| = |-\\omega|\\left|\\mathrm{e}^{i\\frac{n\\pi}{3}}\\right| = |\\omega| = 2$. Tous les points $M_n$ appartiennent au **cercle de centre $\\Omega(1 + i\\sqrt{3})$ et de rayon $2$** (qui passe par $O$).\n' +
        '- **Affixes des six sommets** (obtenues par $z_{n+1} = \\mathrm{e}^{i\\frac{\\pi}{3}}z_n + 2$ ou directement par $z_n = 2\\mathrm{e}^{i\\frac{\\pi}{3}}\\left(1 - \\mathrm{e}^{i\\frac{n\\pi}{3}}\\right)$) :\n' +
        '  - $z_0 = 0$ ;\n' +
        '  - $z_1 = 2$ ;\n' +
        '  - $z_2 = 2\\mathrm{e}^{i\\frac{\\pi}{3}} + 2 = (1 + i\\sqrt{3}) + 2 = 3 + i\\sqrt{3}$ ;\n' +
        '  - $z_3 = \\omega(1 - \\mathrm{e}^{i\\pi}) = 2\\omega = 2 + 2i\\sqrt{3}$ ;\n' +
        '  - $z_4 = \\omega\\left(1 - \\mathrm{e}^{i\\frac{4\\pi}{3}}\\right) = (1 + i\\sqrt{3})\\left(\\dfrac{3}{2} + i\\dfrac{\\sqrt{3}}{2}\\right) = 2i\\sqrt{3}$ ;\n' +
        '  - $z_5 = \\omega\\left(1 - \\mathrm{e}^{i\\frac{5\\pi}{3}}\\right) = (1 + i\\sqrt{3})\\left(\\dfrac{1}{2} + i\\dfrac{\\sqrt{3}}{2}\\right) = -1 + i\\sqrt{3}$.\n' +
        '*(On vérifie que $M_0 M_1 = 2$, $M_1 M_2 = |1 + i\\sqrt{3}| = 2$, et que $M_3$ est bien symétrique de $M_0$ par rapport à $\\Omega$.)*',
      agregNote:
        'Plus généralement, toute application complexe affine $z \\mapsto az + b$ ($a \\in \\mathbb{C}^*$) est : une **translation** de vecteur d’affixe $b$ si $a = 1$, ou une **similitude directe** de centre $\\omega = \\frac{b}{1-a}$, de rapport $|a|$ et d’angle $\\arg(a)$ si $a \\neq 1$ (en particulier une rotation dès que $|a| = 1$ et $a \\neq 1$). La méthode du point fixe $z\' - \\omega = a(z - \\omega)$ est strictement identique à celle des suites arithmético-géométriques !'
    },
    {
      id: 'ex-exp-3-9',
      level: 'tle-exp',
      chapterId: 'exp-3',
      title: 'Racines $n$-ièmes de l’unité : produits des sinus, cosinus et tangentes (Passerelle MPSI)',
      difficulty: 4,
      duration: '40 min',
      tags: ['Racines de l’unité', 'Factorisation polynomiale', 'Produits trigonométriques', 'Passerelle MPSI'],
      statement:
        'Soit $n \\ge 2$ un entier naturel. On note $\\omega_k = \\mathrm{e}^{i\\frac{2k\\pi}{n}}$ ($0 \\le k \\le n - 1$) les $n$ racines $n$-ièmes de l’unité, et on définit le polynôme :\n' +
        '$$\n' +
        'P_n(z) = 1 + z + z^2 + \\dots + z^{n-1} = \\sum_{j=0}^{n-1} z^j.\n' +
        '$$\n' +
        '1. **Factorisation de $P_n$ :** À partir de la factorisation $z^n - 1 = \\displaystyle\\prod_{k=0}^{n-1} (z - \\omega_k)$ et de l’identité $z^n - 1 = (z - 1)P_n(z)$, justifier rigoureusement que pour **tout** $z \\in \\mathbb{C}$ (y compris en $z = 1$ !) :\n' +
        '$$\n' +
        'P_n(z) = \\prod_{k=1}^{n-1} (z - \\omega_k).\n' +
        '$$\n\n' +
        '2. **Évaluation en $z = 1$ et produit des sinus :**\n' +
        'a) Évaluer l’égalité précédente en $z = 1$ pour obtenir $\\displaystyle\\prod_{k=1}^{n-1} (1 - \\omega_k) = n$.\n' +
        'b) En passant aux modules à l’aide de la factorisation par l’angle moitié, démontrer que pour tout entier $n \\ge 2$ :\n' +
        '$$\n' +
        '\\prod_{k=1}^{n-1} \\sin\\!\\left(\\frac{k\\pi}{n}\\right) = \\frac{n}{2^{n-1}}.\n' +
        '$$\n' +
        'Vérifier directement cette formule pour $n = 3$ et $n = 4$.\n\n' +
        '3. **Évaluation en $z = -1$ et produit des cosinus ($n$ impair) :** On suppose désormais que $n = 2p + 1$ est impair (avec $p \\ge 1$).\n' +
        'a) Calculer $P_n(-1)$, puis en prenant le module de $P_n(-1) = \\displaystyle\\prod_{k=1}^{n-1} (-1 - \\omega_k)$, montrer que :\n' +
        '$$\n' +
        '\\prod_{k=1}^{2p} \\left|\\cos\\!\\left(\\frac{k\\pi}{2p + 1}\\right)\\right| = \\frac{1}{2^{2p}}.\n' +
        '$$\n' +
        'b) En regroupant les indices $k$ et $n - k$ ($1 \\le k \\le p$), démontrer que :\n' +
        '$$\n' +
        '\\prod_{k=1}^{p} \\cos\\!\\left(\\frac{k\\pi}{2p + 1}\\right) = \\frac{1}{2^p}.\n' +
        '$$\n\n' +
        '4. **Déduction du produit des tangentes :** Pour tout entier $p \\ge 1$, déduire des questions 2 et 3 que :\n' +
        '$$\n' +
        '\\prod_{k=1}^{p} \\sin\\!\\left(\\frac{k\\pi}{2p + 1}\\right) = \\frac{\\sqrt{2p + 1}}{2^p} \\qquad \\text{et} \\qquad \\prod_{k=1}^{p} \\tan\\!\\left(\\frac{k\\pi}{2p + 1}\\right) = \\sqrt{2p + 1}.\n' +
        '$$',
      hints: [
        'Pour la question 1, l’égalité $P_n(z) = \\prod_{k=1}^{n-1}(z - \\omega_k)$ est d’abord obtenue pour tout $z \\neq 1$ en simplifiant par $(z - 1)$ ; elle s’étend en $z = 1$ par continuité des deux fonctions polynomiales (ou par unicité de l’écriture d’un polynôme).',
        'Pour les questions 3.b et 4, observer que pour $1 \\le k \\le p$, on a $0 < \\dfrac{k\\pi}{2p + 1} < \\dfrac{\\pi}{2}$ (donc sinus et cosinus sont strictement positifs), et que $\\sin\\!\\left(\\pi - x\\right) = \\sin(x)$ tandis que $|\\cos(\\pi - x)| = \\cos(x)$ !'
      ],
      solution:
        '**1. Factorisation du polynôme $P_n(z)$**\n\n' +
        'Les $n$ racines $n$-ièmes de l’unité $\\omega_0 = 1, \\omega_1, \\dots, \\omega_{n-1}$ étant deux à deux distinctes et le polynôme $z^n - 1$ étant unitaire de degré $n$, on dispose pour tout $z \\in \\mathbb{C}$ des deux écritures :\n' +
        '$$\n' +
        '(z - 1)P_n(z) = z^n - 1 = (z - 1)\\prod_{k=1}^{n-1}(z - \\omega_k).\n' +
        '$$\n' +
        'Pour tout $z \\in \\mathbb{C} \\setminus \\{1\\}$, comme $z - 1 \\neq 0$, on peut simplifier par $z - 1$ :\n' +
        '$$\n' +
        'P_n(z) = \\prod_{k=1}^{n-1}(z - \\omega_k).\n' +
        '$$\n' +
        'Les deux membres étant des fonctions polynomiales (donc continues en $z = 1$), en faisant tendre $z \\to 1$ on obtient que l’égalité vaut aussi en $z = 1$ (autrement dit, les deux polynômes sont égaux dans $\\mathbb{C}[z]$).\n\n' +
        '**2. Évaluation en $z = 1$ et produit des sinus**\n\n' +
        'a) En évaluant l’identité de la question 1 en $z = 1$ :\n' +
        '$$\n' +
        '\\prod_{k=1}^{n-1}(1 - \\omega_k) = P_n(1) = \\underbrace{1 + 1 + \\dots + 1}_{n \\text{ termes}} = n.\n' +
        '$$\n\n' +
        'b) Pour tout $k \\in \\{1, \\dots, n - 1\\}$, factorisons $1 - \\omega_k$ par l’angle moitié :\n' +
        '$$\n' +
        '1 - \\omega_k = 1 - \\mathrm{e}^{i\\frac{2k\\pi}{n}} = -2i\\sin\\!\\left(\\frac{k\\pi}{n}\\right)\\mathrm{e}^{i\\frac{k\\pi}{n}}.\n' +
        '$$\n' +
        'Comme $0 < \\dfrac{k\\pi}{n} < \\pi$, on a $\\sin\\!\\left(\\dfrac{k\\pi}{n}\\right) > 0$, d’où $|1 - \\omega_k| = 2\\sin\\!\\left(\\dfrac{k\\pi}{n}\\right)$. En prenant le module des deux membres de $\\displaystyle\\prod_{k=1}^{n-1}(1 - \\omega_k) = n$ :\n' +
        '$$\n' +
        '\\prod_{k=1}^{n-1} \\left(2\\sin\\!\\left(\\frac{k\\pi}{n}\\right)\\right) = n \\iff 2^{n-1} \\prod_{k=1}^{n-1} \\sin\\!\\left(\\frac{k\\pi}{n}\\right) = n \\iff \\prod_{k=1}^{n-1} \\sin\\!\\left(\\frac{k\\pi}{n}\\right) = \\frac{n}{2^{n-1}}.\n' +
        '$$\n' +
        '*Vérifications directes :*\n' +
        '- Pour $n = 3$ : $\\sin\\!\\left(\\dfrac{\\pi}{3}\\right)\\sin\\!\\left(\\dfrac{2\\pi}{3}\\right) = \\dfrac{\\sqrt{3}}{2} \\times \\dfrac{\\sqrt{3}}{2} = \\dfrac{3}{4} = \\dfrac{3}{2^2}$.\n' +
        '- Pour $n = 4$ : $\\sin\\!\\left(\\dfrac{\\pi}{4}\\right)\\sin\\!\\left(\\dfrac{\\pi}{2}\\right)\\sin\\!\\left(\\dfrac{3\\pi}{4}\\right) = \\dfrac{\\sqrt{2}}{2} \\times 1 \\times \\dfrac{\\sqrt{2}}{2} = \\dfrac{1}{2} = \\dfrac{4}{2^3}$.\n\n' +
        '**3. Évaluation en $z = -1$ et produit des cosinus ($n = 2p + 1$ impair)**\n\n' +
        'a) Puisque $n = 2p + 1$ est impair, $(-1)^n = -1$, donc :\n' +
        '$$\n' +
        'P_n(-1) = \\frac{(-1)^n - 1}{-1 - 1} = \\frac{-2}{-2} = 1\n' +
        '$$\n' +
        '*(ou directement $1 - 1 + 1 - \\dots - 1 + 1 = 1$, car il y a $2p + 1$ termes alternés)*.\n' +
        'Par ailleurs, pour tout $k \\in \\{1, \\dots, 2p\\}$, la factorisation par l’angle moitié donne :\n' +
        '$$\n' +
        '|-1 - \\omega_k| = |1 + \\omega_k| = \\left|2\\cos\\!\\left(\\frac{k\\pi}{n}\\right)\\mathrm{e}^{i\\frac{k\\pi}{n}}\\right| = 2\\left|\\cos\\!\\left(\\frac{k\\pi}{n}\\right)\\right|.\n' +
        '$$\n' +
        'En prenant le module de $P_n(-1) = \\displaystyle\\prod_{k=1}^{2p}(-1 - \\omega_k) = 1$, il vient :\n' +
        '$$\n' +
        '2^{2p} \\prod_{k=1}^{2p} \\left|\\cos\\!\\left(\\frac{k\\pi}{2p + 1}\\right)\\right| = 1 \\iff \\prod_{k=1}^{2p} \\left|\\cos\\!\\left(\\frac{k\\pi}{2p + 1}\\right)\\right| = \\frac{1}{2^{2p}}.\n' +
        '$$\n\n' +
        'b) Séparons les indices $k \\in \\{1, \\dots, p\\}$ et leurs symétriques $n - k \\in \\{p + 1, \\dots, 2p\\}$. Pour tout $k \\in \\{1, \\dots, p\\}$, on a $0 < \\dfrac{k\\pi}{n} < \\dfrac{\\pi}{2}$ (donc $\\cos\\!\\left(\\dfrac{k\\pi}{n}\\right) > 0$) et :\n' +
        '$$\n' +
        '\\left|\\cos\\!\\left(\\frac{(n - k)\\pi}{n}\\right)\\right| = \\left|\\cos\\!\\left(\\pi - \\frac{k\\pi}{n}\\right)\\right| = \\left|-\\cos\\!\\left(\\frac{k\\pi}{n}\\right)\\right| = \\cos\\!\\left(\\frac{k\\pi}{n}\\right).\n' +
        '$$\n' +
        'Le produit sur $k \\in \\{1, \\dots, 2p\\}$ est donc exactement le **carré** du produit sur $k \\in \\{1, \\dots, p\\}$ :\n' +
        '$$\n' +
        '\\left(\\prod_{k=1}^{p} \\cos\\!\\left(\\frac{k\\pi}{2p + 1}\\right)\\right)^2 = \\frac{1}{2^{2p}}.\n' +
        '$$\n' +
        'Chaque facteur étant strictement positif, en prenant la racine carrée positive :\n' +
        '$$\n' +
        '\\prod_{k=1}^{p} \\cos\\!\\left(\\frac{k\\pi}{2p + 1}\\right) = \\frac{1}{2^p}.\n' +
        '$$\n\n' +
        '**4. Demi-produit des sinus et produit des tangentes**\n\n' +
        'De la même manière, dans la formule de la question 2.b appliquée à $n = 2p + 1$, comme $\\sin\\!\\left(\\pi - \\dfrac{k\\pi}{n}\\right) = \\sin\\!\\left(\\dfrac{k\\pi}{n}\\right) > 0$ pour $1 \\le k \\le p$, on regroupe les termes symétriques $k$ et $n - k$ :\n' +
        '$$\n' +
        '\\left(\\prod_{k=1}^{p} \\sin\\!\\left(\\frac{k\\pi}{2p + 1}\\right)\\right)^2 = \\frac{2p + 1}{2^{2p}} \\implies \\prod_{k=1}^{p} \\sin\\!\\left(\\frac{k\\pi}{2p + 1}\\right) = \\frac{\\sqrt{2p + 1}}{2^p}.\n' +
        '$$\n' +
        'Enfin, puisque tous les cosinus sont strictement positifs sur $\\left]0\\,;\\, \\dfrac{\\pi}{2}\\right[$, on divise terme à terme les deux égalités :\n' +
        '$$\n' +
        '\\prod_{k=1}^{p} \\tan\\!\\left(\\frac{k\\pi}{2p + 1}\\right) = \\frac{\\displaystyle\\prod_{k=1}^{p} \\sin\\!\\left(\\frac{k\\pi}{2p + 1}\\right)}{\\displaystyle\\prod_{k=1}^{p} \\cos\\!\\left(\\frac{k\\pi}{2p + 1}\\right)} = \\frac{\\sqrt{2p + 1}/2^p}{1/2^p} = \\sqrt{2p + 1}.\n' +
        '$$\n' +
        '*(Par exemple, pour $p = 1$, $\\tan\\!\\left(\\frac{\\pi}{3}\\right) = \\sqrt{3}$ ; pour $p = 3$, $\\tan\\!\\left(\\frac{\\pi}{7}\\right)\\tan\\!\\left(\\frac{2\\pi}{7}\\right)\\tan\\!\\left(\\frac{3\\pi}{7}\\right) = \\sqrt{7}$ !)*',
      agregNote:
        'Cet exercice est un classique absolu des oraux Mines–Ponts et Centrale–Supélec : l’évaluation d’une identité polynomiale factorisée en des points stratégiques ($z = 1$, $z = -1$, voire $z = i$) permet de calculer en quelques lignes des produits trigonométriques inaccessibles par la trigonométrie élémentaire !'
    },

    // -------------------------------------------------------------------------
    // EXP-4 : Arithmétique I — Divisibilité, division euclidienne & congruences
    //         (ex-exp-4-4 à ex-exp-4-9)
    // -------------------------------------------------------------------------
    {
      id: 'ex-exp-4-4',
      level: 'tle-exp',
      chapterId: 'exp-4',
      title: 'Divisibilité dans $\\mathbb{Z}$ par combinaisons linéaires',
      difficulty: 1,
      duration: '15 min',
      tags: ['Divisibilité', 'Combinaison linéaire', 'Analyse-synthèse'],
      statement:
        '1. Déterminer l’ensemble des entiers relatifs $n \\in \\mathbb{Z}$ tels que $(n + 2)$ divise $(3n + 11)$.\n\n' +
        '2. Déterminer l’ensemble des entiers relatifs $n \\in \\mathbb{Z}$ tels que $(2n - 1)$ divise $(5n + 4)$.\n' +
        '*(On veillera à rédiger rigoureusement la réciproque !)*\n\n' +
        '3. Déterminer l’ensemble des entiers relatifs $n \\in \\mathbb{Z}$ tels que $(n - 3)$ divise $(n^2 + 5)$.',
      hints: [
        'Pour éliminer l’inconnue $n$, former une combinaison linéaire de $A(n)$ et $B(n)$ indépendante de $n$ : si $d \\mid A$ et $d \\mid B$, alors $d \\mid (\\alpha A + \\beta B)$ pour tous $\\alpha, \\beta \\in \\mathbb{Z}$.',
        'Lorsque le coefficient $\\alpha$ devant le dividende $B$ vaut $1$ (questions 1 et 3), on a directement une **équivalence** ; lorsqu’il est différent de $\\pm 1$ (question 2, où l’on multiplie $5n + 4$ par $2$), on n’a qu’une **implication**, d’où l’obligation absolue de tester les candidats !'
      ],
      solution:
        '**1. Entiers $n \\in \\mathbb{Z}$ tels que $(n + 2) \\mid (3n + 11)$**\n\n' +
        'Remarquons l’identité valable pour tout $n \\in \\mathbb{Z}$ :\n' +
        '$$\n' +
        '3n + 11 = 3(n + 2) + 5.\n' +
        '$$\n' +
        'Comme $(n + 2)$ divise $3(n + 2)$, on raisonne directement par **équivalence** :\n' +
        '$$\n' +
        '(n + 2) \\mid (3n + 11) \\iff (n + 2) \\mid 5.\n' +
        '$$\n' +
        'Les diviseurs de $5$ dans $\\mathbb{Z}$ (sans oublier les diviseurs négatifs !) sont $\\{-5, -1, 1, 5\\}$. On en déduit :\n' +
        '$$\n' +
        'n + 2 \\in \\{-5, -1, 1, 5\\} \\iff n \\in \\{-7, -3, -1, 3\\}.\n' +
        '$$\n' +
        '*(Vérification : pour $n = -7$, $-5 \\mid -10$ ; pour $n = -3$, $-1 \\mid 2$ ; pour $n = -1$, $1 \\mid 8$ ; pour $n = 3$, $5 \\mid 20$.)*\n' +
        'Conclusion : $\\mathcal{S}_1 = \\{-7\\,;\\, -3\\,;\\, -1\\,;\\, 3\\}$.\n\n' +
        '**2. Entiers $n \\in \\mathbb{Z}$ tels que $(2n - 1) \\mid (5n + 4)$**\n\n' +
        '- *Analyse (condition nécessaire) :* soit $n \\in \\mathbb{Z}$ tel que $(2n - 1) \\mid (5n + 4)$. Comme $(2n - 1) \\mid (2n - 1)$, l’entier $2n - 1$ divise la combinaison linéaire qui élimine $n$ :\n' +
        '$$\n' +
        '2(5n + 4) - 5(2n - 1) = (10n + 8) - (10n - 5) = 13.\n' +
        '$$\n' +
        'Les diviseurs de $13$ dans $\\mathbb{Z}$ sont $\\{-13, -1, 1, 13\\}$. Par suite :\n' +
        '$$\n' +
        '2n - 1 \\in \\{-13, -1, 1, 13\\} \\iff 2n \\in \\{-12, 0, 2, 14\\} \\iff n \\in \\{-6, 0, 1, 7\\}.\n' +
        '$$\n' +
        '- *Synthèse (condition suffisante) :* vérifions chaque candidat car l’étape précédente n’était qu’une implication :\n' +
        '  - $n = -6$ : $2n - 1 = -13$ et $5n + 4 = -26 = 2 \\times (-13)$ : convient ;\n' +
        '  - $n = 0$ : $2n - 1 = -1$ et $5n + 4 = 4 = (-4) \\times (-1)$ : convient ;\n' +
        '  - $n = 1$ : $2n - 1 = 1$ et $5n + 4 = 9 = 9 \\times 1$ : convient ;\n' +
        '  - $n = 7$ : $2n - 1 = 13$ et $5n + 4 = 39 = 3 \\times 13$ : convient.\n\n' +
        'Conclusion : $\\mathcal{S}_2 = \\{-6\\,;\\, 0\\,;\\, 1\\,;\\, 7\\}$.\n\n' +
        '**3. Entiers $n \\in \\mathbb{Z}$ tels que $(n - 3) \\mid (n^2 + 5)$**\n\n' +
        'Faisons apparaître $(n - 3)$ dans $n^2 + 5$ grâce à l’identité remarquable $n^2 - 9 = (n - 3)(n + 3)$ :\n' +
        '$$\n' +
        'n^2 + 5 = (n^2 - 9) + 14 = (n - 3)(n + 3) + 14.\n' +
        '$$\n' +
        'Puisque $(n - 3)$ divise $(n - 3)(n + 3)$, on raisonne par équivalence :\n' +
        '$$\n' +
        '(n - 3) \\mid (n^2 + 5) \\iff (n - 3) \\mid 14.\n' +
        '$$\n' +
        'Les $8$ diviseurs de $14$ dans $\\mathbb{Z}$ sont $\\{-14, -7, -2, -1, 1, 2, 7, 14\\}$. En ajoutant $3$ à chacun :\n' +
        '$$\n' +
        '\\mathcal{S}_3 = \\{-11\\,;\\, -4\\,;\\, 1\\,;\\, 2\\,;\\, 4\\,;\\, 5\\,;\\, 10\\,;\\, 17\\}.\n' +
        '$$',
      agregNote:
        'Deux erreurs classiques coûtent systématiquement des points dans cet exercice : (1) oublier les diviseurs **négatifs** lorsque l’énoncé porte sur $n \\in \\mathbb{Z}$ ; (2) oublier la synthèse à la question 2 ! Ici tous les candidats ont fonctionné parce que $2n - 1$ est impair (donc premier avec le multiplicateur $2$), mais pour $(n + 1) \\mid (3n + 5)$ traité en multipliant par $2$, on aurait introduit des faux candidats si l’on ne vérifiait pas !'
    },
    {
      id: 'ex-exp-4-5',
      level: 'tle-exp',
      chapterId: 'exp-4',
      title: 'Division euclidienne avec paramètre entier et discussion de cas',
      difficulty: 2,
      duration: '20 min',
      tags: ['Division euclidienne', 'Paramètre', 'Disjonction de cas'],
      statement:
        '1. Déterminer, suivant les valeurs de l’entier naturel $n \\in \\mathbb{N}$, le quotient $q$ et le reste $r$ de la division euclidienne de $n^2 + 3n + 5$ par $n + 1$.\n\n' +
        '2. Déterminer, suivant les valeurs de l’entier naturel $n \\in \\mathbb{N}$, le quotient et le reste de la division euclidienne de $2n^2 + 3n - 4$ par $n + 2$.\n\n' +
        '3. Soit $n \\ge 2$ un entier naturel. Déterminer, suivant les valeurs de $n$, le quotient et le reste de la division euclidienne de $n^2 - 2n - 4$ par $n - 1$.',
      hints: [
        'Pour que $a = bq + r$ ($b > 0$) soit la division euclidienne de $a$ par $b$, il faut et il suffit que $q \\in \\mathbb{Z}$, $r \\in \\mathbb{Z}$ ET que le reste vérifie la double inégalité **stricte à droite** : $0 \\le r < b$ !',
        'Si votre première factorisation fait apparaître un terme constant négatif (par exemple $a = bq_1 - c$ avec $c > 0$), décrémenter le quotient d’une unité : $a = b(q_1 - 1) + (b - c)$, puis étudier à partir de quel rang on a $0 \\le b - c < b$.'
      ],
      solution:
        '**1. Division euclidienne de $n^2 + 3n + 5$ par $n + 1$ ($n \\in \\mathbb{N}$)**\n\n' +
        'Notons d’abord que le diviseur $b = n + 1$ vérifie $b \\ge 1 > 0$ pour tout $n \\in \\mathbb{N}$. Effectuons une écriture polynomiale :\n' +
        '$$\n' +
        'n^2 + 3n + 5 = (n + 1)(n + 2) + 3.\n' +
        '$$\n' +
        'Par unicité de la division euclidienne, $q = n + 2$ et $r = 3$ conviennent si et seulement si $0 \\le 3 < n + 1$, c’est-à-dire $n > 2$, soit **$n \\ge 3$**.\n' +
        'Traitons séparément les trois valeurs restantes $n \\in \\{0, 1, 2\\}$ :\n' +
        '- **Pour $n = 0$ :** dividende $5$, diviseur $1$. Comme $5 = 1 \\times 5 + 0$ ($0 \\le 0 < 1$), on a **$q = 5$ et $r = 0$**.\n' +
        '- **Pour $n = 1$ :** dividende $9$, diviseur $2$. Comme $9 = 2 \\times 4 + 1$ ($0 \\le 1 < 2$), on a **$q = 4$ et $r = 1$**.\n' +
        '- **Pour $n = 2$ :** dividende $15$, diviseur $3$. Comme $15 = 3 \\times 5 + 0$ ($0 \\le 0 < 3$), on a **$q = 5$ et $r = 0$**.\n' +
        '- **Pour tout $n \\ge 3$ :** **$q = n + 2$ et $r = 3$**.\n\n' +
        '**2. Division euclidienne de $2n^2 + 3n - 4$ par $n + 2$ ($n \\in \\mathbb{N}$)**\n\n' +
        'Ici encore $b = n + 2 \\ge 2 > 0$. Une première division polynomiale donne :\n' +
        '$$\n' +
        '2n^2 + 3n - 4 = (n + 2)(2n - 1) - 2.\n' +
        '$$\n' +
        'Attention : $-2 < 0$ ne peut **jamais** être un reste de division euclidienne ! Décrémentons donc le quotient de $1$ :\n' +
        '$$\n' +
        '2n^2 + 3n - 4 = (n + 2)(2n - 2) + (n + 2) - 2 = (n + 2)(2n - 2) + n.\n' +
        '$$\n' +
        'Or, pour **tout** entier naturel $n \\in \\mathbb{N}$, on a bien :\n' +
        '$$\n' +
        '0 \\le n < n + 2.\n' +
        '$$\n' +
        'Aucune disjonction de cas n’est nécessaire ! Pour tout $n \\in \\mathbb{N}$, le quotient est **$q = 2n - 2$** et le reste est **$r = n$**.\n' +
        '*(Vérifications : pour $n = 0$, $-4 = 2 \\times (-2) + 0$ ; pour $n = 1$, $1 = 3 \\times 0 + 1$ ; pour $n = 2$, $10 = 4 \\times 2 + 2$.)*\n\n' +
        '**3. Division euclidienne de $n^2 - 2n - 4$ par $n - 1$ ($n \\ge 2$)**\n\n' +
        'Pour $n \\ge 2$, le diviseur $b = n - 1$ est bien strictement positif ($b \\ge 1$). Écrivons :\n' +
        '$$\n' +
        'n^2 - 2n - 4 = (n - 1)^2 - 5 = (n - 1)(n - 1) - 5.\n' +
        '$$\n' +
        'Comme $-5 < 0$, décrémentons le quotient d’une unité :\n' +
        '$$\n' +
        'n^2 - 2n - 4 = (n - 1)(n - 2) + (n - 1) - 5 = (n - 1)(n - 2) + (n - 6).\n' +
        '$$\n' +
        'Examinons la condition d’encadrement $0 \\le n - 6 < n - 1$. L’inégalité de droite $-6 < -1$ est toujours vraie, et l’inégalité de gauche équivaut à **$n \\ge 6$**.\n' +
        'Étudions au cas par cas les petites valeurs $n \\in \\{2, 3, 4, 5\\}$ :\n' +
        '- **Pour $n = 2$ :** dividende $-4$, diviseur $1$. $-4 = 1 \\times (-4) + 0 \\implies$ **$q = -4$, $r = 0$**.\n' +
        '- **Pour $n = 3$ :** dividende $-1$, diviseur $2$. $-1 = 2 \\times (-1) + 1$ ($0 \\le 1 < 2$) $\\implies$ **$q = -1$, $r = 1$**.\n' +
        '- **Pour $n = 4$ :** dividende $4$, diviseur $3$. $4 = 3 \\times 1 + 1 \\implies$ **$q = 1$, $r = 1$**.\n' +
        '- **Pour $n = 5$ :** dividende $11$, diviseur $4$. $11 = 4 \\times 2 + 3 \\implies$ **$q = 2$, $r = 3$**.\n' +
        '- **Pour tout $n \\ge 6$ :** **$q = n - 2$ et $r = n - 6$**.',
      agregNote:
        'Cet exercice illustre le cœur même du théorème de la division euclidienne dans $\\mathbb{Z}$ : même lorsque le dividende $a$ est **négatif** (comme $-1$ divisé par $2$ pour $n = 3$ à la question 3), le reste $r$ est **toujours positif ou nul** ($-1 = 2 \\times (-1) + 1$, et surtout pas $2 \\times 0 - 1$ !). Vérifiez toujours explicitement les deux inégalités $0 \\le r$ ET $r < b$.'
    },
    {
      id: 'ex-exp-4-6',
      level: 'tle-exp',
      chapterId: 'exp-4',
      title: 'Preuve des critères de divisibilité par $9$ et par $11$ via congruences',
      difficulty: 2,
      duration: '20 min',
      tags: ['Congruences', 'Numération décimale', 'Critères de divisibilité'],
      statement:
        'Tout entier naturel $N$ s’écrit en base $10$ sous la forme :\n' +
        '$$\n' +
        'N = \\overline{a_k a_{k-1} \\dots a_1 a_0}^{\\,10} = \\sum_{j=0}^{k} a_j \\cdot 10^j, \\qquad \\text{avec } a_j \\in \\{0, 1, \\dots, 9\\}.\n' +
        '$$\n' +
        '1. **Critère de divisibilité par $9$ :** montrer que pour tout $j \\in \\mathbb{N}$, $10^j \\equiv 1 \\pmod{9}$, puis démontrer que :\n' +
        '$$\n' +
        'N \\equiv \\sum_{j=0}^{k} a_j \\pmod{9},\n' +
        '$$\n' +
        'et en déduire le critère exact de divisibilité par $9$ (par équivalence).\n\n' +
        '2. **Critère de divisibilité par $11$ :** montrer que pour tout $j \\in \\mathbb{N}$, $10^j \\equiv (-1)^j \\pmod{11}$, puis démontrer que :\n' +
        '$$\n' +
        'N \\equiv \\sum_{j=0}^{k} (-1)^j a_j \\pmod{11},\n' +
        '$$\n' +
        'et énoncer précisément le critère de divisibilité par $11$.\n\n' +
        '3. **Applications :**\n' +
        'a) Sans poser la division, déterminer le reste de la division euclidienne de $M = 74\\,835\\,192$ par $9$, puis par $11$.\n' +
        'b) Déterminer tous les couples de chiffres $(x, y) \\in \\{0, 1, \\dots, 9\\}^2$ tels que l’entier à six chiffres $K = \\overline{5x34y2}^{\\,10}$ soit simultanément divisible par $9$ et par $11$.',
      hints: [
        'Utiliser la compatibilité des congruences avec les puissances, la multiplication et l’addition : $10 \\equiv 1 \\pmod{9}$ et $10 \\equiv -1 \\pmod{11}$.',
        'Pour la question 3.b, encadrer soigneusement $x + y \\in [0\\,;\\, 18]$ et $x - y \\in [-9\\,;\\, 9]$ afin de lister toutes les valeurs possibles de $x + y$ et $x - y$, puis résoudre les systèmes linéaires obtenus en vérifiant $x, y \\in \\{0, \\dots, 9\\}$ !'
      ],
      solution:
        '**1. Démonstration du critère de divisibilité par $9$**\n\n' +
        'Comme $10 = 9 + 1$, on a $10 \\equiv 1 \\pmod{9}$. Par compatibilité des congruences avec les puissances, pour tout entier naturel $j$ :\n' +
        '$$\n' +
        '10^j \\equiv 1^j = 1 \\pmod{9}.\n' +
        '$$\n' +
        'Par compatibilité avec la multiplication par $a_j$ puis avec la somme finie de $j = 0$ à $k$ :\n' +
        '$$\n' +
        'N = \\sum_{j=0}^{k} a_j \\cdot 10^j \\equiv \\sum_{j=0}^{k} a_j \\cdot 1 = \\sum_{j=0}^{k} a_j \\pmod{9}.\n' +
        '$$\n' +
        'En particulier, $N$ et la somme de ses chiffres ont le **même reste** dans la division euclidienne par $9$, d’où le critère par équivalence :\n' +
        '$$\n' +
        '9 \\mid N \\iff N \\equiv 0 \\pmod{9} \\iff \\sum_{j=0}^{k} a_j \\equiv 0 \\pmod{9} \\iff 9 \\mid \\sum_{j=0}^{k} a_j.\n' +
        '$$\n\n' +
        '**2. Démonstration du critère de divisibilité par $11$**\n\n' +
        'Comme $10 = 11 - 1$, on a $10 \\equiv -1 \\pmod{11}$. Pour tout entier naturel $j$, par passage à la puissance $j$ :\n' +
        '$$\n' +
        '10^j \\equiv (-1)^j \\pmod{11}.\n' +
        '$$\n' +
        'Par multiplication par $a_j$ et sommation :\n' +
        '$$\n' +
        'N = \\sum_{j=0}^{k} a_j \\cdot 10^j \\equiv \\sum_{j=0}^{k} (-1)^j a_j = (a_0 + a_2 + a_4 + \\dots) - (a_1 + a_3 + a_5 + \\dots) \\pmod{11}.\n' +
        '$$\n' +
        '**Critère :** un entier naturel $N$ est divisible par $11$ si et seulement si la **somme alternée de ses chiffres** (somme des chiffres de rang pair en partant des unités diminuée de la somme des chiffres de rang impair) est divisible par $11$.\n\n' +
        '**3. Applications**\n\n' +
        'a) Pour $M = 74\\,835\\,192$ :\n' +
        '- **Modulo $9$ :** la somme des chiffres vaut $7 + 4 + 8 + 3 + 5 + 1 + 9 + 2 = 39 = 4 \\times 9 + 3$, donc $M \\equiv 3 \\pmod{9}$. Comme $0 \\le 3 < 9$, le reste de la division euclidienne de $M$ par $9$ est **$3$**.\n' +
        '- **Modulo $11$ :** en partant du chiffre des unités ($a_0 = 2$), la somme alternée vaut :\n' +
        '$$\n' +
        '(2 + 1 + 3 + 4) - (9 + 5 + 8 + 7) = 10 - 29 = -19.\n' +
        '$$\n' +
        'Or $-19 = -2 \\times 11 + 3 \\equiv 3 \\pmod{11}$. Comme $0 \\le 3 < 11$, le reste de la division euclidienne de $M$ par $11$ est également **$3$**.\n\n' +
        'b) Pour $K = \\overline{5x34y2}^{\\,10}$ avec $x, y \\in \\{0, 1, \\dots, 9\\}$ :\n' +
        '- **Divisibilité par $9$ :** la somme des chiffres est $5 + x + 3 + 4 + y + 2 = 14 + x + y$.\n' +
        '$$\n' +
        '9 \\mid K \\iff 14 + x + y \\equiv 0 \\pmod{9} \\iff x + y \\equiv -14 \\equiv 4 \\pmod{9}.\n' +
        '$$\n' +
        'Comme $0 \\le x + y \\le 18$, les seules valeurs possibles sont **$x + y = 4$** ou **$x + y = 13$**.\n\n' +
        '- **Divisibilité par $11$ :** les chiffres de rang pair (en partant des unités) sont $2, 4, x$, et ceux de rang impair sont $y, 3, 5$. La somme alternée est :\n' +
        '$$\n' +
        '(2 + 4 + x) - (y + 3 + 5) = x - y - 2.\n' +
        '$$\n' +
        '$$\n' +
        '11 \\mid K \\iff x - y - 2 \\equiv 0 \\pmod{11} \\iff x - y \\equiv 2 \\pmod{11}.\n' +
        '$$\n' +
        'Comme $-9 \\le x - y \\le 9$, les seules valeurs possibles sont **$x - y = 2$** ou **$x - y = -9$**.\n\n' +
        '- **Résolution des quatre systèmes possibles :**\n' +
        '  1. $\\begin{cases} x + y = 4 \\\\ x - y = 2 \\end{cases} \\iff (x, y) = (3, 1)$ : tous deux appartiennent à $\\{0, \\dots, 9\\}$, **valide** !\n' +
        '  2. $\\begin{cases} x + y = 4 \\\\ x - y = -9 \\end{cases} \\implies 2x = -5$ : impossible dans $\\mathbb{Z}$.\n' +
        '  3. $\\begin{cases} x + y = 13 \\\\ x - y = 2 \\end{cases} \\implies 2x = 15$ : impossible dans $\\mathbb{Z}$.\n' +
        '  4. $\\begin{cases} x + y = 13 \\\\ x - y = -9 \\end{cases} \\implies x = 2$ et $y = 11$ : **rejeté** car $y > 9$ n’est pas un chiffre !\n\n' +
        'Il existe donc un **unique couple solution : $(x, y) = (3, 1)$**, donnant $K = 533\\,412$.\n' +
        '*(Vérification : $533\\,412 = 9 \\times 59\\,268 = 11 \\times 48\\,492 = 99 \\times 5\\,388$.)*',
      agregNote:
        'Ces deux critères expliquent pourquoi $10$ est une base si commode modulo $9$ ($10 \\equiv 1$) et modulo $11$ ($10 \\equiv -1$). En base $b$ quelconque, les mêmes preuves livrent immédiatement les critères de divisibilité par $b - 1$ (somme des chiffres) et par $b + 1$ (somme alternée des chiffres) ! Attention à l’ordre des signes dans le critère par $11$ lorsqu’on cherche le **reste** (et pas seulement la divisibilité) : le signe $+$ doit absolument porter sur le chiffre des **unités** $a_0$ !'
    },
    {
      id: 'ex-exp-4-7',
      level: 'tle-exp',
      chapterId: 'exp-4',
      title: 'Résidus cubiques modulo $9$ et $7$, et obstruction aux sommes de trois carrés',
      difficulty: 3,
      duration: '25 min',
      tags: ['Congruences', 'Cubes et carrés', 'Récurrence', 'Absurde'],
      statement:
        '**1. Cubes modulo $9$ :**\n' +
        'a) Déterminer tous les restes possibles de $x^3$ dans la division euclidienne par $9$ pour $x \\in \\mathbb{Z}$.\n' +
        'b) En déduire qu’aucun entier congru à $4$ ou à $5$ modulo $9$ ne peut s’écrire comme somme de trois cubes d’entiers relatifs ($x^3 + y^3 + z^3$). Montrer que $2029$ n’est pas somme de trois cubes dans $\\mathbb{Z}$.\n\n' +
        '**2. Carrés et cubes modulo $7$ :**\n' +
        'a) Déterminer l’ensemble des restes modulo $7$ de $x^2$, puis de $x^3$, pour $x \\in \\mathbb{Z}$.\n' +
        'b) En déduire que l’équation $x^3 + y^3 = 7z + 3$ n’a aucune solution dans $\\mathbb{Z}^3$, et démontrer que pour tous entiers relatifs $a, b$ :\n' +
        '$$\n' +
        '7 \\mid (a^2 + b^2) \\implies (7 \\mid a \\text{ et } 7 \\mid b).\n' +
        '$$\n\n' +
        '**3. Obstruction générale aux sommes de trois carrés (modulo $4$ et modulo $8$) :**\n' +
        'a) À l’aide des congruences modulo $8$ puis modulo $4$, montrer qu’aucun entier congru à $7 \\pmod{8}$ n’est somme de trois carrés d’entiers, et que si $x^2 + y^2 + z^2 \\equiv 0 \\pmod{4}$, alors $x$, $y$ et $z$ sont nécessairement tous pairs.\n' +
        'b) En déduire par récurrence sur $a \\in \\mathbb{N}$ qu’aucun entier de la forme $4^a(8k + 7)$ (avec $a, k \\in \\mathbb{N}$) n’est somme de trois carrés d’entiers (par exemple $28$ ou $60$).',
      hints: [
        'Pour $x^3 \\pmod{9}$, écrire $x = 3q + r$ avec $r \\in \\{-1, 0, 1\\}$ et développer $(3q + r)^3 = 27q^3 + 27q^2 r + 9qr^2 + r^3 \\equiv r^3 \\pmod{9}$ : trois lignes suffisent au lieu de tester neuf cas !',
        'Pour 3.b, dans l’hérédité, si $x^2 + y^2 + z^2 = 4^{a+1}(8k + 7)$, le membre de droite est multiple de $4$, donc $x = 2x\'$, $y = 2y\'$, $z = 2z\'$ d’après 3.a ; il ne reste qu’à diviser toute l’égalité par $4$ !'
      ],
      solution:
        '**1. Cubes modulo $9$ et problème des trois cubes**\n\n' +
        'a) Tout entier $x \\in \\mathbb{Z}$ s’écrit $x = 3q + r$ avec $q \\in \\mathbb{Z}$ et $r \\in \\{-1, 0, 1\\}$. En développant par le binôme de Newton :\n' +
        '$$\n' +
        'x^3 = (3q + r)^3 = 27q^3 + 27q^2 r + 9qr^2 + r^3 = 9(3q^3 + 3q^2 r + qr^2) + r^3 \\equiv r^3 \\pmod{9}.\n' +
        '$$\n' +
        'Or $(-1)^3 = -1 \\equiv 8$, $0^3 = 0$ et $1^3 = 1$. Ainsi, pour tout $x \\in \\mathbb{Z}$, le reste de $x^3$ par $9$ appartient à **$\\{0, 1, 8\\}$** (autrement dit $x^3 \\equiv -1, 0 \\text{ ou } 1 \\pmod{9}$).\n\n' +
        'b) Par suite, pour tout triplet $(x, y, z) \\in \\mathbb{Z}^3$, la somme $x^3 + y^3 + z^3$ est congrue modulo $9$ à une somme de trois éléments de $\\{-1, 0, 1\\}$, donc appartient nécessairement à :\n' +
        '$$\n' +
        '\\{-3, -2, -1, 0, 1, 2, 3\\} \\equiv \\{0, 1, 2, 3, 6, 7, 8\\} \\pmod{9}.\n' +
        '$$\n' +
        'Les classes $4 \\pmod{9}$ et $5 \\pmod{9}$ sont donc **inatteignables**.\n' +
        'Pour $2029$, la somme de ses chiffres vaut $2 + 0 + 2 + 9 = 13 \\equiv 4 \\pmod{9}$, donc $2029 \\equiv 4 \\pmod{9}$ : **$2029$ n’est pas somme de trois cubes d’entiers relatifs**.\n\n' +
        '**2. Carrés et cubes modulo $7$**\n\n' +
        'a) Tout entier $x \\in \\mathbb{Z}$ est congru modulo $7$ à un élément de $\\{0, \\pm 1, \\pm 2, \\pm 3\\}$ :\n' +
        '- **Carrés modulo $7$ :** $0^2 = 0$, $(\\pm 1)^2 = 1$, $(\\pm 2)^2 = 4$, $(\\pm 3)^2 = 9 \\equiv 2 \\pmod{7}$. Les restes possibles de $x^2$ modulo $7$ sont **$\\{0, 1, 2, 4\\}$**.\n' +
        '- **Cubes modulo $7$ :** $0^3 = 0$, $1^3 = 1$, $(-1)^3 \\equiv 6$, $2^3 = 8 \\equiv 1$, $(-2)^3 \\equiv 6$, $3^3 = 27 \\equiv 6$, $(-3)^3 \\equiv 1 \\pmod{7}$. Les restes possibles de $x^3$ modulo $7$ sont **$\\{0, 1, 6\\}$** (soit $\\{-1, 0, 1\\} \\pmod{7}$).\n\n' +
        'b) - **Équation $x^3 + y^3 = 7z + 3$ :** modulo $7$, on aurait $x^3 + y^3 \\equiv 3 \\pmod{7}$. Or la somme de deux éléments de $\\{-1, 0, 1\\}$ ne peut prendre que les valeurs $\\{-2, -1, 0, 1, 2\\} \\equiv \\{5, 6, 0, 1, 2\\} \\pmod{7}$, jamais $3$. L’équation n’admet donc **aucune solution dans $\\mathbb{Z}^3$**.\n' +
        '- **Implication $7 \\mid (a^2 + b^2) \\implies 7 \\mid a$ et $7 \\mid b$ :** dressons toutes les sommes possibles de deux carrés modulo $7$ (pris dans $\\{0, 1, 2, 4\\}$) :\n' +
        '  - $0 + 0 = 0$, $0 + 1 = 1$, $0 + 2 = 2$, $0 + 4 = 4$ ;\n' +
        '  - $1 + 1 = 2$, $1 + 2 = 3$, $1 + 4 = 5$ ;\n' +
        '  - $2 + 2 = 4$, $2 + 4 = 6$, $4 + 4 = 8 \\equiv 1 \\pmod{7}$.\n' +
        '  La **seule** combinaison donnant $0 \\pmod{7}$ est $a^2 \\equiv 0 \\pmod{7}$ et $b^2 \\equiv 0 \\pmod{7}$. Or d’après la table de $x^2 \\pmod{7}$, $x^2 \\equiv 0 \\pmod{7} \\iff x \\equiv 0 \\pmod{7}$. Donc $7 \\mid a$ et $7 \\mid b$.\n\n' +
        '**3. Obstruction générale $4^a(8k + 7)$ aux sommes de trois carrés**\n\n' +
        'a) - *Modulo $8$ :* pour $x \\equiv 0, \\pm 1, \\pm 2, \\pm 3, 4 \\pmod{8}$, on trouve $x^2 \\equiv 0, 1, 4, 1, 0 \\pmod{8}$, donc $x^2 \\in \\{0, 1, 4\\} \\pmod{8}$. En testant toutes les sommes de trois éléments de $\\{0, 1, 4\\}$ modulo $8$, on n’obtient que $\\{0, 1, 2, 3, 4, 5, 6\\}$ et jamais $7 \\pmod{8}$. Donc aucun entier de la forme $8k + 7$ n’est somme de trois carrés.\n' +
        '- *Modulo $4$ :* pour tout $x \\in \\mathbb{Z}$, $x^2 \\equiv 0 \\pmod{4}$ si $x$ est pair et $x^2 \\equiv 1 \\pmod{4}$ si $x$ est impair. Par suite, $x^2 + y^2 + z^2 \\in \\{0, 1, 2, 3\\} \\pmod{4}$ selon le nombre de termes impairs (respectivement $0, 1, 2$ ou $3$). L’égalité $x^2 + y^2 + z^2 \\equiv 0 \\pmod{4}$ impose donc exactement **zéro terme impair** : $x$, $y$ et $z$ sont tous pairs.\n\n' +
        'b) Pour tout $a \\in \\mathbb{N}$, notons $\\mathcal{P}(a)$ la propriété : « pour tout $k \\in \\mathbb{N}$, l’entier $4^a(8k + 7)$ n’est pas somme de trois carrés d’entiers ».\n' +
        '- **Initialisation ($a = 0$) :** $4^0(8k + 7) = 8k + 7$, établi à la question 3.a. Donc $\\mathcal{P}(0)$ est vraie.\n' +
        '- **Hérédité :** supposons $\\mathcal{P}(a)$ vraie pour un entier $a \\in \\mathbb{N}$, et supposons par l’absurde qu’il existe $k \\in \\mathbb{N}$ et $(x, y, z) \\in \\mathbb{Z}^3$ tels que :\n' +
        '$$\n' +
        'x^2 + y^2 + z^2 = 4^{a+1}(8k + 7).\n' +
        '$$\n' +
        'Comme $a + 1 \\ge 1$, le second membre est multiple de $4$, donc $x^2 + y^2 + z^2 \\equiv 0 \\pmod{4}$. D’après 3.a, $x$, $y$ et $z$ sont pairs : il existe $x\', y\', z\' \\in \\mathbb{Z}$ tels que $x = 2x\'$, $y = 2y\'$ et $z = 2z\'$. En substituant et en divisant par $4$ :\n' +
        '$$\n' +
        '4\\bigl(x\'^2 + y\'^2 + z\'^2\\bigr) = 4^{a+1}(8k + 7) \\iff x\'^2 + y\'^2 + z\'^2 = 4^a(8k + 7),\n' +
        '$$\n' +
        'ce qui contredit l’hypothèse de récurrence $\\mathcal{P}(a)$ ! Donc $\\mathcal{P}(a + 1)$ est vraie.\n' +
        '- **Conclusion :** par récurrence, aucun entier de la forme $4^a(8k + 7)$ (tels que $28 = 4^1 \\times 7$ ou $60 = 4^1 \\times 15$) n’est somme de trois carrés d’entiers.',
      agregNote:
        'Cet exercice réunit deux célèbres résultats de théorie des nombres : (1) le **théorème des trois carrés de Legendre** affirme réciproquement que tout entier qui n’est PAS de la forme $4^a(8k + 7)$ est somme de trois carrés ; (2) pour les trois cubes (question 1), l’obstruction modulo $9$ est la seule connue — il a fallu attendre 2019 et des millions d’heures de calcul pour trouver les solutions de $x^3 + y^3 + z^3 = 33$ et $42$ !'
    },
    {
      id: 'ex-exp-4-8',
      level: 'tle-exp',
      chapterId: 'exp-4',
      title: 'Équations et systèmes de congruences : inversibles, cas non premier et restes chinois',
      difficulty: 3,
      duration: '25 min',
      tags: ['Congruences', 'Équation modulaire', 'Système de congruences'],
      statement:
        '1. Résoudre dans $\\mathbb{Z}$ l’équation de congruence :\n' +
        '$$\n' +
        '(E_1) : 7x \\equiv 4 \\pmod{11}.\n' +
        '$$\n' +
        'On déterminera d’abord un entier $u$ tel que $7u \\equiv 1 \\pmod{11}$, puis on rédigera soigneusement le sens direct **et** la réciproque.\n\n' +
        '2. **Piège d’un module composé :** Résoudre dans $\\mathbb{Z}$ les deux équations suivantes :\n' +
        '- $(E_2) : 6x \\equiv 9 \\pmod{15}$\n' +
        '- $(E_3) : 6x \\equiv 4 \\pmod{15}$.\n' +
        '*(Attention : on ne peut jamais « simplifier » une congruence sans diviser aussi le module par le facteur commun !)*\n\n' +
        '3. **Système de congruences :** Résoudre dans $\\mathbb{Z}$ le système :\n' +
        '$$\n' +
        '(S) : \\begin{cases} x \\equiv 1 \\pmod{4} \\\\ x \\equiv 3 \\pmod{9} \\end{cases}\n' +
        '$$\n' +
        'puis déterminer le plus petit entier naturel strictement supérieur à $100$ qui soit solution de $(S)$.',
      hints: [
        'Pour $(E_2)$ et $(E_3)$, revenir à la définition exacte de la congruence : $6x \\equiv b \\pmod{15} \\iff \\exists k \\in \\mathbb{Z},\\; 6x - b = 15k$, et regarder si tous les termes sont divisibles par $3$ !',
        'Pour $(S)$, traduire la congruence de plus grand module par $x = 3 + 9k$ ($k \\in \\mathbb{Z}$), puis substituer dans $x \\equiv 1 \\pmod{4}$ en réduisant $9 \\equiv 1 \\pmod{4}$.'
      ],
      solution:
        '**1. Résolution de $(E_1) : 7x \\equiv 4 \\pmod{11}$**\n\n' +
        'Cherchons un inverse de $7$ modulo $11$. On remarque que $7 \\times 8 = 56 = 5 \\times 11 + 1 \\equiv 1 \\pmod{11}$ (ou encore $7 \\times (-3) = -21 = -2 \\times 11 + 1 \\equiv 1 \\pmod{11}$).\n' +
        '- *Sens direct :* si $x \\in \\mathbb{Z}$ vérifie $7x \\equiv 4 \\pmod{11}$, alors en multipliant les deux membres par $8$ :\n' +
        '$$\n' +
        '8 \\times 7x \\equiv 8 \\times 4 \\pmod{11} \\implies 1 \\cdot x \\equiv 32 \\pmod{11}.\n' +
        '$$\n' +
        'Or $32 = 2 \\times 11 + 10 \\equiv 10 \\pmod{11}$, donc $x \\equiv 10 \\pmod{11}$.\n' +
        '- *Réciproque :* si $x \\equiv 10 \\equiv -1 \\pmod{11}$, alors $7x \\equiv 7 \\times (-1) = -7 = -11 + 4 \\equiv 4 \\pmod{11}$.\n\n' +
        'Conclusion : $\\mathcal{S}_1 = \\{10 + 11k \\mid k \\in \\mathbb{Z}\\}$.\n\n' +
        '**2. Équations modulo le nombre composé $15$**\n\n' +
        '- **Résolution de $(E_2) : 6x \\equiv 9 \\pmod{15}$ :** revenons à la définition par divisibilité :\n' +
        '$$\n' +
        '6x \\equiv 9 \\pmod{15} \\iff \\exists k \\in \\mathbb{Z},\\; 6x - 9 = 15k \\iff \\exists k \\in \\mathbb{Z},\\; 2x - 3 = 5k \\iff 2x \\equiv 3 \\pmod{5}.\n' +
        '$$\n' +
        '*(Notez que le module a été divisé par $3$ !)*\n' +
        'Comme $3 \\times 2 = 6 \\equiv 1 \\pmod{5}$, multiplions par $3$ :\n' +
        '- si $2x \\equiv 3 \\pmod{5}$, alors $x \\equiv 9 \\equiv 4 \\pmod{5}$ ;\n' +
        '- réciproquement, si $x = 4 + 5m$ ($m \\in \\mathbb{Z}$), alors $6x = 24 + 30m = 9 + 15(1 + 2m) \\equiv 9 \\pmod{15}$.\n\n' +
        'Conclusion : $\\mathcal{S}_2 = \\{4 + 5m \\mid m \\in \\mathbb{Z}\\}$ (ce qui correspond modulo $15$ à **trois** classes distinctes : $x \\equiv 4, 9 \\text{ ou } 14 \\pmod{15}$ !).\n\n' +
        '- **Résolution de $(E_3) : 6x \\equiv 4 \\pmod{15}$ :** supposons qu’il existe $x \\in \\mathbb{Z}$ solution. Alors il existe $k \\in \\mathbb{Z}$ tel que $6x - 4 = 15k$, soit $3(2x - 5k) = 4$. Ainsi $3$ diviserait $4$, ce qui est absurde !\n' +
        'Conclusion : $\\mathcal{S}_3 = \\emptyset$.\n\n' +
        '**3. Résolution du système $(S)$**\n\n' +
        'Soit $x \\in \\mathbb{Z}$. La seconde congruence $x \\equiv 3 \\pmod{9}$ équivaut à l’existence d’un entier $k \\in \\mathbb{Z}$ tel que $x = 3 + 9k$.\n' +
        'Reportons cette expression dans la première congruence, en utilisant $9 = 2 \\times 4 + 1 \\equiv 1 \\pmod{4}$ :\n' +
        '$$\n' +
        '3 + 9k \\equiv 1 \\pmod{4} \\iff 3 + k \\equiv 1 \\pmod{4} \\iff k \\equiv -2 \\equiv 2 \\pmod{4}.\n' +
        '$$\n' +
        'Il existe donc $m \\in \\mathbb{Z}$ tel que $k = 2 + 4m$, ce qui fournit :\n' +
        '$$\n' +
        'x = 3 + 9(2 + 4m) = 21 + 36m.\n' +
        '$$\n' +
        '*Synthèse (vérification) :* pour tout $m \\in \\mathbb{Z}$, $21 + 36m = 4(5 + 9m) + 1 \\equiv 1 \\pmod{4}$ et $21 + 36m = 9(2 + 4m) + 3 \\equiv 3 \\pmod{9}$.\n' +
        'L’ensemble des solutions est donc $\\mathcal{S} = \\{21 + 36m \\mid m \\in \\mathbb{Z}\\}$.\n\n' +
        '*Plus petit entier strictement supérieur à $100$ :*\n' +
        '$$\n' +
        '21 + 36m > 100 \\iff 36m > 79 \\iff m > \\frac{79}{36} \\approx 2{,}19.\n' +
        '$$\n' +
        'Le plus petit entier convenable est $m = 3$, ce qui donne **$x = 21 + 36 \\times 3 = 129$**.\n' +
        '*(Contrôle : $129 = 4 \\times 32 + 1$ et $129 = 9 \\times 14 + 3$.)*',
      agregNote:
        'Retenez la règle d’or de simplification des congruences : $ca \\equiv cb \\pmod{cn} \\iff a \\equiv b \\pmod{n}$ (pour $c \\in \\mathbb{N}^*$). Diviser seulement les deux membres de $6x \\equiv 9 \\pmod{15}$ par $3$ sans diviser le module $15$ aurait conduit à la fausse réponse $x \\equiv 4 \\pmod{15}$, oubliant les deux tiers des solutions !'
    },
    {
      id: 'ex-exp-4-9',
      level: 'tle-exp',
      chapterId: 'exp-4',
      title: 'Puissances modulo $13$, divisibilité par congruences et par récurrence (Défi Majorant)',
      difficulty: 4,
      duration: '35 min',
      tags: ['Congruences', 'Puissances', 'Récurrence', 'Défi Majorant'],
      statement:
        '**Partie A — Calcul de $2026^{2027}$ modulo $13$**\n' +
        '1. Déterminer un entier relatif $a$ de petite valeur absolue tel que $2026 \\equiv a \\pmod{13}$.\n' +
        '2. Calculer les puissances successives de $a$ modulo $13$ jusqu’à trouver une puissance congrue à $-1$ ou à $1$ modulo $13$.\n' +
        '3. En déduire le reste exact de la division euclidienne de $2026^{2027}$ par $13$.\n\n' +
        '**Partie B — Deux preuves comparées de divisibilité**\n' +
        '4. Pour tout entier naturel $n$, on pose $A_n = 3^{2n+1} + 2^{n+2}$.\n' +
        'Démontrer que $7$ divise $A_n$ pour tout $n \\in \\mathbb{N}$ par **deux méthodes indépendantes** :\n' +
        '- *Méthode 1 :* à l’aide des congruences modulo $7$ ;\n' +
        '- *Méthode 2 :* par un raisonnement par récurrence (sans utiliser de congruences).\n\n' +
        '**Partie C — Prolongements (Passerelle MPSI)**\n' +
        '5. Démontrer que pour tout $n \\in \\mathbb{N}$, l’entier $B_n = 5^{2n+1} + 2^{n+4} + 2^{n+1}$ est divisible par $23$.\n' +
        '6. Déterminer l’ensemble de tous les entiers naturels $n$ tels que $2026^n + 2^n$ soit divisible par $13$.',
      hints: [
        'Dans la Partie A, utiliser $2026 = 13 \\times 155 + 11$, d’où $2026 \\equiv -2 \\pmod{13}$, et remarquer que $(-2)^6 = 64 = 5 \\times 13 - 1 \\equiv -1 \\pmod{13}$ !',
        'Pour la récurrence de la question 4 (Méthode 2), relier $A_{n+1}$ à $A_n$ en éliminant l’une des deux puissances : par exemple $A_{n+1} = 9 \\cdot 3^{2n+1} + 2 \\cdot 2^{n+2} = 2A_n + 7 \\cdot 3^{2n+1}$ !'
      ],
      solution:
        '**Partie A — Reste de $2026^{2027}$ modulo $13$**\n\n' +
        '**1.** Effectuons la division euclidienne de $2026$ par $13$ : $13 \\times 155 = 2015$, donc $2026 = 13 \\times 155 + 11$. Ainsi :\n' +
        '$$\n' +
        '2026 \\equiv 11 \\equiv -2 \\pmod{13}.\n' +
        '$$\n\n' +
        '**2.** Calculons les premières puissances de $-2$ modulo $13$ :\n' +
        '- $(-2)^1 = -2 \\equiv 11 \\pmod{13}$ ;\n' +
        '- $(-2)^2 = 4 \\pmod{13}$ ;\n' +
        '- $(-2)^3 = -8 \\equiv 5 \\pmod{13}$ ;\n' +
        '- $(-2)^4 = 16 \\equiv 3 \\pmod{13}$ ;\n' +
        '- $(-2)^5 = -32 \\equiv -6 \\equiv 7 \\pmod{13}$ ;\n' +
        '- $(-2)^6 = 64 = 5 \\times 13 - 1 \\equiv -1 \\pmod{13}$ (et donc $(-2)^{12} \\equiv (-1)^2 = 1 \\pmod{13}$).\n\n' +
        '**3.** Effectuons la division euclidienne de l’exposant $2027$ par $6$ : comme $6 \\times 337 = 2022$, on a $2027 = 6 \\times 337 + 5$. Par compatibilité des congruences avec les puissances :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '2026^{2027} &\\equiv (-2)^{2027} = \\bigl((-2)^6\\bigr)^{337} \\times (-2)^5 \\pmod{13} \\\\\n' +
        '&\\equiv (-1)^{337} \\times 7 = -7 \\equiv 6 \\pmod{13}.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Comme $0 \\le 6 < 13$, le reste de la division euclidienne de $2026^{2027}$ par $13$ est **$6$**.\n' +
        '*(Contrôle via la période $12$ : $2027 = 12 \\times 168 + 11$, et $(-2)^{11} = (-2)^6(-2)^5 \\equiv (-1) \\times 7 = -7 \\equiv 6 \\pmod{13}$.)*\n\n' +
        '**Partie B — Divisibilité de $A_n = 3^{2n+1} + 2^{n+2}$ par $7$**\n\n' +
        '**4. Méthode 1 (congruences modulo $7$) :** pour tout $n \\in \\mathbb{N}$, on réécrit $3^{2n+1} = 3 \\times (3^2)^n = 3 \\times 9^n$ et $2^{n+2} = 4 \\times 2^n$. Or $9 \\equiv 2 \\pmod{7}$, donc $9^n \\equiv 2^n \\pmod{7}$, d’où :\n' +
        '$$\n' +
        'A_n = 3 \\times 9^n + 4 \\times 2^n \\equiv 3 \\times 2^n + 4 \\times 2^n = 7 \\times 2^n \\equiv 0 \\pmod{7}.\n' +
        '$$\n' +
        'Ainsi $7$ divise $A_n$ pour tout $n \\in \\mathbb{N}$.\n\n' +
        '**Méthode 2 (récurrence sur $n \\in \\mathbb{N}$) :** notons $\\mathcal{P}(n)$ la propriété : « $7$ divise $A_n$ ».\n' +
        '- *Initialisation ($n = 0$) :* $A_0 = 3^1 + 2^2 = 3 + 4 = 7 = 7 \\times 1$, donc $\\mathcal{P}(0)$ est vraie.\n' +
        '- *Hérédité :* supposons $\\mathcal{P}(n)$ vraie pour un certain $n \\in \\mathbb{N}$, c’est-à-dire qu’il existe $k \\in \\mathbb{Z}$ tel que $A_n = 7k$. Calculons $A_{n+1}$ en faisant apparaître $A_n$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'A_{n+1} &= 3^{2(n+1)+1} + 2^{(n+1)+2} = 9 \\cdot 3^{2n+1} + 2 \\cdot 2^{n+2} \\\\\n' +
        '&= (2 + 7) \\cdot 3^{2n+1} + 2 \\cdot 2^{n+2} \\\\\n' +
        '&= 2\\bigl(3^{2n+1} + 2^{n+2}\\bigr) + 7 \\cdot 3^{2n+1} \\\\\n' +
        '&= 2A_n + 7 \\cdot 3^{2n+1} = 7\\bigl(2k + 3^{2n+1}\\bigr).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Comme $2k + 3^{2n+1} \\in \\mathbb{Z}$, on a $7 \\mid A_{n+1}$, donc $\\mathcal{P}(n + 1)$ est vraie.\n' +
        '- *Conclusion :* par le principe de récurrence, $7$ divise $A_n$ pour tout $n \\in \\mathbb{N}$.\n\n' +
        '**Partie C — Prolongements**\n\n' +
        '**5. Divisibilité de $B_n = 5^{2n+1} + 2^{n+4} + 2^{n+1}$ par $23$ :**\n' +
        'Pour tout $n \\in \\mathbb{N}$, on a $5^{2n+1} = 5 \\times 25^n$ et $2^{n+4} + 2^{n+1} = (16 + 2) \\times 2^n = 18 \\times 2^n$. Or $25 = 23 + 2 \\equiv 2 \\pmod{23}$, donc $25^n \\equiv 2^n \\pmod{23}$. Par suite :\n' +
        '$$\n' +
        'B_n \\equiv 5 \\times 2^n + 18 \\times 2^n = 23 \\times 2^n \\equiv 0 \\pmod{23}.\n' +
        '$$\n' +
        'Donc $23$ divise $B_n$ pour tout entier naturel $n$.\n\n' +
        '**6. Entiers $n \\in \\mathbb{N}$ tels que $13 \\mid (2026^n + 2^n)$ :**\n' +
        'Comme $2026 \\equiv -2 \\pmod{13}$, on a pour tout $n \\in \\mathbb{N}$ :\n' +
        '$$\n' +
        '2026^n + 2^n \\equiv (-2)^n + 2^n = 2^n\\bigl((-1)^n + 1\\bigr) \\pmod{13}.\n' +
        '$$\n' +
        'Distinguons selon la parité de $n$ :\n' +
        '- **Si $n$ est impair :** $(-1)^n + 1 = 0$, donc $2026^n + 2^n \\equiv 0 \\pmod{13}$ : tous les entiers naturels impairs conviennent.\n' +
        '- **Si $n$ est pair :** $(-1)^n + 1 = 2$, donc $2026^n + 2^n \\equiv 2^{n+1} \\pmod{13}$. Or, d’après la périodicité des puissances de $2$ modulo $13$ (les douze restes successifs de $2^m$ pour $m = 0, \\dots, 11$ sont $1, 2, 4, 8, 3, 6, 12, 11, 9, 5, 10, 7$), aucune puissance de $2$ n’est congrue à $0$ modulo $13$ (ce qui résulte aussi du fait que $13$ est premier et ne divise pas $2$). Donc aucun entier pair ne convient.\n\n' +
        'Conclusion : $13$ divise $2026^n + 2^n$ si et seulement si **$n$ est impair** ($n = 2k + 1$, $k \\in \\mathbb{N}$).',
      agregNote:
        'Comparer les deux preuves de la question 4 est très instructif : les congruences sont beaucoup plus rapides et révèlent immédiatement la structure ($9 \\equiv 2 \\pmod{7}$), tandis que la récurrence reste utilisable sans aucun outil modulaire grâce à la combinaison linéaire $A_{n+1} - 2A_n = 7 \\cdot 3^{2n+1}$ (qui correspond en algèbre linéaire à la relation de récurrence d’ordre 2 satisfaite par $A_n$).'
    },

    // -------------------------------------------------------------------------
    // EXP-5 : Arithmétique II — PGCD, Euclide, Bézout, Gauss & Diophantiennes
    //         (ex-exp-5-4 à ex-exp-5-9)
    // -------------------------------------------------------------------------
    {
      id: 'ex-exp-5-4',
      level: 'tle-exp',
      chapterId: 'exp-5',
      title: 'PGCD paramétré, fractions irréductibles et combinaison linéaire',
      difficulty: 1,
      duration: '15 min',
      tags: ['PGCD', 'Bézout', 'Algorithme d’Euclide', 'Fraction irréductible'],
      statement:
        '1. Démontrer que pour tout entier relatif $n \\in \\mathbb{Z}$, les entiers $2n + 1$ et $3n + 2$ sont premiers entre eux (c’est-à-dire $\\operatorname{PGCD}(2n + 1, 3n + 2) = 1$) par **deux méthodes** :\n' +
        '- *Méthode 1 :* par le théorème de Bézout (combinaison linéaire indépendante de $n$) ;\n' +
        '- *Méthode 2* (pour $n \\in \\mathbb{N}$) : en déroulant explicitement l’algorithme d’Euclide.\n\n' +
        '2. Pour tout $n \\in \\mathbb{Z}$, on note $d_n = \\operatorname{PGCD}(n + 5, 2n + 3)$.\n' +
        'a) Déterminer, à l’aide d’une combinaison linéaire éliminant $n$, les valeurs possibles de $d_n$.\n' +
        'b) Déterminer l’ensemble des entiers relatifs $n$ tels que $d_n = 7$, puis ceux tels que $d_n = 1$.\n\n' +
        '3. Pour quels entiers $n \\in \\mathbb{Z} \\setminus \\{-5\\}$ la fraction $\\dfrac{2n + 3}{n + 5}$ est-elle irréductible ? Simplifier cette fraction pour $n = 16$.',
      hints: [
        'Pour la question 1, chercher deux entiers $u, v$ tels que $u(3n + 2) + v(2n + 1) = 1$ en annulant le coefficient devant $n$ ($3u + 2v = 0$).',
        'Pour la question 2.b, utiliser l’égalité $2n + 3 = 2(n + 5) - 7$ : dès que $7$ divise $n + 5$, il divise automatiquement $2n + 3$ !'
      ],
      solution:
        '**1. Calcul de $\\operatorname{PGCD}(2n + 1, 3n + 2)$**\n\n' +
        '- **Méthode 1 (théorème de Bézout, valable pour tout $n \\in \\mathbb{Z}$) :** formons la combinaison linéaire éliminant $n$ :\n' +
        '$$\n' +
        '2(3n + 2) - 3(2n + 1) = (6n + 4) - (6n + 3) = 1.\n' +
        '$$\n' +
        'D’après le **théorème de Bézout**, il existe des entiers relatifs $u = 2$ et $v = -3$ tels que $u(3n + 2) + v(2n + 1) = 1$ : donc **$\\operatorname{PGCD}(2n + 1, 3n + 2) = 1$** pour tout $n \\in \\mathbb{Z}$.\n\n' +
        '- **Méthode 2 (algorithme d’Euclide pour $n \\in \\mathbb{N}$) :** comme $3n + 2 > 2n + 1 > n + 1 > n \\ge 0$ (pour $n \\ge 1$, et pour $n = 0$ on a directement $\\operatorname{PGCD}(1, 2) = 1$), effectuons les divisions euclidiennes successives :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '3n + 2 &= 1 \\times (2n + 1) + (n + 1), \\\\\n' +
        '2n + 1 &= 1 \\times (n + 1) + n, \\\\\n' +
        'n + 1 &= 1 \\times n + 1.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Par la propriété $\\operatorname{PGCD}(a, b) = \\operatorname{PGCD}(b, r)$ :\n' +
        '$$\n' +
        '\\operatorname{PGCD}(3n + 2, 2n + 1) = \\operatorname{PGCD}(2n + 1, n + 1) = \\operatorname{PGCD}(n + 1, n) = \\operatorname{PGCD}(n, 1) = 1.\n' +
        '$$\n\n' +
        '**2. Étude de $d_n = \\operatorname{PGCD}(n + 5, 2n + 3)$**\n\n' +
        'a) Comme $d_n$ divise à la fois $n + 5$ et $2n + 3$, il divise toute combinaison linéaire de ces deux entiers, en particulier :\n' +
        '$$\n' +
        '2(n + 5) - (2n + 3) = 2n + 10 - 2n - 3 = 7.\n' +
        '$$\n' +
        'Ainsi $d_n$ est un diviseur positif du nombre premier $7$ : les seules valeurs possibles sont **$d_n = 1$ ou $d_n = 7$**.\n\n' +
        'b) Par définition du PGCD (et puisque $d_n \\in \\{1, 7\\}$), on a :\n' +
        '$$\n' +
        'd_n = 7 \\iff 7 \\mid (n + 5) \\text{ et } 7 \\mid (2n + 3).\n' +
        '$$\n' +
        'Or $2n + 3 = 2(n + 5) - 7$, donc la condition $7 \\mid (n + 5)$ implique automatiquement $7 \\mid (2n + 3)$. Par conséquent :\n' +
        '$$\n' +
        'd_n = 7 \\iff n + 5 \\equiv 0 \\pmod{7} \\iff n \\equiv -5 \\equiv 2 \\pmod{7}.\n' +
        '$$\n' +
        'Bilan :\n' +
        '- **$d_n = 7$** si et seulement si $n = 7k + 2$ ($k \\in \\mathbb{Z}$) ;\n' +
        '- **$d_n = 1$** si et seulement si $n \\not\\equiv 2 \\pmod{7}$.\n' +
        '*(Vérification : pour $n = 2$, $\\operatorname{PGCD}(7, 7) = 7$ ; pour $n = 9$, $\\operatorname{PGCD}(14, 21) = 7$ ; pour $n = 3$, $\\operatorname{PGCD}(8, 9) = 1$.)*\n\n' +
        '**3. Irréductibilité de $\\dfrac{2n + 3}{n + 5}$**\n\n' +
        'Une fraction $\\dfrac{p}{q}$ ($q \\neq 0$) est irréductible si et seulement si $\\operatorname{PGCD}(p, q) = 1$. La fraction $\\dfrac{2n + 3}{n + 5}$ ($n \\neq -5$) est donc irréductible si et seulement si **$n \\not\\equiv 2 \\pmod{7}$**.\n' +
        'Pour $n = 16 = 2 \\times 7 + 2$, on a $d_{16} = 7$, et la fraction se simplifie par $7$ :\n' +
        '$$\n' +
        '\\frac{2 \\times 16 + 3}{16 + 5} = \\frac{35}{21} = \\frac{5 \\times 7}{3 \\times 7} = \\frac{5}{3}.\n' +
        '$$',
      agregNote:
        'Retenez bien la différence entre la question 1 et la question 2 : obtenir une combinaison linéaire égale à $1$ suffit à conclure immédiatement que le PGCD vaut $1$ (grâce à Bézout), mais obtenir une combinaison linéaire égale à $7$ prouve seulement que $d_n$ **divise** $7$ — il faut impérativement une seconde étape pour déterminer quand la valeur $7$ est effectivement atteinte !'
    },
    {
      id: 'ex-exp-5-5',
      level: 'tle-exp',
      chapterId: 'exp-5',
      title: 'Algorithme d’Euclide étendu, inverse modulo $97$ et chiffrement affine',
      difficulty: 2,
      duration: '20 min',
      tags: ['Euclide étendu', 'Bézout', 'Inverse modulaire', 'Cryptographie'],
      statement:
        'Le nombre premier $97$ est célèbre pour être utilisé comme module dans les clés de contrôle des numéros IBAN et INSEE.\n\n' +
        '1. Dérouler complètement l’**algorithme d’Euclide étendu** pour le couple $(97, 41)$ afin de prouver que $\\operatorname{PGCD}(97, 41) = 1$ et de déterminer explicitement un couple d’entiers relatifs $(u, v)$ tel que :\n' +
        '$$\n' +
        '97u + 41v = 1.\n' +
        '$$\n\n' +
        '2. En déduire l’unique entier $w \\in \\{1, 2, \\dots, 96\\}$ inverse de $41$ modulo $97$ (c’est-à-dire tel que $41w \\equiv 1 \\pmod{97}$).\n\n' +
        '3. Résoudre dans $\\mathbb{Z}$ l’équation de congruence $41x \\equiv 13 \\pmod{97}$.\n\n' +
        '4. **Application au chiffrement affine :** on chiffre un entier $x \\in \\{0, \\dots, 96\\}$ en l’entier $y \\in \\{0, \\dots, 96\\}$ défini par $y \\equiv 41x + 12 \\pmod{97}$. Déterminer la formule de déchiffrement $x \\equiv ay + b \\pmod{97}$ (avec $a, b \\in \\{0, \\dots, 96\\}$).',
      hints: [
        'Pour éviter toute erreur de signe lors de la remontée d’Euclide, vérifier **chaque ligne intermédiaire** $r_k = 97u_k + 41v_k$ avant de passer à la suivante !',
        'Une fois obtenu $97u + 41v = 1$ avec un coefficient $v$ négatif, réduire $v$ modulo $97$ en lui ajoutant $97$ pour obtenir l’inverse $w \\in \\{1, \\dots, 96\\}$.'
      ],
      solution:
        '**1. Algorithme d’Euclide étendu pour $(97, 41)$**\n\n' +
        '*Descente (divisions euclidiennes successives) :*\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '97 &= 2 \\times 41 + 15 \\\\\n' +
        '41 &= 2 \\times 15 + 11 \\\\\n' +
        '15 &= 1 \\times 11 + 4 \\\\\n' +
        '11 &= 2 \\times 4 + 3 \\\\\n' +
        '4 &= 1 \\times 3 + 1 \\\\\n' +
        '3 &= 3 \\times 1 + 0.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Le dernier reste non nul vaut $1$, donc $\\operatorname{PGCD}(97, 41) = 1$.\n\n' +
        '*Remontée (expression de chaque reste comme combinaison linéaire de $97$ et $41$) :*\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '15 &= 1 \\times 97 - 2 \\times 41 \\\\\n' +
        '11 &= 41 - 2 \\times 15 = 41 - 2(97 - 2 \\times 41) = -2 \\times 97 + 5 \\times 41 \\\\\n' +
        '4 &= 15 - 11 = (97 - 2 \\times 41) - (-2 \\times 97 + 5 \\times 41) = 3 \\times 97 - 7 \\times 41 \\\\\n' +
        '3 &= 11 - 2 \\times 4 = (-2 \\times 97 + 5 \\times 41) - 2(3 \\times 97 - 7 \\times 41) = -8 \\times 97 + 19 \\times 41 \\\\\n' +
        '1 &= 4 - 3 = (3 \\times 97 - 7 \\times 41) - (-8 \\times 97 + 19 \\times 41) = 11 \\times 97 - 26 \\times 41.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '**Vérification :** $11 \\times 97 = 1067$ et $26 \\times 41 = 1066$, d’où $1067 - 1066 = 1$.\n' +
        'Le couple **$(u, v) = (11, -26)$** convient.\n\n' +
        '**2. Inverse de $41$ modulo $97$**\n\n' +
        'De $11 \\times 97 - 26 \\times 41 = 1$, on tire $-26 \\times 41 \\equiv 1 \\pmod{97}$.\n' +
        'Or $-26 + 97 = 71 \\in \\{1, \\dots, 96\\}$, donc l’unique inverse de $41$ modulo $97$ dans $\\{1, \\dots, 96\\}$ est **$w = 71$**.\n' +
        '*(Contrôle : $41 \\times 71 = 2911 = 30 \\times 97 + 1 \\equiv 1 \\pmod{97}$.)*\n\n' +
        '**3. Résolution de $41x \\equiv 13 \\pmod{97}$**\n\n' +
        '- *Sens direct :* si $41x \\equiv 13 \\pmod{97}$, multiplions par $-26$ (ou par $71$, ce qui revient au même modulo $97$, le calcul avec $-26$ étant plus léger) :\n' +
        '$$\n' +
        '(-26) \\times 41x \\equiv (-26) \\times 13 \\pmod{97} \\implies x \\equiv -338 \\pmod{97}.\n' +
        '$$\n' +
        'Or $4 \\times 97 = 388$, donc $-338 = -4 \\times 97 + 50 \\equiv 50 \\pmod{97}$.\n' +
        '- *Réciproque :* si $x \\equiv 50 \\pmod{97}$, alors $41x \\equiv 41 \\times 50 = 2050 = 21 \\times 97 + 13 \\equiv 13 \\pmod{97}$.\n\n' +
        'Conclusion : $\\mathcal{S} = \\{50 + 97k \\mid k \\in \\mathbb{Z}\\}$.\n\n' +
        '**4. Formule de déchiffrement affine**\n\n' +
        'Comme $41$ et $71$ sont inverses l’un de l’autre modulo $97$, on raisonne directement par équivalence :\n' +
        '$$\n' +
        'y \\equiv 41x + 12 \\pmod{97} \\iff 41x \\equiv y - 12 \\pmod{97} \\iff x \\equiv 71(y - 12) \\pmod{97}.\n' +
        '$$\n' +
        'Calculons $-71 \\times 12 = -852$ modulo $97$. Comme $9 \\times 97 = 873$, on a $-852 = -9 \\times 97 + 21 \\equiv 21 \\pmod{97}$.\n' +
        'La fonction de déchiffrement est donc :\n' +
        '$$\n' +
        'x \\equiv 71y + 21 \\pmod{97} \\qquad (a = 71,\\; b = 21).\n' +
        '$$\n' +
        '*(Vérification : $41(71y + 21) + 12 = 2911y + 873 = (30 \\times 97 + 1)y + 9 \\times 97 \\equiv y \\pmod{97}$.)*',
      agregNote:
        'L’algorithme d’Euclide étendu « descendant » (en exprimant chaque reste $r_k = 97u_k + 41v_k$ au fil des divisions, comme rédigé ci-dessus) est bien moins source d’erreurs que la remontée par substitutions imbriquées, et c’est exactement l’algorithme itératif en $O(\\log(\\min(a, b)))$ qui est programmé en Python et dans les bibliothèques cryptographiques (OpenSSL, RSA) !'
    },
    {
      id: 'ex-exp-5-6',
      level: 'tle-exp',
      chapterId: 'exp-5',
      title: 'Équation diophantienne $15x - 28y = 7$ : résolution complète et contraintes',
      difficulty: 2,
      duration: '20 min',
      tags: ['Équation diophantienne', 'Gauss', 'Bézout', 'PGCD'],
      statement:
        'On considère l’équation diophantienne d’inconnues $(x, y) \\in \\mathbb{Z}^2$ :\n' +
        '$$\n' +
        '(E) : 15x - 28y = 7.\n' +
        '$$\n' +
        '1. Montrer que $\\operatorname{PGCD}(15, 28) = 1$, puis déterminer une solution particulière $(x_0, y_0) \\in \\mathbb{Z}^2$ de $(E)$ (par l’algorithme d’Euclide ou par recherche directe).\n\n' +
        '2. Résoudre intégralement l’équation $(E)$ dans $\\mathbb{Z}^2$, en faisant apparaître clairement l’application du **théorème de Gauss** ainsi que la **réciproque (synthèse)**.\n\n' +
        '3. Déterminer tous les couples solutions $(x, y)$ de $(E)$ vérifiant les contraintes :\n' +
        '$$\n' +
        'x > 0, \\qquad y > 0 \\qquad \\text{et} \\qquad x + y \\le 150.\n' +
        '$$\n\n' +
        '4. Quelles sont les valeurs possibles de $\\operatorname{PGCD}(x, y)$ lorsque $(x, y)$ est une solution de $(E)$ ? Déterminer le plus petit couple solution d’entiers strictement positifs tel que $\\operatorname{PGCD}(x, y) = 7$.',
      hints: [
        'Pour la question 1, l’algorithme d’Euclide entre $28$ et $15$ ne prend que $3$ lignes ; on peut aussi remarquer directement que $15 \\times (-7) - 28 \\times (-4) = -105 + 112 = 7$, ou $15 \\times 21 - 28 \\times 11 = 315 - 308 = 7$ !',
        'Pour la question 4, tout diviseur commun à $x$ et $y$ divise $15x - 28y = 7$ ; ensuite, traduire $7 \\mid x$ et $7 \\mid y$ sur la paramétrisation générale en fonction de $k$.'
      ],
      solution:
        '**1. Premiers entre eux et solution particulière**\n\n' +
        'Appliquons l’algorithme d’Euclide à $28$ et $15$ :\n' +
        '$$\n' +
        '28 = 1 \\times 15 + 13, \\qquad 15 = 1 \\times 13 + 2, \\qquad 13 = 6 \\times 2 + 1.\n' +
        '$$\n' +
        'Donc $\\operatorname{PGCD}(15, 28) = 1$. Remontons pour obtenir une relation de Bézout :\n' +
        '$$\n' +
        '1 = 13 - 6 \\times 2 = 13 - 6(15 - 13) = 7 \\times 13 - 6 \\times 15 = 7(28 - 15) - 6 \\times 15 = 7 \\times 28 - 13 \\times 15,\n' +
        '$$\n' +
        'soit $15(-13) - 28(-7) = 1$. En multipliant par $7$, on obtient $15(-91) - 28(-49) = 7$.\n' +
        'Pour simplifier les nombres, ajoutons $4 \\times (28, 15) = (112, 60)$ au couple $(-91, -49)$ (ce qui ne change pas $15x - 28y$) : on obtient le couple positif minimal **$(x_0, y_0) = (21, 11)$**.\n' +
        '*(Vérification : $15 \\times 21 - 28 \\times 11 = 315 - 308 = 7$. On pouvait également repérer directement $(-7, -4)$ car $-105 + 112 = 7$, puis ajouter $(28, 15)$.)*\n\n' +
        '**2. Résolution complète de $(E)$ dans $\\mathbb{Z}^2$**\n\n' +
        '- **Analyse (sens direct) :** soit $(x, y) \\in \\mathbb{Z}^2$ une solution de $(E)$. Soustrayons membre à membre $15x - 28y = 7$ et $15 \\times 21 - 28 \\times 11 = 7$ :\n' +
        '$$\n' +
        '15(x - 21) - 28(y - 11) = 0 \\iff 15(x - 21) = 28(y - 11).\n' +
        '$$\n' +
        'Ainsi $28$ divise le produit $15(x - 21)$. Or $\\operatorname{PGCD}(28, 15) = 1$. D’après le **théorème de Gauss**, $28$ divise $x - 21$ : il existe un entier $k \\in \\mathbb{Z}$ tel que :\n' +
        '$$\n' +
        'x - 21 = 28k \\iff x = 21 + 28k.\n' +
        '$$\n' +
        'En substituant dans $15(x - 21) = 28(y - 11)$, il vient $15 \\times 28k = 28(y - 11)$, puis en divisant par $28 \\neq 0$ :\n' +
        '$$\n' +
        'y - 11 = 15k \\iff y = 11 + 15k.\n' +
        '$$\n' +
        '- **Synthèse (réciproque) :** pour tout $k \\in \\mathbb{Z}$,\n' +
        '$$\n' +
        '15(21 + 28k) - 28(11 + 15k) = (315 - 308) + (420 - 420)k = 7.\n' +
        '$$\n' +
        'Tout couple $(21 + 28k, 11 + 15k)$ est donc bien solution.\n' +
        'Conclusion : **$\\mathcal{S} = \\{(21 + 28k\\,;\\, 11 + 15k) \\mid k \\in \\mathbb{Z}\\}$**.\n\n' +
        '**3. Solutions vérifiant $x > 0$, $y > 0$ et $x + y \\le 150$**\n\n' +
        'Traduisez les trois inégalités en fonction de $k \\in \\mathbb{Z}$ :\n' +
        '- $x > 0 \\iff 21 + 28k > 0 \\iff k > -\\dfrac{21}{28} = -0{,}75 \\iff k \\ge 0$ ;\n' +
        '- $y > 0 \\iff 11 + 15k > 0 \\iff k > -\\dfrac{11}{15} \\approx -0{,}73 \\iff k \\ge 0$ ;\n' +
        '- $x + y \\le 150 \\iff (21 + 28k) + (11 + 15k) \\le 150 \\iff 32 + 43k \\le 150 \\iff 43k \\le 118 \\iff k \\le \\dfrac{118}{43} \\approx 2{,}74 \\iff k \\le 2$.\n\n' +
        'Ainsi $k \\in \\{0, 1, 2\\}$, ce qui fournit exactement **trois couples solutions** :\n' +
        '- $k = 0$ : **$(21, 11)$** ($x + y = 32$) ;\n' +
        '- $k = 1$ : **$(49, 26)$** ($x + y = 75$) ;\n' +
        '- $k = 2$ : **$(77, 41)$** ($x + y = 118$).\n\n' +
        '**4. Valeurs possibles de $\\operatorname{PGCD}(x, y)$**\n\n' +
        'Soit $(x, y) \\in \\mathcal{S}$ et $d = \\operatorname{PGCD}(x, y)$. Comme $d \\mid x$ et $d \\mid y$, $d$ divise la combinaison linéaire $15x - 28y = 7$. Comme $7$ est premier et $d > 0$, les seules valeurs possibles sont **$d = 1$ ou $d = 7$**.\n' +
        'Cherchons les entiers $k \\in \\mathbb{Z}$ tels que $d = 7$, c’est-à-dire $7 \\mid x$ et $7 \\mid y$ :\n' +
        '- $x = 21 + 28k = 7(3 + 4k)$ est **toujours** multiple de $7$ ;\n' +
        '- $7 \\mid y \\iff 11 + 15k \\equiv 0 \\pmod{7} \\iff 4 + k \\equiv 0 \\pmod{7} \\iff k \\equiv 3 \\pmod{7}$.\n\n' +
        'Pour obtenir des entiers strictement positifs ($k \\ge 0$), la plus petite valeur de $k$ congrue à $3$ modulo $7$ est $k = 3$, ce qui donne le couple :\n' +
        '$$\n' +
        'x = 21 + 28 \\times 3 = 105 \\qquad \\text{et} \\qquad y = 11 + 15 \\times 3 = 56.\n' +
        '$$\n' +
        '*(Vérification : $105 = 7 \\times 15$, $56 = 7 \\times 8$ avec $\\operatorname{PGCD}(15, 8) = 1$, et $15 \\times 105 - 28 \\times 56 = 1575 - 1568 = 7$.)*',
      agregNote:
        'Un garde-fou infaillible pour la paramétrisation d’une équation $ax - by = c$ : vérifiez toujours que les deux coefficients devant le paramètre $k$ ont le **même signe** ($x = x_0 + bk$, $y = y_0 + ak$) afin que les termes en $k$ s’annulent ($abk - bak = 0$), tandis que pour $ax + by = c$, ils doivent être de **signes opposés** ($x = x_0 + bk$, $y = y_0 - ak$).'
    },
    {
      id: 'ex-exp-5-7',
      level: 'tle-exp',
      chapterId: 'exp-5',
      title: 'Systèmes d’équations avec PGCD, PPCM et somme donnés',
      difficulty: 3,
      duration: '25 min',
      tags: ['PGCD', 'PPCM', 'Factorisation', 'Nombres premiers entre eux'],
      statement:
        'Dans tout l’exercice, on cherche des couples d’entiers naturels non nuls $(a, b) \\in (\\mathbb{N}^*)^2$.\n\n' +
        '1. Résoudre dans $(\\mathbb{N}^*)^2$ le système :\n' +
        '$$\n' +
        '(S_1) : \\begin{cases} \\operatorname{PGCD}(a, b) = 12 \\\\ \\operatorname{PPCM}(a, b) = 360 \\end{cases}\n' +
        '$$\n' +
        '*(On donnera tous les couples ordonnés $(a, b)$ solutions.)*\n\n' +
        '2. Résoudre dans $(\\mathbb{N}^*)^2$, avec la contrainte $a \\le b$, le système :\n' +
        '$$\n' +
        '(S_2) : \\begin{cases} \\operatorname{PGCD}(a, b) = 15 \\\\ a + b = 180 \\end{cases}\n' +
        '$$\n\n' +
        '3. Résoudre dans $(\\mathbb{N}^*)^2$, avec la contrainte $a \\le b$, le système :\n' +
        '$$\n' +
        '(S_3) : \\begin{cases} \\operatorname{PGCD}(a, b) = 6 \\\\ \\operatorname{PPCM}(a, b) = 144 \\end{cases}\n' +
        '$$\n' +
        '*(Attention : contrairement à $(S_1)$, toutes les décompositions en produit de deux diviseurs ne conviennent plus ici !)*',
      hints: [
        'Réflexe universel devant $\\operatorname{PGCD}(a, b) = d$ : poser $a = da\'$ et $b = db\'$ avec $a\', b\' \\in \\mathbb{N}^*$ **et surtout** la condition impérative $\\operatorname{PGCD}(a\', b\') = 1$ !',
        'Avec cette écriture, la relation fondamentale $\\operatorname{PGCD}(a, b) \\times \\operatorname{PPCM}(a, b) = ab$ devient simplement $\\operatorname{PPCM}(a, b) = d a\' b\'$ (soit $a\' b\' = \\dfrac{\\operatorname{PPCM}(a, b)}{d}$).'
      ],
      solution:
        'Pour tout système fixant $d = \\operatorname{PGCD}(a, b)$, rappelons la caractérisation équivalente :\n' +
        '$$\n' +
        '\\operatorname{PGCD}(a, b) = d \\iff \\exists (a\', b\') \\in (\\mathbb{N}^*)^2 \\text{ tels que } a = da\',\\; b = db\' \\text{ et } \\operatorname{PGCD}(a\', b\') = 1.\n' +
        '$$\n' +
        'De plus, puisque $\\operatorname{PGCD}(a, b) \\times \\operatorname{PPCM}(a, b) = ab$, on a $d \\cdot \\operatorname{PPCM}(a, b) = d^2 a\'b\'$, soit **$\\operatorname{PPCM}(a, b) = d a\' b\'$**.\n\n' +
        '**1. Résolution de $(S_1) : \\operatorname{PGCD}(a, b) = 12$ et $\\operatorname{PPCM}(a, b) = 360$**\n\n' +
        'Posons $a = 12a\'$ et $b = 12b\'$ avec $\\operatorname{PGCD}(a\', b\') = 1$. La seconde équation devient :\n' +
        '$$\n' +
        '12 a\' b\' = 360 \\iff a\' b\' = 30.\n' +
        '$$\n' +
        'Or $30 = 2 \\times 3 \\times 5$ est produit de nombres premiers distincts (sans facteur carré) : pour **toute** décomposition $30 = a\'b\'$, les facteurs premiers se répartissent de façon disjointe entre $a\'$ et $b\'$, donc la condition $\\operatorname{PGCD}(a\', b\') = 1$ est automatiquement satisfaite !\n' +
        'Les diviseurs positifs de $30$ étant $1, 2, 3, 5, 6, 10, 15, 30$, les couples $(a\', b\')$ vérifiant $a\' \\le b\'$ sont :\n' +
        '- $(a\', b\') = (1, 30) \\implies (a, b) = (12, 360)$ ;\n' +
        '- $(a\', b\') = (2, 15) \\implies (a, b) = (24, 180)$ ;\n' +
        '- $(a\', b\') = (3, 10) \\implies (a, b) = (36, 120)$ ;\n' +
        '- $(a\', b\') = (5, 6) \\implies (a, b) = (60, 72)$.\n\n' +
        'En incluant les couples symétriques ($a > b$), le système $(S_1)$ possède exactement **$8$ couples solutions ordonnés** :\n' +
        '$$\n' +
        '\\mathcal{S}_1 = \\bigl\\{(12, 360),\\; (24, 180),\\; (36, 120),\\; (60, 72),\\; (72, 60),\\; (120, 36),\\; (180, 24),\\; (360, 12)\\bigr\\}.\n' +
        '$$\n\n' +
        '**2. Résolution de $(S_2) : \\operatorname{PGCD}(a, b) = 15$ et $a + b = 180$ ($a \\le b$)**\n\n' +
        'Posons $a = 15a\'$ et $b = 15b\'$ avec $1 \\le a\' \\le b\'$ et $\\operatorname{PGCD}(a\', b\') = 1$. La somme devient :\n' +
        '$$\n' +
        '15(a\' + b\') = 180 \\iff a\' + b\' = 12.\n' +
        '$$\n' +
        'Examinons tous les couples d’entiers $(a\', b\')$ tels que $1 \\le a\' \\le b\'$ et $a\' + b\' = 12$ :\n' +
        '- $(1, 11)$ : $\\operatorname{PGCD}(1, 11) = 1$ $\\to$ **valide**, donne $(15, 165)$ ;\n' +
        '- $(2, 10)$ : $\\operatorname{PGCD}(2, 10) = 2 \\neq 1$ $\\to$ rejeté ;\n' +
        '- $(3, 9)$ : $\\operatorname{PGCD}(3, 9) = 3 \\neq 1$ $\\to$ rejeté ;\n' +
        '- $(4, 8)$ : $\\operatorname{PGCD}(4, 8) = 4 \\neq 1$ $\\to$ rejeté ;\n' +
        '- $(5, 7)$ : $\\operatorname{PGCD}(5, 7) = 1$ $\\to$ **valide**, donne $(75, 105)$ ;\n' +
        '- $(6, 6)$ : $\\operatorname{PGCD}(6, 6) = 6 \\neq 1$ $\\to$ rejeté.\n\n' +
        '*Synthèse :* pour $(15, 165)$ et $(75, 105)$, le PGCD vaut bien $15$ et la somme vaut $180$.\n' +
        'Conclusion : **$\\mathcal{S}_2 = \\{(15, 165)\\,;\\, (75, 105)\\}$**.\n\n' +
        '**3. Résolution de $(S_3) : \\operatorname{PGCD}(a, b) = 6$ et $\\operatorname{PPCM}(a, b) = 144$ ($a \\le b$)**\n\n' +
        'Posons $a = 6a\'$ et $b = 6b\'$ avec $1 \\le a\' \\le b\'$ et $\\operatorname{PGCD}(a\', b\') = 1$. On obtient :\n' +
        '$$\n' +
        '6 a\' b\' = 144 \\iff a\' b\' = 24 = 2^3 \\times 3.\n' +
        '$$\n' +
        'Testons les quatre décompositions $a\' b\' = 24$ ($a\' \\le b\'$) vis-à-vis de la condition cruciale $\\operatorname{PGCD}(a\', b\') = 1$ :\n' +
        '- $(1, 24)$ : $\\operatorname{PGCD}(1, 24) = 1$ $\\to$ **valide**, donne **$(6, 144)$** ;\n' +
        '- $(2, 12)$ : $\\operatorname{PGCD}(2, 12) = 2 \\neq 1$ $\\to$ rejeté (en effet $\\operatorname{PGCD}(12, 72) = 12 \\neq 6$ !) ;\n' +
        '- $(3, 8)$ : $\\operatorname{PGCD}(3, 8) = 1$ $\\to$ **valide**, donne **$(18, 48)$** ;\n' +
        '- $(4, 6)$ : $\\operatorname{PGCD}(4, 6) = 2 \\neq 1$ $\\to$ rejeté (en effet $\\operatorname{PGCD}(24, 36) = 12 \\neq 6$ !).\n\n' +
        '*(Vérification : $\\operatorname{PGCD}(18, 48) = 6$ et $\\operatorname{PPCM}(18, 48) = \\frac{18 \\times 48}{6} = 144$.)*\n' +
        'Conclusion : **$\\mathcal{S}_3 = \\{(6, 144)\\,;\\, (18, 48)\\}$**.',
      agregNote:
        'Retenez cette formule élégante : si $d \\mid m$ et si $m/d = p_1^{\\alpha_1} \\cdots p_r^{\\alpha_r}$ possède exactement $r$ facteurs premiers distincts, alors pour préserver $\\operatorname{PGCD}(a\', b\') = 1$, chaque puissance de nombre premier $p_i^{\\alpha_i}$ doit aller **en bloc** soit dans $a\'$, soit dans $b\'$ : il y a donc toujours exactement **$2^r$ couples ordonnés** solutions (ici $2^3 = 8$ pour $30 = 2 \\times 3 \\times 5$, et $2^2 = 4$ ordonnés soit $2$ non ordonnés pour $24 = 2^3 \\times 3$) !'
    },
    {
      id: 'ex-exp-5-8',
      level: 'tle-exp',
      chapterId: 'exp-5',
      title: 'Théorème des restes chinois guidé par Bézout et problème de Sun Zi',
      difficulty: 3,
      duration: '25 min',
      tags: ['Restes chinois', 'Bézout', 'Gauss', 'Congruences'],
      statement:
        '**1. Démonstration constructive du théorème des restes chinois (deux modules) :**\n' +
        'Soient $m, n \\in \\mathbb{N}^*$ deux entiers **premiers entre eux** ($\\operatorname{PGCD}(m, n) = 1$), et $(a, b) \\in \\mathbb{Z}^2$. On considère le système :\n' +
        '$$\n' +
        '(S) : \\begin{cases} x \\equiv a \\pmod{m} \\\\ x \\equiv b \\pmod{n} \\end{cases}\n' +
        '$$\n' +
        'a) D’après le théorème de Bézout, il existe $(u, v) \\in \\mathbb{Z}^2$ tel que $mu + nv = 1$. Vérifier que l’entier $x_0 = bmu + anv$ est une solution particulière de $(S)$.\n' +
        'b) En utilisant le **théorème de Gauss**, démontrer que $x \\in \\mathbb{Z}$ est solution de $(S)$ si et seulement si $x \\equiv x_0 \\pmod{mn}$ (existence et unicité modulo $mn$).\n\n' +
        '**2. Application directe :** À l’aide de la formule constructive de la question 1, résoudre dans $\\mathbb{Z}$ le système :\n' +
        '$$\n' +
        '(S_1) : \\begin{cases} x \\equiv 2 \\pmod{5} \\\\ x \\equiv 3 \\pmod{7} \\end{cases}\n' +
        '$$\n\n' +
        '**3. Problème de Sun Zi (trois congruences) :** Un stratège compte l’effectif $N$ de sa compagnie de soldats :\n' +
        '- rangés par lignes de $5$, il reste $2$ soldats ;\n' +
        '- rangés par lignes de $7$, il reste $3$ soldats ;\n' +
        '- rangés par lignes de $9$, il reste $4$ soldats.\n' +
        'Sachant que la compagnie compte entre $200$ et $500$ soldats, déterminer l’effectif exact $N$.',
      hints: [
        'Pour 1.a, utiliser $nv = 1 - mu \\equiv 1 \\pmod{m}$ et $bmu \\equiv 0 \\pmod{m}$ pour réduire $x_0 = bmu + anv$ modulo $m$, puis procéder symétriquement modulo $n$ !',
        'Pour la question 3, combiner le résultat de la question 2 ($N \\equiv 17 \\pmod{35}$) avec la troisième congruence $N \\equiv 4 \\pmod{9}$ en écrivant $N = 17 + 35k$ et en réduisant $35 \\equiv -1 \\pmod{9}$ et $17 \\equiv -1 \\pmod{9}$.'
      ],
      solution:
        '**1. Démonstration du théorème des restes chinois**\n\n' +
        'a) **Existence :** comme $\\operatorname{PGCD}(m, n) = 1$, le théorème de Bézout fournit $(u, v) \\in \\mathbb{Z}^2$ tel que $mu + nv = 1$. Posons $x_0 = bmu + anv$ :\n' +
        '- *Modulo $m$ :* on a $mu \\equiv 0 \\pmod{m}$ et $nv = 1 - mu \\equiv 1 \\pmod{m}$, donc :\n' +
        '$$\n' +
        'x_0 = b(mu) + a(nv) \\equiv b \\cdot 0 + a \\cdot 1 = a \\pmod{m}.\n' +
        '$$\n' +
        '- *Modulo $n$ :* on a $nv \\equiv 0 \\pmod{n}$ et $mu = 1 - nv \\equiv 1 \\pmod{n}$, donc :\n' +
        '$$\n' +
        'x_0 = b(mu) + a(nv) \\equiv b \\cdot 1 + a \\cdot 0 = b \\pmod{n}.\n' +
        '$$\n' +
        'Ainsi $x_0$ est bien une solution particulière de $(S)$.\n\n' +
        'b) **Unicité modulo $mn$ :** soit $x \\in \\mathbb{Z}$.\n' +
        '- *Sens direct :* si $x$ est solution de $(S)$, alors $x \\equiv a \\equiv x_0 \\pmod{m}$ et $x \\equiv b \\equiv x_0 \\pmod{n}$, c’est-à-dire $m \\mid (x - x_0)$ et $n \\mid (x - x_0)$.\n' +
        'Il existe donc $q \\in \\mathbb{Z}$ tel que $x - x_0 = mq$. Comme $n \\mid mq$ et $\\operatorname{PGCD}(n, m) = 1$, le **théorème de Gauss** implique $n \\mid q$ : il existe $k \\in \\mathbb{Z}$ tel que $q = nk$, d’où $x - x_0 = mnk$, c’est-à-dire $x \\equiv x_0 \\pmod{mn}$.\n' +
        '- *Réciproque :* si $x = x_0 + kmn$ ($k \\in \\mathbb{Z}$), alors $x \\equiv x_0 \\equiv a \\pmod{m}$ et $x \\equiv x_0 \\equiv b \\pmod{n}$, donc $x$ est solution de $(S)$.\n\n' +
        'L’ensemble des solutions de $(S)$ est donc exactement **$\\{x_0 + kmn \\mid k \\in \\mathbb{Z}\\}$**.\n\n' +
        '**2. Résolution de $(S_1)$**\n\n' +
        'Ici $m = 5$, $n = 7$ ($\\operatorname{PGCD}(5, 7) = 1$), $a = 2$ et $b = 3$.\n' +
        'Cherchons une relation de Bézout entre $5$ et $7$ : on a immédiatement $5 \\times 3 + 7 \\times (-2) = 15 - 14 = 1$, soit $u = 3$ et $v = -2$.\n' +
        'La formule constructive de la question 1 donne la solution particulière :\n' +
        '$$\n' +
        'x_0 = bmu + anv = 3 \\times (5 \\times 3) + 2 \\times \\bigl(7 \\times (-2)\\bigr) = 45 - 28 = 17.\n' +
        '$$\n' +
        '*Vérification :* $17 = 3 \\times 5 + 2 \\equiv 2 \\pmod{5}$ et $17 = 2 \\times 7 + 3 \\equiv 3 \\pmod{7}$.\n' +
        'D’après la question 1.b (avec $mn = 35$), l’ensemble des solutions de $(S_1)$ est :\n' +
        '$$\n' +
        '\\mathcal{S}_1 = \\{17 + 35k \\mid k \\in \\mathbb{Z}\\}.\n' +
        '$$\n\n' +
        '**3. Problème de Sun Zi**\n\n' +
        'L’effectif $N$ vérifie les deux premières congruences de $(S_1)$ ainsi que $N \\equiv 4 \\pmod{9}$. D’après la question 2, le système des trois congruences équivaut à :\n' +
        '$$\n' +
        '\\begin{cases} N \\equiv 17 \\pmod{35} \\\\ N \\equiv 4 \\pmod{9} \\end{cases}\n' +
        '$$\n' +
        'Écrivons $N = 17 + 35k$ ($k \\in \\mathbb{Z}$) et substituons dans la congruence modulo $9$. Or $35 = 4 \\times 9 - 1 \\equiv -1 \\pmod{9}$ et $17 = 2 \\times 9 - 1 \\equiv -1 \\pmod{9}$, d’où :\n' +
        '$$\n' +
        '17 + 35k \\equiv 4 \\pmod{9} \\iff -1 - k \\equiv 4 \\pmod{9} \\iff k \\equiv -5 \\equiv 4 \\pmod{9}.\n' +
        '$$\n' +
        '*(Cette équivalence est immédiate car multiplier par $-1$ est inversible modulo $9$.)*\n' +
        'Il existe donc $q \\in \\mathbb{Z}$ tel que $k = 4 + 9q$, ce qui fournit :\n' +
        '$$\n' +
        'N = 17 + 35(4 + 9q) = 17 + 140 + 315q = 157 + 315q.\n' +
        '$$\n' +
        '*Encadrement $200 \\le N \\le 500$ :*\n' +
        '- pour $q = 0$, $N = 157 < 200$ ;\n' +
        '- pour $q = 1$, $N = 157 + 315 = 472 \\in [200\\,;\\, 500]$ ;\n' +
        '- pour $q = 2$, $N = 157 + 630 = 787 > 500$.\n\n' +
        '*Vérification finale sur $472$ :* $472 = 94 \\times 5 + 2$, $472 = 67 \\times 7 + 3$ et $472 = 52 \\times 9 + 4$.\n' +
        'La compagnie compte exactement **$472$ soldats**.',
      agregNote:
        'En algèbre générale (MPSI/MP), le théorème des restes chinois s’énonce comme un isomorphisme d’anneaux : si $\\operatorname{PGCD}(m, n) = 1$, alors $\\mathbb{Z}/mn\\mathbb{Z} \\cong \\mathbb{Z}/m\\mathbb{Z} \\times \\mathbb{Z}/n\\mathbb{Z}$, et la formule $x_0 = bmu + anv$ donne exactement la bijection réciproque ! Historiquement, ce problème apparaît pour la première fois dans le traité chinois *Sunzi Suanjing* (IIIe–Ve siècle).'
    },
    {
      id: 'ex-exp-5-9',
      level: 'tle-exp',
      chapterId: 'exp-5',
      title: 'Problème des pièces de Frobenius et théorème de Sylvester (Passerelle MPSI)',
      difficulty: 4,
      duration: '40 min',
      tags: ['Frobenius', 'Bézout', 'Gauss', 'Passerelle MPSI'],
      statement:
        'Soient $a$ et $b$ deux entiers naturels supérieurs ou égaux à $2$ et **premiers entre eux** ($\\operatorname{PGCD}(a, b) = 1$). On dit qu’un entier naturel $n \\in \\mathbb{N}$ est *représentable* s’il existe un couple d’entiers **naturels** $(x, y) \\in \\mathbb{N}^2$ tel que $n = ax + by$.\n\n' +
        '**Partie A — Cas concret : pièces de $5$ € et de $7$ € ($a = 5$, $b = 7$)**\n' +
        '1. Montrer que l’entier $23$ n’est pas représentable sous la forme $5x + 7y$ avec $(x, y) \\in \\mathbb{N}^2$.\n' +
        '2. Exhiber une écriture $5x + 7y$ ($x, y \\in \\mathbb{N}$) pour chacun des cinq entiers consécutifs $24, 25, 26, 27, 28$, puis en déduire que **tout entier naturel $n \\ge 24 = (5 - 1)(7 - 1)$ est représentable**.\n\n' +
        '**Partie B — Théorème de Sylvester (1884)**\n' +
        'Pour deux entiers $a, b \\ge 2$ premiers entre eux quelconques, on pose le *nombre de Frobenius* :\n' +
        '$$\n' +
        'F = ab - a - b = (a - 1)(b - 1) - 1.\n' +
        '$$\n' +
        '3. **Non-représentabilité de $F$ :** En raisonnant par l’absurde, réécrire $ax + by = ab - a - b$ sous la forme $a(x + 1) + b(y + 1) = ab$, puis utiliser le **théorème de Gauss** pour démontrer que $F$ n’est pas représentable.\n\n' +
        '4. **Représentabilité de tout entier $n \\ge (a - 1)(b - 1)$ :** Soit $n \\ge F + 1 = ab - a - b + 1$.\n' +
        'a) À l’aide du théorème de Bézout et de la division euclidienne par $a$, démontrer qu’il existe un couple $(x_0, y_0) \\in \\mathbb{Z}^2$ tel que :\n' +
        '$$\n' +
        'ax_0 + by_0 = n \\qquad \\text{et} \\qquad 0 \\le y_0 \\le a - 1.\n' +
        '$$\n' +
        'b) En majorant $by_0$ par $b(a - 1)$, démontrer que $ax_0 > -a$, en déduire que $x_0 \\ge 0$ et conclure que $n$ est représentable.\n\n' +
        '5. *(Défi ultime — Dénombrement)* Démontrer que pour tout $k \\in \\{0, 1, \\dots, F\\}$, **exactement l’un** des deux entiers $k$ et $F - k$ est représentable. En déduire que le nombre total d’entiers naturels non représentables vaut exactement $\\dfrac{(a - 1)(b - 1)}{2}$, et vérifier ce résultat en listant les $12$ entiers non représentables pour $a = 5$ et $b = 7$.',
      hints: [
        'Pour la question 4.a, partir de $au + bv = 1$ (Bézout), donc $a(nu) + b(nv) = n$, puis effectuer la division euclidienne de $nv$ par $a$ : $nv = aq + y_0$ ($0 \\le y_0 \\le a - 1$), et ajuster $x_0 = nu + bq$ !',
        'Pour la question 5, si $k$ et $F - k$ étaient tous deux représentables, leur somme $F$ le serait (absurde !) ; inversement, si $k$ n’est pas représentable, écrire $k = ax_0 + by_0$ avec $0 \\le y_0 \\le a - 1$ (donc nécessairement $x_0 \\le -1$) et exprimer $F - k = a(-1 - x_0) + b(a - 1 - y_0)$ !'
      ],
      solution:
        '**Partie A — Cas $a = 5$ et $b = 7$**\n\n' +
        '**1. Non-représentabilité de $23$ :** supposons $5x + 7y = 23$ avec $(x, y) \\in \\mathbb{N}^2$. Comme $7y \\le 23$, on a $y \\in \\{0, 1, 2, 3\\}$. Testons ces quatre valeurs :\n' +
        '- $y = 0 \\implies 5x = 23$ (impossible car $5 \\nmid 23$) ;\n' +
        '- $y = 1 \\implies 5x = 16$ (impossible) ;\n' +
        '- $y = 2 \\implies 5x = 9$ (impossible) ;\n' +
        '- $y = 3 \\implies 5x = 2$ (impossible).\n\n' +
        'Donc **$23$ n’est pas représentable**.\n\n' +
        '**2. Tout entier $n \\ge 24$ est représentable :** exhibons les cinq décompositions de base :\n' +
        '- $24 = 5 \\times 2 + 7 \\times 2$ ;\n' +
        '- $25 = 5 \\times 5 + 7 \\times 0$ ;\n' +
        '- $26 = 5 \\times 1 + 7 \\times 3$ ;\n' +
        '- $27 = 5 \\times 4 + 7 \\times 1$ ;\n' +
        '- $28 = 5 \\times 0 + 7 \\times 4$.\n\n' +
        'Soit $n \\ge 24$. Par division euclidienne de $n - 24 \\in \\mathbb{N}$ par $5$, il existe $q \\in \\mathbb{N}$ et $r \\in \\{0, 1, 2, 3, 4\\}$ tels que $n - 24 = 5q + r$, soit $n = (24 + r) + 5q$.\n' +
        'Comme $24 + r \\in \\{24, 25, 26, 27, 28\\}$, il existe $(x_r, y_r) \\in \\mathbb{N}^2$ tel que $24 + r = 5x_r + 7y_r$. Alors :\n' +
        '$$\n' +
        'n = 5(x_r + q) + 7y_r,\n' +
        '$$\n' +
        'avec $x_r + q \\in \\mathbb{N}$ et $y_r \\in \\mathbb{N}$. Donc tout entier $n \\ge 24$ est représentable !\n\n' +
        '**Partie B — Théorème général de Sylvester**\n\n' +
        '**3. Non-représentabilité de $F = ab - a - b$ :**\n' +
        'Supposons par l’absurde qu’il existe $(x, y) \\in \\mathbb{N}^2$ tel que $ax + by = ab - a - b$. En ajoutant $a + b$ aux deux membres :\n' +
        '$$\n' +
        'a(x + 1) + b(y + 1) = ab.\n' +
        '$$\n' +
        'Ainsi $a$ divise $ab - a(x + 1) = b(y + 1)$. Comme $\\operatorname{PGCD}(a, b) = 1$, le **théorème de Gauss** implique que $a$ divise $y + 1$.\n' +
        'Or $y \\in \\mathbb{N}$, donc $y + 1 \\ge 1$ : tout multiple strictement positif de $a$ étant au moins égal à $a$, on en déduit $y + 1 \\ge a$, d’où $b(y + 1) \\ge ab$.\n' +
        'Par ailleurs, $x \\in \\mathbb{N}$ entraîne $a(x + 1) \\ge a > 0$. En additionnant :\n' +
        '$$\n' +
        'a(x + 1) + b(y + 1) \\ge a + ab > ab,\n' +
        '$$\n' +
        'contradiction ! Donc **$F = ab - a - b$ n’est jamais représentable**.\n\n' +
        '**4. Représentabilité de tout entier $n \\ge (a - 1)(b - 1)$ :**\n' +
        'a) Puisque $\\operatorname{PGCD}(a, b) = 1$, le théorème de Bézout assure l’existence de $(u, v) \\in \\mathbb{Z}^2$ tel que $au + bv = 1$. En multipliant par $n$, on obtient $a(nu) + b(nv) = n$.\n' +
        'Effectuons la division euclidienne de $nv$ par $a > 0$ : il existe $(q, y_0) \\in \\mathbb{Z}^2$ tel que $nv = aq + y_0$ et $0 \\le y_0 \\le a - 1$. Posons alors $x_0 = nu + bq \\in \\mathbb{Z}$. On vérifie immédiatement :\n' +
        '$$\n' +
        'ax_0 + by_0 = a(nu + bq) + b(nv - aq) = a(nu) + b(nv) = n,\n' +
        '$$\n' +
        'avec bien $0 \\le y_0 \\le a - 1$.\n\n' +
        'b) Supposons désormais $n \\ge (a - 1)(b - 1) = ab - a - b + 1$. Comme $y_0 \\le a - 1$ et $b > 0$, on a $by_0 \\le b(a - 1)$, d’où :\n' +
        '$$\n' +
        'ax_0 = n - by_0 \\ge (ab - a - b + 1) - (ab - b) = 1 - a > -a.\n' +
        '$$\n' +
        'En divisant par $a > 0$, il vient $x_0 > -1$. Or $x_0$ est un **entier relatif** : la seule possibilité est donc **$x_0 \\ge 0$** ! Comme on a aussi $y_0 \\ge 0$, l’entier $n = ax_0 + by_0$ est représentable.\n\n' +
        '**5. Nombre exact d’entiers non représentables :**\n' +
        'Soit $k \\in \\{0, 1, \\dots, F\\}$. Montrons que parmi $k$ et $F - k$, exactement l’un des deux est représentable :\n' +
        '- *Au plus un des deux :* si $k = ax_1 + by_1$ et $F - k = ax_2 + by_2$ avec $x_1, y_1, x_2, y_2 \\in \\mathbb{N}$, alors par somme $F = a(x_1 + x_2) + b(y_1 + y_2)$ serait représentable, ce qui contredit la question 3 !\n' +
        '- *Au moins un des deux :* supposons que $k$ ne soit pas représentable. D’après la méthode de la question 4.a (qui ne dépend pas de la taille de $k$), il existe $(x_0, y_0) \\in \\mathbb{Z}^2$ tel que $k = ax_0 + by_0$ et $0 \\le y_0 \\le a - 1$. Comme $y_0 \\ge 0$ et que $k$ n’est pas représentable, on a nécessairement $x_0 \\le -1$. Réécrivons alors $F - k$ :\n' +
        '$$\n' +
        'F - k = (ab - a - b) - (ax_0 + by_0) = a(-1 - x_0) + b(a - 1 - y_0).\n' +
        '$$\n' +
        'Or $x_0 \\le -1 \\implies -1 - x_0 \\ge 0$, et $y_0 \\le a - 1 \\implies a - 1 - y_0 \\ge 0$ ! Donc $F - k$ **est représentable**.\n\n' +
        'De plus, puisque $\\operatorname{PGCD}(a, b) = 1$, $a$ et $b$ ne peuvent pas être tous deux pairs : l’un au moins de $a - 1$ ou $b - 1$ est pair, donc $F + 1 = (a - 1)(b - 1)$ est **pair** (et $F$ est impair, donc $k \\neq F - k$ pour tout $k$). L’ensemble $\\{0, 1, \\dots, F\\}$ se partitionne donc en $\\dfrac{F + 1}{2} = \\dfrac{(a - 1)(b - 1)}{2}$ paires $\\{k, F - k\\}$, contenant chacune exactement un entier représentable et un entier non représentable.\n' +
        'Tous les entiers $n \\ge F + 1$ étant représentables (question 4), le nombre total d’entiers naturels non représentables vaut exactement **$\\dfrac{(a - 1)(b - 1)}{2}$**.\n\n' +
        '*Vérification pour $a = 5, b = 7$ :* la formule annonce $\\dfrac{4 \\times 6}{2} = 12$ entiers non représentables (et $F = 23$). Les $12$ entiers non représentables sont effectivement :\n' +
        '$$\n' +
        '1, \\; 2, \\; 3, \\; 4, \\; 6, \\; 8, \\; 9, \\; 11, \\; 13, \\; 16, \\; 18, \\; 23.\n' +
        '$$',
      agregNote:
        'Ce problème est célèbre sous le nom de **problème des pièces de Frobenius** (ou *Chicken McNugget Theorem*, popularisé avec les boîtes de $6, 9, 20$ nuggets). Pour deux pièces $(a, b)$, Sylvester a trouvé dès 1884 la formule fermée $F(a, b) = ab - a - b$ ; dès que l’on passe à trois pièces $(a, b, c)$, aucune formule polynomiale générale n’existe, et le problème devient NP-difficile en informatique théorique !'
    }
  );
})();
