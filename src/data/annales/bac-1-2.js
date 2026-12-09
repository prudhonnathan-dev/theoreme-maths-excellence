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
       SUJET 1 : MÉTROPOLE · JOUR 1 (SPÉCIALITÉ MATHÉMATIQUES)
       ========================================================================= */
    {
      id: "bac-metropole-j1",
      exam: "bac",
      track: "Spécialité Mathématiques",
      title: "Baccalauréat Spécialité — Métropole · Jour 1 (Sujet Complet)",
      session: "Session Juin · Métropole Jour 1 (Sujet Type Officiel)",
      durationMinutes: 240,
      totalPoints: 20,
      difficulty: "Standard Bac · Exigeant",
      themes: [
        "Probabilités conditionnelles",
        "Loi binomiale & Bienaymé-Tchebychev",
        "Suites homographiques & Python",
        "Géométrie dans l’espace",
        "Équations différentielles, Convexité & IPP"
      ],
      overview:
        "Ce sujet complet de 4 heures reproduit fidèlement l’architecture d’un sujet officiel de Métropole Jour 1 : quatre exercices indépendants de 5 points chacun couvrant l’intégralité des grands piliers du programme de Terminale Spécialité (probabilités et concentration, suites numériques et algorithmique Python, géométrie analytique dans l’espace, analyse complète avec équation différentielle, TVI, convexité et intégration par parties).\n\n" +
        "**Stratégie de l’Agrégé pour viser 18–20/20 :** consacrez 10 minutes initiales à la lecture intégrale du sujet pour repérer les questions « cadeaux » et vérifier les liens entre questions. Allouez environ 50 minutes par exercice afin de conserver 25 à 30 minutes finales pour relire vos calculs (vérifier les équations de plans en injectant les sommets, contrôler les dérivées et primitives en redérivant, vérifier la cohérence des signes et des arrondis). Chaque théorème invoqué (probabilités totales, récurrence, convergence monotone, TVI, IPP) doit être précédé de ses hypothèses explicites.",
      exercises: [
        /* ---------------------------------------------------------------------
           SUJET 1 — EXERCICE 1 (5 pts)
           --------------------------------------------------------------------- */
        {
          number: 1,
          title: "Probabilités conditionnelles, loi binomiale et inégalité de concentration",
          points: 5,
          recommendedTime: "50 min",
          themes: ["Probabilités conditionnelles", "Loi binomiale", "Bienaymé-Tchebychev"],
          context:
            "Un laboratoire pharmaceutique produit des capteurs glycémiques sur deux chaînes automatisées $A$ et $B$ :\n" +
            "- la chaîne $A$ assure $60\\,\\%$ de la production totale et la chaîne $B$ assure les $40\\,\\%$ restants ;\n" +
            "- un contrôle qualité montre que $2\\,\\%$ des capteurs issus de la chaîne $A$ présentent un défaut, contre $5\\,\\%$ pour ceux issus de la chaîne $B$.\n\n" +
            "**Partie A — Contrôle unitaire.** On prélève un capteur au hasard dans la production. On note $A$ l’événement « le capteur provient de la chaîne $A$ » (son événement contraire $\\overline{A}$ correspond donc à la chaîne $B$) et $D$ l’événement « le capteur présente un défaut ».\n\n" +
            "**Partie B — Contrôle par lots.** La production étant suffisamment importante, le prélèvement successif de $n$ capteurs est assimilé à un tirage avec remise. On note $X$ la variable aléatoire égale au nombre de capteurs défectueux dans un lot de $n$ capteurs.\n\n" +
            "**Partie C — Estimation de la fréquence de défauts.** Pour un échantillon de $n$ capteurs ($n \\ge 1$), on note $X_n$ le nombre de capteurs défectueux et $F_n = \\frac{X_n}{n}$ la fréquence empirique de défauts.",
          svg:
            '<svg viewBox="0 0 540 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Arbre pondéré des probabilités de défaut selon les chaînes A et B">' +
            '<rect width="540" height="230" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>' +
            '<text x="20" y="24" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#1e3a8a">Arbre pondéré — Contrôle qualité des capteurs</text>' +
            '<circle cx="48" cy="126" r="5" fill="#1d4ed8"/>' +
            '<line x1="53" y1="123" x2="195" y2="76" stroke="#334155" stroke-width="1.8"/>' +
            '<line x1="53" y1="129" x2="195" y2="176" stroke="#334155" stroke-width="1.8"/>' +
            '<text x="112" y="88" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="#1d4ed8">0,60</text>' +
            '<text x="112" y="172" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="#1d4ed8">0,40</text>' +
            '<circle cx="212" cy="74" r="15" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.6"/>' +
            '<text x="212" y="79" text-anchor="middle" font-family="Georgia, serif" font-size="14" font-weight="bold" fill="#0f172a">A</text>' +
            '<circle cx="212" cy="178" r="15" fill="#f8fafc" stroke="#475569" stroke-width="1.6"/>' +
            '<text x="212" y="184" text-anchor="middle" font-family="Georgia, serif" font-size="14" font-weight="bold" fill="#0f172a">Ā</text>' +
            '<line x1="227" y1="69" x2="380" y2="48" stroke="#334155" stroke-width="1.6"/>' +
            '<line x1="227" y1="79" x2="380" y2="100" stroke="#334155" stroke-width="1.6"/>' +
            '<line x1="227" y1="173" x2="380" y2="152" stroke="#334155" stroke-width="1.6"/>' +
            '<line x1="227" y1="183" x2="380" y2="204" stroke="#334155" stroke-width="1.6"/>' +
            '<text x="295" y="51" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="#b91c1c">0,02</text>' +
            '<text x="295" y="102" font-family="Inter, sans-serif" font-size="12" fill="#047857">0,98</text>' +
            '<text x="295" y="155" font-family="Inter, sans-serif" font-size="12" font-weight="600" fill="#b91c1c">0,05</text>' +
            '<text x="295" y="206" font-family="Inter, sans-serif" font-size="12" fill="#047857">0,95</text>' +
            '<circle cx="398" cy="48" r="14" fill="#fef2f2" stroke="#b91c1c" stroke-width="1.4"/>' +
            '<text x="398" y="53" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#b91c1c">D</text>' +
            '<circle cx="398" cy="100" r="14" fill="#f2fbf7" stroke="#047857" stroke-width="1.4"/>' +
            '<text x="398" y="105" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#047857">D̄</text>' +
            '<circle cx="398" cy="152" r="14" fill="#fef2f2" stroke="#b91c1c" stroke-width="1.4"/>' +
            '<text x="398" y="157" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#b91c1c">D</text>' +
            '<circle cx="398" cy="204" r="14" fill="#f2fbf7" stroke="#047857" stroke-width="1.4"/>' +
            '<text x="398" y="209" text-anchor="middle" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#047857">D̄</text>' +
            '<text x="424" y="52" font-family="Inter, sans-serif" font-size="11.5" fill="#334155">P(A ∩ D) = 0,012</text>' +
            '<text x="424" y="104" font-family="Inter, sans-serif" font-size="11.5" fill="#64748b">P(A ∩ D̄) = 0,588</text>' +
            '<text x="424" y="156" font-family="Inter, sans-serif" font-size="11.5" fill="#334155">P(Ā ∩ D) = 0,020</text>' +
            '<text x="424" y="208" font-family="Inter, sans-serif" font-size="11.5" fill="#64748b">P(Ā ∩ D̄) = 0,380</text>' +
            '</svg>',
          questions: [
            {
              label: "1.a",
              points: 0.75,
              statement:
                "Traduire les données de l’énoncé en termes de probabilités, justifier la pondération de l’arbre ci-dessus, puis calculer $P(A \\cap D)$.",
              decoding:
                "Le jury vérifie que vous distinguez sans ambiguïté une probabilité marginale ($P(A)$), une probabilité conditionnelle ($P_A(D)$) et une probabilité d’intersection ($P(A \\cap D)$). Le mot « parmi » ou « issus de » signale systématiquement un conditionnement.",
              hint:
                "Écrivez $P(A)$, $P(\\overline{A})$, $P_A(D)$ et $P_{\\overline{A}}(D)$, complétez par $P_A(\\overline{D}) = 1 - P_A(D)$, puis appliquez $P(A \\cap D) = P(A) \\times P_A(D)$.",
              solution:
                "D’après l’énoncé :\n" +
                "- $P(A) = 0{,}60$, donc $P(\\overline{A}) = 1 - P(A) = 0{,}40$ ;\n" +
                "- $P_A(D) = 0{,}02$, donc $P_A(\\overline{D}) = 1 - 0{,}02 = 0{,}98$ ;\n" +
                "- $P_{\\overline{A}}(D) = 0{,}05$, donc $P_{\\overline{A}}(\\overline{D}) = 1 - 0{,}05 = 0{,}95$.\n\n" +
                "Ces valeurs justifient intégralement les poids portés sur l’arbre (la somme des probabilités issues de chaque nœud vaut bien $1$).\n\n" +
                "Par définition de la probabilité conditionnelle :\n" +
                "$$P(A \\cap D) = P(A) \\times P_A(D) = 0{,}60 \\times 0{,}02 = 0{,}012.$$",
              verification:
                "Somme des 4 feuilles de l’arbre : $0{,}012 + 0{,}588 + 0{,}020 + 0{,}380 = 1{,}000$. Tout est cohérent.",
              pitfalls:
                "Confondre $P_A(D) = 0{,}02$ avec $P(A \\cap D)$ est l’erreur la plus sanctionnée en probabilités : « $2\\,\\%$ des capteurs issus de $A$ » est une probabilité conditionnelle sachant $A$, jamais une intersection."
            },
            {
              label: "1.b",
              points: 0.75,
              statement:
                "Démontrer que la probabilité qu’un capteur prélevé au hasard présente un défaut est égale à $0{,}032$.",
              decoding:
                "C’est l’application canonique de la **formule des probabilités totales**. Le jury attend impérativement la mention explicite du **système complet d’événements** (ou partition de l’univers) $\\{A, \\overline{A}\\}$.",
              hint:
                "Citez la partition $\\{A, \\overline{A}\\}$, puis écrivez $P(D) = P(A \\cap D) + P(\\overline{A} \\cap D)$.",
              solution:
                "Les événements $A$ et $\\overline{A}$ forment une partition de l’univers (un système complet d’événements). D’après la formule des probabilités totales :\n" +
                "$$\\begin{aligned}\n" +
                "P(D) &= P(A \\cap D) + P(\\overline{A} \\cap D) \\\\\n" +
                "&= P(A)\\,P_A(D) + P(\\overline{A})\\,P_{\\overline{A}}(D) \\\\\n" +
                "&= 0{,}60 \\times 0{,}02 + 0{,}40 \\times 0{,}05 \\\\\n" +
                "&= 0{,}012 + 0{,}020 = 0{,}032.\n" +
                "\\end{aligned}$$\n" +
                "Ainsi, $3{,}2\\,\\%$ des capteurs de la production globale présentent un défaut.",
              verification:
                "$P(D) = 0{,}032$ est bien un barycentre pondéré entre $0{,}02$ (chaîne $A$) et $0{,}05$ (chaîne $B$), plus proche de $0{,}02$ puisque $A$ produit $60\\,\\% > 50\\,\\%$.",
              pitfalls:
                "Omettre de citer la partition $\\{A, \\overline{A}\\}$ ou la formule des probabilités totales fait perdre le quart de point de rigueur rédactionnelle."
            },
            {
              label: "1.c",
              points: 0.75,
              statement:
                "Un capteur prélevé au hasard présente un défaut. Quelle est la probabilité qu’il provienne de la chaîne $A$ ? Donner la valeur exacte sous forme décimale et interpréter ce résultat.",
              decoding:
                "Question classique d’**inversion du conditionnement** (formule de Bayes) : on sait que $D$ est réalisé et on cherche $P_D(A)$.",
              hint:
                "Utilisez la définition $P_D(A) = \\frac{P(A \\cap D)}{P(D)}$ avec les deux valeurs exactes déjà calculées.",
              solution:
                "On cherche la probabilité conditionnelle $P_D(A)$. Comme $P(D) = 0{,}032 \\neq 0$ :\n" +
                "$$P_D(A) = \\frac{P(A \\cap D)}{P(D)} = \\frac{0{,}012}{0{,}032} = \\frac{12}{32} = \\frac{3}{8} = 0{,}375.$$\n" +
                "**Interprétation :** sachant qu’un capteur est défectueux, la probabilité qu’il provienne de la chaîne $A$ est de $37{,}5\\,\\%$ (contre $62{,}5\\,\\%$ pour la chaîne $B$). Bien que la chaîne $B$ produise moins de capteurs, son taux de défaut $2{,}5$ fois plus élevé fait qu’elle est majoritairement responsable des défauts observés.",
              verification:
                "On vérifie $P_D(A) + P_D(\\overline{A}) = \\frac{0{,}012}{0{,}032} + \\frac{0{,}020}{0{,}032} = \\frac{3}{8} + \\frac{5}{8} = 1$.",
              pitfalls:
                "Ne jamais répondre $P_A(D) = 0{,}02$ ni confondre $P_D(A)$ avec $P(A \\cap D) = 0{,}012$. Vérifier également que le quotient tombe juste ($0{,}375$ est exact, donc pas de signe $\\approx$)."
            },
            {
              label: "2.a",
              points: 0.75,
              statement:
                "Dans cette question, on prélève un lot de $n = 25$ capteurs. Justifier rigoureusement la loi de probabilité suivie par $X$, calculer son espérance $E(X)$, puis déterminer $P(X \\ge 1)$ arrondie à $10^{-3}$ près.",
              decoding:
                "Le jury exige les **quatre éléments justificatifs** d’une loi binomiale : répétition de $n$ épreuves de Bernoulli, identiques, indépendantes (tirage assimilé à un tirage avec remise), et définition explicite du succès et de sa probabilité $p$.",
              hint:
                "Utilisez l’événement contraire pour calculer $P(X \\ge 1) = 1 - P(X = 0)$.",
              solution:
                "Le prélèvement d’un lot de $25$ capteurs consiste à répéter $n = 25$ fois, de manière **identique et indépendante** (tirage assimilé à un tirage avec remise), une même épreuve de Bernoulli à deux issues :\n" +
                "- le succès $D$ : « le capteur est défectueux », de probabilité $p = P(D) = 0{,}032$ ;\n" +
                "- l’échec $\\overline{D}$, de probabilité $1 - p = 0{,}968$.\n\n" +
                "La variable aléatoire $X$ compte le nombre de succès obtenus ; elle suit donc la **loi binomiale** $\\mathcal{B}(25\\,;\\,0{,}032)$.\n\n" +
                "**Espérance :**\n" +
                "$$E(X) = np = 25 \\times 0{,}032 = 0{,}8.$$\n" +
                "En moyenne, un lot de $25$ capteurs contient $0{,}8$ capteur défectueux.\n\n" +
                "**Calcul de $P(X \\ge 1)$ :** en passant par l’événement contraire $\\{X = 0\\}$ :\n" +
                "$$\\begin{aligned}\n" +
                "P(X \\ge 1) &= 1 - P(X = 0) \\\\\n" +
                "&= 1 - \\binom{25}{0}(0{,}032)^0(0{,}968)^{25} \\\\\n" +
                "&= 1 - 0{,}968^{25} \\approx 1 - 0{,}4435 \\approx 0{,}557.\n" +
                "\\end{aligned}$$\n" +
                "À $10^{-3}$ près, $P(X \\ge 1) \\approx 0{,}557$.",
              verification:
                "Avec $E(X) = 0{,}8$, l’approximation de Poisson donne $1 - e^{-0{,}8} \\approx 0{,}551$, très proche de $0{,}5565$ : l’ordre de grandeur est confirmé.",
              pitfalls:
                "Oublier de justifier l’indépendance (mentionner le tirage avec remise) ou arrondir $0{,}556509\\dots$ à $0{,}556$ au lieu de $0{,}557$."
            },
            {
              label: "2.b",
              points: 1,
              statement:
                "Déterminer, par une méthode algébrique utilisant le logarithme népérien, le plus petit entier naturel $n$ tel que la probabilité qu’un lot de $n$ capteurs contienne au moins un capteur défectueux soit supérieure ou égale à $0{,}95$.",
              decoding:
                "Résolution d’une inéquation exponentielle discrète $1 - q^n \\ge 0{,}95$. Le point de vigilance absolu du jury est le **changement de sens de l’inégalité** lors de la division par $\\ln(0{,}968) < 0$.",
              hint:
                "Isolez $0{,}968^n$, appliquez la fonction $\\ln$ (strictement croissante sur $]0\\,;\\,+\\infty[$), puis divisez par $\\ln(0{,}968)$ en justifiant son signe négatif.",
              solution:
                "Pour un lot de $n$ capteurs, $X_n \\sim \\mathcal{B}(n\\,;\\,0{,}032)$, donc $P(X_n \\ge 1) = 1 - P(X_n = 0) = 1 - 0{,}968^n$.\n\n" +
                "On résout l’inéquation d’inconnue $n \\in \\mathbb{N}$ :\n" +
                "$$\\begin{aligned}\n" +
                "1 - 0{,}968^n \\ge 0{,}95 &\\iff 0{,}968^n \\le 0{,}05 \\\\\n" +
                "&\\iff \\ln\\left(0{,}968^n\\right) \\le \\ln(0{,}05) \\quad (\\text{car } \\ln \\text{ est strictement croissante sur } ]0\\,;\\,+\\infty[) \\\\\n" +
                "&\\iff n\\ln(0{,}968) \\le \\ln(0{,}05) \\\\\n" +
                "&\\iff n \\ge \\frac{\\ln(0{,}05)}{\\ln(0{,}968)} \\quad (\\text{car } 0{,}968 < 1 \\implies \\ln(0{,}968) < 0).\n" +
                "\\end{aligned}$$\n" +
                "Or :\n" +
                "$$\\frac{\\ln(0{,}05)}{\\ln(0{,}968)} \\approx 92{,}11.$$\n" +
                "Comme $n$ est un entier naturel, le plus petit entier vérifiant cette condition est **$n = 93$**.",
              verification:
                "Contrôle direct : pour $n = 92$, $1 - 0{,}968^{92} \\approx 0{,}9498 < 0{,}95$ ; pour $n = 93$, $1 - 0{,}968^{93} \\approx 0{,}9514 \\ge 0{,}95$.",
              pitfalls:
                "Ne pas changer le sens de l’inégalité en divisant par $\\ln(0{,}968) < 0$, ou arrondir $92{,}11$ à l’entier le plus proche ($92$) au lieu de l’entier supérieur ($93$)."
            },
            {
              label: "3",
              points: 1,
              statement:
                "Calculer l’espérance $E(F_n)$ et la variance $V(F_n)$ de la fréquence empirique $F_n = \\frac{X_n}{n}$. À l’aide de l’inégalité de Bienaymé-Tchebychev (inégalité de concentration), déterminer une taille minimale $n$ d’échantillon garantissant que $P\\left(|F_n - 0{,}032| < 0{,}01\\right) \\ge 0{,}95$.",
              decoding:
                "Compétence centrale du programme de Terminale Spécialité : passage de la variance de $X_n$ à celle de $F_n$ (attention au carré $\\frac{1}{n^2}$ !), application de l’inégalité de concentration avec $\\delta = 0{,}01$, puis passage à l’événement complémentaire.",
              hint:
                "Rappelez $V(aX) = a^2 V(X)$, puis écrivez $P(|F_n - p| < \\delta) = 1 - P(|F_n - p| \\ge \\delta) \\ge 1 - \\frac{V(F_n)}{\\delta^2}$.",
              solution:
                "Comme $X_n \\sim \\mathcal{B}(n\\,;\\,p)$ avec $p = 0{,}032$, on a $E(X_n) = np$ et $V(X_n) = np(1 - p)$. Par linéarité de l’espérance et propriété de la variance ($V(aX) = a^2 V(X)$) :\n" +
                "$$E(F_n) = \\frac{1}{n}E(X_n) = p = 0{,}032,$$\n" +
                "$$V(F_n) = \\frac{1}{n^2}V(X_n) = \\frac{p(1 - p)}{n} = \\frac{0{,}032 \\times 0{,}968}{n} = \\frac{0{,}030976}{n}.$$\n\n" +
                "D’après l’inégalité de Bienaymé-Tchebychev appliquée à $F_n$ pour $\\delta = 0{,}01 > 0$ :\n" +
                "$$P\\left(|F_n - 0{,}032| \\ge 0{,}01\\right) \\le \\frac{V(F_n)}{(0{,}01)^2} = \\frac{0{,}030976}{10^{-4}\\,n} = \\frac{309{,}76}{n}.$$\n\n" +
                "Par passage à l’événement contraire :\n" +
                "$$P\\left(|F_n - 0{,}032| < 0{,}01\\right) = 1 - P\\left(|F_n - 0{,}032| \\ge 0{,}01\\right) \\ge 1 - \\frac{309{,}76}{n}.$$\n\n" +
                "Pour garantir $P\\left(|F_n - 0{,}032| < 0{,}01\\right) \\ge 0{,}95$, il suffit que :\n" +
                "$$1 - \\frac{309{,}76}{n} \\ge 0{,}95 \\iff \\frac{309{,}76}{n} \\le 0{,}05 \\iff n \\ge \\frac{309{,}76}{0{,}05} = 6195{,}2.$$\n" +
                "Il suffit donc de prélever au moins **$n = 6\\,196$ capteurs**.",
              verification:
                "Note de l’Agrégé : si l’on avait majoré $p(1-p)$ par $\\frac{1}{4}$ sans utiliser la valeur connue de $p$, on aurait obtenu $n \\ge \\frac{1}{4 \\times 10^{-4} \\times 0{,}05} = 50\\,000$ : connaître $p = 0{,}032$ divise donc l’effectif suffisant par plus de $8$.",
              pitfalls:
                "Écrire $V(F_n) = \\frac{V(X_n)}{n}$ (oubli du carré sur $\\frac{1}{n}$) ou confondre le sens des inégalités entre $|F_n - p| \\ge \\delta$ et $|F_n - p| < \\delta$."
            }
          ]
        },

        /* ---------------------------------------------------------------------
           SUJET 1 — EXERCICE 2 (5 pts)
           --------------------------------------------------------------------- */
        {
          number: 2,
          title: "Suites numériques, suite homographique et algorithme de seuil",
          points: 5,
          recommendedTime: "50 min",
          themes: ["Suites numériques", "Récurrence", "Suite géométrique auxiliaire", "Python"],
          context:
            "On considère la suite $(u_n)$ définie par $u_0 = 1$ et, pour tout entier naturel $n$ :\n" +
            "$$u_{n+1} = \\frac{4u_n + 2}{u_n + 3}.$$\n" +
            "On introduit la fonction $f$ définie sur $[0\\,;\\,+\\infty[$ par $f(x) = \\frac{4x + 2}{x + 3}$, de sorte que $u_{n+1} = f(u_n)$ pour tout $n \\in \\mathbb{N}$.\n\n" +
            "Dans la question 6, on s’intéresse au programme Python incomplet suivant :\n" +
            "```python\n" +
            "def seuil(eps):\n" +
            "    n = 0\n" +
            "    u = 1\n" +
            "    while ............ :\n" +
            "        u = (4 * u + 2) / (u + 3)\n" +
            "        n = n + 1\n" +
            "    return n\n" +
            "```",
          svg: "",
          questions: [
            {
              label: "1",
              points: 0.75,
              statement:
                "Calculer les valeurs exactes de $u_1$ et $u_2$ sous forme de fractions irréductibles, puis conjecturer le sens de variation et la limite de la suite $(u_n)$.",
              decoding:
                "Question d’échauffement qui teste la maîtrise du calcul fractionnaire exact et l’intuition sur les suites récurrentes.",
              hint:
                "Remplacez successivement $u_0 = 1$ puis $u_1 = \\frac{3}{2}$ dans la relation de récurrence et simplifiez les fractions.",
              solution:
                "Pour $n = 0$ :\n" +
                "$$u_1 = \\frac{4u_0 + 2}{u_0 + 3} = \\frac{4 \\times 1 + 2}{1 + 3} = \\frac{6}{4} = \\frac{3}{2} = 1{,}5.$$\n" +
                "Pour $n = 1$ :\n" +
                "$$u_2 = \\frac{4u_1 + 2}{u_1 + 3} = \\frac{4 \\times \\frac{3}{2} + 2}{\\frac{3}{2} + 3} = \\frac{6 + 2}{\\frac{9}{2}} = \\frac{8 \\times 2}{9} = \\frac{16}{9} \\approx 1{,}78.$$\n\n" +
                "On observe que $u_0 = 1 < u_1 = 1{,}5 < u_2 \\approx 1{,}78$ (et $u_3 = \\frac{82}{43} \\approx 1{,}91$) : on conjecture que la suite $(u_n)$ est **strictement croissante** et **converge vers $2$**.",
              verification:
                "On vérifie que $2$ est bien un point fixe de $f$ : $f(2) = \\frac{4\\times 2 + 2}{2 + 3} = \\frac{10}{5} = 2$.",
              pitfalls:
                "Donner des valeurs approchées au lieu des fractions irréductibles $\\frac{3}{2}$ et $\\frac{16}{9}$ alors que l’énoncé demande les valeurs exactes."
            },
            {
              label: "2",
              points: 1,
              statement:
                "Étudier les variations de la fonction $f$ sur $[0\\,;\\,+\\infty[$, puis démontrer par récurrence que pour tout entier naturel $n$, $1 \\le u_n < 2$.",
              decoding:
                "Lien classique « fonction croissante + récurrence » : le fait que $f$ soit strictement croissante sur $[0\\,;\\,+\\infty[$ permet de conserver le sens des inégalités lors de l’hérédité.",
              hint:
                "Calculez $f'(x)$ par la formule $\\left(\\frac{u}{v}\\right)'$, vérifiez $f(1)$ et $f(2)$, puis appliquez la stricte croissance de $f$ à l’hypothèse de récurrence $1 \\le u_n < 2$.",
              solution:
                "**Variations de $f$ :** $f$ est une fonction rationnelle dont le dénominateur $x + 3$ ne s’annule pas sur $[0\\,;\\,+\\infty[$ ; elle est donc dérivable sur $[0\\,;\\,+\\infty[$ et, pour tout $x \\ge 0$ :\n" +
                "$$f'(x) = \\frac{4(x + 3) - (4x + 2) \\times 1}{(x + 3)^2} = \\frac{4x + 12 - 4x - 2}{(x + 3)^2} = \\frac{10}{(x + 3)^2} > 0.$$\n" +
                "Ainsi, $f$ est **strictement croissante** sur $[0\\,;\\,+\\infty[$.\n\n" +
                "**Récurrence :** pour tout $n \\in \\mathbb{N}$, notons $\\mathcal{P}(n)$ la propriété : « $1 \\le u_n < 2$ ».\n" +
                "- **Initialisation ($n = 0$) :** $u_0 = 1$, et l’on a bien $1 \\le 1 < 2$. Donc $\\mathcal{P}(0)$ est vraie.\n" +
                "- **Hérédité :** soit $k \\in \\mathbb{N}$ tel que $\\mathcal{P}(k)$ soit vraie, c’est-à-dire $1 \\le u_k < 2$.\n" +
                "  Comme $f$ est strictement croissante sur $[0\\,;\\,+\\infty[$, l’image de cet encadrement donne :\n" +
                "  $$f(1) \\le f(u_k) < f(2).$$\n" +
                "  Or $f(1) = \\frac{6}{4} = \\frac{3}{2} \\ge 1$, $f(u_k) = u_{k+1}$ et $f(2) = \\frac{10}{5} = 2$.\n" +
                "  On obtient donc $1 \\le \\frac{3}{2} \\le u_{k+1} < 2$, ce qui démontre $\\mathcal{P}(k + 1)$.\n" +
                "- **Conclusion :** par le principe de récurrence, pour tout $n \\in \\mathbb{N}$, $1 \\le u_n < 2$ (ce qui garantit au passage que $u_n + 3 > 0$, donc $(u_n)$ est bien définie).",
              verification:
                "Vérifier l’inégalité stricte à droite : $f$ étant *strictement* croissante, $u_k < 2 \\implies f(u_k) < f(2) = 2$. L’inégalité stricte est bien conservée !",
              pitfalls:
                "Écrire « supposons que pour tout $n$, $1 \\le u_n < 2$ » dans l’hérédité (faute logique grave : il faut fixer un entier $k$ quelconque) ou oublier de préciser que $f$ est *strictement* croissante pour préserver l’inégalité stricte $< 2$."
            },
            {
              label: "3",
              points: 0.75,
              statement:
                "Démontrer que la suite $(u_n)$ est strictement croissante, puis en déduire qu’elle converge vers une limite $\\ell \\in [1\\,;\\,2]$.",
              decoding:
                "Deux méthodes coexistent : étudier le signe de $u_{n+1} - u_n$ (directe et très propre ici grâce à la factorisation) ou faire une récurrence via $f$ croissante. La première méthode est plus rapide et éclaire les points fixes.",
              hint:
                "Mettez $u_{n+1} - u_n$ au même dénominateur et factorisez le trinôme $-u_n^2 + u_n + 2$ à l’aide de ses racines $2$ et $-1$.",
              solution:
                "Pour tout entier naturel $n$ :\n" +
                "$$\\begin{aligned}\n" +
                "u_{n+1} - u_n &= \\frac{4u_n + 2}{u_n + 3} - u_n = \\frac{4u_n + 2 - u_n^2 - 3u_n}{u_n + 3} \\\\\n" +
                "&= \\frac{-u_n^2 + u_n + 2}{u_n + 3} = \\frac{(2 - u_n)(u_n + 1)}{u_n + 3}.\n" +
                "\\end{aligned}$$\n" +
                "Or, d’après la question 2, pour tout $n \\in \\mathbb{N}$, $1 \\le u_n < 2$, d’où :\n" +
                "- $2 - u_n > 0$ ;\n" +
                "- $u_n + 1 \\ge 2 > 0$ ;\n" +
                "- $u_n + 3 \\ge 4 > 0$.\n\n" +
                "Par quotient et produit de facteurs strictement positifs, $u_{n+1} - u_n > 0$ pour tout $n \\in \\mathbb{N}$. La suite $(u_n)$ est donc **strictement croissante**.\n\n" +
                "De plus, $(u_n)$ est **majorée par $2$**. D’après le **théorème de convergence monotone**, la suite $(u_n)$ converge vers une limite finie $\\ell$. Par passage à la limite dans l’encadrement $1 \\le u_n < 2$, on obtient $\\ell \\in [1\\,;\\,2]$.",
              verification:
                "Développons $(2 - x)(x + 1) = 2x + 2 - x^2 - x = -x^2 + x + 2$ : la factorisation est exacte.",
              pitfalls:
                "Attention : le théorème de convergence monotone donne l’existence d’une limite $\\ell \\le 2$, mais **ne démontre absolument pas que $\\ell = 2$** ! Conclure directement $\\ell = 2$ ici est une erreur majeure sanctionnée par tous les jurys."
            },
            {
              label: "4",
              points: 1,
              statement:
                "On pose, pour tout $n \\in \\mathbb{N}$, $v_n = \\frac{u_n - 2}{u_n + 1}$. Justifier que $(v_n)$ est bien définie, puis démontrer qu’elle est géométrique de raison $q = \\frac{2}{5}$ et préciser son premier terme $v_0$.",
              decoding:
                "Calcul algébrique emblématique des suites homographiques : il faut exprimer $u_{n+1} - 2$ et $u_{n+1} + 1$ sur le même dénominateur $u_n + 3$, qui se simplifie aussitôt dans le quotient $v_{n+1}$.",
              hint:
                "Calculez séparément $u_{n+1} - 2$ et $u_{n+1} + 1$ en fonction de $u_n$, puis faites leur rapport.",
              solution:
                "Pour tout $n \\in \\mathbb{N}$, $u_n \\ge 1$, donc $u_n + 1 \\ge 2 \\neq 0$ : la suite $(v_n)$ est bien définie.\n\n" +
                "Pour tout $n \\in \\mathbb{N}$, calculons numérateur et dénominateur de $v_{n+1}$ :\n" +
                "$$u_{n+1} - 2 = \\frac{4u_n + 2}{u_n + 3} - 2 = \\frac{4u_n + 2 - 2u_n - 6}{u_n + 3} = \\frac{2u_n - 4}{u_n + 3} = \\frac{2(u_n - 2)}{u_n + 3},$$\n" +
                "$$u_{n+1} + 1 = \\frac{4u_n + 2}{u_n + 3} + 1 = \\frac{4u_n + 2 + u_n + 3}{u_n + 3} = \\frac{5u_n + 5}{u_n + 3} = \\frac{5(u_n + 1)}{u_n + 3}.$$\n\n" +
                "En effectuant le quotient (le facteur $u_n + 3 \\neq 0$ se simplifie) :\n" +
                "$$v_{n+1} = \\frac{u_{n+1} - 2}{u_{n+1} + 1} = \\frac{2(u_n - 2)}{5(u_n + 1)} = \\frac{2}{5}\\,v_n.$$\n\n" +
                "Ainsi, $(v_n)$ est une **suite géométrique** de raison $q = \\frac{2}{5}$ et de premier terme :\n" +
                "$$v_0 = \\frac{u_0 - 2}{u_0 + 1} = \\frac{1 - 2}{1 + 1} = -\\frac{1}{2}.$$",
              verification:
                "Contrôle pour $n = 1$ : $v_1 = \\frac{u_1 - 2}{u_1 + 1} = \\frac{3/2 - 2}{3/2 + 1} = \\frac{-1/2}{5/2} = -\\frac{1}{5} = \\frac{2}{5} \\times \\left(-\\frac{1}{2}\\right) = \\frac{2}{5}v_0$. Exact !",
              pitfalls:
                "Ne jamais calculer $\\frac{v_{n+1}}{v_n}$ sans avoir préalablement justifié que $v_n \\neq 0$ pour tout $n$ (ici c’est vrai car $u_n < 2$, mais il est toujours plus sûr et plus élégant d’écrire directement $v_{n+1} = q\\,v_n$)."
            },
            {
              label: "5",
              points: 0.75,
              statement:
                "Exprimer $v_n$ puis $u_n$ en fonction de $n$, et confirmer la valeur exacte de $\\lim_{n \\to +\\infty} u_n$.",
              decoding:
                "Inversion d’une relation homographique $v_n = \\frac{u_n - 2}{u_n + 1}$ pour isoler $u_n$, suivie d’un passage à la limite propre sur une suite géométrique de raison comprise strictement entre $-1$ et $1$.",
              hint:
                "Multipliez par $(u_n + 1)$, regroupez les termes en $u_n$ d’un même côté et factorisez $u_n(1 - v_n)$.",
              solution:
                "Comme $(v_n)$ est géométrique de premier terme $v_0 = -\\frac{1}{2}$ et de raison $q = \\frac{2}{5}$, on a pour tout $n \\in \\mathbb{N}$ :\n" +
                "$$v_n = -\\frac{1}{2}\\left(\\frac{2}{5}\\right)^n.$$\n\n" +
                "Exprimons $u_n$ en fonction de $v_n$ (notons que $v_n < 0$, donc $1 - v_n > 1 \\neq 0$) :\n" +
                "$$\\begin{aligned}\n" +
                "v_n = \\frac{u_n - 2}{u_n + 1} &\\iff v_n(u_n + 1) = u_n - 2 \\\\\n" +
                "&\\iff u_n(1 - v_n) = 2 + v_n \\\\\n" +
                "&\\iff u_n = \\frac{2 + v_n}{1 - v_n}.\n" +
                "\\end{aligned}$$\n" +
                "En remplaçant $v_n$ et en multipliant numérateur et dénominateur par $2$ :\n" +
                "$$u_n = \\frac{2 - \\frac{1}{2}\\left(\\frac{2}{5}\\right)^n}{1 + \\frac{1}{2}\\left(\\frac{2}{5}\\right)^n} = \\frac{4 - \\left(\\frac{2}{5}\\right)^n}{2 + \\left(\\frac{2}{5}\\right)^n}.$$\n\n" +
                "**Limite :** comme $-1 < \\frac{2}{5} < 1$, on a $\\lim_{n \\to +\\infty} \\left(\\frac{2}{5}\\right)^n = 0$. Par somme et quotient de limites :\n" +
                "$$\\lim_{n \\to +\\infty} u_n = \\frac{4 - 0}{2 + 0} = 2.$$",
              verification:
                "Test pour $n = 0$ : $\\frac{4-1}{2+1} = 1 = u_0$. Test pour $n = 1$ : $\\frac{4-0{,}4}{2+0{,}4} = \\frac{3{,}6}{2{,}4} = \\frac{3}{2} = u_1$. Test pour $n = 2$ : $\\frac{4-0{,}16}{2+0{,}16} = \\frac{3{,}84}{2{,}16} = \\frac{16}{9} = u_2$.",
              pitfalls:
                "Oublier de justifier que $1 - v_n \\neq 0$ avant de diviser, ou omettre la justification $-1 < \\frac{2}{5} < 1$ pour la limite de $\\left(\\frac{2}{5}\\right)^n$."
            },
            {
              label: "6",
              points: 0.75,
              statement:
                "Compléter la condition de la boucle `while` de la fonction Python `seuil(eps)` afin qu’elle renvoie le plus petit entier naturel $n$ tel que $2 - u_n < \\varepsilon$ (pour $\\varepsilon > 0$). Déterminer ensuite la valeur exacte renvoyée par `seuil(1e-4)`.",
              decoding:
                "Attention à la négation logique dans une boucle `while` : on veut s’arrêter dès que $2 - u_n < \\varepsilon$, donc on **continue tant que** $2 - u_n \\ge \\varepsilon$ !",
              hint:
                "Calculez l’expression simplifiée de $2 - u_n = \\frac{3(0{,}4)^n}{2 + (0{,}4)^n}$, résolvez $2 - u_n < 10^{-4}$ ou testez $n = 10$ et $n = 11$.",
              solution:
                "**Complétion de l’algorithme :** la boucle doit s’exécuter tant que la condition d’arrêt $2 - u_n < \\varepsilon$ n’est pas réalisée, c’est-à-dire tant que $2 - u_n \\ge \\varepsilon$ (comme $u_n < 2$, on a $2 - u_n = |2 - u_n| > 0$). La ligne complétée est donc :\n" +
                "```python\n" +
                "    while 2 - u >= eps:\n" +
                "```\n\n" +
                "**Valeur renvoyée par `seuil(1e-4)` :** pour tout $n \\in \\mathbb{N}$, en posant $q = 0{,}4$ :\n" +
                "$$2 - u_n = 2 - \\frac{4 - q^n}{2 + q^n} = \\frac{4 + 2q^n - 4 + q^n}{2 + q^n} = \\frac{3q^n}{2 + q^n}.$$\n" +
                "Résolvons $2 - u_n < 10^{-4}$ :\n" +
                "$$\\begin{aligned}\n" +
                "\\frac{3q^n}{2 + q^n} < 10^{-4} &\\iff 3q^n < 2 \\times 10^{-4} + 10^{-4} q^n \\\\\n" +
                "&\\iff (3 - 10^{-4}) q^n < 2 \\times 10^{-4} \\\\\n" +
                "&\\iff (0{,}4)^n < \\frac{2 \\times 10^{-4}}{2{,}9999} \\\\\n" +
                "&\\iff n > \\frac{\\ln\\left(2 \\times 10^{-4} / 2{,}9999\\right)}{\\ln(0{,}4)} \\approx 10{,}49.\n" +
                "\\end{aligned}$$\n" +
                "Le plus petit entier naturel vérifiant cette inégalité est **$n = 11$** : `seuil(1e-4)` renvoie donc **`11`**.",
              verification:
                "Pour $n = 10$ : $2 - u_{10} = \\frac{3 \\times 0{,}4^{10}}{2 + 0{,}4^{10}} \\approx 1{,}57 \\times 10^{-4} \\ge 10^{-4}$. Pour $n = 11$ : $2 - u_{11} \\approx 6{,}29 \\times 10^{-5} < 10^{-4}$.",
              pitfalls:
                "Écrire `while 2 - u < eps:` (la boucle ne démarre jamais et renvoie $0$ !) ou `while 2 - u > eps:` (qui échoue si jamais $2 - u_n = \\varepsilon$ exactement)."
            }
          ]
        },

        /* ---------------------------------------------------------------------
           SUJET 1 — EXERCICE 3 (5 pts)
           --------------------------------------------------------------------- */
        {
          number: 3,
          title: "Géométrie dans l’espace : plan, projeté orthogonal et volume d’un tétraèdre",
          points: 5,
          recommendedTime: "55 min",
          themes: ["Géométrie dans l’espace", "Produit scalaire", "Plan & Droite", "Projeté orthogonal"],
          context:
            "Dans l’espace muni d’un repère orthonormé $(O\\,;\\,\\vec{i},\\,\\vec{j},\\,\\vec{k})$, on considère les quatre points :\n" +
            "$$A(1\\,;\\,0\\,;\\,1), \\qquad B(3\\,;\\,2\\,;\\,0), \\qquad C(-1\\,;\\,4\\,;\\,5), \\qquad D(6\\,;\\,0\\,;\\,5).$$\n" +
            "La figure ci-dessous représente le tétraèdre $ABCD$ et le pied $H$ de la hauteur issue de $D$ dans le plan $(ABC)$.",
          svg:
            '<svg viewBox="0 0 540 265" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Perspective cavalière du tétraèdre ABCD et de la hauteur DH orthogonale au plan ABC">' +
            '<rect width="540" height="265" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>' +
            '<text x="20" y="24" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#1e3a8a">Tétraèdre ABCD et projeté orthogonal H de D sur le plan (ABC)</text>' +
            '<polygon points="75,215 215,155 470,170 330,235" fill="#f8faff" stroke="#cbd5e1" stroke-width="1.2"/>' +
            '<text x="415" y="185" font-family="Georgia, serif" font-size="11.5" font-style="italic" fill="#64748b">Plan (ABC)</text>' +
            '<polygon points="150,205 245,172 375,212" fill="#eff6ff" fill-opacity="0.85" stroke="#1d4ed8" stroke-width="1.8"/>' +
            '<polyline points="164,200 176,204 162,209" fill="none" stroke="#1d4ed8" stroke-width="1.3"/>' +
            '<line x1="278" y1="54" x2="150" y2="205" stroke="#0f172a" stroke-width="1.8"/>' +
            '<line x1="278" y1="54" x2="245" y2="172" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5,4"/>' +
            '<line x1="278" y1="54" x2="375" y2="212" stroke="#0f172a" stroke-width="1.8"/>' +
            '<line x1="278" y1="54" x2="278" y2="195" stroke="#b91c1c" stroke-width="2" stroke-dasharray="6,3"/>' +
            '<polyline points="278,183 290,183 290,195" fill="none" stroke="#b91c1c" stroke-width="1.3"/>' +
            '<line x1="278" y1="42" x2="278" y2="54" stroke="#b91c1c" stroke-width="1.4" stroke-dasharray="3,3"/>' +
            '<line x1="278" y1="195" x2="278" y2="245" stroke="#b91c1c" stroke-width="1.4" stroke-dasharray="3,3"/>' +
            '<circle cx="150" cy="205" r="4" fill="#1d4ed8"/>' +
            '<circle cx="245" cy="172" r="4" fill="#1d4ed8"/>' +
            '<circle cx="375" cy="212" r="4" fill="#1d4ed8"/>' +
            '<circle cx="278" cy="54" r="4.5" fill="#0f172a"/>' +
            '<circle cx="278" cy="195" r="4" fill="#b91c1c"/>' +
            '<text x="132" y="212" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#1e3a8a">A</text>' +
            '<text x="234" y="164" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#1e3a8a">B</text>' +
            '<text x="383" y="218" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#1e3a8a">C</text>' +
            '<text x="288" y="54" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#0f172a">D(6 ; 0 ; 5)</text>' +
            '<text x="292" y="201" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#b91c1c">H(2 ; 2 ; 1)</text>' +
            '<text x="286" y="128" font-family="Inter, sans-serif" font-size="11.5" font-weight="600" fill="#b91c1c">Δ ⊥ (ABC)</text>' +
            '<text x="172" y="182" font-family="Inter, sans-serif" font-size="11" fill="#1d4ed8">AB = 3</text>' +
            '<text x="238" y="224" font-family="Inter, sans-serif" font-size="11" fill="#1d4ed8">AC = 6</text>' +
            '</svg>',
          questions: [
            {
              label: "1",
              points: 0.75,
              statement:
                "Calculer les coordonnées des vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$. Montrer que les points $A$, $B$ et $C$ définissent un plan, que le triangle $ABC$ est rectangle en $A$, puis calculer son aire $\\mathcal{A}_{ABC}$.",
              decoding:
                "En Terminale Spécialité, le produit vectoriel est hors programme : pour calculer l’aire d’un triangle, le sujet met toujours en évidence un triangle rectangle (ou isocèle) grâce au produit scalaire ! De plus, deux vecteurs non nuls orthogonaux sont automatiquement non colinéaires.",
              hint:
                "Calculez $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$, puis les normes $AB$ et $AC$.",
              solution:
                "On calcule les coordonnées des deux vecteurs :\n" +
                "$$\\overrightarrow{AB}\\begin{pmatrix} 3 - 1 \\\\ 2 - 0 \\\\ 0 - 1 \\end{pmatrix} = \\begin{pmatrix} 2 \\\\ 2 \\\\ -1 \\end{pmatrix}, \\qquad \\overrightarrow{AC}\\begin{pmatrix} -1 - 1 \\\\ 4 - 0 \\\\ 5 - 1 \\end{pmatrix} = \\begin{pmatrix} -2 \\\\ 4 \\\\ 4 \\end{pmatrix}.$$\n\n" +
                "Les vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ ne sont pas colinéaires car leurs coordonnées ne sont pas proportionnelles (en effet, $\\frac{-2}{2} = -1 \\neq \\frac{4}{2} = 2$). Les points $A$, $B$ et $C$ ne sont donc pas alignés : ils définissent un unique plan $(ABC)$.\n\n" +
                "Calculons leur produit scalaire dans le repère orthonormé :\n" +
                "$$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 2 \\times (-2) + 2 \\times 4 + (-1) \\times 4 = -4 + 8 - 4 = 0.$$\n" +
                "Les vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ sont donc orthogonaux : **le triangle $ABC$ est rectangle en $A$**.\n\n" +
                "Calculons les longueurs des côtés de l’angle droit :\n" +
                "$$AB = \\sqrt{2^2 + 2^2 + (-1)^2} = \\sqrt{9} = 3, \\qquad AC = \\sqrt{(-2)^2 + 4^2 + 4^2} = \\sqrt{36} = 6.$$\n" +
                "L’aire du triangle rectangle $ABC$ vaut donc :\n" +
                "$$\\mathcal{A}_{ABC} = \\frac{AB \\times AC}{2} = \\frac{3 \\times 6}{2} = 9 \\text{ unités d'aire.}$$",
              verification:
                "Vérifions par Pythagore : $\\overrightarrow{BC}(-4\\,;\\,2\\,;\\,5)$, donc $BC^2 = 16 + 4 + 25 = 45 = 9 + 36 = AB^2 + AC^2$. Exact !",
              pitfalls:
                "Oublier de justifier que $A, B, C$ ne sont pas alignés avant de parler du plan $(ABC)$."
            },
            {
              label: "2",
              points: 0.75,
              statement:
                "Démontrer que le vecteur $\\vec{n}\\begin{pmatrix} 2 \\\\ -1 \\\\ 2 \\end{pmatrix}$ est normal au plan $(ABC)$, puis déterminer une équation cartésienne du plan $(ABC)$.",
              decoding:
                "Théorème fondamental : un vecteur est normal à un plan si et seulement s’il est orthogonal à **deux vecteurs non colinéaires** de ce plan. Ne jamais oublier de rappeler la non-colinéarité !",
              hint:
                "Calculez $\\vec{n} \\cdot \\overrightarrow{AB}$ et $\\vec{n} \\cdot \\overrightarrow{AC}$, écrivez $2x - y + 2z + d = 0$ et déterminez $d$ en utilisant $A \\in (ABC)$.",
              solution:
                "Calculons les produits scalaires de $\\vec{n}$ avec les deux vecteurs directeurs $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ du plan $(ABC)$ :\n" +
                "$$\\vec{n} \\cdot \\overrightarrow{AB} = 2 \\times 2 + (-1) \\times 2 + 2 \\times (-1) = 4 - 2 - 2 = 0,$$\n" +
                "$$\\vec{n} \\cdot \\overrightarrow{AC} = 2 \\times (-2) + (-1) \\times 4 + 2 \\times 4 = -4 - 4 + 8 = 0.$$\n\n" +
                "Puisque $\\vec{n}$ est orthogonal à deux vecteurs **non colinéaires** $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ du plan $(ABC)$, $\\vec{n}$ est un **vecteur normal** au plan $(ABC)$.\n\n" +
                "Par conséquent, une équation cartésienne de $(ABC)$ est de la forme $2x - y + 2z + d = 0$ avec $d \\in \\mathbb{R}$. Or $A(1\\,;\\,0\\,;\\,1) \\in (ABC)$, donc :\n" +
                "$$2(1) - 0 + 2(1) + d = 0 \\iff 4 + d = 0 \\iff d = -4.$$\n" +
                "Une équation cartésienne du plan $(ABC)$ est donc :\n" +
                "$$(ABC) : 2x - y + 2z - 4 = 0.$$",
              verification:
                "Test immédiat sur les deux autres sommets : pour $B(3\\,;\\,2\\,;\\,0)$, $2(3) - 2 + 0 - 4 = 0$ ; pour $C(-1\\,;\\,4\\,;\\,5)$, $2(-1) - 4 + 2(5) - 4 = 0$. Zéro erreur possible !",
              pitfalls:
                "Oublier de préciser que $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ sont non colinéaires, ou écrire « l’équation cartésienne » au lieu d’« une équation cartésienne » (elle n’est définie qu’à un facteur multiplicatif non nul près)."
            },
            {
              label: "3",
              points: 0.75,
              statement:
                "Déterminer une représentation paramétrique de la droite $\\Delta$ passant par $D(6\\,;\\,0\\,;\\,5)$ et orthogonale au plan $(ABC)$.",
              decoding:
                "Une droite orthogonale à un plan admet tout vecteur normal à ce plan comme vecteur directeur.",
              hint:
                "Utilisez le point $D(6\\,;\\,0\\,;\\,5)$ et le vecteur directeur $\\vec{n}(2\\,;\\,-1\\,;\\,2)$.",
              solution:
                "La droite $\\Delta$ étant orthogonale au plan $(ABC)$, le vecteur normal $\\vec{n}\\begin{pmatrix} 2 \\\\ -1 \\\\ 2 \\end{pmatrix}$ est un **vecteur directeur** de $\\Delta$.\n\n" +
                "Comme $\\Delta$ passe par le point $D(6\\,;\\,0\\,;\\,5)$, un point $M(x\\,;\\,y\\,;\\,z)$ appartient à $\\Delta$ si et seulement s’il existe $t \\in \\mathbb{R}$ tel que $\\overrightarrow{DM} = t\\,\\vec{n}$, ce qui donne la représentation paramétrique :\n" +
                "$$\\Delta : \\begin{cases} x = 6 + 2t \\\\ y = -t \\\\ z = 5 + 2t \\end{cases}, \\quad t \\in \\mathbb{R}.$$",
              verification:
                "Pour $t = 0$, on retrouve bien $D(6\\,;\\,0\\,;\\,5)$ ; le vecteur des coefficients de $t$ est bien $(2\\,;\\,-1\\,;\\,2) = \\vec{n}$.",
              pitfalls:
                "Oublier de préciser « $t \\in \\mathbb{R}$ » dans le système paramétrique."
            },
            {
              label: "4",
              points: 1,
              statement:
                "Déterminer les coordonnées du point $H$, projeté orthogonal du point $D$ sur le plan $(ABC)$.",
              decoding:
                "Le projeté orthogonal $H$ de $D$ sur $(ABC)$ est l’unique point d’intersection de la droite $\\Delta$ (orthogonale à $(ABC)$ passant par $D$) et du plan $(ABC)$.",
              hint:
                "Injectez les coordonnées paramétriques $(6+2t\\,;\\,-t\\,;\\,5+2t)$ dans l’équation cartésienne $2x - y + 2z - 4 = 0$ pour trouver $t$, puis reportez dans $\\Delta$.",
              solution:
                "Par définition, le projeté orthogonal $H$ de $D$ sur le plan $(ABC)$ est le point d’intersection de la droite $\\Delta$ et du plan $(ABC)$.\n\n" +
                "Ses coordonnées vérifient donc le système :\n" +
                "$$\\begin{cases} x = 6 + 2t \\\\ y = -t \\\\ z = 5 + 2t \\\\ 2x - y + 2z - 4 = 0 \\end{cases}$$\n" +
                "En substituant dans l’équation du plan :\n" +
                "$$\\begin{aligned}\n" +
                "2(6 + 2t) - (-t) + 2(5 + 2t) - 4 = 0 &\\iff 12 + 4t + t + 10 + 4t - 4 = 0 \\\\\n" +
                "&\\iff 9t + 18 = 0 \\\\\n" +
                "&\\iff t = -2.\n" +
                "\\end{aligned}$$\n\n" +
                "On reporte $t = -2$ dans la représentation paramétrique de $\\Delta$ :\n" +
                "$$x_H = 6 + 2(-2) = 2, \\qquad y_H = -(-2) = 2, \\qquad z_H = 5 + 2(-2) = 1.$$\n" +
                "Ainsi, le projeté orthogonal de $D$ sur $(ABC)$ est le point **$H(2\\,;\\,2\\,;\\,1)$**.",
              verification:
                "Vérification double : $2(2) - 2 + 2(1) - 4 = 0$ donc $H \\in (ABC)$, et $\\overrightarrow{DH} = (-4\\,;\\,2\\,;\\,-4) = -2\\vec{n}$ donc $(DH) \\perp (ABC)$.",
              pitfalls:
                "Erreur de signe classique sur $-(-t) = +t$ : vérifiez toujours le point final dans l’équation du plan !"
            },
            {
              label: "5",
              points: 0.75,
              statement:
                "Calculer la distance $DH$ du point $D$ au plan $(ABC)$, puis en déduire le volume exact $\\mathcal{V}$ du tétraèdre $ABCD$.",
              decoding:
                "La hauteur du tétraèdre $ABCD$ relative à la base $ABC$ est précisément $DH$. On peut calculer $DH$ directement ou par la formule $DH = |t|\\|\\vec{n}\\|$.",
              hint:
                "Rappelez la formule du volume d’un tétraèdre : $\\mathcal{V} = \\frac{1}{3} \\times \\mathcal{A}_{\\text{base}} \\times h$.",
              solution:
                "Le vecteur $\\overrightarrow{DH}$ a pour coordonnées $\\begin{pmatrix} 2 - 6 \\\\ 2 - 0 \\\\ 1 - 5 \\end{pmatrix} = \\begin{pmatrix} -4 \\\\ 2 \\\\ -4 \\end{pmatrix}$. Ainsi :\n" +
                "$$DH = \\sqrt{(-4)^2 + 2^2 + (-4)^2} = \\sqrt{16 + 4 + 16} = \\sqrt{36} = 6.$$\n\n" +
                "La distance $DH = 6$ représente la hauteur du tétraèdre $ABCD$ issue du sommet $D$ relativement à la base $ABC$, d’aire $\\mathcal{A}_{ABC} = 9$. Par conséquent :\n" +
                "$$\\mathcal{V}_{ABCD} = \\frac{1}{3} \\times \\mathcal{A}_{ABC} \\times DH = \\frac{1}{3} \\times 9 \\times 6 = 18 \\text{ unités de volume.}$$",
              verification:
                "Formule de la distance d’un point à un plan : $d(D, (ABC)) = \\frac{|2(6) - 0 + 2(5) - 4|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{|18|}{3} = 6$. Concordance parfaite.",
              pitfalls:
                "Oublier le facteur $\\frac{1}{3}$ dans le volume d’un tétraèdre (ou le confondre avec $\\frac{1}{2}$)."
            },
            {
              label: "6",
              points: 1,
              statement:
                "Soit $E$ le symétrique orthogonal du point $D$ par rapport au plan $(ABC)$. Déterminer les coordonnées de $E$, puis vérifier par le calcul que $EA = DA$ et justifier géométriquement cette égalité.",
              decoding:
                "La symétrie orthogonale par rapport à un plan est caractérisée par le fait que le projeté orthogonal $H$ est le **milieu** du segment $[DE]$. En outre, le plan $(ABC)$ est alors le plan médiateur de $[DE]$.",
              hint:
                "Utilisez la relation vectorielle $\\overrightarrow{HE} = \\overrightarrow{DH}$ (ou $x_H = \\frac{x_D + x_E}{2}$), puis calculez $DA^2$ et $EA^2$.",
              solution:
                "Par définition du symétrique orthogonal $E$ de $D$ par rapport au plan $(ABC)$, le projeté orthogonal $H(2\\,;\\,2\\,;\\,1)$ est le milieu du segment $[DE]$. On a donc :\n" +
                "$$\\begin{cases} x_E = 2x_H - x_D = 4 - 6 = -2 \\\\ y_E = 2y_H - y_D = 4 - 0 = 4 \\\\ z_E = 2z_H - z_D = 2 - 5 = -3 \\end{cases}$$\n" +
                "Ainsi, **$E(-2\\,;\\,4\\,;\\,-3)$** (ce qui correspond aussi au paramètre $t = -4$ sur la droite $\\Delta$).\n\n" +
                "**Vérification par le calcul :**\n" +
                "$$DA^2 = (1 - 6)^2 + (0 - 0)^2 + (1 - 5)^2 = 25 + 0 + 16 = 41,$$\n" +
                "$$EA^2 = (1 - (-2))^2 + (0 - 4)^2 + (1 - (-3))^2 = 9 + 16 + 16 = 41.$$\n" +
                "Les distances étant positives, $EA = DA = \\sqrt{41}$.\n\n" +
                "**Justification géométrique :** le plan $(ABC)$ est orthogonal à la droite $(DE)$ et passe par le milieu $H$ du segment $[DE]$ ; c’est donc le **plan médiateur** du segment $[DE]$. Tout point de ce plan — en particulier $A$ — est équidistant de $D$ et $E$, d’où $EA = DA$.",
              verification:
                "Le milieu de $[DE]$ a pour coordonnées $\\left(\\frac{6-2}{2}\\,;\\,\\frac{0+4}{2}\\,;\\,\\frac{5-3}{2}\\right) = (2\\,;\\,2\\,;\\,1) = H$.",
              pitfalls:
                "Inverser $2H - D$ en $2D - H$, ce qui donnerait le symétrique de $H$ par rapport à $D$ !"
            }
          ]
        },

        /* ---------------------------------------------------------------------
           SUJET 1 — EXERCICE 4 (5 pts)
           --------------------------------------------------------------------- */
        {
          number: 4,
          title: "Analyse complète : équation différentielle, convexité, TVI et intégration par parties",
          points: 5,
          recommendedTime: "55 min",
          themes: ["Équations différentielles", "Exponentielle", "TVI", "Convexité", "Intégration par parties"],
          context:
            "On considère l’équation différentielle suivante sur $\\mathbb{R}$ :\n" +
            "$$(E) : y' + y = 2e^{-x},$$\n" +
            "ainsi que l’équation homogène associée $(E_0) : y' + y = 0$.\n\n" +
            "Dans les questions 2 à 6, on étudie la fonction $f$ définie sur $\\mathbb{R}$ par :\n" +
            "$$f(x) = (2x + 1)e^{-x},$$\n" +
            "et l’on note $\\mathcal{C}_f$ sa courbe représentative dans un repère orthonormé.",
          svg: "",
          questions: [
            {
              label: "1",
              points: 1,
              statement:
                "Résoudre l’équation homogène $(E_0)$ sur $\\mathbb{R}$. Vérifier que la fonction $g$ définie sur $\\mathbb{R}$ par $g(x) = 2xe^{-x}$ est une solution particulière de $(E)$, en déduire toutes les solutions de $(E)$, puis déterminer l’unique solution $f$ de $(E)$ telle que $f(0) = 1$.",
              decoding:
                "Structure officielle de résolution d’une équation différentielle linéaire du premier ordre à second membre variable : (1) résoudre l’homogène, (2) vérifier la solution particulière donnée, (3) invoquer le principe de superposition $y = y_0 + g$, (4) déterminer la constante par la condition initiale.",
              hint:
                "Réécrivez $(E_0)$ sous la forme $y' = -y$. Pour le principe de superposition, montrez que $y$ est solution de $(E) \\iff y - g$ est solution de $(E_0)$.",
              solution:
                "**1. Résolution de $(E_0)$ :** $(E_0)$ s’écrit $y' = -y$ (forme $y' = ay$ avec $a = -1$). Les solutions sur $\\mathbb{R}$ sont les fonctions :\n" +
                "$$y_0(x) = C e^{-x}, \\quad C \\in \\mathbb{R}.$$\n\n" +
                "**2. Solution particulière :** $g(x) = 2xe^{-x}$ est dérivable sur $\\mathbb{R}$ comme produit de fonctions dérivables et, pour tout $x \\in \\mathbb{R}$ :\n" +
                "$$g'(x) = 2e^{-x} + 2x(-e^{-x}) = (2 - 2x)e^{-x}.$$\n" +
                "D’où :\n" +
                "$$g'(x) + g(x) = (2 - 2x)e^{-x} + 2xe^{-x} = 2e^{-x}.$$\n" +
                "La fonction $g$ est donc bien une solution particulière de $(E)$ sur $\\mathbb{R}$.\n\n" +
                "**3. Ensemble des solutions de $(E)$ :** par linéarité de la dérivation, une fonction $y$ dérivable sur $\\mathbb{R}$ est solution de $(E)$ si et seulement si $(y - g)' + (y - g) = 0$, c’est-à-dire $y - g$ est solution de $(E_0)$. Les solutions de $(E)$ sur $\\mathbb{R}$ sont donc les fonctions :\n" +
                "$$y(x) = C e^{-x} + 2xe^{-x} = (2x + C)e^{-x}, \\quad C \\in \\mathbb{R}.$$\n\n" +
                "**4. Condition initiale :** $f(0) = 1 \\iff (0 + C)e^0 = 1 \\iff C = 1$. L’unique solution cherchée est donc :\n" +
                "$$f(x) = (2x + 1)e^{-x}.$$",
              verification:
                "Contrôle direct : $f'(x) + f(x) = (1 - 2x)e^{-x} + (2x + 1)e^{-x} = 2e^{-x}$ et $f(0) = 1 \\times 1 = 1$.",
              pitfalls:
                "Ne jamais écrire directement $y = C e^{-x} + 2xe^{-x}$ sans justifier par l’équivalence $(y - g)$ solution de $(E_0)$, et ne pas oublier de quantifier $C \\in \\mathbb{R}$."
            },
            {
              label: "2",
              points: 0.75,
              statement:
                "Déterminer les limites de $f$ en $-\\infty$ et en $+\\infty$, et préciser l’interprétation graphique éventuelle.",
              decoding:
                "En $-\\infty$, il n’y a **aucune forme indéterminée** ($-\\infty \\times (+\\infty)$). En $+\\infty$, on obtient la forme indéterminée « $\\infty \\times 0$ » qu’il faut lever rigoureusement par **croissances comparées**.",
              hint:
                "Écrivez $f(x) = 2\\frac{x}{e^x} + \\frac{1}{e^x}$ pour faire apparaître la limite de référence $\\lim_{x \\to +\\infty} \\frac{e^x}{x} = +\\infty$.",
              solution:
                "**Limite en $-\\infty$ :**\n" +
                "$$\\lim_{x \\to -\\infty} (2x + 1) = -\\infty \\qquad \\text{et} \\qquad \\lim_{x \\to -\\infty} e^{-x} = +\\infty \\; (\\text{car } -x \\to +\\infty).$$\n" +
                "Par produit de limites (aucune indétermination) :\n" +
                "$$\\lim_{x \\to -\\infty} f(x) = -\\infty.$$\n\n" +
                "**Limite en $+\\infty$ :** pour tout $x \\in \\mathbb{R}$, réécrivons :\n" +
                "$$f(x) = \\frac{2x + 1}{e^x} = 2 \\times \\frac{x}{e^x} + \\frac{1}{e^x}.$$\n" +
                "Or, par **croissances comparées**, $\\lim_{x \\to +\\infty} \\frac{e^x}{x} = +\\infty$, donc $\\lim_{x \\to +\\infty} \\frac{x}{e^x} = 0$. De plus, $\\lim_{x \\to +\\infty} \\frac{1}{e^x} = 0$. Par somme :\n" +
                "$$\\lim_{x \\to +\\infty} f(x) = 0.$$\n\n" +
                "**Interprétation graphique :** la droite d’équation $y = 0$ (l’axe des abscisses) est **asymptote horizontale** à la courbe $\\mathcal{C}_f$ au voisinage de $+\\infty$.",
              verification:
                "Pour $x = 10$, $f(10) = 21 e^{-10} \\approx 9{,}5 \\times 10^{-4}$ ; pour $x = -5$, $f(-5) = -9 e^5 \\approx -1336$.",
              pitfalls:
                "Invoquer les croissances comparées en $-\\infty$ (où il n’y a pas de forme indéterminée !), ou oublier de mentionner l’asymptote horizontale en $+\\infty$."
            },
            {
              label: "3",
              points: 0.75,
              statement:
                "Calculer $f'(x)$ pour tout $x \\in \\mathbb{R}$ et dresser le tableau de variations complet de $f$ sur $\\mathbb{R}$.",
              decoding:
                "Factoriser systématiquement par $e^{-x} > 0$ pour ramener l’étude du signe de $f'(x)$ à celle d’une simple fonction affine.",
              hint:
                "Dérivez le produit $(2x + 1)e^{-x}$ et factorisez $e^{-x}$.",
              solution:
                "$f$ est dérivable sur $\\mathbb{R}$ comme produit de fonctions dérivables. Pour tout $x \\in \\mathbb{R}$ :\n" +
                "$$f'(x) = 2e^{-x} + (2x + 1)(-e^{-x}) = (2 - 2x - 1)e^{-x} = (1 - 2x)e^{-x}.$$\n\n" +
                "Pour tout $x \\in \\mathbb{R}$, $e^{-x} > 0$, donc $f'(x)$ est du signe de $1 - 2x$ :\n" +
                "- $f'(x) > 0 \\iff x < \\frac{1}{2}$ ;\n" +
                "- $f'\\left(\\frac{1}{2}\\right) = 0$ ;\n" +
                "- $f'(x) < 0 \\iff x > \\frac{1}{2}$.\n\n" +
                "**Variations et extremum :**\n" +
                "- $f$ est strictement croissante sur $\\left]-\\infty\\,;\\,\\frac{1}{2}\\right]$ (de $-\\infty$ jusqu’au maximum $f\\left(\\frac{1}{2}\\right)$) ;\n" +
                "- $f$ est strictement décroissante sur $\\left[\\frac{1}{2}\\,;\\,+\\infty\\right[$ (du maximum $f\\left(\\frac{1}{2}\\right)$ vers $0$).\n\n" +
                "La valeur exacte du maximum global est :\n" +
                "$$f\\left(\\frac{1}{2}\\right) = \\left(2 \\times \\frac{1}{2} + 1\\right)e^{-1/2} = 2e^{-1/2} = \\frac{2}{\\sqrt{e}} \\approx 1{,}213.$$",
              verification:
                "Comme $f$ est solution de $y' + y = 2e^{-x}$, on peut vérifier instantanément : $f'(x) = 2e^{-x} - f(x) = (2 - 2x - 1)e^{-x} = (1 - 2x)e^{-x}$ !",
              pitfalls:
                "Oublier le signe moins dans $(e^{-x})' = -e^{-x}$, ou ne pas indiquer les limites aux bornes dans le tableau de variations."
            },
            {
              label: "4",
              points: 0.75,
              statement:
                "Démontrer que l’équation $f(x) = 1$ admet exactement deux solutions sur $\\mathbb{R}$ : la solution évidente $0$ et une seconde solution $\\alpha \\in ]1\\,;\\,2[$. Donner un encadrement de $\\alpha$ d’amplitude $10^{-2}$.",
              decoding:
                "Application rigoureuse du **corollaire du théorème des valeurs intermédiaires** (théorème de la bijection) sur **chacun des deux intervalles de monotonie** séparément.",
              hint:
                "Étudiez $f(x) = 1$ sur $\\left]-\\infty\\,;\\,\\frac{1}{2}\\right]$ (où $0$ est déjà solution) puis sur $\\left[\\frac{1}{2}\\,;\\,+\\infty\\right[$, et calculez $f(1)$, $f(2)$, $f(1{,}25)$ et $f(1{,}26)$.",
              solution:
                "**1. Sur l’intervalle $I_1 = \\left]-\\infty\\,;\\,\\frac{1}{2}\\right]$ :**\n" +
                "La fonction $f$ est continue (car dérivable) et **strictement croissante** sur $I_1$. Or $\\lim_{x \\to -\\infty} f(x) = -\\infty < 1 < f\\left(\\frac{1}{2}\\right) = 2e^{-1/2} \\approx 1{,}213$.\n" +
                "D’après le corollaire du théorème des valeurs intermédiaires, l’équation $f(x) = 1$ admet une **unique** solution sur $I_1$. Comme $f(0) = 1$ et $0 \\in I_1$, cette unique solution est $x = 0$.\n\n" +
                "**2. Sur l’intervalle $I_2 = \\left[\\frac{1}{2}\\,;\\,+\\infty\\right[$ :**\n" +
                "La fonction $f$ est continue et **strictement décroissante** sur $I_2$. Or $f\\left(\\frac{1}{2}\\right) \\approx 1{,}213 > 1 > \\lim_{x \\to +\\infty} f(x) = 0$.\n" +
                "D’après le corollaire du TVI, l’équation $f(x) = 1$ admet une **unique** solution $\\alpha$ sur $I_2$ (et comme $f(\\frac{1}{2}) \\neq 1$, $\\alpha > \\frac{1}{2}$).\n\n" +
                "En réunissant $I_1$ et $I_2$, l’équation $f(x) = 1$ admet donc **exactement deux solutions** sur $\\mathbb{R}$ : $0$ et $\\alpha$.\n\n" +
                "**3. Localisation et encadrement de $\\alpha$ :**\n" +
                "- $f(1) = 3e^{-1} \\approx 1{,}104 > 1$ et $f(2) = 5e^{-2} \\approx 0{,}677 < 1$ : comme $f$ est strictement décroissante sur $[1\\,;\\,2]$, on a bien $\\alpha \\in ]1\\,;\\,2[$.\n" +
                "- Par balayage à la calculatrice :\n" +
                "$$f(1{,}25) = 3{,}5\\,e^{-1{,}25} \\approx 1{,}0028 > 1 \\qquad \\text{et} \\qquad f(1{,}26) = 3{,}52\\,e^{-1{,}26} \\approx 0{,}9985 < 1.$$\n" +
                "Par stricte décroissance de $f$ sur $[1{,}25\\,;\\,1{,}26]$, on en déduit l’encadrement d’amplitude $10^{-2}$ :\n" +
                "$$1{,}25 < \\alpha < 1{,}26.$$",
              verification:
                "La valeur approchée plus précise est $\\alpha \\approx 1{,}2564$, bien comprise dans $]1{,}25\\,;\\,1{,}26[$.",
              pitfalls:
                "Oublier de citer la **continuité** ou la **stricte monotonie** dans le corollaire du TVI, ou oublier de justifier que $0$ est l’*unique* solution sur $]-\\infty\\,;\\,\\frac{1}{2}]$."
            },
            {
              label: "5",
              points: 0.75,
              statement:
                "Étudier la convexité de $f$ sur $\\mathbb{R}$ et déterminer les coordonnées exactes de l’éventuel point d’inflexion de $\\mathcal{C}_f$.",
              decoding:
                "La convexité d’une fonction deux fois dérivable se lit sur le signe de $f''$. Pour conclure à un point d’inflexion, il faut impérativement que $f''$ s’annule **en changeant de signe**.",
              hint:
                "Dérivez $f'(x) = (1 - 2x)e^{-x}$ et factorisez par $e^{-x} > 0$.",
              solution:
                "$f'$ est dérivable sur $\\mathbb{R}$ et, pour tout $x \\in \\mathbb{R}$ :\n" +
                "$$f''(x) = -2e^{-x} + (1 - 2x)(-e^{-x}) = (-2 - 1 + 2x)e^{-x} = (2x - 3)e^{-x}.$$\n\n" +
                "Comme $e^{-x} > 0$ pour tout $x \\in \\mathbb{R}$, $f''(x)$ a le même signe que $2x - 3$ :\n" +
                "- sur $\\left]-\\infty\\,;\\,\\frac{3}{2}\\right]$, $f''(x) \\le 0$, donc **$f$ est concave** sur $\\left]-\\infty\\,;\\,\\frac{3}{2}\\right]$ ;\n" +
                "- sur $\\left[\\frac{3}{2}\\,;\\,+\\infty\\right[$, $f''(x) \\ge 0$, donc **$f$ est convexe** sur $\\left[\\frac{3}{2}\\,;\\,+\\infty\\right[$.\n\n" +
                "La dérivée seconde $f''$ s’annule **en changeant de signe** en $x = \\frac{3}{2}$. La courbe $\\mathcal{C}_f$ admet donc un unique point d’inflexion $I$ de coordonnées :\n" +
                "$$I\\left(\\frac{3}{2}\\,;\\,f\\left(\\frac{3}{2}\\right)\\right) = I\\left(\\frac{3}{2}\\,;\\,4e^{-3/2}\\right) \\approx (1{,}5\\,;\\,0{,}893).$$",
              verification:
                "Astuce de contrôle via l’équation différentielle : en dérivant $f' + f = 2e^{-x}$, on obtient $f'' = -f' - 2e^{-x} = -(1 - 2x)e^{-x} - 2e^{-x} = (2x - 3)e^{-x}$ !",
              pitfalls:
                "Écrire « $f''(3/2) = 0$ donc c’est un point d’inflexion » sans préciser le **changement de signe** (cf. le contre-exemple $x^4$ en $0$)."
            },
            {
              label: "6",
              points: 1,
              statement:
                "À l’aide d’une intégration par parties, calculer la valeur exacte de $I = \\int_0^1 f(x)\\,\\mathrm{d}x$, puis donner l’interprétation géométrique de ce résultat.",
              decoding:
                "Intégration par parties classique d’un produit $\\text{polynôme} \\times \\text{exponentielle}$ : on dérive le polynôme (pour abaisser son degré à $0$) et on intègre l’exponentielle.",
              hint:
                "Posez $u(x) = 2x + 1$ et $v'(x) = e^{-x}$ (toutes deux de classe $\\mathcal{C}^1$, c’est-à-dire dérivables à dérivées continues sur $[0\\,;\\,1]$).",
              solution:
                "Posons, pour tout $x \\in [0\\,;\\,1]$ :\n" +
                "$$\\begin{cases} u(x) = 2x + 1 \\\\ v'(x) = e^{-x} \\end{cases} \\qquad \\text{d'où} \\qquad \\begin{cases} u'(x) = 2 \\\\ v(x) = -e^{-x} \\end{cases}$$\n" +
                "Les fonctions $u$ et $v$ sont dérivables à dérivées continues sur $[0\\,;\\,1]$. D’après la formule d’intégration par parties :\n" +
                "$$\\begin{aligned}\n" +
                "I &= \\int_0^1 (2x + 1)e^{-x}\\,\\mathrm{d}x \\\\\n" +
                "&= \\Big[-(2x + 1)e^{-x}\\Big]_0^1 - \\int_0^1 2(-e^{-x})\\,\\mathrm{d}x \\\\\n" +
                "&= \\left(-3e^{-1} - (-1)\\right) + \\int_0^1 2e^{-x}\\,\\mathrm{d}x \\\\\n" +
                "&= 1 - 3e^{-1} + \\Big[-2e^{-x}\\Big]_0^1 \\\\\n" +
                "&= 1 - 3e^{-1} + (-2e^{-1} + 2) \\\\\n" +
                "&= 3 - 5e^{-1} = 3 - \\frac{5}{e} \\approx 1{,}161.\n" +
                "\\end{aligned}$$\n\n" +
                "**Interprétation géométrique :** pour tout $x \\in [0\\,;\\,1]$, $2x + 1 > 0$ et $e^{-x} > 0$, donc $f$ est **continue et positive** sur $[0\\,;\\,1]$. Ainsi, $I = 3 - 5e^{-1}$ représente l’**aire exacte**, exprimée en unités d’aire, du domaine délimité par la courbe $\\mathcal{C}_f$, l’axe des abscisses et les droites verticales d’équations $x = 0$ et $x = 1$.",
              verification:
                "Contrôle instantané par primitive globale : $F(x) = -(2x + 3)e^{-x}$ vérifie $F'(x) = -2e^{-x} + (2x + 3)e^{-x} = (2x + 1)e^{-x} = f(x)$, et $F(1) - F(0) = -5e^{-1} - (-3) = 3 - 5e^{-1}$ ! De plus, $1 \\le f(x) \\le 1{,}213$ sur $[0\\,;\\,1]$, donc $1 \\le I \\le 1{,}213$, ce qui colle parfaitement avec $I \\approx 1{,}161$.",
              pitfalls:
                "Erreurs de signes cumulées dans $- \\int u'v$ lorsque $v(x) = -e^{-x}$, et oubli de vérifier la **positivité** de $f$ sur $[0\\,;\\,1]$ avant d’interpréter l’intégrale comme une aire !"
            }
          ]
        }
      ]
    },

    /* =========================================================================
       SUJET 2 : MÉTROPOLE · JOUR 2 (SPÉCIALITÉ MATHÉMATIQUES)
       ========================================================================= */
    {
      id: "bac-metropole-j2",
      exam: "bac",
      track: "Spécialité Mathématiques",
      title: "Baccalauréat Spécialité — Métropole · Jour 2 (Sujet Complet)",
      session: "Session Juin · Métropole Jour 2 (Sujet Type Officiel)",
      durationMinutes: 240,
      totalPoints: 20,
      difficulty: "Standard Bac · Exigeant",
      themes: [
        "Fonction logarithme népérien & Aires",
        "QCM de synthèse (Dénombrement, Primitives, Espace)",
        "Géométrie dans un cube (Plan médiateur & Angle)",
        "Suites d’intégrales, IPP & Stabilité numérique Python"
      ],
      overview:
        "Ce second sujet complet de Métropole (Jour 2) propose un panorama complémentaire au Jour 1 : une étude approfondie du logarithme népérien avec aire exacte via $u'u$, un QCM de synthèse de 5 questions indépendantes, une étude géométrique classique dans un cube (coplanarité, plan médiateur, orthogonalité, mesure d’angle), et enfin un grand classique des annales — la suite d’intégrales $I_n = \\int_0^1 x^n e^{-x}\\,\\mathrm{d}x$ conduisant à la série de $e$ et à une analyse critique d’instabilité numérique en Python.\n\n" +
        "**Conseil de gestion du temps :** le QCM (Exercice 2) peut être traité en 35 à 40 minutes si vos automatismes de cours sont solides, ce qui vous libère une marge confortable pour l’Exercice 4 (suites d’intégrales), souvent le plus sélectif du sujet.",
      exercises: [
        /* ---------------------------------------------------------------------
           SUJET 2 — EXERCICE 1 (5 pts)
           --------------------------------------------------------------------- */
        {
          number: 1,
          title: "Étude d’une fonction avec logarithme népérien et calcul d’aire exacte",
          points: 5,
          recommendedTime: "55 min",
          themes: ["Logarithme népérien", "Dérivation", "Position relative", "Primitives & Aires"],
          context:
            "On considère la fonction auxiliaire $g$ définie sur $]0\\,;\\,+\\infty[$ par :\n" +
            "$$g(x) = x^2 - 1 + 2\\ln(x),$$\n" +
            "puis la fonction $f$ définie sur $]0\\,;\\,+\\infty[$ par :\n" +
            "$$f(x) = x - \\frac{1 + 2\\ln(x)}{x}.$$\n" +
            "On note $\\mathcal{C}_f$ la courbe représentative de $f$ et $\\mathcal{D}$ la droite d’équation $y = x$ dans un repère orthonormé.",
          svg: "",
          questions: [
            {
              label: "1",
              points: 0.75,
              statement:
                "Étudier le sens de variation de la fonction $g$ sur $]0\\,;\\,+\\infty[$, calculer $g(1)$ et en déduire le signe de $g(x)$ pour tout $x \\in ]0\\,;\\,+\\infty[$.",
              decoding:
                "Schéma classique de la « fonction auxiliaire » : lorsque le numérateur de $f'(x)$ mélange polynôme et logarithme, on ne peut pas résoudre $g(x) = 0$ algébriquement, donc on utilise la stricte monotonie et une racine évidente ($x = 1$).",
              hint:
                "Dérivez $g(x)$ et observez que $g'(x)$ est une somme de deux termes strictement positifs sur $]0\\,;\\,+\\infty[$.",
              solution:
                "La fonction $g$ est dérivable sur $]0\\,;\\,+\\infty[$ comme somme de fonctions dérivables, et pour tout $x > 0$ :\n" +
                "$$g'(x) = 2x + \\frac{2}{x}.$$\n" +
                "Pour tout $x > 0$, on a $2x > 0$ et $\\frac{2}{x} > 0$, donc $g'(x) > 0$. La fonction $g$ est donc **strictement croissante** sur $]0\\,;\\,+\\infty[$.\n\n" +
                "Par ailleurs :\n" +
                "$$g(1) = 1^2 - 1 + 2\\ln(1) = 0 + 0 = 0.$$\n\n" +
                "Par stricte croissance de $g$ sur $]0\\,;\\,+\\infty[$ :\n" +
                "- pour tout $x \\in ]0\\,;\\,1[$, $g(x) < g(1) = 0$ ;\n" +
                "- $g(1) = 0$ ;\n" +
                "- pour tout $x \\in ]1\\,;\\,+\\infty[$, $g(x) > g(1) = 0$.",
              verification:
                "Tests numériques : $g(e^{-1}) = e^{-2} - 3 < 0$ ; $g(e) = e^2 + 1 > 0$. Cohérent.",
              pitfalls:
                "Écrire que $g(x) > 0$ sur $]1\\,;\\,+\\infty[$ sans avoir explicitement invoqué la **stricte croissance** de $g$."
            },
            {
              label: "2",
              points: 0.75,
              statement:
                "Déterminer les limites de $f$ en $0^+$ et en $+\\infty$, ainsi que $\\lim_{x \\to +\\infty} \\big(f(x) - x\\big)$. Interpréter graphiquement.",
              decoding:
                "En $0^+$, attention aux signes : $1 + 2\\ln(x) \\to -\\infty$, mais il y a un signe **moins** devant la fraction ! En $+\\infty$, scinder la fraction pour faire apparaître la croissance comparée $\\frac{\\ln x}{x} \\to 0$.",
              hint:
                "Écrivez $f(x) = x - \\frac{1}{x} - 2\\frac{\\ln(x)}{x}$ pour la limite en $+\\infty$, et $f(x) = x - (1 + 2\\ln x)\\cdot\\frac{1}{x}$ pour la limite en $0^+$.",
              solution:
                "**Limite en $0^+$ :**\n" +
                "$$\\lim_{x \\to 0^+} (1 + 2\\ln x) = -\\infty \\qquad \\text{et} \\qquad \\lim_{x \\to 0^+} \\frac{1}{x} = +\\infty.$$\n" +
                "Par produit, $\\lim_{x \\to 0^+} \\frac{1 + 2\\ln x}{x} = -\\infty$, d’où $\\lim_{x \\to 0^+} \\left(-\\frac{1 + 2\\ln x}{x}\\right) = +\\infty$. Comme $\\lim_{x \\to 0^+} x = 0$, par somme :\n" +
                "$$\\lim_{x \\to 0^+} f(x) = +\\infty.$$\n" +
                "Graphiquement, l’axe des ordonnées (droite d’équation $x = 0$) est **asymptote verticale** à $\\mathcal{C}_f$.\n\n" +
                "**Limite en $+\\infty$ et comportement asymptotique :** pour tout $x > 0$ :\n" +
                "$$f(x) - x = -\\frac{1}{x} - 2\\frac{\\ln(x)}{x}.$$\n" +
                "Or $\\lim_{x \\to +\\infty} \\frac{1}{x} = 0$ et, par **croissances comparées**, $\\lim_{x \\to +\\infty} \\frac{\\ln(x)}{x} = 0$. Donc :\n" +
                "$$\\lim_{x \\to +\\infty} \\big(f(x) - x\\big) = 0,$$\n" +
                "ce qui implique aussi $\\lim_{x \\to +\\infty} f(x) = +\\infty$.\n\n" +
                "Graphiquement, la courbe $\\mathcal{C}_f$ se rapproche indéfiniment de la droite $\\mathcal{D} : y = x$ au voisinage de $+\\infty$ ($\\mathcal{D}$ est asymptote oblique à $\\mathcal{C}_f$ en $+\\infty$).",
              verification:
                "Pour $x = 0{,}01$, $f(0{,}01) \\approx 0{,}01 - \\frac{1 - 9{,}21}{0{,}01} \\approx +821$. Pour $x = 100$, $f(100) - 100 \\approx -0{,}102$.",
              pitfalls:
                "Attention à la règle des signes en $0^+$ : beaucoup d’élèves répondent $-\\infty$ par réflexe en voyant $\\ln(x) \\to -\\infty$, en oubliant le signe « $-$ » devant le quotient."
            },
            {
              label: "3",
              points: 1,
              statement:
                "Démontrer que pour tout $x \\in ]0\\,;\\,+\\infty[$, $f'(x) = \\frac{g(x)}{x^2}$. Dresser le tableau de variations de $f$ et en déduire que pour tout $x > 0$, $f(x) \\ge 0$.",
              decoding:
                "Calcul de dérivée d’un quotient avec signe « $-$ » devant la barre de fraction : le jury guette l’oubli de parenthèses ! Ensuite, la positivité de $f$ découle directement de son minimum global nul.",
              hint:
                "Posez $u(x) = 1 + 2\\ln(x)$ et $v(x) = x$, calculez $\\left(\\frac{u}{v}\\right)'$, puis retranchez-le de $1$ en mettant sur $x^2$.",
              solution:
                "$f$ est dérivable sur $]0\\,;\\,+\\infty[$ comme différence et quotient de fonctions dérivables dont le dénominateur ne s’annule pas. Pour tout $x > 0$ :\n" +
                "$$\\begin{aligned}\n" +
                "f'(x) &= 1 - \\frac{\\frac{2}{x} \\times x - (1 + 2\\ln x) \\times 1}{x^2} \\\\\n" +
                "&= 1 - \\frac{2 - 1 - 2\\ln x}{x^2} = 1 - \\frac{1 - 2\\ln x}{x^2} \\\\\n" +
                "&= \\frac{x^2 - 1 + 2\\ln x}{x^2} = \\frac{g(x)}{x^2}.\n" +
                "\\end{aligned}$$\n\n" +
                "Comme $x^2 > 0$ pour tout $x > 0$, $f'(x)$ est du même signe que $g(x)$ (étudié en question 1) :\n" +
                "- sur $]0\\,;\\,1[$, $f'(x) < 0$, donc $f$ est strictement décroissante sur $]0\\,;\\,1]$ ;\n" +
                "- $f'(1) = 0$ ;\n" +
                "- sur $]1\\,;\\,+\\infty[$, $f'(x) > 0$, donc $f$ est strictement croissante sur $[1\\,;\\,+\\infty[$.\n\n" +
                "Le minimum global de $f$ sur $]0\\,;\\,+\\infty[$ est donc atteint en $x = 1$ et vaut :\n" +
                "$$f(1) = 1 - \\frac{1 + 2\\ln(1)}{1} = 1 - 1 = 0.$$\n" +
                "On en déduit que pour tout $x > 0$, **$f(x) \\ge 0$** (la courbe $\\mathcal{C}_f$ est tangente à l’axe des abscisses au point $(1\\,;\\,0)$).",
              verification:
                "Contrôle : $f(e) = e - \\frac{3}{e} \\approx 2{,}718 - 1{,}104 = 1{,}614 > 0$, et $f(e^{-1}) = e^{-1} - \\frac{-1}{e^{-1}} = e^{-1} + e > 0$.",
              pitfalls:
                "Erreur de parenthèses dans $-(1 + 2\\ln x)$ ou oubli de distribuer le signe « $-$ » devant la fraction sur les deux termes du numérateur."
            },
            {
              label: "4",
              points: 0.75,
              statement:
                "Étudier la position relative de la courbe $\\mathcal{C}_f$ et de la droite $\\mathcal{D}$ d’équation $y = x$ sur $]0\\,;\\,+\\infty[$.",
              decoding:
                "La position relative de deux courbes $y = f(x)$ et $y = x$ revient à l’étude du **signe de la différence** $f(x) - x$.",
              hint:
                "Résolvez $1 + 2\\ln(x) = 0$, ce qui donne $x = e^{-1/2} = \\frac{1}{\\sqrt{e}}$.",
              solution:
                "Pour tout $x > 0$ :\n" +
                "$$f(x) - x = -\\frac{1 + 2\\ln(x)}{x}.$$\n" +
                "Comme $x > 0$, $f(x) - x$ est du signe de $-(1 + 2\\ln x)$. Or :\n" +
                "$$1 + 2\\ln(x) > 0 \\iff \\ln(x) > -\\frac{1}{2} \\iff x > e^{-1/2} = \\frac{1}{\\sqrt{e}} \\approx 0{,}607.$$\n\n" +
                "On en déduit la position relative de $\\mathcal{C}_f$ et $\\mathcal{D}$ :\n" +
                "- sur $\\left]0\\,;\\,e^{-1/2}\\right[$, $f(x) - x > 0$, donc $\\mathcal{C}_f$ est **strictement au-dessus** de $\\mathcal{D}$ ;\n" +
                "- en $x = e^{-1/2}$, $\\mathcal{C}_f$ et $\\mathcal{D}$ se coupent au point $M\\left(e^{-1/2}\\,;\\,e^{-1/2}\\right)$ ;\n" +
                "- sur $\\left]e^{-1/2}\\,;\\,+\\infty\\right[$, $f(x) - x < 0$, donc $\\mathcal{C}_f$ est **strictement en dessous** de $\\mathcal{D}$.",
              verification:
                "Pour $x = 1 > e^{-1/2}$, $f(1) = 0 < 1$ : $\\mathcal{C}_f$ est bien en dessous de $\\mathcal{D}$.",
              pitfalls:
                "Inverser « au-dessus » et « en dessous » en oubliant le signe « $-$ » devant $\\frac{1 + 2\\ln x}{x}$."
            },
            {
              label: "5",
              points: 0.75,
              statement:
                "Déterminer une primitive sur $]0\\,;\\,+\\infty[$ de la fonction $h(x) = \\frac{1}{x} + \\frac{2\\ln(x)}{x}$ en reconnaissant une forme $u'u$.",
              decoding:
                "Réflexe fondamental sur les primitives : dès que $\\ln(x)$ est divisé par $x$, penser immédiatement à $u(x) = \\ln(x)$ et $u'(x) = \\frac{1}{x}$ !",
              hint:
                "Une primitive de $2u'u$ est $u^2$. Vérifiez en redérivant votre résultat.",
              solution:
                "La fonction $h$ est continue sur $]0\\,;\\,+\\infty[$ ; elle y admet donc des primitives. Écrivons :\n" +
                "$$h(x) = \\frac{1}{x} + 2 \\times \\frac{1}{x} \\times \\ln(x).$$\n" +
                "- Une primitive sur $]0\\,;\\,+\\infty[$ de $x \\mapsto \\frac{1}{x}$ est $x \\mapsto \\ln(x)$.\n" +
                "- En posant $u(x) = \\ln(x)$, on a $u'(x) = \\frac{1}{x}$, donc $2\\frac{\\ln(x)}{x} = 2u'(x)u(x)$, dont une primitive est $\\big(u(x)\\big)^2 = (\\ln x)^2$.\n\n" +
                "Ainsi, la fonction $H$ définie sur $]0\\,;\\,+\\infty[$ par :\n" +
                "$$H(x) = \\ln(x) + (\\ln x)^2$$\n" +
                "est une primitive de $h$ sur $]0\\,;\\,+\\infty[$.",
              verification:
                "Redérivation immédiate : $H'(x) = \\frac{1}{x} + 2\\ln(x) \\times \\frac{1}{x} = \\frac{1}{x} + \\frac{2\\ln(x)}{x} = h(x)$. Certitude absolue !",
              pitfalls:
                "Confondre $(\\ln x)^2$ et $\\ln(x^2) = 2\\ln(x)$ ! Leur dérivée n’a rien à voir."
            },
            {
              label: "6",
              points: 1,
              statement:
                "En déduire l’aire exacte $\\mathcal{A}$ (en unités d’aire) du domaine compris entre $\\mathcal{D}$, $\\mathcal{C}_f$ et les droites d’équations $x = 1$ et $x = e$, puis calculer la valeur exacte de $\\int_1^e f(x)\\,\\mathrm{d}x$.",
              decoding:
                "Pour calculer l’aire entre deux courbes, il faut impérativement justifier laquelle est **au-dessus** sur l’intervalle d’intégration $[1\\,;\\,e]$ grâce à la question 4 !",
              hint:
                "Sur $[1\\,;\\,e]$, $x \\ge 1 > e^{-1/2}$, donc $\\mathcal{D}$ est au-dessus de $\\mathcal{C}_f$ : $\\mathcal{A} = \\int_1^e (x - f(x))\\,\\mathrm{d}x = \\int_1^e h(x)\\,\\mathrm{d}x$.",
              solution:
                "Comme $e^{-1/2} < 1$, on a $x > e^{-1/2}$ pour tout $x \\in [1\\,;\\,e]$. D’après la question 4, la droite $\\mathcal{D}$ est située **au-dessus** de la courbe $\\mathcal{C}_f$ sur $[1\\,;\\,e]$, c’est-à-dire $x - f(x) \\ge 0$.\n\n" +
                "De plus, $x - f(x) = \\frac{1 + 2\\ln x}{x} = h(x)$. L’aire cherchée vaut donc :\n" +
                "$$\\begin{aligned}\n" +
                "\\mathcal{A} &= \\int_1^e \\big(x - f(x)\\big)\\,\\mathrm{d}x = \\int_1^e h(x)\\,\\mathrm{d}x \\\\\n" +
                "&= \\Big[\\ln(x) + (\\ln x)^2\\Big]_1^e \\\\\n" +
                "&= (\\ln e + (\\ln e)^2) - (\\ln 1 + (\\ln 1)^2) \\\\\n" +
                "&= (1 + 1^2) - (0 + 0) = 2 \\text{ unités d'aire.}\n" +
                "\\end{aligned}$$\n\n" +
                "**Calcul de $\\int_1^e f(x)\\,\\mathrm{d}x$ :** par linéarité de l’intégrale :\n" +
                "$$\\int_1^e f(x)\\,\\mathrm{d}x = \\int_1^e x\\,\\mathrm{d}x - \\int_1^e h(x)\\,\\mathrm{d}x = \\left[\\frac{x^2}{2}\\right]_1^e - 2 = \\frac{e^2 - 1}{2} - 2 = \\frac{e^2 - 5}{2}.$$",
              verification:
                "Numériquement, $\\frac{e^2 - 5}{2} \\approx 1{,}195 > 0$, cohérent avec $f(x) \\ge 0$ sur $[1\\,;\\,e]$ ($f(1)=0$ et $f(e) \\approx 1{,}614$, moyenne grossière $\\approx 0{,}8 \\times 1{,}72 \\approx 1{,}3$).",
              pitfalls:
                "Calculer $\\int_1^e (f(x) - x)\\,\\mathrm{d}x$ et obtenir une aire négative ($-2$) faute d’avoir exploité la position relative !"
            }
          ]
        },

        /* ---------------------------------------------------------------------
           SUJET 2 — EXERCICE 2 (5 pts)
           --------------------------------------------------------------------- */
        {
          number: 2,
          title: "QCM de synthèse (5 questions indépendantes entièrement justifiées)",
          points: 5,
          recommendedTime: "40 min",
          themes: ["Dénombrement", "Primitives", "Suites géométriques", "Espace", "Limites"],
          context:
            "Cet exercice est un questionnaire à choix multiples composé de **cinq questions indépendantes** (1 point chacune). Pour chaque question, une seule des quatre propositions A, B, C ou D est exacte. Une **justification complète et rigoureuse** est exigée pour obtenir la totalité des points.",
          svg: "",
          questions: [
            {
              label: "1",
              points: 1,
              statement:
                "**Dénombrement.** Un club scientifique compte $6$ filles et $5$ garçons. On souhaite former une délégation de $4$ élèves comportant exactement $2$ filles et $2$ garçons. Combien de délégations différentes peut-on constituer ?\n\n" +
                "- **A :** $25$ \\quad **B :** $150$ \\quad **C :** $330$ \\quad **D :** $600$",
              decoding:
                "Dans une délégation sans rôle hiérarchique, l’ordre ne compte pas : on utilise des **combinaisons**, puis le **principe multiplicatif** pour combiner le choix des filles et celui des garçons.",
              hint:
                "Calculez $\\binom{6}{2}$ et $\\binom{5}{2}$, puis multipliez ces deux nombres.",
              solution:
                "**Réponse exacte : B ($150$).**\n\n" +
                "L’ordre des membres dans la délégation n’intervient pas et les personnes choisies sont distinctes :\n" +
                "- il y a $\\binom{6}{2} = \\frac{6 \\times 5}{2} = 15$ façons de choisir $2$ filles parmi $6$ ;\n" +
                "- pour chacun de ces choix, il y a $\\binom{5}{2} = \\frac{5 \\times 4}{2} = 10$ façons de choisir $2$ garçons parmi $5$.\n\n" +
                "D’après le **principe multiplicatif**, le nombre total de délégations possibles est :\n" +
                "$$\\binom{6}{2} \\times \\binom{5}{2} = 15 \\times 10 = 150.$$",
              verification:
                "Le nombre total de délégations quelconques de $4$ élèves parmi $11$ est $\\binom{11}{4} = 330$ (distracteur C) ; notre résultat $150$ est bien inférieur à $330$.",
              pitfalls:
                "Additionner $15 + 10 = 25$ (distracteur A) au lieu de multiplier, ou multiplier les arrangements $30 \\times 20 = 600$ (distracteur D) en tenant compte à tort de l’ordre."
            },
            {
              label: "2",
              points: 1,
              statement:
                "**Primitives.** On considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = \\frac{e^{2x}}{(e^{2x} + 1)^2}$. Une primitive de $f$ sur $\\mathbb{R}$ est :\n\n" +
                "- **A :** $F(x) = \\frac{1}{2(e^{2x} + 1)}$ \\quad **B :** $F(x) = -\\frac{1}{2(e^{2x} + 1)}$\n" +
                "- **C :** $F(x) = -\\frac{1}{e^{2x} + 1}$ \\quad **D :** $F(x) = \\frac{1}{2}\\ln(e^{2x} + 1)$",
              decoding:
                "Forme $\\frac{u'}{u^2}$ à un facteur constant près. Deux réflexes gagnants : reconnaître $-\\left(\\frac{1}{u}\\right)' = \\frac{u'}{u^2}$ ET vérifier en redérivant la proposition choisie.",
              hint:
                "Posez $u(x) = e^{2x} + 1$, calculez $u'(x) = 2e^{2x}$, et souvenez-vous que $\\left(-\\frac{1}{u}\\right)' = \\frac{u'}{u^2}$.",
              solution:
                "**Réponse exacte : B ($F(x) = -\\frac{1}{2(e^{2x} + 1)}$).**\n\n" +
                "Posons $u(x) = e^{2x} + 1$. Alors $u$ est dérivable et strictement positive sur $\\mathbb{R}$, avec $u'(x) = 2e^{2x}$. On peut donc écrire :\n" +
                "$$f(x) = \\frac{1}{2} \\times \\frac{2e^{2x}}{(e^{2x} + 1)^2} = \\frac{1}{2} \\times \\frac{u'(x)}{u(x)^2}.$$\n" +
                "Comme une primitive de $\\frac{u'}{u^2}$ est $-\\frac{1}{u}$, une primitive de $f$ sur $\\mathbb{R}$ est :\n" +
                "$$F(x) = -\\frac{1}{2u(x)} = -\\frac{1}{2(e^{2x} + 1)}.$$",
              verification:
                "Contrôle par dérivation : $F'(x) = -\\frac{1}{2} \\times \\left(-\\frac{2e^{2x}}{(e^{2x}+1)^2}\\right) = \\frac{e^{2x}}{(e^{2x}+1)^2} = f(x)$. Imparable !",
              pitfalls:
                "Oublier le signe « $-$ » (distracteur A) ou le facteur $\\frac{1}{2}$ issu de $(e^{2x})' = 2e^{2x}$ (distracteur C), ou confondre $\\frac{u'}{u^2}$ avec $\\frac{u'}{u}$ (distracteur D)."
            },
            {
              label: "3",
              points: 1,
              statement:
                "**Suites géométriques.** Soit $(u_n)$ la suite géométrique de premier terme $u_0 = 3$ et de raison $q = \\frac{1}{3}$. On pose $S_n = \\sum_{k=0}^{n} u_k$. Quelle est la limite $\\lim_{n \\to +\\infty} S_n$ ?\n\n" +
                "- **A :** $3$ \\quad **B :** $\\frac{9}{2}$ \\quad **C :** $9$ \\quad **D :** $+\\infty$",
              decoding:
                "Formule de la somme des termes consécutifs d’une suite géométrique, puis limite de $q^{n+1}$ quand $|q| < 1$.",
              hint:
                "Attention au nombre de termes entre $k = 0$ et $k = n$ (il y en a $n + 1$) : $S_n = u_0 \\frac{1 - q^{n+1}}{1 - q}$.",
              solution:
                "**Réponse exacte : B ($\\frac{9}{2}$).**\n\n" +
                "Pour tout $n \\in \\mathbb{N}$, comme $q = \\frac{1}{3} \\neq 1$, la somme des $n + 1$ premiers termes de la suite géométrique $(u_n)$ vaut :\n" +
                "$$S_n = u_0 \\frac{1 - q^{n+1}}{1 - q} = 3 \\times \\frac{1 - \\left(\\frac{1}{3}\\right)^{n+1}}{1 - \\frac{1}{3}} = 3 \\times \\frac{3}{2}\\left(1 - \\left(\\frac{1}{3}\\right)^{n+1}\\right) = \\frac{9}{2}\\left(1 - \\left(\\frac{1}{3}\\right)^{n+1}\\right).$$\n\n" +
                "Comme $-1 < \\frac{1}{3} < 1$, on a $\\lim_{n \\to +\\infty} \\left(\\frac{1}{3}\\right)^{n+1} = 0$, d’où :\n" +
                "$$\\lim_{n \\to +\\infty} S_n = \\frac{9}{2}.$$",
              verification:
                "Premiers termes : $S_0 = 3$, $S_1 = 4$, $S_2 = 4{,}333\\dots$, $S_3 = 4{,}444\\dots \\to 4{,}5 = \\frac{9}{2}$.",
              pitfalls:
                "Diviser par $q = \\frac{1}{3}$ au lieu de $1 - q = \\frac{2}{3}$ (ce qui donnerait $9$, distracteur C)."
            },
            {
              label: "4",
              points: 1,
              statement:
                "**Géométrie dans l’espace.** Dans un repère orthonormé, on considère les droites $d_1$ et $d_2$ de représentations paramétriques :\n" +
                "$$d_1 : \\begin{cases} x = 1 + t \\\\ y = 2 - t \\\\ z = 3 + 2t \\end{cases} \\; (t \\in \\mathbb{R}) \\qquad \\text{et} \\qquad d_2 : \\begin{cases} x = 2 + 2s \\\\ y = 1 \\\\ z = 1 - s \\end{cases} \\; (s \\in \\mathbb{R}).$$\n" +
                "Les droites $d_1$ et $d_2$ sont :\n\n" +
                "- **A :** parallèles et strictement disjointes \\quad **B :** sécantes et perpendiculaires\n" +
                "- **C :** orthogonales et non coplanaires \\quad **D :** sécantes mais non perpendiculaires",
              decoding:
                "Piège classique du vocabulaire de géométrie dans l’espace : **orthogonales** signifie seulement $\\vec{u}_1 \\cdot \\vec{u}_2 = 0$, tandis que **perpendiculaires** exige **orthogonales ET sécantes** !",
              hint:
                "1) Comparez les vecteurs directeurs $\\vec{u}_1$ et $\\vec{u}_2$ (colinéarité ? produit scalaire ?). 2) Résolvez le système $M \\in d_1 \\cap d_2$ en utilisant bien deux paramètres distincts $t$ et $s$.",
              solution:
                "**Réponse exacte : C (orthogonales et non coplanaires).**\n\n" +
                "Un vecteur directeur de $d_1$ est $\\vec{u}_1(1\\,;\\,-1\\,;\\,2)$ et un vecteur directeur de $d_2$ est $\\vec{u}_2(2\\,;\\,0\\,;\\,-1)$.\n\n" +
                "1. **Colinéarité :** les coordonnées ne sont pas proportionnelles (la deuxième coordonnée de $\\vec{u}_2$ est nulle, pas celle de $\\vec{u}_1$), donc $d_1$ et $d_2$ ne sont pas parallèles (A éliminée).\n" +
                "2. **Orthogonalité :**\n" +
                "$$\\vec{u}_1 \\cdot \\vec{u}_2 = 1 \\times 2 + (-1) \\times 0 + 2 \\times (-1) = 2 - 2 = 0.$$\n" +
                "Les droites $d_1$ et $d_2$ sont donc **orthogonales** (D éliminée).\n" +
                "3. **Intersection :** cherchons s’il existe $(t, s) \\in \\mathbb{R}^2$ tel que :\n" +
                "$$\\begin{cases} 1 + t = 2 + 2s \\\\ 2 - t = 1 \\\\ 3 + 2t = 1 - s \\end{cases}$$\n" +
                "La deuxième équation impose $t = 1$. En reportant dans la première : $2 = 2 + 2s \\iff s = 0$.\n" +
                "Testons la troisième équation avec $(t, s) = (1, 0)$ : le membre de gauche vaut $3 + 2(1) = 5$, tandis que le membre de droite vaut $1 - 0 = 1 \\neq 5$.\n\n" +
                "Le système n’a **aucune solution** : les droites ne sont ni parallèles ni sécantes, donc elles sont **non coplanaires** (et orthogonales).",
              verification:
                "Pour $t = 1$, $M_1(2\\,;\\,1\\,;\\,5) \\in d_1$ ; pour $s = 0$, $M_2(2\\,;\\,1\\,;\\,1) \\in d_2$ : les deux droites passent à la verticale l’une de l’autre sans se couper !",
              pitfalls:
                "Répondre B dès que $\\vec{u}_1 \\cdot \\vec{u}_2 = 0$ sans vérifier l’intersection, ou oublier de changer le nom du paramètre ($s$ au lieu de $t$) dans la résolution du système."
            },
            {
              label: "5",
              points: 1,
              statement:
                "**Limites & Croissances comparées.** La limite $\\lim_{x \\to +\\infty} \\frac{\\ln(x^3 + 1)}{x}$ vaut :\n\n" +
                "- **A :** $0$ \\quad **B :** $1$ \\quad **C :** $3$ \\quad **D :** $+\\infty$",
              decoding:
                "Factorisation du terme dominant **à l’intérieur** du logarithme afin d’utiliser la propriété algébrique $\\ln(ab) = \\ln a + \\ln b$ et de se ramener au théorème de croissances comparées.",
              hint:
                "Écrivez $x^3 + 1 = x^3\\left(1 + \\frac{1}{x^3}\\right)$ pour tout $x > 0$.",
              solution:
                "**Réponse exacte : A ($0$).**\n\n" +
                "Pour tout $x > 0$, factorisons par le terme dominant $x^3$ dans le logarithme :\n" +
                "$$\\ln(x^3 + 1) = \\ln\\!\\left(x^3\\left(1 + \\frac{1}{x^3}\\right)\\right) = 3\\ln(x) + \\ln\\!\\left(1 + \\frac{1}{x^3}\\right).$$\n" +
                "En divisant par $x > 0$ :\n" +
                "$$\\frac{\\ln(x^3 + 1)}{x} = 3\\frac{\\ln(x)}{x} + \\frac{\\ln\\!\\left(1 + \\frac{1}{x^3}\\right)}{x}.$$\n\n" +
                "Or, par croissances comparées, $\\lim_{x \\to +\\infty} \\frac{\\ln(x)}{x} = 0$. De plus, $\\lim_{x \\to +\\infty} \\ln\\!\\left(1 + \\frac{1}{x^3}\\right) = \\ln(1) = 0$ et $\\lim_{x \\to +\\infty} \\frac{1}{x} = 0$. Par somme et produit :\n" +
                "$$\\lim_{x \\to +\\infty} \\frac{\\ln(x^3 + 1)}{x} = 0.$$",
              verification:
                "Pour $x = 1000$, $\\frac{\\ln(10^9 + 1)}{1000} \\approx \\frac{20{,}72}{1000} \\approx 0{,}021 \\to 0$.",
              pitfalls:
                "Croire que $\\ln(x^3 + 1) \\approx 3x$ (confusion grossière donnant C) ou écrire $\\ln(x^3 + 1) = \\ln(x^3) + \\ln(1)$ (faute algébrique majeure !)."
            }
          ]
        },

        /* ---------------------------------------------------------------------
           SUJET 2 — EXERCICE 3 (5 pts)
           --------------------------------------------------------------------- */
        {
          number: 3,
          title: "Géométrie dans un cube : coplanarité, plan médiateur, intersection et angle",
          points: 5,
          recommendedTime: "55 min",
          themes: ["Cube", "Coplanarité", "Plan médiateur", "Intersection droite-plan", "Angle & Produit scalaire"],
          context:
            "On considère un cube $ABCDEFGH$ d’arête $2$. On munit l’espace du repère orthonormé $\\left(A\\,;\\,\\frac{1}{2}\\overrightarrow{AB},\\,\\frac{1}{2}\\overrightarrow{AD},\\,\\frac{1}{2}\\overrightarrow{AE}\\right)$, dans lequel les sommets ont pour coordonnées :\n" +
            "$$A(0\\,;\\,0\\,;\\,0), \\; B(2\\,;\\,0\\,;\\,0), \\; C(2\\,;\\,2\\,;\\,0), \\; D(0\\,;\\,2\\,;\\,0), \\; E(0\\,;\\,0\\,;\\,2), \\; F(2\\,;\\,0\\,;\\,2), \\; G(2\\,;\\,2\\,;\\,2), \\; H(0\\,;\\,2\\,;\\,2).$$\n" +
            "On note $J$, $N$, $M$ et $L$ les milieux respectifs des arêtes $[BC]$, $[BF]$, $[EF]$ et $[EH]$.",
          svg:
            '<svg viewBox="0 0 540 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cube ABCDEFGH avec la diagonale AG, le plan BDE et les milieux J, N, M, L">' +
            '<rect width="540" height="280" rx="10" fill="#ffffff" stroke="#e2e8f0" stroke-width="1"/>' +
            '<text x="20" y="24" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#1e3a8a">Cube ABCDEFGH — Plan (BDE) et section par le plan médiateur de [AG]</text>' +
            '<line x1="145" y1="220" x2="225" y2="175" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="5,4"/>' +
            '<line x1="225" y1="175" x2="385" y2="175" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="5,4"/>' +
            '<line x1="225" y1="175" x2="225" y2="55" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="5,4"/>' +
            '<polygon points="305,220 225,175 145,100" fill="#eff6ff" fill-opacity="0.55" stroke="#0369a1" stroke-width="1.4" stroke-dasharray="4,3"/>' +
            '<rect x="145" y="100" width="160" height="120" fill="none" stroke="#0f172a" stroke-width="1.8"/>' +
            '<line x1="305" y1="220" x2="385" y2="175" stroke="#0f172a" stroke-width="1.8"/>' +
            '<line x1="305" y1="100" x2="385" y2="55" stroke="#0f172a" stroke-width="1.8"/>' +
            '<line x1="145" y1="100" x2="225" y2="55" stroke="#0f172a" stroke-width="1.8"/>' +
            '<line x1="385" y1="175" x2="385" y2="55" stroke="#0f172a" stroke-width="1.8"/>' +
            '<line x1="225" y1="55" x2="385" y2="55" stroke="#0f172a" stroke-width="1.8"/>' +
            '<line x1="145" y1="220" x2="385" y2="55" stroke="#b91c1c" stroke-width="1.8" stroke-dasharray="6,3"/>' +
            '<polyline points="345,197.5 305,160 225,100 185,77.5" fill="none" stroke="#b45309" stroke-width="2.2"/>' +
            '<circle cx="145" cy="220" r="3.5" fill="#0f172a"/>' +
            '<circle cx="305" cy="220" r="3.5" fill="#0f172a"/>' +
            '<circle cx="385" cy="175" r="3.5" fill="#0f172a"/>' +
            '<circle cx="225" cy="175" r="3.5" fill="#64748b"/>' +
            '<circle cx="145" cy="100" r="3.5" fill="#0f172a"/>' +
            '<circle cx="305" cy="100" r="3.5" fill="#0f172a"/>' +
            '<circle cx="385" cy="55" r="3.5" fill="#0f172a"/>' +
            '<circle cx="225" cy="55" r="3.5" fill="#0f172a"/>' +
            '<circle cx="345" cy="197.5" r="4.2" fill="#b45309"/>' +
            '<circle cx="305" cy="160" r="4.2" fill="#b45309"/>' +
            '<circle cx="225" cy="100" r="4.2" fill="#b45309"/>' +
            '<circle cx="185" cy="77.5" r="4.2" fill="#b45309"/>' +
            '<circle cx="225" cy="165" r="4" fill="#b91c1c"/>' +
            '<text x="128" y="232" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#0f172a">A</text>' +
            '<text x="307" y="236" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#0f172a">B</text>' +
            '<text x="394" y="180" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#0f172a">C</text>' +
            '<text x="208" y="172" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#64748b">D</text>' +
            '<text x="128" y="104" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#0f172a">E</text>' +
            '<text x="313" y="106" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#0f172a">F</text>' +
            '<text x="394" y="57" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#0f172a">G</text>' +
            '<text x="218" y="46" font-family="Georgia, serif" font-size="13" font-weight="bold" fill="#0f172a">H</text>' +
            '<text x="354" y="210" font-family="Georgia, serif" font-size="12.5" font-weight="bold" fill="#b45309">J</text>' +
            '<text x="314" y="164" font-family="Georgia, serif" font-size="12.5" font-weight="bold" fill="#b45309">N</text>' +
            '<text x="223" y="92" font-family="Georgia, serif" font-size="12.5" font-weight="bold" fill="#b45309">M</text>' +
            '<text x="172" y="72" font-family="Georgia, serif" font-size="12.5" font-weight="bold" fill="#b45309">L</text>' +
            '<text x="234" y="162" font-family="Georgia, serif" font-size="12" font-weight="bold" fill="#b91c1c">S</text>' +
            '<text x="412" y="100" font-family="Inter, sans-serif" font-size="11" fill="#b91c1c">● (AG) ⊥ (BDE)</text>' +
            '<text x="412" y="120" font-family="Inter, sans-serif" font-size="11" fill="#b45309">● J, N, M, L ∈ 𝒫</text>' +
            '</svg>',
          questions: [
            {
              label: "1",
              points: 1,
              statement:
                "Déterminer les coordonnées des points $J$, $N$, $M$ et $L$. Démontrer vectoriellement que ces quatre points sont coplanaires.",
              decoding:
                "Pour prouver que quatre points $J, N, M, L$ sont coplanaires sans utiliser encore d’équation de plan, on démontre qu’il existe deux réels $a, b$ tels que $\\overrightarrow{JL} = a\\overrightarrow{JN} + b\\overrightarrow{JM}$ (après avoir vérifié que $\\overrightarrow{JN}$ et $\\overrightarrow{JM}$ ne sont pas colinéaires).",
              hint:
                "Calculez les coordonnées des milieux, puis résolvez le système à $3$ équations et $2$ inconnues $\\overrightarrow{JL} = a\\overrightarrow{JN} + b\\overrightarrow{JM}$.",
              solution:
                "Par la formule des coordonnées du milieu :\n" +
                "- $J$ milieu de $[BC]$ : $J(2\\,;\\,1\\,;\\,0)$ ;\n" +
                "- $N$ milieu de $[BF]$ : $N(2\\,;\\,0\\,;\\,1)$ ;\n" +
                "- $M$ milieu de $[EF]$ : $M(1\\,;\\,0\\,;\\,2)$ ;\n" +
                "- $L$ milieu de $[EH]$ : $L(0\\,;\\,1\\,;\\,2)$.\n\n" +
                "Calculons les coordonnées des vecteurs issus de $J$ :\n" +
                "$$\\overrightarrow{JN}\\begin{pmatrix} 0 \\\\ -1 \\\\ 1 \\end{pmatrix}, \\qquad \\overrightarrow{JM}\\begin{pmatrix} -1 \\\\ -1 \\\\ 2 \\end{pmatrix}, \\qquad \\overrightarrow{JL}\\begin{pmatrix} -2 \\\\ 0 \\\\ 2 \\end{pmatrix}.$$\n\n" +
                "Cherchons deux réels $a$ et $b$ tels que $\\overrightarrow{JL} = a\\overrightarrow{JN} + b\\overrightarrow{JM}$ :\n" +
                "$$\\begin{cases} -2 = 0 \\cdot a - b \\\\ 0 = -a - b \\\\ 2 = a + 2b \\end{cases} \\iff \\begin{cases} b = 2 \\\\ a = -b = -2 \\\\ -2 + 2(2) = 2 \\; (\\text{vérifiée !}) \\end{cases}$$\n\n" +
                "Ainsi, $\\overrightarrow{JL} = -2\\overrightarrow{JN} + 2\\overrightarrow{JM}$. Le vecteur $\\overrightarrow{JL}$ étant combinaison linéaire de $\\overrightarrow{JN}$ et $\\overrightarrow{JM}$, **les quatre points $J$, $N$, $M$ et $L$ sont coplanaires**.",
              verification:
                "Contrôle des trois composantes de $-2\\overrightarrow{JN} + 2\\overrightarrow{JM}$ : $(0 - 2\\,;\\,2 - 2\\,;\\,-2 + 4) = (-2\\,;\\,0\\,;\\,2) = \\overrightarrow{JL}$. Exact !",
              pitfalls:
                "Oublier de vérifier que la **troisième** équation est bien satisfaite par les valeurs $(a, b)$ trouvées à partir des deux premières !"
            },
            {
              label: "2",
              points: 1,
              statement:
                "Déterminer une équation cartésienne du plan médiateur $\\mathcal{P}$ du segment $[AG]$, puis vérifier que les points $J$, $N$, $M$ et $L$ appartiennent tous à $\\mathcal{P}$.",
              decoding:
                "Le plan médiateur d’un segment $[AG]$ est le plan orthogonal à $(AG)$ passant par le milieu $\\Omega$ de $[AG]$.",
              hint:
                "Le vecteur $\\overrightarrow{AG}(2\\,;\\,2\\,;\\,2)$ est colinéaire à $\\vec{n}(1\\,;\\,1\\,;\\,1)$, et le milieu de $[AG]$ est le centre $\\Omega(1\\,;\\,1\\,;\\,1)$ du cube.",
              solution:
                "Le plan médiateur $\\mathcal{P}$ du segment $[AG]$ est le plan passant par le milieu $\\Omega$ de $[AG]$ et admettant $\\overrightarrow{AG}$ comme vecteur normal.\n\n" +
                "- Milieu de $[AG]$ : $\\Omega(1\\,;\\,1\\,;\\,1)$.\n" +
                "- Vecteur normal : $\\overrightarrow{AG}(2\\,;\\,2\\,;\\,2)$, donc $\\vec{n}(1\\,;\\,1\\,;\\,1) = \\frac{1}{2}\\overrightarrow{AG}$ est aussi un vecteur normal à $\\mathcal{P}$.\n\n" +
                "Une équation cartésienne de $\\mathcal{P}$ est donc de la forme $x + y + z + d = 0$. Comme $\\Omega(1\\,;\\,1\\,;\\,1) \\in \\mathcal{P}$, on obtient $1 + 1 + 1 + d = 0 \\iff d = -3$, soit :\n" +
                "$$\\mathcal{P} : x + y + z - 3 = 0.$$\n\n" +
                "**Vérification pour $J$, $N$, $M$ et $L$ :**\n" +
                "- $J(2\\,;\\,1\\,;\\,0)$ : $2 + 1 + 0 - 3 = 0 \\implies J \\in \\mathcal{P}$ ;\n" +
                "- $N(2\\,;\\,0\\,;\\,1)$ : $2 + 0 + 1 - 3 = 0 \\implies N \\in \\mathcal{P}$ ;\n" +
                "- $M(1\\,;\\,0\\,;\\,2)$ : $1 + 0 + 2 - 3 = 0 \\implies M \\in \\mathcal{P}$ ;\n" +
                "- $L(0\\,;\\,1\\,;\\,2)$ : $0 + 1 + 2 - 3 = 0 \\implies L \\in \\mathcal{P}$.\n\n" +
                "Les quatre points appartiennent bien à $\\mathcal{P}$ (on retrouve ainsi une seconde preuve de leur coplanarité ; en ajoutant les milieux de $[CD]$ et $[DH]$, on obtient l’hexagone régulier de section du cube).",
              verification:
                "Vérification métrique : $JA^2 = 2^2+1^2+0^2 = 5$ et $JG^2 = 0^2+1^2+2^2 = 5$, donc $JA = JG$, caractéristique du plan médiateur.",
              pitfalls:
                "Confondre plan médiateur (qui passe par le *milieu* $\\Omega$) avec le plan passant par $A$ ou par $G$."
            },
            {
              label: "3",
              points: 1,
              statement:
                "Démontrer que la droite $(AG)$ est orthogonale au plan $(BDE)$, puis donner une équation cartésienne du plan $(BDE)$.",
              decoding:
                "Un grand classique du cube : la grande diagonale $(AG)$ est orthogonale aux deux plans triangulaires $(BDE)$ et $(CFH)$, parallèles au plan médiateur $\\mathcal{P}$.",
              hint:
                "Calculez $\\overrightarrow{AG} \\cdot \\overrightarrow{BD}$ et $\\overrightarrow{AG} \\cdot \\overrightarrow{BE}$, sans oublier de justifier que $\\overrightarrow{BD}$ et $\\overrightarrow{BE}$ ne sont pas colinéaires.",
              solution:
                "Calculons les coordonnées des vecteurs :\n" +
                "$$\\overrightarrow{AG}\\begin{pmatrix} 2 \\\\ 2 \\\\ 2 \\end{pmatrix}, \\qquad \\overrightarrow{BD}\\begin{pmatrix} -2 \\\\ 2 \\\\ 0 \\end{pmatrix}, \\qquad \\overrightarrow{BE}\\begin{pmatrix} -2 \\\\ 0 \\\\ 2 \\end{pmatrix}.$$\n\n" +
                "Les vecteurs $\\overrightarrow{BD}$ et $\\overrightarrow{BE}$ ne sont pas colinéaires (leurs coordonnées ne sont pas proportionnelles). De plus :\n" +
                "$$\\overrightarrow{AG} \\cdot \\overrightarrow{BD} = 2(-2) + 2(2) + 2(0) = 0,$$\n" +
                "$$\\overrightarrow{AG} \\cdot \\overrightarrow{BE} = 2(-2) + 2(0) + 2(2) = 0.$$\n\n" +
                "Le vecteur directeur $\\overrightarrow{AG}$ étant orthogonal à deux vecteurs non colinéaires du plan $(BDE)$, **la droite $(AG)$ est orthogonale au plan $(BDE)$**.\n\n" +
                "Le vecteur $\\vec{n}(1\\,;\\,1\\,;\\,1)$ est donc normal à $(BDE)$, qui admet une équation de la forme $x + y + z + d = 0$. Comme $B(2\\,;\\,0\\,;\\,0) \\in (BDE)$, on obtient $2 + 0 + 0 + d = 0 \\iff d = -2$, d’où :\n" +
                "$$(BDE) : x + y + z - 2 = 0.$$",
              verification:
                "Contrôle immédiat : $D(0\\,;\\,2\\,;\\,0)$ vérifie $0+2+0-2=0$ et $E(0\\,;\\,0\\,;\\,2)$ vérifie $0+0+2-2=0$.",
              pitfalls:
                "Oublier de préciser que $\\overrightarrow{BD}$ et $\\overrightarrow{BE}$ sont non colinéaires."
            },
            {
              label: "4",
              points: 1,
              statement:
                "Déterminer une représentation paramétrique de la droite $(AG)$, les coordonnées du point d’intersection $S$ de $(AG)$ et $(BDE)$, puis la distance exacte de $A$ au plan $(BDE)$.",
              decoding:
                "Comme $(AG) \\perp (BDE)$, le point $S$ est automatiquement le **projeté orthogonal** de $A$ sur $(BDE)$, et la distance cherchée est tout simplement $AS$.",
              hint:
                "Utilisez le point $A(0\\,;\\,0\\,;\\,0)$ et le vecteur directeur $\\vec{n}(1\\,;\\,1\\,;\\,1)$ pour obtenir la paramétrisation la plus simple possible : $(x, y, z) = (t, t, t)$.",
              solution:
                "La droite $(AG)$ passe par $A(0\\,;\\,0\\,;\\,0)$ et admet $\\vec{n}(1\\,;\\,1\\,;\\,1) = \\frac{1}{2}\\overrightarrow{AG}$ comme vecteur directeur. Une représentation paramétrique de $(AG)$ est donc :\n" +
                "$$(AG) : \\begin{cases} x = t \\\\ y = t \\\\ z = t \\end{cases}, \\quad t \\in \\mathbb{R}.$$\n\n" +
                "Le point $S = (AG) \\cap (BDE)$ correspond au réel $t$ vérifiant l’équation de $(BDE)$ :\n" +
                "$$t + t + t - 2 = 0 \\iff 3t = 2 \\iff t = \\frac{2}{3}.$$\n" +
                "Ainsi, **$S\\left(\\frac{2}{3}\\,;\\,\\frac{2}{3}\\,;\\,\\frac{2}{3}\\right)$** (remarquons que $S$ est aussi le centre de gravité du triangle équilatéral $BDE$, et que $\\overrightarrow{AS} = \\frac{1}{3}\\overrightarrow{AG}$).\n\n" +
                "Comme $(AG) \\perp (BDE)$ et $S \\in (BDE)$, $S$ est le projeté orthogonal de $A$ sur $(BDE)$. La distance de $A$ au plan $(BDE)$ est donc :\n" +
                "$$d\\big(A, (BDE)\\big) = AS = \\sqrt{\\left(\\frac{2}{3}\\right)^2 + \\left(\\frac{2}{3}\\right)^2 + \\left(\\frac{2}{3}\\right)^2} = \\sqrt{3 \\times \\frac{4}{9}} = \\frac{2\\sqrt{3}}{3}.$$",
              verification:
                "Par la formule de la distance : $\\frac{|0 + 0 + 0 - 2|}{\\sqrt{1^2 + 1^2 + 1^2}} = \\frac{2}{\\sqrt{3}} = \\frac{2\\sqrt{3}}{3}$. Et $AG = 2\\sqrt{3}$, donc $AS = \\frac{1}{3}AG$.",
              pitfalls:
                "Oublier de justifier pourquoi $d(A, (BDE)) = AS$ (il faut rappeler que $(AS) \\perp (BDE)$)."
            },
            {
              label: "5",
              points: 1,
              statement:
                "Calculer le produit scalaire $\\overrightarrow{NJ} \\cdot \\overrightarrow{NM}$ ainsi que les longueurs $NJ$ et $NM$, puis en déduire la mesure exacte (en degrés) de l’angle géométrique $\\widehat{JNM}$.",
              decoding:
                "Application directe de la formule $\\overrightarrow{NJ} \\cdot \\overrightarrow{NM} = NJ \\times NM \\times \\cos\\left(\\widehat{JNM}\\right)$. Attention à bien prendre les deux vecteurs **issus du sommet $N$** de l’angle !",
              hint:
                "Calculez $\\overrightarrow{NJ}$ et $\\overrightarrow{NM}$ (et surtout pas $\\overrightarrow{JN}$ !), puis reconnaissez une valeur remarquable du cosinus.",
              solution:
                "Calculons les coordonnées des deux vecteurs issus du sommet $N(2\\,;\\,0\\,;\\,1)$ :\n" +
                "$$\\overrightarrow{NJ}\\begin{pmatrix} 2 - 2 \\\\ 1 - 0 \\\\ 0 - 1 \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ 1 \\\\ -1 \\end{pmatrix}, \\qquad \\overrightarrow{NM}\\begin{pmatrix} 1 - 2 \\\\ 0 - 0 \\\\ 2 - 1 \\end{pmatrix} = \\begin{pmatrix} -1 \\\\ 0 \\\\ 1 \\end{pmatrix}.$$\n\n" +
                "**Produit scalaire :**\n" +
                "$$\\overrightarrow{NJ} \\cdot \\overrightarrow{NM} = 0 \\times (-1) + 1 \\times 0 + (-1) \\times 1 = -1.$$\n\n" +
                "**Longueurs :**\n" +
                "$$NJ = \\sqrt{0^2 + 1^2 + (-1)^2} = \\sqrt{2}, \\qquad NM = \\sqrt{(-1)^2 + 0^2 + 1^2} = \\sqrt{2}.$$\n\n" +
                "**Mesure de l’angle $\\widehat{JNM}$ :**\n" +
                "$$\\cos\\left(\\widehat{JNM}\\right) = \\frac{\\overrightarrow{NJ} \\cdot \\overrightarrow{NM}}{NJ \\times NM} = \\frac{-1}{\\sqrt{2} \\times \\sqrt{2}} = -\\frac{1}{2}.$$\n" +
                "Comme $\\widehat{JNM} \\in [0°\\,;\\,180°]$, on en déduit la mesure exacte :\n" +
                "$$\\widehat{JNM} = 120° \\quad \\left(\\text{soit } \\frac{2\\pi}{3} \\text{ rad}\\right).$$",
              verification:
                "Géométriquement, $J, N, M, L$ sont quatre sommets consécutifs d’un hexagone régulier de côté $\\sqrt{2}$ : chaque angle intérieur vaut effectivement $120°$ !",
              pitfalls:
                "Calculer $\\overrightarrow{JN} \\cdot \\overrightarrow{NM}$ au lieu de $\\overrightarrow{NJ} \\cdot \\overrightarrow{NM}$ : cela inverse le signe du produit scalaire et donne $60°$ au lieu de $120°$ !"
            }
          ]
        },

        /* ---------------------------------------------------------------------
           SUJET 2 — EXERCICE 4 (5 pts)
           --------------------------------------------------------------------- */
        {
          number: 4,
          title: "Suite d’intégrales, intégration par parties, série de e et stabilité Python",
          points: 5,
          recommendedTime: "60 min",
          themes: ["Suites d’intégrales", "Intégration par parties", "Théorème des gendarmes", "Python"],
          context:
            "On considère la suite $(I_n)$ définie pour tout entier naturel $n$ par :\n" +
            "$$I_n = \\int_0^1 x^n e^{-x}\\,\\mathrm{d}x,$$\n" +
            "avec la convention $x^0 = 1$ pour tout $x \\in [0\\,;\\,1]$.\n\n" +
            "Dans la question 6, on s’intéresse au script Python suivant destiné à calculer une valeur approchée de $I_n$ par récurrence :\n" +
            "```python\n" +
            "from math import exp\n\n" +
            "def terme(n):\n" +
            "    I = 1 - exp(-1)\n" +
            "    for k in range(n):\n" +
            "        I = .........................\n" +
            "    return I\n" +
            "```",
          svg: "",
          questions: [
            {
              label: "1",
              points: 0.75,
              statement:
                "Calculer la valeur exacte de $I_0$, puis calculer la valeur exacte de $I_1$ à l’aide d’une intégration par parties.",
              decoding:
                "Mise en jambe indispensable : vérifier la maîtrise des intégrales de référence et de l’IPP avant de la généraliser au rang $n$ quelconque.",
              hint:
                "Pour $I_1$, choisissez $u(x) = x$ (qui se dérive en $1$) et $v'(x) = e^{-x}$.",
              solution:
                "**Calcul de $I_0$ :**\n" +
                "$$I_0 = \\int_0^1 e^{-x}\\,\\mathrm{d}x = \\Big[-e^{-x}\\Big]_0^1 = -e^{-1} - (-e^0) = 1 - e^{-1}.$$\n\n" +
                "**Calcul de $I_1$ :** posons $u(x) = x$ ($u'(x) = 1$) et $v'(x) = e^{-x}$ ($v(x) = -e^{-x}$). Les fonctions $u$ et $v$ sont dérivables à dérivées continues sur $[0\\,;\\,1]$. Par intégration par parties :\n" +
                "$$\\begin{aligned}\n" +
                "I_1 = \\int_0^1 x e^{-x}\\,\\mathrm{d}x &= \\Big[-x e^{-x}\\Big]_0^1 - \\int_0^1 (-e^{-x})\\,\\mathrm{d}x \\\\\n" +
                "&= (-e^{-1} - 0) + I_0 \\\\\n" +
                "&= -e^{-1} + (1 - e^{-1}) = 1 - 2e^{-1}.\n" +
                "\\end{aligned}$$",
              verification:
                "Numériquement : $I_0 \\approx 0{,}632$ et $I_1 \\approx 0{,}264$, tous deux dans $[0\\,;\\,1]$ avec $I_1 < I_0$.",
              pitfalls:
                "Oublier que $-(-e^0) = +1$, ou ne pas justifier la régularité des fonctions $u$ et $v$ avant d’appliquer l’IPP."
            },
            {
              label: "2",
              points: 1,
              statement:
                "Démontrer, à l’aide d’une intégration par parties, que pour tout entier naturel $n$ :\n" +
                "$$I_{n+1} = (n + 1)I_n - e^{-1}.$$\n" +
                "En déduire la valeur exacte de $I_2$.",
              decoding:
                "Généralisation exacte de la question 1 : on part de $I_{n+1}$ et on abaisse le degré de $x^{n+1}$ en dérivant $u(x) = x^{n+1}$.",
              hint:
                "Posez $u(x) = x^{n+1}$ et $v'(x) = e^{-x}$, puis évaluez le crochet $[-x^{n+1}e^{-x}]_0^1$ (valable pour tout $n \\ge 0$ car $n + 1 \\ge 1$, donc $0^{n+1} = 0$).",
              solution:
                "Soit $n \\in \\mathbb{N}$. Posons, pour tout $x \\in [0\\,;\\,1]$ :\n" +
                "$$\\begin{cases} u(x) = x^{n+1} \\\\ v'(x) = e^{-x} \\end{cases} \\qquad \\text{d'où} \\qquad \\begin{cases} u'(x) = (n + 1)x^n \\\\ v(x) = -e^{-x} \\end{cases}$$\n" +
                "Les fonctions $u$ et $v$ sont dérivables à dérivées continues sur $[0\\,;\\,1]$. Par intégration par parties :\n" +
                "$$\\begin{aligned}\n" +
                "I_{n+1} &= \\int_0^1 x^{n+1} e^{-x}\\,\\mathrm{d}x \\\\\n" +
                "&= \\Big[-x^{n+1}e^{-x}\\Big]_0^1 - \\int_0^1 (n + 1)x^n (-e^{-x})\\,\\mathrm{d}x \\\\\n" +
                "&= \\left(-1^{n+1}e^{-1} - 0^{n+1}e^0\\right) + (n + 1)\\int_0^1 x^n e^{-x}\\,\\mathrm{d}x \\\\\n" +
                "&= (n + 1)I_n - e^{-1},\n" +
                "\\end{aligned}$$\n" +
                "car $n + 1 \\ge 1$ entraîne $0^{n+1} = 0$.\n\n" +
                "**Calcul de $I_2$ :** en appliquant cette relation pour $n = 1$ :\n" +
                "$$I_2 = 2I_1 - e^{-1} = 2(1 - 2e^{-1}) - e^{-1} = 2 - 5e^{-1}.$$",
              verification:
                "Pour $n = 0$, la formule donne $I_1 = 1 \\cdot I_0 - e^{-1} = 1 - 2e^{-1}$, cohérent avec Q1 ! Et $I_2 = 2 - 5e^{-1} \\approx 0{,}161 \\in [0\\,;\\,I_1]$.",
              pitfalls:
                "Intégrer dans le mauvais sens ($u = e^{-x}, v' = x^{n+1}$) : cela fait monter le degré à $I_{n+2}$ au lieu de relier $I_{n+1}$ à $I_n$."
            },
            {
              label: "3",
              points: 0.75,
              statement:
                "Démontrer que pour tout $n \\in \\mathbb{N}$, $I_n \\ge 0$, puis étudier le sens de variation de la suite $(I_n)$. En déduire que la suite $(I_n)$ converge.",
              decoding:
                "Propriétés fondamentales de l’intégrale : **positivité** et **linéarité** (regrouper $I_{n+1} - I_n$ sous une seule intégrale, jamais essayer d’utiliser la récurrence ici !).",
              hint:
                "Factorisez l’intégrande de $I_{n+1} - I_n$ par $x^n e^{-x}$ et étudiez son signe pour $x \\in [0\\,;\\,1]$.",
              solution:
                "**Positivité :** pour tout $n \\in \\mathbb{N}$ et tout $x \\in [0\\,;\\,1]$, on a $x^n \\ge 0$ et $e^{-x} > 0$, donc $x^n e^{-x} \\ge 0$. Les bornes étant ordonnées ($0 \\le 1$), par positivité de l’intégrale, **$I_n \\ge 0$** pour tout $n \\in \\mathbb{N}$.\n\n" +
                "**Sens de variation :** pour tout $n \\in \\mathbb{N}$, par linéarité de l’intégrale :\n" +
                "$$I_{n+1} - I_n = \\int_0^1 \\left(x^{n+1} - x^n\\right)e^{-x}\\,\\mathrm{d}x = \\int_0^1 x^n(x - 1)e^{-x}\\,\\mathrm{d}x.$$\n" +
                "Or, pour tout $x \\in [0\\,;\\,1]$, $x^n \\ge 0$, $x - 1 \\le 0$ et $e^{-x} > 0$, donc $x^n(x - 1)e^{-x} \\le 0$. Par positivité (négativité) de l’intégrale sur $[0\\,;\\,1]$, $I_{n+1} - I_n \\le 0$.\n\n" +
                "La suite $(I_n)$ est donc **décroissante** et **minorée par $0$** : d’après le **théorème de convergence monotone**, elle **converge** vers une limite finie $\\ell \\ge 0$.",
              verification:
                "On a bien $I_0 \\approx 0{,}632 \\ge I_1 \\approx 0{,}264 \\ge I_2 \\approx 0{,}161 \\ge 0$.",
              pitfalls:
                "Oublier de préciser que les bornes sont dans l’ordre croissant ($0 \\le 1$) lorsqu’on utilise la positivité de l’intégrale."
            },
            {
              label: "4",
              points: 0.75,
              statement:
                "Démontrer que pour tout $n \\in \\mathbb{N}$, $0 \\le I_n \\le \\frac{1}{n + 1}$, puis déterminer $\\lim_{n \\to +\\infty} I_n$.",
              decoding:
                "Majoration de l’intégrande à l’aide d’une borne simple de $e^{-x}$ sur $[0\\,;\\,1]$, suivie du théorème des gendarmes.",
              hint:
                "Pour $x \\in [0\\,;\\,1]$, que vaut le maximum de $e^{-x}$ ? Intégrez ensuite l’inégalité $0 \\le x^n e^{-x} \\le x^n$.",
              solution:
                "Pour tout $x \\in [0\\,;\\,1]$, on a $-x \\le 0$, donc par croissance de la fonction exponentielle, $0 < e^{-x} \\le e^0 = 1$.\n" +
                "En multipliant par $x^n \\ge 0$ :\n" +
                "$$0 \\le x^n e^{-x} \\le x^n.$$\n\n" +
                "Par croissance de l’intégrale sur $[0\\,;\\,1]$ (puisque $0 \\le 1$) :\n" +
                "$$0 \\le I_n \\le \\int_0^1 x^n\\,\\mathrm{d}x = \\left[\\frac{x^{n+1}}{n + 1}\\right]_0^1 = \\frac{1}{n + 1}.$$\n\n" +
                "Comme $\\lim_{n \\to +\\infty} \\frac{1}{n + 1} = 0$, d’après le **théorème des gendarmes** :\n" +
                "$$\\lim_{n \\to +\\infty} I_n = 0.$$",
              verification:
                "Contrôle pour $n = 2$ : $0 \\le I_2 \\approx 0{,}161 \\le \\frac{1}{3} \\approx 0{,}333$. Exact !",
              pitfalls:
                "Oublier la minoration par $0$ (indispensable pour invoquer le théorème des gendarmes !)."
            },
            {
              label: "5",
              points: 0.75,
              statement:
                "Démontrer par récurrence que pour tout entier naturel $n$ :\n" +
                "$$\\frac{I_n}{n!} = 1 - e^{-1}\\sum_{k=0}^{n} \\frac{1}{k!}.$$\n" +
                "En déduire la valeur exacte de $\\lim_{n \\to +\\infty} \\sum_{k=0}^{n} \\frac{1}{k!}$.",
              decoding:
                "Question « joyau » de niveau mention Très Bien : en divisant la relation de récurrence $I_{n+1} = (n+1)I_n - e^{-1}$ par $(n+1)!$, le facteur $(n+1)$ disparaît miraculeusement et révèle le développement en série de $e$ !",
              hint:
                "Dans l’hérédité, divisez la relation de la question 2 par $(n + 1)!$ et remarquez que $\\frac{n + 1}{(n + 1)!} = \\frac{1}{n!}$.",
              solution:
                "Pour tout $n \\in \\mathbb{N}$, notons $\\mathcal{P}(n)$ la propriété : « $\\frac{I_n}{n!} = 1 - e^{-1}\\sum_{k=0}^{n} \\frac{1}{k!}$ ».\n\n" +
                "- **Initialisation ($n = 0$) :** comme $0! = 1$, le membre de gauche vaut $\\frac{I_0}{0!} = 1 - e^{-1}$, et celui de droite vaut $1 - e^{-1} \\times \\frac{1}{0!} = 1 - e^{-1}$. Donc $\\mathcal{P}(0)$ est vraie.\n" +
                "- **Hérédité :** soit $n \\in \\mathbb{N}$ tel que $\\mathcal{P}(n)$ soit vraie. En divisant l’égalité $I_{n+1} = (n + 1)I_n - e^{-1}$ par $(n + 1)!$ :\n" +
                "$$\\begin{aligned}\n" +
                "\\frac{I_{n+1}}{(n + 1)!} &= \\frac{(n + 1)I_n}{(n + 1)!} - \\frac{e^{-1}}{(n + 1)!} \\\\\n" +
                "&= \\frac{I_n}{n!} - \\frac{e^{-1}}{(n + 1)!} \\\\\n" +
                "&= 1 - e^{-1}\\sum_{k=0}^{n} \\frac{1}{k!} - \\frac{e^{-1}}{(n + 1)!} \\quad (\\text{par hypothèse de récurrence}) \\\\\n" +
                "&= 1 - e^{-1}\\sum_{k=0}^{n+1} \\frac{1}{k!}.\n" +
                "\\end{aligned}$$\n" +
                "Donc $\\mathcal{P}(n + 1)$ est vraie.\n" +
                "- **Conclusion :** la formule est démontrée pour tout $n \\in \\mathbb{N}$.\n\n" +
                "**Limite de la somme :** d’après la question 4, $0 \\le \\frac{I_n}{n!} \\le \\frac{1}{(n + 1)!} \\le \\frac{1}{n + 1}$, donc $\\lim_{n \\to +\\infty} \\frac{I_n}{n!} = 0$. En isolant la somme :\n" +
                "$$\\sum_{k=0}^{n} \\frac{1}{k!} = e\\left(1 - \\frac{I_n}{n!}\\right) \\xrightarrow[n \\to +\\infty]{} e.$$",
              verification:
                "Test pour $n = 2$ : $\\frac{I_2}{2!} = 1 - \\frac{5}{2}e^{-1} = 1 - e^{-1}\\left(1 + 1 + \\frac{1}{2}\\right)$. Exact !",
              pitfalls:
                "Se tromper dans la manipulation des factorielles ou oublier de multiplier par $e$ (l’inverse de $e^{-1}$) lors du passage à la limite."
            },
            {
              label: "6",
              points: 1,
              statement:
                "Compléter la ligne manquante de la fonction Python `terme(n)` pour qu’elle calcule $I_n$ à l’aide de la relation de récurrence de la question 2. Lorsqu’on exécute `terme(20)`, Python renvoie environ `-82.18`. Expliquer pourquoi ce résultat est mathématiquement absurde et quelle est l’origine numérique de ce phénomène.",
              decoding:
                "Question d’ouverture sur le calcul scientifique et l’algorithmique, devenue un grand classique des sujets de Terminale : comprendre l’**instabilité numérique** due à la multiplication répétée de l’erreur d’arrondi flottante.",
              hint:
                "Attention à l’indice `k` dans `range(n)` : `k` varie de $0$ à $n - 1$, donc à l’itération `k`, on passe de $I_k$ à $I_{k+1} = (k + 1)I_k - e^{-1}$ ! Ensuite, évaluez ce que devient une erreur initiale $\\varepsilon_0$ après $n$ multiplications successives par $1, 2, \\dots, n$.",
              solution:
                "**Complétion de la fonction :** dans `for k in range(n):`, la variable `k` parcourt $0, 1, \\dots, n - 1$. À l’étape `k`, la variable `I` contient $I_k$ et doit être mise à jour avec $I_{k+1} = (k + 1)I_k - e^{-1}$ :\n" +
                "```python\n" +
                "        I = (k + 1) * I - exp(-1)\n" +
                "```\n\n" +
                "**Contradiction mathématique :** d’après la question 4, pour $n = 20$, on doit avoir :\n" +
                "$$0 \\le I_{20} \\le \\frac{1}{21} \\approx 0{,}0476.$$\n" +
                "Le résultat affiché `-82.18` (déjà négatif dès `terme(18)` $\\approx -0{,}196$) est donc totalement aberrant.\n\n" +
                "**Explication numérique (instabilité exponentielle) :** en arithmétique flottante IEEE 754 (précision machine $\\approx 10^{-16}$), l’initialisation `1 - exp(-1)` comporte une minuscule erreur d’arrondi initiale $\\varepsilon_0$ de l’ordre de $10^{-16}$.\n" +
                "À chaque itération de la relation $I_{k+1} = (k + 1)I_k - e^{-1}$, l’erreur précédente est multipliée par $(k + 1)$ : au bout de $n$ étapes, l’erreur initiale $\\varepsilon_0$ est **amplifiée par $n!$**.\n" +
                "Or $20! \\approx 2{,}43 \\times 10^{18}$, donc :\n" +
                "$$20! \\times 10^{-16} \\approx 243,$$\n" +
                "ce qui détruit intégralement la valeur exacte (qui vaut environ $0{,}018$).",
              verification:
                "Note de l’Agrégé (CPGE) : pour calculer $I_{20}$ de façon stable, on inverse la récurrence en sens **descendant** : $I_k = \\frac{I_{k+1} + e^{-1}}{k + 1}$ en partant de $I_{30} \\approx 0$. L’erreur est alors *divisée* par $k + 1$ à chaque pas !",
              pitfalls:
                "Écrire `k * I - exp(-1)` au lieu de `(k + 1) * I - exp(-1)` : c’est un décalage d’indice fatal sur `range(n)` !"
            }
          ]
        }
      ]
    }
  );
})();
