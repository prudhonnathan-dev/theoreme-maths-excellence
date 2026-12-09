(function () {
  window.THEOREME_DATA = window.THEOREME_DATA || {
    levels: [],
    courses: [],
    exercises: [],
    brevet: [],
    bac: [],
    methods: { methodSheets: [], formulas: [] }
  };

  window.THEOREME_DATA.brevet.push(
    /* =====================================================================
       SUJET 1 : BREVET (DNB) — MÉTROPOLE · SESSION JUIN (SUJET COMPLET)
       ===================================================================== */
    {
      id: 'dnb-metropole-1',
      exam: 'brevet',
      track: 'Série Générale (DNB)',
      title: 'Brevet (DNB) — Métropole · Session Juin (Sujet Complet)',
      session: 'Métropole · Session Juin · Sujet Type Officiel',
      durationMinutes: 120,
      totalPoints: 100,
      difficulty: 'Standard DNB',
      themes: [
        'QCM & Calcul numérique',
        'Arithmétique (PGCD / PPCM)',
        'Géométrie plane (Pythagore, Thalès, Trigo)',
        'Programme de calcul, Tableur & Calcul littéral',
        'Scratch & Espace (Cylindre, Cône, Débit)'
      ],
      overview:
        'Sujet canonique de Métropole structuré en **5 exercices équilibrés de 20 points chacun** (durée totale : 2 h 00). **Stratégie de l’Agrégé** : consacrez 5 minutes initiales au survol intégral pour identifier les exercices où vous êtes le plus à l’aise (souvent le QCM et le programme de calcul). Gardez **10 minutes de relecture finale** pour vérifier chaque unité, chaque arrondi et la présence explicite des hypothèses devant chaque théorème de géométrie. Au Brevet, toute trace de recherche pertinente est valorisée, même si le calcul n’aboutit pas.',
      exercises: [
        /* -------------------- EX 1 : QCM JUSTIFIÉ (20 pts) -------------------- */
        {
          number: 1,
          title: 'QCM justifié — Calcul numérique, proportions, vitesse et équation',
          points: 20,
          recommendedTime: '20 min',
          themes: ['Puissances de 10', 'Fractions', 'Pourcentages', 'Vitesse', 'Équation'],
          context:
            'Cet exercice est un questionnaire à choix multiples (QCM). Pour chacune des cinq questions suivantes, trois réponses sont proposées et **une seule est exacte**.\n\nSur votre copie, indiquer le numéro de la question, recopier la réponse exacte **et justifier soigneusement votre choix par un calcul détaillé** (aucun point ne sera attribué à une réponse non justifiée).',
          svg: '',
          questions: [
            {
              label: '1',
              points: 4,
              statement:
                'On considère l’expression :\n\n$$A = \\frac{3{,}6 \\times 10^5 \\times 2 \\times 10^{-2}}{9 \\times (10^2)^3}$$\n\nQuelle est l’écriture scientifique du nombre $A$ ?\n\n| Réponse A | Réponse B | Réponse C |\n| :---: | :---: | :---: |\n| $8 \\times 10^{-4}$ | $8 \\times 10^{-3}$ | $0{,}8 \\times 10^{-3}$ |',
              decoding:
                'Mots-clés déclencheurs : **écriture scientifique** ($a \\times 10^n$ avec $1 \\le a < 10$ et $n \\in \\mathbb{Z}$). On élimine d’office la réponse C qui n’est même pas une écriture scientifique ($0{,}8 < 1$), puis on sépare les facteurs décimaux des puissances de $10$.',
              hint:
                'Regrouper d’une part $\\dfrac{3{,}6 \\times 2}{9}$ et d’autre part $\\dfrac{10^5 \\times 10^{-2}}{(10^2)^3}$ en utilisant les règles $10^a \\times 10^b = 10^{a+b}$, $(10^a)^b = 10^{a \\times b}$ et $\\dfrac{10^a}{10^b} = 10^{a-b}$.',
              solution:
                'Séparons les nombres décimaux et les puissances de $10$ :\n\n$$A = \\frac{3{,}6 \\times 2}{9} \\times \\frac{10^5 \\times 10^{-2}}{(10^2)^3}$$\n\n- Pour la partie décimale : $\\dfrac{3{,}6 \\times 2}{9} = \\dfrac{7{,}2}{9} = 0{,}8$.\n- Pour les puissances de $10$ : au numérateur, $10^5 \\times 10^{-2} = 10^{5 + (-2)} = 10^3$ ; au dénominateur, $(10^2)^3 = 10^{2 \\times 3} = 10^6$. Donc :\n\n$$\\frac{10^3}{10^6} = 10^{3 - 6} = 10^{-3}$$\n\nOn obtient donc $A = 0{,}8 \\times 10^{-3}$. Or l’écriture scientifique impose un nombre compris entre $1$ inclus et $10$ exclu devant la puissance de $10$. Comme $0{,}8 = 8 \\times 10^{-1}$ :\n\n$$A = 8 \\times 10^{-1} \\times 10^{-3} = 8 \\times 10^{-4}$$\n\n**La réponse exacte est la Réponse A : $8 \\times 10^{-4}$.**',
              verification:
                'En écriture décimale : numérateur $= 360\\,000 \\times 0{,}02 = 7\\,200$, dénominateur $= 9 \\times 1\\,000\\,000 = 9\\,000\\,000$, quotient $= 0{,}0008 = 8 \\times 10^{-4}$. Cohérent !',
              pitfalls:
                'Deux pièges classiques du jury : confondre $(10^2)^3 = 10^6$ avec $10^{2+3} = 10^5$, et cocher la réponse C ($0{,}8 \\times 10^{-3}$) qui est mathématiquement égale à $A$ mais **n’est pas** une écriture scientifique car $0{,}8 < 1$.'
            },
            {
              label: '2',
              points: 4,
              statement:
                'Quelle est la valeur exacte, sous forme de fraction irréductible, de l’expression :\n\n$$B = \\frac{5}{6} - \\frac{3}{4} \\div \\frac{9}{8}$$\n\n| Réponse A | Réponse B | Réponse C |\n| :---: | :---: | :---: |\n| $\\dfrac{1}{12}$ | $\\dfrac{1}{6}$ | $\\dfrac{5}{27}$ |',
              decoding:
                'Signal d’alerte immédiat : **priorité opératoire** ! La division est prioritaire sur la soustraction. De plus, diviser par une fraction non nulle revient à multiplier par son inverse.',
              hint:
                'Effectuer d’abord $\\dfrac{3}{4} \\div \\dfrac{9}{8} = \\dfrac{3}{4} \\times \\dfrac{8}{9}$, simplifier avant de multiplier, puis soustraire le résultat à $\\dfrac{5}{6}$.',
              solution:
                'La division est prioritaire sur la soustraction. Diviser par $\\dfrac{9}{8}$ revient à multiplier par son inverse $\\dfrac{8}{9}$ :\n\n$$B = \\frac{5}{6} - \\frac{3}{4} \\times \\frac{8}{9}$$\n\nSimplifions le produit avant de calculer ($8 = 4 \\times 2$ et $9 = 3 \\times 3$) :\n\n$$\\frac{3}{4} \\times \\frac{8}{9} = \\frac{3 \\times 4 \\times 2}{4 \\times 3 \\times 3} = \\frac{2}{3}$$\n\nRéduisons ensuite au même dénominateur ($6$) pour soustraire :\n\n$$B = \\frac{5}{6} - \\frac{2}{3} = \\frac{5}{6} - \\frac{4}{6} = \\frac{1}{6}$$\n\nLa fraction $\\dfrac{1}{6}$ est irréductible.\n\n**La réponse exacte est la Réponse B : $\\dfrac{1}{6}$.**',
              verification:
                'À la calculatrice : $\\dfrac{5}{6} \\approx 0{,}8333$ et $\\dfrac{0{,}75}{1{,}125} = 0{,}6667$ ; différence $= 0{,}1667 = \\dfrac{1}{6}$.',
              pitfalls:
                'Piège redoutable : calculer $\\dfrac{5}{6} - \\dfrac{3}{4} = \\dfrac{1}{12}$ en premier, puis diviser par $\\dfrac{9}{8}$ (violation des priorités opératoires). Toujours isoler la multiplication/division en priorité !'
            },
            {
              label: '3',
              points: 4,
              statement:
                'Lors des soldes, un magasin applique une réduction de $20\\,\\%$ sur tous les articles. Après cette réduction, une paire de chaussures est affichée au prix de $68\\text{ €}$. Quel était son prix initial avant la réduction ?\n\n| Réponse A | Réponse B | Réponse C |\n| :---: | :---: | :---: |\n| $81{,}60\\text{ €}$ | $85\\text{ €}$ | $88\\text{ €}$ |',
              decoding:
                'Piège favori du Brevet : on connaît le **prix final** après réduction et on cherche le **prix initial**. Il faut utiliser le **coefficient multiplicateur** et diviser (et surtout pas rajouter $20\\,\\%$ au prix soldé !).',
              hint:
                'Diminuer un prix de $20\\,\\%$ revient à le multiplier par $1 - \\dfrac{20}{100} = 0{,}80$. Si $P$ est le prix initial, on a $0{,}80 \\times P = 68$.',
              solution:
                'Notons $P$ le prix initial (en euros) de la paire de chaussures.\n\nDiminuer une quantité de $20\\,\\%$ revient à la multiplier par le coefficient multiplicateur :\n\n$$1 - \\frac{20}{100} = 1 - 0{,}20 = 0{,}80$$\n\nLe prix soldé vérifie donc l’équation :\n\n$$0{,}80 \\times P = 68$$\n\nD’où :\n\n$$P = \\frac{68}{0{,}80} = 85$$\n\nLe prix initial était de $85\\text{ €}$.\n\n**La réponse exacte est la Réponse B : $85\\text{ €}$.**',
              verification:
                'Testons la réduction sur $85\\text{ €}$ : $20\\,\\%$ de $85\\text{ €}$ vaut $0{,}20 \\times 85 = 17\\text{ €}$, et $85 - 17 = 68\\text{ €}$. Parfait !',
              pitfalls:
                'La réponse A ($81{,}60\\text{ €} = 68 \\times 1{,}20$) est le piège classique qui fait tomber près d’un tiers des candidats : $20\\,\\%$ du prix soldé ne sont pas égaux à $20\\,\\%$ du prix initial ! La réponse C ($68 + 20 = 88$) confond pourcentage et euros.'
            },
            {
              label: '4',
              points: 4,
              statement:
                'Un train à grande vitesse (TGV) parcourt $216\\text{ km}$ en $48\\text{ minutes}$ à vitesse constante. Quelle est sa vitesse moyenne exprimée en $\\text{km/h}$ ?\n\n| Réponse A | Réponse B | Réponse C |\n| :---: | :---: | :---: |\n| $240\\text{ km/h}$ | $270\\text{ km/h}$ | $450\\text{ km/h}$ |',
              decoding:
                'Formule $v = \\dfrac{d}{t}$ avec **conversion obligatoire** de la durée en heures décimales : $1\\text{ h} = 60\\text{ min}$, donc $48\\text{ min} = \\dfrac{48}{60}\\text{ h}$.',
              hint:
                'Convertir $48\\text{ min}$ en heures décimales (en divisant par $60$), puis diviser la distance $216\\text{ km}$ par cette durée en heures.',
              solution:
                'Convertissons d’abord la durée $t = 48\\text{ min}$ en heures :\n\n$$t = \\frac{48}{60}\\text{ h} = \\frac{4}{5}\\text{ h} = 0{,}8\\text{ h}$$\n\nAppliquons ensuite la formule de la vitesse moyenne $v = \\dfrac{d}{t}$ :\n\n$$v = \\frac{216}{0{,}8} = \\frac{2\\,160}{8} = 270\\text{ km/h}$$\n\n*(Autre méthode par proportionnalité : en $48\\text{ min}$, il parcourt $216\\text{ km}$ ; en $1\\text{ min}$, il parcourt $\\dfrac{216}{48} = 4{,}5\\text{ km}$ ; en $60\\text{ min}$, il parcourt $4{,}5 \\times 60 = 270\\text{ km}$.)*\n\n**La réponse exacte est la Réponse B : $270\\text{ km/h}$.**',
              verification:
                'En $1\\text{ h}$ à $270\\text{ km/h}$, le train parcourt $270\\text{ km}$. Comme $48\\text{ min}$ représente les $4/5$ d’une heure, la distance parcourue est $\\dfrac{4}{5} \\times 270 = 216\\text{ km}$. Exact !',
              pitfalls:
                'Ne jamais écrire $48\\text{ min} = 0{,}48\\text{ h}$ ! C’est cette erreur d’écriture qui conduit à la réponse piège C ($216 \\div 0{,}48 = 450\\text{ km/h}$).'
            },
            {
              label: '5',
              points: 4,
              statement:
                'Quelle est la solution de l’équation $5x - 7 = 2x + 8$ ?\n\n| Réponse A | Réponse B | Réponse C |\n| :---: | :---: | :---: |\n| $x = \\dfrac{1}{3}$ | $x = 5$ | $x = \\dfrac{15}{7}$ |',
              decoding:
                'Équation linéaire du premier degré à une inconnue : regrouper les termes en $x$ dans un membre et les constantes dans l’autre en conservant l’équivalence à chaque étape.',
              hint:
                'Soustraire $2x$ aux deux membres, puis ajouter $7$ aux deux membres, et enfin diviser par le coefficient de $x$.',
              solution:
                'Résolvons l’équation étape par étape :\n\n$$\\begin{aligned} 5x - 7 &= 2x + 8 \\\\ 5x - 2x - 7 &= 8 \\\\ 3x - 7 &= 8 \\\\ 3x &= 8 + 7 \\\\ 3x &= 15 \\\\ x &= \\frac{15}{3} = 5 \\end{aligned}$$\n\nL’unique solution de l’équation est $5$.\n\n**La réponse exacte est la Réponse B : $x = 5$.**',
              verification:
                'Vérification par substitution dans chaque membre séparément : membre de gauche $= 5 \\times 5 - 7 = 25 - 7 = 18$ ; membre de droite $= 2 \\times 5 + 8 = 10 + 8 = 18$. Les deux membres sont égaux !',
              pitfalls:
                'Attention aux signes lors des transpositions : écrire $5x + 2x = 8 + 7$ donne la réponse piège C ($\\dfrac{15}{7}$), et écrire $8 - 7 = 1$ donne la réponse piège A ($\\dfrac{1}{3}$).'
            }
          ]
        },

        /* -------------------- EX 2 : ARITHMÉTIQUE CONCRÈTE (20 pts) -------------------- */
        {
          number: 2,
          title: 'Arithmétique concrète — Coffrets de confiserie et engrenages',
          points: 20,
          recommendedTime: '25 min',
          themes: ['Décomposition en facteurs premiers', 'Diviseurs', 'PGCD', 'PPCM', 'Engrenages'],
          context:
            'Un artisan confiseur prépare des coffrets assortis pour les fêtes et utilise une chaîne d’emballage entraînée par un système d’engrenages.\n\n- **Partie A (Coffrets)** : Il dispose de $252$ chocolats noirs et de $180$ pralines. Il souhaite utiliser **toutes** ses confiseries pour réaliser des coffrets tous identiques (contenant chacun le même nombre de chocolats noirs et le même nombre de pralines).\n- **Partie B (Engrenages)** : Une roue dentée $A$ possède $18$ dents et entraîne une roue dentée $B$ qui possède $24$ dents. À l’instant initial, deux repères peints sur chacune des roues sont exactement alignés au point de contact.',
          svg: '',
          questions: [
            {
              label: '1',
              points: 4,
              statement:
                'Décomposer $252$ et $180$ en produits de facteurs premiers.',
              decoding:
                'Question socle d’arithmétique au DNB : utiliser des divisions successives par les nombres premiers croissants ($2, 3, 5, 7, 11, \\dots$) et présenter le résultat final avec des puissances.',
              hint:
                'Tester la divisibilité par $2$, puis par $3$, puis par $5$ et $7$. N’oubliez pas de vérifier que chaque facteur final est bien un nombre premier.',
              solution:
                'Effectuons les décompositions par divisions successives par les nombres premiers :\n\n- Pour $252$ :\n$$252 = 2 \\times 126 = 2 \\times 2 \\times 63 = 2^2 \\times 3 \\times 21 = 2^2 \\times 3 \\times 3 \\times 7 = 2^2 \\times 3^2 \\times 7$$\n\n- Pour $180$ :\n$$180 = 2 \\times 90 = 2 \\times 2 \\times 45 = 2^2 \\times 3 \\times 15 = 2^2 \\times 3 \\times 3 \\times 5 = 2^2 \\times 3^2 \\times 5$$\n\nLes décompositions en produits de facteurs premiers sont donc :\n\n$$252 = 2^2 \\times 3^2 \\times 7 \\qquad \\text{et} \\qquad 180 = 2^2 \\times 3^2 \\times 5$$',
              verification:
                'Recalculons : $2^2 \\times 3^2 \\times 7 = 4 \\times 9 \\times 7 = 36 \\times 7 = 252$ ; $2^2 \\times 3^2 \\times 5 = 4 \\times 9 \\times 5 = 36 \\times 5 = 180$. Tous les facteurs ($2, 3, 5, 7$) sont premiers.',
              pitfalls:
                'Écrire $252 = 4 \\times 9 \\times 7$ ne vaut pas tous les points car $4$ et $9$ ne sont **pas** des nombres premiers !'
            },
            {
              label: '2.a',
              points: 4,
              statement:
                'L’artisan peut-il confectionner $15$ coffrets identiques sans aucun reste ? Peut-il en confectionner $18$ ? Justifier chaque réponse.',
              decoding:
                '« Répartir tous les chocolats et toutes les pralines en $k$ coffrets identiques sans reste » se traduit mathématiquement par : **$k$ doit être un diviseur commun à $252$ et à $180$**.',
              hint:
                'Vérifier si $15$ divise à la fois $252$ et $180$, puis faire de même pour $18$ (en utilisant soit la division euclidienne, soit les décompositions de la question 1).',
              solution:
                'Pour répartir toutes les confiseries de façon identique sans reste dans un certain nombre de coffrets, ce nombre doit diviser à la fois $252$ et $180$.\n\n- **Test pour $15$ coffrets** : $180 = 15 \\times 12$, donc $15$ divise $180$. En revanche, $252 = 15 \\times 16 + 12$ (ou encore, $15 = 3 \\times 5$ et le facteur $5$ ne figure pas dans la décomposition de $252$), donc $15$ ne divise pas $252$. **Il ne peut donc pas confectionner $15$ coffrets.**\n- **Test pour $18$ coffrets** : $252 = 18 \\times 14$ et $180 = 18 \\times 10$ (en effet, $18 = 2 \\times 3^2$ apparaît dans les deux décompositions). Ainsi, $18$ est un diviseur commun à $252$ et $180$. **Il peut donc confectionner $18$ coffrets** (contenant chacun $14$ chocolats noirs et $10$ pralines).',
              verification:
                '$18 \\times 14 = 252$ et $18 \\times 10 = 180$ ; $15 \\times 16 = 240 < 252 < 255 = 15 \\times 17$.',
              pitfalls:
                'Oublier de tester les **deux** nombres ($252$ et $180$) : le fait que $15$ divise $180$ ne suffit pas ! Toujours conclure par une phrase claire.'
            },
            {
              label: '2.b',
              points: 4,
              statement:
                'Quel est le nombre maximal de coffrets identiques que l’artisan peut réaliser ? Donner alors la composition exacte de chaque coffret.',
              decoding:
                'Mots-clés : **nombre maximal** + **partage identique sans reste** $\\implies$ on cherche le **plus grand diviseur commun** $\\operatorname{PGCD}(252\\,; 180)$.',
              hint:
                'Extraire les facteurs premiers communs aux deux décompositions de la question 1 en prenant leur plus petit exposant, puis diviser $252$ et $180$ par ce PGCD.',
              solution:
                'Le nombre maximal de coffrets identiques est le plus grand diviseur commun de $252$ et $180$.\n\nÀ partir des décompositions en facteurs premiers $252 = 2^2 \\times 3^2 \\times 7$ et $180 = 2^2 \\times 3^2 \\times 5$, les facteurs premiers communs sont $2^2$ et $3^2$, donc :\n\n$$\\operatorname{PGCD}(252\\,; 180) = 2^2 \\times 3^2 = 4 \\times 9 = 36$$\n\nDéterminons la composition de chaque coffret :\n- Nombre de chocolats noirs par coffret : $\\dfrac{252}{36} = 7$.\n- Nombre de pralines par coffret : $\\dfrac{180}{36} = 5$.\n\n**L’artisan peut réaliser au maximum $36$ coffrets identiques, composés chacun de $7$ chocolats noirs et $5$ pralines.**',
              verification:
                '$7$ et $5$ sont premiers entre eux (aucun diviseur commun autre que $1$), ce qui prouve que $36$ est bien le plus grand diviseur commun ! Et $36 \\times 7 = 252$, $36 \\times 5 = 180$.',
              pitfalls:
                'Ne pas oublier la deuxième partie de la question (la **composition** de chaque coffret) et bien préciser laquelle correspond aux chocolats noirs et laquelle aux pralines.'
            },
            {
              label: '3.a',
              points: 4,
              statement:
                'On s’intéresse désormais aux deux roues dentées $A$ ($18$ dents) et $B$ ($24$ dents). Combien de dents doivent défiler au point de contact avant que les deux repères ne se retrouvent alignés pour la première fois ? En déduire le nombre de tours complets effectués par chaque roue.',
              decoding:
                'Signal classique d’engrenages : pour que les deux repères reviennent simultanément au point de contact pour la première fois, le nombre de dents passées doit être le **plus petit multiple commun non nul** $\\operatorname{PPCM}(18\\,; 24)$.',
              hint:
                'Décomposer $18$ et $24$ en facteurs premiers (ou lister les premiers multiples de $24$ jusqu’à tomber sur un multiple de $18$), puis diviser le PPCM par $18$ et par $24$.',
              solution:
                'À chaque tour complet de la roue $A$, $18$ dents défilent au point de contact ; à chaque tour complet de la roue $B$, $24$ dents défilent. Pour que les deux repères se retrouvent alignés pour la première fois, le nombre de dents défilées doit être le plus petit multiple commun non nul de $18$ et $24$.\n\nDécomposons $18$ et $24$ en facteurs premiers :\n\n$$18 = 2 \\times 3^2 \\qquad \\text{et} \\qquad 24 = 2^3 \\times 3$$\n\nLe plus petit multiple commun est donc :\n\n$$\\operatorname{PPCM}(18\\,; 24) = 2^3 \\times 3^2 = 8 \\times 9 = 72$$\n\n*(Vérification par les multiples de $24$ : $24$ n’est pas divisible par $18$, $48$ non plus, $72 = 18 \\times 4$ convient !)*\n\nCalculons le nombre de tours de chaque roue :\n- Roue $A$ : $\\dfrac{72}{18} = 4\\text{ tours}$.\n- Roue $B$ : $\\dfrac{72}{24} = 3\\text{ tours}$.\n\n**Il faut que $72$ dents défilent : la roue $A$ aura alors effectué $4$ tours et la roue $B$ aura effectué $3$ tours.**',
              verification:
                '$4 \\times 18 = 72$ dents et $3 \\times 24 = 72$ dents ; $4$ et $3$ sont premiers entre eux, c’est donc bien la première coïncidence.',
              pitfalls:
                'Confondre PGCD et PPCM ! Pour un problème de partage (coffrets), on cherche un diviseur ($\\le$ aux données) ; pour un problème de périodicité / engrenages, on cherche un multiple ($\\ge$ aux données). Ne pas non plus inverser le nombre de tours des roues $A$ et $B$ : la plus petite roue tourne toujours plus de fois !'
            },
            {
              label: '3.b',
              points: 4,
              statement:
                'La roue $A$ tourne à une vitesse constante de $10$ tours par minute. Combien de secondes s’écoulent entre deux alignements consécutifs des deux repères ?',
              decoding:
                'Proportionnalité temps / nombre de tours : on sait de la question 3.a qu’entre deux alignements consécutifs, la roue $A$ effectue exactement $4$ tours.',
              hint:
                'Calculer d’abord la durée (en secondes) d’un seul tour de la roue $A$ sachant que $1\\text{ min} = 60\\text{ s}$, puis multiplier par $4$.',
              solution:
                'La roue $A$ effectue $10$ tours en $1\\text{ minute}$, soit en $60\\text{ secondes}$.\n\nLa durée d’un tour complet de la roue $A$ est donc :\n\n$$\\frac{60}{10} = 6\\text{ secondes}$$\n\nD’après la question 3.a, les repères se réalignent tous les $4$ tours de la roue $A$. La durée écoulée entre deux alignements consécutifs vaut donc :\n\n$$4 \\times 6 = 24\\text{ secondes}$$\n\n**Il s’écoule exactement $24$ secondes entre deux alignements consécutifs.**',
              verification:
                'En $24\\text{ s}$ (soit $0{,}4\\text{ min}$), la roue $A$ fait $10 \\times 0{,}4 = 4$ tours, ce qui correspond bien à $72$ dents.',
              pitfalls:
                'Utiliser le nombre de tours de la roue $B$ ($3$ tours) avec la vitesse de rotation de la roue $A$ ($10$ tours/min) ! Toujours associer vitesse et nombre de tours de la **même** roue.'
            }
          ]
        },

        /* -------------------- EX 3 : GÉOMÉTRIE PLANE COMPLÈTE (20 pts) -------------------- */
        {
          number: 3,
          title: 'Géométrie plane complète — Pythagore, Thalès en papillon et Trigonométrie',
          points: 20,
          recommendedTime: '25 min',
          themes: ['Réciproque de Pythagore', 'Théorème de Thalès (papillon)', 'Trigonométrie', 'Théorème de Pythagore', 'Aires'],
          context:
            'Sur la figure ci-dessous (représentant l’armature métallique d’une enseigne), les droites $(AE)$ et $(BD)$ sont sécantes au point $C$, et les droites $(AB)$ et $(DE)$ sont parallèles.\n\nOn donne les longueurs suivantes :\n- $AB = 6\\text{ cm}$ ;\n- $AC = 8\\text{ cm}$ ;\n- $BC = 10\\text{ cm}$ ;\n- $CE = 6\\text{ cm}$.\n\nLes points $A, C, E$ sont alignés dans cet ordre, ainsi que les points $B, C, D$.',
          svg:
            '<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Configuration géométrique papillon ABC et CDE">' +
            '<rect width="460" height="300" rx="10" fill="#F8FAFC" stroke="#E2E8F0"/>' +
            '<polygon points="90,170 90,50 250,170" fill="#EFF6FF" fill-opacity="0.75"/>' +
            '<polygon points="250,170 370,170 370,260" fill="#F0FDFA" fill-opacity="0.85"/>' +
            '<line x1="90" y1="50" x2="370" y2="170" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="6,4"/>' +
            '<line x1="90" y1="50" x2="90" y2="170" stroke="#1E3A8A" stroke-width="2.4"/>' +
            '<line x1="370" y1="170" x2="370" y2="260" stroke="#0F766E" stroke-width="2.4"/>' +
            '<line x1="90" y1="170" x2="370" y2="170" stroke="#1E293B" stroke-width="2.2"/>' +
            '<line x1="90" y1="50" x2="370" y2="260" stroke="#1E293B" stroke-width="2.2"/>' +
            '<path d="M 85 112 L 90 104 L 95 112" fill="none" stroke="#1E3A8A" stroke-width="1.8"/>' +
            '<path d="M 365 218 L 370 210 L 375 218" fill="none" stroke="#0F766E" stroke-width="1.8"/>' +
            '<circle cx="90" cy="170" r="3.5" fill="#0F172A"/>' +
            '<circle cx="90" cy="50" r="3.5" fill="#0F172A"/>' +
            '<circle cx="250" cy="170" r="3.5" fill="#DC2626"/>' +
            '<circle cx="370" cy="170" r="3.5" fill="#0F172A"/>' +
            '<circle cx="370" cy="260" r="3.5" fill="#0F172A"/>' +
            '<g font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#0F172A">' +
            '<text x="72" y="186">A</text>' +
            '<text x="72" y="46">B</text>' +
            '<text x="247" y="156" fill="#DC2626">C</text>' +
            '<text x="380" y="174">E</text>' +
            '<text x="380" y="272">D</text>' +
            '</g>' +
            '<g font-family="system-ui, -apple-system, sans-serif" font-size="12.5" font-weight="600">' +
            '<text x="42" y="114" fill="#1E3A8A">6 cm</text>' +
            '<text x="155" y="190" fill="#334155">8 cm</text>' +
            '<text x="166" y="96" fill="#334155">10 cm</text>' +
            '<text x="295" y="160" fill="#0F766E">6 cm</text>' +
            '<text x="18" y="282" font-size="11.5" font-weight="500" fill="#64748B">Données : (AB) // (DE) · A, C, E alignés · B, C, D alignés</text>' +
            '</g></svg>',
          questions: [
            {
              label: '1',
              points: 5,
              statement:
                'Démontrer que le triangle $ABC$ est rectangle en $A$.',
              decoding:
                'On connaît les **trois longueurs** du triangle $ABC$ et on veut démontrer qu’il est rectangle $\\implies$ **réciproque du théorème de Pythagore**. Rédaction impérative : identifier le plus grand côté et calculer **séparément** $BC^2$ et $AB^2 + AC^2$ !',
              hint:
                'Le plus grand côté est $[BC]$. Comparer $BC^2$ et $AB^2 + AC^2$ par deux calculs séparés, puis conclure en citant exactement le théorème.',
              solution:
                'Dans le triangle $ABC$, le côté le plus long est $[BC]$ (car $10 > 8 > 6$).\n\nCalculons séparément :\n- D’une part : $BC^2 = 10^2 = 100$.\n- D’autre part : $AB^2 + AC^2 = 6^2 + 8^2 = 36 + 64 = 100$.\n\nOn constate que $BC^2 = AB^2 + AC^2$.\n\nD’après la **réciproque du théorème de Pythagore**, le triangle $ABC$ est **rectangle en $A$**.',
              verification:
                '$(6\\,; 8\\,; 10)$ est le double du triplet pythagoricien classique $(3\\,; 4\\,; 5)$ : le triangle est bien rectangle en $A$, sommet opposé au côté le plus long $[BC]$.',
              pitfalls:
                'Ne JAMAIS écrire « $BC^2 = AB^2 + AC^2$ » avant d’avoir calculé séparément les deux membres : on ne présume jamais de l’égalité que l’on cherche à prouver ! Ne pas confondre « théorème de Pythagore » et « réciproque du théorème de Pythagore ».'
            },
            {
              label: '2',
              points: 5,
              statement:
                'Calculer les longueurs exactes $CD$ et $DE$.',
              decoding:
                'Deux droites sécantes en $C$ et deux droites parallèles $(AB) \\parallel (DE)$ $\\implies$ **théorème de Thalès** en configuration papillon ! Bien nommer les deux droites sécantes, le point d’intersection et le parallélisme avant d’écrire les quotients.',
              hint:
                'Écrire les trois rapports égaux à partir du sommet commun $C$ : $\\dfrac{CE}{CA} = \\dfrac{CD}{CB} = \\dfrac{DE}{AB}$, puis appliquer le produit en croix.',
              solution:
                'Les droites $(AE)$ et $(BD)$ sont sécantes au point $C$, et les droites $(AB)$ et $(DE)$ sont parallèles.\n\nD’après le **théorème de Thalès**, on a :\n\n$$\\frac{CE}{CA} = \\frac{CD}{CB} = \\frac{DE}{AB}$$\n\nEn remplaçant par les longueurs connues :\n\n$$\\frac{6}{8} = \\frac{CD}{10} = \\frac{DE}{6}$$\n\nLe rapport de réduction vaut $\\dfrac{6}{8} = \\dfrac{3}{4} = 0{,}75$. Par produit en croix :\n\n$$CD = \\frac{6 \\times 10}{8} = \\frac{60}{8} = 7{,}5\\text{ cm}$$\n\n$$DE = \\frac{6 \\times 6}{8} = \\frac{36}{8} = 4{,}5\\text{ cm}$$\n\n**On obtient exactement $CD = 7{,}5\\text{ cm}$ et $DE = 4{,}5\\text{ cm}$.**',
              verification:
                'Vérifions le rapport sur les trois paires : $\\dfrac{6}{8} = 0{,}75$, $\\dfrac{7{,}5}{10} = 0{,}75$, $\\dfrac{4{,}5}{6} = 0{,}75$. De plus, $4{,}5^2 + 6^2 = 20{,}25 + 36 = 56{,}25 = 7{,}5^2$ !',
              pitfalls:
                'En configuration papillon, le piège fréquent est d’inverser un des quotients (par exemple écrire $\\dfrac{CE}{CA} = \\dfrac{CB}{CD}$) : tous les numérateurs doivent appartenir au **même triangle** ($CDE$) et tous les dénominateurs à l’autre ($CAB$).'
            },
            {
              label: '3',
              points: 4,
              statement:
                'Calculer la mesure de l’angle $\\widehat{ABC}$, arrondie au dixième de degré près.',
              decoding:
                'On cherche un angle dans un triangle **rectangle** dont on connaît les côtés $\\implies$ **trigonométrie** (CAH-SOH-TOA). Vérifier que la calculatrice est bien réglée en mode **degrés (DEG)**.',
              hint:
                'Dans le triangle $ABC$ rectangle en $A$, on connaît le côté adjacent $AB = 6\\text{ cm}$, le côté opposé $AC = 8\\text{ cm}$ et l’hypoténuse $BC = 10\\text{ cm}$. Utiliser $\\cos$, $\\sin$ ou $\\tan$ puis la touche réciproque ($\\arccos$, $\\arcsin$ ou $\\arctan$).',
              solution:
                'Dans le triangle $ABC$ rectangle en $A$ (démontré à la question 1), utilisons le cosinus de l’angle $\\widehat{ABC}$ :\n\n$$\\cos\\!\\left(\\widehat{ABC}\\right) = \\frac{\\text{côté adjacent}}{\\text{hypoténuse}} = \\frac{AB}{BC} = \\frac{6}{10} = 0{,}6$$\n\nÀ la calculatrice (mode degrés) :\n\n$$\\widehat{ABC} = \\arccos(0{,}6) \\approx 53{,}130^\\circ$$\n\n**La mesure de l’angle $\\widehat{ABC}$, arrondie au dixième de degré près, est $53{,}1^\\circ$.**',
              verification:
                'Avec la tangente : $\\arctan(8/6) \\approx 53{,}13^\\circ$ ; avec le sinus : $\\arcsin(0{,}8) \\approx 53{,}13^\\circ$. Comme $AC > AB$, l’angle opposé à $[AC]$ est bien supérieur à $45^\\circ$.',
              pitfalls:
                'Oublier de préciser « Dans le triangle $ABC$ **rectangle en $A$** » fait perdre des points de rédaction. Attention également à la calculatrice laissée en radians (qui afficherait $0{,}927$, incohérent pour cet angle) !'
            },
            {
              label: '4.a',
              points: 3,
              statement:
                'Justifier que le triangle $ABE$ est rectangle en $A$, puis calculer la longueur $BE$ (on donnera la valeur exacte puis l’arrondi au millimètre près).',
              decoding:
                'On utilise l’alignement des points $A, C, E$ dans cet ordre pour trouver $AE = AC + CE$, puis le **théorème de Pythagore** dans $ABE$ rectangle en $A$.',
              hint:
                'Puisque $E$ appartient à la droite $(AC)$ et que $(AB) \\perp (AC)$, $(AB) \\perp (AE)$. Calculer $AE = 8 + 6 = 14\\text{ cm}$, puis appliquer Pythagore dans $ABE$.',
              solution:
                'Les points $A, C, E$ étant alignés dans cet ordre, la droite $(AE)$ est confondue avec la droite $(AC)$, et la longueur du segment $[AE]$ vaut :\n\n$$AE = AC + CE = 8 + 6 = 14\\text{ cm}$$\n\nComme le triangle $ABC$ est rectangle en $A$, on a $(AB) \\perp (AC)$, donc $(AB) \\perp (AE)$ : **le triangle $ABE$ est donc rectangle en $A$**.\n\nD’après le **théorème de Pythagore** appliqué au triangle $ABE$ rectangle en $A$ :\n\n$$BE^2 = AB^2 + AE^2 = 6^2 + 14^2 = 36 + 196 = 232$$\n\nComme $BE$ est une longueur positive :\n\n$$BE = \\sqrt{232} = 2\\sqrt{58}\\text{ cm} \\approx 15{,}23\\text{ cm}$$\n\n**La valeur exacte est $BE = \\sqrt{232}\\text{ cm}$ (soit $2\\sqrt{58}\\text{ cm}$) et l’arrondi au millimètre près est $15{,}2\\text{ cm}$.**',
              verification:
                '$15{,}2^2 = 231{,}04$ et $15{,}3^2 = 234{,}09$, donc $\\sqrt{232}$ est bien plus proche de $15{,}2$ que de $15{,}3$. De plus $BE > AE = 14\\text{ cm}$ (hypoténuse la plus grande).',
              pitfalls:
                'Arrondir « au millimètre près » alors que les longueurs sont en centimètres signifie arrondir au **dixième de centimètre** ($0{,}1\\text{ cm} = 1\\text{ mm}$), et non à l’unité ! Ne pas oublier la valeur exacte demandée.'
            },
            {
              label: '4.b',
              points: 3,
              statement:
                'Démontrer que le triangle $CDE$ est rectangle en $E$, puis calculer la somme des aires des deux triangles $ABC$ et $CDE$ (surface totale de tôle nécessaire pour l’enseigne).',
              decoding:
                'Deux chemins élégants : utiliser la propriété « si deux droites sont parallèles et qu’une troisième est perpendiculaire à l’une, alors elle est perpendiculaire à l’autre », OU utiliser le fait que $CDE$ est une réduction de $CAB$ (qui conserve les angles droits).',
              hint:
                'On sait que $(AB) \\parallel (DE)$ et $(AB) \\perp (AE)$, donc $(DE) \\perp (AE)$. Puis calculer $\\mathcal{A}(ABC) = \\dfrac{AB \\times AC}{2}$ et $\\mathcal{A}(CDE) = \\dfrac{DE \\times CE}{2}$.',
              solution:
                'On sait que $(AB) \\parallel (DE)$ et que $(AB) \\perp (AE)$ (d’après la question 1 et l’alignement de $A, C, E$).\n\nOr, **si deux droites sont parallèles et si une troisième droite est perpendiculaire à l’une, alors elle est perpendiculaire à l’autre**. On en déduit que $(DE) \\perp (AE)$, donc **le triangle $CDE$ est rectangle en $E$**.\n\n*(Autre méthode : $DE^2 + CE^2 = 4{,}5^2 + 6^2 = 20{,}25 + 36 = 56{,}25 = 7{,}5^2 = CD^2$, donc par la réciproque de Pythagore, $CDE$ est rectangle en $E$.)*\n\nCalculons les aires des deux triangles rectangles :\n- $\\mathcal{A}(ABC) = \\dfrac{AB \\times AC}{2} = \\dfrac{6 \\times 8}{2} = 24\\text{ cm}^2$.\n- $\\mathcal{A}(CDE) = \\dfrac{DE \\times CE}{2} = \\dfrac{4{,}5 \\times 6}{2} = 13{,}5\\text{ cm}^2$.\n\nLa surface totale de tôle est donc :\n\n$$\\mathcal{A}_{\\text{totale}} = 24 + 13{,}5 = 37{,}5\\text{ cm}^2$$\n\n**La somme des aires des deux triangles est exactement $37{,}5\\text{ cm}^2$.**',
              verification:
                'Vérification par le rapport de réduction $k = 0{,}75$ : $\\mathcal{A}(CDE) = k^2 \\times \\mathcal{A}(ABC) = 0{,}75^2 \\times 24 = 0{,}5625 \\times 24 = 13{,}5\\text{ cm}^2$. Parfaitement cohérent !',
              pitfalls:
                'Dans un triangle rectangle, l’aire vaut $\\dfrac{\\text{produit des côtés de l’angle droit}}{2}$ : ne pas oublier de diviser par $2$ et ne pas multiplier par l’hypoténuse !'
            }
          ]
        },

        /* -------------------- EX 4 : PROGRAMME DE CALCUL, TABLEUR & LITTÉRAL (20 pts) -------------------- */
        {
          number: 4,
          title: 'Programme de calcul, tableur et calcul littéral',
          points: 20,
          recommendedTime: '25 min',
          themes: ['Programme de calcul', 'Tableur', 'Développement', 'Factorisation a²-b²', 'Équation produit nul'],
          context:
            'On considère le programme de calcul suivant :\n\n- Choisir un nombre ;\n- Ajouter $3$ à ce nombre ;\n- Élever le résultat au carré ;\n- Soustraire $16$ au résultat obtenu.\n\nUn élève a saisi ce programme dans un tableur afin de tester plusieurs nombres de départ et obtient la feuille suivante :\n\n| | A | B | C | D | E | F |\n| :---: | :--- | :---: | :---: | :---: | :---: | :---: |\n| **1** | **Nombre choisi** | $-5$ | $-2$ | $0$ | $1$ | $4$ |\n| **2** | **Résultat** | $-12$ | $-15$ | $-7$ | $0$ | $33$ |',
          svg: '',
          questions: [
            {
              label: '1',
              points: 3,
              statement:
                'Vérifier que si l’on choisit $4$ comme nombre de départ, le programme renvoie $33$. Quel résultat obtient-on si l’on choisit $-7$ au départ ?',
              decoding:
                'Question d’appropriation : rédiger chaque étape proprement (sans enchaîner des signes « $=$ » faux du type $4+3 = 7^2 = 49 - 16 = 33$ !). Attention aux parenthèses autour du nombre négatif lorsqu’on élève au carré.',
              hint:
                'Appliquer les quatre instructions dans l’ordre à $4$, puis à $-7$. Rappel : $(-4)^2 = (-4) \\times (-4) = +16$.',
              solution:
                '- **Avec $4$ comme nombre de départ** :\n  - Ajouter $3$ : $4 + 3 = 7$.\n  - Élever au carré : $7^2 = 49$.\n  - Soustraire $16$ : $49 - 16 = 33$.\n  On retrouve bien le résultat $33$.\n\n- **Avec $-7$ comme nombre de départ** :\n  - Ajouter $3$ : $-7 + 3 = -4$.\n  - Élever au carré : $(-4)^2 = 16$.\n  - Soustraire $16$ : $16 - 16 = 0$.\n\n**En choisissant $-7$ au départ, le programme renvoie $0$.**',
              verification:
                'Avec l’expression globale $(x + 3)^2 - 16$ : $(4+3)^2 - 16 = 49 - 16 = 33$ et $(-7+3)^2 - 16 = (-4)^2 - 16 = 0$.',
              pitfalls:
                'Deux fautes très sanctionnées : écrire $-4^2 = -16$ au lieu de $(-4)^2 = +16$, et écrire des égalités fausses en cascade comme « $4 + 3 = 7^2 = 49$ ».'
            },
            {
              label: '2',
              points: 3,
              statement:
                'Quelle formule doit-on saisir dans la cellule `B2` avant de l’étirer vers la droite jusqu’en `F2` ?',
              decoding:
                'Règle absolue du tableur au Brevet : une formule commence **obligatoirement par le signe `=`** et fait référence à la **cellule** `B1` (jamais à la valeur numérique `-5` !).',
              hint:
                'Traduire « élever au carré le contenu de `B1` augmenté de $3$, puis soustraire $16$ » en commençant par `=`.',
              solution:
                'Dans la cellule `B2`, le nombre de départ se trouve dans la cellule `B1`. On doit donc saisir la formule suivante :\n\n```text\n=(B1+3)^2-16\n```\n\n*(Les formules équivalentes $\\texttt{=(B1+3)*(B1+3)-16}$ ou $\\texttt{=B1\\textasciicircum 2+6*B1-7}$ sont également acceptées.)*',
              verification:
                'En étirant vers la droite, `B1` devient automatiquement `C1`, `D1`, `E1`, `F1`. En `E2`, `(1+3)^2-16 = 16-16 = 0`, ce qui coïncide avec le tableau !',
              pitfalls:
                'Oublier le signe `=` au début, écrire `=(-5+3)^2-16` (qui ne s’adapterait pas lors de l’étirement) ou oublier les parenthèses `=B1+3^2-16`.'
            },
            {
              label: '3',
              points: 4,
              statement:
                'On note $x$ le nombre choisi au départ et $P(x)$ le résultat renvoyé par le programme. Exprimer $P(x)$ en fonction de $x$, puis montrer que :\n\n$$P(x) = x^2 + 6x - 7$$',
              decoding:
                'Traduire les étapes en expression littérale, puis **développer et réduire** à l’aide de l’identité remarquable $(a + b)^2 = a^2 + 2ab + b^2$ (ou de la double distributivité $(x+3)(x+3)$).',
              hint:
                'Écrire $P(x) = (x + 3)^2 - 16$, puis développer $(x + 3)^2 = x^2 + 2 \\times x \\times 3 + 3^2$.',
              solution:
                'En appliquant successivement les étapes du programme à un nombre $x$ :\n- Ajouter $3$ : $x + 3$ ;\n- Élever au carré : $(x + 3)^2$ ;\n- Soustraire $16$ : $(x + 3)^2 - 16$.\n\nAinsi, $P(x) = (x + 3)^2 - 16$.\n\nDéveloppons cette expression en utilisant $(a + b)^2 = a^2 + 2ab + b^2$ (ou $(x+3)(x+3)$) :\n\n$$\\begin{aligned} P(x) &= (x + 3)^2 - 16 \\\\ &= x^2 + 2 \\times x \\times 3 + 3^2 - 16 \\\\ &= x^2 + 6x + 9 - 16 \\\\ &= x^2 + 6x - 7 \\end{aligned}$$\n\n**On obtient bien $P(x) = x^2 + 6x - 7$.**',
              verification:
                'Testons avec les valeurs du tableur : pour $x = 0$, $0^2 + 6(0) - 7 = -7$ (cellule D2) ; pour $x = -2$, $4 - 12 - 7 = -15$ (cellule C2). Exact !',
              pitfalls:
                'Oublier le double produit dans $(x + 3)^2$ (écrire $x^2 + 9$ est faux !). Si l’identité remarquable pose doute, revenir à la double distributivité $(x+3)(x+3) = x^2 + 3x + 3x + 9$.'
            },
            {
              label: '4',
              points: 5,
              statement:
                'En partant de l’écriture $P(x) = (x + 3)^2 - 16$, factoriser $P(x)$ et montrer que :\n\n$$P(x) = (x - 1)(x + 7)$$',
              decoding:
                'Reconnaître immédiatement une **différence de deux carrés** $a^2 - b^2 = (a - b)(a + b)$ avec $a = x + 3$ et $b = 4$ (car $16 = 4^2$) !',
              hint:
                'Réécrire $16$ sous la forme $4^2$, puis appliquer $a^2 - b^2 = (a - b)(a + b)$ avec $a = x + 3$ et $b = 4$.',
              solution:
                'On remarque que $16 = 4^2$. L’expression $P(x)$ est donc une différence de deux carrés de la forme $a^2 - b^2$ avec $a = x + 3$ et $b = 4$ :\n\n$$\\begin{aligned} P(x) &= (x + 3)^2 - 4^2 \\\\ &= \\big((x + 3) - 4\\big)\\big((x + 3) + 4\\big) \\\\ &= (x + 3 - 4)(x + 3 + 4) \\\\ &= (x - 1)(x + 7) \\end{aligned}$$\n\n**On obtient bien la forme factorisée $P(x) = (x - 1)(x + 7)$.**',
              verification:
                'Redéveloppons rapidement pour contrôler : $(x - 1)(x + 7) = x^2 + 7x - x - 7 = x^2 + 6x - 7$. Cela coïncide parfaitement avec la question 3 !',
              pitfalls:
                'Prendre $b = 16$ au lieu de $b = 4$ ! Attention aussi à ne pas simplement développer $(x - 1)(x + 7)$ si la consigne exige explicitement de **factoriser** $(x+3)^2 - 16$.'
            },
            {
              label: '5',
              points: 5,
              statement:
                'Déterminer **tous** les nombres de départ permettant d’obtenir $0$ comme résultat du programme de calcul.',
              decoding:
                '« Obtenir $0$ » $\\implies$ résoudre $P(x) = 0$. On choisit la **forme factorisée** de la question 4 afin de se ramener à une **équation produit nul** !',
              hint:
                'Résoudre $(x - 1)(x + 7) = 0$ en citant la propriété fondamentale : « un produit de facteurs est nul si et seulement si au moins l’un de ses facteurs est nul ».',
              solution:
                'On cherche les valeurs de $x$ telles que $P(x) = 0$. En utilisant la forme factorisée établie à la question 4, cela revient à résoudre l’équation produit nul :\n\n$$(x - 1)(x + 7) = 0$$\n\nOr, **un produit de facteurs est nul si et seulement si au moins l’un de ses facteurs est nul**. Donc :\n\n$$x - 1 = 0 \\qquad \\text{ou} \\qquad x + 7 = 0$$\n\n$$x = 1 \\qquad \\text{ou} \\qquad x = -7$$\n\n**Les deux nombres de départ permettant d’obtenir $0$ sont $1$ et $-7$.**',
              verification:
                'Les deux valeurs ont déjà été observées : $x = 1$ dans la colonne E du tableur ($E2 = 0$), et $x = -7$ calculé à la question 1 !',
              pitfalls:
                'Oublier la phrase de propriété de l’équation produit nul, ou ne donner qu’une seule des deux solutions trouvées par lecture du tableur sans prouver qu’il n’y en a pas d’autres.'
            }
          ]
        },

        /* -------------------- EX 5 : SCRATCH & ESPACE / VOLUMES (20 pts) -------------------- */
        {
          number: 5,
          title: 'Algorithmique Scratch & Géométrie dans l’espace (Silo cylindro-conique)',
          points: 20,
          recommendedTime: '30 min',
          themes: ['Scratch (boucles & variable)', 'Cylindre & Cône', 'Réduction (k³)', 'Conversions & Débit'],
          context:
            '**Partie A — Algorithmique (Scratch)**\n\nOn considère le script Scratch ci-dessous, où le stylo est initialement relevé :\n\n```scratch\nQuand le drapeau vert est cliqué\nEffacer tout\nAller à x: 0 y: 0\nS\'orienter à 90\nMettre longueur à 40\nStylo en position d\'écriture\nRépéter 4 fois\n    Répéter 3 fois\n        Avancer de (longueur) pas\n        Tourner de 120 degrés (sens antihoraire)\n    fin\n    Ajouter 20 à longueur\nfin\n```\n\n**Partie B — Espace, volumes et débit**\n\nUn silo de stockage est constitué d’un cylindre de révolution de rayon $R = 30\\text{ cm}$ et de hauteur $H_1 = 80\\text{ cm}$, surmonté à sa partie inférieure d’un cône de révolution de même rayon $R = 30\\text{ cm}$ et de hauteur $H_2 = 60\\text{ cm}$ (voir schéma).\n\n*Rappels* : $V_{\\text{cylindre}} = \\pi R^2 h$ ; $V_{\\text{cône}} = \\dfrac{1}{3}\\pi R^2 h$ ; $1\\text{ L} = 1\\text{ dm}^3 = 1\\,000\\text{ cm}^3$.',
          svg:
            '<svg viewBox="0 0 380 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Silo constitué d un cylindre et d un cône avec sable">' +
            '<rect width="380" height="280" rx="10" fill="#F8FAFC" stroke="#E2E8F0"/>' +
            '<polygon points="117,198 183,198 150,246" fill="#FDE68A" fill-opacity="0.85"/>' +
            '<ellipse cx="150" cy="198" rx="33" ry="8" fill="#FCD34D" stroke="#D97706" stroke-width="1.6"/>' +
            '<path d="M 84 46 L 84 150 L 150 246 L 216 150 L 216 46" fill="none" stroke="#1E293B" stroke-width="2.2"/>' +
            '<ellipse cx="150" cy="46" rx="66" ry="15" fill="#EFF6FF" stroke="#1E293B" stroke-width="2.2"/>' +
            '<path d="M 84 150 A 66 15 0 0 0 216 150" fill="none" stroke="#1E293B" stroke-width="2"/>' +
            '<path d="M 84 150 A 66 15 0 0 1 216 150" fill="none" stroke="#64748B" stroke-width="1.4" stroke-dasharray="5,4"/>' +
            '<line x1="150" y1="46" x2="216" y2="46" stroke="#2563EB" stroke-width="1.8"/>' +
            '<line x1="150" y1="150" x2="150" y2="246" stroke="#64748B" stroke-width="1.4" stroke-dasharray="4,4"/>' +
            '<circle cx="150" cy="46" r="2.8" fill="#2563EB"/>' +
            '<circle cx="150" cy="246" r="3" fill="#0F172A"/>' +
            '<line x1="238" y1="46" x2="238" y2="150" stroke="#1E3A8A" stroke-width="1.6"/>' +
            '<line x1="233" y1="46" x2="243" y2="46" stroke="#1E3A8A" stroke-width="1.6"/>' +
            '<line x1="233" y1="150" x2="243" y2="150" stroke="#1E3A8A" stroke-width="1.6"/>' +
            '<line x1="238" y1="150" x2="238" y2="246" stroke="#0F766E" stroke-width="1.6"/>' +
            '<line x1="233" y1="246" x2="243" y2="246" stroke="#0F766E" stroke-width="1.6"/>' +
            '<line x1="56" y1="198" x2="56" y2="246" stroke="#D97706" stroke-width="1.6"/>' +
            '<line x1="51" y1="198" x2="61" y2="198" stroke="#D97706" stroke-width="1.6"/>' +
            '<line x1="51" y1="246" x2="61" y2="246" stroke="#D97706" stroke-width="1.6"/>' +
            '<g font-family="system-ui, -apple-system, sans-serif" font-size="12.5" font-weight="600">' +
            '<text x="155" y="40" fill="#2563EB">R = 30 cm</text>' +
            '<text x="248" y="102" fill="#1E3A8A">H₁ = 80 cm</text>' +
            '<text x="248" y="203" fill="#0F766E">H₂ = 60 cm</text>' +
            '<text x="10" y="226" fill="#B45309">h\' = 30</text>' +
            '<text x="145" y="264" fill="#0F172A">S</text>' +
            '<text x="255" y="264" font-size="11" font-weight="500" fill="#64748B">Sable (Q 2.b)</text>' +
            '</g></svg>',
          questions: [
            {
              label: '1.a',
              points: 4,
              statement:
                'Quelle figure géométrique précise est tracée lors de la première exécution de la boucle interne « Répéter 3 fois » ? Justifier la mesure des angles intérieurs de cette figure.',
              decoding:
                'Piège incontournable de Scratch : le lutin tourne de l’**angle extérieur** ($120^\\circ$) ! L’angle intérieur du polygone vaut donc $180^\\circ - 120^\\circ = 60^\\circ$.',
              hint:
                'Le lutin trace $3$ segments de même longueur ($40$ pas) et tourne $3$ fois de $120^\\circ$ ($3 \\times 120^\\circ = 360^\\circ$). Calculer $180^\\circ - 120^\\circ$.',
              solution:
                'Lors de la première itération de la boucle externe, la variable `longueur` vaut $40$.\n\nLa boucle interne « Répéter 3 fois » fait avancer le lutin de $40$ pas puis tourner de $120^\\circ$ dans le sens antihoraire. Comme $3 \\times 120^\\circ = 360^\\circ$, le lutin revient exactement à son point de départ et à son orientation initiale après avoir tracé $3$ côtés de même longueur $40$ pas.\n\nDe plus, en tournant de $120^\\circ$ par rapport à son prolongement rectiligne, chaque **angle intérieur** du polygone mesure :\n\n$$180^\\circ - 120^\\circ = 60^\\circ$$\n\n**La figure tracée est donc un triangle équilatéral de côté $40$ pas (dont les trois angles intérieurs mesurent chacun $60^\\circ$).**',
              verification:
                'La somme des trois angles intérieurs vaut bien $3 \\times 60^\\circ = 180^\\circ$, caractéristique d’un triangle équilatéral.',
              pitfalls:
                'Écrire que les angles du triangle mesurent $120^\\circ$ ! Toujours distinguer l’angle de rotation du lutin (angle extérieur) de l’angle intérieur du polygone.'
            },
            {
              label: '1.b',
              points: 4,
              statement:
                'Combien de triangles sont tracés au total à la fin de l’exécution du script ? Donner la longueur du côté de chacun d’eux, puis calculer le périmètre du plus grand triangle tracé.',
              decoding:
                'Suivre la variable `longueur` itération par itération ! Attention au moment où `Ajouter 20 à longueur` s’exécute : c’est **après** le tracé de chaque triangle.',
              hint:
                'La boucle externe s’exécute $4$ fois. Lister les $4$ valeurs successives de `longueur` au moment du tracé, puis multiplier le plus grand côté par $3$.',
              solution:
                'La boucle externe « Répéter 4 fois » fait tracer un triangle équilatéral puis augmente `longueur` de $20$ à la fin de chaque passage :\n\n- **1er triangle** : côté $= 40$ pas (puis `longueur` passe à $60$) ;\n- **2e triangle** : côté $= 60$ pas (puis `longueur` passe à $80$) ;\n- **3e triangle** : côté $= 80$ pas (puis `longueur` passe à $100$) ;\n- **4e triangle** : côté $= 100$ pas (puis `longueur` passe à $120$ et la boucle s’arrête).\n\nIl y a donc **$4$ triangles équilatéraux** tracés, de côtés respectifs **$40$, $60$, $80$ et $100$ pas**.\n\nLe plus grand triangle a pour côté $100$ pas ; son périmètre vaut :\n\n$$\\mathcal{P} = 3 \\times 100 = 300\\text{ pas}$$',
              verification:
                'Quatre valeurs en progression arithmétique de raison $20$ commençant à $40$ : $40 + 3 \\times 20 = 100$ pas.',
              pitfalls:
                'Piège classique : croire que le plus grand triangle mesure $120$ pas parce que la variable `longueur` vaut $120$ à la toute fin du script ! Or la boucle est déjà terminée quand `longueur` passe à $120$.'
            },
            {
              label: '2.a',
              points: 4,
              statement:
                'Calculer le volume exact (en fonction de $\\pi$) du cylindre, celui du cône, puis le volume total du silo en $\\text{cm}^3$. En déduire sa contenance totale en litres, arrondie à l’unité.',
              decoding:
                'Conserver la valeur exacte avec $\\pi$ tout au long des calculs intermédiaires, additionner les coefficients de $\\pi$, puis convertir en litres ($\\div 1\\,000$) et arrondir seulement à la fin.',
              hint:
                'Utiliser $R = 30\\text{ cm}$, $H_1 = 80\\text{ cm}$ et $H_2 = 60\\text{ cm}$. Rappel : $30^2 = 900$ et $1\\text{ L} = 1\\,000\\text{ cm}^3$.',
              solution:
                '- **Volume du cylindre** :\n$$V_{\\text{cylindre}} = \\pi \\times R^2 \\times H_1 = \\pi \\times 30^2 \\times 80 = \\pi \\times 900 \\times 80 = 72\\,000\\pi\\text{ cm}^3$$\n\n- **Volume du cône** :\n$$V_{\\text{cône}} = \\frac{1}{3} \\times \\pi \\times R^2 \\times H_2 = \\frac{1}{3} \\times \\pi \\times 900 \\times 60 = 18\\,000\\pi\\text{ cm}^3$$\n\n- **Volume total du silo** :\n$$V_{\\text{total}} = 72\\,000\\pi + 18\\,000\\pi = 90\\,000\\pi\\text{ cm}^3$$\n\n- **Conversion en litres** : comme $1\\text{ L} = 1\\,000\\text{ cm}^3$, on divise par $1\\,000$ :\n$$V_{\\text{total}} = 90\\pi\\text{ L} \\approx 282{,}743\\text{ L}$$\n\n**Le silo a un volume exact de $90\\,000\\pi\\text{ cm}^3$ (soit $90\\pi\\text{ L}$), ce qui représente environ $283\\text{ L}$ arrondis à l’unité.**',
              verification:
                'Ordre de grandeur : $90 \\times 3{,}1416 \\approx 282{,}74\\text{ L}$. Un cylindre de $60\\text{ cm}$ de diamètre sur environ $1\\text{ m}$ de hauteur équivalente contient bien un peu moins de $300\\text{ L}$.',
              pitfalls:
                'Oublier le facteur $\\dfrac{1}{3}$ dans le volume du cône, confondre rayon et diamètre, ou remplacer $\\pi$ par $3{,}14$ dès le début (ce qui donnerait $90 \\times 3{,}14 = 282{,}6 \\approx 283$, mais peut fausser des arrondis plus fins) : toujours utiliser la touche $\\pi$ de la calculatrice !'
            },
            {
              label: '2.b',
              points: 4,
              statement:
                'On verse du sable uniquement dans la partie conique jusqu’à une hauteur $h\' = 30\\text{ cm}$ mesurée depuis le sommet $S$. Déterminer le coefficient de réduction $k$ du petit cône de sable par rapport au grand cône, puis calculer le volume exact (en fonction de $\\pi$) de sable et sa valeur en litres arrondie au dixième près.',
              decoding:
                'Section d’un cône par un plan parallèle à sa base $\\implies$ **réduction** de rapport $k = \\dfrac{h\'}{H_2}$. Réflexe en or : les longueurs sont multipliées par $k$, les aires par $k^2$, et les **volumes par $k^3$** !',
              hint:
                'Calculer $k = \\dfrac{30}{60} = \\dfrac{1}{2}$, puis multiplier $V_{\\text{cône}} = 18\\,000\\pi\\text{ cm}^3$ par $k^3 = \\left(\\dfrac{1}{2}\\right)^3 = \\dfrac{1}{8}$.',
              solution:
                'La surface libre du sable étant horizontale (parallèle à la base du cône), le petit cône de sable est une réduction du grand cône de hauteur $H_2 = 60\\text{ cm}$.\n\nLe coefficient de réduction vaut :\n\n$$k = \\frac{h\'}{H_2} = \\frac{30}{60} = \\frac{1}{2} = 0{,}5$$\n\nLors d’une réduction de rapport $k$, les **volumes sont multipliés par $k^3$**. Ici, $k^3 = \\left(\\dfrac{1}{2}\\right)^3 = \\dfrac{1}{8}$. Ainsi :\n\n$$V_{\\text{sable}} = k^3 \\times V_{\\text{cône}} = \\frac{1}{8} \\times 18\\,000\\pi = 2\\,250\\pi\\text{ cm}^3$$\n\nConvertissons en litres :\n\n$$V_{\\text{sable}} = 2{,}25\\pi\\text{ L} \\approx 7{,}069\\text{ L}$$\n\n**Le volume exact de sable est $2\\,250\\pi\\text{ cm}^3$, soit environ $7{,}1\\text{ L}$ arrondis au dixième près.**',
              verification:
                'Par calcul direct : le rayon réduit vaut $r\' = 0{,}5 \\times 30 = 15\\text{ cm}$, donc $V_{\\text{sable}} = \\dfrac{1}{3} \\pi \\times 15^2 \\times 30 = 2\\,250\\pi\\text{ cm}^3$. Exactement le même résultat !',
              pitfalls:
                'Piège majeur : diviser le volume par $2$ (au lieu de $2^3 = 8$) ! À mi-hauteur, un cône rempli depuis sa pointe ne contient qu’un **huitième** de son volume total.'
            },
            {
              label: '2.c',
              points: 4,
              statement:
                'Le silo étant entièrement rempli (volume exact $V_{\\text{total}} = 90\\pi\\text{ L}$), on ouvre la vanne inférieure qui laisse s’écouler son contenu à un débit constant de $15\\text{ L/min}$. Combien de temps (en minutes et secondes, arrondi à la seconde près) faut-il pour vider complètement le silo ?',
              decoding:
                'Relation débit / volume / temps : $\\text{Débit} = \\dfrac{\\text{Volume}}{\\text{Durée}}$, donc $\\text{Durée} = \\dfrac{\\text{Volume}}{\\text{Débit}}$. Utiliser la valeur exacte $90\\pi\\text{ L}$ pour éviter toute dérive d’arrondi !',
              hint:
                'Calculer $t = \\dfrac{90\\pi}{15} = 6\\pi\\text{ min}$, obtenir la valeur décimale en minutes, puis multiplier la partie décimale par $60$ pour convertir en secondes.',
              solution:
                'La durée $t$ (en minutes) nécessaire pour vider le silo de volume $V_{\\text{total}} = 90\\pi\\text{ L}$ au débit $D = 15\\text{ L/min}$ est :\n\n$$t = \\frac{V_{\\text{total}}}{D} = \\frac{90\\pi}{15} = 6\\pi\\text{ min} \\approx 18{,}8496\\text{ min}$$\n\nConvertissons la partie décimale de minute en secondes :\n\n$$0{,}8496 \\times 60 \\approx 50{,}97\\text{ s} \\approx 51\\text{ s}$$\n\n**Il faut donc $18\\text{ minutes}$ et $51\\text{ secondes}$ (arrondi à la seconde près) pour vider entièrement le silo.**',
              verification:
                'En $18\\text{ min } 51\\text{ s} = 18{,}85\\text{ min}$, le volume écoulé vaut $15 \\times 18{,}85 = 282{,}75\\text{ L}$, quasi identique à $90\\pi \\approx 282{,}74\\text{ L}$.',
              pitfalls:
                'Ne jamais écrire $18{,}85\\text{ min} = 18\\text{ min } 85\\text{ s}$ ! Une minute contient $60$ secondes, pas $100$. Attention aussi : utiliser l’arrondi intermédiaire $283\\text{ L}$ donnerait $283 / 15 = 18{,}867\\text{ min} \\approx 18\\text{ min } 52\\text{ s}$ ($1$ seconde d’écart).'
            }
          ]
        }
      ]
    },

    /* =====================================================================
       SUJET 2 : BREVET (DNB) — CENTRES ÉTRANGERS & AMÉRIQUE DU NORD
       ===================================================================== */
    {
      id: 'dnb-etranger-2',
      exam: 'brevet',
      track: 'Série Générale (DNB)',
      title: 'Brevet (DNB) — Centres Étrangers & Amérique du Nord (Sujet Complet)',
      session: 'Centres Étrangers & Amérique du Nord · Sujet Type Officiel',
      durationMinutes: 120,
      totalPoints: 100,
      difficulty: 'Standard DNB',
      themes: [
        'Statistiques & Probabilités à deux épreuves',
        'Fonctions linéaires et affines',
        'Thalès, Homothétie & Tangente',
        'Arithmétique, Fractions & Pourcentages',
        'Grandeurs composées & Scratch conditionnel'
      ],
      overview:
        'Sujet inspiré des sessions exigeantes des **Centres Étrangers et d’Amérique du Nord** (100 points, 5 exercices de 20 points). Ce sujet met l’accent sur la **lecture critique** (piège de la moyenne des vitesses, interprétation de la médiane, choix d’un diviseur contraint par un intervalle) et sur la **double approche graphique / algébrique** des fonctions affines. **Conseil de l’Agrégé** : soignez les arbres de probabilités, nommez systématiquement les propriétés utilisées et vérifiez vos réponses concrètes par un test d’ordre de grandeur.',
      exercises: [
        /* -------------------- EX 1 : STATS & PROBAS (20 pts) -------------------- */
        {
          number: 1,
          title: 'Statistiques sportives & Probabilités à deux épreuves',
          points: 20,
          recommendedTime: '25 min',
          themes: ['Statistiques (moyenne, médiane, étendue)', 'Probabilités à deux épreuves', 'Événement contraire'],
          context:
            '**Partie A — Compétition de lancer de javelot**\n\nLors d’une finale académique, on a relevé les meilleures performances (en mètres) des $11$ athlètes qualifiés :\n\n$$34{,}5 \\;;\\; 38{,}5 \\;;\\; 31{,}8 \\;;\\; 42{,}0 \\;;\\; 36{,}4 \\;;\\; 39{,}1 \\;;\\; 33{,}5 \\;;\\; 41{,}2 \\;;\\; 35{,}8 \\;;\\; 37{,}5 \\;;\\; 40{,}0$$\n\n**Partie B — Tombola du club**\n\nÀ l’issue de la compétition, une tombola utilise deux urnes opaques contenant des boules indiscernables au toucher :\n- **Urne 1** : $3$ boules rouges ($R$) et $2$ boules bleues ($B$) ;\n- **Urne 2** : $1$ boule rouge ($R$), $2$ boules bleues ($B$) et $1$ boule jaune ($J$).\n\nUn participant tire au hasard une boule dans l’urne 1, puis une boule dans l’urne 2.',
          svg: '',
          questions: [
            {
              label: '1.a',
              points: 3,
              statement:
                'Calculer la moyenne exacte de cette série de $11$ lancers (en mètres).',
              decoding:
                'Définition de la moyenne arithmétique : somme de toutes les valeurs divisée par l’effectif total ($11$). Compter le nombre de termes additionnés pour n’en oublier aucun !',
              hint:
                'Additionner soigneusement les $11$ distances, puis diviser la somme par $11$.',
              solution:
                'Calculons la somme des $11$ performances :\n\n$$S = 34{,}5 + 38{,}5 + 31{,}8 + 42{,}0 + 36{,}4 + 39{,}1 + 33{,}5 + 41{,}2 + 35{,}8 + 37{,}5 + 40{,}0 = 410{,}3\\text{ m}$$\n\nLa moyenne $\\bar{x}$ de la série est donc :\n\n$$\\bar{x} = \\frac{410{,}3}{11} = 37{,}3\\text{ m}$$\n\n**La performance moyenne des $11$ finalistes est exactement égale à $37{,}3\\text{ m}$.**',
              verification:
                '$37{,}3 \\times 11 = 373 + 37{,}3 = 410{,}3$. La moyenne ($37{,}3$) est bien comprise entre le minimum ($31{,}8$) et le maximum ($42{,}0$).',
              pitfalls:
                'Omettre une valeur lors de la saisie à la calculatrice ou diviser par $10$ au lieu de $11$. Toujours compter les valeurs (ici $11$) avant de diviser.'
            },
            {
              label: '1.b',
              points: 4,
              statement:
                'Déterminer la médiane et l’étendue de cette série de lancers, puis interpréter concrètement la valeur de la médiane.',
              decoding:
                'Réflexe vital pour la **médiane** : **trier d’abord la série par ordre croissant** ! Comme l’effectif $N = 11$ est impair, la médiane est la valeur de rang $\\dfrac{11 + 1}{2} = 6$.',
              hint:
                'Ranger les $11$ valeurs de la plus petite à la plus grande : repérer la $6^\\text{e}$ valeur (médiane) et calculer $\\text{maximum} - \\text{minimum}$ (étendue).',
              solution:
                'Rangeons d’abord les $11$ performances par ordre croissant :\n\n$$31{,}8 < 33{,}5 < 34{,}5 < 35{,}8 < 36{,}4 < \\mathbf{37{,}5} < 38{,}5 < 39{,}1 < 40{,}0 < 41{,}2 < 42{,}0$$\n\n- **Médiane** : l’effectif total est $N = 11$ (impair), et $11 = 2 \\times 5 + 1$. La médiane est donc la $6^\\text{e}$ valeur de la série ordonnée, soit **$37{,}5\\text{ m}$**.\n  *Interprétation* : **au moins la moitié** ($50\\,\\%$) des finalistes a réalisé un lancer inférieur ou égal à $37{,}5\\text{ m}$, et **au moins la moitié** a réalisé un lancer supérieur ou égal à $37{,}5\\text{ m}$.\n- **Étendue** : c’est la différence entre la plus grande et la plus petite valeur :\n$$e = 42{,}0 - 31{,}8 = 10{,}2\\text{ m}$$\n\n**La médiane vaut $37{,}5\\text{ m}$ et l’étendue vaut $10{,}2\\text{ m}$.**',
              verification:
                'Dans la liste triée, il y a exactement $5$ valeurs strictement inférieures à $37{,}5$ et $5$ valeurs strictement supérieures à $37{,}5$ ($5 + 1 + 5 = 11$).',
              pitfalls:
                'Prendre la $6^\\text{e}$ valeur de la liste **non triée** ($39{,}1$) est l’erreur la plus fréquente ! De même, pour l’interprétation, bien formuler « au moins la moitié… supérieur ou égal / inférieur ou égal ».'
            },
            {
              label: '1.c',
              points: 3,
              statement:
                'Un athlète est sélectionné pour la finale nationale s’il réalise un lancer d’au moins $38\\text{ m}$. Quel pourcentage des finalistes (arrondi au dixième près) est sélectionné ?',
              decoding:
                '« Au moins $38\\text{ m}$ » signifie $\\ge 38\\text{ m}$. On compte l’effectif correspondant dans la liste triée, puis on calcule $\\dfrac{\\text{effectif}}{\\text{effectif total}} \\times 100$.',
              hint:
                'Compter combien de valeurs sont supérieures ou égales à $38{,}0$, diviser par $11$ et multiplier par $100$.',
              solution:
                'D’après la série ordonnée de la question 1.b, les performances supérieures ou égales à $38\\text{ m}$ sont :\n\n$$38{,}5 \\;;\\; 39{,}1 \\;;\\; 40{,}0 \\;;\\; 41{,}2 \\;;\\; 42{,}0$$\n\nIl y a donc **$5$ athlètes sélectionnés sur $11$**.\n\nLe pourcentage correspondant vaut :\n\n$$\\frac{5}{11} \\times 100 \\approx 45{,}4545\\,\\%$$\n\n**Environ $45{,}5\\,\\%$ des finalistes sont sélectionnés pour la finale nationale (arrondi au dixième près).**',
              verification:
                '$5$ sur $11$ est légèrement inférieur à la moitié ($5{,}5$ sur $11 = 50\\,\\%$), donc $45{,}5\\,\\%$ est tout à fait cohérent.',
              pitfalls:
                'Arrondir $45{,}4545\\dots$ à $45{,}4\\,\\%$ au lieu de $45{,}5\\,\\%$ (le chiffre des centièmes est $5$, donc on arrondit au dixième supérieur !).'
            },
            {
              label: '2.a',
              points: 5,
              statement:
                'Pour la tombola (Partie B), représenter l’expérience aléatoire à l’aide d’un arbre pondéré ou d’un tableau, puis calculer la probabilité d’obtenir **deux boules de la même couleur**.',
              decoding:
                'Expérience à **deux épreuves indépendantes** : sur un arbre pondéré, la probabilité d’un chemin est le **produit** des probabilités rencontrées le long de ses branches, et la probabilité d’un événement est la **somme** des probabilités de ses chemins favorables.',
              hint:
                'Dans l’urne 1 ($5$ boules) : $P(R_1) = \\dfrac{3}{5}$, $P(B_1) = \\dfrac{2}{5}$. Dans l’urne 2 ($4$ boules) : $P(R_2) = \\dfrac{1}{4}$, $P(B_2) = \\dfrac{2}{4}$, $P(J_2) = \\dfrac{1}{4}$. Les issues « même couleur » sont $(R\\,; R)$ et $(B\\,; B)$.',
              solution:
                'L’urne 1 contient $3 + 2 = 5$ boules ($P(R_1) = \\dfrac{3}{5}$ et $P(B_1) = \\dfrac{2}{5}$). L’urne 2 contient $1 + 2 + 1 = 4$ boules ($P(R_2) = \\dfrac{1}{4}$, $P(B_2) = \\dfrac{2}{4} = \\dfrac{1}{2}$ et $P(J_2) = \\dfrac{1}{4}$).\n\nRésumons les $6$ chemins pondérés dans un tableau des issues :\n\n| Issue | $(R\\,; R)$ | $(R\\,; B)$ | $(R\\,; J)$ | $(B\\,; R)$ | $(B\\,; B)$ | $(B\\,; J)$ |\n| :---: | :---: | :---: | :---: | :---: | :---: | :---: |\n| **Probabilité** | $\\dfrac{3}{5}\\times\\dfrac{1}{4}=\\dfrac{3}{20}$ | $\\dfrac{3}{5}\\times\\dfrac{2}{4}=\\dfrac{6}{20}$ | $\\dfrac{3}{5}\\times\\dfrac{1}{4}=\\dfrac{3}{20}$ | $\\dfrac{2}{5}\\times\\dfrac{1}{4}=\\dfrac{2}{20}$ | $\\dfrac{2}{5}\\times\\dfrac{2}{4}=\\dfrac{4}{20}$ | $\\dfrac{2}{5}\\times\\dfrac{1}{4}=\\dfrac{2}{20}$ |\n\n*(Note : il est impossible d’obtenir $(J\\,; J)$ car l’urne 1 ne contient aucune boule jaune.)*\n\nL’événement $M$ « obtenir deux boules de la même couleur » est réalisé par les deux issues incompatibles $(R\\,; R)$ et $(B\\,; B)$ :\n\n$$P(M) = P(R\\,; R) + P(B\\,; B) = \\frac{3}{20} + \\frac{4}{20} = \\frac{7}{20} = 0{,}35$$\n\n**La probabilité d’obtenir deux boules de la même couleur est $\\dfrac{7}{20}$ (soit $0{,}35$ ou $35\\,\\%$).**',
              verification:
                'Somme de toutes les probabilités du tableau : $\\dfrac{3 + 6 + 3 + 2 + 4 + 2}{20} = \\dfrac{20}{20} = 1$. Aucune issue n’a été oubliée !',
              pitfalls:
                'Additionner les probabilités le long d’un chemin au lieu de les multiplier, ou traiter les $6$ couples de couleurs comme équiprobables ($\\dfrac{2}{6} = \\dfrac{1}{3}$ est FAUX car les effectifs des couleurs sont inégaux !).'
            },
            {
              label: '2.b',
              points: 5,
              statement:
                'Calculer la probabilité de n’obtenir **aucune boule rouge**, puis en déduire la probabilité d’obtenir **au moins une boule rouge**.',
              decoding:
                'Réflexe d’Agrégé incontournable : dès que l’énoncé contient l’expression **« au moins un(e) »**, passer par l’**événement contraire** (« aucun(e) ») avec $P(E) = 1 - P(\\overline{E})$ !',
              hint:
                '« Aucune boule rouge » correspond aux issues $(B\\,; B)$ et $(B\\,; J)$ (soit $B$ dans l’urne 1 ET « non $R$ » dans l’urne 2). Soustraire ensuite ce résultat à $1$.',
              solution:
                'Notons $A$ l’événement « obtenir au moins une boule rouge ». Son événement contraire $\\overline{A}$ est « n’obtenir aucune boule rouge ».\n\n- **Calcul de $P(\\overline{A})$** : ne tirer aucune boule rouge revient à obtenir $(B\\,; B)$ ou $(B\\,; J)$. D’après le tableau de la question 2.a :\n$$P(\\overline{A}) = P(B\\,; B) + P(B\\,; J) = \\frac{4}{20} + \\frac{2}{20} = \\frac{6}{20} = \\frac{3}{10} = 0{,}3$$\n*(Ou directement : $P(\\text{non } R_1) \\times P(\\text{non } R_2) = \\dfrac{2}{5} \\times \\dfrac{3}{4} = \\dfrac{6}{20} = \\dfrac{3}{10}$.)*\n\n- **Calcul de $P(A)$** : la somme des probabilités d’un événement et de son contraire vaut $1$ :\n$$P(A) = 1 - P(\\overline{A}) = 1 - \\frac{3}{10} = \\frac{7}{10} = 0{,}7$$\n\n**La probabilité de n’obtenir aucune boule rouge est $\\dfrac{3}{10}$ ($0{,}3$), et celle d’obtenir au moins une boule rouge est $\\dfrac{7}{10}$ ($0{,}7$).**',
              verification:
                'Vérification directe par somme des issues contenant au moins un $R$ : $(R\\,;R), (R\\,;B), (R\\,;J), (B\\,;R) \\implies \\dfrac{3+6+3+2}{20} = \\dfrac{14}{20} = \\dfrac{7}{10}$. Parfait !',
              pitfalls:
                'Confondre « au moins une boule rouge » ($1$ ou $2$ boules rouges) avec « exactement une boule rouge » (qui exclut $(R\\,; R)$ et donnerait $\\dfrac{11}{20}$).'
            }
          ]
        },

        /* -------------------- EX 2 : FONCTIONS LINÉAIRES ET AFFINES (20 pts) -------------------- */
        {
          number: 2,
          title: 'Fonctions linéaires et affines — Comparaison de tarifs de cinéma',
          points: 20,
          recommendedTime: '25 min',
          themes: ['Fonction linéaire', 'Fonction affine', 'Lecture graphique', 'Équation', 'Antécédent', 'Inéquation'],
          context:
            'Un cinéma propose à ses spectateurs deux formules tarifaires sur une année :\n\n- **Tarif A (sans abonnement)** : $9\\text{ €}$ par séance ;\n- **Tarif B (avec carte d’abonnement)** : une carte annuelle à $24\\text{ €}$, puis $5\\text{ €}$ par séance.\n\nLe graphique ci-dessous représente le prix payé (en euros) en fonction du nombre $x$ de séances pour chacun des deux tarifs (droites $d_1$ et $d_2$).',
          svg:
            '<svg viewBox="0 0 460 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Représentation graphique des tarifs A et B de cinéma">' +
            '<rect width="460" height="300" rx="10" fill="#F8FAFC" stroke="#E2E8F0"/>' +
            '<g stroke="#E2E8F0" stroke-width="1">' +
            '<line x1="96" y1="30" x2="96" y2="250"/><line x1="132" y1="30" x2="132" y2="250"/><line x1="168" y1="30" x2="168" y2="250"/>' +
            '<line x1="204" y1="30" x2="204" y2="250"/><line x1="240" y1="30" x2="240" y2="250"/><line x1="276" y1="30" x2="276" y2="250"/>' +
            '<line x1="312" y1="30" x2="312" y2="250"/><line x1="348" y1="30" x2="348" y2="250"/><line x1="384" y1="30" x2="384" y2="250"/><line x1="420" y1="30" x2="420" y2="250"/>' +
            '<line x1="60" y1="226" x2="425" y2="226"/><line x1="60" y1="202" x2="425" y2="202"/><line x1="60" y1="178" x2="425" y2="178"/>' +
            '<line x1="60" y1="154" x2="425" y2="154"/><line x1="60" y1="130" x2="425" y2="130"/><line x1="60" y1="106" x2="425" y2="106"/>' +
            '<line x1="60" y1="82" x2="425" y2="82"/><line x1="60" y1="58" x2="425" y2="58"/><line x1="60" y1="34" x2="425" y2="34"/>' +
            '</g>' +
            '<line x1="60" y1="250" x2="435" y2="250" stroke="#0F172A" stroke-width="2"/>' +
            '<line x1="60" y1="250" x2="60" y2="24" stroke="#0F172A" stroke-width="2"/>' +
            '<polygon points="435,250 427,246 427,254" fill="#0F172A"/>' +
            '<polygon points="60,24 56,32 64,32" fill="#0F172A"/>' +
            '<line x1="60" y1="250" x2="420" y2="34" stroke="#2563EB" stroke-width="2.6"/>' +
            '<line x1="60" y1="192.4" x2="420" y2="72.4" stroke="#0F766E" stroke-width="2.6"/>' +
            '<line x1="276" y1="120.4" x2="276" y2="250" stroke="#DC2626" stroke-width="1.4" stroke-dasharray="5,4"/>' +
            '<line x1="60" y1="120.4" x2="276" y2="120.4" stroke="#DC2626" stroke-width="1.4" stroke-dasharray="5,4"/>' +
            '<circle cx="276" cy="120.4" r="4.2" fill="#DC2626"/>' +
            '<circle cx="60" cy="192.4" r="3.5" fill="#0F766E"/>' +
            '<g font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155" text-anchor="middle">' +
            '<text x="60" y="266">0</text><text x="96" y="266">1</text><text x="132" y="266">2</text><text x="168" y="266">3</text>' +
            '<text x="204" y="266">4</text><text x="240" y="266">5</text><text x="276" y="266" fill="#DC2626" font-weight="700">6</text>' +
            '<text x="312" y="266">7</text><text x="348" y="266">8</text><text x="384" y="266">9</text><text x="420" y="266">10</text>' +
            '</g>' +
            '<g font-family="system-ui, -apple-system, sans-serif" font-size="11" fill="#334155" text-anchor="end">' +
            '<text x="53" y="230">10</text><text x="53" y="206">20</text><text x="53" y="182">30</text><text x="53" y="158">40</text>' +
            '<text x="53" y="134">50</text><text x="53" y="110">60</text><text x="53" y="86">70</text><text x="53" y="62">80</text><text x="53" y="38">90</text>' +
            '</g>' +
            '<g font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="700">' +
            '<text x="388" y="42" fill="#2563EB">d₁</text>' +
            '<text x="426" y="76" fill="#0F766E">d₂</text>' +
            '<text x="284" y="112" fill="#DC2626" font-size="11.5">(6 ; 54)</text>' +
            '<text x="68" y="22" fill="#0F172A" font-size="11.5">Prix (€)</text>' +
            '<text x="355" y="286" fill="#0F172A" font-size="11.5">Nombre de séances (x)</text>' +
            '</g></svg>',
          questions: [
            {
              label: '1',
              points: 4,
              statement:
                'Calculer le prix payé avec le Tarif A et avec le Tarif B pour $4$ séances, puis pour $10$ séances. Indiquer dans chaque cas le tarif le plus avantageux.',
              decoding:
                'Mise en route numérique concrète : vérifier qu’on comprend bien le rôle du prix fixe de l’abonnement ($24\\text{ €}$ payé une seule fois, quel que soit le nombre de séances).',
              hint:
                'Tarif A $= 9 \\times (\\text{nombre de séances})$ ; Tarif B $= 24 + 5 \\times (\\text{nombre de séances})$.',
              solution:
                '- **Pour $4$ séances** :\n  - Tarif A : $9 \\times 4 = 36\\text{ €}$.\n  - Tarif B : $24 + 5 \\times 4 = 24 + 20 = 44\\text{ €}$.\n  Comme $36 < 44$, **le Tarif A est le plus avantageux pour $4$ séances**.\n\n- **Pour $10$ séances** :\n  - Tarif A : $9 \\times 10 = 90\\text{ €}$.\n  - Tarif B : $24 + 5 \\times 10 = 24 + 50 = 74\\text{ €}$.\n  Comme $74 < 90$, **le Tarif B est le plus avantageux pour $10$ séances**.',
              verification:
                'Sur le graphique, à $x = 4$, la droite bleue ($d_1$, $y=36$) est bien en dessous de la droite verte ($d_2$, $y=44$) ; à $x = 10$, c’est l’inverse ($74 < 90$).',
              pitfalls:
                'Ne pas oublier la phrase de comparaison finale indiquant quel tarif est le plus avantageux dans **chacun** des deux cas.'
            },
            {
              label: '2',
              points: 4,
              statement:
                'On note $x$ le nombre de séances sur l’année. Exprimer les prix $f(x)$ (Tarif A) et $g(x)$ (Tarif B) en fonction de $x$. Préciser la nature de chacune de ces deux fonctions, puis justifier quelle droite ($d_1$ ou $d_2$) représente $f$ et laquelle représente $g$.',
              decoding:
                'Reconnaître une **fonction linéaire** $f(x) = ax$ (droite passant par l’origine $O(0\\,;0)$) et une **fonction affine** $g(x) = ax + b$ (droite d’ordonnée à l’origine $b = 24$).',
              hint:
                'Écrire $f(x) = 9x$ et $g(x) = 5x + 24$. Regarder l’ordonnée de chaque droite pour $x = 0$.',
              solution:
                'En fonction du nombre $x$ de séances :\n\n$$f(x) = 9x \\qquad \\text{et} \\qquad g(x) = 5x + 24$$\n\n- **Nature des fonctions** :\n  - $f$ est une **fonction linéaire** (de la forme $ax$ avec $a = 9$, traduisant une situation de proportionnalité).\n  - $g$ est une **fonction affine** (de la forme $ax + b$ avec $a = 5$ et $b = 24$).\n\n- **Association aux droites** :\n  - La représentation graphique d’une fonction linéaire est une droite passant par l’origine $O(0\\,;0)$ (en effet $f(0) = 0$). **La droite $d_1$ représente donc la fonction $f$ (Tarif A).**\n  - Pour $x = 0$, on a $g(0) = 24$, donc la droite représentant $g$ coupe l’axe des ordonnées au point $(0\\,; 24)$. **La droite $d_2$ représente donc la fonction $g$ (Tarif B).**',
              verification:
                'Pour $x = 10$ : $d_1$ passe par $(10\\,; 90)$ et $f(10) = 90$ ; $d_2$ passe par $(10\\,; 74)$ et $g(10) = 74$. Cohérent !',
              pitfalls:
                'Dire simplement « $d_1$ représente $f$ » sans justifier par le passage par l’origine ou par l’ordonnée à l’origine $g(0) = 24$.'
            },
            {
              label: '3',
              points: 4,
              statement:
                'Déterminer par le calcul (en résolvant une équation) le nombre de séances pour lequel les deux tarifs sont égaux, ainsi que le prix correspondant. Vérifier la cohérence avec le graphique.',
              decoding:
                '« Les deux tarifs sont égaux » $\\iff f(x) = g(x)$. Graphiquement, cela correspond aux coordonnées du **point d’intersection** des deux droites $d_1$ et $d_2$.',
              hint:
                'Résoudre $9x = 5x + 24$, puis calculer $f(x)$ (et vérifier avec $g(x)$) pour obtenir le prix commun.',
              solution:
                'Les deux tarifs sont égaux lorsque $f(x) = g(x)$, c’est-à-dire :\n\n$$\\begin{aligned} 9x &= 5x + 24 \\\\ 9x - 5x &= 24 \\\\ 4x &= 24 \\\\ x &= \\frac{24}{4} = 6 \\end{aligned}$$\n\nCalculons le prix correspondant pour $6$ séances :\n\n$$f(6) = 9 \\times 6 = 54\\text{ €} \\qquad \\text{et} \\qquad g(6) = 5 \\times 6 + 24 = 30 + 24 = 54\\text{ €}$$\n\n**Pour $6$ séances, les deux tarifs sont égaux et coûtent tous les deux $54\\text{ €}$.** Cela est parfaitement cohérent avec le graphique, où les droites $d_1$ et $d_2$ se coupent au point de coordonnées $(6\\,; 54)$.',
              verification:
                'Pour $5$ séances : A $= 45\\text{ €}$, B $= 49\\text{ €}$ ; pour $6$ séances : A $= B = 54\\text{ €}$ ; pour $7$ séances : A $= 63\\text{ €}$, B $= 59\\text{ €}$. Le basculement s’opère bien à $x = 6$.',
              pitfalls:
                'Se contenter d’une lecture graphique quand l’énoncé exige « par le calcul », ou oublier de donner le **prix correspondant** ($54\\text{ €}$).'
            },
            {
              label: '4',
              points: 4,
              statement:
                'Claire dispose d’un budget annuel de $64\\text{ €}$ pour aller au cinéma. Calculer l’antécédent de $64$ par la fonction $g$, puis indiquer le nombre maximal de séances qu’elle peut voir avec le Tarif A et avec le Tarif B.',
              decoding:
                'Vocabulaire fondamental des fonctions : trouver l’**antécédent** de $64$ par $g$ signifie résoudre l’équation **$g(x) = 64$** (et surtout pas calculer $g(64)$ !).',
              hint:
                'Résoudre $5x + 24 = 64$. Pour le Tarif A, diviser $64$ par $9$ et prendre la partie entière (on ne peut pas acheter une fraction de séance !).',
              solution:
                '- **Antécédent de $64$ par $g$** : on résout l’équation $g(x) = 64$ :\n$$\\begin{aligned} 5x + 24 &= 64 \\\\ 5x &= 64 - 24 \\\\ 5x &= 40 \\\\ x &= \\frac{40}{5} = 8 \\end{aligned}$$\nL’antécédent de $64$ par $g$ est **$8$**. Avec le Tarif B, Claire peut donc voir exactement **$8$ séances** pour $64\\text{ €}$.\n\n- **Nombre maximal de séances avec le Tarif A** : on cherche le plus grand entier $x$ tel que $9x \\le 64$. Or :\n$$\\frac{64}{9} \\approx 7{,}11$$\nAvec $7$ séances, elle paie $7 \\times 9 = 63\\text{ €} \\le 64\\text{ €}$ (il lui reste $1\\text{ €}$), alors que $8$ séances coûteraient $72\\text{ €} > 64\\text{ €}$.\n\n**Avec un budget de $64\\text{ €}$, Claire peut voir au maximum $7$ séances avec le Tarif A et $8$ séances avec le Tarif B.**',
              verification:
                '$g(8) = 5 \\times 8 + 24 = 64\\text{ €}$ exact ; $f(7) = 63\\text{ €} \\le 64\\text{ €} < 72\\text{ €} = f(8)$.',
              pitfalls:
                'Confondre **image** ($g(64) = 344$) et **antécédent** (résoudre $g(x) = 64$). Ne pas répondre « $7{,}11$ séances » pour le Tarif A : un nombre de séances est un entier naturel !'
            },
            {
              label: '5',
              points: 4,
              statement:
                'Le cinéma lance un troisième tarif C : un forfait annuel illimité au prix unique de $84\\text{ €}$. À partir de combien de séances le Tarif C devient-il **strictement** plus avantageux que le Tarif B ?',
              decoding:
                '« Strictement plus avantageux » se traduit par une **inéquation stricte** : $\\text{Tarif C} < \\text{Tarif B}$, soit $84 < 5x + 24$.',
              hint:
                'Résoudre $84 < 5x + 24$, puis conclure avec le plus petit entier $x$ vérifiant strictement l’inégalité.',
              solution:
                'Le Tarif C ($84\\text{ €}$) est strictement plus avantageux que le Tarif B ($5x + 24\\text{ €}$) lorsque :\n\n$$\\begin{aligned} 84 &< 5x + 24 \\\\ 84 - 24 &< 5x \\\\ 60 &< 5x \\\\ \\frac{60}{5} &< x \\\\ 12 &< x \\end{aligned}$$\n\nLe nombre de séances $x$ étant un entier, la condition $x > 12$ signifie $x \\ge 13$.\n\n**Le Tarif C devient strictement plus avantageux que le Tarif B à partir de $13$ séances.**',
              verification:
                'Pour $12$ séances, Tarif B $= 5 \\times 12 + 24 = 84\\text{ €} =$ Tarif C (égalité, donc pas strictement plus avantageux). Pour $13$ séances, Tarif B $= 89\\text{ €} > 84\\text{ €}$. Exact !',
              pitfalls:
                'Répondre « à partir de $12$ séances » ! À $12$ séances, les deux tarifs sont égaux ($84\\text{ €}$). Le mot **strictement** impose de passer à l’entier suivant : $13$.'
            }
          ]
        },

        /* -------------------- EX 3 : GÉOMÉTRIE & HOMOTHÉTIE (20 pts) -------------------- */
        {
          number: 3,
          title: 'Géométrie plane, réciproque de Thalès, homothétie et trigonométrie',
          points: 20,
          recommendedTime: '25 min',
          themes: ['Réciproque de Thalès', 'Pythagore', 'Homothétie', 'Rapport des aires (k²)', 'Tangente'],
          context:
            'On considère un triangle $ABC$ rectangle en $A$ tel que $AB = 9\\text{ cm}$ et $AC = 12\\text{ cm}$.\n\nOn place un point $M$ sur le segment $[AB]$ tel que $AM = 3\\text{ cm}$, et un point $N$ sur le segment $[AC]$ tel que $AN = 4\\text{ cm}$.',
          svg:
            '<svg viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triangle rectangle ABC avec segment MN parallèle à BC">' +
            '<rect width="420" height="260" rx="10" fill="#F8FAFC" stroke="#E2E8F0"/>' +
            '<polygon points="70,215 70,35 310,215" fill="#EFF6FF" fill-opacity="0.7"/>' +
            '<polygon points="70,215 70,155 150,215" fill="#CCFBF1" fill-opacity="0.8"/>' +
            '<rect x="70" y="201" width="14" height="14" fill="none" stroke="#1E293B" stroke-width="1.6"/>' +
            '<polygon points="70,215 70,35 310,215" fill="none" stroke="#1E293B" stroke-width="2.3"/>' +
            '<line x1="70" y1="155" x2="150" y2="215" stroke="#0F766E" stroke-width="2.4"/>' +
            '<circle cx="70" cy="215" r="3.5" fill="#0F172A"/>' +
            '<circle cx="70" cy="35" r="3.5" fill="#0F172A"/>' +
            '<circle cx="310" cy="215" r="3.5" fill="#0F172A"/>' +
            '<circle cx="70" cy="155" r="3.5" fill="#0F766E"/>' +
            '<circle cx="150" cy="215" r="3.5" fill="#0F766E"/>' +
            '<g font-family="system-ui, -apple-system, sans-serif" font-size="14" font-weight="700" fill="#0F172A">' +
            '<text x="50" y="232">A</text>' +
            '<text x="50" y="34">B</text>' +
            '<text x="320" y="224">C</text>' +
            '<text x="48" y="160" fill="#0F766E">M</text>' +
            '<text x="145" y="236" fill="#0F766E">N</text>' +
            '</g>' +
            '<g font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600">' +
            '<text x="12" y="190" fill="#0F766E">3 cm</text>' +
            '<text x="12" y="102" fill="#1E3A8A">AB = 9 cm</text>' +
            '<text x="98" y="234" fill="#0F766E">4 cm</text>' +
            '<text x="210" y="242" fill="#1E3A8A">AC = 12 cm</text>' +
            '</g></svg>',
          questions: [
            {
              label: '1',
              points: 4,
              statement:
                'Démontrer que les droites $(MN)$ et $(BC)$ sont parallèles.',
              decoding:
                'On veut prouver un **parallélisme** à partir de longueurs sur deux côtés issus d’un même sommet $A$ $\\implies$ **réciproque du théorème de Thalès**. Deux conditions obligatoires : égalité des rapports (calculés **séparément**) ET **alignement des points dans le même ordre**.',
              hint:
                'Calculer séparément $\\dfrac{AM}{AB}$ et $\\dfrac{AN}{AC}$, constater qu’ils sont égaux à $\\dfrac{1}{3}$, et mentionner l’ordre d’alignement de $A, M, B$ et $A, N, C$.',
              solution:
                'Calculons séparément les rapports $\\dfrac{AM}{AB}$ et $\\dfrac{AN}{AC}$ :\n\n- D’une part : $\\dfrac{AM}{AB} = \\dfrac{3}{9} = \\dfrac{1}{3}$.\n- D’autre part : $\\dfrac{AN}{AC} = \\dfrac{4}{12} = \\dfrac{1}{3}$.\n\nOn constate que $\\dfrac{AM}{AB} = \\dfrac{AN}{AC}$.\n\nDe plus, les points $A, M, B$ d’une part et les points $A, N, C$ d’autre part sont **alignés dans le même ordre** (car $M \\in [AB]$ et $N \\in [AC]$).\n\nD’après la **réciproque du théorème de Thalès**, les droites $(MN)$ et $(BC)$ sont **parallèles**.',
              verification:
                'Vérification par produits en croix : $AM \\times AC = 3 \\times 12 = 36$ et $AN \\times AB = 4 \\times 9 = 36$. Égalité exacte !',
              pitfalls:
                'Oublier la phrase sur l’alignement des points **dans le même ordre** (indispensable !), ou remplacer $\\dfrac{1}{3}$ par une valeur approchée $0{,}33$ : on ne prouve jamais une égalité exacte avec des arrondis !'
            },
            {
              label: '2',
              points: 4,
              statement:
                'Calculer la longueur exacte $BC$, puis la longueur exacte $MN$.',
              decoding:
                'Double enchaînement classique : $BC$ s’obtient par le **théorème de Pythagore** dans $ABC$ rectangle en $A$, puis $MN$ par le **théorème de Thalès** (ou Pythagore dans $AMN$ rectangle en $A$).',
              hint:
                'Dans $ABC$ rectangle en $A$, $BC^2 = AB^2 + AC^2 = 9^2 + 12^2$. Ensuite, comme $(MN) \\parallel (BC)$, $\\dfrac{MN}{BC} = \\dfrac{1}{3}$.',
              solution:
                '- **Calcul de $BC$** : dans le triangle $ABC$ rectangle en $A$, d’après le **théorème de Pythagore** :\n$$BC^2 = AB^2 + AC^2 = 9^2 + 12^2 = 81 + 144 = 225$$\nComme $BC > 0$, on obtient $BC = \\sqrt{225} = 15\\text{ cm}$.\n\n- **Calcul de $MN$** : les points $A, M, B$ et $A, N, C$ sont alignés, et les droites $(MN)$ et $(BC)$ sont parallèles (question 1). D’après le **théorème de Thalès** :\n$$\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC} \\implies \\frac{1}{3} = \\frac{MN}{15}$$\nD’où $MN = \\dfrac{15}{3} = 5\\text{ cm}$.\n\n*(Autre méthode : dans $AMN$ rectangle en $A$, $MN^2 = 3^2 + 4^2 = 25$, d’où $MN = 5\\text{ cm}$.)*\n\n**On obtient exactement $BC = 15\\text{ cm}$ et $MN = 5\\text{ cm}$.**',
              verification:
                '$(3\\,; 4\\,; 5)$ et $(9\\,; 12\\,; 15)$ sont bien deux triangles rectangles semblables de rapport $3$.',
              pitfalls:
                'Écrire $BC = 225\\text{ cm}$ en oubliant la racine carrée, ou oublier l’unité ($\\text{cm}$).'
            },
            {
              label: '3',
              points: 4,
              statement:
                'Le triangle $AMN$ est l’image du triangle $ABC$ par une homothétie. Préciser le **centre** et le **rapport** de cette homothétie.',
              decoding:
                'Une homothétie se caractérise toujours par **deux éléments** : son **centre** (le point invariant, intersection des droites reliant chaque point à son image) et son **rapport $k$** (positif si les points sont du même côté du centre, négatif sinon).',
              hint:
                'Les droites $(BM)$ et $(CN)$ se coupent en $A$ ; $M$ est sur la demi-droite $[AB)$ avec $AM = \\dfrac{1}{3}AB$. Vérifier le sens de transformation : de $ABC$ **vers** $AMN$ !',
              solution:
                'Les points $M$ et $N$ appartiennent respectivement aux demi-droites $[AB)$ et $[AC)$, avec :\n\n$$AM = \\frac{1}{3} AB \\qquad \\text{et} \\qquad AN = \\frac{1}{3} AC$$\n\nDe plus, le point $A$ est invariant et $M, B$ (ainsi que $N, C$) sont situés du **même côté** par rapport au point $A$, donc le rapport est positif.\n\n**Le triangle $AMN$ est l’image du triangle $ABC$ par l’homothétie de centre $A$ et de rapport $k = \\dfrac{1}{3}$.**',
              verification:
                'Comme $0 < k < 1$, il s’agit bien d’une réduction : le triangle image $AMN$ est plus petit que le triangle initial $ABC$.',
              pitfalls:
                'Inverser le rapport et répondre $k = 3$ ! Le rapport $3$ transforme $AMN$ en $ABC$, tandis que la question demande l’homothétie transformant **$ABC$ en $AMN$** (rapport $\\dfrac{\\text{image}}{\\text{initial}} = \\dfrac{1}{3}$).'
            },
            {
              label: '4',
              points: 4,
              statement:
                'Calculer l’aire du triangle $ABC$, puis utiliser le rapport d’homothétie $k$ pour en déduire l’aire du triangle $AMN$ et l’aire du quadrilatère $BMNC$.',
              decoding:
                'Propriété d’agrandissement-réduction : lorsque les longueurs sont multipliées par $k$, les **aires sont multipliées par $k^2$** ! Et le quadrilatère $BMNC$ s’obtient par soustraction d’aires.',
              hint:
                '$\\mathcal{A}(ABC) = \\dfrac{AB \\times AC}{2}$, puis $\\mathcal{A}(AMN) = k^2 \\times \\mathcal{A}(ABC)$ avec $k^2 = \\left(\\dfrac{1}{3}\\right)^2 = \\dfrac{1}{9}$, et $\\mathcal{A}(BMNC) = \\mathcal{A}(ABC) - \\mathcal{A}(AMN)$.',
              solution:
                '- **Aire du triangle $ABC$** (rectangle en $A$) :\n$$\\mathcal{A}(ABC) = \\frac{AB \\times AC}{2} = \\frac{9 \\times 12}{2} = 54\\text{ cm}^2$$\n\n- **Aire du triangle $AMN$** : $AMN$ est l’image de $ABC$ par l’homothétie de rapport $k = \\dfrac{1}{3}$. Les aires sont donc multipliées par $k^2 = \\left(\\dfrac{1}{3}\\right)^2 = \\dfrac{1}{9}$ :\n$$\\mathcal{A}(AMN) = \\frac{1}{9} \\times 54 = 6\\text{ cm}^2$$\n\n- **Aire du quadrilatère $BMNC$** (trapèze) :\n$$\\mathcal{A}(BMNC) = \\mathcal{A}(ABC) - \\mathcal{A}(AMN) = 54 - 6 = 48\\text{ cm}^2$$\n\n**On obtient $\\mathcal{A}(ABC) = 54\\text{ cm}^2$, $\\mathcal{A}(AMN) = 6\\text{ cm}^2$ et $\\mathcal{A}(BMNC) = 48\\text{ cm}^2$.**',
              verification:
                'Calcul direct de $\\mathcal{A}(AMN)$ : $\\dfrac{AM \\times AN}{2} = \\dfrac{3 \\times 4}{2} = 6\\text{ cm}^2$. Parfaitement vérifié !',
              pitfalls:
                'Multiplier l’aire par $k = \\dfrac{1}{3}$ (ce qui donnerait $18\\text{ cm}^2$, FAUX) au lieu de $k^2 = \\dfrac{1}{9}$ ! Ne pas oublier les unités d’aire ($\\text{cm}^2$).'
            },
            {
              label: '5',
              points: 4,
              statement:
                'À l’aide de la tangente dans un triangle rectangle, calculer la mesure de l’angle $\\widehat{ACB}$, arrondie au dixième de degré près.',
              decoding:
                'Consigne explicite sur l’outil : **la tangente** ($\\tan = \\dfrac{\\text{côté opposé}}{\\text{côté adjacent}}$). Bien repérer que pour l’angle en $C$, le côté opposé est $[AB]$ et le côté adjacent est $[AC]$.',
              hint:
                'Dans $ABC$ rectangle en $A$, écrire $\\tan\\!\\left(\\widehat{ACB}\\right) = \\dfrac{AB}{AC} = \\dfrac{9}{12} = 0{,}75$, puis utiliser $\\arctan(0{,}75)$ en mode degrés.',
              solution:
                'Dans le triangle $ABC$ rectangle en $A$, le côté opposé à l’angle $\\widehat{ACB}$ est $[AB]$ et le côté adjacent est $[AC]$. Par définition de la tangente :\n\n$$\\tan\\!\\left(\\widehat{ACB}\\right) = \\frac{AB}{AC} = \\frac{9}{12} = \\frac{3}{4} = 0{,}75$$\n\nÀ la calculatrice (en mode degrés) :\n\n$$\\widehat{ACB} = \\arctan(0{,}75) \\approx 36{,}8699^\\circ$$\n\n**La mesure de l’angle $\\widehat{ACB}$, arrondie au dixième de degré près, est $36{,}9^\\circ$.**',
              verification:
                'Comme $AB < AC$, on s’attend à un angle $\\widehat{ACB} < 45^\\circ$ : $36{,}9^\\circ$ est cohérent. De plus $\\sin(36{,}87^\\circ) \\approx 0{,}60 = \\dfrac{9}{15}$.',
              pitfalls:
                'Inverser opposé et adjacent ($\\dfrac{12}{9}$ donnerait l’angle $\\widehat{ABC} \\approx 53{,}1^\\circ$ !) ou utiliser $\\cos$/$\\sin$ alors que l’énoncé impose explicitement la tangente.'
            }
          ]
        },

        /* -------------------- EX 4 : ARITHMÉTIQUE, FRACTIONS & CARRELAGE (20 pts) -------------------- */
        {
          number: 4,
          title: 'Arithmétique, fractions irréductibles et carrelage d’une terrasse',
          points: 20,
          recommendedTime: '25 min',
          themes: ['Facteurs premiers', 'Fraction irréductible', 'Diviseurs communs', 'Problème concret', 'Remise en %'],
          context:
            'Un propriétaire souhaite carreler entièrement une terrasse rectangulaire de longueur $L = 420\\text{ cm}$ et de largeur $\\ell = 336\\text{ cm}$ avec des dalles carrées identiques, sans aucune découpe (on néglige l’épaisseur des joints).',
          svg: '',
          questions: [
            {
              label: '1',
              points: 4,
              statement:
                'Décomposer $420$ et $336$ en produits de facteurs premiers, puis rendre irréductible la fraction $\\dfrac{336}{420}$.',
              decoding:
                'Divisions successives par $2, 3, 5, 7$, puis simplification de la fraction en barrant tous les facteurs premiers communs au numérateur et au dénominateur.',
              hint:
                '$420 = 10 \\times 42$ et $336 = 2 \\times 168 = 4 \\times 84$. Factoriser complètement jusqu’aux nombres premiers, puis simplifier $\\dfrac{336}{420}$.',
              solution:
                '- **Décomposition de $420$** :\n$$420 = 2 \\times 210 = 2^2 \\times 105 = 2^2 \\times 3 \\times 35 = 2^2 \\times 3 \\times 5 \\times 7$$\n\n- **Décomposition de $336$** :\n$$336 = 2 \\times 168 = 2^2 \\times 84 = 2^3 \\times 42 = 2^4 \\times 21 = 2^4 \\times 3 \\times 7$$\n\n- **Simplification de la fraction** :\n$$\\frac{336}{420} = \\frac{2^4 \\times 3 \\times 7}{2^2 \\times 3 \\times 5 \\times 7} = \\frac{2^2}{5} = \\frac{4}{5}$$\n\nComme $4$ et $5$ sont premiers entre eux, la fraction irréductible est **$\\dfrac{4}{5}$**.',
              verification:
                '$\\dfrac{336}{420} = 0{,}8$ et $\\dfrac{4}{5} = 0{,}8$ ; de plus $4 \\times 84 = 336$ et $5 \\times 84 = 420$. Exact !',
              pitfalls:
                'S’arrêter à une fraction non irréductible comme $\\dfrac{16}{20}$ ou $\\dfrac{8}{10}$, ou laisser un facteur composé ($4$ ou $6$) dans la décomposition.'
            },
            {
              label: '2',
              points: 4,
              statement:
                'Déterminer le plus grand diviseur commun (PGCD) de $420$ et $336$, puis dresser la liste complète de tous les diviseurs communs à $420$ et $336$.',
              decoding:
                'Propriété arithmétique puissante : **les diviseurs communs à deux entiers $a$ et $b$ sont exactement les diviseurs de leur $\\operatorname{PGCD}(a\\,; b)$** !',
              hint:
                'Calculer $\\operatorname{PGCD}(420\\,; 336) = 2^2 \\times 3 \\times 7 = 84$, puis lister les paires de diviseurs de $84$ ($1 \\times 84$, $2 \\times 42$, etc.) pour n’en oublier aucun.',
              solution:
                'À partir des décompositions $420 = 2^2 \\times 3 \\times 5 \\times 7$ et $336 = 2^4 \\times 3 \\times 7$, les facteurs premiers communs affectés de leur plus petit exposant donnent :\n\n$$\\operatorname{PGCD}(420\\,; 336) = 2^2 \\times 3 \\times 7 = 4 \\times 21 = 84$$\n\nLes diviseurs communs à $420$ et $336$ sont exactement les diviseurs de $84$. Cherchons-les par paires de produits égaux à $84$ :\n\n$$84 = 1 \\times 84 = 2 \\times 42 = 3 \\times 28 = 4 \\times 21 = 6 \\times 14 = 7 \\times 12$$\n\n**La liste complète des $12$ diviseurs communs à $420$ et $336$ est donc :**\n\n$$1 \\;;\\; 2 \\;;\\; 3 \\;;\\; 4 \\;;\\; 6 \\;;\\; 7 \\;;\\; 12 \\;;\\; 14 \\;;\\; 21 \\;;\\; 28 \\;;\\; 42 \\;;\\; 84$$',
              verification:
                'Nombre théorique de diviseurs de $84 = 2^2 \\times 3^1 \\times 7^1$ : $(2+1)(1+1)(1+1) = 3 \\times 2 \\times 2 = 12$. Notre liste comporte bien $12$ nombres !',
              pitfalls:
                'Oublier $1$, $84$ ou un diviseur intermédiaire (comme $14$ ou $28$). La méthode par paires ($1 \\times 84$, $2 \\times 42$, ..., jusqu’à $\\sqrt{84} \\approx 9{,}16$) élimine tout risque d’oubli.'
            },
            {
              label: '3',
              points: 4,
              statement:
                'Le magasin ne commercialise que des dalles carrées dont le côté est un nombre entier de centimètres compris entre $25\\text{ cm}$ et $50\\text{ cm}$. Quelles sont les deux dimensions de dalles possibles sans découpe ? Le propriétaire choisit la plus grande des deux : combien de dalles lui faut-il au total ?',
              decoding:
                'Traduire « sans découpe » par : le côté $c$ de la dalle carrée doit diviser à la fois $420$ et $336$, tout en vérifiant $25 \\le c \\le 50$. Puis calculer le nombre de dalles en longueur **multiplié** par le nombre en largeur !',
              hint:
                'Repérer dans la liste de la question 2 les diviseurs compris entre $25$ et $50$. Pour $c = 42\\text{ cm}$, calculer $(420 \\div 42) \\times (336 \\div 42)$.',
              solution:
                'Pour carreler sans découpe, le côté $c$ (en cm) d’une dalle carrée doit être un diviseur commun à $420$ et $336$.\n\nParmi la liste des diviseurs communs obtenue à la question 2, ceux qui sont compris entre $25$ et $50$ sont :\n\n$$28\\text{ cm} \\qquad \\text{et} \\qquad 42\\text{ cm}$$\n\nLe propriétaire choisit la plus grande dimension possible, soit des dalles de **$42\\text{ cm} \\times 42\\text{ cm}$**.\n\nCalculons le nombre de dalles nécessaires :\n- Sur la longueur : $\\dfrac{420}{42} = 10$ dalles ;\n- Sur la largeur : $\\dfrac{336}{42} = 8$ dalles.\n\nAu total, il faut :\n\n$$10 \\times 8 = 80\\text{ dalles}$$\n\n**Les deux dimensions possibles sont $28\\text{ cm}$ et $42\\text{ cm}$. Avec des dalles de $42\\text{ cm}$, il faudra exactement $80$ dalles.**',
              verification:
                'Vérification par les aires : aire de la terrasse $= 420 \\times 336 = 141\\,120\\text{ cm}^2$ ; aire d’une dalle $= 42^2 = 1\\,764\\text{ cm}^2$ ; $\\dfrac{141\\,120}{1\\,764} = 80$ dalles !',
              pitfalls:
                'Additionner $10 + 8 = 18$ dalles au lieu de **multiplier** $10 \\times 8 = 80$ dalles ! Attention également à ne pas choisir $84\\text{ cm}$ en oubliant la contrainte $[25\\,; 50]$.'
            },
            {
              label: '4',
              points: 4,
              statement:
                'Les dalles de $42\\text{ cm}$ sont vendues uniquement par cartons complets de $6$ dalles, au prix de $28{,}50\\text{ €}$ le carton. Combien de cartons le propriétaire doit-il acheter et quel est le montant total avant remise ?',
              decoding:
                'Division euclidienne avec **arrondi à l’entier supérieur** : on ne peut pas acheter une fraction de carton, donc dès qu’il y a un reste non nul, il faut un carton supplémentaire !',
              hint:
                'Effectuer la division euclidienne de $80$ par $6$, ajouter $1$ carton pour les dalles restantes, puis multiplier par $28{,}50\\text{ €}$.',
              solution:
                'Effectuons la division euclidienne de $80$ par $6$ :\n\n$$80 = 6 \\times 13 + 2$$\n\nAvec $13$ cartons, le propriétaire n’aurait que $78$ dalles (il en manquerait $2$). Il doit donc acheter **$14$ cartons** (ce qui lui fournira $14 \\times 6 = 84$ dalles, soit $4$ dalles de réserve).\n\nLe montant total avant remise vaut :\n\n$$14 \\times 28{,}50 = 399\\text{ €}$$\n\n**Le propriétaire doit acheter $14$ cartons pour un montant avant remise de $399\\text{ €}$.**',
              verification:
                '$14 \\times 28 = 392$ et $14 \\times 0{,}50 = 7$, total $= 392 + 7 = 399\\text{ €}$. Exact !',
              pitfalls:
                'Arrondir $80 \\div 6 \\approx 13{,}33$ à l’entier le plus proche ($13$) : il manquerait $2$ dalles pour finir la terrasse !'
            },
            {
              label: '5',
              points: 4,
              statement:
                'Le magasin accorde une remise de $12\\,\\%$ sur le montant total pour tout achat strictement supérieur à $350\\text{ €}$. Calculer le prix final payé par le propriétaire, puis en déduire le coût de revient du carrelage au mètre carré de terrasse (arrondi au centime d’euro près).',
              decoding:
                'Vérifier la condition d’éligibilité ($399 > 350$), appliquer le coefficient multiplicateur $1 - 0{,}12 = 0{,}88$, convertir les dimensions de la terrasse en mètres pour obtenir l’aire en $\\text{m}^2$, puis diviser le prix final par cette aire.',
              hint:
                'Prix final $= 399 \\times 0{,}88$. Aire de la terrasse $= 4{,}20 \\times 3{,}36\\text{ m}^2$ (ou $141\\,120\\text{ cm}^2 \\div 10\\,000$).',
              solution:
                '- **Prix final après remise** : comme $399\\text{ €} > 350\\text{ €}$, le propriétaire bénéficie de la remise de $12\\,\\%$. Diminuer un prix de $12\\,\\%$ revient à le multiplier par $1 - \\dfrac{12}{100} = 0{,}88$ :\n$$P_{\\text{final}} = 399 \\times 0{,}88 = 351{,}12\\text{ €}$$\n\n- **Aire de la terrasse en $\\text{m}^2$** : $L = 420\\text{ cm} = 4{,}20\\text{ m}$ et $\\ell = 336\\text{ cm} = 3{,}36\\text{ m}$, donc :\n$$\\mathcal{A} = 4{,}20 \\times 3{,}36 = 14{,}112\\text{ m}^2$$\n\n- **Coût de revient au mètre carré** :\n$$\\frac{351{,}12}{14{,}112} \\approx 24{,}88095\\text{ €/m}^2$$\n\n**Le propriétaire paie finalement $351{,}12\\text{ €}$, ce qui représente un coût de revient d’environ $24{,}88\\text{ €/m}^2$ (arrondi au centime près).**',
              verification:
                '$12\\,\\%$ de $399 = 47{,}88\\text{ €}$ et $399 - 47{,}88 = 351{,}12\\text{ €}$. De plus $24{,}88 \\times 14{,}112 \\approx 351{,}11\\text{ €}$. Cohérent !',
              pitfalls:
                'Piège de conversion d’aires : $1\\text{ m}^2 = 10\\,000\\text{ cm}^2$ (et NON $100\\text{ cm}^2$ !). Convertir d’abord les longueurs en mètres ($4{,}20\\text{ m}$ et $3{,}36\\text{ m}$) avant de multiplier élimine cette erreur.'
            }
          ]
        },

        /* -------------------- EX 5 : GRANDEURS COMPOSÉES & SCRATCH (20 pts) -------------------- */
        {
          number: 5,
          title: 'Grandeurs composées (Vitesse, Masse volumique) & Scratch conditionnel',
          points: 20,
          recommendedTime: '20 min',
          themes: ['Vitesse moyenne en deux étapes', 'Masse volumique', 'Scratch (Si...Alors...Sinon)', 'Modulo'],
          context:
            '**Partie A — Sortie cycliste en montagne et matériaux**\n\nUn cycliste effectue un aller-retour sur une route de montagne longue de $18\\text{ km}$ :\n- À la **montée**, sa vitesse moyenne est de $12\\text{ km/h}$ ;\n- À la **descente** (même route de $18\\text{ km}$), sa vitesse moyenne est de $36\\text{ km/h}$.\n\nPar ailleurs, le cadre de son vélo est fabriqué en alliage d’aluminium de masse volumique $\\rho = 2{,}7\\text{ g/cm}^3$ et représente un volume de métal $V = 520\\text{ cm}^3$.\n\n**Partie B — Algorithmique (Scratch)**\n\nOn considère le programme Scratch ci-dessous (l’opérateur `a modulo b` renvoie le reste de la division euclidienne de `a` par `b`) :\n\n```scratch\nQuand le drapeau vert est cliqué\nDemander [Choisis un nombre entier positif :] et attendre\nMettre N à (réponse)\nSi ((N modulo 2) = 0) alors\n    Mettre R à (N / 2)\nsinon\n    Mettre R à ((3 * N) + 1)\nfin\nDire (regrouper [Le résultat est ] et (R))\n```',
          svg: '',
          questions: [
            {
              label: '1.a',
              points: 4,
              statement:
                'Calculer la durée de la montée, puis la durée de la descente (exprimées en heures décimales, puis en heures et minutes).',
              decoding:
                'De la relation $v = \\dfrac{d}{t}$, on extrait $t = \\dfrac{d}{v}$. Bien vérifier la cohérence des unités ($\\text{km}$ et $\\text{km/h} \\implies \\text{h}$).',
              hint:
                'Calculer $t_1 = \\dfrac{18}{12}$ et $t_2 = \\dfrac{18}{36}$, puis convertir les parties décimales en minutes en multipliant par $60$.',
              solution:
                '- **Durée de la montée** :\n$$t_1 = \\frac{d}{v_1} = \\frac{18}{12} = 1{,}5\\text{ h} = 1\\text{ h } 30\\text{ min}$$\n*(car $0{,}5 \\times 60 = 30\\text{ min}$)*.\n\n- **Durée de la descente** :\n$$t_2 = \\frac{d}{v_2} = \\frac{18}{36} = 0{,}5\\text{ h} = 30\\text{ min}$$\n\n**Le cycliste met $1\\text{ h } 30\\text{ min}$ ($1{,}5\\text{ h}$) à monter et $30\\text{ min}$ ($0{,}5\\text{ h}$) à descendre.**',
              verification:
                'À $12\\text{ km/h}$, en $1\\text{ h } 30$ il fait $12 + 6 = 18\\text{ km}$. À $36\\text{ km/h}$, en une demi-heure il fait $18\\text{ km}$. Exact !',
              pitfalls:
                'Écrire $1{,}5\\text{ h} = 1\\text{ h } 50\\text{ min}$ ! Toujours se souvenir que $0{,}5\\text{ h}$ représente une demi-heure, soit $30\\text{ min}$.'
            },
            {
              label: '1.b',
              points: 4,
              statement:
                'Un spectateur affirme : « Sa vitesse moyenne sur l’ensemble de l’aller-retour est de $24\\text{ km/h}$, car $\\dfrac{12 + 36}{2} = 24$. » Cette affirmation est-elle exacte ? Calculer la véritable vitesse moyenne du cycliste sur l’ensemble du trajet.',
              decoding:
                '**Piège classique de référence au Brevet** : la vitesse moyenne sur deux étapes de même distance **n’est jamais** la moyenne arithmétique des vitesses (car on passe beaucoup plus de temps à rouler lentement qu’à rouler vite !). Revenir à la définition : $v_{\\text{moy}} = \\dfrac{\\text{distance totale}}{\\text{durée totale}}$.',
              hint:
                'Distance totale $= 18 + 18 = 36\\text{ km}$. Durée totale $= t_1 + t_2 = 1{,}5 + 0{,}5 = 2\\text{ h}$. Calculer le quotient !',
              solution:
                '**L’affirmation du spectateur est FAUSSE.**\n\nPar définition, la vitesse moyenne sur l’ensemble d’un parcours est le quotient de la **distance totale** par la **durée totale** :\n\n- Distance totale aller-retour : $D = 18 + 18 = 36\\text{ km}$.\n- Durée totale : $T = t_1 + t_2 = 1{,}5 + 0{,}5 = 2\\text{ h}$.\n\nLa véritable vitesse moyenne vaut donc :\n\n$$v_{\\text{moy}} = \\frac{D}{T} = \\frac{36}{2} = 18\\text{ km/h}$$\n\n*(Explication qualitative : le cycliste passe $3$ fois plus de temps à $12\\text{ km/h}$ qu’à $36\\text{ km/h}$, ce qui tire la vitesse moyenne vers le bas.)*\n\n**La véritable vitesse moyenne sur l’aller-retour est de $18\\text{ km/h}$ (et non $24\\text{ km/h}$).**',
              verification:
                'En $2\\text{ h}$ à $18\\text{ km/h}$, on parcourt bien $36\\text{ km}$ ; à $24\\text{ km/h}$ pendant $2\\text{ h}$, on aurait parcouru $48\\text{ km} \\neq 36\\text{ km}$.',
              pitfalls:
                'Tomber dans le piège de la moyenne des vitesses, ou oublier de doubler la distance pour l’aller-retour ($18 \\div 2 = 9\\text{ km/h}$, absurde car inférieur aux deux vitesses !).'
            },
            {
              label: '2',
              points: 4,
              statement:
                'Calculer la masse (en grammes, puis en kilogrammes) du cadre en aluminium ($\\rho = 2{,}7\\text{ g/cm}^3$, $V = 520\\text{ cm}^3$). Un cadre haut de gamme en fibre de carbone de même volume pèse $832\\text{ g}$ : calculer la masse volumique du carbone en $\\text{g/cm}^3$.',
              decoding:
                'Formule de la masse volumique : $\\rho = \\dfrac{m}{V}$, d’où $m = \\rho \\times V$. Contrôler systématiquement l’homogénéité des unités ($\\text{g/cm}^3 \\times \\text{cm}^3 = \\text{g}$).',
              hint:
                'Multiplier $2{,}7$ par $520$, puis diviser par $1\\,000$ pour convertir en $\\text{kg}$. Pour le carbone, calculer $\\dfrac{832}{520}$.',
              solution:
                '- **Masse du cadre en aluminium** : d’après la relation $m = \\rho \\times V$ :\n$$m = 2{,}7 \\times 520 = 1\\,404\\text{ g} = 1{,}404\\text{ kg}$$\n\n- **Masse volumique de la fibre de carbone** : pour $m_c = 832\\text{ g}$ et $V = 520\\text{ cm}^3$ :\n$$\\rho_c = \\frac{m_c}{V} = \\frac{832}{520} = 1{,}6\\text{ g/cm}^3$$\n\n**Le cadre en aluminium pèse $1\\,404\\text{ g}$ (soit $1{,}404\\text{ kg}$), et la masse volumique de la fibre de carbone vaut $1{,}6\\text{ g/cm}^3$.**',
              verification:
                '$1{,}6 \\times 520 = 520 + 312 = 832\\text{ g}$. De plus, un cadre de vélo autour de $1{,}4\\text{ kg}$ en aluminium et $832\\text{ g}$ en carbone est tout à fait réaliste !',
              pitfalls:
                'Inverser la formule $\\rho = \\dfrac{m}{V}$ en calculant $\\dfrac{V}{m}$ : toujours vérifier l’unité demandée ($\\text{g/cm}^3$ signifie « grammes divisés par $\\text{cm}^3$ » !).'
            },
            {
              label: '3.a',
              points: 4,
              statement:
                'Dans le programme Scratch de la Partie B, quel message affiche le lutin si l’utilisateur saisit $14$ ? Quel message affiche-t-il si l’utilisateur saisit $7$ ?',
              decoding:
                'Décoder la condition `((N modulo 2) = 0)` : le reste de la division de `N` par $2$ vaut $0$, ce qui signifie simplement **« $N$ est un nombre pair »** !',
              hint:
                'Pour $N = 14$ (pair), exécuter la branche `alors` ($N / 2$). Pour $N = 7$ (impair), exécuter la branche `sinon` ($3N + 1$).',
              solution:
                'La condition `((N modulo 2) = 0)` teste si le reste de la division euclidienne de $N$ par $2$ est nul, c’est-à-dire si **$N$ est pair**.\n\n- **Si l’utilisateur saisit $N = 14$** : $14$ est pair ($14 = 2 \\times 7 + 0$, donc `14 modulo 2 = 0`). La condition est vraie ; le script exécute la branche `alors` :\n$$R = \\frac{14}{2} = 7$$\nLe lutin affiche : **« Le résultat est 7 »**.\n\n- **Si l’utilisateur saisit $N = 7$** : $7$ est impair ($7 = 2 \\times 3 + 1$, donc `7 modulo 2 = 1` $\\neq 0$). La condition est fausse ; le script exécute la branche `sinon` :\n$$R = 3 \\times 7 + 1 = 21 + 1 = 22$$\nLe lutin affiche : **« Le résultat est 22 »**.',
              verification:
                'En identifiant l’algorithme de Syracuse : pair $\\to$ moitié ($14 \\to 7$), impair $\\to$ triple plus un ($7 \\to 22$). Parfait !',
              pitfalls:
                'Ne pas connaître la signification de `modulo` (reste de la division euclidienne, et non quotient !) ou oublier de formuler le message affiché.'
            },
            {
              label: '3.b',
              points: 4,
              statement:
                'On souhaite que le lutin affiche « Le résultat est 16 ». Déterminer **tous** les nombres entiers positifs $N$ que l’utilisateur peut saisir au départ.',
              decoding:
                'Raisonnement par **disjonction de cas** selon les deux branches du `Si...Alors...Sinon` ! Il faut résoudre une équation pour chaque branche **ET vérifier que la solution trouvée vérifie bien la condition de parité de cette branche**.',
              hint:
                'Cas 1 ($N$ pair) : résoudre $N / 2 = 16$ et vérifier que la solution est paire. Cas 2 ($N$ impair) : résoudre $3N + 1 = 16$ et vérifier que la solution est impaire.',
              solution:
                'Pour obtenir $R = 16$, deux cas sont possibles selon la parité de l’entier positif $N$ saisi au départ :\n\n- **Cas 1 : $N$ est pair** (branche `alors`). On résout :\n$$\\frac{N}{2} = 16 \\iff N = 32$$\nVérification de la condition : $32$ est bien un entier positif **pair**, donc cette solution est valide.\n\n- **Cas 2 : $N$ est impair** (branche `sinon`). On résout :\n$$3N + 1 = 16 \\iff 3N = 15 \\iff N = 5$$\nVérification de la condition : $5$ est bien un entier positif **impair**, donc cette solution est également valide.\n\n**Les deux nombres entiers positifs permettant d’obtenir $16$ sont $N = 5$ et $N = 32$.**',
              verification:
                'Test direct du script : $N = 32$ (pair) $\\to 32/2 = 16$ ; $N = 5$ (impair) $\\to 3 \\times 5 + 1 = 16$. Les deux fonctionnent !',
              pitfalls:
                'Ne trouver qu’une seule des deux valeurs (souvent $32$) en oubliant d’explorer la seconde branche ! Et toujours contrôler la condition de parité (si l’on avait cherché $R = 10$, $3N + 1 = 10$ aurait donné $N = 3$ impair valide, alors que pour $R = 13$, $3N + 1 = 13$ aurait donné $N = 4$, qui est **pair** donc à rejeter !).'
            }
          ]
        }
      ]
    }
  );
})();
