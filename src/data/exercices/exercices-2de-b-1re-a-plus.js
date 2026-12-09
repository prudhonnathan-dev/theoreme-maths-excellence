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
    // SECONDE — PARTIE B (2de-6 à 2de-10) : 14 nouveaux exercices
    // =========================================================================

    // -------------------------------------------------------------------------
    // 2de-6 : Équations de droites et systèmes linéaires 2×2
    // -------------------------------------------------------------------------
    {
      id: 'ex-2de-6-2',
      level: '2de',
      chapterId: '2de-6',
      title: 'Équation cartésienne, équation réduite et vecteur directeur',
      difficulty: 1,
      duration: '15 min',
      tags: ['Droites', 'Équation réduite', 'Vecteur directeur'],
      statement:
        'Dans un repère $(O; \\vec{i}, \\vec{j})$ du plan :\n\n' +
        '1. Pour chacune des droites suivantes, donner les coordonnées d’un vecteur directeur, puis déterminer son équation réduite (en précisant le coefficient directeur et l’ordonnée à l’origine lorsqu’elle n’est pas parallèle à l’axe des ordonnées) :\n' +
        '- $(d_1) : 3x - 2y + 8 = 0$\n' +
        '- $(d_2) : 4x + 12 = 0$\n' +
        '- $(d_3) : 5y - 10 = 0$\n\n' +
        '2. Réciproquement, déterminer une équation cartésienne $ax + by + c = 0$ à **coefficients entiers** pour chacune des droites :\n' +
        '- $(d_4)$ d’équation réduite $y = -\\dfrac{3}{4}x + \\dfrac{5}{2}$ ;\n' +
        '- $(d_5)$ passant par le point $M(2\\,;\\, -1)$ et dirigée par le vecteur $\\vec{v}\\begin{pmatrix} 5 \\\\ -2 \\end{pmatrix}$.\n\n' +
        '3. Calculer les coordonnées exactes des points d’intersection de $(d_1)$ avec l’axe des ordonnées et avec l’axe des abscisses.',
      hints: [
        'Pour une droite $ax + by + c = 0$, un vecteur directeur est $\\vec{u}\\begin{pmatrix} -b \\\\ a \\end{pmatrix}$. Si $b \\neq 0$, on isole $y$ pour obtenir $y = mx + p$ ; si $b = 0$, la droite est verticale ($x = k$).',
        'Pour obtenir des coefficients entiers à partir de $y = -\\dfrac{3}{4}x + \\dfrac{5}{2}$, multiplier toute l’égalité par $4$ avant de tout regrouper dans le membre de gauche !'
      ],
      solution:
        '**1. Vecteurs directeurs et équations réduites**\n\n' +
        'Rappelons qu’une droite d’équation cartésienne $ax + by + c = 0$ (avec $(a, b) \\neq (0, 0)$) admet pour vecteur directeur $\\vec{u}\\begin{pmatrix} -b \\\\ a \\end{pmatrix}$.\n\n' +
        '- **Droite $(d_1) : 3x - 2y + 8 = 0$** ($a = 3$, $b = -2$).\n' +
        '  Un vecteur directeur est $\\vec{u}_1\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$. Comme $b = -2 \\neq 0$, isolons $y$ :\n' +
        '$$\n' +
        '-2y = -3x - 8 \\iff y = \\frac{3}{2}x + 4.\n' +
        '$$\n' +
        '  L’équation réduite est **$y = \\dfrac{3}{2}x + 4$**, de coefficient directeur $m = \\dfrac{3}{2}$ et d’ordonnée à l’origine $p = 4$.\n\n' +
        '- **Droite $(d_2) : 4x + 12 = 0$** ($a = 4$, $b = 0$).\n' +
        '  Un vecteur directeur est $\\vec{u}_2\\begin{pmatrix} 0 \\\\ 4 \\end{pmatrix}$ (ou plus simplement $\\vec{j}\\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix}$). Comme $b = 0$, $(d_2)$ est parallèle à l’axe des ordonnées (droite verticale) : elle n’a pas de coefficient directeur et son équation réduite est **$x = -3$**.\n\n' +
        '- **Droite $(d_3) : 5y - 10 = 0$** ($a = 0$, $b = 5$).\n' +
        '  Un vecteur directeur est $\\vec{u}_3\\begin{pmatrix} -5 \\\\ 0 \\end{pmatrix}$ (ou $\\vec{i}\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$). Son équation réduite est **$y = 2$** (droite horizontale, de pente $m = 0$ et d’ordonnée à l’origine $p = 2$).\n\n' +
        '**2. Équations cartésiennes à coefficients entiers**\n\n' +
        '- **Droite $(d_4)$** : multiplions $y = -\\dfrac{3}{4}x + \\dfrac{5}{2}$ par $4$ :\n' +
        '$$\n' +
        '4y = -3x + 10 \\iff 3x + 4y - 10 = 0.\n' +
        '$$\n' +
        '  Une équation cartésienne à coefficients entiers est **$3x + 4y - 10 = 0$**.\n\n' +
        '- **Droite $(d_5)$** : $\\vec{v}\\begin{pmatrix} 5 \\\\ -2 \\end{pmatrix}$ est un vecteur directeur, donc en identifiant $\\begin{pmatrix} -b \\\\ a \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ -2 \\end{pmatrix}$, on peut choisir $a = -2$ et $b = -5$, ou plus simplement $a = 2$ et $b = 5$ (ce qui correspond au vecteur directeur colinéaire $-\\vec{v}$).\n' +
        '  Une équation est de la forme $2x + 5y + c = 0$. Comme $M(2\\,;\\, -1) \\in (d_5)$ :\n' +
        '$$\n' +
        '2(2) + 5(-1) + c = 0 \\iff 4 - 5 + c = 0 \\iff c = 1.\n' +
        '$$\n' +
        '  Une équation cartésienne est donc **$2x + 5y + 1 = 0$**.\n\n' +
        '**3. Intersections de $(d_1)$ avec les axes**\n\n' +
        '- **Axe des ordonnées** ($x = 0$) : $y = \\dfrac{3}{2}(0) + 4 = 4$, d’où le point **$P(0\\,;\\, 4)$**.\n' +
        '- **Axe des abscisses** ($y = 0$) : $3x + 8 = 0 \\iff x = -\\dfrac{8}{3}$, d’où le point **$Q\\!\\left(-\\dfrac{8}{3}\\,;\\, 0\\right)$**.',
      agregNote:
        'Retenez la distinction fondamentale : une droite possède une **infinité** d’équations cartésiennes (toutes proportionnelles entre elles par un réel non nul), mais une **unique** équation réduite ($y = mx + p$ ou $x = k$). Et seule l’équation cartésienne englobe tous les cas, droites verticales comprises.'
    },
    {
      id: 'ex-2de-6-3',
      level: '2de',
      chapterId: '2de-6',
      title: 'Systèmes linéaires $2 \\times 2$ : substitution, combinaison et cas parallèles',
      difficulty: 2,
      duration: '20 min',
      tags: ['Système linéaire', 'Positions relatives', 'Déterminant'],
      statement:
        'On considère les trois systèmes linéaires d’inconnues réelles $(x, y)$ suivants :\n\n' +
        '$$\n' +
        '(S_1) : \\begin{cases} x - 3y = 5 \\\\ 4x + 5y = 3 \\end{cases} \\qquad (S_2) : \\begin{cases} 6x - 4y = 10 \\\\ -9x + 6y = 3 \\end{cases} \\qquad (S_3) : \\begin{cases} 2x - 5y = 4 \\\\ -6x + 15y = -12 \\end{cases}\n' +
        '$$\n\n' +
        '1. Résoudre $(S_1)$ par la méthode de **substitution**, puis vérifier le couple solution.\n\n' +
        '2. Résoudre $(S_2)$ et $(S_3)$ par la méthode des **combinaisons linéaires**.\n\n' +
        '3. Pour chacun des trois systèmes, calculer le déterminant $ab\' - a\'b$ associé et interpréter géométriquement l’ensemble des solutions en termes de positions relatives de deux droites du plan.',
      hints: [
        'Dans $(S_1)$, l’inconnue $x$ a pour coefficient $1$ dans la première ligne : l’exprimer immédiatement en fonction de $y$ ($x = 3y + 5$) évite toute fraction !',
        'Lorsque le déterminant $ab\' - a\'b$ est nul, les droites ont des vecteurs directeurs colinéaires : elles sont soit **strictement parallèles** (équation contradictoire $0 = k \\neq 0$, aucune solution), soit **confondues** (équation $0 = 0$, infinité de solutions).'
      ],
      solution:
        '**1. Résolution de $(S_1)$ par substitution**\n\n' +
        'La première équation donne directement $x = 3y + 5$. Substituons cette expression dans la seconde équation :\n' +
        '$$\n' +
        '4(3y + 5) + 5y = 3 \\iff 12y + 20 + 5y = 3 \\iff 17y = -17 \\iff y = -1.\n' +
        '$$\n' +
        'On en déduit $x = 3(-1) + 5 = 2$.\n' +
        '*Vérification :* $2 - 3(-1) = 5$ et $4(2) + 5(-1) = 8 - 5 = 3$.\n' +
        'L’ensemble des solutions est **$\\mathcal{S}_1 = \\{(2\\,;\\, -1)\\}$**.\n\n' +
        '**2. Résolution de $(S_2)$ et $(S_3)$ par combinaisons linéaires**\n\n' +
        '- **Système $(S_2)$ :** formons la combinaison $3L_1 + 2L_2$ pour éliminer $x$ :\n' +
        '$$\n' +
        '3(6x - 4y) + 2(-9x + 6y) = 3 \\times 10 + 2 \\times 3 \\iff (18 - 18)x + (-12 + 12)y = 36 \\iff 0 = 36.\n' +
        '$$\n' +
        'Cette égalité est fausse pour tout couple $(x, y) \\in \\mathbb{R}^2$. Le système est **incompatible** : **$\\mathcal{S}_2 = \\emptyset$**.\n\n' +
        '- **Système $(S_3)$ :** remarquons que $L_2 = -3L_1$ ; en formant $3L_1 + L_2$, on obtient $0 = 0$.\n' +
        'Les deux équations sont strictement équivalentes : $(S_3)$ se réduit à l’unique équation $2x - 5y = 4$, soit $y = \\dfrac{2}{5}x - \\dfrac{4}{5}$.\n' +
        'Le système possède une **infinité de solutions** :\n' +
        '$$\n' +
        '\\mathcal{S}_3 = \\left\\{\\left(x\\,;\\, \\frac{2}{5}x - \\frac{4}{5}\\right) \\;\\middle|\\; x \\in \\mathbb{R}\\right\\}.\n' +
        '$$\n\n' +
        '**3. Déterminants et interprétation géométrique**\n\n' +
        'Pour un système $\\begin{cases} ax + by = c \\\\ a\'x + b\'y = c\' \\end{cases}$, le déterminant $D = ab\' - a\'b$ est égal au déterminant des vecteurs directeurs des deux droites (au signe près) :\n' +
        '- **Pour $(S_1)$ :** $D_1 = 1 \\times 5 - 4 \\times (-3) = 5 + 12 = 17 \\neq 0$. Les deux droites sont **sécantes** en l’unique point $I(2\\,;\\, -1)$.\n' +
        '- **Pour $(S_2)$ :** $D_2 = 6 \\times 6 - (-9) \\times (-4) = 36 - 36 = 0$. Les vecteurs directeurs sont colinéaires mais les seconds membres ne respectent pas le même rapport de proportionnalité ($\\frac{-9}{6} = -\\frac{3}{2} \\neq \\frac{3}{10}$) : les deux droites sont **strictement parallèles** (intersection vide).\n' +
        '- **Pour $(S_3)$ :** $D_3 = 2 \\times 15 - (-6) \\times (-5) = 30 - 30 = 0$, et les trois coefficients sont proportionnels dans le rapport $-3$ : les deux droites sont **confondues** (tout point de la droite est solution).',
      agregNote:
        'En pratique, choisissez la **substitution** dès qu’un coefficient vaut $1$ ou $-1$, et les **combinaisons linéaires** dans tous les autres cas pour éviter les calculs fractionnaires. Calculer mentalement $ab\' - a\'b$ en début d’exercice permet immédiatement d’anticiper le nombre de solutions !'
    },
    {
      id: 'ex-2de-6-4',
      level: '2de',
      chapterId: '2de-6',
      title: 'Concours des trois médianes d’un triangle repéré (Défi Majorant)',
      difficulty: 4,
      duration: '30 min',
      tags: ['Médianes', 'Système linéaire', 'Vecteurs', 'Défi Majorant'],
      statement:
        'Dans un repère $(O; \\vec{i}, \\vec{j})$ du plan, on considère les points $A(-2\\,;\\, 1)$, $B(4\\,;\\, 3)$ et $C(1\\,;\\, 8)$.\n\n' +
        '1. Montrer par le calcul d’un déterminant que les points $A$, $B$ et $C$ ne sont pas alignés (ils forment un triangle non aplati), puis calculer les coordonnées des milieux $A\'$, $B\'$ et $C\'$ respectifs des segments $[BC]$, $[AC]$ et $[AB]$.\n\n' +
        '2. Déterminer une équation cartésienne à coefficients entiers de chacune des trois médianes $(AA\')$, $(BB\')$ et $(CC\')$.\n\n' +
        '3. Déterminer les coordonnées du point d’intersection $G$ des médianes $(AA\')$ et $(BB\')$ en résolvant le système associé.\n\n' +
        '4. Vérifier que $G$ appartient aussi à la troisième médiane $(CC\')$ (les trois médianes sont **concourantes** en $G$, centre de gravité du triangle $ABC$), puis démontrer les deux propriétés vectorielles classiques :\n' +
        '$$\n' +
        '\\overrightarrow{AG} = \\frac{2}{3}\\overrightarrow{AA\'} \\qquad \\text{et} \\qquad \\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}.\n' +
        '$$',
      hints: [
        'Pour simplifier les équations de $(AA\')$ et $(BB\')$, n’hésitez pas à remplacer le vecteur directeur $\\overrightarrow{AA\'}$ ou $\\overrightarrow{BB\'}$ par un vecteur colinéaire à coordonnées entières les plus simples possibles !',
        'Attention au cas particulier de la médiane $(CC\')$ : comparer les abscisses de $C$ et $C\'$ avant de vous lancer dans un calcul !'
      ],
      solution:
        '**1. Non-alignement et coordonnées des milieux**\n\n' +
        'Calculons $\\overrightarrow{AB}\\begin{pmatrix} 4 - (-2) \\\\ 3 - 1 \\end{pmatrix} = \\begin{pmatrix} 6 \\\\ 2 \\end{pmatrix}$ et $\\overrightarrow{AC}\\begin{pmatrix} 1 - (-2) \\\\ 8 - 1 \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ 7 \\end{pmatrix}$.\n' +
        'Leur déterminant vaut $\\det(\\overrightarrow{AB}, \\overrightarrow{AC}) = 6 \\times 7 - 2 \\times 3 = 42 - 6 = 36 \\neq 0$ : les vecteurs ne sont pas colinéaires, donc $A, B, C$ ne sont pas alignés.\n\n' +
        'Coordonnées des milieux :\n' +
        '- $A\'$ milieu de $[BC]$ : $x_{A\'} = \\dfrac{4 + 1}{2} = \\dfrac{5}{2}$ et $y_{A\'} = \\dfrac{3 + 8}{2} = \\dfrac{11}{2}$, soit $A\'\\!\\left(\\dfrac{5}{2}\\,;\\, \\dfrac{11}{2}\\right)$.\n' +
        '- $B\'$ milieu de $[AC]$ : $x_{B\'} = \\dfrac{-2 + 1}{2} = -\\dfrac{1}{2}$ et $y_{B\'} = \\dfrac{1 + 8}{2} = \\dfrac{9}{2}$, soit $B\'\\!\\left(-\\dfrac{1}{2}\\,;\\, \\dfrac{9}{2}\\right)$.\n' +
        '- $C\'$ milieu de $[AB]$ : $x_{C\'} = \\dfrac{-2 + 4}{2} = 1$ et $y_{C\'} = \\dfrac{1 + 3}{2} = 2$, soit $C\'(1\\,;\\, 2)$.\n\n' +
        '**2. Équations cartésiennes des trois médianes**\n\n' +
        '- **Médiane $(AA\')$ :** $\\overrightarrow{AA\'}\\begin{pmatrix} \\frac{5}{2} - (-2) \\\\ \\frac{11}{2} - 1 \\end{pmatrix} = \\begin{pmatrix} \\frac{9}{2} \\\\ \\frac{9}{2} \\end{pmatrix} = \\dfrac{9}{2}\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$.\n' +
        '  Le vecteur $\\vec{u}\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$ dirige $(AA\')$, d’où une équation de la forme $x - y + c = 0$.\n' +
        '  Comme $A(-2\\,;\\, 1) \\in (AA\')$, $-2 - 1 + c = 0 \\iff c = 3$.\n' +
        '  Équation de $(AA\')$ : **$x - y + 3 = 0$**.\n\n' +
        '- **Médiane $(BB\')$ :** $\\overrightarrow{BB\'}\\begin{pmatrix} -\\frac{1}{2} - 4 \\\\ \\frac{9}{2} - 3 \\end{pmatrix} = \\begin{pmatrix} -\\frac{9}{2} \\\\ \\frac{3}{2} \\end{pmatrix} = \\dfrac{3}{2}\\begin{pmatrix} -3 \\\\ 1 \\end{pmatrix}$.\n' +
        '  Le vecteur $\\vec{v}\\begin{pmatrix} -3 \\\\ 1 \\end{pmatrix}$ dirige $(BB\')$, d’où une équation de la forme $x + 3y + c\' = 0$.\n' +
        '  Comme $B(4\\,;\\, 3) \\in (BB\')$, $4 + 9 + c\' = 0 \\iff c\' = -13$.\n' +
        '  Équation de $(BB\')$ : **$x + 3y - 13 = 0$**.\n\n' +
        '- **Médiane $(CC\')$ :** les points $C(1\\,;\\, 8)$ et $C\'(1\\,;\\, 2)$ ont la même abscisse $1$. La médiane $(CC\')$ est donc la droite verticale d’équation cartésienne **$x - 1 = 0$** (soit $x = 1$).\n\n' +
        '**3. Intersection $G$ de $(AA\')$ et $(BB\')$**\n\n' +
        'Résolvons le système :\n' +
        '$$\n' +
        '\\begin{cases} x - y = -3 & (L_1) \\\\ x + 3y = 13 & (L_2) \\end{cases}\n' +
        '$$\n' +
        'En effectuant $L_2 - L_1$, on obtient $4y = 16 \\iff y = 4$, puis $x = y - 3 = 1$.\n' +
        'Le point d’intersection est donc **$G(1\\,;\\, 4)$**.\n\n' +
        '**4. Concours et propriétés du centre de gravité**\n\n' +
        '- Puisque $x_G = 1$, le point $G(1\\,;\\, 4)$ vérifie l’équation $x - 1 = 0$ de $(CC\')$ : **les trois médianes sont concourantes en $G(1\\,;\\, 4)$**.\n' +
        '- Calculons $\\overrightarrow{AG}\\begin{pmatrix} 1 - (-2) \\\\ 4 - 1 \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ 3 \\end{pmatrix}$. Comme $\\overrightarrow{AA\'}\\begin{pmatrix} \\frac{9}{2} \\\\ \\frac{9}{2} \\end{pmatrix}$ et $\\dfrac{2}{3} \\times \\dfrac{9}{2} = 3$, on obtient exactement **$\\overrightarrow{AG} = \\dfrac{2}{3}\\overrightarrow{AA\'}$**.\n' +
        '- Enfin, $\\overrightarrow{GA}\\begin{pmatrix} -3 \\\\ -3 \\end{pmatrix}$, $\\overrightarrow{GB}\\begin{pmatrix} 3 \\\\ -1 \\end{pmatrix}$ et $\\overrightarrow{GC}\\begin{pmatrix} 0 \\\\ 4 \\end{pmatrix}$, d’où :\n' +
        '$$\n' +
        '\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\begin{pmatrix} -3 + 3 + 0 \\\\ -3 - 1 + 4 \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ 0 \\end{pmatrix} = \\vec{0}.\n' +
        '$$',
      agregNote:
        'Remarquez que les coordonnées de $G$ vérifient $x_G = \\frac{x_A + x_B + x_C}{3} = \\frac{-2 + 4 + 1}{3} = 1$ et $y_G = \\frac{y_A + y_B + y_C}{3} = \\frac{1 + 3 + 8}{3} = 4$ : c’est une conséquence directe de $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$, et un résultat valable dans **n’importe quel repère** (même non orthonormé !).'
    },

    // -------------------------------------------------------------------------
    // 2de-7 : Problèmes de géométrie plane
    // -------------------------------------------------------------------------
    {
      id: 'ex-2de-7-2',
      level: '2de',
      chapterId: '2de-7',
      title: 'Projeté orthogonal, calcul d’aire et distance d’un point à une droite',
      difficulty: 1,
      duration: '15 min',
      tags: ['Projeté orthogonal', 'Distance point-droite', 'Pythagore'],
      statement:
        'Soit $ABC$ un triangle rectangle en $A$ tel que $AB = 6\\text{ cm}$ et $AC = 8\\text{ cm}$. On note $H$ le **projeté orthogonal** du point $A$ sur la droite $(BC)$.\n\n' +
        '1. Calculer la longueur exacte $BC$, puis l’aire du triangle $ABC$.\n\n' +
        '2. En exprimant l’aire du triangle $ABC$ d’une seconde façon (à l’aide de la base $[BC]$ et de la hauteur $[AH]$), déterminer la distance exacte du point $A$ à la droite $(BC)$.\n\n' +
        '3. Calculer les longueurs exactes $BH$ et $CH$, puis vérifier l’égalité remarquable $AH^2 = BH \\times CH$.\n\n' +
        '4. Soit $M$ un point quelconque de la droite $(BC)$ distinct de $H$. Justifier rigoureusement que $AM > 4{,}8\\text{ cm}$, puis préciser combien de points de la droite $(BC)$ se trouvent à une distance de $A$ égale à $5\\text{ cm}$, et combien à une distance égale à $4\\text{ cm}$.',
      hints: [
        'L’aire d’un triangle rectangle se calcule de deux manières : $\\dfrac{AB \\times AC}{2}$ et $\\dfrac{BC \\times AH}{2}$, ce qui donne $AH$ sans aucune trigonométrie !',
        'Pour la question 4, appliquer le théorème de Pythagore dans le triangle $AHM$ rectangle en $H$ : $AM^2 = AH^2 + HM^2$.'
      ],
      solution:
        '**1. Longueur $BC$ et aire du triangle $ABC$**\n\n' +
        'Dans le triangle $ABC$ rectangle en $A$, le théorème de Pythagore donne :\n' +
        '$$\n' +
        'BC^2 = AB^2 + AC^2 = 6^2 + 8^2 = 36 + 64 = 100 \\implies BC = \\sqrt{100} = 10\\text{ cm}.\n' +
        '$$\n' +
        'L’aire du triangle rectangle $ABC$ vaut :\n' +
        '$$\n' +
        '\\mathcal{A}_{ABC} = \\frac{AB \\times AC}{2} = \\frac{6 \\times 8}{2} = 24\\text{ cm}^2.\n' +
        '$$\n\n' +
        '**2. Distance du point $A$ à la droite $(BC)$**\n\n' +
        'Par définition du projeté orthogonal, $H \\in (BC)$ et $(AH) \\perp (BC)$ : $[AH]$ est donc la hauteur issue de $A$ dans $ABC$, et la distance de $A$ à $(BC)$ vaut $AH$.\n' +
        'En exprimant l’aire avec la base $[BC]$ :\n' +
        '$$\n' +
        '\\mathcal{A}_{ABC} = \\frac{BC \\times AH}{2} = \\frac{10 \\times AH}{2} = 5\\,AH.\n' +
        '$$\n' +
        'En identifiant les deux expressions : $5\\,AH = 24 \\iff$ **$AH = \\dfrac{24}{5} = 4{,}8\\text{ cm}$**.\n\n' +
        '**3. Longueurs $BH$ et $CH$**\n\n' +
        'Dans le triangle $ABH$ rectangle en $H$, d’après le théorème de Pythagore :\n' +
        '$$\n' +
        'BH^2 = AB^2 - AH^2 = 6^2 - 4{,}8^2 = 36 - 23{,}04 = 12{,}96 \\implies BH = \\sqrt{12{,}96} = 3{,}6\\text{ cm}.\n' +
        '$$\n' +
        'Comme les angles $\\widehat{ABC}$ et $\\widehat{ACB}$ sont aigus, $H$ appartient au segment $[BC]$, donc :\n' +
        '$$\n' +
        'CH = BC - BH = 10 - 3{,}6 = 6{,}4\\text{ cm}.\n' +
        '$$\n' +
        '*Vérification :* $BH \\times CH = 3{,}6 \\times 6{,}4 = 23{,}04 = 4{,}8^2 = AH^2$.\n\n' +
        '**4. Propriété de minimisation du projeté orthogonal**\n\n' +
        'Si $M \\in (BC)$ avec $M \\neq H$, alors le triangle $AHM$ est rectangle en $H$ avec $HM > 0$. Par le théorème de Pythagore :\n' +
        '$$\n' +
        'AM^2 = AH^2 + HM^2 > AH^2 \\implies AM > AH = 4{,}8\\text{ cm}.\n' +
        '$$\n' +
        'Ainsi $H$ est l’unique point de $(BC)$ réalisant la distance minimale $4{,}8\\text{ cm}$ au point $A$ :\n' +
        '- **À distance $5\\text{ cm}$ de $A$** ($5 > 4{,}8$) : on cherche $HM = \\sqrt{5^2 - 4{,}8^2} = \\sqrt{1{,}96} = 1{,}4\\text{ cm}$, ce qui donne exactement **$2$ points** sur $(BC)$ (symétriques par rapport à $H$).\n' +
        '- **À distance $4\\text{ cm}$ de $A$** ($4 < 4{,}8$) : **aucun point** ($0$ point), car tout point de $(BC)$ est à une distance au moins égale à $4{,}8\\text{ cm}$ de $A$.',
      agregNote:
        'La technique du **double calcul d’aire** est l’outil le plus rapide et le plus élégant pour déterminer une hauteur dans un triangle rectangle. Quant à la relation métrique $AH^2 = BH \\times CH$, elle provient de la similitude des triangles rectangles $ABH$ et $CAH$.'
    },
    {
      id: 'ex-2de-7-3',
      level: '2de',
      chapterId: '2de-7',
      title: 'Trigonométrie et valeurs exactes dans les triangles remarquables',
      difficulty: 2,
      duration: '20 min',
      tags: ['Trigonométrie', 'Valeurs exactes', 'Triangle équilatéral'],
      statement:
        '1. Soit $ABC$ un triangle équilatéral de côté $a > 0$, et soit $H$ le projeté orthogonal de $A$ sur la droite $(BC)$.\n' +
        'a) Justifier que $H$ est le milieu de $[BC]$ et démontrer que $AH = \\dfrac{a\\sqrt{3}}{2}$.\n' +
        'b) En travaillant dans le triangle rectangle $ABH$, démontrer les valeurs exactes de $\\cos(60^\\circ)$, $\\sin(60^\\circ)$, $\\tan(60^\\circ)$, puis de $\\cos(30^\\circ)$, $\\sin(30^\\circ)$ et $\\tan(30^\\circ)$.\n\n' +
        '2. À l’aide d’un carré $DEFG$ de côté $a > 0$ partagé selon sa diagonale $[DF]$, démontrer les valeurs exactes de $\\cos(45^\\circ)$, $\\sin(45^\\circ)$ et $\\tan(45^\\circ)$.\n\n' +
        '3. **Application :** soit $IJK$ un triangle isocèle en $I$ tel que $IJ = IK = 8\\text{ cm}$ et $\\widehat{JIK} = 120^\\circ$. À l’aide du projeté orthogonal $P$ de $I$ sur $(JK)$, déterminer les longueurs exactes $IP$ et $JK$, puis l’aire exacte du triangle $IJK$.',
      hints: [
        'Dans un triangle équilatéral $ABC$, la hauteur $[AH]$ est aussi médiane et bissectrice : les angles du triangle rectangle $ABH$ valent donc $90^\\circ$, $60^\\circ$ et $30^\\circ$.',
        'Dans le triangle isocèle $IJK$, la hauteur $[IP]$ partage l’angle au sommet $\\widehat{JIK} = 120^\\circ$ en deux angles de $60^\\circ$ !'
      ],
      solution:
        '**1. Valeurs trigonométriques de $60^\\circ$ et $30^\\circ$**\n\n' +
        'a) Dans le triangle équilatéral $ABC$, la hauteur $(AH)$ issue de $A$ est aussi médiatrice de $[BC]$ et bissectrice de $\\widehat{BAC}$ : $H$ est donc le milieu de $[BC]$, d’où $BH = \\dfrac{a}{2}$, et $\\widehat{BAH} = 30^\\circ$, $\\widehat{ABH} = 60^\\circ$.\n' +
        'D’après le théorème de Pythagore dans $ABH$ rectangle en $H$ :\n' +
        '$$\n' +
        'AH^2 = AB^2 - BH^2 = a^2 - \\left(\\frac{a}{2}\\right)^2 = a^2 - \\frac{a^2}{4} = \\frac{3a^2}{4} \\implies AH = \\frac{a\\sqrt{3}}{2}\n' +
        '$$\n' +
        '(car $a > 0$ et $AH > 0$).\n\n' +
        'b) Dans le triangle $ABH$ rectangle en $H$ :\n' +
        '- Pour l’angle $\\widehat{ABH} = 60^\\circ$ :\n' +
        '$$\n' +
        '\\cos(60^\\circ) = \\frac{BH}{AB} = \\frac{a/2}{a} = \\frac{1}{2}, \\qquad \\sin(60^\\circ) = \\frac{AH}{AB} = \\frac{\\sqrt{3}}{2}, \\qquad \\tan(60^\\circ) = \\frac{AH}{BH} = \\sqrt{3}.\n' +
        '$$\n' +
        '- Pour l’angle complémentaire $\\widehat{BAH} = 30^\\circ$ :\n' +
        '$$\n' +
        '\\cos(30^\\circ) = \\frac{AH}{AB} = \\frac{\\sqrt{3}}{2}, \\qquad \\sin(30^\\circ) = \\frac{BH}{AB} = \\frac{1}{2}, \\qquad \\tan(30^\\circ) = \\frac{BH}{AH} = \\frac{1}{\\sqrt{3}} = \\frac{\\sqrt{3}}{3}.\n' +
        '$$\n\n' +
        '**2. Valeurs trigonométriques de $45^\\circ$**\n\n' +
        'Dans le carré $DEFG$ de côté $a$, le triangle $DEF$ est rectangle isocèle en $E$, donc $\\widehat{EDF} = 45^\\circ$. Par le théorème de Pythagore, $DF^2 = a^2 + a^2 = 2a^2$, soit $DF = a\\sqrt{2}$. Ainsi :\n' +
        '$$\n' +
        '\\cos(45^\\circ) = \\frac{DE}{DF} = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}, \\qquad \\sin(45^\\circ) = \\frac{EF}{DF} = \\frac{\\sqrt{2}}{2}, \\qquad \\tan(45^\\circ) = \\frac{EF}{DE} = 1.\n' +
        '$$\n\n' +
        '**3. Application au triangle isocèle $IJK$**\n\n' +
        'Dans $IJK$ isocèle en $I$, la hauteur $[IP]$ est aussi médiane et bissectrice : $P$ est le milieu de $[JK]$ et $\\widehat{JIP} = \\dfrac{120^\\circ}{2} = 60^\\circ$.\n' +
        'Dans le triangle $IJP$ rectangle en $P$ :\n' +
        '- $IP = IJ \\cos(60^\\circ) = 8 \\times \\dfrac{1}{2} = 4\\text{ cm}$ ;\n' +
        '- $JP = IJ \\sin(60^\\circ) = 8 \\times \\dfrac{\\sqrt{3}}{2} = 4\\sqrt{3}\\text{ cm}$, d’où **$JK = 2\\,JP = 8\\sqrt{3}\\text{ cm}$**.\n\n' +
        'L’aire exacte du triangle $IJK$ vaut alors :\n' +
        '$$\n' +
        '\\mathcal{A}_{IJK} = \\frac{JK \\times IP}{2} = \\frac{8\\sqrt{3} \\times 4}{2} = 16\\sqrt{3}\\text{ cm}^2 \\approx 27{,}71\\text{ cm}^2.\n' +
        '$$',
      agregNote:
        'Savoir redémontrer en 30 secondes les valeurs trigonométriques de $30^\\circ$, $45^\\circ$ et $60^\\circ$ à partir d’un demi-carré et d’un demi-triangle équilatéral est un réflexe décisif qui vous libère de tout trou de mémoire jusqu’au Baccalauréat (où ces angles deviendront $\\frac{\\pi}{6}$, $\\frac{\\pi}{4}$ et $\\frac{\\pi}{3}$ radians).'
    },
    {
      id: 'ex-2de-7-4',
      level: '2de',
      chapterId: '2de-7',
      title: 'Optimisation géométrique dans un carré à l’aide d’un repère bien choisi (Défi Majorant)',
      difficulty: 4,
      duration: '28 min',
      tags: ['Géométrie repérée', 'Optimisation', 'Carré', 'Défi Majorant'],
      statement:
        'Soit $ABCD$ un carré de côté $6\\text{ cm}$. Pour un réel $x \\in [0\\,;\\, 6]$, on place les quatre points $M \\in [AB]$, $N \\in [BC]$, $P \\in [CD]$ et $Q \\in [DA]$ tels que :\n' +
        '$$\n' +
        'AM = BN = CP = DQ = x.\n' +
        '$$\n\n' +
        '1. Choisir un repère orthonormé judicieux d’origine $A$ et d’unité $1\\text{ cm}$, puis exprimer les coordonnées des points $A, B, C, D, M, N, P$ et $Q$ en fonction de $x$.\n\n' +
        '2. Calculer les carrés des longueurs $MN^2$, $NP^2$, $PQ^2$, $QM^2$ et $MP^2$ en fonction de $x$. En déduire que, pour tout $x \\in [0\\,;\\, 6]$, le quadrilatère $MNPQ$ est un **carré**, et vérifier que son centre ne dépend pas de $x$.\n\n' +
        '3. Démontrer que l’aire $\\mathcal{A}(x)$ du carré $MNPQ$ vérifie, pour tout $x \\in [0\\,;\\, 6]$ :\n' +
        '$$\n' +
        '\\mathcal{A}(x) = 2(x - 3)^2 + 18.\n' +
        '$$\n' +
        'En déduire la valeur minimale de cette aire ainsi que la position géométrique correspondante des points $M, N, P, Q$.\n\n' +
        '4. Déterminer les valeurs exactes de $x \\in [0\\,;\\, 6]$ pour lesquelles l’aire du carré $MNPQ$ est égale aux $\\dfrac{2}{3}$ de l’aire du carré $ABCD$.',
      hints: [
        'Dans le repère orthonormé d’origine $A$ où $B(6\\,;\\, 0)$ et $D(0\\,;\\, 6)$, attention au sens de parcours sur $[CD]$ et $[DA]$ : $P$ a pour coordonnées $(6 - x\\,;\\, 6)$ et $Q$ a pour coordonnées $(0\\,;\\, 6 - x)$ !',
        'Pour prouver qu’un quadrilatère est un carré, montrer d’abord que ses quatre côtés sont égaux (losange), puis utiliser la réciproque du théorème de Pythagore sur une diagonale ($MP^2 = MN^2 + NP^2$) pour prouver l’existence d’un angle droit !'
      ],
      solution:
        '**1. Choix du repère orthonormé et coordonnées**\n\n' +
        'Comme $ABCD$ est un carré de côté $6\\text{ cm}$, les droites $(AB)$ et $(AD)$ sont perpendiculaires. On choisit le repère orthonormé d’origine $A$ (d’unité $1\\text{ cm}$) tel que les sommets du carré aient pour coordonnées :\n' +
        '$$\n' +
        'A(0\\,;\\, 0), \\qquad B(6\\,;\\, 0), \\qquad C(6\\,;\\, 6), \\qquad D(0\\,;\\, 6).\n' +
        '$$\n' +
        'Puisque $AM = BN = CP = DQ = x$ avec $x \\in [0\\,;\\, 6]$, on lit immédiatement :\n' +
        '$$\n' +
        'M(x\\,;\\, 0), \\qquad N(6\\,;\\, x), \\qquad P(6 - x\\,;\\, 6), \\qquad Q(0\\,;\\, 6 - x).\n' +
        '$$\n\n' +
        '**2. Nature et centre du quadrilatère $MNPQ$**\n\n' +
        'Le repère étant orthonormé :\n' +
        '- $MN^2 = (6 - x)^2 + (x - 0)^2 = (6 - x)^2 + x^2 = 2x^2 - 12x + 36$.\n' +
        '- $NP^2 = ((6 - x) - 6)^2 + (6 - x)^2 = (-x)^2 + (6 - x)^2 = 2x^2 - 12x + 36$.\n' +
        '- $PQ^2 = (0 - (6 - x))^2 + ((6 - x) - 6)^2 = (6 - x)^2 + x^2 = 2x^2 - 12x + 36$.\n' +
        '- $QM^2 = (x - 0)^2 + (0 - (6 - x))^2 = x^2 + (6 - x)^2 = 2x^2 - 12x + 36$.\n\n' +
        'Les quatre côtés ont la même longueur : $MNPQ$ est déjà un **losange**.\n' +
        'Calculons le carré de la diagonale $[MP]$ :\n' +
        '$$\n' +
        'MP^2 = ((6 - x) - x)^2 + (6 - 0)^2 = (6 - 2x)^2 + 36 = 4x^2 - 24x + 72 = 2(2x^2 - 12x + 36) = MN^2 + NP^2.\n' +
        '$$\n' +
        'D’après la réciproque du théorème de Pythagore, le triangle $MNP$ est rectangle en $N$. Un losange possédant un angle droit est un **carré**.\n' +
        'Son centre est le milieu $\\Omega$ de la diagonale $[MP]$ :\n' +
        '$$\n' +
        'x_\\Omega = \\frac{x + (6 - x)}{2} = 3, \\qquad y_\\Omega = \\frac{0 + 6}{2} = 3.\n' +
        '$$\n' +
        'Donc **$\\Omega(3\\,;\\, 3)$**, qui est le centre fixe du carré $ABCD$, indépendant de $x$.\n\n' +
        '**3. Aire minimale de $MNPQ$**\n\n' +
        'L’aire du carré $MNPQ$ vaut $\\mathcal{A}(x) = MN^2 = 2x^2 - 12x + 36$. Développons l’expression proposée :\n' +
        '$$\n' +
        '2(x - 3)^2 + 18 = 2(x^2 - 6x + 9) + 18 = 2x^2 - 12x + 18 + 18 = 2x^2 - 12x + 36 = \\mathcal{A}(x).\n' +
        '$$\n' +
        'Or, pour tout $x \\in [0\\,;\\, 6]$, $(x - 3)^2 \\ge 0$, donc $2(x - 3)^2 + 18 \\ge 18$, avec égalité si et seulement si $x - 3 = 0$, soit $x = 3$ (et $\\mathcal{A}(3) = 18$).\n' +
        'L’aire minimale vaut donc **$18\\text{ cm}^2$** (exactement la moitié de celle de $ABCD$), atteinte lorsque **$x = 3\\text{ cm}$**, c’est-à-dire quand $M, N, P, Q$ sont les **milieux** des quatre côtés de $ABCD$.\n\n' +
        '**4. Aire égale aux $\\dfrac{2}{3}$ de l’aire de $ABCD$**\n\n' +
        'L’aire de $ABCD$ est $6^2 = 36\\text{ cm}^2$, dont les $\\dfrac{2}{3}$ valent $24\\text{ cm}^2$. Résolvons $\\mathcal{A}(x) = 24$ dans $[0\\,;\\, 6]$ :\n' +
        '$$\n' +
        '2(x - 3)^2 + 18 = 24 \\iff 2(x - 3)^2 = 6 \\iff (x - 3)^2 = 3 \\iff x - 3 = -\\sqrt{3} \\;\\text{ ou }\\; x - 3 = \\sqrt{3}.\n' +
        '$$\n' +
        'Comme $\\sqrt{3} \\approx 1{,}732 < 3$, les deux solutions appartiennent bien à $[0\\,;\\, 6]$ :\n' +
        '$$\n' +
        'x_1 = 3 - \\sqrt{3} \\approx 1{,}27\\text{ cm} \\qquad \\text{et} \\qquad x_2 = 3 + \\sqrt{3} \\approx 4{,}73\\text{ cm}.\n' +
        '$$',
      agregNote:
        'Voici l’essence même de la géométrie analytique : un repère orthonormé choisi avec discernement transforme un problème géométrique d’optimisation en une simple expression du second degré $2(x - 3)^2 + 18$ — exactement la **forme canonique** que vous systématiserez en Première Spécialité !'
    },

    // -------------------------------------------------------------------------
    // 2de-8 : Information chiffrée
    // -------------------------------------------------------------------------
    {
      id: 'ex-2de-8-2',
      level: '2de',
      chapterId: '2de-8',
      title: 'Proportions de proportions et analyse de sous-populations',
      difficulty: 1,
      duration: '15 min',
      tags: ['Proportions', 'Sous-populations', 'Information chiffrée'],
      statement:
        'Dans un conservatoire de musique accueillant $450$ élèves :\n' +
        '- $40\\,\\%$ des élèves sont inscrits en classe de cordes, et parmi les élèves de la classe de cordes, $55\\,\\%$ pratiquent le violon ;\n' +
        '- $36\\,\\%$ des élèves du conservatoire sont inscrits en classe de piano ;\n' +
        '- $27$ élèves du conservatoire sont à la fois pianistes et membres de l’orchestre symphonique.\n\n' +
        '1. Déterminer la proportion (en pourcentage) d’élèves du conservatoire qui pratiquent le violon, puis calculer leur effectif.\n\n' +
        '2. Calculer la proportion (en pourcentage) d’élèves du conservatoire qui sont à la fois pianistes et membres de l’orchestre.\n\n' +
        '3. En déduire la proportion (en fraction irréductible puis en pourcentage arrondi au centième) de membres de l’orchestre **parmi les pianistes**.\n\n' +
        '4. Un élève affirme : « $22\\,\\%$ des élèves font du violon et $6\\,\\%$ sont pianistes à l’orchestre, donc $28\\,\\%$ des élèves appartiennent à l’un ou l’autre de ces deux groupes. » À quelle condition précise cette addition de pourcentages est-elle exacte ?',
      hints: [
        'Pour deux sous-populations emboîtées $A \\subset B \\subset E$, la relation fondamentale est $p_E(A) = p_E(B) \\times p_B(A)$, qui permet aussi de retrouver $p_B(A) = \\dfrac{p_E(A)}{p_E(B)}$ !',
        'On ne peut additionner deux proportions $p(U) + p(V)$ pour obtenir $p(U \\cup V)$ que si les deux ensembles $U$ et $V$ n’ont aucun élément en commun.'
      ],
      solution:
        '**1. Proportion et effectif des violonistes**\n\n' +
        'La sous-population des violonistes ($V$) est incluse dans celle des cordes ($C$), elle-même incluse dans l’ensemble des élèves du conservatoire ($E$). On a $p_E(C) = 0{,}40$ et $p_C(V) = 0{,}55$, donc :\n' +
        '$$\n' +
        'p_E(V) = p_E(C) \\times p_C(V) = 0{,}40 \\times 0{,}55 = 0{,}22 = 22\\,\\%.\n' +
        '$$\n' +
        'Cela représente $0{,}22 \\times 450 = 99$ élèves violonistes.\n\n' +
        '**2. Proportion de pianistes membres de l’orchestre dans le conservatoire**\n\n' +
        'Notons $P$ les pianistes et $O$ les membres de l’orchestre. On connaît l’effectif de $P \\cap O$, égal à $27$, sur l’effectif total $450$ :\n' +
        '$$\n' +
        'p_E(P \\cap O) = \\frac{27}{450} = \\frac{3}{50} = 0{,}06 = 6\\,\\%.\n' +
        '$$\n\n' +
        '**3. Proportion de membres de l’orchestre parmi les pianistes**\n\n' +
        'On cherche la proportion de $P \\cap O$ au sein de la sous-population $P$ ($p_P(P \\cap O)$).\n' +
        '- *Méthode par les proportions :* comme $p_E(P \\cap O) = p_E(P) \\times p_P(P \\cap O)$ avec $p_E(P) = 0{,}36$,\n' +
        '$$\n' +
        'p_P(P \\cap O) = \\frac{0{,}06}{0{,}36} = \\frac{6}{36} = \\frac{1}{6} \\approx 16{,}67\\,\\%.\n' +
        '$$\n' +
        '- *Vérification par les effectifs :* il y a $0{,}36 \\times 450 = 162$ pianistes, et $\\dfrac{27}{162} = \\dfrac{1}{6}$.\n\n' +
        '**4. Condition de validité de l’addition de pourcentages**\n\n' +
        'L’égalité $p_E(V \\cup (P \\cap O)) = p_E(V) + p_E(P \\cap O) = 22\\,\\% + 6\\,\\% = 28\\,\\%$ n’est exacte **que si les deux sous-populations sont disjointes**, c’est-à-dire si **aucun élève** ne pratique à la fois le violon et le piano à l’orchestre (sinon ces élèves seraient comptés deux fois).',
      agregNote:
        'Toujours identifier avec précision l’**ensemble de référence** derrière un pourcentage : « $6\\,\\%$ *des élèves du conservatoire* » et « $16{,}67\\,\\%$ *des pianistes* » désignent exactement les mêmes $27$ élèves ! Cette gymnastique prépare directement les probabilités conditionnelles de Première.'
    },
    {
      id: 'ex-2de-8-3',
      level: '2de',
      chapterId: '2de-8',
      title: 'TVA, remises successives, inflation et pouvoir d’achat',
      difficulty: 2,
      duration: '18 min',
      tags: ['Taux d’évolution', 'TVA', 'Taux réciproque'],
      statement:
        '1. Un ordinateur est vendu $900\\text{ €}$ TTC (toutes taxes comprises), sachant que la TVA au taux de $20\\,\\%$ s’ajoute au prix hors taxes (HT).\n' +
        'a) Calculer le prix HT exact de cet ordinateur. Expliquer en une phrase pourquoi retirer $20\\,\\%$ à $900\\text{ €}$ donne un résultat faux.\n' +
        'b) Une enseigne propose une promotion « TVA offerte », consistant à vendre l’article au prix HT. Quel est le véritable pourcentage de remise consenti sur le prix TTC (arrondi à $0{,}01\\,\\%$ près) ?\n\n' +
        '2. Pendant les soldes, un manteau subit une baisse de $30\\,\\%$, suivie d’une seconde démarque de $20\\,\\%$ sur le prix soldé.\n' +
        'a) Déterminer le taux de réduction global sur le prix initial.\n' +
        'b) Sachant que le prix final est de $140\\text{ €}$, retrouver le prix initial avant les soldes.\n\n' +
        '3. Sur deux années consécutives, les prix à la consommation augmentent de $6\\,\\%$ la première année puis de $4\\,\\%$ la seconde, tandis que le revenu d’un ménage reste constant. De quel pourcentage (arrondi à $0{,}01\\,\\%$ près) son pouvoir d’achat a-t-il diminué sur ces deux années ?',
      hints: [
        'Passer du prix HT au prix TTC revient à multiplier par $1{,}20$ ; revenir du TTC au HT revient donc à **diviser** par $1{,}20$ (coefficient multiplicateur réciproque $\\dfrac{1}{1{,}20}$).',
        'À revenu constant, le pouvoir d’achat (quantité de biens que l’on peut acheter) est inversement proportionnel au niveau des prix : son coefficient multiplicateur est $\\dfrac{1}{CM_{\\text{prix}}}$.'
      ],
      solution:
        '**1. Calculs de TVA et opération « TVA offerte »**\n\n' +
        'a) Appliquer une TVA de $20\\,\\%$ revient à multiplier le prix HT par $CM = 1 + 0{,}20 = 1{,}20$. Ainsi :\n' +
        '$$\n' +
        '\\text{Prix HT} = \\frac{\\text{Prix TTC}}{1{,}20} = \\frac{900}{1{,}20} = 750\\text{ €}.\n' +
        '$$\n' +
        'Retirer $20\\,\\%$ au prix TTC ($900 \\times 0{,}80 = 720\\text{ €}$) est faux car la TVA représente $20\\,\\%$ du prix HT ($750\\text{ €}$) et non $20\\,\\%$ du prix TTC ($900\\text{ €}$).\n\n' +
        'b) Vendre au prix HT revient à multiplier le prix TTC par le coefficient multiplicateur réciproque :\n' +
        '$$\n' +
        'CM\' = \\frac{1}{1{,}20} = \\frac{5}{6} \\approx 0{,}83333.\n' +
        '$$\n' +
        'Le taux de remise effectif vaut $t\' = CM\' - 1 = -\\dfrac{1}{6} \\approx -0{,}16667$, soit une **remise d’environ $16{,}67\\,\\%$** (et non $20\\,\\%$ !).\n\n' +
        '**2. Deux démarques successives**\n\n' +
        'a) Les coefficients multiplicateurs successifs sont $CM_1 = 1 - 0{,}30 = 0{,}70$ et $CM_2 = 1 - 0{,}20 = 0{,}80$. Le coefficient multiplicateur global vaut :\n' +
        '$$\n' +
        'CM = 0{,}70 \\times 0{,}80 = 0{,}56.\n' +
        '$$\n' +
        'Le taux global est $t = 0{,}56 - 1 = -0{,}44$, soit une **réduction globale de $44\\,\\%$** (et non $50\\,\\%$).\n\n' +
        'b) Si $P_0$ désigne le prix initial, on a $0{,}56\\, P_0 = 140$, d’où :\n' +
        '$$\n' +
        'P_0 = \\frac{140}{0{,}56} = 250\\text{ €}.\n' +
        '$$\n' +
        '*(Vérification : $250 \\times 0{,}7 = 175\\text{ €}$, puis $175 \\times 0{,}8 = 140\\text{ €}$.)*\n\n' +
        '**3. Inflation et perte de pouvoir d’achat**\n\n' +
        'Le coefficient multiplicateur global des prix sur deux ans vaut :\n' +
        '$$\n' +
        'CM_{\\text{prix}} = 1{,}06 \\times 1{,}04 = 1{,}1024 \\qquad (\\text{soit } +10{,}24\\,\\%).\n' +
        '$$\n' +
        'À revenu inchangé, la quantité de biens achetables est divisée par $1{,}1024$, donc le coefficient multiplicateur du pouvoir d’achat est :\n' +
        '$$\n' +
        'CM_{\\text{PA}} = \\frac{1}{1{,}1024} \\approx 0{,}90711.\n' +
        '$$\n' +
        'On obtient $t_{\\text{PA}} = CM_{\\text{PA}} - 1 \\approx -0{,}09289$, soit une **baisse du pouvoir d’achat d’environ $9{,}29\\,\\%$**.',
      agregNote:
        'En économie comme en mathématiques, toute question sur la TVA, les soldes ou l’inflation se règle sans jamais tomber dans les pièges additifs grâce à un unique réflexe : **tout traduire en coefficients multiplicateurs** !'
    },
    {
      id: 'ex-2de-8-4',
      level: '2de',
      chapterId: '2de-8',
      title: 'Indices en base 100, changement de base et taux annuel moyen',
      difficulty: 3,
      duration: '22 min',
      tags: ['Indices base 100', 'Taux moyen annuel', 'Information chiffrée'],
      statement:
        'Le tableau ci-dessous donne l’indice du prix moyen du kilowattheure (kWh) d’électricité en **base $100$ en $2020$**, sachant que le prix unitaire en $2020$ était de $0{,}160\\text{ €}$ :\n\n' +
        '| Année | $2020$ | $2021$ | $2022$ | $2023$ | $2024$ |\n' +
        '| --- | --- | --- | --- | --- | --- |\n' +
        '| Indice $I$ (base $100$ en $2020$) | $100$ | $105$ | $115{,}5$ | $138{,}6$ | $144$ |\n\n' +
        '1. Déduire directement du tableau le taux d’évolution global du prix entre $2020$ et $2024$, puis calculer le prix exact du kWh en $2024$.\n\n' +
        '2. Calculer les taux d’évolution annuels exacts entre $2021$ et $2022$, puis entre $2022$ et $2023$. Pourquoi ne peut-on pas simplement soustraire les deux indices ($115{,}5 - 105 = 10{,}5$) pour obtenir le pourcentage d’augmentation entre $2021$ et $2022$ ?\n\n' +
        '3. On souhaite exprimer cette même série en **base $100$ en $2022$** (on note $J$ les nouveaux indices). Calculer $J_{2023}$ (valeur exacte) et $J_{2020}$ (arrondi au dixième).\n\n' +
        '4. **Taux d’évolution moyen annuel :** déterminer le taux d’évolution annuel constant $t_m$ (arrondi à $0{,}01\\,\\%$ près) qui, appliqué chaque année pendant les $4$ années de $2020$ à $2024$, ferait exactement passer l’indice de $100$ à $144$.',
      hints: [
        'Pour passer d’une année quelconque $A$ à une année $B$, le coefficient multiplicateur est le **quotient** des indices : $CM = \\dfrac{I_B}{I_A}$.',
        'Pour la question 4, résoudre $(1 + t_m)^4 = 1{,}44$ en remarquant que $1{,}44 = 1{,}2^2$, ce qui ramène le calcul à une simple racine carrée !'
      ],
      solution:
        '**1. Évolution globale $2020 \\to 2024$ et prix en $2024$**\n\n' +
        'En base $100$ en $2020$, l’indice $I_{2024} = 144$ signifie que $CM_{2020 \\to 2024} = \\dfrac{144}{100} = 1{,}44$, soit une **hausse globale de $+44\\,\\%$**.\n' +
        'Le prix exact du kWh en $2024$ vaut donc :\n' +
        '$$\n' +
        'P_{2024} = 0{,}160 \\times 1{,}44 = 0{,}2304\\text{ €}.\n' +
        '$$\n\n' +
        '**2. Taux d’évolution annuels intermédiaires**\n\n' +
        'Les indices étant proportionnels aux prix réels, le coefficient multiplicateur entre deux années est le rapport de leurs indices :\n' +
        '- De $2021$ à $2022$ : $CM = \\dfrac{115{,}5}{105} = 1{,}10$, soit une **hausse de $+10\\,\\%$**.\n' +
        '- De $2022$ à $2023$ : $CM = \\dfrac{138{,}6}{115{,}5} = 1{,}20$, soit une **hausse de $+20\\,\\%$**.\n\n' +
        'La différence $115{,}5 - 105 = 10{,}5$ représente une hausse de $10{,}5$ *points d’indice* (rapportée à l’année $2020$, pas à $2021$) : pour mesurer un taux d’évolution relatif à $2021$, il faut diviser par l’indice de départ $I_{2021} = 105$ (et $\\dfrac{10{,}5}{105} = 0{,}10 = 10\\,\\%$). \n\n' +
        '**3. Changement de base (base $100$ en $2022$)**\n\n' +
        'Par proportionnalité, $J_{\\text{année}} = \\dfrac{I_{\\text{année}}}{I_{2022}} \\times 100$ :\n' +
        '- **$J_{2023} = \\dfrac{138{,}6}{115{,}5} \\times 100 = 1{,}20 \\times 100 = 120$** (en cohérence avec la hausse de $+20\\,\\%$ trouvée à la question 2 !).\n' +
        '- **$J_{2020} = \\dfrac{100}{115{,}5} \\times 100 \\approx 86{,}6$**.\n\n' +
        '**4. Taux d’évolution moyen annuel $t_m$ sur $4$ ans**\n\n' +
        'Si le prix est multiplié chaque année par $c = 1 + t_m > 0$, alors en $4$ ans il est multiplié par $c^4$. On cherche donc $c > 0$ tel que :\n' +
        '$$\n' +
        'c^4 = 1{,}44 = 1{,}2^2.\n' +
        '$$\n' +
        'Comme $c > 0$, on a $c^2 > 0$, donc en prenant une première racine carrée : $c^2 = 1{,}2$, puis une seconde :\n' +
        '$$\n' +
        'c = \\sqrt{1{,}2} \\approx 1{,}09545.\n' +
        '$$\n' +
        'D’où $t_m = c - 1 \\approx 0{,}09545$, soit un **taux d’évolution moyen annuel d’environ $+9{,}54\\,\\%$** (strictement inférieur à la moyenne naïve $\\dfrac{44\\,\\%}{4} = 11\\,\\%$, à cause de l’effet cumulatif des hausses composées !).',
      agregNote:
        'Retenez bien que la moyenne de taux successifs n’est pas la moyenne arithmétique, mais la **moyenne géométrique** des coefficients multiplicateurs : $1 + t_m = (CM_{\\text{global}})^{1/n}$. Pour $n = 4$, il suffit d’extraire deux fois la racine carrée !'
    },

    // -------------------------------------------------------------------------
    // 2de-9 : Statistiques descriptives et échantillonnage
    // -------------------------------------------------------------------------
    {
      id: 'ex-2de-9-2',
      level: '2de',
      chapterId: '2de-9',
      title: 'Quartiles, écart interquartile, valeur aberrante et fluctuation à $1/\\sqrt{n}$',
      difficulty: 2,
      duration: '20 min',
      tags: ['Quartiles', 'Écart interquartile', 'Fluctuation d’échantillonnage'],
      statement:
        '**Partie A — Comparaison de deux serveurs informatiques**\n\n' +
        'On a mesuré $11$ fois le temps de réponse (en secondes) de deux serveurs A et B. Les valeurs classées par ordre croissant sont :\n' +
        '- **Serveur A :** $1{,}1 \\;;\\; 1{,}2 \\;;\\; 1{,}2 \\;;\\; 1{,}3 \\;;\\; 1{,}4 \\;;\\; 1{,}4 \\;;\\; 1{,}5 \\;;\\; 1{,}5 \\;;\\; 1{,}6 \\;;\\; 1{,}6 \\;;\\; 9{,}2$\n' +
        '- **Serveur B :** $1{,}0 \\;;\\; 1{,}1 \\;;\\; 1{,}3 \\;;\\; 1{,}5 \\;;\\; 1{,}8 \\;;\\; 1{,}9 \\;;\\; 2{,}1 \\;;\\; 2{,}3 \\;;\\; 2{,}5 \\;;\\; 2{,}7 \\;;\\; 2{,}7$\n\n' +
        '1. Calculer la moyenne de chaque série (arrondir au centième si besoin).\n' +
        '2. Déterminer pour chaque serveur la médiane $\\text{Me}$, le premier quartile $Q_1$, le troisième quartile $Q_3$ et l’écart interquartile $Q_3 - Q_1$.\n' +
        '3. Comparer les deux serveurs : pourquoi la moyenne donne-t-elle ici un verdict opposé au couple (médiane, écart interquartile) ?\n\n' +
        '**Partie B — Contrôle qualité et taille d’échantillon**\n\n' +
        'Un fabricant annonce qu’au plus $p = 5\\,\\%$ ($0{,}05$) de ses composants électroniques sont défectueux.\n' +
        '4. On prélève au hasard un échantillon de $n = 2\\,500$ composants et on dénombre $165$ composants défectueux. Calculer la fréquence observée $f$, déterminer l’intervalle de fluctuation $\\left[p - \\dfrac{1}{\\sqrt{n}}\\,;\\, p + \\dfrac{1}{\\sqrt{n}}\\right]$ et conclure quant à l’annonce du fabricant.\n' +
        '5. Quelle taille minimale d’échantillon $n$ faudrait-il prélever pour que la demi-largeur $\\dfrac{1}{\\sqrt{n}}$ de cet intervalle soit inférieure ou égale à $0{,}01$ ($1\\,\\%$) ?',
      hints: [
        'Pour une série ordonnée d’effectif $N = 11$ : $0{,}25 \\times 11 = 2{,}75$ donc $Q_1$ est la $3^{\\text{e}}$ valeur ; $\\text{Me}$ est la $6^{\\text{e}}$ valeur ; $0{,}75 \\times 11 = 8{,}25$ donc $Q_3$ est la $9^{\\text{e}}$ valeur !',
        'Pour la question 5, résoudre l’inéquation $\\dfrac{1}{\\sqrt{n}} \\le 0{,}01$ en passant à l’inverse (attention au sens de l’inégalité !), puis en élevant au carré.'
      ],
      solution:
        '**Partie A — Serveurs A et B**\n\n' +
        '**1. Moyennes**\n' +
        '- Serveur A : somme $= 1{,}1 + 1{,}2 + 1{,}2 + 1{,}3 + 1{,}4 + 1{,}4 + 1{,}5 + 1{,}5 + 1{,}6 + 1{,}6 + 9{,}2 = 23{,}0$, d’où **$\\bar{x}_A = \\dfrac{23{,}0}{11} \\approx 2{,}09\\text{ s}$**.\n' +
        '- Serveur B : somme $= 1{,}0 + 1{,}1 + 1{,}3 + 1{,}5 + 1{,}8 + 1{,}9 + 2{,}1 + 2{,}3 + 2{,}5 + 2{,}7 + 2{,}7 = 20{,}9$, d’où **$\\bar{x}_B = \\dfrac{20{,}9}{11} = 1{,}90\\text{ s}$**.\n\n' +
        '**2. Médianes, quartiles et écarts interquartiles ($N = 11$)**\n' +
        'Comme $\\dfrac{11}{4} = 2{,}75$, $Q_1$ est la $3^{\\text{e}}$ valeur ; $\\text{Me}$ est la $\\dfrac{11 + 1}{2} = 6^{\\text{e}}$ valeur ; et $\\dfrac{3 \\times 11}{4} = 8{,}25$, donc $Q_3$ est la $9^{\\text{e}}$ valeur :\n\n' +
        '| Indicateur | $Q_1$ ($3^{\\text{e}}$ val.) | $\\text{Me}$ ($6^{\\text{e}}$ val.) | $Q_3$ ($9^{\\text{e}}$ val.) | Écart interquartile $Q_3 - Q_1$ |\n' +
        '| --- | --- | --- | --- | --- |\n' +
        '| Serveur A | $1{,}2\\text{ s}$ | $1{,}4\\text{ s}$ | $1{,}6\\text{ s}$ | $0{,}4\\text{ s}$ |\n' +
        '| Serveur B | $1{,}3\\text{ s}$ | $1{,}9\\text{ s}$ | $2{,}5\\text{ s}$ | $1{,}2\\text{ s}$ |\n\n' +
        '**3. Analyse critique**\n' +
        'En moyenne, le serveur B ($1{,}90\\text{ s}$) paraît plus rapide que le serveur A ($2{,}09\\text{ s}$). Pourtant, la médiane de A ($1{,}4\\text{ s}$) est nettement inférieure à celle de B ($1{,}9\\text{ s}$), et son écart interquartile ($0{,}4\\text{ s}$) est **trois fois plus faible** que celui de B ($1{,}2\\text{ s}$) : en régime normal, le serveur A est beaucoup plus rapide et régulier.\n' +
        'Cette contradiction provient de l’unique **valeur aberrante** ($9{,}2\\text{ s}$) sur le serveur A : la moyenne y est très sensible, tandis que le couple (médiane, écart interquartile) y est **robuste**.\n\n' +
        '**Partie B — Échantillonnage**\n\n' +
        '**4. Test sur $n = 2\\,500$ composants**\n' +
        '- Fréquence observée : $f = \\dfrac{165}{2\\,500} = 0{,}066$ ($6{,}6\\,\\%$).\n' +
        '- Demi-largeur : $\\dfrac{1}{\\sqrt{2\\,500}} = \\dfrac{1}{50} = 0{,}02$.\n' +
        '- Intervalle de fluctuation (pour $p = 0{,}05$) :\n' +
        '$$\n' +
        '[0{,}05 - 0{,}02\\,;\\, 0{,}05 + 0{,}02] = [0{,}03\\,;\\, 0{,}07].\n' +
        '$$\n' +
        'Comme $f = 0{,}066 \\in [0{,}03\\,;\\, 0{,}07]$, l’écart observé reste compatible avec la fluctuation d’échantillonnage : on ne remet pas en cause l’annonce du fabricant à ce seuil.\n\n' +
        '**5. Taille d’échantillon minimale pour une précision de $0{,}01$**\n' +
        'Pour $n \\ge 1$, $\\sqrt{n} > 0$, donc :\n' +
        '$$\n' +
        '\\frac{1}{\\sqrt{n}} \\le 0{,}01 \\iff \\sqrt{n} \\ge \\frac{1}{0{,}01} = 100 \\iff n \\ge 100^2 = 10\\,000.\n' +
        '$$\n' +
        'Il faut prélever au moins **$10\\,000$ composants** : diviser la marge d’erreur par $2$ (de $0{,}02$ à $0{,}01$) impose de **multiplier la taille de l’échantillon par $4$** !',
      agregNote:
        'Retenez cette loi d’échelle fondamentale de la statistique (que vous redémontrerez en Terminale via l’inégalité de Bienaymé-Tchebychev) : la précision progresse en $1/\\sqrt{n}$, donc gagner un facteur $10$ en précision coûte un facteur $100$ en taille d’échantillon !'
    },
    {
      id: 'ex-2de-9-3',
      level: '2de',
      chapterId: '2de-9',
      title: 'Moyenne, variance, écart-type et effet d’une transformation affine $y_i = ax_i + b$',
      difficulty: 3,
      duration: '22 min',
      tags: ['Variance', 'Écart-type', 'Transformation affine'],
      statement:
        'Les $10$ notes brutes (sur $20$) obtenues par un groupe d’élèves à un devoir de mathématiques sont :\n' +
        '$$\n' +
        '4 \\;;\\; 8 \\;;\\; 8 \\;;\\; 9 \\;;\\; 10 \\;;\\; 10 \\;;\\; 11 \\;;\\; 12 \\;;\\; 12 \\;;\\; 16.\n' +
        '$$\n\n' +
        '1. Calculer la moyenne $\\bar{x}$, la variance $V_x$ et l’écart-type exact $\\sigma_x$ de cette série.\n\n' +
        '2. **Propriété générale (démonstration) :** on considère une série quelconque $(x_1, x_2, \\dots, x_N)$ de moyenne $\\bar{x}$, de variance $V_x$ et d’écart-type $\\sigma_x$, et deux réels $a$ et $b$. On pose $y_i = ax_i + b$ pour tout $i \\in \\{1, \\dots, N\\}$.\n' +
        'Démontrer que :\n' +
        '$$\n' +
        '\\bar{y} = a\\bar{x} + b, \\qquad V_y = a^2 V_x, \\qquad \\sigma_y = |a|\\,\\sigma_x.\n' +
        '$$\n\n' +
        '3. Pour harmoniser les notes de la question 1, le professeur applique une transformation affine $y_i = ax_i + b$ (avec $a > 0$) de sorte que la nouvelle moyenne soit $\\bar{y} = 12$ et le nouvel écart-type soit $\\sigma_y = 2{,}4$.\n' +
        'Déterminer les coefficients $a$ et $b$, puis calculer la nouvelle note minimale et la nouvelle note maximale du groupe.\n\n' +
        '4. Si le professeur avait simplement ajouté $+2$ points à chaque élève ($z_i = x_i + 2$), quelles auraient été la nouvelle moyenne et le nouvel écart-type ?',
      hints: [
        'Pour la question 2, écrire d’abord $y_i - \\bar{y} = (ax_i + b) - (a\\bar{x} + b) = a(x_i - \\bar{x})$ : la constante $b$ disparaît immédiatement dans le calcul de la variance !',
        'Attention en prenant la racine carrée de $V_y = a^2 V_x$ : pour tout réel $a$, $\\sqrt{a^2} = |a|$ (et non $a$ si $a < 0$ !).'
      ],
      solution:
        '**1. Moyenne, variance et écart-type de la série brute**\n\n' +
        '- **Moyenne ($N = 10$) :**\n' +
        '$$\n' +
        '\\bar{x} = \\frac{4 + 8 + 8 + 9 + 10 + 10 + 11 + 12 + 12 + 16}{10} = \\frac{100}{10} = 10.\n' +
        '$$\n' +
        '- **Variance :** calculons les carrés des écarts $(x_i - 10)^2$ :\n' +
        '$$\n' +
        '(-6)^2 + (-2)^2 + (-2)^2 + (-1)^2 + 0^2 + 0^2 + 1^2 + 2^2 + 2^2 + 6^2 = 36 + 4 + 4 + 1 + 0 + 0 + 1 + 4 + 4 + 36 = 90.\n' +
        '$$\n' +
        'D’où :\n' +
        '$$\n' +
        'V_x = \\frac{90}{10} = 9 \\qquad \\text{et} \\qquad \\sigma_x = \\sqrt{9} = 3.\n' +
        '$$\n\n' +
        '**2. Démonstration pour $y_i = ax_i + b$**\n\n' +
        '- **Linéarité de la moyenne :**\n' +
        '$$\n' +
        '\\bar{y} = \\frac{1}{N}\\sum_{i=1}^{N} (ax_i + b) = a \\left(\\frac{1}{N}\\sum_{i=1}^{N} x_i\\right) + \\frac{1}{N}(Nb) = a\\bar{x} + b.\n' +
        '$$\n' +
        '- **Variance :** pour tout $i$, $y_i - \\bar{y} = (ax_i + b) - (a\\bar{x} + b) = a(x_i - \\bar{x})$, donc $(y_i - \\bar{y})^2 = a^2(x_i - \\bar{x})^2$. Ainsi :\n' +
        '$$\n' +
        'V_y = \\frac{1}{N}\\sum_{i=1}^{N} a^2(x_i - \\bar{x})^2 = a^2 \\left(\\frac{1}{N}\\sum_{i=1}^{N} (x_i - \\bar{x})^2\\right) = a^2 V_x.\n' +
        '$$\n' +
        '- **Écart-type :** en prenant la racine carrée (et puisque $\\sqrt{a^2} = |a|$) :\n' +
        '$$\n' +
        '\\sigma_y = \\sqrt{V_y} = \\sqrt{a^2 V_x} = |a|\\sqrt{V_x} = |a|\\,\\sigma_x.\n' +
        '$$\n\n' +
        '**3. Harmonisation des notes**\n\n' +
        'Puisque $a > 0$, la condition sur l’écart-type donne :\n' +
        '$$\n' +
        'a\\,\\sigma_x = 2{,}4 \\iff 3a = 2{,}4 \\iff a = 0{,}8.\n' +
        '$$\n' +
        'La condition sur la moyenne donne ensuite :\n' +
        '$$\n' +
        '0{,}8\\bar{x} + b = 12 \\iff 0{,}8 \\times 10 + b = 12 \\iff 8 + b = 12 \\iff b = 4.\n' +
        '$$\n' +
        'La transformation est **$y_i = 0{,}8 x_i + 4$** (fonction strictement croissante, qui préserve l’ordre des copies) :\n' +
        '- Nouvelle note minimale : $0{,}8 \\times 4 + 4 = 7{,}2$ ;\n' +
        '- Nouvelle note maximale : $0{,}8 \\times 16 + 4 = 16{,}8$.\n\n' +
        '**4. Translation pure $z_i = x_i + 2$**\n\n' +
        'Ici $a = 1$ et $b = 2$ : la nouvelle moyenne vaut $\\bar{z} = 10 + 2 = 12$, mais le nouvel écart-type vaut $\\sigma_z = |1| \\times 3 = 3$ (**inchangé**, car ajouter une constante décale l’ensemble des notes sans modifier leur dispersion).',
      agregNote:
        'Cette propriété fondamentale $V(aX + b) = a^2 V(X)$ et $\\sigma(aX + b) = |a|\\sigma(X)$ se retrouve à l’identique en Première Spécialité pour les variables aléatoires ! Elle est notamment utilisée dans tous les concours nationaux pour normaliser les notes de jurys différents.'
    },

    // -------------------------------------------------------------------------
    // 2de-10 : Probabilités sur un univers fini
    // -------------------------------------------------------------------------
    {
      id: 'ex-2de-10-2',
      level: '2de',
      chapterId: '2de-10',
      title: 'Loi de probabilité d’un dé truqué et somme de deux dés équilibrés',
      difficulty: 1,
      duration: '15 min',
      tags: ['Probabilités', 'Loi de probabilité', 'Équiprobabilité'],
      statement:
        '**Partie 1 — Dé pipé**\n\n' +
        'Un dé cubique truqué (faces numérotées de $1$ à $6$) possède la loi de probabilité suivante :\n\n' +
        '| Issue $i$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |\n' +
        '| --- | --- | --- | --- | --- | --- | --- |\n' +
        '| $P(\\{i\\})$ | $0{,}12$ | $0{,}12$ | $0{,}12$ | $0{,}18$ | $0{,}18$ | $p$ |\n\n' +
        '1. Déterminer la valeur exacte de $p$, puis calculer la probabilité d’obtenir un nombre pair et celle d’obtenir un multiple de $3$.\n\n' +
        '**Partie 2 — Lancer de deux dés équilibrés**\n\n' +
        'On lance simultanément deux dés cubiques parfaitement équilibrés (l’un rouge, l’un bleu) et on note $S$ la somme des deux numéros obtenus.\n' +
        '2. Expliquer pourquoi l’univers d’équiprobabilité est constitué de $36$ couples ordonnés $(i, j)$ et non des $11$ sommes possibles ($2$ à $12$).\n' +
        '3. Calculer les probabilités exactes (en fractions irréductibles) des événements :\n' +
        '- $A$ : « la somme $S$ vaut $7$ » ;\n' +
        '- $B$ : « la somme $S$ est supérieure ou égale à $10$ » ;\n' +
        '- $C$ : « les deux dés affichent le même numéro (double) ».\n' +
        '4. Décrire l’événement $B \\cap C$, calculer $P(B \\cap C)$, puis en déduire $P(B \\cup C)$.',
      hints: [
        'Pour toute loi de probabilité sur un univers fini, la somme des probabilités de toutes les issues élémentaires vaut exactement $1$.',
        'Pour deux dés, dresser mentalement (ou sur brouillon) le tableau $6 \\times 6$ des couples $(i, j)$ : par exemple, les couples de somme $\\ge 10$ sont $(4,6), (5,5), (6,4), (5,6), (6,5), (6,6)$.'
      ],
      solution:
        '**Partie 1 — Loi de probabilité du dé truqué**\n\n' +
        '1. La somme des probabilités des $6$ issues élémentaires doit valoir $1$ :\n' +
        '$$\n' +
        '3 \\times 0{,}12 + 2 \\times 0{,}18 + p = 1 \\iff 0{,}36 + 0{,}36 + p = 1 \\iff 0{,}72 + p = 1 \\iff p = 0{,}28.\n' +
        '$$\n' +
        '- Probabilité d’obtenir un nombre pair ($\\{2, 4, 6\\}$) : $0{,}12 + 0{,}18 + 0{,}28 = 0{,}58$.\n' +
        '- Probabilité d’obtenir un multiple de $3$ ($\\{3, 6\\}$) : $0{,}12 + 0{,}28 = 0{,}40$.\n\n' +
        '**Partie 2 — Deux dés équilibrés**\n\n' +
        '2. Les $11$ sommes possibles ne sont pas équiprobables : il n’y a qu’une seule façon d’obtenir $2$ (le couple $(1, 1)$) mais six façons d’obtenir $7$. En distinguant les deux dés (couple ordonné $(i, j) \\in \\{1, \\dots, 6\\}^2$), les $6 \\times 6 = 36$ couples sont bien **équiprobables**, chacun de probabilité $\\dfrac{1}{36}$.\n\n' +
        '3. Comptons les issues favorables dans cet univers de $36$ couples :\n' +
        '- $A = \\{(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)\\}$ comporte $6$ issues : **$P(A) = \\dfrac{6}{36} = \\dfrac{1}{6}$**.\n' +
        '- $B = \\{(4,6), (5,5), (6,4), (5,6), (6,5), (6,6)\\}$ comporte $6$ issues : **$P(B) = \\dfrac{6}{36} = \\dfrac{1}{6}$**.\n' +
        '- $C = \\{(1,1), (2,2), (3,3), (4,4), (5,5), (6,6)\\}$ comporte $6$ issues : **$P(C) = \\dfrac{6}{36} = \\dfrac{1}{6}$**.\n\n' +
        '4. L’événement $B \\cap C$ signifie : « obtenir un double dont la somme vaut au moins $10$ ». Seuls les couples $(5, 5)$ et $(6, 6)$ conviennent, donc :\n' +
        '$$\n' +
        'P(B \\cap C) = \\frac{2}{36} = \\frac{1}{18}.\n' +
        '$$\n' +
        'Par la formule de la réunion :\n' +
        '$$\n' +
        'P(B \\cup C) = P(B) + P(C) - P(B \\cap C) = \\frac{6}{36} + \\frac{6}{36} - \\frac{2}{36} = \\frac{10}{36} = \\frac{5}{18}.\n' +
        '$$',
      agregNote:
        'Un grand classique de modélisation : même si les deux dés étaient physiquement identiques, il faut **toujours les distinguer par la pensée** (dé n°1 et dé n°2) afin de travailler dans un univers équiprobable de $36$ issues. Sans cela, on confondrait $(5, 6)$ et $(6, 5)$ en leur attribuant le même poids qu’au double $(6, 6)$ !'
    },
    {
      id: 'ex-2de-10-3',
      level: '2de',
      chapterId: '2de-10',
      title: 'Arbre de dénombrement à deux étapes : tirages sans remise et avec remise',
      difficulty: 2,
      duration: '18 min',
      tags: ['Arbre de dénombrement', 'Tirage sans remise', 'Formule de l’union'],
      statement:
        'Une urne opaque contient $5$ jetons indiscernables au toucher : $3$ jetons rouges notés $R_1, R_2, R_3$ et $2$ jetons bleus notés $B_1, B_2$.\n\n' +
        '**1. Tirages successifs sans remise**\n' +
        'On tire successivement et au hasard deux jetons **sans remettre** le premier jeton dans l’urne.\n' +
        'a) Décrire la structure de l’arbre de dénombrement et justifier que l’expérience comporte $20$ issues équiprobables.\n' +
        'b) Calculer les probabilités exactes des événements :\n' +
        '- $E$ : « les deux jetons tirés sont de la même couleur » ;\n' +
        '- $F$ : « le premier jeton tiré est rouge ».\n' +
        'c) Décrire par une phrase l’événement $E \\cap F$, calculer $P(E \\cap F)$, puis en déduire $P(E \\cup F)$.\n\n' +
        '**2. Comparaison avec des tirages successifs avec remise**\n' +
        'On remet désormais le premier jeton dans l’urne avant d’effectuer le second tirage.\n' +
        'Recalculer la probabilité $P\'(E)$ d’obtenir deux jetons de la même couleur, et expliquer intuitivement pourquoi $P\'(E) > P(E)$.',
      hints: [
        'Pour modéliser une situation d’équiprobabilité, distinguer individuellement les $5$ jetons ($R_1, R_2, R_3, B_1, B_2$) : sans remise, chaque premier choix laisse $4$ choix possibles pour le second tirage.',
        'Pour $E$, décomposer en deux cas incompatibles : « deux jetons rouges » ($3 \\times 2$ issues sans remise) ou « deux jetons bleus » ($2 \\times 1$ issues sans remise).'
      ],
      solution:
        '**1. Tirages successifs sans remise**\n\n' +
        'a) L’arbre de dénombrement comporte $5$ branches au premier niveau (un choix parmi $R_1, R_2, R_3, B_1, B_2$), puis, le premier jeton n’étant pas remis, $4$ branches au second niveau à partir de chacun des $5$ nœuds. L’univers comporte donc :\n' +
        '$$\n' +
        '5 \\times 4 = 20 \\text{ issues équiprobables}.\n' +
        '$$\n\n' +
        'b) Dénombrons les issues favorables :\n' +
        '- **Événement $E$** (« même couleur ») : soit deux rouges ($3 \\times 2 = 6$ issues ordonnées), soit deux bleus ($2 \\times 1 = 2$ issues ordonnées), soit $6 + 2 = 8$ issues favorables :\n' +
        '$$\n' +
        'P(E) = \\frac{8}{20} = \\frac{2}{5} = 0{,}4.\n' +
        '$$\n' +
        '- **Événement $F$** (« premier jeton rouge ») : $3$ choix pour le premier jeton rouge, puis $4$ choix quelconques pour le second, soit $3 \\times 4 = 12$ issues favorables :\n' +
        '$$\n' +
        'P(F) = \\frac{12}{20} = \\frac{3}{5} = 0{,}6.\n' +
        '$$\n\n' +
        'c) L’événement $E \\cap F$ signifie : « les deux jetons sont de la même couleur **et** le premier est rouge », c’est-à-dire tout simplement **« les deux jetons tirés sont rouges »**.\n' +
        'Il comporte $3 \\times 2 = 6$ issues favorables, d’où :\n' +
        '$$\n' +
        'P(E \\cap F) = \\frac{6}{20} = \\frac{3}{10} = 0{,}3.\n' +
        '$$\n' +
        'Par la formule de la réunion :\n' +
        '$$\n' +
        'P(E \\cup F) = P(E) + P(F) - P(E \\cap F) = 0{,}4 + 0{,}6 - 0{,}3 = 0{,}7.\n' +
        '$$\n' +
        '*(Vérification : $\\overline{E \\cup F}$ signifie « premier bleu et deuxième rouge », soit $2 \\times 3 = 6$ issues, de probabilité $0{,}3 = 1 - 0{,}7$.)*\n\n' +
        '**2. Tirages successifs avec remise**\n\n' +
        'Avec remise, l’arbre comporte $5$ branches au premier niveau puis encore $5$ branches au second, soit $5 \\times 5 = 25$ issues équiprobables.\n' +
        'Les issues de même couleur sont : $3 \\times 3 = 9$ paires rouges et $2 \\times 2 = 4$ paires bleues, soit $13$ issues favorables :\n' +
        '$$\n' +
        'P\'(E) = \\frac{13}{25} = 0{,}52 > 0{,}40 = P(E).\n' +
        '$$\n' +
        '*Interprétation :* sans remise, tirer un jeton d’une couleur appauvrit l’urne en cette couleur, ce qui diminue les chances de la tirer à nouveau au second tour !',
      agregNote:
        'Toujours penser au contrôle rapide par l’événement contraire : ici $P(\\overline{E \\cup F}) = 0{,}3$ confirme instantanément $P(E \\cup F) = 0{,}7$. Notez aussi que $P(F) = \\frac{3}{5}$ est identique à la probabilité de tirer un rouge en un seul tirage, et ce résultat resterait encore $\\frac{3}{5}$ pour le *second* jeton !'
    },
    {
      id: 'ex-2de-10-4',
      level: '2de',
      chapterId: '2de-10',
      title: 'Événement contraire et paradoxe des anniversaires simplifié (Défi Majorant)',
      difficulty: 4,
      duration: '25 min',
      tags: ['Événement contraire', 'Dénombrement', 'Paradoxe', 'Défi Majorant'],
      statement:
        'On suppose que les naissances sont réparties de manière équiprobable et indépendante sur les **$12$ mois** de l’année.\n' +
        'On réunit un groupe de $n$ personnes choisies au hasard ($n \\ge 2$) et on note $A_n$ l’événement : **« au moins deux personnes du groupe sont nées le même mois »**.\n\n' +
        '1. Énoncer précisément par une phrase l’événement contraire $\\overline{A_n}$.\n\n' +
        '2. Pour $n = 2$ personnes, calculer $P(\\overline{A_2})$, puis en déduire $P(A_2)$.\n\n' +
        '3. Pour $n = 4$ personnes, justifier que l’univers comporte $12^4 = 20\\,736$ quadruplets équiprobables de mois de naissance, et que l’événement $\\overline{A_4}$ comporte $12 \\times 11 \\times 10 \\times 9 = 11\\,880$ issues favorables.\n' +
        'En déduire la valeur exacte (en fraction irréductible) puis le pourcentage arrondi au dixième de $P(A_4)$.\n\n' +
        '4. En adaptant le raisonnement pour $n = 5$ personnes, démontrer que dès **$5$ personnes seulement**, il devient plus probable que deux personnes partagent le même mois de naissance plutôt que d’avoir toutes des mois distincts ($P(A_5) > 0{,}5$).\n\n' +
        '5. Que vaut exactement $P(A_{13})$ ? Justifier sans aucun calcul.',
      hints: [
        'Le contraire de « au moins deux personnes ont le même mois » n’est pas « aucune n’est née en janvier », mais « **toutes** les personnes sont nées dans des mois **deux à deux distincts** » !',
        'Pour construire un $n$-uplet de mois tous distincts : $12$ choix pour la $1^{\\text{re}}$ personne, $11$ choix pour la $2^{\\text{e}}$, $10$ pour la $3^{\\text{e}}$, etc. On simplifiera $\\dfrac{11\\,880}{20\\,736}$ en divisant par $216 = 6^3$ (ou par simplifications successives) !'
      ],
      solution:
        '**1. Événement contraire $\\overline{A_n}$**\n\n' +
        '$\\overline{A_n}$ est l’événement : **« les $n$ personnes du groupe sont toutes nées dans des mois deux à deux distincts »**.\n\n' +
        '**2. Cas $n = 2$ personnes**\n\n' +
        'L’univers comporte $12^2 = 144$ couples équiprobables. Pour que les deux mois soient distincts, la première personne a $12$ mois possibles et la seconde $11$ mois restants, soit $12 \\times 11 = 132$ issues favorables :\n' +
        '$$\n' +
        'P(\\overline{A_2}) = \\frac{12 \\times 11}{12^2} = \\frac{11}{12} \\implies P(A_2) = 1 - \\frac{11}{12} = \\frac{1}{12} \\approx 8{,}3\\,\\%.\n' +
        '$$\n\n' +
        '**3. Cas $n = 4$ personnes**\n\n' +
        'Chaque personne pouvant naître dans l’un des $12$ mois indépendamment des autres, l’univers compte $12 \\times 12 \\times 12 \\times 12 = 12^4 = 20\\,736$ quadruplets équiprobables.\n' +
        'Pour réaliser $\\overline{A_4}$ (mois tous distincts) : $12$ choix pour la $1^{\\text{re}}$ personne, $11$ choix pour la $2^{\\text{e}}$, $10$ pour la $3^{\\text{e}}$ et $9$ pour la $4^{\\text{e}}$, soit $12 \\times 11 \\times 10 \\times 9 = 11\\,880$ issues favorables.\n' +
        'Simplifions le quotient avant même de multiplier :\n' +
        '$$\n' +
        'P(\\overline{A_4}) = \\frac{12}{12} \\times \\frac{11}{12} \\times \\frac{10}{12} \\times \\frac{9}{12} = 1 \\times \\frac{11}{12} \\times \\frac{5}{6} \\times \\frac{3}{4} = \\frac{55}{96} \\approx 0{,}5729.\n' +
        '$$\n' +
        'Par passage à l’événement contraire :\n' +
        '$$\n' +
        'P(A_4) = 1 - P(\\overline{A_4}) = 1 - \\frac{55}{96} = \\frac{41}{96} \\approx 42{,}7\\,\\%.\n' +
        '$$\n\n' +
        '**4. Cas $n = 5$ personnes : dépassement du seuil de $50\\,\\%$**\n\n' +
        'Pour $5$ personnes, la $5^{\\text{e}}$ personne ne dispose plus que de $8$ mois libres sur $12$ :\n' +
        '$$\n' +
        'P(\\overline{A_5}) = P(\\overline{A_4}) \\times \\frac{8}{12} = \\frac{55}{96} \\times \\frac{2}{3} = \\frac{55}{144} \\approx 0{,}3819.\n' +
        '$$\n' +
        'Par conséquent :\n' +
        '$$\n' +
        'P(A_5) = 1 - \\frac{55}{144} = \\frac{89}{144} \\approx 61{,}8\\,\\% > 50\\,\\%.\n' +
        '$$\n' +
        'Dès $5$ personnes réunies, il y a donc plus de $6$ chances sur $10$ que deux d’entre elles soient nées le même mois !\n\n' +
        '**5. Cas $n = 13$ personnes (principe des tiroirs)**\n\n' +
        'Il n’existe que $12$ mois dans l’année : si l’on répartit $13$ personnes dans $12$ mois, il est **impossible** qu’elles soient toutes nées dans des mois différents ($P(\\overline{A_{13}}) = 0$). L’événement $A_{13}$ est donc **certain** : **$P(A_{13}) = 1$**.',
      agregNote:
        'Le réflexe « **au moins un / au moins deux $\\implies$ passer à l’événement contraire** » est l’une des stratégies les plus puissantes des probabilités au lycée. Avec les $365$ jours de l’année, le même calcul donne le célèbre *paradoxe des anniversaires* : dès $23$ personnes (une demi-classe !), la probabilité que deux élèves aient la même date d’anniversaire dépasse déjà $50\\,\\%$ ($50{,}7\\,\\%$), car le nombre de *paires* de personnes croît quadratiquement ($\\frac{n(n-1)}{2} = 253$ paires) !'
    },

    // =========================================================================
    // PREMIÈRE SPÉCIALITÉ — PARTIE A (1re-1 à 1re-5) : 20 nouveaux exercices
    // =========================================================================

    // -------------------------------------------------------------------------
    // 1re-1 : Second degré
    // -------------------------------------------------------------------------
    {
      id: 'ex-1re-1-3',
      level: '1re',
      chapterId: '1re-1',
      title: 'Déterminer un trinôme à partir de son sommet ou de ses racines',
      difficulty: 1,
      duration: '15 min',
      tags: ['Second degré', 'Forme canonique', 'Parabole'],
      statement:
        '1. Une parabole $\\mathcal{P}_1$, courbe représentative d’une fonction polynôme du second degré $f$, a pour sommet $S(2\\,;\\, -5)$ et passe par le point $A(4\\,;\\, 7)$.\n' +
        'a) Déterminer la forme canonique de $f(x)$, puis sa forme développée.\n' +
        'b) Préciser le sens de variation de $f$ sur $\\mathbb{R}$ et l’équation de son axe de symétrie.\n\n' +
        '2. Une parabole $\\mathcal{P}_2$, courbe représentative d’une fonction polynôme du second degré $g$, coupe l’axe des abscisses aux points d’abscisses $-3$ et $5$, et coupe l’axe des ordonnées au point $B(0\\,;\\, 30)$.\n' +
        'a) Déterminer la forme factorisée de $g(x)$, puis sa forme développée.\n' +
        'b) En déduire **par symétrie** (sans recalculer la forme canonique) les coordonnées du sommet de $\\mathcal{P}_2$ ainsi que le maximum de $g$ sur $\\mathbb{R}$.\n\n' +
        '3. Une parabole $\\mathcal{P}_3$ est tangente à l’axe des abscisses au point $T(-1\\,;\\, 0)$ et passe par $C(2\\,;\\, 18)$. Déterminer l’expression développée de la fonction polynôme du second degré $h$ associée.',
      hints: [
        'Choisir la forme adaptée aux données : si l’on connaît le sommet $S(\\alpha\\,;\\, \\beta)$, partir de la forme canonique $a(x - \\alpha)^2 + \\beta$ ; si l’on connaît les racines $x_1$ et $x_2$, partir de la forme factorisée $a(x - x_1)(x - x_2)$ !',
        'Une parabole tangente à l’axe des abscisses en $T(x_0\\,;\\, 0)$ admet $x_0$ comme **racine double** (sommet en $(x_0\\,;\\, 0)$), donc son expression est de la forme $h(x) = a(x - x_0)^2$.'
      ],
      solution:
        '**1. Détermination de $f$ par le sommet $S(2\\,;\\, -5)$**\n\n' +
        'a) Comme $S(2\\,;\\, -5)$ est le sommet de $\\mathcal{P}_1$, la forme canonique de $f(x)$ s’écrit pour tout $x \\in \\mathbb{R}$ :\n' +
        '$$\n' +
        'f(x) = a(x - 2)^2 - 5 \\qquad (a \\neq 0).\n' +
        '$$\n' +
        'Le point $A(4\\,;\\, 7)$ appartient à $\\mathcal{P}_1$, donc $f(4) = 7$ :\n' +
        '$$\n' +
        'a(4 - 2)^2 - 5 = 7 \\iff 4a = 12 \\iff a = 3.\n' +
        '$$\n' +
        'La forme canonique est **$f(x) = 3(x - 2)^2 - 5$**, et la forme développée vaut :\n' +
        '$$\n' +
        'f(x) = 3(x^2 - 4x + 4) - 5 = 3x^2 - 12x + 7.\n' +
        '$$\n\n' +
        'b) Puisque $a = 3 > 0$, la parabole est tournée vers le haut : $f$ est **strictement décroissante sur $]-\\infty\\,;\\, 2]$**, **strictement croissante sur $[2\\,;\\, +\\infty[$**, et son axe de symétrie est la droite verticale d’équation **$x = 2$**.\n\n' +
        '**2. Détermination de $g$ par ses racines $-3$ et $5$**\n\n' +
        'a) Comme $-3$ et $5$ sont les racines de $g$, la forme factorisée s’écrit :\n' +
        '$$\n' +
        'g(x) = a(x + 3)(x - 5) \\qquad (a \\neq 0).\n' +
        '$$\n' +
        'Or $B(0\\,;\\, 30) \\in \\mathcal{P}_2$, donc $g(0) = 30$ :\n' +
        '$$\n' +
        'a(0 + 3)(0 - 5) = 30 \\iff -15a = 30 \\iff a = -2.\n' +
        '$$\n' +
        'La forme factorisée est **$g(x) = -2(x + 3)(x - 5)$**, et la forme développée vaut :\n' +
        '$$\n' +
        'g(x) = -2(x^2 - 2x - 15) = -2x^2 + 4x + 30.\n' +
        '$$\n\n' +
        'b) Par symétrie de la parabole, l’abscisse du sommet est le milieu des deux racines :\n' +
        '$$\n' +
        '\\alpha = \\frac{-3 + 5}{2} = 1, \\qquad \\beta = g(1) = -2(1 + 3)(1 - 5) = -2 \\times 4 \\times (-4) = 32.\n' +
        '$$\n' +
        'Comme $a = -2 < 0$, $g$ admet un **maximum global égal à $32$**, atteint en $x = 1$ (sommet $S_2(1\\,;\\, 32)$).\n\n' +
        '**3. Détermination de $h$ (tangence en $T(-1\\,;\\, 0)$)**\n\n' +
        'La parabole étant tangente à l’axe des abscisses en $T(-1\\,;\\, 0)$, ce point est son sommet (racine double $x_0 = -1$), donc $h(x) = a(x + 1)^2$.\n' +
        'Comme $C(2\\,;\\, 18) \\in \\mathcal{P}_3$, $h(2) = 18 \\iff a(2 + 1)^2 = 18 \\iff 9a = 18 \\iff a = 2$.\n' +
        'Ainsi **$h(x) = 2(x + 1)^2 = 2x^2 + 4x + 2$**.',
      agregNote:
        'Un polynôme du second degré possède **trois** paramètres ($a, b, c$) : ne vous lancez jamais dans un système $3 \\times 3$ si le sommet ou les racines sont donnés ! Choisir la bonne écriture (canonique ou factorisée) ramène immédiatement le problème à une seule inconnue $a$.'
    },
    {
      id: 'ex-1re-1-4',
      level: '1re',
      chapterId: '1re-1',
      title: 'Somme et produit des racines : géométrie et calculs symétriques',
      difficulty: 2,
      duration: '18 min',
      tags: ['Second degré', 'Somme et produit', 'Viète'],
      statement:
        '1. Peut-on construire un rectangle de périmètre $30\\text{ m}$ et d’aire $54\\text{ m}^2$ ? Si oui, donner ses dimensions exactes.\n' +
        'Même question pour un rectangle de périmètre $30\\text{ m}$ et d’aire $60\\text{ m}^2$.\n\n' +
        '2. On considère l’équation $(E) : 2x^2 - 7x + 4 = 0$.\n' +
        'a) Justifier que $(E)$ admet deux racines réelles distinctes $x_1$ et $x_2$, toutes deux non nulles, puis donner les valeurs exactes de $S = x_1 + x_2$ et $P = x_1 x_2$.\n' +
        'b) **Sans calculer les valeurs individuelles de $x_1$ et $x_2$**, calculer la valeur exacte de chacune des trois quantités :\n' +
        '$$\n' +
        'A = \\frac{1}{x_1} + \\frac{1}{x_2}, \\qquad B = x_1^2 + x_2^2, \\qquad C = (x_1 - x_2)^2.\n' +
        '$$\n\n' +
        '3. Sachant que $x_1 = 3$ est une racine évidente du trinôme $5x^2 - 17x + 6$, déterminer **sans calculer le discriminant** la seconde racine $x_2$, puis vérifier le résultat par la somme des racines.',
      hints: [
        'Deux nombres réels ont pour somme $S$ et pour produit $P$ si et seulement s’ils sont les solutions de l’équation du second degré $X^2 - SX + P = 0$ (attention : le périmètre vaut $2(L + \\ell)$, donc la somme $S = L + \\ell$ est le **demi-périmètre** !).',
        'Pour la question 2b, exprimer chaque expression symétrique en fonction de $S = x_1 + x_2$ et $P = x_1 x_2$ : par exemple $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = S^2 - 2P$.'
      ],
      solution:
        '**1. Construction des rectangles**\n\n' +
        'Notons $L$ et $\\ell$ les dimensions du rectangle. Un périmètre de $30\\text{ m}$ signifie que le demi-périmètre vaut $S = L + \\ell = 15\\text{ m}$, et l’aire vaut $P = L\\ell$. Les réels $L$ et $\\ell$ existent si et seulement si l’équation $X^2 - 15X + P = 0$ admet des racines réelles positives.\n' +
        '- **Cas $P = 54$ :** résolvons $X^2 - 15X + 54 = 0$.\n' +
        '  $\\Delta = (-15)^2 - 4 \\times 1 \\times 54 = 225 - 216 = 9 = 3^2 > 0$.\n' +
        '  Les racines sont $X_1 = \\dfrac{15 - 3}{2} = 6$ et $X_2 = \\dfrac{15 + 3}{2} = 9$ (toutes deux strictement positives).\n' +
        '  **Oui**, il existe un unique rectangle répondant à la question : ses dimensions sont **$6\\text{ m}$ par $9\\text{ m}$**.\n' +
        '- **Cas $P = 60$ :** résolvons $X^2 - 15X + 60 = 0$.\n' +
        '  $\\Delta = 225 - 240 = -15 < 0$ : l’équation n’a aucune solution réelle.\n' +
        '  **Non**, un tel rectangle n’existe pas *(l’aire maximale à périmètre $30\\text{ m}$ est atteinte pour le carré de côté $7{,}5\\text{ m}$, d’aire $56{,}25\\text{ m}^2 < 60\\text{ m}^2$)*.\n\n' +
        '**2. Relations somme-produit sur $2x^2 - 7x + 4 = 0$**\n\n' +
        'a) Le discriminant vaut $\\Delta = (-7)^2 - 4(2)(4) = 49 - 32 = 17 > 0$ : l’équation admet deux racines réelles distinctes $x_1$ et $x_2$. De plus, $0$ n’est pas solution ($4 \\neq 0$), donc $x_1 \\neq 0$ et $x_2 \\neq 0$.\n' +
        'D’après les relations de Viète ($a = 2, b = -7, c = 4$) :\n' +
        '$$\n' +
        'S = x_1 + x_2 = -\\frac{b}{a} = \\frac{7}{2} \\qquad \\text{et} \\qquad P = x_1 x_2 = \\frac{c}{a} = \\frac{4}{2} = 2.\n' +
        '$$\n\n' +
        'b) Exprimons $A, B, C$ en fonction de $S$ et $P$ :\n' +
        '- **$A = \\dfrac{1}{x_1} + \\dfrac{1}{x_2} = \\dfrac{x_1 + x_2}{x_1 x_2} = \\dfrac{S}{P} = \\dfrac{7/2}{2} = \\dfrac{7}{4}$**.\n' +
        '- **$B = x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = S^2 - 2P = \\left(\\dfrac{7}{2}\\right)^2 - 2(2) = \\dfrac{49}{4} - \\dfrac{16}{4} = \\dfrac{33}{4}$**.\n' +
        '- **$C = (x_1 - x_2)^2 = (x_1 + x_2)^2 - 4x_1 x_2 = S^2 - 4P = \\dfrac{49}{4} - 8 = \\dfrac{17}{4}$** *(on retrouve bien $\\dfrac{\\Delta}{a^2} = \\dfrac{17}{4}$ !)*.\n\n' +
        '**3. Seconde racine de $5x^2 - 17x + 6 = 0$**\n\n' +
        'On vérifie d’abord que $5(3)^2 - 17(3) + 6 = 45 - 51 + 6 = 0$.\n' +
        'Le produit des racines vaut $x_1 x_2 = \\dfrac{c}{a} = \\dfrac{6}{5}$, d’où :\n' +
        '$$\n' +
        '3x_2 = \\frac{6}{5} \\iff x_2 = \\frac{2}{5}.\n' +
        '$$\n' +
        '*Contrôle par la somme :* $x_1 + x_2 = 3 + \\dfrac{2}{5} = \\dfrac{17}{5} = -\\dfrac{-17}{5} = -\\dfrac{b}{a}$. Le résultat est confirmé.',
      agregNote:
        'La méthode « racine évidente + produit $c/a$ » fait gagner un temps précieux en contrôle et au Bac : dès que $a + b + c = 0$ (racine $1$) ou $a - b + c = 0$ (racine $-1$), l’autre racine tombe instantanément sans jamais calculer $\\Delta$ !'
    },
    {
      id: 'ex-1re-1-5',
      level: '1re',
      chapterId: '1re-1',
      title: 'Inéquation quotient de trinômes et inéquation paramétrique',
      difficulty: 3,
      duration: '22 min',
      tags: ['Second degré', 'Inéquation quotient', 'Paramètre'],
      statement:
        '1. Résoudre dans $\\mathbb{R}$ l’inéquation quotient :\n' +
        '$$\n' +
        '\\frac{x^2 - 5x + 6}{-x^2 + x + 2} \\le 0.\n' +
        '$$\n' +
        '*(Vigilance particulière sur l’ensemble de définition !)*\n\n' +
        '2. Soit $m$ un paramètre réel. On considère la fonction polynôme $P_m$ définie sur $\\mathbb{R}$ par :\n' +
        '$$\n' +
        'P_m(x) = mx^2 - 2(m - 1)x + m + 3.\n' +
        '$$\n' +
        'Déterminer l’ensemble de toutes les valeurs réelles de $m$ telles que, **pour tout réel $x \\in \\mathbb{R}$**, on ait $P_m(x) > 0$.',
      hints: [
        'Dans la question 1, déterminer les racines du numérateur ET celles du dénominateur **avant toute simplification** : une valeur qui annule le dénominateur est définitivement interdite, même si elle annule aussi le numérateur !',
        'Dans la question 2, ne jamais oublier d’étudier à part le **cas $m = 0$** (où $P_m$ n’est plus du second degré !) avant d’appliquer la condition « $m > 0$ et $\\Delta_m < 0$ ».'
      ],
      solution:
        '**1. Résolution de l’inéquation quotient $\\dfrac{x^2 - 5x + 6}{-x^2 + x + 2} \\le 0$**\n\n' +
        '- **Numérateur** $N(x) = x^2 - 5x + 6$ : $\\Delta_N = 25 - 24 = 1$, racines $x = 2$ et $x = 3$, donc $N(x) = (x - 2)(x - 3)$.\n' +
        '- **Dénominateur** $D(x) = -x^2 + x + 2$ : $\\Delta_D = 1 - 4(-1)(2) = 9 = 3^2$, racines $x = \\dfrac{-1 + 3}{-2} = -1$ et $x = \\dfrac{-1 - 3}{-2} = 2$, donc $D(x) = -(x + 1)(x - 2)$.\n\n' +
        '**Ensemble de définition :** les valeurs interdites sont $-1$ et $2$, donc $\\mathcal{D} = \\mathbb{R} \\setminus \\{-1\\,;\\, 2\\}$.\n' +
        'Pour tout $x \\in \\mathcal{D}$, on peut simplifier le facteur non nul $(x - 2)$ :\n' +
        '$$\n' +
        '\\frac{N(x)}{D(x)} = \\frac{(x - 2)(x - 3)}{-(x + 1)(x - 2)} = -\\frac{x - 3}{x + 1} = \\frac{3 - x}{x + 1}.\n' +
        '$$\n' +
        'Étudions le signe de $\\dfrac{3 - x}{x + 1}$ sur $\\mathbb{R} \\setminus \\{-1\\,;\\, 2\\}$ :\n\n' +
        '| $x$ | $-\\infty$ | | $-1$ | | $2$ | | $3$ | | $+\\infty$ |\n' +
        '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n' +
        '| $3 - x$ | | $+$ | $|$ | $+$ | $|$ | $+$ | $0$ | $-$ | |\n' +
        '| $x + 1$ | | $-$ | $0$ | $+$ | $|$ | $+$ | $|$ | $+$ | |\n' +
        '| Quotient | | $-$ | $\\|$ | $+$ | $\\|$ | $+$ | $0$ | $-$ | |\n\n' +
        'On retient les intervalles où le quotient est négatif ou nul (en excluant $-1$ et $2$, et en incluant $3$) :\n' +
        '$$\n' +
        '\\mathcal{S}_1 = ]-\\infty\\,;\\, -1[ \\;\\cup\\; [3\\,;\\, +\\infty[.\n' +
        '$$\n' +
        '*(Piège déjoué : $x = 2$ n’est PAS solution car le quotient n’y est pas défini !)*\n\n' +
        '**2. Condition $P_m(x) > 0$ pour tout $x \\in \\mathbb{R}$**\n\n' +
        'Distinguons impérativement deux cas selon la nullité du coefficient dominant $m$ :\n' +
        '- **Cas $m = 0$ :** $P_0(x) = 2x + 3$. Cette fonction affine non constante change de signe en $x = -\\dfrac{3}{2}$ (par exemple $P_0(-2) = -1 < 0$), donc $m = 0$ ne convient pas.\n' +
        '- **Cas $m \\neq 0$ :** $P_m$ est une fonction polynôme du second degré. Elle est strictement positive sur tout $\\mathbb{R}$ si et seulement si son coefficient dominant est strictement positif ($m > 0$) **et** son discriminant est strictement négatif ($\\Delta_m < 0$).\n' +
        '  Calculons $\\Delta_m$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\Delta_m &= \\big(-2(m - 1)\\big)^2 - 4m(m + 3) \\\\\n' +
        '&= 4(m^2 - 2m + 1) - 4(m^2 + 3m) \\\\\n' +
        '&= 4(m^2 - 2m + 1 - m^2 - 3m) = 4(1 - 5m).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '  Ainsi :\n' +
        '$$\n' +
        '\\Delta_m < 0 \\iff 1 - 5m < 0 \\iff m > \\frac{1}{5}.\n' +
        '$$\n' +
        '  Or toute valeur $m > \\dfrac{1}{5}$ vérifie automatiquement $m > 0$.\n\n' +
        '**Conclusion :** $P_m(x) > 0$ pour tout $x \\in \\mathbb{R}$ si et seulement si **$m \\in \\left]\\dfrac{1}{5}\\,;\\, +\\infty\\right[$**.',
      agregNote:
        'Deux pièges classiques des devoirs sélectifs de 1re Spé concentrés dans un seul exercice : (1) la **racine commune** $x = 2$ au numérateur et au dénominateur qui reste valeur interdite malgré la simplification ; (2) le **cas dégénéré $m = 0$** d’un trinôme paramétré, que les correcteurs vérifient systématiquement !'
    },
    {
      id: 'ex-1re-1-6',
      level: '1re',
      chapterId: '1re-1',
      title: 'Polynôme de degré 3 à racine évidente et système non linéaire (Défi Majorant)',
      difficulty: 4,
      duration: '28 min',
      tags: ['Degré 3', 'Factorisation', 'Système non linéaire', 'Défi Majorant'],
      statement:
        '**Partie 1 — Factorisation et signe d’un polynôme de degré 3**\n\n' +
        'On considère le polynôme $Q$ défini sur $\\mathbb{R}$ par $Q(x) = 2x^3 - 5x^2 - 4x + 3$.\n' +
        '1. Vérifier que $-1$ est une racine de $Q$.\n' +
        '2. Déterminer trois réels $a, b, c$ tels que, pour tout $x \\in \\mathbb{R}$,\n' +
        '$$\n' +
        'Q(x) = (x + 1)(ax^2 + bx + c).\n' +
        '$$\n' +
        '3. En déduire la factorisation complète de $Q(x)$ en produit de facteurs du premier degré, puis résoudre dans $\\mathbb{R}$ l’inéquation $Q(x) \\ge 0$.\n\n' +
        '**Partie 2 — Système non linéaire symétrique**\n\n' +
        '4. Résoudre dans $\\mathbb{R}^2$ le système non linéaire :\n' +
        '$$\n' +
        '(S) : \\begin{cases} x^2 + y^2 = 25 \\\\ xy = 12 \\end{cases}\n' +
        '$$\n' +
        '*(On ramènera le système à la connaissance de la somme $x + y$ et du produit $xy$.)*',
      hints: [
        'Pour la question 2, développer $(x + 1)(ax^2 + bx + c) = ax^3 + (a + b)x^2 + (b + c)x + c$ et identifier terme à terme avec $2x^3 - 5x^2 - 4x + 3$.',
        'Pour le système $(S)$, utiliser l’identité $(x + y)^2 = x^2 + y^2 + 2xy$ : attention, $(x + y)^2 = 49$ donne **deux** valeurs possibles pour la somme $S = x + y$ ($+7$ et $-7$) !'
      ],
      solution:
        '**Partie 1 — Polynôme de degré 3**\n\n' +
        '**1. Racine évidente**\n' +
        '$$\n' +
        'Q(-1) = 2(-1)^3 - 5(-1)^2 - 4(-1) + 3 = -2 - 5 + 4 + 3 = 0.\n' +
        '$$\n' +
        'Donc $-1$ est bien une racine de $Q$.\n\n' +
        '**2. Identification des coefficients $a, b, c$**\n' +
        'Pour tout $x \\in \\mathbb{R}$, développons :\n' +
        '$$\n' +
        '(x + 1)(ax^2 + bx + c) = ax^3 + (a + b)x^2 + (b + c)x + c.\n' +
        '$$\n' +
        'Par identification des coefficients avec $Q(x) = 2x^3 - 5x^2 - 4x + 3$ :\n' +
        '$$\n' +
        '\\begin{cases} a = 2 \\\\ a + b = -5 \\\\ b + c = -4 \\\\ c = 3 \\end{cases} \\iff a = 2, \\quad b = -7, \\quad c = 3\n' +
        '$$\n' +
        '*(vérification sur la $3^{\\text{e}}$ ligne : $b + c = -7 + 3 = -4$, cohérent !)*. Ainsi :\n' +
        '$$\n' +
        'Q(x) = (x + 1)(2x^2 - 7x + 3).\n' +
        '$$\n\n' +
        '**3. Factorisation complète et résolution de $Q(x) \\ge 0$**\n' +
        'Factorisons $2x^2 - 7x + 3$ : $\\Delta = (-7)^2 - 4(2)(3) = 49 - 24 = 25 = 5^2 > 0$, racines :\n' +
        '$$\n' +
        'x_1 = \\frac{7 - 5}{4} = \\frac{1}{2} \\qquad \\text{et} \\qquad x_2 = \\frac{7 + 5}{4} = 3.\n' +
        '$$\n' +
        'Donc $2x^2 - 7x + 3 = 2\\left(x - \\dfrac{1}{2}\\right)(x - 3) = (2x - 1)(x - 3)$, et :\n' +
        '$$\n' +
        'Q(x) = (x + 1)(2x - 1)(x - 3).\n' +
        '$$\n' +
        'Dressons le tableau de signes de $Q(x)$ :\n\n' +
        '| $x$ | $-\\infty$ | | $-1$ | | $1/2$ | | $3$ | | $+\\infty$ |\n' +
        '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n' +
        '| $x + 1$ | | $-$ | $0$ | $+$ | $|$ | $+$ | $|$ | $+$ | |\n' +
        '| $2x - 1$ | | $-$ | $|$ | $-$ | $0$ | $+$ | $|$ | $+$ | |\n' +
        '| $x - 3$ | | $-$ | $|$ | $-$ | $|$ | $-$ | $0$ | $+$ | |\n' +
        '| $Q(x)$ | | $-$ | $0$ | $+$ | $0$ | $-$ | $0$ | $+$ | |\n\n' +
        'D’où **$\\mathcal{S}_1 = \\left[-1\\,;\\, \\dfrac{1}{2}\\right] \\cup [3\\,;\\, +\\infty[$**.\n\n' +
        '**Partie 2 — Système non linéaire $(S)$**\n\n' +
        '**4.** Pour tout couple $(x, y)$ solution de $(S)$ :\n' +
        '$$\n' +
        '(x + y)^2 = x^2 + y^2 + 2xy = 25 + 2 \\times 12 = 49 \\iff x + y = 7 \\;\\text{ ou }\\; x + y = -7.\n' +
        '$$\n' +
        'Le système $(S)$ équivaut donc à la disjonction de deux systèmes somme-produit (vérification réciproque immédiate car $x^2 + y^2 = (x + y)^2 - 2xy = 49 - 24 = 25$) :\n' +
        '- **Cas 1 : $x + y = 7$ et $xy = 12$.** Alors $x$ et $y$ sont les racines de $X^2 - 7X + 12 = 0$, soit $(X - 3)(X - 4) = 0$. D’où les deux couples ordonnés **$(3\\,;\\, 4)$** et **$(4\\,;\\, 3)$**.\n' +
        '- **Cas 2 : $x + y = -7$ et $xy = 12$.** Alors $x$ et $y$ sont les racines de $X^2 + 7X + 12 = 0$, soit $(X + 3)(X + 4) = 0$. D’où les deux couples ordonnés **$(-3\\,;\\, -4)$** et **$(-4\\,;\\, -3)$**.\n\n' +
        'L’ensemble des solutions est **$\\mathcal{S}_2 = \\{(3\\,;\\, 4)\\,;\\, (4\\,;\\, 3)\\,;\\, (-3\\,;\\, -4)\\,;\\, (-4\\,;\\, -3)\\}$**.',
      agregNote:
        'Géométriquement, le système $(S)$ détermine les $4$ points d’intersection du cercle de centre $O$ et de rayon $5$ ($x^2 + y^2 = 25$) avec l’hyperbole $y = \\frac{12}{x}$. Ne jamais oublier la symétrie des couples : si $(3, 4)$ est solution, alors $(4, 3)$ l’est aussi !'
    },

    // -------------------------------------------------------------------------
    // 1re-2 : Dérivation : nombre dérivé, tangente et règles de calcul
    // -------------------------------------------------------------------------
    {
      id: 'ex-1re-2-3',
      level: '1re',
      chapterId: '1re-2',
      title: 'Gammes complètes de dérivation : produits, quotients, $(ax+b)^n$ et $\\sqrt{ax+b}$',
      difficulty: 1,
      duration: '18 min',
      tags: ['Dérivation', 'Règles opératoires', 'Domaine de dérivabilité'],
      statement:
        'Pour chacune des $5$ fonctions suivantes, préciser l’ensemble de dérivabilité, puis calculer et simplifier (en factorisant autant que possible) la fonction dérivée :\n\n' +
        '1. $f_1(x) = \\dfrac{1}{3}x^3 - \\dfrac{5}{2}x^2 + 4x - 7$\n\n' +
        '2. $f_2(x) = (x^2 - 3x + 1)(2x + 5)$\n\n' +
        '3. $f_3(x) = \\dfrac{2x - 5}{3x + 1}$\n\n' +
        '4. $f_4(x) = (2x - 3)^4$\n\n' +
        '5. $f_5(x) = \\sqrt{4x - 3}$',
      hints: [
        'Ne jamais confondre l’ensemble de définition et l’ensemble de dérivabilité pour $f_5$ : $\\sqrt{ax + b}$ est définie pour $ax + b \\ge 0$, mais dérivable uniquement pour $ax + b > 0$ (inégalité **stricte**) !',
        'Rappeler la formule de dérivation de $g(ax + b)$ : $(g(ax + b))\' = a\\,g\'(ax + b)$, ce qui donne $\\big((ax + b)^n\\big)\' = n\\,a(ax + b)^{n-1}$ et $\\big(\\sqrt{ax + b}\\big)\' = \\dfrac{a}{2\\sqrt{ax + b}}$.'
      ],
      solution:
        '**1. Fonction polynôme $f_1$**\n\n' +
        '$f_1$ est une fonction polynôme, donc dérivable sur **$\\mathbb{R}$**, et pour tout $x \\in \\mathbb{R}$ :\n' +
        '$$\n' +
        'f_1\'(x) = \\frac{1}{3}(3x^2) - \\frac{5}{2}(2x) + 4 = x^2 - 5x + 4 = (x - 1)(x - 4).\n' +
        '$$\n\n' +
        '**2. Produit $f_2(x) = (x^2 - 3x + 1)(2x + 5)$**\n\n' +
        '$f_2$ est dérivable sur **$\\mathbb{R}$** comme produit de fonctions polynômes. Posons $u(x) = x^2 - 3x + 1$ ($u\'(x) = 2x - 3$) et $v(x) = 2x + 5$ ($v\'(x) = 2$) :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'f_2\'(x) &= u\'(x)v(x) + u(x)v\'(x) \\\\\n' +
        '&= (2x - 3)(2x + 5) + (x^2 - 3x + 1) \\times 2 \\\\\n' +
        '&= (4x^2 + 4x - 15) + (2x^2 - 6x + 2) = 6x^2 - 2x - 13.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '**3. Quotient homographique $f_3(x) = \\dfrac{2x - 5}{3x + 1}$**\n\n' +
        'Le dénominateur s’annule en $x = -\\dfrac{1}{3}$ : $f_3$ est dérivable sur **$\\mathbb{R} \\setminus \\left\\{-\\dfrac{1}{3}\\right\\}$**. Avec $u(x) = 2x - 5$ ($u\' = 2$) et $v(x) = 3x + 1$ ($v\' = 3$) :\n' +
        '$$\n' +
        'f_3\'(x) = \\frac{2(3x + 1) - (2x - 5) \\times 3}{(3x + 1)^2} = \\frac{6x + 2 - 6x + 15}{(3x + 1)^2} = \\frac{17}{(3x + 1)^2}.\n' +
        '$$\n' +
        '*(On ne développe jamais le carré au dénominateur !)*\n\n' +
        '**4. Puissance composée $f_4(x) = (2x - 3)^4$**\n\n' +
        '$f_4$ est dérivable sur **$\\mathbb{R}$** comme composée de $x \\mapsto 2x - 3$ par $X \\mapsto X^4$ :\n' +
        '$$\n' +
        'f_4\'(x) = 4 \\times 2 \\times (2x - 3)^3 = 8(2x - 3)^3.\n' +
        '$$\n' +
        '*(Ne surtout pas oublier le facteur interne $a = 2$ !)*\n\n' +
        '**5. Racine carrée composée $f_5(x) = \\sqrt{4x - 3}$**\n\n' +
        '$f_5$ est définie lorsque $4x - 3 \\ge 0 \\iff x \\ge \\dfrac{3}{4}$, et dérivable sur l’intervalle ouvert **$\\left]\\dfrac{3}{4}\\,;\\, +\\infty\\right[$** (où $4x - 3 > 0$) :\n' +
        '$$\n' +
        'f_5\'(x) = \\frac{4}{2\\sqrt{4x - 3}} = \\frac{2}{\\sqrt{4x - 3}}.\n' +
        '$$',
      agregNote:
        'Un contrôle éclair pour la dérivée d’une fonction homographique $\\frac{ax+b}{cx+d}$ : le numérateur de sa dérivée est toujours le déterminant $ad - bc$ ! Ici $2 \\times 1 - (-5) \\times 3 = 17$, vérifié en une seconde.'
    },
    {
      id: 'ex-1re-2-4',
      level: '1re',
      chapterId: '1re-2',
      title: 'Tangentes horizontales et tangentes parallèles à une droite donnée',
      difficulty: 2,
      duration: '20 min',
      tags: ['Tangente', 'Coefficient directeur', 'Dérivation'],
      statement:
        'On considère la fonction $f$ définie sur $\\mathbb{R} \\setminus \\{1\\}$ par :\n' +
        '$$\n' +
        'f(x) = \\frac{x^2 + 3}{x - 1},\n' +
        '$$\n' +
        'et on note $\\mathcal{C}_f$ sa courbe représentative dans un repère.\n\n' +
        '1. Justifier que $f$ est dérivable sur $\\mathbb{R} \\setminus \\{1\\}$ et montrer que pour tout $x \\neq 1$ :\n' +
        '$$\n' +
        'f\'(x) = \\frac{(x + 1)(x - 3)}{(x - 1)^2}.\n' +
        '$$\n\n' +
        '2. Déterminer les coordonnées des points de $\\mathcal{C}_f$ en lesquels la tangente est **horizontale**, ainsi que l’équation réduite de chacune de ces tangentes.\n\n' +
        '3. Existe-t-il des points de $\\mathcal{C}_f$ en lesquels la tangente est **parallèle** à la droite $(D)$ d’équation $y = -3x + 7$ ? Si oui, déterminer leurs coordonnées et l’équation réduite de chaque tangente trouvée.\n\n' +
        '4. Démontrer qu’aucune tangente à $\\mathcal{C}_f$ n’est parallèle à la droite $(\\Delta)$ d’équation $y = x + 5$.',
      hints: [
        'Deux droites non verticales sont parallèles si et seulement si elles ont le **même coefficient directeur** : chercher une tangente parallèle à $y = mx + p$ revient exactement à résoudre l’équation $f\'(x) = m$ sur le domaine de dérivabilité !',
        'Pour $f\'(x) = -3$, multiplier les deux membres par $(x - 1)^2 > 0$ (en précisant $x \\neq 1$) pour obtenir une équation du second degré très simple.'
      ],
      solution:
        '**1. Calcul et factorisation de $f\'(x)$**\n\n' +
        '$f$ est une fonction rationnelle dont le dénominateur ne s’annule qu’en $1$ : elle est donc dérivable sur $\\mathbb{R} \\setminus \\{1\\}$. Avec $u(x) = x^2 + 3$ ($u\'(x) = 2x$) et $v(x) = x - 1$ ($v\'(x) = 1$) :\n' +
        '$$\n' +
        'f\'(x) = \\frac{2x(x - 1) - (x^2 + 3) \\times 1}{(x - 1)^2} = \\frac{2x^2 - 2x - x^2 - 3}{(x - 1)^2} = \\frac{x^2 - 2x - 3}{(x - 1)^2}.\n' +
        '$$\n' +
        'Comme $(x + 1)(x - 3) = x^2 - 2x - 3$, on obtient bien :\n' +
        '$$\n' +
        'f\'(x) = \\frac{(x + 1)(x - 3)}{(x - 1)^2}.\n' +
        '$$\n\n' +
        '**2. Tangentes horizontales**\n\n' +
        'La tangente au point d’abscisse $x \\neq 1$ est horizontale si et seulement si son coefficient directeur est nul, soit $f\'(x) = 0$ :\n' +
        '$$\n' +
        '\\frac{(x + 1)(x - 3)}{(x - 1)^2} = 0 \\iff (x + 1)(x - 3) = 0 \\iff x = -1 \\;\\text{ ou }\\; x = 3.\n' +
        '$$\n' +
        'Ces deux valeurs appartiennent à $\\mathbb{R} \\setminus \\{1\\}$. Calculons les ordonnées :\n' +
        '- En $x = -1$ : $f(-1) = \\dfrac{1 + 3}{-2} = -2$. Point **$A(-1\\,;\\, -2)$**, tangente horizontale **$y = -2$**.\n' +
        '- En $x = 3$ : $f(3) = \\dfrac{9 + 3}{2} = 6$. Point **$B(3\\,;\\, 6)$**, tangente horizontale **$y = 6$**.\n\n' +
        '**3. Tangentes parallèles à $(D) : y = -3x + 7$**\n\n' +
        'Une tangente est parallèle à $(D)$ si et seulement si son coefficient directeur vaut $-3$, soit $f\'(x) = -3$ (avec $x \\neq 1$) :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\frac{x^2 - 2x - 3}{(x - 1)^2} = -3 &\\iff x^2 - 2x - 3 = -3(x^2 - 2x + 1) \\\\\n' +
        '&\\iff x^2 - 2x - 3 = -3x^2 + 6x - 3 \\\\\n' +
        '&\\iff 4x^2 - 8x = 0 \\iff 4x(x - 2) = 0 \\iff x = 0 \\;\\text{ ou }\\; x = 2.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Ces deux abscisses étant distinctes de $1$, il existe exactement **deux** points solutions :\n' +
        '- En $x = 0$ : $f(0) = -3$ (point $C(0\\,;\\, -3)$). Tangente $T_0 : y = -3(x - 0) - 3$, soit **$y = -3x - 3$**.\n' +
        '- En $x = 2$ : $f(2) = \\dfrac{4 + 3}{1} = 7$ (point $E(2\\,;\\, 7)$). Tangente $T_2 : y = -3(x - 2) + 7$, soit **$y = -3x + 13$**.\n\n' +
        '**4. Absence de tangente parallèle à $(\\Delta) : y = x + 5$**\n\n' +
        'Résolvons $f\'(x) = 1$ pour $x \\neq 1$ :\n' +
        '$$\n' +
        '\\frac{x^2 - 2x - 3}{(x - 1)^2} = 1 \\iff x^2 - 2x - 3 = x^2 - 2x + 1 \\iff -3 = 1,\n' +
        '$$\n' +
        'ce qui est **absurde**. Aucune tangente à $\\mathcal{C}_f$ n’a pour pente $1$ (en fait $f\'(x) = 1 - \\dfrac{4}{(x - 1)^2} < 1$ pour tout $x \\neq 1$ !).',
      agregNote:
        'Remarquez l’astuce qui éclaire la question 4 : en écrivant $f(x) = x + 1 + \\frac{4}{x - 1}$, on obtient directement $f\'(x) = 1 - \\frac{4}{(x - 1)^2}$. Cela montre d’un seul coup d’œil que $f\'(x)$ est **strictement inférieur à $1$** partout, et que $f\'(x) = m$ possède $2$ solutions si $m < 1$ et $0$ solution si $m \\ge 1$ !'
    },
    {
      id: 'ex-1re-2-5',
      level: '1re',
      chapterId: '1re-2',
      title: 'Dérivabilité en $0$ de $x \\mapsto |x|$ et $x \\mapsto x|x|$ par le taux d’accroissement',
      difficulty: 3,
      duration: '22 min',
      tags: ['Dérivabilité', 'Taux d’accroissement', 'Valeur absolue'],
      statement:
        'On considère deux fonctions définies sur $\\mathbb{R}$ : $f(x) = |x|$ et $g(x) = x|x|$.\n\n' +
        '1. **Étude de $f(x) = |x|$ en $0$ :**\n' +
        'a) Pour tout réel $h \\neq 0$, calculer le taux d’accroissement $\\tau_f(h) = \\dfrac{f(0 + h) - f(0)}{h}$ en distinguant soigneusement les cas $h > 0$ et $h < 0$.\n' +
        'b) En déduire que $f$ **n’est pas dérivable en $0$**, et interpréter graphiquement ce phénomène.\n\n' +
        '2. **Étude de $g(x) = x|x|$ en $0$ :**\n' +
        'a) Écrire $g(x)$ sans valeur absolue sur $[0\\,;\\, +\\infty[$ et sur $]-\\infty\\,;\\, 0]$.\n' +
        'b) Pour tout réel $h \\neq 0$, calculer et simplifier le taux d’accroissement $\\tau_g(h) = \\dfrac{g(0 + h) - g(0)}{h}$.\n' +
        'c) En déduire que $g$ **est dérivable en $0$**, préciser $g\'(0)$ et donner l’équation de la tangente à $\\mathcal{C}_g$ à l’origine.\n\n' +
        '3. Déterminer l’expression de $g\'(x)$ pour tout réel $x \\in \\mathbb{R}$, puis dire si la fonction dérivée $g\'$ est elle-même dérivable en $0$.',
      hints: [
        'Ne jamais appliquer les formules de dérivation (comme la règle du produit sur $x|x|$) en un point où l’un des facteurs n’est pas dérivable ! Le **retour à la définition du taux d’accroissement** est obligatoire en $0$.',
        'Pour $\\tau_g(h)$, simplifier par $h \\neq 0$ : $\\dfrac{h|h| - 0}{h} = |h|$, qui tend vers $0$ aussi bien quand $h \\to 0^+$ que quand $h \\to 0^-$ !'
      ],
      solution:
        '**1. Non-dérivabilité de $f(x) = |x|$ en $0$**\n\n' +
        'a) On a $f(0) = |0| = 0$. Pour tout $h \\neq 0$ :\n' +
        '$$\n' +
        '\\tau_f(h) = \\frac{|h| - 0}{h} = \\frac{|h|}{h} = \\begin{cases} \\dfrac{h}{h} = 1 & \\text{si } h > 0 \\\\ \\dfrac{-h}{h} = -1 & \\text{si } h < 0 \\end{cases}\n' +
        '$$\n\n' +
        'b) Lorsque $h$ tend vers $0$ par valeurs positives ($h > 0$), $\\tau_f(h)$ tend vers $+1$ ; mais lorsque $h$ tend vers $0$ par valeurs négatives ($h < 0$), $\\tau_f(h)$ tend vers $-1$.\n' +
        'Comme ces deux limites sont distinctes ($-1 \\neq 1$), le taux d’accroissement $\\tau_f(h)$ n’admet pas de limite finie unique lorsque $h \\to 0$ : **la fonction valeur absolue n’est pas dérivable en $0$**.\n' +
        '*Interprétation géométrique :* la courbe $\\mathcal{C}_f$ présente un **point anguleux** à l’origine, avec deux demi-tangentes distinctes : l’une de pente $-1$ à gauche, l’autre de pente $+1$ à droite.\n\n' +
        '**2. Dérivabilité de $g(x) = x|x|$ en $0$**\n\n' +
        'a) Par définition de la valeur absolue :\n' +
        '- si $x \\ge 0$, $|x| = x$, donc **$g(x) = x^2$** ;\n' +
        '- si $x \\le 0$, $|x| = -x$, donc **$g(x) = -x^2$**.\n\n' +
        'b) On a $g(0) = 0$. Pour tout $h \\neq 0$ :\n' +
        '$$\n' +
        '\\tau_g(h) = \\frac{g(h) - g(0)}{h} = \\frac{h|h|}{h} = |h|.\n' +
        '$$\n\n' +
        'c) Lorsque $h \\to 0$ (qu’il soit positif ou négatif), $|h| \\to 0 \\in \\mathbb{R}$.\n' +
        'Donc **$g$ est dérivable en $0$** et **$g\'(0) = 0$**.\n' +
        'La tangente à $\\mathcal{C}_g$ en $0$ a pour équation $y = g\'(0)(x - 0) + g(0)$, soit **$y = 0$** (l’axe des abscisses). Remarquons que cette tangente traverse la courbe en $0$ (elle est au-dessus de $\\mathcal{C}_g$ pour $x < 0$ et au-dessous pour $x > 0$).\n\n' +
        '**3. Expression globale de $g\'(x)$ et dérivabilité de $g\'$ en $0$**\n\n' +
        '- Sur $]0\\,;\\, +\\infty[$, $g(x) = x^2$ donc $g\'(x) = 2x = 2|x|$.\n' +
        '- Sur $]-\\infty\\,;\\, 0[$, $g(x) = -x^2$ donc $g\'(x) = -2x = 2|x|$.\n' +
        '- En $x = 0$, $g\'(0) = 0 = 2|0|$.\n' +
        'Ainsi, pour tout réel $x \\in \\mathbb{R}$, **$g\'(x) = 2|x|$**.\n' +
        'D’après la question 1, comme $x \\mapsto |x|$ n’est pas dérivable en $0$, la fonction $g\'(x) = 2|x|$ **n’est pas dérivable en $0$** (son taux d’accroissement en $0$ vaut $+2$ à droite et $-2$ à gauche) !',
      agregNote:
        'Un contre-exemple incontournable jusqu’en classe préparatoire : un produit $u \\cdot v$ peut très bien être **dérivable en $0$** même si $v$ ne l’est pas ! Et la fonction $g(x) = x|x|$ est l’exemple canonique d’une fonction de classe $\\mathcal{C}^1$ sur $\\mathbb{R}$ qui n’est pas deux fois dérivable en $0$.'
    },
    {
      id: 'ex-1re-2-6',
      level: '1re',
      chapterId: '1re-2',
      title: 'Tangentes communes à deux paraboles (Défi Majorant)',
      difficulty: 4,
      duration: '30 min',
      tags: ['Tangente commune', 'Dérivation', 'Système', 'Défi Majorant'],
      statement:
        'Dans un repère du plan, on considère les deux paraboles $\\mathcal{P}_1$ et $\\mathcal{P}_2$, courbes représentatives respectives des fonctions définies sur $\\mathbb{R}$ par :\n' +
        '$$\n' +
        'f(x) = x^2 + 1 \\qquad \\text{et} \\qquad g(x) = -x^2 + 6x - 4.\n' +
        '$$\n\n' +
        '1. Démontrer que les paraboles $\\mathcal{P}_1$ et $\\mathcal{P}_2$ n’ont **aucun point d’intersection**, et préciser laquelle est strictement au-dessus de l’autre sur $\\mathbb{R}$.\n\n' +
        '2. Pour tout réel $a$, déterminer l’équation réduite de la tangente $T_a$ à $\\mathcal{P}_1$ au point d’abscisse $a$.\n' +
        'De même, pour tout réel $b$, déterminer l’équation réduite de la tangente $D_b$ à $\\mathcal{P}_2$ au point d’abscisse $b$.\n\n' +
        '3. On recherche les droites qui sont **simultanément tangentes à $\\mathcal{P}_1$ et à $\\mathcal{P}_2$** (en deux points de contact a priori distincts d’abscisses $a$ et $b$).\n' +
        'Traduire l’égalité des droites $T_a = D_b$ par un système de deux équations d’inconnues $(a, b)$, le résoudre intégralement et donner les équations réduites des tangentes communes ainsi que leurs points de tangence.\n\n' +
        '4. **Propriété de symétrie :** calculer les coordonnées du point d’intersection $I$ des deux tangentes communes, et vérifier que $I$ est exactement le milieu du segment reliant les sommets $S_1$ de $\\mathcal{P}_1$ et $S_2$ de $\\mathcal{P}_2$.',
      hints: [
        'Le piège mortel serait de supposer $a = b$ ! Les deux paraboles étant disjointes, une tangente commune touche $\\mathcal{P}_1$ en une abscisse $a$ et $\\mathcal{P}_2$ en une autre abscisse $b$ : deux droites $y = m_1 x + p_1$ et $y = m_2 x + p_2$ sont confondues si et seulement si $m_1 = m_2$ **et** $p_1 = p_2$.',
        'L’égalité des pentes $2a = -2b + 6$ donne immédiatement $b = 3 - a$, qu’il suffit de substituer dans l’égalité des ordonnées à l’origine pour obtenir une équation du second degré en $a$ !'
      ],
      solution:
        '**1. Position relative de $\\mathcal{P}_1$ et $\\mathcal{P}_2$**\n\n' +
        'Pour tout $x \\in \\mathbb{R}$, calculons la différence :\n' +
        '$$\n' +
        'f(x) - g(x) = (x^2 + 1) - (-x^2 + 6x - 4) = 2x^2 - 6x + 5.\n' +
        '$$\n' +
        'Le discriminant de ce trinôme vaut $\\Delta = (-6)^2 - 4(2)(5) = 36 - 40 = -4 < 0$, et son coefficient dominant vaut $2 > 0$.\n' +
        'Donc, pour tout $x \\in \\mathbb{R}$, $f(x) - g(x) > 0$ : les deux paraboles n’ont **aucun point commun** et $\\mathcal{P}_1$ est strictement au-dessus de $\\mathcal{P}_2$.\n\n' +
        '**2. Équations génériques des tangentes $T_a$ et $D_b$**\n\n' +
        '- Pour $f$ (dérivable sur $\\mathbb{R}$, $f\'(x) = 2x$) : en $a$, $f(a) = a^2 + 1$ et $f\'(a) = 2a$, donc :\n' +
        '$$\n' +
        'T_a : y = 2a(x - a) + a^2 + 1 \\iff y = 2ax + (1 - a^2).\n' +
        '$$\n' +
        '- Pour $g$ (dérivable sur $\\mathbb{R}$, $g\'(x) = -2x + 6$) : en $b$, $g(b) = -b^2 + 6b - 4$ et $g\'(b) = -2b + 6$, donc :\n' +
        '$$\n' +
        'D_b : y = (-2b + 6)(x - b) - b^2 + 6b - 4 \\iff y = (-2b + 6)x + (b^2 - 4).\n' +
        '$$\n\n' +
        '**3. Recherche des tangentes communes ($T_a = D_b$)**\n\n' +
        'Deux droites données par leur équation réduite sont confondues si et seulement si elles ont le même coefficient directeur **et** la même ordonnée à l’origine :\n' +
        '$$\n' +
        'T_a = D_b \\iff \\begin{cases} 2a = -2b + 6 \\\\ 1 - a^2 = b^2 - 4 \\end{cases} \\iff \\begin{cases} b = 3 - a \\\\ a^2 + b^2 = 5 \\end{cases}\n' +
        '$$\n' +
        'Substituons $b = 3 - a$ dans la seconde équation :\n' +
        '$$\n' +
        'a^2 + (3 - a)^2 = 5 \\iff a^2 + 9 - 6a + a^2 = 5 \\iff 2a^2 - 6a + 4 = 0 \\iff a^2 - 3a + 2 = 0.\n' +
        '$$\n' +
        'On factorise immédiatement $(a - 1)(a - 2) = 0$, d’où deux couples solutions :\n' +
        '- **Couple $(a_1, b_1) = (1, 2)$ :**\n' +
        '  Équation réduite de la tangente commune : **$y = 2x$**.\n' +
        '  Points de contact : $A_1(1\\,;\\, 2) \\in \\mathcal{P}_1$ et $B_1(2\\,;\\, 4) \\in \\mathcal{P}_2$.\n' +
        '  *(Vérification : $g(2) = -4 + 12 - 4 = 4 = 2(2)$ et $g\'(2) = 2$.)*\n' +
        '- **Couple $(a_2, b_2) = (2, 1)$ :**\n' +
        '  Équation réduite de la tangente commune : **$y = 4x - 3$**.\n' +
        '  Points de contact : $A_2(2\\,;\\, 5) \\in \\mathcal{P}_1$ et $B_2(1\\,;\\, 1) \\in \\mathcal{P}_2$.\n' +
        '  *(Vérification : $g(1) = -1 + 6 - 4 = 1 = 4(1) - 3$ et $g\'(1) = 4$.)*\n\n' +
        '**4. Intersection des tangentes communes et symétrie**\n\n' +
        'L’intersection $I$ des droites $y = 2x$ et $y = 4x - 3$ vérifie $2x = 4x - 3 \\iff x = \\dfrac{3}{2}$, d’où $y = 3$ : **$I\\!\\left(\\dfrac{3}{2}\\,;\\, 3\\right)$**.\n' +
        'Or les sommets des paraboles sont :\n' +
        '- $S_1(0\\,;\\, 1)$ pour $\\mathcal{P}_1$ ($f\'(x) = 0 \\iff x = 0$) ;\n' +
        '- $S_2(3\\,;\\, 5)$ pour $\\mathcal{P}_2$ ($g\'(x) = 0 \\iff x = 3$, $g(3) = -9 + 18 - 4 = 5$).\n' +
        'Le milieu de $[S_1 S_2]$ a pour coordonnées $\\left(\\dfrac{0 + 3}{2}\\,;\\, \\dfrac{1 + 5}{2}\\right) = \\left(\\dfrac{3}{2}\\,;\\, 3\\right) = I$ !',
      agregNote:
        'Pourquoi cette symétrie parfaite ? Parce que les deux paraboles ont des coefficients dominants opposés ($+1$ et $-1$) : elles sont **symétriques l’une de l’autre par la symétrie centrale de centre $I\\!\\left(\\frac{3}{2}\\,;\\, 3\\right)$** (vérifiez que $f(3 - x) + g(x) = 6$ pour tout $x \\in \\mathbb{R}$ !), donc toute tangente commune passe nécessairement par $I$ !'
    },

    // -------------------------------------------------------------------------
    // 1re-3 : Applications de la dérivation
    // -------------------------------------------------------------------------
    {
      id: 'ex-1re-3-3',
      level: '1re',
      chapterId: '1re-3',
      title: 'Étude complète de la fraction rationnelle $f(x) = \\frac{x^2 + x + 1}{x}$',
      difficulty: 2,
      duration: '20 min',
      tags: ['Variations', 'Fraction rationnelle', 'Extrema locaux'],
      statement:
        'On considère la fonction $f$ définie sur $\\mathbb{R}^* = ]-\\infty\\,;\\, 0[ \\cup ]0\\,;\\, +\\infty[$ par :\n' +
        '$$\n' +
        'f(x) = \\frac{x^2 + x + 1}{x}.\n' +
        '$$\n\n' +
        '1. Montrer que pour tout $x \\in \\mathbb{R}^*$, $f(x) = x + 1 + \\dfrac{1}{x}$.\n\n' +
        '2. Calculer $f\'(x)$ à partir de cette nouvelle écriture, la mettre au même dénominateur puis la factoriser.\n\n' +
        '3. Étudier le signe de $f\'(x)$ sur $\\mathbb{R}^*$ et dresser le tableau complet des variations de $f$ (en précisant les extrema locaux).\n\n' +
        '4. On observe que le maximum local de $f$ est **strictement inférieur** à son minimum local ! Expliquer clairement pourquoi ce phénomène n’est nullement contradictoire.\n\n' +
        '5. Étudier la position relative de la courbe $\\mathcal{C}_f$ par rapport à la droite $(D)$ d’équation $y = x + 1$.',
      hints: [
        'Séparer la fraction terme par terme : $\\dfrac{x^2 + x + 1}{x} = \\dfrac{x^2}{x} + \\dfrac{x}{x} + \\dfrac{1}{x}$ rend la dérivation instantanée ($1 - \\dfrac{1}{x^2}$) et évite la formule du quotient !',
        'Pour la question 4, regarder le domaine de définition $\\mathbb{R}^* = ]-\\infty\\,;\\, 0[ \\cup ]0\\,;\\, +\\infty[$ : ce n’est pas un seul intervalle (valeur interdite en $0$).'
      ],
      solution:
        '**1. Décomposition de $f(x)$**\n\n' +
        'Pour tout réel $x \\neq 0$ :\n' +
        '$$\n' +
        'f(x) = \\frac{x^2}{x} + \\frac{x}{x} + \\frac{1}{x} = x + 1 + \\frac{1}{x}.\n' +
        '$$\n\n' +
        '**2. Calcul et factorisation de $f\'(x)$**\n\n' +
        '$f$ est dérivable sur $]-\\infty\\,;\\, 0[$ et sur $]0\\,;\\, +\\infty[$ comme somme de fonctions dérivables :\n' +
        '$$\n' +
        'f\'(x) = 1 + 0 - \\frac{1}{x^2} = \\frac{x^2 - 1}{x^2} = \\frac{(x - 1)(x + 1)}{x^2}.\n' +
        '$$\n\n' +
        '**3. Signe de $f\'(x)$ et tableau de variations**\n\n' +
        'Pour tout $x \\in \\mathbb{R}^*$, $x^2 > 0$, donc $f\'(x)$ est du signe du trinôme $x^2 - 1 = (x - 1)(x + 1)$ (positif à l’extérieur des racines $-1$ et $1$, négatif entre) :\n' +
        '- sur $]-\\infty\\,;\\, -1[$ : $f\'(x) > 0$ ($f$ strictement croissante) ;\n' +
        '- sur $]-1\\,;\\, 0[$ : $f\'(x) < 0$ ($f$ strictement décroissante) ;\n' +
        '- sur $]0\\,;\\, 1[$ : $f\'(x) < 0$ ($f$ strictement décroissante) ;\n' +
        '- sur $]1\\,;\\, +\\infty[$ : $f\'(x) > 0$ ($f$ strictement croissante).\n\n' +
        'Calculons les images aux points critiques :\n' +
        '- En $x = -1$ : **$f(-1) = -1 + 1 + (-1) = -1$** (**maximum local**, et même maximum sur $]-\\infty\\,;\\, 0[$) ;\n' +
        '- En $x = 1$ : **$f(1) = 1 + 1 + 1 = 3$** (**minimum local**, et même minimum sur $]0\\,;\\, +\\infty[$).\n\n' +
        '**4. Explication du paradoxe apparent ($-1 < 3$)**\n\n' +
        'Un extremum **local** ne compare les valeurs de $f$ que sur un petit voisinage autour du point critique (ou sur la composante connexe du domaine contenant ce point).\n' +
        'Ici, à cause de la valeur interdite $x = 0$, la courbe est scindée en deux branches totalement séparées : sur $]-\\infty\\,;\\, 0[$, toutes les valeurs de $f(x)$ sont $\\le -1$, tandis que sur $]0\\,;\\, +\\infty[$, toutes les valeurs sont $\\ge 3$. Il n’y a donc aucune contradiction à ce que le maximum de la branche gauche ($-1$) soit inférieur au minimum de la branche droite ($3$).\n\n' +
        '**5. Position relative de $\\mathcal{C}_f$ et $(D) : y = x + 1$**\n\n' +
        'Pour tout $x \\in \\mathbb{R}^*$ :\n' +
        '$$\n' +
        'f(x) - (x + 1) = \\frac{1}{x}.\n' +
        '$$\n' +
        '- Pour $x > 0$, $\\dfrac{1}{x} > 0$ : **$\\mathcal{C}_f$ est strictement au-dessus de $(D)$** sur $]0\\,;\\, +\\infty[$.\n' +
        '- Pour $x < 0$, $\\dfrac{1}{x} < 0$ : **$\\mathcal{C}_f$ est strictement au-dessous de $(D)$** sur $]-\\infty\\,;\\, 0[$.',
      agregNote:
        'La question 5 illustre le concept d’**asymptote oblique** : lorsque $|x|$ devient très grand, l’écart $\\frac{1}{x}$ tend vers $0$, si bien que la courbe $\\mathcal{C}_f$ se rapproche indéfiniment de la droite $y = x + 1$. Notez aussi que sur $]0\\,;\\, +\\infty[$, $f(x) \\ge 3$ prouve l’inégalité classique $x + \\frac{1}{x} \\ge 2$ !'
    },
    {
      id: 'ex-1re-3-4',
      level: '1re',
      chapterId: '1re-3',
      title: 'Démonstration d’inégalités par étude de fonction',
      difficulty: 2,
      duration: '18 min',
      tags: ['Inégalités', 'Dérivation', 'Minimum'],
      statement:
        '1. Démontrer, par l’étude des variations d’une fonction bien choisie, que pour tout réel $x \\ge 0$ :\n' +
        '$$\n' +
        'x^3 - 3x + 2 \\ge 0,\n' +
        '$$\n' +
        'et préciser pour quelle(s) valeur(s) de $x \\ge 0$ il y a égalité.\n\n' +
        '2. Démontrer par la même méthode que pour tout réel $x > 0$ :\n' +
        '$$\n' +
        '\\sqrt{x} \\le \\frac{x + 1}{2},\n' +
        '$$\n' +
        'et préciser le cas d’égalité.\n\n' +
        '3. **Application (inégalité arithmético-géométrique) :** à l’aide de la question 2, démontrer que pour tous réels strictement positifs $a$ et $b$,\n' +
        '$$\n' +
        '\\sqrt{ab} \\le \\frac{a + b}{2}.\n' +
        '$$',
      hints: [
        'Pour prouver une inégalité du type $A(x) \\ge B(x)$ sur un intervalle $I$, introduire la fonction différence $d(x) = A(x) - B(x)$, étudier ses variations sur $I$ et montrer que son **minimum** est supérieur ou égal à $0$ !',
        'Pour la question 3, appliquer l’inégalité de la question 2 au réel strictement positif $x = \\dfrac{a}{b}$, puis multiplier les deux membres par $b > 0$ !'
      ],
      solution:
        '**1. Preuve de $x^3 - 3x + 2 \\ge 0$ sur $[0\\,;\\, +\\infty[$**\n\n' +
        'Considérons la fonction polynôme $f$ définie sur $[0\\,;\\, +\\infty[$ par $f(x) = x^3 - 3x + 2$.\n' +
        '$f$ est dérivable sur $[0\\,;\\, +\\infty[$ et pour tout $x \\ge 0$ :\n' +
        '$$\n' +
        'f\'(x) = 3x^2 - 3 = 3(x^2 - 1) = 3(x - 1)(x + 1).\n' +
        '$$\n' +
        'Comme $3(x + 1) > 0$ sur $[0\\,;\\, +\\infty[$, $f\'(x)$ est du signe de $x - 1$ :\n' +
        '- sur $[0\\,;\\, 1[$, $f\'(x) < 0$ ($f$ strictement décroissante) ;\n' +
        '- $f\'(1) = 0$ ;\n' +
        '- sur $]1\\,;\\, +\\infty[$, $f\'(x) > 0$ ($f$ strictement croissante).\n\n' +
        '$f$ admet donc un **minimum global unique sur $[0\\,;\\, +\\infty[$** atteint en $x = 1$, de valeur :\n' +
        '$$\n' +
        'f(1) = 1^3 - 3(1) + 2 = 0.\n' +
        '$$\n' +
        'Par conséquent, pour tout $x \\ge 0$, $f(x) \\ge f(1) = 0$, soit **$x^3 - 3x + 2 \\ge 0$**, avec égalité **si et seulement si $x = 1$**.\n' +
        '*(Vérification algébrique : $x^3 - 3x + 2 = (x - 1)^2(x + 2)$, manifestement $\\ge 0$ pour $x \\ge 0$ !)*\n\n' +
        '**2. Preuve de $\\sqrt{x} \\le \\dfrac{x + 1}{2}$ sur $]0\\,;\\, +\\infty[$**\n\n' +
        'Définissons la fonction différence $g(x) = \\dfrac{x + 1}{2} - \\sqrt{x}$ sur $]0\\,;\\, +\\infty[$.\n' +
        '$g$ est dérivable sur $]0\\,;\\, +\\infty[$ et pour tout $x > 0$ :\n' +
        '$$\n' +
        'g\'(x) = \\frac{1}{2} - \\frac{1}{2\\sqrt{x}} = \\frac{\\sqrt{x} - 1}{2\\sqrt{x}}.\n' +
        '$$\n' +
        'Comme $2\\sqrt{x} > 0$, $g\'(x)$ est du signe de $\\sqrt{x} - 1$ (par stricte croissance de la fonction racine carrée) :\n' +
        '- sur $]0\\,;\\, 1[$, $\\sqrt{x} < 1$, donc $g\'(x) < 0$ ($g$ strictement décroissante) ;\n' +
        '- en $x = 1$, $g\'(1) = 0$ ;\n' +
        '- sur $]1\\,;\\, +\\infty[$, $\\sqrt{x} > 1$, donc $g\'(x) > 0$ ($g$ strictement croissante).\n\n' +
        '$g$ admet donc un **minimum global unique sur $]0\\,;\\, +\\infty[$** atteint en $x = 1$, égal à $g(1) = \\dfrac{1 + 1}{2} - \\sqrt{1} = 0$.\n' +
        'Ainsi, pour tout $x > 0$, $g(x) \\ge 0$, c’est-à-dire **$\\sqrt{x} \\le \\dfrac{x + 1}{2}$**, avec égalité **si et seulement si $x = 1$**.\n\n' +
        '**3. Inégalité arithmético-géométrique pour $a > 0$ et $b > 0$**\n\n' +
        'Posons $x = \\dfrac{a}{b} > 0$. D’après la question 2 :\n' +
        '$$\n' +
        '\\sqrt{\\frac{a}{b}} \\le \\frac{\\frac{a}{b} + 1}{2}.\n' +
        '$$\n' +
        'Multiplions les deux membres par $b > 0$ (ce qui conserve le sens de l’inégalité) :\n' +
        '$$\n' +
        'b\\sqrt{\\frac{a}{b}} \\le b \\cdot \\frac{\\frac{a}{b} + 1}{2} \\iff \\sqrt{b^2 \\cdot \\frac{a}{b}} \\le \\frac{a + b}{2} \\iff \\sqrt{ab} \\le \\frac{a + b}{2},\n' +
        '$$\n' +
        'avec égalité si et seulement si $\\dfrac{a}{b} = 1$, c’est-à-dire $a = b$.',
      agregNote:
        'Démontrer une inégalité par étude d’une fonction auxiliaire est l’un des gestes les plus féconds de toute l’analyse. Remarquez la subtilité de la question 2 : géométriquement, $y = \\frac{x + 1}{2}$ est précisément la **tangente** à la courbe de $x \\mapsto \\sqrt{x}$ au point d’abscisse $1$ (concavité de la fonction racine carrée, étudiée en Terminale !).'
    },
    {
      id: 'ex-1re-3-5',
      level: '1re',
      chapterId: '1re-3',
      title: 'Optimisation : rectangle d’aire maximale inscrit sous une parabole',
      difficulty: 3,
      duration: '22 min',
      tags: ['Optimisation', 'Dérivation', 'Parabole'],
      statement:
        'Dans un repère orthonormé, on considère la parabole $\\mathcal{P}$ d’équation $y = 12 - x^2$ pour $x \\in [-2\\sqrt{3}\\,;\\, 2\\sqrt{3}]$.\n' +
        'Pour tout réel $x \\in [0\\,;\\, 2\\sqrt{3}]$, on construit le rectangle $MNPQ$ inscrit sous la parabole tel que :\n' +
        '- $M(-x\\,;\\, 0)$ et $N(x\\,;\\, 0)$ appartiennent à l’axe des abscisses ;\n' +
        '- $P(x\\,;\\, 12 - x^2)$ et $Q(-x\\,;\\, 12 - x^2)$ appartiennent à la parabole $\\mathcal{P}$.\n\n' +
        '1. Justifier que pour tout $x \\in [0\\,;\\, 2\\sqrt{3}]$, la parabole est située au-dessus de l’axe des abscisses, puis exprimer l’aire $\\mathcal{A}(x)$ du rectangle $MNPQ$ en fonction de $x$.\n\n' +
        '2. Calculer $\\mathcal{A}\'(x)$, étudier son signe sur $[0\\,;\\, 2\\sqrt{3}]$ et dresser le tableau de variations complet de $\\mathcal{A}$.\n\n' +
        '3. En déduire les dimensions exactes (largeur et hauteur) du rectangle d’aire maximale, ainsi que la valeur exacte de cette aire maximale.\n\n' +
        '4. **Généralisation :** on remplace $12$ par un réel strictement positif quelconque $k$ (parabole $y = k - x^2$). Démontrer que le rectangle d’aire maximale possède toujours une hauteur égale aux **$\\dfrac{2}{3}$** de la hauteur maximale $k$ de la parabole !',
      hints: [
        'Ne pas oublier que la base du rectangle va de $-x$ à $+x$ : sa largeur vaut **$2x$** (et non $x$ !), et sa hauteur vaut $12 - x^2$.',
        'Pour la question 4, dériver $\\mathcal{A}_k(x) = 2x(k - x^2) = 2kx - 2x^3$ par rapport à $x$ (en traitant $k$ comme une constante positive) et trouver $x_0^2$ sans même avoir besoin de prendre la racine pour calculer $k - x_0^2$ !'
      ],
      solution:
        '**1. Domaine et expression de l’aire $\\mathcal{A}(x)$**\n\n' +
        'Pour tout $x \\in [0\\,;\\, 2\\sqrt{3}]$, on a $0 \\le x^2 \\le (2\\sqrt{3})^2 = 12$, donc $12 - x^2 \\ge 0$ : l’ordonnée des points $P$ et $Q$ est bien positive ou nulle.\n' +
        'Les dimensions du rectangle $MNPQ$ sont :\n' +
        '- largeur $MN = x - (-x) = 2x$ ;\n' +
        '- hauteur $NP = 12 - x^2$.\n' +
        'Son aire vaut donc :\n' +
        '$$\n' +
        '\\mathcal{A}(x) = 2x(12 - x^2) = 24x - 2x^3.\n' +
        '$$\n\n' +
        '**2. Dérivée et variations de $\\mathcal{A}$ sur $[0\\,;\\, 2\\sqrt{3}]$**\n\n' +
        '$\\mathcal{A}$ est une fonction polynôme, donc dérivable sur $[0\\,;\\, 2\\sqrt{3}]$ :\n' +
        '$$\n' +
        '\\mathcal{A}\'(x) = 24 - 6x^2 = 6(4 - x^2) = 6(2 - x)(2 + x).\n' +
        '$$\n' +
        'Sur $[0\\,;\\, 2\\sqrt{3}]$, on a $6(2 + x) > 0$, et comme $2 < 2\\sqrt{3} \\approx 3{,}46$, $\\mathcal{A}\'(x)$ est du signe de $2 - x$ :\n' +
        '- sur $[0\\,;\\, 2[$ : $\\mathcal{A}\'(x) > 0$ ($\\mathcal{A}$ strictement croissante, de $\\mathcal{A}(0) = 0$ à $\\mathcal{A}(2)$) ;\n' +
        '- en $x = 2$ : $\\mathcal{A}\'(2) = 0$ ;\n' +
        '- sur $]2\\,;\\, 2\\sqrt{3}]$ : $\\mathcal{A}\'(x) < 0$ ($\\mathcal{A}$ strictement décroissante, de $\\mathcal{A}(2)$ à $\\mathcal{A}(2\\sqrt{3}) = 0$).\n\n' +
        '**3. Dimensions et aire maximale**\n\n' +
        'L’aire atteint son **maximum global unique** en **$x_0 = 2$** :\n' +
        '- largeur optimale : $MN = 2x_0 = 4$ ;\n' +
        '- hauteur optimale : $NP = 12 - 2^2 = 8$ ;\n' +
        '- **aire maximale : $\\mathcal{A}(2) = 4 \\times 8 = 32$ unités d’aire**.\n\n' +
        '**4. Généralisation à $y = k - x^2$ ($k > 0$)**\n\n' +
        'Sur $[0\\,;\\, \\sqrt{k}]$, l’aire du rectangle vaut $\\mathcal{A}_k(x) = 2x(k - x^2) = 2kx - 2x^3$, de dérivée :\n' +
        '$$\n' +
        '\\mathcal{A}_k\'(x) = 2k - 6x^2 = 2(k - 3x^2).\n' +
        '$$\n' +
        'Sur $[0\\,;\\, \\sqrt{k}]$, cette dérivée s’annule en l’unique valeur $x_0 = \\sqrt{\\dfrac{k}{3}} \\in ]0\\,;\\, \\sqrt{k}[$, en passant du signe $+$ au signe $-$.\n' +
        'L’aire est donc maximale pour $x_0^2 = \\dfrac{k}{3}$, ce qui correspond à une hauteur optimale :\n' +
        '$$\n' +
        'h_0 = k - x_0^2 = k - \\frac{k}{3} = \\frac{2}{3}k,\n' +
        '$$\n' +
        'soit exactement les **deux tiers** de la hauteur maximale $k$ de la parabole (pour $k = 12$, on retrouve bien $h_0 = \\dfrac{2}{3} \\times 12 = 8$ !).',
      agregNote:
        'En Terminale, le calcul intégral vous montrera que l’aire totale sous l’arche parabolique $y = k - x^2$ vaut $\\frac{4}{3}k\\sqrt{k}$, tandis que le rectangle optimal a pour aire $\\frac{4}{3\\sqrt{3}}k\\sqrt{k}$ : le rectangle maximal occupe donc toujours une fraction universelle de $\\frac{1}{\\sqrt{3}} \\approx 57{,}7\\,\\%$ de l’aire sous la parabole !'
    },
    {
      id: 'ex-1re-3-6',
      level: '1re',
      chapterId: '1re-3',
      title: 'Principe de Fermat et démonstration de la loi de Snell-Descartes (Défi Majorant)',
      difficulty: 4,
      duration: '30 min',
      tags: ['Optimisation', 'Physique', 'Taux d’accroissement', 'Défi Majorant'],
      statement:
        'Selon le **principe de Fermat** (1657), un rayon lumineux allant d’un point $A$ (dans un milieu $1$ où la lumière se propage à la vitesse $v_1 > 0$) à un point $B$ (dans un milieu $2$ où sa vitesse est $v_2 > 0$) séparés par un dioptre plan suit le trajet qui **minimise le temps total de parcours**.\n\n' +
        'Dans un repère orthonormé, l’axe des abscisses $(Ox)$ représente la frontière entre les deux milieux ; on donne $A(0\\,;\\, a)$ et $B(L\\,;\\, -b)$ avec $a > 0$, $b > 0$ et $L > 0$. Le rayon traverse la frontière au point $M(x\\,;\\, 0)$ avec $x \\in [0\\,;\\, L]$.\n\n' +
        '1. Exprimer les distances $AM$ et $MB$ en fonction de $x$, puis montrer que la durée de parcours $T(x)$ du trajet $A \\to M \\to B$ vaut :\n' +
        '$$\n' +
        'T(x) = \\frac{\\sqrt{x^2 + a^2}}{v_1} + \\frac{\\sqrt{(L - x)^2 + b^2}}{v_2}.\n' +
        '$$\n\n' +
        '2. **Lemme de dérivation (par le taux d’accroissement) :** soit $\\varphi(x) = \\sqrt{x^2 + a^2}$ sur $\\mathbb{R}$. En multipliant le taux d’accroissement $\\dfrac{\\varphi(x + h) - \\varphi(x)}{h}$ par la quantité conjuguée, démontrer que pour tout $x \\in \\mathbb{R}$,\n' +
        '$$\n' +
        '\\varphi\'(x) = \\frac{x}{\\sqrt{x^2 + a^2}}.\n' +
        '$$\n' +
        'Par un calcul analogue, admettre (ou vérifier) que la dérivée de $\\psi(x) = \\sqrt{(L - x)^2 + b^2}$ est $\\psi\'(x) = \\dfrac{-(L - x)}{\\sqrt{(L - x)^2 + b^2}}$.\n\n' +
        '3. En déduire l’expression de $T\'(x)$ pour tout $x \\in [0\\,;\\, L]$. En écrivant pour $x > 0$ que $\\dfrac{x}{\\sqrt{x^2 + a^2}} = \\dfrac{1}{\\sqrt{1 + \\frac{a^2}{x^2}}}$, justifier que la fonction $T\'$ est **strictement croissante** sur $[0\\,;\\, L]$.\n\n' +
        '4. Déterminer le signe de $T\'(0)$ et de $T\'(L)$. En admettant qu’il existe un unique $x_0 \\in ]0\\,;\\, L[$ tel que $T\'(x_0) = 0$, en déduire le signe de $T\'(x)$ et justifier que $T$ atteint son **minimum global** en $x_0$.\n\n' +
        '5. On note $i_1$ l’angle d’incidence (entre $[AM]$ et la verticale passant par $M$) et $i_2$ l’angle de réfraction (entre $[MB]$ et cette même verticale). Exprimer $\\sin(i_1)$ et $\\sin(i_2)$ en fonction de $x_0$, $a$, $L$ et $b$, puis conclure qu’au temps minimal :\n' +
        '$$\n' +
        '\\frac{\\sin(i_1)}{v_1} = \\frac{\\sin(i_2)}{v_2}, \\qquad \\text{soit} \\qquad n_1 \\sin(i_1) = n_2 \\sin(i_2)\n' +
        '$$\n' +
        'où $n_k = \\dfrac{c}{v_k}$ désigne l’indice de réfraction du milieu $k$ ($c$ vitesse de la lumière dans le vide).',
      hints: [
        'Dans le lemme de la question 2, utiliser $(\\sqrt{U} - \\sqrt{V})(\\sqrt{U} + \\sqrt{V}) = U - V$ : au numérateur, $((x + h)^2 + a^2) - (x^2 + a^2) = 2xh + h^2 = h(2x + h)$, ce qui se simplifie aussitôt par $h$ !',
        'Pour la question 5, projeter orthogonalement $A$ en $H_1(0\\,;\\, 0)$ et $B$ en $H_2(L\\,;\\, 0)$ : dans les triangles rectangles $AH_1 M$ et $BH_2 M$, les angles alternes-internes donnent $\\sin(i_1) = \\dfrac{x_0}{AM}$ et $\\sin(i_2) = \\dfrac{L - x_0}{MB}$ !'
      ],
      solution:
        '**1. Temps de parcours $T(x)$**\n\n' +
        'Dans le repère orthonormé, $AM = \\sqrt{(x - 0)^2 + (0 - a)^2} = \\sqrt{x^2 + a^2}$ et $MB = \\sqrt{(L - x)^2 + (-b - 0)^2} = \\sqrt{(L - x)^2 + b^2}$.\n' +
        'Comme $\\text{temps} = \\dfrac{\\text{distance}}{\\text{vitesse}}$, la durée totale vaut :\n' +
        '$$\n' +
        'T(x) = \\frac{AM}{v_1} + \\frac{MB}{v_2} = \\frac{\\sqrt{x^2 + a^2}}{v_1} + \\frac{\\sqrt{(L - x)^2 + b^2}}{v_2}.\n' +
        '$$\n\n' +
        '**2. Lemme de dérivation de $\\varphi(x) = \\sqrt{x^2 + a^2}$**\n\n' +
        'Fixons $x \\in \\mathbb{R}$. Pour tout $h \\neq 0$, multiplions numérateur et dénominateur par la quantité conjuguée strictement positive $\\sqrt{(x + h)^2 + a^2} + \\sqrt{x^2 + a^2}$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\frac{\\varphi(x + h) - \\varphi(x)}{h} &= \\frac{\\big((x + h)^2 + a^2\\big) - (x^2 + a^2)}{h\\left(\\sqrt{(x + h)^2 + a^2} + \\sqrt{x^2 + a^2}\\right)} \\\\\n' +
        '&= \\frac{2xh + h^2}{h\\left(\\sqrt{(x + h)^2 + a^2} + \\sqrt{x^2 + a^2}\\right)} \\\\\n' +
        '&= \\frac{2x + h}{\\sqrt{(x + h)^2 + a^2} + \\sqrt{x^2 + a^2}}.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Lorsque $h \\to 0$, le numérateur tend vers $2x$ et le dénominateur vers $2\\sqrt{x^2 + a^2} > 0$, d’où :\n' +
        '$$\n' +
        '\\varphi\'(x) = \\frac{2x}{2\\sqrt{x^2 + a^2}} = \\frac{x}{\\sqrt{x^2 + a^2}}.\n' +
        '$$\n' +
        'De même, comme $\\psi(x) = \\sqrt{(L - x)^2 + b^2}$ s’obtient en remplaçant $x$ par $L - x$ (de coefficient $-1$) et $a$ par $b$, sa dérivée vaut $\\psi\'(x) = \\dfrac{-(L - x)}{\\sqrt{(L - x)^2 + b^2}}$.\n\n' +
        '**3. Expression et stricte croissance de $T\'$**\n\n' +
        'Par linéarité de la dérivation, pour tout $x \\in [0\\,;\\, L]$ :\n' +
        '$$\n' +
        'T\'(x) = \\frac{1}{v_1} \\cdot \\frac{x}{\\sqrt{x^2 + a^2}} - \\frac{1}{v_2} \\cdot \\frac{L - x}{\\sqrt{(L - x)^2 + b^2}}.\n' +
        '$$\n' +
        '- Sur $]0\\,;\\, L]$, en divisant numérateur et dénominateur par $x > 0$, on a $\\dfrac{x}{\\sqrt{x^2 + a^2}} = \\dfrac{1}{\\sqrt{1 + a^2/x^2}}$. Quand $x$ augmente, $a^2/x^2$ diminue strictement, donc $\\sqrt{1 + a^2/x^2}$ diminue strictement, et son inverse augmente strictement (et vaut $0$ en $x = 0$, inférieur aux valeurs positives sur $]0\\,;\\, L]$). Le premier terme de $T\'(x)$ est donc **strictement croissant** sur $[0\\,;\\, L]$.\n' +
        '- Par le même argument appliqué à $u = L - x$ (qui décroît strictement quand $x$ croît), $\\dfrac{L - x}{\\sqrt{(L - x)^2 + b^2}}$ est strictement décroissant, donc $-\\dfrac{1}{v_2} \\cdot \\dfrac{L - x}{\\sqrt{(L - x)^2 + b^2}}$ est **strictement croissant**.\n' +
        'Somme de deux fonctions strictement croissantes, **$T\'$ est strictement croissante sur $[0\\,;\\, L]$**.\n\n' +
        '**4. Existence et caractérisation du minimum global**\n\n' +
        'Calculons $T\'$ aux bornes :\n' +
        '$$\n' +
        'T\'(0) = 0 - \\frac{L}{v_2\\sqrt{L^2 + b^2}} < 0 \\qquad \\text{et} \\qquad T\'(L) = \\frac{L}{v_1\\sqrt{L^2 + a^2}} - 0 > 0.\n' +
        '$$\n' +
        'Puisque $T\'$ est strictement croissante sur $[0\\,;\\, L]$ et s’annule en l’unique point $x_0 \\in ]0\\,;\\, L[$ :\n' +
        '- sur $[0\\,;\\, x_0[$, $T\'(x) < T\'(x_0) = 0$ ($T$ strictement décroissante) ;\n' +
        '- sur $]x_0\\,;\\, L]$, $T\'(x) > T\'(x_0) = 0$ ($T$ strictement croissante).\n' +
        'La fonction $T$ atteint donc son **minimum global unique** sur $[0\\,;\\, L]$ en $x_0$, caractérisé par $T\'(x_0) = 0$.\n\n' +
        '**5. Loi de Snell-Descartes**\n\n' +
        'Dans le triangle rectangle $OAM$ (rectangle en $O(0\\,;\\, 0)$), l’angle $\\widehat{OAM}$ est alterne-interne avec l’angle d’incidence $i_1$, donc :\n' +
        '$$\n' +
        '\\sin(i_1) = \\frac{OM}{AM} = \\frac{x_0}{\\sqrt{x_0^2 + a^2}}.\n' +
        '$$\n' +
        'De même, dans le triangle rectangle en $H_2(L\\,;\\, 0)$ de sommets $B, H_2, M$, l’angle en $B$ vaut $i_2$, d’où :\n' +
        '$$\n' +
        '\\sin(i_2) = \\frac{MH_2}{MB} = \\frac{L - x_0}{\\sqrt{(L - x_0)^2 + b^2}}.\n' +
        '$$\n' +
        'L’équation d’optimalité $T\'(x_0) = 0$ s’écrit alors exactement :\n' +
        '$$\n' +
        '\\frac{\\sin(i_1)}{v_1} - \\frac{\\sin(i_2)}{v_2} = 0 \\iff \\frac{\\sin(i_1)}{v_1} = \\frac{\\sin(i_2)}{v_2}.\n' +
        '$$\n' +
        'En multipliant les deux membres par la célérité $c$ de la lumière dans le vide et en posant $n_1 = \\dfrac{c}{v_1}$ et $n_2 = \\dfrac{c}{v_2}$, on retrouve la célèbre **loi de la réfraction de Snell-Descartes** :\n' +
        '$$\n' +
        'n_1 \\sin(i_1) = n_2 \\sin(i_2).\n' +
        '$$',
      agregNote:
        'Un monument de l’histoire des sciences : la lumière « calcule » un minimum par dérivation ! En Terminale, le **Théorème des Valeurs Intermédiaires (TVI)** vous permettra de démontrer rigoureusement l’existence de $x_0$ admise à la question 4, et la dérivée composée $(\\sqrt{u})\' = \\frac{u\'}{2\\sqrt{u}}$ réduira le lemme 2 à une seule ligne.'
    },

    // -------------------------------------------------------------------------
    // 1re-4 : Fonction exponentielle
    // -------------------------------------------------------------------------
    {
      id: 'ex-1re-4-3',
      level: '1re',
      chapterId: '1re-4',
      title: 'Simplifications algébriques, équations et inéquations exponentielles',
      difficulty: 1,
      duration: '16 min',
      tags: ['Exponentielle', 'Calcul algébrique', 'Équations et inéquations'],
      statement:
        '1. Simplifier au maximum les expressions suivantes pour tout réel $x$ :\n' +
        '- $A(x) = \\dfrac{\\mathrm{e}^{2x + 1} \\times (\\mathrm{e}^{-x})^3}{\\mathrm{e}^{1 - x}}$\n' +
        '- $B(x) = (\\mathrm{e}^x + \\mathrm{e}^{-x})^2 - (\\mathrm{e}^x - \\mathrm{e}^{-x})^2$\n' +
        '- $C(x) = \\dfrac{\\mathrm{e}^{2x} - 1}{\\mathrm{e}^x + 1}$\n\n' +
        '2. Résoudre dans $\\mathbb{R}$ les équations suivantes :\n' +
        '- $(E_1) : \\mathrm{e}^{x^2} = \\mathrm{e}^{5x - 6}$\n' +
        '- $(E_2) : \\mathrm{e}^{2x + 3} \\times \\mathrm{e}^{-x} = \\dfrac{1}{\\mathrm{e}}$\n' +
        '- $(E_3) : (\\mathrm{e}^x - 1)(\\mathrm{e}^x + 4) = 0$\n\n' +
        '3. Résoudre dans $\\mathbb{R}$ les inéquations suivantes :\n' +
        '- $(I_1) : \\mathrm{e}^{3 - 2x} < \\mathrm{e}$\n' +
        '- $(I_2) : (2x - 6)\\mathrm{e}^{-x} \\le 0$\n' +
        '- $(I_3) : \\mathrm{e}^{2x} - \\mathrm{e}^x \\ge 0$',
      hints: [
        'Pour $B(x)$ et $C(x)$, reconnaître les identités remarquables : $(u + v)^2 - (u - v)^2 = 4uv$ et $\\mathrm{e}^{2x} - 1 = (\\mathrm{e}^x)^2 - 1^2 = (\\mathrm{e}^x - 1)(\\mathrm{e}^x + 1)$ !',
        'Ne jamais oublier que pour tout réel $t$, $\\mathrm{e}^t > 0$ : ainsi $\\mathrm{e}^x + 4 > 4 > 0$ ne s’annule jamais, et dans $(I_2)$ on peut directement simplifier par $\\mathrm{e}^{-x} > 0$ sans changer le sens de l’inégalité !'
      ],
      solution:
        '**1. Simplifications algébriques (pour tout $x \\in \\mathbb{R}$)**\n\n' +
        '- Pour $A(x)$, utilisons $(\\mathrm{e}^a)^n = \\mathrm{e}^{na}$, $\\mathrm{e}^a \\mathrm{e}^b = \\mathrm{e}^{a+b}$ et $\\dfrac{\\mathrm{e}^a}{\\mathrm{e}^b} = \\mathrm{e}^{a-b}$ :\n' +
        '$$\n' +
        'A(x) = \\frac{\\mathrm{e}^{2x + 1} \\times \\mathrm{e}^{-3x}}{\\mathrm{e}^{1 - x}} = \\frac{\\mathrm{e}^{2x + 1 - 3x}}{\\mathrm{e}^{1 - x}} = \\frac{\\mathrm{e}^{1 - x}}{\\mathrm{e}^{1 - x}} = 1.\n' +
        '$$\n' +
        '- Pour $B(x)$, développons (ou utilisons $a^2 - b^2$) en rappelant $\\mathrm{e}^x \\mathrm{e}^{-x} = \\mathrm{e}^0 = 1$ :\n' +
        '$$\n' +
        'B(x) = (\\mathrm{e}^{2x} + 2 + \\mathrm{e}^{-2x}) - (\\mathrm{e}^{2x} - 2 + \\mathrm{e}^{-2x}) = 4.\n' +
        '$$\n' +
        '- Pour $C(x)$, comme $\\mathrm{e}^x + 1 > 1 > 0$ et $\\mathrm{e}^{2x} - 1 = (\\mathrm{e}^x)^2 - 1 = (\\mathrm{e}^x - 1)(\\mathrm{e}^x + 1)$ :\n' +
        '$$\n' +
        'C(x) = \\frac{(\\mathrm{e}^x - 1)(\\mathrm{e}^x + 1)}{\\mathrm{e}^x + 1} = \\mathrm{e}^x - 1.\n' +
        '$$\n\n' +
        '**2. Résolution des équations**\n\n' +
        'Par stricte croissance de la fonction exponentielle, $\\mathrm{e}^a = \\mathrm{e}^b \\iff a = b$ :\n' +
        '- **$(E_1)$ :** $\\mathrm{e}^{x^2} = \\mathrm{e}^{5x - 6} \\iff x^2 = 5x - 6 \\iff x^2 - 5x + 6 = 0 \\iff (x - 2)(x - 3) = 0$.\n' +
        '  D’où **$\\mathcal{S}_1 = \\{2\\,;\\, 3\\}$**.\n' +
        '- **$(E_2)$ :** $\\mathrm{e}^{2x + 3 - x} = \\mathrm{e}^{-1} \\iff \\mathrm{e}^{x + 3} = \\mathrm{e}^{-1} \\iff x + 3 = -1 \\iff x = -4$.\n' +
        '  D’où **$\\mathcal{S}_2 = \\{-4\\}$**.\n' +
        '- **$(E_3)$ :** un produit est nul si et seulement si l’un de ses facteurs est nul. Or, pour tout $x \\in \\mathbb{R}$, $\\mathrm{e}^x > 0$ donc $\\mathrm{e}^x + 4 > 4 > 0$ (jamais nul).\n' +
        '  Ainsi $(E_3) \\iff \\mathrm{e}^x - 1 = 0 \\iff \\mathrm{e}^x = \\mathrm{e}^0 \\iff x = 0$. D’où **$\\mathcal{S}_3 = \\{0\\}$**.\n\n' +
        '**3. Résolution des inéquations**\n\n' +
        'Par stricte croissance de $\\exp$, $\\mathrm{e}^a < \\mathrm{e}^b \\iff a < b$ :\n' +
        '- **$(I_1)$ :** $\\mathrm{e}^{3 - 2x} < \\mathrm{e}^1 \\iff 3 - 2x < 1 \\iff -2x < -2 \\iff x > 1$. D’où **$\\mathcal{S}\'_1 = ]1\\,;\\, +\\infty[$**.\n' +
        '- **$(I_2)$ :** comme $\\mathrm{e}^{-x} > 0$ pour tout $x \\in \\mathbb{R}$, on divise par $\\mathrm{e}^{-x}$ sans changer le sens :\n' +
        '  $(2x - 6)\\mathrm{e}^{-x} \\le 0 \\iff 2x - 6 \\le 0 \\iff x \\le 3$. D’où **$\\mathcal{S}\'_2 = ]-\\infty\\,;\\, 3]$**.\n' +
        '- **$(I_3)$ :** factorisons par $\\mathrm{e}^x > 0$ :\n' +
        '  $\\mathrm{e}^{2x} - \\mathrm{e}^x \\ge 0 \\iff \\mathrm{e}^x(\\mathrm{e}^x - 1) \\ge 0 \\iff \\mathrm{e}^x - 1 \\ge 0 \\iff \\mathrm{e}^x \\ge \\mathrm{e}^0 \\iff x \\ge 0$.\n' +
        '  D’où **$\\mathcal{S}\'_3 = [0\\,;\\, +\\infty[$**.',
      agregNote:
        'Deux automatismes en or sur l’exponentielle : (1) écrire $1 = \\mathrm{e}^0$, $\\mathrm{e} = \\mathrm{e}^1$, $\\frac{1}{\\mathrm{e}} = \\mathrm{e}^{-1}$ pour comparer les exposants ; (2) **toujours factoriser** une somme ou différence d’exponentielles comme $\\mathrm{e}^{2x} - \\mathrm{e}^x = \\mathrm{e}^x(\\mathrm{e}^x - 1)$ pour exploiter la stricte positivité $\\mathrm{e}^x > 0$.'
    },
    {
      id: 'ex-1re-4-4',
      level: '1re',
      chapterId: '1re-4',
      title: 'Étude complète de la fonction $f(x) = (x^2 - 3)\\mathrm{e}^x$',
      difficulty: 2,
      duration: '20 min',
      tags: ['Exponentielle', 'Variations', 'Extrema', 'Tangente'],
      statement:
        'On considère la fonction $f$ définie sur $\\mathbb{R}$ par :\n' +
        '$$\n' +
        'f(x) = (x^2 - 3)\\mathrm{e}^x.\n' +
        '$$\n\n' +
        '1. Résoudre dans $\\mathbb{R}$ l’équation $f(x) = 0$ et dresser le tableau de signes de $f(x)$ sur $\\mathbb{R}$.\n\n' +
        '2. Justifier que $f$ est dérivable sur $\\mathbb{R}$ et démontrer que pour tout $x \\in \\mathbb{R}$ :\n' +
        '$$\n' +
        'f\'(x) = (x - 1)(x + 3)\\mathrm{e}^x.\n' +
        '$$\n\n' +
        '3. Étudier le signe de $f\'(x)$, dresser le tableau des variations de $f$ sur $\\mathbb{R}$, et préciser les valeurs exactes (puis approchées à $10^{-2}$ près) de ses extrema locaux.\n\n' +
        '4. Justifier soigneusement que $f(1) = -2\\mathrm{e}$ est en fait le **minimum global** de $f$ sur tout $\\mathbb{R}$.\n\n' +
        '5. Déterminer l’équation réduite de la tangente $T_0$ à la courbe $\\mathcal{C}_f$ au point d’abscisse $0$.',
      hints: [
        'Pour dériver $f(x) = (x^2 - 3)\\mathrm{e}^x$, utiliser $(uv)\' = u\'v + uv\'$ et **factoriser immédiatement par $\\mathrm{e}^x$** : on obtient $(x^2 + 2x - 3)\\mathrm{e}^x$, dont $1$ est racine évidente !',
        'Pour la question 4, utiliser la question 1 : sur l’intervalle $]-\\infty\\,;\\, -3]$, $x^2 - 3 > 0$ donc $f(x) > 0 > -2\\mathrm{e}$, et sur $[-3\\,;\\, +\\infty[$ le tableau de variations montre directement $f(x) \\ge f(1) = -2\\mathrm{e}$ !'
      ],
      solution:
        '**1. Racines et signe de $f(x)$ sur $\\mathbb{R}$**\n\n' +
        'Pour tout $x \\in \\mathbb{R}$, $\\mathrm{e}^x > 0$. Donc $f(x) = (x^2 - 3)\\mathrm{e}^x$ a exactement le même signe que $x^2 - 3 = (x - \\sqrt{3})(x + \\sqrt{3})$ :\n' +
        '- $f(x) = 0 \\iff x = -\\sqrt{3}$ ou $x = \\sqrt{3}$ ;\n' +
        '- $f(x) > 0$ sur $]-\\infty\\,;\\, -\\sqrt{3}[ \\cup ]\\sqrt{3}\\,;\\, +\\infty[$ ;\n' +
        '- $f(x) < 0$ sur $]-\\sqrt{3}\\,;\\, \\sqrt{3}[$.\n\n' +
        '**2. Calcul et factorisation de $f\'(x)$**\n\n' +
        '$f$ est dérivable sur $\\mathbb{R}$ comme produit de fonctions dérivables ($u(x) = x^2 - 3$ de dérivée $u\'(x) = 2x$, et $v(x) = \\mathrm{e}^x$ de dérivée $v\'(x) = \\mathrm{e}^x$) :\n' +
        '$$\n' +
        'f\'(x) = 2x\\mathrm{e}^x + (x^2 - 3)\\mathrm{e}^x = (x^2 + 2x - 3)\\mathrm{e}^x.\n' +
        '$$\n' +
        'Or $(x - 1)(x + 3) = x^2 + 3x - x - 3 = x^2 + 2x - 3$, d’où :\n' +
        '$$\n' +
        'f\'(x) = (x - 1)(x + 3)\\mathrm{e}^x.\n' +
        '$$\n\n' +
        '**3. Signe de $f\'(x)$, variations et extrema locaux**\n\n' +
        'Puisque $\\mathrm{e}^x > 0$ sur $\\mathbb{R}$, $f\'(x)$ est du signe du trinôme $(x - 1)(x + 3)$ (coefficient dominant $+1 > 0$, racines $-3$ et $1$) :\n' +
        '- sur $]-\\infty\\,;\\, -3[$ : $f\'(x) > 0$ ($f$ strictement croissante) ;\n' +
        '- sur $]-3\\,;\\, 1[$ : $f\'(x) < 0$ ($f$ strictement décroissante) ;\n' +
        '- sur $]1\\,;\\, +\\infty[$ : $f\'(x) > 0$ ($f$ strictement croissante).\n\n' +
        'Extrema locaux :\n' +
        '- **Maximum local** en $x = -3$ : **$f(-3) = ((-3)^2 - 3)\\mathrm{e}^{-3} = 6\\mathrm{e}^{-3} = \\dfrac{6}{\\mathrm{e}^3} \\approx 0{,}30$**.\n' +
        '- **Minimum local** en $x = 1$ : **$f(1) = (1^2 - 3)\\mathrm{e}^1 = -2\\mathrm{e} \\approx -5{,}44$**.\n\n' +
        '**4. Preuve que $-2\\mathrm{e}$ est le minimum global sur $\\mathbb{R}$**\n\n' +
        'Partitionnons $\\mathbb{R} = ]-\\infty\\,;\\, -3] \\cup [-3\\,;\\, +\\infty[$ :\n' +
        '- Pour tout $x \\in [-3\\,;\\, +\\infty[$, le tableau de variations montre que $f$ décroît de $-3$ à $1$ puis croît de $1$ à $+\\infty$, donc $f(x) \\ge f(1) = -2\\mathrm{e}$.\n' +
        '- Pour tout $x \\in ]-\\infty\\,;\\, -3]$, comme $-3 < -\\sqrt{3}$, la question 1 donne $f(x) > 0$, et puisque $-2\\mathrm{e} < 0$, on a a fortiori $f(x) > -2\\mathrm{e}$.\n' +
        'Ainsi, pour **tout réel $x \\in \\mathbb{R}$**, $f(x) \\ge -2\\mathrm{e} = f(1)$ : **$-2\\mathrm{e}$ est bien le minimum global de $f$ sur $\\mathbb{R}$**.\n\n' +
        '**5. Tangente $T_0$ en $x = 0$**\n\n' +
        'On calcule $f(0) = (0 - 3)\\mathrm{e}^0 = -3$ et $f\'(0) = (-1)(3)\\mathrm{e}^0 = -3$.\n' +
        'L’équation réduite de $T_0$ est $y = f\'(0)(x - 0) + f(0)$, soit **$y = -3x - 3$**.',
      agregNote:
        'La question 4 est un modèle de rigueur : un minimum **local** (où $f\'$ passe de $-$ à $+$) n’est pas automatiquement **global** s’il y a une autre branche qui descend plus bas ! Ici, l’étude de signe prouve que la branche sur $]-\\infty\\,;\\, -3]$ reste strictement positive, ce qui certifie la globalité du minimum sans même invoquer les limites de Terminale.'
    },
    {
      id: 'ex-1re-4-5',
      level: '1re',
      chapterId: '1re-4',
      title: 'Position relative de $\\mathcal{C}_{\\exp}$ et de sa tangente : $\\mathrm{e}^x \\ge 1 + x$ et conséquences',
      difficulty: 3,
      duration: '22 min',
      tags: ['Exponentielle', 'Inégalité de tangente', 'Encadrement'],
      statement:
        '1. Déterminer l’équation réduite de la tangente $T_0$ à la courbe représentative de la fonction exponentielle au point d’abscisse $0$.\n\n' +
        '2. On introduit la fonction $g$ définie sur $\\mathbb{R}$ par $g(x) = \\mathrm{e}^x - (1 + x)$.\n' +
        'Étudier les variations de $g$ sur $\\mathbb{R}$ et en déduire que, pour tout réel $x \\in \\mathbb{R}$,\n' +
        '$$\n' +
        '\\mathrm{e}^x \\ge 1 + x,\n' +
        '$$\n' +
        'avec égalité si et seulement si $x = 0$. Interpréter géométriquement ce résultat.\n\n' +
        '3. **Conséquence 1 (encadrement de $\\mathrm{e}^x$ près de $0$) :** en appliquant l’inégalité précédente au réel $-x$, démontrer que pour tout réel $x < 1$,\n' +
        '$$\n' +
        '1 + x \\le \\mathrm{e}^x \\le \\frac{1}{1 - x}.\n' +
        '$$\n' +
        'En déduire un encadrement rationnel de $\\mathrm{e}^{0{,}1}$ d’amplitude inférieure à $0{,}02$.\n\n' +
        '4. **Conséquence 2 (encadrement du nombre $\\mathrm{e}$) :** soit $n$ un entier naturel non nul ($n \\ge 1$). En appliquant $\\mathrm{e}^t \\ge 1 + t$ successivement à $t = \\dfrac{1}{n}$ puis à $t = -\\dfrac{1}{n + 1}$, démontrer que :\n' +
        '$$\n' +
        '\\left(1 + \\frac{1}{n}\\right)^n \\le \\mathrm{e} \\le \\left(1 + \\frac{1}{n}\\right)^{n + 1}.\n' +
        '$$',
      hints: [
        'Dans la question 3, écrire $\\mathrm{e}^{-x} \\ge 1 - x$ ; pour $x < 1$, les deux membres sont **strictement positifs**, ce qui autorise à passer à l’inverse en renversant le sens de l’inégalité !',
        'Dans la question 4, pour $t = -\\dfrac{1}{n + 1}$, calculer $1 + t = 1 - \\dfrac{1}{n + 1} = \\dfrac{n}{n + 1}$, passer à l’inverse pour obtenir $\\mathrm{e}^{\\frac{1}{n + 1}} \\le \\dfrac{n + 1}{n} = 1 + \\dfrac{1}{n}$, puis élever à la puissance $n + 1$ !'
      ],
      solution:
        '**1. Tangente $T_0$ à $\\mathcal{C}_{\\exp}$ en $0$**\n\n' +
        'Pour $f(x) = \\mathrm{e}^x$, on a $f(0) = \\mathrm{e}^0 = 1$ et $f\'(0) = \\mathrm{e}^0 = 1$. La tangente en $0$ a pour équation :\n' +
        '$$\n' +
        'T_0 : y = 1(x - 0) + 1 \\iff y = x + 1.\n' +
        '$$\n\n' +
        '**2. Preuve de l’inégalité fondamentale $\\mathrm{e}^x \\ge 1 + x$**\n\n' +
        'La fonction $g(x) = \\mathrm{e}^x - 1 - x$ est dérivable sur $\\mathbb{R}$ et pour tout $x \\in \\mathbb{R}$ :\n' +
        '$$\n' +
        'g\'(x) = \\mathrm{e}^x - 1.\n' +
        '$$\n' +
        'Par stricte croissance de la fonction exponentielle (avec $\\mathrm{e}^0 = 1$) :\n' +
        '- si $x < 0$, $\\mathrm{e}^x < 1$, donc $g\'(x) < 0$ ($g$ strictement décroissante sur $]-\\infty\\,;\\, 0]$) ;\n' +
        '- en $x = 0$, $g\'(0) = 0$ ;\n' +
        '- si $x > 0$, $\\mathrm{e}^x > 1$, donc $g\'(x) > 0$ ($g$ strictement croissante sur $[0\\,;\\, +\\infty[$).\n\n' +
        '$g$ admet donc un **minimum global unique sur $\\mathbb{R}$** en $x = 0$, égal à $g(0) = \\mathrm{e}^0 - 1 - 0 = 0$.\n' +
        'Par conséquent, pour tout $x \\in \\mathbb{R}$, $g(x) \\ge 0$, c’est-à-dire **$\\mathrm{e}^x \\ge 1 + x$**, avec égalité si et seulement si $x = 0$.\n' +
        '*Interprétation géométrique :* la courbe représentative de la fonction exponentielle est située **entièrement au-dessus** de sa tangente $T_0$ en $0$ (elle ne la touche qu’au point $(0\\,;\\, 1)$).\n\n' +
        '**3. Encadrement $1 + x \\le \\mathrm{e}^x \\le \\dfrac{1}{1 - x}$ pour $x < 1$**\n\n' +
        'L’inégalité de gauche est déjà démontrée à la question 2. Pour celle de droite, appliquons $\\mathrm{e}^t \\ge 1 + t$ à $t = -x$ :\n' +
        '$$\n' +
        '\\mathrm{e}^{-x} \\ge 1 - x.\n' +
        '$$\n' +
        'Comme $x < 1$, on a $1 - x > 0$ (et $\\mathrm{e}^{-x} > 0$). La fonction inverse étant strictement décroissante sur $]0\\,;\\, +\\infty[$ :\n' +
        '$$\n' +
        '\\frac{1}{\\mathrm{e}^{-x}} \\le \\frac{1}{1 - x} \\iff \\mathrm{e}^x \\le \\frac{1}{1 - x}.\n' +
        '$$\n' +
        '*Application à $x = 0{,}1 < 1$ :* $1{,}1 \\le \\mathrm{e}^{0{,}1} \\le \\dfrac{1}{0{,}9} = \\dfrac{10}{9} \\approx 1{,}1111$ (l’amplitude vaut $\\dfrac{10}{9} - \\dfrac{11}{10} = \\dfrac{1}{90} \\approx 0{,}011 < 0{,}02$ !).\n\n' +
        '**4. Encadrement du nombre $\\mathrm{e}$ pour tout $n \\ge 1$**\n\n' +
        '- *Minoration :* pour $t = \\dfrac{1}{n} > 0$, on a $0 < 1 + \\dfrac{1}{n} \\le \\mathrm{e}^{1/n}$. La fonction $u \\mapsto u^n$ étant croissante sur $[0\\,;\\, +\\infty[$ :\n' +
        '$$\n' +
        '\\left(1 + \\frac{1}{n}\\right)^n \\le \\left(\\mathrm{e}^{1/n}\\right)^n = \\mathrm{e}.\n' +
        '$$\n' +
        '- *Majoration :* pour $t = -\\dfrac{1}{n + 1}$, l’inégalité donne $\\mathrm{e}^{-1/(n+1)} \\ge 1 - \\dfrac{1}{n + 1} = \\dfrac{n}{n + 1} > 0$. En passant à l’inverse :\n' +
        '$$\n' +
        '\\mathrm{e}^{1/(n + 1)} \\le \\frac{n + 1}{n} = 1 + \\frac{1}{n}.\n' +
        '$$\n' +
        'En élevant les deux membres positifs à la puissance $n + 1$ :\n' +
        '$$\n' +
        '\\mathrm{e} = \\left(\\mathrm{e}^{1/(n + 1)}\\right)^{n + 1} \\le \\left(1 + \\frac{1}{n}\\right)^{n + 1}.\n' +
        '$$\n' +
        'D’où le double encadrement cherché pour tout $n \\ge 1$ !',
      agregNote:
        'L’inégalité $\\mathrm{e}^x \\ge 1 + x$ est sans doute l’inégalité la plus utilisée de toute l’analyse au lycée et en CPGE (elle reflète la **convexité** de $\\exp$). Remarquez le tour de force de la question 4 : en divisant $\\left(1 + \\frac{1}{n}\\right)^{n+1}$ par $\\left(1 + \\frac{1}{n}\\right)$, on voit que $\\left(1 + \\frac{1}{n}\\right)^n$ est encadré entre $\\frac{\\mathrm{e}}{1 + 1/n}$ et $\\mathrm{e}$, ce qui prouve directement la célèbre limite $\\lim_{n \\to +\\infty} \\left(1 + \\frac{1}{n}\\right)^n = \\mathrm{e}$ !'
    },
    {
      id: 'ex-1re-4-6',
      level: '1re',
      chapterId: '1re-4',
      title: 'Fonctions hyperboliques $\\cosh$ et $\\sinh$ : identités et variations (Défi Majorant)',
      difficulty: 4,
      duration: '30 min',
      tags: ['Exponentielle', 'Fonctions hyperboliques', 'Passerelle Prépa', 'Défi Majorant'],
      statement:
        'On définit sur $\\mathbb{R}$ les deux fonctions **cosinus hyperbolique** ($\\cosh$) et **sinus hyperbolique** ($\\sinh$) par :\n' +
        '$$\n' +
        '\\cosh(x) = \\frac{\\mathrm{e}^x + \\mathrm{e}^{-x}}{2} \\qquad \\text{et} \\qquad \\sinh(x) = \\frac{\\mathrm{e}^x - \\mathrm{e}^{-x}}{2}.\n' +
        '$$\n\n' +
        '1. Calculer $\\cosh(0)$ et $\\sinh(0)$, puis démontrer que $\\cosh$ est **paire** et que $\\sinh$ est **impaire**.\n\n' +
        '2. **Identité fondamentale :** calculer $\\cosh(x) + \\sinh(x)$ et $\\cosh(x) - \\sinh(x)$ pour tout $x \\in \\mathbb{R}$. En déduire sans développer de carrés que pour tout $x \\in \\mathbb{R}$ :\n' +
        '$$\n' +
        '\\cosh^2(x) - \\sinh^2(x) = 1.\n' +
        '$$\n\n' +
        '3. Démontrer que $\\cosh$ et $\\sinh$ sont dérivables sur $\\mathbb{R}$ et que pour tout $x \\in \\mathbb{R}$ :\n' +
        '$$\n' +
        '\\cosh\'(x) = \\sinh(x) \\qquad \\text{et} \\qquad \\sinh\'(x) = \\cosh(x).\n' +
        '$$\n\n' +
        '4. Déterminer le signe de $\\cosh(x)$ et celui de $\\sinh(x)$ sur $\\mathbb{R}$, puis dresser les tableaux des variations de $\\sinh$ et de $\\cosh$ sur $\\mathbb{R}$. En déduire que $\\cosh(x) \\ge 1$ pour tout réel $x$.\n\n' +
        '5. **Formules d’addition et de duplication :** démontrer que pour tous réels $a$ et $b$,\n' +
        '$$\n' +
        '\\cosh(a + b) = \\cosh(a)\\cosh(b) + \\sinh(a)\\sinh(b),\n' +
        '$$\n' +
        'puis en déduire que $\\cosh(2x) = 2\\cosh^2(x) - 1$ pour tout réel $x$.',
      hints: [
        'Pour la question 2, utiliser l’identité remarquable $\\cosh^2(x) - \\sinh^2(x) = (\\cosh(x) + \\sinh(x))(\\cosh(x) - \\sinh(x))$ et simplifier $\\mathrm{e}^x \\cdot \\mathrm{e}^{-x} = 1$ !',
        'Pour la question 5, développer le membre de droite $\\cosh(a)\\cosh(b) + \\sinh(a)\\sinh(b)$ à l’aide des définitions exponentielles : les termes croisés $\\mathrm{e}^{a-b}$ et $\\mathrm{e}^{b-a}$ se neutralisent exactement !'
      ],
      solution:
        '**1. Valeurs en $0$ et parité**\n\n' +
        '- En $0$ : $\\cosh(0) = \\dfrac{\\mathrm{e}^0 + \\mathrm{e}^0}{2} = \\dfrac{1 + 1}{2} = 1$ et $\\sinh(0) = \\dfrac{1 - 1}{2} = 0$.\n' +
        '- Pour tout $x \\in \\mathbb{R}$ ($\\mathbb{R}$ étant symétrique par rapport à $0$) :\n' +
        '$$\n' +
        '\\cosh(-x) = \\frac{\\mathrm{e}^{-x} + \\mathrm{e}^x}{2} = \\cosh(x) \\qquad (\\cosh \\text{ est paire}),\n' +
        '$$\n' +
        '$$\n' +
        '\\sinh(-x) = \\frac{\\mathrm{e}^{-x} - \\mathrm{e}^x}{2} = -\\frac{\\mathrm{e}^x - \\mathrm{e}^{-x}}{2} = -\\sinh(x) \\qquad (\\sinh \\text{ est impaire}).\n' +
        '$$\n\n' +
        '**2. Identité fondamentale $\\cosh^2(x) - \\sinh^2(x) = 1$**\n\n' +
        'Pour tout $x \\in \\mathbb{R}$ :\n' +
        '$$\n' +
        '\\cosh(x) + \\sinh(x) = \\frac{(\\mathrm{e}^x + \\mathrm{e}^{-x}) + (\\mathrm{e}^x - \\mathrm{e}^{-x})}{2} = \\mathrm{e}^x,\n' +
        '$$\n' +
        '$$\n' +
        '\\cosh(x) - \\sinh(x) = \\frac{(\\mathrm{e}^x + \\mathrm{e}^{-x}) - (\\mathrm{e}^x - \\mathrm{e}^{-x})}{2} = \\mathrm{e}^{-x}.\n' +
        '$$\n' +
        'Par produit de ces deux égalités :\n' +
        '$$\n' +
        '\\cosh^2(x) - \\sinh^2(x) = \\big(\\cosh(x) + \\sinh(x)\\big)\\big(\\cosh(x) - \\sinh(x)\\big) = \\mathrm{e}^x \\cdot \\mathrm{e}^{-x} = \\mathrm{e}^0 = 1.\n' +
        '$$\n\n' +
        '**3. Dérivées croisées**\n\n' +
        'Comme combinaisons linéaires de $x \\mapsto \\mathrm{e}^x$ (dérivée $\\mathrm{e}^x$) et $x \\mapsto \\mathrm{e}^{-x}$ (dérivée $-\\mathrm{e}^{-x}$), $\\cosh$ et $\\sinh$ sont dérivables sur $\\mathbb{R}$ :\n' +
        '$$\n' +
        '\\cosh\'(x) = \\frac{\\mathrm{e}^x - \\mathrm{e}^{-x}}{2} = \\sinh(x), \\qquad \\sinh\'(x) = \\frac{\\mathrm{e}^x - (-\\mathrm{e}^{-x})}{2} = \\frac{\\mathrm{e}^x + \\mathrm{e}^{-x}}{2} = \\cosh(x).\n' +
        '$$\n\n' +
        '**4. Signes et variations sur $\\mathbb{R}$**\n\n' +
        '- Comme $\\mathrm{e}^x > 0$ et $\\mathrm{e}^{-x} > 0$, on a **$\\cosh(x) > 0$ pour tout $x \\in \\mathbb{R}$**.\n' +
        '  Par conséquent, $\\sinh\'(x) = \\cosh(x) > 0$ sur $\\mathbb{R}$ : **$\\sinh$ est strictement croissante sur $\\mathbb{R}$**.\n' +
        '- Puisque $\\sinh$ est strictement croissante et $\\sinh(0) = 0$ :\n' +
        '  - pour $x < 0$, $\\sinh(x) < 0$, donc $\\cosh\'(x) < 0$ ($\\cosh$ strictement décroissante sur $]-\\infty\\,;\\, 0]$) ;\n' +
        '  - pour $x = 0$, $\\cosh\'(0) = 0$ ;\n' +
        '  - pour $x > 0$, $\\sinh(x) > 0$, donc $\\cosh\'(x) > 0$ ($\\cosh$ strictement croissante sur $[0\\,;\\, +\\infty[$).\n' +
        'La fonction $\\cosh$ admet donc un **minimum global unique sur $\\mathbb{R}$** en $x = 0$, égal à $\\cosh(0) = 1$, d’où **$\\cosh(x) \\ge 1$** pour tout $x \\in \\mathbb{R}$.\n\n' +
        '**5. Formule d’addition et formule de duplication**\n\n' +
        'Pour tous réels $a$ et $b$, développons le membre de droite :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\cosh(a)\\cosh(b) + \\sinh(a)\\sinh(b) &= \\frac{(\\mathrm{e}^a + \\mathrm{e}^{-a})(\\mathrm{e}^b + \\mathrm{e}^{-b}) + (\\mathrm{e}^a - \\mathrm{e}^{-a})(\\mathrm{e}^b - \\mathrm{e}^{-b})}{4} \\\\\n' +
        '&= \\frac{(\\mathrm{e}^{a+b} + \\mathrm{e}^{a-b} + \\mathrm{e}^{-a+b} + \\mathrm{e}^{-a-b}) + (\\mathrm{e}^{a+b} - \\mathrm{e}^{a-b} - \\mathrm{e}^{-a+b} + \\mathrm{e}^{-a-b})}{4} \\\\\n' +
        '&= \\frac{2\\mathrm{e}^{a+b} + 2\\mathrm{e}^{-(a+b)}}{4} = \\frac{\\mathrm{e}^{a+b} + \\mathrm{e}^{-(a+b)}}{2} = \\cosh(a + b).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'En prenant $a = b = x$, on obtient $\\cosh(2x) = \\cosh^2(x) + \\sinh^2(x)$. Or, d’après la question 2, $\\sinh^2(x) = \\cosh^2(x) - 1$, d’où :\n' +
        '$$\n' +
        '\\cosh(2x) = \\cosh^2(x) + (\\cosh^2(x) - 1) = 2\\cosh^2(x) - 1.\n' +
        '$$',
      agregNote:
        'La courbe de $x \\mapsto \\cosh(x)$ est la célèbre **chaînette** : c’est la forme exacte (et non une parabole !) que prend un câble homogène suspendu entre deux pylônes sous l’effet de son propre poids (Galilée lui-même s’y était trompé, avant que Huygens, Leibniz et Bernoulli ne résolvent le problème en 1691 !).'
    },

    // -------------------------------------------------------------------------
    // 1re-5 : Suites numériques
    // -------------------------------------------------------------------------
    {
      id: 'ex-1re-5-3',
      level: '1re',
      chapterId: '1re-5',
      title: 'Sens de variation d’une suite : les trois méthodes fondamentales',
      difficulty: 1,
      duration: '18 min',
      tags: ['Suites', 'Monotonie', 'Sens de variation'],
      statement:
        'Déterminer le sens de variation de chacune des trois suites suivantes en choisissant la **méthode la plus adaptée** (différence $u_{n+1} - u_n$, quotient $\\dfrac{v_{n+1}}{v_n}$ ou étude de la fonction associée $w_n = f(n)$) et en vérifiant soigneusement toutes les hypothèses :\n\n' +
        '1. Pour tout $n \\in \\mathbb{N}$, $u_n = n^2 - 5n + 2$. *(Préciser à partir de quel rang la suite est croissante !)*\n\n' +
        '2. Pour tout $n \\in \\mathbb{N}$, $v_n = \\dfrac{3^n}{n + 1}$.\n\n' +
        '3. Pour tout $n \\in \\mathbb{N}$, $w_n = \\dfrac{2n + 5}{n + 1}$.',
      hints: [
        'Ne jamais utiliser la méthode du quotient $\\dfrac{v_{n+1}}{v_n}$ sans avoir **d’abord justifié** que tous les termes de la suite sont **strictement positifs** ($v_n > 0$ pour tout $n \\in \\mathbb{N}$) !',
        'Pour $u_n$, calculer $u_{n+1} - u_n = 2n - 4$ et remarquer que $u_2 = u_3 = -4$ : la suite change donc de sens de variation ! Pour $w_n$, étudier la dérivée de $f(x) = \\dfrac{2x + 5}{x + 1}$ sur $[0\\,;\\, +\\infty[$.'
      ],
      solution:
        '**1. Suite $u_n = n^2 - 5n + 2$ (Méthode de la différence $u_{n+1} - u_n$)**\n\n' +
        'Pour tout $n \\in \\mathbb{N}$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'u_{n+1} - u_n &= \\big((n + 1)^2 - 5(n + 1) + 2\\big) - (n^2 - 5n + 2) \\\\\n' +
        '&= (n^2 + 2n + 1 - 5n - 5 + 2) - (n^2 - 5n + 2) \\\\\n' +
        '&= 2n - 4 = 2(n - 2).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Étudions le signe de $2(n - 2)$ pour $n \\in \\mathbb{N}$ :\n' +
        '- pour $n = 0$ : $u_1 - u_0 = -4 < 0$ ($u_0 = 2 > u_1 = -2$) ;\n' +
        '- pour $n = 1$ : $u_2 - u_1 = -2 < 0$ ($u_1 = -2 > u_2 = -4$) ;\n' +
        '- pour $n = 2$ : $u_3 - u_2 = 0$ ($u_2 = u_3 = -4$) ;\n' +
        '- pour tout $n \\ge 3$ : $u_{n+1} - u_n = 2(n - 2) > 0$.\n\n' +
        'Conclusion : la suite $(u_n)$ n’est pas monotone sur $\\mathbb{N}$ ; elle est décroissante pour $n \\le 2$, **croissante (au sens large) à partir du rang $n = 2$**, et **strictement croissante à partir du rang $n = 3$**.\n\n' +
        '**2. Suite $v_n = \\dfrac{3^n}{n + 1}$ (Méthode du quotient $\\dfrac{v_{n+1}}{v_n}$)**\n\n' +
        '**Hypothèse préalable indispensable :** pour tout $n \\in \\mathbb{N}$, $3^n > 0$ et $n + 1 > 0$, donc **$v_n > 0$**.\n' +
        'Calculons le quotient pour tout $n \\in \\mathbb{N}$ :\n' +
        '$$\n' +
        '\\frac{v_{n+1}}{v_n} = \\frac{3^{n+1}}{n + 2} \\times \\frac{n + 1}{3^n} = \\frac{3(n + 1)}{n + 2} = \\frac{3n + 3}{n + 2}.\n' +
        '$$\n' +
        'Comparons ce quotient à $1$ :\n' +
        '$$\n' +
        '\\frac{v_{n+1}}{v_n} - 1 = \\frac{(3n + 3) - (n + 2)}{n + 2} = \\frac{2n + 1}{n + 2} > 0 \\qquad (\\forall n \\in \\mathbb{N}).\n' +
        '$$\n' +
        'Donc $\\dfrac{v_{n+1}}{v_n} > 1$ (et $v_n > 0$), soit $v_{n+1} > v_n$ pour tout $n \\in \\mathbb{N}$ : la suite $(v_n)$ est **strictement croissante sur $\\mathbb{N}$**.\n\n' +
        '**3. Suite $w_n = \\dfrac{2n + 5}{n + 1}$ (Méthode de la fonction associée $w_n = f(n)$)**\n\n' +
        'On a $w_n = f(n)$ où $f$ est la fonction définie et dérivable sur $[0\\,;\\, +\\infty[$ par $f(x) = \\dfrac{2x + 5}{x + 1}$.\n' +
        'Pour tout $x \\ge 0$ :\n' +
        '$$\n' +
        'f\'(x) = \\frac{2(x + 1) - (2x + 5) \\times 1}{(x + 1)^2} = \\frac{-3}{(x + 1)^2} < 0.\n' +
        '$$\n' +
        'La fonction $f$ étant strictement décroissante sur $[0\\,;\\, +\\infty[$, pour tout $n \\in \\mathbb{N}$, $n < n + 1 \\implies f(n) > f(n + 1)$, soit $w_n > w_{n+1}$ : la suite $(w_n)$ est **strictement décroissante sur $\\mathbb{N}$**.',
      agregNote:
        'Savoir choisir la bonne méthode parmi les trois est un réflexe décisif : **différence** pour les polynômes et sommes, **quotient** pour les produits/puissances ($3^n$, factorielles) après avoir prouvé $v_n > 0$, et **fonction associée** uniquement lorsque la suite est explicite ($w_n = f(n)$ — jamais pour une suite récurrente $u_{n+1} = f(u_n)$ !).'
    },
    {
      id: 'ex-1re-5-4',
      level: '1re',
      chapterId: '1re-5',
      title: 'Rebonds d’une balle, distance totale parcourue et épargne arithmétique',
      difficulty: 2,
      duration: '20 min',
      tags: ['Suites géométriques', 'Suites arithmétiques', 'Sommes'],
      statement:
        '**Partie 1 — Les rebonds d’une balle (suite géométrique)**\n\n' +
        'On lâche une balle sans vitesse initiale d’une hauteur $h_0 = 2\\text{ m}$ au-dessus d’un sol horizontal. Après chaque rebond, la balle remonte aux $\\dfrac{3}{4}$ ($75\\,\\%$) de la hauteur précédente. Pour tout entier $n \\ge 1$, on note $h_n$ la hauteur maximale atteinte après le $n$-ième rebond.\n' +
        '1. Calculer $h_1$ et $h_2$. Justifier que $(h_n)$ est une suite géométrique et exprimer $h_n$ en fonction de $n$.\n' +
        '2. On note $D_n$ la distance totale parcourue par la balle entre l’instant du lâcher et l’instant où elle touche le sol pour la $(n + 1)$-ième fois. Expliquer brièvement pourquoi :\n' +
        '$$\n' +
        'D_n = h_0 + 2(h_1 + h_2 + \\dots + h_n).\n' +
        '$$\n' +
        '3. Démontrer que pour tout entier $n \\ge 1$ :\n' +
        '$$\n' +
        'D_n = 14 - 12 \\times \\left(\\frac{3}{4}\\right)^n.\n' +
        '$$\n' +
        '4. Quelle est la limite de $D_n$ lorsque $n \\to +\\infty$ ? Interpréter physiquement ce résultat.\n\n' +
        '**Partie 2 — Plan d’épargne mensuel (suite arithmétique)**\n\n' +
        '5. Un étudiant dépose $50\\text{ €}$ le $1^{\\text{er}}$ mois ($a_1 = 50$), puis augmente son versement de $10\\text{ €}$ chaque mois ($a_{n+1} = a_n + 10$). Quelle somme totale aura-t-il accumulée au bout de $2$ ans ($24$ mois) ?',
      hints: [
        'Attention au facteur **$2$** dans $D_n$ : après le premier rebond, chaque hauteur $h_k$ est parcourue une fois en **montant** et une fois en **redescendant**, alors que $h_0$ n’est parcourue qu’en descendant !',
        'Pour la somme $h_1 + h_2 + \\dots + h_n$, le premier terme est $h_1 = 1{,}5$ et il y a exactement $n$ termes : $h_1 \\times \\dfrac{1 - q^n}{1 - q}$.'
      ],
      solution:
        '**Partie 1 — Rebonds de la balle**\n\n' +
        '**1. Nature et terme général de $(h_n)$**\n' +
        'Chaque rebond multiplie la hauteur par $q = \\dfrac{3}{4} = 0{,}75$ : pour tout $n \\in \\mathbb{N}$, $h_{n+1} = \\dfrac{3}{4}h_n$.\n' +
        '- $h_1 = \\dfrac{3}{4} \\times 2 = 1{,}5\\text{ m}$ ;\n' +
        '- $h_2 = \\dfrac{3}{4} \\times 1{,}5 = 1{,}125\\text{ m}$.\n' +
        'La suite $(h_n)$ est donc **géométrique de premier terme $h_0 = 2$ et de raison $q = \\dfrac{3}{4}$**, d’où pour tout $n \\in \\mathbb{N}$ :\n' +
        '$$\n' +
        'h_n = 2 \\times \\left(\\frac{3}{4}\\right)^n.\n' +
        '$$\n\n' +
        '**2. Justification de l’expression de $D_n$**\n' +
        'Avant le $1^{\\text{er}}$ impact, la balle chute de $h_0$. Entre le $k$-ième impact et le $(k + 1)$-ième impact (pour $1 \\le k \\le n$), la balle remonte d’une hauteur $h_k$ puis redescend d’une hauteur $h_k$, parcourant ainsi $2h_k$. En sommant de $k = 1$ à $n$, on obtient bien :\n' +
        '$$\n' +
        'D_n = h_0 + 2(h_1 + h_2 + \\dots + h_n).\n' +
        '$$\n\n' +
        '**3. Calcul de $D_n$ en fonction de $n$**\n' +
        'La somme $S_n = h_1 + h_2 + \\dots + h_n$ est la somme de $n$ termes consécutifs d’une suite géométrique de raison $q = \\dfrac{3}{4} \\neq 1$ et de premier terme $h_1 = \\dfrac{3}{2}$ :\n' +
        '$$\n' +
        'S_n = h_1 \\times \\frac{1 - \\left(\\frac{3}{4}\\right)^n}{1 - \\frac{3}{4}} = \\frac{3}{2} \\times \\frac{1 - \\left(\\frac{3}{4}\\right)^n}{\\frac{1}{4}} = 6\\left(1 - \\left(\\frac{3}{4}\\right)^n\\right).\n' +
        '$$\n' +
        'Reportons dans $D_n$ :\n' +
        '$$\n' +
        'D_n = 2 + 2 \\times 6\\left(1 - \\left(\\frac{3}{4}\\right)^n\\right) = 2 + 12 - 12\\left(\\frac{3}{4}\\right)^n = 14 - 12\\left(\\frac{3}{4}\\right)^n.\n' +
        '$$\n' +
        '*(Vérification : $D_1 = 14 - 12 \\times \\frac{3}{4} = 5 = 2 + 2 \\times 1{,}5$ ; $D_2 = 14 - 12 \\times \\frac{9}{16} = 7{,}25 = 5 + 2 \\times 1{,}125$.)*\n\n' +
        '**4. Limite de $D_n$**\n' +
        'Comme $-1 < \\dfrac{3}{4} < 1$, $\\lim_{n \\to +\\infty} \\left(\\dfrac{3}{4}\\right)^n = 0$, donc **$\\lim_{n \\to +\\infty} D_n = 14\\text{ m}$**.\n' +
        'Même avec une infinité théorique de rebonds successifs de plus en plus petits, la distance totale parcourue par la balle reste bornée et tend vers une limite finie de **$14\\text{ m}$**.\n\n' +
        '**Partie 2 — Épargne mensuelle**\n\n' +
        '**5.** La suite $(a_n)$ est arithmétique de premier terme $a_1 = 50$ et de raison $r = 10$, donc pour tout $n \\ge 1$, $a_n = a_1 + (n - 1)r = 50 + 10(n - 1)$.\n' +
        'Au $24^{\\text{e}}$ mois, le versement vaut $a_{24} = 50 + 23 \\times 10 = 280\\text{ €}$.\n' +
        'La somme des $24$ versements vaut :\n' +
        '$$\n' +
        'T = 24 \\times \\frac{a_1 + a_{24}}{2} = 12 \\times (50 + 280) = 12 \\times 330 = 3\\,960\\text{ €}.\n' +
        '$$',
      agregNote:
        'Un grand classique de modélisation : la série géométrique montre qu’une somme d’une infinité de distances positives peut être finie ! (Et en physique, le temps total des rebonds est également fini car les durées de chute varient en $\\sqrt{h_n}$, suite géométrique de raison $\\sqrt{3}/2 < 1$.)'
    },
    {
      id: 'ex-1re-5-5',
      level: '1re',
      chapterId: '1re-5',
      title: 'Recherche de seuil d’une suite et algorithme Python (boucle while)',
      difficulty: 3,
      duration: '22 min',
      tags: ['Suites', 'Python', 'Algorithme de seuil'],
      statement:
        'Un bassin d’épuration contient initialement un polluant à la concentration $u_0 = 200\\text{ mg}\\cdot\\text{L}^{-1}$. Chaque heure, le traitement élimine $15\\,\\%$ du polluant présent, tandis qu’un apport extérieur rajoute $15\\text{ mg}\\cdot\\text{L}^{-1}$.\n' +
        'On modélise la concentration au bout de $n$ heures par la suite $(u_n)$ définie par $u_0 = 200$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = 0{,}85\\,u_n + 15$.\n\n' +
        '1. Calculer les valeurs exactes de $u_1$, $u_2$ et $u_3$.\n\n' +
        '2. On considère la fonction Python ci-dessous :\n\n' +
        '```python\n' +
        'def seuil(S):\n' +
        '    n = 0\n' +
        '    u = 200\n' +
        '    while u >= S:\n' +
        '        u = 0.85 * u + 15\n' +
        '        n = n + 1\n' +
        '    return n\n' +
        '```\n\n' +
        'a) Expliquer précisément ce que renvoie l’appel `seuil(150)` dans le contexte du problème.\n' +
        'b) Dresser le tableau de suivi des variables (`n`, `u` et condition `u >= 150`) pas à pas, et donner la valeur renvoyée par `seuil(150)`.\n' +
        'c) En utilisant la suite auxiliaire $v_n = u_n - 100$, démontrer que pour tout $n \\in \\mathbb{N}$, $u_n = 100 + 100 \\times 0{,}85^n$. Expliquer alors ce qui se produit si l’on exécute l’appel `seuil(90)` !\n\n' +
        '3. Écrire en Python une fonction `somme_seuil(M)` qui renvoie le plus petit entier naturel $n$ tel que la somme cumulée $u_0 + u_1 + \\dots + u_n$ dépasse strictement un seuil $M > 200$.',
      hints: [
        'Pour interpréter une boucle `while condition:`, lire le **contraire** de la condition de maintien ! La boucle tourne tant que `u >= S` ; elle s’arrête donc dès que `u < S` (inégalité **stricte**) !',
        'Dans `somme_seuil(M)`, initialiser `n = 0`, `u = 200` et `somme = 200` (car pour $n = 0$, la somme vaut déjà $u_0$), puis dans `while somme <= M:`, mettre à jour `u` et `n` **avant** d’ajouter le nouveau `u` à `somme` !'
      ],
      solution:
        '**1. Calcul des premiers termes**\n\n' +
        '- $u_1 = 0{,}85 \\times 200 + 15 = 170 + 15 = 185$ ;\n' +
        '- $u_2 = 0{,}85 \\times 185 + 15 = 157{,}25 + 15 = 172{,}25$ ;\n' +
        '- $u_3 = 0{,}85 \\times 172{,}25 + 15 = 146{,}4125 + 15 = 161{,}4125$.\n\n' +
        '**2. Analyse de la fonction Python `seuil(S)`**\n\n' +
        'a) La boucle s’exécute tant que $u_n \\ge 150$ et s’arrête dès que $u_n < 150$ : l’appel `seuil(150)` renvoie donc **le plus petit entier naturel $n$ tel que $u_n < 150$**, c’est-à-dire le nombre minimal d’heures de traitement nécessaires pour que la concentration passe **strictement au-dessous** de $150\\text{ mg}\\cdot\\text{L}^{-1}$.\n\n' +
        'b) Tableau d’exécution de `seuil(150)` (arrondi au centième pour la lecture, calcul exact poursuivi) :\n\n' +
        '| Étape | `n` | `u` (valeur exacte / arrondie) | Test `u >= 150` |\n' +
        '| --- | --- | --- | --- |\n' +
        '| Init. | $0$ | $200$ | Vrai |\n' +
        '| Itér. 1 | $1$ | $185$ | Vrai |\n' +
        '| Itér. 2 | $2$ | $172{,}25$ | Vrai |\n' +
        '| Itér. 3 | $3$ | $161{,}4125$ | Vrai |\n' +
        '| Itér. 4 | $4$ | $152{,}200625$ | Vrai |\n' +
        '| Itér. 5 | $5$ | $144{,}37053125$ | **Faux (sortie)** |\n\n' +
        'L’appel `seuil(150)` renvoie donc **$5$** (il faut $5$ heures de traitement).\n\n' +
        'c) Pour tout $n \\in \\mathbb{N}$, posons $v_n = u_n - 100$ :\n' +
        '$$\n' +
        'v_{n+1} = u_{n+1} - 100 = 0{,}85\\,u_n + 15 - 100 = 0{,}85\\,u_n - 85 = 0{,}85(u_n - 100) = 0{,}85\\,v_n.\n' +
        '$$\n' +
        'La suite $(v_n)$ est géométrique de raison $0{,}85$ et de premier terme $v_0 = 200 - 100 = 100$, d’où $v_n = 100 \\times 0{,}85^n$ et **$u_n = 100 + 100 \\times 0{,}85^n$**.\n' +
        'Comme $0{,}85^n > 0$ pour tout $n \\in \\mathbb{N}$, on a **$u_n > 100 > 90$** pour tout entier $n$ ! La condition `u >= 90` reste donc toujours vraie : l’appel `seuil(90)` provoque une **boucle infinie** (le programme ne termine jamais).\n\n' +
        '**3. Fonction Python `somme_seuil(M)`**\n\n' +
        '```python\n' +
        'def somme_seuil(M):\n' +
        '    n = 0\n' +
        '    u = 200\n' +
        '    somme = u\n' +
        '    while somme <= M:\n' +
        '        u = 0.85 * u + 15\n' +
        '        n = n + 1\n' +
        '        somme = somme + u\n' +
        '    return n\n' +
        '```\n\n' +
        '*Vérification rapide :* pour $M = 300$, à l’initialisation `somme = 200 <= 300` ; après $1$ tour, `u = 185`, `n = 1`, `somme = 385 > 300`, la boucle s’arrête et renvoie `1` ($u_0 + u_1 = 385 > 300$).',
      agregNote:
        'Trois réflexes essentiels en algorithmique au Baccalauréat : (1) vérifier la **terminaison** de toute boucle `while` (piège classique de `seuil(90)` !), (2) distinguer soigneusement `<=` et `<` dans la condition de maintien, et (3) respecter l’**ordre des instructions** dans un accumulateur de somme (calculer le nouveau terme `u` *avant* d’incrémenter `somme`).'
    },
    {
      id: 'ex-1re-5-6',
      level: '1re',
      chapterId: '1re-5',
      title: 'Suite récurrente $u_{n+1} = \\frac{u_n}{1 + u_n}$ : passage à l’inverse et somme télescopique (Défi Majorant)',
      difficulty: 4,
      duration: '28 min',
      tags: ['Suite homographique', 'Suite auxiliaire', 'Somme télescopique', 'Défi Majorant'],
      statement:
        'On considère la suite $(u_n)$ définie par $u_0 = \\dfrac{1}{2}$ et, pour tout entier naturel $n$,\n' +
        '$$\n' +
        'u_{n+1} = \\frac{u_n}{1 + u_n}.\n' +
        '$$\n\n' +
        '1. Calculer les valeurs exactes (sous forme de fractions irréductibles) de $u_1$, $u_2$, $u_3$ et $u_4$, puis **conjecturer** une expression explicite de $u_n$ en fonction de $n$.\n\n' +
        '2. On admet que $u_n > 0$ pour tout $n \\in \\mathbb{N}$ (car $u_0 > 0$, et si $u_n > 0$ alors $\\dfrac{u_n}{1 + u_n} > 0$). Étudier le sens de variation de la suite $(u_n)$ directement à partir de sa relation de récurrence.\n\n' +
        '3. Pour démontrer la conjecture de la question 1, on introduit la suite auxiliaire $(v_n)$ définie pour tout $n \\in \\mathbb{N}$ par :\n' +
        '$$\n' +
        'v_n = \\frac{1}{u_n}.\n' +
        '$$\n' +
        'a) Calculer $v_0$, puis démontrer que pour tout $n \\in \\mathbb{N}$, $v_{n+1} = v_n + 1$.\n' +
        'b) En déduire la nature de $(v_n)$, l’expression de $v_n$ en fonction de $n$, puis **prouver** la formule explicite de $u_n$ pour tout $n \\in \\mathbb{N}$.\n\n' +
        '4. **Somme télescopique (Passerelle Terminale / Prépa) :**\n' +
        'a) Vérifier que pour tout entier naturel $k$, $u_k u_{k+1} = u_k - u_{k+1}$.\n' +
        'b) En déduire une expression très simple (puis la limite quand $n \\to +\\infty$) de la somme :\n' +
        '$$\n' +
        'S_n = u_0 u_1 + u_1 u_2 + \\dots + u_n u_{n+1} = \\sum_{k=0}^{n} \\frac{1}{(k + 2)(k + 3)}.\n' +
        '$$',
      hints: [
        'Pour la question 3a, partir de $v_{n+1} = \\dfrac{1}{u_{n+1}} = \\dfrac{1 + u_n}{u_n}$ et séparer la fraction en deux : $\\dfrac{1}{u_n} + \\dfrac{u_n}{u_n}$ !',
        'Pour la question 4b, écrire les premiers et les derniers termes de $(u_0 - u_1) + (u_1 - u_2) + (u_2 - u_3) + \\dots + (u_n - u_{n+1})$ : tous les termes intermédiaires s’annulent deux à deux (somme **télescopique**) !'
      ],
      solution:
        '**1. Premiers termes et conjecture**\n\n' +
        '- $u_0 = \\dfrac{1}{2}$ ;\n' +
        '- $u_1 = \\dfrac{1/2}{1 + 1/2} = \\dfrac{1/2}{3/2} = \\dfrac{1}{3}$ ;\n' +
        '- $u_2 = \\dfrac{1/3}{1 + 1/3} = \\dfrac{1/3}{4/3} = \\dfrac{1}{4}$ ;\n' +
        '- $u_3 = \\dfrac{1/4}{5/4} = \\dfrac{1}{5}$ ;\n' +
        '- $u_4 = \\dfrac{1/5}{6/5} = \\dfrac{1}{6}$.\n\n' +
        'On conjecture que pour tout $n \\in \\mathbb{N}$, **$u_n = \\dfrac{1}{n + 2}$**.\n\n' +
        '**2. Sens de variation de $(u_n)$**\n\n' +
        'Pour tout $n \\in \\mathbb{N}$, calculons la différence $u_{n+1} - u_n$ :\n' +
        '$$\n' +
        'u_{n+1} - u_n = \\frac{u_n}{1 + u_n} - u_n = \\frac{u_n - u_n(1 + u_n)}{1 + u_n} = \\frac{-u_n^2}{1 + u_n}.\n' +
        '$$\n' +
        'Or, comme $u_n > 0$ pour tout $n \\in \\mathbb{N}$, on a $-u_n^2 < 0$ et $1 + u_n > 0$, donc $u_{n+1} - u_n < 0$.\n' +
        'La suite $(u_n)$ est donc **strictement décroissante**.\n\n' +
        '**3. Suite auxiliaire $v_n = \\dfrac{1}{u_n}$ et démonstration de la formule**\n\n' +
        'a) Puisque $u_n > 0$, la suite $(v_n)$ est bien définie pour tout $n \\in \\mathbb{N}$, avec $v_0 = \\dfrac{1}{u_0} = 2$.\n' +
        'Pour tout $n \\in \\mathbb{N}$ :\n' +
        '$$\n' +
        'v_{n+1} = \\frac{1}{u_{n+1}} = \\frac{1 + u_n}{u_n} = \\frac{1}{u_n} + \\frac{u_n}{u_n} = v_n + 1.\n' +
        '$$\n\n' +
        'b) Ainsi, $(v_n)$ est une **suite arithmétique de raison $r = 1$ et de premier terme $v_0 = 2$**.\n' +
        'Son terme général est $v_n = v_0 + nr = 2 + n$ pour tout $n \\in \\mathbb{N}$.\n' +
        'En repassant à l’inverse, on obtient exactement, pour tout $n \\in \\mathbb{N}$ :\n' +
        '$$\n' +
        'u_n = \\frac{1}{v_n} = \\frac{1}{n + 2}.\n' +
        '$$\n' +
        'La conjecture est entièrement démontrée !\n\n' +
        '**4. Somme télescopique $S_n$**\n\n' +
        'a) Pour tout $k \\in \\mathbb{N}$, réduisons $u_k - u_{k+1}$ au même dénominateur :\n' +
        '$$\n' +
        'u_k - u_{k+1} = \\frac{1}{k + 2} - \\frac{1}{k + 3} = \\frac{(k + 3) - (k + 2)}{(k + 2)(k + 3)} = \\frac{1}{(k + 2)(k + 3)} = u_k u_{k+1}.\n' +
        '$$\n' +
        '*(On pouvait même le voir directement sur la récurrence : $u_{k+1}(1 + u_k) = u_k \\iff u_k u_{k+1} = u_k - u_{k+1}$ !)*\n\n' +
        'b) En remplaçant chaque terme $u_k u_{k+1}$ par $u_k - u_{k+1}$, la somme devient télescopique :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'S_n &= (u_0 - u_1) + (u_1 - u_2) + (u_2 - u_3) + \\dots + (u_n - u_{n+1}) \\\\\n' +
        '&= u_0 - u_{n+1} = \\frac{1}{2} - \\frac{1}{n + 3} = \\frac{n + 1}{2(n + 3)}.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '*(Vérification : pour $n = 0$, $S_0 = u_0 u_1 = \\frac{1}{6}$ et $\\frac{1}{2 \\times 3} = \\frac{1}{6}$ ; pour $n = 1$, $S_1 = \\frac{1}{6} + \\frac{1}{12} = \\frac{1}{4}$ et $\\frac{2}{2 \\times 4} = \\frac{1}{4}$.)*\n' +
        'Lorsque $n \\to +\\infty$, $\\dfrac{1}{n + 3} \\to 0$, donc **$\\lim_{n \\to +\\infty} S_n = \\dfrac{1}{2}$**.',
      agregNote:
        'Deux techniques mythiques de l’arsenal du lycéen majorant et du taupin réunies dans un seul exercice : (1) le **passage à l’inverse** $v_n = 1/u_n$ qui linéarise toute récurrence du type $u_{n+1} = \\frac{u_n}{a + b u_n}$, et (2) la **somme télescopique** $\\sum (u_k - u_{k+1}) = u_0 - u_{n+1}$, qui permet de calculer instantanément des sommes de fractions rationnelles !'
    }
  );
})();
