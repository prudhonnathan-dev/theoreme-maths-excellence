(function () {
  window.THEOREME_DATA = window.THEOREME_DATA || {};
  window.THEOREME_DATA.games = window.THEOREME_DATA.games || {};

  window.THEOREME_DATA.games.brevet = {
    id: 'brevet',
    title: 'L’Ascension du Brevet (DNB)',
    subtitle: '10 niveaux progressifs + Boss Final · 3 vies par niveau · 80 questions authentiques type Brevet + Mode Survie infini.',
    examLabel: 'Diplôme National du Brevet',
    accent: '#1d4ed8',
    survivalTimeSec: 25,
    ranks: [
      { minXp: 0,    name: 'Apprenti Collégien', icon: '🌱' },
      { minXp: 350,  name: 'Stratège du DNB',    icon: '🧭' },
      { minXp: 850,  name: 'Mention Bien',       icon: '🥈' },
      { minXp: 1500, name: 'Mention Très Bien',  icon: '🥇' },
      { minXp: 2300, name: 'Major du Brevet',    icon: '🏆' }
    ],
    levels: [
      /* ===================================================================
         NIVEAU 1 — CALCUL, FRACTIONS & PUISSANCES
         =================================================================== */
      {
        id: 'br-lvl-1',
        number: 1,
        title: 'Calcul, Fractions & Puissances',
        theme: 'Socle DNB · Nombres',
        icon: '🔢',
        isBoss: false,
        description: 'Priorités opératoires, nombres relatifs, fractions irréductibles et écriture scientifique.',
        chapterIds: ['6e-1', '5e-1', '4e-1', '4e-2'],
        questions: [
          {
            id: 'gb-1-1', type: 'mcq', tag: 'Priorités', chapterId: '5e-1',
            prompt: 'Quelle est la valeur exacte de $A = 5 - 3 \\times (2 - 6)$ ?',
            choices: ['$17$', '$-8$', '$-7$', '$7$'],
            answerIndex: 0,
            hint: 'Calcule d’abord la parenthèse $(2 - 6)$, puis multiplie par $-3$.',
            explanation: '$(2 - 6) = -4$, puis $-3 \\times (-4) = +12$, et enfin $5 + 12 = 17$.'
          },
          {
            id: 'gb-1-2', type: 'tf', tag: 'Piège Jury', chapterId: '4e-2',
            prompt: 'Vrai ou Faux ? « $(-5)^2$ et $-5^2$ donnent le même résultat. »',
            answerBool: false,
            hint: 'Attention aux parenthèses : le carré porte-t-il sur le signe moins ?',
            explanation: '**Faux !** $(-5)^2 = (-5) \\times (-5) = +25$, alors que $-5^2 = -(5 \\times 5) = -25$.'
          },
          {
            id: 'gb-1-3', type: 'input', tag: 'Fractions', chapterId: '4e-1',
            prompt: 'Calcule et donne le résultat sous forme de fraction irréductible (ou décimale) : $\\dfrac{3}{4} + \\dfrac{5}{4} \\times \\dfrac{2}{5}$.',
            placeholder: 'Fraction irréductible ou décimal',
            answerDisplay: '$\\dfrac{5}{4}$ (ou $1{,}25$)',
            accept: ['5/4', '1.25', '1,25'],
            numericValue: 1.25,
            hint: 'La multiplication est prioritaire ! Simplifie $\\dfrac{5}{4} \\times \\dfrac{2}{5}$ par $5$.',
            explanation: '$\\dfrac{5}{4} \\times \\dfrac{2}{5} = \\dfrac{2}{4}$, puis $\\dfrac{3}{4} + \\dfrac{2}{4} = \\dfrac{5}{4} = 1{,}25$.'
          },
          {
            id: 'gb-1-4', type: 'mcq', tag: 'Écriture scientifique', chapterId: '4e-2',
            prompt: 'Quelle est l’écriture scientifique du nombre $0{,}00047$ ?',
            choices: ['$4{,}7 \\times 10^{-4}$', '$47 \\times 10^{-5}$', '$4{,}7 \\times 10^{4}$', '$0{,}47 \\times 10^{-3}$'],
            answerIndex: 0,
            hint: 'Le nombre devant $10^n$ doit être compris entre $1$ inclus et $10$ exclu.',
            explanation: 'Pour passer de $4{,}7$ à $0{,}00047$, on décale la virgule de $4$ rangs vers la gauche : $0{,}00047 = 4{,}7 \\times 10^{-4}$.'
          },
          {
            id: 'gb-1-5', type: 'mcq', tag: 'Puissances de 10', chapterId: '4e-2',
            prompt: 'À quoi est égal le quotient $\\dfrac{10^5 \\times 10^{-2}}{10^{-4}}$ ?',
            choices: ['$10^7$', '$10^{-1}$', '$10^3$', '$10^{11}$'],
            answerIndex: 0,
            hint: 'On additionne les exposants au numérateur, puis on soustrait celui du dénominateur (attention au double signe moins !).',
            explanation: 'Au numérateur : $10^{5 + (-2)} = 10^3$. Ensuite $\\dfrac{10^3}{10^{-4}} = 10^{3 - (-4)} = 10^{3 + 4} = 10^7$.'
          },
          {
            id: 'gb-1-6', type: 'input', tag: 'Division de fractions', chapterId: '4e-1',
            prompt: 'Calcule : $\\dfrac{3}{5} \\div \\dfrac{9}{10}$. (Donne la fraction irréductible.)',
            placeholder: 'Fraction irréductible (a/b)',
            answerDisplay: '$\\dfrac{2}{3}$',
            accept: ['2/3'],
            numericValue: 2 / 3,
            hint: 'Diviser par une fraction revient à multiplier par son inverse.',
            explanation: '$\\dfrac{3}{5} \\div \\dfrac{9}{10} = \\dfrac{3}{5} \\times \\dfrac{10}{9} = \\dfrac{30}{45} = \\dfrac{2}{3}$.'
          },
          {
            id: 'gb-1-7', type: 'mcq', tag: 'Relatifs', chapterId: '5e-1',
            prompt: 'Il fait $-4\\,^\\circ\\text{C}$ à 6h du matin et la température monte jusqu’à $+11\\,^\\circ\\text{C}$ à midi. De combien de degrés a-t-elle augmenté ?',
            choices: ['$15\\,^\\circ\\text{C}$', '$7\\,^\\circ\\text{C}$', '$14\\,^\\circ\\text{C}$', '$-15\\,^\\circ\\text{C}$'],
            answerIndex: 0,
            hint: 'Calcule l’écart : température finale moins température initiale.',
            explanation: '$11 - (-4) = 11 + 4 = 15\\,^\\circ\\text{C}$ (on monte de $4$ degrés jusqu’à $0$, puis encore de $11$).'
          },
          {
            id: 'gb-1-8', type: 'tf', tag: 'Puissances', chapterId: '4e-2',
            prompt: 'Vrai ou Faux ? « $2^3 + 2^3 = 2^4$. »',
            answerBool: true,
            hint: 'Combien y a-t-il de fois $2^3$ dans la somme $2^3 + 2^3$ ?',
            explanation: '**Vrai !** $2^3 + 2^3 = 2 \\times 2^3 = 2^1 \\times 2^3 = 2^4$ (soit $8 + 8 = 16$). Attention en revanche : $2^3 + 2^3 \\neq 2^6$ !'
          }
        ]
      },

      /* ===================================================================
         NIVEAU 2 — ARITHMÉTIQUE & DIVISIBILITÉ
         =================================================================== */
      {
        id: 'br-lvl-2',
        number: 2,
        title: 'Arithmétique, Nombres Premiers & Lots',
        theme: 'Classique DNB · Arithmétique',
        icon: '🧩',
        isBoss: false,
        description: 'Décomposition en facteurs premiers, PGCD, partage en lots identiques et engrenages.',
        chapterIds: ['6e-1', '3e-1'],
        questions: [
          {
            id: 'gb-2-1', type: 'tf', tag: 'Piège Jury', chapterId: '3e-1',
            prompt: 'Vrai ou Faux ? « Le nombre $1$ est un nombre premier. »',
            answerBool: false,
            hint: 'Combien de diviseurs distincts doit avoir un nombre premier ?',
            explanation: '**Faux !** Un nombre premier possède **exactement deux** diviseurs positifs ($1$ et lui-même). Or $1$ n’a qu’un seul diviseur : lui-même.'
          },
          {
            id: 'gb-2-2', type: 'mcq', tag: 'Décomposition', chapterId: '3e-1',
            prompt: 'Quelle est la décomposition en produit de facteurs premiers de $120$ ?',
            choices: ['$2^3 \\times 3 \\times 5$', '$2^2 \\times 3 \\times 10$', '$2^3 \\times 15$', '$2^2 \\times 3^2 \\times 5$'],
            answerIndex: 0,
            hint: 'Chaque facteur de la décomposition doit être un nombre premier !',
            explanation: '$120 = 12 \\times 10 = (2^2 \\times 3) \\times (2 \\times 5) = 2^3 \\times 3 \\times 5$. (Ni $10$ ni $15$ ne sont premiers.)'
          },
          {
            id: 'gb-2-3', type: 'input', tag: 'Partage en lots', chapterId: '3e-1',
            prompt: 'Un pâtissier dispose de $84$ macarons au chocolat et $60$ macarons à la framboise. Il veut faire le **nombre maximal** de boîtes identiques sans reste. Combien de boîtes peut-il faire ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$12$ boîtes',
            accept: ['12'],
            numericValue: 12,
            hint: 'Le nombre maximal de boîtes est le plus grand diviseur commun (PGCD) de $84$ et $60$.',
            explanation: '$84 = 2^2 \\times 3 \\times 7$ et $60 = 2^2 \\times 3 \\times 5$. Les facteurs communs donnent $\\text{PGCD}(84, 60) = 2^2 \\times 3 = 12$ boîtes (contenant chacune $7$ chocolat et $5$ framboise).'
          },
          {
            id: 'gb-2-4', type: 'mcq', tag: 'Engrenages DNB', chapterId: '3e-1',
            prompt: 'Une roue A a $12$ dents et une roue B a $18$ dents. Au bout de combien de tours complets de la roue A reviennent-elles ensemble en position initiale ?',
            choices: ['$3$ tours', '$2$ tours', '$6$ tours', '$36$ tours'],
            answerIndex: 0,
            hint: 'Cherche d’abord le plus petit multiple commun (PPCM) de $12$ et $18$ dents, puis divise par $12$.',
            explanation: '$\\text{PPCM}(12, 18) = 36$ dents. La roue A effectue donc $36 \\div 12 = 3$ tours (pendant que B fait $2$ tours).'
          },
          {
            id: 'gb-2-5', type: 'mcq', tag: 'Critères', chapterId: '6e-1',
            prompt: 'Par quels nombres parmi $2, 3, 5, 9$ le nombre $4\\,185$ est-il divisible ?',
            choices: ['Par $3$, $5$ et $9$', 'Par $3$ et $5$ seulement', 'Par $2$, $3$ et $5$', 'Par $5$ seulement'],
            answerIndex: 0,
            hint: 'Il finit par $5$, et que vaut la somme de ses chiffres $4 + 1 + 8 + 5$ ?',
            explanation: '$4\\,185$ est impair (pas divisible par $2$), finit par $5$ (divisible par $5$), et $4 + 1 + 8 + 5 = 18$ qui est multiple de $3$ et de $9$.'
          },
          {
            id: 'gb-2-6', type: 'input', tag: 'Fraction irréductible', chapterId: '3e-1',
            prompt: 'Rends irréductible la fraction $\\dfrac{126}{180}$.',
            placeholder: 'Fraction irréductible (a/b)',
            answerDisplay: '$\\dfrac{7}{10}$',
            accept: ['7/10', '0.7', '0,7'],
            numericValue: 0.7,
            hint: 'Simplifie d’abord par $2$, puis par $9$ (donc par $18$ au total).',
            explanation: '$126 = 18 \\times 7$ et $180 = 18 \\times 10$, donc $\\dfrac{126}{180} = \\dfrac{7}{10}$ ($7$ et $10$ sont premiers entre eux).'
          },
          {
            id: 'gb-2-7', type: 'mcq', tag: 'Division euclidienne', chapterId: '6e-1',
            prompt: 'On écrit $157 = 12 \\times 12 + 13$. Est-ce la division euclidienne de $157$ par $12$ ?',
            choices: ['Non, car le reste $13$ est plus grand que le diviseur $12$', 'Oui, car l’égalité est juste', 'Non, car le quotient doit être impair', 'Oui, car $13 < 157$'],
            answerIndex: 0,
            hint: 'Vérifie toujours la règle d’or sur le reste : $0 \\le r < b$ !',
            explanation: 'Le reste doit être **strictement inférieur** au diviseur ($r < 12$). La vraie division euclidienne est $157 = 12 \\times 13 + 1$.'
          },
          {
            id: 'gb-2-8', type: 'tf', tag: 'Nombres premiers', chapterId: '3e-1',
            prompt: 'Vrai ou Faux ? « $51$ est un nombre premier. »',
            answerBool: false,
            hint: 'Calcule la somme des chiffres de $51$ !',
            explanation: '**Faux !** $5 + 1 = 6$, donc $51$ est divisible par $3$ : $51 = 3 \\times 17$. Un piège très classique !'
          }
        ]
      },

      /* ===================================================================
         NIVEAU 3 — PROPORTIONNALITÉ, POURCENTAGES & VITESSES
         =================================================================== */
      {
        id: 'br-lvl-3',
        number: 3,
        title: 'Proportionnalité, Pourcentages & Vitesses',
        theme: 'Vie courante · DNB',
        icon: '📊',
        isBoss: false,
        description: 'Hausses et baisses successives, vitesses moyennes, échelles et ratios.',
        chapterIds: ['6e-3', '5e-6', '4e-6', '3e-4'],
        questions: [
          {
            id: 'gb-3-1', type: 'tf', tag: 'Piège Classique', chapterId: '3e-4',
            prompt: 'Vrai ou Faux ? « Un prix qui augmente de $20\\,\\%$ puis baisse de $20\\,\\%$ revient exactement à son prix de départ. »',
            answerBool: false,
            hint: 'Multiplie les deux coefficients multiplicateurs : $1{,}20 \\times 0{,}80$.',
            explanation: '**Faux !** $1{,}20 \\times 0{,}80 = 0{,}96$, soit une baisse globale de **$4\\,\\%$** (un article à $100\\text{ €}$ passe à $120\\text{ €}$ puis à $96\\text{ €}$).'
          },
          {
            id: 'gb-3-2', type: 'input', tag: 'Soldes', chapterId: '3e-4',
            prompt: 'Une veste à $80\\text{ €}$ est soldée à $-30\\,\\%$. Quel est son nouveau prix (en €) ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$56\\text{ €}$',
            accept: ['56'],
            numericValue: 56,
            hint: 'Baisser de $30\\,\\%$ revient à multiplier par $1 - 0{,}30 = 0{,}70$.',
            explanation: '$80 \\times 0{,}70 = 56\\text{ €}$ (on économise $24\\text{ €}$).'
          },
          {
            id: 'gb-3-3', type: 'mcq', tag: 'Retour en arrière', chapterId: '3e-4',
            prompt: 'Après une réduction de $20\\,\\%$, un vélo coûte $240\\text{ €}$. Quel était son prix **avant** la réduction ?',
            choices: ['$300\\text{ €}$', '$288\\text{ €}$', '$260\\text{ €}$', '$192\\text{ €}$'],
            answerIndex: 0,
            hint: 'Attention : on ne rajoute pas $20\\,\\%$ ! Si $P \\times 0{,}80 = 240$, comment retrouver $P$ ?',
            explanation: 'Le prix initial $P$ vérifie $P \\times 0{,}80 = 240$, donc $P = \\dfrac{240}{0{,}80} = 300\\text{ €}$.'
          },
          {
            id: 'gb-3-4', type: 'input', tag: 'Vitesse moyenne', chapterId: '4e-6',
            prompt: 'Un train parcourt $180\\text{ km}$ en $1\\text{ h } 30\\text{ min}$. Quelle est sa vitesse moyenne en $\\text{km/h}$ ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$120\\text{ km/h}$',
            accept: ['120'],
            numericValue: 120,
            hint: 'Convertis d’abord $1\\text{ h } 30\\text{ min}$ en heures décimales : $1{,}5\\text{ h}$ (jamais $1{,}3\\text{ h}$ !).',
            explanation: '$1\\text{ h } 30\\text{ min} = 1{,}5\\text{ h}$, donc $v = \\dfrac{d}{t} = \\dfrac{180}{1{,}5} = 120\\text{ km/h}$.'
          },
          {
            id: 'gb-3-5', type: 'mcq', tag: 'Conversion durée', chapterId: '4e-6',
            prompt: 'À quelle durée correspond $2{,}25\\text{ heures}$ ?',
            choices: ['$2\\text{ h } 15\\text{ min}$', '$2\\text{ h } 25\\text{ min}$', '$2\\text{ h } 40\\text{ min}$', '$2\\text{ h } 30\\text{ min}$'],
            answerIndex: 0,
            hint: 'Multiplie la partie décimale $0{,}25$ par $60$ minutes !',
            explanation: '$0{,}25\\text{ h} = \\dfrac{1}{4}\\text{ h} = 15\\text{ min}$, donc $2{,}25\\text{ h} = 2\\text{ h } 15\\text{ min}$.'
          },
          {
            id: 'gb-3-6', type: 'input', tag: 'Échelle', chapterId: '6e-3',
            prompt: 'Sur une carte à l’échelle $\\dfrac{1}{25\\,000}$, deux villages sont séparés de $6\\text{ cm}$. Quelle distance réelle les sépare, **en km** ?',
            placeholder: 'Nombre décimal ou fraction',
            answerDisplay: '$1{,}5\\text{ km}$',
            accept: ['1.5', '1,5', '3/2'],
            numericValue: 1.5,
            hint: '$1\\text{ cm}$ sur la carte vaut $25\\,000\\text{ cm}$ en réalité. Convertis le résultat en km ($1\\text{ km} = 100\\,000\\text{ cm}$).',
            explanation: '$6 \\times 25\\,000 = 150\\,000\\text{ cm} = 1\\,500\\text{ m} = 1{,}5\\text{ km}$.'
          },
          {
            id: 'gb-3-7', type: 'mcq', tag: 'Ratio', chapterId: '5e-6',
            prompt: 'Pour faire un sirop, on mélange eau et grenadine dans le ratio $5 : 2$. Pour $350\\text{ mL}$ de mélange au total, quel volume de grenadine faut-il ?',
            choices: ['$100\\text{ mL}$', '$140\\text{ mL}$', '$70\\text{ mL}$', '$250\\text{ mL}$'],
            answerIndex: 0,
            hint: 'Il y a $5 + 2 = 7$ parts égales au total ! Combien vaut $1$ part ?',
            explanation: 'Il y a $7$ parts au total, donc $1$ part vaut $350 \\div 7 = 50\\text{ mL}$. La grenadine représente $2$ parts : $2 \\times 50 = 100\\text{ mL}$.'
          },
          {
            id: 'gb-3-8', type: 'mcq', tag: 'Coefficient multiplicateur', chapterId: '3e-4',
            prompt: 'Multiplier un nombre par $1{,}08$ correspond à :',
            choices: ['Une augmentation de $8\\,\\%$', 'Une augmentation de $108\\,\\%$', 'Une augmentation de $0{,}8\\,\\%$', 'Une baisse de $8\\,\\%$'],
            answerIndex: 0,
            hint: 'Écris $1{,}08 = 1 + \\dfrac{t}{100}$.',
            explanation: '$1{,}08 = 1 + 0{,}08 = 1 + \\dfrac{8}{100}$, ce qui correspond exactement à une hausse de $8\\,\\%$.'
          }
        ]
      },

      /* ===================================================================
         NIVEAU 4 — CALCUL LITTÉRAL & ÉQUATIONS
         =================================================================== */
      {
        id: 'br-lvl-4',
        number: 4,
        title: 'Calcul Littéral, Identités & Équations',
        theme: 'Algèbre DNB',
        icon: '📐',
        isBoss: false,
        description: 'Développer, factoriser avec $a^2 - b^2$, équations produit nul et programmes de calcul.',
        chapterIds: ['4e-3', '3e-2'],
        questions: [
          {
            id: 'gb-4-1', type: 'tf', tag: 'Piège Jury', chapterId: '3e-2',
            prompt: 'Vrai ou Faux ? « Pour tout nombre $x$, on a $(x + 3)^2 = x^2 + 9$. »',
            answerBool: false,
            hint: 'Teste avec $x = 1$ ou développe $(x + 3)(x + 3)$ !',
            explanation: '**Faux !** On a oublié le double produit : $(x + 3)^2 = x^2 + 6x + 9$. (Pour $x = 1$, $4^2 = 16 \\neq 10$.)'
          },
          {
            id: 'gb-4-2', type: 'mcq', tag: 'Factorisation', chapterId: '3e-2',
            prompt: 'Quelle est la forme factorisée de $9x^2 - 16$ ?',
            choices: ['$(3x - 4)(3x + 4)$', '$(9x - 4)(9x + 4)$', '$(3x - 4)^2$', '$(3x - 8)(3x + 8)$'],
            answerIndex: 0,
            hint: 'Reconnais l’identité remarquable $a^2 - b^2 = (a - b)(a + b)$ avec $a = 3x$ et $b = 4$.',
            explanation: '$9x^2 - 16 = (3x)^2 - 4^2 = (3x - 4)(3x + 4)$.'
          },
          {
            id: 'gb-4-3', type: 'mcq', tag: 'Équation produit nul', chapterId: '3e-2',
            prompt: 'Quelles sont les solutions de l’équation $(2x - 6)(x + 5) = 0$ ?',
            choices: ['$x = 3$ et $x = -5$', '$x = -3$ et $x = 5$', '$x = 6$ et $x = -5$', '$x = 3$ seulement'],
            answerIndex: 0,
            hint: 'Un produit est nul si et seulement si au moins un de ses facteurs est nul.',
            explanation: '$2x - 6 = 0 \\iff x = 3$, ou $x + 5 = 0 \\iff x = -5$. Les deux solutions sont $3$ et $-5$.'
          },
          {
            id: 'gb-4-4', type: 'input', tag: 'Équation 1er degré', chapterId: '4e-3',
            prompt: 'Résous l’équation : $5x - 7 = 2x + 8$. Quelle est la valeur de $x$ ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$x = 5$',
            accept: ['5'],
            numericValue: 5,
            hint: 'Regroupe les $x$ à gauche et les nombres à droite.',
            explanation: '$5x - 2x = 8 + 7 \\iff 3x = 15 \\iff x = 5$.'
          },
          {
            id: 'gb-4-5', type: 'mcq', tag: 'Développement', chapterId: '4e-3',
            prompt: 'Développe et réduis : $B = (2x - 1)(x + 4)$.',
            choices: ['$2x^2 + 7x - 4$', '$2x^2 + 9x - 4$', '$2x^2 - 4$', '$2x^2 + 7x + 4$'],
            answerIndex: 0,
            hint: 'Utilise la double distributivité : $4$ produits à additionner.',
            explanation: '$B = 2x \\cdot x + 2x \\cdot 4 - 1 \\cdot x - 1 \\cdot 4 = 2x^2 + 8x - x - 4 = 2x^2 + 7x - 4$.'
          },
          {
            id: 'gb-4-6', type: 'mcq', tag: 'Équation $x^2 = a$', chapterId: '3e-2',
            prompt: 'Quelles sont toutes les solutions réelles de l’équation $x^2 = 49$ ?',
            choices: ['$7$ et $-7$', '$7$ seulement', '$49$ et $-49$', 'Aucune solution'],
            answerIndex: 0,
            hint: 'N’oublie jamais la solution négative quand $a > 0$ !',
            explanation: 'Comme $49 > 0$, l’équation $x^2 = 49$ a deux solutions : $\\sqrt{49} = 7$ et $-\\sqrt{49} = -7$.'
          },
          {
            id: 'gb-4-7', type: 'mcq', tag: 'Facteur commun', chapterId: '3e-2',
            prompt: 'Factorise $E = (x + 2)(3x - 1) + (x + 2)(x + 5)$.',
            choices: ['$(x + 2)(4x + 4)$', '$(x + 2)(2x - 6)$', '$(x + 2)^2(4x + 4)$', '$(x + 2)(3x + 4)$'],
            answerIndex: 0,
            hint: 'Le facteur commun est $(x + 2)$ : additionne ce qui reste entre crochets.',
            explanation: '$E = (x + 2)\\big[(3x - 1) + (x + 5)\\big] = (x + 2)(4x + 4) = 4(x + 2)(x + 1)$.'
          },
          {
            id: 'gb-4-8', type: 'input', tag: 'Programme de calcul', chapterId: '3e-2',
            prompt: 'Programme : « Choisir un nombre $x$, lui ajouter $2$, puis élever le résultat au carré et soustraire $4$. » Quel résultat obtient-on si l’on choisit $x = -5$ ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$5$',
            accept: ['5'],
            numericValue: 5,
            hint: 'Suis chaque étape avec $x = -5$ : attention au carré d’un nombre négatif !',
            explanation: '$-5 + 2 = -3$, puis $(-3)^2 = 9$, et $9 - 4 = 5$.'
          }
        ]
      },

      /* ===================================================================
         NIVEAU 5 — FONCTIONS, GRAPHIQUES & TABLEUR
         =================================================================== */
      {
        id: 'br-lvl-5',
        number: 5,
        title: 'Fonctions, Affines & Tableur',
        theme: 'Analyse Collège · DNB',
        icon: '📈',
        isBoss: false,
        description: 'Images, antécédents, fonctions linéaires et affines, et formules de tableur.',
        chapterIds: ['3e-3', '3e-4'],
        questions: [
          {
            id: 'gb-5-1', type: 'input', tag: 'Image', chapterId: '3e-3',
            prompt: 'Soit $f(x) = 2x^2 - 3x + 1$. Calcule l’image de $-2$ par $f$.',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$f(-2) = 15$',
            accept: ['15'],
            numericValue: 15,
            hint: 'Attention aux signes : $(-2)^2 = +4$ et $-3 \\times (-2) = +6$.',
            explanation: '$f(-2) = 2 \\times (-2)^2 - 3 \\times (-2) + 1 = 2 \\times 4 + 6 + 1 = 8 + 6 + 1 = 15$.'
          },
          {
            id: 'gb-5-2', type: 'input', tag: 'Antécédent', chapterId: '3e-3',
            prompt: 'Soit $g(x) = 3x - 5$. Quel est l’antécédent de $10$ par $g$ ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$5$',
            accept: ['5'],
            numericValue: 5,
            hint: 'Chercher l’antécédent de $10$, c’est résoudre $g(x) = 10$ (et non calculer $g(10)$ !).',
            explanation: '$3x - 5 = 10 \\iff 3x = 15 \\iff x = 5$. Donc l’antécédent de $10$ est $5$.'
          },
          {
            id: 'gb-5-3', type: 'tf', tag: 'Vocabulaire', chapterId: '3e-3',
            prompt: 'Vrai ou Faux ? « Sur un graphique, l’image d’un nombre se lit sur l’axe vertical (des ordonnées). »',
            answerBool: true,
            hint: 'Retiens : $x$ = antécédent (abscisses, horizontal), $f(x)$ = image (ordonnées, vertical).',
            explanation: '**Vrai !** Les antécédents sont sur l’axe horizontal (abscisses) et les images sur l’axe vertical (ordonnées).'
          },
          {
            id: 'gb-5-4', type: 'mcq', tag: 'Fonction linéaire', chapterId: '3e-4',
            prompt: 'Parmi ces fonctions, laquelle est **linéaire** (modélise une situation de proportionnalité) ?',
            choices: ['$f(x) = -4x$', '$g(x) = 3x + 1$', '$h(x) = 2x^2$', '$k(x) = 5$'],
            answerIndex: 0,
            hint: 'Une fonction linéaire s’écrit $x \\mapsto ax$ (sans constante ajoutée ni carré).',
            explanation: 'Seule $f(x) = -4x$ est de la forme $ax$. Sa droite passe par l’origine $O(0\\,;\\,0)$.'
          },
          {
            id: 'gb-5-5', type: 'mcq', tag: 'Tableur DNB', chapterId: '3e-3',
            prompt: 'Dans un tableur, la cellule `B1` contient la valeur de $x$. Quelle formule saisir en `B2` pour calculer $f(x) = 3x^2 - 4$ ?',
            choices: ['`=3*B1^2-4`', '`3*B1^2-4`', '`=3x^2-4`', '`=3*B1*2-4`'],
            answerIndex: 0,
            hint: 'Une formule de tableur commence TOUJOURS par le signe `=` et utilise la référence `B1` !',
            explanation: 'Au Brevet, le signe `=` au début est obligatoire, `*` indique la multiplication et `B1^2` (ou `B1*B1`) élève `B1` au carré.'
          },
          {
            id: 'gb-5-6', type: 'mcq', tag: 'Droite affine', chapterId: '3e-4',
            prompt: 'La droite représentant $f(x) = -2x + 7$ coupe l’axe des ordonnées au point de coordonnées :',
            choices: ['$(0\\,;\\, 7)$', '$(7\\,;\\, 0)$', '$(0\\,;\\, -2)$', '$(-2\\,;\\, 7)$'],
            answerIndex: 0,
            hint: 'Sur l’axe des ordonnées, l’abscisse vaut $x = 0$. Calcule $f(0)$ !',
            explanation: '$f(0) = -2 \\times 0 + 7 = 7$. C’est l’ordonnée à l’origine : le point est $(0\\,;\\, 7)$.'
          },
          {
            id: 'gb-5-7', type: 'input', tag: 'Coefficient directeur', chapterId: '3e-4',
            prompt: 'Une fonction affine $f$ vérifie $f(1) = 4$ et $f(3) = 10$. Quel est son coefficient directeur $a$ ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$a = 3$',
            accept: ['3'],
            numericValue: 3,
            hint: 'Utilise la formule $a = \\dfrac{f(x_2) - f(x_1)}{x_2 - x_1}$.',
            explanation: '$a = \\dfrac{f(3) - f(1)}{3 - 1} = \\dfrac{10 - 4}{2} = \\dfrac{6}{2} = 3$.'
          },
          {
            id: 'gb-5-8', type: 'tf', tag: 'Courbe', chapterId: '3e-3',
            prompt: 'Vrai ou Faux ? « Le point $A(2\\,;\\, 5)$ appartient à la courbe de $f(x) = x^2 + 1$. »',
            answerBool: true,
            hint: 'Calcule $f(2)$ et compare avec l’ordonnée $5$ !',
            explanation: '**Vrai !** $f(2) = 2^2 + 1 = 5 = y_A$, donc $A$ appartient bien à la courbe de $f$.'
          }
        ]
      },

      /* ===================================================================
         NIVEAU 6 — PYTHAGORE & RÉCIPROQUE
         =================================================================== */
      {
        id: 'br-lvl-6',
        number: 6,
        title: 'Théorème de Pythagore & Réciproque',
        theme: 'Géométrie · Triangle rectangle',
        icon: '📏',
        isBoss: false,
        description: 'Calculer l’hypoténuse ou un côté de l’angle droit, prouver qu’un triangle est rectangle ou non.',
        chapterIds: ['4e-4'],
        questions: [
          {
            id: 'gb-6-1', type: 'input', tag: 'Hypoténuse', chapterId: '4e-4',
            prompt: 'Le triangle $ABC$ est rectangle en $A$ avec $AB = 6\\text{ cm}$ et $AC = 8\\text{ cm}$. Quelle est la longueur $BC$ (en cm) ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$10\\text{ cm}$',
            accept: ['10'],
            numericValue: 10,
            hint: 'L’hypoténuse est $[BC]$, donc $BC^2 = AB^2 + AC^2$.',
            explanation: '$BC^2 = 6^2 + 8^2 = 36 + 64 = 100$, donc $BC = \\sqrt{100} = 10\\text{ cm}$.'
          },
          {
            id: 'gb-6-2', type: 'input', tag: 'Côté de l’angle droit', chapterId: '4e-4',
            prompt: 'Le triangle $DEF$ est rectangle en $D$ avec $EF = 13\\text{ cm}$ et $DE = 5\\text{ cm}$. Quelle est la longueur $DF$ (en cm) ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$12\\text{ cm}$',
            accept: ['12'],
            numericValue: 12,
            hint: 'Attention ! $[EF]$ est l’hypoténuse : il faut **soustraire** les carrés !',
            explanation: '$DF^2 = EF^2 - DE^2 = 13^2 - 5^2 = 169 - 25 = 144$, donc $DF = \\sqrt{144} = 12\\text{ cm}$.'
          },
          {
            id: 'gb-6-3', type: 'tf', tag: 'Réciproque', chapterId: '4e-4',
            prompt: 'Vrai ou Faux ? « Un triangle de côtés $7\\text{ cm}$, $24\\text{ cm}$ et $25\\text{ cm}$ est rectangle. »',
            answerBool: true,
            hint: 'Compare le carré du plus grand côté ($25^2$) à la somme des carrés des deux autres ($7^2 + 24^2$).',
            explanation: '**Vrai !** $25^2 = 625$ et $7^2 + 24^2 = 49 + 576 = 625$. D’après la réciproque du théorème de Pythagore, il est bien rectangle !'
          },
          {
            id: 'gb-6-4', type: 'mcq', tag: 'Rédaction Brevet', chapterId: '4e-4',
            prompt: 'On a calculé séparément $BC^2 = 100$ et $AB^2 + AC^2 = 98$. Quel résultat cite-t-on pour conclure que $ABC$ n’est pas rectangle ?',
            choices: ['Le théorème de Pythagore (ou sa contraposée)', 'La réciproque du théorème de Pythagore', 'Le théorème de Thalès', 'L’inégalité triangulaire'],
            answerIndex: 0,
            hint: 'La réciproque sert uniquement quand il y a **égalité** !',
            explanation: 'Quand l’égalité est fausse ($BC^2 \\neq AB^2 + AC^2$), on conclut par le **théorème de Pythagore** (ou sa contraposée) que le triangle n’est pas rectangle — jamais par la réciproque !'
          },
          {
            id: 'gb-6-5', type: 'mcq', tag: 'Carré & diagonale', chapterId: '4e-4',
            prompt: 'Quelle est la longueur exacte de la diagonale d’un carré de côté $5\\text{ cm}$ ?',
            choices: ['$\\sqrt{50}\\text{ cm}$ (soit $5\\sqrt{2}\\text{ cm}$)', '$10\\text{ cm}$', '$\\sqrt{10}\\text{ cm}$', '$25\\text{ cm}$'],
            answerIndex: 0,
            hint: 'La diagonale est l’hypoténuse d’un triangle rectangle isocèle de côtés $5$ et $5$.',
            explanation: '$d^2 = 5^2 + 5^2 = 25 + 25 = 50$, donc $d = \\sqrt{50} = 5\\sqrt{2} \\approx 7{,}07\\text{ cm}$.'
          },
          {
            id: 'gb-6-6', type: 'mcq', tag: 'Échelle contre un mur', chapterId: '4e-4',
            prompt: 'Une échelle de $5\\text{ m}$ est posée contre un mur vertical ; son pied est à $3\\text{ m}$ du mur. À quelle hauteur atteint-elle le mur ?',
            choices: ['$4\\text{ m}$', '$2\\text{ m}$', '$\\sqrt{34}\\text{ m}$', '$3{,}5\\text{ m}$'],
            answerIndex: 0,
            hint: 'L’échelle est l’hypoténuse ($5\\text{ m}$), pas un côté de l’angle droit !',
            explanation: '$h^2 = 5^2 - 3^2 = 25 - 9 = 16$, donc $h = 4\\text{ m}$.'
          },
          {
            id: 'gb-6-7', type: 'tf', tag: 'Piège Jury', chapterId: '4e-4',
            prompt: 'Vrai ou Faux ? « Dans un triangle rectangle en $B$, l’égalité de Pythagore est $AB^2 + BC^2 = AC^2$. »',
            answerBool: true,
            hint: 'Quel côté est en face de l’angle droit $B$ ?',
            explanation: '**Vrai !** L’angle droit est en $B$, donc l’hypoténuse est le côté opposé $[AC]$, et on a bien $AC^2 = AB^2 + BC^2$.'
          },
          {
            id: 'gb-6-8', type: 'input', tag: 'Triangle rectangle', chapterId: '4e-4',
            prompt: 'Un écran rectangulaire mesure $16\\text{ cm}$ de large sur $12\\text{ cm}$ de haut. Quelle est la longueur de sa diagonale (en cm) ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$20\\text{ cm}$',
            accept: ['20'],
            numericValue: 20,
            hint: 'Applique Pythagore au triangle rectangle formé par la largeur, la hauteur et la diagonale.',
            explanation: '$d^2 = 16^2 + 12^2 = 256 + 144 = 400$, donc $d = \\sqrt{400} = 20\\text{ cm}$.'
          }
        ]
      },

      /* ===================================================================
         NIVEAU 7 — THALÈS, SEMBLABLES & HOMOTHÉTIES
         =================================================================== */
      {
        id: 'br-lvl-7',
        number: 7,
        title: 'Thalès, Homothéties & Agrandissements',
        theme: 'Géométrie · Proportionnalité',
        icon: '🦋',
        isBoss: false,
        description: 'Configuration emboîtée ou papillon, réciproque de Thalès, homothéties, effets sur les aires ($k^2$) et volumes ($k^3$).',
        chapterIds: ['4e-5', '3e-5', '3e-7'],
        questions: [
          {
            id: 'gb-7-1', type: 'input', tag: 'Thalès direct', chapterId: '3e-5',
            prompt: 'Dans un triangle $ABC$, $M \\in [AB]$, $N \\in [AC]$ et $(MN) \\parallel (BC)$. On donne $AM = 3$, $AB = 9$ et $BC = 12$. Quelle est la longueur $MN$ ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$MN = 4$',
            accept: ['4'],
            numericValue: 4,
            hint: 'Écris l’égalité de Thalès : $\\dfrac{AM}{AB} = \\dfrac{MN}{BC}$.',
            explanation: '$\\dfrac{3}{9} = \\dfrac{MN}{12}$, donc $MN = \\dfrac{3 \\times 12}{9} = 4$.'
          },
          {
            id: 'gb-7-2', type: 'mcq', tag: 'Piège Aire $k^2$', chapterId: '3e-7',
            prompt: 'On agrandit un triangle par une homothétie de rapport $k = 3$. Par combien son **aire** est-elle multipliée ?',
            choices: ['Par $9$', 'Par $3$', 'Par $6$', 'Par $27$'],
            answerIndex: 0,
            hint: 'Les longueurs sont multipliées par $k$, mais les aires par $k^2$ !',
            explanation: 'Dans un agrandissement de rapport $k = 3$, les aires sont multipliées par $k^2 = 3^2 = 9$ (et les volumes par $k^3 = 27$).'
          },
          {
            id: 'gb-7-3', type: 'input', tag: 'Piège Volume $k^3$', chapterId: '3e-7',
            prompt: 'Un cube a un volume de $10\\text{ cm}^3$. On double toutes ses arêtes ($k = 2$). Quel est le nouveau volume (en $\\text{cm}^3$) ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$80\\text{ cm}^3$',
            accept: ['80'],
            numericValue: 80,
            hint: 'Multiplie le volume par $k^3 = 2^3$ !',
            explanation: 'Les volumes sont multipliés par $2^3 = 8$, donc $V\' = 10 \\times 8 = 80\\text{ cm}^3$.'
          },
          {
            id: 'gb-7-4', type: 'tf', tag: 'Réciproque Thalès', chapterId: '3e-5',
            prompt: 'Vrai ou Faux ? « Pour utiliser la réciproque de Thalès, l’égalité des quotients $\\dfrac{AM}{AB} = \\dfrac{AN}{AC}$ suffit, sans avoir besoin de vérifier l’ordre des points. »',
            answerBool: false,
            hint: 'Que se passe-t-il si $M$ est d’un côté de $A$ et $N$ de l’autre côté ?',
            explanation: '**Faux !** Il faut obligatoirement préciser que les points $A, M, B$ et $A, N, C$ sont **alignés dans le même ordre**.'
          },
          {
            id: 'gb-7-5', type: 'mcq', tag: 'Homothétie négative', chapterId: '3e-5',
            prompt: 'Une homothétie de centre $O$ et de rapport $k = -0{,}5$ réalise :',
            choices: ['Une réduction de rapport $0{,}5$ avec retournement (demi-tour)', 'Un agrandissement de rapport $2$', 'Une simple translation', 'Une réduction sans changement d’orientation'],
            answerIndex: 0,
            hint: 'Le signe $-$ retourne la figure de l’autre côté de $O$, et $|k| = 0{,}5 < 1$ indique une réduction.',
            explanation: 'Puisque $|-0{,}5| < 1$, c’est une réduction de moitié, et comme $k < 0$, l’image est retournée de l’autre côté du centre $O$.'
          },
          {
            id: 'gb-7-6', type: 'input', tag: 'Configuration papillon', chapterId: '3e-5',
            prompt: 'Les droites $(AB)$ et $(CD)$ se coupent en $O$ avec $(AC) \\parallel (BD)$. On a $OA = 4$, $OB = 6$ et $OC = 5$. Calcule $OD$.',
            placeholder: 'Nombre décimal ou fraction',
            answerDisplay: '$OD = 7{,}5$',
            accept: ['7.5', '7,5', '15/2'],
            numericValue: 7.5,
            hint: 'D’après Thalès (papillon), $\\dfrac{OA}{OB} = \\dfrac{OC}{OD}$.',
            explanation: '$\\dfrac{4}{6} = \\dfrac{5}{OD} \\implies OD = \\dfrac{6 \\times 5}{4} = \\dfrac{30}{4} = 7{,}5$.'
          },
          {
            id: 'gb-7-7', type: 'tf', tag: 'Angles & agrandissement', chapterId: '3e-7',
            prompt: 'Vrai ou Faux ? « Quand on agrandit un triangle de rapport $k = 2$, les mesures de ses angles sont aussi multipliées par $2$. »',
            answerBool: false,
            hint: 'La somme des angles d’un triangle vaut toujours $180^\\circ$ !',
            explanation: '**Faux !** Un agrandissement ou une réduction **conserve les angles** (les triangles sont semblables).'
          },
          {
            id: 'gb-7-8', type: 'mcq', tag: 'Condition Thalès', chapterId: '3e-5',
            prompt: 'Quelle est l’hypothèse **indispensable** pour appliquer le théorème direct de Thalès ?',
            choices: ['Deux droites sécantes coupées par deux droites **parallèles**', 'Un triangle rectangle', 'Un triangle isocèle', 'Deux droites perpendiculaires'],
            answerIndex: 0,
            hint: 'Sans parallélisme, pas de Thalès !',
            explanation: 'Le théorème de Thalès exige deux droites sécantes et deux droites **parallèles**.'
          }
        ]
      },

      /* ===================================================================
         NIVEAU 8 — TRIGONOMÉTRIE & ESPACE
         =================================================================== */
      {
        id: 'br-lvl-8',
        number: 8,
        title: 'Trigonométrie & Volumes dans l’Espace',
        theme: 'SOH-CAH-TOA & Solides',
        icon: '🧭',
        isBoss: false,
        description: 'Cosinus, sinus, tangente dans le triangle rectangle, volumes usuels et sections de solides.',
        chapterIds: ['3e-6', '3e-7', '4e-6'],
        questions: [
          {
            id: 'gb-8-1', type: 'mcq', tag: 'SOH-CAH-TOA', chapterId: '3e-6',
            prompt: 'Dans un triangle rectangle, quelle formule donne le **sinus** d’un angle aigu ?',
            choices: ['$\\dfrac{\\text{Côté opposé}}{\\text{Hypoténuse}}$', '$\\dfrac{\\text{Côté adjacent}}{\\text{Hypoténuse}}$', '$\\dfrac{\\text{Côté opposé}}{\\text{Côté adjacent}}$', '$\\dfrac{\\text{Hypoténuse}}{\\text{Côté opposé}}$'],
            answerIndex: 0,
            hint: 'Pense au moyen mnémotechnique **SOH**-CAH-TOA !',
            explanation: '**SOH** : $\\sin = \\dfrac{\\text{Opposé}}{\\text{Hypoténuse}}$ ; **CAH** : $\\cos = \\dfrac{\\text{Adjacent}}{\\text{Hypoténuse}}$ ; **TOA** : $\\tan = \\dfrac{\\text{Opposé}}{\\text{Adjacent}}$.'
          },
          {
            id: 'gb-8-2', type: 'input', tag: 'Calcul trigo', chapterId: '3e-6',
            prompt: 'Dans un triangle $ABC$ rectangle en $A$, on a $BC = 10\\text{ cm}$ et $\\widehat{ABC} = 60^\\circ$. Sachant que $\\cos(60^\\circ) = 0{,}5$, combien mesure $AB$ (en cm) ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$AB = 5\\text{ cm}$',
            accept: ['5'],
            numericValue: 5,
            hint: '$[AB]$ est le côté adjacent à $\\widehat{ABC}$ et $[BC]$ est l’hypoténuse.',
            explanation: '$\\cos(60^\\circ) = \\dfrac{AB}{BC} \\implies AB = 10 \\times 0{,}5 = 5\\text{ cm}$.'
          },
          {
            id: 'gb-8-3', type: 'tf', tag: 'Piège Jury', chapterId: '3e-6',
            prompt: 'Vrai ou Faux ? « Pour un angle aigu $\\alpha$, on peut avoir $\\cos(\\alpha) = 1{,}2$. »',
            answerBool: false,
            hint: 'L’hypoténuse est toujours le plus grand côté du triangle rectangle !',
            explanation: '**Faux !** Comme le côté adjacent est plus petit que l’hypoténuse, on a toujours $0 < \\cos(\\alpha) < 1$ et $0 < \\sin(\\alpha) < 1$.'
          },
          {
            id: 'gb-8-4', type: 'mcq', tag: 'Relation fondamentale', chapterId: '3e-6',
            prompt: 'Pour tout angle aigu $x$, que vaut $(\\cos x)^2 + (\\sin x)^2$ ?',
            choices: ['$1$', '$0$', '$\\tan x$', '$2$'],
            answerIndex: 0,
            hint: 'Cela vient directement du théorème de Pythagore divisé par l’hypoténuse au carré !',
            explanation: '$(\\cos x)^2 + (\\sin x)^2 = 1$ pour tout angle $x$.'
          },
          {
            id: 'gb-8-5', type: 'mcq', tag: 'Volume cône / pyramide', chapterId: '4e-6',
            prompt: 'Quelle est la formule du volume d’un cône de rayon $R$ et de hauteur $h$ ?',
            choices: ['$\\dfrac{1}{3} \\pi R^2 h$', '$\\pi R^2 h$', '$\\dfrac{4}{3} \\pi R^3$', '$2 \\pi R h$'],
            answerIndex: 0,
            hint: 'Un solide « pointu » (pyramide ou cône) a toujours le facteur $\\dfrac{1}{3}$ !',
            explanation: 'Pour un cône ou une pyramide : $V = \\dfrac{1}{3} \\times \\mathcal{A}_{\\text{base}} \\times h = \\dfrac{1}{3}\\pi R^2 h$.'
          },
          {
            id: 'gb-8-6', type: 'input', tag: 'Conversion volume', chapterId: '6e-5',
            prompt: 'Un aquarium a un volume de $45\\text{ dm}^3$. Combien de **litres** d’eau peut-il contenir ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$45\\text{ L}$',
            accept: ['45'],
            numericValue: 45,
            hint: 'Retiens la correspondance magique : $1\\text{ dm}^3 = 1\\text{ L}$ !',
            explanation: 'Comme $1\\text{ dm}^3 = 1\\text{ L}$, un volume de $45\\text{ dm}^3$ correspond exactement à **$45\\text{ L}$**.'
          },
          {
            id: 'gb-8-7', type: 'mcq', tag: 'Volume boule', chapterId: '3e-7',
            prompt: 'Quelle formule donne le volume d’une boule de rayon $R$ ?',
            choices: ['$\\dfrac{4}{3}\\pi R^3$', '$4\\pi R^2$', '$\\dfrac{1}{3}\\pi R^3$', '$2\\pi R^3$'],
            answerIndex: 0,
            hint: 'Attention à ne pas confondre l’aire de la sphère ($4\\pi R^2$) avec le volume de la boule ($R^3$) !',
            explanation: 'Le volume de la boule est $V = \\dfrac{4}{3}\\pi R^3$ (en $\\text{cm}^3$), tandis que l’aire de la sphère est $4\\pi R^2$.'
          },
          {
            id: 'gb-8-8', type: 'mcq', tag: 'Section plane', chapterId: '3e-7',
            prompt: 'Quelle est la nature de la section d’un cylindre par un plan parallèle à ses bases ?',
            choices: ['Un disque de même rayon que la base', 'Un rectangle', 'Un triangle', 'Un carré'],
            answerIndex: 0,
            hint: 'Imagine couper une bûche ronde bien à plat, parallèlement aux deux extrémités !',
            explanation: 'Parallèlement aux bases, on obtient un disque identique aux bases. (Parallèlement à l’axe, on obtiendrait un rectangle.)'
          }
        ]
      },

      /* ===================================================================
         NIVEAU 9 — STATISTIQUES, PROBABILITÉS & SCRATCH
         =================================================================== */
      {
        id: 'br-lvl-9',
        number: 9,
        title: 'Statistiques, Probabilités & Scratch',
        theme: 'Données & Algo DNB',
        icon: '🎲',
        isBoss: false,
        description: 'Moyenne, médiane, étendue, tirages aléatoires, événements contraires et boucles Scratch.',
        chapterIds: ['4e-6', '3e-8'],
        questions: [
          {
            id: 'gb-9-1', type: 'input', tag: 'Médiane', chapterId: '3e-8',
            prompt: 'Voici les notes d’un élève : $14$ ; $8$ ; $16$ ; $11$ ; $19$. Quelle est la **médiane** de cette série ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$14$',
            accept: ['14'],
            numericValue: 14,
            hint: 'Réflexe obligatoire : **range d’abord les valeurs dans l’ordre croissant** avant de prendre celle du milieu !',
            explanation: 'Rangées dans l’ordre : $8 ; 11 ; \\mathbf{14} ; 16 ; 19$. La valeur centrale (3e sur 5) est **$14$**.'
          },
          {
            id: 'gb-9-2', type: 'input', tag: 'Étendue', chapterId: '3e-8',
            prompt: 'Pour la série de températures : $-3\\,^\\circ\\text{C}$ ; $4\\,^\\circ\\text{C}$ ; $12\\,^\\circ\\text{C}$ ; $7\\,^\\circ\\text{C}$, quelle est l’**étendue** ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$15\\,^\\circ\\text{C}$',
            accept: ['15'],
            numericValue: 15,
            hint: 'Étendue = valeur maximale $-$ valeur minimale (attention au signe moins de $-3$ !).',
            explanation: '$\\text{Étendue} = 12 - (-3) = 12 + 3 = 15\\,^\\circ\\text{C}$.'
          },
          {
            id: 'gb-9-3', type: 'input', tag: 'Probabilité simple', chapterId: '3e-8',
            prompt: 'Une urne contient $3$ boules rouges, $5$ bleues et $2$ vertes. On tire une boule au hasard. Quelle est la probabilité de tirer une boule rouge ? (En décimal ou fraction)',
            placeholder: 'Fraction irréductible ou décimal',
            answerDisplay: '$\\dfrac{3}{10} = 0{,}3$',
            accept: ['3/10', '0.3', '0,3'],
            numericValue: 0.3,
            hint: 'Compte d’abord le nombre total de boules : $3 + 5 + 2$.',
            explanation: 'Il y a $10$ boules au total dont $3$ rouges, donc $P(\\text{Rouge}) = \\dfrac{3}{10} = 0{,}3$.'
          },
          {
            id: 'gb-9-4', type: 'input', tag: 'Événement contraire', chapterId: '3e-8',
            prompt: 'La probabilité qu’il pleuve demain est $0{,}35$. Quelle est la probabilité qu’il ne pleuve **pas** ?',
            placeholder: 'Nombre décimal ou fraction',
            answerDisplay: '$0{,}65$',
            accept: ['0.65', '0,65', '13/20'],
            numericValue: 0.65,
            hint: 'Utilise $P(\\overline{A}) = 1 - P(A)$.',
            explanation: '$P(\\text{pas de pluie}) = 1 - 0{,}35 = 0{,}65$ (soit $65\\,\\%$).'
          },
          {
            id: 'gb-9-5', type: 'mcq', tag: 'Scratch Polygone', chapterId: '3e-8',
            prompt: 'Dans Scratch, un lutin exécute : `Répéter 4 fois [ Avancer de 50 ; Tourner de 90° ]`. Quelle figure trace-t-il ?',
            choices: ['Un carré de côté 50', 'Un triangle équilatéral', 'Un hexagone régulier', 'Un cercle'],
            answerIndex: 0,
            hint: '$4$ côtés égaux de $50$ pixels et $4$ virages de $90^\\circ$ ($4 \\times 90^\\circ = 360^\\circ$).',
            explanation: 'Le lutin trace un **carré** de côté $50$ pas.'
          },
          {
            id: 'gb-9-6', type: 'mcq', tag: 'Piège Scratch Triangle', chapterId: '3e-8',
            prompt: 'Pour tracer un **triangle équilatéral** dans Scratch (`Répéter 3 fois [ Avancer de 60 ; Tourner de ?° ]`), de quel angle faut-il tourner ?',
            choices: ['$120^\\circ$', '$60^\\circ$', '$90^\\circ$', '$180^\\circ$'],
            answerIndex: 0,
            hint: 'Attention au piège ! Le lutin tourne de l’**angle extérieur** : $180^\\circ - 60^\\circ$ (ou $360^\\circ \\div 3$).',
            explanation: 'Pour faire un tour complet en $3$ virages égaux, le lutin tourne de $360^\\circ \\div 3 = \\mathbf{120^\\circ}$ (l’angle intérieur du triangle reste bien $60^\\circ$).'
          },
          {
            id: 'gb-9-7', type: 'mcq', tag: 'Deux dés', chapterId: '3e-8',
            prompt: 'On lance deux dés équilibrés à 6 faces. Quelle est la probabilité d’obtenir un **double 6** ?',
            choices: ['$\\dfrac{1}{36}$', '$\\dfrac{1}{12}$', '$\\dfrac{2}{12}$', '$\\dfrac{1}{6}$'],
            answerIndex: 0,
            hint: 'Combien y a-t-il de couples $(a, b)$ possibles dans un tableau $6 \\times 6$ ?',
            explanation: 'Il y a $6 \\times 6 = 36$ issues équiprobables et une seule donne $(6\\,;\\,6)$, donc $P = \\dfrac{1}{36}$.'
          },
          {
            id: 'gb-9-8', type: 'input', tag: 'Médiane paire', chapterId: '3e-8',
            prompt: 'Quelle est la médiane de la série ordonnée : $6$ ; $9$ ; $12$ ; $15$ ?',
            placeholder: 'Nombre décimal ou fraction',
            answerDisplay: '$10{,}5$',
            accept: ['10.5', '10,5', '21/2'],
            numericValue: 10.5,
            hint: 'Avec $4$ valeurs (effectif pair), prends la moyenne entre la 2e et la 3e valeur.',
            explanation: 'On coupe en deux groupes de $2$ : $\\{6 ; 9\\}$ et $\\{12 ; 15\\}$. La médiane est $\\dfrac{9 + 12}{2} = 10{,}5$.'
          }
        ]
      },

      /* ===================================================================
         NIVEAU 10 — BOSS FINAL : MENTION TRÈS BIEN AU BREVET !
         =================================================================== */
      {
        id: 'br-lvl-10',
        number: 10,
        title: 'BOSS FINAL — Mention Très Bien au Brevet !',
        theme: 'Synthèse DNB · Défi 100/100',
        icon: '👑',
        isBoss: true,
        bossName: 'Le Grand Jury du Brevet',
        description: 'Affronte les 8 questions pièges ultimes du DNB sur tout le programme. Vaincs le Jury pour décrocher le titre !',
        chapterIds: ['3e-1', '3e-2', '3e-4', '3e-5', '3e-6', '3e-7', '3e-8'],
        questions: [
          {
            id: 'gb-10-1', type: 'mcq', tag: 'Boss · Pourcentages', chapterId: '3e-4',
            prompt: 'Un smartphone subit deux baisses successives de $10\\,\\%$. Quel est le pourcentage global de réduction ?',
            choices: ['$19\\,\\%$', '$20\\,\\%$', '$21\\,\\%$', '$18\\,\\%$'],
            answerIndex: 0,
            hint: 'Multiplie les coefficients multiplicateurs : $0{,}9 \\times 0{,}9$.',
            explanation: '$0{,}9 \\times 0{,}9 = 0{,}81 = 1 - 0{,}19$, soit une baisse globale de **$19\\,\\%$** (et jamais $20\\,\\%$).'
          },
          {
            id: 'gb-10-2', type: 'input', tag: 'Boss · Algèbre', chapterId: '3e-2',
            prompt: 'Calcule mentalement grâce à $a^2 - b^2$ : $101^2 - 99^2$.',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$400$',
            accept: ['400'],
            numericValue: 400,
            hint: 'Factorise : $(101 - 99)(101 + 99)$ !',
            explanation: '$101^2 - 99^2 = (101 - 99)(101 + 99) = 2 \\times 200 = 400$. Élégant et instantané !'
          },
          {
            id: 'gb-10-3', type: 'mcq', tag: 'Boss · Arithmétique', chapterId: '3e-1',
            prompt: 'Deux bus partent ensemble à $8\\text{h}00$. Le bus A passe toutes les $15\\text{ min}$ et le bus B toutes les $20\\text{ min}$. À quelle heure repartiront-ils ensemble pour la prochaine fois ?',
            choices: ['$9\\text{h}00$', '$8\\text{h}35$', '$8\\text{h}40$', '$9\\text{h}20$'],
            answerIndex: 0,
            hint: 'Cherche le PPCM de $15$ et $20$ minutes !',
            explanation: '$\\text{PPCM}(15, 20) = 60\\text{ min} = 1\\text{ h}$. Ils repartiront ensemble à **$9\\text{h}00$**.'
          },
          {
            id: 'gb-10-4', type: 'tf', tag: 'Boss · Piège Jury', chapterId: '4e-2',
            prompt: 'Vrai ou Faux ? « La moitié de $2^{10}$ est égale à $2^5$. »',
            answerBool: false,
            hint: 'Diviser $2^{10}$ par $2^1$ soustrait $1$ à l’exposant !',
            explanation: '**Faux !** $\\dfrac{2^{10}}{2} = \\dfrac{2^{10}}{2^1} = 2^{10 - 1} = \\mathbf{2^9}$ (et non $2^5$ !).'
          },
          {
            id: 'gb-10-5', type: 'input', tag: 'Boss · Espace', chapterId: '3e-7',
            prompt: 'On réduit une pyramide de volume $54\\text{ cm}^3$ par une homothétie de rapport $k = \\dfrac{1}{3}$. Quel est le volume de la petite pyramide (en $\\text{cm}^3$) ?',
            placeholder: 'Ta réponse (nombre entier)',
            answerDisplay: '$2\\text{ cm}^3$',
            accept: ['2'],
            numericValue: 2,
            hint: 'Le volume est multiplié par $k^3 = \\left(\\dfrac{1}{3}\\right)^3 = \\dfrac{1}{27}$.',
            explanation: '$V\' = 54 \\times \\left(\\dfrac{1}{3}\\right)^3 = \\dfrac{54}{27} = 2\\text{ cm}^3$.'
          },
          {
            id: 'gb-10-6', type: 'mcq', tag: 'Boss · Fonctions', chapterId: '3e-4',
            prompt: 'Un club propose : Tarif A = $8\\text{ €}$ la séance ; Tarif B = abonnement $30\\text{ €}$ puis $5\\text{ €}$ la séance. À partir de combien de séances le Tarif B devient-il **strictement** plus avantageux ?',
            choices: ['$11$ séances', '$10$ séances', '$6$ séances', '$9$ séances'],
            answerIndex: 0,
            hint: 'Résous $30 + 5x < 8x$ et attention au mot « strictement » !',
            explanation: '$30 + 5x < 8x \\iff 30 < 3x \\iff x > 10$. Pour $10$ séances les tarifs sont égaux ($80\\text{ €}$), donc B est strictement meilleur dès **$11$ séances**.'
          },
          {
            id: 'gb-10-7', type: 'mcq', tag: 'Boss · Scratch', chapterId: '3e-8',
            prompt: 'Un script Scratch fait : `Mettre x à 3` ; `Répéter 4 fois [ Mettre x à 2*x - 1 ]`. Quelle est la valeur finale de `x` ?',
            choices: ['$33$', '$17$', '$15$', '$65$'],
            answerIndex: 0,
            hint: 'Déroule pas à pas les 4 tours de boucle : $3 \\to 5 \\to \\dots$',
            explanation: 'Tour 1 : $2(3)-1 = 5$. Tour 2 : $2(5)-1 = 9$. Tour 3 : $2(9)-1 = 17$. Tour 4 : $2(17)-1 = \\mathbf{33}$.'
          },
          {
            id: 'gb-10-8', type: 'input', tag: 'Boss · Probabilités', chapterId: '3e-8',
            prompt: 'Dans un sac, il y a $4$ jetons noirs et $6$ blancs. On tire un jeton, on le **remet**, puis on en tire un second. Quelle est la probabilité de tirer **deux jetons noirs** ? (En décimal ou fraction)',
            placeholder: 'Fraction irréductible ou décimal',
            answerDisplay: '$\\dfrac{4}{25} = 0{,}16$',
            accept: ['4/25', '0.16', '0,16', '16/100'],
            numericValue: 0.16,
            hint: 'Tirage avec remise : les deux épreuves sont indépendantes, donc on multiplie $0{,}4 \\times 0{,}4$.',
            explanation: '$P(\\text{Noir}) = \\dfrac{4}{10} = 0{,}4$. Comme il y a remise, $P(\\text{Noir puis Noir}) = 0{,}4 \\times 0{,}4 = 0{,}16 = \\dfrac{4}{25}$.'
          }
        ]
      }
    ]
  };
})();
