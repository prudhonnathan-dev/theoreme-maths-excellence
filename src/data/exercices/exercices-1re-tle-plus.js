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
    // PREMIÈRE SPÉCIALITÉ (1re) — PARTIE B : 16 nouveaux exercices (1re-6 à 1re-10)
    // =========================================================================

    // -------------------------------------------------------------------------
    // 1re-6 : Trigonométrie (3 exercices : ex-1re-6-2 à ex-1re-6-4)
    // -------------------------------------------------------------------------
    {
      id: 'ex-1re-6-2',
      level: '1re',
      chapterId: '1re-6',
      title: 'Valeurs remarquables et formules d’angles associés ($\\pi - x$, $\\pi + x$, $\\frac{\\pi}{2} - x$)',
      difficulty: 1,
      duration: '15 min',
      tags: ['Cercle trigonométrique', 'Angles associés', 'Valeurs exactes', 'Socle'],
      statement:
        '1. À l’aide du cercle trigonométrique et des formules d’angles associés, calculer les valeurs exactes des cinq nombres suivants :\n' +
        '$$\n' +
        '\\cos\\!\\left(\\frac{2\\pi}{3}\\right), \\qquad \\sin\\!\\left(\\frac{5\\pi}{6}\\right), \\qquad \\cos\\!\\left(\\frac{5\\pi}{4}\\right), \\qquad \\sin\\!\\left(-\\frac{\\pi}{3}\\right), \\qquad \\cos\\!\\left(\\frac{11\\pi}{6}\\right).\n' +
        '$$\n\n' +
        '2. Pour tout réel $x$, simplifier au maximum les deux expressions suivantes :\n' +
        '$$\n' +
        'A(x) = \\cos(\\pi - x) + \\sin\\!\\left(\\frac{\\pi}{2} - x\\right) + \\cos(\\pi + x) - \\sin(-x)\n' +
        '$$\n' +
        '$$\n' +
        'B(x) = \\sin(\\pi - x) + \\cos\\!\\left(\\frac{\\pi}{2} + x\\right) + \\cos(-x) - \\sin\\!\\left(\\frac{\\pi}{2} - x\\right).\n' +
        '$$\n\n' +
        '3. Soit $x \\in \\left[\\dfrac{\\pi}{2}\\,;\\, \\pi\\right]$ tel que $\\cos(x) = -\\dfrac{3}{5}$.\n' +
        'a) Déterminer la valeur exacte de $\\sin(x)$ en justifiant soigneusement son signe.\n' +
        'b) En déduire les valeurs exactes de $\\sin(\\pi - x)$, $\\cos\\!\\left(\\dfrac{\\pi}{2} - x\\right)$ et $\\sin\\!\\left(\\dfrac{\\pi}{2} + x\\right)$.',
      hints: [
        'Décomposez chaque angle de la question 1 par rapport à $\\pi$ ou $2\\pi$ : par exemple $\\dfrac{2\\pi}{3} = \\pi - \\dfrac{\\pi}{3}$, $\\dfrac{5\\pi}{4} = \\pi + \\dfrac{\\pi}{4}$ et $\\dfrac{11\\pi}{6} = 2\\pi - \\dfrac{\\pi}{6}$.',
        'Pour les angles associés à $\\dfrac{\\pi}{2}$ (question 2), visualisez un petit angle $x$ (environ $15^\\circ$) sur le cercle trigonométrique : les rôles du cosinus et du sinus s’échangent, et seul le signe reste à contrôler (quadrant de $\\frac{\\pi}{2} - x$ ou $\\frac{\\pi}{2} + x$).'
      ],
      solution:
        '**1. Calcul des valeurs exactes**\n\n' +
        'En ramenant chaque angle à un angle remarquable de $\\left[0\\,;\\, \\dfrac{\\pi}{2}\\right]$ via les symétries du cercle trigonométrique :\n\n' +
        '- $\\cos\\!\\left(\\dfrac{2\\pi}{3}\\right) = \\cos\\!\\left(\\pi - \\dfrac{\\pi}{3}\\right) = -\\cos\\!\\left(\\dfrac{\\pi}{3}\\right) = -\\dfrac{1}{2}$.\n' +
        '- $\\sin\\!\\left(\\dfrac{5\\pi}{6}\\right) = \\sin\\!\\left(\\pi - \\dfrac{\\pi}{6}\\right) = \\sin\\!\\left(\\dfrac{\\pi}{6}\\right) = \\dfrac{1}{2}$.\n' +
        '- $\\cos\\!\\left(\\dfrac{5\\pi}{4}\\right) = \\cos\\!\\left(\\pi + \\dfrac{\\pi}{4}\\right) = -\\cos\\!\\left(\\dfrac{\\pi}{4}\\right) = -\\dfrac{\\sqrt{2}}{2}$.\n' +
        '- $\\sin\\!\\left(-\\dfrac{\\pi}{3}\\right) = -\\sin\\!\\left(\\dfrac{\\pi}{3}\\right) = -\\dfrac{\\sqrt{3}}{2}$ (car $\\sin$ est impaire).\n' +
        '- $\\cos\\!\\left(\\dfrac{11\\pi}{6}\\right) = \\cos\\!\\left(2\\pi - \\dfrac{\\pi}{6}\\right) = \\cos\\!\\left(-\\dfrac{\\pi}{6}\\right) = \\cos\\!\\left(\\dfrac{\\pi}{6}\\right) = \\dfrac{\\sqrt{3}}{2}$ (périodicité $2\\pi$ et parité de $\\cos$).\n\n' +
        '**2. Simplification de $A(x)$ et $B(x)$**\n\n' +
        'Rappelons les formules d’angles associés valables pour tout $x \\in \\mathbb{R}$ :\n' +
        '- $\\cos(-x) = \\cos(x)$ et $\\sin(-x) = -\\sin(x)$ ;\n' +
        '- $\\cos(\\pi - x) = -\\cos(x)$ et $\\sin(\\pi - x) = \\sin(x)$ ;\n' +
        '- $\\cos(\\pi + x) = -\\cos(x)$ ;\n' +
        '- $\\sin\\!\\left(\\dfrac{\\pi}{2} - x\\right) = \\cos(x)$ et $\\cos\\!\\left(\\dfrac{\\pi}{2} + x\\right) = -\\sin(x)$.\n\n' +
        'On remplace terme à terme :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'A(x) &= (-\\cos x) + (\\cos x) + (-\\cos x) - (-\\sin x) \\\\\n' +
        '&= -\\cos(x) + \\cos(x) - \\cos(x) + \\sin(x) \\\\\n' +
        '&= \\sin(x) - \\cos(x).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'B(x) &= (\\sin x) + (-\\sin x) + (\\cos x) - (\\cos x) \\\\\n' +
        '&= 0.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '*Vérification rapide :* pour $x = 0$, $A(0) = \\cos(\\pi) + \\sin(\\pi/2) + \\cos(\\pi) - 0 = -1 + 1 - 1 = -1 = \\sin(0) - \\cos(0)$, et $B(0) = 0 + 0 + 1 - 1 = 0$. Cohérent !\n\n' +
        '**3. Calcul de $\\sin(x)$ et d’angles associés**\n\n' +
        'a) D’après la relation fondamentale $\\cos^2(x) + \\sin^2(x) = 1$, on a :\n' +
        '$$\n' +
        '\\sin^2(x) = 1 - \\cos^2(x) = 1 - \\left(-\\frac{3}{5}\\right)^2 = 1 - \\frac{9}{25} = \\frac{16}{25}.\n' +
        '$$\n' +
        'Ainsi $\\sin(x) = \\dfrac{4}{5}$ ou $\\sin(x) = -\\dfrac{4}{5}$.\n' +
        'Or, par hypothèse, $x \\in \\left[\\dfrac{\\pi}{2}\\,;\\, \\pi\\right]$ (deuxième quadrant du cercle trigonométrique), où l’ordonnée $\\sin(x)$ est **positive ou nulle** ($\\sin(x) \\ge 0$). On en conclut :\n' +
        '$$\n' +
        '\\sin(x) = \\frac{4}{5}.\n' +
        '$$\n\n' +
        'b) À l’aide des formules d’angles associés :\n' +
        '- $\\sin(\\pi - x) = \\sin(x) = \\dfrac{4}{5}$ ;\n' +
        '- $\\cos\\!\\left(\\dfrac{\\pi}{2} - x\\right) = \\sin(x) = \\dfrac{4}{5}$ ;\n' +
        '- $\\sin\\!\\left(\\dfrac{\\pi}{2} + x\\right) = \\cos(x) = -\\dfrac{3}{5}$.',
      agregNote:
        'Ne mémorisez jamais les huit formules d’angles associés « par cœur à l’aveugle » : un croquis du cercle trigonométrique tracé en $5$ secondes avec un petit angle $x \\approx 20^\\circ$ permet de lire instantanément toutes les symétries sans aucune erreur de signe. Et pensez toujours à tester vos simplifications sur $x = 0$ et $x = \\frac{\\pi}{2}$ !'
    },
    {
      id: 'ex-1re-6-3',
      level: '1re',
      chapterId: '1re-6',
      title: 'Équation trigonométrique quadratique $2\\cos^2(x) - \\cos(x) - 1 = 0$',
      difficulty: 3,
      duration: '20 min',
      tags: ['Équation trigonométrique', 'Second degré', 'Changement de variable'],
      statement:
        '1. Résoudre dans $\\mathbb{R}$ l’équation du second degré $2X^2 - X - 1 = 0$.\n\n' +
        '2. En posant le changement de variable $X = \\cos(x)$, résoudre dans $\\mathbb{R}$, puis dans l’intervalle $]-\\pi\\,;\\, \\pi]$, l’équation :\n' +
        '$$\n' +
        '(E_1) : 2\\cos^2(x) - \\cos(x) - 1 = 0.\n' +
        '$$\n' +
        'Représenter mentalement les points images des solutions sur le cercle trigonométrique : quelle figure géométrique forment-ils ?\n\n' +
        '3. À l’aide de la relation fondamentale $\\cos^2(x) + \\sin^2(x) = 1$, se ramener à une équation ne contenant que $\\cos(x)$ afin de résoudre dans $[0\\,;\\, 2\\pi[$ l’équation :\n' +
        '$$\n' +
        '(E_2) : 2\\sin^2(x) + 3\\cos(x) - 3 = 0.\n' +
        '$$\n\n' +
        '4. **Vigilance sur le domaine des valeurs :** Résoudre dans $[0\\,;\\, 2\\pi[$ l’équation $(E_3) : 2\\cos^2(x) - 5\\cos(x) + 2 = 0$, en expliquant clairement pourquoi l’une des racines du trinôme ne fournit aucune solution en $x$.',
      hints: [
        'Pour la question 3, substituez $\\sin^2(x) = 1 - \\cos^2(x)$ dans $(E_2)$ : vous obtenez une équation du second degré en $X = \\cos(x)$ que l’on peut multiplier par $-1$ pour avoir un coefficient dominant positif.',
        'Une équation $\\cos(x) = a$ n’admet de solutions réelles que si $a \\in [-1\\,;\\, 1]$. Si une racine $X_i$ vérifie $|X_i| > 1$, elle doit être explicitement écartée !'
      ],
      solution:
        '**1. Résolution de $2X^2 - X - 1 = 0$**\n\n' +
        'Calculons le discriminant $\\Delta$ :\n' +
        '$$\n' +
        '\\Delta = (-1)^2 - 4 \\times 2 \\times (-1) = 1 + 8 = 9 = 3^2 > 0.\n' +
        '$$\n' +
        'L’équation admet deux racines réelles distinctes :\n' +
        '$$\n' +
        'X_1 = \\frac{1 - 3}{4} = -\\frac{1}{2} \\qquad \\text{et} \\qquad X_2 = \\frac{1 + 3}{4} = 1.\n' +
        '$$\n\n' +
        '**2. Résolution de $(E_1) : 2\\cos^2(x) - \\cos(x) - 1 = 0$**\n\n' +
        'En posant $X = \\cos(x)$, l’équation $(E_1)$ équivaut, d’après la question 1, à :\n' +
        '$$\n' +
        '\\cos(x) = 1 \\qquad \\text{ou} \\qquad \\cos(x) = -\\frac{1}{2}.\n' +
        '$$\n' +
        '- **Cas 1 : $\\cos(x) = 1 = \\cos(0)$.**\n' +
        '  Dans $\\mathbb{R}$, les solutions sont $x = 2k\\pi$ ($k \\in \\mathbb{Z}$).\n' +
        '  Dans $]-\\pi\\,;\\, \\pi]$, l’unique solution est $x = 0$.\n' +
        '- **Cas 2 : $\\cos(x) = -\\dfrac{1}{2} = \\cos\\!\\left(\\dfrac{2\\pi}{3}\\right)$.**\n' +
        '  Dans $\\mathbb{R}$, les solutions sont $x = \\dfrac{2\\pi}{3} + 2k\\pi$ ou $x = -\\dfrac{2\\pi}{3} + 2k\\pi$ ($k \\in \\mathbb{Z}$).\n' +
        '  Dans $]-\\pi\\,;\\, \\pi]$, les solutions sont $x = -\\dfrac{2\\pi}{3}$ et $x = \\dfrac{2\\pi}{3}$.\n\n' +
        'Au final :\n' +
        '- dans $\\mathbb{R}$ : $\\mathcal{S}_{\\mathbb{R}} = \\left\\{2k\\pi \\;\\middle|\\; k \\in \\mathbb{Z}\\right\\} \\cup \\left\\{\\dfrac{2\\pi}{3} + 2k\\pi \\;\\middle|\\; k \\in \\mathbb{Z}\\right\\} \\cup \\left\\{-\\dfrac{2\\pi}{3} + 2k\\pi \\;\\middle|\\; k \\in \\mathbb{Z}\\right\\}$ (qui s’écrit aussi $\\left\\{\\dfrac{2m\\pi}{3} \\;\\middle|\\; m \\in \\mathbb{Z}\\right\\}$) ;\n' +
        '- dans $]-\\pi\\,;\\, \\pi]$ : **$\\mathcal{S}_1 = \\left\\{-\\dfrac{2\\pi}{3}\\,;\\, 0\\,;\\, \\dfrac{2\\pi}{3}\\right\\}$**.\n\n' +
        '*Interprétation géométrique :* les trois points images sont régulièrement espacés d’un angle de $\\dfrac{2\\pi}{3}$ sur le cercle trigonométrique ; ils forment un **triangle équilatéral** inscrit dans le cercle.\n\n' +
        '**3. Résolution de $(E_2) : 2\\sin^2(x) + 3\\cos(x) - 3 = 0$ dans $[0\\,;\\, 2\\pi[$**\n\n' +
        'Comme $\\sin^2(x) = 1 - \\cos^2(x)$ pour tout $x \\in \\mathbb{R}$, on a :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '2(1 - \\cos^2(x)) + 3\\cos(x) - 3 = 0 &\\iff -2\\cos^2(x) + 3\\cos(x) - 1 = 0 \\\\\n' +
        '&\\iff 2\\cos^2(x) - 3\\cos(x) + 1 = 0.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'En posant $X = \\cos(x)$, l’équation $2X^2 - 3X + 1 = 0$ a pour discriminant $\\Delta = (-3)^2 - 4 \\times 2 \\times 1 = 1$, d’où les racines $X_1 = \\dfrac{3 - 1}{4} = \\dfrac{1}{2}$ et $X_2 = \\dfrac{3 + 1}{4} = 1$.\n' +
        'Ces deux valeurs appartiennent bien à $[-1\\,;\\, 1]$ :\n' +
        '- $\\cos(x) = 1$ dans $[0\\,;\\, 2\\pi[$ donne $x = 0$ (attention : $2\\pi \\notin [0\\,;\\, 2\\pi[$) ;\n' +
        '- $\\cos(x) = \\dfrac{1}{2} = \\cos\\!\\left(\\dfrac{\\pi}{3}\\right)$ dans $[0\\,;\\, 2\\pi[$ donne $x = \\dfrac{\\pi}{3}$ ou $x = 2\\pi - \\dfrac{\\pi}{3} = \\dfrac{5\\pi}{3}$.\n\n' +
        'Ainsi, dans $[0\\,;\\, 2\\pi[$, **$\\mathcal{S}_2 = \\left\\{0\\,;\\, \\dfrac{\\pi}{3}\\,;\\, \\dfrac{5\\pi}{3}\\right\\}$**.\n\n' +
        '**4. Résolution de $(E_3) : 2\\cos^2(x) - 5\\cos(x) + 2 = 0$ dans $[0\\,;\\, 2\\pi[$**\n\n' +
        'Posons $X = \\cos(x)$. Le trinôme $2X^2 - 5X + 2 = 0$ a pour discriminant $\\Delta = 25 - 16 = 9 = 3^2$, d’où :\n' +
        '$$\n' +
        'X_1 = \\frac{5 - 3}{4} = \\frac{1}{2} \\qquad \\text{et} \\qquad X_2 = \\frac{5 + 3}{4} = 2.\n' +
        '$$\n' +
        'Or, pour tout réel $x$, $-1 \\le \\cos(x) \\le 1$. L’équation $\\cos(x) = 2$ n’admet donc **aucune solution réelle**.\n' +
        'Il reste uniquement $\\cos(x) = \\dfrac{1}{2}$, qui donne sur $[0\\,;\\, 2\\pi[$ exactement deux solutions :\n' +
        '$$\n' +
        '\\mathcal{S}_3 = \\left\\{\\frac{\\pi}{3}\\,;\\, \\frac{5\\pi}{3}\\right\\}.\n' +
        '$$',
      agregNote:
        'Deux vérifications obligatoires avant d’encadrer votre ensemble de solutions : (1) contrôler que chaque racine $X_i$ vérifie bien $|X_i| \\le 1$ ; (2) vérifier scrupuleusement l’ouverture ou la fermeture des bornes de l’intervalle demandé ($]-\\pi\\,;\\, \\pi]$ exclut $-\\pi$ mais inclut $\\pi$, tandis que $[0\\,;\\, 2\\pi[$ inclut $0$ mais exclut $2\\pi$).'
    },
    {
      id: 'ex-1re-6-4',
      level: '1re',
      chapterId: '1re-6',
      title: 'Inéquations trigonométriques sur $[-\\pi\\,;\\, \\pi]$, parité et périodicité (Défi Majorant)',
      difficulty: 4,
      duration: '28 min',
      tags: ['Inéquation trigonométrique', 'Parité', 'Périodicité', 'Défi Majorant'],
      statement:
        '**Partie A — Parité et périodicité (réduction d’un domaine d’étude)**\n\n' +
        '1. Étudier la parité et la périodicité des deux fonctions définies sur $\\mathbb{R}$ par :\n' +
        '$$\n' +
        'f(x) = \\frac{\\sin(x)}{2 + \\cos(2x)} \\qquad \\text{et} \\qquad g(x) = \\cos(2x) + \\cos^2(x).\n' +
        '$$\n' +
        'En déduire l’intervalle d’étude le plus petit possible permettant de reconstruire intégralement la courbe représentative de $g$ sur $\\mathbb{R}$.\n\n' +
        '**Partie B — Inéquation produit sur $[-\\pi\\,;\\, \\pi]$**\n\n' +
        '2. Résoudre dans $[-\\pi\\,;\\, \\pi]$ l’inéquation :\n' +
        '$$\n' +
        '(I_1) : \\left(2\\cos(x) - \\sqrt{2}\\right)\\left(2\\sin(x) + 1\\right) \\ge 0.\n' +
        '$$\n' +
        'On présentera soigneusement le signe de chaque facteur puis le tableau de signes récapitulatif sur $[-\\pi\\,;\\, \\pi]$.\n\n' +
        '**Partie C — Inéquation quadratique et utilisation de la parité**\n\n' +
        '3. On considère la fonction $h(x) = 2\\cos^2(x) + \\cos(x) - 1$ sur $[-\\pi\\,;\\, \\pi]$.\n' +
        'a) Démontrer que $h$ est paire.\n' +
        'b) Factoriser $2X^2 + X - 1$ et déterminer les réels $X \\in [-1\\,;\\, 1]$ tels que $2X^2 + X - 1 < 0$.\n' +
        'c) En résolvant d’abord sur $[0\\,;\\, \\pi]$ puis en utilisant la parité de $h$, résoudre dans $[-\\pi\\,;\\, \\pi]$ l’inéquation stricte :\n' +
        '$$\n' +
        '(I_2) : 2\\cos^2(x) + \\cos(x) - 1 < 0.\n' +
        '$$',
      hints: [
        'Pour $g(x) = \\cos(2x) + \\cos^2(x)$, testez une période plus petite que $2\\pi$ : calculez $g(x + \\pi)$ en rappelant que $\\cos(2(x + \\pi)) = \\cos(2x + 2\\pi)$ et $\\cos(x + \\pi) = -\\cos(x)$ !',
        'Pour $(I_2)$, attention au sens strict ($< 0$) : la valeur $\\cos(x) = -1$ annule $h(x)$, donc les bornes $x = -\\pi$ et $x = \\pi$ doivent être **exclues** de l’ensemble des solutions !'
      ],
      solution:
        '**1. Parité et périodicité de $f$ et $g$**\n\n' +
        '- **Étude de $f(x) = \\dfrac{\\sin(x)}{2 + \\cos(2x)}$ :**\n' +
        '  Pour tout $x \\in \\mathbb{R}$, $\\cos(2x) \\ge -1$ donc $2 + \\cos(2x) \\ge 1 > 0$ : $f$ est bien définie sur $\\mathbb{R}$ (symétrique par rapport à $0$).\n' +
        '  - *Parité :* $f(-x) = \\dfrac{\\sin(-x)}{2 + \\cos(-2x)} = \\dfrac{-\\sin(x)}{2 + \\cos(2x)} = -f(x)$. Ainsi **$f$ est impaire** (courbe symétrique par rapport à l’origine $O$).\n' +
        '  - *Périodicité :* $f(x + 2\\pi) = \\dfrac{\\sin(x + 2\\pi)}{2 + \\cos(2x + 4\\pi)} = \\dfrac{\\sin(x)}{2 + \\cos(2x)} = f(x)$, donc **$f$ est $2\\pi$-périodique**.\n\n' +
        '- **Étude de $g(x) = \\cos(2x) + \\cos^2(x)$ :**\n' +
        '  - *Parité :* pour tout $x \\in \\mathbb{R}$, $g(-x) = \\cos(-2x) + (\\cos(-x))^2 = \\cos(2x) + \\cos^2(x) = g(x)$, donc **$g$ est paire** (symétrie par rapport à l’axe des ordonnées).\n' +
        '  - *Périodicité :* pour tout $x \\in \\mathbb{R}$,\n' +
        '$$\n' +
        'g(x + \\pi) = \\cos(2x + 2\\pi) + (\\cos(x + \\pi))^2 = \\cos(2x) + (-\\cos(x))^2 = \\cos(2x) + \\cos^2(x) = g(x).\n' +
        '$$\n' +
        '  Ainsi **$g$ est $\\pi$-périodique** !\n' +
        '  *Réduction du domaine d’étude :* par $\\pi$-périodicité, il suffit d’étudier $g$ sur un intervalle de longueur $\\pi$, tel que $\\left[-\\dfrac{\\pi}{2}\\,;\\, \\dfrac{\\pi}{2}\\right]$ ; par parité, il suffit de l’étudier sur **$\\left[0\\,;\\, \\dfrac{\\pi}{2}\\right]$**, de compléter par symétrie axiale sur $\\left[-\\dfrac{\\pi}{2}\\,;\\, \\dfrac{\\pi}{2}\\right]$, puis de translater périodiquement de pas $\\pi$.\n\n' +
        '**2. Résolution de $(I_1) : \\left(2\\cos(x) - \\sqrt{2}\\right)\\left(2\\sin(x) + 1\\right) \\ge 0$ sur $[-\\pi\\,;\\, \\pi]$**\n\n' +
        'Étudions le signe de chacun des deux facteurs sur $[-\\pi\\,;\\, \\pi]$ à l’aide du cercle trigonométrique :\n\n' +
        '- **Premier facteur : $2\\cos(x) - \\sqrt{2}$.**\n' +
        '  $2\\cos(x) - \\sqrt{2} = 0 \\iff \\cos(x) = \\dfrac{\\sqrt{2}}{2}$, ce qui donne sur $[-\\pi\\,;\\, \\pi]$ : $x = -\\dfrac{\\pi}{4}$ ou $x = \\dfrac{\\pi}{4}$.\n' +
        '  Par lecture des abscisses sur le cercle trigonométrique, $2\\cos(x) - \\sqrt{2} > 0 \\iff \\cos(x) > \\dfrac{\\sqrt{2}}{2} \\iff x \\in \\left]-\\dfrac{\\pi}{4}\\,;\\, \\dfrac{\\pi}{4}\\right[$, et il est strictement négatif sur $\\left[-\\pi\\,;\\, -\\dfrac{\\pi}{4}\\right[ \\cup \\left]\\dfrac{\\pi}{4}\\,;\\, \\pi\\right]$.\n\n' +
        '- **Second facteur : $2\\sin(x) + 1$.**\n' +
        '  $2\\sin(x) + 1 = 0 \\iff \\sin(x) = -\\dfrac{1}{2}$, ce qui donne sur $[-\\pi\\,;\\, \\pi]$ : $x = -\\dfrac{5\\pi}{6}$ ou $x = -\\dfrac{\\pi}{6}$.\n' +
        '  Par lecture des ordonnées sur le cercle trigonométrique, $2\\sin(x) + 1 < 0 \\iff \\sin(x) < -\\dfrac{1}{2} \\iff x \\in \\left]-\\dfrac{5\\pi}{6}\\,;\\, -\\dfrac{\\pi}{6}\\right[$, et il est strictement positif sur $\\left[-\\pi\\,;\\, -\\dfrac{5\\pi}{6}\\right[ \\cup \\left]-\\dfrac{\\pi}{6}\\,;\\, \\pi\\right]$.\n\n' +
        '- **Classement des valeurs charnières :** $-\\pi < -\\dfrac{5\\pi}{6} < -\\dfrac{\\pi}{4} < -\\dfrac{\\pi}{6} < \\dfrac{\\pi}{4} < \\pi$.\n\n' +
        '| Intervalle | $2\\cos(x) - \\sqrt{2}$ | $2\\sin(x) + 1$ | Produit |\n' +
        '| --- | --- | --- | --- |\n' +
        '| $\\left[-\\pi\\,;\\, -\\frac{5\\pi}{6}\\right[$ | $-$ | $+$ | $-$ |\n' +
        '| $\\left]-\\frac{5\\pi}{6}\\,;\\, -\\frac{\\pi}{4}\\right[$ | $-$ | $-$ | **$+$** |\n' +
        '| $\\left]-\\frac{\\pi}{4}\\,;\\, -\\frac{\\pi}{6}\\right[$ | $+$ | $-$ | $-$ |\n' +
        '| $\\left]-\\frac{\\pi}{6}\\,;\\, \\frac{\\pi}{4}\\right[$ | $+$ | $+$ | **$+$** |\n' +
        '| $\\left]\\frac{\\pi}{4}\\,;\\, \\pi\\right]$ | $-$ | $+$ | $-$ |\n\n' +
        'Comme l’inégalité est large ($\\ge 0$), on inclut les quatre zéros $-\\dfrac{5\\pi}{6}$, $-\\dfrac{\\pi}{4}$, $-\\dfrac{\\pi}{6}$ et $\\dfrac{\\pi}{4}$ :\n' +
        '$$\n' +
        '\\mathcal{S}_1 = \\left[-\\frac{5\\pi}{6}\\,;\\, -\\frac{\\pi}{4}\\right] \\cup \\left[-\\frac{\\pi}{6}\\,;\\, \\frac{\\pi}{4}\\right].\n' +
        '$$\n' +
        '*Vérification rapide :* en $x = -\\dfrac{\\pi}{2} \\in \\mathcal{S}_1$, $(-\\sqrt{2})(-1) = \\sqrt{2} > 0$ ; en $x = 0 \\in \\mathcal{S}_1$, $(2 - \\sqrt{2})(1) > 0$ ; en $x = \\pi \\notin \\mathcal{S}_1$, $(-2 - \\sqrt{2})(1) < 0$. Tout concorde !\n\n' +
        '**3. Résolution de $(I_2) : 2\\cos^2(x) + \\cos(x) - 1 < 0$ sur $[-\\pi\\,;\\, \\pi]$**\n\n' +
        'a) Pour tout $x \\in [-\\pi\\,;\\, \\pi]$, $-x \\in [-\\pi\\,;\\, \\pi]$ et :\n' +
        '$$\n' +
        'h(-x) = 2\\cos^2(-x) + \\cos(-x) - 1 = 2\\cos^2(x) + \\cos(x) - 1 = h(x).\n' +
        '$$\n' +
        'La fonction $h$ est donc **paire** : l’ensemble des solutions de $h(x) < 0$ sur $[-\\pi\\,;\\, \\pi]$ est symétrique par rapport à $0$.\n\n' +
        'b) Pour le trinôme $P(X) = 2X^2 + X - 1$, on a $\\Delta = 1^2 - 4(2)(-1) = 9 = 3^2$, d’où les racines $X_1 = \\dfrac{-1 - 3}{4} = -1$ et $X_2 = \\dfrac{-1 + 3}{4} = \\dfrac{1}{2}$, et la factorisation :\n' +
        '$$\n' +
        '2X^2 + X - 1 = 2(X + 1)\\left(X - \\frac{1}{2}\\right).\n' +
        '$$\n' +
        'Son coefficient dominant $2$ étant strictement positif, $P(X) < 0$ si et seulement si $X$ est strictement compris entre ses racines :\n' +
        '$$\n' +
        'P(X) < 0 \\iff -1 < X < \\frac{1}{2}.\n' +
        '$$\n\n' +
        'c) Ainsi, $(I_2)$ équivaut à $-1 < \\cos(x) < \\dfrac{1}{2}$.\n' +
        '- **Sur $[0\\,;\\, \\pi]$ :** la fonction $\\cos$ est strictement décroissante de $\\cos(0) = 1$ à $\\cos(\\pi) = -1$, en prenant la valeur $\\dfrac{1}{2}$ en $x = \\dfrac{\\pi}{3}$. Donc :\n' +
        '$$\n' +
        'x \\in [0\\,;\\, \\pi] \\text{ et } -1 < \\cos(x) < \\frac{1}{2} \\iff x \\in \\left]\\frac{\\pi}{3}\\,;\\, \\pi\\right[.\n' +
        '$$\n' +
        '- **Sur $[-\\pi\\,;\\, \\pi]$ par parité de $h$ :** on adjoint l’intervalle symétrique $\\left]-\\pi\\,;\\, -\\dfrac{\\pi}{3}\\right[$. Les bornes $-\\pi$ et $\\pi$ sont bien exclues car $h(-\\pi) = h(\\pi) = 2(-1)^2 + (-1) - 1 = 0 \\not< 0$.\n\n' +
        'L’ensemble des solutions sur $[-\\pi\\,;\\, \\pi]$ est donc :\n' +
        '$$\n' +
        '\\mathcal{S}_2 = \\left]-\\pi\\,;\\, -\\frac{\\pi}{3}\\right[ \\cup \\left]\\frac{\\pi}{3}\\,;\\, \\pi\\right[.\n' +
        '$$',
      agregNote:
        'Pour toute inéquation trigonométrique sur un intervalle symétrique $[-\\pi\\,;\\, \\pi]$, le réflexe de majorant consiste d’abord à tester la parité. Sur $[0\\,;\\, \\pi]$, $\\cos$ est bijective et strictement décroissante : cela transforme instantanément une double inégalité sur $\\cos(x)$ en un unique intervalle sans risquer d’oublier une branche !'
    },

    // -------------------------------------------------------------------------
    // 1re-7 : Produit scalaire dans le plan (4 exercices : ex-1re-7-3 à ex-1re-7-6)
    // -------------------------------------------------------------------------
    {
      id: 'ex-1re-7-3',
      level: '1re',
      chapterId: '1re-7',
      title: 'Identités de polarisation et calcul d’angle dans un triangle quelconque',
      difficulty: 1,
      duration: '15 min',
      tags: ['Polarisation', 'Produit scalaire', 'Angle', 'Socle'],
      statement:
        '1. Soient $\\vec{u}$ et $\\vec{v}$ deux vecteurs du plan tels que $\\|\\vec{u}\\| = 4$, $\\|\\vec{v}\\| = 5$ et $\\|\\vec{u} + \\vec{v}\\| = 7$.\n' +
        'a) Calculer $\\vec{u} \\cdot \\vec{v}$ à l’aide d’une identité de polarisation.\n' +
        'b) En déduire la valeur exacte de $\\|\\vec{u} - \\vec{v}\\|$, puis vérifier le résultat à l’aide de l’identité du parallélogramme $\\|\\vec{u} + \\vec{v}\\|^2 + \\|\\vec{u} - \\vec{v}\\|^2 = 2(\\|\\vec{u}\\|^2 + \\|\\vec{v}\\|^2)$.\n\n' +
        '2. On considère un triangle $ABC$ dont les longueurs des trois côtés sont $AB = 6$, $AC = 8$ et $BC = 2\\sqrt{13}$.\n' +
        'a) En remarquant que $\\overrightarrow{AB} - \\overrightarrow{AC} = \\overrightarrow{CB}$, calculer le produit scalaire $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$ par polarisation.\n' +
        'b) En déduire la valeur exacte de $\\cos\\!\\left(\\widehat{BAC}\\right)$, puis la mesure exacte de l’angle $\\widehat{BAC}$ (en radians et en degrés).\n' +
        'c) Calculer l’aire exacte du triangle $ABC$.',
      hints: [
        'Les deux identités de polarisation fondamentales sont $\\vec{u} \\cdot \\vec{v} = \\dfrac{1}{2}\\left(\\|\\vec{u} + \\vec{v}\\|^2 - \\|\\vec{u}\\|^2 - \\|\\vec{v}\\|^2\\right)$ et $\\vec{u} \\cdot \\vec{v} = \\dfrac{1}{2}\\left(\\|\\vec{u}\\|^2 + \\|\\vec{v}\\|^2 - \\|\\vec{u} - \\vec{v}\\|^2\\right)$.',
        'Pour l’aire du triangle $ABC$, la hauteur issue de $C$ vaut $AC \\times \\sin\\!\\left(\\widehat{BAC}\\right)$, ce qui donne la formule classique $\\mathcal{A}_{ABC} = \\dfrac{1}{2} AB \\cdot AC \\cdot \\sin\\!\\left(\\widehat{BAC}\\right)$.'
      ],
      solution:
        '**1. Produit scalaire et norme de $\\vec{u} - \\vec{v}$**\n\n' +
        'a) D’après la première identité de polarisation :\n' +
        '$$\n' +
        '\\vec{u} \\cdot \\vec{v} = \\frac{1}{2}\\left(\\|\\vec{u} + \\vec{v}\\|^2 - \\|\\vec{u}\\|^2 - \\|\\vec{v}\\|^2\\right) = \\frac{1}{2}\\left(7^2 - 4^2 - 5^2\\right) = \\frac{49 - 16 - 25}{2} = \\frac{8}{2} = 4.\n' +
        '$$\n\n' +
        'b) Développons $\\|\\vec{u} - \\vec{v}\\|^2$ :\n' +
        '$$\n' +
        '\\|\\vec{u} - \\vec{v}\\|^2 = \\|\\vec{u}\\|^2 + \\|\\vec{v}\\|^2 - 2\\,\\vec{u} \\cdot \\vec{v} = 16 + 25 - 2 \\times 4 = 33.\n' +
        '$$\n' +
        'Comme une norme est positive, on obtient **$\\|\\vec{u} - \\vec{v}\\| = \\sqrt{33}$**.\n' +
        '*Vérification par l’identité du parallélogramme :*\n' +
        '$$\n' +
        '\\|\\vec{u} + \\vec{v}\\|^2 + \\|\\vec{u} - \\vec{v}\\|^2 = 49 + 33 = 82, \\qquad 2(\\|\\vec{u}\\|^2 + \\|\\vec{v}\\|^2) = 2(16 + 25) = 82.\n' +
        '$$\n' +
        'L’égalité est parfaitement vérifiée.\n\n' +
        '**2. Calcul d’angle et d’aire dans le triangle $ABC$**\n\n' +
        'a) Comme $\\overrightarrow{AB} - \\overrightarrow{AC} = \\overrightarrow{AB} + \\overrightarrow{CA} = \\overrightarrow{CB}$, la seconde identité de polarisation donne :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\overrightarrow{AB} \\cdot \\overrightarrow{AC} &= \\frac{1}{2}\\left(AB^2 + AC^2 - CB^2\\right) \\\\\n' +
        '&= \\frac{1}{2}\\left(6^2 + 8^2 - (2\\sqrt{13})^2\\right) \\\\\n' +
        '&= \\frac{1}{2}(36 + 64 - 52) = \\frac{48}{2} = 24.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        'b) Par la définition trigonométrique du produit scalaire :\n' +
        '$$\n' +
        '\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = AB \\times AC \\times \\cos\\!\\left(\\widehat{BAC}\\right) \\implies \\cos\\!\\left(\\widehat{BAC}\\right) = \\frac{\\overrightarrow{AB} \\cdot \\overrightarrow{AC}}{AB \\times AC} = \\frac{24}{6 \\times 8} = \\frac{24}{48} = \\frac{1}{2}.\n' +
        '$$\n' +
        'Puisque l’angle géométrique $\\widehat{BAC}$ appartient à $]0\\,;\\, \\pi[$, on en déduit de manière unique :\n' +
        '$$\n' +
        '\\widehat{BAC} = \\frac{\\pi}{3}\\,\\text{rad} = 60^\\circ.\n' +
        '$$\n\n' +
        'c) L’aire du triangle $ABC$ vaut :\n' +
        '$$\n' +
        '\\mathcal{A}_{ABC} = \\frac{1}{2} AB \\cdot AC \\cdot \\sin\\!\\left(\\widehat{BAC}\\right) = \\frac{1}{2} \\times 6 \\times 8 \\times \\sin\\!\\left(\\frac{\\pi}{3}\\right) = 24 \\times \\frac{\\sqrt{3}}{2} = 12\\sqrt{3}.\n' +
        '$$',
      agregNote:
        'Notez que l’identité de polarisation $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\frac{1}{2}(AB^2 + AC^2 - BC^2)$ n’est rien d’autre que le théorème d’Al-Kashi écrit sous forme vectorielle ! Elle est particulièrement rapide lorsqu’on connaît les trois côtés d’un triangle (ou les normes de deux vecteurs et de leur somme/différence).'
    },
    {
      id: 'ex-1re-7-4',
      level: '1re',
      chapterId: '1re-7',
      title: 'Orthogonalité de droites dans un carré et un rectangle par relation de Chasles',
      difficulty: 2,
      duration: '20 min',
      tags: ['Orthogonalité', 'Relation de Chasles', 'Carré', 'Rectangle'],
      statement:
        '**Partie A — Dans un carré**\n\n' +
        'Soit $ABCD$ un carré de côté $a > 0$. On note $I$ le milieu du segment $[AB]$ et $J$ le milieu du segment $[BC]$.\n' +
        '1. Décomposer les vecteurs $\\overrightarrow{DI}$ et $\\overrightarrow{AJ}$ à l’aide de la relation de Chasles en fonction des vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{AD}$.\n' +
        '2. En calculant le produit scalaire $\\overrightarrow{DI} \\cdot \\overrightarrow{AJ}$ par bilinéarité, démontrer que les droites $(DI)$ et $(AJ)$ sont perpendiculaires.\n' +
        '3. Retrouver ce résultat en munissant le plan d’un repère orthonormé convenablement choisi.\n\n' +
        '**Partie B — Dans un rectangle (recherche de position)**\n\n' +
        'Soit $EFGH$ un rectangle tel que $EF = 6$ et $EH = 4$. On place un point $M$ sur le segment $[EF]$ tel que $EM = x$ (avec $x \\in [0\\,;\\, 6]$) et le point $N$ sur le segment $[FG]$ tel que $FN = 3$.\n' +
        '4. En décomposant $\\overrightarrow{HM} = \\overrightarrow{HE} + \\overrightarrow{EM}$ et $\\overrightarrow{EN} = \\overrightarrow{EF} + \\overrightarrow{FN}$, exprimer le produit scalaire $\\overrightarrow{HM} \\cdot \\overrightarrow{EN}$ en fonction de $x$.\n' +
        '5. En déduire l’unique position du point $M$ sur $[EF]$ pour laquelle les droites $(HM)$ et $(EN)$ sont perpendiculaires.',
      hints: [
        'Dans un carré ou un rectangle, les deux côtés adjacents forment des vecteurs orthogonaux ($\\overrightarrow{AB} \\cdot \\overrightarrow{AD} = 0$) : lorsqu’on développe un produit scalaire sur cette base, les termes croisés s’annulent instantanément !',
        'Dans la partie B, vérifiez bien le sens des vecteurs colinéaires : $\\overrightarrow{HE} = -\\overrightarrow{EH}$ tandis que $\\overrightarrow{FN}$ est de même sens que $\\overrightarrow{FG} = \\overrightarrow{EH}$, donc $\\overrightarrow{HE} \\cdot \\overrightarrow{FN} = -EH \\times FN < 0$.'
      ],
      solution:
        '**Partie A — Orthogonalité dans le carré $ABCD$**\n\n' +
        '1. Par la relation de Chasles et les définitions des milieux $I$ et $J$ ($\\overrightarrow{AI} = \\frac{1}{2}\\overrightarrow{AB}$ et $\\overrightarrow{BJ} = \\frac{1}{2}\\overrightarrow{BC} = \\frac{1}{2}\\overrightarrow{AD}$) :\n' +
        '$$\n' +
        '\\overrightarrow{DI} = \\overrightarrow{DA} + \\overrightarrow{AI} = -\\overrightarrow{AD} + \\frac{1}{2}\\overrightarrow{AB} \\qquad \\text{et} \\qquad \\overrightarrow{AJ} = \\overrightarrow{AB} + \\overrightarrow{BJ} = \\overrightarrow{AB} + \\frac{1}{2}\\overrightarrow{AD}.\n' +
        '$$\n\n' +
        '2. Développons le produit scalaire $\\overrightarrow{DI} \\cdot \\overrightarrow{AJ}$ par bilinéarité :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\overrightarrow{DI} \\cdot \\overrightarrow{AJ} &= \\left(-\\overrightarrow{AD} + \\frac{1}{2}\\overrightarrow{AB}\\right) \\cdot \\left(\\overrightarrow{AB} + \\frac{1}{2}\\overrightarrow{AD}\\right) \\\\\n' +
        '&= -\\overrightarrow{AD} \\cdot \\overrightarrow{AB} - \\frac{1}{2}AD^2 + \\frac{1}{2}AB^2 + \\frac{1}{4}\\overrightarrow{AB} \\cdot \\overrightarrow{AD}.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Or, $ABCD$ étant un carré de côté $a$, on a $(AB) \\perp (AD)$ (donc $\\overrightarrow{AB} \\cdot \\overrightarrow{AD} = 0$) et $AB = AD = a$. Il reste :\n' +
        '$$\n' +
        '\\overrightarrow{DI} \\cdot \\overrightarrow{AJ} = -\\frac{1}{2}a^2 + \\frac{1}{2}a^2 = 0.\n' +
        '$$\n' +
        'Les vecteurs non nuls $\\overrightarrow{DI}$ et $\\overrightarrow{AJ}$ étant orthogonaux, les droites **$(DI)$ et $(AJ)$ sont perpendiculaires**.\n\n' +
        '3. *Vérification en repère orthonormé :* choisissons le repère orthonormé $\\left(A\\,;\\, \\frac{1}{a}\\overrightarrow{AB}, \\frac{1}{a}\\overrightarrow{AD}\\right)$ (ou directement en prenant $a$ comme unité : $A(0\\,;\\, 0)$, $B(a\\,;\\, 0)$, $C(a\\,;\\, a)$, $D(0\\,;\\, a)$).\n' +
        'Alors $I\\!\\left(\\dfrac{a}{2}\\,;\\, 0\\right)$ et $J\\!\\left(a\\,;\\, \\dfrac{a}{2}\\right)$, d’où $\\overrightarrow{DI}\\begin{pmatrix} a/2 \\\\ -a \\end{pmatrix}$ et $\\overrightarrow{AJ}\\begin{pmatrix} a \\\\ a/2 \\end{pmatrix}$.\n' +
        'Leur produit scalaire analytique vaut $\\dfrac{a}{2} \\times a + (-a) \\times \\dfrac{a}{2} = \\dfrac{a^2}{2} - \\dfrac{a^2}{2} = 0$. On retrouve immédiatement $(DI) \\perp (AJ)$.\n\n' +
        '**Partie B — Orthogonalité dans le rectangle $EFGH$**\n\n' +
        '4. Développons $\\overrightarrow{HM} \\cdot \\overrightarrow{EN}$ par bilinéarité :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\overrightarrow{HM} \\cdot \\overrightarrow{EN} &= \\left(\\overrightarrow{HE} + \\overrightarrow{EM}\\right) \\cdot \\left(\\overrightarrow{EF} + \\overrightarrow{FN}\\right) \\\\\n' +
        '&= \\overrightarrow{HE} \\cdot \\overrightarrow{EF} + \\overrightarrow{HE} \\cdot \\overrightarrow{FN} + \\overrightarrow{EM} \\cdot \\overrightarrow{EF} + \\overrightarrow{EM} \\cdot \\overrightarrow{FN}.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Comme $EFGH$ est un rectangle, $(EH) \\perp (EF)$ et $(FG) \\perp (EF)$ :\n' +
        '- $\\overrightarrow{HE} \\cdot \\overrightarrow{EF} = 0$ et $\\overrightarrow{EM} \\cdot \\overrightarrow{FN} = 0$ ;\n' +
        '- $\\overrightarrow{HE} = -\\overrightarrow{EH}$ et $\\overrightarrow{FN}$ est colinéaire de même sens à $\\overrightarrow{FG} = \\overrightarrow{EH}$ (car $N \\in [FG]$), donc $\\overrightarrow{HE}$ et $\\overrightarrow{FN}$ sont colinéaires de **sens contraires** : $\\overrightarrow{HE} \\cdot \\overrightarrow{FN} = -HE \\times FN = -4 \\times 3 = -12$ ;\n' +
        '- $M \\in [EF]$, donc $\\overrightarrow{EM}$ et $\\overrightarrow{EF}$ sont colinéaires de **même sens** : $\\overrightarrow{EM} \\cdot \\overrightarrow{EF} = EM \\times EF = 6x$.\n\n' +
        'Finalement, pour tout $x \\in [0\\,;\\, 6]$ :\n' +
        '$$\n' +
        '\\overrightarrow{HM} \\cdot \\overrightarrow{EN} = 6x - 12.\n' +
        '$$\n\n' +
        '5. Les droites $(HM)$ et $(EN)$ sont perpendiculaires si et seulement si $\\overrightarrow{HM} \\cdot \\overrightarrow{EN} = 0$ :\n' +
        '$$\n' +
        '6x - 12 = 0 \\iff x = 2.\n' +
        '$$\n' +
        'Comme $2 \\in [0\\,;\\, 6]$, il existe une unique position convenable : le point $M$ situé sur $[EF]$ à la distance **$EM = 2$** (soit au tiers du segment $[EF]$ à partir de $E$).',
      agregNote:
        'Retenez ces deux armes complémentaires pour prouver une orthogonalité dans une figure usuelle (carré, rectangle, triangle rectangle) : la **décomposition de Chasles** sur deux vecteurs orthogonaux (élégante et sans coordonnées) et le **repère orthonormé adapté** (infaillible en vérification). En examen, maîtriser les deux garantit le sans-faute !'
    },
    {
      id: 'ex-1re-7-5',
      level: '1re',
      chapterId: '1re-7',
      title: 'Théorème de la médiane et ensemble de points $MA^2 - MB^2 = k$',
      difficulty: 3,
      duration: '22 min',
      tags: ['Ensemble de points', 'Lignes de niveau', 'Théorème de la médiane', 'Projeté orthogonal'],
      statement:
        'Soient $A$ et $B$ deux points distincts du plan tels que $AB = 8$, et soit $I$ le milieu du segment $[AB]$.\n\n' +
        '1. En factorisant $MA^2 - MB^2 = \\left(\\overrightarrow{MA} - \\overrightarrow{MB}\\right) \\cdot \\left(\\overrightarrow{MA} + \\overrightarrow{MB}\\right)$ et en introduisant le milieu $I$, démontrer que pour tout point $M$ du plan :\n' +
        '$$\n' +
        'MA^2 - MB^2 = 2\\,\\overrightarrow{IM} \\cdot \\overrightarrow{AB}.\n' +
        '$$\n\n' +
        '2. Soit $k \\in \\mathbb{R}$. On note $\\mathcal{E}_k = \\{M \\in \\mathcal{P} \\mid MA^2 - MB^2 = k\\}$.\n' +
        'En introduisant l’unique point $H$ de la droite $(AB)$ défini par $\\overrightarrow{IH} = \\dfrac{k}{2AB^2}\\overrightarrow{AB}$, démontrer que :\n' +
        '$$\n' +
        'M \\in \\mathcal{E}_k \\iff \\overrightarrow{HM} \\cdot \\overrightarrow{AB} = 0.\n' +
        '$$\n' +
        'En déduire la nature géométrique exacte de l’ensemble $\\mathcal{E}_k$.\n\n' +
        '3. Pour $AB = 8$, caractériser précisément (en situant exactement le point $H$ sur la droite $(AB)$) les ensembles $\\mathcal{E}_0$, $\\mathcal{E}_{32}$ et $\\mathcal{E}_{-64}$.\n\n' +
        '4. **Synthèse (intersection de deux lieux) :** On rappelle le théorème de la médiane : $MA^2 + MB^2 = 2MI^2 + \\dfrac{AB^2}{2}$.\n' +
        'Déterminer la nature de l’ensemble $\\mathcal{C} = \\{M \\in \\mathcal{P} \\mid MA^2 + MB^2 = 50\\}$, puis préciser le nombre de points d’intersection de $\\mathcal{C}$ et $\\mathcal{E}_{32}$ ainsi que leur distance à la droite $(AB)$.',
      hints: [
        'Pour la question 1, soyez très vigilant sur les signes : $\\overrightarrow{MA} - \\overrightarrow{MB} = \\overrightarrow{BA} = -\\overrightarrow{AB}$ et $\\overrightarrow{MA} + \\overrightarrow{MB} = 2\\overrightarrow{MI} = -2\\overrightarrow{IM}$, donc le produit des deux signes « $-$ » donne bien $+2\\,\\overrightarrow{IM} \\cdot \\overrightarrow{AB}$ !',
        'Pour la question 4, $\\mathcal{C}$ est un cercle de centre $I$ et $\\mathcal{E}_{32}$ est une droite perpendiculaire à $(AB)$ passant par $H$ : la distance du centre $I$ à cette droite vaut exactement $IH$. Comparez $IH$ au rayon $R$ du cercle, puis appliquez Pythagore !'
      ],
      solution:
        '**1. Démonstration de l’identité $MA^2 - MB^2 = 2\\,\\overrightarrow{IM} \\cdot \\overrightarrow{AB}$**\n\n' +
        'Pour tout point $M$ du plan, par différence de carrés scalaires :\n' +
        '$$\n' +
        'MA^2 - MB^2 = \\overrightarrow{MA}^2 - \\overrightarrow{MB}^2 = \\left(\\overrightarrow{MA} - \\overrightarrow{MB}\\right) \\cdot \\left(\\overrightarrow{MA} + \\overrightarrow{MB}\\right).\n' +
        '$$\n' +
        '- D’une part, $\\overrightarrow{MA} - \\overrightarrow{MB} = \\overrightarrow{MA} + \\overrightarrow{BM} = \\overrightarrow{BA} = -\\overrightarrow{AB}$.\n' +
        '- D’autre part, en insérant le milieu $I$ de $[AB]$ (tel que $\\overrightarrow{IA} + \\overrightarrow{IB} = \\vec{0}$) :\n' +
        '$$\n' +
        '\\overrightarrow{MA} + \\overrightarrow{MB} = \\left(\\overrightarrow{MI} + \\overrightarrow{IA}\\right) + \\left(\\overrightarrow{MI} + \\overrightarrow{IB}\\right) = 2\\overrightarrow{MI} = -2\\overrightarrow{IM}.\n' +
        '$$\n' +
        'Par conséquent :\n' +
        '$$\n' +
        'MA^2 - MB^2 = \\left(-\\overrightarrow{AB}\\right) \\cdot \\left(-2\\overrightarrow{IM}\\right) = 2\\,\\overrightarrow{IM} \\cdot \\overrightarrow{AB}.\n' +
        '$$\n' +
        '*Vérification rapide :* pour $M = B$, $BA^2 - 0 = AB^2$ et $2\\,\\overrightarrow{IB} \\cdot \\overrightarrow{AB} = 2\\left(\\frac{1}{2}\\overrightarrow{AB}\\right) \\cdot \\overrightarrow{AB} = AB^2$. Exact !\n\n' +
        '**2. Caractérisation géométrique de $\\mathcal{E}_k$**\n\n' +
        'Calculons d’abord $\\overrightarrow{IH} \\cdot \\overrightarrow{AB}$ pour le point $H$ défini par $\\overrightarrow{IH} = \\dfrac{k}{2AB^2}\\overrightarrow{AB}$ :\n' +
        '$$\n' +
        '\\overrightarrow{IH} \\cdot \\overrightarrow{AB} = \\frac{k}{2AB^2}\\left(\\overrightarrow{AB} \\cdot \\overrightarrow{AB}\\right) = \\frac{k}{2AB^2} \\cdot AB^2 = \\frac{k}{2}.\n' +
        '$$\n' +
        'Dès lors, pour tout point $M$ du plan :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'M \\in \\mathcal{E}_k &\\iff 2\\,\\overrightarrow{IM} \\cdot \\overrightarrow{AB} = k \\iff \\overrightarrow{IM} \\cdot \\overrightarrow{AB} = \\frac{k}{2} \\\\\n' +
        '&\\iff \\overrightarrow{IM} \\cdot \\overrightarrow{AB} = \\overrightarrow{IH} \\cdot \\overrightarrow{AB} \\\\\n' +
        '&\\iff \\left(\\overrightarrow{IM} - \\overrightarrow{IH}\\right) \\cdot \\overrightarrow{AB} = 0 \\iff \\overrightarrow{HM} \\cdot \\overrightarrow{AB} = 0.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'L’ensemble $\\mathcal{E}_k$ est donc la **droite perpendiculaire à $(AB)$ passant par le point $H$**.\n\n' +
        '**3. Applications numériques pour $AB = 8$ ($2AB^2 = 128$)**\n\n' +
        '- **Pour $k = 0$ :** $\\overrightarrow{IH} = \\vec{0}$, donc $H = I$. $\\mathcal{E}_0$ est la **médiatrice du segment $[AB]$** (ce qui correspond bien à $MA = MB$).\n' +
        '- **Pour $k = 32$ :** $\\overrightarrow{IH} = \\dfrac{32}{128}\\overrightarrow{AB} = \\dfrac{1}{4}\\overrightarrow{AB} = \\dfrac{1}{2}\\overrightarrow{IB}$. Le point $H$ est le **milieu du segment $[IB]$** (à distance $IH = 2$ de $I$, $HB = 2$ et $HA = 6$). $\\mathcal{E}_{32}$ est la perpendiculaire à $(AB)$ passant par le milieu de $[IB]$.\n' +
        '  *(Vérification en $H$ : $HA^2 - HB^2 = 6^2 - 2^2 = 36 - 4 = 32$.)*\n' +
        '- **Pour $k = -64$ :** $\\overrightarrow{IH} = \\dfrac{-64}{128}\\overrightarrow{AB} = -\\dfrac{1}{2}\\overrightarrow{AB} = \\overrightarrow{IA}$, donc $H = A$. $\\mathcal{E}_{-64}$ est la **perpendiculaire à $(AB)$ passant par $A$**.\n' +
        '  *(Vérification en $A$ : $AA^2 - AB^2 = 0 - 64 = -64$.)*\n\n' +
        '**4. Intersection de $\\mathcal{C}$ et $\\mathcal{E}_{32}$**\n\n' +
        'Appliquons le théorème de la médiane avec $AB = 8$ ($\\frac{AB^2}{2} = 32$) :\n' +
        '$$\n' +
        'M \\in \\mathcal{C} \\iff 2MI^2 + 32 = 50 \\iff 2MI^2 = 18 \\iff MI^2 = 9 \\iff MI = 3.\n' +
        '$$\n' +
        'L’ensemble $\\mathcal{C}$ est donc le **cercle de centre $I$ et de rayon $R = 3$**.\n\n' +
        'La droite $\\mathcal{E}_{32}$ étant perpendiculaire à $(AB)$ en $H$, le point $H$ est le projeté orthogonal de $I$ sur $\\mathcal{E}_{32}$. La distance du centre $I$ à la droite $\\mathcal{E}_{32}$ est donc $IH = 2$.\n' +
        'Puisque $IH = 2 < 3 = R$, la droite $\\mathcal{E}_{32}$ coupe le cercle $\\mathcal{C}$ en **exactement deux points** $M_1$ et $M_2$, symétriques par rapport à la droite $(AB)$.\n' +
        'Dans le triangle $IHM_1$ rectangle en $H$, le théorème de Pythagore donne :\n' +
        '$$\n' +
        'HM_1^2 = IM_1^2 - IH^2 = 3^2 - 2^2 = 9 - 4 = 5 \\implies HM_1 = HM_2 = \\sqrt{5}.\n' +
        '$$\n' +
        '*Vérification finale :* pour $M_1$, $M_1A^2 = HA^2 + HM_1^2 = 36 + 5 = 41$ et $M_1B^2 = HB^2 + HM_1^2 = 4 + 5 = 9$. On a bien $M_1A^2 + M_1B^2 = 50$ et $M_1A^2 - M_1B^2 = 32$ !',
      agregNote:
        'Retenez la dualité parfaite des deux grandes lignes de niveau autour d’un segment $[AB]$ de milieu $I$ : $MA^2 + MB^2 = k$ engendre des **cercles concentriques de centre $I$** (ou un point, ou $\\emptyset$), tandis que $MA^2 - MB^2 = k$ engendre des **droites parallèles perpendiculaires à $(AB)$** (toujours non vides !). Vérifiez systématiquement le signe de $MA^2 - MB^2$ en testant $M = A$ et $M = B$ : un signe inversé est le piège numéro 1 !'
    },
    {
      id: 'ex-1re-7-6',
      level: '1re',
      chapterId: '1re-7',
      title: 'Orthocentre, relation d’Euler et droite d’Euler par produit scalaire (Défi Majorant)',
      difficulty: 4,
      duration: '30 min',
      tags: ['Orthocentre', 'Droite d’Euler', 'Produit scalaire', 'Défi Majorant'],
      statement:
        'Soit $ABC$ un triangle non aplati. On note $O$ le centre de son cercle circonscrit (de rayon $R$), $G$ son centre de gravité (caractérisé par $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$), et $H$ l’unique point du plan défini par la relation vectorielle :\n' +
        '$$\n' +
        '\\overrightarrow{OH} = \\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC}.\n' +
        '$$\n\n' +
        '1. Exprimer le vecteur $\\overrightarrow{AH}$ en fonction de $\\overrightarrow{OB}$ et $\\overrightarrow{OC}$.\n\n' +
        '2. En écrivant $\\overrightarrow{BC} = \\overrightarrow{OC} - \\overrightarrow{OB}$, calculer le produit scalaire $\\overrightarrow{AH} \\cdot \\overrightarrow{BC}$ et démontrer que les droites $(AH)$ et $(BC)$ sont perpendiculaires.\n\n' +
        '3. Par symétrie des rôles des sommets $A$, $B$ et $C$, que représente le point $H$ pour le triangle $ABC$ ? Quelle propriété célèbre des hauteurs d’un triangle vient-on ainsi de démontrer en trois lignes ?\n\n' +
        '4. À l’aide de la relation de Chasles (en introduisant le point $G$), démontrer la **relation d’Euler** :\n' +
        '$$\n' +
        '\\overrightarrow{OH} = 3\\,\\overrightarrow{OG}.\n' +
        '$$\n' +
        'En déduire que si le triangle $ABC$ n’est pas équilatéral, les points $O$, $G$ et $H$ sont alignés sur une même droite (la **droite d’Euler**), avec $G \\in [OH]$ et $OG = \\dfrac{1}{3}OH$.\n\n' +
        '5. **Application analytique :** Dans un repère orthonormé, on donne $A(0\\,;\\, 6)$, $B(-4\\,;\\, 0)$ et $C(6\\,;\\, 0)$.\n' +
        'Déterminer successivement les coordonnées de $G$, de $O$ (en traduisant $OA^2 = OB^2 = OC^2$), puis de $H$ à l’aide de la relation d’Euler, et vérifier directement que $(CH) \\perp (AB)$.',
      hints: [
        'Pour la question 2, le produit $(\\overrightarrow{OC} + \\overrightarrow{OB}) \\cdot (\\overrightarrow{OC} - \\overrightarrow{OB})$ est une identité remarquable scalaire qui vaut $OC^2 - OB^2$ : or $O$ est le centre du cercle circonscrit à $ABC$ !',
        'Pour la question 5, les coordonnées du centre de gravité sont simplement les moyennes des coordonnées des sommets : $x_G = \\frac{x_A + x_B + x_C}{3}$ et $y_G = \\frac{y_A + y_B + y_C}{3}$. Pour $O$, l’égalité $OB^2 = OC^2$ donne immédiatement $x_O$ !'
      ],
      solution:
        '**1. Expression de $\\overrightarrow{AH}$**\n\n' +
        'Par la relation de Chasles et la définition de $H$ :\n' +
        '$$\n' +
        '\\overrightarrow{AH} = \\overrightarrow{AO} + \\overrightarrow{OH} = -\\overrightarrow{OA} + \\left(\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC}\\right) = \\overrightarrow{OB} + \\overrightarrow{OC}.\n' +
        '$$\n\n' +
        '**2. Calcul de $\\overrightarrow{AH} \\cdot \\overrightarrow{BC}$**\n\n' +
        'En écrivant $\\overrightarrow{BC} = \\overrightarrow{BO} + \\overrightarrow{OC} = \\overrightarrow{OC} - \\overrightarrow{OB}$, on obtient par symétrie et bilinéarité :\n' +
        '$$\n' +
        '\\overrightarrow{AH} \\cdot \\overrightarrow{BC} = \\left(\\overrightarrow{OC} + \\overrightarrow{OB}\\right) \\cdot \\left(\\overrightarrow{OC} - \\overrightarrow{OB}\\right) = \\overrightarrow{OC}^2 - \\overrightarrow{OB}^2 = OC^2 - OB^2.\n' +
        '$$\n' +
        'Or $O$ est le centre du cercle circonscrit au triangle $ABC$, de rayon $R$, donc $OA = OB = OC = R$. Par conséquent :\n' +
        '$$\n' +
        '\\overrightarrow{AH} \\cdot \\overrightarrow{BC} = R^2 - R^2 = 0.\n' +
        '$$\n' +
        'Comme $\\overrightarrow{BC} \\neq \\vec{0}$ (triangle non aplati), soit $H = A$ (cas où le triangle est rectangle en $A$, car $\\overrightarrow{OB} + \\overrightarrow{OC} = \\vec{0}$ signifie que $[BC]$ est un diamètre), soit $\\overrightarrow{AH} \\neq \\vec{0}$ et $(AH) \\perp (BC)$. Dans tous les cas, **$H$ appartient à la hauteur issue de $A$**.\n\n' +
        '**3. Interprétation géométrique**\n\n' +
        'La définition $\\overrightarrow{OH} = \\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC}$ étant totalement symétrique par rapport aux sommets $A$, $B$ et $C$, le même calcul prouve que $H$ appartient également à la hauteur issue de $B$ et à la hauteur issue de $C$.\n' +
        'On vient ainsi de démontrer de manière élémentaire que **les trois hauteurs d’un triangle quelconque sont concourantes en un même point $H$, appelé orthocentre du triangle**.\n\n' +
        '**4. Démonstration de la relation d’Euler $\\overrightarrow{OH} = 3\\,\\overrightarrow{OG}$**\n\n' +
        'Introduisons le centre de gravité $G$ dans chaque vecteur de la définition de $H$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\overrightarrow{OH} &= \\left(\\overrightarrow{OG} + \\overrightarrow{GA}\\right) + \\left(\\overrightarrow{OG} + \\overrightarrow{GB}\\right) + \\left(\\overrightarrow{OG} + \\overrightarrow{GC}\\right) \\\\\n' +
        '&= 3\\,\\overrightarrow{OG} + \\underbrace{\\left(\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC}\\right)}_{\\vec{0}} = 3\\,\\overrightarrow{OG}.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Les vecteurs $\\overrightarrow{OH}$ et $\\overrightarrow{OG}$ sont donc colinéaires : les points **$O$, $G$ et $H$ sont alignés**. Si le triangle n’est pas équilatéral, $O$ et $G$ sont distincts, donc ils définissent une unique droite appelée **droite d’Euler** (si le triangle est équilatéral, $O = G = H$). De plus, $\\overrightarrow{OG} = \\dfrac{1}{3}\\overrightarrow{OH}$ assure que $G \\in [OH]$ et $OG = \\dfrac{1}{3}OH$ (soit $GH = 2\\,OG$).\n\n' +
        '**5. Application analytique pour $A(0\\,;\\, 6)$, $B(-4\\,;\\, 0)$ et $C(6\\,;\\, 0)$**\n\n' +
        '- **Centre de gravité $G$ :**\n' +
        '$$\n' +
        'x_G = \\frac{0 + (-4) + 6}{3} = \\frac{2}{3}, \\qquad y_G = \\frac{6 + 0 + 0}{3} = 2 \\implies G\\!\\left(\\frac{2}{3}\\,;\\, 2\\right).\n' +
        '$$\n\n' +
        '- **Centre du cercle circonscrit $O(x_O\\,;\\, y_O)$ :**\n' +
        '  - $OB^2 = OC^2 \\iff (x_O + 4)^2 + y_O^2 = (x_O - 6)^2 + y_O^2 \\iff 8x_O + 16 = -12x_O + 36 \\iff 20x_O = 20 \\iff x_O = 1$.\n' +
        '  - $OA^2 = OC^2 \\iff (1 - 0)^2 + (y_O - 6)^2 = (1 - 6)^2 + y_O^2 \\iff 1 + y_O^2 - 12y_O + 36 = 25 + y_O^2 \\iff -12y_O = -12 \\iff y_O = 1$.\n' +
        '  Ainsi **$O(1\\,;\\, 1)$** (et le rayon vaut $R = \\sqrt{1^2 + 5^2} = \\sqrt{26}$).\n\n' +
        '- **Orthocentre $H(x_H\\,;\\, y_H)$ par la relation d’Euler :**\n' +
        '  On a $\\overrightarrow{OG}\\begin{pmatrix} 2/3 - 1 \\\\ 2 - 1 \\end{pmatrix} = \\begin{pmatrix} -1/3 \\\\ 1 \\end{pmatrix}$, donc $\\overrightarrow{OH} = 3\\,\\overrightarrow{OG} = \\begin{pmatrix} -1 \\\\ 3 \\end{pmatrix}$, d’où :\n' +
        '$$\n' +
        'x_H = x_O - 1 = 0, \\qquad y_H = y_O + 3 = 4 \\implies H(0\\,;\\, 4).\n' +
        '$$\n\n' +
        '- **Vérification directe de $(CH) \\perp (AB)$ :**\n' +
        '  $\\overrightarrow{CH}\\begin{pmatrix} 0 - 6 \\\\ 4 - 0 \\end{pmatrix} = \\begin{pmatrix} -6 \\\\ 4 \\end{pmatrix}$ et $\\overrightarrow{AB}\\begin{pmatrix} -4 - 0 \\\\ 0 - 6 \\end{pmatrix} = \\begin{pmatrix} -4 \\\\ -6 \\end{pmatrix}$.\n' +
        '  Leur produit scalaire vaut :\n' +
        '$$\n' +
        '\\overrightarrow{CH} \\cdot \\overrightarrow{AB} = (-6)(-4) + 4(-6) = 24 - 24 = 0.\n' +
        '$$\n' +
        '  On a bien $(CH) \\perp (AB)$ (et de même $(AH)$ est l’axe $x = 0$, perpendiculaire à $(BC)$ d’équation $y = 0$).',
      agregNote:
        'Cette démonstration de la concourance des hauteurs et de la droite d’Euler est l’un des joyaux de la géométrie vectorielle euclidienne : au lieu de résoudre péniblement des systèmes d’équations de hauteurs, une simple identité remarquable scalaire ($OC^2 - OB^2 = 0$) livre simultanément l’existence de l’orthocentre et son alignement avec $O$ et $G$ !'
    },

    // -------------------------------------------------------------------------
    // 1re-8 : Géométrie repérée : vecteurs normaux et cercles (3 exercices : ex-1re-8-2 à ex-1re-8-4)
    // -------------------------------------------------------------------------
    {
      id: 'ex-1re-8-2',
      level: '1re',
      chapterId: '1re-8',
      title: 'Vecteur normal, projeté orthogonal et formule de la distance point–droite',
      difficulty: 2,
      duration: '18 min',
      tags: ['Vecteur normal', 'Projeté orthogonal', 'Distance point-droite', 'Classique'],
      statement:
        'Dans un repère orthonormé $(O\\,;\\, \\vec{i}, \\vec{j})$, on considère la droite $(d)$ d’équation cartésienne $3x - 4y + 7 = 0$ et le point $A(5\\,;\\, -2)$.\n\n' +
        '1. Donner les coordonnées d’un vecteur normal $\\vec{n}$ à $(d)$ et d’un vecteur directeur $\\vec{u}$ de $(d)$, puis vérifier que $A \\notin (d)$.\n\n' +
        '2. Déterminer une équation cartésienne de la droite $(\\Delta)$ passant par $A$ et perpendiculaire à $(d)$.\n\n' +
        '3. En déduire les coordonnées exactes du projeté orthogonal $H$ de $A$ sur $(d)$, puis calculer la distance $AH$.\n\n' +
        '4. **Démonstration générale (Formule de la distance d’un point à une droite) :**\n' +
        'Soit $(D)$ une droite d’équation cartésienne $ax + by + c = 0$ (avec $(a, b) \\neq (0, 0)$), $M_0(x_0\\,;\\, y_0)$ un point quelconque du plan et $H_0(x_H\\,;\\, y_H)$ son projeté orthogonal sur $(D)$.\n' +
        'a) En calculant $\\left|\\overrightarrow{H_0 M_0} \\cdot \\vec{n}\\right|$ de deux façons (avec $\\vec{n}\\begin{pmatrix} a \\\\ b \\end{pmatrix}$), démontrer que :\n' +
        '$$\n' +
        'd\\big(M_0, (D)\\big) = H_0 M_0 = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}.\n' +
        '$$\n' +
        'b) Appliquer directement cette formule pour retrouver la distance $AH$ de la question 3.',
      hints: [
        'Pour la droite $(\\Delta)$ perpendiculaire à $(d)$, un vecteur directeur $\\vec{u}$ de $(d)$ est automatiquement un **vecteur normal** à $(\\Delta)$ ! Vous écrivez ainsi son équation directement sans aucun produit scalaire à poser.',
        'Pour la question 4a, comme $H_0$ est le projeté orthogonal de $M_0$ sur $(D)$, le vecteur $\\overrightarrow{H_0 M_0}$ est **colinéaire** au vecteur normal $\\vec{n}$ : ainsi $\\left|\\overrightarrow{H_0 M_0} \\cdot \\vec{n}\\right| = H_0 M_0 \\times \\|\\vec{n}\\|$. D’autre part, $H_0 \\in (D)$ donne $ax_H + by_H = -c$ !'
      ],
      solution:
        '**1. Vecteur normal, vecteur directeur et position de $A$**\n\n' +
        'Pour la droite $(d) : 3x - 4y + 7 = 0$ (de la forme $ax + by + c = 0$ avec $a = 3$, $b = -4$, $c = 7$) :\n' +
        '- un vecteur normal est **$\\vec{n}\\begin{pmatrix} 3 \\\\ -4 \\end{pmatrix}$** ;\n' +
        '- un vecteur directeur est **$\\vec{u}\\begin{pmatrix} -b \\\\ a \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ 3 \\end{pmatrix}$** (on vérifie bien $\\vec{n} \\cdot \\vec{u} = 12 - 12 = 0$).\n\n' +
        'Testons l’appartenance de $A(5\\,;\\, -2)$ à $(d)$ :\n' +
        '$$\n' +
        '3(5) - 4(-2) + 7 = 15 + 8 + 7 = 30 \\neq 0,\n' +
        '$$\n' +
        'donc **$A \\notin (d)$**.\n\n' +
        '**2. Équation cartésienne de la perpendiculaire $(\\Delta)$**\n\n' +
        'La droite $(\\Delta)$ étant perpendiculaire à $(d)$, le vecteur directeur $\\vec{u}\\begin{pmatrix} 4 \\\\ 3 \\end{pmatrix}$ de $(d)$ est un vecteur normal à $(\\Delta)$.\n' +
        'Une équation cartésienne de $(\\Delta)$ est donc de la forme $4x + 3y + k = 0$.\n' +
        'Comme $A(5\\,;\\, -2) \\in (\\Delta)$ :\n' +
        '$$\n' +
        '4(5) + 3(-2) + k = 0 \\iff 20 - 6 + k = 0 \\iff k = -14.\n' +
        '$$\n' +
        'Une équation cartésienne de $(\\Delta)$ est **$4x + 3y - 14 = 0$**.\n\n' +
        '**3. Coordonnées du projeté orthogonal $H$ et distance $AH$**\n\n' +
        'Le projeté orthogonal $H(x\\,;\\, y)$ est l’unique point d’intersection de $(d)$ et $(\\Delta)$, donc ses coordonnées vérifient le système :\n' +
        '$$\n' +
        '\\begin{cases} 3x - 4y = -7 & (L_1) \\\\ 4x + 3y = 14 & (L_2) \\end{cases}\n' +
        '$$\n' +
        '- Formons $3L_1 + 4L_2$ pour éliminer $y$ :\n' +
        '$$\n' +
        '(9 + 16)x = -21 + 56 \\iff 25x = 35 \\iff x = \\frac{35}{25} = \\frac{7}{5}.\n' +
        '$$\n' +
        '- Formons $4L_1 - 3L_2$ pour éliminer $x$ :\n' +
        '$$\n' +
        '(-16 - 9)y = -28 - 42 \\iff -25y = -70 \\iff y = \\frac{70}{25} = \\frac{14}{5}.\n' +
        '$$\n' +
        '*Vérification :* $3\\left(\\frac{7}{5}\\right) - 4\\left(\\frac{14}{5}\\right) + 7 = \\frac{21 - 56 + 35}{5} = 0$ et $4\\left(\\frac{7}{5}\\right) + 3\\left(\\frac{14}{5}\\right) - 14 = \\frac{28 + 42 - 70}{5} = 0$.\n' +
        'Ainsi **$H\\!\\left(\\dfrac{7}{5}\\,;\\, \\dfrac{14}{5}\\right)$**.\n\n' +
        'Calculons le vecteur $\\overrightarrow{AH}$ puis la distance $AH$ :\n' +
        '$$\n' +
        '\\overrightarrow{AH}\\begin{pmatrix} \\frac{7}{5} - 5 \\\\ \\frac{14}{5} - (-2) \\end{pmatrix} = \\begin{pmatrix} -\\frac{18}{5} \\\\ \\frac{24}{5} \\end{pmatrix} = -\\frac{6}{5}\\begin{pmatrix} 3 \\\\ -4 \\end{pmatrix}.\n' +
        '$$\n' +
        'On en déduit immédiatement :\n' +
        '$$\n' +
        'AH = \\left|-\\frac{6}{5}\\right| \\sqrt{3^2 + (-4)^2} = \\frac{6}{5} \\times 5 = 6.\n' +
        '$$\n\n' +
        '**4. Démonstration générale de la formule de la distance point–droite**\n\n' +
        'a) Soit $\\vec{n}\\begin{pmatrix} a \\\\ b \\end{pmatrix}$ un vecteur normal à $(D)$ (non nul car $(a, b) \\neq (0, 0)$).\n' +
        '- **Calcul géométrique :** puisque $H_0$ est le projeté orthogonal de $M_0$ sur $(D)$, les vecteurs $\\overrightarrow{H_0 M_0}$ et $\\vec{n}$ sont **colinéaires** (l’angle entre eux vaut $0$ ou $\\pi$, ou bien $M_0 = H_0$). Donc :\n' +
        '$$\n' +
        '\\left|\\overrightarrow{H_0 M_0} \\cdot \\vec{n}\\right| = H_0 M_0 \\times \\|\\vec{n}\\| = H_0 M_0 \\sqrt{a^2 + b^2}.\n' +
        '$$\n' +
        '- **Calcul analytique :**\n' +
        '$$\n' +
        '\\overrightarrow{H_0 M_0} \\cdot \\vec{n} = a(x_0 - x_H) + b(y_0 - y_H) = ax_0 + by_0 - (ax_H + by_H).\n' +
        '$$\n' +
        'Or $H_0 \\in (D)$, donc $ax_H + by_H + c = 0$, soit $-(ax_H + by_H) = c$. Par conséquent :\n' +
        '$$\n' +
        '\\overrightarrow{H_0 M_0} \\cdot \\vec{n} = ax_0 + by_0 + c.\n' +
        '$$\n' +
        'En égalisant les valeurs absolues des deux expressions et en divisant par $\\sqrt{a^2 + b^2} > 0$, on obtient :\n' +
        '$$\n' +
        'd\\big(M_0, (D)\\big) = H_0 M_0 = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}.\n' +
        '$$\n\n' +
        'b) *Application à $A(5\\,;\\, -2)$ et $(d) : 3x - 4y + 7 = 0$ :*\n' +
        '$$\n' +
        'AH = \\frac{|3(5) - 4(-2) + 7|}{\\sqrt{3^2 + (-4)^2}} = \\frac{|15 + 8 + 7|}{\\sqrt{25}} = \\frac{30}{5} = 6.\n' +
        '$$\n' +
        'On retrouve en une ligne la valeur exacte $AH = 6$ !',
      agregNote:
        'La formule $d(M_0, (D)) = \\dfrac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$ est un outil redoutable : elle économise des calculs entiers pour déterminer si une droite coupe un cercle (en comparant $d(\\Omega, (D))$ au rayon $R$) et se généralise à l’identique en Terminale pour la distance d’un point à un plan dans l’espace ! Attention toutefois : elle exige impérativement un repère **orthonormé** et une équation cartésienne sous la forme $ax + by + c = 0$ (tout dans le même membre).'
    },
    {
      id: 'ex-1re-8-3',
      level: '1re',
      chapterId: '1re-8',
      title: 'Reconnaissance d’équations de cercles : forme canonique et discussion paramétrique',
      difficulty: 3,
      duration: '20 min',
      tags: ['Cercle', 'Forme canonique', 'Équation cartésienne', 'Paramètre'],
      statement:
        'Dans un repère orthonormé $(O\\,;\\, \\vec{i}, \\vec{j})$ :\n\n' +
        '1. Déterminer la nature exacte (cercle dont on précisera le centre et le rayon, singleton, ou ensemble vide) de chacun des trois ensembles de points $M(x\\,;\\, y)$ définis par :\n' +
        '- $(\\mathcal{E}_1) : x^2 + y^2 + 6x - 8y + 9 = 0$ ;\n' +
        '- $(\\mathcal{E}_2) : x^2 + y^2 - 10x + 2y + 26 = 0$ ;\n' +
        '- $(\\mathcal{E}_3) : 2x^2 + 2y^2 - 4x + 12y + 25 = 0$.\n\n' +
        '2. On donne les points $A(-2\\,;\\, 1)$ et $B(4\\,;\\, 5)$. Déterminer une équation cartésienne du cercle $\\mathcal{C}$ de diamètre $[AB]$ de deux manières :\n' +
        'a) par le produit scalaire $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$ ;\n' +
        'b) en calculant directement les coordonnées de son centre $I$ et son rayon $R$.\n\n' +
        '3. **Discussion paramétrique :** Pour tout réel $m$, on considère l’ensemble $\\Gamma_m$ des points $M(x\\,;\\, y)$ vérifiant :\n' +
        '$$\n' +
        'x^2 + y^2 - 2mx + 4y + m + 6 = 0.\n' +
        '$$\n' +
        'Déterminer, suivant les valeurs du paramètre réel $m$, la nature exacte de l’ensemble $\\Gamma_m$. Lorsque $\\Gamma_m$ est un cercle de rayon strictement positif, préciser son centre $\\Omega_m$ et son rayon $R_m$ en fonction de $m$.',
      hints: [
        'Pour $(\\mathcal{E}_3)$, commencez impérativement par diviser toute l’équation par $2$ afin d’avoir $x^2 + y^2$ avec coefficient $1$, avant de mettre $x^2 + ax$ et $y^2 + by$ sous forme canonique !',
        'Dans la question 3, la mise sous forme canonique aboutit à $(x - m)^2 + (y + 2)^2 = P(m)$ où $P(m)$ est un polynôme du second degré en $m$ : la nature de $\\Gamma_m$ dépend uniquement du signe de $P(m)$ ($> 0$, $= 0$, ou $< 0$) !'
      ],
      solution:
        '**1. Reconnaissance des ensembles $(\\mathcal{E}_1)$, $(\\mathcal{E}_2)$ et $(\\mathcal{E}_3)$**\n\n' +
        '- **Ensemble $(\\mathcal{E}_1) : x^2 + y^2 + 6x - 8y + 9 = 0$.**\n' +
        '  Mettons les termes en $x$ et en $y$ sous forme canonique :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '(x^2 + 6x) + (y^2 - 8y) + 9 = 0 &\\iff (x + 3)^2 - 9 + (y - 4)^2 - 16 + 9 = 0 \\\\\n' +
        '&\\iff (x + 3)^2 + (y - 4)^2 = 16 = 4^2.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '  $(\\mathcal{E}_1)$ est le **cercle de centre $\\Omega_1(-3\\,;\\, 4)$ et de rayon $R_1 = 4$**.\n\n' +
        '- **Ensemble $(\\mathcal{E}_2) : x^2 + y^2 - 10x + 2y + 26 = 0$.**\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '(x - 5)^2 - 25 + (y + 1)^2 - 1 + 26 = 0 &\\iff (x - 5)^2 + (y + 1)^2 = 0.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '  Une somme de deux carrés de réels est nulle si et seulement si chacun des deux est nul, soit $x = 5$ et $y = -1$.\n' +
        '  $(\\mathcal{E}_2)$ est réduit à **l’unique point $\\Omega_2(5\\,;\\, -1)$** (cercle dégénéré de rayon nul).\n\n' +
        '- **Ensemble $(\\mathcal{E}_3) : 2x^2 + 2y^2 - 4x + 12y + 25 = 0$.**\n' +
        '  Divisons d’abord toute l’équation par $2$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'x^2 + y^2 - 2x + 6y + \\frac{25}{2} = 0 &\\iff (x - 1)^2 - 1 + (y + 3)^2 - 9 + \\frac{25}{2} = 0 \\\\\n' +
        '&\\iff (x - 1)^2 + (y + 3)^2 = -\\frac{5}{2}.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '  Comme une somme de deux carrés est toujours positive ou nulle, aucun point $(x\\,;\\, y) \\in \\mathbb{R}^2$ ne vérifie cette égalité.\n' +
        '  $(\\mathcal{E}_3)$ est **l’ensemble vide $\\emptyset$**.\n\n' +
        '**2. Cercle $\\mathcal{C}$ de diamètre $[AB]$ avec $A(-2\\,;\\, 1)$ et $B(4\\,;\\, 5)$**\n\n' +
        'a) *Méthode du produit scalaire :* un point $M(x\\,;\\, y)$ appartient au cercle de diamètre $[AB]$ si et seulement si $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0 &\\iff (-2 - x)(4 - x) + (1 - y)(5 - y) = 0 \\\\\n' +
        '&\\iff (x + 2)(x - 4) + (y - 1)(y - 5) = 0 \\\\\n' +
        '&\\iff (x^2 - 2x - 8) + (y^2 - 6y + 5) = 0 \\\\\n' +
        '&\\iff x^2 + y^2 - 2x - 6y - 3 = 0.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        'b) *Méthode centre et rayon :*\n' +
        '- Le centre $I$ est le milieu de $[AB]$ : $I\\!\\left(\\dfrac{-2 + 4}{2}\\,;\\, \\dfrac{1 + 5}{2}\\right) = I(1\\,;\\, 3)$.\n' +
        '- Le rayon $R$ vaut $IA = \\sqrt{(-2 - 1)^2 + (1 - 3)^2} = \\sqrt{9 + 4} = \\sqrt{13}$ (donc $R^2 = 13$).\n' +
        'L’équation réduite est $(x - 1)^2 + (y - 3)^2 = 13$, qui se développe en :\n' +
        '$$\n' +
        '(x^2 - 2x + 1) + (y^2 - 6y + 9) - 13 = 0 \\iff x^2 + y^2 - 2x - 6y - 3 = 0.\n' +
        '$$\n' +
        'Les deux méthodes donnent rigoureusement la même équation !\n\n' +
        '**3. Discussion paramétrique sur $\\Gamma_m$**\n\n' +
        'Transformons l’équation de $\\Gamma_m$ par complétion des carrés :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'x^2 - 2mx + y^2 + 4y + m + 6 = 0 &\\iff (x - m)^2 - m^2 + (y + 2)^2 - 4 + m + 6 = 0 \\\\\n' +
        '&\\iff (x - m)^2 + (y + 2)^2 = m^2 - m - 2.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Étudions le signe du trinôme $P(m) = m^2 - m - 2$. Son discriminant vaut $\\Delta = (-1)^2 - 4(1)(-2) = 9 = 3^2$, d’où les racines $m_1 = \\dfrac{1 - 3}{2} = -1$ et $m_2 = \\dfrac{1 + 3}{2} = 2$, et la factorisation $P(m) = (m + 1)(m - 2)$.\n\n' +
        'On conclut par disjonction de cas :\n' +
        '- **Si $m \\in ]-\\infty\\,;\\, -1[ \\cup ]2\\,;\\, +\\infty[$ :** $P(m) > 0$, donc $\\Gamma_m$ est le **cercle de centre $\\Omega_m(m\\,;\\, -2)$ et de rayon $R_m = \\sqrt{m^2 - m - 2}$**.\n' +
        '- **Si $m = -1$ ou $m = 2$ :** $P(m) = 0$, donc $\\Gamma_m$ est réduit à un **point unique** : $(-1\\,;\\, -2)$ pour $m = -1$, et $(2\\,;\\, -2)$ pour $m = 2$.\n' +
        '- **Si $m \\in ]-1\\,;\\, 2[$ :** $P(m) < 0$, donc $\\Gamma_m = \\emptyset$.',
      agregNote:
        'Une équation de la forme $x^2 + y^2 + ax + by + c = 0$ ne définit **pas toujours** un cercle ! Ne concluez jamais avant d’avoir calculé le second membre $K = \\frac{a^2 + b^2}{4} - c$ et discuté son signe. Notez enfin que dans la question 3, lorsque $m$ varie, les centres $\\Omega_m(m\\,;\\, -2)$ décrivent tous la droite horizontale $y = -2$.'
    },
    {
      id: 'ex-1re-8-4',
      level: '1re',
      chapterId: '1re-8',
      title: 'Intersection droite–cercle et équations des tangentes issues d’un point extérieur (Défi Majorant)',
      difficulty: 4,
      duration: '30 min',
      tags: ['Cercle', 'Tangentes', 'Intersection droite-cercle', 'Défi Majorant'],
      statement:
        'Dans un repère orthonormé $(O\\,;\\, \\vec{i}, \\vec{j})$, on considère le cercle $\\mathcal{C}$ de centre $\\Omega(1\\,;\\, 2)$ et de rayon $R = \\sqrt{5}$, ainsi que le point $P(6\\,;\\, 2)$.\n\n' +
        '1. Écrire l’équation cartésienne développée de $\\mathcal{C}$ et vérifier que l’origine $O(0\\,;\\, 0)$ appartient à $\\mathcal{C}$.\n\n' +
        '2. **Intersection de $\\mathcal{C}$ avec une famille de droites parallèles :** Pour tout réel $k$, on note $(d_k)$ la droite d’équation $x + 2y - k = 0$.\n' +
        'a) À l’aide de la distance du centre $\\Omega$ à $(d_k)$ (ou par substitution), discuter selon la valeur de $k$ le nombre de points d’intersection de $\\mathcal{C}$ et $(d_k)$.\n' +
        'b) Déterminer les coordonnées exactes des points d’intersection pour $k = 5$, puis pour $k = 0$.\n\n' +
        '3. **Tangentes à $\\mathcal{C}$ issues du point extérieur $P(6\\,;\\, 2)$ :**\n' +
        'a) Justifier que $P$ est strictement extérieur au cercle $\\mathcal{C}$.\n' +
        'b) Démontrer qu’un point $T \\in \\mathcal{C}$ est le point de contact d’une tangente à $\\mathcal{C}$ passant par $P$ si et seulement si $T$ appartient au cercle $\\mathcal{C}\'$ de diamètre $[\\Omega P]$.\n' +
        'c) Déterminer l’équation cartésienne développée de $\\mathcal{C}\'$, puis résoudre le système donnant l’intersection $\\mathcal{C} \\cap \\mathcal{C}\'$ pour obtenir les coordonnées exactes des deux points de tangence $T_1$ et $T_2$.\n' +
        'd) En déduire une équation cartésienne de chacune des deux tangentes $(PT_1)$ et $(PT_2)$ à $\\mathcal{C}$ issues de $P$.',
      hints: [
        'Pour la question 3b, une droite $(PT)$ passant par $T \\in \\mathcal{C}$ est tangente à $\\mathcal{C}$ si et seulement si elle est perpendiculaire au rayon $[\\Omega T]$, c’est-à-dire $\\overrightarrow{T\\Omega} \\cdot \\overrightarrow{TP} = 0$ !',
        'Pour résoudre le système $\\mathcal{C} \\cap \\mathcal{C}\'$ à la question 3c, **soustrayez membre à membre** les deux équations développées de $\\mathcal{C}$ et $\\mathcal{C}\'$ : les termes $x^2 + y^2$ disparaissent instantanément et il reste une équation linéaire ultra-simple donnant directement $x$ !'
      ],
      solution:
        '**1. Équation développée de $\\mathcal{C}$**\n\n' +
        'Le cercle $\\mathcal{C}$ de centre $\\Omega(1\\,;\\, 2)$ et de rayon $R = \\sqrt{5}$ a pour équation :\n' +
        '$$\n' +
        '(x - 1)^2 + (y - 2)^2 = 5 \\iff x^2 - 2x + 1 + y^2 - 4y + 4 - 5 = 0 \\iff x^2 + y^2 - 2x - 4y = 0.\n' +
        '$$\n' +
        'Pour $O(0\\,;\\, 0)$, on a $0^2 + 0^2 - 2(0) - 4(0) = 0$, donc **$O \\in \\mathcal{C}$**.\n\n' +
        '**2. Intersection de $\\mathcal{C}$ et $(d_k) : x + 2y - k = 0$**\n\n' +
        'a) Calculons la distance du centre $\\Omega(1\\,;\\, 2)$ à la droite $(d_k)$ :\n' +
        '$$\n' +
        'd\\big(\\Omega, (d_k)\\big) = \\frac{|1 + 2(2) - k|}{\\sqrt{1^2 + 2^2}} = \\frac{|5 - k|}{\\sqrt{5}}.\n' +
        '$$\n' +
        'Comparons cette distance au rayon $R = \\sqrt{5}$ :\n' +
        '$$\n' +
        'd\\big(\\Omega, (d_k)\\big) \\le R \\iff \\frac{|5 - k|}{\\sqrt{5}} \\le \\sqrt{5} \\iff |5 - k| \\le 5 \\iff 0 \\le k \\le 10.\n' +
        '$$\n' +
        'D’où la discussion complète :\n' +
        '- **Si $k \\in ]0\\,;\\, 10[$ :** $d(\\Omega, (d_k)) < R$, donc $(d_k)$ est **sécante** à $\\mathcal{C}$ (**$2$ points d’intersection**).\n' +
        '- **Si $k = 0$ ou $k = 10$ :** $d(\\Omega, (d_k)) = R$, donc $(d_k)$ est **tangente** à $\\mathcal{C}$ (**$1$ unique point d’intersection**).\n' +
        '- **Si $k < 0$ ou $k > 10$ :** $d(\\Omega, (d_k)) > R$, donc $(d_k)$ et $\\mathcal{C}$ sont **disjoints** (**$0$ point d’intersection**).\n\n' +
        'b) *Détermination explicite pour $k = 5$ et $k = 0$ :*\n' +
        '- **Pour $k = 5$ :** $x = 5 - 2y$ (remarquons que $\\Omega \\in (d_5)$, donc $(d_5)$ est un diamètre !). Substituons dans $(x - 1)^2 + (y - 2)^2 = 5$ :\n' +
        '$$\n' +
        '(4 - 2y)^2 + (y - 2)^2 = 5 \\iff 4(y - 2)^2 + (y - 2)^2 = 5 \\iff 5(y - 2)^2 = 5 \\iff (y - 2)^2 = 1.\n' +
        '$$\n' +
        '  D’où $y = 3$ (et $x = -1$) ou $y = 1$ (et $x = 3$). Les deux points d’intersection sont **$A(-1\\,;\\, 3)$ et $B(3\\,;\\, 1)$**.\n' +
        '- **Pour $k = 0$ :** $(d_0) : x = -2y$. Substituons dans $x^2 + y^2 - 2x - 4y = 0$ :\n' +
        '$$\n' +
        '4y^2 + y^2 + 4y - 4y = 0 \\iff 5y^2 = 0 \\iff y = 0 \\implies x = 0.\n' +
        '$$\n' +
        '  L’unique point de contact est l’origine **$O(0\\,;\\, 0)$** (la droite $x + 2y = 0$ est la tangente à $\\mathcal{C}$ en $O$).\n\n' +
        '**3. Tangentes à $\\mathcal{C}$ issues du point $P(6\\,;\\, 2)$**\n\n' +
        'a) Calculons $\\Omega P$ :\n' +
        '$$\n' +
        '\\Omega P = \\sqrt{(6 - 1)^2 + (2 - 2)^2} = 5.\n' +
        '$$\n' +
        'Comme $\\Omega P = 5 > \\sqrt{5} = R$, le point $P$ est bien **strictement extérieur** au cercle $\\mathcal{C}$.\n\n' +
        'b) Soit $T \\in \\mathcal{C}$ (donc $T \\neq \\Omega$ et $T \\neq P$). La droite $(PT)$ est tangente au cercle $\\mathcal{C}$ en $T$ si et seulement si elle est perpendiculaire au rayon $(\\Omega T)$, c’est-à-dire :\n' +
        '$$\n' +
        '\\overrightarrow{T\\Omega} \\cdot \\overrightarrow{TP} = 0 \\iff T \\in \\mathcal{C}\',\n' +
        '$$\n' +
        'où $\\mathcal{C}\'$ désigne le cercle de diamètre $[\\Omega P]$. Les points de tangence cherchés sont donc exactement les points d’intersection de $\\mathcal{C}$ et $\\mathcal{C}\'$.\n\n' +
        'c) Déterminons l’équation de $\\mathcal{C}\'$ via $\\overrightarrow{M\\Omega} \\cdot \\overrightarrow{MP} = 0$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '(x - 1)(x - 6) + (y - 2)(y - 2) = 0 &\\iff (x^2 - 7x + 6) + (y^2 - 4y + 4) = 0 \\\\\n' +
        '&\\iff x^2 + y^2 - 7x - 4y + 10 = 0.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Résolvons le système d’intersection $\\mathcal{C} \\cap \\mathcal{C}\'$ :\n' +
        '$$\n' +
        '\\begin{cases} x^2 + y^2 - 2x - 4y = 0 & (1) \\\\ x^2 + y^2 - 7x - 4y + 10 = 0 & (2) \\end{cases}\n' +
        '$$\n' +
        'En formant $(1) - (2)$, les termes quadratiques s’éliminent immédiatement :\n' +
        '$$\n' +
        '5x - 10 = 0 \\iff x = 2.\n' +
        '$$\n' +
        'Reportons $x = 2$ dans l’équation canonique $(x - 1)^2 + (y - 2)^2 = 5$ de $\\mathcal{C}$ :\n' +
        '$$\n' +
        '(2 - 1)^2 + (y - 2)^2 = 5 \\iff (y - 2)^2 = 4 \\iff y - 2 = 2 \\text{ ou } y - 2 = -2 \\iff y = 4 \\text{ ou } y = 0.\n' +
        '$$\n' +
        'Les deux points de tangence sont donc **$T_1(2\\,;\\, 4)$ et $T_2(2\\,;\\, 0)$**.\n\n' +
        'd) **Équations des deux tangentes $(PT_1)$ et $(PT_2)$ :**\n' +
        '- La tangente en $T_1(2\\,;\\, 4)$ a pour vecteur normal $\\overrightarrow{\\Omega T_1}\\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$ : son équation est de la forme $1(x - 2) + 2(y - 4) = 0$, soit **$x + 2y - 10 = 0$**.\n' +
        '  *(Cohérence remarquable : c’est la droite $(d_{10})$ de la question 2 ! Vérification en $P(6\\,;\\, 2)$ : $6 + 2(2) - 10 = 0$.)*\n' +
        '- La tangente en $T_2(2\\,;\\, 0)$ a pour vecteur normal $\\overrightarrow{\\Omega T_2}\\begin{pmatrix} 1 \\\\ -2 \\end{pmatrix}$ : son équation est $1(x - 2) - 2(y - 0) = 0$, soit **$x - 2y - 2 = 0$**.\n' +
        '  *(Vérification en $P(6\\,;\\, 2)$ : $6 - 2(2) - 2 = 0$.)*',
      agregNote:
        'La construction des tangentes à un cercle issues d’un point extérieur $P$ par intersection avec le cercle de diamètre $[\\Omega P]$ est un grand classique (Euclide, *Éléments*, Livre III !). Sur le plan algébrique, retenir la soustraction $(1) - (2)$ des équations de deux cercles — qui donne la droite appelée **axe radical** (ici $x = 2$, qui est justement la droite $(T_1 T_2)$) — transforme un système non linéaire effrayant en une résolution de 30 secondes !'
    },

    // -------------------------------------------------------------------------
    // 1re-9 : Probabilités conditionnelles et indépendance (3 exercices : ex-1re-9-2 à ex-1re-9-4)
    // -------------------------------------------------------------------------
    {
      id: 'ex-1re-9-2',
      level: '1re',
      chapterId: '1re-9',
      title: 'Arbre pondéré et formule des probabilités totales : contrôle qualité industriel',
      difficulty: 1,
      duration: '15 min',
      tags: ['Arbre pondéré', 'Probabilités totales', 'Contrôle qualité', 'Socle'],
      statement:
        'Une usine d’électronique fabrique des microcontrôleurs sur trois chaînes de production $A$, $B$ et $C$ :\n' +
        '- la chaîne $A$ assure $50\\,\\%$ de la production et produit $2\\,\\%$ de pièces défectueuses ;\n' +
        '- la chaîne $B$ assure $30\\,\\%$ de la production et produit $4\\,\\%$ de pièces défectueuses ;\n' +
        '- la chaîne $C$ assure le reste de la production et produit $5\\,\\%$ de pièces défectueuses.\n\n' +
        'On prélève au hasard un microcontrôleur dans la production journalière. On note $A$, $B$ et $C$ les événements « la pièce provient de la chaîne $A$ (resp. $B$, $C$) » et $D$ l’événement « la pièce est défectueuse ».\n\n' +
        '1. Traduire toutes les données de l’énoncé en termes de probabilités et de probabilités conditionnelles, puis décrire précisément les poids de l’arbre pondéré modélisant la situation.\n\n' +
        '2. Calculer $P(A \\cap D)$, $P(B \\cap D)$ et $P(C \\cap D)$, puis traduire par une phrase claire en français la signification de $P(B \\cap D)$.\n\n' +
        '3. Justifier que les événements $A$, $B$ et $C$ forment une partition de l’univers, puis démontrer à l’aide de la formule des probabilités totales que $P(D) = 0{,}032$.\n\n' +
        '4. En déduire la probabilité qu’une pièce choisie au hasard soit conforme ($\\overline{D}$), ainsi que la probabilité $P(A \\cap \\overline{D})$.',
      hints: [
        'Pour construire l’arbre pondéré sans erreur, vérifiez à chaque nœud que la somme des probabilités des branches sortantes vaut exactement $1$ : ainsi $P(C) = 1 - 0{,}50 - 0{,}30 = 0{,}20$, et $P_A(\\overline{D}) = 1 - P_A(D) = 0{,}98$.',
        'La probabilité d’une intersection $P(B \\cap D)$ est le **produit** des probabilités le long du chemin menant de la racine à la feuille $(B, D)$ : $P(B \\cap D) = P(B) \\times P_B(D)$. Ne la confondez jamais avec $P_B(D)$ !'
      ],
      solution:
        '**1. Traduction probabiliste et structure de l’arbre pondéré**\n\n' +
        'Les données de l’énoncé se traduisent directement par :\n' +
        '- au premier niveau (chaîne de production) :\n' +
        '$$\n' +
        'P(A) = 0{,}50, \\qquad P(B) = 0{,}30, \\qquad P(C) = 1 - (0{,}50 + 0{,}30) = 0{,}20 ;\n' +
        '$$\n' +
        '- au second niveau (défaut sachant la chaîne) :\n' +
        '$$\n' +
        'P_A(D) = 0{,}02 \\implies P_A(\\overline{D}) = 0{,}98,\n' +
        '$$\n' +
        '$$\n' +
        'P_B(D) = 0{,}04 \\implies P_B(\\overline{D}) = 0{,}96,\n' +
        '$$\n' +
        '$$\n' +
        'P_C(D) = 0{,}05 \\implies P_C(\\overline{D}) = 0{,}95.\n' +
        '$$\n' +
        'L’arbre pondéré comporte $3$ branches primaires ($A$, $B$, $C$ de somme $1$), suivies chacune de $2$ branches secondaires ($D$ et $\\overline{D}$ de somme $1$).\n\n' +
        '**2. Calcul des probabilités d’intersections**\n\n' +
        'En appliquant la formule des probabilités composées $P(E \\cap D) = P(E) \\times P_E(D)$ :\n' +
        '- $P(A \\cap D) = P(A) \\times P_A(D) = 0{,}50 \\times 0{,}02 = 0{,}010$ ;\n' +
        '- $P(B \\cap D) = P(B) \\times P_B(D) = 0{,}30 \\times 0{,}04 = 0{,}012$ ;\n' +
        '- $P(C \\cap D) = P(C) \\times P_C(D) = 0{,}20 \\times 0{,}05 = 0{,}010$.\n\n' +
        '*Interprétation de $P(B \\cap D) = 0{,}012$ :* la probabilité qu’un microcontrôleur prélevé au hasard dans l’ensemble de la production provienne de la chaîne $B$ **et** soit défectueux est égale à $0{,}012$ (soit $1{,}2\\,\\%$ de la production totale).\n\n' +
        '**3. Formule des probabilités totales**\n\n' +
        'Chaque microcontrôleur provient d’une et d’une seule des trois chaînes (les événements $A$, $B$ et $C$ sont de probabilités non nulles, deux à deux incompatibles, et leur réunion vaut l’univers $\\Omega$) : **$\\{A, B, C\\}$ forme une partition de l’univers**.\n' +
        'D’après la formule des probabilités totales :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'P(D) &= P(A \\cap D) + P(B \\cap D) + P(C \\cap D) \\\\\n' +
        '&= 0{,}010 + 0{,}012 + 0{,}010 = 0{,}032.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Ainsi $3{,}2\\,\\%$ des microcontrôleurs fabriqués sont défectueux.\n\n' +
        '**4. Probabilité de conformité et $P(A \\cap \\overline{D})$**\n\n' +
        '- Par passage à l’événement contraire :\n' +
        '$$\n' +
        'P(\\overline{D}) = 1 - P(D) = 1 - 0{,}032 = 0{,}968 \\quad (\\text{soit } 96{,}8\\,\\%).\n' +
        '$$\n' +
        '- De même :\n' +
        '$$\n' +
        'P(A \\cap \\overline{D}) = P(A) \\times P_A(\\overline{D}) = 0{,}50 \\times 0{,}98 = 0{,}49.\n' +
        '$$\n' +
        '*(Vérification : $P(A \\cap D) + P(A \\cap \\overline{D}) = 0{,}01 + 0{,}49 = 0{,}50 = P(A)$.)*',
      agregNote:
        'Un réflexe de rédaction exigé par les jurys du Baccalauréat : avant d’appliquer la formule des probabilités totales, **nommez explicitement la partition de l’univers** (« Les événements $A$, $B$ et $C$ formant une partition de l’univers, d’après la formule des probabilités totales... »). Et gardez toujours un œil sur l’ordre de grandeur : $P(D) = 3{,}2\\,\\%$ est bien une moyenne pondérée comprise entre le minimum ($2\\,\\%$) et le maximum ($5\\,\\%$) des taux de défaut !'
    },
    {
      id: 'ex-1re-9-3',
      level: '1re',
      chapterId: '1re-9',
      title: 'Formule de Bayes et inversion du conditionnement : filtrage anti-spam et faux positifs',
      difficulty: 3,
      duration: '20 min',
      tags: ['Formule de Bayes', 'Faux positifs', 'Probabilité conditionnelle', 'Classique'],
      statement:
        'Sur un serveur de messagerie universitaire, $15\\,\\%$ des courriels entrants sont des pourriels (spams). Un filtre algorithmique analyse automatiquement chaque courriel :\n' +
        '- si le courriel est un spam (événement $S$), il est bloqué (événement $B$) avec une probabilité de $0{,}96$ ;\n' +
        '- si le courriel est légitime (événement $\\overline{S}$), il est bloqué par erreur (**faux positif**) avec une probabilité de $0{,}02$.\n\n' +
        'On choisit un courriel au hasard parmi les messages entrants.\n\n' +
        '1. Calculer la probabilité $P(B)$ que ce courriel soit bloqué par le filtre.\n\n' +
        '2. Un courriel a été bloqué et placé en quarantaine. Calculer la probabilité $P_B(\\overline{S})$ qu’il s’agisse pourtant d’un courriel légitime (donner la fraction irréductible puis une valeur approchée à $10^{-3}$ près). Commenter ce résultat.\n\n' +
        '3. Un courriel n’a pas été bloqué et arrive dans la boîte de réception. Calculer la probabilité $P_{\\overline{B}}(S)$ qu’il s’agisse tout de même d’un spam (fraction irréductible puis valeur approchée à $10^{-3}$ près).\n\n' +
        '4. **Réglage d’un seuil de faux positifs :** L’administrateur souhaite modifier l’algorithme afin de réduire le taux de faux positifs $p = P_{\\overline{S}}(B)$ (tout en conservant $P(S) = 0{,}15$ et $P_S(B) = 0{,}96$) de sorte que moins de $5\\,\\%$ des messages mis en quarantaine soient légitimes, c’est-à-dire $P_B(\\overline{S}) \\le 0{,}05$.\n' +
        'Déterminer la valeur maximale autorisée pour $p$ (fraction exacte puis pourcentage arrondi au centième).',
      hints: [
        'Pour la question 2, attention au sens du conditionnement ! On **sait** que le courriel est bloqué ($B$), et on cherche la probabilité qu’il soit légitime ($\\overline{S}$) : on calcule donc $P_B(\\overline{S}) = \\dfrac{P(\\overline{S} \\cap B)}{P(B)}$ (formule de Bayes), et surtout pas $P_{\\overline{S}}(B)$ !',
        'Pour la question 4, exprimez $P_B(\\overline{S}) = \\dfrac{0{,}85\\,p}{0{,}144 + 0{,}85\\,p}$, puis résolvez l’inéquation $\\dfrac{0{,}85\\,p}{0{,}144 + 0{,}85\\,p} \\le 0{,}05$ en multipliant par le dénominateur (strictement positif car $p \\ge 0$).'
      ],
      solution:
        '**1. Calcul de $P(B)$**\n\n' +
        'L’énoncé donne $P(S) = 0{,}15$ (donc $P(\\overline{S}) = 0{,}85$), $P_S(B) = 0{,}96$ (donc $P_S(\\overline{B}) = 0{,}04$) et $P_{\\overline{S}}(B) = 0{,}02$ (donc $P_{\\overline{S}}(\\overline{B}) = 0{,}98$).\n' +
        'Les événements $S$ et $\\overline{S}$ forment une partition de l’univers. Par la formule des probabilités totales :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'P(B) &= P(S \\cap B) + P(\\overline{S} \\cap B) \\\\\n' +
        '&= P(S) \\times P_S(B) + P(\\overline{S}) \\times P_{\\overline{S}}(B) \\\\\n' +
        '&= 0{,}15 \\times 0{,}96 + 0{,}85 \\times 0{,}02 = 0{,}144 + 0{,}017 = 0{,}161.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Environ $16{,}1\\,\\%$ des courriels entrants sont bloqués par le filtre.\n\n' +
        '**2. Probabilité $P_B(\\overline{S})$ (inversion du conditionnement — Bayes)**\n\n' +
        'Comme $P(B) = 0{,}161 \\neq 0$, la définition de la probabilité conditionnelle (formule de Bayes) donne :\n' +
        '$$\n' +
        'P_B(\\overline{S}) = \\frac{P(\\overline{S} \\cap B)}{P(B)} = \\frac{0{,}017}{0{,}161} = \\frac{17}{161} \\approx 0{,}106.\n' +
        '$$\n' +
        '*(La fraction $\\frac{17}{161}$ est irréductible car $17$ est premier et $161 = 7 \\times 23$.)*\n\n' +
        '*Commentaire :* bien que le taux de faux positifs du filtre paraisse très faible ($2\\,\\%$), **plus d’un message bloqué sur dix** ($10{,}6\\,\\%$) est en réalité un courriel légitime ! Cela s’explique par l’effet de base : les courriels légitimes sont presque six fois plus nombreux que les spams ($85\\,\\%$ contre $15\\,\\%$), donc $2\\,\\%$ d’une grande population représente un volume notable.\n\n' +
        '**3. Probabilité $P_{\\overline{B}}(S)$ qu’un message non bloqué soit un spam**\n\n' +
        'On a $P(\\overline{B}) = 1 - P(B) = 1 - 0{,}161 = 0{,}839$, et $P(S \\cap \\overline{B}) = P(S) \\times P_S(\\overline{B}) = 0{,}15 \\times 0{,}04 = 0{,}006$.\n' +
        'D’où :\n' +
        '$$\n' +
        'P_{\\overline{B}}(S) = \\frac{P(S \\cap \\overline{B})}{P(\\overline{B})} = \\frac{0{,}006}{0{,}839} = \\frac{6}{839} \\approx 0{,}007.\n' +
        '$$\n' +
        '*(La fraction $\\frac{6}{839}$ est irréductible car $839$ n’est divisible ni par $2$, ni par $3$.)*\n' +
        'Moins de $0{,}8\\,\\%$ des messages arrivant en boîte de réception sont des spams.\n\n' +
        '**4. Réglage du taux maximal de faux positifs $p$**\n\n' +
        'Avec $p = P_{\\overline{S}}(B) \\in [0\\,;\\, 1]$, on a $P(S \\cap B) = 0{,}15 \\times 0{,}96 = 0{,}144$ et $P(\\overline{S} \\cap B) = 0{,}85\\,p$, d’où $P(B) = 0{,}144 + 0{,}85\\,p > 0$.\n' +
        'La contrainte $P_B(\\overline{S}) \\le 0{,}05$ se traduit donc par :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\frac{0{,}85\\,p}{0{,}144 + 0{,}85\\,p} \\le 0{,}05 &\\iff 0{,}85\\,p \\le 0{,}05(0{,}144 + 0{,}85\\,p) \\\\\n' +
        '&\\iff 0{,}85\\,p - 0{,}05 \\times 0{,}85\\,p \\le 0{,}05 \\times 0{,}144 \\\\\n' +
        '&\\iff 0{,}95 \\times 0{,}85\\,p \\le 0{,}0072 \\\\\n' +
        '&\\iff 0{,}8075\\,p \\le 0{,}0072 \\\\\n' +
        '&\\iff p \\le \\frac{0{,}0072}{0{,}8075} = \\frac{72}{8075} \\approx 0{,}008916.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'L’administrateur doit donc abaisser le taux de faux positifs en dessous d’environ **$0{,}89\\,\\%$** (soit plus que le diviser par deux par rapport aux $2\\,\\%$ initiaux).',
      agregNote:
        'Le piège de confusion entre $P_{\\overline{S}}(B)$ (« probabilité d’être bloqué sachant que le message est légitime ») et $P_B(\\overline{S})$ (« probabilité d’être légitime sachant que le message est bloqué ») porte le nom célèbre de **sophisme du procureur** (*prosecutor’s fallacy*) en statistique et en droit. La formule de Bayes est le garde-fou mathématique qui relie ces deux quantités via la prévalence $P(S)$.'
    },
    {
      id: 'ex-1re-9-4',
      level: '1re',
      chapterId: '1re-9',
      title: 'Indépendance contre incompatibilité et système d’événements indépendants (Défi Majorant)',
      difficulty: 4,
      duration: '25 min',
      tags: ['Indépendance', 'Incompatibilité', 'Démonstration', 'Défi Majorant'],
      statement:
        '**Partie A — Indépendance vs Incompatibilité**\n\n' +
        '1. Soient $A$ et $B$ deux événements de probabilités strictement positives ($P(A) > 0$ et $P(B) > 0$).\n' +
        'Démontrer que $A$ et $B$ **ne peuvent jamais** être simultanément indépendants et incompatibles.\n\n' +
        '2. On lance deux dés cubiques équilibrés (un rouge et un bleu), produisant $36$ couples équiprobables $(r, b) \\in \\{1, \\dots, 6\\}^2$. On définit les trois événements :\n' +
        '- $E$ : « le dé rouge donne un nombre pair » ;\n' +
        '- $F$ : « la somme $r + b$ des deux dés vaut $7$ » ;\n' +
        '- $G$ : « la somme $r + b$ des deux dés vaut $6$ ».\n' +
        'Les événements $E$ et $F$ sont-ils indépendants ? Même question pour $E$ et $G$.\n\n' +
        '**Partie B — Propriété d’indépendance des complémentaires**\n\n' +
        '3. Démontrer que si deux événements $A$ et $B$ sont indépendants, alors :\n' +
        'a) $A$ et $\\overline{B}$ sont indépendants ;\n' +
        'b) $\\overline{A}$ et $\\overline{B}$ sont indépendants.\n\n' +
        '**Partie C — Fiabilité d’un système en parallèle**\n\n' +
        '4. Un satellite embarque trois capteurs **indépendants** $C_1$, $C_2$ et $C_3$ dont les probabilités de bon fonctionnement durant la mission sont respectivement $p_1 = 0{,}8$, $p_2 = 0{,}9$ et $p_3 = 0{,}75$. Le système de navigation reste opérationnel tant qu’**au moins un** des trois capteurs fonctionne.\n' +
        'a) En passant par l’événement contraire, calculer la probabilité exacte que le système soit opérationnel.\n' +
        'b) Combien de capteurs identiques indépendants, de fiabilité individuelle $p = 0{,}8$, faut-il au minimum installer en parallèle pour que la probabilité de bon fonctionnement du système dépasse $99{,}99\\,\\%$ ?',
      hints: [
        'Pour la question 3a, rappelez-vous que $A$ est la réunion disjointe de $A \\cap B$ et de $A \\cap \\overline{B}$, ce qui donne $P(A \\cap \\overline{B}) = P(A) - P(A \\cap B)$ ! Factorisez ensuite par $P(A)$.',
        'Pour la question 4b, l’événement contraire de « au moins un capteur sur $n$ fonctionne » est « tous les $n$ capteurs tombent en panne », de probabilité $(1 - 0{,}8)^n = 0{,}2^n = \\dfrac{1}{5^n}$ : comparez $5^n$ à $10\\,000$ !'
      ],
      solution:
        '**1. Incompatibilité et indépendance s’excluent mutuellement**\n\n' +
        'Raisonnons par l’absurde en supposant $A$ et $B$ simultanément incompatibles et indépendants, avec $P(A) > 0$ et $P(B) > 0$ :\n' +
        '- $A$ et $B$ sont incompatibles $\\implies A \\cap B = \\emptyset \\implies P(A \\cap B) = 0$ ;\n' +
        '- $A$ et $B$ sont indépendants $\\implies P(A \\cap B) = P(A) \\times P(B)$.\n' +
        'On devrait donc avoir $P(A) \\times P(B) = 0$, ce qui est impossible puisque $P(A) > 0$ et $P(B) > 0$ (un produit de deux réels strictement positifs est strictement positif).\n' +
        'Conclusion : **deux événements de probabilités non nulles ne peuvent jamais être à la fois incompatibles et indépendants**.\n\n' +
        '*(Interprétation intuitive : si $A$ et $B$ sont incompatibles, savoir que $A$ s’est réalisé assure que $B$ est impossible, donc $P_A(B) = 0 \\neq P(B)$ : c’est même une dépendance maximale !)*\n\n' +
        '**2. Test d’indépendance sur deux dés**\n\n' +
        'L’univers $\\Omega = \\{1, \\dots, 6\\}^2$ compte $36$ issues équiprobables.\n' +
        '- $E$ correspond à $r \\in \\{2, 4, 6\\}$ et $b$ quelconque, soit $3 \\times 6 = 18$ issues : $P(E) = \\dfrac{18}{36} = \\dfrac{1}{2}$.\n' +
        '- **Couple $(E, F)$ :** $F = \\{(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)\\}$ compte $6$ issues, donc $P(F) = \\dfrac{6}{36} = \\dfrac{1}{6}$.\n' +
        '  L’intersection vaut $E \\cap F = \\{(2,5), (4,3), (6,1)\\}$ ($3$ issues), donc :\n' +
        '$$\n' +
        'P(E \\cap F) = \\frac{3}{36} = \\frac{1}{12} = \\frac{1}{2} \\times \\frac{1}{6} = P(E) \\times P(F).\n' +
        '$$\n' +
        '  Les événements **$E$ et $F$ sont donc indépendants** !\n' +
        '- **Couple $(E, G)$ :** $G = \\{(1,5), (2,4), (3,3), (4,2), (5,1)\\}$ compte $5$ issues, donc $P(G) = \\dfrac{5}{36}$.\n' +
        '  L’intersection vaut $E \\cap G = \\{(2,4), (4,2)\\}$ ($2$ issues), donc $P(E \\cap G) = \\dfrac{2}{36} = \\dfrac{1}{18} = \\dfrac{4}{72}$.\n' +
        '  Or :\n' +
        '$$\n' +
        'P(E) \\times P(G) = \\frac{1}{2} \\times \\frac{5}{36} = \\frac{5}{72} \\neq \\frac{4}{72} = P(E \\cap G).\n' +
        '$$\n' +
        '  Les événements **$E$ et $G$ ne sont donc pas indépendants**.\n\n' +
        '**3. Indépendance des événements complémentaires**\n\n' +
        'a) Les événements $A \\cap B$ et $A \\cap \\overline{B}$ sont incompatibles et leur réunion est $A$. Donc :\n' +
        '$$\n' +
        'P(A) = P(A \\cap B) + P(A \\cap \\overline{B}) \\implies P(A \\cap \\overline{B}) = P(A) - P(A \\cap B).\n' +
        '$$\n' +
        'Puisque $A$ et $B$ sont indépendants, $P(A \\cap B) = P(A) \\times P(B)$, d’où :\n' +
        '$$\n' +
        'P(A \\cap \\overline{B}) = P(A) - P(A)P(B) = P(A)\\big(1 - P(B)\\big) = P(A) \\times P(\\overline{B}).\n' +
        '$$\n' +
        'Les événements **$A$ et $\\overline{B}$ sont donc indépendants**.\n\n' +
        'b) Appliquons le résultat de la question 3a au couple d’événements indépendants $(\\overline{B}, A)$ (l’indépendance étant symétrique) : on obtient directement que **$\\overline{B}$ et $\\overline{A}$ sont indépendants**.\n\n' +
        '**4. Fiabilité du système de capteurs en parallèle**\n\n' +
        'a) Notons $C_i$ l’événement « le capteur $i$ fonctionne ». Les événements $C_1, C_2, C_3$ étant indépendants, leurs contraires $\\overline{C_1}, \\overline{C_2}, \\overline{C_3}$ le sont également, de probabilités respectives $1 - 0{,}8 = 0{,}2$, $1 - 0{,}9 = 0{,}1$ et $1 - 0{,}75 = 0{,}25$.\n' +
        'L’événement contraire de $O$ : « au moins un capteur fonctionne » est $\\overline{O} = \\overline{C_1} \\cap \\overline{C_2} \\cap \\overline{C_3}$ (« les trois capteurs tombent en panne ») :\n' +
        '$$\n' +
        'P(\\overline{O}) = P(\\overline{C_1}) \\times P(\\overline{C_2}) \\times P(\\overline{C_3}) = 0{,}2 \\times 0{,}1 \\times 0{,}25 = 0{,}005.\n' +
        '$$\n' +
        'La probabilité que le système soit opérationnel est donc :\n' +
        '$$\n' +
        'P(O) = 1 - 0{,}005 = 0{,}995 \\quad (\\text{soit } 99{,}5\\,\\%).\n' +
        '$$\n\n' +
        'b) Avec $n$ capteurs identiques indépendants de fiabilité $p = 0{,}8$ (donc de probabilité de panne $1 - p = 0{,}2 = \\dfrac{1}{5}$), la probabilité que le système soit opérationnel vaut $P(O_n) = 1 - 0{,}2^n$. On cherche le plus petit entier $n \\ge 1$ tel que :\n' +
        '$$\n' +
        '1 - 0{,}2^n \\ge 0{,}9999 \\iff 0{,}2^n \\le 0{,}0001 = 10^{-4} \\iff \\left(\\frac{1}{5}\\right)^n \\le \\frac{1}{10\\,000} \\iff 5^n \\ge 10\\,000.\n' +
        '$$\n' +
        'Calculons les puissances successives de $5$ :\n' +
        '- $5^4 = 625 < 10\\,000$ ;\n' +
        '- $5^5 = 3\\,125 < 10\\,000$ ;\n' +
        '- $5^6 = 15\\,625 \\ge 10\\,000$.\n\n' +
        'La suite $(5^n)$ étant strictement croissante, il faut installer au minimum **$n = 6$ capteurs** en parallèle pour atteindre une fiabilité supérieure à $99{,}99\\,\\%$.',
      agregNote:
        'Retenez cette règle d’or : l’**incompatibilité** ($A \\cap B = \\emptyset$) est une propriété purement **ensembliste** (elle ne dépend pas des probabilités), alors que l’**indépendance** ($P(A \\cap B) = P(A)P(B)$) est une propriété **numérique** qui dépend de la mesure de probabilité $P$ (et que l’on ne peut presque jamais « deviner » sans calcul, comme le prouve le contraste frappant entre $F$ et $G$ à la question 2 !).'
    },

    // -------------------------------------------------------------------------
    // 1re-10 : Variables aléatoires discrètes (3 exercices : ex-1re-10-2 à ex-1re-10-4)
    // -------------------------------------------------------------------------
    {
      id: 'ex-1re-10-2',
      level: '1re',
      chapterId: '1re-10',
      title: 'Jeu de hasard paramétré $m$ : équité, variance et formule de König–Huygens',
      difficulty: 2,
      duration: '20 min',
      tags: ['Variable aléatoire', 'Espérance', 'König-Huygens', 'Paramètre'],
      statement:
        'On dispose d’un dé truqué à $6$ faces numérotées de $1$ à $6$, dont la loi de probabilité est donnée par le tableau ci-dessous (où $k$ est un réel à déterminer) :\n\n' +
        '| Face obtenue | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |\n' +
        '| --- | --- | --- | --- | --- | --- | --- |\n' +
        '| Probabilité | $0{,}10$ | $0{,}15$ | $0{,}15$ | $0{,}20$ | $0{,}25$ | $k$ |\n\n' +
        'Un joueur paie une mise de $m$ euros ($m > 0$) pour lancer ce dé une fois :\n' +
        '- s’il obtient la face $6$, il reçoit $20$ € ;\n' +
        '- s’il obtient la face $4$ ou la face $5$, il reçoit $4$ € ;\n' +
        '- dans les autres cas ($1$, $2$ ou $3$), il ne reçoit rien.\n\n' +
        'On note $G$ la variable aléatoire égale au **gain algébrique** du joueur en euros (somme reçue diminuée de la mise $m$).\n\n' +
        '1. Déterminer la valeur exacte de $k$.\n\n' +
        '2. Établir la loi de probabilité de la variable aléatoire $G$ (en fonction de $m$).\n\n' +
        '3. Calculer l’espérance $E(G)$ en fonction de $m$, puis déterminer la mise $m_0$ pour laquelle le jeu est **équitable**.\n\n' +
        '4. On fixe désormais la mise à $m = 5$ €.\n' +
        'a) Calculer la variance $V(G)$ par deux méthodes : d’abord par la formule de **König–Huygens** $V(G) = E(G^2) - [E(G)]^2$, puis par la définition $V(G) = \\sum p_i (x_i - E(G))^2$. En déduire l’écart-type $\\sigma(G)$ arrondi au centime.\n' +
        'b) Sans refaire de calcul, expliquer pourquoi $V(G)$ reste exactement la même pour n’importe quelle mise $m > 0$.',
      hints: [
        'Pour la question 2, attention à bien regrouper les faces donnant la même somme reçue : les faces $1, 2, 3$ conduisent toutes au gain algébrique $-m$, de probabilité $0{,}10 + 0{,}15 + 0{,}15 = 0{,}40$.',
        'Pour la question 4b, remarquez que $G = R - m$, où $R$ est la somme brute reçue avant déduction de la mise : retrancher une constante $m$ décale tous les gains de $-m$ ainsi que l’espérance de $-m$, donc les écarts $x_i - E(G)$ ne changent pas !'
      ],
      solution:
        '**1. Détermination de $k$**\n\n' +
        'La somme des probabilités de toutes les issues élémentaires vaut $1$ :\n' +
        '$$\n' +
        '0{,}10 + 0{,}15 + 0{,}15 + 0{,}20 + 0{,}25 + k = 1 \\iff 0{,}85 + k = 1 \\iff k = 0{,}15.\n' +
        '$$\n\n' +
        '**2. Loi de probabilité de $G$**\n\n' +
        'Les valeurs prises par le gain algébrique $G$ sont :\n' +
        '- $G = 0 - m = -m$ pour les faces $\\{1, 2, 3\\}$, de probabilité $0{,}10 + 0{,}15 + 0{,}15 = 0{,}40$ ;\n' +
        '- $G = 4 - m$ pour les faces $\\{4, 5\\}$, de probabilité $0{,}20 + 0{,}25 = 0{,}45$ ;\n' +
        '- $G = 20 - m$ pour la face $\\{6\\}$, de probabilité $k = 0{,}15$.\n\n' +
        '| $x_i$ (en €) | $-m$ | $4 - m$ | $20 - m$ |\n' +
        '| --- | --- | --- | --- |\n' +
        '| $P(G = x_i)$ | $0{,}40$ | $0{,}45$ | $0{,}15$ |\n\n' +
        '*(Contrôle : $0{,}40 + 0{,}45 + 0{,}15 = 1$.)*\n\n' +
        '**3. Espérance $E(G)$ et jeu équitable**\n\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'E(G) &= (-m) \\times 0{,}40 + (4 - m) \\times 0{,}45 + (20 - m) \\times 0{,}15 \\\\\n' +
        '&= -0{,}40\\,m + 1{,}80 - 0{,}45\\,m + 3{,}00 - 0{,}15\\,m \\\\\n' +
        '&= 4{,}80 - (0{,}40 + 0{,}45 + 0{,}15)m = 4{,}80 - m.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Le jeu est **équitable** lorsque l’espérance de gain algébrique est nulle :\n' +
        '$$\n' +
        'E(G) = 0 \\iff 4{,}80 - m = 0 \\iff m_0 = 4{,}80\\text{ €}.\n' +
        '$$\n\n' +
        '**4. Variance et écart-type pour $m = 5$ €**\n\n' +
        'Pour $m = 5$, les valeurs de $G$ sont $-5$ ($0{,}40$), $-1$ ($0{,}45$) et $15$ ($0{,}15$), et l’espérance vaut $E(G) = 4{,}80 - 5 = -0{,}20$ €.\n\n' +
        'a) *Méthode 1 — Formule de König–Huygens :*\n' +
        'Calculons d’abord $E(G^2)$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'E(G^2) &= (-5)^2 \\times 0{,}40 + (-1)^2 \\times 0{,}45 + 15^2 \\times 0{,}15 \\\\\n' +
        '&= 25 \\times 0{,}40 + 1 \\times 0{,}45 + 225 \\times 0{,}15 \\\\\n' +
        '&= 10 + 0{,}45 + 33{,}75 = 44{,}20.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'On en déduit :\n' +
        '$$\n' +
        'V(G) = E(G^2) - [E(G)]^2 = 44{,}20 - (-0{,}20)^2 = 44{,}20 - 0{,}04 = 44{,}16.\n' +
        '$$\n\n' +
        '*Méthode 2 — Par la définition :*\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'V(G) &= 0{,}40(-5 - (-0{,}2))^2 + 0{,}45(-1 - (-0{,}2))^2 + 0{,}15(15 - (-0{,}2))^2 \\\\\n' +
        '&= 0{,}40(-4{,}8)^2 + 0{,}45(-0{,}8)^2 + 0{,}15(15{,}2)^2 \\\\\n' +
        '&= 0{,}40 \\times 23{,}04 + 0{,}45 \\times 0{,}64 + 0{,}15 \\times 231{,}04 \\\\\n' +
        '&= 9{,}216 + 0{,}288 + 34{,}656 = 44{,}16.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Les deux méthodes concordent parfaitement ! L’écart-type vaut alors :\n' +
        '$$\n' +
        '\\sigma(G) = \\sqrt{V(G)} = \\sqrt{44{,}16} \\approx 6{,}65\\text{ €}.\n' +
        '$$\n\n' +
        'b) Si l’on note $R$ la somme brute reçue ($0$, $4$ ou $20$ €), alors $G = R - m$ et $E(G) = E(R) - m$.\n' +
        'Pour chaque valeur, l’écart à la moyenne vaut $G - E(G) = (R - m) - (E(R) - m) = R - E(R)$, ce qui ne dépend absolument pas de $m$ ! Ainsi **$V(G) = V(R) = 44{,}16$ pour tout $m > 0$** (la variance mesure la *dispersion*, invariante par translation).',
      agregNote:
        'Comparez la fluidité des deux calculs de la question 4a : la formule de **König–Huygens** $V(X) = E(X^2) - [E(X)]^2$ évite d’élever au carré des nombres décimaux disgracieux ($-4{,}8$, $15{,}2$) dès que $E(X)$ n’est pas entier ! Elle comporte toutefois un garde-fou impératif : une variance étant toujours $\\ge 0$, si vous obtenez un résultat négatif, c’est que vous avez oublié un carré dans $E(X^2)$ ou $[E(X)]^2$ !'
    },
    {
      id: 'ex-1re-10-3',
      level: '1re',
      chapterId: '1re-10',
      title: 'Transformation affine $Y = aX + b$ : linéarité de l’espérance et effet sur la variance',
      difficulty: 3,
      duration: '20 min',
      tags: ['Transformation affine', 'Espérance', 'Variance', 'Écart-type'],
      statement:
        'Un artisan boulanger modélise le nombre quotidien $X$ de galettes spéciales vendues par la loi de probabilité suivante :\n\n' +
        '| $x_i$ | $10$ | $15$ | $20$ | $25$ |\n' +
        '| --- | --- | --- | --- | --- |\n' +
        '| $P(X = x_i)$ | $0{,}2$ | $0{,}3$ | $0{,}4$ | $0{,}1$ |\n\n' +
        '1. Calculer l’espérance $E(X)$, la variance $V(X)$ et l’écart-type $\\sigma(X)$ (valeur exacte et arrondie à $10^{-2}$).\n\n' +
        '2. **Démonstration (Propriétés de la transformation affine) :**\n' +
        'Soit $X$ une variable aléatoire prenant les valeurs $x_1, \\dots, x_r$ avec les probabilités $p_1, \\dots, p_r$, et soient $a, b \\in \\mathbb{R}$. On pose $Y = aX + b$. Démontrer rigoureusement que :\n' +
        '$$\n' +
        'E(aX + b) = a\\,E(X) + b, \\qquad V(aX + b) = a^2\\,V(X), \\qquad \\sigma(aX + b) = |a|\\,\\sigma(X).\n' +
        '$$\n\n' +
        '3. **Application économique :** Chaque galette est vendue $18$ € et nécessite $6$ € de matières premières ; les charges fixes quotidiennes du fournil s’élèvent à $84$ €. On note $B$ le bénéfice quotidien (en euros).\n' +
        'a) Exprimer $B$ comme fonction affine de $X$.\n' +
        'b) Sans établir le tableau de la loi de $B$, calculer $E(B)$, $V(B)$ et $\\sigma(B)$.\n\n' +
        '4. **Variable centrée réduite (Passerelle Terminale) :** On suppose $\\sigma(X) > 0$ et on définit la variable aléatoire :\n' +
        '$$\n' +
        'Z = \\frac{X - E(X)}{\\sigma(X)}.\n' +
        '$$\n' +
        'En écrivant $Z$ sous la forme $aX + b$, démontrer que $E(Z) = 0$ et $\\sigma(Z) = 1$.',
      hints: [
        'Dans la question 2, pour la variance de $Y = aX + b$, commencez par exprimer l’écart $y_i - E(Y) = (ax_i + b) - (a\\,E(X) + b) = a(x_i - E(X))$ : la constante $b$ disparaît immédiatement et $a^2$ se factorise devant la somme !',
        'Pour $\\sigma(aX + b)$, prenez garde au piège classique : $\\sqrt{a^2} = |a|$ et NON $a$ (si $a < 0$, un écart-type reste toujours positif ou nul !).'
      ],
      solution:
        '**1. Espérance, variance et écart-type de $X$**\n\n' +
        '- **Espérance :**\n' +
        '$$\n' +
        'E(X) = 10 \\times 0{,}2 + 15 \\times 0{,}3 + 20 \\times 0{,}4 + 25 \\times 0{,}1 = 2 + 4{,}5 + 8 + 2{,}5 = 17.\n' +
        '$$\n' +
        '- **Variance par König–Huygens :**\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'E(X^2) &= 10^2 \\times 0{,}2 + 15^2 \\times 0{,}3 + 20^2 \\times 0{,}4 + 25^2 \\times 0{,}1 \\\\\n' +
        '&= 20 + 67{,}5 + 160 + 62{,}5 = 310.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '$$\n' +
        'V(X) = E(X^2) - [E(X)]^2 = 310 - 17^2 = 310 - 289 = 21.\n' +
        '$$\n' +
        '- **Écart-type :** **$\\sigma(X) = \\sqrt{21} \\approx 4{,}58$** galettes.\n\n' +
        '**2. Démonstration des propriétés de la transformation affine $Y = aX + b$**\n\n' +
        '- **Espérance :** en utilisant la linéarité de la somme et le fait que $\\sum_{i=1}^{r} p_i = 1$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'E(Y) &= \\sum_{i=1}^{r} p_i (a x_i + b) = a \\sum_{i=1}^{r} p_i x_i + b \\sum_{i=1}^{r} p_i \\\\\n' +
        '&= a\\,E(X) + b \\times 1 = a\\,E(X) + b.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '- **Variance :** pour chaque $i$, $y_i - E(Y) = (ax_i + b) - (a\\,E(X) + b) = a\\big(x_i - E(X)\\big)$, d’où :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'V(Y) &= \\sum_{i=1}^{r} p_i \\big(y_i - E(Y)\\big)^2 = \\sum_{i=1}^{r} p_i \\cdot a^2 \\big(x_i - E(X)\\big)^2 \\\\\n' +
        '&= a^2 \\sum_{i=1}^{r} p_i \\big(x_i - E(X)\\big)^2 = a^2\\,V(X).\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '- **Écart-type :** en prenant la racine carrée et en rappelant que $\\sqrt{a^2} = |a|$ :\n' +
        '$$\n' +
        '\\sigma(Y) = \\sqrt{V(Y)} = \\sqrt{a^2\\,V(X)} = \\sqrt{a^2}\\,\\sqrt{V(X)} = |a|\\,\\sigma(X).\n' +
        '$$\n\n' +
        '**3. Application au bénéfice quotidien $B$**\n\n' +
        'a) Chaque galette rapporte une marge unitaire de $18 - 6 = 12$ €, dont on retranche les $84$ € de frais fixes :\n' +
        '$$\n' +
        'B = 12X - 84.\n' +
        '$$\n' +
        'b) En appliquant les formules de la question 2 avec $a = 12 > 0$ et $b = -84$ :\n' +
        '- $E(B) = 12\\,E(X) - 84 = 12 \\times 17 - 84 = 204 - 84 = 120\\text{ €}$ ;\n' +
        '- $V(B) = 12^2\\,V(X) = 144 \\times 21 = 3\\,024$ ;\n' +
        '- $\\sigma(B) = |12|\\,\\sigma(X) = 12\\sqrt{21} \\approx 54{,}99\\text{ €}$.\n\n' +
        '**4. Espérance et écart-type de la variable centrée réduite $Z$**\n\n' +
        'Notons $\\mu = E(X)$ et $\\sigma = \\sigma(X) > 0$. La variable $Z$ est bien une fonction affine de $X$ :\n' +
        '$$\n' +
        'Z = \\frac{1}{\\sigma} X - \\frac{\\mu}{\\sigma} = aX + b \\qquad \\text{avec } a = \\frac{1}{\\sigma} > 0 \\text{ et } b = -\\frac{\\mu}{\\sigma}.\n' +
        '$$\n' +
        'Par les formules démontrées en question 2 :\n' +
        '- $E(Z) = \\dfrac{1}{\\sigma}\\,E(X) - \\dfrac{\\mu}{\\sigma} = \\dfrac{\\mu - \\mu}{\\sigma} = 0$ (la variable est **centrée**) ;\n' +
        '- $\\sigma(Z) = \\left|\\dfrac{1}{\\sigma}\\right| \\sigma(X) = \\dfrac{\\sigma}{\\sigma} = 1$ (la variable est **réduite**, sans unité !).',
      agregNote:
        'Trois idées de fond à ancrer définitivement : (1) la variance varie **quadratiquement** avec le facteur d’échelle ($V(aX + b) = a^2 V(X)$) — en physique, si $X$ est en mètres, $V(X)$ est en $\\text{m}^2$ et $\\sigma(X)$ revient en mètres ; (2) n’oubliez jamais la valeur absolue $|a|$ dans $\\sigma(aX + b) = |a|\\,\\sigma(X)$ ; (3) la standardisation $Z = \\frac{X - \\mu}{\\sigma}$ est la clé de voûte des statistiques et des probabilités en Terminale et dans le supérieur.'
    },
    {
      id: 'ex-1re-10-4',
      level: '1re',
      chapterId: '1re-10',
      title: 'Stratégie optimale d’assurance et dilemme espérance contre risque (Défi Majorant)',
      difficulty: 4,
      duration: '28 min',
      tags: ['Décision', 'Espérance', 'Écart-type', 'Modélisation', 'Défi Majorant'],
      statement:
        'Un cycliste achète un vélo à assistance électrique d’une valeur de $2\\,000$ €. D’après les statistiques urbaines, la probabilité que le vélo soit volé au cours de l’année est $p = 0{,}04$ (en cas de vol, la perte est totale). Une compagnie d’assurance lui propose trois formules annuelles :\n' +
        '- **Formule A (Non assuré) :** prime de $0$ €, aucune indemnisation en cas de vol.\n' +
        '- **Formule B (Assurance avec franchise) :** prime annuelle de $70$ €, franchise de $300$ € restant à la charge du cycliste en cas de vol (l’assureur rembourse donc $1\\,700$ €).\n' +
        '- **Formule C (Tous risques sans franchise) :** prime annuelle de $110$ €, remboursement intégral de $2\\,000$ € en cas de vol.\n\n' +
        'On note $C_A$, $C_B$ et $C_C$ les variables aléatoires égales au **coût financier annuel total** supporté par le cycliste (prime + perte non remboursée) dans chacune des trois formules.\n\n' +
        '1. Déterminer la loi de probabilité, l’espérance, la variance et l’écart-type (valeur exacte et arrondie à $10^{-2}$ près) de $C_A$, $C_B$ et $C_C$.\n' +
        '*(Astuce : remarquer que $C_B$ est une fonction affine de $C_A$ !)*\n\n' +
        '2. **Point de vue de l’assureur :** Sur un portefeuille de $10\\,000$ clients choisissant la Formule B, quelle est la marge moyenne espérée par contrat, puis sur l’ensemble du portefeuille ? Pour quelle prime annuelle $P_0$ la Formule B serait-elle actuariellement équitable (espérance de marge nulle) ?\n\n' +
        '3. **Paradoxe de décision (Espérance vs Aversion au risque) :**\n' +
        'a) Si le cycliste choisit uniquement la formule qui minimise le coût moyen $E(C)$, que choisit-il ? Comparer les variations d’espérance et d’écart-type lorsqu’on passe de la Formule A à la Formule B.\n' +
        'b) Pour modéliser l’aversion au risque du cycliste, on évalue chaque formule par le critère pénalisé :\n' +
        '$$\n' +
        'J_\\lambda(C) = E(C) + \\lambda\\,\\sigma(C),\n' +
        '$$\n' +
        'où le paramètre $\\lambda \\ge 0$ mesure son degré d’aversion au risque. Déterminer rigoureusement, selon la valeur de $\\lambda$, la formule qui minimise $J_\\lambda(C)$ (donner les deux valeurs seuils exactes $\\lambda_1$ et $\\lambda_2$, puis arrondies à $10^{-3}$).',
      hints: [
        'Pour la question 1, exprimez $C_B$ directement en fonction de $C_A$ : en l’absence de vol ($C_A = 0$), $C_B = 70$ ; en cas de vol ($C_A = 2\\,000$), $C_B = 70 + 300 = 370$. On a donc $C_B = 70 + \\dfrac{300}{2\\,000} C_A = 70 + \\dfrac{3}{20} C_A$ !',
        'Pour la question 3b, $J_\\lambda(C_A)$, $J_\\lambda(C_B)$ et $J_\\lambda(C_C)$ sont trois fonctions **affines** de $\\lambda$ (de pentes respectives $160\\sqrt{6}$, $24\\sqrt{6}$ et $0$) : déterminez les abscisses d’intersection $\\lambda_1$ (entre A et B) et $\\lambda_2$ (entre B et C), puis vérifiez que $\\lambda_1 < \\lambda_2$ !'
      ],
      solution:
        '**1. Lois, espérances, variances et écarts-types de $C_A$, $C_B$ et $C_C$**\n\n' +
        '- **Formule A :** $C_A = 0$ avec probabilité $0{,}96$, et $C_A = 2\\,000$ avec probabilité $0{,}04$.\n' +
        '  - $E(C_A) = 0 \\times 0{,}96 + 2\\,000 \\times 0{,}04 = 80\\text{ €}$.\n' +
        '  - $E(C_A^2) = 2\\,000^2 \\times 0{,}04 = 4\\,000\\,000 \\times 0{,}04 = 160\\,000$.\n' +
        '  - $V(C_A) = 160\\,000 - 80^2 = 160\\,000 - 6\\,400 = 153\\,600$.\n' +
        '  - $\\sigma(C_A) = \\sqrt{153\\,600} = \\sqrt{25\\,600 \\times 6} = 160\\sqrt{6} \\approx 391{,}92\\text{ €}$.\n\n' +
        '- **Formule B :** $C_B = 70$ avec probabilité $0{,}96$, et $C_B = 70 + 300 = 370$ avec probabilité $0{,}04$.\n' +
        '  Remarquons que dans les deux issues, $C_B = 70 + \\dfrac{300}{2\\,000}\\,C_A = 70 + \\dfrac{3}{20}\\,C_A$. Par transformation affine :\n' +
        '  - $E(C_B) = 70 + \\dfrac{3}{20} \\times 80 = 70 + 12 = 82\\text{ €}$ ;\n' +
        '  - $V(C_B) = \\left(\\dfrac{3}{20}\\right)^2 V(C_A) = \\dfrac{9}{400} \\times 153\\,600 = 9 \\times 384 = 3\\,456$ ;\n' +
        '  - $\\sigma(C_B) = \\dfrac{3}{20} \\times 160\\sqrt{6} = 24\\sqrt{6} \\approx 58{,}79\\text{ €}$.\n\n' +
        '- **Formule C :** quelle que soit l’issue, le cycliste paie exactement $110$ € ($P(C_C = 110) = 1$, variable certaine).\n' +
        '  - $E(C_C) = 110\\text{ €}$, $V(C_C) = 0$ et $\\sigma(C_C) = 0\\text{ €}$.\n\n' +
        '**2. Point de vue actuariel de l’assureur (Formule B)**\n\n' +
        'Pour un contrat de Formule B, l’assureur encaisse $70$ € de manière certaine et rembourse $1\\,700$ € avec probabilité $0{,}04$. Son bénéfice moyen (marge espérée) par contrat vaut donc :\n' +
        '$$\n' +
        'E(M) = 70 - 0{,}04 \\times 1\\,700 = 70 - 68 = 2\\text{ €}.\n' +
        '$$\n' +
        '*(Cohérence économique : cette marge de $2$ € est exactement le surcoût moyen $E(C_B) - E(C_A) = 82 - 80 = 2$ € payé par le cycliste !)*\n' +
        'Sur un portefeuille de $10\\,000$ contrats, la marge moyenne totale espérée s’élève à **$20\\,000$ €**.\n' +
        'La Formule B serait actuariellement équitable pour la prime pure **$P_0 = 0{,}04 \\times 1\\,700 = 68$ €**.\n\n' +
        '**3. Dilemme espérance contre risque et choix optimal selon $\\lambda$**\n\n' +
        'a) Si le cycliste ne regarde que $E(C)$, il choisit la **Formule A** ($80 < 82 < 110$). Pourtant, ce critère ignore totalement le risque catastrophique d’une perte sèche de $2\\,000$ € : en passant de A à B, son coût moyen n’augmente que de **$2$ € par an** ($+2{,}5\\,\\%$), tandis que son écart-type (mesure du risque) est divisé par presque **$7$** (passant de $391{,}92$ € à $58{,}79$ €) !\n\n' +
        'b) Les trois critères sont des fonctions affines de $\\lambda \\ge 0$ :\n' +
        '$$\n' +
        'J_\\lambda(C_A) = 80 + 160\\sqrt{6}\\,\\lambda, \\qquad J_\\lambda(C_B) = 82 + 24\\sqrt{6}\\,\\lambda, \\qquad J_\\lambda(C_C) = 110.\n' +
        '$$\n' +
        '- Comparons **B et A** :\n' +
        '$$\n' +
        'J_\\lambda(C_B) \\le J_\\lambda(C_A) \\iff 82 + 24\\sqrt{6}\\,\\lambda \\le 80 + 160\\sqrt{6}\\,\\lambda \\iff 2 \\le 136\\sqrt{6}\\,\\lambda \\iff \\lambda \\ge \\lambda_1 = \\frac{1}{68\\sqrt{6}} = \\frac{\\sqrt{6}}{408} \\approx 0{,}006.\n' +
        '$$\n' +
        '- Comparons **C et B** :\n' +
        '$$\n' +
        'J_\\lambda(C_C) \\le J_\\lambda(C_B) \\iff 110 \\le 82 + 24\\sqrt{6}\\,\\lambda \\iff 28 \\le 24\\sqrt{6}\\,\\lambda \\iff \\lambda \\ge \\lambda_2 = \\frac{7}{6\\sqrt{6}} = \\frac{7\\sqrt{6}}{36} \\approx 0{,}476.\n' +
        '$$\n' +
        'Comme $0 < \\lambda_1 < \\lambda_2$, on vérifie immédiatement le minimum sur chacun des trois intervalles (car $J_\\lambda(C_A) > J_\\lambda(C_B)$ dès $\\lambda > \\lambda_1$, et $J_\\lambda(C_C) > J_\\lambda(C_B)$ pour $\\lambda < \\lambda_2$) :\n' +
        '- pour $0 \\le \\lambda < \\lambda_1 \\approx 0{,}006$ : la **Formule A** est optimale (quasi-indifférence totale au risque) ;\n' +
        '- pour $\\lambda_1 \\le \\lambda < \\lambda_2 \\approx 0{,}476$ : la **Formule B** (avec franchise) est optimale ;\n' +
        '- pour $\\lambda \\ge \\lambda_2 \\approx 0{,}476$ : la **Formule C** (tous risques sans franchise) est optimale.',
      agregNote:
        'Cet exercice illustre le cœur de la théorie moderne du risque et de l’assurance (modèle moyenne–variance de Markowitz, Prix Nobel d’économie) : une assurance a *presque toujours* une espérance mathématique défavorable pour l’assuré (car l’assureur prélève une marge pour couvrir ses frais), et pourtant elle est parfaitement **rationnelle** dès lors que l’on prend en compte la réduction massive de la variance $\\sigma(C)$ !'
    },

    // =========================================================================
    // TERMINALE SPÉCIALITÉ (tle-spe) — PARTIE A : 22 nouveaux exercices (tle-1 à tle-6)
    // =========================================================================

    // -------------------------------------------------------------------------
    // tle-1 : Combinatoire et dénombrement (4 exercices : ex-tle-1-3 à ex-tle-1-6)
    // -------------------------------------------------------------------------
    {
      id: 'ex-tle-1-3',
      level: 'tle-spe',
      chapterId: 'tle-1',
      title: 'Codes PIN, mots de passe et permutations : $k$-uplets avec ou sans répétition',
      difficulty: 1,
      duration: '15 min',
      tags: ['k-uplets', 'Arrangements', 'Permutations', 'Socle'],
      statement:
        '**Partie A — Codes d’accès (digicode)**\n\n' +
        'Le clavier d’un digicode comporte les $10$ chiffres de $0$ à $9$ et les $2$ lettres `A` et `B`. Un code d’accès valide est composé de **$1$ lettre suivie de $4$ chiffres** (dans cet ordre).\n' +
        '1. Combien de codes d’accès distincts peut-on former au total ?\n' +
        '2. Combien de codes comportent $4$ chiffres **tous distincts** ?\n' +
        '3. En déduire le nombre de codes comportant **au moins deux chiffres identiques**.\n' +
        '4. Combien de codes comportent **au moins une fois le chiffre $0$** ?\n\n' +
        '**Partie B — Finale d’un $100\\,\\text{m}$ (permutations et arrangements)**\n\n' +
        'Huit athlètes participent à la finale d’un $100\\,\\text{m}$. On suppose qu’il n’y a aucun ex æquo.\n' +
        '5. Combien de classements complets (du 1er au 8e) sont possibles ?\n' +
        '6. Combien de podiums (médailles d’Or, d’Argent et de Bronze) distincts sont possibles ?\n' +
        '7. Combien de classements complets placent deux athlètes particuliers, Alice et Basile, à des rangs **consécutifs** (côte à côte) ?',
      hints: [
        'Dès qu’un énoncé contient l’expression **« au moins un(e) »** (questions 3 et 4), pensez immédiatement à passer par l’**ensemble complémentaire** : $\\text{Card}(A) = \\text{Card}(\\Omega) - \\text{Card}(\\overline{A})$ !',
        'Pour la question 7, « soudez » Alice et Basile en un unique bloc inséparable : vous permutez alors $7$ objets (ce bloc et les $6$ autres athlètes), sans oublier qu’à l’intérieur du bloc, Alice peut être devant Basile ou derrière lui ($2$ ordres possibles) !'
      ],
      solution:
        '**Partie A — Dénombrement des codes du digicode**\n\n' +
        'Un code appartient au produit cartésien $\\{A, B\\} \\times \\{0, 1, \\dots, 9\\}^4$ : l’ordre compte.\n\n' +
        '1. **Nombre total de codes :** $2$ choix pour la lettre et $10^4$ choix pour le $4$-uplet de chiffres (avec répétitions autorisées). Par le principe multiplicatif :\n' +
        '$$\n' +
        'N_{\\text{total}} = 2 \\times 10^4 = 20\\,000.\n' +
        '$$\n\n' +
        '2. **Codes à $4$ chiffres tous distincts :** $2$ choix pour la lettre, puis un $4$-uplet d’éléments deux à deux distincts (arrangement) choisi parmi les $10$ chiffres :\n' +
        '$$\n' +
        'N_{\\text{distincts}} = 2 \\times 10 \\times 9 \\times 8 \\times 7 = 2 \\times 5\\,040 = 10\\,080.\n' +
        '$$\n\n' +
        '3. **Codes comportant au moins deux chiffres identiques :** c’est l’ensemble complémentaire des codes à $4$ chiffres tous distincts :\n' +
        '$$\n' +
        'N_{\\text{rép}} = N_{\\text{total}} - N_{\\text{distincts}} = 20\\,000 - 10\\,080 = 9\\,920.\n' +
        '$$\n\n' +
        '4. **Codes comportant au moins un chiffre $0$ :** le complémentaire est l’ensemble des codes ne contenant **aucun $0$**, soit $2$ choix de lettre et $9^4$ choix de chiffres dans $\\{1, \\dots, 9\\}$ :\n' +
        '$$\n' +
        'N_{\\text{sans } 0} = 2 \\times 9^4 = 2 \\times 6\\,561 = 13\\,122.\n' +
        '$$\n' +
        'Par différence :\n' +
        '$$\n' +
        'N_{\\text{au moins un } 0} = 20\\,000 - 13\\,122 = 6\\,878.\n' +
        '$$\n\n' +
        '**Partie B — Finale du $100\\,\\text{m}$**\n\n' +
        '5. **Classements complets :** un classement complet est une **permutation** d’un ensemble à $8$ éléments :\n' +
        '$$\n' +
        '8! = 8 \\times 7 \\times 6 \\times 5 \\times 4 \\times 3 \\times 2 \\times 1 = 40\\,320.\n' +
        '$$\n\n' +
        '6. **Podiums (Or, Argent, Bronze) :** l’ordre compte (Or $\\neq$ Argent $\\neq$ Bronze) et les répétitions sont impossibles ; c’est un $3$-uplet d’éléments distincts parmi $8$ :\n' +
        '$$\n' +
        '\\frac{8!}{(8 - 3)!} = 8 \\times 7 \\times 6 = 336.\n' +
        '$$\n\n' +
        '7. **Classements où Alice et Basile sont côte à côte :** considérons le binôme `{Alice, Basile}` comme un bloc unique. Il reste $6$ autres athlètes, soit **$7$ entités** à ordonner, ce qui donne $7! = 5\\,040$ dispositions possibles. Pour chacune de ces dispositions, il y a $2! = 2$ façons d’ordonner Alice et Basile à l’intérieur du bloc (Alice devant Basile, ou Basile devant Alice). Par le principe multiplicatif :\n' +
        '$$\n' +
        'N_{\\text{voisins}} = 7! \\times 2! = 5\\,040 \\times 2 = 10\\,080.\n' +
        '$$\n' +
        '*(Vérification intuitive : la proportion vaut $\\dfrac{7! \\times 2}{8!} = \\dfrac{2}{8} = \\dfrac{1}{4}$, soit exactement $25\\,\\%$ des classements.)*',
      agregNote:
        'Trois questions réflexes à vous poser avant d’écrire la moindre formule de dénombrement : **(1) L’ordre compte-t-il ? (2) Les répétitions sont-elles autorisées ? (3) Est-il plus simple de compter le complémentaire ?** Et en question 4, évitez le piège classique qui consiste à compter $2 \\times 4 \\times 10^3 = 8\\,000$ (« on choisit une place pour le $0$ puis $3$ chiffres quelconques ») : cette erreur compte plusieurs fois les codes contenant deux, trois ou quatre zéros !'
    },
    {
      id: 'ex-tle-1-4',
      level: 'tle-spe',
      chapterId: 'tle-1',
      title: 'Anagrammes avec lettres répétées et mains de poker (combinaisons)',
      difficulty: 2,
      duration: '22 min',
      tags: ['Combinaisons', 'Anagrammes', 'Poker', 'Classique Bac'],
      statement:
        '**Partie A — Dénombrement d’anagrammes**\n\n' +
        '1. Combien d’anagrammes distinctes (ayant un sens ou non) peut-on former avec les $10$ lettres du mot `LOGARITHME` ?\n\n' +
        '2. Combien d’anagrammes distinctes peut-on former avec les $11$ lettres du mot `STATISTIQUE` ? (Justifier rigoureusement à l’aide de coefficients binomiaux.)\n\n' +
        '**Partie B — Mains de poker (jeu standard de $52$ cartes)**\n\n' +
        'Un jeu de $52$ cartes est composé de $4$ couleurs (Cœur, Carreau, Trèfle, Pique) et de $13$ hauteurs (As, $2, 3, \\dots, 10$, Valet, Dame, Roi). Une **main** est un ensemble non ordonné de $5$ cartes tirées simultanément.\n\n' +
        '3. Calculer le nombre total de mains de $5$ cartes distinctes.\n\n' +
        '4. Dénombrer avec précision le nombre de mains contenant :\n' +
        '- a) un **carré** ($4$ cartes de même hauteur et $1$ cinquième carte quelconque) ;\n' +
        '- b) un **full** ($3$ cartes d’une hauteur et $2$ cartes d’une autre hauteur) ;\n' +
        '- c) exactement **une paire** ($2$ cartes d’une hauteur et $3$ autres cartes de hauteurs deux à deux distinctes et différentes de celle de la paire) ;\n' +
        '- d) une **double paire** ($2$ cartes d’une hauteur, $2$ cartes d’une seconde hauteur distincte, et $1$ cinquième carte d’une troisième hauteur).',
      hints: [
        'Pour `STATISTIQUE`, recensez d’abord les multiplicités de chaque lettre (`T` apparaît $3$ fois, `S` $2$ fois, `I` $2$ fois, et les $4$ autres lettres $1$ fois chacune), puis choisissez successivement les emplacements des `T` parmi les $11$ places, ceux des `S` parmi les $8$ places restantes, etc.',
        'Attention aux doubles comptages dans le poker ! Pour une **double paire** (4d), les deux hauteurs des paires jouent un rôle **symétrique** : on choisit une paire de hauteurs $\\binom{13}{2}$ (et NON $13 \\times 12$). En revanche, pour un **full** (4b), le brelan et la paire ont des rôles **asymétriques** : on choisit bien $13 \\times 12$ !'
      ],
      solution:
        '**Partie A — Anagrammes**\n\n' +
        '1. **Mot `LOGARITHME` :** il contient $10$ lettres toutes distinctes (`L, O, G, A, R, I, T, H, M, E`). Chaque anagramme est une permutation de ces $10$ lettres :\n' +
        '$$\n' +
        '10! = 3\\,628\\,800.\n' +
        '$$\n\n' +
        '2. **Mot `STATISTIQUE` :** il comporte $11$ lettres réparties ainsi : `T` ($\\times 3$), `S` ($\\times 2$), `I` ($\\times 2$), et $4$ lettres uniques (`A`, `Q`, `U`, `E`).\n' +
        'Pour construire une anagramme, il suffit de choisir successivement les emplacements dans les $11$ cases :\n' +
        '- $\\binom{11}{3}$ choix pour placer les $3$ lettres `T` ;\n' +
        '- $\\binom{8}{2}$ choix parmi les $8$ places restantes pour les $2$ lettres `S` ;\n' +
        '- $\\binom{6}{2}$ choix parmi les $6$ places restantes pour les $2$ lettres `I` ;\n' +
        '- $4!$ façons de permuter les $4$ lettres distinctes `A, Q, U, E` dans les $4$ dernières cases.\n\n' +
        'Par le principe multiplicatif :\n' +
        '$$\n' +
        'N = \\binom{11}{3} \\times \\binom{8}{2} \\times \\binom{6}{2} \\times 4! = \\frac{11!}{3!\\,2!\\,2!} = \\frac{39\\,916\\,800}{6 \\times 2 \\times 2} = \\frac{39\\,916\\,800}{24} = 1\\,663\\,200.\n' +
        '$$\n' +
        '*(Calcul direct via les binomiaux : $165 \\times 28 \\times 15 \\times 24 = 1\\,663\\,200$.)*\n\n' +
        '**Partie B — Mains de poker**\n\n' +
        '3. **Nombre total de mains de $5$ cartes :** l’ordre ne compte pas et il n’y a pas de remise :\n' +
        '$$\n' +
        '\\binom{52}{5} = \\frac{52 \\times 51 \\times 50 \\times 49 \\times 48}{5 \\times 4 \\times 3 \\times 2 \\times 1} = 2\\,598\\,960.\n' +
        '$$\n\n' +
        '4. **Dénombrement des combinaisons de poker :**\n\n' +
        '- **a) Carré :**\n' +
        '  - $13$ choix pour la hauteur du carré, et $\\binom{4}{4} = 1$ façon de prendre ses $4$ cartes ;\n' +
        '  - $52 - 4 = 48$ choix pour la cinquième carte.\n' +
        '  Total : **$13 \\times 1 \\times 48 = 624$** mains (soit environ $0{,}024\\,\\%$ des mains).\n\n' +
        '- **b) Full :** les rôles du brelan ($3$ cartes) et de la paire ($2$ cartes) sont distincts :\n' +
        '  - $13$ choix de hauteur pour le brelan, puis $\\binom{4}{3} = 4$ choix de couleurs ;\n' +
        '  - $12$ choix de hauteur restante pour la paire, puis $\\binom{4}{2} = 6$ choix de couleurs.\n' +
        '  Total : **$13 \\times 4 \\times 12 \\times 6 = 3\\,744$** mains (soit environ $0{,}144\\,\\%$).\n\n' +
        '- **c) Exactement une paire :**\n' +
        '  - $13$ choix pour la hauteur de la paire, puis $\\binom{4}{2} = 6$ choix pour ses $2$ cartes ;\n' +
        '  - **Attention au piège :** on choisit simultanément (sans ordre !) les $3$ autres hauteurs parmi les $12$ restantes, soit $\\binom{12}{3} = 220$ choix ;\n' +
        '  - pour chacune de ces $3$ hauteurs, on choisit $1$ couleur parmi $4$, soit $4^3 = 64$ choix.\n' +
        '  Total : **$13 \\times 6 \\times 220 \\times 64 = 1\\,098\\,240$** mains (soit environ $42{,}26\\,\\%$).\n\n' +
        '- **d) Double paire :**\n' +
        '  - les deux paires jouent un rôle symétrique, donc on choisit l’ensemble non ordonné de leurs $2$ hauteurs parmi $13$, soit $\\binom{13}{2} = 78$ choix ;\n' +
        '  - pour chacune des deux hauteurs, $\\binom{4}{2} = 6$ choix de couleurs, soit $6^2 = 36$ ;\n' +
        '  - enfin, pour la cinquième carte, $11$ hauteurs restantes et $4$ couleurs, soit $11 \\times 4 = 44$ choix.\n' +
        '  Total : **$78 \\times 36 \\times 44 = 123\\,552$** mains (soit environ $4{,}75\\,\\%$).',
      agregNote:
        'Au poker comme dans tout problème de dénombrement, le danger numéro 1 est le **sur-comptage par ordre parasite** : si pour la double paire vous écrivez $13 \\times \\binom{4}{2} \\times 12 \\times \\binom{4}{2} \\times 44$, vous distinguez artificiellement « Paire de Rois puis Paire de $7$ » de « Paire de $7$ puis Paire de Rois », ce qui multiplie le résultat exact par $2$ ! La règle d’or : dès que deux groupes ont le **même effectif**, choisissez leurs étiquettes avec une combinaison $\\binom{\\cdot}{\\cdot}$.'
    },
    {
      id: 'ex-tle-1-5',
      level: 'tle-spe',
      chapterId: 'tle-1',
      title: 'Triangle de Pascal, somme alternée $\\sum_{k=0}^n (-1)^k \\binom{n}{k} = 0$ et sous-ensembles de cardinal pair',
      difficulty: 3,
      duration: '22 min',
      tags: ['Triangle de Pascal', 'Coefficients binomiaux', 'Démonstration', 'Combinatoire'],
      statement:
        'Soit $n$ un entier naturel non nul ($n \\ge 1$).\n\n' +
        '1. Rappeler et démontrer **algébriquement** (à l’aide des factorielles) la relation de Pascal : pour tout entier $k$ tel que $1 \\le k \\le n - 1$,\n' +
        '$$\n' +
        '\\binom{n}{k} = \\binom{n - 1}{k - 1} + \\binom{n - 1}{k}.\n' +
        '$$\n\n' +
        '2. **Somme alternée par la relation de Pascal (télescopage) :**\n' +
        'Sans utiliser la formule du binôme de Newton, en remplaçant $\\binom{n}{k}$ grâce à la relation de Pascal pour $1 \\le k \\le n - 1$ (et en traitant à part $k = 0$ et $k = n$), démontrer que pour tout entier $n \\ge 1$ :\n' +
        '$$\n' +
        '\\sum_{k=0}^{n} (-1)^k \\binom{n}{k} = 0.\n' +
        '$$\n' +
        '*(Que vaut cette somme pour $n = 0$ ?)*\n\n' +
        '3. **Application aux sous-ensembles de cardinal pair et impair :**\n' +
        'Soit $E$ un ensemble fini de cardinal $n \\ge 1$. On note $P_n$ le nombre de parties de $E$ de cardinal **pair** et $I_n$ le nombre de parties de $E$ de cardinal **impair**.\n' +
        'En combinant l’identité classique $\\sum_{k=0}^{n} \\binom{n}{k} = 2^n$ et le résultat de la question 2, démontrer que :\n' +
        '$$\n' +
        'P_n = I_n = 2^{n-1}.\n' +
        '$$\n\n' +
        '4. **Preuve bijective (Esprit Majorant) :** Retrouver directement $P_n = I_n = 2^{n-1}$ sans aucun calcul en fixant un élément particulier $a \\in E$ et en associant à toute partie $A \\subset E$ une partie $f(A)$ de parité opposée.',
      hints: [
        'Pour la question 2, écrivez $\\sum_{k=0}^{n} (-1)^k \\binom{n}{k} = \\binom{n-1}{0} + \\sum_{k=1}^{n-1} (-1)^k \\binom{n-1}{k-1} + \\sum_{k=1}^{n-1} (-1)^k \\binom{n-1}{k} + (-1)^n \\binom{n-1}{n-1}$, puis effectuez le changement d’indice $j = k - 1$ dans la première somme !',
        'Pour la question 4, considérez l’application $f$ qui **ajoute** $a$ à $A$ si $a \\notin A$ (soit $A \\cup \\{a\\}$) et **retire** $a$ de $A$ si $a \\in A$ (soit $A \\setminus \\{a\\}$) : que vaut $f(f(A))$ et comment change le cardinal de $A$ ?'
      ],
      solution:
        '**1. Démonstration algébrique de la relation de Pascal**\n\n' +
        'Pour $1 \\le k \\le n - 1$, mettons au même dénominateur $k!\\,(n - k)!$ en utilisant $k! = k \\cdot (k - 1)!$ et $(n - k)! = (n - k) \\cdot (n - 1 - k)!$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\binom{n - 1}{k - 1} + \\binom{n - 1}{k} &= \\frac{(n - 1)!}{(k - 1)!\\,(n - k)!} + \\frac{(n - 1)!}{k!\\,(n - 1 - k)!} \\\\\n' +
        '&= \\frac{(n - 1)! \\cdot k}{k!\\,(n - k)!} + \\frac{(n - 1)! \\cdot (n - k)}{k!\\,(n - k)!} \\\\\n' +
        '&= \\frac{(n - 1)! \\cdot \\big(k + (n - k)\\big)}{k!\\,(n - k)!} = \\frac{n \\cdot (n - 1)!}{k!\\,(n - k)!} = \\frac{n!}{k!\\,(n - k)!} = \\binom{n}{k}.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '**2. Démonstration de $\\sum_{k=0}^{n} (-1)^k \\binom{n}{k} = 0$ pour $n \\ge 1$**\n\n' +
        '- **Cas $n = 1$ :** $\\sum_{k=0}^{1} (-1)^k \\binom{1}{k} = \\binom{1}{0} - \\binom{1}{1} = 1 - 1 = 0$.\n' +
        '- **Cas $n \\ge 2$ :** isolons les termes $k = 0$ (égal à $1 = \\binom{n-1}{0}$) et $k = n$ (égal à $(-1)^n = (-1)^n \\binom{n-1}{n-1}$), puis appliquons la relation de Pascal pour $1 \\le k \\le n - 1$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\sum_{k=0}^{n} (-1)^k \\binom{n}{k} &= \\binom{n - 1}{0} + \\sum_{k=1}^{n-1} (-1)^k \\left[\\binom{n - 1}{k - 1} + \\binom{n - 1}{k}\\right] + (-1)^n \\binom{n - 1}{n - 1} \\\\\n' +
        '&= \\left(\\sum_{k=1}^{n-1} (-1)^k \\binom{n - 1}{k - 1} + (-1)^n \\binom{n - 1}{n - 1}\\right) + \\left(\\binom{n - 1}{0} + \\sum_{k=1}^{n-1} (-1)^k \\binom{n - 1}{k}\\right).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Posons $j = k - 1$ (donc $k = j + 1$) dans la première parenthèse ; lorsque $k$ va de $1$ à $n$, $j$ va de $0$ à $n - 1$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\sum_{k=0}^{n} (-1)^k \\binom{n}{k} &= \\sum_{j=0}^{n-1} (-1)^{j+1} \\binom{n - 1}{j} + \\sum_{k=0}^{n-1} (-1)^k \\binom{n - 1}{k} \\\\\n' +
        '&= -\\sum_{j=0}^{n-1} (-1)^j \\binom{n - 1}{j} + \\sum_{k=0}^{n-1} (-1)^k \\binom{n - 1}{k} = 0.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '*(Remarque pour $n = 0$ : la somme se réduit à $(-1)^0 \\binom{0}{0} = 1 \\neq 0$ ! L’hypothèse $n \\ge 1$ est donc indispensable.)*\n\n' +
        '**3. Nombre de parties de cardinal pair et impair**\n\n' +
        'Pour chaque $k \\in \\{0, \\dots, n\\}$, $\\binom{n}{k}$ compte les parties de $E$ de cardinal $k$. En séparant les indices pairs (où $(-1)^k = +1$) et impairs (où $(-1)^k = -1$) :\n' +
        '- $\\sum_{k=0}^{n} \\binom{n}{k} = P_n + I_n = 2^n$ ;\n' +
        '- $\\sum_{k=0}^{n} (-1)^k \\binom{n}{k} = P_n - I_n = 0$.\n\n' +
        'En additionnant puis en soustrayant ces deux équations :\n' +
        '$$\n' +
        '2P_n = 2^n \\implies P_n = 2^{n-1}, \\qquad \\text{et} \\qquad I_n = P_n = 2^{n-1}.\n' +
        '$$\n' +
        'Un ensemble non vide à $n$ éléments possède donc exactement autant de parties de cardinal pair que de parties de cardinal impair, soit **$2^{n-1}$** de chaque sorte.\n\n' +
        '**4. Démonstration bijective directe**\n\n' +
        'Puisque $n \\ge 1$, l’ensemble $E$ est non vide : fixons un élément $a \\in E$. Définissons l’application $f : \\mathcal{P}(E) \\to \\mathcal{P}(E)$ par :\n' +
        '$$\n' +
        'f(A) = \\begin{cases} A \\cup \\{a\\} & \\text{si } a \\notin A, \\\\ A \\setminus \\{a\\} & \\text{si } a \\in A. \\end{cases}\n' +
        '$$\n' +
        '- D’une part, $\\text{Card}\\big(f(A)\\big) = \\text{Card}(A) \\pm 1$, donc $f$ change systématiquement la parité du cardinal : elle envoie toute partie de cardinal pair sur une partie de cardinal impair, et réciproquement.\n' +
        '- D’autre part, $f\\big(f(A)\\big) = A$ pour toute partie $A \\subset E$ ($f$ est une **involution**, donc une bijection !).\n' +
        'Ainsi $f$ induit une bijection entre les parties de cardinal pair et les parties de cardinal impair, d’où $P_n = I_n$. Comme $P_n + I_n = 2^n$, on obtient immédiatement **$P_n = I_n = 2^{n-1}$** !',
      agregNote:
        'Si l’on dispose de la formule du binôme de Newton $(x + y)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^k y^{n-k}$, la question 2 s’obtient en une ligne en posant $x = -1$ et $y = 1$ : $0 = (1 - 1)^n = \\sum_{k=0}^{n} (-1)^k \\binom{n}{k}$ ! Mais la preuve par relation de Pascal et la preuve bijective $A \\mapsto A \\triangle \\{a\\}$ sont deux classiques incontournables des oraux de CPGE.'
    },
    {
      id: 'ex-tle-1-6',
      level: 'tle-spe',
      chapterId: 'tle-1',
      title: 'Formule de la crosse de hockey $\\sum_{k=p}^n \\binom{k}{p} = \\binom{n+1}{p+1}$ et dérangements (Défi Majorant)',
      difficulty: 4,
      duration: '30 min',
      tags: ['Crosse de hockey', 'Dérangements', 'Récurrence', 'Défi Majorant'],
      statement:
        '**Partie A — Formule de la crosse de hockey (itération de Pascal)**\n\n' +
        'Soit $p \\in \\mathbb{N}$ fixé. On souhaite démontrer que pour tout entier $n \\ge p$ :\n' +
        '$$\n' +
        '\\sum_{k=p}^{n} \\binom{k}{p} = \\binom{n + 1}{p + 1}.\n' +
        '$$\n' +
        '1. Démontrer cette identité par **récurrence** sur $n \\ge p$ en utilisant la relation de Pascal.\n\n' +
        '2. En donner une **démonstration combinatoire** directe en partitionnant l’ensemble des parties à $p + 1$ éléments de $\\{1, 2, \\dots, n + 1\\}$ selon la valeur $m = k + 1$ de leur **plus grand élément**.\n\n' +
        '3. **Application spectaculaire :** Vérifier que pour tout entier $k \\ge 2$, $k^2 = 2\\binom{k}{2} + \\binom{k}{1}$ (encore valable pour $k = 1$ avec la convention $\\binom{1}{2} = 0$). En déduire, grâce à la formule de la crosse de hockey, la valeur exacte de la somme des carrés :\n' +
        '$$\n' +
        '\\sum_{k=1}^{n} k^2 = \\frac{n(n + 1)(2n + 1)}{6}.\n' +
        '$$\n\n' +
        '**Partie B — Problème des chapeaux (Dérangements de $4$ éléments)**\n\n' +
        'Quatre mathématiciens déposent leurs manteaux au vestiaire et chacun en reprend un au hasard (ce qui correspond à une permutation de $\\{1, 2, 3, 4\\}$). On appelle **dérangement** toute permutation **sans point fixe** (aucun mathématicien ne récupère son propre manteau). On note $D_n$ le nombre de dérangements d’un ensemble à $n$ éléments.\n\n' +
        '4. Justifier rapidement que $D_1 = 0$, $D_2 = 1$ et $D_3 = 2$.\n\n' +
        '5. En classant les $4! = 24$ permutations de $\\{1, 2, 3, 4\\}$ selon leur nombre exact $r \\in \\{0, 1, 2, 3, 4\\}$ de points fixes, démontrer que $D_4 = 9$, puis calculer la probabilité qu’aucun des quatre mathématiciens ne reparte avec son manteau.',
      hints: [
        'Pour la question 2, si une partie $A \\subset \\{1, \\dots, n + 1\\}$ à $p + 1$ éléments a pour maximum l’entier $k + 1$ (où $p \\le k \\le n$), combien reste-t-il d’éléments à choisir dans $\\{1, 2, \\dots, k\\}$ pour compléter $A$ ?',
        'Pour la question 5, pour fabriquer une permutation de $\\{1, 2, 3, 4\\}$ ayant exactement $r$ points fixes, on choisit d’abord les $r$ éléments fixes ($\\binom{4}{r}$ choix), puis on réalise un **dérangement** des $4 - r$ éléments restants ($D_{4-r}$ choix) !'
      ],
      solution:
        '**Partie A — Formule de la crosse de hockey**\n\n' +
        '1. **Démonstration par récurrence sur $n \\ge p$ :**\n' +
        'Notons $\\mathcal{P}(n)$ la propriété : « $\\sum_{k=p}^{n} \\binom{k}{p} = \\binom{n + 1}{p + 1}$ ».\n' +
        '- *Initialisation ($n = p$) :* le membre de gauche vaut $\\binom{p}{p} = 1$, et le membre de droite vaut $\\binom{p + 1}{p + 1} = 1$. Donc $\\mathcal{P}(p)$ est vraie.\n' +
        '- *Hérédité :* supposons $\\mathcal{P}(n)$ vraie pour un entier $n \\ge p$. Calculons la somme jusqu’au rang $n + 1$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\sum_{k=p}^{n+1} \\binom{k}{p} &= \\left(\\sum_{k=p}^{n} \\binom{k}{p}\\right) + \\binom{n + 1}{p} \\\\\n' +
        '&= \\binom{n + 1}{p + 1} + \\binom{n + 1}{p} \\qquad (\\text{par hypothèse de récurrence}) \\\\\n' +
        '&= \\binom{n + 2}{p + 1} \\qquad (\\text{d’après la relation de Pascal}).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Donc $\\mathcal{P}(n + 1)$ est vraie.\n' +
        '- *Conclusion :* par le principe de récurrence, la formule est vraie pour tout entier $n \\ge p$.\n\n' +
        '2. **Preuve combinatoire :**\n' +
        'Soit $E = \\{1, 2, \\dots, n + 1\\}$. Le nombre total de parties de $E$ à $p + 1$ éléments vaut $\\binom{n + 1}{p + 1}$.\n' +
        'D’autre part, toute partie $A \\subset E$ à $p + 1$ éléments possède un plus grand élément unique $m = \\max(A)$. Comme $A$ contient $p$ éléments strictement inférieurs à $m$ dans $\\{1, \\dots, m - 1\\}$, on a nécessairement $p + 1 \\le m \\le n + 1$. En posant $k = m - 1$ (donc $p \\le k \\le n$) :\n' +
        '- une fois $m = k + 1$ fixé comme maximum de $A$, former $A$ revient à choisir ses $p$ autres éléments dans $\\{1, 2, \\dots, k\\}$, ce qui offre exactement $\\binom{k}{p}$ possibilités.\n' +
        'Les ensembles de parties correspondant aux différentes valeurs de $k \\in \\{p, \\dots, n\\}$ formant une partition, le principe additif donne immédiatement :\n' +
        '$$\n' +
        '\\binom{n + 1}{p + 1} = \\sum_{k=p}^{n} \\binom{k}{p}.\n' +
        '$$\n\n' +
        '3. **Application à la somme des carrés :**\n' +
        'Pour tout $k \\ge 2$ :\n' +
        '$$\n' +
        '2\\binom{k}{2} + \\binom{k}{1} = 2 \\cdot \\frac{k(k - 1)}{2} + k = k(k - 1) + k = k^2 - k + k = k^2.\n' +
        '$$\n' +
        'Pour $k = 1$, $2 \\times 0 + 1 = 1 = 1^2$. En sommant de $k = 1$ à $n$ et en appliquant la formule de la crosse de hockey (pour $p = 2$ et $p = 1$) :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\sum_{k=1}^{n} k^2 &= 2\\sum_{k=2}^{n} \\binom{k}{2} + \\sum_{k=1}^{n} \\binom{k}{1} = 2\\binom{n + 1}{3} + \\binom{n + 1}{2} \\\\\n' +
        '&= 2 \\cdot \\frac{(n + 1)n(n - 1)}{6} + \\frac{(n + 1)n}{2} \\\\\n' +
        '&= \\frac{n(n + 1)}{6}\\big[2(n - 1) + 3\\big] = \\frac{n(n + 1)(2n + 1)}{6}.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '*(Formule encore vraie pour $n = 1$ : $\\frac{1 \\times 2 \\times 3}{6} = 1$.)*\n\n' +
        '**Partie B — Dérangements de $4$ éléments**\n\n' +
        '4. **Premières valeurs de $D_n$ :**\n' +
        '- Pour $n = 1$ : l’unique permutation de $\\{1\\}$ fixe $1$, donc **$D_1 = 0$**.\n' +
        '- Pour $n = 2$ : parmi les $2! = 2$ permutations de $\\{1, 2\\}$, seul l’échange $(2, 1)$ n’a aucun point fixe, donc **$D_2 = 1$**.\n' +
        '- Pour $n = 3$ : parmi les $3! = 6$ permutations de $\\{1, 2, 3\\}$, seules les deux permutations circulaires $(2, 3, 1)$ et $(3, 1, 2)$ sont sans point fixe, donc **$D_3 = 2$**.\n\n' +
        '5. **Calcul de $D_4$ par partition selon le nombre $r$ de points fixes :**\n' +
        'Le nombre de permutations de $\\{1, 2, 3, 4\\}$ ayant exactement $r$ points fixes est $\\binom{4}{r} D_{4 - r}$ (avec la convention $D_0 = 1$ : unique permutation de l’ensemble vide) :\n' +
        '- $r = 4$ points fixes (l’identité) : $\\binom{4}{4} \\times 1 = 1$ ;\n' +
        '- $r = 3$ points fixes : $\\binom{4}{3} D_1 = 4 \\times 0 = 0$ (si $3$ mathématiciens ont leur manteau, le 4e aussi !) ;\n' +
        '- $r = 2$ points fixes : $\\binom{4}{2} D_2 = 6 \\times 1 = 6$ ;\n' +
        '- $r = 1$ point fixe : $\\binom{4}{1} D_3 = 4 \\times 2 = 8$ ;\n' +
        '- $r = 0$ point fixe : $D_4$.\n\n' +
        'Puisque la somme de ces cinq effectifs vaut $4! = 24$ :\n' +
        '$$\n' +
        'D_4 + 8 + 6 + 0 + 1 = 24 \\iff D_4 = 24 - 15 = 9.\n' +
        '$$\n' +
        'La probabilité qu’aucun des quatre mathématiciens ne retrouve son propre manteau est donc :\n' +
        '$$\n' +
        'P = \\frac{D_4}{4!} = \\frac{9}{24} = \\frac{3}{8} = 0{,}375.\n' +
        '$$',
      agregNote:
        'Dans le triangle de Pascal, les coefficients sommés dans $\\sum_{k=p}^{n} \\binom{k}{p}$ forment une colonne qui descend jusqu’à la ligne $n$, puis le résultat $\\binom{n+1}{p+1}$ bifurque d’un cran en diagonale en bas à droite — dessinant exactement une **crosse de hockey** ! Quant aux dérangements, la formule générale par inclusion-exclusion donne $D_n = n!\\sum_{k=0}^{n} \\frac{(-1)^k}{k!}$, si bien que la probabilité $D_n / n!$ converge extrêmement vite vers $\\frac{1}{\\mathrm{e}} \\approx 0{,}3679$ (et vaut déjà $0{,}375$ dès $n = 4$ !).'
    },

    // -------------------------------------------------------------------------
    // tle-2 : Suites numériques : récurrence, limites et convergence (4 exercices : ex-tle-2-3 à ex-tle-2-6)
    // -------------------------------------------------------------------------
    {
      id: 'ex-tle-2-3',
      level: 'tle-spe',
      chapterId: 'tle-2',
      title: 'Raisonnement par récurrence : inégalité de Bernoulli et divisibilité',
      difficulty: 1,
      duration: '18 min',
      tags: ['Récurrence', 'Inégalité de Bernoulli', 'Divisibilité', 'Socle'],
      statement:
        'Les trois questions de cet exercice sont indépendantes.\n\n' +
        '1. **Inégalité de Bernoulli (Démonstration exigible au Bac) :**\n' +
        'Soit $a$ un réel strictement positif ($a > 0$).\n' +
        'a) Démontrer par récurrence que, pour tout entier naturel $n \\in \\mathbb{N}$ :\n' +
        '$$\n' +
        '(1 + a)^n \\ge 1 + na.\n' +
        '$$\n' +
        'b) En déduire que pour tout réel $q > 1$, $\\displaystyle\\lim_{n \\to +\\infty} q^n = +\\infty$.\n\n' +
        '2. **Divisibilité par récurrence :**\n' +
        'Démontrer par récurrence que, pour tout entier naturel $n \\in \\mathbb{N}$, l’entier $4^n - 1$ est un multiple de $3$ (c’est-à-dire qu’il existe un entier naturel $k_n$ tel que $4^n - 1 = 3k_n$).\n\n' +
        '3. **Piège logique : l’initialisation est-elle facultative ?**\n' +
        'On considère la propriété $\\mathcal{Q}(n)$ : « $4^n + 1$ est un multiple de $3$ ».\n' +
        'a) Démontrer que la propriété $\\mathcal{Q}(n)$ est **héréditaire** (si $\\mathcal{Q}(n)$ est vraie au rang $n$, alors $\\mathcal{Q}(n + 1)$ est vraie).\n' +
        'b) Pourtant, $\\mathcal{Q}(n)$ est-elle vraie pour tout $n \\in \\mathbb{N}$ ? Existe-t-il même un seul entier $n \\in \\mathbb{N}$ tel que $\\mathcal{Q}(n)$ soit vraie ? Conclure sur le rôle indispensable de l’initialisation.',
      hints: [
        'Pour l’hérédité de l’inégalité de Bernoulli, multipliez l’hypothèse de récurrence $(1 + a)^n \\ge 1 + na$ par $1 + a$ (en justifiant impérativement que $1 + a > 0$ pour conserver le sens de l’inégalité !), puis développez $(1 + na)(1 + a)$ et observez le signe du terme $na^2$.',
        'Pour la question 2 (et 3a), isolez $4^n$ dans l’hypothèse de récurrence ($4^n = 3k_n + 1$), puis remplacez-le dans $4^{n+1} - 1 = 4 \\times 4^n - 1$ !'
      ],
      solution:
        '**1. Inégalité de Bernoulli et limite de $q^n$ pour $q > 1$**\n\n' +
        'a) Soit $a > 0$ fixé. Pour tout $n \\in \\mathbb{N}$, notons $\\mathcal{P}(n)$ la propriété : « $(1 + a)^n \\ge 1 + na$ ».\n' +
        '- **Initialisation ($n = 0$) :** $(1 + a)^0 = 1$ et $1 + 0 \\times a = 1$. Comme $1 \\ge 1$, $\\mathcal{P}(0)$ est vraie.\n' +
        '- **Hérédité :** supposons $\\mathcal{P}(n)$ vraie pour un certain entier $n \\in \\mathbb{N}$, c’est-à-dire $(1 + a)^n \\ge 1 + na$.\n' +
        '  Puisque $a > 0$, on a $1 + a > 0$. Multiplions les deux membres de l’inégalité par le réel strictement positif $1 + a$ :\n' +
        '$$\n' +
        '(1 + a)^{n+1} = (1 + a)^n (1 + a) \\ge (1 + na)(1 + a) = 1 + a + na + na^2 = 1 + (n + 1)a + na^2.\n' +
        '$$\n' +
        '  Or $n \\ge 0$ et $a^2 > 0$, donc $na^2 \\ge 0$, d’où $1 + (n + 1)a + na^2 \\ge 1 + (n + 1)a$. Par transitivité :\n' +
        '$$\n' +
        '(1 + a)^{n+1} \\ge 1 + (n + 1)a,\n' +
        '$$\n' +
        '  ce qui prouve $\\mathcal{P}(n + 1)$.\n' +
        '- **Conclusion :** par le principe de récurrence, pour tout $n \\in \\mathbb{N}$, $(1 + a)^n \\ge 1 + na$.\n\n' +
        'b) Soit $q > 1$. Posons $a = q - 1 > 0$, de sorte que $q = 1 + a$. D’après la question 1a, pour tout $n \\in \\mathbb{N}$ :\n' +
        '$$\n' +
        'q^n = (1 + a)^n \\ge 1 + na.\n' +
        '$$\n' +
        'Or $a > 0$, donc $\\lim_{n \\to +\\infty} (1 + na) = +\\infty$. Par le **théorème de comparaison**, on conclut **$\\lim_{n \\to +\\infty} q^n = +\\infty$**.\n\n' +
        '**2. Divisibilité de $4^n - 1$ par $3$**\n\n' +
        'Pour tout $n \\in \\mathbb{N}$, notons $\\mathcal{R}(n)$ la propriété : « il existe $k_n \\in \\mathbb{N}$ tel que $4^n - 1 = 3k_n$ ».\n' +
        '- **Initialisation ($n = 0$) :** $4^0 - 1 = 1 - 1 = 0 = 3 \\times 0$, avec $k_0 = 0 \\in \\mathbb{N}$. Donc $\\mathcal{R}(0)$ est vraie.\n' +
        '- **Hérédité :** supposons $\\mathcal{R}(n)$ vraie pour un certain $n \\in \\mathbb{N}$ : il existe $k_n \\in \\mathbb{N}$ tel que $4^n - 1 = 3k_n$, soit $4^n = 3k_n + 1$. Calculons $4^{n+1} - 1$ :\n' +
        '$$\n' +
        '4^{n+1} - 1 = 4 \\times 4^n - 1 = 4(3k_n + 1) - 1 = 12k_n + 4 - 1 = 12k_n + 3 = 3(4k_n + 1).\n' +
        '$$\n' +
        '  En posant $k_{n+1} = 4k_n + 1 \\in \\mathbb{N}$, on obtient bien $4^{n+1} - 1 = 3k_{n+1}$, donc $\\mathcal{R}(n + 1)$ est vraie.\n' +
        '- **Conclusion :** par récurrence, pour tout $n \\in \\mathbb{N}$, $4^n - 1$ est divisible par $3$.\n\n' +
        '**3. Rôle crucial de l’initialisation**\n\n' +
        'a) Supposons $\\mathcal{Q}(n)$ vraie pour un entier $n \\in \\mathbb{N}$ : il existe $m \\in \\mathbb{N}$ tel que $4^n + 1 = 3m$, soit $4^n = 3m - 1$. Alors :\n' +
        '$$\n' +
        '4^{n+1} + 1 = 4 \\times 4^n + 1 = 4(3m - 1) + 1 = 12m - 3 = 3(4m - 1),\n' +
        '$$\n' +
        'qui est bien un multiple de $3$ ! La propriété $\\mathcal{Q}(n)$ est donc **parfaitement héréditaire**.\n\n' +
        'b) Pourtant, pour $n = 0$, $4^0 + 1 = 2$ n’est pas multiple de $3$. Mieux encore : d’après la question 2, pour **tout** $n \\in \\mathbb{N}$, il existe $k_n \\in \\mathbb{N}$ tel que $4^n - 1 = 3k_n$, d’où :\n' +
        '$$\n' +
        '4^n + 1 = (4^n - 1) + 2 = 3k_n + 2.\n' +
        '$$\n' +
        'Le reste de la division euclidienne de $4^n + 1$ par $3$ vaut toujours $2$ : $\\mathcal{Q}(n)$ est **fausse pour absolument tout entier naturel $n$** !\n\n' +
        '*Conclusion :* une hérédité sans initialisation ne démontre strictement rien (c’est une file infinie de dominos dont personne ne pousse jamais le premier domino !).',
      agregNote:
        'Au Baccalauréat, une récurrence rédigée à 20/20 comporte impérativement **quatre piliers** : (1) énoncé explicite de la propriété $\\mathcal{P}(n)$ (qui ne doit jamais contenir « pour tout $n$ » à l’intérieur !) ; (2) initialisation vérifiée par un calcul séparé des deux membres ; (3) hérédité commençant par « Soit $n \\in \\mathbb{N}$ fixé tel que $\\mathcal{P}(n)$ soit vraie » ; (4) conclusion citant le principe de récurrence.'
    },
    {
      id: 'ex-tle-2-4',
      level: 'tle-spe',
      chapterId: 'tle-2',
      title: 'Théorème des gendarmes et théorèmes de comparaison : termes oscillants $(-1)^n$ et $\\sin(n)$',
      difficulty: 2,
      duration: '18 min',
      tags: ['Théorème des gendarmes', 'Comparaison', 'Limites de suites', 'Classique Bac'],
      statement:
        'Déterminer rigoureusement la limite lorsque $n \\to +\\infty$ de chacune des quatre suites suivantes (en justifiant précisément chaque encadrement, chaque minoration et chaque levée d’indétermination) :\n\n' +
        '1. $u_n = \\dfrac{3n + (-1)^n}{2n + 5}$ pour tout $n \\in \\mathbb{N}$.\n\n' +
        '2. $v_n = \\dfrac{\\sin(n^2) + 2\\cos(n)}{\\sqrt{n}}$ pour tout $n \\ge 1$.\n\n' +
        '3. $w_n = 2n^2 - 5n\\cos(n) + 1$ pour tout $n \\in \\mathbb{N}$.\n\n' +
        '4. $t_n = \\dfrac{3^n + (-2)^n}{3^n - 2^n}$ pour tout $n \\ge 1$.',
      hints: [
        'Les suites $(-1)^n$, $\\sin(n^2)$ et $\\cos(n)$ **n’ont pas de limite** en $+\\infty$ : il est formellement interdit d’écrire $\\lim (-1)^n$ ou $\\lim \\cos(n)$ ! Utilisez systématiquement leurs bornes ($-1 \\le \\dots \\le 1$) pour encadrer ou minorer la suite.',
        'Pour la question 4, mettez en facteur le terme géométrique de plus grande base en valeur absolue ($3^n$) au numérateur et au dénominateur : il apparaît des puissances $q^n$ avec $|q| < 1$ qui convergent toutes vers $0$ !'
      ],
      solution:
        '**1. Limite de $u_n = \\dfrac{3n + (-1)^n}{2n + 5}$**\n\n' +
        'Pour tout $n \\in \\mathbb{N}$, $-1 \\le (-1)^n \\le 1$, donc en ajoutant $3n$ puis en divisant par $2n + 5 > 0$ :\n' +
        '$$\n' +
        '\\frac{3n - 1}{2n + 5} \\le u_n \\le \\frac{3n + 1}{2n + 5}.\n' +
        '$$\n' +
        'Factorisons par $n$ (pour $n \\ge 1$) dans les deux suites encadrantes :\n' +
        '$$\n' +
        '\\frac{3n - 1}{2n + 5} = \\frac{n\\left(3 - \\frac{1}{n}\\right)}{n\\left(2 + \\frac{5}{n}\\right)} = \\frac{3 - \\frac{1}{n}}{2 + \\frac{5}{n}} \\xrightarrow[n \\to +\\infty]{} \\frac{3}{2},\n' +
        '$$\n' +
        '$$\n' +
        '\\frac{3n + 1}{2n + 5} = \\frac{3 + \\frac{1}{n}}{2 + \\frac{5}{n}} \\xrightarrow[n \\to +\\infty]{} \\frac{3}{2}.\n' +
        '$$\n' +
        'Les deux suites encadrantes convergent vers la même limite $\\dfrac{3}{2}$ : d’après le **théorème des gendarmes**, la suite $(u_n)$ converge et **$\\displaystyle\\lim_{n \\to +\\infty} u_n = \\dfrac{3}{2}$**.\n\n' +
        '**2. Limite de $v_n = \\dfrac{\\sin(n^2) + 2\\cos(n)}{\\sqrt{n}}$**\n\n' +
        'Pour tout $n \\ge 1$, on a $-1 \\le \\sin(n^2) \\le 1$ et $-2 \\le 2\\cos(n) \\le 2$. Par addition membre à membre :\n' +
        '$$\n' +
        '-3 \\le \\sin(n^2) + 2\\cos(n) \\le 3.\n' +
        '$$\n' +
        'En divisant par $\\sqrt{n} > 0$, il vient pour tout $n \\ge 1$ :\n' +
        '$$\n' +
        '-\\frac{3}{\\sqrt{n}} \\le v_n \\le \\frac{3}{\\sqrt{n}}.\n' +
        '$$\n' +
        'Or $\\lim_{n \\to +\\infty} \\sqrt{n} = +\\infty$, donc $\\lim_{n \\to +\\infty} \\left(-\\dfrac{3}{\\sqrt{n}}\\right) = \\lim_{n \\to +\\infty} \\dfrac{3}{\\sqrt{n}} = 0$.\n' +
        'D’après le **théorème des gendarmes**, **$\\displaystyle\\lim_{n \\to +\\infty} v_n = 0$**.\n\n' +
        '**3. Limite de $w_n = 2n^2 - 5n\\cos(n) + 1$**\n\n' +
        'Pour tout $n \\in \\mathbb{N}$, $\\cos(n) \\le 1$. Comme $-5n \\le 0$, on multiplie par $-5n$ en inversant le sens de l’inégalité : $-5n\\cos(n) \\ge -5n$. Par conséquent, pour tout $n \\in \\mathbb{N}$ :\n' +
        '$$\n' +
        'w_n \\ge 2n^2 - 5n + 1.\n' +
        '$$\n' +
        'Or, pour tout $n \\ge 1$, $2n^2 - 5n + 1 = n^2\\left(2 - \\dfrac{5}{n} + \\dfrac{1}{n^2}\\right)$. Comme $\\lim_{n \\to +\\infty} n^2 = +\\infty$ et $\\lim_{n \\to +\\infty} \\left(2 - \\dfrac{5}{n} + \\dfrac{1}{n^2}\\right) = 2 > 0$, on a par produit $\\lim_{n \\to +\\infty} (2n^2 - 5n + 1) = +\\infty$.\n' +
        'D’après le **théorème de comparaison** (minoration par une suite tendant vers $+\\infty$), on conclut **$\\displaystyle\\lim_{n \\to +\\infty} w_n = +\\infty$**.\n\n' +
        '**4. Limite de $t_n = \\dfrac{3^n + (-2)^n}{3^n - 2^n}$**\n\n' +
        'Pour tout $n \\ge 1$, $3^n > 2^n$, donc le dénominateur $3^n - 2^n$ est strictement positif et $t_n$ est bien définie.\n' +
        'Factorisons numérateur et dénominateur par le terme dominant $3^n > 0$ :\n' +
        '$$\n' +
        't_n = \\frac{3^n\\left(1 + \\left(-\\dfrac{2}{3}\\right)^n\\right)}{3^n\\left(1 - \\left(\\dfrac{2}{3}\\right)^n\\right)} = \\frac{1 + \\left(-\\dfrac{2}{3}\\right)^n}{1 - \\left(\\dfrac{2}{3}\\right)^n}.\n' +
        '$$\n' +
        'Comme $-1 < -\\dfrac{2}{3} < 1$ et $-1 < \\dfrac{2}{3} < 1$, on a :\n' +
        '$$\n' +
        '\\lim_{n \\to +\\infty} \\left(-\\frac{2}{3}\\right)^n = 0 \\qquad \\text{et} \\qquad \\lim_{n \\to +\\infty} \\left(\\frac{2}{3}\\right)^n = 0.\n' +
        '$$\n' +
        'Par somme et quotient de limites, on obtient **$\\displaystyle\\lim_{n \\to +\\infty} t_n = \\frac{1 + 0}{1 - 0} = 1$**.',
      agregNote:
        'Distinguez soigneusement les deux outils : pour prouver une **limite finie** $\\ell$ en présence de termes oscillants ($\\sin, \\cos, (-1)^n$), il faut un **double encadrement** (théorème des gendarmes) ; pour prouver une limite égale à $+\\infty$ (ou $-\\infty$), une simple **minoration** (ou majoration) par le théorème de comparaison suffit ! Et ne divisez jamais une inégalité sans rappeler explicitement que le diviseur est strictement positif.'
    },
    {
      id: 'ex-tle-2-5',
      level: 'tle-spe',
      chapterId: 'tle-2',
      title: 'Suite récurrente $u_{n+1} = \\sqrt{2 + u_n}$ : monotonie, convergence monotone et point fixe',
      difficulty: 3,
      duration: '25 min',
      tags: ['Suite récurrente', 'Convergence monotone', 'Point fixe', 'Récurrence'],
      statement:
        'On considère la suite $(u_n)$ définie par $u_0 = 0$ et, pour tout entier naturel $n \\in \\mathbb{N}$ :\n' +
        '$$\n' +
        'u_{n+1} = \\sqrt{2 + u_n}.\n' +
        '$$\n\n' +
        '1. Calculer les valeurs exactes (et approchées à $10^{-3}$ près) de $u_1$, $u_2$ et $u_3$, puis conjecturer le sens de variation et la limite de $(u_n)$.\n\n' +
        '2. Démontrer par récurrence que, pour tout entier naturel $n$ :\n' +
        '$$\n' +
        '0 \\le u_n \\le u_{n+1} \\le 2.\n' +
        '$$\n\n' +
        '3. En déduire que la suite $(u_n)$ converge vers un réel $\\ell \\in [0\\,;\\, 2]$.\n\n' +
        '4. En utilisant la continuité de la fonction $f : x \\mapsto \\sqrt{2 + x}$ sur $[0\\,;\\, 2]$, déterminer la valeur exacte de $\\ell$.\n\n' +
        '5. **Vitesse de convergence (Approfondissement) :**\n' +
        'a) À l’aide de la quantité conjuguée, démontrer que pour tout $n \\in \\mathbb{N}$ :\n' +
        '$$\n' +
        '2 - u_{n+1} = \\frac{2 - u_n}{2 + u_{n+1}}.\n' +
        '$$\n' +
        'b) En remarquant que $u_{n+1} \\ge \\sqrt{2} > 1$ pour tout $n \\in \\mathbb{N}$, démontrer par récurrence que :\n' +
        '$$\n' +
        '\\forall n \\in \\mathbb{N}, \\qquad 0 \\le 2 - u_n \\le \\frac{2}{3^n}.\n' +
        '$$\n' +
        'Retrouver ainsi $\\lim_{n \\to +\\infty} u_n = 2$ par le théorème des gendarmes.',
      hints: [
        'Pour la question 2, remarquez que la fonction $f : x \\mapsto \\sqrt{2 + x}$ est **croissante** sur $[-2\\,;\\, +\\infty[$ : appliquer $f$ à l’encadrement $0 \\le u_n \\le u_{n+1} \\le 2$ conserve tous les sens d’inégalités et donne en une seule ligne $f(0) \\le u_{n+1} \\le u_{n+2} \\le f(2) = 2$ !',
        'Pour la question 4, l’équation $\\sqrt{2 + \\ell} = \\ell$ donne, après élévation au carré, $\\ell^2 - \\ell - 2 = 0$, qui possède deux racines ($2$ et $-1$) : il est **indispensable** de justifier le rejet de $-1$ à l’aide de l’encadrement $\\ell \\in [0\\,;\\, 2]$ !'
      ],
      solution:
        '**1. Premiers termes et conjecture**\n\n' +
        '- $u_0 = 0$ ;\n' +
        '- $u_1 = \\sqrt{2 + 0} = \\sqrt{2} \\approx 1{,}414$ ;\n' +
        '- $u_2 = \\sqrt{2 + \\sqrt{2}} \\approx 1{,}848$ ;\n' +
        '- $u_3 = \\sqrt{2 + \\sqrt{2 + \\sqrt{2}}} \\approx 1{,}962$.\n\n' +
        'On conjecture que la suite $(u_n)$ est **croissante**, majorée par $2$, et converge vers **$2$**.\n\n' +
        '**2. Récurrence : $0 \\le u_n \\le u_{n+1} \\le 2$**\n\n' +
        'Notons $f(x) = \\sqrt{2 + x}$ pour $x \\ge -2$. Comme $x \\mapsto 2 + x$ est strictement croissante et positive sur $[-2\\,;\\, +\\infty[$ et que la fonction racine carrée est strictement croissante sur $[0\\,;\\, +\\infty[$, **$f$ est croissante sur $[-2\\,;\\, +\\infty[$**.\n' +
        'Notons $\\mathcal{P}(n)$ la propriété : « $0 \\le u_n \\le u_{n+1} \\le 2$ ».\n' +
        '- **Initialisation ($n = 0$) :** $u_0 = 0$ et $u_1 = \\sqrt{2}$. Comme $0 \\le \\sqrt{2} \\le \\sqrt{4} = 2$, on a $0 \\le u_0 \\le u_1 \\le 2$, donc $\\mathcal{P}(0)$ est vraie.\n' +
        '- **Hérédité :** supposons $\\mathcal{P}(n)$ vraie pour un entier $n \\in \\mathbb{N}$, soit $0 \\le u_n \\le u_{n+1} \\le 2$.\n' +
        '  Appliquons la fonction croissante $f$ à chaque membre de cette chaîne d’inégalités :\n' +
        '$$\n' +
        'f(0) \\le f(u_n) \\le f(u_{n+1}) \\le f(2) \\iff \\sqrt{2} \\le u_{n+1} \\le u_{n+2} \\le \\sqrt{4} = 2.\n' +
        '$$\n' +
        '  Comme $0 \\le \\sqrt{2}$, il en résulte $0 \\le u_{n+1} \\le u_{n+2} \\le 2$, soit $\\mathcal{P}(n + 1)$.\n' +
        '- **Conclusion :** par récurrence, pour tout $n \\in \\mathbb{N}$, $0 \\le u_n \\le u_{n+1} \\le 2$.\n\n' +
        '**3. Convergence de $(u_n)$**\n\n' +
        'D’après la question 2 :\n' +
        '- la suite $(u_n)$ est **croissante** (car $u_n \\le u_{n+1}$ pour tout $n \\in \\mathbb{N}$) ;\n' +
        '- la suite $(u_n)$ est **majorée** par $2$ (car $u_n \\le 2$ pour tout $n \\in \\mathbb{N}$).\n\n' +
        'D’après le **théorème de convergence monotone**, la suite $(u_n)$ converge vers une limite finie $\\ell \\in \\mathbb{R}$. De plus, comme $0 \\le u_n \\le 2$ pour tout $n$, par passage à la limite dans les inégalités larges, **$\\ell \\in [0\\,;\\, 2]$**.\n\n' +
        '**4. Calcul de la limite $\\ell$ par le théorème du point fixe**\n\n' +
        'La fonction $f : x \\mapsto \\sqrt{2 + x}$ est continue sur $[0\\,;\\, 2]$ (composée d’une fonction affine positive et de la fonction racine carrée continue sur $[0\\,;\\, +\\infty[$), la suite $(u_n)$ converge vers $\\ell \\in [0\\,;\\, 2]$ et vérifie $u_{n+1} = f(u_n)$. D’après le **théorème du point fixe**, $\\ell$ vérifie $f(\\ell) = \\ell$ :\n' +
        '$$\n' +
        '\\sqrt{2 + \\ell} = \\ell.\n' +
        '$$\n' +
        'Comme $\\ell \\ge 0$, l’élévation au carré procède par équivalence :\n' +
        '$$\n' +
        '2 + \\ell = \\ell^2 \\iff \\ell^2 - \\ell - 2 = 0 \\iff (\\ell - 2)(\\ell + 1) = 0 \\iff \\ell = 2 \\text{ ou } \\ell = -1.\n' +
        '$$\n' +
        'Or $\\ell \\in [0\\,;\\, 2]$, donc la valeur $-1$ est exclue. On conclut **$\\displaystyle\\lim_{n \\to +\\infty} u_n = 2$**.\n\n' +
        '**5. Vitesse géométrique de convergence**\n\n' +
        'a) Pour tout $n \\in \\mathbb{N}$, $2 + u_{n+1} = 2 + \\sqrt{2 + u_n} > 0$. Multiplions par la quantité conjuguée :\n' +
        '$$\n' +
        '2 - u_{n+1} = 2 - \\sqrt{2 + u_n} = \\frac{(2 - \\sqrt{2 + u_n})(2 + \\sqrt{2 + u_n})}{2 + \\sqrt{2 + u_n}} = \\frac{4 - (2 + u_n)}{2 + u_{n+1}} = \\frac{2 - u_n}{2 + u_{n+1}}.\n' +
        '$$\n\n' +
        'b) Pour tout $n \\in \\mathbb{N}$, comme $(u_n)$ est croissante et $n + 1 \\ge 1$, on a $u_{n+1} \\ge u_1 = \\sqrt{2} > 1$, d’où $2 + u_{n+1} > 3$ et $\\dfrac{1}{2 + u_{n+1}} < \\dfrac{1}{3}$. Comme $2 - u_n \\ge 0$ :\n' +
        '$$\n' +
        '0 \\le 2 - u_{n+1} \\le \\frac{1}{3}(2 - u_n).\n' +
        '$$\n' +
        'Montrons par récurrence que $0 \\le 2 - u_n \\le \\dfrac{2}{3^n}$ pour tout $n \\in \\mathbb{N}$ :\n' +
        '- *Initialisation ($n = 0$) :* $2 - u_0 = 2 = \\dfrac{2}{3^0}$, vrai.\n' +
        '- *Hérédité :* si $0 \\le 2 - u_n \\le \\dfrac{2}{3^n}$, alors $0 \\le 2 - u_{n+1} \\le \\dfrac{1}{3}(2 - u_n) \\le \\dfrac{1}{3} \\cdot \\dfrac{2}{3^n} = \\dfrac{2}{3^{n+1}}$.\n' +
        'Ainsi, pour tout $n \\in \\mathbb{N}$, $0 \\le 2 - u_n \\le \\dfrac{2}{3^n}$. Comme $\\lim_{n \\to +\\infty} \\dfrac{2}{3^n} = 0$ (suite géométrique de raison $\\frac{1}{3} \\in ]-1\\,;\\, 1[$), le théorème des gendarmes donne $\\lim_{n \\to +\\infty} (2 - u_n) = 0$, soit **$\\lim_{n \\to +\\infty} u_n = 2$** !',
      agregNote:
        'Un résultat spectaculaire caché derrière cet exercice : les radicaux imbriqués infinis $\\sqrt{2 + \\sqrt{2 + \\sqrt{2 + \\dots}}}$ valent exactement $2$ ! Et en CPGE, la question 5 correspond à une **contraction** ($|f\'(x)| \\le k < 1$) : ici $f\'(x) = \\frac{1}{2\\sqrt{2+x}} \\le \\frac{1}{2\\sqrt{2}} \\approx 0{,}354$ sur $[0\\,;\\, 2]$, ce qui explique la convergence géométrique rapide en $(1/3)^n$ (et même asymptotiquement en $(1/4)^n$, puisque $f\'(2) = 1/4$ !).'
    },
    {
      id: 'ex-tle-2-6',
      level: 'tle-spe',
      chapterId: 'tle-2',
      title: 'Suite définie par une somme $u_n = \\sum_{k=1}^{n} \\frac{1}{n+k}$ : monotonie, encadrement et convergence (Défi Majorant)',
      difficulty: 4,
      duration: '28 min',
      tags: ['Somme', 'Convergence monotone', 'Encadrement', 'Défi Majorant'],
      statement:
        'Pour tout entier naturel $n \\ge 1$, on considère la suite $(u_n)$ définie par la somme de $n$ termes :\n' +
        '$$\n' +
        'u_n = \\sum_{k=1}^{n} \\frac{1}{n + k} = \\frac{1}{n + 1} + \\frac{1}{n + 2} + \\dots + \\frac{1}{2n}.\n' +
        '$$\n\n' +
        '1. Calculer les valeurs exactes (sous forme de fractions irréductibles) de $u_1$, $u_2$ et $u_3$.\n\n' +
        '2. **Étude du sens de variation :**\n' +
        'a) En écrivant explicitement $u_{n+1}$ et $u_n$, démontrer que pour tout entier $n \\ge 1$ :\n' +
        '$$\n' +
        'u_{n+1} - u_n = \\frac{1}{2n + 1} + \\frac{1}{2n + 2} - \\frac{1}{n + 1} = \\frac{1}{(2n + 1)(2n + 2)}.\n' +
        '$$\n' +
        'b) En déduire le sens de variation de la suite $(u_n)$.\n\n' +
        '3. **Encadrement et convergence :**\n' +
        'a) En encadrant chacun des $n$ termes $\\dfrac{1}{n + k}$ (pour $1 \\le k \\le n$) par le plus petit et le plus grand terme de la somme, démontrer que pour tout $n \\ge 1$ :\n' +
        '$$\n' +
        '\\frac{1}{2} \\le u_n \\le \\frac{n}{n + 1} < 1.\n' +
        '$$\n' +
        'b) En déduire que la suite $(u_n)$ converge vers une limite réelle $\\ell$ vérifiant $\\dfrac{37}{60} \\le \\ell \\le 1$.\n\n' +
        '4. **Détermination de la valeur exacte de $\\ell$ (Passerelle Prépa) :**\n' +
        'On admet l’encadrement classique (démontré avec la fonction $\\ln$ au chapitre suivant) : pour tout entier $m \\ge 1$,\n' +
        '$$\n' +
        '\\frac{1}{m + 1} \\le \\ln(m + 1) - \\ln(m) \\le \\frac{1}{m}.\n' +
        '$$\n' +
        'En sommant convenablement la première puis la seconde inégalité (sommes télescopiques !), démontrer que pour tout $n \\ge 1$ :\n' +
        '$$\n' +
        '\\ln\\!\\left(\\frac{2n + 1}{n + 1}\\right) \\le u_n \\le \\ln(2),\n' +
        '$$\n' +
        'et en déduire la valeur exacte de $\\displaystyle\\lim_{n \\to +\\infty} u_n$.',
      hints: [
        'Attention dans la question 2a : lorsque $n$ augmente de $1$, le nombre de termes augmente ET les bornes de la somme se décalent ! $u_{n+1}$ commence à $\\dfrac{1}{n + 2}$ et finit à $\\dfrac{1}{2n + 2}$ : on perd le premier terme $\\dfrac{1}{n + 1}$ et on gagne les deux derniers termes $\\dfrac{1}{2n + 1}$ et $\\dfrac{1}{2n + 2}$ !',
        'Pour la question 4, afin de faire apparaître $u_n = \\frac{1}{n+1} + \\dots + \\frac{1}{2n}$ : sommez $\\frac{1}{m+1} \\le \\ln(m+1) - \\ln(m)$ de $m = n$ à $m = 2n - 1$ (pour majorer $u_n$), puis sommez $\\ln(m+1) - \\ln(m) \\le \\frac{1}{m}$ de $m = n + 1$ à $m = 2n$ (pour minorer $u_n$) !'
      ],
      solution:
        '**1. Premiers termes de la suite $(u_n)$**\n\n' +
        '- $u_1 = \\dfrac{1}{1 + 1} = \\dfrac{1}{2}$.\n' +
        '- $u_2 = \\dfrac{1}{2 + 1} + \\dfrac{1}{2 + 2} = \\dfrac{1}{3} + \\dfrac{1}{4} = \\dfrac{7}{12}$.\n' +
        '- $u_3 = \\dfrac{1}{4} + \\dfrac{1}{5} + \\dfrac{1}{6} = \\dfrac{15 + 12 + 10}{60} = \\dfrac{37}{60}$.\n\n' +
        '**2. Monotonie de $(u_n)$**\n\n' +
        'a) Pour tout $n \\ge 1$, comparons explicitement $u_{n+1}$ et $u_n$ :\n' +
        '$$\n' +
        'u_{n+1} = \\sum_{k=1}^{n+1} \\frac{1}{(n + 1) + k} = \\frac{1}{n + 2} + \\frac{1}{n + 3} + \\dots + \\frac{1}{2n} + \\frac{1}{2n + 1} + \\frac{1}{2n + 2},\n' +
        '$$\n' +
        '$$\n' +
        'u_n = \\frac{1}{n + 1} + \\frac{1}{n + 2} + \\frac{1}{n + 3} + \\dots + \\frac{1}{2n}.\n' +
        '$$\n' +
        'Tous les termes compris entre $\\dfrac{1}{n + 2}$ et $\\dfrac{1}{2n}$ se simplifient par soustraction :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'u_{n+1} - u_n &= \\frac{1}{2n + 1} + \\frac{1}{2n + 2} - \\frac{1}{n + 1} \\\\\n' +
        '&= \\frac{1}{2n + 1} + \\frac{1}{2n + 2} - \\frac{2}{2n + 2} = \\frac{1}{2n + 1} - \\frac{1}{2n + 2} \\\\\n' +
        '&= \\frac{(2n + 2) - (2n + 1)}{(2n + 1)(2n + 2)} = \\frac{1}{(2n + 1)(2n + 2)}.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '*(Vérification : pour $n = 1$, $u_2 - u_1 = \\frac{7}{12} - \\frac{1}{2} = \\frac{1}{12} = \\frac{1}{3 \\times 4}$ ; pour $n = 2$, $u_3 - u_2 = \\frac{37}{60} - \\frac{35}{60} = \\frac{1}{30} = \\frac{1}{5 \\times 6}$.)*\n\n' +
        'b) Pour tout $n \\ge 1$, $(2n + 1)(2n + 2) > 0$, donc $u_{n+1} - u_n > 0$ : la suite $(u_n)$ est **strictement croissante**.\n\n' +
        '**3. Encadrement et preuve de convergence**\n\n' +
        'a) Soit $n \\ge 1$. Pour tout entier $k$ tel que $1 \\le k \\le n$, on a $n + 1 \\le n + k \\le 2n$. La fonction inverse étant strictement décroissante sur $]0\\,;\\, +\\infty[$ :\n' +
        '$$\n' +
        '\\frac{1}{2n} \\le \\frac{1}{n + k} \\le \\frac{1}{n + 1}.\n' +
        '$$\n' +
        'En sommant ces $n$ inégalités de $k = 1$ à $n$ :\n' +
        '$$\n' +
        '\\sum_{k=1}^{n} \\frac{1}{2n} \\le \\sum_{k=1}^{n} \\frac{1}{n + k} \\le \\sum_{k=1}^{n} \\frac{1}{n + 1} \\iff n \\cdot \\frac{1}{2n} \\le u_n \\le n \\cdot \\frac{1}{n + 1},\n' +
        '$$\n' +
        'soit **$\\dfrac{1}{2} \\le u_n \\le \\dfrac{n}{n + 1} < 1$** (car $n < n + 1$).\n\n' +
        'b) La suite $(u_n)$ est **croissante** et **majorée par $1$** : d’après le **théorème de convergence monotone**, elle converge vers un réel $\\ell$.\n' +
        'Comme $(u_n)$ est croissante, on a $u_3 \\le u_n < 1$ pour tout $n \\ge 3$, donc par passage à la limite, **$\\dfrac{37}{60} \\le \\ell \\le 1$**.\n\n' +
        '**4. Calcul de la limite exacte $\\ell = \\ln(2)$**\n\n' +
        '- **Majoration de $u_n$ :** sommons l’inégalité $\\dfrac{1}{m + 1} \\le \\ln(m + 1) - \\ln(m)$ pour $m$ allant de $n$ à $2n - 1$ :\n' +
        '$$\n' +
        '\\sum_{m=n}^{2n-1} \\frac{1}{m + 1} \\le \\sum_{m=n}^{2n-1} \\big(\\ln(m + 1) - \\ln(m)\\big).\n' +
        '$$\n' +
        '  Le membre de gauche vaut $\\dfrac{1}{n + 1} + \\dfrac{1}{n + 2} + \\dots + \\dfrac{1}{2n} = u_n$. Le membre de droite est une **somme télescopique** égale à $\\ln(2n) - \\ln(n) = \\ln\\!\\left(\\dfrac{2n}{n}\\right) = \\ln(2)$. Donc **$u_n \\le \\ln(2)$**.\n\n' +
        '- **Minoration de $u_n$ :** sommons l’inégalité $\\ln(m + 1) - \\ln(m) \\le \\dfrac{1}{m}$ pour $m$ allant de $n + 1$ à $2n$ :\n' +
        '$$\n' +
        '\\sum_{m=n+1}^{2n} \\big(\\ln(m + 1) - \\ln(m)\\big) \\le \\sum_{m=n+1}^{2n} \\frac{1}{m}.\n' +
        '$$\n' +
        '  Le membre de gauche télescope en $\\ln(2n + 1) - \\ln(n + 1) = \\ln\\!\\left(\\dfrac{2n + 1}{n + 1}\\right)$, et le membre de droite vaut exactement $u_n$.\n\n' +
        'Nous avons donc prouvé, pour tout $n \\ge 1$ :\n' +
        '$$\n' +
        '\\ln\\!\\left(\\frac{2n + 1}{n + 1}\\right) \\le u_n \\le \\ln(2).\n' +
        '$$\n' +
        'Or $\\lim_{n \\to +\\infty} \\dfrac{2n + 1}{n + 1} = \\lim_{n \\to +\\infty} \\dfrac{2 + 1/n}{1 + 1/n} = 2$, donc par continuité de $\\ln$ en $2$, $\\lim_{n \\to +\\infty} \\ln\\!\\left(\\dfrac{2n + 1}{n + 1}\\right) = \\ln(2)$.\n' +
        'D’après le **théorème des gendarmes**, **$\\displaystyle\\lim_{n \\to +\\infty} u_n = \\ln(2)$** ($\\approx 0{,}693$, bien compris entre $\\frac{37}{60} \\approx 0{,}617$ et $1$ !).',
      agregNote:
        'Cet exercice est un grand classique absolu du Baccalauréat *et* de première année de CPGE ! En prépa, on reconnaît instantanément en $u_n = \\frac{1}{n}\\sum_{k=1}^{n} \\frac{1}{1 + k/n}$ une **somme de Riemann** associée à $x \\mapsto \\frac{1}{1 + x}$ sur $[0\\,;\\, 1]$, qui converge vers $\\int_0^1 \\frac{\\mathrm{d}x}{1 + x} = [\\ln(1 + x)]_0^1 = \\ln(2)$ !'
    },

    // -------------------------------------------------------------------------
    // tle-3 : Limites de fonctions et asymptotes (3 exercices : ex-tle-3-2 à ex-tle-3-4)
    // -------------------------------------------------------------------------
    {
      id: 'ex-tle-3-2',
      level: 'tle-spe',
      chapterId: 'tle-3',
      title: 'Gammes de limites avec exponentielles et racines carrées : piège de $\\sqrt{x^2} = -x$ en $-\\infty$',
      difficulty: 2,
      duration: '20 min',
      tags: ['Formes indéterminées', 'Exponentielle', 'Racine carrée', 'Croissances comparées'],
      statement:
        'Calculer rigoureusement chacune des quatre limites suivantes, en précisant systématiquement la nature de la forme indéterminée et la méthode employée pour la lever :\n\n' +
        '1. $\\displaystyle L_1 = \\lim_{x \\to -\\infty} \\frac{\\sqrt{4x^2 + 3x + 1}}{x - 2}$\n\n' +
        '2. $\\displaystyle L_2 = \\lim_{x \\to -\\infty} \\left(\\sqrt{x^2 + 6x + 2} + x\\right)$\n\n' +
        '3. $\\displaystyle L_3 = \\lim_{x \\to +\\infty} \\frac{2\\mathrm{e}^x - 3x^2 + 1}{\\mathrm{e}^x + 5x}$\n\n' +
        '4. $\\displaystyle L_4 = \\lim_{x \\to -\\infty} (x^3 + 2x)\\mathrm{e}^{2x}$',
      hints: [
        'Alerte maximale pour $L_1$ et $L_2$ : la variable $x$ tend vers **$-\\infty$**, donc $x < 0$ ! Lorsque vous sortez $x^2$ d’une racine carrée, **$\\sqrt{x^2} = |x| = -x$** (et surtout pas $+x$, car une racine carrée est toujours positive !).',
        'Pour $L_2$, avant même de factoriser par $x$, vous êtes face à une forme indéterminée « $+\\infty - \\infty$ » avec deux coefficients de plus haut degré qui se compensent ($\\sqrt{x^2} + x = -x + x = 0$) : il faut **d’abord** multiplier et diviser par la quantité conjuguée $\\sqrt{x^2 + 6x + 2} - x$ !'
      ],
      solution:
        '**1. Calcul de $L_1 = \\displaystyle\\lim_{x \\to -\\infty} \\frac{\\sqrt{4x^2 + 3x + 1}}{x - 2}$**\n\n' +
        'En $-\\infty$, $\\sqrt{4x^2 + 3x + 1} \\to +\\infty$ et $x - 2 \\to -\\infty$ : c’est une forme indéterminée de type $\\dfrac{\\infty}{\\infty}$.\n' +
        'Factorisons par $x^2$ sous le radical (valable pour $x < 0$ suffisamment grand en valeur absolue, ici $4x^2 + 3x + 1 > 0$ sur $\\mathbb{R}$ car $\\Delta = -7 < 0$) :\n' +
        '$$\n' +
        '\\sqrt{4x^2 + 3x + 1} = \\sqrt{x^2\\left(4 + \\frac{3}{x} + \\frac{1}{x^2}\\right)} = \\sqrt{x^2}\\sqrt{4 + \\frac{3}{x} + \\frac{1}{x^2}} = |x|\\sqrt{4 + \\frac{3}{x} + \\frac{1}{x^2}}.\n' +
        '$$\n' +
        '**Point critique :** comme $x \\to -\\infty$, on travaille pour $x < 0$, donc **$|x| = -x$** ! Ainsi :\n' +
        '$$\n' +
        '\\frac{\\sqrt{4x^2 + 3x + 1}}{x - 2} = \\frac{-x\\sqrt{4 + \\dfrac{3}{x} + \\dfrac{1}{x^2}}}{x\\left(1 - \\dfrac{2}{x}\\right)} = \\frac{-\\sqrt{4 + \\dfrac{3}{x} + \\dfrac{1}{x^2}}}{1 - \\dfrac{2}{x}}.\n' +
        '$$\n' +
        'Or $\\lim_{x \\to -\\infty} \\dfrac{3}{x} = \\lim_{x \\to -\\infty} \\dfrac{1}{x^2} = \\lim_{x \\to -\\infty} \\dfrac{2}{x} = 0$, donc par opérations et continuité de la racine carrée :\n' +
        '$$\n' +
        'L_1 = \\frac{-\\sqrt{4}}{1} = -2.\n' +
        '$$\n' +
        '*(Contrôle de signe : pour $x < 0$, le numérateur est $> 0$ et le dénominateur $x - 2 < 0$, donc le quotient est négatif : trouver $+2$ serait manifestement absurde !)*\n\n' +
        '**2. Calcul de $L_2 = \\displaystyle\\lim_{x \\to -\\infty} \\left(\\sqrt{x^2 + 6x + 2} + x\\right)$**\n\n' +
        'En $-\\infty$, $\\sqrt{x^2 + 6x + 2} \\to +\\infty$ et $x \\to -\\infty$ : forme indéterminée $+\\infty - \\infty$.\n' +
        'Pour $x < -6$, $x^2 + 6x + 2 > 0$ et $\\sqrt{x^2 + 6x + 2} - x > 0$ (somme de deux termes strictement positifs car $-x > 0$). Multiplions et divisons par la **quantité conjuguée** $\\sqrt{x^2 + 6x + 2} - x$ :\n' +
        '$$\n' +
        '\\sqrt{x^2 + 6x + 2} + x = \\frac{(x^2 + 6x + 2) - x^2}{\\sqrt{x^2 + 6x + 2} - x} = \\frac{6x + 2}{\\sqrt{x^2 + 6x + 2} - x}.\n' +
        '$$\n' +
        'Pour $x < -6$, utilisons de nouveau $\\sqrt{x^2} = |x| = -x$ :\n' +
        '$$\n' +
        '\\frac{6x + 2}{-x\\sqrt{1 + \\dfrac{6}{x} + \\dfrac{2}{x^2}} - x} = \\frac{x\\left(6 + \\dfrac{2}{x}\\right)}{x\\left(-\\sqrt{1 + \\dfrac{6}{x} + \\dfrac{2}{x^2}} - 1\\right)} = \\frac{6 + \\dfrac{2}{x}}{-\\sqrt{1 + \\dfrac{6}{x} + \\dfrac{2}{x^2}} - 1}.\n' +
        '$$\n' +
        'Lorsque $x \\to -\\infty$, le numérateur tend vers $6$ et le dénominateur vers $-\\sqrt{1} - 1 = -2$, d’où :\n' +
        '$$\n' +
        'L_2 = \\frac{6}{-2} = -3.\n' +
        '$$\n' +
        '*(Vérification mentale en $x = -100$ : $\\sqrt{9402} - 100 \\approx 96{,}96 - 100 = -3{,}04$ : parfaitement cohérent !)*\n\n' +
        '**3. Calcul de $L_3 = \\displaystyle\\lim_{x \\to +\\infty} \\frac{2\\mathrm{e}^x - 3x^2 + 1}{\\mathrm{e}^x + 5x}$**\n\n' +
        'Forme indéterminée $\\dfrac{\\infty}{\\infty}$ (et au numérateur $+\\infty - \\infty$). Factorisons par le terme dominant $\\mathrm{e}^x$ (qui l’emporte sur toute puissance de $x$ en $+\\infty$) :\n' +
        '$$\n' +
        '\\frac{2\\mathrm{e}^x - 3x^2 + 1}{\\mathrm{e}^x + 5x} = \\frac{\\mathrm{e}^x\\left(2 - 3\\dfrac{x^2}{\\mathrm{e}^x} + \\dfrac{1}{\\mathrm{e}^x}\\right)}{\\mathrm{e}^x\\left(1 + 5\\dfrac{x}{\\mathrm{e}^x}\\right)} = \\frac{2 - 3\\dfrac{x^2}{\\mathrm{e}^x} + \\mathrm{e}^{-x}}{1 + 5\\dfrac{x}{\\mathrm{e}^x}}.\n' +
        '$$\n' +
        'D’après le théorème des **croissances comparées**, $\\lim_{x \\to +\\infty} \\dfrac{\\mathrm{e}^x}{x^2} = +\\infty$ et $\\lim_{x \\to +\\infty} \\dfrac{\\mathrm{e}^x}{x} = +\\infty$, donc par passage à l’inverse $\\lim_{x \\to +\\infty} \\dfrac{x^2}{\\mathrm{e}^x} = 0$ et $\\lim_{x \\to +\\infty} \\dfrac{x}{\\mathrm{e}^x} = 0$. De plus $\\lim_{x \\to +\\infty} \\mathrm{e}^{-x} = 0$.\n' +
        'Par quotient de limites :\n' +
        '$$\n' +
        'L_3 = \\frac{2 - 0 + 0}{1 + 0} = 2.\n' +
        '$$\n\n' +
        '**4. Calcul de $L_4 = \\displaystyle\\lim_{x \\to -\\infty} (x^3 + 2x)\\mathrm{e}^{2x}$**\n\n' +
        'En $-\\infty$, $x^3 + 2x \\to -\\infty$ et $\\mathrm{e}^{2x} \\to 0$ : forme indéterminée $\\infty \\times 0$.\n' +
        'Posons $X = 2x$ (donc $x = \\dfrac{X}{2}$). Lorsque $x \\to -\\infty$, $X \\to -\\infty$, et :\n' +
        '$$\n' +
        '(x^3 + 2x)\\mathrm{e}^{2x} = \\left(\\frac{X^3}{8} + X\\right)\\mathrm{e}^{X} = \\frac{1}{8}\\,X^3\\mathrm{e}^X + X\\mathrm{e}^X.\n' +
        '$$\n' +
        'D’après les **croissances comparées** en $-\\infty$, pour tout $n \\in \\mathbb{N}^*$, $\\lim_{X \\to -\\infty} X^n \\mathrm{e}^X = 0$. Ainsi $\\lim_{X \\to -\\infty} X^3\\mathrm{e}^X = 0$ et $\\lim_{X \\to -\\infty} X\\mathrm{e}^X = 0$, d’où par combinaison linéaire :\n' +
        '$$\n' +
        'L_4 = 0.\n' +
        '$$',
      agregNote:
        'L’erreur $\\sqrt{x^2} = x$ lorsque $x \\to -\\infty$ est l’une des plus fréquentes du Baccalauréat ! Prenez le réflexe absolu de toujours écrire d’abord **$\\sqrt{x^2} = |x|$**, puis seulement à l’étape suivante de remplacer $|x|$ par $+x$ (si $x \\to +\\infty$) ou par **$-x$** (si $x \\to -\\infty$). Ce double temps d’écriture élimine $100\\,\\%$ des erreurs de signe.'
    },
    {
      id: 'ex-tle-3-3',
      level: 'tle-spe',
      chapterId: 'tle-3',
      title: 'Étude complète d’asymptotes verticales et horizontales et position relative',
      difficulty: 3,
      duration: '22 min',
      tags: ['Asymptotes', 'Position relative', 'Limites', 'Fonction rationnelle'],
      statement:
        'On considère la fonction rationnelle $f$ définie sur $\\mathcal{D}_f = \\mathbb{R} \\setminus \\{-1\\,;\\, 2\\}$ par :\n' +
        '$$\n' +
        'f(x) = \\frac{2x^2 - 5x + 1}{x^2 - x - 2}.\n' +
        '$$\n' +
        'On note $\\mathcal{C}_f$ sa courbe représentative dans un repère orthogonal.\n\n' +
        '1. Vérifier que pour tout $x \\in \\mathbb{R}$, $x^2 - x - 2 = (x + 1)(x - 2)$, justifiant ainsi $\\mathcal{D}_f$, puis calculer les limites de $f$ en $-\\infty$ et en $+\\infty$. En déduire l’existence d’une asymptote horizontale $(d)$ à $\\mathcal{C}_f$.\n\n' +
        '2. Déterminer les limites à gauche et à droite de $f$ en $-1$, puis en $2$. Interpréter graphiquement ces résultats en termes d’asymptotes verticales.\n\n' +
        '3. **Position relative de $\\mathcal{C}_f$ et de son asymptote horizontale $(d)$ :**\n' +
        'a) Démontrer que pour tout $x \\in \\mathcal{D}_f$ :\n' +
        '$$\n' +
        'f(x) - 2 = \\frac{-3x + 5}{(x + 1)(x - 2)}.\n' +
        '$$\n' +
        'b) Étudier le signe de $f(x) - 2$ sur $\\mathcal{D}_f$ et en déduire la position relative complète de $\\mathcal{C}_f$ par rapport à $(d)$, ainsi que les coordonnées de leur unique point d’intersection $I$.\n\n' +
        '4. Calculer $f\'(x)$ pour tout $x \\in \\mathcal{D}_f$, en déduire le tableau de variations complet de $f$, et vérifier la cohérence entre le sens de variation, les asymptotes et la position relative obtenue à la question 3.',
      hints: [
        'Pour les limites en $-1^\\pm$ et $2^\\pm$, commencez par évaluer le numérateur ($2x^2 - 5x + 1$) en $-1$ puis en $2$ (il est non nul !), puis dressez le tableau de signes du dénominateur $(x + 1)(x - 2)$ afin de distinguer sans erreur $0^+$ et $0^-$.',
        'Pour la question 4, calculez le discriminant du trinôme obtenu au numérateur de $f\'(x)$ : vous allez découvrir une agréable surprise sur son signe !'
      ],
      solution:
        '**1. Factorisation du dénominateur et asymptote horizontale**\n\n' +
        'Développons : $(x + 1)(x - 2) = x^2 - 2x + x - 2 = x^2 - x - 2$. Le dénominateur s’annule exactement en $x = -1$ et $x = 2$, d’où $\\mathcal{D}_f = \\mathbb{R} \\setminus \\{-1\\,;\\, 2\\}$.\n\n' +
        'Pour $x \\in \\mathcal{D}_f \\setminus \\{0\\}$, factorisons numérateur et dénominateur par $x^2$ :\n' +
        '$$\n' +
        'f(x) = \\frac{x^2\\left(2 - \\dfrac{5}{x} + \\dfrac{1}{x^2}\\right)}{x^2\\left(1 - \\dfrac{1}{x} - \\dfrac{2}{x^2}\\right)} = \\frac{2 - \\dfrac{5}{x} + \\dfrac{1}{x^2}}{1 - \\dfrac{1}{x} - \\dfrac{2}{x^2}}.\n' +
        '$$\n' +
        'En $-\\infty$ comme en $+\\infty$, $\\dfrac{1}{x} \\to 0$ et $\\dfrac{1}{x^2} \\to 0$, donc :\n' +
        '$$\n' +
        '\\lim_{x \\to -\\infty} f(x) = 2 \\qquad \\text{et} \\qquad \\lim_{x \\to +\\infty} f(x) = 2.\n' +
        '$$\n' +
        'La droite **$(d)$ d’équation $y = 2$** est donc **asymptote horizontale** à $\\mathcal{C}_f$ en $-\\infty$ et en $+\\infty$.\n\n' +
        '**2. Limites aux valeurs interdites et asymptotes verticales**\n\n' +
        'Le trinôme $x^2 - x - 2 = (x + 1)(x - 2)$ (coefficient dominant $1 > 0$) est strictement positif sur $]-\\infty\\,;\\, -1[ \\cup ]2\\,;\\, +\\infty[$ et strictement négatif sur $]-1\\,;\\, 2[$.\n\n' +
        '- **En $x = -1$ :** le numérateur tend vers $2(-1)^2 - 5(-1) + 1 = 2 + 5 + 1 = 8 > 0$.\n' +
        '  - À gauche ($x \\to -1^-$) : le dénominateur tend vers $0^+$, donc $\\displaystyle\\lim_{x \\to -1^-} f(x) = +\\infty$.\n' +
        '  - À droite ($x \\to -1^+$) : le dénominateur tend vers $0^-$, donc $\\displaystyle\\lim_{x \\to -1^+} f(x) = -\\infty$.\n' +
        '  La droite d’équation **$x = -1$** est **asymptote verticale** à $\\mathcal{C}_f$.\n\n' +
        '- **En $x = 2$ :** le numérateur tend vers $2(2)^2 - 5(2) + 1 = 8 - 10 + 1 = -1 < 0$.\n' +
        '  - À gauche ($x \\to 2^-$) : le dénominateur tend vers $0^-$ et le numérateur vers $-1 < 0$, donc par règle des signes $\\displaystyle\\lim_{x \\to 2^-} f(x) = +\\infty$.\n' +
        '  - À droite ($x \\to 2^+$) : le dénominateur tend vers $0^+$ et le numérateur vers $-1 < 0$, donc $\\displaystyle\\lim_{x \\to 2^+} f(x) = -\\infty$.\n' +
        '  La droite d’équation **$x = 2$** est **asymptote verticale** à $\\mathcal{C}_f$.\n\n' +
        '**3. Position relative de $\\mathcal{C}_f$ et de $(d) : y = 2$**\n\n' +
        'a) Pour tout $x \\in \\mathcal{D}_f$, réduisons $f(x) - 2$ au même dénominateur :\n' +
        '$$\n' +
        'f(x) - 2 = \\frac{(2x^2 - 5x + 1) - 2(x^2 - x - 2)}{x^2 - x - 2} = \\frac{2x^2 - 5x + 1 - 2x^2 + 2x + 4}{(x + 1)(x - 2)} = \\frac{-3x + 5}{(x + 1)(x - 2)}.\n' +
        '$$\n\n' +
        'b) Le numérateur $-3x + 5$ s’annule en $x = \\dfrac{5}{3}$ (or $-1 < \\dfrac{5}{3} < 2$), est positif pour $x < \\dfrac{5}{3}$ et négatif pour $x > \\dfrac{5}{3}$.\n\n' +
        '| Intervalle | $-3x + 5$ | $(x + 1)(x - 2)$ | $f(x) - 2$ | Position de $\\mathcal{C}_f$ par rapport à $(d)$ |\n' +
        '| --- | --- | --- | --- | --- |\n' +
        '| $]-\\infty\\,;\\, -1[$ | $+$ | $+$ | **$+$** | $\\mathcal{C}_f$ **au-dessus** de $(d)$ |\n' +
        '| $\\left]-1\\,;\\, \\frac{5}{3}\\right[$ | $+$ | $-$ | **$-$** | $\\mathcal{C}_f$ **en dessous** de $(d)$ |\n' +
        '| $x = \\frac{5}{3}$ | $0$ | $-$ | **$0$** | Intersection en $I\\!\\left(\\frac{5}{3}\\,;\\, 2\\right)$ |\n' +
        '| $\\left]\\frac{5}{3}\\,;\\, 2\\right[$ | $-$ | $-$ | **$+$** | $\\mathcal{C}_f$ **au-dessus** de $(d)$ |\n' +
        '| $]2\\,;\\, +\\infty[$ | $-$ | $+$ | **$-$** | $\\mathcal{C}_f$ **en dessous** de $(d)$ |\n\n' +
        'La courbe $\\mathcal{C}_f$ coupe donc son asymptote horizontale $(d)$ en l’unique point **$I\\!\\left(\\dfrac{5}{3}\\,;\\, 2\\right)$**.\n\n' +
        '**4. Dérivée, variations et contrôle de cohérence**\n\n' +
        'La fonction rationnelle $f$ est dérivable sur chaque intervalle de $\\mathcal{D}_f$. Pour tout $x \\in \\mathcal{D}_f$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'f\'(x) &= \\frac{(4x - 5)(x^2 - x - 2) - (2x^2 - 5x + 1)(2x - 1)}{(x^2 - x - 2)^2} \\\\\n' +
        '&= \\frac{(4x^3 - 9x^2 - 3x + 10) - (4x^3 - 12x^2 + 7x - 1)}{(x^2 - x - 2)^2} \\\\\n' +
        '&= \\frac{3x^2 - 10x + 11}{(x^2 - x - 2)^2}.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Étudions le trinôme $3x^2 - 10x + 11$ : son discriminant vaut $\\Delta = (-10)^2 - 4(3)(11) = 100 - 132 = -32 < 0$, et son coefficient dominant $3$ est strictement positif. Donc $3x^2 - 10x + 11 > 0$ pour tout $x \\in \\mathbb{R}$, d’où **$f\'(x) > 0$ sur tout $\\mathcal{D}_f$** !\n\n' +
        'La fonction $f$ est donc **strictement croissante** sur chacun des trois intervalles :\n' +
        '- sur $]-\\infty\\,;\\, -1[$ : $f$ croît de $2$ à $+\\infty$ (donc $f(x) > 2$, cohérent avec $\\mathcal{C}_f$ au-dessus de $(d)$ !) ;\n' +
        '- sur $]-1\\,;\\, 2[$ : $f$ croît de $-\\infty$ à $+\\infty$, traversant la droite $y = 2$ exactement une fois en $x = \\dfrac{5}{3}$ ;\n' +
        '- sur $]2\\,;\\, +\\infty[$ : $f$ croît de $-\\infty$ à $2$ (donc $f(x) < 2$, cohérent avec $\\mathcal{C}_f$ en dessous de $(d)$ !).',
      agregNote:
        'Deux idées reçues à bannir définitivement : (1) **une courbe peut tout à fait couper son asymptote horizontale** (ici au point $I(\\frac{5}{3}\\,;\\, 2)$) — l’asymptote est une propriété *à l’infini*, qui n’interdit rien à distance finie ; (2) attention à ne jamais dire que « $f$ est croissante sur $\\mathcal{D}_f$ » ! On dit qu’elle est strictement croissante **sur chacun des trois intervalles** $]-\\infty\\,;\\, -1[$, $]-1\\,;\\, 2[$ et $]2\\,;\\, +\\infty[$ (car par exemple $f(0) = -\\frac{1}{2} < f(-2) = \\frac{19}{4}$ !).'
    },
    {
      id: 'ex-tle-3-4',
      level: 'tle-spe',
      chapterId: 'tle-3',
      title: 'Levée de formes indéterminées par taux d’accroissement (Défi Majorant)',
      difficulty: 4,
      duration: '25 min',
      tags: ['Taux d’accroissement', 'Nombre dérivé', 'Forme 0/0', 'Défi Majorant'],
      statement:
        'Rappel fondamental : si une fonction $g$ est dérivable en un réel $a$, alors :\n' +
        '$$\n' +
        '\\lim_{x \\to a} \\frac{g(x) - g(a)}{x - a} = g\'(a).\n' +
        '$$\n\n' +
        '1. À l’aide de la définition du nombre dérivé, justifier rigoureusement les deux limites usuelles :\n' +
        '$$\n' +
        '\\lim_{x \\to 0} \\frac{\\mathrm{e}^x - 1}{x} = 1 \\qquad \\text{et} \\qquad \\lim_{x \\to 1} \\frac{\\ln(x)}{x - 1} = 1.\n' +
        '$$\n\n' +
        '2. En reconnaissant à chaque fois un taux d’accroissement d’une fonction $g$ bien choisie, calculer les quatre limites suivantes (toutes de forme indéterminée $\\dfrac{0}{0}$) :\n' +
        '- a) $\\displaystyle L_1 = \\lim_{x \\to 0} \\frac{\\mathrm{e}^{3x} - 1}{x}$\n' +
        '- b) $\\displaystyle L_2 = \\lim_{x \\to 0} \\frac{\\ln(1 + 5x)}{x}$\n' +
        '- c) $\\displaystyle L_3 = \\lim_{x \\to 2} \\frac{\\sqrt{x + 7} - 3}{x - 2}$\n' +
        '- d) $\\displaystyle L_4 = \\lim_{x \\to \\frac{\\pi}{3}} \\frac{2\\cos(x) - 1}{x - \\dfrac{\\pi}{3}}$\n\n' +
        '3. **Double taux d’accroissement (Passerelle Prépa) :**\n' +
        'En faisant apparaître un quotient de deux taux d’accroissement (en divisant numérateur et dénominateur par $x$), déterminer :\n' +
        '$$\n' +
        'L_5 = \\lim_{x \\to 0} \\frac{\\mathrm{e}^{2x} - 1}{\\ln(1 + 3x)} \\qquad \\text{et} \\qquad L_6 = \\lim_{x \\to 0} \\frac{\\sin(4x)}{\\sqrt{1 + 2x} - 1}.\n' +
        '$$',
      hints: [
        'Pour chaque limite de la question 2, identifiez la fonction $g(x)$ au numérateur et **vérifiez** que la constante soustraite vaut exactement $g(a)$ ! Par exemple, dans $L_3$, posez $g(x) = \\sqrt{x + 7}$ : on a bien $g(2) = \\sqrt{9} = 3$ !',
        'Dans la question 3, écrivez pour $x \\neq 0$ (assez proche de $0$) : $\\dfrac{\\mathrm{e}^{2x} - 1}{\\ln(1 + 3x)} = \\dfrac{\\frac{\\mathrm{e}^{2x} - 1}{x}}{\\frac{\\ln(1 + 3x)}{x}}$, puis appliquez le théorème sur le quotient de deux limites finies (avec limite du dénominateur non nulle) !'
      ],
      solution:
        '**1. Démonstration des deux limites remarquables**\n\n' +
        '- Posons $g_1(x) = \\mathrm{e}^x$. La fonction $g_1$ est dérivable sur $\\mathbb{R}$, en particulier en $0$, avec $g_1(0) = \\mathrm{e}^0 = 1$ et $g_1\'(x) = \\mathrm{e}^x$, donc $g_1\'(0) = 1$. Par définition du nombre dérivé :\n' +
        '$$\n' +
        '\\lim_{x \\to 0} \\frac{\\mathrm{e}^x - 1}{x} = \\lim_{x \\to 0} \\frac{g_1(x) - g_1(0)}{x - 0} = g_1\'(0) = 1.\n' +
        '$$\n' +
        '- Posons $g_2(x) = \\ln(x)$. La fonction $g_2$ est dérivable sur $]0\\,;\\, +\\infty[$, en particulier en $1$, avec $g_2(1) = \\ln(1) = 0$ et $g_2\'(x) = \\dfrac{1}{x}$, donc $g_2\'(1) = 1$. Ainsi :\n' +
        '$$\n' +
        '\\lim_{x \\to 1} \\frac{\\ln(x)}{x - 1} = \\lim_{x \\to 1} \\frac{g_2(x) - g_2(1)}{x - 1} = g_2\'(1) = 1.\n' +
        '$$\n\n' +
        '**2. Calcul de $L_1$, $L_2$, $L_3$ et $L_4$ par nombre dérivé**\n\n' +
        '- **a) Calcul de $L_1$ :** posons $g(x) = \\mathrm{e}^{3x}$, dérivable sur $\\mathbb{R}$, avec $g(0) = 1$ et $g\'(x) = 3\\mathrm{e}^{3x}$. Alors :\n' +
        '$$\n' +
        'L_1 = \\lim_{x \\to 0} \\frac{g(x) - g(0)}{x - 0} = g\'(0) = 3\\mathrm{e}^0 = 3.\n' +
        '$$\n\n' +
        '- **b) Calcul de $L_2$ :** posons $g(x) = \\ln(1 + 5x)$, dérivable sur $\\left]-\\dfrac{1}{5}\\,;\\, +\\infty\\right[$ (contenant $0$), avec $g(0) = \\ln(1) = 0$ et $g\'(x) = \\dfrac{5}{1 + 5x}$. Alors :\n' +
        '$$\n' +
        'L_2 = \\lim_{x \\to 0} \\frac{g(x) - g(0)}{x - 0} = g\'(0) = \\frac{5}{1 + 0} = 5.\n' +
        '$$\n\n' +
        '- **c) Calcul de $L_3$ :** posons $g(x) = \\sqrt{x + 7}$, dérivable sur $]-7\\,;\\, +\\infty[$ (contenant $2$), avec $g(2) = \\sqrt{9} = 3$ et $g\'(x) = \\dfrac{1}{2\\sqrt{x + 7}}$. Alors :\n' +
        '$$\n' +
        'L_3 = \\lim_{x \\to 2} \\frac{g(x) - g(2)}{x - 2} = g\'(2) = \\frac{1}{2\\sqrt{9}} = \\frac{1}{6}.\n' +
        '$$\n' +
        '  *(Vérification par quantité conjuguée : $\\dfrac{\\sqrt{x + 7} - 3}{x - 2} = \\dfrac{(x + 7) - 9}{(x - 2)(\\sqrt{x + 7} + 3)} = \\dfrac{1}{\\sqrt{x + 7} + 3} \\to \\dfrac{1}{6}$.)*\n\n' +
        '- **d) Calcul de $L_4$ :** posons $g(x) = 2\\cos(x)$, dérivable sur $\\mathbb{R}$, avec $g\\!\\left(\\dfrac{\\pi}{3}\\right) = 2 \\times \\dfrac{1}{2} = 1$ et $g\'(x) = -2\\sin(x)$. Alors :\n' +
        '$$\n' +
        'L_4 = \\lim_{x \\to \\frac{\\pi}{3}} \\frac{g(x) - g\\!\\left(\\frac{\\pi}{3}\\right)}{x - \\frac{\\pi}{3}} = g\'\\!\\left(\\frac{\\pi}{3}\\right) = -2\\sin\\!\\left(\\frac{\\pi}{3}\\right) = -2 \\times \\frac{\\sqrt{3}}{2} = -\\sqrt{3}.\n' +
        '$$\n\n' +
        '**3. Doubles taux d’accroissement ($L_5$ et $L_6$)**\n\n' +
        '- **Calcul de $L_5$ :** pour tout $x \\in \\left]-\\dfrac{1}{3}\\,;\\, +\\infty\\right[ \\setminus \\{0\\}$, $\\ln(1 + 3x) \\neq 0$, et l’on peut écrire :\n' +
        '$$\n' +
        '\\frac{\\mathrm{e}^{2x} - 1}{\\ln(1 + 3x)} = \\frac{\\dfrac{\\mathrm{e}^{2x} - 1}{x}}{\\dfrac{\\ln(1 + 3x)}{x}}.\n' +
        '$$\n' +
        '  - Par taux d’accroissement de $u(x) = \\mathrm{e}^{2x}$ en $0$ : $\\displaystyle\\lim_{x \\to 0} \\frac{\\mathrm{e}^{2x} - 1}{x} = u\'(0) = 2$.\n' +
        '  - Par taux d’accroissement de $v(x) = \\ln(1 + 3x)$ en $0$ : $\\displaystyle\\lim_{x \\to 0} \\frac{\\ln(1 + 3x)}{x} = v\'(0) = 3 \\neq 0$.\n' +
        '  Par quotient de limites :\n' +
        '$$\n' +
        'L_5 = \\frac{2}{3}.\n' +
        '$$\n\n' +
        '- **Calcul de $L_6$ :** pour tout $x \\in \\left]-\\dfrac{1}{2}\\,;\\, +\\infty\\right[ \\setminus \\{0\\}$, $\\sqrt{1 + 2x} - 1 \\neq 0$, et :\n' +
        '$$\n' +
        '\\frac{\\sin(4x)}{\\sqrt{1 + 2x} - 1} = \\frac{\\dfrac{\\sin(4x) - \\sin(0)}{x - 0}}{\\dfrac{\\sqrt{1 + 2x} - \\sqrt{1}}{x - 0}}.\n' +
        '$$\n' +
        '  - Pour $u(x) = \\sin(4x)$, $u\'(x) = 4\\cos(4x)$, donc $\\displaystyle\\lim_{x \\to 0} \\frac{\\sin(4x)}{x} = u\'(0) = 4$.\n' +
        '  - Pour $v(x) = \\sqrt{1 + 2x}$, $v\'(x) = \\dfrac{2}{2\\sqrt{1 + 2x}} = \\dfrac{1}{\\sqrt{1 + 2x}}$, donc $\\displaystyle\\lim_{x \\to 0} \\frac{\\sqrt{1 + 2x} - 1}{x} = v\'(0) = 1 \\neq 0$.\n' +
        '  Par quotient de limites :\n' +
        '$$\n' +
        'L_6 = \\frac{4}{1} = 4.\n' +
        '$$',
      agregNote:
        'La reconnaissance d’un taux d’accroissement est le « couteau suisse » officiel des formes indéterminées $\\frac{0}{0}$ au lycée (en lieu et place de la règle de L’Hôpital, qui est hors programme au Bac !). En CPGE, vous retrouverez instantanément ces six limites grâce aux **équivalents usuels** en $0$ : $\\mathrm{e}^u - 1 \\sim u$, $\\ln(1 + u) \\sim u$, $\\sin(u) \\sim u$ et $\\sqrt{1 + u} - 1 \\sim \\frac{u}{2}$ !'
    },

    // -------------------------------------------------------------------------
    // tle-4 : Continuité et TVI (3 exercices : ex-tle-4-2 à ex-tle-4-4)
    // -------------------------------------------------------------------------
    {
      id: 'ex-tle-4-2',
      level: 'tle-spe',
      chapterId: 'tle-4',
      title: 'Continuité d’une fonction définie par morceaux et paramètre de raccordement',
      difficulty: 2,
      duration: '18 min',
      tags: ['Continuité', 'Fonction par morceaux', 'Limites latérales', 'Paramètre'],
      statement:
        '1. Soit $a \\in \\mathbb{R}$ un paramètre réel. On considère la fonction $f$ définie sur $\\mathbb{R}$ par :\n' +
        '$$\n' +
        'f(x) = \\begin{cases} x^2 + ax - 1 & \\text{si } x < 2, \\\\[4pt] \\dfrac{6x - 3}{x + 1} & \\text{si } x \\ge 2. \\end{cases}\n' +
        '$$\n' +
        'a) Justifier que $f$ est continue sur $]-\\infty\\,;\\, 2[$ et sur $]2\\,;\\, +\\infty[$.\n' +
        'b) Calculer $f(2)$, ainsi que les limites à gauche et à droite de $f$ en $2$.\n' +
        'c) En déduire l’unique valeur du paramètre $a$ pour laquelle $f$ est continue sur $\\mathbb{R}$.\n' +
        'd) **Prolongement (continuité $\\neq$ dérivabilité) :** Pour cette valeur de $a$, la fonction $f$ est-elle dérivable en $2$ ? (Calculer les limites à gauche et à droite du taux d’accroissement en $2$.)\n\n' +
        '2. **Double raccordement :** Déterminer les réels $a$ et $b$ pour que la fonction $g$ définie sur $\\mathbb{R}$ par :\n' +
        '$$\n' +
        'g(x) = \\begin{cases} \\mathrm{e}^x & \\text{si } x \\le 0, \\\\ ax + b & \\text{si } 0 < x < 1, \\\\ x^2 + 2 & \\text{si } x \\ge 1 \\end{cases}\n' +
        '$$\n' +
        'soit continue sur $\\mathbb{R}$.',
      hints: [
        'Pour qu’une fonction définie par morceaux autour d’un point de jonction $x_0$ soit continue en $x_0$, il faut et il suffit que $\\displaystyle\\lim_{x \\to x_0^-} f(x) = \\lim_{x \\to x_0^+} f(x) = f(x_0)$ !',
        'Pour la question 1d, n’appliquez pas aveuglément une dérivée globale en $2$ : calculez séparément la limite de $\\dfrac{f(x) - f(2)}{x - 2}$ lorsque $x \\to 2^-$ et lorsque $x \\to 2^+$, puis comparez les deux nombres obtenus !'
      ],
      solution:
        '**1. Étude de la fonction $f$**\n\n' +
        'a) - Sur $]-\\infty\\,;\\, 2[$, $f$ coïncide avec la fonction polynomiale $x \\mapsto x^2 + ax - 1$, donc $f$ est continue sur $]-\\infty\\,;\\, 2[$.\n' +
        '   - Sur $]2\\,;\\, +\\infty[$, $f$ coïncide avec la fonction rationnelle $x \\mapsto \\dfrac{6x - 3}{x + 1}$ dont le dénominateur $x + 1$ ne s’annule pas sur $]2\\,;\\, +\\infty[$ (il ne s’annule qu’en $-1$), donc $f$ est continue sur $]2\\,;\\, +\\infty[$.\n\n' +
        'b) Évaluons $f(2)$ et les deux limites latérales en $2$ :\n' +
        '- Comme $2 \\ge 2$, on utilise la seconde expression : $f(2) = \\dfrac{6(2) - 3}{2 + 1} = \\dfrac{9}{3} = 3$.\n' +
        '- Limite à droite : $\\displaystyle\\lim_{x \\to 2^+} f(x) = \\lim_{x \\to 2^+} \\frac{6x - 3}{x + 1} = \\frac{9}{3} = 3 = f(2)$.\n' +
        '- Limite à gauche : $\\displaystyle\\lim_{x \\to 2^-} f(x) = \\lim_{x \\to 2^-} (x^2 + ax - 1) = 2^2 + 2a - 1 = 2a + 3$.\n\n' +
        'c) La fonction $f$ est continue sur $\\mathbb{R}$ si et seulement si elle est continue en $2$, c’est-à-dire si et seulement si :\n' +
        '$$\n' +
        '\\lim_{x \\to 2^-} f(x) = \\lim_{x \\to 2^+} f(x) = f(2) \\iff 2a + 3 = 3 \\iff 2a = 0 \\iff a = 0.\n' +
        '$$\n' +
        'L’unique valeur convenable est donc **$a = 0$**.\n\n' +
        'd) Pour $a = 0$, $f(x) = x^2 - 1$ si $x < 2$ et $f(x) = \\dfrac{6x - 3}{x + 1}$ si $x \\ge 2$, avec $f(2) = 3$. Étudions le taux d’accroissement $\\tau(x) = \\dfrac{f(x) - f(2)}{x - 2}$ de part et d’autre de $2$ :\n' +
        '- **À gauche ($x < 2$) :**\n' +
        '$$\n' +
        '\\frac{f(x) - f(2)}{x - 2} = \\frac{(x^2 - 1) - 3}{x - 2} = \\frac{x^2 - 4}{x - 2} = \\frac{(x - 2)(x + 2)}{x - 2} = x + 2 \\xrightarrow[x \\to 2^-]{} 4.\n' +
        '$$\n' +
        '- **À droite ($x > 2$) :**\n' +
        '$$\n' +
        '\\frac{f(x) - f(2)}{x - 2} = \\frac{\\dfrac{6x - 3}{x + 1} - 3}{x - 2} = \\frac{\\dfrac{6x - 3 - 3(x + 1)}{x + 1}}{x - 2} = \\frac{3x - 6}{(x + 1)(x - 2)} = \\frac{3}{x + 1} \\xrightarrow[x \\to 2^+]{} \\frac{3}{3} = 1.\n' +
        '$$\n' +
        'Les limites à gauche ($4$) et à droite ($1$) du taux d’accroissement sont **distinctes** : le taux d’accroissement n’admet donc pas de limite en $2$. La fonction $f$ est **continue en $2$ mais n’est pas dérivable en $2$** (sa courbe présente un **point anguleux** au point $(2\\,;\\, 3)$, avec deux demi-tangentes de pentes $4$ et $1$).\n\n' +
        '**2. Double raccordement de la fonction $g$**\n\n' +
        'Sur chacun des trois intervalles ouverts $]-\\infty\\,;\\, 0[$, $]0\\,;\\, 1[$ et $]1\\,;\\, +\\infty[$, $g$ coïncide avec une fonction usuelle continue (exponentielle, affine, polynomiale). Elle est donc continue sur $\\mathbb{R}$ si et seulement si elle est continue aux deux points de raccordement $0$ et $1$ :\n\n' +
        '- **Continuité en $0$ :** $g(0) = \\mathrm{e}^0 = 1$, $\\lim_{x \\to 0^-} g(x) = 1$, et $\\lim_{x \\to 0^+} g(x) = \\lim_{x \\to 0^+} (ax + b) = b$.\n' +
        '  La continuité en $0$ impose donc **$b = 1$**.\n\n' +
        '- **Continuité en $1$ :** $g(1) = 1^2 + 2 = 3$, $\\lim_{x \\to 1^+} g(x) = 3$, et $\\lim_{x \\to 1^-} g(x) = \\lim_{x \\to 1^-} (ax + b) = a + b$.\n' +
        '  La continuité en $1$ impose donc $a + b = 3$, d’où, avec $b = 1$, **$a = 2$**.\n\n' +
        'Ainsi $g$ est continue sur $\\mathbb{R}$ si et seulement si **$(a, b) = (2, 1)$** (ce qui correspond au segment affine $y = 2x + 1$ reliant $(0\\,;\\, 1)$ à $(1\\,;\\, 3)$).',
      agregNote:
        'La question 1d illustre la hiérarchie fondamentale de l’analyse : **dérivable $\\implies$ continue**, mais la réciproque est **fausse** (comme pour $|x|$ en $0$ ou ici $f$ en $2$). Pour obtenir en plus la dérivabilité en un point de raccordement, il faut non seulement que les courbes se rejoignent (continuité), mais aussi que leurs tangentes s’alignent (égalité des dérivées à gauche et à droite) !'
    },
    {
      id: 'ex-tle-4-3',
      level: 'tle-spe',
      chapterId: 'tle-4',
      title: 'Discussion du nombre de solutions de l’équation $f(x) = k$ selon un paramètre réel $k$',
      difficulty: 3,
      duration: '25 min',
      tags: ['TVI', 'Corollaire du TVI', 'Paramètre', 'Tableau de variations'],
      statement:
        'On considère la fonction $f$ définie sur $\\mathbb{R}$ par :\n' +
        '$$\n' +
        'f(x) = (x^2 - 3)\\mathrm{e}^{-x}.\n' +
        '$$\n\n' +
        '1. Déterminer les limites de $f$ en $-\\infty$ et en $+\\infty$.\n\n' +
        '2. Justifier que $f$ est dérivable sur $\\mathbb{R}$, démontrer que pour tout $x \\in \\mathbb{R}$,\n' +
        '$$\n' +
        'f\'(x) = -(x + 1)(x - 3)\\mathrm{e}^{-x},\n' +
        '$$\n' +
        'puis dresser le tableau de variations complet de $f$ sur $\\mathbb{R}$ (en donnant les valeurs exactes des extrema locaux).\n\n' +
        '3. À l’aide du théorème des valeurs intermédiaires (et de son corollaire pour les fonctions strictement monotones), discuter rigoureusement, suivant les valeurs du paramètre réel $k$, le **nombre exact de solutions réelles** de l’équation $f(x) = k$.\n' +
        '*(On portera une vigilance particulière aux valeurs charnières $k = -2\\mathrm{e}$, $k = 0$ et $k = 6\\mathrm{e}^{-3}$.)*\n\n' +
        '4. En déduire le nombre de solutions de l’équation $f(x) = 0{,}2$, et donner un encadrement d’amplitude $10^{-1}$ de la plus grande d’entre elles, notée $\\alpha_3$.\n' +
        '*(Données : $\\mathrm{e}^{-3} \\approx 0{,}0498$, $f(4{,}4) \\approx 0{,}2009$, $f(4{,}5) \\approx 0{,}1916$.)*',
      hints: [
        'Pour la question 3, le piège classique se situe en **$k = 0$** ! Sur $]3\\,;\\, +\\infty[$, $f$ décroît de $6\\mathrm{e}^{-3}$ vers $0$, mais **n’atteint jamais $0$** (car $x^2 - 3 > 0$ et $\\mathrm{e}^{-x} > 0$ pour $x > 3$). L’intervalle image de $[3\\,;\\, +\\infty[$ est $]0\\,;\\, 6\\mathrm{e}^{-3}]$ (ouvert en $0$ !) : il n’y a donc aucune solution dans $[3\\,;\\, +\\infty[$ pour $k = 0$ !',
        'Pour rédiger la discussion au Bac sans perdre un seul quart de point, découpez $\\mathbb{R}$ en les trois intervalles de monotonie stricte $]-\\infty\\,;\\, -1]$, $[-1\\,;\\, 3]$ et $[3\\,;\\, +\\infty[$, listez les trois intervalles images, puis comptez à combien d’entre eux appartient $k$ !'
      ],
      solution:
        '**1. Limites en $-\\infty$ et en $+\\infty$**\n\n' +
        '- **En $-\\infty$ :** $\\lim_{x \\to -\\infty} (x^2 - 3) = +\\infty$ et $\\lim_{x \\to -\\infty} \\mathrm{e}^{-x} = +\\infty$ (car $-x \\to +\\infty$). Par produit, **$\\displaystyle\\lim_{x \\to -\\infty} f(x) = +\\infty$**.\n' +
        '- **En $+\\infty$ :** développons $f(x) = x^2\\mathrm{e}^{-x} - 3\\mathrm{e}^{-x} = \\dfrac{x^2}{\\mathrm{e}^x} - \\dfrac{3}{\\mathrm{e}^x}$.\n' +
        '  Par croissances comparées, $\\lim_{x \\to +\\infty} \\dfrac{x^2}{\\mathrm{e}^x} = 0$, et $\\lim_{x \\to +\\infty} \\dfrac{3}{\\mathrm{e}^x} = 0$, d’où **$\\displaystyle\\lim_{x \\to +\\infty} f(x) = 0$**.\n\n' +
        '**2. Dérivée et tableau de variations de $f$**\n\n' +
        'Produit de deux fonctions dérivables sur $\\mathbb{R}$, $f$ est dérivable sur $\\mathbb{R}$ et pour tout $x \\in \\mathbb{R}$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'f\'(x) &= (2x)\\mathrm{e}^{-x} + (x^2 - 3)(-\\mathrm{e}^{-x}) = (-x^2 + 2x + 3)\\mathrm{e}^{-x} \\\\\n' +
        '&= -(x^2 - 2x - 3)\\mathrm{e}^{-x} = -(x + 1)(x - 3)\\mathrm{e}^{-x}.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Comme $\\mathrm{e}^{-x} > 0$ pour tout $x \\in \\mathbb{R}$, $f\'(x)$ a le signe de $-(x + 1)(x - 3)$ (trinôme de racines $-1$ et $3$, de coefficient dominant $-1 < 0$) :\n' +
        '- $f\'(x) < 0$ sur $]-\\infty\\,;\\, -1[$ et sur $]3\\,;\\, +\\infty[$ ;\n' +
        '- $f\'(x) > 0$ sur $]-1\\,;\\, 3[$ ;\n' +
        '- $f\'(-1) = f\'(3) = 0$.\n\n' +
        'Valeurs exactes des extrema locaux :\n' +
        '- $f(-1) = ((-1)^2 - 3)\\mathrm{e}^{1} = -2\\mathrm{e} \\approx -5{,}437$ (minimum absolu sur $\\mathbb{R}$) ;\n' +
        '- $f(3) = (3^2 - 3)\\mathrm{e}^{-3} = 6\\mathrm{e}^{-3} = \\dfrac{6}{\\mathrm{e}^3} \\approx 0{,}299$ (maximum local).\n\n' +
        'Ainsi :\n' +
        '- sur $]-\\infty\\,;\\, -1]$, $f$ est continue et strictement décroissante de $+\\infty$ à $-2\\mathrm{e}$ (intervalle image $[-2\\mathrm{e}\\,;\\, +\\infty[$) ;\n' +
        '- sur $[-1\\,;\\, 3]$, $f$ est continue et strictement croissante de $-2\\mathrm{e}$ à $6\\mathrm{e}^{-3}$ (intervalle image $[-2\\mathrm{e}\\,;\\, 6\\mathrm{e}^{-3}]$) ;\n' +
        '- sur $[3\\,;\\, +\\infty[$, $f$ est continue et strictement décroissante de $6\\mathrm{e}^{-3}$ vers $0$, en restant strictement positive (intervalle image $]0\\,;\\, 6\\mathrm{e}^{-3}]$).\n\n' +
        '**3. Discussion du nombre de solutions de $f(x) = k$**\n\n' +
        'Par application du **corollaire du théorème des valeurs intermédiaires** sur chacun des trois intervalles $I_1 = ]-\\infty\\,;\\, -1[$, $I_2 = ]-1\\,;\\, 3[$ et $I_3 = ]3\\,;\\, +\\infty[$ (ouverts afin d’éviter de compter deux fois les bornes $x = -1$ et $x = 3$, traitées séparément) :\n' +
        '- $f(I_1) = ]-2\\mathrm{e}\\,;\\, +\\infty[$ ;\n' +
        '- $f(I_2) = ]-2\\mathrm{e}\\,;\\, 6\\mathrm{e}^{-3}[$ ;\n' +
        '- $f(I_3) = ]0\\,;\\, 6\\mathrm{e}^{-3}[$.\n\n' +
        'On obtient le bilan complet suivant :\n\n' +
        '| Valeurs de $k$ | Nombre de solutions | Localisation des solutions |\n' +
        '| --- | --- | --- |\n' +
        '| $k < -2\\mathrm{e}$ | **$0$** | Aucune ($-2\\mathrm{e}$ est le minimum global) |\n' +
        '| $k = -2\\mathrm{e}$ | **$1$** | Uniquement $x = -1$ |\n' +
        '| $-2\\mathrm{e} < k \\le 0$ | **$2$** | $1$ dans $]-\\infty\\,;\\, -1[$ et $1$ dans $]-1\\,;\\, 3[$ *(pour $k = 0$ : $-\\sqrt{3}$ et $\\sqrt{3}$)* |\n' +
        '| $0 < k < 6\\mathrm{e}^{-3}$ | **$3$** | $1$ dans $]-\\infty\\,;\\, -1[$, $1$ dans $]-1\\,;\\, 3[$ et $1$ dans $]3\\,;\\, +\\infty[$ |\n' +
        '| $k = 6\\mathrm{e}^{-3}$ | **$2$** | $1$ dans $]-\\infty\\,;\\, -1[$ et $x = 3$ |\n' +
        '| $k > 6\\mathrm{e}^{-3}$ | **$1$** | Uniquement $1$ dans $]-\\infty\\,;\\, -1[$ |\n\n' +
        '**4. Cas $k = 0{,}2$ et encadrement de $\\alpha_3$**\n\n' +
        'Puisque $6\\mathrm{e}^{-3} \\approx 6 \\times 0{,}0498 = 0{,}2988 > 0{,}2 > 0$, la valeur $k = 0{,}2$ appartient à $]0\\,;\\, 6\\mathrm{e}^{-3}[$. L’équation $f(x) = 0{,}2$ admet donc **exactement $3$ solutions réelles**.\n' +
        'La plus grande solution $\\alpha_3$ est l’unique solution appartenant à $]3\\,;\\, +\\infty[$, intervalle sur lequel $f$ est continue et **strictement décroissante**.\n' +
        'Or, d’après les valeurs fournies :\n' +
        '$$\n' +
        'f(4{,}5) \\approx 0{,}1916 < 0{,}2 < 0{,}2009 \\approx f(4{,}4),\n' +
        '$$\n' +
        'soit $f(4{,}5) < f(\\alpha_3) < f(4{,}4)$. La fonction $f$ étant strictement décroissante sur $[4{,}4\\,;\\, 4{,}5] \\subset ]3\\,;\\, +\\infty[$, on en déduit l’encadrement d’amplitude $10^{-1}$ :\n' +
        '$$\n' +
        '4{,}4 < \\alpha_3 < 4{,}5.\n' +
        '$$',
      agregNote:
        'Un truc d’Agrégé qui rend la discussion de $f(x) = k$ infaillible : traitez toujours la monotonie sur les intervalles **ouverts** $I_1, I_2, I_3$ et les valeurs aux bornes ($x = -1$ et $x = 3$) séparément ! Vous ne risquerez jamais de compter $x = 3$ deux fois pour $k = 6\\mathrm{e}^{-3}$, ni d’oublier que la limite asymptotique $0$ n’est pas atteinte sur $]3\\,;\\, +\\infty[$.'
    },
    {
      id: 'ex-tle-4-4',
      level: 'tle-spe',
      chapterId: 'tle-4',
      title: 'Théorème du point fixe sur $[0\\,;\\, 1]$ et applications (Défi Majorant / Prépa)',
      difficulty: 4,
      duration: '25 min',
      tags: ['TVI', 'Point fixe', 'Fonction auxiliaire', 'Défi Majorant'],
      statement:
        '**Partie A — Théorème du point fixe (de Brouwer en dimension $1$)**\n\n' +
        '1. Soit $f : [0\\,;\\, 1] \\to [0\\,;\\, 1]$ une fonction **continue** (c’est-à-dire continue sur $[0\\,;\\, 1]$ et vérifiant $0 \\le f(x) \\le 1$ pour tout $x \\in [0\\,;\\, 1]$).\n' +
        'En introduisant la fonction auxiliaire $g(x) = f(x) - x$, démontrer qu’il existe au moins un réel $c \\in [0\\,;\\, 1]$ tel que $f(c) = c$ (un tel réel est appelé **point fixe** de $f$).\n\n' +
        '2. **Condition d’unicité :** On suppose en outre que $f$ est dérivable sur $[0\\,;\\, 1]$ et que pour tout $x \\in [0\\,;\\, 1]$, $f\'(x) < 1$. Démontrer que le point fixe $c$ est **unique**.\n\n' +
        '**Partie B — Nécessité des hypothèses (Contre-exemples)**\n\n' +
        '3. Construire explicitement :\n' +
        '- a) une fonction $f_1 : [0\\,;\\, 1] \\to [0\\,;\\, 1]$ **non continue** n’admettant aucun point fixe ;\n' +
        '- b) une fonction $f_2 : ]0\\,;\\, 1[ \\to ]0\\,;\\, 1[$ **continue** (sur l’intervalle *ouvert*) n’admettant aucun point fixe.\n\n' +
        '**Partie C — Théorème de la corde horizontale (Classique MPSI)**\n\n' +
        '4. Soit $\\varphi : [0\\,;\\, 1] \\to \\mathbb{R}$ une fonction continue telle que $\\varphi(0) = \\varphi(1)$. Démontrer qu’il existe au moins un réel $a \\in \\left[0\\,;\\, \\dfrac{1}{2}\\right]$ tel que :\n' +
        '$$\n' +
        '\\varphi\\!\\left(a + \\frac{1}{2}\\right) = \\varphi(a).\n' +
        '$$',
      hints: [
        'Pour la question 1, évaluez $g(0) = f(0) - 0$ et $g(1) = f(1) - 1$ en utilisant l’hypothèse $f(x) \\in [0\\,;\\, 1]$ : quel est le signe de $g(0)$ ? Celui de $g(1)$ ? Appliquez ensuite le théorème des valeurs intermédiaires à $g$ !',
        'Pour la question 4, posez $h(x) = \\varphi\\!\\left(x + \\dfrac{1}{2}\\right) - \\varphi(x)$ sur $\\left[0\\,;\\, \\dfrac{1}{2}\\right]$, puis comparez $h(0)$ et $h\\!\\left(\\dfrac{1}{2}\\right)$ en exploitant l’égalité $\\varphi(1) = \\varphi(0)$ : que vaut $h(0) + h\\!\\left(\\dfrac{1}{2}\\right)$ ?'
      ],
      solution:
        '**1. Existence d’un point fixe sur $[0\\,;\\, 1]$**\n\n' +
        'Considérons la fonction auxiliaire $g$ définie sur $[0\\,;\\, 1]$ par :\n' +
        '$$\n' +
        'g(x) = f(x) - x.\n' +
        '$$\n' +
        '- **Continuité :** $g$ est continue sur $[0\\,;\\, 1]$ comme différence de deux fonctions continues sur $[0\\,;\\, 1]$ ($f$ et $x \\mapsto x$).\n' +
        '- **Valeurs aux bornes :** par hypothèse, $f([0\\,;\\, 1]) \\subset [0\\,;\\, 1]$, donc $f(0) \\ge 0$ et $f(1) \\le 1$. Par conséquent :\n' +
        '$$\n' +
        'g(0) = f(0) - 0 = f(0) \\ge 0 \\qquad \\text{et} \\qquad g(1) = f(1) - 1 \\le 0.\n' +
        '$$\n' +
        'Ainsi $0$ est compris entre $g(1)$ et $g(0)$ (c’est-à-dire $g(1) \\le 0 \\le g(0)$).\n' +
        '- **Conclusion par le TVI :** d’après le **théorème des valeurs intermédiaires**, il existe au moins un réel $c \\in [0\\,;\\, 1]$ tel que $g(c) = 0$, c’est-à-dire :\n' +
        '$$\n' +
        'f(c) - c = 0 \\iff f(c) = c.\n' +
        '$$\n' +
        '*(Interprétation géométrique : la courbe de $f$ traverse forcément la première bissectrice $y = x$ au moins une fois sur $[0\\,;\\, 1]$.)*\n\n' +
        '**2. Unicité sous l’hypothèse $f\'(x) < 1$**\n\n' +
        'Si $f$ est dérivable sur $[0\\,;\\, 1]$ et vérifie $f\'(x) < 1$ pour tout $x \\in [0\\,;\\, 1]$, alors $g$ est dérivable sur $[0\\,;\\, 1]$ et :\n' +
        '$$\n' +
        '\\forall x \\in [0\\,;\\, 1], \\qquad g\'(x) = f\'(x) - 1 < 0.\n' +
        '$$\n' +
        'La fonction $g$ est donc **strictement décroissante** sur $[0\\,;\\, 1]$. Une fonction strictement monotone sur un intervalle ne pouvant s’annuler au plus qu’une seule fois (si $c_1 < c_2$, alors $g(c_1) > g(c_2)$), l’équation $g(x) = 0$ admet un **unique** point fixe $c \\in [0\\,;\\, 1]$.\n\n' +
        '**3. Contre-exemples prouvant la nécessité des hypothèses**\n\n' +
        '- **a) Sans continuité :** définissons $f_1 : [0\\,;\\, 1] \\to [0\\,;\\, 1]$ par :\n' +
        '$$\n' +
        'f_1(x) = \\begin{cases} 1 & \\text{si } x \\in \\left[0\\,;\\, \\dfrac{1}{2}\\right], \\\\[4pt] 0 & \\text{si } x \\in \\left]\\dfrac{1}{2}\\,;\\, 1\\right]. \\end{cases}\n' +
        '$$\n' +
        '  Pour $x \\in \\left[0\\,;\\, \\frac{1}{2}\\right]$, $f_1(x) = 1 > \\frac{1}{2} \\ge x$, donc $f_1(x) \\neq x$ ; pour $x \\in \\left]\\frac{1}{2}\\,;\\, 1\\right]$, $f_1(x) = 0 < \\frac{1}{2} < x$, donc $f_1(x) \\neq x$. Aucun point fixe !\n\n' +
        '- **b) Sur l’intervalle ouvert $]0\\,;\\, 1[$ :** considérons $f_2(x) = x^2$ (ou $f_2(x) = \\dfrac{x}{2}$) sur $]0\\,;\\, 1[$.\n' +
        '  $f_2$ est continue et envoie bien $]0\\,;\\, 1[$ dans $]0\\,;\\, 1[$. Pourtant, pour tout $x \\in ]0\\,;\\, 1[$, $x^2 - x = x(x - 1) < 0$, donc $f_2(x) < x$ : les points fixes $0$ et $1$ se sont « échappés » par les bornes exclues !\n\n' +
        '**4. Théorème de la corde horizontale de longueur $\\dfrac{1}{2}$**\n\n' +
        'Définissons la fonction $h$ sur $\\left[0\\,;\\, \\dfrac{1}{2}\\right]$ par :\n' +
        '$$\n' +
        'h(x) = \\varphi\\!\\left(x + \\frac{1}{2}\\right) - \\varphi(x).\n' +
        '$$\n' +
        '- **Continuité :** puisque $\\varphi$ est continue sur $[0\\,;\\, 1]$ et que pour $x \\in \\left[0\\,;\\, \\frac{1}{2}\\right]$, $x + \\frac{1}{2} \\in \\left[\\frac{1}{2}\\,;\\, 1\\right] \\subset [0\\,;\\, 1]$, la fonction $h$ est continue sur $\\left[0\\,;\\, \\dfrac{1}{2}\\right]$.\n' +
        '- **Opposition des signes aux bornes :** calculons $h(0)$ et $h\\!\\left(\\dfrac{1}{2}\\right)$ en utilisant l’hypothèse $\\varphi(1) = \\varphi(0)$ :\n' +
        '$$\n' +
        'h(0) = \\varphi\\!\\left(\\frac{1}{2}\\right) - \\varphi(0) \\qquad \\text{et} \\qquad h\\!\\left(\\frac{1}{2}\\right) = \\varphi(1) - \\varphi\\!\\left(\\frac{1}{2}\\right) = \\varphi(0) - \\varphi\\!\\left(\\frac{1}{2}\\right) = -h(0).\n' +
        '$$\n' +
        '  Ainsi $h(0)$ et $h\\!\\left(\\dfrac{1}{2}\\right)$ sont **opposés** (leur produit vaut $h(0) \\cdot h\\!\\left(\\frac{1}{2}\\right) = -[h(0)]^2 \\le 0$), donc $0$ est toujours compris entre $h(0)$ et $h\\!\\left(\\dfrac{1}{2}\\right)$ !\n' +
        '- **Conclusion :** d’après le **théorème des valeurs intermédiaires**, il existe au moins un réel $a \\in \\left[0\\,;\\, \\dfrac{1}{2}\\right]$ tel que $h(a) = 0$, soit :\n' +
        '$$\n' +
        '\\varphi\\!\\left(a + \\frac{1}{2}\\right) = \\varphi(a).\n' +
        '$$',
      agregNote:
        'Retenez le grand réflexe d’analyse mis en œuvre ici : **pour prouver l’existence d’une solution à une équation du type $A(x) = B(x)$, on introduit systématiquement la fonction différence $g(x) = A(x) - B(x)$ afin d’appliquer le TVI à la valeur $0$ !** La question 4 est une version discrète du célèbre théorème de Borsuk–Ulam (il existe toujours sur l’Équateur deux points antipodaux ayant exactement la même température !).'
    },

    // -------------------------------------------------------------------------
    // tle-5 : Compléments sur la dérivation et convexité (4 exercices : ex-tle-5-3 à ex-tle-5-6)
    // -------------------------------------------------------------------------
    {
      id: 'ex-tle-5-3',
      level: 'tle-spe',
      chapterId: 'tle-5',
      title: 'Dérivées composées intensives : $\\ln(u)$, $\\mathrm{e}^u$, $\\sqrt{u}$ et $u^n$',
      difficulty: 1,
      duration: '18 min',
      tags: ['Dérivée composée', 'Calcul différentiel', 'Automatismes', 'Socle'],
      statement:
        'Pour chacune des six fonctions suivantes, justifier brièvement sa dérivabilité sur l’intervalle indiqué, puis calculer sa fonction dérivée sous forme **simplifiée et factorisée** :\n\n' +
        '1. $f_1(x) = (3x^2 - 5x + 1)^4$ sur $\\mathbb{R}$.\n\n' +
        '2. $f_2(x) = \\sqrt{x^2 + 4x + 5}$ sur $\\mathbb{R}$.\n\n' +
        '3. $f_3(x) = \\mathrm{e}^{-x^2 + 3x}$ sur $\\mathbb{R}$.\n\n' +
        '4. $f_4(x) = \\ln(2x^2 + 1)$ sur $\\mathbb{R}$.\n\n' +
        '5. $f_5(x) = \\ln\\!\\left(\\dfrac{x + 1}{x - 1}\\right)$ sur $]1\\,;\\, +\\infty[$. *(Astuce : transformer d’abord avec une propriété du logarithme !)*\n\n' +
        '6. $f_6(x) = \\dfrac{\\mathrm{e}^{2x}}{(x + 1)^3}$ sur $]-1\\,;\\, +\\infty[$. *(Réflexe : simplifier le facteur commun avant de développer !)*',
      hints: [
        'Pour $f_2$, la fonction racine carrée n’est dérivable que sur $]0\\,;\\, +\\infty[$ (strictement positif !) : vérifiez donc soigneusement que $x^2 + 4x + 5 > 0$ pour tout $x \\in \\mathbb{R}$ (forme canonique ou discriminant).',
        'Pour $f_5$, écrire $f_5(x) = \\ln(x + 1) - \\ln(x - 1)$ sur $]1\\,;\\, +\\infty[$ évite de dériver un quotient à l’intérieur d’un logarithme ! Et pour $f_6$, après la formule $(u/v)\'$, mettez $(x + 1)^2$ en facteur au numérateur pour simplifier immédiatement avec $(x + 1)^6$ !'
      ],
      solution:
        'Rappelons les quatre formules de dérivation composée pour une fonction $u$ dérivable sur $I$ :\n' +
        '- $(u^n)\' = n\\,u\'\\,u^{n-1}$ ;\n' +
        '- $(\\sqrt{u})\' = \\dfrac{u\'}{2\\sqrt{u}}$ (si $u > 0$ sur $I$) ;\n' +
        '- $(\\mathrm{e}^u)\' = u\'\\,\\mathrm{e}^u$ ;\n' +
        '- $(\\ln u)\' = \\dfrac{u\'}{u}$ (si $u > 0$ sur $I$).\n\n' +
        '**1. Dérivée de $f_1(x) = (3x^2 - 5x + 1)^4$ sur $\\mathbb{R}$**\n\n' +
        'De la forme $u^4$ avec $u(x) = 3x^2 - 5x + 1$ dérivable sur $\\mathbb{R}$ et $u\'(x) = 6x - 5$ :\n' +
        '$$\n' +
        'f_1\'(x) = 4(6x - 5)(3x^2 - 5x + 1)^3.\n' +
        '$$\n\n' +
        '**2. Dérivée de $f_2(x) = \\sqrt{x^2 + 4x + 5}$ sur $\\mathbb{R}$**\n\n' +
        'Posons $u(x) = x^2 + 4x + 5 = (x + 2)^2 + 1$. Pour tout $x \\in \\mathbb{R}$, $u(x) \\ge 1 > 0$. La fonction $u$ étant dérivable et strictement positive sur $\\mathbb{R}$, $f_2 = \\sqrt{u}$ est dérivable sur $\\mathbb{R}$, et avec $u\'(x) = 2x + 4 = 2(x + 2)$ :\n' +
        '$$\n' +
        'f_2\'(x) = \\frac{2(x + 2)}{2\\sqrt{x^2 + 4x + 5}} = \\frac{x + 2}{\\sqrt{x^2 + 4x + 5}}.\n' +
        '$$\n\n' +
        '**3. Dérivée de $f_3(x) = \\mathrm{e}^{-x^2 + 3x}$ sur $\\mathbb{R}$**\n\n' +
        'De la forme $\\mathrm{e}^u$ avec $u(x) = -x^2 + 3x$ dérivable sur $\\mathbb{R}$ et $u\'(x) = -2x + 3$ :\n' +
        '$$\n' +
        'f_3\'(x) = (-2x + 3)\\mathrm{e}^{-x^2 + 3x}.\n' +
        '$$\n\n' +
        '**4. Dérivée de $f_4(x) = \\ln(2x^2 + 1)$ sur $\\mathbb{R}$**\n\n' +
        'Posons $u(x) = 2x^2 + 1$. Pour tout $x \\in \\mathbb{R}$, $u(x) \\ge 1 > 0$, donc $f_4 = \\ln(u)$ est dérivable sur $\\mathbb{R}$, et avec $u\'(x) = 4x$ :\n' +
        '$$\n' +
        'f_4\'(x) = \\frac{4x}{2x^2 + 1}.\n' +
        '$$\n\n' +
        '**5. Dérivée de $f_5(x) = \\ln\\!\\left(\\dfrac{x + 1}{x - 1}\\right)$ sur $]1\\,;\\, +\\infty[$**\n\n' +
        'Pour tout $x > 1$, $x + 1 > 0$ et $x - 1 > 0$, donc $\\dfrac{x + 1}{x - 1} > 0$ et l’on peut réécrire :\n' +
        '$$\n' +
        'f_5(x) = \\ln(x + 1) - \\ln(x - 1).\n' +
        '$$\n' +
        'Cette fonction est dérivable sur $]1\\,;\\, +\\infty[$ et :\n' +
        '$$\n' +
        'f_5\'(x) = \\frac{1}{x + 1} - \\frac{1}{x - 1} = \\frac{(x - 1) - (x + 1)}{(x + 1)(x - 1)} = \\frac{-2}{x^2 - 1}.\n' +
        '$$\n' +
        '*(Vérification directe : pour $u(x) = \\frac{x+1}{x-1}$, $u\'(x) = \\frac{-2}{(x-1)^2}$, donc $\\frac{u\'(x)}{u(x)} = \\frac{-2}{(x-1)^2} \\cdot \\frac{x-1}{x+1} = \\frac{-2}{x^2 - 1}$ !)*\n\n' +
        '**6. Dérivée de $f_6(x) = \\dfrac{\\mathrm{e}^{2x}}{(x + 1)^3}$ sur $]-1\\,;\\, +\\infty[$**\n\n' +
        'Sur $]-1\\,;\\, +\\infty[$, $v(x) = (x + 1)^3 > 0$, avec $v\'(x) = 3(x + 1)^2$, et $u(x) = \\mathrm{e}^{2x}$ avec $u\'(x) = 2\\mathrm{e}^{2x}$.\n' +
        'Par la formule du quotient :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'f_6\'(x) &= \\frac{2\\mathrm{e}^{2x}(x + 1)^3 - \\mathrm{e}^{2x} \\cdot 3(x + 1)^2}{\\big((x + 1)^3\\big)^2} \\\\\n' +
        '&= \\frac{(x + 1)^2\\,\\mathrm{e}^{2x}\\big[2(x + 1) - 3\\big]}{(x + 1)^6} \\\\\n' +
        '&= \\frac{(2x - 1)\\mathrm{e}^{2x}}{(x + 1)^4}.\n' +
        '\\end{aligned}\n' +
        '$$',
      agregNote:
        'Regardez la question 6 : un élève qui développe $(x + 1)^3$ au lieu de factoriser immédiatement par $(x + 1)^2\\,\\mathrm{e}^{2x}$ obtient un polynôme de degré $3$ sur $(x + 1)^6$ et perd le signe de $f_6\'(x)$ ! Deux réflexes de majorant : **(1) transformer $\\ln(a/b) = \\ln a - \\ln b$ *avant* de dériver** ; **(2) factoriser et simplifier les puissances communes *avant* de développer**.'
    },
    {
      id: 'ex-tle-5-4',
      level: 'tle-spe',
      chapterId: 'tle-5',
      title: 'Lecture graphique et liens logiques entre $f$, $f\'$ et $f\'\'$ : convexité et points d’inflexion',
      difficulty: 2,
      duration: '18 min',
      tags: ['Convexité', 'Point d’inflexion', 'Lecture graphique', 'Classique Bac'],
      statement:
        'Soit $f$ une fonction deux fois dérivable sur l’intervalle $[-4\\,;\\, 5]$. On ne connaît pas l’expression algébrique de $f$, mais l’observation de la courbe représentative $\\mathcal{C}_{f\'}$ de sa **fonction dérivée $f\'$** fournit les informations exactes suivantes :\n' +
        '- $f\'$ s’annule exactement en $x = -2$ et en $x = 3$ ;\n' +
        '- $f\'(x) < 0$ sur $[-4\\,;\\, -2[$ et sur $]3\\,;\\, 5]$, et $f\'(x) > 0$ sur $]-2\\,;\\, 3[$ ;\n' +
        '- $f\'$ est strictement croissante sur $[-4\\,;\\, 1]$, atteint son maximum égal à $4$ en $x = 1$, puis est strictement décroissante sur $[1\\,;\\, 5]$ ;\n' +
        '- la tangente à la courbe $\\mathcal{C}_{f\'}$ au point d’abscisse $0$ a pour équation $y = 2x + 3$.\n\n' +
        'On sait de plus que $f(0) = -1$.\n\n' +
        '1. Étudier le sens de variation de $f$ sur $[-4\\,;\\, 5]$ et préciser les abscisses de ses extrema locaux (en distinguant maximum et minimum).\n\n' +
        '2. Étudier la **convexité** de $f$ sur $[-4\\,;\\, 5]$ (en justifiant soigneusement le lien entre les variations de $f\'$, le signe de $f\'\'$ et la convexité de $f$), puis démontrer que $\\mathcal{C}_f$ admet un unique **point d’inflexion** dont on donnera l’abscisse.\n\n' +
        '3. Lire les valeurs exactes de $f\'(0)$ et de $f\'\'(0)$ à partir de la tangente à $\\mathcal{C}_{f\'}$ en $0$. En déduire :\n' +
        'a) l’équation réduite de la tangente $T_0$ à la courbe $\\mathcal{C}_f$ au point d’abscisse $0$ ;\n' +
        'b) une inégalité comparant $f(x)$ et $3x - 1$ pour tout $x \\in [-4\\,;\\, 1]$.\n\n' +
        '4. **Question de vigilance Bac (Vrai / Faux) :** « Si une fonction $g$ deux fois dérivable sur $\\mathbb{R}$ vérifie $g\'\'(0) = 0$, alors le point d’abscisse $0$ est nécessairement un point d’inflexion de $\\mathcal{C}_g$. »\n' +
        'Cette affirmation est-elle vraie ou fausse ? Justifier à l’aide d’un contre-exemple explicite.',
      hints: [
        'Ne confondez surtout pas les **variations de $f\'$** et le **signe de $f\'$** ! Le **signe** de $f\'$ donne les variations de $f$ ; les **variations** de $f\'$ donnent le signe de $f\'\'$, donc la **convexité** de $f$ !',
        'Pour la question 3, la droite $y = 2x + 3$ est tangente à la courbe de **$f\'$** (et non de $f$ !) en $x = 0$ : son ordonnée en $0$ est donc $f\'(0)$, et son coefficient directeur est la dérivée de $f\'$ en $0$, c’est-à-dire $f\'\'(0)$ !'
      ],
      solution:
        '**1. Sens de variation et extrema locaux de $f$ sur $[-4\\,;\\, 5]$**\n\n' +
        'Le sens de variation de $f$ dépend uniquement du **signe de $f\'(x)$** :\n' +
        '- $f\'(x) < 0$ sur $[-4\\,;\\, -2[$, donc $f$ est **strictement décroissante** sur $[-4\\,;\\, -2]$ ;\n' +
        '- $f\'(x) > 0$ sur $]-2\\,;\\, 3[$, donc $f$ est **strictement croissante** sur $[-2\\,;\\, 3]$ ;\n' +
        '- $f\'(x) < 0$ sur $]3\\,;\\, 5]$, donc $f$ est **strictement décroissante** sur $[3\\,;\\, 5]$.\n\n' +
        'Comme $f\'$ s’annule en changeant de signe :\n' +
        '- de $-$ à $+$ en $x = -2$ : $f$ admet un **minimum local** en $x = -2$ ;\n' +
        '- de $+$ à $-$ en $x = 3$ : $f$ admet un **maximum local** en $x = 3$.\n\n' +
        '**2. Convexité de $f$ et point d’inflexion**\n\n' +
        'La fonction $f$ étant deux fois dérivable sur $[-4\\,;\\, 5]$ :\n' +
        '- sur $[-4\\,;\\, 1]$, $f\'$ est strictement croissante, donc **$f\'\'(x) \\ge 0$** : la fonction $f$ est **convexe** sur $[-4\\,;\\, 1]$ ;\n' +
        '- sur $[1\\,;\\, 5]$, $f\'$ est strictement décroissante, donc **$f\'\'(x) \\le 0$** : la fonction $f$ est **concave** sur $[1\\,;\\, 5]$.\n\n' +
        'En $x = 1$, la fonction $f\'$ change de sens de variation (elle passe de croissante à décroissante), c’est-à-dire que **$f\'\'$ s’annule en changeant de signe** en $x = 1$. La courbe $\\mathcal{C}_f$ admet donc un **unique point d’inflexion, d’abscisse $x = 1$** (où la tangente traverse la courbe).\n\n' +
        '**3. Exploitation de la tangente à $\\mathcal{C}_{f\'}$ en $0$**\n\n' +
        'La tangente à $\\mathcal{C}_{f\'}$ au point d’abscisse $0$ a pour équation $y = f\'\'(0)(x - 0) + f\'(0) = f\'\'(0)\\,x + f\'(0)$.\n' +
        'Par identification avec $y = 2x + 3$, on lit immédiatement :\n' +
        '$$\n' +
        'f\'(0) = 3 \\qquad \\text{et} \\qquad f\'\'(0) = 2.\n' +
        '$$\n' +
        '*(Contrôle de cohérence : $0 \\in ]-2\\,;\\, 3[$ donc $f\'(0) = 3 > 0$, $f\'(0) = 3 < 4 = f\'(1)$, et $0 \\in [-4\\,;\\, 1]$ donc $f\'\'(0) = 2 \\ge 0$ !)*\n\n' +
        'a) L’équation de la tangente $T_0$ à $\\mathcal{C}_f$ au point d’abscisse $0$ est :\n' +
        '$$\n' +
        'y = f\'(0)(x - 0) + f(0) = 3x - 1.\n' +
        '$$\n\n' +
        'b) D’après la question 2, $f$ est **convexe** sur $[-4\\,;\\, 1]$, et $0 \\in [-4\\,;\\, 1]$. La courbe d’une fonction convexe sur un intervalle étant située **au-dessus** de chacune de ses tangentes sur cet intervalle, on en déduit :\n' +
        '$$\n' +
        '\\forall x \\in [-4\\,;\\, 1], \\qquad f(x) \\ge 3x - 1.\n' +
        '$$\n\n' +
        '**4. Vigilance : $g\'\'(0) = 0$ ne suffit pas !**\n\n' +
        'L’affirmation est **FAUSSE**. Pour avoir un point d’inflexion en $a$, il faut que $g\'\'$ s’annule **en changeant de signe** en $a$.\n' +
        '*Contre-exemple classique :* posons $g(x) = x^4$ sur $\\mathbb{R}$. Alors $g\'(x) = 4x^3$ et $g\'\'(x) = 12x^2$. On a bien $g\'\'(0) = 0$, mais $g\'\'(x) = 12x^2 \\ge 0$ pour tout $x \\in \\mathbb{R}$ (aucun changement de signe !). La fonction $g$ est convexe sur tout $\\mathbb{R}$ et sa courbe ne possède **aucun point d’inflexion** en $0$.',
      agregNote:
        'Affichez mentalement ce tableau de correspondance fondamental qui résout 100 % des QCM et lectures graphiques du Bac :\n' +
        '- **Signe de $f\'$** $\\longleftrightarrow$ **Variations de $f$** ;\n' +
        '- **Variations de $f\'$** $\\longleftrightarrow$ **Signe de $f\'\'$** $\\longleftrightarrow$ **Convexité de $f$** ;\n' +
        '- **Extremum de $f\'$** $\\longleftrightarrow$ **Changement de signe de $f\'\'$** $\\longleftrightarrow$ **Point d’inflexion de $\\mathcal{C}_f$** !'
    },
    {
      id: 'ex-tle-5-5',
      level: 'tle-spe',
      chapterId: 'tle-5',
      title: 'Étude complète de la convexité et des deux points d’inflexion de $f(x) = x^2\\mathrm{e}^{-x}$',
      difficulty: 3,
      duration: '25 min',
      tags: ['Convexité', 'Points d’inflexion', 'Exponentielle', 'Tangente'],
      statement:
        'On considère la fonction $f$ définie sur $\\mathbb{R}$ par :\n' +
        '$$\n' +
        'f(x) = x^2\\mathrm{e}^{-x}.\n' +
        '$$\n' +
        'On note $\\mathcal{C}_f$ sa courbe représentative dans un repère orthogonal.\n\n' +
        '1. Déterminer les limites de $f$ en $-\\infty$ et en $+\\infty$, calculer $f\'(x)$ et dresser le tableau de variations complet de $f$ sur $\\mathbb{R}$.\n\n' +
        '2. Démontrer que pour tout $x \\in \\mathbb{R}$ :\n' +
        '$$\n' +
        'f\'\'(x) = (x^2 - 4x + 2)\\mathrm{e}^{-x}.\n' +
        '$$\n\n' +
        '3. Étudier le signe de $f\'\'(x)$ sur $\\mathbb{R}$, en déduire les intervalles sur lesquels $f$ est convexe ou concave, et démontrer que $\\mathcal{C}_f$ possède exactement **deux points d’inflexion** $I_1$ et $I_2$ dont on déterminera les coordonnées exactes.\n\n' +
        '4. **Application à une inégalité par concavité :**\n' +
        'Déterminer l’équation réduite de la tangente $T_1$ à $\\mathcal{C}_f$ au point d’abscisse $1$, puis démontrer que pour tout réel $x \\in \\left[2 - \\sqrt{2}\\,;\\, 2 + \\sqrt{2}\\right]$ :\n' +
        '$$\n' +
        'x^2\\mathrm{e}^{-x} \\le \\frac{x}{\\mathrm{e}}.\n' +
        '$$',
      hints: [
        'Pour dériver une expression du type $P(x)\\mathrm{e}^{-x}$ sans erreur de signe, utilisez l’automatisme $\\big(P(x)\\mathrm{e}^{-x}\\big)\' = \\big(P\'(x) - P(x)\\big)\\mathrm{e}^{-x}$ ! Vérifiez-le deux fois de suite pour passer de $f$ à $f\'$ puis de $f\'$ à $f\'\'$.',
        'Pour la question 4, vérifiez que $x = 1$ appartient bien à l’intervalle de **concavité** $\\left[2 - \\sqrt{2}\\,;\\, 2 + \\sqrt{2}\\right]$ ($2 - \\sqrt{2} \\approx 0{,}586 < 1 < 3{,}414 \\approx 2 + \\sqrt{2}$), et rappelez où se situe une courbe **concave** par rapport à ses tangentes !'
      ],
      solution:
        '**1. Limites, dérivée première et variations de $f$**\n\n' +
        '- **En $-\\infty$ :** $\\lim_{x \\to -\\infty} x^2 = +\\infty$ et $\\lim_{x \\to -\\infty} \\mathrm{e}^{-x} = +\\infty$, donc par produit **$\\displaystyle\\lim_{x \\to -\\infty} f(x) = +\\infty$**.\n' +
        '- **En $+\\infty$ :** $f(x) = \\dfrac{x^2}{\\mathrm{e}^x} \\xrightarrow[x \\to +\\infty]{} 0$ par le théorème des croissances comparées. L’axe des abscisses ($y = 0$) est asymptote horizontale en $+\\infty$.\n' +
        '- **Dérivée première :** $f$ est dérivable sur $\\mathbb{R}$ comme produit de fonctions dérivables, et pour tout $x \\in \\mathbb{R}$ :\n' +
        '$$\n' +
        'f\'(x) = 2x\\,\\mathrm{e}^{-x} + x^2(-\\mathrm{e}^{-x}) = (2x - x^2)\\mathrm{e}^{-x} = x(2 - x)\\mathrm{e}^{-x}.\n' +
        '$$\n' +
        'Comme $\\mathrm{e}^{-x} > 0$ pour tout $x \\in \\mathbb{R}$, $f\'(x)$ a le signe de $x(2 - x)$ (racines $0$ et $2$, coefficient dominant $-1 < 0$) :\n' +
        '- $f\'(x) < 0$ sur $]-\\infty\\,;\\, 0[$ et sur $]2\\,;\\, +\\infty[$ ;\n' +
        '- $f\'(x) > 0$ sur $]0\\,;\\, 2[$ ;\n' +
        '- $f\'(0) = f\'(2) = 0$.\n\n' +
        'Ainsi $f$ est strictement décroissante sur $]-\\infty\\,;\\, 0]$ de $+\\infty$ à $f(0) = 0$ (minimum global, car $f(x) \\ge 0$ sur $\\mathbb{R}$), strictement croissante sur $[0\\,;\\, 2]$ de $0$ à $f(2) = 4\\mathrm{e}^{-2} \\approx 0{,}541$ (maximum local), puis strictement décroissante sur $[2\\,;\\, +\\infty[$ de $4\\mathrm{e}^{-2}$ vers $0$.\n\n' +
        '**2. Calcul de la dérivée seconde $f\'\'(x)$**\n\n' +
        'La fonction $f\'$ est dérivable sur $\\mathbb{R}$ et, pour tout $x \\in \\mathbb{R}$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'f\'\'(x) &= (2 - 2x)\\mathrm{e}^{-x} + (2x - x^2)(-\\mathrm{e}^{-x}) \\\\\n' +
        '&= (2 - 2x - 2x + x^2)\\mathrm{e}^{-x} = (x^2 - 4x + 2)\\mathrm{e}^{-x}.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '**3. Étude de la convexité et coordonnées des deux points d’inflexion**\n\n' +
        'Pour tout $x \\in \\mathbb{R}$, $\\mathrm{e}^{-x} > 0$, donc $f\'\'(x)$ est du signe du trinôme $Q(x) = x^2 - 4x + 2$.\n' +
        'Calculons son discriminant :\n' +
        '$$\n' +
        '\\Delta = (-4)^2 - 4(1)(2) = 16 - 8 = 8 = (2\\sqrt{2})^2 > 0.\n' +
        '$$\n' +
        'Le trinôme $Q$ admet deux racines réelles distinctes :\n' +
        '$$\n' +
        'x_1 = \\frac{4 - 2\\sqrt{2}}{2} = 2 - \\sqrt{2} \\approx 0{,}586 \\qquad \\text{et} \\qquad x_2 = \\frac{4 + 2\\sqrt{2}}{2} = 2 + \\sqrt{2} \\approx 3{,}414.\n' +
        '$$\n' +
        'Son coefficient dominant $1$ étant strictement positif :\n' +
        '- $f\'\'(x) \\ge 0$ sur $]-\\infty\\,;\\, 2 - \\sqrt{2}]$ et sur $[2 + \\sqrt{2}\\,;\\, +\\infty[$ : **$f$ est convexe** sur ces deux intervalles ;\n' +
        '- $f\'\'(x) \\le 0$ sur $[2 - \\sqrt{2}\\,;\\, 2 + \\sqrt{2}]$ : **$f$ est concave** sur $[2 - \\sqrt{2}\\,;\\, 2 + \\sqrt{2}]$.\n\n' +
        'Comme $f\'\'$ s’annule en **changeant de signe** exactement deux fois (en $x_1$ et en $x_2$), la courbe $\\mathcal{C}_f$ possède exactement **deux points d’inflexion** $I_1$ et $I_2$. Calculons leurs ordonnées exactes :\n' +
        '- $(2 - \\sqrt{2})^2 = 4 - 4\\sqrt{2} + 2 = 6 - 4\\sqrt{2}$, donc **$I_1\\!\\left(2 - \\sqrt{2}\\,;\\, (6 - 4\\sqrt{2})\\mathrm{e}^{\\sqrt{2} - 2}\\right)$** ($\\approx (0{,}586\\,;\\, 0{,}191)$) ;\n' +
        '- $(2 + \\sqrt{2})^2 = 4 + 4\\sqrt{2} + 2 = 6 + 4\\sqrt{2}$, donc **$I_2\\!\\left(2 + \\sqrt{2}\\,;\\, (6 + 4\\sqrt{2})\\mathrm{e}^{-2 - \\sqrt{2}}\\right)$** ($\\approx (3{,}414\\,;\\, 0{,}384)$).\n\n' +
        '**4. Tangente en $1$ et inégalité $x^2\\mathrm{e}^{-x} \\le \\dfrac{x}{\\mathrm{e}}$**\n\n' +
        'Calculons $f(1)$ et $f\'(1)$ :\n' +
        '$$\n' +
        'f(1) = 1^2 \\mathrm{e}^{-1} = \\frac{1}{\\mathrm{e}} \\qquad \\text{et} \\qquad f\'(1) = 1(2 - 1)\\mathrm{e}^{-1} = \\frac{1}{\\mathrm{e}}.\n' +
        '$$\n' +
        'La tangente $T_1$ à $\\mathcal{C}_f$ au point d’abscisse $1$ a donc pour équation :\n' +
        '$$\n' +
        'y = f\'(1)(x - 1) + f(1) = \\frac{1}{\\mathrm{e}}(x - 1) + \\frac{1}{\\mathrm{e}} = \\frac{x}{\\mathrm{e}}.\n' +
        '$$\n' +
        '*(Remarquablement, cette tangente passe par l’origine $O(0\\,;\\, 0)$ !)*\n\n' +
        'Comme $1 < \\sqrt{2} < 2$, on a $2 - \\sqrt{2} < 1 < 2 + \\sqrt{2}$, donc l’abscisse $1$ appartient à l’intervalle $J = \\left[2 - \\sqrt{2}\\,;\\, 2 + \\sqrt{2}\\right]$ sur lequel $f$ est **concave**.\n' +
        'Or la courbe d’une fonction concave sur un intervalle est située **en dessous** de chacune de ses tangentes sur cet intervalle. Par conséquent :\n' +
        '$$\n' +
        '\\forall x \\in \\left[2 - \\sqrt{2}\\,;\\, 2 + \\sqrt{2}\\right], \\qquad f(x) \\le \\frac{x}{\\mathrm{e}}, \\quad \\text{c’est-à-dire} \\quad x^2\\mathrm{e}^{-x} \\le \\frac{x}{\\mathrm{e}}.\n' +
        '$$',
      agregNote:
        'Un détail subtil qui révèle l’œil de l’Agrégé : l’inégalité $x^2\\mathrm{e}^{-x} \\le \\frac{x}{\\mathrm{e}}$ est en fait vraie sur tout $[0\\,;\\, +\\infty[$ (car pour $x > 0$, elle équivaut à $x \\le \\mathrm{e}^{x - 1}$, connue par convexité de $\\exp$ !), **mais** la seule concavité de $f$ ne permet de la prouver directement *que* sur l’intervalle de concavité $[2 - \\sqrt{2}\\,;\\, 2 + \\sqrt{2}]$ ! Au Bac, ne déborde jamais hors de l’intervalle où tu as prouvé la concavité.'
    },
    {
      id: 'ex-tle-5-6',
      level: 'tle-spe',
      chapterId: 'tle-5',
      title: 'Encadrement de Jordan $\\frac{2}{\\pi}x \\le \\sin(x) \\le x$ sur $\\left[0\\,;\\, \\frac{\\pi}{2}\\right]$ par concavité (Défi Majorant / Prépa)',
      difficulty: 4,
      duration: '25 min',
      tags: ['Concavité', 'Inégalité de Jordan', 'Trigonométrie', 'Défi Majorant'],
      statement:
        'On considère la fonction $f$ définie sur $\\left[0\\,;\\, \\dfrac{\\pi}{2}\\right]$ par $f(x) = \\sin(x)$.\n\n' +
        '1. Calculer $f\'(x)$ et $f\'\'(x)$ sur $\\left[0\\,;\\, \\dfrac{\\pi}{2}\\right]$, puis démontrer que la fonction $\\sin$ est **concave** sur $\\left[0\\,;\\, \\dfrac{\\pi}{2}\\right]$.\n\n' +
        '2. **Majoration $\\sin(x) \\le x$ :**\n' +
        'a) Déterminer l’équation de la tangente $T_0$ à la courbe $\\mathcal{C}_f$ au point d’abscisse $0$, puis en déduire par concavité que pour tout $x \\in \\left[0\\,;\\, \\dfrac{\\pi}{2}\\right]$, $\\sin(x) \\le x$.\n' +
        'b) Justifier en une ligne que l’inégalité $\\sin(x) \\le x$ reste valable pour tout réel $x \\ge 0$.\n\n' +
        '3. **Minoration $\\dfrac{2}{\\pi}x \\le \\sin(x)$ (Inégalité de Jordan) :**\n' +
        'Déterminer l’équation réduite de la **corde** (droite sécante) reliant les points $O(0\\,;\\, 0)$ et $A\\!\\left(\\dfrac{\\pi}{2}\\,;\\, 1\\right)$ de $\\mathcal{C}_f$, puis en déduire par concavité l’encadrement de Jordan :\n' +
        '$$\n' +
        '\\forall x \\in \\left[0\\,;\\, \\frac{\\pi}{2}\\right], \\qquad \\frac{2}{\\pi}x \\le \\sin(x) \\le x.\n' +
        '$$\n\n' +
        '4. **Raffinement polynomial et limite en $0$ (Passerelle Prépa) :**\n' +
        'a) En étudiant les variations de $g(x) = \\cos(x) - 1 + \\dfrac{x^2}{2}$ sur $\\left[0\\,;\\, \\dfrac{\\pi}{2}\\right]$ (grâce à la question 2), démontrer que pour tout $x \\in \\left[0\\,;\\, \\dfrac{\\pi}{2}\\right]$, $\\cos(x) \\ge 1 - \\dfrac{x^2}{2}$.\n' +
        'b) En procédant de même avec $h(x) = \\sin(x) - x + \\dfrac{x^3}{6}$, démontrer que pour tout $x \\in \\left[0\\,;\\, \\dfrac{\\pi}{2}\\right]$, $x - \\dfrac{x^3}{6} \\le \\sin(x) \\le x$, puis retrouver $\\displaystyle\\lim_{x \\to 0^+} \\frac{\\sin(x)}{x} = 1$ par le théorème des gendarmes.',
      hints: [
        'Une fonction **concave** sur $[a\\,;\\, b]$ a deux propriétés géométriques duales sur $[a\\,;\\, b]$ : sa courbe est située **en dessous de ses tangentes** (ce qui donne la majoration par $T_0$) et **au-dessus de ses cordes** (ce qui donne la minoration par la corde $[OA]$) !',
        'Pour la question 4, calculez $g(0)$ et $g\'(x) = -\\sin(x) + x$ : grâce à la question 2, $g\'(x) \\ge 0$ ! De même, $h\'(x) = \\cos(x) - 1 + \\dfrac{x^2}{2} = g(x) \\ge 0$ : c’est une méthode d’intégration en cascade !'
      ],
      solution:
        '**1. Concavité de $\\sin$ sur $\\left[0\\,;\\, \\dfrac{\\pi}{2}\\right]$**\n\n' +
        'La fonction $f(x) = \\sin(x)$ est deux fois dérivable sur $\\mathbb{R}$, avec :\n' +
        '$$\n' +
        'f\'(x) = \\cos(x) \\qquad \\text{et} \\qquad f\'\'(x) = -\\sin(x).\n' +
        '$$\n' +
        'Pour tout $x \\in \\left[0\\,;\\, \\dfrac{\\pi}{2}\\right]$, on a $\\sin(x) \\ge 0$, donc $f\'\'(x) = -\\sin(x) \\le 0$.\n' +
        'La fonction $\\sin$ est donc **concave** sur $\\left[0\\,;\\, \\dfrac{\\pi}{2}\\right]$.\n\n' +
        '**2. Majoration $\\sin(x) \\le x$**\n\n' +
        'a) En $x = 0$, $f(0) = \\sin(0) = 0$ et $f\'(0) = \\cos(0) = 1$, donc la tangente $T_0$ à $\\mathcal{C}_f$ en $0$ a pour équation :\n' +
        '$$\n' +
        'y = f\'(0)(x - 0) + f(0) = x.\n' +
        '$$\n' +
        'Comme $f$ est concave sur $\\left[0\\,;\\, \\dfrac{\\pi}{2}\\right]$, sa courbe est entièrement située **en dessous** de sa tangente $T_0$ sur cet intervalle, d’où :\n' +
        '$$\n' +
        '\\forall x \\in \\left[0\\,;\\, \\frac{\\pi}{2}\\right], \\qquad \\sin(x) \\le x.\n' +
        '$$\n' +
        'b) Pour tout réel $x > \\dfrac{\\pi}{2}$, on a directement $\\sin(x) \\le 1 < \\dfrac{\\pi}{2} < x$ (car $\\frac{\\pi}{2} \\approx 1{,}57 > 1$). Ainsi **$\\sin(x) \\le x$ pour tout $x \\ge 0$**.\n\n' +
        '**3. Minoration $\\dfrac{2}{\\pi}x \\le \\sin(x)$ (Inégalité de Jordan)**\n\n' +
        'Les points $O(0\\,;\\, 0)$ et $A\\!\\left(\\dfrac{\\pi}{2}\\,;\\, 1\\right)$ appartiennent à $\\mathcal{C}_f$ car $\\sin(0) = 0$ et $\\sin\\!\\left(\\dfrac{\\pi}{2}\\right) = 1$. La corde $(OA)$ est une droite passant par l’origine, de coefficient directeur :\n' +
        '$$\n' +
        'm = \\frac{1 - 0}{\\dfrac{\\pi}{2} - 0} = \\frac{2}{\\pi},\n' +
        '$$\n' +
        'donc d’équation réduite **$y = \\dfrac{2}{\\pi}x$**.\n' +
        'Puisque $f$ est **concave** sur $\\left[0\\,;\\, \\dfrac{\\pi}{2}\\right]$, sa courbe est située **au-dessus** de la corde $[OA]$ sur tout l’intervalle $\\left[0\\,;\\, \\dfrac{\\pi}{2}\\right]$, ce qui fournit la minoration $\\dfrac{2}{\\pi}x \\le \\sin(x)$.\n' +
        'En réunissant les questions 2 et 3, on obtient l’encadrement de Jordan :\n' +
        '$$\n' +
        '\\forall x \\in \\left[0\\,;\\, \\frac{\\pi}{2}\\right], \\qquad \\frac{2}{\\pi}x \\le \\sin(x) \\le x.\n' +
        '$$\n\n' +
        '**4. Raffinement polynomial et limite de $\\dfrac{\\sin(x)}{x}$ en $0^+$**\n\n' +
        'a) Soit $g(x) = \\cos(x) - 1 + \\dfrac{x^2}{2}$ sur $\\left[0\\,;\\, \\dfrac{\\pi}{2}\\right]$.\n' +
        '$g$ est dérivable sur $\\left[0\\,;\\, \\dfrac{\\pi}{2}\\right]$ et :\n' +
        '$$\n' +
        'g\'(x) = -\\sin(x) + x = x - \\sin(x).\n' +
        '$$\n' +
        'D’après la question 2, $x - \\sin(x) \\ge 0$ pour tout $x \\in \\left[0\\,;\\, \\dfrac{\\pi}{2}\\right]$, donc $g$ est **croissante** sur $\\left[0\\,;\\, \\dfrac{\\pi}{2}\\right]$. Or $g(0) = \\cos(0) - 1 + 0 = 0$, donc pour tout $x \\in \\left[0\\,;\\, \\dfrac{\\pi}{2}\\right]$, $g(x) \\ge g(0) = 0$, soit :\n' +
        '$$\n' +
        '\\cos(x) \\ge 1 - \\frac{x^2}{2}.\n' +
        '$$\n\n' +
        'b) Soit $h(x) = \\sin(x) - x + \\dfrac{x^3}{6}$ sur $\\left[0\\,;\\, \\dfrac{\\pi}{2}\\right]$.\n' +
        '$h$ est dérivable sur $\\left[0\\,;\\, \\dfrac{\\pi}{2}\\right]$ et :\n' +
        '$$\n' +
        'h\'(x) = \\cos(x) - 1 + \\frac{x^2}{2} = g(x) \\ge 0 \\qquad (\\text{d’après la question 4a}).\n' +
        '$$\n' +
        'Donc $h$ est **croissante** sur $\\left[0\\,;\\, \\dfrac{\\pi}{2}\\right]$ ; comme $h(0) = 0$, on a $h(x) \\ge 0$, c’est-à-dire $x - \\dfrac{x^3}{6} \\le \\sin(x)$.\n' +
        'Ainsi, pour tout $x \\in \\left]0\\,;\\, \\dfrac{\\pi}{2}\\right]$, en divisant par $x > 0$ :\n' +
        '$$\n' +
        '1 - \\frac{x^2}{6} \\le \\frac{\\sin(x)}{x} \\le 1.\n' +
        '$$\n' +
        'Comme $\\lim_{x \\to 0^+} \\left(1 - \\dfrac{x^2}{6}\\right) = 1$, le **théorème des gendarmes** permet de conclure :\n' +
        '$$\n' +
        '\\lim_{x \\to 0^+} \\frac{\\sin(x)}{x} = 1.\n' +
        '$$',
      agregNote:
        'L’encadrement de Jordan $\\frac{2}{\\pi}x \\le \\sin(x) \\le x$ est l’un des théorèmes les plus utilisés de toute l’analyse réelle et complexe (notamment pour majorer des intégrales trigonométriques en CPGE et en Licence : le célèbre **lemme de Jordan** !). Quant à la question 4, vous venez de découvrir en avant-première les **développements de Taylor** : $\\cos(x) = 1 - \\frac{x^2}{2!} + \\frac{x^4}{4!} - \\dots$ et $\\sin(x) = x - \\frac{x^3}{3!} + \\frac{x^5}{5!} - \\dots$ !'
    },

    // -------------------------------------------------------------------------
    // tle-6 : Fonction logarithme népérien (ln) (4 exercices : ex-tle-6-2 à ex-tle-6-5)
    // -------------------------------------------------------------------------
    {
      id: 'ex-tle-6-2',
      level: 'tle-spe',
      chapterId: 'tle-6',
      title: 'Simplifications algébriques et systèmes avec $\\ln$ et $\\exp$',
      difficulty: 1,
      duration: '15 min',
      tags: ['Logarithme', 'Relations fonctionnelles', 'Systèmes', 'Socle'],
      statement:
        '1. À l’aide des propriétés algébriques des fonctions $\\ln$ et $\\exp$, simplifier au maximum chacun des trois nombres suivants (en exprimant le résultat en fonction de $\\ln(2)$ et $\\ln(3)$ si nécessaire, ou sous forme de nombre rationnel exact) :\n' +
        '$$\n' +
        'A = \\ln(72) - 2\\ln(6) + \\ln\\!\\left(\\frac{1}{2}\\right), \\qquad B = \\ln\\!\\left(\\sqrt{24}\\right) + \\ln\\!\\left(\\frac{9}{8}\\right) - \\frac{1}{2}\\ln(6),\n' +
        '$$\n' +
        '$$\n' +
        'C = \\mathrm{e}^{2\\ln(3) - \\ln(5)} + \\ln\\!\\left(\\mathrm{e}^{-2}\\sqrt{\\mathrm{e}}\\right).\n' +
        '$$\n\n' +
        '2. Résoudre dans $\\mathbb{R}^2$ les deux systèmes suivants, en précisant impérativement leur domaine de validité :\n' +
        '$$\n' +
        '(S_1) : \\begin{cases} 2\\ln(x) + \\ln(y) = 5 \\\\ \\ln(x) - 3\\ln(y) = -1 \\end{cases} \\qquad \\text{et} \\qquad (S_2) : \\begin{cases} x + y = 7 \\\\ \\ln(x) + \\ln(y) = \\ln(12). \\end{cases}\n' +
        '$$',
      hints: [
        'Pour $A$ et $B$, décomposez chaque entier en facteurs premiers ($72 = 2^3 \\times 3^2$, $24 = 2^3 \\times 3$, $6 = 2 \\times 3$, $9 = 3^2$, $8 = 2^3$) et rappelez que $\\ln(\\sqrt{a}) = \\dfrac{1}{2}\\ln(a)$.',
        'Pour $(S_1)$, posez le changement d’inconnues $X = \\ln(x)$ et $Y = \\ln(y)$ (après avoir précisé $x > 0$ et $y > 0$) ; pour $(S_2)$, transformez la seconde équation en produit $xy = 12$ pour retrouver un problème classique somme–produit !'
      ],
      solution:
        '**1. Simplifications algébriques**\n\n' +
        '- **Calcul de $A$ :** décomposons en facteurs premiers ($72 = 8 \\times 9 = 2^3 \\times 3^2$, $6 = 2 \\times 3$) :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'A &= \\ln(2^3 \\times 3^2) - 2\\ln(2 \\times 3) - \\ln(2) \\\\\n' +
        '&= \\big(3\\ln(2) + 2\\ln(3)\\big) - 2\\big(\\ln(2) + \\ln(3)\\big) - \\ln(2) \\\\\n' +
        '&= (3 - 2 - 1)\\ln(2) + (2 - 2)\\ln(3) = 0.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '  *(Contrôle rapide : $A = \\ln\\!\\left(\\dfrac{72}{6^2 \\times 2}\\right) = \\ln\\!\\left(\\dfrac{72}{72}\\right) = \\ln(1) = 0$ !)*\n\n' +
        '- **Calcul de $B$ :** comme $\\sqrt{24} = (2^3 \\times 3)^{1/2}$ et $\\dfrac{9}{8} = \\dfrac{3^2}{2^3}$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'B &= \\frac{1}{2}\\ln(24) + \\ln(9) - \\ln(8) - \\frac{1}{2}\\ln(6) \\\\\n' +
        '&= \\frac{1}{2}\\big(3\\ln(2) + \\ln(3)\\big) + 2\\ln(3) - 3\\ln(2) - \\frac{1}{2}\\big(\\ln(2) + \\ln(3)\\big) \\\\\n' +
        '&= \\left(\\frac{3}{2} - 3 - \\frac{1}{2}\\right)\\ln(2) + \\left(\\frac{1}{2} + 2 - \\frac{1}{2}\\right)\\ln(3) \\\\\n' +
        '&= -2\\ln(2) + 2\\ln(3) = 2\\ln\\!\\left(\\frac{3}{2}\\right).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '  *(Contrôle rapide : $\\frac{\\sqrt{24}}{\\sqrt{6}} \\times \\frac{9}{8} = \\sqrt{4} \\times \\frac{9}{8} = \\frac{9}{4} = \\left(\\frac{3}{2}\\right)^2$, dont le $\\ln$ vaut bien $2\\ln\\!\\left(\\frac{3}{2}\\right)$ !)*\n\n' +
        '- **Calcul de $C$ :**\n' +
        '  - $\\mathrm{e}^{2\\ln(3) - \\ln(5)} = \\mathrm{e}^{\\ln(3^2) - \\ln(5)} = \\mathrm{e}^{\\ln(9/5)} = \\dfrac{9}{5}$ ;\n' +
        '  - $\\ln\\!\\left(\\mathrm{e}^{-2}\\sqrt{\\mathrm{e}}\\right) = \\ln\\!\\left(\\mathrm{e}^{-2} \\cdot \\mathrm{e}^{1/2}\\right) = \\ln\\!\\left(\\mathrm{e}^{-3/2}\\right) = -\\dfrac{3}{2}$.\n' +
        '  Par somme :\n' +
        '$$\n' +
        'C = \\frac{9}{5} - \\frac{3}{2} = \\frac{18 - 15}{10} = \\frac{3}{10}.\n' +
        '$$\n\n' +
        '**2. Résolution des systèmes $(S_1)$ et $(S_2)$**\n\n' +
        '- **Système $(S_1)$ :**\n' +
        '  *Domaine de validité :* $\\ln(x)$ et $\\ln(y)$ sont définis si et seulement si $x > 0$ et $y > 0$, soit $(x, y) \\in ]0\\,;\\, +\\infty[^2$.\n' +
        '  Posons $X = \\ln(x)$ et $Y = \\ln(y)$. Le système devient :\n' +
        '$$\n' +
        '\\begin{cases} 2X + Y = 5 & (L_1) \\\\ X - 3Y = -1 & (L_2) \\end{cases}\n' +
        '$$\n' +
        '  La combinaison $3L_1 + L_2$ élimine $Y$ : $7X = 14 \\iff X = 2$.\n' +
        '  La première équation donne alors $Y = 5 - 2X = 5 - 4 = 1$.\n' +
        '  En revenant à $x$ et $y$ via la bijection exponentielle : $x = \\mathrm{e}^2$ ($> 0$) et $y = \\mathrm{e}^1 = \\mathrm{e}$ ($> 0$).\n' +
        '  L’ensemble des solutions est **$\\mathcal{S}_1 = \\{(\\mathrm{e}^2\\,;\\, \\mathrm{e})\\}$**.\n\n' +
        '- **Système $(S_2)$ :**\n' +
        '  *Domaine de validité :* $x > 0$ et $y > 0$.\n' +
        '  Pour $x > 0$ et $y > 0$, $\\ln(x) + \\ln(y) = \\ln(xy)$, donc par injectivité de $\\ln$ :\n' +
        '$$\n' +
        '\\begin{cases} x + y = 7 \\\\ \\ln(xy) = \\ln(12) \\end{cases} \\iff \\begin{cases} x + y = 7 \\\\ xy = 12. \\end{cases}\n' +
        '$$\n' +
        '  Les réels $x$ et $y$ sont les deux racines de l’équation $t^2 - 7t + 12 = 0$ (dont le discriminant vaut $\\Delta = 49 - 48 = 1$, racines $t_1 = 3$ et $t_2 = 4$ ; ou par substitution $y = 7 - x$).\n' +
        '  Comme $3 > 0$ et $4 > 0$, les deux couples symétriques appartiennent bien au domaine de validité :\n' +
        '$$\n' +
        '\\mathcal{S}_2 = \\{(3\\,;\\, 4)\\,;\\, (4\\,;\\, 3)\\}.\n' +
        '$$',
      agregNote:
        'Un garde-fou précieux dans le calcul logarithmique : **ne confondez jamais $\\ln(a + b)$ avec $\\ln(a) + \\ln(b)$**, ni $\\mathrm{e}^{2\\ln(3)}$ avec $2\\mathrm{e}^{\\ln(3)}$ ($\\mathrm{e}^{2\\ln(3)} = 3^2 = 9$, pas $2 \\times 3 = 6$ !). Et dans un système symétrique comme $(S_2)$, n’oubliez jamais de mentionner les **deux** couples ordonnés $(3\\,;\\, 4)$ et $(4\\,;\\, 3)$.'
    },
    {
      id: 'ex-tle-6-3',
      level: 'tle-spe',
      chapterId: 'tle-6',
      title: 'Inéquations avec $\\ln$ : domaine de validité strict et changement de variable',
      difficulty: 2,
      duration: '20 min',
      tags: ['Inéquations', 'Domaine de validité', 'Logarithme', 'Classique Bac'],
      statement:
        'Résoudre dans $\\mathbb{R}$ chacune des quatre inéquations suivantes, en déterminant **impérativement en premier lieu** son domaine de validité $\\mathcal{D}$ :\n\n' +
        '1. $(I_1) : \\ln(3x - 5) \\le \\ln(x + 7)$\n\n' +
        '2. $(I_2) : \\ln(x - 1) + \\ln(x - 4) > \\ln(4)$\n\n' +
        '3. $(I_3) : (\\ln x)^2 - 3\\ln(x) + 2 \\le 0$\n\n' +
        '4. $(I_4) : \\ln(x^2 - 2x) \\ge \\ln(3)$',
      hints: [
        'Pour $(I_2)$, **PIÈGE CLASSIQUE DU BAC !** Ne regroupez JAMAIS $\\ln(x - 1) + \\ln(x - 4)$ en $\\ln\\big((x - 1)(x - 4)\\big)$ *avant* d’avoir écrit le domaine de validité $x - 1 > 0$ **et** $x - 4 > 0$ ! Sinon, vous verriez apparaître des solutions négatives ($x < 0$) qui rendent $\\ln(x - 1)$ et $\\ln(x - 4)$ totalement indéfinis !',
        'Pour $(I_3)$, posez $X = \\ln(x)$ après avoir imposé $x > 0$, résolvez $X^2 - 3X + 2 \\le 0$, puis appliquez la fonction exponentielle (strictement croissante sur $\\mathbb{R}$) à l’encadrement de $\\ln(x)$ !'
      ],
      solution:
        '**1. Résolution de $(I_1) : \\ln(3x - 5) \\le \\ln(x + 7)$**\n\n' +
        '- **Domaine de validité $\\mathcal{D}_1$ :** il faut simultanément $3x - 5 > 0$ et $x + 7 > 0$, soit $x > \\dfrac{5}{3}$ et $x > -7$, donc :\n' +
        '$$\n' +
        '\\mathcal{D}_1 = \\left]\\frac{5}{3}\\,;\\, +\\infty\\right[.\n' +
        '$$\n' +
        '- **Résolution sur $\\mathcal{D}_1$ :** la fonction $\\ln$ étant strictement croissante sur $]0\\,;\\, +\\infty[$ :\n' +
        '$$\n' +
        '\\ln(3x - 5) \\le \\ln(x + 7) \\iff 3x - 5 \\le x + 7 \\iff 2x \\le 12 \\iff x \\le 6.\n' +
        '$$\n' +
        '- **Intersection avec $\\mathcal{D}_1$ :** on ne garde que les réels $x \\in \\mathcal{D}_1$ tels que $x \\le 6$ :\n' +
        '$$\n' +
        '\\mathcal{S}_1 = \\left]\\frac{5}{3}\\,;\\, 6\\right].\n' +
        '$$\n\n' +
        '**2. Résolution de $(I_2) : \\ln(x - 1) + \\ln(x - 4) > \\ln(4)$**\n\n' +
        '- **Domaine de validité $\\mathcal{D}_2$ :** il faut $x - 1 > 0$ **et** $x - 4 > 0$, soit $x > 1$ et $x > 4$, donc :\n' +
        '$$\n' +
        '\\mathcal{D}_2 = ]4\\,;\\, +\\infty[.\n' +
        '$$\n' +
        '- **Résolution sur $\\mathcal{D}_2$ :** pour $x > 4$, $x - 1 > 0$ et $x - 4 > 0$, donc $\\ln(x - 1) + \\ln(x - 4) = \\ln\\big((x - 1)(x - 4)\\big)$. Par croissance stricte de $\\ln$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\ln\\big((x - 1)(x - 4)\\big) > \\ln(4) &\\iff (x - 1)(x - 4) > 4 \\\\\n' +
        '&\\iff x^2 - 5x + 4 > 4 \\\\\n' +
        '&\\iff x^2 - 5x > 0 \\iff x(x - 5) > 0.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '  Le trinôme $x(x - 5)$ est strictement positif sur $]-\\infty\\,;\\, 0[ \\cup ]5\\,;\\, +\\infty[$.\n' +
        '- **Intersection avec $\\mathcal{D}_2 = ]4\\,;\\, +\\infty[$ :** la branche $]-\\infty\\,;\\, 0[$ est **entièrement éliminée** car hors domaine ! Il reste :\n' +
        '$$\n' +
        '\\mathcal{S}_2 = ]5\\,;\\, +\\infty[.\n' +
        '$$\n' +
        '  *(Contrôle : pour $x = 6 \\in \\mathcal{S}_2$, $\\ln(5) + \\ln(2) = \\ln(10) > \\ln(4)$ ; pour $x = -1 \\notin \\mathcal{D}_2$, $\\ln(-2)$ n’existe pas !)*\n\n' +
        '**3. Résolution de $(I_3) : (\\ln x)^2 - 3\\ln(x) + 2 \\le 0$**\n\n' +
        '- **Domaine de validité :** $\\mathcal{D}_3 = ]0\\,;\\, +\\infty[$.\n' +
        '- **Changement de variable :** posons $X = \\ln(x)$. L’inéquation s’écrit $X^2 - 3X + 2 \\le 0$.\n' +
        '  Le trinôme $X^2 - 3X + 2 = (X - 1)(X - 2)$ (coefficient dominant $1 > 0$) est négatif ou nul entre ses racines :\n' +
        '$$\n' +
        'X^2 - 3X + 2 \\le 0 \\iff 1 \\le X \\le 2 \\iff 1 \\le \\ln(x) \\le 2.\n' +
        '$$\n' +
        '- **Retour à $x$ :** la fonction exponentielle étant strictement croissante sur $\\mathbb{R}$ :\n' +
        '$$\n' +
        '1 \\le \\ln(x) \\le 2 \\iff \\mathrm{e}^1 \\le x \\le \\mathrm{e}^2.\n' +
        '$$\n' +
        '  Comme $[\\mathrm{e}\\,;\\, \\mathrm{e}^2] \\subset ]0\\,;\\, +\\infty[$, l’ensemble des solutions est **$\\mathcal{S}_3 = [\\mathrm{e}\\,;\\, \\mathrm{e}^2]$**.\n\n' +
        '**4. Résolution de $(I_4) : \\ln(x^2 - 2x) \\ge \\ln(3)$**\n\n' +
        '- **Domaine de validité $\\mathcal{D}_4$ :** il faut $x^2 - 2x > 0 \\iff x(x - 2) > 0$, soit :\n' +
        '$$\n' +
        '\\mathcal{D}_4 = ]-\\infty\\,;\\, 0[ \\cup ]2\\,;\\, +\\infty[.\n' +
        '$$\n' +
        '- **Résolution sur $\\mathcal{D}_4$ :** par croissance stricte de $\\ln$ :\n' +
        '$$\n' +
        '\\ln(x^2 - 2x) \\ge \\ln(3) \\iff x^2 - 2x \\ge 3 \\iff x^2 - 2x - 3 \\ge 0 \\iff (x + 1)(x - 3) \\ge 0.\n' +
        '$$\n' +
        '  Ce trinôme (coefficient dominant $1 > 0$) est positif ou nul sur $]-\\infty\\,;\\, -1] \\cup [3\\,;\\, +\\infty[$.\n' +
        '- **Intersection avec $\\mathcal{D}_4$ :** tout réel vérifiant $x^2 - 2x \\ge 3$ vérifie automatiquement $x^2 - 2x > 0$ (en effet $]-\\infty\\,;\\, -1] \\subset ]-\\infty\\,;\\, 0[$ et $[3\\,;\\, +\\infty[ \\subset ]2\\,;\\, +\\infty[$). L’ensemble des solutions est donc :\n' +
        '$$\n' +
        '\\mathcal{S}_4 = ]-\\infty\\,;\\, -1] \\cup [3\\,;\\, +\\infty[.\n' +
        '$$\n' +
        '*(Noter la différence majeure entre $(I_2)$ et $(I_4)$ : ici $x = -2$ est bien solution, car $(-2)^2 - 2(-2) = 8 > 0$, alors que dans $(I_2)$ les deux logarithmes étaient séparés !)*',
      agregNote:
        'Retenez cette règle d’acier pour toute équation ou inéquation logarithmique : **le domaine de validité se détermine sur l’expression INITIALE de l’énoncé, AVANT toute transformation algébrique !** L’identité $\\ln(a) + \\ln(b) = \\ln(ab)$ ne vaut que lorsque $a > 0$ et $b > 0$ séparément, jamais lorsque $a < 0$ et $b < 0$ (même si $ab > 0$ !).'
    },
    {
      id: 'ex-tle-6-4',
      level: 'tle-spe',
      chapterId: 'tle-6',
      title: 'Étude complète de $f(x) = \\frac{\\ln(x)}{x}$ et comparaison de $\\mathrm{e}^\\pi$ et $\\pi^{\\mathrm{e}}$',
      difficulty: 3,
      duration: '25 min',
      tags: ['Étude de fonction', 'Croissances comparées', 'Extremum', 'Comparaison'],
      statement:
        'On considère la fonction $f$ définie sur $]0\\,;\\, +\\infty[$ par :\n' +
        '$$\n' +
        'f(x) = \\frac{\\ln(x)}{x}.\n' +
        '$$\n' +
        'On note $\\mathcal{C}_f$ sa courbe représentative dans un repère orthogonal.\n\n' +
        '1. Déterminer les limites de $f$ en $0^+$ et en $+\\infty$, et interpréter graphiquement en termes d’asymptotes.\n\n' +
        '2. Calculer $f\'(x)$ pour tout $x > 0$, étudier son signe et dresser le tableau de variations complet de $f$ sur $]0\\,;\\, +\\infty[$. En déduire la valeur exacte du maximum absolu de $f$.\n\n' +
        '3. **Un défi mythique sans calculatrice : comparer $\\mathrm{e}^\\pi$ et $\\pi^{\\mathrm{e}}$ !**\n' +
        'a) En utilisant le sens de variation de $f$ sur $[\\mathrm{e}\\,;\\, +\\infty[$ (on rappelle que $\\mathrm{e} \\approx 2{,}718 < \\pi \\approx 3{,}142$), comparer $f(\\pi)$ et $f(\\mathrm{e})$.\n' +
        'b) En déduire rigoureusement lequel des deux nombres $\\mathrm{e}^\\pi$ et $\\pi^{\\mathrm{e}}$ est strictement plus grand que l’autre.\n\n' +
        '4. **Équation diophantienne $m^n = n^m$ (Approfondissement) :**\n' +
        'a) Montrer que pour tous réels $x > 0$ et $y > 0$, $x^y = y^x \\iff f(x) = f(y)$ (où $x^y = \\mathrm{e}^{y\\ln x}$).\n' +
        'b) À l’aide du tableau de variations de $f$, démontrer que le couple $(2, 4)$ est l’**unique** couple d’entiers naturels $(m, n)$ vérifiant $1 \\le m < n$ et $m^n = n^m$.',
      hints: [
        'Pour la question 3b, traduisez $f(\\pi) < f(\\mathrm{e})$, c’est-à-dire $\\dfrac{\\ln(\\pi)}{\\pi} < \\dfrac{\\ln(\\mathrm{e})}{\\mathrm{e}}$, en multipliant par le produit strictement positif $\\pi\\mathrm{e}$, puis rappelez que $a\\ln(b) = \\ln(b^a)$ !',
        'Pour la question 4b, si $f(m) = f(n)$ avec $m < n$, les deux entiers $m$ et $n$ ne peuvent pas se trouver du même côté de $\\mathrm{e}$ (car $f$ est strictement monotone de chaque côté de $\\mathrm{e}$ !) : donc on a nécessairement $1 \\le m < \\mathrm{e} < n$. Combien y a-t-il d’entiers $m$ strictement inférieurs à $\\mathrm{e} \\approx 2{,}718$ ?'
      ],
      solution:
        '**1. Limites aux bornes et asymptotes**\n\n' +
        '- **En $0^+$ :** $\\lim_{x \\to 0^+} \\ln(x) = -\\infty$ et $\\lim_{x \\to 0^+} \\dfrac{1}{x} = +\\infty$. Par produit (sans forme indéterminée !), **$\\displaystyle\\lim_{x \\to 0^+} f(x) = -\\infty$**.\n' +
        '  L’axe des ordonnées ($x = 0$) est donc **asymptote verticale** à $\\mathcal{C}_f$.\n' +
        '- **En $+\\infty$ :** d’après le théorème des **croissances comparées**, **$\\displaystyle\\lim_{x \\to +\\infty} \\frac{\\ln(x)}{x} = 0$** (en restant strictement positif pour $x > 1$).\n' +
        '  L’axe des abscisses ($y = 0$) est donc **asymptote horizontale** à $\\mathcal{C}_f$ en $+\\infty$.\n\n' +
        '**2. Dérivée, variations et maximum de $f$**\n\n' +
        'Quotient de deux fonctions dérivables sur $]0\\,;\\, +\\infty[$ dont le dénominateur ne s’annule pas, $f$ est dérivable sur $]0\\,;\\, +\\infty[$ et :\n' +
        '$$\n' +
        'f\'(x) = \\frac{\\dfrac{1}{x} \\cdot x - \\ln(x) \\cdot 1}{x^2} = \\frac{1 - \\ln(x)}{x^2}.\n' +
        '$$\n' +
        'Comme $x^2 > 0$ pour tout $x > 0$, $f\'(x)$ est du signe de $1 - \\ln(x)$ :\n' +
        '$$\n' +
        '1 - \\ln(x) > 0 \\iff \\ln(x) < 1 = \\ln(\\mathrm{e}) \\iff 0 < x < \\mathrm{e},\n' +
        '$$\n' +
        'et $f\'(x) = 0 \\iff x = \\mathrm{e}$, $f\'(x) < 0 \\iff x > \\mathrm{e}$.\n\n' +
        'Ainsi :\n' +
        '- $f$ est **strictement croissante** sur $]0\\,;\\, \\mathrm{e}]$ de $-\\infty$ à $f(\\mathrm{e}) = \\dfrac{\\ln(\\mathrm{e})}{\\mathrm{e}} = \\dfrac{1}{\\mathrm{e}}$ (en passant par $f(1) = 0$) ;\n' +
        '- $f$ est **strictement décroissante** sur $[\\mathrm{e}\\,;\\, +\\infty[$ de $\\dfrac{1}{\\mathrm{e}}$ vers $0$.\n\n' +
        'La fonction $f$ admet donc un **maximum absolu** sur $]0\\,;\\, +\\infty[$, atteint en $x = \\mathrm{e}$ et égal à **$\\dfrac{1}{\\mathrm{e}} \\approx 0{,}368$**.\n\n' +
        '**3. Comparaison rigoureuse de $\\mathrm{e}^\\pi$ et $\\pi^{\\mathrm{e}}$**\n\n' +
        'a) Comme $\\mathrm{e} < \\pi$ et que la fonction $f$ est **strictement décroissante** sur $[\\mathrm{e}\\,;\\, +\\infty[$, on a :\n' +
        '$$\n' +
        'f(\\pi) < f(\\mathrm{e}), \\qquad \\text{c’est-à-dire} \\qquad \\frac{\\ln(\\pi)}{\\pi} < \\frac{\\ln(\\mathrm{e})}{\\mathrm{e}}.\n' +
        '$$\n\n' +
        'b) Multiplions les deux membres par le réel strictement positif $\\pi\\mathrm{e}$ :\n' +
        '$$\n' +
        '\\mathrm{e}\\ln(\\pi) < \\pi\\ln(\\mathrm{e}) \\iff \\ln\\!\\left(\\pi^{\\mathrm{e}}\\right) < \\ln\\!\\left(\\mathrm{e}^\\pi\\right).\n' +
        '$$\n' +
        'Par croissance stricte de la fonction exponentielle sur $\\mathbb{R}$, on conclut :\n' +
        '$$\n' +
        '\\pi^{\\mathrm{e}} < \\mathrm{e}^\\pi.\n' +
        '$$\n' +
        '*(Vérification numérique : $\\pi^{\\mathrm{e}} \\approx 22{,}459 < 23{,}141 \\approx \\mathrm{e}^\\pi$ : c’était serré, mais l’analyse tranche sans aucune hésitation !)*\n\n' +
        '**4. Résolution de $m^n = n^m$ en entiers $1 \\le m < n$**\n\n' +
        'a) Pour tous $x > 0$ et $y > 0$, la fonction $\\ln$ étant strictement croissante (donc bijective) sur $]0\\,;\\, +\\infty[$ :\n' +
        '$$\n' +
        'x^y = y^x \\iff \\ln(x^y) = \\ln(y^x) \\iff y\\ln(x) = x\\ln(y) \\iff \\frac{\\ln(x)}{x} = \\frac{\\ln(y)}{y} \\iff f(x) = f(y)\n' +
        '$$\n' +
        '(en divisant par $xy > 0$).\n\n' +
        'b) Soient $m, n \\in \\mathbb{N}^*$ tels que $m < n$ et $m^n = n^m$, c’est-à-dire $f(m) = f(n)$.\n' +
        '- Si l’on avait $m < n \\le \\mathrm{e}$, alors par stricte croissance de $f$ sur $]0\\,;\\, \\mathrm{e}]$ on aurait $f(m) < f(n)$, impossible.\n' +
        '- Si l’on avait $\\mathrm{e} \\le m < n$, alors par stricte décroissance de $f$ sur $[\\mathrm{e}\\,;\\, +\\infty[$ on aurait $f(m) > f(n)$, impossible.\n\n' +
        'Par conséquent, $m$ et $n$ encadrent nécessairement $\\mathrm{e}$ : **$1 \\le m < \\mathrm{e} < n$**.\n' +
        'Puisque $2 < \\mathrm{e} < 3$, les seules valeurs entières possibles pour $m$ sont **$m = 1$** et **$m = 2$** :\n' +
        '- **Cas $m = 1$ :** $f(1) = 0$. Or pour tout $n > \\mathrm{e} > 1$, $\\ln(n) > 0$ donc $f(n) > 0 \\neq f(1)$ : aucune solution.\n' +
        '- **Cas $m = 2$ :** $f(2) = \\dfrac{\\ln(2)}{2} = \\dfrac{2\\ln(2)}{4} = \\dfrac{\\ln(2^2)}{4} = \\dfrac{\\ln(4)}{4} = f(4)$ !\n' +
        '  Puisque $f$ est strictement décroissante sur $[\\mathrm{e}\\,;\\, +\\infty[$, elle ne peut prendre la valeur $f(2)$ qu’une **seule** fois sur $]\\mathrm{e}\\,;\\, +\\infty[$ : la solution $n = 4$ est donc unique.\n\n' +
        'Conclusion : **$(2, 4)$** (soit $2^4 = 4^2 = 16$) est l’unique couple d’entiers naturels strictement ordonnés vérifiant $m^n = n^m$ !',
      agregNote:
        'La fonction $f(x) = \\frac{\\ln x}{x}$ est une célébrité mondiale ! Elle montre que $\\mathrm{e}$ est en quelque sorte la « base optimale » pour maximiser $x^{1/x}$ (puisque $x^{1/x} = \\mathrm{e}^{f(x)}$ atteint son maximum absolu en $x = \\mathrm{e}$), ce qui prouve en passant que pour **tout** réel $x > 0$ différent de $\\mathrm{e}$, on a $\\mathrm{e}^x > x^{\\mathrm{e}}$ !'
    },
    {
      id: 'ex-tle-6-5',
      level: 'tle-spe',
      chapterId: 'tle-6',
      title: 'Limite remarquable $\\lim_{n \\to +\\infty} \\left(1 + \\frac{1}{n}\\right)^n = \\mathrm{e}$ et vitesse de convergence (Défi Majorant / Prépa)',
      difficulty: 4,
      duration: '28 min',
      tags: ['Nombre e', 'Logarithme', 'Encadrement', 'Intérêts composés', 'Défi Majorant'],
      statement:
        'On considère la suite $(u_n)_{n \\ge 1}$ définie pour tout entier naturel $n \\ge 1$ par :\n' +
        '$$\n' +
        'u_n = \\left(1 + \\frac{1}{n}\\right)^n.\n' +
        '$$\n\n' +
        '1. **Limite de $(u_n)$ via le logarithme et un taux d’accroissement :**\n' +
        'a) Justifier que $u_n > 0$ pour tout $n \\ge 1$ et exprimer $\\ln(u_n)$ sous la forme d’un taux d’accroissement de la fonction $\\ln$ au voisinage de $1$.\n' +
        'b) En déduire $\\displaystyle\\lim_{n \\to +\\infty} \\ln(u_n)$, puis par continuité de la fonction exponentielle :\n' +
        '$$\n' +
        '\\lim_{n \\to +\\infty} \\left(1 + \\frac{1}{n}\\right)^n = \\mathrm{e}.\n' +
        '$$\n\n' +
        '2. **Généralisation (intérêts composés en continu) :** Soit $a \\in \\mathbb{R}$. Démontrer par la même méthode que (pour $n$ assez grand tel que $1 + \\dfrac{a}{n} > 0$) :\n' +
        '$$\n' +
        '\\lim_{n \\to +\\infty} \\left(1 + \\frac{a}{n}\\right)^n = \\mathrm{e}^a.\n' +
        '$$\n\n' +
        '3. **Encadrement quantitatif et vitesse de convergence (Passerelle Prépa) :**\n' +
        'a) En étudiant les variations sur $[0\\,;\\, +\\infty[$ des fonctions $g(x) = \\ln(1 + x) - x$ et $h(x) = \\ln(1 + x) - x + \\dfrac{x^2}{2}$, démontrer que :\n' +
        '$$\n' +
        '\\forall x \\ge 0, \\qquad x - \\frac{x^2}{2} \\le \\ln(1 + x) \\le x.\n' +
        '$$\n' +
        'b) En appliquant cet encadrement à $x = \\dfrac{1}{n}$, démontrer que pour tout $n \\ge 1$, $\\mathrm{e}\\cdot\\mathrm{e}^{-\\frac{1}{2n}} \\le u_n \\le \\mathrm{e}$, puis, à l’aide de l’inégalité classique $\\mathrm{e}^t \\ge 1 + t$ (valable pour tout $t \\in \\mathbb{R}$), prouver :\n' +
        '$$\n' +
        '\\forall n \\ge 1, \\qquad 0 \\le \\mathrm{e} - u_n \\le \\frac{\\mathrm{e}}{2n}.\n' +
        '$$\n' +
        'c) En admettant $\\mathrm{e} < 3$, en déduire un rang explicite $N$ à partir duquel $u_n$ approche $\\mathrm{e}$ à $10^{-3}$ près.',
      hints: [
        'Pour la question 1a, prenez le logarithme : $\\ln(u_n) = n\\ln\\!\\left(1 + \\dfrac{1}{n}\\right) = \\dfrac{\\ln\\!\\left(1 + \\frac{1}{n}\\right) - \\ln(1)}{\\frac{1}{n}}$ ! Lorsque $n \\to +\\infty$, $h = \\dfrac{1}{n} \\to 0$ et ce quotient tend vers $\\ln\'(1) = 1$ !',
        'Pour la question 3b, une fois obtenu $\\mathrm{e}\\cdot\\mathrm{e}^{-\\frac{1}{2n}} \\le u_n \\le \\mathrm{e}$, écrivez $0 \\le \\mathrm{e} - u_n \\le \\mathrm{e}\\left(1 - \\mathrm{e}^{-\\frac{1}{2n}}\\right)$, puis appliquez $\\mathrm{e}^t \\ge 1 + t$ à $t = -\\dfrac{1}{2n}$ pour majorer $1 - \\mathrm{e}^{-\\frac{1}{2n}}$ !'
      ],
      solution:
        '**1. Démonstration de $\\displaystyle\\lim_{n \\to +\\infty} \\left(1 + \\frac{1}{n}\\right)^n = \\mathrm{e}$**\n\n' +
        'a) Pour tout entier $n \\ge 1$, $1 + \\dfrac{1}{n} > 1 > 0$, donc $u_n = \\left(1 + \\dfrac{1}{n}\\right)^n > 0$. En passant au logarithme népérien et en utilisant $\\ln(1) = 0$ :\n' +
        '$$\n' +
        '\\ln(u_n) = n\\ln\\!\\left(1 + \\frac{1}{n}\\right) = \\frac{\\ln\\!\\left(1 + \\dfrac{1}{n}\\right) - \\ln(1)}{\\dfrac{1}{n}}.\n' +
        '$$\n\n' +
        'b) Posons $h = \\dfrac{1}{n}$. Lorsque $n \\to +\\infty$, on a $h \\to 0$ (avec $h > 0$). Or la fonction $\\ln$ est dérivable en $1$ avec $\\ln\'(1) = \\dfrac{1}{1} = 1$, donc :\n' +
        '$$\n' +
        '\\lim_{h \\to 0} \\frac{\\ln(1 + h) - \\ln(1)}{h} = \\ln\'(1) = 1.\n' +
        '$$\n' +
        'Par composition de limites, $\\displaystyle\\lim_{n \\to +\\infty} \\ln(u_n) = 1$.\n' +
        'Enfin, comme $u_n = \\mathrm{e}^{\\ln(u_n)}$ et que la fonction exponentielle est **continue en $1$**, on obtient :\n' +
        '$$\n' +
        '\\lim_{n \\to +\\infty} u_n = \\lim_{n \\to +\\infty} \\mathrm{e}^{\\ln(u_n)} = \\mathrm{e}^1 = \\mathrm{e}.\n' +
        '$$\n\n' +
        '**2. Généralisation : limite de $v_n = \\left(1 + \\dfrac{a}{n}\\right)^n$**\n\n' +
        '- **Cas $a = 0$ :** pour tout $n \\ge 1$, $v_n = 1^n = 1$, donc $\\lim_{n \\to +\\infty} v_n = 1 = \\mathrm{e}^0$.\n' +
        '- **Cas $a \\neq 0$ :** pour $n > |a|$, on a $1 + \\dfrac{a}{n} > 0$, donc $v_n > 0$ et :\n' +
        '$$\n' +
        '\\ln(v_n) = n\\ln\\!\\left(1 + \\frac{a}{n}\\right) = a \\cdot \\frac{\\ln\\!\\left(1 + \\dfrac{a}{n}\\right) - \\ln(1)}{\\dfrac{a}{n}}.\n' +
        '$$\n' +
        '  En posant $h = \\dfrac{a}{n} \\xrightarrow[n \\to +\\infty]{} 0$ (avec $h \\neq 0$), le taux d’accroissement tend vers $\\ln\'(1) = 1$, d’où $\\lim_{n \\to +\\infty} \\ln(v_n) = a \\times 1 = a$.\n' +
        '  Par continuité de $\\exp$ en $a$, **$\\displaystyle\\lim_{n \\to +\\infty} \\left(1 + \\frac{a}{n}\\right)^n = \\mathrm{e}^a$**.\n\n' +
        '**3. Encadrement quantitatif et vitesse de convergence**\n\n' +
        'a) Étudions $g(x) = \\ln(1 + x) - x$ et $h(x) = \\ln(1 + x) - x + \\dfrac{x^2}{2}$ sur $[0\\,;\\, +\\infty[$ (dérivables sur $[0\\,;\\, +\\infty[$ car $1 + x \\ge 1 > 0$) :\n' +
        '- $g\'(x) = \\dfrac{1}{1 + x} - 1 = \\dfrac{-x}{1 + x} \\le 0$ pour tout $x \\ge 0$. Donc $g$ est décroissante sur $[0\\,;\\, +\\infty[$, d’où $g(x) \\le g(0) = 0$, soit **$\\ln(1 + x) \\le x$**.\n' +
        '- $h\'(x) = \\dfrac{1}{1 + x} - 1 + x = \\dfrac{1 - (1 - x^2)}{1 + x} = \\dfrac{x^2}{1 + x} \\ge 0$ pour tout $x \\ge 0$. Donc $h$ est croissante sur $[0\\,;\\, +\\infty[$, d’où $h(x) \\ge h(0) = 0$, soit **$x - \\dfrac{x^2}{2} \\le \\ln(1 + x)$**.\n\n' +
        'Ainsi, pour tout $x \\ge 0$, **$x - \\dfrac{x^2}{2} \\le \\ln(1 + x) \\le x$**.\n\n' +
        'b) Appliquons cet encadrement à $x = \\dfrac{1}{n} > 0$, puis multiplions par $n > 0$ :\n' +
        '$$\n' +
        '\\frac{1}{n} - \\frac{1}{2n^2} \\le \\ln\\!\\left(1 + \\frac{1}{n}\\right) \\le \\frac{1}{n} \\implies 1 - \\frac{1}{2n} \\le \\ln(u_n) \\le 1.\n' +
        '$$\n' +
        'La fonction exponentielle étant strictement croissante sur $\\mathbb{R}$ :\n' +
        '$$\n' +
        '\\mathrm{e}^{1 - \\frac{1}{2n}} \\le u_n \\le \\mathrm{e} \\iff \\mathrm{e} \\cdot \\mathrm{e}^{-\\frac{1}{2n}} \\le u_n \\le \\mathrm{e}.\n' +
        '$$\n' +
        'On en déduit $0 \\le \\mathrm{e} - u_n \\le \\mathrm{e}\\left(1 - \\mathrm{e}^{-\\frac{1}{2n}}\\right)$. Or, en appliquant $\\mathrm{e}^t \\ge 1 + t$ à $t = -\\dfrac{1}{2n}$, on obtient :\n' +
        '$$\n' +
        '\\mathrm{e}^{-\\frac{1}{2n}} \\ge 1 - \\frac{1}{2n} \\iff 1 - \\mathrm{e}^{-\\frac{1}{2n}} \\le \\frac{1}{2n}.\n' +
        '$$\n' +
        'En multipliant par $\\mathrm{e} > 0$, il vient finalement pour tout entier $n \\ge 1$ :\n' +
        '$$\n' +
        '0 \\le \\mathrm{e} - u_n \\le \\frac{\\mathrm{e}}{2n}.\n' +
        '$$\n\n' +
        'c) Comme $\\mathrm{e} < 3$, on a $0 \\le \\mathrm{e} - u_n \\le \\dfrac{\\mathrm{e}}{2n} < \\dfrac{3}{2n}$. Il suffit donc de choisir $n$ tel que :\n' +
        '$$\n' +
        '\\frac{3}{2n} \\le 10^{-3} \\iff 2n \\ge 3\\,000 \\iff n \\ge 1\\,500.\n' +
        '$$\n' +
        'Dès le rang **$N = 1\\,500$**, $u_n$ approche $\\mathrm{e}$ à $10^{-3}$ près par défaut !',
      agregNote:
        'C’est exactement par cette limite que **Jacques Bernoulli** a découvert la constante $\\mathrm{e}$ en 1683 en étudiant les intérêts composés : un capital de $1$ € placé à $100\\,\\%$ par an capitalisé $n$ fois par an vaut $(1 + 1/n)^n$ € au bout d’un an, et ne peut jamais dépasser $\\mathrm{e} \\approx 2{,}718$ € même en capitalisant à chaque instant ! Notez aussi que la convergence en $\\frac{\\mathrm{e}}{2n}$ est très lente (il faut plus de $1\\,360$ termes pour $3$ décimales, contre seulement $6$ termes avec la série $\\sum \\frac{1}{k!}$ !).'
    }
  );
})();
