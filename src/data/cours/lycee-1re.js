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
    /* =========================================================================
       1re-1 : Second degré
       ========================================================================= */
    {
      id: '1re-1',
      level: '1re',
      number: 1,
      title: 'Second degré',
      subtitle: 'Forme canonique, discriminant Δ, racines, somme et produit, factorisation et signe du trinôme',
      duration: '4h30 d’étude',
      prerequisites: [
        'Identités remarquables et factorisation (2de)',
        'Fonction carré, parabole et résolution de $x^2 = a$ (2de)',
        'Tableaux de signes et tableaux de variations'
      ],
      objectives: [
        'Établir et exploiter la forme canonique $a(x - \\alpha)^2 + \\beta$ (démonstration exigible)',
        'Résoudre $ax^2 + bx + c = 0$ avec le discriminant $\\Delta$ ou par raccourci',
        'Factoriser un trinôme et utiliser somme et produit des racines',
        'Déterminer le signe d’un trinôme et résoudre inéquations et équations bicarrées'
      ],
      agregIntro: 'Le second degré revient partout en Spécialité : signe d’une dérivée, intersections géométriques, optimisation. Trois formes suffisent pour tout résoudre : la forme **développée**, la forme **canonique** (qui donne le sommet) et la forme **factorisée** (qui donne les racines et le signe).',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Fonction polynôme du second degré et forme canonique',
          blocks: [
            {
              type: 'definition',
              title: 'Fonction polynôme du second degré (trinôme)',
              content: 'Une **fonction polynôme du second degré** (ou trinôme) est une fonction $f$ définie sur $\\mathbb{R}$ par :\n\n$$f(x) = ax^2 + bx + c \\qquad \\text{avec } a, b, c \\in \\mathbb{R} \\text{ et } a \\neq 0$$\n\n**En clair** : $a \\neq 0$ garantit que le terme en $x^2$ existe bien (sinon la fonction est simplement affine).'
            },
            {
              type: 'theorem',
              title: 'Forme canonique et variations de la parabole',
              badge: 'Exigible',
              content: 'Tout trinôme $f(x) = ax^2 + bx + c$ ($a \\neq 0$) s’écrit de façon unique sous **forme canonique** :\n\n$$f(x) = a(x - \\alpha)^2 + \\beta \\qquad \\text{avec } \\alpha = -\\frac{b}{2a}, \\quad \\beta = f(\\alpha) = -\\frac{\\Delta}{4a}, \\quad \\Delta = b^2 - 4ac$$\n\n**En clair** : cette forme lit directement le **sommet** $S(\\alpha\\,;\\,\\beta)$ de la parabole (d’axe de symétrie $x = \\alpha$) et son orientation :\n- Si $a > 0$ : parabole tournée vers le haut, **minimum global** $\\beta$ atteint en $\\alpha$.\n- Si $a < 0$ : parabole tournée vers le bas, **maximum global** $\\beta$ atteint en $\\alpha$.'
            },
            {
              type: 'proof',
              title: 'Mise sous forme canonique complète',
              exigible: true,
              content: 'Soit $f(x) = ax^2 + bx + c$ avec $a \\neq 0$. On factorise d’abord par $a$ :\n\n$$f(x) = a\\left(x^2 + \\frac{b}{a}x + \\frac{c}{a}\\right)$$\n\nOn reconnaît le début d’un carré : $\\left(x + \\dfrac{b}{2a}\\right)^2 = x^2 + \\dfrac{b}{a}x + \\dfrac{b^2}{4a^2}$, donc $x^2 + \\dfrac{b}{a}x = \\left(x + \\dfrac{b}{2a}\\right)^2 - \\dfrac{b^2}{4a^2}$. En remplaçant :\n\n$$\\begin{aligned}\nf(x) &= a\\left[\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{b^2}{4a^2} + \\frac{c}{a}\\right] \\\\\n&= a\\left[\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{b^2 - 4ac}{4a^2}\\right] \\\\\n&= a\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{b^2 - 4ac}{4a}\n\\end{aligned}$$\n\nAvec $\\Delta = b^2 - 4ac$, $\\alpha = -\\dfrac{b}{2a}$ et $\\beta = -\\dfrac{\\Delta}{4a}$, on obtient $f(x) = a(x - \\alpha)^2 + \\beta$.\n\nOn vérifie $f(\\alpha) = \\beta$. Comme $(x - \\alpha)^2 \\ge 0$ pour tout $x \\in \\mathbb{R}$, la différence $f(x) - \\beta = a(x - \\alpha)^2$ garde le signe de $a$, ce qui prouve l’extremum en $\\alpha$ et les variations de $f$.'
            },
            {
              type: 'variation',
              title: 'Variations de f(x) = ax² + bx + c pour a > 0',
              x: ['-\\infty', '\\alpha = -\\frac{b}{2a}', '+\\infty'],
              rows: [
                {
                  label: '$f(x)$',
                  type: 'var',
                  points: [
                    { pos: 'top', val: '$+\\infty$' },
                    { pos: 'bottom', val: '$\\beta = f(\\alpha)$' },
                    { pos: 'top', val: '$+\\infty$' }
                  ]
                }
              ]
            },
            {
              type: 'variation',
              title: 'Variations de f(x) = ax² + bx + c pour a < 0',
              x: ['-\\infty', '\\alpha = -\\frac{b}{2a}', '+\\infty'],
              rows: [
                {
                  label: '$f(x)$',
                  type: 'var',
                  points: [
                    { pos: 'bottom', val: '$-\\infty$' },
                    { pos: 'top', val: '$\\beta = f(\\alpha)$' },
                    { pos: 'bottom', val: '$-\\infty$' }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Discriminant Δ et résolution de ax² + bx + c = 0',
          blocks: [
            {
              type: 'theorem',
              title: 'Résolution de ax² + bx + c = 0 dans R',
              badge: 'Fondamental',
              content: 'Soit $(E) : ax^2 + bx + c = 0$ ($a \\neq 0$) de **discriminant** $\\Delta = b^2 - 4ac$.\n\n**En clair** : le signe de $\\Delta$ indique le nombre d’intersections de la parabole avec l’axe des abscisses.\n\n- **Si $\\Delta > 0$** : **deux racines réelles distinctes** :\n$$x_1 = \\frac{-b - \\sqrt{\\Delta}}{2a} \\qquad \\text{et} \\qquad x_2 = \\frac{-b + \\sqrt{\\Delta}}{2a}$$\n- **Si $\\Delta = 0$** : une **unique racine réelle** (*racine double*) :\n$$x_0 = -\\frac{b}{2a}$$\n- **Si $\\Delta < 0$** : **aucune solution réelle** ($\\mathcal{S} = \\emptyset$).'
            },
            {
              type: 'proof',
              title: 'Résolution à partir de la forme canonique',
              exigible: true,
              content: 'Puisque $a \\neq 0$, la forme canonique donne :\n$$ax^2 + bx + c = 0 \\iff \\left(x + \\frac{b}{2a}\\right)^2 - \\frac{\\Delta}{4a^2} = 0 \\iff \\left(x + \\frac{b}{2a}\\right)^2 = \\frac{\\Delta}{4a^2}$$\nComme $4a^2 > 0$, le signe de $\\dfrac{\\Delta}{4a^2}$ est celui de $\\Delta$ :\n- **Si $\\Delta < 0$** : un carré ne peut pas être négatif, donc aucune solution réelle.\n- **Si $\\Delta = 0$** : $\\left(x + \\dfrac{b}{2a}\\right)^2 = 0 \\iff x = -\\dfrac{b}{2a}$.\n- **Si $\\Delta > 0$** : $\\sqrt{\\dfrac{\\Delta}{4a^2}} = \\dfrac{\\sqrt{\\Delta}}{2|a|}$, donc $x + \\dfrac{b}{2a} = \\pm \\dfrac{\\sqrt{\\Delta}}{2a}$, soit $x = \\dfrac{-b \\pm \\sqrt{\\Delta}}{2a}$.'
            },
            {
              type: 'method',
              title: 'Quand éviter le calcul de Δ',
              content: 'Avant de calculer $\\Delta$, testez ces 4 raccourcis plus rapides et plus sûrs :',
              steps: [
                '**$c = 0$** ($ax^2 + bx = 0$) : factoriser par $x$, soit $x(ax + b) = 0$.',
                '**$b = 0$** ($ax^2 + c = 0$) : isoler directement $x^2 = -\\dfrac{c}{a}$.',
                '**Identité remarquable** : par exemple $4x^2 - 12x + 9 = (2x - 3)^2 = 0$.',
                '**Racine évidente** ($\\pm 1, \\pm 2$) : si $a + b + c = 0$, alors $x_1 = 1$ et $x_2 = \\dfrac{c}{a}$ ; si $a - b + c = 0$, alors $x_1 = -1$ et $x_2 = -\\dfrac{c}{a}$.'
              ]
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Factorisation, somme et produit des racines',
          blocks: [
            {
              type: 'theorem',
              title: 'Factorisation et relations somme / produit (Viète)',
              badge: 'Exigible',
              content: 'Soit $f(x) = ax^2 + bx + c$ ($a \\neq 0$) de discriminant $\\Delta = b^2 - 4ac$.\n\n**1. Factorisation dans $\\mathbb{R}$** :\n- Si $\\Delta > 0$ (racines $x_1, x_2$) : $f(x) = a(x - x_1)(x - x_2)$.\n- Si $\\Delta = 0$ (racine double $x_0$) : $f(x) = a(x - x_0)^2$.\n- Si $\\Delta < 0$ : pas de factorisation de degré $1$ dans $\\mathbb{R}$.\n\n**2. Somme et produit des racines** (pour $\\Delta \\ge 0$, avec $x_1 = x_2$ si $\\Delta = 0$) :\n\n$$S = x_1 + x_2 = -\\frac{b}{a} \\qquad \\text{et} \\qquad P = x_1 x_2 = \\frac{c}{a}$$\n\n*Réciproquement*, deux réels ont pour somme $S$ et produit $P$ ssi ils sont racines de $X^2 - SX + P = 0$.'
            },
            {
              type: 'proof',
              title: 'Relations somme et produit des racines',
              exigible: true,
              content: 'Pour $\\Delta \\ge 0$, on développe la forme factorisée $f(x) = a(x - x_1)(x - x_2)$ :\n$$a(x - x_1)(x - x_2) = a\\bigl(x^2 - (x_1 + x_2)x + x_1 x_2\\bigr) = ax^2 - a(x_1 + x_2)x + a x_1 x_2$$\nEn identifiant les coefficients avec $ax^2 + bx + c$ (ou depuis $x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$) :\n$$\\begin{aligned}\nx_1 + x_2 &= \\frac{-b - \\sqrt{\\Delta} - b + \\sqrt{\\Delta}}{2a} = -\\frac{b}{a} \\\\\nx_1 x_2 &= \\frac{(-b)^2 - (\\sqrt{\\Delta})^2}{4a^2} = \\frac{b^2 - (b^2 - 4ac)}{4a^2} = \\frac{c}{a}\n\\end{aligned}$$\nAu passage, $\\alpha = -\\dfrac{b}{2a} = \\dfrac{x_1 + x_2}{2}$ est bien le **milieu** des deux racines (symétrie de la parabole).'
            },
            {
              type: 'warning',
              title: 'Ne jamais oublier le facteur a en factorisant',
              content: 'Écrire $2x^2 - 7x + 5 = (x - 1)\\left(x - \\frac{5}{2}\\right)$ est **faux** : il manque le coefficient dominant $a = 2$.\n\nForme exacte :\n$$2x^2 - 7x + 5 = \\mathbf{2}(x - 1)\\left(x - \\frac{5}{2}\\right) = (x - 1)(2x - 5)$$'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Signe du trinôme et interprétation graphique',
          blocks: [
            {
              type: 'theorem',
              title: 'Signe d’un trinôme ax² + bx + c',
              badge: 'Fondamental',
              content: '**En clair** : le signe de $f(x)$ est celui de $a$ presque partout ; il s’inverse uniquement entre deux racines distinctes.\n\n- **Si $\\Delta < 0$** : $f(x)$ ne s’annule jamais et garde **strictement le signe de $a$** sur $\\mathbb{R}$.\n- **Si $\\Delta = 0$** : $f(x)$ s’annule en $x_0 = -\\dfrac{b}{2a}$ et est **du signe de $a$** partout ailleurs.\n- **Si $\\Delta > 0$** (avec $x_1 < x_2$) : $f(x)$ est **du signe de $a$ à l’extérieur des racines** et **du signe de $-a$ entre les racines** ($]x_1\\,;\\,x_2[$).'
            },
            {
              type: 'variation',
              title: 'Signe du trinôme pour Δ > 0 (x₁ < x₂) et a > 0',
              x: ['-\\infty', 'x_1', 'x_2', '+\\infty'],
              rows: [
                { label: '$ax^2 + bx + c$', type: 'sign', values: ['+', '0', '-', '0', '+'] }
              ]
            },
            {
              type: 'svg',
              title: 'Les six configurations de la parabole y = ax² + bx + c selon a et Δ',
              caption: 'En haut : a > 0 (tournée vers le haut). En bas : a < 0 (tournée vers le bas). Colonnes : Δ > 0, Δ = 0, Δ < 0.',
              svg: '<svg viewBox="0 0 540 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Les 6 configurations d’une parabole selon a et Delta"><text x="72" y="18" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1e3a8a">Δ &gt; 0 (2 racines)</text><text x="234" y="18" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1e3a8a">Δ = 0 (1 racine)</text><text x="394" y="18" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1e3a8a">Δ &lt; 0 (0 racine)</text><text x="8" y="75" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#047857">a &gt; 0</text><text x="8" y="175" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#b91c1c">a &lt; 0</text><line x1="55" y1="82" x2="195" y2="82" stroke="#64748b" stroke-width="1.4"/><path d="M 75 34 Q 125 145, 175 34" fill="none" stroke="#1d4ed8" stroke-width="2.2"/><circle cx="96" cy="82" r="3.2" fill="#0f172a"/><circle cx="154" cy="82" r="3.2" fill="#0f172a"/><text x="68" y="74" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#047857">+</text><text x="121" y="102" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#b91c1c">−</text><text x="176" y="74" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#047857">+</text><line x1="215" y1="82" x2="355" y2="82" stroke="#64748b" stroke-width="1.4"/><path d="M 235 30 Q 285 134, 335 30" fill="none" stroke="#1d4ed8" stroke-width="2.2"/><circle cx="285" cy="82" r="3.2" fill="#0f172a"/><text x="235" y="74" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#047857">+</text><text x="330" y="74" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#047857">+</text><line x1="375" y1="82" x2="515" y2="82" stroke="#64748b" stroke-width="1.4"/><path d="M 395 26 Q 445 106, 495 26" fill="none" stroke="#1d4ed8" stroke-width="2.2"/><text x="441" y="54" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#047857">+</text><line x1="55" y1="168" x2="195" y2="168" stroke="#64748b" stroke-width="1.4"/><path d="M 75 216 Q 125 105, 175 216" fill="none" stroke="#b45309" stroke-width="2.2"/><circle cx="96" cy="168" r="3.2" fill="#0f172a"/><circle cx="154" cy="168" r="3.2" fill="#0f172a"/><text x="68" y="185" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#b91c1c">−</text><text x="121" y="156" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#047857">+</text><text x="176" y="185" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#b91c1c">−</text><line x1="215" y1="168" x2="355" y2="168" stroke="#64748b" stroke-width="1.4"/><path d="M 235 220 Q 285 116, 335 220" fill="none" stroke="#b45309" stroke-width="2.2"/><circle cx="285" cy="168" r="3.2" fill="#0f172a"/><text x="235" y="185" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#b91c1c">−</text><text x="330" y="185" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#b91c1c">−</text><line x1="375" y1="168" x2="515" y2="168" stroke="#64748b" stroke-width="1.4"/><path d="M 395 224 Q 445 144, 495 224" fill="none" stroke="#b45309" stroke-width="2.2"/><text x="441" y="205" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#b91c1c">−</text></svg>'
            },
            {
              type: 'example',
              title: 'Inéquation du second degré et équation bicarrée',
              statement: '1. Résoudre dans $\\mathbb{R}$ : $-2x^2 + 5x + 3 \\ge 0$.\n2. Résoudre dans $\\mathbb{R}$ : $x^4 - 5x^2 + 4 = 0$.',
              solution: '**1. Inéquation** : posons $P(x) = -2x^2 + 5x + 3$ ($a = -2 < 0$, $b = 5$, $c = 3$).\n$$\\Delta = 5^2 - 4(-2)(3) = 25 + 24 = 49 = 7^2 > 0$$\nRacines :\n$$x_1 = \\frac{-5 + 7}{-4} = -\\frac{1}{2} \\qquad \\text{et} \\qquad x_2 = \\frac{-5 - 7}{-4} = 3$$\n*Vérification* : $x_1 + x_2 = \\dfrac{5}{2} = -\\dfrac{b}{a}$ et $x_1 x_2 = -\\dfrac{3}{2} = \\dfrac{c}{a}$.\nComme $a < 0$, $P(x) \\ge 0$ **entre les racines** :\n$$\\mathcal{S}_1 = \\left[-\\frac{1}{2}\\,;\\,3\\right]$$\n\n**2. Équation bicarrée** : posons $X = x^2$ (avec **$X \\ge 0$**). L’équation devient :\n$$X^2 - 5X + 4 = 0$$\n$X_1 = 1$ est racine évidente ($1 - 5 + 4 = 0$), donc $X_2 = \\dfrac{c}{a} = 4$. Comme $1 \\ge 0$ et $4 \\ge 0$ :\n$$x^2 = 1 \\quad \\text{ou} \\quad x^2 = 4 \\iff x \\in \\{-2\\,;\\,-1\\,;\\,1\\,;\\,2\\}$$'
            },
            {
              type: 'agrege',
              title: 'Vers les nombres complexes et les polynômes',
              content: 'En Terminale Maths Expertes, le cas $\\Delta < 0$ admet deux racines complexes conjuguées $z_{1,2} = \\dfrac{-b \\pm i\\sqrt{-\\Delta}}{2a}$. Les relations de Viète ($z_1 + z_2 = -b/a$, $z_1 z_2 = c/a$) restent alors exactes et se généralisent en CPGE à tout polynôme scindé de degré $n$.'
            }
          ]
        }
      ],
      summary: [
        'Forme canonique : $a(x - \\alpha)^2 + \\beta$, sommet $S(\\alpha\\,;\\,\\beta)$ avec $\\alpha = -\\dfrac{b}{2a}$ et $\\beta = f(\\alpha) = -\\dfrac{\\Delta}{4a}$.',
        'Discriminant $\\Delta = b^2 - 4ac$ : $\\Delta > 0$ (2 racines $\\frac{-b \\pm \\sqrt{\\Delta}}{2a}$), $\\Delta = 0$ (racine double $-\\frac{b}{2a}$), $\\Delta < 0$ (0 racine réelle).',
        'Factorisation et Viète ($\\Delta \\ge 0$) : $a(x - x_1)(x - x_2)$, $x_1 + x_2 = -\\dfrac{b}{a}$ et $x_1 x_2 = \\dfrac{c}{a}$.',
        'Signe : du signe de $a$ partout, sauf **entre deux racines distinctes** (signe de $-a$).'
      ]
    },

    /* =========================================================================
       1re-2 : Dérivation
       ========================================================================= */
    {
      id: '1re-2',
      level: '1re',
      number: 2,
      title: 'Dérivation : nombre dérivé, tangente et règles de calcul',
      subtitle: 'Taux d’accroissement, nombre dérivé, équation de tangente, dérivées usuelles et opérations',
      duration: '4h30 d’étude',
      prerequisites: [
        'Fonctions de référence : carré, cube, inverse, racine carrée (2de)',
        'Équation réduite et pente d’une droite (2de)',
        'Calcul littéral, quantités conjuguées et fractions'
      ],
      objectives: [
        'Calculer un taux d’accroissement, $f\'(a)$ et l’équation de la tangente en $a$',
        'Démontrer les dérivées exigibles de $x^2$, $1/x$, $\\sqrt{x}$ et du produit $uv$',
        'Démontrer que $x \\mapsto |x|$ n’est pas dérivable en $0$',
        'Dériver sans erreur toute somme, produit, quotient et composée affine $g(ax + b)$'
      ],
      agregIntro: 'La dérivation mesure la pente exacte d’une courbe en un point. En rapprochant deux points $A$ et $M_h$ jusqu’à $h \\to 0$, la sécante devient la **tangente** et sa pente donne le **nombre dérivé $f\'(a)$**. Les démonstrations de ce chapitre sont des classiques exigibles.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Taux d’accroissement, nombre dérivé et équation de la tangente',
          blocks: [
            {
              type: 'definition',
              title: 'Taux d’accroissement et nombre dérivé en a',
              content: 'Soit $f$ définie sur un intervalle ouvert $I$ et $a \\in I$.\n\n**En clair** : le taux d’accroissement est la pente moyenne entre $a$ et $a + h$ ; en faisant tendre $h$ vers $0$, on lit la pente instantanée de la courbe en $a$.\n\n- Pour $h \\neq 0$ tel que $a + h \\in I$, le **taux d’accroissement** entre $a$ et $a + h$ vaut :\n$$\\tau_a(h) = \\frac{f(a + h) - f(a)}{h}$$\nC’est la pente de la **sécante** $(AM_h)$ reliant $A\\bigl(a\\,;\\,f(a)\\bigr)$ à $M_h\\bigl(a + h\\,;\\,f(a + h)\\bigr)$.\n- $f$ est **dérivable en $a$** si $\\tau_a(h)$ tend vers un **réel fini** $\\ell$ quand $h \\to 0$. Ce réel, noté **$f\'(a)$**, est le **nombre dérivé** en $a$ :\n$$f\'(a) = \\lim_{h \\to 0} \\frac{f(a + h) - f(a)}{h}$$'
            },
            {
              type: 'theorem',
              title: 'Équation réduite de la tangente',
              badge: 'Exigible',
              content: 'Si $f$ est dérivable en $a$, la courbe $\\mathcal{C}_f$ admet au point $A\\bigl(a\\,;\\,f(a)\\bigr)$ une **tangente** $T_a$ de pente $f\'(a)$, d’équation :\n\n$$T_a : \\quad y = f\'(a)(x - a) + f(a)$$\n\n**En clair** : la tangente est la droite qui épouse au plus près la courbe autour de $A$.'
            },
            {
              type: 'proof',
              title: 'Équation de la tangente T_a',
              exigible: true,
              content: 'La tangente $T_a$ n’est pas verticale et a pour pente $m = f\'(a)$, donc son équation est de la forme $y = f\'(a)x + p$.\n\nComme $A\\bigl(a\\,;\\,f(a)\\bigr) \\in T_a$, on a :\n$$f(a) = f\'(a) \\cdot a + p \\iff p = f(a) - a f\'(a)$$\nEn remplaçant $p$, on trouve :\n$$y = f\'(a)x + f(a) - a f\'(a) = f\'(a)(x - a) + f(a)$$'
            },
            {
              type: 'svg',
              title: 'De la sécante (AM_h) à la tangente T_a',
              caption: 'Quand h → 0, M_h glisse vers A sur C_f et la sécante pivote vers la tangente T_a de pente f’(a).',
              svg: '<svg viewBox="0 0 490 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sécante tendant vers la tangente en A"><defs><marker id="arr-1re2-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/></marker></defs><line x1="35" y1="195" x2="465" y2="195" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-1re2-1)"/><line x1="60" y1="215" x2="60" y2="18" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-1re2-1)"/><path d="M 85 182 Q 245 170, 420 32" fill="none" stroke="#1d4ed8" stroke-width="2.6"/><line x1="120" y1="185" x2="425" y2="85" stroke="#047857" stroke-width="2.2"/><line x1="150" y1="190" x2="415" y2="42" stroke="#b45309" stroke-width="1.7" stroke-dasharray="6 4"/><line x1="215" y1="154" x2="215" y2="195" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="350" y1="78" x2="350" y2="195" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="60" y1="154" x2="215" y2="154" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="60" y1="78" x2="350" y2="78" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/><circle cx="215" cy="154" r="4.5" fill="#047857"/><circle cx="350" cy="78" r="4.5" fill="#b45309"/><text x="200" y="143" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#047857">A</text><text x="330" y="66" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#b45309">M_h</text><text x="211" y="212" font-family="Georgia, serif" font-size="13" fill="#334155">a</text><text x="336" y="212" font-family="Georgia, serif" font-size="13" fill="#334155">a + h</text><text x="24" y="158" font-family="Georgia, serif" font-size="12" fill="#334155">f(a)</text><text x="10" y="82" font-family="Georgia, serif" font-size="12" fill="#334155">f(a+h)</text><text x="424" y="34" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#1d4ed8">C_f</text><text x="392" y="114" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#047857">Tangente T_a</text><text x="260" y="96" font-family="Inter, sans-serif" font-size="12" fill="#b45309">Sécante (AM_h)</text></svg>'
            },
            {
              type: 'proof',
              title: 'Non-dérivabilité de la fonction valeur absolue en 0',
              exigible: true,
              content: 'Pour $f(x) = |x|$ en $a = 0$ et $h \\neq 0$ :\n$$\\tau_0(h) = \\frac{|0 + h| - |0|}{h} = \\frac{|h|}{h}$$\n- **Si $h > 0$** : $|h| = h$, donc $\\tau_0(h) = 1 \\xrightarrow[h \\to 0^+]{} 1$.\n- **Si $h < 0$** : $|h| = -h$, donc $\\tau_0(h) = -1 \\xrightarrow[h \\to 0^-]{} -1$.\n\nLes limites à droite et à gauche diffèrent ($1 \\neq -1$), donc $\\tau_0(h)$ n’a pas de limite en $0$. Ainsi $x \\mapsto |x|$ n’est **pas dérivable en $0$** (point anguleux en $O$).'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Dérivées des fonctions usuelles (démonstrations exigibles)',
          blocks: [
            {
              type: 'theorem',
              title: 'Tableau des dérivées des fonctions de référence',
              badge: 'Exigible',
              content: '| Fonction $f(x)$ | Domaine $D_f$ | Dérivabilité $D_{f\'}$ | Dérivée $f\'(x)$ |\n|---|---|---|---|\n| $k$ (constante) | $\\mathbb{R}$ | $\\mathbb{R}$ | $0$ |\n| $x$ | $\\mathbb{R}$ | $\\mathbb{R}$ | $1$ |\n| $ax + b$ | $\\mathbb{R}$ | $\\mathbb{R}$ | $a$ |\n| $x^2$ | $\\mathbb{R}$ | $\\mathbb{R}$ | $2x$ |\n| $x^n$ ($n \\in \\mathbb{N}^*$) | $\\mathbb{R}$ | $\\mathbb{R}$ | $n x^{n-1}$ |\n| $\\dfrac{1}{x}$ | $\\mathbb{R}^*$ | $\\mathbb{R}^*$ | $-\\dfrac{1}{x^2}$ |\n| $\\dfrac{1}{x^n} = x^{-n}$ ($n \\in \\mathbb{N}^*$) | $\\mathbb{R}^*$ | $\\mathbb{R}^*$ | $-\\dfrac{n}{x^{n+1}}$ |\n| $\\sqrt{x}$ | $[0\\,;\\,+\\infty[$ | **$]0\\,;\\,+\\infty[$** | $\\dfrac{1}{2\\sqrt{x}}$ |'
            },
            {
              type: 'proof',
              title: 'Dérivées exigibles de x², 1/x et √x',
              exigible: true,
              content: '**1. Carré $f(x) = x^2$ en tout $a \\in \\mathbb{R}$** ($h \\neq 0$) :\n$$\\frac{(a + h)^2 - a^2}{h} = \\frac{2ah + h^2}{h} = 2a + h \\xrightarrow[h \\to 0]{} 2a$$\nDonc $f$ est dérivable sur $\\mathbb{R}$ et $f\'(x) = 2x$.\n\n**2. Inverse $g(x) = \\dfrac{1}{x}$ en tout $a \\in \\mathbb{R}^*$** ($h \\neq 0$, $a + h \\neq 0$) :\n$$\\frac{\\frac{1}{a + h} - \\frac{1}{a}}{h} = \\frac{a - (a + h)}{h\\,a(a + h)} = \\frac{-1}{a(a + h)} \\xrightarrow[h \\to 0]{} -\\frac{1}{a^2}$$\nDonc $g$ est dérivable sur $\\mathbb{R}^*$ et $g\'(x) = -\\dfrac{1}{x^2}$.\n\n**3. Racine carrée $r(x) = \\sqrt{x}$** :\n- **En $a > 0$** : on multiplie par la quantité conjuguée $\\sqrt{a + h} + \\sqrt{a} > 0$ :\n$$\\frac{\\sqrt{a + h} - \\sqrt{a}}{h} = \\frac{(a + h) - a}{h(\\sqrt{a + h} + \\sqrt{a})} = \\frac{1}{\\sqrt{a + h} + \\sqrt{a}} \\xrightarrow[h \\to 0]{} \\frac{1}{2\\sqrt{a}}$$\nDonc $r$ est dérivable sur $]0\\,;\\,+\\infty[$ et $r\'(x) = \\dfrac{1}{2\\sqrt{x}}$.\n- **En $a = 0$** ($h > 0$) : $\\dfrac{\\sqrt{h} - 0}{h} = \\dfrac{1}{\\sqrt{h}} \\xrightarrow[h \\to 0^+]{} +\\infty$ (limite infinie). Donc $r$ n’est **pas dérivable en $0$** (demi-tangente verticale).'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Règles opératoires de dérivation',
          blocks: [
            {
              type: 'theorem',
              title: 'Opérations sur les fonctions dérivables',
              badge: 'Exigible',
              content: 'Soient $u$ et $v$ dérivables sur un intervalle $I$, et $k \\in \\mathbb{R}$.\n\n**En clair** : la dérivée se distribue sur une somme, mais obéit à des formules précises pour un produit, un quotient ou une composée affine.\n\n- **Somme** : $(u + v)\' = u\' + v\'$\n- **Produit par un réel** : $(ku)\' = k u\'$\n- **Produit** : $(uv)\' = u\'v + uv\'$\n- **Inverse** ($v$ ne s’annulant pas sur $I$) : $\\left(\\dfrac{1}{v}\\right)\' = -\\dfrac{v\'}{v^2}$\n- **Quotient** ($v$ ne s’annulant pas sur $I$) : $\\left(\\dfrac{u}{v}\\right)\' = \\dfrac{u\'v - uv\'}{v^2}$\n- **Composée affine** : si $g$ est dérivable sur $J$ et $ax + b \\in J$ pour tout $x \\in I$, alors $f(x) = g(ax + b)$ est dérivable sur $I$ et :\n$$f\'(x) = a \\, g\'(ax + b)$$'
            },
            {
              type: 'proof',
              title: 'Dérivée d’un produit (uv)’ = u’v + uv’ et du quotient',
              exigible: true,
              content: '**1. Produit $uv$ en $a \\in I$** : on ajoute et retranche $u(a)v(a + h)$ au numérateur :\n$$\\begin{aligned}\n\\frac{u(a + h)v(a + h) - u(a)v(a)}{h} &= \\frac{u(a + h)v(a + h) - u(a)v(a + h) + u(a)v(a + h) - u(a)v(a)}{h} \\\\\n&= \\frac{u(a + h) - u(a)}{h}\\,v(a + h) + u(a)\\,\\frac{v(a + h) - v(a)}{h}\n\\end{aligned}$$\nComme $v$ est dérivable en $a$, $v(a + h) = v(a) + h\\,\\dfrac{v(a + h) - v(a)}{h} \\xrightarrow[h \\to 0]{} v(a)$. En passant à la limite quand $h \\to 0$ :\n$$\\frac{u(a + h)v(a + h) - u(a)v(a)}{h} \\xrightarrow[h \\to 0]{} u\'(a)v(a) + u(a)v\'(a)$$\n\n**2. Quotient $\\dfrac{u}{v}$** : on écrit $\\dfrac{u}{v} = u \\times \\dfrac{1}{v}$, puis on applique les règles du produit et de l’inverse :\n$$\\left(\\frac{u}{v}\\right)\' = u\'\\cdot\\frac{1}{v} + u\\cdot\\left(-\\frac{v\'}{v^2}\\right) = \\frac{u\'v - uv\'}{v^2}$$'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Calcul pratique, exemples résolus et vigilances',
          blocks: [
            {
              type: 'example',
              title: 'Calculs de dérivées et équation de tangente',
              statement: '1. Dériver $f(x) = \\dfrac{2x - 1}{x^2 + 3}$ sur $\\mathbb{R}$, puis donner l’équation de la tangente $T_1$ en $x = 1$.\n2. Dériver $g(x) = (3x - 2)\\sqrt{x}$ sur $]0\\,;\\,+\\infty[$ sous forme d’un unique quotient.',
              solution: '**1.** Comme $x^2 + 3 \\ge 3 > 0$, $f$ est dérivable sur $\\mathbb{R}$. Avec $u(x) = 2x - 1$ ($u\'(x) = 2$) et $v(x) = x^2 + 3$ ($v\'(x) = 2x$) :\n$$f\'(x) = \\frac{2(x^2 + 3) - (2x - 1)(2x)}{(x^2 + 3)^2} = \\frac{-2x^2 + 2x + 6}{(x^2 + 3)^2}$$\nEn $a = 1$ : $f(1) = \\dfrac{1}{4}$ et $f\'(1) = \\dfrac{6}{16} = \\dfrac{3}{8}$. Donc :\n$$T_1 : \\quad y = \\frac{3}{8}(x - 1) + \\frac{1}{4} = \\frac{3}{8}x - \\frac{1}{8}$$\n\n**2.** Sur $]0\\,;\\,+\\infty[$ ($\\sqrt{x}$ n’est pas dérivable en $0$), par la règle du produit :\n$$g\'(x) = 3\\sqrt{x} + (3x - 2)\\frac{1}{2\\sqrt{x}} = \\frac{6x + 3x - 2}{2\\sqrt{x}} = \\frac{9x - 2}{2\\sqrt{x}}$$'
            },
            {
              type: 'warning',
              title: 'Trois fautes à bannir en dérivation',
              content: '- **$(uv)\' \\neq u\'v\'$** : utiliser systématiquement $u\'v + uv\'$.\n- **Garder $v(x)^2$ factorisé** au dénominateur d’un quotient : déjà positif, inutile de le développer.\n- **Distinguer $D_f$ et $D_{f\'}$** : $\\sqrt{x}$ est définie sur $[0\\,;\\,+\\infty[$ mais dérivable seulement sur $]0\\,;\\,+\\infty[$.'
            },
            {
              type: 'agrege',
              title: 'Approximation affine et méthode d’Euler',
              content: 'Dire que $f$ est dérivable en $a$ équivaut à écrire l’**approximation affine** :\n$$f(a + h) = f(a) + f\'(a)h + h\\,\\varepsilon(h) \\qquad \\text{avec } \\lim_{h \\to 0} \\varepsilon(h) = 0$$\nPrès de $a$, on a donc $f(a + h) \\approx f(a) + f\'(a)h$ : c’est le cœur de la **méthode d’Euler** (et des développements limités en prépa).'
            }
          ]
        }
      ],
      summary: [
        'Nombre dérivé : $f\'(a) = \\lim_{h \\to 0} \\dfrac{f(a+h)-f(a)}{h}$ ; tangente en $a$ : $y = f\'(a)(x - a) + f(a)$.',
        'Dérivées usuelles : $(x^n)\' = nx^{n-1}$, $(1/x)\' = -1/x^2$, $(\\sqrt{x})\' = \\dfrac{1}{2\\sqrt{x}}$ sur $]0\\,;\\,+\\infty[$ ($\\sqrt{x}$ et $|x|$ non dérivables en $0$).',
        'Opérations : $(uv)\' = u\'v + uv\'$, $(u/v)\' = \\dfrac{u\'v - uv\'}{v^2}$, $(g(ax+b))\' = a g\'(ax+b)$.',
        'Réflexe calcul : ne jamais développer $v^2$, simplifier et factoriser le numérateur.'
      ]
    },

    /* =========================================================================
       1re-3 : Applications de la dérivation
       ========================================================================= */
    {
      id: '1re-3',
      level: '1re',
      number: 3,
      title: 'Applications de la dérivation',
      subtitle: 'Lien signe de f’ / variations de f, extremums locaux, études complètes et optimisation',
      duration: '4h d’étude',
      prerequisites: [
        'Calcul de dérivées et équations de tangentes (chapitre 2)',
        'Signe d’une expression affine et d’un trinôme (chapitre 1)',
        'Tableaux de signes et tableaux de variations'
      ],
      objectives: [
        'Relier le signe de $f\'$ sur un intervalle au sens de variation de $f$',
        'Identifier et justifier les extremums locaux',
        'Mener une étude complète de fonction avec tableau de variations',
        'Résoudre un problème d’optimisation et prouver des inégalités par dérivation'
      ],
      agregIntro: 'Ce chapitre met la dérivation en action : le signe de $f\'$ suffit à trouver les variations de $f$, ses extremums et à prouver des inégalités. Gardez deux réflexes en tête : travailler **sur un intervalle** et vérifier le **changement de signe** de $f\'$ pour un extremum.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Lien entre signe de la dérivée et sens de variation',
          blocks: [
            {
              type: 'theorem',
              title: 'Signe de f’ et variations de f sur un intervalle',
              badge: 'Fondamental',
              content: 'Soit $f$ dérivable sur un **intervalle** $I$.\n\n**En clair** : pente positive ($f\' \\ge 0$) signifie que la courbe monte ; pente négative ($f\' \\le 0$) signifie qu’elle descend.\n\n- $f$ est **croissante** sur $I \\iff \\forall x \\in I,\\; f\'(x) \\ge 0$.\n- $f$ est **décroissante** sur $I \\iff \\forall x \\in I,\\; f\'(x) \\le 0$.\n- $f$ est **constante** sur $I \\iff \\forall x \\in I,\\; f\'(x) = 0$.\n- **Monotonie stricte** : si $f\'(x) > 0$ (resp. $< 0$) sur $I$, sauf éventuellement en un nombre fini de points où $f\'$ s’annule, alors $f$ est **strictement croissante** (resp. **strictement décroissante**) sur $I$.'
            },
            {
              type: 'warning',
              title: 'Toujours raisonner sur un intervalle',
              content: '- Pour $f(x) = \\dfrac{1}{x}$, on a $f\'(x) = -\\dfrac{1}{x^2} < 0$ sur $\\mathbb{R}^*$, mais $f$ **n’est pas décroissante sur $\\mathbb{R}^*$** ($-1 < 1$ et $f(-1) < f(1)$). Il faut écrire : strictement décroissante **sur $]-\\infty\\,;\\,0[$ et sur $]0\\,;\\,+\\infty[$**.\n- De même, $f\' = 0$ sur deux intervalles disjoints autorise deux constantes différentes.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Extremums locaux et tangentes horizontales',
          blocks: [
            {
              type: 'definition',
              title: 'Extremum local',
              content: 'Soit $f$ définie sur un intervalle $I$ et $c \\in I$. On dit que $f(c)$ est un **maximum local** (resp. **minimum local**) s’il existe un intervalle ouvert $J$ contenant $c$ tel que pour tout $x \\in I \\cap J$, $f(x) \\le f(c)$ (resp. $f(x) \\ge f(c)$).\n\n**En clair** : c’est un sommet ou un creux quand on zoome autour de $c$.'
            },
            {
              type: 'theorem',
              title: 'Caractérisation des extremums locaux (Fermat)',
              badge: 'Fondamental',
              content: 'Soit $f$ dérivable sur un **intervalle ouvert** $I$ et $c \\in I$.\n\n**En clair** : au sommet d’une bosse ou au fond d’un creux, la tangente est horizontale ($f\'(c) = 0$) et la pente change de signe.\n\n- **Condition nécessaire** : si $f$ admet un extremum local en $c$, alors $f\'(c) = 0$ (**tangente horizontale** en $c$).\n- **Condition suffisante** : si $f\'$ s’annule en $c$ **en changeant de signe**, alors $f$ admet un extremum local en $c$ (de $+$ vers $-$ : **maximum local** ; de $-$ vers $+$ : **minimum local**).'
            },
            {
              type: 'warning',
              title: 'f’(c) = 0 seul ne garantit pas un extremum',
              content: 'Contre-exemple classique : $f(x) = x^3$ sur $\\mathbb{R}$. Sa dérivée $f\'(x) = 3x^2 \\ge 0$ s’annule en $0$ **sans changer de signe**.\n\nLa fonction cube est strictement croissante sur $\\mathbb{R}$ et n’a aucun extremum en $0$ (la tangente traverse la courbe : c’est un *point d’inflexion*).'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Protocole d’étude complète et tableaux de variations',
          blocks: [
            {
              type: 'method',
              title: 'Étudier les variations d’une fonction en 5 étapes',
              steps: [
                'Préciser $D_f$ et $D_{f\'}$ (en justifiant : polynôme, quotient à dénominateur non nul, etc.).',
                'Calculer $f\'(x)$ et la **factoriser** (ou la mettre sous un unique quotient à numérateur factorisé).',
                'Déterminer le **signe de $f\'(x)$** (signe affine, trinôme, facteurs strictement positifs comme un carré ou $e^x$).',
                'Dresser le **tableau de variations** complet : signe de $f\'$, flèches, doubles barres éventuelles et valeurs exactes des extremums.',
                'Conclure par une phrase claire donnant intervalles de monotonie et extremums.'
              ]
            },
            {
              type: 'prose',
              content: '**Exemple 1 (Polynôme de degré 3)** : $f(x) = x^3 - 3x + 1$ est dérivable sur $\\mathbb{R}$ et $f\'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$. Sa dérivée s’annule en $-1$ et $1$ en changeant de signe ($a = 3 > 0$), avec $f(-1) = 3$ et $f(1) = -1$.'
            },
            {
              type: 'variation',
              title: 'Variations de f(x) = x³ − 3x + 1 sur R',
              x: ['-\\infty', '-1', '1', '+\\infty'],
              rows: [
                { label: "$f'(x)$", type: 'sign', values: ['+', '0', '-', '0', '+'] },
                {
                  label: '$f(x)$',
                  type: 'var',
                  points: [
                    { pos: 'bottom', val: '$-\\infty$' },
                    { pos: 'top', val: '$3$' },
                    { pos: 'bottom', val: '$-1$' },
                    { pos: 'top', val: '$+\\infty$' }
                  ]
                }
              ]
            },
            {
              type: 'prose',
              content: '**Exemple 2 (Fonction rationnelle avec valeur interdite)** : $g(x) = \\dfrac{x^2 + 1}{x} = x + \\dfrac{1}{x}$ est dérivable sur $\\mathbb{R}^*$ et $g\'(x) = 1 - \\dfrac{1}{x^2} = \\dfrac{(x - 1)(x + 1)}{x^2}$, du signe de $(x - 1)(x + 1)$ car $x^2 > 0$. Maximum local $g(-1) = -2$, minimum local $g(1) = 2$.'
            },
            {
              type: 'variation',
              title: 'Variations de g(x) = (x² + 1) / x sur R*',
              x: ['-\\infty', '-1', '0', '1', '+\\infty'],
              rows: [
                { label: "$g'(x)$", type: 'sign', values: ['+', '0', '-', '||', '-', '0', '+'] },
                {
                  label: '$g(x)$',
                  type: 'var',
                  points: [
                    { pos: 'bottom', val: '$-\\infty$' },
                    { pos: 'top', val: '$-2$' },
                    { pos: 'mid', doubleBar: true, leftPos: 'bottom', leftVal: '$-\\infty$', rightPos: 'top', rightVal: '$+\\infty$' },
                    { pos: 'bottom', val: '$2$' },
                    { pos: 'top', val: '$+\\infty$' }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Problèmes d’optimisation et démonstration d’inégalités',
          blocks: [
            {
              type: 'example',
              title: 'Optimisation : boîte de volume maximal',
              statement: 'Dans une feuille carrée de côté $12\\text{ cm}$, on découpe aux quatre coins un carré de côté $x$ (en cm), puis on replie les bords pour former une boîte sans couvercle. Quelle valeur de $x$ maximise le volume $V(x)$ et quel est ce volume maximal ?',
              solution: '**1. Modélisation** : il faut $x \\ge 0$ et $12 - 2x \\ge 0$, donc $x \\in [0\\,;\\,6]$. La base est un carré de côté $12 - 2x$ et la hauteur vaut $x$ :\n$$V(x) = x(12 - 2x)^2 = 4x^3 - 48x^2 + 144x$$\n\n**2. Dérivée et signe** : polynôme dérivable sur $[0\\,;\\,6]$ :\n$$V\'(x) = 12x^2 - 96x + 144 = 12(x^2 - 8x + 12) = 12(x - 2)(x - 6)$$\nSur $[0\\,;\\,6]$ :\n- sur $[0\\,;\\,2[$, $x - 2 < 0$ et $x - 6 < 0$, donc $V\'(x) > 0$ ;\n- sur $]2\\,;\\,6[$, $x - 2 > 0$ et $x - 6 < 0$, donc $V\'(x) < 0$.\n\n**3. Conclusion** : $V$ croît sur $[0\\,;\\,2]$ puis décroît sur $[2\\,;\\,6]$. Le **volume maximal** est atteint pour $x = 2\\text{ cm}$ et vaut :\n$$V(2) = 2 \\times (12 - 4)^2 = 128\\text{ cm}^3$$'
            },
            {
              type: 'agrege',
              title: 'Prouver une inégalité et théorème des accroissements finis',
              content: '- **Inégalité par dérivation** : pour prouver $u(x) \\ge v(x)$ sur $I$, étudiez les variations de $d(x) = u(x) - v(x)$ et montrez que son minimum est $\\ge 0$ (ex. $g(x) = x + \\frac{1}{x} \\ge 2$ pour $x > 0$).\n- **Vers la prépa** : le lien entre $f\' \\ge 0$ et la croissance de $f$ se démontre en CPGE via le **théorème de Rolle** et le **théorème des accroissements finis** : $f(b) - f(a) = f\'(c)(b - a)$ pour un $c \\in ]a\\,;\\,b[$.'
            }
          ]
        }
      ],
      summary: [
        'Sur un **intervalle** $I$ : $f\' \\ge 0 \\iff f$ croissante ; $f\' \\le 0 \\iff f$ décroissante ; $f\' = 0 \\iff f$ constante.',
        'Extremum local en $c$ intérieur à $I$ : $f\'(c) = 0$ est nécessaire ; $f\'$ s’annule **en changeant de signe** est suffisant.',
        'Toujours factoriser $f\'(x)$ avant son étude de signe et marquer les doubles barres aux valeurs interdites.',
        'Pour prouver $u(x) \\ge v(x)$, étudier les variations de $d(x) = u(x) - v(x)$.'
      ]
    },

    /* =========================================================================
       1re-4 : Fonction exponentielle
       ========================================================================= */
    {
      id: '1re-4',
      level: '1re',
      number: 4,
      title: 'Fonction exponentielle',
      subtitle: 'Existence et unicité (f’=f, f(0)=1), relation fonctionnelle, signe, variations, équations et inéquations',
      duration: '4h d’étude',
      prerequisites: [
        'Dérivation : produit, quotient, dérivée de $g(ax + b)$ (chapitre 2)',
        'Dérivée nulle et fonction constante sur un intervalle (chapitre 3)',
        'Calcul sur les puissances (2de)'
      ],
      objectives: [
        'Connaître la définition par $f\' = f$ et $f(0) = 1$ et démontrer l’unicité et la non-nullité',
        'Démontrer $\\exp(a + b) = \\exp(a)\\exp(b)$ et manipuler les règles sur $e^x$',
        'Connaître le signe ($e^x > 0$), les variations, la tangente en $0$ et dériver $e^{ax+b}$',
        'Résoudre équations/inéquations exponentielles et étudier des fonctions contenant $e^x$'
      ],
      agregIntro: 'L’exponentielle modélise tous les phénomènes à croissance ou décroissance proportionnelle : radioactivité, circuits RC, populations. Elle repose sur deux seules conditions — $f\' = f$ et $f(0) = 1$ — dont découlent toutes ses propriétés algébriques et analytiques.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Existence, unicité et non-nullité de la fonction exponentielle',
          blocks: [
            {
              type: 'theorem',
              title: 'Existence et unicité de la fonction exponentielle',
              badge: 'Exigible',
              content: 'Il existe une **unique** fonction $f$ dérivable sur $\\mathbb{R}$ telle que :\n\n$$f\' = f \\qquad \\text{et} \\qquad f(0) = 1$$\n\nCette fonction est la **fonction exponentielle**, notée $\\exp$.\n\n**En clair** : elle vaut $1$ en $0$ et sa pente en tout point est égale à sa propre valeur *(l’existence est admise ; l’unicité et la non-nullité sont exigibles)*.'
            },
            {
              type: 'proof',
              title: 'Non-nullité et unicité de la fonction exponentielle',
              exigible: true,
              content: '**Étape 1 : $f(x)f(-x) = 1$ et $f$ ne s’annule jamais.**\nPosons $\\varphi(x) = f(x)f(-x)$ sur $\\mathbb{R}$. La dérivée de $x \\mapsto f(-x)$ est $-f\'(-x) = -f(-x)$ (composée affine $a = -1$). Par dérivation d’un produit :\n$$\\varphi\'(x) = f\'(x)f(-x) + f(x)\\bigl(-f\'(-x)\\bigr) = f(x)f(-x) - f(x)f(-x) = 0$$\nSur l’intervalle $\\mathbb{R}$, $\\varphi$ est constante, donc :\n$$\\forall x \\in \\mathbb{R}, \\quad f(x)f(-x) = \\varphi(0) = f(0)^2 = 1$$\nEn particulier, **$f(x) \\neq 0$** pour tout $x \\in \\mathbb{R}$ (sinon le produit vaudrait $0 \\neq 1$).\n\n**Étape 2 : unicité.**\nSoient $f$ et $g$ dérivables sur $\\mathbb{R}$ vérifiant $f\' = f$, $f(0) = 1$, $g\' = g$, $g(0) = 1$. Posons $h(x) = \\dfrac{g(x)}{f(x)} = g(x)f(-x)$ (licite car $f$ ne s’annule pas). Alors :\n$$h\'(x) = g\'(x)f(-x) + g(x)\\bigl(-f\'(-x)\\bigr) = g(x)f(-x) - g(x)f(-x) = 0$$\nDonc $h$ est constante sur $\\mathbb{R}$ égale à $h(0) = g(0)f(0) = 1$, d’où $g(x) = f(x)$ pour tout $x \\in \\mathbb{R}$.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Relation fonctionnelle et notation eˣ',
          blocks: [
            {
              type: 'theorem',
              title: 'Relation fonctionnelle fondamentale',
              badge: 'Exigible',
              content: 'Pour tous réels $a$ et $b$ :\n\n$$\\exp(a + b) = \\exp(a)\\,\\exp(b)$$\n\n**En clair** : l’exponentielle transforme une **somme** dans l’exposant en **produit**, exactement comme les puissances.\n\nEn posant $e = \\exp(1) \\approx 2{,}71828$, on note $\\exp(x) = e^x$. Pour tous $a, b \\in \\mathbb{R}$ et $n \\in \\mathbb{Z}$ :\n\n$$e^0 = 1, \\quad e^{a+b} = e^a e^b, \\quad e^{-a} = \\frac{1}{e^a}, \\quad e^{a-b} = \\frac{e^a}{e^b}, \\quad (e^a)^n = e^{na}$$'
            },
            {
              type: 'proof',
              title: 'Relation fonctionnelle exp(a + b) = exp(a) exp(b)',
              exigible: true,
              content: 'Fixons $b \\in \\mathbb{R}$ et posons $\\psi(x) = \\exp(x + b)\\exp(-x)$ sur $\\mathbb{R}$.\nComme $\\bigl(\\exp(x + b)\\bigr)\' = \\exp(x + b)$ et $\\bigl(\\exp(-x)\\bigr)\' = -\\exp(-x)$, on a pour tout $x \\in \\mathbb{R}$ :\n$$\\psi\'(x) = \\exp(x + b)\\exp(-x) - \\exp(x + b)\\exp(-x) = 0$$\nSur l’intervalle $\\mathbb{R}$, $\\psi$ est constante et vaut $\\psi(0) = \\exp(b)\\exp(0) = \\exp(b)$ :\n$$\\forall x \\in \\mathbb{R},\\quad \\exp(x + b)\\exp(-x) = \\exp(b)$$\nEn multipliant par $\\exp(x)$ et sachant que $\\exp(-x)\\exp(x) = 1$, on obtient $\\exp(x + b) = \\exp(x)\\exp(b)$, soit pour $x = a$ : $\\exp(a + b) = \\exp(a)\\exp(b)$.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Signe, variations, courbe et dérivation de e^(ax+b)',
          blocks: [
            {
              type: 'theorem',
              title: 'Stricte positivité, variations et dérivée de e^(ax+b)',
              badge: 'Fondamental',
              content: '**En clair** : $e^x$ est toujours strictement positive et croît très rapidement vers $+\\infty$.\n\n- **Signe** : pour tout $x \\in \\mathbb{R}$, $\\mathbf{e^x > 0}$.\n- **Variations** : comme $(e^x)\' = e^x > 0$, $\\exp$ est **strictement croissante** sur $\\mathbb{R}$.\n- **Tangente en $0$** : équation $y = x + 1$, toujours sous la courbe ($\\forall x \\in \\mathbb{R},\\; e^x \\ge x + 1$).\n- **Composée affine** : pour tous $a, b \\in \\mathbb{R}$, $f(x) = e^{ax+b}$ est dérivable sur $\\mathbb{R}$ et :\n$$f\'(x) = a\\,e^{ax+b}$$'
            },
            {
              type: 'proof',
              title: 'Stricte positivité et inégalité eˣ ≥ x + 1',
              exigible: true,
              content: '**1. Stricte positivité** : par la relation fonctionnelle, pour tout $x \\in \\mathbb{R}$ :\n$$e^x = e^{\\frac{x}{2} + \\frac{x}{2}} = \\left(e^{\\frac{x}{2}}\\right)^2 \\ge 0$$\nComme $\\exp$ ne s’annule jamais sur $\\mathbb{R}$, on conclut $e^x > 0$ pour tout $x \\in \\mathbb{R}$.\n\n**2. Inégalité $e^x \\ge x + 1$** : posons $d(x) = e^x - x - 1$ sur $\\mathbb{R}$. Alors $d\'(x) = e^x - 1$. Comme $\\exp$ est strictement croissante et $e^0 = 1$ :\n- pour $x < 0$, $e^x < 1$, donc $d\'(x) < 0$ ($d$ décroît sur $]-\\infty\\,;\\,0]$) ;\n- pour $x > 0$, $e^x > 1$, donc $d\'(x) > 0$ ($d$ croît sur $[0\\,;\\,+\\infty[$).\nLe minimum global de $d$ est donc $d(0) = e^0 - 0 - 1 = 0$, d’où $\\forall x \\in \\mathbb{R},\\; e^x \\ge x + 1$.'
            },
            {
              type: 'variation',
              title: 'Variations de la fonction exponentielle sur R',
              x: ['-\\infty', '0', '1', '+\\infty'],
              rows: [
                { label: "$(e^x)' = e^x$", type: 'sign', values: ['+', '', '+', '', '+'] },
                {
                  label: '$e^x$',
                  type: 'var',
                  points: [
                    { pos: 'bottom', val: '$0$' },
                    { pos: 'mid', val: '$1$' },
                    { pos: 'mid', val: '$e$' },
                    { pos: 'top', val: '$+\\infty$' }
                  ]
                }
              ]
            },
            {
              type: 'svg',
              title: 'Courbe de y = eˣ et tangentes remarquables en 0 et en 1',
              caption: 'Tangente en (0 ; 1) : y = x + 1. Tangente en (1 ; e) : y = e·x (elle passe par l’origine O).',
              svg: '<svg viewBox="0 0 470 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Courbe de la fonction exponentielle et ses tangentes en 0 et 1"><defs><marker id="arr-1re4-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/></marker></defs><g stroke="#e2e8f0" stroke-width="1"><line x1="90" y1="20" x2="90" y2="225"/><line x1="170" y1="20" x2="170" y2="225"/><line x1="250" y1="20" x2="250" y2="225"/><line x1="330" y1="20" x2="330" y2="225"/><line x1="410" y1="20" x2="410" y2="225"/><line x1="40" y1="165" x2="445" y2="165"/><line x1="40" y1="115" x2="445" y2="115"/><line x1="40" y1="65" x2="445" y2="65"/></g><line x1="35" y1="215" x2="450" y2="215" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-1re4-1)"/><line x1="250" y1="232" x2="250" y2="15" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-1re4-1)"/><path d="M 55 211 C 145 208, 200 198, 250 165 C 288 140, 314 110, 330 79 C 345 50, 354 32, 362 16" fill="none" stroke="#1d4ed8" stroke-width="2.7"/><line x1="170" y1="215" x2="395" y2="74" stroke="#047857" stroke-width="1.7" stroke-dasharray="6 4"/><line x1="250" y1="215" x2="365" y2="20" stroke="#b45309" stroke-width="1.7" stroke-dasharray="6 4"/><circle cx="250" cy="165" r="4" fill="#047857"/><circle cx="330" cy="79" r="4" fill="#b45309"/><line x1="330" y1="79" x2="330" y2="215" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="250" y1="79" x2="330" y2="79" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/><text x="236" y="232" font-family="Georgia, serif" font-size="13" fill="#334155">O</text><text x="326" y="232" font-family="Georgia, serif" font-size="13" fill="#334155">1</text><text x="235" y="169" font-family="Georgia, serif" font-size="13" fill="#047857">1</text><text x="235" y="83" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#b45309">e</text><text x="368" y="34" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#1d4ed8">y = eˣ</text><text x="378" y="106" font-family="Georgia, serif" font-size="12" font-weight="700" fill="#047857">y = x + 1</text><text x="372" y="60" font-family="Georgia, serif" font-size="12" font-weight="700" fill="#b45309">y = ex</text></svg>'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Équations, inéquations et études de fonctions avec exponentielle',
          blocks: [
            {
              type: 'property',
              title: 'Résolution d’équations et d’inéquations exponentielles',
              content: 'Par stricte croissance de $\\exp$ sur $\\mathbb{R}$, pour tous réels $A$ et $B$ :\n\n$$e^A = e^B \\iff A = B \\qquad \\text{et} \\qquad e^A < e^B \\iff A < B$$\n\n- En particulier : $e^A = 1 \\iff A = 0$, $e^A > 1 \\iff A > 0$, et $e^A = k$ n’a **aucune solution** si $k \\le 0$.\n- **Lien suites** : pour tout $a \\in \\mathbb{R}$, $u_n = e^{na} = (e^a)^n$ est une **suite géométrique** de premier terme $1$ et de raison $q = e^a > 0$.'
            },
            {
              type: 'example',
              title: 'Équation, inéquation et étude de f(x) = (2x − 1)e⁻ˣ',
              statement: '1. Résoudre dans $\\mathbb{R}$ : $e^{2x} + 2e^x - 3 = 0$ et $e^{x^2 - 3x} \\le e^{-2}$.\n2. Étudier les variations de $f(x) = (2x - 1)e^{-x}$ sur $\\mathbb{R}$.',
              solution: '**1. Équation** : posons $X = e^x$ (avec **$X > 0$**). L’équation devient :\n$$X^2 + 2X - 3 = 0 \\iff (X - 1)(X + 3) = 0 \\iff X = 1 \\text{ ou } X = -3$$\nComme $e^x > 0$, $e^x = -3$ est impossible. Il reste $e^x = 1 = e^0 \\iff x = 0$, soit $\\mathcal{S} = \\{0\\}$.\n\n**Inéquation** : par stricte croissance de $\\exp$ :\n$$e^{x^2 - 3x} \\le e^{-2} \\iff x^2 - 3x + 2 \\le 0 \\iff (x - 1)(x - 2) \\le 0 \\iff x \\in [1\\,;\\,2]$$\n\n**2. Variations de $f$** : $f$ est dérivable sur $\\mathbb{R}$ et $(e^{-x})\' = -e^{-x}$ :\n$$f\'(x) = 2e^{-x} + (2x - 1)(-e^{-x}) = (3 - 2x)e^{-x}$$\nComme $e^{-x} > 0$ sur $\\mathbb{R}$, $f\'(x)$ a le signe de $3 - 2x$ (positif avant $\\frac{3}{2}$, négatif après).\nDonc $f$ croît sur $\\left]-\\infty\\,;\\,\\frac{3}{2}\\right]$, décroît sur $\\left[\\frac{3}{2}\\,;\\,+\\infty\\right[$, avec un **maximum global** $f\\!\\left(\\frac{3}{2}\\right) = 2e^{-3/2}$.'
            },
            {
              type: 'warning',
              title: 'Deux erreurs fréquentes sur eˣ',
              content: '- **$e^{a+b} \\neq e^a + e^b$** : l’exponentielle transforme les sommes en **produits** ($e^{a+b} = e^a e^b$).\n- **Ne pas oublier le facteur $a$ en dérivant** : $(e^{-x})\' = -e^{-x}$ et $(e^{ax+b})\' = a e^{ax+b}$.'
            },
            {
              type: 'agrege',
              title: 'Trois autres visages de exp(x) (Terminale / Prépa)',
              content: '- **Limite d’Euler** : $e^x = \\lim_{n \\to +\\infty} \\left(1 + \\dfrac{x}{n}\\right)^n$.\n- **Série entière** : $e^x = \\sum_{n=0}^{+\\infty} \\dfrac{x^n}{n!} = 1 + x + \\dfrac{x^2}{2!} + \\dfrac{x^3}{3!} + \\dots$ (qui se dérive terme à terme en elle-même).\n- **Réciproque en Terminale** : le **logarithme népérien** $\\ln$ sur $]0\\,;\\,+\\infty[$.'
            }
          ]
        }
      ],
      summary: [
        'Définition unique : $\\exp\' = \\exp$ sur $\\mathbb{R}$ et $\\exp(0) = 1$ (unicité et non-nullité via $f(x)f(-x)$).',
        'Règles de calcul : $e^{a+b} = e^a e^b$, $e^{-a} = 1/e^a$, $e^{a-b} = e^a / e^b$, $(e^a)^n = e^{na}$.',
        'Signe et dérivée : $e^x > 0$, $e^x \\ge x + 1$, $\\exp$ strictement croissante et $(e^{ax+b})\' = a e^{ax+b}$.',
        'Réflexe étude de signe : toujours **factoriser par $e^{ax+b}$** et rappeler qu’elle est strictement positive.'
      ]
    },

    /* =========================================================================
       1re-5 : Suites numériques
       ========================================================================= */
    {
      id: '1re-5',
      level: '1re',
      number: 5,
      title: 'Suites numériques',
      subtitle: 'Génération explicite et récurrente, monotonie, suites arithmétiques et géométriques, sommes et Python',
      duration: '4h30 d’étude',
      prerequisites: [
        'Fonctions numériques et sens de variation (2de / 1re)',
        'Puissances et pourcentages d’évolution (2de)',
        'Bases de Python (boucles for et while)'
      ],
      objectives: [
        'Distinguer forme explicite $u_n = f(n)$ et récurrence $u_{n+1} = g(u_n)$',
        'Étudier la monotonie par les 3 méthodes ($u_{n+1} - u_n$, $u_{n+1}/u_n$, fonction associée)',
        'Maîtriser suites arithmétiques, géométriques et leurs sommes remarquables (démontrées)',
        'Étudier une suite arithmético-géométrique et programmer termes, somme et seuil en Python'
      ],
      agregIntro: 'Les suites modélisent tout ce qui évolue par étapes : intérêts, populations, algorithmes itératifs. Savoir identifier une suite arithmétique ou géométrique, calculer sa somme (sans se tromper sur le nombre de termes) et coder un seuil en Python sont des réflexes clés du Bac.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Généralités et modes de génération',
          blocks: [
            {
              type: 'definition',
              title: 'Suite numérique, forme explicite et récurrence',
              content: 'Une **suite numérique** $u$ associe à tout entier naturel $n \\ge n_0$ un réel $u_n$. On note **$(u_n)$** la suite entière et **$u_n$** le terme de rang $n$.\n\n**En clair** : une suite est une liste ordonnée de nombres $u_0, u_1, u_2, \\dots$\n\n- **Formule explicite** : $u_n = f(n)$ donne directement n’importe quel terme (ex. $u_{100}$).\n- **Relation de récurrence** : on donne $u_0$ et $u_{n+1} = g(u_n)$ ; chaque terme se calcule à partir du précédent (construction graphique en « escalier » ou « escargot » à l’aide de la droite $y = x$).'
            },
            {
              type: 'svg',
              title: 'Construction en escalier d’une suite récurrente uₙ₊₁ = g(uₙ)',
              caption: 'On part de u₀ en abscisse, on monte sur y = g(x) pour lire u₁, puis on se rabat horizontalement sur y = x pour reporter u₁ en abscisse.',
              svg: '<svg viewBox="0 0 460 245" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Représentation en escalier d’une suite récurrente"><defs><marker id="arr-1re5-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/></marker></defs><line x1="35" y1="210" x2="435" y2="210" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-1re5-1)"/><line x1="60" y1="230" x2="60" y2="18" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-1re5-1)"/><line x1="60" y1="210" x2="390" y2="25" stroke="#64748b" stroke-width="1.6" stroke-dasharray="6 4"/><line x1="60" y1="140" x2="410" y2="42" stroke="#1d4ed8" stroke-width="2.5"/><polyline points="115,210 115,125 212,125 212,97 262,97 262,83 288,83" fill="none" stroke="#b45309" stroke-width="2"/><line x1="212" y1="125" x2="212" y2="210" stroke="#b45309" stroke-width="1.1" stroke-dasharray="3 3"/><line x1="262" y1="97" x2="262" y2="210" stroke="#b45309" stroke-width="1.1" stroke-dasharray="3 3"/><circle cx="310" cy="70" r="4.5" fill="#047857"/><line x1="310" y1="70" x2="310" y2="210" stroke="#047857" stroke-width="1.2" stroke-dasharray="3 3"/><circle cx="115" cy="210" r="3.5" fill="#b45309"/><circle cx="212" cy="210" r="3.5" fill="#b45309"/><circle cx="262" cy="210" r="3.5" fill="#b45309"/><text x="108" y="228" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#b45309">u₀</text><text x="205" y="228" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#b45309">u₁</text><text x="255" y="228" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#b45309">u₂</text><text x="306" y="228" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#047857">ℓ</text><text x="378" y="24" font-family="Georgia, serif" font-size="13" fill="#64748b">y = x</text><text x="382" y="64" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1d4ed8">y = g(x)</text></svg>'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Sens de variation (monotonie) et notion de limite',
          blocks: [
            {
              type: 'definition',
              title: 'Suite croissante, décroissante, constante',
              content: 'Soit $(u_n)$ définie pour $n \\ge n_0$ :\n\n- **Croissante** : $\\forall n \\ge n_0,\\; u_{n+1} \\ge u_n$.\n- **Décroissante** : $\\forall n \\ge n_0,\\; u_{n+1} \\le u_n$.\n- **Constante** : $\\forall n \\ge n_0,\\; u_{n+1} = u_n$.'
            },
            {
              type: 'method',
              title: 'Trois techniques pour étudier le sens de variation d’une suite',
              content: 'Choisissez la méthode la plus directe selon la forme de $(u_n)$ :',
              steps: [
                '**Différence (universelle)** : étudier le signe de **$u_{n+1} - u_n$** pour tout $n \\ge n_0$.',
                '**Quotient (si $u_n > 0$)** : après avoir vérifié $\\forall n \\ge n_0,\\; u_n > 0$, comparer **$\\dfrac{u_{n+1}}{u_n}$ à $1$** (idéal avec puissances ou factorielles).',
                '**Fonction associée (uniquement si $u_n = f(n)$)** : étudier les variations de $f$ sur $[n_0\\,;\\,+\\infty[$ par dérivation. *(Attention : jamais valable pour une récurrence $u_{n+1} = g(u_n)$, où $g$ croissante peut donner une suite décroissante !)*'
              ]
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Suites arithmétiques et somme 1 + 2 + … + n',
          blocks: [
            {
              type: 'definition',
              title: 'Suite arithmétique',
              content: 'Une suite $(u_n)$ est **arithmétique** de **raison** $r \\in \\mathbb{R}$ (constante) si pour tout $n \\in \\mathbb{N}$ :\n\n$$u_{n+1} = u_n + r$$\n\n**En clair** : on ajoute toujours le même pas $r$ d’un terme au suivant (évolution linéaire, points $(n\\,;\\,u_n)$ alignés).\n\n- **Terme général** : $u_n = u_0 + nr$ et plus généralement $u_n = u_p + (n - p)r$.\n- **Variations** : croissante si $r > 0$, décroissante si $r < 0$, constante si $r = 0$.'
            },
            {
              type: 'theorem',
              title: 'Somme des n premiers entiers et d’une suite arithmétique',
              badge: 'Exigible',
              content: 'Pour tout entier naturel $n \\ge 1$ :\n\n$$1 + 2 + 3 + \\dots + n = \\sum_{k=1}^n k = \\frac{n(n + 1)}{2}$$\n\nPlus généralement, pour des termes consécutifs d’une suite arithmétique :\n\n$$S = (\\text{nombre de termes}) \\times \\frac{\\text{premier terme} + \\text{dernier terme}}{2}$$'
            },
            {
              type: 'proof',
              title: 'Astuce de Gauss pour 1 + 2 + … + n',
              exigible: true,
              content: 'Notons $S_n = 1 + 2 + \\dots + (n - 1) + n$. On réécrit la somme à l’envers et on additionne colonne par colonne :\n\n$$\\begin{aligned}\nS_n &= 1 + 2 + \\dots + (n - 1) + n \\\\\nS_n &= n + (n - 1) + \\dots + 2 + 1 \\\\\n\\hline\n2S_n &= \\underbrace{(n + 1) + (n + 1) + \\dots + (n + 1)}_{n \\text{ termes}} = n(n + 1)\n\\end{aligned}$$\n\nEn divisant par $2$, on obtient :\n$$S_n = \\frac{n(n + 1)}{2}$$'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Suites géométriques, somme 1 + q + … + qⁿ et Python',
          blocks: [
            {
              type: 'definition',
              title: 'Suite géométrique',
              content: 'Une suite $(u_n)$ est **géométrique** de **raison** $q \\in \\mathbb{R}$ (constante) si pour tout $n \\in \\mathbb{N}$ :\n\n$$u_{n+1} = q \\, u_n$$\n\n**En clair** : on multiplie toujours par le même facteur $q$ à chaque étape (évolution en pourcentage : $+t\\% \\iff q = 1 + t/100$).\n\n- **Terme général** : $u_n = u_0 \\, q^n$ et $u_n = u_p \\, q^{n-p}$ (avec $q \\neq 0$ si $n < p$).\n- **Variations** (pour $u_0 > 0$ et $q > 0$) : croissante si $q > 1$, constante si $q = 1$, décroissante si $0 < q < 1$ (sens inversé si $u_0 < 0$ ; signe alterné si $q < 0$).'
            },
            {
              type: 'theorem',
              title: 'Somme géométrique 1 + q + … + qⁿ',
              badge: 'Exigible',
              content: 'Pour tout réel $q \\neq 1$ et tout entier naturel $n$ :\n\n$$1 + q + q^2 + \\dots + q^n = \\sum_{k=0}^n q^k = \\frac{1 - q^{n+1}}{1 - q}$$\n\n*(Si $q = 1$, cette somme de $n + 1$ termes égaux à $1$ vaut simplement $n + 1$.)*\n\nPour une suite géométrique $(u_n)$ de raison $q \\neq 1$ :\n$$\\sum_{k=p}^n u_k = u_p \\times \\frac{1 - q^{\\text{nombre de termes}}}{1 - q} = u_p \\times \\frac{1 - q^{n - p + 1}}{1 - q}$$'
            },
            {
              type: 'proof',
              title: 'Somme 1 + q + … + qⁿ par télescopage',
              exigible: true,
              content: 'Pour $q \\neq 1$, posons $S_n = 1 + q + q^2 + \\dots + q^n$ et multiplions par $q$ :\n$$q S_n = q + q^2 + q^3 + \\dots + q^n + q^{n+1}$$\nEn soustrayant membre à membre, tous les termes intermédiaires s’éliminent :\n$$S_n - q S_n = 1 - q^{n+1} \\iff (1 - q) S_n = 1 - q^{n+1}$$\nComme $q \\neq 1$, on divise par $1 - q \\neq 0$ :\n$$S_n = \\frac{1 - q^{n+1}}{1 - q}$$'
            },
            {
              type: 'example',
              title: 'Suite arithmético-géométrique (classique Bac)',
              statement: 'Soit $(u_n)$ définie par $u_0 = 5$ et $u_{n+1} = 0{,}6 u_n + 8$ pour tout $n \\in \\mathbb{N}$.\n1. On pose $v_n = u_n - 20$. Montrer que $(v_n)$ est géométrique.\n2. En déduire $u_n$ en fonction de $n$, puis $S_n = \\sum_{k=0}^n u_k$.',
              solution: '**1.** Pour tout $n \\in \\mathbb{N}$ :\n$$v_{n+1} = u_{n+1} - 20 = 0{,}6 u_n + 8 - 20 = 0{,}6 u_n - 12 = 0{,}6(u_n - 20) = 0{,}6 v_n$$\nDonc $(v_n)$ est **géométrique** de raison $q = 0{,}6$ et de premier terme $v_0 = u_0 - 20 = -15$.\n\n**2.** Pour tout $n \\in \\mathbb{N}$ :\n$$v_n = -15 \\times 0{,}6^n \\implies u_n = 20 - 15 \\times 0{,}6^n$$\n*Contrôle* : $u_0 = 5$, $u_1 = 20 - 9 = 11 = 0{,}6(5) + 8$.\n\nPour la somme (attention : **$n + 1$ termes** de $k = 0$ à $n$) :\n$$S_n = \\sum_{k=0}^n (20 - 15 \\times 0{,}6^k) = 20(n + 1) - 15 \\times \\frac{1 - 0{,}6^{n+1}}{1 - 0{,}6} = 20(n + 1) - 37{,}5\\bigl(1 - 0{,}6^{n+1}\\bigr)$$'
            },
            {
              type: 'code',
              lang: 'python',
              title: 'Python : termes, somme partielle et algorithme de seuil',
              code: 'def terme_u(n):\n    """Calcule u_n par récurrence pour u_0 = 5, u_{n+1} = 0.6*u_n + 8."""\n    u = 5.0\n    for _ in range(n):\n        u = 0.6 * u + 8\n    return u\n\ndef somme_u(n):\n    """Calcule S_n = u_0 + u_1 + ... + u_n."""\n    u = 5.0\n    s = u\n    for _ in range(n):\n        u = 0.6 * u + 8\n        s += u\n    return s\n\ndef seuil(cible=19.99):\n    """Renvoie le plus petit entier n tel que u_n >= cible."""\n    u = 5.0\n    n = 0\n    while u < cible:\n        u = 0.6 * u + 8\n        n += 1\n    return n\n\nprint(terme_u(10), somme_u(1), seuil(19.99))  # 19.909..., 16.0, 15',
              explanation: 'Dans un algorithme de seuil, la condition du `while` est toujours le **contraire** de l’objectif : pour trouver $u_n \\ge 19{,}99$, on boucle tant que `u < cible`.'
            },
            {
              type: 'agrege',
              title: 'D’où vient le 20 ? Le point fixe',
              content: 'Le nombre $20$ dans $v_n = u_n - 20$ est l’unique **point fixe** de $g(x) = 0{,}6x + 8$, solution de $\\ell = 0{,}6\\ell + 8 \\iff \\ell = 20$. En Terminale, vous prouverez par récurrence ces formules et montrerez que $\\lim_{n \\to +\\infty} 0{,}6^n = 0$, donc $\\lim_{n \\to +\\infty} u_n = 20$.'
            }
          ]
        }
      ],
      summary: [
        'Monotonie : signe de $u_{n+1} - u_n$, ou $u_{n+1}/u_n$ comparé à $1$ (si $u_n > 0$), ou fonction $f$ (uniquement si $u_n = f(n)$).',
        'Arithmétique : $u_n = u_0 + nr$ ; $\\sum_{k=1}^n k = \\dfrac{n(n+1)}{2}$.',
        'Géométrique : $u_n = u_0 q^n$ ; pour $q \\neq 1$, $\\sum_{k=0}^n q^k = \\dfrac{1 - q^{n+1}}{1 - q}$ ($n + 1$ termes de $0$ à $n$).',
        'Arithmético-géométrique $u_{n+1} = au_n + b$ ($a \\neq 1$) : poser $v_n = u_n - \\ell$ avec $\\ell = a\\ell + b$.'
      ]
    },

    /* =========================================================================
       1re-6 : Trigonométrie
       ========================================================================= */
    {
      id: '1re-6',
      level: '1re',
      number: 6,
      title: 'Trigonométrie',
      subtitle: 'Cercle trigonométrique, radian, valeurs remarquables, angles associés, fonctions cos et sin, équations',
      duration: '4h d’étude',
      prerequisites: [
        'Trigonométrie dans le triangle rectangle ($30°$, $45°$, $60°$) (2de)',
        'Parité et variations des fonctions (2de)',
        'Périmètre d’un cercle et repère orthonormé'
      ],
      objectives: [
        'Convertir degrés et radians, placer un réel sur le cercle et trouver sa mesure principale',
        'Connaître les valeurs remarquables et retrouver les angles associés par symétrie',
        'Connaître parité, périodicité et variations des fonctions $\\cos$ et $\\sin$',
        'Résoudre équations et inéquations trigonométriques sur $\\mathbb{R}$ ou sur un intervalle'
      ],
      agregIntro: 'En enroulant la droite réelle autour du cercle de rayon $1$, on définit $\\cos x$ et $\\sin x$ pour **tout réel $x$**. Le **radian** remplace le degré : un petit croquis du cercle suffit alors pour lire toutes les valeurs remarquables, les angles associés et les solutions d’équations.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Cercle trigonométrique, radian et enroulement de R',
          blocks: [
            {
              type: 'definition',
              title: 'Cercle trigonométrique et radian',
              content: 'Dans un repère orthonormé $(O\\,;\\,\\vec{i},\\vec{j})$ :\n\n**En clair** : mesurer un angle en radians, c’est mesurer la longueur d’arc parcourue sur le cercle de rayon $1$ — un demi-tour vaut $\\pi$, un tour complet vaut $2\\pi$.\n\n- Le **cercle trigonométrique** $\\mathcal{C}$ est le cercle de centre $O$ et de rayon $1$, orienté dans le **sens direct** (anti-horaire).\n- **Conversion** ($180° \\leftrightarrow \\pi\\text{ rad}$) :\n$$\\alpha_{\\text{rad}} = \\frac{\\pi}{180}\\,\\alpha_{\\text{deg}}$$\n- Par enroulement de la droite réelle en $I(1\\,;\\,0)$, chaque réel $x$ a un unique point image $M(x) \\in \\mathcal{C}$. Deux réels $x$ et $x\'$ donnent le **même point** ssi ils diffèrent d’un nombre entier de tours :\n$$M(x) = M(x\') \\iff \\exists k \\in \\mathbb{Z},\\; x\' = x + 2k\\pi \\qquad (x\' \\equiv x \\pmod{2\\pi})$$'
            },
            {
              type: 'definition',
              title: 'Mesure principale d’un angle',
              content: 'Parmi tous les réels associés à un point $M$ du cercle, l’unique réel dans **$]-\\pi\\,;\\,\\pi]$** s’appelle la **mesure principale**.\n\n*Exemple* : $\\dfrac{23\\pi}{6} = \\dfrac{24\\pi - \\pi}{6} = 4\\pi - \\dfrac{\\pi}{6} = -\\dfrac{\\pi}{6} + 2 \\times 2\\pi$, donc la mesure principale est $-\\dfrac{\\pi}{6} \\in ]-\\pi\\,;\\,\\pi]$.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Cosinus, sinus, valeurs remarquables et angles associés',
          blocks: [
            {
              type: 'definition',
              title: 'Cosinus et sinus d’un réel x',
              content: 'Si $M(x)$ est le point image de $x$ sur le cercle trigonométrique :\n\n- **$\\cos x$** est l’**abscisse** de $M(x)$ ;\n- **$\\sin x$** est l’**ordonnée** de $M(x)$.\n\n**En clair** : $\\cos x$ se lit à l’horizontale et $\\sin x$ à la verticale. Comme $M(x)$ est sur le cercle unité ($x_M^2 + y_M^2 = 1$), pour tout $x \\in \\mathbb{R}$ :\n\n$$\\cos^2 x + \\sin^2 x = 1, \\qquad -1 \\le \\cos x \\le 1, \\qquad -1 \\le \\sin x \\le 1$$'
            },
            {
              type: 'svg',
              title: 'Le cercle trigonométrique et ses valeurs remarquables',
              caption: 'Abscisse = cos(x), ordonnée = sin(x). Les symétries donnent instantanément les quatre quadrants.',
              svg: '<svg viewBox="0 0 460 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cercle trigonométrique complet avec valeurs remarquables"><defs><marker id="arr-1re6-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/></marker><marker id="arr-1re6-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#047857"/></marker></defs><circle cx="230" cy="175" r="120" fill="#f8faff" stroke="#1e3a8a" stroke-width="2.2"/><line x1="65" y1="175" x2="395" y2="175" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-1re6-1)"/><line x1="230" y1="330" x2="230" y2="20" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-1re6-1)"/><text x="398" y="180" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1e3a8a">cos</text><text x="237" y="25" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1e3a8a">sin</text><path d="M 366 135 A 140 140 0 0 0 344 96" fill="none" stroke="#047857" stroke-width="1.8" marker-end="url(#arr-1re6-p)"/><text x="364" y="114" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#047857">+</text><g stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="4 3"><line x1="334" y1="115" x2="334" y2="175"/><line x1="334" y1="115" x2="230" y2="115"/><line x1="315" y1="90" x2="315" y2="175"/><line x1="315" y1="90" x2="230" y2="90"/><line x1="290" y1="71" x2="290" y2="175"/><line x1="290" y1="71" x2="230" y2="71"/></g><g stroke="#1d4ed8" stroke-width="1.2" stroke-opacity="0.45"><line x1="230" y1="175" x2="334" y2="115"/><line x1="230" y1="175" x2="315" y2="90"/><line x1="230" y1="175" x2="290" y2="71"/><line x1="230" y1="175" x2="170" y2="71"/><line x1="230" y1="175" x2="145" y2="90"/><line x1="230" y1="175" x2="126" y2="115"/><line x1="230" y1="175" x2="334" y2="235"/><line x1="230" y1="175" x2="290" y2="279"/></g><circle cx="350" cy="175" r="4" fill="#0f172a"/><circle cx="334" cy="115" r="4" fill="#1d4ed8"/><circle cx="315" cy="90" r="4" fill="#047857"/><circle cx="290" cy="71" r="4" fill="#b45309"/><circle cx="230" cy="55" r="4" fill="#0f172a"/><circle cx="170" cy="71" r="3.5" fill="#b45309"/><circle cx="145" cy="90" r="3.5" fill="#047857"/><circle cx="126" cy="115" r="3.5" fill="#1d4ed8"/><circle cx="110" cy="175" r="4" fill="#0f172a"/><circle cx="230" cy="295" r="4" fill="#0f172a"/><circle cx="334" cy="235" r="3.5" fill="#1d4ed8"/><circle cx="290" cy="279" r="3.5" fill="#b45309"/><text x="357" y="168" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#0f172a">0</text><text x="342" y="114" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1d4ed8">π/6</text><text x="323" y="86" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#047857">π/4</text><text x="295" y="63" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#b45309">π/3</text><text x="200" y="47" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#0f172a">π/2</text><text x="142" y="63" font-family="Georgia, serif" font-size="12" fill="#b45309">2π/3</text><text x="112" y="88" font-family="Georgia, serif" font-size="12" fill="#047857">3π/4</text><text x="92" y="116" font-family="Georgia, serif" font-size="12" fill="#1d4ed8">5π/6</text><text x="92" y="168" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#0f172a">π</text><text x="236" y="314" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#0f172a">−π/2</text><text x="342" y="244" font-family="Georgia, serif" font-size="12" fill="#1d4ed8">−π/6</text><text x="296" y="294" font-family="Georgia, serif" font-size="12" fill="#b45309">−π/3</text><text x="282" y="191" font-family="Georgia, serif" font-size="11" fill="#b45309">1/2</text><text x="303" y="203" font-family="Georgia, serif" font-size="11" fill="#047857">√2/2</text><text x="328" y="191" font-family="Georgia, serif" font-size="11" fill="#1d4ed8">√3/2</text><text x="205" y="119" font-family="Georgia, serif" font-size="11" fill="#1d4ed8">1/2</text><text x="195" y="94" font-family="Georgia, serif" font-size="11" fill="#047857">√2/2</text><text x="195" y="75" font-family="Georgia, serif" font-size="11" fill="#b45309">√3/2</text><text x="215" y="191" font-family="Georgia, serif" font-size="12" fill="#334155">O</text></svg>'
            },
            {
              type: 'property',
              title: 'Valeurs remarquables et angles associés',
              content: '| $x$ (radians) | $0$ | $\\dfrac{\\pi}{6}$ | $\\dfrac{\\pi}{4}$ | $\\dfrac{\\pi}{3}$ | $\\dfrac{\\pi}{2}$ | $\\pi$ |\n|---|---|---|---|---|---|---|\n| $x$ (degrés) | $0°$ | $30°$ | $45°$ | $60°$ | $90°$ | $180°$ |\n| $\\cos x$ | $1$ | $\\dfrac{\\sqrt{3}}{2}$ | $\\dfrac{\\sqrt{2}}{2}$ | $\\dfrac{1}{2}$ | $0$ | $-1$ |\n| $\\sin x$ | $0$ | $\\dfrac{1}{2}$ | $\\dfrac{\\sqrt{2}}{2}$ | $\\dfrac{\\sqrt{3}}{2}$ | $1$ | $0$ |\n\n**Angles associés** (à retrouver en 2 secondes par symétrie sur un petit cercle) :\n- **$-x$** (symétrie / $(Ox)$) : $\\cos(-x) = \\cos x$, $\\quad \\sin(-x) = -\\sin x$.\n- **$\\pi - x$** (symétrie / $(Oy)$) : $\\cos(\\pi - x) = -\\cos x$, $\\quad \\sin(\\pi - x) = \\sin x$.\n- **$\\pi + x$** (symétrie / $O$) : $\\cos(\\pi + x) = -\\cos x$, $\\quad \\sin(\\pi + x) = -\\sin x$.\n- **$\\frac{\\pi}{2} - x$** (symétrie / $y = x$) : $\\cos\\!\\left(\\dfrac{\\pi}{2} - x\\right) = \\sin x$, $\\quad \\sin\\!\\left(\\dfrac{\\pi}{2} - x\\right) = \\cos x$.\n- **$\\frac{\\pi}{2} + x$** (rotation $+\\frac{\\pi}{2}$) : $\\cos\\!\\left(\\dfrac{\\pi}{2} + x\\right) = -\\sin x$, $\\quad \\sin\\!\\left(\\dfrac{\\pi}{2} + x\\right) = \\cos x$.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Fonctions cosinus et sinus : parité, périodicité et variations',
          blocks: [
            {
              type: 'property',
              title: 'Parité, 2π-périodicité et variations de cos et sin',
              content: 'Les fonctions $\\cos$ et $\\sin$ sont définies sur $\\mathbb{R}$ :\n\n- **$2\\pi$-périodicité** : $\\cos(x + 2\\pi) = \\cos x$ et $\\sin(x + 2\\pi) = \\sin x$ (le motif se répète tous les $2\\pi$).\n- **Parité** : **$\\cos$ est paire** (symétrie / $(Oy)$) et **$\\sin$ est impaire** (symétrie / $O$).\n- On étudie donc sur $[0\\,;\\,\\pi]$, on complète par symétrie sur $[-\\pi\\,;\\,\\pi]$, puis par translation de $2\\pi$ (sinusoïdes décalées de $\\frac{\\pi}{2}$ car $\\cos\\!\\left(x - \\frac{\\pi}{2}\\right) = \\sin x$).'
            },
            {
              type: 'variation',
              title: 'Variations de la fonction cosinus sur [−π ; π]',
              x: ['-\\pi', '0', '\\pi'],
              rows: [
                {
                  label: '$\\cos x$',
                  type: 'var',
                  points: [
                    { pos: 'bottom', val: '$-1$' },
                    { pos: 'top', val: '$1$' },
                    { pos: 'bottom', val: '$-1$' }
                  ]
                }
              ]
            },
            {
              type: 'variation',
              title: 'Variations de la fonction sinus sur [−π ; π]',
              x: ['-\\pi', '-\\frac{\\pi}{2}', '\\frac{\\pi}{2}', '\\pi'],
              rows: [
                {
                  label: '$\\sin x$',
                  type: 'var',
                  points: [
                    { pos: 'mid', val: '$0$' },
                    { pos: 'bottom', val: '$-1$' },
                    { pos: 'top', val: '$1$' },
                    { pos: 'mid', val: '$0$' }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Équations et inéquations trigonométriques',
          blocks: [
            {
              type: 'theorem',
              title: 'Résolution de cos x = cos a et sin x = sin a dans R',
              badge: 'Fondamental',
              content: '**En clair** : sur le cercle, deux points ont la même abscisse ($a$ et $-a$), et deux points ont la même ordonnée ($a$ et $\\pi - a$), à $2k\\pi$ près.\n\n$$\\cos x = \\cos a \\iff \\begin{cases} x = a + 2k\\pi \\\\ \\text{ou} \\\\ x = -a + 2k\\pi \\end{cases} \\quad (k \\in \\mathbb{Z})$$\n\n$$\\sin x = \\sin a \\iff \\begin{cases} x = a + 2k\\pi \\\\ \\text{ou} \\\\ x = \\pi - a + 2k\\pi \\end{cases} \\quad (k \\in \\mathbb{Z})$$'
            },
            {
              type: 'example',
              title: 'Équation cos(2x) = 1/2 et inéquation sin x ≥ √3/2',
              statement: '1. Résoudre $\\cos(2x) = \\dfrac{1}{2}$ dans $\\mathbb{R}$, puis dans $]-\\pi\\,;\\,\\pi]$.\n2. Résoudre $\\sin x \\ge \\dfrac{\\sqrt{3}}{2}$ dans $[0\\,;\\,2\\pi[$.',
              solution: '**1.** Comme $\\dfrac{1}{2} = \\cos\\!\\left(\\dfrac{\\pi}{3}\\right)$, on résout dans $\\mathbb{R}$ :\n$$\\begin{aligned}\n\\cos(2x) = \\cos\\!\\left(\\frac{\\pi}{3}\\right) &\\iff 2x = \\frac{\\pi}{3} + 2k\\pi \\quad \\text{ou} \\quad 2x = -\\frac{\\pi}{3} + 2k\\pi \\quad (k \\in \\mathbb{Z}) \\\\\n&\\iff x = \\frac{\\pi}{6} + k\\pi \\quad \\text{ou} \\quad x = -\\frac{\\pi}{6} + k\\pi \\quad (k \\in \\mathbb{Z})\n\\end{aligned}$$\n*(En divisant par $2$, le $+ 2k\\pi$ devient $+ k\\pi$.)*\nOn garde les valeurs de $k \\in \\mathbb{Z}$ donnant $x \\in ]-\\pi\\,;\\,\\pi]$ :\n- $x = \\dfrac{\\pi}{6} + k\\pi$ : $k = 0 \\implies \\dfrac{\\pi}{6}$ et $k = -1 \\implies -\\dfrac{5\\pi}{6}$.\n- $x = -\\dfrac{\\pi}{6} + k\\pi$ : $k = 0 \\implies -\\dfrac{\\pi}{6}$ et $k = 1 \\implies \\dfrac{5\\pi}{6}$.\nD’où $\\mathcal{S} = \\left\\{-\\dfrac{5\\pi}{6}\\,;\\,-\\dfrac{\\pi}{6}\\,;\\,\\dfrac{\\pi}{6}\\,;\\,\\dfrac{5\\pi}{6}\\right\\}$.\n\n**2.** Sur $[0\\,;\\,2\\pi[$, les points d’ordonnée $\\dfrac{\\sqrt{3}}{2}$ sont $\\dfrac{\\pi}{3}$ et $\\pi - \\dfrac{\\pi}{3} = \\dfrac{2\\pi}{3}$. Les points au-dessus forment l’arc supérieur :\n$$\\mathcal{S} = \\left[\\frac{\\pi}{3}\\,;\\,\\frac{2\\pi}{3}\\right]$$'
            },
            {
              type: 'warning',
              title: 'Toujours écrire + 2kπ avant de diviser',
              content: 'Pour $\\cos(2x) = \\frac{1}{2}$ sur $]-\\pi\\,;\\,\\pi]$, ne **jamais** oublier le $+ 2k\\pi$ avant de diviser par $2$ : sans lui, on perd la moitié des solutions ($\\pm\\frac{5\\pi}{6}$).'
            },
            {
              type: 'agrege',
              title: 'Dérivées trigonométriques et formule d’Euler',
              content: 'En Terminale Spécialité, vous verrez que $(\\cos x)\' = -\\sin x$ et $(\\sin x)\' = \\cos x$ (vrai uniquement en **radians** !). En Maths Expertes, la **formule d’Euler** $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$ relie exponentielle et trigonométrie pour retrouver toutes les formules d’addition en deux lignes.'
            }
          ]
        }
      ],
      summary: [
        'Radian : $\\pi\\text{ rad} = 180°$ ; même point image sur le cercle $\\iff$ différence multiple de $2\\pi$.',
        'Relations clés : $\\cos^2 x + \\sin^2 x = 1$ ; $\\cos$ paire, $\\sin$ impaire, toutes deux $2\\pi$-périodiques.',
        'Équations dans $\\mathbb{R}$ : $\\cos x = \\cos a \\iff x \\equiv \\pm a \\pmod{2\\pi}$ ; $\\sin x = \\sin a \\iff x \\equiv a \\text{ ou } \\pi - a \\pmod{2\\pi}$.',
        'Toujours faire un croquis rapide du cercle pour les angles associés et les inéquations.'
      ]
    },

    /* =========================================================================
       1re-7 : Produit scalaire dans le plan
       ========================================================================= */
    {
      id: '1re-7',
      level: '1re',
      number: 7,
      title: 'Produit scalaire dans le plan',
      subtitle: 'Les 4 expressions du produit scalaire, bilinéarité, orthogonalité, identités de polarisation et Al-Kashi',
      duration: '4h d’étude',
      prerequisites: [
        'Vecteurs, norme en repère orthonormé et relation de Chasles (2de)',
        'Projeté orthogonal (2de)',
        'Cercle trigonométrique et cosinus d’un angle (chapitre 6)'
      ],
      objectives: [
        'Maîtriser les quatre expressions du produit scalaire et choisir la plus adaptée',
        'Utiliser symétrie, bilinéarité et identités remarquables vectorielles',
        'Caractériser l’orthogonalité par $\\vec{u} \\cdot \\vec{v} = 0$',
        'Démontrer et appliquer le théorème d’Al-Kashi et la formule de la médiane'
      ],
      agregIntro: 'Le produit scalaire associe à **deux vecteurs** un **nombre réel** (comme le travail d’une force $W = \\vec{F} \\cdot \\overrightarrow{AB}$ en physique). C’est le couteau suisse de la géométrie : longueurs, angles, projections, orthogonalité et généralisation de Pythagore tiennent en un seul outil.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Les quatre expressions du produit scalaire',
          blocks: [
            {
              type: 'theorem',
              title: 'Les quatre expressions équivalentes du produit scalaire',
              badge: 'Fondamental',
              content: 'Soient $\\vec{u}$ et $\\vec{v}$ deux vecteurs du plan.\n\n**En clair** : le produit scalaire $\\vec{u} \\cdot \\vec{v}$ est un réel qui mesure si deux vecteurs vont dans le même sens ($> 0$), en sens opposé ($< 0$) ou sont perpendiculaires ($= 0$).\n\n- **Trigonométrique** (si $\\vec{u} \\neq \\vec{0}$ et $\\vec{v} \\neq \\vec{0}$, sinon $0$) :\n$$\\vec{u} \\cdot \\vec{v} = \\|\\vec{u}\\| \\, \\|\\vec{v}\\| \\cos(\\vec{u}, \\vec{v})$$\n- **Projection orthogonale** ($\\overrightarrow{AB} \\neq \\vec{0}$ et $H$ projeté orthogonal de $C$ sur $(AB)$) :\n$$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\overrightarrow{AB} \\cdot \\overrightarrow{AH} = \\begin{cases} +AB \\times AH & \\text{si } \\overrightarrow{AB} \\text{ et } \\overrightarrow{AH} \\text{ sont de même sens} \\\\ -AB \\times AH & \\text{si } \\overrightarrow{AB} \\text{ et } \\overrightarrow{AH} \\text{ sont de sens contraires} \\end{cases}$$\n- **Analytique** (en repère **orthonormé** uniquement) pour $\\vec{u}\\begin{pmatrix} x \\\\ y \\end{pmatrix}$ et $\\vec{v}\\begin{pmatrix} x\' \\\\ y\' \\end{pmatrix}$ :\n$$\\vec{u} \\cdot \\vec{v} = xx\' + yy\'$$\n- **Par les normes** (identités de polarisation) :\n$$\\vec{u} \\cdot \\vec{v} = \\frac{1}{2}\\left(\\|\\vec{u} + \\vec{v}\\|^2 - \\|\\vec{u}\\|^2 - \\|\\vec{v}\\|^2\\right) = \\frac{1}{2}\\left(\\|\\vec{u}\\|^2 + \\|\\vec{v}\\|^2 - \\|\\vec{u} - \\vec{v}\\|^2\\right)$$'
            },
            {
              type: 'svg',
              title: 'Produit scalaire par projection orthogonale (angle aigu vs angle obtus)',
              caption: 'Angle aigu : AB et AH de même sens (+AB × AH). Angle obtus : sens contraires (−AB × AH).',
              svg: '<svg viewBox="0 0 520 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Projection orthogonale pour le produit scalaire"><defs><marker id="arr-1re7-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/></marker><marker id="arr-1re7-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#047857"/></marker></defs><text x="45" y="24" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#047857">Angle aigu : AB·AC = + AB × AH &gt; 0</text><line x1="35" y1="140" x2="235" y2="140" stroke="#94a3b8" stroke-width="1.3"/><line x1="55" y1="140" x2="215" y2="140" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#arr-1re7-b)"/><line x1="55" y1="140" x2="150" y2="58" stroke="#047857" stroke-width="2.4" marker-end="url(#arr-1re7-g)"/><line x1="154" y1="55" x2="154" y2="140" stroke="#b45309" stroke-width="1.5" stroke-dasharray="4 3"/><rect x="142" y="128" width="12" height="12" fill="none" stroke="#b45309" stroke-width="1.4"/><circle cx="55" cy="140" r="3.5" fill="#0f172a"/><circle cx="220" cy="140" r="3.5" fill="#0f172a"/><circle cx="154" cy="55" r="3.5" fill="#0f172a"/><circle cx="154" cy="140" r="3.5" fill="#b45309"/><text x="48" y="160" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#0f172a">A</text><text x="216" y="160" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#0f172a">B</text><text x="150" y="46" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#0f172a">C</text><text x="149" y="160" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#b45309">H</text><line x1="262" y1="16" x2="262" y2="170" stroke="#e2e8f0" stroke-width="1.5"/><text x="290" y="24" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#b91c1c">Angle obtus : AB·AC = − AB × AH &lt; 0</text><line x1="280" y1="140" x2="495" y2="140" stroke="#94a3b8" stroke-width="1.3"/><line x1="370" y1="140" x2="480" y2="140" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#arr-1re7-b)"/><line x1="370" y1="140" x2="310" y2="62" stroke="#047857" stroke-width="2.4" marker-end="url(#arr-1re7-g)"/><line x1="306" y1="57" x2="306" y2="140" stroke="#b45309" stroke-width="1.5" stroke-dasharray="4 3"/><rect x="306" y="128" width="12" height="12" fill="none" stroke="#b45309" stroke-width="1.4"/><circle cx="370" cy="140" r="3.5" fill="#0f172a"/><circle cx="485" cy="140" r="3.5" fill="#0f172a"/><circle cx="306" cy="57" r="3.5" fill="#0f172a"/><circle cx="306" cy="140" r="3.5" fill="#b45309"/><text x="366" y="160" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#0f172a">A</text><text x="480" y="160" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#0f172a">B</text><text x="298" y="48" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#0f172a">C</text><text x="300" y="160" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#b45309">H</text></svg>'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Propriétés algébriques et orthogonalité',
          blocks: [
            {
              type: 'property',
              title: 'Symétrie, bilinéarité, carré scalaire et orthogonalité',
              content: 'Pour tous vecteurs $\\vec{u}, \\vec{v}, \\vec{w}$ et tout réel $k$ :\n\n- **Symétrie** : $\\vec{u} \\cdot \\vec{v} = \\vec{v} \\cdot \\vec{u}$.\n- **Bilinéarité** : $\\vec{u} \\cdot (\\vec{v} + \\vec{w}) = \\vec{u} \\cdot \\vec{v} + \\vec{u} \\cdot \\vec{w}$ et $(k\\vec{u}) \\cdot \\vec{v} = \\vec{u} \\cdot (k\\vec{v}) = k(\\vec{u} \\cdot \\vec{v})$.\n- **Carré scalaire** : $\\vec{u}^2 = \\vec{u} \\cdot \\vec{u} = \\|\\vec{u}\\|^2 \\ge 0$.\n- **Identités remarquables vectorielles** :\n$$\\|\\vec{u} + \\vec{v}\\|^2 = \\|\\vec{u}\\|^2 + 2\\vec{u} \\cdot \\vec{v} + \\|\\vec{v}\\|^2, \\qquad \\|\\vec{u} - \\vec{v}\\|^2 = \\|\\vec{u}\\|^2 - 2\\vec{u} \\cdot \\vec{v} + \\|\\vec{v}\\|^2$$\n$$(\\vec{u} + \\vec{v}) \\cdot (\\vec{u} - \\vec{v}) = \\|\\vec{u}\\|^2 - \\|\\vec{v}\\|^2$$\n- **Orthogonalité** : $\\vec{u} \\perp \\vec{v} \\iff \\vec{u} \\cdot \\vec{v} = 0$ *(soit $xx\' + yy\' = 0$ en repère orthonormé)*.'
            },
            {
              type: 'warning',
              title: 'Produit scalaire ≠ produit de réels',
              content: '- **$\\vec{u} \\cdot \\vec{v} = 0$ n’implique PAS $\\vec{u} = \\vec{0}$ ou $\\vec{v} = \\vec{0}$**, mais seulement $\\vec{u} \\perp \\vec{v}$.\n- **On ne simplifie jamais** $\\vec{u} \\cdot \\vec{v} = \\vec{u} \\cdot \\vec{w}$ par $\\vec{u}$ : cela donne $\\vec{u} \\perp (\\vec{v} - \\vec{w})$.\n- **Vérifier le repère orthonormé** avant d’écrire $\\vec{u} \\cdot \\vec{v} = xx\' + yy\'$.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Théorème d’Al-Kashi et théorème de la médiane',
          blocks: [
            {
              type: 'theorem',
              title: 'Al-Kashi (loi des cosinus)',
              badge: 'Exigible',
              content: 'Dans tout triangle $ABC$, avec $a = BC$, $b = AC$, $c = AB$ et $\\widehat{A} = \\widehat{BAC}$ :\n\n$$a^2 = b^2 + c^2 - 2bc\\cos\\widehat{A}$$\n\n**En clair** : c’est Pythagore généralisé à n’importe quel triangle ; pour $\\widehat{A} = 90°$, $\\cos\\widehat{A} = 0$ et on retrouve $a^2 = b^2 + c^2$ *(formules analogues pour $b^2$ et $c^2$)*.'
            },
            {
              type: 'proof',
              title: 'Al-Kashi par le produit scalaire',
              exigible: true,
              content: 'Par Chasles, $\\overrightarrow{BC} = \\overrightarrow{BA} + \\overrightarrow{AC} = \\overrightarrow{AC} - \\overrightarrow{AB}$. On élève au carré scalaire :\n\n$$\\begin{aligned}\na^2 = BC^2 = \\|\\overrightarrow{BC}\\|^2 &= (\\overrightarrow{AC} - \\overrightarrow{AB})^2 \\\\\n&= \\|\\overrightarrow{AC}\\|^2 - 2\\,\\overrightarrow{AC} \\cdot \\overrightarrow{AB} + \\|\\overrightarrow{AB}\\|^2 \\\\\n&= b^2 - 2\\,AC \\cdot AB \\cdot \\cos\\widehat{BAC} + c^2 \\\\\n&= b^2 + c^2 - 2bc\\cos\\widehat{A}\n\\end{aligned}$$\n\nLa preuve tient en quatre lignes et vaut que $\\widehat{A}$ soit aigu, droit ou obtus.'
            },
            {
              type: 'theorem',
              title: 'Formule de la médiane',
              badge: 'Classique',
              content: 'Soient $A$ et $B$ deux points du plan et $I$ le milieu de $[AB]$. Pour tout point $M$ du plan :\n\n$$MA^2 + MB^2 = 2MI^2 + \\frac{AB^2}{2}$$'
            },
            {
              type: 'proof',
              title: 'Formule de la médiane par décomposition en I',
              exigible: false,
              content: 'On écrit $\\overrightarrow{MA} = \\overrightarrow{MI} + \\overrightarrow{IA}$ et $\\overrightarrow{MB} = \\overrightarrow{MI} + \\overrightarrow{IB}$ :\n$$\\begin{aligned}\nMA^2 + MB^2 &= (\\overrightarrow{MI} + \\overrightarrow{IA})^2 + (\\overrightarrow{MI} + \\overrightarrow{IB})^2 \\\\\n&= 2MI^2 + 2\\overrightarrow{MI} \\cdot (\\underbrace{\\overrightarrow{IA} + \\overrightarrow{IB}}_{=\\,\\vec{0}}) + IA^2 + IB^2\n\\end{aligned}$$\nComme $I$ est le milieu de $[AB]$, $\\overrightarrow{IA} + \\overrightarrow{IB} = \\vec{0}$ et $IA = IB = \\dfrac{AB}{2}$, d’où $IA^2 + IB^2 = \\dfrac{AB^2}{2}$ et $MA^2 + MB^2 = 2MI^2 + \\dfrac{AB^2}{2}$.'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Calculs de longueurs et d’angles : méthode mixte',
          blocks: [
            {
              type: 'example',
              title: 'Application d’Al-Kashi et calcul d’un angle en repère orthonormé',
              statement: '1. Dans un triangle $ABC$, $AB = 5$, $AC = 8$ et $\\widehat{BAC} = 60°$. Calculer $BC$.\n2. En repère orthonormé, soient $A(1\\,;\\,1)$, $B(4\\,;\\,2)$ et $C(2\\,;\\,4)$. Calculer $\\widehat{BAC}$ à $0{,}1°$ près.',
              solution: '**1.** Par Al-Kashi :\n$$BC^2 = 5^2 + 8^2 - 2 \\times 5 \\times 8 \\times \\cos 60° = 25 + 64 - 40 = 49 \\implies BC = 7$$\n\n**2. Méthode mixte** (deux calculs de $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$) :\nOn a $\\overrightarrow{AB}\\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix}$ et $\\overrightarrow{AC}\\begin{pmatrix} 1 \\\\ 3 \\end{pmatrix}$ en repère orthonormé.\n- *Analytique* : $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 3 \\times 1 + 1 \\times 3 = 6$.\n- *Trigonométrique* : $AB = \\sqrt{10}$ et $AC = \\sqrt{10}$, donc $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 10\\cos\\widehat{BAC}$.\n\nOn égale les deux résultats : $10\\cos\\widehat{BAC} = 6 \\iff \\cos\\widehat{BAC} = 0{,}6$, d’où $\\widehat{BAC} = \\arccos(0{,}6) \\approx 53{,}1°$.'
            },
            {
              type: 'agrege',
              title: 'Cauchy-Schwarz et passage à l’espace 3D',
              content: 'Comme $|\\cos(\\vec{u}, \\vec{v})| \\le 1$, on obtient l’**inégalité de Cauchy-Schwarz** : $|\\vec{u} \\cdot \\vec{v}| \\le \\|\\vec{u}\\|\\,\\|\\vec{v}\\|$. En Terminale, toutes ces formules passent directement en 3D ($xx\' + yy\' + zz\'$), puis en CPGE aux espaces euclidiens et aux fonctions continues via $\\langle f, g \\rangle = \\int_a^b f(t)g(t)\\,\\mathrm{d}t$.'
            }
          ]
        }
      ],
      summary: [
        'Les 4 formules : $\\|\\vec{u}\\|\\|\\vec{v}\\|\\cos(\\vec{u},\\vec{v})$, projection $\\pm AB \\times AH$, analytique $xx\' + yy\'$ (RON), normes $\\frac{1}{2}(\\|\\vec{u}+\\vec{v}\\|^2 - \\|\\vec{u}\\|^2 - \\|\\vec{v}\\|^2)$.',
        'Orthogonalité : $\\vec{u} \\perp \\vec{v} \\iff \\vec{u} \\cdot \\vec{v} = 0$.',
        'Al-Kashi (exigible) : $a^2 = b^2 + c^2 - 2bc\\cos\\widehat{A}$.',
        'Calcul d’angle en RON : calculer le produit scalaire analytiquement puis trigonométriquement pour isoler $\\cos\\widehat{A}$.'
      ]
    },

    /* =========================================================================
       1re-8 : Géométrie repérée : vecteurs normaux et cercles
       ========================================================================= */
    {
      id: '1re-8',
      level: '1re',
      number: 8,
      title: 'Géométrie repérée : vecteurs normaux et cercles',
      subtitle: 'Vecteur normal à une droite, équation de cercle, lieu MA·MB = 0 et intersection droite/cercle',
      duration: '3h30 d’étude',
      prerequisites: [
        'Équations cartésiennes de droites et systèmes $2 \\times 2$ (2de)',
        'Produit scalaire en repère orthonormé (chapitre 7)',
        'Second degré et forme canonique (chapitre 1)'
      ],
      objectives: [
        'Utiliser un vecteur normal $\\vec{n}(a\\,;\\,b)$ pour droites, perpendicularité et projeté orthogonal',
        'Écrire l’équation d’un cercle et retrouver centre et rayon par forme canonique',
        'Démontrer et exploiter la caractérisation $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$ du cercle de diamètre $[AB]$',
        'Déterminer l’intersection d’une droite et d’un cercle, ainsi que l’équation d’une tangente'
      ],
      agregIntro: 'Dans tout ce chapitre, le plan est muni d’un **repère orthonormé**. Grâce au produit scalaire, les coefficients $(a, b)$ de $ax + by + c = 0$ donnent directement un **vecteur normal** à la droite, et les cercles se traduisent par de simples équations du second degré.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Vecteur normal à une droite et orthogonalité',
          blocks: [
            {
              type: 'definition',
              title: 'Vecteur normal à une droite',
              content: 'Un **vecteur normal** à une droite $d$ est un vecteur **non nul** $\\vec{n}$ orthogonal à un vecteur directeur de $d$ (donc orthogonal à la direction de $d$).'
            },
            {
              type: 'theorem',
              title: 'Équation cartésienne et vecteur normal (en repère orthonormé)',
              badge: 'Fondamental',
              content: 'En repère **orthonormé** :\n\n**En clair** : dans $ax + by + c = 0$, les deux premiers coefficients $(a\\,;\\,b)$ forment directement un vecteur perpendiculaire à la droite.\n\n- Si $d : ax + by + c = 0$ avec $(a, b) \\neq (0, 0)$, alors $\\vec{n}\\begin{pmatrix} a \\\\ b \\end{pmatrix}$ est un **vecteur normal** à $d$.\n- Réciproquement, la droite passant par $A(x_A\\,;\\,y_A)$ de vecteur normal $\\vec{n}\\begin{pmatrix} a \\\\ b \\end{pmatrix} \\neq \\vec{0}$ est l’ensemble des points $M(x\\,;\\,y)$ tels que :\n$$\\overrightarrow{AM} \\cdot \\vec{n} = 0 \\iff a(x - x_A) + b(y - y_A) = 0$$\n- **Perpendicularité** : $d : ax + by + c = 0$ et $d\' : a\'x + b\'y + c\' = 0$ sont perpendiculaires ssi **$aa\' + bb\' = 0$** (pour $y = mx + p$ et $y = m\'x + p\'$, cela donne **$mm\' = -1$**).'
            },
            {
              type: 'proof',
              title: 'Vérification directe de l’orthogonalité',
              exigible: false,
              content: 'La droite $d : ax + by + c = 0$ a pour vecteur directeur $\\vec{u}\\begin{pmatrix} -b \\\\ a \\end{pmatrix}$. En repère orthonormé :\n$$\\vec{n} \\cdot \\vec{u} = a(-b) + b(a) = 0$$\nComme $\\vec{n} \\neq \\vec{0}$, $\\vec{n}$ est bien normal à $d$. Pour $y = mx + p$ et $y = m\'x + p\'$, les vecteurs directeurs $(1\\,;\\,m)$ et $(1\\,;\\,m\')$ sont orthogonaux ssi $1 + mm\' = 0 \\iff mm\' = -1$.'
            },
            {
              type: 'method',
              title: 'Trouver le projeté orthogonal H d’un point A sur une droite d',
              content: 'Pour calculer les coordonnées de $H$ sur $d : ax + by + c = 0$ :',
              steps: [
                'Lire un vecteur normal $\\vec{n}(a\\,;\\,b)$ de $d$.',
                'Écrire l’équation de la perpendiculaire $\\Delta$ passant par $A$ : elle a pour vecteur **directeur** $\\vec{n}(a\\,;\\,b)$, donc pour vecteur normal $\\vec{u}(-b\\,;\\,a)$.',
                'Résoudre le système $2 \\times 2$ formé par $d$ et $\\Delta$ pour trouver $H$.'
              ]
            },
            {
              type: 'prose',
              content: '*Application express* : pour $A(5\\,;\\,1)$ et $d : 2x - y + 1 = 0$, $\\Delta$ a pour vecteur normal $(1\\,;\\,2)$ et passe par $A$, donc $x + 2y - 7 = 0$. En substituant $y = 2x + 1$, on trouve $5x - 5 = 0$, d’où $H(1\\,;\\,3)$ et $d(A, d) = AH = \\sqrt{(-4)^2 + 2^2} = 2\\sqrt{5}$.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Équations de cercle et reconnaissance par forme canonique',
          blocks: [
            {
              type: 'theorem',
              title: 'Équation cartésienne d’un cercle (en repère orthonormé)',
              badge: 'Fondamental',
              content: 'En repère **orthonormé**, le cercle $\\mathcal{C}$ de centre $\\Omega(a\\,;\\,b)$ et de rayon $R > 0$ a pour équation :\n\n$$(x - a)^2 + (y - b)^2 = R^2$$\n\n**En clair** : cette équation traduit simplement $\\Omega M^2 = R^2$.\n\nPour reconnaître $x^2 + y^2 + \\alpha x + \\beta y + \\gamma = 0$, on met sous forme canonique en $x$ et en $y$ pour obtenir $(x - a)^2 + (y - b)^2 = k$ :\n- **$k > 0$** : **cercle** de centre $\\Omega(a\\,;\\,b)$ et de rayon $R = \\sqrt{k}$ ;\n- **$k = 0$** : **point unique** $\\{\\Omega(a\\,;\\,b)\\}$ ;\n- **$k < 0$** : **ensemble vide** $\\emptyset$.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Lieu des points tels que MA · MB = 0 (cercle de diamètre [AB])',
          blocks: [
            {
              type: 'theorem',
              title: 'Caractérisation du cercle de diamètre [AB]',
              badge: 'Exigible',
              content: 'Soient $A$ et $B$ deux points distincts. L’ensemble des points $M$ du plan tels que :\n\n$$\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$$\n\nest le **cercle $\\mathcal{C}$ de diamètre $[AB]$** (centre $I$ milieu de $[AB]$, rayon $\\dfrac{AB}{2}$).\n\n**En clair** : $M$ voit le segment $[AB]$ sous un angle droit ssi il est sur le cercle de diamètre $[AB]$. En repère orthonormé :\n$$(x - x_A)(x - x_B) + (y - y_A)(y - y_B) = 0$$'
            },
            {
              type: 'proof',
              title: 'Lieu des points vérifiant MA · MB = 0',
              exigible: true,
              content: 'Soit $I$ le milieu de $[AB]$ : on a $\\overrightarrow{IB} = -\\overrightarrow{IA}$ et $IA = \\dfrac{AB}{2}$. On introduit $I$ par Chasles :\n$$\\begin{aligned}\n\\overrightarrow{MA} \\cdot \\overrightarrow{MB} &= (\\overrightarrow{MI} + \\overrightarrow{IA}) \\cdot (\\overrightarrow{MI} + \\overrightarrow{IB}) \\\\\n&= (\\overrightarrow{MI} + \\overrightarrow{IA}) \\cdot (\\overrightarrow{MI} - \\overrightarrow{IA}) \\\\\n&= \\|\\overrightarrow{MI}\\|^2 - \\|\\overrightarrow{IA}\\|^2 = MI^2 - IA^2\n\\end{aligned}$$\nAinsi :\n$$\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0 \\iff MI^2 = IA^2 \\iff MI = IA = \\frac{AB}{2}$$\nC’est exactement le cercle de centre $I$ et de rayon $\\dfrac{AB}{2}$, donc de diamètre $[AB]$.'
            },
            {
              type: 'svg',
              title: 'Cercle de diamètre [AB] (MA · MB = 0) et tangente en T',
              caption: 'Tout point M du cercle vérifie MA ⊥ MB. La tangente en T vérifie TM · IT = 0.',
              svg: '<svg viewBox="0 0 460 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cercle de diamètre AB et tangente en T"><circle cx="205" cy="115" r="82" fill="#f8faff" stroke="#1d4ed8" stroke-width="2.2"/><line x1="123" y1="115" x2="287" y2="115" stroke="#0f172a" stroke-width="2"/><line x1="123" y1="115" x2="176" y2="38" stroke="#047857" stroke-width="2"/><line x1="287" y1="115" x2="176" y2="38" stroke="#047857" stroke-width="2"/><path d="M 169 48 L 179 55 L 186 45" fill="none" stroke="#047857" stroke-width="1.6"/><line x1="205" y1="115" x2="269" y2="63" stroke="#b45309" stroke-width="1.8" stroke-dasharray="5 3"/><line x1="215" y1="12" x2="345" y2="144" stroke="#b45309" stroke-width="2.2"/><circle cx="123" cy="115" r="4" fill="#0f172a"/><circle cx="287" cy="115" r="4" fill="#0f172a"/><circle cx="205" cy="115" r="3.5" fill="#1d4ed8"/><circle cx="176" cy="38" r="4" fill="#047857"/><circle cx="269" cy="63" r="4" fill="#b45309"/><text x="104" y="120" font-family="Georgia, serif" font-size="15" font-weight="700" fill="#0f172a">A</text><text x="294" y="120" font-family="Georgia, serif" font-size="15" font-weight="700" fill="#0f172a">B</text><text x="200" y="135" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#1d4ed8">I</text><text x="166" y="28" font-family="Georgia, serif" font-size="15" font-weight="700" fill="#047857">M</text><text x="278" y="59" font-family="Georgia, serif" font-size="15" font-weight="700" fill="#b45309">T</text><text x="330" y="114" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#b45309">Tangente en T</text></svg>'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Intersection droite / cercle et tangente',
          blocks: [
            {
              type: 'example',
              title: 'Forme canonique d’un cercle, tangente et intersection droite / cercle',
              statement: '1. Reconnaître $\\mathcal{C} : x^2 + y^2 - 6x + 4y - 12 = 0$, vérifier que $T(6\\,;\\,2) \\in \\mathcal{C}$ et trouver la tangente en $T$.\n2. Trouver l’intersection de $\\mathcal{C}\' : (x - 1)^2 + (y - 2)^2 = 10$ et de $d : x + y - 5 = 0$.',
              solution: '**1. Cercle et tangente** : on met en forme canonique en $x$ et en $y$ :\n$$\\begin{aligned}\nx^2 - 6x + y^2 + 4y - 12 = 0 &\\iff (x - 3)^2 - 9 + (y + 2)^2 - 4 - 12 = 0 \\\\\n&\\iff (x - 3)^2 + (y + 2)^2 = 25 = 5^2\n\\end{aligned}$$\n$\\mathcal{C}$ est le **cercle de centre $\\Omega(3\\,;\\,-2)$ et de rayon $R = 5$**. Pour $T(6\\,;\\,2)$ : $(6 - 3)^2 + (2 + 2)^2 = 25$, donc $T \\in \\mathcal{C}$.\nLa tangente en $T$ admet pour **vecteur normal** $\\overrightarrow{\\Omega T}\\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$ :\n$$\\overrightarrow{TM} \\cdot \\overrightarrow{\\Omega T} = 0 \\iff 3(x - 6) + 4(y - 2) = 0 \\iff 3x + 4y - 26 = 0$$\n\n**2. Intersection** : on substitue $y = 5 - x$ dans l’équation de $\\mathcal{C}\'$ :\n$$\\begin{aligned}\n(x - 1)^2 + (3 - x)^2 = 10 &\\iff 2x^2 - 8x + 10 = 10 \\\\\n&\\iff 2x(x - 4) = 0 \\iff x = 0 \\text{ ou } x = 4\n\\end{aligned}$$\nD’où deux points d’intersection : $P(0\\,;\\,5)$ et $Q(4\\,;\\,1)$.'
            },
            {
              type: 'agrege',
              title: 'Distance d’un point à une droite',
              content: 'En repère orthonormé, la distance de $M_0(x_0\\,;\\,y_0)$ à $d : ax + by + c = 0$ vaut :\n$$d(M_0, d) = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$$\n*Idée de preuve* : si $H$ est le projeté orthogonal de $M_0$ sur $d$, alors $\\overrightarrow{HM_0}$ est colinéaire à $\\vec{n}(a\\,;\\,b)$, donc $HM_0 \\|\\vec{n}\\| = |\\overrightarrow{HM_0} \\cdot \\vec{n}| = |ax_0 + by_0 + c|$ car $ax_H + by_H = -c$. Même formule en Terminale pour les plans de l’espace.'
            }
          ]
        }
      ],
      summary: [
        'En repère orthonormé, $d : ax + by + c = 0$ a pour vecteur normal $\\vec{n}(a\\,;\\,b)$ et vecteur directeur $\\vec{u}(-b\\,;\\,a)$.',
        'Cercle de centre $\\Omega(a\\,;\\,b)$ et rayon $R$ : $(x - a)^2 + (y - b)^2 = R^2$ (forme canonique si équation développée).',
        'Cercle de diamètre $[AB]$ (exigible) : $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$.',
        'Intersection droite / cercle : substituer $y$ (ou $x$) dans le cercle et résoudre l’équation du second degré ($\\Delta > 0$ : 2 points, $\\Delta = 0$ : tangence, $\\Delta < 0$ : vide).'
      ]
    },

    /* =========================================================================
       1re-9 : Probabilités conditionnelles et indépendance
       ========================================================================= */
    {
      id: '1re-9',
      level: '1re',
      number: 9,
      title: 'Probabilités conditionnelles et indépendance',
      subtitle: 'Probabilité sachant A, arbres pondérés, formule des probabilités totales, Bayes et indépendance',
      duration: '3h30 d’étude',
      prerequisites: [
        'Probabilités sur un univers fini, $P(\\overline{A})$ et $P(A \\cup B)$ (2de)',
        'Tableaux à double entrée et arbres de dénombrement (2de)'
      ],
      objectives: [
        'Calculer $P_A(B)$ et la distinguer de $P(A \\cap B)$ et de $P_B(A)$',
        'Construire et exploiter un arbre pondéré selon les règles officielles',
        'Appliquer la formule des probabilités totales et inverser un conditionnement (Bayes)',
        'Caractériser l’indépendance de deux événements sans la confondre avec l’incompatibilité'
      ],
      agregIntro: 'Les probabilités conditionnelles tombent presque chaque année au Bac. Tout se joue sur la traduction précise du français en notations — distinguer « sachant $A$ » ($P_A(B)$) de « $A$ et $B$ » ($P(A \\cap B)$) — puis sur la lecture d’un arbre pondéré bien construit.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Probabilité conditionnelle P_A(B)',
          blocks: [
            {
              type: 'definition',
              title: 'Probabilité conditionnelle sachant A',
              content: 'Soient $A$ et $B$ deux événements d’un univers fini $\\Omega$ avec **$P(A) > 0$**. La **probabilité de $B$ sachant $A$**, notée $P_A(B)$ (ou $P(B \\mid A)$), vaut :\n\n$$P_A(B) = \\frac{P(A \\cap B)}{P(A)}$$\n\n**En clair** : on ne regarde plus que les issues où $A$ est réalisé, et on mesure la part de $B$ à l’intérieur de $A$.\n\nOn en déduit la **formule des probabilités composées** :\n$$P(A \\cap B) = P(A) \\times P_A(B) = P(B) \\times P_B(A) \\qquad (\\text{si } P(A) > 0 \\text{ et } P(B) > 0)$$'
            },
            {
              type: 'property',
              title: 'P_A est une loi de probabilité sur Ω',
              content: 'Pour un événement fixé $A$ tel que $P(A) > 0$, $B \\mapsto P_A(B)$ vérifie toutes les règles d’une probabilité :\n\n- $0 \\le P_A(B) \\le 1$, $P_A(A) = 1$, $P_A(\\emptyset) = 0$.\n- **Contraire** : $P_A(\\overline{B}) = 1 - P_A(B)$.\n- **Réunion** : $P_A(B \\cup C) = P_A(B) + P_A(C) - P_A(B \\cap C)$.'
            },
            {
              type: 'warning',
              title: 'Bien lire le français : P_A(B), P_B(A) ou P(A ∩ B) ?',
              content: '- **« Parmi les Terminales, $60\\%$ font maths »** $\\implies$ conditionnement : $P_T(M) = 0{,}60$.\n- **« $27\\%$ du lycée est en Terminale et fait maths »** $\\implies$ intersection : $P(T \\cap M) = 0{,}27$.\n- **En général $P_A(B) \\neq P_B(A)$** : être positif sachant qu’on est malade n’a rien à voir avec être malade sachant qu’on est positif.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Arbres pondérés et règles d’utilisation',
          blocks: [
            {
              type: 'property',
              title: 'Les trois règles d’or d’un arbre pondéré',
              content: '- **Loi des nœuds** : la somme des probabilités des branches issues d’un même nœud vaut toujours **$1$**.\n- **Probabilité d’un chemin** : c’est le **produit** des probabilités portées par ses branches (ex. $P(A \\cap B) = P(A) \\times P_A(B)$).\n- **Probabilité d’un événement** : c’est la **somme** des probabilités de tous les chemins qui le réalisent.'
            },
            {
              type: 'svg',
              title: 'Structure canonique d’un arbre pondéré à deux niveaux',
              caption: 'Niveau 1 : probabilités simples P(A) et P(Ā). Niveau 2 : probabilités conditionnelles. Extrémités : intersections.',
              svg: '<svg viewBox="0 0 530 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arbre pondéré de probabilités conditionnelles"><circle cx="32" cy="115" r="4" fill="#0f172a"/><line x1="32" y1="115" x2="168" y2="62" stroke="#1d4ed8" stroke-width="2"/><line x1="32" y1="115" x2="168" y2="168" stroke="#b45309" stroke-width="2"/><text x="76" y="76" font-family="Georgia, serif" font-size="13" fill="#1d4ed8">P(A)</text><text x="76" y="160" font-family="Georgia, serif" font-size="13" fill="#b45309">P(Ā)</text><circle cx="180" cy="62" r="14" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/><text x="175" y="67" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#1e3a8a">A</text><circle cx="180" cy="168" r="14" fill="#fffbeb" stroke="#b45309" stroke-width="1.8"/><text x="175" y="173" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#b45309">Ā</text><line x1="194" y1="62" x2="322" y2="32" stroke="#047857" stroke-width="1.8"/><line x1="194" y1="62" x2="322" y2="92" stroke="#64748b" stroke-width="1.8"/><line x1="194" y1="168" x2="322" y2="138" stroke="#047857" stroke-width="1.8"/><line x1="194" y1="168" x2="322" y2="198" stroke="#64748b" stroke-width="1.8"/><text x="234" y="38" font-family="Georgia, serif" font-size="12" fill="#047857">P_A(B)</text><text x="234" y="92" font-family="Georgia, serif" font-size="12" fill="#64748b">P_A(B̄)</text><text x="234" y="144" font-family="Georgia, serif" font-size="12" fill="#047857">P_Ā(B)</text><text x="234" y="198" font-family="Georgia, serif" font-size="12" fill="#64748b">P_Ā(B̄)</text><circle cx="335" cy="32" r="13" fill="#f2fbf7" stroke="#047857" stroke-width="1.7"/><text x="330" y="37" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#047857">B</text><circle cx="335" cy="92" r="13" fill="#f8fafc" stroke="#64748b" stroke-width="1.7"/><text x="330" y="97" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#475569">B̄</text><circle cx="335" cy="138" r="13" fill="#f2fbf7" stroke="#047857" stroke-width="1.7"/><text x="330" y="143" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#047857">B</text><circle cx="335" cy="198" r="13" fill="#f8fafc" stroke="#64748b" stroke-width="1.7"/><text x="330" y="203" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#475569">B̄</text><text x="360" y="36" font-family="Georgia, serif" font-size="12" fill="#0f172a">P(A∩B) = P(A)·P_A(B)</text><text x="360" y="96" font-family="Georgia, serif" font-size="12" fill="#475569">P(A∩B̄) = P(A)·P_A(B̄)</text><text x="360" y="142" font-family="Georgia, serif" font-size="12" fill="#0f172a">P(Ā∩B) = P(Ā)·P_Ā(B)</text><text x="360" y="202" font-family="Georgia, serif" font-size="12" fill="#475569">P(Ā∩B̄) = P(Ā)·P_Ā(B̄)</text></svg>'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Partition de l’univers, probabilités totales et inversion (Bayes)',
          blocks: [
            {
              type: 'theorem',
              title: 'Formule des probabilités totales',
              badge: 'Exigible',
              content: 'Soient $A_1, \\dots, A_n$ de probabilité non nulle formant une **partition de $\\Omega$** (deux à deux incompatibles, réunion égale à $\\Omega$). Pour tout événement $B$ :\n\n$$P(B) = \\sum_{i=1}^n P(A_i \\cap B) = \\sum_{i=1}^n P(A_i) \\times P_{A_i}(B)$$\n\n**En clair** : on additionne tous les chemins de l’arbre qui mènent à $B$. Pour la partition $(A, \\overline{A})$ avec $0 < P(A) < 1$ :\n\n$$P(B) = P(A \\cap B) + P(\\overline{A} \\cap B) = P(A)\\,P_A(B) + P(\\overline{A})\\,P_{\\overline{A}}(B)$$'
            },
            {
              type: 'example',
              title: 'Test de dépistage et paradoxe des faux positifs (Bayes)',
              statement: 'Une maladie touche $2\\%$ d’une population ($P(M) = 0{,}02$). Un test est positif ($T$) dans $95\\%$ des cas chez les malades ($P_M(T) = 0{,}95$) et dans $5\\%$ des cas chez les personnes saines ($P_{\\overline{M}}(T) = 0{,}05$).\n1. Calculer $P(T)$.\n2. Sachant que le test est positif, quelle est la probabilité d’être réellement malade ?',
              solution: '**1.** $(M, \\overline{M})$ forme une **partition de l’univers** ($P(M) = 0{,}02$, $P(\\overline{M}) = 0{,}98$). Par la **formule des probabilités totales** :\n$$\\begin{aligned}\nP(T) &= P(M)\\,P_M(T) + P(\\overline{M})\\,P_{\\overline{M}}(T) \\\\\n&= 0{,}02 \\times 0{,}95 + 0{,}98 \\times 0{,}05 = 0{,}019 + 0{,}049 = 0{,}068\n\\end{aligned}$$\n\n**2.** On inverse le conditionnement (Bayes) :\n$$P_T(M) = \\frac{P(M \\cap T)}{P(T)} = \\frac{0{,}019}{0{,}068} = \\frac{19}{68} \\approx 0{,}2794$$\nUne personne positive n’a qu’environ **$27{,}9\\%$** de chances d’être malade : les $98\\%$ de personnes saines produisent plus de faux positifs que les $2\\%$ de malades ne produisent de vrais positifs.'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Indépendance de deux événements',
          blocks: [
            {
              type: 'definition',
              title: 'Événements indépendants',
              content: 'Deux événements $A$ et $B$ sont **indépendants** lorsque :\n\n$$P(A \\cap B) = P(A) \\times P(B)$$\n\n**En clair** : savoir que $A$ s’est réalisé ne change rien aux chances que $B$ se réalise. Si $P(A) > 0$, cela équivaut à **$P_A(B) = P(B)$** (les deux sous-arbres portent les mêmes probabilités).'
            },
            {
              type: 'theorem',
              title: 'Indépendance et passage au contraire',
              badge: 'Exigible',
              content: 'Si $A$ et $B$ sont indépendants, alors $A$ et $\\overline{B}$ sont indépendants (ainsi que $\\overline{A}$ et $B$, et $\\overline{A}$ et $\\overline{B}$).'
            },
            {
              type: 'proof',
              title: 'Si A et B sont indépendants, alors A et B̄ sont indépendants',
              exigible: true,
              content: 'Les événements $A \\cap B$ et $A \\cap \\overline{B}$ sont incompatibles et leur réunion vaut $A$, donc :\n$$P(A) = P(A \\cap B) + P(A \\cap \\overline{B})$$\nAvec $P(A \\cap B) = P(A)P(B)$, on obtient :\n$$\\begin{aligned}\nP(A \\cap \\overline{B}) &= P(A) - P(A \\cap B) = P(A) - P(A)P(B) \\\\\n&= P(A)\\bigl(1 - P(B)\\bigr) = P(A)\\,P(\\overline{B})\n\\end{aligned}$$\nDonc $A$ et $\\overline{B}$ sont indépendants.'
            },
            {
              type: 'warning',
              title: 'Indépendance ≠ Incompatibilité',
              content: '- **Incompatibles** : $A \\cap B = \\emptyset$ (ils ne peuvent pas se produire ensemble, donc $P(A \\cap B) = 0$).\n- **Indépendants** : $P(A \\cap B) = P(A)P(B)$.\n\nDeux événements incompatibles de probabilités non nulles ne sont **jamais** indépendants : $0 \\neq P(A)P(B)$ (si $A$ arrive, $B$ devient impossible !).'
            },
            {
              type: 'agrege',
              title: 'Loi binomiale et indépendance mutuelle',
              content: 'En Terminale, répéter $n$ épreuves de Bernoulli **indépendantes** donne la **loi binomiale** $\\mathcal{B}(n, p)$. En CPGE, attention pour trois événements $A, B, C$ : l’indépendance deux à deux ne suffit pas, il faut aussi $P(A \\cap B \\cap C) = P(A)P(B)P(C)$.'
            }
          ]
        }
      ],
      summary: [
        'Probabilité conditionnelle ($P(A) > 0$) : $P_A(B) = \\dfrac{P(A \\cap B)}{P(A)}$, donc $P(A \\cap B) = P(A)\\,P_A(B)$.',
        'Probabilités totales sur $(A, \\overline{A})$ : $P(B) = P(A)\\,P_A(B) + P(\\overline{A})\\,P_{\\overline{A}}(B)$ (citer la partition).',
        'Inversion (Bayes) : $P_B(A) = \\dfrac{P(A \\cap B)}{P(B)}$.',
        'Indépendance : $P(A \\cap B) = P(A)P(B)$ (se transmet aux contraires) — à ne pas confondre avec l’incompatibilité ($A \\cap B = \\emptyset$).'
      ]
    },

    /* =========================================================================
       1re-10 : Variables aléatoires discrètes
       ========================================================================= */
    {
      id: '1re-10',
      level: '1re',
      number: 10,
      title: 'Variables aléatoires discrètes',
      subtitle: 'Loi de probabilité, espérance E(X), variance V(X), formule de König-Huygens, écart-type et aX + b',
      duration: '3h30 d’étude',
      prerequisites: [
        'Probabilités conditionnelles et arbres pondérés (chapitre 9)',
        'Moyenne, variance et écart-type d’une série statistique (2de)',
        'Calcul algébrique avec le symbole somme $\\sum$'
      ],
      objectives: [
        'Établir la loi de probabilité d’une variable aléatoire discrète (contrôle $\\sum p_i = 1$)',
        'Calculer et interpréter l’espérance $E(X)$ (gain moyen, jeu équitable)',
        'Démontrer et appliquer la formule de König-Huygens pour $V(X)$ et $\\sigma(X)$',
        'Démontrer et utiliser les formules de $aX + b$ et simuler $X$ en Python'
      ],
      agregIntro: 'Une variable aléatoire associe un **nombre** à chaque issue d’une expérience (gain d’un jeu, nombre de défauts, temps d’attente). L’espérance $E(X)$ mesure sa valeur moyenne théorique, tandis que la variance $V(X)$ et l’écart-type $\\sigma(X)$ mesurent sa dispersion.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Variable aléatoire réelle et loi de probabilité',
          blocks: [
            {
              type: 'definition',
              title: 'Variable aléatoire et loi de probabilité',
              content: 'Soit $\\Omega$ un univers fini muni d’une probabilité $P$.\n\n**En clair** : une variable aléatoire $X$ associe un nombre réel à chaque issue possible, et sa loi liste la probabilité de chaque valeur prise.\n\n- On note $X(\\Omega) = \\{x_1, \\dots, x_n\\}$ les valeurs prises par $X$, et $\\{X = x_i\\}$ l’événement « $X$ prend la valeur $x_i$ ».\n- Donner la **loi de probabilité de $X$**, c’est dresser le tableau des couples $(x_i\\,;\\,p_i)$ avec $p_i = P(X = x_i)$.\n- **Contrôle obligatoire** : les événements $\\{X = x_i\\}$ formant une partition de $\\Omega$, on vérifie toujours :\n$$\\sum_{i=1}^n P(X = x_i) = 1$$'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Espérance mathématique E(X) et jeu équitable',
          blocks: [
            {
              type: 'definition',
              title: 'Espérance d’une variable aléatoire',
              content: 'L’**espérance** de $X$ est le nombre réel :\n\n$$E(X) = \\sum_{i=1}^n x_i\\,P(X = x_i) = x_1 p_1 + x_2 p_2 + \\dots + x_n p_n$$\n\n**En clair** : c’est la moyenne vers laquelle tend la moyenne des résultats quand on répète l’expérience un très grand nombre de fois *(loi des grands nombres)*.\n\n- **Jeu équitable** : si $G$ est le **gain algébrique** (somme reçue **moins la mise**), le jeu est équitable ssi **$E(G) = 0$** (favorable au joueur si $E(G) > 0$, défavorable si $E(G) < 0$).'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Variance V(X), formule de König-Huygens et écart-type σ(X)',
          blocks: [
            {
              type: 'definition',
              title: 'Variance et écart-type d’une variable aléatoire',
              content: 'Soit $X$ une variable aléatoire d’espérance $\\mu = E(X)$.\n\n**En clair** : ils mesurent la dispersion des résultats autour de $E(X)$ ; plus $\\sigma(X)$ est grand, plus les valeurs sont éparpillées.\n\n- **Variance** :\n$$V(X) = \\sum_{i=1}^n p_i\\bigl(x_i - E(X)\\bigr)^2 = E\\!\\left((X - E(X))^2\\right) \\ge 0$$\n- **Écart-type** (exprimé dans la **même unité** que $X$) :\n$$\\sigma(X) = \\sqrt{V(X)} \\ge 0$$'
            },
            {
              type: 'theorem',
              title: 'Formule de König-Huygens',
              badge: 'Exigible',
              content: 'Pour toute variable aléatoire discrète $X$ :\n\n$$V(X) = E(X^2) - \\bigl(E(X)\\bigr)^2 = \\left(\\sum_{i=1}^n p_i x_i^2\\right) - \\bigl(E(X)\\bigr)^2$$\n\n*(« Espérance du carré moins carré de l’espérance. »)*'
            },
            {
              type: 'proof',
              title: 'Formule de König-Huygens',
              exigible: true,
              content: 'Posons $\\mu = E(X)$ et développons $(x_i - \\mu)^2 = x_i^2 - 2\\mu x_i + \\mu^2$ :\n\n$$\\begin{aligned}\nV(X) &= \\sum_{i=1}^n p_i (x_i - \\mu)^2 = \\sum_{i=1}^n p_i (x_i^2 - 2\\mu x_i + \\mu^2) \\\\\n&= \\sum_{i=1}^n p_i x_i^2 - 2\\mu \\underbrace{\\sum_{i=1}^n p_i x_i}_{=\\,\\mu} + \\mu^2 \\underbrace{\\sum_{i=1}^n p_i}_{=\\,1} \\\\\n&= E(X^2) - 2\\mu^2 + \\mu^2 = E(X^2) - \\bigl(E(X)\\bigr)^2\n\\end{aligned}$$\n\nEn pratique, cette formule évite les écarts décimaux $(x_i - \\mu)^2$ et limite les erreurs de calcul.'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Transformation affine aX + b, exemple résolu et simulation Python',
          blocks: [
            {
              type: 'theorem',
              title: 'Effet d’une transformation affine Y = aX + b',
              badge: 'Exigible',
              content: 'Pour toute variable aléatoire $X$ et tous réels $a, b$, la variable $Y = aX + b$ vérifie :\n\n$$E(aX + b) = a\\,E(X) + b, \\qquad V(aX + b) = a^2\\,V(X), \\qquad \\sigma(aX + b) = |a|\\,\\sigma(X)$$\n\n**En clair** : ajouter une constante $b$ décale la moyenne de $b$ sans changer la dispersion ; multiplier par $a$ multiplie l’écart-type par $|a|$ et la variance par $a^2$.'
            },
            {
              type: 'proof',
              title: 'Espérance, variance et écart-type de aX + b',
              exigible: true,
              content: '**1. Espérance** :\n$$E(aX + b) = \\sum_{i=1}^n p_i (a x_i + b) = a\\sum_{i=1}^n p_i x_i + b\\sum_{i=1}^n p_i = a\\,E(X) + b$$\n\n**2. Variance** : la constante $b$ s’élimine dans l’écart à l’espérance :\n$$(a x_i + b) - E(aX + b) = a\\bigl(x_i - E(X)\\bigr)$$\nDonc :\n$$V(aX + b) = \\sum_{i=1}^n p_i \\Bigl[a\\bigl(x_i - E(X)\\bigr)\\Bigr]^2 = a^2 \\sum_{i=1}^n p_i\\bigl(x_i - E(X)\\bigr)^2 = a^2\\,V(X)$$\n\n**3. Écart-type** : $\\sigma(aX + b) = \\sqrt{a^2 V(X)} = |a|\\,\\sigma(X)$.'
            },
            {
              type: 'example',
              title: 'Jeu d’urne, König-Huygens et transformation affine',
              statement: 'Une urne contient $1$ boule dorée ($20$ €), $3$ argentées ($5$ €) et $6$ blanches ($0$ €). Un joueur mise $4$ € pour tirer une boule au hasard ; on note $G$ son gain algébrique.\n1. Déterminer la loi de $G$, puis $E(G)$, $V(G)$ et $\\sigma(G)$.\n2. Quelle mise rendrait le jeu équitable ?\n3. Si l’on double lots et mise ($Y = 2G$), donner sans tout recalculer $E(Y)$, $V(Y)$ et $\\sigma(Y)$.',
              solution: '**1.** Gains algébriques (lot $-$ mise de $4$ €) sur $10$ boules équiprobables : $-4$ €, $1$ € et $16$ €.\n\n| $g_i$ (en €) | $-4$ | $1$ | $16$ | Total |\n|---|---|---|---|---|\n| $P(G = g_i)$ | $0{,}6$ | $0{,}3$ | $0{,}1$ | $1$ |\n\n- **Espérance** : $E(G) = (-4)(0{,}6) + 1(0{,}3) + 16(0{,}1) = -0{,}5$ € (en moyenne, le joueur perd $0{,}50$ € par partie).\n- **Variance (König-Huygens)** :\n$$E(G^2) = 16(0{,}6) + 1(0{,}3) + 256(0{,}1) = 35{,}5$$\n$$V(G) = 35{,}5 - (-0{,}5)^2 = 35{,}25$$\n- **Écart-type** : $\\sigma(G) = \\sqrt{35{,}25} \\approx 5{,}94$ €.\n\n**2.** Avec $X$ le lot brut ($G = X - m$), $E(X) = E(G) + 4 = 3{,}50$ €. Jeu équitable $\\iff E(X - m) = 0 \\iff m = 3{,}50$ €.\n\n**3.** Pour $Y = 2G$ ($a = 2, b = 0$) : $E(Y) = -1$ €, $V(Y) = 4 \\times 35{,}25 = 141$ et $\\sigma(Y) = 2\\sqrt{35{,}25} \\approx 11{,}87$ €.'
            },
            {
              type: 'warning',
              title: 'Trois garde-fous indispensables',
              content: '- **$V(X) \\ge 0$ toujours** : une variance négative signale une erreur de carré ou de signe.\n- **Attention aux transformations** : $V(aX + b) = a^2 V(X)$ (ni $a V(X)$, ni $+ b$) et $\\sigma(aX + b) = |a|\\sigma(X)$ (valeur absolue !).\n- **Gain algébrique vs somme brute** : vérifier dans l’énoncé si la mise est déjà soustraite.'
            },
            {
              type: 'code',
              lang: 'python',
              title: 'Simulation Python de E(G) et σ(G)',
              code: 'import random\nimport math\n\ndef simuler_jeu(n=100000):\n    """Simule n parties du jeu d\'urne et calcule moyenne et écart-type empiriques."""\n    somme = 0.0\n    somme_carres = 0.0\n    for _ in range(n):\n        u = random.random()\n        if u < 0.1:\n            g = 16\n        elif u < 0.4:\n            g = 1\n        else:\n            g = -4\n        somme += g\n        somme_carres += g * g\n    moy = somme / n\n    var = somme_carres / n - moy * moy\n    return round(moy, 3), round(math.sqrt(var), 3)\n\nprint(simuler_jeu())  # Proche de (-0.5, 5.937)',
              explanation: 'König-Huygens permet de calculer la variance empirique en une seule boucle (`somme_carres / n - moy * moy`).'
            },
            {
              type: 'agrege',
              title: 'Sommes de variables et loi des grands nombres',
              content: 'En Terminale Spécialité, vous étudierez les **sommes de variables aléatoires** :\n- **Espérance** : $E(X + Y) = E(X) + E(Y)$ **toujours**, même sans indépendance.\n- **Variance** : $V(X + Y) = V(X) + V(Y)$ **uniquement si $X$ et $Y$ sont indépendantes**.\n- **Bienaymé-Tchebychev** : $P\\bigl(|X - E(X)| \\ge \\delta\\bigr) \\le \\dfrac{V(X)}{\\delta^2}$, qui démontre la loi faible des grands nombres.'
            }
          ]
        }
      ],
      summary: [
        'Loi de $X$ : tableau des valeurs $x_i$ et probabilités $p_i = P(X = x_i)$, avec contrôle $\\sum p_i = 1$.',
        'Espérance : $E(X) = \\sum p_i x_i$ (jeu équitable $\\iff E(G) = 0$ pour le gain algébrique).',
        'Variance par König-Huygens (exigible) : $V(X) = E(X^2) - (E(X))^2 \\ge 0$ ; écart-type $\\sigma(X) = \\sqrt{V(X)}$.',
        'Transformation affine $Y = aX + b$ : $E(Y) = aE(X) + b$, $V(Y) = a^2 V(X)$, $\\sigma(Y) = |a|\\sigma(X)$.'
      ]
    }
  );
})();
