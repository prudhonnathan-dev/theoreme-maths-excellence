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
      title: 'Nombres relatifs (produit, quotient) et opérations sur les fractions',
      subtitle: 'Règle des signes, multiplication, inverse et division de fractions',
      duration: '3h d’étude',
      prerequisites: [
        'Additionner et soustraire des nombres relatifs (5e-1)',
        'Additionner, soustraire et simplifier des fractions (5e-3)'
      ],
      objectives: [
        'Trouver sans hésiter le signe d’un produit ou d’un quotient de nombres relatifs',
        'Multiplier des fractions en simplifiant toujours avant de calculer',
        'Distinguer l’opposé et l’inverse d’un nombre, puis diviser par une fraction',
        'Réussir un calcul complet avec priorités, signes et fractions'
      ],
      agregIntro:
        'Ce chapitre complète les quatre opérations sur les nombres relatifs et les fractions. En 4e comme au Brevet, presque tous les calculs reposent sur ces règles. Deux réflexes suffisent pour éviter les erreurs : trouver le signe en premier, et simplifier avant de multiplier.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Multiplier et diviser des nombres relatifs',
          blocks: [
            {
              type: 'theorem',
              title: 'Règle des signes pour un produit ou un quotient',
              badge: 'Exigible',
              content:
                'Pour multiplier ou diviser des nombres relatifs, on sépare deux choses simples : d’abord le **signe**, ensuite le calcul sur les nombres sans leur signe (leurs distances à zéro).\n\n- **Deux nombres de même signe** $\\implies$ résultat **positif** ($+ \\times + = +$ et $- \\times - = +$).\n- **Deux nombres de signes contraires** $\\implies$ résultat **négatif** ($+ \\times - = -$ et $- \\times + = -$).\n\n**Avec plusieurs facteurs non nuls** : on compte les facteurs négatifs.\n- Nombre **pair** de facteurs négatifs $\\implies$ produit **positif**.\n- Nombre **impair** de facteurs négatifs $\\implies$ produit **négatif**.'
            },
            {
              type: 'proof',
              title: 'Pourquoi $(-1) \\times (-1) = +1$ ?',
              exigible: false,
              content:
                'Calculons de deux façons le nombre $A = (-1) \\times \\big(1 + (-1)\\big)$ :\n- D’une part, $1 + (-1) = 0$, donc $A = (-1) \\times 0 = 0$.\n- D’autre part, en distribuant $-1$, $A = (-1) \\times 1 + (-1) \\times (-1) = -1 + (-1) \\times (-1)$.\n\nOn obtient donc $-1 + (-1) \\times (-1) = 0$. Le seul nombre qui, ajouté à $-1$, donne $0$ est $+1$. D’où :\n$$(-1) \\times (-1) = +1$$'
            },
            {
              type: 'property',
              title: 'Où placer le signe moins dans une fraction ?',
              content:
                'Pour tous nombres $a$ et $b$ avec $b \\neq 0$ :\n$$\\frac{-a}{b} = \\frac{a}{-b} = -\\frac{a}{b} \\qquad \\text{et} \\qquad \\frac{-a}{-b} = \\frac{a}{b}$$\nEn pratique, on place toujours le signe $-$ **devant** la fraction (ou au numérateur), jamais au dénominateur.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Multiplier des fractions et trouver l’inverse',
          blocks: [
            {
              type: 'theorem',
              title: 'Multiplication de deux fractions',
              badge: 'Exigible',
              content:
                'Multiplier deux fractions est plus simple que les additionner : **pas besoin de même dénominateur** ! On multiplie les numérateurs entre eux et les dénominateurs entre eux.\n\nPour tous nombres $a, b, c, d$ avec $b \\neq 0$ et $d \\neq 0$ :\n$$\\frac{a}{b} \\times \\frac{c}{d} = \\frac{a \\times c}{b \\times d}$$'
            },
            {
              type: 'method',
              title: 'Simplifier AVANT de multiplier',
              steps: [
                'Trouver d’abord le **signe global** du produit et le placer devant la fraction.',
                'Décomposer les nombres du haut et du bas pour repérer les **facteurs communs** (même en diagonale !).',
                'Barrer les facteurs communs, puis effectuer les petites multiplications qui restent.'
              ]
            },
            {
              type: 'definition',
              title: 'Inverse d’un nombre non nul',
              content:
                'Deux nombres non nuls sont **inverses** l’un de l’autre quand leur **produit vaut $1$**.\n\n- L’inverse d’un nombre $a \\neq 0$ est $\\dfrac{1}{a}$ (car $a \\times \\dfrac{1}{a} = 1$).\n- L’inverse d’une fraction $\\dfrac{a}{b}$ ($a \\neq 0$ et $b \\neq 0$) est $\\dfrac{b}{a}$ : on échange le haut et le bas.\n- Le nombre $0$ n’a **pas d’inverse** (aucun nombre multiplié par $0$ ne vaut $1$).'
            },
            {
              type: 'warning',
              title: 'Ne pas confondre opposé et inverse',
              content:
                '- L’**opposé** de $-\\dfrac{3}{4}$ est $+\\dfrac{3}{4}$ : on change le signe (leur **somme** vaut $0$).\n- L’**inverse** de $-\\dfrac{3}{4}$ est $-\\dfrac{4}{3}$ : on retourne la fraction en **gardant le signe** (leur **produit** vaut $1$).'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Diviser par une fraction et enchaîner les calculs',
          blocks: [
            {
              type: 'theorem',
              title: 'Diviser par un nombre non nul',
              badge: 'Exigible',
              content:
                '**Diviser par un nombre non nul revient à multiplier par son inverse.**\n\nPour tous nombres $a, b, c, d$ avec $b \\neq 0$, $c \\neq 0$ et $d \\neq 0$ :\n$$\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c} = \\frac{a \\times d}{b \\times c}$$'
            },
            {
              type: 'example',
              title: 'Calculs complets de fractions avec priorités (niveau Brevet)',
              statement:
                'Calculer et donner le résultat sous forme de fraction irréductible :\n$$A = \\frac{5}{6} - \\frac{7}{6} \\times \\frac{9}{14} \\qquad \\text{et} \\qquad B = \\left(\\frac{1}{3} - \\frac{3}{4}\\right) \\div \\left(-\\frac{5}{6}\\right)$$',
              solution:
                '- **Calcul de $A$** : la multiplication est prioritaire sur la soustraction. On simplifie avant de multiplier :\n$$\\begin{aligned} A &= \\frac{5}{6} - \\frac{7 \\times 3 \\times 3}{2 \\times 3 \\times 2 \\times 7} \\\\ &= \\frac{5}{6} - \\frac{3}{4} \\\\ &= \\frac{10}{12} - \\frac{9}{12} = \\frac{1}{12} \\end{aligned}$$\n\n- **Calcul de $B$** : on calcule d’abord la parenthèse (dénominateur commun $12$), puis on multiplie par l’inverse de $-\\dfrac{5}{6}$ :\n$$\\begin{aligned} B &= \\left(\\frac{4}{12} - \\frac{9}{12}\\right) \\div \\left(-\\frac{5}{6}\\right) \\\\ &= \\left(-\\frac{5}{12}\\right) \\times \\left(-\\frac{6}{5}\\right) \\\\ &= +\\frac{5 \\times 6}{2 \\times 6 \\times 5} = \\frac{1}{2} \\end{aligned}$$'
            },
            {
              type: 'agrege',
              title: 'Vers le lycée : la symétrie des opérations',
              content:
                'Retiens cette belle symétrie : soustraire $b$, c’est ajouter son **opposé** $(-b)$ ; diviser par $b \\neq 0$, c’est multiplier par son **inverse** $\\dfrac{1}{b}$. Au lycée, tu réutiliseras exactement les mêmes règles avec des expressions contenant des $x$ !'
            }
          ]
        }
      ],
      summary: [
        'Règle des signes : nombre **pair** de facteurs négatifs $\\implies +$ ; nombre **impair** $\\implies -$.',
        'Multiplier deux fractions : $\\dfrac{a}{b} \\times \\dfrac{c}{d} = \\dfrac{a \\times c}{b \\times d}$ (inutile de chercher un dénominateur commun).',
        'Toujours **simplifier avant de multiplier** pour garder de petits nombres.',
        'Opposé de $a$ : $-a$ (somme $= 0$). Inverse de $a \\neq 0$ : $\\dfrac{1}{a}$ (produit $= 1$, même signe).',
        'Diviser par $\\dfrac{c}{d}$, c’est multiplier par son inverse $\\dfrac{d}{c}$ ($c, d \\neq 0$).'
      ]
    },

    {
      id: '4e-2',
      level: '4e',
      number: 2,
      title: 'Puissances d’exposant entier et notation scientifique',
      subtitle: 'Puissances positives et négatives, règles de calcul, puissances de 10 et préfixes',
      duration: '3h d’étude',
      prerequisites: [
        'Multiplier des nombres relatifs et trouver un inverse (4e-1)',
        'Multiplier ou diviser par $10$, $100$, $1\\,000$'
      ],
      objectives: [
        'Calculer une puissance d’exposant positif, nul ou négatif sans erreur de signe',
        'Appliquer les règles de calcul sur les puissances d’un même nombre et les puissances de $10$',
        'Écrire un nombre positif en notation scientifique et trouver son ordre de grandeur',
        'Convertir les préfixes scientifiques, du nanomètre ($10^{-9}$) au gigamètre ($10^9$)'
      ],
      agregIntro:
        'Les puissances servent à écrire en un clin d’œil des nombres gigantesques (distance Terre-Soleil : $1{,}5 \\times 10^{11}\\text{ m}$) ou minuscules (taille d’un atome : $10^{-10}\\text{ m}$). Un calcul de puissances de $10$ tombe presque chaque année au Brevet : bien connaître les parenthèses et les règles d’exposants assure des points faciles.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Puissances à exposant positif, nul ou négatif',
          blocks: [
            {
              type: 'definition',
              title: 'Puissances d’un nombre',
              content:
                'Une puissance est une **écriture raccourcie** pour multiplier plusieurs fois un même nombre par lui-même.\n\nSoit $a$ un nombre quelconque et $n$ un entier naturel ($n \\ge 1$) :\n- **Exposant positif** : $a^n = \\underbrace{a \\times a \\times \\dots \\times a}_{n \\text{ facteurs}}$ (et $a^1 = a$).\n- **Exposant nul** (pour **$a \\neq 0$**) : **$a^0 = 1$**.\n- **Exposant négatif** (pour **$a \\neq 0$**) : $a^{-n}$ est l’**inverse** de $a^n$ :\n$$a^{-n} = \\frac{1}{a^n}$$\n\n**Cas des puissances de $10$** : $10^n = 1\\underbrace{0\\dots 0}_{n \\text{ zéros}}$ et $10^{-n} = \\dfrac{1}{10^n} = 0{,}\\underbrace{0\\dots 01}_{n \\text{ chiffres après la virgule}}$.'
            },
            {
              type: 'warning',
              title: 'Deux pièges classiques sur les signes',
              content:
                '- **Exposant négatif $\\neq$ nombre négatif** : $2^{-3} = \\dfrac{1}{2^3} = \\dfrac{1}{8} = 0{,}125 > 0$. Un exposant négatif veut dire « inverse », jamais « négatif » !\n- **Attention aux parenthèses** : l’exposant ne s’applique qu’au nombre juste devant lui :\n$$(-3)^2 = (-3) \\times (-3) = +9 \\qquad \\text{MAIS} \\qquad -3^2 = -(3 \\times 3) = -9$$'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Règles de calcul sur les puissances',
          blocks: [
            {
              type: 'theorem',
              title: 'Les règles sur les exposants',
              badge: 'Exigible',
              content:
                'Pour tous nombres non nuls $a, b$ et tous entiers relatifs $m, n$ :\n$$a^m \\times a^n = a^{m+n} \\qquad ; \\qquad \\frac{a^m}{a^n} = a^{m-n} \\qquad ; \\qquad \\left(a^m\\right)^n = a^{m \\times n}$$\n$$\\left(a \\times b\\right)^n = a^n \\times b^n \\qquad ; \\qquad \\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{b^n}$$'
            },
            {
              type: 'proof',
              title: 'Pourquoi $a^0 = 1$ et $a^{-n} = \\dfrac{1}{a^n}$ ?',
              exigible: false,
              content:
                'Pour $m, n \\ge 1$, $a^m \\times a^n$ rassemble $m$ facteurs $a$ puis $n$ facteurs $a$, donc $m + n$ facteurs au total : $a^m \\times a^n = a^{m+n}$.\n\nPour que cette règle reste vraie avec $0$ et les exposants négatifs (avec $a \\neq 0$), on est obligé d’avoir :\n- $a^0 \\times a^n = a^{0+n} = a^n \\implies a^0 = 1$ ;\n- $a^{-n} \\times a^n = a^{-n+n} = a^0 = 1 \\implies a^{-n} = \\dfrac{1}{a^n}$.'
            },
            {
              type: 'warning',
              title: 'Pas de formule pour additionner des puissances',
              content:
                'Les règles d’exposants marchent uniquement avec $\\times$ et $\\div$, **jamais** avec $+$ ou $-$ ! Par exemple, $10^2 + 10^3 = 100 + 1\\,000 = 1\\,100$, et surtout pas $10^5 = 100\\,000$.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Notation scientifique et préfixes',
          blocks: [
            {
              type: 'definition',
              title: 'Notation scientifique et préfixes courants',
              content:
                'Pour lire et comparer facilement de très grands ou très petits nombres, on les écrit avec **un seul chiffre non nul avant la virgule**, multiplié par une puissance de $10$.\n\nL’**écriture scientifique** d’un nombre décimal positif est son unique écriture de la forme :\n$$a \\times 10^n$$\noù **$1 \\le a < 10$** et **$n$ est un entier relatif**.\n\n**Préfixes à connaître** : giga ($\\text{G} = 10^9$), méga ($\\text{M} = 10^6$), kilo ($\\text{k} = 10^3$), milli ($\\text{m} = 10^{-3}$), micro ($\\mu = 10^{-6}$), nano ($\\text{n} = 10^{-9}$).'
            },
            {
              type: 'example',
              title: 'Calcul complet en notation scientifique (type Brevet)',
              statement:
                'Calculer $C = \\dfrac{3{,}6 \\times 10^{-4} \\times 2{,}5 \\times (10^3)^2}{1{,}5 \\times 10^{-5}}$ et donner le résultat en écriture scientifique.',
              solution:
                'On regroupe d’un côté les nombres décimaux et de l’autre les puissances de $10$ :\n$$\\begin{aligned} C &= \\frac{3{,}6 \\times 2{,}5}{1{,}5} \\times \\frac{10^{-4} \\times 10^{3 \\times 2}}{10^{-5}} \\\\ &= \\frac{9}{1{,}5} \\times \\frac{10^{-4} \\times 10^6}{10^{-5}} \\\\ &= 6 \\times \\frac{10^{-4 + 6}}{10^{-5}} \\\\ &= 6 \\times \\frac{10^2}{10^{-5}} \\\\ &= 6 \\times 10^{2 - (-5)} = 6 \\times 10^7 \\end{aligned}$$\nComme $1 \\le 6 < 10$, l’écriture scientifique de $C$ est **$6 \\times 10^7$**.'
            },
            {
              type: 'agrege',
              title: 'Astuce rapide et lien avec le lycée',
              content:
                'Dans $\\dfrac{10^2}{10^{-5}}$, retiens que faire passer une puissance du dénominateur au numérateur **change le signe de son exposant** : $\\dfrac{1}{10^{-5}} = 10^{+5}$, donc $10^2 \\times 10^5 = 10^7$. Au lycée, ces mêmes règles d’exposants serviront pour la fonction exponentielle ($e^{x+y} = e^x e^y$).'
            }
          ]
        }
      ],
      summary: [
        'Pour $a \\neq 0$ : $a^0 = 1$ et $a^{-n} = \\dfrac{1}{a^n}$ (un exposant négatif signifie « inverse », pas « négatif »).',
        'Parenthèses : $(-3)^2 = +9$ mais $-3^2 = -9$.',
        'Règles : $a^m \\times a^n = a^{m+n}$, $\\dfrac{a^m}{a^n} = a^{m-n}$, $(a^m)^n = a^{mn}$, $(ab)^n = a^n b^n$.',
        'Aucune formule directe pour additionner des puissances : il faut calculer séparément.',
        'Notation scientifique : $a \\times 10^n$ avec **$1 \\le a < 10$** et $n$ entier relatif.'
      ]
    },

    {
      id: '4e-3',
      level: '4e',
      number: 3,
      title: 'Calcul littéral et équations du 1er degré',
      subtitle: 'Simple et double distributivité, factorisation, équations et mise en équation',
      duration: '3h30 d’étude',
      prerequisites: [
        'Simple distributivité et calcul littéral de base (5e-2)',
        'Opérations sur les nombres relatifs (4e-1)'
      ],
      objectives: [
        'Supprimer des parenthèses après un $+$ ou un $-$ sans erreur de signe',
        'Développer une expression avec la simple et la double distributivité',
        'Factoriser une expression en repérant un facteur commun',
        'Résoudre une équation du 1er degré et mettre un problème concret en équation'
      ],
      agregIntro:
        'Le calcul littéral permet de raisonner sur tous les nombres à la fois grâce à une lettre $x$, et les équations servent à retrouver une valeur inconnue à partir d’indices. C’est la base de toute l’algèbre du collège : au Brevet, tu t’en serviras dans les programmes de calcul, les fonctions et la géométrie.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Supprimer des parenthèses et double distributivité',
          blocks: [
            {
              type: 'property',
              title: 'Signe devant une parenthèse',
              content:
                '- Après un signe **$+$**, on enlève les parenthèses sans rien changer : $a + (b - c) = a + b - c$.\n- Après un signe **$-$**, on enlève les parenthèses en **changeant le signe de chaque terme** à l’intérieur (comme si on distribuait $-1$) :\n$$a - (b - c + d) = a - b + c - d$$'
            },
            {
              type: 'theorem',
              title: 'Double distributivité',
              badge: 'Exigible',
              content:
                '**Développer**, c’est transformer un produit en somme. Avec deux parenthèses, on distribue **chaque terme** de la première sur **chaque terme** de la seconde (ce qui fait $4$ petits produits).\n\nPour tous nombres $a, b, c, d$ :\n$$(a + b)(c + d) = ac + ad + bc + bd$$'
            },
            {
              type: 'proof',
              title: 'D’où vient la double distributivité ?',
              exigible: false,
              content:
                'Posons $K = a + b$. On applique d’abord la simple distributivité avec $K$, puis avec $c$ et $d$ :\n$$\\begin{aligned} (a + b)(c + d) &= K(c + d) = Kc + Kd \\\\ &= (a + b)c + (a + b)d \\\\ &= ac + bc + ad + bd = ac + ad + bc + bd \\end{aligned}$$'
            },
            {
              type: 'example',
              title: 'Développer et réduire avec un signe moins',
              statement:
                'Développer, réduire et ordonner $E = (2x - 3)(x + 5) - (x - 4)(3x - 1)$.',
              solution:
                'Réflexe essentiel : garder des **crochets** autour du deuxième produit le temps de le développer, puis changer tous les signes à cause du $-$ devant !\n$$\\begin{aligned} E &= (2x^2 + 10x - 3x - 15) - \\big[3x^2 - x - 12x + 4\\big] \\\\ &= (2x^2 + 7x - 15) - \\big[3x^2 - 13x + 4\\big] \\\\ &= 2x^2 + 7x - 15 - 3x^2 + 13x - 4 \\\\ &= -x^2 + 20x - 19 \\end{aligned}$$\n*Vérification éclair avec $x = 1$* : au départ, $(-1)(6) - (-3)(2) = -6 - (-6) = 0$ ; à la fin, $-1^2 + 20 - 19 = 0$. C’est bon !'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Factoriser une expression',
          blocks: [
            {
              type: 'method',
              title: 'Factoriser avec un facteur commun',
              content:
                '**Factoriser**, c’est faire l’inverse de développer : on transforme une somme ou une différence en un **produit**.',
              steps: [
                'Repérer le plus grand **facteur commun** (nombre, lettre $x$, ou parenthèse entière) présent dans **chaque terme**.',
                'Réécrire chaque terme comme un produit faisant apparaître ce facteur (sans oublier « $\\times 1$ » si un terme est exactement le facteur commun !).',
                'Placer le facteur commun devant une parenthèse contenant tout le reste, puis réduire l’intérieur.'
              ]
            },
            {
              type: 'example',
              title: 'Deux factorisations classiques',
              statement:
                'Factoriser au maximum $F = 12x^2 - 8x$ et $G = (2x + 1)(x - 5) + (2x + 1)$.',
              solution:
                '- Pour $F$, le plus grand facteur commun à $12x^2 = 4x \\times 3x$ et $8x = 4x \\times 2$ est $4x$ :\n$$F = 4x(3x - 2)$$\n- Pour $G$, on fait apparaître le $\\times 1$ caché dans $(2x + 1) = (2x + 1) \\times 1$ :\n$$G = (2x + 1)(x - 5) + (2x + 1) \\times 1 = (2x + 1)(x - 5 + 1) = (2x + 1)(x - 4)$$'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Équations du premier degré et mise en équation',
          blocks: [
            {
              type: 'definition',
              title: 'Équation et solution',
              content:
                'Une **équation**, c’est une égalité contenant un nombre inconnu (souvent noté $x$), un peu comme une **balance en équilibre** dont on cherche la masse mystère.\n\n**Résoudre** l’équation, c’est trouver **toutes** les valeurs de $x$ qui rendent l’égalité vraie : on les appelle les **solutions**.'
            },
            {
              type: 'theorem',
              title: 'Garder l’équilibre d’une équation',
              badge: 'Exigible',
              content:
                'Pour garder exactement les mêmes solutions, on fait **la même opération des deux côtés** du signe $=$ :\n1. On peut **ajouter** ou **soustraire** un même nombre aux deux membres.\n2. On peut **multiplier** ou **diviser** les deux membres par un même nombre **non nul**.'
            },
            {
              type: 'method',
              title: 'Mettre un problème en équation en 4 étapes',
              steps: [
                '**Choisir l’inconnue** : écrire clairement ce que représente $x$ (avec son unité).',
                '**Écrire l’équation** : traduire les phrases de l’énoncé en une égalité avec $x$.',
                '**Résoudre** : regrouper les $x$ d’un côté, les nombres de l’autre, puis diviser par le coefficient de $x$.',
                '**Vérifier et conclure** : tester le résultat dans l’énoncé et répondre par une phrase.'
              ]
            },
            {
              type: 'example',
              title: 'Résoudre une équation et un problème d’âge',
              statement:
                '1. Résoudre l’équation $5(x - 2) = 2x + 7$.\n2. Un père a $42$ ans et sa fille a $12$ ans. Dans combien d’années l’âge du père sera-t-il exactement le double de celui de sa fille ?',
              solution:
                '1. On développe d’abord le côté gauche :\n$$\\begin{aligned} 5x - 10 &= 2x + 7 \\\\ 5x - 2x &= 7 + 10 \\\\ 3x &= 17 \\\\ x &= \\frac{17}{3} \\end{aligned}$$\nL’unique solution est la fraction exacte $x = \\dfrac{17}{3}$.\n\n2. **Choix de l’inconnue** : soit $x$ le nombre d’années cherché.\nDans $x$ années, le père aura $42 + x$ ans et sa fille $12 + x$ ans.\n**Mise en équation** : $42 + x = 2(12 + x)$.\n**Résolution** :\n$$\\begin{aligned} 42 + x &= 24 + 2x \\\\ 42 - 24 &= 2x - x \\\\ 18 &= x \\end{aligned}$$\n**Vérification & conclusion** : dans $18$ ans, le père aura $60$ ans et la fille $30$ ans ($60 = 2 \\times 30$). La réponse est **$18$ ans**.'
            },
            {
              type: 'warning',
              title: 'Ne pas confondre addition et multiplication',
              content:
                '- Dans $x + 3 = 17$, on **soustrait** $3$ : $x = 17 - 3 = 14$.\n- Dans $3x = 17$, on **divise** par $3$ : $x = \\dfrac{17}{3}$ (surtout pas $17 - 3$ !).\nGarde toujours la fraction exacte $\\dfrac{17}{3}$ sans arrondir en $5{,}67$.'
            },
            {
              type: 'agrege',
              title: 'Le test rapide en 5 secondes (utile jusqu’au lycée)',
              content:
                'Après un développement ou une factorisation, remplace $x$ par $1$ (ou $2$) au départ et dans ta réponse : si les deux nombres sont différents, il y a forcément une faute de calcul ! Ce petit réflexe te servira au Brevet comme au Bac.'
            }
          ]
        }
      ],
      summary: [
        'Signe $-$ devant une parenthèse : on change le signe de **chaque** terme à l’intérieur.',
        'Double distributivité : $(a+b)(c+d) = ac + ad + bc + bd$.',
        'Avec un $-$ devant un produit, garder des **crochets** le temps de développer.',
        'Équation du 1er degré : faire la même opération des deux côtés pour isoler $x$, et garder la fraction exacte.',
        'Problème en 4 étapes : inconnue $\\to$ équation $\\to$ résolution $\\to$ vérification et phrase réponse.'
      ]
    },

    {
      id: '4e-4',
      level: '4e',
      number: 4,
      title: 'Théorème de Pythagore, réciproque et contraposée',
      subtitle: 'Racine carrée, calculs de longueurs et preuve qu’un triangle est rectangle',
      duration: '4h d’étude',
      prerequisites: [
        'Reconnaître un triangle rectangle et son hypoténuse (6e)',
        'Double distributivité (4e-3) pour comprendre la preuve par les aires'
      ],
      objectives: [
        'Calculer une racine carrée et connaître les carrés parfaits jusqu’à $15^2$',
        'Calculer une longueur avec le théorème de Pythagore en rédigeant comme au Brevet',
        'Prouver qu’un triangle est rectangle (réciproque) ou non (contraposée)',
        'Comprendre la preuve du théorème de Pythagore par les aires'
      ],
      agregIntro:
        'Le théorème de Pythagore est le grand classique de la géométrie : il tombe quasiment chaque année au Brevet ! Il a deux usages bien séparés : le **théorème direct** sert à calculer une longueur, tandis que sa **réciproque** et sa **contraposée** servent à savoir si un triangle est rectangle ou non.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Racine carrée et théorème direct de Pythagore',
          blocks: [
            {
              type: 'definition',
              title: 'Racine carrée d’un nombre positif',
              content:
                'Prendre la **racine carrée** d’un nombre positif $a$, c’est faire l’inverse d’élever au carré : on cherche le côté d’un carré dont l’aire vaut $a$.\n\nPour tout nombre $a \\ge 0$, $\\sqrt{a}$ est l’unique nombre **positif** dont le carré vaut $a$ :\n$$\\sqrt{a} \\ge 0 \\qquad \\text{et} \\qquad \\left(\\sqrt{a}\\right)^2 = a$$\n\n**Carrés parfaits à connaître par cœur** : $1^2=1$, $2^2=4$, $3^2=9$, $4^2=16$, $5^2=25$, $6^2=36$, $7^2=49$, $8^2=64$, $9^2=81$, $10^2=100$, $11^2=121$, $12^2=144$, $13^2=169$, $14^2=196$, $15^2=225$.'
            },
            {
              type: 'theorem',
              title: 'Théorème de Pythagore (sens direct)',
              badge: 'Exigible',
              content:
                'Pythagore relie les **3 côtés d’un triangle rectangle** : si on en connaît deux, on peut toujours calculer le troisième.\n\nSi un triangle $ABC$ est **rectangle en $A$**, alors le carré de la longueur de son hypoténuse $[BC]$ est égal à la somme des carrés des longueurs des deux côtés de l’angle droit :\n$$BC^2 = AB^2 + AC^2$$'
            },
            {
              type: 'svg',
              title: 'Triangle rectangle et preuve par les aires',
              caption: 'À gauche : triangle $ABC$ rectangle en $A$ ($c^2 = a^2 + b^2$). À droite : $4$ copies de ce triangle forment un grand carré de côté $a + b$ autour d’un carré central de côté $c$.',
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
              title: 'Preuve du théorème de Pythagore par les aires',
              exigible: true,
              content:
                'Prenons $4$ copies d’un triangle rectangle (côtés de l’angle droit $a$ et $b$, hypoténuse $c$) et plaçons-les dans un grand carré de côté $a + b$, comme sur la figure.\n\n1. **Le quadrilatère au centre est un carré de côté $c$** : ses $4$ côtés mesurent $c$, et ses $4$ angles mesurent $180^\\circ - 90^\\circ = 90^\\circ$ (car les deux angles aigus du triangle rectangle font ensemble $90^\\circ$). Son aire vaut donc **$c^2$**.\n\n2. **On calcule l’aire du grand carré de deux façons** :\n- C’est un carré de côté $a + b$, donc son aire vaut :\n$$\\mathcal{A} = (a + b)^2 = (a + b)(a + b) = a^2 + 2ab + b^2$$\n- C’est aussi le carré central ($c^2$) plus les $4$ triangles (chacun d’aire $\\dfrac{ab}{2}$) :\n$$\\mathcal{A} = c^2 + 4 \\times \\frac{ab}{2} = c^2 + 2ab$$\n\n3. On égale les deux résultats et on enlève $2ab$ des deux côtés :\n$$a^2 + 2ab + b^2 = c^2 + 2ab \\implies a^2 + b^2 = c^2$$'
            },
            {
              type: 'example',
              title: 'Rédaction modèle Brevet : calculer une longueur',
              statement:
                '1. Soit $ABC$ rectangle en $A$ tel que $AB = 6\\text{ cm}$ et $AC = 8\\text{ cm}$. Calculer $BC$.\n2. Soit $EFG$ rectangle en $E$ tel que $FG = 10\\text{ cm}$ et $EF = 7\\text{ cm}$. Calculer la valeur exacte de $EG$, puis son arrondi au dixième.',
              solution:
                '1. **Calcul de l’hypoténuse $BC$** :\nDans le triangle $ABC$ **rectangle en $A$**, l’hypoténuse est $[BC]$.\nD’après le **théorème de Pythagore**, on a :\n$$\\begin{aligned} BC^2 &= AB^2 + AC^2 \\\\ BC^2 &= 6^2 + 8^2 = 36 + 64 = 100 \\end{aligned}$$\nComme une longueur est positive, $BC = \\sqrt{100} = 10\\text{ cm}$.\n\n2. **Calcul d’un côté de l’angle droit $EG$** :\nDans le triangle $EFG$ **rectangle en $E$**, l’hypoténuse est $[FG]$.\nD’après le **théorème de Pythagore**, on a :\n$$\\begin{aligned} FG^2 &= EF^2 + EG^2 \\\\ 10^2 &= 7^2 + EG^2 \\\\ 100 &= 49 + EG^2 \\\\ EG^2 &= 100 - 49 = 51 \\end{aligned}$$\nComme $EG > 0$, la valeur exacte est $EG = \\sqrt{51}\\text{ cm}$, soit **$EG \\approx 7{,}1\\text{ cm}$** (arrondi au dixième).'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Réciproque et contraposée : savoir si un triangle est rectangle',
          blocks: [
            {
              type: 'theorem',
              title: 'Réciproque et contraposée du théorème de Pythagore',
              badge: 'Clé Brevet',
              content:
                'On connaît les $3$ côtés d’un triangle $ABC$ et **$[BC]$ est le plus grand côté** :\n- **Réciproque** : si **$BC^2 = AB^2 + AC^2$**, alors le triangle $ABC$ est **rectangle en $A$**.\n- **Contraposée** : si **$BC^2 \\neq AB^2 + AC^2$**, alors le triangle $ABC$ n’est **pas rectangle**.'
            },
            {
              type: 'method',
              title: 'Rédaction modèle Brevet (exigée le jour J)',
              content:
                'Règle d’or : n’écris **jamais** « $BC^2 = AB^2 + AC^2$ » au début ! On ne sait pas encore si c’est vrai : il faut faire les deux calculs **séparément**.',
              steps: [
                'Repérer le **plus grand côté** du triangle (c’est le seul qui peut être l’hypoténuse).',
                'Calculer **d’une part** le carré de ce plus grand côté (en valeur exacte).',
                'Calculer **d’autre part** la somme des carrés des deux autres côtés (en valeur exacte).',
                '**Comparer** les deux nombres : s’ils sont **égaux**, le triangle est rectangle (préciser en quel sommet !) d’après la **réciproque du théorème de Pythagore** ; s’ils sont **différents**, il n’est pas rectangle d’après la **contraposée du théorème de Pythagore**.'
              ]
            },
            {
              type: 'example',
              title: 'Tester si un triangle est rectangle',
              statement:
                '1. Le triangle $RST$ tel que $RS = 5\\text{ cm}$, $ST = 12\\text{ cm}$ et $RT = 13\\text{ cm}$ est-il rectangle ?\n2. Le triangle $IJK$ tel que $IJ = 6\\text{ cm}$, $JK = 7\\text{ cm}$ et $IK = 9\\text{ cm}$ est-il rectangle ?',
              solution:
                '1. Dans le triangle $RST$, le plus grand côté est $[RT]$.\n- **D’une part** : $RT^2 = 13^2 = 169$.\n- **D’autre part** : $RS^2 + ST^2 = 5^2 + 12^2 = 25 + 144 = 169$.\nOn constate que $RT^2 = RS^2 + ST^2$.\nD’après la **réciproque du théorème de Pythagore**, le triangle $RST$ est **rectangle en $S$**.\n\n2. Dans le triangle $IJK$, le plus grand côté est $[IK]$.\n- **D’une part** : $IK^2 = 9^2 = 81$.\n- **D’autre part** : $IJ^2 + JK^2 = 6^2 + 7^2 = 36 + 49 = 85$.\nOn constate que $IK^2 \\neq IJ^2 + JK^2$ ($81 \\neq 85$).\nD’après la **contraposée du théorème de Pythagore**, le triangle $IJK$ n’est **pas rectangle**.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Erreurs à éviter au Brevet et ouverture',
          blocks: [
            {
              type: 'warning',
              title: 'Les 4 erreurs qui coûtent le plus de points au Brevet',
              content:
                '1. Oublier d’écrire que le triangle est **rectangle en $A$** avant d’utiliser le théorème direct.\n2. Perdre le carré en écrivant « $BC = 100$ donc $BC = \\sqrt{100} = 10$ » (écris bien $BC^2 = 100$ puis $BC = \\sqrt{100} = 10$).\n3. Citer la « réciproque » quand les deux résultats sont différents : dans ce cas, cite la **contraposée** (ou dis simplement « d’après le théorème de Pythagore, le triangle n’est pas rectangle »).\n4. Utiliser une valeur **arrondie** dans la réciproque : garde toujours les valeurs **exactes** !'
            },
            {
              type: 'agrege',
              title: 'Triplets célèbres et suite au lycée',
              content:
                'Retiens ces triangles rectangles qui reviennent souvent au Brevet : **$(3, 4, 5)$**, **$(5, 12, 13)$**, **$(8, 15, 17)$** et **$(7, 24, 25)$** (et leurs multiples). Au lycée, Pythagore donnera la formule de la distance dans un repère (Seconde), puis s’étendra à tous les triangles avec le **théorème d’Al-Kashi** (Première).'
            }
          ]
        }
      ],
      summary: [
        'Théorème direct : $ABC$ rectangle en $A \\implies BC^2 = AB^2 + AC^2$ (sert à calculer une longueur).',
        'Réciproque : si le carré du plus grand côté **égale** la somme des carrés des deux autres (calculs **séparés** !), le triangle est rectangle.',
        'Contraposée : si les deux résultats sont **différents**, le triangle n’est pas rectangle.',
        'Passage à la longueur : $AB^2 = k \\implies AB = \\sqrt{k}$ (car une longueur est toujours positive).',
        'Ne jamais utiliser de valeur arrondie pour prouver qu’un triangle est rectangle.'
      ]
    },

    {
      id: '4e-5',
      level: '4e',
      number: 5,
      title: 'Théorème de Thalès (emboîtés), triangles semblables et cosinus',
      subtitle: 'Proportionnalité dans le triangle et premiers pas en trigonométrie',
      duration: '3h30 d’étude',
      prerequisites: [
        'Produit en croix et fractions égales (6e–5e)',
        'Somme des angles d’un triangle (5e-5) et triangle rectangle (4e-4)'
      ],
      objectives: [
        'Calculer des longueurs avec le théorème de Thalès (triangles emboîtés)',
        'Montrer que deux triangles sont semblables et associer leurs côtés proportionnels',
        'Calculer une longueur ou un angle aigu dans un triangle rectangle avec le cosinus'
      ],
      agregIntro:
        'Ce chapitre relie géométrie et proportionnalité : agrandir ou réduire un triangle garde les mêmes angles et multiplie tous ses côtés par un même nombre. C’est la même idée derrière Thalès, les triangles semblables et le cosinus — trois outils incontournables au Brevet.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Théorème de Thalès (triangles emboîtés)',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème de Thalès (triangles emboîtés)',
              badge: 'Exigible',
              content:
                '**Thalès = agrandissement ou réduction proportionnelle.** Une droite parallèle à un côté d’un triangle découpe un petit triangle qui a exactement la même forme que le grand.\n\nSoit $ABC$ un triangle. Si $M \\in [AB]$, $N \\in [AC]$ et si les droites **$(MN)$ et $(BC)$ sont parallèles**, alors les côtés de $AMN$ et de $ABC$ sont proportionnels :\n$$\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$$'
            },
            {
              type: 'method',
              title: 'Rédiger Thalès sans oublier d’étape',
              steps: [
                'Écrire les **trois conditions obligatoires** : $M \\in [AB]$, $N \\in [AC]$ et **$(MN) \\parallel (BC)$**.',
                'Écrire les trois rapports égaux en mettant toujours le **petit triangle en haut** et le **grand en bas** : on part du sommet commun $A$ pour les deux premiers, puis on met les deux côtés parallèles.',
                'Remplacer par les longueurs connues, choisir deux rapports utiles et conclure par un **produit en croix**.'
              ]
            },
            {
              type: 'example',
              title: 'Calculer deux longueurs avec Thalès',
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
              title: 'Triangles semblables',
              content:
                'Deux triangles **semblables** ont exactement la **même forme** (l’un est un agrandissement ou une réduction de l’autre), même s’ils sont tournés différemment.\n\nPlus précisément, deux triangles sont **semblables** quand leurs angles sont **deux à deux de même mesure**.\n*Astuce pratique* : comme la somme des angles d’un triangle vaut $180^\\circ$, il suffit de montrer que **deux angles** sont égaux pour que les triangles soient semblables !'
            },
            {
              type: 'theorem',
              title: 'Triangles semblables et côtés proportionnels',
              badge: 'Fondamental',
              content:
                'Deux triangles sont semblables **si et seulement si** les longueurs de leurs côtés correspondants (en face des angles égaux) sont **proportionnelles**.\n\nLe coefficient de proportionnalité $k > 0$ est un rapport d’**agrandissement** si $k > 1$, ou de **réduction** si $0 < k < 1$.'
            },
            {
              type: 'example',
              title: 'Montrer que deux triangles sont semblables',
              statement:
                'Soient $ABC$ tel que $\\widehat{A} = 42^\\circ$, $\\widehat{B} = 68^\\circ$ et $DEF$ tel que $\\widehat{D} = 42^\\circ$, $\\widehat{F} = 70^\\circ$. Montrer que $ABC$ et $DEF$ sont semblables et associer les côtés correspondants.',
              solution:
                'Dans $ABC$, la somme des angles vaut $180^\\circ$, donc :\n$$\\widehat{C} = 180^\\circ - (42^\\circ + 68^\\circ) = 70^\\circ$$\nOn a alors $\\widehat{A} = \\widehat{D} = 42^\\circ$ et $\\widehat{C} = \\widehat{F} = 70^\\circ$ (donc aussi $\\widehat{B} = \\widehat{E} = 68^\\circ$).\nLes deux triangles ont les mêmes angles : **$ABC$ et $DEF$ sont semblables**.\n\nLes sommets qui se correspondent sont $A \\leftrightarrow D$, $B \\leftrightarrow E$ et $C \\leftrightarrow F$, d’où les rapports égaux :\n$$\\frac{DE}{AB} = \\frac{DF}{AC} = \\frac{EF}{BC}$$'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Cosinus d’un angle aigu dans un triangle rectangle',
          blocks: [
            {
              type: 'definition',
              title: 'Cosinus d’un angle aigu',
              content:
                'Dans un triangle rectangle, connaître un angle aigu fixe le rapport entre le **côté collé à cet angle (côté adjacent)** et l’**hypoténuse** : ce rapport s’appelle le **cosinus**.\n\nDans un triangle $ABC$ **rectangle en $A$** :\n$$\\cos\\left(\\widehat{ABC}\\right) = \\frac{\\text{côté adjacent}}{\\text{hypoténuse}} = \\frac{BA}{BC}$$\nComme l’hypoténuse est toujours le plus grand côté, le cosinus d’un angle aigu est toujours compris entre $0$ et $1$ :\n$$0 < \\cos(\\alpha) < 1$$'
            },
            {
              type: 'example',
              title: 'Calculer une longueur ou un angle avec le cosinus',
              statement:
                '1. Soit $ABC$ rectangle en $A$ tel que $BC = 9\\text{ cm}$ et $\\widehat{ABC} = 35^\\circ$. Calculer $AB$ au millimètre près.\n2. Soit $IJK$ rectangle en $I$ tel que $IJ = 4{,}5\\text{ cm}$ et $JK = 7{,}5\\text{ cm}$. Calculer $\\widehat{IJK}$ au degré près.',
              solution:
                '1. Dans le triangle $ABC$ rectangle en $A$ :\n$$\\cos\\left(\\widehat{ABC}\\right) = \\frac{AB}{BC} \\implies \\cos(35^\\circ) = \\frac{AB}{9}$$\nD’où $AB = 9 \\times \\cos(35^\\circ) \\approx 7{,}37\\text{ cm}$, soit **$AB \\approx 7{,}4\\text{ cm}$** (au millimètre près).\n\n2. Dans le triangle $IJK$ rectangle en $I$ :\n$$\\cos\\left(\\widehat{IJK}\\right) = \\frac{IJ}{JK} = \\frac{4{,}5}{7{,}5} = 0{,}6$$\nAvec la touche $\\arccos$ (ou $\\cos^{-1}$) de la calculatrice réglée en **degrés** :\n$$\\widehat{IJK} = \\arccos(0{,}6) \\approx 53{,}13^\\circ \\approx 53^\\circ$$'
            },
            {
              type: 'warning',
              title: 'Mode Degrés sur la calculatrice et calcul de l’hypoténuse',
              content:
                '- Vérifie **toujours** que ta calculatrice est en mode **DEG (Degrés)** : $\\cos(60^\\circ)$ doit donner $0{,}5$.\n- Si tu cherches l’**hypoténuse** (au dénominateur), on **divise** par le cosinus : $\\cos(35^\\circ) = \\dfrac{6}{BC} \\implies BC = \\dfrac{6}{\\cos(35^\\circ)}$ (jamais $6 \\times \\cos(35^\\circ)$ !).'
            },
            {
              type: 'agrege',
              title: 'Pourquoi le cosinus ne dépend-il que de l’angle ?',
              content:
                'Deux triangles rectangles qui ont le même angle aigu $\\alpha$ sont **semblables** (ils ont deux angles égaux : $90^\\circ$ et $\\alpha$). Le rapport $\\dfrac{\\text{adjacent}}{\\text{hypoténuse}}$ ne dépend donc pas de la taille du triangle ! En 3e, tu compléteras cet outil avec le **sinus** et la **tangente**.'
            }
          ]
        }
      ],
      summary: [
        'Thalès (emboîtés) : $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC) \\implies \\dfrac{AM}{AB} = \\dfrac{AN}{AC} = \\dfrac{MN}{BC}$.',
        'Deux triangles ayant $2$ angles égaux sont **semblables** : leurs côtés correspondants sont proportionnels.',
        'Cosinus dans un triangle rectangle : $\\cos(\\alpha) = \\dfrac{\\text{côté adjacent}}{\\text{hypoténuse}}$, avec $0 < \\cos(\\alpha) < 1$.',
        'Toujours régler la calculatrice en **Degrés** et utiliser $\\arccos$ pour trouver la mesure d’un angle.'
      ]
    },

    {
      id: '4e-6',
      level: '4e',
      number: 6,
      title: 'Vitesse moyenne, médiane, probabilités, pyramides et cônes',
      subtitle: 'Conversions km/h et m/s, statistiques, hasard et volumes pointus',
      duration: '3h30 d’étude',
      prerequisites: [
        'Proportionnalité et conversions de durées (5e-6)',
        'Moyenne et volumes du prisme et du cylindre (5e-6)',
        'Théorème de Pythagore (4e-4)'
      ],
      objectives: [
        'Calculer une vitesse, une distance ou une durée et convertir entre $\\text{km/h}$ et $\\text{m/s}$',
        'Trouver l’étendue et la médiane d’une série statistique (effectif pair ou impair)',
        'Calculer une probabilité simple et utiliser l’événement contraire',
        'Calculer le volume exact et arrondi d’une pyramide et d’un cône de révolution'
      ],
      agregIntro:
        'Ce chapitre réunit quatre thèmes très concrets qui tombent souvent dans les problèmes du Brevet (trajets, sondages, jeux de hasard, objets en 3D). Trois réflexes suffisent pour éviter les pièges : convertir entre $\\text{m/s}$ et $\\text{km/h}$ avec $3{,}6$, trier les valeurs avant la médiane, et ne pas oublier le facteur $\\dfrac{1}{3}$ pour les pyramides et les cônes.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Vitesse moyenne et conversions',
          blocks: [
            {
              type: 'definition',
              title: 'Vitesse moyenne et conversion $\\text{m/s} \\leftrightarrow \\text{km/h}$',
              content:
                'La **vitesse moyenne** $v$ pour parcourir une distance $d$ pendant une durée $t > 0$ est :\n$$v = \\frac{d}{t} \\qquad \\iff \\qquad d = v \\times t \\qquad \\iff \\qquad t = \\frac{d}{v}$$\n\n**Passer de $\\text{m/s}$ à $\\text{km/h}$** : avancer de $1\\text{ m}$ par seconde, c’est avancer de $3\\,600\\text{ m} = 3{,}6\\text{ km}$ en une heure :\n$$1\\text{ m/s} = 3{,}6\\text{ km/h}$$\n- De $\\text{m/s}$ vers $\\text{km/h}$ : on **multiplie par $3{,}6$**.\n- De $\\text{km/h}$ vers $\\text{m/s}$ : on **divise par $3{,}6$**.'
            },
            {
              type: 'warning',
              title: 'Ne jamais faire la moyenne des vitesses !',
              content:
                'Un cycliste fait $60\\text{ km}$ à l’aller à $20\\text{ km/h}$ (soit $3\\text{ h}$) et revient par le même chemin à $30\\text{ km/h}$ (soit $2\\text{ h}$). Sa vitesse moyenne n’est **pas** $25\\text{ km/h}$ ! Il faut toujours diviser la **distance totale** par la **durée totale** :\n$$v_{\\text{moy}} = \\frac{60 + 60}{3 + 2} = \\frac{120}{5} = 24\\text{ km/h}$$'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Médiane, étendue et probabilités',
          blocks: [
            {
              type: 'definition',
              title: 'Étendue et médiane d’une série statistique',
              content:
                'On commence **toujours par ranger les $N$ valeurs dans l’ordre croissant** : $x_1 \\le x_2 \\le \\dots \\le x_N$.\n\n- L’**étendue** est l’écart entre la plus grande et la plus petite valeur : $e = x_N - x_1$.\n- La **médiane** $M$ est la valeur du milieu qui partage la série en deux groupes de même taille ($50\\%$ en dessous, $50\\%$ au-dessus) :\n  - si **$N$ est impair**, c’est la valeur centrale exacte (de rang $\\dfrac{N+1}{2}$) ;\n  - si **$N$ est pair**, c’est la **moyenne des deux valeurs du milieu**.'
            },
            {
              type: 'definition',
              title: 'Probabilité et événement contraire',
              content:
                'Une **probabilité** mesure les **chances qu’un événement se réalise**, sur une échelle de $0$ (impossible) à $1$ (certain) : $0 \\le P(A) \\le 1$.\n\n- Si toutes les issues ont la **même chance** de sortir (**équiprobabilité**) :\n$$P(A) = \\frac{\\text{nombre d’issues favorables à } A}{\\text{nombre total d’issues}}$$\n- **Événement contraire** $\\overline{A}$ (« $A$ ne se réalise pas ») :\n$$P(\\overline{A}) = 1 - P(A)$$'
            },
            {
              type: 'example',
              title: 'Calculer une médiane (cas pair) et une probabilité contraire',
              statement:
                '1. Calculer la médiane et l’étendue de la série de notes : $14\\,;\\,8\\,;\\,19\\,;\\,11\\,;\\,15\\,;\\,12$.\n2. Une urne contient $5$ boules rouges, $3$ bleues et $4$ vertes indiscernables au toucher. On tire une boule au hasard. Calculer la probabilité de ne pas tirer une boule rouge.',
              solution:
                '1. On range d’abord les notes dans l’ordre croissant :\n$$8 \\; ; \\; 11 \\; ; \\; \\mathbf{12} \\; ; \\; \\mathbf{14} \\; ; \\; 15 \\; ; \\; 19$$\n- **Étendue** : $e = 19 - 8 = 11$.\n- **Médiane** : il y a $N = 6$ notes (nombre pair). On prend la moyenne de la 3e ($12$) et de la 4e ($14$) :\n$$M = \\frac{12 + 14}{2} = 13$$\n\n2. Il y a $5 + 3 + 4 = 12$ boules au total, toutes équiprobables.\nSoit $R$ l’événement « tirer une boule rouge » : $P(R) = \\dfrac{5}{12}$.\nLa probabilité de l’événement contraire $\\overline{R}$ (« ne pas tirer de rouge ») est :\n$$P(\\overline{R}) = 1 - P(R) = 1 - \\frac{5}{12} = \\frac{7}{12}$$'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Volumes d’une pyramide et d’un cône de révolution',
          blocks: [
            {
              type: 'theorem',
              title: 'Volume d’une pyramide et d’un cône',
              badge: 'Exigible',
              content:
                'Un solide « pointu » (pyramide ou cône) a exactement **le tiers du volume** du prisme ou du cylindre de même base et de même hauteur $h$ :\n$$\\mathcal{V} = \\frac{1}{3} \\times \\mathcal{A}_{\\text{base}} \\times h$$\n\nPour un **cône de révolution** de rayon $R$ et de hauteur $h$ :\n$$\\mathcal{V}_{\\text{cône}} = \\frac{1}{3} \\pi R^2 h$$\nEt dans le triangle rectangle formé par le rayon $R$, la hauteur $h$ et la génératrice $g$, Pythagore donne : $g^2 = R^2 + h^2$.'
            },
            {
              type: 'example',
              title: 'Volume d’un cône en utilisant Pythagore',
              statement:
                'Un cône de révolution a pour rayon de base $R = 6\\text{ cm}$ et pour génératrice $g = 10\\text{ cm}$. Calculer sa hauteur $h$, puis son volume exact et arrondi au $\\text{cm}^3$.',
              solution:
                'Le sommet $S$, le centre $O$ de la base et un point $A$ du bord forment un triangle $SOA$ **rectangle en $O$**, avec $OA = 6\\text{ cm}$ et $SA = 10\\text{ cm}$.\nD’après le théorème de Pythagore :\n$$SO^2 = SA^2 - OA^2 = 10^2 - 6^2 = 100 - 36 = 64 \\implies h = SO = \\sqrt{64} = 8\\text{ cm}$$\nLe volume du cône vaut alors :\n$$\\mathcal{V} = \\frac{1}{3} \\pi R^2 h = \\frac{1}{3} \\pi \\times 6^2 \\times 8 = \\frac{1}{3} \\pi \\times 36 \\times 8 = 96\\pi\\text{ cm}^3 \\approx 302\\text{ cm}^3$$'
            },
            {
              type: 'agrege',
              title: 'D’où vient le facteur $\\dfrac{1}{3}$ ?',
              content:
                'En 2D, un triangle a la **moitié** ($\\dfrac{1}{2}$) de l’aire du rectangle qui l’entoure ; en 3D, un cône ou une pyramide a le **tiers** ($\\dfrac{1}{3}$) du volume du cylindre ou du prisme. En Terminale, tu le démontreras en une ligne grâce aux intégrales ($\\displaystyle\\int_0^h x^2\\,\\mathrm{d}x = \\frac{h^3}{3}$) !'
            }
          ]
        }
      ],
      summary: [
        'Vitesse : $v = \\dfrac{d}{t}$ et $1\\text{ m/s} = 3{,}6\\text{ km/h}$ (vitesse moyenne = distance totale $\\div$ durée totale).',
        'Médiane : toujours **trier la série** d’abord ($N$ impair : valeur centrale ; $N$ pair : moyenne des deux valeurs centrales).',
        'Étendue : $\\text{max} - \\text{min}$ (mesure l’écart entre les extrêmes).',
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
      title: 'Arithmétique : nombres premiers, PGCD, PPCM et fractions irréductibles',
      subtitle: 'Divisibilité, décomposition en facteurs premiers et problèmes de partage ou d’engrenages',
      duration: '3h30 d’étude',
      prerequisites: [
        'Division euclidienne et critères de divisibilité (6e-1)',
        'Puissances (4e-2) et simplification de fractions (4e-1)'
      ],
      objectives: [
        'Vérifier si un nombre entier est premier grâce à sa racine carrée',
        'Décomposer n’importe quel entier $\\ge 2$ en produit de facteurs premiers',
        'Rendre une fraction irréductible facilement',
        'Résoudre les problèmes du Brevet avec le PGCD (partages maximaux) et le PPCM (engrenages, cycles)'
      ],
      agregIntro:
        'L’arithmétique tombe presque à chaque sujet de Brevet ! Que ce soit pour préparer des sachets identiques, simplifier une fraction ou faire tourner des engrenages, tout repose sur une seule technique très simple : décomposer les nombres en produit de **nombres premiers**.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Divisibilité et nombres premiers',
          blocks: [
            {
              type: 'definition',
              title: 'Nombre premier',
              content:
                'Les **nombres premiers** sont les « briques de base » de tous les entiers : on ne peut pas les découper en un produit de deux nombres plus petits.\n\nUn entier naturel $p$ est **premier** s’il a **exactement deux diviseurs positifs distincts** : $1$ et lui-même.\n\n**Nombres premiers inférieurs à $50$ (à connaître par cœur)** :\n$$2,\\; 3,\\; 5,\\; 7,\\; 11,\\; 13,\\; 17,\\; 19,\\; 23,\\; 29,\\; 31,\\; 37,\\; 41,\\; 43,\\; 47$$\n*Attention* : **$1$ n’est pas premier** (il n’a qu’un seul diviseur) et **$0$ n’est pas premier**. Le nombre **$2$** est le seul nombre premier pair.'
            },
            {
              type: 'theorem',
              title: 'Tester si un nombre est premier',
              badge: 'Exigible',
              content:
                'Si un entier $n \\ge 2$ n’est **pas** premier, alors il a au moins un diviseur premier $p$ vérifiant **$p \\le \\sqrt{n}$** (donc $p^2 \\le n$).\n\nEn pratique : pour prouver qu’un entier $n$ est premier, il suffit de vérifier qu’**aucun nombre premier $p \\le \\sqrt{n}$** ne le divise.'
            },
            {
              type: 'proof',
              title: 'Pourquoi suffit-il de tester jusqu’à $\\sqrt{n}$ ?',
              exigible: false,
              content:
                'Si $n \\ge 2$ n’est pas premier, il s’écrit $n = a \\times b$ avec deux entiers $a \\ge 2$ et $b \\ge 2$. Choisissons $a$ comme le plus petit des deux ($a \\le b$). Alors :\n$$a^2 = a \\times a \\le a \\times b = n \\implies a \\le \\sqrt{n}$$\nTout diviseur premier $p$ de $a$ divise donc $n$ et vérifie bien $p \\le a \\le \\sqrt{n}$.'
            },
            {
              type: 'example',
              title: 'Vérifier si $173$ est un nombre premier',
              statement:
                'Le nombre $173$ est-il un nombre premier ?',
              solution:
                'On calcule $\\sqrt{173} \\approx 13{,}15$. On teste uniquement les nombres premiers $\\le 13$, c’est-à-dire $2, 3, 5, 7, 11$ et $13$ :\n- $173$ est impair : non divisible par $2$.\n- $1 + 7 + 3 = 11$ n’est pas multiple de $3$ : non divisible par $3$.\n- Il ne finit ni par $0$ ni par $5$ : non divisible par $5$.\n- $173 = 7 \\times 24 + 5$ (reste $5 \\neq 0$).\n- $173 = 11 \\times 15 + 8$ (reste $8 \\neq 0$).\n- $173 = 13 \\times 13 + 4$ (reste $4 \\neq 0$).\nAucun nombre premier $\\le \\sqrt{173}$ ne divise $173$ : **$173$ est un nombre premier**.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Décomposition en facteurs premiers et fractions irréductibles',
          blocks: [
            {
              type: 'theorem',
              title: 'Décomposition en produit de facteurs premiers',
              badge: 'Exigible',
              content:
                'Tout entier naturel $n \\ge 2$ se décompose d’une **seule façon** (à l’ordre des facteurs près) en un **produit de nombres premiers**.'
            },
            {
              type: 'definition',
              title: 'Nombres premiers entre eux et fraction irréductible',
              content:
                '- Deux entiers positifs $a$ et $b$ sont **premiers entre eux** si leur seul diviseur commun est $1$ (donc $\\text{PGCD}(a, b) = 1$).\n- Une fraction $\\dfrac{a}{b}$ ($b \\neq 0$) est **irréductible** quand $a$ et $b$ sont premiers entre eux : on ne peut plus la simplifier.'
            },
            {
              type: 'example',
              title: 'Décomposer $360$ et $504$, puis rendre $\\dfrac{360}{504}$ irréductible',
              statement:
                '1. Décomposer $360$ et $504$ en produits de facteurs premiers.\n2. Rendre irréductible la fraction $\\dfrac{360}{504}$.',
              solution:
                '1. On divise successivement par les nombres premiers dans l’ordre ($2, 3, 5, 7\\dots$) :\n$$360 = 2 \\times 180 = 2^2 \\times 90 = 2^3 \\times 45 = 2^3 \\times 3^2 \\times 5$$\n$$504 = 2 \\times 252 = 2^2 \\times 126 = 2^3 \\times 63 = 2^3 \\times 3^2 \\times 7$$\n\n2. On remplace le haut et le bas par ces décompositions, puis on simplifie :\n$$\\frac{360}{504} = \\frac{2^3 \\times 3^2 \\times 5}{2^3 \\times 3^2 \\times 7} = \\frac{5}{7}$$\nComme $5$ et $7$ sont premiers entre eux, la fraction irréductible est **$\\dfrac{5}{7}$**.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. PGCD, PPCM et problèmes types Brevet',
          blocks: [
            {
              type: 'property',
              title: 'Trouver le PGCD et le PPCM avec les décompositions',
              content:
                'Une fois $a$ et $b$ décomposés en facteurs premiers :\n- Le **PGCD** (Plus Grand Commun Diviseur) est le produit des facteurs **communs** avec le **plus petit exposant**.\n- Le **PPCM** (Plus Petit Commun Multiple non nul) est le produit de **tous** les facteurs présents avec le **plus grand exposant**.\n\n*Astuce de vérification* : $\\text{PGCD}(a, b) \\times \\text{PPCM}(a, b) = a \\times b$.'
            },
            {
              type: 'example',
              title: 'Les deux grands problèmes du Brevet (coffrets et engrenages)',
              statement:
                '**Problème A (Partage maximal)** : Un chocolatier a $360$ chocolats noirs et $504$ chocolats au lait. Il veut faire le **nombre maximal** de coffrets identiques en utilisant **tous** les chocolats. Combien de coffrets fera-t-il et que contiendra chacun ?\n\n**Problème B (Engrenages)** : Une roue A de $18$ dents entraîne une roue B de $24$ dents. Au bout de combien de tours complets de chaque roue reviendront-elles pour la première fois dans leur position de départ ?',
              solution:
                '**Problème A** : Le nombre de coffrets doit diviser à la fois $360$ et $504$ et être le plus grand possible : c’est le **$\\text{PGCD}(360, 504)$**.\nOr $360 = 2^3 \\times 3^2 \\times 5$ et $504 = 2^3 \\times 3^2 \\times 7$, donc :\n$$\\text{PGCD}(360, 504) = 2^3 \\times 3^2 = 8 \\times 9 = 72$$\nIl peut faire au maximum **$72$ coffrets**, contenant chacun $\\dfrac{360}{72} = 5$ chocolats noirs et $\\dfrac{504}{72} = 7$ chocolats au lait.\n\n**Problème B** : Le nombre de dents qui passent au point de contact doit être un **multiple commun** de $18$ et $24$, le plus petit possible : c’est le **$\\text{PPCM}(18, 24)$**.\nOr $18 = 2 \\times 3^2$ et $24 = 2^3 \\times 3$, donc :\n$$\\text{PPCM}(18, 24) = 2^3 \\times 3^2 = 72 \\text{ dents}$$\n- La roue A aura fait $\\dfrac{72}{18} = 4$ tours ;\n- La roue B aura fait $\\dfrac{72}{24} = 3$ tours.'
            },
            {
              type: 'warning',
              title: 'Ne pas confondre PGCD et PPCM',
              content:
                '- **Partager, découper, répartir en lots identiques maximaux** $\\implies$ on cherche un **diviseur** commun $\\implies$ **PGCD** (résultat plus petit que les nombres de départ).\n- **Engrenages, phares qui clignotent ensemble, trains qui repartent en même temps** $\\implies$ on cherche un **multiple** commun $\\implies$ **PPCM** (résultat plus grand que les nombres de départ).'
            },
            {
              type: 'agrege',
              title: 'De la 3e à la sécurité sur Internet (RSA)',
              content:
                'Multiplier deux très grands nombres premiers est instantané, mais retrouver les deux facteurs à partir du résultat est quasiment impossible pour un ordinateur ! C’est exactement cette idée qui sécurise les paiements par carte bancaire (chiffrement **RSA**), étudié en Terminale Maths Expertes.'
            }
          ]
        }
      ],
      summary: [
        'Un nombre premier a **exactement deux diviseurs** ($1$ et lui-même) : $0$ et $1$ ne sont pas premiers ; $2$ est le seul premier pair.',
        'Tester la primalité de $n$ : vérifier qu’aucun nombre premier $p \\le \\sqrt{n}$ ne divise $n$.',
        'Tout entier $\\ge 2$ se décompose de façon unique en produit de facteurs premiers (idéal pour rendre une fraction irréductible).',
        'PGCD = facteurs communs avec le **plus petit** exposant (problèmes de partage en lots maximaux).',
        'PPCM = tous les facteurs avec le **plus grand** exposant (engrenages, événements qui se répètent ensemble).'
      ]
    },

    {
      id: '3e-2',
      level: '3e',
      number: 2,
      title: 'Calcul littéral, identités remarquables et équations (produit nul, x² = a)',
      subtitle: 'Factoriser rapidement et résoudre ses premières équations du second degré',
      duration: '4h d’étude',
      prerequisites: [
        'Double distributivité, factorisation et équations du 1er degré (4e-3)',
        'Racine carrée d’un nombre positif (4e-4)'
      ],
      objectives: [
        'Développer et factoriser avec les identités remarquables, surtout $a^2 - b^2 = (a-b)(a+b)$',
        'Choisir la forme la plus pratique (développée ou factorisée) selon la question',
        'Résoudre une équation produit nul après avoir factorisé si nécessaire',
        'Résoudre toute équation du type $x^2 = a$ selon le signe de $a$'
      ],
      agregIntro:
        'En 3e, le calcul littéral permet de résoudre pour la première fois des équations avec des $x^2$ ! Au Brevet, repérer une différence de deux carrés $a^2 - b^2$ et rédiger proprement une équation produit nul sont des réflexes très rentables — et indispensables pour bien démarrer la Seconde.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Les identités remarquables',
          blocks: [
            {
              type: 'theorem',
              title: 'Les trois identités remarquables',
              badge: 'Exigible',
              content:
                'Ce sont trois raccourcis de la double distributivité à connaître par cœur dans les deux sens : pour **développer** vite et surtout pour **factoriser**.\n\nPour tous nombres $a$ et $b$ :\n1. **Carré d’une somme** : $(a + b)^2 = a^2 + 2ab + b^2$\n2. **Carré d’une différence** : $(a - b)^2 = a^2 - 2ab + b^2$\n3. **Différence de deux carrés (pilier de la 3e)** :\n$$(a + b)(a - b) = a^2 - b^2 \\qquad \\Longleftrightarrow \\qquad a^2 - b^2 = (a - b)(a + b)$$'
            },
            {
              type: 'proof',
              title: 'Vérification par double distributivité',
              exigible: true,
              content:
                'En développant simplement :\n- $(a + b)^2 = (a + b)(a + b) = a^2 + ab + ba + b^2 = a^2 + 2ab + b^2$ ;\n- $(a - b)^2 = (a - b)(a - b) = a^2 - ab - ba + b^2 = a^2 - 2ab + b^2$ ;\n- $(a + b)(a - b) = a^2 - ab + ba - b^2 = a^2 - b^2$ (les termes $-ab$ et $+ab$ s’annulent !).'
            },
            {
              type: 'method',
              title: 'Comment factoriser sans hésiter ?',
              steps: [
                '**Réflexe 1 (toujours en premier)** : chercher un **facteur commun** à tous les termes (nombre, $x$ ou parenthèse entière).',
                '**Réflexe 2 (s’il n’y a pas de facteur commun)** : compter les termes : avec **2 termes** séparés par un $-$, penser à **$A^2 - B^2 = (A - B)(A + B)$** ; avec **3 termes**, vérifier si c’est un carré parfait $A^2 \\pm 2AB + B^2$.'
              ]
            },
            {
              type: 'example',
              title: 'Factoriser avec $a^2 - b^2$ (niveau Brevet)',
              statement:
                'Factoriser : $A = 9x^2 - 25$ et $B = (2x - 3)^2 - 16$.',
              solution:
                '- Pour $A$, on reconnaît $(3x)^2 - 5^2$ (forme $a^2 - b^2$ avec $a = 3x$ et $b = 5$) :\n$$A = (3x - 5)(3x + 5)$$\n- Pour $B$, on reconnaît $(2x - 3)^2 - 4^2$ (forme $a^2 - b^2$ avec $a = 2x - 3$ et $b = 4$) :\n$$\\begin{aligned} B &= \\big[(2x - 3) - 4\\big]\\big[(2x - 3) + 4\\big] \\\\ &= (2x - 7)(2x + 1) \\end{aligned}$$'
            },
            {
              type: 'warning',
              title: 'L’oubli du double produit et le piège de $a^2 + b^2$',
              content:
                '- **Erreur n°1** : écrire $(a + b)^2 = a^2 + b^2$ ! Vérifie avec $3$ et $4$ : $(3 + 4)^2 = 49$, alors que $3^2 + 4^2 = 25$. N’oublie jamais le **$+2ab$** !\n- Attention : **$a^2 + b^2$ ne se factorise pas** (par exemple, $x^2 + 9$ reste tel quel).'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Équations produit nul',
          blocks: [
            {
              type: 'theorem',
              title: 'Règle du produit nul',
              badge: 'Exigible',
              content:
                'Pour qu’une multiplication donne $0$, il faut forcément que l’un des facteurs vaille $0$.\n\n**Un produit de facteurs est nul si et seulement si au moins l’un de ses facteurs est nul** :\n$$A \\times B = 0 \\iff A = 0 \\quad \\text{ou} \\quad B = 0$$'
            },
            {
              type: 'method',
              title: 'Résoudre une équation produit nul en 4 étapes',
              steps: [
                'Si le côté droit ne vaut pas $0$, **tout passer du même côté** pour obtenir « $\\dots = 0$ ».',
                '**Factoriser** le côté gauche (facteur commun ou $A^2 - B^2$).',
                'Écrire la phrase-type du produit nul, puis résoudre chacune des deux équations du 1er degré.',
                'Conclure en donnant **toutes** les solutions (en valeurs exactes).'
              ]
            },
            {
              type: 'example',
              title: 'Rédaction modèle Brevet : factoriser puis résoudre',
              statement:
                'Résoudre l’équation $(3x + 1)(x - 4) + (3x + 1)(x + 10) = 0$.',
              solution:
                'À gauche, on a une somme et pas encore un produit : on factorise d’abord par $(3x + 1)$ :\n$$\\begin{aligned} (3x + 1)\\big[(x - 4) + (x + 10)\\big] &= 0 \\\\ (3x + 1)(2x + 6) &= 0 \\end{aligned}$$\nOr, un produit de facteurs est nul si et seulement si au moins l’un de ses facteurs est nul :\n$$3x + 1 = 0 \\qquad \\text{ou} \\qquad 2x + 6 = 0$$\n$$3x = -1 \\qquad \\text{ou} \\qquad 2x = -6$$\n$$x = -\\frac{1}{3} \\qquad \\text{ou} \\qquad x = -3$$\nLes deux solutions exactes sont **$x = -\\dfrac{1}{3}$** et **$x = -3$**.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Équations du type $x^2 = a$',
          blocks: [
            {
              type: 'theorem',
              title: 'Solutions de l’équation $x^2 = a$',
              badge: 'Exigible',
              content:
                'Le nombre de solutions de $x^2 = a$ dépend du signe de $a$ :\n- Si **$a > 0$**, il y a **deux solutions opposées** : **$x = \\sqrt{a}$** et **$x = -\\sqrt{a}$**.\n- Si **$a = 0$**, il y a **une seule solution** : **$x = 0$**.\n- Si **$a < 0$**, il n’y a **aucune solution** (un carré est toujours positif ou nul).'
            },
            {
              type: 'proof',
              title: 'Pourquoi $x^2 = a$ a deux solutions quand $a > 0$ ?',
              exigible: true,
              content:
                'Comme $a > 0$, on peut écrire $a = (\\sqrt{a})^2$. L’équation devient une différence de deux carrés :\n$$x^2 = a \\iff x^2 - (\\sqrt{a})^2 = 0 \\iff (x - \\sqrt{a})(x + \\sqrt{a}) = 0$$\nD’après la règle du produit nul, on obtient $x = \\sqrt{a}$ ou $x = -\\sqrt{a}$.'
            },
            {
              type: 'example',
              title: 'Résoudre trois équations avec $x^2$',
              statement:
                'Résoudre : (1) $2x^2 - 18 = 0$ ; (2) $x^2 + 5 = 0$ ; (3) $x^2 = 7$.',
              solution:
                '1. $2x^2 - 18 = 0 \\iff 2x^2 = 18 \\iff x^2 = 9$. Comme $9 > 0$, il y a deux solutions : **$x = 3$** et **$x = -3$**.\n2. $x^2 + 5 = 0 \\iff x^2 = -5$. Comme $-5 < 0$, cette équation n’a **aucune solution**.\n3. Comme $7 > 0$, les deux solutions exactes sont **$x = \\sqrt{7}$** et **$x = -\\sqrt{7}$**.'
            },
            {
              type: 'warning',
              title: 'Ne pas oublier la solution négative ni diviser par $x$',
              content:
                '- En algèbre, $x^2 = 9$ a **deux** solutions ($3$ et $-3$), contrairement à Pythagore où une longueur est forcément positive.\n- Ne **divise jamais** une équation par $x$ : sur $x^2 = 5x$, diviser par $x$ ferait disparaître la solution $x = 0$ ! Factorise plutôt : $x^2 - 5x = 0 \\iff x(x - 5) = 0$, donc $x = 0$ ou $x = 5$.'
            },
            {
              type: 'agrege',
              title: 'Suite au lycée : le discriminant $\\Delta$',
              content:
                'En Première, tu verras que toute équation du second degré $ax^2 + bx + c = 0$ se ramène à une équation $X^2 = \\Delta$, avec exactement les mêmes $3$ cas ($2$, $1$ ou $0$ solution). Et en Terminale Maths Expertes, on invente même un nombre $i$ vérifiant $i^2 = -1$ !'
            }
          ]
        }
      ],
      summary: [
        'Identités remarquables : $(a+b)^2 = a^2 + 2ab + b^2$, $(a-b)^2 = a^2 - 2ab + b^2$, $a^2 - b^2 = (a-b)(a+b)$.',
        'Pour factoriser : chercher d’abord un **facteur commun**, sinon penser à **$a^2 - b^2$**.',
        'Produit nul : $A \\times B = 0 \\iff A = 0$ ou $B = 0$ (toujours avoir $= 0$ à droite !).',
        'Équation $x^2 = a$ : deux solutions $\\sqrt{a}$ et $-\\sqrt{a}$ si $a > 0$, une seule ($0$) si $a = 0$, aucune si $a < 0$.',
        'Ne jamais diviser les deux membres d’une équation par $x$.'
      ]
    },

    {
      id: '3e-3',
      level: '3e',
      number: 3,
      title: 'Notion de fonction : images, antécédents et courbes',
      subtitle: 'Vocabulaire, calculs, tableaux de valeurs et lectures graphiques',
      duration: '3h d’étude',
      prerequisites: [
        'Lire et placer un point dans un repère $(x\\,;\\,y)$ (5e-1)',
        'Remplacer $x$ par un nombre et résoudre une équation (4e-3, 3e-2)'
      ],
      objectives: [
        'Distinguer sans jamais les confondre l’image et l’antécédent d’un nombre',
        'Calculer une image et trouver des antécédents en résolvant une équation',
        'Lire et exploiter un tableau de valeurs et une courbe représentative',
        'Vérifier par le calcul si un point appartient à la courbe d’une fonction'
      ],
      agregIntro:
        'Une fonction sert à décrire comment une grandeur dépend d’une autre (le prix selon la quantité, la hauteur d’une balle selon le temps…). Au Brevet, tout devient très simple dès qu’on ne confond plus le nombre de départ (l’**antécédent**, lu sur l’axe horizontal) et le résultat d’arrivée (l’**image**, lue sur l’axe vertical).',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Fonction, image et antécédent',
          blocks: [
            {
              type: 'definition',
              title: 'Fonction, image et antécédent',
              content:
                'Une **fonction** $f$, c’est comme une **machine** qui transforme chaque nombre de départ $x$ en **un seul** nombre d’arrivée, noté **$f(x)$** (on lit « $f$ de $x$ »). On note :\n$$f : x \\longmapsto f(x)$$\n\nQuand $f(a) = b$, on dit au choix :\n- **$b$ est l’image de $a$** par la fonction $f$ ;\n- **$a$ est un antécédent de $b$** par la fonction $f$.'
            },
            {
              type: 'property',
              title: 'Une seule image, mais 0, 1 ou plusieurs antécédents',
              content:
                '- Un nombre $a$ a **au plus une seule** image par $f$ (la machine ne peut pas sortir deux résultats différents pour la même entrée).\n- En revanche, un résultat $b$ peut avoir **$0$, $1$, ou plusieurs** antécédents.\n\n*Exemple* : avec $f(x) = x^2$, le nombre $9$ a deux antécédents ($3$ et $-3$), $0$ en a un seul ($0$), et $-4$ n’en a aucun !'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Calculer une image ou un antécédent',
          blocks: [
            {
              type: 'method',
              title: 'Image vs antécédent : quel calcul faire ?',
              steps: [
                '**Calculer l’image de $a$** : remplacer $x$ par $a$ dans la formule de $f(x)$ et calculer (avec des parenthèses si $a$ est négatif !).',
                '**Trouver les antécédents de $b$** : poser et **résoudre l’équation $f(x) = b$**.'
              ]
            },
            {
              type: 'example',
              title: 'Images, antécédents et appartenance à la courbe',
              statement:
                'On considère la fonction définie par $f(x) = x^2 - 4x + 3$.\n1. Calculer l’image de $-2$ et celle de $2$ par $f$.\n2. Déterminer les antécédents de $3$ par $f$.\n3. Le point $A(5\\,;\\,8)$ appartient-il à la courbe représentative $\\mathcal{C}_f$ de $f$ ?',
              solution:
                '1. **Images** :\n$$f(-2) = (-2)^2 - 4 \\times (-2) + 3 = 4 + 8 + 3 = 15$$\n$$f(2) = 2^2 - 4 \\times 2 + 3 = 4 - 8 + 3 = -1$$\nL’image de $-2$ est $15$ et l’image de $2$ est $-1$.\n\n2. **Antécédents de $3$** : on résout l’équation $f(x) = 3$ :\n$$\\begin{aligned} x^2 - 4x + 3 &= 3 \\\\ x^2 - 4x &= 0 \\\\ x(x - 4) &= 0 \\end{aligned}$$\nD’après la règle du produit nul, $x = 0$ ou $x - 4 = 0$, soit $x = 0$ ou $x = 4$.\nLes antécédents de $3$ par $f$ sont donc **$0$ et $4$**.\n\n3. **Test d’appartenance** : calculons $f(x_A) = f(5)$ :\n$$f(5) = 5^2 - 4 \\times 5 + 3 = 25 - 20 + 3 = 8 = y_A$$\nComme $f(5) = y_A$, le point **$A(5\\,;\\,8)$ appartient bien à la courbe $\\mathcal{C}_f$**.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Courbe représentative et lectures graphiques',
          blocks: [
            {
              type: 'definition',
              title: 'Courbe représentative $\\mathcal{C}_f$',
              content:
                'Dans un repère, la **courbe représentative** $\\mathcal{C}_f$ de $f$ rassemble tous les points de coordonnées $(x\\,;\\,f(x))$ :\n$$M(x_M\\,;\\,y_M) \\in \\mathcal{C}_f \\iff y_M = f(x_M)$$\n\n**Repère visuel** :\n- **A**ntécédents ($x$) $\\to$ sur l’axe horizontal des **A**bscisses.\n- **I**mages ($f(x)$) $\\to$ sur l’axe vertical des ordonnées.'
            },
            {
              type: 'svg',
              title: 'Courbe de f(x) = x² - 4x + 3 : lecture d’image et d’antécédents',
              caption: 'En bleu : lecture de l’image $f(2) = -1$ (on part de $x=2$ sur l’axe horizontal). En vert : lecture des deux antécédents de $3$ (la droite horizontale $y=3$ coupe la courbe en $x=0$ et $x=4$).',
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
              title: 'Lire sur un graphique ne remplace pas un calcul',
              content:
                'Au Brevet, une **lecture graphique** donne seulement une valeur approchée : si l’énoncé demande « déterminer par le calcul » ou « prouver que le point appartient à $\\mathcal{C}_f$ », une simple lecture rapporte $0$ point. Et n’écris jamais $f(x) = 15$ à la place de $f(-2) = 15$ !'
            },
            {
              type: 'agrege',
              title: 'Bien distinguer $f$ et $f(x)$ — cap sur la Seconde',
              content:
                'Ne confonds pas $f$ (la fonction, c’est-à-dire la machine) et $f(x)$ (le nombre qui sort de la machine). En Seconde, tu étudieras les **tableaux de variations** et les fonctions de référence (carré, inverse, racine carrée) en reliant toujours formule et courbe.'
            }
          ]
        }
      ],
      summary: [
        'Une fonction $f$ transforme chaque nombre $x$ en **un seul** résultat $f(x)$ : $b$ est **l’image** de $a$, $a$ est **un antécédent** de $b$.',
        'Calculer l’image de $a$ : remplacer $x$ par $a$ dans la formule de $f(x)$.',
        'Trouver les antécédents de $b$ : résoudre l’équation $f(x) = b$.',
        'Sur le graphique : **A**ntécédent sur l’axe des **A**bscisses (horizontal), image sur l’axe des ordonnées (vertical).',
        'Un point $A(x_A\\,;\\,y_A)$ appartient à la courbe $\\mathcal{C}_f$ si et seulement si $f(x_A) = y_A$.'
      ]
    },

    {
      id: '3e-4',
      level: '3e',
      number: 4,
      title: 'Fonctions linéaires, fonctions affines et pourcentages',
      subtitle: 'Droites, pente, ordonnée à l’origine et coefficients multiplicateurs',
      duration: '3h30 d’étude',
      prerequisites: [
        'Proportionnalité et pourcentages (6e-3)',
        'Notion de fonction (3e-3) et équations du 1er degré (4e-3)'
      ],
      objectives: [
        'Reconnaître une fonction linéaire ou affine et lire $a$ et $b$ sur sa droite',
        'Retrouver la formule d’une fonction affine par le calcul à partir de deux images',
        'Traduire une hausse ou une baisse en pourcentage par un coefficient multiplicateur',
        'Calculer une évolution globale ou retrouver un prix avant réduction'
      ],
      agregIntro:
        'Abonnement de cinéma, facture de téléphone, soldes ou hausse des prix : les fonctions affines et les pourcentages servent partout au quotidien ! Au Brevet, comparer deux tarifs sur un graphique et retrouver un prix initial après réduction sont des questions très classiques.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Fonctions linéaires et fonctions affines',
          blocks: [
            {
              type: 'definition',
              title: 'Fonction affine et fonction linéaire',
              content:
                'Une **fonction affine** $f(x) = ax + b$, c’est comme un tarif avec un **prix fixe de départ $b$** (abonnement) plus **$a$ euros par unité**. Quand il n’y a pas de prix fixe ($b = 0$), c’est une simple proportionnalité : une **fonction linéaire**.\n\nPour deux nombres fixés $a$ et $b$ :\n- $f : x \\longmapsto ax + b$ est une **fonction affine** : $a$ est le **coefficient directeur** (la pente) et $b$ est l’**ordonnée à l’origine** (car $f(0) = b$).\n- Si **$b = 0$**, $f(x) = ax$ est une **fonction linéaire** (proportionnalité de coefficient $a$).\n- Si **$a = 0$**, $f(x) = b$ est une **fonction constante**.'
            },
            {
              type: 'theorem',
              title: 'Droite représentative et formule du coefficient directeur $a$',
              badge: 'Exigible',
              content:
                '1. La courbe d’une fonction affine $f(x) = ax + b$ est une **droite** qui coupe l’axe vertical au point $(0\\,;\\,b)$ (elle passe par l’**origine $O(0\\,;\\,0)$** si et seulement si elle est linéaire).\n- Si $a > 0$, la droite **monte** ; si $a < 0$, elle **descend** ; si $a = 0$, elle est **horizontale**.\n\n2. Pour deux nombres différents $x_1 \\neq x_2$, la pente $a$ se calcule avec la formule :\n$$a = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}$$'
            },
            {
              type: 'proof',
              title: 'D’où vient la formule de $a$ ?',
              exigible: true,
              content:
                'Pour $f(x) = ax + b$ et $x_1 \\neq x_2$, calculons la différence des deux images (les $b$ s’éliminent !) :\n$$f(x_2) - f(x_1) = (ax_2 + b) - (ax_1 + b) = ax_2 - ax_1 = a(x_2 - x_1)$$\nComme $x_2 - x_1 \\neq 0$, on divise les deux côtés par $x_2 - x_1$ :\n$$a = \\frac{f(x_2) - f(x_1)}{x_2 - x_1}$$'
            },
            {
              type: 'example',
              title: 'Retrouver une fonction affine à partir de deux images',
              statement:
                'Déterminer l’expression de la fonction affine $f$ telle que $f(2) = 5$ et $f(6) = -7$.',
              solution:
                'Comme $f$ est affine, elle s’écrit $f(x) = ax + b$.\n\n1. **On calcule $a$** :\n$$a = \\frac{f(6) - f(2)}{6 - 2} = \\frac{-7 - 5}{4} = \\frac{-12}{4} = -3$$\nOn sait donc déjà que $f(x) = -3x + b$.\n\n2. **On calcule $b$** en utilisant $f(2) = 5$ :\n$$-3 \\times 2 + b = 5 \\iff -6 + b = 5 \\iff b = 11$$\nConclusion : **$f(x) = -3x + 11$**. *(Vérification : $f(6) = -3 \\times 6 + 11 = -7$ !)*'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Pourcentages d’évolution et coefficients multiplicateurs',
          blocks: [
            {
              type: 'theorem',
              title: 'Augmenter ou diminuer de $t\\%$',
              badge: 'Clé Brevet',
              content:
                'Appliquer une hausse ou une baisse en pourcentage, c’est simplement **multiplier** par un nombre appelé **coefficient multiplicateur** (donc c’est une fonction linéaire !).\n\n- **Augmenter** de $t\\%$ $\\iff$ multiplier par **$1 + \\dfrac{t}{100}$** :\n$$x \\longmapsto \\left(1 + \\frac{t}{100}\\right) x$$\n- **Diminuer** de $t\\%$ $\\iff$ multiplier par **$1 - \\dfrac{t}{100}$** :\n$$x \\longmapsto \\left(1 - \\frac{t}{100}\\right) x$$\n\n**Plusieurs évolutions à la suite** : on **multiplie** les coefficients multiplicateurs : $CM_{\\text{global}} = CM_1 \\times CM_2$.'
            },
            {
              type: 'proof',
              title: 'Pourquoi multiplie-t-on par $1 + \\dfrac{t}{100}$ ?',
              exigible: false,
              content:
                'Augmenter $x$ de $t\\%$, c’est ajouter $\\dfrac{t}{100}x$ à $x$. On factorise par $x$ :\n$$x + \\frac{t}{100}x = x \\times 1 + x \\times \\frac{t}{100} = \\left(1 + \\frac{t}{100}\\right)x$$\nMême calcul avec le signe $-$ pour une diminution.'
            },
            {
              type: 'example',
              title: 'Retrouver un prix initial et enchaîner deux évolutions (type Brevet)',
              statement:
                '1. Après une baisse de $20\\%$, un ordinateur coûte $680$ €. Quel était son prix de départ ?\n2. Un article subit une hausse de $20\\%$ puis une baisse de $20\\%$. Quel est le pourcentage d’évolution global ?',
              solution:
                '1. Baisser de $20\\%$ revient à multiplier par $CM = 1 - \\dfrac{20}{100} = 0{,}8$.\nSoit $x$ le prix de départ : $0{,}8x = 680 \\implies x = \\dfrac{680}{0{,}8} = 850$.\nLe prix initial était de **$850$ €**.\n\n2. Une hausse de $20\\%$ correspond à $\\times 1{,}2$, et une baisse de $20\\%$ à $\\times 0{,}8$. Le coefficient global vaut :\n$$CM_{\\text{global}} = 1{,}2 \\times 0{,}8 = 0{,}96 = 1 - 0{,}04 = 1 - \\frac{4}{100}$$\nAu final, l’article a subi une **baisse globale de $4\\%$** !'
            },
            {
              type: 'warning',
              title: 'Ne jamais additionner deux pourcentages d’évolution !',
              content:
                'Une hausse de $20\\%$ suivie d’une baisse de $20\\%$ ne ramène **pas** au prix de départ (la baisse s’applique sur un prix plus élevé !). De même, pour annuler une baisse de $20\\%$, on **divise** par $0{,}8$ (on n’ajoute surtout pas $20\%$ !).'
            },
            {
              type: 'agrege',
              title: 'Cap sur le lycée : dérivées et suites géométriques',
              content:
                'La formule de la pente $a = \\dfrac{f(x_2)-f(x_1)}{x_2-x_1}$ servira en Première à définir la **dérivée** d’une fonction. Quant aux coefficients multiplicateurs répétés plusieurs fois, ils donneront les **suites géométriques**.'
            }
          ]
        }
      ],
      summary: [
        'Fonction affine : $f(x) = ax + b$, représentée par une droite qui coupe l’axe vertical en $b$ et de pente $a = \\dfrac{f(x_2)-f(x_1)}{x_2-x_1}$.',
        'Fonction linéaire : $f(x) = ax$ ($b = 0$), droite passant par l’origine $O(0\\,;\\,0)$ (proportionnalité).',
        'Hausse de $t\\%$ $\\iff \\times\\left(1 + \\dfrac{t}{100}\\right)$ ; baisse de $t\\%$ $\\iff \\times\\left(1 - \\dfrac{t}{100}\\right)$.',
        'Pour retrouver un prix **avant** une évolution, on **divise** par le coefficient multiplicateur.',
        'Évolutions successives : toujours **multiplier** les coefficients multiplicateurs, jamais additionner les pourcentages.'
      ]
    },

    {
      id: '3e-5',
      level: '3e',
      number: 5,
      title: 'Théorème de Thalès (papillon inclus), réciproque et homothéties',
      subtitle: 'Calculs de longueurs, preuve de parallélisme et agrandissements-réductions',
      duration: '4h d’étude',
      prerequisites: [
        'Théorème de Thalès emboîté et triangles semblables (4e-5)',
        'Produits en croix et égalité de fractions (5e-3)'
      ],
      objectives: [
        'Appliquer le théorème direct de Thalès en configuration emboîtée ou papillon',
        'Rédiger proprement la réciproque et la contraposée de Thalès en vérifiant l’ordre des points',
        'Construire l’image d’une figure par une homothétie de rapport positif ou négatif',
        'Connaître l’effet d’une homothétie sur les longueurs et les aires'
      ],
      agregIntro:
        'En 3e, le théorème de Thalès fonctionne aussi en **configuration papillon** (deux triangles opposés par le sommet) et sa **réciproque** permet de prouver que deux droites sont parallèles. Avec Pythagore, c’est le grand pilier de géométrie du Brevet — relié à une nouvelle transformation : l’**homothétie**.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Théorème direct de Thalès : emboîté et papillon',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème de Thalès (les deux configurations)',
              badge: 'Exigible',
              content:
                '**Thalès = agrandissement ou réduction proportionnelle** entre deux triangles, qu’ils soient l’un dans l’autre (emboîtés) ou face à face (papillon).\n\nSoient deux droites **$(BM)$** et **$(CN)$** sécantes en un point $A$ (distinct de $B, M, C, N$).\nSi les droites **$(BC)$ et $(MN)$ sont parallèles**, alors :\n$$\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$$'
            },
            {
              type: 'svg',
              title: 'Les deux configurations de Thalès : emboîtée et papillon',
              caption: 'Dans les deux figures, $(BM)$ et $(CN)$ se coupent en $A$ et $(MN) \\parallel (BC)$ : les côtés de $AMN$ et $ABC$ sont proportionnels ($\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$).',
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
              title: 'Calcul de longueurs en configuration papillon (type Brevet)',
              statement:
                'Les droites $(BM)$ et $(CN)$ sont sécantes en $A$ avec $A \\in [BM]$ et $A \\in [CN]$. On sait que $(MN) \\parallel (BC)$, $AM = 4\\text{ cm}$, $AB = 6\\text{ cm}$, $AC = 7{,}5\\text{ cm}$ et $BC = 9\\text{ cm}$. Calculer $AN$ et $MN$.',
              solution:
                'Les droites $(BM)$ et $(CN)$ sont sécantes en $A$ et les droites $(MN)$ et $(BC)$ sont parallèles.\nD’après le **théorème de Thalès**, on a :\n$$\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$$\nEn remplaçant par les valeurs connues :\n$$\\frac{4}{6} = \\frac{AN}{7{,}5} = \\frac{MN}{9}$$\n- **Calcul de $AN$** : $AN = \\dfrac{4 \\times 7{,}5}{6} = \\dfrac{30}{6} = 5\\text{ cm}$.\n- **Calcul de $MN$** : $MN = \\dfrac{4 \\times 9}{6} = \\dfrac{36}{6} = 6\\text{ cm}$.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Réciproque et contraposée : prouver le parallélisme',
          blocks: [
            {
              type: 'theorem',
              title: 'Réciproque et contraposée du théorème de Thalès',
              badge: 'Clé Brevet',
              content:
                'Soient deux droites $(BM)$ et $(CN)$ sécantes en $A$ :\n- **Réciproque** : si **les points $A, B, M$ et $A, C, N$ sont alignés dans le même ordre**, ET si **$\\dfrac{AM}{AB} = \\dfrac{AN}{AC}$**, alors les droites **$(MN)$ et $(BC)$ sont parallèles**.\n- **Contraposée** : si $\\dfrac{AM}{AB} \\neq \\dfrac{AN}{AC}$, alors les droites $(MN)$ et $(BC)$ ne sont **pas parallèles**.'
            },
            {
              type: 'example',
              title: 'Rédaction modèle Brevet : réciproque et contraposée',
              statement:
                'Les droites $(BM)$ et $(CN)$ sont sécantes en $A$ de sorte que $A, M, B$ et $A, N, C$ soient alignés dans le même ordre.\n1. Cas 1 : $AM = 4{,}2$, $AB = 7$, $AN = 5{,}4$ et $AC = 9$. Les droites $(MN)$ et $(BC)$ sont-elles parallèles ?\n2. Cas 2 : $AM = 5$, $AB = 8$, $AN = 7$ et $AC = 11$. Les droites $(MN)$ et $(BC)$ sont-elles parallèles ?',
              solution:
                '1. On calcule **séparément** les deux rapports :\n- **D’une part** : $\\dfrac{AM}{AB} = \\dfrac{4{,}2}{7} = 0{,}6$ (exact).\n- **D’autre part** : $\\dfrac{AN}{AC} = \\dfrac{5{,}4}{9} = 0{,}6$ (exact).\nOn constate que $\\dfrac{AM}{AB} = \\dfrac{AN}{AC}$. De plus, les points $A, M, B$ et $A, N, C$ sont **alignés dans le même ordre**.\nD’après la **réciproque du théorème de Thalès**, les droites **$(MN)$ et $(BC)$ sont parallèles**.\n\n2. On compare les fractions exactes $\\dfrac{5}{8}$ et $\\dfrac{7}{11}$ par **produits en croix** :\n- **D’une part** : $5 \\times 11 = 55$.\n- **D’autre part** : $8 \\times 7 = 56$.\nComme $55 \\neq 56$, on a $\\dfrac{AM}{AB} \\neq \\dfrac{AN}{AC}$.\nD’après la **contraposée du théorème de Thalès**, les droites $(MN)$ et $(BC)$ ne sont **pas parallèles**.'
            },
            {
              type: 'warning',
              title: 'Pas d’arrondis et ne jamais oublier l’ordre des points !',
              content:
                '1. **Jamais d’arrondi dans la réciproque** : $\\dfrac{5}{8} = 0{,}625 \\approx 0{,}6$ et $\\dfrac{7}{11} \\approx 0{,}636 \\approx 0{,}6$, pourtant ces deux fractions sont **différentes** ! Compare toujours en valeurs exactes (fractions irréductibles ou produits en croix).\n2. **L’ordre d’alignement est obligatoire** : sans lui, deux rapports peuvent être égaux sans que $(MN)$ et $(BC)$ soient parallèles.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Homothéties',
          blocks: [
            {
              type: 'definition',
              title: 'Homothétie de centre $O$ et de rapport $k \\neq 0$',
              content:
                'Une **homothétie**, c’est un **zoom** (agrandissement ou réduction) à partir d’un point fixe appelé le **centre $O$**.\n\nL’image $M\'$ d’un point $M$ par l’homothétie de centre $O$ et de rapport $k \\neq 0$ vérifie : $O, M, M\'$ sont alignés, $OM\' = |k| \\times OM$, et :\n- si **$k > 0$**, $M\'$ est du **même côté** de $O$ que $M$ (configuration emboîtée) ;\n- si **$k < 0$**, $M\'$ est de l’**autre côté** de $O$ par rapport à $M$ (configuration papillon : la figure est retournée).\n\n*Cas particuliers* : $k = 1$ ne change rien ; **$k = -1$** est exactement la **symétrie centrale** de centre $O$.'
            },
            {
              type: 'property',
              title: 'Ce qu’une homothétie conserve et multiplie',
              content:
                'Une homothétie de rapport $k \\neq 0$ **conserve** l’alignement, les angles et le parallélisme (une droite devient une droite parallèle). De plus :\n- les **longueurs** (et périmètres) sont multipliées par **$|k|$** (agrandissement si $|k| > 1$, réduction si $0 < |k| < 1$) ;\n- les **aires** sont multipliées par **$k^2$**.'
            },
            {
              type: 'agrege',
              title: 'En Seconde : une seule formule avec les vecteurs',
              content:
                'En Seconde, les deux cas $k > 0$ et $k < 0$ de l’homothétie se résumeront en une seule égalité vectorielle ultra simple : **$\\overrightarrow{OM\'} = k\\,\\overrightarrow{OM}$** !'
            }
          ]
        }
      ],
      summary: [
        'Thalès direct (emboîté ou papillon) : $(BM)$ et $(CN)$ sécantes en $A$ et $(MN) \\parallel (BC) \\implies \\dfrac{AM}{AB} = \\dfrac{AN}{AC} = \\dfrac{MN}{BC}$.',
        'Réciproque : calculs **séparés en valeurs exactes** + préciser que les points sont **alignés dans le même ordre**.',
        'Contraposée : rapports différents $\\implies$ les droites ne sont pas parallèles.',
        'Homothétie de rapport $k$ : un zoom de centre $O$ qui conserve angles et parallélisme ($k < 0$ retourne la figure).',
        'Effets d’une homothétie : longueurs $\\times |k|$ et aires $\\times k^2$.'
      ]
    },

    {
      id: '3e-6',
      level: '3e',
      number: 6,
      title: 'Trigonométrie dans le triangle rectangle',
      subtitle: 'Cosinus, sinus, tangente (SOH-CAH-TOA), relations fondamentales et valeurs remarquables',
      duration: '3h30 d’étude',
      prerequisites: [
        'Cosinus d’un angle aigu (4e-5)',
        'Théorème de Pythagore (4e-4) et calcul sur les fractions'
      ],
      objectives: [
        'Repérer sans hésiter l’hypoténuse, le côté opposé et le côté adjacent à un angle aigu',
        'Choisir et utiliser $\\cos$, $\\sin$ ou $\\tan$ (SOH-CAH-TOA) pour calculer une longueur ou un angle',
        'Démontrer et utiliser $\\cos^2\\alpha + \\sin^2\\alpha = 1$ et $\\tan\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha}$',
        'Connaître les valeurs remarquables pour $30^\\circ$, $45^\\circ$ et $60^\\circ$'
      ],
      agregIntro:
        'Pythagore sert quand on connaît deux côtés, mais que faire dès qu’un angle intervient ? C’est le rôle de la trigonométrie ! Avec le trio **sinus, cosinus, tangente** (facile à retenir grâce à **SOH-CAH-TOA**), tu peux calculer n’importe quel côté ou angle dans un triangle rectangle au Brevet.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Cosinus, sinus et tangente (SOH-CAH-TOA)',
          blocks: [
            {
              type: 'svg',
              title: 'Repérage des côtés par rapport à l’angle aigu α',
              caption: 'Dans le triangle $ABC$ rectangle en $A$, l’hypoténuse $[BC]$ est en face de l’angle droit ; pour l’angle $\\alpha = \\widehat{ABC}$, $[AB]$ est le côté adjacent (collé à $\\alpha$) et $[AC]$ est le côté opposé (en face de $\\alpha$).',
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
              title: 'Les trois formules : SOH-CAH-TOA',
              content:
                'Dans un triangle rectangle, les rapports entre deux côtés ne dépendent que de l’angle aigu $\\alpha$. Pour les retenir sans jamais les mélanger, utilise **SOH-CAH-TOA** (**S**in = **O**pp/**H**yp, **C**os = **A**dj/**H**yp, **T**an = **O**pp/**A**dj).\n\nDans un triangle $ABC$ **rectangle en $A$**, pour l’angle aigu $\\alpha = \\widehat{ABC}$ :\n$$\\sin(\\alpha) = \\frac{\\text{côté opposé}}{\\text{hypoténuse}} = \\frac{AC}{BC} \\quad ; \\quad \\cos(\\alpha) = \\frac{\\text{côté adjacent}}{\\text{hypoténuse}} = \\frac{AB}{BC} \\quad ; \\quad \\tan(\\alpha) = \\frac{\\text{côté opposé}}{\\text{côté adjacent}} = \\frac{AC}{AB}$$\n\nPour tout angle aigu ($0^\\circ < \\alpha < 90^\\circ$) : **$0 < \\sin(\\alpha) < 1$**, **$0 < \\cos(\\alpha) < 1$** et **$\\tan(\\alpha) > 0$**.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Deux relations à connaître et valeurs remarquables',
          blocks: [
            {
              type: 'theorem',
              title: 'Les deux identités trigonométriques',
              badge: 'Exigible',
              content:
                'Pour tout angle aigu $\\alpha$ :\n$$\\cos^2(\\alpha) + \\sin^2(\\alpha) = 1 \\qquad \\text{et} \\qquad \\tan(\\alpha) = \\frac{\\sin(\\alpha)}{\\cos(\\alpha)}$$\n*(Rappel : $\\cos^2(\\alpha)$ veut dire $\\big(\\cos(\\alpha)\\big)^2$.)*'
            },
            {
              type: 'proof',
              title: 'D’où viennent ces deux relations ?',
              exigible: true,
              content:
                'Soit $ABC$ un triangle rectangle en $A$ avec $\\alpha = \\widehat{ABC}$.\n\n1. **Première relation** : on additionne les carrés du cosinus et du sinus :\n$$\\cos^2(\\alpha) + \\sin^2(\\alpha) = \\left(\\frac{AB}{BC}\\right)^2 + \\left(\\frac{AC}{BC}\\right)^2 = \\frac{AB^2 + AC^2}{BC^2}$$\nD’après le **théorème de Pythagore**, $AB^2 + AC^2 = BC^2$, donc :\n$$\\cos^2(\\alpha) + \\sin^2(\\alpha) = \\frac{BC^2}{BC^2} = 1$$\n\n2. **Seconde relation** : on divise $\\sin(\\alpha)$ par $\\cos(\\alpha)$ :\n$$\\frac{\\sin(\\alpha)}{\\cos(\\alpha)} = \\frac{AC}{BC} \\div \\frac{AB}{BC} = \\frac{AC}{BC} \\times \\frac{BC}{AB} = \\frac{AC}{AB} = \\tan(\\alpha)$$'
            },
            {
              type: 'property',
              title: 'Valeurs exactes pour $30^\\circ$, $45^\\circ$ et $60^\\circ$',
              content:
                'Ces trois angles reviennent très souvent au lycée (ils viennent d’un demi-carré pour $45^\\circ$ et d’un demi-triangle équilatéral pour $30^\\circ$ et $60^\\circ$) :\n- **$30^\\circ$** : $\\sin(30^\\circ) = \\dfrac{1}{2}$, $\\cos(30^\\circ) = \\dfrac{\\sqrt{3}}{2}$, $\\tan(30^\\circ) = \\dfrac{\\sqrt{3}}{3}$.\n- **$45^\\circ$** : $\\sin(45^\\circ) = \\cos(45^\\circ) = \\dfrac{\\sqrt{2}}{2}$, $\\tan(45^\\circ) = 1$.\n- **$60^\\circ$** : $\\sin(60^\\circ) = \\dfrac{\\sqrt{3}}{2}$, $\\cos(60^\\circ) = \\dfrac{1}{2}$, $\\tan(60^\\circ) = \\sqrt{3}$.'
            },
            {
              type: 'example',
              title: 'Calculer les valeurs exactes sans calculatrice',
              statement:
                'Soit $\\alpha$ un angle aigu tel que $\\cos(\\alpha) = \\dfrac{3}{5}$. Calculer les **valeurs exactes** de $\\sin(\\alpha)$ et $\\tan(\\alpha)$.',
              solution:
                '1. On utilise $\\cos^2(\\alpha) + \\sin^2(\\alpha) = 1$ :\n$$\\sin^2(\\alpha) = 1 - \\cos^2(\\alpha) = 1 - \\left(\\frac{3}{5}\\right)^2 = 1 - \\frac{9}{25} = \\frac{16}{25}$$\nComme $\\alpha$ est un angle aigu, $\\sin(\\alpha) > 0$, donc **$\\sin(\\alpha) = \\sqrt{\\dfrac{16}{25}} = \\dfrac{4}{5}$**.\n\n2. On utilise $\\tan(\\alpha) = \\dfrac{\\sin(\\alpha)}{\\cos(\\alpha)}$ :\n$$\\tan(\\alpha) = \\frac{4/5}{3/5} = \\frac{4}{5} \\times \\frac{5}{3} = \\frac{4}{3}$$'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Méthode et rédaction au Brevet',
          blocks: [
            {
              type: 'method',
              title: 'Choisir SOH, CAH ou TOA en 3 secondes',
              steps: [
                'Vérifier et **écrire** que le triangle est **rectangle** en tel sommet.',
                'Repérer les **deux côtés** utiles (celui qu’on connaît et celui qu’on cherche) par rapport à l’angle aigu.',
                'Choisir **SOH** (Opp/Hyp), **CAH** (Adj/Hyp) ou **TOA** (Opp/Adj), écrire la formule avec les lettres de la figure, puis calculer (avec $\\arcsin, \\arccos, \\arctan$ si on cherche un angle).'
              ]
            },
            {
              type: 'example',
              title: 'Inclinaison d’une rampe d’accès (type Brevet)',
              statement:
                'Une rampe d’accès droite franchit une hauteur verticale $AC = 0{,}45\\text{ m}$ sur une longueur horizontale $AB = 6\\text{ m}$ (triangle $ABC$ rectangle en $A$).\n1. Calculer l’angle d’inclinaison $\\widehat{ABC}$ au dixième de degré près.\n2. Une norme impose que cet angle ne dépasse pas $5^\\circ$. La rampe est-elle conforme ?',
              solution:
                '1. Dans le triangle $ABC$ **rectangle en $A$**, on connaît le côté opposé $AC$ et le côté adjacent $AB$ à l’angle $\\widehat{ABC}$. On utilise donc la **tangente** (**TOA**) :\n$$\\tan\\left(\\widehat{ABC}\\right) = \\frac{AC}{AB} = \\frac{0{,}45}{6} = 0{,}075$$\nAvec la calculatrice réglée en degrés :\n$$\\widehat{ABC} = \\arctan(0{,}075) \\approx 4{,}289^\\circ \\approx 4{,}3^\\circ$$\n\n2. Comme $4{,}3^\\circ \\le 5^\\circ$, la rampe est **conforme à la norme**.'
            },
            {
              type: 'warning',
              title: 'Mode Degrés et résultats impossibles',
              content:
                '- Vérifie toujours que ta calculatrice est en mode **DEG** : $\\sin(30^\\circ)$ doit afficher $0{,}5$ (si elle affiche $-0{,}988$, elle est en Radians !).\n- Si tu trouves un cosinus ou un sinus plus grand que $1$ (ex. $1{,}2$), c’est **impossible** : tu as inversé le numérateur et le dénominateur !'
            },
            {
              type: 'agrege',
              title: 'Au lycée : le cercle trigonométrique',
              content:
                'En Seconde et Première, on placera un point $M(\\cos x\\,;\\,\\sin x)$ sur un **cercle de rayon $1$** : la relation $\\cos^2 x + \\sin^2 x = 1$ traduira alors simplement le rayon $OM = 1$, et on pourra calculer le sinus et le cosinus de n’importe quel angle !'
            }
          ]
        }
      ],
      summary: [
        'Dans un triangle rectangle : **SOH-CAH-TOA** $\\implies$ $\\sin = \\dfrac{\\text{Opp}}{\\text{Hyp}}$, $\\cos = \\dfrac{\\text{Adj}}{\\text{Hyp}}$, $\\tan = \\dfrac{\\text{Opp}}{\\text{Adj}}$.',
        'Toujours écrire « Dans le triangle ... **rectangle en ...** » avant d’utiliser une formule.',
        'Deux identités à savoir démontrer : $\\cos^2(\\alpha) + \\sin^2(\\alpha) = 1$ et $\\tan(\\alpha) = \\dfrac{\\sin(\\alpha)}{\\cos(\\alpha)}$.',
        'Pour un angle aigu, toujours $0 < \\sin(\\alpha) < 1$ et $0 < \\cos(\\alpha) < 1$.',
        'Calculatrice en mode **Degrés** ; utiliser $\\arcsin, \\arccos, \\arctan$ pour trouver un angle.'
      ]
    },

    {
      id: '3e-7',
      level: '3e',
      number: 7,
      title: 'Géométrie dans l’espace : sphère, boule, sections et échelles',
      subtitle: 'Aire et volume, sections planes et loi d’agrandissement-réduction $(k, k^2, k^3)$',
      duration: '3h30 d’étude',
      prerequisites: [
        'Volumes usuels : pavé, prisme, cylindre, pyramide, cône (6e–4e)',
        'Théorème de Pythagore (4e-4) et théorème de Thalès (3e-5)'
      ],
      objectives: [
        'Distinguer sphère et boule, calculer aire et volume, et se repérer sur la Terre (latitude, longitude)',
        'Reconnaître la forme obtenue quand on coupe un solide par un plan',
        'Appliquer la loi d’échelle : longueurs $\\times k$, aires $\\times k^2$, volumes $\\times k^3$'
      ],
      agregIntro:
        'Dans les exercices d’espace du Brevet, on retombe presque toujours sur les théorèmes du plan : **Pythagore** quand on coupe une sphère, **Thalès** quand on coupe un cône ou une pyramide ! Ajoute la règle simple $(k, k^2, k^3)$ pour les agrandissements-réductions, et tu maîtrises le chapitre.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Sphère, boule et repérage sur Terre',
          blocks: [
            {
              type: 'definition',
              title: 'Sphère, boule et coordonnées sur la Terre',
              content:
                'La **sphère**, c’est l’enveloppe creuse (comme une bulle ou un ballon) ; la **boule**, c’est tout le solide plein à l’intérieur (comme une boule de pétanque).\n\nPour un centre $O$ et un rayon $R > 0$ :\n- **Sphère** : ensemble des points $M$ à la distance exacte $OM = R$.\n- **Boule** : ensemble des points $M$ tels que $OM \\le R$.\n- **Grand cercle** : cercle de centre $O$ et de rayon $R$ (comme l’équateur et les méridiens sur la Terre).\n\n**Sur le globe terrestre**, un point est repéré par sa **latitude** (Nord ou Sud par rapport à l’équateur, de $0^\\circ$ à $90^\\circ$) et sa **longitude** (Est ou Ouest par rapport au méridien de Greenwich, de $0^\\circ$ à $180^\\circ$).'
            },
            {
              type: 'theorem',
              title: 'Aire de la sphère et volume de la boule',
              badge: 'Exigible',
              content:
                'Pour une sphère et une boule de rayon $R$ :\n$$\\mathcal{A}_{\\text{sphère}} = 4\\pi R^2 \\qquad \\text{et} \\qquad \\mathcal{V}_{\\text{boule}} = \\frac{4}{3}\\pi R^3$$'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Couper un solide par un plan (sections planes)',
          blocks: [
            {
              type: 'property',
              title: 'Forme de la section selon le solide',
              content:
                '- **Pavé droit** : coupé parallèlement à une face ou à une arête, on obtient un **rectangle**.\n- **Cylindre** : coupé perpendiculairement à son axe $\\to$ un **disque** identique à la base ; coupé parallèlement à son axe $\\to$ un **rectangle**.\n- **Pyramide ou cône** : coupé **parallèlement à la base** $\\to$ une **réduction de la base** (même polygone en plus petit pour une pyramide, petit disque pour un cône).\n- **Sphère** de rayon $R$ coupée à la distance $d = OH < R$ du centre $O$ : la section est un **cercle** de centre $H$ et de rayon $r$. Dans le triangle $OHM$ rectangle en $H$, Pythagore donne :\n$$OH^2 + r^2 = R^2 \\implies r = \\sqrt{R^2 - OH^2}$$'
            },
            {
              type: 'svg',
              title: 'Section d’une sphère par un plan et triangle rectangle OHM',
              caption: 'Le plan coupe la sphère de centre $O$ et de rayon $R$ selon un cercle de centre $H$ et de rayon $r = HM$. Dans le triangle $OHM$ rectangle en $H$, Pythagore donne $OH^2 + HM^2 = OM^2$, soit $d^2 + r^2 = R^2$.',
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
              title: 'Calculer le rayon de la section d’une sphère',
              statement:
                'Une boule de pétanque de centre $O$ et de rayon $R = 3{,}7\\text{ cm}$ est coupée par un plan à une distance $OH = 1{,}2\\text{ cm}$ de son centre. Calculer le rayon exact de la section.',
              solution:
                'La section d’une sphère par un plan est un **cercle** de centre $H$ et de rayon $r = HM$ (avec $OM = R = 3{,}7\\text{ cm}$).\nLe triangle $OHM$ est **rectangle en $H$**. D’après le théorème de Pythagore :\n$$\\begin{aligned} OM^2 &= OH^2 + HM^2 \\\\ HM^2 &= 3{,}7^2 - 1{,}2^2 = 13{,}69 - 1{,}44 = 12{,}25 \\end{aligned}$$\nComme $HM > 0$, on obtient exactement **$r = HM = \\sqrt{12{,}25} = 3{,}5\\text{ cm}$**.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Agrandissement et réduction : la loi $k$, $k^2$, $k^3$',
          blocks: [
            {
              type: 'theorem',
              title: 'Effets sur les angles, longueurs, aires et volumes',
              badge: 'Exigible',
              content:
                'Quand on agrandit ou réduit un solide en multipliant toutes ses longueurs par $k > 0$, ses surfaces grandissent beaucoup plus vite ($\\times k^2$) et son volume encore plus vite ($\\times k^3$) !\n\nLors d’un **agrandissement** ($k > 1$) ou d’une **réduction** ($0 < k < 1$) de rapport $k$ :\n- les **angles** sont **conservés** ;\n- les **longueurs** (et périmètres) sont multipliées par **$k$** ;\n- les **aires** sont multipliées par **$k^2$** ;\n- les **volumes** sont multipliés par **$k^3$**.'
            },
            {
              type: 'example',
              title: 'Volume d’un cône réduit et d’un tronc de cône (type Brevet)',
              statement:
                'Un grand cône de hauteur $H = 12\\text{ cm}$ a un volume $\\mathcal{V} = 216\\text{ cm}^3$. On le coupe parallèlement à sa base à $4\\text{ cm}$ du sommet.\n1. Quel est le rapport de réduction $k$ du petit cône ?\n2. En déduire le volume du petit cône, puis celui du tronc de cône restant.',
              solution:
                '1. Le petit cône a pour hauteur $h = 4\\text{ cm}$ contre $H = 12\\text{ cm}$ pour le grand cône. Le rapport de réduction vaut :\n$$k = \\frac{h}{H} = \\frac{4}{12} = \\frac{1}{3}$$\n\n2. Les volumes sont multipliés par **$k^3$**, donc le volume du petit cône vaut :\n$$\\mathcal{V}_{\\text{petit}} = k^3 \\times \\mathcal{V} = \\left(\\frac{1}{3}\\right)^3 \\times 216 = \\frac{1}{27} \\times 216 = 8\\text{ cm}^3$$\nLe volume du tronc de cône restant vaut alors :\n$$\\mathcal{V}_{\\text{tronc}} = 216 - 8 = 208\\text{ cm}^3$$'
            },
            {
              type: 'warning',
              title: 'Ne pas oublier $k^2$ pour les aires et $k^3$ pour les volumes',
              content:
                '- Si on **double** les dimensions d’une maquette ($k = 2$), son aire est multipliée par **$4$** ($2^2$) et son volume par **$8$** ($2^3$), jamais par $2$ !\n- Pour ne pas confondre les formules de la sphère et de la boule : aire en **$R^2$** ($4\\pi R^2$), volume en **$R^3$** ($\\dfrac{4}{3}\\pi R^3$).'
            },
            {
              type: 'agrege',
              title: 'Pourquoi n’existe-t-il pas de fourmis géantes ?',
              content:
                'Si un animal devient $10$ fois plus grand ($k = 10$), la section de ses pattes — donc sa force — est multipliée par $10^2 = 100$, mais son poids (lié au volume) est multiplié par $10^3 = 1\\,000$ : ses pattes s’effondreraient ! Tu retrouveras cette loi d’échelle en physique au lycée.'
            }
          ]
        }
      ],
      summary: [
        'Sphère (surface creuse) : $\\mathcal{A} = 4\\pi R^2$ ; boule (solide plein) : $\\mathcal{V} = \\dfrac{4}{3}\\pi R^3$.',
        'Sur Terre : latitude (Nord/Sud de l’équateur) et longitude (Est/Ouest du méridien de Greenwich).',
        'Section d’une sphère par un plan : un cercle de rayon $r$ tel que $OH^2 + r^2 = R^2$ (Pythagore).',
        'Section d’un cône ou d’une pyramide parallèlement à la base : réduction de la base.',
        'Échelle $k > 0$ : angles conservés, longueurs $\\times k$, aires $\\times k^2$, volumes $\\times k^3$.'
      ]
    },

    {
      id: '3e-8',
      level: '3e',
      number: 8,
      title: 'Statistiques, probabilités à deux épreuves et Scratch',
      subtitle: 'Comparer deux séries, arbres pondérés et programmes du Brevet',
      duration: '4h d’étude',
      prerequisites: [
        'Moyenne, médiane et étendue (5e-6, 4e-6)',
        'Probabilités simples (4e-6) et calcul littéral (3e-2)'
      ],
      objectives: [
        'Comparer deux séries statistiques en croisant moyenne, médiane et étendue',
        'Représenter une expérience à deux étapes par un tableau à double entrée ou un arbre pondéré',
        'Lire, traduire en formule et compléter un programme Scratch de calcul ou de géométrie'
      ],
      agregIntro:
        'Ce dernier chapitre réunit trois exercices presque garantis au Brevet : comparer des statistiques, calculer des probabilités à deux étapes et décrypter un programme **Scratch**. Avec une méthode claire — et en évitant le piège de l’angle de rotation du lutin — ce sont des points très accessibles pour la Mention Très Bien.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Statistiques : comparer deux séries',
          blocks: [
            {
              type: 'property',
              title: 'Comment commenter une série au Brevet ?',
              content:
                'Pour comparer deux séries (deux classes, deux sportifs, deux salaires…), on croise toujours deux points de vue :\n- **La position (le niveau global)** :\n  - la **moyenne** $\\bar{x}$ utilise toutes les valeurs, mais une seule valeur extrême peut beaucoup la déplacer ;\n  - la **médiane** $M$ coupe la série en deux groupes de $50\\%$ et n’est pas influencée par les valeurs extrêmes.\n- **La dispersion (la régularité)** :\n  - l’**étendue** $e = x_{\\max} - x_{\\min}$ : plus elle est petite, plus la série est **homogène / régulière**.'
            },
            {
              type: 'example',
              title: 'Comparer les résultats de deux classes (type Brevet)',
              statement:
                'À un même devoir, la classe A a une moyenne de $12{,}5$, une médiane de $13$ et une étendue de $6$. La classe B a une moyenne de $12{,}5$, une médiane de $11$ et une étendue de $16$. Interpréter ces résultats.',
              solution:
                '- Les deux classes ont le **même niveau moyen** ($12{,}5$).\n- En classe A, la médiane vaut $13$ : **au moins la moitié des élèves** ont eu $13$ ou plus (contre $11$ ou plus en classe B).\n- L’étendue de la classe A ($6$) est bien plus petite que celle de la classe B ($16$) : les notes de la classe A sont **beaucoup plus homogènes**, tandis que la classe B a de très gros écarts entre ses notes.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Probabilités à deux épreuves',
          blocks: [
            {
              type: 'theorem',
              title: 'Les 3 règles d’un arbre pondéré',
              badge: 'Exigible',
              content:
                'Quand une expérience se déroule en **deux étapes**, un **arbre pondéré** (ou un tableau à double entrée) permet de lister tous les cas sans en oublier.\n\n1. La **somme des probabilités** des branches qui partent d’un même nœud vaut toujours **$1$**.\n2. La probabilité d’un chemin complet est le **produit** des probabilités écrites sur ses branches.\n3. La probabilité d’un événement est la **somme** des probabilités de tous les chemins qui le réalisent.\n\n**Loi des grands nombres** : si on répète une expérience un très grand nombre de fois, la fréquence observée se rapproche de la probabilité théorique.'
            },
            {
              type: 'example',
              title: 'Tirage à deux épreuves SANS remise (type Brevet)',
              statement:
                'Une urne contient $3$ jetons rouges ($R$) et $2$ jetons bleus ($B$) indiscernables au toucher. On tire successivement **deux jetons sans remise**.\n1. Quelle est la probabilité de tirer deux jetons rouges ?\n2. Quelle est la probabilité de tirer deux jetons de **couleurs différentes** ?',
              solution:
                'Au 1er tirage, il y a $5$ jetons : $P(R_1) = \\dfrac{3}{5}$ et $P(B_1) = \\dfrac{2}{5}$.\nAu 2e tirage, comme on ne remet **pas** le jeton, il n’en reste que **$4$** :\n- Si le 1er était rouge, il reste $2$ rouges et $2$ bleus ($\\dfrac{2}{4}$ et $\\dfrac{2}{4}$).\n- Si le 1er était bleu, il reste $3$ rouges et $1$ bleu ($\\dfrac{3}{4}$ et $\\dfrac{1}{4}$).\n\n1. **Deux jetons rouges** (chemin $R_1 \\to R_2$) :\n$$P(R_1 \\text{ puis } R_2) = \\frac{3}{5} \\times \\frac{2}{4} = \\frac{6}{20} = \\frac{3}{10} = 0{,}3$$\n\n2. **Couleurs différentes** : deux chemins conviennent ($R_1 \\to B_2$ et $B_1 \\to R_2$) :\n$$P(\\text{couleurs différentes}) = \\frac{3}{5} \\times \\frac{2}{4} + \\frac{2}{5} \\times \\frac{3}{4} = \\frac{6}{20} + \\frac{6}{20} = \\frac{12}{20} = \\frac{3}{5} = 0{,}6$$\n*(Vérification : $P(B_1 \\text{ puis } B_2) = \\dfrac{2}{5} \\times \\dfrac{1}{4} = 0{,}1$, et $0{,}3 + 0{,}6 + 0{,}1 = 1$ !)*'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Algorithmique et Scratch au Brevet',
          blocks: [
            {
              type: 'prose',
              content:
                'Au Brevet, l’exercice Scratch porte presque toujours sur l’un de ces deux thèmes : un **programme de calcul** (avec des variables à traduire en formule avec $x$) ou un **tracé géométrique** (avec des boucles `répéter` et des rotations du lutin).'
            },
            {
              type: 'code',
              lang: 'scratch',
              title: 'Script 1 : Programme de calcul et calcul littéral',
              code: 'quand drapeau vert est cliqué\ndemander [Choisir un nombre :] et attendre\nmettre [x v] à (réponse)\nmettre [a v] à ((x) + (3))\nmettre [a v] à ((a) * (a))\nmettre [resultat v] à ((a) - ((x) * (x)))\ndire (regrouper [Le résultat est ] et (resultat))',
              explanation:
                'Suivons les variables étape par étape pour un nombre de départ $x$ :\n1. $a \\leftarrow x + 3$\n2. $a \\leftarrow (x + 3)^2 = x^2 + 6x + 9$ (attention : la nouvelle valeur de `a` remplace l’ancienne !)\n3. $\\text{resultat} \\leftarrow (x + 3)^2 - x^2 = (x^2 + 6x + 9) - x^2 = 6x + 9$.\nCe script revient donc à la fonction affine $f(x) = 6x + 9$ ! Pour obtenir $27$, il suffit de résoudre $6x + 9 = 27 \\iff x = 3$.'
            },
            {
              type: 'code',
              lang: 'scratch',
              title: 'Script 2 : Frise de triangles équilatéraux avec une boucle',
              code: 'définir Triangle (côté)\n  stylo en position d’écriture\n  répéter (3) fois\n    avancer de (côté) pas\n    tourner gauche de (120) degrés\n  fin\n  relever le stylo\n\nquand drapeau vert est cliqué\neffacer tout\naller à x: (-100) y: (0)\ns’orienter à (90)\nmettre [L v] à (40)\nrépéter (4) fois\n  Triangle (L)\n  avancer de ((L) + (15)) pas\n  ajouter (10) à [L v]\nfin',
              explanation:
                'Ce script dessine **$4$ triangles équilatéraux** de plus en plus grands ($L = 40$, puis $50$, $60$ et $70$ pas), espacés chacun de $15$ pas. Pour tracer un triangle équilatéral (angles intérieurs de $60^\\circ$), le lutin doit tourner de l’**angle extérieur** : $180^\\circ - 60^\\circ = 120^\\circ$ !'
            },
            {
              type: 'warning',
              title: 'Le piège n°1 sur Scratch : l’angle de rotation du lutin !',
              content:
                'Pour dessiner un angle **intérieur** $\\theta$, le lutin (qui regardait tout droit) doit tourner de **$180^\\circ - \\theta$** !\n- **Triangle équilatéral** ($\\theta = 60^\\circ$) $\\to$ tourner de **$120^\\circ$** ($3 \\times 120^\\circ = 360^\\circ$).\n- **Carré** ($\\theta = 90^\\circ$) $\\to$ tourner de **$90^\\circ$** ($4 \\times 90^\\circ = 360^\\circ$).\n- **Hexagone régulier** ($\\theta = 120^\\circ$) $\\to$ tourner de **$60^\\circ$** ($6 \\times 60^\\circ = 360^\\circ$).\n*Formule rapide* : pour un polygone régulier à $n$ côtés, le lutin tourne de **$\\dfrac{360^\\circ}{n}$**.'
            },
            {
              type: 'agrege',
              title: 'De Scratch à Python dès la Seconde',
              content:
                'Les variables, les boucles (`répéter` $\\to$ `for`) et les conditions (`si ... sinon` $\\to$ `if ... else`) de Scratch fonctionnent exactement comme en **Python** au lycée ! Au brouillon, fais toujours un petit tableau avec les valeurs des variables à chaque tour de boucle.'
            }
          ]
        }
      ],
      summary: [
        'Statistiques : croiser moyenne (sensible aux extrêmes), médiane (partage à $50\\%$) et étendue (homogénéité).',
        'Arbre pondéré : somme $= 1$ à chaque nœud ; **multiplier** le long d’un chemin ; **additionner** les chemins qui conviennent.',
        'Tirages à deux étapes : bien lire si le tirage est **avec remise** ou **sans remise**.',
        'Scratch (calcul) : faire un tableau de suivi des variables et traduire en formule avec $x$.',
        'Scratch (géométrie) : angle de rotation = **$180^\\circ - \\text{angle intérieur}$** (polygone régulier à $n$ côtés $\\implies \\dfrac{360^\\circ}{n}$).'
      ]
    }
  );
})();
