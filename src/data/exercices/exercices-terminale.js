(function () {
  window.THEOREME_DATA = window.THEOREME_DATA || { exercises: [] };

  window.THEOREME_DATA.exercises.push(
    // =========================================================================
    // TERMINALE SPÉCIALITÉ (tle-spe) — 22 exercices couvrant tle-1 à tle-13
    // =========================================================================
    {
      id: 'ex-tle-1-1',
      level: 'tle-spe',
      chapterId: 'tle-1',
      title: 'Dénombrement : combinaisons, comités et chemins sur un quadrillage',
      difficulty: 2,
      duration: '18 min',
      tags: ['Combinatoire', 'Combinaisons', 'Binôme'],
      statement:
        'Un lycée compte $12$ élèves de Terminale Spécialité dont $7$ filles et $5$ garçons.\n\n' +
        '1. Combien de délégations distinctes de $4$ élèves peut-on former ?\n\n' +
        '2. Combien de délégations de $4$ élèves contiennent :\n' +
        '- a) exactement $2$ filles et $2$ garçons ?\n' +
        '- b) au moins une fille ?\n\n' +
        '3. Sur un quadrillage, un robot part de $O(0\\,;\\, 0)$ pour rejoindre $A(6\\,;\\, 4)$ en effectuant uniquement des pas d’une unité vers la droite ($D$) ou vers le haut ($H$). Combien de chemins distincts existent ?',
      hints: [
        'Pour « au moins une fille », passez par le **complémentaire** : retranchez au total le nombre de délégations sans aucune fille (uniquement des garçons).',
        'Un chemin de $(0,0)$ à $(6,4)$ est entièrement déterminé par un mot de $6 + 4 = 10$ lettres composé de $6$ lettres $D$ et $4$ lettres $H$ : il suffit de choisir les $4$ positions des $H$ parmi $10$ !'
      ],
      solution:
        '**1. Nombre total de délégations**\n\n' +
        'L’ordre ne compte pas et les élèves sont distincts : il s’agit de choisir une combinaison de $4$ éléments parmi $12$ :\n' +
        '$$\n' +
        '\\binom{12}{4} = \\frac{12 \\times 11 \\times 10 \\times 9}{4 \\times 3 \\times 2 \\times 1} = 11 \\times 5 \\times 9 = 495.\n' +
        '$$\n\n' +
        '**2. Délégations avec contraintes**\n\n' +
        '- a) Par le principe multiplicatif, on choisit $2$ filles parmi $7$ **et** $2$ garçons parmi $5$ :\n' +
        '$$\n' +
        '\\binom{7}{2} \\times \\binom{5}{2} = \\frac{7 \\times 6}{2} \\times \\frac{5 \\times 4}{2} = 21 \\times 10 = 210.\n' +
        '$$\n' +
        '- b) Passons par l’événement contraire (« aucune fille », c’est-à-dire $4$ garçons parmi $5$) :\n' +
        '$$\n' +
        '\\binom{12}{4} - \\binom{5}{4} = 495 - 5 = 490.\n' +
        '$$\n\n' +
        '**3. Nombre de chemins sur le quadrillage**\n\n' +
        'Tout chemin de $(0\\,;\\, 0)$ à $(6\\,;\\, 4)$ comporte exactement $6$ déplacements $D$ et $4$ déplacements $H$, soit $10$ pas au total. Choisir un chemin revient à choisir les $4$ étapes où l’on effectue un pas $H$ parmi les $10$ étapes :\n' +
        '$$\n' +
        '\\binom{10}{4} = \\frac{10 \\times 9 \\times 8 \\times 7}{24} = 210 \\text{ chemins.}\n' +
        '$$',
      agregNote:
        'Le codage bijectif des chemins d’un quadrillage par des suites binaires de longueur $p + q$ est une idée maîtresse de la combinatoire : il donne une démonstration visuelle immédiate de la relation de Pascal $\\binom{n}{k} = \\binom{n-1}{k-1} + \\binom{n-1}{k}$ (selon que le dernier pas est $H$ ou $D$).'
    },
    {
      id: 'ex-tle-1-2',
      level: 'tle-spe',
      chapterId: 'tle-1',
      title: 'Identité de Vandermonde et somme pondérée $k\\binom{n}{k}$ (Défi Majorant)',
      difficulty: 4,
      duration: '25 min',
      tags: ['Combinatoire', 'Binôme', 'Preuve combinatoire', 'Défi Majorant'],
      statement:
        'Soit $n \\in \\mathbb{N}^*$.\n\n' +
        '1. Démontrer, pour tout entier $k$ tel que $1 \\le k \\le n$, la formule du capitaine :\n' +
        '$$\n' +
        'k\\binom{n}{k} = n\\binom{n-1}{k-1},\n' +
        '$$\n' +
        'd’abord algébriquement, puis par un argument combinatoire.\n\n' +
        '2. En déduire la valeur exacte de la somme $S_n = \\sum_{k=0}^{n} k\\binom{n}{k}$.\n\n' +
        '3. **Identité de Vandermonde :** en comptant de deux façons le nombre de sous-ensembles à $n$ éléments d’un ensemble de $2n$ éléments partagé en $n$ boules blanches et $n$ boules noires, démontrer que :\n' +
        '$$\n' +
        '\\sum_{k=0}^{n} \\binom{n}{k}^2 = \\binom{2n}{n}.\n' +
        '$$',
      hints: [
        'Pour l’argument combinatoire de la question 1, comptez le nombre de façons de choisir une équipe de $k$ joueurs parmi $n$ **et** un capitaine au sein de cette équipe.',
        'Pour la question 2, sortez le facteur $n$ de la somme et effectuez le changement d’indice $j = k - 1$ pour reconnaître $\\sum_{j=0}^{n-1} \\binom{n-1}{j} = 2^{n-1}$.'
      ],
      solution:
        '**1. Formule du capitaine**\n\n' +
        '- *Preuve algébrique :* pour $1 \\le k \\le n$,\n' +
        '$$\n' +
        'k\\binom{n}{k} = k \\cdot \\frac{n!}{k!(n - k)!} = \\frac{n \\cdot (n - 1)!}{(k - 1)![(n - 1) - (k - 1)]!} = n\\binom{n-1}{k-1}.\n' +
        '$$\n' +
        '- *Preuve combinatoire :* comptons les couples $(\\text{équipe de } k \\text{ joueurs}, \\text{capitaine})$ formés à partir de $n$ joueurs :\n' +
        '  - Méthode 1 : choisir l’équipe de $k$ joueurs ($\\binom{n}{k}$ choix) puis désigner son capitaine parmi ces $k$ joueurs ($k$ choix) $\\implies k\\binom{n}{k}$.\n' +
        '  - Méthode 2 : choisir d’abord le capitaine parmi les $n$ joueurs ($n$ choix) puis compléter l’équipe avec $k - 1$ coéquipiers parmi les $n - 1$ restants ($\\binom{n-1}{k-1}$ choix) $\\implies n\\binom{n-1}{k-1}$.\n\n' +
        '**2. Calcul de $S_n$**\n\n' +
        'Le terme $k = 0$ est nul, donc par changement d’indice $j = k - 1$ :\n' +
        '$$\n' +
        'S_n = \\sum_{k=1}^{n} k\\binom{n}{k} = n\\sum_{k=1}^{n} \\binom{n-1}{k-1} = n\\sum_{j=0}^{n-1} \\binom{n-1}{j} = n \\cdot 2^{n-1}.\n' +
        '$$\n\n' +
        '**3. Identité de Vandermonde**\n\n' +
        'Dans une urne contenant $n$ boules blanches et $n$ boules noires (soit $2n$ boules discernables), le nombre total de tirages simultanés de $n$ boules vaut $\\binom{2n}{n}$.\n' +
        'On peut aussi partitionner ces tirages selon le nombre $k \\in \\{0, \\dots, n\\}$ de boules blanches tirées (ce qui impose de tirer $n - k$ boules noires) :\n' +
        '$$\n' +
        '\\binom{2n}{n} = \\sum_{k=0}^{n} \\binom{n}{k}\\binom{n}{n - k}.\n' +
        '$$\n' +
        'Or, par symétrie des coefficients binomiaux, $\\binom{n}{n - k} = \\binom{n}{k}$, d’où :\n' +
        '$$\n' +
        '\\sum_{k=0}^{n} \\binom{n}{k}^2 = \\binom{2n}{n}.\n' +
        '$$',
      agregNote:
        'La technique du **double comptage** (compter un même ensemble fini de deux façons différentes) est l’arme absolue des olympiades et de la CPGE MPSI. Remarquez aussi qu’en dérivant $(1 + x)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^k$ puis en évaluant en $x = 1$, on retrouve $S_n = n 2^{n-1}$ en une ligne !'
    },
    {
      id: 'ex-tle-2-1',
      level: 'tle-spe',
      chapterId: 'tle-2',
      title: 'Récurrence, monotonie et convergence d’une suite homographique',
      difficulty: 2,
      duration: '22 min',
      tags: ['Suites', 'Récurrence', 'Convergence monotone'],
      statement:
        'On considère la suite $(u_n)$ définie par $u_0 = 1$ et, pour tout $n \\in \\mathbb{N}$ :\n' +
        '$$\n' +
        'u_{n+1} = \\frac{4u_n + 2}{u_n + 3}.\n' +
        '$$\n' +
        '1. Soit $f(x) = \\dfrac{4x + 2}{x + 3}$ sur $[0\\,;\\, +\\infty[$. Étudier les variations de $f$ sur $[0\\,;\\, +\\infty[$.\n\n' +
        '2. Démontrer par récurrence que, pour tout entier naturel $n$, $1 \\le u_n \\le u_{n+1} \\le 2$.\n\n' +
        '3. En déduire que la suite $(u_n)$ converge vers une limite $\\ell \\in [1\\,;\\, 2]$, puis déterminer la valeur exacte de $\\ell$.',
      hints: [
        'Pour l’hérédité de $1 \\le u_n \\le u_{n+1} \\le 2$, appliquez la fonction **croissante** $f$ aux quatre membres de l’inégalité et vérifiez que $f(1) \\ge 1$ et $f(2) = 2$ !',
        'Comme $f$ est continue sur $[1\\,;\\, 2]$ et $u_{n+1} = f(u_n)$, la limite $\\ell$ vérifie nécessairement l’équation du point fixe $f(\\ell) = \\ell$.'
      ],
      solution:
        '**1. Variations de $f$ sur $[0\\,;\\, +\\infty[$**\n\n' +
        '$f$ est rationnelle, donc dérivable sur $[0\\,;\\, +\\infty[$ (car $x + 3 \\ge 3 > 0$) :\n' +
        '$$\n' +
        'f\'(x) = \\frac{4(x + 3) - (4x + 2)(1)}{(x + 3)^2} = \\frac{10}{(x + 3)^2} > 0.\n' +
        '$$\n' +
        'Donc **$f$ est strictement croissante sur $[0\\,;\\, +\\infty[$**.\n\n' +
        '**2. Récurrence : $\\mathcal{P}(n) : \\text{« } 1 \\le u_n \\le u_{n+1} \\le 2 \\text{ »}$**\n\n' +
        '- *Initialisation ($n = 0$) :* $u_0 = 1$ et $u_1 = \\dfrac{4(1) + 2}{1 + 3} = \\dfrac{6}{4} = 1{,}5$. On a bien $1 \\le 1 \\le 1{,}5 \\le 2$, donc $\\mathcal{P}(0)$ est vraie.\n' +
        '- *Hérédité :* supposons $\\mathcal{P}(n)$ vraie pour un entier $n \\ge 0$ fixé, soit $1 \\le u_n \\le u_{n+1} \\le 2$.\n' +
        '  Puisque $f$ est croissante sur $[0\\,;\\, +\\infty[$, elle conserve l’ordre :\n' +
        '  $$\n' +
        '  f(1) \\le f(u_n) \\le f(u_{n+1}) \\le f(2).\n' +
        '  $$\n' +
        '  Or $f(1) = 1{,}5 \\ge 1$, $f(u_n) = u_{n+1}$, $f(u_{n+1}) = u_{n+2}$ et $f(2) = \\dfrac{10}{5} = 2$. Ainsi :\n' +
        '  $$\n' +
        '  1 \\le u_{n+1} \\le u_{n+2} \\le 2,\n' +
        '  $$\n' +
        '  ce qui établit $\\mathcal{P}(n + 1)$.\n' +
        '- *Conclusion :* par le principe de récurrence, pour tout $n \\in \\mathbb{N}$, $1 \\le u_n \\le u_{n+1} \\le 2$.\n\n' +
        '**3. Convergence et calcul de $\\ell$**\n\n' +
        'La suite $(u_n)$ est **croissante** et **majorée par $2$**. D’après le **théorème de convergence monotone**, elle converge vers une limite finie $\\ell \\in [1\\,;\\, 2]$.\n' +
        'Comme $f$ est continue sur $[1\\,;\\, 2]$ et $u_{n+1} = f(u_n)$, d’après le théorème du point fixe, $\\ell$ vérifie $f(\\ell) = \\ell$ :\n' +
        '$$\n' +
        '\\frac{4\\ell + 2}{\\ell + 3} = \\ell \\iff 4\\ell + 2 = \\ell^2 + 3\\ell \\iff \\ell^2 - \\ell - 2 = 0 \\iff (\\ell - 2)(\\ell + 1) = 0.\n' +
        '$$\n' +
        'Les solutions sont $\\ell = 2$ et $\\ell = -1$. Comme $\\ell \\in [1\\,;\\, 2]$, on élimine $-1$ et on conclut : **$\\lim_{n \\to +\\infty} u_n = 2$**.',
      agregNote:
        'Regrouper encadrement et monotonie dans une seule propriété de récurrence $1 \\le u_n \\le u_{n+1} \\le 2$ est le réflexe le plus élégant et le plus rapide du Bac lorsque la fonction d’itération $f$ est **croissante**.'
    },
    {
      id: 'ex-tle-2-2',
      level: 'tle-spe',
      chapterId: 'tle-2',
      title: 'Suites adjacentes et démonstration de l’irrationalité de $e$ (Défi Majorant)',
      difficulty: 4,
      duration: '30 min',
      tags: ['Suites adjacentes', 'Factorielle', 'Irrationalité', 'Défi Majorant'],
      statement:
        'Pour tout entier $n \\ge 1$, on pose :\n' +
        '$$\n' +
        'u_n = \\sum_{k=0}^{n} \\frac{1}{k!} \\qquad \\text{et} \\qquad v_n = u_n + \\frac{1}{n \\cdot n!}.\n' +
        '$$\n' +
        '1. Démontrer que $(u_n)$ est strictement croissante et que $(v_n)$ est strictement décroissante.\n\n' +
        '2. Montrer que $\\lim_{n \\to +\\infty} (v_n - u_n) = 0$, et en déduire que $(u_n)$ et $(v_n)$ convergent vers une même limite $\\ell$ (on admet que $\\ell = \\mathrm{e}$) vérifiant, pour tout $n \\ge 1$, $u_n < \\mathrm{e} < v_n$.\n\n' +
        '3. **Irrationalité de $\\mathrm{e}$ :** en supposant par l’absurde que $\\mathrm{e} = \\dfrac{p}{q}$ ($p, q \\in \\mathbb{N}^*$), multiplier l’encadrement $u_q < \\dfrac{p}{q} < v_q$ par $q!$ et aboutir à une contradiction.',
      hints: [
        'Pour prouver la décroissance de $(v_n)$, calculer $v_{n+1} - v_n = \\dfrac{1}{(n+1)!} + \\dfrac{1}{(n+1)(n+1)!} - \\dfrac{1}{n \\cdot n!}$ en mettant tout sur le dénominateur commun $n(n+1)(n+1)!$.',
        'En multipliant $u_q < \\dfrac{p}{q} < u_q + \\dfrac{1}{q \\cdot q!}$ par $q!$, remarquer que $q!\\, u_q$ et $q! \\cdot \\dfrac{p}{q} = p(q - 1)!$ sont deux **entiers** !'
      ],
      solution:
        '**1. Monotonies de $(u_n)$ et $(v_n)$**\n\n' +
        '- Pour tout $n \\ge 1$, $u_{n+1} - u_n = \\dfrac{1}{(n+1)!} > 0$, donc **$(u_n)$ est strictement croissante**.\n' +
        '- Pour tout $n \\ge 1$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'v_{n+1} - v_n &= (u_{n+1} - u_n) + \\frac{1}{(n+1)(n+1)!} - \\frac{1}{n \\cdot n!} \\\\\n' +
        '&= \\frac{1}{(n+1)!}\\left(1 + \\frac{1}{n+1} - \\frac{n+1}{n}\\right) \\\\\n' +
        '&= \\frac{1}{(n+1)!} \\cdot \\frac{n(n+1) + n - (n+1)^2}{n(n+1)} = \\frac{-1}{n(n+1)(n+1)!} < 0.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Donc **$(v_n)$ est strictement décroissante**.\n\n' +
        '**2. Convergence commune**\n\n' +
        'Pour tout $n \\ge 1$, $0 < v_n - u_n = \\dfrac{1}{n \\cdot n!} \\le \\dfrac{1}{n}$, donc par le théorème des gendarmes, $\\lim_{n \\to +\\infty} (v_n - u_n) = 0$.\n' +
        'En particulier, $(u_n)$ est croissante et majorée par $v_1 = 3$ (car $u_n < v_n \\le v_1$), donc $(u_n)$ converge vers $\\ell$, et $(v_n)$ converge vers la même limite $\\ell = \\mathrm{e}$. Par stricte monotonie, pour tout $n \\ge 1$ : **$u_n < \\mathrm{e} < v_n$**.\n\n' +
        '**3. Preuve par l’absurde de l’irrationalité de $\\mathrm{e}$**\n\n' +
        'Supposons $\\mathrm{e} = \\dfrac{p}{q}$ avec $p, q \\in \\mathbb{N}^*$. L’encadrement au rang $n = q$ donne :\n' +
        '$$\n' +
        'u_q < \\frac{p}{q} < u_q + \\frac{1}{q \\cdot q!}.\n' +
        '$$\n' +
        'Multiplions chaque membre par l’entier strictement positif $q!$ :\n' +
        '$$\n' +
        'q!\\, u_q < p(q - 1)! < q!\\, u_q + \\frac{1}{q}.\n' +
        '$$\n' +
        'Posons $N = q!\\, u_q = \\sum_{k=0}^{q} \\dfrac{q!}{k!}$ : chaque quotient $\\dfrac{q!}{k!}$ est entier pour $0 \\le k \\le q$, donc $N \\in \\mathbb{Z}$. De même $M = p(q - 1)! \\in \\mathbb{Z}$.\n' +
        'Or $0 < \\dfrac{1}{q} \\le 1$, donc $N < M < N + 1$ : l’entier $M$ serait strictement compris entre deux entiers consécutifs $N$ et $N + 1$, ce qui est **absurde** !\n' +
        'Conclusion : **$\\mathrm{e} \\notin \\mathbb{Q}$**.',
      agregNote:
        'Cette démonstration mythique (due à Fourier) est un joyau qui mobilise uniquement des notions de Terminale (suites adjacentes, factorielles, absurde). Elle constitue aussi un sujet exceptionnel pour le **Grand Oral**.'
    },
    {
      id: 'ex-tle-3-1',
      level: 'tle-spe',
      chapterId: 'tle-3',
      title: 'Limites de fonctions, levée des 4 formes indéterminées et asymptotes',
      difficulty: 2,
      duration: '20 min',
      tags: ['Limites', 'Formes indéterminées', 'Croissances comparées', 'Asymptotes'],
      statement:
        'Déterminer chacune des limites suivantes en justifiant rigoureusement la levée de l’indétermination, puis préciser les éventuelles asymptotes :\n\n' +
        '1. $\\displaystyle L_1 = \\lim_{x \\to +\\infty} \\frac{3x^2 - 5x + 1}{2x^2 + 7}$\n\n' +
        '2. $\\displaystyle L_2 = \\lim_{x \\to +\\infty} \\left(\\sqrt{x^2 + 4x} - x\\right)$\n\n' +
        '3. $\\displaystyle L_3 = \\lim_{x \\to +\\infty} \\left(x^3 - 5\\mathrm{e}^x\\right)$ et $\\displaystyle L_4 = \\lim_{x \\to -\\infty} x^2 \\mathrm{e}^x$\n\n' +
        '4. $\\displaystyle L_5 = \\lim_{x \\to 2^+} \\frac{x + 1}{x - 2}$ et $\\displaystyle L_6 = \\lim_{x \\to 2^-} \\frac{x + 1}{x - 2}$',
      hints: [
        'Pour $L_2$ (forme indéterminée $+\\infty - \\infty$ avec racine carrée), multipliez et divisez par l’**expression conjuguée** $\\sqrt{x^2 + 4x} + x$ !',
        'Pour $L_3$, factorisez par $\\mathrm{e}^x$ (ou par $x^3$) afin de faire apparaître $\\dfrac{\\mathrm{e}^x}{x^3}$. Pour $L_4$, posez $X = -x$ ou invoquez directement les croissances comparées.'
      ],
      solution:
        '**1. Fraction rationnelle en $+\\infty$**\n\n' +
        'Forme indéterminée $\\dfrac{\\infty}{\\infty}$. Pour $x > 0$, factorisons par le terme de plus haut degré $x^2$ :\n' +
        '$$\n' +
        '\\frac{3x^2 - 5x + 1}{2x^2 + 7} = \\frac{3 - \\frac{5}{x} + \\frac{1}{x^2}}{2 + \\frac{7}{x^2}} \\xrightarrow[x \\to +\\infty]{} \\frac{3}{2}.\n' +
        '$$\n' +
        'La droite d’équation $y = \\dfrac{3}{2}$ est **asymptote horizontale** en $+\\infty$.\n\n' +
        '**2. Quantité conjuguée pour $L_2$**\n\n' +
        'Forme indéterminée $+\\infty - \\infty$. Pour tout $x > 0$ :\n' +
        '$$\n' +
        '\\sqrt{x^2 + 4x} - x = \\frac{(x^2 + 4x) - x^2}{\\sqrt{x^2 + 4x} + x} = \\frac{4x}{x\\sqrt{1 + \\frac{4}{x}} + x} = \\frac{4}{\\sqrt{1 + \\frac{4}{x}} + 1} \\xrightarrow[x \\to +\\infty]{} \\frac{4}{1 + 1} = 2.\n' +
        '$$\n' +
        'Donc **$L_2 = 2$** (asymptote horizontale $y = 2$ en $+\\infty$).\n\n' +
        '**3. Croissances comparées ($L_3$ et $L_4$)**\n\n' +
        '- Pour $x > 0$, $x^3 - 5\\mathrm{e}^x = x^3\\left(1 - 5\\dfrac{\\mathrm{e}^x}{x^3}\\right)$. Or, par croissance comparée, $\\lim_{x \\to +\\infty} \\dfrac{\\mathrm{e}^x}{x^3} = +\\infty$, donc $1 - 5\\dfrac{\\mathrm{e}^x}{x^3} \\to -\\infty$ et $x^3 \\to +\\infty$. Par produit : **$L_3 = -\\infty$**.\n' +
        '- Posons $X = -x$ : lorsque $x \\to -\\infty$, $X \\to +\\infty$ et $x^2\\mathrm{e}^x = (-X)^2 \\mathrm{e}^{-X} = \\dfrac{X^2}{\\mathrm{e}^X} \\to 0$ par croissance comparée. Donc **$L_4 = 0$** (l’axe des abscisses est asymptote horizontale en $-\\infty$).\n\n' +
        '**4. Limites à droite et à gauche en $2$**\n\n' +
        'Lorsque $x \\to 2$, le numérateur $x + 1 \\to 3 > 0$ et le dénominateur $x - 2 \\to 0$ :\n' +
        '- si $x \\to 2^+$, $x - 2 \\to 0^+$, donc **$L_5 = +\\infty$** ;\n' +
        '- si $x \\to 2^-$, $x - 2 \\to 0^-$, donc **$L_6 = -\\infty$**.\n' +
        'La droite verticale d’équation **$x = 2$** est asymptote verticale à la courbe.',
      agregNote:
        'Dans $L_2$, remarquez que l’extraction de $x^2$ hors de la racine donne $\\sqrt{x^2} = |x| = x$ uniquement parce que $x > 0$ ! En $-\\infty$, $\\sqrt{x^2} = -x$ : c’est un piège favori des sujets exigeants.'
    },
    {
      id: 'ex-tle-4-1',
      level: 'tle-spe',
      chapterId: 'tle-4',
      title: 'Théorème des Valeurs Intermédiaires (TVI), unicité et encadrement',
      difficulty: 2,
      duration: '18 min',
      tags: ['Continuité', 'TVI', 'Bijection', 'Dichotomie'],
      statement:
        'Soit $g$ la fonction définie sur $\\mathbb{R}$ par $g(x) = x^3 + 3x - 5$.\n\n' +
        '1. Étudier les variations et les limites de $g$ sur $\\mathbb{R}$.\n\n' +
        '2. Démontrer que l’équation $g(x) = 0$ admet une unique solution réelle $\\alpha$, et vérifier que $\\alpha \\in ]1\\,;\\, 2[$.\n\n' +
        '3. Déterminer un encadrement de $\\alpha$ d’amplitude $10^{-2}$, puis en déduire le signe de $g(x)$ sur $\\mathbb{R}$.',
      hints: [
        'Pour obtenir 100 % des points sur le corollaire du TVI, vérifiez et rédigez les **trois hypothèses obligatoires** : (1) continuité sur l’intervalle, (2) stricte monotonie, (3) $0$ appartient à l’intervalle image.',
        'Une fois $\\alpha$ trouvée, utilisez la stricte croissance de $g$ : $x < \\alpha \\iff g(x) < g(\\alpha) = 0$ !'
      ],
      solution:
        '**1. Variations et limites de $g$**\n\n' +
        '$g$ est une fonction polynôme, donc dérivable sur $\\mathbb{R}$, et pour tout $x \\in \\mathbb{R}$ :\n' +
        '$$\n' +
        'g\'(x) = 3x^2 + 3 = 3(x^2 + 1) > 0.\n' +
        '$$\n' +
        'Donc **$g$ est strictement croissante sur $\\mathbb{R}$**.\n' +
        'De plus, par terme de plus haut degré : $\\lim_{x \\to -\\infty} g(x) = -\\infty$ et $\\lim_{x \\to +\\infty} g(x) = +\\infty$.\n\n' +
        '**2. Existence et unicité de $\\alpha$ (Corollaire du TVI)**\n\n' +
        '- $g$ est **continue** sur $\\mathbb{R}$ (fonction polynôme) ;\n' +
        '- $g$ est **strictement croissante** sur $\\mathbb{R}$ ;\n' +
        '- $\\lim_{x \\to -\\infty} g(x) = -\\infty$ et $\\lim_{x \\to +\\infty} g(x) = +\\infty$, et $0 \\in ]-\\infty\\,;\\, +\\infty[$.\n\n' +
        'D’après le **corollaire du théorème des valeurs intermédiaires** (théorème de la bijection), l’équation $g(x) = 0$ admet une **unique solution réelle $\\alpha$**.\n' +
        'En outre, $g(1) = 1 + 3 - 5 = -1 < 0$ et $g(2) = 8 + 6 - 5 = 9 > 0$. Comme $g(1) < 0 < g(2)$ et $g$ est strictement croissante, on a bien **$\\alpha \\in ]1\\,;\\, 2[$**.\n\n' +
        '**3. Encadrement à $10^{-2}$ et signe de $g(x)$**\n\n' +
        'Par balayage à la calculatrice :\n' +
        '- $g(1{,}15) = 1{,}15^3 + 3(1{,}15) - 5 = 1{,}520875 + 3{,}45 - 5 = -0{,}029125 < 0$ ;\n' +
        '- $g(1{,}16) = 1{,}16^3 + 3(1{,}16) - 5 = 1{,}560896 + 3{,}48 - 5 = +0{,}040896 > 0$.\n' +
        'Donc **$1{,}15 < \\alpha < 1{,}16$** (amplitude $0{,}01$).\n\n' +
        'Par stricte croissance de $g$ sur $\\mathbb{R}$ et comme $g(\\alpha) = 0$ :\n' +
        '- $g(x) < 0$ sur $]-\\infty\\,;\\, \\alpha[$ ;\n' +
        '- $g(\\alpha) = 0$ ;\n' +
        '- $g(x) > 0$ sur $]\\alpha\\,;\\, +\\infty[$.',
      agregNote:
        'Ce modèle exact (fonction auxiliaire $g$ $\\to$ TVI $\\to$ signe de $g$ $\\to$ signe de la dérivée $f\'$ d’une fonction principale) tombe dans presque un sujet de Bac sur deux !'
    },
    {
      id: 'ex-tle-5-1',
      level: 'tle-spe',
      chapterId: 'tle-5',
      title: 'Dérivée composée, convexité, point d’inflexion et inégalité de tangente',
      difficulty: 2,
      duration: '20 min',
      tags: ['Convexité', 'Dérivée seconde', 'Point d’inflexion', 'Inégalité'],
      statement:
        'On considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = (x + 1)\\mathrm{e}^{-x}$.\n\n' +
        '1. Calculer $f\'(x)$ et $f\'\'(x)$ pour tout $x \\in \\mathbb{R}$.\n\n' +
        '2. Étudier la convexité de $f$ sur $\\mathbb{R}$ et démontrer que la courbe $\\mathcal{C}_f$ admet un unique point d’inflexion $I$ dont on donnera les coordonnées exactes.\n\n' +
        '3. Déterminer l’équation de la tangente $T$ à $\\mathcal{C}_f$ en $x = 0$, et en déduire que pour tout $x \\in ]-\\infty\\,;\\, 1]$, $(x + 1)\\mathrm{e}^{-x} \\le 1$.',
      hints: [
        'Pour caractériser un point d’inflexion, il ne suffit pas que $f\'\'(x_0) = 0$ : il faut prouver que $f\'\'$ **s’annule en changeant de signe** en $x_0$ !',
        'Sur un intervalle où $f$ est **concave** ($f\'\' \\le 0$), la courbe $\\mathcal{C}_f$ est située entièrement **en dessous** de toutes ses tangentes.'
      ],
      solution:
        '**1. Dérivées première et seconde**\n\n' +
        '$f$ est deux fois dérivable sur $\\mathbb{R}$ comme produit de fonctions infiniment dérivables :\n' +
        '$$\n' +
        'f\'(x) = 1 \\cdot \\mathrm{e}^{-x} + (x + 1)(-\\mathrm{e}^{-x}) = -x\\mathrm{e}^{-x},\n' +
        '$$\n' +
        '$$\n' +
        'f\'\'(x) = (-1)\\mathrm{e}^{-x} + (-x)(-\\mathrm{e}^{-x}) = (x - 1)\\mathrm{e}^{-x}.\n' +
        '$$\n\n' +
        '**2. Convexité et point d’inflexion**\n\n' +
        'Comme $\\mathrm{e}^{-x} > 0$ pour tout $x \\in \\mathbb{R}$, $f\'\'(x)$ est du signe de $x - 1$ :\n' +
        '- sur $]-\\infty\\,;\\, 1]$, $f\'\'(x) \\le 0$ : **$f$ est concave** ;\n' +
        '- sur $[1\\,;\\, +\\infty[$, $f\'\'(x) \\ge 0$ : **$f$ est convexe**.\n\n' +
        'La dérivée seconde $f\'\'$ s’annule en **changeant de signe** en $x = 1$. La courbe $\\mathcal{C}_f$ admet donc un unique point d’inflexion $I\\!\\left(1\\,;\\, 2\\mathrm{e}^{-1}\\right)$.\n\n' +
        '**3. Tangente en $0$ et inégalité de concavité**\n\n' +
        'En $x = 0$, $f(0) = 1$ et $f\'(0) = 0$, donc la tangente $T$ en $0$ est la droite horizontale d’équation **$y = 1$**.\n' +
        'Or, sur $]-\\infty\\,;\\, 1]$, la fonction $f$ est **concave** et $0 \\in ]-\\infty\\,;\\, 1]$, donc sa courbe $\\mathcal{C}_f$ est située en dessous de sa tangente $T$ sur tout cet intervalle :\n' +
        '$$\n' +
        '\\forall x \\in ]-\\infty\\,;\\, 1], \\qquad (x + 1)\\mathrm{e}^{-x} \\le 1.\n' +
        '$$',
      agregNote:
        'En multipliant cette inégalité par $\\mathrm{e}^x > 0$, on retrouve l’inégalité fondamentale $x + 1 \\le \\mathrm{e}^x$ (en fait vraie sur tout $\\mathbb{R}$, et immédiate ici sur $]-\\infty\\,;\\, 1]$ via la concavité !).'
    },
    {
      id: 'ex-tle-5-2',
      level: 'tle-spe',
      chapterId: 'tle-5',
      title: 'Inégalité de Jensen et inégalité arithmético-géométrique (Défi Majorant)',
      difficulty: 4,
      duration: '22 min',
      tags: ['Convexité', 'Concavité', 'Logarithme', 'Inégalité', 'Défi Majorant'],
      statement:
        '1. Étudier la concavité de la fonction $\\ln$ sur $]0\\,;\\, +\\infty[$.\n\n' +
        '2. En déduire que, pour tous réels strictement positifs $a$ et $b$, et tout $t \\in [0\\,;\\, 1]$ :\n' +
        '$$\n' +
        '\\ln\\big(ta + (1 - t)b\\big) \\ge t\\ln(a) + (1 - t)\\ln(b).\n' +
        '$$\n\n' +
        '3. En appliquant cette inégalité à $t = \\dfrac{1}{2}$, démontrer l’**inégalité arithmético-géométrique** :\n' +
        '$$\n' +
        '\\forall a, b > 0, \\qquad \\sqrt{ab} \\le \\frac{a + b}{2}.\n' +
        '$$\n\n' +
        '4. **Application (Inégalité de Young) :** montrer que pour tous $x, y > 0$ et tous réels $p, q > 1$ tels que $\\dfrac{1}{p} + \\dfrac{1}{q} = 1$, on a $xy \\le \\dfrac{x^p}{p} + \\dfrac{y^q}{q}$.',
      hints: [
        'Pour une fonction concave $f$ sur un intervalle $I$, la corde joignant $(a, f(a))$ et $(b, f(b))$ est **en dessous** de la courbe : $f(ta + (1-t)b) \\ge t f(a) + (1-t)f(b)$.',
        'Pour l’inégalité de Young, poser $t = \\dfrac{1}{p}$, $1 - t = \\dfrac{1}{q}$, $a = x^p$ et $b = y^q$, puis composer par la fonction strictement croissante $\\exp$ !'
      ],
      solution:
        '**1. Concavité de $\\ln$**\n\n' +
        'Sur $]0\\,;\\, +\\infty[$, $\\ln\'(x) = \\dfrac{1}{x}$ et $\\ln\'\'(x) = -\\dfrac{1}{x^2} < 0$. Donc la fonction $\\ln$ est **strictement concave** sur $]0\\,;\\, +\\infty[$.\n\n' +
        '**2. Inégalité des cordes (Jensen pour $2$ points)**\n\n' +
        'Par définition géométrique de la concavité de $\\ln$ sur $]0\\,;\\, +\\infty[$, pour tous $a, b > 0$ et tout $t \\in [0\\,;\\, 1]$ :\n' +
        '$$\n' +
        '\\ln\\big(ta + (1 - t)b\\big) \\ge t\\ln(a) + (1 - t)\\ln(b).\n' +
        '$$\n\n' +
        '**3. Inégalité arithmético-géométrique**\n\n' +
        'Pour $t = \\dfrac{1}{2}$ :\n' +
        '$$\n' +
        '\\ln\\!\\left(\\frac{a + b}{2}\\right) \\ge \\frac{1}{2}\\ln(a) + \\frac{1}{2}\\ln(b) = \\ln\\!\\left(\\sqrt{ab}\\right).\n' +
        '$$\n' +
        'La fonction exponentielle étant strictement croissante sur $\\mathbb{R}$, on compose et on obtient :\n' +
        '$$\n' +
        '\\sqrt{ab} \\le \\frac{a + b}{2}.\n' +
        '$$\n\n' +
        '**4. Inégalité de Young**\n\n' +
        'Comme $p, q > 1$ et $\\dfrac{1}{p} + \\dfrac{1}{q} = 1$, posons $t = \\dfrac{1}{p} \\in ]0\\,;\\, 1[$ (d’où $1 - t = \\dfrac{1}{q}$), $a = x^p > 0$ et $b = y^q > 0$. L’inégalité de la question 2 s’écrit :\n' +
        '$$\n' +
        '\\ln\\!\\left(\\frac{x^p}{p} + \\frac{y^q}{q}\\right) \\ge \\frac{1}{p}\\ln(x^p) + \\frac{1}{q}\\ln(y^q) = \\ln(x) + \\ln(y) = \\ln(xy).\n' +
        '$$\n' +
        'En appliquant la fonction exponentielle (strictement croissante), on conclut :\n' +
        '$$\n' +
        'xy \\le \\frac{x^p}{p} + \\frac{y^q}{q}.\n' +
        '$$',
      agregNote:
        'L’inégalité de Young est le lemme fondateur de l’inégalité de Hölder et des espaces $L^p$ en CPGE / Licence : elle tient ici en trois lignes grâce à la seule concavité du logarithme !'
    },
    {
      id: 'ex-tle-6-1',
      level: 'tle-spe',
      chapterId: 'tle-6',
      title: 'Équations, inéquations avec $\\ln$ et étude complète de $f(x) = x - \\ln(x)$',
      difficulty: 2,
      duration: '20 min',
      tags: ['Logarithme', 'Équations', 'Étude de fonction'],
      statement:
        '1. Résoudre dans $\\mathbb{R}$ (en précisant impérativement le domaine de validité) :\n' +
        '- $(E) : \\ln(x + 2) + \\ln(x - 1) = \\ln(4)$\n' +
        '- $(I) : \\left(\\dfrac{3}{4}\\right)^n \\le 10^{-3}$ (pour $n \\in \\mathbb{N}$)\n\n' +
        '2. Étudier complètement la fonction $f(x) = x - \\ln(x)$ sur $]0\\,;\\, +\\infty[$ (limites aux bornes, variations, minimum) et en déduire que pour tout $x > 0$, $\\ln(x) \\le x - 1$.',
      hints: [
        'Règle absolue : avant de regrouper $\\ln(A) + \\ln(B) = \\ln(AB)$, écrivez d’abord les conditions d’existence $A > 0$ **et** $B > 0$ (sinon vous risquez de conserver une solution parasite négative !).',
        'Pour l’inéquation $(I)$, lorsque vous divisez par $\\ln(3/4)$, attention au **signe de $\\ln(3/4) < 0$** qui **inverse le sens de l’inégalité** !'
      ],
      solution:
        '**1. Équation $(E)$ et inéquation de seuil $(I)$**\n\n' +
        '- *Équation $(E)$ :* conditions d’existence $x + 2 > 0$ et $x - 1 > 0$, soit **$x \\in ]1\\,;\\, +\\infty[$**.\n' +
        '  Sur $]1\\,;\\, +\\infty[$ :\n' +
        '  $$\n' +
        '  \\ln((x + 2)(x - 1)) = \\ln(4) \\iff x^2 + x - 2 = 4 \\iff x^2 + x - 6 = 0 \\iff (x - 2)(x + 3) = 0.\n' +
        '  $$\n' +
        '  On rejette $x = -3 \\notin ]1\\,;\\, +\\infty[$ et on garde $x = 2 \\in ]1\\,;\\, +\\infty[$ : **$\\mathcal{S} = \\{2\\}$**.\n\n' +
        '- *Inéquation $(I)$ :* la fonction $\\ln$ étant strictement croissante sur $]0\\,;\\, +\\infty[$ :\n' +
        '  $$\n' +
        '  n\\ln\\!\\left(\\frac{3}{4}\\right) \\le -3\\ln(10).\n' +
        '  $$\n' +
        '  Or $\\dfrac{3}{4} < 1$, donc **$\\ln\\!\\left(\\dfrac{3}{4}\\right) < 0$** ! En divisant par ce nombre strictement négatif, le sens s’inverse :\n' +
        '  $$\n' +
        '  n \\ge \\frac{-3\\ln(10)}{\\ln(3/4)} \\approx 24{,}01.\n' +
        '  $$\n' +
        '  Comme $n \\in \\mathbb{N}$, le plus petit entier vérifiant $(I)$ est **$n = 25$**.\n\n' +
        '**2. Étude de $f(x) = x - \\ln(x)$ sur $]0\\,;\\, +\\infty[$**\n\n' +
        '- *Limites :*\n' +
        '  - En $0^+$ : $\\lim_{x \\to 0^+} x = 0$ et $\\lim_{x \\to 0^+} (-\\ln x) = +\\infty$, donc $\\lim_{x \\to 0^+} f(x) = +\\infty$.\n' +
        '  - En $+\\infty$ : $f(x) = x\\left(1 - \\dfrac{\\ln x}{x}\\right)$. Par croissance comparée, $\\dfrac{\\ln x}{x} \\to 0$, donc $\\lim_{x \\to +\\infty} f(x) = +\\infty$.\n' +
        '- *Dérivée et variations :* $f\'(x) = 1 - \\dfrac{1}{x} = \\dfrac{x - 1}{x}$. Comme $x > 0$, $f\'(x) < 0$ sur $]0\\,;\\, 1[$ et $f\'(x) > 0$ sur $]1\\,;\\, +\\infty[$.\n' +
        '- *Minimum et inégalité :* $f$ atteint un minimum global en $x = 1$ égal à $f(1) = 1 - \\ln(1) = 1$. Ainsi, pour tout $x > 0$, $x - \\ln(x) \\ge 1$, c’est-à-dire **$\\ln(x) \\le x - 1$**.',
      agregNote:
        'Dans $(E)$, l’oubli du domaine de définition conduit systématiquement à garder la racine parasite $x = -3$, alors que $\\ln(-3 - 1) = \\ln(-4)$ n’existe pas ! C’est le premier réflexe vérifié par un correcteur de Bac.'
    },
    {
      id: 'ex-tle-7-1',
      level: 'tle-spe',
      chapterId: 'tle-7',
      title: 'Étude complète de $f(x) = \\cos(2x) - 2\\cos(x)$ et équation trigonométrique',
      difficulty: 3,
      duration: '22 min',
      tags: ['Trigonométrie', 'Parité', 'Périodicité', 'Variations'],
      statement:
        'Soit $f$ la fonction définie sur $\\mathbb{R}$ par $f(x) = \\cos(2x) - 2\\cos(x)$.\n\n' +
        '1. Montrer que $f$ est $2\\pi$-périodique et paire, et expliquer pourquoi il suffit de l’étudier sur $[0\\,;\\, \\pi]$.\n\n' +
        '2. Démontrer que pour tout $x \\in \\mathbb{R}$, $f\'(x) = 2\\sin(x)\\big(1 - 2\\cos(x)\\big)$.\n\n' +
        '3. Étudier le signe de $f\'(x)$ sur $[0\\,;\\, \\pi]$ et dresser le tableau complet des variations de $f$ sur $[0\\,;\\, \\pi]$.\n\n' +
        '4. En déduire le minimum et le maximum globaux de $f$ sur $\\mathbb{R}$.',
      hints: [
        'Pour dériver $\\cos(2x)$, appliquez la dérivée composée $(\\cos(u))\' = -u\'\\sin(u)$, puis utilisez la formule de duplication $\\sin(2x) = 2\\sin(x)\\cos(x)$ afin de factoriser par $2\\sin(x)$ !',
        'Sur $]0\\,;\\, \\pi[$, $\\sin(x) > 0$, donc le signe de $f\'(x)$ est entièrement donné par $1 - 2\\cos(x)$, qui s’annule en $\\dfrac{\\pi}{3}$.'
      ],
      solution:
        '**1. Réduction du domaine d’étude**\n\n' +
        '- *Périodicité :* $f(x + 2\\pi) = \\cos(2x + 4\\pi) - 2\\cos(x + 2\\pi) = \\cos(2x) - 2\\cos(x) = f(x)$, donc $f$ est $2\\pi$-périodique (on réduit l’étude à $[-\\pi\\,;\\, \\pi]$).\n' +
        '- *Parité :* $f(-x) = \\cos(-2x) - 2\\cos(-x) = \\cos(2x) - 2\\cos(x) = f(x)$, donc $f$ est paire : on réduit l’étude à **$[0\\,;\\, \\pi]$** (la courbe sur $[-\\pi\\,;\\, 0]$ s’en déduit par symétrie axiale par rapport à $(Oy)$, puis sur $\\mathbb{R}$ par translations de vecteur $2k\\pi\\vec{i}$).\n\n' +
        '**2. Calcul et factorisation de $f\'(x)$**\n\n' +
        '$f$ est dérivable sur $\\mathbb{R}$ et, grâce à $\\sin(2x) = 2\\sin(x)\\cos(x)$ :\n' +
        '$$\n' +
        'f\'(x) = -2\\sin(2x) + 2\\sin(x) = -4\\sin(x)\\cos(x) + 2\\sin(x) = 2\\sin(x)\\big(1 - 2\\cos(x)\\big).\n' +
        '$$\n\n' +
        '**3. Signe de $f\'(x)$ et variations sur $[0\\,;\\, \\pi]$**\n\n' +
        'Sur $[0\\,;\\, \\pi]$, $\\sin(x) \\ge 0$ (nul seulement en $0$ et $\\pi$). De plus, $\\cos$ étant strictement décroissante sur $[0\\,;\\, \\pi]$ :\n' +
        '$$\n' +
        '1 - 2\\cos(x) \\ge 0 \\iff \\cos(x) \\le \\frac{1}{2} = \\cos\\!\\left(\\frac{\\pi}{3}\\right) \\iff x \\in \\left[\\frac{\\pi}{3}\\,;\\, \\pi\\right].\n' +
        '$$\n' +
        '- Sur $\\left[0\\,;\\, \\dfrac{\\pi}{3}\\right]$ : $f\'(x) \\le 0$, $f$ est strictement décroissante de $f(0) = 1 - 2 = -1$ à $f\\!\\left(\\dfrac{\\pi}{3}\\right) = -\\dfrac{1}{2} - 2\\left(\\dfrac{1}{2}\\right) = -\\dfrac{3}{2}$.\n' +
        '- Sur $\\left[\\dfrac{\\pi}{3}\\,;\\, \\pi\\right]$ : $f\'(x) \\ge 0$, $f$ est strictement croissante de $-\\dfrac{3}{2}$ à $f(\\pi) = 1 - 2(-1) = 3$.\n\n' +
        '**4. Extrema globaux sur $\\mathbb{R}$**\n\n' +
        'Par parité et $2\\pi$-périodicité, l’image de $\\mathbb{R}$ par $f$ est identique à celle de $[0\\,;\\, \\pi]$, soit $\\left[-\\dfrac{3}{2}\\,;\\, 3\\right]$ :\n' +
        '- **Minimum global :** $-\\dfrac{3}{2}$ (atteint en $x = \\pm\\dfrac{\\pi}{3} + 2k\\pi$).\n' +
        '- **Maximum global :** $3$ (atteint en $x = \\pi + 2k\\pi$).',
      agregNote:
        'Vérification algébrique éclair : $\\cos(2x) - 2\\cos(x) = 2\\cos^2(x) - 2\\cos(x) - 1 = 2\\left(\\cos(x) - \\frac{1}{2}\\right)^2 - \\frac{3}{2}$. Cette forme canonique en $\\cos(x)$ confirme instantanément le minimum $-\\frac{3}{2}$ (pour $\\cos x = \\frac{1}{2}$) et le maximum $3$ (pour $\\cos x = -1$) !'
    },
    {
      id: 'ex-tle-8-1',
      level: 'tle-spe',
      chapterId: 'tle-8',
      title: 'Primitives composées et équation différentielle $y\' + 2y = 6\\mathrm{e}^{-x}$',
      difficulty: 2,
      duration: '20 min',
      tags: ['Primitives', 'Équations différentielles', 'Condition initiale'],
      statement:
        '1. Déterminer une primitive sur l’intervalle indiqué pour chacune des fonctions suivantes :\n' +
        '- a) $f(x) = \\dfrac{2x + 1}{(x^2 + x + 1)^2}$ sur $\\mathbb{R}$\n' +
        '- b) $g(x) = x\\mathrm{e}^{-x^2}$ sur $\\mathbb{R}$\n' +
        '- c) $h(x) = \\dfrac{\\ln(x)}{x}$ sur $]0\\,;\\, +\\infty[$\n\n' +
        '2. On considère l’équation différentielle $(E) : y\' + 2y = 6\\mathrm{e}^{-x}$.\n' +
        '- a) Déterminer le réel $a$ tel que $y_p(x) = a\\mathrm{e}^{-x}$ soit solution particulière de $(E)$.\n' +
        '- b) Résoudre complètement $(E)$ sur $\\mathbb{R}$, puis déterminer l’unique solution $y$ vérifiant $y(0) = 1$.',
      hints: [
        'Repérez les formes composées exactes : $\\dfrac{u\'}{u^2} = \\left(-\\dfrac{1}{u}\\right)\'$, $u\'\\mathrm{e}^u = (\\mathrm{e}^u)\'$ (en ajustant la constante multiplicative $-\\dfrac{1}{2}$), et $u\' u = \\left(\\dfrac{1}{2}u^2\\right)\'$ avec $u(x) = \\ln(x)$ !',
        'Pour $(E)$, démontrez l’équivalence : $y$ solution de $(E) \\iff (y - y_p)$ solution de l’équation homogène $(E_0) : z\' + 2z = 0$.'
      ],
      solution:
        '**1. Primitives de formes composées**\n\n' +
        '- a) Posons $u(x) = x^2 + x + 1 > 0$ ; on a $u\'(x) = 2x + 1$, donc $f = \\dfrac{u\'}{u^2}$ :\n' +
        '$$\n' +
        'F(x) = -\\frac{1}{x^2 + x + 1}.\n' +
        '$$\n' +
        '- b) Posons $u(x) = -x^2$ ; on a $u\'(x) = -2x$, donc $g(x) = -\\dfrac{1}{2}u\'(x)\\mathrm{e}^{u(x)}$ :\n' +
        '$$\n' +
        'G(x) = -\\frac{1}{2}\\mathrm{e}^{-x^2}.\n' +
        '$$\n' +
        '- c) Posons $u(x) = \\ln(x)$ ; on a $u\'(x) = \\dfrac{1}{x}$, donc $h = u\' u$ :\n' +
        '$$\n' +
        'H(x) = \\frac{1}{2}\\big(\\ln(x)\\big)^2.\n' +
        '$$\n\n' +
        '**2. Équation différentielle $(E) : y\' + 2y = 6\\mathrm{e}^{-x}$**\n\n' +
        '- a) Pour $y_p(x) = a\\mathrm{e}^{-x}$, on a $y_p\'(x) = -a\\mathrm{e}^{-x}$, donc :\n' +
        '$$\n' +
        'y_p\'(x) + 2y_p(x) = (-a + 2a)\\mathrm{e}^{-x} = a\\mathrm{e}^{-x}.\n' +
        '$$\n' +
        'Ainsi $y_p$ est solution de $(E)$ si et seulement si **$a = 6$**, soit $y_p(x) = 6\\mathrm{e}^{-x}$.\n\n' +
        '- b) L’équation homogène associée est $(E_0) : y\' = -2y$, dont les solutions sur $\\mathbb{R}$ sont $x \\mapsto C\\mathrm{e}^{-2x}$ ($C \\in \\mathbb{R}$).\n' +
        '  Par linéarité, $y$ est solution de $(E)$ si et seulement si $(y - y_p)\' + 2(y - y_p) = 0$, donc les solutions générales de $(E)$ sur $\\mathbb{R}$ sont :\n' +
        '$$\n' +
        'y(x) = C\\mathrm{e}^{-2x} + 6\\mathrm{e}^{-x}, \\qquad C \\in \\mathbb{R}.\n' +
        '$$\n' +
        '  Condition initiale $y(0) = 1 \\iff C\\mathrm{e}^0 + 6\\mathrm{e}^0 = 1 \\iff C = -5$.\n' +
        '  L’unique solution cherchée est : **$y(x) = -5\\mathrm{e}^{-2x} + 6\\mathrm{e}^{-x}$**.',
      agregNote:
        'Toujours **dériver mentalement sa primitive** pour vérifier : $(-\\frac{1}{2}e^{-x^2})\' = (-\\frac{1}{2})(-2x)e^{-x^2} = xe^{-x^2}$. Ce contrôle de 5 secondes garantit 0 faute de signe ou de facteur.'
    },
    {
      id: 'ex-tle-8-2',
      level: 'tle-spe',
      chapterId: 'tle-8',
      title: 'Équation de Bernoulli $y\' = y - y^2$ par changement d’inconnue',
      difficulty: 3,
      duration: '22 min',
      tags: ['Équations différentielles', 'Changement d’inconnue', 'Modèle logistique'],
      statement:
        'On cherche les fonctions $y$ dérivables et strictement positives sur $\\mathbb{R}$ vérifiant l’équation différentielle non linéaire :\n' +
        '$$\n' +
        '(E) : \\quad y\' = y(1 - y) \\qquad \\text{et} \\qquad y(0) = \\frac{1}{3}.\n' +
        '$$\n' +
        '1. On pose $z = \\dfrac{1}{y}$. Démontrer que $y$ est solution de $(E)$ si et seulement si $z$ est solution d’une équation différentielle linéaire $(E\')$ du premier ordre à coefficients constants.\n\n' +
        '2. Résoudre $(E\')$ avec la condition initiale correspondante.\n\n' +
        '3. En déduire l’expression explicite de $y(x)$ pour tout $x \\in \\mathbb{R}$, ainsi que ses limites en $-\\infty$ et $+\\infty$.',
      hints: [
        'Rappelez la formule de dérivation de l’inverse : $z\' = \\left(\\dfrac{1}{y}\\right)\' = -\\dfrac{y\'}{y^2}$, et remplacez $y\'$ par $y - y^2$ !',
        'La condition initiale $y(0) = \\dfrac{1}{3}$ se traduit immédiatement par $z(0) = 3$.'
      ],
      solution:
        '**1. Transformation de $(E)$ par $z = \\dfrac{1}{y}$**\n\n' +
        'Comme $y > 0$ sur $\\mathbb{R}$, la fonction $z = \\dfrac{1}{y}$ est dérivable sur $\\mathbb{R}$ et vérifie $z\' = -\\dfrac{y\'}{y^2}$, soit $y\' = -\\dfrac{z\'}{z^2}$.\n' +
        'Ainsi :\n' +
        '$$\n' +
        'y\' = y - y^2 \\iff -\\frac{y\'}{y^2} = -\\frac{1}{y} + 1 \\iff z\' = -z + 1.\n' +
        '$$\n' +
        'L’équation $(E\')$ est donc l’équation linéaire à coefficients constants **$z\' = -z + 1$**.\n\n' +
        '**2. Résolution de $(E\')$**\n\n' +
        'Une solution particulière constante de $z\' = -z + 1$ est $z_p = 1$, et l’équation homogène $z\' = -z$ a pour solutions $C\\mathrm{e}^{-x}$. Donc :\n' +
        '$$\n' +
        'z(x) = C\\mathrm{e}^{-x} + 1, \\qquad C \\in \\mathbb{R}.\n' +
        '$$\n' +
        'La condition $y(0) = \\dfrac{1}{3}$ équivaut à $z(0) = 3$, soit $C + 1 = 3 \\iff C = 2$.\n' +
        'Ainsi, pour tout $x \\in \\mathbb{R}$, **$z(x) = 1 + 2\\mathrm{e}^{-x} > 0$**.\n\n' +
        '**3. Expression de $y(x)$ et comportement asymptotique**\n\n' +
        'En repassant à l’inverse (bien défini sur tout $\\mathbb{R}$ car $1 + 2\\mathrm{e}^{-x} > 1 > 0$) :\n' +
        '$$\n' +
        'y(x) = \\frac{1}{1 + 2\\mathrm{e}^{-x}}.\n' +
        '$$\n' +
        '- Lorsque $x \\to +\\infty$, $\\mathrm{e}^{-x} \\to 0$, donc **$\\lim_{x \\to +\\infty} y(x) = 1$** (saturation à la capacité limite).\n' +
        '- Lorsque $x \\to -\\infty$, $\\mathrm{e}^{-x} \\to +\\infty$, donc **$\\lim_{x \\to -\\infty} y(x) = 0$**.',
      agregNote:
        'Ce changement de variable $z = 1/y$ (méthode de Bernoulli) est la clé exacte de l’équation logistique de Verhulst en biologie des populations et en épidémiologie, un classique absolu du Bac Spécialité.'
    },
    {
      id: 'ex-tle-9-1',
      level: 'tle-spe',
      chapterId: 'tle-9',
      title: 'Calcul intégral : IPP, calcul d’aire entre deux courbes et valeur moyenne',
      difficulty: 2,
      duration: '22 min',
      tags: ['Intégrale', 'IPP', 'Aire', 'Valeur moyenne'],
      statement:
        '1. Calculer à l’aide d’une intégration par parties :\n' +
        '$$\n' +
        'I = \\int_1^{\\mathrm{e}} x\\ln(x)\\,\\mathrm{d}x.\n' +
        '$$\n\n' +
        '2. Dans un repère orthonormé d’unité $2\\text{ cm}$, on considère les courbes $\\mathcal{C}_f$ et $\\mathcal{C}_g$ des fonctions $f(x) = \\mathrm{e}^x$ et $g(x) = x + 1$ sur $[0\\,;\\, 1]$.\n' +
        '- a) Rappeler la position relative de $\\mathcal{C}_f$ et $\\mathcal{C}_g$ sur $[0\\,;\\, 1]$.\n' +
        '- b) Calculer l’aire exacte $\\mathcal{A}$ (en unités d’aire, puis en $\\text{cm}^2$) du domaine compris entre $\\mathcal{C}_f$, $\\mathcal{C}_g$ et les droites $x = 0$ et $x = 1$.\n' +
        '- c) Quelle est la valeur moyenne de $f$ sur $[0\\,;\\, 1]$ ?',
      hints: [
        'Règle **ALPES** pour l’IPP : face à $x\\ln(x)$, on dérive le logarithme ($u(x) = \\ln(x)$) et on primitive le polynôme ($v\'(x) = x \\implies v(x) = \\dfrac{x^2}{2}$) !',
        'Attention aux unités d’aire : si l’unité graphique vaut $2\\text{ cm}$ sur chaque axe, $1\\text{ u.a.} = 2 \\times 2 = 4\\text{ cm}^2$ !'
      ],
      solution:
        '**1. Intégration par parties pour $I$**\n\n' +
        'Posons sur $[1\\,;\\, \\mathrm{e}]$ :\n' +
        '- $u(x) = \\ln(x) \\implies u\'(x) = \\dfrac{1}{x}$ ;\n' +
        '- $v\'(x) = x \\implies v(x) = \\dfrac{x^2}{2}$.\n\n' +
        'Les fonctions $u$ et $v$ sont de classe $\\mathcal{C}^1$ sur $[1\\,;\\, \\mathrm{e}]$. Par intégration par parties :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'I &= \\left[\\frac{x^2}{2}\\ln(x)\\right]_1^{\\mathrm{e}} - \\int_1^{\\mathrm{e}} \\frac{x^2}{2} \\cdot \\frac{1}{x}\\,\\mathrm{d}x \\\\\n' +
        '&= \\left(\\frac{\\mathrm{e}^2}{2} \\times 1 - 0\\right) - \\frac{1}{2}\\left[\\frac{x^2}{2}\\right]_1^{\\mathrm{e}} \\\\\n' +
        '&= \\frac{\\mathrm{e}^2}{2} - \\frac{\\mathrm{e}^2 - 1}{4} = \\frac{\\mathrm{e}^2 + 1}{4}.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '**2. Aire entre deux courbes et valeur moyenne**\n\n' +
        '- a) Par convexité de la fonction exponentielle, sa courbe est au-dessus de sa tangente en $0$ : pour tout $x \\in [0\\,;\\, 1]$, $\\mathrm{e}^x \\ge x + 1$, donc $\\mathcal{C}_f$ est au-dessus de $\\mathcal{C}_g$.\n' +
        '- b) L’aire en unités d’aire vaut :\n' +
        '$$\n' +
        '\\mathcal{A} = \\int_0^1 \\big(\\mathrm{e}^x - (x + 1)\\big)\\,\\mathrm{d}x = \\left[\\mathrm{e}^x - \\frac{x^2}{2} - x\\right]_0^1 = \\left(\\mathrm{e} - \\frac{3}{2}\\right) - 1 = \\mathrm{e} - \\frac{5}{2}\\text{ u.a.}\n' +
        '$$\n' +
        '  Comme $1\\text{ u.a.} = 2\\text{ cm} \\times 2\\text{ cm} = 4\\text{ cm}^2$, on obtient :\n' +
        '$$\n' +
        '\\mathcal{A} = 4\\left(\\mathrm{e} - \\frac{5}{2}\\right) = 4\\mathrm{e} - 10 \\approx 0{,}873\\text{ cm}^2.\n' +
        '$$\n' +
        '- c) Valeur moyenne de $f$ sur $[0\\,;\\, 1]$ :\n' +
        '$$\n' +
        '\\mu = \\frac{1}{1 - 0}\\int_0^1 \\mathrm{e}^x\\,\\mathrm{d}x = \\mathrm{e} - 1 \\approx 1{,}718.\n' +
        '$$',
      agregNote:
        'Garde-fou immédiat sur $I = \\frac{\\mathrm{e}^2 + 1}{4} \\approx 2{,}097$ : sur $[1\\,;\\, \\mathrm{e}]$, la fonction $x\\ln(x)$ varie de $0$ à $\\mathrm{e} \\approx 2{,}72$ sur une largeur $\\mathrm{e} - 1 \\approx 1{,}72$, donc son intégrale est bien comprise entre $0$ et $\\mathrm{e}(\\mathrm{e}-1) \\approx 4{,}67$ !'
    },
    {
      id: 'ex-tle-9-2',
      level: 'tle-spe',
      chapterId: 'tle-9',
      title: 'Suite d’intégrales $W_n = \\int_0^{\\pi/2} \\sin^n(t)\\,\\mathrm{d}t$ (Intégrales de Wallis — Défi Majorant)',
      difficulty: 4,
      duration: '30 min',
      tags: ['Suite d’intégrales', 'IPP', 'Wallis', 'Défi Majorant'],
      statement:
        'Pour tout entier naturel $n$, on définit l’intégrale de Wallis :\n' +
        '$$\n' +
        'W_n = \\int_0^{\\pi/2} \\sin^n(t)\\,\\mathrm{d}t.\n' +
        '$$\n' +
        '1. Calculer $W_0$ et $W_1$, puis démontrer que la suite $(W_n)$ est positive et décroissante.\n\n' +
        '2. À l’aide d’une intégration par parties en écrivant $\\sin^{n+2}(t) = \\sin^{n+1}(t)\\cdot\\sin(t)$, démontrer que pour tout $n \\in \\mathbb{N}$ :\n' +
        '$$\n' +
        '(n + 2)W_{n+2} = (n + 1)W_n.\n' +
        '$$\n\n' +
        '3. Démontrer que pour tout $n \\in \\mathbb{N}^*$, la quantité $(n + 1)W_{n+1}W_n$ est constante, et calculer sa valeur.\n\n' +
        '4. Encadrer $\\dfrac{W_{n+1}}{W_n}$ pour montrer que $\\lim_{n \\to +\\infty} \\dfrac{W_{n+1}}{W_n} = 1$, puis en déduire que $\\lim_{n \\to +\\infty} \\sqrt{n}\\, W_n = \\sqrt{\\dfrac{\\pi}{2}}$.',
      hints: [
        'Pour la question 2, poser $u(t) = \\sin^{n+1}(t)$ et $v\'(t) = \\sin(t)$ ($v(t) = -\\cos(t)$), puis remplacer $\\cos^2(t)$ par $1 - \\sin^2(t)$ dans l’intégrale restante !',
        'Pour la question 4, utiliser la décroissance $W_{n+2} \\le W_{n+1} \\le W_n$ et diviser par $W_n > 0$ afin d’appliquer le théorème des gendarmes avec $\\dfrac{W_{n+2}}{W_n} = \\dfrac{n+1}{n+2}$.'
      ],
      solution:
        '**1. Premiers termes, positivité et décroissance**\n\n' +
        '- $W_0 = \\int_0^{\\pi/2} 1\\,\\mathrm{d}t = \\dfrac{\\pi}{2}$ et $W_1 = \\big[-\\cos(t)\\big]_0^{\\pi/2} = 1$.\n' +
        '- Sur $[0\\,;\\, \\pi/2]$, $0 \\le \\sin(t) \\le 1$, donc $0 \\le \\sin^{n+1}(t) \\le \\sin^n(t)$ (avec inégalité stricte sur $]0\\,;\\, \\pi/2[$). Par positivité et croissance de l’intégrale : $0 < W_{n+1} \\le W_n$.\n\n' +
        '**2. Relation de récurrence par IPP**\n\n' +
        'Posons $u(t) = \\sin^{n+1}(t)$ ($u\'(t) = (n+1)\\cos(t)\\sin^n(t)$) et $v\'(t) = \\sin(t)$ ($v(t) = -\\cos(t)$). Le crochet $\\big[-\\cos(t)\\sin^{n+1}(t)\\big]_0^{\\pi/2}$ s’annule aux deux bornes, d’où :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'W_{n+2} &= (n + 1)\\int_0^{\\pi/2} \\cos^2(t)\\sin^n(t)\\,\\mathrm{d}t \\\\\n' +
        '&= (n + 1)\\int_0^{\\pi/2} (1 - \\sin^2(t))\\sin^n(t)\\,\\mathrm{d}t = (n + 1)(W_n - W_{n+2}).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'En regroupant les termes en $W_{n+2}$ : **$(n + 2)W_{n+2} = (n + 1)W_n$**.\n\n' +
        '**3. Invariant $(n + 1)W_{n+1}W_n$**\n\n' +
        'Posons $a_n = (n + 1)W_{n+1}W_n$. Pour tout $n \\ge 0$ :\n' +
        '$$\n' +
        'a_{n+1} = (n + 2)W_{n+2}W_{n+1} = (n + 1)W_n W_{n+1} = a_n.\n' +
        '$$\n' +
        'La suite $(a_n)$ est donc constante égale à $a_0 = 1 \\cdot W_1 W_0 = \\dfrac{\\pi}{2}$.\n\n' +
        '**4. Équivalent asymptotique de $W_n$**\n\n' +
        'Par décroissance et stricte positivité : $W_{n+2} \\le W_{n+1} \\le W_n$, donc en divisant par $W_n > 0$ :\n' +
        '$$\n' +
        '\\frac{n + 1}{n + 2} = \\frac{W_{n+2}}{W_n} \\le \\frac{W_{n+1}}{W_n} \\le 1.\n' +
        '$$\n' +
        'Par le théorème des gendarmes, $\\lim_{n \\to +\\infty} \\dfrac{W_{n+1}}{W_n} = 1$.\n' +
        'Dès lors, $n W_n^2 = \\dfrac{n}{n + 1} \\cdot \\dfrac{W_n}{W_{n+1}} \\cdot \\big((n + 1)W_{n+1}W_n\\big) \\xrightarrow[n \\to +\\infty]{} 1 \\times 1 \\times \\dfrac{\\pi}{2} = \\dfrac{\\pi}{2}$.\n' +
        'Comme $W_n > 0$, on conclut par continuité de la racine carrée : **$\\lim_{n \\to +\\infty} \\sqrt{n}\\, W_n = \\sqrt{\\dfrac{\\pi}{2}}$**.',
      agregNote:
        'Les intégrales de Wallis forment LE pont royal entre la Terminale Spécialité et les classes préparatoires MPSI/MP2I : elles servent directement à démontrer la formule de Stirling $n! \\sim \\sqrt{2\\pi n}(n/\\mathrm{e})^n$ et l’intégrale de Gauss !'
    },
    {
      id: 'ex-tle-10-1',
      level: 'tle-spe',
      chapterId: 'tle-10',
      title: 'Droites, plans, coplanarité et représentation paramétrique dans l’espace',
      difficulty: 2,
      duration: '20 min',
      tags: ['Espace 3D', 'Coplanarité', 'Représentation paramétrique'],
      statement:
        'Dans un repère $(O\\,;\\, \\vec{i}, \\vec{j}, \\vec{k})$ de l’espace, on considère les points $A(1\\,;\\, 0\\,;\\, 2)$, $B(3\\,;\\, 1\\,;\\, 1)$, $C(2\\,;\\, 2\\,;\\, 4)$ et $D(5\\,;\\, 3\\,;\\, 2)$.\n\n' +
        '1. Montrer que les points $A, B, C$ ne sont pas alignés et définissent donc un plan $(ABC)$.\n\n' +
        '2. Déterminer si le point $D$ appartient au plan $(ABC)$ (test de coplanarité).\n\n' +
        '3. Donner une représentation paramétrique de la droite $(d)$ passant par $E(0\\,;\\, 5\\,;\\, -1)$ et de vecteur directeur $\\vec{u}\\begin{pmatrix} 1 \\\\ -2 \\\\ 1 \\end{pmatrix}$, puis déterminer son éventuel point d’intersection avec la droite $(AB)$.',
      hints: [
        'Pour tester si $D \\in (ABC)$, cherchez s’il existe deux réels $\\alpha, \\beta$ tels que $\\overrightarrow{AD} = \\alpha\\overrightarrow{AB} + \\beta\\overrightarrow{AC}$ (système de $3$ équations à $2$ inconnues : résolvez les deux premières puis **vérifiez la troisième** !).',
        'Pour l’intersection de deux droites paramétrées $(d)$ et $(AB)$, utilisez impérativement **deux noms de paramètres différents** ($t$ et $s$) !'
      ],
      solution:
        '**1. Non-alignement de $A, B, C$**\n\n' +
        'Calculons $\\overrightarrow{AB}\\begin{pmatrix} 2 \\\\ 1 \\\\ -1 \\end{pmatrix}$ et $\\overrightarrow{AC}\\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix}$.\n' +
        'Les rapports des deux premières coordonnées valent $\\dfrac{2}{1} = 2 \\neq \\dfrac{1}{2}$ : les vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ ne sont pas colinéaires, donc $A, B, C$ ne sont pas alignés et définissent un unique plan $(ABC)$.\n\n' +
        '**2. Coplanarité de $A, B, C, D$**\n\n' +
        'On a $\\overrightarrow{AD}\\begin{pmatrix} 4 \\\\ 3 \\\\ 0 \\end{pmatrix}$. Cherchons $\\alpha, \\beta \\in \\mathbb{R}$ tels que $\\overrightarrow{AD} = \\alpha\\overrightarrow{AB} + \\beta\\overrightarrow{AC}$ :\n' +
        '$$\n' +
        '\\begin{cases} 2\\alpha + \\beta = 4 \\\\ \\alpha + 2\\beta = 3 \\\\ -\\alpha + 2\\beta = 0 \\end{cases}\n' +
        '$$\n' +
        'De $(L_2) - (L_3)$ on tire $2\\alpha = 3 \\implies \\alpha = \\dfrac{3}{2}$, puis $(L_3)$ donne $\\beta = \\dfrac{\\alpha}{2} = \\dfrac{3}{4}$.\n' +
        'Vérifions $(L_1)$ : $2\\left(\\dfrac{3}{2}\\right) + \\dfrac{3}{4} = 3 + \\dfrac{3}{4} = \\dfrac{15}{4} \\neq 4$.\n' +
        'Le système n’a pas de solution : les vecteurs ne sont pas coplanaires, donc **$D \\notin (ABC)$**.\n\n' +
        '**3. Représentation paramétrique et intersection**\n\n' +
        'Représentation paramétrique de $(d)$ : $\\begin{cases} x = t \\\\ y = 5 - 2t \\\\ z = -1 + t \\end{cases}$ ($t \\in \\mathbb{R}$).\n' +
        'Représentation paramétrique de $(AB)$ : $\\begin{cases} x = 1 + 2s \\\\ y = s \\\\ z = 2 - s \\end{cases}$ ($s \\in \\mathbb{R}$).\n' +
        'Intersection $(d) \\cap (AB)$ :\n' +
        '$$\n' +
        '\\begin{cases} t = 1 + 2s \\\\ 5 - 2t = s \\\\ -1 + t = 2 - s \\end{cases}\n' +
        '$$\n' +
        'Substituons $t = 1 + 2s$ dans $(L_2)$ : $5 - 2(1 + 2s) = s \\iff 3 = 5s \\iff s = \\dfrac{3}{5}$, d’où $t = 1 + \\dfrac{6}{5} = \\dfrac{11}{5}$.\n' +
        'Vérifions $(L_3)$ : $-1 + \\dfrac{11}{5} = \\dfrac{6}{5}$, et $2 - \\dfrac{3}{5} = \\dfrac{7}{5} \\neq \\dfrac{6}{5}$.\n' +
        'Le système est incompatible : les droites $(d)$ et $(AB)$ ne sont **pas sécantes** (et comme $\\vec{u}$ et $\\overrightarrow{AB}$ ne sont pas colinéaires, elles sont **non coplanaires**).',
      agregNote:
        'Piège numéro 1 en géométrie 3D : écrire le même paramètre $t$ pour deux droites différentes ! Cela revient à exiger que deux mobiles se croisent au même instant, ce qui peut faire manquer un véritable point d’intersection géométrique.'
    },
    {
      id: 'ex-tle-10-2',
      level: 'tle-spe',
      chapterId: 'tle-10',
      title: 'Positions relatives dans un cube : section plane et alignement 3D',
      difficulty: 3,
      duration: '22 min',
      tags: ['Cube', 'Repère 3D', 'Alignement', 'Parallélisme'],
      statement:
        'Soit $ABCDEFGH$ un cube muni du repère orthonormé $(A\\,;\\, \\overrightarrow{AB}, \\overrightarrow{AD}, \\overrightarrow{AE})$.\n' +
        'On note $I$ le milieu de $[EF]$, $J$ le milieu de $[FG]$ et $K$ le point tel que $\\overrightarrow{AK} = \\dfrac{1}{4}\\overrightarrow{AC} + \\dfrac{1}{2}\\overrightarrow{AE}$.\n\n' +
        '1. Donner les coordonnées de tous les sommets du cube ainsi que des points $I, J, K$.\n\n' +
        '2. Démontrer que les droites $(IJ)$ et $(AC)$ sont parallèles.\n\n' +
        '3. La droite $(BK)$ coupe-t-elle la face $(EFGH)$ ? Si oui, déterminer les coordonnées exactes du point d’intersection $M$ et vérifier s’il appartient au carré $EFGH$.',
      hints: [
        'Dans le repère $(A\\,;\\, \\overrightarrow{AB}, \\overrightarrow{AD}, \\overrightarrow{AE})$, la face supérieure $(EFGH)$ admet l’équation très simple **$z = 1$**, et le carré $EFGH$ correspond à $0 \\le x \\le 1$, $0 \\le y \\le 1$, $z = 1$ !',
        'Deux droites sont parallèles si et seulement si leurs vecteurs directeurs sont colinéaires.'
      ],
      solution:
        '**1. Coordonnées dans $(A\\,;\\, \\overrightarrow{AB}, \\overrightarrow{AD}, \\overrightarrow{AE})$**\n\n' +
        '$A(0,0,0)$, $B(1,0,0)$, $C(1,1,0)$, $D(0,1,0)$, $E(0,0,1)$, $F(1,0,1)$, $G(1,1,1)$, $H(0,1,1)$.\n' +
        '- $I = \\text{mil}[EF] = \\left(\\dfrac{1}{2}\\,;\\, 0\\,;\\, 1\\right)$ ;\n' +
        '- $J = \\text{mil}[FG] = \\left(1\\,;\\, \\dfrac{1}{2}\\,;\\, 1\\right)$ ;\n' +
        '- $K\\!\\left(\\dfrac{1}{4}\\,;\\, \\dfrac{1}{4}\\,;\\, \\dfrac{1}{2}\\right)$.\n\n' +
        '**2. Parallélisme de $(IJ)$ et $(AC)$**\n\n' +
        'On a $\\overrightarrow{IJ}\\begin{pmatrix} 1/2 \\\\ 1/2 \\\\ 0 \\end{pmatrix}$ et $\\overrightarrow{AC}\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}$, donc $\\overrightarrow{IJ} = \\dfrac{1}{2}\\overrightarrow{AC}$.\n' +
        'Les vecteurs directeurs sont colinéaires : **$(IJ) \\parallel (AC)$**.\n\n' +
        '**3. Intersection de $(BK)$ avec la face $(EFGH)$**\n\n' +
        'On a $\\overrightarrow{BK}\\begin{pmatrix} -3/4 \\\\ 1/4 \\\\ 1/2 \\end{pmatrix}$, donc $(BK)$ a pour représentation paramétrique :\n' +
        '$$\n' +
        '\\begin{cases} x = 1 - \\frac{3}{4}t \\\\ y = \\frac{1}{4}t \\\\ z = \\frac{1}{2}t \\end{cases} \\quad (t \\in \\mathbb{R}).\n' +
        '$$\n' +
        'Le plan $(EFGH)$ a pour équation $z = 1$. On résout $\\dfrac{1}{2}t = 1 \\iff t = 2$.\n' +
        'Le point d’intersection unique est $M\\!\\left(1 - \\dfrac{3}{2}\\,;\\, \\dfrac{1}{2}\\,;\\, 1\\right) = \\left(-\\dfrac{1}{2}\\,;\\, \\dfrac{1}{2}\\,;\\, 1\\right)$.\n' +
        'Comme $x_M = -\\dfrac{1}{2} < 0$, le point $M$ appartient au **plan** $(EFGH)$, mais **en dehors** du carré $EFGH$.',
      agregNote:
        'Distinguer le **plan** $(EFGH)$ de la **face carrée** $EFGH$ (caractérisée par $x, y \\in [0\\,;\\, 1]$) est un classique des exercices de géométrie dans un cube au Bac.'
    },
    {
      id: 'ex-tle-11-1',
      level: 'tle-spe',
      chapterId: 'tle-11',
      title: 'Orthogonalité, équation cartésienne de plan, projeté orthogonal et volume',
      difficulty: 2,
      duration: '22 min',
      tags: ['Produit scalaire 3D', 'Équation de plan', 'Projeté orthogonal', 'Volume'],
      statement:
        'Dans un repère orthonormé $(O\\,;\\, \\vec{i}, \\vec{j}, \\vec{k})$, on donne $A(1\\,;\\, 2\\,;\\, 0)$, $B(3\\,;\\, 0\\,;\\, 1)$, $C(0\\,;\\, 1\\,;\\, 2)$ et $S(4\\,;\\, 5\\,;\\, 5)$.\n\n' +
        '1. Vérifier que le vecteur $\\vec{n}\\begin{pmatrix} 3 \\\\ 5 \\\\ 4 \\end{pmatrix}$ est orthogonal aux vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$, puis en déduire une équation cartésienne du plan $(ABC)$.\n\n' +
        '2. Déterminer les coordonnées du projeté orthogonal $H$ du point $S$ sur le plan $(ABC)$, puis la distance exacte $SH$.\n\n' +
        '3. Calculer $AB$, $AC$ et $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$, puis en déduire l’aire exacte du triangle $ABC$ (via $\\sin(\\widehat{BAC})$) et le volume exact du tétraèdre $SABC$.',
      hints: [
        'Un vecteur non nul orthogonal à deux vecteurs **non colinéaires** du plan $(ABC)$ est normal au plan $(ABC)$ !',
        'Pour l’aire du triangle $ABC$, utilisez $\\mathcal{A}_{ABC} = \\dfrac{1}{2}\\, AB \\cdot AC \\cdot \\sin(\\widehat{BAC})$ après avoir calculé $\\cos(\\widehat{BAC}) = \\dfrac{\\overrightarrow{AB}\\cdot\\overrightarrow{AC}}{AB \\cdot AC}$ et $\\sin(\\widehat{BAC}) = \\sqrt{1 - \\cos^2(\\widehat{BAC})}$.'
      ],
      solution:
        '**1. Vecteur normal et équation cartésienne de $(ABC)$**\n\n' +
        'On a $\\overrightarrow{AB}\\begin{pmatrix} 2 \\\\ -2 \\\\ 1 \\end{pmatrix}$ et $\\overrightarrow{AC}\\begin{pmatrix} -1 \\\\ -1 \\\\ 2 \\end{pmatrix}$ (clairement non colinéaires).\n' +
        'Calculons les produits scalaires :\n' +
        '- $\\vec{n} \\cdot \\overrightarrow{AB} = 3(2) + 5(-2) + 4(1) = 6 - 10 + 4 = 0$ ;\n' +
        '- $\\vec{n} \\cdot \\overrightarrow{AC} = 3(-1) + 5(-1) + 4(2) = -3 - 5 + 8 = 0$.\n' +
        'Comme $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ ne sont pas colinéaires, $\\vec{n}$ est bien un **vecteur normal au plan $(ABC)$**.\n' +
        'Le plan $(ABC)$ admet une équation de la forme $3x + 5y + 4z + d = 0$. En utilisant $A(1\\,;\\, 2\\,;\\, 0) \\in (ABC)$ :\n' +
        '$$\n' +
        '3(1) + 5(2) + 4(0) + d = 0 \\iff d = -13.\n' +
        '$$\n' +
        'Une équation cartésienne de $(ABC)$ est donc : **$3x + 5y + 4z - 13 = 0$**.\n\n' +
        '**2. Projeté orthogonal $H$ de $S(4\\,;\\, 5\\,;\\, 5)$ et distance $SH$**\n\n' +
        'La droite $(d)$ passant par $S$ et orthogonale à $(ABC)$ est dirigée par $\\vec{n}$, d’où sa représentation paramétrique :\n' +
        '$$\n' +
        '\\begin{cases} x = 4 + 3t \\\\ y = 5 + 5t \\\\ z = 5 + 4t \\end{cases} \\quad (t \\in \\mathbb{R}).\n' +
        '$$\n' +
        'Injectons dans l’équation de $(ABC)$ :\n' +
        '$$\n' +
        '3(4 + 3t) + 5(5 + 5t) + 4(5 + 4t) - 13 = 0 \\iff 50t + 44 = 0 \\iff t = -\\frac{22}{25}.\n' +
        '$$\n' +
        'Ainsi $H\\!\\left(\\dfrac{34}{25}\\,;\\, \\dfrac{3}{5}\\,;\\, \\dfrac{37}{25}\\right)$, et la distance vaut directement :\n' +
        '$$\n' +
        'SH = |t|\\|\\vec{n}\\| = \\frac{22}{25}\\sqrt{3^2 + 5^2 + 4^2} = \\frac{22}{25}\\sqrt{50} = \\frac{22\\sqrt{2}}{5}.\n' +
        '$$\n\n' +
        '**3. Aire de $ABC$ et volume du tétraèdre $SABC$**\n\n' +
        'On calcule $AB = \\sqrt{4 + 4 + 1} = 3$, $AC = \\sqrt{1 + 1 + 4} = \\sqrt{6}$ et $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 2(-1) + (-2)(-1) + 1(2) = 2$.\n' +
        'D’où $\\cos(\\widehat{BAC}) = \\dfrac{2}{3\\sqrt{6}}$, puis $\\sin(\\widehat{BAC}) = \\sqrt{1 - \\dfrac{4}{54}} = \\sqrt{\\dfrac{50}{54}} = \\dfrac{5\\sqrt{2}}{3\\sqrt{6}}$.\n' +
        'L’aire du triangle $ABC$ vaut donc :\n' +
        '$$\n' +
        '\\mathcal{A}_{ABC} = \\frac{1}{2}\\, AB \\cdot AC \\cdot \\sin(\\widehat{BAC}) = \\frac{1}{2} \\times 3\\sqrt{6} \\times \\frac{5\\sqrt{2}}{3\\sqrt{6}} = \\frac{5\\sqrt{2}}{2}.\n' +
        '$$\n' +
        'Enfin, le volume du tétraèdre $SABC$ vaut :\n' +
        '$$\n' +
        '\\mathcal{V} = \\frac{1}{3} \\times \\mathcal{A}_{ABC} \\times SH = \\frac{1}{3} \\times \\frac{5\\sqrt{2}}{2} \\times \\frac{22\\sqrt{2}}{5} = \\frac{22}{3}.\n' +
        '$$',
      agregNote:
        'Observez le garde-fou remarquable : $\\mathcal{A}_{ABC} = \\frac{1}{2}\\|\\overrightarrow{AB} \\wedge \\overrightarrow{AC}\\| = \\frac{1}{2}\\|\\vec{n}\\| = \\frac{\\sqrt{50}}{2} = \\frac{5\\sqrt{2}}{2}$, ce qui fait apparaître $\\sqrt{2} \\times \\sqrt{2} = 2$ et donne un volume rationnel exact $\\frac{22}{3}$ !'
    },
    {
      id: 'ex-tle-11-2',
      level: 'tle-spe',
      chapterId: 'tle-11',
      title: 'Distance d’un point à une droite dans l’espace par deux méthodes',
      difficulty: 3,
      duration: '22 min',
      tags: ['Espace 3D', 'Distance point-droite', 'Optimisation', 'Projeté orthogonal'],
      statement:
        'Dans un repère orthonormé, on considère la droite $(d)$ de représentation paramétrique $\\begin{cases} x = 1 + t \\\\ y = 2 - t \\\\ z = 2t \\end{cases}$ ($t \\in \\mathbb{R}$) et le point $A(3\\,;\\, 1\\,;\\, 4)$.\n' +
        'Pour tout $t \\in \\mathbb{R}$, on note $M_t(1 + t\\,;\\, 2 - t\\,;\\, 2t)$ le point courant de $(d)$.\n\n' +
        '1. **Méthode géométrique :** déterminer le projeté orthogonal $H$ de $A$ sur $(d)$ à l’aide de l’orthogonalité $\\overrightarrow{AM_t} \\cdot \\vec{u} = 0$, où $\\vec{u}$ est un vecteur directeur de $(d)$.\n\n' +
        '2. **Méthode analytique :** exprimer $f(t) = AM_t^2$ en fonction de $t$, puis retrouver la valeur minimale de $AM_t$ en minimisant ce trinôme.\n\n' +
        '3. Vérifier que les deux méthodes donnent exactement la même distance minimale $d(A, (d))$.',
      hints: [
        'Un vecteur directeur de $(d)$ est $\\vec{u}\\begin{pmatrix} 1 \\\\ -1 \\\\ 2 \\end{pmatrix}$, et $\\overrightarrow{AM_t}\\begin{pmatrix} t - 2 \\\\ 1 - t \\\\ 2t - 4 \\end{pmatrix}$.',
        'Rappelez que minimiser la distance $AM_t \\ge 0$ revient exactement à minimiser son carré $f(t) = AM_t^2$ (par stricte croissance de $x \\mapsto x^2$ sur $[0\\,;\\, +\\infty[$) !'
      ],
      solution:
        '**1. Méthode géométrique (projeté orthogonal)**\n\n' +
        'Un vecteur directeur de $(d)$ est $\\vec{u}\\begin{pmatrix} 1 \\\\ -1 \\\\ 2 \\end{pmatrix}$ et $\\overrightarrow{AM_t}\\begin{pmatrix} t - 2 \\\\ 1 - t \\\\ 2t - 4 \\end{pmatrix}$.\n' +
        'Le point $M_t$ est le projeté orthogonal $H$ de $A$ sur $(d)$ si et seulement si $\\overrightarrow{AM_t} \\cdot \\vec{u} = 0$ :\n' +
        '$$\n' +
        '1(t - 2) + (-1)(1 - t) + 2(2t - 4) = 0 \\iff 6t - 11 = 0 \\iff t = \\frac{11}{6}.\n' +
        '$$\n' +
        'D’où $H\\!\\left(\\dfrac{17}{6}\\,;\\, \\dfrac{1}{6}\\,;\\, \\dfrac{11}{3}\\right)$ et $\\overrightarrow{AH}\\begin{pmatrix} -1/6 \\\\ -5/6 \\\\ -1/3 \\end{pmatrix}$, soit :\n' +
        '$$\n' +
        'AH = \\sqrt{\\frac{1}{36} + \\frac{25}{36} + \\frac{4}{36}} = \\sqrt{\\frac{30}{36}} = \\frac{\\sqrt{30}}{6}.\n' +
        '$$\n\n' +
        '**2. Méthode analytique (minimisation de $f(t) = AM_t^2$)**\n\n' +
        '$$\n' +
        'f(t) = (t - 2)^2 + (1 - t)^2 + (2t - 4)^2 = (t^2 - 4t + 4) + (t^2 - 2t + 1) + (4t^2 - 16t + 16) = 6t^2 - 22t + 21.\n' +
        '$$\n' +
        'Ce trinôme (avec $a = 6 > 0$) atteint son minimum en $t_0 = -\\dfrac{-22}{2 \\times 6} = \\dfrac{11}{6}$, de valeur :\n' +
        '$$\n' +
        'f\\!\\left(\\frac{11}{6}\\right) = 6 \\cdot \\frac{121}{36} - 22 \\cdot \\frac{11}{6} + 21 = \\frac{121 - 242 + 126}{6} = \\frac{5}{6}.\n' +
        '$$\n\n' +
        '**3. Concordance**\n\n' +
        'La distance minimale vaut $\\sqrt{f(11/6)} = \\sqrt{\\dfrac{5}{6}} = \\dfrac{\\sqrt{30}}{6} = AH$. Les deux méthodes concordent parfaitement.',
      agregNote:
        'Pourquoi les deux méthodes coïncident-elles ? Parce que la dérivée de $f(t) = \\|\\overrightarrow{AM_t}\\|^2$ vaut exactement $f\'(t) = 2\\,\\overrightarrow{AM_t} \\cdot \\vec{u}$ ! Annuler la dérivée équivaut donc algébriquement à écrire l’orthogonalité.'
    },
    {
      id: 'ex-tle-12-1',
      level: 'tle-spe',
      chapterId: 'tle-12',
      title: 'Loi binomiale $\\mathcal{B}(n, p)$, recherche de seuil par $\\ln$ et optimisation',
      difficulty: 2,
      duration: '18 min',
      tags: ['Loi binomiale', 'Bernoulli', 'Seuil', 'Logarithme'],
      statement:
        'Une usine fabrique des capteurs électroniques dont $4\\,\\%$ présentent un défaut. On prélève un lot de $n$ capteurs dans un stock suffisamment grand pour assimiler ce prélèvement à un tirage avec remise, et on note $X$ le nombre de capteurs défectueux dans le lot.\n\n' +
        '1. Justifier rigoureusement que $X$ suit une loi binomiale dont on précisera les paramètres.\n\n' +
        '2. Pour $n = 20$, calculer $E(X)$, $\\sigma(X)$, $P(X = 1)$ et $P(X \\le 2)$ (arrondis à $10^{-4}$).\n\n' +
        '3. Déterminer le plus petit entier naturel $n$ tel que la probabilité d’observer **au moins un capteur défectueux** dans le lot soit supérieure ou égale à $0{,}95$.',
      hints: [
        'Pour justifier une loi binomiale au Bac, citez impérativement les **4 mots-clés** : répétition de $n$ épreuves de Bernoulli, **identiques**, **indépendantes**, de probabilité de succès $p = 0{,}04$ ; et précisez que $X$ **compte le nombre de succès**.',
        'Pour la question 3, écrivez $P(X \\ge 1) = 1 - P(X = 0) = 1 - 0{,}96^n \\ge 0{,}95$, puis passez au logarithme !'
      ],
      solution:
        '**1. Justification de la loi binomiale**\n\n' +
        'On répète $n$ fois de manière **identique et indépendante** (tirage assimilé à un tirage avec remise) une épreuve de Bernoulli à deux issues : « le capteur est défectueux » (succès, de probabilité $p = 0{,}04$) ou « conforme » (échec, $1 - p = 0{,}96$).\n' +
        'La variable aléatoire $X$ comptant le nombre de succès, elle suit la **loi binomiale $\\mathcal{B}(n\\,;\\, 0{,}04)$**.\n\n' +
        '**2. Calculs pour $n = 20$**\n\n' +
        '- $E(X) = np = 20 \\times 0{,}04 = 0{,}8$ ;\n' +
        '- $\\sigma(X) = \\sqrt{np(1 - p)} = \\sqrt{20 \\times 0{,}04 \\times 0{,}96} = \\sqrt{0{,}768} \\approx 0{,}8764$.\n' +
        '- $P(X = 1) = \\binom{20}{1} 0{,}04^1 \\times 0{,}96^{19} = 20 \\times 0{,}04 \\times 0{,}96^{19} \\approx 0{,}3683$.\n' +
        '- $P(X \\le 2) = P(X = 0) + P(X = 1) + P(X = 2) = 0{,}96^{20} + 20(0{,}04)(0{,}96)^{19} + 190(0{,}04)^2(0{,}96)^{18} \\approx 0{,}4420 + 0{,}3683 + 0{,}1458 = 0{,}9561$.\n\n' +
        '**3. Recherche du seuil $n$**\n\n' +
        '$$\n' +
        'P(X \\ge 1) \\ge 0{,}95 \\iff 1 - P(X = 0) \\ge 0{,}95 \\iff 0{,}96^n \\le 0{,}05.\n' +
        '$$\n' +
        'La fonction $\\ln$ étant strictement croissante sur $]0\\,;\\, +\\infty[$ :\n' +
        '$$\n' +
        'n\\ln(0{,}96) \\le \\ln(0{,}05) \\iff n \\ge \\frac{\\ln(0{,}05)}{\\ln(0{,}96)} \\approx 73{,}38\n' +
        '$$\n' +
        '*(changement de sens car $\\ln(0{,}96) < 0$)*.\n' +
        'Il faut donc prélever au minimum **$n = 74$ capteurs**.',
      agregNote:
        'Les correcteurs retirent systématiquement $0{,}25$ pt si l’on omet de préciser « **indépendantes** » lors de la justification de la loi binomiale ou si l’on ne signale pas pourquoi l’inégalité change de sens lors de la division par $\\ln(0{,}96) < 0$.'
    },
    {
      id: 'ex-tle-13-1',
      level: 'tle-spe',
      chapterId: 'tle-13',
      title: 'Sommes de variables aléatoires, moyenne empirique et Bienaymé-Tchebychev',
      difficulty: 2,
      duration: '20 min',
      tags: ['Sommes de VA', 'Bienaymé-Tchebychev', 'Concentration', 'LGN'],
      statement:
        'Un appareil mesure une tension électrique. Chaque mesure $X_i$ est modélisée par une variable aléatoire d’espérance $\\mu = 12\\text{ V}$ et d’écart-type $\\sigma = 0{,}6\\text{ V}$.\n' +
        'On réalise $n$ mesures **indépendantes** $X_1, \\dots, X_n$ et l’on considère la moyenne empirique $M_n = \\dfrac{1}{n}\\sum_{i=1}^{n} X_i$.\n\n' +
        '1. Calculer $E(M_n)$, $V(M_n)$ et $\\sigma(M_n)$ en fonction de $n$.\n\n' +
        '2. À l’aide de l’inégalité de Bienaymé-Tchebychev, majorer $P\\big(|M_n - 12| \\ge 0{,}1\\big)$ en fonction de $n$.\n\n' +
        '3. Déterminer le nombre minimal $n$ de mesures à effectuer pour garantir, avec une probabilité supérieure ou égale à $0{,}96$, que la moyenne $M_n$ appartienne à l’intervalle $]11{,}9\\,;\\, 12{,}1[$.',
      hints: [
        'Pour la variance, attention au carré du facteur multiplicatif : $V\\!\\left(\\dfrac{1}{n}S_n\\right) = \\dfrac{1}{n^2}V(S_n) = \\dfrac{1}{n^2} \\cdot n\\sigma^2 = \\dfrac{\\sigma^2}{n}$ (grâce à l’**indépendance** des $X_i$) !',
        'Rappel de Bienaymé-Tchebychev : pour tout $\\delta > 0$, $P\\big(|M_n - E(M_n)| \\ge \\delta\\big) \\le \\dfrac{V(M_n)}{\\delta^2}$.'
      ],
      solution:
        '**1. Espérance, variance et écart-type de $M_n$**\n\n' +
        '- Par linéarité de l’espérance :\n' +
        '$$\n' +
        'E(M_n) = \\frac{1}{n}\\sum_{i=1}^{n} E(X_i) = \\frac{1}{n}(n \\times 12) = 12.\n' +
        '$$\n' +
        '- Les variables $X_1, \\dots, X_n$ étant **indépendantes**, la variance de leur somme est la somme des variances :\n' +
        '$$\n' +
        'V(M_n) = V\\!\\left(\\frac{1}{n}\\sum_{i=1}^{n} X_i\\right) = \\frac{1}{n^2}\\sum_{i=1}^{n} V(X_i) = \\frac{n\\sigma^2}{n^2} = \\frac{0{,}36}{n}.\n' +
        '$$\n' +
        '- D’où l’écart-type : $\\sigma(M_n) = \\dfrac{0{,}6}{\\sqrt{n}}$.\n\n' +
        '**2. Majoration par l’inégalité de Bienaymé-Tchebychev**\n\n' +
        'Pour $\\delta = 0{,}1 > 0$, l’inégalité de Bienaymé-Tchebychev appliquée à $M_n$ donne :\n' +
        '$$\n' +
        'P\\big(|M_n - 12| \\ge 0{,}1\\big) \\le \\frac{V(M_n)}{0{,}1^2} = \\frac{0{,}36 / n}{0{,}01} = \\frac{36}{n}.\n' +
        '$$\n\n' +
        '**3. Taille minimale d’échantillon $n$**\n\n' +
        'Par passage à l’événement contraire :\n' +
        '$$\n' +
        'P\\big(M_n \\in ]11{,}9\\,;\\, 12{,}1[\\big) = 1 - P\\big(|M_n - 12| \\ge 0{,}1\\big) \\ge 1 - \\frac{36}{n}.\n' +
        '$$\n' +
        'Il suffit donc de choisir $n$ tel que :\n' +
        '$$\n' +
        '1 - \\frac{36}{n} \\ge 0{,}96 \\iff \\frac{36}{n} \\le 0{,}04 \\iff n \\ge \\frac{36}{0{,}04} = 900.\n' +
        '$$\n' +
        'À partir de **$n = 900$ mesures**, on a la garantie théorique (quelle que soit la loi exacte des erreurs !) que $M_n \\in ]11{,}9\\,;\\, 12{,}1[$ avec une probabilité au moins égale à $96\\,\\%$.',
      agregNote:
        'Soulignez la puissance universelle de Bienaymé-Tchebychev : elle ne nécessite **aucune hypothèse sur la loi** des $X_i$ (normale, uniforme ou autre), seulement leur indépendance et leur variance finie ! En contrepartie, la borne $n = 900$ est très prudente (pour une loi normale, $n \\approx 145$ suffirait déjà).'
    },
    {
      id: 'ex-tle-13-2',
      level: 'tle-spe',
      chapterId: 'tle-13',
      title: 'Inégalité de concentration pour une fréquence empirique (Loi des Grands Nombres)',
      difficulty: 3,
      duration: '20 min',
      tags: ['Concentration', 'Loi binomiale', 'Bienaymé-Tchebychev', 'Sondage'],
      statement:
        'On lance $n$ fois de manière indépendante une pièce truquée de probabilité inconnue $p \\in ]0\\,;\\, 1[$ de tomber sur Pile. On note $F_n = \\dfrac{S_n}{n}$ la fréquence observée de Pile sur les $n$ lancers.\n\n' +
        '1. Montrer que pour tout $p \\in [0\\,;\\, 1]$, on a $p(1 - p) \\le \\dfrac{1}{4}$.\n\n' +
        '2. En déduire que pour tout réel $\\varepsilon > 0$, quelle que soit la valeur inconnue de $p$ :\n' +
        '$$\n' +
        'P\\big(|F_n - p| \\ge \\varepsilon\\big) \\le \\frac{1}{4n\\varepsilon^2}.\n' +
        '$$\n\n' +
        '3. Combien de lancers suffit-il d’effectuer pour estimer $p$ à $\\varepsilon = 0{,}02$ près avec un risque d’erreur inférieur à $5\\,\\%$ ?',
      hints: [
        'Pour majorer $p(1 - p)$, utilisez la forme canonique $p(1 - p) = \\dfrac{1}{4} - \\left(p - \\dfrac{1}{2}\\right)^2$ !',
        'Rappelez que $S_n \\sim \\mathcal{B}(n\\,;\\, p)$, donc $E(F_n) = p$ et $V(F_n) = \\dfrac{p(1 - p)}{n}$.'
      ],
      solution:
        '**1. Majoration universelle de $p(1 - p)$**\n\n' +
        'Pour tout $p \\in [0\\,;\\, 1]$ :\n' +
        '$$\n' +
        'p(1 - p) = -p^2 + p = \\frac{1}{4} - \\left(p - \\frac{1}{2}\\right)^2 \\le \\frac{1}{4},\n' +
        '$$\n' +
        'car un carré est toujours positif ou nul (maximum atteint pour $p = \\dfrac{1}{2}$).\n\n' +
        '**2. Inégalité de concentration indépendante de $p$**\n\n' +
        'Comme $S_n \\sim \\mathcal{B}(n\\,;\\, p)$, on a $E(F_n) = \\dfrac{np}{n} = p$ et $V(F_n) = \\dfrac{np(1 - p)}{n^2} = \\dfrac{p(1 - p)}{n} \\le \\dfrac{1}{4n}$.\n' +
        'Par l’inégalité de Bienaymé-Tchebychev appliquée à $F_n$, pour tout $\\varepsilon > 0$ :\n' +
        '$$\n' +
        'P\\big(|F_n - p| \\ge \\varepsilon\\big) \\le \\frac{V(F_n)}{\\varepsilon^2} \\le \\frac{1}{4n\\varepsilon^2}.\n' +
        '$$\n\n' +
        '**3. Nombre de lancers pour $\\varepsilon = 0{,}02$ et risque $\\le 0{,}05$**\n\n' +
        'Il suffit que :\n' +
        '$$\n' +
        '\\frac{1}{4n(0{,}02)^2} \\le 0{,}05 \\iff n \\ge \\frac{1}{4 \\times 0{,}0004 \\times 0{,}05} = \\frac{1}{0{,}00008} = 12\\,500.\n' +
        '$$\n' +
        'Il suffit donc de **$n = 12\\,500$ lancers** pour garantir cette précision quelle que soit la probabilité inconnue $p$.',
      agregNote:
        'Cette borne $\\frac{1}{4n\\varepsilon^2}$ est le cœur du théorème de Jacques Bernoulli (1713), première version historique de la **Loi faible des Grands Nombres**.'
    },

    // =========================================================================
    // TERMINALE MATHS COMPLÉMENTAIRES (tle-comp) — 4 exercices (comp-1 à comp-4)
    // =========================================================================
    {
      id: 'ex-comp-1-1',
      level: 'tle-comp',
      chapterId: 'comp-1',
      title: 'Modèle d’évolution discret et continu : décroissance d’un médicament',
      difficulty: 2,
      duration: '18 min',
      tags: ['Modélisation', 'Suite arithmético-géométrique', 'Équation différentielle'],
      statement:
        'Un patient reçoit toutes les $6$ heures une injection de $20\\text{ mg}$ d’un médicament. Entre deux injections, son organisme élimine $35\\,\\%$ de la quantité présente. On note $q_n$ la quantité (en mg) juste après la $n$-ième injection ($q_0 = 20$).\n\n' +
        '1. Justifier que pour tout $n \\in \\mathbb{N}$, $q_{n+1} = 0{,}65\\, q_n + 20$.\n\n' +
        '2. En posant $v_n = q_n - \\dfrac{400}{7}$, déterminer l’expression explicite de $q_n$ et sa limite à long terme.\n\n' +
        '3. La dose toxique étant fixée à $60\\text{ mg}$, le traitement présente-t-il un risque de surdosage ?',
      hints: [
        'Éliminer $35\\,\\%$ revient à multiplier par $1 - 0{,}35 = 0{,}65$.',
        'Observez que $\\dfrac{400}{7} \\approx 57{,}14 < 60$ et vérifiez le sens de variation de $(q_n)$ !'
      ],
      solution:
        '**1. Relation de récurrence**\n\n' +
        'Après $6$ heures, il reste $65\\,\\%$ de $q_n$ (soit $0{,}65\\, q_n$), auxquels s’ajoute la nouvelle injection de $20\\text{ mg}$, donc **$q_{n+1} = 0{,}65\\, q_n + 20$**.\n\n' +
        '**2. Suite auxiliaire et forme explicite**\n\n' +
        'Pour tout $n \\in \\mathbb{N}$ :\n' +
        '$$\n' +
        'v_{n+1} = q_{n+1} - \\frac{400}{7} = 0{,}65\\, q_n + 20 - \\frac{400}{7} = 0{,}65\\, q_n - \\frac{260}{7} = 0{,}65\\left(q_n - \\frac{400}{7}\\right) = 0{,}65\\, v_n.\n' +
        '$$\n' +
        'Donc $(v_n)$ est géométrique de raison $0{,}65$ et de premier terme $v_0 = 20 - \\dfrac{400}{7} = -\\dfrac{260}{7}$, d’où :\n' +
        '$$\n' +
        'q_n = \\frac{400}{7} - \\frac{260}{7} \\times 0{,}65^n.\n' +
        '$$\n' +
        'Comme $0 < 0{,}65 < 1$, $\\lim_{n \\to +\\infty} 0{,}65^n = 0$, donc **$\\lim_{n \\to +\\infty} q_n = \\dfrac{400}{7} \\approx 57{,}14\\text{ mg}$**.\n\n' +
        '**3. Risque de surdosage**\n\n' +
        'Comme $0{,}65^n > 0$ pour tout $n \\in \\mathbb{N}$, on a toujours $q_n < \\dfrac{400}{7} \\approx 57{,}14 < 60$ : **il n’y a aucun risque de surdosage**.',
      agregNote:
        'Un exemple authentique de pharmacocinétique (modèle à un compartiment) où la limite $\\ell = \\frac{\\text{dose}}{\\text{taux d’élimination}} = \\frac{20}{0{,}35} = \\frac{400}{7}$ s’interprète immédiatement comme la dose d’équilibre.'
    },
    {
      id: 'ex-comp-2-1',
      level: 'tle-comp',
      chapterId: 'comp-2',
      title: 'Loi géométrique $\\mathcal{G}(p)$, temps d’attente et absence de mémoire',
      difficulty: 2,
      duration: '18 min',
      tags: ['Loi géométrique', 'Sans mémoire', 'Espérance'],
      statement:
        'Un joueur tente des lancers francs indépendants ; à chaque essai, sa probabilité de réussir le panier vaut $p = 0{,}25$. On note $X$ le rang du **premier panier réussi**.\n\n' +
        '1. Quelle loi suit $X$ ? Calculer $P(X = 4)$ et $P(X > 5)$.\n\n' +
        '2. Quel est en moyenne le nombre de lancers nécessaires pour réussir un premier panier ?\n\n' +
        '3. Sachant que le joueur a déjà manqué ses $5$ premiers lancers, quelle est la probabilité qu’il lui faille plus de $8$ lancers au total ? Commenter ce résultat.',
      hints: [
        'Pour la loi géométrique $\\mathcal{G}(p)$, $P(X = k) = (1 - p)^{k - 1} p$ et $P(X > n) = (1 - p)^n$ (échouer les $n$ premiers essais !).',
        'Pour la question 3, calculez la probabilité conditionnelle $P_{X > 5}(X > 8) = \\dfrac{P(X > 8)}{P(X > 5)}$ et comparez-la à $P(X > 3)$ !'
      ],
      solution:
        '**1. Loi de $X$ et probabilités**\n\n' +
        '$X$ compte le rang du premier succès dans une suite d’épreuves de Bernoulli indépendantes de paramètre $p = 0{,}25$ : **$X \\sim \\mathcal{G}(0{,}25)$**.\n' +
        '- $P(X = 4) = 0{,}75^3 \\times 0{,}25 = 0{,}421875 \\times 0{,}25 \\approx 0{,}1055$.\n' +
        '- L’événement $(X > 5)$ signifie que les $5$ premiers tirs sont ratés : $P(X > 5) = 0{,}75^5 \\approx 0{,}2373$.\n\n' +
        '**2. Temps moyen d’attente**\n\n' +
        'Pour une loi géométrique $\\mathcal{G}(p)$, l’espérance vaut $E(X) = \\dfrac{1}{p} = \\dfrac{1}{0{,}25} = 4$ lancers en moyenne.\n\n' +
        '**3. Propriété d’absence de mémoire**\n\n' +
        'Comme $(X > 8) \\subset (X > 5)$ :\n' +
        '$$\n' +
        'P_{X > 5}(X > 8) = \\frac{P(X > 8)}{P(X > 5)} = \\frac{0{,}75^8}{0{,}75^5} = 0{,}75^3 = P(X > 3) \\approx 0{,}4219.\n' +
        '$$\n' +
        'Avoir déjà échoué $5$ fois ne modifie en rien la probabilité d’échouer encore $3$ fois de suite : c’est la **propriété d’absence de mémoire** de la loi géométrique.',
      agregNote:
        'La loi géométrique est l’**unique** loi discrète sans mémoire ; son analogue continu est exactement la loi exponentielle $\\mathcal{E}(\\lambda)$ !'
    },
    {
      id: 'ex-comp-3-1',
      level: 'tle-comp',
      chapterId: 'comp-3',
      title: 'Loi exponentielle $\\mathcal{E}(\\lambda)$ : durée de vie, demi-vie et espérance',
      difficulty: 2,
      duration: '18 min',
      tags: ['Loi à densité', 'Loi exponentielle', 'Demi-vie'],
      statement:
        'La durée de vie $T$ (en années) d’un composant électronique suit une loi exponentielle de paramètre $\\lambda > 0$, de densité $f(t) = \\lambda\\mathrm{e}^{-\\lambda t}$ sur $[0\\,;\\, +\\infty[$.\n\n' +
        '1. Sachant que la durée de vie moyenne du composant est de $5$ ans, déterminer la valeur exacte de $\\lambda$.\n\n' +
        '2. Calculer la probabilité que le composant fonctionne au moins $4$ ans, puis la probabilité qu’il tombe en panne entre la $2^{\\text{e}}$ et la $6^{\\text{e}}$ année.\n\n' +
        '3. Déterminer la **médiane** (demi-vie) $m$ telle que $P(T \\le m) = 0{,}5$.',
      hints: [
        'Pour $T \\sim \\mathcal{E}(\\lambda)$, $E(T) = \\dfrac{1}{\\lambda}$, $P(T \\ge a) = \\mathrm{e}^{-\\lambda a}$ et $P(a \\le T \\le b) = \\mathrm{e}^{-\\lambda a} - \\mathrm{e}^{-\\lambda b}$.',
        'La médiane $m$ vérifie $\\mathrm{e}^{-\\lambda m} = \\dfrac{1}{2}$, soit $m = \\dfrac{\\ln(2)}{\\lambda}$.'
      ],
      solution:
        '**1. Détermination de $\\lambda$**\n\n' +
        'Comme $E(T) = \\dfrac{1}{\\lambda} = 5$, on obtient **$\\lambda = \\dfrac{1}{5} = 0{,}2\\text{ an}^{-1}$**.\n\n' +
        '**2. Calculs de probabilités**\n\n' +
        '- $P(T \\ge 4) = \\mathrm{e}^{-0{,}2 \\times 4} = \\mathrm{e}^{-0{,}8} \\approx 0{,}4493$.\n' +
        '- $P(2 \\le T \\le 6) = \\int_2^6 0{,}2\\mathrm{e}^{-0{,}2 t}\\,\\mathrm{d}t = \\big[-\\mathrm{e}^{-0{,}2 t}\\big]_2^6 = \\mathrm{e}^{-0{,}4} - \\mathrm{e}^{-1{,}2} \\approx 0{,}6703 - 0{,}3012 = 0{,}3691$.\n\n' +
        '**3. Médiane (demi-vie) $m$**\n\n' +
        '$$\n' +
        'P(T \\le m) = 0{,}5 \\iff 1 - \\mathrm{e}^{-0{,}2 m} = 0{,}5 \\iff \\mathrm{e}^{-0{,}2 m} = 0{,}5 \\iff -0{,}2 m = -\\ln(2) \\iff m = 5\\ln(2) \\approx 3{,}47\\text{ ans.}\n' +
        '$$\n' +
        'La moitié des composants tombent en panne avant $3{,}47$ ans (nettement en dessous de la moyenne de $5$ ans à cause de la dissymétrie vers la droite de la loi exponentielle).',
      agregNote:
        'Retenez cette propriété remarquable : pour toute loi exponentielle, le rapport $\\dfrac{\\text{médiane}}{\\text{moyenne}} = \\ln(2) \\approx 0{,}693$ est universel, indépendant de $\\lambda$ !'
    },
    {
      id: 'ex-comp-4-1',
      level: 'tle-comp',
      chapterId: 'comp-4',
      title: 'Statistiques à deux variables : moindres carrés et ajustement exponentiel',
      difficulty: 2,
      duration: '20 min',
      tags: ['Statistiques bivariées', 'Moindres carrés', 'Ajustement logarithmique'],
      statement:
        'On relève le nombre $y_i$ (en milliers) d’abonnés d’un service numérique au bout de $x_i$ années :\n\n' +
        '| Année $x_i$ | $0$ | $1$ | $2$ | $3$ | $4$ |\n' +
        '| --- | --- | --- | --- | --- | --- |\n' +
        '| Abonnés $y_i$ | $10$ | $15$ | $22{,}5$ | $33{,}8$ | $50{,}6$ |\n\n' +
        '1. Calculer les coordonnées du point moyen $G(\\bar{x}\\,;\\, \\bar{y})$.\n\n' +
        '2. On pose $z_i = \\ln(y_i)$. Vérifier à la calculatrice que le nuage $(x_i\\,;\\, z_i)$ est presque parfaitement aligné et admet pour droite d’ajustement affine $z = 0{,}4055 x + 2{,}3026$.\n\n' +
        '3. En déduire un modèle exponentiel $y = A\\mathrm{e}^{bx}$ (ou $y = A \\cdot q^x$) et estimer le nombre d’abonnés à l’année $x = 6$.',
      hints: [
        'Remarquez le rapport entre termes consécutifs : $\\dfrac{15}{10} = 1{,}5$, $\\dfrac{22{,}5}{15} = 1{,}5$, $\\dfrac{33{,}8}{22{,}5} \\approx 1{,}5$ : la croissance est géométrique de raison $1{,}5$, et $\\ln(1{,}5) \\approx 0{,}4055$ !',
        'Pour revenir à $y$ à partir de $\\ln(y) = ax + b$, composez par l’exponentielle : $y = \\mathrm{e}^{ax + b} = \\mathrm{e}^b \\cdot (\\mathrm{e}^a)^x$.'
      ],
      solution:
        '**1. Point moyen $G$**\n\n' +
        '- $\\bar{x} = \\dfrac{0 + 1 + 2 + 3 + 4}{5} = 2$ ;\n' +
        '- $\\bar{y} = \\dfrac{10 + 15 + 22{,}5 + 33{,}8 + 50{,}6}{5} = \\dfrac{131{,}9}{5} = 26{,}38$.\n' +
        'Donc **$G(2\\,;\\, 26{,}38)$**.\n\n' +
        '**2. Alignement logarithmique**\n\n' +
        'On calcule $z_0 = \\ln(10) \\approx 2{,}3026$, $z_1 = \\ln(15) \\approx 2{,}7081$, $z_2 = \\ln(22{,}5) \\approx 3{,}1135$, $z_3 \\approx 3{,}5205$, $z_4 \\approx 3{,}9240$.\n' +
        'Les accroissements successifs $z_{i+1} - z_i$ valent tous environ $0{,}4055 \\approx \\ln(1{,}5)$, d’où un coefficient de corrélation $r \\approx 0{,}99999$ et la droite de régression $z = 0{,}4055 x + 2{,}3026$.\n\n' +
        '**3. Modèle exponentiel et prévision pour $x = 6$**\n\n' +
        'De $\\ln(y) = 0{,}4055 x + 2{,}3026$, on déduit :\n' +
        '$$\n' +
        'y = \\mathrm{e}^{2{,}3026} \\cdot \\mathrm{e}^{0{,}4055 x} \\approx 10 \\times 1{,}5^x.\n' +
        '$$\n' +
        'Pour $x = 6$ : $y(6) \\approx 10 \\times 1{,}5^6 = 10 \\times 11{,}390625 \\approx 113{,}9$ milliers, soit environ **$113\\,900$ abonnés**.',
      agregNote:
        'Un ajustement linéaire direct sur $y$ aurait largement sous-estimé la croissance en $x = 6$ : passer en échelle semi-logarithmique ($z = \\ln y$) est la méthode standard de la science des données pour modéliser toute croissance à taux constant.'
    }
  );
})();

