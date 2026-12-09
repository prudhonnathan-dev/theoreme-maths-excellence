(function () {
  window.THEOREME_DATA = window.THEOREME_DATA || {};
  window.THEOREME_DATA.courses = window.THEOREME_DATA.courses || [];

  window.THEOREME_DATA.courses.push(
    /* =====================================================================
       EXP-1 : NOMBRES COMPLEXES — POINT DE VUE ALGÉBRIQUE
       ===================================================================== */
    {
      id: 'exp-1',
      level: 'tle-exp',
      number: 1,
      title: 'Nombres complexes — Point de vue algébrique',
      subtitle: 'Construction de $\\mathbb{C}$, forme algébrique, conjugué, binôme de Newton et second degré',
      duration: '4h d’étude',
      prerequisites: [
        'Calcul algébrique dans $\\mathbb{R}$ et identités remarquables',
        'Équations du second degré à coefficients réels (1re Spécialité)',
        'Raisonnement par récurrence et coefficients binomiaux $\\binom{n}{k}$'
      ],
      objectives: [
        'Maîtriser la forme algébrique $z = a + ib$ et son unicité',
        'Calculer sommes, produits, inverses et quotients dans $\\mathbb{C}$',
        'Démontrer et exploiter toutes les propriétés algébriques de la conjugaison',
        'Démontrer par récurrence et appliquer la formule du binôme de Newton dans $\\mathbb{C}$',
        'Résoudre toute équation du second degré à coefficients réels lorsque $\\Delta < 0$'
      ],
      agregIntro: 'L’invention des nombres complexes, née au XVIe siècle chez Cardan et Bombelli pour résoudre les équations cubiques, constitue l’une des extensions les plus fécondes de l’histoire des mathématiques. En adjoignant à $\\mathbb{R}$ un nombre imaginaire $i$ tel que $i^2 = -1$, on construit un corps commutatif dans lequel toute équation algébrique possède des racines. Ce chapitre fonde toute l’algèbre du supérieur : maîtriser la forme algébrique, la conjugaison et le binôme de Newton est un prérequis absolu pour la CPGE.',
      sections: [
        {
          id: 'exp-1-sec-1',
          title: 'I. Construction de $\\mathbb{C}$ et forme algébrique',
          blocks: [
            {
              type: 'prose',
              content: 'Dans $\\mathbb{R}$, le carré de tout nombre est positif : l’équation $x^2 + 1 = 0$ n’a donc aucune solution réelle. Pour lever cette obstruction tout en préservant les règles de calcul usuelles (commutativité, associativité, distributivité, existence d’opposés et d’inverses), on plonge $\\mathbb{R}$ dans un ensemble plus vaste noté $\\mathbb{C}$.'
            },
            {
              type: 'theorem',
              title: 'Théorème (admis) — Existence et structure de $\\mathbb{C}$',
              badge: 'Fondamental',
              content: 'Il existe un ensemble noté $\\mathbb{C}$, appelé **ensemble des nombres complexes**, contenant $\\mathbb{R}$, muni d’une addition $+$ et d’une multiplication $\\times$ prolongeant celles de $\\mathbb{R}$ avec les mêmes propriétés algébriques (associativité, commutativité, distributivité, éléments neutres $0$ et $1$, existence d’un opposé pour tout élément et d’un inverse pour tout élément non nul), et contenant un élément noté $i$ tel que :\n\n$$i^2 = -1$$\n\nDe plus, tout élément $z \\in \\mathbb{C}$ s’écrit de **manière unique** sous la forme :\n\n$$z = a + ib \\quad \\text{avec } (a, b) \\in \\mathbb{R}^2.$$'
            },
            {
              type: 'definition',
              title: 'Définition — Forme algébrique, parties réelle et imaginaire',
              content: 'Soit $z \\in \\mathbb{C}$. L’unique écriture $z = a + ib$ avec $(a, b) \\in \\mathbb{R}^2$ est appelée **forme algébrique** de $z$.\n\n- Le réel $a$ est la **partie réelle** de $z$, notée $\\operatorname{Re}(z)$.\n- Le réel $b$ est la **partie imaginaire** de $z$, notée $\\operatorname{Im}(z)$.\n- Si $\\operatorname{Im}(z) = 0$, alors $z \\in \\mathbb{R}$.\n- Si $\\operatorname{Re}(z) = 0$, alors $z = ib$ est appelé **imaginaire pur** ; on note $i\\mathbb{R}$ l’ensemble des imaginaires purs.'
            },
            {
              type: 'property',
              title: 'Propriété — Égalité et nullité en forme algébrique',
              content: 'Pour tous réels $a, b, a\', b\'$ :\n\n$$a + ib = a\' + ib\' \\iff (a = a\' \\text{ et } b = b\')$$\n\nEn particulier :\n\n$$a + ib = 0 \\iff (a = 0 \\text{ et } b = 0).$$'
            },
            {
              type: 'warning',
              title: 'Piège classique et vigilance jury',
              content: '1. La partie imaginaire $\\operatorname{Im}(z)$ est **un nombre réel** (sans le facteur $i$!). Pour $z = 3 - 5i$, on écrit $\\operatorname{Im}(z) = -5$ et jamais $-5i$.\n2. L’unicité $a + ib = 0 \\iff a = b = 0$ **exige** que $a$ et $b$ soient réels! Si $a = i$ et $b = -1$, on a bien $a + ib = i - i = 0$ bien que $a \\neq 0$ et $b \\neq 0$. Toujours préciser « avec $a, b \\in \\mathbb{R}$ » avant d’identifier parties réelles et imaginaires.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa) — Construction rigoureuse et absence d’ordre',
              content: 'En CPGE, on construit $\\mathbb{C}$ concrètement comme $\\mathbb{R}^2$ muni des lois $(a, b) + (a\', b\') = (a+a\', b+b\')$ et $(a, b) \\times (a\', b\') = (aa\'-bb\', ab\'+a\'b)$, en identifiant $(a, 0)$ au réel $a$ et en posant $i = (0, 1)$.\n\nAttention : contrairement à $\\mathbb{R}$, **il n’existe aucune relation d’ordre totale sur $\\mathbb{C}$ compatible avec $+$ et $\\times$**. En effet, si un tel ordre existait, tout carré non nul serait strictement positif : on aurait $1 = 1^2 > 0$ et $-1 = i^2 > 0$, d’où par addition $0 > 0$, absurde! On n’écrit donc **jamais** d’inégalité entre deux complexes non réels (comme $z_1 < z_2$ ou $i > 0$).'
            }
          ]
        },
        {
          id: 'exp-1-sec-2',
          title: 'II. Opérations dans $\\mathbb{C}$, conjugaison et inverse',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Somme et produit en forme algébrique',
              content: 'Pour tous réels $a, b, a\', b\'$, en posant $z = a + ib$ et $z\' = a\' + ib\'$ :\n\n$$z + z\' = (a + a\') + i(b + b\')$$\n\n$$z z\' = (aa\' - bb\') + i(ab\' + a\'b).$$\n\nEn outre, $\\mathbb{C}$ est **intègre** : pour tous $z, z\' \\in \\mathbb{C}$, $z z\' = 0 \\iff z = 0 \\text{ ou } z\' = 0$.'
            },
            {
              type: 'definition',
              title: 'Définition — Conjugué d’un nombre complexe',
              content: 'Soit $z = a + ib$ avec $(a, b) \\in \\mathbb{R}^2$. On appelle **conjugué** de $z$, noté $\\overline{z}$, le nombre complexe :\n\n$$\\overline{z} = a - ib.$$'
            },
            {
              type: 'theorem',
              title: 'Propriétés algébriques du conjugué',
              badge: 'Exigible',
              content: 'Pour tous nombres complexes $z, z\' \\in \\mathbb{C}$ :\n\n1. $\\overline{\\overline{z}} = z$ (la conjugaison est involutive).\n2. $\\overline{z + z\'} = \\overline{z} + \\overline{z\'}$ et $\\overline{z - z\'} = \\overline{z} - \\overline{z\'}$.\n3. $\\overline{z z\'} = \\overline{z}\\,\\overline{z\'}$.\n4. Pour tout $n \\in \\mathbb{N}$, $\\overline{z^n} = (\\overline{z})^n$ (et pour tout $n \\in \\mathbb{Z}$ si $z \\neq 0$).\n5. Si $z\' \\neq 0$, $\\overline{\\left(\\frac{1}{z\'}\\right)} = \\frac{1}{\\overline{z\'}}$ et $\\overline{\\left(\\frac{z}{z\'}\\right)} = \\frac{\\overline{z}}{\\overline{z\'}}$ (car $z\' \\neq 0 \\iff \\overline{z\'} \\neq 0$).\n6. $z + \\overline{z} = 2\\operatorname{Re}(z)$, $\\; z - \\overline{z} = 2i\\operatorname{Im}(z)$ et $z\\overline{z} = (\\operatorname{Re}(z))^2 + (\\operatorname{Im}(z))^2 \\in \\mathbb{R}_+$.\n7. $z \\in \\mathbb{R} \\iff \\overline{z} = z$, et $z \\in i\\mathbb{R} \\iff \\overline{z} = -z$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Propriétés de la conjugaison',
              exigible: true,
              content: 'Posons $z = a + ib$ et $z\' = a\' + ib\'$ avec $a, b, a\', b\' \\in \\mathbb{R}$.\n\n- **Additivité** : $z + z\' = (a + a\') + i(b + b\')$, donc $\\overline{z + z\'} = (a + a\') - i(b + b\') = (a - ib) + (a\' - ib\') = \\overline{z} + \\overline{z\'}$.\n- **Multiplicativité** : d’une part $z z\' = (aa\' - bb\') + i(ab\' + a\'b)$, d’où $\\overline{z z\'} = (aa\' - bb\') - i(ab\' + a\'b)$. D’autre part :\n\n$$\\overline{z}\\,\\overline{z\'} = (a - ib)(a\' - ib\') = aa\' - iab\' - ia\'b + i^2 bb\' = (aa\' - bb\') - i(ab\' + a\'b).$$\n\nLes deux expressions coïncident, donc $\\overline{z z\'} = \\overline{z}\\,\\overline{z\'}$.\n- **Puissances ($n \\in \\mathbb{N}$)** : par récurrence sur $n$. Pour $n = 0$, $\\overline{z^0} = \\overline{1} = 1 = (\\overline{z})^0$. Si $\\overline{z^n} = (\\overline{z})^n$, alors par multiplicativité :\n\n$$\\overline{z^{n+1}} = \\overline{z^n \\cdot z} = \\overline{z^n}\\,\\overline{z} = (\\overline{z})^n \\overline{z} = (\\overline{z})^{n+1}.$$\n\n- **Inverse** : pour $z\' \\neq 0$, on a $z\' \\cdot \\frac{1}{z\'} = 1$. En prenant le conjugué et en utilisant la multiplicativité : $\\overline{z\'} \\cdot \\overline{\\left(\\frac{1}{z\'}\\right)} = \\overline{1} = 1$. Ainsi $\\overline{z\'} \\neq 0$ et $\\overline{\\left(\\frac{1}{z\'}\\right)} = \\frac{1}{\\overline{z\'}}$. Pour le quotient, $\\overline{\\left(\\frac{z}{z\'}\\right)} = \\overline{z \\cdot \\frac{1}{z\'}} = \\overline{z} \\cdot \\frac{1}{\\overline{z\'}} = \\frac{\\overline{z}}{\\overline{z\'}}$ ; et pour $n < 0$, $\\overline{z^n} = \\overline{(z^{-n})^{-1}} = (\\overline{z}^{-n})^{-1} = (\\overline{z})^n$.\n- **Produit $z\\overline{z}$ et caractérisations** : $z\\overline{z} = (a+ib)(a-ib) = a^2 - (ib)^2 = a^2 + b^2 \\ge 0$. Enfin, $\\overline{z} = z \\iff a - ib = a + ib \\iff 2ib = 0 \\iff b = 0 \\iff z \\in \\mathbb{R}$, et $\\overline{z} = -z \\iff a - ib = -a - ib \\iff 2a = 0 \\iff a = 0 \\iff z \\in i\\mathbb{R}$.'
            },
            {
              type: 'property',
              title: 'Propriété — Inverse et forme algébrique d’un quotient',
              content: 'Tout nombre complexe non nul $z = a + ib$ (avec $(a, b) \\neq (0, 0)$) admet un unique inverse donné par :\n\n$$\\frac{1}{z} = \\frac{\\overline{z}}{z\\overline{z}} = \\frac{a - ib}{a^2 + b^2} = \\frac{a}{a^2 + b^2} - i\\frac{b}{a^2 + b^2}.$$\n\nPour mettre un quotient $\\frac{z_1}{z_2}$ ($z_2 \\neq 0$) sous forme algébrique, on multiplie numérateur et dénominateur par le conjugué $\\overline{z_2}$ :\n\n$$\\frac{z_1}{z_2} = \\frac{z_1 \\overline{z_2}}{z_2 \\overline{z_2}}.$$'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Quotient et équation mêlant $z$ et $\\overline{z}$',
              statement: '1. Déterminer la forme algébrique de $Z = \\frac{3 + 2i}{1 - 4i}$.\n2. Résoudre dans $\\mathbb{C}$ l’équation $(E) : 2z + i\\overline{z} = 4 - i$.',
              solution: '1. On multiplie numérateur et dénominateur par $\\overline{1 - 4i} = 1 + 4i$ :\n\n$$Z = \\frac{(3 + 2i)(1 + 4i)}{(1 - 4i)(1 + 4i)} = \\frac{3 + 12i + 2i + 8i^2}{1^2 + 4^2} = \\frac{-5 + 14i}{17} = -\\frac{5}{17} + \\frac{14}{17}i.$$\n\n2. Posons $z = a + ib$ avec $(a, b) \\in \\mathbb{R}^2$. Alors $\\overline{z} = a - ib$, et :\n\n$$2z + i\\overline{z} = 2(a + ib) + i(a - ib) = (2a + b) + i(a + 2b).$$\n\nComme $2a + b$ et $a + 2b$ sont réels, l’unicité de la forme algébrique donne :\n\n$$(E) \\iff \\begin{cases} 2a + b = 4 \\\\ a + 2b = -1 \\end{cases} \\iff \\begin{cases} 4a + 2b = 8 \\\\ a + 2b = -1 \\end{cases}.$$\n\nEn soustrayant les deux lignes, on obtient $3a = 9$, soit $a = 3$, puis $b = 4 - 2(3) = -2$.\nL’unique solution est donc $z = 3 - 2i$.\n*Vérification* : $2(3 - 2i) + i(3 + 2i) = 6 - 4i + 3i - 2 = 4 - i$.'
            }
          ]
        },
        {
          id: 'exp-1-sec-3',
          title: 'III. Formule du binôme de Newton dans $\\mathbb{C}$',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Formule du binôme de Newton',
              badge: 'Exigible',
              content: 'Pour tous nombres complexes $a, b \\in \\mathbb{C}$ et tout entier naturel $n \\in \\mathbb{N}$ :\n\n$$(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^k b^{n-k} = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k$$\n\navec la convention $0^0 = 1$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Formule du binôme par récurrence',
              exigible: true,
              content: 'Fixons $a, b \\in \\mathbb{C}$. Pour tout $n \\in \\mathbb{N}$, notons $\\mathcal{P}(n)$ la propriété : $(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^k b^{n-k}$.\n\n- **Initialisation ($n = 0$)** : d’une part $(a + b)^0 = 1$, d’autre part $\\sum_{k=0}^{0} \\binom{0}{k} a^k b^{0-k} = \\binom{0}{0} a^0 b^0 = 1$. Ainsi $\\mathcal{P}(0)$ est vraie.\n- **Hérédité** : soit $n \\in \\mathbb{N}$ fixé tel que $\\mathcal{P}(n)$ soit vraie. Alors :\n\n$$\\begin{aligned} (a + b)^{n+1} &= (a + b)(a + b)^n = (a + b) \\sum_{k=0}^{n} \\binom{n}{k} a^k b^{n-k} \\\\ &= \\sum_{k=0}^{n} \\binom{n}{k} a^{k+1} b^{n-k} + \\sum_{k=0}^{n} \\binom{n}{k} a^k b^{n+1-k}. \\end{aligned}$$\n\nDans la première somme, effectuons le changement d’indice $j = k + 1$ (donc $k = j - 1$, et $j$ parcourt $\\{1, \\dots, n+1\\}$), puis renommons l’indice muet $j$ en $k$ :\n\n$$(a + b)^{n+1} = \\sum_{k=1}^{n+1} \\binom{n}{k-1} a^k b^{n+1-k} + \\sum_{k=0}^{n} \\binom{n}{k} a^k b^{n+1-k}.$$\n\nIsolons le terme $k = n + 1$ de la première somme (qui vaut $\\binom{n}{n} a^{n+1} = \\binom{n+1}{n+1} a^{n+1} b^0$) et le terme $k = 0$ de la seconde (qui vaut $\\binom{n}{0} b^{n+1} = \\binom{n+1}{0} a^0 b^{n+1}$), puis regroupons les indices $k \\in \\{1, \\dots, n\\}$ :\n\n$$(a + b)^{n+1} = \\binom{n+1}{0} a^0 b^{n+1} + \\sum_{k=1}^{n} \\left[\\binom{n}{k-1} + \\binom{n}{k}\\right] a^k b^{n+1-k} + \\binom{n+1}{n+1} a^{n+1} b^0.$$\n\nPar la **relation de Pascal**, pour tout $k \\in \\{1, \\dots, n\\}$, $\\binom{n}{k-1} + \\binom{n}{k} = \\binom{n+1}{k}$. On obtient finalement :\n\n$$(a + b)^{n+1} = \\sum_{k=0}^{n+1} \\binom{n+1}{k} a^k b^{n+1-k},$$\n\nce qui prouve $\\mathcal{P}(n+1)$.\n- **Conclusion** : par le principe de récurrence, la formule du binôme est vraie pour tout $n \\in \\mathbb{N}$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Puissance complexe et sommes binomiales alternées',
              statement: '1. Développer $(1 + i)^4$ à l’aide du binôme de Newton.\n2. En déduire, pour tout $n \\in \\mathbb{N}$, la valeur de $A_n = \\sum_{0 \\le 2p \\le n} (-1)^p \\binom{n}{2p}$ lorsque $n = 4$.',
              solution: '1. D’après la formule du binôme de Newton :\n\n$$\\begin{aligned} (1 + i)^4 &= \\binom{4}{0} + \\binom{4}{1} i + \\binom{4}{2} i^2 + \\binom{4}{3} i^3 + \\binom{4}{4} i^4 \\\\ &= 1 + 4i + 6(-1) + 4(-i) + 1(1) = -4. \\end{aligned}$$\n\n2. En séparant parties réelle et imaginaire dans $(1 + i)^4 = \\sum_{k=0}^{4} \\binom{4}{k} i^k$, les termes d’indice pair $k = 2p$ donnent $i^{2p} = (-1)^p$ (réels) et ceux d’indice impair $k = 2p+1$ donnent $i^{2p+1} = (-1)^p i$ (imaginaires purs). Ainsi :\n\n$$A_4 = \\binom{4}{0} - \\binom{4}{2} + \\binom{4}{4} = \\operatorname{Re}\\bigl((1 + i)^4\\bigr) = -4.$$'
            }
          ]
        },
        {
          id: 'exp-1-sec-4',
          title: 'IV. Équations du second degré à coefficients réels',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Résolution dans $\\mathbb{C}$ de $az^2 + bz + c = 0$ ($a, b, c \\in \\mathbb{R}$, $a \\neq 0$)',
              badge: 'Exigible',
              content: 'Soient $a \\in \\mathbb{R}^*$, $b, c \\in \\mathbb{R}$ et $\\Delta = b^2 - 4ac$ le discriminant de l’équation $(E) : az^2 + bz + c = 0$.\n\n- Si $\\Delta > 0$, $(E)$ admet **deux solutions réelles distinctes** : $z_1 = \\frac{-b - \\sqrt{\\Delta}}{2a}$ et $z_2 = \\frac{-b + \\sqrt{\\Delta}}{2a}$.\n- Si $\\Delta = 0$, $(E)$ admet **une unique solution réelle double** : $z_0 = -\\frac{b}{2a}$.\n- Si $\\Delta < 0$, $(E)$ admet **deux solutions complexes non réelles conjuguées** :\n\n$$z_1 = \\frac{-b - i\\sqrt{-\\Delta}}{2a} \\quad \\text{et} \\quad z_2 = \\overline{z_1} = \\frac{-b + i\\sqrt{-\\Delta}}{2a}.$$\n\nDans tous les cas, $az^2 + bz + c = a(z - z_1)(z - z_2)$ (avec $z_1 = z_2 = z_0$ si $\\Delta = 0$), et les racines vérifient les **relations de Viète** :\n\n$$z_1 + z_2 = -\\frac{b}{a} \\quad \\text{et} \\quad z_1 z_2 = \\frac{c}{a}.$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Mise sous forme canonique pour $\\Delta < 0$',
              exigible: true,
              content: 'Comme $a \\neq 0$, la mise sous forme canonique valable dans $\\mathbb{C}$ donne :\n\n$$az^2 + bz + c = a\\left[\\left(z + \\frac{b}{2a}\\right)^2 - \\frac{\\Delta}{4a^2}\\right].$$\n\nLorsque $\\Delta < 0$, on a $-\\Delta > 0$, donc $-\\Delta = \\left(\\sqrt{-\\Delta}\\right)^2$ et $\\Delta = -\\left(\\sqrt{-\\Delta}\\right)^2 = \\left(i\\sqrt{-\\Delta}\\right)^2$. On reconnaît alors une différence de deux carrés dans $\\mathbb{C}$ :\n\n$$\\begin{aligned} az^2 + bz + c &= a\\left[\\left(z + \\frac{b}{2a}\\right)^2 - \\left(\\frac{i\\sqrt{-\\Delta}}{2a}\\right)^2\\right] \\\\ &= a\\left(z + \\frac{b + i\\sqrt{-\\Delta}}{2a}\\right)\\left(z + \\frac{b - i\\sqrt{-\\Delta}}{2a}\\right). \\end{aligned}$$\n\nComme $\\mathbb{C}$ est intègre et $a \\neq 0$, un produit est nul si et seulement si l’un de ses facteurs est nul, ce qui donne exactement $z_1 = \\frac{-b - i\\sqrt{-\\Delta}}{2a}$ et $z_2 = \\frac{-b + i\\sqrt{-\\Delta}}{2a} = \\overline{z_1}$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Équation quadratique et équation bicarrée',
              statement: 'Résoudre dans $\\mathbb{C}$ les équations suivantes :\n1. $(E_1) : z^2 - 4z + 13 = 0$.\n2. $(E_2) : z^4 - 3z^2 - 4 = 0$.',
              solution: '1. Pour $(E_1)$, les coefficients sont réels et $\\Delta = (-4)^2 - 4 \\times 1 \\times 13 = 16 - 52 = -36 < 0$. On a $\\sqrt{-\\Delta} = \\sqrt{36} = 6$, donc les deux solutions conjuguées sont :\n\n$$z_1 = \\frac{4 - 6i}{2} = 2 - 3i \\quad \\text{et} \\quad z_2 = \\overline{z_1} = 2 + 3i.$$\n\n*Garde-fou (Viète)* : $z_1 + z_2 = 4 = -\\frac{-4}{1}$ et $z_1 z_2 = 2^2 + 3^2 = 13 = \\frac{13}{1}$. Ainsi $\\mathcal{S}_1 = \\{2 - 3i,\\; 2 + 3i\\}$.\n\n2. Pour $(E_2)$, effectuons le changement d’inconnue $Z = z^2$. L’équation devient $Z^2 - 3Z - 4 = 0$, de discriminant $\\Delta\' = 9 + 16 = 25$, dont les racines sont $Z_1 = 4$ et $Z_2 = -1$. On résout ensuite :\n\n- $z^2 = 4 \\iff z = 2 \\text{ ou } z = -2$ ;\n- $z^2 = -1 \\iff z^2 - i^2 = 0 \\iff z = i \\text{ ou } z = -i$.\n\nL’ensemble des solutions est $\\mathcal{S}_2 = \\{-2,\\; 2,\\; -i,\\; i\\}$.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Passerelle CPGE) — Équation du second degré à coefficients complexes',
              content: 'Attention : si $a, b, c \\in \\mathbb{C}$ ne sont pas tous réels, le symbole $\\sqrt{\\Delta}$ **n’a plus de sens** (un complexe non nul possède toujours deux racines carrées opposées, sans choix canonique). En CPGE, on cherche un complexe $\\delta = x + iy$ tel que $\\delta^2 = \\Delta$ en résolvant le système réel :\n\n$$\\begin{cases} x^2 - y^2 = \\operatorname{Re}(\\Delta) \\\\ x^2 + y^2 = |\\Delta| \\\\ 2xy = \\operatorname{Im}(\\Delta) \\end{cases}$$\n\npuis les racines s’écrivent $z = \\frac{-b \\pm \\delta}{2a}$ (et elles ne sont plus conjuguées en général).'
            }
          ]
        }
      ],
      summary: [
        'Tout complexe $z$ s’écrit de manière unique $z = a + ib$ avec $(a, b) \\in \\mathbb{R}^2$ ($a = \\operatorname{Re}(z)$, $b = \\operatorname{Im}(z)$) et $i^2 = -1$.',
        'La conjugaison est compatible avec $+$, $-$, $\\times$, quotients et puissances ; $z \\in \\mathbb{R} \\iff \\overline{z} = z$ et $z \\in i\\mathbb{R} \\iff \\overline{z} = -z$.',
        'Pour mettre un quotient sous forme algébrique : $\\frac{z_1}{z_2} = \\frac{z_1 \\overline{z_2}}{z_2 \\overline{z_2}}$ avec $z_2\\overline{z_2} = a^2 + b^2 \\in \\mathbb{R}_+^*$.',
        'Binôme de Newton dans $\\mathbb{C}$ : $(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^k b^{n-k}$.',
        'Pour $a, b, c \\in \\mathbb{R}$ ($a \\neq 0$) et $\\Delta < 0$, $az^2 + bz + c = 0$ admet deux racines conjuguées $\\frac{-b \\pm i\\sqrt{-\\Delta}}{2a}$.'
      ]
    },

    /* =====================================================================
       EXP-2 : NOMBRES COMPLEXES — POINT DE VUE GÉOMÉTRIQUE
       ===================================================================== */
    {
      id: 'exp-2',
      level: 'tle-exp',
      number: 2,
      title: 'Nombres complexes — Point de vue géométrique',
      subtitle: 'Affixe, module, inégalité triangulaire, argument, forme exponentielle, Euler, Moivre et linéarisation',
      duration: '4h30 d’étude',
      prerequisites: [
        'Forme algébrique et conjugué (Chapitre 1)',
        'Cercle trigonométrique et formules d’addition de $\\cos$ et $\\sin$ (1re Spécialité)',
        'Somme des termes d’une suite géométrique'
      ],
      objectives: [
        'Traduire points, vecteurs, distances et angles en termes d’affixes',
        'Démontrer et utiliser l’inégalité triangulaire et son cas d’égalité',
        'Passer avec aisance entre forme algébrique, trigonométrique et exponentielle $re^{i\\theta}$',
        'Exploiter les formules d’Euler et de Moivre pour linéariser ou exprimer $\\cos(n\\theta)$',
        'Calculer des sommes trigonométriques $\\sum \\cos(k\\theta)$ par la technique de l’angle moitié'
      ],
      agregIntro: 'La force prodigieuse des nombres complexes tient à leur double nature : algébrique et géométrique. Identifier $\\mathbb{C}$ au plan euclidien orienté transforme la multiplication en similitude directe (homothétie + rotation) et ramène toute la trigonométrie à de simples règles sur les puissances grâce à la notation $e^{i\\theta}$. Les méthodes de linéarisation et d’angle moitié présentées ici constituent un outil quotidien en physique (ondes, électromagnétisme) comme en CPGE.',
      sections: [
        {
          id: 'exp-2-sec-1',
          title: 'I. Plan complexe, affixes et module',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Plan complexe, affixe d’un point et d’un vecteur',
              content: 'On munit le plan d’un repère orthonormé direct $(O; \\vec{u}, \\vec{v})$, appelé **plan complexe** (ou plan d’Argand-Cauchy).\n\n- À tout nombre complexe $z = a + ib$ ($(a, b) \\in \\mathbb{R}^2$), on associe l’unique point $M(a, b)$, appelé **image** de $z$ ; réciproquement, $z$ est l’**affixe** du point $M$, notée $z_M$.\n- L’axe des abscisses $(O; \\vec{u})$ est l’**axe réel** et l’axe des ordonnées $(O; \\vec{v})$ est l’**axe imaginaire**.\n- L’affixe d’un vecteur $\\vec{w}(x, y)$ est $z_{\\vec{w}} = x + iy$. Pour tous points $A$ et $B$ d’affixes $z_A$ et $z_B$ :\n\n$$z_{\\overrightarrow{AB}} = z_B - z_A \\quad \\text{et} \\quad z_I = \\frac{z_A + z_B}{2} \\text{ pour le milieu } I \\text{ de } [AB].$$'
            },
            {
              type: 'svg',
              title: 'Représentation géométrique dans le plan complexe',
              caption: 'Point image $M(z = a + ib)$, module $r = OM = |z|$, argument $\\theta = \\arg(z)$ et image symétrique $M\'(\\overline{z})$.',
              svg: '<svg viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg"><defs><marker id="arr-exp2-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/></marker><marker id="arr-exp2-vec" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a8a"/></marker></defs><rect x="0" y="0" width="420" height="260" rx="10" fill="#ffffff" stroke="#e2e8f0"/><line x1="40" y1="145" x2="390" y2="145" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-exp2-ax)"/><line x1="120" y1="245" x2="120" y2="20" stroke="#475569" stroke-width="1.5" marker-end="url(#arr-exp2-ax)"/><text x="372" y="164" font-family="serif" font-style="italic" font-size="13" fill="#475569">Re(z)</text><text x="128" y="30" font-family="serif" font-style="italic" font-size="13" fill="#475569">Im(z)</text><text x="104" y="161" font-family="serif" font-size="13" fill="#0f172a">O</text><line x1="275" y1="55" x2="275" y2="235" stroke="#94a3b8" stroke-dasharray="4 4" stroke-width="1.2"/><line x1="120" y1="55" x2="275" y2="55" stroke="#94a3b8" stroke-dasharray="4 4" stroke-width="1.2"/><line x1="120" y1="235" x2="275" y2="235" stroke="#94a3b8" stroke-dasharray="4 4" stroke-width="1.2"/><path d="M 168 145 A 48 48 0 0 0 161.5 120.9" fill="none" stroke="#b45309" stroke-width="2"/><text x="174" y="135" font-family="serif" font-style="italic" font-size="14" font-weight="bold" fill="#b45309">θ</text><line x1="120" y1="145" x2="270" y2="58" stroke="#1e3a8a" stroke-width="2.4" marker-end="url(#arr-exp2-vec)"/><line x1="120" y1="145" x2="275" y2="235" stroke="#0f766e" stroke-width="1.8" stroke-dasharray="5 3"/><circle cx="275" cy="55" r="4.5" fill="#1e3a8a"/><circle cx="275" cy="235" r="4.5" fill="#0f766e"/><text x="284" y="52" font-family="serif" font-size="14" font-weight="bold" fill="#1e3a8a">M(z = a + ib)</text><text x="284" y="240" font-family="serif" font-size="14" font-weight="bold" fill="#0f766e">M\'(z̄ = a − ib)</text><text x="182" y="88" font-family="serif" font-size="13" font-weight="bold" fill="#1e3a8a">r = |z|</text><text x="271" y="162" font-family="serif" font-style="italic" font-size="13" fill="#334155">a</text><text x="103" y="59" font-family="serif" font-style="italic" font-size="13" fill="#334155">b</text><text x="95" y="239" font-family="serif" font-style="italic" font-size="13" fill="#334155">−b</text></svg>'
            },
            {
              type: 'definition',
              title: 'Définition — Module d’un nombre complexe',
              content: 'Soit $z = a + ib$ ($(a, b) \\in \\mathbb{R}^2$) d’image $M$ dans le plan complexe. On appelle **module** de $z$, noté $|z|$, le réel positif :\n\n$$|z| = OM = \\sqrt{a^2 + b^2} = \\sqrt{z\\overline{z}}.$$\n\nPour tous points $A(z_A)$ et $B(z_B)$, la distance $AB$ vaut $AB = |z_B - z_A|$.'
            },
            {
              type: 'property',
              title: 'Propriétés fondamentales du module',
              content: 'Pour tous $z, z\' \\in \\mathbb{C}$ :\n\n1. $|z| \\ge 0$ et $|z| = 0 \\iff z = 0$.\n2. $|\\overline{z}| = |-z| = |z|$ et $|z|^2 = z\\overline{z}$.\n3. $|\\operatorname{Re}(z)| \\le |z|$ et $|\\operatorname{Im}(z)| \\le |z|$.\n4. **Multiplicativité** : $|z z\'| = |z|\\,|z\'|$, et pour tout $n \\in \\mathbb{N}$, $|z^n| = |z|^n$.\n5. Si $z\' \\neq 0$, $\\left|\\frac{1}{z\'}\\right| = \\frac{1}{|z\'|}$ et $\\left|\\frac{z}{z\'}\\right| = \\frac{|z|}{|z\'|}$ (et $|z^n| = |z|^n$ pour tout $n \\in \\mathbb{Z}$ si $z \\neq 0$).'
            },
            {
              type: 'theorem',
              title: 'Théorème — Inégalité triangulaire',
              badge: 'Exigible',
              content: 'Pour tous nombres complexes $z, z\' \\in \\mathbb{C}$ :\n\n$$|z + z\'| \\le |z| + |z\'|$$\n\net l’on a **égalité** si et seulement si $z = 0$, ou $z\' = 0$, ou il existe $\\lambda \\in \\mathbb{R}_+$ tel que $z\' = \\lambda z$ (vecteurs colinéaires de même sens).\n\nOn en déduit la **seconde inégalité triangulaire** :\n\n$$\\bigl||z| - |z\'|\\bigr| \\le |z - z\'|.$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Inégalité triangulaire et cas d’égalité',
              exigible: true,
              content: 'Les deux membres $|z + z\'|$ et $|z| + |z\'|$ étant positifs, comparer ces quantités revient à comparer leurs carrés. Calculons $|z + z\'|^2$ à l’aide de $|w|^2 = w\\overline{w}$ :\n\n$$\\begin{aligned} |z + z\'|^2 &= (z + z\')\\overline{(z + z\')} = (z + z\')(\\overline{z} + \\overline{z\'}) \\\\ &= z\\overline{z} + z\'\\overline{z\'} + z\\overline{z\'} + \\overline{z}z\' \\\\ &= |z|^2 + |z\'|^2 + 2\\operatorname{Re}(z\\overline{z\'}), \\end{aligned}$$\n\ncar $\\overline{z}z\' = \\overline{z\\overline{z\'}}$ et $w + \\overline{w} = 2\\operatorname{Re}(w)$.\nOr, pour tout complexe $w$, on a $\\operatorname{Re}(w) \\le |\\operatorname{Re}(w)| \\le |w|$. En appliquant ceci à $w = z\\overline{z\'}$, il vient :\n\n$$\\operatorname{Re}(z\\overline{z\'}) \\le |z\\overline{z\'}| = |z|\\,|\\overline{z\'}| = |z|\\,|z\'|.$$\n\nPar suite :\n\n$$|z + z\'|^2 \\le |z|^2 + |z\'|^2 + 2|z|\\,|z\'| = (|z| + |z\'|)^2.$$\n\nPar croissance de la fonction racine carrée sur $\\mathbb{R}_+$, on conclut $|z + z\'| \\le |z| + |z\'|$.\n\n**Cas d’égalité** : il y a égalité si et seulement si $\\operatorname{Re}(z\\overline{z\'}) = |z\\overline{z\'}|$, c’est-à-dire si et seulement si $z\\overline{z\'} \\in \\mathbb{R}_+$. Si $z = 0$ c’est vrai ; si $z \\neq 0$, en multipliant $z\\overline{z\'} = t \\in \\mathbb{R}_+$ par $z$ puis en conjuguant, $z\' |z|^2 = t z$, soit $z\' = \\lambda z$ avec $\\lambda = \\frac{t}{|z|^2} \\in \\mathbb{R}_+$.\n\n**Seconde inégalité** : $|z| = |(z - z\') + z\'| \\le |z - z\'| + |z\'|$, donc $|z| - |z\'| \\le |z - z\'|$. En échangeant les rôles de $z$ et $z\'$, $|z\'| - |z| \\le |z\' - z| = |z - z\'|$, d’où $\\bigl||z| - |z\'|\\bigr| \\le |z - z\'|$.'
            }
          ]
        },
        {
          id: 'exp-2-sec-2',
          title: 'II. Cercle unité, argument et forme exponentielle',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Cercle unité $\\mathbb{U}$ et notation $e^{i\\theta}$',
              content: 'On note $\\mathbb{U} = \\{z \\in \\mathbb{C} : |z| = 1\\}$ l’ensemble des complexes de module $1$, dont les images forment le **cercle trigonométrique**.\n\nPour tout réel $\\theta \\in \\mathbb{R}$, on pose :\n\n$$e^{i\\theta} = \\cos\\theta + i\\sin\\theta \\in \\mathbb{U}.$$\n\nRéciproquement, tout élément $u \\in \\mathbb{U}$ s’écrit $u = e^{i\\theta}$ pour au moins un réel $\\theta$ (unique modulo $2\\pi$).'
            },
            {
              type: 'theorem',
              title: 'Théorème — Propriétés fonctionnelles de $e^{i\\theta}$',
              badge: 'Exigible',
              content: 'Pour tous réels $\\theta, \\theta\' \\in \\mathbb{R}$ et tout $n \\in \\mathbb{Z}$ :\n\n1. $e^{i\\theta} \\cdot e^{i\\theta\'} = e^{i(\\theta + \\theta\')}$ (relation fonctionnelle).\n2. $\\overline{e^{i\\theta}} = \\frac{1}{e^{i\\theta}} = e^{-i\\theta}$ et $\\frac{e^{i\\theta}}{e^{i\\theta\'}} = e^{i(\\theta - \\theta\')}$.\n3. $\\left(e^{i\\theta}\\right)^n = e^{in\\theta}$ (**formule de Moivre**).\n4. $e^{i\\theta} = e^{i\\theta\'} \\iff \\theta \\equiv \\theta\' \\pmod{2\\pi}$ (c’est-à-dire $\\exists k \\in \\mathbb{Z},\\; \\theta = \\theta\' + 2k\\pi$).\n5. Valeurs remarquables : $e^{i0} = 1$, $e^{i\\pi/2} = i$, $e^{i\\pi} = -1$ (identité d’Euler : $e^{i\\pi} + 1 = 0$), $e^{-i\\pi/2} = -i$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Relation fonctionnelle et formule de Moivre',
              exigible: true,
              content: '1. Développons le produit $e^{i\\theta} e^{i\\theta\'}$ :\n\n$$\\begin{aligned} e^{i\\theta} e^{i\\theta\'} &= (\\cos\\theta + i\\sin\\theta)(\\cos\\theta\' + i\\sin\\theta\') \\\\ &= (\\cos\\theta\\cos\\theta\' - \\sin\\theta\\sin\\theta\') + i(\\sin\\theta\\cos\\theta\' + \\cos\\theta\\sin\\theta\') \\\\ &= \\cos(\\theta + \\theta\') + i\\sin(\\theta + \\theta\') = e^{i(\\theta + \\theta\')} \\end{aligned}$$\n\nd’après les formules trigonométriques d’addition.\n\n2. Par parité de $\\cos$ et imparité de $\\sin$, $e^{-i\\theta} = \\cos(-\\theta) + i\\sin(-\\theta) = \\cos\\theta - i\\sin\\theta = \\overline{e^{i\\theta}}$. En outre $e^{i\\theta} e^{-i\\theta} = e^{i0} = 1$, donc $(e^{i\\theta})^{-1} = e^{-i\\theta}$.\n\n3. **Formule de Moivre** : pour $n \\in \\mathbb{N}$, on procède par récurrence. Pour $n = 0$, $(e^{i\\theta})^0 = 1 = e^{i0}$. Si $(e^{i\\theta})^n = e^{in\\theta}$, alors $(e^{i\\theta})^{n+1} = e^{in\\theta} e^{i\\theta} = e^{i(n+1)\\theta}$ d’après (1). Pour $n < 0$, en posant $m = -n > 0$ : $(e^{i\\theta})^n = \\bigl((e^{i\\theta})^{-1}\\bigr)^m = (e^{-i\\theta})^m = e^{-im\\theta} = e^{in\\theta}$.'
            },
            {
              type: 'definition',
              title: 'Définition — Argument, forme trigonométrique et forme exponentielle',
              content: 'Soit $z \\in \\mathbb{C}^*$ un complexe **non nul** d’image $M$. Posons $r = |z| > 0$. Alors $\\frac{z}{r} \\in \\mathbb{U}$, donc il existe un réel $\\theta$, unique modulo $2\\pi$, tel que $\\frac{z}{r} = e^{i\\theta}$, soit :\n\n$$z = r(\\cos\\theta + i\\sin\\theta) = r e^{i\\theta}.$$\n\n- Tout réel $\\theta$ vérifiant cette égalité est appelé **un argument** de $z$, noté $\\arg(z) \\equiv \\theta \\pmod{2\\pi}$ ; géométriquement, c’est une mesure de l’angle orienté $(\\vec{u}, \\overrightarrow{OM})$.\n- L’écriture $r(\\cos\\theta + i\\sin\\theta)$ (avec $r > 0$) est la **forme trigonométrique**, et $re^{i\\theta}$ (avec $r > 0$) est la **forme exponentielle** de $z$.'
            },
            {
              type: 'property',
              title: 'Propriétés opératoires des arguments',
              content: 'Pour tous $z, z\' \\in \\mathbb{C}^*$ et tout $n \\in \\mathbb{Z}$ :\n\n$$\\begin{aligned} \\arg(z z\') &\\equiv \\arg(z) + \\arg(z\') \\pmod{2\\pi} \\\\ \\arg\\left(\\frac{1}{z}\\right) &\\equiv -\\arg(z) \\pmod{2\\pi} \\\\ \\arg\\left(\\frac{z}{z\'}\\right) &\\equiv \\arg(z) - \\arg(z\') \\pmod{2\\pi} \\\\ \\arg(z^n) &\\equiv n\\arg(z) \\pmod{2\\pi} \\\\ \\arg(\\overline{z}) &\\equiv -\\arg(z) \\pmod{2\\pi} \\quad \\text{et} \\quad \\arg(-z) \\equiv \\arg(z) + \\pi \\pmod{2\\pi}. \\end{aligned}$$'
            },
            {
              type: 'warning',
              title: 'Piège classique et vigilance jury',
              content: '1. Le nombre complexe $0$ **n’a pas d’argument** : vérifiez toujours $z \\neq 0$ avant d’écrire $\\arg(z)$!\n2. Dans une forme exponentielle $z = r e^{i\\theta}$, on **exige** $r > 0$! Ainsi $-2 e^{i\\pi/3}$ n’est PAS une forme exponentielle : il faut réécrire $-1 = e^{i\\pi}$, d’où $-2 e^{i\\pi/3} = 2 e^{i(\\pi + \\pi/3)} = 2 e^{i4\\pi/3} = 2 e^{-i2\\pi/3}$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Puissance élevée et valeurs exactes de $\\cos\\frac{7\\pi}{12}$',
              statement: 'On pose $z_1 = 1 + i\\sqrt{3}$, $z_2 = 1 - i$ et $Z = \\frac{z_1}{z_2}$.\n1. Écrire $z_1$, $z_2$ et $Z$ sous forme exponentielle, puis calculer $Z^{12}$.\n2. En comparant les formes algébrique et trigonométrique de $Z$, déterminer $\\cos\\frac{7\\pi}{12}$ et $\\sin\\frac{7\\pi}{12}$.',
              solution: '1. On factorise chaque complexe par son module :\n\n- $|z_1| = \\sqrt{1^2 + (\\sqrt{3})^2} = 2$, donc $z_1 = 2\\left(\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}\\right) = 2 e^{i\\frac{\\pi}{3}}$.\n- $|z_2| = \\sqrt{1^2 + (-1)^2} = \\sqrt{2}$, donc $z_2 = \\sqrt{2}\\left(\\frac{\\sqrt{2}}{2} - i\\frac{\\sqrt{2}}{2}\\right) = \\sqrt{2} e^{-i\\frac{\\pi}{4}}$.\n\nPar quotient de formes exponentielles :\n\n$$Z = \\frac{2 e^{i\\frac{\\pi}{3}}}{\\sqrt{2} e^{-i\\frac{\\pi}{4}}} = \\sqrt{2}\\, e^{i\\left(\\frac{\\pi}{3} + \\frac{\\pi}{4}\\right)} = \\sqrt{2}\\, e^{i\\frac{7\\pi}{12}}.$$\n\nD’après la formule de Moivre :\n\n$$Z^{12} = (\\sqrt{2})^{12} e^{i\\,12\\frac{7\\pi}{12}} = 2^6 e^{i 7\\pi} = 64 \\times (-1) = -64.$$\n\n2. Sous forme algébrique :\n\n$$Z = \\frac{(1 + i\\sqrt{3})(1 + i)}{(1 - i)(1 + i)} = \\frac{(1 - \\sqrt{3}) + i(1 + \\sqrt{3})}{2}.$$\n\nOr $Z = \\sqrt{2}\\cos\\frac{7\\pi}{12} + i\\sqrt{2}\\sin\\frac{7\\pi}{12}$. Par unicité de la forme algébrique :\n\n$$\\cos\\frac{7\\pi}{12} = \\frac{1 - \\sqrt{3}}{2\\sqrt{2}} = \\frac{\\sqrt{2} - \\sqrt{6}}{4} \\quad \\text{et} \\quad \\sin\\frac{7\\pi}{12} = \\frac{1 + \\sqrt{3}}{2\\sqrt{2}} = \\frac{\\sqrt{2} + \\sqrt{6}}{4}.$$'
            }
          ]
        },
        {
          id: 'exp-2-sec-3',
          title: 'III. Formules d’Euler, linéarisation et sommes trigonométriques',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Formules d’Euler et de Moivre',
              badge: 'Exigible',
              content: 'Pour tout réel $\\theta \\in \\mathbb{R}$ et tout entier $n \\in \\mathbb{Z}$ :\n\n- **Formules d’Euler** :\n\n$$\\cos\\theta = \\frac{e^{i\\theta} + e^{-i\\theta}}{2} \\qquad \\text{et} \\qquad \\sin\\theta = \\frac{e^{i\\theta} - e^{-i\\theta}}{2i}.$$\n\n- **Formule de Moivre** :\n\n$$(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta).$$'
            },
            {
              type: 'method',
              title: 'Méthode — Technique de l’angle moitié (réflexe CPGE)',
              steps: [
                'Pour factoriser $e^{ia} + e^{ib}$ ou $e^{ia} - e^{ib}$, mettre en facteur l’exponentielle de la **demi-somme** $e^{i\\frac{a+b}{2}}$.',
                'Reconnaître les formules d’Euler sur les termes restants : $e^{i\\alpha} + e^{-i\\alpha} = 2\\cos\\alpha$ et $e^{i\\alpha} - e^{-i\\alpha} = 2i\\sin\\alpha$.',
                'Retenir en particulier les deux identités vitales : $1 + e^{i\\theta} = 2\\cos\\left(\\frac{\\theta}{2}\\right)e^{i\\frac{\\theta}{2}}$ et $1 - e^{i\\theta} = -2i\\sin\\left(\\frac{\\theta}{2}\\right)e^{i\\frac{\\theta}{2}}$.'
              ],
              content: 'Attention au signe de $\\cos\\left(\\frac{\\theta}{2}\\right)$ ou $\\sin\\left(\\frac{\\theta}{2}\\right)$ si l’on demande ensuite le module et un argument : le facteur devant $e^{i\\varphi}$ doit être strictement positif!'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Linéarisation et calcul d’une somme trigonométrique',
              statement: '1. Linéariser $\\cos^3(\\theta)$ pour tout $\\theta \\in \\mathbb{R}$, puis en déduire $\\int_0^{\\pi/2} \\cos^3(\\theta)\\,\\mathrm{d}\\theta$.\n2. Pour tout $n \\in \\mathbb{N}$ et tout $\\theta \\in \\mathbb{R}$, calculer $C_n = \\sum_{k=0}^{n} \\cos(k\\theta)$ et $S_n = \\sum_{k=0}^{n} \\sin(k\\theta)$.',
              solution: '1. Par la formule d’Euler et le binôme de Newton :\n\n$$\\begin{aligned} \\cos^3(\\theta) &= \\left(\\frac{e^{i\\theta} + e^{-i\\theta}}{2}\\right)^3 = \\frac{1}{8}\\left(e^{3i\\theta} + 3e^{i\\theta} + 3e^{-i\\theta} + e^{-3i\\theta}\\right) \\\\ &= \\frac{1}{4} \\cdot \\frac{e^{3i\\theta} + e^{-3i\\theta}}{2} + \\frac{3}{4} \\cdot \\frac{e^{i\\theta} + e^{-i\\theta}}{2} = \\frac{1}{4}\\cos(3\\theta) + \\frac{3}{4}\\cos(\\theta). \\end{aligned}$$\n\nOn intègre alors immédiatement :\n\n$$\\int_0^{\\pi/2} \\cos^3(\\theta)\\,\\mathrm{d}\\theta = \\left[\\frac{1}{12}\\sin(3\\theta) + \\frac{3}{4}\\sin(\\theta)\\right]_0^{\\pi/2} = -\\frac{1}{12} + \\frac{3}{4} = \\frac{2}{3}.$$\n\n2. Considérons la somme complexe $T_n = C_n + i S_n = \\sum_{k=0}^{n} e^{ik\\theta} = \\sum_{k=0}^{n} \\left(e^{i\\theta}\\right)^k$, somme géométrique de raison $q = e^{i\\theta}$. **Deux cas s’imposent impérativement** :\n\n- **Cas 1 : $\\theta \\equiv 0 \\pmod{2\\pi}$** ($q = 1$). Alors $T_n = n + 1$, d’où $C_n = n + 1$ et $S_n = 0$.\n- **Cas 2 : $\\theta \\not\\equiv 0 \\pmod{2\\pi}$** ($q \\neq 1$). On applique la formule géométrique puis l’angle moitié :\n\n$$\\begin{aligned} T_n &= \\frac{1 - e^{i(n+1)\\theta}}{1 - e^{i\\theta}} = \\frac{e^{i\\frac{n+1}{2}\\theta}\\left(e^{-i\\frac{n+1}{2}\\theta} - e^{i\\frac{n+1}{2}\\theta}\\right)}{e^{i\\frac{\\theta}{2}}\\left(e^{-i\\frac{\\theta}{2}} - e^{i\\frac{\\theta}{2}}\\right)} \\\\ &= e^{i\\frac{n\\theta}{2}} \\frac{-2i\\sin\\left(\\frac{n+1}{2}\\theta\\right)}{-2i\\sin\\left(\\frac{\\theta}{2}\\right)} = \\frac{\\sin\\left(\\frac{n+1}{2}\\theta\\right)}{\\sin\\left(\\frac{\\theta}{2}\\right)} e^{i\\frac{n\\theta}{2}}. \\end{aligned}$$\n\nComme le quotient de sinus est réel (et $\\sin(\\theta/2) \\neq 0$ puisque $\\theta \\not\\equiv 0 \\pmod{2\\pi}$), on identifie parties réelle et imaginaire :\n\n$$C_n = \\cos\\left(\\frac{n\\theta}{2}\\right)\\frac{\\sin\\left(\\frac{n+1}{2}\\theta\\right)}{\\sin\\left(\\frac{\\theta}{2}\\right)} \\qquad \\text{et} \\qquad S_n = \\sin\\left(\\frac{n\\theta}{2}\\right)\\frac{\\sin\\left(\\frac{n+1}{2}\\theta\\right)}{\\sin\\left(\\frac{\\theta}{2}\\right)}.$$'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — Développement de $\\cos(n\\theta)$ (polynômes de Tchebychev)',
              content: 'À l’inverse de la linéarisation, la formule de Moivre permet d’exprimer $\\cos(n\\theta)$ comme un polynôme en $\\cos\\theta$ : $\\cos(n\\theta) = \\operatorname{Re}\\bigl((\\cos\\theta + i\\sin\\theta)^n\\bigr)$. Par exemple, pour $n = 3$ :\n\n$$\\cos(3\\theta) = \\cos^3\\theta - 3\\cos\\theta\\sin^2\\theta = 4\\cos^3\\theta - 3\\cos\\theta.$$\n\nCes polynômes $T_n$, tels que $T_n(\\cos\\theta) = \\cos(n\\theta)$, sont les célèbres **polynômes de Tchebychev**, incontournables aux concours des Grandes Écoles.'
            }
          ]
        }
      ],
      summary: [
        'Module $|z| = \\sqrt{a^2 + b^2} = \\sqrt{z\\overline{z}}$, distance $AB = |z_B - z_A|$, multiplicativité $|zz\'| = |z|\\,|z\'|$.',
        'Inégalité triangulaire : $|z + z\'| \\le |z| + |z\'|$ et $\\bigl||z| - |z\'|\\bigr| \\le |z - z\'|$.',
        'Tout $z \\in \\mathbb{C}^*$ s’écrit $z = re^{i\\theta}$ avec $r = |z| > 0$ et $\\theta \\equiv \\arg(z) \\pmod{2\\pi}$.',
        'Formules d’Euler : $\\cos\\theta = \\frac{e^{i\\theta}+e^{-i\\theta}}{2}$ et $\\sin\\theta = \\frac{e^{i\\theta}-e^{-i\\theta}}{2i}$ ; Moivre : $(e^{i\\theta})^n = e^{in\\theta}$.',
        'La technique de l’angle moitié permet de factoriser $1 \\pm e^{i\\theta}$ et de calculer $\\sum_{k=0}^n \\cos(k\\theta)$ en pensant à isoler le cas $\\theta \\equiv 0 \\pmod{2\\pi}$.'
      ]
    },

    /* =====================================================================
       EXP-3 : ÉQUATIONS POLYNOMIALES DANS C ET GÉOMÉTRIE COMPLEXE
       ===================================================================== */
    {
      id: 'exp-3',
      level: 'tle-exp',
      number: 3,
      title: 'Équations polynomiales dans ℂ et géométrie complexe',
      subtitle: 'Factorisation de $z^n - a^n$, racines de polynômes, racines $n$-ièmes de l’unité $\\mathbb{U}_n$ et configurations géométriques',
      duration: '4h d’étude',
      prerequisites: [
        'Forme algébrique et forme exponentielle des nombres complexes (Chapitres 1 et 2)',
        'Somme des termes d’une suite géométrique',
        'Angles orientés et géométrie plane'
      ],
      objectives: [
        'Démontrer la factorisation de $z^n - a^n$ et le théorème de divisibilité par $(z - a)$',
        'Démontrer qu’un polynôme non nul de degré $n$ admet au plus $n$ racines dans $\\mathbb{C}$',
        'Déterminer les racines $n$-ièmes de l’unité $\\mathbb{U}_n$, calculer leur somme et les représenter géométriquement',
        'Interpréter module et argument de $\\frac{z_C - z_A}{z_B - z_A}$ pour caractériser alignement, orthogonalité et triangles remarquables'
      ],
      agregIntro: 'Ce chapitre fait la synthèse entre l’algèbre des polynômes et la géométrie plane. D’un côté, l’existence de racines dans $\\mathbb{C}$ permet une factorisation totale des polynômes et l’étude des racines de l’unité — clé de la géométrie des polygones réguliers et de la transformée de Fourier discrète. De l’autre, l’interprétation géométrique d’un quotient complexe fournit une méthode d’une efficacité redoutable pour démontrer alignements, perpendicularités et natures de triangles.',
      sections: [
        {
          id: 'exp-3-sec-1',
          title: 'I. Factorisation de $z^n - a^n$ et racines d’un polynôme',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Fonction polynôme dans $\\mathbb{C}$, degré et racine',
              content: 'Une **fonction polynôme** (ou polynôme) sur $\\mathbb{C}$ est une fonction de la forme $P(z) = \\sum_{k=0}^{n} c_k z^k$ où $n \\in \\mathbb{N}$ et $c_0, \\dots, c_n \\in \\mathbb{C}$.\n\n- Si $c_n \\neq 0$, l’entier $n$ est appelé **degré** de $P$, noté $\\deg(P)$.\n- Un complexe $a \\in \\mathbb{C}$ est une **racine** de $P$ si $P(a) = 0$.'
            },
            {
              type: 'theorem',
              title: 'Proposition — Identité de factorisation de $z^n - a^n$',
              badge: 'Exigible',
              content: 'Pour tous nombres complexes $z, a \\in \\mathbb{C}$ et tout entier naturel $n \\ge 1$ :\n\n$$z^n - a^n = (z - a) \\sum_{k=0}^{n-1} z^{n-1-k} a^k = (z - a)\\left(z^{n-1} + a z^{n-2} + \\cdots + a^{n-2} z + a^{n-1}\\right).$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Télescopage algébrique',
              exigible: true,
              content: 'Développons le membre de droite :\n\n$$\\begin{aligned} (z - a)\\sum_{k=0}^{n-1} z^{n-1-k} a^k &= \\sum_{k=0}^{n-1} z^{n-k} a^k - \\sum_{k=0}^{n-1} z^{n-1-k} a^{k+1}. \\end{aligned}$$\n\nEn posant $j = k + 1$ dans la seconde somme (d’où $k = j - 1$ et $j$ parcourt $\\{1, \\dots, n\\}$), puis en renommant $j$ en $k$ :\n\n$$\\begin{aligned} (z - a)\\sum_{k=0}^{n-1} z^{n-1-k} a^k &= \\sum_{k=0}^{n-1} z^{n-k} a^k - \\sum_{k=1}^{n} z^{n-k} a^k \\\\ &= z^n a^0 - z^0 a^n = z^n - a^n, \\end{aligned}$$\n\ntous les termes pour $1 \\le k \\le n - 1$ s’éliminant par somme télescopique.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Factorisation d’un polynôme par $(z - a)$',
              badge: 'Exigible',
              content: 'Soit $P$ un polynôme de degré $n \\ge 1$ et $a \\in \\mathbb{C}$. Alors $a$ est racine de $P$ ($P(a) = 0$) si et seulement s’il existe un polynôme $Q$ de degré $n - 1$ tel que, pour tout $z \\in \\mathbb{C}$ :\n\n$$P(z) = (z - a) Q(z).$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Divisibilité par $(z - a)$',
              exigible: true,
              content: '($\\Leftarrow$) Si $P(z) = (z - a) Q(z)$, alors $P(a) = (a - a) Q(a) = 0$, donc $a$ est racine de $P$.\n\n($\\Rightarrow$) Supposons $P(a) = 0$ et écrivons $P(z) = \\sum_{k=0}^{n} c_k z^k$ avec $c_n \\neq 0$. Comme $P(a) = 0$, on a pour tout $z \\in \\mathbb{C}$ :\n\n$$P(z) = P(z) - P(a) = \\sum_{k=0}^{n} c_k (z^k - a^k) = \\sum_{k=1}^{n} c_k (z^k - a^k)$$\n\n(le terme $k = 0$ étant nul puisque $z^0 - a^0 = 0$). Or, d’après l’identité précédente, chaque terme $z^k - a^k$ ($k \\ge 1$) s’écrit $(z - a) R_k(z)$ où $R_k(z) = \\sum_{j=0}^{k-1} z^{k-1-j} a^j$ est un polynôme de degré $k - 1$ et de coefficient dominant $1$. En factorisant par $(z - a)$ :\n\n$$P(z) = (z - a) \\underbrace{\\sum_{k=1}^{n} c_k R_k(z)}_{Q(z)}.$$\n\nDans $Q(z)$, le seul terme contenant $z^{n-1}$ provient de $c_n R_n(z)$ avec le coefficient $c_n \\neq 0$ : ainsi $Q$ est bien un polynôme de degré $n - 1$.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Nombre maximal de racines d’un polynôme',
              badge: 'Exigible',
              content: 'Un polynôme non nul $P$ de degré $n \\in \\mathbb{N}$ admet **au plus $n$ racines distinctes** dans $\\mathbb{C}$.\n\n**Corollaire** : si un polynôme $P$ de degré inférieur ou égal à $n$ s’annule en au moins $n + 1$ valeurs distinctes, alors $P$ est le **polynôme nul** (tous ses coefficients sont nuls).'
            },
            {
              type: 'proof',
              title: 'Démonstration — Majoration du nombre de racines par récurrence',
              exigible: true,
              content: 'Procédons par récurrence sur $n = \\deg(P) \\in \\mathbb{N}$.\n\n- **Initialisation ($n = 0$)** : $P(z) = c_0$ avec $c_0 \\neq 0$ ne possède aucune racine ($0 \\le 0$).\n- **Hérédité** : supposons le résultat vrai pour tout polynôme non nul de degré $n$. Soit $P$ un polynôme de degré $n + 1$.\n  - Si $P$ n’a aucune racine dans $\\mathbb{C}$, il en a $0 \\le n + 1$.\n  - Sinon, $P$ admet au moins une racine $a \\in \\mathbb{C}$. D’après le théorème précédent, $P(z) = (z - a) Q(z)$ où $Q$ est un polynôme de degré $n$. Comme $\\mathbb{C}$ est intègre, toute racine $b$ de $P$ distincte de $a$ vérifie $(b - a) Q(b) = 0$ avec $b - a \\neq 0$, donc $Q(b) = 0$. Par hypothèse de récurrence, $Q$ admet au plus $n$ racines distinctes ; en comptant $a$, $P$ admet donc au plus $n + 1$ racines distinctes.\n- **Conclusion** : le théorème est démontré pour tout $n \\in \\mathbb{N}$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Factorisation d’un polynôme de degré 3',
              statement: 'Résoudre dans $\\mathbb{C}$ l’équation $P(z) = z^3 - 5z^2 + 11z - 15 = 0$ après avoir cherché une racine entière simple.',
              solution: 'On teste les petits diviseurs de $15$ : $P(1) = -8$, $P(3) = 27 - 45 + 33 - 15 = 0$. Ainsi $3$ est racine de $P$, donc $P(z)$ se factorise par $(z - 3)$ : il existe $a, b, c \\in \\mathbb{C}$ tels que $P(z) = (z - 3)(az^2 + bz + c)$.\nEn développant : $az^3 + (b - 3a)z^2 + (c - 3b)z - 3c$. Par identification (licite d’après le corollaire d’unicité des coefficients) :\n\n$$a = 1, \\quad b - 3 = -5 \\implies b = -2, \\quad -3c = -15 \\implies c = 5$$\n\n(et on vérifie $c - 3b = 5 + 6 = 11$, exact!). Donc $P(z) = (z - 3)(z^2 - 2z + 5)$.\nPour $z^2 - 2z + 5 = 0$, on a $\\Delta = (-2)^2 - 20 = -16 < 0$, d’où les racines conjuguées $1 - 2i$ et $1 + 2i$.\nFinalement, $\\mathcal{S} = \\{3,\\; 1 - 2i,\\; 1 + 2i\\}$.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — Théorème de d’Alembert-Gauss et symétrie des racines réelles',
              content: 'Le **théorème fondamental de l’algèbre (d’Alembert-Gauss)**, démontré en CPGE, affirme que tout polynôme non constant de $\\mathbb{C}[z]$ admet au moins une racine dans $\\mathbb{C}$ (et donc exactement $n$ racines comptées avec multiplicité : $\\mathbb{C}$ est **algébriquement clos**).\n\nEn outre, si $P(z) = \\sum_{k=0}^n c_k z^k$ est à **coefficients réels**, alors $\\overline{P(z)} = \\sum_{k=0}^n \\overline{c_k}\\,\\overline{z}^k = P(\\overline{z})$ : ainsi, dès que $z_0$ est racine de $P$, son conjugué $\\overline{z_0}$ l’est aussi! En particulier, tout polynôme réel de degré impair possède au moins une racine réelle.'
            }
          ]
        },
        {
          id: 'exp-3-sec-2',
          title: 'II. Racines $n$-ièmes de l’unité $\\mathbb{U}_n$',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Racines $n$-ièmes de l’unité',
              content: 'Soit $n \\in \\mathbb{N}^*$. On appelle **racine $n$-ième de l’unité** tout nombre complexe $z \\in \\mathbb{C}$ tel que :\n\n$$z^n = 1.$$\n\nOn note $\\mathbb{U}_n = \\{z \\in \\mathbb{C} : z^n = 1\\}$ l’ensemble des racines $n$-ièmes de l’unité.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Description, géométrie et somme des éléments de $\\mathbb{U}_n$',
              badge: 'Exigible',
              content: 'Soit $n \\in \\mathbb{N}^*$.\n\n1. L’ensemble $\\mathbb{U}_n$ possède **exactement $n$ éléments distincts** :\n\n$$\\mathbb{U}_n = \\left\\{\\omega_k = e^{i\\frac{2k\\pi}{n}} \\;:\\; k \\in \\{0, 1, \\dots, n - 1\\}\\right\\}.$$\n\nEn posant $\\omega = e^{i\\frac{2\\pi}{n}}$, on a $\\mathbb{U}_n = \\{1, \\omega, \\omega^2, \\dots, \\omega^{n-1}\\}$.\n\n2. Pour $n \\ge 3$, les images des éléments de $\\mathbb{U}_n$ sont les sommets d’un **polygone régulier à $n$ côtés** inscrit dans le cercle unité, de centre $O$ et dont un sommet est le point d’affixe $1$.\n\n3. Pour tout $n \\ge 2$, la **somme des racines $n$-ièmes de l’unité est nulle** :\n\n$$\\sum_{k=0}^{n-1} e^{i\\frac{2k\\pi}{n}} = 0.$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Résolution de $z^n = 1$ et nullité de la somme',
              exigible: true,
              content: '1. Si $z^n = 1$, alors $|z|^n = |z^n| = 1$. Comme $|z| \\ge 0$ et $t \\mapsto t^n$ est strictement croissante sur $\\mathbb{R}_+$, il vient $|z| = 1$. Ainsi $z = e^{i\\theta}$ pour un réel $\\theta$, et :\n\n$$z^n = 1 \\iff e^{in\\theta} = e^{i0} \\iff n\\theta \\equiv 0 \\pmod{2\\pi} \\iff \\exists k \\in \\mathbb{Z},\\; \\theta = \\frac{2k\\pi}{n}.$$\n\nPour $k, k\' \\in \\{0, \\dots, n-1\\}$, $e^{i\\frac{2k\\pi}{n}} = e^{i\\frac{2k\'\\pi}{n}} \\iff \\frac{2(k-k\')\\pi}{n} \\in 2\\pi\\mathbb{Z} \\iff n \\mid (k - k\') \\iff k = k\'$ puisque $|k - k\'| < n$. Par division euclidienne de tout $k \\in \\mathbb{Z}$ par $n$ ($k = nq + r$ avec $0 \\le r \\le n-1$), $e^{i\\frac{2k\\pi}{n}} = e^{i2q\\pi} e^{i\\frac{2r\\pi}{n}} = e^{i\\frac{2r\\pi}{n}}$. Il y a donc exactement les $n$ solutions annoncées.\n\n2. Chaque point $M_k(\\omega_k)$ est à distance $1$ de $O$, et $(\\overrightarrow{OM_k}, \\overrightarrow{OM_{k+1}}) \\equiv \\frac{2\\pi}{n} \\pmod{2\\pi}$ : la rotation de centre $O$ et d’angle $\\frac{2\\pi}{n}$ permute circulairement les $n$ sommets, ce qui caractérise un polygone régulier inscrit dans le cercle unité.\n\n3. Pour $n \\ge 2$, $\\omega = e^{i\\frac{2\\pi}{n}} \\neq 1$ (car $0 < \\frac{2\\pi}{n} \\le \\pi < 2\\pi$). Par la formule de la somme géométrique :\n\n$$\\sum_{k=0}^{n-1} \\omega^k = \\frac{1 - \\omega^n}{1 - \\omega} = \\frac{1 - 1}{1 - \\omega} = 0.$$'
            },
            {
              type: 'svg',
              title: 'Représentation géométrique de 𝕌₆ dans le plan complexe',
              caption: 'Les six racines sixièmes de l’unité forment un hexagone régulier inscrit dans le cercle unité : $\\omega_k = e^{ik\\pi/3}$ ($0 \\le k \\le 5$).',
              svg: '<svg viewBox="0 0 420 310" xmlns="http://www.w3.org/2000/svg"><defs><marker id="arr-exp3-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/></marker></defs><rect x="0" y="0" width="420" height="310" rx="10" fill="#ffffff" stroke="#e2e8f0"/><line x1="40" y1="155" x2="380" y2="155" stroke="#64748b" stroke-width="1.3" marker-end="url(#arr-exp3-ax)"/><line x1="210" y1="292" x2="210" y2="18" stroke="#64748b" stroke-width="1.3" marker-end="url(#arr-exp3-ax)"/><text x="366" y="172" font-family="serif" font-style="italic" font-size="12" fill="#64748b">Re</text><text x="217" y="28" font-family="serif" font-style="italic" font-size="12" fill="#64748b">Im</text><circle cx="210" cy="155" r="100" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/><polygon points="310,155 260,68.4 160,68.4 110,155 160,241.6 260,241.6" fill="#fef3c7" fill-opacity="0.45" stroke="#b45309" stroke-width="2.2"/><line x1="210" y1="155" x2="310" y2="155" stroke="#1e3a8a" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="210" y1="155" x2="260" y2="68.4" stroke="#1e3a8a" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="210" y1="155" x2="160" y2="68.4" stroke="#1e3a8a" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="210" y1="155" x2="110" y2="155" stroke="#1e3a8a" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="210" y1="155" x2="160" y2="241.6" stroke="#1e3a8a" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="210" y1="155" x2="260" y2="241.6" stroke="#1e3a8a" stroke-width="1.2" stroke-dasharray="3 3"/><path d="M 244 155 A 34 34 0 0 0 227 125.6" fill="none" stroke="#0f766e" stroke-width="2"/><text x="242" y="138" font-family="serif" font-size="12" font-weight="bold" fill="#0f766e">π/3</text><circle cx="210" cy="155" r="3" fill="#0f172a"/><text x="197" y="170" font-family="serif" font-size="12" fill="#0f172a">O</text><circle cx="310" cy="155" r="4.8" fill="#1e3a8a"/><text x="318" y="149" font-family="serif" font-size="13" font-weight="bold" fill="#1e3a8a">ω₀ = 1</text><circle cx="260" cy="68.4" r="4.8" fill="#1e3a8a"/><text x="268" y="64" font-family="serif" font-size="13" font-weight="bold" fill="#1e3a8a">ω₁ = e^(iπ/3)</text><circle cx="160" cy="68.4" r="4.8" fill="#1e3a8a"/><text x="64" y="64" font-family="serif" font-size="13" font-weight="bold" fill="#1e3a8a">ω₂ = e^(i2π/3) = j</text><circle cx="110" cy="155" r="4.8" fill="#1e3a8a"/><text x="48" y="149" font-family="serif" font-size="13" font-weight="bold" fill="#1e3a8a">ω₃ = −1</text><circle cx="160" cy="241.6" r="4.8" fill="#1e3a8a"/><text x="64" y="258" font-family="serif" font-size="13" font-weight="bold" fill="#1e3a8a">ω₄ = e^(i4π/3) = j²</text><circle cx="260" cy="241.6" r="4.8" fill="#1e3a8a"/><text x="268" y="258" font-family="serif" font-size="13" font-weight="bold" fill="#1e3a8a">ω₅ = e^(i5π/3)</text></svg>'
            },
            {
              type: 'property',
              title: 'Cas particuliers incontournables : $\\mathbb{U}_2$, $\\mathbb{U}_3$ (nombre $j$) et $\\mathbb{U}_4$',
              content: '- $\\mathbb{U}_2 = \\{-1, 1\\}$.\n- $\\mathbb{U}_3 = \\{1, j, j^2\\}$ où $j = e^{i\\frac{2\\pi}{3}} = -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}$. Le nombre $j$ vérifie :\n\n$$j^3 = 1, \\qquad \\overline{j} = j^2 = \\frac{1}{j}, \\qquad 1 + j + j^2 = 0.$$\n\n- $\\mathbb{U}_4 = \\{1, i, -1, -i\\}$ (les sommets d’un carré).\n- Plus généralement, les solutions de $z^n = A$ (avec $A = R e^{i\\alpha} \\neq 0$) s’obtiennent en multipliant une solution particulière $z_0 = R^{1/n} e^{i\\alpha/n}$ par toutes les racines $n$-ièmes de l’unité : $z_k = R^{1/n} e^{i\\frac{\\alpha + 2k\\pi}{n}}$ ($0 \\le k \\le n-1$).'
            }
          ]
        },
        {
          id: 'exp-3-sec-3',
          title: 'III. Interprétation géométrique de $\\frac{z_C - z_A}{z_B - z_A}$ et configurations',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Interprétation géométrique d’un rapport d’affixes',
              badge: 'Exigible',
              content: 'Soient $A, B, C$ trois points du plan complexe d’affixes respectives $z_A, z_B, z_C$ tels que $A \\neq B$ et $A \\neq C$. Alors :\n\n$$\\left|\\frac{z_C - z_A}{z_B - z_A}\\right| = \\frac{AC}{AB} \\qquad \\text{et} \\qquad \\arg\\left(\\frac{z_C - z_A}{z_B - z_A}\\right) \\equiv \\left(\\overrightarrow{AB}, \\overrightarrow{AC}\\right) \\pmod{2\\pi}.$$\n\nPlus généralement, pour $A \\neq B$ et $C \\neq D$ : $\\arg\\left(\\frac{z_D - z_C}{z_B - z_A}\\right) \\equiv \\left(\\overrightarrow{AB}, \\overrightarrow{CD}\\right) \\pmod{2\\pi}$.'
            },
            {
              type: 'property',
              title: 'Propriétés — Dictionnaire complexe des configurations géométriques',
              content: 'Soient $A, B, C$ trois points distincts ($A \\neq B$, $A \\neq C$) et $Z = \\frac{z_C - z_A}{z_B - z_A}$ :\n\n- **Alignement** : $A, B, C$ sont alignés $\\iff Z \\in \\mathbb{R}$.\n- **Orthogonalité** : $(AB) \\perp (AC) \\iff Z \\in i\\mathbb{R}^*$ (imaginaire pur non nul).\n- **Triangle isocèle en $A$** : $AB = AC \\iff |Z| = 1$.\n- **Triangle rectangle isocèle en $A$** : $Z = i$ (direct) ou $Z = -i$ (indirect).\n- **Triangle équilatéral** : $Z = e^{i\\frac{\\pi}{3}}$ (direct) ou $Z = e^{-i\\frac{\\pi}{3}}$ (indirect).\n- **Lieux géométriques** : $|z - z_A| = R$ ($R > 0$) est le **cercle** de centre $A$ et de rayon $R$ ; $|z - z_A| = |z - z_B|$ ($A \\neq B$) est la **médiatrice** du segment $[AB]$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Nature d’un triangle et ensemble de points',
              statement: '1. Soient $A(1 + i)$, $B(3 + 2i)$ et $C(3i)$. Déterminer la nature précise du triangle $ABC$.\n2. Déterminer l’ensemble $\\mathcal{E}$ des points $M(z)$ tels que $|iz + 2 - i| = 3$.',
              solution: '1. Calculons le rapport $Z = \\frac{z_C - z_A}{z_B - z_A}$ :\n\n$$z_B - z_A = (3 + 2i) - (1 + i) = 2 + i, \\qquad z_C - z_A = 3i - (1 + i) = -1 + 2i.$$\n\n$$Z = \\frac{-1 + 2i}{2 + i} = \\frac{(-1 + 2i)(2 - i)}{2^2 + 1^2} = \\frac{-2 + i + 4i - 2i^2}{5} = \\frac{5i}{5} = i = e^{i\\frac{\\pi}{2}}.$$\n\nPar conséquent, $\\frac{AC}{AB} = |Z| = 1$ (donc $AC = AB$) et $(\\overrightarrow{AB}, \\overrightarrow{AC}) \\equiv \\frac{\\pi}{2} \\pmod{2\\pi}$. Le triangle $ABC$ est donc **rectangle isocèle direct en $A$**.\n\n2. Factorisons impérativement par $i$ à l’intérieur du module (car $|i| = 1$) :\n\n$$|iz + 2 - i| = \\left|i\\left(z + \\frac{2}{i} - 1\\right)\\right| = |i|\\,|z - 1 - 2i| = |z - (1 + 2i)|.$$\n\nEn notant $\\Omega$ le point d’affixe $1 + 2i$, l’équation équivaut à $\\Omega M = 3$. L’ensemble $\\mathcal{E}$ est donc le **cercle de centre $\\Omega(1; 2)$ et de rayon $3$**.'
            },
            {
              type: 'warning',
              title: 'Piège classique et vigilance jury',
              content: 'Dans un lieu géométrique du type $|\\overline{z} - z_A| = R$ ou $|iz - z_0| = R$, ne concluez jamais avant d’avoir ramené l’expression à $|z - z_\\Omega| = r$! Pensez à utiliser $|\\overline{z} - z_A| = |\\overline{z - \\overline{z_A}}| = |z - \\overline{z_A}|$ et $|\\alpha z - \\beta| = |\\alpha|\\,\\left|z - \\frac{\\beta}{\\alpha}\\right|$.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Passerelle CPGE) — Caractérisation du triangle équilatéral et cocyclicité',
              content: 'Un critère algébrique d’une élégance remarquable : trois points $A(z_A), B(z_B), C(z_C)$ forment un triangle équilatéral (direct ou indirect) si et seulement si $z_A^2 + z_B^2 + z_C^2 = z_A z_B + z_B z_C + z_C z_A$ (ce qui équivaut à $z_A + j z_B + j^2 z_C = 0$ ou $z_A + j^2 z_B + j z_C = 0$!).\n\nPar ailleurs, quatre points distincts $A, B, C, D$ sont alignés ou **cocycliques** si et seulement si leur birapport $\\frac{z_C - z_A}{z_B - z_A} : \\frac{z_C - z_D}{z_B - z_D}$ appartient à $\\mathbb{R}$ (égalité d’angles inscrits modulo $\\pi$).'
            }
          ]
        }
      ],
      summary: [
        'Pour tout $n \\ge 1$, $z^n - a^n = (z - a)\\sum_{k=0}^{n-1} z^{n-1-k} a^k$.',
        '$a$ est racine du polynôme $P$ si et seulement si $(z - a)$ divise $P(z)$ ; un polynôme non nul de degré $n$ a au plus $n$ racines dans $\\mathbb{C}$.',
        '$\\mathbb{U}_n = \\{e^{i\\frac{2k\\pi}{n}},\\; 0 \\le k \\le n-1\\}$ forme un polygone régulier inscrit dans le cercle unité et sa somme est nulle pour $n \\ge 2$.',
        'Pour $A, B, C$ distincts : $\\left|\\frac{z_C - z_A}{z_B - z_A}\\right| = \\frac{AC}{AB}$ et $\\arg\\left(\\frac{z_C - z_A}{z_B - z_A}\\right) \\equiv (\\overrightarrow{AB}, \\overrightarrow{AC}) \\pmod{2\\pi}$.',
        'Alignement $\\iff Z \\in \\mathbb{R}$, orthogonalité $\\iff Z \\in i\\mathbb{R}^*$, triangle rectangle isocèle $\\iff Z = \\pm i$, équilatéral $\\iff Z = e^{\\pm i\\pi/3}$.'
      ]
    },

    /* =====================================================================
       EXP-4 : ARITHMÉTIQUE I — DIVISIBILITÉ, DIVISION EUCLIDIENNE & CONGRUENCES
       ===================================================================== */
    {
      id: 'exp-4',
      level: 'tle-exp',
      number: 4,
      title: 'Arithmétique I — Divisibilité dans ℤ, division euclidienne et congruences',
      subtitle: 'Divisibilité, théorème de la division euclidienne, arithmétique modulaire, critères et équations de congruence',
      duration: '4h d’étude',
      prerequisites: [
        'Division euclidienne dans $\\mathbb{N}$ (Collège)',
        'Raisonnement par récurrence et disjonction de cas',
        'Propriété fondamentale de $\\mathbb{N}$ : toute partie non vide de $\\mathbb{N}$ admet un plus petit élément'
      ],
      objectives: [
        'Manipuler les propriétés de divisibilité dans $\\mathbb{Z}$, en particulier les combinaisons linéaires',
        'Démontrer l’existence et l’unicité du couple $(q, r)$ dans la division euclidienne dans $\\mathbb{Z}$',
        'Calculer efficacement modulo $n$ (sommes, produits, puissances et cycles)',
        'Démontrer les critères de divisibilité par $3$, $9$ et $11$ à l’aide des congruences',
        'Résoudre des équations de congruence et établir des impossibilités arithmétiques'
      ],
      agregIntro: 'Carl Friedrich Gauss appelait l’arithmétique « la reine des mathématiques ». Dans $\\mathbb{Z}$, on ne dispose plus de division exacte comme dans $\\mathbb{Q}$ ou $\\mathbb{R}$ : tout repose sur la division euclidienne et sur l’idée géniale de Gauss (1801) de travailler modulo $n$ à l’aide des congruences. Cette réduction modulo $n$ transforme des questions infinies en calculs finis élémentaires — un outil central tant au Baccalauréat qu’en cryptographie moderne et en algèbre de CPGE.',
      sections: [
        {
          id: 'exp-4-sec-1',
          title: 'I. Divisibilité dans $\\mathbb{Z}$',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Diviseur et multiple dans $\\mathbb{Z}$',
              content: 'Soient $a, b \\in \\mathbb{Z}$. On dit que **$a$ divise $b$** (ou que $b$ est un **multiple** de $a$), et l’on note $a \\mid b$, s’il existe un entier relatif $k \\in \\mathbb{Z}$ tel que :\n\n$$b = k a.$$\n\nEn particulier, tout entier relatif divise $0$ ($0 = 0 \\times a$), tandis que $0$ ne divise que lui-même ($0 \\mid b \\iff b = 0$).'
            },
            {
              type: 'property',
              title: 'Propriétés fondamentales de la divisibilité',
              content: 'Pour tous entiers relatifs $a, b, c, d, u, v \\in \\mathbb{Z}$ :\n\n1. **Réflexivité** : $a \\mid a$ ; et $a \\mid b \\iff |a| \\mid |b|$.\n2. **Transitivité** : si $a \\mid b$ et $b \\mid c$, alors $a \\mid c$.\n3. **Antisymétrie au signe près** : si $a \\mid b$ et $b \\mid a$, alors $|a| = |b|$ (c’est-à-dire $b = a$ ou $b = -a$). En particulier, les seuls diviseurs de $1$ dans $\\mathbb{Z}$ sont $-1$ et $1$.\n4. **Encadrement** : si $a \\mid b$ et $b \\neq 0$, alors $1 \\le |a| \\le |b|$ (un entier non nul n’a qu’un nombre fini de diviseurs).\n5. **Combinaison linéaire** (réflexe majeur!) : si $d \\mid a$ et $d \\mid b$, alors pour tous $u, v \\in \\mathbb{Z}$,\n\n$$d \\mid (a u + b v).$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Combinaison linéaire et antisymétrie',
              exigible: true,
              content: '- **Combinaison linéaire** : si $d \\mid a$ et $d \\mid b$, il existe $k_1, k_2 \\in \\mathbb{Z}$ tels que $a = k_1 d$ et $b = k_2 d$. Pour tous $u, v \\in \\mathbb{Z}$, on obtient :\n\n$$au + bv = (k_1 u + k_2 v) d,$$\n\noù $k_1 u + k_2 v \\in \\mathbb{Z}$, donc $d \\mid (au + bv)$.\n- **Antisymétrie au signe près** : si $a \\mid b$ et $b \\mid a$, il existe $k, k\' \\in \\mathbb{Z}$ tels que $b = ka$ et $a = k\'b$. Si $a = 0$, alors $b = 0$. Si $a \\neq 0$, alors $a = (kk\')a$, d’où par simplification dans $\\mathbb{Z}$ : $kk\' = 1$, ce qui impose $k = k\' = 1$ ou $k = k\' = -1$, donc $b = \\pm a$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Élimination d’un paramètre par combinaison linéaire',
              statement: 'Déterminer tous les entiers relatifs $n \\in \\mathbb{Z}$ tels que $(n + 2) \\mid (3n + 11)$.',
              solution: 'On sait que $(n + 2) \\mid (n + 2)$. Par combinaison linéaire, si $(n + 2) \\mid (3n + 11)$, alors :\n\n$$(n + 2) \\mid \\bigl[(3n + 11) - 3(n + 2)\\bigr] \\iff (n + 2) \\mid 5.$$\n\nRéciproquement, puisque $3n + 11 = 3(n + 2) + 5$, si $(n + 2) \\mid 5$, alors $(n + 2) \\mid (3n + 11)$ (on a bien **équivalence**!).\nLes diviseurs de $5$ dans $\\mathbb{Z}$ sont $-5, -1, 1, 5$. Par conséquent :\n\n$$n + 2 \\in \\{-5, -1, 1, 5\\} \\iff n \\in \\{-7, -3, -1, 3\\}.$$\n\n*Attention* : ne jamais oublier les diviseurs négatifs lorsque la question porte sur $\\mathbb{Z}$!'
            }
          ]
        },
        {
          id: 'exp-4-sec-2',
          title: 'II. Théorème de la division euclidienne dans $\\mathbb{Z}$',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Division euclidienne dans $\\mathbb{Z}$',
              badge: 'Exigible',
              content: 'Soient $a \\in \\mathbb{Z}$ (le **dividende**) et $b \\in \\mathbb{N}^*$ (le **diviseur**, strictement positif). Il existe un **unique** couple d’entiers $(q, r) \\in \\mathbb{Z} \\times \\mathbb{N}$ tel que :\n\n$$a = bq + r \\qquad \\text{et} \\qquad 0 \\le r < b.$$\n\nLes entiers $q$ et $r$ sont respectivement le **quotient** et le **reste** de la division euclidienne de $a$ par $b$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Existence et unicité de la division euclidienne',
              exigible: true,
              content: '**1. Unicité.** Supposons que deux couples $(q, r)$ et $(q\', r\')$ de $\\mathbb{Z} \\times \\mathbb{N}$ vérifient :\n\n$$a = bq + r = bq\' + r\', \\qquad 0 \\le r < b \\quad \\text{et} \\quad 0 \\le r\' < b.$$\n\nAlors $b(q - q\') = r\' - r$, donc $b$ divise $|r\' - r|$. Or, comme $0 \\le r \\le b - 1$ et $0 \\le r\' \\le b - 1$, on a :\n\n$$-(b - 1) \\le r\' - r \\le b - 1, \\quad \\text{soit} \\quad 0 \\le |r\' - r| < b.$$\n\nLe seul multiple positif de $b$ strictement inférieur à $b$ étant $0$, il vient $|r\' - r| = 0$, donc $r = r\'$. Dès lors $b(q - q\') = 0$, et comme $b \\neq 0$, on obtient $q = q\'$. L’unicité est établie.\n\n**2. Existence.** Considérons l’ensemble $E = \\{a - bk \\;:\\; k \\in \\mathbb{Z} \\text{ et } a - bk \\ge 0\\} \\subset \\mathbb{N}$.\n- Montrons que $E$ est **non vide** : si $a \\ge 0$, en prenant $k = 0$, on a $a - 0 = a \\in E$. Si $a < 0$, comme $b \\ge 1$, en prenant $k = a < 0$, on a $a - ba = a(1 - b) \\ge 0$ (produit de deux entiers négatifs ou nuls), donc $a - ba \\in E$.\n- Comme $E$ est une partie non vide de $\\mathbb{N}$, $E$ admet un **plus petit élément** $r \\in \\mathbb{N}$. Par définition de $E$, il existe $q \\in \\mathbb{Z}$ tel que $r = a - bq$, c’est-à-dire $a = bq + r$ avec $r \\ge 0$.\n- Montrons par l’absurde que $r < b$ : si l’on avait $r \\ge b$, alors l’entier $r\' = r - b = a - b(q + 1)$ vérifierait $0 \\le r\' < r$ (car $b > 0$) et donc $r\' \\in E$, ce qui contredirait la minimalité de $r$ dans $E$.\nAinsi $0 \\le r < b$, ce qui achève la démonstration.'
            },
            {
              type: 'warning',
              title: 'Piège classique — Division euclidienne d’un entier négatif',
              content: 'Le reste $r$ doit **impérativement** vérifier $0 \\le r < b$ (jamais négatif!). Par exemple, pour diviser $a = -47$ par $b = 6$, on n’écrit PAS $-47 = 6 \\times (-7) - 5$ (reste négatif!), mais :\n\n$$-47 = 6 \\times (-8) + 1 \\qquad \\text{avec } 0 \\le 1 < 6.$$\n\nLe quotient est donc $q = -8$ et le reste est $r = 1$. En Python, les opérateurs `//` et `%` appliquent précisément cette convention mathématique : `-47 // 6` renvoie `-8` et `-47 % 6` renvoie `1`.'
            }
          ]
        },
        {
          id: 'exp-4-sec-3',
          title: 'III. Congruences modulo $n$ et arithmétique modulaire',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Congruence modulo $n$',
              content: 'Soit $n \\in \\mathbb{N}^*$ un entier naturel non nul et $a, b \\in \\mathbb{Z}$. On dit que **$a$ est congru à $b$ modulo $n$**, et l’on note :\n\n$$a \\equiv b \\pmod{n} \\qquad \\text{(ou } a \\equiv b \\;[n]\\text{)},$$\n\nsi $n$ divise $a - b$, c’est-à-dire s’il existe $k \\in \\mathbb{Z}$ tel que $a = b + kn$.'
            },
            {
              type: 'property',
              title: 'Propriétés — Lien avec la division euclidienne et relation d’équivalence',
              content: 'Soit $n \\in \\mathbb{N}^*$.\n\n1. $a \\equiv b \\pmod{n}$ si et seulement si **$a$ et $b$ ont le même reste** dans la division euclidienne par $n$.\n2. En particulier, tout entier $a \\in \\mathbb{Z}$ est congru modulo $n$ à un unique entier $r \\in \\{0, 1, \\dots, n - 1\\}$ (son reste modulo $n$).\n3. La congruence modulo $n$ est une **relation d’équivalence** sur $\\mathbb{Z}$ : réflexive ($a \\equiv a \\pmod n$), symétrique ($a \\equiv b \\implies b \\equiv a \\pmod n$) et transitive ($a \\equiv b$ et $b \\equiv c \\implies a \\equiv c \\pmod n$).'
            },
            {
              type: 'theorem',
              title: 'Théorème — Compatibilité des congruences avec $+$, $-$, $\\times$ et puissances',
              badge: 'Exigible',
              content: 'Soit $n \\in \\mathbb{N}^*$. Si $a \\equiv b \\pmod{n}$ et $c \\equiv d \\pmod{n}$, alors :\n\n1. $a + c \\equiv b + d \\pmod{n}$ et $a - c \\equiv b - d \\pmod{n}$.\n2. $a c \\equiv b d \\pmod{n}$.\n3. Pour tout entier naturel $k \\in \\mathbb{N}$, $a^k \\equiv b^k \\pmod{n}$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Compatibilité avec le produit et les puissances',
              exigible: true,
              content: 'Supposons $a \\equiv b \\pmod n$ et $c \\equiv d \\pmod n$ : il existe $u, v \\in \\mathbb{Z}$ tels que $a - b = un$ et $c - d = vn$.\n\n- **Addition / soustraction** : $(a \\pm c) - (b \\pm d) = (a - b) \\pm (c - d) = (u \\pm v)n$, donc $a \\pm c \\equiv b \\pm d \\pmod n$.\n- **Multiplication** : écrivons astucieusement\n\n$$ac - bd = ac - bc + bc - bd = (a - b)c + b(c - d) = (uc + bv)n,$$\n\noù $uc + bv \\in \\mathbb{Z}$, donc $ac \\equiv bd \\pmod n$.\n- **Puissances ($k \\in \\mathbb{N}$)** : par récurrence sur $k$. Pour $k = 0$, $a^0 = 1 \\equiv 1 = b^0 \\pmod n$. Si $a^k \\equiv b^k \\pmod n$, alors en multipliant membre à membre par $a \\equiv b \\pmod n$ (d’après la propriété précédente), on obtient $a^{k+1} \\equiv b^{k+1} \\pmod n$. La propriété est donc vraie pour tout $k \\in \\mathbb{N}$.'
            },
            {
              type: 'warning',
              title: 'Piège absolu — On ne divise PAS une congruence impunément!',
              content: 'On a $2 \\times 3 = 6 \\equiv 2 \\times 0 \\pmod{6}$, et pourtant $3 \\not\\equiv 0 \\pmod{6}$! Simplifier $ca \\equiv cb \\pmod n$ par $c$ est **INTERDIT** en général (sauf si $\\operatorname{PGCD}(c, n) = 1$, comme nous le démontrerons au Chapitre 5 grâce au théorème de Gauss). De même, **les exposants ne se réduisent PAS modulo $n$** : $2^4 = 16 \\equiv 1 \\pmod 5$, mais $4 \\equiv 4 \\pmod 5$ et $2^5 = 32 \\equiv 2 \\not\\equiv 2^0 = 1 \\pmod 5$!'
            }
          ]
        },
        {
          id: 'exp-4-sec-4',
          title: 'IV. Critères de divisibilité, grandes puissances et équations de congruence',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Critères de divisibilité démontrés par congruences',
              content: 'Soit $N = \\sum_{k=0}^{p} d_k 10^k$ un entier écrit en base $10$ ($d_k \\in \\{0, \\dots, 9\\}$).\n\n- **Par $2$ et par $5$** : $10 \\equiv 0 \\pmod{2}$ et $10 \\equiv 0 \\pmod{5}$, donc $N \\equiv d_0 \\pmod{2}$ et $N \\equiv d_0 \\pmod{5}$.\n- **Par $4$** : $10^2 = 100 \\equiv 0 \\pmod{4}$, donc $N \\equiv 10 d_1 + d_0 \\pmod{4}$ (les deux derniers chiffres).\n- **Par $3$ et par $9$** : comme $10 \\equiv 1 \\pmod{9}$ (et donc modulo $3$), $10^k \\equiv 1^k = 1 \\pmod{9}$ pour tout $k \\in \\mathbb{N}$, d’où :\n\n$$N \\equiv \\sum_{k=0}^{p} d_k \\pmod{9} \\quad \\text{(et modulo } 3\\text{)}.$$\n\n- **Par $11$** : comme $10 \\equiv -1 \\pmod{11}$, $10^k \\equiv (-1)^k \\pmod{11}$, d’où :\n\n$$N \\equiv \\sum_{k=0}^{p} (-1)^k d_k = d_0 - d_1 + d_2 - \\cdots + (-1)^p d_p \\pmod{11}.$$'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Grande puissance, équation de congruence et impossibilité',
              statement: '1. Déterminer le reste de la division euclidienne de $2027^{2026}$ par $7$.\n2. Résoudre dans $\\mathbb{Z}$ l’équation $4x \\equiv 5 \\pmod{9}$.\n3. Démontrer que l’équation $x^2 - 3y^2 = 2$ n’admet aucune solution dans $\\mathbb{Z}^2$.',
              solution: '1. Commençons par réduire la base modulo $7$ : $2027 = 7 \\times 289 + 4$, donc $2027 \\equiv 4 \\pmod{7}$, puis $2027^{2026} \\equiv 4^{2026} \\pmod{7}$.\nCherchons une puissance de $4$ congrue à $1$ (ou $-1$) modulo $7$ :\n\n$$4^1 \\equiv 4, \\qquad 4^2 = 16 \\equiv 2, \\qquad 4^3 \\equiv 2 \\times 4 = 8 \\equiv 1 \\pmod{7}.$$\n\nEffectuons la division euclidienne de l’exposant $2026$ par la période $3$ : $2026 = 3 \\times 675 + 1$. Alors :\n\n$$2027^{2026} \\equiv 4^{3 \\times 675 + 1} = \\left(4^3\\right)^{675} \\times 4 \\equiv 1^{675} \\times 4 = 4 \\pmod{7}.$$\n\nComme $0 \\le 4 < 7$, le reste cherché est **$4$**.\n\n2. Pour $4x \\equiv 5 \\pmod{9}$, remarquons que $4 \\times 7 = 28 = 3 \\times 9 + 1 \\equiv 1 \\pmod{9}$ ($7$ est un inverse de $4$ modulo $9$). En multipliant la congruence par $7$, on procède par **analyse-synthèse** :\n- *Sens direct* : si $4x \\equiv 5 \\pmod{9}$, alors $7 \\times 4x \\equiv 7 \\times 5 \\pmod{9}$, soit $28x \\equiv 35 \\pmod{9}$, d’où $x \\equiv 8 \\pmod{9}$.\n- *Réciproque* : si $x \\equiv 8 \\pmod{9}$, alors $4x \\equiv 32 = 3 \\times 9 + 5 \\equiv 5 \\pmod{9}$.\nL’ensemble des solutions est donc $\\mathcal{S} = \\{9k + 8 \\;:\\; k \\in \\mathbb{Z}\\}$.\n\n3. Raisonnons par l’absurde en supposant qu’il existe $(x, y) \\in \\mathbb{Z}^2$ tel que $x^2 - 3y^2 = 2$. En réduisant modulo $3$, il vient $x^2 \\equiv 2 \\pmod{3}$. Or, par disjonction de cas sur le reste $r \\in \\{0, 1, 2\\}$ de $x$ modulo $3$ :\n- $r = 0 \\implies x^2 \\equiv 0 \\pmod{3}$ ;\n- $r = 1 \\implies x^2 \\equiv 1 \\pmod{3}$ ;\n- $r = 2 \\implies x^2 \\equiv 4 \\equiv 1 \\pmod{3}$.\nAinsi un carré n’est jamais congru à $2$ modulo $3$ : contradiction! L’équation n’a donc aucune solution dans $\\mathbb{Z}^2$.'
            },
            {
              type: 'code',
              lang: 'python',
              title: 'Exponentiation rapide modulaire (calcul de a^k mod n en O(log k))',
              code: 'def puissance_mod(a, k, n):\n    """Calcule (a ** k) % n efficacement par exponentiation binaire."""\n    resultat = 1\n    base = a % n\n    while k > 0:\n        if k % 2 == 1:\n            resultat = (resultat * base) % n\n        base = (base * base) % n\n        k = k // 2\n    return resultat\n\nprint(puissance_mod(2027, 2026, 7))  # Affiche 4',
              explanation: 'En réduisant modulo $n$ à chaque étape et en élevant `base` au carré selon l’écriture binaire de $k$, cet algorithme calcule $a^k \\bmod n$ en $O(\\log_2 k)$ multiplications sans jamais manipuler de grands entiers (contrairement à `(a ** k) % n`). En Python natif, `pow(a, k, n)` implémente précisément cet algorithme.'
            }
          ]
        }
      ],
      summary: [
        'Si $d \\mid a$ et $d \\mid b$, alors pour tous $u, v \\in \\mathbb{Z}$, $d \\mid (au + bv)$ (réflexe pour éliminer une variable $n$).',
        'Division euclidienne ($b \\in \\mathbb{N}^*$) : existence et unicité de $(q, r) \\in \\mathbb{Z} \\times \\mathbb{N}$ tel que $a = bq + r$ et $0 \\le r < b$.',
        '$a \\equiv b \\pmod{n} \\iff n \\mid (a - b) \\iff$ même reste par $n$ ; compatible avec $+$, $-$, $\\times$ et puissances (mais PAS avec la division!).',
        'Pour réduire $a^k \\pmod{n}$, on réduit d’abord la base $a \\pmod n$, puis on repère une période $T$ telle que $a^T \\equiv \\pm 1 \\pmod n$ et on divise l’exposant $k$ par $T$.',
        'Pour prouver qu’une équation diophantienne n’a pas de solution, tester une réduction modulo $3, 4, 5, 7$ ou $8$ (les carrés modulo $4$ valent $0$ ou $1$, modulo $8$ valent $0, 1$ ou $4$).'
      ]
    },

    /* =====================================================================
       EXP-5 : ARITHMÉTIQUE II — PGCD, EUCLIDE, BÉZOUT ET GAUSS
       ===================================================================== */
    {
      id: 'exp-5',
      level: 'tle-exp',
      number: 5,
      title: 'Arithmétique II — PGCD, algorithme d’Euclide, Bézout et Gauss',
      subtitle: 'Algorithme d’Euclide étendu, identité et théorème de Bézout, théorème de Gauss et équations diophantiennes $ax + by = c$',
      duration: '4h30 d’étude',
      prerequisites: [
        'Divisibilité et division euclidienne dans $\\mathbb{Z}$ (Chapitre 4)',
        'Propriété du plus petit élément de $\\mathbb{N}$',
        'Raisonnement par analyse-synthèse'
      ],
      objectives: [
        'Calculer un PGCD et des coefficients de Bézout par l’algorithme d’Euclide (à la main et en Python)',
        'Démontrer l’identité de Bézout, le théorème de Bézout, le théorème de Gauss et son corollaire',
        'Résoudre de façon irréprochable toute équation diophantienne linéaire $ax + by = c$ (sans oublier la réciproque!)',
        'Déterminer l’inverse d’un entier modulo $n$ lorsque $\\operatorname{PGCD}(a, n) = 1$'
      ],
      agregIntro: 'Ce chapitre contient le cœur battant de l’arithmétique de Terminale Expertes : le trio Euclide–Bézout–Gauss. À l’examen comme en CPGE, la résolution d’une équation diophantienne $ax + by = c$ obéit à une chorégraphie rédactionnelle rigoureuse (existence, solution particulière, Gauss, réciproque) où le moindre oubli d’hypothèse — notamment la coprimalité avant d’appliquer Gauss — coûte immédiatement des points.',
      sections: [
        {
          id: 'exp-5-sec-1',
          title: 'I. PGCD et algorithme d’Euclide (simple et étendu)',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Plus Grand Commun Diviseur (PGCD)',
              content: 'Soient $a, b \\in \\mathbb{Z}$ non tous deux nuls. L’ensemble des diviseurs communs positifs de $a$ et $b$ est une partie finie non vide de $\\mathbb{N}^*$ (elle contient $1$ et est majorée par $\\max(|a|, |b|)$). Son plus grand élément est appelé le **PGCD** de $a$ et $b$, noté $\\operatorname{PGCD}(a, b)$ ou $a \\wedge b$.\n\nOn dit que $a$ et $b$ sont **premiers entre eux** (ou **copremiers**) lorsque $\\operatorname{PGCD}(a, b) = 1$.'
            },
            {
              type: 'property',
              title: 'Propriétés élémentaires et lemme d’Euclide pour le PGCD',
              content: 'Soient $a, b \\in \\mathbb{Z}$ non tous deux nuls :\n\n1. $\\operatorname{PGCD}(a, b) = \\operatorname{PGCD}(b, a) = \\operatorname{PGCD}(|a|, |b|)$ et $\\operatorname{PGCD}(a, 0) = |a|$ (pour $a \\neq 0$).\n2. **Lemme fondamental d’Euclide** : si $b \\in \\mathbb{N}^*$ et $a = bq + r$ est la division euclidienne de $a$ par $b$, alors les ensembles de diviseurs communs de $(a, b)$ et de $(b, r)$ sont identiques ; en particulier :\n\n$$\\operatorname{PGCD}(a, b) = \\operatorname{PGCD}(b, r).$$\n\n3. **Homogénéité** : pour tout $k \\in \\mathbb{Z}^*$, $\\operatorname{PGCD}(ka, kb) = |k|\\,\\operatorname{PGCD}(a, b)$.\n4. **Réduction à des entiers premiers entre eux** : si $d = \\operatorname{PGCD}(a, b)$, alors $a = d a\'$ et $b = d b\'$ avec $\\operatorname{PGCD}(a\', b\') = 1$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Invariance par division euclidienne $\\operatorname{PGCD}(a, b) = \\operatorname{PGCD}(b, r)$',
              exigible: true,
              content: 'Soit $d \\in \\mathbb{Z}$.\n- Si $d \\mid a$ et $d \\mid b$, comme $r = a - bq$ est une combinaison linéaire de $a$ et $b$, on a $d \\mid r$, donc $d$ est un diviseur commun de $b$ et $r$.\n- Réciproquement, si $d \\mid b$ et $d \\mid r$, comme $a = bq + r$ est une combinaison linéaire de $b$ et $r$, on a $d \\mid a$, donc $d$ est un diviseur commun de $a$ et $b$.\nLes couples $(a, b)$ et $(b, r)$ ayant exactement les mêmes diviseurs communs, leurs plus grands diviseurs communs sont égaux : $\\operatorname{PGCD}(a, b) = \\operatorname{PGCD}(b, r)$.'
            },
            {
              type: 'theorem',
              title: 'Algorithme d’Euclide — Terminaison et correction',
              badge: 'Exigible',
              content: 'Soient $a, b \\in \\mathbb{N}^*$ avec $a \\ge b$. On construit la suite des restes par divisions euclidiennes successives : $r_0 = a$, $r_1 = b$, et tant que $r_k \\neq 0$, $r_{k+1}$ est le reste de la division euclidienne de $r_{k-1}$ par $r_k$.\n\n- La suite $(r_k)$ est une suite **strictement décroissante d’entiers naturels** ($r_1 > r_2 > \\cdots \\ge 0$) : elle atteint donc nécessairement $0$ en un nombre fini d’étapes.\n- Par invariance du PGCD à chaque division, le **dernier reste non nul** est égal à $\\operatorname{PGCD}(a, b)$.'
            },
            {
              type: 'code',
              lang: 'python',
              title: 'Algorithme d’Euclide et algorithme d’Euclide étendu (Bézout) en Python',
              code: 'def pgcd(a, b):\n    """Renvoie PGCD(a, b) pour (a, b) != (0, 0)."""\n    a, b = abs(a), abs(b)\n    while b != 0:\n        a, b = b, a % b\n    return a\n\ndef euclide_etendu(a, b):\n    """Renvoie (d, u, v) tels que d = PGCD(a, b) >= 0 et a*u + b*v = d."""\n    r0, r1 = a, b\n    u0, u1 = 1, 0\n    v0, v1 = 0, 1\n    while r1 != 0:\n        q = r0 // r1\n        r0, r1 = r1, r0 - q * r1\n        u0, u1 = u1, u0 - q * u1\n        v0, v1 = v1, v0 - q * v1\n    if r0 < 0:\n        return -r0, -u0, -v0\n    return r0, u0, v0\n\nprint(euclide_etendu(23, 17))  # Affiche (1, 3, -4) car 23*3 + 17*(-4) = 1',
              explanation: 'À chaque itération de `euclide_etendu`, l’invariant de boucle $a u_0 + b v_0 = r_0$ et $a u_1 + b v_1 = r_1$ est conservé! En fin de boucle, $r_1 = 0$ donc $r_0 = \\pm\\operatorname{PGCD}(a, b)$ et $(u_0, v_0)$ fournit directement un couple de coefficients de Bézout.'
            }
          ]
        },
        {
          id: 'exp-5-sec-2',
          title: 'II. Identité et théorème de Bézout, théorème de Gauss',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Identité de Bézout',
              badge: 'Exigible',
              content: 'Soient $a, b \\in \\mathbb{Z}$ non tous deux nuls et $d = \\operatorname{PGCD}(a, b)$. Il existe au moins un couple d’entiers $(u, v) \\in \\mathbb{Z}^2$ (non unique!) tel que :\n\n$$a u + b v = d.$$\n\n**Conséquence fondamentale** : tout diviseur commun de $a$ et $b$ divise $\\operatorname{PGCD}(a, b)$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Identité de Bézout (méthode du plus petit élément)',
              exigible: true,
              content: 'Considérons l’ensemble $E = \\{au + bv \\;:\\; (u, v) \\in \\mathbb{Z}^2 \\text{ et } au + bv > 0\\} \\subset \\mathbb{N}^*$.\n- $E$ est **non vide** : comme $a$ et $b$ ne sont pas tous deux nuls, $a^2 + b^2 = a \\cdot a + b \\cdot b \\in E$.\n- Comme $E$ est une partie non vide de $\\mathbb{N}^*$, $E$ admet un **plus petit élément** $m \\in \\mathbb{N}^*$. Il existe donc $(u_0, v_0) \\in \\mathbb{Z}^2$ tel que $m = a u_0 + b v_0 > 0$.\n- Montrons que **$m$ divise $a$** : effectuons la division euclidienne de $a$ par $m$ : $a = mq + r$ avec $0 \\le r < m$. Alors :\n\n$$r = a - mq = a - (au_0 + bv_0)q = a(1 - u_0 q) + b(-v_0 q).$$\n\nSi l’on avait $r > 0$, alors $r$ appartiendrait à $E$ tout en vérifiant $r < m$, ce qui contredirait la minimalité de $m$! Donc $r = 0$, c’est-à-dire $m \\mid a$.\n- De manière symétrique, **$m$ divise $b$**. Ainsi $m$ est un diviseur commun positif de $a$ et $b$, d’où $m \\le d = \\operatorname{PGCD}(a, b)$.\n- Par ailleurs, $d \\mid a$ et $d \\mid b$, donc par combinaison linéaire $d \\mid (a u_0 + b v_0) = m$. Comme $m > 0$, cela impose $d \\le m$.\n- Des deux inégalités $m \\le d$ et $d \\le m$, on conclut $m = d$, soit $a u_0 + b v_0 = \\operatorname{PGCD}(a, b)$.\n\nEnfin, si $c$ divise $a$ et $b$, alors $c \\mid (a u_0 + b v_0) = d$, ce qui prouve la conséquence.'
            },
            {
              type: 'theorem',
              title: 'Théorème de Bézout (caractérisation des entiers premiers entre eux)',
              badge: 'Exigible',
              content: 'Deux entiers relatifs $a$ et $b$ (non tous deux nuls) sont **premiers entre eux** si et seulement s’il existe un couple $(u, v) \\in \\mathbb{Z}^2$ tel que :\n\n$$a u + b v = 1.$$\n\n**Application modulaire** : un entier $a$ admet un inverse modulo $n$ ($\\exists u \\in \\mathbb{Z},\\; au \\equiv 1 \\pmod n$) si et seulement si $\\operatorname{PGCD}(a, n) = 1$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Théorème de Bézout',
              exigible: true,
              content: '- ($\\Rightarrow$) Si $\\operatorname{PGCD}(a, b) = 1$, l’identité de Bézout fournit immédiatement $(u, v) \\in \\mathbb{Z}^2$ tel que $au + bv = 1$.\n- ($\\Leftarrow$) Réciproquement, s’il existe $(u, v) \\in \\mathbb{Z}^2$ tel que $au + bv = 1$, posons $d = \\operatorname{PGCD}(a, b) \\ge 1$. Comme $d \\mid a$ et $d \\mid b$, par combinaison linéaire $d \\mid (au + bv) = 1$. Le seul diviseur positif de $1$ étant $1$, on a $d = 1$ : $a$ et $b$ sont premiers entre eux.'
            },
            {
              type: 'warning',
              title: 'Piège classique — Réciproque fausse pour $au + bv = d > 1$!',
              content: 'Le théorème de Bézout est une équivalence **uniquement pour $1$**! Si $au + bv = d$ avec $d > 1$, on peut seulement en déduire que $\\operatorname{PGCD}(a, b)$ **divise** $d$, et NON que $\\operatorname{PGCD}(a, b) = d$! Exemple : $2 \\times 2 + 3 \\times 2 = 10$, pourtant $\\operatorname{PGCD}(2, 3) = 1 \\neq 10$.'
            },
            {
              type: 'theorem',
              title: 'Théorème de Gauss et son corollaire',
              badge: 'Exigible',
              content: '**Théorème de Gauss** : soient $a, b, c \\in \\mathbb{Z}$. Si $a$ divise $bc$ et si $\\operatorname{PGCD}(a, b) = 1$, alors **$a$ divise $c$**.\n\n**Corollaire de Gauss** : soient $a, b, c \\in \\mathbb{Z}$. Si $a \\mid c$, $b \\mid c$ et $\\operatorname{PGCD}(a, b) = 1$, alors **$ab$ divise $c$**.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Théorème de Gauss et corollaire',
              exigible: true,
              content: '**Théorème de Gauss.** Puisque $\\operatorname{PGCD}(a, b) = 1$, le théorème de Bézout assure l’existence de $(u, v) \\in \\mathbb{Z}^2$ tel que $au + bv = 1$. Multiplions cette égalité par $c$ :\n\n$$a c u + b c v = c.$$\n\nOr $a \\mid (acu)$ (évident) et $a \\mid (bcv)$ (car $a \\mid bc$ par hypothèse). Par combinaison linéaire, $a$ divise la somme $acu + bcv = c$.\n\n**Corollaire.** Comme $a \\mid c$, il existe $k \\in \\mathbb{Z}$ tel que $c = ak$. Or $b \\mid c$, donc $b \\mid ak$. Comme $\\operatorname{PGCD}(b, a) = 1$, le théorème de Gauss implique $b \\mid k$ : il existe $k\' \\in \\mathbb{Z}$ tel que $k = b k\'$. En reportant, $c = a(bk\') = (ab)k\'$, donc $ab \\mid c$.'
            },
            {
              type: 'property',
              title: 'Conséquence modulaire — Simplification licite d’une congruence',
              content: 'Si $c a \\equiv c b \\pmod{n}$ et $\\operatorname{PGCD}(c, n) = 1$, alors $n \\mid c(a - b)$, donc par le théorème de Gauss $n \\mid (a - b)$, soit $a \\equiv b \\pmod{n}$.'
            }
          ]
        },
        {
          id: 'exp-5-sec-3',
          title: 'III. Résolution complète des équations diophantiennes $ax + by = c$',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Condition d’existence des solutions de $ax + by = c$',
              badge: 'Exigible',
              content: 'Soient $a, b, c \\in \\mathbb{Z}$ avec $(a, b) \\neq (0, 0)$ et $d = \\operatorname{PGCD}(a, b)$. L’équation diophantienne :\n\n$$(E) : ax + by = c, \\qquad (x, y) \\in \\mathbb{Z}^2$$\n\nadmet au moins une solution dans $\\mathbb{Z}^2$ **si et seulement si $d$ divise $c$**.'
            },
            {
              type: 'method',
              title: 'Méthode 20/20 — Résolution normée de $ax + by = c$ en 5 étapes',
              steps: [
                '**Étape 1 (Existence & simplification)** : calculer $d = \\operatorname{PGCD}(a, b)$. Si $d \\nmid c$, conclure immédiatement $\\mathcal{S} = \\emptyset$. Si $d \\mid c$, diviser toute l’équation par $d$ pour se ramener à $a\'x + b\'y = c\'$ avec $\\operatorname{PGCD}(a\', b\') = 1$.',
                '**Étape 2 (Solution particulière)** : exhiber une solution particulière $(x_0, y_0) \\in \\mathbb{Z}^2$ de $a\'x + b\'y = c\'$ (par observation évidente ou par remontée de l’algorithme d’Euclide étendu multipliée par $c\'$).',
                '**Étape 3 (Soustraction membre à membre)** : pour tout $(x, y)$ solution, $a\'x + b\'y = a\'x_0 + b\'y_0$, d’où $a\'(x - x_0) = -b\'(y - y_0)$ (ou $a\'(x - x_0) = b\'(y_0 - y)$).',
                '**Étape 4 (Analyse par le théorème de Gauss)** : $b\'$ divise $a\'(x - x_0)$ et $\\operatorname{PGCD}(a\', b\') = 1$ (hypothèse obligatoire à citer explicitement!), donc par Gauss $b\' \\mid (x - x_0)$ : il existe $k \\in \\mathbb{Z}$ tel que $x = x_0 + b\'k$. En reportant dans $a\'(x - x_0) = b\'(y_0 - y)$ (avec $b\' \\neq 0$), on obtient $y = y_0 - a\'k$.',
                '**Étape 5 (Synthèse / Réciproque OBLIGATOIRE)** : vérifier explicitement que pour tout $k \\in \\mathbb{Z}$, $a\'(x_0 + b\'k) + b\'(y_0 - a\'k) = a\'x_0 + b\'y_0 = c\'$. Conclure en donnant $\\mathcal{S} = \\{(x_0 + b\'k,\\; y_0 - a\'k) \\;:\\; k \\in \\mathbb{Z}\\}$.'
              ],
              content: 'Oublier l’étape 5 (la réciproque) fait systématiquement perdre des points au Bac, car l’étape 4 ne procède que par implications!'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Résolution intégrale de $23x - 17y = 4$',
              statement: 'Résoudre dans $\\mathbb{Z}^2$ l’équation diophantienne $(E) : 23x - 17y = 4$.',
              solution: '**1. Algorithme d’Euclide et coprimalité** :\n\n$$\\begin{aligned} 23 &= 17 \\times 1 + 6 \\\\ 17 &= 6 \\times 2 + 5 \\\\ 6 &= 5 \\times 1 + 1 \\\\ 5 &= 1 \\times 5 + 0. \\end{aligned}$$\n\nLe dernier reste non nul vaut $1$, donc $\\operatorname{PGCD}(23, 17) = 1$ (qui divise $4$ : $(E)$ admet des solutions).\n\n**2. Solution particulière par remontée d’Euclide** :\n\n$$1 = 6 - 5 = 6 - (17 - 2 \\times 6) = 3 \\times 6 - 17 = 3(23 - 17) - 17 = 3 \\times 23 - 4 \\times 17.$$\n\nEn multipliant par $4$, on obtient $23 \\times 12 - 17 \\times 16 = 4$ : le couple $(x_0, y_0) = (12, 16)$ est solution particulière de $(E)$.\n\n**3. Analyse (condition nécessaire)** : soit $(x, y) \\in \\mathbb{Z}^2$ une solution de $(E)$. Alors :\n\n$$23x - 17y = 23 \\times 12 - 17 \\times 16 \\iff 23(x - 12) = 17(y - 16).$$\n\nAinsi $17$ divise $23(x - 12)$. Or $\\operatorname{PGCD}(17, 23) = 1$. D’après le **théorème de Gauss**, $17$ divise $x - 12$ : il existe donc $k \\in \\mathbb{Z}$ tel que $x - 12 = 17k$, soit $x = 12 + 17k$. En remplaçant dans $23(x - 12) = 17(y - 16)$, on trouve $23 \\times 17k = 17(y - 16)$, d’où après division par $17 \\neq 0$ : $y = 16 + 23k$.\n\n**4. Synthèse (réciproque)** : réciproquement, pour tout $k \\in \\mathbb{Z}$, posons $x = 12 + 17k$ et $y = 16 + 23k$. Alors $(x, y) \\in \\mathbb{Z}^2$ et :\n\n$$23x - 17y = 23(12 + 17k) - 17(16 + 23k) = 276 - 272 + (391 - 391)k = 4.$$\n\n**Conclusion** : l’ensemble des solutions de $(E)$ dans $\\mathbb{Z}^2$ est :\n\n$$\\mathcal{S} = \\bigl\\{(12 + 17k,\\; 16 + 23k) \\;:\\; k \\in \\mathbb{Z}\\bigr\\}$$\n\n(que l’on peut aussi écrire $\\{(-5 + 17k\',\\; -7 + 23k\') \\;:\\; k\' \\in \\mathbb{Z}\\}$ en posant $k\' = k + 1$).'
            }
          ]
        }
      ],
      summary: [
        '$\\operatorname{PGCD}(a, b) = \\operatorname{PGCD}(b, r)$ où $a = bq + r$ ; l’algorithme d’Euclide donne le PGCD comme dernier reste non nul et sa remontée fournit Bézout.',
        'Identité de Bézout : $\\exists (u, v) \\in \\mathbb{Z}^2,\\; au + bv = \\operatorname{PGCD}(a, b)$ ; Théorème de Bézout : $\\operatorname{PGCD}(a, b) = 1 \\iff \\exists (u, v) \\in \\mathbb{Z}^2,\\; au + bv = 1$.',
        'Théorème de Gauss : si $a \\mid bc$ et $\\operatorname{PGCD}(a, b) = 1$, alors $a \\mid c$. Corollaire : si $a \\mid c$, $b \\mid c$ et $\\operatorname{PGCD}(a, b) = 1$, alors $ab \\mid c$.',
        '$ax + by = c$ admet des solutions dans $\\mathbb{Z}^2 \\iff \\operatorname{PGCD}(a, b) \\mid c$ ; toujours diviser par le PGCD, appliquer Gauss en citant la coprimalité, et vérifier la réciproque!'
      ]
    },

    /* =====================================================================
       EXP-6 : ARITHMÉTIQUE III — NOMBRES PREMIERS, FERMAT & RSA
       ===================================================================== */
    {
      id: 'exp-6',
      level: 'tle-exp',
      number: 6,
      title: 'Arithmétique III — Nombres premiers, décomposition unique et petit théorème de Fermat',
      subtitle: 'Infinité des nombres premiers, crible d’Ératosthène, lemme d’Euclide, théorème fondamental de l’arithmétique, Fermat et RSA',
      duration: '4h30 d’étude',
      prerequisites: [
        'Divisibilité, congruences, théorèmes de Bézout et de Gauss (Chapitres 4 et 5)',
        'Formule du binôme de Newton (Chapitre 1)',
        'Raisonnement par l’absurde et récurrence forte'
      ],
      objectives: [
        'Démontrer l’infinité de l’ensemble des nombres premiers (preuve d’Euclide)',
        'Justifier le test de primalité jusqu’à $\\sqrt{n}$ et implémenter le crible d’Ératosthène',
        'Démontrer le lemme d’Euclide et le théorème fondamental de l’arithmétique (existence et unicité)',
        'Démontrer et appliquer le petit théorème de Fermat',
        'Comprendre et justifier mathématiquement le principe du chiffrement asymétrique RSA'
      ],
      agregIntro: 'Les nombres premiers sont les atomes indivisibles de la multiplication dans $\\mathbb{N}^*$. Depuis les Éléments d’Euclide (~300 av. J.-C.) jusqu’au chiffrement RSA qui sécurise chaque jour nos échanges bancaires sur Internet, ils relient la théorie pure la plus abstraite aux applications technologiques les plus critiques. Les preuves de ce chapitre — Euclide, décomposition unique et petit théorème de Fermat — sont des monuments mathématiques à maîtriser intégralement.',
      sections: [
        {
          id: 'exp-6-sec-1',
          title: 'I. Nombres premiers, infinité et crible d’Ératosthène',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Nombre premier',
              content: 'Un entier naturel $p \\in \\mathbb{N}$ est dit **premier** s’il admet **exactement deux diviseurs positifs** : $1$ et $p$.\n\nAinsi $p \\ge 2$ ; **l’entier $1$ n’est PAS premier** (il n’a qu’un seul diviseur positif, ce qui garantit l’unicité de la décomposition en facteurs premiers!). Un entier $n \\ge 2$ non premier est dit **composé**.'
            },
            {
              type: 'property',
              title: 'Propriétés — Plus petit diviseur et test de primalité jusqu’à $\\sqrt{n}$',
              content: '1. Tout entier $n \\ge 2$ admet au moins un diviseur premier ; plus précisément, son **plus petit diviseur strictement supérieur à $1$** est nécessairement premier.\n2. Si un entier $n \\ge 2$ est composé, alors il admet un diviseur premier $p$ vérifiant :\n\n$$p \\le \\sqrt{n}.$$\n\n**Contraposée (test de primalité)** : si $n \\ge 2$ n’est divisible par aucun nombre premier $p \\le \\sqrt{n}$, alors $n$ est premier.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Plus petit diviseur et borne $\\sqrt{n}$',
              exigible: true,
              content: '1. L’ensemble $D$ des diviseurs de $n$ strictement supérieurs à $1$ est non vide (il contient $n$). Il admet un plus petit élément $p \\ge 2$. Si $d \\ge 2$ divise $p$, alors par transitivité $d$ divise $n$, donc $d \\in D$ et par minimalité $p \\le d$ ; comme $d \\mid p$ impose $d \\le p$, on obtient $d = p$. Ainsi $p$ n’a que $1$ et $p$ pour diviseurs positifs : $p$ est premier.\n\n2. Si $n$ est composé, son plus petit diviseur $p > 1$ est premier et vérifie $p < n$, donc $n = pq$ avec $q \\ge 2$. Comme $q$ divise $n$ et $q > 1$, la minimalité de $p$ donne $p \\le q$. En multipliant par $p > 0$, il vient $p^2 \\le pq = n$, d’où $p \\le \\sqrt{n}$.'
            },
            {
              type: 'theorem',
              title: 'Théorème d’Euclide — Infinité des nombres premiers',
              badge: 'Exigible',
              content: 'L’ensemble $\\mathcal{P}$ des nombres premiers est **infini**.'
            },
            {
              type: 'proof',
              title: 'Démonstration d’Euclide (par l’absurde)',
              exigible: true,
              content: 'Supposons par l’absurde que l’ensemble $\\mathcal{P}$ des nombres premiers soit fini, et notons $p_1, p_2, \\dots, p_k$ tous ses éléments. Considérons l’entier :\n\n$$N = p_1 p_2 \\cdots p_k + 1.$$\n\nComme $N \\ge 2 + 1 = 3 > 1$, d’après la propriété précédente, $N$ admet au moins un diviseur premier $p \\in \\mathcal{P}$. Puisque $\\mathcal{P} = \\{p_1, \\dots, p_k\\}$, il existe un indice $i \\in \\{1, \\dots, k\\}$ tel que $p = p_i$.\nDès lors, $p_i$ divise $N$ et $p_i$ divise également le produit $p_1 p_2 \\cdots p_k$. Par combinaison linéaire, $p_i$ divise leur différence :\n\n$$p_i \\mid \\bigl(N - p_1 p_2 \\cdots p_k\\bigr) = 1.$$\n\nC’est absurde car $p_i \\ge 2$ ne peut pas diviser $1$! L’ensemble des nombres premiers est donc infini.'
            },
            {
              type: 'code',
              lang: 'python',
              title: 'Crible d’Ératosthène — Lister tous les nombres premiers jusqu’à N',
              code: 'def crible_eratosthene(N):\n    """Renvoie la liste des nombres premiers <= N."""\n    if N < 2:\n        return []\n    est_premier = [True] * (N + 1)\n    est_premier[0] = est_premier[1] = False\n    p = 2\n    while p * p <= N:\n        if est_premier[p]:\n            # Les multiples < p*p ont déjà été rayés par un facteur < p\n            for multiple in range(p * p, N + 1, p):\n                est_premier[multiple] = False\n        p += 1\n    return [k for k in range(2, N + 1) if est_premier[k]]\n\nprint(crible_eratosthene(50))',
              explanation: 'Le crible d’Ératosthène élimine les multiples de chaque premier $p \\le \\sqrt{N}$ en commençant à $p^2$. Sa complexité temporelle quasi-linéaire $O(N \\log\\log N)$ le rend infiniment plus rapide que de tester individuellement chaque entier.'
            }
          ]
        },
        {
          id: 'exp-6-sec-2',
          title: 'II. Lemme d’Euclide et théorème fondamental de l’arithmétique',
          blocks: [
            {
              type: 'theorem',
              title: 'Lemme d’Euclide',
              badge: 'Exigible',
              content: 'Soit $p$ un nombre premier et soient $a, b \\in \\mathbb{Z}$. Si $p \\mid ab$, alors **$p \\mid a$ ou $p \\mid b$**.\n\nPar récurrence, si $p$ divise un produit $a_1 a_2 \\cdots a_r$, alors $p$ divise au moins l’un des facteurs $a_i$. En particulier, si $p$ et $q_1, \\dots, q_r$ sont premiers et $p \\mid q_1 \\cdots q_r$, alors il existe $i$ tel que $p = q_i$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Lemme d’Euclide',
              exigible: true,
              content: 'Supposons $p \\mid ab$. Si $p \\mid a$, la conclusion est vérifiée. Sinon, $p \\nmid a$ : comme les seuls diviseurs positifs de $p$ sont $1$ et $p$, le seul diviseur commun positif de $p$ et $a$ est $1$, donc $\\operatorname{PGCD}(p, a) = 1$. D’après le **théorème de Gauss**, puisque $p \\mid ab$ et $\\operatorname{PGCD}(p, a) = 1$, on obtient $p \\mid b$.'
            },
            {
              type: 'theorem',
              title: 'Théorème fondamental de l’arithmétique (Décomposition en facteurs premiers)',
              badge: 'Exigible',
              content: 'Tout entier naturel $n \\ge 2$ se décompose en un produit de nombres premiers :\n\n$$n = p_1^{\\alpha_1} p_2^{\\alpha_2} \\cdots p_r^{\\alpha_r}$$\n\noù $p_1 < p_2 < \\cdots < p_r$ sont des nombres premiers et $\\alpha_1, \\dots, \\alpha_r \\in \\mathbb{N}^*$. De plus, cette décomposition est **unique** (à l’ordre des facteurs près).'
            },
            {
              type: 'proof',
              title: 'Démonstration — Existence et unicité par récurrence forte',
              exigible: true,
              content: '**1. Existence (par récurrence forte sur $n \\ge 2$).**\n- *Initialisation* : $n = 2$ est premier, donc produit d’un seul nombre premier.\n- *Hérédité* : soit $n \\ge 2$ ; supposons que tout entier $k \\in \\{2, \\dots, n\\}$ se décompose en produit de facteurs premiers, et considérons $n + 1$. Si $n + 1$ est premier, c’est terminé. Sinon, $n + 1$ est composé et s’écrit $n + 1 = ab$ avec $2 \\le a \\le n$ et $2 \\le b \\le n$. Par hypothèse de récurrence forte, $a$ et $b$ sont des produits de nombres premiers, donc leur produit $n + 1 = ab$ l’est aussi.\n\n**2. Unicité (par récurrence forte sur $n \\ge 2$).**\n- *Initialisation* : $2$ étant premier, son unique décomposition est $2$.\n- *Hérédité* : supposons l’unicité vraie pour tout entier $k \\in \\{2, \\dots, n - 1\\}$, et supposons deux décompositions de $n$ en produits de nombres premiers rangés par ordre croissant :\n\n$$n = p_1 p_2 \\cdots p_s = q_1 q_2 \\cdots q_t, \\qquad p_1 \\le \\cdots \\le p_s, \\quad q_1 \\le \\cdots \\le q_t.$$\n\nAlors $p_1$ divise $q_1 q_2 \\cdots q_t$. Par le **lemme d’Euclide**, il existe $j$ tel que $p_1 = q_j \\ge q_1$. Symétriquement, $q_1$ divise $p_1 \\cdots p_s$, donc il existe $i$ tel que $q_1 = p_i \\ge p_1$. On en déduit $p_1 = q_1$.\nSi $s = 1$, alors $t = 1$ (sinon $q_2 \\cdots q_t = 1$, impossible). Sinon, en divisant par $p_1 = q_1 \\ge 2$, l’entier $n\' = \\frac{n}{p_1} \\in \\{2, \\dots, n - 1\\}$ vérifie $p_2 \\cdots p_s = q_2 \\cdots q_t$. Par hypothèse de récurrence forte appliquée à $n\'$, on obtient $s = t$ et $p_k = q_k$ pour tout $k \\ge 2$, ce qui établit l’unicité.'
            },
            {
              type: 'property',
              title: 'Applications — Diviseurs, nombre de diviseurs, PGCD et PPCM',
              content: 'Si $n = p_1^{\\alpha_1} \\cdots p_r^{\\alpha_r}$ (avec $p_i$ premiers distincts et $\\alpha_i \\ge 1$) :\n\n- Les diviseurs positifs de $n$ sont exactement les entiers $d = p_1^{\\beta_1} \\cdots p_r^{\\beta_r}$ avec $0 \\le \\beta_i \\le \\alpha_i$ pour tout $i$.\n- Le **nombre de diviseurs positifs** de $n$ vaut :\n\n$$d(n) = (\\alpha_1 + 1)(\\alpha_2 + 1) \\cdots (\\alpha_r + 1).$$\n\n- Si $a = \\prod p_i^{\\alpha_i}$ et $b = \\prod p_i^{\\beta_i}$ (en autorisant les exposants nuls), alors $\\operatorname{PGCD}(a, b) = \\prod p_i^{\\min(\\alpha_i, \\beta_i)}$ et $\\operatorname{PPCM}(a, b) = \\prod p_i^{\\max(\\alpha_i, \\beta_i)}$, d’où $\\operatorname{PGCD}(a, b) \\times \\operatorname{PPCM}(a, b) = ab$.'
            }
          ]
        },
        {
          id: 'exp-6-sec-3',
          title: 'III. Petit théorème de Fermat et chiffrement RSA',
          blocks: [
            {
              type: 'theorem',
              title: 'Petit théorème de Fermat',
              badge: 'Exigible',
              content: 'Soit $p$ un nombre premier.\n\n1. Pour tout entier relatif $a \\in \\mathbb{Z}$ :\n\n$$a^p \\equiv a \\pmod{p}.$$\n\n2. Pour tout entier relatif $a \\in \\mathbb{Z}$ **non divisible par $p$** ($p \\nmid a$, soit $\\operatorname{PGCD}(a, p) = 1$) :\n\n$$a^{p-1} \\equiv 1 \\pmod{p}.$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Petit théorème de Fermat via le binôme de Newton',
              exigible: true,
              content: '**Lemme préliminaire** : pour tout $k \\in \\{1, \\dots, p - 1\\}$, le nombre premier $p$ divise $\\binom{p}{k}$.\n*Preuve du lemme* : par définition, $k!\\,(p - k)!\\,\\binom{p}{k} = p!$, donc $p$ divise $k!\\,(p - k)!\\,\\binom{p}{k}$. Or tous les facteurs de $k!$ et de $(p - k)!$ sont strictement inférieurs à $p$, donc premiers avec $p$. Par application répétée du lemme d’Euclide (ou Gauss), $\\operatorname{PGCD}\\bigl(p,\\; k!(p-k)!\\bigr) = 1$, donc $p \\mid \\binom{p}{k}$.\n\n**1. Preuve de $a^p \\equiv a \\pmod p$ pour $a \\in \\mathbb{N}$ par récurrence sur $a$.**\n- *Initialisation ($a = 0$)* : $0^p = 0 \\equiv 0 \\pmod p$.\n- *Hérédité* : supposons $a^p \\equiv a \\pmod p$. Par la formule du binôme de Newton :\n\n$$(a + 1)^p = a^p + \\sum_{k=1}^{p-1} \\binom{p}{k} a^k + 1.$$\n\nD’après le lemme, chaque coefficient $\\binom{p}{k}$ ($1 \\le k \\le p - 1$) est multiple de $p$, donc congru à $0$ modulo $p$. Il reste :\n\n$$(a + 1)^p \\equiv a^p + 1 \\equiv a + 1 \\pmod{p}.$$\n\nAinsi $a^p \\equiv a \\pmod p$ pour tout $a \\in \\mathbb{N}$. Pour $a < 0$, il existe $b \\in \\mathbb{N}$ tel que $a \\equiv b \\pmod p$ (son reste modulo $p$), d’où $a^p \\equiv b^p \\equiv b \\equiv a \\pmod p$.\n\n**2. Seconde forme ($p \\nmid a$).** On a $p \\mid (a^p - a) = a(a^{p-1} - 1)$. Comme $p$ est premier et $p \\nmid a$, $\\operatorname{PGCD}(p, a) = 1$, donc par le **théorème de Gauss**, $p \\mid (a^{p-1} - 1)$, soit $a^{p-1} \\equiv 1 \\pmod p$.'
            },
            {
              type: 'warning',
              title: 'Piège classique et vigilance jury',
              content: 'Le petit théorème de Fermat requiert **impérativement que $p$ soit PREMIER** (et que $p \\nmid a$ pour la forme $a^{p-1} \\equiv 1 \\pmod p$). Si $n$ est composé, $a^{n-1} \\equiv 1 \\pmod n$ est faux en général (par exemple pour $n = 4$ et $a = 3$, $3^3 = 27 \\equiv 3 \\not\\equiv 1 \\pmod 4$). Citez toujours explicitement « $p$ est premier » et « $p$ ne divise pas $a$ » dans votre copie!'
            },
            {
              type: 'theorem',
              title: 'Principe mathématique du chiffrement RSA (Rivest–Shamir–Adleman, 1977)',
              badge: 'Culture & Bac',
              content: 'Le protocole asymétrique RSA repose sur deux clés (une **clé publique** pour chiffrer, une **clé privée** pour déchiffrer) :\n\n1. **Génération des clés** : choisir deux très grands nombres premiers distincts $p$ et $q$, calculer le module $n = pq$ et l’indicateur d’Euler $\\varphi(n) = (p - 1)(q - 1)$. Choisir un exposant public $e$ premier avec $\\varphi(n)$ ($\\operatorname{PGCD}(e, \\varphi(n)) = 1$). Par le théorème de Bézout, il existe un unique entier $d \\in \\{1, \\dots, \\varphi(n) - 1\\}$ tel que $ed \\equiv 1 \\pmod{\\varphi(n)}$. La **clé publique** est $(n, e)$, la **clé privée** est $(n, d)$ ($p, q, \\varphi(n)$ restent secrets).\n2. **Chiffrement** d’un message $M \\in \\{0, \\dots, n - 1\\}$ : $C \\equiv M^e \\pmod{n}$.\n3. **Déchiffrement** : $C^d \\equiv M \\pmod{n}$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Correction du déchiffrement RSA ($C^d \\equiv M \\pmod n$)',
              exigible: false,
              content: 'Comme $ed \\equiv 1 \\pmod{(p-1)(q-1)}$, il existe $k \\in \\mathbb{N}$ tel que $ed = 1 + k(p - 1)(q - 1)$. Montrons que $M^{ed} \\equiv M \\pmod{p}$ :\n- Si $p \\mid M$, alors $M \\equiv 0 \\pmod p$ et $M^{ed} \\equiv 0 \\equiv M \\pmod p$.\n- Si $p \\nmid M$, d’après le **petit théorème de Fermat**, $M^{p-1} \\equiv 1 \\pmod p$, donc :\n\n$$M^{ed} = M \\cdot \\left(M^{p-1}\\right)^{k(q-1)} \\equiv M \\cdot 1^{k(q-1)} = M \\pmod{p}.$$\n\nDans les deux cas, $p \\mid (M^{ed} - M)$. Par symétrie, $q \\mid (M^{ed} - M)$. Puisque $p$ et $q$ sont **premiers distincts**, $\\operatorname{PGCD}(p, q) = 1$ ; le **corollaire du théorème de Gauss** assure que $pq = n$ divise $M^{ed} - M$, d’où $C^d \\equiv (M^e)^d = M^{ed} \\equiv M \\pmod{n}$. La sécurité repose sur la difficulté pratique de factoriser $n = pq$ en grands facteurs premiers.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Fermat et mise en œuvre complète de RSA',
              statement: '1. Déterminer le reste de $3^{100}$ dans la division euclidienne par $13$.\n2. Clé RSA pédagogique : on choisit $p = 5$, $q = 11$ et $e = 3$. Déterminer la clé privée $d$, chiffrer le message $M = 7$, puis vérifier le déchiffrement.',
              solution: '1. $13$ est premier et $13 \\nmid 3$. D’après le petit théorème de Fermat, $3^{12} \\equiv 1 \\pmod{13}$. Or $100 = 12 \\times 8 + 4$, donc :\n\n$$3^{100} = \\left(3^{12}\\right)^8 \\times 3^4 \\equiv 1^8 \\times 81 \\equiv 3 \\pmod{13}$$\n\ncar $81 = 6 \\times 13 + 3$. Le reste est **$3$**.\n\n2. On a $n = 5 \\times 11 = 55$ et $\\varphi(55) = 4 \\times 10 = 40$. Comme $\\operatorname{PGCD}(3, 40) = 1$, cherchons $d \\in \\{1, \\dots, 39\\}$ tel que $3d \\equiv 1 \\pmod{40}$ : $3 \\times 27 = 81 = 2 \\times 40 + 1$, donc **$d = 27$**.\n- **Chiffrement** de $M = 7$ : $C \\equiv 7^3 = 343 = 6 \\times 55 + 13 \\equiv 13 \\pmod{55}$, donc $C = 13$.\n- **Déchiffrement** de $C = 13$ : calculons $13^{27} \\pmod{55}$ par carrés successifs ($27 = 16 + 8 + 2 + 1$) :\n  - $13^2 = 169 = 3 \\times 55 + 4 \\equiv 4 \\pmod{55}$ ;\n  - $13^4 \\equiv 4^2 = 16 \\pmod{55}$ ;\n  - $13^8 \\equiv 16^2 = 256 = 4 \\times 55 + 36 \\equiv 36 \\pmod{55}$ ;\n  - $13^{16} \\equiv 36^2 = 1296 = 23 \\times 55 + 31 \\equiv 31 \\pmod{55}$.\n  Ainsi $13^{27} \\equiv 31 \\times 36 \\times 4 \\times 13 \\pmod{55}$. Or $31 \\times 36 = 1116 \\equiv 16$, $16 \\times 4 = 64 \\equiv 9$, et $9 \\times 13 = 117 = 2 \\times 55 + 7 \\equiv 7 \\pmod{55}$. On retrouve bien le message original **$M = 7$**!'
            }
          ]
        }
      ],
      summary: [
        '$p \\ge 2$ est premier s’il n’a que deux diviseurs positifs ($1$ et $p$) ; test de primalité jusqu’à $\\sqrt{n}$ et crible d’Ératosthène.',
        'L’ensemble des nombres premiers est infini (preuve d’Euclide par $N = p_1 \\cdots p_k + 1$).',
        'Lemme d’Euclide : $p$ premier et $p \\mid ab \\implies p \\mid a$ ou $p \\mid b$.',
        'Théorème fondamental : tout $n \\ge 2$ se décompose de manière unique en produit de facteurs premiers ; nombre de diviseurs $= \\prod (\\alpha_i + 1)$.',
        'Petit théorème de Fermat : si $p$ est premier, $a^p \\equiv a \\pmod p$, et si $p \\nmid a$, $a^{p-1} \\equiv 1 \\pmod p$ (fondement du chiffrement RSA).'
      ]
    },

    /* =====================================================================
       EXP-7 : CALCUL MATRICIEL ET SYSTÈMES LINÉAIRES
       ===================================================================== */
    {
      id: 'exp-7',
      level: 'tle-exp',
      number: 7,
      title: 'Calcul matriciel et systèmes linéaires',
      subtitle: 'Opérations matricielles, non-commutativité, inversibilité $2\\times 2$, systèmes $AX = B$ et calcul de puissances $A^n$',
      duration: '4h30 d’étude',
      prerequisites: [
        'Résolution de systèmes linéaires $2 \\times 2$ et déterminant (2de)',
        'Formule du binôme de Newton et raisonnement par récurrence',
        'Suites géométriques et arithmético-géométriques'
      ],
      objectives: [
        'Effectuer sommes et produits matriciels en respectant la compatibilité des dimensions et la non-commutativité',
        'Démontrer et appliquer le critère d’inversibilité et la formule d’inversion d’une matrice $2 \\times 2$',
        'Résoudre un système linéaire carré par écriture matricielle $X = A^{-1}B$',
        'Calculer $A^n$ par récurrence, par binôme de Newton ($A = \\lambda I + N$) ou par diagonalisation guidée ($A = PDP^{-1}$)',
        'Étudier des suites récurrentes vectorielles couplées $U_{n+1} = AU_n + B$'
      ],
      agregIntro: 'Le calcul matriciel est le langage universel de l’algèbre linéaire, qui occupe plus d’un tiers du programme de mathématiques en CPGE scientifique et économique. Pour la première fois dans votre scolarité, vous quittez le confort des nombres commutatifs et intègres : ici $AB \\neq BA$ et le produit de deux matrices non nulles peut être nul! Apprivoiser ces nouvelles règles ouvre la porte aux systèmes linéaires, aux graphes, aux chaînes de Markov et à l’intelligence artificielle.',
      sections: [
        {
          id: 'exp-7-sec-1',
          title: 'I. Vocabulaire et opérations matricielles',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Matrice de taille $n \\times p$ et matrices particulières',
              content: 'Une **matrice** $A$ de taille $n \\times p$ (ou de format $(n, p)$) à coefficients réels est un tableau rectangulaire de $n$ lignes et $p$ colonnes : $A = (a_{i,j})_{\\substack{1 \\le i \\le n \\\\ 1 \\le j \\le p}}$, où $a_{i,j} \\in \\mathbb{R}$ désigne le coefficient de la $i$-ème ligne et de la $j$-ème colonne. On note $\\mathcal{M}_{n,p}(\\mathbb{R})$ cet ensemble, et $\\mathcal{M}_n(\\mathbb{R})$ l’ensemble des **matrices carrées** d’ordre $n$ ($n = p$).\n\n- **Matrice ligne** ($1 \\times p$), **matrice colonne** ($n \\times 1$), **matrice nulle** $O_{n,p}$ (tous coefficients nuls).\n- **Matrice identité d’ordre $n$**, notée $I_n$ : matrice carrée ayant des $1$ sur la diagonale principale ($i = j$) et des $0$ ailleurs.\n- **Matrice diagonale** : matrice carrée dont tous les coefficients hors diagonale sont nuls ($a_{i,j} = 0$ pour $i \\neq j$).\n- **Transposée** $A^T$ (ou ${}^t A$) d’une matrice $n \\times p$ : matrice $p \\times n$ obtenue en échangeant lignes et colonnes ($(A^T)_{i,j} = a_{j,i}$).'
            },
            {
              type: 'definition',
              title: 'Définition — Somme, produit par un scalaire et produit matriciel',
              content: '- **Addition et multiplication par un réel $\\lambda \\in \\mathbb{R}$** : pour $A, B \\in \\mathcal{M}_{n,p}(\\mathbb{R})$ de **même taille**, $(A + B)_{i,j} = a_{i,j} + b_{i,j}$ et $(\\lambda A)_{i,j} = \\lambda a_{i,j}$.\n- **Produit matriciel** : si $A \\in \\mathcal{M}_{n,p}(\\mathbb{R})$ et $B \\in \\mathcal{M}_{p,q}(\\mathbb{R})$ (le nombre de **colonnes de $A$** doit égaler le nombre de **lignes de $B$**!), le produit $C = AB$ est la matrice de taille $n \\times q$ définie par :\n\n$$\\forall (i, j) \\in \\{1, \\dots, n\\} \\times \\{1, \\dots, q\\}, \\qquad c_{i,j} = \\sum_{k=1}^{p} a_{i,k} b_{k,j}.$$\n\nVisuellement, $c_{i,j}$ est le « produit scalaire » de la $i$-ème **ligne** de $A$ par la $j$-ème **colonne** de $B$.'
            },
            {
              type: 'property',
              title: 'Propriétés du produit matriciel et ruptures algébriques fondamentales',
              content: 'Sous réserve de compatibilité des dimensions :\n\n- **Associativité** : $(AB)C = A(BC)$.\n- **Distributivité** à gauche et à droite : $A(B + C) = AB + AC$ et $(A + B)C = AC + BC$.\n- **Élément neutre** : pour tout $A \\in \\mathcal{M}_{n,p}(\\mathbb{R})$, $I_n A = A = A I_p$.\n- **Transposée d’un produit** : $(AB)^T = B^T A^T$ (l’ordre s’inverse!).'
            },
            {
              type: 'warning',
              title: 'Trois pièges mortels du calcul matriciel (non-commutativité et diviseurs de zéro!)',
              content: 'Contrairement aux nombres réels ou complexes, pour $n \\ge 2$ :\n\n1. **Non-commutativité** : en général, $AB \\neq BA$! Considérons :\n\n$$A = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix} \\quad \\text{et} \\quad B = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix}.$$\n\nAlors $AB = \\begin{pmatrix} 0 & 1 \\\\ 0 & 0 \\end{pmatrix} = B \\neq O_2$, tandis que $BA = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix} = O_2$!\n2. **Existence de diviseurs de zéro** : l’exemple ci-dessus prouve aussi que l’on peut avoir $BA = O_2$ avec $B \\neq O_2$ et $A \\neq O_2$! La « règle du produit nul » est **FAUSSE** pour les matrices!\n3. **Identités remarquables fausses sans commutativité** : en général $(A + B)^2 = A^2 + AB + BA + B^2 \\neq A^2 + 2AB + B^2$, et $AB = AC$ n’implique PAS $B = C$ (sauf si $A$ est inversible!).'
            }
          ]
        },
        {
          id: 'exp-7-sec-2',
          title: 'II. Inversibilité, déterminant $2 \\times 2$ et systèmes linéaires',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Matrice carrée inversible',
              content: 'Une matrice carrée $A \\in \\mathcal{M}_n(\\mathbb{R})$ est dite **inversible** s’il existe une matrice $B \\in \\mathcal{M}_n(\\mathbb{R})$ telle que :\n\n$$AB = BA = I_n.$$\n\nDans ce cas, la matrice $B$ est **unique**, appelée **inverse** de $A$ et notée $A^{-1}$.'
            },
            {
              type: 'property',
              title: 'Propriétés de l’inverse (unicité et inverse d’un produit)',
              content: '1. **Unicité** : si $B$ et $C$ vérifient $AB = BA = I_n$ et $AC = CA = I_n$, alors $B = B I_n = B(AC) = (BA)C = I_n C = C$.\n2. **Inverse de l’inverse** : si $A$ est inversible, $A^{-1}$ l’est aussi et $(A^{-1})^{-1} = A$.\n3. **Inverse d’un produit** : si $A$ et $B$ sont inversibles de même ordre $n$, alors $AB$ est inversible et :\n\n$$(AB)^{-1} = B^{-1} A^{-1}$$\n\n(vérification : $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = A I_n A^{-1} = I_n$, et de même à gauche — attention à l’**inversion de l’ordre**, dite règle des chaussettes et des chaussures!).'
            },
            {
              type: 'theorem',
              title: 'Théorème — Critère d’inversibilité et formule d’inversion d’une matrice $2 \\times 2$',
              badge: 'Exigible',
              content: 'Soit $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\in \\mathcal{M}_2(\\mathbb{R})$. On appelle **déterminant** de $A$ le réel $\\det(A) = ad - bc$.\n\nLa matrice $A$ est inversible **si et seulement si $\\det(A) \\neq 0$**, et dans ce cas son inverse est donnée par :\n\n$$A^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}.$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Inversibilité en dimension 2',
              exigible: true,
              content: 'Posons $\\tilde{A} = \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$ (matrice obtenue en échangeant les termes diagonaux et en changeant le signe des autres). Un calcul direct donne :\n\n$$A \\tilde{A} = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix} = \\begin{pmatrix} ad - bc & -ab + ba \\\\ cd - dc & -cb + da \\end{pmatrix} = (ad - bc) I_2,$$\n\net de même $\\tilde{A} A = (ad - bc) I_2$.\n\n- **($\\Leftarrow$) Si $\\det(A) = ad - bc \\neq 0$** : en divisant par $ad - bc$, on obtient $A \\left(\\frac{1}{ad - bc}\\tilde{A}\\right) = \\left(\\frac{1}{ad - bc}\\tilde{A}\\right) A = I_2$, donc $A$ est inversible d’inverse $A^{-1} = \\frac{1}{ad - bc}\\tilde{A}$.\n- **($\\Rightarrow$) Si $A$ est inversible** : montrons par l’absurde que $ad - bc \\neq 0$. Supposons $ad - bc = 0$ ; alors $A \\tilde{A} = O_2$. En multipliant à gauche par $A^{-1}$, il vient $\\tilde{A} = A^{-1} A \\tilde{A} = A^{-1} O_2 = O_2$, d’où $a = b = c = d = 0$, soit $A = O_2$. Or $O_2$ n’est pas inversible (pour tout $B$, $O_2 B = O_2 \\neq I_2$) : contradiction! Donc $ad - bc \\neq 0$.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Résolution matricielle d’un système linéaire carré',
              badge: 'Exigible',
              content: 'Un système linéaire de $n$ équations à $n$ inconnues s’écrit sous forme matricielle $A X = B$, où $A \\in \\mathcal{M}_n(\\mathbb{R})$ est la matrice des coefficients, $X \\in \\mathcal{M}_{n,1}(\\mathbb{R})$ la colonne des inconnues et $B \\in \\mathcal{M}_{n,1}(\\mathbb{R})$ le second membre.\n\nSi la matrice $A$ est **inversible**, alors le système $AX = B$ admet une **unique solution**, donnée par :\n\n$$X = A^{-1} B.$$'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Résolution d’un système $2 \\times 2$ par inversion matricielle',
              statement: 'Résoudre le système $(S) : \\begin{cases} 3x + 2y = 7 \\\\ 5x + 4y = 13 \\end{cases}$ à l’aide de matrices.',
              solution: 'Le système s’écrit $AX = B$ avec $A = \\begin{pmatrix} 3 & 2 \\\\ 5 & 4 \\end{pmatrix}$, $X = \\begin{pmatrix} x \\\\ y \\end{pmatrix}$ et $B = \\begin{pmatrix} 7 \\\\ 13 \\end{pmatrix}$.\nOn calcule $\\det(A) = 3 \\times 4 - 2 \\times 5 = 12 - 10 = 2 \\neq 0$, donc $A$ est inversible et :\n\n$$A^{-1} = \\frac{1}{2} \\begin{pmatrix} 4 & -2 \\\\ -5 & 3 \\end{pmatrix}.$$\n\nL’unique solution est donc :\n\n$$X = A^{-1}B = \\frac{1}{2} \\begin{pmatrix} 4 & -2 \\\\ -5 & 3 \\end{pmatrix} \\begin{pmatrix} 7 \\\\ 13 \\end{pmatrix} = \\frac{1}{2} \\begin{pmatrix} 28 - 26 \\\\ -35 + 39 \\end{pmatrix} = \\frac{1}{2} \\begin{pmatrix} 2 \\\\ 4 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}.$$\n\nAinsi $(x, y) = (1, 2)$ (vérification immédiate : $3(1) + 2(2) = 7$ et $5(1) + 4(2) = 13$).'
            }
          ]
        },
        {
          id: 'exp-7-sec-3',
          title: 'III. Puissances $A^n$ et suites récurrentes matricielles',
          blocks: [
            {
              type: 'prose',
              content: 'Pour une matrice carrée $A \\in \\mathcal{M}_n(\\mathbb{R})$, on définit $A^0 = I_n$ et pour tout $k \\in \\mathbb{N}$, $A^{k+1} = A^k A = A A^k$. Calculer explicitement $A^n$ en fonction de $n$ est un grand classique du Baccalauréat et des concours : voici les **trois méthodes royales**.'
            },
            {
              type: 'theorem',
              title: 'Théorèmes — Trois outils pour calculer $A^n$',
              badge: 'Exigible',
              content: '1. **Puissance d’une matrice diagonale** : si $D = \\operatorname{diag}(\\lambda_1, \\dots, \\lambda_p)$, alors pour tout $n \\in \\mathbb{N}$, $D^n = \\operatorname{diag}(\\lambda_1^n, \\dots, \\lambda_p^n)$.\n2. **Binôme de Newton matriciel** : si deux matrices carrées $A$ et $B$ **commutent ($AB = BA$)**, alors pour tout $n \\in \\mathbb{N}$ :\n\n$$(A + B)^n = \\sum_{k=0}^{n} \\binom{n}{k} A^k B^{n-k}.$$\n\nEn particulier, comme $I_p$ commute avec toute matrice $N$, si $A = \\lambda I_p + N$ avec $N^2 = O_p$ ($N$ nilpotente d’indice 2), alors la somme s’arrête dès $k = 1$ :\n\n$$A^n = \\lambda^n I_p + n \\lambda^{n-1} N \\qquad (\\forall n \\ge 1).$$\n\n3. **Diagonalisation guidée ($A = P D P^{-1}$)** : s’il existe une matrice inversible $P$ et une matrice diagonale $D$ telles que $A = P D P^{-1}$, alors pour tout $n \\in \\mathbb{N}$ :\n\n$$A^n = P D^n P^{-1}.$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Formule $A^n = P D^n P^{-1}$ par récurrence',
              exigible: true,
              content: 'Montrons par récurrence sur $n \\in \\mathbb{N}$ la propriété $\\mathcal{P}(n) : A^n = P D^n P^{-1}$.\n- **Initialisation ($n = 0$)** : $A^0 = I_p$ et $P D^0 P^{-1} = P I_p P^{-1} = P P^{-1} = I_p$, donc $\\mathcal{P}(0)$ est vraie.\n- **Hérédité** : supposons $A^n = P D^n P^{-1}$ pour un entier $n \\in \\mathbb{N}$ fixé. Par associativité du produit matriciel :\n\n$$A^{n+1} = A^n A = (P D^n P^{-1})(P D P^{-1}) = P D^n (P^{-1} P) D P^{-1} = P D^n I_p D P^{-1} = P D^{n+1} P^{-1}.$$\n\nDonc $\\mathcal{P}(n+1)$ est vraie.\n- **Conclusion** : par le principe de récurrence, $A^n = P D^n P^{-1}$ pour tout $n \\in \\mathbb{N}$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Puissance par binôme et par diagonalisation guidée',
              statement: '1. Soit $M = \\begin{pmatrix} 2 & 3 \\\\ 0 & 2 \\end{pmatrix}$. Calculer $M^n$ pour tout $n \\in \\mathbb{N}$.\n2. Soient $A = \\begin{pmatrix} 4 & -2 \\\\ 1 & 1 \\end{pmatrix}$, $P = \\begin{pmatrix} 2 & 1 \\\\ 1 & 1 \\end{pmatrix}$ et $D = \\begin{pmatrix} 3 & 0 \\\\ 0 & 2 \\end{pmatrix}$. Vérifier que $AP = PD$, inverser $P$, puis déterminer $A^n$ pour tout $n \\in \\mathbb{N}$.',
              solution: '1. Décomposons $M = 2I_2 + N$ avec $N = \\begin{pmatrix} 0 & 3 \\\\ 0 & 0 \\end{pmatrix}$. On vérifie immédiatement que $N^2 = O_2$, d’où $N^k = O_2$ pour tout $k \\ge 2$. De plus, $2I_2$ et $N$ **commutent** : $(2I_2)N = 2N = N(2I_2)$. Par la formule du binôme de Newton matriciel, pour tout $n \\ge 1$ :\n\n$$M^n = \\sum_{k=0}^{n} \\binom{n}{k} (2I_2)^{n-k} N^k = 2^n I_2 + n 2^{n-1} N = \\begin{pmatrix} 2^n & 3n\\,2^{n-1} \\\\ 0 & 2^n \\end{pmatrix}$$\n\n(et cette formule reste valable pour $n = 0$ puisqu’elle donne $I_2$).\n\n2. Calculons $AP$ et $PD$ :\n\n$$AP = \\begin{pmatrix} 4 & -2 \\\\ 1 & 1 \\end{pmatrix} \\begin{pmatrix} 2 & 1 \\\\ 1 & 1 \\end{pmatrix} = \\begin{pmatrix} 6 & 2 \\\\ 3 & 2 \\end{pmatrix}, \\qquad PD = \\begin{pmatrix} 2 & 1 \\\\ 1 & 1 \\end{pmatrix} \\begin{pmatrix} 3 & 0 \\\\ 0 & 2 \\end{pmatrix} = \\begin{pmatrix} 6 & 2 \\\\ 3 & 2 \\end{pmatrix}.$$\n\nDonc $AP = PD$. Par ailleurs $\\det(P) = 2 \\times 1 - 1 \\times 1 = 1 \\neq 0$, donc $P$ est inversible d’inverse $P^{-1} = \\begin{pmatrix} 1 & -1 \\\\ -1 & 2 \\end{pmatrix}$. En multipliant $AP = PD$ à droite par $P^{-1}$, il vient $A = P D P^{-1}$, d’où pour tout $n \\in \\mathbb{N}$ :\n\n$$\\begin{aligned} A^n &= P D^n P^{-1} = \\begin{pmatrix} 2 & 1 \\\\ 1 & 1 \\end{pmatrix} \\begin{pmatrix} 3^n & 0 \\\\ 0 & 2^n \\end{pmatrix} \\begin{pmatrix} 1 & -1 \\\\ -1 & 2 \\end{pmatrix} \\\\ &= \\begin{pmatrix} 2 \\cdot 3^n & 2^n \\\\ 3^n & 2^n \\end{pmatrix} \\begin{pmatrix} 1 & -1 \\\\ -1 & 2 \\end{pmatrix} = \\begin{pmatrix} 2 \\cdot 3^n - 2^n & -2 \\cdot 3^n + 2^{n+1} \\\\ 3^n - 2^n & -3^n + 2^{n+1} \\end{pmatrix}. \\end{aligned}$$\n\n*Garde-fou* : pour $n = 0$, on retrouve $I_2$ ; pour $n = 1$, on retrouve $\\begin{pmatrix} 4 & -2 \\\\ 1 & 1 \\end{pmatrix} = A$!'
            },
            {
              type: 'method',
              title: 'Méthode — Étude d’une suite matricielle $U_{n+1} = A U_n + B$',
              steps: [
                'Chercher un **état constant (point fixe)** $C$ vérifiant $C = AC + B$, c’est-à-dire $(I_p - A)C = B$. Si $I_p - A$ est inversible, $C = (I_p - A)^{-1}B$.',
                'Poser la suite auxiliaire $V_n = U_n - C$. Alors $V_{n+1} = U_{n+1} - C = (AU_n + B) - (AC + B) = A(U_n - C) = A V_n$.',
                'En déduire par récurrence que $V_n = A^n V_0$, puis conclure : $U_n = A^n (U_0 - C) + C$.'
              ],
              content: 'C’est l’exact analogue matriciel de la méthode des suites arithmético-géométriques de Première/Terminale Spécialité!'
            }
          ]
        }
      ],
      summary: [
        'Le produit $AB$ existe si le nombre de colonnes de $A$ égale le nombre de lignes de $B$ : $(AB)_{i,j} = \\sum_{k=1}^p a_{i,k} b_{k,j}$.',
        'Le produit matriciel est associatif et distributif, mais **non commutatif** ($AB \\neq BA$) et possède des **diviseurs de zéro** ($AB = 0$ avec $A, B \\neq 0$).',
        'Pour $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, $A$ est inversible $\\iff \\det(A) = ad - bc \\neq 0$, et $A^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$.',
        'Inverse d’un produit : $(AB)^{-1} = B^{-1}A^{-1}$ ; système linéaire $AX = B$ avec $A$ inversible $\\iff X = A^{-1}B$.',
        'Pour calculer $A^n$ : vérifier la commutativité avant le binôme de Newton ; si $A = PDP^{-1}$, alors $A^n = PD^nP^{-1}$.'
      ]
    },

    /* =====================================================================
       EXP-8 : THÉORIE DES GRAPHES
       ===================================================================== */
    {
      id: 'exp-8',
      level: 'tle-exp',
      number: 8,
      title: 'Théorie des graphes',
      subtitle: 'Graphes orientés et non orientés, degrés, lemme des poignées de main, connexité et matrice d’adjacence $A^k$',
      duration: '3h30 d’étude',
      prerequisites: [
        'Produit matriciel et puissances de matrices (Chapitre 7)',
        'Raisonnement par récurrence et dénombrement élémentaire'
      ],
      objectives: [
        'Maîtriser le vocabulaire précis des graphes non orientés et orientés (ordre, degré, complet, chaîne, cycle, connexité)',
        'Démontrer et appliquer le lemme des poignées de main',
        'Construire la matrice d’adjacence $A$ associée à un graphe',
        'Démontrer par récurrence et exploiter le théorème donnant le nombre de chemins de longueur $k$ via $(A^k)_{i,j}$'
      ],
      agregIntro: 'Née en 1736 lorsque Leonhard Euler résolut le célèbre problème des sept ponts de Königsberg, la théorie des graphes modélise aujourd’hui tous les réseaux complexes : Internet, réseaux sociaux, GPS, biologie moléculaire, circuits intégrés. Le pont spectaculaire entre la combinatoire des graphes et l’algèbre linéaire — lire le nombre de chemins de longueur $k$ dans les puissances de la matrice d’adjacence $A^k$ — constitue l’un des joyaux du programme de Maths Expertes.',
      sections: [
        {
          id: 'exp-8-sec-1',
          title: 'I. Graphes non orientés et orientés, degrés et lemme des poignées de main',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Vocabulaire fondamental des graphes',
              content: 'Un **graphe** $G = (S, A)$ est défini par un ensemble fini non vide $S$ de **sommets** et un ensemble $A$ de liaisons entre ces sommets :\n\n- Dans un **graphe non orienté**, les liaisons sont des **arêtes** (paires $\\{u, v\\}$ de sommets) ; deux sommets reliés par une arête sont dits **adjacents**.\n- Dans un **graphe orienté**, les liaisons sont des **arcs** (couples ordonnés $(u, v)$ allant de $u$ vers $v$, représentés par des flèches).\n- Une **boucle** est une arête (ou un arc) reliant un sommet à lui-même. Un graphe non orienté sans boucle et avec au plus une arête entre deux sommets distincts est dit **simple**.\n- L’**ordre** du graphe est son nombre de sommets $n = |S|$.\n- Le **degré** $d(s)$ d’un sommet $s$ dans un graphe non orienté est le nombre d’arêtes incidentes à $s$ (une boucle comptant pour **2**). Dans un graphe orienté, on distingue le **degré sortant** $d^+(s)$ et le **degré entrant** $d^-(s)$.\n- Un graphe simple d’ordre $n$ est dit **complet**, noté $K_n$, si deux sommets distincts quelconques sont toujours adjacents : chaque sommet est de degré $n - 1$, et $K_n$ possède exactement $\\binom{n}{2} = \\frac{n(n - 1)}{2}$ arêtes.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Lemme des poignées de main (Euler)',
              badge: 'Exigible',
              content: 'Dans tout graphe non orienté $G = (S, A)$, la somme des degrés de tous les sommets est égale au **double du nombre d’arêtes** :\n\n$$\\sum_{s \\in S} d(s) = 2\\,|A|.$$\n\n**Corollaire** : dans tout graphe non orienté, le nombre de sommets de **degré impair** est nécessairement **pair** (et dans un graphe orienté, $\\sum_{s \\in S} d^+(s) = \\sum_{s \\in S} d^-(s) = |A|$).'
            },
            {
              type: 'proof',
              title: 'Démonstration — Lemme des poignées de main par double comptage',
              exigible: true,
              content: 'Comptons de deux façons le nombre total d’extrémités d’arêtes du graphe :\n- **En comptant par sommet** : chaque sommet $s \\in S$ porte exactement $d(s)$ extrémités d’arêtes (y compris $2$ pour chaque boucle en $s$). Le total vaut donc $\\sum_{s \\in S} d(s)$.\n- **En comptant par arête** : chaque arête $a \\in A$ possède exactement $2$ extrémités (distinctes ou confondues dans le cas d’une boucle). Le total vaut donc $2\\,|A|$.\nL’égalité des deux dénombrements donne immédiatement $\\sum_{s \\in S} d(s) = 2\\,|A|$.\n\n**Preuve du corollaire** : séparons les sommets selon la parité de leur degré en $S_{\\text{pair}}$ et $S_{\\text{impair}}$. Alors :\n\n$$\\sum_{s \\in S_{\\text{impair}}} d(s) = 2\\,|A| - \\sum_{s \\in S_{\\text{pair}}} d(s)$$\n\nest un entier pair. Or la somme de $k$ entiers impairs a la même parité que $k$ (car chaque terme est congru à $1 \\pmod 2$, donc la somme est congrue à $k \\pmod 2$). Ainsi $k = |S_{\\text{impair}}|$ est pair!'
            },
            {
              type: 'definition',
              title: 'Définition — Chaîne, chemin, cycle, circuit et connexité',
              content: '- Dans un graphe non orienté, une **chaîne** de longueur $k \\ge 1$ reliant $u$ à $v$ est une suite de $k$ arêtes consécutives (ou de $k + 1$ sommets $s_0 - s_1 - \\cdots - s_k$ avec $s_0 = u$, $s_k = v$ et $\\{s_i, s_{i+1}\\} \\in A$). Si $s_0 = s_k$, la chaîne est **fermée** ; un **cycle** est une chaîne fermée dont toutes les arêtes sont distinctes (et souvent sans sommet intermédiaire répété).\n- Dans un graphe orienté, on parle respectivement de **chemin** (en suivant le sens des flèches) et de **circuit**.\n- Un graphe non orienté est dit **connexe** si, pour toute paire de sommets distincts $(u, v)$, il existe au moins une chaîne reliant $u$ à $v$.\n- La **distance** entre deux sommets $u$ et $v$ est la plus petite longueur d’une chaîne reliant $u$ à $v$ ; le **diamètre** d’un graphe connexe est la plus grande distance entre deux de ses sommets.'
            },
            {
              type: 'svg',
              title: 'Exemple de graphe simple connexe d’ordre 4',
              caption: 'Graphe non orienté $G$ à 4 sommets ($S_1, S_2, S_3, S_4$) et 5 arêtes : degrés $(2, 3, 3, 2)$, somme $= 10 = 2 \\times 5$.',
              svg: '<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="420" height="220" rx="10" fill="#ffffff" stroke="#e2e8f0"/><line x1="80" y1="110" x2="210" y2="48" stroke="#334155" stroke-width="2.4"/><line x1="80" y1="110" x2="210" y2="172" stroke="#334155" stroke-width="2.4"/><line x1="210" y1="48" x2="210" y2="172" stroke="#b45309" stroke-width="2.4"/><line x1="210" y1="48" x2="340" y2="110" stroke="#334155" stroke-width="2.4"/><line x1="210" y1="172" x2="340" y2="110" stroke="#334155" stroke-width="2.4"/><circle cx="80" cy="110" r="20" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.5"/><text x="80" y="115" text-anchor="middle" font-family="serif" font-size="15" font-weight="bold" fill="#1e3a8a">S₁</text><text x="80" y="148" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#64748b">d = 2</text><circle cx="210" cy="48" r="20" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/><text x="210" y="53" text-anchor="middle" font-family="serif" font-size="15" font-weight="bold" fill="#b45309">S₂</text><text x="210" y="21" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#64748b">d = 3</text><circle cx="210" cy="172" r="20" fill="#fef3c7" stroke="#b45309" stroke-width="2.5"/><text x="210" y="177" text-anchor="middle" font-family="serif" font-size="15" font-weight="bold" fill="#b45309">S₃</text><text x="210" y="207" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#64748b">d = 3</text><circle cx="340" cy="110" r="20" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.5"/><text x="340" y="115" text-anchor="middle" font-family="serif" font-size="15" font-weight="bold" fill="#1e3a8a">S₄</text><text x="340" y="148" text-anchor="middle" font-family="sans-serif" font-size="11" fill="#64748b">d = 2</text></svg>'
            }
          ]
        },
        {
          id: 'exp-8-sec-2',
          title: 'II. Matrice d’adjacence et dénombrement des chemins par $A^k$',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Matrice d’adjacence d’un graphe',
              content: 'Soit $G$ un graphe d’ordre $n$ dont les sommets sont numérotés $S_1, S_2, \\dots, S_n$. La **matrice d’adjacence** de $G$ (dans cet ordre des sommets) est la matrice carrée $A = (a_{i,j}) \\in \\mathcal{M}_n(\\mathbb{N})$ où $a_{i,j}$ est le nombre d’arêtes (ou d’arcs) allant du sommet $S_i$ vers le sommet $S_j$.\n\n- Pour un graphe **simple non orienté**, $a_{i,j} \\in \\{0, 1\\}$, la diagonale est nulle ($a_{i,i} = 0$), la matrice est **symétrique** ($A^T = A$), et la somme des coefficients de la ligne $i$ vaut le degré $d(S_i)$.\n- Pour un graphe **orienté** simple, $a_{i,j} = 1$ s’il existe un arc $S_i \\to S_j$ et $0$ sinon : la matrice n’est plus symétrique en général ; la somme de la ligne $i$ vaut $d^+(S_i)$ et la somme de la colonne $j$ vaut $d^-(S_j)$.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Nombre de chemins de longueur $k$ et puissances $A^k$',
              badge: 'Exigible',
              content: 'Soit $G$ un graphe (orienté ou non orienté) de sommets $S_1, \\dots, S_n$ et de matrice d’adjacence $A$.\n\nPour tout entier naturel non nul $k \\in \\mathbb{N}^*$ et tous indices $i, j \\in \\{1, \\dots, n\\}$, le coefficient $(A^k)_{i,j}$ de la $i$-ème ligne et $j$-ème colonne de la matrice $A^k$ est égal au **nombre de chemins (ou chaînes) de longueur $k$ allant du sommet $S_i$ au sommet $S_j$**.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Théorème de comptage par $A^k$ (par récurrence sur $k$)',
              exigible: true,
              content: 'Pour tout entier $k \\ge 1$, notons $\\mathcal{P}(k)$ la propriété : « pour tous $i, j \\in \\{1, \\dots, n\\}$, $(A^k)_{i,j}$ est égal au nombre de chemins de longueur $k$ de $S_i$ à $S_j$ ».\n\n- **Initialisation ($k = 1$)** : $A^1 = A$, et par définition même de la matrice d’adjacence, $a_{i,j}$ est le nombre d’arcs (chemins de longueur $1$) allant de $S_i$ à $S_j$. Ainsi $\\mathcal{P}(1)$ est vraie.\n- **Hérédité** : soit $k \\ge 1$ fixé tel que $\\mathcal{P}(k)$ soit vraie. Fixons deux sommets $S_i$ et $S_j$.\n  Tout chemin de longueur $k + 1$ allant de $S_i$ à $S_j$ se décompose de manière **unique** en :\n  1. un chemin de longueur $k$ allant de $S_i$ à un sommet intermédiaire $S_m$ ($m \\in \\{1, \\dots, n\\}$, l’avant-dernier sommet du chemin) ;\n  2. suivi d’un arc (chemin de longueur $1$) allant de $S_m$ à $S_j$.\n\n  Par hypothèse de récurrence, pour chaque $m \\in \\{1, \\dots, n\\}$ fixé, il existe $(A^k)_{i,m}$ chemins de longueur $k$ de $S_i$ à $S_m$, et $a_{m,j}$ arcs de $S_m$ à $S_j$. Par principe multiplicatif, il y a donc $(A^k)_{i,m} \\cdot a_{m,j}$ chemins de longueur $k + 1$ de $S_i$ à $S_j$ passant en avant-dernière position par $S_m$.\n  En sommant sur toutes les possibilités disjointes $m \\in \\{1, \\dots, n\\}$, le nombre total de chemins de longueur $k + 1$ de $S_i$ à $S_j$ vaut :\n\n$$\\sum_{m=1}^{n} (A^k)_{i,m} a_{m,j} = (A^k A)_{i,j} = (A^{k+1})_{i,j},$$\n\nd’après la définition du produit matriciel! Cela établit $\\mathcal{P}(k + 1)$.\n- **Conclusion** : par le principe de récurrence, la propriété est vraie pour tout $k \\in \\mathbb{N}^*$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Calcul de $A^2$ et $A^3$ sur le graphe de la figure',
              statement: 'Pour le graphe non orienté $G$ représenté ci-dessus (sommets $S_1, S_2, S_3, S_4$), écrire sa matrice d’adjacence $A$, calculer $A^2$ et $A^3$, puis interpréter $(A^2)_{1,4}$ et $(A^3)_{1,1}$.',
              solution: 'Dans l’ordre $(S_1, S_2, S_3, S_4)$, la matrice d’adjacence (symétrique) de $G$ est :\n\n$$A = \\begin{pmatrix} 0 & 1 & 1 & 0 \\\\ 1 & 0 & 1 & 1 \\\\ 1 & 1 & 0 & 1 \\\\ 0 & 1 & 1 & 0 \\end{pmatrix}.$$\n\nCalculons $A^2 = A \\times A$ puis $A^3 = A^2 \\times A$ :\n\n$$A^2 = \\begin{pmatrix} 2 & 1 & 1 & 2 \\\\ 1 & 3 & 2 & 1 \\\\ 1 & 2 & 3 & 1 \\\\ 2 & 1 & 1 & 2 \\end{pmatrix}, \\qquad A^3 = \\begin{pmatrix} 2 & 5 & 5 & 2 \\\\ 5 & 4 & 5 & 5 \\\\ 5 & 5 & 4 & 5 \\\\ 2 & 5 & 5 & 2 \\end{pmatrix}.$$\n\n**Interprétations** :\n- Sur la diagonale de $A^2$, on lit $(2, 3, 3, 2)$, c’est-à-dire exactement les degrés des sommets (chaque arête incidente donne un aller-retour de longueur $2$!).\n- $(A^2)_{1,4} = 2$ : il existe exactement **2 chaînes de longueur 2** reliant $S_1$ à $S_4$, à savoir $S_1 - S_2 - S_4$ et $S_1 - S_3 - S_4$ (et puisque $a_{1,4} = 0$, la distance entre $S_1$ et $S_4$ est $2$).\n- $(A^3)_{1,1} = 2$ : il existe **2 chaînes fermées de longueur 3** partant de $S_1$ et revenant en $S_1$, correspondant aux deux sens de parcours du triangle $(S_1, S_2, S_3)$ : $S_1 - S_2 - S_3 - S_1$ et $S_1 - S_3 - S_2 - S_1$.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — Chaînes eulériennes (Euler, 1736) et comptage des triangles',
              content: '1. **Théorème d’Euler** : un graphe connexe admet une **chaîne eulérienne** (passant une et une seule fois par chaque arête) si et seulement si le nombre de ses sommets de degré impair vaut **$0$ ou $2$** (un cycle eulérien s’il vaut $0$). Sur notre graphe $G$ ci-dessus, seuls $S_2$ et $S_3$ sont de degré impair ($3$) : il existe donc une chaîne eulérienne reliant $S_2$ à $S_3$ (par ex. $S_2 - S_1 - S_3 - S_4 - S_2 - S_3$!).\n2. **Nombre de triangles** : dans un graphe simple non orienté, la somme des coefficients diagonaux de $A^3$ (la **trace** $\\operatorname{Tr}(A^3)$) vaut $6$ fois le nombre de triangles du graphe (chaque triangle a 3 sommets de départ et 2 sens de parcours)! Ici $\\operatorname{Tr}(A^3) = 2 + 4 + 4 + 2 = 12$, donc $G$ contient exactement $\\frac{12}{6} = 2$ triangles : $(S_1, S_2, S_3)$ et $(S_2, S_3, S_4)$.'
            }
          ]
        }
      ],
      summary: [
        'Lemme des poignées de main : $\\sum_{s \\in S} d(s) = 2\\,|A|$ ; le nombre de sommets de degré impair est toujours pair.',
        'Graphe complet $K_n$ : tous les sommets sont de degré $n - 1$, et il possède $\\frac{n(n - 1)}{2}$ arêtes.',
        'La matrice d’adjacence $A$ d’un graphe non orienté est symétrique ; pour un graphe orienté, la ligne $i$ donne les arcs sortant de $S_i$ et la colonne $j$ ceux entrant dans $S_j$.',
        'Théorème fondamental : $(A^k)_{i,j}$ est le nombre de chemins (ou chaînes) de longueur $k$ reliant $S_i$ à $S_j$ (démontré par récurrence sur $k$).'
      ]
    },

    /* =====================================================================
       EXP-9 : CHAÎNES DE MARKOV
       ===================================================================== */
    {
      id: 'exp-9',
      level: 'tle-exp',
      number: 9,
      title: 'Chaînes de Markov',
      subtitle: 'Graphes pondérés probabilistes, matrice de transition $P$, évolution $\\pi_n = \\pi_0 P^n$, distribution invariante et convergence',
      duration: '4h d’étude',
      prerequisites: [
        'Probabilités conditionnelles et formule des probabilités totales (1re Spécialité)',
        'Calcul matriciel, systèmes linéaires et puissances de matrices (Chapitre 7)',
        'Graphes orientés (Chapitre 8) et suites arithmético-géométriques'
      ],
      objectives: [
        'Modéliser une évolution aléatoire sans mémoire par un graphe probabiliste à 2 ou 3 états et sa matrice de transition $P$',
        'Calculer la distribution à l’étape $n$ via $\\pi_n = \\pi_0 P^n$ et interpréter les coefficients de $P^n$',
        'Déterminer explicitement la distribution invariante $\\pi$ solution de $\\pi P = \\pi$ (à 2 et 3 états)',
        'Analyser la convergence asymptotique d’une chaîne de Markov et repérer les cas pathologiques (états absorbants, périodicité)'
      ],
      agregIntro: 'Découvertes en 1906 par le mathématicien russe Andreï Markov, les chaînes de Markov sont l’un des modèles stochastiques les plus puissants du monde moderne : météorologie, génétique, finance quantitative, algorithme PageRank de Google, et même modèles de langage. Ce dernier chapitre couronne l’année de Maths Expertes en fusionnant probabilités, graphes, matrices et convergence asymptotique.',
      sections: [
        {
          id: 'exp-9-sec-1',
          title: 'I. Graphe probabiliste et matrice de transition $P$',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Chaîne de Markov et graphe pondéré probabiliste',
              content: 'On considère un système aléatoire évoluant à instants discrets $n \\in \\mathbb{N}$ dans un ensemble fini d’états $E = \\{1, 2, \\dots, N\\}$ (en pratique $N = 2$ ou $N = 3$), et l’on note $X_n$ l’état occupé à l’instant $n$.\n\nLa suite $(X_n)_{n \\in \\mathbb{N}}$ est une **chaîne de Markov homogène** si la probabilité de transition vers un état futur ne dépend que de l’état présent (et non du passé antérieur, ni de la date $n$) :\n\n$$\\forall (i, j) \\in E^2, \\quad \\forall n \\in \\mathbb{N}, \\qquad P(X_{n+1} = j \\mid X_n = i) = p_{i,j}.$$\n\n- On représente la chaîne par un **graphe orienté pondéré probabiliste** : chaque arc $(i \\to j)$ porte le poids $p_{i,j} \\in [0, 1]$ (on omet les arcs de poids $0$). La **somme des poids des arcs sortant de tout sommet $i$ vaut impérativement $1$** : $\\sum_{j=1}^{N} p_{i,j} = 1$.\n- La **matrice de transition** est la matrice carrée $P = (p_{i,j}) \\in \\mathcal{M}_N([0, 1])$ : c’est une **matrice stochastique** (coefficients dans $[0, 1]$ et **somme de chaque ligne égale à $1$**).'
            },
            {
              type: 'svg',
              title: 'Graphes probabilistes à 2 états (abonnés) et à 3 états (météo)',
              caption: 'À gauche : chaîne à 2 états ($A, B$). À droite : chaîne météo à 3 états ($S_1$ Soleil, $S_2$ Nuage, $S_3$ Pluie). La somme des poids sortant de chaque sommet vaut $1$.',
              svg: '<svg viewBox="0 0 560 230" xmlns="http://www.w3.org/2000/svg"><defs><marker id="arr-exp9-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1e3a8a"/></marker><marker id="arr-exp9-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"/></marker><marker id="arr-exp9-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/></marker></defs><rect x="0" y="0" width="560" height="230" rx="10" fill="#ffffff" stroke="#e2e8f0"/><line x1="255" y1="18" x2="255" y2="212" stroke="#e2e8f0" stroke-width="1.5" stroke-dasharray="4 4"/><text x="128" y="24" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155">Modèle à 2 états</text><path d="M 62 96 C 18 54, 18 176, 62 134" fill="none" stroke="#1e3a8a" stroke-width="1.8" marker-end="url(#arr-exp9-b)"/><text x="20" y="119" font-family="serif" font-size="12" font-weight="bold" fill="#1e3a8a">0,7</text><path d="M 193 96 C 237 54, 237 176, 193 134" fill="none" stroke="#b45309" stroke-width="1.8" marker-end="url(#arr-exp9-a)"/><text x="220" y="119" font-family="serif" font-size="12" font-weight="bold" fill="#b45309">0,8</text><path d="M 92 98 Q 128 68, 163 98" fill="none" stroke="#1e3a8a" stroke-width="2" marker-end="url(#arr-exp9-b)"/><text x="128" y="76" text-anchor="middle" font-family="serif" font-size="12" font-weight="bold" fill="#1e3a8a">0,3</text><path d="M 163 132 Q 128 162, 92 132" fill="none" stroke="#b45309" stroke-width="2" marker-end="url(#arr-exp9-a)"/><text x="128" y="164" text-anchor="middle" font-family="serif" font-size="12" font-weight="bold" fill="#b45309">0,2</text><circle cx="76" cy="115" r="21" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.4"/><text x="76" y="120" text-anchor="middle" font-family="serif" font-size="15" font-weight="bold" fill="#1e3a8a">A</text><circle cx="179" cy="115" r="21" fill="#fef3c7" stroke="#b45309" stroke-width="2.4"/><text x="179" y="120" text-anchor="middle" font-family="serif" font-size="15" font-weight="bold" fill="#b45309">B</text><text x="410" y="24" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="bold" fill="#334155">Modèle météo à 3 états</text><path d="M 396 47 C 378 16, 442 16, 424 47" fill="none" stroke="#b45309" stroke-width="1.6" marker-end="url(#arr-exp9-a)"/><text x="442" y="34" font-family="serif" font-size="11" font-weight="bold" fill="#b45309">0,6</text><path d="M 307 166 C 272 156, 286 218, 318 192" fill="none" stroke="#1e3a8a" stroke-width="1.6" marker-end="url(#arr-exp9-b)"/><text x="271" y="196" font-family="serif" font-size="11" font-weight="bold" fill="#1e3a8a">0,5</text><path d="M 502 192 C 534 218, 548 156, 513 166" fill="none" stroke="#0f766e" stroke-width="1.6" marker-end="url(#arr-exp9-g)"/><text x="530" y="196" font-family="serif" font-size="11" font-weight="bold" fill="#0f766e">0,4</text><path d="M 392 72 Q 350 105, 331 154" fill="none" stroke="#b45309" stroke-width="1.7" marker-end="url(#arr-exp9-a)"/><text x="342" y="106" font-family="serif" font-size="11" font-weight="bold" fill="#b45309">0,3</text><path d="M 341 157 Q 373 122, 400 79" fill="none" stroke="#1e3a8a" stroke-width="1.7" marker-end="url(#arr-exp9-b)"/><text x="380" y="128" font-family="serif" font-size="11" font-weight="bold" fill="#1e3a8a">0,2</text><path d="M 428 72 Q 470 105, 489 154" fill="none" stroke="#b45309" stroke-width="1.7" marker-end="url(#arr-exp9-a)"/><text x="476" y="106" font-family="serif" font-size="11" font-weight="bold" fill="#b45309">0,1</text><path d="M 479 157 Q 447 122, 420 79" fill="none" stroke="#0f766e" stroke-width="1.7" marker-end="url(#arr-exp9-g)"/><text x="430" y="128" font-family="serif" font-size="11" font-weight="bold" fill="#0f766e">0,2</text><path d="M 347 169 Q 410 153, 473 169" fill="none" stroke="#1e3a8a" stroke-width="1.7" marker-end="url(#arr-exp9-b)"/><text x="410" y="159" text-anchor="middle" font-family="serif" font-size="11" font-weight="bold" fill="#1e3a8a">0,3</text><path d="M 473 185 Q 410 201, 347 185" fill="none" stroke="#0f766e" stroke-width="1.7" marker-end="url(#arr-exp9-g)"/><text x="410" y="207" text-anchor="middle" font-family="serif" font-size="11" font-weight="bold" fill="#0f766e">0,4</text><circle cx="410" cy="64" r="19" fill="#fef3c7" stroke="#b45309" stroke-width="2.2"/><text x="410" y="69" text-anchor="middle" font-family="serif" font-size="14" font-weight="bold" fill="#b45309">S₁</text><circle cx="326" cy="176" r="19" fill="#eff6ff" stroke="#1e3a8a" stroke-width="2.2"/><text x="326" y="181" text-anchor="middle" font-family="serif" font-size="14" font-weight="bold" fill="#1e3a8a">S₂</text><circle cx="494" cy="176" r="19" fill="#f0fdfa" stroke="#0f766e" stroke-width="2.2"/><text x="494" y="181" text-anchor="middle" font-family="serif" font-size="14" font-weight="bold" fill="#0f766e">S₃</text></svg>'
            },
            {
              type: 'property',
              title: 'Propriété — Stabilité des matrices stochastiques par produit',
              content: 'Le produit $PQ$ de deux matrices stochastiques d’ordre $N$ est une matrice stochastique. En particulier, pour tout $n \\in \\mathbb{N}$, $P^n$ est une matrice stochastique, et son coefficient $(P^n)_{i,j}$ est exactement la probabilité de passer de l’état $i$ à l’état $j$ en **$n$ étapes** :\n\n$$(P^n)_{i,j} = P(X_n = j \\mid X_0 = i).$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Stabilité du caractère stochastique',
              exigible: true,
              content: 'Soient $P = (p_{i,k})$ et $Q = (q_{k,j})$ deux matrices stochastiques d’ordre $N$. Chaque coefficient de $PQ$ est positif ou nul comme somme de produits de réels positifs. Calculons la somme de la $i$-ème ligne de $PQ$ :\n\n$$\\sum_{j=1}^{N} (PQ)_{i,j} = \\sum_{j=1}^{N} \\sum_{k=1}^{N} p_{i,k} q_{k,j} = \\sum_{k=1}^{N} p_{i,k} \\underbrace{\\left(\\sum_{j=1}^{N} q_{k,j}\\right)}_{= 1} = \\sum_{k=1}^{N} p_{i,k} = 1.$$\n\nDonc $PQ$ est bien stochastique (et par récurrence, $P^n$ est stochastique pour tout $n \\in \\mathbb{N}$).'
            }
          ]
        },
        {
          id: 'exp-9-sec-2',
          title: 'II. Évolution de la distribution $\\pi_n = \\pi_0 P^n$',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Distribution de probabilité à l’instant $n$',
              content: 'La **distribution** (ou loi) de la chaîne de Markov à l’instant $n \\in \\mathbb{N}$ est la **matrice ligne** $\\pi_n \\in \\mathcal{M}_{1,N}([0, 1])$ définie par :\n\n$$\\pi_n = \\bigl(P(X_n = 1),\\; P(X_n = 2),\\; \\dots,\\; P(X_n = N)\\bigr),$$\n\ndont la somme des coordonnées vaut $1$. La distribution $\\pi_0$ est la **distribution initiale**.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Relation de récurrence et formule explicite $\\pi_n = \\pi_0 P^n$',
              badge: 'Exigible',
              content: 'Pour tout entier naturel $n \\in \\mathbb{N}$ :\n\n$$\\pi_{n+1} = \\pi_n P \\qquad \\text{et} \\qquad \\pi_n = \\pi_0 P^n.$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Formule des probabilités totales et récurrence',
              exigible: true,
              content: 'Pour tout $n \\in \\mathbb{N}$, les événements $(X_n = 1), \\dots, (X_n = N)$ forment une **partition de l’univers**. D’après la **formule des probabilités totales**, pour tout état $j \\in \\{1, \\dots, N\\}$ :\n\n$$\\begin{aligned} P(X_{n+1} = j) &= \\sum_{i=1}^{N} P(X_n = i) \\cdot P(X_{n+1} = j \\mid X_n = i) \\\\ &= \\sum_{i=1}^{N} (\\pi_n)_i \\, p_{i,j} = (\\pi_n P)_j. \\end{aligned}$$\n\nOn obtient ainsi l’égalité matricielle $\\pi_{n+1} = \\pi_n P$ (attention : $\\pi_n$ est une matrice **ligne** placée à **gauche** de $P$!).\nUne récurrence immédiate donne alors $\\pi_n = \\pi_0 P^n$ pour tout $n \\in \\mathbb{N}$ (pour $n = 0$, $\\pi_0 P^0 = \\pi_0 I_N = \\pi_0$ ; et si $\\pi_n = \\pi_0 P^n$, alors $\\pi_{n+1} = \\pi_n P = (\\pi_0 P^n) P = \\pi_0 P^{n+1}$).'
            },
            {
              type: 'warning',
              title: 'Piège classique et vigilance jury — Ligne à gauche, jamais à droite!',
              content: 'Dans la convention officielle française des chaînes de Markov, $p_{i,j}$ est la probabilité d’aller de l’état $i$ (ligne) vers l’état $j$ (colonne) : la somme des **lignes** vaut $1$, et la distribution $\\pi_n$ est une **matrice ligne** qui se multiplie **à gauche** : $\\pi_{n+1} = \\pi_n P$. Écrire $P \\pi_n$ est une erreur de dimension (et avec la transposée de $P$ les rôles lignes/colonnes s’inversent)!'
            }
          ]
        },
        {
          id: 'exp-9-sec-3',
          title: 'III. Distribution invariante $\\pi P = \\pi$ et convergence asymptotique',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Distribution invariante (état stable)',
              content: 'On appelle **distribution invariante** (ou **état stable**) d’une chaîne de Markov de matrice de transition $P$ toute distribution de probabilité $\\pi = (x_1, \\dots, x_N)$ (donc $x_i \\ge 0$ et $\\sum_{i=1}^N x_i = 1$) vérifiant :\n\n$$\\pi P = \\pi.$$\n\nSi la distribution initiale est $\\pi_0 = \\pi$, alors la chaîne reste indéfiniment dans cette loi : $\\forall n \\in \\mathbb{N},\\; \\pi_n = \\pi$.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Étude complète d’une chaîne de Markov à 2 états',
              badge: 'Exigible',
              content: 'Soit une chaîne à 2 états de matrice de transition $P = \\begin{pmatrix} 1 - a & a \\\\ b & 1 - b \\end{pmatrix}$ avec $(a, b) \\in [0, 1]^2$.\n\n1. Si $(a, b) \\neq (0, 0)$, la chaîne admet une **unique distribution invariante** :\n\n$$\\pi = \\left(\\frac{b}{a + b},\\; \\frac{a}{a + b}\\right).$$\n\n2. Si **$a \\in ]0, 1[$ et $b \\in ]0, 1[$** (tous les coefficients de $P$ sont strictement positifs, ou plus généralement si $(a, b) \\notin \\{(0,0), (1,1)\\}$), alors pour **toute distribution initiale $\\pi_0 = (x_0, y_0)$**, la suite $(\\pi_n)$ **converge** vers l’unique distribution invariante $\\pi$ :\n\n$$\\lim_{n \\to +\\infty} \\pi_n = \\pi = \\left(\\frac{b}{a + b},\\; \\frac{a}{a + b}\\right),$$\n\nindépendamment de l’état initial! De plus, $P^n$ converge vers $\\begin{pmatrix} \\frac{b}{a+b} & \\frac{a}{a+b} \\\\ \\frac{b}{a+b} & \\frac{a}{a+b} \\end{pmatrix}$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Convergence explicite du cas à 2 états',
              exigible: true,
              content: 'Notons $\\pi_n = (x_n, y_n)$ avec $y_n = 1 - x_n$. L’égalité $\\pi_{n+1} = \\pi_n P$ donne pour la première coordonnée :\n\n$$x_{n+1} = (1 - a)x_n + b y_n = (1 - a)x_n + b(1 - x_n) = (1 - a - b)x_n + b.$$\n\nC’est une **suite arithmético-géométrique**! Pour $(a, b) \\neq (0, 0)$, l’unique point fixe $\\ell$ vérifie $\\ell = (1 - a - b)\\ell + b \\iff (a + b)\\ell = b \\iff \\ell = \\frac{b}{a + b}$, et alors $1 - \\ell = \\frac{a}{a + b}$, ce qui donne l’unique distribution invariante $\\pi = (\\ell, 1 - \\ell)$.\nEn soustrayant, on obtient :\n\n$$x_{n+1} - \\ell = (1 - a - b)(x_n - \\ell),$$\n\nd’où par suite géométrique :\n\n$$\\forall n \\in \\mathbb{N}, \\qquad x_n = \\ell + (1 - a - b)^n (x_0 - \\ell).$$\n\nLorsque $(a, b) \\in [0, 1]^2 \\setminus \\{(0,0), (1,1)\\}$, on a $0 < a + b < 2$, c’est-à-dire **$-1 < 1 - a - b < 1$**. Par conséquent, $\\lim_{n \\to +\\infty} (1 - a - b)^n = 0$, d’où $\\lim_{n \\to +\\infty} x_n = \\ell = \\frac{b}{a + b}$ et $\\lim_{n \\to +\\infty} y_n = \\frac{a}{a + b}$, quelle que soit la loi initiale $\\pi_0$!'
            },
            {
              type: 'theorem',
              title: 'Théorème (admis) — Convergence des chaînes de Markov régulières à $N$ états',
              badge: 'Exigible',
              content: 'Soit une chaîne de Markov finie de matrice de transition $P$. S’il existe un entier $k \\ge 1$ tel que **tous les coefficients de $P^k$ soient strictement positifs** (chaîne dite *régulière* ou *irréductible apériodique*), alors :\n\n1. La chaîne admet une **unique distribution invariante** $\\pi$ (solution de $\\pi P = \\pi$ et $\\sum \\pi_i = 1$).\n2. Pour toute distribution initiale $\\pi_0$, la suite $(\\pi_n)$ **converge vers $\\pi$** lorsque $n \\to +\\infty$.\n3. La suite de matrices $(P^n)$ converge vers la matrice dont toutes les lignes sont égales à $\\pi$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Résolution explicite à 2 états et à 3 états',
              statement: '1. **À 2 états** (graphe de gauche : abonnés $A$ et non-abonnés $B$) : $P_2 = \\begin{pmatrix} 0{,}7 & 0{,}3 \\\\ 0{,}2 & 0{,}8 \\end{pmatrix}$. Déterminer la distribution invariante $\\pi$ et interpréter à long terme.\n2. **À 3 états** (graphe météo de droite : $S_1$ Soleil, $S_2$ Nuage, $S_3$ Pluie) : $P_3 = \\begin{pmatrix} 0{,}6 & 0{,}3 & 0{,}1 \\\\ 0{,}2 & 0{,}5 & 0{,}3 \\\\ 0{,}2 & 0{,}4 & 0{,}4 \\end{pmatrix}$. Déterminer l’unique distribution invariante $\\pi = (x, y, z)$.',
              solution: '1. **Cas à 2 états** : ici $a = 0{,}3 \\in ]0, 1[$ et $b = 0{,}2 \\in ]0, 1[$. La distribution invariante vérifie :\n\n$$x = \\frac{b}{a + b} = \\frac{0{,}2}{0{,}3 + 0{,}2} = \\frac{2}{5} = 0{,}4, \\qquad y = 1 - x = 0{,}6.$$\n\n*Interprétation* : quelle que soit la proportion initiale d’abonnés, la part de marché de l’entreprise se stabilise asymptotiquement à **$40\\,\\%$** d’abonnés ($A$) et **$60\\,\\%$** de non-abonnés ($B$), avec une vitesse de convergence gouvernée par $(1 - 0{,}3 - 0{,}2)^n = 0{,}5^n$.\n\n2. **Cas à 3 états** : tous les coefficients de $P_3$ sont strictement positifs, donc la chaîne est régulière et converge vers son unique état stable $\\pi = (x, y, z)$, solution du système :\n\n$$\\begin{cases} \\pi P_3 = \\pi \\\\ x + y + z = 1 \\end{cases} \\iff \\begin{cases} 0{,}6x + 0{,}2y + 0{,}2z = x & (L_1) \\\\ 0{,}3x + 0{,}5y + 0{,}4z = y & (L_2) \\\\ 0{,}1x + 0{,}3y + 0{,}4z = z & (L_3) \\\\ x + y + z = 1 & (L_4). \\end{cases}$$\n\n(Remarque clé : les trois équations $L_1, L_2, L_3$ sont toujours redondantes car leur somme donne $x+y+z = x+y+z$ ; on en garde deux et on utilise impérativement $L_4$!)\n- De $(L_1)$, on tire $0{,}2(y + z) = 0{,}4x$. Or d’après $(L_4)$, $y + z = 1 - x$, d’où $0{,}2(1 - x) = 0{,}4x \\iff 0{,}6x = 0{,}2 \\iff x = \\frac{1}{3}$.\n- De $(L_3)$, on tire $0{,}1x + 0{,}3y = 0{,}6z$. En remplaçant $x = \\frac{1}{3}$ et $y = 1 - x - z = \\frac{2}{3} - z$ :\n\n$$\\frac{1}{30} + 0{,}3\\left(\\frac{2}{3} - z\\right) = 0{,}6z \\iff \\frac{1}{30} + \\frac{6}{30} = 0{,}9z \\iff \\frac{7}{30} = \\frac{9}{10}z \\iff z = \\frac{7}{27}.$$\n\n- Enfin, $y = \\frac{2}{3} - \\frac{7}{27} = \\frac{18 - 7}{27} = \\frac{11}{27}$.\n*Vérification dans $(L_2)$* : $0{,}3\\left(\\frac{9}{27}\\right) + 0{,}5\\left(\\frac{11}{27}\\right) + 0{,}4\\left(\\frac{7}{27}\\right) = \\frac{2{,}7 + 5{,}5 + 2{,}8}{27} = \\frac{11}{27} = y$!\nAinsi l’unique distribution invariante est $\\pi = \\left(\\frac{1}{3},\\; \\frac{11}{27},\\; \\frac{7}{27}\\right) \\approx (33{,}3\\,\\%,\\; 40{,}7\\,\\%,\\; 25{,}9\\,\\%)$ : à long terme, on observera environ un tiers de jours ensoleillés, $41\\,\\%$ de jours nuageux et $26\\,\\%$ de jours de pluie.'
            },
            {
              type: 'warning',
              title: 'Piège classique — Deux situations où la convergence universelle échoue!',
              content: 'Ne concluez jamais à une limite unique sans vérifier l’hypothèse de régularité ($P^k$ à coefficients strictement positifs) :\n\n1. **Chaîne périodique** : $P = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$ ($a = b = 1$). Ici $\\pi = (0{,}5,\\; 0{,}5)$ est bien l’unique distribution invariante, mais si $\\pi_0 = (1, 0)$, alors $\\pi_n$ oscille indéfiniment entre $(1, 0)$ et $(0, 1)$ sans jamais converger!\n2. **États absorbants multiples** : $P = I_2 = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$ ($a = b = 0$). Toute distribution $\\pi_0$ est invariante : il n’y a plus unicité.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé — De Markov à l’algorithme PageRank de Google',
              content: 'L’algorithme historique **PageRank** (Larry Page & Sergey Brin, 1998) modélise un internaute naviguant au hasard sur le Web de lien en lien comme une gigantesque chaîne de Markov sur des milliards d’états (les pages Web). Pour garantir que la matrice de transition soit **strictement positive** (et donc assurer l’existence, l’unicité et la convergence rapide vers une distribution invariante $\\pi$), on ajoute un facteur d’amortissement (« téléportation » aléatoire avec probabilité $1 - d \\approx 0{,}15$ vers n’importe quelle page). La pertinence d’une page est alors simplement sa coordonnée dans la distribution stationnaire $\\pi$!'
            }
          ]
        }
      ],
      summary: [
        'Matrice de transition $P = (p_{i,j})$ : matrice stochastique (coefficients dans $[0, 1]$, somme de **chaque ligne** égale à $1$) ; $p_{i,j} = P(X_{n+1} = j \\mid X_n = i)$.',
        'Évolution de la distribution ligne $\\pi_n$ : $\\pi_{n+1} = \\pi_n P$ et $\\pi_n = \\pi_0 P^n$ ; $(P^n)_{i,j} = P(X_n = j \\mid X_0 = i)$.',
        'Distribution invariante $\\pi$ : solution de $\\pi P = \\pi$ **et** $\\sum \\pi_i = 1$ (toujours remplacer une équation redondante par la somme égale à $1$!).',
        'À 2 états ($P = \\begin{pmatrix} 1-a & a \\\\ b & 1-b \\end{pmatrix}$ avec $(a, b) \\notin \\{(0,0), (1,1)\\}$), $\\pi_n \\to \\left(\\frac{b}{a+b}, \\frac{a}{a+b}\\right)$ indépendamment de $\\pi_0$.',
        'Si une puissance $P^k$ n’a aucun coefficient nul, la chaîne admet une unique distribution invariante $\\pi$ vers laquelle $\\pi_n$ converge pour toute loi initiale $\\pi_0$.'
      ]
    }
  );
})();
