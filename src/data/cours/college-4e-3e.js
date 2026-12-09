(function () {
  window.THEOREME_DATA = window.THEOREME_DATA || {
    levels: [],
    courses: [],
    exercises: [],
    brevet: [],
    bac: [],
    methods: { methodSheets: [], formulas: [] }
  };
  window.THEOREME_DATA.courses = window.THEOREME_DATA.courses || [];

  window.THEOREME_DATA.courses.push(
    /* =====================================================================
       CLASSE DE QUATRIÈME (4e-1 à 4e-6)
       ===================================================================== */
    {
      id: '4e-1',
      level: '4e',
      number: 1,
      title: 'Nombres relatifs (produit, quotient) et opérations complètes sur les fractions',
      subtitle: 'Règle des signes, produit, inverse et division de nombres rationnels',
      duration: '3h d’étude',
      prerequisites: [
        'Addition et soustraction des nombres relatifs (5e-1)',
        'Addition, soustraction et simplification des fractions (5e-3)'
      ],
      objectives: [
        'Déterminer sans hésitation le signe d’un produit ou d’un quotient de plusieurs nombres relatifs',
        'Multiplier des fractions en simplifiant systématiquement avant d’effectuer les produits',
        'Distinguer l’opposé et l’inverse d’un nombre non nul, et diviser par une fraction',
        'Mener à bien un enchaînement complet d’opérations sur des fractions relatives'
      ],
      agregIntro:
        'Avec ce chapitre s’achève la construction des quatre opérations sur l’ensemble des nombres rationnels $\\mathbb{Q}$. Maîtriser la règle des signes et le réflexe « simplifier avant de multiplier » constitue la différence entre un calcul laborieux propice aux erreurs et une résolution fluide, élégante et sûre.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Multiplication et division de nombres relatifs',
          blocks: [
            {
              type: 'theorem',
              title: 'Propriété — Règle des signes pour un produit ou un quotient',
              badge: 'Exigible',
              content:
                'Pour multiplier (ou diviser, avec diviseur non nul) deux nombres relatifs :\n- On applique la **règle des signes** :\n  - même signe $\\implies$ résultat **positif** ($+ \\times + = +$ et $- \\times - = +$) ;\n  - signes contraires $\\implies$ résultat **négatif** ($+ \\times - = -$ et $- \\times + = -$).\n- On multiplie (ou divise) leurs **distances à zéro**.\n\n**Généralisation** : Un produit de plusieurs facteurs non nuls est **positif** si le nombre de facteurs négatifs est **pair**, et **négatif** si le nombre de facteurs négatifs est **impair**.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Pourquoi $(-1) \\times (-1) = +1$ ?',
              exigible: false,
              content:
                'C’est la conservation de la **distributivité** qui impose cette règle ! Calculons de deux façons le nombre $A = (-1) \\times \\big(1 + (-1)\\big)$ :\n- D’une part, $1 + (-1) = 0$, donc $A = (-1) \\times 0 = 0$.\n- D’autre part, par distributivité, $A = (-1) \\times 1 + (-1) \\times (-1) = -1 + (-1) \\times (-1)$.\nOn a donc $-1 + (-1) \\times (-1) = 0$. L’unique nombre qui ajouté à $-1$ donne $0$ est son opposé $+1$. D’où :\n$$(-1) \\times (-1) = +1$$'
            },
            {
              type: 'property',
              title: 'Propriété — Place du signe moins dans une écriture fractionnaire',
              content:
                'Pour tous nombres $a$ et $b$ avec $b \\neq 0$ :\n$$\\frac{-a}{b} = \\frac{a}{-b} = -\\frac{a}{b} \\qquad \\text{et} \\qquad \\frac{-a}{-b} = \\frac{a}{b}$$\nPar convention de présentation, on ne laisse **jamais** un signe $-$ au dénominateur.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Multiplication et inverse d’une fraction',
          blocks: [
            {
              type: 'theorem',
              title: 'Propriété — Multiplication de deux fractions',
              badge: 'Exigible',
              content:
                'Pour tous nombres $a, b, c, d$ avec $b \\neq 0$ et $d \\neq 0$ :\n$$\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}$$\nContrairement à l’addition, il est **inutile** de mettre les fractions au même dénominateur pour les multiplier.'
            },
            {
              type: 'method',
              title: 'Méthode — Le réflexe d’or : simplifier AVANT de multiplier',
              steps: [
                'Déterminer d’abord le **signe global** du produit et le placer devant la fraction.',
                'Décomposer numérateurs et dénominateurs en produits pour faire apparaître les **facteurs communs** (y compris en diagonale !).',
                'Simplifier tous les facteurs communs, puis seulement effectuer les petites multiplications restantes.'
              ]
            },
            {
              type: 'definition',
              title: 'Définition — Inverse d’un nombre non nul',
              content:
                'Deux nombres non nuls sont **inverses** l’un de l’autre lorsque leur **produit vaut $1$**.\n- L’inverse d’un nombre $a \\neq 0$ est $\\dfrac{1}{a}$ (car $a \\times \\dfrac{1}{a} = 1$).\n- L’inverse d’une fraction $\\dfrac{a}{b}$ ($a \\neq 0, b \\neq 0$) est $\\dfrac{b}{a}$ (car $\\dfrac{a}{b} \\times \\dfrac{b}{a} = 1$).\n- Le nombre $0$ n’a **pas d’inverse** (aucun nombre multiplié par $0$ ne vaut $1$).'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Confondre opposé et inverse',
              content:
                '- L’**opposé** de $-\\dfrac{3}{4}$ est $+\\dfrac{3}{4}$ (leur **somme** vaut $0$ : on change le signe).\n- L’**inverse** de $-\\dfrac{3}{4}$ est $-\\dfrac{4}{3}$ (leur **produit** vaut $1$ : on inverse numérateur et dénominateur en **gardant le signe** !).'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Division de fractions et enchaînements opératoires',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Diviser par un nombre non nul',
              badge: 'Exigible',
              content:
                '**Diviser par un nombre non nul revient à multiplier par son inverse.** En particulier, pour $b \\neq 0$, $c \\neq 0$ et $d \\neq 0$ :\n$$\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c} = \\frac{a \\times d}{b \\times c}$$'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Enchaînement complet de fractions relatives (niveau Brevet)',
              statement:
                'Calculer et donner le résultat sous forme de fraction irréductible :\n$$A = \\frac{5}{6} - \\frac{7}{6} \\times \\frac{9}{14} \\qquad \\text{et} \\qquad B = \\left(\\frac{1}{3} - \\frac{3}{4}\\right) \\div \\left(-\\frac{5}{6}\\right)$$',
              solution:
                '- **Calcul de $A$** : la multiplication est prioritaire sur la soustraction ! On simplifie avant de multiplier :\n$$\\begin{aligned} A &= \\frac{5}{6} - \\frac{7 \\times 3 \\times 3}{2 \\times 3 \\times 2 \\times 7} \\\\ &= \\frac{5}{6} - \\frac{3}{4} \\\\ &= \\frac{10}{12} - \\frac{9}{12} = \\frac{1}{12} \\end{aligned}$$\n\n- **Calcul de $B$** : on commence par la parenthèse (dénominateur commun $12$), puis on multiplie par l’inverse de $-\\dfrac{5}{6}$ :\n$$\\begin{aligned} B &= \\left(\\frac{4}{12} - \\frac{9}{12}\\right) \\div \\left(-\\frac{5}{6}\\right) \\\\ &= \\left(-\\frac{5}{12}\\right) \\times \\left(-\\frac{6}{5}\\right) \\\\ &= +\\frac{5 \\times 6}{2 \\times 6 \\times 5} = \\frac{1}{2} \\end{aligned}$$'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — La structure de corps de $\\mathbb{Q}$',
              content:
                'Observez la profonde symétrie entre les deux opérations inverses :\n- Soustraire $b$ = ajouter l’**opposé** $(-b)$ ;\n- Diviser par $b \\neq 0$ = multiplier par l’**inverse** $\\dfrac{1}{b}$.\nGrâce à ces deux propriétés, l’ensemble $\\mathbb{Q}$ des nombres rationnels est ce que les algébristes appellent un **corps commutatif**, structure fondamentale étudiée en classes préparatoires.'
            }
          ]
        }
      ],
      summary: [
        'Règle des signes : nombre **pair** de facteurs négatifs $\\implies +$ ; nombre **impair** $\\implies -$.',
        'Produit de fractions : $\\dfrac{a}{b} \\times \\dfrac{c}{d} = \\dfrac{ac}{bd}$ — toujours simplifier **avant** de multiplier.',
        'Opposé de $a$ : $-a$ (somme $= 0$). Inverse de $a \\neq 0$ : $\\dfrac{1}{a}$ (produit $= 1$, même signe).',
        'Division : $\\dfrac{a}{b} \\div \\dfrac{c}{d} = \\dfrac{a}{b} \\times \\dfrac{d}{c}$ ($b, c, d \\neq 0$).',
        'Priorités toujours strictement respectées : parenthèses $\\to$ produits/quotients $\\to$ sommes/différences.'
      ]
    },

    {
      id: '4e-2',
      level: '4e',
      number: 2,
      title: 'Puissances d’exposant entier relatif et notation scientifique',
      subtitle: 'Définitions, lois des exposants, puissances de 10, préfixes et ordres de grandeur',
      duration: '3h d’étude',
      prerequisites: [
        'Multiplication de nombres relatifs et inverse (4e-1)',
        'Système décimal et multiplication par $10, 100, 1\\,000$'
      ],
      objectives: [
        'Calculer des puissances d’exposant entier positif, nul ou négatif sans erreur de signe',
        'Appliquer avec aisance les règles opératoires sur les puissances de $10$ et les puissances d’une même base',
        'Écrire tout nombre positif en notation scientifique et déterminer son ordre de grandeur',
        'Convertir les préfixes scientifiques du nanomètre ($10^{-9}$) au gigamètre ($10^9$)'
      ],
      agregIntro:
        'Des dimensions d’un atome ($10^{-10}\\text{ m}$) à la distance Terre-Soleil ($1{,}5 \\times 10^{11}\\text{ m}$), les puissances et la notation scientifique sont le langage universel des sciences. Au Brevet, une question de calcul avec puissances de $10$ tombe presque chaque année : c’est une source de points assurés dès lors que les règles de parenthèses et d’exposants sont parfaitement verrouillées.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Puissances d’exposant entier relatif',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Puissances d’exposant positif, nul ou négatif',
              content:
                'Soit $a$ un nombre quelconque et $n$ un entier naturel ($n \\ge 1$) :\n- **Exposant positif** : $a^n = \\underbrace{a \\times a \\times \\dots \\times a}_{n \\text{ facteurs}}$ (et $a^1 = a$).\n- **Exposant nul** (pour **$a \\neq 0$**) : **$a^0 = 1$**.\n- **Exposant négatif** (pour **$a \\neq 0$**) : $a^{-n}$ désigne l’**inverse** de $a^n$ :\n$$a^{-n} = \\frac{1}{a^n}$$\nEn particulier, pour les **puissances de $10$** : $10^n = 1\\underbrace{0\\dots 0}_{n \\text{ zéros}}$ et $10^{-n} = \\dfrac{1}{10^n} = 0{,}\\underbrace{0\\dots 01}_{n \\text{ chiffres}}$.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Deux confusions fatales sur les signes !',
              content:
                '1. **Exposant négatif $\\neq$ nombre négatif** : $2^{-3} = \\dfrac{1}{2^3} = \\dfrac{1}{8} = 0{,}125 > 0$ ! Un exposant négatif signifie « **inverse** », jamais « négatif ».\n2. **Parenthèses indispensables** : l’exposant ne porte que sur ce qui le précède immédiatement !\n$$(-3)^2 = (-3) \\times (-3) = +9 \\qquad \\text{MAIS} \\qquad -3^2 = -(3 \\times 3) = -9$$'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Règles de calcul sur les puissances',
          blocks: [
            {
              type: 'theorem',
              title: 'Propriétés — Lois fondamentales des exposants',
              badge: 'Exigible',
              content:
                'Pour tous nombres non nuls $a, b$ et tous entiers relatifs $m, n \\in \\mathbb{Z}$ :\n$$a^m \\times a^n = a^{m+n} \\qquad ; \\qquad \\frac{a^m}{a^n} = a^{m-n} \\qquad ; \\qquad \\left(a^m\\right)^n = a^{m \\times n}$$\n$$\\left(a \\times b\\right)^n = a^n \\times b^n \\qquad ; \\qquad \\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{b^n}$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Cohérence des conventions $a^0 = 1$ et $a^{-n} = \\dfrac{1}{a^n}$',
              exigible: false,
              content:
                'Pour $m, n \\ge 1$, le produit $a^m \\times a^n$ rassemble $m$ facteurs $a$ suivis de $n$ facteurs $a$, soit $m+n$ facteurs $a$ : $a^m \\times a^n = a^{m+n}$.\nSi l’on veut que cette règle reste valable pour $m = 0$ et pour les exposants négatifs (avec $a \\neq 0$) :\n- $a^0 \\times a^n = a^{0+n} = a^n \\implies a^0 = 1$ ;\n- $a^{-n} \\times a^n = a^{-n+n} = a^0 = 1 \\implies a^{-n} = \\dfrac{1}{a^n}$.\nLes conventions sur l’exposant nul et négatif ne sont donc pas arbitraires : ce sont les **seules** qui prolongent harmonieusement la loi $a^m \\times a^n = a^{m+n}$ à tout $\\mathbb{Z}$ !'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Pas de formule pour la somme de puissances !',
              content:
                'Les lois ci-dessus concernent uniquement les **produits** et **quotients**, JAMAIS les sommes ! Ainsi $10^2 + 10^3 = 100 + 1\\,000 = 1\\,100$, ce qui n’a rien à voir avec $10^5 = 100\\,000$ !'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Notation scientifique et préfixes usuels',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Écriture (ou notation) scientifique',
              content:
                'L’**écriture scientifique** d’un nombre décimal strictement positif est son unique écriture sous la forme :\n$$a \\times 10^n$$\noù **$a$ est un nombre décimal vérifiant $1 \\le a < 10$** (un seul chiffre non nul avant la virgule) et **$n$ est un entier relatif** ($n \\in \\mathbb{Z}$).\n\n**Préfixes clés à connaître** : giga ($\\text{G} = 10^9$), méga ($\\text{M} = 10^6$), kilo ($\\text{k} = 10^3$), milli ($\\text{m} = 10^{-3}$), micro ($\\mu = 10^{-6}$), nano ($\\text{n} = 10^{-9}$).'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Calcul complet en notation scientifique (type Brevet)',
              statement:
                'Calculer $C = \\dfrac{3{,}6 \\times 10^{-4} \\times 2{,}5 \\times (10^3)^2}{1{,}5 \\times 10^{-5}}$ et donner le résultat en écriture scientifique.',
              solution:
                'On regroupe d’un côté les nombres décimaux et de l’autre les puissances de $10$ :\n$$\\begin{aligned} C &= \\frac{3{,}6 \\times 2{,}5}{1{,}5} \\times \\frac{10^{-4} \\times 10^{3 \\times 2}}{10^{-5}} \\\\ &= \\frac{9}{1{,}5} \\times \\frac{10^{-4} \\times 10^6}{10^{-5}} \\\\ &= 6 \\times \\frac{10^{-4 + 6}}{10^{-5}} \\\\ &= 6 \\times \\frac{10^2}{10^{-5}} \\\\ &= 6 \\times 10^{2 - (-5)} = 6 \\times 10^7 \\end{aligned}$$\nComme $1 \\le 6 < 10$, l’écriture scientifique de $C$ est **$6 \\times 10^7$**.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — Vérification éclair et passerelle Lycée',
              content:
                'Dans $\\dfrac{10^2}{10^{-5}}$, n’oubliez jamais le double signe moins : $2 - (-5) = 2 + 5 = 7$ (monter une puissance $10^{-5}$ du dénominateur vers le numérateur inverse simplement le signe de son exposant : $\\dfrac{1}{10^{-5}} = 10^{+5}$). Au lycée, ces règles d’exposants préparent directement les propriétés de la fonction exponentielle $e^{x+y} = e^x e^y$ et du logarithme.'
            }
          ]
        }
      ],
      summary: [
        'Pour $a \\neq 0$ : $a^0 = 1$ et $a^{-n} = \\dfrac{1}{a^n}$ (un exposant négatif ne rend pas le nombre négatif !).',
        'Parenthèses : $(-3)^2 = 9$ mais $-3^2 = -9$.',
        'Lois : $a^m \\times a^n = a^{m+n}$, $\\dfrac{a^m}{a^n} = a^{m-n}$, $(a^m)^n = a^{mn}$, $(ab)^n = a^n b^n$.',
        'Notation scientifique : $a \\times 10^n$ avec **$1 \\le a < 10$** et $n \\in \\mathbb{Z}$.'
      ]
    },

    {
      id: '4e-3',
      level: '4e',
      number: 3,
      title: 'Calcul littéral : simple et double distributivité, factorisation et équations du 1er degré',
      subtitle: 'Développement complet, factorisation, résolution algébrique et mise en équation de problèmes',
      duration: '3h30 d’étude',
      prerequisites: [
        'Simple distributivité et conventions littérales (5e-2)',
        'Opérations sur les nombres relatifs (4e-1)'
      ],
      objectives: [
        'Supprimer des parenthèses précédées d’un signe $+$ ou $-$ et développer par simple et double distributivité',
        'Factoriser une expression algébrique en identifiant un facteur commun',
        'Résoudre rigoureusement toute équation du premier degré à une inconnue',
        'Mettre un problème concret en équation en quatre étapes structurées'
      ],
      agregIntro:
        'La double distributivité et la résolution d’équations du premier degré forment le cœur technique de l’algèbre du collège. C’est en 4e que l’on acquiert la précision chirurgicale dans le maniement des signes et des parenthèses — sans laquelle aucune réussite n’est possible en 3e (identités remarquables, fonctions) ni au Lycée.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Suppression de parenthèses et double distributivité',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Signe devant une parenthèse',
              content:
                '- Précédée d’un signe **$+$**, une parenthèse se supprime sans rien changer : $a + (b - c) = a + b - c$.\n- Précédée d’un signe **$-$**, une parenthèse se supprime en **prenant l’opposé de chaque terme** à l’intérieur (cela revient à distribuer $-1$) :\n$$a - (b - c + d) = a - b + c - d$$'
            },
            {
              type: 'theorem',
              title: 'Théorème — Double distributivité',
              badge: 'Exigible',
              content:
                'Pour tous nombres relatifs $a, b, c, d$ :\n$$(a + b)(c + d) = ac + ad + bc + bd$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Preuve par la simple distributivité',
              exigible: false,
              content:
                'Posons $K = a + b$. Par simple distributivité de $K$ sur $(c + d)$, puis de $c$ et $d$ sur $(a + b)$ :\n$$\\begin{aligned} (a + b)(c + d) &= K(c + d) = Kc + Kd \\\\ &= (a + b)c + (a + b)d \\\\ &= ac + bc + ad + bd = ac + ad + bc + bd \\end{aligned}$$'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Développer et réduire avec piège de signe',
              statement:
                'Développer, réduire et ordonner $E = (2x - 3)(x + 5) - (x - 4)(3x - 1)$.',
              solution:
                'Astuce de rigueur : conserver un **crochet** autour du second développement tant que le signe $-$ devant le produit n’a pas été distribué !\n$$\\begin{aligned} E &= (2x^2 + 10x - 3x - 15) - \\big[3x^2 - x - 12x + 4\\big] \\\\ &= (2x^2 + 7x - 15) - \\big[3x^2 - 13x + 4\\big] \\\\ &= 2x^2 + 7x - 15 - 3x^2 + 13x - 4 \\\\ &= -x^2 + 20x - 19 \\end{aligned}$$\n*Garde-fou rapide pour $x = 1$* : dans l’énoncé, $(-1)(6) - (-3)(2) = -6 - (-6) = 0$ ; dans la forme réduite, $-1^2 + 20 - 19 = 0$. Cohérent !'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Factorisation et preuve sur les programmes de calcul',
          blocks: [
            {
              type: 'method',
              title: 'Méthode — Factoriser par un facteur commun',
              steps: [
                'Repérer le plus grand facteur commun (nombre, lettre $x$, ou expression entre parenthèses) présent dans **chaque terme** de la somme.',
                'Réécrire chaque terme sous forme d’un produit mettant en évidence ce facteur commun (en faisant apparaître « $\\times 1$ » si un terme est égal au facteur commun lui-même !).',
                'Placer le facteur commun devant une parenthèse (ou un crochet) contenant tout le reste, puis réduire l’intérieur.'
              ]
            },
            {
              type: 'example',
              title: 'Exemple résolu — Factorisations variées',
              statement:
                'Factoriser au maximum $F = 12x^2 - 8x$ et $G = (2x + 1)(x - 5) + (2x + 1)$.',
              solution:
                '- Pour $F$, le plus grand facteur commun à $12x^2 = 4x \\times 3x$ et $8x = 4x \\times 2$ est $4x$ :\n$$F = 4x(3x - 2)$$\n- Pour $G$, on fait apparaître $(2x + 1) = (2x + 1) \\times 1$ :\n$$G = (2x + 1)(x - 5) + (2x + 1) \\times 1 = (2x + 1)(x - 5 + 1) = (2x + 1)(x - 4)$$'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Équations du premier degré et mise en équation',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Équation et solution',
              content:
                'Une **équation** est une égalité contenant au moins une **inconnue** (souvent notée $x$). **Résoudre** une équation consiste à trouver **toutes** les valeurs de $x$ pour lesquelles l’égalité est vraie : ce sont les **solutions** de l’équation.'
            },
            {
              type: 'theorem',
              title: 'Propriétés — Opérations conservant les solutions d’une équation',
              badge: 'Exigible',
              content:
                'On ne change pas les solutions d’une équation lorsque :\n1. On **ajoute** (ou on **soustrait**) un **même nombre** aux deux membres de l’égalité ;\n2. On **multiplie** (ou on **divise**) les deux membres par un **même nombre non nul**.'
            },
            {
              type: 'method',
              title: 'Méthode — Résoudre un problème par mise en équation (4 étapes obligatoires)',
              steps: [
                '**Choix de l’inconnue** : définir précisément ce que désigne $x$ (avec son unité si nécessaire).',
                '**Mise en équation** : traduire fidèlement les données de l’énoncé en une équation.',
                '**Résolution** : isoler les termes en $x$ dans un membre et les constantes dans l’autre, puis diviser par le coefficient de $x$.',
                '**Vérification et phrase de conclusion** : vérifier dans l’énoncé initial et répondre en français.'
              ]
            },
            {
              type: 'example',
              title: 'Exemple résolu — Équation du 1er degré avec fractions et problème',
              statement:
                '1. Résoudre l’équation $5(x - 2) = 2x + 7$.\n2. Un père a $42$ ans et sa fille a $12$ ans. Dans combien d’années l’âge du père sera-t-il exactement le double de celui de sa fille ?',
              solution:
                '1. On développe d’abord le membre de gauche :\n$$\\begin{aligned} 5x - 10 &= 2x + 7 \\\\ 5x - 2x &= 7 + 10 \\\\ 3x &= 17 \\\\ x &= \\frac{17}{3} \\end{aligned}$$\nL’unique solution est la valeur exacte $x = \\dfrac{17}{3}$.\n\n2. **Choix de l’inconnue** : soit $x$ le nombre d’années cherché.\nDans $x$ années, le père aura $42 + x$ ans et sa fille aura $12 + x$ ans.\n**Mise en équation** : $42 + x = 2(12 + x)$.\n**Résolution** :\n$$\\begin{aligned} 42 + x &= 24 + 2x \\\\ 42 - 24 &= 2x - x \\\\ 18 &= x \\end{aligned}$$\n**Vérification & conclusion** : dans $18$ ans, le père aura $42 + 18 = 60$ ans et la fille aura $12 + 18 = 30$ ans ; on a bien $60 = 2 \\times 30$. L’âge du père sera le double de celui de sa fille dans **$18$ ans**.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Passer d’une addition à une division',
              content:
                'Ne jamais confondre $x + 3 = 17$ (où l’on soustrait $3$ : $x = 14$) et $3x = 17$ (où l’on **divise** par $3$ : $x = \\dfrac{17}{3}$, et surtout pas $17 - 3$ !). Par ailleurs, conservez toujours la fraction exacte $\\dfrac{17}{3}$ et n’écrivez jamais $x = 5{,}67$.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — Le test numérique instantané',
              content:
                'Après tout développement ou toute factorisation, remplacez $x$ par $1$ (ou par $2$) mentalement dans l’expression de départ et dans votre réponse : si les deux valeurs diffèrent, il y a **à coup sûr** une faute de calcul ! Ce garde-fou de $5$ secondes sauve des points au Brevet comme aux concours.'
            }
          ]
        }
      ],
      summary: [
        'Signe $-$ devant une parenthèse : on inverse le signe de **chaque** terme intérieur.',
        'Double distributivité : $(a+b)(c+d) = ac + ad + bc + bd$.',
        'Toujours placer un crochet après un signe $-$ devant un produit avant de développer.',
        'Équation du 1er degré : isoler $x$ en ajoutant/soustrayant un même nombre, puis en divisant par le coefficient non nul de $x$.',
        'Problème en 4 étapes : choix de l’inconnue $\\to$ équation $\\to$ résolution $\\to$ vérification & phrase réponse.'
      ]
    },

    {
      id: '4e-4',
      level: '4e',
      number: 4,
      title: 'Théorème de Pythagore, réciproque et contraposée',
      subtitle: 'Racine carrée, preuve par les aires, calculs de longueurs et démonstration de perpendicularité',
      duration: '4h d’étude',
      prerequisites: [
        'Triangle rectangle, hypoténuse et aire d’un carré / triangle rectangle (6e)',
        'Double distributivité (4e-3) pour la preuve algébrique par les aires'
      ],
      objectives: [
        'Manipuler la racine carrée d’un nombre positif et connaître les carrés parfaits usuels',
        'Calculer l’hypoténuse ou un côté de l’angle droit avec la rédaction modèle attendue au Brevet',
        'Démontrer qu’un triangle est rectangle (réciproque) ou non rectangle (contraposée) sans faute logique',
        'Comprendre et restituer la démonstration géométrique par les aires du théorème de Pythagore'
      ],
      agregIntro:
        'Le théorème de Pythagore est sans doute le théorème le plus célèbre et le plus utilisé des mathématiques — du Brevet des Collèges jusqu’aux espaces de Hilbert à l’université ! Sa maîtrise exige une séparation logique irréprochable entre le **théorème direct** (pour calculer une longueur), sa **réciproque** (pour prouver qu’un triangle est rectangle) et sa **contraposée** (pour prouver qu’il ne l’est pas).',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Racine carrée et théorème direct de Pythagore',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Racine carrée d’un nombre positif',
              content:
                'Soit $a$ un nombre **positif** ($a \\ge 0$). La **racine carrée** de $a$, notée $\\sqrt{a}$, est l’unique nombre **positif** dont le carré vaut $a$ :\n$$\\sqrt{a} \\ge 0 \\qquad \\text{et} \\qquad \\left(\\sqrt{a}\\right)^2 = a$$\n**Carrés parfaits à connaître par cœur** : $1^2=1$, $2^2=4$, $3^2=9$, $4^2=16$, $5^2=25$, $6^2=36$, $7^2=49$, $8^2=64$, $9^2=81$, $10^2=100$, $11^2=121$, $12^2=144$, $13^2=169$, $14^2=196$, $15^2=225$.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Théorème de Pythagore (sens direct)',
              badge: 'Exigible',
              content:
                'Si un triangle $ABC$ est **rectangle en $A$**, alors le carré de la longueur de son hypoténuse $[BC]$ est égal à la somme des carrés des longueurs des deux côtés de l’angle droit :\n$$BC^2 = AB^2 + AC^2$$'
            },
            {
              type: 'svg',
              title: 'Figure — Triangle rectangle et démonstration par les aires',
              caption: 'À gauche : triangle $ABC$ rectangle en $A$ ($c^2 = a^2 + b^2$). À droite : quatre exemplaires de ce triangle pavent un grand carré de côté $a + b$ autour d’un carré central de côté $c$.',
              svg: '<svg viewBox="0 0 460 225" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;">' +
                '<!-- PARTIE GAUCHE : Triangle rectangle ABC -->' +
                '<polygon points="40,175 180,175 40,55" fill="#EFF6FF" stroke="#1E3A8A" stroke-width="2.4"/>' +
                '<!-- Angle droit en A -->' +
                '<polyline points="40,160 55,160 55,175" fill="none" stroke="#1E3A8A" stroke-width="1.8"/>' +
                '<circle cx="40" cy="175" r="3.8" fill="#0F172A"/>' +
                '<circle cx="180" cy="175" r="3.8" fill="#0F172A"/>' +
                '<circle cx="40" cy="55" r="3.8" fill="#0F172A"/>' +
                '<text x="24" y="188" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#0F172A">A</text>' +
                '<text x="184" y="188" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#0F172A">B</text>' +
                '<text x="24" y="52" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#0F172A">C</text>' +
                '<text x="103" y="194" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="#1E3A8A">a</text>' +
                '<text x="22" y="120" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="#1E3A8A">b</text>' +
                '<text x="116" y="106" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#0F766E">c (hypoténuse)</text>' +
                '<text x="48" y="213" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#0F172A">c² = a² + b²</text>' +
                '<!-- PARTIE DROITE : Preuve par aires (carré de côté a+b = 150, a=95, b=55) -->' +
                '<!-- Origine (265, 30), taille 150x150 -->' +
                '<rect x="265" y="30" width="150" height="150" fill="#F8FAFC" stroke="#0F172A" stroke-width="2.2"/>' +
                '<!-- 4 triangles rectangles bleus -->' +
                '<polygon points="265,30 360,30 265,85" fill="#DBEAFE" stroke="#1E3A8A" stroke-width="1.6"/>' +
                '<polygon points="360,30 415,30 415,125" fill="#DBEAFE" stroke="#1E3A8A" stroke-width="1.6"/>' +
                '<polygon points="415,125 415,180 320,180" fill="#DBEAFE" stroke="#1E3A8A" stroke-width="1.6"/>' +
                '<polygon points="320,180 265,180 265,85" fill="#DBEAFE" stroke="#1E3A8A" stroke-width="1.6"/>' +
                '<!-- Carré central c² -->' +
                '<polygon points="360,30 415,125 320,180 265,85" fill="rgba(15,118,110,0.16)" stroke="#0F766E" stroke-width="2.2"/>' +
                '<!-- Labels preuve par aires -->' +
                '<text x="331" y="110" font-family="system-ui, sans-serif" font-size="16" font-weight="700" fill="#0F766E">c²</text>' +
                '<text x="307" y="23" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#1E3A8A">a</text>' +
                '<text x="384" y="23" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#B45309">b</text>' +
                '<text x="252" y="61" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#B45309">b</text>' +
                '<text x="252" y="138" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#1E3A8A">a</text>' +
                '<text x="421" y="82" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#1E3A8A">a</text>' +
                '<text x="421" y="158" font-family="system-ui, sans-serif" font-size="12" font-weight="600" fill="#B45309">b</text>' +
                '<text x="258" y="213" font-family="system-ui, sans-serif" font-size="12" fill="#475569">(a + b)² = c² + 4 × (ab / 2)</text>' +
                '</svg>'
            },
            {
              type: 'proof',
              title: 'Démonstration exigible — Preuve du théorème de Pythagore par les aires',
              exigible: true,
              content:
                'Soit un triangle rectangle de côtés de l’angle droit $a$ et $b$ et d’hypoténuse $c$. Disposons **quatre triangles identiques** à l’intérieur d’un grand carré de côté $a + b$ comme sur la figure ci-dessus.\n\n1. **Nature du quadrilatère central** : ses quatre côtés mesurent $c$. De plus, en chaque sommet du quadrilatère central, les deux angles aigus du triangle rectangle sont complémentaires (somme $90^\\circ$), donc l’angle intérieur du quadrilatère central vaut $180^\\circ - 90^\\circ = 90^\\circ$. C’est donc un **carré de côté $c$**, d’aire $c^2$.\n\n2. **Double calcul de l’aire du grand carré** :\n- D’une part, le grand carré de côté $a + b$ a pour aire :\n$$\\mathcal{A} = (a + b)^2 = (a + b)(a + b) = a^2 + 2ab + b^2$$\n- D’autre part, il est formé du carré central d’aire $c^2$ et des $4$ triangles rectangles d’aire individuelle $\\dfrac{ab}{2}$ :\n$$\\mathcal{A} = c^2 + 4 \\times \\frac{ab}{2} = c^2 + 2ab$$\n\n3. En égalant ces deux expressions et en soustrayant $2ab$ aux deux membres, on obtient :\n$$a^2 + 2ab + b^2 = c^2 + 2ab \\implies a^2 + b^2 = c^2$$'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Rédaction modèle Brevet (hypoténuse et côté de l’angle droit)',
              statement:
                '1. Soit $ABC$ rectangle en $A$ tel que $AB = 6\\text{ cm}$ et $AC = 8\\text{ cm}$. Calculer $BC$.\n2. Soit $EFG$ rectangle en $E$ tel que $FG = 10\\text{ cm}$ et $EF = 7\\text{ cm}$. Calculer la valeur exacte de $EG$, puis son arrondi au dixième.',
              solution:
                '1. **Calcul de l’hypoténuse $BC$** :\nDans le triangle $ABC$ **rectangle en $A$**, l’hypoténuse est $[BC]$.\nD’après le **théorème de Pythagore**, on a :\n$$\\begin{aligned} BC^2 &= AB^2 + AC^2 \\\\ BC^2 &= 6^2 + 8^2 = 36 + 64 = 100 \\end{aligned}$$\nComme une longueur est positive, $BC = \\sqrt{100} = 10\\text{ cm}$.\n\n2. **Calcul d’un côté de l’angle droit $EG$** :\nDans le triangle $EFG$ **rectangle en $E$**, l’hypoténuse est $[FG]$.\nD’après le **théorème de Pythagore**, on a :\n$$\\begin{aligned} FG^2 &= EF^2 + EG^2 \\\\ 10^2 &= 7^2 + EG^2 \\\\ 100 &= 49 + EG^2 \\\\ EG^2 &= 100 - 49 = 51 \\end{aligned}$$\nComme $EG > 0$, la valeur exacte est $EG = \\sqrt{51}\\text{ cm}$, soit **$EG \\approx 7{,}1\\text{ cm}$** (arrondi au dixième).'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Réciproque et contraposée du théorème de Pythagore',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorèmes — Réciproque et contraposée du théorème de Pythagore',
              badge: 'Clé Brevet',
              content:
                'Dans un triangle $ABC$ dont $[BC]$ est le **plus grand côté** :\n- **Réciproque** : Si **$BC^2 = AB^2 + AC^2$**, alors le triangle $ABC$ est **rectangle en $A$**.\n- **Contraposée** : Si **$BC^2 \\neq AB^2 + AC^2$**, alors le triangle $ABC$ n’est **pas rectangle**.'
            },
            {
              type: 'method',
              title: 'Méthode — Rédaction modèle Brevet (exigée par tous les jurys !)',
              steps: [
                'Identifier le **plus grand côté** du triangle (seul candidat possible à l’hypoténuse).',
                'Calculer **d’une part** le carré de ce plus grand côté (en valeur exacte).',
                'Calculer **d’autre part** la somme des carrés des deux autres côtés (en valeur exacte).',
                '**Comparer** les deux résultats :\n  - s’ils sont **égaux**, conclure que le triangle est rectangle (préciser en quel sommet !) d’après la **réciproque du théorème de Pythagore** ;\n  - s’ils sont **différents**, conclure que le triangle n’est pas rectangle d’après la **contraposée** (ou conséquence) **du théorème de Pythagore**.'
              ],
              content:
                'Ne JAMAIS écrire « $BC^2 = AB^2 + AC^2$ » avant d’avoir effectué les deux calculs séparément : c’est exactement ce qu’on cherche à vérifier !'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Application de la réciproque et de la contraposée',
              statement:
                '1. Le triangle $RST$ tel que $RS = 5\\text{ cm}$, $ST = 12\\text{ cm}$ et $RT = 13\\text{ cm}$ est-il rectangle ?\n2. Le triangle $IJK$ tel que $IJ = 6\\text{ cm}$, $JK = 7\\text{ cm}$ et $IK = 9\\text{ cm}$ est-il rectangle ?',
              solution:
                '1. Dans le triangle $RST$, le plus grand côté est $[RT]$.\n- **D’une part** : $RT^2 = 13^2 = 169$.\n- **D’autre part** : $RS^2 + ST^2 = 5^2 + 12^2 = 25 + 144 = 169$.\nOn constate que $RT^2 = RS^2 + ST^2$.\nD’après la **réciproque du théorème de Pythagore**, le triangle $RST$ est **rectangle en $S$**.\n\n2. Dans le triangle $IJK$, le plus grand côté est $[IK]$.\n- **D’une part** : $IK^2 = 9^2 = 81$.\n- **D’autre part** : $IJ^2 + JK^2 = 6^2 + 7^2 = 36 + 49 = 85$.\nOn constate que $IK^2 \\neq IJ^2 + JK^2$ ($81 \\neq 85$).\nD’après la **contraposée du théorème de Pythagore**, le triangle $IJK$ n’est **pas rectangle**.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Vigilance jury et ouvertures',
          blocks: [
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Les 4 erreurs qui coûtent le plus de points au Brevet',
              content:
                '1. Oublier de préciser que le triangle est **rectangle en $A$** avant d’invoquer le théorème direct.\n2. Écrire « $BC = 100$ donc $BC = \\sqrt{100} = 10$ » (perte du carré ! Écrire $BC^2 = 100$ puis $BC = \\sqrt{100} = 10$).\n3. Utiliser la « réciproque » quand les calculs ne sont pas égaux : on conclut par la **contraposée** (ou simplement « d’après le théorème de Pythagore, le triangle n’est pas rectangle »).\n4. Injecter une valeur **arrondie** d’une question précédente dans la réciproque : travaillez toujours avec les valeurs **exactes** !'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — Triplets pythagoriciens et ouverture Lycée',
              content:
                'Retenez les triplets pythagoriciens fondamentaux (et leurs multiples) : **$(3, 4, 5)$**, **$(5, 12, 13)$**, **$(8, 15, 17)$** et **$(7, 24, 25)$** — ils apparaissent très souvent dans les sujets de Brevet ! Au lycée, le théorème de Pythagore fondera la formule de la distance en repère orthonormé $AB = \\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}$ (Seconde), puis se généralisera aux triangles **quelconques** via le **théorème d’Al-Kashi** : $c^2 = a^2 + b^2 - 2ab\\cos(\\widehat{C})$ (Première Spécialité).'
            }
          ]
        }
      ],
      summary: [
        'Direct : $ABC$ rectangle en $A \\implies BC^2 = AB^2 + AC^2$ (sert à calculer une longueur).',
        'Réciproque : si le carré du plus grand côté **égale** la somme des carrés des deux autres (calculs **séparés** !), le triangle est rectangle.',
        'Contraposée : si ces deux calculs sont **différents**, le triangle n’est pas rectangle.',
        'Pour toute longueur : $AB^2 = k \\implies AB = \\sqrt{k}$ (car $AB > 0$).'
      ]
    },

    {
      id: '4e-5',
      level: '4e',
      number: 5,
      title: 'Théorème de Thalès (triangles emboîtés), triangles semblables et cosinus d’un angle aigu',
      subtitle: 'Proportionnalité en géométrie plane et introduction à la trigonométrie',
      duration: '3h30 d’étude',
      prerequisites: [
        'Quatrième proportionnelle et égalité de fractions (6e–5e)',
        'Somme des angles d’un triangle (5e-5) et triangle rectangle (4e-4)'
      ],
      objectives: [
        'Appliquer le théorème de Thalès dans une configuration de triangles emboîtés pour calculer des longueurs',
        'Démontrer que deux triangles sont semblables et exploiter la proportionnalité de leurs côtés homologues',
        'Calculer une longueur ou la mesure d’un angle aigu dans un triangle rectangle à l’aide du cosinus'
      ],
      agregIntro:
        'Ce chapitre relie profondément géométrie et proportionnalité : agrandir ou réduire un triangle conserve ses angles et multiplie tous ses côtés par un même rapport. C’est l’idée commune au théorème de Thalès, aux triangles semblables et au cosinus — qui sera complétée en 3e par la configuration papillon, le sinus et la tangente.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Théorème de Thalès (configuration des triangles emboîtés)',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Théorème de Thalès (triangles emboîtés)',
              badge: 'Exigible',
              content:
                'Soit $ABC$ un triangle. Si un point $M$ appartient au côté $[AB]$, un point $N$ appartient au côté $[AC]$ et si les droites **$(MN)$ et $(BC)$ sont parallèles**, alors les longueurs des côtés du triangle $AMN$ sont proportionnelles à celles du triangle $ABC$ :\n$$\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$$'
            },
            {
              type: 'method',
              title: 'Méthode — Rédiger une application du théorème de Thalès',
              steps: [
                'Citer les **trois hypothèses obligatoires** : $M \\in [AB]$, $N \\in [AC]$ et **$(MN) \\parallel (BC)$**.',
                'Écrire l’égalité des trois rapports en gardant **toujours le petit triangle au numérateur** (ou toujours au dénominateur) : sommet commun $A$ pour les deux premiers rapports, puis les deux segments parallèles pour le troisième.',
                'Remplacer par les longueurs connues, sélectionner deux rapports utiles et conclure par un **produit en croix**.'
              ]
            },
            {
              type: 'example',
              title: 'Exemple résolu — Calcul de deux longueurs par Thalès',
              statement:
                'Dans un triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$. On donne $AM = 3\\text{ cm}$, $AB = 7{,}5\\text{ cm}$, $AC = 10\\text{ cm}$ et $MN = 2{,}4\\text{ cm}$. Calculer $AN$ et $BC$.',
              solution:
                'Dans le triangle $ABC$, on sait que $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$.\nD’après le **théorème de Thalès**, on a :\n$$\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$$\nEn remplaçant par les valeurs connues :\n$$\\frac{3}{7{,}5} = \\frac{AN}{10} = \\frac{2{,}4}{BC}$$\n- **Calcul de $AN$** : $AN = \\dfrac{3 \\times 10}{7{,}5} = \\dfrac{30}{7{,}5} = 4\\text{ cm}$.\n- **Calcul de $BC$** : $BC = \\dfrac{7{,}5 \\times 2{,}4}{3} = 2{,}5 \\times 2{,}4 = 6\\text{ cm}$.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Triangles semblables',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Triangles semblables',
              content:
                'Deux triangles sont **semblables** lorsque leurs angles sont **deux à deux de même mesure**.\n*Remarque pratique* : comme la somme des angles d’un triangle vaut $180^\\circ$, il suffit de prouver que **deux angles** de l’un ont la même mesure que **deux angles** de l’autre pour affirmer que les triangles sont semblables !'
            },
            {
              type: 'theorem',
              title: 'Théorème — Caractérisation par la proportionnalité des côtés',
              badge: 'Fondamental',
              content:
                'Deux triangles sont semblables **si et seulement si** les longueurs des côtés de l’un sont **proportionnelles** aux longueurs des côtés homologues (opposés aux angles égaux) de l’autre.\nLe coefficient de proportionnalité $k > 0$ est un rapport d’**agrandissement** si $k > 1$ ou de **réduction** si $0 < k < 1$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Montrer que deux triangles sont semblables',
              statement:
                'Soient $ABC$ tel que $\\widehat{A} = 42^\\circ$, $\\widehat{B} = 68^\\circ$ et $DEF$ tel que $\\widehat{D} = 42^\\circ$, $\\widehat{F} = 70^\\circ$. Montrer que $ABC$ et $DEF$ sont semblables et associer les côtés homologues.',
              solution:
                'Dans $ABC$, la somme des angles vaut $180^\\circ$, donc :\n$$\\widehat{C} = 180^\\circ - (42^\\circ + 68^\\circ) = 70^\\circ$$\nAinsi $\\widehat{A} = \\widehat{D} = 42^\\circ$ et $\\widehat{C} = \\widehat{F} = 70^\\circ$ (et donc $\\widehat{B} = \\widehat{E} = 68^\\circ$).\nLes deux triangles ont leurs angles deux à deux égaux : **$ABC$ et $DEF$ sont semblables**.\nLes sommets correspondants sont $A \\leftrightarrow D$, $B \\leftrightarrow E$, $C \\leftrightarrow F$, d’où :\n$$\\frac{DE}{AB} = \\frac{DF}{AC} = \\frac{EF}{BC}$$'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Cosinus d’un angle aigu dans un triangle rectangle',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Cosinus d’un angle aigu',
              content:
                'Dans un triangle $ABC$ **rectangle en $A$**, le **cosinus** de l’angle aigu $\\widehat{ABC}$ est le quotient de la longueur du **côté adjacent** à cet angle par la longueur de l’**hypoténuse** :\n$$\\cos\\left(\\widehat{ABC}\\right) = \\frac{\\text{côté adjacent}}{\\text{hypoténuse}} = \\frac{BA}{BC}$$\nPuisque dans un triangle rectangle l’hypoténuse est strictement supérieure à chaque côté de l’angle droit, le cosinus d’un angle aigu vérifie toujours :\n$$0 < \\cos(\\alpha) < 1$$'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Calcul d’une longueur et d’un angle avec le cosinus',
              statement:
                '1. Soit $ABC$ rectangle en $A$ tel que $BC = 9\\text{ cm}$ et $\\widehat{ABC} = 35^\\circ$. Calculer $AB$ au millimètre près.\n2. Soit $IJK$ rectangle en $I$ tel que $IJ = 4{,}5\\text{ cm}$ et $JK = 7{,}5\\text{ cm}$. Calculer $\\widehat{IJK}$ au degré près.',
              solution:
                '1. Dans le triangle $ABC$ rectangle en $A$ :\n$$\\cos\\left(\\widehat{ABC}\\right) = \\frac{AB}{BC} \\implies \\cos(35^\\circ) = \\frac{AB}{9}$$\nD’où $AB = 9 \\times \\cos(35^\\circ) \\approx 7{,}37\\text{ cm}$, soit **$AB \\approx 7{,}4\\text{ cm}$** (au millimètre près).\n\n2. Dans le triangle $IJK$ rectangle en $I$ :\n$$\\cos\\left(\\widehat{IJK}\\right) = \\frac{IJ}{JK} = \\frac{4{,}5}{7{,}5} = 0{,}6$$\nÀ l’aide de la touche $\\arccos$ (ou $\\cos^{-1}$) de la calculatrice réglée en **degrés**, on obtient :\n$$\\widehat{IJK} = \\arccos(0{,}6) \\approx 53{,}13^\\circ \\approx 53^\\circ$$'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Calculatrice en mode Radians et inversion de rapport',
              content:
                '- Vérifiez **toujours** que votre calculatrice est réglée en mode **DEG (Degrés)** : $\\cos(60^\\circ)$ doit afficher exactement $0{,}5$ !\n- Si vous cherchez l’**hypoténuse** (au dénominateur), on **divise** par le cosinus : $\\cos(35^\\circ) = \\dfrac{6}{BC} \\implies BC = \\dfrac{6}{\\cos(35^\\circ)}$ (et jamais $6 \\times \\cos(35^\\circ)$ !).'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — Pourquoi le cosinus ne dépend-il que de l’angle ?',
              content:
                'Deux triangles rectangles qui partagent un même angle aigu $\\alpha$ ont deux angles égaux ($90^\\circ$ et $\\alpha$) : ils sont donc **semblables** ! Par conséquent, le rapport $\\dfrac{\\text{côté adjacent}}{\\text{hypoténuse}}$ est **indépendant de la taille du triangle** et ne dépend que de la mesure de $\\alpha$. C’est précisément grâce aux triangles semblables que la trigonométrie existe !'
            }
          ]
        }
      ],
      summary: [
        'Thalès (emboîtés) : $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC) \\implies \\dfrac{AM}{AB} = \\dfrac{AN}{AC} = \\dfrac{MN}{BC}$.',
        'Deux triangles ayant $2$ angles deux à deux égaux sont **semblables** $\\iff$ leurs côtés homologues sont proportionnels.',
        'Dans un triangle rectangle : $\\cos(\\alpha) = \\dfrac{\\text{côté adjacent}}{\\text{hypoténuse}}$, avec toujours $0 < \\cos(\\alpha) < 1$.',
        'Toujours régler la calculatrice en **Degrés** et utiliser $\\arccos$ pour retrouver un angle.'
      ]
    },

    {
      id: '4e-6',
      level: '4e',
      number: 6,
      title: 'Grandeurs composées (vitesse), statistiques (médiane), probabilités et pyramides/cônes',
      subtitle: 'Vitesse moyenne, médiane et étendue, expériences aléatoires et volumes pointus',
      duration: '3h30 d’étude',
      prerequisites: [
        'Proportionnalité et conversions de durées (5e-6)',
        'Moyenne pondérée et volume du prisme et du cylindre (5e-6)',
        'Théorème de Pythagore (4e-4)'
      ],
      objectives: [
        'Calculer une vitesse moyenne, une distance ou une durée et convertir sans faute entre $\\text{km/h}$ et $\\text{m/s}$',
        'Déterminer l’étendue et la médiane d’une série statistique (effectif pair ou impair)',
        'Calculer des probabilités dans une situation d’équiprobabilité et utiliser l’événement contraire',
        'Calculer le volume exact et approché d’une pyramide et d’un cône de révolution'
      ],
      agregIntro:
        'Ce chapitre rassemble quatre grands thèmes concrets très fréquemment mêlés dans les sujets de Brevet. La vigilance porte sur les subtilités qui font chuter les copies moyennes : la conversion $\\text{m/s} \\leftrightarrow \\text{km/h}$, la définition précise de la médiane pour un effectif pair, et le facteur $\\dfrac{1}{3}$ des solides à sommet.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Grandeurs composées : vitesse moyenne',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Vitesse moyenne et relations associées',
              content:
                'La **vitesse moyenne** $v$ d’un mobile parcourant une distance $d$ pendant une durée $t > 0$ est la grandeur quotient :\n$$v = \\frac{d}{t} \\qquad \\iff \\qquad d = v \\times t \\qquad \\iff \\qquad t = \\frac{d}{v}$$\n**Conversion fondamentale entre $\\text{m/s}$ et $\\text{km/h}$** :\nComme $1\\text{ h} = 3\\,600\\text{ s}$ et $1\\text{ km} = 1\\,000\\text{ m}$, un mobile qui parcourt $1\\text{ m}$ chaque seconde parcourt $3\\,600\\text{ m} = 3{,}6\\text{ km}$ en une heure :\n$$1\\text{ m/s} = 3{,}6\\text{ km/h}$$\nAinsi : de $\\text{m/s}$ vers $\\text{km/h}$, on **multiplie par $3{,}6$** ; de $\\text{km/h}$ vers $\\text{m/s}$, on **divise par $3{,}6$**.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — La fausse « moyenne des vitesses »',
              content:
                'Un cycliste parcourt $60\\text{ km}$ à l’aller à $20\\text{ km/h}$ (durée $3\\text{ h}$) et revient par le même trajet à $30\\text{ km/h}$ (durée $2\\text{ h}$). Sa vitesse moyenne sur l’aller-retour n’est **PAS** $\\dfrac{20+30}{2} = 25\\text{ km/h}$ ! Il faut toujours revenir à la définition :\n$$v_{\\text{moy}} = \\frac{d_{\\text{totale}}}{t_{\\text{total}}} = \\frac{60 + 60}{3 + 2} = \\frac{120}{5} = 24\\text{ km/h}$$'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Statistiques (médiane, étendue) et probabilités',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Étendue et médiane d’une série statistique',
              content:
                'Soit une série quantitative d’effectif total $N$ **rangée dans l’ordre croissant** $x_1 \\le x_2 \\le \\dots \\le x_N$ :\n- L’**étendue** est la différence entre la plus grande et la plus petite valeur : $e = x_N - x_1$. Elle mesure la **dispersion**.\n- Une **médiane** $M$ partage la série ordonnée en deux sous-groupes de même effectif (au moins $50\\%$ des valeurs sont $\\le M$ et au moins $50\\%$ sont $\\ge M$) :\n  - si **$N$ est impair** ($N = 2k + 1$), la médiane est la valeur centrale exacte, de rang $k + 1$ ($x_{\\frac{N+1}{2}}$) ;\n  - si **$N$ est pair** ($N = 2k$), on prend la **demi-somme des deux valeurs centrales** de rangs $k$ et $k + 1$ : $M = \\dfrac{x_k + x_{k+1}}{2}$.'
            },
            {
              type: 'definition',
              title: 'Définition — Probabilité et équiprobabilité',
              content:
                'Une expérience est **aléatoire** lorsque son issue est imprévisible bien que l’ensemble des issues possibles soit connu.\n- La **probabilité** $P(A)$ d’un événement $A$ est un nombre toujours compris entre $0$ et $1$ ($0 \\le P(A) \\le 1$) : $P(\\text{impossible}) = 0$ et $P(\\text{certain}) = 1$.\n- En situation d’**équiprobabilité** (toutes les issues ont la même chance de se réaliser) :\n$$P(A) = \\frac{\\text{nombre d’issues favorables à } A}{\\text{nombre total d’issues}}$$\n- **Événement contraire** $\\overline{A}$ (« non $A$ ») : $P(\\overline{A}) = 1 - P(A)$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Médiane (cas pair) et probabilité contraire',
              statement:
                '1. Calculer la médiane et l’étendue de la série de notes : $14\\,;\\,8\\,;\\,19\\,;\\,11\\,;\\,15\\,;\\,12$.\n2. Une urne opaque contient $5$ boules rouges, $3$ bleues et $4$ vertes indiscernables au toucher. On tire une boule au hasard. Calculer la probabilité de tirer une boule qui ne soit pas rouge.',
              solution:
                '1. On commence **impérativement** par ranger la série dans l’ordre croissant :\n$$8 \\; ; \\; 11 \\; ; \\; \\mathbf{12} \\; ; \\; \\mathbf{14} \\; ; \\; 15 \\; ; \\; 19$$\n- **Étendue** : $e = 19 - 8 = 11$.\n- **Médiane** : l’effectif total est $N = 6$ (pair, $6 = 2 \\times 3$). Les deux valeurs centrales sont la 3e ($12$) et la 4e ($14$), donc :\n$$M = \\frac{12 + 14}{2} = 13$$\n\n2. L’urne contient $5 + 3 + 4 = 12$ boules équiprobables.\nSoit $R$ l’événement « tirer une boule rouge » : $P(R) = \\dfrac{5}{12}$.\nLa probabilité de ne pas tirer de boule rouge est celle de l’événement contraire $\\overline{R}$ :\n$$P(\\overline{R}) = 1 - P(R) = 1 - \\frac{5}{12} = \\frac{7}{12}$$'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Pyramides et cônes de révolution',
          blocks: [
            {
              type: 'theorem',
              title: 'Propriété — Volume d’une pyramide et d’un cône de révolution',
              badge: 'Exigible',
              content:
                'Le volume d’une pyramide ou d’un cône de révolution de hauteur $h$ (segment issu du sommet **perpendiculaire** au plan de la base) vaut le **tiers** du produit de l’aire de la base par la hauteur :\n$$\\mathcal{V} = \\frac{1}{3} \\times \\mathcal{A}_{\\text{base}} \\times h$$\nEn particulier, pour un **cône de révolution** de rayon $R$ et de hauteur $h$ :\n$$\\mathcal{V}_{\\text{cône}} = \\frac{1}{3} \\pi R^2 h$$\nDe plus, la génératrice $g$, le rayon $R$ et la hauteur $h$ forment un triangle rectangle : $g^2 = R^2 + h^2$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Volume d’un cône en combinant Pythagore',
              statement:
                'Un cône de révolution a pour rayon de base $R = 6\\text{ cm}$ et pour génératrice $g = 10\\text{ cm}$. Calculer sa hauteur $h$, puis son volume exact et arrondi au $\\text{cm}^3$.',
              solution:
                'Le sommet $S$, le centre $O$ de la base et un point $A$ du cercle de base forment un triangle $SOA$ **rectangle en $O$** avec $OA = R = 6\\text{ cm}$ et $SA = g = 10\\text{ cm}$.\nD’après le théorème de Pythagore :\n$$SO^2 = SA^2 - OA^2 = 10^2 - 6^2 = 100 - 36 = 64 \\implies h = SO = \\sqrt{64} = 8\\text{ cm}$$\nLe volume du cône vaut donc :\n$$\\mathcal{V} = \\frac{1}{3} \\pi R^2 h = \\frac{1}{3} \\pi \\times 6^2 \\times 8 = \\frac{1}{3} \\pi \\times 36 \\times 8 = 96\\pi\\text{ cm}^3 \\approx 302\\text{ cm}^3$$'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — D’où vient le mystérieux facteur $\\dfrac{1}{3}$ ?',
              content:
                'Un cône a exactement le **tiers** du volume du cylindre de même base et de même hauteur ! Pourquoi $\\dfrac{1}{3}$ et non $\\dfrac{1}{2}$ (comme pour l’aire d’un triangle dans un rectangle) ? Parce qu’à une hauteur $x$ depuis le sommet, la section a une aire proportionnelle à $x^2$ (en dimension $3$), et en Terminale vous démontrerez par calcul intégral que $\\displaystyle\\int_0^h x^2\\,\\mathrm{d}x = \\frac{h^3}{3}$ !'
            }
          ]
        }
      ],
      summary: [
        'Vitesse : $v = \\dfrac{d}{t}$, $1\\text{ m/s} = 3{,}6\\text{ km/h}$ ; la vitesse moyenne est toujours $\\dfrac{d_{\\text{totale}}}{t_{\\text{total}}}$.',
        'Médiane : toujours **ordonner** la série d’abord ! ($N$ impair : valeur centrale ; $N$ pair : moyenne des deux valeurs centrales).',
        'Probabilités : $0 \\le P(A) \\le 1$ et $P(\\overline{A}) = 1 - P(A)$.',
        'Pyramide et cône : $\\mathcal{V} = \\dfrac{1}{3} \\mathcal{A}_{\\text{base}} \\times h$ (cône : $\\dfrac{1}{3}\\pi R^2 h$).'
      ]
    },

    /* =====================================================================
       CLASSE DE TROISIÈME (3e-1 à 3e-8) — PRÉPARATION BREVET (DNB)
       ===================================================================== */
    {
      id: '3e-1',
      level: '3e',
      number: 1,
      title: 'Arithmétique : divisibilité, nombres premiers, décomposition, PGCD/PPCM et fractions irréductibles',
      subtitle: 'Théorème fondamental de l’arithmétique, simplification et problèmes de partage ou de périodicité',
      duration: '3h30 d’étude',
      prerequisites: [
        'Division euclidienne et critères de divisibilité (6e-1)',
        'Puissances d’exposant positif (4e-2) et fractions (4e-1)'
      ],
      objectives: [
        'Déterminer si un entier est premier grâce au critère de la racine carrée',
        'Décomposer tout entier naturel $\\ge 2$ en produit de facteurs premiers',
        'Rendre une fraction irréductible et dresser la liste complète des diviseurs d’un entier',
        'Modéliser et résoudre les problèmes types Brevet à l’aide du PGCD (lots maximaux) et du PPCM (engrenages, périodicité)'
      ],
      agregIntro:
        'L’arithmétique est l’un des grands classiques du Brevet (DNB) — pratiquement aucun sujet national n’y échappe ! Des compositions de paniers cadeaux aux engrenages de vélo, toute la puissance de ce chapitre repose sur un joyau millénaire : la **décomposition unique en produit de facteurs premiers**.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Divisibilité et nombres premiers',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Nombre premier',
              content:
                'Un entier naturel $p$ est un **nombre premier** s’il possède **exactement deux diviseurs positifs distincts** : $1$ et lui-même.\n\n**Liste des nombres premiers inférieurs à $50$ (à connaître par cœur)** :\n$$2,\\; 3,\\; 5,\\; 7,\\; 11,\\; 13,\\; 17,\\; 19,\\; 23,\\; 29,\\; 31,\\; 37,\\; 41,\\; 43,\\; 47$$\n*Attention* : **$1$ n’est PAS premier** (il ne possède qu’un seul diviseur, lui-même) et **$0$ n’est pas premier** (tout entier non nul divise $0$). Le nombre **$2$** est le seul nombre premier pair.'
            },
            {
              type: 'theorem',
              title: 'Propriété — Test de primalité',
              badge: 'Exigible',
              content:
                'Si un entier $n \\ge 2$ n’est **pas** premier, alors il admet au moins un diviseur premier $p$ vérifiant **$p \\le \\sqrt{n}$** (c’est-à-dire $p^2 \\le n$).\n\nPar contraposée : pour montrer qu’un entier $n$ est premier, il suffit de vérifier qu’il n’est divisible par **aucun nombre premier $p \\le \\sqrt{n}$**.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Justification du test jusqu’à $\\sqrt{n}$',
              exigible: false,
              content:
                'Supposons $n \\ge 2$ composé (non premier). Il s’écrit $n = a \\times b$ avec deux entiers $a \\ge 2$ et $b \\ge 2$. Sans perte de généralité, supposons $a \\le b$. Alors :\n$$a^2 = a \\times a \\le a \\times b = n \\implies a \\le \\sqrt{n}$$\nTout diviseur premier $p$ de $a$ divise donc $n$ et vérifie $p \\le a \\le \\sqrt{n}$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Tester si $173$ est premier',
              statement:
                'Le nombre $173$ est-il un nombre premier ?',
              solution:
                'Calculons $\\sqrt{173} \\approx 13{,}15$. Les nombres premiers inférieurs ou égaux à $13$ sont : $2, 3, 5, 7, 11, 13$.\n- $173$ est impair (non divisible par $2$).\n- $1 + 7 + 3 = 11$ n’est pas multiple de $3$.\n- Il ne finit ni par $0$ ni par $5$ (non divisible par $5$).\n- $173 = 7 \\times 24 + 5$ (reste $5 \\neq 0$).\n- $173 = 11 \\times 15 + 8$ (reste $8 \\neq 0$).\n- $173 = 13 \\times 13 + 4$ (reste $4 \\neq 0$).\nAucun nombre premier $\\le \\sqrt{173}$ ne divise $173$ : **$173$ est un nombre premier**.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Décomposition en produit de facteurs premiers et fractions irréductibles',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Théorème fondamental de l’arithmétique',
              badge: 'Exigible',
              content:
                'Tout entier naturel $n \\ge 2$ se décompose de manière **unique** (à l’ordre des facteurs près) en un **produit de nombres premiers**.'
            },
            {
              type: 'definition',
              title: 'Définition — Nombres premiers entre eux et fraction irréductible',
              content:
                '- Deux entiers positifs $a$ et $b$ sont **premiers entre eux** lorsque leur seul diviseur commun positif est $1$ (c’est-à-dire $\\text{PGCD}(a, b) = 1$).\n- Une fraction $\\dfrac{a}{b}$ ($b \\neq 0$) est **irréductible** lorsque $a$ et $b$ sont premiers entre eux : on ne peut plus la simplifier.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Décomposition et fraction irréductible',
              statement:
                '1. Décomposer $360$ et $504$ en produits de facteurs premiers.\n2. Rendre irréductible la fraction $\\dfrac{360}{504}$.',
              solution:
                '1. En divisant successivement par les nombres premiers dans l’ordre croissant ($2, 3, 5, 7\\dots$) :\n$$360 = 2 \\times 180 = 2^2 \\times 90 = 2^3 \\times 45 = 2^3 \\times 3^2 \\times 5$$\n$$504 = 2 \\times 252 = 2^2 \\times 126 = 2^3 \\times 63 = 2^3 \\times 3^2 \\times 7$$\n\n2. En remplaçant numérateur et dénominateur par leurs décompositions :\n$$\\frac{360}{504} = \\frac{2^3 \\times 3^2 \\times 5}{2^3 \\times 3^2 \\times 7} = \\frac{5}{7}$$\nLes entiers $5$ et $7$ sont premiers entre eux, donc la fraction irréductible est **$\\dfrac{5}{7}$**.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. PGCD, PPCM et problèmes types Brevet',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Lecture directe du PGCD et du PPCM sur les décompositions',
              content:
                'À partir des décompositions en facteurs premiers de deux entiers $a$ et $b$ :\n- Le **PGCD** (Plus Grand Commun Diviseur) est le produit des facteurs premiers **communs** affectés de leur **plus petit exposant**.\n- Le **PPCM** (Plus Petit Commun Multiple non nul) est le produit de **tous** les facteurs premiers présents dans $a$ ou $b$ affectés de leur **plus grand exposant**.\n\n*Propriété de contrôle* : $\\text{PGCD}(a, b) \\times \\text{PPCM}(a, b) = a \\times b$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Les deux grands problèmes classiques du Brevet (PGCD & PPCM)',
              statement:
                '**Problème A (Partage maximal)** : Un chocolatier dispose de $360$ chocolats noirs et $504$ chocolats au lait. Il veut composer le **nombre maximal** de coffrets identiques en utilisant **tous** les chocolats. Combien de coffrets réalisera-t-il et quelle sera leur composition ?\n\n**Problème B (Engrenages)** : Une roue A de $18$ dents engrène une roue B de $24$ dents. Au bout de combien de tours complets de chaque roue reviendront-elles pour la première fois dans leur position initiale ?',
              solution:
                '**Problème A** : Le nombre de coffrets doit diviser à la fois $360$ et $504$ (car tous les chocolats sont utilisés) et être maximal : c’est donc le **$\\text{PGCD}(360, 504)$**.\nOr $360 = 2^3 \\times 3^2 \\times 5$ et $504 = 2^3 \\times 3^2 \\times 7$, donc :\n$$\\text{PGCD}(360, 504) = 2^3 \\times 3^2 = 8 \\times 9 = 72$$\nLe chocolatier peut réaliser au maximum **$72$ coffrets**, contenant chacun $\\dfrac{360}{72} = 5$ chocolats noirs et $\\dfrac{504}{72} = 7$ chocolats au lait.\n\n**Problème B** : Le nombre de dents qui doivent passer au point de contact est un **multiple commun** non nul de $18$ et $24$, le plus petit possible : c’est le **$\\text{PPCM}(18, 24)$**.\nOr $18 = 2 \\times 3^2$ et $24 = 2^3 \\times 3$, donc :\n$$\\text{PPCM}(18, 24) = 2^3 \\times 3^2 = 72 \\text{ dents}$$\n- La roue A aura effectué $\\dfrac{72}{18} = 4$ tours ;\n- La roue B aura effectué $\\dfrac{72}{24} = 3$ tours.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Confondre PGCD et PPCM',
              content:
                '- **Partager, découper, répartir en lots identiques maximaux** $\\implies$ on cherche un **diviseur** commun $\\implies$ **PGCD** (toujours $\\le \\min(a, b)$).\n- **Engrenages, phares qui clignotent ensemble, trains qui repartent en même temps** $\\implies$ on cherche un **multiple** commun $\\implies$ **PPCM** (toujours $\\ge \\max(a, b)$).'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — De l’arithmétique de 3e à la cryptographie RSA',
              content:
                'La facilité à multiplier deux grands nombres premiers de $300$ chiffres — opposée à l’extrême difficulté informatique de retrouver la décomposition en facteurs premiers de leur produit — est exactement ce qui garantit la sécurité des paiements bancaires (chiffrement **RSA**), que vous démontrerez intégralement en Terminale Maths Expertes !'
            }
          ]
        }
      ],
      summary: [
        'Un nombre premier a **exactement deux diviseurs** ($1$ et lui-même) : $1$ n’est pas premier ; $2$ est le seul premier pair.',
        'Test de primalité : vérifier qu’aucun premier $p \\le \\sqrt{n}$ ne divise $n$.',
        'Décomposition en facteurs premiers : unique à l’ordre près, outil clé pour simplifier en fraction irréductible.',
        'PGCD = facteurs communs avec **min** des exposants (partages maximaux) ; PPCM = tous facteurs avec **max** des exposants (périodicité, engrenages).'
      ]
    },

    {
      id: '3e-2',
      level: '3e',
      number: 2,
      title: 'Calcul littéral, identités remarquables, équations produit nul et équations $x^2 = a$',
      subtitle: 'Factorisations stratégiques et résolution d’équations du second degré au Brevet',
      duration: '4h d’étude',
      prerequisites: [
        'Double distributivité, factorisation par facteur commun et équations du 1er degré (4e-3)',
        'Racine carrée d’un nombre positif (4e-4)'
      ],
      objectives: [
        'Développer et factoriser instantanément grâce aux identités remarquables (en particulier $a^2 - b^2 = (a-b)(a+b)$)',
        'Choisir la forme la mieux adaptée (développée ou factorisée) selon la question posée',
        'Résoudre rigoureusement une équation produit nul après factorisation éventuelle',
        'Résoudre toute équation du type $x^2 = a$ en discutant selon le signe de $a$'
      ],
      agregIntro:
        'Ce chapitre est le passeport vers le Lycée : c’est grâce aux identités remarquables et au théorème du produit nul que l’on résout pour la première fois des équations du **second degré** ! Savoir reconnaître une différence de deux carrés $A^2 - B^2$ au premier coup d’œil est un réflexe incontournable des copies Mention Très Bien.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Les identités remarquables : développer et factoriser',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Les trois identités remarquables',
              badge: 'Exigible',
              content:
                'Pour tous nombres réels $a$ et $b$ :\n1. **Carré d’une somme** : $(a + b)^2 = a^2 + 2ab + b^2$\n2. **Carré d’une différence** : $(a - b)^2 = a^2 - 2ab + b^2$\n3. **Différence de deux carrés (pilier du programme de 3e)** :\n$$(a + b)(a - b) = a^2 - b^2 \\qquad \\Longleftrightarrow \\qquad a^2 - b^2 = (a - b)(a + b)$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Preuve par double distributivité',
              exigible: true,
              content:
                'Par double distributivité :\n- $(a + b)^2 = (a + b)(a + b) = a^2 + ab + ba + b^2 = a^2 + 2ab + b^2$ ;\n- $(a - b)^2 = (a - b)(a - b) = a^2 - ab - ba + b^2 = a^2 - 2ab + b^2$ ;\n- $(a + b)(a - b) = a^2 - ab + ba - b^2 = a^2 - b^2$ (les doubles produits opposés $-ab$ et $+ab$ s’annulent !).'
            },
            {
              type: 'method',
              title: 'Méthode — Factoriser sans jamais se tromper (arbre de décision)',
              steps: [
                '**Réflexe 1 (toujours en premier)** : chercher un **facteur commun** à tous les termes (nombre, $x$, ou parenthèse entière).',
                '**Réflexe 2 (en l’absence de facteur commun)** : compter le nombre de termes !\n  - **2 termes** avec un signe $-$ : reconnaître **$A^2 - B^2 = (A - B)(A + B)$** ;\n  - **3 termes** : vérifier s’il s’agit d’un carré parfait $A^2 + 2AB + B^2$ ou $A^2 - 2AB + B^2$.'
              ]
            },
            {
              type: 'example',
              title: 'Exemple résolu — Factorisations niveau Brevet',
              statement:
                'Factoriser : $A = 9x^2 - 25$ et $B = (2x - 3)^2 - 16$.',
              solution:
                '- Pour $A$ : on reconnaît $A = (3x)^2 - 5^2$ (forme $a^2 - b^2$ avec $a = 3x$ et $b = 5$) :\n$$A = (3x - 5)(3x + 5)$$\n- Pour $B$ : on reconnaît $B = (2x - 3)^2 - 4^2$ (forme $a^2 - b^2$ avec $a = 2x - 3$ et $b = 4$) :\n$$\\begin{aligned} B &= \\big[(2x - 3) - 4\\big]\\big[(2x - 3) + 4\\big] \\\\ &= (2x - 7)(2x + 1) \\end{aligned}$$'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — L’oubli du double produit et $a^2 + b^2$',
              content:
                '- **Erreur n°1 du collège et du lycée** : écrire $(a + b)^2 = a^2 + b^2$ ! Contre-exemple immédiat : $(3 + 4)^2 = 49$ alors que $3^2 + 4^2 = 25$. N’oubliez **jamais** le double produit $+2ab$ !\n- Attention : **$a^2 + b^2$ ne se factorise PAS** dans les réels (ex. $x^2 + 9$ est irréductible).'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Équations produit nul',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Propriété du produit nul',
              badge: 'Exigible',
              content:
                '**Un produit de facteurs est nul si et seulement si au moins l’un de ses facteurs est nul** :\n$$A \\times B = 0 \\iff A = 0 \\quad \\text{ou} \\quad B = 0$$'
            },
            {
              type: 'method',
              title: 'Méthode — Résoudre une équation se ramenant à un produit nul',
              steps: [
                'Si le second membre n’est pas nul, **tout passer dans un même membre** pour obtenir « $\\dots = 0$ ».',
                '**Factoriser** le premier membre (facteur commun ou $A^2 - B^2$).',
                'Appliquer le théorème du produit nul en écrivant la phrase modèle et résoudre chacune des deux équations du 1er degré.',
                'Conclure en donnant l’ensemble de **toutes** les solutions (valeurs exactes).'
              ]
            },
            {
              type: 'example',
              title: 'Exemple résolu — Rédaction modèle Brevet',
              statement:
                'Résoudre l’équation $(3x + 1)(x - 4) + (3x + 1)(x + 10) = 0$.',
              solution:
                'Le premier membre est une somme, pas encore un produit ! On factorise d’abord par le facteur commun $(3x + 1)$ :\n$$\\begin{aligned} (3x + 1)\\big[(x - 4) + (x + 10)\\big] &= 0 \\\\ (3x + 1)(2x + 6) &= 0 \\end{aligned}$$\nOr, un produit de facteurs est nul si et seulement si au moins l’un de ses facteurs est nul :\n$$3x + 1 = 0 \\qquad \\text{ou} \\qquad 2x + 6 = 0$$\n$$3x = -1 \\qquad \\text{ou} \\qquad 2x = -6$$\n$$x = -\\frac{1}{3} \\qquad \\text{ou} \\qquad x = -3$$\nL’équation admet deux solutions exactes : **$x = -\\dfrac{1}{3}$** et **$x = -3$**.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Équations du type $x^2 = a$',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Résolution de l’équation $x^2 = a$',
              badge: 'Exigible',
              content:
                'Soit $a$ un nombre réel. Le nombre de solutions de l’équation $x^2 = a$ dépend du signe de $a$ :\n- Si **$a > 0$**, l’équation admet **deux solutions opposées** : **$x = \\sqrt{a}$** et **$x = -\\sqrt{a}$**.\n- Si **$a = 0$**, l’équation admet **une unique solution** : **$x = 0$**.\n- Si **$a < 0$**, l’équation n’admet **aucune solution réelle** (un carré est toujours positif ou nul).'
            },
            {
              type: 'proof',
              title: 'Démonstration — Preuve pour $a > 0$ par différence de carrés',
              exigible: true,
              content:
                'Soit $a > 0$. Comme $a = (\\sqrt{a})^2$, l’équation s’écrit :\n$$x^2 = a \\iff x^2 - (\\sqrt{a})^2 = 0 \\iff (x - \\sqrt{a})(x + \\sqrt{a}) = 0$$\nD’après le théorème du produit nul, cela équivaut à $x - \\sqrt{a} = 0$ ou $x + \\sqrt{a} = 0$, c’est-à-dire $x = \\sqrt{a}$ ou $x = -\\sqrt{a}$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Résolution d’équations du type $x^2 = a$',
              statement:
                'Résoudre : (1) $2x^2 - 18 = 0$ ; (2) $x^2 + 5 = 0$ ; (3) $x^2 = 7$.',
              solution:
                '1. $2x^2 - 18 = 0 \\iff 2x^2 = 18 \\iff x^2 = 9$. Comme $9 > 0$, il y a deux solutions : $x = \\sqrt{9} = 3$ et $x = -\\sqrt{9} = -3$.\n2. $x^2 + 5 = 0 \\iff x^2 = -5$. Comme $-5 < 0$, cette équation n’a **aucune solution**.\n3. Comme $7 > 0$, les deux solutions exactes sont **$x = \\sqrt{7}$** et **$x = -\\sqrt{7}$**.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — L’oubli de la solution négative !',
              content:
                'En algèbre, $x^2 = 9$ a **deux** solutions ($3$ **et** $-3$), contrairement à Pythagore où la longueur est imposée positive ! De même, ne **divisez jamais** une équation par $x$ (ex. résoudre $x^2 = 5x$ en divisant par $x$ ferait perdre la solution $x = 0$ ! Écrivez $x^2 - 5x = 0 \\iff x(x-5) = 0$, d’où $x = 0$ ou $x = 5$).'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — Vers le discriminant $\\Delta$ et les nombres complexes',
              content:
                'En Première Spécialité, vous verrez que toute équation du second degré $ax^2 + bx + c = 0$ se ramène exactement à une équation du type $X^2 = \\Delta$ (d’où les mêmes trois cas : $2$, $1$ ou $0$ solution réelle !). Et en Terminale Maths Expertes, vous lèverez même l’impossibilité de $x^2 = -5$ en introduisant le nombre imaginaire $i$ tel que $i^2 = -1$ !'
            }
          ]
        }
      ],
      summary: [
        'Identités remarquables : $(a+b)^2 = a^2 + 2ab + b^2$, $(a-b)^2 = a^2 - 2ab + b^2$, $a^2 - b^2 = (a-b)(a+b)$.',
        'Produit nul : $A \\times B = 0 \\iff A = 0$ ou $B = 0$ (toujours factoriser avec $= 0$ à droite !).',
        'Équation $x^2 = a$ : si $a > 0$, deux solutions $\\sqrt{a}$ et $-\\sqrt{a}$ ; si $a = 0$, $x = 0$ ; si $a < 0$, aucune solution.',
        'Ne jamais diviser par une inconnue $x$ qui pourrait valoir $0$.'
      ]
    },

    {
      id: '3e-3',
      level: '3e',
      number: 3,
      title: 'Notion de fonction : images, antécédents, tableaux de valeurs et courbes représentatives',
      subtitle: 'Processus de dépendance, vocabulaire rigoureux, calculs algébriques et lectures graphiques',
      duration: '3h d’étude',
      prerequisites: [
        'Repérage dans le plan $(x\\,;\\,y)$ (5e-1)',
        'Substitution littérale et résolution d’équations (4e-3, 3e-2)'
      ],
      objectives: [
        'Distinguer sans jamais les confondre les notions d’image et d’antécédent',
        'Calculer exactement l’image d’un nombre et déterminer les antécédents par résolution d’équation',
        'Construire et exploiter un tableau de valeurs et une courbe représentative',
        'Vérifier par le calcul si un point appartient ou non à la courbe représentative d’une fonction'
      ],
      agregIntro:
        'La notion de **fonction** est le concept central de toute l’analyse mathématique au lycée et dans l’enseignement supérieur. Dès la 3e, tout se joue sur une maîtrise cristalline du vocabulaire : un nombre de départ $x$ (l’antécédent, lu en abscisse) est transformé en un unique nombre d’arrivée $f(x)$ (l’image, lue en ordonnée).',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Définition, notation et vocabulaire',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Fonction, image et antécédent',
              content:
                'Une **fonction** $f$ est un procédé qui, à chaque nombre $x$ d’un ensemble de départ, associe **un unique** nombre noté **$f(x)$** (lire « $f$ de $x$ »). On note :\n$$f : x \\longmapsto f(x)$$\nLorsque $f(a) = b$, on dit indifféremment que :\n- **$b$ est l’image de $a$** par la fonction $f$ ;\n- **$a$ est un antécédent de $b$** par la fonction $f$.'
            },
            {
              type: 'property',
              title: 'Propriété fondamentale — Unicité de l’image vs multiplicité des antécédents',
              content:
                '- Un nombre $a$ possède **au plus une** image par $f$ (on dit « **l’**image »).\n- En revanche, un nombre $b$ peut posséder **$0$, $1$, ou plusieurs** antécédents par $f$ (on dit « **un** antécédent » ou « **les** antécédents »).\n*Exemple* : pour $f(x) = x^2$, le nombre $9$ a deux antécédents ($3$ et $-3$), $0$ en a un seul ($0$), et $-4$ n’en a aucun !'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Calcul algébrique d’images et d’antécédents',
          blocks: [
            {
              type: 'method',
              title: 'Méthode — Calculer une image vs trouver un antécédent',
              steps: [
                '**Calculer l’image de $a$** : remplacer $x$ par $a$ dans la formule de $f(x)$ et effectuer le calcul (en mettant des parenthèses si $a$ est négatif !).',
                '**Déterminer les antécédents de $b$** : poser et **résoudre l’équation $f(x) = b$** d’inconnue $x$.'
              ]
            },
            {
              type: 'example',
              title: 'Exemple résolu — Images, antécédents et appartenance à une courbe',
              statement:
                'On considère la fonction définie par $f(x) = x^2 - 4x + 3$.\n1. Calculer l’image de $-2$ et celle de $2$ par $f$.\n2. Déterminer les antécédents de $3$ par $f$.\n3. Le point $A(5\\,;\\,8)$ appartient-il à la courbe représentative $\\mathcal{C}_f$ de $f$ ?',
              solution:
                '1. **Images** :\n$$f(-2) = (-2)^2 - 4 \\times (-2) + 3 = 4 + 8 + 3 = 15$$\n$$f(2) = 2^2 - 4 \\times 2 + 3 = 4 - 8 + 3 = -1$$\nL’image de $-2$ est $15$ et l’image de $2$ est $-1$.\n\n2. **Antécédents de $3$** : on résout l’équation $f(x) = 3$ :\n$$\\begin{aligned} x^2 - 4x + 3 &= 3 \\\\ x^2 - 4x &= 0 \\\\ x(x - 4) &= 0 \\end{aligned}$$\nD’après la propriété du produit nul, $x = 0$ ou $x - 4 = 0$, soit $x = 0$ ou $x = 4$.\nLes antécédents de $3$ par $f$ sont donc **$0$ et $4$**.\n\n3. **Test d’appartenance** : calculons $f(x_A) = f(5)$ :\n$$f(5) = 5^2 - 4 \\times 5 + 3 = 25 - 20 + 3 = 8 = y_A$$\nComme $f(5) = y_A$, le point **$A(5\\,;\\,8)$ appartient bien à la courbe $\\mathcal{C}_f$**.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Courbe représentative et lectures graphiques',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Courbe représentative $\\mathcal{C}_f$',
              content:
                'Dans un repère, la **courbe représentative** $\\mathcal{C}_f$ de la fonction $f$ est l’ensemble de tous les points $M$ de coordonnées $(x\\,;\\,f(x))$ :\n$$M(x_M\\,;\\,y_M) \\in \\mathcal{C}_f \\iff y_M = f(x_M)$$\n- Les **antécédents** (valeurs de $x$) se lisent toujours sur l’**axe horizontal des abscisses**.\n- Les **images** (valeurs de $f(x)$) se lisent toujours sur l’**axe vertical des ordonnées**.'
            },
            {
              type: 'svg',
              title: 'Figure — Courbe $\\mathcal{C}_f$ de $f(x) = x^2 - 4x + 3$ : lecture d’image et d’antécédents',
              caption: 'En bleu : lecture de l’image $f(2) = -1$ (on part de $x=2$ en abscisse). En vert : lecture des deux antécédents de $3$ (la droite horizontale $y=3$ coupe $\\mathcal{C}_f$ aux abscisses $x=0$ et $x=4$).',
              svg: '<svg viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;">' +
                '<!-- Grille légère : origine (95, 195), unité = 45px -->' +
                '<g stroke="#E2E8F0" stroke-width="1">' +
                '<line x1="50" y1="30" x2="50" y2="245"/><line x1="140" y1="30" x2="140" y2="245"/><line x1="185" y1="30" x2="185" y2="245"/><line x1="230" y1="30" x2="230" y2="245"/><line x1="275" y1="30" x2="275" y2="245"/><line x1="320" y1="30" x2="320" y2="245"/>' +
                '<line x1="35" y1="60" x2="370" y2="60"/><line x1="35" y1="105" x2="370" y2="105"/><line x1="35" y1="150" x2="370" y2="150"/><line x1="35" y1="240" x2="370" y2="240"/>' +
                '</g>' +
                '<!-- Axes -->' +
                '<line x1="35" y1="195" x2="375" y2="195" stroke="#0F172A" stroke-width="1.8"/>' +
                '<line x1="95" y1="248" x2="95" y2="22" stroke="#0F172A" stroke-width="1.8"/>' +
                '<polygon points="378,195 370,191 370,199" fill="#0F172A"/>' +
                '<polygon points="95,18 91,26 99,26" fill="#0F172A"/>' +
                '<!-- Graduations -->' +
                '<text x="82" y="211" font-family="system-ui, sans-serif" font-size="11" fill="#475569">0</text>' +
                '<text x="137" y="211" font-family="system-ui, sans-serif" font-size="11" fill="#475569">1</text>' +
                '<text x="182" y="211" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#1E3A8A">2</text>' +
                '<text x="227" y="211" font-family="system-ui, sans-serif" font-size="11" fill="#475569">3</text>' +
                '<text x="272" y="211" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#0F766E">4</text>' +
                '<text x="317" y="211" font-family="system-ui, sans-serif" font-size="11" fill="#475569">5</text>' +
                '<text x="75" y="154" font-family="system-ui, sans-serif" font-size="11" fill="#475569">1</text>' +
                '<text x="75" y="109" font-family="system-ui, sans-serif" font-size="11" fill="#475569">2</text>' +
                '<text x="75" y="64" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#0F766E">3</text>' +
                '<text x="69" y="244" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#1E3A8A">-1</text>' +
                '<text x="374" y="187" font-family="system-ui, sans-serif" font-size="12" font-style="italic" font-weight="700" fill="#0F172A">x</text>' +
                '<text x="103" y="29" font-family="system-ui, sans-serif" font-size="12" font-style="italic" font-weight="700" fill="#0F172A">y</text>' +
                '<!-- Parabole y = x^2 - 4x + 3 : points (x=-0.3 -> y=4.29), (0,3)->(95,60), (1,0)->(140,195), (2,-1)->(185,240), (3,0)->(230,195), (4,3)->(275,60), (4.3,4.29)->(288.5,2) -->' +
                '<path d="M 86 24 Q 185 456 284 24" fill="none" stroke="#1E3A8A" stroke-width="2.6"/>' +
                '<!-- Construction antécédents de 3 (vert) -->' +
                '<line x1="95" y1="60" x2="275" y2="60" stroke="#0F766E" stroke-width="1.9" stroke-dasharray="5 4"/>' +
                '<line x1="275" y1="60" x2="275" y2="195" stroke="#0F766E" stroke-width="1.9" stroke-dasharray="5 4"/>' +
                '<circle cx="95" cy="60" r="4.5" fill="#0F766E"/>' +
                '<circle cx="275" cy="60" r="4.5" fill="#0F766E"/>' +
                '<!-- Construction image de 2 (bleu) -->' +
                '<line x1="185" y1="195" x2="185" y2="240" stroke="#2563EB" stroke-width="1.9" stroke-dasharray="4 3"/>' +
                '<line x1="185" y1="240" x2="95" y2="240" stroke="#2563EB" stroke-width="1.9" stroke-dasharray="4 3"/>' +
                '<circle cx="185" cy="240" r="4.5" fill="#2563EB"/>' +
                '<!-- Légendes -->' +
                '<text x="292" y="45" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#1E3A8A">Cf</text>' +
                '<text x="290" y="96" font-family="system-ui, sans-serif" font-size="11.5" font-weight="600" fill="#0F766E">Antécédents de 3 :</text>' +
                '<text x="290" y="112" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#0F766E">x = 0 et x = 4</text>' +
                '<text x="210" y="246" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#2563EB">f(2) = -1</text>' +
                '</svg>'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Lecture graphique $\\neq$ démonstration exacte',
              content:
                'Au Brevet, une **lecture graphique** ne fournit jamais qu’une **valeur approchée** : lorsque la question demande « déterminer par le calcul » ou « prouver que le point appartient à $\\mathcal{C}_f$ », toute lecture sur le graphique rapporte $0$ point. De plus, ne jamais écrire $f(x) = 15$ à la place de $f(-2) = 15$ !'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — Penser « machine » et anticiper la Seconde',
              content:
                'Distinguez bien $f$ (la fonction, c’est-à-dire le procédé complet) et $f(x)$ (un nombre : l’image de $x$). En Seconde, vous étudierez les **tableaux de variations** et les **fonctions de référence** (carré, inverse, racine carrée, cube) en vous appuyant directement sur cette articulation entre formule algébrique et courbe représentative.'
            }
          ]
        }
      ],
      summary: [
        '$f(a) = b \\iff$ « $b$ est **l’image** de $a$ » $\\iff$ « $a$ est **un antécédent** de $b$ ».',
        'Calculer l’image de $a$ : substituer $x = a$ dans $f(x)$. Trouver les antécédents de $b$ : résoudre $f(x) = b$.',
        'Graphiquement : abscisse = antécédent ($x$), ordonnée = image ($y = f(x)$).',
        'Appartenance à $\\mathcal{C}_f$ : $A(x_A\\,;\\,y_A) \\in \\mathcal{C}_f \\iff f(x_A) = y_A$.'
      ]
    },

    {
      id: '3e-4',
      level: '3e',
      number: 4,
      title: 'Fonctions linéaires, fonctions affines et pourcentages d’évolution',
      subtitle: 'Droites du plan, coefficient directeur, taux d’accroissement et coefficients multiplicateurs',
      duration: '3h30 d’étude',
      prerequisites: [
        'Proportionnalité et pourcentages (6e-3)',
        'Notion de fonction (3e-3) et équations du 1er degré (4e-3)'
      ],
      objectives: [
        'Reconnaître une fonction linéaire ou affine, tracer sa droite représentative et lire ses paramètres $a$ et $b$',
        'Déterminer l’expression algébrique d’une fonction affine par le calcul à partir de deux images',
        'Modéliser les augmentations et diminutions en pourcentage par des fonctions linéaires (coefficients multiplicateurs)',
        'Calculer un taux global après évolutions successives ou retrouver une valeur initiale'
      ],
      agregIntro:
        'Les fonctions affines modélisent tous les phénomènes à taux de variation constant (tarifs avec abonnement, mouvements uniformes, conversions de températures), tandis que les fonctions linéaires unifient la proportionnalité et les pourcentages d’évolution. C’est l’un des chapitres les plus rentables du Brevet et un prérequis immédiat de la Seconde.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Fonctions linéaires et fonctions affines',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Fonction affine et fonction linéaire',
              content:
                'Soient $a$ et $b$ deux nombres réels fixés :\n- La fonction $f : x \\longmapsto ax + b$ est une **fonction affine**. Le nombre $a$ est son **coefficient directeur** (ou pente) et $b$ est son **ordonnée à l’origine** (car $f(0) = b$).\n- Cas particuliers :\n  - Si **$b = 0$**, $f(x) = ax$ est une **fonction linéaire** : elle modélise une situation de **proportionnalité** de coefficient $a$.\n  - Si **$a = 0$**, $f(x) = b$ est une **fonction constante**.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Représentation graphique et taux d’accroissement',
              badge: 'Exigible',
              content:
                '1. La représentation graphique d’une fonction affine $f(x) = ax + b$ est une **droite** passant par le point $(0\\,;\\,b)$ (et passant par l’**origine $O(0\\,;\\,0)$** si et seulement si elle est linéaire).\n   - Si $a > 0$, la droite « monte » ($f$ est croissante) ; si $a < 0$, elle « descend » ($f$ est décroissante) ; si $a = 0$, elle est horizontale.\n2. **Proportionnalité des accroissements** : pour tous réels distincts $x_1 \\neq x_2$ :\n$$a = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Formule du coefficient directeur $a$',
              exigible: true,
              content:
                'Soit $f(x) = ax + b$ et $x_1 \\neq x_2$. Calculons la différence des images :\n$$f(x_2) - f(x_1) = (ax_2 + b) - (ax_1 + b) = ax_2 - ax_1 = a(x_2 - x_1)$$\nComme $x_1 \\neq x_2$, on a $x_2 - x_1 \\neq 0$, et en divisant par $x_2 - x_1$ on obtient :\n$$a = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}$$'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Déterminer une fonction affine à partir de deux images',
              statement:
                'Déterminer l’expression de la fonction affine $f$ telle que $f(2) = 5$ et $f(6) = -7$.',
              solution:
                '$f$ est affine, donc de la forme $f(x) = ax + b$.\n1. **Calcul du coefficient directeur $a$** :\n$$a = \\frac{f(6) - f(2)}{6 - 2} = \\frac{-7 - 5}{4} = \\frac{-12}{4} = -3$$\nDonc $f(x) = -3x + b$.\n2. **Calcul de l’ordonnée à l’origine $b$** : on utilise l’égalité $f(2) = 5$ :\n$$-3 \\times 2 + b = 5 \\iff -6 + b = 5 \\iff b = 11$$\nAinsi **$f(x) = -3x + 11$**. *(Vérification : $f(6) = -3 \\times 6 + 11 = -7$ !)*'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Pourcentages d’évolution et coefficients multiplicateurs',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Coefficients multiplicateurs associés aux évolutions',
              badge: 'Clé Brevet',
              content:
                '- **Augmenter** une quantité $x$ de $t\\%$ revient à la multiplier par le coefficient multiplicateur **$1 + \\dfrac{t}{100}$** :\n$$x \\longmapsto \\left(1 + \\frac{t}{100}\\right) x$$\n- **Diminuer** une quantité $x$ de $t\\%$ revient à la multiplier par le coefficient multiplicateur **$1 - \\dfrac{t}{100}$** :\n$$x \\longmapsto \\left(1 - \\frac{t}{100}\\right) x$$\n\n**Évolutions successives** : le coefficient multiplicateur global est le **produit** des coefficients multiplicateurs successifs : $CM_{\\text{global}} = CM_1 \\times CM_2$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Factorisation d’une évolution',
              exigible: false,
              content:
                'Augmenter $x$ de $t\\%$, c’est ajouter $\\dfrac{t}{100}x$ à $x$ :\n$$x + \\frac{t}{100}x = x \\times 1 + x \\times \\frac{t}{100} = \\left(1 + \\frac{t}{100}\\right)x$$\nMême factorisation avec le signe $-$ pour une diminution.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Retrouver un prix initial et enchaîner deux évolutions',
              statement:
                '1. Après une baisse de $20\\%$, un ordinateur coûte $680$ €. Quel était son prix initial ?\n2. Un article subit une hausse de $20\\%$ suivie d’une baisse de $20\\%$. Quel est le pourcentage d’évolution global ?',
              solution:
                '1. Diminuer de $20\\%$ revient à multiplier par $CM = 1 - \\dfrac{20}{100} = 0{,}8$.\nSoit $x$ le prix initial : $0{,}8x = 680 \\implies x = \\dfrac{680}{0{,}8} = 850$.\nLe prix initial était de **$850$ €**.\n\n2. Le coefficient multiplicateur de $+20\\%$ est $1{,}2$, celui de $-20\\%$ est $0{,}8$. Le coefficient multiplicateur global vaut :\n$$CM_{\\text{global}} = 1{,}2 \\times 0{,}8 = 0{,}96 = 1 - 0{,}04 = 1 - \\frac{4}{100}$$\nL’article a donc subi une **baisse globale de $4\\%$** !'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — On n’additionne JAMAIS deux pourcentages d’évolution !',
              content:
                'Une hausse de $20\\%$ suivie d’une baisse de $20\\%$ ne ramène **pas** au prix de départ (la baisse de $20\\%$ s’applique sur un prix plus grand !). De même, pour annuler une baisse de $20\\%$, on **divise** par $0{,}8$ (ce qui revient à multiplier par $1{,}25$, soit $+25\\%$, et **surtout pas** $+20\\%$ !).'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — Vers la dérivée et les suites géométriques',
              content:
                'La formule $a = \\dfrac{f(x_2)-f(x_1)}{x_2-x_1}$ est le **taux de variation** de $f$ : en Première, la limite de ce quotient définira le **nombre dérivé** $f\'(x_0)$ (pente de la tangente) ! Quant aux coefficients multiplicateurs répétés $n$ fois ($u_n = u_0 \\times q^n$), ils donneront les **suites géométriques**.'
            }
          ]
        }
      ],
      summary: [
        'Affine : $f(x) = ax + b$ (droite d’ordonnée à l’origine $b$, pente $a = \\dfrac{f(x_2)-f(x_1)}{x_2-x_1}$). Linéaire : $b = 0$, droite passant par $O$.',
        'Augmenter de $t\\% \\iff \\times\\left(1 + \\dfrac{t}{100}\\right)$ ; diminuer de $t\\% \\iff \\times\\left(1 - \\dfrac{t}{100}\\right)$.',
        'Pour retrouver la valeur initiale après une évolution, **diviser** par le coefficient multiplicateur.',
        'Évolutions successives : **multiplier** les coefficients multiplicateurs (jamais additionner les taux !).'
      ]
    },

    {
      id: '3e-5',
      level: '3e',
      number: 5,
      title: 'Théorème de Thalès (configuration papillon incluse), réciproque et homothéties',
      subtitle: 'Calculs de longueurs, preuve de parallélisme avec ordre des points et dilatations du plan',
      duration: '4h d’étude',
      prerequisites: [
        'Théorème de Thalès emboîté et triangles semblables (4e-5)',
        'Produits en croix et égalité de fractions (5e-3)'
      ],
      objectives: [
        'Appliquer le théorème direct de Thalès aussi bien en configuration emboîtée qu’en configuration papillon',
        'Rédiger impeccablement la réciproque et la contraposée de Thalès en vérifiant l’ordre d’alignement',
        'Construire l’image d’une figure par une homothétie de rapport positif ou négatif et connaître ses effets sur longueurs et aires'
      ],
      agregIntro:
        'En 3e, le théorème de Thalès prend sa pleine dimension : il s’étend à la **configuration papillon**, se dote de sa **réciproque** (outil majeur pour prouver que deux droites sont parallèles) et s’interprète géométriquement par une nouvelle transformation fondamentale : l’**homothétie**.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Théorème direct de Thalès : les deux configurations',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Théorème de Thalès (énoncé complet de 3e)',
              badge: 'Exigible',
              content:
                'Soient deux droites **$(BM)$** et **$(CN)$** sécantes en un point $A$ (distinct de $B, M, C, N$).\nSi les droites **$(BC)$ et $(MN)$ sont parallèles**, alors :\n$$\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$$'
            },
            {
              type: 'svg',
              title: 'Figure — Les deux configurations de Thalès : emboîtée et papillon',
              caption: 'Dans les deux cas, $(BM)$ et $(CN)$ sont sécantes en $A$ et $(MN) \\parallel (BC)$ : les triangles $AMN$ et $ABC$ ont leurs côtés proportionnels ($\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$).',
              svg: '<svg viewBox="0 0 460 215" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;">' +
                '<!-- GAUCHE : Configuration emboîtée -->' +
                '<text x="40" y="22" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#1E3A8A">1. Triangles emboîtés</text>' +
                '<polygon points="105,40 35,180 195,180" fill="#F8FAFC" stroke="#0F172A" stroke-width="2"/>' +
                '<line x1="65" y1="120" x2="156.5" y2="120" stroke="#0F766E" stroke-width="2.6"/>' +
                '<line x1="35" y1="180" x2="195" y2="180" stroke="#0F766E" stroke-width="2.6"/>' +
                '<circle cx="105" cy="40" r="3.8" fill="#0F172A"/>' +
                '<circle cx="65" cy="120" r="3.8" fill="#0F766E"/>' +
                '<circle cx="156.5" cy="120" r="3.8" fill="#0F766E"/>' +
                '<circle cx="35" cy="180" r="3.8" fill="#0F172A"/>' +
                '<circle cx="195" cy="180" r="3.8" fill="#0F172A"/>' +
                '<text x="100" y="34" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#0F172A">A</text>' +
                '<text x="46" y="122" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#0F766E">M</text>' +
                '<text x="163" y="122" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#0F766E">N</text>' +
                '<text x="20" y="192" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#0F172A">B</text>' +
                '<text x="199" y="192" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#0F172A">C</text>' +
                '<text x="64" y="204" font-family="system-ui, sans-serif" font-size="11.5" fill="#475569">Homothétie de rapport k &gt; 0</text>' +
                '<!-- Séparateur -->' +
                '<line x1="230" y1="16" x2="230" y2="205" stroke="#E2E8F0" stroke-width="1.4" stroke-dasharray="4 4"/>' +
                '<!-- DROITE : Configuration papillon -->' +
                '<text x="275" y="22" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#1E3A8A">2. Configuration papillon</text>' +
                '<!-- Centre A = (340, 100) ; M=(298,48), N=(376,48) ; B=(403,178), C=(286,178) : vect AM=(-42,-52), AB=(+63,+78) = -1.5 AM ; AN=(+36,-52), AC=(-54,+78) = -1.5 AN -->' +
                '<polygon points="340,100 298,48 376,48" fill="#EFF6FF" stroke="#0F172A" stroke-width="2"/>' +
                '<polygon points="340,100 403,178 286,178" fill="#F8FAFC" stroke="#0F172A" stroke-width="2"/>' +
                '<line x1="298" y1="48" x2="376" y2="48" stroke="#0F766E" stroke-width="2.6"/>' +
                '<line x1="286" y1="178" x2="403" y2="178" stroke="#0F766E" stroke-width="2.6"/>' +
                '<circle cx="340" cy="100" r="4" fill="#1E3A8A"/>' +
                '<circle cx="298" cy="48" r="3.8" fill="#0F766E"/>' +
                '<circle cx="376" cy="48" r="3.8" fill="#0F766E"/>' +
                '<circle cx="403" cy="178" r="3.8" fill="#0F172A"/>' +
                '<circle cx="286" cy="178" r="3.8" fill="#0F172A"/>' +
                '<text x="351" y="104" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#1E3A8A">A</text>' +
                '<text x="281" y="47" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#0F766E">M</text>' +
                '<text x="382" y="47" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#0F766E">N</text>' +
                '<text x="270" y="191" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#0F172A">C</text>' +
                '<text x="408" y="191" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#0F172A">B</text>' +
                '<text x="275" y="204" font-family="system-ui, sans-serif" font-size="11.5" fill="#475569">Homothétie de rapport k &lt; 0</text>' +
                '</svg>'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Configuration papillon (type Brevet)',
              statement:
                'Les droites $(BM)$ et $(CN)$ sont sécantes en $A$ avec $A \\in [BM]$ et $A \\in [CN]$. On sait que $(MN) \\parallel (BC)$, $AM = 4\\text{ cm}$, $AB = 6\\text{ cm}$, $AC = 7{,}5\\text{ cm}$ et $BC = 9\\text{ cm}$. Calculer $AN$ et $MN$.',
              solution:
                'Les droites $(BM)$ et $(CN)$ sont sécantes en $A$ et les droites $(MN)$ et $(BC)$ sont parallèles.\nD’après le **théorème de Thalès**, on a :\n$$\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$$\nEn remplaçant par les données :\n$$\\frac{4}{6} = \\frac{AN}{7{,}5} = \\frac{MN}{9}$$\n- **Calcul de $AN$** : $AN = \\dfrac{4 \\times 7{,}5}{6} = \\dfrac{30}{6} = 5\\text{ cm}$.\n- **Calcul de $MN$** : $MN = \\dfrac{4 \\times 9}{6} = \\dfrac{36}{6} = 6\\text{ cm}$.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Réciproque et contraposée du théorème de Thalès',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorèmes — Réciproque et contraposée de Thalès',
              badge: 'Clé Brevet',
              content:
                'Soient deux droites $(BM)$ et $(CN)$ sécantes en $A$ :\n- **Réciproque** : Si **les points $A, B, M$ d’une part et $A, C, N$ d’autre part sont alignés dans le même ordre**, ET si **$\\dfrac{AM}{AB} = \\dfrac{AN}{AC}$**, alors les droites **$(MN)$ et $(BC)$ sont parallèles**.\n- **Contraposée** : Si $\\dfrac{AM}{AB} \\neq \\dfrac{AN}{AC}$, alors les droites $(MN)$ et $(BC)$ ne sont **pas parallèles**.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Rédaction modèle Brevet (réciproque et contraposée)',
              statement:
                'Les droites $(BM)$ et $(CN)$ sont sécantes en $A$ de sorte que $A, M, B$ et $A, N, C$ soient alignés dans le même ordre.\n1. Cas 1 : $AM = 4{,}2$, $AB = 7$, $AN = 5{,}4$ et $AC = 9$. Les droites $(MN)$ et $(BC)$ sont-elles parallèles ?\n2. Cas 2 : $AM = 5$, $AB = 8$, $AN = 7$ et $AC = 11$. Les droites $(MN)$ et $(BC)$ sont-elles parallèles ?',
              solution:
                '1. Calculons **séparément** les deux rapports :\n- **D’une part** : $\\dfrac{AM}{AB} = \\dfrac{4{,}2}{7} = 0{,}6$ (exact).\n- **D’autre part** : $\\dfrac{AN}{AC} = \\dfrac{5{,}4}{9} = 0{,}6$ (exact).\nOn constate que $\\dfrac{AM}{AB} = \\dfrac{AN}{AC}$. De plus, les points $A, M, B$ et $A, N, C$ sont **alignés dans le même ordre**.\nD’après la **réciproque du théorème de Thalès**, les droites **$(MN)$ et $(BC)$ sont parallèles**.\n\n2. Comparons les fractions exactes $\\dfrac{5}{8}$ et $\\dfrac{7}{11}$ par **produits en croix** :\n- **D’une part** : $5 \\times 11 = 55$.\n- **D’autre part** : $8 \\times 7 = 56$.\nComme $55 \\neq 56$, on a $\\dfrac{AM}{AB} \\neq \\dfrac{AN}{AC}$.\nD’après la **contraposée du théorème de Thalès**, les droites $(MN)$ et $(BC)$ ne sont **pas parallèles**.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — L’ordre des points et les arrondis !',
              content:
                '1. **Jamais d’arrondi dans la réciproque** : $\\dfrac{5}{8} = 0{,}625 \\approx 0{,}6$ et $\\dfrac{7}{11} \\approx 0{,}636 \\approx 0{,}6$, pourtant $\\dfrac{5}{8} \\neq \\dfrac{7}{11}$ ! Comparez toujours par **fractions irréductibles** ou **produits en croix**.\n2. **L’ordre d’alignement est obligatoire** : si $M$ est entre $A$ et $B$ mais $A$ est entre $N$ et $C$, les rapports peuvent être égaux sans que $(MN)$ et $(BC)$ soient parallèles !'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Homothéties du plan',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Homothétie de centre $O$ et de rapport $k \\neq 0$',
              content:
                'Transformer un point $M$ par l’**homothétie** de centre $O$ et de rapport $k \\neq 0$, c’est construire l’unique point $M\'$ tel que $O, M, M\'$ sont alignés, $OM\' = |k| \\times OM$, et :\n- si **$k > 0$**, $M\'$ est du **même côté** de $O$ que $M$ (on retrouve la configuration emboîtée) ;\n- si **$k < 0$**, $M\'$ est de l’**autre côté** de $O$ par rapport à $M$ (configuration papillon : la figure est retournée d’un demi-tour).\n*Cas particuliers* : $k = 1$ laisse tout point invariant ; **$k = -1$** est exactement la **symétrie centrale** de centre $O$.'
            },
            {
              type: 'property',
              title: 'Propriété — Effets d’une homothétie de rapport $k$',
              content:
                'Une homothétie de rapport $k \\neq 0$ **conserve** l’alignement, les mesures d’angles et le parallélisme (l’image d’une droite est une droite parallèle). De plus :\n- les **longueurs** (et périmètres) sont multipliées par **$|k|$** (agrandissement si $|k| > 1$, réduction si $0 < |k| < 1$) ;\n- les **aires** sont multipliées par **$k^2$**.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — Le lien avec les vecteurs de Seconde',
              content:
                'En Seconde, la définition un peu longue de l’homothétie (distinction $k > 0$ et $k < 0$) se condensera en une unique équation vectorielle d’une élégance saisissante : **$\\overrightarrow{OM\'} = k\\,\\overrightarrow{OM}$** !'
            }
          ]
        }
      ],
      summary: [
        'Thalès direct (emboîté ou papillon) : $(BM)$ et $(CN)$ sécantes en $A$ et $(MN) \\parallel (BC) \\implies \\dfrac{AM}{AB} = \\dfrac{AN}{AC} = \\dfrac{MN}{BC}$.',
        'Réciproque : calculs **séparés en valeurs exactes** + vérifier que les points sont **alignés dans le même ordre**.',
        'Contraposée : rapports inégaux $\\implies$ droites non parallèles.',
        'Homothétie de rapport $k$ : conserve angles et parallélisme, multiplie longueurs par $|k|$ et aires par $k^2$ ($k < 0$ retourne la figure).'
      ]
    },

    {
      id: '3e-6',
      level: '3e',
      number: 6,
      title: 'Trigonométrie dans le triangle rectangle et relations fondamentales',
      subtitle: 'Cosinus, sinus, tangente, relation $\\cos^2 + \\sin^2 = 1$, valeurs remarquables et résolution',
      duration: '3h30 d’étude',
      prerequisites: [
        'Cosinus d’un angle aigu (4e-5)',
        'Théorème de Pythagore (4e-4) et calcul fractionnaire'
      ],
      objectives: [
        'Identifier sans hésitation l’hypoténuse, le côté opposé et le côté adjacent à un angle aigu',
        'Choisir et appliquer $\\cos$, $\\sin$ ou $\\tan$ pour calculer une longueur ou un angle au Brevet',
        'Démontrer et exploiter les deux identités trigonométriques $\\cos^2\\alpha + \\sin^2\\alpha = 1$ et $\\tan\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha}$',
        'Connaître les valeurs remarquables de $30^\\circ, 45^\\circ$ et $60^\\circ$'
      ],
      agregIntro:
        'La trigonométrie complète le théorème de Pythagore : là où Pythagore relie uniquement les trois côtés d’un triangle rectangle, le trio $(\\cos, \\sin, \\tan)$ crée un pont exact entre **longueurs** et **angles**. Les deux relations fondamentales de ce chapitre vous accompagneront sans interruption jusqu’aux concours post-bac.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Définitions du cosinus, du sinus et de la tangente',
          blocks: [
            {
              type: 'svg',
              title: 'Figure — Repérage des côtés par rapport à l’angle aigu $\\alpha = \\widehat{ABC}$',
              caption: 'Dans le triangle $ABC$ rectangle en $A$, l’hypoténuse $[BC]$ est face à l’angle droit ; par rapport à $\\alpha = \\widehat{ABC}$, $[AB]$ est le côté adjacent et $[AC]$ est le côté opposé.',
              svg: '<svg viewBox="0 0 420 210" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;">' +
                '<polygon points="70,165 330,165 70,40" fill="#F8FAFC" stroke="#0F172A" stroke-width="2.2"/>' +
                '<!-- Coloration des 3 côtés -->' +
                '<line x1="70" y1="165" x2="330" y2="165" stroke="#1E3A8A" stroke-width="3"/>' +
                '<line x1="70" y1="40" x2="70" y2="165" stroke="#0F766E" stroke-width="3"/>' +
                '<line x1="70" y1="40" x2="330" y2="165" stroke="#B45309" stroke-width="3"/>' +
                '<!-- Angle droit en A -->' +
                '<polyline points="70,149 86,149 86,165" fill="none" stroke="#0F172A" stroke-width="1.8"/>' +
                '<!-- Arc d’angle alpha en B -->' +
                '<path d="M 284 165 A 46 46 0 0 1 288.5 145" fill="rgba(30,58,138,0.16)" stroke="#1E3A8A" stroke-width="2"/>' +
                '<!-- Sommets -->' +
                '<circle cx="70" cy="165" r="4" fill="#0F172A"/>' +
                '<circle cx="330" cy="165" r="4" fill="#0F172A"/>' +
                '<circle cx="70" cy="40" r="4" fill="#0F172A"/>' +
                '<!-- Labels -->' +
                '<text x="52" y="178" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#0F172A">A</text>' +
                '<text x="338" y="178" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#0F172A">B</text>' +
                '<text x="52" y="38" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#0F172A">C</text>' +
                '<text x="267" y="156" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#1E3A8A">α</text>' +
                '<text x="155" y="187" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#1E3A8A">Côté adjacent à α</text>' +
                '<text x="10" y="100" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#0F766E">Opposé</text>' +
                '<text x="18" y="116" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#0F766E">à α</text>' +
                '<text x="208" y="88" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#B45309">Hypoténuse</text>' +
                '</svg>'
            },
            {
              type: 'definition',
              title: 'Définition — Cosinus, sinus et tangente (moyen mnémotechnique CAH-SOH-TOA)',
              content:
                'Dans un triangle $ABC$ **rectangle en $A$**, pour l’angle aigu $\\alpha = \\widehat{ABC}$ :\n$$\\cos(\\alpha) = \\frac{\\text{côté adjacent}}{\\text{hypoténuse}} = \\frac{AB}{BC} \\quad ; \\quad \\sin(\\alpha) = \\frac{\\text{côté opposé}}{\\text{hypoténuse}} = \\frac{AC}{BC} \\quad ; \\quad \\tan(\\alpha) = \\frac{\\text{côté opposé}}{\\text{côté adjacent}} = \\frac{AC}{AB}$$\nPour tout angle aigu ($0^\\circ < \\alpha < 90^\\circ$) : $0 < \\cos(\\alpha) < 1$, $0 < \\sin(\\alpha) < 1$ et $\\tan(\\alpha) > 0$.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Relations trigonométriques fondamentales et valeurs remarquables',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Les deux identités trigonométriques fondamentales',
              badge: 'Exigible',
              content:
                'Pour tout angle aigu $\\alpha$ :\n$$\\cos^2(\\alpha) + \\sin^2(\\alpha) = 1 \\qquad \\text{et} \\qquad \\tan(\\alpha) = \\frac{\\sin(\\alpha)}{\\cos(\\alpha)}$$\n*(Rappel de notation : $\\cos^2(\\alpha)$ signifie $\\big(\\cos(\\alpha)\\big)^2$.)*'
            },
            {
              type: 'proof',
              title: 'Démonstration exigible — Preuve de $\\cos^2(\\alpha) + \\sin^2(\\alpha) = 1$ et de $\\tan(\\alpha) = \\dfrac{\\sin(\\alpha)}{\\cos(\\alpha)}$',
              exigible: true,
              content:
                'Soit $ABC$ un triangle rectangle en $A$ avec $\\alpha = \\widehat{ABC}$.\n\n1. **Première relation** : calculons la somme des carrés du cosinus et du sinus :\n$$\\cos^2(\\alpha) + \\sin^2(\\alpha) = \\left(\\frac{AB}{BC}\\right)^2 + \\left(\\frac{AC}{BC}\\right)^2 = \\frac{AB^2 + AC^2}{BC^2}$$\nOr, d’après le **théorème de Pythagore** dans $ABC$ rectangle en $A$, on a $AB^2 + AC^2 = BC^2$. Donc :\n$$\\cos^2(\\alpha) + \\sin^2(\\alpha) = \\frac{BC^2}{BC^2} = 1$$\n\n2. **Seconde relation** : divisons $\\sin(\\alpha)$ par $\\cos(\\alpha)$ :\n$$\\frac{\\sin(\\alpha)}{\\cos(\\alpha)} = \\frac{AC}{BC} \\div \\frac{AB}{BC} = \\frac{AC}{BC} \\times \\frac{BC}{AB} = \\frac{AC}{AB} = \\tan(\\alpha)$$'
            },
            {
              type: 'property',
              title: 'Propriété — Valeurs exactes remarquables (passerelle Seconde)',
              content:
                'À partir d’un carré de côté $1$ coupé selon sa diagonale ($45^\\circ$) et d’un triangle équilatéral de côté $1$ coupé selon sa hauteur ($30^\\circ$ et $60^\\circ$) :\n- **$30^\\circ$** : $\\sin(30^\\circ) = \\dfrac{1}{2}$, $\\cos(30^\\circ) = \\dfrac{\\sqrt{3}}{2}$, $\\tan(30^\\circ) = \\dfrac{\\sqrt{3}}{3}$.\n- **$45^\\circ$** : $\\sin(45^\\circ) = \\cos(45^\\circ) = \\dfrac{\\sqrt{2}}{2}$, $\\tan(45^\\circ) = 1$.\n- **$60^\\circ$** : $\\sin(60^\\circ) = \\dfrac{\\sqrt{3}}{2}$, $\\cos(60^\\circ) = \\dfrac{1}{2}$, $\\tan(60^\\circ) = \\sqrt{3}$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Calcul exact sans calculatrice grâce aux identités',
              statement:
                'Soit $\\alpha$ un angle aigu tel que $\\cos(\\alpha) = \\dfrac{3}{5}$. Calculer les **valeurs exactes** de $\\sin(\\alpha)$ et $\\tan(\\alpha)$.',
              solution:
                '1. D’après la relation $\\cos^2(\\alpha) + \\sin^2(\\alpha) = 1$ :\n$$\\sin^2(\\alpha) = 1 - \\cos^2(\\alpha) = 1 - \\left(\\frac{3}{5}\\right)^2 = 1 - \\frac{9}{25} = \\frac{16}{25}$$\nComme $\\alpha$ est un angle aigu, $\\sin(\\alpha) > 0$, donc **$\\sin(\\alpha) = \\sqrt{\\dfrac{16}{25}} = \\dfrac{4}{5}$**.\n\n2. D’après la relation $\\tan(\\alpha) = \\dfrac{\\sin(\\alpha)}{\\cos(\\alpha)}$ :\n$$\\tan(\\alpha) = \\frac{4/5}{3/5} = \\frac{4}{5} \\times \\frac{5}{3} = \\frac{4}{3}$$'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Méthode de résolution au Brevet',
          blocks: [
            {
              type: 'method',
              title: 'Méthode — Choisir la bonne formule trigonométrique en 3 secondes',
              steps: [
                'Vérifier et **écrire** que le triangle est **rectangle** en tel sommet.',
                'Repérer les **deux côtés** impliqués (celui qu’on connaît et celui qu’on cherche) par rapport à l’angle aigu concerné.',
                'Choisir **CAH** (Adj/Hyp), **SOH** (Opp/Hyp) ou **TOA** (Opp/Adj), écrire la formule avec les lettres de la figure, puis isoler l’inconnue (ou utiliser $\\arccos, \\arcsin, \\arctan$ pour un angle).'
              ]
            },
            {
              type: 'example',
              title: 'Exemple résolu — Pente d’une rampe d’accès (type Brevet)',
              statement:
                'Une rampe d’accès droite franchit un dénivelé vertical $AC = 0{,}45\\text{ m}$ sur une longueur horizontale $AB = 6\\text{ m}$ (triangle $ABC$ rectangle en $A$).\n1. Calculer la mesure de l’angle d’inclinaison $\\widehat{ABC}$ au dixième de degré près.\n2. Une norme impose que cet angle ne dépasse pas $5^\\circ$. La rampe est-elle conforme ?',
              solution:
                '1. Dans le triangle $ABC$ **rectangle en $A$**, on connaît le côté opposé $AC$ et le côté adjacent $AB$ à l’angle $\\widehat{ABC}$. On utilise donc la **tangente** :\n$$\\tan\\left(\\widehat{ABC}\\right) = \\frac{AC}{AB} = \\frac{0{,}45}{6} = 0{,}075$$\nÀ la calculatrice réglée en degrés :\n$$\\widehat{ABC} = \\arctan(0{,}075) \\approx 4{,}289^\\circ \\approx 4{,}3^\\circ$$\n2. Comme $4{,}3^\\circ \\le 5^\\circ$, la rampe est **conforme à la norme**.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Arrondis intermédiaires et mode Degrés',
              content:
                '- Ne jamais écrire $\\sin(30^\\circ) = 0{,}5$ si la calculatrice affiche $-0{,}988$ : c’est le signal d’alerte qu’elle est en mode **Radians** !\n- Pour un angle de $45^\\circ$, $\\tan(45^\\circ) = 1$, mais si vous trouvez $\\cos(\\alpha) = 1{,}4$ ou $\\sin(\\alpha) = 1{,}2$, c’est **impossible** ($0 < \\cos, \\sin < 1$) : vous avez inversé numérateur et dénominateur !'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — Vers le cercle trigonométrique en Seconde et Première',
              content:
                'En Seconde et en Première, les angles ne seront plus limités à $]0^\\circ\\,;\\,90^\\circ[$ : on placera un point $M(\\cos x\\,;\\,\\sin x)$ sur le **cercle de rayon $1$**, où l’identité $\\cos^2 x + \\sin^2 x = 1$ exprimera simplement que $OM^2 = 1$, et la tangente s’interprétera comme la pente d’une droite !'
            }
          ]
        }
      ],
      summary: [
        'Dans un triangle rectangle : $\\cos = \\dfrac{\\text{Adj}}{\\text{Hyp}}$, $\\sin = \\dfrac{\\text{Opp}}{\\text{Hyp}}$, $\\tan = \\dfrac{\\text{Opp}}{\\text{Adj}}$ (**CAH-SOH-TOA**).',
        'Relations fondamentales (à savoir démontrer) : $\\cos^2(\\alpha) + \\sin^2(\\alpha) = 1$ et $\\tan(\\alpha) = \\dfrac{\\sin(\\alpha)}{\\cos(\\alpha)}$.',
        'Toujours : $0 < \\cos(\\alpha) < 1$ et $0 < \\sin(\\alpha) < 1$ pour un angle aigu.',
        'Calculatrice impérativement en mode **Degrés** ; utiliser $\\arccos, \\arcsin, \\arctan$ pour trouver un angle.'
      ]
    },

    {
      id: '3e-7',
      level: '3e',
      number: 7,
      title: 'Géométrie dans l’espace : sphère, boule, sections planes et agrandissement-réduction',
      subtitle: 'Aire de la sphère, volume de la boule, sections par un plan et loi $k, k^2, k^3$',
      duration: '3h30 d’étude',
      prerequisites: [
        'Volumes du pavé droit, prisme, cylindre, pyramide et cône (6e–4e)',
        'Théorème de Pythagore (4e-4) et théorème de Thalès (3e-5)'
      ],
      objectives: [
        'Distinguer sphère et boule, repérer un point sur le globe terrestre (latitude, longitude) et calculer aire et volume',
        'Identifier la nature et les dimensions de la section plane d’un solide usuel (notamment sphère, cône et pyramide)',
        'Appliquer la loi d’agrandissement-réduction : longueurs $\\times k$, aires $\\times k^2$, volumes $\\times k^3$'
      ],
      agregIntro:
        'La géométrie dans l’espace en 3e combine élégamment les grands théorèmes plans (Pythagore dans la section d’une sphère, Thalès dans la section d’un cône ou d’une pyramide) et la puissante loi d’échelle $(k, k^2, k^3)$. C’est un terrain de prédilection des problèmes de synthèse du Brevet.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Sphère, boule et repérage sur la Terre',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Sphère, boule et coordonnées géographiques',
              content:
                'Soient $O$ un point de l’espace et $R > 0$ :\n- La **sphère** de centre $O$ et de rayon $R$ est la **surface** formée des points $M$ tels que $OM = R$.\n- La **boule** de centre $O$ et de rayon $R$ est le **solide plein** formé des points $M$ tels que $OM \\le R$.\n- Un **grand cercle** a pour centre $O$ et pour rayon $R$ (comme l’équateur et les méridiens sur la Terre).\n\nSur le globe terrestre, tout lieu est repéré par sa **latitude** (angle Nord ou Sud par rapport à l’équateur, de $0^\\circ$ à $90^\\circ$) et sa **longitude** (angle Est ou Ouest par rapport au méridien de Greenwich, de $0^\\circ$ à $180^\\circ$).'
            },
            {
              type: 'theorem',
              title: 'Propriété — Aire de la sphère et volume de la boule',
              badge: 'Exigible',
              content:
                'Pour une sphère et une boule de rayon $R$ :\n$$\\mathcal{A}_{\\text{sphère}} = 4\\pi R^2 \\qquad \\text{et} \\qquad \\mathcal{V}_{\\text{boule}} = \\frac{4}{3}\\pi R^3$$'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Sections planes des solides usuels',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Nature des sections par un plan',
              content:
                '- **Pavé droit** : la section par un plan parallèle à une face ou à une arête est un **rectangle**.\n- **Cylindre de révolution** : par un plan perpendiculaire à l’axe, c’est un **disque** identique aux bases ; par un plan parallèle à l’axe, c’est un **rectangle**.\n- **Pyramide ou cône** : la section par un plan **parallèle à la base** est une **réduction de la base** (polygone semblable pour une pyramide, disque réduit pour un cône).\n- **Sphère** de centre $O$ et de rayon $R$ coupée par un plan situé à la distance $d = OH < R$ du centre $O$ : la section est un **cercle** de centre $H$ et de rayon $r$ vérifiant le théorème de Pythagore dans le triangle $OHM$ rectangle en $H$ :\n$$OH^2 + r^2 = R^2 \\implies r = \\sqrt{R^2 - OH^2}$$'
            },
            {
              type: 'svg',
              title: 'Figure — Section d’une sphère par un plan et triangle rectangle $OHM$',
              caption: 'Le plan coupe la sphère de centre $O$ et de rayon $R$ selon un cercle de centre $H$ et de rayon $r = HM$. Le triangle $OHM$ étant rectangle en $H$, on a $OH^2 + HM^2 = OM^2$, soit $d^2 + r^2 = R^2$.',
              svg: '<svg viewBox="0 0 420 245" xmlns="http://www.w3.org/2000/svg" style="background:#ffffff;border-radius:8px;">' +
                '<!-- Grand cercle contour sphère : centre O=(210, 130), R=95 -->' +
                '<circle cx="210" cy="130" r="95" fill="#F8FAFC" stroke="#0F172A" stroke-width="2.2"/>' +
                '<!-- Équateur en pointillés -->' +
                '<ellipse cx="210" cy="130" rx="95" ry="22" fill="none" stroke="#94A3B8" stroke-width="1.3" stroke-dasharray="5 4"/>' +
                '<!-- Plan de coupe à y = 78 (d = 52, r = sqrt(95^2 - 52^2) ≈ 79.5) -->' +
                '<polygon points="95,94 140,62 325,62 280,94" fill="rgba(15,118,110,0.08)" stroke="#94A3B8" stroke-width="1.2"/>' +
                '<!-- Cercle de section -->' +
                '<ellipse cx="210" cy="78" rx="79.5" ry="18" fill="rgba(15,118,110,0.16)" stroke="#0F766E" stroke-width="2.2"/>' +
                '<!-- Triangle rectangle OHM : O=(210,130), H=(210,78), M=(289.5,78) -->' +
                '<polygon points="210,130 210,78 289.5,78" fill="rgba(30,58,138,0.12)" stroke="none"/>' +
                '<line x1="210" y1="130" x2="210" y2="78" stroke="#1E3A8A" stroke-width="2.4"/>' +
                '<line x1="210" y1="78" x2="289.5" y2="78" stroke="#0F766E" stroke-width="2.4"/>' +
                '<line x1="210" y1="130" x2="289.5" y2="78" stroke="#B45309" stroke-width="2.4"/>' +
                '<!-- Angle droit en H -->' +
                '<polyline points="210,90 222,90 222,78" fill="none" stroke="#1E3A8A" stroke-width="1.7"/>' +
                '<!-- Points -->' +
                '<circle cx="210" cy="130" r="4" fill="#0F172A"/>' +
                '<circle cx="210" cy="78" r="4" fill="#1E3A8A"/>' +
                '<circle cx="289.5" cy="78" r="4" fill="#0F766E"/>' +
                '<!-- Labels -->' +
                '<text x="193" y="141" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#0F172A">O</text>' +
                '<text x="193" y="74" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#1E3A8A">H</text>' +
                '<text x="296" y="77" font-family="system-ui, sans-serif" font-size="14" font-weight="700" fill="#0F766E">M</text>' +
                '<text x="194" y="110" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#1E3A8A">d</text>' +
                '<text x="246" y="72" font-family="system-ui, sans-serif" font-size="12.5" font-weight="700" fill="#0F766E">r</text>' +
                '<text x="255" y="116" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#B45309">R</text>' +
                '<text x="115" y="238" font-family="system-ui, sans-serif" font-size="12" fill="#475569">Triangle OHM rectangle en H  ⇒  d² + r² = R²</text>' +
                '</svg>'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Section d’une sphère',
              statement:
                'Une boule de pétanque de centre $O$ et de rayon $R = 3{,}7\\text{ cm}$ est coupée par un plan à une distance $OH = 1{,}2\\text{ cm}$ de son centre. Calculer le rayon exact et arrondi au millimètre de la section.',
              solution:
                'La section d’une sphère par un plan est un **cercle** de centre $H$ et de rayon $r = HM$ (où $M$ est un point du cercle de section, donc $OM = R = 3{,}7\\text{ cm}$).\nLe triangle $OHM$ est **rectangle en $H$**. D’après le théorème de Pythagore :\n$$\\begin{aligned} OM^2 &= OH^2 + HM^2 \\\\ HM^2 &= 3{,}7^2 - 1{,}2^2 = 13{,}69 - 1{,}44 = 12{,}25 \\end{aligned}$$\nComme $HM > 0$, on obtient exactement **$r = HM = \\sqrt{12{,}25} = 3{,}5\\text{ cm}$**.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Agrandissement et réduction : effets sur les longueurs, aires et volumes',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Loi d’agrandissement-réduction ($k, k^2, k^3$)',
              badge: 'Exigible',
              content:
                'Lors d’un **agrandissement** ($k > 1$) ou d’une **réduction** ($0 < k < 1$) de rapport $k > 0$ :\n- les **angles** sont **conservés** ;\n- les **longueurs** (et périmètres) sont multipliées par **$k$** ;\n- les **aires** sont multipliées par **$k^2$** ;\n- les **volumes** sont multipliés par **$k^3$**.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Volume d’un cône réduit et d’un tronc de cône (type Brevet)',
              statement:
                'Un grand cône de hauteur $H = 12\\text{ cm}$ a un volume $\\mathcal{V} = 216\\text{ cm}^3$. On le coupe par un plan parallèle à sa base situé à $4\\text{ cm}$ du sommet.\n1. Quel est le rapport de réduction $k$ du petit cône ?\n2. En déduire le volume du petit cône, puis le volume du tronc de cône restant.',
              solution:
                '1. Le petit cône a pour hauteur $h = 4\\text{ cm}$ contre $H = 12\\text{ cm}$ pour le grand cône. Le rapport de réduction vaut :\n$$k = \\frac{h}{H} = \\frac{4}{12} = \\frac{1}{3}$$\n2. Les volumes étant multipliés par **$k^3$**, le volume du petit cône est :\n$$\\mathcal{V}_{\\text{petit}} = k^3 \\times \\mathcal{V} = \\left(\\frac{1}{3}\\right)^3 \\times 216 = \\frac{1}{27} \\times 216 = 8\\text{ cm}^3$$\nLe volume du tronc de cône vaut alors :\n$$\\mathcal{V}_{\\text{tronc}} = 216 - 8 = 208\\text{ cm}^3$$'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Oublier le cube $k^3$ ou le rayon de la sphère',
              content:
                '- Si l’on **double** toutes les dimensions d’une maquette ($k = 2$), son aire est multipliée par **$4$** ($2^2$) et son volume par **$8$** ($2^3$), jamais par $2$ !\n- Pour la boule, le volume est $\\dfrac{4}{3}\\pi R^3$ (dimension $3$, exposant $3$) et l’aire de la sphère est $4\\pi R^2$ (dimension $2$, exposant $2$).'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — La loi carré-cube en physique et biologie',
              content:
                'La loi $(k, k^2, k^3)$ explique un mystère de la nature remarqué dès Galilée : pourquoi n’existe-t-il pas de fourmis géantes de la taille d’un éléphant ? Si l’on multiplie toutes les longueurs d’un animal par $k = 10$, la section de ses pattes (et sa force) est multipliée par $k^2 = 100$, mais sa masse (proportionnelle au volume) est multipliée par $k^3 = 1\\,000$ : ses pattes s’effondreraient sous son propre poids !'
            }
          ]
        }
      ],
      summary: [
        'Sphère : $\\mathcal{A} = 4\\pi R^2$ ; boule : $\\mathcal{V} = \\dfrac{4}{3}\\pi R^3$.',
        'Section d’une sphère par un plan : cercle de rayon $r$ tel que $OH^2 + r^2 = R^2$.',
        'Section d’un cône ou d’une pyramide parallèlement à la base : réduction de la base.',
        'Agrandissement / réduction de rapport $k > 0$ : longueurs $\\times k$, aires $\\times k^2$, volumes $\\times k^3$, angles conservés.'
      ]
    },

    {
      id: '3e-8',
      level: '3e',
      number: 8,
      title: 'Statistiques, probabilités à deux épreuves et algorithmique Scratch',
      subtitle: 'Indicateurs de position et dispersion, arbres pondérés, tableaux à double entrée et scripts DNB',
      duration: '4h d’étude',
      prerequisites: [
        'Fréquences, moyenne, médiane et étendue (5e-6, 4e-6)',
        'Probabilités simples (4e-6) et calcul littéral (3e-2)'
      ],
      objectives: [
        'Comparer deux séries statistiques avec rigueur en croisant moyenne, médiane et étendue',
        'Modéliser une expérience aléatoire à deux épreuves par un tableau à double entrée ou un arbre pondéré',
        'Lire, exécuter à la main, traduire en expression littérale et compléter un programme Scratch de calcul ou de géométrie'
      ],
      agregIntro:
        'Ce dernier chapitre de 3e couvre trois exercices quasi systématiques du Brevet : l’interprétation statistique, les probabilités à deux épreuves et l’exercice d’**algorithmique Scratch**. Ce sont des exercices où une méthode rigoureuse garantit un sans-faute — à condition d’éviter le piège classique de l’angle de rotation du lutin !',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Synthèse statistique : interpréter et comparer deux séries',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Position vs dispersion : comment commenter une série au Brevet',
              content:
                'Pour analyser ou comparer deux séries statistiques (par exemple les performances de deux athlètes ou les salaires de deux entreprises), on croise toujours deux types d’indicateurs :\n- **Indicateurs de position (tendance centrale)** :\n  - la **moyenne** $\\bar{x}$ prend en compte toutes les valeurs, mais est **très sensible aux valeurs extrêmes** ;\n  - la **médiane** $M$ partage la série en deux groupes de $50\\%$ et est **insensible aux valeurs extrêmes**.\n- **Indicateur de dispersion** :\n  - l’**étendue** $e = x_{\\max} - x_{\\min}$ : plus l’étendue est petite, plus la série est **homogène / régulière**.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Comparaison de deux classes (type Brevet)',
              statement:
                'À un même devoir, la classe A obtient une moyenne de $12{,}5$, une médiane de $13$ et une étendue de $6$. La classe B obtient une moyenne de $12{,}5$, une médiane de $11$ et une étendue de $16$. Interpréter ces résultats.',
              solution:
                '- Les deux classes ont le **même niveau moyen** ($12{,}5$).\n- En classe A, la médiane vaut $13$ : **au moins la moitié des élèves** ont obtenu $13$ ou plus (contre seulement $11$ ou plus en classe B).\n- L’étendue de la classe A ($6$) est nettement plus faible que celle de la classe B ($16$) : la classe A est **beaucoup plus homogène**, alors que la classe B présente des écarts très marqués entre ses notes extrêmes.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Probabilités à deux épreuves : tableau à double entrée et arbre pondéré',
          blocks: [
            {
              type: 'theorem',
              title: 'Propriétés — Règles fondamentales d’un arbre pondéré',
              badge: 'Exigible',
              content:
                'Dans une expérience aléatoire composée de **deux épreuves successives** :\n1. La **somme des probabilités** des branches issues d’un même nœud vaut toujours **$1$**.\n2. La probabilité d’une issue (un chemin complet) est égale au **produit** des probabilités portées sur les branches de ce chemin.\n3. La probabilité d’un événement est la **somme** des probabilités de tous les chemins qui le réalisent.\n\n**Lien avec la statistique (loi des grands nombres)** : lorsqu’on répète un très grand nombre de fois une expérience aléatoire dans les mêmes conditions, la fréquence d’apparition d’un événement se stabilise autour de sa probabilité théorique.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Tirage à deux épreuves SANS remise (type Brevet)',
              statement:
                'Une urne contient $3$ jetons rouges ($R$) et $2$ jetons bleus ($B$) indiscernables au toucher. On tire successivement **deux jetons sans remise**.\n1. Quelle est la probabilité de tirer deux jetons rouges ?\n2. Quelle est la probabilité de tirer deux jetons de **couleurs différentes** ?',
              solution:
                'Au 1er tirage, il y a $5$ jetons : $P(R_1) = \\dfrac{3}{5}$ et $P(B_1) = \\dfrac{2}{5}$.\nAu 2e tirage, comme il n’y a **pas remise**, il ne reste que **$4$ jetons** :\n- Si le 1er était rouge, il reste $2$ rouges et $2$ bleus : $P_{R_1}(R_2) = \\dfrac{2}{4}$ et $P_{R_1}(B_2) = \\dfrac{2}{4}$.\n- Si le 1er était bleu, il reste $3$ rouges et $1$ bleu : $P_{B_1}(R_2) = \\dfrac{3}{4}$ et $P_{B_1}(B_2) = \\dfrac{1}{4}$.\n\n1. **Deux jetons rouges** (chemin $R_1 \\to R_2$) :\n$$P(R_1 \\text{ puis } R_2) = \\frac{3}{5} \\times \\frac{2}{4} = \\frac{6}{20} = \\frac{3}{10} = 0{,}3$$\n\n2. **Couleurs différentes** : deux chemins incompatibles réalisent cet événement ($R_1 \\to B_2$ et $B_1 \\to R_2$) :\n$$P(\\text{couleurs différentes}) = \\frac{3}{5} \\times \\frac{2}{4} + \\frac{2}{5} \\times \\frac{3}{4} = \\frac{6}{20} + \\frac{6}{20} = \\frac{12}{20} = \\frac{3}{5} = 0{,}6$$\n*(Vérification : $P(B_1 \\text{ puis } B_2) = \\dfrac{2}{5} \\times \\dfrac{1}{4} = \\dfrac{2}{20} = 0{,}1$, et $0{,}3 + 0{,}6 + 0{,}1 = 1$ !)*'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Algorithmique et programmation Scratch (Exigible au Brevet)',
          blocks: [
            {
              type: 'prose',
              content:
                'Au Brevet, l’exercice Scratch porte sur deux grands registres : la **traduction d’un programme de calcul** (avec variables et affectations successives) et le **tracé géométrique** (avec boucles `répéter`, translations et rotations du lutin).'
            },
            {
              type: 'code',
              lang: 'scratch',
              title: 'Script Scratch 1 — Programme de calcul et lien avec le calcul littéral',
              code: 'quand drapeau vert est cliqué\ndemander [Choisir un nombre :] et attendre\nmettre [x v] à (réponse)\nmettre [a v] à ((x) + (3))\nmettre [a v] à ((a) * (a))\nmettre [resultat v] à ((a) - ((x) * (x)))\ndire (regrouper [Le résultat est ] et (resultat))',
              explanation:
                'Suivons les variables étape par étape pour un nombre quelconque $x$ :\n1. $a \\leftarrow x + 3$\n2. $a \\leftarrow (x + 3)^2 = x^2 + 6x + 9$ (attention : la nouvelle valeur de `a` écrase l’ancienne !)\n3. $\\text{resultat} \\leftarrow (x + 3)^2 - x^2 = (x^2 + 6x + 9) - x^2 = 6x + 9$.\nCe programme de calcul revient donc exactement à la fonction affine $f(x) = 6x + 9$ ! Pour obtenir $27$ à la fin, il suffit de résoudre $6x + 9 = 27 \\iff x = 3$.'
            },
            {
              type: 'code',
              lang: 'scratch',
              title: 'Script Scratch 2 — Tracé d’un polygone régulier et boucle imbriquée',
              code: 'définir Triangle (côté)\n  stylo en position d’écriture\n  répéter (3) fois\n    avancer de (côté) pas\n    tourner gauche de (120) degrés\n  fin\n  relever le stylo\n\nquand drapeau vert est cliqué\neffacer tout\naller à x: (-100) y: (0)\ns’orienter à (90)\nmettre [L v] à (40)\nrépéter (4) fois\n  Triangle (L)\n  avancer de ((L) + (15)) pas\n  ajouter (10) à [L v]\nfin',
              explanation:
                'Ce script trace une frise de **$4$ triangles équilatéraux** de tailles croissantes ($L = 40$, puis $50$, puis $60$, puis $70$ pas), espacés chacun de $15$ pas. Pour fermer un triangle équilatéral dont les angles intérieurs mesurent $60^\\circ$, le lutin doit tourner de l’**angle extérieur** : $180^\\circ - 60^\\circ = 120^\\circ$ !'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — L’angle de rotation du lutin Scratch !',
              content:
                'C’est le piège n°1 des exercices Scratch au Brevet : lorsque le lutin avance tout droit puis tourne pour tracer un angle **intérieur** $\\theta$, il doit tourner de son **angle supplémentaire** **$180^\\circ - \\theta$** !\n- Pour un **triangle équilatéral** ($\\theta = 60^\\circ$) : tourner de **$120^\\circ$** ($3 \\times 120^\\circ = 360^\\circ$).\n- Pour un **carré** ($\\theta = 90^\\circ$) : tourner de **$90^\\circ$** ($4 \\times 90^\\circ = 360^\\circ$).\n- Pour un **hexagone régulier** ($\\theta = 120^\\circ$) : tourner de **$60^\\circ$** ($6 \\times 60^\\circ = 360^\\circ$).\n*Règle générale* : pour un polygone régulier à $n$ côtés, le lutin tourne de **$\\dfrac{360^\\circ}{n}$** à chaque sommet.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — De Scratch à Python en Seconde',
              content:
                'Les trois briques logiques maîtrisées sur Scratch — **variables**, **boucles** (`répéter` $\\to$ `for`) et **tests conditionnels** (`si ... alors ... sinon` $\\to$ `if ... else`) — constituent exactement la syntaxe du langage **Python** que vous utiliserez dès la rentrée de Seconde jusqu’aux concours scientifiques. Construisez toujours un petit tableau de suivi des variables (« trace d’exécution ») au brouillon pour ne jamais perdre le fil d’une boucle !'
            }
          ]
        }
      ],
      summary: [
        'Statistiques : croiser moyenne (sensible aux extrêmes), médiane (partage à $50\\%$) et étendue (homogénéité).',
        'Arbre pondéré : somme $= 1$ à chaque nœud ; **produit** le long d’un chemin ; **somme** de chemins incompatibles.',
        'Attention dans les tirages à deux épreuves : bien lire s’il y a **avec remise** ou **sans remise**.',
        'Scratch (calcul) : dresser un tableau de suivi des variables et traduire en expression littérale.',
        'Scratch (géométrie) : angle de rotation = **$180^\\circ - \\text{angle intérieur}$** ; polygone régulier à $n$ côtés $\\implies \\dfrac{360^\\circ}{n}$.'
      ]
    }
  );
})();
