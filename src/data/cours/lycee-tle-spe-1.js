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
    {
      id: 'tle-1',
      level: 'tle-spe',
      number: 1,
      title: 'Combinatoire et dénombrement',
      subtitle: 'Principes additif et multiplicatif, k-uplets, permutations, arrangements, combinaisons, relation de Pascal et parties d’un ensemble',
      duration: '3h30 d’étude',
      prerequisites: [
        'Vocabulaire ensembliste élémentaire (appartenance, inclusion, réunion, intersection, complémentaire)',
        'Arbres de dénombrement et probabilités en situation d’équiprobabilité (Première)',
        'Manipulation élémentaire des puissances et fractions algébriques'
      ],
      objectives: [
        'Mobiliser les principes additif et multiplicatif pour modéliser un problème de comptage sans doublon ni oubli',
        'Distinguer avec certitude k-uplets, arrangements, permutations et combinaisons selon l’ordre et la répétition',
        'Maîtriser les démonstrations exigibles : cardinal de l’ensemble des parties, formule des combinaisons, symétrie et relation de Pascal',
        'Construire et exploiter le triangle de Pascal ainsi que les identités binomiales fondamentales'
      ],
      agregIntro: 'La combinatoire est l’école de la clarté conceptuelle : ici, une erreur d’un facteur 2 ou un oubli de cas trahit presque toujours une modélisation floue avant même le moindre calcul. Au Baccalauréat, le dénombrement irrigue directement les exercices de probabilités (loi binomiale, tirages simultanés ou successifs) ; en CPGE (MPSI/MP2I), il fonde l’algèbre du binôme de Newton, les séries formelles et la complexité algorithmique. Exigez-vous de toujours nommer l’objet mathématique que vous comptez avant d’écrire un seul chiffre.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Principes fondamentaux du dénombrement',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Ensemble fini, cardinal et produit cartésien',
              content: 'Un ensemble $E$ est dit **fini** s’il est vide ou s’il possède un nombre fini $n \\in \\mathbb{N}^*$ d’éléments. Ce nombre entier naturel, appelé **cardinal** de $E$, est noté $\\mathrm{Card}(E)$, $|E|$ ou $\\#E$. Par convention, $\\mathrm{Card}(\\emptyset) = 0$.\n\nÉtant donnés deux ensembles finis $E$ et $F$, leur **produit cartésien**, noté $E \\times F$, est l’ensemble des **couples** ordonnés $(x, y)$ tels que $x \\in E$ et $y \\in F$ :\n\n$$\nE \\times F = \\{(x, y) \\mid x \\in E \\text{ et } y \\in F\\}.\n$$\n\nPlus généralement, pour $k \\in \\mathbb{N}^*$ ensembles finis $E_1, \\dots, E_k$, le produit cartésien $E_1 \\times E_2 \\times \\dots \\times E_k$ est l’ensemble des **$k$-uplets** $(x_1, x_2, \\dots, x_k)$ avec $x_i \\in E_i$ pour tout $i \\in \\{1, \\dots, k\\}$.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Principe additif et principe multiplicatif',
              badge: 'Fondamental',
              content: '1. **Principe additif** : si $E_1, E_2, \\dots, E_p$ sont des ensembles finis **deux à deux disjoints** (c’est-à-dire $E_i \\cap E_j = \\emptyset$ pour tous $i \\neq j$), alors :\n\n$$\n\\mathrm{Card}(E_1 \\cup E_2 \\cup \\dots \\cup E_p) = \\sum_{i=1}^{p} \\mathrm{Card}(E_i).\n$$\n\n2. **Principe multiplicatif** : pour tous ensembles finis $E_1, E_2, \\dots, E_k$ (non nécessairement disjoints), on a :\n\n$$\n\\mathrm{Card}(E_1 \\times E_2 \\times \\dots \\times E_k) = \\prod_{i=1}^{k} \\mathrm{Card}(E_i) = \\mathrm{Card}(E_1) \\times \\dots \\times \\mathrm{Card}(E_k).\n$$'
            },
            {
              type: 'property',
              title: 'Propriété — Formule du crible (2 ensembles) et passage au complémentaire',
              content: 'Soient $A$ et $B$ deux parties d’un ensemble fini $E$.\n\n- **Réunion quelconque** : $\\mathrm{Card}(A \\cup B) = \\mathrm{Card}(A) + \\mathrm{Card}(B) - \\mathrm{Card}(A \\cap B)$.\n- **Complémentaire** : en notant $\\overline{A} = E \\setminus A$, comme $A$ et $\\overline{A}$ forment une partition de $E$, le principe additif donne :\n\n$$\n\\mathrm{Card}(A) = \\mathrm{Card}(E) - \\mathrm{Card}(\\overline{A}).\n$$\n\nCe réflexe est incontournable dès qu’un énoncé comporte la formulation « **au moins un** » : il est presque toujours plus rapide et plus sûr de retrancher du total les configurations n’en contenant **aucun**.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Codes d’accès et stratégie du complémentaire',
              statement: 'Un badge d’accès est constitué de $2$ lettres majuscules choisies parmi les $26$ lettres de l’alphabet, suivies de $3$ chiffres choisis dans $\\{0, 1, \\dots, 9\\}$.\n1. Combien de codes distincts peut-on former ?\n2. Combien de codes contiennent **au moins une fois** le chiffre $0$ ?',
              solution: '1. Un code s’identifie à un $5$-uplet appartenant à $L \\times L \\times C \\times C \\times C$, où $\\mathrm{Card}(L) = 26$ et $\\mathrm{Card}(C) = 10$. Par le principe multiplicatif, le nombre total de codes est :\n\n$$\nN = 26 \\times 26 \\times 10 \\times 10 \\times 10 = 26^2 \\times 10^3 = 676\\,000.\n$$\n\n2. Notons $E$ l’ensemble des $676\\,000$ codes et $A$ le sous-ensemble des codes contenant au moins un $0$. L’ensemble complémentaire $\\overline{A}$ est constitué des codes ne contenant **aucun** $0$ : chaque chiffre est alors choisi dans $\\{1, \\dots, 9\\}$ ($9$ choix). Par le principe multiplicatif :\n\n$$\n\\mathrm{Card}(\\overline{A}) = 26^2 \\times 9^3 = 676 \\times 729 = 492\\,804.\n$$\n\nAinsi, par passage au complémentaire :\n\n$$\n\\mathrm{Card}(A) = 676\\,000 - 492\\,804 = 183\\,196.\n$$'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Listes ordonnées : k-uplets, arrangements, permutations et parties d’un ensemble',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Factorielle d’un entier naturel',
              content: 'Pour tout entier naturel $n \\ge 1$, on appelle **factorielle de $n$**, notée $n!$, le produit des entiers naturels de $1$ à $n$ :\n\n$$\nn! = 1 \\times 2 \\times \\dots \\times n = \\prod_{j=1}^{n} j.\n$$\n\nPar convention, on pose $0! = 1$. On dispose immédiatement de la relation de récurrence : pour tout $n \\in \\mathbb{N}$, $(n+1)! = (n+1) \\times n!$.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Dénombrement des listes ordonnées (avec ou sans répétition)',
              badge: 'Exigible',
              content: 'Soit $E$ un ensemble fini de cardinal $n \\in \\mathbb{N}^*$ et soit $k \\in \\mathbb{N}^*$.\n\n1. **$k$-uplets d’éléments de $E$** (ordre pris en compte, répétitions autorisées) : il s’agit des éléments de $E^k$. Leur nombre est :\n\n$$\n\\mathrm{Card}(E^k) = n^k.\n$$\n\n2. **Arrangements** ($k$-uplets d’éléments **deux à deux distincts** de $E$, avec $1 \\le k \\le n$) : il y a $n$ choix pour la première composante, puis $n-1$ pour la deuxième, $\\dots$, jusqu’à $n - k + 1$ pour la $k$-ième. Leur nombre, parfois noté $A_n^k$, vaut :\n\n$$\nA_n^k = n(n-1)(n-2)\\cdots(n-k+1) = \\frac{n!}{(n-k)!}.\n$$\n\n3. **Permutations de $E$** (cas particulier $k = n$ d’un arrangement : ordre total de tous les éléments de $E$) : leur nombre est :\n\n$$\nA_n^n = \\frac{n!}{0!} = n!.\n$$'
            },
            {
              type: 'theorem',
              title: 'Théorème — Nombre de parties d’un ensemble fini',
              badge: 'Exigible',
              content: 'Soit $E$ un ensemble fini de cardinal $n \\in \\mathbb{N}$. L’ensemble des parties (sous-ensembles) de $E$, noté $\\mathcal{P}(E)$, a pour cardinal :\n\n$$\n\\mathrm{Card}(\\mathcal{P}(E)) = 2^n.\n$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Nombre de parties d’un ensemble à n éléments',
              exigible: true,
              content: 'Si $n = 0$, alors $E = \\emptyset$, et la seule partie de $\\emptyset$ est $\\emptyset$ lui-même, donc $\\mathrm{Card}(\\mathcal{P}(\\emptyset)) = 1 = 2^0$.\n\nSupposons désormais $n \\ge 1$ et notons $E = \\{e_1, e_2, \\dots, e_n\\}$. Construire une partie $A \\subset E$ revient à décider, pour chaque élément $e_i$ ($1 \\le i \\le n$), s’il appartient à $A$ ou non. On associe ainsi à toute partie $A$ un unique $n$-uplet $(x_1, x_2, \\dots, x_n) \\in \\{0, 1\\}^n$ défini par :\n\n$$\n\\forall i \\in \\{1, \\dots, n\\}, \\quad x_i = \\begin{cases} 1 & \\text{si } e_i \\in A, \\\\ 0 & \\text{si } e_i \\notin A. \\end{cases}\n$$\n\nRéciproquement, tout $n$-uplet $(x_1, \\dots, x_n) \\in \\{0, 1\\}^n$ détermine une unique partie $A = \\{e_i \\in E \\mid x_i = 1\\}$. Cette correspondance bijective entre $\\mathcal{P}(E)$ et $\\{0, 1\\}^n$ assure que les deux ensembles ont le même cardinal. Or, d’après le principe multiplicatif :\n\n$$\n\\mathrm{Card}(\\mathcal{P}(E)) = \\mathrm{Card}(\\{0, 1\\}^n) = 2^n.\n$$'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Tirages successifs, podium et anagrammes',
              statement: '1. Une course réunit $12$ athlètes. Combien de podiums (or, argent, bronze) sont possibles ?\n2. Combien de mots distincts (ayant un sens ou non) peut-on former en permutant toutes les lettres du mot **MATHS** ? Et du mot **ANAGRAMME** ?',
              solution: '1. Un podium est un $3$-uplet d’éléments deux à deux distincts choisis parmi $12$ athlètes (l’ordre compte et un même athlète ne peut occuper deux marches). Il s’agit d’un arrangement de $3$ éléments parmi $12$ :\n\n$$\nA_{12}^3 = 12 \\times 11 \\times 10 = 1\\,320 \\text{ podiums}.\n$$\n\n2. Le mot **MATHS** comporte $5$ lettres toutes distinctes : le nombre d’anagrammes est le nombre de permutations de $5$ éléments, soit $5! = 120$.\n\nPour **ANAGRAMME**, il y a $9$ lettres au total, dont $3$ lettres A et $2$ lettres M indiscernables. Si l’on distinguait artificiellement les A ($A_1, A_2, A_3$) et les M ($M_1, M_2$), on obtiendrait $9!$ permutations. Mais chaque mot réel a été compté $3! \\times 2!$ fois (selon l’ordre interne des A et des M). Le nombre d’anagrammes distincts vaut donc :\n\n$$\n\\frac{9!}{3! \\times 2!} = \\frac{362\\,880}{6 \\times 2} = 30\\,240.\n$$'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Doublons cachés',
              content: 'Lorsque vous comptez par étapes successives avec le principe multiplicatif, vérifiez impérativement qu’**une même configuration n’est pas obtenue par deux suites de choix différentes**. Par exemple, pour choisir un comité non hiérarchisé de $2$ élèves parmi $10$, écrire $10 \\times 9 = 90$ compte chaque paire $\\{a, b\\}$ deux fois : $(a, b)$ et $(b, a)$. Il faut diviser par $2!$ pour éliminer l’ordre artificiellement introduit, ce qui conduit directement aux **combinaisons**.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Combinaisons, symétrie et triangle de Pascal',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Combinaison et coefficient binomial',
              content: 'Soient $n \\in \\mathbb{N}$ et $k \\in \\{0, 1, \\dots, n\\}$. Une **combinaison** de $k$ éléments d’un ensemble fini $E$ à $n$ éléments est une **partie** (sous-ensemble non ordonné) de $E$ de cardinal $k$.\n\nLe nombre de combinaisons de $k$ éléments parmi $n$ est noté $\\binom{n}{k}$ (lire « $k$ parmi $n$ ») et s’appelle le **coefficient binomial**. Par convention, si $k > n$ ou $k < 0$, on pose $\\binom{n}{k} = 0$.\n\nValeurs immédiates pour tout $n \\in \\mathbb{N}$ :\n\n$$\n\\binom{n}{0} = 1, \\qquad \\binom{n}{n} = 1, \\qquad \\binom{n}{1} = n \\; (n \\ge 1), \\qquad \\binom{n}{2} = \\frac{n(n-1)}{2} \\; (n \\ge 2).\n$$'
            },
            {
              type: 'theorem',
              title: 'Théorème — Formule factorielle des combinaisons',
              badge: 'Exigible',
              content: 'Pour tout entier naturel $n$ et tout entier $k$ tel que $0 \\le k \\le n$ :\n\n$$\n\\binom{n}{k} = \\frac{n(n-1)\\cdots(n-k+1)}{k!} = \\frac{n!}{k!(n-k)!}.\n$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Double comptage des k-uplets d’éléments distincts',
              exigible: true,
              content: 'Soit $E$ un ensemble de cardinal $n$. Pour $k = 0$, la formule donne $\\frac{n!}{0!\\,n!} = 1 = \\binom{n}{0}$ (seule la partie vide convient). Supposons $1 \\le k \\le n$.\n\nComptons de deux manières le nombre de $k$-uplets d’éléments deux à deux distincts de $E$ :\n\n- **Méthode 1** : d’après le théorème sur les arrangements, ce nombre vaut $\\frac{n!}{(n-k)!}$.\n- **Méthode 2** : pour construire un tel $k$-uplet, on peut d’abord choisir l’ensemble (non ordonné) des $k$ éléments qui le composent — il y a $\\binom{n}{k}$ choix — puis ordonner ces $k$ éléments entre eux — il y a $k!$ permutations possibles. Par le principe multiplicatif, ce nombre vaut $\\binom{n}{k} \\times k!$.\n\nEn égalisant les deux résultats, on obtient $\\binom{n}{k} \\times k! = \\frac{n!}{(n-k)!}$, d’où :\n\n$$\n\\binom{n}{k} = \\frac{n!}{k!(n-k)!}.\n$$'
            },
            {
              type: 'theorem',
              title: 'Théorème — Symétrie, relation de Pascal et somme des coefficients binomiaux',
              badge: 'Exigible',
              content: 'Pour tout entier naturel $n$ :\n\n1. **Symétrie** : pour tout $k \\in \\{0, \\dots, n\\}$,\n\n$$\n\\binom{n}{k} = \\binom{n}{n-k}.\n$$\n\n2. **Relation de Pascal** : pour tout $k \\in \\{0, \\dots, n-1\\}$ (ou pour tous $n \\ge 1$ et $0 \\le k \\le n-1$),\n\n$$\n\\binom{n}{k} + \\binom{n}{k+1} = \\binom{n+1}{k+1}.\n$$\n\n3. **Somme d’une ligne du triangle de Pascal** :\n\n$$\n\\sum_{k=0}^{n} \\binom{n}{k} = 2^n.\n$$'
            },
            {
              type: 'proof',
              title: 'Démonstrations — Symétrie, relation de Pascal (combinatoire ET algébrique) et somme',
              exigible: true,
              content: '**1. Symétrie** : *preuve combinatoire* — dans un ensemble $E$ à $n$ éléments, associer à toute partie $A$ de cardinal $k$ son complémentaire $\\overline{A} = E \\setminus A$ (de cardinal $n-k$) réalise une bijection entre les parties à $k$ éléments et les parties à $n-k$ éléments, donc $\\binom{n}{k} = \\binom{n}{n-k}$. *Preuve algébrique* : $\\frac{n!}{(n-k)!(n-(n-k))!} = \\frac{n!}{(n-k)!k!} = \\binom{n}{k}$.\n\n**2. Relation de Pascal — Preuve combinatoire** : soit $E$ un ensemble à $n+1$ éléments et fixons un élément particulier $x_0 \\in E$. Les parties de $E$ à $k+1$ éléments se partitionnent en deux ensembles disjoints :\n- les parties **contenant** $x_0$ : il reste à choisir $k$ autres éléments dans $E \\setminus \\{x_0\\}$ (de cardinal $n$), ce qui donne $\\binom{n}{k}$ parties ;\n- les parties **ne contenant pas** $x_0$ : il faut choisir tous les $k+1$ éléments dans $E \\setminus \\{x_0\\}$, ce qui donne $\\binom{n}{k+1}$ parties.\n\nPar le principe additif, $\\binom{n+1}{k+1} = \\binom{n}{k} + \\binom{n}{k+1}$.\n\n**2 bis. Relation de Pascal — Preuve algébrique** : pour $0 \\le k \\le n-1$, on réduit au même dénominateur $(k+1)!(n-k)!$ en utilisant $(k+1)! = (k+1)k!$ et $(n-k)! = (n-k)(n-k-1)!$ :\n\n$$\n\\begin{aligned}\n\\binom{n}{k} + \\binom{n}{k+1} &= \\frac{n!}{k!(n-k)!} + \\frac{n!}{(k+1)!(n-k-1)!} \\\\\n&= \\frac{n!(k+1)}{(k+1)!(n-k)!} + \\frac{n!(n-k)}{(k+1)!(n-k)!} \\\\\n&= \\frac{n!\\big((k+1) + (n-k)\\big)}{(k+1)!(n-k)!} = \\frac{n!(n+1)}{(k+1)!(n-k)!} = \\frac{(n+1)!}{(k+1)!(n-k)!} = \\binom{n+1}{k+1}.\n\\end{aligned}\n$$\n\n**3. Somme de la ligne $n$** : l’ensemble $\\mathcal{P}(E)$ des parties d’un ensemble $E$ à $n$ éléments est la réunion disjointe, pour $k$ variant de $0$ à $n$, des ensembles $\\mathcal{P}_k(E)$ des parties de cardinal $k$. Par le principe additif :\n\n$$\n2^n = \\mathrm{Card}(\\mathcal{P}(E)) = \\sum_{k=0}^{n} \\mathrm{Card}(\\mathcal{P}_k(E)) = \\sum_{k=0}^{n} \\binom{n}{k}.\n$$'
            },
            {
              type: 'svg',
              title: 'Figure — Triangle de Pascal et lecture de la relation de Pascal',
              caption: 'Chaque coefficient est la somme des deux coefficients situés au-dessus de lui : par exemple C(4,1) + C(4,2) = 4 + 6 = 10 = C(5,2).',
              svg: '<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg"><rect width="420" height="220" fill="#F8FAFC" rx="8"/><text x="16" y="24" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#475569">n \\ k</text><text x="80" y="24" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#475569" text-anchor="middle">0</text><text x="130" y="24" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#475569" text-anchor="middle">1</text><text x="180" y="24" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#475569" text-anchor="middle">2</text><text x="230" y="24" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#475569" text-anchor="middle">3</text><text x="280" y="24" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#475569" text-anchor="middle">4</text><text x="330" y="24" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#475569" text-anchor="middle">5</text><text x="385" y="24" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#0F766E" text-anchor="middle">Somme</text><line x1="12" y1="32" x2="408" y2="32" stroke="#CBD5E1" stroke-width="1"/><text x="24" y="54" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#1E3A8A">0</text><text x="80" y="54" font-family="system-ui, sans-serif" font-size="13" fill="#0F172A" text-anchor="middle">1</text><text x="385" y="54" font-family="system-ui, sans-serif" font-size="12" fill="#0F766E" text-anchor="middle">1 = 2⁰</text><text x="24" y="82" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#1E3A8A">1</text><text x="80" y="82" font-family="system-ui, sans-serif" font-size="13" fill="#0F172A" text-anchor="middle">1</text><text x="130" y="82" font-family="system-ui, sans-serif" font-size="13" fill="#0F172A" text-anchor="middle">1</text><text x="385" y="82" font-family="system-ui, sans-serif" font-size="12" fill="#0F766E" text-anchor="middle">2 = 2¹</text><text x="24" y="110" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#1E3A8A">2</text><text x="80" y="110" font-family="system-ui, sans-serif" font-size="13" fill="#0F172A" text-anchor="middle">1</text><text x="130" y="110" font-family="system-ui, sans-serif" font-size="13" fill="#0F172A" text-anchor="middle">2</text><text x="180" y="110" font-family="system-ui, sans-serif" font-size="13" fill="#0F172A" text-anchor="middle">1</text><text x="385" y="110" font-family="system-ui, sans-serif" font-size="12" fill="#0F766E" text-anchor="middle">4 = 2²</text><text x="24" y="138" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#1E3A8A">3</text><text x="80" y="138" font-family="system-ui, sans-serif" font-size="13" fill="#0F172A" text-anchor="middle">1</text><text x="130" y="138" font-family="system-ui, sans-serif" font-size="13" fill="#0F172A" text-anchor="middle">3</text><text x="180" y="138" font-family="system-ui, sans-serif" font-size="13" fill="#0F172A" text-anchor="middle">3</text><text x="230" y="138" font-family="system-ui, sans-serif" font-size="13" fill="#0F172A" text-anchor="middle">1</text><text x="385" y="138" font-family="system-ui, sans-serif" font-size="12" fill="#0F766E" text-anchor="middle">8 = 2³</text><rect x="114" y="149" width="32" height="22" rx="4" fill="#DBEAFE" stroke="#2563EB"/><rect x="164" y="149" width="32" height="22" rx="4" fill="#DBEAFE" stroke="#2563EB"/><rect x="164" y="181" width="32" height="22" rx="4" fill="#FEF3C7" stroke="#B45309" stroke-width="1.5"/><path d="M135 171 L168 182" stroke="#B45309" stroke-width="1.5" fill="none"/><path d="M180 171 L180 181" stroke="#B45309" stroke-width="1.5" fill="none"/><text x="24" y="165" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#1E3A8A">4</text><text x="80" y="165" font-family="system-ui, sans-serif" font-size="13" fill="#0F172A" text-anchor="middle">1</text><text x="130" y="165" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#1D4ED8" text-anchor="middle">4</text><text x="180" y="165" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#1D4ED8" text-anchor="middle">6</text><text x="230" y="165" font-family="system-ui, sans-serif" font-size="13" fill="#0F172A" text-anchor="middle">4</text><text x="280" y="165" font-family="system-ui, sans-serif" font-size="13" fill="#0F172A" text-anchor="middle">1</text><text x="385" y="165" font-family="system-ui, sans-serif" font-size="12" fill="#0F766E" text-anchor="middle">16 = 2⁴</text><text x="24" y="197" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#1E3A8A">5</text><text x="80" y="197" font-family="system-ui, sans-serif" font-size="13" fill="#0F172A" text-anchor="middle">1</text><text x="130" y="197" font-family="system-ui, sans-serif" font-size="13" fill="#0F172A" text-anchor="middle">5</text><text x="180" y="197" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#B45309" text-anchor="middle">10</text><text x="230" y="197" font-family="system-ui, sans-serif" font-size="13" fill="#0F172A" text-anchor="middle">10</text><text x="280" y="197" font-family="system-ui, sans-serif" font-size="13" fill="#0F172A" text-anchor="middle">5</text><text x="330" y="197" font-family="system-ui, sans-serif" font-size="13" fill="#0F172A" text-anchor="middle">1</text><text x="385" y="197" font-family="system-ui, sans-serif" font-size="12" fill="#0F766E" text-anchor="middle">32 = 2⁵</text></svg>'
            },
            {
              type: 'method',
              title: 'Méthode — Choisir infailliblement le bon modèle de dénombrement',
              steps: [
                'Identifier l’ensemble de référence $E$ (de cardinal $n$) et le nombre $k$ d’éléments choisis.',
                'Se poser deux questions binaires : (1) **L’ordre intervient-il ?** (un couple $(a, b)$ diffère-t-il de $(b, a)$ ?) et (2) **Les répétitions sont-elles autorisées ?** (tirage avec ou sans remise).',
                'Sélectionner la formule correspondante dans le tableau ci-dessous et combiner plusieurs choix indépendants par le principe multiplicatif, ou plusieurs cas disjoints par le principe additif.'
              ],
              content: '$$\n\\begin{array}{|l|c|c|}\n\\hline\n\\textbf{Modèle} & \\textbf{Avec répétition} & \\textbf{Sans répétition} \\\\\n\\hline\n\\textbf{Ordre pris en compte} & k\\text{-uplet : } n^k & \\text{Arrangement : } \\dfrac{n!}{(n-k)!} \\text{ (si } k=n : n!\\text{)} \\\\\n\\hline\n\\textbf{Ordre indifférent} & \\text{(hors programme Tle)} & \\text{Combinaison : } \\dbinom{n}{k} = \\dfrac{n!}{k!(n-k)!} \\\\\n\\hline\n\\end{array}\n$$'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Tirage simultané dans une urne et chemin sur une grille',
              statement: '1. Une urne contient $7$ boules blanches et $5$ boules noires. On tire **simultanément** $4$ boules. Combien de tirages comportent exactement $2$ boules blanches et $2$ boules noires ?\n2. Sur un quadrillage, un robot part de $(0, 0)$ et rejoint $(6, 4)$ en ne faisant que des pas vers la droite ($D$) ou vers le haut ($H$). Combien de chemins distincts existent ?',
              solution: '1. Un tirage simultané est une partie non ordonnée de $4$ boules sans répétition. Pour obtenir $2$ blanches et $2$ noires, on choisit une partie de $2$ boules parmi les $7$ blanches ($\\binom{7}{2}$ choix) **et** une partie de $2$ boules parmi les $5$ noires ($\\binom{5}{2}$ choix). Par le principe multiplicatif :\n\n$$\n\\binom{7}{2} \\times \\binom{5}{2} = \\frac{7 \\times 6}{2} \\times \\frac{5 \\times 4}{2} = 21 \\times 10 = 210 \\text{ tirages}.\n$$\n\n2. Tout chemin de $(0, 0)$ à $(6, 4)$ est entièrement codé par un mot de $6 + 4 = 10$ lettres composé de $6$ lettres $D$ et $4$ lettres $H$. Il suffit de choisir les $4$ emplacements des lettres $H$ parmi les $10$ positions possibles (les autres positions recevant $D$). Le nombre de chemins est donc :\n\n$$\n\\binom{10}{4} = \\frac{10 \\times 9 \\times 8 \\times 7}{4 \\times 3 \\times 2 \\times 1} = 210.\n$$'
            },
            {
              type: 'code',
              lang: 'python',
              title: 'Construction du triangle de Pascal et calcul de C(n, k) en Python',
              code: 'def triangle_pascal(n):\n    """Retourne les lignes 0 à n du triangle de Pascal."""\n    T = [[1]]\n    for i in range(1, n + 1):\n        ligne = [1]\n        for k in range(1, i):\n            ligne.append(T[i - 1][k - 1] + T[i - 1][k])\n        ligne.append(1)\n        T.append(ligne)\n    return T\n\ndef binom(n, k):\n    """Calcule C(n, k) sans factorielle géante, en exploitant la symétrie."""\n    if k < 0 or k > n:\n        return 0\n    k = min(k, n - k)\n    res = 1\n    for i in range(1, k + 1):\n        res = res * (n - k + i) // i\n    return res\n\nfor idx, ligne in enumerate(triangle_pascal(6)):\n    print(f"n={idx} :", ligne)\nprint("C(10, 4) =", binom(10, 4))',
              explanation: 'La fonction `triangle_pascal` traduit fidèlement la relation de Pascal en complexité $O(n^2)$ par simples additions entières. La fonction `binom` utilise la symétrie $\\binom{n}{k} = \\binom{n}{n-k}$ et calcule $\\prod_{i=1}^k \\frac{n-k+i}{i}$ par divisions exactes successives, évitant de former $n!$ qui croît trop vite.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa) — Formule du binôme de Newton et identités classiques',
              content: 'En CPGE, les coefficients binomiaux gouvernent immédiatement la **formule du binôme de Newton** : pour tous réels (ou complexes) $a, b$ et tout $n \\in \\mathbb{N}$,\n\n$$\n(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^k b^{n-k}.\n$$\n\nEn posant $a = b = 1$, on retrouve $\\sum_{k=0}^{n} \\binom{n}{k} = 2^n$ ; en posant $a = -1$ et $b = 1$ (pour $n \\ge 1$), on obtient la somme alternée $\\sum_{k=0}^{n} (-1)^k \\binom{n}{k} = 0$, ce qui prouve qu’un ensemble non vide possède **autant de parties de cardinal pair que de cardinal impair** ($2^{n-1}$ chacune).\n\nRetenez également deux identités redoutables en exercice :\n- **Formule du capitaine (ou d’absorption)** : $k \\binom{n}{k} = n \\binom{n-1}{k-1}$ (pour $1 \\le k \\le n$), idéale pour calculer l’espérance de la loi binomiale.\n- **Identité de Vandermonde** : $\\sum_{k=0}^{r} \\binom{m}{k}\\binom{n}{r-k} = \\binom{m+n}{r}$, démontrée instantanément en comptant les tirages de $r$ boules dans une urne de $m$ blanches et $n$ noires.'
            }
          ]
        }
      ],
      summary: [
        'Principe additif pour des cas deux à deux disjoints ; principe multiplicatif pour une suite de choix successifs ; passage au complémentaire pour les questions « au moins un ».',
        'Ordre + répétition : $n^k$. Ordre sans répétition : $A_n^k = \\frac{n!}{(n-k)!}$ (et $n!$ permutations si $k=n$). Sans ordre ni répétition : $\\binom{n}{k} = \\frac{n!}{k!(n-k)!}$.',
        'Cardinal des parties d’un ensemble à $n$ éléments : $\\mathrm{Card}(\\mathcal{P}(E)) = 2^n = \\sum_{k=0}^n \\binom{n}{k}$.',
        'Propriétés exigibles des coefficients binomiaux : symétrie $\\binom{n}{k} = \\binom{n}{n-k}$ et relation de Pascal $\\binom{n}{k} + \\binom{n}{k+1} = \\binom{n+1}{k+1}$ (à savoir démontrer combinatoirement ET algébriquement).'
      ]
    },
    {
      id: 'tle-2',
      level: 'tle-spe',
      number: 2,
      title: 'Suites numériques : récurrence, limites et convergence',
      subtitle: 'Raisonnement par récurrence, inégalité de Bernoulli, limites, théorèmes de comparaison et des gendarmes, convergence monotone et point fixe',
      duration: '4h30 d’étude',
      prerequisites: [
        'Suites arithmétiques et géométriques, sens de variation d’une suite (Première)',
        'Manipulations d’inégalités et étude du signe d’une expression',
        'Notions de base sur les fonctions et les boucles while en Python'
      ],
      objectives: [
        'Rédiger un raisonnement par récurrence irréprochable (initialisation, hérédité rigoureusement quantifiée, conclusion)',
        'Connaître les définitions rigoureuses des limites finies et infinies et démontrer les résultats exigibles (Bernoulli, limite de q^n, comparaison)',
        'Déterminer des limites par opérations, factorisation, théorème de comparaison ou théorème des gendarmes',
        'Appliquer le théorème de convergence monotone et le théorème du point fixe aux suites récurrentes et arithmético-géométriques'
      ],
      agregIntro: 'Ce chapitre est la colonne vertébrale de l’analyse de Terminale et constitue presque chaque année un exercice entier du Baccalauréat (souvent 5 points sur 20). Le jury évalue moins vos calculs que la **discipline logique** de votre rédaction : quantifier la variable dans l’hérédité d’une récurrence, distinguer majoration et convergence, vérifier la continuité avant d’invoquer le point fixe. Maîtriser ces automatismes dès le premier trimestre vous donne une avance décisive pour le Bac comme pour les concours scientifiques.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Le raisonnement par récurrence et l’inégalité de Bernoulli',
          blocks: [
            {
              type: 'theorem',
              title: 'Axiome — Principe de récurrence',
              badge: 'Fondamental',
              content: 'Soit $\\mathcal{P}(n)$ une proposition dépendant d’un entier naturel $n$ et soit $n_0 \\in \\mathbb{N}$. Si les deux conditions suivantes sont vérifiées :\n\n1. **Initialisation** : la proposition $\\mathcal{P}(n_0)$ est vraie ;\n2. **Hérédité** : pour tout entier naturel $n \\ge n_0$, l’implication $\\mathcal{P}(n) \\implies \\mathcal{P}(n+1)$ est vraie ;\n\nalors la proposition $\\mathcal{P}(n)$ est vraie pour **tout** entier naturel $n \\ge n_0$.'
            },
            {
              type: 'method',
              title: 'Méthode — Rédaction modèle 20/20 d’une récurrence',
              steps: [
                '**Énoncer clairement la propriété** $\\mathcal{P}(n)$ à démontrer (sans y inclure « pour tout $n$ » !).',
                '**Initialisation** : vérifier explicitement $\\mathcal{P}(n_0)$ en calculant séparément les deux membres si c’est une égalité ou une inégalité.',
                '**Hérédité** : écrire mot pour mot : « *Soit $n \\ge n_0$ un entier fixé. Supposons que $\\mathcal{P}(n)$ soit vraie (hypothèse de récurrence) et montrons que $\\mathcal{P}(n+1)$ est vraie.* »',
                '**Conclusion** : « *La propriété $\\mathcal{P}(n)$ est initialisée au rang $n_0$ et héréditaire à partir du rang $n_0$ ; d’après le principe de récurrence, elle est vraie pour tout entier naturel $n \\ge n_0$.* »'
              ],
              content: 'Pensez à l’image d’une file infinie de dominos : l’initialisation fait tomber le premier domino ($n_0$), l’hérédité garantit que si un domino quelconque tombe, le suivant tombe aussi.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Inégalité de Bernoulli',
              badge: 'Exigible',
              content: 'Pour tout nombre réel $a > 0$ (et plus généralement pour tout $a \\ge -1$) et tout entier naturel $n \\in \\mathbb{N}$ :\n\n$$\n(1 + a)^n \\ge 1 + na.\n$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Inégalité de Bernoulli par récurrence',
              exigible: true,
              content: 'Soit $a > 0$ un réel fixé. Pour tout $n \\in \\mathbb{N}$, notons $\\mathcal{P}(n)$ la proposition : « $(1+a)^n \\ge 1 + na$ ».\n\n- **Initialisation ($n = 0$)** : d’une part $(1+a)^0 = 1$, d’autre part $1 + 0 \\times a = 1$. Comme $1 \\ge 1$, $\\mathcal{P}(0)$ est vraie.\n- **Hérédité** : soit $n \\in \\mathbb{N}$ un entier fixé. Supposons $\\mathcal{P}(n)$ vraie, c’est-à-dire $(1+a)^n \\ge 1 + na$.\n  Comme $a > 0$, on a $1 + a > 0$ ; on peut donc multiplier les deux membres de l’inégalité par $1 + a$ sans changer le sens :\n\n$$\n\\begin{aligned}\n(1+a)^{n+1} &= (1+a)^n (1+a) \\\\\n&\\ge (1 + na)(1 + a) \\\\\n&= 1 + a + na + na^2 \\\\\n&= 1 + (n+1)a + na^2.\n\\end{aligned}\n$$\n\n  Or $n \\ge 0$ et $a^2 \\ge 0$, donc $na^2 \\ge 0$, ce qui entraîne :\n\n$$\n(1+a)^{n+1} \\ge 1 + (n+1)a.\n$$\n\n  Ainsi $\\mathcal{P}(n+1)$ est vraie.\n- **Conclusion** : initialisée au rang $0$ et héréditaire, la proposition $\\mathcal{P}(n)$ est vraie pour tout $n \\in \\mathbb{N}$ par principe de récurrence.\n\n*(Remarque : la preuve reste rigoureusement identique pour tout $a \\ge -1$, puisque la seule condition utilisée sur $1+a$ est $1+a \\ge 0$.)*'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Les deux fautes éliminatoires',
              content: '1. **Faute logique majeure dans l’hérédité** : ne JAMAIS écrire « *Supposons que pour tout $n$, $\\mathcal{P}(n)$ soit vraie* ». Vous supposeriez précisément la conclusion que vous cherchez à démontrer ! On fixe **un** entier $n \\ge n_0$ tel que $\\mathcal{P}(n)$ soit vraie.\n2. **Oublier l’initialisation** : une propriété peut être parfaitement héréditaire tout en étant toujours fausse ! Exemple célèbre : $\\mathcal{P}(n)$ : « $2^n > 2^n + 1$ » est héréditaire (en multipliant par $2$, on obtient $2^{n+1} > 2^{n+1} + 2 > 2^{n+1} + 1$), mais elle n’est initialisée à aucun rang !'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Limites de suites, opérations et suite géométrique',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Limite finie et limite infinie d’une suite',
              content: 'Soit $(u_n)$ une suite numérique réelle.\n\n- **Limite finie (convergence)** : on dit que $(u_n)$ **converge** vers un réel $\\ell$, et l’on note $\\lim_{n \\to +\\infty} u_n = \\ell$, si **tout intervalle ouvert contenant $\\ell$ contient tous les termes de la suite à partir d’un certain rang**. Formellement :\n\n$$\n\\forall \\varepsilon > 0, \\quad \\exists N \\in \\mathbb{N}, \\quad \\forall n \\ge N, \\quad |u_n - \\ell| < \\varepsilon.\n$$\n\n- **Limite égale à $+\\infty$** : on note $\\lim_{n \\to +\\infty} u_n = +\\infty$ si pour tout réel $A$, l’intervalle $]A; +\\infty[$ contient tous les termes $u_n$ à partir d’un certain rang :\n\n$$\n\\forall A \\in \\mathbb{R}, \\quad \\exists N \\in \\mathbb{N}, \\quad \\forall n \\ge N, \\quad u_n > A.\n$$\n\n- **Limite égale à $-\\infty$** : $\\lim_{n \\to +\\infty} u_n = -\\infty \\iff \\lim_{n \\to +\\infty} (-u_n) = +\\infty$.\n- **Divergence** : une suite qui ne converge pas vers un réel fini est dite **divergente** (elle tend vers $+\\infty$, vers $-\\infty$, ou n’admet aucune limite, comme $u_n = (-1)^n$). Si une limite existe, elle est **unique**.'
            },
            {
              type: 'property',
              title: 'Propriété — Limites usuelles et formes indéterminées',
              content: '- **Suites de référence** : pour tout $k \\in \\mathbb{N}^*$, $\\lim_{n \\to +\\infty} n^k = +\\infty$, $\\lim_{n \\to +\\infty} \\sqrt{n} = +\\infty$, $\\lim_{n \\to +\\infty} \\frac{1}{n^k} = 0$, $\\lim_{n \\to +\\infty} \\frac{1}{\\sqrt{n}} = 0$.\n- **Les 4 formes indéterminées (F.I.)** auxquelles les règles opératoires usuelles (somme, produit, quotient) ne permettent pas de conclure directement :\n\n$$\n+\\infty - \\infty, \\qquad 0 \\times \\infty, \\qquad \\frac{\\infty}{\\infty}, \\qquad \\frac{0}{0}.\n$$\n\nPour lever une F.I. sur une expression polynomiale ou rationnelle en $n$, le réflexe universel est de **factoriser par le terme prépondérant** (le terme de plus haut degré, ou la puissance géométrique de plus grande base).'
            },
            {
              type: 'theorem',
              title: 'Théorème — Comportement asymptotique de la suite géométrique (q^n)',
              badge: 'Exigible',
              content: 'Soit $q$ un nombre réel. La limite de la suite $(q^n)_{n \\in \\mathbb{N}}$ dépend de la position de $q$ par rapport à $-1$ et $1$ :\n\n$$\n\\begin{array}{|c|c|c|c|c|}\n\\hline\n\\text{Valeur de } q & q > 1 & q = 1 & -1 < q < 1 & q \\le -1 \\\\\n\\hline\n\\lim_{n \\to +\\infty} q^n & +\\infty & 1 & 0 & \\text{Pas de limite (diverge)} \\\\\n\\hline\n\\end{array}\n$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Divergence vers +∞ de (q^n) pour q > 1',
              exigible: true,
              content: 'Soit $q > 1$. Posons $a = q - 1 > 0$, de sorte que $q = 1 + a$. D’après l’inégalité de Bernoulli, pour tout $n \\in \\mathbb{N}$ :\n\n$$\nq^n = (1 + a)^n \\ge 1 + na.\n$$\n\nSoit $A \\in \\mathbb{R}$ quelconque. Cherchons un rang $N$ à partir duquel $1 + na > A$. Comme $a > 0$, on a :\n\n$$\n1 + na > A \\iff n > \\frac{A - 1}{a}.\n$$\n\nEn choisissant un entier naturel $N > \\frac{A - 1}{a}$, on obtient pour tout $n \\ge N$ : $q^n \\ge 1 + na > A$. Par définition, $\\lim_{n \\to +\\infty} q^n = +\\infty$.\n\n*(Corollaire immédiat pour $0 < |q| < 1$ : en posant $r = \\frac{1}{|q|} > 1$, on a $|q|^n = \\frac{1}{r^n} \\to 0$, d’où $q^n \\to 0$ par encadrement $-|q|^n \\le q^n \\le |q|^n$.)*'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Théorèmes de comparaison, des gendarmes et de convergence monotone',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Comparaison et théorème des gendarmes',
              badge: 'Exigible',
              content: 'Soient $(u_n)$, $(v_n)$ et $(w_n)$ trois suites réelles.\n\n1. **Comparaison à l’infini** : s’il existe un rang $n_0$ tel que pour tout $n \\ge n_0$, $u_n \\le v_n$, alors :\n   - si $\\lim_{n \\to +\\infty} u_n = +\\infty$, alors $\\lim_{n \\to +\\infty} v_n = +\\infty$ ;\n   - si $\\lim_{n \\to +\\infty} v_n = -\\infty$, alors $\\lim_{n \\to +\\infty} u_n = -\\infty$.\n2. **Théorème des gendarmes (encadrement)** : s’il existe un rang $n_0$ tel que pour tout $n \\ge n_0$, $u_n \\le v_n \\le w_n$, et si $\\lim_{n \\to +\\infty} u_n = \\lim_{n \\to +\\infty} w_n = \\ell \\in \\mathbb{R}$, alors $(v_n)$ **converge** et $\\lim_{n \\to +\\infty} v_n = \\ell$.\n3. **Passage à la limite dans une inégalité** : si $(u_n)$ converge vers $\\ell$, $(v_n)$ converge vers $\\ell\'$ et $u_n \\le v_n$ à partir d’un certain rang, alors $\\ell \\le \\ell\'$. *(Attention : une inégalité stricte $u_n < v_n$ devient large à la limite : $\\ell \\le \\ell\'$ !)*'
            },
            {
              type: 'proof',
              title: 'Démonstration — Théorème de comparaison vers +∞',
              exigible: true,
              content: 'Supposons que $u_n \\le v_n$ pour tout $n \\ge n_0$ et que $\\lim_{n \\to +\\infty} u_n = +\\infty$.\n\nSoit $A \\in \\mathbb{R}$ quelconque. Puisque $\\lim_{n \\to +\\infty} u_n = +\\infty$, il existe un rang $n_1 \\in \\mathbb{N}$ tel que pour tout $n \\ge n_1$, $u_n > A$.\n\nPosons $N = \\max(n_0, n_1)$. Pour tout entier $n \\ge N$, on a à la fois $n \\ge n_0$ et $n \\ge n_1$, donc :\n\n$$\nv_n \\ge u_n > A.\n$$\n\nAinsi, pour tout $A \\in \\mathbb{R}$, l’intervalle $]A; +\\infty[$ contient tous les termes $v_n$ à partir du rang $N$ : par définition, $\\lim_{n \\to +\\infty} v_n = +\\infty$.'
            },
            {
              type: 'definition',
              title: 'Définition — Suite majorée, minorée, bornée',
              content: 'Une suite $(u_n)$ est dite :\n- **majorée** s’il existe un réel $M$ (indépendant de $n$) tel que $\\forall n \\in \\mathbb{N},\\; u_n \\le M$ ;\n- **minorée** s’il existe un réel $m$ (indépendant de $n$) tel que $\\forall n \\in \\mathbb{N},\\; u_n \\ge m$ ;\n- **bornée** si elle est à la fois majorée et minorée (équivalent à : $\\exists K \\ge 0,\\; \\forall n \\in \\mathbb{N},\\; |u_n| \\le K$).'
            },
            {
              type: 'theorem',
              title: 'Théorème — Théorème de convergence monotone et corollaires de divergence',
              badge: 'Exigible',
              content: '1. **Toute suite croissante et majorée converge** vers un réel $\\ell$.\n2. **Toute suite décroissante et minorée converge** vers un réel $\\ell$.\n3. **Corollaires (exigibles)** : toute suite croissante **non majorée** diverge vers $+\\infty$ ; toute suite décroissante **non minorée** diverge vers $-\\infty$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Divergence d’une suite croissante non majorée',
              exigible: true,
              content: 'Soit $(u_n)$ une suite croissante et non majorée. Soit $A \\in \\mathbb{R}$ quelconque.\n\nPuisque $(u_n)$ n’est pas majorée, le réel $A$ n’est pas un majorant de la suite : il existe donc au moins un entier $N \\in \\mathbb{N}$ tel que $u_N > A$.\n\nOr la suite $(u_n)$ est croissante ; par conséquent, pour tout entier $n \\ge N$, on a :\n\n$$\nu_n \\ge u_N > A.\n$$\n\nCeci étant valable pour tout $A \\in \\mathbb{R}$, on conclut par définition que $\\lim_{n \\to +\\infty} u_n = +\\infty$.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Un majorant n’est PAS la limite !',
              content: 'Dire qu’une suite croissante est majorée par $5$ prouve **uniquement** qu’elle converge vers une limite $\\ell$ vérifiant $\\ell \\le 5$, et en aucun cas que $\\ell = 5$ ! Exemple : $u_n = 2 - \\frac{1}{n+1}$ est croissante et majorée par $5$, mais sa limite vaut $2$. Pour déterminer $\\ell$, il faut une étape supplémentaire (forme explicite ou théorème du point fixe).'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Suites arithmético-géométriques et théorème du point fixe',
          blocks: [
            {
              type: 'method',
              title: 'Méthode — Résolution complète d’une suite arithmético-géométrique u_{n+1} = a u_n + b',
              steps: [
                'Si $a = 1$, la suite est arithmétique ($u_n = u_0 + nb$). Si $b = 0$, elle est géométrique ($u_n = u_0 a^n$).',
                'Si $a \\neq 1$, résoudre l’équation du **point fixe** $\\alpha = a\\alpha + b$, qui admet l’unique solution $\\alpha = \\frac{b}{1 - a}$.',
                'Introduire la suite auxiliaire $v_n = u_n - \\alpha$ et prouver qu’elle est **géométrique de raison $a$** : $v_{n+1} = u_{n+1} - \\alpha = (a u_n + b) - (a\\alpha + b) = a(u_n - \\alpha) = a v_n$.',
                'En déduire $v_n = v_0 a^n = (u_0 - \\alpha)a^n$, puis l’expression explicite $u_n = \\alpha + (u_0 - \\alpha)a^n$ et conclure sur la limite selon la valeur de $a$.'
              ],
              content: 'Si $|a| < 1$, alors $a^n \\to 0$ et $(u_n)$ converge vers le point fixe $\\alpha$, quelle que soit la valeur initiale $u_0$.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Théorème du point fixe (admis ici, prouvé au ch. 4)',
              badge: 'Bac',
              content: 'Soit $f$ une fonction définie et **continue** sur un intervalle $I$ telle que $f(I) \\subset I$, et soit $(u_n)$ une suite définie par $u_0 \\in I$ et $u_{n+1} = f(u_n)$.\n\nSi la suite $(u_n)$ **converge** vers un réel $\\ell \\in I$, alors $\\ell$ est un **point fixe** de $f$, c’est-à-dire :\n\n$$\nf(\\ell) = \\ell.\n$$'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Étude complète d’une suite récurrente homographique (sujet type Bac)',
              statement: 'On considère la suite $(u_n)$ définie par $u_0 = 0$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = \\frac{3u_n + 2}{u_n + 4}$.\n1. Montrer par récurrence que pour tout $n \\in \\mathbb{N}$, $0 \\le u_n \\le 1$.\n2. Étudier les variations de $(u_n)$ et en déduire qu’elle converge vers une limite $\\ell \\in [0; 1]$.\n3. Déterminer la valeur exacte de $\\ell$.',
              solution: 'Posons $f(x) = \\frac{3x+2}{x+4}$ sur $[0; +\\infty[$. La fonction $f$ est dérivable sur $[0; +\\infty[$ et :\n\n$$\nf\'(x) = \\frac{3(x+4) - (3x+2)}{(x+4)^2} = \\frac{10}{(x+4)^2} > 0.\n$$\n\nDonc $f$ est strictement croissante sur $[0; +\\infty[$.\n\n**1. Encadrement par récurrence** : notons $\\mathcal{P}(n)$ : « $0 \\le u_n \\le 1$ ».\n- *Initialisation* : $u_0 = 0 \\in [0; 1]$, donc $\\mathcal{P}(0)$ est vraie.\n- *Hérédité* : soit $n \\in \\mathbb{N}$ fixé tel que $0 \\le u_n \\le 1$. Par croissance de $f$ sur $[0; 1]$ :\n\n$$\nf(0) \\le f(u_n) \\le f(1) \\implies \\frac{1}{2} \\le u_{n+1} \\le 1 \\implies 0 \\le u_{n+1} \\le 1.\n$$\n\n- *Conclusion* : par récurrence, pour tout $n \\in \\mathbb{N}$, $0 \\le u_n \\le 1$.\n\n**2. Monotonie et convergence** : pour tout $n \\in \\mathbb{N}$,\n\n$$\nu_{n+1} - u_n = \\frac{3u_n + 2 - u_n(u_n + 4)}{u_n + 4} = \\frac{-u_n^2 - u_n + 2}{u_n + 4} = \\frac{-(u_n - 1)(u_n + 2)}{u_n + 4}.\n$$\n\nComme $0 \\le u_n \\le 1$, on a $u_n - 1 \\le 0$, $u_n + 2 > 0$ et $u_n + 4 > 0$, d’où $u_{n+1} - u_n \\ge 0$ : la suite $(u_n)$ est **croissante**. *(On a d’ailleurs $u_0 = 0$, $u_1 = 0{,}5$, $u_2 \\approx 0{,}778$, etc.)*\n\n**3. Calcul de $\\ell$** : $(u_n)$ étant croissante et majorée par $1$, elle converge d’après le théorème de convergence monotone vers un réel $\\ell \\in [0; 1]$ (par passage à la limite dans $0 \\le u_n \\le 1$). La fonction $f$ étant continue sur $[0; 1]$, le théorème du point fixe assure $f(\\ell) = \\ell$, soit :\n\n$$\n\\frac{3\\ell + 2}{\\ell + 4} = \\ell \\iff \\ell^2 + \\ell - 2 = 0 \\iff (\\ell - 1)(\\ell + 2) = 0.\n$$\n\nLes solutions sont $\\ell = 1$ et $\\ell = -2$. Or $\\ell \\in [0; 1]$, donc nécessairement $\\ell = 1$. La suite $(u_n)$ converge vers $1$.'
            },
            {
              type: 'code',
              lang: 'python',
              title: 'Suite récurrente, convergence vers le point fixe et recherche de seuil en Python',
              code: 'def f(x):\n    return (3 * x + 2) / (x + 4)\n\ndef seuil_point_fixe(u0, limite, eps):\n    """Renvoie le plus petit rang n tel que |u_n - limite| <= eps."""\n    u = u0\n    n = 0\n    while abs(u - limite) > eps:\n        u = f(u)\n        n += 1\n    return n, u\n\nfor p in [1e-2, 1e-6, 1e-12]:\n    rang, val = seuil_point_fixe(0.0, 1.0, p)\n    print(f"eps={p:.0e} -> rang N={rang:2d}, u_N={val:.12f}")',
              explanation: 'Avec $u_0 = 0$, la boucle `while` itère $u \\leftarrow f(u)$ tant que l’écart à la limite $\\ell = 1$ dépasse strictement la précision `eps`. Dès que la condition devient fausse, `n` contient exactement le plus petit entier $N$ vérifiant $|u_N - 1| \\le \\varepsilon$.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa) — Suites adjacentes et vitesse de convergence',
              content: 'En CPGE, deux suites $(u_n)$ et $(v_n)$ sont dites **adjacentes** si $(u_n)$ est croissante, $(v_n)$ est décroissante et $\\lim_{n \\to +\\infty} (v_n - u_n) = 0$. Elles convergent alors vers la **même limite** $\\ell$ qui vérifie pour tout $n$, $u_n \\le \\ell \\le v_n$ (encadrement effectif gratuit !). C’est le principe même de la dichotomie et du calcul de $\\pi$ par Archimède.\n\nPar ailleurs, lorsque $u_{n+1} = f(u_n)$ converge vers un point fixe $\\ell$, la vitesse de convergence dépend de $|f\'(\\ell)|$ : si $0 < |f\'(\\ell)| < 1$, la convergence est **géométrique** (on gagne un nombre constant de décimales par itération) ; si $f\'(\\ell) = 0$ (comme dans la méthode de Héron $u_{n+1} = \\frac{1}{2}(u_n + \\frac{2}{u_n})$ pour $\\sqrt{2}$), la convergence est **quadratique** : le nombre de décimales exactes **double** à chaque étape !'
            }
          ]
        }
      ],
      summary: [
        'Récurrence : Initialisation + Hérédité (« Soit $n \\ge n_0$ fixé tel que $\\mathcal{P}(n)$… ») + Conclusion. Exigible : inégalité de Bernoulli $(1+a)^n \\ge 1 + na$ ($a > 0$).',
        'Suite géométrique $(q^n)$ : tend vers $+\\infty$ si $q > 1$ (preuve via Bernoulli), $1$ si $q = 1$, $0$ si $|q| < 1$, pas de limite si $q \\le -1$.',
        'Théorèmes de comparaison, des gendarmes et de convergence monotone (croissante majorée $\\implies$ convergente ; croissante non majorée $\\implies$ tend vers $+\\infty$).',
        'Point fixe : si $u_{n+1} = f(u_n)$ converge vers $\\ell$ et $f$ est continue en $\\ell$, alors $f(\\ell) = \\ell$. Pour une suite arithmético-géométrique, poser $v_n = u_n - \\alpha$.'
      ]
    },
    {
      id: 'tle-3',
      level: 'tle-spe',
      number: 3,
      title: 'Limites de fonctions et asymptotes',
      subtitle: 'Définitions rigoureuses, opérations, levée des 4 formes indéterminées, composition, comparaisons, croissances comparées et asymptotes',
      duration: '4h00 d’étude',
      prerequisites: [
        'Limites de suites numériques (Chapitre 2)',
        'Fonction exponentielle et dérivation (Première)',
        'Factorisation de polynômes et identités remarquables'
      ],
      objectives: [
        'Déterminer les limites d’une fonction à l’infini et aux bornes de son ensemble de définition (à gauche et à droite)',
        'Identifier les asymptotes horizontales et verticales et en donner l’interprétation graphique',
        'Lever les 4 formes indéterminées par factorisation, quantité conjuguée, taux d’accroissement ou croissances comparées',
        'Démontrer et appliquer les limites de croissances comparées avec l’exponentielle'
      ],
      agregIntro: 'L’étude des limites de fonctions prolonge celle des suites tout en introduisant une richesse nouvelle : la variable continue peut approcher un réel $a$ par la gauche ou par la droite, révélant des asymptotes verticales, et la compétition entre l’exponentielle et les puissances de $x$ crée une hiérarchie fondamentale (les croissances comparées). Au Bac, ne concluez jamais sur une forme indéterminée sans exhiber la transformation algébrique qui la lève.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Définitions rigoureuses et asymptotes',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Limites en ±∞ et en un réel a',
              content: 'Soit $f$ une fonction définie sur un ensemble $D_f$.\n\n- **Limite finie $\\ell$ en $+\\infty$** : $\\lim_{x \\to +\\infty} f(x) = \\ell$ si tout intervalle ouvert contenant $\\ell$ contient toutes les valeurs $f(x)$ pour $x$ assez grand :\n\n$$\n\\forall \\varepsilon > 0, \\quad \\exists M \\in \\mathbb{R}, \\quad \\forall x \\ge M, \\quad |f(x) - \\ell| < \\varepsilon.\n$$\n\n- **Limite infinie en $+\\infty$** : $\\lim_{x \\to +\\infty} f(x) = +\\infty$ si pour tout $A \\in \\mathbb{R}$, il existe $M \\in \\mathbb{R}$ tel que $x \\ge M \\implies f(x) > A$. (Définitions analogues en $-\\infty$.)\n- **Limite infinie en un réel $a$ (à droite / à gauche)** : on écrit $\\lim_{\\substack{x \\to a \\\\ x > a}} f(x) = +\\infty$ (ou $\\lim_{x \\to a^+} f(x) = +\\infty$) si pour tout $A \\in \\mathbb{R}$, il existe $\\eta > 0$ tel que $a < x < a + \\eta \\implies f(x) > A$.'
            },
            {
              type: 'definition',
              title: 'Définition — Asymptotes horizontales et verticales',
              content: 'Soit $\\mathcal{C}_f$ la courbe représentative de $f$ dans un repère du plan.\n\n- **Asymptote horizontale** : si $\\lim_{x \\to +\\infty} f(x) = \\ell$ (respectivement $\\lim_{x \\to -\\infty} f(x) = \\ell$) avec $\\ell \\in \\mathbb{R}$, alors la droite horizontale d’équation $y = \\ell$ est **asymptote horizontale** à $\\mathcal{C}_f$ au voisinage de $+\\infty$ (resp. $-\\infty$).\n- **Asymptote verticale** : si la limite de $f$ en $a$ (ou à gauche $a^-$, ou à droite $a^+$) est $+\\infty$ ou $-\\infty$, alors la droite verticale d’équation $x = a$ est **asymptote verticale** à $\\mathcal{C}_f$.'
            },
            {
              type: 'svg',
              title: 'Figure — Asymptote verticale x = 1 et asymptote horizontale y = 2 pour f(x) = (2x + 1) / (x - 1)',
              caption: 'La courbe se rapproche indéfiniment de x = 1 (limites −∞ à gauche et +∞ à droite) et de y = 2 en ±∞.',
              svg: '<svg viewBox="0 0 380 220" xmlns="http://www.w3.org/2000/svg"><rect width="380" height="220" fill="#F8FAFC" rx="8"/><line x1="20" y1="130" x2="360" y2="130" stroke="#94A3B8" stroke-width="1.2"/><line x1="160" y1="15" x2="160" y2="205" stroke="#94A3B8" stroke-width="1.2"/><text x="352" y="144" font-family="system-ui, sans-serif" font-size="11" fill="#475569">x</text><text x="166" y="24" font-family="system-ui, sans-serif" font-size="11" fill="#475569">y</text><line x1="200" y1="15" x2="200" y2="205" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="5,4"/><text x="206" y="28" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#DC2626">x = 1</text><line x1="20" y1="70" x2="360" y2="70" stroke="#0F766E" stroke-width="1.5" stroke-dasharray="5,4"/><text x="26" y="62" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#0F766E">y = 2</text><path d="M 24 83 C 80 86, 130 92, 160 115 C 180 132, 190 165, 195 205" fill="none" stroke="#1D4ED8" stroke-width="2.2"/><path d="M 205 15 C 210 42, 222 56, 245 62 C 280 68, 320 68, 356 69" fill="none" stroke="#1D4ED8" stroke-width="2.2"/><text x="290" y="54" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#1D4ED8">y = (2x+1)/(x−1)</text></svg>'
            },
            {
              type: 'variation',
              title: 'Tableau de variations — f(x) = (2x + 1)/(x - 1) sur ℝ \\ {1}',
              x: ['-\\infty', '1', '+\\infty'],
              rows: [
                { label: "$f'(x)$", type: 'sign', values: ['-', '||', '-'] },
                {
                  label: '$f(x)$',
                  type: 'var',
                  points: [
                    { pos: 'top', val: '$2$' },
                    { pos: 'mid', doubleBar: true, leftVal: '$-\\infty$', rightVal: '$+\\infty$', val: '$-\\infty \\mid +\\infty$' },
                    { pos: 'bottom', val: '$2$' }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Opérations et levée des 4 formes indéterminées',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Opérations sur les limites et précautions de signe',
              content: 'Les règles sur la somme, le produit et le quotient sont identiques à celles des suites. Les 4 formes indéterminées restent : « $+\\infty - \\infty$ », « $0 \\times \\infty$ », « $\\frac{\\infty}{\\infty}$ » et « $\\frac{0}{0}$ ».\n\n**Point de vigilance sur les quotients $\\frac{\\ell}{0}$** (avec $\\ell \\neq 0$) : il ne s’agit **pas** d’une forme indéterminée ! Il faut étudier le **signe du dénominateur** au voisinage de $a$ ($0^+$ ou $0^-$) pour appliquer la règle des signes et conclure à $+\\infty$ ou $-\\infty$.'
            },
            {
              type: 'method',
              title: 'Méthode — Les 4 leviers systématiques pour lever une forme indéterminée',
              steps: [
                '**Factorisation par le terme prépondérant** : indispensable pour les polynômes et fractions rationnelles en $\\pm\\infty$, ainsi que pour $e^x - x^n$. (En $\\pm\\infty$, un polynôme a la même limite que son terme de plus haut degré, et une fraction rationnelle a la même limite que le quotient de ses termes de plus haut degré — mais il faut toujours justifier par la factorisation !)',
                '**Expression conjuguée** : réflexe immédiat face à une différence de racines carrées ($\\sqrt{A} - \\sqrt{B} = \\frac{A - B}{\\sqrt{A} + \\sqrt{B}}$) donnant « $+\\infty - \\infty$ » ou « $\\frac{0}{0}$ ».',
                '**Taux d’accroissement (nombre dérivé)** : face à « $\\frac{0}{0}$ » en un réel $a$, reconnaître $\\lim_{x \\to a} \\frac{g(x) - g(a)}{x - a} = g\'(a)$ (exemple fondamental : $\\lim_{x \\to 0} \\frac{e^x - 1}{x} = \\exp\'(0) = 1$).',
                '**Croissances comparées et changement de variable** : ramener l’expression à $\\frac{e^X}{X^n}$ (en $+\\infty$) ou $X^n e^X$ (en $-\\infty$).'
              ]
            },
            {
              type: 'example',
              title: 'Exemple résolu — Lever les 4 types de formes indéterminées',
              statement: 'Calculer les limites suivantes :\n1. $L_1 = \\lim_{x \\to +\\infty} \\big(\\sqrt{x^2 + 3x} - x\\big)$\n2. $L_2 = \\lim_{x \\to 2} \\frac{x^2 - 4}{x^2 - x - 2}$\n3. $L_3 = \\lim_{x \\to 0} \\frac{e^{3x} - 1}{x}$\n4. $L_4 = \\lim_{x \\to -\\infty} \\frac{3x^2 - 5x + 1}{2x^2 + 7}$',
              solution: '1. F.I. « $+\\infty - \\infty$ ». Pour $x > 0$, multiplions et divisons par la quantité conjuguée $\\sqrt{x^2 + 3x} + x > 0$ :\n\n$$\n\\sqrt{x^2 + 3x} - x = \\frac{(x^2 + 3x) - x^2}{\\sqrt{x^2 + 3x} + x} = \\frac{3x}{x\\sqrt{1 + \\frac{3}{x}} + x} = \\frac{3}{\\sqrt{1 + \\frac{3}{x}} + 1}.\n$$\n\n*(Attention : pour $x > 0$, $\\sqrt{x^2} = x$ ; en $-\\infty$, $\\sqrt{x^2} = -x$ !)* Comme $\\frac{3}{x} \\to 0$, on obtient $L_1 = \\frac{3}{\\sqrt{1} + 1} = \\frac{3}{2}$.\n\n2. F.I. « $\\frac{0}{0}$ ». Puisque $2$ est racine du numérateur et du dénominateur, on factorise par $(x - 2)$ pour $x \\neq 2$ :\n\n$$\n\\frac{x^2 - 4}{x^2 - x - 2} = \\frac{(x - 2)(x + 2)}{(x - 2)(x + 1)} = \\frac{x + 2}{x + 1} \\xrightarrow[x \\to 2]{} \\frac{4}{3}.\n$$\n\n3. F.I. « $\\frac{0}{0}$ ». Posons $g(x) = e^{3x}$ : $g$ est dérivable en $0$, $g(0) = 1$ et $g\'(x) = 3e^{3x}$, donc :\n\n$$\nL_3 = \\lim_{x \\to 0} \\frac{g(x) - g(0)}{x - 0} = g\'(0) = 3.\n$$\n\n4. F.I. « $\\frac{\\infty}{\\infty}$ ». Pour $x \\neq 0$, factorisons numérateur et dénominateur par $x^2$ :\n\n$$\n\\frac{3x^2 - 5x + 1}{2x^2 + 7} = \\frac{x^2\\left(3 - \\frac{5}{x} + \\frac{1}{x^2}\\right)}{x^2\\left(2 + \\frac{7}{x^2}\\right)} = \\frac{3 - \\frac{5}{x} + \\frac{1}{x^2}}{2 + \\frac{7}{x^2}} \\xrightarrow[x \\to -\\infty]{} \\frac{3}{2}.\n$$'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Composition, comparaisons et croissances comparées',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Limite d’une fonction composée et comparaisons',
              content: '1. **Composition** : soient $a, b, c$ trois éléments de $\\mathbb{R} \\cup \\{-\\infty, +\\infty\\}$. Si $\\lim_{x \\to a} u(x) = b$ et $\\lim_{X \\to b} v(X) = c$, alors :\n\n$$\n\\lim_{x \\to a} v\\big(u(x)\\big) = c.\n$$\n\n2. **Comparaison et gendarmes** : les théorèmes de comparaison à $\\pm\\infty$ et des gendarmes (si $g(x) \\le f(x) \\le h(x)$ au voisinage de $a$ et $\\lim_a g = \\lim_a h = \\ell$, alors $\\lim_a f = \\ell$) s’appliquent à l’identique pour les fonctions en tout point $a \\in \\mathbb{R} \\cup \\{-\\infty, +\\infty\\}$.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Croissances comparées entre exponentielle et puissances',
              badge: 'Exigible',
              content: 'Pour tout entier naturel non nul $n \\in \\mathbb{N}^*$ :\n\n$$\n\\lim_{x \\to +\\infty} \\frac{e^x}{x^n} = +\\infty, \\qquad \\lim_{x \\to +\\infty} \\frac{x^n}{e^x} = 0, \\qquad \\lim_{x \\to -\\infty} x^n e^x = 0.\n$$\n\nEn particulier, pour $n = 1$ : $\\lim_{x \\to +\\infty} \\frac{e^x}{x} = +\\infty$ et $\\lim_{x \\to -\\infty} x e^x = 0$. On retient l’adage : « **à l’infini, l’exponentielle l’emporte sur toute puissance** ».'
            },
            {
              type: 'proof',
              title: 'Démonstration — Preuve complète des croissances comparées',
              exigible: true,
              content: '**Étape 1 : cas $n = 1$, $\\lim_{x \\to +\\infty} \\frac{e^x}{x} = +\\infty$.**\nConsidérons la fonction $g(x) = e^x - \\frac{x^2}{2}$ sur $[0; +\\infty[$. Elle est deux fois dérivable sur $[0; +\\infty[$ :\n\n$$\ng\'(x) = e^x - x \\qquad \\text{et} \\qquad g\'\'(x) = e^x - 1.\n$$\n\nPour tout $x \\ge 0$, $e^x \\ge 1$, donc $g\'\'(x) \\ge 0$ : ainsi $g\'$ est croissante sur $[0; +\\infty[$. Or $g\'(0) = e^0 - 0 = 1 > 0$, donc pour tout $x \\ge 0$, $g\'(x) \\ge 1 > 0$. La fonction $g$ est donc strictement croissante sur $[0; +\\infty[$ ; comme $g(0) = 1 > 0$, on a $g(x) > 0$ pour tout $x \\ge 0$, soit :\n\n$$\n\\forall x > 0, \\quad e^x > \\frac{x^2}{2} \\implies \\frac{e^x}{x} > \\frac{x}{2}.\n$$\n\nComme $\\lim_{x \\to +\\infty} \\frac{x}{2} = +\\infty$, le théorème de comparaison donne $\\lim_{x \\to +\\infty} \\frac{e^x}{x} = +\\infty$.\n\n**Étape 2 : généralisation à tout $n \\in \\mathbb{N}^*$.**\nPour $x > 0$, posons $X = \\frac{x}{n}$ (soit $x = nX$). Lorsque $x \\to +\\infty$, on a $X \\to +\\infty$ et :\n\n$$\n\\frac{e^x}{x^n} = \\frac{e^{nX}}{(nX)^n} = \\frac{(e^X)^n}{n^n X^n} = \\frac{1}{n^n} \\left(\\frac{e^X}{X}\\right)^n.\n$$\n\nD’après l’étape 1, $\\lim_{X \\to +\\infty} \\frac{e^X}{X} = +\\infty$, et comme $n \\ge 1$ et $\\frac{1}{n^n} > 0$, par produit et composition on obtient :\n\n$$\n\\lim_{x \\to +\\infty} \\frac{e^x}{x^n} = +\\infty, \\qquad \\text{d’où par inverse } \\lim_{x \\to +\\infty} \\frac{x^n}{e^x} = 0.\n$$\n\n**Étape 3 : limite en $-\\infty$.**\nPosons $X = -x$. Quand $x \\to -\\infty$, on a $X \\to +\\infty$ et :\n\n$$\nx^n e^x = (-X)^n e^{-X} = (-1)^n \\frac{X^n}{e^X} \\xrightarrow[X \\to +\\infty]{} 0.\n$$'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Application des croissances comparées et composition',
              statement: 'Déterminer les limites suivantes :\n1. $\\lim_{x \\to +\\infty} \\big(e^{2x} - 5x^3 + 1\\big)$\n2. $\\lim_{x \\to -\\infty} (2x - 1)e^{3x}$',
              solution: '1. C’est une F.I. « $+\\infty - \\infty$ ». Pour $x > 0$, factorisons par le terme prépondérant $e^{2x}$ :\n\n$$\ne^{2x} - 5x^3 + 1 = e^{2x} \\left(1 - 5 \\frac{x^3}{e^{2x}} + \\frac{1}{e^{2x}}\\right).\n$$\n\nOr $\\frac{x^3}{e^{2x}} = \\frac{1}{8} \\frac{(2x)^3}{e^{2x}}$. En posant $X = 2x \\to +\\infty$, par croissance comparée $\\frac{X^3}{e^X} \\to 0$. De plus $e^{-2x} \\to 0$ et $e^{2x} \\to +\\infty$. Par produit :\n\n$$\n\\lim_{x \\to +\\infty} \\big(e^{2x} - 5x^3 + 1\\big) = +\\infty.\n$$\n\n2. En $-\\infty$, $(2x-1) \\to -\\infty$ et $e^{3x} \\to 0$ : F.I. « $\\infty \\times 0$ ». Écrivons :\n\n$$\n(2x - 1)e^{3x} = \\frac{2}{3} (3x) e^{3x} - e^{3x}.\n$$\n\nEn posant $X = 3x \\to -\\infty$, on a $X e^X \\to 0$ par croissance comparée et $e^{3x} \\to 0$, donc $\\lim_{x \\to -\\infty} (2x-1)e^{3x} = 0$.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Fausses formes indéterminées et mauvaise invocation',
              content: '1. Ne jamais invoquer les croissances comparées **hors de leur domaine** ! Par exemple, $\\lim_{x \\to 0^+} \\frac{e^x}{x} = +\\infty$ n’est **pas** une croissance comparée (le numérateur tend vers $1$ et le dénominateur vers $0^+$).\n2. En $-\\infty$, attention à $\\sqrt{x^2} = |x| = -x$ : écrire $\\sqrt{x^2 + 1} = x\\sqrt{1 + 1/x^2}$ quand $x \\to -\\infty$ produit une erreur de signe catastrophique !'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa) — Asymptotes obliques et notations de Landau',
              content: 'En CPGE, l’échelle des croissances comparées se résume par la notation petit « o » de Landau : $x^\\alpha = o(e^{\\beta x})$ en $+\\infty$ pour tous $\\alpha \\in \\mathbb{R}$ et $\\beta > 0$ (signifiant $\\frac{x^\\alpha}{e^{\\beta x}} \\to 0$). On étudie aussi les **asymptotes obliques** : une droite $y = ax + b$ est asymptote à $\\mathcal{C}_f$ en $+\\infty$ si $\\lim_{x \\to +\\infty} \\big(f(x) - (ax + b)\\big) = 0$. Exemple : pour $f(x) = 2x - 1 + e^{-x}$, la droite $y = 2x - 1$ est asymptote oblique en $+\\infty$ et $\\mathcal{C}_f$ se situe strictement au-dessus de son asymptote car $e^{-x} > 0$.'
            }
          ]
        }
      ],
      summary: [
        'Asymptote horizontale $y = \\ell$ si $\\lim_{x \\to \\pm\\infty} f(x) = \\ell$ ; asymptote verticale $x = a$ si $\\lim_{x \\to a^\\pm} f(x) = \\pm\\infty$.',
        '4 leviers pour lever une F.I. : factorisation par le terme prépondérant, quantité conjuguée, taux d’accroissement ($\\lim_{x \\to 0} \\frac{e^x - 1}{x} = 1$), croissances comparées.',
        'Croissances comparées (démonstration exigible) : pour tout $n \\in \\mathbb{N}^*$, $\\lim_{x \\to +\\infty} \\frac{e^x}{x^n} = +\\infty$ et $\\lim_{x \\to -\\infty} x^n e^x = 0$.',
        'Toujours penser à $|x| = -x$ lorsqu’on extrait $x^2$ d’une racine carrée au voisinage de $-\\infty$.'
      ]
    },
    {
      id: 'tle-4',
      level: 'tle-spe',
      number: 4,
      title: 'Continuité et Théorème des Valeurs Intermédiaires (TVI)',
      subtitle: 'Continuité, théorème de la bijection (corollaire strictement monotone), algorithme de dichotomie en Python et suites récurrentes',
      duration: '3h30 d’étude',
      prerequisites: [
        'Limites de fonctions (Chapitre 3)',
        'Dérivation et tableaux de variations (Première)',
        'Suites récurrentes $u_{n+1} = f(u_n)$ (Chapitre 2)'
      ],
      objectives: [
        'Définir la continuité en un point et sur un intervalle et connaître son lien avec la dérivabilité',
        'Appliquer rigoureusement le TVI et son corollaire de la bijection pour prouver l’existence et l’unicité d’une solution à $f(x) = k$',
        'Implémenter et justifier la méthode de dichotomie en Python pour encadrer une solution à une précision donnée',
        'Démontrer et utiliser le théorème du point fixe pour déterminer la limite d’une suite récurrente'
      ],
      agregIntro: 'La quasi-totalité des équations rencontrées en sciences ($e^x + x = 3$, $\\cos x = x$, $x^3 - 3x - 1 = 0$) ne possèdent aucune résolution algébrique élémentaire. Le Théorème des Valeurs Intermédiaires opère alors une bascule conceptuelle majeure : même sans formule explicite, l’analyse prouve l’**existence**, l’**unicité** et fournit un **encadrement arbitrairement précis** de la solution. C’est l’un des théorèmes les plus évalués au Baccalauréat, où chaque mot d’hypothèse rapporte des points.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Continuité d’une fonction',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Continuité en un point et sur un intervalle',
              content: 'Soit $f$ une fonction définie sur un intervalle $I$ et soit $a \\in I$.\n\n- On dit que $f$ est **continue en $a$** si $f$ admet une limite finie en $a$ égale à $f(a)$ :\n\n$$\n\\lim_{x \\to a} f(x) = f(a).\n$$\n\n- On dit que $f$ est **continue sur l’intervalle $I$** si elle est continue en tout point $a \\in I$.\n\nIntuitivement, la courbe représentative de $f$ sur $I$ peut être tracée « sans lever le crayon », sans saut ni coupure.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Lien entre dérivabilité et continuité, et fonctions usuelles',
              content: '1. **Toute fonction dérivable sur un intervalle $I$ est continue sur $I$.**\n   *(La réciproque est fausse : la fonction $x \\mapsto |x|$ est continue en $0$ mais n’est pas dérivable en $0$, sa courbe présentant un point anguleux.)*\n2. Les fonctions polynômes, rationnelles (sur chaque intervalle de leur domaine), racine carrée (sur $[0; +\\infty[$), valeur absolue, exponentielle, logarithme (sur $]0; +\\infty[$), sinus et cosinus sont continues sur tout intervalle où elles sont définies.\n3. La somme, le produit, le quotient (à dénominateur non nul) et la **composée** de fonctions continues sont continues.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Raccordement continu d’une fonction définie par morceaux',
              statement: 'Soit $f$ définie sur $\\mathbb{R}$ par $f(x) = x^2 + 2$ si $x < 1$ et $f(x) = ax + 1$ si $x \\ge 1$, où $a \\in \\mathbb{R}$. Pour quelle valeur de $a$ la fonction $f$ est-elle continue sur $\\mathbb{R}$ ?',
              solution: 'Sur $]-\\infty; 1[$ et sur $]1; +\\infty[$, $f$ coïncide avec des fonctions polynômes, donc elle y est continue. Il reste à examiner le raccordement en $x = 1$ :\n\n$$\n\\lim_{\\substack{x \\to 1 \\\\ x < 1}} f(x) = \\lim_{x \\to 1^-} (x^2 + 2) = 3, \\qquad f(1) = \\lim_{x \\to 1^+} (ax + 1) = a + 1.\n$$\n\nLa fonction $f$ est continue en $1$ (et donc sur $\\mathbb{R}$) si et seulement si ces limites coïncident avec $f(1)$, c’est-à-dire $a + 1 = 3 \\iff a = 2$.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Théorème des Valeurs Intermédiaires et corollaire de la bijection',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Théorème des Valeurs Intermédiaires (TVI)',
              badge: 'Fondamental',
              content: 'Soit $f$ une fonction **continue** sur un intervalle $[a; b]$ ($a < b$). Pour tout réel $k$ compris entre $f(a)$ et $f(b)$, l’équation $f(x) = k$ admet **au moins une** solution $c \\in [a; b]$.'
            },
            {
              type: 'theorem',
              title: 'Corollaire — Théorème de la bijection (cas strictement monotone)',
              badge: 'Exigible',
              content: 'Soit $f$ une fonction définie sur un intervalle $[a; b]$ telle que :\n1. $f$ est **continue** sur $[a; b]$ ;\n2. $f$ est **strictement monotone** (strictement croissante ou strictement décroissante) sur $[a; b]$.\n\nAlors, pour tout réel $k$ compris entre $f(a)$ et $f(b)$, l’équation $f(x) = k$ admet une **unique** solution $\\alpha \\in [a; b]$.\n\n**Extension à un intervalle quelconque** (ouvert ou semi-ouvert, borné ou non, par exemple $]a; b[$ ou $[a; +\\infty[$) : le résultat demeure identique en remplaçant $f(a)$ et/ou $f(b)$ par les **limites** de $f$ aux bornes ouvertes.'
            },
            {
              type: 'svg',
              title: 'Figure — Corollaire du TVI : unicité de la solution α de f(x) = k',
              caption: 'Sur [a ; b], f est continue et strictement croissante : la droite horizontale y = k coupe la courbe en un unique point d’abscisse α.',
              svg: '<svg viewBox="0 0 380 210" xmlns="http://www.w3.org/2000/svg"><rect width="380" height="210" fill="#F8FAFC" rx="8"/><line x1="35" y1="180" x2="355" y2="180" stroke="#94A3B8" stroke-width="1.2"/><line x1="55" y1="18" x2="55" y2="195" stroke="#94A3B8" stroke-width="1.2"/><path d="M 95 162 C 160 154, 210 112, 315 36" fill="none" stroke="#1D4ED8" stroke-width="2.5"/><line x1="95" y1="180" x2="95" y2="162" stroke="#64748B" stroke-dasharray="4,3"/><line x1="55" y1="162" x2="95" y2="162" stroke="#64748B" stroke-dasharray="4,3"/><line x1="315" y1="180" x2="315" y2="36" stroke="#64748B" stroke-dasharray="4,3"/><line x1="55" y1="36" x2="315" y2="36" stroke="#64748B" stroke-dasharray="4,3"/><line x1="55" y1="108" x2="220" y2="108" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="5,4"/><line x1="220" y1="108" x2="220" y2="180" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="5,4"/><circle cx="220" cy="108" r="4.5" fill="#DC2626"/><text x="95" y="195" font-family="system-ui, sans-serif" font-size="12" fill="#334155" text-anchor="middle">a</text><text x="315" y="195" font-family="system-ui, sans-serif" font-size="12" fill="#334155" text-anchor="middle">b</text><text x="220" y="195" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#DC2626" text-anchor="middle">α</text><text x="48" y="166" font-family="system-ui, sans-serif" font-size="11" fill="#334155" text-anchor="end">f(a)</text><text x="48" y="40" font-family="system-ui, sans-serif" font-size="11" fill="#334155" text-anchor="end">f(b)</text><text x="48" y="112" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#DC2626" text-anchor="end">k</text><text x="280" y="28" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#1D4ED8">y = f(x)</text></svg>'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Existence et unicité sur ℝ par découpage d’intervalles (type Bac)',
              statement: 'Soit $f(x) = x^3 - 3x - 1$ définie sur $\\mathbb{R}$. Démontrer que l’équation $f(x) = 0$ admet une unique solution $\\alpha$ sur $[1; +\\infty[$, puis vérifier qu’elle admet au total trois solutions sur $\\mathbb{R}$ et encadrer $\\alpha$ à $10^{-1}$ près.',
              solution: 'La fonction $f$ est un polynôme, donc dérivable (et continue) sur $\\mathbb{R}$. Pour tout $x \\in \\mathbb{R}$ :\n\n$$\nf\'(x) = 3x^2 - 3 = 3(x - 1)(x + 1).\n$$\n\nDe plus $\\lim_{x \\to -\\infty} f(x) = -\\infty$, $\\lim_{x \\to +\\infty} f(x) = +\\infty$, $f(-1) = 1$ et $f(1) = -3$. On dresse le tableau de variations complet ci-dessous.\n\n- **Sur $[1; +\\infty[$** : $f$ est **continue** (car dérivable), **strictement croissante**, et $0 \\in [f(1); \\lim_{+\\infty} f[ = [-3; +\\infty[$. D’après le corollaire du TVI, l’équation $f(x) = 0$ admet une **unique** solution $\\alpha \\in [1; +\\infty[$.\n- **Sur $]-\\infty; -1]$** : $f$ est continue, strictement croissante de $-\\infty$ à $1$, et $0 \\in ]-\\infty; 1]$ $\\implies$ une unique solution $\\beta \\in ]-\\infty; -1]$.\n- **Sur $[-1; 1]$** : $f$ est continue, strictement décroissante de $1$ à $-3$, et $0 \\in [-3; 1]$ $\\implies$ une unique solution $\\gamma \\in [-1; 1]$.\n\nAu total, $f(x) = 0$ admet exactement $3$ solutions réelles. Enfin, pour encadrer $\\alpha \\in [1; +\\infty[$ : $f(1{,}8) = -0{,}568 < 0$ et $f(1{,}9) = 0{,}159 > 0$. Comme $f$ est strictement croissante sur $[1; +\\infty[$ et $f(1{,}8) < f(\\alpha) < f(1{,}9)$, on conclut : $1{,}8 < \\alpha < 1{,}9$.'
            },
            {
              type: 'variation',
              title: 'Tableau de variations — f(x) = x³ − 3x − 1 sur ℝ',
              x: ['-\\infty', '-1', '1', '+\\infty'],
              rows: [
                { label: "$f'(x)$", type: 'sign', values: ['+', '0', '-', '0', '+'] },
                {
                  label: '$f(x)$',
                  type: 'var',
                  points: [
                    { pos: 'bottom', val: '$-\\infty$' },
                    { pos: 'top', val: '$1$' },
                    { pos: 'bottom', val: '$-3$' },
                    { pos: 'top', val: '$+\\infty$' }
                  ]
                }
              ]
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Les 3 hypothèses sacrées du corollaire du TVI',
              content: 'Pour obtenir 100 % des points au Bac, vérifiez que votre paragraphe comporte **explicitement** les trois verrous :\n1. **Continuité** sur l’intervalle (justifiée par « car dérivable » ou « fonction polynôme/somme de fonctions continues ») ;\n2. **Stricte monotonie** sur l’intervalle (n’oubliez jamais l’adverbe *strictement* : une fonction constante sur un sous-intervalle ferait échouer l’unicité !) ;\n3. **Encadrement de $k$** entre les valeurs ou limites aux bornes (ex : $0 \\in [-3; +\\infty[$).\n\nEn outre, si l’on demande l’unicité sur un intervalle où $f$ change de sens de variation, il faut **obligatoirement découper** l’intervalle (par exemple montrer qu’il n’y a aucune solution sur un premier morceau car $f$ y reste strictement négative, et une unique solution sur le second).'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Méthode de dichotomie et lien avec les suites récurrentes',
          blocks: [
            {
              type: 'method',
              title: 'Méthode — Encadrement d’une solution par dichotomie',
              steps: [
                'On dispose de $f$ continue et strictement monotone sur $[a_0; b_0]$ telle que $f(a_0) \\times f(b_0) \\le 0$ (signes opposés aux bornes, donc l’unique solution $\\alpha$ appartient à $[a_0; b_0]$).',
                'À l’étape $n$, on calcule le milieu $m_n = \\frac{a_n + b_n}{2}$ et on teste le signe de $f(a_n) \\times f(m_n)$.',
                'Si $f(a_n) \\times f(m_n) \\le 0$, alors $\\alpha \\in [a_n; m_n]$, on pose $b_{n+1} = m_n$ et $a_{n+1} = a_n$ ; sinon $\\alpha \\in [m_n; b_n]$, on pose $a_{n+1} = m_n$ et $b_{n+1} = b_n$.',
                'On répète tant que l’amplitude $b_n - a_n = \\frac{b_0 - a_0}{2^n}$ reste supérieure à la précision voulue $\\varepsilon$.'
              ],
              content: 'Comme $\\lim_{n \\to +\\infty} \\frac{b_0 - a_0}{2^n} = 0$, l’algorithme termine toujours en exactement $N = \\left\\lceil \\log_2\\left(\\frac{b_0 - a_0}{\\varepsilon}\\right) \\right\\rceil$ itérations (environ $20$ étapes suffisent pour passer d’un intervalle de longueur $1$ à une précision de $10^{-6}$, car $2^{20} = 1\\,048\\,576$).'
            },
            {
              type: 'code',
              lang: 'python',
              title: 'Algorithme de dichotomie appliqué à x³ − 3x − 1 = 0',
              code: 'def f(x):\n    return x**3 - 3*x - 1\n\ndef dichotomie(func, a, b, eps):\n    """Encadre l’unique racine de func sur [a, b] à eps près."""\n    if func(a) * func(b) > 0:\n        raise ValueError("f(a) et f(b) doivent être de signes contraires.")\n    etapes = 0\n    while b - a > eps:\n        m = (a + b) / 2\n        if func(a) * func(m) <= 0:\n            b = m\n        else:\n            a = m\n        etapes += 1\n    return a, b, etapes\n\na_res, b_res, nb = dichotomie(f, 1.0, 2.0, 1e-6)\nprint(f"Encadrement en {nb} étapes : [{a_res:.7f} ; {b_res:.7f}]")',
              explanation: 'À chaque tour de boucle, la longueur de l’intervalle $[a; b]$ contenant $\\alpha$ est divisée par $2$. On obtient ici $\\alpha \\approx 1{,}8793852$ en $20$ itérations seulement.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Image d’une suite convergente par une fonction continue (Point fixe)',
              badge: 'Exigible',
              content: 'Soit $f$ une fonction définie sur un intervalle $I$ telle que $f(I) \\subset I$.\n1. Si une suite $(u_n)$ d’éléments de $I$ converge vers $\\ell \\in I$ et si $f$ est **continue en $\\ell$**, alors la suite $(f(u_n))$ converge vers $f(\\ell)$.\n2. **Corollaire (Point fixe)** : si $u_{n+1} = f(u_n)$, que $(u_n)$ converge vers $\\ell \\in I$ et que $f$ est continue en $\\ell$, alors **$f(\\ell) = \\ell$**.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Théorème du point fixe',
              exigible: true,
              content: 'Supposons que $\\lim_{n \\to +\\infty} u_n = \\ell \\in I$ et que $f$ soit continue en $\\ell$, ce qui signifie $\\lim_{x \\to \\ell} f(x) = f(\\ell)$.\n\nD’une part, par composition des limites, $\\lim_{n \\to +\\infty} f(u_n) = f(\\ell)$.\nD’autre part, la suite extraite $(u_{n+1})$ a la même limite que $(u_n)$, donc $\\lim_{n \\to +\\infty} u_{n+1} = \\ell$.\n\nOr pour tout $n \\in \\mathbb{N}$, $u_{n+1} = f(u_n)$. Par **unicité de la limite** d’une suite, on conclut que $f(\\ell) = \\ell$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Suite définie par u_{n+1} = √(u_n + 2)',
              statement: 'Soit $(u_n)$ définie par $u_0 = 0$ et $u_{n+1} = \\sqrt{u_n + 2}$. On admet que $(u_n)$ est croissante et majorée par $2$. Déterminer sa limite $\\ell$.',
              solution: 'Puisque $(u_n)$ est croissante et majorée par $2$, le théorème de convergence monotone assure qu’elle converge vers un réel $\\ell$. Comme $0 = u_0 \\le u_n \\le 2$ pour tout $n$, par passage à la limite $\\ell \\in [0; 2]$.\n\nLa fonction $f : x \\mapsto \\sqrt{x + 2}$ est continue sur $[-2; +\\infty[$, donc en particulier en $\\ell \\in [0; 2]$. D’après le théorème du point fixe, $f(\\ell) = \\ell$, soit :\n\n$$\n\\sqrt{\\ell + 2} = \\ell \\iff \\begin{cases} \\ell \\ge 0 \\\\ \\ell + 2 = \\ell^2 \\end{cases} \\iff \\begin{cases} \\ell \\ge 0 \\\\ (\\ell - 2)(\\ell + 1) = 0 \\end{cases} \\iff \\ell = 2.\n$$\n\nLa suite $(u_n)$ converge donc vers $2$.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa) — Bornes atteintes et méthode de Newton',
              content: 'En CPGE, le TVI s’accompagne du **théorème des bornes atteintes (Weierstrass)** : toute fonction continue sur un segment $[a; b]$ est bornée et atteint ses bornes (elle admet un maximum et un minimum sur $[a; b]$), de sorte que l’image d’un segment par une fonction continue est encore un segment : $f([a; b]) = [m; M]$.\n\nEnfin, si la dichotomie est d’une robustesse absolue (elle n’exige que la continuité), la **méthode de Newton-Raphson** $x_{n+1} = x_n - \\frac{f(x_n)}{f\'(x_n)}$ (qui remplace localement la courbe par sa tangente) converge quadratiquement vers $\\alpha$ : $4$ à $5$ itérations suffisent là où la dichotomie en réclame $20$ !'
            }
          ]
        }
      ],
      summary: [
        'Toute fonction dérivable sur $I$ est continue sur $I$ (réciproque fausse : $x \\mapsto |x|$ en $0$).',
        'Corollaire du TVI (unicité) : toujours vérifier explicitement (1) continuité, (2) stricte monotonie, (3) appartenance de $k$ à l’intervalle des valeurs/limites aux bornes.',
        'Dichotomie : divise par $2$ la largeur de l’intervalle à chaque étape ($b_n - a_n = (b_0 - a_0)/2^n \\to 0$).',
        'Théorème du point fixe : si $u_{n+1} = f(u_n)$ converge vers $\\ell$ et $f$ est continue en $\\ell$, alors $f(\\ell) = \\ell$.'
      ]
    },
    {
      id: 'tle-5',
      level: 'tle-spe',
      number: 5,
      title: 'Compléments sur la dérivation et convexité',
      subtitle: 'Dérivée d’une fonction composée v ∘ u, dérivée seconde, convexité et concavité, tangentes, points d’inflexion et inégalités classiques',
      duration: '4h00 d’étude',
      prerequisites: [
        'Dérivation des fonctions usuelles, règles de produit et quotient, équation de tangente (Première)',
        'Fonction exponentielle et études de signes (Première)',
        'Limites et continuité (Chapitres 3 et 4)'
      ],
      objectives: [
        'Calculer avec sûreté la dérivée d’une fonction composée $(v \\circ u)\' = u\' \\times (v\' \\circ u)$ sur le bon domaine',
        'Caractériser la convexité et la concavité géométriquement (cordes, tangentes) et analytiquement ($f\'$ monotone, signe de $f\'\'$)',
        'Identifier les points d’inflexion par changement de signe de la dérivée seconde',
        'Démontrer et mobiliser les inégalités de convexité classiques ($e^x \\ge 1 + x$, $\\ln(1+x) \\le x$)'
      ],
      agregIntro: 'La dérivée première vous renseigne sur le sens de variation d’une courbe ; la dérivée seconde dévoile sa **courbure**, c’est-à-dire la façon dont sa pente évolue. Géométriquement, la convexité gouverne la position de la courbe par rapport à toutes ses tangentes et ses sécantes — ce qui fournit la source la plus féconde d’inégalités en analyse, au Baccalauréat comme aux concours des Grandes Écoles (inégalité de Jensen, inégalité arithmético-géométrique, optimisation convexe).',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Dérivation d’une fonction composée et dérivée seconde',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Dérivée d’une fonction composée v ∘ u',
              badge: 'Fondamental',
              content: 'Soit $u$ une fonction dérivable sur un intervalle $I$ à valeurs dans un intervalle $J$, et soit $v$ une fonction dérivable sur $J$. Alors la fonction composée $f = v \\circ u : x \\mapsto v\\big(u(x)\\big)$ est dérivable sur $I$, et pour tout $x \\in I$ :\n\n$$\n(v \\circ u)\'(x) = u\'(x) \\times v\'\\big(u(x)\\big).\n$$'
            },
            {
              type: 'property',
              title: 'Formulaire — Dérivées composées usuelles à connaître sans hésitation',
              content: 'Soit $u$ une fonction dérivable sur un intervalle $I$ :\n\n$$\n\\begin{array}{|l|l|l|}\n\\hline\n\\textbf{Fonction } f & \\textbf{Dérivée } f\' & \\textbf{Condition de validité sur } I \\\\\n\\hline\nu^n \\; (n \\in \\mathbb{Z}^*) & n\\, u\'\\, u^{n-1} & u(x) \\neq 0 \\text{ si } n < 0 \\\\\n\\hline\n\\dfrac{1}{u} & -\\dfrac{u\'}{u^2} & u(x) \\neq 0 \\\\\n\\hline\n\\sqrt{u} & \\dfrac{u\'}{2\\sqrt{u}} & u(x) > 0 \\\\\n\\hline\ne^{u} & u\'\\, e^{u} & \\text{Aucune} \\\\\n\\hline\n\\ln(u) & \\dfrac{u\'}{u} & u(x) > 0 \\text{ (voir ch. 6)} \\\\\n\\hline\n\\cos(u) & -u\'\\, \\sin(u) & \\text{Aucune} \\\\\n\\hline\n\\sin(u) & u\'\\, \\cos(u) & \\text{Aucune} \\\\\n\\hline\n\\end{array}\n$$'
            },
            {
              type: 'definition',
              title: 'Définition — Dérivée seconde f\'\'',
              content: 'Si $f$ est dérivable sur un intervalle $I$ et si sa fonction dérivée $f\'$ est elle-même dérivable sur $I$, on dit que $f$ est **deux fois dérivable** sur $I$, et l’on note $f\'\' = (f\')\'$ sa **dérivée seconde**.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Calculs de dérivées composées et dérivée seconde',
              statement: 'Calculer la dérivée des fonctions suivantes sur leur domaine de dérivabilité :\n1. $f(x) = e^{-x^2/2}$ sur $\\mathbb{R}$, puis calculer $f\'\'(x)$.\n2. $g(x) = \\sqrt{x^2 + 4}$ sur $\\mathbb{R}$.\n3. $h(x) = (3x - 2)^5$ sur $\\mathbb{R}$.',
              solution: '1. On écrit $f = e^u$ avec $u(x) = -\\frac{x^2}{2}$, dérivable sur $\\mathbb{R}$ de dérivée $u\'(x) = -x$. Ainsi :\n\n$$\nf\'(x) = -x\\, e^{-x^2/2}.\n$$\n\nPour la dérivée seconde, on applique la règle du produit à $(-x) \\times e^{-x^2/2}$ :\n\n$$\nf\'\'(x) = (-1)\\, e^{-x^2/2} + (-x)(-x\\, e^{-x^2/2}) = (x^2 - 1)\\, e^{-x^2/2}.\n$$\n\n2. Comme $u(x) = x^2 + 4 \\ge 4 > 0$ pour tout $x \\in \\mathbb{R}$, $g = \\sqrt{u}$ est dérivable sur $\\mathbb{R}$ et :\n\n$$\ng\'(x) = \\frac{2x}{2\\sqrt{x^2 + 4}} = \\frac{x}{\\sqrt{x^2 + 4}}.\n$$\n\n3. Avec $u(x) = 3x - 2$ ($u\'(x) = 3$) et $n = 5$ :\n\n$$\nh\'(x) = 5 \\times 3 \\times (3x - 2)^4 = 15(3x - 2)^4.\n$$'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — L’oubli de la dérivée intérieure u\'(x)',
              content: 'L’erreur la plus fréquente en dérivation composée consiste à écrire $(e^{u})\' = e^{u}$ ou $((3x-2)^5)\' = 5(3x-2)^4$ en oubliant le facteur multiplicatif $u\'(x)$ ! Autre piège : pour $\\sqrt{u(x)}$, la dérivabilité exige **$u(x) > 0$ strictement** (si $u(a) = 0$ avec $u\'(a) \\neq 0$, la courbe admet une tangente verticale en $a$ et n’y est pas dérivable).'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Convexité, concavité, tangentes et points d’inflexion',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Fonction convexe et fonction concave (approche géométrique et algébrique)',
              content: 'Soit $f$ une fonction définie sur un intervalle $I$, de courbe représentative $\\mathcal{C}_f$.\n\n- On dit que $f$ est **convexe** sur $I$ si, pour tous points $A$ et $B$ de $\\mathcal{C}_f$, la corde $[AB]$ est située **au-dessus** de l’arc de courbe $\\mathcal{C}_f$ reliant $A$ à $B$. Algébriquement :\n\n$$\n\\forall (a, b) \\in I^2, \\quad \\forall t \\in [0; 1], \\quad f\\big((1-t)a + tb\\big) \\le (1-t)f(a) + t f(b).\n$$\n\n- On dit que $f$ est **concave** sur $I$ si toute corde $[AB]$ est située **en dessous** de $\\mathcal{C}_f$, ce qui équivaut à dire que $-f$ est convexe sur $I$ :\n\n$$\n\\forall (a, b) \\in I^2, \\quad \\forall t \\in [0; 1], \\quad f\\big((1-t)a + tb\\big) \\ge (1-t)f(a) + t f(b).\n$$'
            },
            {
              type: 'theorem',
              title: 'Théorème — Caractérisations analytiques de la convexité (dérivée première et dérivée seconde)',
              badge: 'Exigible',
              content: '1. Soit $f$ une fonction **dérivable** sur un intervalle $I$. Les trois propriétés suivantes sont **équivalentes** :\n   - $f$ est **convexe** sur $I$ ;\n   - la courbe $\\mathcal{C}_f$ est entièrement située **au-dessus de chacune de ses tangentes** sur $I$, c’est-à-dire :\n\n$$\n\\forall (x, a) \\in I^2, \\quad f(x) \\ge f(a) + f\'(a)(x - a) ;\n$$\n\n   - la fonction dérivée $f\'$ est **croissante** sur $I$.\n\n2. Si $f$ est **deux fois dérivable** sur $I$, alors :\n   - $f$ est **convexe** sur $I \\iff \\forall x \\in I,\\; f\'\'(x) \\ge 0$ ;\n   - $f$ est **concave** sur $I \\iff \\forall x \\in I,\\; f\'\'(x) \\le 0$.\n\n*(Fonctions de référence : $x \\mapsto x^2$ et $\\exp$ sont convexes sur $\\mathbb{R}$ ; $x \\mapsto \\sqrt{x}$ et $\\ln$ sont concaves sur $]0; +\\infty[$ ; $x \\mapsto x^3$ est concave sur $]-\\infty; 0]$ et convexe sur $[0; +\\infty[$.)*'
            },
            {
              type: 'definition',
              title: 'Définition & Caractérisation — Point d’inflexion',
              content: 'Soit $f$ une fonction dérivable sur un intervalle ouvert $I$ et $a \\in I$. On dit que le point $A\\big(a; f(a)\\big)$ est un **point d’inflexion** de $\\mathcal{C}_f$ si la courbe **traverse sa tangente** en $A$ (elle change de position relative par rapport à cette tangente, passant de concave à convexe ou de convexe à concave).\n\n**Caractérisation par $f\'\'$** : si $f$ est deux fois dérivable sur $I$, alors $A\\big(a; f(a)\\big)$ est un point d’inflexion si et seulement si **$f\'\'$ s’annule en $a$ en changeant de signe**.'
            },
            {
              type: 'svg',
              title: 'Figure — Géométrie de la convexité (corde au-dessus, tangente en dessous) et point d’inflexion',
              caption: 'À gauche : fonction convexe (corde verte au-dessus, tangente rouge en dessous). À droite : en un point d’inflexion I, la courbe traverse sa tangente.',
              svg: '<svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg"><rect width="420" height="190" fill="#F8FAFC" rx="8"/><text x="105" y="20" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#1E3A8A" text-anchor="middle">Fonction convexe (f\'\' ≥ 0)</text><path d="M 30 45 Q 105 180 180 45" fill="none" stroke="#1D4ED8" stroke-width="2.4"/><line x1="48" y1="73" x2="162" y2="73" stroke="#0F766E" stroke-width="1.8"/><circle cx="48" cy="73" r="3.5" fill="#0F766E"/><circle cx="162" cy="73" r="3.5" fill="#0F766E"/><text x="105" y="66" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#0F766E" text-anchor="middle">Corde [AB]</text><line x1="40" y1="138" x2="170" y2="112" stroke="#DC2626" stroke-width="1.8"/><circle cx="115" cy="112" r="3.5" fill="#DC2626" opacity="0"/><circle cx="122" cy="122" r="3.5" fill="#DC2626"/><text x="112" y="155" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#DC2626" text-anchor="middle">Tangente en dessous</text><line x1="210" y1="15" x2="210" y2="175" stroke="#CBD5E1" stroke-dasharray="4,3"/><text x="315" y="20" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#1E3A8A" text-anchor="middle">Point d’inflexion (f\'\' change de signe)</text><path d="M 235 155 C 255 85, 290 95, 315 95 C 340 95, 375 105, 395 35" fill="none" stroke="#1D4ED8" stroke-width="2.4"/><line x1="255" y1="115" x2="375" y2="75" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="5,3"/><circle cx="315" cy="95" r="4.5" fill="#B45309"/><text x="322" y="88" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#B45309">I</text><text x="262" y="140" font-family="system-ui, sans-serif" font-size="10" fill="#475569">Concave</text><text x="348" y="64" font-family="system-ui, sans-serif" font-size="10" fill="#475569">Convexe</text></svg>'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — f\'\'(a) = 0 ne suffit PAS !',
              content: 'L’annulation de la dérivée seconde $f\'\'(a) = 0$ est une condition **nécessaire** mais **non suffisante** pour avoir un point d’inflexion ! Contre-exemple canonique : $f(x) = x^4$. On a $f\'\'(x) = 12x^2$, donc $f\'\'(0) = 0$, mais $f\'\'(x) \\ge 0$ partout : $f\'\'$ ne change pas de signe en $0$, $f$ reste convexe sur $\\mathbb{R}$ tout entier et l’origine n’est **pas** un point d’inflexion.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Variations, convexité et point d’inflexion de f(x) = (x + 1)e^{-x}',
              statement: 'Étudier les variations, la convexité et les points d’inflexion éventuels de $f(x) = (x+1)e^{-x}$ sur $\\mathbb{R}$, puis déterminer l’équation de la tangente au point d’inflexion.',
              solution: 'La fonction $f$ est deux fois dérivable sur $\\mathbb{R}$ comme produit de fonctions qui le sont :\n\n$$\nf\'(x) = 1 \\cdot e^{-x} + (x+1)(-e^{-x}) = -x\\, e^{-x},\n$$\n\n$$\nf\'\'(x) = -1 \\cdot e^{-x} + (-x)(-e^{-x}) = (x - 1)\\, e^{-x}.\n$$\n\nComme $e^{-x} > 0$ sur $\\mathbb{R}$ :\n- $f\'(x)$ est du signe de $-x$ : $f$ est croissante sur $]-\\infty; 0]$ et décroissante sur $[0; +\\infty[$, avec maximum $f(0) = 1$, $\\lim_{-\\infty} f = -\\infty$ et $\\lim_{+\\infty} f = 0$ (croissances comparées).\n- $f\'\'(x)$ est du signe de $x - 1$ : $f$ est **concave** sur $]-\\infty; 1]$ et **convexe** sur $[1; +\\infty[$.\n- Puisque $f\'\'$ s’annule en $x = 1$ **en changeant de signe**, le point $I\\big(1; \\frac{2}{e}\\big)$ est l’unique **point d’inflexion** de $\\mathcal{C}_f$.\n\nÉquation de la tangente en $I$ ($f(1) = \\frac{2}{e}$ et $f\'(1) = -\\frac{1}{e}$) :\n\n$$\ny = f(1) + f\'(1)(x - 1) = \\frac{2}{e} - \\frac{1}{e}(x - 1) = -\\frac{1}{e}x + \\frac{3}{e}.\n$$'
            },
            {
              type: 'variation',
              title: 'Tableau complet — Variations et convexité de f(x) = (x + 1)e⁻ˣ',
              x: ['-\\infty', '0', '1', '+\\infty'],
              rows: [
                { label: "$f'(x)$", type: 'sign', values: ['+', '0', '-', '', '-'] },
                {
                  label: '$f(x)$',
                  type: 'var',
                  points: [
                    { pos: 'bottom', val: '$-\\infty$' },
                    { pos: 'top', val: '$1$' },
                    { pos: 'mid', val: '$\\frac{2}{e}$' },
                    { pos: 'bottom', val: '$0$' }
                  ]
                },
                { label: "$f''(x)$", type: 'sign', values: ['-', '', '-', '0', '+'] }
              ]
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Inégalités de convexité classiques',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Les trois inégalités de convexité incontournables',
              badge: 'Exigible',
              content: '1. **Exponentielle (convexité)** : pour tout $x \\in \\mathbb{R}$,\n\n$$\ne^x \\ge 1 + x \\qquad (\\text{avec égalité uniquement pour } x = 0).\n$$\n\n2. **Logarithme (concavité)** : pour tout $x > -1$,\n\n$$\n\\ln(1 + x) \\le x \\qquad (\\text{et équivalemment } \\forall t > 0,\\; \\ln(t) \\le t - 1).\n$$\n\n3. **Sinus (concavité sur $[0; \\frac{\\pi}{2}]$)** : pour tout $x \\in \\left[0; \\frac{\\pi}{2}\\right]$,\n\n$$\n\\frac{2}{\\pi} x \\le \\sin(x) \\le x.\n$$'
            },
            {
              type: 'proof',
              title: 'Démonstrations — Preuves géométriques par tangentes et cordes',
              exigible: true,
              content: '1. Soit $f(x) = e^x$. On a $f\'\'(x) = e^x > 0$ sur $\\mathbb{R}$, donc $f$ est **convexe** sur $\\mathbb{R}$. Sa courbe est entièrement située **au-dessus** de sa tangente au point d’abscisse $0$, d’équation $y = f(0) + f\'(0)(x - 0) = 1 + x$. Donc $\\forall x \\in \\mathbb{R},\\; e^x \\ge 1 + x$.\n\n2. Soit $g(x) = \\ln(1 + x)$ sur $]-1; +\\infty[$. On a $g\'(x) = \\frac{1}{1+x}$ et $g\'\'(x) = -\\frac{1}{(1+x)^2} < 0$, donc $g$ est **concave** sur $]-1; +\\infty[$. Sa courbe est **en dessous** de sa tangente en $0$, d’équation $y = g(0) + g\'(0)x = 0 + 1 \\cdot x = x$, d’où $\\forall x > -1,\\; \\ln(1+x) \\le x$.\n\n3. Sur $\\left[0; \\frac{\\pi}{2}\\right]$, la fonction $h(x) = \\sin(x)$ vérifie $h\'\'(x) = -\\sin(x) \\le 0$, donc elle est **concave**.\n   - Sa courbe est **en dessous** de sa tangente en $0$ ($y = \\sin(0) + \\cos(0)x = x$), donc $\\sin(x) \\le x$.\n   - Sa courbe est **au-dessus** de la corde reliant $O(0; 0)$ à $A\\big(\\frac{\\pi}{2}; 1\\big)$, d’équation $y = \\frac{2}{\\pi}x$, donc $\\frac{2}{\\pi}x \\le \\sin(x)$.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa) — Inégalité de Jensen et IAG',
              content: 'En CPGE, la définition de la convexité s’étend par récurrence à toute combinaison convexe (barycentre à poids positifs $\\lambda_1, \\dots, \\lambda_n \\ge 0$ de somme $1$) : c’est l’**inégalité de Jensen** :\n\n$$\nf\\left(\\sum_{i=1}^{n} \\lambda_i x_i\\right) \\le \\sum_{i=1}^{n} \\lambda_i f(x_i).\n$$\n\nAppliquée à la fonction concave $\\ln$ avec des poids égaux $\\lambda_i = \\frac{1}{n}$ et des réels $x_1, \\dots, x_n > 0$, elle donne en une ligne la célèbre **inégalité arithmético-géométrique (IAG)** :\n\n$$\n\\ln\\left(\\frac{x_1 + \\dots + x_n}{n}\\right) \\ge \\frac{1}{n}\\sum_{i=1}^{n} \\ln(x_i) = \\ln\\left(\\sqrt[n]{x_1 \\cdots x_n}\\right) \\implies \\sqrt[n]{x_1 \\cdots x_n} \\le \\frac{x_1 + \\dots + x_n}{n}.\n$$'
            }
          ]
        }
      ],
      summary: [
        'Dérivée composée : $(v \\circ u)\' = u\' \\times (v\' \\circ u)$ (ne jamais oublier le facteur $u\'$).',
        'Pour $f$ deux fois dérivable sur $I$ : $f$ convexe $\\iff f\'$ croissante $\\iff f\'\' \\ge 0 \\iff \\mathcal{C}_f$ au-dessus de ses tangentes (et sous ses cordes).',
        'Point d’inflexion en $a \\iff f\'\'$ s’annule en $a$ **en changeant de signe** ($f\'\'(a) = 0$ seul ne suffit pas : voir $x^4$).',
        'Inégalités de convexité exigibles : $e^x \\ge 1 + x$ sur $\\mathbb{R}$, $\\ln(1+x) \\le x$ sur $]-1; +\\infty[$, $\\frac{2}{\\pi}x \\le \\sin x \\le x$ sur $[0; \\frac{\\pi}{2}]$.'
      ]
    },
    {
      id: 'tle-6',
      level: 'tle-spe',
      number: 6,
      title: 'Fonction logarithme népérien (ln)',
      subtitle: 'Définition comme réciproque de exp, propriétés algébriques démontrées, dérivée (ln u)\' = u\'/u, limites, croissances comparées et étude complète',
      duration: '4h00 d’étude',
      prerequisites: [
        'Fonction exponentielle (Première)',
        'Corollaire du TVI / Théorème de la bijection (Chapitre 4)',
        'Dérivation composée et convexité (Chapitre 5)',
        'Croissances comparées avec l’exponentielle (Chapitre 3)'
      ],
      objectives: [
        'Définir rigoureusement $\\ln$ comme fonction réciproque de $\\exp$ sur $]0; +\\infty[$',
        'Démontrer et manipuler sans erreur toutes les propriétés algébriques de $\\ln$ (produit, quotient, puissance, racine)',
        'Maîtriser la dérivée $(\\ln u)\' = \\frac{u\'}{u}$, les variations, la concavité et les limites aux bornes',
        'Démontrer les croissances comparées $\\lim_{x \\to +\\infty} \\frac{\\ln x}{x^n} = 0$ et résoudre équations/inéquations logarithmiques'
      ],
      agregIntro: 'Inventé par John Napier pour transformer les produits en sommes, le logarithme népérien est l’exact miroir de la fonction exponentielle. Il joue un rôle triple dans le programme de Terminale : il permet de résoudre algébriquement les équations où l’inconnue figure en exposant (seuils de suites géométriques ou loi binomiale), fournit la primitive manquante de $x \\mapsto \\frac{1}{x}$, et achève l’échelle des croissances comparées : $\\ln x \\ll x^n \\ll e^x$ en $+\\infty$.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Définition et propriétés algébriques fondamentales',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Construction de ln comme réciproque de exp',
              content: 'La fonction exponentielle $\\exp : \\mathbb{R} \\to ]0; +\\infty[$ est continue, strictement croissante sur $\\mathbb{R}$, avec $\\lim_{x \\to -\\infty} e^x = 0$ et $\\lim_{x \\to +\\infty} e^x = +\\infty$.\n\nD’après le corollaire du TVI (théorème de la bijection), pour tout réel strictement positif $x \\in ]0; +\\infty[$, l’équation $e^y = x$ admet une **unique** solution $y \\in \\mathbb{R}$. On appelle cette solution le **logarithme népérien** de $x$, noté $\\ln(x)$.\n\nPar définition, la fonction $\\ln$ est définie sur $]0; +\\infty[$ à valeurs dans $\\mathbb{R}$ et vérifie :\n\n$$\n\\forall x > 0, \\; \\forall y \\in \\mathbb{R}, \\quad y = \\ln(x) \\iff x = e^y.\n$$\n\n**Conséquences immédiates** :\n- $\\ln(1) = 0$ (car $e^0 = 1$) et $\\ln(e) = 1$ (car $e^1 = e$) ;\n- $\\forall x > 0,\\; e^{\\ln(x)} = x$ et $\\forall y \\in \\mathbb{R},\\; \\ln(e^y) = y$ ;\n- Dans un repère orthonormé, les courbes $\\mathcal{C}_{\\exp}$ et $\\mathcal{C}_{\\ln}$ sont **symétriques par rapport à la première bissectrice** d’équation $y = x$.'
            },
            {
              type: 'svg',
              title: 'Figure — Symétrie des courbes de exp et ln par rapport à la droite y = x',
              caption: 'Tout point (a, b) de y = exp(x) a pour symétrique (b, a) sur y = ln(x) : par exemple (0, 1) ↔ (1, 0) et (1, e) ↔ (e, 1).',
              svg: '<svg viewBox="0 0 380 230" xmlns="http://www.w3.org/2000/svg"><rect width="380" height="230" fill="#F8FAFC" rx="8"/><line x1="20" y1="150" x2="360" y2="150" stroke="#94A3B8" stroke-width="1.2"/><line x1="120" y1="15" x2="120" y2="218" stroke="#94A3B8" stroke-width="1.2"/><line x1="55" y1="215" x2="255" y2="15" stroke="#64748B" stroke-width="1.3" stroke-dasharray="5,4"/><text x="258" y="28" font-family="system-ui, sans-serif" font-size="11" fill="#475569">y = x</text><path d="M 28 148 C 75 147, 102 142, 120 124 C 138 106, 152 72, 166 18" fill="none" stroke="#DC2626" stroke-width="2.3"/><path d="M 122 215 C 127 175, 136 160, 146 150 C 175 123, 240 105, 345 94" fill="none" stroke="#1D4ED8" stroke-width="2.3"/><circle cx="120" cy="124" r="3.5" fill="#DC2626"/><text x="95" y="122" font-family="system-ui, sans-serif" font-size="10" fill="#DC2626">(0, 1)</text><circle cx="146" cy="150" r="3.5" fill="#1D4ED8"/><text x="148" y="165" font-family="system-ui, sans-serif" font-size="10" fill="#1D4ED8">(1, 0)</text><line x1="120" y1="124" x2="146" y2="150" stroke="#B45309" stroke-width="1" stroke-dasharray="3,2"/><text x="172" y="34" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#DC2626">y = eˣ</text><text x="295" y="86" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#1D4ED8">y = ln(x)</text></svg>'
            },
            {
              type: 'theorem',
              title: 'Théorème — Relation fonctionnelle et propriétés algébriques de ln',
              badge: 'Exigible',
              content: 'Pour tous réels strictement positifs $a > 0$ et $b > 0$, et tout entier relatif $n \\in \\mathbb{Z}$ :\n\n$$\n\\begin{aligned}\n\\ln(a \\times b) &= \\ln(a) + \\ln(b), & \\ln\\left(\\frac{1}{a}\\right) &= -\\ln(a), \\\\\n\\ln\\left(\\frac{a}{b}\\right) &= \\ln(a) - \\ln(b), & \\ln(a^n) &= n\\,\\ln(a), \\\\\n\\ln(\\sqrt{a}) &= \\frac{1}{2}\\ln(a).\n\\end{aligned}\n$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Propriétés algébriques du logarithme népérien',
              exigible: true,
              content: 'Soient $a > 0$ et $b > 0$. Utilisons la propriété fondamentale de l’exponentielle ($e^{x+y} = e^x e^y$) et son injectivité ($e^u = e^v \\implies u = v$) :\n\n1. **Produit** : $e^{\\ln(ab)} = ab = e^{\\ln a} \\times e^{\\ln b} = e^{\\ln a + \\ln b}$. Par injectivité de $\\exp$, on conclut $\\ln(ab) = \\ln(a) + \\ln(b)$.\n2. **Inverse** : $\\ln(a) + \\ln\\left(\\frac{1}{a}\\right) = \\ln\\left(a \\times \\frac{1}{a}\\right) = \\ln(1) = 0$, donc $\\ln\\left(\\frac{1}{a}\\right) = -\\ln(a)$.\n3. **Quotient** : $\\ln\\left(\\frac{a}{b}\\right) = \\ln\\left(a \\times \\frac{1}{b}\\right) = \\ln(a) + \\ln\\left(\\frac{1}{b}\\right) = \\ln(a) - \\ln(b)$.\n4. **Puissance entière** : pour $n \\in \\mathbb{N}$, on prouve $\\ln(a^n) = n\\ln(a)$ par récurrence immédiate (initialisation $\\ln(1) = 0$ ; hérédité $\\ln(a^{n+1}) = \\ln(a^n \\cdot a) = n\\ln a + \\ln a = (n+1)\\ln a$). Pour $n < 0$, on pose $m = -n > 0$ : $\\ln(a^n) = \\ln(1/a^m) = -\\ln(a^m) = -m\\ln(a) = n\\ln(a)$.\n5. **Racine carrée** : comme $(\\sqrt{a})^2 = a$, on a $2\\ln(\\sqrt{a}) = \\ln(a)$, d’où $\\ln(\\sqrt{a}) = \\frac{1}{2}\\ln(a)$.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Dérivée, variations, limites et croissances comparées',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Dérivabilité, dérivée de ln et de ln(u), concavité',
              badge: 'Exigible',
              content: '1. La fonction $\\ln$ est dérivable (et donc continue) sur $]0; +\\infty[$ et pour tout $x > 0$ :\n\n$$\n\\ln\'(x) = \\frac{1}{x} > 0.\n$$\n\n2. La fonction $\\ln$ est donc **strictement croissante** sur $]0; +\\infty[$ et **strictement concave** sur $]0; +\\infty[$ (puisque $\\ln\'\'(x) = -\\frac{1}{x^2} < 0$).\n3. **Dérivée composée** : si $u$ est dérivable et **strictement positive** sur un intervalle $I$, alors $\\ln(u)$ est dérivable sur $I$ et :\n\n$$\n(\\ln u)\' = \\frac{u\'}{u}.\n$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Calcul de la dérivée de ln (en admettant sa dérivabilité)',
              exigible: true,
              content: 'Pour tout $x > 0$, posons $g(x) = e^{\\ln(x)}$. D’une part, par définition de $\\ln$, $g(x) = x$, donc $g\'(x) = 1$.\n\nD’autre part, par dérivation de la fonction composée $e^u$ avec $u(x) = \\ln(x)$, on obtient :\n\n$$\ng\'(x) = \\ln\'(x) \\times e^{\\ln(x)} = \\ln\'(x) \\times x.\n$$\n\nEn égalisant les deux expressions, on a $x \\cdot \\ln\'(x) = 1$, d’où pour tout $x > 0$ :\n\n$$\n\\ln\'(x) = \\frac{1}{x}.\n$$'
            },
            {
              type: 'theorem',
              title: 'Théorème — Limites aux bornes et croissances comparées avec ln',
              badge: 'Exigible',
              content: '1. **Limites aux bornes** :\n\n$$\n\\lim_{x \\to +\\infty} \\ln(x) = +\\infty \\qquad \\text{et} \\qquad \\lim_{\\substack{x \\to 0 \\\\ x > 0}} \\ln(x) = -\\infty.\n$$\n\n*(L’axe des ordonnées $x = 0$ est asymptote verticale à $\\mathcal{C}_{\\ln}$.)*\n\n2. **Croissances comparées** : pour tout entier $n \\in \\mathbb{N}^*$,\n\n$$\n\\lim_{x \\to +\\infty} \\frac{\\ln(x)}{x^n} = 0 \\qquad \\text{et} \\qquad \\lim_{\\substack{x \\to 0 \\\\ x > 0}} x^n \\ln(x) = 0.\n$$\n\n3. **Limite remarquable en $0$** (taux d’accroissement en $1$) :\n\n$$\n\\lim_{x \\to 0} \\frac{\\ln(1 + x)}{x} = \\ln\'(1) = 1.\n$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Limites aux bornes et croissances comparées de ln',
              exigible: true,
              content: '**1. Limite en $+\\infty$** : soit $A \\in \\mathbb{R}$. Pour tout $x > e^A$, la stricte croissance de $\\ln$ donne $\\ln(x) > \\ln(e^A) = A$. Donc $\\lim_{x \\to +\\infty} \\ln(x) = +\\infty$.\n\n**2. Limite en $0^+$** : posons $X = \\frac{1}{x}$. Quand $x \\to 0^+$, $X \\to +\\infty$ et $\\ln(x) = \\ln(1/X) = -\\ln(X) \\to -\\infty$.\n\n**3. Croissance comparée en $+\\infty$** : soit $n \\in \\mathbb{N}^*$. Posons $X = \\ln(x)$ (donc $x = e^X$). Quand $x \\to +\\infty$, on a $X \\to +\\infty$ et :\n\n$$\n\\frac{\\ln(x)}{x^n} = \\frac{X}{(e^X)^n} = \\frac{X}{e^{nX}} = \\frac{1}{n} \\cdot \\frac{nX}{e^{nX}}.\n$$\n\nEn posant $Y = nX \\to +\\infty$, on sait par croissance comparée de l’exponentielle (ch. 3) que $\\lim_{Y \\to +\\infty} \\frac{Y}{e^Y} = 0$. Par produit et composition, $\\lim_{x \\to +\\infty} \\frac{\\ln(x)}{x^n} = 0$.\n\n**4. Croissance comparée en $0^+$** : en posant $X = \\frac{1}{x} \\to +\\infty$ quand $x \\to 0^+$, on obtient :\n\n$$\nx^n \\ln(x) = \\frac{1}{X^n} \\ln\\left(\\frac{1}{X}\\right) = -\\frac{\\ln(X)}{X^n} \\xrightarrow[X \\to +\\infty]{} 0.\n$$'
            },
            {
              type: 'variation',
              title: 'Tableau de variations — Fonction logarithme népérien sur ]0 ; +∞[',
              x: ['0', '1', 'e', '+\\infty'],
              rows: [
                { label: "$\\ln'(x) = \\frac{1}{x}$", type: 'sign', values: ['+', '', '+', '', '+'] },
                {
                  label: '$\\ln(x)$',
                  type: 'var',
                  points: [
                    { pos: 'bottom', doubleBar: true, rightPos: 'bottom', rightVal: '$-\\infty$', val: '$-\\infty$' },
                    { pos: 'low', val: '$0$' },
                    { pos: 'high', val: '$1$' },
                    { pos: 'top', val: '$+\\infty$' }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Équations, inéquations et étude de fonctions logarithmiques',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Résolution d’équations et d’inéquations avec ln',
              content: 'Par stricte croissance (et bijectivité) de $\\ln$ sur $]0; +\\infty[$, pour tous $a > 0$ et $b > 0$ :\n\n$$\n\\ln(a) = \\ln(b) \\iff a = b, \\qquad \\ln(a) < \\ln(b) \\iff a < b, \\qquad \\ln(a) > 0 \\iff a > 1.\n$$\n\n**Réflexe domaine** : avant toute transformation algébrique, déterminer l’**ensemble de validité** (tous les arguments de $\\ln$ dans l’équation initiale doivent être **strictement positifs** !).'
            },
            {
              type: 'example',
              title: 'Exemple résolu 1 — Équation logarithmique et recherche de seuil géométrique',
              statement: '1. Résoudre dans $\\mathbb{R}$ l’équation $\\ln(x + 2) + \\ln(x - 1) = \\ln(4)$.\n2. Déterminer le plus petit entier naturel $n$ tel que $0{,}85^n < 0{,}01$.',
              solution: '1. **Domaine de validité** : il faut simultanément $x + 2 > 0$ et $x - 1 > 0$, soit $x > 1$. On travaille donc sur $D = ]1; +\\infty[$. Sur $D$ :\n\n$$\n\\begin{aligned}\n\\ln(x + 2) + \\ln(x - 1) = \\ln(4) &\\iff \\ln\\big((x + 2)(x - 1)\\big) = \\ln(4) \\\\\n&\\iff (x + 2)(x - 1) = 4 \\\\\n&\\iff x^2 + x - 6 = 0 \\iff (x - 2)(x + 3) = 0.\n\\end{aligned}\n$$\n\nLes racines sont $x = 2$ et $x = -3$. Or $-3 \\notin ]1; +\\infty[$ est rejeté, tandis que $2 \\in D$. Ainsi $\\mathcal{S} = \\{2\\}$.\n\n2. Comme $0{,}85^n > 0$ et $0{,}01 > 0$, on applique la fonction $\\ln$ strictement croissante :\n\n$$\n0{,}85^n < 0{,}01 \\iff n\\,\\ln(0{,}85) < \\ln(0{,}01).\n$$\n\n**Attention au signe** : puisque $0 < 0{,}85 < 1$, on a **$\\ln(0{,}85) < 0$** ! Diviser par un nombre négatif **inverse le sens de l’inégalité** :\n\n$$\nn > \\frac{\\ln(0{,}01)}{\\ln(0{,}85)} \\approx \\frac{-4{,}6052}{-0{,}1625} \\approx 28{,}34.\n$$\n\nLe plus petit entier naturel vérifiant l’inégalité est donc $n = 29$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu 2 — Étude complète de f(x) = (ln x) / x sur ]0 ; +∞[',
              statement: 'Étudier les limites, les variations et l’extremum de $f(x) = \\frac{\\ln(x)}{x}$ sur $]0; +\\infty[$, puis en déduire lequel des deux nombres $e^\\pi$ et $\\pi^e$ est le plus grand.',
              solution: '- **Limites** : en $0^+$, $\\ln(x) \\to -\\infty$ et $\\frac{1}{x} \\to +\\infty$, donc par produit $\\lim_{x \\to 0^+} f(x) = -\\infty$ (asymptote verticale $x = 0$). En $+\\infty$, par croissance comparée, $\\lim_{x \\to +\\infty} f(x) = 0$ (asymptote horizontale $y = 0$).\n- **Dérivée** : $f$ est dérivable sur $]0; +\\infty[$ comme quotient de fonctions dérivables à dénominateur non nul :\n\n$$\nf\'(x) = \\frac{\\frac{1}{x} \\cdot x - \\ln(x) \\cdot 1}{x^2} = \\frac{1 - \\ln(x)}{x^2}.\n$$\n\nComme $x^2 > 0$, $f\'(x)$ est du signe de $1 - \\ln(x)$, qui s’annule en $x = e$, est strictement positif sur $]0; e[$ et strictement négatif sur $]e; +\\infty[$.\n- **Maximum global** : $f$ atteint son maximum strict en $x = e$, valant $f(e) = \\frac{1}{e}$.\n- **Comparaison célèbre $e^\\pi$ vs $\\pi^e$** : comme $\\pi \\approx 3{,}1416 > e \\approx 2{,}7183$, la stricte décroissance de $f$ sur $[e; +\\infty[$ donne :\n\n$$\nf(e) > f(\\pi) \\implies \\frac{\\ln(e)}{e} > \\frac{\\ln(\\pi)}{\\pi} \\implies \\pi\\ln(e) > e\\ln(\\pi) \\implies \\ln(e^\\pi) > \\ln(\\pi^e) \\implies e^\\pi > \\pi^e.\n$$'
            },
            {
              type: 'variation',
              title: 'Tableau de variations — f(x) = (ln x) / x sur ]0 ; +∞[',
              x: ['0', 'e', '+\\infty'],
              rows: [
                { label: "$f'(x)$", type: 'sign', values: ['+', '0', '-'] },
                {
                  label: '$f(x)$',
                  type: 'var',
                  points: [
                    { pos: 'bottom', doubleBar: true, rightVal: '$-\\infty$', val: '$-\\infty$' },
                    { pos: 'top', val: '$\\frac{1}{e}$' },
                    { pos: 'bottom', val: '$0$' }
                  ]
                }
              ]
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Les 4 erreurs fatales sur ln',
              content: '1. **Diviser par $\\ln(q) < 0$ sans inverser le sens de l’inégalité** lorsque $0 < q < 1$ (erreur n°1 des recherches de seuil au Bac !).\n2. **Écrire $\\ln(x^2) = 2\\ln(x)$ sans précaution** : pour $x \\neq 0$, la formule exacte est $\\ln(x^2) = 2\\ln|x|$ ($\\ln(x^2)$ est défini sur $\\mathbb{R}^*$, alors que $\\ln(x)$ ne l’est que sur $]0; +\\infty[$).\n3. **Inventer $\\ln(a + b) = \\ln(a) + \\ln(b)$** : c’est archi-faux ! Le logarithme d’une somme ne se développe pas.\n4. **Oublier le domaine initial** : résoudre $\\ln(x+2) + \\ln(x-1) = \\ln(4)$ en passant directement à $(x+2)(x-1) = 4$ fait apparaître la fausse solution $x = -3$.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa) — Logarithme en base a et développement limité',
              content: 'Pour toute base $a > 0$ ($a \\neq 1$), le **logarithme en base $a$** est défini par $\\log_a(x) = \\frac{\\ln(x)}{\\ln(a)}$ (notamment $\\log_{10}$ en physique-chimie pour le pH et les décibels, et $\\log_2$ en informatique pour la complexité des algorithmes de dichotomie et tri).\n\nEn CPGE, l’inégalité $\\ln(1+x) \\le x$ est le premier étage du **développement limité** au voisinage de $0$ :\n\n$$\n\\ln(1 + x) = x - \\frac{x^2}{2} + \\frac{x^3}{3} - \\dots + (-1)^{n-1}\\frac{x^n}{n} + o(x^n),\n$$\n\net la croissance lente de $\\ln(n)$ gouverne la divergence de la **série harmonique** : $\\sum_{k=1}^{n} \\frac{1}{k} = \\ln(n) + \\gamma + o(1)$, où $\\gamma \\approx 0{,}5772$ est la constante d’Euler.'
            }
          ]
        }
      ],
      summary: [
        'Définition : pour $x > 0$ et $y \\in \\mathbb{R}$, $y = \\ln(x) \\iff x = e^y$. Valeurs clés : $\\ln(1) = 0$, $\\ln(e) = 1$, $\\ln(x) < 0$ sur $]0; 1[$, $\\ln(x) > 0$ sur $]1; +\\infty[$.',
        'Algèbre : $\\ln(ab) = \\ln a + \\ln b$, $\\ln(a/b) = \\ln a - \\ln b$, $\\ln(a^n) = n\\ln a$, $\\ln(\\sqrt{a}) = \\frac{1}{2}\\ln a$.',
        'Analyse : $(\\ln x)\' = \\frac{1}{x}$, $(\\ln u)\' = \\frac{u\'}{u}$ ($u > 0$), $\\ln$ strictement croissante et concave sur $]0; +\\infty[$.',
        'Limites et croissances comparées (preuves exigibles) : $\\lim_{0^+} \\ln x = -\\infty$, $\\lim_{+\\infty} \\ln x = +\\infty$, $\\lim_{+\\infty} \\frac{\\ln x}{x^n} = 0$, $\\lim_{0^+} x^n \\ln x = 0$, $\\lim_{0} \\frac{\\ln(1+x)}{x} = 1$.'
      ]
    },
    {
      id: 'tle-7',
      level: 'tle-spe',
      number: 7,
      title: 'Fonctions trigonométriques (sin et cos)',
      subtitle: 'Parité, périodicité, dérivées, limites remarquables (sin x)/x, équations/inéquations trigonométriques et étude sur un intervalle réduit',
      duration: '3h30 d’étude',
      prerequisites: [
        'Cercle trigonométrique, mesure en radians et valeurs remarquables (Seconde et Première)',
        'Formules d’addition et de duplication (Première)',
        'Dérivation composée et théorème des gendarmes (Chapitres 3 et 5)'
      ],
      objectives: [
        'Exploiter parité, imparité et périodicité pour réduire rigoureusement l’intervalle d’étude d’une fonction trigonométrique',
        'Démontrer la limite remarquable $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$ et maîtriser les dérivées des fonctions trigonométriques composées',
        'Résoudre complètement les équations et inéquations trigonométriques dans $\\mathbb{R}$ et sur un intervalle imposé',
        'Mener l’étude complète (dérivée, signe, variations, courbe) d’une fonction trigonométrique sur un intervalle réduit'
      ],
      agregIntro: 'Modèles universels des phénomènes périodiques et ondulatoires (oscillateurs, signaux acoustiques, courant alternatif, séries de Fourier), les fonctions sinus et cosinus offrent en Terminale un terrain d’exercice exceptionnel où géométrie du cercle, algèbre des formules trigonométriques et analyse fine dialoguent sans cesse. La clé du 20/20 : travailler **exclusivement en radians**, exploiter les symétries pour diviser le travail par deux ou par quatre, et ne jamais oublier un jeu de solutions modulo $2\\pi$.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Parité, périodicité, valeurs remarquables et réduction d’étude',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Parité, 2π-périodicité et valeurs remarquables',
              content: 'Les fonctions $\\cos$ et $\\sin$ sont définies sur $\\mathbb{R}$ à valeurs dans $[-1; 1]$ et vérifient pour tout $x \\in \\mathbb{R}$ :\n\n- **Parité** : $\\cos(-x) = \\cos(x)$ ($\\cos$ est **paire**, courbe symétrique par rapport à l’axe des ordonnées) et $\\sin(-x) = -\\sin(x)$ ($\\sin$ est **impaire**, courbe symétrique par rapport à l’origine $O$).\n- **Périodicité** : $\\cos(x + 2\\pi) = \\cos(x)$ et $\\sin(x + 2\\pi) = \\sin(x)$ (courbes invariantes par translation de vecteur $2\\pi\\,\\vec{i}$).\n- **Relation fondamentale et duplication** : $\\cos^2 x + \\sin^2 x = 1$, $\\sin(2x) = 2\\sin x \\cos x$, $\\cos(2x) = \\cos^2 x - \\sin^2 x = 2\\cos^2 x - 1 = 1 - 2\\sin^2 x$.\n\n$$\n\\begin{array}{|c|c|c|c|c|c|c|}\n\\hline\nx & 0 & \\dfrac{\\pi}{6} & \\dfrac{\\pi}{4} & \\dfrac{\\pi}{3} & \\dfrac{\\pi}{2} & \\pi \\\\\n\\hline\n\\cos(x) & 1 & \\dfrac{\\sqrt{3}}{2} & \\dfrac{\\sqrt{2}}{2} & \\dfrac{1}{2} & 0 & -1 \\\\\n\\hline\n\\sin(x) & 0 & \\dfrac{1}{2} & \\dfrac{\\sqrt{2}}{2} & \\dfrac{\\sqrt{3}}{2} & 1 & 0 \\\\\n\\hline\n\\end{array}\n$$'
            },
            {
              type: 'method',
              title: 'Méthode — Réduire l’intervalle d’étude d’une fonction trigonométrique',
              steps: [
                '**Tester la périodicité** : si $f(x + T) = f(x)$ pour tout $x \\in \\mathbb{R}$ (avec $T > 0$), il suffit d’étudier $f$ sur un intervalle de longueur $T$, par exemple $\\left[-\\frac{T}{2}; \\frac{T}{2}\\right]$ ou $[0; T]$. *(Astuce : $\\cos(\\omega x)$ et $\\sin(\\omega x)$ sont de période $\\frac{2\\pi}{\\omega}$.)*',
                '**Tester la parité / imparité** : si $f$ est de plus paire ou impaire, on réduit l’étude de $\\left[-\\frac{T}{2}; \\frac{T}{2}\\right]$ à sa moitié positive $\\left[0; \\frac{T}{2}\\right]$ !',
                '**Reconstruire la courbe complète** : on complète d’abord sur $\\left[-\\frac{T}{2}; \\frac{T}{2}\\right]$ par symétrie (axiale par rapport à $(Oy)$ si paire, centrale par rapport à $O$ si impaire), puis sur $\\mathbb{R}$ par translations de vecteurs $k T\\,\\vec{i}$ ($k \\in \\mathbb{Z}$).'
              ]
            },
            {
              type: 'svg',
              title: 'Figure — Courbes représentatives de cos(x) et sin(x) sur [−π ; π]',
              caption: 'cos (bleu, paire) atteint son maximum en 0 et s’annule en ±π/2 ; sin (rouge, impaire) s’annule en 0 et ±π et atteint ±1 en ±π/2.',
              svg: '<svg viewBox="0 0 400 200" xmlns="http://www.w3.org/2000/svg"><rect width="400" height="200" fill="#F8FAFC" rx="8"/><line x1="25" y1="100" x2="375" y2="100" stroke="#94A3B8" stroke-width="1.2"/><line x1="200" y1="18" x2="200" y2="184" stroke="#94A3B8" stroke-width="1.2"/><line x1="25" y1="40" x2="375" y2="40" stroke="#E2E8F0" stroke-dasharray="4,3"/><line x1="25" y1="160" x2="375" y2="160" stroke="#E2E8F0" stroke-dasharray="4,3"/><text x="192" y="44" font-family="system-ui, sans-serif" font-size="10" fill="#475569" text-anchor="end">1</text><text x="192" y="164" font-family="system-ui, sans-serif" font-size="10" fill="#475569" text-anchor="end">−1</text><text x="50" y="116" font-family="system-ui, sans-serif" font-size="10" fill="#475569" text-anchor="middle">−π</text><text x="125" y="116" font-family="system-ui, sans-serif" font-size="10" fill="#475569" text-anchor="middle">−π/2</text><text x="275" y="116" font-family="system-ui, sans-serif" font-size="10" fill="#475569" text-anchor="middle">π/2</text><text x="350" y="116" font-family="system-ui, sans-serif" font-size="10" fill="#475569" text-anchor="middle">π</text><path d="M 50 160 C 78 160, 100 130, 125 100 C 150 70, 172 40, 200 40 C 228 40, 250 70, 275 100 C 300 130, 322 160, 350 160" fill="none" stroke="#1D4ED8" stroke-width="2.4"/><path d="M 50 100 C 75 130, 97 160, 125 160 C 153 160, 175 130, 200 100 C 225 70, 247 40, 275 40 C 303 40, 325 70, 350 100" fill="none" stroke="#DC2626" stroke-width="2.4"/><text x="206" y="30" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#1D4ED8">y = cos(x)</text><text x="280" y="32" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#DC2626">y = sin(x)</text></svg>'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Limites remarquables, dérivation et variations',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Limites remarquables en 0 et dérivées de sin et cos',
              badge: 'Exigible',
              content: '1. **Limites remarquables en $0$** ($x$ exprimé en **radians**) :\n\n$$\n\\lim_{x \\to 0} \\frac{\\sin(x)}{x} = 1 \\qquad \\text{et} \\qquad \\lim_{x \\to 0} \\frac{\\cos(x) - 1}{x} = 0.\n$$\n\n2. **Dérivées** : les fonctions $\\sin$ et $\\cos$ sont dérivables (et indéfiniment dérivables) sur $\\mathbb{R}$, avec :\n\n$$\n\\sin\'(x) = \\cos(x) \\qquad \\text{et} \\qquad \\cos\'(x) = -\\sin(x).\n$$\n\n3. **Formes composées** : pour toute fonction $u$ dérivable sur $I$, $(\\sin u)\' = u\'\\cos(u)$ et $(\\cos u)\' = -u\'\\sin(u)$. En particulier, pour $a, b \\in \\mathbb{R}$, $(\\sin(ax+b))\' = a\\cos(ax+b)$ et $(\\cos(ax+b))\' = -a\\sin(ax+b)$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Preuve géométrique de lim (sin x)/x = 1 en 0',
              exigible: true,
              content: 'Soit $x \\in \\left]0; \\frac{\\pi}{2}\\right[$. Sur le cercle trigonométrique de centre $O$ et de rayon $1$, considérons les points $I(1; 0)$, $M(\\cos x; \\sin x)$ et $T(1; \\tan x)$ (intersection de la demi-droite $[OM)$ avec la tangente au cercle en $I$).\n\nOn compare les aires de trois figures emboîtées : le triangle $OIM$, le secteur circulaire $OIM$ d’angle $x$ (en radians) et le triangle rectangle $OIT$ :\n\n$$\n\\mathcal{A}(OIM) \\le \\mathcal{A}(\\text{secteur } OIM) \\le \\mathcal{A}(OIT) \\implies \\frac{1}{2}\\sin(x) \\le \\frac{1}{2}x \\le \\frac{1}{2}\\tan(x).\n$$\n\nEn multipliant par $2$ et en divisant par $\\sin(x) > 0$ (puis en passant à l’inverse qui renverse les inégalités), on obtient pour tout $x \\in \\left]0; \\frac{\\pi}{2}\\right[$ :\n\n$$\n1 \\le \\frac{x}{\\sin(x)} \\le \\frac{1}{\\cos(x)} \\implies \\cos(x) \\le \\frac{\\sin(x)}{x} \\le 1.\n$$\n\nComme la fonction $x \\mapsto \\frac{\\sin(x)}{x}$ et $x \\mapsto \\cos(x)$ sont **paires**, cet encadrement reste vrai sur $\\left]-\\frac{\\pi}{2}; 0\\right[ \\cup \\left]0; \\frac{\\pi}{2}\\right[$. Or $\\lim_{x \\to 0} \\cos(x) = 1$. D’après le **théorème des gendarmes**, on conclut :\n\n$$\n\\lim_{x \\to 0} \\frac{\\sin(x)}{x} = 1.\n$$\n\n*(On en déduit immédiatement que $\\sin\'(0) = \\lim_{x \\to 0} \\frac{\\sin(x) - \\sin(0)}{x - 0} = 1$, puis la dérivabilité de $\\sin$ et $\\cos$ sur $\\mathbb{R}$ via les formules d’addition.)*'
            },
            {
              type: 'variation',
              title: 'Tableau de variations — cos(x) sur [0 ; π] (réduction par parité et 2π-périodicité)',
              x: ['0', '\\frac{\\pi}{2}', '\\pi'],
              rows: [
                { label: "$\\cos'(x) = -\\sin(x)$", type: 'sign', values: ['-', '', '-'] },
                {
                  label: '$\\cos(x)$',
                  type: 'var',
                  points: [
                    { pos: 'top', val: '$1$' },
                    { pos: 'mid', val: '$0$' },
                    { pos: 'bottom', val: '$-1$' }
                  ]
                }
              ]
            },
            {
              type: 'variation',
              title: 'Tableau de variations — sin(x) sur [0 ; π] (réduction par imparité et 2π-périodicité)',
              x: ['0', '\\frac{\\pi}{2}', '\\pi'],
              rows: [
                { label: "$\\sin'(x) = \\cos(x)$", type: 'sign', values: ['+', '0', '-'] },
                {
                  label: '$\\sin(x)$',
                  type: 'var',
                  points: [
                    { pos: 'bottom', val: '$0$' },
                    { pos: 'top', val: '$1$' },
                    { pos: 'bottom', val: '$0$' }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Équations, inéquations et étude complète sur un intervalle réduit',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Résolution des équations trigonométriques fondamentales dans ℝ',
              badge: 'Exigible',
              content: 'Pour tous réels $x$ et $a$ :\n\n$$\n\\cos(x) = \\cos(a) \\iff \\exists k \\in \\mathbb{Z}, \\quad x = a + 2k\\pi \\quad \\text{ou} \\quad x = -a + 2k\\pi,\n$$\n\n$$\n\\sin(x) = \\sin(a) \\iff \\exists k \\in \\mathbb{Z}, \\quad x = a + 2k\\pi \\quad \\text{ou} \\quad x = \\pi - a + 2k\\pi.\n$$\n\n**Cas particuliers fréquents** :\n- $\\cos(x) = 0 \\iff x = \\frac{\\pi}{2} + k\\pi$ ($k \\in \\mathbb{Z}$) ;\n- $\\sin(x) = 0 \\iff x = k\\pi$ ($k \\in \\mathbb{Z}$) ;\n- $\\cos(x) = 1 \\iff x = 2k\\pi$ ; $\\cos(x) = -1 \\iff x = \\pi + 2k\\pi$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu 1 — Équation et inéquation trigonométriques',
              statement: '1. Résoudre dans $\\mathbb{R}$, puis dans $[0; 2\\pi[$, l’équation $\\sin\\left(2x - \\frac{\\pi}{3}\\right) = \\frac{\\sqrt{3}}{2}$.\n2. Résoudre dans $[-\\pi; \\pi]$ l’inéquation $2\\cos(x) - 1 \\ge 0$.',
              solution: '1. Comme $\\frac{\\sqrt{3}}{2} = \\sin\\left(\\frac{\\pi}{3}\\right)$, on obtient dans $\\mathbb{R}$ ($k \\in \\mathbb{Z}$) :\n\n$$\n\\begin{aligned}\n2x - \\frac{\\pi}{3} = \\frac{\\pi}{3} + 2k\\pi &\\quad \\text{ou} \\quad 2x - \\frac{\\pi}{3} = \\pi - \\frac{\\pi}{3} + 2k\\pi \\\\\n\\iff 2x = \\frac{2\\pi}{3} + 2k\\pi &\\quad \\text{ou} \\quad 2x = \\pi + 2k\\pi \\\\\n\\iff x = \\frac{\\pi}{3} + k\\pi &\\quad \\text{ou} \\quad x = \\frac{\\pi}{2} + k\\pi.\n\\end{aligned}\n$$\n\nDans $[0; 2\\pi[$, on teste les valeurs entières de $k$ ($k = 0$ et $k = 1$) :\n\n$$\n\\mathcal{S}_{[0; 2\\pi[} = \\left\\{\\frac{\\pi}{3};\\; \\frac{\\pi}{2};\\; \\frac{4\\pi}{3};\\; \\frac{3\\pi}{2}\\right\\}.\n$$\n\n2. On a $2\\cos(x) - 1 \\ge 0 \\iff \\cos(x) \\ge \\frac{1}{2} = \\cos\\left(\\frac{\\pi}{3}\\right)$. Sur le cercle trigonométrique, les points d’abscisse $\\ge \\frac{1}{2}$ forment l’arc allant de $-\\frac{\\pi}{3}$ à $\\frac{\\pi}{3}$ en passant par $0$. Donc :\n\n$$\n\\mathcal{S}_{[-\\pi; \\pi]} = \\left[-\\frac{\\pi}{3};\\; \\frac{\\pi}{3}\\right].\n$$'
            },
            {
              type: 'example',
              title: 'Exemple résolu 2 — Étude complète de f(x) = cos(2x) − 2cos(x) sur ℝ',
              statement: 'Soit $f(x) = \\cos(2x) - 2\\cos(x)$ définie sur $\\mathbb{R}$.\n1. Justifier que l’on peut réduire l’intervalle d’étude à $[0; \\pi]$.\n2. Calculer $f\'(x)$, la factoriser et dresser le tableau de variations complet de $f$ sur $[0; \\pi]$.',
              solution: '1. Pour tout $x \\in \\mathbb{R}$, $f(x + 2\\pi) = \\cos(2x + 4\\pi) - 2\\cos(x + 2\\pi) = f(x)$, donc $f$ est $2\\pi$-périodique (il suffit de l’étudier sur $[-\\pi; \\pi]$). De plus, $f(-x) = \\cos(-2x) - 2\\cos(-x) = f(x)$, donc $f$ est **paire** : on réduit finalement l’étude à $[0; \\pi]$.\n\n2. La fonction $f$ est dérivable sur $\\mathbb{R}$ et, grâce à $\\sin(2x) = 2\\sin(x)\\cos(x)$ :\n\n$$\nf\'(x) = -2\\sin(2x) + 2\\sin(x) = -4\\sin(x)\\cos(x) + 2\\sin(x) = 2\\sin(x)\\big(1 - 2\\cos(x)\\big).\n$$\n\nSur $[0; \\pi]$ :\n- $\\sin(x) \\ge 0$, avec $\\sin(x) = 0 \\iff x \\in \\{0, \\pi\\}$ ;\n- $1 - 2\\cos(x) \\ge 0 \\iff \\cos(x) \\le \\frac{1}{2} \\iff x \\in \\left[\\frac{\\pi}{3}; \\pi\\right]$ (par stricte décroissance de $\\cos$ sur $[0; \\pi]$).\n\nDonc $f\'(x) \\le 0$ sur $\\left[0; \\frac{\\pi}{3}\\right]$ et $f\'(x) \\ge 0$ sur $\\left[\\frac{\\pi}{3}; \\pi\\right]$. Valeurs aux bornes et au minimum :\n- $f(0) = 1 - 2 = -1$ ;\n- $f\\left(\\frac{\\pi}{3}\\right) = \\cos\\left(\\frac{2\\pi}{3}\\right) - 2\\cos\\left(\\frac{\\pi}{3}\\right) = -\\frac{1}{2} - 1 = -\\frac{3}{2}$ ;\n- $f(\\pi) = \\cos(2\\pi) - 2\\cos(\\pi) = 1 + 2 = 3$.'
            },
            {
              type: 'variation',
              title: 'Tableau de variations — f(x) = cos(2x) − 2cos(x) sur [0 ; π]',
              x: ['0', '\\frac{\\pi}{3}', '\\pi'],
              rows: [
                { label: "$f'(x)$", type: 'sign', values: ['-', '0', '+'] },
                {
                  label: '$f(x)$',
                  type: 'var',
                  points: [
                    { pos: 'top', val: '$-1$' },
                    { pos: 'bottom', val: '$-\\frac{3}{2}$' },
                    { pos: 'top', val: '$3$' }
                  ]
                }
              ]
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Diviser par 2 après avoir oublié le + 2kπ',
              content: 'Lorsqu’on résout $\\sin(2x) = \\frac{\\sqrt{3}}{2}$ sur $[0; 2\\pi[$, écrire les solutions de $2x$ uniquement dans $[0; 2\\pi[$ puis diviser par $2$ fait **perdre la moitié des solutions** ! Il faut **impérativement** garder le $+2k\\pi$ ($k \\in \\mathbb{Z}$) avant de diviser par $2$ (ce qui produit $+k\\pi$), et seulement ensuite sélectionner tous les entiers $k$ plaçant $x$ dans l’intervalle demandé.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa) — Limite (1 − cos x)/x² et oscillateur harmonique',
              content: 'Deux prolongements immédiats pour les élèves visant la CPGE :\n1. **Limite d’ordre 2 en $0$** : grâce à $1 - \\cos(x) = 2\\sin^2\\left(\\frac{x}{2}\\right)$, on démontre instantanément :\n\n$$\n\\frac{1 - \\cos(x)}{x^2} = \\frac{1}{2} \\left(\\frac{\\sin(x/2)}{x/2}\\right)^2 \\xrightarrow[x \\to 0]{} \\frac{1}{2},\n$$\n\nd’où l’approximation quadratique $\\cos(x) \\approx 1 - \\frac{x^2}{2}$ au voisinage de $0$.\n2. **Équation différentielle de l’oscillateur harmonique** : les fonctions $x \\mapsto A\\cos(\\omega x) + B\\sin(\\omega x)$ sont exactement les solutions de $y\'\' + \\omega^2 y = 0$, équation reine de la physique (pendule, ressort, circuits RLC).'
            }
          ]
        }
      ],
      summary: [
        'Parité et périodicité : $\\cos$ paire, $\\sin$ impaire, toutes deux $2\\pi$-périodiques. Exploiter ces symétries pour réduire l’étude à $[0; T/2]$.',
        'Limites remarquables (en radians) : $\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1$ (preuve par aires et gendarmes) et $\\lim_{x \\to 0} \\frac{\\cos x - 1}{x} = 0$.',
        'Dérivées : $\\sin\' = \\cos$, $\\cos\' = -\\sin$ ; $(\\sin u)\' = u\'\\cos u$, $(\\cos u)\' = -u\'\\sin u$.',
        'Équations dans $\\mathbb{R}$ : $\\cos x = \\cos a \\iff x = \\pm a + 2k\\pi$ ; $\\sin x = \\sin a \\iff x = a + 2k\\pi \\text{ ou } \\pi - a + 2k\\pi$ (toujours conserver $+2k\\pi$ avant toute division !).'
      ]
    }
  );
})();
