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
      agregIntro: 'Ce chapitre met en place le vocabulaire indispensable du lycée : classer les nombres, décrire des plages de valeurs par des intervalles et mesurer des écarts grâce à la valeur absolue. On y apprend aussi à rédiger de vraies démonstrations en arithmétique, notamment pour prouver que $\\frac{1}{3}$ n’est pas décimal et que $\\sqrt{2}$ est irrationnel.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Les ensembles de nombres et leurs inclusions',
          blocks: [
            {
              type: 'definition',
              title: 'Les cinq ensembles usuels de nombres',
              content: 'On classe les nombres dans cinq grands ensembles de plus en plus vastes :\n\n- **Entiers naturels** $\\mathbb{N} = \\{0\\,;\\,1\\,;\\,2\\,;\\,3\\,;\\,\\dots\\}$ : les entiers positifs ou nuls.\n- **Entiers relatifs** $\\mathbb{Z} = \\{\\dots\\,;\\,-2\\,;\\,-1\\,;\\,0\\,;\\,1\\,;\\,2\\,;\\,\\dots\\}$ : tous les entiers, positifs, négatifs ou nuls.\n- **Nombres décimaux** $\\mathbb{D}$ : les nombres qui s’écrivent $\\dfrac{a}{10^n}$ avec $a \\in \\mathbb{Z}$ et $n \\in \\mathbb{N}$ (écriture décimale *finie*).\n- **Nombres rationnels** $\\mathbb{Q}$ : les quotients $\\dfrac{p}{q}$ avec $p \\in \\mathbb{Z}$ et $q \\in \\mathbb{N}^*$ (écriture décimale finie ou infinie *périodique*).\n- **Nombres réels** $\\mathbb{R}$ : les abscisses de tous les points de la droite graduée. Ceux qui ne sont pas dans $\\mathbb{Q}$ sont les **irrationnels** (exemples : $\\sqrt{2}$, $\\sqrt{3}$, $\\pi$, $e$).\n\n**En clair :** chaque nouvel ensemble agrandit le précédent pour donner un sens à de nouveaux calculs (soustraction, division, racines…).'
            },
            {
              type: 'property',
              title: 'Chaîne d’inclusions strictes',
              content: 'Ces cinq ensembles s’emboîtent strictement les uns dans les autres :\n\n$$\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$$\n\n- L’étoile enlève $0$ : $\\mathbb{R}^*$ (ou $\\mathbb{N}^*$, $\\mathbb{Z}^*$) désigne l’ensemble privé de $0$.\n- Le signe $+$ filtre les positifs : $\\mathbb{R}_+$ contient les réels positifs ou nuls, et $\\mathbb{R}_+^*$ les réels strictement positifs.'
            },
            {
              type: 'svg',
              title: 'Emboîtement des ensembles de nombres',
              caption: 'Diagramme de Venn des inclusions strictes N ⊂ Z ⊂ D ⊂ Q ⊂ R avec des représentants caractéristiques.',
              svg: '<svg viewBox="0 0 540 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Inclusions des ensembles N, Z, D, Q et R"><rect x="10" y="10" width="520" height="220" rx="18" fill="#f8faff" stroke="#1e3a8a" stroke-width="2"/><text x="488" y="36" font-family="Georgia, serif" font-size="18" font-weight="700" fill="#1e3a8a">ℝ</text><text x="425" y="102" font-family="Georgia, serif" font-size="14" fill="#334155">π ; √2 ; −√5</text><text x="415" y="185" font-family="Inter, sans-serif" font-size="12" fill="#64748b">Irrationnels</text><rect x="24" y="26" width="378" height="188" rx="16" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/><text x="372" y="50" font-family="Georgia, serif" font-size="17" font-weight="700" fill="#1d4ed8">ℚ</text><text x="322" y="110" font-family="Georgia, serif" font-size="14" fill="#334155">1/3 ; −7/6</text><text x="314" y="170" font-family="Georgia, serif" font-size="13" fill="#334155">0,333…</text><rect x="38" y="42" width="268" height="156" rx="14" fill="#f0f9ff" stroke="#0369a1" stroke-width="1.8"/><text x="278" y="65" font-family="Georgia, serif" font-size="16" font-weight="700" fill="#0369a1">𝔻</text><text x="225" y="118" font-family="Georgia, serif" font-size="14" fill="#334155">−2,5 ; 3/4</text><text x="234" y="160" font-family="Georgia, serif" font-size="13" fill="#334155">0,125</text><rect x="52" y="58" width="166" height="124" rx="12" fill="#f2fbf7" stroke="#047857" stroke-width="1.8"/><text x="192" y="80" font-family="Georgia, serif" font-size="16" font-weight="700" fill="#047857">ℤ</text><text x="148" y="138" font-family="Georgia, serif" font-size="14" fill="#334155">−1 ; −42</text><rect x="66" y="76" width="76" height="88" rx="10" fill="#fffbeb" stroke="#b45309" stroke-width="1.8"/><text x="118" y="96" font-family="Georgia, serif" font-size="15" font-weight="700" fill="#b45309">ℕ</text><text x="76" y="128" font-family="Georgia, serif" font-size="14" fill="#0f172a">0 ; 1 ; 7</text><text x="78" y="150" font-family="Georgia, serif" font-size="13" fill="#0f172a">√9 = 3</text></svg>'
            },
            {
              type: 'theorem',
              title: 'Non-décimalité de 1/3',
              badge: 'Exigible',
              content: 'Le nombre rationnel $\\dfrac{1}{3}$ n’est pas un nombre décimal : $\\dfrac{1}{3} \\in \\mathbb{Q} \\setminus \\mathbb{D}$.'
            },
            {
              type: 'proof',
              title: 'Par l’absurde que 1/3 ∉ D',
              exigible: true,
              content: 'Supposons par l’absurde que $\\dfrac{1}{3} \\in \\mathbb{D}$.\n\nPar définition d’un nombre décimal, il existe $a \\in \\mathbb{Z}$ et $n \\in \\mathbb{N}$ tels que :\n\n$$\\frac{1}{3} = \\frac{a}{10^n}$$\n\nEn multipliant par $3 \\times 10^n$, on obtient :\n\n$$10^n = 3a$$\n\nDonc $10^n$ est un multiple de $3$. Or $10^n$ s’écrit avec un chiffre $1$ suivi de $n$ zéros : la somme de ses chiffres vaut $1$, qui n’est pas divisible par $3$. D’après le critère de divisibilité par $3$, $10^n$ n’est pas divisible par $3$.\n\nC’est contradictoire : l’hypothèse de départ est fausse, donc $\\dfrac{1}{3} \\notin \\mathbb{D}$.'
            },
            {
              type: 'warning',
              title: 'L’apparence trompeuse d’un nombre',
              content: 'Avant de donner le plus petit ensemble contenant un nombre, **simplifiez-le toujours** :\n\n- $\\dfrac{21}{7} = 3 \\in \\mathbb{N}$ (pas seulement dans $\\mathbb{Q}$).\n- $-\\sqrt{16} = -4 \\in \\mathbb{Z}$.\n- $\\dfrac{7}{20} = \\dfrac{35}{100} = 0{,}35 \\in \\mathbb{D}$ (une fraction **irréductible** $\\dfrac{p}{q}$ est décimale si et seulement si $q = 2^\\alpha 5^\\beta$ avec $\\alpha, \\beta \\in \\mathbb{N}$).'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Intervalles de R, distance et valeur absolue',
          blocks: [
            {
              type: 'definition',
              title: 'Intervalles de R',
              content: '**En clair :** un intervalle est un « morceau d’un seul tenant » de la droite graduée (un segment, une demi-droite ou toute la droite).\n\nSoient $a$ et $b$ deux réels tels que $a < b$ :\n\n| Inégalité | Notation | Type |\n|---|---|---|\n| $a \\le x \\le b$ | $[a\\,;\\,b]$ | Intervalle fermé borné |\n| $a < x < b$ | $]a\\,;\\,b[$ | Intervalle ouvert borné |\n| $a \\le x < b$ | $[a\\,;\\,b[$ | Semi-ouvert à droite |\n| $a < x \\le b$ | $]a\\,;\\,b]$ | Semi-ouvert à gauche |\n| $x \\ge a$ | $[a\\,;\\,+\\infty[$ | Demi-droite fermée |\n| $x > a$ | $]a\\,;\\,+\\infty[$ | Demi-droite ouverte |\n| $x \\le b$ | $]-\\infty\\,;\\,b]$ | Demi-droite fermée |\n| $x < b$ | $]-\\infty\\,;\\,b[$ | Demi-droite ouverte |\n| $x \\in \\mathbb{R}$ | $]-\\infty\\,;\\,+\\infty[$ | Droite réelle |\n\nLes crochets en $-\\infty$ et $+\\infty$ sont **toujours ouverts** (tournés vers l’extérieur), car l’infini n’est pas un nombre réel.'
            },
            {
              type: 'definition',
              title: 'Intersection et réunion de deux intervalles',
              content: 'Soient $I$ et $J$ deux intervalles de $\\mathbb{R}$ :\n\n- **Intersection** $I \\cap J$ : les réels appartenant **à la fois** à $I$ **et** à $J$ ($x \\in I \\text{ et } x \\in J$).\n- **Réunion** $I \\cup J$ : les réels appartenant à $I$ **ou** à $J$, ou aux deux ($x \\in I \\text{ ou } x \\in J$).\n\n**En clair :** $\\cap$ garde la zone commune aux deux intervalles ; $\\cup$ rassemble tout ce qui appartient à au moins l’un des deux.'
            },
            {
              type: 'definition',
              title: 'Valeur absolue et distance sur la droite réelle',
              content: 'La **valeur absolue** d’un réel $x$, notée $|x|$, est sa distance à $0$ sur la droite graduée :\n\n$$|x| = \\begin{cases} x & \\text{si } x \\ge 0 \\\\ -x & \\text{si } x < 0 \\end{cases}$$\n\nPour tous réels $a$ et $b$, la **distance** entre $a$ et $b$ est le réel positif :\n\n$$d(a,b) = |b - a| = |a - b|$$\n\n**En clair :** $|x|$ supprime le signe « $-$ » éventuel de $x$, et $|b - a|$ donne l’écart positif entre $a$ et $b$.'
            },
            {
              type: 'theorem',
              title: 'Intervalle centré et valeur absolue',
              badge: 'Fondamental',
              content: '**En clair :** écrire $|x - a| \\le r$, c’est dire que $x$ reste à une distance au plus $r$ du centre $a$.\n\nSoient $a \\in \\mathbb{R}$ et $r \\in \\mathbb{R}_+^*$. Pour tout réel $x$ :\n\n$$|x - a| \\le r \\iff x \\in [a - r\\,;\\,a + r]$$\n\nDe même, $|x - a| < r \\iff x \\in ]a - r\\,;\\,a + r[$, et à l’extérieur de l’intervalle :\n\n$$|x - a| \\ge r \\iff x \\in ]-\\infty\\,;\\,a - r] \\cup [a + r\\,;\\,+\\infty[$$'
            },
            {
              type: 'svg',
              title: 'Interprétation géométrique de |x − a| ≤ r',
              caption: 'L’intervalle [a − r ; a + r] est l’ensemble des points situés à une distance inférieure ou égale à r du centre a.',
              svg: '<svg viewBox="0 0 520 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Droite numérique illustrant |x − a| ≤ r"><defs><marker id="arr-2de1-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/></marker></defs><line x1="25" y1="68" x2="495" y2="68" stroke="#334155" stroke-width="1.8" marker-end="url(#arr-2de1-1)"/><line x1="140" y1="68" x2="380" y2="68" stroke="#1d4ed8" stroke-width="5"/><path d="M 148 56 L 140 56 L 140 80 L 148 80" fill="none" stroke="#1d4ed8" stroke-width="2.2"/><path d="M 372 56 L 380 56 L 380 80 L 372 80" fill="none" stroke="#1d4ed8" stroke-width="2.2"/><circle cx="260" cy="68" r="4.5" fill="#b45309"/><circle cx="315" cy="68" r="4" fill="#047857"/><line x1="140" y1="36" x2="260" y2="36" stroke="#b45309" stroke-width="1.4" stroke-dasharray="4 3"/><line x1="260" y1="36" x2="380" y2="36" stroke="#b45309" stroke-width="1.4" stroke-dasharray="4 3"/><text x="195" y="29" font-family="Georgia, serif" font-size="14" font-style="italic" fill="#b45309">r</text><text x="315" y="29" font-family="Georgia, serif" font-size="14" font-style="italic" fill="#b45309">r</text><text x="122" y="102" font-family="Georgia, serif" font-size="14" fill="#1d4ed8">a − r</text><text x="255" y="102" font-family="Georgia, serif" font-size="15" font-weight="700" fill="#b45309">a</text><text x="311" y="56" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#047857">x</text><text x="364" y="102" font-family="Georgia, serif" font-size="14" fill="#1d4ed8">a + r</text></svg>'
            },
            {
              type: 'example',
              title: 'Inéquations avec valeur absolue et intervalles',
              statement: '1. Résoudre dans $\\mathbb{R}$ les inéquations $|x - 2| \\le 5$ et $|x + 3| < 2$.\n2. Déterminer $I \\cap J$ et $I \\cup J$ pour $I = [-4\\,;\\,3]$ et $J = ]1\\,;\\,6]$.\n3. Traduire $x \\in [1\\,;\\,9]$ à l’aide d’une valeur absolue.',
              solution: '1. On identifie le centre et le rayon :\n$$|x - 2| \\le 5 \\iff x \\in [2 - 5\\,;\\,2 + 5] = [-3\\,;\\,7]$$\nPour la seconde, on réécrit d’abord sous forme de différence $x + 3 = x - (-3)$ :\n$$|x + 3| < 2 \\iff |x - (-3)| < 2 \\iff x \\in ]-3 - 2\\,;\\,-3 + 2[ = ]-5\\,;\\,-1[$$\n\n2. Sur une droite graduée :\n- $I \\cap J = ]1\\,;\\,3]$ ($1 \\notin J$ donc $1$ est exclu ; $3$ appartient aux deux donc $3$ est inclus).\n- $I \\cup J = [-4\\,;\\,6]$ (les intervalles se recouvrent, leur réunion est un seul intervalle).\n\n3. Le centre de $[1\\,;\\,9]$ est $a = \\dfrac{1 + 9}{2} = 5$ et le rayon est $r = \\dfrac{9 - 1}{2} = 4$, d’où :\n$$x \\in [1\\,;\\,9] \\iff |x - 5| \\le 4$$'
            },
            {
              type: 'property',
              title: 'Encadrement décimal d’un réel',
              content: 'Tout réel $x$ peut être encadré par deux décimaux à $10^{-n}$ près ($n \\in \\mathbb{N}$) : il existe un unique entier $k \\in \\mathbb{Z}$ tel que\n\n$$\\frac{k}{10^n} \\le x < \\frac{k + 1}{10^n}$$\n\n**Exemple :** $1{,}414 \\le \\sqrt{2} < 1{,}415$ est l’encadrement décimal de $\\sqrt{2}$ d’amplitude $10^{-3}$.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Arithmétique dans Z : divisibilité, parité et nombres premiers',
          blocks: [
            {
              type: 'definition',
              title: 'Multiple, diviseur et parité',
              content: 'Soient $a$ et $b$ deux entiers relatifs.\n\n- **$a$ est un multiple de $b$** (ou **$b$ divise $a$**, si $b \\neq 0$) s’il existe $k \\in \\mathbb{Z}$ tel que $a = k b$.\n- Un entier $n \\in \\mathbb{Z}$ est **pair** s’il existe $k \\in \\mathbb{Z}$ tel que $n = 2k$.\n- Un entier $n \\in \\mathbb{Z}$ est **impair** s’il existe $k \\in \\mathbb{Z}$ tel que $n = 2k + 1$.\n\n**En clair :** démontrer qu’un entier est pair ou impair, c’est réussir à l’écrire sous la forme $2 \\times (\\text{entier})$ ou $2 \\times (\\text{entier}) + 1$.'
            },
            {
              type: 'property',
              title: 'Somme de multiples et parité du carré',
              content: '- **Somme de multiples** : si $a$ et $b$ sont multiples d’un entier $d$, alors $a + b$ (et plus généralement $ua + vb$ pour tous $u, v \\in \\mathbb{Z}$) est aussi un multiple de $d$.\n- **Parité du carré** : pour tout entier $n \\in \\mathbb{Z}$, $n^2$ a la **même parité** que $n$ :\n  - $n$ pair $\\implies n^2$ pair ;\n  - $n$ impair $\\implies n^2$ impair ;\n  - par contraposée : $n^2$ pair $\\implies n$ pair.'
            },
            {
              type: 'proof',
              title: 'Le carré d’un entier impair est impair',
              exigible: true,
              content: 'Soit $n$ un entier impair. Il existe $k \\in \\mathbb{Z}$ tel que $n = 2k + 1$. Calculons $n^2$ :\n\n$$\\begin{aligned}\nn^2 &= (2k + 1)^2 \\\\\n&= 4k^2 + 4k + 1 \\\\\n&= 2(2k^2 + 2k) + 1\n\\end{aligned}$$\n\nEn posant $k\' = 2k^2 + 2k \\in \\mathbb{Z}$, on obtient $n^2 = 2k\' + 1$, donc $n^2$ est impair.\n\n**Conséquence par contraposée** : comme « $n$ impair $\\implies n^2$ impair », on en déduit que « $n^2$ pair $\\implies n$ pair ».'
            },
            {
              type: 'definition',
              title: 'Nombre premier et décomposition',
              content: 'Un entier naturel $p$ est **premier** s’il possède **exactement deux diviseurs positifs distincts** : $1$ et lui-même.\n\n- Ni $0$ (infinité de diviseurs) ni $1$ (un seul diviseur) ne sont premiers.\n- Premiers nombres premiers : $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, \\dots$ ($2$ est le seul pair).\n- **Théorème admis** : tout entier $n \\ge 2$ se décompose de manière unique (à l’ordre des facteurs près) en produit de facteurs premiers.\n\n**En clair :** les nombres premiers sont les « briques élémentaires » qui fabriquent tous les autres entiers par multiplication.'
            },
            {
              type: 'method',
              title: 'Tester la primalité d’un entier n ≥ 2',
              content: '**En clair :** inutile de tester tous les entiers jusqu’à $n$ ! Si $n = a \\times b$ avec $1 < a \\le b$, alors $a^2 \\le ab = n$, donc tout entier non premier a un diviseur premier inférieur ou égal à $\\sqrt{n}$.',
              steps: [
                'Calculer une valeur approchée de $\\sqrt{n}$.',
                'Tester la divisibilité de $n$ par tous les nombres premiers $p \\le \\sqrt{n}$ (dans l’ordre : $2, 3, 5, 7, \\dots$).',
                'Si un diviseur fonctionne, $n$ n’est pas premier ; si aucun ne divise $n$, alors $n$ est premier.'
              ]
            },
            {
              type: 'code',
              lang: 'python',
              title: 'Test de primalité et encadrement de √2 par balayage',
              code: 'def est_premier(n):\n    """Renvoie True si n >= 2 est premier, False sinon."""\n    if n < 2:\n        return False\n    d = 2\n    while d * d <= n:\n        if n % d == 0:\n            return False\n        d += 1\n    return True\n\ndef encadrer_racine2(n):\n    """Renvoie un encadrement décimal de sqrt(2) d\'amplitude 10**(-n)."""\n    pas = 10 ** (-n)\n    x = 1.0\n    while (x + pas) ** 2 <= 2:\n        x += pas\n    return round(x, n), round(x + pas, n)\n\nprint(est_premier(97))          # True\nprint(encadrer_racine2(3))      # (1.414, 1.415)',
              explanation: 'Tester `d * d <= n` évite les erreurs d’arrondi sur la racine carrée. L’algorithme de balayage construit pas à pas un encadrement décimal de $\\sqrt{2}$.'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Démonstration exigible : irrationalité de √2',
          blocks: [
            {
              type: 'theorem',
              title: 'Irrationalité de √2',
              badge: 'Exigible',
              content: 'Le nombre réel $\\sqrt{2}$ est irrationnel : $\\sqrt{2} \\notin \\mathbb{Q}$.'
            },
            {
              type: 'proof',
              title: 'Preuve par l’absurde de l’irrationalité de √2',
              exigible: true,
              content: 'Supposons par l’absurde que $\\sqrt{2}$ soit rationnel.\n\nAlors $\\sqrt{2}$ s’écrit sous forme de fraction **irréductible** :\n\n$$\\sqrt{2} = \\frac{p}{q} \\quad \\text{avec } p \\in \\mathbb{N}^*,\\; q \\in \\mathbb{N}^* \\text{ et } \\operatorname{PGCD}(p, q) = 1$$\n\nEn élevant au carré, on obtient :\n\n$$2 = \\frac{p^2}{q^2} \\iff p^2 = 2q^2$$\n\nDonc $p^2$ est pair. Comme $p$ et $p^2$ ont la même parité, **$p$ est pair**.\n\nIl existe donc $k \\in \\mathbb{N}$ tel que $p = 2k$. En remplaçant $p$ dans $p^2 = 2q^2$, il vient :\n\n$$(2k)^2 = 2q^2 \\iff 4k^2 = 2q^2 \\iff q^2 = 2k^2$$\n\nDonc $q^2$ est pair, ce qui entraîne à son tour que **$q$ est pair**.\n\nAinsi $p$ et $q$ sont tous deux divisibles par $2$, ce qui contredit le fait que la fraction $\\dfrac{p}{q}$ est irréductible ($\\operatorname{PGCD}(p, q) = 1$).\n\nL’hypothèse initiale est donc fausse : $\\sqrt{2} \\notin \\mathbb{Q}$.'
            },
            {
              type: 'agrege',
              title: 'Pour aller plus loin : irrationalité et densité',
              content: 'Découverte par les Pythagoriciens ($\\text{V}^{\\text{e}}$ siècle av. J.-C.), cette preuve montre que la diagonale d’un carré de côté $1$ ne s’exprime pas comme fraction de son côté.\n\n- **En Terminale / Maths Expertes** : le même raisonnement prouve que $\\sqrt{n} \\notin \\mathbb{Q}$ dès que l’entier $n$ n’est pas un carré parfait.\n- **Entre deux réels distincts**, aussi proches soient-ils, on trouve toujours une infinité de rationnels et une infinité d’irrationnels.'
            }
          ]
        }
      ],
      summary: [
        'Inclusions strictes : $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$, avec $\\dfrac{1}{3} \\in \\mathbb{Q} \\setminus \\mathbb{D}$ et $\\sqrt{2} \\in \\mathbb{R} \\setminus \\mathbb{Q}$.',
        'Valeur absolue : $|x - a| \\le r \\iff x \\in [a - r\\,;\\,a + r]$ (centre $a$, rayon $r > 0$).',
        'Arithmétique : $n$ et $n^2$ ont la même parité ; $n \\ge 2$ est premier s’il n’a aucun diviseur premier $\\le \\sqrt{n}$.',
        'Irrationalité de $\\sqrt{2}$ : raisonnement par l’absurde avec une fraction irréductible $\\dfrac{p}{q}$ et la parité du carré.'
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
      agregIntro: 'Ce chapitre rassemble les techniques de calcul dont vous aurez besoin toute l’année : puissances, racines carrées, identités remarquables et factorisation. L’objectif est de savoir choisir la forme la plus pratique d’une expression pour résoudre proprement des équations et des inéquations à l’aide de tableaux de signes.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Puissances entières et racines carrées',
          blocks: [
            {
              type: 'property',
              title: 'Règles de calcul sur les puissances',
              content: 'Pour tous réels non nuls $a, b$ et tous entiers relatifs $m, n \\in \\mathbb{Z}$ :\n\n$$a^0 = 1, \\qquad a^{-n} = \\frac{1}{a^n}, \\qquad a^m \\times a^n = a^{m+n}, \\qquad \\frac{a^m}{a^n} = a^{m-n}$$\n\n$$(a^m)^n = a^{mn}, \\qquad (ab)^n = a^n b^n, \\qquad \\left(\\frac{a}{b}\\right)^n = \\frac{a^n}{b^n}$$\n\n**En clair :** un exposant négatif correspond à un inverse ; multiplier deux puissances d’un même nombre additionne leurs exposants.'
            },
            {
              type: 'definition',
              title: 'Racine carrée d’un réel positif',
              content: 'Pour tout réel $a \\ge 0$, la **racine carrée** de $a$, notée $\\sqrt{a}$, est l’**unique réel positif** dont le carré vaut $a$ :\n\n$$\\sqrt{a} \\ge 0 \\qquad \\text{et} \\qquad (\\sqrt{a})^2 = a$$\n\nEn particulier, pour tout réel $x$ (positif ou négatif) :\n\n$$\\sqrt{x^2} = |x|$$\n\n**En clair :** $\\sqrt{a}$ est toujours positif ou nul, ce qui explique pourquoi $\\sqrt{(-3)^2} = 3 = |-3|$ et non $-3$.'
            },
            {
              type: 'theorem',
              title: 'Produit, quotient et sous-additivité des racines carrées',
              badge: 'Exigible',
              content: '- Pour tous réels $a \\ge 0$ et $b \\ge 0$ : $\\sqrt{ab} = \\sqrt{a}\\,\\sqrt{b}$.\n- Pour tous réels $a \\ge 0$ et $b > 0$ : $\\sqrt{\\dfrac{a}{b}} = \\dfrac{\\sqrt{a}}{\\sqrt{b}}$.\n- Pour tous réels **strictement positifs** $a > 0$ et $b > 0$ :\n\n$$\\sqrt{a + b} < \\sqrt{a} + \\sqrt{b}$$\n\n**En clair :** la racine carrée se distribue sur un produit ou un quotient, mais **jamais** sur une somme.'
            },
            {
              type: 'proof',
              title: 'Produit et inégalité stricte √(a + b) < √a + √b',
              exigible: true,
              content: '**1. Produit** : soient $a \\ge 0$ et $b \\ge 0$. Le réel $\\sqrt{a}\\sqrt{b}$ est positif, et son carré vaut :\n$$(\\sqrt{a}\\sqrt{b})^2 = (\\sqrt{a})^2 (\\sqrt{b})^2 = ab$$\nPar unicité du réel positif de carré $ab$, on a bien $\\sqrt{a}\\sqrt{b} = \\sqrt{ab}$.\n\n**2. Inégalité stricte** : soient $a > 0$ et $b > 0$. Les nombres $\\sqrt{a+b}$ et $\\sqrt{a} + \\sqrt{b}$ sont positifs, donc ils sont rangés dans le même ordre que leurs carrés. Calculons la différence des carrés :\n$$\\begin{aligned}\n(\\sqrt{a} + \\sqrt{b})^2 - (\\sqrt{a + b})^2 &= (a + 2\\sqrt{a}\\sqrt{b} + b) - (a + b) \\\\\n&= 2\\sqrt{ab} > 0\n\\end{aligned}$$\nAinsi $(\\sqrt{a+b})^2 < (\\sqrt{a} + \\sqrt{b})^2$, d’où $\\sqrt{a + b} < \\sqrt{a} + \\sqrt{b}$.'
            },
            {
              type: 'warning',
              title: 'Deux erreurs fréquentes sur les racines carrées',
              content: '- **Jamais** $\\sqrt{a + b} = \\sqrt{a} + \\sqrt{b}$ ! Contre-exemple : $\\sqrt{9 + 16} = \\sqrt{25} = 5$, alors que $\\sqrt{9} + \\sqrt{16} = 3 + 4 = 7$.\n- **Jamais** $\\sqrt{x^2} = x$ sans connaître le signe de $x$ : écrivez toujours $\\sqrt{x^2} = |x|$.'
            },
            {
              type: 'example',
              title: 'Simplification et suppression du radical au dénominateur',
              statement: '1. Écrire $A = \\sqrt{75} - 2\\sqrt{12} + \\sqrt{48}$ sous la forme $k\\sqrt{3}$ ($k \\in \\mathbb{Z}$).\n2. Écrire $B = \\dfrac{1}{\\sqrt{5} - \\sqrt{2}}$ sans racine au dénominateur.',
              solution: '1. On fait apparaître le plus grand carré parfait dans chaque racine :\n$$\\begin{aligned}\nA &= \\sqrt{25 \\times 3} - 2\\sqrt{4 \\times 3} + \\sqrt{16 \\times 3} \\\\\n&= 5\\sqrt{3} - 4\\sqrt{3} + 4\\sqrt{3} = 5\\sqrt{3}\n\\end{aligned}$$\n\n2. On multiplie en haut et en bas par l’**expression conjuguée** $\\sqrt{5} + \\sqrt{2}$ :\n$$B = \\frac{\\sqrt{5} + \\sqrt{2}}{(\\sqrt{5} - \\sqrt{2})(\\sqrt{5} + \\sqrt{2})} = \\frac{\\sqrt{5} + \\sqrt{2}}{5 - 2} = \\frac{\\sqrt{5} + \\sqrt{2}}{3}$$'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Identités remarquables, développement et factorisation',
          blocks: [
            {
              type: 'theorem',
              title: 'Les trois identités remarquables',
              badge: 'Fondamental',
              content: 'Pour tous réels $a$ et $b$ :\n\n$$\\begin{aligned}\n(a + b)^2 &= a^2 + 2ab + b^2 \\\\\n(a - b)^2 &= a^2 - 2ab + b^2 \\\\\n(a - b)(a + b) &= a^2 - b^2\n\\end{aligned}$$\n\n**En clair :** lues de gauche à droite, elles servent à **développer** (passer à une somme) ; lues de droite à gauche, elles servent à **factoriser** (passer à un produit).'
            },
            {
              type: 'method',
              title: 'Factoriser une expression littérale',
              content: '**En clair :** choisissez la forme factorisée pour résoudre $f(x) = 0$ ou étudier un signe, et la forme développée pour résoudre $f(x) = c$ (la constante $c$ s’élimine souvent).',
              steps: [
                'Chercher un **facteur commun** visible (nombre, $x$ ou parenthèse), ou caché par un signe moins : $(b - a) = -(a - b)$.',
                'Sans facteur commun, repérer une **identité remarquable**, surtout $A^2 - B^2 = (A - B)(A + B)$ (y compris avec une racine : $x^2 - 5 = (x - \\sqrt{5})(x + \\sqrt{5})$).',
                'Si nécessaire, factoriser d’abord une partie de l’expression pour faire apparaître un facteur commun.',
                'Vérifier vite le résultat avec une valeur simple comme $x = 0$ ou $x = 1$.'
              ]
            },
            {
              type: 'example',
              title: 'Factorisations avec identités remarquables',
              statement: 'Factoriser dans $\\mathbb{R}$ :\n1. $A(x) = (2x - 1)^2 - (x + 3)^2$\n2. $B(x) = 9x^2 - 12x + 4 + (3x - 2)(x + 5)$',
              solution: '1. On reconnaît $U^2 - V^2$ avec $U = 2x - 1$ et $V = x + 3$ :\n$$\\begin{aligned}\nA(x) &= [(2x - 1) - (x + 3)]\\,[(2x - 1) + (x + 3)] \\\\\n&= (2x - 1 - x - 3)(2x - 1 + x + 3) \\\\\n&= (x - 4)(3x + 2)\n\\end{aligned}$$\n*Contrôle en $x = 0$* : $(-1)^2 - 3^2 = -8$ et $(-4) \\times 2 = -8$.\n\n2. On reconnaît $9x^2 - 12x + 4 = (3x - 2)^2$, ce qui révèle le facteur commun $(3x - 2)$ :\n$$\\begin{aligned}\nB(x) &= (3x - 2)^2 + (3x - 2)(x + 5) \\\\\n&= (3x - 2)[(3x - 2) + (x + 5)] \\\\\n&= (3x - 2)(4x + 3)\n\\end{aligned}$$'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Résolution d’équations : produit nul, quotient nul et x² = a',
          blocks: [
            {
              type: 'property',
              title: 'Équation produit nul et équation quotient nul',
              content: 'Pour toutes expressions algébriques $A(x)$ et $B(x)$ :\n\n- **Produit nul** : un produit est nul si et seulement si au moins un de ses facteurs est nul :\n$$A(x) \\times B(x) = 0 \\iff A(x) = 0 \\quad \\text{ou} \\quad B(x) = 0$$\n- **Quotient nul** : un quotient est nul si et seulement si son numérateur est nul **et** son dénominateur est non nul :\n$$\\frac{A(x)}{B(x)} = 0 \\iff \\bigl(A(x) = 0 \\quad \\text{et} \\quad B(x) \\neq 0\\bigr)$$\n\n**En clair :** pour un quotient, on écarte d’abord les valeurs qui annulent le dénominateur (valeurs interdites), puis on résout numérateur $= 0$.'
            },
            {
              type: 'theorem',
              title: 'Résolution de l’équation x² = a',
              badge: 'Fondamental',
              content: 'Soit $a \\in \\mathbb{R}$. Le nombre de solutions réelles de $x^2 = a$ dépend du signe de $a$ :\n\n- Si $a < 0$ : **aucune solution réelle**, $\\mathcal{S} = \\emptyset$.\n- Si $a = 0$ : **une unique solution**, $\\mathcal{S} = \\{0\\}$.\n- Si $a > 0$ : **deux solutions opposées**, $\\mathcal{S} = \\{-\\sqrt{a}\\,;\\,\\sqrt{a}\\}$.'
            },
            {
              type: 'proof',
              title: 'Résolution de x² = a par factorisation',
              exigible: false,
              content: '- Si $a < 0$, comme $x^2 \\ge 0$ pour tout $x \\in \\mathbb{R}$, l’équation n’a aucune solution.\n- Si $a = 0$, $x^2 = 0 \\iff x \\times x = 0 \\iff x = 0$.\n- Si $a > 0$, on écrit $a = (\\sqrt{a})^2$ et on factorise :\n$$x^2 = a \\iff x^2 - (\\sqrt{a})^2 = 0 \\iff (x - \\sqrt{a})(x + \\sqrt{a}) = 0 \\iff x = \\sqrt{a} \\text{ ou } x = -\\sqrt{a}$$'
            },
            {
              type: 'warning',
              title: 'Ne jamais diviser par une expression contenant x',
              content: 'Pour résoudre $x^2 = 3x$, **ne divisez pas par $x$** : vous perdriez la solution $x = 0$ !\n\nPassez tout du même côté et factorisez :\n\n$$x^2 = 3x \\iff x^2 - 3x = 0 \\iff x(x - 3) = 0 \\iff x = 0 \\text{ ou } x = 3$$\n\nDe même, face à un dénominateur, relevez toujours les **valeurs interdites** avant de calculer.'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Inéquations et tableaux de signes',
          blocks: [
            {
              type: 'property',
              title: 'Opérations sur les inégalités et signe de ax + b',
              content: '- Ajouter ou soustraire un même réel aux deux membres **conserve** le sens d’une inégalité.\n- Multiplier ou diviser par un réel $k > 0$ **conserve** le sens ; par un réel $k < 0$, **inverse** le sens.\n- Pour $a \\neq 0$, $ax + b$ s’annule en $x_0 = -\\dfrac{b}{a}$. Il est du **signe de $a$** pour $x > x_0$ (à droite du $0$) et du **signe contraire de $a$** pour $x < x_0$ (à gauche du $0$).\n\n**En clair :** retenez « signe de $a$ à droite du zéro » pour remplir sans hésiter une ligne de tableau de signes.'
            },
            {
              type: 'method',
              title: 'Résoudre une inéquation produit ou quotient',
              content: '**En clair :** un tableau de signes ne s’utilise que face à $0$ (jamais pour $A(x)B(x) \\ge 2$ !).',
              steps: [
                'Repérer les éventuelles **valeurs interdites** (ce qui annule un dénominateur).',
                'Tout passer d’un côté pour se ramener à **0**, puis factoriser (ou mettre au même dénominateur) afin d’obtenir un produit ou un quotient de facteurs du 1er degré.',
                'Calculer la racine de chaque facteur et ranger toutes ces valeurs par **ordre croissant** sur la ligne des $x$.',
                'Compléter les signes, appliquer la règle des signes par colonne avec une **double barre** sous chaque valeur interdite, puis lire $\\mathcal{S}$ sous forme d’intervalle(s).'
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
              content: 'On lit directement que $(2x - 4)(-x + 3) \\ge 0$ a pour solution $\\mathcal{S} = [2\\,;\\,3]$ (crochets fermés car l’inégalité est large et aucune valeur n’est interdite).'
            },
            {
              type: 'example',
              title: 'Inéquation quotient avec valeur interdite',
              statement: 'Résoudre dans $\\mathbb{R}$ : $\\dfrac{3x - 6}{x + 1} < 0$.',
              solution: '- **Valeur interdite** : $x + 1 = 0 \\iff x = -1$, donc $D = \\mathbb{R} \\setminus \\{-1\\}$.\n- **Racine du numérateur** : $3x - 6 = 0 \\iff x = 2$.\n- Pour $3x - 6$ ($a = 3 > 0$) : négatif avant $2$, positif après $2$.\n- Pour $x + 1$ ($a = 1 > 0$) : négatif avant $-1$, positif après $-1$.\n\nD’après le tableau ci-dessous, l’inégalité étant **stricte** et $-1$ étant interdite, les deux bornes sont exclues :\n$$\\mathcal{S} = ]-1\\,;\\,2[$$'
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
              title: 'Inéquation avec x au dénominateur : le bon réflexe',
              content: 'Pour résoudre $\\dfrac{3x - 6}{x + 1} < 2$, **ne multipliez surtout pas par $x + 1$** : comme on ne connaît pas son signe, on ne sait pas si l’inégalité change de sens ! Passez tout du même côté et réduisez au même dénominateur :\n\n$$\\frac{3x - 6}{x + 1} - 2 < 0 \\iff \\frac{(3x - 6) - 2(x + 1)}{x + 1} < 0 \\iff \\frac{x - 8}{x + 1} < 0$$\n\nCe réflexe (ramener à $0$, puis mettre sous forme d’un quotient ou produit) vous servira sans cesse en Première et en Terminale.'
            }
          ]
        }
      ],
      summary: [
        'Racines carrées : $\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$ ($a,b \\ge 0$), $\\sqrt{x^2} = |x|$ et $\\sqrt{a+b} < \\sqrt{a} + \\sqrt{b}$ ($a,b > 0$).',
        'Équation $x^2 = a$ : aucune solution si $a < 0$, $\\{0\\}$ si $a = 0$, $\\{-\\sqrt{a}\\,;\\,\\sqrt{a}\\}$ si $a > 0$.',
        'Quotient nul : $\\dfrac{A(x)}{B(x)} = 0 \\iff A(x) = 0 \\text{ et } B(x) \\neq 0$ (toujours écarter les valeurs interdites).',
        'Inéquation : se ramener à $0$, factoriser (ou réduire au même dénominateur), dresser le tableau de signes avec double barre sous chaque valeur interdite.'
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
      agregIntro: 'Une fonction décrit comment une grandeur dépend d’une autre, comme une distance selon le temps ou un coût selon une quantité. Ce chapitre fixe le vocabulaire précis (ensemble de définition, image, antécédent, parité, variations et extremums) et apprend à passer aisément du calcul au graphique.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Ensemble de définition et courbe représentative',
          blocks: [
            {
              type: 'definition',
              title: 'Fonction numérique et courbe représentative',
              content: 'Soit $D$ une partie de $\\mathbb{R}$ (un intervalle ou une réunion d’intervalles). Définir une **fonction** $f$ sur $D$, c’est associer à chaque réel $x \\in D$ un **unique** réel noté $f(x)$.\n\n- $D$ (noté $D_f$) est l’**ensemble de définition** de $f$.\n- $f(x)$ est l’**image** de $x$ par $f$ (un nombre $x \\in D_f$ n’a qu’une **seule** image).\n- Si $y = f(x)$, on dit que $x$ est un **antécédent** de $y$ par $f$ (un nombre $y$ peut avoir $0$, $1$, plusieurs ou une infinité d’antécédents).\n- Dans un repère $(O\\,;\\,\\vec{i},\\vec{j})$, la **courbe représentative** $\\mathcal{C}_f$ rassemble tous les points $M(x\\,;\\,y)$ tels que $x \\in D_f$ et $y = f(x)$ :\n\n$$M(x\\,;\\,y) \\in \\mathcal{C}_f \\iff \\bigl(x \\in D_f \\quad \\text{et} \\quad y = f(x)\\bigr)$$\n\n**En clair :** distinguez bien $f$ (le procédé) de $f(x)$ (le nombre obtenu à la sortie) ; un point est sur la courbe dès que son ordonnée vaut l’image de son abscisse.'
            },
            {
              type: 'method',
              title: 'Déterminer un ensemble de définition',
              content: '**En clair :** on cherche tous les réels $x$ pour lesquels le calcul de $f(x)$ a un sens (pas de division par $0$, pas de racine carrée d’un nombre négatif).',
              steps: [
                'Pour chaque **dénominateur**, imposer qu’il soit **non nul** : $B(x) \\neq 0$.',
                'Pour chaque **racine carrée**, imposer que son intérieur soit **positif ou nul** : $A(x) \\ge 0$.',
                'Si une racine carrée est au dénominateur ($\\frac{1}{\\sqrt{A(x)}}$), combiner les deux : $A(x) > 0$.',
                'Écrire $D_f$ sous forme d’intervalle ou de réunion d’intervalles.'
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
              title: 'Dictionnaire algébrique / géométrique',
              content: 'Soient $f$ et $g$ deux fonctions définies sur $D$, de courbes $\\mathcal{C}_f$ et $\\mathcal{C}_g$, et $k \\in \\mathbb{R}$ :\n\n- **$f(x) = k$** : **abscisses** des points d’intersection de $\\mathcal{C}_f$ avec la droite horizontale $y = k$.\n- **$f(x) \\le k$** (resp. $f(x) > k$) : **abscisses** des points de $\\mathcal{C}_f$ situés **en dessous ou sur** (resp. **strictement au-dessus de**) la droite $y = k$.\n- **$f(x) = g(x)$** : **abscisses** des points d’intersection de $\\mathcal{C}_f$ et $\\mathcal{C}_g$.\n- **$f(x) < g(x)$** : **abscisses** des points où $\\mathcal{C}_f$ est **strictement en dessous** de $\\mathcal{C}_g$.\n\n**En clair :** la réponse d’une résolution graphique se lit toujours sur l’**axe horizontal** (les abscisses $x$).'
            },
            {
              type: 'warning',
              title: 'Lecture graphique ≠ démonstration',
              content: 'Un graphique ne donne que des **valeurs approchées** : il ne remplace jamais une preuve par le calcul.\n\nSur une copie, précisez toujours *« Par lecture graphique, les solutions sont les abscisses des points… »* et ne confondez pas abscisses et ordonnées.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Parité d’une fonction',
          blocks: [
            {
              type: 'definition',
              title: 'Fonction paire, fonction impaire',
              content: 'Soit $f$ une fonction définie sur un ensemble $D_f$.\n\nOn dit que $D_f$ est **centré en $0$** (symétrique par rapport à $0$) lorsque :\n$$\\forall x \\in D_f, \\quad -x \\in D_f$$\n\nSi $D_f$ est centré en $0$ :\n- $f$ est **paire** si $\\forall x \\in D_f,\\; f(-x) = f(x)$.\n- $f$ est **impaire** si $\\forall x \\in D_f,\\; f(-x) = -f(x)$.\n\n**En clair :** une fonction paire donne la même image à $x$ et à $-x$ ; une fonction impaire donne deux images opposées.'
            },
            {
              type: 'property',
              title: 'Interprétation graphique de la parité',
              content: 'Dans un repère **orthogonal** :\n\n- $f$ est **paire** $\\iff$ sa courbe $\\mathcal{C}_f$ est symétrique par rapport à l’**axe des ordonnées** $(Oy)$.\n- $f$ est **impaire** $\\iff$ sa courbe $\\mathcal{C}_f$ est symétrique par rapport à l’**origine $O$** (et si $0 \\in D_f$, alors forcément $f(0) = 0$).'
            },
            {
              type: 'example',
              title: 'Étudier la parité de trois fonctions',
              statement: 'Étudier la parité sur $\\mathbb{R}$ de :\n1. $f(x) = \\dfrac{x}{x^2 + 1}$ ; 2. $g(x) = x^2 - 2|x|$ ; 3. $h(x) = x^2 + x$.',
              solution: 'Les trois fonctions sont définies sur $\\mathbb{R}$ (pour $f$, $x^2 + 1 \\ge 1 > 0$), qui est bien **centré en $0$**.\n\n1. Pour tout $x \\in \\mathbb{R}$ :\n$$f(-x) = \\frac{-x}{(-x)^2 + 1} = \\frac{-x}{x^2 + 1} = -f(x)$$\nDonc $f$ est **impaire**.\n\n2. Pour tout $x \\in \\mathbb{R}$, $(-x)^2 = x^2$ et $|-x| = |x|$, donc :\n$$g(-x) = (-x)^2 - 2|-x| = x^2 - 2|x| = g(x)$$\nDonc $g$ est **paire**.\n\n3. On teste une valeur : $h(1) = 2$ et $h(-1) = 0$. Comme $h(-1) \\neq h(1)$ et $h(-1) \\neq -h(1)$, un seul contre-exemple suffit pour conclure que $h$ n’est **ni paire ni impaire**.'
            },
            {
              type: 'warning',
              title: 'Vérifier d’abord la symétrie du domaine',
              content: 'Ne concluez jamais « $f(-x) = f(x)$ donc $f$ est paire » sans vérifier **d’abord** que $D_f$ est centré en $0$ !\n\nPar exemple, $f : x \\mapsto x^2$ définie sur $[-1\\,;\\,3]$ n’est **pas** paire, car $2 \\in [-1\\,;\\,3]$ mais $-2 \\notin [-1\\,;\\,3]$.'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Variations et extremums sur un intervalle',
          blocks: [
            {
              type: 'definition',
              title: 'Fonctions croissantes, décroissantes et monotones',
              content: '**En clair :** sur un intervalle $I$, une fonction croissante « monte » (elle conserve l’ordre) et une fonction décroissante « descend » (elle inverse l’ordre).\n\nSoit $f$ une fonction définie sur un **intervalle** $I$ :\n\n- $f$ est **croissante** (resp. **strictement croissante**) sur $I$ si, pour tous $a, b \\in I$ :\n$$a < b \\implies f(a) \\le f(b) \\qquad \\bigl(\\text{resp. } a < b \\implies f(a) < f(b)\\bigr)$$\n- $f$ est **décroissante** (resp. **strictement décroissante**) sur $I$ si, pour tous $a, b \\in I$ :\n$$a < b \\implies f(a) \\ge f(b) \\qquad \\bigl(\\text{resp. } a < b \\implies f(a) > f(b)\\bigr)$$\n- $f$ est **constante** sur $I$ si pour tous $a, b \\in I$, $f(a) = f(b)$.\n- $f$ est **monotone** sur $I$ si elle est croissante sur $I$ ou décroissante sur $I$.'
            },
            {
              type: 'definition',
              title: 'Maximum et minimum sur un intervalle',
              content: 'Soit $f$ définie sur un intervalle $I$ et $M, m \\in \\mathbb{R}$.\n\n- $M$ est le **maximum** de $f$ sur $I$ (atteint en $x_0 \\in I$) si :\n$$\\forall x \\in I,\\; f(x) \\le M \\qquad \\textbf{et} \\qquad \\exists x_0 \\in I,\\; f(x_0) = M$$\n- $m$ est le **minimum** de $f$ sur $I$ (atteint en $x_1 \\in I$) si :\n$$\\forall x \\in I,\\; f(x) \\ge m \\qquad \\textbf{et} \\qquad \\exists x_1 \\in I,\\; f(x_1) = m$$\n\n**En clair :** pour prouver qu’un nombre est un maximum (ou un minimum), il faut vérifier **deux** choses : aucune valeur ne le dépasse, **et** il est vraiment atteint en au moins un point de $I$.'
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
              title: 'Exploiter un tableau de variations',
              statement: 'On considère la fonction $f$ dont le tableau de variations sur $[-4\\,;\\,5]$ figure ci-dessus.\n1. Donner le maximum et le minimum de $f$ sur $[-4\\,;\\,5]$, puis sur $[-4\\,;\\,2]$.\n2. Comparer, quand c’est possible : $f(-3)$ et $f(-2)$ ; $f(0)$ et $f(1)$ ; $f(-2)$ et $f(3)$.',
              solution: '1. Sur $[-4\\,;\\,5]$, $f$ monte de $1$ à $4$, descend à $-3$, puis remonte à $2$ :\n- **Maximum** : $4$, atteint en $x = -1$.\n- **Minimum** : $-3$, atteint en $x = 2$.\nSur $[-4\\,;\\,2]$, le maximum reste $4$ (en $-1$) et le minimum reste $-3$ (en $2$).\n\n2. Comparaisons :\n- $-3 < -2$ dans $[-4\\,;\\,-1]$ où $f$ est croissante $\\implies f(-3) \\le f(-2)$.\n- $0 < 1$ dans $[-1\\,;\\,2]$ où $f$ est décroissante $\\implies f(0) \\ge f(1)$.\n- On sait seulement que $f(-2) \\in [1\\,;\\,4]$ et $f(3) \\in [-3\\,;\\,2]$ : ces intervalles se recouvrent, donc **on ne peut pas comparer** $f(-2)$ et $f(3)$.'
            },
            {
              type: 'agrege',
              title: 'Deux précisions clés : réunion d’intervalles et majorant',
              content: '- **Variations sur une réunion d’intervalles** : on parle toujours de monotonie sur un **intervalle**. Par exemple, $x \\mapsto \\frac{1}{x}$ est décroissante sur $]-\\infty\\,;\\,0[$ et sur $]0\\,;\\,+\\infty[$, mais **pas** sur $\\mathbb{R}^*$ : $-1 < 1$ et pourtant $\\frac{1}{-1} < \\frac{1}{1}$.\n- **Majorant vs Maximum** : montrer que $f(x) \\le 10$ pour tout $x \\in I$ prouve que $10$ est un *majorant* ; pour que $10$ soit le *maximum*, il faut aussi trouver $x_0 \\in I$ tel que $f(x_0) = 10$.'
            }
          ]
        }
      ],
      summary: [
        'Distinguer $f$ (la fonction) de $f(x)$ (l’image de $x$) ; $D_f$ exclut les dénominateurs nuls et les radicandes négatifs.',
        'Parité : vérifier **d’abord** que $D_f$ est centré en $0$, puis calculer $f(-x)$ (paire $\\leftrightarrow$ symétrie / $(Oy)$ ; impaire $\\leftrightarrow$ symétrie / $O$).',
        'Sur un intervalle $I$, une fonction croissante conserve l’ordre et une fonction décroissante l’inverse.',
        'Un extremum $M$ sur $I$ demande deux points : une inégalité valable pour tout $x \\in I$ **et** un $x_0 \\in I$ tel que $f(x_0) = M$.'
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
      agregIntro: 'Les fonctions affine, carré, cube, inverse et racine carrée forment les cinq modèles de base de l’analyse au lycée. Connaître leurs courbes, leurs variations et leur classement permet de résoudre des inéquations, d’encadrer des expressions et de préparer l’étude de fonctions plus complexes en Première.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Fonctions affines et taux d’accroissement',
          blocks: [
            {
              type: 'definition',
              title: 'Fonction affine',
              content: 'Une fonction $f$ définie sur $\\mathbb{R}$ est **affine** s’il existe deux réels $a$ et $b$ tels que :\n\n$$\\forall x \\in \\mathbb{R}, \\quad f(x) = ax + b$$\n\n- $a$ est le **coefficient directeur** (pente) et $b = f(0)$ est l’**ordonnée à l’origine**.\n- Si $b = 0$, $f$ est **linéaire** ; si $a = 0$, $f$ est **constante**.\n- Sa courbe est une droite non verticale.\n\n**En clair :** $b$ indique où la droite coupe l’axe vertical, et $a$ indique de combien $f(x)$ varie quand $x$ augmente de $1$.'
            },
            {
              type: 'property',
              title: 'Taux d’accroissement, variations et signe',
              content: '- **Taux d’accroissement constant** : $f$ est affine de coefficient directeur $a$ si et seulement si, pour tous réels $x_1 \\neq x_2$ :\n$$\\frac{f(x_2) - f(x_1)}{x_2 - x_1} = a$$\n- **Variations** : strictement croissante si $a > 0$, strictement décroissante si $a < 0$, constante si $a = 0$.\n- **Signe** (pour $a \\neq 0$) : $f(x)$ s’annule en $x_0 = -\\dfrac{b}{a}$, est du signe de $-a$ avant $x_0$ et du signe de $a$ après $x_0$.\n\n**En clair :** une fonction est affine si et seulement si sa pente reste la même entre deux points quelconques.'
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
              title: 'Déterminer une fonction affine à partir de deux valeurs',
              statement: 'Déterminer la fonction affine $f$ telle que $f(1) = 5$ et $f(4) = -1$, puis résoudre $f(x) \\ge 0$.',
              solution: 'On calcule d’abord la pente $a$ :\n$$a = \\frac{f(4) - f(1)}{4 - 1} = \\frac{-1 - 5}{3} = -2$$\nDonc $f(x) = -2x + b$. Avec $f(1) = 5$, on obtient $-2(1) + b = 5$, soit $b = 7$, d’où $f(x) = -2x + 7$.\n\nComme $a = -2 < 0$, $f$ est décroissante et s’annule en $x_0 = \\dfrac{7}{2}$, donc :\n$$f(x) \\ge 0 \\iff x \\in \\left]-\\infty\\,;\\,\\frac{7}{2}\\right]$$'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Fonction carré et fonction cube',
          blocks: [
            {
              type: 'theorem',
              title: 'Étude de la fonction carré (x ↦ x²)',
              badge: 'Exigible',
              content: 'La fonction carré $f : x \\mapsto x^2$ est définie sur $\\mathbb{R}$ :\n\n- Elle est **paire** : sa courbe est une **parabole** de sommet $O(0\\,;\\,0)$, symétrique par rapport à $(Oy)$.\n- Elle est **strictement décroissante** sur $]-\\infty\\,;\\,0]$ et **strictement croissante** sur $[0\\,;\\,+\\infty[$.\n- Son minimum global vaut $0$, atteint en $0$.\n\n**En clair :** deux nombres opposés ont le même carré ; élever au carré inverse l’ordre chez les négatifs et le conserve chez les positifs.'
            },
            {
              type: 'proof',
              title: 'Sens de variation de la fonction carré',
              exigible: true,
              content: 'Soient $a$ et $b$ deux réels tels que $a < b$. Calculons $f(b) - f(a)$ :\n\n$$f(b) - f(a) = b^2 - a^2 = (b - a)(b + a)$$\n\nComme $a < b$, on a $b - a > 0$.\n- **Sur $[0\\,;\\,+\\infty[$** : $0 \\le a < b \\implies a + b > 0$, donc $(b - a)(a + b) > 0$, soit $a^2 < b^2$ (strictement croissante).\n- **Sur $]-\\infty\\,;\\,0]$** : $a < b \\le 0 \\implies a + b < 0$, donc $(b - a)(a + b) < 0$, soit $a^2 > b^2$ (strictement décroissante).'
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
              title: 'Étude de la fonction cube (x ↦ x³)',
              badge: 'Exigible',
              content: 'La fonction cube $g : x \\mapsto x^3$ est définie sur $\\mathbb{R}$ :\n\n- Elle est **impaire** : sa courbe est symétrique par rapport à l’origine $O$.\n- Elle est **strictement croissante** sur $\\mathbb{R}$ tout entier.\n- Pour tout réel $k$, l’équation $x^3 = k$ possède une unique solution réelle (notée $\\sqrt[3]{k}$).\n\n**En clair :** élever au cube conserve toujours le signe et l’ordre des nombres.'
            },
            {
              type: 'proof',
              title: 'Sens de variation de la fonction cube',
              exigible: true,
              content: 'Soient $a$ et $b$ deux réels tels que $a < b$. On vérifie en développant que :\n\n$$b^3 - a^3 = (b - a)(a^2 + ab + b^2)$$\n\nRéécrivons le second facteur comme somme de deux carrés :\n\n$$a^2 + ab + b^2 = \\left(a + \\frac{b}{2}\\right)^2 + \\frac{3}{4}b^2$$\n\nComme $a < b$, on ne peut pas avoir $a = b = 0$, donc cette somme de carrés est strictement positive.\nPuisque $b - a > 0$, le produit $(b - a)(a^2 + ab + b^2)$ est strictement positif, soit $a^3 < b^3$. La fonction cube est donc strictement croissante sur $\\mathbb{R}$.'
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
              title: 'Encadrer x² quand x change de signe',
              content: 'Si $-3 \\le x \\le 2$, **n’écrivez surtout pas** $(-3)^2 \\le x^2 \\le 2^2$ (ce qui donnerait $9 \\le x^2 \\le 4$, absurde !).\n\nCoupez toujours en $0$ :\n- Sur $[-3\\,;\\,0]$, décroissance : $0 \\le x^2 \\le 9$.\n- Sur $[0\\,;\\,2]$, croissance : $0 \\le x^2 \\le 4$.\nOn réunit les deux cas : **$0 \\le x^2 \\le 9$**.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Fonction inverse et fonction racine carrée',
          blocks: [
            {
              type: 'theorem',
              title: 'Étude de la fonction inverse (x ↦ 1/x)',
              badge: 'Exigible',
              content: 'La fonction inverse $h : x \\mapsto \\dfrac{1}{x}$ est définie sur $\\mathbb{R}^* = ]-\\infty\\,;\\,0[ \\cup ]0\\,;\\,+\\infty[$ :\n\n- Elle est **impaire** : sa courbe est une **hyperbole** symétrique par rapport à $O$.\n- Elle est **strictement décroissante** sur $]-\\infty\\,;\\,0[$ et **strictement décroissante** sur $]0\\,;\\,+\\infty[$.\n\n**En clair :** passer à l’inverse retourne l’ordre de deux nombres **de même signe**, mais $0$ est valeur interdite.'
            },
            {
              type: 'proof',
              title: 'Sens de variation de la fonction inverse',
              exigible: true,
              content: 'Soient $a$ et $b$ deux réels **de même signe** (tous deux positifs ou tous deux négatifs) tels que $a < b$. Calculons :\n\n$$\\frac{1}{b} - \\frac{1}{a} = \\frac{a - b}{ab}$$\n\n- Comme $a < b$, le numérateur $a - b$ est strictement négatif.\n- Comme $a$ et $b$ sont non nuls et de même signe, le produit $ab$ est strictement positif.\n\nPar quotient, $\\dfrac{1}{b} - \\dfrac{1}{a} < 0$, soit $\\dfrac{1}{b} < \\dfrac{1}{a}$. La fonction inverse est donc strictement décroissante sur $]-\\infty\\,;\\,0[$ et sur $]0\\,;\\,+\\infty[$.'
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
              title: 'Étude de la fonction racine carrée (x ↦ √x)',
              badge: 'Exigible',
              content: 'La fonction racine carrée $r : x \\mapsto \\sqrt{x}$ est définie sur $[0\\,;\\,+\\infty[$ :\n\n- Elle n’est ni paire ni impaire.\n- Elle est **strictement croissante** sur $[0\\,;\\,+\\infty[$, de minimum $0$ atteint en $0$.\n\n**En clair :** la racine carrée conserve toujours l’ordre entre deux nombres positifs.'
            },
            {
              type: 'proof',
              title: 'Sens de variation de la fonction racine carrée',
              exigible: true,
              content: 'Soient $a, b \\in [0\\,;\\,+\\infty[$ tels que $a < b$. On a $b > 0$, donc $\\sqrt{b} > 0$ et $\\sqrt{a} + \\sqrt{b} > 0$. Multiplions et divisons par la quantité conjuguée $\\sqrt{b} + \\sqrt{a}$ :\n\n$$\\sqrt{b} - \\sqrt{a} = \\frac{(\\sqrt{b} - \\sqrt{a})(\\sqrt{b} + \\sqrt{a})}{\\sqrt{b} + \\sqrt{a}} = \\frac{b - a}{\\sqrt{b} + \\sqrt{a}}$$\n\nLe numérateur $b - a$ et le dénominateur $\\sqrt{b} + \\sqrt{a}$ sont strictement positifs, donc $\\sqrt{b} - \\sqrt{a} > 0$, soit $\\sqrt{a} < \\sqrt{b}$. La fonction racine carrée est strictement croissante sur $[0\\,;\\,+\\infty[$.'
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
              title: 'Comparaison de x³, x², x et √x sur [0 ; +∞[',
              badge: 'Exigible',
              content: 'Sur $[0\\,;\\,+\\infty[$, les quatre courbes $y = x^3$, $y = x^2$, $y = x$ et $y = \\sqrt{x}$ se croisent en $O(0\\,;\\,0)$ et $A(1\\,;\\,1)$, et leur classement **s’inverse** en $x = 1$ :\n\n- Sur $[0\\,;\\,1]$ : $\\quad 0 \\le x^3 \\le x^2 \\le x \\le \\sqrt{x} \\le 1$.\n- Sur $[1\\,;\\,+\\infty[$ : $\\quad 1 \\le \\sqrt{x} \\le x \\le x^2 \\le x^3$.\n\n**En clair :** entre $0$ et $1$, plus on élève un nombre à une grande puissance, plus il devient petit ; au-delà de $1$, c’est exactement l’inverse.'
            },
            {
              type: 'proof',
              title: 'Positions relatives par étude de différences',
              exigible: true,
              content: 'Pour tout $x \\ge 0$, étudions le signe de trois différences :\n\n1. $x^3 - x^2 = x^2(x - 1)$. Comme $x^2 \\ge 0$, le signe est celui de $x - 1$ : $x^3 \\le x^2$ sur $[0\\,;\\,1]$, et $x^2 \\le x^3$ sur $[1\\,;\\,+\\infty[$.\n2. $x^2 - x = x(x - 1)$. Comme $x \\ge 0$, le signe est encore celui de $x - 1$ : $x^2 \\le x$ sur $[0\\,;\\,1]$, et $x \\le x^2$ sur $[1\\,;\\,+\\infty[$.\n3. $x - \\sqrt{x} = \\sqrt{x}(\\sqrt{x} - 1)$. Comme la racine carrée est croissante et $\\sqrt{1} = 1$, $\\sqrt{x} - 1$ a le même signe que $x - 1$ : $x \\le \\sqrt{x}$ sur $[0\\,;\\,1]$, et $\\sqrt{x} \\le x$ sur $[1\\,;\\,+\\infty[$.\n\nEn enchaînant ces trois inégalités, on obtient l’ordre complet sur $[0\\,;\\,1]$ et sur $[1\\,;\\,+\\infty[$.'
            },
            {
              type: 'svg',
              title: 'Positions relatives des courbes y = √x, y = x, y = x² et y = x³ sur [0 ; 1,6]',
              caption: 'Inversion complète de l’ordre des quatre courbes au point A(1 ; 1) : avant 1, la racine domine ; après 1, le cube domine.',
              svg: '<svg viewBox="0 0 460 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Courbes comparées de racine de x, x, x carré et x cube"><defs><marker id="arr-2de4-1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/></marker></defs><g stroke="#e2e8f0" stroke-width="1"><line x1="160" y1="20" x2="160" y2="245"/><line x1="270" y1="20" x2="270" y2="245"/><line x1="380" y1="20" x2="380" y2="245"/><line x1="50" y1="145" x2="430" y2="145"/><line x1="50" y1="45" x2="430" y2="45"/></g><line x1="40" y1="245" x2="440" y2="245" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-2de4-1)"/><line x1="50" y1="255" x2="50" y2="16" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-2de4-1)"/><line x1="270" y1="245" x2="270" y2="145" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/><line x1="50" y1="145" x2="270" y2="145" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/><path d="M 50 245 L 380 95" fill="none" stroke="#475569" stroke-width="2" stroke-dasharray="6 4"/><path d="M 50 245 Q 75 180, 160 174 T 270 145 Q 325 133, 380 123" fill="none" stroke="#047857" stroke-width="2.4"/><path d="M 50 245 Q 160 245, 270 145 Q 315 100, 360 20" fill="none" stroke="#1d4ed8" stroke-width="2.4"/><path d="M 50 245 C 150 245, 225 225, 270 145 C 296 98, 312 58, 326 20" fill="none" stroke="#b45309" stroke-width="2.4"/><circle cx="50" cy="245" r="4" fill="#0f172a"/><circle cx="270" cy="145" r="4.5" fill="#0f172a"/><text x="36" y="260" font-family="Georgia, serif" font-size="13" fill="#334155">O</text><text x="266" y="263" font-family="Georgia, serif" font-size="13" fill="#334155">1</text><text x="35" y="149" font-family="Georgia, serif" font-size="13" fill="#334155">1</text><text x="278" y="156" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#0f172a">A(1;1)</text><text x="386" y="126" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#047857">y = √x</text><text x="386" y="96" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#475569">y = x</text><text x="366" y="34" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1d4ed8">y = x²</text><text x="275" y="32" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#b45309">y = x³</text></svg>'
            },
            {
              type: 'agrege',
              title: 'Symétrie et courbure : aperçu de la Terminale',
              content: '- Sur $[0\\,;\\,+\\infty[$, les courbes de $x \\mapsto x^2$ et $x \\mapsto \\sqrt{x}$ sont **symétriques par rapport à la droite $y = x$**, car ces deux fonctions sont **réciproques** l’une de l’autre (échanger $x$ et $y$ passe de l’une à l’autre).\n- Sur $[0\\,;\\,+\\infty[$, $x^2$ et $x^3$ accélèrent vers le haut (courbes **convexes**), tandis que $\\sqrt{x}$ ralentit (courbe **concave**).'
            }
          ]
        }
      ],
      summary: [
        'Affine $ax + b$ : pente constante égale à $a$, sens de variation donné par le signe de $a$.',
        'Carré : paire, décroissante sur $]-\\infty\\,;\\,0]$, croissante sur $[0\\,;\\,+\\infty[$ (minimum $0$). Cube : impaire, strictement croissante sur $\\mathbb{R}$.',
        'Inverse : impaire, définie sur $\\mathbb{R}^*$, strictement décroissante sur $]-\\infty\\,;\\,0[$ et sur $]0\\,;\\,+\\infty[$. Racine carrée : strictement croissante sur $[0\\,;\\,+\\infty[$.',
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
      agregIntro: 'Un vecteur représente un déplacement dans le plan, caractérisé par sa direction, son sens et sa longueur. En calculant sur les vecteurs — géométriquement ou avec leurs coordonnées — on dispose d’un outil très efficace pour démontrer qu’un ensemble de points est aligné ou que deux droites sont parallèles.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Approche géométrique : translation, égalité et somme vectorielle',
          blocks: [
            {
              type: 'definition',
              title: 'Vecteur associé à une translation',
              content: 'À la translation qui transforme $A$ en $B$ est associé le **vecteur** $\\overrightarrow{AB}$. Lorsque $A \\neq B$, il est défini par :\n\n- sa **direction** : celle de la droite $(AB)$ ;\n- son **sens** : de $A$ vers $B$ ;\n- sa **norme** (longueur) : la distance $AB$, notée $\\|\\overrightarrow{AB}\\|$.\n\nSi $A = B$, $\\overrightarrow{AA}$ est le **vecteur nul**, noté $\\vec{0}$ (norme $0$, sans direction ni sens).\n\n**En clair :** un vecteur décrit un déplacement sans fixer de point de départ : deux flèches parallèles, de même sens et de même longueur représentent le même vecteur.'
            },
            {
              type: 'property',
              title: 'Égalité vectorielle, parallélogramme et milieu',
              content: 'Pour tous points $A, B, C, D$ du plan :\n\n- $\\overrightarrow{AB} = \\overrightarrow{DC} \\iff ABCD$ est un parallélogramme (éventuellement aplati). *Attention à l’ordre des lettres* : $\\overrightarrow{AB} = \\overrightarrow{CD}$ correspond au parallélogramme $ABDC$.\n- $I$ est le milieu de $[AB] \\iff \\overrightarrow{AI} = \\overrightarrow{IB} \\iff \\overrightarrow{IA} + \\overrightarrow{IB} = \\vec{0}$.\n- Le vecteur opposé de $\\overrightarrow{AB}$ est $-\\overrightarrow{AB} = \\overrightarrow{BA}$.'
            },
            {
              type: 'theorem',
              title: 'Relation de Chasles et règle du parallélogramme',
              badge: 'Fondamental',
              content: 'Pour tous points $A, B, C$ du plan :\n\n$$\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC} \\qquad \\text{(Relation de Chasles)}$$\n\n- **Règle du parallélogramme** : $\\overrightarrow{AB} + \\overrightarrow{AC} = \\overrightarrow{AD} \\iff ABDC$ est un parallélogramme.\n- **Produit par un réel $k$** : pour $\\vec{u} \\neq \\vec{0}$, le vecteur $k\\vec{u}$ a la même direction que $\\vec{u}$, une norme égale à $|k|\\,\\|\\vec{u}\\|$, le même sens si $k > 0$ et le sens opposé si $k < 0$ (et $0\\vec{u} = \\vec{0}$).\n\n**En clair :** la relation de Chasles enchaîne deux déplacements bout à bout ($A \\to B$ puis $B \\to C$ revient à aller directement de $A$ à $C$).'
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
              title: 'Calculs en coordonnées dans un repère (O ; i, j)',
              content: 'Dans un repère quelconque $(O\\,;\\,\\vec{i},\\vec{j})$, pour $A(x_A\\,;\\,y_A)$, $B(x_B\\,;\\,y_B)$, $\\vec{u}\\begin{pmatrix} x \\\\ y \\end{pmatrix}$, $\\vec{v}\\begin{pmatrix} x\' \\\\ y\' \\end{pmatrix}$ et $k \\in \\mathbb{R}$ :\n\n- $\\overrightarrow{AB}\\begin{pmatrix} x_B - x_A \\\\ y_B - y_A \\end{pmatrix}$ (toujours **arrivée moins départ**).\n- $\\vec{u} + \\vec{v}\\begin{pmatrix} x + x\' \\\\ y + y\' \\end{pmatrix}$ et $k\\vec{u}\\begin{pmatrix} kx \\\\ ky \\end{pmatrix}$.\n- $\\vec{u} = \\vec{v} \\iff (x = x\' \\text{ et } y = y\')$.\n- Le milieu $I$ de $[AB]$ a pour coordonnées $I\\!\\left(\\dfrac{x_A + x_B}{2}\\,;\\,\\dfrac{y_A + y_B}{2}\\right)$.\n\n**En clair :** les coordonnées de $\\overrightarrow{AB}$ mesurent le décalage horizontal puis vertical pour aller de $A$ à $B$.'
            },
            {
              type: 'theorem',
              title: 'Norme et distance en repère orthonormé',
              badge: 'Fondamental',
              content: 'Si le repère $(O\\,;\\,\\vec{i},\\vec{j})$ est **orthonormé** (axes perpendiculaires et $\\|\\vec{i}\\| = \\|\\vec{j}\\| = 1$), alors :\n\n$$\\|\\vec{u}\\| = \\sqrt{x^2 + y^2} \\qquad \\text{et} \\qquad AB = \\|\\overrightarrow{AB}\\| = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2}$$'
            },
            {
              type: 'warning',
              title: 'Vérifier que le repère est orthonormé',
              content: 'Les formules de coordonnées, de milieu et de déterminant marchent dans **tout repère**, même oblique.\n\nEn revanche, $\\|\\vec{u}\\| = \\sqrt{x^2 + y^2}$ et la formule de distance $AB$ viennent de Pythagore : elles exigent un **repère orthonormé**. Précisez toujours : *« Le repère étant orthonormé, on a… »*.'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Colinéarité et déterminant de deux vecteurs',
          blocks: [
            {
              type: 'definition',
              title: 'Vecteurs colinéaires et déterminant',
              content: '- Deux vecteurs $\\vec{u}$ et $\\vec{v}$ sont **colinéaires** s’il existe un réel $k$ tel que $\\vec{v} = k\\vec{u}$ ou $\\vec{u} = k\\vec{v}$. *(Le vecteur nul $\\vec{0}$ est colinéaire à tout vecteur car $\\vec{0} = 0\\vec{u}$.)*\n- Dans une base $(\\vec{i},\\vec{j})$, le **déterminant** de $\\vec{u}\\begin{pmatrix} x \\\\ y \\end{pmatrix}$ et $\\vec{v}\\begin{pmatrix} x\' \\\\ y\' \\end{pmatrix}$ est le nombre :\n\n$$\\det(\\vec{u}, \\vec{v}) = \\begin{vmatrix} x & x\' \\\\ y & y\' \\end{vmatrix} = xy\' - yx\'$$\n\n**En clair :** deux vecteurs non nuls sont colinéaires quand ils ont la même direction ; le déterminant est simplement un « produit en croix » qui vaut $0$ lorsque leurs coordonnées sont proportionnelles.'
            },
            {
              type: 'theorem',
              title: 'Critère analytique de colinéarité',
              badge: 'Exigible',
              content: 'Deux vecteurs $\\vec{u}\\begin{pmatrix} x \\\\ y \\end{pmatrix}$ et $\\vec{v}\\begin{pmatrix} x\' \\\\ y\' \\end{pmatrix}$ sont colinéaires **si et seulement si** leur déterminant est nul :\n\n$$\\vec{u} \\text{ et } \\vec{v} \\text{ colinéaires} \\iff \\det(\\vec{u}, \\vec{v}) = xy\' - yx\' = 0$$'
            },
            {
              type: 'proof',
              title: 'Équivalence entre colinéarité et nullité du déterminant',
              exigible: true,
              content: '**Sens direct ($\\implies$)** : supposons $\\vec{u}$ et $\\vec{v}$ colinéaires. Quitte à échanger leurs rôles, il existe $k \\in \\mathbb{R}$ tel que $\\vec{v} = k\\vec{u}$, donc $x\' = kx$ et $y\' = ky$. Alors :\n$$\\det(\\vec{u}, \\vec{v}) = x(ky) - y(kx) = kxy - kxy = 0$$\n\n**Réciproque ($\\Longleftarrow$)** : supposons $xy\' - yx\' = 0$, soit $xy\' = yx\'$.\n- Si $\\vec{u} = \\vec{0}$, alors $\\vec{u} = 0\\vec{v}$, donc $\\vec{u}$ et $\\vec{v}$ sont colinéaires.\n- Si $\\vec{u} \\neq \\vec{0}$, au moins une de ses coordonnées est non nulle. Supposons $x \\neq 0$ (le cas $y \\neq 0$ est identique) et posons $k = \\dfrac{x\'}{x}$. On a $x\' = kx$, et $xy\' = yx\'$ donne $y\' = \\dfrac{yx\'}{x} = ky$. Ainsi $\\vec{v} = k\\vec{u}$, donc $\\vec{u}$ et $\\vec{v}$ sont colinéaires.'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Applications géométriques : alignement et parallélisme',
          blocks: [
            {
              type: 'property',
              title: 'Parallélisme de droites et alignement de points',
              content: '- Deux droites $(AB)$ et $(CD)$ ($A \\neq B$, $C \\neq D$) sont **parallèles** $\\iff$ $\\overrightarrow{AB}$ et $\\overrightarrow{CD}$ sont colinéaires.\n- Trois points $A, B, C$ sont **alignés** $\\iff$ $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ sont colinéaires.\n\n**En clair :** si $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ sont colinéaires, les droites $(AB)$ et $(AC)$ sont parallèles avec le point $A$ en commun, donc elles sont confondues.'
            },
            {
              type: 'example',
              title: 'Alignement, longueur et droite des milieux',
              statement: '1. *(Avec repère)* En repère orthonormé, on donne $A(-1\\,;\\,2)$, $B(3\\,;\\,5)$ et $C(7\\,;\\,8)$. Les points $A, B, C$ sont-ils alignés ? Calculer $AB$.\n2. *(Sans repère)* Dans un triangle $ABC$, $I$ est le milieu de $[AB]$ et $J$ le milieu de $[AC]$. Montrer que $(IJ) \\parallel (BC)$ et $IJ = \\dfrac{1}{2}BC$.',
              solution: '1. On calcule $\\overrightarrow{AB}\\begin{pmatrix} 4 \\\\ 3 \\end{pmatrix}$ et $\\overrightarrow{AC}\\begin{pmatrix} 8 \\\\ 6 \\end{pmatrix}$.\n$$\\det(\\overrightarrow{AB}, \\overrightarrow{AC}) = 4 \\times 6 - 3 \\times 8 = 0$$\nLes vecteurs sont colinéaires, donc $A, B, C$ sont **alignés** (on voit même $\\overrightarrow{AC} = 2\\overrightarrow{AB}$, donc $B$ est le milieu de $[AC]$).\nLe repère étant orthonormé : $AB = \\sqrt{4^2 + 3^2} = \\sqrt{25} = 5$.\n\n2. Comme $I$ et $J$ sont les milieux de $[AB]$ et $[AC]$, on a $\\overrightarrow{IA} = \\dfrac{1}{2}\\overrightarrow{BA}$ et $\\overrightarrow{AJ} = \\dfrac{1}{2}\\overrightarrow{AC}$. Par la relation de Chasles :\n$$\\overrightarrow{IJ} = \\overrightarrow{IA} + \\overrightarrow{AJ} = \\frac{1}{2}\\overrightarrow{BA} + \\frac{1}{2}\\overrightarrow{AC} = \\frac{1}{2}(\\overrightarrow{BA} + \\overrightarrow{AC}) = \\frac{1}{2}\\overrightarrow{BC}$$\nDonc $\\overrightarrow{IJ}$ et $\\overrightarrow{BC}$ sont colinéaires, ce qui donne $(IJ) \\parallel (BC)$ et $IJ = \\dfrac{1}{2}BC$.'
            },
            {
              type: 'agrege',
              title: 'Sens géométrique du déterminant',
              content: 'En repère orthonormé, $|\\det(\\vec{u}, \\vec{v})|$ est égal à l’**aire du parallélogramme** construit sur $\\vec{u}$ et $\\vec{v}$ (et $\\frac{1}{2}|\\det(\\overrightarrow{AB}, \\overrightarrow{AC})|$ donne l’aire du triangle $ABC$).\n\nUn déterminant nul signifie donc exactement que ce parallélogramme est aplati (aire nulle) : les deux vecteurs ont la même direction.'
            }
          ]
        }
      ],
      summary: [
        'Chasles : $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$ ; $ABCD$ parallélogramme $\\iff \\overrightarrow{AB} = \\overrightarrow{DC}$.',
        'Tout repère : $\\overrightarrow{AB}(x_B - x_A\\,;\\,y_B - y_A)$ et milieu $I\\!\\left(\\frac{x_A+x_B}{2}\\,;\\,\\frac{y_A+y_B}{2}\\right)$. Repère **orthonormé** uniquement : $AB = \\sqrt{(x_B-x_A)^2 + (y_B-y_A)^2}$.',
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
      agregIntro: 'L’équation réduite $y = mx + p$ ne permet pas de représenter les droites verticales. L’équation cartésienne $ax + by + c = 0$ décrit au contraire toutes les droites du plan dans un même cadre, et relie directement la résolution d’un système $2 \\times 2$ à la recherche du point d’intersection de deux droites.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Vecteur directeur et équation cartésienne d’une droite',
          blocks: [
            {
              type: 'definition',
              title: 'Vecteur directeur d’une droite',
              content: 'Un **vecteur directeur** d’une droite $d$ est tout vecteur **non nul** $\\vec{u}$ ayant la même direction que $d$ (par exemple $\\overrightarrow{AB}$ pour deux points distincts $A, B \\in d$, ou tout vecteur non nul qui lui est colinéaire).\n\nPour une droite $d$ passant par $A$ et dirigée par $\\vec{u}$ :\n\n$$M \\in d \\iff \\overrightarrow{AM} \\text{ et } \\vec{u} \\text{ sont colinéaires} \\iff \\det(\\overrightarrow{AM}, \\vec{u}) = 0$$\n\n**En clair :** un point $M$ est sur la droite $d$ dès que le vecteur $\\overrightarrow{AM}$ suit la direction imposée par $\\vec{u}$.'
            },
            {
              type: 'theorem',
              title: 'Équation cartésienne d’une droite',
              badge: 'Fondamental',
              content: 'Dans un repère quelconque $(O\\,;\\,\\vec{i},\\vec{j})$ :\n\n- Toute droite $d$ possède une **équation cartésienne** de la forme :\n$$ax + by + c = 0 \\qquad \\text{avec } (a, b) \\neq (0, 0)$$\n- Réciproquement, si $(a, b) \\neq (0, 0)$, l’ensemble des points $M(x\\,;\\,y)$ vérifiant $ax + by + c = 0$ est une droite de **vecteur directeur** :\n$$\\vec{u}\\begin{pmatrix} -b \\\\ a \\end{pmatrix}$$\n\n**En clair :** à partir de $ax + by + c = 0$, on lit aussitôt un vecteur directeur $(-b\\,;\\,a)$ en croisant les deux coefficients et en changeant le signe devant $b$.'
            },
            {
              type: 'proof',
              title: 'De la colinéarité à l’équation cartésienne',
              exigible: false,
              content: 'Soit $d$ la droite passant par $A(x_A\\,;\\,y_A)$ de vecteur directeur $\\vec{u}\\begin{pmatrix} \\alpha \\\\ \\beta \\end{pmatrix} \\neq \\vec{0}$. Pour tout $M(x\\,;\\,y)$ :\n\n$$\\begin{aligned}\nM \\in d &\\iff \\det(\\overrightarrow{AM}, \\vec{u}) = 0 \\\\\n&\\iff (x - x_A)\\beta - (y - y_A)\\alpha = 0 \\\\\n&\\iff \\beta x - \\alpha y + (\\alpha y_A - \\beta x_A) = 0\n\\end{aligned}$$\n\nEn posant $a = \\beta$, $b = -\\alpha$ et $c = \\alpha y_A - \\beta x_A$, on obtient $ax + by + c = 0$ avec $(a, b) \\neq (0, 0)$ et $\\vec{u}\\begin{pmatrix} -b \\\\ a \\end{pmatrix}$.'
            },
            {
              type: 'method',
              title: 'Trouver une équation cartésienne de droite',
              content: '**En clair :** une même droite a une infinité d’équations cartésiennes (toutes proportionnelles entre elles) ; il suffit d’en trouver une.',
              steps: [
                'Identifier un point $A(x_A\\,;\\,y_A)$ et un vecteur directeur $\\vec{u}(\\alpha\\,;\\,\\beta)$ (avec deux points $A$ et $B$, prendre $\\vec{u} = \\overrightarrow{AB}$).',
                '**Option 1 (rapide)** : poser $a = \\beta$ et $b = -\\alpha$ dans $ax + by + c = 0$, puis remplacer $(x, y)$ par $(x_A, y_A)$ pour trouver $c$.',
                '**Option 2 (déterminant)** : développer directement $\\det(\\overrightarrow{AM}, \\vec{u}) = 0$.',
                'Vérifier que les coordonnées du (ou des) point(s) de départ satisfont bien l’équation.'
              ]
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Équation réduite, pente et droites verticales',
          blocks: [
            {
              type: 'theorem',
              title: 'Équation réduite d’une droite',
              badge: 'Fondamental',
              content: 'Toute droite $d$ du plan possède une **unique** équation réduite :\n\n- Si $d$ est **parallèle à $(Oy)$** (cas $b = 0$) : équation $x = k$ ($k \\in \\mathbb{R}$), de vecteur directeur $\\vec{j}\\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix}$.\n- Si $d$ n’est **pas parallèle à $(Oy)$** (cas $b \\neq 0$) : équation\n$$y = mx + p$$\noù $m = -\\dfrac{a}{b}$ est la **pente** (coefficient directeur), $p = -\\dfrac{c}{b}$ est l’**ordonnée à l’origine**, et $\\vec{u}\\begin{pmatrix} 1 \\\\ m \\end{pmatrix}$ est un vecteur directeur.\n\n**En clair :** on isole $y$ dès que $b \\neq 0$ (sinon la droite est verticale et on isole $x$).'
            },
            {
              type: 'property',
              title: 'Calcul de la pente à partir de deux points',
              content: 'Si $A(x_A\\,;\\,y_A)$ et $B(x_B\\,;\\,y_B)$ appartiennent à $d$ avec $x_A \\neq x_B$, alors la pente de $(AB)$ vaut :\n\n$$m = \\frac{y_B - y_A}{x_B - x_A}$$'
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
              title: 'Critères de parallélisme et d’intersection',
              content: 'Soient $d : ax + by + c = 0$ (vecteur directeur $\\vec{u}(-b\\,;\\,a)$) et $d\' : a\'x + b\'y + c\' = 0$ (vecteur directeur $\\vec{v}(-b\'\\,;\\,a\')$). On calcule $\\det(\\vec{u}, \\vec{v}) = ab\' - a\'b$ :\n\n- Si $ab\' - a\'b \\neq 0$ : $d$ et $d\'$ sont **sécantes en un unique point**.\n- Si $ab\' - a\'b = 0$ : $d$ et $d\'$ sont **parallèles** :\n  - **confondues** si $(a, b, c)$ et $(a\', b\', c\')$ sont proportionnels ;\n  - **strictement parallèles** (aucun point commun) sinon.\n\n*Avec les équations réduites* $y = mx + p$ et $y = m\'x + p\'$ : parallèles $\\iff m = m\'$ (confondues si $p = p\'$, strictement parallèles si $p \\neq p\'$), et sécantes $\\iff m \\neq m\'$.\n\n**En clair :** deux droites sont parallèles si et seulement si leurs vecteurs directeurs sont colinéaires.'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Systèmes linéaires 2×2 et interprétation géométrique',
          blocks: [
            {
              type: 'theorem',
              title: 'Systèmes linéaires 2×2 et déterminant',
              badge: 'Fondamental',
              content: '**En clair :** résoudre un système de deux équations à deux inconnues, c’est chercher les points communs aux deux droites correspondantes.\n\nPour le système linéaire :\n\n$$(S) : \\begin{cases} ax + by = c \\\\ a\'x + b\'y = c\' \\end{cases}$$\n\nLe nombre $D = ab\' - a\'b$ est le **déterminant** du système :\n- Si $D \\neq 0$ : **un unique couple solution** $(x_0\\,;\\,y_0)$ (les deux droites se coupent au point $I(x_0\\,;\\,y_0)$).\n- Si $D = 0$ : les droites sont parallèles, donc **aucune solution** (strictement parallèles) ou une **infinité de solutions** (confondues).'
            },
            {
              type: 'example',
              title: 'Équation de droite et résolution d’un système 2×2',
              statement: '1. Donner une équation cartésienne puis l’équation réduite de la droite $d$ passant par $A(2\\,;\\,-1)$ et de vecteur directeur $\\vec{u}\\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$.\n2. Résoudre $(S) : \\begin{cases} 2x + 3y = 7 \\\\ 5x - 2y = 8 \\end{cases}$.',
              solution: '1. Comme $\\vec{u}(-b\\,;\\,a) = (3\\,;\\,4)$, on prend $a = 4$ et $b = -3$, donc $4x - 3y + c = 0$.\n$A(2\\,;\\,-1) \\in d \\iff 4(2) - 3(-1) + c = 0 \\iff c = -11$.\nÉquation cartésienne : $4x - 3y - 11 = 0$. En isolant $y$, on obtient l’équation réduite :\n$$y = \\frac{4}{3}x - \\frac{11}{3}$$\n\n2. Déterminant : $D = 2(-2) - 3(5) = -19 \\neq 0$, donc $(S)$ a une unique solution.\nPour éliminer $y$ sans fractions, on calcule $2 L_1 + 3 L_2$ :\n$$\\begin{cases} 4x + 6y = 14 \\\\ 15x - 6y = 24 \\end{cases} \\implies 19x = 38 \\implies x = 2$$\nOn remplace dans $L_1$ : $2(2) + 3y = 7 \\iff y = 1$. *Vérification dans $L_2$* : $5(2) - 2(1) = 8$.\nDonc $\\mathcal{S} = \\{(2\\,;\\,1)\\}$.'
            },
            {
              type: 'code',
              lang: 'python',
              title: 'Résolution complète d’un système 2×2 en Python',
              code: 'def resoudre_systeme(a, b, c, ap, bp, cp):\n    """Résout ax + by = c et ap*x + bp*y = cp."""\n    det = a * bp - ap * b\n    if det != 0:\n        x = (c * bp - cp * b) / det\n        y = (a * cp - ap * c) / det\n        return ("unique", x, y)\n    # Droites parallèles : tester si confondues ou disjointes\n    if a * cp - ap * c == 0 and b * cp - bp * c == 0:\n        return ("infinite",)\n    return ("aucune",)\n\nprint(resoudre_systeme(2, 3, 7, 5, -2, 8))  # (\'unique\', 2.0, 1.0)',
              explanation: 'Lorsque `det != 0`, le programme calcule directement la solution par les **formules de Cramer** ; si `det == 0`, il distingue les droites confondues des droites strictement parallèles.'
            },
            {
              type: 'agrege',
              title: 'Combinaison linéaire et aperçu des matrices',
              content: 'Dès que les coefficients ne valent pas $\\pm 1$, préférez la **combinaison linéaire** à la substitution : elle évite les fractions en cours de route et prépare le **pivot de Gauss** et l’inversion de matrices $2 \\times 2$ en Terminale Maths Expertes :\n$$\\begin{pmatrix} a & b \\\\ a\' & b\' \\end{pmatrix}^{-1} = \\frac{1}{ab\' - a\'b} \\begin{pmatrix} b\' & -b \\\\ -a\' & a \\end{pmatrix}$$'
            }
          ]
        }
      ],
      summary: [
        'Toute droite a une équation cartésienne $ax + by + c = 0$ ($(a,b) \\neq (0,0)$) de vecteur directeur $\\vec{u}(-b\\,;\\,a)$.',
        'Équation réduite unique : $y = mx + p$ (vecteur directeur $(1\\,;\\,m)$, pente $m = \\frac{y_B-y_A}{x_B-x_A}$) ou $x = k$ si la droite est verticale.',
        'Sécantes $\\iff ab\' - a\'b \\neq 0$ ; parallèles $\\iff ab\' - a\'b = 0$.',
        'Un système $2 \\times 2$ correspond à l’intersection de deux droites ; pensez toujours à vérifier la solution dans les deux équations.'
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
      agregIntro: 'Ce chapitre rassemble les grands outils de la géométrie plane : le projeté orthogonal (plus court chemin d’un point à une droite), la trigonométrie dans le triangle rectangle et les propriétés des cercles. Il apprend surtout à choisir la méthode la plus directe — géométrie pure, vecteurs ou repère orthonormé — selon la figure.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Projeté orthogonal et distance d’un point à une droite',
          blocks: [
            {
              type: 'definition',
              title: 'Projeté orthogonal d’un point sur une droite',
              content: 'Soient $d$ une droite et $M$ un point du plan. Le **projeté orthogonal** de $M$ sur $d$ est l’unique point $H$ d’intersection de $d$ avec la perpendiculaire à $d$ passant par $M$. *(Si $M \\in d$, alors $H = M$.)*\n\n**En clair :** $H$ est simplement le pied de la perpendiculaire à $d$ issue de $M$.'
            },
            {
              type: 'theorem',
              title: 'Distance minimale du projeté orthogonal',
              badge: 'Exigible',
              content: 'Soient $d$ une droite, $M$ un point du plan et $H$ le projeté orthogonal de $M$ sur $d$.\n\nLe point $H$ est le **point de $d$ le plus proche de $M$** : pour tout point $P \\in d$,\n\n$$MP \\ge MH$$\n\navec égalité si et seulement si $P = H$. La longueur $MH$ est la **distance du point $M$ à la droite $d$**, notée $d(M, d)$.\n\n**En clair :** pour rejoindre une droite depuis un point $M$, le chemin le plus court est toujours le trajet perpendiculaire.'
            },
            {
              type: 'proof',
              title: 'Optimalité du projeté orthogonal par Pythagore',
              exigible: true,
              content: 'Soit $P$ un point quelconque de la droite $d$.\n- Si $P = H$, alors $MP = MH$, donc $MP \\ge MH$.\n- Si $P \\neq H$, comme $(MH) \\perp d$ et $P \\in d$, le triangle $MHP$ est rectangle en $H$ (ou dégénéré si $M = H$, auquel cas $MH = 0 < MP$). Par le théorème de Pythagore :\n$$MP^2 = MH^2 + HP^2$$\nComme $HP > 0$, on a $HP^2 > 0$, donc $MP^2 > MH^2$. Les longueurs étant positives et la fonction racine carrée étant strictement croissante sur $[0\\,;\\,+\\infty[$, il vient :\n$$MP > MH$$\nAinsi, pour tout $P \\in d$, $MP \\ge MH$, avec égalité uniquement si $P = H$.'
            },
            {
              type: 'property',
              title: 'Tangente à un cercle',
              content: 'Soit $\\mathcal{C}$ un cercle de centre $O$ et de rayon $R > 0$, et $A \\in \\mathcal{C}$. La **tangente** à $\\mathcal{C}$ en $A$ est la droite passant par $A$ et perpendiculaire au rayon $[OA]$.\n\nUne droite $d$ est tangente à $\\mathcal{C}(O, R)$ si et seulement si $d(O, d) = R$ (elle coupe alors le cercle en un unique point, qui est le projeté orthogonal de $O$ sur $d$).\n\n**En clair :** la tangente « effleure » le cercle en un seul point, à angle droit avec le rayon.'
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
              title: 'Relations trigonométriques fondamentales',
              badge: 'Exigible',
              content: 'Pour tout angle aigu $\\alpha \\in ]0°\\,;\\,90°[$ d’un triangle rectangle :\n\n$$\\cos^2 \\alpha + \\sin^2 \\alpha = 1 \\qquad \\text{et} \\qquad \\tan \\alpha = \\frac{\\sin \\alpha}{\\cos \\alpha}$$\n\nOn a de plus $0 < \\cos \\alpha < 1$, $0 < \\sin \\alpha < 1$ et $\\cos(90° - \\alpha) = \\sin \\alpha$.\n\n**En clair :** $\\cos^2\\alpha + \\sin^2\\alpha = 1$ est une autre façon d’écrire Pythagore ; elle permet de trouver $\\sin\\alpha$ dès qu’on connaît $\\cos\\alpha$ (et inversement).'
            },
            {
              type: 'proof',
              title: 'Relations fondamentales et valeurs remarquables (30°, 45°, 60°)',
              exigible: true,
              content: '**1. Relations fondamentales** : dans $ABC$ rectangle en $A$, posons $\\alpha = \\widehat{ABC}$. On a $\\cos\\alpha = \\dfrac{AB}{BC}$ et $\\sin\\alpha = \\dfrac{AC}{BC}$. Par Pythagore ($AB^2 + AC^2 = BC^2$) :\n$$\\cos^2\\alpha + \\sin^2\\alpha = \\frac{AB^2 + AC^2}{BC^2} = \\frac{BC^2}{BC^2} = 1$$\nDe même, $\\dfrac{\\sin\\alpha}{\\cos\\alpha} = \\dfrac{AC/BC}{AB/BC} = \\dfrac{AC}{AB} = \\tan\\alpha$.\n\n**2. Valeurs pour $45°$** : dans un carré de côté $1$, la diagonale vaut $\\sqrt{1^2 + 1^2} = \\sqrt{2}$ et forme un triangle rectangle isocèle d’angles aigus $45°$, d’où :\n$$\\cos 45° = \\sin 45° = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}, \\qquad \\tan 45° = 1$$\n\n**3. Valeurs pour $30°$ et $60°$** : dans un triangle équilatéral de côté $1$, une hauteur coupe la base en deux segments de longueur $\\dfrac{1}{2}$ et forme deux triangles rectangles d’angles $60°$ et $30°$. Par Pythagore, la hauteur mesure $h = \\sqrt{1 - \\frac{1}{4}} = \\dfrac{\\sqrt{3}}{2}$. D’où :\n\n| Angle $\\alpha$ | $30°$ | $45°$ | $60°$ |\n|---|---|---|---|\n| $\\cos\\alpha$ | $\\dfrac{\\sqrt{3}}{2}$ | $\\dfrac{\\sqrt{2}}{2}$ | $\\dfrac{1}{2}$ |\n| $\\sin\\alpha$ | $\\dfrac{1}{2}$ | $\\dfrac{\\sqrt{2}}{2}$ | $\\dfrac{\\sqrt{3}}{2}$ |\n| $\\tan\\alpha$ | $\\dfrac{\\sqrt{3}}{3}$ | $1$ | $\\sqrt{3}$ |'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Configurations clés et choix du cadre de résolution',
          blocks: [
            {
              type: 'property',
              title: 'Aire trigonométrique et droites remarquables',
              content: '- **Aire d’un triangle $ABC$** (avec $\\widehat{A}$ aigu, hauteur $CH = AC \\sin\\widehat{A}$) :\n$$\\mathcal{A}(ABC) = \\frac{1}{2} \\, AB \\times AC \\times \\sin\\widehat{A}$$\n- **Cercle et angle droit** : $ABC$ est rectangle en $C$ $\\iff$ $C$ appartient au cercle de diamètre $[AB]$ (distinct de $A$ et $B$).\n- **Droites remarquables** : les **médiatrices** se coupent au centre du cercle circonscrit ; les **hauteurs** à l’orthocentre ; les **médianes** au centre de gravité $G$ (aux $\\frac{2}{3}$ depuis chaque sommet).'
            },
            {
              type: 'method',
              title: 'Choisir le bon cadre pour résoudre un problème',
              content: '**En clair :** avant de vous lancer dans les calculs, prenez dix secondes pour choisir l’outil le plus simple.',
              steps: [
                '**Géométrie pure** : idéal s’il y a des angles droits, parallèles, milieux, cercles ou angles connus (Pythagore, Thalès, trigonométrie).',
                '**Vecteurs (sans repère)** : très efficace pour l’alignement, le parallélisme, les milieux et les parallélogrammes avec Chasles.',
                '**Repère orthonormé choisi** : redoutable dans un carré, un rectangle ou un triangle rectangle, en plaçant l’origine sur un sommet d’angle droit.'
              ]
            },
            {
              type: 'example',
              title: 'Choisir un repère orthonormé dans un carré',
              statement: 'Soit $ABCD$ un carré de côté $4$, $E$ le milieu de $[AB]$ et $F \\in [BC]$ tel que $BF = 1$. Montrer que $DEF$ est rectangle en $E$, puis en déduire la distance de $D$ à $(EF)$.',
              solution: 'On choisit le repère **orthonormé** $\\left(A\\,;\\,\\dfrac{1}{4}\\overrightarrow{AB},\\,\\dfrac{1}{4}\\overrightarrow{AD}\\right)$ d’unité $1$. Les coordonnées sont :\n$$A(0\\,;\\,0),\\quad B(4\\,;\\,0),\\quad C(4\\,;\\,4),\\quad D(0\\,;\\,4),\\quad E(2\\,;\\,0),\\quad F(4\\,;\\,1)$$\n\nLe repère étant orthonormé, calculons les carrés des longueurs :\n$$\\begin{aligned}\nDE^2 &= (2 - 0)^2 + (0 - 4)^2 = 20 \\\\\nEF^2 &= (4 - 2)^2 + (1 - 0)^2 = 5 \\\\\nDF^2 &= (4 - 0)^2 + (1 - 4)^2 = 25\n\\end{aligned}$$\n\nComme $DE^2 + EF^2 = 20 + 5 = 25 = DF^2$, la **réciproque de Pythagore** assure que $DEF$ est rectangle en $E$.\n\nDonc $(DE) \\perp (EF)$ avec $E \\in (EF)$ : $E$ est le **projeté orthogonal** de $D$ sur $(EF)$, et :\n$$d\\bigl(D, (EF)\\bigr) = DE = \\sqrt{20} = 2\\sqrt{5}$$'
            },
            {
              type: 'agrege',
              title: 'Vers la Première : produit scalaire et distance à une droite',
              content: 'En Première Spécialité, le **produit scalaire** testera l’orthogonalité en une ligne ($\\overrightarrow{ED} \\cdot \\overrightarrow{EF} = (-2)(2) + (4)(1) = 0$) et donnera la formule directe de la distance d’un point $M_0(x_0\\,;\\,y_0)$ à une droite $d : ax + by + c = 0$ :\n$$d(M_0, d) = \\frac{|ax_0 + by_0 + c|}{\\sqrt{a^2 + b^2}}$$'
            }
          ]
        }
      ],
      summary: [
        'Le projeté orthogonal $H$ de $M$ sur $d$ réalise la distance minimale : $\\forall P \\in d,\\; MP \\ge MH = d(M, d)$.',
        'Trigonométrie : $\\cos^2\\alpha + \\sin^2\\alpha = 1$, $\\tan\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha}$, et valeurs exactes pour $30°$, $45°$ et $60°$.',
        'Tangente au cercle $\\mathcal{C}(O, R)$ : $d$ est tangente $\\iff d(O, d) = R$.',
        'Toujours choisir le cadre le plus économique : géométrie pure, vecteurs ou repère orthonormé adapté.'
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
      agregIntro: 'Pourcentages, remises successives, inflation ou indices en base 100 sont omniprésents au quotidien, mais l’intuition trompe vite. Tout repose sur un seul réflexe : **ne jamais additionner des taux d’évolution, toujours passer par les coefficients multiplicateurs**.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Proportions et sous-populations emboîtées',
          blocks: [
            {
              type: 'definition',
              title: 'Proportion d’une sous-population',
              content: 'Soit $E$ une population finie non vide d’effectif $n_E$, et $A \\subset E$ une sous-population d’effectif $n_A$. La **proportion** (ou fréquence) de $A$ dans $E$ est :\n\n$$p = \\frac{n_A}{n_E} \\in [0\\,;\\,1]$$\n\nElle s’écrit au choix en décimal ($0{,}35$), en fraction ($\\frac{7}{20}$) ou en pourcentage ($35\\%$).'
            },
            {
              type: 'theorem',
              title: 'Proportion d’une proportion',
              badge: 'Fondamental',
              content: 'Si $B \\subset A \\subset E$ sont emboîtés, la proportion de $B$ dans $E$ est le **produit** des deux proportions :\n\n$$p_E(B) = p_E(A) \\times p_A(B)$$\n\n**En clair :** « prendre une part d’une part », c’est toujours multiplier les proportions.'
            },
            {
              type: 'proof',
              title: 'Produit des proportions emboîtées',
              exigible: false,
              content: 'Si $n_A > 0$ et $n_E > 0$, les effectifs $n_A$ se simplifient directement :\n$$p_E(A) \\times p_A(B) = \\frac{n_A}{n_E} \\times \\frac{n_B}{n_A} = \\frac{n_B}{n_E} = p_E(B)$$'
            },
            {
              type: 'warning',
              title: 'Attention aux populations de référence',
              content: 'On ne peut additionner deux pourcentages que s’ils portent sur la **même population de référence** et sur des groupes **disjoints**.\n\n**Exemple :** si $45\\%$ d’un lycée est en Terminale et que $60\\%$ des Terminales suivent Spé Maths, la part de Terminale Spé Maths dans le lycée vaut $0{,}45 \\times 0{,}60 = 0{,}27 = 27\\%$.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Taux d’évolution et coefficient multiplicateur',
          blocks: [
            {
              type: 'definition',
              title: 'Variation absolue, taux d’évolution et coefficient multiplicateur',
              content: 'Une grandeur strictement positive passe de $V_0$ (valeur initiale) à $V_1$ (valeur finale) :\n\n- **Variation absolue** : $\\Delta V = V_1 - V_0$ (même unité que $V_0$).\n- **Taux d’évolution** (variation relative, sans unité) :\n$$t = \\frac{V_1 - V_0}{V_0}$$\n- **Coefficient multiplicateur** : $CM = \\dfrac{V_1}{V_0} = 1 + t$, d’où :\n$$V_1 = (1 + t)\\,V_0 \\qquad \\text{et} \\qquad t = CM - 1$$\n\nHausse de $p\\%$ $\\iff CM = 1 + \\dfrac{p}{100} > 1$ ; baisse de $p\\%$ $\\iff CM = 1 - \\dfrac{p}{100} < 1$.\n\n**En clair :** le coefficient multiplicateur transforme toute hausse ou baisse en une simple multiplication.'
            },
            {
              type: 'prose',
              content: 'Repères utiles à connaître de tête :\n\n| Évolution | Taux $t$ | Coefficient multiplicateur $CM = 1 + t$ |\n|---|---|---|\n| Hausse de $15\\%$ | $+0{,}15$ | $1{,}15$ |\n| Baisse de $15\\%$ | $-0{,}15$ | $0{,}85$ |\n| Hausse de $100\\%$ (doublement) | $+1$ | $2$ |\n| Hausse de $250\\%$ | $+2{,}5$ | $3{,}5$ |\n| Baisse de $50\\%$ (division par $2$) | $-0{,}5$ | $0{,}5$ |'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Évolutions successives et évolution réciproque',
          blocks: [
            {
              type: 'theorem',
              title: 'Évolutions successives',
              badge: 'Fondamental',
              content: 'Lorsqu’une grandeur subit $n$ évolutions successives de taux $t_1, t_2, \\dots, t_n$ (coefficients $CM_1, \\dots, CM_n$), le **coefficient multiplicateur global** est leur **produit** :\n\n$$CM_{\\text{global}} = CM_1 \\times CM_2 \\times \\dots \\times CM_n$$\n\nLe taux d’évolution global $T$ vaut donc :\n\n$$T = (1 + t_1)(1 + t_2)\\cdots(1 + t_n) - 1$$\n\n**En clair :** on multiplie les coefficients multiplicateurs entre eux, puis on enlève $1$ à la toute fin pour obtenir le taux global.'
            },
            {
              type: 'theorem',
              title: 'Taux d’évolution réciproque',
              badge: 'Fondamental',
              content: 'Si une grandeur passe de $V_0$ à $V_1$ avec un taux $t > -1$ ($CM = 1 + t > 0$), l’**évolution réciproque** qui ramène $V_1$ à $V_0$ a pour coefficient multiplicateur l’**inverse** de $CM$ :\n\n$$CM\' = \\frac{1}{CM} = \\frac{1}{1 + t} \\qquad \\text{et} \\qquad t\' = \\frac{1}{1 + t} - 1 = \\frac{-t}{1 + t}$$\n\n**En clair :** pour annuler une multiplication par $CM$, il faut diviser par $CM$, c’est-à-dire multiplier par $\\dfrac{1}{CM}$.'
            },
            {
              type: 'warning',
              title: 'Deux pièges classiques sur les pourcentages',
              content: '- **Les taux successifs ne s’additionnent pas** : $+20\\%$ puis $-20\\%$ ne ramène pas au départ ! En effet, $CM = 1{,}20 \\times 0{,}80 = 0{,}96$, soit une **baisse globale de $4\\%$**.\n- **Le taux réciproque n’est pas l’opposé** : pour annuler $+25\\%$ ($CM = 1{,}25$), on calcule $CM\' = \\dfrac{1}{1{,}25} = 0{,}80$, soit une **baisse de $20\\%$**.'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Indices en base 100 et synthèse',
          blocks: [
            {
              type: 'definition',
              title: 'Indice base 100',
              content: 'À partir d’une valeur de référence $V_0$ (d’indice $I_0 = 100$), l’**indice base 100** de la valeur $V_1$ est :\n\n$$I_1 = 100 \\times \\frac{V_1}{V_0} = 100 \\times CM = 100(1 + t)$$\n\n- Entre la date $0$ et la date $1$, le taux se lit directement : $t = \\dfrac{I_1 - 100}{100}$ (soit $(I_1 - 100)\\%$). \n- Entre deux dates $1$ et $2$ quelconques, attention : $CM_{1 \\to 2} = \\dfrac{I_2}{I_1}$ (et **non** $I_2 - I_1$ en pourcentage !).\n\n**En clair :** l’indice base $100$ ramène la valeur de départ à $100$ pour lire d’un coup d’œil l’évolution depuis l’origine.'
            },
            {
              type: 'example',
              title: 'Évolutions successives, taux réciproque et indices',
              statement: 'Un article coûte $80$ € en année $0$ (indice $100$). Il augmente de $15\\%$ en année $1$, puis de $20\\%$ en année $2$.\n1. Calculer $V_1$, $V_2$, le taux global et les indices $I_1$ et $I_2$.\n2. Quel pourcentage de remise ramènerait $V_2$ à $80$ € (à $0{,}1\\%$ près) ?',
              solution: '1. Avec $CM_1 = 1{,}15$ et $CM_2 = 1{,}20$ :\n- $V_1 = 80 \\times 1{,}15 = 92$ € et $I_1 = 100 \\times 1{,}15 = 115$.\n- $V_2 = 92 \\times 1{,}20 = 110{,}40$ €.\n- $CM_{\\text{global}} = 1{,}15 \\times 1{,}20 = 1{,}38$ $\\implies$ **taux global de $+38\\%$** (et non $+35\\%$ !) et $I_2 = 138$.\n*Vérification* : $\\dfrac{I_2}{I_1} = \\dfrac{138}{115} = 1{,}20$ (on retrouve bien $+20\\%$). \n\n2. Coefficient réciproque : $CM\' = \\dfrac{1}{1{,}38} \\approx 0{,}7246$, donc $t\' = CM\' - 1 \\approx -0{,}2754$, soit une **baisse d’environ $27{,}5\\%$**.'
            },
            {
              type: 'agrege',
              title: 'Pourquoi l’approximation naïve semble marcher pour de petits taux',
              content: 'Pour de tout petits taux ($1\\%$ ou $2\\%$), $t\' \\approx -t$ et $(1+t_1)(1+t_2) \\approx 1 + t_1 + t_2$ paraissent presque exacts car les termes en $t^2$ ou $t_1 t_2$ sont minuscules (pour $t = 0{,}01$, $t^2 = 0{,}0001$). Dès que les taux dépassent $10\\%$, l’écart devient important.\n\nEn Première Spécialité, répéter $n$ fois le même taux $t$ donnera une **suite géométrique** : $V_n = V_0 (1 + t)^n$.'
            }
          ]
        }
      ],
      summary: [
        'Proportion d’une proportion ($B \\subset A \\subset E$) : $p_E(B) = p_E(A) \\times p_A(B)$.',
        'Coefficient multiplicateur : $CM = 1 + t$, $V_1 = (1 + t)V_0$ et $t = \\dfrac{V_1 - V_0}{V_0}$.',
        'Évolutions successives : $CM_{\\text{global}} = CM_1 \\times \\dots \\times CM_n$. Réciproque : $CM\' = \\dfrac{1}{CM}$.',
        'Indice base $100$ : $I_1 = 100 \\times \\dfrac{V_1}{V_0}$ ; entre deux dates $1$ et $2$, $CM_{1 \\to 2} = \\dfrac{I_2}{I_1}$.'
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
      agregIntro: 'Pour résumer une série de données, on mesure deux aspects complémentaires : où se situe son centre (indicateurs de position) et à quel point les valeurs sont étalées (indicateurs de dispersion). Ce chapitre introduit la variance et l’écart-type, puis explique comment une fréquence observée sur un échantillon fluctue autour de la probabilité théorique.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Indicateurs de position : moyenne, médiane et quartiles',
          blocks: [
            {
              type: 'definition',
              title: 'Moyenne pondérée et linéarité',
              content: 'Pour une série quantitative de valeurs $x_1, \\dots, x_p$ d’effectifs $n_1, \\dots, n_p$, d’effectif total $N = \\sum_{i=1}^p n_i$ et de fréquences $f_i = \\dfrac{n_i}{N}$, la **moyenne** $\\bar{x}$ vaut :\n\n$$\\bar{x} = \\frac{1}{N} \\sum_{i=1}^p n_i x_i = \\sum_{i=1}^p f_i x_i$$\n\n**Linéarité** : si chaque valeur $x_i$ est transformée en $y_i = a x_i + b$ ($a, b \\in \\mathbb{R}$), alors :\n\n$$\\bar{y} = a\\bar{x} + b$$\n\n**En clair :** si on ajoute $2$ points à toute la classe ou qu’on multiplie toutes les notes par $1{,}1$, la moyenne subit exactement la même opération.'
            },
            {
              type: 'definition',
              title: 'Médiane et quartiles (série ordonnée)',
              content: 'Une fois les $N$ valeurs rangées par **ordre croissant** :\n\n- **Médiane** $Me$ : partage la série en deux moitiés (au moins $50\\%$ des valeurs sont $\\le Me$ et au moins $50\\%$ sont $\\ge Me$). Si $N = 2k+1$, c’est la $(k+1)^{\\text{e}}$ valeur ; si $N = 2k$, c’est la demi-somme des $k^{\\text{e}}$ et $(k+1)^{\\text{e}}$ valeurs.\n- **Premier quartile** $Q_1$ : plus petite valeur de la série telle qu’au moins $25\\%$ des données lui soient inférieures ou égales (rang $\\lceil N/4 \\rceil$).\n- **Troisième quartile** $Q_3$ : plus petite valeur de la série telle qu’au moins $75\\%$ des données lui soient inférieures ou égales (rang $\\lceil 3N/4 \\rceil$).\n\n**En clair :** $Q_1$, $Me$ et $Q_3$ découpent la série ordonnée en quatre parts d’environ $25\\%$ chacune.'
            }
          ]
        },
        {
          id: 'sec-2',
          title: 'II. Indicateurs de dispersion : écart interquartile, variance et écart-type',
          blocks: [
            {
              type: 'definition',
              title: 'Étendue, écart interquartile, variance et écart-type',
              content: '- **Étendue** : $x_{\\max} - x_{\\min}$ (très sensible aux valeurs extrêmes).\n- **Écart interquartile** : $Q_3 - Q_1$, qui mesure l’étalement des $50\\%$ centraux et reste **peu sensible** aux valeurs extrêmes.\n- **Variance** $V$ : moyenne des carrés des écarts à la moyenne :\n$$V = \\frac{1}{N} \\sum_{i=1}^p n_i (x_i - \\bar{x})^2 = \\sum_{i=1}^p f_i (x_i - \\bar{x})^2 \\ge 0$$\n- **Écart-type** $s$ (ou $\\sigma$) : $s = \\sqrt{V}$ (il a la **même unité** que les données $x_i$).\n\n**En clair :** plus l’écart-type $s$ est petit, plus les valeurs sont resserrées autour de la moyenne.'
            },
            {
              type: 'theorem',
              title: 'Formule rapide de la variance et transformation affine',
              badge: 'Fondamental',
              content: '- **Formule développée (König-Huygens)** : la variance vaut « moyenne des carrés moins carré de la moyenne » :\n$$V = \\left(\\frac{1}{N} \\sum_{i=1}^p n_i x_i^2\\right) - \\bar{x}^2 = \\left(\\sum_{i=1}^p f_i x_i^2\\right) - \\bar{x}^2$$\n- **Transformation affine** : si $y_i = a x_i + b$, alors $V_y = a^2 V_x$ et $s_y = |a|\\,s_x$.\n\n**En clair :** décaler toutes les valeurs d’une même constante $b$ ne change pas leur étalement (donc $s$ ne bouge pas) ; multiplier par $a$ multiplie l’écart-type par $|a|$.'
            },
            {
              type: 'proof',
              title: 'Formule développée de la variance',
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
              title: 'Calcul complet des deux couples d’indicateurs',
              statement: 'Voici les notes sur $20$ d’un groupe de $20$ élèves :\n\n| Note $x_i$ | $8$ | $10$ | $12$ | $14$ | $16$ | $18$ |\n|---|---|---|---|---|---|---|\n| Effectif $n_i$ | $2$ | $3$ | $5$ | $6$ | $3$ | $1$ |\n\nDéterminer $(\\bar{x}, s)$ et $(Me, Q_3 - Q_1)$.',
              solution: 'Effectif total : $N = 2 + 3 + 5 + 6 + 3 + 1 = 20$.\n\n**1. Couple $(\\bar{x}, s)$** :\n$$\\bar{x} = \\frac{2\\times 8 + 3\\times 10 + 5\\times 12 + 6\\times 14 + 3\\times 16 + 1\\times 18}{20} = \\frac{256}{20} = 12{,}8$$\nMoyenne des carrés :\n$$\\frac{1}{20}\\sum n_i x_i^2 = \\frac{2\\times 64 + 3\\times 100 + 5\\times 144 + 6\\times 196 + 3\\times 256 + 1\\times 324}{20} = \\frac{3416}{20} = 170{,}8$$\nDonc $V = 170{,}8 - (12{,}8)^2 = 170{,}8 - 163{,}84 = 6{,}96$, d’où $s = \\sqrt{6{,}96} \\approx 2{,}64$.\n\n**2. Couple $(Me, Q_3 - Q_1)$** : effectifs cumulés croissants $2\\,;\\,5\\,;\\,10\\,;\\,16\\,;\\,19\\,;\\,20$.\n- $\\dfrac{N}{4} = 5$ : la $5^{\\text{e}}$ note vaut $10$, donc $Q_1 = 10$.\n- $N = 20$ est pair : la $10^{\\text{e}}$ note vaut $12$ et la $11^{\\text{e}}$ vaut $14$, donc $Me = \\dfrac{12 + 14}{2} = 13$.\n- $\\dfrac{3N}{4} = 15$ : la $15^{\\text{e}}$ note vaut $14$, donc $Q_3 = 14$.\n- Écart interquartile : $Q_3 - Q_1 = 14 - 10 = 4$.'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Échantillonnage et fluctuation d’échantillonnage',
          blocks: [
            {
              type: 'definition',
              title: 'Échantillon et fluctuation d’échantillonnage',
              content: 'Un **échantillon de taille $n$** issu d’une expérience aléatoire est la liste des résultats obtenus en répétant $n$ fois cette expérience de façon **identique et indépendante**.\n\nSi un caractère a une proportion théorique $p$ dans la population, la fréquence observée $f$ varie d’un échantillon à l’autre : c’est la **fluctuation d’échantillonnage**.\n\n**En clair :** même avec une pièce équilibrée ($p = 0{,}5$), lancer $100$ fois ne donne pas toujours exactement $50$ piles ; le hasard fait fluctuer $f$ autour de $p$.'
            },
            {
              type: 'property',
              title: 'Loi des grands nombres et écart |f − p| ≤ 1/√n',
              content: '- **Loi des grands nombres** : quand la taille $n$ de l’échantillon augmente, la fréquence observée $f$ se rapproche de la probabilité théorique $p$ (les fluctuations diminuent en $\\dfrac{1}{\\sqrt{n}}$).\n- **Règle empirique de Seconde** : lorsque $n$ est assez grand (typiquement $n \\ge 25$ et $p \\in [0{,}2\\,;\\,0{,}8]$), pour au moins **$95\\%$ des échantillons** de taille $n$ :\n$$|f - p| \\le \\frac{1}{\\sqrt{n}} \\iff f \\in \\left[p - \\frac{1}{\\sqrt{n}}\\,;\\,p + \\frac{1}{\\sqrt{n}}\\right]$$\nRéciproquement, une fréquence observée $f$ permet d’estimer $p$ dans $\\left[f - \\dfrac{1}{\\sqrt{n}}\\,;\\,f + \\dfrac{1}{\\sqrt{n}}\\right]$ au niveau de confiance $95\\%$.\n\n**En clair :** pour diviser par $2$ la marge d’erreur $\\dfrac{1}{\\sqrt{n}}$, il faut multiplier la taille $n$ de l’échantillon par $4$.'
            },
            {
              type: 'code',
              lang: 'python',
              title: 'Simulation Python — Proportion d’échantillons avec |f − p| ≤ 1/√n',
              code: 'import random\nimport math\n\ndef simuler_fluctuation(p, n, nb_echantillons=2000):\n    """Estime la proportion d\'échantillons de taille n vérifiant |f - p| <= 1/sqrt(n)."""\n    marge = 1 / math.sqrt(n)\n    dans_intervalle = 0\n    for _ in range(nb_echantillons):\n        succes = sum(1 for _ in range(n) if random.random() < p)\n        f = succes / n\n        if abs(f - p) <= marge:\n            dans_intervalle += 1\n    return dans_intervalle / nb_echantillons\n\nprint(simuler_fluctuation(0.4, 100))  # Proche de 0.95 (souvent >= 0.95)',
              explanation: 'Pour $p = 0{,}4$ et $n = 100$, la marge vaut $1/\\sqrt{100} = 0{,}10$ : environ $95\\%$ à $96\\%$ des fréquences simulées tombent bien dans $[0{,}30\\,;\\,0{,}50]$.'
            },
            {
              type: 'agrege',
              title: 'D’où vient la borne 1/√n ? (Aperçu Terminale)',
              content: 'En Terminale, vous verrez que l’écart-type de la fréquence $F_n$ vaut $\\sigma(F_n) = \\sqrt{\\dfrac{p(1-p)}{n}}$. Comme $p(1-p) \\le \\dfrac{1}{4}$ (maximum atteint en $p = \\dfrac{1}{2}$), on a toujours $\\sigma(F_n) \\le \\dfrac{1}{2\\sqrt{n}}$.\n\nL’intervalle $\\left[p - \\dfrac{1}{\\sqrt{n}}\\,;\\,p + \\dfrac{1}{\\sqrt{n}}\\right]$ englobe donc toujours $[p - 2\\sigma\\,;\\,p + 2\\sigma]$, qui couvre environ $95\\%$ des cas !'
            }
          ]
        }
      ],
      summary: [
        'Deux couples complémentaires : $(\\bar{x}, s)$ (sensible aux valeurs extrêmes) et $(Me, Q_3 - Q_1)$ (robuste, visualisé par la boîte à moustaches).',
        'Variance : $V = \\left(\\frac{1}{N}\\sum n_i x_i^2\\right) - \\bar{x}^2 \\ge 0$ et écart-type $s = \\sqrt{V}$.',
        'Transformation affine $y_i = ax_i + b$ : $\\bar{y} = a\\bar{x} + b$, $V_y = a^2 V_x$ et $s_y = |a|\\,s_x$.',
        'Échantillonnage : pour au moins $95\\%$ des échantillons de taille $n$, $|f - p| \\le \\dfrac{1}{\\sqrt{n}}$.'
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
      agregIntro: 'Ce chapitre met en place le langage rigoureux des probabilités sur un ensemble fini de résultats. La clé consiste à traduire sans erreur les formulations du français (« et », « ou », « au moins un », « aucun ») en opérations sur les événements, puis à s’appuyer sur les tableaux et les arbres pour compter juste.',
      sections: [
        {
          id: 'sec-1',
          title: 'I. Expérience aléatoire, univers et opérations sur les événements',
          blocks: [
            {
              type: 'definition',
              title: 'Univers et événements',
              content: 'Une **expérience aléatoire** a un ensemble connu de résultats possibles, mais on ne peut pas prévoir lequel va sortir.\n\n- Chaque résultat possible est une **issue** ; l’ensemble fini de toutes les issues est l’**univers** $\\Omega$.\n- Un **événement** $A$ est une partie de $\\Omega$. S’il ne contient qu’une issue $\\{\\omega\\}$, c’est un **événement élémentaire**.\n- $\\Omega$ est l’**événement certain** ; $\\emptyset$ est l’**événement impossible**.\n- L’**événement contraire** $\\overline{A}$ regroupe toutes les issues de $\\Omega$ qui ne sont pas dans $A$.\n- L’**intersection** $A \\cap B$ (« $A$ **et** $B$ ») se réalise quand $A$ et $B$ arrivent en même temps.\n- La **réunion** $A \\cup B$ (« $A$ **ou** $B$ » inclusif) se réalise dès qu’au moins un des deux arrive.\n- $A$ et $B$ sont **incompatibles** lorsqu’ils ne peuvent pas se réaliser ensemble : $A \\cap B = \\emptyset$.\n\n**En clair :** traduisez toujours « et » par $\\cap$, « ou » par $\\cup$ et « ne pas » par la barre du contraire.'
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
              title: 'Loi de probabilité sur un univers fini',
              content: 'Définir une **loi de probabilité** $P$ sur un univers fini $\\Omega = \\{\\omega_1, \\dots, \\omega_n\\}$, c’est attribuer à chaque issue $\\omega_i$ un nombre $p_i = P(\\{\\omega_i\\})$ tel que :\n\n$$\\forall i \\in \\{1, \\dots, n\\},\\quad 0 \\le p_i \\le 1 \\qquad \\text{et} \\qquad \\sum_{i=1}^n p_i = 1$$\n\nLa **probabilité d’un événement $A$** est la somme des probabilités des issues de $A$ : $P(A) = \\sum_{\\omega \\in A} P(\\{\\omega\\})$ (et $P(\\emptyset) = 0$).\n\n**En clair :** une loi de probabilité attribue un poids entre $0$ et $1$ à chaque issue, pour un total exact de $1$.'
            },
            {
              type: 'theorem',
              title: 'Propriétés fondamentales et formule de la réunion',
              badge: 'Exigible',
              content: 'Pour tous événements $A$ et $B$ de $\\Omega$ :\n\n- $0 \\le P(A) \\le 1$, $P(\\emptyset) = 0$ et $P(\\Omega) = 1$.\n- **Événement contraire** : $P(\\overline{A}) = 1 - P(A)$.\n- **Formule de la réunion (Poincaré)** :\n$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$\n- Si $A$ et $B$ sont **incompatibles** ($A \\cap B = \\emptyset$), alors $P(A \\cup B) = P(A) + P(B)$.\n\n**En clair :** quand on additionne $P(A) + P(B)$, la zone commune $A \\cap B$ est comptée deux fois ; on la retire donc une fois.'
            },
            {
              type: 'proof',
              title: 'Formule P(A ∪ B) = P(A) + P(B) − P(A ∩ B)',
              exigible: true,
              content: 'Découpons $A \\cup B$ en deux événements **incompatibles** : les issues de $A$, et celles de $B$ qui ne sont pas dans $A$ (notées $B \\cap \\overline{A}$).\n$$A \\cup B = A \\cup (B \\cap \\overline{A}) \\quad \\text{avec} \\quad A \\cap (B \\cap \\overline{A}) = \\emptyset$$\nComme ces deux parties sont disjointes :\n$$P(A \\cup B) = P(A) + P(B \\cap \\overline{A}) \\qquad (1)$$\nDe même, $B$ est la réunion disjointe de $A \\cap B$ et de $B \\cap \\overline{A}$, donc :\n$$P(B) = P(A \\cap B) + P(B \\cap \\overline{A}) \\implies P(B \\cap \\overline{A}) = P(B) - P(A \\cap B) \\qquad (2)$$\nEn remplaçant $(2)$ dans $(1)$, on obtient :\n$$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$$'
            }
          ]
        },
        {
          id: 'sec-3',
          title: 'III. Équiprobabilité, tableaux à double entrée et arbres',
          blocks: [
            {
              type: 'property',
              title: 'Loi équirépartie (équiprobabilité)',
              content: 'Lorsque toutes les $n$ issues de $\\Omega$ ont la même probabilité $\\dfrac{1}{n}$, on est en situation d’**équiprobabilité**. Pour tout événement $A \\subset \\Omega$ :\n\n$$P(A) = \\frac{\\operatorname{Card}(A)}{\\operatorname{Card}(\\Omega)} = \\frac{\\text{nombre d’issues favorables à } A}{\\text{nombre total d’issues}}$$\n\n**En clair :** quand toutes les issues ont la même chance de sortir, calculer une probabilité revient à compter. Pensez toujours à justifier l’équiprobabilité sur votre copie (*« le dé est équilibré / le tirage est au hasard… »*).'
            },
            {
              type: 'svg',
              title: 'Arbre de dénombrement : tirage successif sans remise dans une urne (2 R, 1 B)',
              caption: 'Un arbre recense systématiquement les issues ordonnées d’une expérience en plusieurs étapes et met en évidence les branches favorables.',
              svg: '<svg viewBox="0 0 490 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arbre de dénombrement de tirages successifs sans remise"><circle cx="38" cy="105" r="4" fill="#0f172a"/><line x1="38" y1="105" x2="170" y2="55" stroke="#1d4ed8" stroke-width="2"/><line x1="38" y1="105" x2="170" y2="155" stroke="#b45309" stroke-width="2"/><text x="90" y="68" font-family="Georgia, serif" font-size="13" fill="#1d4ed8">2/3</text><text x="90" y="148" font-family="Georgia, serif" font-size="13" fill="#b45309">1/3</text><circle cx="170" cy="55" r="14" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/><text x="165" y="60" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#1e3a8a">R</text><circle cx="170" cy="155" r="14" fill="#fffbeb" stroke="#b45309" stroke-width="1.8"/><text x="165" y="160" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#b45309">B</text><line x1="184" y1="55" x2="320" y2="30" stroke="#1d4ed8" stroke-width="1.8"/><line x1="184" y1="55" x2="320" y2="85" stroke="#b45309" stroke-width="1.8"/><line x1="184" y1="155" x2="320" y2="155" stroke="#1d4ed8" stroke-width="1.8"/><text x="242" y="34" font-family="Georgia, serif" font-size="13" fill="#1d4ed8">1/2</text><text x="242" y="84" font-family="Georgia, serif" font-size="13" fill="#b45309">1/2</text><text x="246" y="148" font-family="Georgia, serif" font-size="13" fill="#1d4ed8">1</text><circle cx="334" cy="30" r="13" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/><text x="329" y="35" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1e3a8a">R</text><circle cx="334" cy="85" r="13" fill="#fffbeb" stroke="#b45309" stroke-width="1.8"/><text x="329" y="90" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#b45309">B</text><circle cx="334" cy="155" r="13" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.8"/><text x="329" y="160" font-family="Georgia, serif" font-size="13" font-weight="700" fill="#1e3a8a">R</text><text x="364" y="34" font-family="Inter, sans-serif" font-size="12" fill="#334155">(R, R) : p = 1/3</text><text x="364" y="89" font-family="Inter, sans-serif" font-size="12" fill="#334155">(R, B) : p = 1/3</text><text x="364" y="159" font-family="Inter, sans-serif" font-size="12" fill="#334155">(B, R) : p = 1/3</text></svg>'
            },
            {
              type: 'example',
              title: 'Tableau à double entrée et formule de la réunion',
              statement: 'Dans un lycée de $200$ élèves de Seconde, on recense les demi-pensionnaires ($D$) et les élèves inscrits en Latin ($L$) :\n\n| | Latin ($L$) | Non Latin ($\\overline{L}$) | Total |\n|---|---|---|---|\n| Demi-pensionnaire ($D$) | $48$ | $72$ | $120$ |\n| Externe ($\\overline{D}$) | $32$ | $48$ | $80$ |\n| Total | $80$ | $120$ | $200$ |\n\nOn choisit un élève au hasard. Calculer $P(D)$, $P(L)$, $P(D \\cap L)$, puis $P(D \\cup L)$ de deux façons.',
              solution: 'Le choix se faisant au hasard, les $200$ issues sont **équiprobables**.\n- $P(D) = \\dfrac{120}{200} = 0{,}60$ ; $P(L) = \\dfrac{80}{200} = 0{,}40$ ; $P(D \\cap L) = \\dfrac{48}{200} = 0{,}24$.\n\n**Méthode 1 (formule de la réunion)** :\n$$P(D \\cup L) = P(D) + P(L) - P(D \\cap L) = 0{,}60 + 0{,}40 - 0{,}24 = 0{,}76$$\n\n**Méthode 2 (événement contraire)** : ne pas être dans $D \\cup L$, c’est n’être ni demi-pensionnaire ni latiniste, donc être dans $\\overline{D} \\cap \\overline{L}$ ($48$ élèves) :\n$$P(D \\cup L) = 1 - P(\\overline{D} \\cap \\overline{L}) = 1 - \\frac{48}{200} = 1 - 0{,}24 = 0{,}76$$'
            }
          ]
        },
        {
          id: 'sec-4',
          title: 'IV. Modélisation rigoureuse et simulation Python',
          blocks: [
            {
              type: 'warning',
              title: 'Bien choisir un univers équiprobable',
              content: 'Lorsqu’on lance deux dés équilibrés et qu’on observe leur somme, l’univers $\\{2, 3, \\dots, 12\\}$ n’est **pas équiprobable** (la somme $7$ sort de $6$ façons, contre $1$ seule pour $2$).\n\nDistinguez toujours les deux dés (dé 1, dé 2) pour travailler sur les **$36$ couples équiprobables** de $\\{1, \\dots, 6\\}^2$ : $P(\\text{somme} = 7) = \\dfrac{6}{36} = \\dfrac{1}{6}$ et $P(\\text{au moins un } 6) = 1 - P(\\text{aucun } 6) = 1 - \\dfrac{25}{36} = \\dfrac{11}{36}$.'
            },
            {
              type: 'code',
              lang: 'python',
              title: 'Simulation Monte-Carlo — Lancer de deux dés équilibrés',
              code: 'import random\n\ndef estimer_proba_deux_des(n=50000):\n    """Estime P(somme = 7) et P(au moins un 6) sur n lancers."""\n    somme_7 = 0\n    au_moins_un_6 = 0\n    for _ in range(n):\n        d1 = random.randint(1, 6)\n        d2 = random.randint(1, 6)\n        if d1 + d2 == 7:\n            somme_7 += 1\n        if d1 == 6 or d2 == 6:\n            au_moins_un_6 += 1\n    return somme_7 / n, au_moins_un_6 / n\n\nprint(estimer_proba_deux_des())  # Proche de (1/6 ≈ 0.1667, 11/36 ≈ 0.3056)',
              explanation: 'Sur $50\\,000$ lancers simulés, les fréquences se stabilisent près des valeurs exactes $\\frac{1}{6}$ et $\\frac{11}{36}$ calculées sur les $36$ couples équiprobables.'
            },
            {
              type: 'agrege',
              title: 'Lois de De Morgan et cap sur la Première',
              content: 'Retenez les deux **lois de De Morgan** : $\\overline{A \\cup B} = \\overline{A} \\cap \\overline{B}$ et $\\overline{A \\cap B} = \\overline{A} \\cup \\overline{B}$. Elles expliquent pourquoi le contraire de **« au moins un »** est toujours **« aucun »**.\n\nEn Première Spécialité, vous irez plus loin avec les **probabilités conditionnelles** $P_A(B)$ (qui donnent les poids des branches de l’arbre) et les **variables aléatoires**.'
            }
          ]
        }
      ],
      summary: [
        'Loi de probabilité sur un univers fini : $0 \\le p_i \\le 1$ pour chaque issue et $\\sum p_i = 1$.',
        'Formules clés : $P(\\overline{A}) = 1 - P(A)$ et $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$ (démonstration exigible).',
        'Réflexe « au moins un » : passer presque toujours par l’événement contraire « aucun ».',
        'Équiprobabilité : $P(A) = \\dfrac{\\operatorname{Card}(A)}{\\operatorname{Card}(\\Omega)}$ ; vérifier que les issues choisies (souvent des couples ordonnés) sont bien équiprobables.'
      ]
    }
  );
})();
