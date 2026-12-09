(function () {
  window.THEOREME_DATA = window.THEOREME_DATA || {
    levels: [],
    courses: [],
    exercises: [],
    brevet: [],
    bac: [],
    methods: { methodSheets: [], formulas: [] }
  };

  window.THEOREME_DATA.bac.push(
    /* =========================================================================
       SUJET 5 : MATHÉMATIQUES EXPERTES — SUJET COMPLET « EXCELLENCE »
       ========================================================================= */
    {
      id: "bac-expertes-5",
      exam: "bac",
      track: "Mathématiques Expertes",
      title: "Baccalauréat Mathématiques Expertes — Sujet Complet « Excellence »",
      session: "Sujet Type Synthèse · Terminale Maths Expertes",
      durationMinutes: 240,
      totalPoints: 20,
      difficulty: "Excellence Maths Expertes",
      themes: [
        "Nombres complexes, Polynômes & Euler",
        "Arithmétique (Fermat, Bézout, Gauss) & RSA",
        "Matrices, Diagonalisation & Suites couplées",
        "Graphes probabilistes & Chaîne de Markov à 3 états"
      ],
      overview:
        "Ce sujet intégral de 4 heures (20 points) couvre les quatre grands piliers du programme officiel de **Terminale Mathématiques Expertes** : nombres complexes et géométrie/linéarisation d’Euler, arithmétique modulaire aboutissant à une preuve complète du chiffrement asymétrique RSA, diagonalisation matricielle pour la résolution d’un système de suites couplées, et étude complète d’une chaîne de Markov à $3$ états.\n\n" +
        "**Exigence de l’Agrégé :** en Mathématiques Expertes, la moindre approximation logique coûte cher. En arithmétique, vérifiez systématiquement la **réciproque** des équations diophantiennes et les hypothèses de primalité entre eux avant d’invoquer le théorème de Gauss ; en algèbre matricielle, n’utilisez jamais la commutativité $AB = BA$ sans la prouver ; en chaînes de Markov, vérifiez toujours que tous les coefficients de $P$ (ou d’une puissance $P^k$) sont strictement positifs avant d’affirmer la convergence vers une unique distribution invariante.",
      exercises: [
        /* ---------------------------------------------------------------------
           SUJET 5 — EXERCICE 1 (5 pts)
           --------------------------------------------------------------------- */
        {
          number: 1,
          title: "Nombres complexes, équation cubique, linéarisation d’Euler et lieu géométrique",
          points: 5,
          recommendedTime: "55 min",
          themes: ["Nombres complexes", "Forme exponentielle", "Formules d’Euler", "Lieux géométriques"],
          context:
            "Le plan complexe est muni d’un repère orthonormé direct $(O\\,;\\,\\vec{u},\\,\\vec{v})$. Cet exercice relie les trois visages des nombres complexes : algébrique (factorisation de polynômes), trigonométrique (linéarisation par les formules d’Euler) et géométrique (polygones réguliers et médiatrices).",
          svg: "",
          questions: [
            {
              label: "1",
              points: 1,
              statement:
                "Écrire le nombre complexe $8i$ sous forme exponentielle, puis résoudre dans $\\mathbb{C}$ l’équation :\n" +
                "$$z^3 = 8i.$$\n" +
                "Donner les trois solutions sous forme exponentielle puis sous forme algébrique.",
              decoding:
                "Pour résoudre $z^n = w$ ($w \\neq 0$), passer systématiquement en forme exponentielle $z = r e^{i\\theta}$ ($r > 0$), égaliser les modules puis écrire la congruence des arguments **modulo $2\\pi$** (surtout pas une simple égalité !).",
              hint:
                "Écrivez $3\\theta \\equiv \\frac{\\pi}{2} \\pmod{2\\pi}$, ce qui donne $\\theta \\equiv \\frac{\\pi}{6} \\pmod{\\frac{2\\pi}{3}}$, donc $3$ arguments distincts modulo $2\\pi$ pour $k \\in \\{0, 1, 2\\}$.",
              solution:
                "**1. Forme exponentielle de $8i$ :** $|8i| = 8$ et $\\arg(8i) \\equiv \\frac{\\pi}{2} \\pmod{2\\pi}$, donc :\n" +
                "$$8i = 8 e^{i\\frac{\\pi}{2}}.$$\n\n" +
                "**2. Résolution de $z^3 = 8i$ :** comme $0$ n’est pas solution, on cherche $z$ sous la forme $z = r e^{i\\theta}$ avec $r > 0$ et $\\theta \\in \\mathbb{R}$. Alors $z^3 = r^3 e^{i3\\theta}$, donc :\n" +
                "$$\\begin{aligned}\n" +
                "z^3 = 8i &\\iff r^3 e^{i3\\theta} = 8 e^{i\\frac{\\pi}{2}} \\\\\n" +
                "&\\iff \\begin{cases} r^3 = 8 \\\\ 3\\theta \\equiv \\frac{\\pi}{2} \\pmod{2\\pi} \\end{cases} \\\\\n" +
                "&\\iff \\begin{cases} r = 2 \\\\ \\theta = \\frac{\\pi}{6} + \\frac{2k\\pi}{3}, \\quad k \\in \\mathbb{Z}. \\end{cases}\n" +
                "\\end{aligned}$$\n\n" +
                "On obtient exactement **trois solutions distinctes** correspondant à $k \\in \\{0, 1, 2\\}$ :\n" +
                "- pour $k = 0$ : $z_0 = 2e^{i\\frac{\\pi}{6}} = 2\\left(\\frac{\\sqrt{3}}{2} + \\frac{1}{2}i\\right) = \\sqrt{3} + i$ ;\n" +
                "- pour $k = 1$ : $z_1 = 2e^{i\\frac{5\\pi}{6}} = 2\\left(-\\frac{\\sqrt{3}}{2} + \\frac{1}{2}i\\right) = -\\sqrt{3} + i$ ;\n" +
                "- pour $k = 2$ : $z_2 = 2e^{i\\frac{9\\pi}{6}} = 2e^{-i\\frac{\\pi}{2}} = -2i$.\n\n" +
                "L’ensemble des solutions est $\\mathcal{S} = \\{\\sqrt{3} + i\\,;\\,-\\sqrt{3} + i\\,;\\,-2i\\}$.",
              verification:
                "Vérification algébrique directe : $(-2i)^3 = -8i^3 = +8i$, et $(\\sqrt{3} + i)^3 = 3\\sqrt{3} + 9i - 3\\sqrt{3} - i = 8i$. De plus, $z_0 + z_1 + z_2 = 0$ (somme des racines d’un polynôme $z^3 - 8i$ sans terme en $z^2$).",
              pitfalls:
                "Oublier le « $+ 2k\\pi$ » avant de diviser par $3$ et ne trouver que la seule solution $z_0 = 2e^{i\\pi/6}$ !"
            },
            {
              label: "2",
              points: 1,
              statement:
                "Vérifier l’identité $z^3 - 8i = (z + 2i)(z^2 - 2iz - 4)$ pour tout $z \\in \\mathbb{C}$. On note $M_0, M_1, M_2$ les images respectives de $z_0, z_1, z_2$. Démontrer que le triangle $M_0 M_1 M_2$ est équilatéral inscrit dans un cercle de centre $O$ dont on précisera le rayon et la longueur du côté.",
              decoding:
                "Double vérification algébrique et géométrique : le calcul des modules $|z_1 - z_0|$, $|z_2 - z_0|$, $|z_2 - z_1|$ (ou la rotation d’angle $\\frac{2\\pi}{3}$) prouve instantanément le caractère équilatéral.",
              hint:
                "Développez $(z + 2i)(z^2 - 2iz - 4)$ (attention à $i^2 = -1$), puis calculez les trois distances $M_0 M_1$, $M_0 M_2$ et $M_1 M_2$ à partir des formes algébriques.",
              solution:
                "**1. Vérification de la factorisation :** pour tout $z \\in \\mathbb{C}$ :\n" +
                "$$\\begin{aligned}\n" +
                "(z + 2i)(z^2 - 2iz - 4) &= z^3 - 2iz^2 - 4z + 2iz^2 - 4i^2 z - 8i \\\\\n" +
                "&= z^3 - 4z + 4z - 8i = z^3 - 8i.\n" +
                "\\end{aligned}$$\n" +
                "*(Remarque : cette factorisation fournit une seconde méthode pour résoudre $z^3 = 8i$ en trouvant les racines du trinôme complexe $z^2 - 2iz - 4$ de discriminant $\\Delta = (-2i)^2 - 4(-4) = 12$ !)*\n\n" +
                "**2. Cercle circonscrit et triangle équilatéral :**\n" +
                "- Les trois affixes vérifient $OM_0 = |z_0| = 2$, $OM_1 = |z_1| = 2$ et $OM_2 = |z_2| = 2$ : les trois sommets appartiennent donc au **cercle de centre $O$ et de rayon $R = 2$**.\n" +
                "- Calculons les longueurs des trois côtés :\n" +
                "$$M_0 M_1 = |z_1 - z_0| = |-2\\sqrt{3}| = 2\\sqrt{3},$$\n" +
                "$$M_0 M_2 = |z_2 - z_0| = |-\\sqrt{3} - 3i| = \\sqrt{(-\\sqrt{3})^2 + (-3)^2} = \\sqrt{3 + 9} = \\sqrt{12} = 2\\sqrt{3},$$\n" +
                "$$M_1 M_2 = |z_2 - z_1| = |\\sqrt{3} - 3i| = \\sqrt{(\\sqrt{3})^2 + (-3)^2} = \\sqrt{12} = 2\\sqrt{3}.$$\n\n" +
                "Comme $M_0 M_1 = M_0 M_2 = M_1 M_2 = 2\\sqrt{3}$, le triangle $M_0 M_1 M_2$ est **équilatéral** de côté $2\\sqrt{3}$, inscrit dans le cercle de centre $O$ et de rayon $2$.",
              verification:
                "Pour un triangle équilatéral inscrit dans un cercle de rayon $R$, le côté vaut toujours $R\\sqrt{3}$ : ici $2\\sqrt{3}$. Exact !",
              pitfalls:
                "Calculer le module de $-\\sqrt{3} - 3i$ en écrivant $\\sqrt{3 + (-3i)^2}$ (mettre le $i$ dans le carré !) : le module de $a + ib$ ($a, b \\in \\mathbb{R}$) est toujours $\\sqrt{a^2 + b^2}$."
            },
            {
              label: "3",
              points: 1,
              statement:
                "À l’aide des formules d’Euler et du binôme de Newton, linéariser $\\cos^3(\\theta)$ pour tout réel $\\theta$, c’est-à-dire montrer que :\n" +
                "$$\\cos^3(\\theta) = \\frac{1}{4}\\cos(3\\theta) + \\frac{3}{4}\\cos(\\theta).$$",
              decoding:
                "Technique essentielle de Mathématiques Expertes et de CPGE : transformer une puissance de $\\cos$ ou $\\sin$ en une somme linéaire de $\\cos(k\\theta)$ et $\\sin(k\\theta)$, indispensable pour intégrer.",
              hint:
                "Écrivez $\\cos(\\theta) = \\frac{e^{i\\theta} + e^{-i\\theta}}{2}$, développez $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$, puis regroupez les exponentielles conjuguées.",
              solution:
                "D’après la formule d’Euler, pour tout $\\theta \\in \\mathbb{R}$, $\\cos(\\theta) = \\frac{e^{i\\theta} + e^{-i\\theta}}{2}$.\n\n" +
                "En élevant au cube à l’aide de la formule du binôme de Newton :\n" +
                "$$\\begin{aligned}\n" +
                "\\cos^3(\\theta) &= \\left(\\frac{e^{i\\theta} + e^{-i\\theta}}{2}\\right)^3 \\\\\n" +
                "&= \\frac{1}{8}\\left(e^{3i\\theta} + 3e^{2i\\theta}e^{-i\\theta} + 3e^{i\\theta}e^{-2i\\theta} + e^{-3i\\theta}\\right) \\\\\n" +
                "&= \\frac{1}{8}\\Big(\\big(e^{3i\\theta} + e^{-3i\\theta}\\big) + 3\\big(e^{i\\theta} + e^{-i\\theta}\\big)\\Big).\n" +
                "\\end{aligned}$$\n\n" +
                "En appliquant à nouveau la formule d’Euler ($e^{ik\\theta} + e^{-ik\\theta} = 2\\cos(k\\theta)$) :\n" +
                "$$\\cos^3(\\theta) = \\frac{1}{8}\\Big(2\\cos(3\\theta) + 6\\cos(\\theta)\\Big) = \\frac{1}{4}\\cos(3\\theta) + \\frac{3}{4}\\cos(\\theta).$$",
              verification:
                "Tests rapides : pour $\\theta = 0$, $\\frac{1}{4}(1) + \\frac{3}{4}(1) = 1 = \\cos^3(0)$ ; pour $\\theta = \\frac{\\pi}{3}$, $\\cos^3(\\pi/3) = \\frac{1}{8}$ et $\\frac{1}{4}(-1) + \\frac{3}{4}(\\frac{1}{2}) = -\\frac{1}{4} + \\frac{3}{8} = \\frac{1}{8}$ ! Exact !",
              pitfalls:
                "Oublier d’élever le dénominateur $2$ au cube ($2^3 = 8$, pas $2$ !), ou oublier le facteur $2$ en réécrivant $e^{i\\alpha} + e^{-i\\alpha} = 2\\cos(\\alpha)$."
            },
            {
              label: "4",
              points: 1,
              statement:
                "En déduire la valeur exacte de l’intégrale $K = \\int_0^{\\pi/2} \\cos^3(\\theta)\\,\\mathrm{d}\\theta$.",
              decoding:
                "Application immédiate de la linéarisation : une primitive de $\\cos(3\\theta)$ est $\\frac{1}{3}\\sin(3\\theta)$, et la somme s’intègre en deux lignes !",
              hint:
                "Attention à $\\sin\\left(\\frac{3\\pi}{2}\\right) = -1$ et au facteur $\\frac{1}{3}$ dans la primitive de $\\cos(3\\theta)$ !",
              solution:
                "Grâce à la linéarisation établie à la question 3 :\n" +
                "$$\\begin{aligned}\n" +
                "K &= \\int_0^{\\pi/2} \\left(\\frac{1}{4}\\cos(3\\theta) + \\frac{3}{4}\\cos(\\theta)\\right)\\mathrm{d}\\theta \\\\\n" +
                "&= \\left[\\frac{1}{12}\\sin(3\\theta) + \\frac{3}{4}\\sin(\\theta)\\right]_0^{\\pi/2} \\\\\n" +
                "&= \\left(\\frac{1}{12}\\sin\\!\\left(\\frac{3\\pi}{2}\\right) + \\frac{3}{4}\\sin\\!\\left(\\frac{\\pi}{2}\\right)\\right) - (0 + 0) \\\\\n" +
                "&= \\frac{1}{12}(-1) + \\frac{3}{4}(1) = -\\frac{1}{12} + \\frac{9}{12} = \\frac{8}{12} = \\frac{2}{3}.\n" +
                "\\end{aligned}$$",
              verification:
                "Méthode alternative (sans linéarisation) : $\\cos^3\\theta = (1 - \\sin^2\\theta)\\cos\\theta$, dont une primitive est $\\sin\\theta - \\frac{1}{3}\\sin^3\\theta$, donnant $\\left(1 - \\frac{1}{3}\\right) - 0 = \\frac{2}{3}$ ! Concordance absolue (c’est l’intégrale de Wallis $W_3 = \\frac{2}{3}$).",
              pitfalls:
                "Prendre $\\sin(3\\theta)$ comme primitive de $\\cos(3\\theta)$ en oubliant de diviser par $3$, ou écrire $\\sin\\left(\\frac{3\\pi}{2}\\right) = +1$ au lieu de $-1$."
            },
            {
              label: "5",
              points: 1,
              statement:
                "Déterminer géométriquement, puis confirmer algébriquement, l’ensemble $\\mathcal{E}$ des points $M(z)$ du plan complexe tels que :\n" +
                "$$|z - 1| = |z - i|.$$\n" +
                "Déterminer ensuite les affixes exactes des points d’intersection de $\\mathcal{E}$ avec le cercle $\\mathcal{C}$ de centre $O$ et de rayon $2$.",
              decoding:
                "Interprétation géométrique du module d’une différence : $|z - z_A| = AM$, donc $|z - z_A| = |z - z_B|$ caractérise toujours la **médiatrice** du segment $[AB]$.",
              hint:
                "Introduisez $A(1)$ et $B(i)$ pour la méthode géométrique ; posez $z = x + iy$ ($x, y \\in \\mathbb{R}$) pour la confirmation algébrique ; enfin intersectez $y = x$ avec $x^2 + y^2 = 4$.",
              solution:
                "**1. Méthode géométrique :** notons $A$ le point d’affixe $z_A = 1$ (de coordonnées $(1\\,;\\,0)$) et $B$ le point d’affixe $z_B = i$ (de coordonnées $(0\\,;\\,1)$). Pour tout point $M$ d’affixe $z$ :\n" +
                "$$|z - 1| = |z - i| \\iff |z - z_A| = |z - z_B| \\iff AM = BM.$$\n" +
                "L’ensemble $\\mathcal{E}$ est donc la **médiatrice du segment $[AB]$** (c’est la première bissectrice du repère, passant par $O$ et de vecteur directeur $(1\\,;\\,1)$, d’équation $y = x$).\n\n" +
                "**2. Confirmation algébrique :** en posant $z = x + iy$ avec $(x, y) \\in \\mathbb{R}^2$ :\n" +
                "$$\\begin{aligned}\n" +
                "|z - 1| = |z - i| &\\iff |z - 1|^2 = |z - i|^2 \\\\\n" +
                "&\\iff (x - 1)^2 + y^2 = x^2 + (y - 1)^2 \\\\\n" +
                "&\\iff x^2 - 2x + 1 + y^2 = x^2 + y^2 - 2y + 1 \\\\\n" +
                "&\\iff -2x = -2y \\iff y = x.\n" +
                "\\end{aligned}$$\n" +
                "On retrouve exactement la droite d’équation $y = x$.\n\n" +
                "**3. Intersection avec le cercle $\\mathcal{C}(O, 2)$ :** un point $M(x + iy)$ appartient à $\\mathcal{E} \\cap \\mathcal{C}$ si et seulement si $y = x$ et $x^2 + y^2 = 4$, soit $2x^2 = 4 \\iff x^2 = 2 \\iff x = \\pm\\sqrt{2}$.\n" +
                "Les deux points d’intersection ont pour affixes :\n" +
                "$$w_1 = \\sqrt{2} + i\\sqrt{2} = 2e^{i\\frac{\\pi}{4}} \\qquad \\text{et} \\qquad w_2 = -\\sqrt{2} - i\\sqrt{2} = 2e^{-i\\frac{3\\pi}{4}}.$$",
              verification:
                "Vérification : $|w_1| = \\sqrt{2 + 2} = 2$, et $|w_1 - 1| = |(\\sqrt{2}-1) + i\\sqrt{2}| = |\\sqrt{2} + i(\\sqrt{2}-1)| = |w_1 - i|$.",
              pitfalls:
                "En posant $z = x + iy$, oublier de préciser que $x$ et $y$ sont **réels** avant d’écrire $|x + iy|^2 = x^2 + y^2$."
            }
          ]
        },

        /* ---------------------------------------------------------------------
           SUJET 5 — EXERCICE 2 (5 pts)
           --------------------------------------------------------------------- */
        {
          number: 2,
          title: "Arithmétique : Fermat, Bézout, Gauss et chiffrement asymétrique RSA",
          points: 5,
          recommendedTime: "60 min",
          themes: ["Congruences & Fermat", "Bézout & Gauss", "Équation diophantienne", "Chiffrement RSA"],
          context:
            "Cet exercice mobilise les théorèmes fondamentaux de l’arithmétique (petit théorème de Fermat, théorème de Bézout et théorème de Gauss) pour aboutir à la mise en œuvre et à la démonstration mathématique complète du protocole cryptographique **RSA** sur le module $N = 55 = 5 \\times 11$.",
          svg: "",
          questions: [
            {
              label: "1",
              points: 0.75,
              statement:
                "À l’aide du petit théorème de Fermat, déterminer le reste de la division euclidienne de $3^{2026}$ par $7$.",
              decoding:
                "Avant d’appliquer le petit théorème de Fermat ($a^{p-1} \\equiv 1 \\pmod{p}$), le jury exige la vérification des **deux hypothèses** : $p$ est premier ET $p$ ne divise pas $a$ (ou $\\mathrm{pgcd}(a, p) = 1$).",
              hint:
                "Effectuez la division euclidienne de l’exposant $2026$ par $p - 1 = 6$, puis réduisez le reste modulo $7$.",
              solution:
                "L’entier $7$ est **premier** et ne divise pas $3$ (car $\\mathrm{pgcd}(3, 7) = 1$). D’après le **petit théorème de Fermat** :\n" +
                "$$3^{7-1} = 3^6 \\equiv 1 \\pmod{7}.$$\n\n" +
                "Effectuons la division euclidienne de $2026$ par $6$ :\n" +
                "$$2026 = 6 \\times 337 + 4.$$\n\n" +
                "Par compatibilité des congruences avec les puissances et les produits :\n" +
                "$$3^{2026} = 3^{6 \\times 337 + 4} = \\left(3^6\\right)^{337} \\times 3^4 \\equiv 1^{337} \\times 81 \\equiv 81 \\pmod{7}.$$\n" +
                "Or $81 = 7 \\times 11 + 4$, donc $81 \\equiv 4 \\pmod{7}$.\n\n" +
                "Comme $0 \\le 4 < 7$, **le reste de la division euclidienne de $3^{2026}$ par $7$ est égal à $4$**.",
              verification:
                "Contrôle des puissances successives de $3$ modulo $7$ : $3^1 \\equiv 3$, $3^2 \\equiv 2$, $3^3 \\equiv 6 \\equiv -1$, $3^4 \\equiv -3 \\equiv 4$, $3^5 \\equiv 5$, $3^6 \\equiv 1$. Comme $2026 \\equiv 4 \\pmod 6$, $3^{2026} \\equiv 3^4 \\equiv 4 \\pmod 7$.",
              pitfalls:
                "Oublier de vérifier que $0 \\le r < 7$ avant de conclure que $r$ est bien le *reste* de la division euclidienne (et pas seulement un nombre congru modulo $7$)."
            },
            {
              label: "2",
              points: 0.75,
              statement:
                "À l’aide de l’algorithme d’Euclide étendu, démontrer que $\\mathrm{pgcd}(17, 40) = 1$, déterminer un couple $(u, v) \\in \\mathbb{Z}^2$ tel que $17u - 40v = 1$, puis en déduire l’unique entier $d \\in \\{1, \\dots, 39\\}$ tel que $17d \\equiv 1 \\pmod{40}$.",
              decoding:
                "Calcul central qui fournit à la fois la solution particulière de l’équation diophantienne (Q3) et la clé secrète de déchiffrement RSA (Q4–Q6) !",
              hint:
                "Déroulez les divisions euclidiennes de $40$ par $17$, remontez pour trouver $17(-7) - 40(-3) = 1$, puis ajoutez $40$ à $-7$ pour obtenir le représentant positif $d \\in \\{1, \\dots, 39\\}$.",
              solution:
                "**1. Algorithme d’Euclide :**\n" +
                "$$\\begin{aligned}\n" +
                "40 &= 2 \\times 17 + 6 \\\\\n" +
                "17 &= 2 \\times 6 + 5 \\\\\n" +
                "6 &= 1 \\times 5 + 1 \\\\\n" +
                "5 &= 5 \\times 1 + 0.\n" +
                "\\end{aligned}$$\n" +
                "Le dernier reste non nul est $1$, donc **$\\mathrm{pgcd}(17, 40) = 1$** ($17$ et $40$ sont premiers entre eux).\n\n" +
                "**2. Remontée d’Euclide (identité de Bézout) :**\n" +
                "$$\\begin{aligned}\n" +
                "1 &= 6 - 5 \\\\\n" +
                "&= 6 - (17 - 2 \\times 6) = 3 \\times 6 - 17 \\\\\n" +
                "&= 3(40 - 2 \\times 17) - 17 = 3 \\times 40 - 7 \\times 17.\n" +
                "\\end{aligned}$$\n" +
                "Ainsi $17(-7) - 40(-3) = 1$ : le couple $(u_0, v_0) = (-7, -3)$ convient.\n\n" +
                "**3. Inverse modulaire $d \\in \\{1, \\dots, 39\\}$ :** de $17(-7) = 1 - 3 \\times 40$, on tire $17(-7) \\equiv 1 \\pmod{40}$. Comme $-7 \\equiv 33 \\pmod{40}$, on obtient :\n" +
                "$$17 \\times 33 \\equiv 1 \\pmod{40}.$$\n" +
                "L’unique inverse de $17$ modulo $40$ dans $\\{1, \\dots, 39\\}$ est donc **$d = 33$** (avec la relation positive $17 \\times 33 - 40 \\times 14 = 561 - 560 = 1$).",
              verification:
                "Calcul exact : $17 \\times 33 = 561 = 14 \\times 40 + 1$. Unicité : si $17d' \\equiv 1 \\pmod{40}$, alors $17(d' - 33) \\equiv 0 \\pmod{40}$, donc par Gauss $40 \\mid (d' - 33)$, d’où $d' = 33$ dans $\\{1, \\dots, 39\\}$.",
              pitfalls:
                "Se tromper de signe en remontant l’algorithme d’Euclide : **toujours** recalculer $17u - 40v$ numériquement à la fin pour vérifier qu’on obtient $+1$ et non $-1$ !"
            },
            {
              label: "3",
              points: 1,
              statement:
                "Résoudre dans $\\mathbb{Z}^2$ l’équation diophantienne :\n" +
                "$$(E) : 17x - 40y = 3.$$",
              decoding:
                "Rédaction canonique exigée en 4 étapes : (1) solution particulière obtenue en multipliant Bézout par $3$, (2) soustraction membre à membre, (3) **théorème de Gauss** (en citant $\\mathrm{pgcd}(17, 40) = 1$), (4) **réciproque** explicite !",
              hint:
                "De $17(-7) - 40(-3) = 1$, multipliez par $3$ pour obtenir $(-21, -9)$, ou réduisez en $(19, 8)$ (en ajoutant $(40, 17)$) pour des coefficients positifs plus esthétiques !",
              solution:
                "**1. Solution particulière :** en multipliant par $3$ l’égalité $17(-7) - 40(-3) = 1$, on obtient $17(-21) - 40(-9) = 3$. En ajoutant $(40, 17)$ pour manipuler des entiers positifs, le couple $(x_0, y_0) = (19, 8)$ vérifie :\n" +
                "$$17 \\times 19 - 40 \\times 8 = 323 - 320 = 3.$$\n\n" +
                "**2. Sens direct (analyse) :** soit $(x, y) \\in \\mathbb{Z}^2$ une solution de $(E)$. En soustrayant membre à membre $17x - 40y = 3$ et $17 \\times 19 - 40 \\times 8 = 3$, on obtient :\n" +
                "$$17(x - 19) = 40(y - 8).$$\n" +
                "Ainsi, $40$ divise $17(x - 19)$. Or, d’après la question 2, $\\mathrm{pgcd}(40, 17) = 1$. D’après le **théorème de Gauss**, $40$ divise $(x - 19)$ : il existe donc $k \\in \\mathbb{Z}$ tel que :\n" +
                "$$x - 19 = 40k \\iff x = 19 + 40k.$$\n" +
                "En reportant dans $17(x - 19) = 40(y - 8)$ :\n" +
                "$$17 \\times 40k = 40(y - 8) \\iff y - 8 = 17k \\iff y = 8 + 17k.$$\n\n" +
                "**3. Réciproque (synthèse) :** pour tout $k \\in \\mathbb{Z}$, testons le couple $(19 + 40k\\,;\\,8 + 17k)$ :\n" +
                "$$17(19 + 40k) - 40(8 + 17k) = 323 + 680k - 320 - 680k = 3.$$\n" +
                "La réciproque est vérifiée.\n\n" +
                "**Conclusion :** l’ensemble des solutions de $(E)$ dans $\\mathbb{Z}^2$ est :\n" +
                "$$\\mathcal{S} = \\big\\{(19 + 40k\\,;\\,8 + 17k) \\mid k \\in \\mathbb{Z}\\big\\}.$$",
              verification:
                "Pour $k = -1$, on retrouve bien $(-21\\,;\\,-9)$ ; pour $k = 1$, $(59\\,;\\,25)$ vérifie $17(59) - 40(25) = 1\\,003 - 1\\,000 = 3$.",
              pitfalls:
                "Oublier la **réciproque** (elle vaut systématiquement $0{,}25$ point au barème du jury !) ou oublier de justifier $\\mathrm{pgcd}(17, 40) = 1$ avant le théorème de Gauss."
            },
            {
              label: "4",
              points: 0.75,
              statement:
                "On met en place un chiffrement RSA avec les deux nombres premiers $p = 5$ et $q = 11$, le module $N = pq = 55$, l’exposant public $e = 17$ (vérifiant $\\mathrm{pgcd}(e, (p-1)(q-1)) = 1$) et la clé privée $d = 33$. Pour chiffrer un message $M \\in \\{0, \\dots, 54\\}$, on calcule le reste $C$ de $M^{17}$ modulo $55$. Chiffrer le message $M = 2$.",
              decoding:
                "Application de l’**exponentiation rapide** (carrés successifs modulo $55$) : on écrit $17 = 16 + 1 = 2^4 + 2^0$ et l’on réduit modulo $55$ à chaque étape pour garder de tout petits nombres.",
              hint:
                "Calculez successivement $2^2, 2^4, 2^8, 2^{16}$ modulo $55$ (n’hésitez pas à utiliser des représentants négatifs comme $36 \\equiv -19 \\pmod{55}$), puis multipliez par $2$.",
              solution:
                "On calcule $2^{17} \\pmod{55}$ par élévations au carré successives (puisque $17 = 16 + 1$) :\n" +
                "$$\\begin{aligned}\n" +
                "2^1 &\\equiv 2 \\pmod{55} \\\\\n" +
                "2^2 &\\equiv 4 \\pmod{55} \\\\\n" +
                "2^4 &\\equiv 16 \\pmod{55} \\\\\n" +
                "2^8 &\\equiv 16^2 = 256 = 4 \\times 55 + 36 \\equiv 36 \\equiv -19 \\pmod{55} \\\\\n" +
                "2^{16} &\\equiv (-19)^2 = 361 = 6 \\times 55 + 31 \\equiv 31 \\pmod{55}.\n" +
                "\\end{aligned}$$\n\n" +
                "Par conséquent :\n" +
                "$$2^{17} = 2^{16} \\times 2^1 \\equiv 31 \\times 2 = 62 = 55 + 7 \\equiv 7 \\pmod{55}.$$\n\n" +
                "Comme $0 \\le 7 < 55$, le message chiffré est **$C = 7$**.",
              verification:
                "Double contrôle via le théorème chinois : $2^{17} = (2^4)^4 \\cdot 2 \\equiv 2 \\pmod 5$ (et $7 \\equiv 2 \\pmod 5$) ; $2^{17} = 2^{10} \\cdot 2^7 \\equiv 1 \\cdot 128 \\equiv 7 \\pmod{11}$ (et $7 \\equiv 7 \\pmod{11}$). Irréfutable !",
              pitfalls:
                "Tenter de calculer $2^{17} = 131\\,072$ puis de diviser par $55$ à la main : risque d’erreur bien plus élevé que l’exponentiation rapide."
            },
            {
              label: "5",
              points: 0.75,
              statement:
                "Déchiffrer le message reçu $C = 7$ en calculant le reste de $C^{33}$ modulo $55$ par exponentiation rapide, et vérifier que l’on retrouve bien le message original $M = 2$.",
              decoding:
                "Même méthode avec $33 = 32 + 1 = 2^5 + 2^0$ : cinq élévations au carré et une multiplication suffisent !",
              hint:
                "Utilisez $7^2 = 49 \\equiv -6 \\pmod{55}$, ce qui rend $7^4 \\equiv 36 \\equiv -19 \\pmod{55}$ immédiat !",
              solution:
                "Comme $33 = 32 + 1$, calculons les puissances successives $7^{2^k}$ modulo $55$ :\n" +
                "$$\\begin{aligned}\n" +
                "7^1 &\\equiv 7 \\pmod{55} \\\\\n" +
                "7^2 &= 49 \\equiv -6 \\pmod{55} \\\\\n" +
                "7^4 &\\equiv (-6)^2 = 36 \\equiv -19 \\pmod{55} \\\\\n" +
                "7^8 &\\equiv (-19)^2 = 361 = 6 \\times 55 + 31 \\equiv 31 \\pmod{55} \\\\\n" +
                "7^{16} &\\equiv 31^2 = 961 = 17 \\times 55 + 26 \\equiv 26 \\pmod{55} \\\\\n" +
                "7^{32} &\\equiv 26^2 = 676 = 12 \\times 55 + 16 \\equiv 16 \\pmod{55}.\n" +
                "\\end{aligned}$$\n\n" +
                "Ainsi :\n" +
                "$$7^{33} = 7^{32} \\times 7^1 \\equiv 16 \\times 7 = 112 = 2 \\times 55 + 2 \\equiv 2 \\pmod{55}.$$\n\n" +
                "On retrouve exactement le message clair **$M = 2$** !",
              verification:
                "Contrôle des divisions : $17 \\times 55 = 935$, $961 - 935 = 26$ ; $12 \\times 55 = 660$, $676 - 660 = 16$ ; $2 \\times 55 = 110$, $112 - 110 = 2$. Exact !",
              pitfalls:
                "Erreur de calcul sur $31^2 = 961$ ou $26^2 = 676$ : utiliser $-24$ à la place de $31$ ou vérifier chaque reste en multipliant par $55$."
            },
            {
              label: "6",
              points: 1,
              statement:
                "Démontrer, à l’aide du petit théorème de Fermat et d’un corollaire du théorème de Gauss, que pour **tout** entier $M \\in \\{0, 1, \\dots, 54\\}$,\n" +
                "$$\\left(M^{17}\\right)^{33} \\equiv M \\pmod{55}.$$",
              decoding:
                "Preuve complète de la validité du déchiffrement RSA, **sans même supposer $\\mathrm{pgcd}(M, 55) = 1$** ! Le secret : démontrer séparément la congruence modulo $5$ et modulo $11$ (par disjonction de cas : divisible ou non par $p$), puis recoller modulo $5 \\times 11 = 55$ grâce à Gauss.",
              hint:
                "Écrivez $17 \\times 33 = 561 = 1 + 14 \\times 40 = 1 + 140 \\times 4 = 1 + 56 \\times 10$. Traitez modulo $5$ puis modulo $11$, et concluez parce que $\\mathrm{pgcd}(5, 11) = 1$.",
              solution:
                "D’après la question 2, $17 \\times 33 = 561 = 1 + 14 \\times 40$. Soit $M \\in \\{0, \\dots, 54\\}$ un message quelconque. Montrons que $M^{561} \\equiv M \\pmod{5}$ et $M^{561} \\equiv M \\pmod{11}$.\n\n" +
                "**1. Congruence modulo $5$ :**\n" +
                "- Si $5 \\mid M$, alors $M \\equiv 0 \\pmod{5}$, donc $M^{561} \\equiv 0 \\equiv M \\pmod{5}$.\n" +
                "- Si $5 \\nmid M$, comme $5$ est premier, le petit théorème de Fermat donne $M^4 \\equiv 1 \\pmod{5}$. Or $561 = 1 + 140 \\times 4$, d’où :\n" +
                "$$M^{561} = M \\times \\left(M^4\\right)^{140} \\equiv M \\times 1^{140} = M \\pmod{5}.$$\n" +
                "Dans tous les cas, **$5 \\mid (M^{561} - M)$**.\n\n" +
                "**2. Congruence modulo $11$ :**\n" +
                "- Si $11 \\mid M$, alors $M \\equiv 0 \\pmod{11}$, donc $M^{561} \\equiv 0 \\equiv M \\pmod{11}$.\n" +
                "- Si $11 \\nmid M$, comme $11$ est premier, le petit théorème de Fermat donne $M^{10} \\equiv 1 \\pmod{11}$. Or $561 = 1 + 56 \\times 10$, d’où :\n" +
                "$$M^{561} = M \\times \\left(M^{10}\\right)^{56} \\equiv M \\times 1^{56} = M \\pmod{11}.$$\n" +
                "Dans tous les cas, **$11 \\mid (M^{561} - M)$**.\n\n" +
                "**3. Recollement par le corollaire du théorème de Gauss :**\n" +
                "L’entier $M^{561} - M$ est divisible à la fois par $5$ et par $11$. Comme $\\mathrm{pgcd}(5, 11) = 1$, le corollaire du théorème de Gauss assure que leur produit $5 \\times 11 = 55$ divise $M^{561} - M$, c’est-à-dire :\n" +
                "$$\\left(M^{17}\\right)^{33} = M^{561} \\equiv M \\pmod{55}.$$\n" +
                "Le déchiffrement RSA restitue donc exactement **tout** message $M \\in \\{0, \\dots, 54\\}$ !",
              verification:
                "Test sur un multiple de $5$ (ex. $M = 5$) : $5^{561} \\equiv 0 \\equiv 5 \\pmod 5$, et $5^{10} \\equiv 1 \\pmod{11} \\implies 5^{561} \\equiv 5 \\pmod{11}$, donc $5^{561} \\equiv 5 \\pmod{55}$ !",
              pitfalls:
                "Appliquer le petit théorème de Fermat modulo $5$ ou $11$ **sans** traiter le cas où $5 \\mid M$ ou $11 \\mid M$ : c’est l’oubli classique qui prive d’une copie parfaite !"
            }
          ]
        },

        /* ---------------------------------------------------------------------
           SUJET 5 — EXERCICE 3 (5 pts)
           --------------------------------------------------------------------- */
        {
          number: 3,
          title: "Matrices, diagonalisation et résolution d’un système de suites couplées",
          points: 5,
          recommendedTime: "55 min",
          themes: ["Calcul matriciel", "Matrice inverse", "Diagonalisation", "Suites couplées"],
          context:
            "On considère les deux suites réelles $(a_n)$ et $(b_n)$ définies par $a_0 = 2$, $b_0 = 1$ et, pour tout entier naturel $n$ :\n" +
            "$$\\begin{cases} a_{n+1} = 3a_n - b_n \\\\ b_{n+1} = 2a_n. \\end{cases}$$\n" +
            "Pour tout $n \\in \\mathbb{N}$, on pose le vecteur colonne $X_n = \\begin{pmatrix} a_n \\\\ b_n \\end{pmatrix}$, et l’on introduit les matrices :\n" +
            "$$A = \\begin{pmatrix} 3 & -1 \\\\ 2 & 0 \\end{pmatrix} \\qquad \\text{et} \\qquad P = \\begin{pmatrix} 1 & 1 \\\\ 2 & 1 \\end{pmatrix}.$$",
          svg: "",
          questions: [
            {
              label: "1",
              points: 0.75,
              statement:
                "Calculer $a_1, b_1, a_2, b_2$. Vérifier que pour tout $n \\in \\mathbb{N}$, $X_{n+1} = A X_n$, puis démontrer par récurrence que $X_n = A^n X_0$ pour tout $n \\in \\mathbb{N}$.",
              decoding:
                "Traduction matricielle d’un système linéaire récurrent à deux suites couplées. Par convention $A^0 = I_2$.",
              hint:
                "Vérifiez le produit $A X_n$ ligne par ligne, puis menez une récurrence propre utilisant l’associativité du produit matriciel.",
              solution:
                "**1. Premiers termes :**\n" +
                "- $a_1 = 3a_0 - b_0 = 3(2) - 1 = 5$ et $b_1 = 2a_0 = 4$ ;\n" +
                "- $a_2 = 3a_1 - b_1 = 3(5) - 4 = 11$ et $b_2 = 2a_1 = 10$.\n\n" +
                "**2. Relation matricielle :** pour tout $n \\in \\mathbb{N}$ :\n" +
                "$$A X_n = \\begin{pmatrix} 3 & -1 \\\\ 2 & 0 \\end{pmatrix} \\begin{pmatrix} a_n \\\\ b_n \\end{pmatrix} = \\begin{pmatrix} 3a_n - b_n \\\\ 2a_n + 0 \\cdot b_n \\end{pmatrix} = \\begin{pmatrix} a_{n+1} \\\\ b_{n+1} \\end{pmatrix} = X_{n+1}.$$\n\n" +
                "**3. Récurrence pour $X_n = A^n X_0$ :**\n" +
                "- **Initialisation ($n = 0$) :** $A^0 X_0 = I_2 X_0 = X_0$, donc la propriété est vraie au rang $0$.\n" +
                "- **Hérédité :** soit $k \\in \\mathbb{N}$ tel que $X_k = A^k X_0$. Alors :\n" +
                "$$X_{k+1} = A X_k = A(A^k X_0) = (A \\cdot A^k) X_0 = A^{k+1} X_0.$$\n" +
                "- **Conclusion :** pour tout $n \\in \\mathbb{N}$, $X_n = A^n X_0$.",
              verification:
                "Test au rang $2$ : $A^2 = \\begin{pmatrix} 7 & -3 \\\\ 6 & -2 \\end{pmatrix}$, et $A^2 X_0 = \\begin{pmatrix} 14 - 3 \\\\ 12 - 2 \\end{pmatrix} = \\begin{pmatrix} 11 \\\\ 10 \\end{pmatrix} = X_2$.",
              pitfalls:
                "Écrire $X_{k+1} = X_k A$ (le produit matriciel n’est pas commutatif et les dimensions $(2\\times 1) \\times (2\\times 2)$ sont même incompatibles !)."
            },
            {
              label: "2",
              points: 1,
              statement:
                "Démontrer que la matrice $P$ est inversible et calculer son inverse $P^{-1}$. Calculer ensuite la matrice $D = P^{-1} A P$ et vérifier qu’elle est diagonale.",
              decoding:
                "Pour une matrice $2 \\times 2$, $M = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$ est inversible si et seulement si $\\det(M) = ad - bc \\neq 0$, et alors $M^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$.",
              hint:
                "Calculez $\\det(P) = -1$, déduisez $P^{-1}$ (entière !), puis effectuez $(P^{-1} A)P$ ou $P^{-1}(AP)$ en respectant scrupuleusement l’ordre des facteurs.",
              solution:
                "**1. Inversibilité et calcul de $P^{-1}$ :**\n" +
                "$$\\det(P) = 1 \\times 1 - 1 \\times 2 = 1 - 2 = -1 \\neq 0.$$\n" +
                "La matrice $P$ est donc inversible et son inverse est :\n" +
                "$$P^{-1} = \\frac{1}{-1}\\begin{pmatrix} 1 & -1 \\\\ -2 & 1 \\end{pmatrix} = \\begin{pmatrix} -1 & 1 \\\\ 2 & -1 \\end{pmatrix}.$$\n\n" +
                "**2. Calcul de $D = P^{-1} A P$ :** calculons d’abord $AP$ :\n" +
                "$$A P = \\begin{pmatrix} 3 & -1 \\\\ 2 & 0 \\end{pmatrix} \\begin{pmatrix} 1 & 1 \\\\ 2 & 1 \\end{pmatrix} = \\begin{pmatrix} 3 - 2 & 3 - 1 \\\\ 2 + 0 & 2 + 0 \\end{pmatrix} = \\begin{pmatrix} 1 & 2 \\\\ 2 & 2 \\end{pmatrix}.$$\n" +
                "Puis multiplions à gauche par $P^{-1}$ :\n" +
                "$$D = P^{-1}(AP) = \\begin{pmatrix} -1 & 1 \\\\ 2 & -1 \\end{pmatrix} \\begin{pmatrix} 1 & 2 \\\\ 2 & 2 \\end{pmatrix} = \\begin{pmatrix} -1 + 2 & -2 + 2 \\\\ 2 - 2 & 4 - 2 \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 2 \\end{pmatrix}.$$\n\n" +
                "La matrice $D = \\begin{pmatrix} 1 & 0 \\\\ 0 & 2 \\end{pmatrix}$ est bien **diagonale** (les colonnes de $P$ sont les vecteurs propres de $A$ associés aux valeurs propres $1$ et $2$).",
              verification:
                "Contrôle immédiat : $P P^{-1} = \\begin{pmatrix} 1 & 1 \\\\ 2 & 1 \\end{pmatrix}\\begin{pmatrix} -1 & 1 \\\\ 2 & -1 \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} = I_2$, et $A P = P D$ vérifie bien $A\\begin{pmatrix}1\\\\2\\end{pmatrix} = 1\\begin{pmatrix}1\\\\2\\end{pmatrix}$ et $A\\begin{pmatrix}1\\\\1\\end{pmatrix} = 2\\begin{pmatrix}1\\\\1\\end{pmatrix}$ !",
              pitfalls:
                "Intervertir l’ordre de multiplication ($P A P^{-1}$ au lieu de $P^{-1} A P$) : cela ne donnerait pas une matrice diagonale !"
            },
            {
              label: "3",
              points: 1,
              statement:
                "Exprimer $A$ en fonction de $P$, $D$ et $P^{-1}$, puis démontrer par récurrence que pour tout entier naturel $n$, $A^n = P D^n P^{-1}$.",
              decoding:
                "Preuve canonique de la puissance d’une matrice diagonalisable : le télescopage central $P^{-1} P = I_2$ fait toute la magie de la diagonalisation !",
              hint:
                "Multipliez $D = P^{-1} A P$ à gauche par $P$ et à droite par $P^{-1}$ pour obtenir $A = P D P^{-1}$, puis menez la récurrence.",
              solution:
                "**1. Expression de $A$ :** en multipliant l’égalité $P^{-1} A P = D$ à gauche par $P$ et à droite par $P^{-1}$ :\n" +
                "$$P (P^{-1} A P) P^{-1} = P D P^{-1} \\iff I_2 A I_2 = P D P^{-1} \\iff A = P D P^{-1}.$$\n\n" +
                "**2. Récurrence :** pour tout $n \\in \\mathbb{N}$, notons $\\mathcal{P}(n)$ : « $A^n = P D^n P^{-1}$ ».\n" +
                "- **Initialisation ($n = 0$) :** $P D^0 P^{-1} = P I_2 P^{-1} = P P^{-1} = I_2 = A^0$. Donc $\\mathcal{P}(0)$ est vraie.\n" +
                "- **Hérédité :** soit $k \\in \\mathbb{N}$ tel que $A^k = P D^k P^{-1}$. Alors :\n" +
                "$$\\begin{aligned}\n" +
                "A^{k+1} = A^k A &= \\left(P D^k P^{-1}\\right)\\left(P D P^{-1}\\right) \\\\\n" +
                "&= P D^k (P^{-1} P) D P^{-1} \\\\\n" +
                "&= P D^k I_2 D P^{-1} \\\\\n" +
                "&= P D^{k+1} P^{-1}.\n" +
                "\\end{aligned}$$\n" +
                "Donc $\\mathcal{P}(k + 1)$ est vraie.\n" +
                "- **Conclusion :** pour tout $n \\in \\mathbb{N}$, $A^n = P D^n P^{-1}$.",
              verification:
                "Remarquons que l’on n’a jamais commuté deux matrices : seule l’associativité du produit matriciel et $P^{-1} P = I_2$ ont été utilisées !",
              pitfalls:
                "Écrire $A^n = (P D P^{-1})^n = P^n D^n (P^{-1})^n$ : c’est **FAUX** en général car $P$ et $D$ ne commutent pas !"
            },
            {
              label: "4",
              points: 1.25,
              statement:
                "Donner l’expression de $D^n$ pour tout $n \\in \\mathbb{N}$, en déduire l’expression explicite de la matrice $A^n$, puis celles de $a_n$ et $b_n$ en fonction de $n$.",
              decoding:
                "La puissance $n$-ième d’une matrice diagonale s’obtient en élevant chaque coefficient diagonal à la puissance $n$. Il ne reste ensuite que deux produits de matrices $2 \\times 2$ à mener sans faute de signe.",
              hint:
                "Calculez d’abord $P D^n$, puis $(P D^n) P^{-1}$, et enfin multipliez $A^n$ par $X_0 = \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$.",
              solution:
                "**1. Puissance de la matrice diagonale $D$ :** pour tout $n \\in \\mathbb{N}$ :\n" +
                "$$D^n = \\begin{pmatrix} 1^n & 0 \\\\ 0 & 2^n \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 2^n \\end{pmatrix}.$$\n\n" +
                "**2. Calcul explicite de $A^n = P D^n P^{-1}$ :**\n" +
                "$$P D^n = \\begin{pmatrix} 1 & 1 \\\\ 2 & 1 \\end{pmatrix} \\begin{pmatrix} 1 & 0 \\\\ 0 & 2^n \\end{pmatrix} = \\begin{pmatrix} 1 & 2^n \\\\ 2 & 2^n \\end{pmatrix}.$$\n" +
                "Puis :\n" +
                "$$\\begin{aligned}\n" +
                "A^n = (P D^n) P^{-1} &= \\begin{pmatrix} 1 & 2^n \\\\ 2 & 2^n \\end{pmatrix} \\begin{pmatrix} -1 & 1 \\\\ 2 & -1 \\end{pmatrix} \\\\\n" +
                "&= \\begin{pmatrix} -1 + 2 \\cdot 2^n & 1 - 2^n \\\\ -2 + 2 \\cdot 2^n & 2 - 2^n \\end{pmatrix} \\\\\n" +
                "&= \\begin{pmatrix} 2^{n+1} - 1 & 1 - 2^n \\\\ 2^{n+1} - 2 & 2 - 2^n \\end{pmatrix}.\n" +
                "\\end{aligned}$$\n\n" +
                "**3. Expressions explicites de $a_n$ et $b_n$ :** comme $X_n = A^n X_0$ avec $X_0 = \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$ :\n" +
                "$$\\begin{aligned}\n" +
                "a_n &= 2(2^{n+1} - 1) + 1(1 - 2^n) = 4 \\cdot 2^n - 2 + 1 - 2^n = 3 \\cdot 2^n - 1, \\\\\n" +
                "b_n &= 2(2^{n+1} - 2) + 1(2 - 2^n) = 4 \\cdot 2^n - 4 + 2 - 2^n = 3 \\cdot 2^n - 2.\n" +
                "\\end{aligned}$$",
              verification:
                "Garde-fou indispensable sur $n = 0, 1, 2$ :\n" +
                "- $n = 0$ : $A^0 = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$, $a_0 = 3 - 1 = 2$, $b_0 = 3 - 2 = 1$ ;\n" +
                "- $n = 1$ : $A^1 = \\begin{pmatrix} 3 & -1 \\\\ 2 & 0 \\end{pmatrix} = A$, $a_1 = 6 - 1 = 5$, $b_1 = 6 - 2 = 4$ ;\n" +
                "- $n = 2$ : $a_2 = 12 - 1 = 11$, $b_2 = 12 - 2 = 10$. 100 % exact !",
              pitfalls:
                "Oublier de tester la formule finale de $A^n$ pour $n = 0$ et $n = 1$ : ce contrôle prend 15 secondes et détecte 100 % des erreurs de calcul matriciel !"
            },
            {
              label: "5",
              points: 1,
              statement:
                "Déterminer les limites des suites $(a_n)$, $(b_n)$ et du quotient $\\frac{b_n}{a_n}$ lorsque $n \\to +\\infty$. Montrer enfin que la suite $(a_n - b_n)$ est constante (et retrouver directement cette invariance à partir du système initial).",
              decoding:
                "Étude asymptotique classique : factoriser par le terme exponentiel dominant $2^n$ pour lever la forme indéterminée $\\frac{+\\infty}{+\\infty}$ du quotient.",
              hint:
                "Divisez numérateur et dénominateur de $\\frac{b_n}{a_n}$ par $2^n$, puis calculez $a_{n+1} - b_{n+1}$ directement à partir du système de l’énoncé.",
              solution:
                "**1. Limites de $(a_n)$ et $(b_n)$ :** comme $2 > 1$, $\\lim_{n \\to +\\infty} 2^n = +\\infty$, d’où :\n" +
                "$$\\lim_{n \\to +\\infty} a_n = +\\infty \\qquad \\text{et} \\qquad \\lim_{n \\to +\\infty} b_n = +\\infty.$$\n\n" +
                "**2. Limite du quotient $\\frac{b_n}{a_n}$ :** pour tout $n \\in \\mathbb{N}$, $a_n = 3 \\cdot 2^n - 1 \\ge 2 > 0$, et en factorisant par $2^n$ :\n" +
                "$$\\frac{b_n}{a_n} = \\frac{3 \\cdot 2^n - 2}{3 \\cdot 2^n - 1} = \\frac{3 - \\frac{2}{2^n}}{3 - \\frac{1}{2^n}}.$$\n" +
                "Comme $\\lim_{n \\to +\\infty} \\frac{1}{2^n} = 0$, par quotient de limites :\n" +
                "$$\\lim_{n \\to +\\infty} \\frac{b_n}{a_n} = \\frac{3}{3} = 1.$$\n" +
                "*(Interprétation algébrique : $X_n$ s’aligne asymptotiquement sur le vecteur propre $\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$ associé à la valeur propre dominante $\\lambda_2 = 2$ !)*\n\n" +
                "**3. Invariant $a_n - b_n$ :**\n" +
                "- D’après les formules explicites : $a_n - b_n = (3 \\cdot 2^n - 1) - (3 \\cdot 2^n - 2) = 1$ pour tout $n \\in \\mathbb{N}$.\n" +
                "- Directement à partir du système : pour tout $n \\in \\mathbb{N}$,\n" +
                "$$a_{n+1} - b_{n+1} = (3a_n - b_n) - 2a_n = a_n - b_n.$$\n" +
                "La suite $(a_n - b_n)$ est donc constante égale à son premier terme $a_0 - b_0 = 2 - 1 = 1$.",
              verification:
                "Astuce de l’Agrégé : puisque $b_n = a_n - 1$, on pouvait même résoudre tout l’exercice sans matrices via la suite arithmético-géométrique $a_{n+1} = 2a_n + 1$ !",
              pitfalls:
                "Écrire $\\lim \\frac{3 \\cdot 2^n - 2}{3 \\cdot 2^n - 1} = 1$ sans lever explicitement la forme indéterminée par factorisation de $2^n$."
            }
          ]
        },

        /* ---------------------------------------------------------------------
           SUJET 5 — EXERCICE 4 (5 pts)
           --------------------------------------------------------------------- */
        {
          number: 4,
          title: "Graphe probabiliste et chaîne de Markov à 3 états",
          points: 5,
          recommendedTime: "55 min",
          themes: ["Graphes probabilistes", "Chaînes de Markov", "Distribution invariante", "Convergence"],
          context:
            "Une plateforme de streaming culturel classe chaque mois ses abonnés en trois états :\n" +
            "- état $1$ ($S$) : formule **Standard** ($10$ €/mois) ;\n" +
            "- état $2$ ($P$) : formule **Premium** ($18$ €/mois) ;\n" +
            "- état $3$ ($I$) : compte **Inactif** ($0$ €/mois).\n\n" +
            "D’un mois au suivant, l’évolution d’un utilisateur est modélisée par la chaîne de Markov à $3$ états représentée par le graphe probabiliste pondéré ci-dessous. Au mois $0$, la répartition initiale du parc est $\\pi_0 = \\begin{pmatrix} 0{,}5 & 0{,}3 & 0{,}2 \\end{pmatrix}$.",
          svg:
            '<svg viewBox="0 0 540 265" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Graphe probabiliste d une chaîne de Markov à 3 états S, P et I">' +
            '<defs>' +
            '<marker id="arr-s5e4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">' +
            '<path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>' +
            '</marker>' +
            '<marker id="arr-s5e4-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">' +
            '<path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>' +
            '</marker>' +
            '</defs>' +
            '<rect width="540" height="265" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>' +
            '<text x="20" y="24" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#1e3a8a">Graphe probabiliste de transition mensuelle entre les états S, P et I</text>' +
            '<path d="M 122 108 C 72 62, 72 158, 122 132" fill="none" stroke="#1d4ed8" stroke-width="1.6" marker-end="url(#arr-s5e4-blue)"/>' +
            '<text x="64" y="124" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="#1d4ed8">0,6</text>' +
            '<path d="M 418 108 C 468 62, 468 158, 418 132" fill="none" stroke="#047857" stroke-width="1.6" marker-end="url(#arr-s5e4)"/>' +
            '<text x="459" y="124" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="#047857">0,6</text>' +
            '<path d="M 255 227 C 218 262, 322 262, 285 227" fill="none" stroke="#64748b" stroke-width="1.6" marker-end="url(#arr-s5e4)"/>' +
            '<text x="270" y="256" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="#475569">0,4</text>' +
            '<path d="M 164 104 Q 270 62 374 104" fill="none" stroke="#1d4ed8" stroke-width="1.7" marker-end="url(#arr-s5e4-blue)"/>' +
            '<text x="270" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="#1d4ed8">0,3</text>' +
            '<path d="M 374 130 Q 270 162 164 130" fill="none" stroke="#334155" stroke-width="1.7" marker-end="url(#arr-s5e4)"/>' +
            '<text x="270" y="156" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="#334155">0,2</text>' +
            '<path d="M 150 144 Q 178 195 244 210" fill="none" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-s5e4)"/>' +
            '<text x="166" y="198" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="#334155">0,1</text>' +
            '<path d="M 252 195 Q 222 152 166 136" fill="none" stroke="#b45309" stroke-width="1.6" marker-end="url(#arr-s5e4)"/>' +
            '<text x="215" y="172" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="#b45309">0,4</text>' +
            '<path d="M 390 144 Q 362 195 296 210" fill="none" stroke="#334155" stroke-width="1.6" marker-end="url(#arr-s5e4)"/>' +
            '<text x="364" y="198" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="#334155">0,2</text>' +
            '<path d="M 288 195 Q 318 152 374 136" fill="none" stroke="#b45309" stroke-width="1.6" marker-end="url(#arr-s5e4)"/>' +
            '<text x="315" y="172" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="#b45309">0,2</text>' +
            '<circle cx="144" cy="120" r="24" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.2"/>' +
            '<text x="144" y="125" text-anchor="middle" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#1e3a8a">S</text>' +
            '<circle cx="396" cy="120" r="24" fill="#f2fbf7" stroke="#047857" stroke-width="2.2"/>' +
            '<text x="396" y="125" text-anchor="middle" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#047857">P</text>' +
            '<circle cx="270" cy="212" r="24" fill="#f8fafc" stroke="#475569" stroke-width="2.2"/>' +
            '<text x="270" y="217" text-anchor="middle" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#334155">I</text>' +
            '</svg>',
          questions: [
            {
              label: "1",
              points: 0.75,
              statement:
                "Construire la matrice de transition $P$ associée au graphe probabiliste ci-dessus (en rangeant les états dans l’ordre $S$, $P$, $I$) et vérifier qu’il s’agit bien d’une matrice stochastique.",
              decoding:
                "Convention officielle du programme : la **ligne $i$** contient les probabilités de transition **à partir de l’état $i$** vers les états $1, 2, 3$ (la somme de chaque **ligne** doit valoir $1$, jamais la somme des colonnes !).",
              hint:
                "Lisez successivement toutes les flèches sortantes de $S$, puis de $P$, puis de $I$, et vérifiez que chaque ligne a une somme égale à $1$.",
              solution:
                "En lisant pour chaque sommet (ligne) les poids des arcs sortants vers $(S, P, I)$ :\n" +
                "- Depuis $S$ : $S \\to S$ ($0{,}6$), $S \\to P$ ($0{,}3$), $S \\to I$ ($0{,}1$) ;\n" +
                "- Depuis $P$ : $P \\to S$ ($0{,}2$), $P \\to P$ ($0{,}6$), $P \\to I$ ($0{,}2$) ;\n" +
                "- Depuis $I$ : $I \\to S$ ($0{,}4$), $I \\to P$ ($0{,}2$), $I \\to I$ ($0{,}4$).\n\n" +
                "La matrice de transition $P$ est donc :\n" +
                "$$P = \\begin{pmatrix} 0{,}6 & 0{,}3 & 0{,}1 \\\\ 0{,}2 & 0{,}6 & 0{,}2 \\\\ 0{,}4 & 0{,}2 & 0{,}4 \\end{pmatrix}.$$\n\n" +
                "**Vérification du caractère stochastique :** tous les coefficients de $P$ sont compris dans $[0\\,;\\,1]$ et la somme de chaque ligne vaut :\n" +
                "- ligne $1$ : $0{,}6 + 0{,}3 + 0{,}1 = 1$ ;\n" +
                "- ligne $2$ : $0{,}2 + 0{,}6 + 0{,}2 = 1$ ;\n" +
                "- ligne $3$ : $0{,}4 + 0{,}2 + 0{,}4 = 1$.\n" +
                "$P$ est donc bien une matrice stochastique.",
              verification:
                "Attention à ne pas confondre : la somme des colonnes vaut ici $(1{,}2\\,;\\,1{,}1\\,;\\,0{,}7)$, ce qui est tout à fait normal pour une matrice stochastique (seules les lignes somment à $1$).",
              pitfalls:
                "Écrire la **transposée** de $P$ en plaçant les flèches sortantes en colonnes ! Ce serait catastrophique pour $\\pi_{n+1} = \\pi_n P$."
            },
            {
              label: "2",
              points: 1,
              statement:
                "À partir de la distribution initiale $\\pi_0 = \\begin{pmatrix} 0{,}5 & 0{,}3 & 0{,}2 \\end{pmatrix}$, calculer les distributions $\\pi_1$ et $\\pi_2$ après $1$ mois puis $2$ mois, et interpréter la deuxième composante de $\\pi_2$.",
              decoding:
                "Relation fondamentale d’évolution d’une chaîne de Markov : $\\pi_{n+1} = \\pi_n P$ (multiplication à **droite** du vecteur **ligne** $\\pi_n$ par $P$).",
              hint:
                "Vérifiez après chaque calcul que la somme des trois composantes de $\\pi_1$ puis de $\\pi_2$ vaut exactement $1$ !",
              solution:
                "**1. Distribution au mois $1$ ($\\pi_1 = \\pi_0 P$) :**\n" +
                "$$\\pi_1 = \\begin{pmatrix} 0{,}5 & 0{,}3 & 0{,}2 \\end{pmatrix} \\begin{pmatrix} 0{,}6 & 0{,}3 & 0{,}1 \\\\ 0{,}2 & 0{,}6 & 0{,}2 \\\\ 0{,}4 & 0{,}2 & 0{,}4 \\end{pmatrix}.$$\n" +
                "Calculons chaque composante :\n" +
                "- $x_1 = 0{,}5 \\times 0{,}6 + 0{,}3 \\times 0{,}2 + 0{,}2 \\times 0{,}4 = 0{,}30 + 0{,}06 + 0{,}08 = 0{,}44$ ;\n" +
                "- $y_1 = 0{,}5 \\times 0{,}3 + 0{,}3 \\times 0{,}6 + 0{,}2 \\times 0{,}2 = 0{,}15 + 0{,}18 + 0{,}04 = 0{,}37$ ;\n" +
                "- $z_1 = 0{,}5 \\times 0{,}1 + 0{,}3 \\times 0{,}2 + 0{,}2 \\times 0{,}4 = 0{,}05 + 0{,}06 + 0{,}08 = 0{,}19$.\n" +
                "D’où $\\pi_1 = \\begin{pmatrix} 0{,}44 & 0{,}37 & 0{,}19 \\end{pmatrix}$.\n\n" +
                "**2. Distribution au mois $2$ ($\\pi_2 = \\pi_1 P$) :**\n" +
                "- $x_2 = 0{,}44 \\times 0{,}6 + 0{,}37 \\times 0{,}2 + 0{,}19 \\times 0{,}4 = 0{,}264 + 0{,}074 + 0{,}076 = 0{,}414$ ;\n" +
                "- $y_2 = 0{,}44 \\times 0{,}3 + 0{,}37 \\times 0{,}6 + 0{,}19 \\times 0{,}2 = 0{,}132 + 0{,}222 + 0{,}038 = 0{,}392$ ;\n" +
                "- $z_2 = 0{,}44 \\times 0{,}1 + 0{,}37 \\times 0{,}2 + 0{,}19 \\times 0{,}4 = 0{,}044 + 0{,}074 + 0{,}076 = 0{,}194$.\n" +
                "D’où $\\pi_2 = \\begin{pmatrix} 0{,}414 & 0{,}392 & 0{,}194 \\end{pmatrix}$.\n\n" +
                "**Interprétation :** au bout de $2$ mois, la probabilité qu’un utilisateur choisi au hasard soit en formule Premium ($P$) est de **$0{,}392$**, soit **$39{,}2\\,\\%$** du parc.",
              verification:
                "Sommes de contrôle : $0{,}44 + 0{,}37 + 0{,}19 = 1{,}00$ et $0{,}414 + 0{,}392 + 0{,}194 = 1{,}000$. Parfait !",
              pitfalls:
                "Multiplier les lignes de $P$ au lieu de ses colonnes lors du produit $\\pi_0 P$."
            },
            {
              label: "3",
              points: 1,
              statement:
                "Calculer le coefficient $(P^2)_{1,2}$ (ligne $1$, colonne $2$ de la matrice $P^2$) et donner son interprétation probabiliste précise.",
              decoding:
                "Propriété fondamentale des puissances de la matrice de transition : le coefficient $(P^n)_{i,j}$ est la probabilité conditionnelle de se trouver dans l’état $j$ après $n$ étapes sachant qu’on est parti de l’état $i$.",
              hint:
                "Multipliez la ligne $1$ de $P$ par la colonne $2$ de $P$ : cela somme les probabilités des $3$ chemins de longueur $2$ allant de $S$ à $P$.",
              solution:
                "Le coefficient $(P^2)_{1,2}$ est le produit de la ligne $1$ de $P$ par la colonne $2$ de $P$ :\n" +
                "$$\\begin{aligned}\n" +
                "(P^2)_{1,2} &= 0{,}6 \\times 0{,}3 + 0{,}3 \\times 0{,}6 + 0{,}1 \\times 0{,}2 \\\\\n" +
                "&= 0{,}18 + 0{,}18 + 0{,}02 = 0{,}38.\n" +
                "\\end{aligned}$$\n\n" +
                "**Interprétation probabiliste :** sachant qu’un abonné se trouve en formule Standard ($S$) un mois donné, la probabilité qu’il soit en formule Premium ($P$) **deux mois plus tard** est égale à **$0{,}38$** ($38\\,\\%$). Ce calcul additionne les trois trajectoires possibles en deux mois : $S \\to S \\to P$ ($0{,}18$), $S \\to P \\to P$ ($0{,}18$) et $S \\to I \\to P$ ($0{,}02$).",
              verification:
                "Chaque terme $P_{1,k} P_{k,2}$ est positif et leur somme $0{,}38 \\in [0\\,;\\,1]$.",
              pitfalls:
                "Oublier le chemin passant par l’état Inactif ($S \\to I \\to P$) si l’on raisonne sur le graphe au lieu de faire le produit matriciel."
            },
            {
              label: "4",
              points: 1.25,
              statement:
                "Justifier que la chaîne de Markov admet une unique distribution invariante $\\pi = \\begin{pmatrix} x & y & z \\end{pmatrix}$ vers laquelle $\\pi_n$ converge quelle que soit $\\pi_0$, puis déterminer exactement $\\pi$ en résolvant le système $\\pi P = \\pi$ avec $x + y + z = 1$.",
              decoding:
                "Ne jamais oublier : (1) justifier l’existence, l’unicité et la convergence grâce au **critère des coefficients strictement positifs** de $P$, (2) les $3$ équations de $\\pi P = \\pi$ sont toujours redondantes (leur somme vaut $0 = 0$), il est donc **impératif** d’ajouter la contrainte de normalisation $x + y + z = 1$ !",
              hint:
                "Écrivez les deux premières équations de $\\pi P = \\pi$ avec $x + y + z = 1$, éliminez $2z$ pour obtenir $x = y$, puis déduisez $z = \\frac{1}{2}x$.",
              solution:
                "**1. Existence, unicité et convergence :** tous les coefficients de la matrice de transition $P$ sont **strictement positifs** (le plus petit vaut $0{,}1 > 0$). D’après le théorème de convergence des chaînes de Markov, la chaîne admet une **unique distribution invariante** $\\pi = \\begin{pmatrix} x & y & z \\end{pmatrix}$, et pour toute distribution initiale $\\pi_0$, la suite $(\\pi_n)$ converge vers $\\pi$.\n\n" +
                "**2. Résolution exacte de $\\pi P = \\pi$ et $x + y + z = 1$ :**\n" +
                "$$\\begin{cases}\n" +
                "0{,}6x + 0{,}2y + 0{,}4z = x \\\\\n" +
                "0{,}3x + 0{,}6y + 0{,}2z = y \\\\\n" +
                "0{,}1x + 0{,}2y + 0{,}4z = z \\\\\n" +
                "x + y + z = 1\n" +
                "\\end{cases}\n" +
                "\\iff\n" +
                "\\begin{cases}\n" +
                "-0{,}4x + 0{,}2y + 0{,}4z = 0 \\quad (L_1) \\\\\n" +
                "0{,}3x - 0{,}4y + 0{,}2z = 0 \\quad (L_2) \\\\\n" +
                "x + y + z = 1 \\quad (L_4)\n" +
                "\\end{cases}$$\n" +
                "*(la troisième équation étant $-(L_1 + L_2)$, elle est automatiquement vérifiée).*\n\n" +
                "Multiplions $(L_1)$ par $5$ et $(L_2)$ par $10$ :\n" +
                "- $(L_1) \\iff -2x + y + 2z = 0 \\iff 2z = 2x - y$ ;\n" +
                "- $(L_2) \\iff 3x - 4y + 2z = 0$.\n\n" +
                "En substituant $2z = 2x - y$ dans $(L_2)$ :\n" +
                "$$3x - 4y + (2x - y) = 0 \\iff 5x - 5y = 0 \\iff y = x.$$\n" +
                "En reportant $y = x$ dans $2z = 2x - y$, on obtient $2z = x$, soit $z = \\frac{1}{2}x$.\n" +
                "Enfin, $(L_4)$ donne :\n" +
                "$$x + x + \\frac{1}{2}x = 1 \\iff \\frac{5}{2}x = 1 \\iff x = \\frac{2}{5} = 0{,}4.$$\n\n" +
                "D’où $y = 0{,}4$ et $z = 0{,}2$. L’unique distribution invariante est donc :\n" +
                "$$\\pi = \\begin{pmatrix} 0{,}4 & 0{,}4 & 0{,}2 \\end{pmatrix}.$$",
              verification:
                "Vérification matricielle directe $\\pi P$ :\n" +
                "- $0{,}4(0{,}6) + 0{,}4(0{,}2) + 0{,}2(0{,}4) = 0{,}24 + 0{,}08 + 0{,}08 = 0{,}40$ ;\n" +
                "- $0{,}4(0{,}3) + 0{,}4(0{,}6) + 0{,}2(0{,}2) = 0{,}12 + 0{,}24 + 0{,}04 = 0{,}40$ ;\n" +
                "- $0{,}4(0{,}1) + 0{,}4(0{,}2) + 0{,}2(0{,}4) = 0{,}04 + 0{,}08 + 0{,}08 = 0{,}20$.\n" +
                "Et déjà à $n = 2$, $\\pi_2 = (0{,}414\\,;\\,0{,}392\\,;\\,0{,}194)$ approchait $(0{,}4\\,;\\,0{,}4\\,;\\,0{,}2)$ !",
              pitfalls:
                "Oublier l’équation $x + y + z = 1$ (on obtient une infinité de solutions proportionnelles !) ou oublier de justifier la convergence par le fait que les coefficients de $P$ sont strictement positifs."
            },
            {
              label: "5",
              points: 1,
              statement:
                "Exprimer le revenu mensuel moyen $R_n$ par utilisateur au mois $n$ en fonction de $\\pi_n = (x_n\\,;\\,y_n\\,;\\,z_n)$. Calculer le revenu initial $R_0$, déterminer la limite $\\lim_{n \\to +\\infty} R_n$ et conclure sur l’évolution financière à long terme pour la plateforme.",
              decoding:
                "Application concrète de la convergence de $\\pi_n = (x_n, y_n, z_n) \\to (x, y, z)$ à une combinaison linéaire (espérance du revenu).",
              hint:
                "Écrivez $R_n = 10x_n + 18y_n + 0 \\cdot z_n$, puis passez à la limite en utilisant $x_n \\to 0{,}4$ et $y_n \\to 0{,}4$.",
              solution:
                "Au mois $n$, le revenu mensuel moyen par utilisateur est l’espérance :\n" +
                "$$R_n = 10\\,x_n + 18\\,y_n + 0 \\times z_n = 10\\,x_n + 18\\,y_n.$$\n\n" +
                "**Revenu initial ($n = 0$) :**\n" +
                "$$R_0 = 10 \\times 0{,}5 + 18 \\times 0{,}3 = 5 + 5{,}4 = 10{,}40\\text{ euros}.$$\n\n" +
                "**Revenu asymptotique à long terme :** puisque $\\pi_n \\to \\pi = (0{,}4\\,;\\,0{,}4\\,;\\,0{,}2)$, on a $\\lim_{n \\to +\\infty} x_n = 0{,}4$ et $\\lim_{n \\to +\\infty} y_n = 0{,}4$. Par opérations sur les limites :\n" +
                "$$\\lim_{n \\to +\\infty} R_n = 10 \\times 0{,}4 + 18 \\times 0{,}4 = 4 + 7{,}2 = 11{,}20\\text{ euros}.$$\n\n" +
                "**Conclusion :** à long terme, le revenu mensuel moyen par utilisateur se stabilise à **$11{,}20$ €**, soit une progression de **$+0{,}80$ € par abonné** ($+7{,}7\\,\\%$) par rapport à la situation initiale, portée par la montée en gamme vers la formule Premium (qui passe de $30\\,\\%$ à $40\\,\\%$ du parc).",
              verification:
                "Au mois $1$, $R_1 = 10(0{,}44) + 18(0{,}37) = 4{,}4 + 6{,}66 = 11{,}06$ € ; au mois $2$, $R_2 = 10(0{,}414) + 18(0{,}392) = 4{,}14 + 7{,}056 = 11{,}196$ € $\\to 11{,}20$ € !",
              pitfalls:
                "Oublier de justifier la limite de $R_n$ par les limites composante par composante de la suite vectorielle $(\\pi_n)$."
            }
          ]
        }
      ]
    },

    /* =========================================================================
       SUJET 6 : SUJET « MAJORANT & PASSERELLE CPGE MPSI » (SPÉCIALITÉ + EXPERTES)
       ========================================================================= */
    {
      id: "bac-majorant-6",
      exam: "bac",
      track: "Spécialité + Maths Expertes (Passerelle CPGE MPSI)",
      title: "Sujet « Majorant & Passerelle CPGE MPSI » (Spécialité + Expertes)",
      session: "Hors-Série Excellence · Niveau Concours Général & Prépa MPSI",
      durationMinutes: 240,
      totalPoints: 20,
      difficulty: "Majorant & Passerelle CPGE",
      themes: [
        "Racines 5-ièmes de l’unité & Nombre d’or",
        "Équation de Pell-Fermat & Approximation de √2",
        "Série harmonique, Constante d’Euler γ & Suites adjacentes",
        "Ruine du joueur & Chaîne de Markov absorbante"
      ],
      overview:
        "Ce sujet hors-série de très haut niveau est conçu pour les élèves visant **20/20 au Baccalauréat**, le **Concours Général** ou une entrée souveraine en **CPGE scientifique (MPSI / MP2I / PCSI)**. Chacun des quatre exercices reprend un monument des mathématiques classiques entièrement accessible avec les seuls outils de Terminale (Spécialité + Maths Expertes) : calcul exact de $\\cos\\left(\\frac{2\\pi}{5}\\right)$ et pentagone régulier, équation diophantienne de Pell-Fermat par les matrices, existence de la constante d’Euler $\\gamma$ et somme de la série harmonique alternée, et enfin problème historique de la ruine du joueur par les chaînes de Markov absorbantes.\n\n" +
        "**Méthode de travail recommandée :** ne consultez le corrigé qu’après une vraie recherche au brouillon. Chaque question est accompagnée d’un décodage stratégique expliquant *pourquoi* l’idée fonctionne — c’est exactement cet état d’esprit qui fait la différence en classes préparatoires.",
      exercises: [
        /* ---------------------------------------------------------------------
           SUJET 6 — EXERCICE 1 (5 pts)
           --------------------------------------------------------------------- */
        {
          number: 1,
          title: "Racines 5-ièmes de l’unité, valeur exacte de cos(2π/5) et nombre d’or",
          points: 5,
          recommendedTime: "55 min",
          themes: ["Racines de l’unité", "Polynômes complexes", "Trigonométrie exacte", "Nombre d’or"],
          context:
            "On pose $\\omega = e^{i\\frac{2\\pi}{5}}$ et l’on note, dans le plan complexe rapporté au repère orthonormé direct $(O\\,;\\,\\vec{u},\\,\\vec{v})$, $A_k$ le point d’affixe $\\omega^k$ pour $k \\in \\{0, 1, 2, 3, 4\\}$. Ces cinq points forment un **pentagone régulier** inscrit dans le cercle unité. On rappelle que le **nombre d’or** est l’unique solution positive de $x^2 - x - 1 = 0$, à savoir $\\varphi = \\frac{1 + \\sqrt{5}}{2}$.",
          svg:
            '<svg viewBox="0 0 540 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pentagone régulier A0 A1 A2 A3 A4 inscrit dans le cercle unité et rapport diagonale sur côté égal au nombre d or">' +
            '<rect width="540" height="260" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>' +
            '<text x="20" y="24" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#1e3a8a">Pentagone régulier des racines 5-ièmes de l’unité : A₀A₂ / A₀A₁ = φ</text>' +
            '<line x1="75" y1="130" x2="310" y2="130" stroke="#cbd5e1" stroke-width="1.2"/>' +
            '<line x1="185" y1="235" x2="185" y2="30" stroke="#cbd5e1" stroke-width="1.2"/>' +
            '<circle cx="185" cy="130" r="88" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="4,3"/>' +
            '<polygon points="273.0,130.0 212.2,46.3 113.8,78.3 113.8,181.7 212.2,213.7" fill="#eff6ff" fill-opacity="0.55" stroke="#1d4ed8" stroke-width="2"/>' +
            '<line x1="273.0" y1="130.0" x2="113.8" y2="78.3" stroke="#b45309" stroke-width="2.2"/>' +
            '<line x1="273.0" y1="130.0" x2="212.2" y2="46.3" stroke="#047857" stroke-width="2.4"/>' +
            '<line x1="185" y1="130" x2="212.2" y2="46.3" stroke="#334155" stroke-width="1.3" stroke-dasharray="4,3"/>' +
            '<line x1="212.2" y1="46.3" x2="212.2" y2="130" stroke="#b91c1c" stroke-width="1.3" stroke-dasharray="3,3"/>' +
            '<circle cx="185" cy="130" r="3" fill="#334155"/>' +
            '<circle cx="273.0" cy="130.0" r="4.2" fill="#1d4ed8"/>' +
            '<circle cx="212.2" cy="46.3" r="4.2" fill="#1d4ed8"/>' +
            '<circle cx="113.8" cy="78.3" r="4.2" fill="#1d4ed8"/>' +
            '<circle cx="113.8" cy="181.7" r="4.2" fill="#1d4ed8"/>' +
            '<circle cx="212.2" cy="213.7" r="4.2" fill="#1d4ed8"/>' +
            '<text x="281" y="135" font-family="Georgia, serif" font-size="12.5" font-weight="bold" fill="#1e3a8a">A₀(1)</text>' +
            '<text x="219" y="45" font-family="Georgia, serif" font-size="12.5" font-weight="bold" fill="#1e3a8a">A₁(ω)</text>' +
            '<text x="82" y="74" font-family="Georgia, serif" font-size="12.5" font-weight="bold" fill="#1e3a8a">A₂(ω²)</text>' +
            '<text x="82" y="196" font-family="Georgia, serif" font-size="12.5" font-weight="bold" fill="#1e3a8a">A₃(ω³)</text>' +
            '<text x="220" y="226" font-family="Georgia, serif" font-size="12.5" font-weight="bold" fill="#1e3a8a">A₄(ω⁴)</text>' +
            '<text x="198" y="144" font-family="Inter, sans-serif" font-size="10.5" font-weight="600" fill="#b91c1c">cos(2π/5)</text>' +
            '<rect x="338" y="68" width="184" height="122" rx="8" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>' +
            '<text x="352" y="92" font-family="Georgia, serif" font-size="12" font-weight="bold" fill="#0f172a">Relations exactes :</text>' +
            '<text x="352" y="114" font-family="Inter, sans-serif" font-size="11.5" fill="#1e3a8a">cos(2π/5) = (√5 − 1) / 4</text>' +
            '<text x="352" y="136" font-family="Inter, sans-serif" font-size="11.5" fill="#1e3a8a">cos(π/5) = (1 + √5) / 4 = φ/2</text>' +
            '<text x="352" y="158" font-family="Inter, sans-serif" font-size="11.5" font-weight="600" fill="#047857">Côté : c = A₀A₁ = 2 sin(π/5)</text>' +
            '<text x="352" y="178" font-family="Inter, sans-serif" font-size="11.5" font-weight="600" fill="#b45309">Diagonale : d = A₀A₂ = φ · c</text>' +
            '</svg>',
          questions: [
            {
              label: "1",
              points: 0.75,
              statement:
                "Déterminer les cinq racines $5$-ièmes de l’unité dans $\\mathbb{C}$ (solutions de $z^5 = 1$), puis démontrer que $1 + \\omega + \\omega^2 + \\omega^3 + \\omega^4 = 0$.",
              decoding:
                "Identité de somme géométrique (ou factorisation de $z^5 - 1$) : comme $\\omega \\neq 1$, le facteur $(z - 1)$ est non nul et s’élimine immédiatement.",
              hint:
                "Factorisez $z^5 - 1 = (z - 1)(1 + z + z^2 + z^3 + z^4)$ et évaluez en $z = \\omega$.",
              solution:
                "**1. Racines $5$-ièmes de l’unité :** les solutions dans $\\mathbb{C}$ de $z^5 = 1$ sont les $5$ nombres complexes :\n" +
                "$$\\omega^k = e^{i\\frac{2k\\pi}{5}}, \\qquad k \\in \\{0, 1, 2, 3, 4\\},$$\n" +
                "soit $\\mathbb{U}_5 = \\{1, \\omega, \\omega^2, \\omega^3, \\omega^4\\}$.\n\n" +
                "**2. Annulation de la somme :** pour tout $z \\in \\mathbb{C}$, on dispose de l’identité remarquable :\n" +
                "$$z^5 - 1 = (z - 1)\\left(1 + z + z^2 + z^3 + z^4\\right).$$\n" +
                "En évaluant en $z = \\omega$, on sait que $\\omega^5 = e^{i2\\pi} = 1$, donc $\\omega^5 - 1 = 0$. Or $\\omega = e^{i\\frac{2\\pi}{5}} \\neq 1$ (car $\\frac{2\\pi}{5} \\not\\equiv 0 \\pmod{2\\pi}$). Comme $\\mathbb{C}$ est intègre :\n" +
                "$$1 + \\omega + \\omega^2 + \\omega^3 + \\omega^4 = 0.$$",
              verification:
                "Géométriquement, la somme des cinq affixes $\\sum_{k=0}^4 \\omega^k = 0$ traduit que l’isobarycentre $O$ du pentagone régulier est l’origine du repère !",
              pitfalls:
                "Oublier de justifier que $\\omega \\neq 1$ avant de conclure que le second facteur est nul !"
            },
            {
              label: "2",
              points: 1,
              statement:
                "En divisant l’égalité précédente par $\\omega^2$ et en posant $X = \\omega + \\omega^{-1}$, démontrer que $X = 2\\cos\\left(\\frac{2\\pi}{5}\\right)$ et que $X$ est solution de l’équation du second degré :\n" +
                "$$X^2 + X - 1 = 0.$$",
              decoding:
                "Astuce algébrique célèbre de résolution des **équations réciproques (symétriques)** de degré $4$ : diviser par $z^2$ pour regrouper $(z + z^{-1})$ et $(z^2 + z^{-2}) = (z + z^{-1})^2 - 2$, abaissant le degré de $4$ à $2$ !",
              hint:
                "Calculez $X^2 = (\\omega + \\omega^{-1})^2 = \\omega^2 + 2 + \\omega^{-2}$ pour exprimer $\\omega^2 + \\omega^{-2}$ en fonction de $X$.",
              solution:
                "**1. Expression trigonométrique de $X$ :** comme $\\omega = e^{i\\frac{2\\pi}{5}}$, on a $\\omega^{-1} = e^{-i\\frac{2\\pi}{5}}$. Par la formule d’Euler :\n" +
                "$$X = \\omega + \\omega^{-1} = e^{i\\frac{2\\pi}{5}} + e^{-i\\frac{2\\pi}{5}} = 2\\cos\\left(\\frac{2\\pi}{5}\\right).$$\n\n" +
                "**2. Équation vérifiée par $X$ :** comme $\\omega \\neq 0$, divisons $1 + \\omega + \\omega^2 + \\omega^3 + \\omega^4 = 0$ par $\\omega^2$ :\n" +
                "$$\\omega^{-2} + \\omega^{-1} + 1 + \\omega + \\omega^2 = 0 \\iff \\left(\\omega^2 + \\omega^{-2}\\right) + \\left(\\omega + \\omega^{-1}\\right) + 1 = 0.$$\n\n" +
                "Or, en développant $X^2$ :\n" +
                "$$X^2 = \\left(\\omega + \\omega^{-1}\\right)^2 = \\omega^2 + 2\\,\\omega\\,\\omega^{-1} + \\omega^{-2} = \\omega^2 + \\omega^{-2} + 2,$$\n" +
                "d’où $\\omega^2 + \\omega^{-2} = X^2 - 2$. En substituant dans l’équation précédente :\n" +
                "$$(X^2 - 2) + X + 1 = 0 \\iff X^2 + X - 1 = 0.$$",
              verification:
                "On note aussi que $\\omega^2 + \\omega^{-2} = 2\\cos\\left(\\frac{4\\pi}{5}\\right)$, et la formule de duplication donne bien $2\\cos\\left(\\frac{4\\pi}{5}\\right) = 4\\cos^2\\left(\\frac{2\\pi}{5}\\right) - 2 = X^2 - 2$ !",
              pitfalls:
                "Écrire $\\omega^2 + \\omega^{-2} = X^2$ en oubliant le double produit $2\\omega\\omega^{-1} = 2$ !"
            },
            {
              label: "3",
              points: 1,
              statement:
                "Résoudre l’équation $X^2 + X - 1 = 0$ dans $\\mathbb{R}$, en déduire la valeur exacte de $\\cos\\left(\\frac{2\\pi}{5}\\right)$, puis celle de $\\sin\\left(\\frac{2\\pi}{5}\\right)$.",
              decoding:
                "Le choix entre les deux racines du trinôme repose sur le **signe** de $\\cos\\left(\\frac{2\\pi}{5}\\right)$ (et de $\\sin\\left(\\frac{2\\pi}{5}\\right)$), qu’il faut justifier rigoureusement par encadrement de l’angle $\\frac{2\\pi}{5}$ !",
              hint:
                "Comparez $\\frac{2\\pi}{5}$ à $\\frac{\\pi}{2}$ ($\\frac{2}{5} < \\frac{1}{2}$) pour déterminer le signe de $\\cos\\left(\\frac{2\\pi}{5}\\right)$, puis utilisez $\\sin^2 + \\cos^2 = 1$.",
              solution:
                "**1. Résolution de $X^2 + X - 1 = 0$ :**\n" +
                "Le discriminant vaut $\\Delta = 1^2 - 4(1)(-1) = 5 > 0$. Les deux racines réelles sont :\n" +
                "$$X_1 = \\frac{-1 + \\sqrt{5}}{2} > 0 \\qquad \\text{et} \\qquad X_2 = \\frac{-1 - \\sqrt{5}}{2} < 0.$$\n\n" +
                "**2. Valeur exacte de $\\cos\\left(\\frac{2\\pi}{5}\\right)$ :**\n" +
                "Comme $0 < \\frac{2\\pi}{5} < \\frac{\\pi}{2}$, on a $\\cos\\left(\\frac{2\\pi}{5}\\right) > 0$, donc $X = 2\\cos\\left(\\frac{2\\pi}{5}\\right) > 0$. Par conséquent, $X = X_1 = \\frac{\\sqrt{5} - 1}{2}$, d’où :\n" +
                "$$\\cos\\left(\\frac{2\\pi}{5}\\right) = \\frac{\\sqrt{5} - 1}{4}.$$\n\n" +
                "**3. Valeur exacte de $\\sin\\left(\\frac{2\\pi}{5}\\right)$ :**\n" +
                "$$\\sin^2\\left(\\frac{2\\pi}{5}\\right) = 1 - \\cos^2\\left(\\frac{2\\pi}{5}\\right) = 1 - \\frac{5 - 2\\sqrt{5} + 1}{16} = \\frac{16 - 6 + 2\\sqrt{5}}{16} = \\frac{10 + 2\\sqrt{5}}{16}.$$\n" +
                "Comme $\\frac{2\\pi}{5} \\in ]0\\,;\\,\\pi[$, on a $\\sin\\left(\\frac{2\\pi}{5}\\right) > 0$, donc :\n" +
                "$$\\sin\\left(\\frac{2\\pi}{5}\\right) = \\frac{\\sqrt{10 + 2\\sqrt{5}}}{4}.$$",
              verification:
                "Vérification numérique : $\\frac{\\sqrt{5} - 1}{4} \\approx 0{,}309017 = \\cos(72°)$ et $\\frac{\\sqrt{10 + 2\\sqrt{5}}}{4} \\approx 0{,}951057 = \\sin(72°)$ ! Exact !",
              pitfalls:
                "Oublier de justifier le signe positif de $\\cos\\left(\\frac{2\\pi}{5}\\right)$ et de $\\sin\\left(\\frac{2\\pi}{5}\\right)$ avant d’écarter la racine négative."
            },
            {
              label: "4",
              points: 1,
              statement:
                "Démontrer (par la formule de duplication ou à l’aide de la seconde racine $X_2$) que :\n" +
                "$$\\cos\\left(\\frac{\\pi}{5}\\right) = \\frac{1 + \\sqrt{5}}{4} = \\frac{\\varphi}{2}.$$",
              decoding:
                "Deux pistes élégantes : (1) observer que $\\omega^2 + \\omega^{-2} = 2\\cos\\left(\\frac{4\\pi}{5}\\right) = -2\\cos\\left(\\frac{\\pi}{5}\\right)$ est l’autre racine $X_2$ de $X^2 + X - 1 = 0$, ou (2) utiliser $\\cos(2\\alpha) = 2\\cos^2(\\alpha) - 1$ !",
              hint:
                "Montrez que $Y = \\omega^2 + \\omega^{-2} = 2\\cos\\left(\\frac{4\\pi}{5}\\right)$ vérifie aussi $Y^2 + Y - 1 = 0$ (car $\\omega^2$ est aussi racine $5$-ième primitive de l’unité !), puis utilisez $\\cos(\\pi - \\theta) = -\\cos(\\theta)$.",
              solution:
                "**Méthode 1 (par la seconde racine — approche CPGE) :**\n" +
                "Puisque $\\omega^2 = e^{i\\frac{4\\pi}{5}}$ vérifie également $(\\omega^2)^5 = 1$ et $\\omega^2 \\neq 1$, le même raisonnement qu’en question 2 montre que $Y = \\omega^2 + \\omega^{-2} = 2\\cos\\left(\\frac{4\\pi}{5}\\right)$ est aussi racine de $X^2 + X - 1 = 0$.\n" +
                "*(On le vérifie aussi directement : $X + Y = -1$ et $XY = (\\omega + \\omega^{-1})(\\omega^2 + \\omega^{-2}) = \\omega^3 + \\omega + \\omega^{-1} + \\omega^{-3} = \\omega^3 + \\omega + \\omega^4 + \\omega^2 = -1$ !)*\n\n" +
                "Or $\\frac{4\\pi}{5} \\in \\left]\\frac{\\pi}{2}\\,;\\,\\pi\\right[$, donc $Y = 2\\cos\\left(\\frac{4\\pi}{5}\\right) < 0$. C’est donc l’autre racine :\n" +
                "$$2\\cos\\left(\\frac{4\\pi}{5}\\right) = X_2 = \\frac{-1 - \\sqrt{5}}{2}.$$\n" +
                "Enfin, comme $\\frac{4\\pi}{5} = \\pi - \\frac{\\pi}{5}$, on a $\\cos\\left(\\frac{4\\pi}{5}\\right) = -\\cos\\left(\\frac{\\pi}{5}\\right)$, d’où :\n" +
                "$$\\cos\\left(\\frac{\\pi}{5}\\right) = -\\cos\\left(\\frac{4\\pi}{5}\\right) = \\frac{1 + \\sqrt{5}}{4} = \\frac{\\varphi}{2}.$$\n\n" +
                "**Méthode 2 (par la formule de duplication) :**\n" +
                "$$2\\cos^2\\left(\\frac{\\pi}{5}\\right) = 1 + \\cos\\left(\\frac{2\\pi}{5}\\right) = 1 + \\frac{\\sqrt{5} - 1}{4} = \\frac{3 + \\sqrt{5}}{4} = \\frac{6 + 2\\sqrt{5}}{8} = \\frac{(1 + \\sqrt{5})^2}{8}.$$\n" +
                "Donc $\\cos^2\\left(\\frac{\\pi}{5}\\right) = \\left(\\frac{1 + \\sqrt{5}}{4}\\right)^2$, et comme $\\cos\\left(\\frac{\\pi}{5}\\right) > 0$, $\\cos\\left(\\frac{\\pi}{5}\\right) = \\frac{1 + \\sqrt{5}}{4} = \\frac{\\varphi}{2}$.",
              verification:
                "Numériquement : $\\cos(36°) \\approx 0{,}809017 = \\frac{1 + \\sqrt{5}}{4} = \\frac{1{,}618034}{2}$. Exact !",
              pitfalls:
                "Dans la méthode 2, ne pas reconnaître que $6 + 2\\sqrt{5} = (1 + \\sqrt{5})^2$ et laisser une racine carrée imbriquée non simplifiée !"
            },
            {
              label: "5",
              points: 1.25,
              statement:
                "Exprimer les longueurs du côté $A_0 A_1$ et de la diagonale $A_0 A_2$ du pentagone régulier à l’aide du sinus, puis démontrer que le rapport $\\frac{A_0 A_2}{A_0 A_1}$ d’une diagonale sur un côté du pentagone régulier vaut exactement le nombre d’or $\\varphi$.",
              decoding:
                "Technique classique dite de l’**angle moitié** en complexes : pour tout réel $\\alpha$, $1 - e^{i\\alpha} = e^{i\\frac{\\alpha}{2}}\\left(e^{-i\\frac{\\alpha}{2}} - e^{i\\frac{\\alpha}{2}}\\right) = -2i\\sin\\left(\\frac{\\alpha}{2}\\right)e^{i\\frac{\\alpha}{2}}$, d’où $|1 - e^{i\\alpha}| = 2\\left|\\sin\\left(\\frac{\\alpha}{2}\\right)\\right|$ !",
              hint:
                "Calculez $A_0 A_1 = |1 - \\omega|$ et $A_0 A_2 = |1 - \\omega^2|$ par la méthode de l’angle moitié, puis utilisez $\\sin(2\\theta) = 2\\sin(\\theta)\\cos(\\theta)$.",
              solution:
                "**1. Formule de la corde (angle moitié) :** pour tout $\\alpha \\in ]0\\,;\\,2\\pi[$ :\n" +
                "$$1 - e^{i\\alpha} = e^{i\\frac{\\alpha}{2}}\\left(e^{-i\\frac{\\alpha}{2}} - e^{i\\frac{\\alpha}{2}}\\right) = -2i\\sin\\left(\\frac{\\alpha}{2}\\right)e^{i\\frac{\\alpha}{2}}.$$\n" +
                "Comme $\\frac{\\alpha}{2} \\in ]0\\,;\\,\\pi[$, $\\sin\\left(\\frac{\\alpha}{2}\\right) > 0$, et comme $|{-2i}| = 2$ et $|e^{i\\alpha/2}| = 1$ :\n" +
                "$$|1 - e^{i\\alpha}| = 2\\sin\\left(\\frac{\\alpha}{2}\\right).$$\n\n" +
                "**2. Côté $A_0 A_1$ et diagonale $A_0 A_2$ :**\n" +
                "- Pour $\\alpha = \\frac{2\\pi}{5}$ : $A_0 A_1 = |1 - \\omega| = 2\\sin\\left(\\frac{\\pi}{5}\\right)$.\n" +
                "- Pour $\\alpha = \\frac{4\\pi}{5}$ : $A_0 A_2 = |1 - \\omega^2| = 2\\sin\\left(\\frac{2\\pi}{5}\\right)$.\n\n" +
                "**3. Rapport diagonale / côté :** grâce à la formule de duplication $\\sin\\left(\\frac{2\\pi}{5}\\right) = 2\\sin\\left(\\frac{\\pi}{5}\\right)\\cos\\left(\\frac{\\pi}{5}\\right)$ et à la question 4 :\n" +
                "$$\\frac{A_0 A_2}{A_0 A_1} = \\frac{2\\sin\\left(\\frac{2\\pi}{5}\\right)}{2\\sin\\left(\\frac{\\pi}{5}\\right)} = \\frac{2\\sin\\left(\\frac{\\pi}{5}\\right)\\cos\\left(\\frac{\\pi}{5}\\right)}{\\sin\\left(\\frac{\\pi}{5}\\right)} = 2\\cos\\left(\\frac{\\pi}{5}\\right) = 2 \\times \\frac{\\varphi}{2} = \\varphi.$$\n\n" +
                "*(Méthode algébrique éclair de MPSI : $\\frac{A_0 A_2}{A_0 A_1} = \\left|\\frac{1 - \\omega^2}{1 - \\omega}\\right| = |1 + \\omega| = \\left|e^{i\\frac{\\pi}{5}}(e^{-i\\frac{\\pi}{5}} + e^{i\\frac{\\pi}{5}})\\right| = 2\\cos\\left(\\frac{\\pi}{5}\\right) = \\varphi$ !)*",
              verification:
                "Vérification numérique : $A_0 A_1 = 2\\sin(36°) \\approx 1{,}1756$, $A_0 A_2 = 2\\sin(72°) \\approx 1{,}9021$, et $\\frac{1{,}9021}{1{,}1756} \\approx 1{,}6180 = \\varphi$ !",
              pitfalls:
                "Écrire $|1 - e^{i\\alpha}| = 2\\sin\\left(\\frac{\\alpha}{2}\\right)$ sans préciser que $\\sin\\left(\\frac{\\alpha}{2}\\right) > 0$ (sinon il faut une valeur absolue !)."
            }
          ]
        },

        /* ---------------------------------------------------------------------
           SUJET 6 — EXERCICE 2 (5 pts)
           --------------------------------------------------------------------- */
        {
          number: 2,
          title: "Équation de Pell-Fermat x² − 2y² = (−1)ⁿ par les matrices et approximation de √2",
          points: 5,
          recommendedTime: "55 min",
          themes: ["Matrices & Déterminant", "Arithmétique & Bézout", "Équation de Pell-Fermat", "Approximation diophantienne"],
          context:
            "On considère la matrice $M = \\begin{pmatrix} 1 & 2 \\\\ 1 & 1 \\end{pmatrix}$ et la suite de vecteurs colonnes $X_n = \\begin{pmatrix} x_n \\\\ y_n \\end{pmatrix}$ définie par $X_0 = \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix}$ et, pour tout entier naturel $n$, $X_{n+1} = M X_n$ (soit $X_n = M^n X_0$). Cet exercice montre comment l’algèbre matricielle engendre une infinité de solutions entières à l’équation de **Pell-Fermat** $x^2 - 2y^2 = \\pm 1$ et fournit les meilleures approximations rationnelles de $\\sqrt{2}$.",
          svg: "",
          questions: [
            {
              label: "1",
              points: 0.75,
              statement:
                "Écrire les relations de récurrence exprimant $x_{n+1}$ et $y_{n+1}$ en fonction de $x_n$ et $y_n$, puis calculer les couples $(x_n, y_n)$ pour $n \\in \\{1, 2, 3, 4, 5\\}$.",
              decoding:
                "Traduction directe de $X_{n+1} = M X_n$. Observer les quotients $\\frac{x_n}{y_n}$ dès les premiers rangs ($1, \\frac{3}{2}, \\frac{7}{5}, \\frac{17}{12}, \\frac{41}{29}$) : ce sont les réduites de la fraction continue de $\\sqrt{2}$ !",
              hint:
                "Effectuez $M X_n = \\begin{pmatrix} 1 & 2 \\\\ 1 & 1 \\end{pmatrix}\\begin{pmatrix} x_n \\\\ y_n \\end{pmatrix}$, puis itérez à partir de $(1, 0)$.",
              solution:
                "Pour tout $n \\in \\mathbb{N}$, la relation $X_{n+1} = M X_n$ s’écrit :\n" +
                "$$\\begin{cases} x_{n+1} = x_n + 2y_n \\\\ y_{n+1} = x_n + y_n. \\end{cases}$$\n\n" +
                "À partir de $(x_0, y_0) = (1, 0)$, on calcule successivement :\n" +
                "- $n = 1$ : $(x_1, y_1) = (1, 1)$ ;\n" +
                "- $n = 2$ : $(x_2, y_2) = (3, 2)$ ;\n" +
                "- $n = 3$ : $(x_3, y_3) = (7, 5)$ ;\n" +
                "- $n = 4$ : $(x_4, y_4) = (17, 12)$ ;\n" +
                "- $n = 5$ : $(x_5, y_5) = (41, 29)$.",
              verification:
                "On constate immédiatement que $x_n, y_n \\in \\mathbb{N}$ pour tout $n$, et déjà $41^2 - 2 \\times 29^2 = 1\\,681 - 1\\,682 = -1$ !",
              pitfalls:
                "Inverser les deux lignes dans le produit matriciel $M X_n$."
            },
            {
              label: "2",
              points: 1,
              statement:
                "Démontrer par récurrence que pour tout entier naturel $n$ :\n" +
                "$$M^n = \\begin{pmatrix} x_n & 2y_n \\\\ y_n & x_n \\end{pmatrix}.$$",
              decoding:
                "Propriété algébrique structurante : les matrices de la forme $\\begin{pmatrix} a & 2b \\\\ b & a \\end{pmatrix}$ sont stables par multiplication (en CPGE, on reconnaît la représentation matricielle fidèle de l’anneau $\\mathbb{Z}[\\sqrt{2}]$ !).",
              hint:
                "Initialisez en $n = 0$ avec $M^0 = I_2$ et $(x_0, y_0) = (1, 0)$, puis calculez $M^{k+1} = M \\cdot M^k$.",
              solution:
                "Pour tout $n \\in \\mathbb{N}$, notons $\\mathcal{P}(n)$ : « $M^n = \\begin{pmatrix} x_n & 2y_n \\\\ y_n & x_n \\end{pmatrix}$ ».\n\n" +
                "- **Initialisation ($n = 0$) :** $M^0 = I_2 = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$ et $(x_0, y_0) = (1, 0)$, donc $\\begin{pmatrix} x_0 & 2y_0 \\\\ y_0 & x_0 \\end{pmatrix} = I_2 = M^0$. $\\mathcal{P}(0)$ est vraie.\n" +
                "- **Hérédité :** soit $k \\in \\mathbb{N}$ tel que $M^k = \\begin{pmatrix} x_k & 2y_k \\\\ y_k & x_k \\end{pmatrix}$. Alors :\n" +
                "$$\\begin{aligned}\n" +
                "M^{k+1} = M \\cdot M^k &= \\begin{pmatrix} 1 & 2 \\\\ 1 & 1 \\end{pmatrix} \\begin{pmatrix} x_k & 2y_k \\\\ y_k & x_k \\end{pmatrix} \\\\\n" +
                "&= \\begin{pmatrix} x_k + 2y_k & 2y_k + 2x_k \\\\ x_k + y_k & 2y_k + x_k \\end{pmatrix} \\\\\n" +
                "&= \\begin{pmatrix} x_{k+1} & 2y_{k+1} \\\\ y_{k+1} & x_{k+1} \\end{pmatrix},\n" +
                "\\end{aligned}$$\n" +
                "d’après les relations de la question 1 ($x_{k+1} = x_k + 2y_k$ et $y_{k+1} = x_k + y_k$). Donc $\\mathcal{P}(k + 1)$ est vraie.\n" +
                "- **Conclusion :** par récurrence, $M^n = \\begin{pmatrix} x_n & 2y_n \\\\ y_n & x_n \\end{pmatrix}$ pour tout $n \\in \\mathbb{N}$.",
              verification:
                "Pour $n = 2$ : $M^2 = \\begin{pmatrix} 3 & 4 \\\\ 2 & 3 \\end{pmatrix} = \\begin{pmatrix} x_2 & 2y_2 \\\\ y_2 & x_2 \\end{pmatrix}$. Exact !",
              pitfalls:
                "Confondre l’emplacement des coefficients $2y_n$ (en haut à droite) et $y_n$ (en bas à gauche)."
            },
            {
              label: "3",
              points: 1,
              statement:
                "Démontrer (par le déterminant de $M^n$ ou par récurrence directe) que pour tout entier naturel $n$ :\n" +
                "$$x_n^2 - 2y_n^2 = (-1)^n.$$\n" +
                "En déduire que pour tout $n \\in \\mathbb{N}$, les entiers $x_n$ et $y_n$ sont premiers entre eux.",
              decoding:
                "Double bijou : $\\det(M^n) = x_n^2 - 2y_n^2 = (\\det M)^n = (-1)^n$ donne l’équation de Pell-Fermat en une ligne, et le **théorème de Bézout** assure instantanément que chaque fraction $\\frac{x_n}{y_n}$ est déjà irréductible !",
              hint:
                "Calculez $\\det(M) = -1$ et vérifiez la multiplicativité $\\det(M \\cdot M^k) = \\det(M)\\det(M^k)$ (ou directement $x_{k+1}^2 - 2y_{k+1}^2 = -(x_k^2 - 2y_k^2)$), puis exhibez une relation de Bézout $u x_n + v y_n = 1$.",
              solution:
                "**1. Preuve de $x_n^2 - 2y_n^2 = (-1)^n$ :**\n" +
                "D’après la question 2, pour tout $n \\in \\mathbb{N}$, $\\det(M^n) = x_n \\cdot x_n - (2y_n) \\cdot y_n = x_n^2 - 2y_n^2$. Or $\\det(M) = 1 \\times 1 - 2 \\times 1 = -1$.\n" +
                "Par récurrence directe (sans même invoquer $\\det(AB) = \\det(A)\\det(B)$) :\n" +
                "- Initialisation ($n = 0$) : $x_0^2 - 2y_0^2 = 1^2 - 0 = 1 = (-1)^0$.\n" +
                "- Hérédité : pour tout $k \\in \\mathbb{N}$,\n" +
                "$$\\begin{aligned}\n" +
                "x_{k+1}^2 - 2y_{k+1}^2 &= (x_k + 2y_k)^2 - 2(x_k + y_k)^2 \\\\\n" +
                "&= (x_k^2 + 4x_k y_k + 4y_k^2) - 2(x_k^2 + 2x_k y_k + y_k^2) \\\\\n" +
                "&= -x_k^2 + 2y_k^2 = -(x_k^2 - 2y_k^2) = -(-1)^k = (-1)^{k+1}.\n" +
                "\\end{aligned}$$\n" +
                "Ainsi, pour tout $n \\in \\mathbb{N}$, **$x_n^2 - 2y_n^2 = (-1)^n$** (en particulier, tous les couples $(x_{2m}, y_{2m})$ sont solutions de $x^2 - 2y^2 = 1$).\n\n" +
                "**2. Primalité entre $x_n$ et $y_n$ :** en multipliant par $(-1)^n$, on obtient :\n" +
                "$$\\big((-1)^n x_n\\big) x_n + \\big(-2(-1)^n y_n\\big) y_n = 1.$$\n" +
                "Les coefficients $(-1)^n x_n$ et $-2(-1)^n y_n$ étant des entiers relatifs, d’après le **théorème de Bézout**, **$\\mathrm{pgcd}(x_n, y_n) = 1$** pour tout $n \\in \\mathbb{N}$.",
              verification:
                "Contrôle sur les 5 premiers couples : $1 - 2 = -1$, $9 - 8 = 1$, $49 - 50 = -1$, $289 - 288 = 1$, $1681 - 1682 = -1$.",
              pitfalls:
                "Pour invoquer Bézout, attention au signe $(-1)^n$ : il faut bien obtenir $+1$ au second membre (et non $-1$), d’où la multiplication par $(-1)^n$ !"
            },
            {
              label: "4",
              points: 1,
              statement:
                "Démontrer par récurrence que pour tout $n \\in \\mathbb{N}$, $x_n + y_n\\sqrt{2} = (1 + \\sqrt{2})^n$ et $x_n - y_n\\sqrt{2} = (1 - \\sqrt{2})^n$. En déduire les expressions explicites de $x_n$ et $y_n$ en fonction de $n$, ainsi que $\\lim_{n \\to +\\infty} y_n$.",
              decoding:
                "Analogie profonde avec la formule de Binet pour Fibonacci : diagonaliser $M$ (de valeurs propres $1 + \\sqrt{2}$ et $1 - \\sqrt{2}$) revient exactement à travailler dans $\\mathbb{Z}[\\sqrt{2}]$ avec les puissances de l’unité fondamentale $1 + \\sqrt{2}$ !",
              hint:
                "Multipliez $x_k + y_k\\sqrt{2}$ par $(1 + \\sqrt{2})$ pour l’hérédité, puis additionnez et soustrayez les deux égalités pour isoler $x_n$ et $y_n$.",
              solution:
                "**1. Preuve par récurrence :**\n" +
                "- **Initialisation ($n = 0$) :** $x_0 + y_0\\sqrt{2} = 1 = (1 + \\sqrt{2})^0$ et $x_0 - y_0\\sqrt{2} = 1 = (1 - \\sqrt{2})^0$.\n" +
                "- **Hérédité :** supposons les deux égalités vraies au rang $k \\in \\mathbb{N}$. Alors :\n" +
                "$$\\begin{aligned}\n" +
                "(1 + \\sqrt{2})^{k+1} &= (x_k + y_k\\sqrt{2})(1 + \\sqrt{2}) = (x_k + 2y_k) + (x_k + y_k)\\sqrt{2} = x_{k+1} + y_{k+1}\\sqrt{2}, \\\\\n" +
                "(1 - \\sqrt{2})^{k+1} &= (x_k - y_k\\sqrt{2})(1 - \\sqrt{2}) = (x_k + 2y_k) - (x_k + y_k)\\sqrt{2} = x_{k+1} - y_{k+1}\\sqrt{2}.\n" +
                "\\end{aligned}$$\n" +
                "Elles sont donc vraies pour tout $n \\in \\mathbb{N}$.\n\n" +
                "**2. Formules explicites :** par demi-somme et demi-différence :\n" +
                "$$x_n = \\frac{(1 + \\sqrt{2})^n + (1 - \\sqrt{2})^n}{2}, \\qquad y_n = \\frac{(1 + \\sqrt{2})^n - (1 - \\sqrt{2})^n}{2\\sqrt{2}}.$$\n\n" +
                "**3. Limite de $(y_n)$ :** comme $1 + \\sqrt{2} > 1$, $\\lim_{n \\to +\\infty} (1 + \\sqrt{2})^n = +\\infty$, et comme $-1 < 1 - \\sqrt{2} < 0$, $\\lim_{n \\to +\\infty} (1 - \\sqrt{2})^n = 0$. Par somme et quotient :\n" +
                "$$\\lim_{n \\to +\\infty} y_n = +\\infty.$$",
              verification:
                "En multipliant $(x_n + y_n\\sqrt{2})(x_n - y_n\\sqrt{2}) = (1 + \\sqrt{2})^n(1 - \\sqrt{2})^n = (1 - 2)^n = (-1)^n$, on obtient une *troisième* preuve éclair de $x_n^2 - 2y_n^2 = (-1)^n$ !",
              pitfalls:
                "Oublier le facteur $\\sqrt{2}$ au dénominateur lors de l’extraction de $y_n$ par soustraction !"
            },
            {
              label: "5",
              points: 1.25,
              statement:
                "Démontrer que pour tout entier $n \\ge 1$, $y_n \\ge 1$, $x_n \\ge y_n$, et :\n" +
                "$$\\left|\\frac{x_n}{y_n} - \\sqrt{2}\\right| < \\frac{1}{2y_n^2}.$$\n" +
                "En déduire $\\lim_{n \\to +\\infty} \\frac{x_n}{y_n}$ et exhiber une approximation rationnelle irréductible de $\\sqrt{2}$ à $10^{-3}$ près.",
              decoding:
                "Théorème d’**approximation diophantienne** (prélude au théorème de Dirichlet / Liouville) : l’erreur décroît en $\\frac{1}{2y_n^2}$, c’est-à-dire quadratiquement par rapport au dénominateur $y_n$ !",
              hint:
                "Divisez $|x_n^2 - 2y_n^2| = 1$ par $y_n^2$, factorisez $\\frac{x_n^2}{y_n^2} - 2 = \\left(\\frac{x_n}{y_n} - \\sqrt{2}\\right)\\left(\\frac{x_n}{y_n} + \\sqrt{2}\\right)$, puis minorez $\\frac{x_n}{y_n} + \\sqrt{2} \\ge 1 + \\sqrt{2} > 2$.",
              solution:
                "**1. Minoration de $x_n$ et $y_n$ :** par récurrence immédiate à partir de $x_1 = y_1 = 1$, comme $x_{k+1} = x_k + 2y_k$ et $y_{k+1} = x_k + y_k$, on a $x_n \\ge y_n \\ge 1$ pour tout $n \\ge 1$ (en particulier $\\frac{x_n}{y_n} \\ge 1$).\n\n" +
                "**2. Majoration diophantienne :** pour tout $n \\ge 1$, divisons $|x_n^2 - 2y_n^2| = |(-1)^n| = 1$ par $y_n^2 > 0$ :\n" +
                "$$\\left|\\frac{x_n^2}{y_n^2} - 2\\right| = \\frac{1}{y_n^2} \\iff \\left|\\frac{x_n}{y_n} - \\sqrt{2}\\right|\\left(\\frac{x_n}{y_n} + \\sqrt{2}\\right) = \\frac{1}{y_n^2}.$$\n" +
                "Or, puisque $\\frac{x_n}{y_n} \\ge 1$ et $\\sqrt{2} > 1$, on a :\n" +
                "$$\\frac{x_n}{y_n} + \\sqrt{2} \\ge 1 + \\sqrt{2} > 2.$$\n" +
                "En passant à l’inverse (positif), on obtient pour tout $n \\ge 1$ :\n" +
                "$$\\left|\\frac{x_n}{y_n} - \\sqrt{2}\\right| = \\frac{1}{y_n^2\\left(\\frac{x_n}{y_n} + \\sqrt{2}\\right)} < \\frac{1}{2y_n^2}.$$\n\n" +
                "**3. Limite et approximation à $10^{-3}$ près :**\n" +
                "Comme $\\lim_{n \\to +\\infty} y_n = +\\infty$, on a $\\lim_{n \\to +\\infty} \\frac{1}{2y_n^2} = 0$, donc par encadrement (gendarmes) :\n" +
                "$$\\lim_{n \\to +\\infty} \\frac{x_n}{y_n} = \\sqrt{2}.$$\n\n" +
                "Pour garantir une erreur $< 10^{-3}$, il suffit que $\\frac{1}{2y_n^2} \\le 10^{-3} \\iff y_n^2 \\ge 500$.\n" +
                "D’après la question 1, pour $n = 5$, $y_5 = 29$ et $29^2 = 841 \\ge 500$ (alors que $y_4^2 = 144 < 500$). Ainsi, la fraction irréductible :\n" +
                "$$\\frac{x_5}{y_5} = \\frac{41}{29} \\approx 1{,}41379$$\n" +
                "approche $\\sqrt{2}$ à moins de $\\frac{1}{2 \\times 841} = \\frac{1}{1682} \\approx 5{,}9 \\times 10^{-4} < 10^{-3}$ près !",
              verification:
                "Erreur réelle : $\\left|\\frac{41}{29} - \\sqrt{2}\\right| \\approx 4{,}20 \\times 10^{-4} < 5{,}95 \\times 10^{-4} < 10^{-3}$ ! Et remarquons que pour $n = 2^m$, $\\frac{x_{2^m}}{y_{2^m}}$ coïncide exactement avec la suite de Héron du Sujet 3 ($\\frac{3}{2}, \\frac{17}{12}, \\frac{577}{408}, \\dots$) !",
              pitfalls:
                "Oublier de justifier que $\\frac{x_n}{y_n} + \\sqrt{2} > 0$ avant de le sortir de la valeur absolue."
            }
          ]
        },

        /* ---------------------------------------------------------------------
           SUJET 6 — EXERCICE 3 (5 pts)
           --------------------------------------------------------------------- */
        {
          number: 3,
          title: "Série harmonique, constante d’Euler γ par suites adjacentes et série alternée",
          points: 5,
          recommendedTime: "60 min",
          themes: ["Comparaison série-intégrale", "Suites adjacentes", "Constante d’Euler", "Série harmonique alternée"],
          context:
            "Pour tout entier $n \\ge 1$, on note $H_n = \\sum_{k=1}^{n} \\frac{1}{k} = 1 + \\frac{1}{2} + \\dots + \\frac{1}{n}$ la $n$-ième somme partielle de la **série harmonique**, puis l’on définit deux suites $(u_n)_{n \\ge 1}$ et $(v_n)_{n \\ge 1}$ par :\n" +
            "$$u_n = H_n - \\ln(n) \\qquad \\text{et} \\qquad v_n = u_n - \\frac{1}{n} = H_n - \\ln(n) - \\frac{1}{n}.$$",
          svg:
            '<svg viewBox="0 0 540 245" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparaison série-intégrale pour t donnant 1/t avec rectangles minorants et majorants">' +
            '<rect width="540" height="245" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>' +
            '<text x="20" y="24" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#1e3a8a">Comparaison série–intégrale : 1/(k+1) ≤ ∫_[k,k+1] (dt/t) ≤ 1/k</text>' +
            '<rect x="112.5" y="81.9" width="105" height="123.1" fill="#eff6ff" fill-opacity="0.55" stroke="#1d4ed8" stroke-width="1.3" stroke-dasharray="4,3"/>' +
            '<rect x="217.5" y="143.5" width="105" height="61.5" fill="#eff6ff" fill-opacity="0.55" stroke="#1d4ed8" stroke-width="1.3" stroke-dasharray="4,3"/>' +
            '<rect x="322.5" y="164.0" width="105" height="41.0" fill="#eff6ff" fill-opacity="0.55" stroke="#1d4ed8" stroke-width="1.3" stroke-dasharray="4,3"/>' +
            '<rect x="112.5" y="143.5" width="105" height="61.5" fill="#f2fbf7" fill-opacity="0.85" stroke="#047857" stroke-width="1.4"/>' +
            '<rect x="217.5" y="164.0" width="105" height="41.0" fill="#f2fbf7" fill-opacity="0.85" stroke="#047857" stroke-width="1.4"/>' +
            '<rect x="322.5" y="174.2" width="105" height="30.8" fill="#f2fbf7" fill-opacity="0.85" stroke="#047857" stroke-width="1.4"/>' +
            '<line x1="60" y1="205" x2="495" y2="205" stroke="#334155" stroke-width="1.5"/>' +
            '<line x1="60" y1="215" x2="60" y2="38" stroke="#334155" stroke-width="1.5"/>' +
            '<polygon points="495,205 487,201 487,209" fill="#334155"/>' +
            '<polygon points="60,38 56,46 64,46" fill="#334155"/>' +
            '<polyline fill="none" stroke="#b91c1c" stroke-width="2.4" points="91.5,51.2 99.9,65.1 108.3,76.8 116.7,86.7 125.1,95.1 133.5,102.4 141.9,108.8 150.3,114.5 158.7,119.5 167.1,124.0 175.5,128.1 183.9,131.7 192.3,135.1 200.7,138.1 209.1,140.9 217.5,143.5 225.9,145.8 234.3,148.0 242.7,150.1 251.1,151.9 259.5,153.7 267.9,155.4 276.3,156.9 284.7,158.4 293.1,159.8 301.5,161.0 309.9,162.3 318.3,163.4 326.7,164.5 335.1,165.6 343.5,166.5 351.9,167.5 360.3,168.4 368.7,169.2 377.1,170.0 385.5,170.8 393.9,171.6 402.3,172.3 410.7,172.9 419.1,173.6 427.5,174.2 435.9,174.8 444.3,175.4 452.7,176.0 461.1,176.5"/>' +
            '<text x="112.5" y="223" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" fill="#334155">1</text>' +
            '<text x="217.5" y="223" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" fill="#334155">2</text>' +
            '<text x="322.5" y="223" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" fill="#334155">3</text>' +
            '<text x="427.5" y="223" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" fill="#334155">4</text>' +
            '<text x="52" y="86" text-anchor="end" font-family="Inter, sans-serif" font-size="11" fill="#1d4ed8">1</text>' +
            '<text x="52" y="147" text-anchor="end" font-family="Inter, sans-serif" font-size="11" fill="#047857">1/2</text>' +
            '<text x="52" y="168" text-anchor="end" font-family="Inter, sans-serif" font-size="11" fill="#047857">1/3</text>' +
            '<text x="165" y="180" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#047857">Aire = 1/2</text>' +
            '<text x="172" y="99" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#1d4ed8">Aire sup. = 1</text>' +
            '<text x="380" y="140" font-family="Georgia, serif" font-size="12.5" font-weight="bold" fill="#b91c1c">y = 1/t</text>' +
            '</svg>',
          questions: [
            {
              label: "1",
              points: 0.75,
              statement:
                "En intégrant un encadrement de la fonction $t \\mapsto \\frac{1}{t}$ sur $[k\\,;\\,k + 1]$, démontrer que pour tout entier $k \\ge 1$ :\n" +
                "$$\\frac{1}{k + 1} \\le \\ln(k + 1) - \\ln(k) \\le \\frac{1}{k}.$$",
              decoding:
                "Technique fondamentale de **comparaison série–intégrale**, omniprésente dès le premier trimestre de MPSI : encadrer une fonction monotone sur $[k\\,;\\,k+1]$ par ses valeurs aux bornes, puis intégrer sur cet intervalle de longueur $1$.",
              hint:
                "Utilisez la décroissance de $t \\mapsto \\frac{1}{t}$ sur $[k\\,;\\,k + 1]$, puis la croissance de l’intégrale.",
              solution:
                "Soit $k \\ge 1$. Pour tout réel $t \\in [k\\,;\\,k + 1]$, on a $0 < k \\le t \\le k + 1$. Par décroissance de la fonction inverse sur $]0\\,;\\,+\\infty[$ :\n" +
                "$$\\frac{1}{k + 1} \\le \\frac{1}{t} \\le \\frac{1}{k}.$$\n\n" +
                "Les trois fonctions étant continues sur $[k\\,;\\,k + 1]$ avec $k \\le k + 1$, par croissance de l’intégrale :\n" +
                "$$\\int_k^{k+1} \\frac{1}{k + 1}\\,\\mathrm{d}t \\le \\int_k^{k+1} \\frac{1}{t}\\,\\mathrm{d}t \\le \\int_k^{k+1} \\frac{1}{k}\\,\\mathrm{d}t.$$\n\n" +
                "Les intégrales extrêmes valent respectivement $\\frac{1}{k + 1}(k + 1 - k) = \\frac{1}{k + 1}$ et $\\frac{1}{k}$, et l’intégrale centrale vaut $\\Big[\\ln(t)\\Big]_k^{k+1} = \\ln(k + 1) - \\ln(k)$. On obtient bien :\n" +
                "$$\\frac{1}{k + 1} \\le \\ln(k + 1) - \\ln(k) \\le \\frac{1}{k}.$$",
              verification:
                "Pour $k = 1$ : $0{,}5 \\le \\ln(2) \\approx 0{,}693 \\le 1$. Exact !",
              pitfalls:
                "Oublier de justifier que $k \\le k + 1$ (ordre des bornes) lorsqu’on intègre une inégalité."
            },
            {
              label: "2",
              points: 0.75,
              statement:
                "Par sommation télescopique, démontrer que pour tout entier $n \\ge 1$ :\n" +
                "$$\\ln(n + 1) \\le H_n \\le 1 + \\ln(n).$$\n" +
                "En déduire la limite de la suite $(H_n)$ lorsque $n \\to +\\infty$ (divergence de la série harmonique).",
              decoding:
                "Additionner la double inégalité de la question 1 avec deux choix d’indices astucieux : de $k = 1$ à $n$ pour la minoration, et de $k = 1$ à $n - 1$ pour la majoration !",
              hint:
                "Calculez $\\sum_{k=1}^{n} \\big(\\ln(k + 1) - \\ln(k)\\big) = \\ln(n + 1) - \\ln(1) = \\ln(n + 1)$ par télescopage, et remarquez que $\\sum_{k=1}^{n-1} \\frac{1}{k + 1} = H_n - 1$.",
              solution:
                "**1. Minoration ($\\ln(n + 1) \\le H_n$) :** sommons l’inégalité de droite $\\ln(k + 1) - \\ln(k) \\le \\frac{1}{k}$ pour $k$ allant de $1$ à $n$ :\n" +
                "$$\\sum_{k=1}^{n} \\big(\\ln(k + 1) - \\ln(k)\\big) \\le \\sum_{k=1}^{n} \\frac{1}{k}.$$\n" +
                "La somme de gauche est **télescopique** et vaut $\\ln(n + 1) - \\ln(1) = \\ln(n + 1)$, d’où :\n" +
                "$$\\ln(n + 1) \\le H_n.$$\n\n" +
                "**2. Majoration ($H_n \\le 1 + \\ln(n)$) :**\n" +
                "- Pour $n = 1$ : $H_1 = 1 \\le 1 + \\ln(1) = 1$ (vrai !).\n" +
                "- Pour $n \\ge 2$ : sommons l’inégalité de gauche $\\frac{1}{k + 1} \\le \\ln(k + 1) - \\ln(k)$ pour $k$ allant de $1$ à $n - 1$ :\n" +
                "$$\\sum_{k=1}^{n-1} \\frac{1}{k + 1} \\le \\sum_{k=1}^{n-1} \\big(\\ln(k + 1) - \\ln(k)\\big) = \\ln(n) - \\ln(1) = \\ln(n).$$\n" +
                "Or, par changement d’indice $j = k + 1$, $\\sum_{k=1}^{n-1} \\frac{1}{k + 1} = \\sum_{j=2}^{n} \\frac{1}{j} = H_n - 1$. D’où $H_n - 1 \\le \\ln(n)$, soit :\n" +
                "$$H_n \\le 1 + \\ln(n).$$\n\n" +
                "**3. Divergence de $(H_n)$ :** comme $\\lim_{n \\to +\\infty} \\ln(n + 1) = +\\infty$ et $H_n \\ge \\ln(n + 1)$, par **comparaison** :\n" +
                "$$\\lim_{n \\to +\\infty} H_n = +\\infty.$$",
              verification:
                "Résultat célèbre et contre-intuitif : bien que le terme général $\\frac{1}{n}$ tende vers $0$, la série harmonique diverge (très lentement, comme $\\ln n$ : il faut $n > 12\\,366$ termes pour dépasser $10$ !).",
              pitfalls:
                "Écrire une somme $\\sum_{k=1}^{n-1}$ sans traiter séparément le cas $n = 1$ (qui serait une somme vide) !"
            },
            {
              label: "3",
              points: 1,
              statement:
                "Étudier le sens de variation des deux suites $(u_n)_{n \\ge 1}$ et $(v_n)_{n \\ge 1}$.",
              decoding:
                "Calculer les différences $u_{n+1} - u_n$ et $v_{n+1} - v_n$ et constater que leurs signes découlent **directement** des deux côtés de l’inégalité de la question 1 !",
              hint:
                "Observez que dans $v_{n+1} - v_n$, les deux termes $\\frac{1}{n + 1}$ s’annulent exactement, laissant $\\frac{1}{n} - \\big(\\ln(n + 1) - \\ln(n)\\big)$ !",
              solution:
                "**1. Variations de $(u_n)$ :** pour tout entier $n \\ge 1$ :\n" +
                "$$\\begin{aligned}\n" +
                "u_{n+1} - u_n &= \\big(H_{n+1} - \\ln(n + 1)\\big) - \\big(H_n - \\ln(n)\\big) \\\\\n" +
                "&= \\frac{1}{n + 1} - \\big(\\ln(n + 1) - \\ln(n)\\big).\n" +
                "\\end{aligned}$$\n" +
                "Or, d’après la question 1 (avec $k = n$), $\\frac{1}{n + 1} \\le \\ln(n + 1) - \\ln(n)$, donc $u_{n+1} - u_n \\le 0$.\n" +
                "La suite $(u_n)_{n \\ge 1}$ est donc **décroissante**.\n\n" +
                "**2. Variations de $(v_n)$ :** pour tout entier $n \\ge 1$ :\n" +
                "$$\\begin{aligned}\n" +
                "v_{n+1} - v_n &= \\left(u_{n+1} - \\frac{1}{n + 1}\\right) - \\left(u_n - \\frac{1}{n}\\right) \\\\\n" +
                "&= (u_{n+1} - u_n) - \\frac{1}{n + 1} + \\frac{1}{n} \\\\\n" +
                "&= \\frac{1}{n + 1} - \\big(\\ln(n + 1) - \\ln(n)\\big) - \\frac{1}{n + 1} + \\frac{1}{n} \\\\\n" +
                "&= \\frac{1}{n} - \\big(\\ln(n + 1) - \\ln(n)\\big).\n" +
                "\\end{aligned}$$\n" +
                "Or, d’après la question 1 (avec $k = n$), $\\ln(n + 1) - \\ln(n) \\le \\frac{1}{n}$, donc $v_{n+1} - v_n \\ge 0$.\n" +
                "La suite $(v_n)_{n \\ge 1}$ est donc **croissante**.",
              verification:
                "Tests aux premiers rangs : $u_1 = 1$, $u_2 = 1{,}5 - \\ln 2 \\approx 0{,}807$ (décroît) ; $v_1 = 0$, $v_2 = 1 - \\ln 2 \\approx 0{,}307$ (croît). Exact !",
              pitfalls:
                "Se tromper de signe en développant $- \\big(u_n - \\frac{1}{n}\\big) = -u_n + \\frac{1}{n}$."
            },
            {
              label: "4",
              points: 1,
              statement:
                "Démontrer que pour tout $n \\ge 1$, $0 = v_1 \\le v_n \\le u_n \\le u_1 = 1$. En déduire que les suites $(u_n)$ et $(v_n)$ convergent vers une **même limite** finie $\\gamma \\in [0\\,;\\,1]$ (appelée **constante d’Euler**), puis donner un encadrement numérique de $\\gamma$ à l’aide du rang $n = 4$.",
              decoding:
                "Démonstration complète du **théorème des suites adjacentes** sans même avoir à l’admettre ! Ce raisonnement en 5 lignes est un classique absolu des kholles de MPSI.",
              hint:
                "Utilisez $(v_n)$ croissante, $(u_n)$ décroissante, et $u_n - v_n = \\frac{1}{n} > 0$, puis appliquez le théorème de convergence monotone à chacune des deux suites avant de passer à la limite dans $u_n - v_n = \\frac{1}{n}$.",
              solution:
                "**1. Encadrement global :** pour tout $n \\ge 1$, $u_n - v_n = \\frac{1}{n} > 0$, donc $v_n \\le u_n$. De plus, $(v_n)$ est croissante (donc $v_1 \\le v_n$) et $(u_n)$ est décroissante (donc $u_n \\le u_1$). Comme $u_1 = H_1 - \\ln(1) = 1$ et $v_1 = u_1 - 1 = 0$, on obtient pour tout $n \\ge 1$ :\n" +
                "$$0 = v_1 \\le v_n \\le u_n \\le u_1 = 1.$$\n\n" +
                "**2. Convergence vers une même limite $\\gamma$ :**\n" +
                "- $(u_n)$ est décroissante et minorée par $0$ : par le théorème de convergence monotone, elle converge vers une limite finie $\\gamma \\in [0\\,;\\,1]$.\n" +
                "- $(v_n)$ est croissante et majorée par $1$ : par le théorème de convergence monotone, elle converge vers une limite finie $\\gamma' \\in [0\\,;\\,1]$.\n" +
                "- Or $\\lim_{n \\to +\\infty} (u_n - v_n) = \\lim_{n \\to +\\infty} \\frac{1}{n} = 0$, donc par unicité de la limite, $\\gamma - \\gamma' = 0$, soit $\\gamma' = \\gamma$.\n\n" +
                "Les suites $(u_n)$ et $(v_n)$ sont donc **adjacentes** et convergent vers la même constante $\\gamma$ (constante d’Euler-Mascheroni), avec $v_n \\le \\gamma \\le u_n$ pour tout $n \\ge 1$.\n\n" +
                "**3. Encadrement au rang $n = 4$ :** $H_4 = 1 + \\frac{1}{2} + \\frac{1}{3} + \\frac{1}{4} = \\frac{25}{12} \\approx 2{,}0833$ et $\\ln(4) \\approx 1{,}3863$, d’où :\n" +
                "$$v_4 = \\frac{25}{12} - \\ln(4) - \\frac{1}{4} = \\frac{11}{6} - \\ln(4) \\approx 0{,}447 \\qquad \\text{et} \\qquad u_4 = \\frac{25}{12} - \\ln(4) \\approx 0{,}697.$$\n" +
                "Ainsi, **$0{,}44 < \\gamma < 0{,}70$** (la valeur connue étant $\\gamma \\approx 0{,}5772156649\\dots$, et l’on ignore encore aujourd’hui si $\\gamma$ est rationnel ou irrationnel !).",
              verification:
                "Largeur de l’encadrement au rang $4$ : $u_4 - v_4 = \\frac{1}{4} = 0{,}25$, et $0{,}697 - 0{,}447 = 0{,}250$. Exact !",
              pitfalls:
                "En encadrant $\\gamma$ à partir de valeurs approchées, toujours arrondir la borne inférieure par **défaut** ($0{,}447 \\to 0{,}44$) et la borne supérieure par **excès** ($0{,}697 \\to 0{,}70$) afin que l’encadrement reste mathématiquement rigoureux !"
            },
            {
              label: "5",
              points: 0.75,
              statement:
                "Pour tout entier $n \\ge 1$, on considère la somme partielle de la **série harmonique alternée** :\n" +
                "$$S_{2n} = \\sum_{k=1}^{2n} \\frac{(-1)^{k-1}}{k} = 1 - \\frac{1}{2} + \\frac{1}{3} - \\frac{1}{4} + \\dots + \\frac{1}{2n - 1} - \\frac{1}{2n}.$$\n" +
                "Démontrer que pour tout $n \\ge 1$, $S_{2n} = H_{2n} - H_n$.",
              decoding:
                "Manipulation algébrique de sommes finies (séparation des indices pairs et impairs) — un grand classique de début de MPSI !",
              hint:
                "Partez de $H_{2n}$ (qui a tous les signes $+$) et retranchez **deux fois** la somme des termes d’indices pairs $\\sum_{j=1}^{n} \\frac{1}{2j} = \\frac{1}{2}H_n$ !",
              solution:
                "Pour tout entier $n \\ge 1$, séparons dans $S_{2n}$ les termes d’indices impairs (affectés d’un signe $+$) et les termes d’indices pairs (affectés d’un signe $-$) :\n" +
                "$$\\begin{aligned}\n" +
                "S_{2n} &= \\sum_{j=1}^{n} \\frac{1}{2j - 1} - \\sum_{j=1}^{n} \\frac{1}{2j} \\\\\n" +
                "&= \\left(\\sum_{j=1}^{n} \\frac{1}{2j - 1} + \\sum_{j=1}^{n} \\frac{1}{2j}\\right) - 2\\sum_{j=1}^{n} \\frac{1}{2j} \\\\\n" +
                "&= \\sum_{k=1}^{2n} \\frac{1}{k} - \\sum_{j=1}^{n} \\frac{1}{j} \\\\\n" +
                "&= H_{2n} - H_n.\n" +
                "\\end{aligned}$$",
              verification:
                "Contrôle pour $n = 2$ : $S_4 = 1 - \\frac{1}{2} + \\frac{1}{3} - \\frac{1}{4} = \\frac{7}{12}$ ; $H_4 - H_2 = \\frac{25}{12} - \\frac{3}{2} = \\frac{25 - 18}{12} = \\frac{7}{12}$. Exact !",
              pitfalls:
                "Oublier le facteur $2$ devant la somme des termes pairs (si l’on ne soustrait qu’une fois les termes pairs à $H_{2n}$, on obtient seulement les termes impairs !)."
            },
            {
              label: "6",
              points: 0.75,
              statement:
                "En exprimant $H_{2n} - H_n$ à l’aide de $u_{2n}$ et $u_n$, déterminer $\\lim_{n \\to +\\infty} S_{2n}$, puis justifier que la suite complète $\\left(S_N\\right)_{N \\ge 1}$ (où $S_N = \\sum_{k=1}^{N} \\frac{(-1)^{k-1}}{k}$) converge vers cette même limite.",
              decoding:
                "Final époustouflant : la constante d’Euler $\\gamma$, bien qu’inconnue sous forme fermée, se **simplifie miraculeusement** ($\\gamma - \\gamma = 0$), révélant l’identité célèbre de Mercator :\n" +
                "$$1 - \\frac{1}{2} + \\frac{1}{3} - \\frac{1}{4} + \\dots = \\ln(2) !$$",
              hint:
                "Remplacez $H_k$ par $\\ln(k) + u_k$, simplifiez $\\ln(2n) - \\ln(n)$, puis reliez $S_{2n+1}$ à $S_{2n}$ pour conclure sur la suite entière $(S_N)$.",
              solution:
                "**1. Limite de $(S_{2n})$ :** par définition de $(u_n)$, on a $H_n = \\ln(n) + u_n$ et $H_{2n} = \\ln(2n) + u_{2n}$. D’après la question 5 :\n" +
                "$$\\begin{aligned}\n" +
                "S_{2n} = H_{2n} - H_n &= \\big(\\ln(2n) + u_{2n}\\big) - \\big(\\ln(n) + u_n\\big) \\\\\n" +
                "&= \\big(\\ln(2) + \\ln(n)\\big) - \\ln(n) + u_{2n} - u_n \\\\\n" +
                "&= \\ln(2) + u_{2n} - u_n.\n" +
                "\\end{aligned}$$\n\n" +
                "Or, d’après la question 4, la suite $(u_n)$ converge vers $\\gamma$, donc la sous-suite $(u_{2n})$ converge également vers $\\gamma$. Par opérations sur les limites :\n" +
                "$$\\lim_{n \\to +\\infty} S_{2n} = \\ln(2) + \\gamma - \\gamma = \\ln(2).$$\n\n" +
                "**2. Convergence de la suite entière $(S_N)_{N \\ge 1}$ :** pour tout $n \\ge 1$, la sous-suite d’indices impairs vérifie :\n" +
                "$$S_{2n+1} = S_{2n} + \\frac{1}{2n + 1}.$$\n" +
                "Comme $\\lim_{n \\to +\\infty} S_{2n} = \\ln(2)$ et $\\lim_{n \\to +\\infty} \\frac{1}{2n + 1} = 0$, on a aussi $\\lim_{n \\to +\\infty} S_{2n+1} = \\ln(2)$.\n" +
                "Les deux sous-suites $(S_{2n})$ et $(S_{2n+1})$ convergeant vers la même limite $\\ln(2)$, la suite complète $(S_N)_{N \\ge 1}$ converge vers :\n" +
                "$$\\lim_{N \\to +\\infty} \\sum_{k=1}^{N} \\frac{(-1)^{k-1}}{k} = \\ln(2).$$",
              verification:
                "Remarquons que l’on vient de démontrer sans les séries entières de CPGE l’un des théorèmes les plus célèbres de l’analyse : $\\sum_{k=1}^{+\\infty} \\frac{(-1)^{k-1}}{k} = \\ln(2) \\approx 0{,}6931$ !",
              pitfalls:
                "S’arrêter à $\\lim S_{2n} = \\ln(2)$ sans traiter la sous-suite impaire $(S_{2n+1})$ : une sous-suite qui converge ne suffit jamais à elle seule à prouver la convergence de la suite entière !"
            }
          ]
        },

        /* ---------------------------------------------------------------------
           SUJET 6 — EXERCICE 4 (5 pts)
           --------------------------------------------------------------------- */
        {
          number: 4,
          title: "Marche aléatoire et ruine du joueur : chaîne de Markov à états absorbants",
          points: 5,
          recommendedTime: "60 min",
          themes: ["Chaînes de Markov absorbantes", "Probabilités totales", "Temps d’arrêt", "Matrice fondamentale"],
          context:
            "Un joueur dispose initialement d’une fortune entière $k \\in \\{0, 1, 2, 3\\}$ (en jetons) et dispute une suite de manches indépendantes contre une banque :\n" +
            "- s’il possède $0$ jeton (**ruine**) ou $3$ jetons (**victoire**), la partie s’arrête définitivement (les états $0$ et $3$ sont **absorbants**) ;\n" +
            "- sinon (états transitoires $1$ ou $2$), à chaque manche il gagne $1$ jeton avec probabilité $p = \\frac{2}{3}$ et perd $1$ jeton avec probabilité $q = \\frac{1}{3}$.\n\n" +
            "On note $X_n \\in \\{0, 1, 2, 3\\}$ sa fortune après $n$ manches ($X_n$ reste constante une fois un état absorbant atteint) et $T$ le nombre aléatoire de manches jouées jusqu’à la fin de la partie.",
          svg:
            '<svg viewBox="0 0 540 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chaîne de Markov à 4 états 0, 1, 2, 3 de la ruine du joueur avec états absorbants 0 et 3">' +
            '<defs>' +
            '<marker id="arr-s6e4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">' +
            '<path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>' +
            '</marker>' +
            '<marker id="arr-s6e4-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">' +
            '<path d="M 0 1 L 10 5 L 0 9 z" fill="#047857"/>' +
            '</marker>' +
            '<marker id="arr-s6e4-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">' +
            '<path d="M 0 1 L 10 5 L 0 9 z" fill="#b91c1c"/>' +
            '</marker>' +
            '</defs>' +
            '<rect width="540" height="195" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>' +
            '<text x="20" y="24" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#1e3a8a">Marche aléatoire sur {0, 1, 2, 3} — États absorbants 0 (Ruine) et 3 (Victoire)</text>' +
            '<path d="M 78 96 C 36 58, 36 146, 78 122" fill="none" stroke="#b91c1c" stroke-width="1.6" marker-end="url(#arr-s6e4-red)"/>' +
            '<text x="35" y="113" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="#b91c1c">1</text>' +
            '<path d="M 462 96 C 504 58, 504 146, 462 122" fill="none" stroke="#047857" stroke-width="1.6" marker-end="url(#arr-s6e4-green)"/>' +
            '<text x="498" y="113" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="#047857">1</text>' +
            '<path d="M 193 122 Q 156 146 122 122" fill="none" stroke="#b91c1c" stroke-width="1.8" marker-end="url(#arr-s6e4-red)"/>' +
            '<text x="157" y="150" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="#b91c1c">1/3</text>' +
            '<path d="M 235 96 Q 270 68 305 96" fill="none" stroke="#047857" stroke-width="1.8" marker-end="url(#arr-s6e4-green)"/>' +
            '<text x="270" y="75" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="#047857">2/3</text>' +
            '<path d="M 305 122 Q 270 148 235 122" fill="none" stroke="#b91c1c" stroke-width="1.8" marker-end="url(#arr-s6e4-red)"/>' +
            '<text x="270" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="#b91c1c">1/3</text>' +
            '<path d="M 347 96 Q 382 68 418 96" fill="none" stroke="#047857" stroke-width="1.8" marker-end="url(#arr-s6e4-green)"/>' +
            '<text x="383" y="75" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="#047857">2/3</text>' +
            '<circle cx="100" cy="109" r="22" fill="#fef2f2" stroke="#b91c1c" stroke-width="2.4"/>' +
            '<text x="100" y="114" text-anchor="middle" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#b91c1c">0</text>' +
            '<text x="100" y="176" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#b91c1c">Ruine (absorbant)</text>' +
            '<circle cx="214" cy="109" r="22" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>' +
            '<text x="214" y="114" text-anchor="middle" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#1e3a8a">1</text>' +
            '<circle cx="326" cy="109" r="22" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2"/>' +
            '<text x="326" y="114" text-anchor="middle" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#1e3a8a">2</text>' +
            '<circle cx="440" cy="109" r="22" fill="#f2fbf7" stroke="#047857" stroke-width="2.4"/>' +
            '<text x="440" y="114" text-anchor="middle" font-family="Georgia, serif" font-size="15" font-weight="bold" fill="#047857">3</text>' +
            '<text x="440" y="176" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#047857">Victoire (absorbant)</text>' +
            '</svg>',
          questions: [
            {
              label: "1",
              points: 0.75,
              statement:
                "Écrire la matrice de transition $P$ de cette chaîne de Markov sur les états ordonnés $(0, 1, 2, 3)$, calculer $P^2$, puis interpréter le coefficient $(P^2)_{1,3}$ (ligne de l’état $1$, colonne de l’état $3$).",
              decoding:
                "Attention à l’indexation des lignes et colonnes à partir de $0$ : l’état $0$ est la première ligne, l’état $3$ la quatrième. Les états absorbants possèdent un $1$ sur la diagonale et des $0$ ailleurs.",
              hint:
                "Pour calculer $P^2$ rapidement, utilisez la structure par blocs (les lignes $0$ et $3$ sont invariantes !).",
              solution:
                "**1. Matrice de transition $P$ :** dans l’ordre des états $(0, 1, 2, 3)$ :\n" +
                "$$P = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ \\frac{1}{3} & 0 & \\frac{2}{3} & 0 \\\\ 0 & \\frac{1}{3} & 0 & \\frac{2}{3} \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}.$$\n\n" +
                "**2. Calcul de $P^2$ :**\n" +
                "$$P^2 = \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ \\frac{1}{3} & \\frac{2}{9} & 0 & \\frac{4}{9} \\\\ \\frac{1}{9} & 0 & \\frac{2}{9} & \\frac{2}{3} \\\\ 0 & 0 & 0 & 1 \\end{pmatrix}.$$\n" +
                "*(Vérifions par exemple la ligne de l’état $1$ : $1 \\to 0 \\to 0$ donne $\\frac{1}{3} \\cdot 1 = \\frac{1}{3}$, $1 \\to 2 \\to 1$ donne $\\frac{2}{3} \\cdot \\frac{1}{3} = \\frac{2}{9}$, et $1 \\to 2 \\to 3$ donne $\\frac{2}{3} \\cdot \\frac{2}{3} = \\frac{4}{9}$ ; somme : $\\frac{3 + 2 + 4}{9} = 1$.)*\n\n" +
                "**3. Interprétation de $(P^2)_{1,3} = \\frac{4}{9}$ :** en partant avec $1$ jeton, la probabilité d’avoir atteint la victoire ($3$ jetons) en au plus $2$ manches (ici exactement $2$ victoires consécutives $1 \\to 2 \\to 3$) vaut $\\frac{4}{9}$.",
              verification:
                "Somme de la ligne de l’état $2$ dans $P^2$ : $\\frac{1}{9} + 0 + \\frac{2}{9} + \\frac{6}{9} = 1$. Exact !",
              pitfalls:
                "Confondre l’indice d’état ($0, 1, 2, 3$) et le numéro de ligne ($1, 2, 3, 4$) : toujours nommer explicitement les états."
            },
            {
              label: "2",
              points: 0.75,
              statement:
                "On extrait la sous-matrice $Q = \\begin{pmatrix} 0 & \\frac{2}{3} \\\\ \\frac{1}{3} & 0 \\end{pmatrix}$ des transitions entre les deux états transitoires $\\{1, 2\\}$. Calculer $Q^2$, puis exprimer $Q^{2m}$ et $Q^{2m+1}$ pour tout $m \\in \\mathbb{N}$. En déduire que la partie s’arrête **presque sûrement** en temps fini (c’est-à-dire $\\lim_{n \\to +\\infty} P(T > n) = 0$).",
              decoding:
                "Le bloc transitoire $Q$ gouverne la survie de la partie : la somme de la ligne $k$ de $Q^n$ est exactement la probabilité $P_k(T > n)$ que la partie ne soit pas encore terminée après $n$ manches !",
              hint:
                "Constatez que $Q^2 = \\frac{2}{9} I_2$ : la matrice $Q^2$ est scalaire !",
              solution:
                "**1. Calcul de $Q^2$ :**\n" +
                "$$Q^2 = \\begin{pmatrix} 0 & \\frac{2}{3} \\\\ \\frac{1}{3} & 0 \\end{pmatrix} \\begin{pmatrix} 0 & \\frac{2}{3} \\\\ \\frac{1}{3} & 0 \\end{pmatrix} = \\begin{pmatrix} \\frac{2}{9} & 0 \\\\ 0 & \\frac{2}{9} \\end{pmatrix} = \\frac{2}{9} I_2.$$\n\n" +
                "**2. Puissances $Q^{2m}$ et $Q^{2m+1}$ :** par récurrence immédiate, pour tout $m \\in \\mathbb{N}$ :\n" +
                "$$Q^{2m} = \\left(Q^2\\right)^m = \\left(\\frac{2}{9}\\right)^m I_2 \\qquad \\text{et} \\qquad Q^{2m+1} = Q^{2m} Q = \\left(\\frac{2}{9}\\right)^m Q.$$\n\n" +
                "**3. Absorption presque sûre :** les états $0$ et $3$ étant absorbants, la partie continue au-delà de $n$ manches si et seulement si le joueur reste dans $\\{1, 2\\}$ pendant les $n$ premières manches. Ainsi, en partant de l’état $1$ (resp. $2$), $P_k(T > n)$ est la somme des coefficients de la ligne correspondante de $Q^n$ :\n" +
                "- $P_1(T > 2m) = P_2(T > 2m) = \\left(\\frac{2}{9}\\right)^m$ ;\n" +
                "- $P_1(T > 2m + 1) = \\frac{2}{3}\\left(\\frac{2}{9}\\right)^m$ et $P_2(T > 2m + 1) = \\frac{1}{3}\\left(\\frac{2}{9}\\right)^m$.\n\n" +
                "Comme $0 < \\frac{2}{9} < 1$, toutes ces probabilités tendent vers $0$ lorsque $m \\to +\\infty$ : donc $\\lim_{n \\to +\\infty} P_k(T > n) = 0$. La probabilité que la partie dure indéfiniment est nulle : **la partie s’arrête presque sûrement en temps fini** !",
              verification:
                "Parité des allers-retours : en partant de $1$, après un nombre pair $2m$ de manches sans absorption, on est forcément de retour en $1$ (d’où $Q^{2m}$ diagonale !) ; après $2m+1$ manches, forcément en $2$ !",
              pitfalls:
                "Affirmer que la chaîne converge vers une *unique* distribution invariante : c’est FAUX ici car $P$ possède des zéros et deux états absorbants !"
            },
            {
              label: "3",
              points: 1,
              statement:
                "Pour tout $k \\in \\{0, 1, 2, 3\\}$, on note $u_k$ la probabilité que le joueur finisse par atteindre l’état $3$ (victoire) en partant de la fortune initiale $k$. Préciser $u_0$ et $u_3$, justifier à l’aide de la formule des probabilités totales (conditionnement au premier pas) le système linéaire vérifié par $(u_1, u_2)$, puis déterminer les valeurs exactes de $u_1$ et $u_2$.",
              decoding:
                "Méthode reine des chaînes de Markov (analyse au premier pas, ou *first-step analysis*) : conditionner par le résultat de la toute première manche et invoquer la propriété de Markov (absence de mémoire) !",
              hint:
                "De l’état $1$, on passe en $0$ (proba $\\frac{1}{3}$) ou en $2$ (proba $\\frac{2}{3}$), d’où $u_1 = \\frac{1}{3}u_0 + \\frac{2}{3}u_2$. Écrivez de même l’équation pour $u_2$ et résolvez.",
              solution:
                "**1. Conditions aux bords :** si le joueur part de $0$, la partie est immédiatement perdue, donc $u_0 = 0$ ; s’il part de $3$, elle est immédiatement gagnée, donc $u_3 = 1$.\n\n" +
                "**2. Analyse au premier pas :**\n" +
                "- En partant de l’état $1$, à l’issue de la première manche le joueur passe en $0$ avec probabilité $\\frac{1}{3}$ ou en $2$ avec probabilité $\\frac{2}{3}$ (système complet d’événements). Par la formule des probabilités totales et la propriété de Markov (la suite de la partie depuis le nouvel état suit exactement la même loi) :\n" +
                "$$u_1 = \\frac{1}{3}u_0 + \\frac{2}{3}u_2 = \\frac{2}{3}u_2.$$\n" +
                "- De même, en partant de l’état $2$ :\n" +
                "$$u_2 = \\frac{1}{3}u_1 + \\frac{2}{3}u_3 = \\frac{1}{3}u_1 + \\frac{2}{3}.$$\n\n" +
                "**3. Résolution du système :** en injectant $u_1 = \\frac{2}{3}u_2$ dans la seconde équation :\n" +
                "$$u_2 = \\frac{1}{3}\\left(\\frac{2}{3}u_2\\right) + \\frac{2}{3} \\iff \\left(1 - \\frac{2}{9}\\right)u_2 = \\frac{2}{3} \\iff \\frac{7}{9}u_2 = \\frac{2}{3} \\iff u_2 = \\frac{2}{3} \\times \\frac{9}{7} = \\frac{6}{7}.$$\n" +
                "On en déduit aussitôt :\n" +
                "$$u_1 = \\frac{2}{3} \\times \\frac{6}{7} = \\frac{4}{7}.$$\n\n" +
                "Ainsi, **$u_1 = \\frac{4}{7} \\approx 57{,}1\\,\\%$** et **$u_2 = \\frac{6}{7} \\approx 85{,}7\\,\\%$**.",
              verification:
                "Vérification par la série géométrique des chemins gagnants depuis $1$ : $1 \\to (2 \\to 1)^m \\to 2 \\to 3$ a probabilité $\\left(\\frac{2}{9}\\right)^m \\cdot \\frac{4}{9}$, dont la somme vaut $\\frac{4/9}{1 - 2/9} = \\frac{4}{7}$ ! Formule générale de la ruine du joueur $\\frac{1 - (q/p)^k}{1 - (q/p)^3}$ avec $q/p = 1/2$ : $\\frac{1 - 1/2}{7/8} = \\frac{4}{7}$ et $\\frac{1 - 1/4}{7/8} = \\frac{6}{7}$ !",
              pitfalls:
                "Oublier de justifier $u_0 = 0$ et $u_3 = 1$ ou inverser les coefficients $\\frac{1}{3}$ et $\\frac{2}{3}$."
            },
            {
              label: "4",
              points: 0.75,
              statement:
                "En déduire les probabilités de ruine $r_1$ et $r_2$ en partant de $1$ ou $2$ jetons. Démontrer ensuite que pour tout réel $\\lambda \\in [0\\,;\\,1]$, la distribution $\\pi_\\lambda = \\begin{pmatrix} \\lambda & 0 & 0 & 1 - \\lambda \\end{pmatrix}$ est une distribution invariante de la chaîne de Markov (expliquer pourquoi il n’y a pas unicité).",
              decoding:
                "La question 2 (absorption presque sûre) est indispensable pour affirmer $r_k + u_k = 1$ ! En effet, l’événement « ne jamais être absorbé » étant de probabilité nulle, le joueur finit nécessairement soit ruiné, soit vainqueur.",
              hint:
                "Calculez $\\pi_\\lambda P$ directement et comparez avec $\\pi_\\lambda$.",
              solution:
                "**1. Probabilités de ruine :** d’après la question 2, la partie s’arrête presque sûrement en temps fini (soit en $0$, soit en $3$, deux événements incompatibles). Par conséquent, $r_k + u_k = 1$, d’où :\n" +
                "$$r_1 = 1 - u_1 = 1 - \\frac{4}{7} = \\frac{3}{7} \\qquad \\text{et} \\qquad r_2 = 1 - u_2 = 1 - \\frac{6}{7} = \\frac{1}{7}.$$\n\n" +
                "**2. Infinité de distributions invariantes :** pour tout $\\lambda \\in [0\\,;\\,1]$, les composantes de $\\pi_\\lambda = \\begin{pmatrix} \\lambda & 0 & 0 & 1 - \\lambda \\end{pmatrix}$ sont positives de somme $\\lambda + (1 - \\lambda) = 1$, et :\n" +
                "$$\\pi_\\lambda P = \\begin{pmatrix} \\lambda & 0 & 0 & 1 - \\lambda \\end{pmatrix} \\begin{pmatrix} 1 & 0 & 0 & 0 \\\\ \\frac{1}{3} & 0 & \\frac{2}{3} & 0 \\\\ 0 & \\frac{1}{3} & 0 & \\frac{2}{3} \\\\ 0 & 0 & 0 & 1 \\end{pmatrix} = \\begin{pmatrix} \\lambda & 0 & 0 & 1 - \\lambda \\end{pmatrix} = \\pi_\\lambda.$$\n\n" +
                "Il existe donc une **infinité** de distributions invariantes (contrairement à l’exercice 4 du Sujet 5) : cela provient du fait que la chaîne possède **deux classes absorbantes distinctes** $\\{0\\}$ et $\\{3\\}$, qui ne communiquent pas entre elles. La limite de $\\pi_n$ dépend alors de l’état initial : depuis l’état $1$, $\\pi_n \\to \\left(\\frac{3}{7}\\,;\\,0\\,;\\,0\\,;\\,\\frac{4}{7}\\right)$ ; depuis l’état $2$, $\\pi_n \\to \\left(\\frac{1}{7}\\,;\\,0\\,;\\,0\\,;\\,\\frac{6}{7}\\right)$.",
              verification:
                "On vérifie facilement que toute solution de $\\pi P = \\pi$ impose $y = \\frac{1}{3}z$ et $z = \\frac{2}{3}y$, donc $y = z = 0$ : les $\\pi_\\lambda$ sont exactement *toutes* les distributions invariantes !",
              pitfalls:
                "Écrire $r_k = 1 - u_k$ sans mentionner que la partie s’arrête presque sûrement (s’il existait une probabilité non nulle de jouer éternellement, on aurait $r_k + u_k < 1$ !)."
            },
            {
              label: "5",
              points: 1,
              statement:
                "On note $t_k = E_k(T)$ l’espérance du nombre de manches avant la fin de la partie en partant de l’état $k \\in \\{0, 1, 2, 3\\}$. Préciser $t_0$ et $t_3$, établir le système linéaire vérifié par $(t_1, t_2)$ en conditionnant par la première manche, puis calculer les valeurs exactes de $t_1$ et $t_2$.",
              decoding:
                "Même technique d’analyse au premier pas, mais avec le terme **« $+ 1$ »** crucial comptant la première manche qui vient d’être disputée !",
              hint:
                "Depuis l’état $1$, la première manche coûte $1$ coup, puis il reste en moyenne $t_0$ coups (proba $\\frac{1}{3}$) ou $t_2$ coups (proba $\\frac{2}{3}$), donc $t_1 = 1 + \\frac{1}{3}t_0 + \\frac{2}{3}t_2$.",
              solution:
                "**1. Conditions aux bords :** en partant de $0$ ou $3$, la partie est déjà terminée ($0$ manche jouée), donc $t_0 = 0$ et $t_3 = 0$.\n\n" +
                "**2. Système d’espérances au premier pas :**\n" +
                "- Depuis l’état $1$, on joue $1$ manche, puis l’on passe en $0$ (avec probabilité $\\frac{1}{3}$, durée restante $t_0 = 0$) ou en $2$ (avec probabilité $\\frac{2}{3}$, durée moyenne restante $t_2$) :\n" +
                "$$t_1 = 1 + \\frac{1}{3}t_0 + \\frac{2}{3}t_2 = 1 + \\frac{2}{3}t_2.$$\n" +
                "- De même, depuis l’état $2$ :\n" +
                "$$t_2 = 1 + \\frac{1}{3}t_1 + \\frac{2}{3}t_3 = 1 + \\frac{1}{3}t_1.$$\n\n" +
                "**3. Résolution :** en reportant $t_2 = 1 + \\frac{1}{3}t_1$ dans la première équation :\n" +
                "$$\\begin{aligned}\n" +
                "t_1 &= 1 + \\frac{2}{3}\\left(1 + \\frac{1}{3}t_1\\right) = \\frac{5}{3} + \\frac{2}{9}t_1 \\\\\n" +
                "&\\iff \\frac{7}{9}t_1 = \\frac{5}{3} \\iff t_1 = \\frac{5}{3} \\times \\frac{9}{7} = \\frac{15}{7} \\approx 2{,}14 \\text{ manches.}\n" +
                "\\end{aligned}$$\n" +
                "On en déduit :\n" +
                "$$t_2 = 1 + \\frac{1}{3} \\times \\frac{15}{7} = 1 + \\frac{5}{7} = \\frac{12}{7} \\approx 1{,}71 \\text{ manches.}$$",
              verification:
                "Cohérence intuitive : $t_2 = \\frac{12}{7} < t_1 = \\frac{15}{7}$ car le jeu étant favorable au joueur ($p = \\frac{2}{3}$), partir de $2$ rapproche immédiatement de la sortie victorieuse $3$ (en 1 seul coup avec proba $\\frac{2}{3}$), tandis que partir de $1$ renvoie souvent en $2$ ! Contrôle par la série $\\sum_{n=0}^{+\\infty} P_1(T > n) = \\left(1 + \\frac{2}{3}\\right)\\sum_{m=0}^{+\\infty} \\left(\\frac{2}{9}\\right)^m = \\frac{5}{3} \\times \\frac{9}{7} = \\frac{15}{7}$ !",
              pitfalls:
                "Oublier le terme « $1 +$ » dans $t_1 = 1 + \\frac{2}{3}t_2$ (cela donnerait le système homogène de solution nulle $t_1 = t_2 = 0$ !)."
            },
            {
              label: "6",
              points: 0.75,
              statement:
                "Calculer la **matrice fondamentale** $N = (I_2 - Q)^{-1}$ associée au bloc transitoire $Q$. Retrouver le vecteur colonne $\\begin{pmatrix} t_1 \\\\ t_2 \\end{pmatrix}$ à l’aide de $N$ et interpréter chaque coefficient de $N$ en lien avec la série $\\sum_{n=0}^{+\\infty} Q^n$.",
              decoding:
                "Ouverture royale vers la théorie générale des chaînes de Markov absorbantes (programme de L2 / écoles d’ingénieurs) : la somme des puissances $Q^n$ converge vers $N = (I_2 - Q)^{-1}$, dont le coefficient $N_{i,j}$ est le **nombre moyen de passages** dans l’état $j$ avant absorption en partant de $i$ !",
              hint:
                "Réécrivez le système de la question 5 sous la forme matricielle $(I_2 - Q)\\begin{pmatrix} t_1 \\\\ t_2 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$, puis inversez la matrice $2 \\times 2$ $(I_2 - Q)$.",
              solution:
                "**1. Calcul de la matrice fondamentale $N = (I_2 - Q)^{-1}$ :**\n" +
                "$$I_2 - Q = \\begin{pmatrix} 1 & -\\frac{2}{3} \\\\ -\\frac{1}{3} & 1 \\end{pmatrix}.$$\n" +
                "Son déterminant vaut $\\det(I_2 - Q) = 1 - \\left(-\\frac{2}{3}\\right)\\left(-\\frac{1}{3}\\right) = 1 - \\frac{2}{9} = \\frac{7}{9} \\neq 0$. Ainsi, $I_2 - Q$ est inversible et :\n" +
                "$$N = (I_2 - Q)^{-1} = \\frac{9}{7}\\begin{pmatrix} 1 & \\frac{2}{3} \\\\ \\frac{1}{3} & 1 \\end{pmatrix} = \\begin{pmatrix} \\frac{9}{7} & \\frac{6}{7} \\\\ \\frac{3}{7} & \\frac{9}{7} \\end{pmatrix}.$$\n\n" +
                "**2. Retour sur $(t_1, t_2)$ :** le système de la question 5 s’écrit matriciellement $\\begin{pmatrix} t_1 \\\\ t_2 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix} + Q\\begin{pmatrix} t_1 \\\\ t_2 \\end{pmatrix}$, soit $(I_2 - Q)\\begin{pmatrix} t_1 \\\\ t_2 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix}$, d’où :\n" +
                "$$\\begin{pmatrix} t_1 \\\\ t_2 \\end{pmatrix} = N\\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} \\frac{9}{7} + \\frac{6}{7} \\\\ \\frac{3}{7} + \\frac{9}{7} \\end{pmatrix} = \\begin{pmatrix} \\frac{15}{7} \\\\ \\frac{12}{7} \\end{pmatrix}.$$\n\n" +
                "**3. Interprétation probabiliste de $N = \\sum_{n=0}^{+\\infty} Q^n$ :** d’après la question 2, $\\sum_{n=0}^{2m+1} Q^n = (I_2 + Q)\\sum_{j=0}^{m} \\left(\\frac{2}{9}\\right)^j I_2 \\xrightarrow[m \\to +\\infty]{} \\frac{9}{7}(I_2 + Q) = N$.\n" +
                "Comme $(Q^n)_{i,j}$ est la probabilité d’être dans l’état $j$ à l’instant $n$ en partant de $i$, la somme $N_{i,j} = \\sum_{n=0}^{+\\infty} (Q^n)_{i,j}$ représente l’**espérance du nombre de visites** dans l’état transitoire $j$ avant absorption en partant de $i$ :\n" +
                "- en partant de $1$, le joueur visite en moyenne $\\frac{9}{7}$ fois l’état $1$ (en comptant l’instant $0$) et $\\frac{6}{7}$ fois l’état $2$, pour un total de $\\frac{9}{7} + \\frac{6}{7} = \\frac{15}{7}$ manches ;\n" +
                "- en partant de $2$, il visite en moyenne $\\frac{3}{7}$ fois l’état $1$ et $\\frac{9}{7}$ fois l’état $2$, soit $\\frac{12}{7}$ manches.",
              verification:
                "Bonus d’Agrégé : le produit $N \\begin{pmatrix} 1/3 & 0 \\\\ 0 & 2/3 \\end{pmatrix} = \\begin{pmatrix} 3/7 & 4/7 \\\\ 1/7 & 6/7 \\end{pmatrix}$ redonne aussi d’un seul coup les quatre probabilités d’absorption $(r_1, u_1)$ et $(r_2, u_2)$ des questions 3 et 4 !",
              pitfalls:
                "Oublier de changer les signes des coefficients hors-diagonale dans l’inverse d’une matrice $2 \\times 2$ (tous les coefficients de $N$ doivent être **positifs**, puisque ce sont des nombres moyens de visites !)."
            }
          ]
        }
      ]
    }
  );
})();
