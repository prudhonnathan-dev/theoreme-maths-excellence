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
    // TROISIÈME (3e) — PARTIE B : 16 nouveaux exercices (3e-5 à 3e-8)
    // =========================================================================

    // -------------------------------------------------------------------------
    // 3e-5 : Théorème de Thalès, réciproque, contraposée et homothéties
    // -------------------------------------------------------------------------
    {
      id: 'ex-3e-5-3',
      level: '3e',
      chapterId: '3e-5',
      title: 'Configuration papillon : calcul de longueurs avec le théorème de Thalès',
      difficulty: 1,
      duration: '12 min',
      tags: ['Thalès', 'Papillon', 'Longueurs', 'Socle'],
      statement:
        'Deux droites $(PM)$ et $(QN)$ sont sécantes en un point $O$ tel que $O \\in [PM]$ et $O \\in [QN]$ (configuration papillon). On sait que les droites $(PQ)$ et $(MN)$ sont parallèles, et l’on donne :\n' +
        '$$\n' +
        'OP = 3{,}6\\text{ cm}, \\qquad OM = 5{,}4\\text{ cm}, \\qquad OQ = 4{,}2\\text{ cm}, \\qquad MN = 7{,}5\\text{ cm}.\n' +
        '$$\n\n' +
        '1. Énoncer avec précision les hypothèses permettant d’appliquer le théorème de Thalès, puis écrire l’égalité des trois rapports de longueurs.\n\n' +
        '2. Simplifier le rapport $\\dfrac{OP}{OM}$ sous forme de fraction irréductible, puis calculer les longueurs exactes $ON$ et $PQ$.\n\n' +
        '3. Calculer les périmètres des triangles $OPQ$ et $OMN$, et vérifier que leur quotient est égal au rapport de Thalès.',
      hints: [
        'Toujours partir du sommet commun $O$ (centre du papillon) : les segments alignés sur une même droite se correspondent dans les quotients ($OP$ avec $OM$, $OQ$ avec $ON$).',
        'Pour simplifier $\\dfrac{3{,}6}{5{,}4}$, multiplier numérateur et dénominateur par $10$ afin d’obtenir $\\dfrac{36}{54}$, puis diviser par $18$.'
      ],
      solution:
        '**1. Hypothèses et égalité de Thalès**\n\n' +
        'Les droites $(PM)$ et $(QN)$ sont sécantes en $O$, et les droites $(PQ)$ et $(MN)$ sont parallèles.\n' +
        'D’après le **théorème de Thalès**, on a l’égalité des trois rapports :\n' +
        '$$\n' +
        '\\frac{OP}{OM} = \\frac{OQ}{ON} = \\frac{PQ}{MN}.\n' +
        '$$\n\n' +
        '**2. Rapport simplifié et calculs de $ON$ et $PQ$**\n\n' +
        'Simplifions le rapport connu :\n' +
        '$$\n' +
        '\\frac{OP}{OM} = \\frac{3{,}6}{5{,}4} = \\frac{36}{54} = \\frac{2 \\times 18}{3 \\times 18} = \\frac{2}{3}.\n' +
        '$$\n' +
        'En remplaçant dans l’égalité de Thalès, on obtient $\\dfrac{2}{3} = \\dfrac{4{,}2}{ON} = \\dfrac{PQ}{7{,}5}$.\n' +
        '- *Calcul de $ON$ :* par égalité des produits en croix,\n' +
        '$$\n' +
        'ON = \\frac{4{,}2 \\times 3}{2} = \\frac{12{,}6}{2} = 6{,}3\\text{ cm}.\n' +
        '$$\n' +
        '- *Calcul de $PQ$ :*\n' +
        '$$\n' +
        'PQ = \\frac{2 \\times 7{,}5}{3} = \\frac{15}{3} = 5\\text{ cm}.\n' +
        '$$\n\n' +
        '**3. Comparaison des périmètres**\n\n' +
        '- Périmètre de $OPQ$ : $\\mathcal{P}_{OPQ} = 3{,}6 + 4{,}2 + 5 = 12{,}8\\text{ cm}$.\n' +
        '- Périmètre de $OMN$ : $\\mathcal{P}_{OMN} = 5{,}4 + 6{,}3 + 7{,}5 = 19{,}2\\text{ cm}$.\n' +
        '- Quotient des périmètres :\n' +
        '$$\n' +
        '\\frac{\\mathcal{P}_{OPQ}}{\\mathcal{P}_{OMN}} = \\frac{12{,}8}{19{,}2} = \\frac{128}{192} = \\frac{2 \\times 64}{3 \\times 64} = \\frac{2}{3}.\n' +
        '$$\n' +
        'On retrouve bien le rapport $\\dfrac{2}{3}$ : toutes les longueurs (donc le périmètre) du triangle $OMN$ sont multipliées par $\\dfrac{2}{3}$ pour obtenir celles de $OPQ$.',
      agregNote:
        'Un réflexe de vérification immédiat en configuration papillon : ici $OP < OM$, donc le triangle $OPQ$ est le « petit » triangle et $OMN$ le « grand » ; on doit impérativement obtenir $ON > OQ$ ($6{,}3 > 4{,}2$) et $PQ < MN$ ($5 < 7{,}5$). Si un résultat contredit cet ordre, une fraction a été inversée !'
    },
    {
      id: 'ex-3e-5-4',
      level: '3e',
      chapterId: '3e-5',
      title: 'Réciproque et contraposée du théorème de Thalès (rédaction modèle Brevet)',
      difficulty: 2,
      duration: '18 min',
      tags: ['Thalès', 'Réciproque', 'Contraposée', 'Brevet'],
      statement:
        'Dans chacune des deux figures indépendantes ci-dessous, déterminer rigoureusement si les droites indiquées sont parallèles ou non (rédaction complète attendue au Brevet).\n\n' +
        '**Figure 1 (triangles emboîtés)**\n' +
        'Dans un triangle $RST$, on place le point $U$ sur le segment $[RS]$ et le point $V$ sur le segment $[RT]$ tels que :\n' +
        '$$\n' +
        'RU = 2{,}8\\text{ cm}, \\qquad RS = 7\\text{ cm}, \\qquad RV = 3{,}6\\text{ cm}, \\qquad VT = 5{,}4\\text{ cm}.\n' +
        '$$\n' +
        'Les droites $(UV)$ et $(ST)$ sont-elles parallèles ?\n\n' +
        '**Figure 2 (configuration papillon)**\n' +
        'Deux droites $(AE)$ et $(BD)$ sont sécantes en un point $C$ tel que $C \\in [AE]$ et $C \\in [BD]$. On donne :\n' +
        '$$\n' +
        'CA = 5\\text{ cm}, \\qquad CE = 7\\text{ cm}, \\qquad CB = 6\\text{ cm}, \\qquad CD = 8{,}5\\text{ cm}.\n' +
        '$$\n' +
        'Les droites $(AB)$ et $(DE)$ sont-elles parallèles ? *(Attention : ne pas conclure à l’aide de valeurs arrondies !)*',
      hints: [
        'Dans la Figure 1, attention au piège classique : l’énoncé donne $VT$ et non $RT$ ! Comme $V \\in [RT]$, calculer d’abord $RT = RV + VT$.',
        'Dans la Figure 2, pour comparer $\\dfrac{5}{7}$ et $\\dfrac{6}{8{,}5}$ sans aucune erreur d’arrondi, comparer leurs **produits en croix** exacts : $5 \\times 8{,}5$ et $7 \\times 6$.'
      ],
      solution:
        '**Figure 1 — Étude du parallélisme de $(UV)$ et $(ST)$**\n\n' +
        'Commençons par calculer la longueur totale $RT$. Puisque $V \\in [RT]$ :\n' +
        '$$\n' +
        'RT = RV + VT = 3{,}6 + 5{,}4 = 9\\text{ cm}.\n' +
        '$$\n' +
        'Calculons **séparément** les deux rapports de longueurs à partir du sommet commun $R$ :\n' +
        '- $\\dfrac{RU}{RS} = \\dfrac{2{,}8}{7} = \\dfrac{28}{70} = \\dfrac{2}{5} = 0{,}4$ ;\n' +
        '- $\\dfrac{RV}{RT} = \\dfrac{3{,}6}{9} = \\dfrac{36}{90} = \\dfrac{2}{5} = 0{,}4$.\n\n' +
        'On constate que :\n' +
        '1. $\\dfrac{RU}{RS} = \\dfrac{RV}{RT}$ ;\n' +
        '2. les points $R, U, S$ d’une part et $R, V, T$ d’autre part sont alignés **dans le même ordre** (car $U \\in [RS]$ et $V \\in [RT]$).\n\n' +
        'D’après la **réciproque du théorème de Thalès**, les droites **$(UV)$ et $(ST)$ sont parallèles**.\n\n' +
        '**Figure 2 — Étude du parallélisme de $(AB)$ et $(DE)$**\n\n' +
        'Les droites $(AE)$ et $(BD)$ sont sécantes en $C$. Calculons séparément les rapports :\n' +
        '- $\\dfrac{CA}{CE} = \\dfrac{5}{7}$ ;\n' +
        '- $\\dfrac{CB}{CD} = \\dfrac{6}{8{,}5} = \\dfrac{12}{17}$.\n\n' +
        'Comparons ces deux fractions de façon **exacte** à l’aide des produits en croix :\n' +
        '$$\n' +
        '5 \\times 17 = 85 \\qquad \\text{et} \\qquad 7 \\times 12 = 84 \\qquad (\\text{ou } 5 \\times 8{,}5 = 42{,}5 \\neq 42 = 7 \\times 6).\n' +
        '$$\n' +
        'Comme $85 \\neq 84$, on en déduit que $\\dfrac{CA}{CE} \\neq \\dfrac{CB}{CD}$.\n' +
        'Or, si les droites $(AB)$ et $(DE)$ étaient parallèles, le théorème de Thalès imposerait l’égalité de ces deux rapports.\n' +
        'D’après la **contraposée du théorème de Thalès**, les droites **$(AB)$ et $(DE)$ ne sont pas parallèles**.',
      agregNote:
        'La Figure 2 illustre un piège redoutable du Brevet : à la calculatrice, $\\frac{5}{7} \\approx 0{,}714$ et $\\frac{6}{8{,}5} \\approx 0{,}706$, qui s’arrondissent tous deux à $0{,}71$ au centième ! Un élève qui arrondit conclut à tort au parallélisme et perd tous les points. On ne compare **jamais** deux fractions avec des valeurs approchées : on utilise des fractions exactes ou les produits en croix !'
    },
    {
      id: 'ex-3e-5-5',
      level: '3e',
      chapterId: '3e-5',
      title: 'Homothétie de rapport négatif : images, longueurs et aires',
      difficulty: 3,
      duration: '20 min',
      tags: ['Homothétie', 'Rapport négatif', 'Aires', 'Pythagore'],
      statement:
        'Soit $ABC$ un triangle rectangle en $A$ tel que $AB = 6\\text{ cm}$ et $AC = 8\\text{ cm}$, et soit $O$ un point extérieur au triangle tel que $OA = 4\\text{ cm}$.\n' +
        'On note $h$ l’**homothétie de centre $O$ et de rapport $k = -1{,}5$**, qui transforme respectivement les points $A, B, C$ en $A\', B\', C\'$.\n\n' +
        '1. Décrire précisément la position du point $A\'$ par rapport aux points $O$ et $A$, puis calculer la longueur exacte $OA\'$.\n\n' +
        '2. Quelle est la nature exacte du triangle $A\'B\'C\'$ ? Calculer les longueurs exactes de ses trois côtés $A\'B\'$, $A\'C\'$ et $B\'C\'$.\n\n' +
        '3. Calculer l’aire $\\mathcal{A}$ du triangle $ABC$, puis déterminer de **deux façons différentes** l’aire $\\mathcal{A}\'$ du triangle $A\'B\'C\'$.\n\n' +
        '4. Par quelle homothétie de centre $O$ le triangle $ABC$ est-il l’image du triangle $A\'B\'C\'$ ? Préciser la valeur exacte (fractionnaire) de son rapport $k\'$.',
      hints: [
        'Pour une homothétie de rapport $k < 0$, un point et son image sont situés **de part et d’autre du centre $O$** sur la même droite, et les longueurs sont multipliées par $|k| = -k > 0$ (jamais par un nombre négatif !).',
        'Dans une homothétie de rapport $k$, les aires sont toujours multipliées par $k^2 > 0$. Pour vérifier par une deuxième méthode, utiliser la formule directe de l’aire du triangle rectangle $A\'B\'C\'$.'
      ],
      solution:
        '**1. Construction et position de $A\'$**\n\n' +
        'Le rapport $k = -1{,}5$ étant **négatif** :\n' +
        '- les points $O, A, A\'$ sont alignés et $A\'$ est situé sur la droite $(OA)$, **de l’autre côté de $O$ par rapport à $A$** (donc $O \\in [AA\']$) ;\n' +
        '- la distance $OA\'$ est obtenue en multipliant $OA$ par $|k| = 1{,}5$ :\n' +
        '$$\n' +
        'OA\' = |k| \\times OA = 1{,}5 \\times 4 = 6\\text{ cm}.\n' +
        '$$\n\n' +
        '**2. Nature et côtés du triangle $A\'B\'C\'$**\n\n' +
        '- *Nature :* Toute homothétie conserve les mesures d’angles (et donc la perpendicularité). Comme le triangle $ABC$ est rectangle en $A$, son image **$A\'B\'C\'$ est un triangle rectangle en $A\'$**.\n' +
        '- *Hypoténuse $BC$ :* Dans $ABC$ rectangle en $A$, d’après le théorème de Pythagore :\n' +
        '$$\n' +
        'BC^2 = AB^2 + AC^2 = 6^2 + 8^2 = 36 + 64 = 100 \\implies BC = \\sqrt{100} = 10\\text{ cm}.\n' +
        '$$\n' +
        '- *Longueurs des côtés de $A\'B\'C\'$ :* L’homothétie de rapport $k = -1{,}5$ est un agrandissement (avec retournement) de facteur $|k| = 1{,}5$ :\n' +
        '$$\n' +
        'A\'B\' = 1{,}5 \\times 6 = 9\\text{ cm}, \\qquad A\'C\' = 1{,}5 \\times 8 = 12\\text{ cm}, \\qquad B\'C\' = 1{,}5 \\times 10 = 15\\text{ cm}.\n' +
        '$$\n\n' +
        '**3. Aires de $ABC$ et $A\'B\'C\'$**\n\n' +
        'L’aire du triangle rectangle $ABC$ vaut :\n' +
        '$$\n' +
        '\\mathcal{A} = \\frac{AB \\times AC}{2} = \\frac{6 \\times 8}{2} = 24\\text{ cm}^2.\n' +
        '$$\n' +
        '- *Méthode 1 (effet sur les aires) :* Une homothétie de rapport $k$ multiplie les aires par $k^2 = (-1{,}5)^2 = 2{,}25$ (attention : le carré d’un négatif est positif !) :\n' +
        '$$\n' +
        '\\mathcal{A}\' = k^2 \\times \\mathcal{A} = 2{,}25 \\times 24 = 54\\text{ cm}^2.\n' +
        '$$\n' +
        '- *Méthode 2 (calcul direct dans $A\'B\'C\'$ rectangle en $A\'$) :*\n' +
        '$$\n' +
        '\\mathcal{A}\' = \\frac{A\'B\' \\times A\'C\'}{2} = \\frac{9 \\times 12}{2} = 54\\text{ cm}^2.\n' +
        '$$\n' +
        'Les deux méthodes concordent parfaitement.\n\n' +
        '**4. Homothétie réciproque**\n\n' +
        'Pour revenir de $A\'B\'C\'$ à $ABC$ en conservant le centre $O$, le rapport est l’inverse de $k = -\\dfrac{3}{2}$, soit :\n' +
        '$$\n' +
        'k\' = \\frac{1}{k} = -\\frac{2}{3}.\n' +
        '$$\n' +
        'Le triangle $ABC$ est donc l’image de $A\'B\'C\'$ par l’**homothétie de centre $O$ et de rapport $-\\dfrac{2}{3}$**.',
      agregNote:
        'Distinguez bien le rôle du **signe** de $k$ (qui indique le sens : même côté de $O$ si $k > 0$, côtés opposés si $k < 0$) et de sa **valeur absolue** $|k|$ (qui commande l’agrandissement si $|k| > 1$ ou la réduction si $|k| < 1$). Ici $k = -1{,}5 < -1$ est donc un **agrandissement**, et non une réduction !'
    },
    {
      id: 'ex-3e-5-6',
      level: '3e',
      chapterId: '3e-5',
      title: 'Double Thalès dans un trapèze et moyenne harmonique (Défi Majorant)',
      difficulty: 4,
      duration: '25 min',
      tags: ['Thalès', 'Trapèze', 'Papillon', 'Défi Majorant'],
      statement:
        'Soit $ABCD$ un trapèze de bases parallèles $[AB]$ et $[CD]$ telles que $AB = 6\\text{ cm}$ et $CD = 10\\text{ cm}$.\n' +
        'Ses diagonales $[AC]$ et $[BD]$ se coupent en un point $I$. On trace la droite parallèle aux bases passant par $I$ ; elle coupe le côté $[AD]$ en $E$ et le côté $[BC]$ en $F$.\n\n' +
        '1. En utilisant le théorème de Thalès dans une configuration papillon de centre $I$, calculer le rapport exact $\\dfrac{IA}{IC}$, puis en déduire les rapports $\\dfrac{AI}{AC}$ et $\\dfrac{BI}{BD}$.\n\n' +
        '2. En appliquant le théorème de Thalès dans le triangle $ADC$, calculer la longueur exacte $EI$.\n\n' +
        '3. Par un raisonnement analogue dans le triangle $BCD$, calculer la longueur exacte $IF$. Que peut-on conclure quant à la position du point $I$ sur le segment $[EF]$ ?\n\n' +
        '4. *Question Défi :* Calculer la longueur exacte $EF$, puis vérifier que $\\dfrac{1}{AB} + \\dfrac{1}{CD} = \\dfrac{2}{EF}$.',
      hints: [
        'À la question 1, sachant que $\\dfrac{IA}{IC} = \\dfrac{3}{5}$ et que $I \\in [AC]$, on peut exprimer $AC = IA + IC$ pour trouver la fraction exacte $\\dfrac{AI}{AC}$ (penser à $3$ parts sur $3 + 5 = 8$ parts !).',
        'Pour les questions 2 et 3, la droite $(EF)$ est parallèle à $(CD)$ : appliquer Thalès dans le triangle $ADC$ (avec $(EI) \\parallel (DC)$) puis dans le triangle $BCD$ (avec $(IF) \\parallel (DC)$).'
      ],
      solution:
        '**1. Rapports sur les diagonales**\n\n' +
        'Les droites $(AC)$ et $(BD)$ sont sécantes en $I$ et les bases $(AB)$ et $(CD)$ sont parallèles. D’après le **théorème de Thalès** (configuration papillon) :\n' +
        '$$\n' +
        '\\frac{IA}{IC} = \\frac{IB}{ID} = \\frac{AB}{CD} = \\frac{6}{10} = \\frac{3}{5}.\n' +
        '$$\n' +
        'Comme $I \\in [AC]$, on a $AC = IA + IC$. Or $IC = \\dfrac{5}{3}IA$, donc :\n' +
        '$$\n' +
        'AC = IA + \\frac{5}{3}IA = \\frac{8}{3}IA \\implies \\frac{AI}{AC} = \\frac{3}{8}.\n' +
        '$$\n' +
        'De même, comme $I \\in [BD]$ et $ID = \\dfrac{5}{3}IB$, on a $BD = IB + ID = \\dfrac{8}{3}IB$, d’où :\n' +
        '$$\n' +
        '\\frac{BI}{BD} = \\frac{3}{8}.\n' +
        '$$\n\n' +
        '**2. Calcul exact de $EI$**\n\n' +
        'Dans le triangle $ADC$, les points $A, E, D$ et $A, I, C$ sont alignés et $(EI) \\parallel (DC)$. D’après le théorème de Thalès :\n' +
        '$$\n' +
        '\\frac{EI}{DC} = \\frac{AI}{AC} = \\frac{3}{8}.\n' +
        '$$\n' +
        'On en déduit :\n' +
        '$$\n' +
        'EI = \\frac{3}{8} \\times CD = \\frac{3}{8} \\times 10 = \\frac{30}{8} = \\frac{15}{4} = 3{,}75\\text{ cm}.\n' +
        '$$\n\n' +
        '**3. Calcul exact de $IF$ et propriété du point $I$**\n\n' +
        'Dans le triangle $BCD$, les points $B, F, C$ et $B, I, D$ sont alignés et $(IF) \\parallel (DC)$. D’après le théorème de Thalès :\n' +
        '$$\n' +
        '\\frac{IF}{DC} = \\frac{BI}{BD} = \\frac{3}{8}.\n' +
        '$$\n' +
        'Ainsi :\n' +
        '$$\n' +
        'IF = \\frac{3}{8} \\times 10 = \\frac{15}{4} = 3{,}75\\text{ cm}.\n' +
        '$$\n' +
        'Puisque $I \\in [EF]$ et $EI = IF = 3{,}75\\text{ cm}$, le point **$I$ est le milieu du segment $[EF]$** !\n\n' +
        '**4. Longueur $EF$ et moyenne harmonique**\n\n' +
        'Comme $I \\in [EF]$, on a :\n' +
        '$$\n' +
        'EF = EI + IF = \\frac{15}{4} + \\frac{15}{4} = \\frac{15}{2} = 7{,}5\\text{ cm}.\n' +
        '$$\n' +
        'Vérifions l’égalité annoncée :\n' +
        '- Membre de gauche : $\\dfrac{1}{AB} + \\dfrac{1}{CD} = \\dfrac{1}{6} + \\dfrac{1}{10} = \\dfrac{5}{30} + \\dfrac{3}{30} = \\dfrac{8}{30} = \\dfrac{4}{15}$.\n' +
        '- Membre de droite : $\\dfrac{2}{EF} = \\dfrac{2}{15/2} = 2 \\times \\dfrac{2}{15} = \\dfrac{4}{15}$.\n\n' +
        'L’égalité $\\dfrac{1}{AB} + \\dfrac{1}{CD} = \\dfrac{2}{EF}$ est bien vérifiée !',
      agregNote:
        'Ce résultat magnifique est vrai dans **tout** trapèze de bases $a$ et $b$ : $I$ est toujours le milieu de $[EF]$ et la longueur $EF = \\frac{2ab}{a + b}$ est la **moyenne harmonique** des deux bases (toujours inférieure à la moyenne arithmétique $\\frac{a + b}{2}$, qui correspond au segment joignant les milieux des côtés non parallèles).'
    },

    // -------------------------------------------------------------------------
    // 3e-6 : Trigonométrie dans le triangle rectangle et relations fondamentales
    // -------------------------------------------------------------------------
    {
      id: 'ex-3e-6-3',
      level: '3e',
      chapterId: '3e-6',
      title: 'Choisir la bonne formule ($\\cos$, $\\sin$, $\\tan$) dans trois triangles rectangles',
      difficulty: 1,
      duration: '15 min',
      tags: ['Trigonométrie', 'CAH-SOH-TOA', 'Socle'],
      statement:
        'Dans chacun des trois triangles rectangles indépendants ci-dessous, identifier le rôle des côtés connus et cherchés (hypoténuse, côté adjacent, côté opposé), choisir la formule trigonométrique adaptée ($\\cos$, $\\sin$ ou $\\tan$) puis calculer la grandeur demandée.\n\n' +
        '1. **Triangle 1 :** $ABC$ est rectangle en $A$, $BC = 10\\text{ cm}$ et $\\widehat{ABC} = 37^\\circ$. Calculer $AB$ arrondi au millimètre près.\n' +
        '*(On donne $\\cos(37^\\circ) \\approx 0{,}7986$, $\\sin(37^\\circ) \\approx 0{,}6018$ et $\\tan(37^\\circ) \\approx 0{,}7536$.)*\n\n' +
        '2. **Triangle 2 :** $DEF$ est rectangle en $D$, $EF = 12\\text{ cm}$ et $DF = 5{,}4\\text{ cm}$. Calculer la mesure de l’angle $\\widehat{DEF}$ arrondie au degré près.\n' +
        '*(On donne $\\arcsin(0{,}45) \\approx 26{,}74^\\circ$ et $\\arccos(0{,}45) \\approx 63{,}26^\\circ$.)*\n\n' +
        '3. **Triangle 3 :** $IJK$ est rectangle en $J$, $IJ = 6\\text{ cm}$ et $\\widehat{JIK} = 52^\\circ$. Calculer $JK$ arrondi au millimètre près.\n' +
        '*(On donne $\\cos(52^\\circ) \\approx 0{,}6157$, $\\sin(52^\\circ) \\approx 0{,}7880$ et $\\tan(52^\\circ) \\approx 1{,}2799$.)*',
      hints: [
        'Avant d’écrire une formule, repérer d’abord l’angle droit pour identifier l’**hypoténuse** (le côté en face de l’angle droit), puis se placer au sommet de l’angle aigu pour nommer le côté **opposé** et le côté **adjacent**.',
        'Retenir le moyen mnémotechnique **CAH – SOH – TOA** : $\\cos = \\dfrac{\\text{Adj}}{\\text{Hyp}}$, $\\sin = \\dfrac{\\text{Opp}}{\\text{Hyp}}$, $\\tan = \\dfrac{\\text{Opp}}{\\text{Adj}}$.'
      ],
      solution:
        '**1. Triangle $ABC$ rectangle en $A$**\n\n' +
        'L’hypoténuse est $[BC]$. Par rapport à l’angle aigu $\\widehat{ABC}$ :\n' +
        '- on connaît l’hypoténuse $BC = 10\\text{ cm}$ ;\n' +
        '- on cherche le côté **adjacent** $[AB]$.\n\n' +
        'La formule adaptée est le **cosinus** :\n' +
        '$$\n' +
        '\\cos\\!\\left(\\widehat{ABC}\\right) = \\frac{AB}{BC} \\implies AB = BC \\times \\cos(37^\\circ) = 10 \\times \\cos(37^\\circ) \\approx 7{,}986\\text{ cm}.\n' +
        '$$\n' +
        'Arrondi au millimètre près ($0{,}1\\text{ cm}$), on obtient **$AB \\approx 8{,}0\\text{ cm}$**.\n\n' +
        '**2. Triangle $DEF$ rectangle en $D$**\n\n' +
        'L’hypoténuse est $[EF]$. Par rapport à l’angle aigu $\\widehat{DEF}$ :\n' +
        '- on connaît le côté **opposé** $DF = 5{,}4\\text{ cm}$ ;\n' +
        '- on connaît l’hypoténuse $EF = 12\\text{ cm}$.\n\n' +
        'La formule adaptée est le **sinus** :\n' +
        '$$\n' +
        '\\sin\\!\\left(\\widehat{DEF}\\right) = \\frac{DF}{EF} = \\frac{5{,}4}{12} = 0{,}45.\n' +
        '$$\n' +
        'À l’aide de la fonction réciproque $\\arcsin$ (en mode Degrés), $\\widehat{DEF} = \\arcsin(0{,}45) \\approx 26{,}74^\\circ$, soit **$\\widehat{DEF} \\approx 27^\\circ$** arrondi au degré près.\n\n' +
        '**3. Triangle $IJK$ rectangle en $J$**\n\n' +
        'L’hypoténuse est $[IK]$ (elle n’intervient pas). Par rapport à l’angle aigu $\\widehat{JIK}$ :\n' +
        '- on connaît le côté **adjacent** $IJ = 6\\text{ cm}$ ;\n' +
        '- on cherche le côté **opposé** $[JK]$.\n\n' +
        'La formule adaptée est la **tangente** :\n' +
        '$$\n' +
        '\\tan\\!\\left(\\widehat{JIK}\\right) = \\frac{JK}{IJ} \\implies JK = IJ \\times \\tan(52^\\circ) = 6 \\times \\tan(52^\\circ) \\approx 7{,}680\\text{ cm}.\n' +
        '$$\n' +
        'Arrondi au millimètre près, on obtient **$JK \\approx 7{,}7\\text{ cm}$**.',
      agregNote:
        'Au Brevet, ne jamais écrire une formule trigonométrique sans avoir écrit au préalable la phrase rituelle : « Dans le triangle ... **rectangle en** ... ». C’est l’hypothèse indispensable qui légitime l’usage de $\\cos$, $\\sin$ et $\\tan$, exactement comme pour Pythagore !'
    },
    {
      id: 'ex-3e-6-4',
      level: '3e',
      chapterId: '3e-6',
      title: 'Hauteur d’un sommet inaccessible par double triangle rectangle',
      difficulty: 2,
      duration: '20 min',
      tags: ['Trigonométrie', 'Tangente', 'Double triangle', 'Brevet'],
      statement:
        'Un géomètre veut déterminer la hauteur $h = HS$ d’une tour verticale dont le pied $H$ est situé sur un îlot au milieu d’un étang (donc inaccessible directement).\n' +
        'Depuis un point $A$ situé sur la berge horizontale, il mesure un angle d’élévation $\\widehat{HAS} = 35^\\circ$. Il recule ensuite de $30\\text{ m}$ dans l’alignement des points $H$ et $A$ jusqu’à un point $B$ (de sorte que $A \\in [HB]$ et $AB = 30\\text{ m}$), d’où il mesure $\\widehat{HBS} = 22^\\circ$. On néglige la hauteur de l’appareil de visée.\n\n' +
        '1. Dans le triangle $HAS$ rectangle en $H$, exprimer la distance $HA$ en fonction de $h$ et de $\\tan(35^\\circ)$.\n\n' +
        '2. De même, dans le triangle $HBS$ rectangle en $H$, exprimer $HB$ en fonction de $h$ et de $\\tan(22^\\circ)$.\n\n' +
        '3. En utilisant l’égalité $HB - HA = AB = 30$, démontrer que :\n' +
        '$$\n' +
        'h\\left(\\frac{1}{\\tan(22^\\circ)} - \\frac{1}{\\tan(35^\\circ)}\\right) = 30.\n' +
        '$$\n\n' +
        '4. En déduire la valeur exacte de $h$ (sous forme d’un quotient), puis la hauteur de la tour arrondie au décimètre près.\n' +
        '*(On donne $\\tan(35^\\circ) \\approx 0{,}7002$ et $\\tan(22^\\circ) \\approx 0{,}4040$.)*',
      hints: [
        'Dans un triangle rectangle où l’on relie la hauteur verticale $h$ (côté opposé) à la distance horizontale au pied $H$ (côté adjacent), on utilise $\\tan(\\theta) = \\dfrac{h}{d}$, d’où $d = \\dfrac{h}{\\tan(\\theta)}$.',
        'Une fois $HA$ et $HB$ exprimés en fonction de $h$, mettre $h$ en facteur dans $HB - HA = 30$, puis isoler $h$ en divisant $30$ par la parenthèse !'
      ],
      solution:
        '**1. Expression de $HA$**\n\n' +
        'Dans le triangle $HAS$ rectangle en $H$, la tangente de l’angle aigu $\\widehat{HAS}$ vaut :\n' +
        '$$\n' +
        '\\tan(35^\\circ) = \\frac{HS}{HA} = \\frac{h}{HA} \\implies HA = \\frac{h}{\\tan(35^\\circ)}.\n' +
        '$$\n\n' +
        '**2. Expression de $HB$**\n\n' +
        'Dans le triangle $HBS$ rectangle en $H$, la tangente de l’angle aigu $\\widehat{HBS}$ vaut :\n' +
        '$$\n' +
        '\\tan(22^\\circ) = \\frac{HS}{HB} = \\frac{h}{HB} \\implies HB = \\frac{h}{\\tan(22^\\circ)}.\n' +
        '$$\n\n' +
        '**3. Mise en équation**\n\n' +
        'Comme le point $A$ appartient au segment $[HB]$, on a $HB - HA = AB = 30\\text{ m}$. En remplaçant $HB$ et $HA$ par leurs expressions respectives :\n' +
        '$$\n' +
        '\\frac{h}{\\tan(22^\\circ)} - \\frac{h}{\\tan(35^\\circ)} = 30.\n' +
        '$$\n' +
        'En factorisant par $h$, on obtient bien :\n' +
        '$$\n' +
        'h\\left(\\frac{1}{\\tan(22^\\circ)} - \\frac{1}{\\tan(35^\\circ)}\\right) = 30.\n' +
        '$$\n\n' +
        '**4. Calcul exact puis approché de $h$**\n\n' +
        'En divisant par le facteur strictement positif entre parenthèses (car $22^\\circ < 35^\\circ \\implies \\tan(22^\\circ) < \\tan(35^\\circ)$) :\n' +
        '$$\n' +
        'h = \\frac{30}{\\dfrac{1}{\\tan(22^\\circ)} - \\dfrac{1}{\\tan(35^\\circ)}} = \\frac{30\\,\\tan(22^\\circ)\\tan(35^\\circ)}{\\tan(35^\\circ) - \\tan(22^\\circ)}.\n' +
        '$$\n' +
        'Application numérique :\n' +
        '- $\\dfrac{1}{\\tan(22^\\circ)} \\approx 2{,}4751$ et $\\dfrac{1}{\\tan(35^\\circ)} \\approx 1{,}4281$ ;\n' +
        '- leur différence vaut environ $1{,}0469$ ;\n' +
        '- d’où $h \\approx \\dfrac{30}{1{,}0469} \\approx 28{,}655\\text{ m}$.\n\n' +
        'Arrondie au décimètre près ($0{,}1\\text{ m}$), la hauteur de la tour mesure **$28{,}7\\text{ m}$**.',
      agregNote:
        'Cette méthode de **double visée** est le principe même de la triangulation géodésique (mesure de l’Everest ou du Mont-Blanc sans jamais poser un mètre ruban à la verticale du sommet !). Pensez toujours à conserver l’expression **littérale exacte** jusqu’à la toute dernière ligne avant de saisir les valeurs numériques à la calculatrice.'
    },
    {
      id: 'ex-3e-6-5',
      level: '3e',
      chapterId: '3e-6',
      title: 'Relations $\\cos^2 x + \\sin^2 x = 1$ et $\\tan x = \\frac{\\sin x}{\\cos x}$ sans calculatrice',
      difficulty: 3,
      duration: '20 min',
      tags: ['Trigonométrie', 'Relations fondamentales', 'Calcul exact'],
      statement:
        'Dans tout l’exercice, $x$ et $y$ désignent les mesures de deux angles aigus ($0^\\circ < x < 90^\\circ$ et $0^\\circ < y < 90^\\circ$). **L’usage de la calculatrice est interdit** : toutes les réponses doivent être exactes.\n\n' +
        '1. On sait que $\\sin(x) = \\dfrac{\\sqrt{5}}{3}$. Calculer les valeurs exactes de $\\cos(x)$ et de $\\tan(x)$.\n\n' +
        '2. On sait que $\\tan(y) = 2$.\n' +
        'a) Exprimer $\\sin(y)$ en fonction de $\\cos(y)$.\n' +
        'b) En reportant cette expression dans la relation fondamentale $\\cos^2(y) + \\sin^2(y) = 1$, déterminer les valeurs exactes de $\\cos(y)$ et de $\\sin(y)$ (écrites avec un dénominateur entier).\n\n' +
        '3. Démontrer que pour tout angle aigu $x$, on a l’identité :\n' +
        '$$\n' +
        '(\\cos x + \\sin x)^2 + (\\cos x - \\sin x)^2 = 2.\n' +
        '$$',
      hints: [
        'Pour un angle aigu, $\\cos$ et $\\sin$ sont tous deux **strictement positifs**, ce qui permet de passer sans ambiguïté de $\\cos^2(x)$ à $\\cos(x) = \\sqrt{\\cos^2(x)}$.',
        'À la question 3, développer les deux carrés à l’aide des identités remarquables $(a + b)^2$ et $(a - b)^2$ : les doubles produits s’annulent !'
      ],
      solution:
        '**1. Calculs exacts de $\\cos(x)$ et $\\tan(x)$**\n\n' +
        'D’après la relation fondamentale $\\cos^2(x) + \\sin^2(x) = 1$, on a :\n' +
        '$$\n' +
        '\\cos^2(x) = 1 - \\sin^2(x) = 1 - \\left(\\frac{\\sqrt{5}}{3}\\right)^2 = 1 - \\frac{5}{9} = \\frac{4}{9}.\n' +
        '$$\n' +
        'Comme $x$ est un angle aigu, $\\cos(x) > 0$, donc :\n' +
        '$$\n' +
        '\\cos(x) = \\sqrt{\\frac{4}{9}} = \\frac{2}{3}.\n' +
        '$$\n' +
        'Ensuite, à l’aide de $\\tan(x) = \\dfrac{\\sin(x)}{\\cos(x)}$ :\n' +
        '$$\n' +
        '\\tan(x) = \\frac{\\dfrac{\\sqrt{5}}{3}}{\\dfrac{2}{3}} = \\frac{\\sqrt{5}}{3} \\times \\frac{3}{2} = \\frac{\\sqrt{5}}{2}.\n' +
        '$$\n\n' +
        '**2. Calculs exacts de $\\cos(y)$ et $\\sin(y)$ à partir de $\\tan(y) = 2$**\n\n' +
        'a) Comme $y$ est aigu, $\\cos(y) \\neq 0$ et $\\tan(y) = \\dfrac{\\sin(y)}{\\cos(y)} = 2$, d’où :\n' +
        '$$\n' +
        '\\sin(y) = 2\\cos(y).\n' +
        '$$\n' +
        'b) Reportons dans $\\cos^2(y) + \\sin^2(y) = 1$ :\n' +
        '$$\n' +
        '\\cos^2(y) + \\bigl(2\\cos(y)\\bigr)^2 = 1 \\iff \\cos^2(y) + 4\\cos^2(y) = 1 \\iff 5\\cos^2(y) = 1 \\iff \\cos^2(y) = \\frac{1}{5}.\n' +
        '$$\n' +
        'Puisque $y$ est un angle aigu, $\\cos(y) > 0$, donc :\n' +
        '$$\n' +
        '\\cos(y) = \\frac{1}{\\sqrt{5}} = \\frac{\\sqrt{5}}{5}.\n' +
        '$$\n' +
        'On en déduit immédiatement :\n' +
        '$$\n' +
        '\\sin(y) = 2\\cos(y) = \\frac{2\\sqrt{5}}{5}.\n' +
        '$$\n' +
        '*(Vérification : $\\left(\\frac{\\sqrt{5}}{5}\\right)^2 + \\left(\\frac{2\\sqrt{5}}{5}\\right)^2 = \\frac{5}{25} + \\frac{20}{25} = \\frac{25}{25} = 1$.)*\n\n' +
        '**3. Démonstration de l’identité**\n\n' +
        'Développons le membre de gauche à l’aide des identités remarquables :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '(\\cos x + \\sin x)^2 + (\\cos x - \\sin x)^2\n' +
        '&= (\\cos^2 x + 2\\cos x\\sin x + \\sin^2 x) + (\\cos^2 x - 2\\cos x\\sin x + \\sin^2 x) \\\\\n' +
        '&= 2\\cos^2 x + 2\\sin^2 x \\\\\n' +
        '&= 2(\\cos^2 x + \\sin^2 x) = 2 \\times 1 = 2.\n' +
        '\\end{aligned}\n' +
        '$$',
      agregNote:
        'La question 2 montre qu’un seul des trois nombres $\\cos(y)$, $\\sin(y)$ ou $\\tan(y)$ suffit à déterminer exactement les deux autres pour un angle aigu ! On peut aussi retrouver $\\cos(y)$ géométriquement en traçant un triangle rectangle de côtés $1$ et $2$ (hypoténuse $\\sqrt{1^2 + 2^2} = \\sqrt{5}$).'
    },
    {
      id: 'ex-3e-6-6',
      level: '3e',
      chapterId: '3e-6',
      title: 'Valeurs exactes pour $30^\\circ$, $45^\\circ$ et $60^\\circ$ (Défi Majorant)',
      difficulty: 4,
      duration: '25 min',
      tags: ['Trigonométrie', 'Angles remarquables', 'Valeurs exactes', 'Défi Majorant'],
      statement:
        'L’objectif de ce problème est de démontrer géométriquement toutes les valeurs exactes des lignes trigonométriques de $30^\\circ$, $45^\\circ$ et $60^\\circ$, puis de les utiliser sans calculatrice.\n\n' +
        '1. **Angle de $45^\\circ$ :** Soit $ABCD$ un carré de côté $a > 0$.\n' +
        'Préciser la nature et les angles aigus du triangle $ABC$, calculer sa diagonale $AC$ en fonction de $a$, puis en déduire les valeurs exactes de $\\cos(45^\\circ)$, $\\sin(45^\\circ)$ et $\\tan(45^\\circ)$.\n\n' +
        '2. **Angles de $30^\\circ$ et $60^\\circ$ :** Soit $EFG$ un triangle équilatéral de côté $a > 0$, et $H$ le pied de la hauteur issue de $E$.\n' +
        'a) Justifier que $H$ est le milieu de $[FG]$, préciser les angles du triangle $EHF$ rectangle en $H$, puis montrer que $EH = \\dfrac{a\\sqrt{3}}{2}$.\n' +
        'b) En déduire les valeurs exactes de $\\cos(60^\\circ)$, $\\sin(60^\\circ)$, $\\tan(60^\\circ)$, puis celles de $\\cos(30^\\circ)$, $\\sin(30^\\circ)$, $\\tan(30^\\circ)$ (avec dénominateur entier).\n\n' +
        '3. **Application sans calculatrice :** Dans un triangle $PQR$, le pied $K$ de la hauteur issue de $P$ appartient au segment $[QR]$. On donne $PK = 6\\text{ cm}$, $\\widehat{PQK} = 45^\\circ$ et $\\widehat{PRK} = 30^\\circ$.\n' +
        'Calculer la longueur exacte $QR$ puis l’aire exacte du triangle $PQR$.',
      hints: [
        'Dans le carré de côté $a$, le triangle $ABC$ est rectangle isocèle en $B$, donc ses deux angles aigus valent $\\dfrac{90^\\circ}{2} = 45^\\circ$. Dans le triangle équilatéral, la hauteur issue de $E$ est aussi médiane et bissectrice.',
        'À la question 3, travailler séparément dans le triangle rectangle $PKQ$ (pour trouver $QK$) et dans le triangle rectangle $PKR$ (pour trouver $KR$), puis additionner $QR = QK + KR$ !'
      ],
      solution:
        '**1. Étude de l’angle de $45^\\circ$ dans le carré $ABCD$**\n\n' +
        'Le triangle $ABC$ est rectangle isocèle en $B$ ($AB = BC = a$), donc $\\widehat{BAC} = \\widehat{BCA} = \\dfrac{90^\\circ}{2} = 45^\\circ$.\n' +
        'D’après le théorème de Pythagore :\n' +
        '$$\n' +
        'AC^2 = AB^2 + BC^2 = a^2 + a^2 = 2a^2 \\implies AC = a\\sqrt{2}.\n' +
        '$$\n' +
        'On en déduit (en simplifiant par $a > 0$) :\n' +
        '$$\n' +
        '\\cos(45^\\circ) = \\frac{AB}{AC} = \\frac{a}{a\\sqrt{2}} = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}, \\qquad \\sin(45^\\circ) = \\frac{BC}{AC} = \\frac{\\sqrt{2}}{2}, \\qquad \\tan(45^\\circ) = \\frac{BC}{AB} = \\frac{a}{a} = 1.\n' +
        '$$\n\n' +
        '**2. Étude des angles de $30^\\circ$ et $60^\\circ$ dans le triangle équilatéral $EFG$**\n\n' +
        'a) Dans un triangle équilatéral, la hauteur $(EH)$ issue de $E$ est confondue avec la médiane et la bissectrice issues de $E$ : donc $H$ est le milieu de $[FG]$ (d’où $FH = \\dfrac{a}{2}$), $\\widehat{EFH} = 60^\\circ$ et $\\widehat{FEH} = \\dfrac{60^\\circ}{2} = 30^\\circ$.\n' +
        'Dans le triangle $EHF$ rectangle en $H$, d’après le théorème de Pythagore :\n' +
        '$$\n' +
        'EH^2 = EF^2 - FH^2 = a^2 - \\left(\\frac{a}{2}\\right)^2 = a^2 - \\frac{a^2}{4} = \\frac{3a^2}{4} \\implies EH = \\frac{a\\sqrt{3}}{2}.\n' +
        '$$\n' +
        'b) Dans le triangle $EHF$ rectangle en $H$ (après simplification par $a > 0$) :\n' +
        '- *Pour $60^\\circ$ ($\\widehat{EFH}$) :*\n' +
        '$$\n' +
        '\\cos(60^\\circ) = \\frac{FH}{EF} = \\frac{1}{2}, \\qquad \\sin(60^\\circ) = \\frac{EH}{EF} = \\frac{\\sqrt{3}}{2}, \\qquad \\tan(60^\\circ) = \\frac{EH}{FH} = \\sqrt{3}.\n' +
        '$$\n' +
        '- *Pour $30^\\circ$ ($\\widehat{FEH}$) :*\n' +
        '$$\n' +
        '\\cos(30^\\circ) = \\frac{EH}{EF} = \\frac{\\sqrt{3}}{2}, \\qquad \\sin(30^\\circ) = \\frac{FH}{EF} = \\frac{1}{2}, \\qquad \\tan(30^\\circ) = \\frac{FH}{EH} = \\frac{1}{\\sqrt{3}} = \\frac{\\sqrt{3}}{3}.\n' +
        '$$\n\n' +
        '**3. Application au triangle $PQR$**\n\n' +
        '- Dans le triangle $PKQ$ rectangle en $K$ :\n' +
        '$$\n' +
        '\\tan(45^\\circ) = \\frac{PK}{QK} \\implies 1 = \\frac{6}{QK} \\implies QK = 6\\text{ cm}.\n' +
        '$$\n' +
        '- Dans le triangle $PKR$ rectangle en $K$ :\n' +
        '$$\n' +
        '\\tan(30^\\circ) = \\frac{PK}{KR} \\implies \\frac{\\sqrt{3}}{3} = \\frac{6}{KR} \\implies KR = \\frac{18}{\\sqrt{3}} = \\frac{18\\sqrt{3}}{3} = 6\\sqrt{3}\\text{ cm}.\n' +
        '$$\n' +
        '- Comme $K \\in [QR]$, la base totale vaut :\n' +
        '$$\n' +
        'QR = QK + KR = 6 + 6\\sqrt{3} = 6(1 + \\sqrt{3})\\text{ cm}.\n' +
        '$$\n' +
        '- Enfin, l’aire exacte du triangle $PQR$ vaut :\n' +
        '$$\n' +
        '\\mathcal{A}_{PQR} = \\frac{QR \\times PK}{2} = \\frac{6(1 + \\sqrt{3}) \\times 6}{2} = 18(1 + \\sqrt{3})\\text{ cm}^2.\n' +
        '$$',
      agregNote:
        'Ce tableau des angles remarquables ($30^\\circ, 45^\\circ, 60^\\circ$) sera au cœur de la trigonométrie au lycée (en radians : $\\frac{\\pi}{6}, \\frac{\\pi}{4}, \\frac{\\pi}{3}$). Remarquez la symétrie des angles complémentaires : $\\sin(30^\\circ) = \\cos(60^\\circ)$ et $\\cos(30^\\circ) = \\sin(60^\\circ)$ car $30^\\circ + 60^\\circ = 90^\\circ$ !'
    },

    // -------------------------------------------------------------------------
    // 3e-7 : Géométrie dans l'espace : sphère, boule, sections et réductions
    // -------------------------------------------------------------------------
    {
      id: 'ex-3e-7-3',
      level: '3e',
      chapterId: '3e-7',
      title: 'Aire d’une sphère et volume d’une boule : ballon de basket et planète Terre',
      difficulty: 1,
      duration: '15 min',
      tags: ['Espace', 'Sphère', 'Boule', 'Conversions', 'Socle'],
      statement:
        '1. **Un ballon de basket officiel** (taille $7$) est assimilé à une sphère de **diamètre** $D = 24\\text{ cm}$.\n' +
        'a) Calculer la valeur exacte (en fonction de $\\pi$), puis l’arrondi au $\\text{cm}^2$ près, de la surface de cuir nécessaire pour fabriquer ce ballon.\n' +
        'b) Calculer le volume exact d’air (en $\\text{cm}^3$) contenu dans ce ballon, puis convertir ce volume en **litres** (arrondi au dixième).\n\n' +
        '2. **La planète Terre** est assimilée à une boule de rayon $R_T = 6\\,371\\text{ km}$.\n' +
        'a) Calculer l’aire totale de la surface terrestre en $\\text{km}^2$ et exprimer le résultat en notation scientifique arrondi à $3$ chiffres significatifs.\n' +
        'b) Sachant que les mers et océans recouvrent environ $71\\,\\%$ de la surface du globe, estimer en millions de $\\text{km}^2$ (à l’unité près) la superficie des terres émergées.',
      hints: [
        'Piège classique à la question 1 : l’énoncé donne le **diamètre** $D = 24\\text{ cm}$, il faut donc diviser par $2$ pour obtenir le rayon $R = 12\\text{ cm}$ avant d’appliquer $4\\pi R^2$ et $\\dfrac{4}{3}\\pi R^3$ !',
        'Rappel de conversion : $1\\text{ L} = 1\\text{ dm}^3 = 1\\,000\\text{ cm}^3$. Et pour les terres émergées, leur proportion est $100\\,\\% - 71\\,\\% = 29\\,\\%$.'
      ],
      solution:
        '**1. Ballon de basket ($D = 24\\text{ cm}$)**\n\n' +
        'Le rayon du ballon est $R = \\dfrac{D}{2} = \\dfrac{24}{2} = 12\\text{ cm}$.\n\n' +
        'a) *Aire de la sphère :*\n' +
        '$$\n' +
        '\\mathcal{A} = 4\\pi R^2 = 4\\pi \\times 12^2 = 4\\pi \\times 144 = 576\\pi\\text{ cm}^2.\n' +
        '$$\n' +
        'Comme $576\\pi \\approx 1\\,809{,}56$, la surface de cuir vaut environ **$1\\,810\\text{ cm}^2$** (arrondie au $\\text{cm}^2$ près).\n\n' +
        'b) *Volume de la boule :*\n' +
        '$$\n' +
        '\\mathcal{V} = \\frac{4}{3}\\pi R^3 = \\frac{4}{3}\\pi \\times 12^3 = \\frac{4}{3}\\pi \\times 1\\,728 = 2\\,304\\pi\\text{ cm}^3.\n' +
        '$$\n' +
        'Or $2\\,304\\pi \\approx 7\\,238{,}23\\text{ cm}^3$. Comme $1\\text{ L} = 1\\,000\\text{ cm}^3$, on divise par $1\\,000$ :\n' +
        '$$\n' +
        '\\mathcal{V} \\approx 7{,}238\\text{ L} \\approx 7{,}2\\text{ L}.\n' +
        '$$\n\n' +
        '**2. Superficie de la Terre ($R_T = 6\\,371\\text{ km}$)**\n\n' +
        'a) L’aire totale de la sphère terrestre vaut :\n' +
        '$$\n' +
        '\\mathcal{A}_T = 4\\pi R_T^2 = 4\\pi \\times 6\\,371^2 = 162\\,358\\,564\\,\\pi \\approx 510\\,064\\,472\\text{ km}^2.\n' +
        '$$\n' +
        'En notation scientifique à $3$ chiffres significatifs : **$\\mathcal{A}_T \\approx 5{,}10 \\times 10^8\\text{ km}^2$** (soit environ $510$ millions de $\\text{km}^2$).\n\n' +
        'b) Les terres émergées représentent $100\\,\\% - 71\\,\\% = 29\\,\\%$ de la surface totale :\n' +
        '$$\n' +
        '\\mathcal{A}_{\\text{terres}} = 0{,}29 \\times \\mathcal{A}_T \\approx 0{,}29 \\times 510{,}06\\text{ millions de km}^2 \\approx 147{,}9\\text{ millions de km}^2.\n' +
        '$$\n' +
        'La superficie des continents et îles est donc d’environ **$148$ millions de $\\text{km}^2$**.',
      agregNote:
        'Surlignez toujours le mot **diamètre** ou **rayon** dès la lecture d’un énoncé de géométrie dans l’espace ! Confondre $D$ et $R$ multiplie l’aire par $4$ et le volume par $8$ — une erreur immédiatement détectable par un ordre de grandeur (un ballon de basket ne contient évidemment pas $58$ litres d’air !).'
    },
    {
      id: 'ex-3e-7-4',
      level: '3e',
      chapterId: '3e-7',
      title: 'Section plane d’une sphère : lampe tronquée et Pythagore en 3D',
      difficulty: 2,
      duration: '18 min',
      tags: ['Espace', 'Sphère', 'Section plane', 'Pythagore'],
      statement:
        'Une lampe design est fabriquée à partir d’une sphère de verre creuse de centre $O$ et de rayon $R = 17\\text{ cm}$. Pour qu’elle repose à plat sur une table, sa partie inférieure a été découpée selon un plan horizontal $\\mathcal{P}$ (situé en dessous du centre $O$). Le cercle de contact avec la table mesure $16\\text{ cm}$ de diamètre.\n\n' +
        '1. On note $H$ le centre du cercle de base (projeté orthogonal de $O$ sur le plan $\\mathcal{P}$) et $M$ un point de ce cercle. Justifier que le triangle $OHM$ est rectangle en $H$, puis calculer la distance exacte $OH$.\n\n' +
        '2. En déduire la hauteur totale de la lampe posée sur la table.\n\n' +
        '3. Pour évacuer la chaleur de l’ampoule, on découpe également une ouverture circulaire horizontale en haut de la lampe, selon un plan $\\mathcal{P}\'$ situé à $4\\text{ cm}$ du pôle supérieur $N$ de la sphère.\n' +
        'Calculer le rayon exact (sous la forme $a\\sqrt{b}$ avec $b$ le plus petit possible) puis arrondi au millimètre près de cette ouverture supérieure.',
      hints: [
        'Dans le triangle $OHM$ rectangle en $H$, on connaît cette fois l’hypoténuse $OM = R = 17\\text{ cm}$ et le rayon de section $HM = \\dfrac{16}{2} = 8\\text{ cm}$ : appliquer le théorème de Pythagore pour calculer $OH$.',
        'Pour la question 2, le pôle supérieur $N$ est à distance $R$ au-dessus de $O$, et la table est à distance $OH$ en dessous de $O$ ! Pour la question 3, le centre $H\'$ du cercle supérieur vérifie $OH\' = ON - NH\' = 17 - 4 = 13\\text{ cm}$.'
      ],
      solution:
        '**1. Calcul de la distance $OH$**\n\n' +
        'Par définition du projeté orthogonal, la droite $(OH)$ est perpendiculaire au plan $\\mathcal{P}$, donc à toute droite de $\\mathcal{P}$ passant par $H$, en particulier $(HM)$. Le triangle $OHM$ est donc **rectangle en $H$**.\n' +
        'De plus, $M$ appartient à la sphère donc $OM = R = 17\\text{ cm}$, et le rayon du cercle de base vaut $HM = \\dfrac{16}{2} = 8\\text{ cm}$.\n' +
        'D’après le théorème de Pythagore :\n' +
        '$$\n' +
        'OM^2 = OH^2 + HM^2 \\implies OH^2 = 17^2 - 8^2 = 289 - 64 = 225.\n' +
        '$$\n' +
        'Comme $OH > 0$, on obtient **$OH = \\sqrt{225} = 15\\text{ cm}$**.\n\n' +
        '**2. Hauteur totale de la lampe**\n\n' +
        'Le centre $O$ se situant au-dessus du plan de la table $\\mathcal{P}$, les points $N, O, H$ sont alignés dans cet ordre sur l’axe vertical de la sphère. La hauteur totale avant la découpe supérieure vaut donc :\n' +
        '$$\n' +
        'NH = NO + OH = 17 + 15 = 32\\text{ cm}.\n' +
        '$$\n' +
        '*(On a en effet retiré en bas une calotte de hauteur $17 - 15 = 2\\text{ cm}$ sur le diamètre total de $34\\text{ cm}$.)*\n\n' +
        '**3. Rayon de l’ouverture supérieure**\n\n' +
        'Notons $H\'$ le centre de cette section et $M\'$ un point de son bord. Puisque le plan $\\mathcal{P}\'$ se situe à $4\\text{ cm}$ du pôle supérieur $N$ ($H\' \\in [ON]$ avec $NH\' = 4\\text{ cm}$) :\n' +
        '$$\n' +
        'OH\' = ON - NH\' = 17 - 4 = 13\\text{ cm}.\n' +
        '$$\n' +
        'Dans le triangle $OH\'M\'$ rectangle en $H\'$ d’hypoténuse $OM\' = 17\\text{ cm}$, d’après le théorème de Pythagore :\n' +
        '$$\n' +
        'H\'M\'^2 = OM\'^2 - OH\'^2 = 17^2 - 13^2 = 289 - 169 = 120.\n' +
        '$$\n' +
        'Comme $H\'M\' > 0$ :\n' +
        '$$\n' +
        'r\' = \\sqrt{120} = \\sqrt{4 \\times 30} = 2\\sqrt{30}\\text{ cm}.\n' +
        '$$\n' +
        'Or $2\\sqrt{30} \\approx 10{,}954\\text{ cm}$. Arrondi au millimètre près ($0{,}1\\text{ cm}$), le rayon de l’ouverture supérieure vaut **$11{,}0\\text{ cm}$**.',
      agregNote:
        'Un grand classique de 3D ramené à la 2D : faites toujours un **croquis en coupe verticale** passant par le centre $O$ ! Le schéma montre immédiatement pourquoi la hauteur totale est $R + OH$ (et non $R - OH$) et pourquoi $OH\' = R - 4$. Notez aussi la remarque sur l’arrondi : $10{,}954\\dots$ arrondi au dixième donne bien $11{,}0$ (le zéro final indique la précision au millimètre).'
    },
    {
      id: 'ex-3e-7-5',
      level: '3e',
      chapterId: '3e-7',
      title: 'Tronc de cône par réduction : lois en $k$, $k^2$ et $k^3$',
      difficulty: 3,
      duration: '20 min',
      tags: ['Agrandissement-réduction', 'Cône', 'Tronc de cône', 'Volumes'],
      statement:
        'Un abat-jour a la forme d’un **tronc de cône** obtenu en sectionnant un grand cône de révolution de sommet $S$, de hauteur $SO = 30\\text{ cm}$ et de rayon de base $R = 15\\text{ cm}$, par un plan parallèle à sa base passant par le point $O\' \\in [SO]$ tel que $SO\' = 18\\text{ cm}$ (on retire la partie supérieure, c’est-à-dire le petit cône de sommet $S$).\n\n' +
        '1. Quel est le rapport de réduction $k$ permettant de passer du grand cône au petit cône retiré ? En déduire le rayon $r$ de la petite ouverture supérieure.\n\n' +
        '2. Calculer l’aire exacte $\\mathcal{A}_{\\text{grande}}$ du disque de base du grand cône, puis en déduire **à l’aide de $k^2$** l’aire exacte $\\mathcal{A}_{\\text{petite}}$ du disque de la petite ouverture.\n\n' +
        '3. Calculer le volume exact $\\mathcal{V}_{\\text{grand}}$ du grand cône, en déduire **à l’aide de $k^3$** le volume exact $\\mathcal{V}_{\\text{petit}}$ du petit cône retiré, puis calculer le volume exact (et arrondi au $\\text{cm}^3$ près) du **tronc de cône**.\n\n' +
        '4. Quel pourcentage exact du volume du grand cône représente le tronc de cône ?',
      hints: [
        'Le rapport de réduction $k$ se calcule sur les hauteurs mesurées depuis le **sommet $S$** : $k = \\dfrac{SO\'}{SO}$ (ne surtout pas utiliser la hauteur $OO\'$ du tronc de cône au numérateur !).',
        'Le volume du tronc de cône est la différence $\\mathcal{V}_{\\text{grand}} - \\mathcal{V}_{\\text{petit}} = (1 - k^3)\\mathcal{V}_{\\text{grand}}$ !'
      ],
      solution:
        '**1. Rapport de réduction $k$ et rayon $r$**\n\n' +
        'La section étant parallèle à la base, le petit cône de sommet $S$ et de hauteur $SO\' = 18\\text{ cm}$ est une réduction du grand cône de hauteur $SO = 30\\text{ cm}$ de rapport :\n' +
        '$$\n' +
        'k = \\frac{SO\'}{SO} = \\frac{18}{30} = \\frac{3}{5} = 0{,}6.\n' +
        '$$\n' +
        'Les longueurs étant multipliées par $k$, le rayon de la petite base vaut :\n' +
        '$$\n' +
        'r = k \\times R = 0{,}6 \\times 15 = 9\\text{ cm}.\n' +
        '$$\n\n' +
        '**2. Aires des disques de base (loi en $k^2$)**\n\n' +
        'L’aire du grand disque de base vaut :\n' +
        '$$\n' +
        '\\mathcal{A}_{\\text{grande}} = \\pi R^2 = \\pi \\times 15^2 = 225\\pi\\text{ cm}^2.\n' +
        '$$\n' +
        'Dans une réduction de rapport $k = 0{,}6$, les aires sont multipliées par $k^2 = 0{,}6^2 = 0{,}36$ :\n' +
        '$$\n' +
        '\\mathcal{A}_{\\text{petite}} = k^2 \\times \\mathcal{A}_{\\text{grande}} = 0{,}36 \\times 225\\pi = 81\\pi\\text{ cm}^2.\n' +
        '$$\n' +
        '*(Vérification directe : $\\pi r^2 = \\pi \\times 9^2 = 81\\pi\\text{ cm}^2$.)*\n\n' +
        '**3. Volumes (loi en $k^3$) et volume du tronc de cône**\n\n' +
        '- *Grand cône :*\n' +
        '$$\n' +
        '\\mathcal{V}_{\\text{grand}} = \\frac{1}{3}\\pi R^2 \\times SO = \\frac{1}{3} \\times 225\\pi \\times 30 = 2\\,250\\pi\\text{ cm}^3.\n' +
        '$$\n' +
        '- *Petit cône retiré :* les volumes sont multipliés par $k^3 = 0{,}6^3 = 0{,}216$ :\n' +
        '$$\n' +
        '\\mathcal{V}_{\\text{petit}} = k^3 \\times \\mathcal{V}_{\\text{grand}} = 0{,}216 \\times 2\\,250\\pi = 486\\pi\\text{ cm}^3.\n' +
        '$$\n' +
        '*(Vérification : $\\frac{1}{3}\\pi \\times 9^2 \\times 18 = 486\\pi\\text{ cm}^3$.)*\n' +
        '- *Tronc de cône :*\n' +
        '$$\n' +
        '\\mathcal{V}_{\\text{tronc}} = \\mathcal{V}_{\\text{grand}} - \\mathcal{V}_{\\text{petit}} = (2\\,250 - 486)\\pi = 1\\,764\\pi\\text{ cm}^3.\n' +
        '$$\n' +
        'Comme $1\\,764\\pi \\approx 5\\,541{,}77$, le volume arrondi au $\\text{cm}^3$ près vaut **$5\\,542\\text{ cm}^3$** (environ $5{,}54\\text{ L}$).\n\n' +
        '**4. Pourcentage du volume total**\n\n' +
        '$$\n' +
        '\\frac{\\mathcal{V}_{\\text{tronc}}}{\\mathcal{V}_{\\text{grand}}} = 1 - k^3 = 1 - 0{,}216 = 0{,}784 = 78{,}4\\,\\%.\n' +
        '$$\n' +
        'Le tronc de cône concentre donc exactement **$78{,}4\\,\\%$** du volume total du cône, alors qu’il n’occupe que $40\\,\\%$ de sa hauteur ($OO\' = 12\\text{ cm}$ sur $30\\text{ cm}$) !',
      agregNote:
        'Retenez cette erreur fatale à éviter absolument : le tronc de cône n’est **pas** une réduction du grand cône ! Seul le petit cône *de même sommet $S$* est une réduction du grand cône. Pour tout tronc de cône ou de pyramide, on calcule toujours **Grand solide $-$ Petit solide**.'
    },
    {
      id: 'ex-3e-7-6',
      level: '3e',
      chapterId: '3e-7',
      title: 'Repérage sur la sphère terrestre : latitude, longitude et parallèles (Défi Majorant)',
      difficulty: 4,
      duration: '25 min',
      tags: ['Espace', 'Sphère', 'Latitude', 'Trigonométrie', 'Défi Majorant'],
      statement:
        'On modélise la Terre par une sphère de centre $O$ et de rayon $R = 6\\,370\\text{ km}$.\n' +
        'On repère deux villes situées toutes deux sur le **$45^{\\text{e}}$ parallèle Nord** :\n' +
        '- **Bordeaux** ($A$) : $(45^\\circ\\text{ N}\\,;\\, 0{,}5^\\circ\\text{ O})$ ;\n' +
        '- **Venise** ($B$) : $(45^\\circ\\text{ N}\\,;\\, 12{,}5^\\circ\\text{ E})$.\n' +
        'On considère également le point $C(0^\\circ\\,;\\, 12{,}5^\\circ\\text{ E})$, situé sur l’Équateur et sur le même méridien que Venise.\n\n' +
        '1. Calculer la longueur exacte (en fonction de $\\pi$) puis arrondie au kilomètre près de l’Équateur.\n\n' +
        '2. On note $H$ le centre du cercle formé par le $45^{\\text{e}}$ parallèle Nord (le point $H$ est le projeté orthogonal de $A$ sur l’axe Nord–Sud des pôles).\n' +
        'a) Justifier que le triangle $OHA$ est rectangle en $H$ et que l’angle $\\widehat{OAH}$ mesure $45^\\circ$.\n' +
        'b) En déduire que le rayon $r = HA$ du $45^{\\text{e}}$ parallèle vaut $r = R\\cos(45^\\circ) = \\dfrac{R\\sqrt{2}}{2}$, puis calculer la longueur exacte (en fonction de $\\pi$ et $\\sqrt{2}$) et l’arrondi au kilomètre près de ce parallèle.\n\n' +
        '3. Quel est l’écart angulaire de longitude entre Bordeaux et Venise ? En déduire la distance qui sépare ces deux villes en suivant le $45^{\\text{e}}$ parallèle, arrondie au kilomètre près.\n\n' +
        '4. Calculer enfin la distance entre Venise ($B$) et le point $C$ sur l’Équateur en suivant leur méridien commun, arrondie au kilomètre près.',
      hints: [
        'Le plan du parallèle est parallèle au plan de l’Équateur : l’angle de latitude ($45^\\circ$ entre le rayon $[OA]$ et le plan de l’Équateur) est alterne-interne avec $\\widehat{OAH}$ !',
        'Attention à la question 3 : Bordeaux est à l’**Ouest** ($0{,}5^\\circ\\text{ O}$) et Venise est à l’**Est** ($12{,}5^\\circ\\text{ E}$) du méridien de Greenwich — leurs longitudes s’**additionnent** ! Et un méridien est un grand cercle de rayon $R$ (pas $r$).'
      ],
      solution:
        '**1. Longueur de l’Équateur**\n\n' +
        'L’Équateur est un grand cercle de la sphère, de rayon $R = 6\\,370\\text{ km}$. Sa circonférence vaut :\n' +
        '$$\n' +
        'L_{\\text{éq}} = 2\\pi R = 2\\pi \\times 6\\,370 = 12\\,740\\pi\\text{ km}.\n' +
        '$$\n' +
        'Comme $12\\,740\\pi \\approx 40\\,023{,}89$, l’Équateur mesure environ **$40\\,024\\text{ km}$**.\n\n' +
        '**2. Rayon et circonférence du $45^{\\text{e}}$ parallèle Nord**\n\n' +
        'a) $H$ étant le projeté orthogonal de $A$ sur l’axe des pôles, $(HA) \\perp (OH)$ : le triangle $OHA$ est rectangle en $H$.\n' +
        'De plus, la droite $(HA)$ (dans le plan du parallèle) est parallèle au plan équatorial, et le rayon $[OA]$ forme par définition un angle de latitude de $45^\\circ$ avec le plan équatorial. Par angles alternes-internes, $\\widehat{OAH} = 45^\\circ$.\n\n' +
        'b) Dans le triangle $OHA$ rectangle en $H$ d’hypoténuse $OA = R$ :\n' +
        '$$\n' +
        '\\cos\\!\\left(\\widehat{OAH}\\right) = \\frac{HA}{OA} \\implies r = R\\cos(45^\\circ) = \\frac{R\\sqrt{2}}{2} = 3\\,185\\sqrt{2}\\text{ km} \\approx 4\\,504\\text{ km}.\n' +
        '$$\n' +
        'La longueur totale du $45^{\\text{e}}$ parallèle Nord vaut donc :\n' +
        '$$\n' +
        'L_{45} = 2\\pi r = 2\\pi \\times \\frac{6\\,370\\sqrt{2}}{2} = 6\\,370\\pi\\sqrt{2}\\text{ km}.\n' +
        '$$\n' +
        'Or $6\\,370\\pi\\sqrt{2} \\approx 28\\,301{,}16$, soit environ **$28\\,301\\text{ km}$**.\n\n' +
        '**3. Distance Bordeaux–Venise le long du $45^{\\text{e}}$ parallèle**\n\n' +
        'Bordeaux étant à $0{,}5^\\circ$ à l’Ouest du méridien de Greenwich et Venise à $12{,}5^\\circ$ à l’Est, l’écart angulaire de longitude vaut :\n' +
        '$$\n' +
        '\\Delta\\lambda = 0{,}5^\\circ + 12{,}5^\\circ = 13^\\circ.\n' +
        '$$\n' +
        'La longueur d’un arc de cercle étant proportionnelle à l’angle au centre ($360^\\circ$ pour le tour complet) :\n' +
        '$$\n' +
        'd_{AB} = \\frac{13}{360} \\times L_{45} = \\frac{13}{360} \\times 6\\,370\\pi\\sqrt{2} \\approx 1\\,021{,}99\\text{ km}.\n' +
        '$$\n' +
        'Arrondie au kilomètre près, la distance le long du parallèle vaut **$1\\,022\\text{ km}$**.\n\n' +
        '**4. Distance Venise–Équateur le long du méridien $12{,}5^\\circ\\text{ E}$**\n\n' +
        'Un méridien complet est un grand cercle de rayon $R$ (de circonférence $2\\pi R$). Entre la latitude $0^\\circ$ et la latitude $45^\\circ\\text{ N}$, l’angle au centre vaut $45^\\circ = \\dfrac{1}{8} \\times 360^\\circ$ :\n' +
        '$$\n' +
        'd_{BC} = \\frac{45}{360} \\times 2\\pi R = \\frac{1}{8} \\times 12\\,740\\pi = 1\\,592{,}5\\pi \\approx 5\\,002{,}99\\text{ km}.\n' +
        '$$\n' +
        'Arrondie au kilomètre près, cette distance vaut **$5\\,003\\text{ km}$**.',
      agregNote:
        'Deux merveilles de culture scientifique : (1) le mètre a historiquement été défini en 1791 comme la dix-millionième partie du quart du méridien terrestre ($10\\,000\\text{ km}$ du pôle à l’Équateur), d’où nos $5\\,000\\text{ km}$ pour $45^\\circ$ ! (2) Attention : contrairement aux méridiens et à l’Équateur, un parallèle de latitude $\\varphi \\neq 0$ n’est pas le plus court chemin entre deux villes (les avions long-courriers suivent un arc de *grand cercle*, qui passe plus au Nord).'
    },

    // -------------------------------------------------------------------------
    // 3e-8 : Statistiques, probabilités à deux épreuves et Scratch
    // -------------------------------------------------------------------------
    {
      id: 'ex-3e-8-3',
      level: '3e',
      chapterId: '3e-8',
      title: 'Comparer deux séries statistiques : moyenne, médiane et étendue',
      difficulty: 1,
      duration: '15 min',
      tags: ['Statistiques', 'Moyenne', 'Médiane', 'Étendue', 'Socle'],
      statement:
        'Deux groupes d’élèves de 3e (Groupe A et Groupe B) ont passé le même devoir commun de mathématiques (notes sur $20$).\n\n' +
        '- **Groupe A** ($11$ élèves, notes brutes) : $6\\,;\\, 14\\,;\\, 11\\,;\\, 18\\,;\\, 12\\,;\\, 9\\,;\\, 12\\,;\\, 15\\,;\\, 7\\,;\\, 13\\,;\\, 15$.\n' +
        '- **Groupe B** ($12$ élèves, regroupées dans le tableau ci-dessous) :\n\n' +
        '| Note | $10$ | $11$ | $12$ | $13$ | $14$ | $15$ |\n' +
        '| --- | --- | --- | --- | --- | --- | --- |\n' +
        '| Effectif | $3$ | $3$ | $1$ | $2$ | $2$ | $1$ |\n\n' +
        '1. Pour le **Groupe A**, calculer la moyenne, la médiane et l’étendue.\n\n' +
        '2. Pour le **Groupe B**, calculer la moyenne pondérée, la médiane (attention : effectif total pair !) et l’étendue.\n\n' +
        '3. Rédiger une comparaison argumentée des résultats des deux groupes en commentant le niveau global, la médiane et l’homogénéité.',
      hints: [
        'Ne **jamais** calculer une médiane sans avoir d’abord rangé les valeurs par **ordre croissant** ! Pour $11$ valeurs (impair), c’est la $6^{\\text{e}}$ ; pour $12$ valeurs (pair), c’est la demi-somme de la $6^{\\text{e}}$ et de la $7^{\\text{e}}$.',
        'Deux séries peuvent avoir exactement la même moyenne tout en ayant des dispersions très différentes : c’est l’**étendue** qui permet ici de juger l’homogénéité.'
      ],
      solution:
        '**1. Indicateurs du Groupe A ($N_A = 11$)**\n\n' +
        'Rangeons d’abord les $11$ notes par ordre croissant :\n' +
        '$$\n' +
        '6 \\;\\le\\; 7 \\;\\le\\; 9 \\;\\le\\; 11 \\;\\le\\; 12 \\;\\le\\; \\mathbf{12} \\;\\le\\; 13 \\;\\le\\; 14 \\;\\le\\; 15 \\;\\le\\; 15 \\;\\le\\; 18.\n' +
        '$$\n' +
        '- **Moyenne :**\n' +
        '$$\n' +
        '\\bar{x}_A = \\frac{6 + 7 + 9 + 11 + 12 + 12 + 13 + 14 + 15 + 15 + 18}{11} = \\frac{132}{11} = 12.\n' +
        '$$\n' +
        '- **Médiane :** l’effectif $11 = 2 \\times 5 + 1$ est impair, donc la médiane est la $6^{\\text{e}}$ valeur de la liste ordonnée : **$\\text{Me}_A = 12$**.\n' +
        '- **Étendue :** $e_A = 18 - 6 = 12$.\n\n' +
        '**2. Indicateurs du Groupe B ($N_B = 12$)**\n\n' +
        'Vérifions l’effectif total : $N_B = 3 + 3 + 1 + 2 + 2 + 1 = 12$.\n' +
        '- **Moyenne pondérée :**\n' +
        '$$\n' +
        '\\bar{x}_B = \\frac{3\\times 10 + 3\\times 11 + 1\\times 12 + 2\\times 13 + 2\\times 14 + 1\\times 15}{12} = \\frac{30 + 33 + 12 + 26 + 28 + 15}{12} = \\frac{144}{12} = 12.\n' +
        '$$\n' +
        '- **Médiane :** l’effectif $12$ est pair ($12 = 6 + 6$). Les effectifs cumulés croissants sont $3$ (pour $10$), $6$ (pour $11$), $7$ (pour $12$), etc. La $6^{\\text{e}}$ note vaut $11$ et la $7^{\\text{e}}$ note vaut $12$, donc :\n' +
        '$$\n' +
        '\\text{Me}_B = \\frac{11 + 12}{2} = 11{,}5.\n' +
        '$$\n' +
        '- **Étendue :** $e_B = 15 - 10 = 5$.\n\n' +
        '**3. Comparaison argumentée**\n\n' +
        '- *Niveau global :* Les deux groupes ont exactement la **même moyenne** ($12/20$).\n' +
        '- *Position centrale :* La médiane du Groupe A ($12$) est légèrement supérieure à celle du Groupe B ($11{,}5$) : au moins la moitié des élèves du Groupe A a obtenu $12$ ou plus (en fait $7$ sur $11$, soit $63{,}6\\,\\%$), contre $6$ sur $12$ ($50\\,\\%$) dans le Groupe B.\n' +
        '- *Homogénéité :* L’étendue du Groupe B ($e_B = 5$) est plus de deux fois plus faible que celle du Groupe A ($e_A = 12$). Le **Groupe B est nettement plus homogène** (toutes les notes sont regroupées entre $10$ et $15$), tandis que le Groupe A est très hétérogène (notes allant de $6$ à $18$).',
      agregNote:
        'Au Brevet, une question de comparaison statistique appelle toujours une phrase construite reliant **chaque indicateur à sa signification concrète** : moyenne = niveau global, médiane = partage en deux moitiés d’effectif, étendue = dispersion / homogénéité.'
    },
    {
      id: 'ex-3e-8-4',
      level: '3e',
      chapterId: '3e-8',
      title: 'Probabilités à deux épreuves : tirages avec remise puis sans remise',
      difficulty: 2,
      duration: '18 min',
      tags: ['Probabilités', 'Tableau double entrée', 'Avec et sans remise', 'Brevet'],
      statement:
        'Un sac opaque contient $4$ cartes indiscernables au toucher portant respectivement les nombres $1$, $2$, $3$ et $6$.\n' +
        'On tire successivement deux cartes et on calcule la **somme $S$** des deux nombres obtenus.\n\n' +
        '**Expérience 1 — Tirages avec remise**\n' +
        'On note le numéro de la première carte, puis on la **remet dans le sac** avant de tirer la deuxième.\n' +
        '1. Compléter le tableau à double entrée donnant les sommes $S$ pour toutes les issues possibles. Combien y a-t-il d’issues équiprobables ?\n' +
        '2. Calculer les probabilités exactes des événements :\n' +
        '- $A$ : « la somme $S$ est un nombre pair » ;\n' +
        '- $B$ : « la somme $S$ est strictement supérieure à $6$ ».\n\n' +
        '**Expérience 2 — Tirages sans remise**\n' +
        'On tire désormais la première carte et on ne la remet **pas** dans le sac avant de tirer la deuxième.\n' +
        '3. Expliquer comment adapter le tableau précédent et préciser le nombre d’issues équiprobables.\n' +
        '4. Calculer les nouvelles probabilités $P\'(A)$ et $P\'(B)$ sous forme de fractions irréductibles. La probabilité d’obtenir une somme paire a-t-elle augmenté ou diminué en passant au tirage sans remise ?',
      hints: [
        'Dans le tableau à double entrée de l’expérience 2 (sans remise), on ne peut pas tirer deux fois la même carte : il suffit de **barrer la diagonale** $(1,1)$, $(2,2)$, $(3,3)$, $(6,6)$ !',
        'Une somme $a + b$ est paire si et seulement si $a$ et $b$ ont la **même parité** (tous deux pairs ou tous deux impairs) ; observer ce qui se passe sur la diagonale que l’on vient de barrer !'
      ],
      solution:
        '**1. Tableau à double entrée (avec remise)**\n\n' +
        'Chaque tirage comporte $4$ choix équiprobables, soit $4 \\times 4 = 16$ couples équiprobables :\n\n' +
        '| $1^{\\text{re}}$ carte / $2^{\\text{e}}$ carte | $1$ | $2$ | $3$ | $6$ |\n' +
        '| --- | --- | --- | --- | --- |\n' +
        '| **$1$** | $2$ | $3$ | $4$ | $7$ |\n' +
        '| **$2$** | $3$ | $4$ | $5$ | $8$ |\n' +
        '| **$3$** | $4$ | $5$ | $6$ | $9$ |\n' +
        '| **$6$** | $7$ | $8$ | $9$ | $12$ |\n\n' +
        '**2. Probabilités avec remise**\n\n' +
        '- *Événement $A$ ($S$ paire) :* Les sommes paires apparaissent dans $8$ cases : $(1,1)\\to 2$, $(1,3)\\to 4$, $(2,2)\\to 4$, $(2,6)\\to 8$, $(3,1)\\to 4$, $(3,3)\\to 6$, $(6,2)\\to 8$ et $(6,6)\\to 12$.\n' +
        '$$\n' +
        'P(A) = \\frac{8}{16} = \\frac{1}{2} = 0{,}5.\n' +
        '$$\n' +
        '- *Événement $B$ ($S > 6$) :* Les sommes strictement supérieures à $6$ ($7, 8, 9, 12$) apparaissent dans $7$ cases : $(1,6)$, $(2,6)$, $(3,6)$, $(6,1)$, $(6,2)$, $(6,3)$ et $(6,6)$.\n' +
        '$$\n' +
        'P(B) = \\frac{7}{16} = 0{,}4375.\n' +
        '$$\n\n' +
        '**3. Adaptation au tirage sans remise**\n\n' +
        'Sans remise, on ne peut plus obtenir deux fois la même carte : on élimine les $4$ issues de la diagonale $(1,1)$, $(2,2)$, $(3,3)$ et $(6,6)$. Il reste donc :\n' +
        '$$\n' +
        '16 - 4 = 12\\text{ issues équiprobables}\n' +
        '$$\n' +
        '(ce qui correspond bien à $4 \\times 3 = 12$ choix).\n\n' +
        '**4. Probabilités sans remise et comparaison**\n\n' +
        '- *Événement $A$ ($S$ paire) :* Les $4$ issues diagonales supprimées donnaient toutes une somme paire ($2, 4, 6, 12$). Il ne reste donc plus que $8 - 4 = 4$ issues favorables : $(1,3)$, $(3,1)$, $(2,6)$ et $(6,2)$.\n' +
        '$$\n' +
        'P\'(A) = \\frac{4}{12} = \\frac{1}{3} \\approx 0{,}333.\n' +
        '$$\n' +
        '- *Événement $B$ ($S > 6$) :* Parmi les $4$ issues diagonales supprimées, seule $(6,6) \\to 12$ vérifiait $S > 6$. Il reste $7 - 1 = 6$ issues favorables :\n' +
        '$$\n' +
        'P\'(B) = \\frac{6}{12} = \\frac{1}{2} = 0{,}5.\n' +
        '$$\n' +
        '- *Comparaison :* Comme $\\dfrac{1}{3} < \\dfrac{1}{2}$, la probabilité d’obtenir une somme paire a **diminué** sans remise (en retirant une carte, il ne reste plus qu’une seule autre carte de même parité contre deux cartes de parité opposée !).',
      agregNote:
        'Le tableau à double entrée est l’outil roi pour toute expérience à deux épreuves à petit nombre d’issues équiprobables : il rend visible en un coup d’œil la différence structurale entre **avec remise** ($n^2$ cases) et **sans remise** ($n(n - 1)$ cases hors diagonale). Notez qu’ici $P\'(B) = \\frac{1}{2}$ est plus grande que $P(B) = \\frac{7}{16}$ !'
    },
    {
      id: 'ex-3e-8-5',
      level: '3e',
      chapterId: '3e-8',
      title: 'Analyse et trace d’un script Scratch : boucles, condition et variables',
      difficulty: 3,
      duration: '18 min',
      tags: ['Scratch', 'Algorithmique', 'Trace de variables', 'Brevet'],
      statement:
        'On considère le script Scratch ci-dessous :\n\n' +
        '```scratch\n' +
        'Quand le drapeau vert est cliqué\n' +
        'Demander "Choisir un nombre entier n :" et attendre\n' +
        'Mettre x à réponse\n' +
        'Mettre compteur à 0\n' +
        'Répéter 5 fois\n' +
        '  Si (x modulo 2 = 0) alors\n' +
        '    Mettre x à x / 2\n' +
        '  sinon\n' +
        '    Mettre x à 3 * x + 1\n' +
        '  Ajouter 1 à compteur\n' +
        'Dire x\n' +
        '```\n\n' +
        '*(Rappel : l’opérateur `x modulo 2 = 0` teste si le reste de la division euclidienne de `x` par $2$ est nul, c’est-à-dire si `x` est pair.)*\n\n' +
        '1. L’utilisateur saisit $n = 6$. Dresser le tableau de trace donnant les valeurs de `x` et de `compteur` à l’initialisation puis à la fin de chacun des $5$ tours de boucle. Quel nombre annonce le lutin ?\n\n' +
        '2. Quel nombre annonce le lutin si l’utilisateur saisit $n = 7$ ?\n\n' +
        '3. On remplace la boucle `Répéter 5 fois` par la boucle conditionnelle `Répéter jusqu’à (x = 1)`.\n' +
        'a) Quelle valeur contient la variable `compteur` à la fin de l’exécution pour $n = 6$ ?\n' +
        'b) Que se passe-t-il si l’utilisateur saisit $n = 0$ avec cette nouvelle version du script ?\n\n' +
        '4. *Extension :* On souhaite conserver la plus grande valeur prise par `x` au cours du script dans une variable `max`. Indiquer précisément quelle instruction placer avant la boucle et quel test insérer dans la boucle.',
      hints: [
        'À chaque tour de boucle, vérifier soigneusement la parité de la **valeur actuelle** de `x` : si `x` est pair on le divise par $2$, s’il est impair on calcule $3x + 1$.',
        'Pour la question 4, initialiser `max` à la valeur de départ `x` (avant la boucle), puis à chaque étape comparer `x` à `max` avec un bloc `Si x > max alors ...` !'
      ],
      solution:
        '**1. Tableau de trace pour $n = 6$**\n\n' +
        '| Étape | Parité de `x` avant | Calcul effectué | `x` après | `compteur` |\n' +
        '| --- | --- | --- | --- | --- |\n' +
        '| Initialisation | — | — | $6$ | $0$ |\n' +
        '| Tour 1 | Pair ($6$) | $6 / 2$ | $3$ | $1$ |\n' +
        '| Tour 2 | Impair ($3$) | $3 \\times 3 + 1$ | $10$ | $2$ |\n' +
        '| Tour 3 | Pair ($10$) | $10 / 2$ | $5$ | $3$ |\n' +
        '| Tour 4 | Impair ($5$) | $3 \\times 5 + 1$ | $16$ | $4$ |\n' +
        '| Tour 5 | Pair ($16$) | $16 / 2$ | $8$ | $5$ |\n\n' +
        'À la fin des $5$ tours, le lutin annonce **$8$**.\n\n' +
        '**2. Exécution pour $n = 7$**\n\n' +
        'Suivons les $5$ étapes à partir de $x = 7$ :\n' +
        '- Tour 1 : $7$ est impair $\\to 3 \\times 7 + 1 = 22$ ;\n' +
        '- Tour 2 : $22$ est pair $\\to 22 / 2 = 11$ ;\n' +
        '- Tour 3 : $11$ est impair $\\to 3 \\times 11 + 1 = 34$ ;\n' +
        '- Tour 4 : $34$ est pair $\\to 34 / 2 = 17$ ;\n' +
        '- Tour 5 : $17$ est impair $\\to 3 \\times 17 + 1 = 52$.\n\n' +
        'Le lutin annonce **$52$**.\n\n' +
        '**3. Boucle `Répéter jusqu’à (x = 1)`**\n\n' +
        'a) Pour $n = 6$, poursuivons à partir du Tour 5 (`x = 8`, `compteur = 5`) :\n' +
        '- Tour 6 : $8$ pair $\\to x = 4$, `compteur = 6` ;\n' +
        '- Tour 7 : $4$ pair $\\to x = 2$, `compteur = 7` ;\n' +
        '- Tour 8 : $2$ pair $\\to x = 1$, `compteur = 8`.\n' +
        'La condition d’arrêt `x = 1` est alors vérifiée et la boucle s’interrompt : la variable `compteur` vaut **$8$**.\n\n' +
        'b) Si l’on saisit $n = 0$, $0$ est pair ($0 \\text{ modulo } 2 = 0$), donc `x` prend la valeur $0 / 2 = 0$ à chaque tour et ne vaut jamais $1$ : le programme entre dans une **boucle infinie** (il ne s’arrête jamais).\n\n' +
        '**4. Suivi du maximum `max`**\n\n' +
        '- *Avant la boucle* (juste après `Mettre x à réponse`) : ajouter `Mettre max à x`.\n' +
        '- *Dans la boucle* (après la mise à jour de `x`) : ajouter le bloc conditionnel :\n\n' +
        '```scratch\n' +
        'Si (x > max) alors\n' +
        '  Mettre max à x\n' +
        '```\n\n' +
        '*(Pour $n = 6$, la variable `max` enregistrerait la valeur $16$.)*',
      agregNote:
        'Cet algorithme calcule les termes de la célèbre **suite de Syracuse** (ou problème de Collatz). On conjecture que pour tout entier naturel non nul $n \\ge 1$, la boucle `Répéter jusqu’à (x = 1)` finit toujours par s’arrêter — mais depuis 1937, aucun mathématicien au monde n’a encore réussi à le démontrer !'
    },
    {
      id: 'ex-3e-8-6',
      level: '3e',
      chapterId: '3e-8',
      title: 'Géométrie et Scratch : polygone régulier à $n$ côtés et rosace (Défi Majorant)',
      difficulty: 4,
      duration: '25 min',
      tags: ['Scratch', 'Polygone régulier', 'Trigonométrie', 'Défi Majorant'],
      statement:
        'On souhaite créer un bloc Scratch paramétré `Polygone (n) (c)` qui trace un polygone régulier fermé à $n$ côtés ($n \\ge 3$) dont chaque côté mesure $c$ pas.\n\n' +
        '```scratch\n' +
        'Définir Polygone (n) (c)\n' +
        'Stylo en position d’écriture\n' +
        'Répéter [ ... (1) ... ] fois\n' +
        '  Avancer de c pas\n' +
        '  Tourner gauche de [ ... (2) ... ] degrés\n' +
        'Relever le stylo\n' +
        '```\n\n' +
        '1. Compléter les emplacements `(1)` et `(2)` en fonction de $n$, et justifier mathématiquement la formule de l’angle de rotation.\n\n' +
        '2. En déduire, en fonction de $n$, la mesure en degrés de chaque **angle intérieur** $\\alpha_n$ d’un polygone régulier à $n$ côtés. Calculer $\\alpha_n$ pour un pentagone ($n = 5$), un hexagone ($n = 6$) et un octogone ($n = 8$).\n\n' +
        '3. Un script principal trace une **rosace** formée de $12$ octogones réguliers ($n = 8$) ayant chacun un périmètre de $480$ pas, régulièrement répartis autour du point de départ :\n\n' +
        '```scratch\n' +
        'Répéter 12 fois\n' +
        '  Polygone (8) (c)\n' +
        '  Tourner gauche de θ degrés\n' +
        '```\n\n' +
        'Déterminer les valeurs exactes de $c$ et de $\\theta$.\n\n' +
        '4. *Question Défi (lien trigonométrie) :* On considère l’un de ces octogones réguliers de centre $O$ et de côté $AB = 60$ pas, et on note $I$ le milieu du côté $[AB]$.\n' +
        'Calculer la mesure de l’angle $\\widehat{AOI}$, puis calculer le rayon $R = OA$ du cercle circonscrit à cet octogone, arrondi au pas près *(on donne $\\sin(22{,}5^\\circ) \\approx 0{,}3827$)*.',
      hints: [
        'Pour que le lutin revienne dans son orientation initiale après avoir parcouru les $n$ côtés du polygone, la somme des $n$ rotations identiques (angles extérieurs) doit valoir un tour complet ($360^\\circ$).',
        'Pour la question 4, les $8$ rayons joignant $O$ aux sommets découpent l’octogone en $8$ triangles isocèles égaux d’angle au sommet $\\widehat{AOB} = \\dfrac{360^\\circ}{8} = 45^\\circ$ ; la médiane $(OI)$ est aussi hauteur et bissectrice !'
      ],
      solution:
        '**1. Complément du bloc `Polygone (n) (c)`**\n\n' +
        '- Emplacement `(1)` : **`n`** (il faut tracer exactement $n$ côtés).\n' +
        '- Emplacement `(2)` : **`360 / n`**.\n\n' +
        '*Justification :* Un polygone régulier à $n$ côtés a tous ses angles égaux. Lorsque le lutin parcourt le périmètre complet et revient dans sa direction de départ, il a effectué exactement un tour complet sur lui-même, soit $360^\\circ$, réparti en $n$ rotations identiques de $\\dfrac{360^\\circ}{n}$.\n\n' +
        '**2. Mesure de l’angle intérieur $\\alpha_n$**\n\n' +
        'À chaque sommet, l’angle de rotation du lutin (angle extérieur) et l’angle intérieur $\\alpha_n$ sont supplémentaires :\n' +
        '$$\n' +
        '\\alpha_n = 180^\\circ - \\frac{360^\\circ}{n} = \\frac{(n - 2) \\times 180^\\circ}{n}.\n' +
        '$$\n' +
        '- *Pentagone ($n = 5$) :* $\\alpha_5 = 180^\\circ - \\dfrac{360^\\circ}{5} = 180^\\circ - 72^\\circ = 108^\\circ$.\n' +
        '- *Hexagone ($n = 6$) :* $\\alpha_6 = 180^\\circ - \\dfrac{360^\\circ}{6} = 180^\\circ - 60^\\circ = 120^\\circ$.\n' +
        '- *Octogone ($n = 8$) :* $\\alpha_8 = 180^\\circ - \\dfrac{360^\\circ}{8} = 180^\\circ - 45^\\circ = 135^\\circ$.\n\n' +
        '**3. Paramètres de la rosace ($12$ octogones)**\n\n' +
        '- *Longueur du côté $c$ :* Un octogone régulier a $8$ côtés égaux et un périmètre de $480$ pas, donc :\n' +
        '$$\n' +
        'c = \\frac{480}{8} = 60\\text{ pas}.\n' +
        '$$\n' +
        '- *Angle $\\theta$ :* Comme chaque appel à `Polygone (8) (60)` ramène le lutin à son point de départ dans la même direction qu’au début du motif, il faut répartir $12$ rotations égales sur $360^\\circ$ :\n' +
        '$$\n' +
        '\\theta = \\frac{360^\\circ}{12} = 30^\\circ.\n' +
        '$$\n\n' +
        '**4. Rayon $R = OA$ du cercle circonscrit à l’octogone**\n\n' +
        'L’angle au centre interceptant le côté $[AB]$ mesure $\\widehat{AOB} = \\dfrac{360^\\circ}{8} = 45^\\circ$.\n' +
        'Le triangle $OAB$ étant isocèle en $O$ ($OA = OB = R$), la médiane $(OI)$ issue de $O$ est également hauteur et bissectrice :\n' +
        '- le triangle $OIA$ est rectangle en $I$ ;\n' +
        '- $AI = \\dfrac{AB}{2} = \\dfrac{60}{2} = 30\\text{ pas}$ ;\n' +
        '- $\\widehat{AOI} = \\dfrac{45^\\circ}{2} = 22{,}5^\\circ$.\n\n' +
        'Dans le triangle $OIA$ rectangle en $I$ :\n' +
        '$$\n' +
        '\\sin\\!\\left(\\widehat{AOI}\\right) = \\frac{AI}{OA} \\implies R = OA = \\frac{30}{\\sin(22{,}5^\\circ)} \\approx \\frac{30}{0{,}3827} \\approx 78{,}39\\text{ pas}.\n' +
        '$$\n' +
        'Arrondi au pas près, le rayon du cercle circonscrit vaut **$78$ pas**.',
      agregNote:
        'Notez la formule générale du périmètre d’un polygone régulier inscrit dans un cercle de rayon $R$ : $\\mathcal{P}_n = 2nR\\sin\\!\\left(\\frac{180^\\circ}{n}\\right)$. Lorsque $n$ devient très grand, le polygone se confond avec le cercle et $\\mathcal{P}_n$ tend vers $2\\pi R$ — c’est ainsi qu’Archimède a encadré le nombre $\\pi$ dès le IIIe siècle av. J.-C. !'
    },

    // =========================================================================
    // SECONDE GÉNÉRALE (2de) — PARTIE A : 20 nouveaux exercices (2de-1 à 2de-5)
    // =========================================================================

    // -------------------------------------------------------------------------
    // 2de-1 : Ensembles de nombres, intervalles, valeur absolue et arithmétique
    // -------------------------------------------------------------------------
    {
      id: 'ex-2de-1-3',
      level: '2de',
      chapterId: '2de-1',
      title: 'Appartenance à $\\mathbb{N}, \\mathbb{Z}, \\mathbb{D}, \\mathbb{Q}, \\mathbb{R}$ et opérations sur les intervalles',
      difficulty: 1,
      duration: '15 min',
      tags: ['Ensembles de nombres', 'Intervalles', 'Socle'],
      statement:
        '1. Simplifier si nécessaire chacun des six nombres suivants, puis déterminer le **plus petit ensemble** parmi $\\mathbb{N}$, $\\mathbb{Z}$, $\\mathbb{D}$, $\\mathbb{Q}$ et $\\mathbb{R}$ auquel il appartient (en justifiant brièvement) :\n' +
        '$$\n' +
        'a = -\\frac{24}{6}, \\quad b = \\frac{7}{20}, \\quad c = \\frac{14}{21}, \\quad d = \\sqrt{16} - \\sqrt{9}, \\quad e = \\frac{2\\pi}{3}, \\quad f = \\frac{3}{25} - \\frac{1}{2}.\n' +
        '$$\n\n' +
        '2. On considère les trois intervalles :\n' +
        '$$\n' +
        'I = ]-4\\,;\\, 2], \\qquad J = [0\\,;\\, +\\infty[, \\qquad K = ]-\\infty\\,;\\, -4[.\n' +
        '$$\n' +
        'Déterminer $I \\cap J$, $I \\cup J$, $I \\cap K$ et $I \\cup K$ *(vigilance particulière sur la borne $-4$ !)*',
      hints: [
        'Toujours **simplifier** une expression avant de la classer (par exemple, une fraction ou une racine carrée peut cacher un entier naturel !). Un rationnel sous forme irréductible est décimal si et seulement si son dénominateur n’a que $2$ et $5$ comme facteurs premiers.',
        'Pour $I \\cup K$, vérifier attentivement si le réel $-4$ appartient à $I$ ou à $K$ : s’il n’appartient à aucun des deux, il ne peut pas appartenir à leur réunion !'
      ],
      solution:
        '**1. Classification dans $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{D} \\subset \\mathbb{Q} \\subset \\mathbb{R}$**\n\n' +
        '- $a = -\\dfrac{24}{6} = -4$ : entier négatif, donc le plus petit ensemble est **$\\mathbb{Z}$** ($a \\notin \\mathbb{N}$).\n' +
        '- $b = \\dfrac{7}{20} = \\dfrac{35}{100} = 0{,}35$ : nombre décimal non entier (dénominateur $20 = 2^2 \\times 5$), donc **$\\mathbb{D}$**.\n' +
        '- $c = \\dfrac{14}{21} = \\dfrac{2}{3}$ : quotient de deux entiers, donc rationnel ; sous forme irréductible son dénominateur est $3$ (non de la forme $2^p 5^q$), donc $c \\notin \\mathbb{D}$. Le plus petit ensemble est **$\\mathbb{Q}$**.\n' +
        '- $d = \\sqrt{16} - \\sqrt{9} = 4 - 3 = 1$ : entier naturel ! Le plus petit ensemble est **$\\mathbb{N}$**.\n' +
        '- $e = \\dfrac{2\\pi}{3}$ : réel irrationnel (si $e$ était rationnel, alors $\\pi = \\dfrac{3}{2}e$ le serait aussi, ce qui est faux). Le plus petit ensemble est **$\\mathbb{R}$**.\n' +
        '- $f = \\dfrac{3}{25} - \\dfrac{1}{2} = 0{,}12 - 0{,}5 = -0{,}38 = -\\dfrac{38}{100}$ : décimal non entier, donc **$\\mathbb{D}$**.\n\n' +
        '**2. Intersections et réunions d’intervalles**\n\n' +
        'En représentant $I$, $J$ et $K$ sur la droite réelle :\n' +
        '- **$I \\cap J = [0\\,;\\, 2]$** (les réels à la fois dans $]-4\\,;\\, 2]$ et supérieurs ou égaux à $0$).\n' +
        '- **$I \\cup J = ]-4\\,;\\, +\\infty[$** (les deux intervalles se recouvrent sur $[0\\,;\\, 2]$ et couvrent tout ce qui est strictement supérieur à $-4$).\n' +
        '- **$I \\cap K = \\varnothing$** : aucun réel ne peut être à la fois strictement inférieur à $-4$ et strictement supérieur à $-4$ ($I$ et $K$ sont disjoints).\n' +
        '- **$I \\cup K = ]-\\infty\\,;\\, -4[ \\;\\cup\\; ]-4\\,;\\, 2]$** (que l’on peut aussi noter $]-\\infty\\,;\\, 2] \\setminus \\{-4\\}$). Ce n’est **pas** un unique intervalle car $-4$ n’appartient ni à $I$ ni à $K$ !',
      agregNote:
        'Retenez bien que la réunion de deux intervalles n’est pas toujours un intervalle ! L’exemple $]-\\infty\\,;\\, -4[ \\cup ]-4\\,;\\, 2]$ montre l’importance capitale de l’ouverture des crochets : un seul point manquant suffit à « casser » la connexité de l’intervalle.'
    },
    {
      id: 'ex-2de-1-4',
      level: '2de',
      chapterId: '2de-1',
      title: 'Équations et inéquations avec valeur absolue : interprétation par la distance',
      difficulty: 2,
      duration: '18 min',
      tags: ['Valeur absolue', 'Distance', 'Équations', 'Inéquations'],
      statement:
        'Résoudre dans $\\mathbb{R}$ chacune des équations et inéquations ci-dessous en traduisant systématiquement chaque valeur absolue à l’aide d’une **distance sur la droite réelle**.\n\n' +
        '1. $(E_1) : |x - 5| = 3$ et $(E_2) : |x + 2| = -4$.\n\n' +
        '2. $(E_3) : |x - 1| = |x + 7|$.\n\n' +
        '3. $(I_1) : |2x - 6| \\le 4$.\n\n' +
        '4. $(I_2) : 1 < |x - 3| \\le 4$.',
      hints: [
        'Pour $(E_3)$, écrire $|x + 7| = |x - (-7)|$ et placer les points $A(1)$ et $B(-7)$ sur la droite graduée : quel point $M(x)$ vérifie $AM = BM$ ?',
        'Pour $(I_1)$, commencer par factoriser par $2$ à l’intérieur de la valeur absolue : $|2x - 6| = 2|x - 3|$. Pour $(I_2)$, tracer sur la droite réelle les zones situées à une distance de $3$ comprise entre $1$ (exclu) et $4$ (inclus) !'
      ],
      solution:
        '**1. Résolution de $(E_1)$ et $(E_2)$**\n\n' +
        '- **$(E_1) : |x - 5| = 3$** équivaut à $d(x, 5) = 3$. Les deux réels situés à une distance égale à $3$ de $5$ sont $5 - 3 = 2$ et $5 + 3 = 8$.\n' +
        '$$\n' +
        '\\mathcal{S}_1 = \\{2\\,;\\, 8\\}.\n' +
        '$$\n' +
        '- **$(E_2) : |x + 2| = -4$** : pour tout réel $x$, une valeur absolue (distance) est toujours positive ou nulle ($|x + 2| \\ge 0$), elle ne peut donc jamais être égale à $-4 < 0$.\n' +
        '$$\n' +
        '\\mathcal{S}_2 = \\varnothing.\n' +
        '$$\n\n' +
        '**2. Résolution de $(E_3) : |x - 1| = |x + 7|$**\n\n' +
        'Notons $A(1)$, $B(-7)$ et $M(x)$ sur la droite réelle. L’équation s’écrit $|x - 1| = |x - (-7)|$, soit :\n' +
        '$$\n' +
        'AM = BM.\n' +
        '$$\n' +
        'Sur la droite réelle, l’unique point équidistant de $A$ et de $B$ est le **milieu** du segment $[AB]$, d’abscisse :\n' +
        '$$\n' +
        'x = \\frac{1 + (-7)}{2} = \\frac{-6}{2} = -3.\n' +
        '$$\n' +
        'Conclusion : **$\\mathcal{S}_3 = \\{-3\\}$** *(vérification : $|-3 - 1| = 4$ et $|-3 + 7| = 4$)*. \n\n' +
        '**3. Résolution de $(I_1) : |2x - 6| \\le 4$**\n\n' +
        'Factorisons par $2 > 0$ (en utilisant $|ab| = |a| \\cdot |b|$) :\n' +
        '$$\n' +
        '|2x - 6| \\le 4 \\iff 2|x - 3| \\le 4 \\iff |x - 3| \\le 2 \\iff d(x, 3) \\le 2.\n' +
        '$$\n' +
        'Les réels situés à une distance au plus égale à $2$ de $3$ sont ceux compris entre $3 - 2 = 1$ et $3 + 2 = 5$ :\n' +
        '$$\n' +
        '\\mathcal{S}_{I_1} = [1\\,;\\, 5].\n' +
        '$$\n\n' +
        '**4. Résolution de $(I_2) : 1 < |x - 3| \\le 4$**\n\n' +
        'Cette double inégalité signifie que la distance entre $x$ et $3$ est strictement supérieure à $1$ et inférieure ou égale à $4$. Sur la droite réelle, deux zones symétriques par rapport à $3$ conviennent :\n' +
        '- *à gauche de $3$ :* entre $3 - 4 = -1$ (inclus) et $3 - 1 = 2$ (exclu), soit $[-1\\,;\\, 2[$ ;\n' +
        '- *à droite de $3$ :* entre $3 + 1 = 4$ (exclu) et $3 + 4 = 7$ (inclus), soit $]4\\,;\\, 7]$.\n\n' +
        'Conclusion :\n' +
        '$$\n' +
        '\\mathcal{S}_{I_2} = [-1\\,;\\, 2[ \\;\\cup\\; ]4\\,;\\, 7].\n' +
        '$$',
      agregNote:
        'Sur $(I_1)$, une erreur très fréquente consiste à oublier le coefficient $2$ devant $x$ et à centrer l’intervalle en $6$ au lieu de $3$ ! Retenez la règle d’or : on ne lit le centre et le rayon que lorsque le coefficient devant $x$ vaut exactement $1$, sous la forme $|x - c| \\le r$.'
    },
    {
      id: 'ex-2de-1-5',
      level: '2de',
      chapterId: '2de-1',
      title: 'Arithmétique : parité, carrés d’entiers impairs et preuves de divisibilité',
      difficulty: 3,
      duration: '20 min',
      tags: ['Arithmétique', 'Parité', 'Divisibilité', 'Démonstration'],
      statement:
        '1. Démontrer, par disjonction de cas, que pour tout entier relatif $n$, le produit de deux entiers consécutifs $n(n + 1)$ est toujours **pair**.\n\n' +
        '2. Soit $a$ un entier impair.\n' +
        'a) Démontrer que $a^2 - 1$ est toujours un **multiple de $8$**.\n' +
        'b) En déduire que la somme des carrés de deux entiers impairs est toujours paire, mais n’est **jamais un multiple de $4$** (et ne peut donc jamais être le carré d’un entier).\n\n' +
        '3. Démontrer que la somme de trois entiers relatifs consécutifs est toujours un multiple de $3$, alors que la somme de quatre entiers relatifs consécutifs n’est **jamais** un multiple de $4$.',
      hints: [
        'Pour la question 2.a, écrire $a = 2k + 1$ ($k \\in \\mathbb{Z}$), calculer $a^2 - 1 = 4k^2 + 4k = 4k(k + 1)$, puis réutiliser la question 1 sur $k(k + 1)$ !',
        'Pour la question 3, écrire trois entiers consécutifs sous la forme $n - 1$, $n$, $n + 1$, et quatre entiers consécutifs sous la forme $n$, $n + 1$, $n + 2$, $n + 3$.'
      ],
      solution:
        '**1. Parité du produit $n(n + 1)$**\n\n' +
        'Procédons par disjonction de cas selon la parité de $n \\in \\mathbb{Z}$ :\n' +
        '- *Cas 1 : $n$ est pair.* Il existe $k \\in \\mathbb{Z}$ tel que $n = 2k$. Alors $n(n + 1) = 2\\bigl[k(2k + 1)\\bigr]$, qui est pair.\n' +
        '- *Cas 2 : $n$ est impair.* Il existe $k \\in \\mathbb{Z}$ tel que $n = 2k + 1$. Alors $n + 1 = 2k + 2 = 2(k + 1)$, donc $n(n + 1) = 2\\bigl[(2k + 1)(k + 1)\\bigr]$, qui est aussi pair.\n\n' +
        'Dans tous les cas, **$n(n + 1)$ est pair**.\n\n' +
        '**2. Carrés d’entiers impairs**\n\n' +
        'a) Comme $a$ est impair, il existe $k \\in \\mathbb{Z}$ tel que $a = 2k + 1$. Calculons $a^2 - 1$ :\n' +
        '$$\n' +
        'a^2 - 1 = (2k + 1)^2 - 1 = (4k^2 + 4k + 1) - 1 = 4k^2 + 4k = 4k(k + 1).\n' +
        '$$\n' +
        'Or, d’après la question 1, le produit $k(k + 1)$ de deux entiers consécutifs est pair : il existe $m \\in \\mathbb{Z}$ tel que $k(k + 1) = 2m$. On en déduit :\n' +
        '$$\n' +
        'a^2 - 1 = 4 \\times 2m = 8m,\n' +
        '$$\n' +
        'ce qui prouve que **$a^2 - 1$ est un multiple de $8$** (autrement dit, $a^2 = 8m + 1$).\n\n' +
        'b) Soient $a$ et $b$ deux entiers impairs. D’après 2.a, il existe $m, m\' \\in \\mathbb{Z}$ tels que $a^2 = 8m + 1$ et $b^2 = 8m\' + 1$. Leur somme vaut :\n' +
        '$$\n' +
        'a^2 + b^2 = 8(m + m\') + 2 = 2\\bigl(4(m + m\') + 1\\bigr).\n' +
        '$$\n' +
        '- Cette somme est bien un multiple de $2$, donc elle est **paire**.\n' +
        '- Écrivons-la sous la forme $a^2 + b^2 = 4q + 2$ avec $q = 2(m + m\') \\in \\mathbb{Z}$. Elle vérifie $4q < 4q + 2 < 4(q + 1)$ : strictement comprise entre deux multiples consécutifs de $4$, elle n’est **jamais multiple de $4$**.\n' +
        '- *Conséquence :* Si $a^2 + b^2 = c^2$ ($c \\in \\mathbb{Z}$), alors $c^2$ étant pair, $c$ serait pair ($c = 2p$), donc $c^2 = 4p^2$ serait multiple de $4$ — contradiction ! La somme des carrés de deux impairs n’est donc jamais un carré parfait.\n\n' +
        '**3. Sommes d’entiers consécutifs**\n\n' +
        '- *Trois entiers consécutifs :* Soient $n - 1$, $n$ et $n + 1$ ($n \\in \\mathbb{Z}$).\n' +
        '$$\n' +
        '(n - 1) + n + (n + 1) = 3n,\n' +
        '$$\n' +
        'qui est toujours un **multiple de $3$**.\n' +
        '- *Quatre entiers consécutifs :* Soient $n$, $n + 1$, $n + 2$ et $n + 3$ ($n \\in \\mathbb{Z}$).\n' +
        '$$\n' +
        'n + (n + 1) + (n + 2) + (n + 3) = 4n + 6 = 4(n + 1) + 2.\n' +
        '$$\n' +
        'Strictement compris entre les deux multiples consécutifs $4(n + 1)$ et $4(n + 2)$, ce nombre n’est **jamais un multiple de $4$**.',
      agregNote:
        'La propriété 2.a ($a$ impair $\\implies 8 \\mid (a^2 - 1)$) est un grand classique qui réapparaîtra en Terminale Maths Expertes sous la forme de congruence $a^2 \\equiv 1 \\pmod{8}$. Elle prouve notamment qu’aucun triangle rectangle à côtés entiers (triplet pythagoricien) ne peut avoir ses deux côtés de l’angle droit impairs !'
    },
    {
      id: 'ex-2de-1-6',
      level: '2de',
      chapterId: '2de-1',
      title: 'Irrationalité de $\\sqrt{3}$ par l’absurde (Défi Majorant)',
      difficulty: 4,
      duration: '25 min',
      tags: ['Irrationalité', 'Absurde', 'Arithmétique', 'Défi Majorant'],
      statement:
        'On souhaite adapter la démonstration d’irrationalité de $\\sqrt{2}$ au cas du nombre $\\sqrt{3}$.\n\n' +
        '1. **Lemme de divisibilité par $3$ :** Tout entier naturel $a$ s’écrit, d’après la division euclidienne par $3$, sous l’une des trois formes $3k$, $3k + 1$ ou $3k + 2$ (avec $k \\in \\mathbb{N}$).\n' +
        'a) Développer $a^2$ dans les deux cas $a = 3k + 1$ et $a = 3k + 2$, et montrer que dans ces deux cas $a^2$ n’est pas un multiple de $3$.\n' +
        'b) En déduire par contraposée que pour tout entier naturel $a$, si $a^2$ est un multiple de $3$, alors $a$ est un multiple de $3$.\n\n' +
        '2. **Démonstration par l’absurde :** Démontrer rigoureusement que $\\sqrt{3} \\notin \\mathbb{Q}$ (c’est-à-dire que $\\sqrt{3}$ est un nombre irrationnel).\n\n' +
        '3. **Conséquences :**\n' +
        'a) Démontrer par l’absurde que le nombre $\\alpha = 2 + 5\\sqrt{3}$ est également irrationnel.\n' +
        'b) Le nombre $\\beta = (\\sqrt{3} - 1)(\\sqrt{3} + 1)$ est-il rationnel ou irrationnel ? Que peut-on en conclure sur le produit de deux irrationnels ?',
      hints: [
        'À la question 1.a, mettre $3$ en facteur dans les premiers termes : par exemple $(3k + 2)^2 = 9k^2 + 12k + 4 = 3(3k^2 + 4k + 1) + 1$, qui a pour reste $1$ dans la division par $3$.',
        'Pour la question 2, supposer $\\sqrt{3} = \\dfrac{p}{q}$ sous forme **irréductible** ($p, q \\in \\mathbb{N}^*$), obtenir $p^2 = 3q^2$ et montrer successivement que $3$ divise $p$, puis que $3$ divise $q$ !'
      ],
      solution:
        '**1. Lemme : si $3$ divise $a^2$, alors $3$ divise $a$**\n\n' +
        'a) Étudions les deux cas où $a$ n’est pas multiple de $3$ :\n' +
        '- Si $a = 3k + 1$ ($k \\in \\mathbb{N}$), alors :\n' +
        '$$\n' +
        'a^2 = (3k + 1)^2 = 9k^2 + 6k + 1 = 3(3k^2 + 2k) + 1.\n' +
        '$$\n' +
        '- Si $a = 3k + 2$ ($k \\in \\mathbb{N}$), alors :\n' +
        '$$\n' +
        'a^2 = (3k + 2)^2 = 9k^2 + 12k + 4 = 3(3k^2 + 4k + 1) + 1.\n' +
        '$$\n' +
        'Dans les deux cas, $a^2$ est de la forme $3m + 1$ ($m \\in \\mathbb{N}$), strictement compris entre deux multiples consécutifs de $3$ ($3m < 3m + 1 < 3(m + 1)$) : donc $a^2$ n’est **pas** multiple de $3$.\n\n' +
        'b) Nous venons de prouver l’implication : « si $a$ n’est pas multiple de $3$, alors $a^2$ n’est pas multiple de $3$ ». Par **contraposée**, si $a^2$ est un multiple de $3$, alors $a$ est nécessairement un multiple de $3$.\n\n' +
        '**2. Preuve par l’absurde de l’irrationalité de $\\sqrt{3}$**\n\n' +
        'Supposons par l’absurde que $\\sqrt{3} \\in \\mathbb{Q}$. Il existe alors deux entiers naturels non nuls $p$ et $q$ tels que $\\sqrt{3} = \\dfrac{p}{q}$, avec la fraction $\\dfrac{p}{q}$ **irréductible** (donc $p$ et $q$ n’ont aucun diviseur commun autre que $1$).\n' +
        'En élevant au carré les deux membres :\n' +
        '$$\n' +
        '3 = \\frac{p^2}{q^2} \\iff p^2 = 3q^2.\n' +
        '$$\n' +
        '- Ainsi $p^2$ est un multiple de $3$. D’après le lemme de la question 1, $p$ est donc un multiple de $3$ : il existe $k \\in \\mathbb{N}^*$ tel que $p = 3k$.\n' +
        '- En remplaçant $p$ par $3k$ dans $p^2 = 3q^2$, on obtient :\n' +
        '$$\n' +
        '(3k)^2 = 3q^2 \\iff 9k^2 = 3q^2 \\iff q^2 = 3k^2.\n' +
        '$$\n' +
        '- Ainsi $q^2$ est aussi un multiple de $3$, et par le même lemme, $q$ est un multiple de $3$.\n\n' +
        'Les entiers $p$ et $q$ sont donc tous deux divisibles par $3$, ce qui contredit l’hypothèse que la fraction $\\dfrac{p}{q}$ est irréductible !\n' +
        'Conclusion : **$\\sqrt{3}$ est irrationnel**.\n\n' +
        '**3. Conséquences sur $\\alpha$ et $\\beta$**\n\n' +
        'a) Supposons par l’absurde que $\\alpha = 2 + 5\\sqrt{3}$ soit rationnel. Alors :\n' +
        '$$\n' +
        '\\sqrt{3} = \\frac{\\alpha - 2}{5}.\n' +
        '$$\n' +
        'Or la différence et le quotient (par $5 \\neq 0$) de nombres rationnels sont rationnels, ce qui impliquerait $\\sqrt{3} \\in \\mathbb{Q}$ : contradiction ! Donc **$\\alpha = 2 + 5\\sqrt{3}$ est irrationnel**.\n\n' +
        'b) Par la troisième identité remarquable :\n' +
        '$$\n' +
        '\\beta = (\\sqrt{3} - 1)(\\sqrt{3} + 1) = (\\sqrt{3})^2 - 1^2 = 3 - 1 = 2 \\in \\mathbb{N} \\subset \\mathbb{Q}.\n' +
        '$$\n' +
        'Ainsi $\\beta$ est **rationnel** (et même entier naturel), bien que $\\sqrt{3} - 1$ et $\\sqrt{3} + 1$ soient tous deux irrationnels : l’ensemble des irrationnels $\\mathbb{R} \\setminus \\mathbb{Q}$ n’est **pas stable par multiplication**.',
      agregNote:
        'Pourquoi cette démonstration échoue-t-elle si l’on remplace $3$ par $4$ ? Parce que le lemme « si $4 \\mid a^2$ alors $4 \\mid a$ » est **faux** (contre-exemple : $a = 2$, $4 \\mid 4$ mais $4 \\nmid 2$). En fait, $\\sqrt{n}$ est irrationnel si et seulement si $n$ n’est pas un carré parfait — une belle généralisation qui se démontre en Terminale Maths Expertes grâce à la décomposition en facteurs premiers !'
    },

    // -------------------------------------------------------------------------
    // 2de-2 : Calcul algébrique, équations et inéquations
    // -------------------------------------------------------------------------
    {
      id: 'ex-2de-2-3',
      level: '2de',
      chapterId: '2de-2',
      title: 'Simplification de racines carrées et quantité conjuguée',
      difficulty: 1,
      duration: '15 min',
      tags: ['Racines carrées', 'Quantité conjuguée', 'Télescopage', 'Socle'],
      statement:
        '1. Écrire $A = 3\\sqrt{20} - \\sqrt{80} + 2\\sqrt{45}$ sous la forme $a\\sqrt{5}$ où $a \\in \\mathbb{Z}$.\n\n' +
        '2. Écrire sans radical au dénominateur (en simplifiant au maximum) :\n' +
        '$$\n' +
        'B = \\frac{6}{\\sqrt{7} - 2} \\qquad \\text{et} \\qquad C = \\frac{\\sqrt{5} - 1}{\\sqrt{5} + 1}.\n' +
        '$$\n\n' +
        '3. En utilisant la quantité conjuguée pour chaque fraction, calculer la valeur exacte (et surprenante !) de la somme :\n' +
        '$$\n' +
        'S = \\frac{1}{\\sqrt{1} + \\sqrt{2}} + \\frac{1}{\\sqrt{2} + \\sqrt{3}} + \\frac{1}{\\sqrt{3} + \\sqrt{4}}.\n' +
        '$$',
      hints: [
        'Pour la question 1, faire apparaître le plus grand carré parfait sous chaque radical : $20 = 4 \\times 5$, $80 = 16 \\times 5$ et $45 = 9 \\times 5$.',
        'Pour la question 3, écrire $\\dfrac{1}{\\sqrt{k} + \\sqrt{k+1}} = \\dfrac{1}{\\sqrt{k+1} + \\sqrt{k}}$ et multiplier numérateur et dénominateur par $\\sqrt{k+1} - \\sqrt{k}$ : le dénominateur vaut $(k + 1) - k = 1$ !'
      ],
      solution:
        '**1. Simplification de $A$**\n\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'A &= 3\\sqrt{4 \\times 5} - \\sqrt{16 \\times 5} + 2\\sqrt{9 \\times 5} \\\\\n' +
        '&= 3 \\times 2\\sqrt{5} - 4\\sqrt{5} + 2 \\times 3\\sqrt{5} \\\\\n' +
        '&= (6 - 4 + 6)\\sqrt{5} = 8\\sqrt{5}.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '**2. Suppression des radicaux au dénominateur**\n\n' +
        '- *Calcul de $B$ :* Multiplions numérateur et dénominateur par la quantité conjuguée $\\sqrt{7} + 2$ :\n' +
        '$$\n' +
        'B = \\frac{6(\\sqrt{7} + 2)}{(\\sqrt{7} - 2)(\\sqrt{7} + 2)} = \\frac{6(\\sqrt{7} + 2)}{7 - 4} = \\frac{6(\\sqrt{7} + 2)}{3} = 2(\\sqrt{7} + 2) = 4 + 2\\sqrt{7}.\n' +
        '$$\n' +
        '- *Calcul de $C$ :* Multiplions numérateur et dénominateur par $\\sqrt{5} - 1$ :\n' +
        '$$\n' +
        'C = \\frac{(\\sqrt{5} - 1)^2}{(\\sqrt{5} + 1)(\\sqrt{5} - 1)} = \\frac{5 - 2\\sqrt{5} + 1}{5 - 1} = \\frac{6 - 2\\sqrt{5}}{4} = \\frac{3 - \\sqrt{5}}{2}.\n' +
        '$$\n\n' +
        '**3. Calcul exact de la somme $S$ (somme télescopique)**\n\n' +
        'Pour chaque entier $k \\ge 1$, multiplions par la quantité conjuguée $\\sqrt{k + 1} - \\sqrt{k}$ :\n' +
        '$$\n' +
        '\\frac{1}{\\sqrt{k} + \\sqrt{k + 1}} = \\frac{\\sqrt{k + 1} - \\sqrt{k}}{(\\sqrt{k + 1} + \\sqrt{k})(\\sqrt{k + 1} - \\sqrt{k})} = \\frac{\\sqrt{k + 1} - \\sqrt{k}}{(k + 1) - k} = \\sqrt{k + 1} - \\sqrt{k}.\n' +
        '$$\n' +
        'En appliquant cette identité aux trois termes de $S$, les radicaux intermédiaires s’éliminent deux à deux :\n' +
        '$$\n' +
        'S = (\\sqrt{2} - \\sqrt{1}) + (\\sqrt{3} - \\sqrt{2}) + (\\sqrt{4} - \\sqrt{3}) = \\sqrt{4} - \\sqrt{1} = 2 - 1 = 1.\n' +
        '$$',
      agregNote:
        'La question 3 est votre première rencontre avec une **somme télescopique** : avec $99$ termes jusqu’à $\\frac{1}{\\sqrt{99} + \\sqrt{100}}$, le résultat serait tout aussi instantané : $\\sqrt{100} - \\sqrt{1} = 9$ ! Cette technique deviendra un outil majeur en Première et en Terminale (suites et intégrales).'
    },
    {
      id: 'ex-2de-2-4',
      level: '2de',
      chapterId: '2de-2',
      title: 'Identités remarquables, factorisation avancée et équations produit nul',
      difficulty: 2,
      duration: '18 min',
      tags: ['Factorisation', 'Identités remarquables', 'Équations'],
      statement:
        '1. Factoriser au maximum chacune des trois expressions suivantes (pour tout réel $x$) :\n' +
        '- $P(x) = (2x - 3)^2 - (x + 1)^2$\n' +
        '- $Q(x) = (3x - 2)(x + 5) - (9x^2 - 4)$\n' +
        '- $R(x) = 4x^2 - 12x + 9 - (2x - 3)(x + 4)$\n\n' +
        '2. En déduire l’ensemble des solutions dans $\\mathbb{R}$ des équations $P(x) = 0$ et $Q(x) = 0$.\n\n' +
        '3. Calculer mentalement (sans calculatrice) la valeur exacte de $N = 10\\,001^2 - 9\\,999^2$.',
      hints: [
        'Toujours chercher une identité remarquable **cachée** avant de factoriser : $9x^2 - 4 = (3x)^2 - 2^2$ pour $Q(x)$, et $4x^2 - 12x + 9 = (2x - 3)^2$ pour $R(x)$ !',
        'Lorsqu’on soustrait une parenthèse dans une factorisation, utiliser des crochets $[\\dots]$ puis distribuer soigneusement le signe « $-$ » sur **chaque terme** de la seconde parenthèse.'
      ],
      solution:
        '**1. Factorisations**\n\n' +
        '- *Expression $P(x)$ :* On reconnaît une différence de deux carrés $A^2 - B^2 = (A - B)(A + B)$ avec $A = 2x - 3$ et $B = x + 1$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'P(x) &= \\bigl[(2x - 3) - (x + 1)\\bigr]\\bigl[(2x - 3) + (x + 1)\\bigr] \\\\\n' +
        '&= (2x - 3 - x - 1)(2x - 3 + x + 1) \\\\\n' +
        '&= (x - 4)(3x - 2).\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '- *Expression $Q(x)$ :* Remarquons d’abord que $9x^2 - 4 = (3x)^2 - 2^2 = (3x - 2)(3x + 2)$, ce qui fait apparaître le facteur commun $(3x - 2)$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'Q(x) &= (3x - 2)(x + 5) - (3x - 2)(3x + 2) \\\\\n' +
        '&= (3x - 2)\\bigl[(x + 5) - (3x + 2)\\bigr] \\\\\n' +
        '&= (3x - 2)(x + 5 - 3x - 2) \\\\\n' +
        '&= (3x - 2)(-2x + 3).\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '- *Expression $R(x)$ :* Reconnaissons l’identité $4x^2 - 12x + 9 = (2x - 3)^2$, qui dévoile le facteur commun $(2x - 3)$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'R(x) &= (2x - 3)^2 - (2x - 3)(x + 4) \\\\\n' +
        '&= (2x - 3)\\bigl[(2x - 3) - (x + 4)\\bigr] \\\\\n' +
        '&= (2x - 3)(2x - 3 - x - 4) \\\\\n' +
        '&= (2x - 3)(x - 7).\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '**2. Résolutions des équations produit nul**\n\n' +
        'Un produit de facteurs est nul si et seulement si l’un au moins des facteurs est nul :\n' +
        '- $P(x) = 0 \\iff (x - 4)(3x - 2) = 0 \\iff x - 4 = 0 \\text{ ou } 3x - 2 = 0 \\iff x = 4 \\text{ ou } x = \\dfrac{2}{3}$.\n' +
        'D’où **$\\mathcal{S}_P = \\left\\{\\dfrac{2}{3}\\,;\\, 4\\right\\}$**.\n' +
        '- $Q(x) = 0 \\iff (3x - 2)(-2x + 3) = 0 \\iff x = \\dfrac{2}{3} \\text{ ou } x = \\dfrac{3}{2}$.\n' +
        'D’où **$\\mathcal{S}_Q = \\left\\{\\dfrac{2}{3}\\,;\\, \\dfrac{3}{2}\\right\\}$**.\n\n' +
        '**3. Calcul astucieux de $N$**\n\n' +
        'En appliquant $a^2 - b^2 = (a - b)(a + b)$ :\n' +
        '$$\n' +
        'N = 10\\,001^2 - 9\\,999^2 = (10\\,001 - 9\\,999)(10\\,001 + 9\\,999) = 2 \\times 20\\,000 = 40\\,000.\n' +
        '$$',
      agregNote:
        'Un réflexe de contrôle infaillible en devoir surveillé : pour vérifier une factorisation en $3$ secondes, testez-la en $x = 0$ (et $x = 1$) ! Par exemple pour $R$ : $R(0) = 9 - (-3)(4) = 21$ et $(2\\times 0 - 3)(0 - 7) = (-3)(-7) = 21$. Si les valeurs diffèrent, il y a une erreur de signe !'
    },
    {
      id: 'ex-2de-2-5',
      level: '2de',
      chapterId: '2de-2',
      title: 'Inéquations quotients avec tableaux de signes et valeurs interdites',
      difficulty: 3,
      duration: '20 min',
      tags: ['Inéquations', 'Quotient', 'Tableau de signes', 'Valeurs interdites'],
      statement:
        'Résoudre dans $\\mathbb{R}$ les deux inéquations quotients suivantes, en précisant systématiquement les **valeurs interdites** et en dressant un tableau de signes complet :\n\n' +
        '1. $(I_1) : \\dfrac{4x - 1}{2 - x} > -3$\n\n' +
        '2. $(I_2) : \\dfrac{x^2 - 9}{(x + 1)(5 - 2x)} \\le 0$',
      hints: [
        'Pour $(I_1)$, ne jamais multiplier par $(2 - x)$ (dont le signe varie !). Ajouter $3$ aux deux membres, réduire au même dénominateur $(2 - x)$, puis étudier le signe de l’unique quotient obtenu.',
        'Pour $(I_2)$, factoriser le numérateur $x^2 - 9 = (x - 3)(x + 3)$ pour obtenir $4$ facteurs affines, ranger les $4$ valeurs critiques ($-3 < -1 < 2{,}5 < 3$) et placer une **double barre** sous les deux valeurs interdites ($-1$ et $2{,}5$).'
      ],
      solution:
        '**1. Résolution de $(I_1) : \\dfrac{4x - 1}{2 - x} > -3$**\n\n' +
        '- *Valeur interdite :* $2 - x = 0 \\iff x = 2$. On travaille sur $\\mathbb{R} \\setminus \\{2\\}$.\n' +
        '- *Transformation en quotient comparé à $0$ :* Pour tout $x \\neq 2$,\n' +
        '$$\n' +
        '\\frac{4x - 1}{2 - x} > -3 \\iff \\frac{4x - 1}{2 - x} + 3 > 0 \\iff \\frac{(4x - 1) + 3(2 - x)}{2 - x} > 0 \\iff \\frac{x + 5}{2 - x} > 0.\n' +
        '$$\n' +
        '- *Signes des facteurs :* $x + 5 = 0 \\iff x = -5$ (négatif avant $-5$, positif après) ; $2 - x = 0 \\iff x = 2$ (positif avant $2$, négatif après car le coefficient directeur vaut $-1 < 0$).\n\n' +
        '| $x$ | $-\\infty$ | | $-5$ | | $2$ | | $+\\infty$ |\n' +
        '| --- | --- | --- | --- | --- | --- | --- | --- |\n' +
        '| $x + 5$ | | $-$ | $0$ | $+$ | | $+$ | |\n' +
        '| $2 - x$ | | $+$ | | $+$ | $0$ | $-$ | |\n' +
        '| $\\dfrac{x + 5}{2 - x}$ | | $-$ | $0$ | $+$ | $\\Vert$ | $-$ | |\n\n' +
        'L’inégalité étant stricte ($> 0$), on exclut $-5$ et la valeur interdite $2$ :\n' +
        '$$\n' +
        '\\mathcal{S}_1 = ]-5\\,;\\, 2[.\n' +
        '$$\n\n' +
        '**2. Résolution de $(I_2) : \\dfrac{x^2 - 9}{(x + 1)(5 - 2x)} \\le 0$**\n\n' +
        '- *Valeurs interdites :* $(x + 1)(5 - 2x) = 0 \\iff x = -1 \\text{ ou } x = \\dfrac{5}{2} = 2{,}5$. On travaille sur $\\mathbb{R} \\setminus \\left\\{-1\\,;\\, \\dfrac{5}{2}\\right\\}$.\n' +
        '- *Factorisation du numérateur :* $x^2 - 9 = (x + 3)(x - 3)$, qui s’annule en $-3$ et $3$.\n' +
        '- *Tableau de signes complet* (bornes rangées par ordre croissant : $-3 < -1 < \\dfrac{5}{2} < 3$) :\n\n' +
        '| $x$ | $-\\infty$ | | $-3$ | | $-1$ | | $\\frac{5}{2}$ | | $3$ | | $+\\infty$ |\n' +
        '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n' +
        '| $x + 3$ | | $-$ | $0$ | $+$ | | $+$ | | $+$ | | $+$ | |\n' +
        '| $x - 3$ | | $-$ | | $-$ | | $-$ | | $-$ | $0$ | $+$ | |\n' +
        '| $x + 1$ | | $-$ | | $-$ | $0$ | $+$ | | $+$ | | $+$ | |\n' +
        '| $5 - 2x$ | | $+$ | | $+$ | | $+$ | $0$ | $-$ | | $-$ | |\n' +
        '| Quotient | | $-$ | $0$ | $+$ | $\\Vert$ | $-$ | $\\Vert$ | $+$ | $0$ | $-$ | |\n\n' +
        'L’inégalité étant large ($\\le 0$), on **inclut** les racines du numérateur ($-3$ et $3$) mais on **exclut** impérativement les valeurs interdites ($-1$ et $\\dfrac{5}{2}$) :\n' +
        '$$\n' +
        '\\mathcal{S}_2 = ]-\\infty\\,;\\, -3] \\;\\cup\\; \\left]-1\\,;\\, \\frac{5}{2}\\right[ \\;\\cup\\; [3\\,;\\, +\\infty[.\n' +
        '$$',
      agregNote:
        'Pour éviter toute erreur de signe dans un grand tableau de signes, comptez simplement le nombre de signes « $-$ » dans chaque colonne (pair $\\implies +$, impair $\\implies -$), puis vérifiez une valeur test simple comme $x = 0$ : ici $\\frac{0 - 9}{(1)(5)} = -\\frac{9}{5} < 0$, ce qui confirme immédiatement le signe « $-$ » sur $\\left]-1\\,;\\, \\frac{5}{2}\\right[$ !'
    },
    {
      id: 'ex-2de-2-6',
      level: '2de',
      chapterId: '2de-2',
      title: 'L’inégalité $a^2 + b^2 \\ge 2ab$ et ses conséquences (Défi Majorant)',
      difficulty: 4,
      duration: '25 min',
      tags: ['Inégalités', 'Identités remarquables', 'Optimisation', 'Défi Majorant'],
      statement:
        'L’inégalité élémentaire « un carré est toujours positif ou nul » est l’un des outils les plus puissants de toute l’analyse. Ce défi en explore quatre applications majeures.\n\n' +
        '1. Démontrer que pour tous réels $a$ et $b$, on a :\n' +
        '$$\n' +
        'a^2 + b^2 \\ge 2ab,\n' +
        '$$\n' +
        'et préciser exactement à quelle condition l’égalité a lieu.\n\n' +
        '2. **Somme d’un positif et de son inverse :** En choisissant judicieusement $a$ et $b$ en fonction de $x$, démontrer que pour tout réel $x > 0$ :\n' +
        '$$\n' +
        'x + \\frac{1}{x} \\ge 2.\n' +
        '$$\n' +
        'Pour quelle valeur de $x$ cette somme atteint-elle son minimum ?\n\n' +
        '3. **Inégalité arithmético-géométrique (IAG) :** En posant $a = \\sqrt{u}$ et $b = \\sqrt{v}$, démontrer que pour tous réels $u \\ge 0$ et $v \\ge 0$ :\n' +
        '$$\n' +
        '\\sqrt{uv} \\le \\frac{u + v}{2}.\n' +
        '$$\n' +
        'En déduire que parmi tous les rectangles de périmètre $20\\text{ cm}$, celui d’aire maximale est le carré de côté $5\\text{ cm}$.\n\n' +
        '4. **Extension à trois variables :** Démontrer que pour tous réels $a, b, c$,\n' +
        '$$\n' +
        'a^2 + b^2 + c^2 \\ge ab + bc + ca,\n' +
        '$$\n' +
        'et préciser le cas d’égalité.',
      hints: [
        'Pour la question 2, comme $x > 0$, poser $a = \\sqrt{x}$ et $b = \\dfrac{1}{\\sqrt{x}}$ (ainsi $a^2 + b^2 = x + \\dfrac{1}{x}$ et $ab = 1$ !).',
        'Pour la question 4, écrire trois fois l’inégalité de la question 1 : pour $(a, b)$, pour $(b, c)$ et pour $(c, a)$, puis additionner membre à membre les trois inégalités !'
      ],
      solution:
        '**1. Preuve de $a^2 + b^2 \\ge 2ab$**\n\n' +
        'Pour tous réels $a$ et $b$, étudions le signe de la différence :\n' +
        '$$\n' +
        '(a^2 + b^2) - 2ab = a^2 - 2ab + b^2 = (a - b)^2 \\ge 0.\n' +
        '$$\n' +
        'Donc **$a^2 + b^2 \\ge 2ab$** pour tous $a, b \\in \\mathbb{R}$.\n' +
        'De plus, il y a égalité si et seulement si $(a - b)^2 = 0 \\iff a - b = 0 \\iff$ **$a = b$**.\n\n' +
        '**2. Minimum de $x + \\dfrac{1}{x}$ sur $]0\\,;\\, +\\infty[$**\n\n' +
        'Soit $x > 0$. Posons $a = \\sqrt{x}$ et $b = \\dfrac{1}{\\sqrt{x}}$ (bien définis car $x > 0$). L’inégalité de la question 1 donne :\n' +
        '$$\n' +
        '(\\sqrt{x})^2 + \\left(\\frac{1}{\\sqrt{x}}\\right)^2 \\ge 2\\sqrt{x} \\cdot \\frac{1}{\\sqrt{x}} \\iff x + \\frac{1}{x} \\ge 2.\n' +
        '$$\n' +
        'Le cas d’égalité est $\\sqrt{x} = \\dfrac{1}{\\sqrt{x}} \\iff x = 1$. Le minimum de $x + \\dfrac{1}{x}$ sur $]0\\,;\\, +\\infty[$ vaut donc **$2$**, atteint uniquement en **$x = 1$**.\n\n' +
        '**3. Inégalité arithmético-géométrique et rectangle d’aire maximale**\n\n' +
        'Pour tous $u \\ge 0$ et $v \\ge 0$, appliquons la question 1 à $a = \\sqrt{u}$ et $b = \\sqrt{v}$ :\n' +
        '$$\n' +
        'u + v \\ge 2\\sqrt{u}\\sqrt{v} = 2\\sqrt{uv} \\iff \\sqrt{uv} \\le \\frac{u + v}{2},\n' +
        '$$\n' +
        'avec égalité si et seulement si $\\sqrt{u} = \\sqrt{v} \\iff u = v$.\n\n' +
        '*Application géométrique :* Soient $u > 0$ et $v > 0$ les dimensions d’un rectangle de périmètre $2(u + v) = 20\\text{ cm}$, donc $u + v = 10\\text{ cm}$. Par l’IAG :\n' +
        '$$\n' +
        '\\sqrt{uv} \\le \\frac{10}{2} = 5.\n' +
        '$$\n' +
        'Les deux membres étant positifs, la fonction carré (croissante sur $\\mathbb{R}_+$) donne :\n' +
        '$$\n' +
        '\\mathcal{A} = uv \\le 25\\text{ cm}^2.\n' +
        '$$\n' +
        'L’égalité $\\mathcal{A} = 25\\text{ cm}^2$ est atteinte si et seulement si $u = v = 5\\text{ cm}$, c’est-à-dire lorsque le rectangle est un **carré de côté $5\\text{ cm}$**.\n\n' +
        '**4. Inégalité à trois variables**\n\n' +
        'Pour tous réels $a, b, c$, appliquons la question 1 aux trois couples $(a, b)$, $(b, c)$ et $(c, a)$ :\n' +
        '$$\n' +
        'a^2 + b^2 \\ge 2ab, \\qquad b^2 + c^2 \\ge 2bc, \\qquad c^2 + a^2 \\ge 2ca.\n' +
        '$$\n' +
        'En additionnant membre à membre ces trois inégalités :\n' +
        '$$\n' +
        '2(a^2 + b^2 + c^2) \\ge 2(ab + bc + ca) \\iff a^2 + b^2 + c^2 \\ge ab + bc + ca.\n' +
        '$$\n' +
        'L’égalité a lieu si et seulement si les trois inégalités sont simultanément des égalités, c’est-à-dire **$a = b = c$** *(on le voit aussi via l’identité $a^2 + b^2 + c^2 - ab - bc - ca = \\frac{1}{2}\\bigl[(a - b)^2 + (b - c)^2 + (c - a)^2\\bigr]$)*.',
      agregNote:
        'Savoir prouver une inégalité en la ramenant à une **somme de carrés** est le réflexe n°1 en olympiades et en classes préparatoires (MPSI/MP2I). L’inégalité arithmético-géométrique $\\sqrt{uv} \\le \\frac{u+v}{2}$ que vous venez de démontrer se généralise à $n$ variables (cf. le défi Terminale sur l’inégalité de Jensen) !'
    },

    // -------------------------------------------------------------------------
    // 2de-3 : Généralités sur les fonctions
    // -------------------------------------------------------------------------
    {
      id: 'ex-2de-3-3',
      level: '2de',
      chapterId: '2de-3',
      title: 'Déterminer un ensemble de définition (quotients et racines carrées)',
      difficulty: 1,
      duration: '15 min',
      tags: ['Fonctions', 'Domaine de définition', 'Quotients', 'Racines', 'Socle'],
      statement:
        'Déterminer l’ensemble de définition (écrit sous forme d’intervalle ou de réunion d’intervalles) de chacune des cinq fonctions suivantes, en justifiant rigoureusement chaque contrainte :\n\n' +
        '1. $f_1(x) = \\dfrac{3x + 1}{x^2 - 4}$\n\n' +
        '2. $f_2(x) = \\sqrt{3x + 6}$\n\n' +
        '3. $f_3(x) = \\dfrac{5}{\\sqrt{4 - 2x}}$\n\n' +
        '4. $f_4(x) = \\dfrac{\\sqrt{x + 2}}{x - 1}$\n\n' +
        '5. $f_5(x) = \\dfrac{2x - 7}{x^2 + 9}$',
      hints: [
        'Les deux règles d’or en Seconde : (1) un **dénominateur** doit être non nul ($\\neq 0$) ; (2) l’expression sous une **racine carrée** doit être positive ou nulle ($\\ge 0$).',
        'Si une racine carrée se trouve au **dénominateur** (comme pour $f_3$), les deux contraintes se cumulent : l’expression sous le radical doit être **strictement positive** ($> 0$) !'
      ],
      solution:
        '**1. Fonction $f_1(x) = \\dfrac{3x + 1}{x^2 - 4}$**\n\n' +
        '$f_1(x)$ existe si et seulement si son dénominateur est non nul :\n' +
        '$$\n' +
        'x^2 - 4 \\neq 0 \\iff (x - 2)(x + 2) \\neq 0 \\iff x \\neq -2 \\text{ et } x \\neq 2.\n' +
        '$$\n' +
        'Donc **$\\mathcal{D}_1 = \\mathbb{R} \\setminus \\{-2\\,;\\, 2\\} = ]-\\infty\\,;\\, -2[ \\;\\cup\\; ]-2\\,;\\, 2[ \\;\\cup\\; ]2\\,;\\, +\\infty[$**.\n\n' +
        '**2. Fonction $f_2(x) = \\sqrt{3x + 6}$**\n\n' +
        '$f_2(x)$ existe si et seulement si l’expression sous le radical est positive ou nulle :\n' +
        '$$\n' +
        '3x + 6 \\ge 0 \\iff 3x \\ge -6 \\iff x \\ge -2.\n' +
        '$$\n' +
        'Donc **$\\mathcal{D}_2 = [-2\\,;\\, +\\infty[$**.\n\n' +
        '**3. Fonction $f_3(x) = \\dfrac{5}{\\sqrt{4 - 2x}}$**\n\n' +
        'Il faut simultanément $4 - 2x \\ge 0$ (pour la racine carrée) et $\\sqrt{4 - 2x} \\neq 0$ (car c’est un dénominateur), soit la contrainte stricte :\n' +
        '$$\n' +
        '4 - 2x > 0 \\iff 4 > 2x \\iff x < 2.\n' +
        '$$\n' +
        'Donc **$\\mathcal{D}_3 = ]-\\infty\\,;\\, 2[$** (crochet **ouvert** en $2$ !).\n\n' +
        '**4. Fonction $f_4(x) = \\dfrac{\\sqrt{x + 2}}{x - 1}$**\n\n' +
        'Il faut simultanément :\n' +
        '- $x + 2 \\ge 0 \\iff x \\ge -2$ (existence du numérateur) ;\n' +
        '- $x - 1 \\neq 0 \\iff x \\neq 1$ (dénominateur non nul).\n\n' +
        'L’ensemble des réels supérieurs ou égaux à $-2$ et différents de $1$ est :\n' +
        '$$\n' +
        '\\mathcal{D}_4 = [-2\\,;\\, 1[ \\;\\cup\\; ]1\\,;\\, +\\infty[.\n' +
        '$$\n\n' +
        '**5. Fonction $f_5(x) = \\dfrac{2x - 7}{x^2 + 9}$**\n\n' +
        'Pour tout réel $x$, $x^2 \\ge 0$, donc $x^2 + 9 \\ge 9 > 0$ : le dénominateur ne s’annule jamais sur $\\mathbb{R}$.\n' +
        'Donc **$\\mathcal{D}_5 = \\mathbb{R} = ]-\\infty\\,;\\, +\\infty[$**.',
      agregNote:
        'Comparez attentivement $f_1$ (dénominateur $x^2 - 4$, deux valeurs interdites $-2$ et $2$) et $f_5$ (dénominateur $x^2 + 9$, aucune valeur interdite car somme d’un carré et d’un strictement positif). De même, la différence entre $\\sqrt{u}$ ($u \\ge 0$) et $\\frac{1}{\\sqrt{u}}$ ($u > 0$) ne tient qu’à un seul crochet, mais c’est précisément ce que vérifient les professeurs de lycée !'
    },
    {
      id: 'ex-2de-3-4',
      level: '2de',
      chapterId: '2de-3',
      title: 'Étude algébrique de la parité : paire, impaire ou ni l’un ni l’autre',
      difficulty: 2,
      duration: '18 min',
      tags: ['Fonctions', 'Parité', 'Symétrie', 'Contre-exemple'],
      statement:
        'Étudier la parité (paire, impaire, ou ni paire ni impaire) de chacune des quatre fonctions ci-dessous, en rédigeant rigoureusement :\n\n' +
        '1. $f(x) = \\dfrac{x^2 - 1}{x^2 + 4}$ définie sur $\\mathbb{R}$.\n\n' +
        '2. $g(x) = x^3 - 5x$ définie sur $\\mathbb{R}$.\n\n' +
        '3. $h(x) = x^2 + 2x$ définie sur $\\mathbb{R}$.\n\n' +
        '4. $k(x) = \\dfrac{1}{x}$ définie sur $]0\\,;\\, +\\infty[$.\n\n' +
        '5. **Propriété générale :** Soit $u$ une fonction **impaire** définie sur $[-5\\,;\\, 5]$ telle que $u(2) = -3$. Que valent $u(-2)$ et $u(0)$ ? Justifier rigoureusement la valeur de $u(0)$.',
      hints: [
        'Pour montrer qu’une fonction est paire ou impaire, vérifier **d’abord** que le domaine de définition $\\mathcal{D}$ est symétrique par rapport à $0$ (pour tout $x \\in \\mathcal{D}$, $-x \\in \\mathcal{D}$), puis calculer $f(-x)$.',
        'Pour prouver qu’une fonction n’est **ni paire ni impaire** (comme $h$), il suffit d’un simple **contre-exemple numérique** (calculer $h(1)$ et $h(-1)$) !'
      ],
      solution:
        '**1. Fonction $f(x) = \\dfrac{x^2 - 1}{x^2 + 4}$ sur $\\mathbb{R}$**\n\n' +
        '- Le domaine $\\mathcal{D}_f = \\mathbb{R}$ est symétrique par rapport à $0$.\n' +
        '- Pour tout $x \\in \\mathbb{R}$ :\n' +
        '$$\n' +
        'f(-x) = \\frac{(-x)^2 - 1}{(-x)^2 + 4} = \\frac{x^2 - 1}{x^2 + 4} = f(x).\n' +
        '$$\n' +
        'La fonction $f$ est donc **paire** (sa courbe est symétrique par rapport à l’axe des ordonnées).\n\n' +
        '**2. Fonction $g(x) = x^3 - 5x$ sur $\\mathbb{R}$**\n\n' +
        '- Le domaine $\\mathcal{D}_g = \\mathbb{R}$ est symétrique par rapport à $0$.\n' +
        '- Pour tout $x \\in \\mathbb{R}$ :\n' +
        '$$\n' +
        'g(-x) = (-x)^3 - 5(-x) = -x^3 + 5x = -(x^3 - 5x) = -g(x).\n' +
        '$$\n' +
        'La fonction $g$ est donc **impaire** (sa courbe est symétrique par rapport à l’origine $O$).\n\n' +
        '**3. Fonction $h(x) = x^2 + 2x$ sur $\\mathbb{R}$**\n\n' +
        'Testons avec $x = 1$ et $-x = -1$ :\n' +
        '$$\n' +
        'h(1) = 1^2 + 2(1) = 3, \\qquad h(-1) = (-1)^2 + 2(-1) = 1 - 2 = -1.\n' +
        '$$\n' +
        '- Comme $h(-1) = -1 \\neq 3 = h(1)$, la fonction $h$ n’est pas paire.\n' +
        '- Comme $h(-1) = -1 \\neq -3 = -h(1)$, la fonction $h$ n’est pas impaire.\n' +
        'Conclusion : **$h$ n’est ni paire ni impaire**.\n\n' +
        '**4. Fonction $k(x) = \\dfrac{1}{x}$ sur $]0\\,;\\, +\\infty[$**\n\n' +
        'Attention au domaine ! On a $1 \\in \\mathcal{D}_k = ]0\\,;\\, +\\infty[$, mais $-1 \\notin \\mathcal{D}_k$.\n' +
        'Le domaine de définition n’étant **pas symétrique par rapport à $0$**, la fonction $k$ (ainsi restreinte) n’est **ni paire ni impaire**.\n\n' +
        '**5. Valeurs de $u(-2)$ et $u(0)$**\n\n' +
        '- Par définition d’une fonction impaire, $u(-2) = -u(2) = -(-3) = 3$.\n' +
        '- Comme $0 \\in [-5\\,;\\, 5]$, on peut appliquer la relation $u(-x) = -u(x)$ pour $x = 0$ :\n' +
        '$$\n' +
        'u(-0) = -u(0) \\iff u(0) = -u(0) \\iff 2u(0) = 0 \\iff u(0) = 0.\n' +
        '$$\n' +
        'Ainsi, toute fonction impaire définie en $0$ vérifie nécessairement **$u(0) = 0$** (sa courbe passe par l’origine).',
      agregNote:
        'Ne tombez jamais dans le piège logique de croire qu’une fonction qui n’est pas paire serait impaire ! La grande majorité des fonctions ne sont ni paires ni impaires. Et n’oubliez jamais l’efficacité chirurgicale du **contre-exemple numérique** ($h(1)$ vs $h(-1)$) : un seul contre-exemple suffit à réfuter une propriété universelle (« pour tout $x$ »).'
    },
    {
      id: 'ex-2de-3-5',
      level: '2de',
      chapterId: '2de-3',
      title: 'Démontrer un extremum par étude de la différence $f(x) - M$',
      difficulty: 3,
      duration: '20 min',
      tags: ['Fonctions', 'Extremum', 'Minimum', 'Maximum', 'Algèbre'],
      statement:
        'En Seconde (avant de disposer de la dérivée), la méthode de référence pour démontrer qu’un réel $m$ ou $M$ est un extremum global consiste à étudier le signe de la différence $f(x) - m$ (ou $f(x) - M$), **puis** à vérifier que cette borne est atteinte.\n\n' +
        '1. On considère la fonction $f$ définie sur $\\mathbb{R}$ par $f(x) = 2x^2 - 8x + 11$.\n' +
        'a) Calculer $f(2)$.\n' +
        'b) Montrer que pour tout réel $x$, $f(x) - 3 = 2(x - 2)^2$.\n' +
        'c) En déduire que $f$ admet un **minimum** sur $\\mathbb{R}$, en précisant sa valeur et en quel(s) réel(s) il est atteint.\n\n' +
        '2. On considère la fonction $g$ définie sur $\\mathbb{R}$ par :\n' +
        '$$\n' +
        'g(x) = \\frac{6x}{x^2 + 9}.\n' +
        '$$\n' +
        'a) Justifier que $g$ est définie sur tout $\\mathbb{R}$, puis démontrer que pour tout réel $x$,\n' +
        '$$\n' +
        'g(x) - 1 = -\\frac{(x - 3)^2}{x^2 + 9}.\n' +
        '$$\n' +
        'b) En déduire que $g$ admet un **maximum** sur $\\mathbb{R}$, en précisant sa valeur et où il est atteint.\n' +
        'c) Par la parité de $g$ (ou par un calcul analogue), déterminer le **minimum** de $g$ sur $\\mathbb{R}$.',
      hints: [
        'Un extremum nécessite **deux** justifications : une inégalité valable pour tout $x \\in \\mathcal{D}$ (ex. $f(x) \\ge 3$) **et** l’existence d’au moins un $x_0 \\in \\mathcal{D}$ tel que $f(x_0) = 3$ !',
        'Pour la question 2.a, réduire $g(x) - 1 = \\dfrac{6x}{x^2 + 9} - \\dfrac{x^2 + 9}{x^2 + 9}$ au même dénominateur et mettre $-1$ en facteur au numérateur pour reconnaître $-(x^2 - 6x + 9)$ !'
      ],
      solution:
        '**1. Minimum global de $f(x) = 2x^2 - 8x + 11$**\n\n' +
        'a) $f(2) = 2 \\times 2^2 - 8 \\times 2 + 11 = 8 - 16 + 11 = 3$.\n\n' +
        'b) Pour tout $x \\in \\mathbb{R}$ :\n' +
        '$$\n' +
        'f(x) - 3 = 2x^2 - 8x + 11 - 3 = 2x^2 - 8x + 8 = 2(x^2 - 4x + 4) = 2(x - 2)^2.\n' +
        '$$\n\n' +
        'c) Pour tout $x \\in \\mathbb{R}$, $(x - 2)^2 \\ge 0$ donc $2(x - 2)^2 \\ge 0$, c’est-à-dire $f(x) - 3 \\ge 0$, soit **$f(x) \\ge 3$**.\n' +
        'De plus, cette borne est atteinte puisque $f(2) = 3$ (et uniquement en $x = 2$, car $2(x - 2)^2 = 0 \\iff x = 2$).\n' +
        'Conclusion : **$f$ admet un minimum sur $\\mathbb{R}$ égal à $3$, atteint uniquement en $x = 2$**.\n\n' +
        '**2. Extrema globaux de $g(x) = \\dfrac{6x}{x^2 + 9}$**\n\n' +
        'a) Pour tout $x \\in \\mathbb{R}$, $x^2 + 9 \\ge 9 > 0$, donc le dénominateur ne s’annule jamais : $\\mathcal{D}_g = \\mathbb{R}$.\n' +
        'Pour tout $x \\in \\mathbb{R}$, calculons la différence :\n' +
        '$$\n' +
        'g(x) - 1 = \\frac{6x}{x^2 + 9} - 1 = \\frac{6x - (x^2 + 9)}{x^2 + 9} = \\frac{-x^2 + 6x - 9}{x^2 + 9} = -\\frac{x^2 - 6x + 9}{x^2 + 9} = -\\frac{(x - 3)^2}{x^2 + 9}.\n' +
        '$$\n\n' +
        'b) Pour tout $x \\in \\mathbb{R}$, $(x - 3)^2 \\ge 0$ et $x^2 + 9 > 0$, donc $-\\dfrac{(x - 3)^2}{x^2 + 9} \\le 0$, c’est-à-dire **$g(x) \\le 1$**.\n' +
        'Or $g(3) = \\dfrac{6 \\times 3}{3^2 + 9} = \\dfrac{18}{18} = 1$ (et $g(x) = 1 \\iff (x - 3)^2 = 0 \\iff x = 3$).\n' +
        'Conclusion : **$g$ admet un maximum sur $\\mathbb{R}$ égal à $1$, atteint uniquement en $x = 3$**.\n\n' +
        'c) Remarquons que $g$ est **impaire** : pour tout $x \\in \\mathbb{R}$, $g(-x) = \\dfrac{6(-x)}{(-x)^2 + 9} = -g(x)$.\n' +
        'Comme $g(-x) \\le 1$ pour tout $x \\in \\mathbb{R}$, on a $-g(x) \\le 1$, soit **$g(x) \\ge -1$**.\n' +
        'De plus $g(-3) = -g(3) = -1$ *(on peut aussi vérifier directement que $g(x) - (-1) = \\dfrac{(x + 3)^2}{x^2 + 9} \\ge 0$)*. \n' +
        'Conclusion : **$g$ admet un minimum sur $\\mathbb{R}$ égal à $-1$, atteint uniquement en $x = -3$**.',
      agregNote:
        'Cette rédaction en deux temps (« $f(x) \\le M$ pour tout $x$ » **ET** « $f(x_0) = M$ ») est **exigible** dès la Seconde. Oublier de vérifier que la valeur est atteinte revient à prouver seulement un majorant, pas un maximum ! En Première, vous verrez que $2(x - 2)^2 + 3$ est la *forme canonique* du trinôme $f(x)$.'
    },
    {
      id: 'ex-2de-3-6',
      level: '2de',
      chapterId: '2de-3',
      title: 'Résolution graphique et algébrique de $f(x) \\ge g(x)$ (Défi Majorant)',
      difficulty: 4,
      duration: '25 min',
      tags: ['Fonctions', 'Positions relatives', 'Inéquations', 'Défi Majorant'],
      statement:
        'On considère les fonctions $f$ et $g$ définies sur $\\mathbb{R}$ par :\n' +
        '$$\n' +
        'f(x) = x^3 - 3x + 1 \\qquad \\text{et} \\qquad g(x) = x + 1.\n' +
        '$$\n\n' +
        '1. **Approche numérique et graphique :** Calculer les valeurs de $f(x)$ et $g(x)$ pour chaque entier $x \\in \\{-3\\,;\\, -2\\,;\\, -1\\,;\\, 0\\,;\\, 1\\,;\\, 2\\,;\\, 3\\}$. Quels points d’intersection de $\\mathcal{C}_f$ et $\\mathcal{C}_g$ repère-t-on immédiatement ?\n\n' +
        '2. **Résolution algébrique de $f(x) = g(x)$ :** Calculer et factoriser entièrement $f(x) - g(x)$, puis démontrer que $\\mathcal{C}_f$ et $\\mathcal{C}_g$ possèdent exactement trois points d’intersection dont on précisera les coordonnées.\n\n' +
        '3. **Résolution algébrique de $f(x) \\ge g(x)$ :** Dresser le tableau de signes de $f(x) - g(x)$ sur $\\mathbb{R}$, en déduire l’ensemble des solutions de l’inéquation $f(x) \\ge g(x)$ et interpréter géométriquement le résultat.\n\n' +
        '4. *Question Défi (piège du point isolé) :* On considère une troisième fonction $h(x) = 2x^2 - 3x + 1$ sur $\\mathbb{R}$. Factoriser $f(x) - h(x)$, puis résoudre rigoureusement l’inéquation $f(x) \\ge h(x)$ *(vigilance en $x = 0$ !)*',
      hints: [
        'Pour comparer $f(x)$ et $g(x)$, toujours former la différence $f(x) - g(x)$ et la factoriser : ici $f(x) - g(x) = x^3 - 4x = x(x^2 - 4)$ !',
        'À la question 4, $f(x) - h(x) = x^2(x - 2)$. Attention : $x^2$ est toujours positif mais **s’annule en $x = 0$** ! Dans une inégalité large ($\\ge 0$), $0$ est donc solution même si la différence est négative de part et d’autre de $0$ !'
      ],
      solution:
        '**1. Tableau de valeurs**\n\n' +
        '| $x$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |\n' +
        '| --- | --- | --- | --- | --- | --- | --- | --- |\n' +
        '| $f(x)$ | $-17$ | $-1$ | $3$ | $1$ | $-1$ | $3$ | $19$ |\n' +
        '| $g(x)$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ | $4$ |\n\n' +
        'On repère immédiatement trois points communs : $A(-2\\,;\\, -1)$, $B(0\\,;\\, 1)$ et $C(2\\,;\\, 3)$. De plus, $f(x) > g(x)$ semble vérifié entre $-2$ et $0$, puis au-delà de $2$.\n\n' +
        '**2. Résolution exacte de $f(x) = g(x)$**\n\n' +
        'Pour tout $x \\in \\mathbb{R}$, formons la différence :\n' +
        '$$\n' +
        'f(x) - g(x) = (x^3 - 3x + 1) - (x + 1) = x^3 - 4x = x(x^2 - 4) = x(x + 2)(x - 2).\n' +
        '$$\n' +
        'Par la règle du produit nul :\n' +
        '$$\n' +
        'f(x) = g(x) \\iff x(x + 2)(x - 2) = 0 \\iff x \\in \\{-2\\,;\\, 0\\,;\\, 2\\}.\n' +
        '$$\n' +
        'Les courbes $\\mathcal{C}_f$ et $\\mathcal{C}_g$ admettent donc exactement trois points d’intersection : **$A(-2\\,;\\, -1)$**, **$B(0\\,;\\, 1)$** et **$C(2\\,;\\, 3)$**.\n\n' +
        '**3. Tableau de signes et résolution de $f(x) \\ge g(x)$**\n\n' +
        '| $x$ | $-\\infty$ | | $-2$ | | $0$ | | $2$ | | $+\\infty$ |\n' +
        '| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |\n' +
        '| $x + 2$ | | $-$ | $0$ | $+$ | | $+$ | | $+$ | |\n' +
        '| $x$ | | $-$ | | $-$ | $0$ | $+$ | | $+$ | |\n' +
        '| $x - 2$ | | $-$ | | $-$ | | $-$ | $0$ | $+$ | |\n' +
        '| $f(x) - g(x)$ | | $-$ | $0$ | $+$ | $0$ | $-$ | $0$ | $+$ | |\n\n' +
        'Ainsi $f(x) \\ge g(x) \\iff f(x) - g(x) \\ge 0$, donc :\n' +
        '$$\n' +
        '\\mathcal{S} = [-2\\,;\\, 0] \\;\\cup\\; [2\\,;\\, +\\infty[.\n' +
        '$$\n' +
        '*Interprétation graphique :* La courbe $\\mathcal{C}_f$ est située **au-dessus** (ou au contact) de la droite $\\mathcal{C}_g$ sur $[-2\\,;\\, 0]$ et sur $[2\\,;\\, +\\infty[$, et strictement **en dessous** sur $]-\\infty\\,;\\, -2[$ et sur $]0\\,;\\, 2[$.\n\n' +
        '**4. Question Défi : résolution de $f(x) \\ge h(x)$**\n\n' +
        'Pour tout $x \\in \\mathbb{R}$ :\n' +
        '$$\n' +
        'f(x) - h(x) = (x^3 - 3x + 1) - (2x^2 - 3x + 1) = x^3 - 2x^2 = x^2(x - 2).\n' +
        '$$\n' +
        'Étudions le signe de $x^2(x - 2)$ :\n' +
        '- $x^2 \\ge 0$ pour tout $x \\in \\mathbb{R}$, et $x^2 = 0 \\iff x = 0$ ;\n' +
        '- $x - 2 \\ge 0 \\iff x \\ge 2$.\n\n' +
        'Ainsi, $x^2(x - 2) \\ge 0$ est vérifié lorsque $x \\ge 2$, **mais aussi lorsque $x = 0$** (puisque $f(0) - h(0) = 0 \\ge 0$ !).\n' +
        'Conclusion :\n' +
        '$$\n' +
        '\\mathcal{S}\' = \\{0\\} \\;\\cup\\; [2\\,;\\, +\\infty[.\n' +
        '$$\n' +
        '*(Graphiquement, en $x = 0$, la courbe $\\mathcal{C}_f$ est tangente à la parabole $\\mathcal{C}_h$ au point $(0\\,;\\, 1)$ sans la traverser !)*',
      agregNote:
        'La question 4 contient l’un des pièges les plus sélectifs du lycée : lorsqu’un facteur au carré ($x^2$) intervient dans une inéquation **large** ($\\ge 0$ ou $\\le 0$), sa racine peut être un **point isolé** à ajouter (ou retirer pour une inégalité stricte) de l’ensemble des solutions !'
    },

    // -------------------------------------------------------------------------
    // 2de-4 : Fonctions de référence
    // -------------------------------------------------------------------------
    {
      id: 'ex-2de-4-3',
      level: '2de',
      chapterId: '2de-4',
      title: 'Encadrements et inéquations avec la fonction carré (vigilance autour de $0$)',
      difficulty: 1,
      duration: '15 min',
      tags: ['Fonction carré', 'Encadrements', 'Inéquations', 'Socle'],
      statement:
        '1. Donner le meilleur encadrement possible de $x^2$ dans chacun des trois cas suivants, en justifiant par le sens de variation de la fonction carré :\n' +
        '- a) $2 \\le x \\le 5$\n' +
        '- b) $-6 < x \\le -1$\n' +
        '- c) $-2 \\le x < 4$\n\n' +
        '2. Sachant que $-1 \\le x \\le 5$, donner le meilleur encadrement possible de $(x - 2)^2$.\n\n' +
        '3. Résoudre dans $\\mathbb{R}$ la double inéquation $4 < x^2 \\le 9$.',
      hints: [
        'Toujours regarder le signe des bornes avant d’élever au carré : sur $[0\\,;\\, +\\infty[$ l’ordre est conservé, sur $]-\\infty\\,;\\, 0]$ l’ordre est **inversé**, et si $0$ appartient à l’intervalle il faut couper en deux intervalles autour de $0$ (le minimum de $x^2$ est alors $0$ !).',
        'Pour la question 2, commencer par encadrer $X = x - 2$ en retranchant $2$ aux trois membres, puis appliquer la fonction carré à $X$ en faisant attention au passage par $0$ !'
      ],
      solution:
        '**1. Encadrements de $x^2$**\n\n' +
        '- **a) $2 \\le x \\le 5$ :** Les deux bornes sont positives. La fonction carré étant strictement croissante sur $[0\\,;\\, +\\infty[$, elle conserve l’ordre :\n' +
        '$$\n' +
        '2^2 \\le x^2 \\le 5^2 \\iff 4 \\le x^2 \\le 25.\n' +
        '$$\n\n' +
        '- **b) $-6 < x \\le -1$ :** Les deux bornes sont négatives. La fonction carré étant strictement décroissante sur $]-\\infty\\,;\\, 0]$, elle **renverse** l’ordre :\n' +
        '$$\n' +
        '(-1)^2 \\le x^2 < (-6)^2 \\iff 1 \\le x^2 < 36.\n' +
        '$$\n\n' +
        '- **c) $-2 \\le x < 4$ :** Attention, $0$ appartient à l’intervalle $[-2\\,;\\, 4[$ ! Découpons en deux sous-intervalles :\n' +
        '  - si $-2 \\le x \\le 0$, alors $0 \\le x^2 \\le (-2)^2 = 4$ ;\n' +
        '  - si $0 \\le x < 4$, alors $0 \\le x^2 < 4^2 = 16$.\n' +
        'En réunissant les deux intervalles $[0\\,;\\, 4]$ et $[0\\,;\\, 16[$, on obtient le meilleur encadrement :\n' +
        '$$\n' +
        '0 \\le x^2 < 16.\n' +
        '$$\n' +
        '*(Vigilance : la borne $16$ est strictement exclue car $4$ est exclu et $(-2)^2 = 4 < 16$.)*\n\n' +
        '**2. Encadrement de $(x - 2)^2$ pour $-1 \\le x \\le 5$**\n\n' +
        'Soustrayons $2$ à chaque membre :\n' +
        '$$\n' +
        '-1 - 2 \\le x - 2 \\le 5 - 2 \\iff -3 \\le x - 2 \\le 3.\n' +
        '$$\n' +
        'Posons $X = x - 2 \\in [-3\\,;\\, 3]$. Comme $0 \\in [-3\\,;\\, 3]$, sur $[-3\\,;\\, 0]$ on a $0 \\le X^2 \\le 9$ et sur $[0\\,;\\, 3]$ on a $0 \\le X^2 \\le 9$. Ainsi :\n' +
        '$$\n' +
        '0 \\le (x - 2)^2 \\le 9.\n' +
        '$$\n\n' +
        '**3. Résolution de $4 < x^2 \\le 9$**\n\n' +
        'Les solutions de $x^2 = 4$ sont $-2$ et $2$, et celles de $x^2 = 9$ sont $-3$ et $3$. Par symétrie de la parabole $y = x^2$ par rapport à l’axe des ordonnées, la courbe se situe dans la bande horizontale $]4\\,;\\, 9]$ pour deux intervalles symétriques :\n' +
        '$$\n' +
        '\\mathcal{S} = [-3\\,;\\, -2[ \\;\\cup\\; ]2\\,;\\, 3].\n' +
        '$$',
      agregNote:
        'Tracez mentalement (ou au brouillon) la parabole $y = x^2$ pour chaque encadrement : sur $[-3\\,;\\, 3]$, la courbe descend jusqu’au sommet $(0\\,;\\, 0)$ avant de remonter à $9$ ! Ce réflexe visuel élimine $100\\,\\%$ des erreurs de signe autour de $0$.'
    },
    {
      id: 'ex-2de-4-4',
      level: '2de',
      chapterId: '2de-4',
      title: 'Encadrements et inéquations avec la fonction inverse $\\frac{1}{x} \\le a$',
      difficulty: 2,
      duration: '18 min',
      tags: ['Fonction inverse', 'Inéquations', 'Encadrements', 'Hyperbole'],
      statement:
        '1. Résoudre dans $\\mathbb{R}^*$ chacune des trois inéquations suivantes en s’appuyant sur les variations et la courbe de la fonction inverse :\n' +
        '- $(I_1) : \\dfrac{1}{x} \\le 4$ *(attention aux réels négatifs !)*\n' +
        '- $(I_2) : \\dfrac{1}{x} \\ge -\\dfrac{1}{2}$\n' +
        '- $(I_3) : -2 < \\dfrac{1}{x} \\le 5$\n\n' +
        '2. Encadrer $\\dfrac{1}{x}$ lorsque :\n' +
        '- a) $2 \\le x \\le 5$\n' +
        '- b) $-4 < x \\le -\\dfrac{1}{2}$\n\n' +
        '3. **Chasse à l’erreur :** Un élève écrit sur sa copie : « $-2 \\le x \\le 3$, donc $-\\dfrac{1}{2} \\ge \\dfrac{1}{x} \\ge \\dfrac{1}{3}$ ».\n' +
        'Identifier **deux erreurs** dans cette affirmation, puis préciser l’ensemble des valeurs que peut réellement prendre $\\dfrac{1}{x}$ lorsque $x \\in [-2\\,;\\, 3] \\setminus \\{0\\}$.',
      hints: [
        'Pour toute inéquation avec $\\dfrac{1}{x}$, séparer **systématiquement** les deux branches de l’hyperbole : le cas $x < 0$ (où $\\dfrac{1}{x} < 0$) et le cas $x > 0$ (où $\\dfrac{1}{x} > 0$) !',
        'La fonction inverse est strictement décroissante sur $]-\\infty\\,;\\, 0[$ et strictement décroissante sur $]0\\,;\\, +\\infty[$, mais elle n’est **pas** décroissante sur $\\mathbb{R}^*$ tout entier (discontinuité et changement de signe en $0$) !'
      ],
      solution:
        '**1. Résolutions d’inéquations dans $\\mathbb{R}^*$**\n\n' +
        '- **$(I_1) : \\dfrac{1}{x} \\le 4$**\n' +
        '  - Si $x < 0$, alors $\\dfrac{1}{x} < 0 < 4$ : **tous** les réels strictement négatifs sont solutions !\n' +
        '  - Si $x > 0$, la fonction inverse étant strictement décroissante sur $]0\\,;\\, +\\infty[$, $\\dfrac{1}{x} \\le 4 \\iff x \\ge \\dfrac{1}{4}$.\n' +
        '  Conclusion : **$\\mathcal{S}_1 = ]-\\infty\\,;\\, 0[ \\;\\cup\\; \\left[\\dfrac{1}{4}\\,;\\, +\\infty\\right[$**.\n\n' +
        '- **$(I_2) : \\dfrac{1}{x} \\ge -\\dfrac{1}{2}$**\n' +
        '  - Si $x > 0$, alors $\\dfrac{1}{x} > 0 > -\\dfrac{1}{2}$ : **tous** les réels strictement positifs sont solutions.\n' +
        '  - Si $x < 0$, la fonction inverse étant strictement décroissante sur $]-\\infty\\,;\\, 0[$, $\\dfrac{1}{x} \\ge -\\dfrac{1}{2} \\iff x \\le -2$.\n' +
        '  Conclusion : **$\\mathcal{S}_2 = ]-\\infty\\,;\\, -2] \\;\\cup\\; ]0\\,;\\, +\\infty[$**.\n\n' +
        '- **$(I_3) : -2 < \\dfrac{1}{x} \\le 5$**\n' +
        '  - Si $x < 0$, on a automatiquement $\\dfrac{1}{x} < 0 \\le 5$, et $\\dfrac{1}{x} > -2 \\iff x < -\\dfrac{1}{2}$.\n' +
        '  - Si $x > 0$, on a automatiquement $\\dfrac{1}{x} > 0 > -2$, et $\\dfrac{1}{x} \\le 5 \\iff x \\ge \\dfrac{1}{5}$.\n' +
        '  Conclusion : **$\\mathcal{S}_3 = \\left]-\\infty\\,;\\, -\\dfrac{1}{2}\\right[ \\;\\cup\\; \\left[\\dfrac{1}{5}\\,;\\, +\\infty\\right[$**.\n\n' +
        '**2. Encadrements de $\\dfrac{1}{x}$**\n\n' +
        '- **a) $2 \\le x \\le 5$ :** Les bornes sont strictement positives ; la fonction inverse étant strictement décroissante sur $]0\\,;\\, +\\infty[$, elle inverse l’ordre :\n' +
        '$$\n' +
        '\\frac{1}{5} \\le \\frac{1}{x} \\le \\frac{1}{2}.\n' +
        '$$\n' +
        '- **b) $-4 < x \\le -\\dfrac{1}{2}$ :** Les bornes sont strictement négatives ; la fonction inverse étant strictement décroissante sur $]-\\infty\\,;\\, 0[$, elle inverse l’ordre :\n' +
        '$$\n' +
        '\\frac{1}{-1/2} \\le \\frac{1}{x} < \\frac{1}{-4} \\iff -2 \\le \\frac{1}{x} < -\\frac{1}{4}.\n' +
        '$$\n\n' +
        '**3. Analyse des deux erreurs de l’élève**\n\n' +
        '1. **Oubli de la valeur interdite :** $0 \\in [-2\\,;\\, 3]$, or $\\dfrac{1}{0}$ n’existe pas.\n' +
        '2. **Application illicite de la décroissance à travers $0$ :** la fonction inverse n’est pas décroissante sur $[-2\\,;\\, 3] \\setminus \\{0\\}$ (d’ailleurs, l’inégalité $-\\dfrac{1}{2} \\ge \\dfrac{1}{3}$ écrite par l’élève est manifestement fausse !).\n\n' +
        '*Ensemble réel des valeurs de $\\dfrac{1}{x}$ :* Séparons en deux intervalles de signe constant :\n' +
        '- pour $x \\in [-2\\,;\\, 0[$, on a $\\dfrac{1}{x} \\le -\\dfrac{1}{2}$ ;\n' +
        '- pour $x \\in ]0\\,;\\, 3]$, on a $\\dfrac{1}{x} \\ge \\dfrac{1}{3}$.\n\n' +
        'Ainsi, **$\\dfrac{1}{x} \\in \\left]-\\infty\\,;\\, -\\dfrac{1}{2}\\right] \\;\\cup\\; \\left[\\dfrac{1}{3}\\,;\\, +\\infty\\right[$**.',
      agregNote:
        'Sur $(I_1) : \\frac{1}{x} \\le 4$, l’oubli de la branche négative $]-\\infty\\,;\\, 0[$ est l’erreur n°1 des copies de Seconde ! Vous pouvez toujours contrôler une telle inéquation par l’algèbre : $\\frac{1}{x} - 4 \\le 0 \\iff \\frac{1 - 4x}{x} \\le 0$, dont le tableau de signes confirme immédiatement $]-\\infty\\,;\\, 0[ \\cup \\left[\\frac{1}{4}\\,;\\, +\\infty\\right[$.'
    },
    {
      id: 'ex-2de-4-5',
      level: '2de',
      chapterId: '2de-4',
      title: 'Équations, inéquations et encadrements avec les fonctions $\\sqrt{x}$ et $x^3$',
      difficulty: 3,
      duration: '20 min',
      tags: ['Fonction racine carrée', 'Fonction cube', 'Inéquations', 'Encadrements'],
      statement:
        '1. Résoudre dans $\\mathbb{R}$ les équations et inéquations suivantes faisant intervenir la fonction racine carrée (en précisant toujours le domaine d’existence) :\n' +
        '- $(E_1) : \\sqrt{2x - 3} = 5$\n' +
        '- $(I_1) : \\sqrt{x} < 3$\n' +
        '- $(I_2) : \\sqrt{x + 4} \\ge -2$ *(attention au piège !)*\n\n' +
        '2. Résoudre dans $\\mathbb{R}$ avec la fonction cube :\n' +
        '- $(E_2) : x^3 = -27$\n' +
        '- $(I_3) : -8 < x^3 \\le 64$\n' +
        '- $(I_4) : (2x - 1)^3 \\ge 125$\n\n' +
        '3. Sachant que $4 \\le x \\le 9$, déterminer un encadrement précis de :\n' +
        '$$\n' +
        'A(x) = \\frac{3}{\\sqrt{x} + 1}.\n' +
        '$$',
      hints: [
        'Ne jamais élever au carré une inégalité dont un membre est **négatif** ! Pour $(I_2)$, observer le signe de $\\sqrt{x + 4}$ dès que cette racine existe ($x + 4 \\ge 0$).',
        'Contrairement à la fonction carré, la fonction cube $x \\mapsto x^3$ est **strictement croissante sur tout $\\mathbb{R}$** (négatifs compris !) : l’ordre est donc toujours conservé sans distinction de signe.'
      ],
      solution:
        '**1. Équations et inéquations avec la fonction racine carrée**\n\n' +
        '- **$(E_1) : \\sqrt{2x - 3} = 5$**\n' +
        '  Domaine d’existence : $2x - 3 \\ge 0 \\iff x \\ge \\dfrac{3}{2}$.\n' +
        '  Les deux membres étant positifs, on élève au carré (ou on utilise la stricte croissance de $\\sqrt{\\cdot}$ sur $[0\\,;\\, +\\infty[$) :\n' +
        '  $$\n' +
        '  \\sqrt{2x - 3} = 5 \\iff 2x - 3 = 25 \\iff 2x = 28 \\iff x = 14.\n' +
        '  $$\n' +
        '  Comme $14 \\ge \\dfrac{3}{2}$, on a **$\\mathcal{S}_{E_1} = \\{14\\}$**.\n\n' +
        '- **$(I_1) : \\sqrt{x} < 3$**\n' +
        '  Domaine d’existence : $x \\ge 0$. La fonction racine carrée étant strictement croissante sur $[0\\,;\\, +\\infty[$ et $3 = \\sqrt{9}$ :\n' +
        '  $$\n' +
        '  0 \\le \\sqrt{x} < \\sqrt{9} \\iff 0 \\le x < 9.\n' +
        '  $$\n' +
        '  Donc **$\\mathcal{S}_{I_1} = [0\\,;\\, 9[$** *(ne pas oublier la borne $0$ : $x$ ne peut pas être négatif !)*.\n\n' +
        '- **$(I_2) : \\sqrt{x + 4} \\ge -2$**\n' +
        '  Domaine d’existence : $x + 4 \\ge 0 \\iff x \\ge -4$.\n' +
        '  Pour tout $x \\in [-4\\,;\\, +\\infty[$, une racine carrée est toujours positive ou nulle : $\\sqrt{x + 4} \\ge 0 > -2$, donc l’inéquation est **toujours vérifiée** sur le domaine d’existence !\n' +
        '  Conclusion : **$\\mathcal{S}_{I_2} = [-4\\,;\\, +\\infty[$**.\n\n' +
        '**2. Équations et inéquations avec la fonction cube**\n\n' +
        'La fonction cube étant strictement croissante sur tout $\\mathbb{R}$ :\n' +
        '- **$(E_2) : x^3 = -27 = (-3)^3 \\iff x = -3$**, donc **$\\mathcal{S}_{E_2} = \\{-3\\}$**.\n' +
        '- **$(I_3) : -8 < x^3 \\le 64 \\iff (-2)^3 < x^3 \\le 4^3 \\iff -2 < x \\le 4$**, donc **$\\mathcal{S}_{I_3} = ]-2\\,;\\, 4]$**.\n' +
        '- **$(I_4) : (2x - 1)^3 \\ge 125 = 5^3 \\iff 2x - 1 \\ge 5 \\iff 2x \\ge 6 \\iff x \\ge 3$**, donc **$\\mathcal{S}_{I_4} = [3\\,;\\, +\\infty[$**.\n\n' +
        '**3. Encadrement de $A(x) = \\dfrac{3}{\\sqrt{x} + 1}$ pour $4 \\le x \\le 9$**\n\n' +
        'Procédons par opérations successives en justifiant chaque changement de sens :\n' +
        '- $4 \\le x \\le 9 \\implies \\sqrt{4} \\le \\sqrt{x} \\le \\sqrt{9} \\iff 2 \\le \\sqrt{x} \\le 3$ (fonction racine carrée croissante sur $[0\\,;\\, +\\infty[$) ;\n' +
        '- en ajoutant $1$ : $3 \\le \\sqrt{x} + 1 \\le 4$ ;\n' +
        '- les bornes étant strictement positives, la fonction inverse (décroissante sur $]0\\,;\\, +\\infty[$) renverse l’ordre :\n' +
        '$$\n' +
        '\\frac{1}{4} \\le \\frac{1}{\\sqrt{x} + 1} \\le \\frac{1}{3} ;\n' +
        '$$\n' +
        '- en multipliant par $3 > 0$ (ordre conservé) :\n' +
        '$$\n' +
        '\\frac{3}{4} \\le A(x) \\le 1.\n' +
        '$$',
      agregNote:
        'Sur $(I_2) : \\sqrt{x + 4} \\ge -2$, deux pièges guettent simultanément : (1) élever au carré conduirait à $x + 4 \\ge 4 \\iff x \\ge 0$ (faux, on perd $[-4\\,;\\, 0[$ !) ; (2) dire « toujours vrai donc $\\mathcal{S} = \\mathbb{R}$ » oublie le domaine d’existence $x \\ge -4$. Le bon réflexe : **toujours poser le domaine avant toute manipulation** !'
    },
    {
      id: 'ex-2de-4-6',
      level: '2de',
      chapterId: '2de-4',
      title: 'Position relative complète de $\\sqrt{x}$, $x$, $x^2$ et $x^3$ sur $\\mathbb{R}_+$ (Défi Majorant)',
      difficulty: 4,
      duration: '25 min',
      tags: ['Fonctions de référence', 'Positions relatives', 'Quantité conjuguée', 'Défi Majorant'],
      statement:
        'On compare sur $\\mathbb{R}_+ = [0\\,;\\, +\\infty[$ les quatre courbes de référence d’équations $y = \\sqrt{x}$, $y = x$, $y = x^2$ et $y = x^3$.\n\n' +
        '1. **Comparaison de $\\sqrt{x}$ et $x$ sur $[0\\,;\\, +\\infty[$ par deux méthodes :**\n' +
        'a) *Méthode 1 (factorisation) :* Montrer que pour tout $x \\ge 0$, $\\sqrt{x} - x = \\sqrt{x}(1 - \\sqrt{x})$, puis étudier son signe.\n' +
        'b) *Méthode 2 (quantité conjuguée) :* Démontrer que pour tout $x > 0$,\n' +
        '$$\n' +
        '\\sqrt{x} - x = \\frac{x(1 - x)}{\\sqrt{x} + x},\n' +
        '$$\n' +
        'et retrouver directement le signe de $\\sqrt{x} - x$ sur $]0\\,;\\, +\\infty[$.\n' +
        'c) En déduire la position relative de la courbe $y = \\sqrt{x}$ par rapport à la droite $y = x$.\n\n' +
        '2. **Hiérarchie complète sur $\\mathbb{R}_+$ :** En factorisant de même $x - x^2$ et $x^2 - x^3$, dresser le classement complet des quatre nombres $\\sqrt{x}$, $x$, $x^2$ et $x^3$ pour $x \\in ]0\\,;\\, 1[$ puis pour $x \\in ]1\\,;\\, +\\infty[$. Quels sont les points communs aux quatre courbes ?\n\n' +
        '3. En déduire sans calcul supplémentaire la résolution dans $[0\\,;\\, +\\infty[$ de l’inéquation $\\sqrt{x} \\ge x^2$.\n\n' +
        '4. **Applications sans calculatrice :**\n' +
        'a) Ranger par ordre croissant $\\sqrt{\\pi - 3}$, $\\pi - 3$, $(\\pi - 3)^2$ et $(\\pi - 3)^3$.\n' +
        'b) Comparer $\\sqrt{1 + \\dfrac{1}{2025}}$ et $\\left(1 + \\dfrac{1}{2025}\\right)^3$.',
      hints: [
        'Pour la question 1.b, multiplier $\\sqrt{x} - x$ par $\\dfrac{\\sqrt{x} + x}{\\sqrt{x} + x}$ (licite car $\\sqrt{x} + x > 0$ pour tout $x > 0$) et reconnaître $(a - b)(a + b) = a^2 - b^2$ !',
        'Pour la question 4.a, encadrer $\\pi - 3$ : comme $3 < \\pi < 4$, on a $0 < \\pi - 3 < 1$ !'
      ],
      solution:
        '**1. Comparaison de $\\sqrt{x}$ et $x$ sur $[0\\,;\\, +\\infty[$**\n\n' +
        'a) *Méthode 1 :* Pour tout $x \\ge 0$, $x = (\\sqrt{x})^2$, donc :\n' +
        '$$\n' +
        '\\sqrt{x} - x = \\sqrt{x} - (\\sqrt{x})^2 = \\sqrt{x}(1 - \\sqrt{x}).\n' +
        '$$\n' +
        '- En $x = 0$ et $x = 1$, $\\sqrt{x} - x = 0$.\n' +
        '- Pour $x \\in ]0\\,;\\, 1[$, la fonction racine carrée étant strictement croissante, $0 < \\sqrt{x} < 1$, donc $1 - \\sqrt{x} > 0$, et $\\sqrt{x} - x > 0$.\n' +
        '- Pour $x > 1$, $\\sqrt{x} > 1$, donc $1 - \\sqrt{x} < 0$, et $\\sqrt{x} - x < 0$.\n\n' +
        'b) *Méthode 2 :* Pour tout $x > 0$, $\\sqrt{x} + x > 0$, donc :\n' +
        '$$\n' +
        '\\sqrt{x} - x = \\frac{(\\sqrt{x} - x)(\\sqrt{x} + x)}{\\sqrt{x} + x} = \\frac{(\\sqrt{x})^2 - x^2}{\\sqrt{x} + x} = \\frac{x - x^2}{\\sqrt{x} + x} = \\frac{x(1 - x)}{\\sqrt{x} + x}.\n' +
        '$$\n' +
        'Puisque $x > 0$ et $\\sqrt{x} + x > 0$, le signe de $\\sqrt{x} - x$ sur $]0\\,;\\, +\\infty[$ est exactement celui de $1 - x$ : positif sur $]0\\,;\\, 1[$, nul en $1$, négatif sur $]1\\,;\\, +\\infty[$.\n\n' +
        'c) *Position relative :* Les courbes $y = \\sqrt{x}$ et $y = x$ se coupent en $O(0\\,;\\, 0)$ et $A(1\\,;\\, 1)$. La courbe $y = \\sqrt{x}$ est strictement **au-dessus** de la droite $y = x$ sur $]0\\,;\\, 1[$, et strictement **en dessous** sur $]1\\,;\\, +\\infty[$.\n\n' +
        '**2. Hiérarchie complète sur $\\mathbb{R}_+$**\n\n' +
        'Pour tout $x > 0$, $x - x^2 = x(1 - x)$ et $x^2 - x^3 = x^2(1 - x)$ ont le même signe que $1 - x$. Par transitivité :\n' +
        '- **Sur $]0\\,;\\, 1[$ :** $0 < x^3 < x^2 < x < \\sqrt{x} < 1$.\n' +
        '- **Sur $]1\\,;\\, +\\infty[$ :** $1 < \\sqrt{x} < x < x^2 < x^3$.\n' +
        '- Les quatre courbes passent toutes par exactement deux points communs : **$O(0\\,;\\, 0)$** et **$A(1\\,;\\, 1)$**.\n\n' +
        '**3. Résolution de $\\sqrt{x} \\ge x^2$ sur $[0\\,;\\, +\\infty[$**\n\n' +
        'D’après le classement précédent :\n' +
        '- en $x = 0$ et $x = 1$, il y a égalité ;\n' +
        '- sur $]0\\,;\\, 1[$, $x^2 < \\sqrt{x}$ donc $\\sqrt{x} \\ge x^2$ est vérifiée ;\n' +
        '- sur $]1\\,;\\, +\\infty[$, $\\sqrt{x} < x^2$ donc aucun réel $> 1$ n’est solution.\n\n' +
        'Conclusion : **$\\mathcal{S} = [0\\,;\\, 1]$**.\n\n' +
        '**4. Applications sans calculatrice**\n\n' +
        'a) Comme $\\pi \\approx 3{,}1416$, on a $0 < \\pi - 3 < 1$. On se trouve donc dans le premier régime ($]0\\,;\\, 1[$) :\n' +
        '$$\n' +
        '(\\pi - 3)^3 < (\\pi - 3)^2 < \\pi - 3 < \\sqrt{\\pi - 3}.\n' +
        '$$\n' +
        'b) Comme $1 + \\dfrac{1}{2025} > 1$, on se trouve dans le second régime ($]1\\,;\\, +\\infty[$), donc :\n' +
        '$$\n' +
        '\\sqrt{1 + \\frac{1}{2025}} < \\left(1 + \\frac{1}{2025}\\right)^3.\n' +
        '$$',
      agregNote:
        'Visualisez cette symétrie remarquable : les courbes $y = x^2$ (pour $x \\ge 0$) et $y = \\sqrt{x}$ sont **symétriques par rapport à la première bissectrice $y = x$** ! En effet, pour $x, y \\ge 0$, $y = \\sqrt{x} \\iff x = y^2$. C’est le premier exemple de fonctions *réciproques*, un concept central jusqu’en Terminale ($\\exp$ et $\\ln$).'
    },

    // -------------------------------------------------------------------------
    // 2de-5 : Vecteurs du plan et colinéarité
    // -------------------------------------------------------------------------
    {
      id: 'ex-2de-5-2',
      level: '2de',
      chapterId: '2de-5',
      title: 'Relation de Chasles, simplifications et constructions vectorielles pures',
      difficulty: 1,
      duration: '15 min',
      tags: ['Vecteurs', 'Relation de Chasles', 'Géométrie pure', 'Socle'],
      statement:
        '1. À l’aide de la relation de Chasles (et de la propriété $-\\overrightarrow{XY} = \\overrightarrow{YX}$), simplifier au maximum les expressions vectorielles suivantes pour tous points $A, B, C, D, E$ du plan :\n' +
        '- $\\vec{u} = \\overrightarrow{AB} + \\overrightarrow{CD} + \\overrightarrow{BC} + \\overrightarrow{DE}$\n' +
        '- $\\vec{v} = \\overrightarrow{AC} - \\overrightarrow{BC} + \\overrightarrow{BD} - \\overrightarrow{AD}$\n' +
        '- $\\vec{w} = 2\\overrightarrow{AB} - \\overrightarrow{AC} + \\overrightarrow{BC} - \\overrightarrow{AB}$\n\n' +
        '2. Soit $ABC$ un triangle quelconque. On définit les points $M$ et $N$ par :\n' +
        '$$\n' +
        '\\overrightarrow{AM} = \\frac{1}{3}\\overrightarrow{AB} \\qquad \\text{et} \\qquad \\overrightarrow{AN} = \\frac{1}{3}\\overrightarrow{AC}.\n' +
        '$$\n' +
        'Exprimer le vecteur $\\overrightarrow{MN}$ en fonction de $\\overrightarrow{BC}$ grâce à la relation de Chasles. Que peut-on en déduire pour les droites $(MN)$ et $(BC)$ et pour les longueurs $MN$ et $BC$ ?\n\n' +
        '3. Soit $P$ le point du plan vérifiant l’égalité vectorielle $\\overrightarrow{PA} + 2\\overrightarrow{PB} = \\vec{0}$.\n' +
        'Exprimer $\\overrightarrow{AP}$ en fonction de $\\overrightarrow{AB}$ afin d’expliquer comment placer exactement le point $P$ sur le segment $[AB]$.',
      hints: [
        'Pour simplifier une somme vectorielle, commencer par transformer toutes les soustractions en additions ($-\\overrightarrow{BC} = +\\overrightarrow{CB}$), puis réordonner les vecteurs pour faire coïncider l’extrémité d’un vecteur avec l’origine du suivant !',
        'À la question 2, décomposer $\\overrightarrow{MN} = \\overrightarrow{MA} + \\overrightarrow{AN}$ (on passe par le point $A$, qui est l’origine des deux données !). À la question 3, insérer $A$ dans $\\overrightarrow{PB} = \\overrightarrow{PA} + \\overrightarrow{AB}$.'
      ],
      solution:
        '**1. Simplifications par la relation de Chasles**\n\n' +
        '- *Pour $\\vec{u}$ :* Réordonnons les termes (l’addition vectorielle est commutative) :\n' +
        '$$\n' +
        '\\vec{u} = (\\overrightarrow{AB} + \\overrightarrow{BC}) + (\\overrightarrow{CD} + \\overrightarrow{DE}) = \\overrightarrow{AC} + \\overrightarrow{CE} = \\overrightarrow{AE}.\n' +
        '$$\n' +
        '- *Pour $\\vec{v}$ :* Transformons les signes « $-$ » en vecteurs opposés :\n' +
        '$$\n' +
        '\\vec{v} = \\overrightarrow{AC} + \\overrightarrow{CB} + \\overrightarrow{BD} + \\overrightarrow{DA} = \\overrightarrow{AB} + \\overrightarrow{BA} = \\overrightarrow{AA} = \\vec{0}.\n' +
        '$$\n' +
        '- *Pour $\\vec{w}$ :* Regroupons $2\\overrightarrow{AB} - \\overrightarrow{AB} = \\overrightarrow{AB}$ et transformons $-\\overrightarrow{AC} = \\overrightarrow{CA}$ :\n' +
        '$$\n' +
        '\\vec{w} = \\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CA} = \\overrightarrow{AC} + \\overrightarrow{CA} = \\vec{0}.\n' +
        '$$\n\n' +
        '**2. Expression de $\\overrightarrow{MN}$ et conséquences**\n\n' +
        'Décomposons $\\overrightarrow{MN}$ en passant par le point $A$ :\n' +
        '$$\n' +
        '\\overrightarrow{MN} = \\overrightarrow{MA} + \\overrightarrow{AN} = -\\overrightarrow{AM} + \\overrightarrow{AN} = -\\frac{1}{3}\\overrightarrow{AB} + \\frac{1}{3}\\overrightarrow{AC} = \\frac{1}{3}(\\overrightarrow{BA} + \\overrightarrow{AC}) = \\frac{1}{3}\\overrightarrow{BC}.\n' +
        '$$\n' +
        '- Les vecteurs $\\overrightarrow{MN}$ et $\\overrightarrow{BC}$ sont **colinéaires**, donc les droites **$(MN)$ et $(BC)$ sont parallèles**.\n' +
        '- De plus, leurs normes vérifient **$MN = \\dfrac{1}{3}BC$**.\n\n' +
        '**3. Position du point $P$**\n\n' +
        'Dans $\\overrightarrow{PA} + 2\\overrightarrow{PB} = \\vec{0}$, insérons le point $A$ dans $\\overrightarrow{PB}$ par la relation de Chasles :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\overrightarrow{PA} + 2(\\overrightarrow{PA} + \\overrightarrow{AB}) = \\vec{0}\n' +
        '&\\iff 3\\overrightarrow{PA} + 2\\overrightarrow{AB} = \\vec{0} \\\\\n' +
        '&\\iff 2\\overrightarrow{AB} = -3\\overrightarrow{PA} = 3\\overrightarrow{AP} \\\\\n' +
        '&\\iff \\overrightarrow{AP} = \\frac{2}{3}\\overrightarrow{AB}.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Le point $P$ est donc situé sur le segment $[AB]$, aux **deux tiers** du chemin en partant de $A$ (et au tiers en partant de $B$).',
      agregNote:
        'Regardez la question 2 : en **une seule ligne** de calcul vectoriel, vous venez de redémontrer à la fois la réciproque du théorème de Thalès et le rapport $\\frac{MN}{BC} = \\frac{1}{3}$ ! Et à la question 3, pensez à vérifier rapidement : $\\overrightarrow{PA} = -\\frac{2}{3}\\overrightarrow{AB}$ et $\\overrightarrow{PB} = +\\frac{1}{3}\\overrightarrow{AB}$, donc $\\overrightarrow{PA} + 2\\overrightarrow{PB} = \\vec{0}$ !'
    },
    {
      id: 'ex-2de-5-3',
      level: '2de',
      chapterId: '2de-5',
      title: 'Coordonnées, milieu, distance et nature d’un quadrilatère',
      difficulty: 2,
      duration: '18 min',
      tags: ['Vecteurs', 'Coordonnées', 'Distances', 'Quadrilatère'],
      statement:
        'Dans un repère orthonormé $(O\\,;\\, \\vec{i}, \\vec{j})$, on considère les quatre points :\n' +
        '$$\n' +
        'A(-2\\,;\\, 1), \\qquad B(3\\,;\\, 2), \\qquad C(4\\,;\\, 7), \\qquad D(-1\\,;\\, 6).\n' +
        '$$\n\n' +
        '1. Calculer les coordonnées des vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{DC}$. Quelle nature peut-on immédiatement en déduire pour le quadrilatère $ABCD$ ?\n\n' +
        '2. Calculer les coordonnées du milieu $I$ de la diagonale $[AC]$, puis vérifier que $I$ est également le milieu de $[BD]$.\n\n' +
        '3. Calculer les longueurs exactes $AB$, $BC$, $AC$ et $BD$.\n\n' +
        '4. En déduire la nature **exacte** du quadrilatère $ABCD$ (justifier précisément pourquoi il s’agit d’un losange et non d’un carré), puis calculer son aire exacte.',
      hints: [
        'Pour un quadrilatère $ABCD$, $\\overrightarrow{AB} = \\overrightarrow{DC}$ caractérise un **parallélogramme** ; si en plus deux côtés consécutifs ont la même longueur ($AB = BC$), c’est un **losange** !',
        'Pour vérifier si un losange est un carré, il suffit de comparer les longueurs de ses deux diagonales $AC$ et $BD$ (ou de tester Pythagore dans $ABC$). L’aire d’un losange vaut $\\dfrac{AC \\times BD}{2}$.'
      ],
      solution:
        '**1. Vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{DC}$**\n\n' +
        '$$\n' +
        '\\overrightarrow{AB}\\begin{pmatrix} 3 - (-2) \\\\ 2 - 1 \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ 1 \\end{pmatrix}, \\qquad \\overrightarrow{DC}\\begin{pmatrix} 4 - (-1) \\\\ 7 - 6 \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ 1 \\end{pmatrix}.\n' +
        '$$\n' +
        'Comme $\\overrightarrow{AB} = \\overrightarrow{DC}$, le quadrilatère **$ABCD$ est un parallélogramme**.\n\n' +
        '**2. Milieux des diagonales $[AC]$ et $[BD]$**\n\n' +
        '- Milieu $I$ de $[AC]$ :\n' +
        '$$\n' +
        'x_I = \\frac{-2 + 4}{2} = 1, \\qquad y_I = \\frac{1 + 7}{2} = 4 \\implies I(1\\,;\\, 4).\n' +
        '$$\n' +
        '- Milieu de $[BD]$ :\n' +
        '$$\n' +
        'x = \\frac{3 + (-1)}{2} = 1, \\qquad y = \\frac{2 + 6}{2} = 4.\n' +
        '$$\n' +
        'On retrouve bien **$I(1\\,;\\, 4)$**, ce qui confirme que les diagonales se coupent en leur milieu.\n\n' +
        '**3. Calculs exacts des longueurs**\n\n' +
        'Le repère étant **orthonormé** :\n' +
        '- $AB = \\sqrt{5^2 + 1^2} = \\sqrt{25 + 1} = \\sqrt{26}$ ;\n' +
        '- $\\overrightarrow{BC}\\begin{pmatrix} 4 - 3 \\\\ 7 - 2 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 5 \\end{pmatrix}$, donc $BC = \\sqrt{1^2 + 5^2} = \\sqrt{26}$ ;\n' +
        '- $AC = \\sqrt{(4 - (-2))^2 + (7 - 1)^2} = \\sqrt{6^2 + 6^2} = \\sqrt{72} = 6\\sqrt{2}$ ;\n' +
        '- $BD = \\sqrt{(-1 - 3)^2 + (6 - 2)^2} = \\sqrt{(-4)^2 + 4^2} = \\sqrt{32} = 4\\sqrt{2}$.\n\n' +
        '**4. Nature exacte et aire de $ABCD$**\n\n' +
        '- $ABCD$ est un parallélogramme possédant deux côtés consécutifs de même longueur ($AB = BC = \\sqrt{26}$) : c’est donc un **losange**.\n' +
        '- Ses diagonales n’ont pas la même longueur ($AC = 6\\sqrt{2} \\neq 4\\sqrt{2} = BD$ ; on vérifie aussi que $AB^2 + BC^2 = 26 + 26 = 52 \\neq 72 = AC^2$, donc l’angle $\\widehat{ABC}$ n’est pas droit) : **$ABCD$ n’est donc pas un carré**.\n' +
        '- *Aire du losange :* Ses diagonales étant perpendiculaires,\n' +
        '$$\n' +
        '\\mathcal{A}_{ABCD} = \\frac{AC \\times BD}{2} = \\frac{6\\sqrt{2} \\times 4\\sqrt{2}}{2} = \\frac{24 \\times 2}{2} = 24\\text{ unités d’aire}.\n' +
        '$$',
      agregNote:
        'Un point crucial de méthode en géométrie repérée : pour établir qu’un quadrilatère est un losange, ne vous contentez pas de montrer $AB = BC$ ! Il faut d’abord prouver qu’il est un **parallélogramme** (via $\\overrightarrow{AB} = \\overrightarrow{DC}$ ou mêmes milieux), ou alors calculer les **quatre** côtés $AB = BC = CD = DA$.'
    },
    {
      id: 'ex-2de-5-4',
      level: '2de',
      chapterId: '2de-5',
      title: 'Colinéarité par le déterminant $\\det(\\vec{u}, \\vec{v}) = 0$ avec paramètre $m$',
      difficulty: 3,
      duration: '20 min',
      tags: ['Vecteurs', 'Colinéarité', 'Déterminant', 'Paramètre'],
      statement:
        'Dans un repère $(O\\,;\\, \\vec{i}, \\vec{j})$ du plan, on désigne par $m$ un nombre réel.\n\n' +
        '1. On considère les vecteurs $\\vec{u}\\begin{pmatrix} m - 1 \\\\ 3 \\end{pmatrix}$ et $\\vec{v}\\begin{pmatrix} 4 \\\\ m + 3 \\end{pmatrix}$.\n' +
        'a) Calculer $\\det(\\vec{u}, \\vec{v})$ en fonction de $m$ et vérifier que $\\det(\\vec{u}, \\vec{v}) = (m + 5)(m - 3)$.\n' +
        'b) Pour quelles valeurs de $m$ les vecteurs $\\vec{u}$ et $\\vec{v}$ sont-ils colinéaires ? Pour chacune de ces valeurs, exprimer explicitement $\\vec{v}$ en fonction de $\\vec{u}$.\n\n' +
        '2. On considère les points $A(-1\\,;\\, 2)$, $B(2\\,;\\, -1)$ et $C_m(m\\,;\\, 2m - 8)$.\n' +
        'Déterminer l’unique valeur de $m$ telle que les points $A$, $B$ et $C_m$ soient alignés.\n\n' +
        '3. On donne de plus les points $D(5\\,;\\, 1)$ et $E_m(2m\\,;\\, m - 2)$.\n' +
        'Déterminer la valeur exacte de $m$ pour laquelle les droites $(AB)$ et $(DE_m)$ sont parallèles, en vérifiant bien que les points $D$ et $E_m$ sont distincts pour cette valeur.',
      hints: [
        'Pour la question 1.a, calculer $\\det(\\vec{u}, \\vec{v}) = (m - 1)(m + 3) - 3 \\times 4$, développer, puis développer également $(m + 5)(m - 3)$ pour constater l’égalité !',
        'Pour les questions 2 et 3, traduire l’alignement par $\\det(\\overrightarrow{AB}, \\overrightarrow{AC_m}) = 0$ et le parallélisme par $\\det(\\overrightarrow{AB}, \\overrightarrow{DE_m}) = 0$.'
      ],
      solution:
        '**1. Colinéarité de $\\vec{u}$ et $\\vec{v}$**\n\n' +
        'a) Calculons le déterminant :\n' +
        '$$\n' +
        '\\det(\\vec{u}, \\vec{v}) = (m - 1)(m + 3) - 3 \\times 4 = (m^2 + 3m - m - 3) - 12 = m^2 + 2m - 15.\n' +
        '$$\n' +
        'Or, en développant $(m + 5)(m - 3) = m^2 - 3m + 5m - 15 = m^2 + 2m - 15$, on a bien :\n' +
        '$$\n' +
        '\\det(\\vec{u}, \\vec{v}) = (m + 5)(m - 3).\n' +
        '$$\n\n' +
        'b) Les vecteurs $\\vec{u}$ et $\\vec{v}$ sont colinéaires si et seulement si $\\det(\\vec{u}, \\vec{v}) = 0$ :\n' +
        '$$\n' +
        '(m + 5)(m - 3) = 0 \\iff m = -5 \\text{ ou } m = 3.\n' +
        '$$\n' +
        '- *Pour $m = -5$ :* $\\vec{u}\\begin{pmatrix} -6 \\\\ 3 \\end{pmatrix}$ et $\\vec{v}\\begin{pmatrix} 4 \\\\ -2 \\end{pmatrix}$, d’où **$\\vec{v} = -\\dfrac{2}{3}\\vec{u}$**.\n' +
        '- *Pour $m = 3$ :* $\\vec{u}\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$ et $\\vec{v}\\begin{pmatrix} 4 \\\\ 6 \\end{pmatrix}$, d’où **$\\vec{v} = 2\\vec{u}$**.\n\n' +
        '**2. Alignement de $A$, $B$ et $C_m$**\n\n' +
        'Calculons les coordonnées des vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{AC_m}$ :\n' +
        '$$\n' +
        '\\overrightarrow{AB}\\begin{pmatrix} 2 - (-1) \\\\ -1 - 2 \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ -3 \\end{pmatrix}, \\qquad \\overrightarrow{AC_m}\\begin{pmatrix} m - (-1) \\\\ (2m - 8) - 2 \\end{pmatrix} = \\begin{pmatrix} m + 1 \\\\ 2m - 10 \\end{pmatrix}.\n' +
        '$$\n' +
        'Les points $A, B, C_m$ sont alignés si et seulement si $\\overrightarrow{AB}$ et $\\overrightarrow{AC_m}$ sont colinéaires, soit $\\det(\\overrightarrow{AB}, \\overrightarrow{AC_m}) = 0$ :\n' +
        '$$\n' +
        '3(2m - 10) - (-3)(m + 1) = 0 \\iff 6m - 30 + 3m + 3 = 0 \\iff 9m - 27 = 0 \\iff m = 3.\n' +
        '$$\n' +
        '*(Vérification : pour $m = 3$, $C_3(3\\,;\\, -2)$ et $\\overrightarrow{AC_3}\\begin{pmatrix} 4 \\\\ -4 \\end{pmatrix} = \\frac{4}{3}\\overrightarrow{AB}$.)*\n\n' +
        '**3. Parallélisme des droites $(AB)$ et $(DE_m)$**\n\n' +
        'Le vecteur $\\overrightarrow{DE_m}$ a pour coordonnées $\\begin{pmatrix} 2m - 5 \\\\ (m - 2) - 1 \\end{pmatrix} = \\begin{pmatrix} 2m - 5 \\\\ m - 3 \\end{pmatrix}$.\n' +
        'Les vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{DE_m}$ sont colinéaires si et seulement si :\n' +
        '$$\n' +
        '\\det\\!\\left(\\overrightarrow{AB}, \\overrightarrow{DE_m}\\right) = 0 \\iff 3(m - 3) - (-3)(2m - 5) = 0 \\iff 3m - 9 + 6m - 15 = 0 \\iff 9m = 24 \\iff m = \\frac{8}{3}.\n' +
        '$$\n' +
        'Vérifions que les points $D$ et $E_{8/3}$ ne sont pas confondus : l’abscisse de $E_{8/3}$ vaut $2 \\times \\dfrac{8}{3} = \\dfrac{16}{3} \\neq 5 = x_D$, donc $E_{8/3} \\neq D$ et la droite $(DE_{8/3})$ est bien définie.\n' +
        'Conclusion : les droites $(AB)$ et $(DE_m)$ sont parallèles si et seulement si **$m = \\dfrac{8}{3}$**.',
      agregNote:
        'Saluez la vigilance de la question 3 : si une valeur de $m$ rendait $\\overrightarrow{DE_m} = \\vec{0}$, le déterminant serait bien nul (car $\\vec{0}$ est colinéaire à tout vecteur), mais la droite $(DE_m)$ n’existerait pas ! Vérifier que $E_m \\neq D$ est un réflexe de rigueur très apprécié par les jurys du lycée et des classes préparatoires.'
    },
    {
      id: 'ex-2de-5-5',
      level: '2de',
      chapterId: '2de-5',
      title: 'Concours des médianes et centre de gravité par calcul vectoriel (Défi Majorant)',
      difficulty: 4,
      duration: '25 min',
      tags: ['Vecteurs', 'Chasles', 'Centre de gravité', 'Médianes', 'Défi Majorant'],
      statement:
        'Soit $ABC$ un triangle non aplati. On note $A\'$, $B\'$ et $C\'$ les milieux respectifs des côtés $[BC]$, $[CA]$ et $[AB]$.\n' +
        'On définit le point $G$ comme l’unique point du plan vérifiant :\n' +
        '$$\n' +
        '\\overrightarrow{AG} = \\frac{2}{3}\\overrightarrow{AA\'}.\n' +
        '$$\n\n' +
        '1. **Propriété vectorielle du milieu :** À l’aide de la relation de Chasles, démontrer que pour tout point $M$ du plan,\n' +
        '$$\n' +
        '\\overrightarrow{MB} + \\overrightarrow{MC} = 2\\overrightarrow{MA\'}.\n' +
        '$$\n\n' +
        '2. Démontrer que le point $G$ vérifie la relation symétrique fondamentale :\n' +
        '$$\n' +
        '\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}.\n' +
        '$$\n\n' +
        '3. En utilisant la relation obtenue à la question 2 et la propriété du milieu appliquée à $B\'$ puis à $C\'$, démontrer que :\n' +
        '$$\n' +
        '\\overrightarrow{BG} = \\frac{2}{3}\\overrightarrow{BB\'} \\qquad \\text{et} \\qquad \\overrightarrow{CG} = \\frac{2}{3}\\overrightarrow{CC\'}.\n' +
        '$$\n\n' +
        '4. En conclure que les trois médianes du triangle $ABC$ sont **concourantes** en $G$ (le **centre de gravité** du triangle) et préciser sa position exacte sur chaque médiane.\n\n' +
        '5. **Coordonnées du centre de gravité :** Dans un repère $(O\\,;\\, \\vec{i}, \\vec{j})$, démontrer à partir de $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$ que :\n' +
        '$$\n' +
        'x_G = \\frac{x_A + x_B + x_C}{3} \\qquad \\text{et} \\qquad y_G = \\frac{y_A + y_B + y_C}{3}.\n' +
        '$$',
      hints: [
        'Pour la question 2, écrire $3\\overrightarrow{AG} = 2\\overrightarrow{AA\'} = 2(\\overrightarrow{AG} + \\overrightarrow{GA\'})$ afin d’obtenir $\\overrightarrow{GA} + 2\\overrightarrow{GA\'} = \\vec{0}$, puis appliquer la question 1 avec $M = G$ !',
        'Pour la question 5, insérer l’origine $O$ dans chacun des trois vecteurs $\\overrightarrow{GA}$, $\\overrightarrow{GB}$ et $\\overrightarrow{GC}$ ($\\overrightarrow{GA} = \\overrightarrow{OA} - \\overrightarrow{OG}$, etc.) pour isoler $\\overrightarrow{OG}$ !'
      ],
      solution:
        '**1. Propriété vectorielle du milieu $A\'$ de $[BC]$**\n\n' +
        'Soit $M$ un point quelconque du plan. En insérant $A\'$ par la relation de Chasles :\n' +
        '$$\n' +
        '\\overrightarrow{MB} + \\overrightarrow{MC} = (\\overrightarrow{MA\'} + \\overrightarrow{A\'B}) + (\\overrightarrow{MA\'} + \\overrightarrow{A\'C}) = 2\\overrightarrow{MA\'} + (\\overrightarrow{A\'B} + \\overrightarrow{A\'C}).\n' +
        '$$\n' +
        'Or $A\'$ est le milieu de $[BC]$, donc $\\overrightarrow{A\'B} + \\overrightarrow{A\'C} = \\vec{0}$. On obtient bien :\n' +
        '$$\n' +
        '\\overrightarrow{MB} + \\overrightarrow{MC} = 2\\overrightarrow{MA\'}.\n' +
        '$$\n\n' +
        '**2. Relation fondamentale $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$**\n\n' +
        'Partons de la définition $\\overrightarrow{AG} = \\dfrac{2}{3}\\overrightarrow{AA\'}$, soit $3\\overrightarrow{AG} = 2\\overrightarrow{AA\'}$. En décomposant $\\overrightarrow{AA\'} = \\overrightarrow{AG} + \\overrightarrow{GA\'}$ :\n' +
        '$$\n' +
        '3\\overrightarrow{AG} = 2\\overrightarrow{AG} + 2\\overrightarrow{GA\'} \\iff \\overrightarrow{AG} = 2\\overrightarrow{GA\'} \\iff \\overrightarrow{GA} + 2\\overrightarrow{GA\'} = \\vec{0}.\n' +
        '$$\n' +
        'En appliquant la question 1 au point $M = G$, on a $2\\overrightarrow{GA\'} = \\overrightarrow{GB} + \\overrightarrow{GC}$, d’où :\n' +
        '$$\n' +
        '\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}.\n' +
        '$$\n\n' +
        '**3. Expressions de $\\overrightarrow{BG}$ et $\\overrightarrow{CG}$**\n\n' +
        'Comme $B\'$ est le milieu de $[CA]$, la propriété de la question 1 donne $\\overrightarrow{GC} + \\overrightarrow{GA} = 2\\overrightarrow{GB\'}$. La relation $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$ se réécrit donc :\n' +
        '$$\n' +
        '\\overrightarrow{GB} + 2\\overrightarrow{GB\'} = \\vec{0}.\n' +
        '$$\n' +
        'Insérons $B$ dans $\\overrightarrow{GB\'} = \\overrightarrow{GB} + \\overrightarrow{BB\'}$ :\n' +
        '$$\n' +
        '\\overrightarrow{GB} + 2(\\overrightarrow{GB} + \\overrightarrow{BB\'}) = \\vec{0} \\iff 3\\overrightarrow{GB} + 2\\overrightarrow{BB\'} = \\vec{0} \\iff 3\\overrightarrow{BG} = 2\\overrightarrow{BB\'} \\iff \\overrightarrow{BG} = \\frac{2}{3}\\overrightarrow{BB\'}.\n' +
        '$$\n' +
        'Par un raisonnement strictement analogue avec le milieu $C\'$ de $[AB]$ (où $\\overrightarrow{GA} + \\overrightarrow{GB} = 2\\overrightarrow{GC\'}$), on obtient :\n' +
        '$$\n' +
        '\\overrightarrow{CG} = \\frac{2}{3}\\overrightarrow{CC\'}.\n' +
        '$$\n\n' +
        '**4. Concours des trois médianes**\n\n' +
        'Les trois égalités vectorielles $\\overrightarrow{AG} = \\dfrac{2}{3}\\overrightarrow{AA\'}$, $\\overrightarrow{BG} = \\dfrac{2}{3}\\overrightarrow{BB\'}$ et $\\overrightarrow{CG} = \\dfrac{2}{3}\\overrightarrow{CC\'}$ montrent que :\n' +
        '- $G \\in (AA\')$, $G \\in (BB\')$ et $G \\in (CC\')$ : les trois médianes du triangle $ABC$ sont **concourantes en $G$** ;\n' +
        '- le centre de gravité $G$ est situé sur chaque médiane aux **deux tiers** à partir du sommet (et au tiers à partir du milieu du côté opposé).\n\n' +
        '**5. Coordonnées du centre de gravité $G$**\n\n' +
        'En insérant l’origine $O$ du repère dans $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$ :\n' +
        '$$\n' +
        '(\\overrightarrow{OA} - \\overrightarrow{OG}) + (\\overrightarrow{OB} - \\overrightarrow{OG}) + (\\overrightarrow{OC} - \\overrightarrow{OG}) = \\vec{0} \\iff 3\\overrightarrow{OG} = \\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC},\n' +
        '$$\n' +
        'soit $\\overrightarrow{OG} = \\dfrac{1}{3}(\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC})$. En passant aux coordonnées :\n' +
        '$$\n' +
        'x_G = \\frac{x_A + x_B + x_C}{3} \\qquad \\text{et} \\qquad y_G = \\frac{y_A + y_B + y_C}{3}.\n' +
        '$$',
      agregNote:
        'Admirez la puissance de l’outil vectoriel : en quelques lignes d’algèbre pure, sans aucun théorème de géométrie classique ni aucun repère, on démontre l’un des théorèmes les plus célèbres de la géométrie du triangle — et la relation $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$ reste valable **en 3D** (pour le centre de gravité d’un tétraèdre, avec $4$ sommets et le facteur $\\frac{1}{4}$) !'
    }
  );
})();
