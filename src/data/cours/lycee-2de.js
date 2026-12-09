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
       2de-1 : Ensembles de nombres, intervalles, valeur absolue et arithmétique
       ========================================================================= */
    {
      id: '2de-1',
      level: '2de',
      number: 1,
      title: 'Ensembles de nombres, intervalles, valeur absolue et arithmétique',
      subtitle: 'De N à R, intervalles et distance, parité, nombres premiers et irrationalité de √2',
      duration: '3h30 d’étude',
      prerequisites: [
        'Opérations sur les fractions et puissances de 10',
        'Division euclidienne, multiples et diviseurs (cycle 4)',
        'Repérage d’un point sur une droite graduée'
      ],
      objectives: [
        'Maîtriser les ensembles N, Z, D, Q, R et leurs inclusions strictes',
        'Manipuler les intervalles de R, leurs réunions, intersections et la valeur absolue',
        'Rédiger des démonstrations arithmétiques (parité, divisibilité, nombres premiers)',
        'Savoir démontrer rigoureusement que 1/3 n’est pas décimal et que √2 est irrationnel'
      ],
      agregIntro: 'Ce chapitre inaugural fonde le langage rigoureux du lycée. Vous y quittez le calcul purement intuitif du collège pour entrer dans la logique démonstrative : raisonnement par l’absurde, contraposée, quantification et caractérisation géométrique de la valeur absolue. La démonstration de l’irrationalité de $\\sqrt{2}$, monument de l’histoire des mathématiques, est exigible et forge les réflexes attendus jusqu’en classe préparatoire.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Les ensembles de nombres et leurs inclusions',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Les cinq ensembles usuels de nombres',
              content: 'On construit par extensions successives les cinq grands ensembles de nombres du lycée :\n\n- **Entiers naturels** $\\mathbb{N} = \\{0\\,;\\,1\\,;\\,2\\,;\\,3\\,;\\,\\dots\\}$ : les entiers positifs ou nuls.\n- **Entiers relatifs** $\\mathbb{Z} = \\{\\dots\\,;\\,-2\\,;\\,-1\\,;\\,0\\,;\\,1\\,;\\,2\\,;\\,\\dots\\}$ : les entiers positifs, négatifs ou nuls.\n- **Nombres décimaux** $\\mathbb{D}$ : les nombres pouvant s’écrire sous la forme $\\dfrac{a}{10^n}$ avec $a \\in \\mathbb{Z}$ et $n \\in \\mathbb{N}$ (écriture décimale *finie*).\n- **Nombres rationnels** $\\mathbb{Q}$ : les nombres pouvant s’écrire sous la forme $\\dfrac{p}{q}$ avec $p \\in \\mathbb{Z}$ et $q \\in \\mathbb{N}^*$ (un rationnel possède un développement décimal fini ou infini *périodique*).\n- **Nombres réels** $\\mathbb{R}$ : l’ensemble des abscisses de tous les points d’une droite graduée (droite numérique). Les réels qui n’appartiennent pas à $\\mathbb{Q}$ sont les **irrationnels** (exemples : $\\sqrt{2}$, $\\sqrt{3}$, $\\pi$, $e$).'
            },
            {
              type: 'property',
              title: 'Propriété — Chaîne d’inclusions strictes',
              content: 'Ces ensembles s’emboîtent selon la chaîne d’inclusions strictes :\n\n$$\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$$\n\nOn note $\\mathbb{R}^*$ (resp. $\\mathbb{N}^*$, $\\mathbb{Z}^*$) l’ensemble privé de $0$, $\\mathbb{R}_+$ l’ensemble des réels positifs ou nuls, et $\\mathbb{R}_+^*$ l’ensemble des réels strictement positifs.'
            },
            {
              type: 'svg',
              title: 'Emboîtement des ensembles de nombres',
              caption: 'Diagramme de Venn des inclusions strictes N ⊂ Z ⊂ D ⊂ Q ⊂ R avec des représentants caractéristiques.',
              svg: '<svg viewBox="0 0 540 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Inclusions des ensembles N, Z, D, Q et R"><rect x="10" y="10" width="520" height="220" rx="18" fill="#f8faff" stroke="#1e3a8a" stroke-width="2"/><text x="488" y="36" font-family="Georgia, serif" font-size="18" font-weight="700" fill="#1e3a8a">ℝ</text><text x="425" y="102" font-family="Georgia, serif" font-size="14" fill="#334155">π ; √2 ; −√5</text><text x="415" y="185" font-family="Inter, sans-serif" font-size="12" fill="#64748b">Irrationnels</text><rect x="24" y="26" width="378" height="188" rx="16" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/><text x="372" y="50" font-family="Georgia, serif" font-size="17" font-weight="700" fill="#1d4ed8">ℚ</text><text x="322" y="110" font-family="Georgia, serif" font-size="14" fill="#334155">1/3 ; −7/6</text><text x="314" y="170" font-family="Georgia, serif" font-size="13" fill="#334155">0,333…</text><rect x="38" y="42" width="268" height="156" rx="14" fill="#f0f9ff" stroke="#0369a1" stroke-width="1.8"/><text x="278" y="65" font-family="Georgia, serif" font-size="16" font-weight="700" fill="#0369a1">𝔻</text><text x="225" y="118" font-family="Georgia, serif" font-size="14" fill="#334155">−2,5 ; 3/4</text><text x="234" y="160" font-family="Georgia, serif" font-size="13" fill="#334155">0,125</text><rect x="52" y="58" width="166" height="124" rx="12" fill="#f2fbf7" stroke="#047857" stroke-width="1.8"/><text x="192" y="80" font-family="Georgia, serif" font-size="16" font-weight="700" fill="#047857">ℤ</text><text x="148" y="138" font-family="Georgia, serif" font-size="14" fill="#334155">−1 ; −42</text><rect x="66" y="76" width="76" height="88" rx="10" fill="#fffbeb" stroke="#b45309" stroke-width="1.8"/><text x="118" y="96" font-family="Georgia, serif" font-size="15" font-weight="700" fill="#b45309">ℕ</text><text x="76" y="128" font-family="Georgia, serif" font-size="14" fill="#0f172a">0 ; 1 ; 7</text><text x="78" y="150" font-family="Georgia, serif" font-size="13" fill="#0f172a">√9 = 3</text></svg>'
            },
            {
              type: 'theorem',
              title: 'Théorème — Non-décimalité de 1/3',
              badge: 'Exigible',
              content: 'Le nombre rationnel $\\dfrac{1}{3}$ n’est pas un nombre décimal : $\\dfrac{1}{3} \\in \\mathbb{Q} \\setminus \\mathbb{D}$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Par l’absurde que 1/3 ∉ D',
              exigible: true,
              content: 'Supposons par l’absurde que $\\dfrac{1}{3} \\in \\mathbb{D}$.\n\nPar définition d’un nombre décimal, il existe $a \\in \\mathbb{Z}$ et $n \\in \\mathbb{N}$ tels que :\n\n$$\\frac{1}{3} = \\frac{a}{10^n}$$\n\nEn multipliant les deux membres par $3 \\times 10^n$, on obtient :\n\n$$10^n = 3a$$\n\nCeci signifie que $10^n$ est un multiple de $3$. Or l’écriture décimale de $10^n$ est constituée d’un chiffre $1$ suivi de $n$ zéros ; la somme de ses chiffres vaut donc $1$, qui n’est pas divisible par $3$. D’après le critère de divisibilité par $3$, $10^n$ n’est pas divisible par $3$.\n\nC’est une contradiction. L’hypothèse initiale est donc fausse, et l’on conclut que $\\dfrac{1}{3} \\notin \\mathbb{D}$.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — L’apparence trompeuse d’un nombre',
              content: 'Pour déterminer le plus petit ensemble contenant un nombre, **toujours le simplifier au préalable** :\n\n- $\\dfrac{21}{7} = 3 \\in \\mathbb{N}$ (et non simplement dans $\\mathbb{Q}$).\n- $-\\sqrt{16} = -4 \\in \\mathbb{Z}$.\n- $\\dfrac{7}{20} = \\dfrac{35}{100} = 0{,}35 \\in \\mathbb{D}$ (en général, une fraction **irréductible** $\\dfrac{p}{q}$ appartient à $\\mathbb{D}$ si et seulement si $q$ est de la forme $2^\\alpha 5^\\beta$ avec $\\alpha, \\beta \\in \\mathbb{N}$).'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Intervalles de R, distance et valeur absolue',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Intervalles de R',
              content: 'Soient $a$ et $b$ deux réels tels que $a < b$. Un **intervalle** est une partie de $\\mathbb{R}$ correspondant à un segment, une demi-droite ou la droite entière :\n\n| Inégalité | Notation | Type |\n|---|---|---|\n| $a \\le x \\le b$ | $[a\\,;\\,b]$ | Intervalle fermé borné |\n| $a < x < b$ | $]a\\,;\\,b[$ | Intervalle ouvert borné |\n| $a \\le x < b$ | $[a\\,;\\,b[$ | Semi-ouvert à droite |\n| $a < x \\le b$ | $]a\\,;\\,b]$ | Semi-ouvert à gauche |\n| $x \\ge a$ | $[a\\,;\\,+\\infty[$ | Demi-droite fermée |\n| $x > a$ | $]a\\,;\\,+\\infty[$ | Demi-droite ouverte |\n| $x \\le b$ | $]-\\infty\\,;\\,b]$ | Demi-droite fermée |\n| $x < b$ | $]-\\infty\\,;\\,b[$ | Demi-droite ouverte |\n| $x \\in \\mathbb{R}$ | $]-\\infty\\,;\\,+\\infty[$ | Droite réelle |\n\nLes crochets en $-\\infty$ et $+\\infty$ sont **toujours tournés vers l’extérieur**, car l’infini n’est pas un nombre réel.'
            },
            {
              type: 'definition',
              title: 'Définition — Intersection et réunion de deux intervalles',
              content: 'Soient $I$ et $J$ deux intervalles de $\\mathbb{R}$ :\n\n- L’**intersection** $I \\cap J$ est l’ensemble des réels appartenant **à la fois** à $I$ **et** à $J$ : $x \\in I \\cap J \\iff (x \\in I \\text{ et } x \\in J)$.\n- La **réunion** $I \\cup J$ est l’ensemble des réels appartenant à $I$ **ou** à $J$ (ou aux deux) : $x \\in I \\cup J \\iff (x \\in I \\text{ ou } x \\in J)$.'
            },
            {
              type: 'definition',
              title: 'Définition — Valeur absolue et distance sur la droite réelle',
              content: 'La **valeur absolue** d’un réel $x$, notée $|x|$, est sa distance à $0$ sur la droite graduée :\n\n$$|x| = \\begin{cases} x & \\text{si } x \\ge 0 \\\\ -x & \\text{si } x < 0 \\end{cases}$$\n\nPour tous réels $a$ et $b$, la **distance** entre $a$ et $b$ est le réel positif :\n\n$$d(a,b) = |b - a| = |a - b|$$'
            },
            {
              type: 'theorem',
              title: 'Théorème — Caractérisation d’un intervalle centré par la valeur absolue',
              badge: 'Fondamental',
              content: 'Soient $a \\in \\mathbb{R}$ et $r \\in \\mathbb{R}_+^*$. Pour tout réel $x$ :\n\n$$|x - a| \\le r \\iff x \\in [a - r\\,;\\,a + r]$$\n\nDe même, $|x - a| < r \\iff x \\in ]a - r\\,;\\,a + r[$, et par passage au complémentaire :\n\n$$|x - a| \\ge r \\iff x \\in ]-\\infty\\,;\\,a - r] \\cup [a + r\\,;\\,+\\infty[$$'
            },
            {
              type: 'svg',
              title: 'Interprétation géométrique de |x − a| ≤ r',
              caption: 'L’intervalle [a − r ; a + r] est l’ensemble des points situés à une distance inférieure ou égale à r du centre a.',
              svg: '<svg viewBox="0 0 520 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Droite numérique illustrant |x − a| ≤ r"><defs><marker id="arr-2de1-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/></marker></defs><line x1="25" y1="68" x2="495" y2="68" stroke="#334155" stroke-width="1.8" marker-end="url(#arr-2de1-1)"/><line x1="140" y1="68" x2="380" y2="68" stroke="#1d4ed8" stroke-width="5"/><path d="M 148 56 L 140 56 L 140 80 L 148 80" fill="none" stroke="#1d4ed8" stroke-width="2.2"/><path d="M 372 56 L 380 56 L 380 80 L 372 80" fill="none" stroke="#1d4ed8" stroke-width="2.2"/><circle cx="260" cy="68" r="4.5" fill="#b45309"/><circle cx="315" cy="68" r="4" fill="#047857"/><line x1="140" y1="36" x2="260" y2="36" stroke="#b45309" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="260" y1="36" x2="380" y2="36" stroke="#b45309" stroke-width="1.4" stroke-dasharray="4 3"/><text x="195" y="29" font-family="Georgia, serif" font-size="14" font-style="italic" fill="#b45309">r</text><text x="315" y="29" font-family="Georgia, serif" font-size="14" font-style="italic" fill="#b45309">r</text><text x="122" y="102" font-family="Georgia, serif" font-size="14" fill="#1d4ed8">a − r</text><text x="255" y="102" font-family="Georgia, serif" font-size="15" font-weight="700" fill="#b45309">a</text><text x="311" y="56" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#047857">x</text><text x="364" y="102" font-family="Georgia, serif" font-size="14" fill="#1d4ed8">a + r</text></svg>'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Inéquations avec valeur absolue et intervalles',
              statement: '1. Résoudre dans $\\mathbb{R}$ les inéquations $|x - 2| \\le 5$ et $|x + 3| < 2$.\n2. Déterminer $I \\cap J$ et $I \\cup J$ pour $I = [-4\\,;\\,3]$ et $J = ]1\\,;\\,6]$.\n3. Traduire l’appartenance $x \\in [1\\,;\\,9]$ à l’aide d’une valeur absolue.',
              solution: '1. Par caractérisation géométrique :\n$$|x - 2| \\le 5 \\iff x \\in [2 - 5\\,;\\,2 + 5] = [-3\\,;\\,7]$$\nPour la seconde, on réécrit **impérativement** sous forme d’une différence : $x + 3 = x - (-3)$, d’où :\n$$|x + 3| < 2 \\iff |x - (-3)| < 2 \\iff x \\in ]-3 - 2\\,;\\,-3 + 2[ = ]-5\\,;\\,-1[$$\n\n2. En représentant $I$ et $J$ sur une droite graduée :\n- $I \\cap J = ]1\\,;\\,3]$ (attention : $1 \\notin J$, donc $1 \\notin I \\cap J$ ; $3 \\in I$ et $3 \\in J$, donc $3 \\in I \\cap J$).\n- $I \\cup J = [-4\\,;\\,6]$ (les deux intervalles se chevauchent, leur réunion est un unique intervalle).\n\n3. Le centre de $[1\\,;\\,9]$ est $a = \\dfrac{1 + 9}{2} = 5$ et son rayon est $r = \\dfrac{9 - 1}{2} = 4$. Ainsi :\n$$x \\in [1\\,;\\,9] \\iff |x - 5| \\le 4$$'
            },
            {
              type: 'property',
              title: 'Propriété — Encadrement décimal d’un réel',
              content: 'Tout réel $x$ peut être encadré par deux nombres décimaux à $10^{-n}$ près ($n \\in \\mathbb{N}$) : il existe un unique entier relatif $k$ tel que\n\n$$\\frac{k}{10^n} \\le x < \\frac{k + 1}{10^n}$$\n\nPar exemple, $1{,}414 \\le \\sqrt{2} < 1{,}415$ est un encadrement décimal de $\\sqrt{2}$ d’amplitude $10^{-3}$.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Arithmétique dans Z : divisibilité, parité et nombres premiers',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Multiple, diviseur et parité',
              content: 'Soient $a$ et $b$ deux entiers relatifs.\n\n- On dit que **$a$ est un multiple de $b$** (ou que **$b$ divise $a$**, si $b \\neq 0$) s’il existe un entier $k \\in \\mathbb{Z}$ tel que $a = k b$.\n- Un entier $n \\in \\mathbb{Z}$ est **pair** s’il existe $k \\in \\mathbb{Z}$ tel que $n = 2k$.\n- Un entier $n \\in \\mathbb{Z}$ est **impair** s’il existe $k \\in \\mathbb{Z}$ tel que $n = 2k + 1$.'
            },
            {
              type: 'property',
              title: 'Propriété — Somme de multiples et parité du carré',
              content: '1. Si $a$ et $b$ sont deux multiples d’un entier $d$, alors $a + b$ (et plus généralement $ua + vb$ pour tous $u, v \\in \\mathbb{Z}$) est aussi un multiple de $d$.\n2. **Parité du carré** : pour tout entier $n \\in \\mathbb{Z}$, $n^2$ a la même parité que $n$ :\n   - si $n$ est pair, alors $n^2$ est pair ;\n   - si $n$ est impair, alors $n^2$ est impair ;\n   - réciproquement (par contraposée), si $n^2$ est pair, alors $n$ est pair.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Le carré d’un entier impair est impair',
              exigible: true,
              content: 'Soit $n$ un entier impair. Il existe un entier $k \\in \\mathbb{Z}$ tel que $n = 2k + 1$. Calculons $n^2$ :\n\n$$\\begin{aligned}\nn^2 &= (2k + 1)^2 \\\\\n&= 4k^2 + 4k + 1 \\\\\n&= 2(2k^2 + 2k) + 1\n\\end{aligned}$$\n\nEn posant $k\' = 2k^2 + 2k \\in \\mathbb{Z}$, on obtient $n^2 = 2k\' + 1$, donc $n^2$ est impair.\n\n**Conséquence immédiate par contraposée** : puisque « $n$ impair $\\implies n^2$ impair », la contraposée (logiquement équivalente) assure que « $n^2$ pair $\\implies n$ pair ».'
            },
            {
              type: 'definition',
              title: 'Définition — Nombre premier et décomposition',
              content: 'Un entier naturel $p$ est dit **premier** s’il admet **exactement deux diviseurs positifs distincts** : $1$ et lui-même.\n\n*Attention* : $0$ a une infinité de diviseurs et $1$ n’a qu’un seul diviseur positif ; ni $0$ ni $1$ ne sont premiers. Les premiers nombres premiers sont : $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, \\dots$ ($2$ est le seul nombre premier pair).\n\n**Théorème fondamental de l’arithmétique (admis en 2de)** : tout entier $n \\ge 2$ se décompose de manière unique (à l’ordre des facteurs près) en un produit de facteurs premiers.'
            },
            {
              type: 'method',
              title: 'Méthode — Tester la primalité d’un entier n ≥ 2',
              steps: [
                'Calculer une valeur approchée de $\\sqrt{n}$.',
                'Tester la divisibilité de $n$ par tous les nombres premiers $p$ tels que $p \\le \\sqrt{n}$ (dans l’ordre croissant : $2, 3, 5, 7, \\dots$).',
                'Si l’un d’eux divise $n$, alors $n$ est composé ; si aucun ne divise $n$, alors $n$ est premier.'
              ],
              content: 'En effet, si $n = a \\times b$ avec $1 < a \\le b < n$, alors $a^2 \\le ab = n$, donc $a \\le \\sqrt{n}$ : tout entier composé possède nécessairement un diviseur premier inférieur ou égal à $\\sqrt{n}$.'
            },
            {
              type: 'code',
              lang: 'python',
              title: 'Algorithme Python — Test de primalité et encadrement de √2 par balayage',
              code: 'def est_premier(n):\n    """Renvoie True si n >= 2 est premier, False sinon."""\n    if n < 2:\n        return False\n    d = 2\n    while d * d <= n:\n        if n % d == 0:\n            return False\n        d += 1\n    return True\n\ndef encadrer_racine2(n):\n    """Renvoie un encadrement décimal de sqrt(2) d\'amplitude 10**(-n)."""\n    pas = 10 ** (-n)\n    x = 1.0\n    while (x + pas) ** 2 <= 2:\n        x += pas\n    return round(x, n), round(x + pas, n)\n\nprint(est_premier(97))          # True\nprint(encadrer_racine2(3))      # (1.414, 1.415)',
              explanation: 'La condition `d * d <= n` évite tout appel à la fonction racine carrée flottante et garantit un test exact en temps $O(\\sqrt{n})$. L’algorithme de balayage illustre la construction d’un encadrement décimal d’un réel irrationnel.'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Démonstration exigible : irrationalité de √2',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Irrationalité de √2',
              badge: 'Exigible',
              content: 'Le nombre réel $\\sqrt{2}$ est irrationnel : $\\sqrt{2} \\notin \\mathbb{Q}$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Preuve par l’absurde de l’irrationalité de √2',
              exigible: true,
              content: 'Supposons par l’absurde que $\\sqrt{2}$ soit un nombre rationnel.\n\nAlors $\\sqrt{2}$ peut s’écrire sous la forme d’une fraction **irréductible** :\n\n$$\\sqrt{2} = \\frac{p}{q} \\quad \\text{avec } p \\in \\mathbb{N}^*,\\; q \\in \\mathbb{N}^* \\text{ et } \\operatorname{PGCD}(p, q) = 1$$\n\nEn élevant les deux membres au carré, on obtient :\n\n$$2 = \\frac{p^2}{q^2} \\iff p^2 = 2q^2$$\n\nAinsi, $p^2$ est pair. Or nous avons démontré que si le carré d’un entier est pair, alors cet entier est pair ; donc **$p$ est pair**.\n\nIl existe donc un entier naturel $k$ tel que $p = 2k$. En remplaçant $p$ dans l’égalité $p^2 = 2q^2$, il vient :\n\n$$(2k)^2 = 2q^2 \\iff 4k^2 = 2q^2 \\iff q^2 = 2k^2$$\n\nDonc $q^2$ est pair, ce qui entraîne à son tour que **$q$ est pair**.\n\nPar conséquent, $p$ et $q$ sont tous deux divisibles par $2$, ce qui contredit l’hypothèse que la fraction $\\dfrac{p}{q}$ est irréductible ($\\operatorname{PGCD}(p, q) = 1$).\n\nCette contradiction prouve que l’hypothèse initiale est fausse : $\\sqrt{2} \\notin \\mathbb{Q}$.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa)',
              content: 'Cette démonstration, attribuée à l’école pythagoricienne ($\\text{V}^{\\text{e}}$ siècle av. J.-C.), marque la naissance de la rigueur axiomatique : la diagonale d’un carré de côté $1$ n’est pas commensurable à son côté.\n\n- **Généralisation (CPGE / Maths Expertes)** : le même raisonnement, appuyé sur le lemme de Gauss, montre que pour tout entier naturel $n$ qui n’est pas un carré parfait, $\\sqrt{n} \\notin \\mathbb{Q}$.\n- **Topologie de $\\mathbb{R}$** : bien que $\\mathbb{Q}$ et $\\mathbb{R}\\setminus\\mathbb{Q}$ soient tous deux *denses* dans $\\mathbb{R}$ (tout intervalle ouvert non vide contient une infinité de rationnels et une infinité d’irrationnels), $\\mathbb{Q}$ est dénombrable tandis que $\\mathbb{R}$ ne l’est pas (théorème de Cantor).'
            }
          ]
        }
      ],
      summary: [
        'Inclusions strictes : $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$, avec $\\dfrac{1}{3} \\in \\mathbb{Q} \\setminus \\mathbb{D}$ et $\\sqrt{2} \\in \\mathbb{R} \\setminus \\mathbb{Q}$.',
        'Valeur absolue et intervalle centré : $|x - a| \\le r \\iff x \\in [a - r\\,;\\,a + r]$, où $a$ est le centre et $r > 0$ le rayon.',
        'Arithmétique : $n$ et $n^2$ ont la même parité ; un entier $n \\ge 2$ est premier s’il n’admet aucun diviseur premier $\\le \\sqrt{n}$.',
        'L’irrationalité de $\\sqrt{2}$ se démontre par l’absurde en utilisant l’irréductibilité de $\\dfrac{p}{q}$ et la parité du carré.'
      ]
    },

    /* =========================================================================
       2de-2 : Calcul algébrique, équations et inéquations
       ========================================================================= */
    {
      id: '2de-2',
      level: '2de',
      number: 2,
      title: 'Calcul algébrique, équations et inéquations',
      subtitle: 'Puissances, racines carrées, identités remarquables, factorisation et tableaux de signes',
      duration: '4h d’étude',
      prerequisites: [
        'Règles de calcul sur les fractions et distributivité (collège)',
        'Résolution d’une équation du premier degré $ax + b = 0$',
        'Intervalles de $\\mathbb{R}$ (chapitre 1)'
      ],
      objectives: [
        'Calculer sans faute avec les puissances entières relatives et les racines carrées',
        'Choisir la forme algébrique la plus adaptée (développée, factorisée, réduite au même dénominateur)',
        'Résoudre rigoureusement des équations produit nul, quotient nul et du type $x^2 = a$',
        'Dresser et exploiter un tableau de signes pour résoudre des inéquations produits et quotients'
      ],
      agregIntro: 'Le calcul algébrique est le solfège du mathématicien : sans une virtuosité fluide et fiable dans la factorisation, la gestion des radicaux et l’établissement des tableaux de signes, les chapitres d’analyse de Première et de Terminale deviennent infranchissables. En Seconde, la rigueur porte tout particulièrement sur les valeurs interdites, les raisonnements par équivalences ($\\iff$) et le sens des inégalités.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Puissances entières et racines carrées',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Règles de calcul sur les puissances',
              content: 'Pour tous réels non nuls $a, b$ et tous entiers relatifs $m, n \\in \\mathbb{Z}$ :\n\n$$a^0 = 1, \\qquad a^{-n} = \\frac{1}{a^n}, \\qquad a^m \\times a^n = a^{m+n}, \\qquad \\frac{a^m}{a^n} = a^{m-n}$$\n\n$$(a^m)^n = a^{mn}, \\qquad (ab)^n = a^n b^n, \\qquad \\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{b^n}$$'
            },
            {
              type: 'definition',
              title: 'Définition — Racine carrée d’un réel positif',
              content: 'Pour tout réel $a \\ge 0$, la **racine carrée** de $a$, notée $\\sqrt{a}$, est l’**unique réel positif** dont le carré vaut $a$ :\n\n$$\\sqrt{a} \\ge 0 \\qquad \\text{et} \\qquad (\\sqrt{a})^2 = a$$\n\nEn particulier, pour tout réel $x$ (quel que soit son signe !) :\n\n$$\\sqrt{x^2} = |x|$$'
            },
            {
              type: 'theorem',
              title: 'Théorème — Produit, quotient et sous-additivité des racines carrées',
              badge: 'Exigible',
              content: '1. Pour tous réels $a \\ge 0$ et $b \\ge 0$ : $\\sqrt{ab} = \\sqrt{a}\\,\\sqrt{b}$.\n2. Pour tous réels $a \\ge 0$ et $b > 0$ : $\\sqrt{\\dfrac{a}{b}} = \\dfrac{\\sqrt{a}}{\\sqrt{b}}$.\n3. Pour tous réels **strictement positifs** $a > 0$ et $b > 0$ :\n\n$$\\sqrt{a + b} < \\sqrt{a} + \\sqrt{b}$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Produit et inégalité stricte √(a + b) < √a + √b',
              exigible: true,
              content: '**1. Produit** : soient $a \\ge 0$ et $b \\ge 0$. Le réel $\\sqrt{a}\\sqrt{b}$ est positif (produit de deux réels positifs), et son carré vaut :\n$$(\\sqrt{a}\\sqrt{b})^2 = (\\sqrt{a})^2 (\\sqrt{b})^2 = ab$$\nPar unicité du réel positif de carré $ab$, on obtient $\\sqrt{a}\\sqrt{b} = \\sqrt{ab}$.\n\n**2. Inégalité stricte** : soient $a > 0$ et $b > 0$. Les deux membres $\\sqrt{a+b}$ et $\\sqrt{a} + \\sqrt{b}$ étant strictement positifs, ils sont rangés dans le même ordre que leurs carrés. Calculons la différence des carrés :\n$$\\begin{aligned}\n(\\sqrt{a} + \\sqrt{b})^2 - (\\sqrt{a + b})^2 &= (a + 2\\sqrt{a}\\sqrt{b} + b) - (a + b) \\\\\n&= 2\\sqrt{ab} > 0\n\\end{aligned}$$\nAinsi $(\\sqrt{a+b})^2 < (\\sqrt{a} + \\sqrt{b})^2$, d’où par positivité : $\\sqrt{a + b} < \\sqrt{a} + \\sqrt{b}$.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Deux fautes éliminatoires sur les radicaux',
              content: '- **Jamais** $\\sqrt{a + b} = \\sqrt{a} + \\sqrt{b}$ ! Contre-exemple immédiat : $\\sqrt{9 + 16} = \\sqrt{25} = 5$, alors que $\\sqrt{9} + \\sqrt{16} = 3 + 4 = 7$.\n- **Jamais** $\\sqrt{x^2} = x$ sans connaître le signe de $x$ ! Pour $x = -3$, $\\sqrt{(-3)^2} = \\sqrt{9} = 3 = |-3| \\neq -3$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Simplification et suppression du radical au dénominateur',
              statement: '1. Écrire $A = \\sqrt{75} - 2\\sqrt{12} + \\sqrt{48}$ sous la forme $k\\sqrt{3}$ ($k \\in \\mathbb{Z}$).\n2. Écrire $B = \\dfrac{1}{\\sqrt{5} - \\sqrt{2}}$ sans radical au dénominateur.',
              solution: '1. On extrait le plus grand carré parfait de chaque radicande :\n$$\\begin{aligned}\nA &= \\sqrt{25 \\times 3} - 2\\sqrt{4 \\times 3} + \\sqrt{16 \\times 3} \\\\\n&= 5\\sqrt{3} - 4\\sqrt{3} + 4\\sqrt{3} = 5\\sqrt{3}\n\\end{aligned}$$\n\n2. On multiplie numérateur et dénominateur par l’**expression conjuguée** $\\sqrt{5} + \\sqrt{2}$ :\n$$B = \\frac{\\sqrt{5} + \\sqrt{2}}{(\\sqrt{5} - \\sqrt{2})(\\sqrt{5} + \\sqrt{2})} = \\frac{\\sqrt{5} + \\sqrt{2}}{(\\sqrt{5})^2 - (\\sqrt{2})^2} = \\frac{\\sqrt{5} + \\sqrt{2}}{5 - 2} = \\frac{\\sqrt{5} + \\sqrt{2}}{3}$$'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Identités remarquables, développement et factorisation',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Les trois identités remarquables',
              badge: 'Fondamental',
              content: 'Pour tous réels $a$ et $b$ :\n\n$$\\begin{aligned}\n(a + b)^2 &= a^2 + 2ab + b^2 \\\\\n(a - b)^2 &= a^2 - 2ab + b^2 \\\\\n(a - b)(a + b) &= a^2 - b^2\n\\end{aligned}$$\n\nLues de gauche à droite, elles permettent de **développer** ; lues de droite à gauche, elles permettent de **factoriser**.'
            },
            {
              type: 'method',
              title: 'Méthode — Stratégie de factorisation d’une expression littérale',
              steps: [
                'Chercher d’abord un **facteur commun** apparent (numérique, monôme ou parenthèse), ou caché par un signe opposé : $(b - a) = -(a - b)$.',
                'S’il n’y a pas de facteur commun, reconnaître une **identité remarquable** : en priorité une différence de deux carrés $A^2 - B^2 = (A - B)(A + B)$ (même lorsque $B$ n’est pas un carré d’entier : $x^2 - 5 = (x - \\sqrt{5})(x + \\sqrt{5})$).',
                'Si une partie seulement se factorise, la factoriser pour faire apparaître un facteur commun global.',
                'Toujours vérifier mentalement la factorisation en testant une valeur simple (comme $x = 0$ ou $x = 1$).'
              ],
              content: 'Réflexe d’examen : pour résoudre $f(x) = 0$ ou étudier un signe, choisir la **forme factorisée** ; pour résoudre $f(x) = c$ (terme constant), la **forme développée** fait souvent disparaître $c$.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Factorisations expertes',
              statement: 'Factoriser dans $\\mathbb{R}$ :\n1. $A(x) = (2x - 1)^2 - (x + 3)^2$\n2. $B(x) = 9x^2 - 12x + 4 + (3x - 2)(x + 5)$',
              solution: '1. On reconnaît $U^2 - V^2$ avec $U = 2x - 1$ et $V = x + 3$ :\n$$\\begin{aligned}\nA(x) &= [(2x - 1) - (x + 3)]\\,[(2x - 1) + (x + 3)] \\\\\n&= (2x - 1 - x - 3)(2x - 1 + x + 3) \\\\\n&= (x - 4)(3x + 2)\n\\end{aligned}$$\n*Contrôle rapide en $x = 0$* : $(-1)^2 - 3^2 = -8$ et $(-4) \\times 2 = -8$. Cohérent.\n\n2. On factorise d’abord $9x^2 - 12x + 4 = (3x - 2)^2$, ce qui révèle le facteur commun $(3x - 2)$ :\n$$\\begin{aligned}\nB(x) &= (3x - 2)^2 + (3x - 2)(x + 5) \\\\\n&= (3x - 2)[(3x - 2) + (x + 5)] \\\\\n&= (3x - 2)(4x + 3)\n\\end{aligned}$$'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Résolution d’équations : produit nul, quotient nul et x² = a',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Équation produit nul et équation quotient nul',
              content: 'Pour toutes expressions algébriques $A(x)$ et $B(x)$ :\n\n- **Produit nul** : un produit de facteurs est nul si et seulement si l’un au moins des facteurs est nul :\n$$A(x) \\times B(x) = 0 \\iff A(x) = 0 \\quad \\text{ou} \\quad B(x) = 0$$\n- **Quotient nul** : un quotient est nul si et seulement si son numérateur est nul **et** son dénominateur est non nul :\n$$\\frac{A(x)}{B(x)} = 0 \\iff \\bigl(A(x) = 0 \\quad \\text{et} \\quad B(x) \\neq 0\\bigr)$$'
            },
            {
              type: 'theorem',
              title: 'Théorème — Résolution de l’équation x² = a',
              badge: 'Fondamental',
              content: 'Soit $a \\in \\mathbb{R}$. Les solutions réelles de l’équation $x^2 = a$ dépendent du signe de $a$ :\n\n- Si $a < 0$ : l’équation n’admet **aucune solution réelle**, $\\mathcal{S} = \\emptyset$.\n- Si $a = 0$ : l’équation admet une **unique solution**, $\\mathcal{S} = \\{0\\}$.\n- Si $a > 0$ : l’équation admet **deux solutions opposées**, $\\mathcal{S} = \\{-\\sqrt{a}\\,;\\,\\sqrt{a}\\}$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Résolution de x² = a par factorisation',
              exigible: false,
              content: '- Si $a < 0$, comme $x^2 \\ge 0$ pour tout $x \\in \\mathbb{R}$, l’égalité $x^2 = a$ est impossible.\n- Si $a = 0$, $x^2 = 0 \\iff x \\times x = 0 \\iff x = 0$.\n- Si $a > 0$, $\\sqrt{a}$ existe et $(\\sqrt{a})^2 = a$. Ainsi :\n$$x^2 = a \\iff x^2 - (\\sqrt{a})^2 = 0 \\iff (x - \\sqrt{a})(x + \\sqrt{a}) = 0 \\iff x = \\sqrt{a} \\text{ ou } x = -\\sqrt{a}$$'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Ne jamais diviser par une expression contenant l’inconnue',
              content: 'Pour résoudre $x^2 = 3x$, **ne surtout pas diviser par $x$** : on perdrait la solution $x = 0$ !\n\nLa rédaction irréprochable consiste à tout regrouper dans un membre et à factoriser :\n\n$$x^2 = 3x \\iff x^2 - 3x = 0 \\iff x(x - 3) = 0 \\iff x = 0 \\text{ ou } x = 3$$\n\nDe même, pour une équation comportant un dénominateur, **commencer systématiquement** par déterminer l’ensemble de définition (valeurs interdites) avant tout produit en croix.'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Inéquations et tableaux de signes',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Opérations sur les inégalités et signe de ax + b',
              content: '1. Ajouter ou soustraire un même réel aux deux membres d’une inégalité **conserve son sens**.\n2. Multiplier ou diviser les deux membres par un réel $k > 0$ **conserve son sens** ; par un réel $k < 0$, **inverse son sens**.\n3. Pour $a \\neq 0$, l’expression affine $ax + b$ s’annule en $x_0 = -\\dfrac{b}{a}$. Elle est du **signe de $a$** pour $x > x_0$ (à droite du zéro) et du **signe contraire de $a$** pour $x < x_0$ (à gauche du zéro).'
            },
            {
              type: 'method',
              title: 'Méthode — Résoudre une inéquation produit ou quotient par tableau de signes',
              steps: [
                'Déterminer les éventuelles **valeurs interdites** (racines du dénominateur).',
                'Se ramener impérativement à une **comparaison à $0$** (jamais de tableau de signes pour $A(x)B(x) \\ge 2$ !).',
                'Factoriser le membre non nul (ou réduire au même dénominateur pour obtenir un **unique quotient** de facteurs du 1er degré).',
                'Chercher la racine de chaque facteur affine et placer toutes ces valeurs par **ordre croissant** sur la ligne des $x$.',
                'Compléter le signe de chaque ligne, appliquer la règle des signes par colonne en plaçant une **double barre** sous les valeurs interdites, puis lire l’ensemble solution sous forme d’intervalle(s).'
              ]
            },
            {
              type: 'variation',
              title: 'Tableau de signes du produit P(x) = (2x − 4)(−x + 3)',
              x: ['-\\infty', '2', '3', '+\\infty'],
              rows: [
                { label: '$2x - 4$', type: 'sign', values: ['-', '0', '+', '', '+'] },
                { label: '$-x + 3$', type: 'sign', values: ['+', '', '+', '0', '-'] },
                { label: '$P(x)$', type: 'sign', values: ['-', '0', '+', '0', '-'] }
              ]
            },
            {
              type: 'prose',
              content: 'D’après le tableau ci-dessus, l’inéquation $(2x - 4)(-x + 3) \\ge 0$ a pour ensemble solution $\\mathcal{S} = [2\\,;\\,3]$ (crochets fermés car l’inégalité est large et aucune valeur n’est interdite).'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Inéquation quotient avec valeur interdite',
              statement: 'Résoudre dans $\\mathbb{R}$ l’inéquation : $\\dfrac{3x - 6}{x + 1} < 0$.',
              solution: '**Ensemble de définition** : le dénominateur s’annule pour $x + 1 = 0 \\iff x = -1$. La valeur interdite est $-1$ ($D = \\mathbb{R} \\setminus \\{-1\\}$).\n\n**Racine du numérateur** : $3x - 6 = 0 \\iff x = 2$.\n- $3x - 6$ a un coefficient directeur $a = 3 > 0$ : négatif avant $2$, positif après $2$.\n- $x + 1$ a un coefficient directeur $a = 1 > 0$ : négatif avant $-1$, positif après $-1$.\n\nOn lit le signe du quotient dans le tableau ci-dessous : l’inégalité étant **stricte** et $-1$ étant interdite, les deux bornes sont exclues. L’ensemble solution est :\n$$\\mathcal{S} = ]-1\\,;\\,2[$$'
            },
            {
              type: 'variation',
              title: 'Tableau de signes du quotient Q(x) = (3x − 6) / (x + 1)',
              x: ['-\\infty', '-1', '2', '+\\infty'],
              rows: [
                { label: '$3x - 6$', type: 'sign', values: ['-', '', '-', '0', '+'] },
                { label: '$x + 1$', type: 'sign', values: ['-', '0', '+', '', '+'] },
                { label: '$Q(x)$', type: 'sign', values: ['+', '||', '-', '0', '+'] }
              ]
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa)',
              content: 'L’erreur la plus fréquente en passant de la Seconde à la Première dans une inéquation comme $\\dfrac{3x - 6}{x + 1} < 2$ consiste à « multiplier par $x + 1$ » : c’est **faux** car on ignore le signe de $x + 1$ ! On passe impérativement tout dans un membre :\n\n$$\\frac{3x - 6}{x + 1} - 2 < 0 \\iff \\frac{(3x - 6) - 2(x + 1)}{x + 1} < 0 \\iff \\frac{x - 8}{x + 1} < 0$$\n\nCette discipline de réduction à zéro puis factorisation est universelle : elle prépare directement l’étude du signe du trinôme et de la dérivée en Première Spécialité.'
            }
          ]
        }
      ],
      summary: [
        'Racines carrées : $\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$ ($a,b \\ge 0$), $\\sqrt{x^2} = |x|$, et $\\sqrt{a+b} < \\sqrt{a} + \\sqrt{b}$ pour $a,b > 0$.',
        'Équation $x^2 = a$ : aucune solution si $a < 0$, $\\{0\\}$ si $a = 0$, $\\{-\\sqrt{a}\\,;\\,\\sqrt{a}\\}$ si $a > 0$.',
        'Équation quotient $\\dfrac{A(x)}{B(x)} = 0 \\iff A(x) = 0 \\text{ et } B(x) \\neq 0$ : toujours écarter les valeurs interdites en début de résolution.',
        'Inéquation produit/quotient : se ramener à $0$, factoriser en facteurs du 1er degré, dresser le tableau de signes avec double barre sous chaque valeur interdite.'
      ]
    },

    /* =========================================================================
       2de-3 : Généralités sur les fonctions
       ========================================================================= */
    {
      id: '2de-3',
      level: '2de',
      number: 3,
      title: 'Généralités sur les fonctions',
      subtitle: 'Ensemble de définition, courbe représentative, parité, variations, extremums et résolutions graphiques',
      duration: '3h30 d’étude',
      prerequisites: [
        'Notion d’image et d’antécédent (3e)',
        'Intervalles de $\\mathbb{R}$ et repère du plan',
        'Résolution d’équations et d’inéquations simples'
      ],
      objectives: [
        'Déterminer l’ensemble de définition d’une fonction et utiliser le vocabulaire rigoureux',
        'Résoudre graphiquement des équations $f(x) = k$, $f(x) = g(x)$ et des inéquations associées',
        'Étudier la parité d’une fonction (domaine symétrique + calcul de $f(-x)$)',
        'Définir, traduire et exploiter un tableau de variations ainsi que les extremums sur un intervalle'
      ],
      agregIntro: 'La notion de fonction est l’épine dorsale de l’analyse moderne. En Seconde, vous devez absolument acquérir la précision lexicale qui sépare l’objet mathématique $f$ (la fonction) du nombre réel $f(x)$ (l’image de $x$), maîtriser les définitions quantifiées de la monotonie et des extremums, et savoir articuler registre graphique et registre algébrique.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Ensemble de définition et courbe représentative',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Fonction numérique et courbe représentative',
              content: 'Soit $D$ une partie de $\\mathbb{R}$ (souvent un intervalle ou une réunion d’intervalles). Définir une **fonction** $f$ sur $D$, c’est associer à chaque réel $x \\in D$ un **unique** réel noté $f(x)$.\n\n- $D$ (noté $D_f$) est l’**ensemble de définition** de $f$.\n- $f(x)$ est l’**image** de $x$ par $f$. Un réel $x \\in D_f$ possède une **unique** image.\n- Si $y = f(x)$, on dit que $x$ est un **antécédent** de $y$ par $f$. Un réel $y$ peut posséder $0$, $1$, plusieurs, ou une infinité d’antécédents.\n- Dans un repère $(O\\,;\\,\\vec{i},\\vec{j})$, la **courbe représentative** $\\mathcal{C}_f$ est l’ensemble des points $M(x\\,;\\,y)$ tels que $x \\in D_f$ et $y = f(x)$ :\n\n$$M(x\\,;\\,y) \\in \\mathcal{C}_f \\iff \\bigl(x \\in D_f \\quad \\text{et} \\quad y = f(x)\\bigr)$$'
            },
            {
              type: 'method',
              title: 'Méthode — Déterminer un ensemble de définition D_f',
              steps: [
                'Repérer tout **dénominateur** : l’expression au dénominateur doit être **non nulle** ($B(x) \\neq 0$).',
                'Repérer toute **racine carrée** : le radicande doit être **positif ou nul** ($A(x) \\ge 0$).',
                'Si une racine carrée se trouve au dénominateur ($\\frac{1}{\\sqrt{A(x)}}$), combiner les deux conditions : $A(x) > 0$.',
                'Écrire l’ensemble solution sous forme d’intervalle ou de réunion d’intervalles.'
              ]
            },
            {
              type: 'svg',
              title: 'Lecture graphique d’une image et d’antécédents sur C_f',
              caption: 'Un réel x0 a une unique image y0 = f(x0) ; ici le réel k possède trois antécédents x1, x2, x3 (intersections avec la droite horizontale y = k).',
              svg: '<svg viewBox="0 0 500 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Courbe représentative, image et antécédents"><defs><marker id="arr-2de3-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/></marker></defs><g stroke="#e2e8f0" stroke-width="1"><line x1="60" y1="30" x2="60" y2="210"/><line x1="140" y1="30" x2="140" y2="210"/><line x1="220" y1="30" x2="220" y2="210"/><line x1="300" y1="30" x2="300" y2="210"/><line x1="380" y1="30" x2="380" y2="210"/><line x1="460" y1="30" x2="460" y2="210"/><line x1="40" y1="50" x2="475" y2="50"/><line x1="40" y1="110" x2="475" y2="110"/><line x1="40" y1="170" x2="475" y2="170"/></g><line x1="40" y1="170" x2="480" y2="170" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-2de3-1)"/><line x1="220" y1="220" x2="220" y2="22" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-2de3-1)"/><text x="472" y="186" font-family="Georgia, serif" font-size="13" font-style="italic" fill="#334155">x</text><text x="204" y="30" font-family="Georgia, serif" font-size="13" font-style="italic" fill="#334155">y</text><text x="206" y="185" font-family="Georgia, serif" font-size="12" fill="#334155">O</text><path d="M 75 190 C 125 35, 195 35, 250 118 C 305 200, 370 190, 445 55" fill="none" stroke="#1d4ed8" stroke-width="2.6"/><text x="442" y="45" font-family="Georgia, serif" font-size="14" font-weight="700" font-style="italic" fill="#1d4ed8">C_f</text><line x1="55" y1="110" x2="465" y2="110" stroke="#b45309" stroke-width="1.5" stroke-dasharray="6 4"/><text x="195" y="104" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#b45309">y = k</text><line x1="108" y1="110" x2="108" y2="170" stroke="#b45309" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="244" y1="110" x2="244" y2="170" stroke="#b45309" stroke-width="1.2" stroke-dasharray="3 3"/><line x1="406" y1="110" x2="406" y2="170" stroke="#b45309" stroke-width="1.2" stroke-dasharray="3 3"/><circle cx="108" cy="110" r="4" fill="#b45309"/><circle cx="244" cy="110" r="4" fill="#b45309"/><circle cx="406" cy="110" r="4" fill="#b45309"/><text x="100" y="186" font-family="Georgia, serif" font-size="12" fill="#b45309">x₁</text><text x="238" y="186" font-family="Georgia, serif" font-size="12" fill="#b45309">x₂</text><text x="400" y="186" font-family="Georgia, serif" font-size="12" fill="#b45309">x₃</text><line x1="158" y1="170" x2="158" y2="62" stroke="#047857" stroke-width="1.4" stroke-dasharray="3 3"/><line x1="158" y1="62" x2="220" y2="62" stroke="#047857" stroke-width="1.4" stroke-dasharray="3 3"/><circle cx="158" cy="62" r="4.5" fill="#047857"/><text x="150" y="186" font-family="Georgia, serif" font-size="12" font-weight="700" fill="#047857">x₀</text><text x="226" y="66" font-family="Georgia, serif" font-size="12" font-weight="700" fill="#047857">f(x₀)</text></svg>'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Résolutions graphiques d’équations et d’inéquations',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Dictionnaire algébrique / géométrique',
              content: 'Soient $f$ et $g$ deux fonctions définies sur $D$, de courbes respectives $\\mathcal{C}_f$ et $\\mathcal{C}_g$, et $k \\in \\mathbb{R}$ :\n\n- **Équation $f(x) = k$** : les solutions sont les **abscisses** des points d’intersection de $\\mathcal{C}_f$ avec la droite horizontale d’équation $y = k$.\n- **Inéquation $f(x) \\le k$** (resp. $f(x) > k$) : les solutions sont les **abscisses** des points de $\\mathcal{C}_f$ situés **en dessous ou sur** (resp. **strictement au-dessus de**) la droite $y = k$.\n- **Équation $f(x) = g(x)$** : les solutions sont les **abscisses** des points d’intersection de $\\mathcal{C}_f$ et $\\mathcal{C}_g$.\n- **Inéquation $f(x) < g(x)$** : les solutions sont les **abscisses** des points où $\\mathcal{C}_f$ est **strictement en dessous** de $\\mathcal{C}_g$.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Lecture graphique ≠ démonstration',
              content: 'Une lecture graphique ne fournit que des **valeurs approchées** (ou conjecturées) et ne constitue **jamais** une preuve algébrique. Sur une copie, indiquez toujours explicitement : *« Par lecture graphique, avec la précision permise par le graphique, les solutions sont les abscisses des points… »* et veillez à lire les **abscisses** (sur l’axe horizontal) et non les ordonnées !'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Parité d’une fonction',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Fonction paire, fonction impaire',
              content: 'Soit $f$ une fonction définie sur un ensemble $D_f$.\n\nOn dit que $D_f$ est **centré en $0$** (ou symétrique par rapport à $0$) lorsque :\n$$\\forall x \\in D_f, \\quad -x \\in D_f$$\n\nEn supposant $D_f$ centré en $0$ :\n- $f$ est **paire** si $\\forall x \\in D_f,\\; f(-x) = f(x)$.\n- $f$ est **impaire** si $\\forall x \\in D_f,\\; f(-x) = -f(x)$.'
            },
            {
              type: 'property',
              title: 'Propriété — Interprétation graphique de la parité',
              content: 'Dans un repère **orthogonal** :\n\n- Une fonction est **paire** si et seulement si sa courbe $\\mathcal{C}_f$ est symétrique par rapport à l’**axe des ordonnées** $(Oy)$.\n- Une fonction est **impaire** si et seulement si sa courbe $\\mathcal{C}_f$ est symétrique par rapport à l’**origine $O$** du repère (et si $0 \\in D_f$, alors nécessairement $f(0) = 0$ !).'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Étudier la parité de trois fonctions',
              statement: 'Étudier la parité des fonctions suivantes sur $\\mathbb{R}$ :\n1. $f(x) = \\dfrac{x}{x^2 + 1}$ ; 2. $g(x) = x^2 - 2|x|$ ; 3. $h(x) = x^2 + x$.',
              solution: 'Les trois fonctions sont définies sur $\\mathbb{R}$ (pour $f$, $x^2 + 1 \\ge 1 > 0$ ne s’annule jamais), qui est **centré en $0$**.\n\n1. Pour tout $x \\in \\mathbb{R}$ :\n$$f(-x) = \\frac{-x}{(-x)^2 + 1} = \\frac{-x}{x^2 + 1} = -f(x)$$\nDonc $f$ est **impaire**.\n\n2. Pour tout $x \\in \\mathbb{R}$, $(-x)^2 = x^2$ et $|-x| = |x|$, donc :\n$$g(-x) = (-x)^2 - 2|-x| = x^2 - 2|x| = g(x)$$\nDonc $g$ est **paire**.\n\n3. On teste une valeur particulière (un seul contre-exemple suffit pour infirmer une propriété universelle !) : $h(1) = 1 + 1 = 2$ et $h(-1) = 1 - 1 = 0$. Comme $h(-1) \\neq h(1)$ et $h(-1) \\neq -h(1)$, la fonction $h$ n’est **ni paire ni impaire**.'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — L’oubli de la symétrie du domaine',
              content: 'Ne jamais écrire « $f(-x) = f(x)$ donc $f$ est paire » sans vérifier **d’abord** que $D_f$ est centré en $0$ ! Par exemple, la fonction $f : x \\mapsto x^2$ restreinte à l’intervalle $[-1\\,;\\,3]$ n’est **pas** paire, car $2 \\in [-1\\,;\\,3]$ mais $-2 \\notin [-1\\,;\\,3]$.'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Variations et extremums sur un intervalle',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Fonctions croissantes, décroissantes et monotones',
              content: 'Soit $f$ une fonction définie sur un **intervalle** $I$.\n\n- $f$ est **croissante** (resp. **strictement croissante**) sur $I$ si, pour tous réels $a, b \\in I$ :\n$$a < b \\implies f(a) \\le f(b) \\qquad \\bigl(\\text{resp. } a < b \\implies f(a) < f(b)\\bigr)$$\nUne fonction croissante *conserve l’ordre*.\n- $f$ est **décroissante** (resp. **strictement décroissante**) sur $I$ si, pour tous réels $a, b \\in I$ :\n$$a < b \\implies f(a) \\ge f(b) \\qquad \\bigl(\\text{resp. } a < b \\implies f(a) > f(b)\\bigr)$$\nUne fonction décroissante *inverse l’ordre*.\n- $f$ est **constante** sur $I$ si pour tous $a, b \\in I$, $f(a) = f(b)$.\n- $f$ est **monotone** sur $I$ si elle est croissante sur $I$ ou décroissante sur $I$.'
            },
            {
              type: 'definition',
              title: 'Définition — Maximum et minimum sur un intervalle',
              content: 'Soit $f$ définie sur un intervalle $I$ et $M, m \\in \\mathbb{R}$.\n\n- $M$ est le **maximum** de $f$ sur $I$ (atteint en $x_0 \\in I$) si les **deux** conditions suivantes sont réunies :\n$$\\forall x \\in I,\\; f(x) \\le M \\qquad \\textbf{et} \\qquad \\exists x_0 \\in I,\\; f(x_0) = M$$\n- $m$ est le **minimum** de $f$ sur $I$ (atteint en $x_1 \\in I$) si :\n$$\\forall x \\in I,\\; f(x) \\ge m \\qquad \\textbf{et} \\qquad \\exists x_1 \\in I,\\; f(x_1) = m$$'
            },
            {
              type: 'variation',
              title: 'Exemple de tableau de variations complet sur [−4 ; 5]',
              x: ['-4', '-1', '2', '5'],
              rows: [
                {
                  label: '$f(x)$',
                  type: 'var',
                  points: [
                    { pos: 'bottom', val: '$1$' },
                    { pos: 'top', val: '$4$' },
                    { pos: 'bottom', val: '$-3$' },
                    { pos: 'top', val: '$2$' }
                  ]
                }
              ]
            },
            {
              type: 'example',
              title: 'Exemple résolu — Exploiter un tableau de variations',
              statement: 'On considère la fonction $f$ dont le tableau de variations sur $[-4\\,;\\,5]$ est donné ci-dessus.\n1. Déterminer le maximum et le minimum de $f$ sur $[-4\\,;\\,5]$, puis sur $[-4\\,;\\,2]$.\n2. Comparer, lorsque c’est possible : $f(-3)$ et $f(-2)$ ; $f(0)$ et $f(1)$ ; $f(-2)$ et $f(3)$.',
              solution: '1. Sur $[-4\\,;\\,5]$, les valeurs de $f$ varient de $1$ à $4$, puis de $4$ à $-3$, puis de $-3$ à $2$. Ainsi :\n- Le **maximum** de $f$ sur $[-4\\,;\\,5]$ est $4$, atteint en $x = -1$.\n- Le **minimum** de $f$ sur $[-4\\,;\\,5]$ est $-3$, atteint en $x = 2$.\nSur $[-4\\,;\\,2]$, le maximum reste $4$ (atteint en $-1$) et le minimum reste $-3$ (atteint en $2$).\n\n2. Comparaisons rigoureuses :\n- $-3 < -2$ appartiennent tous deux à $[-4\\,;\\,-1]$, intervalle sur lequel $f$ est croissante : donc $f(-3) \\le f(-2)$.\n- $0 < 1$ appartiennent à $[-1\\,;\\,2]$, où $f$ est décroissante : donc $f(0) \\ge f(1)$.\n- On a $f(-2) \\in [1\\,;\\,4]$ et $f(3) \\in [-3\\,;\\,2]$ : ces intervalles se chevauchent ($[1\\,;\\,2]$), donc **le tableau ne permet pas de comparer** $f(-2)$ et $f(3)$ !'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa)',
              content: 'Deux précisions de haut niveau à retenir dès la Seconde :\n\n1. **On ne dit jamais qu’une fonction est monotone sur une réunion d’intervalles** sans précaution : par exemple, $x \\mapsto \\frac{1}{x}$ est strictement décroissante sur $]-\\infty\\,;\\,0[$ et sur $]0\\,;\\,+\\infty[$, mais **pas** sur $\\mathbb{R}^*$, car $-1 < 1$ et pourtant $\\frac{1}{-1} = -1 < 1 = \\frac{1}{1}$.\n2. **Majorant vs Maximum** : dire que $f(x) \\le 10$ pour tout $x \\in I$ prouve que $10$ est un *majorant* de $f$, pas que $10$ est le *maximum* ! Pour conclure au maximum, il faut **impérativement** exhiber $x_0 \\in I$ tel que $f(x_0) = 10$.'
            }
          ]
        }
      ],
      summary: [
        'Toujours distinguer $f$ (la fonction) de $f(x)$ (l’image de $x$) ; l’ensemble de définition $D_f$ exclut les valeurs annulant un dénominateur ou rendant un radicande négatif.',
        'Parité : vérifier **d’abord** que $D_f$ est centré en $0$, puis calculer $f(-x)$ ($f(-x)=f(x)$ paire, symétrie / $(Oy)$ ; $f(-x)=-f(x)$ impaire, symétrie / $O$).',
        'Une fonction croissante sur $I$ conserve l’ordre ; une fonction décroissante sur $I$ l’inverse.',
        'Un extremum $M$ sur $I$ exige deux preuves : une inégalité valable pour tout $x \\in I$ **et** l’existence d’un réel $x_0 \\in I$ où la valeur $M$ est atteinte.'
      ]
    },

    /* =========================================================================
       2de-4 : Fonctions de référence
       ========================================================================= */
    {
      id: '2de-4',
      level: '2de',
      number: 4,
      title: 'Fonctions de référence',
      subtitle: 'Fonctions affines, carré, cube, inverse et racine carrée : variations, courbes et positions relatives',
      duration: '4h d’étude',
      prerequisites: [
        'Identités remarquables et racines carrées (chapitre 2)',
        'Sens de variation, parité et tableaux de variations (chapitre 3)'
      ],
      objectives: [
        'Connaître par cœur les ensembles de définition, parités, variations et allures des 5 fonctions de référence',
        'Démontrer rigoureusement les variations des fonctions carré, cube, inverse et racine carrée',
        'Résoudre équations et inéquations du type $x^2 \\le k$, $\\frac{1}{x} > k$, $\\sqrt{x} \\le k$ et $x^3 = k$',
        'Connaître et démontrer les positions relatives des courbes de $x$, $x^2$, $x^3$ et $\\sqrt{x}$ sur $[0\\,;\\,+\\infty[$'
      ],
      agregIntro: 'Ces cinq fonctions constituent l’alphabet de l’analyse au lycée. Toute étude d’inéquation non linéaire en Seconde et toute construction de fonction composée en Première s’appuient sur elles. Le jury exige non seulement la connaissance instantanée de leurs tableaux de variations, mais aussi la capacité à démontrer leurs sens de variation par factorisation ou quantité conjuguée.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Fonctions affines et taux d’accroissement',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Fonction affine',
              content: 'Une fonction $f$ définie sur $\\mathbb{R}$ est dite **affine** s’il existe deux réels $a$ et $b$ tels que :\n\n$$\\forall x \\in \\mathbb{R}, \\quad f(x) = ax + b$$\n\n- $a$ est le **coefficient directeur** (ou pente) ; $b = f(0)$ est l’**ordonnée à l’origine**.\n- Si $b = 0$, $f$ est **linéaire** ; si $a = 0$, $f$ est **constante**.\n- Sa courbe représentative est une droite non parallèle à l’axe des ordonnées.'
            },
            {
              type: 'property',
              title: 'Propriété — Caractérisation par le taux d’accroissement, variations et signe',
              content: '1. **Taux d’accroissement constant** : une fonction $f$ sur $\\mathbb{R}$ est affine de coefficient directeur $a$ si et seulement si pour tous réels distincts $x_1 \\neq x_2$ :\n$$\\frac{f(x_2) - f(x_1)}{x_2 - x_1} = a$$\n2. **Sens de variation** : si $a > 0$, $f$ est strictement croissante sur $\\mathbb{R}$ ; si $a < 0$, $f$ est strictement décroissante sur $\\mathbb{R}$ ; si $a = 0$, $f$ est constante.\n3. **Signe** (pour $a \\neq 0$) : $f(x)$ s’annule en $x_0 = -\\dfrac{b}{a}$, est du signe de $-a$ sur $]-\\infty\\,;\\,x_0[$ et du signe de $a$ sur $]x_0\\,;\\,+\\infty[$.'
            },
            {
              type: 'variation',
              title: 'Variations et signe de f(x) = ax + b dans le cas a > 0',
              x: ['-\\infty', '-\\frac{b}{a}', '+\\infty'],
              rows: [
                { label: '$ax + b$', type: 'sign', values: ['-', '0', '+'] },
                {
                  label: '$f(x)$',
                  type: 'var',
                  points: [
                    { pos: 'bottom', val: '$-\\infty$' },
                    { pos: 'mid', val: '$0$' },
                    { pos: 'top', val: '$+\\infty$' }
                  ]
                }
              ]
            },
            {
              type: 'example',
              title: 'Exemple résolu — Déterminer l’expression d’une fonction affine',
              statement: 'Déterminer la fonction affine $f$ telle que $f(1) = 5$ et $f(4) = -1$, puis résoudre $f(x) \\ge 0$.',
              solution: 'Le coefficient directeur vaut :\n$$a = \\frac{f(4) - f(1)}{4 - 1} = \\frac{-1 - 5}{3} = -2$$\nAinsi $f(x) = -2x + b$. Or $f(1) = 5 \\iff -2(1) + b = 5 \\iff b = 7$.\nDonc $f(x) = -2x + 7$.\n\nComme $a = -2 < 0$, $f$ est strictement décroissante sur $\\mathbb{R}$ et s’annule en $x_0 = \\dfrac{7}{2}$. Donc :\n$$f(x) \\ge 0 \\iff x \\in \\left]-\\infty\\,;\\,\\frac{7}{2}\\right]$$'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Fonction carré et fonction cube',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Étude de la fonction carré (x ↦ x²)',
              badge: 'Exigible',
              content: 'La fonction carré $f : x \\mapsto x^2$ est définie sur $\\mathbb{R}$, **paire** (sa courbe est une **parabole** de sommet $O(0\\,;\\,0)$ et d’axe de symétrie $(Oy)$), **strictement décroissante** sur $]-\\infty\\,;\\,0]$ et **strictement croissante** sur $[0\\,;\\,+\\infty[$. Elle admet un minimum global égal à $0$, atteint en $0$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Sens de variation de la fonction carré',
              exigible: true,
              content: 'Soient $a$ et $b$ deux réels tels que $a < b$. Calculons la différence $f(b) - f(a)$ :\n\n$$f(b) - f(a) = b^2 - a^2 = (b - a)(b + a)$$\n\nComme $a < b$, le facteur $b - a$ est **strictement positif**.\n- **Sur $[0\\,;\\,+\\infty[$** : $0 \\le a < b \\implies a + b > 0$. Donc $(b - a)(a + b) > 0$, soit $a^2 < b^2$ : la fonction carré est strictement croissante sur $[0\\,;\\,+\\infty[$.\n- **Sur $]-\\infty\\,;\\,0]$** : $a < b \\le 0 \\implies a + b < 0$. Donc $(b - a)(a + b) < 0$, soit $a^2 > b^2$ : la fonction carré est strictement décroissante sur $]-\\infty\\,;\\,0]$.'
            },
            {
              type: 'variation',
              title: 'Tableau de variations de la fonction carré (x ↦ x²)',
              x: ['-\\infty', '0', '+\\infty'],
              rows: [
                {
                  label: '$x^2$',
                  type: 'var',
                  points: [
                    { pos: 'top', val: '$+\\infty$' },
                    { pos: 'bottom', val: '$0$' },
                    { pos: 'top', val: '$+\\infty$' }
                  ]
                }
              ]
            },
            {
              type: 'theorem',
              title: 'Théorème — Étude de la fonction cube (x ↦ x³)',
              badge: 'Exigible',
              content: 'La fonction cube $g : x \\mapsto x^3$ est définie sur $\\mathbb{R}$, **impaire** (sa courbe est symétrique par rapport à l’origine $O$) et **strictement croissante** sur $\\mathbb{R}$ tout entier. En particulier, pour tout réel $k$, l’équation $x^3 = k$ admet une unique solution réelle (notée $\\sqrt[3]{k}$).'
            },
            {
              type: 'proof',
              title: 'Démonstration — Sens de variation de la fonction cube',
              exigible: true,
              content: 'Soient $a$ et $b$ deux réels tels que $a < b$. On vérifie par développement l’identité remarquable de degré $3$ :\n\n$$b^3 - a^3 = (b - a)(a^2 + ab + b^2)$$\n\nÉtudions le signe du second facteur en le mettant sous forme d’une somme de carrés :\n\n$$a^2 + ab + b^2 = \\left(a + \\frac{b}{2}\\right)^2 + \\frac{3}{4}b^2$$\n\nComme $a < b$, on ne peut avoir $a = b = 0$ simultanément, donc $\\left(a + \\frac{b}{2}\\right)^2 + \\frac{3}{4}b^2 > 0$.\nPuisque $b - a > 0$, le produit $(b - a)(a^2 + ab + b^2)$ est strictement positif, soit $a^3 < b^3$. La fonction cube est donc strictement croissante sur $\\mathbb{R}$.'
            },
            {
              type: 'variation',
              title: 'Tableau de variations de la fonction cube (x ↦ x³)',
              x: ['-\\infty', '0', '+\\infty'],
              rows: [
                {
                  label: '$x^3$',
                  type: 'var',
                  points: [
                    { pos: 'bottom', val: '$-\\infty$' },
                    { pos: 'mid', val: '$0$' },
                    { pos: 'top', val: '$+\\infty$' }
                  ]
                }
              ]
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Encadrer x² quand x change de signe',
              content: 'Si $-3 \\le x \\le 2$, **il est faux** d’écrire $(-3)^2 \\le x^2 \\le 2^2$ (ce qui donnerait $9 \\le x^2 \\le 4$, absurde !).\n\nIl faut **couper en $0$** grâce au tableau de variations :\n- Pour $-3 \\le x \\le 0$, décroissance : $0 \\le x^2 \\le 9$.\n- Pour $0 \\le x \\le 2$, croissance : $0 \\le x^2 \\le 4$.\nConclusion exacte : $0 \\le x^2 \\le 9$.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Fonction inverse et fonction racine carrée',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Étude de la fonction inverse (x ↦ 1/x)',
              badge: 'Exigible',
              content: 'La fonction inverse $h : x \\mapsto \\dfrac{1}{x}$ est définie sur $\\mathbb{R}^* = ]-\\infty\\,;\\,0[ \\cup ]0\\,;\\,+\\infty[$, **impaire** (sa courbe est une **hyperbole** symétrique par rapport à $O$), **strictement décroissante** sur $]-\\infty\\,;\\,0[$ et **strictement décroissante** sur $]0\\,;\\,+\\infty[$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Sens de variation de la fonction inverse',
              exigible: true,
              content: 'Soient $a$ et $b$ deux réels **de même signe** (tous deux dans $]0\\,;\\,+\\infty[$ ou tous deux dans $]-\\infty\\,;\\,0[$) tels que $a < b$. Calculons :\n\n$$\\frac{1}{b} - \\frac{1}{a} = \\frac{a - b}{ab}$$\n\n- Comme $a < b$, le numérateur $a - b$ est **strictement négatif**.\n- Comme $a$ et $b$ sont non nuls et de **même signe**, le produit $ab$ est **strictement positif**.\n\nPar quotient, $\\dfrac{1}{b} - \\dfrac{1}{a} < 0$, soit $\\dfrac{1}{b} < \\dfrac{1}{a}$. La fonction inverse est donc strictement décroissante sur chacun des deux intervalles $]-\\infty\\,;\\,0[$ et $]0\\,;\\,+\\infty[$.'
            },
            {
              type: 'variation',
              title: 'Tableau de variations de la fonction inverse (x ↦ 1/x)',
              x: ['-\\infty', '0', '+\\infty'],
              rows: [
                {
                  label: '$\\dfrac{1}{x}$',
                  type: 'var',
                  points: [
                    { pos: 'top', val: '$0$' },
                    { pos: 'mid', doubleBar: true, leftPos: 'bottom', leftVal: '$-\\infty$', rightPos: 'top', rightVal: '$+\\infty$' },
                    { pos: 'bottom', val: '$0$' }
                  ]
                }
              ]
            },
            {
              type: 'theorem',
              title: 'Théorème — Étude de la fonction racine carrée (x ↦ √x)',
              badge: 'Exigible',
              content: 'La fonction racine carrée $r : x \\mapsto \\sqrt{x}$ est définie sur $[0\\,;\\,+\\infty[$ (elle n’est ni paire ni impaire) et est **strictement croissante** sur $[0\\,;\\,+\\infty[$. Son minimum est $0$, atteint en $0$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Sens de variation de la fonction racine carrée',
              exigible: true,
              content: 'Soient $a, b \\in [0\\,;\\,+\\infty[$ tels que $a < b$. On a $b > 0$, donc $\\sqrt{b} > 0$ et $\\sqrt{a} + \\sqrt{b} > 0$. Multiplions et divisons $\\sqrt{b} - \\sqrt{a}$ par la quantité conjuguée $\\sqrt{b} + \\sqrt{a}$ :\n\n$$\\sqrt{b} - \\sqrt{a} = \\frac{(\\sqrt{b} - \\sqrt{a})(\\sqrt{b} + \\sqrt{a})}{\\sqrt{b} + \\sqrt{a}} = \\frac{b - a}{\\sqrt{b} + \\sqrt{a}}$$\n\nLe numérateur $b - a$ est strictement positif et le dénominateur $\\sqrt{b} + \\sqrt{a}$ est strictement positif, donc $\\sqrt{b} - \\sqrt{a} > 0$, soit $\\sqrt{a} < \\sqrt{b}$. La fonction racine carrée est strictement croissante sur $[0\\,;\\,+\\infty[$.'
            },
            {
              type: 'variation',
              title: 'Tableau de variations de la fonction racine carrée (x ↦ √x)',
              x: ['0', '+\\infty'],
              rows: [
                {
                  label: '$\\sqrt{x}$',
                  type: 'var',
                  points: [
                    { pos: 'bottom', val: '$0$' },
                    { pos: 'top', val: '$+\\infty$' }
                  ]
                }
              ]
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Positions relatives des courbes sur [0 ; +∞[',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Comparaison de x³, x², x et √x sur [0 ; +∞[',
              badge: 'Exigible',
              content: 'Sur $[0\\,;\\,+\\infty[$, les courbes d’équations $y = x^3$, $y = x^2$, $y = x$ et $y = \\sqrt{x}$ se coupent toutes aux points $O(0\\,;\\,0)$ et $A(1\\,;\\,1)$, et leur ordre **s’inverse** au passage de $x = 1$ :\n\n- Pour tout $x \\in [0\\,;\\,1]$ : $\\quad 0 \\le x^3 \\le x^2 \\le x \\le \\sqrt{x} \\le 1$.\n- Pour tout $x \\in [1\\,;\\,+\\infty[$ : $\\quad 1 \\le \\sqrt{x} \\le x \\le x^2 \\le x^3$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Positions relatives par étude de différences',
              exigible: true,
              content: 'Pour tout réel $x \\ge 0$, étudions le signe des différences successives :\n\n1. $x^3 - x^2 = x^2(x - 1)$. Comme $x^2 \\ge 0$, $x^3 - x^2$ est du signe de $x - 1$ :\n   - si $0 \\le x \\le 1$, $x^3 \\le x^2$ ;\n   - si $x \\ge 1$, $x^2 \\le x^3$.\n\n2. $x^2 - x = x(x - 1)$. Comme $x \\ge 0$, $x^2 - x$ est du signe de $x - 1$ :\n   - si $0 \\le x \\le 1$, $x^2 \\le x$ ;\n   - si $x \\ge 1$, $x \\le x^2$.\n\n3. $x - \\sqrt{x} = \\sqrt{x}(\\sqrt{x} - 1)$. Comme la fonction racine carrée est croissante sur $[0\\,;\\,+\\infty[$ avec $\\sqrt{1} = 1$, $\\sqrt{x} - 1$ est du même signe que $x - 1$ :\n   - si $0 \\le x \\le 1$, $x \\le \\sqrt{x}$ ;\n   - si $x \\ge 1$, $\\sqrt{x} \\le x$.\n\nEn enchaînant ces trois inégalités, on obtient exactement l’ordre annoncé sur $[0\\,;\\,1]$ et sur $[1\\,;\\,+\\infty[$.'
            },
            {
              type: 'svg',
              title: 'Positions relatives des courbes y = √x, y = x, y = x² et y = x³ sur [0 ; 1,6]',
              caption: 'Inversion complète de l’ordre des quatre courbes au point A(1 ; 1) : avant 1, la racine domine ; après 1, le cube domine.',
              svg: '<svg viewBox="0 0 460 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Courbes comparées de racine de x, x, x carré et x cube"><defs><marker id="arr-2de4-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/></marker></defs><g stroke="#e2e8f0" stroke-width="1"><line x1="160" y1="20" x2="160" y2="245"/><line x1="270" y1="20" x2="270" y2="245"/><line x1="380" y1="20" x2="380" y2="245"/><line x1="50" y1="145" x2="430" y2="145"/><line x1="50" y1="45" x2="430" y2="45"/></g><line x1="40" y1="245" x2="440" y2="245" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-2de4-1)"/><line x1="50" y1="255" x2="50" y2="16" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-2de4-1)"/><line x1="270" y1="245" x2="270" y2="145" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="50" y1="145" x2="270" y2="145" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/><path d="M 50 245 L 380 95" fill="none" stroke="#475569" stroke-width="2" stroke-dasharray="6 4"/><path d="M 50 245 Q 75 180, 160 174 T 270 145 Q 325 133, 380 123" fill="none" stroke="#047857" stroke-width="2.4"/><path d="M 50 245 Q 160 245, 270 145 Q 315 100, 360 20" fill="none" stroke="#1d4ed8" stroke-width="2.4"/><path d="M 50 245 C 150 245, 225 225, 270 145 C 296 98, 312 58, 326 20" fill="none" stroke="#b45309" stroke-width="2.4"/><circle cx="50" cy="245" r="4" fill="#0f172a"/><circle cx="270" cy="145" r="4.5" fill="#0f172a"/><text x="36" y="260" font-family="Georgia, serif" font-size="13" fill="#334155">O</text><text x="266" y="263" font-family="Georgia, serif" font-size="13" fill="#334155">1</text><text x="35" y="149" font-family="Georgia, serif" font-size="13" fill="#334155">1</text><text x="278" y="156" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#0f172a">A(1;1)</text><text x="386" y="126" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#047857">y = √x</text><text x="386" y="96" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#475569">y = x</text><text x="366" y="34" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1d4ed8">y = x²</text><text x="275" y="32" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#b45309">y = x³</text></svg>'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa)',
              content: 'Observez géométriquement deux symétries remarquables qui prennent tout leur sens en Terminale et en CPGE :\n\n- Sur $[0\\,;\\,+\\infty[$, les courbes de $x \\mapsto x^2$ et $x \\mapsto \\sqrt{x}$ sont **symétriques par rapport à la première bissectrice** $y = x$, car ces deux fonctions sont **réciproques** l’une de l’autre sur $\\mathbb{R}_+$.\n- Sur $[0\\,;\\,+\\infty[$, les fonctions $x \\mapsto x^2$ et $x \\mapsto x^3$ sont **convexes** (courbe au-dessus de ses tangentes), tandis que $x \\mapsto \\sqrt{x}$ est **concave** (courbe en dessous de ses tangentes).'
            }
          ]
        }
      ],
      summary: [
        'Fonction affine $ax + b$ : taux d’accroissement constant égal à $a$, variations gouvernées par le signe de $a$.',
        'Fonction carré : paire, décroissante sur $]-\\infty\\,;\\,0]$, croissante sur $[0\\,;\\,+\\infty[$ (minimum $0$). Fonction cube : impaire, strictement croissante sur $\\mathbb{R}$.',
        'Fonction inverse : impaire, définie sur $\\mathbb{R}^*$, strictement décroissante sur $]-\\infty\\,;\\,0[$ et sur $]0\\,;\\,+\\infty[$. Fonction racine carrée : croissante sur $[0\\,;\\,+\\infty[$.',
        'Positions relatives : sur $[0\\,;\\,1]$, $x^3 \\le x^2 \\le x \\le \\sqrt{x}$ ; sur $[1\\,;\\,+\\infty[$, $\\sqrt{x} \\le x \\le x^2 \\le x^3$.'
      ]
    },

    /* =========================================================================
       2de-5 : Vecteurs du plan et colinéarité
       ========================================================================= */
    {
      id: '2de-5',
      level: '2de',
      number: 5,
      title: 'Vecteurs du plan et colinéarité',
      subtitle: 'Translation, relation de Chasles, coordonnées vectorielles, déterminant, alignement et parallélisme',
      duration: '4h d’étude',
      prerequisites: [
        'Symétrie, parallélogrammes et théorème de Pythagore',
        'Repérage dans le plan et calcul algébrique'
      ],
      objectives: [
        'Manipuler les vecteurs géométriquement : égalité, somme, relation de Chasles, multiplication par un réel',
        'Calculer en repère : coordonnées d’un vecteur, du milieu, norme et distance (en repère orthonormé)',
        'Calculer un déterminant de deux vecteurs pour caractériser la colinéarité',
        'Démontrer un alignement de points ou un parallélisme de droites avec et sans repère'
      ],
      agregIntro: 'L’introduction du calcul vectoriel et du déterminant constitue l’un des sauts conceptuels majeurs du lycée. Un vecteur unifie direction, sens et longueur en un objet algébrique que l’on peut additionner et multiplier par un scalaire. Le critère $\\det(\\vec{u}, \\vec{v}) = 0$ est la première brique de l’algèbre linéaire, discipline reine des classes préparatoires.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Approche géométrique : translation, égalité et somme vectorielle',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Vecteur associé à une translation',
              content: 'À toute translation qui envoie un point $A$ sur un point $B$ est associé un **vecteur** noté $\\overrightarrow{AB}$. Lorsque $A \\neq B$, il est entièrement caractérisé par :\n\n- sa **direction** : celle de la droite $(AB)$ ;\n- son **sens** : de $A$ vers $B$ ;\n- sa **norme** (longueur) : la distance $AB$, notée $\\|\\overrightarrow{AB}\\|$.\n\nSi $A = B$, le vecteur $\\overrightarrow{AA}$ est le **vecteur nul**, noté $\\vec{0}$ (sa norme vaut $0$, il n’a ni direction ni sens).'
            },
            {
              type: 'property',
              title: 'Propriété — Égalité vectorielle, parallélogramme et milieu',
              content: 'Pour tous points $A, B, C, D$ du plan :\n\n- $\\overrightarrow{AB} = \\overrightarrow{DC} \\iff ABCD$ est un parallélogramme (éventuellement aplati). *Attention à l’ordre des sommets* : l’égalité $\\overrightarrow{AB} = \\overrightarrow{CD}$ caractérise le parallélogramme $ABDC$ (et non $ABCD$) !\n- $I$ est le milieu du segment $[AB] \\iff \\overrightarrow{AI} = \\overrightarrow{IB} \\iff \\overrightarrow{IA} + \\overrightarrow{IB} = \\vec{0}$.\n- Le vecteur opposé de $\\overrightarrow{AB}$ est $-\\overrightarrow{AB} = \\overrightarrow{BA}$.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Relation de Chasles et règle du parallélogramme',
              badge: 'Fondamental',
              content: 'Pour tous points $A, B, C$ du plan :\n\n$$\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC} \\qquad \\text{(Relation de Chasles)}$$\n\nPour tous points $A, B, C, D$, $\\overrightarrow{AB} + \\overrightarrow{AC} = \\overrightarrow{AD} \\iff ABDC$ est un parallélogramme (règle du parallélogramme).\n\nPour tout réel $k$ et tout vecteur $\\vec{u} \\neq \\vec{0}$, le produit $k\\vec{u}$ est le vecteur de même direction que $\\vec{u}$, de norme $|k|\\,\\|\\vec{u}\\|$, de même sens que $\\vec{u}$ si $k > 0$ et de sens contraire si $k < 0$ (et $0\\vec{u} = \\vec{0}$).'
            },
            {
              type: 'svg',
              title: 'Relation de Chasles et règle du parallélogramme',
              caption: 'À gauche : enchaînement bout à bout AB + BC = AC (Chasles). À droite : somme de deux vecteurs de même origine AB + AC = AD.',
              svg: '<svg viewBox="0 0 520 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Relation de Chasles et règle du parallélogramme"><defs><marker id="arr-2de5-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/></marker><marker id="arr-2de5-g" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#047857"/></marker><marker id="arr-2de5-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"/></marker></defs><text x="65" y="24" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#1e3a8a">Relation de Chasles</text><line x1="40" y1="145" x2="142" y2="62" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#arr-2de5-b)"/><line x1="145" y1="60" x2="228" y2="112" stroke="#047857" stroke-width="2.4" marker-end="url(#arr-2de5-g)"/><line x1="40" y1="145" x2="226" y2="116" stroke="#b45309" stroke-width="2.6" marker-end="url(#arr-2de5-a)"/><circle cx="40" cy="145" r="3.5" fill="#0f172a"/><circle cx="145" cy="60" r="3.5" fill="#0f172a"/><circle cx="232" cy="115" r="3.5" fill="#0f172a"/><text x="26" y="156" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#0f172a">A</text><text x="142" y="48" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#0f172a">B</text><text x="239" y="122" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#0f172a">C</text><text x="72" y="92" font-family="Georgia, serif" font-size="13" fill="#1d4ed8">u</text><text x="192" y="78" font-family="Georgia, serif" font-size="13" fill="#047857">v</text><text x="128" y="150" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#b45309">u + v</text><line x1="270" y1="18" x2="270" y2="176" stroke="#e2e8f0" stroke-width="1.5"/><text x="315" y="24" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#1e3a8a">Règle du parallélogramme</text><line x1="305" y1="145" x2="412" y2="145" stroke="#1d4ed8" stroke-width="2.4" marker-end="url(#arr-2de5-b)"/><line x1="305" y1="145" x2="352" y2="68" stroke="#047857" stroke-width="2.4" marker-end="url(#arr-2de5-g)"/><line x1="418" y1="145" x2="468" y2="64" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="355" y1="64" x2="468" y2="64" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5 4"/><line x1="305" y1="145" x2="463" y2="67" stroke="#b45309" stroke-width="2.6" marker-end="url(#arr-2de5-a)"/><circle cx="305" cy="145" r="3.5" fill="#0f172a"/><circle cx="418" cy="145" r="3.5" fill="#0f172a"/><circle cx="355" cy="64" r="3.5" fill="#0f172a"/><circle cx="468" cy="64" r="3.5" fill="#0f172a"/><text x="292" y="158" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#0f172a">A</text><text x="422" y="160" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#0f172a">B</text><text x="342" y="54" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#0f172a">C</text><text x="475" y="64" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#0f172a">D</text></svg>'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Bases, repères et coordonnées',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Calculs en coordonnées dans un repère (O ; i, j)',
              content: 'Dans un repère quelconque $(O\\,;\\,\\vec{i},\\vec{j})$, soient $A(x_A\\,;\\,y_A)$, $B(x_B\\,;\\,y_B)$, $\\vec{u}\\begin{pmatrix} x \\\\ y \\end{pmatrix}$, $\\vec{v}\\begin{pmatrix} x\' \\\\ y\' \\end{pmatrix}$ et $k \\in \\mathbb{R}$ :\n\n- $\\overrightarrow{AB}\\begin{pmatrix} x_B - x_A \\\\ y_B - y_A \\end{pmatrix}$ (extrémité moins origine !).\n- $\\vec{u} + \\vec{v}\\begin{pmatrix} x + x\' \\\\ y + y\' \\end{pmatrix}$ et $k\\vec{u}\\begin{pmatrix} kx \\\\ ky \\end{pmatrix}$.\n- $\\vec{u} = \\vec{v} \\iff (x = x\' \\text{ et } y = y\')$.\n- Le milieu $I$ de $[AB]$ a pour coordonnées $I\\!\\left(\\dfrac{x_A + x_B}{2}\\,;\\,\\dfrac{y_A + y_B}{2}\\right)$.'
            },
            {
              type: 'theorem',
              title: 'Théorème — Norme et distance en repère ORTHONORMÉ',
              badge: 'Fondamental',
              content: 'Si le repère $(O\\,;\\,\\vec{i},\\vec{j})$ est **orthonormé** (axes perpendiculaires et $\\|\\vec{i}\\| = \\|\\vec{j}\\| = 1$), alors :\n\n$$\\|\\vec{u}\\| = \\sqrt{x^2 + y^2} \\qquad \\text{et} \\qquad AB = \\|\\overrightarrow{AB}\\| = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$$'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — L’hypothèse de repère orthonormé',
              content: 'Les formules de coordonnées de vecteurs, de milieu et de déterminant restent vraies dans **tout repère**, même oblique. En revanche, la formule de la norme $\\sqrt{x^2 + y^2}$ et de la distance $AB$ **exige impérativement un repère orthonormé** (elle découle directement du théorème de Pythagore). Pensez toujours à vérifier et à mentionner : *« Le repère étant orthonormé, on a… »*.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Colinéarité et déterminant de deux vecteurs',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Vecteurs colinéaires et déterminant',
              content: '1. Deux vecteurs $\\vec{u}$ et $\\vec{v}$ sont **colinéaires** s’il existe un réel $k$ tel que $\\vec{v} = k\\vec{u}$ ou $\\vec{u} = k\\vec{v}$.\n*Remarque* : le vecteur nul $\\vec{0}$ est colinéaire à tout vecteur ($\\vec{0} = 0 \\cdot \\vec{u}$).\n\n2. Dans une base $(\\vec{i},\\vec{j})$, le **déterminant** de deux vecteurs $\\vec{u}\\begin{pmatrix} x \\\\ y \\end{pmatrix}$ et $\\vec{v}\\begin{pmatrix} x\' \\\\ y\' \\end{pmatrix}$ est le réel :\n\n$$\\det(\\vec{u}, \\vec{v}) = \\begin{vmatrix} x & x\' \\\\ y & y\' \\end{vmatrix} = xy\' - yx\'$$'
            },
            {
              type: 'theorem',
              title: 'Théorème — Critère analytique de colinéarité',
              badge: 'Exigible',
              content: 'Deux vecteurs $\\vec{u}\\begin{pmatrix} x \\\\ y \\end{pmatrix}$ et $\\vec{v}\\begin{pmatrix} x\' \\\\ y\' \\end{pmatrix}$ sont colinéaires **si et seulement si** leur déterminant est nul :\n\n$$\\vec{u} \\text{ et } \\vec{v} \\text{ colinéaires} \\iff \\det(\\vec{u}, \\vec{v}) = xy\' - yx\' = 0$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Équivalence entre colinéarité et nullité du déterminant',
              exigible: true,
              content: '**Sens direct ($\\implies$)** : supposons $\\vec{u}$ et $\\vec{v}$ colinéaires. Quitte à échanger les rôles, il existe $k \\in \\mathbb{R}$ tel que $\\vec{v} = k\\vec{u}$, c’est-à-dire $x\' = kx$ et $y\' = ky$. Alors :\n$$\\det(\\vec{u}, \\vec{v}) = x(ky) - y(kx) = kxy - kxy = 0$$\n\n**Réciproque ($\\Longleftarrow$)** : supposons $xy\' - yx\' = 0$, soit $xy\' = yx\'$.\n- Si $\\vec{u} = \\vec{0}$, alors $\\vec{u} = 0\\vec{v}$, donc $\\vec{u}$ et $\\vec{v}$ sont colinéaires.\n- Si $\\vec{u} \\neq \\vec{0}$, l’une au moins de ses coordonnées est non nulle. Supposons par exemple $x \\neq 0$ (le cas $y \\neq 0$ est analogue) et posons $k = \\dfrac{x\'}{x}$. On a alors $x\' = kx$, et la relation $xy\' = yx\'$ donne $y\' = \\dfrac{yx\'}{x} = ky$. Ainsi $\\vec{v} = k\\vec{u}$, donc $\\vec{u}$ et $\\vec{v}$ sont colinéaires.'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Applications géométriques : alignement et parallélisme',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Caractérisation du parallélisme et de l’alignement',
              content: '- Deux droites $(AB)$ et $(CD)$ (avec $A \\neq B$ et $C \\neq D$) sont **parallèles** si et seulement si $\\overrightarrow{AB}$ et $\\overrightarrow{CD}$ sont colinéaires.\n- Trois points $A, B, C$ sont **alignés** si et seulement si $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ sont colinéaires.'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Deux cadres : analytique et purement vectoriel',
              statement: '1. *(Cadre analytique)* Dans un repère orthonormé, on donne $A(-1\\,;\\,2)$, $B(3\\,;\\,5)$ et $C(7\\,;\\,8)$. Les points $A, B, C$ sont-ils alignés ? Calculer $AB$.\n2. *(Cadre vectoriel pur)* Soit $ABC$ un triangle, $I$ le milieu de $[AB]$ et $J$ le milieu de $[AC]$. Démontrer vectoriellement le théorème de la droite des milieux.',
              solution: '1. On calcule $\\overrightarrow{AB}\\begin{pmatrix} 3 - (-1) \\\\ 5 - 2 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ 3 \\end{pmatrix}$ et $\\overrightarrow{AC}\\begin{pmatrix} 7 - (-1) \\\\ 8 - 2 \\end{pmatrix} = \\begin{pmatrix} 8 \\\\ 6 \\end{pmatrix}$.\n$$\\det(\\overrightarrow{AB}, \\overrightarrow{AC}) = 4 \\times 6 - 3 \\times 8 = 24 - 24 = 0$$\nLes vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ sont colinéaires, donc les points $A, B, C$ sont **alignés** (on remarque même $\\overrightarrow{AC} = 2\\overrightarrow{AB}$, donc $B$ est le milieu de $[AC]$).\nLe repère étant orthonormé : $AB = \\sqrt{4^2 + 3^2} = \\sqrt{25} = 5$.\n\n2. Puisque $I$ est le milieu de $[AB]$ et $J$ le milieu de $[AC]$, on a $\\overrightarrow{IA} = \\dfrac{1}{2}\\overrightarrow{BA}$ et $\\overrightarrow{AJ} = \\dfrac{1}{2}\\overrightarrow{AC}$. Par la relation de Chasles :\n$$\\overrightarrow{IJ} = \\overrightarrow{IA} + \\overrightarrow{AJ} = \\frac{1}{2}\\overrightarrow{BA} + \\frac{1}{2}\\overrightarrow{AC} = \\frac{1}{2}(\\overrightarrow{BA} + \\overrightarrow{AC}) = \\frac{1}{2}\\overrightarrow{BC}$$\nAinsi $\\overrightarrow{IJ}$ et $\\overrightarrow{BC}$ sont colinéaires, d’où $(IJ) \\parallel (BC)$, et $IJ = \\dfrac{1}{2}BC$.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa)',
              content: 'En repère orthonormé, le déterminant a une magnifique signification géométrique : la valeur absolue $|\\det(\\vec{u}, \\vec{v})|$ est égale à l’**aire du parallélogramme** engendré par $\\vec{u}$ et $\\vec{v}$ (et $\\frac{1}{2}|\\det(\\overrightarrow{AB}, \\overrightarrow{AC})|$ donne l’aire du triangle $ABC$ !). Son annulation signifie donc précisément que le parallélogramme est d’aire nulle, c’est-à-dire aplati.'
            }
          ]
        }
      ],
      summary: [
        'Relation de Chasles : $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$ ; $ABCD$ parallélogramme $\\iff \\overrightarrow{AB} = \\overrightarrow{DC}$.',
        'En repère quelconque : $\\overrightarrow{AB}(x_B - x_A\\,;\\,y_B - y_A)$, milieu $I\\!\\left(\\frac{x_A+x_B}{2}\\,;\\,\\frac{y_A+y_B}{2}\\right)$. En repère **orthonormé** uniquement : $AB = \\sqrt{(x_B-x_A)^2 + (y_B-y_A)^2}$.',
        'Colinéarité : $\\vec{u}(x\\,;\\,y)$ et $\\vec{v}(x\'\\,;\\,y\')$ colinéaires $\\iff \\det(\\vec{u}, \\vec{v}) = xy\' - yx\' = 0$.',
        'Alignement ($A,B,C$) $\\iff \\det(\\overrightarrow{AB}, \\overrightarrow{AC}) = 0$ ; parallélisme $(AB) \\parallel (CD) \\iff \\det(\\overrightarrow{AB}, \\overrightarrow{CD}) = 0$.'
      ]
    },

    /* =========================================================================
       2de-6 : Équations de droites et systèmes linéaires 2×2
       ========================================================================= */
    {
      id: '2de-6',
      level: '2de',
      number: 6,
      title: 'Équations de droites et systèmes linéaires 2×2',
      subtitle: 'Vecteur directeur, équation cartésienne, équation réduite, positions relatives et systèmes',
      duration: '4h d’étude',
      prerequisites: [
        'Vecteurs du plan, coordonnées et déterminant (chapitre 5)',
        'Fonctions affines et coefficient directeur (chapitre 4)',
        'Résolution d’équations du premier degré'
      ],
      objectives: [
        'Déterminer une équation cartésienne d’une droite connaissant un point et un vecteur directeur (ou deux points)',
        'Passer d’une équation cartésienne à l’équation réduite et lire pente et vecteur directeur',
        'Déterminer la position relative de deux droites (sécantes, strictement parallèles, confondues)',
        'Résoudre un système linéaire $2 \\times 2$ par combinaison linéaire ou substitution et l’interpréter géométriquement'
      ],
      agregIntro: 'Ce chapitre opère la synthèse entre la géométrie vectorielle et l’algèbre linéaire. Alors que l’équation réduite $y = mx + p$ vue au collège échoue à représenter les droites verticales, l’équation cartésienne $ax + by + c = 0$ englobe **toutes** les droites du plan dans un cadre unifié. Résoudre un système $2 \\times 2$ revient alors à chercher l’intersection de deux droites.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Vecteur directeur et équation cartésienne d’une droite',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Vecteur directeur d’une droite',
              content: 'On appelle **vecteur directeur** d’une droite $d$ tout vecteur **non nul** $\\vec{u}$ ayant la même direction que $d$ (autrement dit, s’il existe deux points distincts $A$ et $B$ de $d$ tels que $\\vec{u} = \\overrightarrow{AB}$, ou tout vecteur non nul colinéaire à $\\overrightarrow{AB}$).\n\nUne droite $d$ passant par $A$ et de vecteur directeur $\\vec{u}$ est caractérisée par :\n\n$$M \\in d \\iff \\overrightarrow{AM} \\text{ et } \\vec{u} \\text{ sont colinéaires} \\iff \\det(\\overrightarrow{AM}, \\vec{u}) = 0$$'
            },
            {
              type: 'theorem',
              title: 'Théorème — Équation cartésienne d’une droite',
              badge: 'Fondamental',
              content: 'Dans un repère quelconque $(O\\,;\\,\\vec{i},\\vec{j})$ :\n\n1. Toute droite $d$ admet une **équation cartésienne** de la forme :\n$$ax + by + c = 0 \\qquad \\text{avec } (a, b) \\neq (0, 0)$$\n2. Réciproquement, pour tous réels $a, b, c$ avec $(a, b) \\neq (0, 0)$, l’ensemble des points $M(x\\,;\\,y)$ vérifiant $ax + by + c = 0$ est une droite de **vecteur directeur** :\n$$\\vec{u}\\begin{pmatrix} -b \\\\ a \\end{pmatrix}$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — De la colinéarité à l’équation cartésienne',
              exigible: false,
              content: 'Soit $d$ la droite passant par $A(x_A\\,;\\,y_A)$ de vecteur directeur $\\vec{u}\\begin{pmatrix} \\alpha \\\\ \\beta \\end{pmatrix} \\neq \\vec{0}$. Pour tout point $M(x\\,;\\,y)$ :\n\n$$\\begin{aligned}\nM \\in d &\\iff \\det(\\overrightarrow{AM}, \\vec{u}) = 0 \\\\\n&\\iff (x - x_A)\\beta - (y - y_A)\\alpha = 0 \\\\\n&\\iff \\beta x - \\alpha y + (\\alpha y_A - \\beta x_A) = 0\n\\end{aligned}$$\n\nEn posant $a = \\beta$, $b = -\\alpha$ et $c = \\alpha y_A - \\beta x_A$, on obtient bien $ax + by + c = 0$ avec $(a, b) \\neq (0, 0)$ (car $\\vec{u} \\neq \\vec{0}$) et $\\vec{u}\\begin{pmatrix} -b \\\\ a \\end{pmatrix}$.'
            },
            {
              type: 'method',
              title: 'Méthode — Trouver une équation cartésienne de droite (2 approches)',
              steps: [
                'Disposer d’un point $A(x_A\\,;\\,y_A)$ et d’un vecteur directeur $\\vec{u}(\\alpha\\,;\\,\\beta)$ (si l’on donne deux points $A$ et $B$, prendre $\\vec{u} = \\overrightarrow{AB}$).',
                '**Approche 1 (directe)** : poser $a = \\beta$ et $b = -\\alpha$ pour écrire $ax + by + c = 0$, puis remplacer $(x, y)$ par $(x_A, y_A)$ pour calculer $c$.',
                '**Approche 2 (déterminant)** : développer directement $\\det(\\overrightarrow{AM}, \\vec{u}) = 0$.',
                'Vérifier que les coordonnées du (ou des deux) point(s) donné(s) satisfont bien l’équation obtenue.'
              ],
              content: '*Remarque* : une droite possède une **infinité** d’équations cartésiennes, toutes proportionnelles entre elles (multiplier par un réel $k \\neq 0$ ne change pas la droite).'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Équation réduite, pente et droites verticales',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Équation réduite d’une droite',
              badge: 'Fondamental',
              content: 'Toute droite $d$ du plan admet une **unique** équation réduite :\n\n- Si $d$ est **parallèle à l’axe des ordonnées** $(Oy)$ (cas $b = 0$) : son équation réduite est de la forme $x = k$ ($k \\in \\mathbb{R}$), de vecteur directeur $\\vec{j}\\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix}$.\n- Si $d$ est **sécante à $(Oy)$** (cas $b \\neq 0$) : son équation réduite est de la forme\n$$y = mx + p$$\noù $m = -\\dfrac{a}{b}$ est la **pente** (ou coefficient directeur) et $p = -\\dfrac{c}{b}$ est l’**ordonnée à l’origine**. Le vecteur $\\vec{u}\\begin{pmatrix} 1 \\\\ m \\end{pmatrix}$ est alors un vecteur directeur de $d$.'
            },
            {
              type: 'property',
              title: 'Propriété — Calcul de la pente à partir de deux points',
              content: 'Si $A(x_A\\,;\\,y_A)$ et $B(x_B\\,;\\,y_B)$ sont deux points d’une droite $d$ tels que $x_A \\neq x_B$, alors la pente de $(AB)$ est :\n\n$$m = \\frac{y_B - y_A}{x_B - x_A}$$'
            },
            {
              type: 'svg',
              title: 'Interprétation géométrique de la pente m et de la droite verticale x = k',
              caption: 'Pour y = mx + p, avancer de 1 en abscisse fait varier l’ordonnée de m (vecteur directeur u(1 ; m)). Une droite x = k n’a pas de pente finie.',
              svg: '<svg viewBox="0 0 480 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pente m, ordonnée à l’origine p et droite verticale x = k"><defs><marker id="arr-2de6-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/></marker><marker id="arr-2de6-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#b45309"/></marker></defs><g stroke="#e2e8f0" stroke-width="1"><line x1="70" y1="20" x2="70" y2="205"/><line x1="140" y1="20" x2="140" y2="205"/><line x1="210" y1="20" x2="210" y2="205"/><line x1="280" y1="20" x2="280" y2="205"/><line x1="350" y1="20" x2="350" y2="205"/><line x1="420" y1="20" x2="420" y2="205"/><line x1="40" y1="60" x2="450" y2="60"/><line x1="40" y1="120" x2="450" y2="120"/><line x1="40" y1="180" x2="450" y2="180"/></g><line x1="35" y1="180" x2="455" y2="180" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-2de6-1)"/><line x1="140" y1="212" x2="140" y2="18" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-2de6-1)"/><line x1="55" y1="186" x2="400" y2="38" stroke="#1d4ed8" stroke-width="2.5"/><line x1="350" y1="22" x2="350" y2="206" stroke="#047857" stroke-width="2.4" stroke-dasharray="6 4"/><line x1="140" y1="150" x2="210" y2="150" stroke="#b45309" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="210" y1="150" x2="210" y2="120" stroke="#b45309" stroke-width="1.6" stroke-dasharray="4 3"/><line x1="140" y1="150" x2="206" y2="122" stroke="#b45309" stroke-width="2.4" marker-end="url(#arr-2de6-v)"/><circle cx="140" cy="150" r="4" fill="#1d4ed8"/><text x="122" y="154" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#1d4ed8">p</text><text x="170" y="167" font-family="Georgia, serif" font-size="13" fill="#b45309">+1</text><text x="216" y="140" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#b45309">+m</text><text x="242" y="88" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#1d4ed8">y = mx + p</text><text x="358" y="102" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#047857">x = k</text><text x="125" y="196" font-family="Georgia, serif" font-size="13" fill="#334155">O</text></svg>'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Positions relatives de deux droites',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Critères de parallélisme et d’intersection',
              content: 'Soient deux droites $d : ax + by + c = 0$ (vecteur directeur $\\vec{u}(-b\\,;\\,a)$) et $d\' : a\'x + b\'y + c\' = 0$ (vecteur directeur $\\vec{v}(-b\'\\,;\\,a\')$).\n\nCalculons le déterminant $\\det(\\vec{u}, \\vec{v}) = (-b)a\' - a(-b\') = ab\' - a\'b$ :\n\n- Si $ab\' - a\'b \\neq 0$ : les vecteurs directeurs ne sont pas colinéaires, donc $d$ et $d\'$ sont **sécantes en un unique point**.\n- Si $ab\' - a\'b = 0$ : les droites $d$ et $d\'$ sont **parallèles** :\n  - **confondues** si les triplets $(a, b, c)$ et $(a\', b\', c\')$ sont proportionnels ;\n  - **strictement parallèles** (intersection vide) sinon.\n\n*Avec les équations réduites* $y = mx + p$ et $y = m\'x + p\'$ : les droites sont parallèles si et seulement si **$m = m\'$** (confondues si de plus $p = p\'$, strictement parallèles si $p \\neq p\'$) et sécantes si et seulement si $m \\neq m\'$.'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Systèmes linéaires 2×2 et interprétation géométrique',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Systèmes linéaires 2×2 et déterminant',
              badge: 'Fondamental',
              content: 'Considérons le système linéaire de deux équations à deux inconnues $(x, y)$ :\n\n$$(S) : \\begin{cases} ax + by = c \\\\ a\'x + b\'y = c\' \\end{cases}$$\n\nLe nombre $D = ab\' - a\'b$ est le **déterminant** du système $(S)$ :\n- Si $D \\neq 0$, le système $(S)$ admet un **unique couple solution** $(x_0\\,;\\,y_0)$ (les deux droites associées sont sécantes au point $I(x_0\\,;\\,y_0)$).\n- Si $D = 0$, les deux droites sont parallèles : le système admet soit **aucune solution** (droites strictement parallèles), soit une **infinité de solutions** (droites confondues).'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Équation de droite et résolution par combinaison linéaire',
              statement: '1. Déterminer une équation cartésienne puis l’équation réduite de la droite $d$ passant par $A(2\\,;\\,-1)$ et de vecteur directeur $\\vec{u}\\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$.\n2. Résoudre le système $(S) : \\begin{cases} 2x + 3y = 7 \\\\ 5x - 2y = 8 \\end{cases}$.',
              solution: '1. Comme $\\vec{u}(-b\\,;\\,a) = (3\\,;\\,4)$, on prend $a = 4$ et $b = -3$. L’équation est de la forme $4x - 3y + c = 0$.\nOr $A(2\\,;\\,-1) \\in d \\iff 4(2) - 3(-1) + c = 0 \\iff 11 + c = 0 \\iff c = -11$.\nUne équation cartésienne de $d$ est donc $4x - 3y - 11 = 0$, et son équation réduite est :\n$$y = \\frac{4}{3}x - \\frac{11}{3}$$\n\n2. Déterminant du système : $D = 2 \\times (-2) - 3 \\times 5 = -4 - 15 = -19 \\neq 0$, donc $(S)$ admet un unique couple solution.\nPour éliminer $y$ **sans introduire de fractions**, on forme la combinaison linéaire $2 L_1 + 3 L_2$ :\n$$\\begin{cases} 4x + 6y = 14 \\\\ 15x - 6y = 24 \\end{cases} \\implies 19x = 38 \\implies x = 2$$\nOn reporte $x = 2$ dans $L_1$ : $2(2) + 3y = 7 \\iff 3y = 3 \\iff y = 1$.\n*Vérification dans $L_2$* : $5(2) - 2(1) = 8$. Le couple solution est $\\mathcal{S} = \\{(2\\,;\\,1)\\}$.'
            },
            {
              type: 'code',
              lang: 'python',
              title: 'Algorithme Python — Résolution complète d’un système 2×2',
              code: 'def resoudre_systeme(a, b, c, ap, bp, cp):\n    """Résout ax + by = c et ap*x + bp*y = cp."""\n    det = a * bp - ap * b\n    if det != 0:\n        x = (c * bp - cp * b) / det\n        y = (a * cp - ap * c) / det\n        return ("unique", x, y)\n    # Droites parallèles : tester si confondues ou disjointes\n    if a * cp - ap * c == 0 and b * cp - bp * c == 0:\n        return ("infinite",)\n    return ("aucune",)\n\nprint(resoudre_systeme(2, 3, 7, 5, -2, 8))  # (\'unique\', 2.0, 1.0)',
              explanation: 'Cet algorithme utilise les **formules de Cramer** lorsque le déterminant est non nul, et distingue proprement les cas de droites confondues et strictement parallèles lorsque `det == 0`.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa)',
              content: 'En classe de Seconde, prenez l’habitude de privilégier la **combinaison linéaire** plutôt que la substitution dès que les coefficients ne valent pas $\\pm 1$ : elle évite les fractions intermédiaires et préfigure directement l’**algorithme du pivot de Gauss** ainsi que l’inversion de matrices $2 \\times 2$ en Terminale Maths Expertes et en CPGE :\n$$\\begin{pmatrix} a & b \\\\ a\' & b\' \\end{pmatrix}^{-1} = \\frac{1}{ab\' - a\'b} \\begin{pmatrix} b\' & -b \\\\ -a\' & a \\end{pmatrix}$$'
            }
          ]
        }
      ],
      summary: [
        'Toute droite admet une équation cartésienne $ax + by + c = 0$ ($(a,b) \\neq (0,0)$) de vecteur directeur $\\vec{u}(-b\\,;\\,a)$.',
        'Équation réduite unique : $y = mx + p$ (vecteur directeur $(1\\,;\\,m)$, pente $m = \\frac{y_B-y_A}{x_B-x_A}$) si non verticale ; $x = k$ si parallèle à $(Oy)$.',
        'Deux droites $ax+by+c=0$ et $a\'x+b\'y+c\'=0$ sont sécantes $\\iff ab\' - a\'b \\neq 0$, et parallèles $\\iff ab\' - a\'b = 0$.',
        'Résoudre un système $2 \\times 2$ revient géométriquement à trouver l’intersection de deux droites ; penser à toujours vérifier la solution dans les deux équations.'
      ]
    },

    /* =========================================================================
       2de-7 : Problèmes de géométrie plane
       ========================================================================= */
    {
      id: '2de-7',
      level: '2de',
      number: 7,
      title: 'Problèmes de géométrie plane',
      subtitle: 'Projeté orthogonal, distance d’un point à une droite, trigonométrie dans le triangle rectangle et cercles',
      duration: '3h30 d’étude',
      prerequisites: [
        'Théorèmes de Pythagore et de Thalès (collège)',
        'Cosinus, sinus et tangente dans un triangle rectangle',
        'Repère orthonormé et formule de distance (chapitre 5)'
      ],
      objectives: [
        'Définir et construire le projeté orthogonal d’un point sur une droite et démontrer sa propriété de distance minimale',
        'Maîtriser et démontrer les relations trigonométriques fondamentales et les valeurs exactes pour $30°$, $45°$, $60°$',
        'Mobiliser les configurations géométriques classiques (hauteur, médiatrice, tangente à un cercle, aire)',
        'Choisir le cadre optimal (géométrie pure, vecteurs ou repère orthonormé bien choisi) pour résoudre un problème'
      ],
      agregIntro: 'La géométrie plane de Seconde n’est pas un simple catalogue de figures : c’est l’école de la stratégie démonstrative. Face à un problème, un élève d’excellence sait arbitrer en quelques secondes entre géométrie synthétique (Pythagore, Thalès, projection orthogonale), géométrie vectorielle et géométrie repérée par un choix astucieux d’origine et d’axes.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Projeté orthogonal et distance d’un point à une droite',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Projeté orthogonal d’un point sur une droite',
              content: 'Soient $d$ une droite et $M$ un point du plan. Le **projeté orthogonal** de $M$ sur $d$ est l’unique point $H$ d’intersection de $d$ avec la droite perpendiculaire à $d$ passant par $M$.\n\n*(Si $M \\in d$, alors son projeté orthogonal sur $d$ est $M$ lui-même.)*'
            },
            {
              type: 'theorem',
              title: 'Théorème — Propriété de distance minimale du projeté orthogonal',
              badge: 'Exigible',
              content: 'Soient $d$ une droite, $M$ un point du plan et $H$ le projeté orthogonal de $M$ sur $d$.\n\nLe point $H$ est le **point de $d$ le plus proche de $M$** : pour tout point $P \\in d$,\n\n$$MP \\ge MH$$\n\navec égalité si et seulement si $P = H$. La longueur $MH$ s’appelle la **distance du point $M$ à la droite $d$**, notée $d(M, d)$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Optimalité du projeté orthogonal par Pythagore',
              exigible: true,
              content: 'Soit $P$ un point quelconque de la droite $d$.\n- Si $P = H$, alors $MP = MH$ et l’inégalité $MP \\ge MH$ est vérifiée.\n- Si $P \\neq H$, puisque $(MH) \\perp d$ et $P \\in d$, le triangle $MHP$ est rectangle en $H$ (ou dégénéré si $M = H$, auquel cas $MH = 0 < MP$). D’après le théorème de Pythagore :\n$$MP^2 = MH^2 + HP^2$$\nComme $HP > 0$, on a $HP^2 > 0$, d’où $MP^2 > MH^2$. Les longueurs $MP$ et $MH$ étant positives et la fonction racine carrée étant strictement croissante sur $[0\\,;\\,+\\infty[$, on conclut :\n$$MP > MH$$\nAinsi, pour tout $P \\in d$, $MP \\ge MH$, avec égalité uniquement lorsque $P = H$.'
            },
            {
              type: 'property',
              title: 'Propriété — Caractérisation de la tangente à un cercle',
              content: 'Soit $\\mathcal{C}$ un cercle de centre $O$ et de rayon $R > 0$, et soit $A \\in \\mathcal{C}$. La **tangente** à $\\mathcal{C}$ en $A$ est la droite passant par $A$ et perpendiculaire au rayon $[OA]$.\n\nUne droite $d$ est tangente au cercle $\\mathcal{C}(O, R)$ si et seulement si $d(O, d) = R$ (elle coupe alors $\\mathcal{C}$ en un unique point, qui est le projeté orthogonal de $O$ sur $d$).'
            },
            {
              type: 'svg',
              title: 'Projeté orthogonal H, distance minimale MH et cercle tangent',
              caption: 'Pour tout P ∈ d distinct de H, l’hypoténuse MP est strictement supérieure à MH. Le cercle de centre M et de rayon MH est tangent à d en H.',
              svg: '<svg viewBox="0 0 480 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Projeté orthogonal et cercle tangent"><line x1="35" y1="165" x2="445" y2="165" stroke="#0f172a" stroke-width="2.2"/><text x="428" y="155" font-family="Georgia, serif" font-size="14" font-style="italic" fill="#0f172a">d</text><circle cx="190" cy="85" r="80" fill="#f8faff" stroke="#0369a1" stroke-width="1.6" stroke-dasharray="6 4"/><line x1="190" y1="85" x2="190" y2="165" stroke="#1d4ed8" stroke-width="2.4"/><line x1="190" y1="85" x2="340" y2="165" stroke="#b45309" stroke-width="2.2"/><rect x="190" y="151" width="14" height="14" fill="none" stroke="#1d4ed8" stroke-width="1.6"/><circle cx="190" cy="85" r="4" fill="#0f172a"/><circle cx="190" cy="165" r="4" fill="#1d4ed8"/><circle cx="340" cy="165" r="4" fill="#b45309"/><text x="176" y="76" font-family="Georgia, serif" font-size="15" font-weight="700" fill="#0f172a">M</text><text x="184" y="186" font-family="Georgia, serif" font-size="15" font-weight="700" fill="#1d4ed8">H</text><text x="336" y="186" font-family="Georgia, serif" font-size="15" font-weight="700" fill="#b45309">P</text><text x="148" y="128" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1d4ed8">MH = R</text><text x="274" y="118" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#b45309">MP &gt; MH</text></svg>'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Trigonométrie dans le triangle rectangle',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Relations trigonométriques fondamentales',
              badge: 'Exigible',
              content: 'Pour tout angle aigu $\\alpha \\in ]0°\\,;\\,90°[$ d’un triangle rectangle :\n\n$$\\cos^2 \\alpha + \\sin^2 \\alpha = 1 \\qquad \\text{et} \\qquad \\tan \\alpha = \\frac{\\sin \\alpha}{\\cos \\alpha}$$\n\nDe plus, $0 < \\cos \\alpha < 1$, $0 < \\sin \\alpha < 1$, et $\\cos(90° - \\alpha) = \\sin \\alpha$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Relations fondamentales et valeurs remarquables (30°, 45°, 60°)',
              exigible: true,
              content: '**1. Relations fondamentales** : dans un triangle $ABC$ rectangle en $A$, notons $\\alpha = \\widehat{ABC}$. Par définition, $\\cos\\alpha = \\dfrac{AB}{BC}$ et $\\sin\\alpha = \\dfrac{AC}{BC}$. D’après le théorème de Pythagore ($AB^2 + AC^2 = BC^2$) :\n$$\\cos^2\\alpha + \\sin^2\\alpha = \\frac{AB^2}{BC^2} + \\frac{AC^2}{BC^2} = \\frac{AB^2 + AC^2}{BC^2} = \\frac{BC^2}{BC^2} = 1$$\nDe même, $\\dfrac{\\sin\\alpha}{\\cos\\alpha} = \\dfrac{AC/BC}{AB/BC} = \\dfrac{AC}{AB} = \\tan\\alpha$.\n\n**2. Valeurs pour $45°$** : dans un carré de côté $1$, la diagonale mesure $\\sqrt{1^2 + 1^2} = \\sqrt{2}$ et forme un triangle rectangle isocèle d’angles aigus $45°$. Donc :\n$$\\cos 45° = \\sin 45° = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}, \\qquad \\tan 45° = 1$$\n\n**3. Valeurs pour $30°$ et $60°$** : dans un triangle équilatéral de côté $1$, une hauteur partage la base en deux segments de longueur $\\dfrac{1}{2}$ et forme deux triangles rectangles d’angles $60°$ et $30°$. Par Pythagore, la hauteur mesure $h = \\sqrt{1^2 - \\left(\\frac{1}{2}\\right)^2} = \\sqrt{\\frac{3}{4}} = \\dfrac{\\sqrt{3}}{2}$. D’où :\n\n| Angle $\\alpha$ | $30°$ | $45°$ | $60°$ |\n|---|---|---|---|\n| $\\cos\\alpha$ | $\\dfrac{\\sqrt{3}}{2}$ | $\\dfrac{\\sqrt{2}}{2}$ | $\\dfrac{1}{2}$ |\n| $\\sin\\alpha$ | $\\dfrac{1}{2}$ | $\\dfrac{\\sqrt{2}}{2}$ | $\\dfrac{\\sqrt{3}}{2}$ |\n| $\\tan\\alpha$ | $\\dfrac{\\sqrt{3}}{3}$ | $1$ | $\\sqrt{3}$ |'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Configurations clés et choix du cadre de résolution',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Formule trigonométrique de l’aire et droites remarquables',
              content: '- **Aire d’un triangle $ABC$** : si $H$ est le pied de la hauteur issue de $C$, alors $CH = AC \\sin\\widehat{A}$ (pour $\\widehat{A}$ aigu), d’où la formule très utile :\n$$\\mathcal{A}(ABC) = \\frac{1}{2} \\, AB \\times AC \\times \\sin\\widehat{A}$$\n- **Cercle circonscrit à un triangle rectangle** : un triangle $ABC$ est rectangle en $C$ si et seulement si $C$ appartient au cercle de diamètre $[AB]$ (distinct de $A$ et $B$).\n- **Rappel des droites remarquables** : les **médiatrices** concourent au centre du cercle circonscrit ; les **hauteurs** concourent à l’orthocentre ; les **médianes** concourent au centre de gravité $G$ (situé aux $\\frac{2}{3}$ depuis chaque sommet).'
            },
            {
              type: 'method',
              title: 'Méthode — Choisir le bon cadre pour résoudre un problème de géométrie',
              steps: [
                '**Cadre synthétique** : idéal si la figure contient des angles droits, parallèles, milieux, cercles ou angles connus (Pythagore, Thalès, trigonométrie).',
                '**Cadre vectoriel (sans repère)** : imbattable pour l’alignement, le parallélisme, les milieux et les parallélogrammes grâce à la relation de Chasles.',
                '**Cadre analytique (repère orthonormé choisi)** : redoutablement efficace dans un carré, un rectangle ou un triangle rectangle ! Choisir un sommet d’angle droit comme origine $O$ et deux côtés perpendiculaires comme axes.'
              ]
            },
            {
              type: 'example',
              title: 'Exemple résolu — Choix d’un repère orthonormé judicieux dans un carré',
              statement: 'Soit $ABCD$ un carré de côté $4$. On note $E$ le milieu de $[AB]$ et $F$ le point du segment $[BC]$ tel que $BF = 1$. Démontrer que le triangle $DEF$ est rectangle en $E$ et en déduire la distance du point $D$ à la droite $(EF)$.',
              solution: 'On se place dans le repère **orthonormé** $\\left(A\\,;\\,\\dfrac{1}{4}\\overrightarrow{AB},\\,\\dfrac{1}{4}\\overrightarrow{AD}\\right)$ d’unité $1$. Dans ce repère :\n$$A(0\\,;\\,0),\\quad B(4\\,;\\,0),\\quad C(4\\,;\\,4),\\quad D(0\\,;\\,4),\\quad E(2\\,;\\,0),\\quad F(4\\,;\\,1)$$\n\nLe repère étant orthonormé, calculons les carrés des trois longueurs :\n$$\\begin{aligned}\nDE^2 &= (2 - 0)^2 + (0 - 4)^2 = 4 + 16 = 20 \\\\\nEF^2 &= (4 - 2)^2 + (1 - 0)^2 = 4 + 1 = 5 \\\\\nDF^2 &= (4 - 0)^2 + (1 - 4)^2 = 16 + 9 = 25\n\\end{aligned}$$\n\nOn constate que $DE^2 + EF^2 = 20 + 5 = 25 = DF^2$. D’après la **réciproque du théorème de Pythagore**, le triangle $DEF$ est rectangle en $E$.\n\nPar conséquent, $(DE) \\perp (EF)$ avec $E \\in (EF)$, donc $E$ est le **projeté orthogonal** de $D$ sur la droite $(EF)$. La distance de $D$ à $(EF)$ vaut donc :\n$$d\\bigl(D, (EF)\\bigr) = DE = \\sqrt{20} = 2\\sqrt{5}$$'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa)',
              content: 'En Première Spécialité, l’outil du **produit scalaire** remplacera avantageusement la réciproque de Pythagore pour tester une orthogonalité en une ligne ($\\overrightarrow{ED} \\cdot \\overrightarrow{EF} = (-2)(2) + (4)(1) = 0$) et fournira la formule analytique directe de la distance d’un point $M_0(x_0\\,;\\,y_0)$ à une droite $d : ax + by + c = 0$ :\n$$d(M_0, d) = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$$\nEn CPGE, la propriété de distance minimale du projeté orthogonal se généralise aux sous-espaces vectoriels de dimension finie d’un espace euclidien (et aux espaces de Hilbert pour l’approximation aux moindres carrés).'
            }
          ]
        }
      ],
      summary: [
        'Le projeté orthogonal $H$ de $M$ sur $d$ est l’unique point de $d$ qui minimise la distance à $M$ : $\\forall P \\in d,\\; MP \\ge MH = d(M, d)$.',
        'Trigonométrie : $\\cos^2\\alpha + \\sin^2\\alpha = 1$, $\\tan\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha}$, et connaître les valeurs exactes pour $30°$, $45°$ et $60°$.',
        'Une droite $d$ est tangente au cercle $\\mathcal{C}(O, R)$ si et seulement si $d(O, d) = R$.',
        'Toujours évaluer le cadre le plus économique : synthétique, vectoriel ou repère orthonormé choisi sur les axes naturels de la figure.'
      ]
    },

    /* =========================================================================
       2de-8 : Information chiffrée
       ========================================================================= */
    {
      id: '2de-8',
      level: '2de',
      number: 8,
      title: 'Information chiffrée',
      subtitle: 'Proportions, proportions de proportions, évolutions successives, taux réciproque et indices',
      duration: '2h30 d’étude',
      prerequisites: [
        'Fractions, pourcentages et proportionnalité (collège)',
        'Calcul numérique exact et valeurs arrondies'
      ],
      objectives: [
        'Calculer une proportion et une proportion de proportion sans erreur sur l’ensemble de référence',
        'Utiliser systématiquement les coefficients multiplicateurs pour traiter toute évolution',
        'Calculer un taux d’évolution global issu d’évolutions successives et un taux d’évolution réciproque',
        'Interpréter et calculer des indices en base 100'
      ],
      agregIntro: 'Ce chapitre est l’un des plus directement utiles dans la vie citoyenne, économique et scientifique — et l’un de ceux où les pièges de l’intuition sont les plus trompeurs. La règle d’or du Professeur Agrégé tient en un seul réflexe : **ne jamais additionner de taux d’évolution, toujours traduire chaque pourcentage en coefficient multiplicateur**.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Proportions et sous-populations emboîtées',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Proportion d’une sous-population',
              content: 'Soit $E$ une population finie non vide d’effectif $n_E$, et $A \\subset E$ une sous-population d’effectif $n_A$. La **proportion** (ou fréquence) de $A$ dans $E$ est le réel compris entre $0$ et $1$ :\n\n$$p = \\frac{n_A}{n_E}$$\n\nOn l’exprime indifféremment sous forme décimale ($0{,}35$), fractionnaire ($\\frac{7}{20}$) ou en pourcentage ($35\\%$).'
            },
            {
              type: 'theorem',
              title: 'Théorème — Proportion d’une proportion',
              badge: 'Fondamental',
              content: 'Si $B \\subset A \\subset E$ sont des ensembles emboîtés, la proportion de $B$ dans $E$ est le **produit** de la proportion de $A$ dans $E$ par la proportion de $B$ dans $A$ :\n\n$$p_E(B) = p_E(A) \\times p_A(B)$$'
            },
            {
              type: 'proof',
              title: 'Démonstration — Produit des proportions emboîtées',
              exigible: false,
              content: 'Si $n_A > 0$ et $n_E > 0$, il suffit de simplifier par $n_A$ :\n$$p_E(A) \\times p_A(B) = \\frac{n_A}{n_E} \\times \\frac{n_B}{n_A} = \\frac{n_B}{n_E} = p_E(B)$$'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Références différentes',
              content: 'On ne peut additionner deux pourcentages que s’ils portent sur la **même population de référence** et sur des sous-populations **disjointes**. Par exemple, si $45\\%$ des élèves d’un lycée sont en Terminale et que $60\\%$ des Terminales suivent la spécialité Mathématiques, la part d’élèves de Terminale Spé Maths dans le lycée vaut $0{,}45 \\times 0{,}60 = 0{,}27 = 27\\%$.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Taux d’évolution et coefficient multiplicateur',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Variation absolue, taux d’évolution et coefficient multiplicateur',
              content: 'Une grandeur strictement positive passe d’une valeur initiale $V_0$ à une valeur finale $V_1$ :\n\n- La **variation absolue** est $\\Delta V = V_1 - V_0$ (même unité que $V_0$).\n- Le **taux d’évolution** (ou variation relative) est le nombre sans unité :\n$$t = \\frac{V_1 - V_0}{V_0}$$\n- Le **coefficient multiplicateur** est le réel $CM = \\dfrac{V_1}{V_0} = 1 + t$, de sorte que :\n$$V_1 = (1 + t)\\,V_0 \\qquad \\text{et} \\qquad t = CM - 1$$\n\nUne hausse de $p\\%$ correspond à $CM = 1 + \\dfrac{p}{100} > 1$ ; une baisse de $p\\%$ correspond à $CM = 1 - \\dfrac{p}{100} < 1$.'
            },
            {
              type: 'prose',
              content: 'Quelques repères immédiats à connaître sans calculatrice :\n\n| Évolution | Taux $t$ | Coefficient multiplicateur $CM = 1 + t$ |\n|---|---|---|\n| Hausse de $15\\%$ | $+0{,}15$ | $1{,}15$ |\n| Baisse de $15\\%$ | $-0{,}15$ | $0{,}85$ |\n| Hausse de $100\\%$ (doublement) | $+1$ | $2$ |\n| Hausse de $250\\%$ | $+2{,}5$ | $3{,}5$ |\n| Baisse de $50\\%$ (division par $2$) | $-0{,}5$ | $0{,}5$ |'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Évolutions successives et évolution réciproque',
          blocks: [
            {
              type: 'theorem',
              title: 'Théorème — Évolutions successives',
              badge: 'Fondamental',
              content: 'Lorsqu’une grandeur subit $n$ évolutions successives de taux $t_1, t_2, \\dots, t_n$ (de coefficients multiplicateurs $CM_1, CM_2, \\dots, CM_n$), le **coefficient multiplicateur global** est le **produit** des coefficients multiplicateurs :\n\n$$CM_{\\text{global}} = CM_1 \\times CM_2 \\times \\dots \\times CM_n$$\n\nLe taux d’évolution global $T$ vérifie donc :\n\n$$1 + T = (1 + t_1)(1 + t_2)\\cdots(1 + t_n) \\qquad \\text{soit} \\qquad T = (1 + t_1)(1 + t_2)\\cdots(1 + t_n) - 1$$'
            },
            {
              type: 'theorem',
              title: 'Théorème — Taux d’évolution réciproque',
              badge: 'Fondamental',
              content: 'Si une grandeur passe de $V_0$ à $V_1$ avec un taux $t > -1$ (coefficient multiplicateur $CM = 1 + t > 0$), alors l’**évolution réciproque** permettant de revenir de $V_1$ à $V_0$ a pour coefficient multiplicateur l’**inverse** de $CM$ :\n\n$$CM\' = \\frac{1}{CM} = \\frac{1}{1 + t} \\qquad \\text{et pour taux réciproque} \\qquad t\' = \\frac{1}{1 + t} - 1 = \\frac{-t}{1 + t}$$'
            },
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Deux illusions tenaces',
              content: '1. **Les pourcentages successifs ne s’additionnent PAS** : une hausse de $20\\%$ suivie d’une baisse de $20\\%$ ne ramène pas au prix initial ! En effet, $CM = 1{,}20 \\times 0{,}80 = 0{,}96 = 1 - 0{,}04$, soit une **baisse globale de $4\\%$**.\n2. **Le taux réciproque n’est PAS l’opposé** : pour annuler une hausse de $25\\%$ ($CM = 1{,}25$), il ne faut pas baisser de $25\\%$, mais appliquer $CM\' = \\dfrac{1}{1{,}25} = 0{,}80$, soit une **baisse de $20\\%$**.'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Indices en base 100 et synthèse',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Indice base 100',
              content: 'Pour suivre l’évolution d’une grandeur positive à partir d’une valeur de référence $V_0$ (affectée de l’indice $I_0 = 100$), l’**indice base 100** associé à la valeur $V_1$ est :\n\n$$I_1 = 100 \\times \\frac{V_1}{V_0} = 100 \\times CM = 100(1 + t)$$\n\nLe taux d’évolution entre la date $0$ et la date $1$ se lit immédiatement par $t = \\dfrac{I_1 - 100}{100}$ (c’est-à-dire $(I_1 - 100)\\%$). Attention : entre deux dates $1$ et $2$ quelconques, le coefficient multiplicateur vaut $CM_{1 \\to 2} = \\dfrac{I_2}{I_1}$ (et **non** $I_2 - I_1$ en pourcentage !).'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Évolutions successives, taux réciproque et indices',
              statement: 'Un article coûte $80$ € en année $0$ (indice base $100$). Il augmente de $15\\%$ en année $1$, puis de $20\\%$ en année $2$.\n1. Calculer les prix $V_1$ et $V_2$, le taux global sur les deux années, et les indices $I_1$ et $I_2$.\n2. Quel pourcentage de remise faudrait-il appliquer au prix $V_2$ pour revenir exactement à $80$ € (arrondir à $0{,}1\\%$ près) ?',
              solution: '1. On utilise les coefficients multiplicateurs $CM_1 = 1{,}15$ et $CM_2 = 1{,}20$ :\n- $V_1 = 80 \\times 1{,}15 = 92$ €, d’indice $I_1 = 100 \\times 1{,}15 = 115$.\n- $V_2 = 92 \\times 1{,}20 = 110{,}40$ €.\n- Coefficient multiplicateur global : $CM_{\\text{global}} = 1{,}15 \\times 1{,}20 = 1{,}38$, donc un **taux global de $+38\\%$** (et non $+35\\%$ !), et un indice $I_2 = 100 \\times 1{,}38 = 138$.\n*Vérification* : $\\dfrac{I_2}{I_1} = \\dfrac{138}{115} = 1{,}20$, qui retrouve bien la hausse de $20\\%$ entre les années $1$ et $2$.\n\n2. Le coefficient multiplicateur réciproque est :\n$$CM\' = \\frac{1}{1{,}38} \\approx 0{,}7246$$\nLe taux réciproque vaut $t\' = CM\' - 1 \\approx -0{,}2754$, soit une **baisse d’environ $27{,}5\\%$**.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa)',
              content: 'Pourquoi l’erreur naïve $t\' \\approx -t$ ou $(1+t_1)(1+t_2) \\approx 1 + t_1 + t_2$ semble-t-elle presque juste lorsque les taux sont très petits (par exemple $1\\%$ ou $2\\%$) ? Parce qu’en analyse (Première / CPGE), la fonction $t \\mapsto \\frac{1}{1+t}$ admet en $0$ le **développement limité** :\n$$\\frac{1}{1 + t} = 1 - t + t^2 - t^3 + \\dots$$\nAinsi, $t\' = -t + t^2 - \\dots$ : l’écart entre $t\'$ et $-t$ est de l’ordre de $t^2$ (négligeable pour $t = 0{,}01$ où $t^2 = 10^{-4}$, mais considérable dès que $t = 0{,}25$ !). De même, la répétition de $n$ hausses identiques de taux $t$ engendre une **suite géométrique** $V_n = V_0 (1 + t)^n$, étudiée en Première Spécialité.'
            }
          ]
        }
      ],
      summary: [
        'Proportion d’une proportion ($B \\subset A \\subset E$) : $p_E(B) = p_E(A) \\times p_A(B)$.',
        'Toujours passer par le coefficient multiplicateur $CM = 1 + t$ : $V_1 = (1 + t)V_0$ et $t = \\dfrac{V_1 - V_0}{V_0}$.',
        'Évolutions successives : $CM_{\\text{global}} = CM_1 \\times \\dots \\times CM_n$. Évolution réciproque : $CM\' = \\dfrac{1}{CM}$.',
        'Indice base 100 : $I_1 = 100 \\times \\dfrac{V_1}{V_0}$ ; entre deux dates $1$ et $2$, $CM_{1 \\to 2} = \\dfrac{I_2}{I_1}$.'
      ]
    },

    /* =========================================================================
       2de-9 : Statistiques descriptives et échantillonnage
       ========================================================================= */
    {
      id: '2de-9',
      level: '2de',
      number: 9,
      title: 'Statistiques descriptives et échantillonnage',
      subtitle: 'Moyenne, médiane, quartiles, variance, écart-type, boîte à moustaches et fluctuation d’échantillonnage',
      duration: '3h30 d’étude',
      prerequisites: [
        'Effectifs, fréquences, moyenne et médiane (collège)',
        'Calcul littéral et racine carrée (chapitre 2)'
      ],
      objectives: [
        'Calculer et interpréter les couples d’indicateurs (moyenne / écart-type) et (médiane / écart interquartile)',
        'Maîtriser la linéarité de la moyenne et la formule développée de la variance',
        'Construire et lire un diagramme en boîte (boîte à moustaches)',
        'Comprendre la fluctuation d’échantillonnage et la simuler en Python'
      ],
      agregIntro: 'La statistique descriptive résume une masse de données en deux dimensions complémentaires : la **position** (où se situe le centre de la série ?) et la **dispersion** (les valeurs sont-elles resserrées ou très étalées ?). Ce chapitre introduit la variance et l’écart-type — piliers du calcul probabiliste futur — ainsi que la démarche expérimentale de l’échantillonnage.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Indicateurs de position : moyenne, médiane et quartiles',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Moyenne pondérée et linéarité',
              content: 'Soit une série statistique quantitative de valeurs $x_1, x_2, \\dots, x_p$ d’effectifs $n_1, n_2, \\dots, n_p$, d’effectif total $N = \\sum_{i=1}^p n_i$ et de fréquences $f_i = \\dfrac{n_i}{N}$. La **moyenne** $\\bar{x}$ est :\n\n$$\\bar{x} = \\frac{1}{N} \\sum_{i=1}^p n_i x_i = \\sum_{i=1}^p f_i x_i$$\n\n**Linéarité de la moyenne** : si l’on remplace chaque valeur $x_i$ par $y_i = a x_i + b$ ($a, b \\in \\mathbb{R}$), alors la nouvelle moyenne vérifie :\n\n$$\\bar{y} = a\\bar{x} + b$$'
            },
            {
              type: 'definition',
              title: 'Définition — Médiane et quartiles (série ordonnée)',
              content: 'Lorsque les $N$ valeurs de la série sont rangées par **ordre croissant** :\n\n- La **médiane** $Me$ partage la série en deux groupes de même effectif : au moins $50\\%$ des valeurs sont $\\le Me$ et au moins $50\\%$ sont $\\ge Me$. (Si $N = 2k+1$ est impair, $Me$ est la $(k+1)^{\\text{e}}$ valeur ; si $N = 2k$ est pair, on prend par convention la demi-somme des $k^{\\text{e}}$ et $(k+1)^{\\text{e}}$ valeurs.)\n- Le **premier quartile** $Q_1$ est la plus petite valeur de la série telle qu’au moins $25\\%$ (un quart) des données lui soient inférieures ou égales (rang $\\lceil N/4 \\rceil$).\n- Le **troisième quartile** $Q_3$ est la plus petite valeur de la série telle qu’au moins $75\\%$ (trois quarts) des données lui soient inférieures ou égales (rang $\\lceil 3N/4 \\rceil$).'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Indicateurs de dispersion : écart interquartile, variance et écart-type',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Étendue, écart interquartile, variance et écart-type',
              content: '- L’**étendue** vaut $x_{\\max} - x_{\\min}$ (très sensible aux valeurs aberrantes).\n- L’**écart interquartile** vaut $Q_3 - Q_1$ : il mesure l’étalement de la moitié centrale ($50\\%$) des données et est **robuste** aux valeurs extrêmes.\n- La **variance** $V$ est la moyenne des carrés des écarts à la moyenne :\n$$V = \\frac{1}{N} \\sum_{i=1}^p n_i (x_i - \\bar{x})^2 = \\sum_{i=1}^p f_i (x_i - \\bar{x})^2 \\ge 0$$\n- L’**écart-type** $s$ (ou $\\sigma$) est la racine carrée de la variance : $s = \\sqrt{V}$ (il possède la **même unité** que les données $x_i$ !).'
            },
            {
              type: 'theorem',
              title: 'Théorème — Formule de calcul rapide de la variance et transformation affine',
              badge: 'Fondamental',
              content: '1. **Formule développée (König-Huygens statistique)** : la variance est égale à la moyenne des carrés moins le carré de la moyenne :\n$$V = \\left(\\frac{1}{N} \\sum_{i=1}^p n_i x_i^2\\right) - \\bar{x}^2 = \\left(\\sum_{i=1}^p f_i x_i^2\\right) - \\bar{x}^2$$\n2. **Transformation affine** : si $y_i = a x_i + b$, alors $V_y = a^2 V_x$ et $s_y = |a|\\,s_x$ (ajouter une constante $b$ ne change pas la dispersion !).'
            },
            {
              type: 'proof',
              title: 'Démonstration — Formule développée de la variance',
              exigible: false,
              content: 'Développons $(x_i - \\bar{x})^2 = x_i^2 - 2\\bar{x} x_i + \\bar{x}^2$ dans la définition de $V$ :\n$$\\begin{aligned}\nV &= \\sum_{i=1}^p f_i (x_i^2 - 2\\bar{x}x_i + \\bar{x}^2) \\\\\n&= \\sum_{i=1}^p f_i x_i^2 - 2\\bar{x}\\underbrace{\\sum_{i=1}^p f_i x_i}_{=\\,\\bar{x}} + \\bar{x}^2 \\underbrace{\\sum_{i=1}^p f_i}_{=\\,1} \\\\\n&= \\left(\\sum_{i=1}^p f_i x_i^2\\right) - 2\\bar{x}^2 + \\bar{x}^2 = \\left(\\sum_{i=1}^p f_i x_i^2\\right) - \\bar{x}^2\n\\end{aligned}$$'
            },
            {
              type: 'svg',
              title: 'Diagramme en boîte (boîte à moustaches)',
              caption: 'La boîte s’étend de Q1 à Q3 (contenant au moins 50 % des données), coupée par la médiane Me ; les moustaches rejoignent le minimum et le maximum.',
              svg: '<svg viewBox="0 0 500 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagramme en boîte à moustaches annoté"><line x1="40" y1="120" x2="460" y2="120" stroke="#334155" stroke-width="1.5"/><line x1="75" y1="115" x2="75" y2="125" stroke="#334155" stroke-width="1.5"/><line x1="155" y1="115" x2="155" y2="125" stroke="#334155" stroke-width="1.5"/><line x1="275" y1="115" x2="275" y2="125" stroke="#334155" stroke-width="1.5"/><line x1="335" y1="115" x2="335" y2="125" stroke="#334155" stroke-width="1.5"/><line x1="425" y1="115" x2="425" y2="125" stroke="#334155" stroke-width="1.5"/><line x1="75" y1="62" x2="155" y2="62" stroke="#1d4ed8" stroke-width="2.2"/><line x1="335" y1="62" x2="425" y2="62" stroke="#1d4ed8" stroke-width="2.2"/><line x1="75" y1="48" x2="75" y2="76" stroke="#1d4ed8" stroke-width="2.2"/><line x1="425" y1="48" x2="425" y2="76" stroke="#1d4ed8" stroke-width="2.2"/><rect x="155" y="40" width="180" height="44" rx="3" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/><line x1="275" y1="40" x2="275" y2="84" stroke="#b45309" stroke-width="3"/><text x="62" y="142" font-family="Georgia, serif" font-size="13" fill="#0f172a">Min</text><text x="147" y="142" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1d4ed8">Q₁</text><text x="265" y="142" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#b45309">Me</text><text x="327" y="142" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1d4ed8">Q₃</text><text x="411" y="142" font-family="Georgia, serif" font-size="13" fill="#0f172a">Max</text><text x="100" y="30" font-family="Inter, sans-serif" font-size="11" fill="#64748b">~25 %</text><text x="200" y="30" font-family="Inter, sans-serif" font-size="11" fill="#1e3a8a">~25 %</text><text x="292" y="30" font-family="Inter, sans-serif" font-size="11" fill="#1e3a8a">~25 %</text><text x="364" y="30" font-family="Inter, sans-serif" font-size="11" fill="#64748b">~25 %</text></svg>'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Étude complète d’une série statistique',
          blocks: [
            {
              type: 'example',
              title: 'Exemple résolu — Calcul intégral des deux couples d’indicateurs',
              statement: 'Voici les notes sur $20$ d’un groupe de $20$ élèves :\n\n| Note $x_i$ | $8$ | $10$ | $12$ | $14$ | $16$ | $18$ |\n|---|---|---|---|---|---|---|\n| Effectif $n_i$ | $2$ | $3$ | $5$ | $6$ | $3$ | $1$ |\n\nDéterminer les couples $(\\bar{x}, s)$ et $(Me, Q_3 - Q_1)$.',
              solution: 'L’effectif total est $N = 2 + 3 + 5 + 6 + 3 + 1 = 20$.\n\n**1. Couple $(\\bar{x}, s)$** :\n$$\\bar{x} = \\frac{2\\times 8 + 3\\times 10 + 5\\times 12 + 6\\times 14 + 3\\times 16 + 1\\times 18}{20} = \\frac{256}{20} = 12{,}8$$\nCalculons la moyenne des carrés :\n$$\\frac{1}{20}\\sum n_i x_i^2 = \\frac{2\\times 64 + 3\\times 100 + 5\\times 144 + 6\\times 196 + 3\\times 256 + 1\\times 324}{20} = \\frac{3416}{20} = 170{,}8$$\nPar la formule de König-Huygens :\n$$V = 170{,}8 - (12{,}8)^2 = 170{,}8 - 163{,}84 = 6{,}96 \\implies s = \\sqrt{6{,}96} \\approx 2{,}64$$\n\n**2. Couple $(Me, Q_3 - Q_1)$** : les effectifs cumulés croissants sont $2\\,;\\,5\\,;\\,10\\,;\\,16\\,;\\,19\\,;\\,20$.\n- $\\dfrac{N}{4} = 5$ : la $5^{\\text{e}}$ note vaut $10$, donc $Q_1 = 10$.\n- $N = 20$ est pair : la $10^{\\text{e}}$ note vaut $12$ et la $11^{\\text{e}}$ vaut $14$, donc $Me = \\dfrac{12 + 14}{2} = 13$.\n- $\\dfrac{3N}{4} = 15$ : la $15^{\\text{e}}$ note vaut $14$, donc $Q_3 = 14$.\n- L’écart interquartile vaut $Q_3 - Q_1 = 14 - 10 = 4$.'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Échantillonnage et fluctuation d’échantillonnage',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Échantillon et fluctuation d’échantillonnage',
              content: 'Un **échantillon de taille $n$** issu d’une expérience aléatoire est la liste des résultats obtenus en répétant $n$ fois cette expérience de manière **identique et indépendante**.\n\nSi un caractère est présent avec une proportion théorique $p$ dans la population, la fréquence observée $f$ varie d’un échantillon à l’autre : c’est la **fluctuation d’échantillonnage**.'
            },
            {
              type: 'property',
              title: 'Propriété — Loi des grands nombres et écart |f − p| ≤ 1/√n',
              content: '1. **Loi des grands nombres (approche intuitive)** : lorsque la taille $n$ de l’échantillon augmente, la fréquence observée $f$ se rapproche de la probabilité théorique $p$ (l’amplitude des fluctuations diminue comme $\\dfrac{1}{\\sqrt{n}}$).\n2. **Règle empirique de Seconde** : lorsque $n$ est assez grand (typiquement $n \\ge 25$ et $p \\in [0{,}2\\,;\\,0{,}8]$), pour au moins **$95\\%$ des échantillons** de taille $n$, la fréquence observée $f$ vérifie :\n$$|f - p| \\le \\frac{1}{\\sqrt{n}} \\iff f \\in \\left[p - \\frac{1}{\\sqrt{n}}\\,;\\,p + \\frac{1}{\\sqrt{n}}\\right]$$\nRéciproquement, une fréquence observée $f$ fournit une estimation de $p$ dans l’intervalle $\\left[f - \\dfrac{1}{\\sqrt{n}}\\,;\\,f + \\dfrac{1}{\\sqrt{n}}\\right]$ au niveau de confiance $95\\%$.'
            },
            {
              type: 'code',
              lang: 'python',
              title: 'Simulation Python — Proportion d’échantillons vérifiant |f − p| ≤ 1/√n',
              code: 'import random\nimport math\n\ndef simuler_fluctuation(p, n, nb_echantillons=2000):\n    """Estime la proportion d\'échantillons de taille n vérifiant |f - p| <= 1/sqrt(n)."""\n    marge = 1 / math.sqrt(n)\n    dans_intervalle = 0\n    for _ in range(nb_echantillons):\n        succes = sum(1 for _ in range(n) if random.random() < p)\n        f = succes / n\n        if abs(f - p) <= marge:\n            dans_intervalle += 1\n    return dans_intervalle / nb_echantillons\n\nprint(simuler_fluctuation(0.4, 100))  # Proche de 0.95 (souvent >= 0.95)',
              explanation: 'Pour $p = 0{,}4$ et $n = 100$, la marge vaut $1/\\sqrt{100} = 0{,}10$ : on observe empiriquement qu’environ $95\\%$ à $96\\%$ des fréquences simulées tombent dans $[0{,}30\\,;\\,0{,}50]$.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa)',
              content: 'Pourquoi la borne $\\dfrac{1}{\\sqrt{n}}$ est-elle universelle (et conservatrice) ? En Terminale Spécialité, vous verrez que l’écart-type de la fréquence $F_n$ vaut $\\sigma(F_n) = \\sqrt{\\dfrac{p(1-p)}{n}}$. Or le produit $p(1-p)$ est maximal en $p = \\dfrac{1}{2}$, où il vaut $\\dfrac{1}{4}$, donc $\\sigma(F_n) \\le \\dfrac{1}{2\\sqrt{n}}$. L’intervalle $\\left[p - \\dfrac{1}{\\sqrt{n}}\\,;\\,p + \\dfrac{1}{\\sqrt{n}}\\right]$ contient donc toujours l’intervalle $[p - 2\\sigma\\,;\\,p + 2\\sigma]$, qui couvre environ $95{,}4\\%$ d’une loi normale !'
            }
          ]
        }
      ],
      summary: [
        'Deux couples complémentaires : $(\\bar{x}, s)$ (algébrique, sensible aux valeurs extrêmes) et $(Me, Q_3 - Q_1)$ (robuste, visualisé par la boîte à moustaches).',
        'Variance : $V = \\left(\\frac{1}{N}\\sum n_i x_i^2\\right) - \\bar{x}^2 \\ge 0$ et écart-type $s = \\sqrt{V}$.',
        'Transformation affine $y_i = ax_i + b$ : $\\bar{y} = a\\bar{x} + b$, $V_y = a^2 V_x$ et $s_y = |a|\\,s_x$.',
        'Fluctuation d’échantillonnage : l’amplitude décroît en $\\dfrac{1}{\\sqrt{n}}$, et environ $95\\%$ des échantillons vérifient $|f - p| \\le \\dfrac{1}{\\sqrt{n}}$.'
      ]
    },

    /* =========================================================================
       2de-10 : Probabilités sur un univers fini
       ========================================================================= */
    {
      id: '2de-10',
      level: '2de',
      number: 10,
      title: 'Probabilités sur un univers fini',
      subtitle: 'Univers, événements, loi de probabilité, formule P(A ∪ B), équiprobabilité, arbres et tableaux',
      duration: '3h d’étude',
      prerequisites: [
        'Fractions, fréquences et pourcentages',
        'Notions élémentaires de hasard vues au collège'
      ],
      objectives: [
        'Maîtriser le vocabulaire ensembliste des événements ($\\Omega$, $\\emptyset$, $\\overline{A}$, $A \\cap B$, $A \\cup B$, incompatibilité)',
        'Définir une loi de probabilité sur un univers fini et appliquer les propriétés fondamentales',
        'Démontrer et appliquer la formule $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$',
        'Modéliser une expérience par un tableau à double entrée, un arbre ou une simulation Python'
      ],
      agregIntro: 'Ce dernier chapitre de Seconde met en place le cadre axiomatique des probabilités finies. L’enjeu décisif est la traduction sans ambiguïté du français courant (« au moins un », « et », « ou », « aucun ») en langage ensembliste, et la maîtrise des outils de représentation (diagrammes de Venn, tableaux croisés, arbres) qui prépareront directement les probabilités conditionnelles de Première.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Expérience aléatoire, univers et opérations sur les événements',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Univers et événements',
              content: 'Une **expérience aléatoire** est une expérience dont on connaît l’ensemble des résultats possibles sans pouvoir prévoir avec certitude lequel se réalisera.\n\n- Chaque résultat possible est une **issue** ; l’ensemble fini de toutes les issues est l’**univers**, noté $\\Omega$.\n- Un **événement** $A$ est une partie (sous-ensemble) de $\\Omega$. Un événement réduit à une seule issue $\\{\\omega\\}$ est un **événement élémentaire**.\n- $\\Omega$ est l’**événement certain** ; $\\emptyset$ est l’**événement impossible**.\n- L’**événement contraire** de $A$, noté $\\overline{A}$, est l’ensemble des issues de $\\Omega$ qui n’appartiennent pas à $A$.\n- L’**intersection** $A \\cap B$ (« $A$ **et** $B$ ») est réalisée lorsque $A$ et $B$ se réalisent simultanément.\n- La **réunion** $A \\cup B$ (« $A$ **ou** $B$ » inclusif) est réalisée lorsqu’au moins l’un des deux événements se réalise.\n- Deux événements $A$ et $B$ sont **incompatibles** (ou disjoints) lorsque $A \\cap B = \\emptyset$.'
            },
            {
              type: 'svg',
              title: 'Diagramme de Venn des événements A, B, A ∩ B et A ∪ B dans Ω',
              caption: 'En sommant P(A) et P(B), la zone centrale A ∩ B est comptée deux fois : il faut donc la retrancher une fois pour obtenir P(A ∪ B).',
              svg: '<svg viewBox="0 0 460 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagramme de Venn illustrant A union B et A inter B"><rect x="14" y="14" width="432" height="172" rx="14" fill="#f8fafc" stroke="#334155" stroke-width="1.8"/><text x="418" y="38" font-family="Georgia, serif" font-size="18" font-weight="700" fill="#334155">Ω</text><circle cx="185" cy="102" r="64" fill="#1d4ed8" fill-opacity="0.16" stroke="#1d4ed8" stroke-width="2.2"/><circle cx="275" cy="102" r="64" fill="#b45309" fill-opacity="0.16" stroke="#b45309" stroke-width="2.2"/><text x="146" y="106" font-family="Georgia, serif" font-size="16" font-weight="700" fill="#1e3a8a">A</text><text x="302" y="106" font-family="Georgia, serif" font-size="16" font-weight="700" fill="#b45309">B</text><text x="212" y="106" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#0f172a">A ∩ B</text><text x="32" y="168" font-family="Inter, sans-serif" font-size="12" fill="#64748b">Extérieur : complémentaire de A ∪ B</text></svg>'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Loi de probabilité et formule de la réunion P(A ∪ B)',
          blocks: [
            {
              type: 'definition',
              title: 'Définition — Loi de probabilité sur un univers fini',
              content: 'Définir une **loi de probabilité** $P$ sur un univers fini $\\Omega = \\{\\omega_1, \\omega_2, \\dots, \\omega_n\\}$, c’est associer à chaque issue $\\omega_i$ un réel $p_i = P(\\{\\omega_i\\})$ tel que :\n\n$$\\forall i \\in \\{1, \\dots, n\\},\\quad 0 \\le p_i \\le 1 \\qquad \\text{et} \\qquad \\sum_{i=1}^n p_i = 1$$\n\nLa **probabilité d’un événement $A$** est alors la somme des probabilités des issues qui le composent : $P(A) = \\sum_{\\omega \\in A} P(\\{\\omega\\})$ (avec $P(\\emptyset) = 0$).'
            },
            {
              type: 'theorem',
              title: 'Théorème — Propriétés fondamentales et formule de Poincaré',
              badge: 'Exigible',
              content: 'Pour tous événements $A$ et $B$ de $\\Omega$ :\n\n1. $0 \\le P(A) \\le 1$, $P(\\emptyset) = 0$ et $P(\\Omega) = 1$.\n2. **Événement contraire** : $P(\\overline{A}) = 1 - P(A)$.\n3. **Formule de la réunion (Poincaré)** :\n$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$\n4. En particulier, si $A$ et $B$ sont **incompatibles** ($A \\cap B = \\emptyset$), alors $P(A \\cup B) = P(A) + P(B)$.'
            },
            {
              type: 'proof',
              title: 'Démonstration — Formule P(A ∪ B) = P(A) + P(B) − P(A ∩ B)',
              exigible: true,
              content: 'Décomposons $A \\cup B$ en deux événements **incompatibles** : les issues qui appartiennent à $A$, et celles qui appartiennent à $B$ sans appartenir à $A$ (notées $B \\cap \\overline{A}$). Ainsi :\n$$A \\cup B = A \\cup (B \\cap \\overline{A}) \\quad \\text{avec} \\quad A \\cap (B \\cap \\overline{A}) = \\emptyset$$\nPar additivité pour événements incompatibles :\n$$P(A \\cup B) = P(A) + P(B \\cap \\overline{A}) \\qquad (1)$$\nPar ailleurs, $B$ est la réunion disjointe de $A \\cap B$ et de $B \\cap \\overline{A}$, donc :\n$$P(B) = P(A \\cap B) + P(B \\cap \\overline{A}) \\implies P(B \\cap \\overline{A}) = P(B) - P(A \\cap B) \\qquad (2)$$\nEn reportant $(2)$ dans $(1)$, on obtient exactement :\n$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Équiprobabilité, tableaux à double entrée et arbres',
          blocks: [
            {
              type: 'property',
              title: 'Propriété — Loi équirépartie (équiprobabilité)',
              content: 'Lorsque toutes les $n$ issues de $\\Omega$ ont la même probabilité $p_i = \\dfrac{1}{n}$, on est en situation d’**équiprobabilité**. Pour tout événement $A \\subset \\Omega$ :\n\n$$P(A) = \\frac{\\operatorname{Card}(A)}{\\operatorname{Card}(\\Omega)} = \\frac{\\text{nombre d’issues favorables à } A}{\\text{nombre total d’issues}}$$\n\n*Exigence de rédaction* : toujours mentionner explicitement l’hypothèse d’équiprobabilité (ex. « le dé étant équilibré / le tirage se faisant au hasard, les issues sont équiprobables ») avant d’utiliser ce quotient !'
            },
            {
              type: 'svg',
              title: 'Arbre de dénombrement : tirage successif sans remise dans une urne (2 R, 1 B)',
              caption: 'Un arbre recense systématiquement les issues ordonnées d’une expérience en plusieurs étapes et met en évidence les branches favorables.',
              svg: '<svg viewBox="0 0 490 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arbre de dénombrement de tirages successifs sans remise"><circle cx="38" cy="105" r="4" fill="#0f172a"/><line x1="38" y1="105" x2="170" y2="55" stroke="#1d4ed8" stroke-width="2"/><line x1="38" y1="105" x2="170" y2="155" stroke="#b45309" stroke-width="2"/><text x="90" y="68" font-family="Georgia, serif" font-size="13" fill="#1d4ed8">2/3</text><text x="90" y="148" font-family="Georgia, serif" font-size="13" fill="#b45309">1/3</text><circle cx="170" cy="55" r="14" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/><text x="165" y="60" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#1e3a8a">R</text><circle cx="170" cy="155" r="14" fill="#fffbeb" stroke="#b45309" stroke-width="1.8"/><text x="165" y="160" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#b45309">B</text><line x1="184" y1="55" x2="320" y2="30" stroke="#1d4ed8" stroke-width="1.8"/><line x1="184" y1="55" x2="320" y2="85" stroke="#b45309" stroke-width="1.8"/><line x1="184" y1="155" x2="320" y2="155" stroke="#1d4ed8" stroke-width="1.8"/><text x="242" y="34" font-family="Georgia, serif" font-size="13" fill="#1d4ed8">1/2</text><text x="242" y="84" font-family="Georgia, serif" font-size="13" fill="#b45309">1/2</text><text x="246" y="148" font-family="Georgia, serif" font-size="13" fill="#1d4ed8">1</text><circle cx="334" cy="30" r="13" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/><text x="329" y="35" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1e3a8a">R</text><circle cx="334" cy="85" r="13" fill="#fffbeb" stroke="#b45309" stroke-width="1.8"/><text x="329" y="90" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#b45309">B</text><circle cx="334" cy="155" r="13" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/><text x="329" y="160" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1e3a8a">R</text><text x="364" y="34" font-family="Inter, sans-serif" font-size="12" fill="#334155">(R, R) : p = 1/3</text><text x="364" y="89" font-family="Inter, sans-serif" font-size="12" fill="#334155">(R, B) : p = 1/3</text><text x="364" y="159" font-family="Inter, sans-serif" font-size="12" fill="#334155">(B, R) : p = 1/3</text></svg>'
            },
            {
              type: 'example',
              title: 'Exemple résolu — Tableau à double entrée et formule de la réunion',
              statement: 'Dans un lycée de $200$ élèves de Seconde, on recense les élèves demi-pensionnaires ($D$) et ceux qui suivent l’option Latin ($L$) :\n\n| | Latin ($L$) | Non Latin ($\\overline{L}$) | Total |\n|---|---|---|---|\n| Demi-pensionnaire ($D$) | $48$ | $72$ | $120$ |\n| Externe ($\\overline{D}$) | $32$ | $48$ | $80$ |\n| Total | $80$ | $120$ | $200$ |\n\nOn choisit un élève au hasard. Calculer $P(D)$, $P(L)$, $P(D \\cap L)$, puis $P(D \\cup L)$ de deux façons différentes.',
              solution: 'Le choix étant fait au hasard, les $200$ issues sont **équiprobables**.\n- $P(D) = \\dfrac{120}{200} = 0{,}60$ ; $P(L) = \\dfrac{80}{200} = 0{,}40$ ; $P(D \\cap L) = \\dfrac{48}{200} = 0{,}24$.\n\n**Méthode 1 (formule de Poincaré)** :\n$$P(D \\cup L) = P(D) + P(L) - P(D \\cap L) = 0{,}60 + 0{,}40 - 0{,}24 = 0{,}76$$\n\n**Méthode 2 (par l’événement contraire)** : ne pas appartenir à $D \\cup L$, c’est n’être ni demi-pensionnaire ni latiniste, c’est-à-dire appartenir à $\\overline{D} \\cap \\overline{L}$ (effectif $48$) :\n$$P(D \\cup L) = 1 - P(\\overline{D} \\cap \\overline{L}) = 1 - \\frac{48}{200} = 1 - 0{,}24 = 0{,}76$$\nLes deux méthodes concordent parfaitement.'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Modélisation rigoureuse et simulation Python',
          blocks: [
            {
              type: 'warning',
              title: 'Piège classique & Vigilance jury — Choisir un univers équiprobable',
              content: 'Lorsqu’on lance deux dés équilibrés et qu’on s’intéresse à leur somme, l’univers $\\{2, 3, \\dots, 12\\}$ n’est **PAS équiprobable** (la somme $7$ s’obtient de $6$ façons contre $1$ seule pour la somme $2$ !).\n\nLe bon réflexe consiste à **distinguer les deux dés** (dé 1, dé 2) pour travailler sur l’univers $\\Omega = \\{1, \\dots, 6\\}^2$ composé de **$36$ couples équiprobables** : $P(\\text{somme} = 7) = \\dfrac{6}{36} = \\dfrac{1}{6}$, et $P(\\text{au moins un } 6) = 1 - P(\\text{aucun } 6) = 1 - \\dfrac{25}{36} = \\dfrac{11}{36}$.'
            },
            {
              type: 'code',
              lang: 'python',
              title: 'Simulation Monte-Carlo — Lancer de deux dés équilibrés',
              code: 'import random\n\ndef estimer_proba_deux_des(n=50000):\n    """Estime P(somme = 7) et P(au moins un 6) sur n lancers."""\n    somme_7 = 0\n    au_moins_un_6 = 0\n    for _ in range(n):\n        d1 = random.randint(1, 6)\n        d2 = random.randint(1, 6)\n        if d1 + d2 == 7:\n            somme_7 += 1\n        if d1 == 6 or d2 == 6:\n            au_moins_un_6 += 1\n    return somme_7 / n, au_moins_un_6 / n\n\nprint(estimer_proba_deux_des())  # Proche de (1/6 ≈ 0.1667, 11/36 ≈ 0.3056)',
              explanation: 'La simulation confirme numériquement les valeurs théoriques $\\frac{1}{6}$ et $\\frac{11}{36}$ calculées dans l’univers équiprobable à $36$ couples.'
            },
            {
              type: 'agrege',
              title: 'Note de l’Agrégé (Majorant / Prépa)',
              content: 'Remarquez le passage à l’événement contraire dans l’exemple précédent : $\\overline{A \\cup B} = \\overline{A} \\cap \\overline{B}$ (et dualement $\\overline{A \\cap B} = \\overline{A} \\cup \\overline{B}$). Ce sont les **lois de De Morgan**, indispensables dès que l’énoncé contient l’expression **« au moins un »** (dont le contraire est **« aucun »**).\n\nEn Première Spécialité, vous enrichirez ce modèle avec les **probabilités conditionnelles** $P_A(B)$ (qui formalisent les poids des branches de second niveau de l’arbre ci-dessus) et les **variables aléatoires**.'
            }
          ]
        }
      ],
      summary: [
        'Loi de probabilité sur un univers fini : $0 \\le p_i \\le 1$ et $\\sum p_i = 1$.',
        'Formules essentielles : $P(\\overline{A}) = 1 - P(A)$ et $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ (démonstration exigible).',
        'Réflexe « au moins un » : passer presque systématiquement par l’événement contraire « aucun ».',
        'Équiprobabilité : $P(A) = \\dfrac{\\operatorname{Card}(A)}{\\operatorname{Card}(\\Omega)}$ ; s’assurer que les issues choisies (souvent des couples ordonnés) sont bien équiprobables.'
      ]
    }
  );
})();
