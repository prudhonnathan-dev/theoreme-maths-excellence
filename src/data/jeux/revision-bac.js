(function () {
  window.THEOREME_DATA = window.THEOREME_DATA || {};
  window.THEOREME_DATA.games = window.THEOREME_DATA.games || {};

  window.THEOREME_DATA.games.bac = {
    id: 'bac',
    title: 'L’Ascension du Bac — Objectif 20/20',
    subtitle: '10 niveaux progressifs (Spécialité + Expertes) + Boss Final · 3 vies par niveau · 80 questions type Bac + Mode Survie infini.',
    examLabel: 'Baccalauréat Général · Spécialité & Expertes',
    accent: '#7c3aed',
    survivalTimeSec: 35,
    ranks: [
      { minXp: 0,    name: 'Candidat Sérieux',           icon: '📘' },
      { minXp: 350,  name: 'Esprit Rigoureux',           icon: '🧭' },
      { minXp: 850,  name: 'Mention Très Bien',          icon: '🥇' },
      { minXp: 1500, name: 'Majorant du Bac (20/20)',    icon: '🏆' },
      { minXp: 2300, name: 'Félicitations du Jury CPGE', icon: '👑' }
    ],
    levels: [
      /* ===================================================================
         NIVEAU 1 — SUITES NUMÉRIQUES & RÉCURRENCE
         =================================================================== */
      {
        id: 'bac-lvl-1',
        number: 1,
        title: 'Suites Numériques, Récurrence & Limites',
        theme: 'Analyse · Suites',
        icon: '🔁',
        isBoss: false,
        description: 'Suites géométriques et arithmético-géométriques, théorème des gendarmes, convergence monotone et récurrence.',
        chapterIds: ['tle-2', '1re-5'],
        questions: [
          {
            id: 'ga-1-1', type: 'mcq', tag: 'Suite géométrique', chapterId: 'tle-2',
            prompt: 'Soit $(q^n)$ une suite géométrique. Pour quelles valeurs de $q \\in \\mathbb{R}$ converge-t-elle vers $0$ ?',
            choices: ['$-1 < q < 1$', '$0 \\le q \\le 1$', '$q < 1$', '$-1 \\le q \\le 1$'],
            answerIndex: 0,
            hint: 'Que se passe-t-il pour $q = 1$, $q = -1$ et $q = -2$ ?',
            explanation: '$\\lim_{n\\to +\\infty} q^n = 0 \\iff -1 < q < 1$. Si $q = 1$, la limite vaut $1$ ; si $q \\le -1$, la suite diverge.'
          },
          {
            id: 'ga-1-2', type: 'tf', tag: 'Piège Jury', chapterId: 'tle-2',
            prompt: 'Vrai ou Faux ? « Si une suite $(u_n)$ est croissante et majorée par $5$, alors elle converge nécessairement vers $5$. »',
            answerBool: false,
            hint: 'Un majorant est-il forcément la limite exacte ? Pense à $u_n = 2 - \\dfrac{1}{n+1}$ !',
            explanation: '**Faux !** Elle converge vers une limite $\\ell$ qui vérifie seulement $\\ell \\le 5$. Par exemple $u_n = 2 - \\dfrac{1}{n+1}$ est majorée par $5$ mais converge vers $2$.'
          },
          {
            id: 'ga-1-3', type: 'input', tag: 'Arithmético-géométrique', chapterId: 'tle-2',
            prompt: 'La suite $(u_n)$ vérifie $u_{n+1} = 0{,}6\\,u_n + 8$ et $u_0 = 10$. Quelle est la limite $\\ell$ de $(u_n)$ lorsque $n \\to +\\infty$ ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$\\ell = 20$',
            accept: ['20'],
            numericValue: 20,
            hint: 'Résous l’équation du point fixe $\\ell = 0{,}6\\ell + 8$.',
            explanation: 'Puisque $|0{,}6| < 1$, la suite converge vers la solution de $\\ell = 0{,}6\\ell + 8 \\iff 0{,}4\\ell = 8 \\iff \\ell = 20$.'
          },
          {
            id: 'ga-1-4', type: 'mcq', tag: 'Gendarmes', chapterId: 'tle-2',
            prompt: 'Quelle est la limite quand $n \\to +\\infty$ de $u_n = \\dfrac{3n + (-1)^n}{n + 2}$ ?',
            choices: ['$3$', '$0$', '$+\\infty$', 'Elle n’a pas de limite'],
            answerIndex: 0,
            hint: 'Encadre $(-1)^n$ entre $-1$ et $1$, ou divise numérateur et dénominateur par $n$.',
            explanation: 'On a $\\dfrac{3n - 1}{n + 2} \\le u_n \\le \\dfrac{3n + 1}{n + 2}$. Les deux bornes tendent vers $3$, donc par le théorème des gendarmes, $\\lim u_n = 3$.'
          },
          {
            id: 'ga-1-5', type: 'mcq', tag: 'Récurrence', chapterId: 'tle-2',
            prompt: 'Dans un raisonnement par récurrence, pourquoi l’étape d’**initialisation** est-elle indispensable ?',
            choices: ['Sans elle, une propriété héréditaire peut être fausse pour tout $n$ (ex. $P_n : 10^n + 1$ divisible par $9$)', 'Elle sert uniquement à faire joli sur la copie', 'Elle prouve directement que la suite est croissante', 'Elle remplace l’hérédité pour les petits entiers'],
            answerIndex: 0,
            hint: 'Pense à l’effet dominos : même si chaque domino fait tomber le suivant, rien ne tombe si personne ne pousse le premier !',
            explanation: 'Une propriété peut être héréditaire sans jamais être vraie : par exemple $P_n$ « $9$ divise $10^n + 1$ » est héréditaire mais toujours fausse !'
          },
          {
            id: 'ga-1-6', type: 'input', tag: 'Somme géométrique', chapterId: '1re-5',
            prompt: 'Calcule la somme exacte : $S = 1 + \\dfrac{1}{2} + \\dfrac{1}{4} + \\dfrac{1}{8} + \\dfrac{1}{16}$. (Fraction irréductible ou décimal)',
            placeholder: 'Fraction irréductible (a/b)',
            answerDisplay: '$\\dfrac{31}{16}$ (soit $1{,}9375$)',
            accept: ['31/16', '1.9375', '1,9375'],
            numericValue: 31 / 16,
            hint: 'Il y a $5$ termes ! Utilise $\\dfrac{1 - (1/2)^5}{1 - 1/2}$.',
            explanation: '$S = \\dfrac{1 - (1/2)^5}{1 - 1/2} = 2\\left(1 - \\dfrac{1}{32}\\right) = \\dfrac{31}{16}$.'
          },
          {
            id: 'ga-1-7', type: 'tf', tag: 'Suite bornée', chapterId: 'tle-2',
            prompt: 'Vrai ou Faux ? « Toute suite bornée est convergente. »',
            answerBool: false,
            hint: 'Pense à la suite $u_n = (-1)^n$ !',
            explanation: '**Faux !** La suite $u_n = (-1)^n$ est bornée entre $-1$ et $1$, mais elle oscille et diverge.'
          },
          {
            id: 'ga-1-8', type: 'mcq', tag: 'Théorème de comparaison', chapterId: 'tle-2',
            prompt: 'Si $u_n \\ge 2n - 5$ pour tout $n \\ge 10$, que peut-on conclure sur la limite de $(u_n)$ ?',
            choices: ['$\\lim_{n\\to +\\infty} u_n = +\\infty$', '$(u_n)$ converge vers $2$', 'On ne peut rien conclure', '$(u_n)$ est nécessairement croissante'],
            answerIndex: 0,
            hint: 'Une suite minorée par une suite qui tend vers $+\\infty$ tend elle aussi vers $+\\infty$ !',
            explanation: 'Comme $\\lim_{n\\to +\\infty} (2n - 5) = +\\infty$ et $u_n \\ge 2n - 5$, le théorème de comparaison donne $\\lim u_n = +\\infty$.'
          }
        ]
      },

      /* ===================================================================
         NIVEAU 2 — LIMITES, ASYMPTOTES & CONTINUITÉ (TVI)
         =================================================================== */
      {
        id: 'bac-lvl-2',
        number: 2,
        title: 'Limites, Asymptotes & TVI',
        theme: 'Analyse · Continuité',
        icon: '📉',
        isBoss: false,
        description: 'Formes indéterminées, croissances comparées, asymptotes et Théorème des Valeurs Intermédiaires.',
        chapterIds: ['tle-3', 'tle-4'],
        questions: [
          {
            id: 'ga-2-1', type: 'mcq', tag: 'Forme indéterminée', chapterId: 'tle-3',
            prompt: 'Parmi ces expressions de limites, laquelle n’est **PAS** une forme indéterminée ?',
            choices: ['$\\dfrac{+\\infty}{0^+}$', '$\\dfrac{\\infty}{\\infty}$', '$0 \\times \\infty$', '$+\\infty - \\infty$'],
            answerIndex: 0,
            hint: 'Les 4 formes indéterminées classiques sont $\\infty - \\infty$, $0 \\times \\infty$, $\\dfrac{\\infty}{\\infty}$ et $\\dfrac{0}{0}$.',
            explanation: '$\\dfrac{+\\infty}{0^+}$ n’est pas indéterminée : diviser un très grand nombre par un très petit nombre positif tend directement vers **$+\\infty$** !'
          },
          {
            id: 'ga-2-2', type: 'input', tag: 'Limite rationnelle', chapterId: 'tle-3',
            prompt: 'Quelle est la limite quand $x \\to +\\infty$ de $f(x) = \\dfrac{4x^2 - 7x + 1}{2x^2 + 5}$ ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$2$',
            accept: ['2'],
            numericValue: 2,
            hint: 'Factorise par le terme de plus haut degré $x^2$ au numérateur et au dénominateur.',
            explanation: '$f(x) = \\dfrac{4 - 7/x + 1/x^2}{2 + 5/x^2} \\xrightarrow[x\\to+\\infty]{} \\dfrac{4}{2} = 2$. La droite $y = 2$ est asymptote horizontale.'
          },
          {
            id: 'ga-2-3', type: 'mcq', tag: 'Asymptote', chapterId: 'tle-3',
            prompt: 'Si $\\lim_{x \\to 3^+} f(x) = -\\infty$, quelle interprétation graphique en déduit-on ?',
            choices: ['La droite d’équation $x = 3$ est asymptote verticale à $\\mathcal{C}_f$', 'La droite d’équation $y = 3$ est asymptote horizontale à $\\mathcal{C}_f$', 'La courbe passe par $(3\\,;\\,0)$', 'La tangente en $3$ est horizontale'],
            answerIndex: 0,
            hint: 'Quand $x$ tend vers un réel fini $a$ et $f(x) \\to \\pm\\infty$, l’asymptote est verticale : $x = a$.',
            explanation: '$\\lim_{x \\to 3^+} f(x) = -\\infty$ signifie que la droite **verticale** d’équation $x = 3$ est asymptote à $\\mathcal{C}_f$.'
          },
          {
            id: 'ga-2-4', type: 'mcq', tag: 'Croissances comparées', chapterId: 'tle-3',
            prompt: 'Que vaut $\\displaystyle \\lim_{x \\to +\\infty} \\frac{\\mathrm{e}^x}{x^5}$ ?',
            choices: ['$+\\infty$', '$0$', '$1$', '$5$'],
            answerIndex: 0,
            hint: 'En $+\\infty$, l’exponentielle l’emporte toujours sur n’importe quelle puissance $x^n$ !',
            explanation: 'Par croissance comparée, $\\lim_{x \\to +\\infty} \\dfrac{\\mathrm{e}^x}{x^n} = +\\infty$ pour tout entier $n \\ge 1$.'
          },
          {
            id: 'ga-2-5', type: 'mcq', tag: 'Corollaire TVI', chapterId: 'tle-4',
            prompt: 'Quelles sont les **3 conditions** pour prouver que $f(x) = 0$ admet une **unique** solution sur $[a\\,;\\, b]$ ?',
            choices: ['$f$ continue sur $[a\\,;\\,b]$, strictement monotone sur $[a\\,;\\,b]$, et $0$ compris entre $f(a)$ et $f(b)$', '$f$ dérivable, positive et croissante', '$f(a) < 0$ et $f(b) > 0$ uniquement', '$f\'(x) = 0$ sur $[a\\,;\\,b]$'],
            answerIndex: 0,
            hint: 'N’oublie aucune des 3 conditions du corollaire du TVI exigées au Bac !',
            explanation: 'Les 3 hypothèses du corollaire du TVI sont : **continuité**, **stricte monotonie** (pour l’unicité) et **$0$ entre $f(a)$ et $f(b)$** (c’est-à-dire $f(a)$ et $f(b)$ de signes contraires).'
          },
          {
            id: 'ga-2-6', type: 'tf', tag: 'Continuité vs Dérivabilité', chapterId: 'tle-4',
            prompt: 'Vrai ou Faux ? « Toute fonction continue sur $\\mathbb{R}$ est dérivable sur $\\mathbb{R}$. »',
            answerBool: false,
            hint: 'Pense à la fonction valeur absolue $x \\mapsto |x|$ en $0$ !',
            explanation: '**Faux !** C’est l’inverse qui est vrai : dérivable $\\implies$ continue. La fonction $x \\mapsto |x|$ est continue en $0$ mais non dérivable en $0$ (point anguleux).'
          },
          {
            id: 'ga-2-7', type: 'mcq', tag: 'Limite en $-\\infty$', chapterId: 'tle-3',
            prompt: 'Que vaut $\\displaystyle \\lim_{x \\to -\\infty} x\\,\\mathrm{e}^x$ ?',
            choices: ['$0$', '$-\\infty$', '$+\\infty$', '$-1$'],
            answerIndex: 0,
            hint: 'Pose $X = -x \\to +\\infty$ : on retrouve $-\\dfrac{X}{\\mathrm{e}^X}$ !',
            explanation: 'Par croissance comparée, $\\lim_{x \\to -\\infty} x\\mathrm{e}^x = 0$ (l’exponentielle écrase $x$ vers $0$).'
          },
          {
            id: 'ga-2-8', type: 'mcq', tag: 'Image d’une suite', chapterId: 'tle-4',
            prompt: 'Soit $u_{n+1} = f(u_n)$ avec $f$ continue sur $\\mathbb{R}$. Si $(u_n)$ converge vers $\\ell$, que vérifie $\\ell$ ?',
            choices: ['$f(\\ell) = \\ell$', '$f\'(\\ell) = 0$', '$f(\\ell) = 0$', '$\\ell = 1$'],
            answerIndex: 0,
            hint: 'Passe à la limite des deux côtés grâce à la continuité de $f$ !',
            explanation: 'D’après le théorème du point fixe (grâce à la continuité de $f$), $\\lim u_{n+1} = \\ell$ et $\\lim f(u_n) = f(\\ell)$, d’où $f(\\ell) = \\ell$.'
          }
        ]
      },

      /* ===================================================================
         NIVEAU 3 — DÉRIVATION, TANGENTES & CONVEXITÉ
         =================================================================== */
      {
        id: 'bac-lvl-3',
        number: 3,
        title: 'Dérivation, Tangentes & Convexité',
        theme: 'Analyse · Étude de fonctions',
        icon: '📈',
        isBoss: false,
        description: 'Dérivées composées $(u^n)\'$, $(\\mathrm{e}^u)\'$, tangentes, convexité, concavité et points d’inflexion.',
        chapterIds: ['tle-5', '1re-2'],
        questions: [
          {
            id: 'ga-3-1', type: 'mcq', tag: 'Dérivée composée', chapterId: 'tle-5',
            prompt: 'Quelle est la dérivée sur $\\mathbb{R}$ de $f(x) = \\mathrm{e}^{-2x + 3}$ ?',
            choices: ['$-2\\mathrm{e}^{-2x + 3}$', '$\\mathrm{e}^{-2x + 3}$', '$(-2x + 3)\\mathrm{e}^{-2x + 3}$', '$2\\mathrm{e}^{-2x + 3}$'],
            answerIndex: 0,
            hint: 'Utilise la formule $(\\mathrm{e}^u)\' = u\'\\mathrm{e}^u$ !',
            explanation: 'Avec $u(x) = -2x + 3$, $u\'(x) = -2$, donc $f\'(x) = -2\\mathrm{e}^{-2x + 3}$.'
          },
          {
            id: 'ga-3-2', type: 'tf', tag: 'Piège Jury', chapterId: 'tle-5',
            prompt: 'Vrai ou Faux ? « Si $f\'(a) = 0$, alors $f$ admet forcément un maximum ou un minimum local en $a$. »',
            answerBool: false,
            hint: 'Teste la fonction $f(x) = x^3$ en $a = 0$ !',
            explanation: '**Faux !** Pour $f(x) = x^3$, $f\'(0) = 0$, mais $f\'(x) = 3x^2 \\ge 0$ ne change pas de signe en $0$ : $0$ est un point d’inflexion, pas un extremum !'
          },
          {
            id: 'ga-3-3', type: 'mcq', tag: 'Tangente', chapterId: '1re-2',
            prompt: 'Soit $f(1) = 3$ et $f\'(1) = -2$. Quelle est l’équation réduite de la tangente à $\\mathcal{C}_f$ au point d’abscisse $1$ ?',
            choices: ['$y = -2x + 5$', '$y = -2x + 3$', '$y = 3x - 2$', '$y = -2x + 1$'],
            answerIndex: 0,
            hint: 'Applique $y = f\'(a)(x - a) + f(a)$ avec $a = 1$.',
            explanation: '$y = -2(x - 1) + 3 = -2x + 2 + 3 = -2x + 5$.'
          },
          {
            id: 'ga-3-4', type: 'mcq', tag: 'Convexité', chapterId: 'tle-5',
            prompt: 'Une fonction $f$ deux fois dérivable sur $I$ est **convexe** sur $I$ si et seulement si :',
            choices: ['$f\'\'(x) \\ge 0$ sur $I$ (courbe au-dessus de ses tangentes)', '$f\'(x) \\ge 0$ sur $I$', '$f\'\'(x) \\le 0$ sur $I$ (courbe en dessous de ses tangentes)', '$f(x) \\ge 0$ sur $I$'],
            answerIndex: 0,
            hint: 'Retiens : convexe = sourire $\\cup$ = $f\'\' \\ge 0$ = courbe **au-dessus** des tangentes !',
            explanation: '$f$ convexe $\\iff f\'$ croissante $\\iff f\'\' \\ge 0 \\iff \\mathcal{C}_f$ est au-dessus de chacune de ses tangentes.'
          },
          {
            id: 'ga-3-5', type: 'mcq', tag: 'Point d’inflexion', chapterId: 'tle-5',
            prompt: 'À quelle condition le point $A(a\\,;\\, f(a))$ est-il un **point d’inflexion** de $\\mathcal{C}_f$ ?',
            choices: ['$f\'\'$ s’annule **et change de signe** en $a$', '$f\'\'(a) = 0$ suffit toujours', '$f\'(a) = 0$', '$f(a) = 0$'],
            answerIndex: 0,
            hint: 'Pense à $f(x) = x^4$ en $0$ : $f\'\'(x) = 12x^2$ s’annule en $0$ sans changer de signe !',
            explanation: 'Il faut que $f\'\'$ **s’annule en changeant de signe** en $a$ (la courbe traverse alors sa tangente).'
          },
          {
            id: 'ga-3-6', type: 'input', tag: 'Inflexion calcul', chapterId: 'tle-5',
            prompt: 'Soit $f(x) = x^3 - 6x^2 + 5x + 1$. Quelle est l’abscisse $x_0$ de l’unique point d’inflexion de $\\mathcal{C}_f$ ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$x_0 = 2$',
            accept: ['2'],
            numericValue: 2,
            hint: 'Calcule $f\'(x)$, puis $f\'\'(x)$, et résous $f\'\'(x) = 0$.',
            explanation: '$f\'(x) = 3x^2 - 12x + 5$, donc $f\'\'(x) = 6x - 12$. Elle s’annule en changeant de signe en $x_0 = 2$.'
          },
          {
            id: 'ga-3-7', type: 'mcq', tag: 'Dérivée $u^n$', chapterId: 'tle-5',
            prompt: 'Quelle est la dérivée de $g(x) = (3x + 1)^4$ ?',
            choices: ['$12(3x + 1)^3$', '$4(3x + 1)^3$', '$3(3x + 1)^3$', '$12(3x + 1)^4$'],
            answerIndex: 0,
            hint: 'N’oublie pas de multiplier par $u\'(x)$ dans $(u^n)\' = n u\' u^{n-1}$ !',
            explanation: '$g\'(x) = 4 \\times 3 \\times (3x + 1)^3 = 12(3x + 1)^3$.'
          },
          {
            id: 'ga-3-8', type: 'tf', tag: 'Inégalité de convexité', chapterId: 'tle-5',
            prompt: 'Vrai ou Faux ? « Pour tout réel $x$, $\\mathrm{e}^x \\ge x + 1$. »',
            answerBool: true,
            hint: 'L’exponentielle est convexe sur $\\mathbb{R}$ : quelle est sa tangente en $0$ ?',
            explanation: '**Vrai !** La tangente à $y = \\mathrm{e}^x$ en $0$ est $y = x + 1$. Par convexité ($(\\mathrm{e}^x)\'\' = \\mathrm{e}^x > 0$), la courbe est toujours au-dessus de sa tangente : $\\mathrm{e}^x \\ge x + 1$.'
          }
        ]
      },

      /* ===================================================================
         NIVEAU 4 — LOGARITHME NÉPÉRIEN & EXPONENTIELLE
         =================================================================== */
      {
        id: 'bac-lvl-4',
        number: 4,
        title: 'Logarithme Népérien (ln) & Exponentielle',
        theme: 'Analyse · Fonctions clés Bac',
        icon: '🧪',
        isBoss: false,
        description: 'Propriétés algébriques de $\\ln$, dérivée $(\\ln u)\'$, équations/inéquations et croissances comparées.',
        chapterIds: ['tle-6', '1re-4'],
        questions: [
          {
            id: 'ga-4-1', type: 'tf', tag: 'Piège Jury', chapterId: 'tle-6',
            prompt: 'Vrai ou Faux ? « Pour tous réels $a > 0$ et $b > 0$, $\\ln(a + b) = \\ln(a) + \\ln(b)$. »',
            answerBool: false,
            hint: 'C’est le produit ou la somme qui se transforme en somme ?',
            explanation: '**Faux !** $\\ln(a \\times b) = \\ln(a) + \\ln(b)$, mais il n’existe aucune formule simple pour $\\ln(a + b)$ !'
          },
          {
            id: 'ga-4-2', type: 'input', tag: 'Simplification ln', chapterId: 'tle-6',
            prompt: 'Quelle est la valeur exacte de $\\ln(\\mathrm{e}^5) - \\ln(1) + \\ln\\!\\left(\\dfrac{1}{\\mathrm{e}^2}\\right)$ ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$3$',
            accept: ['3'],
            numericValue: 3,
            hint: 'Utilise $\\ln(\\mathrm{e}^k) = k$, $\\ln(1) = 0$ et $\\ln(1/a) = -\\ln(a)$.',
            explanation: '$\\ln(\\mathrm{e}^5) = 5$, $\\ln(1) = 0$, et $\\ln(\\mathrm{e}^{-2}) = -2$. Total : $5 - 0 + (-2) = 3$.'
          },
          {
            id: 'ga-4-3', type: 'mcq', tag: 'Dérivée ln(u)', chapterId: 'tle-6',
            prompt: 'Sur $\\mathbb{R}$, quelle est la dérivée de $f(x) = \\ln(x^2 + 1)$ ?',
            choices: ['$\\dfrac{2x}{x^2 + 1}$', '$\\dfrac{1}{x^2 + 1}$', '$\\dfrac{1}{2x}$', '$\\dfrac{2x}{\\ln(x^2 + 1)}$'],
            answerIndex: 0,
            hint: 'Applique $(\\ln u)\' = \\dfrac{u\'}{u}$ avec $u(x) = x^2 + 1 > 0$.',
            explanation: 'Comme $u(x) = x^2 + 1 > 0$ et $u\'(x) = 2x$, on a $f\'(x) = \\dfrac{2x}{x^2 + 1}$.'
          },
          {
            id: 'ga-4-4', type: 'mcq', tag: 'Inéquation seuil', chapterId: 'tle-6',
            prompt: 'Résous dans $\\mathbb{N}$ : $0{,}8^n \\le 0{,}1$. Attention au signe de $\\ln(0{,}8)$ !',
            choices: ['$n \\ge \\dfrac{\\ln(0{,}1)}{\\ln(0{,}8)}$', '$n \\le \\dfrac{\\ln(0{,}1)}{\\ln(0{,}8)}$', '$n \\ge \\ln\\!\\left(\\dfrac{0{,}1}{0{,}8}\\right)$', '$n \\ge \\dfrac{0{,}1}{0{,}8}$'],
            answerIndex: 0,
            hint: 'Comme $0{,}8 < 1$, le nombre $\\ln(0{,}8)$ est **strictement négatif** : diviser par lui renverse le sens de l’inégalité !',
            explanation: '$n\\ln(0{,}8) \\le \\ln(0{,}1)$. En divisant par $\\ln(0{,}8) < 0$, le sens change : $n \\ge \\dfrac{\\ln(0{,}1)}{\\ln(0{,}8)} \\approx 10{,}32$, soit $n \\ge 11$.'
          },
          {
            id: 'ga-4-5', type: 'mcq', tag: 'Croissance comparée', chapterId: 'tle-6',
            prompt: 'Que vaut $\\displaystyle \\lim_{x \\to 0^+} x\\,\\ln(x)$ ?',
            choices: ['$0$', '$-\\infty$', '$+\\infty$', '$-1$'],
            answerIndex: 0,
            hint: 'C’est une limite de croissance comparée au programme : $x$ l’emporte sur $\\ln(x)$ en $0^+$ !',
            explanation: '$\\lim_{x \\to 0^+} x\\ln(x) = 0$ (plus précisément $0^-$).'
          },
          {
            id: 'ga-4-6', type: 'input', tag: 'Équation ln', chapterId: 'tle-6',
            prompt: 'Résous dans $]0\\,;\\,+\\infty[$ : $\\ln(2x - 3) = 0$. Quelle est la valeur exacte de $x$ ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$x = 2$',
            accept: ['2'],
            numericValue: 2,
            hint: '$\\ln(A) = 0 \\iff A = 1$ !',
            explanation: '$\\ln(2x - 3) = 0 \\iff 2x - 3 = 1 \\iff 2x = 4 \\iff x = 2$ (qui vérifie bien $2x - 3 = 1 > 0$).'
          },
          {
            id: 'ga-4-7', type: 'tf', tag: 'Concavité de ln', chapterId: 'tle-6',
            prompt: 'Vrai ou Faux ? « La fonction $\\ln$ est concave sur $]0\\,;\\,+\\infty[$, donc pour tout $x > 0$, $\\ln(x) \\le x - 1$. »',
            answerBool: true,
            hint: 'Calcule $(\\ln x)\'\' = -\\dfrac{1}{x^2}$ et la tangente en $x = 1$.',
            explanation: '**Vrai !** $(\\ln x)\'\' = -\\dfrac{1}{x^2} < 0$, donc $\\ln$ est concave et sa courbe est en dessous de sa tangente en $1$ d’équation $y = x - 1$.'
          },
          {
            id: 'ga-4-8', type: 'mcq', tag: 'Domaine de définition', chapterId: 'tle-6',
            prompt: 'Quel est l’ensemble de définition de $h(x) = \\ln(5 - x)$ ?',
            choices: ['$]-\\infty\\,;\\, 5[$', '$]5\\,;\\, +\\infty[$', '$]-\\infty\\,;\\, 5]$', '$\\mathbb{R} \\setminus \\{5\\}$'],
            answerIndex: 0,
            hint: 'Il faut que l’intérieur du logarithme soit **strictement positif** : $5 - x > 0$.',
            explanation: '$5 - x > 0 \\iff x < 5$, donc $\\mathcal{D}_h = ]-\\infty\\,;\\, 5[$.'
          }
        ]
      },

      /* ===================================================================
         NIVEAU 5 — PRIMITIVES, INTÉGRALES & IPP
         =================================================================== */
      {
        id: 'bac-lvl-5',
        number: 5,
        title: 'Primitives, Intégrales & IPP',
        theme: 'Analyse · Calcul intégral',
        icon: '∫',
        isBoss: false,
        description: 'Primitives composées, calcul d’aires, valeur moyenne, positivité et intégration par parties (ALPES).',
        chapterIds: ['tle-8', 'tle-9'],
        questions: [
          {
            id: 'ga-5-1', type: 'mcq', tag: 'Primitive composée', chapterId: 'tle-8',
            prompt: 'Quelle est une primitive sur $\\mathbb{R}$ de $f(x) = \\mathrm{e}^{3x}$ ?',
            choices: ['$\\dfrac{1}{3}\\mathrm{e}^{3x}$', '$3\\mathrm{e}^{3x}$', '$\\mathrm{e}^{3x}$', '$\\dfrac{1}{3}\\mathrm{e}^{3x+1}$'],
            answerIndex: 0,
            hint: 'Dérive ta réponse pour vérifier que tu retombes bien sur $\\mathrm{e}^{3x}$ !',
            explanation: '$\\left(\\dfrac{1}{3}\\mathrm{e}^{3x}\\right)\' = \\dfrac{1}{3} \\times 3\\mathrm{e}^{3x} = \\mathrm{e}^{3x}$.'
          },
          {
            id: 'ga-5-2', type: 'input', tag: 'Intégrale directe', chapterId: 'tle-9',
            prompt: 'Calcule la valeur exacte de $I = \\displaystyle\\int_1^{\\mathrm{e}} \\frac{1}{x}\\,\\mathrm{d}x$.',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$1$',
            accept: ['1'],
            numericValue: 1,
            hint: 'Une primitive de $\\dfrac{1}{x}$ sur $]0\\,;\\,+\\infty[$ est $\\ln(x)$.',
            explanation: '$I = [\\ln(x)]_1^{\\mathrm{e}} = \\ln(\\mathrm{e}) - \\ln(1) = 1 - 0 = 1$.'
          },
          {
            id: 'ga-5-3', type: 'mcq', tag: 'Formule IPP', chapterId: 'tle-9',
            prompt: 'Quelle est la formule exacte d’**intégration par parties** (IPP) ?',
            choices: ['$\\int_a^b u\'v = [uv]_a^b - \\int_a^b uv\'$', '$\\int_a^b u\'v = [uv]_a^b + \\int_a^b uv\'$', '$\\int_a^b u\'v = [u\'v\']_a^b - \\int_a^b uv$', '$\\int_a^b uv = \\left(\\int_a^b u\\right)\\left(\\int_a^b v\\right)$'],
            answerIndex: 0,
            hint: 'Elle découle directement de $(uv)\' = u\'v + uv\'$ !',
            explanation: 'En intégrant $(uv)\' = u\'v + uv\'$ entre $a$ et $b$, on obtient $\\int_a^b u\'(x)v(x)\\,\\mathrm{d}x = [u(x)v(x)]_a^b - \\int_a^b u(x)v\'(x)\\,\\mathrm{d}x$.'
          },
          {
            id: 'ga-5-4', type: 'mcq', tag: 'Stratégie ALPES', chapterId: 'tle-9',
            prompt: 'Pour calculer $\\displaystyle\\int_1^{\\mathrm{e}} x\\ln(x)\\,\\mathrm{d}x$ par IPP, quelle fonction choisit-on de **dériver** ($v$) ?',
            choices: ['$v(x) = \\ln(x)$ (et $u\'(x) = x$)', '$v(x) = x$ (et $u\'(x) = \\ln(x)$)', 'Peu importe, les deux sont aussi simples', 'On ne peut pas faire d’IPP ici'],
            answerIndex: 0,
            hint: 'Règle **LPE** : on dérive en priorité le **L**ogarithme, puis les **P**olynômes, puis l’**E**xponentielle !',
            explanation: 'Dériver $v(x) = \\ln(x)$ donne $v\'(x) = \\dfrac{1}{x}$, qui se simplifie merveilleusement avec $u(x) = \\dfrac{x^2}{2}$ !'
          },
          {
            id: 'ga-5-5', type: 'input', tag: 'Valeur moyenne', chapterId: 'tle-9',
            prompt: 'Quelle est la valeur moyenne de $f(x) = 3x^2$ sur l’intervalle $[0\\,;\\, 2]$ ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$4$',
            accept: ['4'],
            numericValue: 4,
            hint: 'Valeur moyenne $\\mu = \\dfrac{1}{b - a}\\int_a^b f(x)\\,\\mathrm{d}x$.',
            explanation: '$\\mu = \\dfrac{1}{2 - 0}\\int_0^2 3x^2\\,\\mathrm{d}x = \\dfrac{1}{2}\\left[x^3\\right]_0^2 = \\dfrac{8}{2} = 4$.'
          },
          {
            id: 'ga-5-6', type: 'tf', tag: 'Piège Aire / Intégrale', chapterId: 'tle-9',
            prompt: 'Vrai ou Faux ? « Une intégrale $\\int_a^b f(x)\\,\\mathrm{d}x$ (avec $a < b$) est toujours un nombre positif ou nul. »',
            answerBool: false,
            hint: 'Que vaut $\\int_0^1 (-2)\\,\\mathrm{d}x$ ?',
            explanation: '**Faux !** Une aire est toujours positive, mais une intégrale peut être négative si $f < 0$ sur $[a\\,;\\,b]$ (ex. $\\int_0^1 (-2)\\,\\mathrm{d}x = -2$).'
          },
          {
            id: 'ga-5-7', type: 'mcq', tag: 'Primitive de $u\'/u$', chapterId: 'tle-8',
            prompt: 'Quelle est une primitive sur $\\mathbb{R}$ de $f(x) = \\dfrac{2x}{x^2 + 4}$ ?',
            choices: ['$\\ln(x^2 + 4)$', '$\\dfrac{1}{2}\\ln(x^2 + 4)$', '$\\ln(2x)$', '$\\dfrac{x^2}{x^2 + 4}$'],
            answerIndex: 0,
            hint: 'Reconnais exactement la forme $\\dfrac{u\'}{u}$ avec $u(x) = x^2 + 4 > 0$ !',
            explanation: 'Ici $u(x) = x^2 + 4 > 0$ et $u\'(x) = 2x$, donc une primitive est directement $\\ln(x^2 + 4)$.'
          },
          {
            id: 'ga-5-8', type: 'input', tag: 'IPP classique', chapterId: 'tle-9',
            prompt: 'En utilisant une IPP (ou la primitive $x\\ln x - x$), calcule $\\displaystyle\\int_1^{\\mathrm{e}} \\ln(x)\\,\\mathrm{d}x$.',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$1$',
            accept: ['1'],
            numericValue: 1,
            hint: 'Évalue $[x\\ln(x) - x]_1^{\\mathrm{e}}$ !',
            explanation: '$[x\\ln(x) - x]_1^{\\mathrm{e}} = (\\mathrm{e} \\times 1 - \\mathrm{e}) - (1 \\times 0 - 1) = 0 - (-1) = 1$.'
          }
        ]
      },

      /* ===================================================================
         NIVEAU 6 — ÉQUATIONS DIFFÉRENTIELLES
         =================================================================== */
      {
        id: 'bac-lvl-6',
        number: 6,
        title: 'Équations Différentielles',
        theme: 'Analyse · Modélisation Bac',
        icon: '⚡',
        isBoss: false,
        description: 'Résolution complète de $y\' = ay$, $y\' = ay + b$, $y\' = ay + f$ et détermination de la constante par condition initiale.',
        chapterIds: ['tle-8', 'comp-1'],
        questions: [
          {
            id: 'ga-6-1', type: 'mcq', tag: 'Homogène $y\' = ay$', chapterId: 'tle-8',
            prompt: 'Quelles sont toutes les solutions sur $\\mathbb{R}$ de $y\' + 4y = 0$ ?',
            choices: ['$y(x) = C\\mathrm{e}^{-4x}$ ($C \\in \\mathbb{R}$)', '$y(x) = C\\mathrm{e}^{4x}$ ($C \\in \\mathbb{R}$)', '$y(x) = -4x + C$', '$y(x) = \\mathrm{e}^{-4x} + C$'],
            answerIndex: 0,
            hint: 'Réécris d’abord l’équation sous la forme $y\' = ay$ : ici $a = -4$ !',
            explanation: '$y\' + 4y = 0 \\iff y\' = -4y$. Les solutions sont $y(x) = C\\mathrm{e}^{-4x}$ avec $C \\in \\mathbb{R}$.'
          },
          {
            id: 'ga-6-2', type: 'input', tag: 'Solution particulière constante', chapterId: 'tle-8',
            prompt: 'Quelle est la solution constante $y_p$ de l’équation différentielle $y\' = -2y + 10$ ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$y_p = 5$',
            accept: ['5'],
            numericValue: 5,
            hint: 'Une fonction constante vérifie $y_p\' = 0$, donc $0 = -2y_p + 10$.',
            explanation: '$0 = -2y_p + 10 \\iff 2y_p = 10 \\iff y_p = 5$ (formule $-b/a = -10/(-2) = 5$).'
          },
          {
            id: 'ga-6-3', type: 'input', tag: 'Condition initiale', chapterId: 'tle-8',
            prompt: 'Les solutions de $y\' = -0{,}5y + 10$ sont $y(t) = C\\mathrm{e}^{-0{,}5t} + 20$. Si $y(0) = 12$, combien vaut la constante $C$ ?',
            placeholder: 'Entier relatif',
            answerDisplay: '$C = -8$',
            accept: ['-8'],
            numericValue: -8,
            hint: 'Remplace $t$ par $0$ : $\\mathrm{e}^0 = 1$, donc $C + 20 = 12$.',
            explanation: '$y(0) = C\\mathrm{e}^0 + 20 = C + 20 = 12 \\iff C = 12 - 20 = -8$.'
          },
          {
            id: 'ga-6-4', type: 'mcq', tag: 'Structure générale', chapterId: 'tle-8',
            prompt: 'Si $g$ est une solution particulière de $(E) : y\' = 2y + f(x)$, quelles sont toutes les solutions de $(E)$ ?',
            choices: ['$y(x) = C\\mathrm{e}^{2x} + g(x)$ ($C \\in \\mathbb{R}$)', '$y(x) = C\\,g(x)$ ($C \\in \\mathbb{R}$)', '$y(x) = C\\mathrm{e}^{-2x} + g(x)$ ($C \\in \\mathbb{R}$)', '$y(x) = g(x) + C$ ($C \\in \\mathbb{R}$)'],
            answerIndex: 0,
            hint: 'Solution générale de $(E)$ = solution homogène ($C\\mathrm{e}^{ax}$) + une solution particulière ($g$).',
            explanation: 'C’est le théorème fondamental : $y$ est solution de $y\' = ay + f \\iff y - g$ est solution de $y\' = ay \\iff y(x) = C\\mathrm{e}^{ax} + g(x)$.'
          },
          {
            id: 'ga-6-5', type: 'tf', tag: 'Piège Jury', chapterId: 'tle-8',
            prompt: 'Vrai ou Faux ? « Si $f(x) = 3\\mathrm{e}^{-2x} + 5$, alors $\\lim_{x \\to +\\infty} f(x) = 5$. »',
            answerBool: true,
            hint: 'Que vaut $\\lim_{x \\to +\\infty} \\mathrm{e}^{-2x}$ ?',
            explanation: '**Vrai !** Comme $-2 < 0$, $\\lim_{x\\to+\\infty} \\mathrm{e}^{-2x} = 0$, donc $f(x) \\to 5$ (température d’équilibre dans la loi de refroidissement de Newton !).'
          },
          {
            id: 'ga-6-6', type: 'mcq', tag: 'Vérifier une solution particulière', chapterId: 'tle-8',
            prompt: 'On cherche une solution particulière affine $g(x) = mx + p$ de $y\' = y + 2x$. Quelle est la bonne fonction $g$ ?',
            choices: ['$g(x) = -2x - 2$', '$g(x) = 2x + 2$', '$g(x) = -2x$', '$g(x) = 2x - 2$'],
            answerIndex: 0,
            hint: 'Injecte $g(x) = mx + p$ et $g\'(x) = m$ dans $g\'(x) = g(x) + 2x$ et identifie les coefficients !',
            explanation: '$m = (m + 2)x + p$ pour tout $x \\implies m + 2 = 0$ (donc $m = -2$) et $p = m = -2$. Vérif : $g\'(x) = -2$ et $g(x) + 2x = -2$.'
          },
          {
            id: 'ga-6-7', type: 'input', tag: 'Unicité Cauchy', chapterId: 'tle-8',
            prompt: 'Soit $f$ la solution de $y\' = 3y$ vérifiant $f(0) = 4$. Que vaut $f(\\ln 2)$ ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$32$',
            accept: ['32'],
            numericValue: 32,
            hint: '$f(x) = 4\\mathrm{e}^{3x}$ et $\\mathrm{e}^{3\\ln 2} = (\\mathrm{e}^{\\ln 2})^3 = 2^3$ !',
            explanation: '$f(x) = 4\\mathrm{e}^{3x}$, donc $f(\\ln 2) = 4\\mathrm{e}^{3\\ln 2} = 4 \\times 2^3 = 4 \\times 8 = 32$.'
          },
          {
            id: 'ga-6-8', type: 'mcq', tag: 'Temps de demi-vie', chapterId: 'comp-1',
            prompt: 'Une masse radioactive évolue selon $m(t) = m_0\\mathrm{e}^{-\\lambda t}$ ($\\lambda > 0$). Quelle formule donne sa demi-vie $T_{1/2}$ (quand $m(T_{1/2}) = \\dfrac{m_0}{2}$) ?',
            choices: ['$\\dfrac{\\ln 2}{\\lambda}$', '$\\dfrac{1}{2\\lambda}$', '$\\lambda \\ln 2$', '$\\dfrac{\\mathrm{e}^2}{\\lambda}$'],
            answerIndex: 0,
            hint: 'Résous $\\mathrm{e}^{-\\lambda t} = \\dfrac{1}{2}$ en appliquant $\\ln$ !',
            explanation: '$-\\lambda t = \\ln(1/2) = -\\ln 2 \\implies T_{1/2} = \\dfrac{\\ln 2}{\\lambda}$.'
          }
        ]
      },

      /* ===================================================================
         NIVEAU 7 — GÉOMÉTRIE DANS L’ESPACE 3D
         =================================================================== */
      {
        id: 'bac-lvl-7',
        number: 7,
        title: 'Géométrie dans l’Espace 3D',
        theme: 'Vecteurs, Droites & Plans',
        icon: '🧊',
        isBoss: false,
        description: 'Produit scalaire 3D, vecteur normal, équation cartésienne de plan, représentation paramétrique et distance point-plan.',
        chapterIds: ['tle-10', 'tle-11'],
        questions: [
          {
            id: 'ga-7-1', type: 'mcq', tag: 'Vecteur normal', chapterId: 'tle-11',
            prompt: 'Quel est un vecteur normal au plan $\\mathcal{P}$ d’équation cartésienne $2x - 3y + z - 7 = 0$ ?',
            choices: ['$\\vec{n}(2\\,;\\,-3\\,;\\,1)$', '$\\vec{n}(2\\,;\\,3\\,;\\,-7)$', '$\\vec{n}(-2\\,;\\,-3\\,;\\,1)$', '$\\vec{n}(2\\,;\\,-3\\,;\\,0)$'],
            answerIndex: 0,
            hint: 'Lis directement les coefficients $(a\\,;\\,b\\,;\\,c)$ devant $x$, $y$ et $z$ !',
            explanation: 'Pour $ax + by + cz + d = 0$, un vecteur normal est $\\vec{n}(a\\,;\\,b\\,;\\,c) = (2\\,;\\,-3\\,;\\,1)$.'
          },
          {
            id: 'ga-7-2', type: 'input', tag: 'Distance point-plan', chapterId: 'tle-11',
            prompt: 'Calcule la distance du point $A(1\\,;\\,2\\,;\\,3)$ au plan $\\mathcal{P} : 2x + y - 2z + 7 = 0$.',
            placeholder: 'Fraction irréductible (a/b)',
            answerDisplay: '$\\dfrac{5}{3}$',
            accept: ['5/3'],
            numericValue: 5 / 3,
            hint: 'Utilise $d(A, \\mathcal{P}) = \\dfrac{|ax_A + by_A + cz_A + d|}{\\sqrt{a^2 + b^2 + c^2}}$.',
            explanation: 'Numérateur : $|2(1) + 2 - 2(3) + 7| = |2 + 2 - 6 + 7| = 5$. Dénominateur : $\\sqrt{2^2 + 1^2 + (-2)^2} = \\sqrt{9} = 3$. Distance $= \\dfrac{5}{3}$.'
          },
          {
            id: 'ga-7-3', type: 'mcq', tag: 'Droite paramétrique', chapterId: 'tle-10',
            prompt: 'La droite $(d)$ a pour représentation paramétrique $\\begin{cases} x = 1 + 2t \\\\ y = -3t \\\\ z = 4 + t \\end{cases}$ ($t \\in \\mathbb{R}$). Quel est un vecteur directeur de $(d)$ ?',
            choices: ['$\\vec{u}(2\\,;\\,-3\\,;\\,1)$', '$\\vec{u}(1\\,;\\,0\\,;\\,4)$', '$\\vec{u}(3\\,;\\,-3\\,;\\,5)$', '$\\vec{u}(1\\,;\\,-3\\,;\\,4)$'],
            answerIndex: 0,
            hint: 'Le vecteur directeur est donné par les coefficients devant le paramètre $t$ !',
            explanation: 'Les constantes $(1\\,;\\,0\\,;\\,4)$ donnent un point de la droite ; les coefficients de $t$ donnent le vecteur directeur $\\vec{u}(2\\,;\\,-3\\,;\\,1)$.'
          },
          {
            id: 'ga-7-4', type: 'tf', tag: 'Piège Orthogonalité', chapterId: 'tle-11',
            prompt: 'Vrai ou Faux ? « Pour prouver qu’une droite est orthogonale à un plan, il suffit qu’elle soit orthogonale à une seule droite de ce plan. »',
            answerBool: false,
            hint: 'Combien de droites **sécantes** du plan faut-il vérifier ?',
            explanation: '**Faux !** Il faut montrer qu’elle est orthogonale à **deux droites sécantes** du plan (c’est-à-dire à deux vecteurs directeurs non colinéaires du plan).'
          },
          {
            id: 'ga-7-5', type: 'mcq', tag: 'Position droite-plan', chapterId: 'tle-11',
            prompt: 'Une droite de vecteur directeur $\\vec{u}$ et un plan de vecteur normal $\\vec{n}$ sont **parallèles** si et seulement si :',
            choices: ['$\\vec{u} \\cdot \\vec{n} = 0$', '$\\vec{u}$ et $\\vec{n}$ sont colinéaires', '$\\vec{u} + \\vec{n} = \\vec{0}$', '$\\|\\vec{u}\\| = \\|\\vec{n}\\|$'],
            answerIndex: 0,
            hint: 'Fais un schéma mental : $\\vec{n}$ pointe perpendiculairement au plan, donc si la droite est parallèle au plan, $\\vec{u}$ est orthogonal à $\\vec{n}$ !',
            explanation: 'Droite parallèle au plan $\\iff \\vec{u} \\perp \\vec{n} \\iff \\vec{u}\\cdot\\vec{n} = 0$. (C’est quand $\\vec{u}$ et $\\vec{n}$ sont colinéaires que la droite est perpendiculaire au plan !)'
          },
          {
            id: 'ga-7-6', type: 'input', tag: 'Orthogonalité 3D', chapterId: 'tle-11',
            prompt: 'Pour quelle valeur de $k$ les vecteurs $\\vec{u}(3\\,;\\,-2\\,;\\,k)$ et $\\vec{v}(2\\,;\\,5\\,;\\,1)$ sont-ils orthogonaux ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$k = 4$',
            accept: ['4'],
            numericValue: 4,
            hint: 'Résous $\\vec{u} \\cdot \\vec{v} = 0$.',
            explanation: '$3 \\times 2 + (-2) \\times 5 + k \\times 1 = 0 \\iff 6 - 10 + k = 0 \\iff k = 4$.'
          },
          {
            id: 'ga-7-7', type: 'mcq', tag: 'Plans perpendiculaires', chapterId: 'tle-11',
            prompt: 'Les plans $\\mathcal{P}_1 : x + 2y - z + 3 = 0$ et $\\mathcal{P}_2 : 2x - y + 4 = 0$ sont-ils perpendiculaires ?',
            choices: ['Oui, car leurs vecteurs normaux vérifient $\\vec{n}_1 \\cdot \\vec{n}_2 = 0$', 'Non, car $3 \\neq 4$', 'Oui, car ils sont parallèles', 'Non, car $\\vec{n}_1 \\cdot \\vec{n}_2 = 4$'],
            answerIndex: 0,
            hint: 'Calcule le produit scalaire entre $\\vec{n}_1(1\\,;\\,2\\,;\\,-1)$ et $\\vec{n}_2(2\\,;\\,-1\\,;\\,0)$.',
            explanation: '$\\vec{n}_1 \\cdot \\vec{n}_2 = 1(2) + 2(-1) + (-1)(0) = 2 - 2 + 0 = 0$ : les deux plans sont bien perpendiculaires !'
          },
          {
            id: 'ga-7-8', type: 'tf', tag: 'Coplanarité', chapterId: 'tle-10',
            prompt: 'Vrai ou Faux ? « Deux droites non coplanaires de l’espace n’ont aucun point d’intersection et ne sont pas parallèles. »',
            answerBool: true,
            hint: 'Dans l’espace 3D, deux droites qui ne se coupent pas ne sont pas forcément parallèles !',
            explanation: '**Vrai !** Deux droites parallèles ou sécantes sont toujours coplanaires. Des droites non coplanaires ne sont ni parallèles ni sécantes.'
          }
        ]
      },

      /* ===================================================================
         NIVEAU 8 — COMBINATOIRE, PROBABILITÉS & CONCENTRATION
         =================================================================== */
      {
        id: 'bac-lvl-8',
        number: 8,
        title: 'Combinatoire, Loi Binomiale & Concentration',
        theme: 'Probabilités Bac',
        icon: '🎲',
        isBoss: false,
        description: 'Dénombrement $\\binom{n}{k}$, arbres pondérés, loi binomiale, espérance, variance et Bienaymé-Tchebychev.',
        chapterIds: ['tle-1', 'tle-12', 'tle-13'],
        questions: [
          {
            id: 'ga-8-1', type: 'input', tag: 'Combinaisons', chapterId: 'tle-1',
            prompt: 'De combien de façons peut-on choisir simultanément $3$ délégués parmi $6$ élèves ? (Calcule $\\binom{6}{3}$.)',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$\\binom{6}{3} = 20$',
            accept: ['20'],
            numericValue: 20,
            hint: '$\\binom{6}{3} = \\dfrac{6 \\times 5 \\times 4}{3 \\times 2 \\times 1}$.',
            explanation: '$\\binom{6}{3} = \\dfrac{6 \\times 5 \\times 4}{6} = 20$ comités possibles (l’ordre ne compte pas).'
          },
          {
            id: 'ga-8-2', type: 'mcq', tag: 'Loi binomiale', chapterId: 'tle-12',
            prompt: 'Soit $X \\sim \\mathcal{B}(20\\,;\\, 0{,}3)$. Que valent son espérance $E(X)$ et sa variance $V(X)$ ?',
            choices: ['$E(X) = 6$ et $V(X) = 4{,}2$', '$E(X) = 6$ et $V(X) = 1{,}8$', '$E(X) = 0{,}3$ et $V(X) = 6$', '$E(X) = 20$ et $V(X) = 6$'],
            answerIndex: 0,
            hint: 'Pour $\\mathcal{B}(n, p)$ : $E(X) = np$ et $V(X) = np(1 - p)$.',
            explanation: '$E(X) = 20 \\times 0{,}3 = 6$ et $V(X) = 20 \\times 0{,}3 \\times 0{,}7 = 6 \\times 0{,}7 = 4{,}2$.'
          },
          {
            id: 'ga-8-3', type: 'tf', tag: 'Piège Variance', chapterId: 'tle-13',
            prompt: 'Vrai ou Faux ? « Pour deux variables aléatoires indépendantes $X$ et $Y$, on a $V(X - Y) = V(X) - V(Y)$. »',
            answerBool: false,
            hint: 'Les incertitudes se **cumulent** toujours : utilise $V(aY) = a^2 V(Y)$ avec $a = -1$ !',
            explanation: '**Faux !** $V(X - Y) = V(X) + (-1)^2 V(Y) = \\mathbf{V(X) + V(Y)}$ ! La variance ne se soustrait jamais.'
          },
          {
            id: 'ga-8-4', type: 'mcq', tag: 'Indépendance', chapterId: '1re-9',
            prompt: 'Deux événements $A$ et $B$ sont **indépendants** si et seulement si :',
            choices: ['$P(A \\cap B) = P(A) \\times P(B)$', '$P(A \\cap B) = 0$', '$P(A \\cup B) = P(A) + P(B)$', '$P(A) = P(B)$'],
            answerIndex: 0,
            hint: 'Ne confonds surtout pas « indépendants » et « incompatibles » ($A \\cap B = \\emptyset$) !',
            explanation: 'Indépendance $\\iff P(A \\cap B) = P(A)P(B)$. Incompatibilité $\\iff A \\cap B = \\emptyset$ (donc $P(A \\cap B) = 0$).'
          },
          {
            id: 'ga-8-5', type: 'input', tag: 'Parties d’un ensemble', chapterId: 'tle-1',
            prompt: 'Combien de sous-ensembles (parties) possède un ensemble à $5$ éléments (en comptant l’ensemble vide et lui-même) ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$2^5 = 32$',
            accept: ['32'],
            numericValue: 32,
            hint: 'Pour chaque élément, il y a $2$ choix : on le prend ou non.',
            explanation: 'Un ensemble de cardinal $n$ possède exactement $2^n$ parties, donc ici $2^5 = 32$.'
          },
          {
            id: 'ga-8-6', type: 'mcq', tag: 'Bienaymé-Tchebychev', chapterId: 'tle-13',
            prompt: 'Soit $X$ d’espérance $10$ et de variance $4$. Quelle majoration donne l’inégalité de Bienaymé-Tchebychev pour $P(|X - 10| \\ge 4)$ ?',
            choices: ['$\\le \\dfrac{1}{4}$ ($0{,}25$)', '$\\le 1$', '$\\le \\dfrac{1}{16}$', '$\\le \\dfrac{1}{2}$'],
            answerIndex: 0,
            hint: 'Applique $P(|X - E(X)| \\ge \\delta) \\le \\dfrac{V(X)}{\\delta^2}$ avec $\\delta = 4$.',
            explanation: '$P(|X - 10| \\ge 4) \\le \\dfrac{V(X)}{4^2} = \\dfrac{4}{16} = \\dfrac{1}{4} = 0{,}25$.'
          },
          {
            id: 'ga-8-7', type: 'mcq', tag: 'Formule de Pascal', chapterId: 'tle-1',
            prompt: 'D’après la relation de Pascal, $\\binom{8}{3} + \\binom{8}{4}$ est égal à :',
            choices: ['$\\binom{9}{4}$', '$\\binom{9}{3}$', '$\\binom{16}{7}$', '$\\binom{8}{7}$'],
            answerIndex: 0,
            hint: '$\\binom{n}{k-1} + \\binom{n}{k} = \\binom{n+1}{k}$.',
            explanation: 'En appliquant la relation de Pascal avec $n = 8$ et $k = 4$, on obtient directement $\\binom{9}{4}$.'
          },
          {
            id: 'ga-8-8', type: 'input', tag: 'Probabilité conditionnelle', chapterId: '1re-9',
            prompt: 'On donne $P(A) = 0{,}4$ et $P(A \\cap B) = 0{,}12$. Calcule $P_A(B)$ (en décimal ou fraction).',
            placeholder: 'Nombre décimal ou fraction',
            answerDisplay: '$0{,}3$',
            accept: ['0.3', '0,3', '3/10'],
            numericValue: 0.3,
            hint: '$P_A(B) = \\dfrac{P(A \\cap B)}{P(A)}$.',
            explanation: '$P_A(B) = \\dfrac{0{,}12}{0{,}4} = 0{,}3$.'
          }
        ]
      },

      /* ===================================================================
         NIVEAU 9 — MATHS EXPERTES : COMPLEXES, ARITHMÉTIQUE & MATRICES
         =================================================================== */
      {
        id: 'bac-lvl-9',
        number: 9,
        title: 'Maths Expertes : Complexes, Arithmétique & Matrices',
        theme: 'Option Maths Expertes · CPGE',
        icon: '💎',
        isBoss: false,
        description: 'Forme exponentielle, racines de l’unité, congruences, Bézout/Fermat, matrices inversibles et chaînes de Markov.',
        chapterIds: ['exp-1', 'exp-2', 'exp-4', 'exp-5', 'exp-6', 'exp-7', 'exp-9'],
        questions: [
          {
            id: 'ga-9-1', type: 'mcq', tag: 'Complexes', chapterId: 'exp-2',
            prompt: 'Quelle est la forme exponentielle du nombre complexe $z = 1 + \\mathrm{i}$ ?',
            choices: ['$\\sqrt{2}\\,\\mathrm{e}^{\\mathrm{i}\\pi/4}$', '$2\\,\\mathrm{e}^{\\mathrm{i}\\pi/4}$', '$\\sqrt{2}\\,\\mathrm{e}^{\\mathrm{i}\\pi/3}$', '$\\mathrm{e}^{\\mathrm{i}\\pi/4}$'],
            answerIndex: 0,
            hint: 'Calcule le module $\\sqrt{1^2 + 1^2}$ puis factorise !',
            explanation: '$|z| = \\sqrt{2}$ et $z = \\sqrt{2}\\left(\\dfrac{\\sqrt{2}}{2} + \\mathrm{i}\\dfrac{\\sqrt{2}}{2}\\right) = \\sqrt{2}\\,\\mathrm{e}^{\\mathrm{i}\\pi/4}$.'
          },
          {
            id: 'ga-9-2', type: 'input', tag: 'Petit théorème de Fermat', chapterId: 'exp-6',
            prompt: 'Quel est le reste de la division euclidienne de $2^6$ par $7$ ? (Astuce : petit théorème de Fermat !)',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$1$',
            accept: ['1'],
            numericValue: 1,
            hint: '$7$ est premier et ne divise pas $2$, donc $2^{7-1} \\equiv ? \\pmod{7}$.',
            explanation: 'Par le petit théorème de Fermat ($7$ premier, $7 \\nmid 2$), $2^6 \\equiv 1 \\pmod{7}$ (et en effet $64 = 9 \\times 7 + 1$).'
          },
          {
            id: 'ga-9-3', type: 'mcq', tag: 'Inverse matrice 2×2', chapterId: 'exp-7',
            prompt: 'La matrice $A = \\begin{pmatrix} 3 & 2 \\\\ 5 & 4 \\end{pmatrix}$ est-elle inversible, et que vaut son déterminant $\\det(A)$ ?',
            choices: ['Oui, $\\det(A) = 2 \\neq 0$', 'Non, $\\det(A) = 0$', 'Oui, $\\det(A) = 22$', 'Oui, $\\det(A) = -2$'],
            answerIndex: 0,
            hint: '$\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc$.',
            explanation: '$\\det(A) = 3 \\times 4 - 2 \\times 5 = 12 - 10 = 2 \\neq 0$, donc $A$ est inversible !'
          },
          {
            id: 'ga-9-4', type: 'tf', tag: 'Piège Bézout', chapterId: 'exp-5',
            prompt: 'Vrai ou Faux ? « S’il existe deux entiers $u$ et $v$ tels que $au + bv = 2$, alors $\\text{PGCD}(a, b) = 2$. »',
            answerBool: false,
            hint: 'La réciproque de Bézout ne marche que pour $1$ ! Teste $a = 5$, $b = 3$ : $5(1) + 3(-1) = 2$…',
            explanation: '**Faux !** On peut seulement conclure que $\\text{PGCD}(a, b)$ **divise** $2$ (donc vaut $1$ ou $2$). Seul $au + bv = 1$ garantit $\\text{PGCD}(a, b) = 1$ !'
          },
          {
            id: 'ga-9-5', type: 'mcq', tag: 'Racines de l’unité', chapterId: 'exp-3',
            prompt: 'Quelle est la somme $1 + j + j^2$ où $j = \\mathrm{e}^{2\\mathrm{i}\\pi/3}$ ?',
            choices: ['$0$', '$1$', '$3$', '$-1$'],
            answerIndex: 0,
            hint: 'C’est une somme géométrique de raison $j \\neq 1$ avec $j^3 = 1$ !',
            explanation: '$1 + j + j^2 = \\dfrac{1 - j^3}{1 - j} = \\dfrac{1 - 1}{1 - j} = 0$. (Propriété clé des racines $n$-ièmes de l’unité !)'
          },
          {
            id: 'ga-9-6', type: 'input', tag: 'Congruence rapide', chapterId: 'exp-4',
            prompt: 'Quel est le reste de la division euclidienne de $10^{2026}$ par $9$ ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$1$',
            accept: ['1'],
            numericValue: 1,
            hint: 'Que vaut $10$ modulo $9$ ?',
            explanation: '$10 \\equiv 1 \\pmod{9}$, donc $10^{2026} \\equiv 1^{2026} = 1 \\pmod{9}$. Le reste est **$1$**.'
          },
          {
            id: 'ga-9-7', type: 'mcq', tag: 'Chaîne de Markov', chapterId: 'exp-9',
            prompt: 'Dans une chaîne de Markov de matrice de transition $M$, que vaut la somme des coefficients de chaque **ligne** de $M$ ?',
            choices: ['$1$', '$0$', '$n$ (le nombre d’états)', 'Cela dépend des états'],
            answerIndex: 0,
            hint: 'Depuis un état donné, la somme des probabilités d’aller vers tous les états possibles vaut toujours $100\\,\\%$ !',
            explanation: 'Une matrice de transition est stochastique par lignes : chaque ligne est une loi de probabilité de somme égale à **$1$**.'
          },
          {
            id: 'ga-9-8', type: 'mcq', tag: 'Théorème de Gauss', chapterId: 'exp-5',
            prompt: 'On sait que $7$ divise $15n$. Quel théorème permet d’en déduire que $7$ divise $n$ ?',
            choices: ['Le théorème de Gauss (car $\\text{PGCD}(7, 15) = 1$)', 'Le théorème de Pythagore', 'Le petit théorème de Fermat', 'La formule du binôme'],
            answerIndex: 0,
            hint: 'Il faut vérifier que $7$ et $15$ sont premiers entre eux !',
            explanation: 'D’après le **théorème de Gauss**, comme $7 \\mid 15n$ et $\\text{PGCD}(7, 15) = 1$, on conclut immédiatement que $7 \\mid n$.'
          }
        ]
      },

      /* ===================================================================
         NIVEAU 10 — BOSS FINAL : 20/20 AU BAC & MAJORANT !
         =================================================================== */
      {
        id: 'bac-lvl-10',
        number: 10,
        title: 'BOSS FINAL — 20/20 au Bac & Mention Majorant !',
        theme: 'Synthèse Bac · Haute Précision',
        icon: '👑',
        isBoss: true,
        bossName: 'Le Grand Jury du Baccalauréat',
        description: '8 questions redoutables de niveau Bac 20/20 (Spécialité & Expertes). Garde tes vies et décroche les Félicitations du Jury !',
        chapterIds: ['tle-2', 'tle-3', 'tle-5', 'tle-6', 'tle-9', 'tle-11', 'tle-12', 'exp-2'],
        questions: [
          {
            id: 'ga-10-1', type: 'mcq', tag: 'Boss · Limite taux d’accroissement', chapterId: 'tle-6',
            prompt: 'Quelle est la limite exacte de $\\displaystyle\\lim_{x \\to 0} \\frac{\\ln(1 + x)}{x}$ ?',
            choices: ['$1$', '$0$', '$+\\infty$', '$\\mathrm{e}$'],
            answerIndex: 0,
            hint: 'Reconnais le taux d’accroissement de $g(x) = \\ln(1 + x)$ en $0$ !',
            explanation: '$\\dfrac{\\ln(1 + x) - \\ln(1)}{x - 0} \\xrightarrow[x\\to 0]{} g\'(0) = \\dfrac{1}{1 + 0} = \\mathbf{1}$.'
          },
          {
            id: 'ga-10-2', type: 'input', tag: 'Boss · Intégrale & parité', chapterId: 'tle-9',
            prompt: 'Sans aucun calcul lourd, donne la valeur exacte de $J = \\displaystyle\\int_{-5}^{5} x^3\\mathrm{e}^{-x^2}\\,\\mathrm{d}x$.',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$0$',
            accept: ['0'],
            numericValue: 0,
            hint: 'Regarde les bornes $[-5\\,;\\, 5]$ et la **parité** de la fonction $f(x) = x^3\\mathrm{e}^{-x^2}$ !',
            explanation: '$f(-x) = (-x)^3\\mathrm{e}^{-x^2} = -f(x)$ : la fonction est **impaire** sur l’intervalle symétrique $[-5\\,;\\,5]$, donc son intégrale vaut exactement **$0$** !'
          },
          {
            id: 'ga-10-3', type: 'mcq', tag: 'Boss · Complexes puissance', chapterId: 'exp-2',
            prompt: 'Que vaut $(1 + \\mathrm{i})^4$ ?',
            choices: ['$-4$', '$4$', '$4\\mathrm{i}$', '$-4\\mathrm{i}$'],
            answerIndex: 0,
            hint: 'Passe en forme exponentielle $\\left(\\sqrt{2}\\mathrm{e}^{\\mathrm{i}\\pi/4}\\right)^4$ ou calcule d’abord $(1 + \\mathrm{i})^2 = 2\\mathrm{i}$ !',
            explanation: '$(1 + \\mathrm{i})^2 = 1 + 2\\mathrm{i} - 1 = 2\\mathrm{i}$, donc $(1 + \\mathrm{i})^4 = (2\\mathrm{i})^2 = -4$.'
          },
          {
            id: 'ga-10-4', type: 'tf', tag: 'Boss · Piège Suites', chapterId: 'tle-2',
            prompt: 'Vrai ou Faux ? « Si $\\lim_{n\\to+\\infty} (u_{n+1} - u_n) = 0$, alors la suite $(u_n)$ converge. »',
            answerBool: false,
            hint: 'Teste la suite $u_n = \\ln(n)$ ou $u_n = \\sqrt{n}$ !',
            explanation: '**Faux !** Grand piège de Bac/CPGE : pour $u_n = \\sqrt{n}$, $\\sqrt{n+1} - \\sqrt{n} = \\dfrac{1}{\\sqrt{n+1}+\\sqrt{n}} \\to 0$, pourtant $u_n \\to +\\infty$ !'
          },
          {
            id: 'ga-10-5', type: 'mcq', tag: 'Boss · Équation différentielle', chapterId: 'tle-8',
            prompt: 'Soit $f$ dérivable sur $\\mathbb{R}$ vérifiant $f\'(x) = -3f(x) + 12$ et $f(0) = 10$. Quelle est la limite de $f(x)$ en $+\\infty$ ?',
            choices: ['$4$', '$12$', '$10$', '$0$'],
            answerIndex: 0,
            hint: 'Trouve la solution constante $-\\dfrac{b}{a}$ ; la partie en $\\mathrm{e}^{-3x}$ tend vers $0$ !',
            explanation: '$f(x) = 6\\mathrm{e}^{-3x} + 4$. Comme $\\lim_{x\\to+\\infty} \\mathrm{e}^{-3x} = 0$, on obtient $\\lim_{x\\to+\\infty} f(x) = 4$.'
          },
          {
            id: 'ga-10-6', type: 'mcq', tag: 'Boss · Probabilités', chapterId: 'tle-12',
            prompt: 'On répète $n$ fois de façon indépendante une épreuve de probabilité de succès $p = 0{,}2$. Quelle est la probabilité d’obtenir **au moins un** succès ?',
            choices: ['$1 - 0{,}8^n$', '$0{,}2^n$', '$1 - 0{,}2^n$', '$n \\times 0{,}2$'],
            answerIndex: 0,
            hint: 'Passe par l’événement contraire : « aucun succès » = $n$ échecs de probabilité $0{,}8$ chacun !',
            explanation: '$P(X \\ge 1) = 1 - P(X = 0) = 1 - (1 - 0{,}2)^n = 1 - 0{,}8^n$.'
          },
          {
            id: 'ga-10-7', type: 'input', tag: 'Boss · Espace 3D', chapterId: 'tle-11',
            prompt: 'Une sphère de centre $O(0\\,;\\,0\\,;\\,0)$ et de rayon $5$ est coupée par le plan d’équation $z = 3$. Quel est le **rayon** du cercle d’intersection ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$4$',
            accept: ['4'],
            numericValue: 4,
            hint: 'La distance du centre $O$ au plan $z = 3$ vaut $d = 3$. Applique Pythagore : $r^2 + d^2 = R^2$ !',
            explanation: '$x^2 + y^2 + 3^2 = 5^2 \\iff x^2 + y^2 = 25 - 9 = 16 = 4^2$. Le cercle a donc pour rayon **$r = 4$**.'
          },
          {
            id: 'ga-10-8', type: 'mcq', tag: 'Boss · Inégalité de convexité', chapterId: 'tle-5',
            prompt: 'Pour une fonction $f$ convexe sur $[a\\,;\\, b]$, comment se situe la corde reliant $A(a\\,;\\,f(a))$ à $B(b\\,;\\,f(b))$ par rapport à la courbe $\\mathcal{C}_f$ ?',
            choices: ['La corde est **au-dessus** de la courbe $\\mathcal{C}_f$', 'La corde est **en dessous** de la courbe $\\mathcal{C}_f$', 'Elles sont confondues', 'Cela dépend du signe de $f\'$'],
            answerIndex: 0,
            hint: 'Visualise la parabole $y = x^2$ : relie deux points par un segment droit !',
            explanation: 'Pour une fonction convexe ($\\cup$), la courbe est **en dessous de ses cordes** (et au-dessus de ses tangentes) : c’est la définition géométrique même de la convexité !'
          }
        ]
      }
    ]
  };
})();
