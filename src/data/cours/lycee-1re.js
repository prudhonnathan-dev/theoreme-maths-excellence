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
        'Résoudre toute équation $ax^2 + bx + c = 0$ par le discriminant $\\Delta$ ou par raccourci expert',
        'Factoriser un trinôme et utiliser les relations somme/produit des racines',
        'Déterminer instantanément le signe d’un trinôme et résoudre des inéquations et équations bicarrées'
      ],
      agregIntro: 'Le second degré est le socle algébrique de toute la spécialité Mathématiques : il intervient dans l’étude du signe des dérivées, les intersections géométriques, les suites et l’optimisation. Maîtriser ce chapitre au niveau majorant signifie non seulement connaître les formules du discriminant, mais surtout savoir **éviter $\\Delta$** dès qu’une racine évidente ou une factorisation immédiate apparaît, et maîtriser la forme canonique qui gouverne toute la théorie.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Fonction polynôme du second degré et forme canonique',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Fonction polynôme du second degré (trinôme)',
              content: 'Une **fonction polynôme du second degré** (ou trinôme du second degré) est une fonction $f$ définie sur $\\mathbb{R}$ par :\n\n$$f(x) = ax^2 + bx + c \\qquad \\text{avec } a, b, c \\in \\mathbb{R} \\text{ et } a \\neq 0$$\n\nLa condition **$a \\neq 0$** est indispensable : si $a = 0$, $f$ est une fonction affine (de degré $\\le 1$).'
            },
            {
              type: 'theorem',
              title: 'Théorème — Forme canonique et variations de la parabole',
              badge: 'Exigible',
              content: 'Tout trinôme $f(x) = ax^2 + bx + c$ ($a \\neq 0$) s’écrit de manière unique sous **forme canonique** :\n\n$$f(x) = a(x - \\alpha)^2 + \\beta \\qquad \\text{avec} \\qquad \\alpha = -\\frac{b}{2a}, \\quad \\beta = f(\\alpha) = -\\frac{\\Delta}{4a}, \\quad \\Delta = b^2 - 4ac$$\n\nDans un repère orthogonal, la courbe représentative $\\mathcal{C}_f$ est une **parabole** de sommet $S(\\alpha\\,;\\,\\beta)$ et d’axe de symétrie vertical $x = \\alpha$ :\n- Si $a > 0$, la parabole est tournée vers le haut ; $f$ atteint un **minimum global** égal à $\\beta$ en $x = \\alpha$.\n- Si $a < 0$, la parabole est tournée vers le bas ; $f$ atteint un **maximum global** égal à $\\beta$ en $x = \\alpha$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Mise sous forme canonique complète',
              exigible: true,
              content: 'Soit $f(x) = ax^2 + bx + c$ avec $a \\neq 0$. Factorisons par $a$ (licite car $a \\neq 0$) :\n\n$$f(x) = a\\left(x^2 + \\frac{b}{a}x + \\frac{c}{a}\\right)$$\n\nReconnaissons le début du carré $\\left(x + \\dfrac{b}{2a}\\right)^2 = x^2 + \\dfrac{b}{a}x + \\dfrac{b^2}{4a^2}$, d’où $x^2 + \\dfrac{b}{a}x = \\left(x + \\dfrac{b}{2a}\\right)^2 - \\dfrac{b^2}{4a^2}$. En substituant :\n\n$$\\begin{aligned}\nf(x) &= a\\left[\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{b^2}{4a^2} + \\frac{c}{a}\\right] \\\\\n&= a\\left[\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{b^2 - 4ac}{4a^2}\\right] \\\\\n&= a\\left(x + \\frac{b}{2a}\\right)^2 - \\frac{b^2 - 4ac}{4a}\n\\end{aligned}$$\n\nEn posant $\\Delta = b^2 - 4ac$, $\\alpha = -\\dfrac{b}{2a}$ et $\\beta = -\\dfrac{\\Delta}{4a}$, on obtient bien :\n$$f(x) = a(x - \\alpha)^2 + \\beta$$\nDe plus, pour $x = \\alpha$, $f(\\alpha) = a(0)^2 + \\beta = \\beta$. Comme $(x - \\alpha)^2 \\ge 0$ pour tout $x \\in \\mathbb{R}$, on lit immédiatement que $f(x) - \\beta = a(x - \\alpha)^2$ est toujours du signe de $a$, ce qui démontre l’extremum en $\\alpha$ et les variations de $f$ !'
            },
            {
              type: 'variation',
              title: 'Tableau de variations de f(x) = ax² + bx + c dans le cas a > 0',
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
              title: 'Tableau de variations de f(x) = ax² + bx + c dans le cas a < 0',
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
              title: 'Théorème — Résolution de ax² + bx + c = 0 dans R',
              badge: 'Fondamental',
              content: 'Soit $(E) : ax^2 + bx + c = 0$ ($a \\neq 0$) de **discriminant** $\\Delta = b^2 - 4ac$.\n\n- **Si $\\Delta > 0$** : $(E)$ admet **deux racines réelles distinctes** :\n$$x_1 = \\frac{-b - \\sqrt{\\Delta}}{2a} \\qquad \\text{et} \\qquad x_2 = \\frac{-b + \\sqrt{\\Delta}}{2a}$$\n- **Si $\\Delta = 0$** : $(E)$ admet une **unique racine réelle** (dite *racine double*) :\n$$x_0 = -\\frac{b}{2a}$$\n- **Si $\\Delta < 0$** : $(E)$ n’admet **aucune solution réelle** ($\\mathcal{S} = \\emptyset$).'
            },
            {
              type: 'proof',
              title: 'Démonstration — Résolution par la forme canonique',
              exigible: true,
              content: 'D’après la forme canonique et puisque $a \\neq 0$ :\n$$ax^2 + bx + c = 0 \\iff \\left(x + \\frac{b}{2a}\\right)^2 - \\frac{\\Delta}{4a^2} = 0 \\iff \\left(x + \\frac{b}{2a}\\right)^2 = \\frac{\\Delta}{4a^2}$$\nComme $4a^2 > 0$, le signe de $\\dfrac{\\Delta}{4a^2}$ est celui de $\\Delta$ :\n- Si $\\Delta < 0$ : un carré ne pouvant être strictement négatif, il n’y a aucune solution réelle.\n- Si $\\Delta = 0$ : $\\left(x + \\dfrac{b}{2a}\\right)^2 = 0 \\iff x = -\\dfrac{b}{2a}$.\n- Si $\\Delta > 0$ : $\\sqrt{\\dfrac{\\Delta}{4a^2}} = \\dfrac{\\sqrt{\\Delta}}{2|a|}$, d’où $x + \\dfrac{b}{2a} = \\pm \\dfrac{\\sqrt{\\Delta}}{2a}$, c’est-à-dire $x = \\dfrac{-b \\pm \\sqrt{\\Delta}}{2a}$.'
            },
            {
              type: 'method',
              title: 'Méthode du majorant — Quand NE PAS calculer Δ !',
              steps: [
                'Si **$c = 0$** ($ax^2 + bx = 0$) : factoriser par $x$ immédiatement : $x(ax + b) = 0$.',
                'Si **$b = 0$** ($ax^2 + c = 0$) : isoler $x^2 = -\\dfrac{c}{a}$ directement.',
                'Repérer une **identité remarquable** : $4x^2 - 12x + 9 = (2x - 3)^2 = 0$.',
                'Tester mentalement les **racines évidentes** $\\pm 1, \\pm 2$ : si $a + b + c = 0$, alors $x_1 = 1$ est racine et l’autre vaut $x_2 = \\dfrac{c}{a}$ ; si $a - b + c = 0$, alors $x_1 = -1$ et $x_2 = -\\dfrac{c}{a}$ !'
              ],
              content: 'Éviter un calcul inutile de $\\Delta$ économise un temps précieux et élimine les erreurs de signe.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Factorisation, somme et produit des racines',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Factorisation du trinôme et relations de Viète (somme et produit)',
              badge: 'Exigible',
              content: 'Soit $f(x) = ax^2 + bx + c$ ($a \\neq 0$) de discriminant $\\Delta = b^2 - 4ac$.\n\n1. **Factorisation dans $\\mathbb{R}$** :\n   - Si $\\Delta > 0$ (racines $x_1, x_2$) : $\\quad f(x) = a(x - x_1)(x - x_2)$.\n   - Si $\\Delta = 0$ (racine double $x_0$) : $\\quad f(x) = a(x - x_0)^2$.\n   - Si $\\Delta < 0$ : $f(x)$ ne se factorise pas en facteurs du 1er degré dans $\\mathbb{R}$.\n\n2. **Somme et produit des racines** : lorsque $\\Delta \\ge 0$, les racines $x_1, x_2$ (éventuellement confondues si $\\Delta = 0$) vérifient :\n\n$$S = x_1 + x_2 = -\\frac{b}{a} \\qquad \\text{et} \\qquad P = x_1 x_2 = \\frac{c}{a}$$\n\n*Réciproquement*, deux réels ont pour somme $S$ et pour produit $P$ si et seulement s’ils sont les racines de l’équation $X^2 - SX + P = 0$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Relations somme et produit des racines',
              exigible: true,
              content: 'Lorsque $\\Delta \\ge 0$, on a $f(x) = a(x - x_1)(x - x_2)$. Développons cette forme factorisée :\n$$a(x - x_1)(x - x_2) = a\\bigl(x^2 - (x_1 + x_2)x + x_1 x_2\\bigr) = ax^2 - a(x_1 + x_2)x + a x_1 x_2$$\nEn identifiant les coefficients avec $ax^2 + bx + c$ (ou directement depuis les formules $x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$) :\n$$\\begin{aligned}\nx_1 + x_2 &= \\frac{-b - \\sqrt{\\Delta} - b + \\sqrt{\\Delta}}{2a} = \\frac{-2b}{2a} = -\\frac{b}{a} \\\\\nx_1 x_2 &= \\frac{(-b)^2 - (\\sqrt{\\Delta})^2}{4a^2} = \\frac{b^2 - (b^2 - 4ac)}{4a^2} = \\frac{4ac}{4a^2} = \\frac{c}{a}\n\\end{aligned}$$\nRemarquons au passage que l’abscisse du sommet $\\alpha = -\\dfrac{b}{2a} = \\dfrac{x_1 + x_2}{2}$ est bien le **milieu** des deux racines (symétrie de la parabole).'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Oublier le facteur dominant a !',
              content: 'La faute la plus fréquente en factorisation consiste à écrire $2x^2 - 7x + 5 = (x - 1)\\left(x - \\frac{5}{2}\\right)$ en oubliant le coefficient $a = 2$ !\n\nLa factorisation exacte est :\n$$2x^2 - 7x + 5 = \\mathbf{2}(x - 1)\\left(x - \\frac{5}{2}\\right) = (x - 1)(2x - 5)$$'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Signe du trinôme et interprétation graphique',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Signe d’un trinôme ax² + bx + c',
              badge: 'Fondamental',
              content: 'Pour tout trinôme $f(x) = ax^2 + bx + c$ ($a \\neq 0$) :\n\n- **Si $\\Delta < 0$** : $f(x)$ ne s’annule jamais et est **toujours strictement du signe de $a$** sur $\\mathbb{R}$.\n- **Si $\\Delta = 0$** : $f(x)$ s’annule uniquement en $x_0 = -\\dfrac{b}{2a}$ et est **du signe de $a$** partout ailleurs.\n- **Si $\\Delta > 0$** (avec $x_1 < x_2$) : $f(x)$ est **du signe de $a$ à l’extérieur des racines** (sur $]-\\infty\\,;\\,x_1[ \\cup ]x_2\\,;\\,+\\infty[$) et **du signe contraire de $a$ entre les racines** (sur $]x_1\\,;\\,x_2[$).'
            },
            {
              type: 'variation',
              title: 'Tableau de signes du trinôme dans le cas Δ > 0 (x1 < x2) et a > 0',
              x: ['-\\infty', 'x_1', 'x_2', '+\\infty'],
              rows: [
                { label: '$ax^2 + bx + c$', type: 'sign', values: ['+', '0', '-', '0', '+'] }
              ]
            },
            {
              type: 'svg',
              title: 'Les six configurations de la parabole y = ax² + bx + c selon les signes de a et Δ',
              caption: 'Ligne supérieure : a > 0 (convexe, tournée vers le haut). Ligne inférieure : a < 0 (concave, tournée vers le bas). Colonnes : Δ > 0, Δ = 0, Δ < 0.',
              svg: '<svg viewBox="0 0 540 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Les 6 configurations d’une parabole selon a et Delta"><text x="72" y="18" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1e3a8a">Δ &gt; 0 (2 racines)</text><text x="234" y="18" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1e3a8a">Δ = 0 (1 racine)</text><text x="394" y="18" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1e3a8a">Δ &lt; 0 (0 racine)</text><text x="8" y="75" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#047857">a &gt; 0</text><text x="8" y="175" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#b91c1c">a &lt; 0</text><line x1="55" y1="82" x2="195" y2="82" stroke="#64748b" stroke-width="1.4"/><path d="M 75 34 Q 125 145, 175 34" fill="none" stroke="#1d4ed8" stroke-width="2.2"/><circle cx="96" cy="82" r="3.2" fill="#0f172a"/><circle cx="154" cy="82" r="3.2" fill="#0f172a"/><text x="68" y="74" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#047857">+</text><text x="121" y="102" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#b91c1c">−</text><text x="176" y="74" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#047857">+</text><line x1="215" y1="82" x2="355" y2="82" stroke="#64748b" stroke-width="1.4"/><path d="M 235 30 Q 285 134, 335 30" fill="none" stroke="#1d4ed8" stroke-width="2.2"/><circle cx="285" cy="82" r="3.2" fill="#0f172a"/><text x="235" y="74" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#047857">+</text><text x="330" y="74" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#047857">+</text><line x1="375" y1="82" x2="515" y2="82" stroke="#64748b" stroke-width="1.4"/><path d="M 395 26 Q 445 106, 495 26" fill="none" stroke="#1d4ed8" stroke-width="2.2"/><text x="441" y="54" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#047857">+</text><line x1="55" y1="168" x2="195" y2="168" stroke="#64748b" stroke-width="1.4"/><path d="M 75 216 Q 125 105, 175 216" fill="none" stroke="#b45309" stroke-width="2.2"/><circle cx="96" cy="168" r="3.2" fill="#0f172a"/><circle cx="154" cy="168" r="3.2" fill="#0f172a"/><text x="68" y="185" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#b91c1c">−</text><text x="121" y="156" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#047857">+</text><text x="176" y="185" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#b91c1c">−</text><line x1="215" y1="168" x2="355" y2="168" stroke="#64748b" stroke-width="1.4"/><path d="M 235 220 Q 285 116, 335 220" fill="none" stroke="#b45309" stroke-width="2.2"/><circle cx="285" cy="168" r="3.2" fill="#0f172a"/><text x="235" y="185" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#b91c1c">−</text><text x="330" y="185" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#b91c1c">−</text><line x1="375" y1="168" x2="515" y2="168" stroke="#64748b" stroke-width="1.4"/><path d="M 395 224 Q 445 144, 495 224" fill="none" stroke="#b45309" stroke-width="2.2"/><text x="441" y="205" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#b91c1c">−</text></svg>'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Inéquation du second degré et équation bicarrée',
              statement: '1. Résoudre dans $\\mathbb{R}$ l’inéquation $-2x^2 + 5x + 3 \\ge 0$.\n2. Résoudre dans $\\mathbb{R}$ l’équation bicarrée $x^4 - 5x^2 + 4 = 0$.',
              solution: '1. Posons $P(x) = -2x^2 + 5x + 3$ ($a = -2 < 0$, $b = 5$, $c = 3$).\n$$\\Delta = 5^2 - 4(-2)(3) = 25 + 24 = 49 = 7^2 > 0$$\nLes deux racines distinctes sont :\n$$x_1 = \\frac{-5 + 7}{-4} = -\\frac{1}{2} \\qquad \\text{et} \\qquad x_2 = \\frac{-5 - 7}{-4} = 3$$\n*Contrôle rapide par somme et produit* : $x_1 + x_2 = \\dfrac{5}{2} = -\\dfrac{b}{a}$ et $x_1 x_2 = -\\dfrac{3}{2} = \\dfrac{c}{a}$. Exact !\nComme $a = -2 < 0$, $P(x)$ est positif ou nul **entre les racines** :\n$$\\mathcal{S}_1 = \\left[-\\frac{1}{2}\\,;\\,3\\right]$$\n\n2. Posons le changement de variable $X = x^2$ (avec la contrainte **$X \\ge 0$**). L’équation devient :\n$$X^2 - 5X + 4 = 0$$\n$X_1 = 1$ est racine évidente ($1 - 5 + 4 = 0$), donc par le produit $X_1 X_2 = 4$, l’autre racine est $X_2 = 4$. Ces deux valeurs sont positives, d’où :\n$$x^2 = 1 \\quad \\text{ou} \\quad x^2 = 4 \\iff x \\in \\{-2\\,;\\,-1\\,;\\,1\\,;\\,2\\}$$'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa)',
              content: 'En Terminale Maths Expertes, la barrière $\\Delta < 0$ s’efface dans l’ensemble $\\mathbb{C}$ des nombres complexes : le trinôme admet alors deux racines complexes conjuguées $z_{1,2} = \\dfrac{-b \\pm i\\sqrt{-\\Delta}}{2a}$, et les relations de Viète ($z_1 + z_2 = -b/a$, $z_1 z_2 = c/a$) restent intégralement valables — elles se généralisent en CPGE à tout polynôme scindé de degré $n$ !'
            }
          ]
        }
      ],
      summary: [
        'Forme canonique : $ax^2 + bx + c = a(x - \\alpha)^2 + \\beta$ avec $\\alpha = -\\dfrac{b}{2a}$ et $\\beta = f(\\alpha) = -\\dfrac{\\Delta}{4a}$, sommet de la parabole.',
        'Discriminant $\\Delta = b^2 - 4ac$ : $\\Delta > 0$ (2 racines $\\frac{-b \\pm \\sqrt{\\Delta}}{2a}$), $\\Delta = 0$ (racine double $-\\frac{b}{2a}$), $\\Delta < 0$ (aucune racine réelle).',
        'Relations somme/produit ($\\Delta \\ge 0$) : $x_1 + x_2 = -\\dfrac{b}{a}$ et $x_1 x_2 = \\dfrac{c}{a}$ ; ne jamais oublier le facteur $a$ dans $a(x - x_1)(x - x_2)$.',
        'Signe du trinôme : du signe de $a$ à l’extérieur des racines (et partout si $\\Delta \\le 0$), du signe de $-a$ entre les racines.'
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
        'Calcul littéral, quantités conjuguées et fractions rationnelles'
      ],
      objectives: [
        'Calculer un taux d’accroissement, le nombre dérivé $f\'(a)$ et l’équation de la tangente en $a$',
        'Savoir démontrer les dérivées exigibles de $x^2$, $1/x$, $\\sqrt{x}$ et du produit $uv$',
        'Savoir démontrer que la fonction valeur absolue n’est pas dérivable en $0$',
        'Calculer sans erreur la dérivée de toute somme, produit, quotient et composée affine $g(ax + b)$'
      ],
      agregIntro: 'La dérivation, inventée conjointement par Newton et Leibniz au $\\text{XVII}^{\\text{e}}$ siècle, est sans doute l’outil le plus puissant de l’analyse mathématique et de la physique. En passant de la pente d’une sécante à celle de la tangente par passage à la limite $h \\to 0$, on transforme une fonction courbe en son approximation affine locale. Toutes les démonstrations de ce chapitre sont des classiques exigibles.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Taux d’accroissement, nombre dérivé et équation de la tangente',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Taux d’accroissement et nombre dérivé en a',
              content: 'Soit $f$ une fonction définie sur un intervalle ouvert $I$ et $a \\in I$.\n\n- Pour tout réel $h \\neq 0$ tel que $a + h \\in I$, le **taux d’accroissement** (ou taux de variation) de $f$ entre $a$ et $a + h$ est le quotient :\n$$\\tau_a(h) = \\frac{f(a + h) - f(a)}{h}$$\nGéométriquement, $\\tau_a(h)$ est le **coefficient directeur de la sécante** $(AM_h)$ reliant $A\\bigl(a\\,;\\,f(a)\\bigr)$ à $M_h\\bigl(a + h\\,;\\,f(a + h)\\bigr)$.\n- On dit que $f$ est **dérivable en $a$** lorsque $\\tau_a(h)$ tend vers un **nombre réel fini** $\\ell$ quand $h$ tend vers $0$. Ce réel $\\ell$ s’appelle le **nombre dérivé** de $f$ en $a$ et se note $f\'(a)$ :\n$$f\'(a) = \\lim_{h \\to 0} \\frac{f(a + h) - f(a)}{h}$$'
            },
            {
              type: 'theorem',
              title: 'Théorème — Équation réduite de la tangente',
              badge: 'Exigible',
              content: 'Si $f$ est dérivable en $a$, la courbe $\\mathcal{C}_f$ admet au point $A\\bigl(a\\,;\\,f(a)\\bigr)$ une **tangente** $T_a$ (position limite des sécantes $(AM_h)$ lorsque $h \\to 0$) de coefficient directeur $f\'(a)$, dont l’équation réduite est :\n\n$$T_a : \\quad y = f\'(a)(x - a) + f(a)$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Équation de la tangente T_a',
              exigible: true,
              content: 'La tangente $T_a$ n’est pas verticale et a pour pente $m = f\'(a)$ : son équation réduite est donc de la forme $y = f\'(a)x + p$.\n\nDe plus, le point $A\\bigl(a\\,;\\,f(a)\\bigr)$ appartient à $T_a$, donc ses coordonnées vérifient l’équation :\n$$f(a) = f\'(a) \\cdot a + p \\iff p = f(a) - a f\'(a)$$\nEn reportant $p$, on obtient :\n$$y = f\'(a)x + f(a) - a f\'(a) = f\'(a)(x - a) + f(a)$$'
            },
            {
              type: 'svg',
              title: 'Interprétation géométrique : de la sécante (AM_h) à la tangente T_a',
              caption: 'Lorsque h → 0, le point M_h glisse sur C_f vers A et la sécante pivote pour venir épouser la tangente T_a de pente f’(a).',
              svg: '<svg viewBox="0 0 490 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Sécante tendant vers la tangente en A"><defs><marker id="arr-1re2-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/></marker></defs><line x1="35" y1="195" x2="465" y2="195" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-1re2-1)"/><line x1="60" y1="215" x2="60" y2="18" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-1re2-1)"/><path d="M 85 182 Q 245 170, 420 32" fill="none" stroke="#1d4ed8" stroke-width="2.6"/><line x1="120" y1="185" x2="425" y2="85" stroke="#047857" stroke-width="2.2"/><line x1="150" y1="190" x2="415" y2="42" stroke="#b45309" stroke-width="1.7" stroke-dasharray="6 4"/><line x1="215" y1="154" x2="215" y2="195" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="350" y1="78" x2="350" y2="195" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="60" y1="154" x2="215" y2="154" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="60" y1="78" x2="350" y2="78" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3 3"/><circle cx="215" cy="154" r="4.5" fill="#047857"/><circle cx="350" cy="78" r="4.5" fill="#b45309"/><text x="200" y="143" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#047857">A</text><text x="330" y="66" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#b45309">M_h</text><text x="211" y="212" font-family="Georgia, serif" font-size="13" fill="#334155">a</text><text x="336" y="212" font-family="Georgia, serif" font-size="13" fill="#334155">a + h</text><text x="24" y="158" font-family="Georgia, serif" font-size="12" fill="#334155">f(a)</text><text x="10" y="82" font-family="Georgia, serif" font-size="12" fill="#334155">f(a+h)</text><text x="424" y="34" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#1d4ed8">C_f</text><text x="392" y="114" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#047857">Tangente T_a</text><text x="260" y="96" font-family="Inter, sans-serif" font-size="12" fill="#b45309">Sécante (AM_h)</text></svg>'
            },
            {
              type: 'proof',
              title: 'Démonstration — Non-dérivabilité de la fonction valeur absolue en 0',
              exigible: true,
              content: 'Soit $f(x) = |x|$ sur $\\mathbb{R}$. Étudions le taux d’accroissement en $a = 0$ pour $h \\neq 0$ :\n$$\\tau_0(h) = \\frac{|0 + h| - |0|}{h} = \\frac{|h|}{h}$$\n- **À droite ($h > 0$)** : $|h| = h$, donc $\\tau_0(h) = \\dfrac{h}{h} = 1 \\xrightarrow[h \\to 0^+]{} 1$.\n- **À gauche ($h < 0$)** : $|h| = -h$, donc $\\tau_0(h) = \\dfrac{-h}{h} = -1 \\xrightarrow[h \\to 0^-]{} -1$.\n\nLes limites à droite et à gauche étant **différentes** ($1 \\neq -1$), le taux d’accroissement n’admet pas de limite en $0$. La fonction $x \\mapsto |x|$ n’est donc **pas dérivable en $0$** (sa courbe présente un « point anguleux » en $O$).'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Dérivées des fonctions usuelles (démonstrations exigibles)',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Tableau des dérivées des fonctions de référence',
              badge: 'Exigible',
              content: '| Fonction $f(x)$ | Ensemble de définition $D_f$ | Ensemble de dérivabilité $D_{f\'}$ | Dérivée $f\'(x)$ |\n|---|---|---|---|\n| $k$ (constante) | $\\mathbb{R}$ | $\\mathbb{R}$ | $0$ |\n| $x$ | $\\mathbb{R}$ | $\\mathbb{R}$ | $1$ |\n| $ax + b$ | $\\mathbb{R}$ | $\\mathbb{R}$ | $a$ |\n| $x^2$ | $\\mathbb{R}$ | $\\mathbb{R}$ | $2x$ |\n| $x^n$ ($n \\in \\mathbb{N}^*$) | $\\mathbb{R}$ | $\\mathbb{R}$ | $n x^{n-1}$ |\n| $\\dfrac{1}{x}$ | $\\mathbb{R}^*$ | $\\mathbb{R}^*$ | $-\\dfrac{1}{x^2}$ |\n| $\\dfrac{1}{x^n} = x^{-n}$ ($n \\in \\mathbb{N}^*$) | $\\mathbb{R}^*$ | $\\mathbb{R}^*$ | $-\\dfrac{n}{x^{n+1}}$ |\n| $\\sqrt{x}$ | $[0\\,;\\,+\\infty[$ | **$]0\\,;\\,+\\infty[$** | $\\dfrac{1}{2\\sqrt{x}}$ |'
            },
            {
              type: 'proof',
              title: 'Démonstration — Dérivées exigibles de x², 1/x et √x',
              exigible: true,
              content: '**1. Fonction carré $f(x) = x^2$ en tout $a \\in \\mathbb{R}$** : pour $h \\neq 0$,\n$$\\frac{(a + h)^2 - a^2}{h} = \\frac{a^2 + 2ah + h^2 - a^2}{h} = \\frac{h(2a + h)}{h} = 2a + h \\xrightarrow[h \\to 0]{} 2a$$\nDonc $f$ est dérivable sur $\\mathbb{R}$ et $f\'(x) = 2x$.\n\n**2. Fonction inverse $g(x) = \\dfrac{1}{x}$ en tout $a \\in \\mathbb{R}^*$** : pour $h \\neq 0$ tel que $a + h \\neq 0$,\n$$\\frac{\\frac{1}{a + h} - \\frac{1}{a}}{h} = \\frac{\\frac{a - (a + h)}{a(a + h)}}{h} = \\frac{-h}{h\\,a(a + h)} = \\frac{-1}{a(a + h)} \\xrightarrow[h \\to 0]{} -\\frac{1}{a^2}$$\nDonc $g$ est dérivable sur $\\mathbb{R}^*$ et $g\'(x) = -\\dfrac{1}{x^2}$.\n\n**3. Fonction racine carrée $r(x) = \\sqrt{x}$** :\n- **En $a > 0$** : pour $h \\neq 0$ tel que $a + h \\ge 0$, multiplions par la quantité conjuguée $\\sqrt{a + h} + \\sqrt{a} > 0$ :\n$$\\frac{\\sqrt{a + h} - \\sqrt{a}}{h} = \\frac{(\\sqrt{a + h} - \\sqrt{a})(\\sqrt{a + h} + \\sqrt{a})}{h(\\sqrt{a + h} + \\sqrt{a})} = \\frac{h}{h(\\sqrt{a + h} + \\sqrt{a})} = \\frac{1}{\\sqrt{a + h} + \\sqrt{a}} \\xrightarrow[h \\to 0]{} \\frac{1}{2\\sqrt{a}}$$\nDonc $r$ est dérivable sur $]0\\,;\\,+\\infty[$ et $r\'(x) = \\dfrac{1}{2\\sqrt{x}}$.\n- **En $a = 0$** : pour $h > 0$, $\\dfrac{\\sqrt{0 + h} - \\sqrt{0}}{h} = \\dfrac{\\sqrt{h}}{h} = \\dfrac{1}{\\sqrt{h}} \\xrightarrow[h \\to 0^+]{} +\\infty$. La limite n’est pas finie : la fonction racine carrée n’est **pas dérivable en $0$** (demi-tangente verticale en $O$).'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Règles opératoires de dérivation',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Opérations sur les fonctions dérivables',
              badge: 'Exigible',
              content: 'Soient $u$ et $v$ deux fonctions dérivables sur un intervalle $I$, et $k \\in \\mathbb{R}$ :\n\n- **Somme** : $(u + v)\' = u\' + v\'$\n- **Produit par un réel** : $(ku)\' = k u\'$\n- **Produit** : $(uv)\' = u\'v + uv\'$\n- **Inverse** (si $v$ ne s’annule pas sur $I$) : $\\left(\\dfrac{1}{v}\\right)\' = -\\dfrac{v\'}{v^2}$\n- **Quotient** (si $v$ ne s’annule pas sur $I$) : $\\left(\\dfrac{u}{v}\\right)\' = \\dfrac{u\'v - uv\'}{v^2}$\n- **Composée affine** : si $g$ est dérivable sur $J$ et $ax + b \\in J$ pour tout $x \\in I$, alors $f(x) = g(ax + b)$ est dérivable sur $I$ et :\n$$f\'(x) = a \\, g\'(ax + b)$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Dérivée d’un produit (uv)’ = u’v + uv’ et du quotient',
              exigible: true,
              content: '**1. Produit $uv$ en $a \\in I$** : pour $h \\neq 0$ tel que $a + h \\in I$, ajoutons et retranchons le terme pivot $u(a)v(a + h)$ au numérateur :\n$$\\begin{aligned}\n\\frac{u(a + h)v(a + h) - u(a)v(a)}{h} &= \\frac{u(a + h)v(a + h) - u(a)v(a + h) + u(a)v(a + h) - u(a)v(a)}{h} \\\\\n&= \\frac{u(a + h) - u(a)}{h}\\,v(a + h) + u(a)\\,\\frac{v(a + h) - v(a)}{h}\n\\end{aligned}$$\nOr $v$ étant dérivable en $a$, $v(a + h) = v(a) + h\\,\\dfrac{v(a + h) - v(a)}{h} \\xrightarrow[h \\to 0]{} v(a)$. Par passage à la limite quand $h \\to 0$ :\n$$\\frac{u(a + h)v(a + h) - u(a)v(a)}{h} \\xrightarrow[h \\to 0]{} u\'(a)v(a) + u(a)v\'(a)$$\n\n**2. Déduction du quotient** : en écrivant $\\dfrac{u}{v} = u \\times \\dfrac{1}{v}$ et en appliquant la règle du produit puis de l’inverse :\n$$\\left(\\frac{u}{v}\\right)\' = u\'\\cdot\\frac{1}{v} + u\\cdot\\left(-\\frac{v\'}{v^2}\\right) = \\frac{u\'v - uv\'}{v^2}$$'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Calcul pratique, exemples résolus et vigilances',
          blocks: [
            {
              type: 'example',
              title: 'Exemple résolu — Calculs de dérivées et équation de tangente',
              statement: '1. Dériver $f(x) = \\dfrac{2x - 1}{x^2 + 3}$ sur $\\mathbb{R}$, puis déterminer l’équation réduite de la tangente $T_1$ à $\\mathcal{C}_f$ au point d’abscisse $1$.\n2. Dériver $g(x) = (3x - 2)\\sqrt{x}$ sur $]0\\,;\\,+\\infty[$ et mettre $g\'(x)$ sous la forme d’un unique quotient.',
              solution: '1. Comme $x^2 + 3 \\ge 3 > 0$, $f$ est dérivable sur $\\mathbb{R}$ comme quotient de fonctions dérivables à dénominateur non nul. Avec $u(x) = 2x - 1$ ($u\'(x) = 2$) et $v(x) = x^2 + 3$ ($v\'(x) = 2x$) :\n$$f\'(x) = \\frac{2(x^2 + 3) - (2x - 1)(2x)}{(x^2 + 3)^2} = \\frac{2x^2 + 6 - 4x^2 + 2x}{(x^2 + 3)^2} = \\frac{-2x^2 + 2x + 6}{(x^2 + 3)^2}$$\nEn $a = 1$ : $f(1) = \\dfrac{1}{4}$ et $f\'(1) = \\dfrac{-2 + 2 + 6}{16} = \\dfrac{6}{16} = \\dfrac{3}{8}$. L’équation de $T_1$ est :\n$$y = \\frac{3}{8}(x - 1) + \\frac{1}{4} = \\frac{3}{8}x - \\frac{1}{8}$$\n\n2. $g$ est dérivable sur $]0\\,;\\,+\\infty[$ (attention : $\\sqrt{x}$ n’est pas dérivable en $0$ !). Par la règle du produit :\n$$g\'(x) = 3\\sqrt{x} + (3x - 2)\\frac{1}{2\\sqrt{x}} = \\frac{3\\sqrt{x} \\cdot 2\\sqrt{x} + 3x - 2}{2\\sqrt{x}} = \\frac{6x + 3x - 2}{2\\sqrt{x}} = \\frac{9x - 2}{2\\sqrt{x}}$$'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Trois fautes fatales en dérivation',
              content: '1. **$(uv)\' \\neq u\'v\'$** ! La dérivée d’un produit n’est JAMAIS le produit des dérivées.\n2. **Ne jamais développer le carré $v(x)^2$ au dénominateur** d’un quotient : il est déjà positif et factorisé, parfait pour l’étude du signe !\n3. **Distinguer $D_f$ et $D_{f\'}$** : $x \\mapsto \\sqrt{x}$ est définie sur $[0\\,;\\,+\\infty[$ mais dérivable uniquement sur $]0\\,;\\,+\\infty[$.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa)',
              content: 'Écrire que $f$ est dérivable en $a$ équivaut exactement à écrire l’**approximation affine** (développement limité d’ordre $1$ en CPGE) :\n$$f(a + h) = f(a) + f\'(a)h + h\\,\\varepsilon(h) \\qquad \\text{avec } \\lim_{h \\to 0} \\varepsilon(h) = 0$$\nAinsi, au voisinage de $a$, $f(a + h) \\approx f(a) + f\'(a)h$ : c’est le principe de la **méthode d’Euler** pour approcher numériquement les solutions d’équations différentielles.'
            }
          ]
        }
      ],
      summary: [
        'Nombre dérivé : $f\'(a) = \\lim_{h \\to 0} \\dfrac{f(a+h)-f(a)}{h}$ ; équation de la tangente : $y = f\'(a)(x - a) + f(a)$.',
        'Dérivées usuelles : $(x^n)\' = nx^{n-1}$, $(1/x)\' = -1/x^2$, $(\\sqrt{x})\' = \\dfrac{1}{2\\sqrt{x}}$ sur $]0\\,;\\,+\\infty[$ (non dérivable en $0$, tout comme $|x|$).',
        'Opérations : $(uv)\' = u\'v + uv\'$, $(u/v)\' = \\dfrac{u\'v - uv\'}{v^2}$, $(g(ax+b))\' = a g\'(ax+b)$.',
        'Ne jamais développer le dénominateur $v^2$ ; toujours simplifier et factoriser le numérateur pour préparer l’étude du signe.'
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
        'Signe d’une expression affine et d’un trinôme du second degré (chapitre 1)',
        'Tableaux de signes et tableaux de variations'
      ],
      objectives: [
        'Relier rigoureusement le signe de $f\'$ sur un intervalle au sens de variation de $f$',
        'Identifier et justifier les extremums locaux (condition nécessaire et condition suffisante)',
        'Conduire une étude complète de fonction polynôme ou rationnelle avec tableau de variations',
        'Modéliser et résoudre un problème d’optimisation géométrique ou économique, et démontrer des inégalités par dérivation'
      ],
      agregIntro: 'Ce chapitre récolte les fruits de toute la théorie de la dérivation. L’étude du signe de $f\'$ devient l’arme universelle pour déterminer les variations d’une fonction complexe, localiser ses extremums et prouver des inégalités fines. Attention toutefois : le théorème fondamental ne s’applique que **sur un intervalle**, et l’annulation $f\'(c) = 0$ seule ne suffit jamais à garantir un extremum !',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Lien entre signe de la dérivée et sens de variation',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Signe de f’ et variations de f sur un INTERVALLE',
              badge: 'Fondamental',
              content: 'Soit $f$ une fonction dérivable sur un **intervalle** $I$ :\n\n1. $f$ est **croissante** sur $I \\iff \\forall x \\in I,\\; f\'(x) \\ge 0$.\n2. $f$ est **décroissante** sur $I \\iff \\forall x \\in I,\\; f\'(x) \\le 0$.\n3. $f$ est **constante** sur $I \\iff \\forall x \\in I,\\; f\'(x) = 0$.\n4. **Monotonie stricte** : si $f\'(x) > 0$ (resp. $f\'(x) < 0$) sur $I$, sauf éventuellement en un nombre fini de points isolés où $f\'$ s’annule, alors $f$ est **strictement croissante** (resp. **strictement décroissante**) sur $I$.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — L’hypothèse « sur un intervalle » est cruciale !',
              content: '- La fonction $f : x \\mapsto \\dfrac{1}{x}$ vérifie $f\'(x) = -\\dfrac{1}{x^2} < 0$ pour tout $x \\in \\mathbb{R}^*$, mais **n’est pas décroissante sur $\\mathbb{R}^*$** car $\\mathbb{R}^* = ]-\\infty\\,;\\,0[ \\cup ]0\\,;\\,+\\infty[$ n’est pas un intervalle : on doit impérativement écrire qu’elle est strictement décroissante **sur $]-\\infty\\,;\\,0[$ et sur $]0\\,;\\,+\\infty[$**.\n- De même, si $f\' = 0$ sur une réunion de deux intervalles disjoints, $f$ est constante sur *chaque* intervalle, mais les deux constantes peuvent être distinctes !'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Extremums locaux et tangentes horizontales',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Extremum local',
              content: 'Soit $f$ définie sur un intervalle $I$ et $c \\in I$. On dit que $f(c)$ est un **maximum local** (resp. **minimum local**) de $f$ s’il existe un intervalle ouvert $J$ contenant $c$ tel que pour tout $x \\in I \\cap J$, $f(x) \\le f(c)$ (resp. $f(x) \\ge f(c)$).'
            },
            {
              type: 'theorem',
              title: 'Théorème — Caractérisation des extremums locaux (Fermat)',
              badge: 'Fondamental',
              content: 'Soit $f$ une fonction dérivable sur un **intervalle ouvert** $I$ et $c \\in I$ :\n\n1. **Condition nécessaire** : si $f$ admet un extremum local en $c$, alors $f\'(c) = 0$ (la courbe admet une **tangente horizontale** au point d’abscisse $c$).\n2. **Condition suffisante** : si $f\'$ s’annule en $c$ **en changeant de signe**, alors $f$ admet un extremum local en $c$ :\n   - passage de $+$ à $-$ : **maximum local** ;\n   - passage de $-$ à $+$ : **minimum local**.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — f’(c) = 0 ne garantit PAS un extremum !',
              content: 'La réciproque de la condition nécessaire est **FAUSSE** ! Contre-exemple canonique : $f(x) = x^3$ sur $\\mathbb{R}$. On a $f\'(x) = 3x^2 \\ge 0$, qui s’annule en $0$ **sans changer de signe**. La fonction cube est strictement croissante sur $\\mathbb{R}$ et n’admet aucun extremum en $0$ (la tangente horizontale traverse la courbe : c’est un *point d’inflexion*).'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Protocole d’étude complète et tableaux de variations',
          blocks: [
            {
              type: 'method',
              title: 'Méthode — Étudier les variations d’une fonction en 5 étapes (rédaction 20/20)',
              steps: [
                'Préciser l’**ensemble de définition** $D_f$ et l’**ensemble de dérivabilité** $D_{f\'}$ (en justifiant : polynôme, quotient à dénominateur non nul, etc.).',
                'Calculer $f\'(x)$ et la mettre sous **forme factorisée** (ou en un **unique quotient** à numérateur factorisé).',
                'Étudier rigoureusement le **signe de $f\'(x)$** (tableau de signes, signe d’un trinôme, ou facteurs strictement positifs explicitement signalés comme un carré ou $e^x$).',
                'Dresser le **tableau de variations** complet en y reportant le signe de $f\'$, les flèches de variations, les doubles barres éventuelles et les valeurs exactes des extremums.',
                'Conclure par une phrase explicite donnant les intervalles de monotonie et les extremums.'
              ]
            },
            {
              type: 'prose',
              content: '**Illustration 1 (Polynôme de degré 3)** : soit $f(x) = x^3 - 3x + 1$ dérivable sur $\\mathbb{R}$. Sa dérivée est $f\'(x) = 3x^2 - 3 = 3(x - 1)(x + 1)$, qui s’annule en $-1$ et $1$ en changeant de signe ($a = 3 > 0$). On calcule $f(-1) = (-1)^3 - 3(-1) + 1 = 3$ et $f(1) = 1 - 3 + 1 = -1$.'
            },
            {
              type: 'variation',
              title: 'Tableau de variations de f(x) = x³ − 3x + 1 sur R',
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
              content: '**Illustration 2 (Fonction rationnelle avec valeur interdite)** : soit $g(x) = \\dfrac{x^2 + 1}{x} = x + \\dfrac{1}{x}$ dérivable sur $\\mathbb{R}^*$. Sa dérivée vaut $g\'(x) = 1 - \\dfrac{1}{x^2} = \\dfrac{(x - 1)(x + 1)}{x^2}$, du signe de $(x - 1)(x + 1)$ car $x^2 > 0$. On obtient un maximum local $g(-1) = -2$ et un minimum local $g(1) = 2$ (remarquez qu’ici le maximum local est strictement inférieur au minimum local !).'
            },
            {
              type: 'variation',
              title: 'Tableau de variations de g(x) = (x² + 1) / x sur R*',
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
              title: 'Exemple résolu — Problème d’optimisation : boîte de volume maximal',
              statement: 'Dans une feuille cartonnée carrée de côté $12\\text{ cm}$, on découpe aux quatre coins un carré de côté $x$ (en cm), puis on replie les bords pour former une boîte sans couvercle. Déterminer la valeur de $x$ qui maximise le volume $V(x)$ de la boîte, ainsi que ce volume maximal.',
              solution: '**1. Modélisation et domaine** : la découpe n’est possible que pour $x \\ge 0$ et $12 - 2x \\ge 0$, donc $x \\in [0\\,;\\,6]$. La base est un carré de côté $12 - 2x$ et la hauteur vaut $x$, d’où :\n$$V(x) = x(12 - 2x)^2 = x(144 - 48x + 4x^2) = 4x^3 - 48x^2 + 144x$$\n\n**2. Dérivation et signe** : $V$ est une fonction polynôme, donc dérivable sur $[0\\,;\\,6]$ :\n$$V\'(x) = 12x^2 - 96x + 144 = 12(x^2 - 8x + 12) = 12(x - 2)(x - 6)$$\nSur $[0\\,;\\,6]$ :\n- pour $x \\in [0\\,;\\,2[$, $x - 2 < 0$ et $x - 6 < 0$, donc $V\'(x) > 0$ ;\n- pour $x \\in ]2\\,;\\,6[$, $x - 2 > 0$ et $x - 6 < 0$, donc $V\'(x) < 0$.\n\n**3. Variations et conclusion** : $V$ est strictement croissante sur $[0\\,;\\,2]$ puis strictement décroissante sur $[2\\,;\\,6]$. Elle admet donc un **maximum global** sur $[0\\,;\\,6]$ atteint en $x = 2\\text{ cm}$, qui vaut :\n$$V(2) = 2 \\times (12 - 4)^2 = 2 \\times 64 = 128\\text{ cm}^3$$'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa)',
              content: '1. **Prouver une inégalité par dérivation** : l’étude de $g(x) = x + \\frac{1}{x}$ ci-dessus démontre immédiatement que $\\forall x > 0,\\; x + \\dfrac{1}{x} \\ge 2$ (avec égalité ssi $x = 1$). En général, pour prouver $u(x) \\ge v(x)$ sur $I$, étudiez les variations de la différence $d(x) = u(x) - v(x)$ et montrez que son minimum est $\\ge 0$ !\n2. **Fondement théorique en CPGE** : le théorème liant $f\' \\ge 0$ à la croissance de $f$ est admis au lycée, mais se démontre rigoureusement en première année de prépa à partir du **théorème de Rolle** et du **théorème des accroissements finis (TAF)** : pour tous $a < b$ dans $I$, il existe $c \\in ]a\\,;\\,b[$ tel que $f(b) - f(a) = f\'(c)(b - a)$.'
            }
          ]
        }
      ],
      summary: [
        'Sur un **intervalle** $I$ : $f\' \\ge 0 \\iff f$ croissante ; $f\' \\le 0 \\iff f$ décroissante ; $f\' = 0 \\iff f$ constante.',
        'Extremum local en $c$ intérieur à $I$ : condition nécessaire $f\'(c) = 0$ ; condition suffisante $f\'$ s’annule en $c$ **en changeant de signe**.',
        'Toujours factoriser $f\'(x)$ avant d’étudier son signe ; ne jamais omettre les doubles barres aux valeurs interdites dans le tableau de variations.',
        'Pour prouver une inégalité $u(x) \\ge v(x)$ sur $I$, étudier le signe de la dérivée de $d(x) = u(x) - v(x)$.'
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
        'Lien entre dérivée nulle et fonction constante sur un intervalle (chapitre 3)',
        'Calcul sur les puissances (2de)'
      ],
      objectives: [
        'Connaître la définition par $f\' = f$ et $f(0) = 1$ et savoir démontrer l’unicité et la non-nullité',
        'Démontrer la relation fonctionnelle $\\exp(a + b) = \\exp(a)\\exp(b)$ et maîtriser toutes les règles de calcul sur $e^x$',
        'Connaître le signe ($e^x > 0$), les variations, la tangente en $0$ et dériver $x \\mapsto e^{ax+b}$',
        'Résoudre équations et inéquations avec exponentielle et étudier des fonctions produits/quotients contenant $e^x$'
      ],
      agregIntro: 'La fonction exponentielle est la reine de l’analyse au lycée et en physique (radioactivité, circuits RC, croissance démographique, probabilités). En Première Spécialité, sa construction est un modèle absolu d’architecture déductive : à partir des seules deux conditions $f\' = f$ et $f(0) = 1$, on **démontre** son unicité, sa non-nullité, sa stricte positivité et sa propriété algébrique fondamentale qui transforme les sommes en produits.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Existence, unicité et non-nullité de la fonction exponentielle',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Existence et unicité de la fonction exponentielle',
              badge: 'Exigible',
              content: 'Il existe une **unique** fonction $f$ dérivable sur $\\mathbb{R}$ telle que :\n\n$$f\' = f \\qquad \\text{et} \\qquad f(0) = 1$$\n\nCette fonction s’appelle la **fonction exponentielle**, notée $\\exp$.\n\n*(L’existence est admise en Première ; l’unicité et la non-nullité sont exigibles et démontrées ci-dessous.)*'
            },
            {
              type: 'proof',
              title: 'Démonstration — Non-nullité et unicité de la fonction exponentielle',
              exigible: true,
              content: '**Étape 1 : toute solution $f$ vérifie $\\forall x \\in \\mathbb{R},\\; f(x)f(-x) = 1$ et ne s’annule jamais.**\nPosons $\\varphi(x) = f(x)f(-x)$ sur $\\mathbb{R}$. La fonction $x \\mapsto f(-x)$ a pour dérivée $-f\'(-x) = -f(-x)$ (dérivée de $f(ax+b)$ avec $a = -1$). Par dérivation d’un produit :\n$$\\varphi\'(x) = f\'(x)f(-x) + f(x)\\bigl(-f\'(-x)\\bigr) = f(x)f(-x) - f(x)f(-x) = 0$$\nComme $\\mathbb{R}$ est un intervalle, $\\varphi$ est **constante** sur $\\mathbb{R}$. Pour tout $x \\in \\mathbb{R}$ :\n$$\\varphi(x) = \\varphi(0) = f(0)f(0) = 1 \\times 1 = 1$$\nAinsi $f(x)f(-x) = 1$ : en particulier, **$f(x)$ ne peut jamais s’annuler** (sinon le produit vaudrait $0 \\neq 1$).\n\n**Étape 2 : unicité.**\nSupposons que $f$ et $g$ soient deux fonctions dérivables sur $\\mathbb{R}$ vérifiant $f\'=f$, $f(0)=1$, $g\'=g$, $g(0)=1$. Posons $h(x) = \\dfrac{g(x)}{f(x)} = g(x)f(-x)$ (bien définie sur $\\mathbb{R}$ puisque $f$ ne s’annule pas). Dérivons $h$ :\n$$h\'(x) = g\'(x)f(-x) + g(x)\\bigl(-f\'(-x)\\bigr) = g(x)f(-x) - g(x)f(-x) = 0$$\nDonc $h$ est constante sur $\\mathbb{R}$ égale à $h(0) = g(0)f(0) = 1$. On a donc $\\dfrac{g(x)}{f(x)} = 1$, soit $g(x) = f(x)$ pour tout $x \\in \\mathbb{R}$, ce qui prouve l’unicité.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Relation fonctionnelle et notation eˣ',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Relation fonctionnelle fondamentale',
              badge: 'Exigible',
              content: 'Pour tous réels $a$ et $b$ :\n\n$$\\exp(a + b) = \\exp(a)\\,\\exp(b)$$\n\nEn posant $e = \\exp(1) \\approx 2{,}71828$ (nombre d’Euler), on note $\\exp(x) = e^x$. Pour tous $a, b \\in \\mathbb{R}$ et tout $n \\in \\mathbb{Z}$ :\n\n$$e^0 = 1, \\quad e^{a+b} = e^a e^b, \\quad e^{-a} = \\frac{1}{e^a}, \\quad e^{a-b} = \\frac{e^a}{e^b}, \\quad (e^a)^n = e^{na}$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Preuve de la relation fonctionnelle exp(a + b) = exp(a) exp(b)',
              exigible: true,
              content: 'Fixons un réel quelconque $b \\in \\mathbb{R}$ et considérons la fonction auxiliaire définie sur $\\mathbb{R}$ par :\n$$\\psi(x) = \\exp(x + b)\\exp(-x)$$\nLa fonction $\\psi$ est dérivable sur $\\mathbb{R}$. Or $\\bigl(\\exp(x + b)\\bigr)\' = 1 \\cdot \\exp\'(x + b) = \\exp(x + b)$ et $\\bigl(\\exp(-x)\\bigr)\' = -\\exp(-x)$. Ainsi, pour tout $x \\in \\mathbb{R}$ :\n$$\\psi\'(x) = \\exp(x + b)\\exp(-x) - \\exp(x + b)\\exp(-x) = 0$$\nLa fonction $\\psi$ est donc constante sur l’intervalle $\\mathbb{R}$, égale à sa valeur en $0$ :\n$$\\forall x \\in \\mathbb{R},\\quad \\exp(x + b)\\exp(-x) = \\psi(0) = \\exp(b)\\exp(0) = \\exp(b)$$\nEn multipliant les deux membres par $\\exp(x)$ et en rappelant que $\\exp(-x)\\exp(x) = 1$, on obtient :\n$$\\forall x, b \\in \\mathbb{R},\\quad \\exp(x + b) = \\exp(x)\\exp(b)$$\nEn particulier, en remplaçant $x$ par $a$, on a bien $\\exp(a + b) = \\exp(a)\\exp(b)$.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Signe, variations, courbe et dérivation de e^(ax+b)',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Stricte positivité, variations et courbe de la fonction exponentielle',
              badge: 'Fondamental',
              content: '1. **Stricte positivité** : pour tout $x \\in \\mathbb{R}$, $\\mathbf{e^x > 0}$.\n2. **Sens de variation** : puisque $(e^x)\' = e^x > 0$, la fonction exponentielle est **strictement croissante** sur $\\mathbb{R}$.\n3. **Tangente en $0$** : la tangente à $\\mathcal{C}_{\\exp}$ au point $(0\\,;\\,1)$ a pour équation $y = x + 1$, et la courbe est toujours au-dessus de cette tangente : $\\forall x \\in \\mathbb{R},\\; e^x \\ge x + 1$.\n4. **Dérivée de $x \\mapsto e^{ax+b}$** : pour tous $a, b \\in \\mathbb{R}$, la fonction $f(x) = e^{ax+b}$ est dérivable sur $\\mathbb{R}$ et :\n$$f\'(x) = a\\,e^{ax+b}$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Stricte positivité et inégalité eˣ ≥ x + 1',
              exigible: true,
              content: '**1. Stricte positivité** : pour tout $x \\in \\mathbb{R}$, d’après la relation fonctionnelle :\n$$e^x = e^{\\frac{x}{2} + \\frac{x}{2}} = \\left(e^{\\frac{x}{2}}\\right)^2 \\ge 0$$\nOr nous avons démontré que $\\exp$ ne s’annule jamais sur $\\mathbb{R}$ ; donc $e^x > 0$ pour tout $x \\in \\mathbb{R}$.\n\n**2. Inégalité $e^x \\ge x + 1$** : posons $d(x) = e^x - x - 1$ sur $\\mathbb{R}$. Alors $d\'(x) = e^x - 1$. Puisque $\\exp$ est strictement croissante et $e^0 = 1$ :\n- $x < 0 \\implies e^x < 1 \\implies d\'(x) < 0$ ($d$ décroissante sur $]-\\infty\\,;\\,0]$) ;\n- $x > 0 \\implies e^x > 1 \\implies d\'(x) > 0$ ($d$ croissante sur $[0\\,;\\,+\\infty[$).\nAinsi $d$ atteint son minimum global en $0$, qui vaut $d(0) = e^0 - 0 - 1 = 0$. Donc $\\forall x \\in \\mathbb{R},\\; e^x \\ge x + 1$.'
            },
            {
              type: 'variation',
              title: 'Tableau de variations de la fonction exponentielle sur R',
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
              title: 'Courbe représentative de y = eˣ et tangentes remarquables en 0 et en 1',
              caption: 'La tangente en (0 ; 1) a pour équation y = x + 1 ; la tangente en (1 ; e) passe par l’origine O et a pour équation y = e·x.',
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
              title: 'Propriété — Résolution d’équations et d’inéquations exponentielles',
              content: 'La fonction exponentielle étant **strictement croissante** sur $\\mathbb{R}$, pour tous réels $A$ et $B$ :\n\n$$e^A = e^B \\iff A = B \\qquad \\text{et} \\qquad e^A < e^B \\iff A < B$$\n\nEn particulier : $e^A = 1 \\iff A = 0$, $e^A > 1 \\iff A > 0$, et l’équation $e^A = k$ n’a **aucune solution** si $k \\le 0$.\n\n*Lien avec les suites* : pour tout réel $a$, la suite définie par $u_n = e^{na} = (e^a)^n$ est une **suite géométrique** de premier terme $1$ et de raison $q = e^a > 0$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Équation, inéquation et étude de f(x) = (2x − 1)e⁻ˣ',
              statement: '1. Résoudre dans $\\mathbb{R}$ : $e^{2x} + 2e^x - 3 = 0$ et $e^{x^2 - 3x} \\le e^{-2}$.\n2. Étudier les variations de $f(x) = (2x - 1)e^{-x}$ sur $\\mathbb{R}$.',
              solution: '1. **Équation** : posons $X = e^x$ (avec la condition impérative **$X > 0$**). Comme $e^{2x} = (e^x)^2 = X^2$, l’équation devient :\n$$X^2 + 2X - 3 = 0 \\iff (X - 1)(X + 3) = 0 \\iff X = 1 \\text{ ou } X = -3$$\nOr $e^x > 0$ pour tout $x \\in \\mathbb{R}$, donc $e^x = -3$ n’a aucune solution. Il reste $e^x = 1 = e^0 \\iff x = 0$, d’où $\\mathcal{S} = \\{0\\}$.\n\n**Inéquation** : par stricte croissance de $\\exp$ sur $\\mathbb{R}$ :\n$$e^{x^2 - 3x} \\le e^{-2} \\iff x^2 - 3x \\le -2 \\iff x^2 - 3x + 2 \\le 0 \\iff (x - 1)(x - 2) \\le 0 \\iff x \\in [1\\,;\\,2]$$\n\n2. $f$ est dérivable sur $\\mathbb{R}$ comme produit de fonctions dérivables. En utilisant $(e^{-x})\' = -e^{-x}$ :\n$$f\'(x) = 2e^{-x} + (2x - 1)(-e^{-x}) = (2 - 2x + 1)e^{-x} = (3 - 2x)e^{-x}$$\n**Réflexe d’or** : factoriser par $e^{-x}$ et rappeler que $\\forall x \\in \\mathbb{R},\\; e^{-x} > 0$ ! Ainsi $f\'(x)$ est du signe de $3 - 2x$ : positif sur $\\left]-\\infty\\,;\\,\\frac{3}{2}\\right[$, nul en $\\frac{3}{2}$ et négatif sur $\\left]\\frac{3}{2}\\,;\\,+\\infty\\right[$.\nLa fonction $f$ est donc strictement croissante sur $\\left]-\\infty\\,;\\,\\frac{3}{2}\\right]$, strictement décroissante sur $\\left[\\frac{3}{2}\\,;\\,+\\infty\\right[$, et atteint son **maximum global** en $x = \\dfrac{3}{2}$, égal à $f\\!\\left(\\frac{3}{2}\\right) = 2e^{-3/2}$.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Deux erreurs rédhibitoires sur eˣ',
              content: '- **Jamais** $e^{a+b} = e^a + e^b$ ! L’exponentielle transforme les sommes en **produits** : $e^{a+b} = e^a \\cdot e^b$.\n- **Jamais** oublier le signe « $-$ » en dérivant $e^{-x}$ : $(e^{-x})\' = -e^{-x}$, et plus généralement $(e^{ax+b})\' = a e^{ax+b}$.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa)',
              content: 'Comment construire effectivement $\\exp(x)$ ? En Terminale et en CPGE, trois approches fascinantes convergent vers la même fonction :\n- la **limite de suites** d’Euler : $e^x = \\lim_{n \\to +\\infty} \\left(1 + \\dfrac{x}{n}\\right)^n$ ;\n- la **série entière** : $e^x = \\sum_{n=0}^{+\\infty} \\dfrac{x^n}{n!} = 1 + x + \\dfrac{x^2}{2!} + \\dfrac{x^3}{3!} + \\dots$ (qui se dérive terme à terme en elle-même !) ;\n- sa fonction **réciproque** en Terminale Spécialité : le **logarithme népérien** $\\ln$ sur $]0\\,;\\,+\\infty[$.'
            }
          ]
        }
      ],
      summary: [
        'Définition unique : $\\exp\' = \\exp$ sur $\\mathbb{R}$ et $\\exp(0) = 1$ ; non-nullité et unicité démontrées par dérivation de $f(x)f(-x)$.',
        'Relation fonctionnelle : $e^{a+b} = e^a e^b$, $e^{-a} = 1/e^a$, $e^{a-b} = e^a / e^b$, $(e^a)^n = e^{na}$.',
        'Pour tout $x \\in \\mathbb{R}$, $e^x > 0$ et $e^x \\ge x + 1$ ; $\\exp$ est strictement croissante sur $\\mathbb{R}$ et $(e^{ax+b})\' = a e^{ax+b}$.',
        'Pour étudier le signe d’une dérivée contenant $e^{ax+b}$, toujours **factoriser par l’exponentielle** et citer explicitement sa stricte positivité.'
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
        'Calcul sur les puissances et pourcentages d’évolution (2de)',
        'Bases de l’algorithmique en Python (boucles for et while)'
      ],
      objectives: [
        'Distinguer génération explicite $u_n = f(n)$ et récurrente $u_{n+1} = g(u_n)$ et construire graphiquement les termes',
        'Étudier la monotonie d’une suite par les 3 méthodes rigoureuses ($u_{n+1} - u_n$, $u_{n+1}/u_n$, fonction associée)',
        'Maîtriser les suites arithmétiques et géométriques (terme général, variations, sommes remarquables démontrées)',
        'Traiter les suites arithmético-géométriques et programmer un algorithme de calcul de termes et de seuil en Python'
      ],
      agregIntro: 'Les suites numériques modélisent tous les phénomènes discrets : intérêts composés, dynamique de populations, amortissements, algorithmes itératifs. Ce chapitre fonde un pan entier du sujet de Baccalauréat : savoir prouver proprement qu’une suite est géométrique, maîtriser les sommes $1 + 2 + \\dots + n$ et $1 + q + \\dots + q^n$ (sans jamais se tromper d’un terme dans l’exposant !) et coder une boucle de seuil en Python sont des compétences incontournables.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Généralités et modes de génération',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Suite numérique, forme explicite et relation de récurrence',
              content: 'Une **suite numérique** $u$ est une fonction définie sur $\\mathbb{N}$ (ou à partir d’un rang $n_0 \\in \\mathbb{N}$) à valeurs dans $\\mathbb{R}$. On note $u_n$ le terme de rang (ou d’indice) $n$, et **$(u_n)$** la suite entière (ne pas confondre la suite $(u_n)$ avec le nombre $u_n$ !).\n\nLes deux modes usuels de génération sont :\n- **Formule explicite** : $u_n = f(n)$ (permet de calculer directement $u_{100}$ sans calculer les précédents).\n- **Relation de récurrence** : donnée du premier terme $u_0$ et d’une relation $u_{n+1} = g(u_n)$ (chaque terme s’obtient à partir du précédent ; graphiquement, on utilise la droite $y = x$ pour reporter les ordonnées sur l’axe des abscisses en « escalier » ou « escargot »).'
            },
            {
              type: 'svg',
              title: 'Construction graphique en escalier d’une suite récurrente u_{n+1} = g(u_n)',
              caption: 'On part de u₀ sur l’axe des abscisses, on monte sur la courbe y = g(x) pour lire u₁, puis on se rabat horizontalement sur la droite y = x pour placer u₁ en abscisse.',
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
              title: 'Définition — Suite croissante, décroissante, constante',
              content: 'Soit $(u_n)$ une suite définie pour $n \\ge n_0$ :\n\n- $(u_n)$ est **croissante** (à partir du rang $n_0$) si $\\forall n \\ge n_0,\\; u_{n+1} \\ge u_n$.\n- $(u_n)$ est **décroissante** si $\\forall n \\ge n_0,\\; u_{n+1} \\le u_n$.\n- $(u_n)$ est **constante** si $\\forall n \\ge n_0,\\; u_{n+1} = u_n$.'
            },
            {
              type: 'method',
              title: 'Méthode — Les trois techniques pour étudier le sens de variation d’une suite',
              steps: [
                '**Méthode 1 (universelle)** : calculer et déterminer le signe de la différence **$u_{n+1} - u_n$** pour tout $n \\ge n_0$.',
                '**Méthode 2 (termes strictement positifs)** : si et seulement si $\\forall n \\ge n_0,\\; u_n > 0$ (à justifier explicitement !), comparer le quotient **$\\dfrac{u_{n+1}}{u_n}$ à $1$** (idéal pour les puissances et factorielles).',
                '**Méthode 3 (forme explicite $u_n = f(n)$)** : étudier le sens de variation de la fonction $f$ sur $[n_0\\,;\\,+\\infty[$ (par dérivation). Si $f$ est croissante (resp. décroissante) sur $[n_0\\,;\\,+\\infty[$, alors $(u_n)$ est croissante (resp. décroissante).'
              ],
              content: '**Piège classique** : la méthode 3 ne s’applique **JAMAIS** à une relation de récurrence $u_{n+1} = g(u_n)$ ! Une fonction $g$ croissante peut tout à fait engendrer une suite décroissante (tout dépend du signe de $u_1 - u_0$).'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Suites arithmétiques et somme 1 + 2 + … + n',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Suite arithmétique',
              content: 'Une suite $(u_n)$ est **arithmétique** s’il existe un réel $r$ (appelé **raison**, indépendant de $n$) tel que pour tout $n \\in \\mathbb{N}$ :\n\n$$u_{n+1} = u_n + r$$\n\n**Terme général** : pour tous entiers naturels $n$ et $p$,\n$$u_n = u_0 + nr \\qquad \\text{et plus généralement} \\qquad u_n = u_p + (n - p)r$$\n\n**Variations** : $(u_n)$ est strictement croissante si $r > 0$, strictement décroissante si $r < 0$, constante si $r = 0$. Ses points $(n\\,;\\,u_n)$ sont **alignés** sur une droite de pente $r$.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Somme des n premiers entiers et d’une suite arithmétique',
              badge: 'Exigible',
              content: 'Pour tout entier naturel $n \\ge 1$ :\n\n$$1 + 2 + 3 + \\dots + n = \\sum_{k=1}^n k = \\frac{n(n + 1)}{2}$$\n\nPlus généralement, la somme de termes consécutifs d’une suite arithmétique vaut :\n\n$$S = (\\text{nombre de termes}) \\times \\frac{\\text{premier terme} + \\text{dernier terme}}{2}$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Astuce de Gauss pour 1 + 2 + … + n',
              exigible: true,
              content: 'Notons $S_n = 1 + 2 + \\dots + (n - 1) + n$. Écrivons cette même somme dans l’ordre décroissant en dessous, puis additionnons colonne par colonne :\n\n$$\\begin{aligned}\nS_n &= 1 + 2 + \\dots + (n - 1) + n \\\\\nS_n &= n + (n - 1) + \\dots + 2 + 1 \\\\\n\\hline\n2S_n &= \\underbrace{(n + 1) + (n + 1) + \\dots + (n + 1)}_{n \\text{ termes}} = n(n + 1)\n\\end{aligned}$$\n\nEn divisant par $2$, on obtient immédiatement :\n$$S_n = \\frac{n(n + 1)}{2}$$'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Suites géométriques, somme 1 + q + … + qⁿ et Python',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Suite géométrique',
              content: 'Une suite $(u_n)$ est **géométrique** s’il existe un réel $q$ (appelé **raison**, indépendant de $n$) tel que pour tout $n \\in \\mathbb{N}$ :\n\n$$u_{n+1} = q \\, u_n$$\n\n**Terme général** : pour tous $n, p \\in \\mathbb{N}$ (avec $q \\neq 0$ si $n < p$),\n$$u_n = u_0 \\, q^n \\qquad \\text{et} \\qquad u_n = u_p \\, q^{n-p}$$\n\n**Variations** (pour $u_0 > 0$ et $q > 0$) : croissante si $q > 1$, constante si $q = 1$, décroissante si $0 < q < 1$ (sens inversé si $u_0 < 0$ ; non monotone et de signe alterné si $q < 0$).'
            },
            {
              type: 'theorem',
              title: 'Théorème — Somme géométrique 1 + q + … + qⁿ',
              badge: 'Exigible',
              content: 'Pour tout réel $q \\neq 1$ et tout entier naturel $n$ :\n\n$$1 + q + q^2 + \\dots + q^n = \\sum_{k=0}^n q^k = \\frac{1 - q^{n+1}}{1 - q}$$\n\n*(Si $q = 1$, cette somme de $n + 1$ termes tous égaux à $1$ vaut simplement $n + 1$.)*\n\nPlus généralement, pour une suite géométrique $(u_n)$ de raison $q \\neq 1$ :\n$$\\sum_{k=p}^n u_k = u_p \\times \\frac{1 - q^{\\text{nombre de termes}}}{1 - q} = u_p \\times \\frac{1 - q^{n - p + 1}}{1 - q}$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Somme 1 + q + … + qⁿ par télescopage',
              exigible: true,
              content: 'Soit $q \\neq 1$ et posons $S_n = 1 + q + q^2 + \\dots + q^n$. Multiplions $S_n$ par $q$ :\n$$q S_n = q + q^2 + q^3 + \\dots + q^n + q^{n+1}$$\nSoustrayons membre à membre : tous les termes intermédiaires de $q$ à $q^n$ s’annulent deux à deux (somme **télescopique**) :\n$$S_n - q S_n = 1 - q^{n+1} \\iff (1 - q) S_n = 1 - q^{n+1}$$\nComme $q \\neq 1$, on a $1 - q \\neq 0$, et l’on peut diviser par $1 - q$ :\n$$S_n = \\frac{1 - q^{n+1}}{1 - q}$$'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Suite arithmético-géométrique (grand classique Bac)',
              statement: 'Soit $(u_n)$ définie par $u_0 = 5$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = 0{,}6 u_n + 8$.\n1. On pose $v_n = u_n - 20$. Montrer que $(v_n)$ est géométrique.\n2. En déduire l’expression explicite de $u_n$ puis la somme $S_n = \\sum_{k=0}^n u_k$.',
              solution: '1. Pour tout entier naturel $n$, exprimons $v_{n+1}$ en fonction de $v_n$ :\n$$\\begin{aligned}\nv_{n+1} &= u_{n+1} - 20 = (0{,}6 u_n + 8) - 20 \\\\\n&= 0{,}6 u_n - 12 = 0{,}6(u_n - 20) = 0{,}6 v_n\n\\end{aligned}$$\nAinsi $(v_n)$ est une **suite géométrique** de raison $q = 0{,}6$ et de premier terme $v_0 = u_0 - 20 = 5 - 20 = -15$.\n\n2. Par conséquent, pour tout $n \\in \\mathbb{N}$ :\n$$v_n = -15 \\times 0{,}6^n \\implies u_n = v_n + 20 = 20 - 15 \\times 0{,}6^n$$\n*Vérification* : $u_0 = 20 - 15 = 5$, $u_1 = 20 - 9 = 11$ et $0{,}6(5) + 8 = 11$. Exact !\n\nPour la somme de $k = 0$ à $n$ (attention : il y a **$n + 1$ termes** !) :\n$$\\begin{aligned}\nS_n &= \\sum_{k=0}^n (20 - 15 \\times 0{,}6^k) = 20(n + 1) - 15 \\times \\frac{1 - 0{,}6^{n+1}}{1 - 0{,}6} \\\\\n&= 20(n + 1) - 37{,}5\\bigl(1 - 0{,}6^{n+1}\\bigr)\n\\end{aligned}$$'
            },
            {
              type: 'code',
              lang: 'python',
              title: 'Algorithmes Python — Termes, somme partielle et algorithme de seuil',
              code: 'def terme_u(n):\n    """Calcule u_n par récurrence pour u_0 = 5, u_{n+1} = 0.6*u_n + 8."""\n    u = 5.0\n    for _ in range(n):\n        u = 0.6 * u + 8\n    return u\n\ndef somme_u(n):\n    """Calcule S_n = u_0 + u_1 + ... + u_n."""\n    u = 5.0\n    s = u\n    for _ in range(n):\n        u = 0.6 * u + 8\n        s += u\n    return s\n\ndef seuil(cible=19.99):\n    """Renvoie le plus petit entier n tel que u_n >= cible."""\n    u = 5.0\n    n = 0\n    while u < cible:\n        u = 0.6 * u + 8\n        n += 1\n    return n\n\nprint(terme_u(10), somme_u(1), seuil(19.99))  # 19.909..., 16.0, 15',
              explanation: 'Retenez la logique de la boucle `while` dans un algorithme de seuil : on continue **tant que** la condition souhaitée ($u_n \\ge 19{,}99$) n’est **pas encore atteinte** (`while u < cible`), puis la boucle s’arrête exactement au premier rang qui la réalise.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa)',
              content: 'D’où vient le mystérieux nombre $20$ dans $v_n = u_n - 20$ ? C’est l’unique **point fixe** de la fonction affine $g(x) = 0{,}6x + 8$, solution de l’équation $\\ell = 0{,}6\\ell + 8 \\iff 0{,}4\\ell = 8 \\iff \\ell = 20$ !\n\nEn Terminale Spécialité, vous formaliserez les formules explicites par le **raisonnement par récurrence**, et vous démontrerez rigoureusement que comme $|0{,}6| < 1$, $\\lim_{n \\to +\\infty} 0{,}6^n = 0$, d’où $\\lim_{n \\to +\\infty} u_n = 20$.'
            }
          ]
        }
      ],
      summary: [
        'Monotonie : signe de $u_{n+1} - u_n$ (toujours valable), ou quotient $u_{n+1}/u_n$ comparé à $1$ (uniquement si $u_n > 0$), ou fonction associée (uniquement si $u_n = f(n)$).',
        'Suite arithmétique : $u_n = u_0 + nr$ ; $\\sum_{k=1}^n k = \\dfrac{n(n+1)}{2}$.',
        'Suite géométrique : $u_n = u_0 q^n$ ; pour $q \\neq 1$, $\\sum_{k=0}^n q^k = \\dfrac{1 - q^{n+1}}{1 - q}$ (bien compter le nombre de termes : $n + 1$ de $0$ à $n$ !).',
        'Suite arithmético-géométrique $u_{n+1} = au_n + b$ ($a \\neq 1$) : introduire $v_n = u_n - \\ell$ où $\\ell = a\\ell + b$.'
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
        'Trigonométrie dans le triangle rectangle et valeurs pour $30°$, $45°$, $60°$ (2de)',
        'Parité et sens de variation des fonctions (2de)',
        'Périmètre d’un cercle et repère orthonormé'
      ],
      objectives: [
        'Convertir degrés et radians, placer un réel sur le cercle trigonométrique et déterminer sa mesure principale',
        'Connaître instantanément les valeurs remarquables et retrouver toutes les formules d’angles associés par symétrie',
        'Connaître les propriétés (parité, périodicité, variations, courbes) des fonctions $\\cos$ et $\\sin$',
        'Résoudre rigoureusement les équations et inéquations trigonométriques sur $\\mathbb{R}$ ou sur un intervalle imposé'
      ],
      agregIntro: 'En Seconde, le cosinus et le sinus n’existaient que pour des angles aigus entre $0°$ et $90°$. En Première Spécialité, l’enroulement de la droite réelle autour du cercle trigonométrique étend $\\cos$ et $\\sin$ à **tout réel $x \\in \\mathbb{R}$**. Le radian devient l’unité indispensable de l’analyse — c’est uniquement en radians que la dérivée de $\\sin x$ vaudra $\\cos x$ en Terminale !',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Cercle trigonométrique, radian et enroulement de R',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Cercle trigonométrique et radian',
              content: 'Dans un repère orthonormé $(O\\,;\\,\\vec{i},\\vec{j})$ :\n\n- Le **cercle trigonométrique** $\\mathcal{C}$ est le cercle de centre $O$, de rayon $1$, muni du **sens direct** (sens inverse des aiguilles d’une montre).\n- Le **radian** (noté $\\text{rad}$) est l’unité d’angle telle qu’un arc de longueur $1$ sur le cercle trigonométrique intercepte un angle au centre de $1\\text{ rad}$. Le périmètre du cercle valant $2\\pi$, un tour complet ($360°$) correspond à $2\\pi\\text{ rad}$, d’où la proportionnalité :\n\n$$180° \\longleftrightarrow \\pi\\text{ rad} \\qquad \\text{soit} \\qquad \\alpha_{\\text{rad}} = \\frac{\\pi}{180}\\,\\alpha_{\\text{deg}}$$\n\n- En **enroulant la droite réelle** (tangente verticale au point $I(1\\,;\\,0)$) autour de $\\mathcal{C}$, à tout réel $x$ correspond un unique point image $M(x) \\in \\mathcal{C}$. Deux réels $x$ et $x\'$ ont le **même point image** si et seulement s’ils diffèrent d’un multiple entier de $2\\pi$ :\n$$M(x) = M(x\') \\iff \\exists k \\in \\mathbb{Z},\\; x\' = x + 2k\\pi \\qquad (\\text{noté } x\' \\equiv x \\pmod{2\\pi})$$'
            },
            {
              type: 'definition',
              title: 'Définition — Mesure principale d’un angle',
              content: 'Parmi tous les réels associés au même point $M$ du cercle trigonométrique, il en existe un unique appartenant à l’intervalle **$]-\\pi\\,;\\,\\pi]$** : on l’appelle la **mesure principale**.\n\n*Exemple* : pour $x = \\dfrac{23\\pi}{6}$, on cherche le multiple pair de $\\pi$ le plus proche : $\\dfrac{23\\pi}{6} = \\dfrac{24\\pi - \\pi}{6} = 4\\pi - \\dfrac{\\pi}{6} = -\\dfrac{\\pi}{6} + 2 \\times 2\\pi$. La mesure principale est donc $-\\dfrac{\\pi}{6} \\in ]-\\pi\\,;\\,\\pi]$.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Cosinus, sinus, valeurs remarquables et angles associés',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Cosinus et sinus d’un réel x',
              content: 'Pour tout réel $x$, si $M(x)$ est le point image de $x$ sur le cercle trigonométrique :\n\n- $\\cos x$ est l’**abscisse** du point $M(x)$ ;\n- $\\sin x$ est l’**ordonnée** du point $M(x)$.\n\nPar appartenance au cercle unité $x_M^2 + y_M^2 = 1$, on a immédiatement pour tout $x \\in \\mathbb{R}$ :\n\n$$\\cos^2 x + \\sin^2 x = 1, \\qquad -1 \\le \\cos x \\le 1, \\qquad -1 \\le \\sin x \\le 1$$'
            },
            {
              type: 'svg',
              title: 'Le cercle trigonométrique et ses valeurs remarquables',
              caption: 'Abscisse = cos(x), ordonnée = sin(x). Les symétries par rapport aux axes et à l’origine permettent de retrouver instantanément tous les quadrants.',
              svg: '<svg viewBox="0 0 460 350" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cercle trigonométrique complet avec valeurs remarquables"><defs><marker id="arr-1re6-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/></marker><marker id="arr-1re6-p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#047857"/></marker></defs><circle cx="230" cy="175" r="120" fill="#f8faff" stroke="#1e3a8a" stroke-width="2.2"/><line x1="65" y1="175" x2="395" y2="175" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-1re6-1)"/><line x1="230" y1="330" x2="230" y2="20" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-1re6-1)"/><text x="398" y="180" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1e3a8a">cos</text><text x="237" y="25" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1e3a8a">sin</text><path d="M 366 135 A 140 140 0 0 0 344 96" fill="none" stroke="#047857" stroke-width="1.8" marker-end="url(#arr-1re6-p)"/><text x="364" y="114" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#047857">+</text><g stroke="#94a3b8" stroke-width="1.1" stroke-dasharray="4 3"><line x1="334" y1="115" x2="334" y2="175"/><line x1="334" y1="115" x2="230" y2="115"/><line x1="315" y1="90" x2="315" y2="175"/><line x1="315" y1="90" x2="230" y2="90"/><line x1="290" y1="71" x2="290" y2="175"/><line x1="290" y1="71" x2="230" y2="71"/></g><g stroke="#1d4ed8" stroke-width="1.2" stroke-opacity="0.45"><line x1="230" y1="175" x2="334" y2="115"/><line x1="230" y1="175" x2="315" y2="90"/><line x1="230" y1="175" x2="290" y2="71"/><line x1="230" y1="175" x2="170" y2="71"/><line x1="230" y1="175" x2="145" y2="90"/><line x1="230" y1="175" x2="126" y2="115"/><line x1="230" y1="175" x2="334" y2="235"/><line x1="230" y1="175" x2="290" y2="279"/></g><circle cx="350" cy="175" r="4" fill="#0f172a"/><circle cx="334" cy="115" r="4" fill="#1d4ed8"/><circle cx="315" cy="90" r="4" fill="#047857"/><circle cx="290" cy="71" r="4" fill="#b45309"/><circle cx="230" cy="55" r="4" fill="#0f172a"/><circle cx="170" cy="71" r="3.5" fill="#b45309"/><circle cx="145" cy="90" r="3.5" fill="#047857"/><circle cx="126" cy="115" r="3.5" fill="#1d4ed8"/><circle cx="110" cy="175" r="4" fill="#0f172a"/><circle cx="230" cy="295" r="4" fill="#0f172a"/><circle cx="334" cy="235" r="3.5" fill="#1d4ed8"/><circle cx="290" cy="279" r="3.5" fill="#b45309"/><text x="357" y="168" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#0f172a">0</text><text x="342" y="114" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1d4ed8">π/6</text><text x="323" y="86" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#047857">π/4</text><text x="295" y="63" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#b45309">π/3</text><text x="200" y="47" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#0f172a">π/2</text><text x="142" y="63" font-family="Georgia, serif" font-size="12" fill="#b45309">2π/3</text><text x="112" y="88" font-family="Georgia, serif" font-size="12" fill="#047857">3π/4</text><text x="92" y="116" font-family="Georgia, serif" font-size="12" fill="#1d4ed8">5π/6</text><text x="92" y="168" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#0f172a">π</text><text x="236" y="314" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#0f172a">−π/2</text><text x="342" y="244" font-family="Georgia, serif" font-size="12" fill="#1d4ed8">−π/6</text><text x="296" y="294" font-family="Georgia, serif" font-size="12" fill="#b45309">−π/3</text><text x="282" y="191" font-family="Georgia, serif" font-size="11" fill="#b45309">1/2</text><text x="303" y="203" font-family="Georgia, serif" font-size="11" fill="#047857">√2/2</text><text x="328" y="191" font-family="Georgia, serif" font-size="11" fill="#1d4ed8">√3/2</text><text x="205" y="119" font-family="Georgia, serif" font-size="11" fill="#1d4ed8">1/2</text><text x="195" y="94" font-family="Georgia, serif" font-size="11" fill="#047857">√2/2</text><text x="195" y="75" font-family="Georgia, serif" font-size="11" fill="#b45309">√3/2</text><text x="215" y="191" font-family="Georgia, serif" font-size="12" fill="#334155">O</text></svg>'
            },
            {
              type: 'property',
              title: 'Propriété — Tableau des valeurs remarquables et angles associés',
              content: '| $x$ (radians) | $0$ | $\\dfrac{\\pi}{6}$ | $\\dfrac{\\pi}{4}$ | $\\dfrac{\\pi}{3}$ | $\\dfrac{\\pi}{2}$ | $\\pi$ |\n|---|---|---|---|---|---|---|\n| $x$ (degrés) | $0°$ | $30°$ | $45°$ | $60°$ | $90°$ | $180°$ |\n| $\\cos x$ | $1$ | $\\dfrac{\\sqrt{3}}{2}$ | $\\dfrac{\\sqrt{2}}{2}$ | $\\dfrac{1}{2}$ | $0$ | $-1$ |\n| $\\sin x$ | $0$ | $\\dfrac{1}{2}$ | $\\dfrac{\\sqrt{2}}{2}$ | $\\dfrac{\\sqrt{3}}{2}$ | $1$ | $0$ |\n\n**Formules d’angles associés** (à retrouver en 2 secondes par un croquis du cercle plutôt que par cœur aveugle !) :\n- **Symétrie / $(Ox)$ ($-x$)** : $\\cos(-x) = \\cos x$ et $\\sin(-x) = -\\sin x$.\n- **Symétrie / $(Oy)$ ($\\pi - x$)** : $\\cos(\\pi - x) = -\\cos x$ et $\\sin(\\pi - x) = \\sin x$.\n- **Symétrie / $O$ ($\\pi + x$)** : $\\cos(\\pi + x) = -\\cos x$ et $\\sin(\\pi + x) = -\\sin x$.\n- **Symétrie / $y = x$ ($\\frac{\\pi}{2} - x$)** : $\\cos\\!\\left(\\dfrac{\\pi}{2} - x\\right) = \\sin x$ et $\\sin\\!\\left(\\dfrac{\\pi}{2} - x\\right) = \\cos x$.\n- **Rotation $+\\frac{\\pi}{2}$ ($\\frac{\\pi}{2} + x$)** : $\\cos\\!\\left(\\dfrac{\\pi}{2} + x\\right) = -\\sin x$ et $\\sin\\!\\left(\\dfrac{\\pi}{2} + x\\right) = \\cos x$.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Fonctions cosinus et sinus : parité, périodicité et variations',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Parité, 2π-périodicité et variations de cos et sin',
              content: 'Les fonctions $\\cos$ et $\\sin$ sont définies sur $\\mathbb{R}$ :\n\n- **Périodicité** : pour tout $x \\in \\mathbb{R}$, $\\cos(x + 2\\pi) = \\cos x$ et $\\sin(x + 2\\pi) = \\sin x$ (elles sont **$2\\pi$-périodiques**).\n- **Parité** : la fonction **$\\cos$ est paire** (symétrie par rapport à $(Oy)$) ; la fonction **$\\sin$ est impaire** (symétrie par rapport à $O$).\n- Il suffit donc de les étudier sur $[0\\,;\\,\\pi]$, puis de compléter par symétrie sur $[-\\pi\\,;\\,\\pi]$ et par translation de $2\\pi$ sur tout $\\mathbb{R}$ (courbes **sinusoïdales**, décalées de $\\frac{\\pi}{2}$ car $\\cos\\!\\left(x - \\frac{\\pi}{2}\\right) = \\sin x$).'
            },
            {
              type: 'variation',
              title: 'Tableau de variations de la fonction cosinus sur [−π ; π]',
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
              title: 'Tableau de variations de la fonction sinus sur [−π ; π]',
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
              title: 'Théorème — Résolution de cos x = cos a et sin x = sin a dans R',
              badge: 'Fondamental',
              content: 'Pour tous réels $x$ et $a$ :\n\n$$\\cos x = \\cos a \\iff \\begin{cases} x = a + 2k\\pi \\\\ \\text{ou} \\\\ x = -a + 2k\\pi \\end{cases} \\quad (k \\in \\mathbb{Z})$$\n\n$$\\sin x = \\sin a \\iff \\begin{cases} x = a + 2k\\pi \\\\ \\text{ou} \\\\ x = \\pi - a + 2k\\pi \\end{cases} \\quad (k \\in \\mathbb{Z})$$'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Équation cos(2x) = 1/2 et inéquation sin x ≥ √3/2',
              statement: '1. Résoudre l’équation $\\cos(2x) = \\dfrac{1}{2}$ dans $\\mathbb{R}$, puis dans $]-\\pi\\,;\\,\\pi]$.\n2. Résoudre l’inéquation $\\sin x \\ge \\dfrac{\\sqrt{3}}{2}$ dans $[0\\,;\\,2\\pi[$.',
              solution: '1. Comme $\\dfrac{1}{2} = \\cos\\!\\left(\\dfrac{\\pi}{3}\\right)$, on a dans $\\mathbb{R}$ :\n$$\\begin{aligned}\n\\cos(2x) = \\cos\\!\\left(\\frac{\\pi}{3}\\right) &\\iff 2x = \\frac{\\pi}{3} + 2k\\pi \\quad \\text{ou} \\quad 2x = -\\frac{\\pi}{3} + 2k\\pi \\quad (k \\in \\mathbb{Z}) \\\\\n&\\iff x = \\frac{\\pi}{6} + k\\pi \\quad \\text{ou} \\quad x = -\\frac{\\pi}{6} + k\\pi \\quad (k \\in \\mathbb{Z})\n\\end{aligned}$$\n**Attention au partage du $2k\\pi$ par $2$ qui devient $k\\pi$ !**\nOn sélectionne ensuite les valeurs de $k \\in \\mathbb{Z}$ qui placent $x$ dans $]-\\pi\\,;\\,\\pi]$ :\n- Pour $x = \\dfrac{\\pi}{6} + k\\pi$ : $k = 0 \\implies \\dfrac{\\pi}{6}$ ; $k = -1 \\implies -\\dfrac{5\\pi}{6}$.\n- Pour $x = -\\dfrac{\\pi}{6} + k\\pi$ : $k = 0 \\implies -\\dfrac{\\pi}{6}$ ; $k = 1 \\implies \\dfrac{5\\pi}{6}$.\nL’ensemble des solutions dans $]-\\pi\\,;\\,\\pi]$ est donc $\\mathcal{S} = \\left\\{-\\dfrac{5\\pi}{6}\\,;\\,-\\dfrac{\\pi}{6}\\,;\\,\\dfrac{\\pi}{6}\\,;\\,\\dfrac{5\\pi}{6}\\right\\}$.\n\n2. Sur le cercle trigonométrique parcouru de $0$ à $2\\pi$, les points d’ordonnée $\\sin x = \\dfrac{\\sqrt{3}}{2}$ correspondent aux angles $\\dfrac{\\pi}{3}$ et $\\pi - \\dfrac{\\pi}{3} = \\dfrac{2\\pi}{3}$. Les points d’ordonnée supérieure ou égale à $\\dfrac{\\sqrt{3}}{2}$ forment l’arc supérieur entre ces deux angles, d’où :\n$$\\mathcal{S} = \\left[\\frac{\\pi}{3}\\,;\\,\\frac{2\\pi}{3}\\right]$$'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — L’oubli du modulo 2kπ avant de diviser',
              content: 'Pour résoudre $\\cos(2x) = \\frac{1}{2}$ sur $]-\\pi\\,;\\,\\pi]$, ne **jamais** oublier le $+ 2k\\pi$ avant de diviser par $2$ ! Sans lui, on ne trouverait que $\\pm\\frac{\\pi}{6}$ et on perdrait la moitié des solutions ($\\pm\\frac{5\\pi}{6}$).'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa)',
              content: 'En Terminale Spécialité, vous étudierez la dérivation des fonctions trigonométriques : $(\\cos x)\' = -\\sin x$ et $(\\sin x)\' = \\cos x$ (uniquement en radians !). En Terminale Maths Expertes, la prodigieuse **formule d’Euler** $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$ unifiera l’exponentielle et la trigonométrie, permettant de retrouver en deux lignes toutes les formules d’addition $\\cos(a+b)$ et de linéarisation.'
            }
          ]
        }
      ],
      summary: [
        'Radian : $\\pi\\text{ rad} = 180°$ ; deux réels différant de $2k\\pi$ ($k \\in \\mathbb{Z}$) ont le même point image sur le cercle unité.',
        'Identité fondamentale : $\\cos^2 x + \\sin^2 x = 1$ ; $\\cos$ est paire et $2\\pi$-périodique, $\\sin$ est impaire et $2\\pi$-périodique.',
        'Équations dans $\\mathbb{R}$ : $\\cos x = \\cos a \\iff x \\equiv \\pm a \\pmod{2\\pi}$ ; $\\sin x = \\sin a \\iff x \\equiv a \\text{ ou } \\pi - a \\pmod{2\\pi}$.',
        'Toujours s’appuyer sur un petit croquis propre du cercle trigonométrique pour les angles associés et les inéquations.'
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
        'Vecteurs du plan, norme en repère orthonormé et relation de Chasles (2de)',
        'Projeté orthogonal (2de)',
        'Cercle trigonométrique, cosinus d’un angle quelconque (chapitre 6)'
      ],
      objectives: [
        'Connaître les quatre expressions du produit scalaire et choisir la plus adaptée aux données',
        'Utiliser la symétrie, la bilinéarité et les identités remarquables vectorielles',
        'Caractériser l’orthogonalité de deux vecteurs ou de deux droites par $\\vec{u} \\cdot \\vec{v} = 0$',
        'Démontrer et appliquer le théorème d’Al-Kashi et le théorème de la médiane'
      ],
      agregIntro: 'Le produit scalaire est une opération remarquable qui associe à **deux vecteurs** un **nombre réel** (un *scalaire*). Né de la physique (le travail d’une force $W = \\vec{F} \\cdot \\overrightarrow{AB}$), il unifie en un seul outil algébrique toutes les notions métriques de la géométrie : longueurs, angles, projections orthogonales, perpendicularité et généralisation de Pythagore.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Les quatre expressions du produit scalaire',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Les quatre expressions équivalentes du produit scalaire',
              badge: 'Fondamental',
              content: 'Soient $\\vec{u}$ et $\\vec{v}$ deux vecteurs du plan. Le **produit scalaire** $\\vec{u} \\cdot \\vec{v} \\in \\mathbb{R}$ peut être calculé par l’une quelconque des quatre formules suivantes :\n\n1. **Expression trigonométrique** (si $\\vec{u} \\neq \\vec{0}$ et $\\vec{v} \\neq \\vec{0}$, sinon $\\vec{u} \\cdot \\vec{v} = 0$) :\n$$\\vec{u} \\cdot \\vec{v} = \\|\\vec{u}\\| \\, \\|\\vec{v}\\| \\cos(\\vec{u}, \\vec{v})$$\n2. **Expression par projection orthogonale** : pour $\\overrightarrow{AB} \\neq \\vec{0}$ et $H$ le projeté orthogonal de $C$ sur $(AB)$ :\n$$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\overrightarrow{AB} \\cdot \\overrightarrow{AH} = \\begin{cases} +AB \\times AH & \\text{si } \\overrightarrow{AB} \\text{ et } \\overrightarrow{AH} \\text{ sont de même sens} \\\\ -AB \\times AH & \\text{si } \\overrightarrow{AB} \\text{ et } \\overrightarrow{AH} \\text{ sont de sens contraires} \\end{cases}$$\n3. **Expression analytique** (en repère **ORTHONORMÉ** uniquement !) : pour $\\vec{u}\\begin{pmatrix} x \\\\ y \\end{pmatrix}$ et $\\vec{v}\\begin{pmatrix} x\' \\\\ y\' \\end{pmatrix}$ :\n$$\\vec{u} \\cdot \\vec{v} = xx\' + yy\'$$\n4. **Expressions par les normes (identités de polarisation)** :\n$$\\vec{u} \\cdot \\vec{v} = \\frac{1}{2}\\left(\\|\\vec{u} + \\vec{v}\\|^2 - \\|\\vec{u}\\|^2 - \\|\\vec{v}\\|^2\\right) = \\frac{1}{2}\\left(\\|\\vec{u}\\|^2 + \\|\\vec{v}\\|^2 - \\|\\vec{u} - \\vec{v}\\|^2\\right)$$'
            },
            {
              type: 'svg',
              title: 'Produit scalaire par projection orthogonale (angle aigu vs angle obtus)',
              caption: 'À gauche (angle aigu) : AB et AH sont de même sens, produit scalaire positif (+AB × AH). À droite (angle obtus) : sens contraires, produit scalaire négatif (−AB × AH).',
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
              title: 'Propriété — Symétrie, bilinéarité, carré scalaire et orthogonalité',
              content: 'Pour tous vecteurs $\\vec{u}, \\vec{v}, \\vec{w}$ et tout réel $k$ :\n\n- **Symétrie** : $\\vec{u} \\cdot \\vec{v} = \\vec{v} \\cdot \\vec{u}$.\n- **Bilinéarité** : $\\vec{u} \\cdot (\\vec{v} + \\vec{w}) = \\vec{u} \\cdot \\vec{v} + \\vec{u} \\cdot \\vec{w}$ et $(k\\vec{u}) \\cdot \\vec{v} = \\vec{u} \\cdot (k\\vec{v}) = k(\\vec{u} \\cdot \\vec{v})$.\n- **Carré scalaire** : $\\vec{u}^2 = \\vec{u} \\cdot \\vec{u} = \\|\\vec{u}\\|^2 \\ge 0$.\n- **Identités remarquables vectorielles** :\n$$\\|\\vec{u} + \\vec{v}\\|^2 = \\|\\vec{u}\\|^2 + 2\\vec{u} \\cdot \\vec{v} + \\|\\vec{v}\\|^2, \\qquad \\|\\vec{u} - \\vec{v}\\|^2 = \\|\\vec{u}\\|^2 - 2\\vec{u} \\cdot \\vec{v} + \\|\\vec{v}\\|^2$$\n$$(\\vec{u} + \\vec{v}) \\cdot (\\vec{u} - \\vec{v}) = \\|\\vec{u}\\|^2 - \\|\\vec{v}\\|^2$$\n- **Orthogonalité** : deux vecteurs $\\vec{u}$ et $\\vec{v}$ sont **orthogonaux** ($\\vec{u} \\perp \\vec{v}$) si et seulement si :\n$$\\vec{u} \\cdot \\vec{v} = 0 \\qquad \\bigl(\\text{soit } xx\' + yy\' = 0 \\text{ en repère orthonormé}\\bigr)$$'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Produit scalaire ≠ produit de réels !',
              content: '- **L’égalité $\\vec{u} \\cdot \\vec{v} = 0$ n’implique PAS $\\vec{u} = \\vec{0}$ ou $\\vec{v} = \\vec{0}$** : elle signifie seulement que $\\vec{u}$ et $\\vec{v}$ sont orthogonaux !\n- De même, on ne peut **jamais simplifier** $\\vec{u} \\cdot \\vec{v} = \\vec{u} \\cdot \\vec{w}$ par $\\vec{u}$ : cela équivaut à $\\vec{u} \\cdot (\\vec{v} - \\vec{w}) = 0$, soit $\\vec{u} \\perp (\\vec{v} - \\vec{w})$.\n- Ne jamais oublier l’hypothèse **repère orthonormé** avant d’écrire $\\vec{u} \\cdot \\vec{v} = xx\' + yy\'$.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Théorème d’Al-Kashi et théorème de la médiane',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Théorème d’Al-Kashi (loi des cosinus)',
              badge: 'Exigible',
              content: 'Dans tout triangle $ABC$, en notant $a = BC$, $b = AC$, $c = AB$ et $\\widehat{A} = \\widehat{BAC}$ :\n\n$$a^2 = b^2 + c^2 - 2bc\\cos\\widehat{A}$$\n\n*(Et par permutation cyclique : $b^2 = a^2 + c^2 - 2ac\\cos\\widehat{B}$ et $c^2 = a^2 + b^2 - 2ab\\cos\\widehat{C}$.)*\nLorsque $\\widehat{A} = 90°$, $\\cos\\widehat{A} = 0$ et l’on retrouve le théorème de Pythagore !'
            },
            {
              type: 'proof',
              title: 'Démonstration — Théorème d’Al-Kashi par le produit scalaire',
              exigible: true,
              content: 'D’après la relation de Chasles, $\\overrightarrow{BC} = \\overrightarrow{BA} + \\overrightarrow{AC} = \\overrightarrow{AC} - \\overrightarrow{AB}$. Élevons au carré scalaire :\n\n$$\\begin{aligned}\na^2 = BC^2 = \\|\\overrightarrow{BC}\\|^2 &= (\\overrightarrow{AC} - \\overrightarrow{AB})^2 \\\\\n&= \\|\\overrightarrow{AC}\\|^2 - 2\\,\\overrightarrow{AC} \\cdot \\overrightarrow{AB} + \\|\\overrightarrow{AB}\\|^2 \\\\\n&= b^2 - 2\\,AC \\cdot AB \\cdot \\cos\\widehat{BAC} + c^2 \\\\\n&= b^2 + c^2 - 2bc\\cos\\widehat{A}\n\\end{aligned}$$\n\nCette preuve vectorielle tient en quatre lignes et reste valable que l’angle $\\widehat{A}$ soit aigu, droit ou obtus !'
            },
            {
              type: 'theorem',
              title: 'Théorème — Formule de la médiane',
              badge: 'Classique',
              content: 'Soient $A$ et $B$ deux points du plan et $I$ le milieu du segment $[AB]$. Pour tout point $M$ du plan :\n\n$$MA^2 + MB^2 = 2MI^2 + \\frac{AB^2}{2}$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Formule de la médiane par décomposition en I',
              exigible: false,
              content: 'Décomposons $\\overrightarrow{MA} = \\overrightarrow{MI} + \\overrightarrow{IA}$ et $\\overrightarrow{MB} = \\overrightarrow{MI} + \\overrightarrow{IB}$ :\n$$\\begin{aligned}\nMA^2 + MB^2 &= (\\overrightarrow{MI} + \\overrightarrow{IA})^2 + (\\overrightarrow{MI} + \\overrightarrow{IB})^2 \\\\\n&= 2MI^2 + 2\\overrightarrow{MI} \\cdot (\\underbrace{\\overrightarrow{IA} + \\overrightarrow{IB}}_{=\\,\\vec{0}}) + IA^2 + IB^2\n\\end{aligned}$$\nComme $I$ est le milieu de $[AB]$, $\\overrightarrow{IA} + \\overrightarrow{IB} = \\vec{0}$ et $IA = IB = \\dfrac{AB}{2}$, d’où $IA^2 + IB^2 = 2\\left(\\dfrac{AB}{2}\\right)^2 = \\dfrac{AB^2}{2}$, et enfin $MA^2 + MB^2 = 2MI^2 + \\dfrac{AB^2}{2}$.'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Calculs de longueurs et d’angles : méthode mixte',
          blocks: [
            {
              type: 'example',
              title: 'Exemple résolu — Application d’Al-Kashi et calcul d’un angle en repère orthonormé',
              statement: '1. Dans un triangle $ABC$, on donne $AB = 5$, $AC = 8$ et $\\widehat{BAC} = 60°$. Calculer la longueur exacte $BC$.\n2. En repère orthonormé, soient $A(1\\,;\\,1)$, $B(4\\,;\\,2)$ et $C(2\\,;\\,4)$. Calculer la mesure approchée à $0{,}1°$ près de l’angle $\\widehat{BAC}$.',
              solution: '1. D’après le théorème d’Al-Kashi :\n$$BC^2 = AB^2 + AC^2 - 2\\,AB \\cdot AC \\cdot \\cos 60° = 5^2 + 8^2 - 2 \\times 5 \\times 8 \\times \\frac{1}{2} = 25 + 64 - 40 = 49$$\nUne longueur étant positive, on conclut $BC = \\sqrt{49} = 7$.\n\n2. **Méthode mixte** : on calcule $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$ de **deux façons différentes**.\nOn a $\\overrightarrow{AB}\\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix}$ et $\\overrightarrow{AC}\\begin{pmatrix} 1 \\\\ 3 \\end{pmatrix}$. Le repère étant orthonormé :\n- *Expression analytique* : $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 3 \\times 1 + 1 \\times 3 = 6$.\n- *Expression trigonométrique* : $AB = \\sqrt{3^2 + 1^2} = \\sqrt{10}$ et $AC = \\sqrt{1^2 + 3^2} = \\sqrt{10}$, donc :\n$$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = AB \\times AC \\times \\cos\\widehat{BAC} = \\sqrt{10} \\times \\sqrt{10} \\times \\cos\\widehat{BAC} = 10\\cos\\widehat{BAC}$$\nEn égalant les deux expressions : $10\\cos\\widehat{BAC} = 6 \\iff \\cos\\widehat{BAC} = 0{,}6$, d’où $\\widehat{BAC} = \\arccos(0{,}6) \\approx 53{,}1°$.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa)',
              content: 'L’expression trigonométrique montre immédiatement que $|\\cos(\\vec{u}, \\vec{v})| \\le 1$ entraîne l’une des inégalités les plus célèbres des mathématiques, l’**inégalité de Cauchy-Schwarz** :\n$$|\\vec{u} \\cdot \\vec{v}| \\le \\|\\vec{u}\\| \\, \\|\\vec{v}\\|$$\nEn Terminale Spécialité, toutes ces formules se généralisent sans effort à l’**espace 3D** ($\\vec{u} \\cdot \\vec{v} = xx\' + yy\' + zz\'$), puis en CPGE aux espaces euclidiens de dimension $n$ et même aux fonctions continues via $\\langle f, g \\rangle = \\int_a^b f(t)g(t)\\,\\mathrm{d}t$ !'
            }
          ]
        }
      ],
      summary: [
        'Les 4 visages du produit scalaire : $\\|\\vec{u}\\|\\|\\vec{v}\\|\\cos(\\vec{u},\\vec{v})$, projection orthogonale $\\pm AB \\times AH$, analytique $xx\' + yy\'$ (en RON), polarisation $\\frac{1}{2}(\\|\\vec{u}+\\vec{v}\\|^2 - \\|\\vec{u}\\|^2 - \\|\\vec{v}\\|^2)$.',
        'Orthogonalité : $\\vec{u} \\perp \\vec{v} \\iff \\vec{u} \\cdot \\vec{v} = 0$.',
        'Théorème d’Al-Kashi (exigible) : $a^2 = b^2 + c^2 - 2bc\\cos\\widehat{A}$.',
        'Calcul d’un angle en RON : calculer le produit scalaire analytiquement puis trigonométriquement pour isoler $\\cos\\widehat{A}$.'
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
        'Second degré et mise sous forme canonique (chapitre 1)'
      ],
      objectives: [
        'Utiliser un vecteur normal $\\vec{n}(a\\,;\\,b)$ pour caractériser une droite, l’orthogonalité et un projeté orthogonal',
        'Déterminer l’équation d’un cercle et reconnaître centre et rayon par mise sous forme canonique',
        'Démontrer et exploiter la caractérisation du cercle de diamètre $[AB]$ par $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$',
        'Déterminer l’intersection d’une droite et d’un cercle (et l’équation d’une tangente)'
      ],
      agregIntro: 'Dans tout ce chapitre, le plan est muni d’un **repère orthonormé** $(O\\,;\\,\\vec{i},\\vec{j})$. Le produit scalaire éclaire d’un jour nouveau les équations cartésiennes de droites : les coefficients $(a, b)$ de $ax + by + c = 0$ ne sont plus de simples paramètres abstraits, mais les coordonnées d’un **vecteur normal** $\\vec{n}$. Ce même outil permet de caractériser les cercles et de résoudre leurs intersections avec les droites.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Vecteur normal à une droite et orthogonalité',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Vecteur normal à une droite',
              content: 'Un **vecteur normal** à une droite $d$ est un vecteur **non nul** $\\vec{n}$ orthogonal à un vecteur directeur de $d$ (et donc orthogonal à tout vecteur directeur de $d$).'
            },
            {
              type: 'theorem',
              title: 'Théorème — Équation cartésienne et vecteur normal (en repère orthonormé)',
              badge: 'Fondamental',
              content: 'En repère **orthonormé** :\n\n1. Si $d$ a pour équation cartésienne $ax + by + c = 0$ avec $(a, b) \\neq (0, 0)$, alors le vecteur $\\vec{n}\\begin{pmatrix} a \\\\ b \\end{pmatrix}$ est un **vecteur normal** à $d$.\n2. Réciproquement, la droite $d$ passant par $A(x_A\\,;\\,y_A)$ et de vecteur normal $\\vec{n}\\begin{pmatrix} a \\\\ b \\end{pmatrix} \\neq \\vec{0}$ est l’ensemble des points $M(x\\,;\\,y)$ tels que :\n$$\\overrightarrow{AM} \\cdot \\vec{n} = 0 \\iff a(x - x_A) + b(y - y_A) = 0$$\n3. Deux droites $d : ax + by + c = 0$ et $d\' : a\'x + b\'y + c\' = 0$ sont **perpendiculaires** si et seulement si leurs vecteurs normaux sont orthogonaux : **$aa\' + bb\' = 0$** (pour des équations réduites $y = mx + p$ et $y = m\'x + p\'$, cela donne **$mm\' = -1$** !).'
            },
            {
              type: 'proof',
              title: 'Démonstration — Vérification directe de l’orthogonalité',
              exigible: false,
              content: 'D’après le cours de Seconde, la droite $d : ax + by + c = 0$ admet pour vecteur directeur $\\vec{u}\\begin{pmatrix} -b \\\\ a \\end{pmatrix}$. En repère orthonormé, calculons le produit scalaire avec $\\vec{n}\\begin{pmatrix} a \\\\ b \\end{pmatrix}$ :\n$$\\vec{n} \\cdot \\vec{u} = a(-b) + b(a) = -ab + ab = 0$$\nComme $\\vec{n} \\neq \\vec{0}$, $\\vec{n}$ est bien normal à $d$. Pour les droites $y = mx + p$ et $y = m\'x + p\'$, leurs vecteurs directeurs $(1\\,;\\,m)$ et $(1\\,;\\,m\')$ sont orthogonaux si et seulement si $1 \\times 1 + m m\' = 0 \\iff mm\' = -1$.'
            },
            {
              type: 'method',
              title: 'Méthode — Calculer les coordonnées du projeté orthogonal H d’un point A sur une droite d',
              steps: [
                'Lire un vecteur normal $\\vec{n}(a\\,;\\,b)$ de $d : ax + by + c = 0$.',
                'La perpendiculaire $\\Delta$ à $d$ passant par $A$ a pour vecteur **directeur** $\\vec{n}(a\\,;\\,b)$ (et donc pour vecteur normal $\\vec{u}(-b\\,;\\,a)$) : en déduire une équation cartésienne de $\\Delta$.',
                'Résoudre le système $2 \\times 2$ formé par les équations de $d$ et $\\Delta$ pour obtenir les coordonnées de $H$.'
              ],
              content: '*Exemple rapide* : pour $A(5\\,;\\,1)$ et $d : 2x - y + 1 = 0$, $\\vec{n}(2\\,;\\,-1)$ dirige $\\Delta$, donc $\\Delta$ a pour vecteur normal $(1\\,;\\,2)$ et passe par $A(5\\,;\\,1) \\implies x + 2y - 7 = 0$. En substituant $y = 2x + 1$, on trouve $5x - 5 = 0 \\implies H(1\\,;\\,3)$ et $d(A, d) = AH = \\sqrt{(-4)^2 + 2^2} = 2\\sqrt{5}$.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Équations de cercle et reconnaissance par forme canonique',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Équation cartésienne d’un cercle (en repère orthonormé)',
              badge: 'Fondamental',
              content: 'En repère **orthonormé**, le cercle $\\mathcal{C}$ de centre $\\Omega(a\\,;\\,b)$ et de rayon $R > 0$ a pour équation cartésienne :\n\n$$(x - a)^2 + (y - b)^2 = R^2$$\n\nEn développant, toute équation de cercle s’écrit $x^2 + y^2 + \\alpha x + \\beta y + \\gamma = 0$.\n**Attention à la réciproque !** Pour déterminer l’ensemble des points $M(x\\,;\\,y)$ vérifiant $x^2 + y^2 + \\alpha x + \\beta y + \\gamma = 0$, on met en forme canonique en $x$ et en $y$ pour obtenir $(x - a)^2 + (y - b)^2 = k$ :\n- si $k > 0$ : c’est le **cercle** de centre $\\Omega(a\\,;\\,b)$ et de rayon $R = \\sqrt{k}$ ;\n- si $k = 0$ : c’est le **point unique** $\\{\\Omega(a\\,;\\,b)\\}$ ;\n- si $k < 0$ : c’est l’**ensemble vide** $\\emptyset$.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Lieu des points tels que MA · MB = 0 (cercle de diamètre [AB])',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Caractérisation du cercle de diamètre [AB]',
              badge: 'Exigible',
              content: 'Soient $A$ et $B$ deux points distincts du plan. L’ensemble des points $M$ du plan tels que :\n\n$$\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$$\n\nest le **cercle $\\mathcal{C}$ de diamètre $[AB]$** (de centre le milieu $I$ de $[AB]$ et de rayon $\\dfrac{AB}{2}$).\n\nEn repère orthonormé, son équation s’écrit immédiatement :\n$$(x - x_A)(x - x_B) + (y - y_A)(y - y_B) = 0$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Preuve vectorielle du lieu MA · MB = 0',
              exigible: true,
              content: 'Soit $I$ le milieu du segment $[AB]$. On a alors $\\overrightarrow{IB} = -\\overrightarrow{IA}$ et $IA = \\dfrac{AB}{2}$. Introduisons le point $I$ par la relation de Chasles :\n$$\\begin{aligned}\n\\overrightarrow{MA} \\cdot \\overrightarrow{MB} &= (\\overrightarrow{MI} + \\overrightarrow{IA}) \\cdot (\\overrightarrow{MI} + \\overrightarrow{IB}) \\\\\n&= (\\overrightarrow{MI} + \\overrightarrow{IA}) \\cdot (\\overrightarrow{MI} - \\overrightarrow{IA}) \\\\\n&= \\|\\overrightarrow{MI}\\|^2 - \\|\\overrightarrow{IA}\\|^2 = MI^2 - IA^2\n\\end{aligned}$$\nPar conséquent :\n$$\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0 \\iff MI^2 = IA^2 \\iff MI = IA = \\frac{AB}{2}$$\nC’est exactement la définition du cercle de centre $I$ et de rayon $\\dfrac{AB}{2}$, c’est-à-dire le cercle de diamètre $[AB]$.'
            },
            {
              type: 'svg',
              title: 'Cercle de diamètre [AB] (MA · MB = 0) et tangente en T',
              caption: 'Tout point M du cercle vérifie MA ⊥ MB (angle droit inscrit). La tangente en T est caractérisée par TM · IT = 0.',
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
              title: 'Exemple résolu — Forme canonique d’un cercle, tangente et intersection droite/cercle',
              statement: '1. Reconnaître l’ensemble $\\mathcal{C} : x^2 + y^2 - 6x + 4y - 12 = 0$, vérifier que $T(6\\,;\\,2) \\in \\mathcal{C}$ et déterminer une équation de la tangente en $T$.\n2. Déterminer les points d’intersection du cercle $\\mathcal{C}\' : (x - 1)^2 + (y - 2)^2 = 10$ et de la droite $d : x + y - 5 = 0$.',
              solution: '1. Mettons les termes en $x$ et en $y$ sous forme canonique :\n$$\\begin{aligned}\nx^2 - 6x + y^2 + 4y - 12 = 0 &\\iff (x - 3)^2 - 9 + (y + 2)^2 - 4 - 12 = 0 \\\\\n&\\iff (x - 3)^2 + (y + 2)^2 = 25 = 5^2\n\\end{aligned}$$\n$\\mathcal{C}$ est donc le **cercle de centre $\\Omega(3\\,;\\,-2)$ et de rayon $R = 5$**.\nVérification pour $T(6\\,;\\,2)$ : $(6 - 3)^2 + (2 + 2)^2 = 9 + 16 = 25$, donc $T \\in \\mathcal{C}$.\nLa tangente en $T$ passe par $T(6\\,;\\,2)$ et admet pour **vecteur normal** $\\overrightarrow{\\Omega T}\\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$. Son équation est donc :\n$$\\overrightarrow{TM} \\cdot \\overrightarrow{\\Omega T} = 0 \\iff 3(x - 6) + 4(y - 2) = 0 \\iff 3x + 4y - 26 = 0$$\n\n2. Un point $M(x\\,;\\,y)$ appartient à $\\mathcal{C}\' \\cap d$ si et seulement si :\n$$\\begin{cases} y = 5 - x \\\\ (x - 1)^2 + (y - 2)^2 = 10 \\end{cases}$$\nSubstituons $y = 5 - x$ dans l’équation du cercle :\n$$\\begin{aligned}\n(x - 1)^2 + (3 - x)^2 = 10 &\\iff (x^2 - 2x + 1) + (9 - 6x + x^2) = 10 \\\\\n&\\iff 2x^2 - 8x + 10 = 10 \\iff 2x(x - 4) = 0 \\iff x = 0 \\text{ ou } x = 4\n\\end{aligned}$$\nPour $x = 0$, $y = 5$ ; pour $x = 4$, $y = 1$. La droite $d$ coupe donc $\\mathcal{C}\'$ en **deux points** : $P(0\\,;\\,5)$ et $Q(4\\,;\\,1)$.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa)',
              content: 'Voici une formule d’une puissance redoutable (qui découle en 3 lignes du produit scalaire et vous servira en Terminale pour les plans dans l’espace) : la **distance d’un point $M_0(x_0\\,;\\,y_0)$ à une droite $d : ax + by + c = 0$** vaut :\n$$d(M_0, d) = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$$\n*Preuve express* : si $H(x_H\\,;\\,y_H)$ est le projeté orthogonal de $M_0$ sur $d$, alors $\\overrightarrow{HM_0}$ est colinéaire à $\\vec{n}(a\\,;\\,b)$, donc $|\\overrightarrow{HM_0} \\cdot \\vec{n}| = HM_0 \\cdot \\|\\vec{n}\\|$. Or $\\overrightarrow{HM_0} \\cdot \\vec{n} = a(x_0 - x_H) + b(y_0 - y_H) = ax_0 + by_0 - (ax_H + by_H) = ax_0 + by_0 + c$ (puisque $H \\in d$), d’où le résultat en divisant par $\\|\\vec{n}\\| = \\sqrt{a^2 + b^2}$ !'
            }
          ]
        }
      ],
      summary: [
        'En repère orthonormé, $d : ax + by + c = 0$ admet $\\vec{n}(a\\,;\\,b)$ comme vecteur normal et $\\vec{u}(-b\\,;\\,a)$ comme vecteur directeur.',
        'Cercle $\\mathcal{C}(\\Omega(a\\,;\\,b), R)$ : $(x - a)^2 + (y - b)^2 = R^2$ ; penser à la mise sous forme canonique pour reconnaître $x^2 + y^2 + \\alpha x + \\beta y + \\gamma = 0$.',
        'Cercle de diamètre $[AB]$ (démonstration exigible) : $\\overrightarrow{MA} \\cdot \\overrightarrow{MB} = 0$.',
        'Intersection droite/cercle : exprimer $y$ (ou $x$) grâce à la droite, substituer dans le cercle et résoudre l’équation du second degré ($\\Delta > 0$ : 2 points, $\\Delta = 0$ : tangence, $\\Delta < 0$ : disjoints).'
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
        'Calculer une probabilité conditionnelle $P_A(B)$ et la distinguer rigoureusement de $P(A \\cap B)$ et de $P_B(A)$',
        'Construire et exploiter un arbre pondéré selon les règles officielles',
        'Appliquer la formule des probabilités totales et inverser un conditionnement (formule de Bayes)',
        'Caractériser l’indépendance de deux événements et ne jamais la confondre avec l’incompatibilité'
      ],
      agregIntro: 'Les probabilités conditionnelles constituent l’un des exercices systématiques du Baccalauréat. La précision de la notation y est vitale : confondre « sachant $A$, probabilité de $B$ » ($P_A(B)$) avec « probabilité de $A$ et $B$ » ($P(A \\cap B)$) ou inverser le sens du conditionnement ($P_B(A)$) ruine l’ensemble d’un problème. Ce chapitre vous donne les réflexes infaillibles pour traduire tout énoncé en arbre pondéré.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Probabilité conditionnelle P_A(B)',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Probabilité conditionnelle sachant A',
              content: 'Soient $A$ et $B$ deux événements d’un univers fini $\\Omega$ tels que **$P(A) > 0$**. La **probabilité conditionnelle de $B$ sachant $A$**, notée $P_A(B)$ (ou $P(B \\mid A)$), est définie par :\n\n$$P_A(B) = \\frac{P(A \\cap B)}{P(A)}$$\n\nOn en déduit immédiatement la **formule des probabilités composées** (multiplication) :\n\n$$P(A \\cap B) = P(A) \\times P_A(B) = P(B) \\times P_B(A) \\qquad (\\text{si } P(A) > 0 \\text{ et } P(B) > 0)$$'
            },
            {
              type: 'property',
              title: 'Propriété — P_A est une loi de probabilité sur Ω',
              content: 'Pour un événement fixé $A$ de probabilité non nulle, l’application $B \\mapsto P_A(B)$ possède toutes les propriétés d’une probabilité :\n\n- $0 \\le P_A(B) \\le 1$, $P_A(A) = 1$, $P_A(\\emptyset) = 0$.\n- **Événement contraire** : $P_A(\\overline{B}) = 1 - P_A(B)$.\n- **Réunion** : $P_A(B \\cup C) = P_A(B) + P_A(C) - P_A(B \\cap C)$.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Lire le français pour ne pas confondre P_A(B), P_B(A) et P(A ∩ B)',
              content: '- **« Parmi les élèves de Terminale, $60\\%$ font maths »** $\\implies$ conditionnement : $P_T(M) = 0{,}60$.\n- **« $27\\%$ des élèves du lycée sont en Terminale et font maths »** $\\implies$ intersection : $P(T \\cap M) = 0{,}27$.\n- **En général, $P_A(B) \\neq P_B(A)$** : la probabilité d’être testé positif sachant qu’on est malade n’est absolument pas égale à la probabilité d’être malade sachant qu’on est testé positif !'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Arbres pondérés et règles d’utilisation',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Les trois règles d’or d’un arbre pondéré',
              content: '1. **Loi des nœuds** : la somme des probabilités inscrites sur les branches issues d’un même nœud vaut toujours **$1$**.\n2. **Probabilité d’un chemin** : la probabilité de l’intersection des événements rencontrés le long d’un chemin est égale au **produit** des probabilités portées par ses branches (ex. $P(A \\cap B) = P(A) \\times P_A(B)$).\n3. **Probabilité d’un événement** : la probabilité d’un événement est la **somme** des probabilités de tous les chemins qui conduisent à sa réalisation.'
            },
            {
              type: 'svg',
              title: 'Structure canonique d’un arbre pondéré à deux niveaux',
              caption: 'Premier niveau : probabilités simples P(A) et P(Ā). Second niveau : probabilités conditionnelles sachant A ou sachant Ā. Extrémités : probabilités des intersections.',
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
              title: 'Théorème — Formule des probabilités totales',
              badge: 'Exigible',
              content: 'Soient $A_1, A_2, \\dots, A_n$ des événements de probabilité non nulle formant une **partition de l’univers $\\Omega$** (deux à deux incompatibles et de réunion égale à $\\Omega$). Alors, pour tout événement $B$ :\n\n$$P(B) = \\sum_{i=1}^n P(A_i \\cap B) = \\sum_{i=1}^n P(A_i) \\times P_{A_i}(B)$$\n\nEn particulier, pour la partition $(A, \\overline{A})$ avec $0 < P(A) < 1$ :\n\n$$P(B) = P(A \\cap B) + P(\\overline{A} \\cap B) = P(A)\\,P_A(B) + P(\\overline{A})\\,P_{\\overline{A}}(B)$$'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Test de dépistage et paradoxe des faux positifs (Bayes)',
              statement: 'Une maladie touche $2\\%$ d’une population ($P(M) = 0{,}02$). Un test de dépistage donne un résultat positif ($T$) dans $95\\%$ des cas chez les personnes malades ($P_M(T) = 0{,}95$) et dans $5\\%$ des cas chez les personnes saines ($P_{\\overline{M}}(T) = 0{,}05$).\n1. Calculer la probabilité $P(T)$ qu’une personne choisie au hasard ait un test positif.\n2. Sachant que son test est positif, quelle est la probabilité qu’elle soit réellement malade ?',
              solution: '1. Les événements $M$ et $\\overline{M}$ forment une **partition de l’univers** (de probabilités $P(M) = 0{,}02$ et $P(\\overline{M}) = 0{,}98$). D’après la **formule des probabilités totales** :\n$$\\begin{aligned}\nP(T) &= P(M \\cap T) + P(\\overline{M} \\cap T) \\\\\n&= P(M)\\,P_M(T) + P(\\overline{M})\\,P_{\\overline{M}}(T) \\\\\n&= 0{,}02 \\times 0{,}95 + 0{,}98 \\times 0{,}05 \\\\\n&= 0{,}019 + 0{,}049 = 0{,}068\n\\end{aligned}$$\n\n2. On cherche la probabilité conditionnelle **inversée** $P_T(M)$ (formule de Bayes) :\n$$P_T(M) = \\frac{P(M \\cap T)}{P(T)} = \\frac{0{,}019}{0{,}068} = \\frac{19}{68} \\approx 0{,}2794$$\nAinsi, malgré la fiabilité apparente de $95\\%$ du test, une personne positive n’a qu’environ **$27{,}9\\%$** de chances d’être réellement malade ! (Les $98\\%$ de personnes saines génèrent beaucoup plus de faux positifs que les $2\\%$ de malades ne génèrent de vrais positifs.)'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Indépendance de deux événements',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Événements indépendants',
              content: 'Deux événements $A$ et $B$ sont **indépendants** lorsque :\n\n$$P(A \\cap B) = P(A) \\times P(B)$$\n\nLorsque $P(A) > 0$, cela équivaut exactement à **$P_A(B) = P(B)$** (la réalisation de $A$ ne modifie pas la probabilité de $B$ ; sur un arbre pondéré, les deux sous-arbres de second niveau portent les mêmes probabilités !).'
            },
            {
              type: 'theorem',
              title: 'Théorème — Indépendance et passage au contraire',
              badge: 'Exigible',
              content: 'Si $A$ et $B$ sont deux événements indépendants, alors $A$ et $\\overline{B}$ sont également indépendants (de même que $\\overline{A}$ et $B$, et $\\overline{A}$ et $\\overline{B}$).'
            },
            {
              type: 'proof',
              title: 'Démonstration — Si A et B sont indépendants, alors A et B̄ sont indépendants',
              exigible: true,
              content: 'Les événements $A \\cap B$ et $A \\cap \\overline{B}$ sont incompatibles et leur réunion vaut $A$. Donc :\n$$P(A) = P(A \\cap B) + P(A \\cap \\overline{B})$$\nOn en isole $P(A \\cap \\overline{B})$, puis l’on utilise l’hypothèse d’indépendance $P(A \\cap B) = P(A)P(B)$ :\n$$\\begin{aligned}\nP(A \\cap \\overline{B}) &= P(A) - P(A \\cap B) \\\\\n&= P(A) - P(A)P(B) \\\\\n&= P(A)\\bigl(1 - P(B)\\bigr) = P(A)\\,P(\\overline{B})\n\\end{aligned}$$\nAinsi $A$ et $\\overline{B}$ sont indépendants.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Indépendance ≠ Incompatibilité !',
              content: 'C’est la confusion conceptuelle la plus sanctionnée par les jurys :\n\n- **Incompatibles** : $A \\cap B = \\emptyset$ (notion **ensembliste** ; implique $P(A \\cap B) = 0$).\n- **Indépendants** : $P(A \\cap B) = P(A)P(B)$ (notion **probabiliste**).\n\nDeux événements de probabilités **non nulles** qui sont incompatibles ne sont **JAMAIS** indépendants ! En effet, $P(A \\cap B) = 0$ alors que $P(A)P(B) > 0$ (si $A$ se réalise, $B$ devient impossible, donc $A$ influence maximalement $B$ !).'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa)',
              content: 'En Terminale Spécialité, la répétition de $n$ épreuves de Bernoulli **indépendantes** donnera naissance à la **loi binomiale** $\\mathcal{B}(n, p)$. Et en CPGE, prenez garde à un subtil raffinement : pour trois événements $A, B, C$, l’indépendance *deux à deux* ne suffit pas à garantir l’*indépendance mutuelle* — il faut en plus vérifier $P(A \\cap B \\cap C) = P(A)P(B)P(C)$ !'
            }
          ]
        }
      ],
      summary: [
        'Probabilité conditionnelle ($P(A) > 0$) : $P_A(B) = \\dfrac{P(A \\cap B)}{P(A)}$, d’où $P(A \\cap B) = P(A)\\,P_A(B)$.',
        'Formule des probabilités totales pour une partition $(A, \\overline{A})$ : $P(B) = P(A)\\,P_A(B) + P(\\overline{A})\\,P_{\\overline{A}}(B)$ (citer explicitement la partition !).',
        'Inversion (Bayes) : $P_B(A) = \\dfrac{P(A \\cap B)}{P(B)}$.',
        'Indépendance : $P(A \\cap B) = P(A)P(B)$ (se transmet aux contraires) — à ne jamais confondre avec l’incompatibilité ($A \\cap B = \\emptyset$).'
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
        'Définir une variable aléatoire réelle discrète et établir le tableau de sa loi de probabilité (avec contrôle $\\sum p_i = 1$)',
        'Calculer et interpréter l’espérance $E(X)$ (gain moyen, jeu équitable)',
        'Démontrer et appliquer la formule de König-Huygens pour calculer $V(X)$ et l’écart-type $\\sigma(X)$',
        'Démontrer et exploiter les propriétés de transformation affine $aX + b$ et simuler $X$ en Python'
      ],
      agregIntro: 'Ce dernier chapitre de Première Spécialité parachève l’édifice probabiliste en associant un **nombre** à chaque issue d’une expérience aléatoire (gain d’un jeu, nombre de pièces défectueuses, temps d’attente). L’espérance $E(X)$ et l’écart-type $\\sigma(X)$ sont les exacts analogues théoriques de la moyenne $\\bar{x}$ et de l’écart-type $s$ de Seconde, reliés par la loi des grands nombres.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Variable aléatoire réelle et loi de probabilité',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Variable aléatoire et loi de probabilité',
              content: 'Soit $\\Omega$ un univers fini muni d’une probabilité $P$.\n\n- Une **variable aléatoire réelle** $X$ est une fonction définie sur $\\Omega$ à valeurs dans $\\mathbb{R}$ : à chaque issue $\\omega \\in \\Omega$, elle associe un nombre réel $X(\\omega)$.\n- On note $X(\\Omega) = \\{x_1, x_2, \\dots, x_n\\}$ l’ensemble fini des valeurs prises par $X$, et $\\{X = x_i\\}$ l’événement composé de toutes les issues $\\omega$ telles que $X(\\omega) = x_i$.\n- Déterminer la **loi de probabilité de $X$**, c’est donner pour chaque valeur $x_i \\in X(\\Omega)$ la probabilité $p_i = P(X = x_i)$ (présentée en tableau).\n\n**Contrôle impératif** : les événements $\\{X = x_i\\}$ formant une partition de $\\Omega$, on doit toujours vérifier :\n$$\\sum_{i=1}^n P(X = x_i) = 1$$'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Espérance mathématique E(X) et jeu équitable',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Espérance d’une variable aléatoire',
              content: 'L’**espérance** (ou valeur moyenne théorique) de la variable aléatoire $X$ est le réel :\n\n$$E(X) = \\sum_{i=1}^n x_i\\,P(X = x_i) = x_1 p_1 + x_2 p_2 + \\dots + x_n p_n$$\n\n**Interprétation** : par la loi des grands nombres, si l’on répète un très grand nombre de fois l’expérience de manière indépendante, la moyenne empirique des valeurs prises par $X$ se stabilise autour de $E(X)$.\n\n**Jeu équitable** : lorsque $G$ représente le **gain algébrique** d’un joueur (somme reçue **moins la mise** !), le jeu est dit **équitable** si et seulement si **$E(G) = 0$** (favorable au joueur si $E(G) > 0$, défavorable si $E(G) < 0$).'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Variance V(X), formule de König-Huygens et écart-type σ(X)',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Variance et écart-type d’une variable aléatoire',
              content: 'Soit $X$ une variable aléatoire d’espérance $\\mu = E(X)$.\n\n- La **variance** de $X$ mesure la dispersion quadratique autour de l’espérance :\n$$V(X) = \\sum_{i=1}^n p_i\\bigl(x_i - E(X)\\bigr)^2 = E\\!\\left((X - E(X))^2\\right) \\ge 0$$\n- L’**écart-type** de $X$ est la racine carrée de la variance :\n$$\\sigma(X) = \\sqrt{V(X)} \\ge 0$$\nContrairement à la variance (qui s’exprime en unité au carré), l’écart-type $\\sigma(X)$ s’exprime dans la **même unité que $X$**.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Formule de König-Huygens',
              badge: 'Exigible',
              content: 'Pour toute variable aléatoire discrète $X$ :\n\n$$V(X) = E(X^2) - \\bigl(E(X)\\bigr)^2 = \\left(\\sum_{i=1}^n p_i x_i^2\\right) - \\bigl(E(X)\\bigr)^2$$\n\n*(« La variance est égale à l’espérance du carré moins le carré de l’espérance. »)*'
            },
            {
              type: 'proof',
              title: 'Démonstration — Preuve de la formule de König-Huygens',
              exigible: true,
              content: 'Notons $\\mu = E(X)$ pour alléger l’écriture, et développons le carré $(x_i - \\mu)^2 = x_i^2 - 2\\mu x_i + \\mu^2$ dans la définition de la variance :\n\n$$\\begin{aligned}\nV(X) &= \\sum_{i=1}^n p_i (x_i - \\mu)^2 \\\\\n&= \\sum_{i=1}^n p_i (x_i^2 - 2\\mu x_i + \\mu^2) \\\\\n&= \\sum_{i=1}^n p_i x_i^2 - 2\\mu \\underbrace{\\sum_{i=1}^n p_i x_i}_{=\\,\\mu} + \\mu^2 \\underbrace{\\sum_{i=1}^n p_i}_{=\\,1} \\\\\n&= E(X^2) - 2\\mu^2 + \\mu^2 \\\\\n&= E(X^2) - \\mu^2 = E(X^2) - \\bigl(E(X)\\bigr)^2\n\\end{aligned}$$\n\nEn pratique, cette formule évite les décimaux à rallonge dans les écarts $(x_i - \\mu)^2$ et réduit drastiquement le risque d’erreur de calcul.'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Transformation affine aX + b, exemple résolu et simulation Python',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Effet d’une transformation affine Y = aX + b',
              badge: 'Exigible',
              content: 'Pour toute variable aléatoire $X$ et tous réels $a$ et $b$, la variable aléatoire $Y = aX + b$ vérifie :\n\n$$E(aX + b) = a\\,E(X) + b, \\qquad V(aX + b) = a^2\\,V(X), \\qquad \\sigma(aX + b) = |a|\\,\\sigma(X)$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Espérance, variance et écart-type de aX + b',
              exigible: true,
              content: '**1. Espérance** :\n$$E(aX + b) = \\sum_{i=1}^n p_i (a x_i + b) = a\\sum_{i=1}^n p_i x_i + b\\sum_{i=1}^n p_i = a\\,E(X) + b$$\n\n**2. Variance** : remarquons que la constante $b$ disparaît dans l’écart à l’espérance :\n$$(a x_i + b) - E(aX + b) = (a x_i + b) - \\bigl(a\\,E(X) + b\\bigr) = a\\bigl(x_i - E(X)\\bigr)$$\nDonc :\n$$V(aX + b) = \\sum_{i=1}^n p_i \\Bigl[a\\bigl(x_i - E(X)\\bigr)\\Bigr]^2 = a^2 \\sum_{i=1}^n p_i\\bigl(x_i - E(X)\\bigr)^2 = a^2\\,V(X)$$\n\n**3. Écart-type** : $\\sigma(aX + b) = \\sqrt{a^2 V(X)} = \\sqrt{a^2}\\,\\sqrt{V(X)} = |a|\\,\\sigma(X)$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Étude complète d’un jeu d’urne, König-Huygens et transformation affine',
              statement: 'Une urne contient $1$ boule dorée (rapporte $20$ €), $3$ boules argentées (rapportent $5$ €) et $6$ boules blanches (rapportent $0$ €). Un joueur paie une mise de $4$ € pour tirer une boule au hasard. On note $G$ son gain algébrique.\n1. Déterminer la loi de probabilité de $G$, son espérance $E(G)$, sa variance $V(G)$ et son écart-type $\\sigma(G)$.\n2. Quelle mise rendrait le jeu équitable ?\n3. Si l’on double simultanément tous les lots et la mise ($Y = 2G$), donner sans tout recalculer $E(Y)$, $V(Y)$ et $\\sigma(Y)$.',
              solution: '1. Il y a $10$ boules tirées de manière équiprobable. Les gains algébriques (lot moins mise de $4$ €) sont $16$ €, $1$ € et $-4$ € :\n\n| $g_i$ (en €) | $-4$ | $1$ | $16$ | Total |\n|---|---|---|---|---|\n| $P(G = g_i)$ | $0{,}6$ | $0{,}3$ | $0{,}1$ | $1$ |\n\n- **Espérance** :\n$$E(G) = (-4) \\times 0{,}6 + 1 \\times 0{,}3 + 16 \\times 0{,}1 = -2{,}4 + 0{,}3 + 1{,}6 = -0{,}5$$\nSur un grand nombre de parties, le joueur perd en moyenne $0{,}50$ € par partie : le jeu est défavorable au joueur.\n- **Variance par König-Huygens** :\n$$E(G^2) = (-4)^2 \\times 0{,}6 + 1^2 \\times 0{,}3 + 16^2 \\times 0{,}1 = 9{,}6 + 0{,}3 + 25{,}6 = 35{,}5$$\n$$V(G) = E(G^2) - \\bigl(E(G)\\bigr)^2 = 35{,}5 - (-0{,}5)^2 = 35{,}5 - 0{,}25 = 35{,}25$$\n- **Écart-type** : $\\sigma(G) = \\sqrt{35{,}25} \\approx 5{,}94$ €.\n\n2. Si $X$ est la somme brute reçue ($G = X - m$), on a $E(X) = E(G) + 4 = 3{,}50$ €. Le jeu est équitable ssi $E(X - m) = 0 \\iff m = E(X) = 3{,}50$ €.\n\n3. Pour $Y = 2G$ ($a = 2, b = 0$) :\n- $E(Y) = 2\\,E(G) = -1$ € ;\n- $V(Y) = 2^2\\,V(G) = 4 \\times 35{,}25 = 141$ ;\n- $\\sigma(Y) = |2|\\,\\sigma(G) = 2\\sqrt{35{,}25} \\approx 11{,}87$ €.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Trois garde-fous indispensables',
              content: '1. **Une variance ne peut JAMAIS être négative** : si votre calcul par König-Huygens donne $V(X) < 0$, vous avez certainement oublié un carré ou commis une erreur de signe !\n2. **Ne jamais oublier la valeur absolue dans $\\sigma(aX + b) = |a|\\sigma(X)$** (et le carré dans $V(aX + b) = a^2 V(X)$, jamais $a V(X)$ ni $a^2 V(X) + b$ !).\n3. Dans un jeu avec mise, vérifier si l’énoncé définit $X$ comme la *somme reçue* ou le *gain algébrique* (somme reçue $-$ mise).'
            },
            {
              type: 'code',
              lang: 'python',
              title: 'Simulation Python — Vérification empirique de E(G) et σ(G)',
              code: 'import random\nimport math\n\ndef simuler_jeu(n=100000):\n    """Simule n parties du jeu d\'urne et calcule moyenne et écart-type empiriques."""\n    somme = 0.0\n    somme_carres = 0.0\n    for _ in range(n):\n        u = random.random()\n        if u < 0.1:\n            g = 16\n        elif u < 0.4:\n            g = 1\n        else:\n            g = -4\n        somme += g\n        somme_carres += g * g\n    moy = somme / n\n    var = somme_carres / n - moy * moy\n    return round(moy, 3), round(math.sqrt(var), 3)\n\nprint(simuler_jeu())  # Proche de (-0.5, 5.937)',
              explanation: 'La formule de König-Huygens permet également un calcul en une seule passe mémoire de la variance empirique (ici `somme_carres / n - moy * moy`).'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa)',
              content: 'En Terminale Spécialité, vous franchirez une étape décisive avec les **sommes de variables aléatoires** :\n- **Linéarité universelle de l’espérance** : $E(X + Y) = E(X) + E(Y)$ **toujours**, même si $X$ et $Y$ ne sont pas indépendantes !\n- **Additivité de la variance** : $V(X + Y) = V(X) + V(Y)$ **uniquement si $X$ et $Y$ sont indépendantes**.\n- **Inégalité de Bienaymé-Tchebychev** : pour tout $\\delta > 0$, $P\\bigl(|X - E(X)| \\ge \\delta\\bigr) \\le \\dfrac{V(X)}{\\delta^2}$, qui démontre rigoureusement la loi faible des grands nombres !'
            }
          ]
        }
      ],
      summary: [
        'Loi de probabilité de $X$ : tableau des valeurs $x_i$ et probabilités $p_i = P(X = x_i)$, toujours vérifier $\\sum p_i = 1$.',
        'Espérance : $E(X) = \\sum p_i x_i$ (jeu équitable $\\iff E(G) = 0$ pour le gain algébrique).',
        'Variance par König-Huygens (exigible) : $V(X) = E(X^2) - (E(X))^2 \\ge 0$ ; écart-type $\\sigma(X) = \\sqrt{V(X)}$.',
        'Transformation affine $Y = aX + b$ : $E(Y) = aE(X) + b$, $V(Y) = a^2 V(X)$, $\\sigma(Y) = |a|\\sigma(X)$.'
      ]
    }
  );
})();
