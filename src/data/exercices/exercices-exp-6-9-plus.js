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
    // TERMINALE MATHS EXPERTES — EXP-6 à EXP-9 (24 nouveaux exercices)
    // =========================================================================

    // =========================================================================
    // EXP-6 : Arithmétique III — Nombres premiers, décomposition & Fermat
    //         (6 exercices : ex-exp-6-4 à ex-exp-6-9)
    // =========================================================================
    {
      id: 'ex-exp-6-4',
      level: 'tle-exp',
      chapterId: 'exp-6',
      title: 'Décomposition en facteurs premiers, fonction $\\tau(n)$ et problème inverse',
      difficulty: 1,
      duration: '15 min',
      tags: ['Nombres premiers', 'Décomposition', 'Nombre de diviseurs'],
      statement:
        '1. Décomposer les entiers $A = 360$ et $B = 1512$ en produits de facteurs premiers.\n\n' +
        '2. En utilisant la formule $\\tau(n) = \\prod_{i=1}^{r} (\\alpha_i + 1)$ pour $n = \\prod_{i=1}^{r} p_i^{\\alpha_i}$, calculer le nombre exact de diviseurs positifs de $A$ et de $B$. En déduire également $\\operatorname{PGCD}(A, B)$ et $\\operatorname{PPCM}(A, B)$.\n\n' +
        '3. Déterminer toutes les formes possibles (en fonction de nombres premiers distincts $p_1, p_2, \\dots$) d’un entier naturel $n \\ge 1$ possédant exactement $12$ diviseurs positifs.\n\n' +
        '4. En déduire le **plus petit entier naturel** ayant exactement $12$ diviseurs positifs, et dresser la liste complète de ses diviseurs.',
      hints: [
        'Pour la question 3, écrire $12$ de toutes les façons possibles comme un produit d’entiers supérieurs ou égaux à $2$ (sans tenir compte de l’ordre) : $12$, $6 \\times 2$, $4 \\times 3$, et $3 \\times 2 \\times 2$.',
        'Pour minimiser $n = p_1^{\\alpha_1} p_2^{\\alpha_2} \\cdots p_r^{\\alpha_r}$ à exposants fixés $\\alpha_1 \\ge \\alpha_2 \\ge \\dots \\ge \\alpha_r$, il faut attribuer les plus petits nombres premiers ($2, 3, 5, \\dots$) aux plus grands exposants.'
      ],
      solution:
        '**1. Décompositions en produits de facteurs premiers**\n\n' +
        '- Pour $A = 360$ :\n' +
        '$$\n' +
        '360 = 36 \\times 10 = (2^2 \\times 3^2) \\times (2 \\times 5) = 2^3 \\times 3^2 \\times 5^1.\n' +
        '$$\n' +
        '- Pour $B = 1512$ :\n' +
        '$$\n' +
        '1512 = 2 \\times 756 = 2^2 \\times 378 = 2^3 \\times 189 = 2^3 \\times 27 \\times 7 = 2^3 \\times 3^3 \\times 7^1.\n' +
        '$$\n\n' +
        '**2. Nombre de diviseurs, PGCD et PPCM**\n\n' +
        'Si $n = p_1^{\\alpha_1} p_2^{\\alpha_2} \\cdots p_r^{\\alpha_r}$ (avec $p_1, \\dots, p_r$ premiers distincts), tout diviseur positif $d$ de $n$ s’écrit de façon unique $d = p_1^{\\beta_1} \\cdots p_r^{\\beta_r}$ avec $0 \\le \\beta_i \\le \\alpha_i$ (soit $\\alpha_i + 1$ choix indépendants pour chaque $\\beta_i$). D’où :\n' +
        '$$\n' +
        '\\tau(360) = (3 + 1)(2 + 1)(1 + 1) = 4 \\times 3 \\times 2 = 24,\n' +
        '$$\n' +
        '$$\n' +
        '\\tau(1512) = (3 + 1)(3 + 1)(1 + 1) = 4 \\times 4 \\times 2 = 32.\n' +
        '$$\n' +
        'En prenant pour chaque facteur premier le minimum (resp. le maximum) des exposants dans $A = 2^3 \\cdot 3^2 \\cdot 5^1 \\cdot 7^0$ et $B = 2^3 \\cdot 3^3 \\cdot 5^0 \\cdot 7^1$ :\n' +
        '$$\n' +
        '\\operatorname{PGCD}(360, 1512) = 2^3 \\times 3^2 = 8 \\times 9 = 72,\n' +
        '$$\n' +
        '$$\n' +
        '\\operatorname{PPCM}(360, 1512) = 2^3 \\times 3^3 \\times 5 \\times 7 = 8 \\times 27 \\times 35 = 7560.\n' +
        '$$\n' +
        '*(Garde-fou : $360 \\times 1512 = 544\\,320 = 72 \\times 7560$.)*\n\n' +
        '**3. Formes possibles d’un entier $n$ tel que $\\tau(n) = 12$**\n\n' +
        'On cherche toutes les écritures de $12$ comme produit d’entiers $\\alpha_i + 1 \\ge 2$, rangés dans l’ordre décroissant :\n' +
        '- $12 = 12$ : un seul facteur premier, $\\alpha_1 = 11$, soit $n = p_1^{11}$ ;\n' +
        '- $12 = 6 \\times 2$ : deux facteurs premiers distincts, $(\\alpha_1, \\alpha_2) = (5, 1)$, soit $n = p_1^5 p_2$ ;\n' +
        '- $12 = 4 \\times 3$ : deux facteurs premiers distincts, $(\\alpha_1, \\alpha_2) = (3, 2)$, soit $n = p_1^3 p_2^2$ ;\n' +
        '- $12 = 3 \\times 2 \\times 2$ : trois facteurs premiers distincts, $(\\alpha_1, \\alpha_2, \\alpha_3) = (2, 1, 1)$, soit $n = p_1^2 p_2 p_3$.\n\n' +
        'Il ne peut y avoir $4$ facteurs premiers ou plus, car le produit minimal de $4$ entiers $\\ge 2$ est $2^4 = 16 > 12$.\n\n' +
        '**4. Plus petit entier naturel à $12$ diviseurs**\n\n' +
        'Dans chacune des $4$ familles, le minimum est atteint en affectant les plus petits nombres premiers ($2, 3, 5$) aux plus grands exposants :\n' +
        '- Forme $p_1^{11}$ : $2^{11} = 2048$ ;\n' +
        '- Forme $p_1^5 p_2$ : $2^5 \\times 3 = 32 \\times 3 = 96$ ;\n' +
        '- Forme $p_1^3 p_2^2$ : $2^3 \\times 3^2 = 8 \\times 9 = 72$ ;\n' +
        '- Forme $p_1^2 p_2 p_3$ : $2^2 \\times 3 \\times 5 = 4 \\times 15 = 60$.\n\n' +
        'Le minimum des quatre valeurs est donc **$n = 60$**.\n' +
        'Ses $12$ diviseurs positifs, regroupés par paires complémentaires $(d, 60/d)$, sont :\n' +
        '$$\n' +
        '\\{1,\\; 2,\\; 3,\\; 4,\\; 5,\\; 6,\\; 10,\\; 12,\\; 15,\\; 20,\\; 30,\\; 60\\}.\n' +
        '$$',
      agregNote:
        'Le problème inverse « trouver le plus petit entier à $k$ diviseurs » est un grand classique des olympiades et du Bac : la clé est de n’oublier aucune factorisation multiplicative de $k$ et de comparer systématiquement tous les candidats (ici $60 < 72 < 96 < 2048$). On comprend ainsi pourquoi les Babyloniens avaient choisi la base $60$ : $60$ possède plus de diviseurs que tout entier qui lui est inférieur !'
    },
    {
      id: 'ex-exp-6-5',
      level: 'tle-exp',
      chapterId: 'exp-6',
      title: 'Lemme d’Euclide, caractérisation des carrés parfaits et irrationalité de $\\sqrt{6}$',
      difficulty: 2,
      duration: '20 min',
      tags: ['Lemme d’Euclide', 'Carrés parfaits', 'Irrationalité'],
      statement:
        '1. Énoncer le **lemme d’Euclide** et démontrer par récurrence que, pour tout nombre premier $p$, tout entier $a \\in \\mathbb{Z}$ et tout entier $k \\ge 1$, si $p$ divise $a^k$, alors $p$ divise $a$.\n\n' +
        '2. Démontrer qu’un entier naturel $n \\ge 2$ est un **carré parfait** (c’est-à-dire qu’il existe $m \\in \\mathbb{N}^*$ tel que $n = m^2$) si et seulement si tous les exposants dans sa décomposition en facteurs premiers sont pairs.\n' +
        'En déduire le plus petit entier naturel non nul $k$ tel que $180k$ soit un carré parfait.\n\n' +
        '3. Démontrer par l’absurde (en utilisant la décomposition en facteurs premiers ou le lemme d’Euclide) que $\\sqrt{6} \\notin \\mathbb{Q}$.\n\n' +
        '4. **Généralisation :** démontrer que pour tout entier naturel $n \\ge 2$, $\\sqrt{n} \\in \\mathbb{Q}$ si et seulement si $n$ est un carré parfait.',
      hints: [
        'Pour la question 2, écrire $m = \\prod p_i^{\\beta_i}$ pour le sens direct ; pour la réciproque, si tous les exposants sont pairs ($\\alpha_i = 2\\beta_i$), poser $m = \\prod p_i^{\\beta_i}$.',
        'Pour les questions 3 et 4, supposer $\\sqrt{n} = \\dfrac{a}{b}$ avec $a, b \\in \\mathbb{N}^*$, élever au carré ($a^2 = n b^2$) et comparer la parité de l’exposant d’un facteur premier $p$ bien choisi dans les deux membres !'
      ],
      solution:
        '**1. Lemme d’Euclide et divisibilité d’une puissance**\n\n' +
        '**Lemme d’Euclide :** si un nombre premier $p$ divise un produit d’entiers $ab$, alors $p$ divise $a$ ou $p$ divise $b$. *(Preuve rapide : si $p \\nmid a$, comme $p$ est premier, $\\operatorname{PGCD}(p, a) = 1$, et le théorème de Gauss implique $p \\mid b$.)*\n\n' +
        'Démontrons par récurrence sur $k \\ge 1$ la propriété $\\mathcal{P}(k)$ : « si $p \\mid a^k$, alors $p \\mid a$ ».\n' +
        '- *Initialisation ($k = 1$) :* si $p \\mid a^1$, alors $p \\mid a$. Immédiat.\n' +
        '- *Hérédité :* supposons $\\mathcal{P}(k)$ vraie pour un rang $k \\ge 1$, et supposons $p \\mid a^{k+1}$. Comme $a^{k+1} = a^k \\cdot a$, le lemme d’Euclide implique $p \\mid a^k$ ou $p \\mid a$. Si $p \\mid a$, c’est terminé ; si $p \\mid a^k$, l’hypothèse de récurrence donne $p \\mid a$. Dans tous les cas, $p \\mid a$, donc $\\mathcal{P}(k + 1)$ est vraie.\n' +
        'Par récurrence, $\\mathcal{P}(k)$ est vraie pour tout $k \\ge 1$.\n\n' +
        '**2. Caractérisation des carrés parfaits**\n\n' +
        'Soit $n \\ge 2$ un entier naturel.\n' +
        '- *Sens direct ($\\implies$) :* supposons $n = m^2$ avec $m \\in \\mathbb{N}^*$. Comme $n \\ge 2$, on a $m \\ge 2$, donc $m$ admet une décomposition en facteurs premiers $m = p_1^{\\beta_1} p_2^{\\beta_2} \\cdots p_r^{\\beta_r}$ ($\\beta_i \\ge 1$). Alors :\n' +
        '$$\n' +
        'n = m^2 = p_1^{2\\beta_1} p_2^{2\\beta_2} \\cdots p_r^{2\\beta_r}.\n' +
        '$$\n' +
        'Par **unicité** de la décomposition en facteurs premiers, tous les exposants dans la décomposition de $n$ sont pairs (égaux aux $2\\beta_i$).\n' +
        '- *Sens réciproque ($\\Longleftarrow$) :* supposons que $n = p_1^{\\alpha_1} \\cdots p_r^{\\alpha_r}$ avec chaque $\\alpha_i$ pair : $\\alpha_i = 2\\beta_i$ ($\\beta_i \\in \\mathbb{N}^*$). En posant $m = p_1^{\\beta_1} \\cdots p_r^{\\beta_r} \\in \\mathbb{N}^*$, on obtient immédiatement $m^2 = p_1^{2\\beta_1} \\cdots p_r^{2\\beta_r} = n$, donc $n$ est un carré parfait.\n\n' +
        '*Application à $180k$ :* on décompose $180 = 18 \\times 10 = 2^2 \\times 3^2 \\times 5^1$. Pour que tous les exposants de $180k$ soient pairs, il faut et il suffit que l’exposant de $5$ dans $k$ soit impair et que tous les autres exposants premiers de $k$ soient pairs. Le plus petit entier $k \\ge 1$ qui convient est donc **$k = 5$** (on vérifie $180 \\times 5 = 900 = 30^2$).\n\n' +
        '**3. Irrationalité de $\\sqrt{6}$**\n\n' +
        'Supposons par l’absurde que $\\sqrt{6} \\in \\mathbb{Q}$. Il existe alors deux entiers $a, b \\in \\mathbb{N}^*$ tels que $\\sqrt{6} = \\dfrac{a}{b}$, soit en élevant au carré :\n' +
        '$$\n' +
        'a^2 = 6 b^2 = 2 \\times 3 \\times b^2.\n' +
        '$$\n' +
        'Considérons l’exposant (la *valuation $2$-adique*) du nombre premier $2$ dans la décomposition en facteurs premiers de chaque membre :\n' +
        '- Dans $a^2$, cet exposant est **pair** (égal à $2 v_2(a)$).\n' +
        '- Dans $6 b^2 = 2^1 \\cdot 3^1 \\cdot b^2$, cet exposant vaut $1 + 2 v_2(b)$, qui est **impair**.\n\n' +
        'Ceci contredit l’unicité de la décomposition en facteurs premiers (un entier ne peut avoir à la fois un exposant de $2$ pair et impair). Donc **$\\sqrt{6} \\notin \\mathbb{Q}$**.\n\n' +
        '**4. Généralisation à $\\sqrt{n}$ ($n \\ge 2$)**\n\n' +
        '- Si $n = m^2$ est un carré parfait ($m \\in \\mathbb{N}^*$), alors $\\sqrt{n} = m \\in \\mathbb{N} \\subset \\mathbb{Q}$.\n' +
        '- Réciproquement, supposons $n \\ge 2$ **non carré parfait**. D’après la question 2, il existe au moins un nombre premier $p$ dont l’exposant $\\alpha$ dans la décomposition de $n$ est **impair** ($\\alpha = 2q + 1$). Si l’on avait $\\sqrt{n} = \\dfrac{a}{b}$ ($a, b \\in \\mathbb{N}^*$), alors $a^2 = n b^2$ : l’exposant de $p$ dans $a^2$ serait pair ($2v_p(a)$), tandis que son exposant dans $nb^2$ serait $\\alpha + 2v_p(b) = 2(q + v_p(b)) + 1$, qui est impair. Contradiction par unicité de la décomposition en facteurs premiers ! Donc $\\sqrt{n} \\notin \\mathbb{Q}$.',
      agregNote:
        'La preuve par parité de la valuation $p$-adique ($v_p(a^2) = 2v_p(a)$ pair contre $v_p(nb^2) = v_p(n) + 2v_p(b)$ impair) est infiniment plus puissante et plus propre que la preuve de Seconde pour $\\sqrt{2}$ : elle n’a même pas besoin de supposer la fraction $\\frac{a}{b}$ irréductible, et elle s’étend mot pour mot aux racines $k$-ièmes $\\sqrt[k]{n}$ en travaillant modulo $k$ !'
    },
    {
      id: 'ex-exp-6-6',
      level: 'tle-exp',
      chapterId: 'exp-6',
      title: 'Petit théorème de Fermat : calcul de $5^{1000} \\pmod{13}$ et divisibilité maximale de $n^7 - n$',
      difficulty: 2,
      duration: '20 min',
      tags: ['Fermat', 'Congruences', 'Ordre multiplicatif', 'Divisibilité'],
      statement:
        '1. Calculer le reste de la division euclidienne de $5^{1000}$ par $13$ par **deux méthodes** :\n' +
        'a) en appliquant le petit théorème de Fermat ($5^{12} \\equiv 1 \\pmod{13}$) ;\n' +
        'b) en déterminant directement le plus petit entier $d \\ge 1$ tel que $5^d \\equiv 1 \\pmod{13}$.\n' +
        'En déduire de même le reste de $3^{1000}$ dans la division euclidienne par $17$.\n\n' +
        '2. Démontrer que pour tout entier relatif $n \\in \\mathbb{Z}$, l’entier $n^7 - n$ est divisible par $42$.\n' +
        'Montrer ensuite que **$42$ est le plus grand entier naturel** qui divise $n^7 - n$ pour tout $n \\in \\mathbb{Z}$.\n\n' +
        '3. En généralisant le raisonnement de la question 2, démontrer que pour tout $n \\in \\mathbb{Z}$, $n^{13} - n$ est divisible par $2730 = 2 \\times 3 \\times 5 \\times 7 \\times 13$, et vérifier que $2730$ est également optimal.',
      hints: [
        'Pour la question 1.b), calculer $5^2 = 25 \\equiv -1 \\pmod{13}$, d’où $5^4 \\equiv 1 \\pmod{13}$ : l’exposant $1000$ est un multiple de $4$ !',
        'Pour prouver qu’un entier $D$ est le **plus grand** diviseur commun de tous les $n^7 - n$, il suffit de montrer qu’il divise tous les $n^7 - n$ ET qu’il égale $\\operatorname{PGCD}(2^7 - 2,\\; 3^7 - 3)$ !'
      ],
      solution:
        '**1. Reste de $5^{1000}$ par $13$ et de $3^{1000}$ par $17$**\n\n' +
        '- *Méthode (a) — Petit théorème de Fermat :* comme $13$ est premier et ne divise pas $5$, le petit théorème de Fermat affirme $5^{12} \\equiv 1 \\pmod{13}$. La division euclidienne de $1000$ par $12$ donne $1000 = 12 \\times 83 + 4$ (car $12 \\times 83 = 996$). Donc :\n' +
        '$$\n' +
        '5^{1000} = (5^{12})^{83} \\times 5^4 \\equiv 1^{83} \\times 625 \\pmod{13}.\n' +
        '$$\n' +
        'Or $625 = 48 \\times 13 + 1$, donc $5^{1000} \\equiv 1 \\pmod{13}$. Le reste vaut **$1$**.\n\n' +
        '- *Méthode (b) — Ordre multiplicatif :* calculons les premières puissances de $5$ modulo $13$ :\n' +
        '$5^1 = 5$, $5^2 = 25 = 2 \\times 13 - 1 \\equiv -1 \\pmod{13}$, $5^3 \\equiv -5 \\equiv 8 \\pmod{13}$, et $5^4 = (5^2)^2 \\equiv (-1)^2 = 1 \\pmod{13}$.\n' +
        'Le plus petit exposant est donc $d = 4$ (qui divise bien $12$). Comme $1000 = 4 \\times 250$, on conclut instantanément :\n' +
        '$$\n' +
        '5^{1000} = (5^4)^{250} \\equiv 1^{250} = 1 \\pmod{13}.\n' +
        '$$\n\n' +
        '- *Reste de $3^{1000}$ par $17$ :* $17$ est premier et ne divise pas $3$, donc $3^{16} \\equiv 1 \\pmod{17}$ par Fermat. Comme $1000 = 16 \\times 62 + 8$ (car $16 \\times 62 = 992$), on a $3^{1000} \\equiv 3^8 \\pmod{17}$.\n' +
        'Calculons par élévations au carré successives :\n' +
        '$$\n' +
        '3^2 = 9, \\qquad 3^4 = 81 = 5 \\times 17 - 4 \\equiv -4 \\pmod{17}, \\qquad 3^8 \\equiv (-4)^2 = 16 \\pmod{17}.\n' +
        '$$\n' +
        'Comme $0 \\le 16 < 17$, le reste de la division euclidienne de $3^{1000}$ par $17$ est **$16$**.\n\n' +
        '**2. Divisibilité de $n^7 - n$ par $42$ et maximalité de $42$**\n\n' +
        'On a $42 = 2 \\times 3 \\times 7$, produit de trois nombres premiers distincts (donc deux à deux premiers entre eux). Soit $n \\in \\mathbb{Z}$ :\n' +
        '- *Modulo $7$ :* par le petit théorème de Fermat (forme valable pour tout $n \\in \\mathbb{Z}$), $n^7 \\equiv n \\pmod{7}$, donc $7 \\mid (n^7 - n)$.\n' +
        '- *Modulo $3$ :* par Fermat, $n^3 \\equiv n \\pmod{3}$, donc $n^7 = (n^3)^2 n \\equiv n^2 \\cdot n = n^3 \\equiv n \\pmod{3}$, d’où $3 \\mid (n^7 - n)$.\n' +
        '- *Modulo $2$ :* $n^2 \\equiv n \\pmod{2}$, d’où par récurrence $n^7 \\equiv n \\pmod{2}$, donc $2 \\mid (n^7 - n)$.\n\n' +
        'Par corollaire du théorème de Gauss, $2 \\times 3 \\times 7 = 42$ divise $n^7 - n$ pour tout $n \\in \\mathbb{Z}$.\n\n' +
        '*Preuve de la maximalité :* soit $D \\in \\mathbb{N}^*$ un entier divisant $n^7 - n$ pour tout $n \\in \\mathbb{Z}$. En particulier, $D$ divise les valeurs prises pour $n = 2$ et $n = 3$ :\n' +
        '$$\n' +
        '2^7 - 2 = 126 = 3 \\times 42 \\qquad \\text{et} \\qquad 3^7 - 3 = 2184 = 52 \\times 42.\n' +
        '$$\n' +
        'Or $\\operatorname{PGCD}(3, 52) = 1$ (car $52 = 17 \\times 3 + 1$), donc :\n' +
        '$$\n' +
        '\\operatorname{PGCD}(2^7 - 2,\\; 3^7 - 3) = 42 \\times \\operatorname{PGCD}(3, 52) = 42.\n' +
        '$$\n' +
        'Ainsi $D$ divise $42$, ce qui implique $D \\le 42$. Par conséquent, **$42$ est bien le plus grand entier** divisant $n^7 - n$ pour tout $n \\in \\mathbb{Z}$.\n\n' +
        '**3. Généralisation à $n^{13} - n$**\n\n' +
        'Pour un nombre premier $p$, le critère pour que $n^{13} \\equiv n \\pmod{p}$ pour tout $n \\in \\mathbb{Z}$ est que $(p - 1)$ divise $13 - 1 = 12$. En effet, si $12 = k(p - 1)$ avec $k \\ge 1$, alors :\n' +
        '- si $p \\mid n$, $n^{13} \\equiv 0 \\equiv n \\pmod{p}$ ;\n' +
        '- si $p \\nmid n$, $n^{p-1} \\equiv 1 \\pmod{p}$ par Fermat, donc $n^{13} = n \\cdot (n^{p-1})^k \\equiv n \\pmod{p}$.\n\n' +
        'Les diviseurs positifs de $12$ sont $1, 2, 3, 4, 6, 12$, qui donnent $p = d + 1 \\in \\{2, 3, 4, 5, 7, 13\\}$. En ne conservant que les nombres premiers, on obtient exactement $\\{2, 3, 5, 7, 13\\}$, premiers deux à deux, donc leur produit :\n' +
        '$$\n' +
        '2 \\times 3 \\times 5 \\times 7 \\times 13 = 2730\n' +
        '$$\n' +
        'divise $n^{13} - n$ pour tout $n \\in \\mathbb{Z}$ (par corollaire de Gauss).\n' +
        '*Optimalité :* pour $n = 2$, $2^{13} - 2 = 8190 = 3 \\times 2730$ ; pour $n = 3$, $3^{13} - 3 = 1\\,594\\,320 = 584 \\times 2730$. Comme $584 = 194 \\times 3 + 2$, $\\operatorname{PGCD}(3, 584) = 1$, donc $\\operatorname{PGCD}(2^{13} - 2,\\; 3^{13} - 3) = 2730$ : **$2730$ est bien maximal**.',
      agregNote:
        'En CPGE, l’ordre multiplicatif $d$ d’un entier $a$ modulo un premier $p$ (plus petit $d \\ge 1$ tel que $a^d \\equiv 1 \\pmod{p}$) divise toujours $p - 1$ (théorème de Lagrange dans le groupe $(\\mathbb{Z}/p\\mathbb{Z})^\\times$). Le repérer ($5^4 \\equiv 1 \\pmod{13}$ au lieu de $5^{12} \\equiv 1$) divise le temps de calcul par trois ! Quant à la question 3, elle donne un avant-goût du célèbre théorème de von Staudt–Clausen sur les nombres de Bernoulli.'
    },
    {
      id: 'ex-exp-6-7',
      level: 'tle-exp',
      chapterId: 'exp-6',
      title: 'Infinité des nombres premiers en progression arithmétique ($4k + 3$, $6k + 5$ et $4k + 1$)',
      difficulty: 3,
      duration: '25 min',
      tags: ['Nombres premiers', 'Théorème d’Euclide', 'Progressions arithmétiques', 'Fermat'],
      statement:
        'Euclide a démontré vers $-300$ qu’il existe une infinité de nombres premiers. On se propose d’adapter sa preuve à des classes de congruences.\n\n' +
        '1. **Nombres premiers de la forme $4k + 3$ :**\n' +
        'a) Montrer que tout nombre premier impair est congru à $1$ ou à $3$ modulo $4$, et qu’un produit fini d’entiers congrus à $1$ modulo $4$ est congru à $1$ modulo $4$.\n' +
        'b) En raisonnant par l’absurde sur la liste finie supposée $\\{p_1, \\dots, p_r\\}$ des nombres premiers $4k + 3$ (avec $p_1 = 3 < p_2 < \\dots < p_r$), expliquer pourquoi le choix naïf $N_0 = 4 p_1 p_2 \\cdots p_r + 3$ **échoue** (quel facteur premier le divise ?), puis conclure proprement en utilisant $N = 4 p_2 p_3 \\cdots p_r + 3$ (ou $M = 4 p_1 p_2 \\cdots p_r - 1$).\n\n' +
        '2. **Nombres premiers de la forme $6k + 5$ :** adapter la démonstration pour prouver qu’il existe une infinité de nombres premiers de la forme $6k + 5$.\n\n' +
        '3. **Pourquoi la même astuce échoue-t-elle pour $4k + 1$, et comment y remédier ?**\n' +
        'a) Exhiber un contre-exemple montrant qu’un entier de la forme $4m + 1$ peut n’avoir **aucun** facteur premier de la forme $4k + 1$.\n' +
        'b) Soit $x \\in \\mathbb{N}^*$ et $q$ un diviseur premier **impair** de $x^2 + 1$. En appliquant le petit théorème de Fermat à $x$ modulo $q$, démontrer que $q \\equiv 1 \\pmod{4}$.\n' +
        'c) En considérant $K = (2 p_1 p_2 \\cdots p_r)^2 + 1$, conclure qu’il existe aussi une infinité de nombres premiers de la forme $4k + 1$.',
      hints: [
        'Pour 1.b), si $p_1 = 3$ figure dans le produit, alors $3$ divise $4 p_1 p_2 \\cdots p_r + 3$, donc $N_0$ est divisible par $3$ (qui est déjà dans la liste !).',
        'Pour 3.b), si $q \\mid (x^2 + 1)$, alors $x^2 \\equiv -1 \\pmod{q}$ (et $q \\nmid x$). Élever cette congruence à la puissance $\\dfrac{q - 1}{2}$ et comparer avec $x^{q-1} \\equiv 1 \\pmod{q}$ !'
      ],
      solution:
        '**1. Infinité des nombres premiers de la forme $4k + 3$**\n\n' +
        'a) Un nombre premier impair $q$ a un reste impair dans la division euclidienne par $4$, donc $q \\equiv 1 \\pmod{4}$ ou $q \\equiv 3 \\pmod{4}$. Si $a_1, \\dots, a_s$ vérifient $a_i \\equiv 1 \\pmod{4}$, la compatibilité des congruences avec la multiplication assure $a_1 a_2 \\cdots a_s \\equiv 1^s = 1 \\pmod{4}$.\n\n' +
        'b) Supposons par l’absurde que l’ensemble des nombres premiers congrus à $3$ modulo $4$ soit fini : $3 = p_1 < p_2 < \\dots < p_r$ (avec $r \\ge 2$, puisque $3$ et $7$ en font partie).\n' +
        '- *Pourquoi $N_0 = 4 p_1 p_2 \\cdots p_r + 3$ échoue :* comme $p_1 = 3$, $3$ divise à la fois $4 p_1 \\cdots p_r$ et $3$, donc $3 \\mid N_0$. On obtient simplement le facteur premier $3$, qui était déjà connu, sans aucune contradiction !\n' +
        '- *Preuve corrigée avec $N = 4 p_2 p_3 \\cdots p_r + 3$ :* on a $N \\ge 4 \\times 7 + 3 = 31 > 1$, et $N$ est impair ($N \\equiv 3 \\pmod{4}$). Donc $N$ admet une décomposition en facteurs premiers tous impairs. Si tous étaient congrus à $1$ modulo $4$, leur produit $N$ serait congru à $1$ modulo $4$, ce qui contredit $N \\equiv 3 \\pmod{4}$.\n' +
        'Ainsi $N$ possède au moins un diviseur premier $q \\equiv 3 \\pmod{4}$. Par hypothèse, $q \\in \\{p_1, p_2, \\dots, p_r\\}$.\n' +
        '  - Si $q = p_1 = 3$, alors $3 \\mid N$ et $3 \\mid 3$, donc $3 \\mid 4 p_2 \\cdots p_r$ : par le lemme d’Euclide, $3$ divise $4$ ou l’un des $p_i$ ($i \\ge 2$), absurde car les $p_i$ ($i \\ge 2$) sont premiers et strictement supérieurs à $3$.\n' +
        '  - Si $q = p_i$ ($i \\ge 2$), alors $p_i \\mid N$ et $p_i \\mid 4 p_2 \\cdots p_r$, donc $p_i \\mid 3$, absurde car $p_i \\ge 7$.\n\n' +
        '*(Alternative tout aussi valable : considérer $M = 4 p_1 p_2 \\cdots p_r - 1$, qui est congru à $3$ modulo $4$ et n’est divisible par aucun $p_i$, car sinon $p_i \\mid 1$.)*\n' +
        'Contradiction : il existe donc une infinité de nombres premiers de la forme $4k + 3$.\n\n' +
        '**2. Infinité des nombres premiers de la forme $6k + 5$**\n\n' +
        'Tout nombre premier $q \\ge 5$ n’est divisible ni par $2$, ni par $3$ : son reste modulo $6$ ne peut être $0, 2, 3, 4$, donc $q \\equiv 1 \\pmod{6}$ ou $q \\equiv 5 \\pmod{6}$.\n' +
        'Supposons par l’absurde qu’il n’existe qu’un nombre fini de nombres premiers congrus à $5$ modulo $6$, notés $p_1 < p_2 < \\dots < p_r$ (liste non vide car $5$ en fait partie). Posons :\n' +
        '$$\n' +
        'M = 6 p_1 p_2 \\cdots p_r - 1 \\ge 29.\n' +
        '$$\n' +
        '$M \\equiv -1 \\equiv 5 \\pmod{6}$, donc $2 \\nmid M$ et $3 \\nmid M$. Tous les facteurs premiers de $M$ sont donc $\\ge 5$, c’est-à-dire congrus à $1$ ou à $5$ modulo $6$.\n' +
        'Ils ne peuvent être tous congrus à $1$ modulo $6$ (sinon leur produit $M$ le serait aussi). Il existe donc un facteur premier $q$ de $M$ tel que $q \\equiv 5 \\pmod{6}$. Par hypothèse, $q = p_i$ pour un certain $i$, donc $q \\mid 6 p_1 \\cdots p_r$ et $q \\mid M$, d’où $q \\mid 1$, absurde.\n' +
        'Il existe donc une infinité de nombres premiers de la forme $6k + 5$.\n\n' +
        '**3. Infinité des nombres premiers de la forme $4k + 1$**\n\n' +
        'a) Contre-exemple : $21 = 4 \\times 5 + 1 \\equiv 1 \\pmod{4}$, mais $21 = 3 \\times 7$ est le produit de **deux** nombres premiers congrus à $3$ modulo $4$ (car $3 \\times 3 = 9 \\equiv 1 \\pmod{4}$) ! Ainsi, un entier congru à $1$ modulo $4$ n’est pas obligé de posséder un facteur premier congru à $1$ modulo $4$.\n\n' +
        'b) Soit $q$ un diviseur premier impair de $x^2 + 1$. Alors $x^2 \\equiv -1 \\pmod{q}$, ce qui entraîne $q \\nmid x$ (sinon $0 \\equiv -1 \\pmod{q}$, absurde). Comme $q$ est impair, $\\dfrac{q - 1}{2}$ est un entier naturel, et par le petit théorème de Fermat :\n' +
        '$$\n' +
        '1 \\equiv x^{q-1} = (x^2)^{\\frac{q-1}{2}} \\equiv (-1)^{\\frac{q-1}{2}} \\pmod{q}.\n' +
        '$$\n' +
        'Si $\\dfrac{q - 1}{2}$ était impair, on aurait $1 \\equiv -1 \\pmod{q}$, donc $q \\mid 2$, ce qui contredit $q$ impair ($q \\ge 3$). Ainsi $\\dfrac{q - 1}{2}$ est pair, c’est-à-dire $4 \\mid (q - 1)$, soit **$q \\equiv 1 \\pmod{4}$**.\n\n' +
        'c) Supposons par l’absurde qu’il n’y ait qu’un nombre fini de premiers de la forme $4k + 1$, notés $p_1 < \\dots < p_r$ (non vide car $5$ en fait partie). Posons $x = 2 p_1 p_2 \\cdots p_r$ et $K = x^2 + 1 \\ge 101$.\n' +
        'Comme $x$ est pair, $K$ est **impair**, donc admet un diviseur premier impair $q$. D’après la question 3.b), $q \\equiv 1 \\pmod{4}$. Donc $q$ figure dans la liste $\\{p_1, \\dots, p_r\\}$, ce qui implique $q \\mid x$, puis $q \\mid x^2$, et comme $q \\mid (x^2 + 1)$, on obtient $q \\mid 1$, contradiction !\n' +
        'Il existe donc aussi une infinité de nombres premiers de la forme $4k + 1$.',
      agregNote:
        'La question 3 est un chef-d’œuvre d’arithmétique élémentaire : elle relie le petit théorème de Fermat à la loi de réciprocité quadratique ($-1$ est un carré modulo $q$ premier impair ssi $q \\equiv 1 \\pmod{4}$). De plus, le piège $N_0 = 4 p_1 \\cdots p_r + 3$ de la question 1.b) tombe régulièrement aux oraux de CPGE pour tester la vigilance réelle du candidat !'
    },
    {
      id: 'ex-exp-6-8',
      level: 'tle-exp',
      chapterId: 'exp-6',
      title: 'Protocole RSA complet ($p = 7, q = 13$) : clés, déchiffrement CRT et faille sur $\\varphi(N)$',
      difficulty: 3,
      duration: '25 min',
      tags: ['Cryptographie RSA', 'Bézout', 'Restes chinois', 'Fermat'],
      statement:
        'Dans un système RSA pédagogique, Alice choisit les deux nombres premiers $p = 7$ et $q = 13$.\n\n' +
        '1. **Génération des clés :** calculer le module $N = pq$ et l’indicatrice d’Euler $\\varphi(N) = (p - 1)(q - 1)$. Alice choisit l’exposant public $e = 5$. Vérifier que $\\operatorname{PGCD}(e, \\varphi(N)) = 1$ et déterminer à l’aide de l’algorithme d’Euclide la clé privée $d \\in \\{1, \\dots, \\varphi(N) - 1\\}$ telle que $ed \\equiv 1 \\pmod{\\varphi(N)}$.\n\n' +
        '2. **Chiffrement et déchiffrement directs :**\n' +
        'a) Bob chiffre le message $M = 10$ en calculant $C \\equiv M^e \\pmod{N}$ ($0 \\le C < N$). Déterminer $C$.\n' +
        'b) Vérifier directement par exponentiation rapide que $C^d \\equiv M \\pmod{N}$ (c’est-à-dire que Alice retrouve bien $10$).\n\n' +
        '3. **Accélération par le théorème des restes chinois (CRT-RSA) :** Alice reçoit un second message chiffré $C\' = 19$.\n' +
        'a) En utilisant le petit théorème de Fermat, montrer que $19^{29} \\equiv 5^5 \\pmod{7}$ et $19^{29} \\equiv 6^5 \\pmod{13}$, puis calculer ces deux restes.\n' +
        'b) En déduire le message clair $M\' \\in \\{0, \\dots, 90\\}$ envoyé par Bob, et vérifier que $(M\')^5 \\equiv 19 \\pmod{91}$.\n\n' +
        '4. **Analyse cryptographique :** montrer que si un espion parvient à connaître à la fois la clé publique $N = pq$ et la valeur secrète $\\varphi(N) = (p - 1)(q - 1)$, il peut casser immédiatement le système en retrouvant $p$ et $q$ comme racines d’une équation du second degré. Vérifier la formule avec $N = 91$ et $\\varphi(N) = 72$.',
      hints: [
        'Pour la question 1, écrire $72 = 14 \\times 5 + 2$ puis $5 = 2 \\times 2 + 1$ et remonter l’algorithme d’Euclide pour trouver $d = 29$.',
        'Pour la question 4, développer $\\varphi(N) = (p - 1)(q - 1) = pq - (p + q) + 1$ pour exprimer la somme $S = p + q$ en fonction de $N$ et $\\varphi(N)$, sachant que le produit vaut $P = pq = N$.'
      ],
      solution:
        '**1. Génération des clés RSA**\n\n' +
        'On calcule $N = 7 \\times 13 = 91$ et $\\varphi(N) = (7 - 1)(13 - 1) = 6 \\times 12 = 72$.\n' +
        'Appliquons l’algorithme d’Euclide à $72$ et $e = 5$ :\n' +
        '$$\n' +
        '72 = 14 \\times 5 + 2, \\qquad 5 = 2 \\times 2 + 1.\n' +
        '$$\n' +
        'Le dernier reste non nul vaut $1$, donc $\\operatorname{PGCD}(5, 72) = 1$. En remontant :\n' +
        '$$\n' +
        '1 = 5 - 2 \\times 2 = 5 - 2(72 - 14 \\times 5) = 29 \\times 5 - 2 \\times 72.\n' +
        '$$\n' +
        'Ainsi $5 \\times 29 = 145 = 2 \\times 72 + 1 \\equiv 1 \\pmod{72}$, et $1 \\le 29 \\le 71$.\n' +
        'La clé publique est **$(N, e) = (91, 5)$** et la clé privée est **$d = 29$**.\n\n' +
        '**2. Chiffrement de $M = 10$ et vérification du déchiffrement**\n\n' +
        'a) Calculons $C \\equiv 10^5 \\pmod{91}$ :\n' +
        '- $10^2 = 100 = 91 + 9 \\equiv 9 \\pmod{91}$ ;\n' +
        '- $10^4 \\equiv 9^2 = 81 \\equiv -10 \\pmod{91}$ ;\n' +
        '- $10^5 = 10^4 \\times 10 \\equiv (-10) \\times 10 = -100 \\equiv -9 \\equiv 82 \\pmod{91}$.\n' +
        'Le message chiffré est **$C = 82$**.\n\n' +
        'b) Déchiffrons $C = 82 \\equiv -9 \\pmod{91}$ en calculant $82^{29} \\equiv (-9)^{29} \\pmod{91}$, avec $29 = 16 + 8 + 4 + 1$ :\n' +
        '- $(-9)^1 \\equiv -9 \\pmod{91}$ ;\n' +
        '- $(-9)^2 = 81 \\equiv -10 \\pmod{91}$ ;\n' +
        '- $(-9)^4 \\equiv (-10)^2 = 100 \\equiv 9 \\pmod{91}$ ;\n' +
        '- $(-9)^8 \\equiv 9^2 = 81 \\equiv -10 \\pmod{91}$ ;\n' +
        '- $(-9)^{16} \\equiv (-10)^2 = 100 \\equiv 9 \\pmod{91}$.\n\n' +
        'En multipliant :\n' +
        '$$\n' +
        '82^{29} \\equiv (-9)^{16} (-9)^8 (-9)^4 (-9)^1 \\equiv 9 \\times (-10) \\times 9 \\times (-9) = (-90) \\times (-81) \\pmod{91}.\n' +
        '$$\n' +
        'Or $-90 = -91 + 1 \\equiv 1 \\pmod{91}$ et $-81 = -91 + 10 \\equiv 10 \\pmod{91}$, d’où :\n' +
        '$$\n' +
        '82^{29} \\equiv 1 \\times 10 = 10 \\pmod{91}.\n' +
        '$$\n' +
        'Alice retrouve exactement le message clair **$M = 10$**.\n\n' +
        '**3. Déchiffrement rapide de $C\' = 19$ par les restes chinois**\n\n' +
        'a) Comme $p = 7$ et $q = 13$ ne divisent pas $19$ :\n' +
        '- *Modulo $7$ :* $19 = 2 \\times 7 + 5 \\equiv 5 \\pmod{7}$, et $5^6 \\equiv 1 \\pmod{7}$ par Fermat. Comme $29 = 4 \\times 6 + 5$ :\n' +
        '$$\n' +
        '19^{29} \\equiv 5^{29} = (5^6)^4 \\times 5^5 \\equiv 5^5 \\pmod{7}.\n' +
        '$$\n' +
        'Or $5^2 = 25 \\equiv 4 \\pmod{7}$, $5^4 \\equiv 16 \\equiv 2 \\pmod{7}$, donc $5^5 \\equiv 2 \\times 5 = 10 \\equiv 3 \\pmod{7}$.\n' +
        '- *Modulo $13$ :* $19 = 13 + 6 \\equiv 6 \\pmod{13}$, et $6^{12} \\equiv 1 \\pmod{13}$ par Fermat. Comme $29 = 2 \\times 12 + 5$ :\n' +
        '$$\n' +
        '19^{29} \\equiv 6^{29} = (6^{12})^2 \\times 6^5 \\equiv 6^5 \\pmod{13}.\n' +
        '$$\n' +
        'Or $6^2 = 36 \\equiv -3 \\pmod{13}$, $6^4 \\equiv 9 \\pmod{13}$, donc $6^5 \\equiv 54 = 4 \\times 13 + 2 \\equiv 2 \\pmod{13}$.\n\n' +
        'b) Le message clair $M\'$ vérifie le système :\n' +
        '$$\n' +
        '\\begin{cases} M\' \\equiv 3 \\pmod{7} \\\\ M\' \\equiv 2 \\pmod{13} \\end{cases}\n' +
        '$$\n' +
        'La seconde congruence s’écrit $M\' = 2 + 13k$ ($k \\in \\mathbb{Z}$). Reportons dans la première :\n' +
        '$$\n' +
        '2 + 13k \\equiv 3 \\pmod{7} \\iff -k \\equiv 1 \\pmod{7} \\iff k \\equiv 6 \\pmod{7}\n' +
        '$$\n' +
        '(puisque $13 \\equiv -1 \\pmod{7}$). D’où $M\' \\equiv 2 + 13 \\times 6 = 80 \\pmod{91}$, soit **$M\' = 80$**.\n' +
        '*Vérification :* $80 \\equiv -11 \\pmod{91}$ ; $(-11)^2 = 121 \\equiv 30$, $(-11)^4 \\equiv 900 = 9 \\times 91 + 81 \\equiv -10$, donc $80^5 \\equiv (-10) \\times (-11) = 110 = 91 + 19 \\equiv 19 \\pmod{91}$ !\n\n' +
        '**4. Faille de sécurité si $\\varphi(N)$ est connu**\n\n' +
        'On connaît le produit $P = pq = N$ et, en développant $\\varphi(N) = (p - 1)(q - 1) = pq - (p + q) + 1$, on obtient immédiatement la somme :\n' +
        '$$\n' +
        'S = p + q = N - \\varphi(N) + 1.\n' +
        '$$\n' +
        'Les deux entiers $p$ et $q$ sont donc les deux racines de l’équation du second degré :\n' +
        '$$\n' +
        'X^2 - S X + P = 0 \\iff X^2 - (N - \\varphi(N) + 1)X + N = 0.\n' +
        '$$\n' +
        '*Application à $N = 91$ et $\\varphi(N) = 72$ :* $S = 91 - 72 + 1 = 20$, d’où $X^2 - 20X + 91 = 0$.\n' +
        'Le discriminant vaut $\\Delta = 20^2 - 4 \\times 91 = 400 - 364 = 36 = 6^2$, ce qui restitue instantanément :\n' +
        '$$\n' +
        'p = \\frac{20 - 6}{2} = 7 \\qquad \\text{et} \\qquad q = \\frac{20 + 6}{2} = 13.\n' +
        '$$\n' +
        'Connaître $\\varphi(N)$ est donc mathématiquement équivalent à savoir factoriser $N$.',
      agregNote:
        'La méthode CRT-RSA de la question 3 est véritablement celle implémentée dans OpenSSL et nos cartes bancaires : déchiffrer séparément modulo $p$ et modulo $q$ (de taille moitié moindre en bits) divise par environ $4$ le temps de calcul, tout en restant rigoureusement équivalent par le théorème des restes chinois !'
    },
    {
      id: 'ex-exp-6-9',
      level: 'tle-exp',
      chapterId: 'exp-6',
      title: 'Théorème de Wilson et nombres de Fermat deux à deux premiers entre eux (Défi Majorant)',
      difficulty: 4,
      duration: '35 min',
      tags: ['Théorème de Wilson', 'Nombres de Fermat', 'Infinité des premiers', 'Passerelle MPSI'],
      statement:
        '**Partie A — Théorème de Wilson : $(p - 1)! \\equiv -1 \\pmod{p}$**\n' +
        '1. Pour chacun des nombres premiers $p = 5$, $p = 7$ et $p = 11$, regrouper les entiers de $\\{2, \\dots, p - 2\\}$ par paires d’inverses modulo $p$ (couples $\\{a, b\\}$ tels que $ab \\equiv 1 \\pmod{p}$), puis en déduire directement que $(p - 1)! \\equiv -1 \\pmod{p}$.\n\n' +
        '2. *Réciproque du théorème de Wilson :* soit $n \\ge 4$ un entier **composé**. Démontrer que $(n - 1)! \\not\\equiv -1 \\pmod{n}$.\n\n' +
        '**Partie B — Nombres de Fermat $F_n = 2^{2^n} + 1$ et preuve de Goldbach**\n' +
        'Pour tout entier naturel $n \\in \\mathbb{N}$, on définit le $n$-ième **nombre de Fermat** par $F_n = 2^{2^n} + 1$.\n\n' +
        '3. Calculer $F_0, F_1, F_2, F_3$ et $F_4$. *(Fermat conjectura en 1650 que tous les $F_n$ étaient premiers, mais Euler démontra en 1732 que $F_5 = 2^{32} + 1 = 641 \\times 6\\,700\\,417$ est composé !)*\n\n' +
        '4. Démontrer par récurrence que pour tout entier $n \\ge 1$ :\n' +
        '$$\n' +
        'F_0 F_1 \\cdots F_{n-1} = F_n - 2.\n' +
        '$$\n\n' +
        '5. En déduire que les nombres de Fermat sont **deux à deux premiers entre eux**, c’est-à-dire que pour tous entiers naturels $m < n$, $\\operatorname{PGCD}(F_m, F_n) = 1$.\n\n' +
        '6. Conclure en donnant la démonstration de Goldbach (1730) de l’infinité de l’ensemble des nombres premiers.',
      hints: [
        'Pour la question 2, écrire que $n$ possède un diviseur $d$ tel que $1 < d < n$. Alors $d$ est l’un des facteurs du produit $(n - 1)!$, donc $d \\mid (n - 1)!$ ; que se passe-t-il si l’on suppose $(n - 1)! \\equiv -1 \\pmod{n}$ ?',
        'Pour l’hérédité de la question 4, utiliser l’identité remarquable $(a - 1)(a + 1) = a^2 - 1$ avec $a = 2^{2^n}$ ! Pour la question 5, si $d$ divise $F_m$ et $F_n$ ($m < n$), alors $d$ divise $F_n - 2$ et $F_n$, donc $d$ divise $2$...'
      ],
      solution:
        '**Partie A — Théorème de Wilson**\n\n' +
        '**1. Vérification par appariement d’inverses pour $p = 5, 7, 11$**\n\n' +
        'Remarquons que dans tous les cas, $1$ et $p - 1 \\equiv -1 \\pmod{p}$ sont leurs propres inverses modulo $p$, tandis que les éléments de $\\{2, \\dots, p - 2\\}$ s’apparient en couples d’inverses distincts :\n' +
        '- *Pour $p = 5$ :* $2 \\times 3 = 6 \\equiv 1 \\pmod{5}$, d’où :\n' +
        '$$\n' +
        '4! = 1 \\times (2 \\times 3) \\times 4 \\equiv 1 \\times 1 \\times (-1) = -1 \\pmod{5}.\n' +
        '$$\n' +
        '- *Pour $p = 7$ :* $2 \\times 4 = 8 \\equiv 1 \\pmod{7}$ et $3 \\times 5 = 15 \\equiv 1 \\pmod{7}$, d’où :\n' +
        '$$\n' +
        '6! = 1 \\times (2 \\times 4) \\times (3 \\times 5) \\times 6 \\equiv 1 \\times 1 \\times 1 \\times (-1) = -1 \\pmod{7}.\n' +
        '$$\n' +
        '- *Pour $p = 11$ :* on regroupe les $8$ entiers de $\\{2, \\dots, 9\\}$ en $4$ paires :\n' +
        '$2 \\times 6 = 12 \\equiv 1$, $3 \\times 4 = 12 \\equiv 1$, $5 \\times 9 = 45 \\equiv 1$ et $7 \\times 8 = 56 \\equiv 1 \\pmod{11}$. D’où :\n' +
        '$$\n' +
        '10! = 1 \\times (2 \\times 6)(3 \\times 4)(5 \\times 9)(7 \\times 8) \\times 10 \\equiv 1 \\times 1^4 \\times (-1) = -1 \\pmod{11}.\n' +
        '$$\n\n' +
        '**2. Réciproque pour $n \\ge 4$ composé**\n\n' +
        'Puisque $n \\ge 4$ est composé, il existe un diviseur $d$ de $n$ tel que $2 \\le d \\le n - 1$.\n' +
        'Supposons par l’absurde que $(n - 1)! \\equiv -1 \\pmod{n}$, c’est-à-dire $n \\mid ((n - 1)! + 1)$.\n' +
        'Comme $d \\mid n$, par transitivité de la divisibilité, on a $d \\mid ((n - 1)! + 1)$.\n' +
        'Or, comme $1 < d \\le n - 1$, l’entier $d$ apparaît parmi les facteurs du produit $(n - 1)! = 1 \\times 2 \\times \\cdots \\times (n - 1)$, donc $d \\mid (n - 1)!$.\n' +
        'Ainsi $d$ divise la différence $((n - 1)! + 1) - (n - 1)! = 1$, ce qui est absurde car $d \\ge 2$.\n' +
        'Par conséquent, $(n - 1)! \\not\\equiv -1 \\pmod{n}$.\n\n' +
        '**Partie B — Nombres de Fermat et preuve de Goldbach**\n\n' +
        '**3. Premières valeurs des nombres de Fermat**\n\n' +
        '$$\n' +
        'F_0 = 2^1 + 1 = 3, \\quad F_1 = 2^2 + 1 = 5, \\quad F_2 = 2^4 + 1 = 17, \\quad F_3 = 2^8 + 1 = 257, \\quad F_4 = 2^{16} + 1 = 65\\,537.\n' +
        '$$\n\n' +
        '**4. Identité de Goldbach par récurrence**\n\n' +
        'Démontrons par récurrence sur $n \\ge 1$ la propriété $\\mathcal{P}(n)$ : « $F_0 F_1 \\cdots F_{n-1} = F_n - 2$ ».\n' +
        '- *Initialisation ($n = 1$) :* $F_0 = 3$ et $F_1 - 2 = 5 - 2 = 3$. Vrai.\n' +
        '- *Hérédité :* supposons $\\mathcal{P}(n)$ vraie pour un rang $n \\ge 1$. Multiplions les deux membres par $F_n$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'F_0 F_1 \\cdots F_{n-1} F_n &= (F_n - 2) F_n = \\left(2^{2^n} - 1\\right)\\left(2^{2^n} + 1\\right) \\\\\n' +
        '&= \\left(2^{2^n}\\right)^2 - 1 = 2^{2 \\cdot 2^n} - 1 = 2^{2^{n+1}} - 1 = F_{n+1} - 2.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Donc $\\mathcal{P}(n + 1)$ est vraie. Par récurrence, l’identité est démontrée pour tout $n \\ge 1$.\n\n' +
        '**5. Nombres de Fermat deux à deux premiers entre eux**\n\n' +
        'Soient $m, n \\in \\mathbb{N}$ tels que $m < n$, et posons $d = \\operatorname{PGCD}(F_m, F_n) \\ge 1$.\n' +
        'Puisque $m \\le n - 1$, $F_m$ est l’un des facteurs du produit $F_0 F_1 \\cdots F_{n-1} = F_n - 2$.\n' +
        'Comme $d \\mid F_m$, on a $d \\mid (F_n - 2)$. Par ailleurs $d \\mid F_n$, donc $d$ divise la différence :\n' +
        '$$\n' +
        'F_n - (F_n - 2) = 2.\n' +
        '$$\n' +
        'Les seuls diviseurs positifs de $2$ sont $1$ et $2$, donc $d \\in \\{1, 2\\}$.\n' +
        'Or, pour tout $n \\in \\mathbb{N}$, $2^{2^n}$ est pair (car $2^n \\ge 1$), donc $F_n = 2^{2^n} + 1$ est **impair** : $2$ ne divise pas $F_n$.\n' +
        'On conclut nécessairement $d = 1$, soit **$\\operatorname{PGCD}(F_m, F_n) = 1$**.\n\n' +
        '**6. Preuve de Goldbach de l’infinité des nombres premiers**\n\n' +
        'Pour chaque entier naturel $n \\in \\mathbb{N}$, on a $F_n \\ge 3 > 1$, donc $F_n$ admet au moins un diviseur premier que l’on choisit et note $p_n$.\n' +
        'Pour tous $m < n$, si l’on avait $p_m = p_n$, ce nombre premier diviserait à la fois $F_m$ et $F_n$, ce qui contredirait $\\operatorname{PGCD}(F_m, F_n) = 1$.\n' +
        'Ainsi la suite $(p_n)_{n \\in \\mathbb{N}}$ est une suite infinie de nombres premiers **deux à deux distincts** : l’ensemble des nombres premiers est donc infini !',
      agregNote:
        'Le théorème de Wilson donne une caractérisation *théorique* exacte de la primalité ($n \\ge 2$ est premier $\\iff (n-1)! \\equiv -1 \\pmod{n}$), mais parfaitement inutilisable en pratique (calculer $(n-1)!$ coûte $O(n)$ opérations contre $O(\\sqrt{n})$ pour les divisions naïves !). Quant aux nombres de Fermat, on ignore toujours aujourd’hui s’il existe un seul nombre de Fermat premier au-delà de $F_4 = 65\\,537$ !'
    },

    // =========================================================================
    // EXP-7 : Calcul matriciel, inversion & puissances
    //         (6 exercices : ex-exp-7-4 à ex-exp-7-9)
    // =========================================================================
    {
      id: 'ex-exp-7-4',
      level: 'tle-exp',
      chapterId: 'exp-7',
      title: 'Gammes de produits matriciels, non-commutativité et commutant d’une matrice',
      difficulty: 1,
      duration: '15 min',
      tags: ['Matrices', 'Produit matriciel', 'Commutant'],
      statement:
        '1. On considère les deux matrices carrées d’ordre $2$ :\n' +
        '$$\n' +
        'U = \\begin{pmatrix} 1 & 2 \\\\ -1 & 3 \\end{pmatrix} \\qquad \\text{et} \\qquad V = \\begin{pmatrix} 2 & -1 \\\\ 0 & 4 \\end{pmatrix}.\n' +
        '$$\n' +
        'a) Calculer $UV$ et $VU$. Les matrices $U$ et $V$ commutent-elles ?\n' +
        'b) Calculer $(U + V)^2$ et $U^2 + 2UV + V^2$, puis expliquer pourquoi ces deux matrices diffèrent. Quelle identité générale remplace $(U + V)^2 = U^2 + 2UV + V^2$ ?\n\n' +
        '2. On considère désormais la matrice $A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 3 \\end{pmatrix}$.\n' +
        'Déterminer l’ensemble $\\mathcal{C}(A)$ de toutes les matrices $M = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\in \\mathcal{M}_2(\\mathbb{R})$ qui commutent avec $A$, c’est-à-dire vérifiant $AM = MA$.\n\n' +
        '3. Montrer que toute matrice $M \\in \\mathcal{C}(A)$ s’écrit de manière unique comme combinaison linéaire de $I_2$ et de $A$ : $M = \\alpha I_2 + \\beta A$ ($\\alpha, \\beta \\in \\mathbb{R}$). En déduire que deux matrices quelconques de $\\mathcal{C}(A)$ commutent entre elles.',
      hints: [
        'Dans le produit matriciel, $(U + V)^2 = (U + V)(U + V) = U^2 + UV + VU + V^2$ : on ne peut regrouper $UV + VU$ en $2UV$ que lorsque $UV = VU$ !',
        'Pour la question 2, calculer explicitement $AM$ et $MA$ en fonction de $a, b, c, d$, puis identifier coefficient par coefficient pour obtenir un système linéaire de $4$ équations.'
      ],
      solution:
        '**1. Produits $UV$, $VU$ et piège de l’identité remarquable**\n\n' +
        'a) Calculons les deux produits :\n' +
        '$$\n' +
        'UV = \\begin{pmatrix} 1 & 2 \\\\ -1 & 3 \\end{pmatrix}\\begin{pmatrix} 2 & -1 \\\\ 0 & 4 \\end{pmatrix} = \\begin{pmatrix} 2 & 7 \\\\ -2 & 13 \\end{pmatrix},\n' +
        '$$\n' +
        '$$\n' +
        'VU = \\begin{pmatrix} 2 & -1 \\\\ 0 & 4 \\end{pmatrix}\\begin{pmatrix} 1 & 2 \\\\ -1 & 3 \\end{pmatrix} = \\begin{pmatrix} 3 & 1 \\\\ -4 & 12 \\end{pmatrix}.\n' +
        '$$\n' +
        'Comme $UV \\neq VU$, les matrices $U$ et $V$ ne commutent pas.\n\n' +
        'b) On a $U + V = \\begin{pmatrix} 3 & 1 \\\\ -1 & 7 \\end{pmatrix}$, d’où :\n' +
        '$$\n' +
        '(U + V)^2 = \\begin{pmatrix} 3 & 1 \\\\ -1 & 7 \\end{pmatrix}\\begin{pmatrix} 3 & 1 \\\\ -1 & 7 \\end{pmatrix} = \\begin{pmatrix} 8 & 10 \\\\ -10 & 48 \\end{pmatrix}.\n' +
        '$$\n' +
        'Par ailleurs :\n' +
        '$$\n' +
        'U^2 = \\begin{pmatrix} -1 & 8 \\\\ -4 & 7 \\end{pmatrix}, \\qquad V^2 = \\begin{pmatrix} 4 & -6 \\\\ 0 & 16 \\end{pmatrix},\n' +
        '$$\n' +
        'donc :\n' +
        '$$\n' +
        'U^2 + 2UV + V^2 = \\begin{pmatrix} -1 & 8 \\\\ -4 & 7 \\end{pmatrix} + \\begin{pmatrix} 4 & 14 \\\\ -4 & 26 \\end{pmatrix} + \\begin{pmatrix} 4 & -6 \\\\ 0 & 16 \\end{pmatrix} = \\begin{pmatrix} 7 & 16 \\\\ -8 & 49 \\end{pmatrix} \\neq (U + V)^2.\n' +
        '$$\n' +
        'La formule exacte en calcul matriciel (par distributivité) est :\n' +
        '$$\n' +
        '(U + V)^2 = U^2 + UV + VU + V^2\n' +
        '$$\n' +
        '(on vérifie bien $\\begin{pmatrix} -1 & 8 \\\\ -4 & 7 \\end{pmatrix} + \\begin{pmatrix} 2 & 7 \\\\ -2 & 13 \\end{pmatrix} + \\begin{pmatrix} 3 & 1 \\\\ -4 & 12 \\end{pmatrix} + \\begin{pmatrix} 4 & -6 \\\\ 0 & 16 \\end{pmatrix} = \\begin{pmatrix} 8 & 10 \\\\ -10 & 48 \\end{pmatrix}$).\n\n' +
        '**2. Commutant $\\mathcal{C}(A)$ de $A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 3 \\end{pmatrix}$**\n\n' +
        'Soit $M = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} \\in \\mathcal{M}_2(\\mathbb{R})$. Calculons $AM$ et $MA$ :\n' +
        '$$\n' +
        'AM = \\begin{pmatrix} 1 & 2 \\\\ 0 & 3 \\end{pmatrix}\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = \\begin{pmatrix} a + 2c & b + 2d \\\\ 3c & 3d \\end{pmatrix},\n' +
        '$$\n' +
        '$$\n' +
        'MA = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}\\begin{pmatrix} 1 & 2 \\\\ 0 & 3 \\end{pmatrix} = \\begin{pmatrix} a & 2a + 3b \\\\ c & 2c + 3d \\end{pmatrix}.\n' +
        '$$\n' +
        'Par identification des quatre coefficients :\n' +
        '$$\n' +
        'AM = MA \\iff \\begin{cases} a + 2c = a \\\\ b + 2d = 2a + 3b \\\\ 3c = c \\\\ 3d = 2c + 3d \\end{cases} \\iff \\begin{cases} c = 0 \\\\ 2d - 2a = 2b \\end{cases} \\iff \\begin{cases} c = 0 \\\\ d = a + b \\end{cases}\n' +
        '$$\n' +
        'L’ensemble des matrices commutant avec $A$ est donc :\n' +
        '$$\n' +
        '\\mathcal{C}(A) = \\left\\{ \\begin{pmatrix} a & b \\\\ 0 & a + b \\end{pmatrix} \\;\\middle|\\; (a, b) \\in \\mathbb{R}^2 \\right\\}.\n' +
        '$$\n\n' +
        '**3. Expression comme combinaison linéaire $\\alpha I_2 + \\beta A$**\n\n' +
        'Pour toute matrice $M = \\begin{pmatrix} a & b \\\\ 0 & a + b \\end{pmatrix} \\in \\mathcal{C}(A)$, cherchons $\\alpha, \\beta \\in \\mathbb{R}$ tels que :\n' +
        '$$\n' +
        '\\alpha I_2 + \\beta A = \\begin{pmatrix} \\alpha + \\beta & 2\\beta \\\\ 0 & \\alpha + 3\\beta \\end{pmatrix} = \\begin{pmatrix} a & b \\\\ 0 & a + b \\end{pmatrix}.\n' +
        '$$\n' +
        'Ceci équivaut à $2\\beta = b$ (soit $\\beta = \\dfrac{b}{2}$) et $\\alpha = a - \\beta = a - \\dfrac{b}{2}$ ; la dernière équation $\\alpha + 3\\beta = a - \\dfrac{b}{2} + \\dfrac{3b}{2} = a + b$ est automatiquement satisfaite !\n' +
        'Ainsi, $\\mathcal{C}(A) = \\{\\alpha I_2 + \\beta A \\mid (\\alpha, \\beta) \\in \\mathbb{R}^2\\}$.\n' +
        'Enfin, soient $M_1 = \\alpha_1 I_2 + \\beta_1 A$ et $M_2 = \\alpha_2 I_2 + \\beta_2 A$ deux éléments de $\\mathcal{C}(A)$. En développant :\n' +
        '$$\n' +
        'M_1 M_2 = \\alpha_1 \\alpha_2 I_2 + (\\alpha_1 \\beta_2 + \\beta_1 \\alpha_2) A + \\beta_1 \\beta_2 A^2 = M_2 M_1,\n' +
        '$$\n' +
        'car $I_2$ et $A$ commutent entre elles. Donc toutes les matrices de $\\mathcal{C}(A)$ commutent deux à deux !',
      agregNote:
        'En algèbre linéaire de CPGE, le résultat de la question 3 ($\\mathcal{C}(A) = \\mathbb{R}[A]$) est vrai pour toute matrice $2 \\times 2$ non scalaire ($A \\neq \\lambda I_2$). Retenez le réflexe fondamental : dès qu’un exercice demande d’appliquer $(B + C)^n$ ou $B^2 - C^2 = (B - C)(B + C)$ à des matrices, il est IMPÉRATIF de vérifier d’abord que $BC = CB$ !'
    },
    {
      id: 'ex-exp-7-5',
      level: 'tle-exp',
      chapterId: 'exp-7',
      title: 'Polynôme annulateur $A^2 - 3A + 2I_2 = O_2$ : inversion et calcul de $A^n$ ($n \\in \\mathbb{Z}$)',
      difficulty: 2,
      duration: '20 min',
      tags: ['Polynôme annulateur', 'Inverse', 'Puissances de matrices'],
      statement:
        'On considère la matrice $A = \\begin{pmatrix} 5 & -6 \\\\ 2 & -2 \\end{pmatrix}$.\n\n' +
        '1. Calculer $A^2$ et vérifier que $A^2 - 3A + 2I_2 = O_2$.\n\n' +
        '2. **Inversion par polynôme annulateur :** à partir de la relation précédente (et **sans** utiliser la formule du déterminant), démontrer que $A$ est inversible, exprimer $A^{-1}$ en fonction de $A$ et $I_2$, puis écrire explicitement les coefficients de $A^{-1}$.\n\n' +
        '3. **Calcul de $A^n$ par division euclidienne de $X^n$ :** pour tout $n \\in \\mathbb{N}$, la division euclidienne du polynôme $X^n$ par $P(X) = X^2 - 3X + 2 = (X - 1)(X - 2)$ s’écrit :\n' +
        '$$\n' +
        'X^n = (X - 1)(X - 2)Q_n(X) + a_n X + b_n.\n' +
        '$$\n' +
        'a) Déterminer $a_n$ et $b_n$ en évaluant cette égalité en $X = 1$ et en $X = 2$.\n' +
        'b) Démontrer par récurrence que pour tout $n \\in \\mathbb{N}$, $A^n = a_n A + b_n I_2$, et expliciter les quatre coefficients de $A^n$.\n\n' +
        '4. Vérifier que la formule obtenue à la question 3 reste encore exacte pour $n = -1$ (en la comparant à $A^{-1}$), et expliquer pourquoi elle demeure valable pour tout entier relatif $n \\in \\mathbb{Z}$.',
      hints: [
        'Pour la question 2, réécrire $A^2 - 3A + 2I_2 = O_2$ sous la forme $A(3I_2 - A) = 2I_2$, puis diviser par $2$ !',
        'Pour la question 4, montrer que $A^{-1}$ vérifie elle aussi un polynôme annulateur (en multipliant $A^2 - 3A + 2I_2 = O_2$ par $(A^{-1})^2$), ou bien vérifier que $A \\cdot \\left((2^{-1} - 1)A + (2 - 2^{-1})I_2\\right) = I_2$ !'
      ],
      solution:
        '**1. Vérification du polynôme annulateur**\n\n' +
        'Calculons $A^2$ :\n' +
        '$$\n' +
        'A^2 = \\begin{pmatrix} 5 & -6 \\\\ 2 & -2 \\end{pmatrix}\\begin{pmatrix} 5 & -6 \\\\ 2 & -2 \\end{pmatrix} = \\begin{pmatrix} 25 - 12 & -30 + 12 \\\\ 10 - 4 & -12 + 4 \\end{pmatrix} = \\begin{pmatrix} 13 & -18 \\\\ 6 & -8 \\end{pmatrix}.\n' +
        '$$\n' +
        'Or :\n' +
        '$$\n' +
        '3A - 2I_2 = \\begin{pmatrix} 15 & -18 \\\\ 6 & -6 \\end{pmatrix} - \\begin{pmatrix} 2 & 0 \\\\ 0 & 2 \\end{pmatrix} = \\begin{pmatrix} 13 & -18 \\\\ 6 & -8 \\end{pmatrix} = A^2.\n' +
        '$$\n' +
        'On a donc bien $A^2 - 3A + 2I_2 = O_2$.\n\n' +
        '**2. Calcul de $A^{-1}$ à partir du polynôme annulateur**\n\n' +
        'L’égalité $A^2 - 3A + 2I_2 = O_2$ se réécrit :\n' +
        '$$\n' +
        '3A - A^2 = 2I_2 \\iff A \\cdot \\left(\\frac{1}{2}(3I_2 - A)\\right) = \\left(\\frac{1}{2}(3I_2 - A)\\right) \\cdot A = I_2.\n' +
        '$$\n' +
        'Ceci prouve immédiatement que $A$ est inversible et que :\n' +
        '$$\n' +
        'A^{-1} = \\frac{1}{2}(3I_2 - A) = \\frac{1}{2}\\begin{pmatrix} 3 - 5 & 6 \\\\ -2 & 3 - (-2) \\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix} -2 & 6 \\\\ -2 & 5 \\end{pmatrix} = \\begin{pmatrix} -1 & 3 \\\\ -1 & \\frac{5}{2} \\end{pmatrix}.\n' +
        '$$\n' +
        '*(Vérification : $A A^{-1} = \\begin{pmatrix} -5 + 6 & 15 - 15 \\\\ -2 + 2 & 6 - 5 \\end{pmatrix} = I_2$.)*\n\n' +
        '**3. Calcul de $A^n$ pour tout $n \\in \\mathbb{N}$**\n\n' +
        'a) En évaluant $X^n = (X - 1)(X - 2)Q_n(X) + a_n X + b_n$ en $X = 1$ puis en $X = 2$ :\n' +
        '$$\n' +
        '\\begin{cases} a_n + b_n = 1 \\\\ 2a_n + b_n = 2^n \\end{cases} \\iff \\begin{cases} a_n = 2^n - 1 \\\\ b_n = 2 - 2^n \\end{cases}\n' +
        '$$\n\n' +
        'b) Démontrons par récurrence sur $n \\in \\mathbb{N}$ la propriété $\\mathcal{P}(n)$ : « $A^n = (2^n - 1)A + (2 - 2^n)I_2$ ».\n' +
        '- *Initialisation ($n = 0$) :* $(2^0 - 1)A + (2 - 2^0)I_2 = 0 \\cdot A + I_2 = I_2 = A^0$. Vrai.\n' +
        '- *Hérédité :* supposons $\\mathcal{P}(n)$ vraie pour un rang $n \\in \\mathbb{N}$. Alors, en remplaçant $A^2$ par $3A - 2I_2$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'A^{n+1} &= A \\cdot A^n = (2^n - 1)A^2 + (2 - 2^n)A \\\\\n' +
        '&= (2^n - 1)(3A - 2I_2) + (2 - 2^n)A \\\\\n' +
        '&= (3 \\cdot 2^n - 3 + 2 - 2^n)A + (-2 \\cdot 2^n + 2)I_2 \\\\\n' +
        '&= (2^{n+1} - 1)A + (2 - 2^{n+1})I_2.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Ainsi $\\mathcal{P}(n + 1)$ est vraie. Par récurrence, la formule est établie pour tout $n \\in \\mathbb{N}$.\n' +
        'En développant les coefficients :\n' +
        '$$\n' +
        'A^n = (2^n - 1)\\begin{pmatrix} 5 & -6 \\\\ 2 & -2 \\end{pmatrix} + (2 - 2^n)\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 4 \\cdot 2^n - 3 & 6 - 6 \\cdot 2^n \\\\ 2^{n+1} - 2 & 4 - 3 \\cdot 2^n \\end{pmatrix}.\n' +
        '$$\n' +
        '*(Garde-fou : $n = 1 \\implies \\begin{pmatrix} 5 & -6 \\\\ 2 & -2 \\end{pmatrix} = A$ ; $n = 2 \\implies \\begin{pmatrix} 13 & -18 \\\\ 6 & -8 \\end{pmatrix} = A^2$.)*\n\n' +
        '**4. Extension aux exposants négatifs $n \\in \\mathbb{Z}$**\n\n' +
        'Posons pour tout $n \\in \\mathbb{Z}$ la matrice $M_n = (2^n - 1)A + (2 - 2^n)I_2$.\n' +
        '- Pour $n = -1$, $2^{-1} = \\dfrac{1}{2}$, donc :\n' +
        '$$\n' +
        'M_{-1} = -\\frac{1}{2}A + \\frac{3}{2}I_2 = \\frac{1}{2}(3I_2 - A) = A^{-1} = \\begin{pmatrix} -1 & 3 \\\\ -1 & \\frac{5}{2} \\end{pmatrix}.\n' +
        '$$\n' +
        '- Plus généralement, vérifions par un calcul direct que $M_n \\cdot M_{-n} = I_2$ pour tout $n \\in \\mathbb{N}$ (en utilisant $A^2 = 3A - 2I_2$) :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'M_n M_{-n} &= (2^n - 1)(2^{-n} - 1)A^2 + \\big[(2^n - 1)(2 - 2^{-n}) + (2 - 2^n)(2^{-n} - 1)\\big]A + (2 - 2^n)(2 - 2^{-n})I_2 \\\\\n' +
        '&= (2 - 2^n - 2^{-n})(3A - 2I_2) + (3 \\cdot 2^n + 3 \\cdot 2^{-n} - 6)A + (5 - 2^{n+1} - 2^{1-n})I_2 \\\\\n' +
        '&= 0 \\cdot A + (1) I_2 = I_2.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Donc $A^{-n} = (A^n)^{-1} = M_{-n}$ : la formule explicite de $A^n$ est valable pour **tout entier relatif $n \\in \\mathbb{Z}$** !',
      agregNote:
        'Un seul polynôme annulateur à terme constant non nul ($a_0 \\neq 0$) fournit **simultanément** l’inversibilité, l’expression exacte de $A^{-1}$ comme polynôme en $A$, ET toutes les puissances $A^n$ ($n \\in \\mathbb{Z}$) — même en dimension $3, 4$ ou $n$, là où la formule du déterminant $2 \\times 2$ n’existe plus !'
    },
    {
      id: 'ex-exp-7-6',
      level: 'tle-exp',
      chapterId: 'exp-7',
      title: 'Décomposition $A = \\lambda I_2 + N$ avec $N^2 = O_2$ et binôme de Newton',
      difficulty: 2,
      duration: '20 min',
      tags: ['Matrices', 'Matrice nilpotente', 'Binôme de Newton'],
      statement:
        'On considère la matrice non triangulaire $A = \\begin{pmatrix} 5 & -4 \\\\ 1 & 1 \\end{pmatrix}$.\n\n' +
        '1. On pose $N = A - 3I_2$. Écrire la matrice $N$, puis calculer $N^2$. Que vaut $N^k$ pour tout entier $k \\ge 2$ ?\n\n' +
        '2. Justifier rigoureusement que l’on peut appliquer la formule du binôme de Newton à $A^n = (3I_2 + N)^n$, et en déduire l’expression explicite de $A^n$ pour tout entier naturel $n \\in \\mathbb{N}$.\n\n' +
        '3. En déduire le calcul explicite de $A^2$, $A^3$ et $A^{10}$ (en laissant les puissances de $3$ sous forme factorisée pour $A^{10}$).\n\n' +
        '4. En utilisant $N^2 = O_2$, vérifier que $\\left(\\dfrac{1}{3}I_2 - \\dfrac{1}{9}N\\right) A = I_2$. En déduire $A^{-1}$, puis montrer que pour tout entier $n \\in \\mathbb{N}$, $A^{-n} = 3^{-n} I_2 - n \\cdot 3^{-n-1} N$.',
      hints: [
        'Pour la question 1, calculer $N = \\begin{pmatrix} 2 & -4 \\\\ 1 & -2 \\end{pmatrix}$ puis vérifier directement $N^2 = O_2$.',
        'Pour la question 2, ne jamais oublier d’écrire explicitement : « les matrices $3I_2$ et $N$ commutent car $(3I_2)N = 3N = N(3I_2)$ » avant d’appliquer la formule du binôme !'
      ],
      solution:
        '**1. Étude de la matrice nilpotente $N$**\n\n' +
        'Calculons $N = A - 3I_2$ :\n' +
        '$$\n' +
        'N = \\begin{pmatrix} 5 & -4 \\\\ 1 & 1 \\end{pmatrix} - \\begin{pmatrix} 3 & 0 \\\\ 0 & 3 \\end{pmatrix} = \\begin{pmatrix} 2 & -4 \\\\ 1 & -2 \\end{pmatrix}.\n' +
        '$$\n' +
        'Calculons $N^2$ :\n' +
        '$$\n' +
        'N^2 = \\begin{pmatrix} 2 & -4 \\\\ 1 & -2 \\end{pmatrix}\\begin{pmatrix} 2 & -4 \\\\ 1 & -2 \\end{pmatrix} = \\begin{pmatrix} 4 - 4 & -8 + 8 \\\\ 2 - 2 & -4 + 4 \\end{pmatrix} = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix} = O_2.\n' +
        '$$\n' +
        'Par récurrence immédiate, pour tout entier $k \\ge 2$, $N^k = N^{k-2} N^2 = O_2$ : la matrice $N$ est *nilpotente d’indice $2$*.\n\n' +
        '**2. Calcul de $A^n$ par le binôme de Newton**\n\n' +
        'Les matrices $3I_2$ et $N$ **commutent** (en effet $(3I_2)N = 3N = N(3I_2)$). On peut donc appliquer la formule du binôme de Newton matriciel pour tout $n \\ge 1$ :\n' +
        '$$\n' +
        'A^n = (3I_2 + N)^n = \\sum_{k=0}^{n} \\binom{n}{k} (3I_2)^{n-k} N^k.\n' +
        '$$\n' +
        'Puisque $N^k = O_2$ pour tout $k \\ge 2$, seuls les termes $k = 0$ et $k = 1$ sont non nuls :\n' +
        '$$\n' +
        'A^n = 3^n I_2 + n \\cdot 3^{n-1} N = 3^{n-1}(3I_2 + nN) = 3^{n-1} \\begin{pmatrix} 3 + 2n & -4n \\\\ n & 3 - 2n \\end{pmatrix}.\n' +
        '$$\n' +
        '*Vérification pour $n = 0$ :* $3^{-1}\\begin{pmatrix} 3 & 0 \\\\ 0 & 3 \\end{pmatrix} = I_2 = A^0$. La formule est donc valable pour tout $n \\in \\mathbb{N}$.\n\n' +
        '**3. Applications numériques ($A^2, A^3, A^{10}$)**\n\n' +
        '$$\n' +
        'A^2 = 3\\begin{pmatrix} 7 & -8 \\\\ 2 & -1 \\end{pmatrix} = \\begin{pmatrix} 21 & -24 \\\\ 6 & -3 \\end{pmatrix}, \\qquad A^3 = 9\\begin{pmatrix} 9 & -12 \\\\ 3 & -3 \\end{pmatrix} = \\begin{pmatrix} 81 & -108 \\\\ 27 & -27 \\end{pmatrix},\n' +
        '$$\n' +
        '$$\n' +
        'A^{10} = 3^9 \\begin{pmatrix} 23 & -40 \\\\ 10 & -17 \\end{pmatrix}.\n' +
        '$$\n\n' +
        '**4. Calcul de $A^{-1}$ et de $A^{-n}$**\n\n' +
        'Développons le produit en utilisant $N^2 = O_2$ :\n' +
        '$$\n' +
        '\\left(\\frac{1}{3}I_2 - \\frac{1}{9}N\\right)(3I_2 + N) = I_2 + \\frac{1}{3}N - \\frac{1}{3}N - \\frac{1}{9}N^2 = I_2 - O_2 = I_2.\n' +
        '$$\n' +
        'Donc $A$ est inversible et :\n' +
        '$$\n' +
        'A^{-1} = \\frac{1}{3}I_2 - \\frac{1}{9}N = \\frac{1}{9}\\begin{pmatrix} 1 & 4 \\\\ -1 & 5 \\end{pmatrix}.\n' +
        '$$\n' +
        'Comme $\\dfrac{1}{3}I_2$ et $-\\dfrac{1}{9}N$ commutent et que $\\left(-\\dfrac{1}{9}N\\right)^k = O_2$ pour tout $k \\ge 2$, la formule du binôme de Newton donne pour tout $n \\in \\mathbb{N}$ :\n' +
        '$$\n' +
        'A^{-n} = (A^{-1})^n = \\left(\\frac{1}{3}I_2 - \\frac{1}{9}N\\right)^n = 3^{-n} I_2 + n \\cdot 3^{-(n-1)}\\left(-\\frac{1}{9}N\\right) = 3^{-n} I_2 - n \\cdot 3^{-n-1} N.\n' +
        '$$\n' +
        'On remarque que c’est exactement la formule de la question 2 où l’on a remplacé $n$ par $-n$ !',
      agregNote:
        'Comment deviner le scalaire $\\lambda = 3$ sans qu’il soit donné par l’énoncé ? Pour une matrice $2 \\times 2$ de la forme $\\lambda I_2 + N$ avec $N^2 = O_2$, on a nécessairement $\\operatorname{tr}(A) = 2\\lambda$ et $\\det(A) = \\lambda^2$ : ici $\\operatorname{tr}(A) = 5 + 1 = 6$ et $\\det(A) = 5 - (-4) = 9 = 3^2$, d’où $\\lambda = 3$ ! En CPGE, une telle matrice n’est pas diagonalisable.'
    },
    {
      id: 'ex-exp-7-7',
      level: 'tle-exp',
      chapterId: 'exp-7',
      title: 'Matrices de rotation $R(\\theta)$ : morphisme additif, puissances et lien avec les complexes',
      difficulty: 3,
      duration: '25 min',
      tags: ['Matrices de rotation', 'Trigonométrie', 'Récurrence', 'Nombres complexes'],
      statement:
        'Pour tout réel $\\theta \\in \\mathbb{R}$, on définit la **matrice de rotation d’angle $\\theta$** par :\n' +
        '$$\n' +
        'R(\\theta) = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}.\n' +
        '$$\n' +
        '1. Démontrer que pour tous réels $\\theta$ et $\\theta\'$ :\n' +
        '$$\n' +
        'R(\\theta)\\, R(\\theta\') = R(\\theta + \\theta\').\n' +
        '$$\n' +
        'En déduire que deux matrices de rotation commutent toujours, que $R(\\theta)$ est inversible pour tout $\\theta \\in \\mathbb{R}$, et exprimer $R(\\theta)^{-1}$ à l’aide de $R(-\\theta)$ puis de la transposée $R(\\theta)^T$.\n\n' +
        '2. Démontrer par récurrence que pour tout entier naturel $n \\in \\mathbb{N}$, $R(\\theta)^n = R(n\\theta)$, puis étendre cette formule à tout entier relatif $n \\in \\mathbb{Z}$.\n\n' +
        '3. **Lien avec la géométrie complexe :** dans le plan complexe muni d’un repère orthonormé direct $(O\\,;\\, \\vec{u}, \\vec{v})$, soit $M(x, y)$ un point d’affixe $z = x + iy$, et $M\'(x\', y\')$ le point défini par $\\begin{pmatrix} x\' \\\\ y\' \\end{pmatrix} = R(\\theta)\\begin{pmatrix} x \\\\ y \\end{pmatrix}$.\n' +
        'Montrer que l’affixe $z\' = x\' + iy\'$ de $M\'$ vaut $z\' = \\mathrm{e}^{i\\theta} z$.\n\n' +
        '4. **Application :** calculer exactement $R\\!\\left(\\dfrac{\\pi}{6}\\right)^{2026}$, puis déterminer les coordonnées de l’image du point $A(2, 0)$ par cette matrice.',
      hints: [
        'Pour la question 1, effectuer le produit matriciel $R(\\theta)R(\\theta\')$ et reconnaître les formules d’addition $\\cos(\\theta + \\theta\') = \\cos\\theta\\cos\\theta\' - \\sin\\theta\\sin\\theta\'$ et $\\sin(\\theta + \\theta\') = \\sin\\theta\\cos\\theta\' + \\cos\\theta\\sin\\theta\'$.',
        'Pour la question 4, utiliser $R\\!\\left(\\dfrac{\\pi}{6}\\right)^{2026} = R\\!\\left(\\dfrac{2026\\pi}{6}\\right)$ et réduire l’angle modulo $2\\pi$ (effectuer la division euclidienne de $1013$ par $6$).'
      ],
      solution:
        '**1. Produit de deux matrices de rotation et inverse**\n\n' +
        'Soient $\\theta, \\theta\' \\in \\mathbb{R}$. Calculons le produit $R(\\theta) R(\\theta\')$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'R(\\theta) R(\\theta\') &= \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}\\begin{pmatrix} \\cos\\theta\' & -\\sin\\theta\' \\\\ \\sin\\theta\' & \\cos\\theta\' \\end{pmatrix} \\\\\n' +
        '&= \\begin{pmatrix} \\cos\\theta\\cos\\theta\' - \\sin\\theta\\sin\\theta\' & -(\\cos\\theta\\sin\\theta\' + \\sin\\theta\\cos\\theta\') \\\\ \\sin\\theta\\cos\\theta\' + \\cos\\theta\\sin\\theta\' & -\\sin\\theta\\sin\\theta\' + \\cos\\theta\\cos\\theta\' \\end{pmatrix} \\\\\n' +
        '&= \\begin{pmatrix} \\cos(\\theta + \\theta\') & -\\sin(\\theta + \\theta\') \\\\ \\sin(\\theta + \\theta\') & \\cos(\\theta + \\theta\') \\end{pmatrix} = R(\\theta + \\theta\').\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '- *Commutativité :* $R(\\theta) R(\\theta\') = R(\\theta + \\theta\') = R(\\theta\' + \\theta) = R(\\theta\') R(\\theta)$.\n' +
        '- *Inversibilité :* comme $R(0) = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} = I_2$, on a :\n' +
        '$$\n' +
        'R(\\theta) R(-\\theta) = R(-\\theta) R(\\theta) = R(0) = I_2.\n' +
        '$$\n' +
        'Ainsi $R(\\theta)$ est inversible pour tout $\\theta \\in \\mathbb{R}$, et par parité de $\\cos$ et imparité de $\\sin$ :\n' +
        '$$\n' +
        'R(\\theta)^{-1} = R(-\\theta) = \\begin{pmatrix} \\cos\\theta & \\sin\\theta \\\\ -\\sin\\theta & \\cos\\theta \\end{pmatrix} = R(\\theta)^T.\n' +
        '$$\n\n' +
        '**2. Puissances $R(\\theta)^n = R(n\\theta)$ pour tout $n \\in \\mathbb{Z}$**\n\n' +
        'Démontrons par récurrence sur $n \\in \\mathbb{N}$ la propriété $\\mathcal{P}(n)$ : « $R(\\theta)^n = R(n\\theta)$ ».\n' +
        '- *Initialisation ($n = 0$) :* $R(\\theta)^0 = I_2 = R(0) = R(0 \\cdot \\theta)$. Vrai.\n' +
        '- *Hérédité :* supposons $\\mathcal{P}(n)$ vraie pour un rang $n \\in \\mathbb{N}$. Alors d’après la question 1 :\n' +
        '$$\n' +
        'R(\\theta)^{n+1} = R(\\theta)^n R(\\theta) = R(n\\theta) R(\\theta) = R(n\\theta + \\theta) = R((n + 1)\\theta).\n' +
        '$$\n' +
        'Donc $\\mathcal{P}(n + 1)$ est vraie. Par récurrence, $R(\\theta)^n = R(n\\theta)$ pour tout $n \\in \\mathbb{N}$.\n' +
        '- *Extension à $n < 0$ :* posons $m = -n \\in \\mathbb{N}^*$. Alors :\n' +
        '$$\n' +
        'R(\\theta)^n = \\left(R(\\theta)^{-1}\\right)^m = R(-\\theta)^m = R(-m\\theta) = R(n\\theta).\n' +
        '$$\n' +
        'La formule est donc vraie pour tout $n \\in \\mathbb{Z}$.\n\n' +
        '**3. Lien avec la multiplication par $\\mathrm{e}^{i\\theta}$**\n\n' +
        'De $\\begin{pmatrix} x\' \\\\ y\' \\end{pmatrix} = R(\\theta)\\begin{pmatrix} x \\\\ y \\end{pmatrix}$, on lit $x\' = x\\cos\\theta - y\\sin\\theta$ et $y\' = x\\sin\\theta + y\\cos\\theta$. Or :\n' +
        '$$\n' +
        '\\mathrm{e}^{i\\theta} z = (\\cos\\theta + i\\sin\\theta)(x + iy) = (x\\cos\\theta - y\\sin\\theta) + i(x\\sin\\theta + y\\cos\\theta) = x\' + iy\' = z\'.\n' +
        '$$\n' +
        'L’action matricielle de $R(\\theta)$ sur les coordonnées est donc exactement la rotation vectorielle de centre $O$ et d’angle $\\theta$ (et la formule $R(\\theta)^n = R(n\\theta)$ n’est autre que l’écriture matricielle de la formule de Moivre $(\\mathrm{e}^{i\\theta})^n = \\mathrm{e}^{in\\theta}$ !).\n\n' +
        '**4. Calcul de $R\\!\\left(\\dfrac{\\pi}{6}\\right)^{2026}$ et image de $A(2, 0)$**\n\n' +
        'D’après la question 2 :\n' +
        '$$\n' +
        'R\\!\\left(\\frac{\\pi}{6}\\right)^{2026} = R\\!\\left(\\frac{2026\\pi}{6}\\right) = R\\!\\left(\\frac{1013\\pi}{3}\\right).\n' +
        '$$\n' +
        'Effectuons la division euclidienne de $1013$ par $6$ : $1013 = 6 \\times 168 + 5$ (car $6 \\times 168 = 1008$). Ainsi :\n' +
        '$$\n' +
        '\\frac{1013\\pi}{3} = 168 \\times 2\\pi + \\frac{5\\pi}{3} \\equiv -\\frac{\\pi}{3} \\pmod{2\\pi}.\n' +
        '$$\n' +
        'Comme $\\cos\\!\\left(-\\dfrac{\\pi}{3}\\right) = \\dfrac{1}{2}$ et $\\sin\\!\\left(-\\dfrac{\\pi}{3}\\right) = -\\dfrac{\\sqrt{3}}{2}$, on obtient :\n' +
        '$$\n' +
        'R\\!\\left(\\frac{\\pi}{6}\\right)^{2026} = R\\!\\left(-\\frac{\\pi}{3}\\right) = \\begin{pmatrix} \\frac{1}{2} & \\frac{\\sqrt{3}}{2} \\\\ -\\frac{\\sqrt{3}}{2} & \\frac{1}{2} \\end{pmatrix}.\n' +
        '$$\n' +
        'L’image $A\'(x\', y\')$ de $A(2, 0)$ vérifie :\n' +
        '$$\n' +
        '\\begin{pmatrix} x\' \\\\ y\' \\end{pmatrix} = \\begin{pmatrix} \\frac{1}{2} & \\frac{\\sqrt{3}}{2} \\\\ -\\frac{\\sqrt{3}}{2} & \\frac{1}{2} \\end{pmatrix}\\begin{pmatrix} 2 \\\\ 0 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ -\\sqrt{3} \\end{pmatrix}.\n' +
        '$$\n' +
        'Les coordonnées de l’image de $A$ sont donc **$(1\\,;\\, -\\sqrt{3})$**.',
      agregNote:
        'L’ensemble $\\{R(\\theta) \\mid \\theta \\in \\mathbb{R}\\}$ est le **groupe spécial orthogonal** $SO_2(\\mathbb{R})$, caractérisé par $M^T M = I_2$ et $\\det(M) = 1$. En algèbre de CPGE, la correspondance $a + ib \\mapsto \\begin{pmatrix} a & -b \\\\ b & a \\end{pmatrix}$ fournit même une construction rigoureuse du corps $\\mathbb{C}$ comme sous-algèbre de $\\mathcal{M}_2(\\mathbb{R})$ !'
    },
    {
      id: 'ex-exp-7-8',
      level: 'tle-exp',
      chapterId: 'exp-7',
      title: 'Résolution d’un système linéaire $3 \\times 3$ par inversion matricielle et gestion de stocks',
      difficulty: 3,
      duration: '25 min',
      tags: ['Matrices 3×3', 'Systèmes linéaires', 'Inverse', 'Modélisation'],
      statement:
        'Une entreprise d’aéronautique assemble trois modèles de drones ($D_1$, $D_2$, $D_3$) à partir de trois types de composants : des moteurs, des capteurs optiques et des modules batterie.\n' +
        '- Un drone $D_1$ nécessite $2$ moteurs, $1$ capteur et $1$ batterie ;\n' +
        '- Un drone $D_2$ nécessite $1$ moteur, $2$ capteurs et $1$ batterie ;\n' +
        '- Un drone $D_3$ nécessite $1$ moteur, $3$ capteurs et $2$ batteries.\n\n' +
        'On note $x, y, z$ les nombres respectifs de drones $D_1, D_2, D_3$ fabriqués.\n\n' +
        '1. L’atelier dispose d’un stock exact de $85$ moteurs, $110$ capteurs et $75$ batteries. Traduire l’épuisement complet du stock sous la forme d’un système linéaire $(S)$, puis sous forme matricielle $AX = B$ où $X = \\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix}$.\n\n' +
        '2. On considère la matrice $M = \\begin{pmatrix} 1 & -1 & 1 \\\\ 1 & 3 & -5 \\\\ -1 & -1 & 3 \\end{pmatrix}$. Calculer le produit $AM$, en déduire que $A$ est inversible et préciser l’expression exacte de $A^{-1}$.\n\n' +
        '3. À l’aide de $A^{-1}$, résoudre $AX = B$ et déterminer le plan de production $(x, y, z)$.\n\n' +
        '4. Le mois suivant, deux nouveaux stocks sont envisagés : $B\' = \\begin{pmatrix} 100 \\\\ 130 \\\\ 90 \\end{pmatrix}$ et $B\'\' = \\begin{pmatrix} 80 \\\\ 100 \\\\ 90 \\end{pmatrix}$. En utilisant directement $A^{-1}$, déterminer pour chacun de ces stocks la solution mathématique de $AX = B$ et indiquer si le plan de production correspondant est **industriellement réalisable**.',
      hints: [
        'Attention à la mise en matrice : chaque **ligne** de $A$ correspond à une ressource (moteurs, capteurs, batteries), et chaque **colonne** correspond à un modèle de drone ($D_1, D_2, D_3$) !',
        'Pour une matrice carrée $A$, s’il existe une matrice $M$ telle que $AM = k I_3$ avec $k \\neq 0$, alors $A$ est inversible d’inverse $A^{-1} = \\dfrac{1}{k} M$. Pour la faisabilité industrielle, vérifier que $x, y, z$ sont des **entiers naturels** ($\\ge 0$).'
      ],
      solution:
        '**1. Mise en équation et écriture matricielle**\n\n' +
        'L’épuisement exact des trois stocks se traduit par le système linéaire :\n' +
        '$$\n' +
        '(S) : \\begin{cases} 2x + y + z = 85 \\\\ x + 2y + 3z = 110 \\\\ x + y + 2z = 75 \\end{cases}\n' +
        '$$\n' +
        'Ce système s’écrit $AX = B$ avec :\n' +
        '$$\n' +
        'A = \\begin{pmatrix} 2 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 1 & 2 \\end{pmatrix}, \\qquad X = \\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix}, \\qquad B = \\begin{pmatrix} 85 \\\\ 110 \\\\ 75 \\end{pmatrix}.\n' +
        '$$\n\n' +
        '**2. Calcul de $AM$ et inversion de $A$**\n\n' +
        'Effectuons le produit matriciel $AM$ :\n' +
        '$$\n' +
        'AM = \\begin{pmatrix} 2 & 1 & 1 \\\\ 1 & 2 & 3 \\\\ 1 & 1 & 2 \\end{pmatrix}\\begin{pmatrix} 1 & -1 & 1 \\\\ 1 & 3 & -5 \\\\ -1 & -1 & 3 \\end{pmatrix} = \\begin{pmatrix} 2 + 1 - 1 & -2 + 3 - 1 & 2 - 5 + 3 \\\\ 1 + 2 - 3 & -1 + 6 - 3 & 1 - 10 + 9 \\\\ 1 + 1 - 2 & -1 + 3 - 2 & 1 - 5 + 6 \\end{pmatrix} = \\begin{pmatrix} 2 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 2 \\end{pmatrix} = 2I_3.\n' +
        '$$\n' +
        'Dès lors, $A \\cdot \\left(\\dfrac{1}{2} M\\right) = I_3$. Comme $A$ est une matrice carrée, cela garantit que $A$ est inversible et que son inverse est :\n' +
        '$$\n' +
        'A^{-1} = \\frac{1}{2}M = \\frac{1}{2}\\begin{pmatrix} 1 & -1 & 1 \\\\ 1 & 3 & -5 \\\\ -1 & -1 & 3 \\end{pmatrix}.\n' +
        '$$\n\n' +
        '**3. Résolution de $AX = B$**\n\n' +
        'Puisque $A$ est inversible, $AX = B \\iff X = A^{-1} B$ :\n' +
        '$$\n' +
        'X = \\frac{1}{2}\\begin{pmatrix} 1 & -1 & 1 \\\\ 1 & 3 & -5 \\\\ -1 & -1 & 3 \\end{pmatrix}\\begin{pmatrix} 85 \\\\ 110 \\\\ 75 \\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix} 85 - 110 + 75 \\\\ 85 + 330 - 375 \\\\ -85 - 110 + 225 \\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix} 50 \\\\ 40 \\\\ 30 \\end{pmatrix} = \\begin{pmatrix} 25 \\\\ 20 \\\\ 15 \\end{pmatrix}.\n' +
        '$$\n' +
        '*(Vérification : $2(25) + 20 + 15 = 85$ ; $25 + 2(20) + 3(15) = 110$ ; $25 + 20 + 2(15) = 75$.)*\n' +
        'L’entreprise doit donc fabriquer **$25$ drones $D_1$, $20$ drones $D_2$ et $15$ drones $D_3$**.\n\n' +
        '**4. Étude des nouveaux stocks $B\'$ et $B\'\'$**\n\n' +
        'L’avantage décisif d’avoir calculé $A^{-1}$ une fois pour toutes est qu’un simple produit matrice-vecteur suffit pour tout nouveau stock :\n' +
        '- *Pour $B\' = \\begin{pmatrix} 100 \\\\ 130 \\\\ 90 \\end{pmatrix}$ :*\n' +
        '$$\n' +
        'X\' = A^{-1} B\' = \\frac{1}{2}\\begin{pmatrix} 100 - 130 + 90 \\\\ 100 + 390 - 450 \\\\ -100 - 130 + 270 \\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix} 60 \\\\ 40 \\\\ 40 \\end{pmatrix} = \\begin{pmatrix} 30 \\\\ 20 \\\\ 20 \\end{pmatrix}.\n' +
        '$$\n' +
        'Les trois valeurs sont des entiers naturels : ce plan est **réalisable** ($30$ drones $D_1$, $20$ drones $D_2$ et $20$ drones $D_3$).\n\n' +
        '- *Pour $B\'\' = \\begin{pmatrix} 80 \\\\ 100 \\\\ 90 \\end{pmatrix}$ :*\n' +
        '$$\n' +
        'X\'\' = A^{-1} B\'\' = \\frac{1}{2}\\begin{pmatrix} 80 - 100 + 90 \\\\ 80 + 300 - 450 \\\\ -80 - 100 + 270 \\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix} 70 \\\\ -70 \\\\ 90 \\end{pmatrix} = \\begin{pmatrix} 35 \\\\ -35 \\\\ 45 \\end{pmatrix}.\n' +
        '$$\n' +
        'Bien que le système admette une unique solution mathématique $(35, -35, 45) \\in \\mathbb{R}^3$, on a $y\'\' = -35 < 0$ : il est **industriellement impossible** d’épuiser exactement le stock $B\'\'$ (le stock contient trop de batteries par rapport aux capteurs).',
      agregNote:
        'Un théorème fondamental d’algèbre linéaire (admis en Terminale, démontré en CPGE par le théorème du rang) assure que pour une matrice **carrée** $A$, l’égalité d’un seul côté $AB = I_n$ suffit pour garantir que $BA = I_n$ et que $B = A^{-1}$. Par ailleurs, vérifier la positivité et l’intégrité des solutions dans un problème concret distingue toujours une copie excellente !'
    },
    {
      id: 'ex-exp-7-9',
      level: 'tle-exp',
      chapterId: 'exp-7',
      title: 'Matrice de Fibonacci $F = \\begin{pmatrix} 1 & 1 \\\\ 1 & 0 \\end{pmatrix}$ et identité de Cassini (Défi Majorant)',
      difficulty: 4,
      duration: '35 min',
      tags: ['Fibonacci', 'Identité de Cassini', 'Déterminant', 'Passerelle MPSI'],
      statement:
        'La suite de Fibonacci $(F_n)_{n \\in \\mathbb{N}}$ est définie par $F_0 = 0$, $F_1 = 1$ et, pour tout $n \\in \\mathbb{N}$, $F_{n+2} = F_{n+1} + F_n$. On associe à cette suite la matrice carrée :\n' +
        '$$\n' +
        'F = \\begin{pmatrix} 1 & 1 \\\\ 1 & 0 \\end{pmatrix}.\n' +
        '$$\n' +
        '1. Calculer $F^2, F^3$ et $F^4$. Démontrer par récurrence que pour tout entier $n \\ge 1$ :\n' +
        '$$\n' +
        'F^n = \\begin{pmatrix} F_{n+1} & F_n \\\\ F_n & F_{n-1} \\end{pmatrix}.\n' +
        '$$\n\n' +
        '2. **Identité de Cassini (1680) :**\n' +
        'a) Rappeler (ou vérifier directement sur un produit $2 \\times 2$) que pour toutes matrices $A, B \\in \\mathcal{M}_2(\\mathbb{R})$, $\\det(AB) = \\det(A)\\det(B)$, et en déduire par récurrence que $\\det(F^n) = (\\det F)^n$ pour tout $n \\ge 1$.\n' +
        'b) En déduire l’**identité de Cassini** : pour tout entier $n \\ge 1$,\n' +
        '$$\n' +
        'F_{n+1} F_{n-1} - F_n^2 = (-1)^n.\n' +
        '$$\n' +
        'c) En déduire en deux lignes que deux nombres de Fibonacci consécutifs $F_n$ et $F_{n+1}$ sont toujours premiers entre eux.\n\n' +
        '3. **Identités d’addition et de doublement :** pour tous entiers $m, n \\ge 1$, traduire l’égalité matricielle $F^{m+n} = F^m F^n$ sur les coefficients pour démontrer que :\n' +
        '$$\n' +
        'F_{m+n} = F_m F_{n+1} + F_{m-1} F_n \\qquad \\text{et} \\qquad F_{2n+1} = F_{n+1}^2 + F_n^2.\n' +
        '$$\n\n' +
        '4. Justifier que $F$ est inversible, calculer $F^{-1}$, et expliquer brièvement pourquoi la relation $F^{2k} = (F^k)^2$ permet de calculer $F_{1000}$ en une dizaine de produits de matrices $2 \\times 2$ au lieu de $1000$ additions.',
      hints: [
        'Pour l’hérédité de la question 1, multiplier $F^n$ par $F$ (à gauche ou à droite) et utiliser la relation de récurrence $F_{n+1} + F_n = F_{n+2}$ !',
        'Pour la question 2.c), reconnaître dans $F_{n+1} F_{n-1} - F_n^2 = (-1)^n$ une relation de Bézout entre $F_n$ et $F_{n+1}$ (en multipliant par $(-1)^n$). Pour la question 3, lire le coefficient $(2, 1)$ de $F^{m+n} = F^m F^n$, puis prendre $m = n$ dans le coefficient $(1, 1)$ !'
      ],
      solution:
        '**1. Puissances de la matrice de Fibonacci**\n\n' +
        'Les premiers termes de la suite sont $F_0 = 0, F_1 = 1, F_2 = 1, F_3 = 2, F_4 = 3, F_5 = 5$. Calculons :\n' +
        '$$\n' +
        'F^2 = \\begin{pmatrix} 2 & 1 \\\\ 1 & 1 \\end{pmatrix}, \\qquad F^3 = F^2 F = \\begin{pmatrix} 3 & 2 \\\\ 2 & 1 \\end{pmatrix}, \\qquad F^4 = F^3 F = \\begin{pmatrix} 5 & 3 \\\\ 3 & 2 \\end{pmatrix}.\n' +
        '$$\n' +
        'Démontrons par récurrence sur $n \\ge 1$ la propriété $\\mathcal{P}(n)$ : « $F^n = \\begin{pmatrix} F_{n+1} & F_n \\\\ F_n & F_{n-1} \\end{pmatrix}$ ».\n' +
        '- *Initialisation ($n = 1$) :* $\\begin{pmatrix} F_2 & F_1 \\\\ F_1 & F_0 \\end{pmatrix} = \\begin{pmatrix} 1 & 1 \\\\ 1 & 0 \\end{pmatrix} = F^1$. Vrai.\n' +
        '- *Hérédité :* supposons $\\mathcal{P}(n)$ vraie pour un rang $n \\ge 1$. Alors :\n' +
        '$$\n' +
        'F^{n+1} = F^n F = \\begin{pmatrix} F_{n+1} & F_n \\\\ F_n & F_{n-1} \\end{pmatrix}\\begin{pmatrix} 1 & 1 \\\\ 1 & 0 \\end{pmatrix} = \\begin{pmatrix} F_{n+1} + F_n & F_{n+1} \\\\ F_n + F_{n-1} & F_n \\end{pmatrix} = \\begin{pmatrix} F_{n+2} & F_{n+1} \\\\ F_{n+1} & F_n \\end{pmatrix}.\n' +
        '$$\n' +
        'Donc $\\mathcal{P}(n + 1)$ est vraie. Par récurrence, la formule est démontrée pour tout $n \\ge 1$.\n\n' +
        '**2. Identité de Cassini et primalité de $F_n$ et $F_{n+1}$**\n\n' +
        'a) Soient $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ et $B = \\begin{pmatrix} e & f \\\\ g & h \\end{pmatrix}$. Un développement direct donne :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\det(AB) &= (ae + bg)(cf + dh) - (af + bh)(ce + dg) \\\\\n' +
        '&= aedh + bgcf - afdg - bhce = (ad - bc)(eh - fg) = \\det(A)\\det(B).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Une récurrence immédiate assure $\\det(F^n) = (\\det F)^n$ pour tout $n \\ge 1$.\n\n' +
        'b) Calculons le déterminant des deux membres de $F^n = \\begin{pmatrix} F_{n+1} & F_n \\\\ F_n & F_{n-1} \\end{pmatrix}$ :\n' +
        '- À gauche : $\\det(F) = 1 \\times 0 - 1 \\times 1 = -1$, donc $\\det(F^n) = (-1)^n$.\n' +
        '- À droite : $\\det\\begin{pmatrix} F_{n+1} & F_n \\\\ F_n & F_{n-1} \\end{pmatrix} = F_{n+1} F_{n-1} - F_n^2$.\n' +
        'D’où l’**identité de Cassini** :\n' +
        '$$\n' +
        '\\forall n \\ge 1, \\qquad F_{n+1} F_{n-1} - F_n^2 = (-1)^n.\n' +
        '$$\n\n' +
        'c) En multipliant l’identité de Cassini par $(-1)^n$, on obtient :\n' +
        '$$\n' +
        '\\left((-1)^n F_{n-1}\\right) F_{n+1} + \\left(-(-1)^n F_n\\right) F_n = 1.\n' +
        '$$\n' +
        'D’après le **théorème de Bézout**, $\\operatorname{PGCD}(F_n, F_{n+1}) = 1$ pour tout $n \\ge 1$ (et pour $n = 0$, $\\operatorname{PGCD}(0, 1) = 1$).\n\n' +
        '**3. Formules d’addition et de doublement**\n\n' +
        'Pour tous $m, n \\ge 1$, développons $F^{m+n} = F^m F^n$ :\n' +
        '$$\n' +
        '\\begin{pmatrix} F_{m+n+1} & F_{m+n} \\\\ F_{m+n} & F_{m+n-1} \\end{pmatrix} = \\begin{pmatrix} F_{m+1} & F_m \\\\ F_m & F_{m-1} \\end{pmatrix}\\begin{pmatrix} F_{n+1} & F_n \\\\ F_n & F_{n-1} \\end{pmatrix}.\n' +
        '$$\n' +
        '- En identifiant le coefficient de la ligne $2$, colonne $1$, on lit directement :\n' +
        '$$\n' +
        'F_{m+n} = F_m F_{n+1} + F_{m-1} F_n.\n' +
        '$$\n' +
        '- En posant $m = n$ et en identifiant le coefficient de la ligne $1$, colonne $1$, on obtient :\n' +
        '$$\n' +
        'F_{2n+1} = F_{n+1}^2 + F_n^2.\n' +
        '$$\n' +
        '*(Garde-fou pour $n = 3$ : $F_7 = 13$ et $F_4^2 + F_3^2 = 3^2 + 2^2 = 9 + 4 = 13$.)*\n\n' +
        '**4. Inverse de $F$ et exponentiation rapide**\n\n' +
        'Comme $\\det(F) = -1 \\neq 0$, $F$ est inversible d’inverse :\n' +
        '$$\n' +
        'F^{-1} = \\frac{1}{-1}\\begin{pmatrix} 0 & -1 \\\\ -1 & 1 \\end{pmatrix} = \\begin{pmatrix} 0 & 1 \\\\ 1 & -1 \\end{pmatrix}.\n' +
        '$$\n' +
        'Pour calculer $F_{1000}$, on décompose $1000$ en binaire ($1000 = 512 + 256 + 128 + 64 + 32 + 8$) : on calcule les $9$ carrés successifs $F^2, F^4, F^8, \\dots, F^{512}$ ($9$ produits de matrices $2 \\times 2$), puis on multiplie les $6$ puissances correspondantes ($5$ produits). En seulement **$14$ multiplications de matrices $2 \\times 2$** (complexité logarithmique $O(\\log n)$ au lieu de $O(n)$), on lit $F_{1000}$ sur le coefficient $(1, 2)$ de $F^{1000}$ !',
      agregNote:
        'L’identité de Cassini est à l’origine du célèbre **paradoxe géométrique de Lewis Carroll** (découper un carré $8 \\times 8$ d’aire $64$ pour reconstituer en apparence un rectangle $5 \\times 13$ d’aire $65$ : l’écart d’aire $F_6^2 - F_5 F_7 = 64 - 65 = -1$ se cache dans un losange très fin le long de la diagonale !). En algorithmique (MP2I / NSI), l’exponentiation rapide de $F$ est la méthode de référence pour calculer les grands termes de Fibonacci.'
    },

    // =========================================================================
    // EXP-8 : Théorie des graphes & matrice d’adjacence
    //         (6 exercices : ex-exp-8-4 à ex-exp-8-9)
    // =========================================================================
    {
      id: 'ex-exp-8-4',
      level: 'tle-exp',
      chapterId: 'exp-8',
      title: 'Degrés, lemme des poignées de main et réalisabilité d’une suite de degrés',
      difficulty: 1,
      duration: '15 min',
      tags: ['Graphes', 'Degrés', 'Lemme des poignées de main'],
      statement:
        '1. **Lemme des poignées de main :** démontrer que dans tout graphe simple non orienté $G = (V, E)$, la somme des degrés de tous les sommets est égale au double du nombre d’arêtes :\n' +
        '$$\n' +
        '\\sum_{v \\in V} d(v) = 2|E|.\n' +
        '$$\n' +
        'En déduire rigoureusement que le nombre de sommets de degré impair est nécessairement **pair**.\n\n' +
        '2. Un club organise un tournoi amical de tennis.\n' +
        'a) Est-il possible que $9$ joueurs disputent chacun exactement $3$ matchs ? Justifier.\n' +
        'b) Est-il possible que $8$ joueurs disputent chacun exactement $3$ matchs ? Si oui, combien de matchs auront lieu au total et comment construire explicitement un tel graphe ?\n\n' +
        '3. **Piège classique :** existe-t-il un graphe simple d’ordre $6$ dont la suite des degrés (rangés par ordre décroissant) est :\n' +
        'a) $(5, 4, 3, 2, 1, 0)$ ?\n' +
        'b) $(5, 5, 4, 3, 2, 1)$ ?\n' +
        'Justifier soigneusement chaque réponse !',
      hints: [
        'Pour la question 1, séparer la somme $\\sum_{v \\in V} d(v)$ en deux sommes : celle sur les sommets de degré pair et celle sur les sommets de degré impair.',
        'Pour la question 3.b), attention : la somme des degrés est paire ($20$), donc le lemme des poignées de main ne conclut pas ! Regarder plutôt les deux sommets de degré $5$ dans un graphe simple à $6$ sommets : à combien d’autres sommets sont-ils reliés ?'
      ],
      solution:
        '**1. Lemme des poignées de main et parité des sommets de degré impair**\n\n' +
        'Chaque arête $e = \\{u, v\\} \\in E$ possède exactement deux extrémités distinctes $u$ et $v$ : elle contribue donc pour $+1$ au degré $d(u)$ et pour $+1$ au degré $d(v)$, soit $+2$ au total dans la somme $\\sum_{v \\in V} d(v)$. En sommant sur les $|E|$ arêtes du graphe, on obtient :\n' +
        '$$\n' +
        '\\sum_{v \\in V} d(v) = 2|E|.\n' +
        '$$\n' +
        'Notons $V_{\\text{pair}}$ l’ensemble des sommets de degré pair et $V_{\\text{impair}}$ l’ensemble des sommets de degré impair. On a :\n' +
        '$$\n' +
        '\\sum_{v \\in V_{\\text{impair}}} d(v) = 2|E| - \\sum_{v \\in V_{\\text{pair}}} d(v).\n' +
        '$$\n' +
        'Le membre de droite est une différence de nombres pairs, donc est **pair**. Or, dans le membre de gauche, chaque terme $d(v)$ est impair ($d(v) \\equiv 1 \\pmod{2}$), donc :\n' +
        '$$\n' +
        '\\sum_{v \\in V_{\\text{impair}}} d(v) \\equiv |V_{\\text{impair}}| \\pmod{2}.\n' +
        '$$\n' +
        'Par conséquent, $|V_{\\text{impair}}| \\equiv 0 \\pmod{2}$ : **le nombre de sommets de degré impair est toujours pair**.\n\n' +
        '**2. Tournois de tennis**\n\n' +
        'Modélisons chaque joueur par un sommet et chaque match par une arête (graphe simple car un joueur ne joue pas contre lui-même et deux joueurs se rencontrent au plus une fois).\n' +
        'a) Avec $9$ joueurs disputant chacun $3$ matchs, le graphe posséderait $9$ sommets de degré impair ($3$), ce qui est **impossible** d’après la question 1 (la somme des degrés vaudrait $9 \\times 3 = 27$, nombre impair !).\n' +
        'b) Avec $8$ joueurs disputant chacun $3$ matchs, la somme des degrés vaut $8 \\times 3 = 24$ (pair), ce qui correspond à $\\dfrac{24}{2} = 12$ matchs au total. C’est **possible** : on place les $8$ sommets $S_0, S_1, \\dots, S_7$ sur un octogone régulier (cycle $C_8$, ce qui donne degré $2$ à chacun), puis on ajoute les $4$ grandes diagonales $\\{S_0, S_4\\}$, $\\{S_1, S_5\\}$, $\\{S_2, S_6\\}$ et $\\{S_3, S_7\\}$. Chaque sommet a alors exactement degré $3$ *(le graphe du cube $Q_3$ convient aussi !)*.\n\n' +
        '**3. Réalisabilité de deux suites de degrés à $6$ sommets**\n\n' +
        'a) **$(5, 4, 3, 2, 1, 0)$ : impossible.** Deux arguments indépendants le prouvent :\n' +
        '- *Parité :* la somme des degrés vaut $5 + 4 + 3 + 2 + 1 + 0 = 15$, qui est impaire (impossible par le lemme des poignées de main).\n' +
        '- *Obstruction structurelle :* un sommet de degré $5$ dans un graphe simple à $6$ sommets est relié aux $5$ autres sommets, donc aucun sommet ne peut être de degré $0$ !\n\n' +
        'b) **$(5, 5, 4, 3, 2, 1)$ : impossible (malgré une somme paire égale à $20$ !).**\n' +
        'En effet, supposons par l’absurde qu’un tel graphe simple existe. Il possède deux sommets distincts $u$ et $v$ de degré $5$. Comme le graphe est simple et d’ordre $6$, le sommet $u$ est relié à tous les $5$ autres sommets, et le sommet $v$ est également relié à tous les $5$ autres sommets.\n' +
        'Par conséquent, chacun des $4$ autres sommets est voisin à la fois de $u$ et de $v$, donc possède un degré **au moins égal à $2$** ! Il est donc impossible qu’un sommet soit de degré $1$. Contradiction.',
      agregNote:
        'La question 3.b) illustre un piège classique de logique : avoir une somme de degrés paire est une condition **nécessaire**, mais nullement **suffisante** pour qu’une suite d’entiers soit la suite des degrés d’un graphe simple ! En théorie des graphes (supérieur), le critère nécessaire et suffisant exact s’appelle le théorème d’Erdős–Gallai (ou l’algorithme de Havel–Hakimi).'
    },
    {
      id: 'ex-exp-8-5',
      level: 'tle-exp',
      chapterId: 'exp-8',
      title: 'Graphe complet $K_n$, dénombrement des arêtes et théorème des amis (principe des tiroirs)',
      difficulty: 2,
      duration: '20 min',
      tags: ['Graphe complet', 'Principe des tiroirs', 'Dénombrement'],
      statement:
        '1. Soit $n \\ge 2$ un entier. Dans le **graphe complet $K_n$** (graphe simple à $n$ sommets où toute paire de sommets distincts est reliée par une arête) :\n' +
        'a) Quel est le degré de chaque sommet ?\n' +
        'b) En déduire par **deux méthodes** (lemme des poignées de main, puis dénombrement combinatoire) que le nombre d’arêtes de $K_n$ vaut $\\dfrac{n(n - 1)}{2}$.\n' +
        'c) Combien d’arêtes possède $K_{10}$ ? Pour quelle valeur de $n$ le graphe complet $K_n$ possède-t-il exactement $190$ arêtes ?\n\n' +
        '2. Soit $G$ un graphe simple quelconque à $n$ sommets ($n \\ge 2$). Justifier que pour tout sommet $v$ de $G$, $0 \\le d(v) \\le n - 1$, puis montrer que $G$ ne peut pas posséder **simultanément** un sommet de degré $0$ et un sommet de degré $n - 1$.\n\n' +
        '3. **Théorème du groupe d’amis :** dans une assemblée de $n \\ge 2$ personnes (la relation « connaître » étant symétrique et irréflexive), démontrer à l’aide du **principe des tiroirs** qu’au moins deux personnes ont exactement le même nombre de connaissances dans l’assemblée.\n\n' +
        '4. Pour $n = 4$, construire un graphe simple ayant le nombre maximal possible de degrés distincts (c’est-à-dire $3$ degrés différents parmi les $4$ sommets).',
      hints: [
        'Pour la question 1.c), résoudre l’équation du second degré $\\dfrac{n(n - 1)}{2} = 190$, soit $n^2 - n - 380 = 0$.',
        'Pour la question 3, grâce à la question 2, l’ensemble des degrés effectivement atteints dans $G$ est inclus soit dans $\\{0, 1, \\dots, n - 2\\}$, soit dans $\\{1, 2, \\dots, n - 1\\}$ : combien de valeurs (« tiroirs ») cela représente-t-il au maximum pour $n$ sommets (« chaussettes ») ?'
      ],
      solution:
        '**1. Nombre d’arêtes du graphe complet $K_n$**\n\n' +
        'a) Dans $K_n$, chaque sommet est relié aux $n - 1$ autres sommets (et pas à lui-même), donc tout sommet est de degré $n - 1$.\n\n' +
        'b) Calcul du nombre d’arêtes $|E|$ par deux méthodes :\n' +
        '- *Par le lemme des poignées de main :* $\\displaystyle 2|E| = \\sum_{v \\in V} d(v) = n(n - 1)$, d’où $|E| = \\dfrac{n(n - 1)}{2}$.\n' +
        '- *Par dénombrement combinatoire :* une arête est un sous-ensemble non ordonné de $2$ sommets choisis parmi $n$, donc le nombre d’arêtes est le coefficient binomial $\\binom{n}{2} = \\dfrac{n(n - 1)}{2}$.\n\n' +
        'c) Pour $n = 10$ : $K_{10}$ possède $\\dfrac{10 \\times 9}{2} = 45$ arêtes.\n' +
        'Pour $|E| = 190$, on résout pour $n \\ge 2$ :\n' +
        '$$\n' +
        '\\frac{n(n - 1)}{2} = 190 \\iff n^2 - n - 380 = 0.\n' +
        '$$\n' +
        'Le discriminant vaut $\\Delta = 1 + 1520 = 1521 = 39^2$ (ou l’on remarque directement $20 \\times 19 = 380$). L’unique racine positive est $n = \\dfrac{1 + 39}{2} = 20$. Ainsi **$K_{20}$** possède exactement $190$ arêtes.\n\n' +
        '**2. Encadrement des degrés et incompatibilité entre $0$ et $n - 1$**\n\n' +
        'Le graphe $G$ étant simple (sans boucle ni arête multiple), un sommet $v$ peut être relié au minimum à $0$ autre sommet et au maximum aux $n - 1$ autres sommets, d’où $0 \\le d(v) \\le n - 1$.\n' +
        'Supposons par l’absurde que $G$ possède à la fois un sommet $u$ de degré $n - 1$ et un sommet $w$ de degré $0$. Comme $n \\ge 2$, on a $n - 1 \\ge 1 \\neq 0$, donc $u \\neq w$. Puisque $d(u) = n - 1$, $u$ est relié à **tous** les autres sommets, en particulier à $w$ : ainsi $d(w) \\ge 1$, ce qui contredit $d(w) = 0$.\n' +
        'Il est donc impossible que les valeurs $0$ et $n - 1$ apparaissent simultanément.\n\n' +
        '**3. Preuve du théorème du groupe d’amis par le principe des tiroirs**\n\n' +
        'Modélisons l’assemblée par un graphe simple $G = (V, E)$ d’ordre $|V| = n \\ge 2$, où deux personnes sont reliées par une arête si elles se connaissent. Le nombre de connaissances d’une personne $v$ est son degré $d(v) \\in \\{0, 1, \\dots, n - 1\\}$.\n' +
        'D’après la question 2, les valeurs $0$ et $n - 1$ ne peuvent être atteintes toutes les deux dans $G$. L’application $v \\mapsto d(v)$ prend donc ses valeurs dans un ensemble $F$ qui est :\n' +
        '- soit $F = \\{0, 1, \\dots, n - 2\\}$ (s’il n’y a aucun sommet de degré $n - 1$) ;\n' +
        '- soit $F = \\{1, 2, \\dots, n - 1\\}$ (s’il n’y a aucun sommet de degré $0$).\n\n' +
        'Dans les deux cas, $|F| = n - 1 < n = |V|$. D’après le **principe des tiroirs** (une application d’un ensemble fini de cardinal $n$ vers un ensemble fini de cardinal $n - 1$ ne peut pas être injective), il existe au moins deux sommets distincts $v_1 \\neq v_2$ tels que $d(v_1) = d(v_2)$ : au moins deux personnes ont exactement le même nombre de connaissances !\n\n' +
        '**4. Graphe d’ordre $4$ à $3$ degrés distincts**\n\n' +
        'Prenons $4$ sommets $A, B, C, D$ et les $4$ arêtes $\\{AB, AC, BC, AD\\}$ (un triangle $ABC$ muni d’une arête pendante $AD$). Les degrés sont :\n' +
        '$$\n' +
        'd(A) = 3, \\qquad d(B) = 2, \\qquad d(C) = 2, \\qquad d(D) = 1.\n' +
        '$$\n' +
        'On obtient bien les $3$ valeurs distinctes $\\{1, 2, 3\\}$, avec une seule répétition (le degré $2$).',
      agregNote:
        'Ce théorème est l’illustration la plus élégante du **principe des tiroirs de Dirichlet** en théorie des graphes : il s’énonce en une phrase compréhensible par tous, et son unique subtilité logique réside dans l’exclusion simultanée de $0$ et $n - 1$ qui fait passer le nombre de tiroirs de $n$ à $n - 1$ !'
    },
    {
      id: 'ex-exp-8-6',
      level: 'tle-exp',
      chapterId: 'exp-8',
      title: 'Matrice d’adjacence d’un graphe non orienté : chaînes de longueur 3 et triangles via $\\frac{1}{6}\\mathrm{Tr}(A^3)$',
      difficulty: 2,
      duration: '20 min',
      tags: ['Matrice d’adjacence', 'Chaînes', 'Trace', 'Triangles'],
      statement:
        'On considère le graphe simple non orienté $G$ d’ordre $4$ dont les sommets sont $S_1, S_2, S_3, S_4$ et dont les $5$ arêtes sont :\n' +
        '$$\n' +
        '\\{S_1 S_2,\\; S_1 S_3,\\; S_2 S_3,\\; S_2 S_4,\\; S_3 S_4\\}.\n' +
        '$$\n' +
        '1. Écrire la matrice d’adjacence $A$ du graphe $G$ dans l’ordre $(S_1, S_2, S_3, S_4)$. Pourquoi est-elle symétrique à diagonale nulle ?\n\n' +
        '2. Calculer $A^2$. Vérifier que les coefficients diagonaux $(A^2)_{i,i}$ redonnent exactement les degrés des sommets $S_i$ et expliquer pourquoi.\n\n' +
        '3. Calculer $A^3$.\n' +
        'a) Déterminer le nombre de chaînes de longueur $3$ reliant $S_1$ à $S_4$ et les lister toutes.\n' +
        'b) Déterminer le nombre de chaînes de longueur $3$ reliant $S_1$ à $S_2$ et les lister toutes.\n\n' +
        '4. **Formule du nombre de triangles :**\n' +
        'a) Démontrer que pour tout graphe simple non orienté de matrice d’adjacence $A$, le nombre exact de triangles (cycles de longueur $3$ non orientés) dans le graphe est donné par $\\dfrac{1}{6}\\mathrm{Tr}(A^3)$, où $\\mathrm{Tr}(A^3) = \\sum_{i=1}^{n} (A^3)_{i,i}$ désigne la trace de $A^3$.\n' +
        'b) Appliquer cette formule au graphe $G$ et nommer explicitement tous ses triangles.',
      hints: [
        'Une chaîne de longueur $3$ peut passer plusieurs fois par la même arête ou le même sommet (par exemple $S_1 - S_2 - S_1 - S_2$ est bien une chaîne de longueur $3$ de $S_1$ à $S_2$ !).',
        'Pour la question 4.a), justifier d’abord qu’une chaîne fermée de longueur $3$ ($u - v - w - u$) dans un graphe **sans boucle** passe obligatoirement par $3$ sommets deux à deux distincts, puis compter combien de chaînes fermées orientées correspondent à un même triangle $\\{u, v, w\\}$ ($3$ points de départ $\\times$ $2$ sens de parcours $= 6$).'
      ],
      solution:
        '**1. Matrice d’adjacence $A$**\n\n' +
        'Dans l’ordre $(S_1, S_2, S_3, S_4)$, on place $A_{i,j} = 1$ si $\\{S_i, S_j\\}$ est une arête et $0$ sinon :\n' +
        '$$\n' +
        'A = \\begin{pmatrix} 0 & 1 & 1 & 0 \\\\ 1 & 0 & 1 & 1 \\\\ 1 & 1 & 0 & 1 \\\\ 0 & 1 & 1 & 0 \\end{pmatrix}.\n' +
        '$$\n' +
        '$A$ est symétrique ($A_{i,j} = A_{j,i}$) car le graphe est **non orienté**, et sa diagonale est nulle ($A_{i,i} = 0$) car le graphe est **simple** (sans boucle).\n\n' +
        '**2. Calcul de $A^2$ et interprétation de la diagonale**\n\n' +
        '$$\n' +
        'A^2 = \\begin{pmatrix} 0 & 1 & 1 & 0 \\\\ 1 & 0 & 1 & 1 \\\\ 1 & 1 & 0 & 1 \\\\ 0 & 1 & 1 & 0 \\end{pmatrix}\\begin{pmatrix} 0 & 1 & 1 & 0 \\\\ 1 & 0 & 1 & 1 \\\\ 1 & 1 & 0 & 1 \\\\ 0 & 1 & 1 & 0 \\end{pmatrix} = \\begin{pmatrix} 2 & 1 & 1 & 2 \\\\ 1 & 3 & 2 & 1 \\\\ 1 & 2 & 3 & 1 \\\\ 2 & 1 & 1 & 2 \\end{pmatrix}.\n' +
        '$$\n' +
        'Les coefficients diagonaux de $A^2$ valent $(2, 3, 3, 2)$, ce qui correspond exactement aux degrés $d(S_1) = 2$, $d(S_2) = 3$, $d(S_3) = 3$, $d(S_4) = 2$.\n' +
        '*Explication :* $(A^2)_{i,i} = \\sum_{k=1}^{4} A_{i,k} A_{k,i} = \\sum_{k=1}^{4} A_{i,k}^2 = \\sum_{k=1}^{4} A_{i,k} = d(S_i)$ (combinatoirement, une chaîne fermée de longueur $2$ depuis $S_i$ est un aller-retour $S_i - S_k - S_i$ vers l’un des $d(S_i)$ voisins de $S_i$).\n\n' +
        '**3. Calcul de $A^3$ et chaînes de longueur $3$**\n\n' +
        '$$\n' +
        'A^3 = A^2 A = \\begin{pmatrix} 2 & 1 & 1 & 2 \\\\ 1 & 3 & 2 & 1 \\\\ 1 & 2 & 3 & 1 \\\\ 2 & 1 & 1 & 2 \\end{pmatrix}\\begin{pmatrix} 0 & 1 & 1 & 0 \\\\ 1 & 0 & 1 & 1 \\\\ 1 & 1 & 0 & 1 \\\\ 0 & 1 & 1 & 0 \\end{pmatrix} = \\begin{pmatrix} 2 & 5 & 5 & 2 \\\\ 5 & 4 & 5 & 5 \\\\ 5 & 5 & 4 & 5 \\\\ 2 & 5 & 5 & 2 \\end{pmatrix}.\n' +
        '$$\n' +
        'a) Le nombre de chaînes de longueur $3$ reliant $S_1$ à $S_4$ vaut $(A^3)_{1,4} = 2$. Les voici :\n' +
        '- $S_1 - S_2 - S_3 - S_4$ ;\n' +
        '- $S_1 - S_3 - S_2 - S_4$.\n\n' +
        'b) Le nombre de chaînes de longueur $3$ reliant $S_1$ à $S_2$ vaut $(A^3)_{1,2} = 5$. Les voici :\n' +
        '- $S_1 - S_2 - S_1 - S_2$ ;\n' +
        '- $S_1 - S_2 - S_3 - S_2$ ;\n' +
        '- $S_1 - S_2 - S_4 - S_2$ ;\n' +
        '- $S_1 - S_3 - S_1 - S_2$ ;\n' +
        '- $S_1 - S_3 - S_4 - S_2$.\n\n' +
        '**4. Nombre exact de triangles par $\\dfrac{1}{6}\\mathrm{Tr}(A^3)$**\n\n' +
        'a) Pour chaque sommet $S_i$, le coefficient diagonal $(A^3)_{i,i}$ compte le nombre de chaînes fermées de longueur $3$ partant de $S_i$ et revenant en $S_i$, c’est-à-dire de la forme $S_i - S_j - S_k - S_i$.\n' +
        'Comme le graphe est **simple** (sans boucle), deux sommets consécutifs d’une chaîne sont toujours distincts : on a donc $S_j \\neq S_i$, $S_k \\neq S_j$ et $S_k \\neq S_i$. Les trois sommets $\\{S_i, S_j, S_k\\}$ sont donc nécessairement **deux à deux distincts** et reliés deux à deux : ils forment un triangle du graphe !\n' +
        'Réciproquement, un triangle donné $\\{u, v, w\\}$ engendre exactement **$6$ chaînes fermées de longueur $3$** comptabilisées dans $\\mathrm{Tr}(A^3) = \\sum_{i=1}^{n} (A^3)_{i,i}$ : $3$ choix pour le sommet de départ ($u$, $v$ ou $w$) et $2$ sens de parcours pour chaque sommet de départ (par exemple $u - v - w - u$ et $u - w - v - u$).\n' +
        'Par conséquent, le nombre total de triangles dans le graphe vaut exactement $\\dfrac{1}{6}\\mathrm{Tr}(A^3)$.\n\n' +
        'b) Pour notre graphe $G$ :\n' +
        '$$\n' +
        '\\mathrm{Tr}(A^3) = 2 + 4 + 4 + 2 = 12 \\implies \\text{Nombre de triangles} = \\frac{12}{6} = 2.\n' +
        '$$\n' +
        'Les $2$ triangles de $G$ sont effectivement **$\\{S_1, S_2, S_3\\}$** et **$\\{S_2, S_3, S_4\\}$** *(le graphe $G$ est le graphe « diamant », c’est-à-dire $K_4$ privé d’une arête)*.',
      agregNote:
        'Attention à une erreur fréquente : la formule $\\frac{1}{2k}\\mathrm{Tr}(A^k)$ ne fonctionne pour compter les cycles simples de longueur $k$ que pour $k = 3$ ! Dès $k = 4$, une chaîne fermée de longueur $4$ peut faire un aller-retour dégénéré $u - v - u - v - u$ sans former de carré, ce qui pollue $\\mathrm{Tr}(A^4)$.'
    },
    {
      id: 'ex-exp-8-7',
      level: 'tle-exp',
      chapterId: 'exp-8',
      title: 'Graphe orienté (tournoi sportif) : matrice non symétrique et détection de circuits',
      difficulty: 3,
      duration: '25 min',
      tags: ['Graphes orientés', 'Tournoi', 'Circuits', 'Matrice d’adjacence'],
      statement:
        'Quatre équipes $E_1, E_2, E_3, E_4$ disputent un tournoi (chaque équipe affronte chaque autre une unique fois, sans match nul). On modélise les résultats par un **graphe orienté** où un arc $E_i \\to E_j$ signifie « $E_i$ a battu $E_j$ » :\n' +
        '- $E_1$ bat $E_2$ et $E_3$ ;\n' +
        '- $E_2$ bat $E_3$ et $E_4$ ;\n' +
        '- $E_3$ bat $E_4$ ;\n' +
        '- $E_4$ bat $E_1$.\n\n' +
        '1. Écrire la matrice d’adjacence $A$ de ce graphe orienté (dans l’ordre $E_1, E_2, E_3, E_4$). Vérifier que $A$ n’est pas symétrique et qu’elle satisfait l’identité caractéristique d’un tournoi : $A + A^T = J_4 - I_4$ (où $J_4$ est la matrice $4 \\times 4$ remplie de $1$). Donner le nombre de victoires (degré sortant $d^+$) de chaque équipe.\n\n' +
        '2. Calculer $A^2$. Expliquer pourquoi tous les coefficients diagonaux de $A^2$ sont nuls.\n' +
        'Interpréter les sommes par ligne de la matrice $S = A + A^2$ (nombre de victoires directes ou indirectes en au plus $2$ étapes, dit *indice de dominance*).\n\n' +
        '3. Calculer $A^3$. À l’aide de sa diagonale, détecter l’existence de circuits orientés de longueur $3$ (paradoxes de Condorcet), calculer leur nombre exact et les exhiber tous.\n' +
        'Calculer également $(A^4)_{1,1}$ et en déduire l’existence d’un circuit hamiltonien passant par les $4$ équipes.\n\n' +
        '4. **Tournoi sans circuit :** si l’on inverse uniquement le résultat du match $E_4 \\to E_1$ en $E_1 \\to E_4$, écrire la nouvelle matrice $B$, montrer que $B^4 = O_4$ et expliquer pourquoi ce nouveau tournoi ne possède aucun circuit (quelle que soit sa longueur).',
      hints: [
        'Dans un tournoi, entre deux équipes distinctes $E_i$ et $E_j$, exactement l’un des deux arcs $E_i \\to E_j$ ou $E_j \\to E_i$ existe : donc $A_{i,j} + A_{j,i} = 1$ et $A_{i,j} A_{j,i} = 0$ !',
        'Pour la question 4, une matrice $4 \\times 4$ triangulaire supérieure stricte (coefficients nuls sur et sous la diagonale) vérifie toujours $B^4 = O_4$, donc tous les coefficients diagonaux de $B^k$ sont nuls pour tout $k \\ge 1$ !'
      ],
      solution:
        '**1. Matrice d’adjacence $A$, identité de tournoi et degrés sortants**\n\n' +
        'En mettant $A_{i,j} = 1$ lorsque $E_i$ bat $E_j$ :\n' +
        '$$\n' +
        'A = \\begin{pmatrix} 0 & 1 & 1 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\end{pmatrix}, \\qquad A^T = \\begin{pmatrix} 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\\\ 1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & 0 \\end{pmatrix}.\n' +
        '$$\n' +
        '$A \\neq A^T$ (le graphe est orienté et asymétrique), et l’on vérifie immédiatement :\n' +
        '$$\n' +
        'A + A^T = \\begin{pmatrix} 0 & 1 & 1 & 1 \\\\ 1 & 0 & 1 & 1 \\\\ 1 & 1 & 0 & 1 \\\\ 1 & 1 & 1 & 0 \\end{pmatrix} = J_4 - I_4,\n' +
        '$$\n' +
        'ce qui traduit exactement qu’entre deux équipes distinctes, l’une et une seule a battu l’autre.\n' +
        'Les scores (sommes des lignes, soit les degrés sortants) sont : $d^+(E_1) = 2$, $d^+(E_2) = 2$, $d^+(E_3) = 1$, $d^+(E_4) = 1$.\n\n' +
        '**2. Calcul de $A^2$ et indice de dominance $A + A^2$**\n\n' +
        '$$\n' +
        'A^2 = \\begin{pmatrix} 0 & 1 & 1 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\end{pmatrix}\\begin{pmatrix} 0 & 1 & 1 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\end{pmatrix} = \\begin{pmatrix} 0 & 0 & 1 & 2 \\\\ 1 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 1 & 1 & 0 \\end{pmatrix}.\n' +
        '$$\n' +
        'La diagonale de $A^2$ est identiquement nulle car $(A^2)_{i,i} = \\sum_{k=1}^{4} A_{i,k} A_{k,i} = 0$ : dans un tournoi, deux équipes ne peuvent pas s’être battues mutuellement, il n’existe donc aucun circuit de longueur $2$.\n' +
        'La matrice $S = A + A^2 = \\begin{pmatrix} 0 & 1 & 2 & 2 \\\\ 1 & 0 & 1 & 2 \\\\ 1 & 0 & 0 & 1 \\\\ 1 & 1 & 1 & 0 \\end{pmatrix}$ a pour sommes de lignes : $5$ pour $E_1$, $4$ pour $E_2$, $2$ pour $E_3$ et $3$ pour $E_4$. Ainsi l’indice de dominance permet de départager les ex aequo ($E_1$ devance $E_2$, et $E_4$ devance $E_3$ car $E_4$ a battu le leader $E_1$ !).\n\n' +
        '**3. Calcul de $A^3$, circuits de longueur $3$ et circuit hamiltonien**\n\n' +
        '$$\n' +
        'A^3 = A^2 A = \\begin{pmatrix} 0 & 0 & 1 & 2 \\\\ 1 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\\\ 0 & 1 & 1 & 0 \\end{pmatrix}\\begin{pmatrix} 0 & 1 & 1 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\end{pmatrix} = \\begin{pmatrix} 2 & 0 & 0 & 1 \\\\ 1 & 1 & 1 & 0 \\\\ 0 & 1 & 1 & 0 \\\\ 0 & 0 & 1 & 2 \\end{pmatrix}.\n' +
        '$$\n' +
        'Les coefficients diagonaux de $A^3$ sont $(2, 1, 1, 2)$, tous non nuls : le graphe contient donc des circuits de longueur $3$. Comme un circuit élémentaire de longueur $3$ possède $3$ sommets de départ possibles, leur nombre exact est :\n' +
        '$$\n' +
        '\\frac{\\mathrm{Tr}(A^3)}{3} = \\frac{2 + 1 + 1 + 2}{3} = \\frac{6}{3} = 2.\n' +
        '$$\n' +
        'Ces deux paradoxes de Condorcet sont : **$E_1 \\to E_2 \\to E_4 \\to E_1$** et **$E_1 \\to E_3 \\to E_4 \\to E_1$** (on retrouve bien que $E_1$ et $E_4$ appartiennent aux $2$ circuits, tandis que $E_2$ et $E_3$ appartiennent à $1$ seul circuit).\n\n' +
        'Enfin, $(A^4)_{1,1}$ est le produit de la ligne $1$ de $A^3$, soit $(2, 0, 0, 1)$, par la colonne $1$ de $A$, soit $(0, 0, 0, 1)^T$ :\n' +
        '$$\n' +
        '(A^4)_{1,1} = 2 \\times 0 + 0 \\times 0 + 0 \\times 0 + 1 \\times 1 = 1.\n' +
        '$$\n' +
        'Comme il n’existe ni boucle ni circuit de longueur $2$, un chemin fermé de longueur $4$ depuis $E_1$ ne peut se décomposer en circuits plus courts : c’est nécessairement un circuit élémentaire passant par les $4$ sommets, à savoir le **circuit hamiltonien $E_1 \\to E_2 \\to E_3 \\to E_4 \\to E_1$**.\n\n' +
        '**4. Tournoi acyclique après inversion de $E_4 \\to E_1$**\n\n' +
        'La nouvelle matrice est triangulaire supérieure stricte :\n' +
        '$$\n' +
        'B = \\begin{pmatrix} 0 & 1 & 1 & 1 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}.\n' +
        '$$\n' +
        'Calculons ses puissances successives :\n' +
        '$$\n' +
        'B^2 = \\begin{pmatrix} 0 & 0 & 1 & 2 \\\\ 0 & 0 & 0 & 1 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}, \\qquad B^3 = \\begin{pmatrix} 0 & 0 & 0 & 1 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\\\ 0 & 0 & 0 & 0 \\end{pmatrix}, \\qquad B^4 = O_4.\n' +
        '$$\n' +
        'Ainsi, pour tout entier $k \\ge 1$, tous les coefficients diagonaux de $B^k$ sont **nuls** ($(B^k)_{i,i} = 0$ pour $k = 1, 2, 3$ et $B^k = O_4$ pour $k \\ge 4$) : le graphe ne possède aucun circuit, quelle que soit sa longueur. Il correspond à un classement totalement transitif sans contradiction : $E_1 \\succ E_2 \\succ E_3 \\succ E_4$.',
      agregNote:
        'Cet exercice illustre un théorème remarquable de théorie des graphes : un graphe orienté fini d’ordre $n$ est **sans circuit** (DAG — *Directed Acyclic Graph*) si et seulement si sa matrice d’adjacence $B$ est **nilpotente** ($B^n = O_n$), c’est-à-dire qu’il existe une numérotation des sommets rendant $B$ triangulaire supérieure stricte (tri topologique en informatique) !'
    },
    {
      id: 'ex-exp-8-8',
      level: 'tle-exp',
      chapterId: 'exp-8',
      title: 'Graphes bipartis ($K_{2,3}$) : matrice par blocs et absence de cycle impair',
      difficulty: 3,
      duration: '25 min',
      tags: ['Graphes bipartis', 'Matrices par blocs', 'Cycles impairs'],
      statement:
        'Un graphe non orienté $G = (V, E)$ est dit **biparti** s’il existe une partition de ses sommets en deux sous-ensembles disjoints non vides $V = U \\cup W$ telle que toute arête de $G$ relie un sommet de $U$ à un sommet de $W$ (aucune arête ne relie deux sommets de $U$, ni deux sommets de $W$).\n\n' +
        '1. On considère le **graphe biparti complet $K_{2,3}$**, où $U = \\{u_1, u_2\\}$, $W = \\{w_1, w_2, w_3\\}$, et chaque sommet de $U$ est relié à chaque sommet de $W$.\n' +
        'Écrire la matrice d’adjacence $A$ de $K_{2,3}$ dans l’ordre $(u_1, u_2, w_1, w_2, w_3)$ et montrer qu’elle se décompose par blocs sous la forme :\n' +
        '$$\n' +
        'A = \\begin{pmatrix} O_{2,2} & B \\\\ B^T & O_{3,3} \\end{pmatrix}, \\qquad \\text{où } B = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 1 & 1 \\end{pmatrix}.\n' +
        '$$\n\n' +
        '2. Calculer $B B^T$ et $B^T B$, puis calculer $A^2$, $A^3$ et $A^4$ par multiplication par blocs. En déduire le nombre de chaînes fermées de longueur $4$ partant de $u_1$ et revenant en $u_1$, et vérifier ce résultat par un comptage combinatoire direct.\n\n' +
        '3. **Théorème sur les cycles impairs d’un graphe biparti :** soit $G$ un graphe biparti quelconque avec $|U| = p$ et $|W| = q$, dont la matrice d’adjacence par blocs est $A = \\begin{pmatrix} O_p & B \\\\ B^T & O_q \\end{pmatrix}$.\n' +
        'a) Démontrer par récurrence sur $k \\in \\mathbb{N}$ que $A^{2k}$ est diagonale par blocs de la forme $\\begin{pmatrix} X_k & O_{p,q} \\\\ O_{q,p} & Y_k \\end{pmatrix}$ et que $A^{2k+1}$ est antidiagonale par blocs de la forme $\\begin{pmatrix} O_p & Z_k \\\\ Z_k^T & O_q \\end{pmatrix}$.\n' +
        'b) En déduire (algébriquement à partir de $A^{2k+1}$, puis combinatoirement) qu’**un graphe biparti ne contient aucun cycle de longueur impaire**.\n\n' +
        '4. En déduire immédiatement que le cycle $C_5$ (pentagone) n’est pas biparti, tandis que le cube $Q_3$ (graphe à $8$ sommets) est biparti.',
      hints: [
        'Pour multiplier deux matrices par blocs de tailles compatibles, on applique la même règle que pour les matrices $2 \\times 2$ : $\\begin{pmatrix} O & B \\\\ B^T & O \\end{pmatrix}\\begin{pmatrix} O & B \\\\ B^T & O \\end{pmatrix} = \\begin{pmatrix} BB^T & O \\\\ O & B^T B \\end{pmatrix}$.',
        'Pour la question 3.b), que vaut la diagonale d’une matrice antidiagonale par blocs $\\begin{pmatrix} O_p & Z_k \\\\ Z_k^T & O_q \\end{pmatrix}$ ? Et pour $Q_3$, numéroter chaque sommet par ses coordonnées $(x, y, z) \\in \\{0, 1\\}^3$ et séparer selon la parité de $x + y + z$ !'
      ],
      solution:
        '**1. Matrice d’adjacence par blocs de $K_{2,3}$**\n\n' +
        'Dans l’ordre $(u_1, u_2, w_1, w_2, w_3)$, il n’y a aucune arête interne à $U$ ni à $W$, et chaque $u_i$ est adjacent à chaque $w_j$ :\n' +
        '$$\n' +
        'A = \\begin{pmatrix} 0 & 0 & 1 & 1 & 1 \\\\ 0 & 0 & 1 & 1 & 1 \\\\ 1 & 1 & 0 & 0 & 0 \\\\ 1 & 1 & 0 & 0 & 0 \\\\ 1 & 1 & 0 & 0 & 0 \\end{pmatrix} = \\begin{pmatrix} O_{2,2} & B \\\\ B^T & O_{3,3} \\end{pmatrix}, \\qquad B = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 1 & 1 \\end{pmatrix}.\n' +
        '$$\n\n' +
        '**2. Calculs par blocs de $A^2, A^3, A^4$**\n\n' +
        'Calculons d’abord les produits $BB^T$ (taille $2 \\times 2$) et $B^T B$ (taille $3 \\times 3$) :\n' +
        '$$\n' +
        'BB^T = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 1 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\\\ 1 & 1 \\end{pmatrix} = \\begin{pmatrix} 3 & 3 \\\\ 3 & 3 \\end{pmatrix} = 3 J_2,\n' +
        '$$\n' +
        '$$\n' +
        'B^T B = \\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\\\ 1 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 1 & 1 \\end{pmatrix} = \\begin{pmatrix} 2 & 2 & 2 \\\\ 2 & 2 & 2 \\\\ 2 & 2 & 2 \\end{pmatrix} = 2 J_3.\n' +
        '$$\n' +
        'Par produit par blocs :\n' +
        '$$\n' +
        'A^2 = \\begin{pmatrix} O & B \\\\ B^T & O \\end{pmatrix}\\begin{pmatrix} O & B \\\\ B^T & O \\end{pmatrix} = \\begin{pmatrix} BB^T & O_{2,3} \\\\ O_{3,2} & B^T B \\end{pmatrix} = \\begin{pmatrix} 3 J_2 & O_{2,3} \\\\ O_{3,2} & 2 J_3 \\end{pmatrix}.\n' +
        '$$\n' +
        'Puis, sachant que $J_2 B = 2 B$ et $J_3 B^T = 3 B^T$ :\n' +
        '$$\n' +
        'A^3 = A^2 A = \\begin{pmatrix} O_{2,2} & 3 J_2 B \\\\ 2 J_3 B^T & O_{3,3} \\end{pmatrix} = \\begin{pmatrix} O_{2,2} & 6 B \\\\ 6 B^T & O_{3,3} \\end{pmatrix}.\n' +
        '$$\n' +
        'Enfin, comme $J_2^2 = 2 J_2$ et $J_3^2 = 3 J_3$ :\n' +
        '$$\n' +
        'A^4 = (A^2)^2 = \\begin{pmatrix} 9 J_2^2 & O_{2,3} \\\\ O_{3,2} & 4 J_3^2 \\end{pmatrix} = \\begin{pmatrix} 18 J_2 & O_{2,3} \\\\ O_{3,2} & 12 J_3 \\end{pmatrix}.\n' +
        '$$\n' +
        'Le nombre de chaînes fermées de longueur $4$ de $u_1$ à $u_1$ est donc $(A^4)_{1,1} = 18$.\n' +
        '*Vérification combinatoire :* en partant de $u_1$, la chaîne alterne $u_1 \\to w \\to u \\to w\' \\to u_1$. Il y a $3$ choix pour $w \\in W$, puis $2$ choix pour $u \\in U$, puis $3$ choix pour $w\' \\in W$, puis $1$ seul retour en $u_1$, soit $3 \\times 2 \\times 3 \\times 1 = 18$ chaînes !\n\n' +
        '**3. Preuve qu’un graphe biparti ne contient aucun cycle impair**\n\n' +
        'a) Démontrons par récurrence sur $k \\in \\mathbb{N}$ la propriété $\\mathcal{P}(k)$ : « $A^{2k} = \\begin{pmatrix} X_k & O \\\\ O & Y_k \\end{pmatrix}$ et $A^{2k+1} = \\begin{pmatrix} O & Z_k \\\\ Z_k^T & O \\end{pmatrix}$ ».\n' +
        '- *Initialisation ($k = 0$) :* $A^0 = I_{p+q} = \\begin{pmatrix} I_p & O \\\\ O & I_q \\end{pmatrix}$ et $A^1 = A = \\begin{pmatrix} O_p & B \\\\ B^T & O_q \\end{pmatrix}$. Vrai.\n' +
        '- *Hérédité :* supposons $\\mathcal{P}(k)$ vraie pour un rang $k \\in \\mathbb{N}$. En multipliant par $A$ :\n' +
        '$$\n' +
        'A^{2k+2} = A^{2k+1} A = \\begin{pmatrix} O & Z_k \\\\ Z_k^T & O \\end{pmatrix}\\begin{pmatrix} O & B \\\\ B^T & O \\end{pmatrix} = \\begin{pmatrix} Z_k B^T & O \\\\ O & Z_k^T B \\end{pmatrix},\n' +
        '$$\n' +
        'qui est bien diagonale par blocs (avec $X_{k+1} = Z_k B^T$ et $Y_{k+1} = Z_k^T B$). Puis :\n' +
        '$$\n' +
        'A^{2k+3} = A^{2k+2} A = \\begin{pmatrix} X_{k+1} & O \\\\ O & Y_{k+1} \\end{pmatrix}\\begin{pmatrix} O & B \\\\ B^T & O \\end{pmatrix} = \\begin{pmatrix} O & X_{k+1} B \\\\ Y_{k+1} B^T & O \\end{pmatrix},\n' +
        '$$\n' +
        'et comme $A^{2k+3}$ est symétrique (puissance d’une matrice symétrique), on a bien $(X_{k+1} B)^T = Y_{k+1} B^T$. Donc $\\mathcal{P}(k + 1)$ est vraie.\n\n' +
        'b) *Preuve algébrique :* pour toute longueur impaire $2k + 1$, les blocs diagonaux de $A^{2k+1}$ sont les matrices nulles $O_p$ et $O_q$. Tous les coefficients diagonaux $(A^{2k+1})_{i,i}$ sont donc **nuls** : il n’existe aucune chaîne fermée — et en particulier **aucun cycle** — de longueur impaire dans $G$ !\n' +
        '*Preuve combinatoire directe :* le long d’une chaîne $v_0 - v_1 - \\dots - v_L$, chaque arête fait passer de $U$ à $W$ ou de $W$ à $U$. Si $v_0 \\in U$, alors $v_m \\in U$ pour $m$ pair et $v_m \\in W$ pour $m$ impair. Pour que $v_L = v_0 \\in U$, la longueur $L$ doit donc obligatoirement être **paire** !\n\n' +
        '**4. Applications à $C_5$ et au cube $Q_3$**\n\n' +
        '- Le pentagone $C_5$ est lui-même un cycle de longueur impaire $5$ : d’après la question 3, il **n’est pas biparti**.\n' +
        '- Pour le cube $Q_3$, identifions ses $8$ sommets aux triplets $(x, y, z) \\in \\{0, 1\\}^3$ (deux sommets sont reliés s’ils diffèrent sur exactement une coordonnée). En posant $U = \\{(x,y,z) \\mid x + y + z \\text{ pair}\\}$ (taille $4$) et $W = \\{(x,y,z) \\mid x + y + z \\text{ impair}\\}$ (taille $4$), toute arête change exactement une coordonnée de $0$ à $1$ ou de $1$ à $0$, donc change la parité de $x + y + z$ : toute arête relie donc un sommet de $U$ à un sommet de $W$. Le cube $Q_3$ est bien **biparti** !',
      agregNote:
        'La réciproque de la question 3 est également vraie (théorème de König, 1936) : un graphe est biparti **si et seulement si** il ne contient aucun cycle de longueur impaire (ce qui équivaut aussi à être $2$-coloriable !). De plus, le spectre de la matrice d’adjacence d’un graphe biparti est toujours symétrique par rapport à $0$ (si $\\lambda$ est valeur propre, $-\\lambda$ l’est aussi).'
    },
    {
      id: 'ex-exp-8-9',
      level: 'tle-exp',
      chapterId: 'exp-8',
      title: 'Ponts de Königsberg (théorème d’Euler) et coloration d’un graphe d’incompatibilités (Défi Majorant)',
      difficulty: 4,
      duration: '35 min',
      tags: ['Ponts de Königsberg', 'Théorème d’Euler', 'Coloration chromatique', 'Welsh-Powell'],
      statement:
        '**Partie A — Le problème historique des sept ponts de Königsberg (Euler, 1736)**\n' +
        'La ville de Königsberg est divisée par la rivière Pregel en $4$ zones terrestres : l’île centrale $A$, la rive nord $B$, la rive sud $C$ et l’île est $D$. Sept ponts relient ces zones : deux ponts entre $A$ et $B$, deux entre $A$ et $C$, un entre $A$ et $D$, un entre $B$ et $D$, et un entre $C$ et $D$.\n\n' +
        '1. Représenter la situation par un multigraphe d’ordre $4$ et donner les degrés de $A, B, C, D$. Sans citer le théorème d’Euler comme une boîte noire, démontrer directement par un argument de parité qu’il est **impossible** de traverser les $7$ ponts exactement une fois en un seul parcours continu.\n\n' +
        '2. Quel est le nombre minimal de nouveaux ponts à construire pour qu’il existe :\n' +
        'a) une chaîne eulérienne non fermée ? Préciser où le(s) construire et exhiber un parcours complet.\n' +
        'b) un cycle eulérien (revenant au point de départ) ? Préciser où le(s) construire et exhiber le circuit.\n\n' +
        '**Partie B — Coloration chromatique et planification d’examens**\n' +
        'Un lycée doit planifier $6$ épreuves de bac blanc : Mathématiques ($M$), Physique ($P$), Informatique ($I$), Économie ($E$), Philosophie ($H$) et SVT ($S$). Deux épreuves ne peuvent pas se dérouler dans le même créneau si un élève est inscrit aux deux :\n' +
        '- $M$ est incompatible avec toutes les autres épreuves ($P, I, E, H, S$) ;\n' +
        '- Les autres incompatibilités forment le cycle de longueur $5$ : $P - I - E - H - S - P$.\n\n' +
        '3. Modéliser le problème par un graphe d’incompatibilités $G$ (dit *graphe roue* $W_5$). Déterminer le degré de chaque sommet et la taille maximale $\\omega(G)$ d’une clique (sous-graphe complet) dans $G$.\n\n' +
        '4. **Piège chromatique ($\\chi(G) > \\omega(G)$) :** démontrer rigoureusement qu’il est **impossible** de planifier les $6$ épreuves en seulement $3$ créneaux horaires (bien que $\\omega(G) = 3$ !).\n\n' +
        '5. Appliquer l’algorithme glouton de **Welsh-Powell** pour obtenir une coloration valide en $4$ couleurs, et en déduire le nombre chromatique exact $\\chi(G)$ ainsi qu’un emploi du temps optimal.',
      hints: [
        'Pour la question 1, à chaque fois que le promeneur traverse un sommet intermédiaire (qui n’est ni le départ ni l’arrivée), il utilise une arête pour y entrer et une arête pour en sortir : un sommet intermédiaire doit donc avoir un degré pair !',
        'Pour la question 4, attribuer une première couleur à $M$. Comme $M$ est voisin de tous les autres sommets, cette couleur est interdite sur les $5$ sommets restants, qui forment le cycle impair $C_5$ : peut-on colorier $C_5$ avec seulement $2$ couleurs ?'
      ],
      solution:
        '**Partie A — Les sept ponts de Königsberg**\n\n' +
        '**1. Degrés et preuve directe d’impossibilité**\n\n' +
        'En comptant les ponts aboutissant à chaque zone :\n' +
        '$$\n' +
        'd(A) = 2 + 2 + 1 = 5, \\qquad d(B) = 2 + 1 = 3, \\qquad d(C) = 2 + 1 = 3, \\qquad d(D) = 1 + 1 + 1 = 3.\n' +
        '$$\n' +
        'Supposons qu’il existe un parcours continu empruntant chaque pont une et une seule fois. Considérons un sommet $S$ qui n’est **ni** le point de départ **ni** le point d’arrivée du parcours : à chaque passage par $S$, le promeneur consomme exactement $2$ ponts distincts (un pour entrer dans $S$, un pour en sortir). Par conséquent, tout sommet intermédiaire doit avoir un **degré pair**.\n' +
        'Un parcours eulérien peut donc contenir **au plus deux sommets de degré impair** (le départ et l’arrivée). Or le graphe de Königsberg possède **$4$ sommets de degré impair** ($A, B, C, D$) : le parcours est donc **mathématiquement impossible** !\n\n' +
        '**2. Nombre minimal de ponts à ajouter**\n\n' +
        'Chaque nouveau pont relie deux sommets et augmente le degré de chacun d’eux de $+1$ (changeant donc leur parité).\n' +
        'a) Pour obtenir une chaîne eulérienne non fermée, il faut ramener le nombre de sommets de degré impair de $4$ à $2$ : il suffit d’ajouter **$1$ seul pont** entre deux sommets de degré impair, par exemple un pont entre **$B$ et $C$**. Les nouveaux degrés sont $d(A) = 5$, $d(B) = 4$, $d(C) = 4$, $d(D) = 3$ (seuls $A$ et $D$ restent impairs).\n' +
        'Parcours eulérien valide de longueur $8$ (de $A$ vers $D$) :\n' +
        '$$\n' +
        'A \\to B \\to A \\to C \\to A \\to D \\to B \\to C \\to D\n' +
        '$$\n' +
        '*(les deux ponts $AB$, les deux ponts $AC$, les ponts $AD, DB, CD$ et le nouveau pont $BC$ sont tous empruntés une unique fois)*.\n\n' +
        'b) Pour obtenir un cycle eulérien, tous les degrés doivent devenir pairs ($0$ sommet de degré impair) : il faut donc ajouter au minimum **$2$ ponts**, par exemple un pont entre $B$ et $C$ et un second pont entre **$A$ et $D$**. Les degrés deviennent $(6, 4, 4, 4)$, et le cycle eulérien de longueur $9$ s’obtient en refermant le parcours précédent par le nouveau pont $D \\to A$ :\n' +
        '$$\n' +
        'A \\to B \\to A \\to C \\to A \\to D \\to B \\to C \\to D \\to A.\n' +
        '$$\n\n' +
        '**Partie B — Coloration chromatique du graphe d’incompatibilités $W_5$**\n\n' +
        '**3. Degrés et taille maximale de clique $\\omega(G)$**\n\n' +
        'Le sommet central $M$ est relié aux $5$ autres sommets : $d(M) = 5$. Chacun des $5$ sommets du cycle extérieur $P - I - E - H - S - P$ est relié à $M$ et à ses $2$ voisins sur le cycle : $d(P) = d(I) = d(E) = d(H) = d(S) = 3$.\n' +
        '- $G$ contient des triangles (cliques d’ordre $3$), par exemple $\\{M, P, I\\}$, donc $\\omega(G) \\ge 3$.\n' +
        '- $G$ ne contient aucune clique $K_4$ : en effet, si $4$ sommets étaient deux à deux reliés, au moins $3$ d’entre eux appartiendraient au cycle extérieur $C_5$ et formeraient un triangle dans $C_5$, ce qui est impossible (un pentagone ne contient aucun triangle).\n' +
        'Donc **$\\omega(G) = 3$** (ce qui garantit déjà $\\chi(G) \\ge 3$).\n\n' +
        '**4. Impossibilité d’une $3$-coloration ($\\chi(G) \\ge 4$)**\n\n' +
        'Supposons par l’absurde qu’il existe une coloration propre de $G$ avec seulement $3$ couleurs $\\{c_1, c_2, c_3\\}$.\n' +
        'Sans perte de généralité, attribuons la couleur $c_1$ au sommet $M$. Comme $M$ est adjacent aux $5$ sommets $P, I, E, H, S$, **aucun** de ces $5$ sommets ne peut recevoir la couleur $c_1$.\n' +
        'Il faut donc colorier le cycle $P - I - E - H - S - P$ avec uniquement les $2$ couleurs $\\{c_2, c_3\\}$. Or, si $P$ reçoit $c_2$, l’adjacence force successivement $I \\mapsto c_3$, $E \\mapsto c_2$, $H \\mapsto c_3$, $S \\mapsto c_2$ : les sommets adjacents $S$ et $P$ reçoivent alors tous deux la couleur $c_2$, contradiction ! *(Autrement dit, un cycle impair $C_5$ n’est pas biparti, donc pas $2$-coloriable.)*\n' +
        'Il est donc impossible de planifier les épreuves en $3$ créneaux : **$\\chi(G) \\ge 4$**.\n\n' +
        '**5. Algorithme de Welsh-Powell et emploi du temps optimal**\n\n' +
        'Ordonnons les sommets par ordre décroissant des degrés : $(M, P, I, E, H, S)$ (degrés $5, 3, 3, 3, 3, 3$).\n' +
        '- **Créneau $1$ (Couleur $c_1$) :** on colorie $M$. Tous les autres sommets lui sont adjacents, donc on passe à la couleur suivante.\n' +
        '- **Créneau $2$ (Couleur $c_2$) :** on colorie $P$. On parcourt la liste : $I$ est adjacent à $P$ (non) ; $E$ n’est pas adjacent à $P$ (oui, on colorie $E$) ; $H$ est adjacent à $E$ (non) ; $S$ est adjacent à $P$ (non). Classe $c_2 = \\{P, E\\}$.\n' +
        '- **Créneau $3$ (Couleur $c_3$) :** on colorie $I$. Parmi les restants ($H, S$), $H$ n’est pas adjacent à $I$ (oui, on colorie $H$) ; $S$ est adjacent à $H$ (non). Classe $c_3 = \\{I, H\\}$.\n' +
        '- **Créneau $4$ (Couleur $c_4$) :** il reste $S$, qui reçoit la couleur $c_4$. Classe $c_4 = \\{S\\}$.\n\n' +
        'Comme nous avons prouvé $\\chi(G) \\ge 4$ et exhibé une $4$-coloration propre, le nombre chromatique exact est **$\\chi(G) = 4$**.\n' +
        'Un emploi du temps optimal en **$4$ créneaux** est : Créneau 1 : $\\{M\\}$ ; Créneau 2 : $\\{P, E\\}$ ; Créneau 3 : $\\{I, H\\}$ ; Créneau 4 : $\\{S\\}$.',
      agregNote:
        'Le mémoire de Leonhard Euler de 1736 sur Königsberg marque la naissance historique de la théorie des graphes et de la topologie. Quant à la Partie B, elle démystifie l’une des erreurs les plus tenaces en coloration de graphes : la taille de la plus grande clique $\\omega(G)$ n’est qu’un **minorant** de $\\chi(G)$ (ici $\\omega(W_5) = 3 < 4 = \\chi(W_5)$). Il existe même des graphes sans aucun triangle ($\\omega = 2$) dont le nombre chromatique est arbitrairement grand (construction de Mycielski) !'
    },

    // =========================================================================
    // EXP-9 : Chaînes de Markov & convergence
    //         (6 exercices : ex-exp-9-4 à ex-exp-9-9)
    // =========================================================================
    {
      id: 'ex-exp-9-4',
      level: 'tle-exp',
      chapterId: 'exp-9',
      title: 'Chaîne de Markov à 2 états (météo) : graphe pondéré, $P$, $\\pi_1, \\pi_2$ et état stable',
      difficulty: 1,
      duration: '15 min',
      tags: ['Chaînes de Markov', 'Graphe pondéré', 'Matrice de transition', 'État stable'],
      statement:
        'Dans une station côtière, on modélise la météo quotidienne par une chaîne de Markov $(X_n)_{n \\in \\mathbb{N}}$ à deux états : $E_1$ (« temps ensoleillé ») et $E_2$ (« temps pluvieux »).\n' +
        '- S’il fait soleil un jour donné, la probabilité qu’il fasse encore soleil le lendemain est $0{,}75$ et qu’il pleuve est $0{,}25$.\n' +
        '- S’il pleut un jour donné, la probabilité qu’il fasse soleil le lendemain est $0{,}5$ et qu’il pleuve encore est $0{,}5$.\n' +
        'Au jour $0$, il pleut avec certitude : la distribution initiale est donc $\\pi_0 = \\begin{pmatrix} 0 & 1 \\end{pmatrix}$.\n\n' +
        '1. Décrire précisément le graphe pondéré associé à cette chaîne de Markov (sommets, arcs orientés et poids), puis écrire sa matrice de transition $P$ dans l’ordre $(E_1, E_2)$ et vérifier qu’elle est stochastique.\n\n' +
        '2. Calculer les distributions $\\pi_1 = \\pi_0 P$ et $\\pi_2 = \\pi_1 P$. Quelle est la probabilité qu’il fasse soleil au jour $2$ ? Vérifier ce résultat à l’aide de la formule des probabilités totales.\n\n' +
        '3. Calculer la matrice $P^2$. Quelle est la probabilité qu’il pleuve au jour $2$ sachant qu’il faisait soleil au jour $0$ ?\n\n' +
        '4. Déterminer l’unique distribution invariante (état stable) $\\pi = \\begin{pmatrix} x & y \\end{pmatrix}$ vérifiant $\\pi P = \\pi$ et $x + y = 1$, puis interpréter ce résultat.',
      hints: [
        'Chaque ligne de $P$ correspond à l’état de départ au jour $n$, chaque colonne à l’état d’arrivée au jour $n + 1$ : la somme de chaque ligne doit valoir $1$.',
        'Pour la question 4, dans le système $\\pi P = \\pi$, les deux équations sont proportionnelles (redondantes) : il faut impérativement combiner l’une d’elles avec la condition de normalisation $x + y = 1$ !'
      ],
      solution:
        '**1. Graphe pondéré et matrice de transition $P$**\n\n' +
        'Le graphe pondéré comporte $2$ sommets $E_1$ et $E_2$ et $4$ arcs orientés :\n' +
        '- une boucle $E_1 \\to E_1$ de poids $0{,}75$ et un arc $E_1 \\to E_2$ de poids $0{,}25$ ;\n' +
        '- un arc $E_2 \\to E_1$ de poids $0{,}5$ et une boucle $E_2 \\to E_2$ de poids $0{,}5$.\n\n' +
        'La matrice de transition associée dans l’ordre $(E_1, E_2)$ est :\n' +
        '$$\n' +
        'P = \\begin{pmatrix} 0{,}75 & 0{,}25 \\\\ 0{,}5 & 0{,}5 \\end{pmatrix} = \\begin{pmatrix} \\frac{3}{4} & \\frac{1}{4} \\\\ \\frac{1}{2} & \\frac{1}{2} \\end{pmatrix}.\n' +
        '$$\n' +
        'Tous ses coefficients appartiennent à $[0, 1]$ et la somme de chaque ligne vaut $1$ ($0{,}75 + 0{,}25 = 1$ et $0{,}5 + 0{,}5 = 1$) : $P$ est bien stochastique.\n\n' +
        '**2. Calculs de $\\pi_1$ et $\\pi_2$**\n\n' +
        '$$\n' +
        '\\pi_1 = \\pi_0 P = \\begin{pmatrix} 0 & 1 \\end{pmatrix}\\begin{pmatrix} 0{,}75 & 0{,}25 \\\\ 0{,}5 & 0{,}5 \\end{pmatrix} = \\begin{pmatrix} 0{,}5 & 0{,}5 \\end{pmatrix},\n' +
        '$$\n' +
        '$$\n' +
        '\\pi_2 = \\pi_1 P = \\begin{pmatrix} 0{,}5 & 0{,}5 \\end{pmatrix}\\begin{pmatrix} 0{,}75 & 0{,}25 \\\\ 0{,}5 & 0{,}5 \\end{pmatrix} = \\begin{pmatrix} 0{,}375 + 0{,}25 & 0{,}125 + 0{,}25 \\end{pmatrix} = \\begin{pmatrix} 0{,}625 & 0{,}375 \\end{pmatrix}.\n' +
        '$$\n' +
        'La probabilité qu’il fasse soleil au jour $2$ est donc **$0{,}625 = \\dfrac{5}{8}$** (soit $62{,}5\\,\\%$).\n' +
        '*Vérification par les probabilités totales :* au jour $1$, $\\mathbb{P}(X_1 = E_1) = 0{,}5$ et $\\mathbb{P}(X_1 = E_2) = 0{,}5$. Donc :\n' +
        '$$\n' +
        '\\mathbb{P}(X_2 = E_1) = \\mathbb{P}(X_1 = E_1)\\mathbb{P}_{X_1 = E_1}(X_2 = E_1) + \\mathbb{P}(X_1 = E_2)\\mathbb{P}_{X_1 = E_2}(X_2 = E_1) = 0{,}5 \\times 0{,}75 + 0{,}5 \\times 0{,}5 = 0{,}625.\n' +
        '$$\n\n' +
        '**3. Calcul de $P^2$ et probabilité conditionnelle à $2$ jours**\n\n' +
        '$$\n' +
        'P^2 = \\begin{pmatrix} \\frac{3}{4} & \\frac{1}{4} \\\\ \\frac{1}{2} & \\frac{1}{2} \\end{pmatrix}\\begin{pmatrix} \\frac{3}{4} & \\frac{1}{4} \\\\ \\frac{1}{2} & \\frac{1}{2} \\end{pmatrix} = \\begin{pmatrix} \\frac{9}{16} + \\frac{2}{16} & \\frac{3}{16} + \\frac{2}{16} \\\\ \\frac{6}{16} + \\frac{4}{16} & \\frac{2}{16} + \\frac{4}{16} \\end{pmatrix} = \\begin{pmatrix} \\frac{11}{16} & \\frac{5}{16} \\\\ \\frac{5}{8} & \\frac{3}{8} \\end{pmatrix} = \\begin{pmatrix} 0{,}6875 & 0{,}3125 \\\\ 0{,}625 & 0{,}375 \\end{pmatrix}.\n' +
        '$$\n' +
        '*(On remarque que la deuxième ligne de $P^2$ redonne bien $\\pi_2 = \\pi_0 P^2$.)*\n' +
        'La probabilité qu’il pleuve au jour $2$ sachant qu’il faisait soleil au jour $0$ est le coefficient $(P^2)_{1,2} = \\dfrac{5}{16} = 0{,}3125$ (soit $31{,}25\\,\\%$).\n\n' +
        '**4. État stable $\\pi = \\begin{pmatrix} x & y \\end{pmatrix}$**\n\n' +
        'Résolvons $\\pi P = \\pi$ avec $x, y \\ge 0$ et $x + y = 1$ :\n' +
        '$$\n' +
        '\\begin{cases} 0{,}75 x + 0{,}5 y = x \\\\ 0{,}25 x + 0{,}5 y = y \\\\ x + y = 1 \\end{cases} \\iff \\begin{cases} 0{,}25 x = 0{,}5 y \\\\ x + y = 1 \\end{cases} \\iff \\begin{cases} x = 2y \\\\ 3y = 1 \\end{cases} \\iff \\begin{cases} x = \\dfrac{2}{3} \\\\ y = \\dfrac{1}{3} \\end{cases}\n' +
        '$$\n' +
        'L’unique distribution invariante est **$\\pi = \\begin{pmatrix} \\frac{2}{3} & \\frac{1}{3} \\end{pmatrix}$**.\n' +
        'Comme tous les coefficients de $P$ sont strictement positifs, la chaîne est régulière : à long terme, quelle que soit la météo initiale, il fait soleil environ deux jours sur trois ($\\approx 66{,}7\\,\\%$) et il pleut un jour sur trois ($\\approx 33{,}3\\,\\%$).',
      agregNote:
        'Un excellent réflexe de contrôle au Bac : après avoir calculé $P^2$ (ou $\\pi_1, \\pi_2$), vérifiez toujours en deux secondes que la somme de chaque ligne vaut encore $1$ ! En effet, le produit de deux matrices stochastiques est toujours une matrice stochastique.'
    },
    {
      id: 'ex-exp-9-5',
      level: 'tle-exp',
      chapterId: 'exp-9',
      title: 'Étude analytique complète de la convergence d’une chaîne de Markov à 2 états',
      difficulty: 2,
      duration: '20 min',
      tags: ['Chaînes de Markov', 'Suite arithmético-géométrique', 'Convergence', 'Preuve de cours'],
      statement:
        'Soient $a, b \\in [0, 1]$ deux réels tels que $0 < a + b < 2$. On considère la chaîne de Markov générale à deux états de matrice de transition :\n' +
        '$$\n' +
        'P = \\begin{pmatrix} 1 - a & a \\\\ b & 1 - b \\end{pmatrix}.\n' +
        '$$\n' +
        'Pour une distribution initiale quelconque $\\pi_0 = \\begin{pmatrix} p_0 & 1 - p_0 \\end{pmatrix}$ ($p_0 \\in [0, 1]$), on note $\\pi_n = \\pi_0 P^n = \\begin{pmatrix} p_n & 1 - p_n \\end{pmatrix}$ la distribution à l’étape $n$.\n\n' +
        '1. Démontrer que cette chaîne admet une **unique** distribution invariante $\\pi$ et que :\n' +
        '$$\n' +
        '\\pi = \\begin{pmatrix} \\dfrac{b}{a + b} & \\dfrac{a}{a + b} \\end{pmatrix}.\n' +
        '$$\n\n' +
        '2. À partir de la relation $\\pi_{n+1} = \\pi_n P$, démontrer que la suite $(p_n)_{n \\in \\mathbb{N}}$ vérifie la relation de récurrence arithmético-géométrique :\n' +
        '$$\n' +
        '\\forall n \\in \\mathbb{N}, \\qquad p_{n+1} = (1 - a - b)\\, p_n + b.\n' +
        '$$\n\n' +
        '3. Poser la suite auxiliaire $u_n = p_n - \\dfrac{b}{a + b}$. Démontrer que $(u_n)$ est géométrique de raison $q = 1 - a - b$, puis en déduire l’expression explicite de $p_n$ en fonction de $n$, ainsi que la formule explicite de $P^n$ pour tout $n \\in \\mathbb{N}$.\n\n' +
        '4. Justifier que $|1 - a - b| < 1$ et conclure que, quelle que soit la loi initiale $\\pi_0$, la suite $(\\pi_n)$ converge vers $\\left(\\dfrac{b}{a + b},\\; \\dfrac{a}{a + b}\\right)$. Expliquer brièvement pourquoi l’hypothèse $0 < a + b < 2$ exclut exactement les deux cas $(a, b) = (0, 0)$ et $(a, b) = (1, 1)$.',
      hints: [
        'Dans la question 2, écrire la première composante de $\\pi_{n+1} = \\pi_n P$ : $p_{n+1} = (1 - a)p_n + b(1 - p_n)$, puis regrouper les termes en $p_n$.',
        'Pour obtenir la matrice $P^n$ dans la question 3, appliquer l’expression de $\\pi_n = (p_n, 1 - p_n)$ successivement aux deux lois initiales élémentaires $\\pi_0 = (1, 0)$ (première ligne de $P^n$) et $\\pi_0 = (0, 1)$ (seconde ligne de $P^n$) !'
      ],
      solution:
        '**1. Existence et unicité de la distribution invariante $\\pi$**\n\n' +
        'Comme $a + b > 0$, on ne peut pas avoir $a = b = 0$. Cherchons $\\pi = \\begin{pmatrix} x & y \\end{pmatrix}$ telle que $\\pi P = \\pi$ et $x + y = 1$ :\n' +
        '$$\n' +
        '\\begin{cases} (1 - a)x + by = x \\\\ ax + (1 - b)y = y \\\\ x + y = 1 \\end{cases} \\iff \\begin{cases} -ax + b(1 - x) = 0 \\\\ y = 1 - x \\end{cases} \\iff \\begin{cases} (a + b)x = b \\\\ y = 1 - x \\end{cases}\n' +
        '$$\n' +
        'Puisque $a + b > 0$, on peut diviser par $a + b$, ce qui donne l’unique solution :\n' +
        '$$\n' +
        'x = \\frac{b}{a + b} \\in [0, 1] \\qquad \\text{et} \\qquad y = 1 - \\frac{b}{a + b} = \\frac{a}{a + b} \\in [0, 1].\n' +
        '$$\n' +
        'L’unique distribution invariante est donc **$\\pi = \\begin{pmatrix} \\frac{b}{a + b} & \\frac{a}{a + b} \\end{pmatrix}$**.\n\n' +
        '**2. Relation de récurrence arithmético-géométrique**\n\n' +
        'Pour tout $n \\in \\mathbb{N}$, la première composante de $\\pi_{n+1} = \\pi_n P$ s’écrit :\n' +
        '$$\n' +
        'p_{n+1} = (1 - a)p_n + b(1 - p_n) = (1 - a - b)\\,p_n + b.\n' +
        '$$\n\n' +
        '**3. Formules explicites de $p_n$ et de $P^n$**\n\n' +
        'Posons $\\ell = \\dfrac{b}{a + b}$ (point fixe vérifiant $(1 - a - b)\\ell + b = \\ell$) et $u_n = p_n - \\ell$. Pour tout $n \\in \\mathbb{N}$ :\n' +
        '$$\n' +
        'u_{n+1} = p_{n+1} - \\ell = \\big[(1 - a - b)p_n + b\\big] - \\big[(1 - a - b)\\ell + b\\big] = (1 - a - b)(p_n - \\ell) = (1 - a - b)u_n.\n' +
        '$$\n' +
        'La suite $(u_n)$ est donc géométrique de raison $q = 1 - a - b$ et de premier terme $u_0 = p_0 - \\dfrac{b}{a + b}$. D’où, pour tout $n \\in \\mathbb{N}$ :\n' +
        '$$\n' +
        'p_n = \\frac{b}{a + b} + (1 - a - b)^n \\left(p_0 - \\frac{b}{a + b}\\right).\n' +
        '$$\n' +
        'Pour obtenir les deux lignes de $P^n$ :\n' +
        '- *Ligne 1 ($p_0 = 1$) :* $(P^n)_{1,1} = \\dfrac{b}{a + b} + \\dfrac{a}{a + b}(1 - a - b)^n$ et $(P^n)_{1,2} = 1 - (P^n)_{1,1} = \\dfrac{a}{a + b} - \\dfrac{a}{a + b}(1 - a - b)^n$.\n' +
        '- *Ligne 2 ($p_0 = 0$) :* $(P^n)_{2,1} = \\dfrac{b}{a + b} - \\dfrac{b}{a + b}(1 - a - b)^n$ et $(P^n)_{2,2} = 1 - (P^n)_{2,1} = \\dfrac{a}{a + b} + \\dfrac{b}{a + b}(1 - a - b)^n$.\n\n' +
        'D’où la décomposition spectrale exacte de $P^n$ :\n' +
        '$$\n' +
        'P^n = \\frac{1}{a + b}\\begin{pmatrix} b & a \\\\ b & a \\end{pmatrix} + \\frac{(1 - a - b)^n}{a + b}\\begin{pmatrix} a & -a \\\\ -b & b \\end{pmatrix}.\n' +
        '$$\n\n' +
        '**4. Preuve de la convergence et analyse des cas exclus**\n\n' +
        'De l’encadrement $0 < a + b < 2$, on déduit $-2 < -(a + b) < 0$, puis en ajoutant $1$ :\n' +
        '$$\n' +
        '-1 < 1 - a - b < 1, \\qquad \\text{soit } |1 - a - b| < 1.\n' +
        '$$\n' +
        'Par conséquent, $\\lim_{n \\to +\\infty} (1 - a - b)^n = 0$. On en conclut que, **quelle que soit la distribution initiale $\\pi_0$** :\n' +
        '$$\n' +
        '\\lim_{n \\to +\\infty} p_n = \\frac{b}{a + b} \\qquad \\text{et} \\qquad \\lim_{n \\to +\\infty} (1 - p_n) = \\frac{a}{a + b}.\n' +
        '$$\n' +
        '*Cas limites exclus ($a, b \\in [0, 1]$) :*\n' +
        '- $a + b = 0 \\iff a = 0 \\text{ et } b = 0 \\iff P = I_2$ : les deux états sont absorbants, toute loi $\\pi_0$ est invariante (perte d’unicité).\n' +
        '- $a + b = 2 \\iff a = 1 \\text{ et } b = 1 \\iff P = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$ : la raison vaut $1 - a - b = -1$, la chaîne est périodique de période $2$ et oscille sans converger dès que $p_0 \\neq \\frac{1}{2}$ !',
      agregNote:
        'Cette démonstration complète est un résultat **exigible** du programme de Terminale Maths Expertes. Observez que si $a + b = 1$ (lignes identiques), la convergence est même instantanée dès $n = 1$ ($q = 0$) ; si $a + b > 1$, la raison $q < 0$ fait converger $p_n$ vers $\\frac{b}{a+b}$ en oscillant de part et d’autre de la limite !'
    },
    {
      id: 'ex-exp-9-6',
      level: 'tle-exp',
      chapterId: 'exp-9',
      title: 'Chaîne de Markov régulière à 3 états : mobilité urbaine (vélo, métro, voiture)',
      difficulty: 2,
      duration: '20 min',
      tags: ['Chaînes de Markov', '3 états', 'Chaîne régulière', 'Système linéaire'],
      statement:
        'Dans une métropole, chaque habitant utilise chaque semaine l’un des trois modes de transport principaux : Vélo ($V$), Métro ($M$) ou Voiture ($C$). D’une semaine à l’autre, les changements d’habitudes sont modélisés par une chaîne de Markov $(X_n)_{n \\in \\mathbb{N}}$ de matrice de transition (dans l’ordre $V, M, C$) :\n' +
        '$$\n' +
        'P = \\begin{pmatrix} 0{,}6 & 0{,}4 & 0 \\\\ 0{,}1 & 0{,}6 & 0{,}3 \\\\ 0{,}1 & 0{,}4 & 0{,}5 \\end{pmatrix}.\n' +
        '$$\n' +
        '1. Interpréter concrètement le coefficient nul $P_{1,3} = 0$ ainsi que le coefficient $P_{2,3} = 0{,}3$. Vérifier que $P$ est stochastique.\n\n' +
        '2. Calculer $P^2$. En déduire que cette chaîne de Markov est **régulière** (justifier précisément la définition) et rappeler ce que garantit alors le théorème de convergence du cours.\n\n' +
        '3. Résoudre exactement le système $\\begin{cases} \\pi P = \\pi \\\\ x + y + z = 1 \\end{cases}$ pour déterminer l’unique distribution invariante $\\pi = \\begin{pmatrix} x & y & z \\end{pmatrix}$.\n\n' +
        '4. La mairie souhaite qu’à long terme au moins $45\\,\\%$ des déplacements se fassent en métro et moins de $35\\,\\%$ en voiture. Ses deux objectifs seront-ils atteints à l’équilibre ? Quelle est la part d’usagers du vélo au bout de $2$ semaines si, la semaine $0$, $100\\,\\%$ des habitants utilisaient la voiture ?',
      hints: [
        'Une chaîne de Markov de matrice $P$ est **régulière** s’il existe un entier $k \\ge 1$ tel que tous les coefficients de $P^k$ soient **strictement positifs** : ici $P$ possède un zéro, donc vérifier $P^2$ !',
        'Pour résoudre $\\pi P = \\pi$, regarder d’abord la première équation $0{,}6x + 0{,}1y + 0{,}1z = x$ et remplacer $y + z$ par $1 - x$ : on obtient $x$ immédiatement !'
      ],
      solution:
        '**1. Interprétation des coefficients et caractère stochastique**\n\n' +
        '- $P_{1,3} = 0$ signifie qu’un usager du vélo ($V$) ne passe jamais directement à la voiture ($C$) la semaine suivante (probabilité nulle).\n' +
        '- $P_{2,3} = 0{,}3$ signifie que $30\\,\\%$ des usagers du métro ($M$) passent à la voiture ($C$) la semaine suivante.\n' +
        '- Tous les coefficients de $P$ sont dans $[0, 1]$ et les sommes par ligne valent $0{,}6 + 0{,}4 + 0 = 1$, $0{,}1 + 0{,}6 + 0{,}3 = 1$ et $0{,}1 + 0{,}4 + 0{,}5 = 1$ : $P$ est stochastique.\n\n' +
        '**2. Calcul de $P^2$ et régularité de la chaîne**\n\n' +
        '$$\n' +
        'P^2 = \\begin{pmatrix} 0{,}6 & 0{,}4 & 0 \\\\ 0{,}1 & 0{,}6 & 0{,}3 \\\\ 0{,}1 & 0{,}4 & 0{,}5 \\end{pmatrix}\\begin{pmatrix} 0{,}6 & 0{,}4 & 0 \\\\ 0{,}1 & 0{,}6 & 0{,}3 \\\\ 0{,}1 & 0{,}4 & 0{,}5 \\end{pmatrix} = \\begin{pmatrix} 0{,}40 & 0{,}48 & 0{,}12 \\\\ 0{,}15 & 0{,}52 & 0{,}33 \\\\ 0{,}15 & 0{,}48 & 0{,}37 \\end{pmatrix}.\n' +
        '$$\n' +
        '*(Vérification des sommes par ligne : $0{,}40 + 0{,}48 + 0{,}12 = 1$ ; $0{,}15 + 0{,}52 + 0{,}33 = 1$ ; $0{,}15 + 0{,}48 + 0{,}37 = 1$.)*\n\n' +
        'Tous les coefficients de $P^2$ sont **strictement positifs** : la chaîne de Markov est donc **régulière** (même si $P$ contenait un zéro, il est possible de passer de tout état à tout autre en $2$ semaines).\n' +
        'D’après le théorème de convergence des chaînes régulières, la chaîne admet une **unique** distribution invariante $\\pi$, et pour toute distribution initiale $\\pi_0$, $\\pi_n = \\pi_0 P^n$ converge vers $\\pi$ lorsque $n \\to +\\infty$.\n\n' +
        '**3. Résolution exacte du système $\\pi P = \\pi$**\n\n' +
        'Notons $\\pi = \\begin{pmatrix} x & y & z \\end{pmatrix}$ avec $x, y, z \\ge 0$ et $x + y + z = 1$. L’équation matricielle $\\pi P = \\pi$ donne :\n' +
        '$$\n' +
        '\\begin{cases} 0{,}6 x + 0{,}1 y + 0{,}1 z = x \\\\ 0{,}4 x + 0{,}6 y + 0{,}4 z = y \\\\ 0{,}3 y + 0{,}5 z = z \\end{cases}\n' +
        '$$\n' +
        '- Dans la première équation, factorisons $0{,}1(y + z)$ et utilisons $y + z = 1 - x$ :\n' +
        '$$\n' +
        '0{,}1(1 - x) = 0{,}4 x \\iff 0{,}1 = 0{,}5 x \\iff x = 0{,}2.\n' +
        '$$\n' +
        '- La troisième équation donne $0{,}3 y = 0{,}5 z$, soit $z = \\dfrac{3}{5} y = 0{,}6 y$.\n' +
        '- En reportant $x = 0{,}2$ et $z = 0{,}6 y$ dans $x + y + z = 1$ :\n' +
        '$$\n' +
        '0{,}2 + y + 0{,}6 y = 1 \\iff 1{,}6 y = 0{,}8 \\iff y = 0{,}5, \\qquad \\text{d’où } z = 0{,}6 \\times 0{,}5 = 0{,}3.\n' +
        '$$\n' +
        '- *Vérification dans la deuxième équation (redondante) :* $0{,}4(0{,}2) + 0{,}6(0{,}5) + 0{,}4(0{,}3) = 0{,}08 + 0{,}30 + 0{,}12 = 0{,}50 = y$. Exact !\n\n' +
        'L’unique distribution invariante est donc **$\\pi = \\begin{pmatrix} 0{,}2 & 0{,}5 & 0{,}3 \\end{pmatrix}$**.\n\n' +
        '**4. Bilan des objectifs de la mairie et distribution à $2$ semaines**\n\n' +
        '- À long terme, la répartition tend vers **$20\\,\\%$ de vélo, $50\\,\\%$ de métro et $30\\,\\%$ de voiture**. Comme $50\\,\\% \\ge 45\\,\\%$ et $30\\,\\% < 35\\,\\%$, **les deux objectifs de la mairie seront atteints** à l’équilibre.\n' +
        '- Si $\\pi_0 = \\begin{pmatrix} 0 & 0 & 1 \\end{pmatrix}$ (100 % voiture), alors $\\pi_2 = \\pi_0 P^2$ est simplement la **troisième ligne** de $P^2$, soit $\\begin{pmatrix} 0{,}15 & 0{,}48 & 0{,}37 \\end{pmatrix}$ : au bout de $2$ semaines, **$15\\,\\%$** des habitants utilisent déjà le vélo.',
      agregNote:
        'Dans un système $\\pi P = \\pi$ à $3$ états, la somme des $3$ équations donne toujours l’identité triviale $x + y + z = x + y + z$ (car les sommes de lignes de $P$ valent $1$). Il y a donc toujours exactement une équation redondante : choisissez les deux équations les plus simples, associez-leur $x + y + z = 1$, et utilisez la troisième équation comme **vérification anti-erreur** !'
    },
    {
      id: 'ex-exp-9-7',
      level: 'tle-exp',
      chapterId: 'exp-9',
      title: 'Chaîne de Markov périodique : existence d’un état invariant mais absence de convergence',
      difficulty: 3,
      duration: '25 min',
      tags: ['Chaînes de Markov', 'Périodicité', 'Absence de convergence', 'Cesàro'],
      statement:
        'On considère la chaîne de Markov à $2$ états $\\{E_1, E_2\\}$ de matrice de transition :\n' +
        '$$\n' +
        'P = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}.\n' +
        '$$\n' +
        '1. Calculer $P^2$ et $P^3$, puis démontrer par récurrence que pour tout $k \\in \\mathbb{N}$, $P^{2k} = I_2$ et $P^{2k+1} = P$. Cette chaîne est-elle régulière ?\n\n' +
        '2. Déterminer toutes les distributions invariantes $\\pi = \\begin{pmatrix} x & y \\end{pmatrix}$ vérifiant $\\pi P = \\pi$.\n\n' +
        '3. Soit $\\pi_0 = \\begin{pmatrix} p_0 & 1 - p_0 \\end{pmatrix}$ une loi initiale quelconque ($p_0 \\in [0, 1]$). Exprimer $\\pi_n = \\pi_0 P^n$ selon la parité de $n$, et démontrer que la suite $(\\pi_n)_{n \\in \\mathbb{N}}$ **converge si et seulement si** $p_0 = \\dfrac{1}{2}$.\n\n' +
        '4. **Deux remèdes à la périodicité :**\n' +
        'a) *Moyenne de Cesàro :* pour $\\pi_0 = \\begin{pmatrix} 1 & 0 \\end{pmatrix}$, bien que $(\\pi_n)$ diverge, calculer la fréquence moyenne $\\bar{\\pi}_n = \\dfrac{1}{n}\\sum_{k=0}^{n-1} \\pi_k$ (en distinguant $n$ pair et $n$ impair) et montrer que $\\bar{\\pi}_n \\xrightarrow[n \\to +\\infty]{} \\left(\\dfrac{1}{2},\\; \\dfrac{1}{2}\\right)$.\n' +
        'b) *Chaîne paresseuse (lazy Markov chain) :* soit $\\alpha \\in ]0, 1[$. On remplace $P$ par $Q_\\alpha = (1 - \\alpha) I_2 + \\alpha P$. Montrer que $Q_\\alpha$ admet la **même** distribution invariante $\\pi = \\left(\\dfrac{1}{2},\\; \\dfrac{1}{2}\\right)$, qu’elle est régulière, et que $\\pi_0 Q_\\alpha^n$ converge vers $\\pi$ pour **toute** distribution initiale $\\pi_0$.',
      hints: [
        'Pour la question 3, rappeler qu’une suite converge vers une limite $L$ si et seulement si les deux sous-suites de rangs pairs $(\\pi_{2k})$ et de rangs impairs $(\\pi_{2k+1})$ convergent vers la **même** limite !',
        'Pour la question 4.b), expliciter la matrice $Q_\\alpha = \\begin{pmatrix} 1 - \\alpha & \\alpha \\\\ \\alpha & 1 - \\alpha \\end{pmatrix}$ : tous ses coefficients sont strictement positifs, et son étude analytique utilise la raison $1 - 2\\alpha \\in ]-1, 1[$ !'
      ],
      solution:
        '**1. Puissances de $P$ et non-régularité**\n\n' +
        'On calcule directement :\n' +
        '$$\n' +
        'P^2 = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} = I_2, \\qquad P^3 = P^2 P = P.\n' +
        '$$\n' +
        'Montrons par récurrence sur $k \\in \\mathbb{N}$ que $P^{2k} = I_2$ et $P^{2k+1} = P$ :\n' +
        '- *Initialisation ($k = 0$) :* $P^0 = I_2$ et $P^1 = P$. Vrai.\n' +
        '- *Hérédité :* si $P^{2k} = I_2$ et $P^{2k+1} = P$, alors $P^{2(k+1)} = P^{2k} P^2 = I_2 \\cdot I_2 = I_2$ et $P^{2(k+1)+1} = P^{2(k+1)} P = P$. Vrai.\n\n' +
        'Pour **tout** entier $n \\ge 1$, la matrice $P^n$ est égale soit à $I_2$, soit à $P$, et possède donc toujours exactement deux coefficients nuls : il n’existe aucun entier $n \\ge 1$ tel que tous les coefficients de $P^n$ soient strictement positifs. La chaîne **n’est pas régulière** (elle est *périodique de période $2$*).\n\n' +
        '**2. Distribution invariante**\n\n' +
        'Résolvons $\\pi P = \\pi$ avec $x, y \\ge 0$ et $x + y = 1$ :\n' +
        '$$\n' +
        '\\begin{pmatrix} x & y \\end{pmatrix}\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix} = \\begin{pmatrix} y & x \\end{pmatrix} = \\begin{pmatrix} x & y \\end{pmatrix} \\iff y = x.\n' +
        '$$\n' +
        'Combinée avec $x + y = 1$, cette condition donne $x = y = \\dfrac{1}{2}$.\n' +
        'Ainsi, malgré sa non-régularité, la chaîne admet bien une **unique distribution invariante** : $\\pi = \\begin{pmatrix} \\frac{1}{2} & \\frac{1}{2} \\end{pmatrix}$.\n\n' +
        '**3. Condition nécessaire et suffisante de convergence de $(\\pi_n)$**\n\n' +
        'Pour toute loi initiale $\\pi_0 = \\begin{pmatrix} p_0 & 1 - p_0 \\end{pmatrix}$, on a pour tout $k \\in \\mathbb{N}$ :\n' +
        '$$\n' +
        '\\pi_{2k} = \\pi_0 P^{2k} = \\pi_0 I_2 = \\begin{pmatrix} p_0 & 1 - p_0 \\end{pmatrix}, \\qquad \\pi_{2k+1} = \\pi_0 P^{2k+1} = \\pi_0 P = \\begin{pmatrix} 1 - p_0 & p_0 \\end{pmatrix}.\n' +
        '$$\n' +
        '- Si $p_0 = \\dfrac{1}{2}$, alors $1 - p_0 = \\dfrac{1}{2}$, donc la suite $(\\pi_n)$ est constante égale à $\\left(\\dfrac{1}{2}, \\dfrac{1}{2}\\right)$ et converge évidemment.\n' +
        '- Si $p_0 \\neq \\dfrac{1}{2}$, alors $p_0 \\neq 1 - p_0$ : les deux sous-suites $(\\pi_{2k})$ et $(\\pi_{2k+1})$ sont constantes mais de valeurs **distinctes**. La suite $(\\pi_n)$ oscille indéfiniment entre $(p_0, 1 - p_0)$ et $(1 - p_0, p_0)$ et **diverge** !\n\n' +
        'Conclusion : $(\\pi_n)$ converge si et seulement si $\\pi_0 = \\left(\\dfrac{1}{2},\\; \\dfrac{1}{2}\\right)$.\n\n' +
        '**4. Moyenne de Cesàro et chaîne paresseuse $Q_\\alpha$**\n\n' +
        'a) Pour $\\pi_0 = (1, 0)$, $\\pi_k$ vaut $(1, 0)$ si $k$ est pair et $(0, 1)$ si $k$ est impair.\n' +
        '- Si $n = 2m$ est pair ($m \\ge 1$), il y a exactement $m$ termes pairs et $m$ termes impairs parmi $k \\in \\{0, \\dots, 2m - 1\\}$, d’où :\n' +
        '$$\n' +
        '\\bar{\\pi}_{2m} = \\frac{1}{2m}(m,\\; m) = \\left(\\frac{1}{2},\\; \\frac{1}{2}\\right).\n' +
        '$$\n' +
        '- Si $n = 2m + 1$ est impair, il y a $m + 1$ termes pairs et $m$ termes impairs, d’où :\n' +
        '$$\n' +
        '\\bar{\\pi}_{2m+1} = \\left(\\frac{m + 1}{2m + 1},\\; \\frac{m}{2m + 1}\\right) \\xrightarrow[m \\to +\\infty]{} \\left(\\frac{1}{2},\\; \\frac{1}{2}\\right).\n' +
        '$$\n' +
        'Les deux sous-suites convergent vers la même limite : la fréquence moyenne de visite converge bien vers $\\pi = \\left(\\dfrac{1}{2},\\; \\dfrac{1}{2}\\right)$ !\n\n' +
        'b) Pour $\\alpha \\in ]0, 1[$, la matrice de la chaîne paresseuse est :\n' +
        '$$\n' +
        'Q_\\alpha = (1 - \\alpha) I_2 + \\alpha P = \\begin{pmatrix} 1 - \\alpha & \\alpha \\\\ \\alpha & 1 - \\alpha \\end{pmatrix}.\n' +
        '$$\n' +
        '- *Régularité :* comme $\\alpha \\in ]0, 1[$, on a $\\alpha > 0$ et $1 - \\alpha > 0$, donc tous les coefficients de $Q_\\alpha$ sont strictement positifs : $Q_\\alpha$ est régulière !\n' +
        '- *Invariance de $\\pi$ :* $\\pi Q_\\alpha = (1 - \\alpha)\\pi I_2 + \\alpha \\pi P = (1 - \\alpha)\\pi + \\alpha \\pi = \\pi$.\n' +
        '- *Convergence :* c’est le cas symétrique $a = b = \\alpha$ d’une chaîne à $2$ états ; pour $\\pi_n = (p_n, 1 - p_n)$, on obtient $p_n = \\dfrac{1}{2} + (1 - 2\\alpha)^n\\left(p_0 - \\dfrac{1}{2}\\right)$. Comme $\\alpha \\in ]0, 1[$, on a $|1 - 2\\alpha| < 1$, donc $\\pi_0 Q_\\alpha^n \\to \\left(\\dfrac{1}{2},\\; \\dfrac{1}{2}\\right)$ pour toute loi initiale $\\pi_0$ (et même en $1$ seule étape pour $\\alpha = \\dfrac{1}{2}$ !).',
      agregNote:
        'Cet exercice est un contre-exemple crucial à connaître par cœur : l’existence et même l’**unicité** d’une distribution invariante ne suffisent PAS à garantir la convergence de $\\pi_n = \\pi_0 P^n$ ! L’astuce de la *chaîne paresseuse* $Q = \\frac{1}{2}(I + P)$ est systématiquement utilisée dans les algorithmes MCMC (*Markov Chain Monte Carlo*) pour casser toute périodicité sans jamais altérer la distribution stationnaire.'
    },
    {
      id: 'ex-exp-9-8',
      level: 'tle-exp',
      chapterId: 'exp-9',
      title: 'Chaîne à deux états absorbants (ruine du joueur) : non-unicité de $\\pi$ et limite dépendante de $\\pi_0$',
      difficulty: 3,
      duration: '25 min',
      tags: ['Chaînes de Markov', 'États absorbants', 'Ruine du joueur', 'Convergence'],
      statement:
        'Un joueur dispose d’un capital entier compris entre $0$ € et $3$ €. Tant que son capital est égal à $1$ € ou $2$ €, il joue à pile ou face équilibré : il gagne $1$ € avec probabilité $\\dfrac{1}{2}$ et perd $1$ € avec probabilité $\\dfrac{1}{2}$. Dès que son capital atteint $0$ € (ruine) ou $3$ € (objectif atteint), la partie s’arrête définitivement.\n' +
        'Le capital après $n$ manches est modélisé par une chaîne de Markov sur les $4$ états $(0, 1, 2, 3)$ de matrice de transition :\n' +
        '$$\n' +
        'P = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ \\frac{1}{2} & 0 & \\frac{1}{2} & 0 \\\\ 0 & \\frac{1}{2} & 0 & \\frac{1}{2} \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}.\n' +
        '$$\n' +
        '1. Identifier les états absorbants et les états transitoires. Déterminer l’**ensemble de toutes les distributions invariantes** $\\pi = \\begin{pmatrix} x_0 & x_1 & x_2 & x_3 \\end{pmatrix}$ vérifiant $\\pi P = \\pi$. Pourquoi la distribution invariante n’est-elle pas unique ?\n\n' +
        '2. Calculer $P^2$, puis démontrer par récurrence que pour tout entier $k \\ge 1$ :\n' +
        '$$\n' +
        'P^{2k} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ \\frac{2}{3}\\!\\left(1 - \\frac{1}{4^k}\\right) & \\frac{1}{4^k} & 0 & \\frac{1}{3}\\!\\left(1 - \\frac{1}{4^k}\\right) \\\\ \\frac{1}{3}\\!\\left(1 - \\frac{1}{4^k}\\right) & 0 & \\frac{1}{4^k} & \\frac{2}{3}\\!\\left(1 - \\frac{1}{4^k}\\right) \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}.\n' +
        '$$\n\n' +
        '3. Calculer $P^{2k+1} = P^{2k} P$ et en déduire que la suite matricielle $(P^n)_{n \\in \\mathbb{N}}$ converge vers une matrice limite $P^\\infty$ que l’on explicitera.\n\n' +
        '4. **Interprétation probabiliste :** si le joueur commence avec $1$ €, quelles sont ses probabilités asymptotiques de ruine et de victoire ? Quelle est la limite de $\\pi_n = \\pi_0 P^n$ pour une distribution initiale quelconque $\\pi_0 = \\begin{pmatrix} a_0 & a_1 & a_2 & a_3 \\end{pmatrix}$ ? Contraster avec le cas d’une chaîne régulière.',
      hints: [
        'Pour la question 1, résoudre $\\pi P = \\pi$ : on obtient immédiatement $x_1 = 0$ et $x_2 = 0$, tandis que $x_0$ et $x_3$ restent libres sous la seule contrainte $x_0, x_3 \\ge 0$ et $x_0 + x_3 = 1$ !',
        'Pour la question 3, montrer que les deux sous-suites $(P^{2k})$ et $(P^{2k+1})$ convergent coefficient par coefficient vers la **même** matrice $P^\\infty$ !'
      ],
      solution:
        '**1. États absorbants et infinité de distributions invariantes**\n\n' +
        'Comme $P_{1,1} = 1$ (état $0$) et $P_{4,4} = 1$ (état $3$), les états **$0$ et $3$ sont absorbants** ; les états $1$ et $2$ sont transitoires.\n' +
        'Cherchons toutes les distributions invariantes $\\pi = \\begin{pmatrix} x_0 & x_1 & x_2 & x_3 \\end{pmatrix}$ (avec $x_i \\ge 0$ et $x_0 + x_1 + x_2 + x_3 = 1$) vérifiant $\\pi P = \\pi$ :\n' +
        '$$\n' +
        '\\begin{cases} x_0 + \\frac{1}{2} x_1 = x_0 \\\\ \\frac{1}{2} x_2 = x_1 \\\\ \\frac{1}{2} x_1 = x_2 \\\\ \\frac{1}{2} x_2 + x_3 = x_3 \\end{cases} \\iff \\begin{cases} x_1 = 0 \\\\ x_2 = 0 \\end{cases}\n' +
        '$$\n' +
        'Les coordonnées $x_0$ et $x_3$ n’apparaissent plus que dans la contrainte $x_0 + x_3 = 1$ ($x_0, x_3 \\ge 0$). L’ensemble des distributions invariantes est donc le segment infini :\n' +
        '$$\n' +
        '\\big\\{\\, (t,\\; 0,\\; 0,\\; 1 - t) \\;\\big|\\; t \\in [0, 1] \\,\\big\\}.\n' +
        '$$\n' +
        'La distribution invariante n’est pas unique parce que la chaîne possède **deux états absorbants distincts** (toute combinaison convexe de $(1, 0, 0, 0)$ et $(0, 0, 0, 1)$ reste invariante) : en particulier la chaîne n’est pas régulière.\n\n' +
        '**2. Calcul de $P^2$ et démonstration par récurrence de $P^{2k}$**\n\n' +
        'Calculons directement $P^2$ :\n' +
        '$$\n' +
        'P^2 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ \\frac{1}{2} & 0 & \\frac{1}{2} & 0 \\\\ 0 & \\frac{1}{2} & 0 & \\frac{1}{2} \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ \\frac{1}{2} & 0 & \\frac{1}{2} & 0 \\\\ 0 & \\frac{1}{2} & 0 & \\frac{1}{2} \\\\ 0 & 0 & 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ \\frac{1}{2} & \\frac{1}{4} & 0 & \\frac{1}{4} \\\\ \\frac{1}{4} & 0 & \\frac{1}{4} & \\frac{1}{2} \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}.\n' +
        '$$\n' +
        'Démontrons par récurrence sur $k \\ge 1$ la formule donnée pour $P^{2k}$ :\n' +
        '- *Initialisation ($k = 1$) :* $\\dfrac{2}{3}\\left(1 - \\dfrac{1}{4}\\right) = \\dfrac{1}{2}$ et $\\dfrac{1}{3}\\left(1 - \\dfrac{1}{4}\\right) = \\dfrac{1}{4}$. On retrouve exactement $P^2$. Vrai.\n' +
        '- *Hérédité :* supposons la formule vraie au rang $k \\ge 1$, et calculons $P^{2k+2} = P^{2k} P^2$ :\n' +
        '  - Les lignes $1$ et $4$ restent respectivement $(1, 0, 0, 0)$ et $(0, 0, 0, 1)$.\n' +
        '  - Ligne $2$ de $P^{2k} P^2$ :\n' +
        '    - col. 1 : $\\dfrac{2}{3}(1 - 4^{-k}) \\cdot 1 + 4^{-k} \\cdot \\dfrac{1}{2} = \\dfrac{2}{3} - \\left(\\dfrac{2}{3} - \\dfrac{1}{2}\\right)4^{-k} = \\dfrac{2}{3} - \\dfrac{1}{6} 4^{-k} = \\dfrac{2}{3}\\left(1 - 4^{-(k+1)}\\right)$ ;\n' +
        '    - col. 2 : $4^{-k} \\cdot \\dfrac{1}{4} = 4^{-(k+1)}$ ; col. 3 : $0$ ;\n' +
        '    - col. 4 : $4^{-k} \\cdot \\dfrac{1}{4} + \\dfrac{1}{3}(1 - 4^{-k}) = \\dfrac{1}{3} - \\dfrac{1}{12} 4^{-k} = \\dfrac{1}{3}\\left(1 - 4^{-(k+1)}\\right)$.\n' +
        '  - Par symétrie exacte entre les états $(0, 1)$ et $(3, 2)$, la ligne $3$ donne $\\left(\\dfrac{1}{3}(1 - 4^{-(k+1)}),\\; 0,\\; 4^{-(k+1)},\\; \\dfrac{2}{3}(1 - 4^{-(k+1)})\\right)$.\n' +
        'La formule est donc démontrée pour tout $k \\ge 1$.\n\n' +
        '**3. Calcul de $P^{2k+1}$ et limite $P^\\infty$**\n\n' +
        'En multipliant $P^{2k}$ à droite par $P$ :\n' +
        '$$\n' +
        'P^{2k+1} = P^{2k} P = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ \\frac{2}{3}\\!\\left(1 - \\frac{1}{4^k}\\right) + \\frac{1}{2 \\cdot 4^k} & 0 & \\frac{1}{2 \\cdot 4^k} & \\frac{1}{3}\\!\\left(1 - \\frac{1}{4^k}\\right) \\\\ \\frac{1}{3}\\!\\left(1 - \\frac{1}{4^k}\\right) & \\frac{1}{2 \\cdot 4^k} & 0 & \\frac{2}{3}\\!\\left(1 - \\frac{1}{4^k}\\right) + \\frac{1}{2 \\cdot 4^k} \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}.\n' +
        '$$\n' +
        'Comme $\\lim_{k \\to +\\infty} \\dfrac{1}{4^k} = 0$, les deux sous-suites $(P^{2k})$ et $(P^{2k+1})$ convergent vers la **même** matrice limite :\n' +
        '$$\n' +
        'P^\\infty = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ \\frac{2}{3} & 0 & 0 & \\frac{1}{3} \\\\ \\frac{1}{3} & 0 & 0 & \\frac{2}{3} \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}.\n' +
        '$$\n' +
        'Ainsi la suite $(P^n)_{n \\in \\mathbb{N}}$ converge vers $P^\\infty$.\n\n' +
        '**4. Interprétation probabiliste et dépendance vis-à-vis de $\\pi_0$**\n\n' +
        '- Si le joueur part avec $1$ € ($\\pi_0 = (0, 1, 0, 0)$), $\\pi_n \\to \\left(\\dfrac{2}{3}, 0, 0, \\dfrac{1}{3}\\right)$ : le jeu finit presque sûrement par s’arrêter (probabilité $0$ de rester en $1$ ou $2$), avec une probabilité **$\\dfrac{2}{3}$ de ruine** et **$\\dfrac{1}{3}$ de victoire** (en partant avec $2$ €, c’est symétriquement $\\dfrac{1}{3}$ de ruine et $\\dfrac{2}{3}$ de victoire).\n' +
        '- Pour une distribution initiale générale $\\pi_0 = (a_0, a_1, a_2, a_3)$ :\n' +
        '$$\n' +
        '\\lim_{n \\to +\\infty} \\pi_n = \\pi_0 P^\\infty = \\left(a_0 + \\frac{2}{3}a_1 + \\frac{1}{3}a_2,\\; 0,\\; 0,\\; \\frac{1}{3}a_1 + \\frac{2}{3}a_2 + a_3\\right).\n' +
        '$$\n' +
        'Contrairement à une chaîne régulière (où toutes les lignes de $P^\\infty$ sont identiques et où la limite est indépendante de $\\pi_0$), ici les lignes de $P^\\infty$ sont différentes et la distribution limite **dépend de la loi initiale $\\pi_0$** (tout en appartenant bien sûr à l’ensemble des distributions invariantes de la question 1 !).',
      agregNote:
        'Dans le jeu équitable de la ruine du joueur entre $0$ et $N$ € en partant d’un capital initial $k \\in \\{0, \\dots, N\\}$, la probabilité de victoire vaut toujours $\\dfrac{k}{N}$ (ici $\\frac{1}{3}$ et $\\frac{2}{3}$ !). En probabilités supérieures, ce résultat s’obtient en deux lignes grâce au **théorème d’arrêt des martingales** : comme le jeu est équitable, l’espérance finale $N \\cdot \\mathbb{P}(\\text{victoire}) + 0 \\cdot \\mathbb{P}(\\text{ruine})$ égale la mise initiale $k$ !'
    },
    {
      id: 'ex-exp-9-9',
      level: 'tle-exp',
      chapterId: 'exp-9',
      title: 'Algorithme PageRank de Google ($d = 0{,}85$) : matrice stochastique et classement (Défi Majorant)',
      difficulty: 4,
      duration: '35 min',
      tags: ['PageRank', 'Chaînes de Markov', 'Matrice de Google', 'Passerelle MPSI'],
      statement:
        'En 1998, Larry Page et Sergey Brin fondent le moteur de recherche Google autour de l’algorithme **PageRank**, qui modélise un internaute naviguant au hasard sur le web par une chaîne de Markov.\n\n' +
        'On considère un mini-web formé de $3$ pages : une encyclopédie $A$, un blog $B$ et un portail $C$, reliés par les liens hypertextes suivants :\n' +
        '- $A$ pointe vers $B$ et $C$ ;\n' +
        '- $B$ pointe vers $A$ et $C$ ;\n' +
        '- $C$ pointe uniquement vers $A$.\n\n' +
        '1. **Navigation pure :** l’internaute clique de manière équiprobable sur l’un des liens sortants de la page où il se trouve. Écrire la matrice de transition $M$ associée (dans l’ordre $A, B, C$).\n\n' +
        '2. **Matrice de Google avec facteur d’amortissement $d = 0{,}85$ :** pour éviter que l’internaute ne reste bloqué dans des pièges ou des cycles périodiques, on suppose qu’à chaque étape :\n' +
        '- avec probabilité $d = 0{,}85$, il suit un lien hypertexte selon la matrice $M$ ;\n' +
        '- avec probabilité $1 - d = 0{,}15$, il se « téléporte » uniformément vers l’une des $3$ pages (probabilité $\\dfrac{1 - d}{3} = 0{,}05$ pour chacune).\n' +
        'La matrice de transition obtenue est la **matrice de Google** :\n' +
        '$$\n' +
        'G = d\\, M + \\frac{1 - d}{3}\\, J_3, \\qquad \\text{où } J_3 = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 1 & 1 \\\\ 1 & 1 & 1 \\end{pmatrix}.\n' +
        '$$\n' +
        'a) Écrire explicitement la matrice $G$ et vérifier qu’elle est stochastique.\n' +
        'b) Expliquer en une phrase pourquoi l’introduction de $d \\in ]0, 1[$ garantit que $G$ est **toujours régulière**, quel que soit le graphe du web initial, et en déduire l’existence et l’unicité du vecteur PageRank $\\pi = \\begin{pmatrix} x & y & z \\end{pmatrix}$.\n\n' +
        '3. **Calcul exact du PageRank :**\n' +
        'a) En utilisant le fait que $\\pi J_3 = \\begin{pmatrix} 1 & 1 & 1 \\end{pmatrix}$ (car $x + y + z = 1$), montrer que l’équation $\\pi G = \\pi$ se réduit au système :\n' +
        '$$\n' +
        '\\begin{cases} x = 0{,}425\\, y + 0{,}85\\, z + 0{,}05 \\\\ y = 0{,}425\\, x + 0{,}05 \\\\ z = 0{,}425\\,(x + y) + 0{,}05 \\end{cases}\n' +
        '$$\n' +
        'b) Résoudre exactement ce système (sans arrondis intermédiaires !) en commençant par la troisième équation, puis donner les valeurs exactes sous forme de fractions irréductibles et des valeurs approchées à $10^{-3}$ près de $x, y, z$.\n\n' +
        '4. **Classement et analyse :** classer les trois pages par ordre décroissant de PageRank. Expliquer pourquoi la page $A$ devance nettement la page $C$, alors que $A$ et $C$ reçoivent toutes deux exactement $2$ liens entrants ! Comparer également avec le cas sans amortissement ($d = 1$).',
      hints: [
        'Dans la question 3.b), remplacer $x + y$ par $1 - z$ dans la troisième équation $z = 0{,}425(x + y) + 0{,}05$ : on trouve une fraction remarquablement simple pour $z$ !',
        'Une fois $z = \\dfrac{1}{3}$ trouvé, reporter $y = 0{,}425 x + 0{,}05$ dans l’équation $x + y = 1 - z = \\dfrac{2}{3}$, en passant en fractions ($0{,}425 = \\dfrac{17}{40}$ et $0{,}05 = \\dfrac{1}{20}$) pour un calcul exact irréprochable.'
      ],
      solution:
        '**1. Matrice de transition pure $M$**\n\n' +
        '- Depuis $A$ ($2$ liens sortants vers $B$ et $C$) : ligne $\\left(0,\\; \\dfrac{1}{2},\\; \\dfrac{1}{2}\\right)$.\n' +
        '- Depuis $B$ ($2$ liens sortants vers $A$ et $C$) : ligne $\\left(\\dfrac{1}{2},\\; 0,\\; \\dfrac{1}{2}\\right)$.\n' +
        '- Depuis $C$ ($1$ lien sortant vers $A$) : ligne $(1,\\; 0,\\; 0)$.\n' +
        'D’où :\n' +
        '$$\n' +
        'M = \\begin{pmatrix} 0 & \\frac{1}{2} & \\frac{1}{2} \\\\ \\frac{1}{2} & 0 & \\frac{1}{2} \\\\ 1 & 0 & 0 \\end{pmatrix}.\n' +
        '$$\n\n' +
        '**2. Matrice de Google $G$ et régularité universelle**\n\n' +
        'a) Avec $d = 0{,}85$ et $\\dfrac{1 - d}{3} = 0{,}05$ :\n' +
        '$$\n' +
        'G = 0{,}85 M + 0{,}05 J_3 = \\begin{pmatrix} 0 & 0{,}425 & 0{,}425 \\\\ 0{,}425 & 0 & 0{,}425 \\\\ 0{,}85 & 0 & 0 \\end{pmatrix} + \\begin{pmatrix} 0{,}05 & 0{,}05 & 0{,}05 \\\\ 0{,}05 & 0{,}05 & 0{,}05 \\\\ 0{,}05 & 0{,}05 & 0{,}05 \\end{pmatrix} = \\begin{pmatrix} 0{,}05 & 0{,}475 & 0{,}475 \\\\ 0{,}475 & 0{,}05 & 0{,}475 \\\\ 0{,}90 & 0{,}05 & 0{,}05 \\end{pmatrix}.\n' +
        '$$\n' +
        'Tous les coefficients sont dans $[0, 1]$ et la somme de chaque ligne vaut $1$ ($0{,}05 + 0{,}475 + 0{,}475 = 1$ ; $0{,}90 + 0{,}05 + 0{,}05 = 1$) : $G$ est stochastique.\n\n' +
        'b) Tous les coefficients de $G$ sont supérieurs ou égaux à $\\dfrac{1 - d}{3} = 0{,}05 > 0$ : la matrice $G$ a donc tous ses coefficients **strictement positifs** dès la puissance $1$. Elle est automatiquement **régulière** (même si $M$ possédait des états absorbants ou des cycles périodiques !). D’après le théorème de convergence des chaînes régulières, il existe donc une **unique distribution invariante $\\pi$** vérifiant $\\pi G = \\pi$, et $\\pi_0 G^n \\to \\pi$ pour toute loi initiale $\\pi_0$.\n\n' +
        '**3. Résolution exacte du système PageRank**\n\n' +
        'a) Comme $\\pi = (x, y, z)$ vérifie $x + y + z = 1$, on a $\\pi J_3 = (x + y + z,\\; x + y + z,\\; x + y + z) = (1, 1, 1)$. L’équation $\\pi G = \\pi$ s’écrit donc $\\pi = 0{,}85\\,(\\pi M) + 0{,}05\\,(1, 1, 1)$, ce qui donne exactement composante par composante :\n' +
        '$$\n' +
        '\\begin{cases} x = 0{,}425\\, y + 0{,}85\\, z + 0{,}05 \\\\ y = 0{,}425\\, x + 0{,}05 \\\\ z = 0{,}425\\,(x + y) + 0{,}05 \\end{cases}\n' +
        '$$\n\n' +
        'b) Résolvons exactement en commençant par la troisième équation :\n' +
        '- Comme $x + y = 1 - z$, la troisième équation devient :\n' +
        '$$\n' +
        'z = 0{,}425(1 - z) + 0{,}05 \\iff 1{,}425\\, z = 0{,}475 \\iff z = \\frac{0{,}475}{1{,}425} = \\frac{1}{3}\n' +
        '$$\n' +
        '*(car $3 \\times 0{,}475 = 1{,}425$ exactement !)*. \n' +
        '- On en déduit $x + y = 1 - z = \\dfrac{2}{3}$. Reportons $y = 0{,}425\\, x + 0{,}05 = \\dfrac{17}{40} x + \\dfrac{1}{20}$ dans $x + y = \\dfrac{2}{3}$ :\n' +
        '$$\n' +
        'x + \\frac{17}{40} x + \\frac{1}{20} = \\frac{2}{3} \\iff \\frac{57}{40} x = \\frac{2}{3} - \\frac{1}{20} = \\frac{40 - 3}{60} = \\frac{37}{60}.\n' +
        '$$\n' +
        'D’où :\n' +
        '$$\n' +
        'x = \\frac{37}{60} \\times \\frac{40}{57} = \\frac{37 \\times 2}{3 \\times 57} = \\frac{74}{171}.\n' +
        '$$\n' +
        '- Enfin :\n' +
        '$$\n' +
        'y = \\frac{2}{3} - \\frac{74}{171} = \\frac{114 - 74}{171} = \\frac{40}{171}, \\qquad z = \\frac{1}{3} = \\frac{57}{171}.\n' +
        '$$\n' +
        '*(Vérification dans la première équation : $\\frac{17}{40}\\cdot\\frac{40}{171} + \\frac{17}{20}\\cdot\\frac{57}{171} + \\frac{1}{20} = \\frac{17}{171} + \\frac{17 \\times 3}{20 \\times 9} + \\frac{1}{20}$ ; mieux : $\\frac{17}{171} + \\frac{17}{60} + \\frac{1}{20} = \\frac{17}{171} + \\frac{20}{60} = \\frac{17}{171} + \\frac{57}{171} = \\frac{74}{171} = x$. Exact !)*\n\n' +
        'Les valeurs approchées à $10^{-3}$ près sont :\n' +
        '$$\n' +
        'x = \\frac{74}{171} \\approx 0{,}433, \\qquad y = \\frac{40}{171} \\approx 0{,}234, \\qquad z = \\frac{1}{3} \\approx 0{,}333.\n' +
        '$$\n\n' +
        '**4. Classement PageRank et comparaison avec $d = 1$**\n\n' +
        'Le classement des pages par pertinence décroissante est :\n' +
        '$$\n' +
        '\\mathbf{1^{re} : A\\; (43{,}3\\,\\%)} \\quad > \\quad \\mathbf{2^{e} : C\\; (33{,}3\\,\\%)} \\quad > \\quad \\mathbf{3^{e} : B\\; (23{,}4\\,\\%)}.\n' +
        '$$\n' +
        '- *Pourquoi $A$ bat-elle nettement $C$ malgré le même nombre ($2$) de liens entrants ?* Parce que $C$ (qui a elle-même une forte notoriété) transfère **$100\\,\\%$** de son poids vers $A$ (et $B$ lui en transfère $50\\,\\%$), tandis que $A$ et $B$ divisent chacune leur poids par deux ($50\\,\\%$) vers $C$. Dans PageRank, recevoir un lien exclusif d’une page importante vaut beaucoup plus que recevoir des liens dilués !\n' +
        '- *Comparaison avec $d = 1$ (navigation sans amortissement) :* le système $\\pi M = \\pi$ donne $z = \\frac{1}{2}(1 - z) \\implies z = \\frac{1}{3}$, $y = \\frac{1}{2}x$ et $x + \\frac{1}{2}x = \\frac{2}{3} \\implies x = \\frac{4}{9} \\approx 0{,}444$ et $y = \\frac{2}{9} \\approx 0{,}222$. L’amortissement ($d = 0{,}85$) rapproche très légèrement les scores de la loi uniforme $(\\frac{1}{3}, \\frac{1}{3}, \\frac{1}{3})$ tout en préservant l’ordre strict $A > C > B$ et en garantissant la convergence rapide de la méthode des puissances itérées.',
      agregNote:
        'Sur le vrai web (plusieurs dizaines de milliards de pages), on ne résout évidemment pas $\\pi G = \\pi$ par pivot de Gauss : on calcule $\\pi_{k+1} = \\pi_k G$ (méthode de la puissance itérée). Un théorème profond (Perron–Frobenius) prouve que la deuxième valeur propre de $G$ en module est bornée par $d = 0{,}85$ : comme $0{,}85^{50} \\approx 3 \\times 10^{-4}$, une cinquantaine d’itérations suffisent pour classer l’ensemble du web mondial !'
    }
  );
})();
