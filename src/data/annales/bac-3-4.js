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
       SUJET 3 : AMÉRIQUE DU NORD & CENTRES ÉTRANGERS (SPÉCIALITÉ MATHÉMATIQUES)
       ========================================================================= */
    {
      id: "bac-amerique-3",
      exam: "bac",
      track: "Spécialité Mathématiques",
      title: "Baccalauréat Spécialité — Amérique du Nord & Centres Étrangers (Sujet Complet)",
      session: "Session Mai · Amérique du Nord (Sujet Type Officiel)",
      durationMinutes: 240,
      totalPoints: 20,
      difficulty: "Standard Bac · Exigeant",
      themes: [
        "Sommes de variables aléatoires & Échantillonnage",
        "Équation différentielle logistique de Verhulst",
        "Suite de Héron (convergence quadratique) & Python",
        "Vrai / Faux approfondi de jury"
      ],
      overview:
        "Ce sujet complet de 4 heures s’inscrit dans la tradition des sujets d’Amérique du Nord et des Centres Étrangers, réputés pour leur richesse conceptuelle et leur ouverture vers la modélisation : contrôle statistique par l’inégalité de Bienaymé-Tchebychev, équation différentielle non linéaire de Verhulst ramenée à une équation linéaire par changement de variable, algorithme de Héron à convergence quadratique vers $\\sqrt{2}$, et un Vrai / Faux exigeant ciblant les cinq pièges classiques de logique du programme.\n\n" +
        "**Stratégie de l’Agrégé :** dans l’Exercice 4 (Vrai / Faux), rappelez-vous la règle d’or absolue : pour prouver qu’une affirmation universelle est **FAUSSE**, un seul contre-exemple explicite et vérifié suffit ; pour prouver qu’elle est **VRAIE**, un exemple ne prouve rien, seule une démonstration générale emporte les points.",
      exercises: [
        /* ---------------------------------------------------------------------
           SUJET 3 — EXERCICE 1 (5 pts)
           --------------------------------------------------------------------- */
        {
          number: 1,
          title: "Sommes de variables aléatoires, Bienaymé-Tchebychev et échantillonnage",
          points: 5,
          recommendedTime: "50 min",
          themes: ["Sommes de variables aléatoires", "Bienaymé-Tchebychev", "Échantillonnage"],
          context:
            "**Partie A — Contrôle de capacité.** Une entreprise fabrique des batteries lithium-ion dont la capacité réelle (en mAh) est modélisée par une variable aléatoire $X$ d’espérance $\\mu = 4\\,000$ et d’écart-type $\\sigma = 80$.\n" +
            "On prélève au hasard un échantillon de $n$ batteries ($n \\ge 1$) dont les capacités $X_1, X_2, \\dots, X_n$ sont des variables aléatoires **indépendantes** et de même loi que $X$. On définit la somme $S_n = \\sum_{i=1}^{n} X_i$ et la moyenne empirique $M_n = \\frac{S_n}{n}$.\n\n" +
            "**Partie B — Estimation d’une proportion inconnue.** On s’intéresse désormais à la proportion inconnue $p \\in ]0\\,;\\,1[$ de batteries répondant à un nouveau label énergétique. Sur un échantillon de $n$ batteries prélevées indépendamment, on note $Y_i$ la variable de Bernoulli égale à $1$ si la $i$-ème batterie obtient le label (de probabilité $p$) et $0$ sinon, puis $F_n = \\frac{1}{n}\\sum_{i=1}^{n} Y_i$ la fréquence empirique observée.",
          svg: "",
          questions: [
            {
              label: "1",
              points: 1,
              statement:
                "Calculer $E(S_n)$, $V(S_n)$ et $\\sigma(S_n)$ en fonction de $n$, en précisant rigoureusement les propriétés utilisées. Effectuer l’application numérique pour $n = 16$.",
              decoding:
                "Le jury teste la distinction cruciale entre la **linéarité de l’espérance** (toujours vraie, sans hypothèse d’indépendance) et l’**additivité de la variance** (qui exige l’indépendance des variables aléatoires !).",
              hint:
                "Rappelez $V(X) = \\sigma^2 = 80^2 = 6\\,400$ et prenez la racine carrée pour obtenir $\\sigma(S_n)$ (attention : $\\sigma(S_n)$ varie en $\\sqrt{n}$, pas en $n$ !).",
              solution:
                "**Espérance de $S_n$ :** par **linéarité de l’espérance** :\n" +
                "$$E(S_n) = E\\!\\left(\\sum_{i=1}^{n} X_i\\right) = \\sum_{i=1}^{n} E(X_i) = \\sum_{i=1}^{n} 4\\,000 = 4\\,000\\,n.$$\n\n" +
                "**Variance et écart-type de $S_n$ :** les variables aléatoires $X_1, \\dots, X_n$ étant **indépendantes**, la variance de leur somme est égale à la somme de leurs variances. Or $V(X_i) = \\sigma^2 = 80^2 = 6\\,400$, d’où :\n" +
                "$$V(S_n) = \\sum_{i=1}^{n} V(X_i) = 6\\,400\\,n,$$\n" +
                "et par suite :\n" +
                "$$\\sigma(S_n) = \\sqrt{V(S_n)} = \\sqrt{6\\,400\\,n} = 80\\sqrt{n}.$$\n\n" +
                "**Application numérique pour $n = 16$ :**\n" +
                "- $E(S_{16}) = 4\\,000 \\times 16 = 64\\,000\\text{ mAh}$ ;\n" +
                "- $V(S_{16}) = 6\\,400 \\times 16 = 102\\,400$ ;\n" +
                "- $\\sigma(S_{16}) = 80\\sqrt{16} = 80 \\times 4 = 320\\text{ mAh}$.",
              verification:
                "Contrôle : $320^2 = 102\\,400 = V(S_{16})$. De plus, pour $n = 1$, on retrouve bien $E(S_1) = 4\\,000$ et $\\sigma(S_1) = 80$.",
              pitfalls:
                "Écrire $\\sigma(S_n) = n\\sigma = 80n$ (confusion entre variance additive et écart-type !), ou oublier de citer l’indépendance pour $V(S_n)$."
            },
            {
              label: "2",
              points: 0.75,
              statement:
                "Exprimer $E(M_n)$, $V(M_n)$ et $\\sigma(M_n)$ en fonction de $n$. Que vaut $\\lim_{n \\to +\\infty} \\sigma(M_n)$ et quelle interprétation statistique en tire-t-on ?",
              decoding:
                "Passage de la somme $S_n$ à la moyenne empirique $M_n = \\frac{1}{n}S_n$ : le facteur $\\frac{1}{n}$ sort au carré de la variance ($V(aS) = a^2 V(S)$), ce qui explique la loi fondamentale de précision en $\\frac{1}{\\sqrt{n}}$.",
              hint:
                "Appliquez $E(aS_n) = a E(S_n)$ et $V(aS_n) = a^2 V(S_n)$ avec $a = \\frac{1}{n}$.",
              solution:
                "Par linéarité de l’espérance et propriété de la variance pour $M_n = \\frac{1}{n}S_n$ :\n" +
                "$$E(M_n) = \\frac{1}{n}E(S_n) = \\frac{4\\,000\\,n}{n} = 4\\,000,$$\n" +
                "$$V(M_n) = \\frac{1}{n^2}V(S_n) = \\frac{6\\,400\\,n}{n^2} = \\frac{6\\,400}{n},$$\n" +
                "$$\\sigma(M_n) = \\sqrt{V(M_n)} = \\frac{80}{\\sqrt{n}}.$$\n\n" +
                "**Limite et interprétation :** $\\lim_{n \\to +\\infty} \\sigma(M_n) = \\lim_{n \\to +\\infty} \\frac{80}{\\sqrt{n}} = 0$.\n" +
                "Plus la taille $n$ de l’échantillon augmente, plus la dispersion de la moyenne empirique $M_n$ autour de l’espérance théorique $\\mu = 4\\,000\\text{ mAh}$ se réduit : $M_n$ se concentre de plus en plus finement autour de $\\mu$ (c’est la manifestation de la loi faible des grands nombres).",
              verification:
                "Pour $n = 16$, $\\sigma(M_{16}) = \\frac{80}{4} = 20\\text{ mAh}$, soit $4$ fois moins que l’écart-type individuel.",
              pitfalls:
                "Oublier le carré dans $V\\left(\\frac{1}{n}S_n\\right) = \\frac{1}{n^2}V(S_n)$."
            },
            {
              label: "3",
              points: 1,
              statement:
                "En appliquant l’inégalité de Bienaymé-Tchebychev à $M_n$, démontrer que pour tout $n \\ge 1$ :\n" +
                "$$P\\big(|M_n - 4\\,000| \\ge 20\\big) \\le \\frac{16}{n}.$$\n" +
                "En déduire la taille minimale $n$ de l’échantillon garantissant que $P\\big(|M_n - 4\\,000| < 20\\big) \\ge 0{,}95$.",
              decoding:
                "Application directe de Bienaymé-Tchebychev avec $\\delta = 20$ et calcul exact sans arrondi superflu.",
              hint:
                "Écrivez $P(|M_n - E(M_n)| \\ge \\delta) \\le \\frac{V(M_n)}{\\delta^2}$, simplifiez $\\frac{6\\,400}{400}$, puis passez à l’événement contraire.",
              solution:
                "D’après l’inégalité de Bienaymé-Tchebychev appliquée à la variable aléatoire $M_n$ (d’espérance $E(M_n) = 4\\,000$ et de variance $V(M_n) = \\frac{6\\,400}{n}$) pour $\\delta = 20 > 0$ :\n" +
                "$$P\\big(|M_n - 4\\,000| \\ge 20\\big) \\le \\frac{V(M_n)}{20^2} = \\frac{6\\,400 / n}{400} = \\frac{16}{n}.$$\n\n" +
                "Par passage à l’événement contraire :\n" +
                "$$P\\big(|M_n - 4\\,000| < 20\\big) = 1 - P\\big(|M_n - 4\\,000| \\ge 20\\big) \\ge 1 - \\frac{16}{n}.$$\n\n" +
                "Pour garantir $P\\big(|M_n - 4\\,000| < 20\\big) \\ge 0{,}95$, il suffit donc que :\n" +
                "$$1 - \\frac{16}{n} \\ge 0{,}95 \\iff \\frac{16}{n} \\le 0{,}05 \\iff n \\ge \\frac{16}{0{,}05} = 320.$$\n" +
                "La taille minimale d’échantillon garantie par cette majoration est donc **$n = 320$ batteries**.",
              verification:
                "Contrôle : $0{,}05 \\times 320 = 16$, donc pour $n = 320$, $1 - \\frac{16}{320} = 1 - 0{,}05 = 0{,}95$ exactement.",
              pitfalls:
                "Diviser par $\\delta = 20$ au lieu de $\\delta^2 = 400$ dans la formule de Bienaymé-Tchebychev !"
            },
            {
              label: "4",
              points: 1,
              statement:
                "Dans la partie B, montrer que pour tout réel $p \\in [0\\,;\\,1]$, $p(1 - p) \\le \\frac{1}{4}$. En déduire que pour tout $\\delta > 0$ et tout $n \\ge 1$ :\n" +
                "$$P\\big(|F_n - p| \\ge \\delta\\big) \\le \\frac{1}{4n\\delta^2}.$$",
              decoding:
                "En échantillonnage d’une proportion **inconnue** $p$, la variance $\\frac{p(1-p)}{n}$ dépend de $p$ ! L’astuce universelle consiste à majorer $p(1-p)$ par son maximum $\\frac{1}{4}$ afin d’obtenir une borne valable pour *tout* $p$.",
              hint:
                "Étudiez la différence $\\frac{1}{4} - p(1 - p)$ en reconnaissant une identité remarquable, puis combinez avec $V(F_n) = \\frac{p(1-p)}{n}$.",
              solution:
                "**Majoration de $p(1 - p)$ :** pour tout $p \\in [0\\,;\\,1]$ :\n" +
                "$$\\frac{1}{4} - p(1 - p) = p^2 - p + \\frac{1}{4} = \\left(p - \\frac{1}{2}\\right)^2 \\ge 0.$$\n" +
                "On en déduit que pour tout $p \\in [0\\,;\\,1]$, $p(1 - p) \\le \\frac{1}{4}$ (avec égalité si et seulement si $p = \\frac{1}{2}$).\n\n" +
                "**Majoration universelle de concentration :** les variables $Y_1, \\dots, Y_n$ suivent indépendamment la loi de Bernoulli de paramètre $p$ (d’espérance $p$ et de variance $p(1 - p)$). Comme précédemment :\n" +
                "$$E(F_n) = p \\qquad \\text{et} \\qquad V(F_n) = \\frac{p(1 - p)}{n} \\le \\frac{1}{4n}.$$\n\n" +
                "D’après l’inégalité de Bienaymé-Tchebychev appliquée à $F_n$, pour tout $\\delta > 0$ :\n" +
                "$$P\\big(|F_n - p| \\ge \\delta\\big) \\le \\frac{V(F_n)}{\\delta^2} = \\frac{p(1 - p)}{n\\delta^2} \\le \\frac{1}{4n\\delta^2}.$$",
              verification:
                "On vérifie par dérivation de $\\varphi(p) = p - p^2$ : $\\varphi'(p) = 1 - 2p$ s’annule en $p = \\frac{1}{2}$ où $\\varphi(1/2) = \\frac{1}{4}$.",
              pitfalls:
                "Oublier de justifier l’expression $V(F_n) = \\frac{p(1-p)}{n}$ par l’indépendance des variables $Y_i$."
            },
            {
              label: "5",
              points: 1.25,
              statement:
                "À l’aide de la question précédente, déterminer une taille minimale $n$ d’échantillon garantissant une marge d’erreur $\\delta = 0{,}02$ (soit $2\\,\\%$) au seuil de confiance de $95\\,\\%$ (c’est-à-dire $P(|F_n - p| < 0{,}02) \\ge 0{,}95$), indépendamment de $p$. Expliquer enfin comment évolue cette taille minimale $n$ si l’on souhaite diviser la marge d’erreur $\\delta$ par $2$.",
              decoding:
                "Double enjeu : application numérique exacte, puis **sens critique statistique** sur la loi d’échelle en $\\frac{1}{\\delta^2}$ (doubler la précision coûte $4$ fois plus d’observations !).",
              hint:
                "Résolvez $\\frac{1}{4n(0{,}02)^2} \\le 0{,}05$, puis examinez la dépendance de $n_{\\min} = \\frac{1}{4\\alpha\\delta^2}$ vis-à-vis de $\\delta$.",
              solution:
                "**1. Calcul de la taille minimale $n$ pour $\\delta = 0{,}02$ :**\n" +
                "On a $P(|F_n - p| < 0{,}02) = 1 - P(|F_n - p| \\ge 0{,}02) \\ge 1 - \\frac{1}{4n(0{,}02)^2}$.\n" +
                "Pour garantir ce minorant supérieur ou égal à $0{,}95$, il suffit que :\n" +
                "$$\\frac{1}{4n(0{,}02)^2} \\le 0{,}05 \\iff n \\ge \\frac{1}{4 \\times 0{,}0004 \\times 0{,}05} = \\frac{1}{0{,}00008} = 12\\,500.$$\n" +
                "Il suffit donc d’interroger ou de tester **$n = 12\\,500$ batteries**.\n\n" +
                "**2. Effet d’une division par $2$ de la marge d’erreur $\\delta$ :**\n" +
                "À seuil de risque fixé ($\\alpha = 0{,}05$), le seuil minimal $n$ s’écrit $n = \\frac{1}{4\\alpha\\delta^2}$ : il est **inversement proportionnel au carré de $\\delta$**.\n" +
                "Si l’on remplace $\\delta$ par $\\delta' = \\frac{\\delta}{2}$, alors :\n" +
                "$$n' = \\frac{1}{4\\alpha(\\delta / 2)^2} = \\frac{4}{4\\alpha\\delta^2} = 4n.$$\n" +
                "Diviser la marge d’erreur par $2$ (passer de $2\\,\\%$ à $1\\,\\%$) impose donc de **quadrupler** la taille de l’échantillon (qui passe ici de $12\\,500$ à $50\\,000$ batteries).",
              verification:
                "Calcul exact par fractions : $\\delta = \\frac{1}{50} \\implies \\delta^2 = \\frac{1}{2\\,500}$, $4\\alpha = 4 \\times \\frac{1}{20} = \\frac{1}{5}$, d’où $\\frac{1}{4\\alpha\\delta^2} = 5 \\times 2\\,500 = 12\\,500$. Zéro erreur de zéro !",
              pitfalls:
                "Faire une erreur de puissance de $10$ sur $(0{,}02)^2 = 4 \\times 10^{-4}$ (privilégier les fractions exactes $\\frac{1}{50}$ pour éliminer tout risque !) ou répondre que $n$ est seulement multiplié par $2$."
            }
          ]
        },

        /* ---------------------------------------------------------------------
           SUJET 3 — EXERCICE 2 (5 pts)
           --------------------------------------------------------------------- */
        {
          number: 2,
          title: "Équation différentielle et modèle logistique de Verhulst",
          points: 5,
          recommendedTime: "55 min",
          themes: ["Équations différentielles", "Changement de variable", "Convexité", "Modélisation"],
          context:
            "On modélise l’évolution de la concentration $y(t)$ (en $\\text{g}\\cdot\\text{L}^{-1}$) d’une culture de micro-algues dans un bioréacteur en fonction du temps $t \\ge 0$ (en heures) par l’**équation différentielle logistique de Verhulst** :\n" +
            "$$(E) : y' = 0{,}2\\,y\\left(1 - \\frac{y}{100}\\right),$$\n" +
            "avec la condition initiale $y(0) = 10$. On recherche une fonction $y$ dérivable et **strictement positive** sur $[0\\,;\\,+\\infty[$ vérifiant $(E)$.",
          svg:
            '<svg viewBox="0 0 540 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Courbe logistique sigmoïde de Verhulst avec point d inflexion à y = 50 et asymptote y = 100">' +
            '<rect width="540" height="250" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>' +
            '<text x="20" y="24" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#1e3a8a">Courbe logistique de Verhulst : f(t) = 100 / (1 + 9 e⁻⁰·²ᵗ)</text>' +
            '<line x1="55" y1="210" x2="500" y2="210" stroke="#334155" stroke-width="1.5"/>' +
            '<line x1="55" y1="215" x2="55" y2="40" stroke="#334155" stroke-width="1.5"/>' +
            '<polygon points="500,210 492,206 492,214" fill="#334155"/>' +
            '<polygon points="55,40 51,48 59,48" fill="#334155"/>' +
            '<line x1="55" y1="60" x2="490" y2="60" stroke="#047857" stroke-width="1.4" stroke-dasharray="6,4"/>' +
            '<text x="410" y="53" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#047857">Asymptote y = 100</text>' +
            '<line x1="55" y1="135" x2="202.6" y2="135" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,3"/>' +
            '<line x1="202.6" y1="135" x2="202.6" y2="210" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,3"/>' +
            '<line x1="55" y1="75" x2="350.3" y2="75" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4,3"/>' +
            '<line x1="350.3" y1="75" x2="350.3" y2="210" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="4,3"/>' +
            '<line x1="145" y1="167" x2="260" y2="103" stroke="#b45309" stroke-width="1.5" stroke-dasharray="4,2"/>' +
            '<polyline fill="none" stroke="#1d4ed8" stroke-width="2.5" points="55.0,195.0 68.4,192.1 81.9,188.7 95.3,184.7 108.8,180.3 122.2,175.2 135.6,169.6 149.1,163.4 162.5,156.8 175.9,149.7 189.4,142.4 202.8,134.9 216.3,127.4 229.7,120.1 243.1,113.1 256.6,106.4 270.0,100.3 283.4,94.6 296.9,89.6 310.3,85.1 323.8,81.2 337.2,77.8 350.6,74.9 364.1,72.4 377.5,70.3 390.9,68.6 404.4,67.1 417.8,65.9 431.3,64.8 444.7,64.0 458.1,63.3 471.6,62.7 485.0,62.2"/>' +
            '<circle cx="55" cy="195" r="3.8" fill="#1d4ed8"/>' +
            '<circle cx="202.6" cy="135" r="4.5" fill="#b45309"/>' +
            '<circle cx="350.3" cy="75" r="3.8" fill="#0369a1"/>' +
            '<text x="48" y="64" text-anchor="end" font-family="Inter, sans-serif" font-size="11" fill="#047857">100</text>' +
            '<text x="48" y="79" text-anchor="end" font-family="Inter, sans-serif" font-size="11" fill="#64748b">90</text>' +
            '<text x="48" y="139" text-anchor="end" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#b45309">50</text>' +
            '<text x="48" y="198" text-anchor="end" font-family="Inter, sans-serif" font-size="11" fill="#334155">10</text>' +
            '<text x="202.6" y="226" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#b45309">t_I = 10 ln 3</text>' +
            '<text x="350.3" y="226" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#0369a1">t₁ = 20 ln 3</text>' +
            '<text x="505" y="214" font-family="Georgia, serif" font-size="12" font-style="italic" fill="#334155">t</text>' +
            '<text x="64" y="47" font-family="Georgia, serif" font-size="12" font-style="italic" fill="#334155">y</text>' +
            '<text x="215" y="143" font-family="Georgia, serif" font-size="12" font-weight="bold" fill="#b45309">I (inflexion, pente max = 5)</text>' +
            '</svg>',
          questions: [
            {
              label: "1",
              points: 1,
              statement:
                "Soit $y$ une fonction dérivable et strictement positive sur $[0\\,;\\,+\\infty[$, et soit $z = \\frac{1}{y}$. Démontrer que $y$ est solution de $(E)$ sur $[0\\,;\\,+\\infty[$ si et seulement si $z$ est solution sur $[0\\,;\\,+\\infty[$ de l’équation différentielle linéaire :\n" +
                "$$(E') : z' = -0{,}2\\,z + 0{,}002.$$",
              decoding:
                "Changement de variable classique de Bernoulli : puisque $y(t) > 0$, diviser $(E)$ par $y^2$ est parfaitement licite et fait apparaître la dérivée $\\left(\\frac{1}{y}\\right)' = -\\frac{y'}{y^2}$.",
              hint:
                "Raisonnez par équivalences successives en divisant $(E)$ par $y^2 > 0$ et en remplaçant $\\frac{y'}{y^2}$ par $-z'$.",
              solution:
                "Comme $y$ est dérivable et ne s’annule pas sur $[0\\,;\\,+\\infty[$ (car $y > 0$), la fonction $z = \\frac{1}{y}$ est dérivable sur $[0\\,;\\,+\\infty[$ et vérifie $z' = -\\frac{y'}{y^2}$, soit $\\frac{y'}{y^2} = -z'$.\n\n" +
                "Puisque $y^2 > 0$ sur $[0\\,;\\,+\\infty[$, on peut procéder par équivalences :\n" +
                "$$\\begin{aligned}\n" +
                "y \\text{ est solution de } (E) &\\iff y' = 0{,}2\\,y - 0{,}002\\,y^2 \\\\\n" +
                "&\\iff \\frac{y'}{y^2} = \\frac{0{,}2}{y} - 0{,}002 \\\\\n" +
                "&\\iff -z' = 0{,}2\\,z - 0{,}002 \\\\\n" +
                "&\\iff z' = -0{,}2\\,z + 0{,}002 \\\\\n" +
                "&\\iff z \\text{ est solution de } (E').\n" +
                "\\end{aligned}$$\n" +
                "L’équivalence est intégralement démontrée.",
              verification:
                "Vérifier le coefficient constant : $\\frac{0{,}2}{100} = 0{,}002 = \\frac{1}{500}$. Exact !",
              pitfalls:
                "Oublier de justifier que $y$ ne s’annule pas avant de diviser par $y^2$, ou ne prouver qu’une seule implication au lieu de l’équivalence (« si et seulement si »)."
            },
            {
              label: "2",
              points: 1,
              statement:
                "Résoudre l’équation différentielle $(E')$ sur $[0\\,;\\,+\\infty[$, puis en déduire l’unique solution $f$ de $(E)$ vérifiant $f(0) = 10$ : montrer que pour tout $t \\ge 0$,\n" +
                "$$f(t) = \\frac{100}{1 + 9e^{-0{,}2t}}.$$",
              decoding:
                "$(E')$ est de la forme $z' = az + b$ ($a = -0{,}2$, $b = 0{,}002$), dont les solutions générales sont $z(t) = C e^{at} - \\frac{b}{a}$. Ne pas oublier de convertir la condition initiale $f(0) = 10$ en $z(0) = \\frac{1}{10}$ !",
              hint:
                "Calculez la solution constante $-\\frac{b}{a} = 0{,}01$, déterminez $C$ grâce à $z(0) = 0{,}1$, puis prenez l’inverse $f = \\frac{1}{z}$ en vérifiant que $z(t) > 0$.",
              solution:
                "**1. Résolution de $(E')$ :** $(E') : z' = -0{,}2\\,z + 0{,}002$ est de la forme $z' = az + b$ avec $a = -0{,}2 \\neq 0$ et $b = 0{,}002$.\n" +
                "La solution constante particulière est $-\\frac{b}{a} = -\\frac{0{,}002}{-0{,}2} = 0{,}01 = \\frac{1}{100}$.\n" +
                "Les solutions de $(E')$ sur $[0\\,;\\,+\\infty[$ sont donc les fonctions :\n" +
                "$$z(t) = C e^{-0{,}2t} + 0{,}01, \\quad C \\in \\mathbb{R}.$$\n\n" +
                "**2. Condition initiale :** $f(0) = 10 \\iff z(0) = \\frac{1}{10} = 0{,}1$, soit :\n" +
                "$$C e^0 + 0{,}01 = 0{,}1 \\iff C = 0{,}09 = \\frac{9}{100}.$$\n" +
                "Ainsi, pour tout $t \\ge 0$ :\n" +
                "$$z(t) = 0{,}09\\,e^{-0{,}2t} + 0{,}01 = \\frac{1 + 9e^{-0{,}2t}}{100}.$$\n\n" +
                "**3. Retour à $f$ :** pour tout $t \\ge 0$, $1 + 9e^{-0{,}2t} > 1 > 0$, donc $z(t) > 0$ et l’unique solution strictement positive de $(E)$ telle que $f(0) = 10$ est :\n" +
                "$$f(t) = \\frac{1}{z(t)} = \\frac{100}{1 + 9e^{-0{,}2t}}.$$",
              verification:
                "Contrôle : $f(0) = \\frac{100}{1 + 9} = 10$, et $f'(t) = \\frac{180e^{-0{,}2t}}{(1+9e^{-0{,}2t})^2} = 0{,}2\\cdot\\frac{100}{1+9e^{-0{,}2t}}\\cdot\\frac{9e^{-0{,}2t}}{1+9e^{-0{,}2t}} = 0{,}2f(t)\\left(1 - \\frac{f(t)}{100}\\right)$.",
              pitfalls:
                "Oublier de vérifier que $z(t) > 0$ sur $[0\\,;\\,+\\infty[$ avant d’inverser (pour s’assurer que $f$ est bien définie et strictement positive partout)."
            },
            {
              label: "3",
              points: 0.75,
              statement:
                "Étudier le sens de variation de $f$ sur $[0\\,;\\,+\\infty[$ ainsi que $\\lim_{t \\to +\\infty} f(t)$, et interpréter ces résultats dans le contexte biologique.",
              decoding:
                "On peut soit dériver $f$, soit composer les monotonies, soit utiliser directement $(E)$ après avoir remarqué $0 < f(t) < 100$ ! La dérivation directe reste rapide et utile pour la suite.",
              hint:
                "Dérivez $f(t) = 100\\,(1 + 9e^{-0{,}2t})^{-1}$ ou observez que $t \\mapsto 1 + 9e^{-0{,}2t}$ est strictement décroissante et positive.",
              solution:
                "**Variations de $f$ :** $f$ est dérivable sur $[0\\,;\\,+\\infty[$ et, pour tout $t \\ge 0$ :\n" +
                "$$f'(t) = 100 \\times \\frac{-9 \\times (-0{,}2)e^{-0{,}2t}}{\\left(1 + 9e^{-0{,}2t}\\right)^2} = \\frac{180\\,e^{-0{,}2t}}{\\left(1 + 9e^{-0{,}2t}\\right)^2} > 0.$$\n" +
                "La fonction $f$ est donc **strictement croissante** sur $[0\\,;\\,+\\infty[$.\n\n" +
                "**Limite en $+\\infty$ :** comme $-0{,}2 < 0$, $\\lim_{t \\to +\\infty} (-0{,}2t) = -\\infty$, d’où $\\lim_{t \\to +\\infty} e^{-0{,}2t} = 0$. Par somme et quotient :\n" +
                "$$\\lim_{t \\to +\\infty} f(t) = \\frac{100}{1 + 0} = 100.$$\n\n" +
                "**Interprétation biologique :** la concentration en micro-algues croît continûment à partir de $10\\text{ g}\\cdot\\text{L}^{-1}$, mais les ressources limitées du bioréacteur freinent son essor : la population tend asymptotiquement vers une **capacité d’accueil maximale** (seuil de saturation) de $100\\text{ g}\\cdot\\text{L}^{-1}$ sans jamais la dépasser.",
              verification:
                "Puisque $0 < f(t) < 100$, l’équation $(E)$ confirme directement $f'(t) = 0{,}2 f(t)(1 - f(t)/100) > 0$.",
              pitfalls:
                "Confondre la dérivée de $\\frac{1}{u}$ (qui vaut $-\\frac{u'}{u^2}$) et oublier le signe moins devant $u'(t) = -1{,}8e^{-0{,}2t}$."
            },
            {
              label: "4",
              points: 0.75,
              statement:
                "Déterminer la valeur exacte, puis la valeur arrondie à $0{,}1$ heure près, de l’instant $t_1$ où la concentration atteint $90\\text{ g}\\cdot\\text{L}^{-1}$.",
              decoding:
                "Résolution exacte d’une équation exponentielle conduisant à une expression très propre grâce à $81 = 3^4$.",
              hint:
                "Isolez $e^{-0{,}2t}$, puis appliquez $\\ln$ et simplifiez $\\ln(81) = 4\\ln(3)$.",
              solution:
                "Résolvons $f(t) = 90$ pour $t \\ge 0$ :\n" +
                "$$\\begin{aligned}\n" +
                "\\frac{100}{1 + 9e^{-0{,}2t}} = 90 &\\iff 1 + 9e^{-0{,}2t} = \\frac{100}{90} = \\frac{10}{9} \\\\\n" +
                "&\\iff 9e^{-0{,}2t} = \\frac{10}{9} - 1 = \\frac{1}{9} \\\\\n" +
                "&\\iff e^{-0{,}2t} = \\frac{1}{81} \\\\\n" +
                "&\\iff -0{,}2t = \\ln\\!\\left(\\frac{1}{81}\\right) = -\\ln(81) = -4\\ln(3) \\\\\n" +
                "&\\iff t = \\frac{4\\ln(3)}{0{,}2} = 20\\ln(3).\n" +
                "\\end{aligned}$$\n\n" +
                "La valeur exacte est **$t_1 = 20\\ln(3)$ heures**, soit environ **$22{,}0$ heures** à $0{,}1$ heure près (car $20\\ln(3) \\approx 21{,}972$).",
              verification:
                "Vérification : $e^{-0{,}2 \\times 20\\ln 3} = e^{-4\\ln 3} = 3^{-4} = \\frac{1}{81}$, donc $f(t_1) = \\frac{100}{1 + 9/81} = \\frac{100}{10/9} = 90$.",
              pitfalls:
                "Arrondir $21{,}972$ à $21{,}9$ au lieu de $22{,}0$ (attention à la retenue lors de l’arrondi au dixième !)."
            },
            {
              label: "5",
              points: 1,
              statement:
                "Étudier la convexité de $f$ sur $[0\\,;\\,+\\infty[$ et déterminer les coordonnées exactes du point d’inflexion $I$ de la courbe représentative de $f$.",
              decoding:
                "Astuce royale d’Agrégé : plutôt que de dériver péniblement le quotient $f'(t)$ (ce qui marche aussi !), dérivez directement l’équation différentielle $(E) : f'(t) = 0{,}2f(t) - 0{,}002\\big(f(t)\\big)^2$ ! En une seule ligne, $f''(t)$ est déjà factorisée !",
              hint:
                "Dérivez $(E)$ pour obtenir $f''(t) = 0{,}2 f'(t)\\left(1 - \\frac{f(t)}{50}\\right)$, puis utilisez le fait que $f'(t) > 0$.",
              solution:
                "Comme $f$ est dérivable sur $[0\\,;\\,+\\infty[$ et vérifie $f'(t) = 0{,}2\\,f(t) - 0{,}002\\big(f(t)\\big)^2$, la fonction $f'$ est dérivable sur $[0\\,;\\,+\\infty[$ et, pour tout $t \\ge 0$ :\n" +
                "$$\\begin{aligned}\n" +
                "f''(t) &= 0{,}2\\,f'(t) - 0{,}002 \\times 2\\,f'(t)f(t) \\\\\n" +
                "&= 0{,}2\\,f'(t)\\left(1 - \\frac{f(t)}{50}\\right).\n" +
                "\\end{aligned}$$\n\n" +
                "*(Par calcul direct sur $f'(t)$, on trouve de façon équivalente $f''(t) = \\frac{36\\,e^{-0{,}2t}(9e^{-0{,}2t} - 1)}{(1 + 9e^{-0{,}2t})^3}$.)*\n\n" +
                "Or, pour tout $t \\ge 0$, $0{,}2\\,f'(t) > 0$, donc $f''(t)$ a le même signe que $50 - f(t)$. Résolvons $f(t) = 50$ :\n" +
                "$$\\frac{100}{1 + 9e^{-0{,}2t}} = 50 \\iff 1 + 9e^{-0{,}2t} = 2 \\iff e^{-0{,}2t} = \\frac{1}{9} \\iff -0{,}2t = -2\\ln(3) \\iff t = 10\\ln(3).$$\n\n" +
                "Comme $f$ est strictement croissante :\n" +
                "- sur $[0\\,;\\,10\\ln(3)]$, $f(t) \\le 50$, donc $f''(t) \\ge 0$ : **$f$ est convexe** (phase de croissance accélérée) ;\n" +
                "- sur $[10\\ln(3)\\,;\\,+\\infty[$, $f(t) \\ge 50$, donc $f''(t) \\le 0$ : **$f$ est concave** (phase de freinage).\n\n" +
                "$f''$ s’annule en changeant de signe en $t_I = 10\\ln(3)$ : la courbe admet un unique **point d’inflexion** de coordonnées exactes :\n" +
                "$$I\\big(10\\ln(3)\\,;\\,50\\big) \\approx (11{,}0\\,;\\,50).$$",
              verification:
                "Remarquons la symétrie remarquable de la sigmoïde : $t_1 = 20\\ln 3 = 2 t_I$, car $f(0) = 10$ et $f(t_1) = 90$ sont symétriques par rapport à $f(t_I) = 50$ !",
              pitfalls:
                "Dans la dérivation de $(f(t))^2$, oublier le facteur $f'(t)$ (règle de dérivation de $u^2$, qui donne $2u'u$ et non $2u$)."
            },
            {
              label: "6",
              points: 0.5,
              statement:
                "En déduire l’instant où la vitesse de croissance $f'(t)$ de la culture est maximale, ainsi que la valeur exacte de cette vitesse maximale.",
              decoding:
                "Lien essentiel entre convexité et optimisation de la dérivée : la vitesse $f'$ croît quand $f'' \\ge 0$ et décroît quand $f'' \\le 0$, elle atteint donc son maximum global exactement au point d’inflexion !",
              hint:
                "Utilisez le tableau de signe de $f''$ établi en question 5, puis calculez $f'(t_I)$ à l’aide de $(E)$ et de $f(t_I) = 50$.",
              solution:
                "D’après la question 5, la dérivée $f''$ de la vitesse $f'$ est positive sur $[0\\,;\\,10\\ln(3)]$ puis négative sur $[10\\ln(3)\\,;\\,+\\infty[$.\n" +
                "La vitesse de croissance $f'$ est donc croissante jusqu’à $t_I = 10\\ln(3)$ puis décroissante : elle atteint son **maximum global** à l’instant **$t_I = 10\\ln(3) \\approx 11{,}0$ heures**, lorsque la concentration atteint exactement la moitié de la capacité d’accueil ($f(t_I) = 50 = \\frac{K}{2}$).\n\n" +
                "D’après l’équation différentielle $(E)$, cette vitesse maximale vaut exactement :\n" +
                "$$f'(t_I) = 0{,}2 \\times f(t_I)\\left(1 - \\frac{f(t_I)}{100}\\right) = 0{,}2 \\times 50 \\times (1 - 0{,}5) = 5\\text{ g}\\cdot\\text{L}^{-1}\\cdot\\text{h}^{-1}.$$",
              verification:
                "Par la formule explicite de $f'(t_I)$ avec $e^{-0{,}2t_I} = \\frac{1}{9}$ : $f'(t_I) = \\frac{180 \\times (1/9)}{(1 + 1)^2} = \\frac{20}{4} = 5$. Identique !",
              pitfalls:
                "Confondre la concentration au point d’inflexion ($50\\text{ g}\\cdot\\text{L}^{-1}$) avec la vitesse maximale ($5\\text{ g}\\cdot\\text{L}^{-1}\\cdot\\text{h}^{-1}$)."
            }
          ]
        },

        /* ---------------------------------------------------------------------
           SUJET 3 — EXERCICE 3 (5 pts)
           --------------------------------------------------------------------- */
        {
          number: 3,
          title: "Suite de Héron (méthode de Newton) vers √2 : convergence quadratique et Python",
          points: 5,
          recommendedTime: "55 min",
          themes: ["Suites numériques", "Récurrence", "Convergence quadratique", "Python"],
          context:
            "Pour approcher le nombre irrationnel $\\sqrt{2}$ avec une rapidité spectaculaire, on considère la **suite de Héron** $(u_n)$ définie par $u_0 = 2$ et, pour tout entier naturel $n$ :\n" +
            "$$u_{n+1} = \\frac{1}{2}\\left(u_n + \\frac{2}{u_n}\\right).$$\n\n" +
            "Dans la question 6, on souhaite compléter la fonction Python suivante qui renvoie une valeur approchée de $\\sqrt{2}$ à $\\varepsilon$ près ($\\varepsilon > 0$) **sans jamais utiliser `math.sqrt(2)`** :\n" +
            "```python\n" +
            "def approx_sqrt2(eps):\n" +
            "    u = 2.0\n" +
            "    while ................. :\n" +
            "        u = 0.5 * (u + 2 / u)\n" +
            "    return u\n" +
            "```",
          svg: "",
          questions: [
            {
              label: "1",
              points: 0.75,
              statement:
                "Calculer les valeurs exactes de $u_1$, $u_2$ et $u_3$ sous forme de fractions irréductibles, puis comparer $u_3$ à $\\sqrt{2} \\approx 1{,}41421356$.",
              decoding:
                "Calcul exact illustrant d’emblée la vitesse vertigineuse de la méthode de Héron : dès le $3^\\text{e}$ terme, $5$ décimales de $\\sqrt{2}$ sont déjà exactes !",
              hint:
                "Effectuez les réductions au même dénominateur soigneusement et vérifiez l’irréductibilité ($17$ est premier, et $577$ et $408$ sont premiers entre eux).",
              solution:
                "- Pour $n = 0$ :\n" +
                "$$u_1 = \\frac{1}{2}\\left(2 + \\frac{2}{2}\\right) = \\frac{3}{2} = 1{,}5.$$\n" +
                "- Pour $n = 1$ :\n" +
                "$$u_2 = \\frac{1}{2}\\left(\\frac{3}{2} + \\frac{4}{3}\\right) = \\frac{1}{2} \\times \\frac{9 + 8}{6} = \\frac{17}{12} \\approx 1{,}41667.$$\n" +
                "- Pour $n = 2$ :\n" +
                "$$u_3 = \\frac{1}{2}\\left(\\frac{17}{12} + \\frac{24}{17}\\right) = \\frac{1}{2} \\times \\frac{17^2 + 12 \\times 24}{12 \\times 17} = \\frac{289 + 288}{408} = \\frac{577}{408} \\approx 1{,}41421569.$$\n\n" +
                "Comme $577$ n’est divisible ni par $2$, ni par $3$, ni par $17$ (qui sont les seuls facteurs premiers de $408 = 2^3 \\times 3 \\times 17$), la fraction $\\frac{577}{408}$ est irréductible.\n" +
                "**Comparaison :** $|u_3 - \\sqrt{2}| \\approx 2{,}1 \\times 10^{-6}$, soit déjà **cinq décimales exactes** dès le rang $3$ !",
              verification:
                "Identité de Pell-Fermat cachée : $3^2 - 2\\cdot 2^2 = 1$, $17^2 - 2\\cdot 12^2 = 289 - 288 = 1$, $577^2 - 2\\cdot 408^2 = 332\\,929 - 332\\,928 = 1$ !",
              pitfalls:
                "Inverser $\\frac{2}{u_n}$ en $\\frac{u_n}{2}$ lors du calcul de $u_2$ et $u_3$."
            },
            {
              label: "2",
              points: 0.75,
              statement:
                "Démontrer que pour tout réel $x > 0$, $\\frac{1}{2}\\left(x + \\frac{2}{x}\\right) - \\sqrt{2} = \\frac{(x - \\sqrt{2})^2}{2x}$, puis en déduire par récurrence que pour tout entier naturel $n$, $u_n \\ge \\sqrt{2}$ (et que la suite est bien définie).",
              decoding:
                "Une seule identité algébrique — remarquablement élégante — assure à la fois la minoration par $\\sqrt{2}$ (récurrence) et la relation de convergence quadratique de la question 5 !",
              hint:
                "Réduisez $\\frac{1}{2}\\left(x + \\frac{2}{x}\\right) - \\sqrt{2}$ au même dénominateur $2x$ et reconnaissez $(x - \\sqrt{2})^2$.",
              solution:
                "**1. Identité algébrique :** pour tout réel $x > 0$ :\n" +
                "$$\\frac{1}{2}\\left(x + \\frac{2}{x}\\right) - \\sqrt{2} = \\frac{x^2 + 2 - 2\\sqrt{2}\\,x}{2x} = \\frac{(x - \\sqrt{2})^2}{2x}.$$\n\n" +
                "**2. Récurrence :** pour tout $n \\in \\mathbb{N}$, notons $\\mathcal{P}(n)$ : « $u_n$ est défini et $u_n \\ge \\sqrt{2}$ ».\n" +
                "- **Initialisation ($n = 0$) :** $u_0 = 2$ et $2^2 = 4 \\ge 2$, donc $u_0 \\ge \\sqrt{2}$. $\\mathcal{P}(0)$ est vraie.\n" +
                "- **Hérédité :** soit $k \\in \\mathbb{N}$ tel que $u_k \\ge \\sqrt{2}$. Alors $u_k > 0$, donc $u_{k+1} = \\frac{1}{2}\\left(u_k + \\frac{2}{u_k}\\right)$ est bien défini, et d’après l’identité précédente :\n" +
                "$$u_{k+1} - \\sqrt{2} = \\frac{(u_k - \\sqrt{2})^2}{2u_k} \\ge 0,$$\n" +
                "car $(u_k - \\sqrt{2})^2 \\ge 0$ et $2u_k > 0$. Ainsi $u_{k+1} \\ge \\sqrt{2}$, ce qui prouve $\\mathcal{P}(k + 1)$.\n" +
                "- **Conclusion :** par récurrence, la suite $(u_n)$ est bien définie et vérifie $u_n \\ge \\sqrt{2}$ pour tout $n \\in \\mathbb{N}$.",
              verification:
                "On a bien $u_0 = 2 \\ge u_1 = 1{,}5 \\ge u_2 \\approx 1{,}4167 \\ge u_3 \\approx 1{,}414216 \\ge \\sqrt{2}$.",
              pitfalls:
                "Oublier de justifier que $u_k > 0$ avant d’appliquer l’identité ou d’affirmer que $u_{k+1}$ est bien défini."
            },
            {
              label: "3",
              points: 0.75,
              statement:
                "Démontrer que la suite $(u_n)$ est décroissante, puis en déduire qu’elle converge vers une limite $\\ell \\ge \\sqrt{2}$.",
              decoding:
                "Étude directe du signe de $u_{n+1} - u_n$ exploitant immédiatement la minoration $u_n \\ge \\sqrt{2}$ de la question 2.",
              hint:
                "Mettez $u_{n+1} - u_n$ au même dénominateur $2u_n$ et utilisez $u_n^2 \\ge 2$.",
              solution:
                "Pour tout entier naturel $n$ :\n" +
                "$$u_{n+1} - u_n = \\frac{1}{2}\\left(u_n + \\frac{2}{u_n}\\right) - u_n = \\frac{1}{2}\\left(\\frac{2}{u_n} - u_n\\right) = \\frac{2 - u_n^2}{2u_n}.$$\n\n" +
                "Or, d’après la question 2, pour tout $n \\in \\mathbb{N}$, $u_n \\ge \\sqrt{2} > 0$, donc par croissance de la fonction carré sur $[0\\,;\\,+\\infty[$ :\n" +
                "$$u_n^2 \\ge 2 \\implies 2 - u_n^2 \\le 0.$$\n" +
                "Comme $2u_n > 0$, on en déduit que $u_{n+1} - u_n \\le 0$ pour tout $n \\in \\mathbb{N}$ : la suite $(u_n)$ est **décroissante**.\n\n" +
                "Étant décroissante et minorée par $\\sqrt{2}$, la suite $(u_n)$ **converge** d’après le théorème de convergence monotone vers un réel $\\ell$, et par passage à la limite dans $u_n \\ge \\sqrt{2}$, on a $\\ell \\ge \\sqrt{2}$.",
              verification:
                "Notons qu’en réalité $u_n > \\sqrt{2}$ strictement (car $u_n$ est rationnel tandis que $\\sqrt{2}$ est irrationnel), donc la suite est même strictement décroissante.",
              pitfalls:
                "Conclure $\\ell = \\sqrt{2}$ dès cette question sans passer à la limite dans la relation de récurrence !"
            },
            {
              label: "4",
              points: 0.75,
              statement:
                "Déterminer la valeur exacte de la limite $\\ell$ de la suite $(u_n)$ en justifiant rigoureusement le passage à la limite.",
              decoding:
                "Théorème du point fixe : le jury exige de citer la **continuité** de la fonction $g(x) = \\frac{1}{2}\\left(x + \\frac{2}{x}\\right)$ au point $\\ell > 0$, et de justifier l’élimination de la racine négative $-\\sqrt{2}$.",
              hint:
                "Passez à la limite dans $u_{n+1} = g(u_n)$ pour obtenir $\\ell = \\frac{1}{2}\\left(\\ell + \\frac{2}{\\ell}\\right)$.",
              solution:
                "Notons $g$ la fonction définie sur $]0\\,;\\,+\\infty[$ par $g(x) = \\frac{1}{2}\\left(x + \\frac{2}{x}\\right)$. La fonction $g$ est continue sur $]0\\,;\\,+\\infty[$ comme somme et quotient de fonctions continues dont le dénominateur ne s’annule pas.\n\n" +
                "Puisque $(u_n)$ converge vers $\\ell \\ge \\sqrt{2} > 0$, la suite $(u_{n+1})$ converge également vers $\\ell$, et par continuité de $g$ en $\\ell$, la suite $\\big(g(u_n)\\big)$ converge vers $g(\\ell)$. Par unicité de la limite dans l’égalité $u_{n+1} = g(u_n)$, on obtient :\n" +
                "$$\\ell = \\frac{1}{2}\\left(\\ell + \\frac{2}{\\ell}\\right) \\iff \\frac{\\ell}{2} = \\frac{1}{\\ell} \\iff \\ell^2 = 2 \\iff \\ell = \\sqrt{2} \\text{ ou } \\ell = -\\sqrt{2}.$$\n\n" +
                "Or $\\ell \\ge \\sqrt{2} > 0$, ce qui élimine $-\\sqrt{2}$. Par conséquent :\n" +
                "$$\\lim_{n \\to +\\infty} u_n = \\sqrt{2}.$$",
              verification:
                "Vérification : $g(\\sqrt{2}) = \\frac{1}{2}(\\sqrt{2} + \\sqrt{2}) = \\sqrt{2}$.",
              pitfalls:
                "Oublier de mentionner la **continuité** de $g$ en $\\ell$ ou d’écarter la solution $-\\sqrt{2}$ à l’aide de $\\ell \\ge \\sqrt{2} > 0$."
            },
            {
              label: "5",
              points: 1,
              statement:
                "Démontrer que pour tout entier naturel $n$, $0 \\le u_{n+1} - \\sqrt{2} \\le (u_n - \\sqrt{2})^2$. En admettant que $u_1 - \\sqrt{2} < 10^{-1}$, prouver par récurrence que pour tout entier $n \\ge 1$ :\n" +
                "$$0 \\le u_n - \\sqrt{2} \\le 10^{-2^{n-1}}.$$\n" +
                "À partir de quel rang $n$ obtient-on à coup sûr au moins $16$ décimales exactes de $\\sqrt{2}$ ?",
              decoding:
                "Preuve élémentaire de la **convergence quadratique** (le nombre de décimales exactes **double** à chaque itération !). C’est l’un des plus beaux résultats d’analyse numérique accessibles dès la Terminale.",
              hint:
                "Utilisez $u_{n+1} - \\sqrt{2} = \\frac{(u_n - \\sqrt{2})^2}{2u_n}$ et minorez le dénominateur $2u_n \\ge 2\\sqrt{2} > 1$.",
              solution:
                "**1. Majoration quadratique :** pour tout $n \\in \\mathbb{N}$, on sait que $u_n \\ge \\sqrt{2}$, donc $2u_n \\ge 2\\sqrt{2} > 1$, d’où $0 < \\frac{1}{2u_n} < 1$.\n" +
                "D’après l’identité de la question 2 :\n" +
                "$$0 \\le u_{n+1} - \\sqrt{2} = \\frac{(u_n - \\sqrt{2})^2}{2u_n} \\le (u_n - \\sqrt{2})^2.$$\n\n" +
                "**2. Récurrence pour $n \\ge 1$ :** notons $\\mathcal{Q}(n)$ : « $0 \\le u_n - \\sqrt{2} \\le 10^{-2^{n-1}}$ ».\n" +
                "- **Initialisation ($n = 1$) :** $10^{-2^{0}} = 10^{-1}$, et l’on a $0 \\le u_1 - \\sqrt{2} = 1{,}5 - \\sqrt{2} \\approx 0{,}086 < 10^{-1}$. Donc $\\mathcal{Q}(1)$ est vraie.\n" +
                "- **Hérédité :** soit $k \\ge 1$ tel que $0 \\le u_k - \\sqrt{2} \\le 10^{-2^{k-1}}$. Par croissance de la fonction carré sur $[0\\,;\\,+\\infty[$ :\n" +
                "$$0 \\le u_{k+1} - \\sqrt{2} \\le (u_k - \\sqrt{2})^2 \\le \\left(10^{-2^{k-1}}\\right)^2 = 10^{-2 \\times 2^{k-1}} = 10^{-2^k}.$$\n" +
                "Donc $\\mathcal{Q}(k + 1)$ est vraie.\n" +
                "- **Conclusion :** pour tout $n \\ge 1$, $0 \\le u_n - \\sqrt{2} \\le 10^{-2^{n-1}}$.\n\n" +
                "**3. Rang pour $16$ décimales exactes :** on cherche $n \\ge 1$ tel que $10^{-2^{n-1}} \\le 10^{-16}$, soit $2^{n-1} \\ge 16 = 2^4$, d’où $n - 1 \\ge 4$, soit **$n = 5$** ! En seulement **5 itérations**, la précision machine standard ($10^{-16}$) est intégralement atteinte.",
              verification:
                "Erreur réelle calculée : $u_4 - \\sqrt{2} \\approx 1{,}59 \\times 10^{-12}$ ($11$ décimales) et $u_5$ coïncide avec $\\sqrt{2}$ sur tous les chiffres de la précision IEEE 754 (erreur réelle $\\approx 10^{-24}$).",
              pitfalls:
                "Se tromper dans les règles de puissances imbriquées : $\\left(10^{-2^{k-1}}\\right)^2 = 10^{-2 \\cdot 2^{k-1}} = 10^{-2^k}$, et NON $10^{-2^{2k-2}}$ !"
            },
            {
              label: "6",
              points: 1,
              statement:
                "Démontrer que pour tout $n \\in \\mathbb{N}$, $\\frac{2}{u_n} \\le \\sqrt{2} \\le u_n$, puis en déduire comment compléter la condition de la boucle `while` dans la fonction Python `approx_sqrt2(eps)` afin de garantir $|u - \\sqrt{2}| < \\varepsilon$ sans jamais appeler `math.sqrt(2)`.",
              decoding:
                "Problème classique d’algorithmique rigoureuse : comment arrêter un algorithme qui calcule $\\sqrt{2}$ sans déjà connaître $\\sqrt{2}$ ? En encadrant $\\sqrt{2}$ entre deux quantités connues ($\\frac{2}{u_n}$ et $u_n$) dont l’écart $u_n - \\frac{2}{u_n}$ tend vers $0$ !",
              hint:
                "De $u_n \\ge \\sqrt{2} > 0$, passez à l’inverse et multipliez par $2$. Montrez alors que $0 \\le u_n - \\sqrt{2} \\le u_n - \\frac{2}{u_n}$ (et même $u_n - \\sqrt{2} \\le u_n - \\frac{2}{u_n}$).",
              solution:
                "**1. Encadrement certifié de $\\sqrt{2}$ :** pour tout $n \\in \\mathbb{N}$, $u_n \\ge \\sqrt{2} > 0$. Par décroissance de la fonction inverse sur $]0\\,;\\,+\\infty[$ :\n" +
                "$$\\frac{1}{u_n} \\le \\frac{1}{\\sqrt{2}} \\implies \\frac{2}{u_n} \\le \\frac{2}{\\sqrt{2}} = \\sqrt{2}.$$\n" +
                "On obtient ainsi, pour tout $n \\in \\mathbb{N}$, l’encadrement :\n" +
                "$$\\frac{2}{u_n} \\le \\sqrt{2} \\le u_n.$$\n\n" +
                "**2. Majoration de l’erreur sans connaître $\\sqrt{2}$ :** de cet encadrement on déduit immédiatement :\n" +
                "$$0 \\le u_n - \\sqrt{2} \\le u_n - \\frac{2}{u_n}.$$\n" +
                "De plus, comme $\\lim_{n \\to +\\infty} u_n = \\sqrt{2}$, on a $\\lim_{n \\to +\\infty} \\left(u_n - \\frac{2}{u_n}\\right) = \\sqrt{2} - \\sqrt{2} = 0$, ce qui garantit que la boucle se termine bien en un nombre fini d’étapes.\n\n" +
                "Ainsi, dès que $u - \\frac{2}{u} < \\varepsilon$, on a la certitude mathématique que $0 \\le u - \\sqrt{2} < \\varepsilon$. La condition de maintien de la boucle est donc `u - 2 / u >= eps` :\n" +
                "```python\n" +
                "    while u - 2 / u >= eps:\n" +
                "```",
              verification:
                "Notons qu’on a même un majorant encore deux fois plus fin : $u_n - u_{n+1} = \\frac{1}{2}\\left(u_n - \\frac{2}{u_n}\\right)$, et puisque $u_n - \\sqrt{2} \\le u_n - \\frac{2}{u_n}$, on peut même renvoyer `0.5 * (u + 2 / u)` qui est encore plus précis !",
              pitfalls:
                "Utiliser `abs(u - sqrt(2)) >= eps` alors que l’énoncé l’interdit explicitement, ou inverser le signe `>=` en `<` dans la boucle `while`."
            }
          ]
        },

        /* ---------------------------------------------------------------------
           SUJET 3 — EXERCICE 4 (5 pts)
           --------------------------------------------------------------------- */
        {
          number: 4,
          title: "Vrai / Faux approfondi : cinq subtilités classiques de jury",
          points: 5,
          recommendedTime: "45 min",
          themes: ["Logique & Contre-exemples", "Convexité", "Suites", "Espace", "Probabilités"],
          context:
            "Pour chacune des **cinq affirmations indépendantes** ci-dessous (1 point chacune), indiquer si elle est **VRAIE** ou **FAUSSE**, puis **justifier rigoureusement** votre réponse :\n" +
            "- si l’affirmation est vraie, fournir une démonstration complète ;\n" +
            "- si l’affirmation est fausse, exhiber un contre-exemple explicite et démontrer qu’il met en défaut l’affirmation.\n\n" +
            "Une réponse non justifiée ne rapporte aucun point.",
          svg: "",
          questions: [
            {
              label: "1",
              points: 1,
              statement:
                "**Affirmation 1 (Analyse — Convexité et tangente).** « Soit $f$ une fonction dérivable et convexe sur $\\mathbb{R}$. Alors, pour tout réel $x \\in \\mathbb{R}$, $f(x) \\ge f(0) + f'(0)\\,x$. »",
              decoding:
                "Caractérisation géométrique fondamentale de la convexité : la courbe d’une fonction convexe dérivable est toujours **au-dessus de chacune de ses tangentes**. En CPGE et pour les copies majorantes, on sait même la redémontrer en 4 lignes à partir de la croissance de $f'$ !",
              hint:
                "Considérez la fonction auxiliaire $h(x) = f(x) - f(0) - f'(0)\\,x$ et étudiez le signe de $h'(x) = f'(x) - f'(0)$ en utilisant la croissance de $f'$.",
              solution:
                "**VRAI.**\n\n" +
                "**Démonstration :** $f$ étant dérivable et convexe sur $\\mathbb{R}$, sa dérivée $f'$ est **croissante** sur $\\mathbb{R}$.\n" +
                "Considérons la fonction $h$ définie sur $\\mathbb{R}$ par :\n" +
                "$$h(x) = f(x) - \\big(f(0) + f'(0)\\,x\\big).$$\n" +
                "$h$ est dérivable sur $\\mathbb{R}$ et, pour tout $x \\in \\mathbb{R}$, $h'(x) = f'(x) - f'(0)$.\n\n" +
                "Par croissance de $f'$ sur $\\mathbb{R}$ :\n" +
                "- pour tout $x \\le 0$, $f'(x) \\le f'(0)$, donc $h'(x) \\le 0$ ($h$ est décroissante sur $]-\\infty\\,;\\,0]$) ;\n" +
                "- pour tout $x \\ge 0$, $f'(x) \\ge f'(0)$, donc $h'(x) \\ge 0$ ($h$ est croissante sur $[0\\,;\\,+\\infty[$).\n\n" +
                "La fonction $h$ admet donc un minimum global sur $\\mathbb{R}$ atteint en $x = 0$, égal à $h(0) = f(0) - f(0) = 0$.\n" +
                "Ainsi, pour tout $x \\in \\mathbb{R}$, $h(x) \\ge 0$, c’est-à-dire :\n" +
                "$$f(x) \\ge f(0) + f'(0)\\,x.$$\n" +
                "*(Géométriquement : la courbe $\\mathcal{C}_f$ est située entièrement au-dessus de sa tangente au point d’abscisse $0$ ; c’est notamment ce qui prouve l’inégalité célèbre $e^x \\ge 1 + x$ pour tout $x \\in \\mathbb{R}$ !)*",
              verification:
                "Test sur $f(x) = x^2$ : $x^2 \\ge 0 + 0\\cdot x = 0$. Test sur $f(x) = e^x$ : $e^x \\ge 1 + x$. Toujours vrai !",
              pitfalls:
                "Se contenter de paraphraser l’énoncé sans citer le théorème de position relative par rapport aux tangentes (ou la démonstration via $f'$ croissante)."
            },
            {
              label: "2",
              points: 1,
              statement:
                "**Affirmation 2 (Analyse — Point d’inflexion).** « Si une fonction $f$ est deux fois dérivable sur $\\mathbb{R}$ et vérifie $f''(0) = 0$, alors le point de coordonnées $(0\\,;\\,f(0))$ est nécessairement un point d’inflexion de la courbe représentative de $f$. »",
              decoding:
                "Piège n°1 de convexité au Baccalauréat : la condition $f''(a) = 0$ est nécessaire pour un point d’inflexion (d’une fonction deux fois dérivable), mais **non suffisante** ! Il manque le **changement de signe** de $f''$.",
              hint:
                "Cherchez un polynôme simple dont la dérivée seconde s’annule en $0$ tout en restant toujours positive.",
              solution:
                "**FAUX.**\n\n" +
                "Pour qu’un point d’abscisse $0$ soit un point d’inflexion, la dérivée seconde $f''$ doit s’annuler en $0$ **en changeant de signe** (ce qui correspond à un changement de convexité).\n\n" +
                "**Contre-exemple :** considérons la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = x^4$.\n" +
                "$f$ est deux fois dérivable sur $\\mathbb{R}$, avec pour tout $x \\in \\mathbb{R}$ :\n" +
                "$$f'(x) = 4x^3 \\qquad \\text{et} \\qquad f''(x) = 12x^2.$$\n" +
                "On a bien $f''(0) = 0$. Cependant, pour tout $x \\in \\mathbb{R}$, $f''(x) = 12x^2 \\ge 0$ : la dérivée seconde ne change jamais de signe et $f$ reste **convexe sur tout $\\mathbb{R}$** (sa courbe reste entièrement au-dessus de sa tangente $y = 0$ en $0$, qu’elle ne traverse pas).\n" +
                "Le point $(0\\,;\\,0)$ n’est donc **pas** un point d’inflexion de $\\mathcal{C}_f$.",
              verification:
                "Même remarque analogique avec les extrema : $g(x) = x^3$ vérifie $g'(0) = 0$ sans admettre d’extremum en $0$.",
              pitfalls:
                "Citer $f(x) = x^3$ au lieu de $f(x) = x^4$ : pour $x^3$, $f''(x) = 6x$ change bien de signe en $0$, donc $(0\\,;\\,0)$ EST un point d’inflexion de $x^3$ !"
            },
            {
              label: "3",
              points: 1,
              statement:
                "**Affirmation 3 (Suites numériques).** « Toute suite réelle bornée est convergente. »",
              decoding:
                "Il manque l’hypothèse cruciale de **monotonie** du théorème de convergence monotone ! Une suite bornée peut osciller indéfiniment sans jamais se stabiliser.",
              hint:
                "Exhibez une suite très simple qui oscille entre $-1$ et $1$, et prouvez qu’elle ne peut pas converger.",
              solution:
                "**FAUX.**\n\n" +
                "**Contre-exemple :** considérons la suite $(u_n)$ définie pour tout $n \\in \\mathbb{N}$ par :\n" +
                "$$u_n = (-1)^n.$$\n" +
                "- **Elle est bornée :** pour tout $n \\in \\mathbb{N}$, $-1 \\le u_n \\le 1$.\n" +
                "- **Elle n’est pas convergente :** supposons par l’absurde que $(u_n)$ converge vers un réel $\\ell$. Alors les deux suites extraites $(u_{2k})$ et $(u_{2k+1})$ convergeraient toutes deux vers $\\ell$. Or, pour tout $k \\in \\mathbb{N}$, $u_{2k} = 1 \\to 1$ tandis que $u_{2k+1} = -1 \\to -1$. Par unicité de la limite, on aurait $1 = -1$, contradiction !\n\n" +
                "Ainsi, $(u_n)$ est bornée mais diverge : l’affirmation est fausse.",
              verification:
                "Réciproque (vraie en revanche) : toute suite *convergente* est bornée. Ne jamais confondre une implication et sa réciproque !",
              pitfalls:
                "Écrire seulement « $u_n = (-1)^n$ » sans démontrer proprement à la fois qu’elle est bornée et qu’elle ne converge pas."
            },
            {
              label: "4",
              points: 1,
              statement:
                "**Affirmation 4 (Géométrie dans l’espace).** « Dans l’espace, si deux droites $d_1$ et $d_2$ sont toutes deux orthogonales à une même droite $\\Delta$, alors $d_1$ et $d_2$ sont nécessairement parallèles. »",
              decoding:
                "Piège emblématique du passage du plan (2D) à l’espace (3D) ! Dans le plan, deux droites perpendiculaires à une même droite sont parallèles ; dans l’espace, les directions orthogonales à $\\Delta$ forment tout un **plan**, dans lequel deux droites peuvent avoir des directions différentes (et même être non coplanaires !).",
              hint:
                "Dans un repère orthonormé $(O\\,;\\,\\vec{i},\\,\\vec{j},\\,\\vec{k})$, pensez aux trois axes de coordonnées $(Ox)$, $(Oy)$ et $(Oz)$.",
              solution:
                "**FAUX.**\n\n" +
                "**Contre-exemple :** munissons l’espace d’un repère orthonormé $(O\\,;\\,\\vec{i},\\,\\vec{j},\\,\\vec{k})$ et considérons les trois axes :\n" +
                "- $\\Delta = (Oz)$, dirigée par $\\vec{k}(0\\,;\\,0\\,;\\,1)$ ;\n" +
                "- $d_1 = (Ox)$, dirigée par $\\vec{i}(1\\,;\\,0\\,;\\,0)$ ;\n" +
                "- $d_2 = (Oy)$, dirigée par $\\vec{j}(0\\,;\\,1\\,;\\,0)$.\n\n" +
                "On a bien $\\vec{i} \\cdot \\vec{k} = 0$ (donc $d_1 \\perp \\Delta$) et $\\vec{j} \\cdot \\vec{k} = 0$ (donc $d_2 \\perp \\Delta$). Pourtant, les vecteurs $\\vec{i}$ et $\\vec{j}$ ne sont pas colinéaires (ils sont même orthogonaux !) : les droites $d_1$ et $d_2$ ne sont pas parallèles (on pourrait même translater $d_2$ en $z = 1$ pour qu’elles soient orthogonales et non coplanaires).\n\n" +
                "*(Ce qui est vrai dans l’espace : deux droites orthogonales à un même **plan** sont parallèles.)*",
              verification:
                "Autre image mentale instantanée : les deux arêtes $(AB)$ et $(AD)$ d’un cube sont toutes deux orthogonales à l’arête verticale $(AE)$, mais ne sont pas parallèles.",
              pitfalls:
                "Appliquer mécaniquement le théorème de géométrie plane du collège dans l’espace à 3 dimensions."
            },
            {
              label: "5",
              points: 1,
              statement:
                "**Affirmation 5 (Probabilités — Indépendance et incompatibilité).** « Si deux événements $A$ et $B$ sont de probabilités strictement positives et incompatibles, alors $A$ et $B$ ne peuvent pas être indépendants. »",
              decoding:
                "Confusion conceptuelle la plus fréquente en probabilités ! Deux événements **incompatibles** ($A \\cap B = \\emptyset$) sont en réalité **maximalement dépendants** : si l’un se réalise, on est certain que l’autre ne se réalise pas !",
              hint:
                "Comparez $P(A \\cap B)$ (qui vaut $0$ par incompatibilité) avec le produit $P(A) \\times P(B)$ (strictement positif par hypothèse).",
              solution:
                "**VRAI.**\n\n" +
                "**Démonstration :** soient $A$ et $B$ deux événements tels que $P(A) > 0$, $P(B) > 0$ et $A \\cap B = \\emptyset$ (incompatibilité).\n" +
                "- Comme $A$ et $B$ sont incompatibles, $A \\cap B = \\emptyset$, donc :\n" +
                "$$P(A \\cap B) = P(\\emptyset) = 0.$$\n" +
                "- Or $P(A) > 0$ et $P(B) > 0$, donc leur produit est strictement positif :\n" +
                "$$P(A) \\times P(B) > 0.$$\n\n" +
                "On en déduit que $P(A \\cap B) \\neq P(A) \\times P(B)$, ce qui prouve par définition que **$A$ et $B$ ne sont pas indépendants**.\n" +
                "*(De manière équivalente, $P_A(B) = \\frac{P(A \\cap B)}{P(A)} = 0 \\neq P(B)$ : savoir que $A$ s’est réalisé modifie drastiquement la probabilité de $B$, qui tombe à $0$ !)*",
              verification:
                "Note de vigilance : l’hypothèse $P(A) > 0$ et $P(B) > 0$ est indispensable ! Si $P(A) = 0$ (événement impossible), alors $A$ est à la fois incompatible avec $B$ et indépendant de $B$ ($0 = 0 \\times P(B)$).",
              pitfalls:
                "Confondre les mots « incompatibles » (notion ensembliste : $A \\cap B = \\emptyset$) et « indépendants » (notion probabiliste : $P(A \\cap B) = P(A)P(B)$)."
            }
          ]
        }
      ]
    },

    /* =========================================================================
       SUJET 4 : ASIE & POLYNÉSIE (SPÉCIALITÉ MATHÉMATIQUES)
       ========================================================================= */
    {
      id: "bac-asie-4",
      exam: "bac",
      track: "Spécialité Mathématiques",
      title: "Baccalauréat Spécialité — Asie & Polynésie (Sujet Complet)",
      session: "Session Juin · Asie & Polynésie (Sujet Type Officiel)",
      durationMinutes: 240,
      totalPoints: 20,
      difficulty: "Bac Exigeant · Synthèse",
      themes: [
        "Trigonométrie & Optimisation géométrique",
        "Dénombrement, Loi de gain & Équité",
        "Famille paramétrée de fonctions & Lieu géométrique",
        "Géométrie 3D dynamique (point mobile & sphère)"
      ],
      overview:
        "Ce quatrième sujet complet de Spécialité (type Asie & Polynésie) privilégie les exercices de synthèse originaux et les liens entre géométrie et analyse : optimisation trigonométrique d’un trapèze inscrit dans un demi-cercle, dénombrement combinatoire et jeu équitable, étude complète d’une famille paramétrée de courbes $f_k(x) = x - k\\ln(x)$ (avec discussion du nombre de racines selon $k$), et géométrie dynamique dans l’espace confrontant méthode analytique et projeté orthogonal.\n\n" +
        "**Conseil de l’Agrégé :** les exercices à paramètres (Exercice 3 et Exercice 4) font peur à tort ; la clé est de traiter le paramètre $k$ (ou $t$) comme un nombre réel fixé tout au long du calcul, en vérifiant soigneusement le signe des quantités par lesquelles on multiplie ou divise.",
      exercises: [
        /* ---------------------------------------------------------------------
           SUJET 4 — EXERCICE 1 (5 pts)
           --------------------------------------------------------------------- */
        {
          number: 1,
          title: "Trigonométrie et optimisation géométrique : trapèze inscrit dans un demi-cercle",
          points: 5,
          recommendedTime: "55 min",
          themes: ["Trigonométrie", "Dérivation", "Optimisation", "TVI", "Intégration"],
          context:
            "Dans un repère orthonormé $(O\\,;\\,\\vec{i},\\,\\vec{j})$, on considère le demi-cercle $\\mathcal{C}$ de centre $O$, de rayon $1$ et de diamètre $[AB]$ avec $A(-1\\,;\\,0)$ et $B(1\\,;\\,0)$.\n" +
            "Pour tout réel $x \\in \\left[0\\,;\\,\\frac{\\pi}{2}\\right]$, on place le point $M(\\cos x\\,;\\,\\sin x)$ sur le quart de cercle supérieur droit et son symétrique $N(-\\cos x\\,;\\,\\sin x)$ par rapport à l’axe des ordonnées. Les points $A$, $B$, $M$ et $N$ forment un trapèze isocèle $ABMN$ (éventuellement aplati aux bornes).",
          svg:
            '<svg viewBox="0 0 540 245" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Trapèze isocèle ABMN inscrit dans un demi-cercle de rayon 1">' +
            '<rect width="540" height="245" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>' +
            '<text x="20" y="24" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#1e3a8a">Trapèze isocèle ABMN inscrit dans le demi-cercle unité (cas optimal x = π/3)</text>' +
            '<line x1="70" y1="205" x2="470" y2="205" stroke="#94a3b8" stroke-width="1.2"/>' +
            '<line x1="270" y1="220" x2="270" y2="38" stroke="#94a3b8" stroke-width="1.2"/>' +
            '<path d="M 110 205 A 160 160 0 0 1 430 205" fill="none" stroke="#334155" stroke-width="1.8" stroke-dasharray="5,4"/>' +
            '<polygon points="110,205 430,205 350,66.4 190,66.4" fill="#eff6ff" fill-opacity="0.85" stroke="#1d4ed8" stroke-width="2.2"/>' +
            '<line x1="270" y1="205" x2="350" y2="66.4" stroke="#b45309" stroke-width="1.6"/>' +
            '<line x1="350" y1="66.4" x2="350" y2="205" stroke="#b91c1c" stroke-width="1.4" stroke-dasharray="4,3"/>' +
            '<polyline points="350,193 338,193 338,205" fill="none" stroke="#b91c1c" stroke-width="1.2"/>' +
            '<path d="M 308 205 A 38 38 0 0 0 289 172.1" fill="none" stroke="#b45309" stroke-width="1.6"/>' +
            '<text x="307" y="189" font-family="Georgia, serif" font-size="13" font-style="italic" font-weight="bold" fill="#b45309">x</text>' +
            '<circle cx="110" cy="205" r="4" fill="#0f172a"/>' +
            '<circle cx="430" cy="205" r="4" fill="#0f172a"/>' +
            '<circle cx="270" cy="205" r="3.5" fill="#334155"/>' +
            '<circle cx="350" cy="66.4" r="4.2" fill="#1d4ed8"/>' +
            '<circle cx="190" cy="66.4" r="4.2" fill="#1d4ed8"/>' +
            '<text x="95" y="222" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#0f172a">A(−1 ; 0)</text>' +
            '<text x="412" y="222" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#0f172a">B(1 ; 0)</text>' +
            '<text x="260" y="222" font-family="Georgia, serif" font-size="12.5" font-weight="bold" fill="#334155">O</text>' +
            '<text x="360" y="64" font-family="Georgia, serif" font-size="12.5" font-weight="bold" fill="#1d4ed8">M(cos x ; sin x)</text>' +
            '<text x="82" y="64" font-family="Georgia, serif" font-size="12.5" font-weight="bold" fill="#1d4ed8">N(−cos x ; sin x)</text>' +
            '<text x="357" y="142" font-family="Inter, sans-serif" font-size="11.5" font-weight="600" fill="#b91c1c">h = sin x</text>' +
            '<text x="270" y="59" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="600" fill="#1d4ed8">MN = 2 cos x</text>' +
            '</svg>',
          questions: [
            {
              label: "1",
              points: 0.75,
              statement:
                "Justifier que pour tout $x \\in \\left[0\\,;\\,\\frac{\\pi}{2}\\right]$, l’aire du trapèze $ABMN$ vaut :\n" +
                "$$f(x) = \\sin(x)\\big(1 + \\cos(x)\\big).$$",
              decoding:
                "Mise en équation géométrique simple : identifier grande base, petite base et hauteur en fonction de $\\cos(x) \\ge 0$ et $\\sin(x) \\ge 0$ sur $\\left[0\\,;\\,\\frac{\\pi}{2}\\right]$.",
              hint:
                "Rappelez la formule de l’aire d’un trapèze : $\\mathcal{A} = \\frac{(B + b) \\times h}{2}$.",
              solution:
                "Pour tout $x \\in \\left[0\\,;\\,\\frac{\\pi}{2}\\right]$, on a $\\cos(x) \\ge 0$ et $\\sin(x) \\ge 0$.\n" +
                "Les droites $(AB)$ (d’équation $y = 0$) et $(MN)$ (d’équation $y = \\sin x$) sont parallèles, donc $ABMN$ est bien un trapèze de caractéristiques :\n" +
                "- grande base : $AB = 1 - (-1) = 2$ ;\n" +
                "- petite base : $MN = \\cos(x) - (-\\cos(x)) = 2\\cos(x)$ ;\n" +
                "- hauteur : $h = \\sin(x)$ (distance entre les deux droites horizontales).\n\n" +
                "Par conséquent, l’aire du trapèze $ABMN$ vaut :\n" +
                "$$\\mathcal{A}(x) = \\frac{(AB + MN) \\times h}{2} = \\frac{(2 + 2\\cos x)\\sin x}{2} = \\sin(x)\\big(1 + \\cos(x)\\big) = f(x).$$",
              verification:
                "Vérification aux bornes : pour $x = 0$, le trapèze est aplati sur $[AB]$ et $f(0) = 0$ ; pour $x = \\frac{\\pi}{2}$, $M = N = (0\\,;\\,1)$, c’est un triangle de base $2$ et hauteur $1$, d’aire $1 = f(\\frac{\\pi}{2})$.",
              pitfalls:
                "Oublier de justifier $\\cos(x) \\ge 0$ et $\\sin(x) \\ge 0$ sur $\\left[0\\,;\\,\\frac{\\pi}{2}\\right]$ lorsqu’on identifie les longueurs $MN = 2\\cos(x)$ et $h = \\sin(x)$."
            },
            {
              label: "2",
              points: 1,
              statement:
                "On étudie désormais la fonction $f(x) = \\sin(x)(1 + \\cos x)$ sur l’intervalle $[0\\,;\\,\\pi]$. Démontrer que pour tout $x \\in [0\\,;\\,\\pi]$ :\n" +
                "$$f'(x) = 2\\cos^2(x) + \\cos(x) - 1 = (2\\cos x - 1)(\\cos x + 1).$$",
              decoding:
                "Réflexe trigonométrique incontournable : dès que $f'(x)$ contient à la fois $\\cos^2(x)$ et $\\sin^2(x)$ avec un terme en $\\cos(x)$, remplacer $\\sin^2(x)$ par $1 - \\cos^2(x)$ pour obtenir un **polynôme du second degré en $\\cos(x)$** !",
              hint:
                "Dérivez le produit $\\sin(x)(1 + \\cos x)$, utilisez $\\sin^2(x) = 1 - \\cos^2(x)$, puis factorisez le trinôme $2X^2 + X - 1$.",
              solution:
                "$f$ est dérivable sur $[0\\,;\\,\\pi]$ comme produit de fonctions dérivables. Pour tout $x \\in [0\\,;\\,\\pi]$ :\n" +
                "$$\\begin{aligned}\n" +
                "f'(x) &= \\cos(x)\\big(1 + \\cos(x)\\big) + \\sin(x)\\big(-\\sin(x)\\big) \\\\\n" +
                "&= \\cos(x) + \\cos^2(x) - \\sin^2(x).\n" +
                "\\end{aligned}$$\n" +
                "En utilisant l’identité $\\sin^2(x) = 1 - \\cos^2(x)$ :\n" +
                "$$f'(x) = \\cos(x) + \\cos^2(x) - \\big(1 - \\cos^2(x)\\big) = 2\\cos^2(x) + \\cos(x) - 1.$$\n\n" +
                "Factorisons le trinôme $P(X) = 2X^2 + X - 1$ : son discriminant vaut $\\Delta = 1^2 - 4(2)(-1) = 9 = 3^2$, d’où ses deux racines :\n" +
                "$$X_1 = \\frac{-1 - 3}{4} = -1 \\qquad \\text{et} \\qquad X_2 = \\frac{-1 + 3}{4} = \\frac{1}{2}.$$\n" +
                "On obtient $P(X) = 2(X - \\frac{1}{2})(X + 1) = (2X - 1)(X + 1)$, et donc pour tout $x \\in [0\\,;\\,\\pi]$ :\n" +
                "$$f'(x) = (2\\cos x - 1)(\\cos x + 1).$$",
              verification:
                "Développement rapide : $(2\\cos x - 1)(\\cos x + 1) = 2\\cos^2 x + 2\\cos x - \\cos x - 1 = 2\\cos^2 x + \\cos x - 1$. Exact !",
              pitfalls:
                "Confondre $(\\cos x)' = -\\sin x$ et $(\\sin x)' = \\cos x$, ou oublier le coefficient dominant $a = 2$ lors de la factorisation de $2X^2 + X - 1$."
            },
            {
              label: "3",
              points: 1,
              statement:
                "Étudier le signe de $f'(x)$ sur $[0\\,;\\,\\pi]$ et dresser le tableau de variations complet de $f$ sur $[0\\,;\\,\\pi]$.",
              decoding:
                "Sur $[0\\,;\\,\\pi]$, la fonction cosinus est **strictement décroissante** de $1$ à $-1$ : elle réalise une bijection de $[0\\,;\\,\\pi]$ sur $[-1\\,;\\,1]$, ce qui rend l’étude du signe de $2\\cos x - 1$ particulièrement limpide.",
              hint:
                "Remarquez que $\\cos(x) + 1 \\ge 0$ sur $[0\\,;\\,\\pi]$ (nul uniquement en $x = \\pi$), et résolvez $\\cos(x) \\ge \\frac{1}{2}$ sur $[0\\,;\\,\\pi]$.",
              solution:
                "Pour tout $x \\in [0\\,;\\,\\pi]$, on a $-1 \\le \\cos(x) \\le 1$, donc $\\cos(x) + 1 \\ge 0$, avec égalité uniquement en $x = \\pi$.\n\n" +
                "Par conséquent, sur $[0\\,;\\,\\pi[$, $f'(x)$ a le même signe que $2\\cos(x) - 1$. Comme $\\cos$ est **strictement décroissante** sur $[0\\,;\\,\\pi]$ et $\\cos\\left(\\frac{\\pi}{3}\\right) = \\frac{1}{2}$ :\n" +
                "- pour $x \\in \\left[0\\,;\\,\\frac{\\pi}{3}\\right[$, $\\cos(x) > \\frac{1}{2}$, donc $f'(x) > 0$ ;\n" +
                "- pour $x = \\frac{\\pi}{3}$, $f'\\left(\\frac{\\pi}{3}\\right) = 0$ ;\n" +
                "- pour $x \\in \\left]\\frac{\\pi}{3}\\,;\\,\\pi\\right[$, $\\cos(x) < \\frac{1}{2}$, donc $f'(x) < 0$ (et $f'(\\pi) = 0$).\n\n" +
                "**Variations de $f$ sur $[0\\,;\\,\\pi]$ :**\n" +
                "- $f$ est strictement croissante sur $\\left[0\\,;\\,\\frac{\\pi}{3}\\right]$ de $f(0) = 0$ jusqu’au maximum $f\\left(\\frac{\\pi}{3}\\right)$ ;\n" +
                "- $f$ est strictement décroissante sur $\\left[\\frac{\\pi}{3}\\,;\\,\\pi\\right]$ de $f\\left(\\frac{\\pi}{3}\\right)$ jusqu’à $f(\\pi) = 0$.\n\n" +
                "Valeur exacte du maximum :\n" +
                "$$f\\left(\\frac{\\pi}{3}\\right) = \\sin\\left(\\frac{\\pi}{3}\\right)\\left(1 + \\cos\\frac{\\pi}{3}\\right) = \\frac{\\sqrt{3}}{2}\\left(1 + \\frac{1}{2}\\right) = \\frac{3\\sqrt{3}}{4} \\approx 1{,}299.$$",
              verification:
                "Contrôle : $f(\\frac{\\pi}{2}) = 1 < \\frac{3\\sqrt{3}}{4} \\approx 1{,}299$, et $f(\\frac{\\pi}{6}) = \\frac{1}{2}(1 + \\frac{\\sqrt{3}}{2}) \\approx 0{,}933 < 1{,}299$.",
              pitfalls:
                "Inverser le signe de $2\\cos(x) - 1$ en oubliant que la fonction $\\cos$ est **décroissante** sur $[0\\,;\\,\\pi]$ !"
            },
            {
              label: "4",
              points: 0.75,
              statement:
                "En déduire l’aire maximale du trapèze $ABMN$, la valeur exacte de $x$ correspondante, et préciser la nature géométrique remarquable de ce trapèze optimal.",
              decoding:
                "Interprétation géométrique du résultat analytique : vérifier d’abord que $x = \\frac{\\pi}{3}$ appartient bien au domaine géométrique $\\left[0\\,;\\,\\frac{\\pi}{2}\\right]$, puis calculer les longueurs des quatre côtés.",
              hint:
                "Calculez $MN$, $BM$ et $AN$ lorsque $x = \\frac{\\pi}{3}$ : que valent ces trois longueurs ?",
              solution:
                "Comme $\\frac{\\pi}{3} \\in \\left[0\\,;\\,\\frac{\\pi}{2}\\right]$, le maximum global de $f$ sur $[0\\,;\\,\\pi]$ est aussi le maximum sur $\\left[0\\,;\\,\\frac{\\pi}{2}\\right]$.\n\n" +
                "L’aire du trapèze $ABMN$ est donc maximale pour **$x = \\frac{\\pi}{3}$** ($60°$), et cette aire maximale vaut exactement :\n" +
                "$$\\mathcal{A}_{\\max} = \\frac{3\\sqrt{3}}{4} \\approx 1{,}30 \\text{ unités d’aire.}$$\n\n" +
                "**Nature géométrique du trapèze optimal :** pour $x = \\frac{\\pi}{3}$, on a $M\\left(\\frac{1}{2}\\,;\\,\\frac{\\sqrt{3}}{2}\\right)$ et $N\\left(-\\frac{1}{2}\\,;\\,\\frac{\\sqrt{3}}{2}\\right)$. On obtient :\n" +
                "- $MN = 2\\cos\\left(\\frac{\\pi}{3}\\right) = 1$ ;\n" +
                "- $BM = \\sqrt{\\left(\\frac{1}{2} - 1\\right)^2 + \\left(\\frac{\\sqrt{3}}{2} - 0\\right)^2} = \\sqrt{\\frac{1}{4} + \\frac{3}{4}} = 1$ ;\n" +
                "- par symétrie, $AN = BM = 1$ (et $OM = ON = OA = OB = 1$).\n\n" +
                "Les trois triangles $OAN$, $ONM$ et $OMB$ sont équilatéraux de côté $1$ : le trapèze optimal est un **demi-hexagone régulier** !",
              verification:
                "L’aire d’un triangle équilatéral de côté $1$ vaut $\\frac{\\sqrt{3}}{4}$ ; trois triangles équilatéraux donnent exactement $3 \\times \\frac{\\sqrt{3}}{4} = \\frac{3\\sqrt{3}}{4}$ ! Cohérence totale !",
              pitfalls:
                "Ne pas vérifier que $\\frac{\\pi}{3} \\in \\left[0\\,;\\,\\frac{\\pi}{2}\\right]$ avant de transférer le résultat de $[0\\,;\\,\\pi]$ au problème géométrique."
            },
            {
              label: "5",
              points: 0.75,
              statement:
                "Démontrer que l’équation $f(x) = 1$ admet exactement deux solutions sur $[0\\,;\\,\\pi]$, dont $x = \\frac{\\pi}{2}$, et donner un encadrement d’amplitude $10^{-2}$ de l’autre solution $\\beta$.",
              decoding:
                "Application classique du corollaire du TVI sur les deux sous-intervalles de monotonie $\\left[0\\,;\\,\\frac{\\pi}{3}\\right]$ et $\\left[\\frac{\\pi}{3}\\,;\\,\\pi\\right]$, avec la subtilité que la seconde solution est exacte ($\\frac{\\pi}{2}$).",
              hint:
                "Vérifiez $f\\left(\\frac{\\pi}{2}\\right) = 1$, appliquez le corollaire du TVI sur chaque intervalle, puis calculez $f(0{,}57)$ et $f(0{,}58)$ en radians.",
              solution:
                "**1. Sur $\\left[0\\,;\\,\\frac{\\pi}{3}\\right]$ :** $f$ est continue et **strictement croissante** sur $\\left[0\\,;\\,\\frac{\\pi}{3}\\right]$, avec $f(0) = 0 < 1 < f\\left(\\frac{\\pi}{3}\\right) = \\frac{3\\sqrt{3}}{4} \\approx 1{,}299$. D’après le corollaire du TVI, l’équation $f(x) = 1$ admet une **unique solution $\\beta$** dans $\\left]0\\,;\\,\\frac{\\pi}{3}\\right[$.\n\n" +
                "**2. Sur $\\left[\\frac{\\pi}{3}\\,;\\,\\pi\\right]$ :** $f$ est continue et **strictement décroissante** sur $\\left[\\frac{\\pi}{3}\\,;\\,\\pi\\right]$, avec $f\\left(\\frac{\\pi}{3}\\right) \\approx 1{,}299 > 1 > f(\\pi) = 0$. D’après le corollaire du TVI, l’équation $f(x) = 1$ admet une **unique solution** sur $\\left]\\frac{\\pi}{3}\\,;\\,\\pi\\right[$. Or $f\\left(\\frac{\\pi}{2}\\right) = \\sin\\left(\\frac{\\pi}{2}\\right)\\left(1 + \\cos\\frac{\\pi}{2}\\right) = 1 \\times (1 + 0) = 1$ et $\\frac{\\pi}{2} \\in \\left]\\frac{\\pi}{3}\\,;\\,\\pi\\right[$, donc cette unique solution est $\\frac{\\pi}{2}$.\n\n" +
                "Au total, l’équation $f(x) = 1$ admet **exactement deux solutions** sur $[0\\,;\\,\\pi]$ : $\\beta$ et $\\frac{\\pi}{2}$.\n\n" +
                "**3. Encadrement de $\\beta$ :** à la calculatrice (en mode **radians**) :\n" +
                "$$f(0{,}57) \\approx 0{,}9939 < 1 \\qquad \\text{et} \\qquad f(0{,}58) \\approx 1{,}0064 > 1.$$\n" +
                "Comme $f$ est strictement croissante sur $[0{,}57\\,;\\,0{,}58] \\subset \\left[0\\,;\\,\\frac{\\pi}{3}\\right]$, on en déduit :\n" +
                "$$0{,}57 < \\beta < 0{,}58.$$",
              verification:
                "La valeur plus précise est $\\beta \\approx 0{,}5748\\text{ rad}$ (environ $32{,}9°$).",
              pitfalls:
                "Laisser sa calculatrice en mode **degrés** au lieu de **radians** : erreur fatale sur tous les exercices trigonométriques !"
            },
            {
              label: "6",
              points: 0.75,
              statement:
                "Calculer la valeur exacte de $J = \\int_0^{\\pi/2} f(x)\\,\\mathrm{d}x$, puis en déduire la valeur moyenne $\\mu$ de l’aire du trapèze lorsque $x$ parcourt $\\left[0\\,;\\,\\frac{\\pi}{2}\\right]$.",
              decoding:
                "Développer $f(x) = \\sin(x) + \\sin(x)\\cos(x)$ fait immédiatement apparaître une forme $u'u$ avec $u(x) = \\sin(x)$ (ou $\\frac{1}{2}\\sin(2x)$) !",
              hint:
                "Reconnaissez $\\sin(x)\\cos(x) = u'(x)u(x)$ avec $u(x) = \\sin(x)$, dont une primitive est $\\frac{1}{2}\\sin^2(x)$.",
              solution:
                "Développons l’expression de $f(x)$ :\n" +
                "$$f(x) = \\sin(x) + \\sin(x)\\cos(x).$$\n" +
                "- Une primitive de $\\sin(x)$ est $-\\cos(x)$.\n" +
                "- En posant $u(x) = \\sin(x)$, on a $u'(x) = \\cos(x)$, donc $\\sin(x)\\cos(x) = u(x)u'(x)$, dont une primitive est $\\frac{1}{2}\\sin^2(x)$.\n\n" +
                "Par conséquent :\n" +
                "$$\\begin{aligned}\n" +
                "J &= \\int_0^{\\pi/2} \\big(\\sin(x) + \\sin(x)\\cos(x)\\big)\\,\\mathrm{d}x \\\\\n" +
                "&= \\left[-\\cos(x) + \\frac{1}{2}\\sin^2(x)\\right]_0^{\\pi/2} \\\\\n" +
                "&= \\left(-0 + \\frac{1}{2} \\times 1^2\\right) - \\left(-1 + 0\\right) \\\\\n" +
                "&= \\frac{1}{2} + 1 = \\frac{3}{2}.\n" +
                "\\end{aligned}$$\n\n" +
                "**Valeur moyenne sur $\\left[0\\,;\\,\\frac{\\pi}{2}\\right]$ :**\n" +
                "$$\\mu = \\frac{1}{\\frac{\\pi}{2} - 0} \\int_0^{\\pi/2} f(x)\\,\\mathrm{d}x = \\frac{2}{\\pi} \\times \\frac{3}{2} = \\frac{3}{\\pi} \\approx 0{,}955.$$",
              verification:
                "Double contrôle avec $\\sin(x)\\cos(x) = \\frac{1}{2}\\sin(2x)$ : $\\left[-\\cos x - \\frac{1}{4}\\cos(2x)\\right]_0^{\\pi/2} = \\left(0 + \\frac{1}{4}\\right) - \\left(-1 - \\frac{1}{4}\\right) = \\frac{3}{2}$. Et $\\mu \\approx 0{,}955$ est bien compris entre $0$ et $\\frac{3\\sqrt{3}}{4} \\approx 1{,}299$ !",
              pitfalls:
                "Erreur de signe sur la primitive de $\\sin(x)$ (c’est $-\\cos(x)$, pas $+\\cos(x)$ !) ou oubli de diviser par la longueur $\\frac{\\pi}{2}$ pour la valeur moyenne."
            }
          ]
        },

        /* ---------------------------------------------------------------------
           SUJET 4 — EXERCICE 2 (5 pts)
           --------------------------------------------------------------------- */
        {
          number: 2,
          title: "Dénombrement, loi de probabilité d’un jeu équitable et répétition d’épreuves",
          points: 5,
          recommendedTime: "45 min",
          themes: ["Dénombrement", "Variables aléatoires", "Espérance & Variance", "Loi binomiale"],
          context:
            "Une urne opaque contient $10$ boules indiscernables au toucher : **$4$ boules dorées** et **$6$ boules argentées**.\n\n" +
            "Pour jouer une partie, un joueur verse une mise de $m$ € (avec $m > 0$), puis tire **simultanément** $3$ boules dans l’urne. Il reçoit ensuite une recette $R$ déterminée par le nombre $N$ de boules dorées tirées :\n" +
            "- $0$ boule dorée : $0$ € ;\n" +
            "- $1$ boule dorée : $2$ € ;\n" +
            "- $2$ boules dorées : $10$ € ;\n" +
            "- $3$ boules dorées : $30$ €.\n\n" +
            "On note $G = R - m$ le gain algébrique (positif ou négatif) du joueur à l’issue d’une partie.",
          svg: "",
          questions: [
            {
              label: "1",
              points: 1,
              statement:
                "Déterminer le nombre total de tirages simultanés possibles, puis établir la loi de probabilité de la variable aléatoire $N$ (sous forme de fractions irréductibles).",
              decoding:
                "Un tirage **simultané** de $3$ boules parmi $10$ correspond à une **combinaison** (sans ordre ni répétition) en situation d’équiprobabilité (boules indiscernables au toucher).",
              hint:
                "Le nombre de cas favorables à $\\{N = k\\}$ est $\\binom{4}{k} \\times \\binom{6}{3-k}$ pour $k \\in \\{0, 1, 2, 3\\}$. Vérifiez que la somme des probabilités vaut $1$ !",
              solution:
                "Les boules étant indiscernables au toucher, tous les tirages simultanés de $3$ boules parmi $10$ sont équiprobables. Leur nombre total est :\n" +
                "$$\\binom{10}{3} = \\frac{10 \\times 9 \\times 8}{3 \\times 2 \\times 1} = 120.$$\n\n" +
                "La variable aléatoire $N$ prend ses valeurs dans $\\{0\\,;\\,1\\,;\\,2\\,;\\,3\\}$. Pour chaque $k \\in \\{0, 1, 2, 3\\}$, on choisit $k$ boules dorées parmi $4$ et $3 - k$ boules argentées parmi $6$ :\n" +
                "- $P(N = 0) = \\frac{\\binom{4}{0}\\binom{6}{3}}{120} = \\frac{1 \\times 20}{120} = \\frac{20}{120} = \\frac{1}{6}$ ;\n" +
                "- $P(N = 1) = \\frac{\\binom{4}{1}\\binom{6}{2}}{120} = \\frac{4 \\times 15}{120} = \\frac{60}{120} = \\frac{1}{2}$ ;\n" +
                "- $P(N = 2) = \\frac{\\binom{4}{2}\\binom{6}{1}}{120} = \\frac{6 \\times 6}{120} = \\frac{36}{120} = \\frac{3}{10}$ ;\n" +
                "- $P(N = 3) = \\frac{\\binom{4}{3}\\binom{6}{0}}{120} = \\frac{4 \\times 1}{120} = \\frac{4}{120} = \\frac{1}{30}$.",
              verification:
                "Garde-fou indispensable : $\\frac{20 + 60 + 36 + 4}{120} = \\frac{120}{120} = 1$, et $\\frac{1}{6} + \\frac{1}{2} + \\frac{3}{10} + \\frac{1}{30} = \\frac{5 + 15 + 9 + 1}{30} = 1$.",
              pitfalls:
                "Utiliser à tort une loi binomiale $\\mathcal{B}(3\\,;\\,0{,}4)$ : ici le tirage est **simultané** (sans remise !), donc les tirages des $3$ boules ne sont PAS indépendants."
            },
            {
              label: "2",
              points: 1,
              statement:
                "Donner la loi de probabilité du gain algébrique $G$, calculer son espérance $E(G)$ en fonction de $m$, puis déterminer la mise $m$ pour laquelle le jeu est **équitable**.",
              decoding:
                "Un jeu est équitable lorsque l’espérance du gain algébrique est **nulle** : $E(G) = 0$, ce qui revient par linéarité à $m = E(R)$.",
              hint:
                "Calculez d’abord l’espérance de la recette $E(R)$, puis appliquez $E(G) = E(R - m) = E(R) - m$.",
              solution:
                "Les valeurs prises par $G = R - m$ et leurs probabilités respectives sont :\n" +
                "- $G = -m$ avec probabilité $\\frac{1}{6}$ ;\n" +
                "- $G = 2 - m$ avec probabilité $\\frac{1}{2}$ ;\n" +
                "- $G = 10 - m$ avec probabilité $\\frac{3}{10}$ ;\n" +
                "- $G = 30 - m$ avec probabilité $\\frac{1}{30}$.\n\n" +
                "Calculons l’espérance de la recette $R$ :\n" +
                "$$E(R) = 0 \\times \\frac{1}{6} + 2 \\times \\frac{1}{2} + 10 \\times \\frac{3}{10} + 30 \\times \\frac{1}{30} = 0 + 1 + 3 + 1 = 5.$$\n" +
                "Par linéarité de l’espérance :\n" +
                "$$E(G) = E(R - m) = E(R) - m = 5 - m.$$\n\n" +
                "Le jeu est équitable si et seulement si $E(G) = 0$, c’est-à-dire :\n" +
                "$$5 - m = 0 \\iff m = 5\\text{ €}.$$",
              verification:
                "Calcul direct de $E(G)$ pour $m = 5$ : $(-5)\\frac{1}{6} + (-3)\\frac{1}{2} + 5\\frac{3}{10} + 25\\frac{1}{30} = \\frac{-25 - 45 + 45 + 25}{30} = 0$. Exact !",
              pitfalls:
                "Oublier de retrancher la mise $m$ dans le gain algébrique, ou penser qu’un jeu est équitable lorsque $P(G > 0) = \\frac{1}{2}$ (c’est faux !)."
            },
            {
              label: "3",
              points: 1,
              statement:
                "On fixe désormais $m = 5$ €. Calculer la probabilité qu’une partie soit strictement gagnante ($G > 0$), puis calculer la variance $V(G)$ et l’écart-type $\\sigma(G)$ (valeur exacte puis arrondie à $10^{-2}$ près).",
              decoding:
                "Comme $E(G) = 0$, le calcul de la variance se simplifie directement en $V(G) = E(G^2) = \\sum x_i^2\\,P(G = x_i)$ !",
              hint:
                "Identifiez quelles valeurs de $N$ donnent $G > 0$, puis réduisez toutes les fractions au dénominateur $30$ pour calculer $V(G)$.",
              solution:
                "Pour $m = 5$ €, $G$ prend les valeurs $-5$, $-3$, $+5$ et $+25$.\n\n" +
                "**1. Probabilité d’une partie strictement gagnante :**\n" +
                "$$P(G > 0) = P(G = 5) + P(G = 25) = P(N = 2) + P(N = 3) = \\frac{3}{10} + \\frac{1}{30} = \\frac{10}{30} = \\frac{1}{3}.$$\n\n" +
                "**2. Variance et écart-type :** puisque $E(G) = 0$, on a :\n" +
                "$$\\begin{aligned}\n" +
                "V(G) &= \\sum_{i} \\big(x_i - E(G)\\big)^2\\,P(G = x_i) \\\\\n" +
                "&= (-5)^2 \\times \\frac{1}{6} + (-3)^2 \\times \\frac{1}{2} + 5^2 \\times \\frac{3}{10} + 25^2 \\times \\frac{1}{30} \\\\\n" +
                "&= \\frac{25}{6} + \\frac{9}{2} + \\frac{75}{10} + \\frac{625}{30} \\\\\n" +
                "&= \\frac{125 + 135 + 225 + 625}{30} = \\frac{1\\,110}{30} = 37.\n" +
                "\\end{aligned}$$\n\n" +
                "L’écart-type du gain vaut donc :\n" +
                "$$\\sigma(G) = \\sqrt{V(G)} = \\sqrt{37} \\approx 6{,}08\\text{ €}.$$",
              verification:
                "Note : bien que le jeu soit équitable ($E(G) = 0$), le joueur perd $2$ fois sur $3$ ($P(G < 0) = \\frac{2}{3}$), mais ses gains occasionnels ($+5$ € et $+25$ €) compensent en moyenne ses petites pertes ($-3$ € et $-5$ €) ; l’écart-type élevé ($6{,}08$ €) mesure cette volatilité.",
              pitfalls:
                "Oublier de mettre au carré les valeurs négatives ($-5$ et $-3$) ou oublier de prendre la racine carrée pour l’écart-type."
            },
            {
              label: "4",
              points: 1,
              statement:
                "Un joueur enchaîne $10$ parties indépendantes dans les mêmes conditions (avec $m = 5$ € et remise des $3$ boules dans l’urne entre chaque partie). On note $Y$ le nombre de parties strictement gagnantes. Justifier la loi de $Y$, puis calculer $P(Y = 3)$ et $P(Y \\ge 1)$ arrondies à $10^{-3}$ près.",
              decoding:
                "Répétition d’épreuves de Bernoulli indépendantes : on repasse dans le cadre exact d’une **loi binomiale** de paramètre $p = \\frac{1}{3}$ (exact, ne pas remplacer par $0{,}33$ !).",
              hint:
                "Utilisez la valeur exacte $p = \\frac{1}{3}$ et $1 - p = \\frac{2}{3}$ dans $\\binom{10}{3}\\left(\\frac{1}{3}\\right)^3\\left(\\frac{2}{3}\\right)^7$ et $1 - \\left(\\frac{2}{3}\\right)^{10}$.",
              solution:
                "Le joueur répète $n = 10$ parties **identiques et indépendantes** (puisque les boules sont remises dans l’urne entre chaque partie), chacune pouvant être modélisée par une épreuve de Bernoulli de succès « la partie est strictement gagnante » de probabilité $p = P(G > 0) = \\frac{1}{3}$.\n\n" +
                "La variable aléatoire $Y$ comptant le nombre de succès suit donc la **loi binomiale** $\\mathcal{B}\\left(10\\,;\\,\\frac{1}{3}\\right)$.\n\n" +
                "**Calcul de $P(Y = 3)$ :**\n" +
                "$$P(Y = 3) = \\binom{10}{3}\\left(\\frac{1}{3}\\right)^3\\left(\\frac{2}{3}\\right)^7 = 120 \\times \\frac{2^7}{3^{10}} = \\frac{15\\,360}{59\\,049} = \\frac{5\\,120}{19\\,683} \\approx 0{,}260.$$\n\n" +
                "**Calcul de $P(Y \\ge 1)$ :** par l’événement contraire :\n" +
                "$$P(Y \\ge 1) = 1 - P(Y = 0) = 1 - \\left(\\frac{2}{3}\\right)^{10} = 1 - \\frac{1\\,024}{59\\,049} = \\frac{58\\,025}{59\\,049} \\approx 0{,}983.$$",
              verification:
                "$E(Y) = \\frac{10}{3} \\approx 3{,}33$, donc $k = 3$ est le mode de la loi binomiale (probabilité la plus forte $\\approx 26\\,\\%$).",
              pitfalls:
                "Approximer $p = \\frac{1}{3}$ par $0{,}33$ en cours de calcul : $(0{,}67)^{10} \\approx 0{,}0182$ au lieu de $(2/3)^{10} \\approx 0{,}0173$, ce qui fausse la troisième décimale !"
            },
            {
              label: "5",
              points: 1,
              statement:
                "Combien de parties indépendantes le joueur doit-il disputer au minimum pour que la probabilité de remporter au moins une partie strictement gagnante soit supérieure ou égale à $0{,}99$ ?",
              decoding:
                "Résolution exacte par logarithme népérien avec attention particulière au signe de $\\ln\\left(\\frac{2}{3}\\right) < 0$.",
              hint:
                "Résolvez $1 - \\left(\\frac{2}{3}\\right)^n \\ge 0{,}99$.",
              solution:
                "Sur $n$ parties indépendantes, le nombre $Y_n$ de parties strictement gagnantes suit $\\mathcal{B}\\left(n\\,;\\,\\frac{1}{3}\\right)$, donc $P(Y_n \\ge 1) = 1 - \\left(\\frac{2}{3}\\right)^n$.\n\n" +
                "Résolvons pour $n \\in \\mathbb{N}^*$ :\n" +
                "$$\\begin{aligned}\n" +
                "1 - \\left(\\frac{2}{3}\\right)^n \\ge 0{,}99 &\\iff \\left(\\frac{2}{3}\\right)^n \\le 0{,}01 \\\\\n" +
                "&\\iff n\\ln\\!\\left(\\frac{2}{3}\\right) \\le \\ln(0{,}01) \\quad (\\text{croissance stricte de } \\ln) \\\\\n" +
                "&\\iff n \\ge \\frac{\\ln(0{,}01)}{\\ln(2/3)} \\quad \\left(\\text{car } \\frac{2}{3} < 1 \\implies \\ln\\!\\left(\\frac{2}{3}\\right) < 0\\right).\n" +
                "\\end{aligned}$$\n\n" +
                "Or $\\frac{\\ln(0{,}01)}{\\ln(2/3)} \\approx 11{,}36$. Comme $n$ est entier, il faut disputer au minimum **$n = 12$ parties**.",
              verification:
                "Pour $n = 11$ : $1 - (2/3)^{11} \\approx 0{,}9884 < 0{,}99$. Pour $n = 12$ : $1 - (2/3)^{12} \\approx 0{,}9923 \\ge 0{,}99$.",
              pitfalls:
                "Arrondir $11{,}36$ à $11$ au lieu de l’entier supérieur $12$, ou oublier d’inverser le sens de l’inégalité lors de la division par $\\ln(2/3) < 0$."
            }
          ]
        },

        /* ---------------------------------------------------------------------
           SUJET 4 — EXERCICE 3 (5 pts)
           --------------------------------------------------------------------- */
        {
          number: 3,
          title: "Famille paramétrée de fonctions f_k(x) = x − k ln(x) et lieu des minimums",
          points: 5,
          recommendedTime: "55 min",
          themes: ["Fonctions paramétrées", "Logarithme népérien", "TVI & Discussion", "Intégration"],
          context:
            "Pour tout réel strictement positif $k > 0$, on considère la fonction $f_k$ définie sur $]0\\,;\\,+\\infty[$ par :\n" +
            "$$f_k(x) = x - k\\ln(x),$$\n" +
            "et l’on note $\\mathcal{C}_k$ sa courbe représentative dans un repère orthonormé. La figure ci-dessous présente les courbes $\\mathcal{C}_1$, $\\mathcal{C}_e$ et $\\mathcal{C}_4$ ainsi que la courbe $\\Gamma$ décrite par leurs minimums.",
          svg:
            '<svg viewBox="0 0 540 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Famille de courbes C_k pour k = 1, e, 4 et lieu géométrique Gamma de leurs minimums">' +
            '<rect width="540" height="250" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>' +
            '<text x="20" y="24" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#1e3a8a">Famille f_k(x) = x − k ln(x) et courbe Γ : y = x(1 − ln x) des minimums</text>' +
            '<line x1="50" y1="177.5" x2="500" y2="177.5" stroke="#334155" stroke-width="1.4"/>' +
            '<line x1="50" y1="230" x2="50" y2="35" stroke="#334155" stroke-width="1.4"/>' +
            '<polygon points="500,177.5 492,174 492,181" fill="#334155"/>' +
            '<polygon points="50,35 46.5,43 53.5,43" fill="#334155"/>' +
            '<polyline fill="none" stroke="#1d4ed8" stroke-width="2" points="61.3,132.5 70.7,143.3 80.2,148.7 89.6,151.6 99.0,153.1 108.5,153.7 117.9,153.7 127.3,153.2 136.7,152.4 146.2,151.3 155.6,149.9 165.0,148.4 174.5,146.7 183.9,144.9 193.3,142.9 202.7,140.9 212.2,138.7 221.6,136.5 231.0,134.2 240.5,131.9 249.9,129.5 259.3,127.0 268.7,124.5 278.2,121.9 287.6,119.3 297.0,116.7 306.5,114.0 315.9,111.3 325.3,108.6 334.7,105.8 344.2,103.0 353.6,100.2 363.0,97.4 372.5,94.5 381.9,91.6 391.3,88.7 400.7,85.8 410.2,82.9 419.6,79.9 429.0,77.0 438.5,74.0 447.9,71.0 457.3,68.0 466.7,65.0 476.2,61.9 485.6,58.9"/>' +
            '<polyline fill="none" stroke="#047857" stroke-width="2.2" points="61.3,62.5 70.7,98.1 80.2,118.7 89.6,132.7 99.0,142.9 108.5,150.7 117.9,156.8 127.3,161.7 136.7,165.5 146.2,168.6 155.6,171.1 165.0,173.1 174.5,174.6 183.9,175.7 193.3,176.6 202.7,177.1 212.2,177.4 221.6,177.5 231.0,177.4 240.5,177.1 249.9,176.7 259.3,176.1 268.7,175.4 278.2,174.5 287.6,173.6 297.0,172.5 306.5,171.4 315.9,170.1 325.3,168.8 334.7,167.4 344.2,166.0 353.6,164.5 363.0,162.9 372.5,161.2 381.9,159.5 391.3,157.8 400.7,156.0 410.2,154.1 419.6,152.2 429.0,150.3 438.5,148.3 447.9,146.3 457.3,144.2 466.7,142.2 476.2,140.0 485.6,137.9"/>' +
            '<polyline fill="none" stroke="#b91c1c" stroke-width="2" points="70.7,64.3 80.2,96.4 89.6,118.6 99.0,135.4 108.5,148.5 117.9,159.2 127.3,168.0 136.7,175.3 146.2,181.6 155.6,186.9 165.0,191.4 174.5,195.4 183.9,198.7 193.3,201.6 202.7,204.1 212.2,206.3 221.6,208.1 231.0,209.6 240.5,210.9 249.9,211.9 259.3,212.7 268.7,213.3 278.2,213.8 287.6,214.0 297.0,214.2 306.5,214.2 315.9,214.0 325.3,213.8 334.7,213.4 344.2,213.0 353.6,212.4 363.0,211.7 372.5,211.0 381.9,210.2 391.3,209.3 400.7,208.3 410.2,207.3 419.6,206.1 429.0,205.0 438.5,203.8 447.9,202.5 457.3,201.1 466.7,199.7 476.2,198.3 485.6,196.8"/>' +
            '<polyline fill="none" stroke="#b45309" stroke-width="1.8" stroke-dasharray="6,4" points="56.3,169.7 65.7,163.3 75.1,159.3 84.6,156.6 94.0,154.9 103.4,154.0 112.9,153.8 122.3,154.0 131.7,154.7 141.1,155.9 150.6,157.4 160.0,159.2 169.4,161.3 178.9,163.8 188.3,166.4 197.7,169.4 207.1,172.5 216.6,175.9 226.0,179.5 235.4,183.2 244.9,187.2 254.3,191.3 263.7,195.6 273.1,200.0 282.6,204.6 292.0,209.3 301.4,214.2 310.9,219.2 320.3,224.3"/>' +
            '<circle cx="112.9" cy="153.8" r="4.3" fill="#0f172a"/>' +
            '<circle cx="220.9" cy="177.5" r="4.3" fill="#047857"/>' +
            '<circle cx="301.4" cy="214.2" r="4.3" fill="#b91c1c"/>' +
            '<text x="115" y="144" font-family="Georgia, serif" font-size="11.5" font-weight="bold" fill="#0f172a">A(1;1) = M₁</text>' +
            '<text x="224" y="193" font-family="Georgia, serif" font-size="11.5" font-weight="bold" fill="#047857">M_e(e ; 0)</text>' +
            '<text x="308" y="226" font-family="Georgia, serif" font-size="11.5" font-weight="bold" fill="#b91c1c">M₄</text>' +
            '<text x="450" y="55" font-family="Inter, sans-serif" font-size="11.5" font-weight="600" fill="#1d4ed8">𝒞₁ (k=1)</text>' +
            '<text x="450" y="133" font-family="Inter, sans-serif" font-size="11.5" font-weight="600" fill="#047857">𝒞_e (k=e)</text>' +
            '<text x="450" y="191" font-family="Inter, sans-serif" font-size="11.5" font-weight="600" fill="#b91c1c">𝒞₄ (k=4)</text>' +
            '<text x="328" y="232" font-family="Georgia, serif" font-size="12" font-weight="bold" fill="#b45309">Γ</text>' +
            '</svg>',
          questions: [
            {
              label: "1",
              points: 0.75,
              statement:
                "Pour tout $k > 0$, déterminer les limites de $f_k$ en $0^+$ et en $+\\infty$.",
              decoding:
                "Toujours utiliser explicitement le signe $k > 0$ en $0^+$, et factoriser par $x$ en $+\\infty$ pour lever la forme indéterminée « $+\\infty - \\infty$ » par croissances comparées.",
              hint:
                "En $+\\infty$, écrivez $f_k(x) = x\\left(1 - k\\frac{\\ln x}{x}\\right)$.",
              solution:
                "**Limite en $0^+$ :** $\\lim_{x \\to 0^+} \\ln(x) = -\\infty$. Comme $k > 0$, on a $\\lim_{x \\to 0^+} (-k\\ln x) = +\\infty$. Par somme avec $\\lim_{x \\to 0^+} x = 0$ :\n" +
                "$$\\lim_{x \\to 0^+} f_k(x) = +\\infty.$$\n\n" +
                "**Limite en $+\\infty$ :** pour tout $x > 0$, factorisons par $x$ :\n" +
                "$$f_k(x) = x\\left(1 - k\\frac{\\ln(x)}{x}\\right).$$\n" +
                "Or, par croissances comparées, $\\lim_{x \\to +\\infty} \\frac{\\ln(x)}{x} = 0$, donc $\\lim_{x \\to +\\infty} \\left(1 - k\\frac{\\ln x}{x}\\right) = 1$. Par produit avec $\\lim_{x \\to +\\infty} x = +\\infty$ :\n" +
                "$$\\lim_{x \\to +\\infty} f_k(x) = +\\infty.$$",
              verification:
                "Indépendamment de $k > 0$, toutes les courbes $\\mathcal{C}_k$ remontent vers $+\\infty$ aux deux bornes $0^+$ et $+\\infty$, comme on le voit sur la figure.",
              pitfalls:
                "Oublier de préciser $k > 0$ en $0^+$ (si $k < 0$, la limite en $0^+$ serait $-\\infty$ !)."
            },
            {
              label: "2",
              points: 0.75,
              statement:
                "Calculer $f_k'(x)$ pour tout $x > 0$, dresser le tableau de variations de $f_k$ sur $]0\\,;\\,+\\infty[$ et préciser les coordonnées exactes du point minimum $M_k$ de $\\mathcal{C}_k$.",
              decoding:
                "Mise au même dénominateur de $f_k'(x)$ pour lire instantanément son signe en fonction du seuil $x = k$.",
              hint:
                "Écrivez $f_k'(x) = \\frac{x - k}{x}$ et calculez $f_k(k)$.",
              solution:
                "Pour tout $k > 0$, $f_k$ est dérivable sur $]0\\,;\\,+\\infty[$ et, pour tout $x > 0$ :\n" +
                "$$f_k'(x) = 1 - \\frac{k}{x} = \\frac{x - k}{x}.$$\n\n" +
                "Comme $x > 0$, $f_k'(x)$ a le même signe que $x - k$ :\n" +
                "- sur $]0\\,;\\,k[$, $f_k'(x) < 0$ ($f_k$ strictement décroissante sur $]0\\,;\\,k]$) ;\n" +
                "- $f_k'(k) = 0$ ;\n" +
                "- sur $]k\\,;\\,+\\infty[$, $f_k'(x) > 0$ ($f_k$ strictement croissante sur $[k\\,;\\,+\\infty[$).\n\n" +
                "Ainsi, $f_k$ admet un minimum global atteint en $x = k$, de valeur :\n" +
                "$$m_k = f_k(k) = k - k\\ln(k) = k\\big(1 - \\ln(k)\\big).$$\n" +
                "Le point minimum de $\\mathcal{C}_k$ a donc pour coordonnées **$M_k\\big(k\\,;\\,k(1 - \\ln k)\\big)$**.",
              verification:
                "Vérification sur la figure : $M_1(1\\,;\\,1)$, $M_e(e\\,;\\,0)$, $M_4(4\\,;\\,4(1 - \\ln 4)) \\approx (4\\,;\\,-1{,}55)$.",
              pitfalls:
                "Dériver $k$ comme une variable au lieu d’une constante !"
            },
            {
              label: "3",
              points: 0.75,
              statement:
                "Montrer que lorsque $k$ parcourt $]0\\,;\\,+\\infty[$, le point $M_k$ décrit la courbe représentative $\\Gamma$ d’une fonction $\\varphi$ que l’on précisera, puis déterminer le maximum global de $\\varphi$ sur $]0\\,;\\,+\\infty[$.",
              decoding:
                "Recherche d’un **lieu géométrique** paramétré : éliminer le paramètre $k$ entre l’abscisse $x_k$ et l’ordonnée $y_k$ ! Ici, $x_k = k$, donc la substitution est immédiate.",
              hint:
                "Identifiez $\\varphi(x) = x(1 - \\ln x)$ pour $x > 0$ et calculez $\\varphi'(x)$.",
              solution:
                "Les coordonnées de $M_k$ vérifient $x_k = k$ et $y_k = k(1 - \\ln k) = x_k(1 - \\ln x_k)$.\n" +
                "Lorsque $k$ parcourt exactement $]0\\,;\\,+\\infty[$, l’abscisse $x_k = k$ parcourt exactement $]0\\,;\\,+\\infty[$. Le lieu géométrique $\\Gamma$ des points $M_k$ est donc la courbe représentative de la fonction $\\varphi$ définie sur $]0\\,;\\,+\\infty[$ par :\n" +
                "$$\\varphi(x) = x\\big(1 - \\ln(x)\\big).$$\n\n" +
                "**Maximum global de $\\varphi$ :** $\\varphi$ est dérivable sur $]0\\,;\\,+\\infty[$ et, pour tout $x > 0$ :\n" +
                "$$\\varphi'(x) = 1 \\times (1 - \\ln x) + x \\times \\left(-\\frac{1}{x}\\right) = 1 - \\ln(x) - 1 = -\\ln(x).$$\n" +
                "- Sur $]0\\,;\\,1[$, $\\ln(x) < 0$ donc $\\varphi'(x) > 0$ ($\\varphi$ strictement croissante) ;\n" +
                "- en $x = 1$, $\\varphi'(1) = 0$ ;\n" +
                "- sur $]1\\,;\\,+\\infty[$, $\\ln(x) > 0$ donc $\\varphi'(x) < 0$ ($\\varphi$ strictement décroissante).\n\n" +
                "Le maximum global de $\\varphi$ sur $]0\\,;\\,+\\infty[$ est donc atteint en $x = 1$ et vaut **$\\varphi(1) = 1$** (au point $M_1(1\\,;\\,1)$).",
              verification:
                "La dérivée de $x - x\\ln x$ est bien $1 - (\\ln x + 1) = -\\ln x$. Le résultat est très propre !",
              pitfalls:
                "Dire seulement que $M_k \\in \\Gamma$ sans préciser que $k$ parcourt *tout* $]0\\,;\\,+\\infty[$ (pour garantir que $M_k$ décrit *toute* la courbe $\\Gamma$, et pas seulement un arc)."
            },
            {
              label: "4",
              points: 1,
              statement:
                "Discuter, suivant les valeurs du paramètre $k > 0$, le nombre de solutions de l’équation $f_k(x) = 0$ dans $]0\\,;\\,+\\infty[$.",
              decoding:
                "Question phare des sujets exigeants : le nombre de racines d’une fonction qui décroît de $+\\infty$ à $m_k$ puis croît de $m_k$ à $+\\infty$ dépend **entièrement du signe du minimum $m_k = k(1 - \\ln k)$** !",
              hint:
                "Déterminez le signe de $m_k = k(1 - \\ln k)$ selon que $0 < k < e$, $k = e$ ou $k > e$, et invoquez le corollaire du TVI dans le troisième cas.",
              solution:
                "D’après la question 2, $f_k$ est continue et strictement décroissante sur $]0\\,;\\,k]$ (de $+\\infty$ à $m_k$), puis strictement croissante sur $[k\\,;\\,+\\infty[$ (de $m_k$ à $+\\infty$), où $m_k = k(1 - \\ln k)$.\n\n" +
                "Comme $k > 0$, le signe de $m_k$ est celui de $1 - \\ln(k)$, ce qui conduit à trois cas :\n\n" +
                "- **Cas 1 : $0 < k < e$.** Alors $\\ln(k) < 1$, donc $m_k > 0$. Pour tout $x > 0$, $f_k(x) \\ge m_k > 0$ : l’équation $f_k(x) = 0$ n’admet **aucune solution**.\n" +
                "- **Cas 2 : $k = e$.** Alors $m_e = e(1 - \\ln e) = 0$. Comme $f_e$ est strictement décroissante sur $]0\\,;\\,e]$ et strictement croissante sur $[e\\,;\\,+\\infty[$, elle atteint son minimum $0$ uniquement en $x = e$ : l’équation $f_e(x) = 0$ admet une **unique solution**, à savoir $x = e$.\n" +
                "- **Cas 3 : $k > e$.** Alors $\\ln(k) > 1$, donc $m_k < 0$.\n" +
                "  - Sur $]0\\,;\\,k]$, $f_k$ est continue et strictement décroissante, avec $\\lim_{0^+} f_k = +\\infty > 0 > m_k$ : par le corollaire du TVI, $f_k(x) = 0$ admet une unique solution $\\alpha_k \\in ]0\\,;\\,k[$.\n" +
                "  - Sur $[k\\,;\\,+\\infty[$, $f_k$ est continue et strictement croissante, avec $m_k < 0 < \\lim_{+\\infty} f_k = +\\infty$ : par le corollaire du TVI, $f_k(x) = 0$ admet une unique solution $\\beta_k \\in ]k\\,;\\,+\\infty[$.\n" +
                "  Ainsi, pour $k > e$, l’équation $f_k(x) = 0$ admet **exactement deux solutions** dans $]0\\,;\\,+\\infty[$.",
              verification:
                "Lecture immédiate sur la figure : $\\mathcal{C}_1$ ($k=1<e$) ne coupe pas l’axe des abscisses, $\\mathcal{C}_e$ ($k=e$) y est tangente en $x = e$, et $\\mathcal{C}_4$ ($k=4>e$) le coupe en deux points !",
              pitfalls:
                "Oublier de traiter le cas critique $k = e$ séparément, ou ne pas justifier l’unicité sur chacun des deux intervalles dans le cas $k > e$."
            },
            {
              label: "5",
              points: 0.75,
              statement:
                "Démontrer que toutes les courbes $\\mathcal{C}_k$ ($k > 0$) passent par un unique point fixe $A$ indépendant de $k$, puis déterminer l’équation réduite de la tangente $T_k$ à $\\mathcal{C}_k$ en ce point $A$.",
              decoding:
                "Pour qu’un point $(x\\,;\\,y)$ appartienne à toutes les courbes $\\mathcal{C}_k$, $f_k(x) = x - k\\ln(x)$ doit être indépendant de $k$, ce qui impose $\\ln(x) = 0$ !",
              hint:
                "Écrivez $f_{k_1}(x) = f_{k_2}(x)$ pour deux valeurs distinctes $k_1 \\neq k_2$, puis appliquez la formule de la tangente $y = f_k'(1)(x - 1) + f_k(1)$.",
              solution:
                "**1. Point fixe :** un point $M(x\\,;\\,y)$ (avec $x > 0$) appartient à toutes les courbes $\\mathcal{C}_k$ si et seulement si $x - k\\ln(x) = y$ pour tout $k > 0$, ce qui impose en particulier pour $k = 1$ et $k = 2$ :\n" +
                "$$x - \\ln(x) = x - 2\\ln(x) \\iff \\ln(x) = 0 \\iff x = 1.$$\n" +
                "Réciproquement, pour tout $k > 0$, $f_k(1) = 1 - k\\ln(1) = 1$. Toutes les courbes $\\mathcal{C}_k$ passent donc par l’unique point fixe **$A(1\\,;\\,1)$**.\n\n" +
                "**2. Tangente $T_k$ en $A(1\\,;\\,1)$ :** on a $f_k(1) = 1$ et $f_k'(1) = 1 - \\frac{k}{1} = 1 - k$. L’équation réduite de $T_k$ est :\n" +
                "$$y = f_k'(1)(x - 1) + f_k(1) = (1 - k)(x - 1) + 1 = (1 - k)x + k.$$",
              verification:
                "Pour $x = 1$, $(1 - k)\\cdot 1 + k = 1$ (la tangente passe bien par $A$), et pour $k = 1$, $T_1 : y = 1$ (tangente horizontale au minimum $M_1 = A$ !).",
              pitfalls:
                "Ne vérifier que $f_k(1) = 1$ sans démontrer l’*unicité* du point fixe."
            },
            {
              label: "6",
              points: 1,
              statement:
                "Après avoir justifié qu’une primitive de $\\ln$ sur $]0\\,;\\,+\\infty[$ est $x \\mapsto x\\ln(x) - x$, calculer la valeur exacte de $I_k = \\int_1^e f_k(x)\\,\\mathrm{d}x$, puis déterminer la valeur exacte de $k$ pour laquelle $I_k = 0$.",
              decoding:
                "Intégrale classique avec logarithme qui se simplifie merveilleusement entre $1$ et $e$ puisque $\\int_1^e \\ln(x)\\,\\mathrm{d}x = 1$ !",
              hint:
                "Dérivez $L(x) = x\\ln(x) - x$, utilisez la linéarité de l’intégrale pour $I_k = \\int_1^e x\\,\\mathrm{d}x - k\\int_1^e \\ln(x)\\,\\mathrm{d}x$.",
              solution:
                "**1. Primitive de $\\ln$ :** la fonction $L(x) = x\\ln(x) - x$ est dérivable sur $]0\\,;\\,+\\infty[$ et :\n" +
                "$$L'(x) = 1 \\times \\ln(x) + x \\times \\frac{1}{x} - 1 = \\ln(x) + 1 - 1 = \\ln(x).$$\n" +
                "$L$ est donc bien une primitive de $\\ln$ sur $]0\\,;\\,+\\infty[$.\n\n" +
                "**2. Calcul de $I_k$ :** une primitive de $f_k(x) = x - k\\ln(x)$ sur $]0\\,;\\,+\\infty[$ est $F_k(x) = \\frac{x^2}{2} - k\\big(x\\ln(x) - x\\big)$. Ainsi :\n" +
                "$$\\begin{aligned}\n" +
                "I_k &= \\left[\\frac{x^2}{2} - k\\big(x\\ln(x) - x\\big)\\right]_1^e \\\\\n" +
                "&= \\left(\\frac{e^2}{2} - k(e \\times 1 - e)\\right) - \\left(\\frac{1}{2} - k(1 \\times 0 - 1)\\right) \\\\\n" +
                "&= \\frac{e^2}{2} - \\left(\\frac{1}{2} + k\\right) \\\\\n" +
                "&= \\frac{e^2 - 1}{2} - k.\n" +
                "\\end{aligned}$$\n\n" +
                "**3. Annulation de $I_k$ :**\n" +
                "$$I_k = 0 \\iff k = \\frac{e^2 - 1}{2} \\approx 3{,}195.$$",
              verification:
                "Contrôle géométrique précieux : comme $f_k$ est continue, pour que $I_k = \\int_1^e f_k(x)\\,\\mathrm{d}x$ s’annule, $f_k$ doit impérativement prendre des valeurs négatives sur $[1\\,;\\,e]$, donc $k$ doit être strictement supérieur à $e \\approx 2{,}718$ — or $\\frac{e^2 - 1}{2} \\approx 3{,}195 > e$ ! Cohérence parfaite !",
              pitfalls:
                "Erreur de signe dans $-k(0 - 1) = +k$ à la borne inférieure $x = 1$, puis dans la soustraction $F_k(e) - F_k(1)$."
            }
          ]
        },

        /* ---------------------------------------------------------------------
           SUJET 4 — EXERCICE 4 (5 pts)
           --------------------------------------------------------------------- */
        {
          number: 4,
          title: "Géométrie 3D dynamique : point mobile M_t, deux méthodes et sphère",
          points: 5,
          recommendedTime: "55 min",
          themes: ["Droite paramétrée", "Distance minimale", "Plan orthogonal", "Sphère"],
          context:
            "Dans l’espace muni d’un repère orthonormé $(O\\,;\\,\\vec{i},\\,\\vec{j},\\,\\vec{k})$, on considère le point $A(4\\,;\\,2\\,;\\,2)$ et la droite $d$ de représentation paramétrique :\n" +
            "$$d : \\begin{cases} x = 1 + t \\\\ y = 2 - 2t \\\\ z = -1 + 2t \\end{cases}, \\quad t \\in \\mathbb{R}.$$\n" +
            "Pour tout réel $t$, on note $M_t(1 + t\\,;\\,2 - 2t\\,;\\,-1 + 2t)$ le point mobile de la droite $d$.",
          svg: "",
          questions: [
            {
              label: "1",
              points: 1,
              statement:
                "Exprimer $g(t) = AM_t^2$ en fonction de $t$. Par une méthode analytique (dérivation ou forme canonique), déterminer la valeur de $t$ minimisant la distance $AM_t$, les coordonnées du point $H$ correspondant et la distance minimale $AH$.",
              decoding:
                "Technique classique d’optimisation : la fonction racine carrée étant strictement croissante sur $[0\\,;\\,+\\infty[$, minimiser la distance $AM_t$ équivaut exactement à minimiser son carré $g(t) = AM_t^2$, qui est un simple polynôme du second degré !",
              hint:
                "Calculez $\\overrightarrow{AM_t}(t - 3\\,;\\,-2t\\,;\\,2t - 3)$, développez la somme des trois carrés et mettez sous forme canonique $9(t - 1)^2 + 9$.",
              solution:
                "Pour tout $t \\in \\mathbb{R}$, le vecteur $\\overrightarrow{AM_t}$ a pour coordonnées $\\begin{pmatrix} (1 + t) - 4 \\\\ (2 - 2t) - 2 \\\\ (-1 + 2t) - 2 \\end{pmatrix} = \\begin{pmatrix} t - 3 \\\\ -2t \\\\ 2t - 3 \\end{pmatrix}$.\n\n" +
                "Le repère étant orthonormé :\n" +
                "$$\\begin{aligned}\n" +
                "g(t) = AM_t^2 &= (t - 3)^2 + (-2t)^2 + (2t - 3)^2 \\\\\n" +
                "&= (t^2 - 6t + 9) + 4t^2 + (4t^2 - 12t + 9) \\\\\n" +
                "&= 9t^2 - 18t + 18 \\\\\n" +
                "&= 9(t - 1)^2 + 9.\n" +
                "\\end{aligned}$$\n\n" +
                "**Minimisation :** la fonction $x \\mapsto \\sqrt{x}$ étant strictement croissante sur $[0\\,;\\,+\\infty[$, $AM_t = \\sqrt{g(t)}$ est minimale au même réel $t$ que $g(t)$.\n" +
                "Comme $9(t - 1)^2 \\ge 0$ pour tout $t \\in \\mathbb{R}$ (ou via $g'(t) = 18(t - 1)$), le minimum global de $g$ est atteint uniquement pour **$t = 1$** et vaut $g(1) = 9$.\n\n" +
                "- Le point correspondant est **$H = M_1(2\\,;\\,0\\,;\\,1)$** ;\n" +
                "- la distance minimale de $A$ à la droite $d$ est **$AH = \\sqrt{9} = 3$**.",
              verification:
                "Recalcul direct de $AH$ à partir de $A(4\\,;\\,2\\,;\\,2)$ et $H(2\\,;\\,0\\,;\\,1)$ : $AH = \\sqrt{(-2)^2 + (-2)^2 + (-1)^2} = \\sqrt{9} = 3$.",
              pitfalls:
                "Répondre que la distance minimale vaut $9$ en oubliant de prendre la racine carrée de $AM_t^2$ !"
            },
            {
              label: "2",
              points: 1,
              statement:
                "Retrouver les coordonnées du point $H$ par une seconde méthode, purement géométrique, en utilisant le projeté orthogonal de $A$ sur la droite $d$.",
              decoding:
                "La distance d’un point $A$ à une droite $d$ est réalisée au **projeté orthogonal** $H$ de $A$ sur $d$, caractérisé par $H \\in d$ et $\\overrightarrow{AH} \\cdot \\vec{u} = 0$ où $\\vec{u}$ est un vecteur directeur de $d$.",
              hint:
                "Identifiez $\\vec{u}(1\\,;\\,-2\\,;\\,2)$ et résolvez $\\overrightarrow{AM_t} \\cdot \\vec{u} = 0$.",
              solution:
                "Un vecteur directeur de la droite $d$ est $\\vec{u}\\begin{pmatrix} 1 \\\\ -2 \\\\ 2 \\end{pmatrix}$.\n\n" +
                "Le point $H$ de $d$ minimisant la distance à $A$ est le **projeté orthogonal** de $A$ sur $d$, c’est-à-dire l’unique point $M_t \\in d$ tel que $\\overrightarrow{AM_t} \\perp \\vec{u}$ :\n" +
                "$$\\begin{aligned}\n" +
                "\\overrightarrow{AM_t} \\cdot \\vec{u} = 0 &\\iff 1(t - 3) + (-2)(-2t) + 2(2t - 3) = 0 \\\\\n" +
                "&\\iff t - 3 + 4t + 4t - 6 = 0 \\\\\n" +
                "&\\iff 9t - 9 = 0 \\iff t = 1.\n" +
                "\\end{aligned}$$\n\n" +
                "En reportant $t = 1$ dans la représentation paramétrique de $d$, on retrouve bien **$H(2\\,;\\,0\\,;\\,1)$**.",
              verification:
                "Notons le lien magnifique entre les deux méthodes : $\\frac{1}{2}g'(t) = 9t - 9 = \\overrightarrow{AM_t} \\cdot \\vec{u}$ ! Annuler la dérivée de $AM_t^2$ revient *exactement* à écrire l’orthogonalité $\\overrightarrow{AM_t} \\cdot \\vec{u} = 0$.",
              pitfalls:
                "Confondre les coordonnées d’un point de la droite $(1\\,;\\,2\\,;\\,-1)$ avec celles du vecteur directeur $(1\\,;\\,-2\\,;\\,2)$."
            },
            {
              label: "3",
              points: 1,
              statement:
                "Déterminer une équation cartésienne du plan $\\mathcal{P}$ orthogonal à la droite $d$ et passant par le point $A$, puis vérifier que $H$ est bien le point d’intersection de $d$ et $\\mathcal{P}$.",
              decoding:
                "Un plan orthogonal à une droite $d$ admet tout vecteur directeur de $d$ comme **vecteur normal**.",
              hint:
                "Utilisez le vecteur normal $\\vec{u}(1\\,;\\,-2\\,;\\,2)$ et le point $A(4\\,;\\,2\\,;\\,2)$.",
              solution:
                "Le plan $\\mathcal{P}$ étant orthogonal à la droite $d$, le vecteur directeur $\\vec{u}(1\\,;\\,-2\\,;\\,2)$ de $d$ est un vecteur normal à $\\mathcal{P}$.\n" +
                "Une équation cartésienne de $\\mathcal{P}$ est donc de la forme $x - 2y + 2z + d_0 = 0$.\n\n" +
                "Or $A(4\\,;\\,2\\,;\\,2) \\in \\mathcal{P}$, d’où :\n" +
                "$$4 - 2(2) + 2(2) + d_0 = 0 \\iff 4 + d_0 = 0 \\iff d_0 = -4.$$\n" +
                "Une équation cartésienne de $\\mathcal{P}$ est donc :\n" +
                "$$\\mathcal{P} : x - 2y + 2z - 4 = 0.$$\n\n" +
                "**Vérification de $H = d \\cap \\mathcal{P}$ :** on sait déjà que $H = M_1 \\in d$. De plus, les coordonnées de $H(2\\,;\\,0\\,;\\,1)$ vérifient :\n" +
                "$$2 - 2(0) + 2(1) - 4 = 0 \\implies H \\in \\mathcal{P}.$$\n" +
                "La droite $d$ étant orthogonale à $\\mathcal{P}$ (donc sécante en un unique point), $H$ est bien l’unique point d’intersection de $d$ et $\\mathcal{P}$.",
              verification:
                "On pourrait aussi résoudre directement $(1+t) - 2(2-2t) + 2(-1+2t) - 4 = 0 \\iff 9t - 9 = 0 \\iff t = 1$ (troisième méthode pour trouver $H$ !).",
              pitfalls:
                "Ne pas justifier l’unicité du point d’intersection ($d$ non parallèle à $\\mathcal{P}$ car $d \\perp \\mathcal{P}$)."
            },
            {
              label: "4",
              points: 1,
              statement:
                "On note $B(1\\,;\\,2\\,;\\,-1)$ et $\\mathcal{S}$ la sphère de centre $A$ passant par $B$. Vérifier que $B \\in d$, calculer le rayon exact $R$ de la sphère $\\mathcal{S}$ et donner une équation cartésienne de $\\mathcal{S}$, puis déterminer les coordonnées du second point d’intersection $C$ de la droite $d$ et de la sphère $\\mathcal{S}$.",
              decoding:
                "Un point $M_t$ de $d$ appartient à la sphère $\\mathcal{S}(A, R)$ si et seulement si $AM_t^2 = R^2$ : réutilisez immédiatement l’expression $AM_t^2 = 9(t - 1)^2 + 9$ de la question 1 !",
              hint:
                "$B$ correspond à $t = 0$ sur $d$. Calculez $R^2 = g(0) = 18$, puis résolvez $9(t - 1)^2 + 9 = 18$.",
              solution:
                "**1. Appartenance de $B$ à $d$ :** pour $t = 0$ dans la représentation paramétrique de $d$, on obtient $M_0(1\\,;\\,2\\,;\\,-1) = B$, donc $B \\in d$.\n\n" +
                "**2. Rayon et équation de $\\mathcal{S}$ :** d’après la question 1, $R^2 = AB^2 = g(0) = 18$, donc le rayon exact est :\n" +
                "$$R = \\sqrt{18} = 3\\sqrt{2}.$$\n" +
                "Une équation cartésienne de la sphère $\\mathcal{S}$ de centre $A(4\\,;\\,2\\,;\\,2)$ et de rayon $3\\sqrt{2}$ est :\n" +
                "$$(x - 4)^2 + (y - 2)^2 + (z - 2)^2 = 18.$$\n\n" +
                "**3. Intersection $\\mathcal{S} \\cap d$ :** un point $M_t \\in d$ appartient à $\\mathcal{S}$ si et seulement si $AM_t^2 = R^2 = 18$, soit :\n" +
                "$$\\begin{aligned}\n" +
                "9(t - 1)^2 + 9 = 18 &\\iff 9(t - 1)^2 = 9 \\\\\n" +
                "&\\iff (t - 1)^2 = 1 \\\\\n" +
                "&\\iff t - 1 = -1 \\text{ ou } t - 1 = 1 \\\\\n" +
                "&\\iff t = 0 \\text{ ou } t = 2.\n" +
                "\\end{aligned}$$\n" +
                "La valeur $t = 0$ redonne le point $B$ ; la valeur $t = 2$ fournit le second point d’intersection :\n" +
                "$$C = M_2\\big(1 + 2\\,;\\,2 - 4\\,;\\,-1 + 4\\big) = C(3\\,;\\,-2\\,;\\,3).$$",
              verification:
                "Vérification dans l’équation de $\\mathcal{S}$ : $(3 - 4)^2 + (-2 - 2)^2 + (3 - 2)^2 = 1 + 16 + 1 = 18 = R^2$. Exact !",
              pitfalls:
                "Dans $(t - 1)^2 = 1$, oublier la racine négative $t - 1 = -1$ (ou oublier que $R^2 = 18$, et écrire $R = 18$ dans l’équation de la sphère)."
            },
            {
              label: "5",
              points: 1,
              statement:
                "Vérifier que $H$ est le milieu du segment $[BC]$, puis déterminer la nature exacte du triangle $ABC$ et calculer son aire.",
              decoding:
                "Synthèse géométrique finale : $AB = AC = R$ (triangle isocèle en $A$) ; reste à tester le produit scalaire $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$ (ou Pythagore) pour révéler l’angle droit en $A$ !",
              hint:
                "Calculez les coordonnées du milieu de $[BC]$, puis $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$.",
              solution:
                "**1. Milieu de $[BC]$ :** avec $B(1\\,;\\,2\\,;\\,-1)$ et $C(3\\,;\\,-2\\,;\\,3)$ :\n" +
                "$$\\left(\\frac{1 + 3}{2}\\,;\\,\\frac{2 + (-2)}{2}\\,;\\,\\frac{-1 + 3}{2}\\right) = (2\\,;\\,0\\,;\\,1) = H.$$\n" +
                "$H$ est donc bien le milieu de $[BC]$ (ce qui s’explique aussi géométriquement : dans le triangle $ABC$ isocèle en $A$, le pied $H$ de la hauteur issue de $A$ est le milieu de la base $[BC]$).\n\n" +
                "**2. Nature exacte du triangle $ABC$ :**\n" +
                "- Comme $B$ et $C$ appartiennent à la sphère $\\mathcal{S}$ de centre $A$ et de rayon $R = 3\\sqrt{2}$, on a déjà $AB = AC = 3\\sqrt{2}$ ($ABC$ est isocèle en $A$).\n" +
                "- Calculons le produit scalaire $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$ avec $\\overrightarrow{AB}(-3\\,;\\,0\\,;\\,-3)$ et $\\overrightarrow{AC}(-1\\,;\\,-4\\,;\\,1)$ :\n" +
                "$$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = (-3)(-1) + 0(-4) + (-3)(1) = 3 + 0 - 3 = 0.$$\n" +
                "Les droites $(AB)$ et $(AC)$ sont donc perpendiculaires : le triangle $ABC$ est **rectangle et isocèle en $A$** !\n\n" +
                "**3. Aire de $ABC$ :**\n" +
                "$$\\mathcal{A}_{ABC} = \\frac{AB \\times AC}{2} = \\frac{3\\sqrt{2} \\times 3\\sqrt{2}}{2} = \\frac{18}{2} = 9 \\text{ unités d’aire.}$$",
              verification:
                "Deuxième calcul de l’aire via la base $BC$ et la hauteur $AH = 3$ : $\\overrightarrow{BC}(2\\,;\\,-4\\,;\\,4) \\implies BC = \\sqrt{4 + 16 + 16} = 6$, d’où $\\mathcal{A}_{ABC} = \\frac{BC \\times AH}{2} = \\frac{6 \\times 3}{2} = 9$ ! Et $BC^2 = 36 = 18 + 18 = AB^2 + AC^2$ !",
              pitfalls:
                "S’arrêter à « triangle isocèle » sans tester le produit scalaire $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$ (la mention « nature *exacte* » dans un énoncé de Bac signale presque toujours une double propriété comme « rectangle isocèle » ou « équilatéral » !)."
            }
          ]
        }
      ]
    }
  );
})();
