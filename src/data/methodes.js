(function () {
  window.THEOREME_DATA = window.THEOREME_DATA || {};

  window.THEOREME_DATA.methods = {
    methodSheets: [
      /* ===================================================================
         METH-1 : LOGIQUE, QUANTIFICATEURS, IMPLICATION & RÉDACTION
         =================================================================== */
      {
        id: 'meth-1',
        category: 'Raisonnement & Rédaction',
        levels: ['2de', '1re', 'tle-spe', 'tle-comp', 'tle-exp'],
        title: 'Logique, quantificateurs (∀, ∃), implication, équivalence et rédaction irréprochable',
        summary: 'Maîtriser le statut des variables, l’ordre et la négation des quantificateurs, ainsi que la distinction stricte entre implication ($\\implies$), équivalence ($\\iff$) et connecteurs de rédaction (« donc », « car »).',
        steps: [
          {
            title: '1. Introduire proprement une variable universelle (∀)',
            content: 'Pour démontrer une proposition commençant par « $\\forall x \\in E,\\; P(x)$ », on ne teste jamais sur quelques valeurs : on fixe un élément quelconque en écrivant **« Soit $x \\in E$. »** (jamais « Pour tout $x$ » en plein calcul sans l’avoir introduit!).'
          },
          {
            title: '2. Prouver une existence (∃) par exhibition ou par théorème',
            content: 'Pour prouver « $\\exists x \\in E,\\; P(x)$ », on exhibe un **témoin explicite** $x_0 \\in E$ et l’on vérifie qu’il satisfait $P(x_0)$ (ou l’on invoque un théorème d’existence comme le TVI ou Bézout). Attention : pour prouver qu’un énoncé $\\forall x \\in E,\\; P(x)$ est **faux**, un seul **contre-exemple** $x_0 \\in E$ vérifiant $\\neg P(x_0)$ suffit!'
          },
          {
            title: '3. Respecter l’ordre des quantificateurs et savoir nier',
            content: 'On ne permute **jamais** $\\forall$ et $\\exists$ : « $\\forall x \\in \\mathbb{R},\\; \\exists y \\in \\mathbb{R},\\; y > x$ » est vrai (choisir $y = x + 1$), tandis que « $\\exists y \\in \\mathbb{R},\\; \\forall x \\in \\mathbb{R},\\; y > x$ » est faux ($\\mathbb{R}$ n’est pas majoré!). Pour nier une phrase quantifiée, on échange $\\forall \\leftrightarrow \\exists$ et l’on nie le prédicat final.'
          },
          {
            title: '4. Distinguer implication (P ⇒ Q), réciproque (Q ⇒ P) et équivalence (P ⇔ Q)',
            content: 'Ne confondez jamais les symboles logiques ($\\implies$, $\\iff$) avec des abréviations de « donc » ou « c’est-à-dire ». En résolution d’équations, élever au carré ou multiplier par une expression potentiellement nulle ne donne qu’une **implication** : il faut alors vérifier les solutions obtenues (réciproque) ou imposer la condition de positivité/non-nullité pour conserver l’équivalence.'
          },
          {
            title: '5. Rédiger comme un majorant (clarté et sobriété)',
            content: 'Chaque symbole utilisé doit être déclaré avant sa première apparition. Préférez les mots français (« donc », « ainsi », « par conséquent », « or ») entre les phrases, et réservez $\\iff$ aux chaînes d’équivalences rigoureusement justifiées.'
          }
        ],
        template: '**Modèle — Démontrer une équivalence $P \\iff Q$ par double implication :**\n- *($\\Rightarrow$) Sens direct.* Supposons $P$ vraie. [Enchaînement déductif...] Donc $Q$ est vraie.\n- *($\\Leftarrow$) Réciproque.* Réciproquement, supposons $Q$ vraie. [Enchaînement déductif...] Donc $P$ est vraie.\n- *Conclusion.* Par double implication, $P \\iff Q$.\n\n**Modèle — Réfuter un énoncé universel $\\forall x \\in E,\\; P(x)$ :**\n« Cet énoncé est faux. Considérons le contre-exemple $x_0 = \\dots \\in E$ : on vérifie que [calcul], donc $P(x_0)$ est fausse. »',
        pitfalls: [
          'Utiliser $\\implies$ ou $\\iff$ comme abréviation paresseuse dans une phrase en français (« On a $f\'(x) > 0 \\implies f$ croissante » : écrire « donc »!).',
          'Oublier que $\\neg(P \\implies Q)$ vaut « $P$ et $\\neg Q$ » (et NON « $\\neg P \\implies \\neg Q$ »!).',
          'Écrire $\\sqrt{x} = a \\iff x = a^2$ sans la condition indispensable $a \\ge 0$ (si $a = -2$, $\\sqrt{x} = -2$ n’a aucune solution, alors que $x = 4$ en a une!).',
          'Confondre $\\neg(A \\text{ et } B) \\equiv (\\neg A \\text{ ou } \\neg B)$ avec « $\\neg A$ et $\\neg B$ » (lois de De Morgan).'
        ],
        workedExample: {
          statement: '1. Écrire la négation de l’énoncé $(E) : \\exists M \\in \\mathbb{R},\\; \\forall n \\in \\mathbb{N},\\; u_n \\le M$ et l’interpréter.\n2. L’implication « pour tout $x \\in \\mathbb{R}$, $x > 2 \\implies x^2 > 4$ » est-elle vraie ? Sa réciproque est-elle vraie ?',
          solution: '1. En remplaçant $\\exists$ par $\\forall$, $\\forall$ par $\\exists$ et en niant $u_n \\le M$ en $u_n > M$, la négation de $(E)$ est :\n\n$$\\neg(E) : \\forall M \\in \\mathbb{R},\\; \\exists n \\in \\mathbb{N},\\; u_n > M.$$\n\n$(E)$ signifie « la suite $(u_n)$ est majorée » ; $\\neg(E)$ signifie « la suite $(u_n)$ n’est pas majorée » (attention : cela n’implique pas forcément $\\lim u_n = +\\infty$, par exemple pour $u_n = (-1)^n n$!).\n\n2. **Sens direct** : soit $x \\in \\mathbb{R}$ tel que $x > 2$. Comme la fonction carré est strictement croissante sur $[0, +\\infty[$ et $0 < 2 < x$, on a $x^2 > 2^2 = 4$. L’implication est **vraie**.\n**Réciproque** (« $x^2 > 4 \\implies x > 2$ ») : elle est **fausse**. Contre-exemple : pour $x = -3 \\in \\mathbb{R}$, on a bien $(-3)^2 = 9 > 4$, mais $-3 \\le 2$.'
        }
      },

      /* ===================================================================
         METH-2 : RAISONNEMENT PAR RÉCURRENCE (SIMPLE, DOUBLE, FORTE)
         =================================================================== */
      {
        id: 'meth-2',
        category: 'Raisonnement & Rédaction',
        levels: ['tle-spe', 'tle-exp'],
        title: 'Le raisonnement par récurrence (simple, double, forte) — modèle 20/20',
        summary: 'La trame exacte exigée par les jurys du Baccalauréat et des concours CPGE, déclinée en récurrence simple, double (ordre 2) et forte (arithmétique et polynômes).',
        steps: [
          {
            title: '1. Formuler proprement la propriété P(n)',
            content: 'Écrire explicitement : « Pour tout entier $n \\ge n_0$, notons $\\mathcal{P}(n)$ la propriété : « ... » ». **Règle d’or** : le quantificateur « pour tout $n$ » se place **avant** la définition de $\\mathcal{P}(n)$, **jamais** à l’intérieur de $\\mathcal{P}(n)$!'
          },
          {
            title: '2. Initialisation au premier rang n₀',
            content: 'Vérifier concrètement $\\mathcal{P}(n_0)$ par calcul explicite des deux membres séparément (ne pas écrire l’égalité avant de l’avoir vérifiée!). Pour une **récurrence double**, initialiser aux **deux** premiers rangs $n_0$ et $n_0 + 1$.'
          },
          {
            title: '3. Hérédité — Fixer un entier n ≥ n₀',
            content: 'Toujours ouvrir l’hérédité par : « **Soit $n \\ge n_0$ fixé** tel que $\\mathcal{P}(n)$ soit vraie (hypothèse de récurrence). Montrons que $\\mathcal{P}(n + 1)$ est vraie. » Puis partir du membre de gauche au rang $n + 1$ et faire apparaître l’hypothèse au rang $n$.'
          },
          {
            title: '4. Adapter le type de récurrence au problème',
            content: '- **Récurrence simple** : $u_{n+1}$ dépend uniquement de $u_n$.\n- **Récurrence double** : $u_{n+2}$ dépend de $u_n$ et $u_{n+1}$ (on pose $\\mathcal{Q}(n)$ : « $\\mathcal{P}(n)$ et $\\mathcal{P}(n+1)$ »).\n- **Récurrence forte** : le rang $n + 1$ utilise un rang antérieur $k \\le n$ non précisé à l’avance (ex. : décomposition en facteurs premiers où $n + 1 = ab$ avec $2 \\le a, b \\le n$). On suppose alors « $\\forall k \\in \\{n_0, \\dots, n\\},\\; \\mathcal{P}(k)$ vraie ».'
          },
          {
            title: '5. Conclusion complète',
            content: 'Conclure impérativement en citant l’initialisation, l’hérédité et le **principe de récurrence**, avec le quantificateur final « pour tout entier $n \\ge n_0$ ».'
          }
        ],
        template: 'Pour tout entier naturel $n \\ge n_0$, notons $\\mathcal{P}(n)$ la propriété : « [énoncé dépendant de $n$] ».\n\n- **Initialisation ($n = n_0$)** : d’une part [...], d’autre part [...]. Ainsi $\\mathcal{P}(n_0)$ est vraie.\n- **Hérédité** : soit $n \\ge n_0$ un entier fixé tel que $\\mathcal{P}(n)$ soit vraie (HR). Montrons que $\\mathcal{P}(n + 1)$ est vraie.\n  [Calcul explicite utilisant HR...]\n  Donc $\\mathcal{P}(n + 1)$ est vraie.\n- **Conclusion** : la propriété est initialisée au rang $n_0$ et héréditaire à partir de ce rang. D’après le principe de récurrence, $\\mathcal{P}(n)$ est vraie pour tout entier $n \\ge n_0$.',
        pitfalls: [
          'Écrire « Soit $\\mathcal{P}(n)$ : pour tout $n \\in \\mathbb{N}$, $u_n \\ge 0$ » (faute logique grave : la propriété ne dépendrait plus de $n$!).',
          'Écrire « Supposons $\\mathcal{P}(n)$ vraie **pour tout $n$** » dans l’hérédité (c’est supposer ce qu’on veut démontrer!). Il faut écrire « Soit $n \\ge n_0$ fixé tel que $\\mathcal{P}(n)$ soit vraie ».',
          'Oublier de vérifier que l’hérédité fonctionne dès le rang $n_0$ (ex. : une inégalité qui ne devient vraie qu’à partir de $n = 4$ impose d’initialiser à $n_0 = 4$ et de traiter $n = 0, 1, 2, 3$ à part).',
          'Omettre de renforcer l’hypothèse quand c’est nécessaire : pour montrer $u_n \\le 2$, il faut parfois prouver $0 \\le u_n \\le 2$ (ou $0 \\le u_n \\le u_{n+1} \\le 2$) pour pouvoir appliquer une fonction croissante!'
        ],
        workedExample: {
          statement: 'Soit $(u_n)$ définie par $u_0 = 2$, $u_1 = 5$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+2} = 5 u_{n+1} - 6 u_n$. Démontrer que pour tout $n \\in \\mathbb{N}$, $u_n = 2^n + 3^n$.',
          solution: 'Comme la relation fait intervenir deux rangs précédents, effectuons une **récurrence double** : pour tout $n \\in \\mathbb{N}$, notons $\\mathcal{Q}(n)$ la propriété : « $u_n = 2^n + 3^n$ et $u_{n+1} = 2^{n+1} + 3^{n+1}$ ».\n\n- **Initialisation ($n = 0$)** : $2^0 + 3^0 = 1 + 1 = 2 = u_0$ et $2^1 + 3^1 = 2 + 3 = 5 = u_1$. Donc $\\mathcal{Q}(0)$ est vraie.\n- **Hérédité** : soit $n \\in \\mathbb{N}$ fixé tel que $\\mathcal{Q}(n)$ soit vraie. Alors $u_{n+1} = 2^{n+1} + 3^{n+1}$ est déjà vérifié, et :\n\n$$\\begin{aligned} u_{n+2} &= 5 u_{n+1} - 6 u_n = 5(2^{n+1} + 3^{n+1}) - 6(2^n + 3^n) \\\\ &= (5 \\times 2 - 6)\\,2^n + (5 \\times 3 - 6)\\,3^n = 4 \\cdot 2^n + 9 \\cdot 3^n = 2^{n+2} + 3^{n+2}. \\end{aligned}$$\n\nAinsi $\\mathcal{Q}(n + 1)$ est vraie.\n- **Conclusion** : par le principe de récurrence, $\\mathcal{Q}(n)$ est vraie pour tout $n \\in \\mathbb{N}$ ; en particulier, pour tout $n \\in \\mathbb{N}$, $u_n = 2^n + 3^n$.'
        }
      },

      /* ===================================================================
         METH-3 : ABSURDE, CONTRAPOSÉE & ANALYSE-SYNTHÈSE
         =================================================================== */
      {
        id: 'meth-3',
        category: 'Raisonnement & Rédaction',
        levels: ['1re', 'tle-spe', 'tle-exp'],
        title: 'Raisonnement par l’absurde, par contraposée et par analyse-synthèse',
        summary: 'Choisir instantanément la bonne architecture de preuve : absurde pour une non-existence ou irrationalité, contraposée pour une implication inversée, analyse-synthèse pour une existence et unicité.',
        steps: [
          {
            title: '1. Raisonnement par l’absurde (Reductio ad absurdum)',
            content: 'Pour prouver une proposition $P$, on **suppose par l’absurde que $\\neg P$ est vraie**, et l’on déduit une contradiction logique manifeste ($Q$ et $\\neg Q$, comme « $2$ divise $1$ » ou « $0 > 0$ »). Réflexe privilégié pour : prouver une irrationalité ($\\sqrt{2} \\notin \\mathbb{Q}$), une infinité (Euclide), ou une non-existence.'
          },
          {
            title: '2. Raisonnement par contraposée',
            content: 'Les implications $(P \\implies Q)$ et $(\\neg Q \\implies \\neg P)$ sont **logiquement équivalentes**. Quand la conclusion $Q$ est plus simple à nier que l’hypothèse $P$ (par exemple « si $n^2$ est pair, alors $n$ est pair »), supposez $\\neg Q$ (« $n$ impair ») et montrez $\\neg P$ (« $n^2$ impair ») — c’est plus court et plus élégant que l’absurde!'
          },
          {
            title: '3. Raisonnement par analyse-synthèse (le joyau de la CPGE)',
            content: 'Pour trouver **toutes** les solutions d’un problème (ou démontrer une existence + unicité), procédez en deux temps nettement séparés :\n- **Analyse** : supposer qu’une solution $x$ existe et en déduire des conditions nécessaires qui restreignent $x$ (souvent jusqu’à un unique candidat, ce qui prouve déjà l’**unicité**!).\n- **Synthèse** : vérifier explicitement que le(s) candidat(s) trouvé(s) satisfont bien toutes les conditions du problème (ce qui prouve l’**existence**!).'
          }
        ],
        template: '**Modèle — Contraposée :**\n« Démontrons la contraposée : si $\\neg Q$, alors $\\neg P$. Supposons $\\neg Q$. [Calcul...] Donc $\\neg P$. Par contraposition, si $P$ alors $Q$. »\n\n**Modèle — Analyse-Synthèse :**\n- **Analyse** : supposons qu’il existe $x$ solution du problème. Alors [...], donc nécessairement $x = x_0$. (Ceci prouve l’unicité éventuelle.)\n- **Synthèse** : réciproquement, posons $x = x_0$. Vérifions que $x_0$ satisfait chaque condition du problème : [...].\n- **Conclusion** : il existe une unique solution, à savoir $x_0$.',
        pitfalls: [
          'Confondre **contraposée** ($\\neg Q \\implies \\neg P$, toujours équivalente à $P \\implies Q$) et **réciproque** ($Q \\implies P$, souvent fausse!).',
          'En analyse-synthèse, s’arrêter à la fin de l’analyse sans faire la synthèse : on n’a alors prouvé aucun résultat d’existence (le candidat peut très bien ne pas convenir!).',
          'Utiliser un raisonnement par l’absurde artificiel quand une preuve directe ou une contraposée suffit : le jury préfère toujours la preuve la plus sobre et directe.'
        ],
        workedExample: {
          statement: 'Démontrer par analyse-synthèse que toute fonction $f : \\mathbb{R} \\to \\mathbb{R}$ s’écrit de manière **unique** comme la somme d’une fonction paire $p$ et d’une fonction impaire $i$.',
          solution: 'Soit $f : \\mathbb{R} \\to \\mathbb{R}$ une fonction quelconque.\n\n**Analyse (unicité).** Supposons qu’il existe une fonction paire $p$ et une fonction impaire $i$ sur $\\mathbb{R}$ telles que $f = p + i$. Alors, pour tout $x \\in \\mathbb{R}$ :\n\n$$\\begin{cases} f(x) = p(x) + i(x) \\\\ f(-x) = p(-x) + i(-x) = p(x) - i(x). \\end{cases}$$\n\nPar demi-somme et demi-différence, on obtient nécessairement, pour tout $x \\in \\mathbb{R}$ :\n\n$$p(x) = \\frac{f(x) + f(-x)}{2} \\qquad \\text{et} \\qquad i(x) = \\frac{f(x) - f(-x)}{2}.$$\n\nCeci prouve l’**unicité** du couple $(p, i)$.\n\n**Synthèse (existence).** Définissons les fonctions $p$ et $i$ sur $\\mathbb{R}$ par les formules ci-dessus. Pour tout $x \\in \\mathbb{R}$ :\n- $p(-x) = \\frac{f(-x) + f(x)}{2} = p(x)$, donc $p$ est **paire** ;\n- $i(-x) = \\frac{f(-x) - f(x)}{2} = -i(x)$, donc $i$ est **impaire** ;\n- $p(x) + i(x) = \\frac{f(x) + f(-x) + f(x) - f(-x)}{2} = f(x)$, donc **$f = p + i$**.\n\n**Conclusion** : toute fonction $f : \\mathbb{R} \\to \\mathbb{R}$ se décompose de manière unique en somme d’une fonction paire et d’une fonction impaire.'
        }
      },

      /* ===================================================================
         METH-4 : PROTOCOLE COMPLET D'ÉTUDE DE FONCTION
         =================================================================== */
      {
        id: 'meth-4',
        category: 'Analyse',
        levels: ['1re', 'tle-spe', 'tle-comp'],
        title: 'Protocole complet d’étude de fonction (domaine, limites, dérivée, convexité, TVI, asymptotes)',
        summary: 'La check-list systématique pour conduire une étude de fonction sans omettre aucune justification attendue au Baccalauréat : limites, dérivabilité, variations, convexité et corollaire du TVI.',
        steps: [
          {
            title: '1. Ensemble de définition, continuité et parité',
            content: 'Identifier les valeurs interdites (dénominateur nul, radicande $< 0$, argument de $\\ln$ $\\le 0$). Justifier la continuité et la dérivabilité en citant les opérations sur les fonctions usuelles (somme, produit, quotient à dénominateur non nul, composée).'
          },
          {
            title: '2. Limites aux bornes et asymptotes',
            content: 'Calculer toutes les limites aux bornes ouvertes du domaine. Lever les formes indéterminées par factorisation du terme dominant, quantité conjuguée, taux d’accroissement ou **croissances comparées**. Interpréter graphiquement : $\\lim_{x \\to a} f(x) = \\pm\\infty \\implies$ asymptote verticale $x = a$ ; $\\lim_{x \\to \\pm\\infty} f(x) = \\ell \\implies$ asymptote horizontale $y = \\ell$.'
          },
          {
            title: '3. Dérivée f\', factorisation et tableau de variations',
            content: 'Calculer $f\'(x)$ et **factoriser systématiquement** (ou réduire au même dénominateur) pour étudier son signe sans erreur. Dresser un tableau complet réunissant : signe de $f\'(x)$, flèches de variations, valeurs des extrema locaux et **toutes les limites aux bornes**.'
          },
          {
            title: '4. Convexité (f\'\') et points d’inflexion',
            content: 'Si $f$ est deux fois dérivable : $f\'\' \\ge 0$ sur $I \\iff f$ **convexe** sur $I$ (courbe **au-dessus** de ses tangentes) ; $f\'\' \\le 0$ sur $I \\iff f$ **concave** sur $I$ (courbe **en dessous** de ses tangentes). Un point d’inflexion en $a$ exige que $f\'\'$ s’annule en $a$ **en changeant de signe**!'
          },
          {
            title: '5. Corollaire du Théorème des Valeurs Intermédiaires (TVI)',
            content: 'Pour prouver l’existence et l’unicité d’une solution $\\alpha$ à $f(x) = k$ sur un intervalle $I$, vérifier et rédiger explicitement les **3 hypothèses sacrées** : (i) $f$ est **continue** sur $I$ ; (ii) $f$ est **strictement monotone** sur $I$ ; (iii) $k$ appartient à l’intervalle image $f(I)$ (encadrement entre valeurs ou limites aux bornes!). Puis encadrer $\\alpha$ par balayage à la calculatrice.'
          }
        ],
        template: '**Modèle 20/20 — Rédaction du corollaire du TVI :**\n« Sur l’intervalle $[a, b]$ (ou $]a, b[$) :\n1. $f$ est **continue** (car dérivable sur cet intervalle) ;\n2. $f$ est **strictement croissante** (d’après le tableau de variations) ;\n3. $f(a) = \\dots < k < \\dots = f(b)$ (ou $k \\in ]\\lim_{a^+} f,\\; \\lim_{b^-} f[$).\nD’après le corollaire du théorème des valeurs intermédiaires, l’équation $f(x) = k$ admet une **unique solution** $\\alpha$ dans $[a, b]$. »',
        pitfalls: [
          'Oublier la mention « $f$ est **continue** » dans le TVI (perte immédiate de points sur le barème du Bac!).',
          'Écrire « $f\'\'(a) = 0$ donc $(a, f(a))$ est un point d’inflexion » sans vérifier le **changement de signe** de $f\'\'$ (contre-exemple : $f(x) = x^4$ en $0$, $f\'\'(x) = 12x^2 \\ge 0$, aucun point d’inflexion!).',
          'Déduire le signe de $f$ sur $\\mathbb{R}$ en oubliant de vérifier les intervalles où $f$ ne s’annule pas.',
          'Ne pas vérifier la cohérence du tableau de variations (ex. : flèche croissante qui va de $5$ à $2$!).'
        ],
        workedExample: {
          statement: 'Soit $f(x) = (x - 1)e^x + 1$ sur $\\mathbb{R}$. Étudier variations, convexité, point d’inflexion et montrer que $f(x) = 3$ admet une unique solution $\\alpha$ sur $[0, +\\infty[$, avec $\\alpha \\in ]1, 2[$.',
          solution: '1. **Régularité et dérivées** : $f$ est dérivable (et deux fois dérivable) sur $\\mathbb{R}$ comme somme et produit de fonctions dérivables :\n\n$$f\'(x) = 1 \\cdot e^x + (x - 1)e^x = x e^x, \\qquad f\'\'(x) = 1 \\cdot e^x + x e^x = (x + 1)e^x.$$\n\n2. **Limites** : en $+\\infty$, $\\lim (x - 1) = +\\infty$ et $\\lim e^x = +\\infty$, donc $\\lim_{x \\to +\\infty} f(x) = +\\infty$. En $-\\infty$, $f(x) = x e^x - e^x + 1$ ; par croissance comparée $\\lim_{x \\to -\\infty} x e^x = 0$ et $\\lim_{x \\to -\\infty} e^x = 0$, donc $\\lim_{x \\to -\\infty} f(x) = 1$ (asymptote horizontale $y = 1$).\n\n3. **Variations** : comme $e^x > 0$ sur $\\mathbb{R}$, $f\'(x)$ est du signe de $x$. Ainsi $f$ est strictement décroissante sur $]-\\infty, 0]$ (de $1$ à $f(0) = 0$) et strictement croissante sur $[0, +\\infty[$ (de $0$ à $+\\infty$).\n\n4. **Convexité** : $f\'\'(x)$ est du signe de $x + 1$. $f$ est concave sur $]-\\infty, -1]$ et convexe sur $[-1, +\\infty[$. Comme $f\'\'$ s’annule en $-1$ en changeant de signe, le point $I\\bigl(-1,\\; 1 - 2e^{-1}\\bigr)$ est l’unique **point d’inflexion** de $\\mathcal{C}_f$.\n\n5. **TVI sur $[0, +\\infty[$** : sur $[0, +\\infty[$, $f$ est continue, strictement croissante, avec $f(0) = 0$ et $\\lim_{x \\to +\\infty} f(x) = +\\infty$. Comme $3 \\in [0, +\\infty[$, d’après le corollaire du TVI, l’équation $f(x) = 3$ admet une unique solution $\\alpha \\in [0, +\\infty[$. De plus $f(1) = 1 < 3$ et $f(2) = e^2 + 1 \\approx 8{,}39 > 3$, donc par stricte croissance de $f$ : $1 < \\alpha < 2$.'
        }
      },

      /* ===================================================================
         METH-5 : STRATÉGIE DES SUITES RÉCURRENTES
         =================================================================== */
      {
        id: 'meth-5',
        category: 'Analyse',
        levels: ['1re', 'tle-spe', 'tle-comp', 'tle-exp'],
        title: 'Stratégie des suites récurrentes (uₙ₊₁ = f(uₙ), suites auxiliaires, point fixe, suites d’intégrales)',
        summary: 'Identifier instantanément le bon schéma d’attaque face à une suite récurrente : suite auxiliaire géométrique, théorème de convergence monotone + point fixe, suites adjacentes ou suites d’intégrales.',
        steps: [
          {
            title: '1. Cas arithmético-géométrique uₙ₊₁ = a·uₙ + b (a ≠ 1)',
            content: 'Résoudre l’équation du point fixe $\\ell = a\\ell + b \\iff \\ell = \\frac{b}{1 - a}$. Poser la **suite auxiliaire** $v_n = u_n - \\ell$ : alors $v_{n+1} = a v_n$ est géométrique de raison $a$, d’où $u_n = \\ell + a^n (u_0 - \\ell)$.'
          },
          {
            title: '2. Cas général uₙ₊₁ = f(uₙ) avec f croissante sur un intervalle stable I',
            content: 'C’est le schéma roi du Bac Spécialité :\n- Vérifier que $f(I) \\subset I$ et montrer par récurrence que $\\forall n,\\; u_n \\in I$ (encadrement).\n- Pour la monotonie : soit étudier le signe de $f(x) - x$ sur $I$, soit prouver directement par récurrence $u_n \\le u_{n+1}$ (ou $u_n \\ge u_{n+1}$) en comparant $u_0$ et $u_1$ puis en appliquant $f$ croissante!'
          },
          {
            title: '3. Théorème de convergence monotone',
            content: 'Si $(u_n)$ est **croissante et majorée** (ou **décroissante et minorée**), alors $(u_n)$ converge vers une limite finie $\\ell \\in \\mathbb{R}$. Attention : ce théorème ne dit PAS que la limite égale le majorant (ex. : $1 - \\frac{1}{n} \\le 10$ converge vers $1$, pas $10$!).'
          },
          {
            title: '4. Théorème du point fixe (ℓ = f(ℓ))',
            content: 'Une fois la convergence vers $\\ell$ prouvée, si $f$ est **continue en $\\ell$**, alors $\\lim_{n \\to +\\infty} u_{n+1} = \\ell$ et $\\lim_{n \\to +\\infty} f(u_n) = f(\\ell)$, donc par unicité de la limite **$\\ell = f(\\ell)$**. Utiliser les bornes de l’encadrement ($m \\le u_n \\le M \\implies m \\le \\ell \\le M$) pour éliminer les solutions parasites!'
          },
          {
            title: '5. Suites d’intégrales Iₙ = ∫ fₙ(t) dt',
            content: 'Trois réflexes immédiats : (i) **positivité** ($f_n \\ge 0$ sur $[a, b]$ avec $a \\le b \\implies I_n \\ge 0$) ; (ii) **monotonie** par le signe de $I_{n+1} - I_n = \\int_a^b (f_{n+1}(t) - f_n(t))\\,\\mathrm{d}t$ ; (iii) **encadrement** de $f_n(t)$ pour appliquer le théorème des gendarmes, et **IPP** pour obtenir une relation de récurrence entre $I_{n+1}$ et $I_n$.'
          }
        ],
        template: '**Modèle 20/20 — Théorème de convergence monotone + Point fixe :**\n« 1. La suite $(u_n)$ est croissante et majorée par $M$. D’après le théorème de convergence monotone, $(u_n)$ converge vers une limite finie $\\ell \\in \\mathbb{R}$.\n2. Comme pour tout $n \\in \\mathbb{N}$, $m \\le u_n \\le M$, par passage à la limite dans les inégalités larges, $m \\le \\ell \\le M$.\n3. La fonction $f$ étant continue sur $[m, M]$ (donc en $\\ell$) et $u_{n+1} = f(u_n)$, d’après le théorème du point fixe, $\\ell$ vérifie $\\ell = f(\\ell)$.\n4. En résolvant $f(x) = x$ sur $[m, M]$, l’unique solution dans cet intervalle est $\\ell = \\dots$, donc $\\lim_{n \\to +\\infty} u_n = \\dots$. »',
        pitfalls: [
          'Appliquer le théorème du point fixe $\\ell = f(\\ell)$ **AVANT** d’avoir démontré que $(u_n)$ converge! (Contre-exemple : $u_{n+1} = 2u_n - 1$ avec $u_0 = 2$ diverge vers $+\\infty$, bien que $x = 2x - 1$ ait pour solution $1$!)',
          'Oublier de citer la **continuité de $f$ en $\\ell$** pour passer à la limite dans $u_{n+1} = f(u_n)$.',
          'Croire qu’une inégalité stricte $u_n < M$ reste stricte à la limite : par passage à la limite, $u_n < M$ donne seulement $\\ell \\le M$!'
        ],
        workedExample: {
          statement: 'Soit $(u_n)$ définie par $u_0 = 1$ et $u_{n+1} = \\sqrt{2 + u_n}$ pour tout $n \\in \\mathbb{N}$. Étudier la convergence de $(u_n)$ et déterminer sa limite.',
          solution: 'Posons $f(x) = \\sqrt{2 + x}$ sur $[-2, +\\infty[$, fonction continue et strictement croissante.\n\n1. **Monotonie et majoration par récurrence** : montrons pour tout $n \\in \\mathbb{N}$ la propriété $\\mathcal{P}(n) : 1 \\le u_n \\le u_{n+1} \\le 2$.\n- *Initialisation ($n = 0$)* : $u_0 = 1$ et $u_1 = \\sqrt{3} \\approx 1{,}732$, on a bien $1 \\le 1 \\le \\sqrt{3} \\le 2$.\n- *Hérédité* : soit $n \\in \\mathbb{N}$ fixé tel que $1 \\le u_n \\le u_{n+1} \\le 2$. Comme $f$ est croissante sur $[-2, +\\infty[$, en appliquant $f$ à cette chaîne d’inégalités :\n\n$$1 \\le f(1) = \\sqrt{3} \\le f(u_n) \\le f(u_{n+1}) \\le f(2) = \\sqrt{4} = 2,$$\n\nsoit $1 \\le u_{n+1} \\le u_{n+2} \\le 2$. Donc $\\mathcal{P}(n + 1)$ est vraie.\nPar récurrence, $(u_n)$ est croissante et comprise entre $1$ et $2$.\n\n2. **Convergence et limite** : étant croissante et majorée par $2$, $(u_n)$ converge vers une limite finie $\\ell \\in [1, 2]$. Comme $f$ est continue en $\\ell$, on a $\\ell = f(\\ell) = \\sqrt{2 + \\ell}$. En élevant au carré (licite car $\\ell \\ge 1 > 0$) : $\\ell^2 = 2 + \\ell \\iff \\ell^2 - \\ell - 2 = 0 \\iff (\\ell - 2)(\\ell + 1) = 0$. Comme $\\ell \\in [1, 2]$, la solution $-1$ est exclue et l’on conclut $\\lim_{n \\to +\\infty} u_n = 2$.'
        }
      },

      /* ===================================================================
         METH-6 : CALCUL INTÉGRAL, PRIMITIVES COMPOSÉES & IPP (RÈGLE ALPES)
         =================================================================== */
      {
        id: 'meth-6',
        category: 'Analyse',
        levels: ['tle-spe', 'tle-comp'],
        title: 'Calcul intégral, primitives composées et Intégration par Parties (règle ALPES)',
        summary: 'Identifier instantanément une primitive composée, choisir sans hésitation $u$ et $v\'$ dans une IPP grâce à la règle ALPES, calculer une aire entre courbes et encadrer une intégrale.',
        steps: [
          {
            title: '1. Réflexe n°1 : traquer une forme composée u\' · g\'(u)',
            content: 'Avant toute IPP, vérifiez si l’intégrande est de la forme (à une constante multiplicative près) : $u\' e^u$ ($\\to e^u$), $\\frac{u\'}{u}$ ($\\to \\ln|u|$), $u\' u^n$ ($\\to \\frac{u^{n+1}}{n+1}$), $\\frac{u\'}{\\sqrt{u}}$ ($\\to 2\\sqrt{u}$), ou $u\'\\cos(u), u\'\\sin(u)$. Ajuster la constante par un facteur $\\frac{1}{k} \\times k$!'
          },
          {
            title: '2. Réflexe n°2 : choisir u et v\' par la règle mnémotechnique ALPES',
            content: 'Dans $\\int_a^b u(t)v\'(t)\\,\\mathrm{d}t = \\bigl[u(t)v(t)\\bigr]_a^b - \\int_a^b u\'(t)v(t)\\,\\mathrm{d}t$, l’ordre de priorité pour choisir la fonction **$u$ à dériver** est **A-L-P-E-S** :\n- **A** : **A**rctan (ou fonctions circulaires réciproques, en CPGE)\n- **L** : **L**ogarithme ($\\ln x$)\n- **P** : **P**olynôme ($x, x^2, \\dots$)\n- **E** : **E**xponentielle ($e^{ax}$)\n- **S** : **S**inus / Cosinus ($\\sin(ax), \\cos(ax)$).\nEn particulier, dans $\\int P(x)\\ln(x)\\,\\mathrm{d}x$, on dérive **$\\ln x$** ($u = \\ln x$) et l’on primitive $P(x)$ ; dans $\\int P(x)e^{ax}\\,\\mathrm{d}x$, on dérive **$P(x)$** ($u = P$) et l’on primitive $e^{ax}$!'
          },
          {
            title: '3. Vérifier les hypothèses de l’IPP',
            content: 'Citer explicitement que les fonctions $u$ et $v$ sont **dérivables à dérivées continues** (de classe $\\mathcal{C}^1$) sur le segment $[a, b]$. Ne jamais oublier le signe **moins** devant la seconde intégrale!'
          },
          {
            title: '4. Contrôler systématiquement par dérivation et signe',
            content: 'Pour toute primitive $F$, re-dérivez mentalement $F\'(x)$ pour vérifier les constantes! Pour une intégrale $\\int_a^b f(t)\\,\\mathrm{d}t$ avec $a < b$, vérifiez le signe (si $f \\ge 0$, l’intégrale doit être positive!).'
          },
          {
            title: '5. Aire géométrique entre deux courbes Cf et Cg',
            content: 'Toujours déterminer au préalable la **position relative** (signe de $f(x) - g(x)$) sur $[a, b]$! Si $f(x) \\ge g(x)$ sur $[a, b]$, l’aire en unités d’aire vaut $\\mathcal{A} = \\int_a^b \\bigl(f(x) - g(x)\\bigr)\\,\\mathrm{d}x$ (si les courbes se croisent en $c \\in ]a, b[$, découper par la relation de Chasles!).'
          }
        ],
        template: '**Modèle 20/20 — Rédaction d’une Intégration par Parties :**\n« Posons, pour tout $x \\in [a, b]$ :\n$$\\begin{cases} u(x) = \\dots & \\implies u\'(x) = \\dots \\\\ v\'(x) = \\dots & \\Leftarrow v(x) = \\dots \\end{cases}$$\nLes fonctions $u$ et $v$ sont dérivables à dérivées continues sur $[a, b]$. Par intégration par parties :\n$$\\int_a^b u(x)v\'(x)\\,\\mathrm{d}x = \\bigl[u(x)v(x)\\bigr]_a^b - \\int_a^b u\'(x)v(x)\\,\\mathrm{d}x = \\dots$$ »',
        pitfalls: [
          'Écrire que $\\int_a^b f(x)g(x)\\,\\mathrm{d}x = \\left(\\int_a^b f(x)\\,\\mathrm{d}x\\right)\\left(\\int_a^b g(x)\\,\\mathrm{d}x\\right)$ (ERREUR FATALE : l’intégrale est linéaire, PAS multiplicative!).',
          'Oublier le facteur $\\frac{1}{a}$ en primitivant $e^{ax}$ en $\\frac{1}{a}e^{ax}$ ou $\\cos(ax)$ en $\\frac{1}{a}\\sin(ax)$.',
          'Écrire $\\ln(u)$ comme primitive de $\\frac{u\'}{u}$ sans vérifier le signe de $u$ sur l’intervalle (si $u < 0$, la primitive est $\\ln(-u)$!).',
          'Dans un calcul d’aire, oublier de multiplier le résultat en unités d’aire par l’aire d’un rectangle unité ($\\|\\vec{\\imath}\\| \\times \\|\\vec{\\jmath}\\|$ en $\\text{cm}^2$) si le sujet le demande.'
        ],
        workedExample: {
          statement: 'Calculer les intégrales $I = \\int_1^e x \\ln(x)\\,\\mathrm{d}x$ et $J = \\int_0^1 \\frac{x}{x^2 + 1}\\,\\mathrm{d}x$.',
          solution: '1. **Calcul de $I$ par IPP (règle ALPES)** : **L**ogarithme prime sur **P**olynôme, donc on choisit $u(x) = \\ln x$ et $v\'(x) = x$. Pour tout $x \\in [1, e]$ :\n\n$$\\begin{cases} u(x) = \\ln x & \\implies u\'(x) = \\frac{1}{x} \\\\ v\'(x) = x & \\Leftarrow v(x) = \\frac{x^2}{2}. \\end{cases}$$\n\nLes fonctions $u$ et $v$ sont dérivables à dérivées continues sur $[1, e]$. Par intégration par parties :\n\n$$\\begin{aligned} I &= \\left[\\frac{x^2}{2}\\ln x\\right]_1^e - \\int_1^e \\frac{1}{x} \\cdot \\frac{x^2}{2}\\,\\mathrm{d}x = \\left(\\frac{e^2}{2} \\cdot 1 - 0\\right) - \\frac{1}{2}\\int_1^e x\\,\\mathrm{d}x \\\\ &= \\frac{e^2}{2} - \\frac{1}{2}\\left[\\frac{x^2}{2}\\right]_1^e = \\frac{e^2}{2} - \\frac{e^2 - 1}{4} = \\frac{e^2 + 1}{4}. \\end{aligned}$$\n\n*Garde-fou* : $x\\ln x \\ge 0$ sur $[1, e]$ et $\\frac{e^2 + 1}{4} \\approx 2{,}10 > 0$, cohérent!\n\n2. **Calcul de $J$ par primitive composée** : on pose $u(x) = x^2 + 1 > 0$ sur $[0, 1]$, d’où $u\'(x) = 2x$. Alors $\\frac{x}{x^2 + 1} = \\frac{1}{2}\\frac{u\'(x)}{u(x)}$, donc :\n\n$$J = \\left[\\frac{1}{2}\\ln(x^2 + 1)\\right]_0^1 = \\frac{1}{2}\\bigl(\\ln 2 - \\ln 1\\bigr) = \\frac{\\ln 2}{2}.$$'
        }
      },

      /* ===================================================================
         METH-7 : GÉOMÉTRIE DANS L'ESPACE — LES 8 RÉFLEXES DU BAC
         =================================================================== */
      {
        id: 'meth-7',
        category: 'Géométrie',
        levels: ['tle-spe'],
        title: 'Géométrie dans l’espace : les 8 réflexes qui résolvent 100 % des sujets de Bac',
        summary: 'Les huit techniques incontournables de géométrie vectorielle et analytique 3D (repère orthonormé, droites paramétriques, équations de plans, intersections, projeté orthogonal, distance et volume).',
        steps: [
          {
            title: 'Réflexe 1 — Lire/choisir un repère orthonormé (RON) et calculer les vecteurs',
            content: 'Dès qu’un cube, un pavé ou des coordonnées sont donnés, travailler dans le RON : $\\overrightarrow{AB}(x_B - x_A,\\; y_B - y_A,\\; z_B - z_A)$, norme $AB = \\sqrt{\\Delta x^2 + \\Delta y^2 + \\Delta z^2}$, produit scalaire $\\vec{u}\\cdot\\vec{v} = xx\' + yy\' + zz\'$.'
          },
          {
            title: 'Réflexe 2 — Vérifier alignement (colinéarité) et coplanarité (plan défini par 3 points)',
            content: 'Trois points $A, B, C$ définissent un plan $\\iff \\overrightarrow{AB}$ et $\\overrightarrow{AC}$ ne sont **pas colinéaires** (vérifier que leurs coordonnées ne sont pas proportionnelles!). Pour montrer que $\\vec{w}$ est coplanaire à $(\\vec{u}, \\vec{v})$ non colinéaires, résoudre $\\vec{w} = \\alpha \\vec{u} + \\beta \\vec{v}$.'
          },
          {
            title: 'Réflexe 3 — Écrire la représentation paramétrique d’une droite',
            content: 'La droite passant par $A(x_A, y_A, z_A)$ de vecteur directeur $\\vec{u}(a, b, c) \\neq \\vec{0}$ a pour représentation paramétrique : $\\begin{cases} x = x_A + a t \\\\ y = y_A + b t \\\\ z = z_A + c t \\end{cases}$ ($t \\in \\mathbb{R}$). **Toujours indiquer « $t \\in \\mathbb{R}$ »**!'
          },
          {
            title: 'Réflexe 4 — Trouver un vecteur normal et l’équation cartésienne d’un plan',
            content: 'Pour montrer que $\\vec{n}(a, b, c) \\neq \\vec{0}$ est normal à $(ABC)$, prouver qu’il est orthogonal à **deux vecteurs non colinéaires** du plan : $\\vec{n}\\cdot\\overrightarrow{AB} = 0$ ET $\\vec{n}\\cdot\\overrightarrow{AC} = 0$ (en précisant bien que $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ ne sont pas colinéaires!). Puis l’équation est $ax + by + cz + d = 0$, où $d$ se trouve en injectant les coordonnées de $A$.'
          },
          {
            title: 'Réflexe 5 — Intersection droite-plan et intersection de deux droites',
            content: '- **Droite $\\mathcal{D}$ $\\cap$ Plan $\\mathcal{P}$** : injecter les équations paramétriques $(x(t), y(t), z(t))$ dans $ax + by + cz + d = 0$, résoudre l’équation du 1er degré en $t$, puis reporter $t$ dans $\\mathcal{D}$.\n- **Droite $\\mathcal{D}_1$ $\\cap$ Droite $\\mathcal{D}_2$** : utiliser impérativement **deux paramètres DISTINCTS** $t$ et $s$! Résoudre le système de 3 équations à 2 inconnues (trouver $(t, s)$ avec 2 équations, puis **vérifier la 3e**!).'
          },
          {
            title: 'Réflexe 6 — Projeté orthogonal H d’un point A sur un plan P (ou une droite D)',
            content: '- **Sur un plan $\\mathcal{P}$ de normal $\\vec{n}$** : $H$ est l’intersection de $\\mathcal{P}$ avec la droite passant par $A$ et dirigée par $\\vec{n}$.\n- **Sur une droite $\\mathcal{D}(B; \\vec{u})$** : écrire $H(t) \\in \\mathcal{D}$ puis résoudre $\\overrightarrow{AH(t)} \\cdot \\vec{u} = 0$ pour trouver $t$.'
          },
          {
            title: 'Réflexe 7 — Distance point-plan et angle entre deux vecteurs',
            content: 'La distance de $A$ à $\\mathcal{P}$ est $AH$ (avec $H$ projeté orthogonal), ou directement $d(A, \\mathcal{P}) = \\frac{|a x_A + b y_A + c z_A + d|}{\\sqrt{a^2 + b^2 + c^2}}$. Pour un angle géométrique $\\widehat{BAC}$, utiliser $\\cos(\\widehat{BAC}) = \\frac{\\overrightarrow{AB}\\cdot\\overrightarrow{AC}}{AB \\times AC}$.'
          },
          {
            title: 'Réflexe 8 — Volume d’un tétraèdre ou d’une pyramide',
            content: 'Utiliser $\\mathcal{V} = \\frac{1}{3} \\times \\mathcal{B} \\times h$, où la hauteur $h = d(S, \\mathcal{P})$ est la distance du sommet $S$ au plan de la base $\\mathcal{P}$ (calculée au Réflexe 6/7!) et l’aire $\\mathcal{B}$ d’un triangle se calcule via $\\frac{1}{2}\\text{base} \\times \\text{hauteur}$ (ou $\\frac{1}{2} AB \\cdot AC \\sin\\widehat{BAC}$).'
          }
        ],
        template: '**Modèle 20/20 — Justifier qu’un vecteur $\\vec{n}$ est normal au plan $(ABC)$ et trouver son équation :**\n« 1. Calculons $\\overrightarrow{AB}(\\dots)$ et $\\overrightarrow{AC}(\\dots)$. Leurs coordonnées n’étant pas proportionnelles, ils ne sont pas colinéaires : ils dirigent donc le plan $(ABC)$.\n2. $\\vec{n}\\cdot\\overrightarrow{AB} = \\dots = 0$ et $\\vec{n}\\cdot\\overrightarrow{AC} = \\dots = 0$. Étant orthogonal à deux vecteurs non colinéaires de $(ABC)$, $\\vec{n}(a, b, c)$ est un vecteur normal à $(ABC)$.\n3. Le plan $(ABC)$ admet une équation cartésienne de la forme $ax + by + cz + d = 0$. Or $A \\in (ABC)$, donc $a x_A + b y_A + c z_A + d = 0$, d’où $d = \\dots$. »',
        pitfalls: [
          'Employer le **même paramètre $t$** pour deux droites $\\mathcal{D}_1$ et $\\mathcal{D}_2$ lorsqu’on cherche leur intersection (erreur classique qui fait rater le point d’intersection!).',
          'Oublier de préciser que les deux vecteurs $\\overrightarrow{AB}$ et $\\overrightarrow{AC}$ sont **non colinéaires** quand on montre que $\\vec{n}$ est normal au plan $(ABC)$.',
          'Confondre droite perpendiculaire à un plan ($\\vec{u}$ **colinéaire** à $\\vec{n}$) et droite parallèle à un plan ($\\vec{u}$ **orthogonal** à $\\vec{n}$, soit $\\vec{u}\\cdot\\vec{n} = 0$).',
          'Dans une distance point-plan, oublier les **valeurs absolues** au numérateur ou le carré des coordonnées au dénominateur.'
        ],
        workedExample: {
          statement: 'Dans un repère orthonormé, on donne le plan $\\mathcal{P} : 2x - y + 2z - 4 = 0$ et le point $A(3; 1; 4)$. Déterminer les coordonnées du projeté orthogonal $H$ de $A$ sur $\\mathcal{P}$, puis la distance de $A$ à $\\mathcal{P}$.',
          solution: '1. Un vecteur normal au plan $\\mathcal{P}$ est $\\vec{n}(2; -1; 2)$. La droite $\\Delta$ passant par $A(3; 1; 4)$ et orthogonale à $\\mathcal{P}$ est dirigée par $\\vec{n}$ ; elle admet donc pour représentation paramétrique :\n\n$$\\begin{cases} x = 3 + 2t \\\\ y = 1 - t \\\\ z = 4 + 2t \\end{cases} \\qquad (t \\in \\mathbb{R}).$$\n\n2. Le projeté orthogonal $H$ est l’unique point d’intersection de $\\Delta$ et $\\mathcal{P}$. Ses coordonnées vérifient donc :\n\n$$2(3 + 2t) - (1 - t) + 2(4 + 2t) - 4 = 0 \\iff 9t + 9 = 0 \\iff t = -1.$$\n\nEn reportant $t = -1$ dans $\\Delta$, on obtient **$H(1; 2; 2)$**.\n*Vérification* : $2(1) - 2 + 2(2) - 4 = 0$ (donc $H \\in \\mathcal{P}$) et $\\overrightarrow{AH}(-2; 1; -2) = -\\vec{n}$ (bien orthogonal à $\\mathcal{P}$!).\n\n3. La distance de $A$ à $\\mathcal{P}$ vaut :\n\n$$d(A, \\mathcal{P}) = AH = \\sqrt{(-2)^2 + 1^2 + (-2)^2} = \\sqrt{9} = 3.$$\n\n*Garde-fou* : par la formule directe, $\\frac{|2(3) - 1 + 2(4) - 4|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{9}{3} = 3$.'
        }
      },

      /* ===================================================================
         METH-8 : ARITHMÉTIQUE & ÉQUATIONS DIOPHANTIENNES
         =================================================================== */
      {
        id: 'meth-8',
        category: 'Arithmétique & Expertes',
        levels: ['tle-exp'],
        title: 'Arithmétique & Équations diophantiennes : Bézout, Gauss et congruences sans erreur',
        summary: 'Sélectionner l’outil arithmétique adapté (combinaison linéaire, congruences, Euclide étendu, Bézout, Gauss, Fermat) et rédiger une équation diophantienne $ax + by = c$ sans aucun angle mort.',
        steps: [
          {
            title: '1. Choisir le bon outil selon la question posée',
            content: '- **Divisibilité dépendant de $n$** ($\\operatorname{PGCD}(an+b, cn+d)$) $\\to$ **combinaison linéaire** pour éliminer $n$ ($d \\mid c(an+b) - a(cn+d) = cb - ad$).\n- **Reste d’une grande puissance $a^k \\pmod n$** $\\to$ réduire $a \\pmod n$, chercher une période $a^T \\equiv \\pm 1 \\pmod n$ (ou appliquer **Fermat** si $n = p$ est premier et $p \\nmid a$!).\n- **Montrer qu’une équation n’a pas de solution entière** $\\to$ réduire modulo $3, 4, 5, 7$ ou $8$ et dresser un tableau de congruences.'
          },
          {
            title: '2. Résolution de ax + by = c : condition d’existence et simplification',
            content: 'Calculer $d = \\operatorname{PGCD}(a, b)$ par l’algorithme d’Euclide. Si $d \\nmid c$, aucune solution. Si $d \\mid c$, diviser toute l’équation par $d$ pour se ramener à $a\'x + b\'y = c\'$ avec **$\\operatorname{PGCD}(a\', b\') = 1$**.'
          },
          {
            title: '3. Trouver une solution particulière (x₀, y₀)',
            content: 'Chercher d’abord une solution évidente (ou utiliser la remontée de l’algorithme d’Euclide étendu sur $(a\', b\')$ pour obtenir $a\'u + b\'v = 1$, puis multiplier par $c\'$ : $x_0 = c\'u$, $y_0 = c\'v$). **Toujours vérifier numériquement** que $a\'x_0 + b\'y_0 = c\'$ avant de poursuivre!'
          },
          {
            title: '4. Soustraction et application rigoureuse du théorème de Gauss',
            content: 'Soustraire $a\'x_0 + b\'y_0 = c\'$ de $a\'x + b\'y = c\'$ : on obtient $a\'(x - x_0) = b\'(y_0 - y)$. Écrire explicitement : « $b\'$ divise $a\'(x - x_0)$ et **$\\operatorname{PGCD}(a\', b\') = 1$**, donc d’après le **théorème de Gauss**, $b\'$ divise $x - x_0$ ». En déduire $x = x_0 + b\'k$ puis $y = y_0 - a\'k$ ($k \\in \\mathbb{Z}$).'
          },
          {
            title: '5. Réciproque (synthèse) obligatoire et filtrage des contraintes',
            content: 'Vérifier par substitution que tout couple $(x_0 + b\'k,\\; y_0 - a\'k)$ ($k \\in \\mathbb{Z}$) est bien solution! Si l’énoncé impose en plus $x \\in \\mathbb{N}$ ou $0 \\le x < 100$, encadrer alors l’entier $k$.'
          }
        ],
        template: '**Modèle 20/20 — Résolution de $a\'x + b\'y = c\'$ (avec $\\operatorname{PGCD}(a\', b\') = 1$) :**\n« 1. Le couple $(x_0, y_0)$ est solution particulière car $a\'x_0 + b\'y_0 = c\'$.\n2. *Sens direct.* Soit $(x, y) \\in \\mathbb{Z}^2$ solution. Par différence, $a\'(x - x_0) = b\'(y_0 - y)$. Ainsi $b\'$ divise $a\'(x - x_0)$. Or $\\operatorname{PGCD}(a\', b\') = 1$ : d’après le théorème de Gauss, $b\' \\mid (x - x_0)$, donc il existe $k \\in \\mathbb{Z}$ tel que $x = x_0 + b\'k$. En reportant et divisant par $b\' \\neq 0$, il vient $y = y_0 - a\'k$.\n3. *Réciproque.* Réciproquement, pour tout $k \\in \\mathbb{Z}$, $a\'(x_0 + b\'k) + b\'(y_0 - a\'k) = a\'x_0 + b\'y_0 = c\'$.\n4. *Conclusion.* $\\mathcal{S} = \\{(x_0 + b\'k,\\; y_0 - a\'k) \\;:\\; k \\in \\mathbb{Z}\\}$. »',
        pitfalls: [
          'Appliquer le théorème de Gauss sans avoir divisé par $d = \\operatorname{PGCD}(a, b)$ ou sans avoir mentionné la coprimalité!',
          'Oublier la réciproque dans la résolution d’une équation diophantienne (perte systématique de points).',
          'Diviser une congruence $ca \\equiv cb \\pmod n$ par $c$ sans vérifier $\\operatorname{PGCD}(c, n) = 1$.',
          'Réduire un exposant modulo $p$ au lieu de modulo $p - 1$ dans le petit théorème de Fermat.'
        ],
        workedExample: {
          statement: 'Résoudre dans $\\mathbb{Z}^2$ l’équation $(E) : 15x + 11y = 2$.',
          solution: '1. **Algorithme d’Euclide** : $15 = 11 \\times 1 + 4$, $11 = 4 \\times 2 + 3$, $4 = 3 \\times 1 + 1$, $3 = 1 \\times 3 + 0$. Donc $\\operatorname{PGCD}(15, 11) = 1$.\n\n2. **Remontée (Bézout)** : $1 = 4 - 3 = 4 - (11 - 2 \\times 4) = 3 \\times 4 - 11 = 3(15 - 11) - 11 = 3 \\times 15 - 4 \\times 11$. En multipliant par $2$ : $15 \\times 6 + 11 \\times (-8) = 2$. Le couple $(6, -8)$ est solution particulière.\n\n3. **Analyse (Gauss)** : soit $(x, y) \\in \\mathbb{Z}^2$ solution de $(E)$. Par différence avec $15(6) + 11(-8) = 2$ :\n\n$$15(x - 6) = -11(y + 8).$$\n\nAinsi $11$ divise $15(x - 6)$. Comme $\\operatorname{PGCD}(11, 15) = 1$, d’après le **théorème de Gauss**, $11$ divise $x - 6$ : il existe $k \\in \\mathbb{Z}$ tel que $x = 6 + 11k$. En remplaçant : $15 \\times 11k = -11(y + 8)$, d’où après division par $11 \\neq 0$ : $y = -8 - 15k$.\n\n4. **Réciproque** : pour tout $k \\in \\mathbb{Z}$, $15(6 + 11k) + 11(-8 - 15k) = 90 - 88 + (165 - 165)k = 2$.\n\n**Conclusion** : $\\mathcal{S} = \\{(6 + 11k,\\; -8 - 15k) \\;:\\; k \\in \\mathbb{Z}\\}$.'
        }
      },

      /* ===================================================================
         METH-9 : RÉDACTION MODÈLE AU BREVET (DNB)
         =================================================================== */
      {
        id: 'meth-9',
        category: 'Examens (Brevet & Bac)',
        levels: ['6e', '5e', '4e', '3e'],
        title: 'Rédaction modèle au Brevet (Pythagore, Thalès, trigonométrie, fonctions, Scratch)',
        summary: 'Les formulations exactes attendues par les correcteurs du Diplôme National du Brevet (100/100) pour chaque grand classique de 3e : Pythagore, Thalès, trigonométrie, fonctions et Scratch.',
        steps: [
          {
            title: '1. La structure universelle en géométrie : « Je sais que / Or / Donc »',
            content: 'Pour toute démonstration au collège, citer : (1) les **données/hypothèses** de la figure (« Dans le triangle $ABC$ rectangle en $A$... »), (2) le **nom exact du théorème** utilisé (direct, réciproque ou contraposée!), (3) la **conclusion** avec l’unité et l’arrondi demandé.'
          },
          {
            title: '2. Théorème de Pythagore (direct vs réciproque / contraposée)',
            content: '- **Direct** (calculer une longueur) : citer « le triangle $ABC$ est rectangle en $A$ », écrire l’égalité avec l’hypoténuse seule d’un côté ($BC^2 = AB^2 + AC^2$), puis conclure avec $\\sqrt{\\phantom{x}}$ (positif car c’est une longueur!).\n- **Réciproque / Contraposée** (tester si un triangle est rectangle) : repérer le plus grand côté $[BC]$, puis calculer **SÉPARÉMENT** $BC^2$ d’une part et $AB^2 + AC^2$ d’autre part! Ne JAMAIS écrire $BC^2 = AB^2 + AC^2$ avant la comparaison!'
          },
          {
            title: '3. Théorème de Thalès (direct vs réciproque)',
            content: '- **Direct** : citer impérativement les **deux hypothèses** : alignement des points (ou deux droites sécantes en $A$) **ET** parallélisme $(MN) \\parallel (BC)$.\n- **Réciproque** : calculer **SÉPARÉMENT** deux quotients (en fractions exactes, pas en arrondis!), constater leur égalité, **ET citer l’ordre d’alignement des points** (« Les points $A, M, B$ et $A, N, C$ sont alignés dans le même ordre »)!'
          },
          {
            title: '4. Trigonométrie dans le triangle rectangle (SOHCAHTOA)',
            content: 'Toujours commencer par « Dans le triangle $ABC$ rectangle en $A$ », nommer la relation ($\\cos$, $\\sin$ ou $\\tan$) avec les noms de segments avant de passer aux nombres, et vérifier que la calculatrice est en mode **DEGRÉS**!'
          },
          {
            title: '5. Fonctions, pourcentages et Scratch au Brevet',
            content: '- Ne pas confondre **image** (on remplace $x$ par le nombre : $f(3)$) et **antécédent** (on résout l’équation $f(x) = y$).\n- Augmentation de $t\\,\\%$ : multiplier par $1 + \\frac{t}{100}$ ; baisse de $t\\,\\%$ : multiplier par $1 - \\frac{t}{100}$.\n- En **Scratch** : suivre pas à pas les variables dans un tableau, et retenir que pour tracer un polygone régulier à $n$ côtés, le lutin tourne de l’**angle extérieur** $\\frac{360^\\circ}{n}$ (et non de l’angle intérieur!).'
          }
        ],
        template: '**Modèle 100/100 — Réciproque de Pythagore :**\n« Dans le triangle $ABC$, le côté le plus long est $[BC]$. Calculons séparément :\n- D’une part, $BC^2 = \\dots^2 = \\dots$.\n- D’autre part, $AB^2 + AC^2 = \\dots^2 + \\dots^2 = \\dots$.\nOn constate que $BC^2 = AB^2 + AC^2$. D’après la réciproque du théorème de Pythagore, le triangle $ABC$ est rectangle en $A$. »\n\n**Modèle 100/100 — Réciproque de Thalès :**\n« Calculons séparément $\\frac{AM}{AB} = \\dots$ et $\\frac{AN}{AC} = \\dots$. On constate que $\\frac{AM}{AB} = \\frac{AN}{AC}$. De plus, les points $A, M, B$ et $A, N, C$ sont alignés dans le même ordre. D’après la réciproque du théorème de Thalès, les droites $(MN)$ et $(BC)$ sont parallèles. »',
        pitfalls: [
          'Utiliser des valeurs approchées décimales (ex. $0{,}33$) au lieu de fractions exactes (ou produits en croix) dans la réciproque de Thalès : le jury sanctionne car deux nombres différents peuvent avoir le même arrondi!',
          'Oublier la phrase « les points sont alignés **dans le même ordre** » dans la réciproque de Thalès.',
          'Calculer $\\cos$ ou $\\sin$ sans vérifier que le triangle est rectangle, ou trouver $\\cos(\\alpha) > 1$ (impossible!).',
          'En Scratch, confondre « tourner de $60^\\circ$ » et « s’orienter à $60^\\circ$ », ou faire tourner le lutin de $60^\\circ$ au lieu de $120^\\circ$ pour tracer un triangle équilatéral!'
        ],
        workedExample: {
          statement: 'Soit $ABC$ un triangle tel que $AB = 6\\text{ cm}$, $AC = 8\\text{ cm}$ et $BC = 10\\text{ cm}$.\n1. Démontrer que le triangle $ABC$ est rectangle en $A$.\n2. Calculer la mesure de l’angle $\\widehat{ABC}$ arrondie au degré près.',
          solution: '1. Dans le triangle $ABC$, le côté le plus long est $[BC]$. Calculons séparément :\n- D’une part : $BC^2 = 10^2 = 100$.\n- D’autre part : $AB^2 + AC^2 = 6^2 + 8^2 = 36 + 64 = 100$.\nOn constate que $BC^2 = AB^2 + AC^2$. D’après la **réciproque du théorème de Pythagore**, le triangle $ABC$ est **rectangle en $A$**.\n\n2. Dans le triangle $ABC$ rectangle en $A$, on connaît le côté adjacent $AB = 6\\text{ cm}$ et l’hypoténuse $BC = 10\\text{ cm}$ :\n\n$$\\cos\\bigl(\\widehat{ABC}\\bigr) = \\frac{AB}{BC} = \\frac{6}{10} = 0{,}6.$$\n\nÀ la calculatrice (en mode degrés), $\\widehat{ABC} = \\arccos(0{,}6) \\approx 53{,}13^\\circ$, soit **$\\widehat{ABC} \\approx 53^\\circ$** au degré près.'
        }
      },

      /* ===================================================================
         METH-10 : MÉMENTO ALGORITHMIQUE PYTHON & SCRATCH
         =================================================================== */
      {
        id: 'meth-10',
        category: 'Algorithmique & Programmation',
        levels: ['3e', '2de', '1re', 'tle-spe', 'tle-comp', 'tle-exp'],
        title: 'Mémento Algorithmique Python (Lycée) & Scratch (Collège) pour le Brevet et le Bac',
        summary: 'Lire, tracer, compléter et écrire sans erreur les algorithmes standards d’examen : recherche de seuil (boucle `while`), dichotomie, méthode des rectangles, Monte-Carlo, arithmétique Python et géométrie Scratch.',
        steps: [
          {
            title: '1. Dresser un tableau de trace (suivi pas à pas)',
            content: 'Pour savoir ce que renvoie un script, construisez un tableau avec une colonne par variable (y compris le compteur `n` ou `i`) et une ligne par tour de boucle. Attention à l’**ordre des affectations** : en Python, `a = b` puis `b = a` écrase `a` avant de le copier, tandis que `a, b = b, a` échange simultanément!'
          },
          {
            title: '2. Boucle for vs boucle while (piège absolu du seuil!)',
            content: '- **`for k in range(a, b):`** fait parcourir à `k` tous les entiers de `a` à **`b - 1`** inclus (`range(n)` effectue exactement $n$ tours : $0, 1, \\dots, n-1$).\n- **`while condition:`** (recherche de seuil d’une suite) : on continue **TANT QUE** l’objectif n’est PAS atteint! La condition du `while` est donc la **NÉGATION** du critère d’arrêt : pour trouver le plus petit $n$ tel que $u_n \\le 450$, écrire `while u > 450:`!'
          },
          {
            title: '3. Algorithmes classiques du Bac Spécialité & Expertes',
            content: '- **Dichotomie** (encadrer $\\alpha$ solution de $f(x) = 0$ sur $[a, b]$ à $10^{-p}$ près) : tant que `b - a > 10**(-p)`, poser `m = (a + b) / 2` ; si `f(a) * f(m) <= 0`, poser `b = m`, sinon `a = m`.\n- **Rectangles** (approcher $\\int_a^b f(t)\\,\\mathrm{d}t$ avec $n$ subdivisions) : pas `h = (b - a) / n`, sommer `h * f(a + k * h)` pour `k` dans `range(n)`.\n- **Arithmétique** : quotient euclidien `a // b`, reste `a % b` (test de divisibilité `a % b == 0`), puissance modulaire `pow(a, k, n)`.'
          },
          {
            title: '4. Spécificités Scratch au Brevet (Collège)',
            content: '- Distinguer **variable** (valeur stockée, modifiée par `mettre x à ...` ou `ajouter ... à x`) et **boucle** (`répéter n fois`).\n- **Orientation du lutin** : $90^\\circ$ = droite (Est), $0^\\circ$ = haut (Nord), $-90^\\circ$ = gauche, $180^\\circ$ = bas. Pour tourner à un sommet d’angle intérieur $\\alpha$, le lutin tourne de **$180^\\circ - \\alpha$**!'
          }
        ],
        template: '**Modèle Python — Recherche de seuil pour une suite récurrente :**\n\n```python\ndef seuil(S):\n    n = 0\n    u = u0\n    while u > S:  # Négation du critère d’arrêt u <= S\n        u = f(u)\n        n = n + 1\n    return n\n```\n\n**Modèle Python — Dichotomie sur $[a, b]$ (précision `eps`) :**\n\n```python\ndef dichotomie(a, b, eps):\n    while b - a > eps:\n        m = (a + b) / 2\n        if f(a) * f(m) <= 0:\n            b = m\n        else:\n            a = m\n    return a, b\n```',
        pitfalls: [
          'Inverser le sens de l’inégalité dans un `while` (écrire `while u <= 450:` au lieu de `while u > 450:`, ce qui fait 0 tour ou une boucle infinie!).',
          'Croire que `range(1, n)` va jusqu’à `n` inclus (il s’arrête à `n - 1` ; pour aller jusqu’à `n`, écrire `range(1, n + 1)`!).',
          'Confondre `=` (affectation) et `==` (test d’égalité), ou oublier l’indentation dans une boucle/fonction Python.',
          'En Python, utiliser `/` (division flottante) au lieu de `//` (division euclidienne entière) en arithmétique.'
        ],
        workedExample: {
          statement: 'On considère la suite définie par $u_0 = 1000$ et $u_{n+1} = 0{,}85 u_n + 60$ (qui décroît vers $400$). Écrire en Python une fonction `seuil()` renvoyant le plus petit entier $n$ tel que $u_n \\le 450$, tracer les 3 premières itérations et déterminer la valeur renvoyée.',
          solution: 'On cherche le premier rang $n$ tel que $u_n \\le 450$. La boucle doit donc continuer **tant que $u > 450$** :\n\n```python\ndef seuil():\n    n = 0\n    u = 1000\n    while u > 450:\n        u = 0.85 * u + 60\n        n = n + 1\n    return n\n```\n\n**Tableau de trace (3 premiers tours)** :\n- Initialisation : $n = 0$, $u = 1000 > 450$ (on entre dans la boucle).\n- Tour 1 : $u = 0{,}85 \\times 1000 + 60 = 910$, $n = 1$.\n- Tour 2 : $u = 0{,}85 \\times 910 + 60 = 833{,}5$, $n = 2$.\n- Tour 3 : $u = 0{,}85 \\times 833{,}5 + 60 = 768{,}475$, $n = 3$.\n\n**Valeur exacte renvoyée** : en posant $v_n = u_n - 400$, on a $v_{n+1} = 0{,}85 v_n$ et $v_0 = 600$, donc $u_n = 400 + 600 \\times 0{,}85^n$. Or :\n\n$$u_n \\le 450 \\iff 0{,}85^n \\le \\frac{50}{600} = \\frac{1}{12} \\iff n \\ge \\frac{\\ln(1/12)}{\\ln(0{,}85)} \\approx 15{,}29$$\n\n(le sens de l’inégalité s’inverse car $\\ln(0{,}85) < 0$!). La fonction `seuil()` renvoie donc **$16$**.'
        }
      }
    ],
    formulas: [
      /* ===================================================================
         FORM-1 : COLLÈGE — GÉOMÉTRIE, AIRES, VOLUMES & TRIGONOMÉTRIE
         =================================================================== */
      {
        id: 'form-1',
        title: 'Collège : Géométrie, Aires, Volumes & Trigonométrie',
        levelGroup: 'Collège (6e–3e)',
        rows: [
          { expr: 'Aire d’un triangle ($\\mathcal{A}$)', result: '$\\mathcal{A} = \\frac{b \\times h}{2}$', domain: '$b, h > 0$', note: 'Base $b$ et hauteur relative $h$' },
          { expr: 'Aire d’un parallélogramme ($\\mathcal{A}$)', result: '$\\mathcal{A} = b \\times h$', domain: '$b, h > 0$', note: 'Cas particulier : rectangle $L \\times \\ell$' },
          { expr: 'Aire d’un trapèze ($\\mathcal{A}$)', result: '$\\mathcal{A} = \\frac{(B + b) \\times h}{2}$', domain: '$B, b, h > 0$', note: 'Grande base $B$, petite base $b$, hauteur $h$' },
          { expr: 'Périmètre et aire d’un disque ($R$)', result: '$\\mathcal{P} = 2\\pi R, \\quad \\mathcal{A} = \\pi R^2$', domain: '$R > 0$', note: 'Ne jamais confondre $2\\pi R$ et $\\pi R^2$' },
          { expr: 'Volume d’un prisme droit ou cylindre ($\\mathcal{V}$)', result: '$\\mathcal{V} = \\mathcal{B} \\times h$', domain: '$\\mathcal{B}, h > 0$', note: 'Cylindre : $\\mathcal{V} = \\pi R^2 h$ ; pavé : $L \\times \\ell \\times h$' },
          { expr: 'Volume d’une pyramide ou d’un cône ($\\mathcal{V}$)', result: '$\\mathcal{V} = \\frac{1}{3} \\mathcal{B} \\times h$', domain: '$\\mathcal{B}, h > 0$', note: 'Cône de révolution : $\\mathcal{V} = \\frac{1}{3}\\pi R^2 h$' },
          { expr: 'Aire de la sphère et volume de la boule ($R$)', result: '$\\mathcal{A} = 4\\pi R^2, \\quad \\mathcal{V} = \\frac{4}{3}\\pi R^3$', domain: '$R > 0$', note: 'Attention aux exposants : $R^2$ (aire) vs $R^3$ (volume)' },
          { expr: 'Théorème de Pythagore ($ABC$)', result: '$BC^2 = AB^2 + AC^2$', domain: '$ABC$ rectangle en $A$', note: 'Réciproque : calculer $BC^2$ et $AB^2 + AC^2$ séparément' },
          { expr: 'Théorème de Thalès ($(MN) \\parallel (BC)$)', result: '$\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$', domain: '$(MN) \\parallel (BC)$', note: 'Configuration classique ou papillon ; réciproque exige l’ordre des points' },
          { expr: 'Trigonométrie SOHCAHTOA ($\\alpha$)', result: '$\\cos\\alpha = \\frac{\\text{Adj}}{\\text{Hyp}},\\; \\sin\\alpha = \\frac{\\text{Opp}}{\\text{Hyp}},\\; \\tan\\alpha = \\frac{\\text{Opp}}{\\text{Adj}}$', domain: '$\\alpha \\in ]0^\\circ, 90^\\circ[$', note: 'Dans un triangle rectangle ; $\\cos^2\\alpha + \\sin^2\\alpha = 1$ et $\\tan\\alpha = \\frac{\\sin\\alpha}{\\cos\\alpha}$' },
          { expr: 'Agrandissement / Réduction de rapport $k$', result: '$L\' = kL,\\; \\mathcal{A}\' = k^2\\mathcal{A},\\; \\mathcal{V}\' = k^3\\mathcal{V}$', domain: '$k > 0$', note: 'Les mesures d’angles sont conservées' },
          { expr: 'Coefficient multiplicateur ($\\pm t\\,\\%$)', result: '$CM = 1 + \\frac{t}{100}$ ou $1 - \\frac{t}{100}$', domain: '$t \\in \\mathbb{R}_+$', note: 'Évolutions successives : multiplier les coefficients multiplicateurs!' }
        ]
      },

      /* ===================================================================
         FORM-2 : ALGÈBRE — IDENTITÉS, PUISSANCES, RACINES & SECOND DEGRÉ
         =================================================================== */
      {
        id: 'form-2',
        title: 'Algèbre : Identités remarquables, Puissances, Racines & Second degré',
        levelGroup: 'Collège & Lycée (4e–Tle)',
        rows: [
          { expr: 'Identités de degré $2$', result: '$(a \\pm b)^2 = a^2 \\pm 2ab + b^2, \\quad a^2 - b^2 = (a - b)(a + b)$', domain: '$a, b \\in \\mathbb{C}$', note: 'Toujours traquer $a^2 - b^2$ pour factoriser!' },
          { expr: 'Identités de degré $3$ et degré $n$', result: '$(a+b)^3 = a^3+3a^2b+3ab^2+b^3, \\quad a^n - b^n = (a - b)\\sum_{k=0}^{n-1} a^{n-1-k}b^k$', domain: '$a, b \\in \\mathbb{C},\\; n \\ge 1$', note: 'Cas $n = 3$ : $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ et $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$' },
          { expr: 'Binôme de Newton $(a + b)^n$', result: '$(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^k b^{n-k}$', domain: '$a, b \\in \\mathbb{C},\\; n \\in \\mathbb{N}$', note: 'Valable aussi pour deux matrices carrées qui commutent ($AB = BA$)' },
          { expr: 'Règles sur les puissances ($a^m, a^n$)', result: '$a^m a^n = a^{m+n}, \\; \\frac{a^m}{a^n} = a^{m-n}, \\; (a^m)^n = a^{mn}, \\; a^{-n} = \\frac{1}{a^n}$', domain: '$a \\neq 0,\\; m, n \\in \\mathbb{Z}$', note: 'Piège : $(a + b)^n \\neq a^n + b^n$!' },
          { expr: 'Racines carrées et valeur absolue ($\\sqrt{x^2}$)', result: '$\\sqrt{ab} = \\sqrt{a}\\sqrt{b}, \\quad \\sqrt{\\frac{a}{b}} = \\frac{\\sqrt{a}}{\\sqrt{b}}, \\quad \\sqrt{x^2} = |x|$', domain: '$a \\ge 0,\\; b > 0,\\; x \\in \\mathbb{R}$', note: 'Attention : $\\sqrt{a + b} \\neq \\sqrt{a} + \\sqrt{b}$ et $\\sqrt{x^2} = |x|$ (pas $x$!)' },
          { expr: 'Forme canonique de $ax^2 + bx + c$', result: '$ax^2 + bx + c = a(x - \\alpha)^2 + \\beta$', domain: '$a \\neq 0$', note: '$\\alpha = -\\frac{b}{2a}$, $\\beta = f(\\alpha) = -\\frac{\\Delta}{4a}$, $\\Delta = b^2 - 4ac$' },
          { expr: 'Racines de $az^2 + bz + c = 0$ ($a, b, c \\in \\mathbb{R}$)', result: '$\\Delta > 0 : \\frac{-b \\pm \\sqrt{\\Delta}}{2a} \\;;\\; \\Delta = 0 : -\\frac{b}{2a} \\;;\\; \\Delta < 0 : \\frac{-b \\pm i\\sqrt{-\\Delta}}{2a}$', domain: '$a \\in \\mathbb{R}^*$', note: 'Somme $x_1 + x_2 = -\\frac{b}{a}$, produit $x_1 x_2 = \\frac{c}{a}$ ; signe de $a$ hors des racines réelles' },
          { expr: 'Somme des entiers $\\sum k$ et des carrés $\\sum k^2$', result: '$\\sum_{k=1}^{n} k = \\frac{n(n+1)}{2}, \\quad \\sum_{k=1}^{n} k^2 = \\frac{n(n+1)(2n+1)}{6}$', domain: '$n \\in \\mathbb{N}^*$', note: 'Somme arithmétique : $\\text{nb termes} \\times \\frac{\\text{1er} + \\text{dernier}}{2}$' },
          { expr: 'Somme géométrique $\\sum_{k=0}^{n} q^k$', result: '$\\sum_{k=0}^{n} q^k = \\frac{1 - q^{n+1}}{1 - q}$', domain: '$q \\in \\mathbb{C} \\setminus \\{1\\}$', note: 'Si $q = 1$, la somme vaut $n + 1$ (toujours traiter le cas $q = 1$ à part!)' }
        ]
      },

      /* ===================================================================
         FORM-3 : ANALYSE — LIMITES REMARQUABLES & CROISSANCES COMPARÉES
         =================================================================== */
      {
        id: 'form-3',
        title: 'Analyse : Limites remarquables & Croissances comparées',
        levelGroup: 'Lycée (1re–Tle)',
        rows: [
          { expr: 'Suite géométrique $(q^n)$', result: '$+\\infty$ ($q>1$) ; $1$ ($q=1$) ; $0$ ($|q|<1$) ; pas de limite ($q \\le -1$)', domain: '$q \\in \\mathbb{R}$', note: 'Réflexe fondamental sur les suites explicites' },
          { expr: 'Croissance comparée $e^x / x^n$ en $+\\infty$', result: '$\\lim_{x \\to +\\infty} \\frac{e^x}{x^n} = +\\infty$', domain: '$n \\in \\mathbb{N}^*$', note: 'L’exponentielle l’emporte sur toute puissance en $+\\infty$' },
          { expr: 'Croissance comparée $x^n e^x$ en $-\\infty$', result: '$\\lim_{x \\to -\\infty} x^n e^x = 0$', domain: '$n \\in \\mathbb{N}^*$', note: 'En particulier $\\lim_{x \\to -\\infty} x e^x = 0$ et $\\lim_{x \\to +\\infty} x^n e^{-x} = 0$' },
          { expr: 'Croissance comparée $\\ln(x) / x^n$ en $+\\infty$', result: '$\\lim_{x \\to +\\infty} \\frac{\\ln x}{x^n} = 0$', domain: '$n \\in \\mathbb{N}^*$', note: 'Toute puissance (même $\\sqrt{x}$) l’emporte sur le logarithme en $+\\infty$' },
          { expr: 'Croissance comparée $x^n \\ln(x)$ en $0^+$', result: '$\\lim_{x \\to 0^+} x^n \\ln x = 0$', domain: '$n \\in \\mathbb{N}^*$', note: 'S’obtient par changement de variable $X = \\frac{1}{x} \\to +\\infty$' },
          { expr: 'Taux d’accroissement de $\\exp$ en $0$', result: '$\\lim_{x \\to 0} \\frac{e^x - 1}{x} = 1$', domain: '$x \\neq 0$', note: 'Nombre dérivé de $x \\mapsto e^x$ en $0$' },
          { expr: 'Taux d’accroissement de $\\ln$ en $1$', result: '$\\lim_{x \\to 0} \\frac{\\ln(1 + x)}{x} = 1$', domain: '$x > -1,\\; x \\neq 0$', note: 'Nombre dérivé de $x \\mapsto \\ln(1 + x)$ en $0$' },
          { expr: 'Limites trigonométriques en $0$', result: '$\\lim_{x \\to 0} \\frac{\\sin x}{x} = 1, \\qquad \\lim_{x \\to 0} \\frac{1 - \\cos x}{x^2} = \\frac{1}{2}$', domain: '$x \\neq 0$', note: 'En radians uniquement! ($\\frac{\\cos x - 1}{x} \\to 0$)' },
          { expr: 'Les $4$ formes indéterminées (FI)', result: '$\\infty - \\infty, \\quad 0 \\times \\infty, \\quad \\frac{\\infty}{\\infty}, \\quad \\frac{0}{0}$', domain: 'Calcul de limites ($\\lim$)', note: 'Leviers : factorisation du dominant, conjugué, taux d’accroissement, croissances comparées' }
        ]
      },

      /* ===================================================================
         FORM-4 : ANALYSE — TABLEAU COMPLET DES DÉRIVÉES
         =================================================================== */
      {
        id: 'form-4',
        title: 'Analyse : Tableau complet des Dérivées (usuelles & composées)',
        levelGroup: 'Lycée (1re–Tle)',
        rows: [
          { expr: '$f(x) = k$ (constante) ; $f(x) = x$', result: '$f\'(x) = 0$ ; $f\'(x) = 1$', domain: '$\\mathbb{R}$', note: 'Dérivée d’une fonction affine $ax + b$ : $a$' },
          { expr: '$f(x) = x^n$ ($n \\in \\mathbb{Z}^*$)', result: '$f\'(x) = n x^{n-1}$', domain: '$\\mathbb{R}$ ($n > 0$) ; $\\mathbb{R}^*$ ($n < 0$)', note: 'Cas clé : $\\left(\\frac{1}{x}\\right)\' = -\\frac{1}{x^2}$' },
          { expr: '$f(x) = \\sqrt{x}$', result: '$f\'(x) = \\frac{1}{2\\sqrt{x}}$', domain: '$]0, +\\infty[$', note: 'Continue en $0$, mais NON dérivable en $0$ (tangente verticale)!' },
          { expr: '$f(x) = e^x$ ; $f(x) = \\ln(x)$', result: '$f\'(x) = e^x$ ; $f\'(x) = \\frac{1}{x}$', domain: '$\\mathbb{R}$ ; $]0, +\\infty[$', note: 'Base de toute l’analyse de Terminale' },
          { expr: '$f(x) = \\cos(x)$ ; $f(x) = \\sin(x)$', result: '$f\'(x) = -\\sin(x)$ ; $f\'(x) = \\cos(x)$', domain: '$\\mathbb{R}$', note: 'Pour $\\tan x$ : $(\\tan x)\' = 1 + \\tan^2 x = \\frac{1}{\\cos^2 x}$' },
          { expr: 'Produit $u v$ et quotient $\\frac{u}{v}$', result: '$(uv)\' = u\'v + uv\', \\quad \\left(\\frac{u}{v}\\right)\' = \\frac{u\'v - uv\'}{v^2}$', domain: '$v(x) \\neq 0$', note: 'Cas particulier : $\\left(\\frac{1}{v}\\right)\' = -\\frac{v\'}{v^2}$' },
          { expr: 'Composée générale $v \\circ u$', result: '$(v \\circ u)\'(x) = u\'(x) \\cdot v\'\\bigl(u(x)\\bigr)$', domain: '$u$ dérivable, $v$ dérivable sur $u(I)$', note: 'Cas affine : $\\bigl(f(ax + b)\\bigr)\' = a f\'(ax + b)$' },
          { expr: 'Composées usuelles $u^n$, $\\sqrt{u}$, $e^u$, $\\ln(u)$', result: '$(u^n)\' = n u\' u^{n-1},\\; (\\sqrt{u})\' = \\frac{u\'}{2\\sqrt{u}},\\; (e^u)\' = u\'e^u,\\; (\\ln u)\' = \\frac{u\'}{u}$', domain: '$u > 0$ pour $\\sqrt{u}, \\ln u$', note: 'Ne JAMAIS oublier le facteur $u\'$ devant!' },
          { expr: 'Équation de la tangente au point d’abscisse $a$', result: '$y = f\'(a)(x - a) + f(a)$', domain: '$f$ dérivable en $a$', note: 'Convexité : $f\'\' \\ge 0 \\iff f$ convexe ($\\mathcal{C}_f$ au-dessus des tangentes)' }
        ]
      },

      /* ===================================================================
         FORM-5 : ANALYSE — PRIMITIVES, INTÉGRALES & ÉQUATIONS DIFFÉRENTIELLES
         =================================================================== */
      {
        id: 'form-5',
        title: 'Analyse : Tableau complet des Primitives & Équations différentielles',
        levelGroup: 'Terminale (Spé & Comp.)',
        rows: [
          { expr: '$f(x) = x^n$ ($n \\in \\mathbb{Z} \\setminus \\{-1\\}$)', result: '$F(x) = \\frac{x^{n+1}}{n + 1} + C$', domain: '$\\mathbb{R}$ ($n \\ge 0$) ; $I \\subset \\mathbb{R}^*$ ($n \\le -2$)', note: 'Une primitive est définie à une constante additive $C$ près sur un intervalle' },
          { expr: '$f(x) = \\frac{1}{x}$ ; $f(x) = \\frac{1}{\\sqrt{x}}$', result: '$F(x) = \\ln|x| + C$ ; $F(x) = 2\\sqrt{x} + C$', domain: '$]0,+\\infty[$ ou $]-\\infty,0[$ ; $]0,+\\infty[$', note: 'Sur $]0, +\\infty[$, $\\ln(x)$ ; sur $]-\\infty, 0[$, $\\ln(-x)$' },
          { expr: '$f(x) = e^{ax}$ ($a \\neq 0$) ; $f(x) = \\ln(x)$', result: '$F(x) = \\frac{1}{a}e^{ax} + C$ ; $F(x) = x\\ln x - x + C$', domain: '$\\mathbb{R}$ ; $]0, +\\infty[$', note: 'Primitive de $\\ln x$ : un classique majeur (se retrouve par IPP avec $1 \\cdot \\ln x$)' },
          { expr: '$f(x) = \\cos(ax+b)$ ; $\\sin(ax+b)$', result: '$\\frac{1}{a}\\sin(ax+b)$ ; $-\\frac{1}{a}\\cos(ax+b)$', domain: '$\\mathbb{R}$ ($a \\neq 0$)', note: 'Toujours vérifier le signe par dérivation mentale!' },
          { expr: 'Composées $u\' u^n$ ($n \\neq -1$) et $\\frac{u\'}{u^2}$', result: '$\\frac{u^{n+1}}{n + 1}$ ; $-\\frac{1}{u}$', domain: '$u \\neq 0$ si exposant $< 0$', note: 'Ajuster la constante multiplicative devant $u\'$' },
          { expr: 'Composées $\\frac{u\'}{\\sqrt{u}}$, $\\frac{u\'}{u}$ et $u\' e^u$', result: '$2\\sqrt{u}, \\quad \\ln|u|, \\quad e^u$', domain: '$u > 0$ (ou $u \\neq 0$ pour $\\ln|u|$)', note: 'Vérifier systématiquement le signe de $u$ avant d’enlever la valeur absolue' },
          { expr: 'Intégration par Parties ($\\int_a^b u v\'$)', result: '$\\int_a^b u(t)v\'(t)\\,\\mathrm{d}t = \\bigl[u(t)v(t)\\bigr]_a^b - \\int_a^b u\'(t)v(t)\\,\\mathrm{d}t$', domain: '$u, v$ de classe $\\mathcal{C}^1$ sur $[a, b]$', note: 'Règle ALPES pour choisir la fonction $u$ à dériver' },
          { expr: 'Valeur moyenne sur $[a, b]$ ($a < b$)', result: '$\\mu = \\frac{1}{b - a} \\int_a^b f(t)\\,\\mathrm{d}t$', domain: '$f$ continue sur $[a, b]$', note: 'Si $m \\le f \\le M$ sur $[a, b]$, alors $m \\le \\mu \\le M$' },
          { expr: 'Équation différentielle $y\' = ay$', result: '$y(x) = C e^{ax}$ ($C \\in \\mathbb{R}$)', domain: '$a \\in \\mathbb{R}$', note: 'Condition initiale $y(x_0) = y_0$ fixe de façon unique la constante $C$' },
          { expr: 'Équation différentielle $y\' = ay + b$ ($a \\neq 0$)', result: '$y(x) = C e^{ax} - \\frac{b}{a}$ ($C \\in \\mathbb{R}$)', domain: '$a \\neq 0,\\; b \\in \\mathbb{R}$', note: 'Pour $y\' = ay + f$ : solution générale $=$ solution particulière $g$ $+$ solution homogène $Ce^{ax}$' }
        ]
      },

      /* ===================================================================
         FORM-6 : TRIGONOMÉTRIE — VALEURS, ADDITION, DUPLICATION, EULER, MOIVRE
         =================================================================== */
      {
        id: 'form-6',
        title: 'Trigonométrie : Valeurs remarquables, Addition, Duplication, Euler & Moivre',
        levelGroup: 'Lycée (1re–Tle Expertes)',
        rows: [
          { expr: 'Valeurs remarquables ($0,\\; \\frac{\\pi}{6},\\; \\frac{\\pi}{4},\\; \\frac{\\pi}{3},\\; \\frac{\\pi}{2}$)', result: '$\\sin : 0,\\; \\frac{1}{2},\\; \\frac{\\sqrt{2}}{2},\\; \\frac{\\sqrt{3}}{2},\\; 1 \\;;\\; \\cos : 1,\\; \\frac{\\sqrt{3}}{2},\\; \\frac{\\sqrt{2}}{2},\\; \\frac{1}{2},\\; 0$', domain: '$[0, \\frac{\\pi}{2}]$', note: 'Astuce : $\\frac{\\sqrt{0}}{2}, \\frac{\\sqrt{1}}{2}, \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{3}}{2}, \\frac{\\sqrt{4}}{2}$ pour le sinus!' },
          { expr: 'Parité et symétries ($-x$, $\\pi \\pm x$, $\\frac{\\pi}{2} - x$)', result: '$\\cos(-x)=\\cos x,\\; \\sin(-x)=-\\sin x,\\; \\cos(\\pi-x)=-\\cos x,\\; \\sin(\\pi-x)=\\sin x$', domain: '$x \\in \\mathbb{R}$', note: '$\\cos(\\frac{\\pi}{2}-x)=\\sin x$ et $\\sin(\\frac{\\pi}{2}-x)=\\cos x$' },
          { expr: 'Addition pour $\\cos(a \\pm b)$', result: '$\\cos(a + b) = \\cos a\\cos b - \\sin a\\sin b, \\quad \\cos(a - b) = \\cos a\\cos b + \\sin a\\sin b$', domain: '$a, b \\in \\mathbb{R}$', note: 'Moyen mnémotechnique : « coco sisi » avec changement de signe' },
          { expr: 'Addition pour $\\sin(a \\pm b)$', result: '$\\sin(a + b) = \\sin a\\cos b + \\cos a\\sin b, \\quad \\sin(a - b) = \\sin a\\cos b - \\cos a\\sin b$', domain: '$a, b \\in \\mathbb{R}$', note: 'Moyen mnémotechnique : « sico cosi » en gardant le même signe' },
          { expr: 'Duplication ($\\cos(2a)$ et $\\sin(2a)$)', result: '$\\cos(2a) = \\cos^2 a - \\sin^2 a = 2\\cos^2 a - 1 = 1 - 2\\sin^2 a, \\quad \\sin(2a) = 2\\sin a\\cos a$', domain: '$a \\in \\mathbb{R}$', note: 'Trois écritures de $\\cos(2a)$ à connaître par cœur!' },
          { expr: 'Linéarisation de $\\cos^2 a$ et $\\sin^2 a$', result: '$\\cos^2 a = \\frac{1 + \\cos(2a)}{2}, \\qquad \\sin^2 a = \\frac{1 - \\cos(2a)}{2}$', domain: '$a \\in \\mathbb{R}$', note: 'Indispensable pour primitiver $\\cos^2 x$ et $\\sin^2 x$' },
          { expr: 'Formules d’Euler ($\\cos\\theta, \\sin\\theta$)', result: '$\\cos\\theta = \\frac{e^{i\\theta} + e^{-i\\theta}}{2}, \\qquad \\sin\\theta = \\frac{e^{i\\theta} - e^{-i\\theta}}{2i}$', domain: '$\\theta \\in \\mathbb{R}$', note: 'Clé de la linéarisation des puissances $\\cos^n\\theta$, $\\sin^n\\theta$' },
          { expr: 'Formule de Moivre ($(e^{i\\theta})^n$)', result: '$(\\cos\\theta + i\\sin\\theta)^n = \\left(e^{i\\theta}\\right)^n = \\cos(n\\theta) + i\\sin(n\\theta)$', domain: '$\\theta \\in \\mathbb{R},\\; n \\in \\mathbb{Z}$', note: 'Permet d’exprimer $\\cos(n\\theta)$ en polynôme de $\\cos\\theta$' },
          { expr: 'Factorisation par l’angle moitié ($1 \\pm e^{i\\theta}$)', result: '$1 + e^{i\\theta} = 2\\cos\\left(\\frac{\\theta}{2}\\right)e^{i\\frac{\\theta}{2}}, \\quad 1 - e^{i\\theta} = -2i\\sin\\left(\\frac{\\theta}{2}\\right)e^{i\\frac{\\theta}{2}}$', domain: '$\\theta \\in \\mathbb{R}$', note: 'Clé du calcul de $\\sum_{k=0}^n \\cos(k\\theta)$ et $\\sum_{k=0}^n \\sin(k\\theta)$' }
        ]
      },

      /* ===================================================================
         FORM-7 : PROBABILITÉS, COMBINATOIRE & CONCENTRATION
         =================================================================== */
      {
        id: 'form-7',
        title: 'Probabilités, Combinatoire & Concentration (Binomiale, Bienaymé-Tchebychev)',
        levelGroup: 'Lycée (2de–Tle)',
        rows: [
          { expr: 'Union $P(A \\cup B)$ et conditionnelle $P_A(B)$', result: '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B), \\quad P_A(B) = \\frac{P(A \\cap B)}{P(A)}$', domain: '$P(A) > 0$', note: 'Indépendance : $P(A \\cap B) = P(A) P(B)$' },
          { expr: 'Formule des probabilités totales ($P(B)$)', result: '$P(B) = \\sum_{i=1}^{n} P(A_i) \\, P_{A_i}(B)$', domain: '$(A_i)$ partition de $\\Omega$', note: 'Cas classique : $P(B) = P(A)P_A(B) + P(\\overline{A})P_{\\overline{A}}(B)$' },
          { expr: 'Combinatoire ($n!$, $A_n^k$, $\\binom{n}{k}$)', result: '$n!, \\quad A_n^k = \\frac{n!}{(n-k)!}, \\quad \\binom{n}{k} = \\frac{n!}{k!(n-k)!}$', domain: '$0 \\le k \\le n$', note: 'Pascal : $\\binom{n}{k-1} + \\binom{n}{k} = \\binom{n+1}{k}$ ; somme : $\\sum_{k=0}^n \\binom{n}{k} = 2^n$' },
          { expr: 'Espérance $E(X)$, Variance $V(X)$ et $\\sigma(X)$', result: '$E(X) = \\sum x_i p_i, \\quad V(X) = E(X^2) - [E(X)]^2, \\quad \\sigma(X) = \\sqrt{V(X)}$', domain: '$X$ variable aléatoire finie', note: 'Linéarité : $E(aX + b) = aE(X) + b$ ; $V(aX + b) = a^2 V(X)$!' },
          { expr: 'Somme de $n$ variables aléatoires', result: '$E(X + Y) = E(X) + E(Y) \\;;\\; V(X + Y) = V(X) + V(Y)$ (si indépendantes)', domain: '$X, Y$ indépendantes pour $V$', note: 'Pour $M_n = \\frac{1}{n}\\sum X_i$ (i.i.d.) : $E(M_n) = \\mu$, $V(M_n) = \\frac{\\sigma^2}{n}$' },
          { expr: 'Loi binomiale $X \\sim \\mathcal{B}(n, p)$', result: '$P(X = k) = \\binom{n}{k} p^k (1 - p)^{n-k}, \\quad E(X) = np, \\quad V(X) = np(1 - p)$', domain: '$k \\in \\{0, \\dots, n\\},\\; p \\in [0, 1]$', note: 'Citer explicitement : $n$ épreuves de Bernoulli **identiques et indépendantes**' },
          { expr: 'Loi uniforme sur $[a, b]$ et exponentielle $\\mathcal{E}(\\lambda)$', result: '$E_{\\mathcal{U}} = \\frac{a+b}{2} \\;;\\; P(X \\le t) = 1 - e^{-\\lambda t},\\; E_{\\mathcal{E}} = \\frac{1}{\\lambda}$', domain: '$a < b,\\; \\lambda > 0,\\; t \\ge 0$', note: 'Tle Comp. : la loi exponentielle est sans mémoire ($P_{X>s}(X>s+t)=P(X>t)$)' },
          { expr: 'Inégalité de Bienaymé-Tchebychev ($\\delta > 0$)', result: '$P\\bigl(|X - E(X)| \\ge \\delta\\bigr) \\le \\frac{V(X)}{\\delta^2}$', domain: '$\\delta > 0$', note: 'Inégalité de concentration pour $M_n$ : $P(|M_n - \\mu| \\ge \\delta) \\le \\frac{\\sigma^2}{n\\delta^2} \\to 0$ (LGN)' }
        ]
      },

      /* ===================================================================
         FORM-8 : GÉOMÉTRIE 3D, COMPLEXES, ARITHMÉTIQUE & MATRICES (EXPERTES)
         =================================================================== */
      {
        id: 'form-8',
        title: 'Géométrie 3D, Complexes, Arithmétique & Matrices (Maths Expertes)',
        levelGroup: 'Terminale Spé & Expertes',
        rows: [
          { expr: 'Géométrie 3D : plan $\\mathcal{P}$ et distance $d(A, \\mathcal{P})$', result: '$ax + by + cz + d = 0 \\;;\\; d(A, \\mathcal{P}) = \\frac{|ax_A + by_A + cz_A + d|}{\\sqrt{a^2 + b^2 + c^2}}$', domain: '$(a, b, c) \\neq (0, 0, 0)$', note: 'Vecteur normal $\\vec{n}(a, b, c)$ ; volume tétraèdre $= \\frac{1}{3}\\mathcal{B}h$' },
          { expr: 'Complexes : $|z|$, $\\overline{z}$, $1/z$ et inégalité triangulaire', result: '$|z| = \\sqrt{a^2+b^2} = \\sqrt{z\\overline{z}}, \\quad \\frac{1}{z} = \\frac{\\overline{z}}{|z|^2}, \\quad |z + z\'| \\le |z| + |z\'|$', domain: '$z \\in \\mathbb{C}^*$ pour $1/z$', note: '$z \\in \\mathbb{R} \\iff \\overline{z} = z$ ; $z \\in i\\mathbb{R} \\iff \\overline{z} = -z$' },
          { expr: 'Complexes : géométrie de $Z = \\frac{z_C - z_A}{z_B - z_A}$', result: '$|Z| = \\frac{AC}{AB}, \\qquad \\arg(Z) \\equiv (\\overrightarrow{AB}, \\overrightarrow{AC}) \\pmod{2\\pi}$', domain: '$A \\neq B,\\; A \\neq C$', note: 'Alignés $\\iff Z \\in \\mathbb{R}$ ; orthogonalité $\\iff Z \\in i\\mathbb{R}^*$' },
          { expr: 'Racines $n$-ièmes de l’unité $\\mathbb{U}_n$', result: '$\\omega_k = e^{i\\frac{2k\\pi}{n}} \\; (0 \\le k \\le n-1), \\quad \\sum_{k=0}^{n-1} \\omega_k = 0 \\; (n \\ge 2)$', domain: '$n \\in \\mathbb{N}^*$', note: 'Sommets d’un polygone régulier à $n$ côtés inscrit dans le cercle unité' },
          { expr: 'Arithmétique : Bézout et Gauss ($\\mathbb{Z}$)', result: '$\\operatorname{PGCD}(a,b)=1 \\iff \\exists (u,v) \\in \\mathbb{Z}^2,\\; au+bv=1 \\;;\\; (a\\mid bc \\text{ et } a\\wedge b=1) \\implies a\\mid c$', domain: '$a, b, c \\in \\mathbb{Z}$', note: '$ax + by = c$ a des solutions $\\iff \\operatorname{PGCD}(a, b) \\mid c$' },
          { expr: 'Arithmétique : Petit théorème de Fermat ($p$)', result: '$a^p \\equiv a \\pmod{p}, \\quad \\text{et si } p \\nmid a : a^{p-1} \\equiv 1 \\pmod{p}$', domain: '$p$ **premier**, $a \\in \\mathbb{Z}$', note: 'Exige $p$ premier! Nombre de diviseurs de $\\prod p_i^{\\alpha_i}$ : $\\prod(\\alpha_i + 1)$' },
          { expr: 'Matrices $2 \\times 2$ : déterminant et inverse $A^{-1}$', result: '$\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc \\neq 0 \\implies A^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$', domain: '$ad - bc \\neq 0$', note: '$(AB)^{-1} = B^{-1}A^{-1}$ ; si $A = PDP^{-1}$, alors $A^n = PD^nP^{-1}$' },
          { expr: 'Graphes : poignées de main et chemins $(A^k)_{i,j}$', result: '$\\sum_{s \\in S} d(s) = 2|A| \\;;\\; (A^k)_{i,j} = \\text{nb de chemins de longueur } k \\text{ de } i \\text{ à } j$', domain: '$k \\in \\mathbb{N}^*$', note: 'Graphe complet $K_n$ : $\\frac{n(n-1)}{2}$ arêtes' },
          { expr: 'Chaînes de Markov : $\\pi_n$ et état stable $\\pi$', result: '$\\pi_n = \\pi_0 P^n, \\quad \\pi P = \\pi \\text{ avec } \\sum \\pi_i = 1$', domain: '$P$ stochastique', note: '2 états ($a, b \\in ]0,1[$) : $\\pi = \\left(\\frac{b}{a+b}, \\frac{a}{a+b}\\right)$' }
        ]
      }
    ]
  };
})();
