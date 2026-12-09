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
    // QUATRIÈME (4e) — 22 nouveaux exercices (4e-1 à 4e-6)
    // =========================================================================

    // -------------------------------------------------------------------------
    // 4e-1 : Nombres relatifs (produit, quotient) et opérations sur les fractions
    // -------------------------------------------------------------------------
    {
      id: 'ex-4e-1-3',
      level: '4e',
      chapterId: '4e-1',
      title: 'Signe d’un produit de nombres relatifs et calculs astucieux',
      difficulty: 1,
      duration: '12 min',
      tags: ['Relatifs', 'Règle des signes', 'Calcul astucieux'],
      statement:
        '1. Déterminer, sans effectuer le calcul, le signe de chacun des produits suivants en justifiant précisément :\n' +
        '- $P_1 = (-2) \\times (+7) \\times (-5) \\times (-1{,}3) \\times (+4)$\n' +
        '- $P_2 = (-1) \\times (-2) \\times (-3) \\times \\dots \\times (-10)$ *(produit de tous les entiers de $-1$ à $-10$)*\n' +
        '- $P_3 = (-4) \\times (-5) \\times 0 \\times (-9) \\times (-11)$\n\n' +
        '2. Calculer astucieusement en regroupant intelligemment les facteurs :\n' +
        '- $A = (-2{,}5) \\times (-7) \\times (-4) \\times (+2)$\n' +
        '- $B = \\dfrac{(-12) \\times (-15)}{(-9) \\times (+10)}$\n\n' +
        '3. Soient $a$, $b$ et $c$ trois nombres relatifs non nuls tels que $a \\times b < 0$, $a \\times c > 0$ et $b < 0$.\n' +
        'Déterminer le signe de $a$, le signe de $c$, puis celui du quotient $Q = \\dfrac{a \\times b \\times c}{-b}$.',
      hints: [
        'Dans un produit de facteurs non nuls, compter le nombre de facteurs négatifs : s’il est pair, le produit est positif ; s’il est impair, le produit est négatif.',
        'Pour la question 3, partir de la seule information directe ($b < 0$) et remonter de proche en proche grâce à la règle des signes, sans oublier que $-b$ est l’opposé de $b$ (donc positif !).'
      ],
      solution:
        '**1. Signe des produits sans calcul**\n\n' +
        '- **$P_1$** ne comporte aucun facteur nul et contient **$3$ facteurs négatifs** ($-2$, $-5$ et $-1{,}3$). Comme $3$ est impair, **$P_1$ est strictement négatif**.\n' +
        '- **$P_2$** est un produit de $10$ facteurs tous strictement négatifs. Comme $10$ est pair, **$P_2$ est strictement positif**.\n' +
        '- **$P_3$** comporte le facteur $0$, donc **$P_3 = 0$** (un produit est nul dès que l’un de ses facteurs est nul ; il n’est ni strictement positif ni strictement négatif).\n\n' +
        '**2. Calculs astucieux**\n\n' +
        '- **Calcul de $A$ :** on compte $3$ facteurs négatifs (impair), donc $A < 0$. On regroupe ensuite $2{,}5 \\times 4 = 10$ et $7 \\times 2 = 14$ :\n' +
        '$$\n' +
        'A = -\\bigl[(2{,}5 \\times 4) \\times (7 \\times 2)\\bigr] = -(10 \\times 14) = -140.\n' +
        '$$\n\n' +
        '- **Calcul de $B$ :** au numérateur, deux facteurs négatifs donnent un produit positif ; au dénominateur, un seul facteur négatif donne un produit négatif. Le quotient global est donc négatif. Simplifions avant de multiplier :\n' +
        '$$\n' +
        'B = -\\frac{12 \\times 15}{9 \\times 10} = -\\frac{(3 \\times 4) \\times (3 \\times 5)}{(3 \\times 3) \\times (2 \\times 5)} = -\\frac{4}{2} = -2.\n' +
        '$$\n\n' +
        '**3. Détermination des signes de $a$, $c$ et $Q$**\n\n' +
        '- On sait que $b < 0$ et $a \\times b < 0$. Un produit négatif provient de deux facteurs de signes contraires, donc **$a > 0$**.\n' +
        '- On sait que $a > 0$ et $a \\times c > 0$. Un produit positif provient de deux facteurs de même signe, donc **$c > 0$**.\n' +
        '- **Signe de $Q$ :** puisque $a > 0$, $b < 0$ et $c > 0$, le numérateur $a \\times b \\times c$ comporte un seul facteur négatif, donc $a \\times b \\times c < 0$. Au dénominateur, comme $b < 0$, son opposé vérifie $-b > 0$. Le quotient d’un négatif par un positif est négatif : **$Q < 0$**.\n' +
        '*(Remarque éclair : en simplifiant par $b \\neq 0$, on a directement $Q = -a \\times c < 0$.)*',
      agregNote:
        'Un piège conceptuel majeur au collège consiste à croire que $-b$ est toujours négatif ! Le signe « $-$ » devant une lettre signifie « opposé de » : lorsque $b < 0$, le nombre $-b$ est strictement positif.'
    },
    {
      id: 'ex-4e-1-4',
      level: '4e',
      chapterId: '4e-1',
      title: 'Division de fractions, priorités opératoires et simplification',
      difficulty: 2,
      duration: '15 min',
      tags: ['Fractions', 'Division', 'Priorités opératoires'],
      statement:
        'Calculer chacune des expressions suivantes en détaillant les étapes et en donnant le résultat sous forme de fraction irréductible :\n\n' +
        '- $A = \\dfrac{5}{6} - \\dfrac{7}{6} \\div \\dfrac{14}{9}$\n' +
        '- $B = \\left(\\dfrac{2}{3} - \\dfrac{5}{4}\\right) \\div \\left(\\dfrac{7}{6} + \\dfrac{1}{4}\\right)$\n' +
        '- $C = \\dfrac{-8}{15} \\times \\dfrac{25}{-12} - \\dfrac{5}{9} \\div \\left(-\\dfrac{10}{3}\\right)$',
      hints: [
        'Pour $A$, la division est prioritaire sur la soustraction : ne surtout pas calculer $\\dfrac{5}{6} - \\dfrac{7}{6}$ en premier ! Transformer la division en multiplication par l’inverse et simplifier avant de multiplier.',
        'Pour $B$, réduire au même dénominateur ($12$) à l’intérieur de chaque parenthèse avant de diviser ; pour $C$, surveiller le signe de la soustraction d’un nombre négatif.'
      ],
      solution:
        '**1. Calcul de $A$**\n\n' +
        'La division est prioritaire sur la soustraction. Diviser par $\\dfrac{14}{9}$ revient à multiplier par son inverse $\\dfrac{9}{14}$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'A &= \\frac{5}{6} - \\frac{7}{6} \\times \\frac{9}{14} = \\frac{5}{6} - \\frac{7 \\times 3 \\times 3}{2 \\times 3 \\times 7 \\times 2} \\\\\n' +
        '&= \\frac{5}{6} - \\frac{3}{4} = \\frac{10}{12} - \\frac{9}{12} = \\frac{1}{12}.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '**2. Calcul de $B$**\n\n' +
        'Calculons d’abord chaque parenthèse en mettant sur le dénominateur commun $12$ :\n' +
        '$$\n' +
        '\\frac{2}{3} - \\frac{5}{4} = \\frac{8}{12} - \\frac{15}{12} = -\\frac{7}{12} \\qquad \\text{et} \\qquad \\frac{7}{6} + \\frac{1}{4} = \\frac{14}{12} + \\frac{3}{12} = \\frac{17}{12}.\n' +
        '$$\n' +
        'Puis on multiplie par l’inverse (les facteurs $12$ se simplifient immédiatement) :\n' +
        '$$\n' +
        'B = \\left(-\\frac{7}{12}\\right) \\div \\frac{17}{12} = -\\frac{7}{12} \\times \\frac{12}{17} = -\\frac{7}{17}.\n' +
        '$$\n\n' +
        '**3. Calcul de $C$**\n\n' +
        'Effectuons séparément le produit et le quotient prioritaires :\n' +
        '- Premier terme (deux signes « $-$ », donc positif) :\n' +
        '$$\n' +
        '\\frac{-8}{15} \\times \\frac{25}{-12} = +\\frac{(4 \\times 2) \\times (5 \\times 5)}{(3 \\times 5) \\times (4 \\times 3)} = \\frac{10}{9}.\n' +
        '$$\n' +
        '- Second terme (un signe « $-$ », donc négatif) :\n' +
        '$$\n' +
        '\\frac{5}{9} \\div \\left(-\\frac{10}{3}\\right) = -\\frac{5}{9} \\times \\frac{3}{10} = -\\frac{5 \\times 3}{3 \\times 3 \\times 5 \\times 2} = -\\frac{1}{6}.\n' +
        '$$\n' +
        '- Soustraction finale (soustraire $-\\dfrac{1}{6}$ revient à ajouter $+\\dfrac{1}{6}$) :\n' +
        '$$\n' +
        'C = \\frac{10}{9} - \\left(-\\frac{1}{6}\\right) = \\frac{10}{9} + \\frac{1}{6} = \\frac{20}{18} + \\frac{3}{18} = \\frac{23}{18}.\n' +
        '$$\n' +
        'Comme $23$ est premier et ne divise pas $18$, la fraction $\\dfrac{23}{18}$ est bien irréductible.',
      agregNote:
        'Dans l’expression $B$, mettre les deux parenthèses sur le **même** dénominateur $12$ fait disparaître ce dénominateur d’un seul coup lors de la division : $\\dfrac{a}{d} \\div \\dfrac{b}{d} = \\dfrac{a}{b}$. Un gain de temps et de fiabilité précieux !'
    },
    {
      id: 'ex-4e-1-5',
      level: '4e',
      chapterId: '4e-1',
      title: 'Problème de partages successifs : fraction d’un reste',
      difficulty: 3,
      duration: '18 min',
      tags: ['Fractions', 'Fraction du reste', 'Problème'],
      statement:
        'Un vigneron stocke l’intégralité de sa récolte annuelle dans une cuve.\n' +
        '- Il vend d’abord les $\\dfrac{2}{5}$ de sa récolte à une coopérative locale.\n' +
        '- Il met ensuite en bouteilles les $\\dfrac{3}{4}$ **du reste** pour sa vente directe au domaine.\n' +
        '- Enfin, il fait don du solde, qui représente exactement $180\\text{ L}$, à des associations locales.\n\n' +
        '1. Quelle fraction de la récolte totale reste-t-il après la vente à la coopérative ?\n\n' +
        '2. Quelle fraction de la récolte totale représente la part mise en bouteilles ?\n\n' +
        '3. Quelle fraction de la récolte totale représente le solde donné aux associations ?\n\n' +
        '4. Calculer le volume total (en litres) de la récolte initiale, puis en déduire le volume vendu à la coopérative et celui mis en bouteilles.',
      hints: [
        'Prendre une fraction d’une autre fraction se traduit toujours par une **multiplication** : « les $\\dfrac{3}{4}$ du reste » signifie $\\dfrac{3}{4} \\times (\\text{fraction restante})$.',
        'Si une fraction $\\dfrac{a}{b}$ du total vaut $180\\text{ L}$, on retrouve le total en divisant $180$ par $\\dfrac{a}{b}$ (c’est-à-dire en multipliant par l’inverse $\\dfrac{b}{a}$).'
      ],
      solution:
        '**1. Fraction restante après la vente à la coopérative**\n\n' +
        'La récolte complète correspond à l’unité $1 = \\dfrac{5}{5}$. Après la vente de $\\dfrac{2}{5}$, il reste :\n' +
        '$$\n' +
        '1 - \\frac{2}{5} = \\frac{5}{5} - \\frac{2}{5} = \\frac{3}{5}\n' +
        '$$\n' +
        'de la récolte totale.\n\n' +
        '**2. Fraction de la récolte mise en bouteilles**\n\n' +
        'Le vigneron met en bouteilles les $\\dfrac{3}{4}$ du reste, soit $\\dfrac{3}{4}$ de $\\dfrac{3}{5}$ :\n' +
        '$$\n' +
        '\\frac{3}{4} \\times \\frac{3}{5} = \\frac{9}{20}\n' +
        '$$\n' +
        'de la récolte totale.\n\n' +
        '**3. Fraction correspondant au solde**\n\n' +
        '*Méthode 1 (par soustraction) :* on retranche la part mise en bouteilles au premier reste :\n' +
        '$$\n' +
        '\\frac{3}{5} - \\frac{9}{20} = \\frac{12}{20} - \\frac{9}{20} = \\frac{3}{20}.\n' +
        '$$\n' +
        '*Méthode 2 (directe) :* puisque $\\dfrac{3}{4}$ du reste sont mis en bouteilles, le solde vaut $1 - \\dfrac{3}{4} = \\dfrac{1}{4}$ du reste, soit $\\dfrac{1}{4} \\times \\dfrac{3}{5} = \\dfrac{3}{20}$ de la récolte totale.\n\n' +
        '**4. Calcul des volumes en litres**\n\n' +
        'On sait que $\\dfrac{3}{20}$ du volume total $V$ représentent $180\\text{ L}$, donc :\n' +
        '$$\n' +
        'V = 180 \\div \\frac{3}{20} = 180 \\times \\frac{20}{3} = 60 \\times 20 = 1\\,200\\text{ L}.\n' +
        '$$\n' +
        'On en déduit les autres volumes :\n' +
        '- Volume vendu à la coopérative : $\\dfrac{2}{5} \\times 1\\,200 = 480\\text{ L}$.\n' +
        '- Volume mis en bouteilles : $\\dfrac{9}{20} \\times 1\\,200 = 540\\text{ L}$.\n\n' +
        '*(Vérification : $480 + 540 + 180 = 1\\,200\\text{ L}$, et $540$ vaut bien les $\\dfrac{3}{4}$ du reste $1\\,200 - 480 = 720\\text{ L}$.)*',
      agregNote:
        'L’erreur la plus répandue consiste à additionner $\\dfrac{2}{5} + \\dfrac{3}{4}$ (ce qui dépasserait déjà $1$ !). Dès que vous lisez les mots « **du reste** », traduisez-les systématiquement par un produit de fractions et vérifiez toujours que la somme des parts finales redonne exactement le total.'
    },
    {
      id: 'ex-4e-1-6',
      level: '4e',
      chapterId: '4e-1',
      title: 'Défi : fractions égyptiennes et sommes télescopiques $\\dfrac{1}{n(n+1)}$',
      difficulty: 4,
      duration: '25 min',
      tags: ['Fractions', 'Somme télescopique', 'Défi Majorant'],
      statement:
        'Les scribes de l’Égypte antique n’utilisaient que des **fractions unitaires** (de numérateur égal à $1$) toutes distinctes pour représenter une fraction quelconque.\n\n' +
        '1. Démontrer que pour tout entier naturel $n \\ge 1$, on a l’identité :\n' +
        '$$\n' +
        '\\frac{1}{n} - \\frac{1}{n + 1} = \\frac{1}{n(n + 1)}.\n' +
        '$$\n\n' +
        '2. En utilisant cette identité, calculer sans calculatrice la valeur exacte (sous forme de fraction irréductible) de la somme de $99$ termes :\n' +
        '$$\n' +
        'S = \\frac{1}{1 \\times 2} + \\frac{1}{2 \\times 3} + \\frac{1}{3 \\times 4} + \\dots + \\frac{1}{99 \\times 100}.\n' +
        '$$\n\n' +
        '3. a) Réécrire l’identité de la question 1 sous la forme $\\dfrac{1}{n} = \\dfrac{1}{n + 1} + \\dfrac{1}{n(n + 1)}$, puis en déduire une écriture de $\\dfrac{1}{5}$ comme somme de deux fractions unitaires distinctes.\n' +
        'b) En déduire une décomposition égyptienne de $\\dfrac{2}{5}$ en somme de **trois** fractions unitaires distinctes, puis trouver une décomposition plus courte de $\\dfrac{2}{5}$ en somme de **deux** fractions unitaires distinctes.\n\n' +
        '4. *(Bonus Majorant)* Réduire $\\dfrac{1}{n} - \\dfrac{1}{n + 2}$ au même dénominateur, puis calculer la somme :\n' +
        '$$\n' +
        'T = \\frac{1}{1 \\times 3} + \\frac{1}{3 \\times 5} + \\frac{1}{5 \\times 7} + \\dots + \\frac{1}{19 \\times 21}.\n' +
        '$$',
      hints: [
        'Pour la question 1, réduire $\\dfrac{1}{n} - \\dfrac{1}{n + 1}$ au dénominateur commun $n(n + 1)$. Pour la question 2, remplacer chaque terme $\\dfrac{1}{k(k+1)}$ par $\\dfrac{1}{k} - \\dfrac{1}{k+1}$ et observer les simplifications en cascade !',
        'Pour la question 3b, remarquer que $\\dfrac{2}{5} = \\dfrac{1}{5} + \\dfrac{1}{5}$ puis remplacer l’un des deux $\\dfrac{1}{5}$ ; pour deux fractions seulement, essayer de retrancher $\\dfrac{1}{3}$ à $\\dfrac{2}{5}$.'
      ],
      solution:
        '**1. Preuve de l’identité algébrique**\n\n' +
        'Pour tout entier $n \\ge 1$, réduisons au dénominateur commun $n(n + 1)$ :\n' +
        '$$\n' +
        '\\frac{1}{n} - \\frac{1}{n + 1} = \\frac{n + 1}{n(n + 1)} - \\frac{n}{n(n + 1)} = \\frac{(n + 1) - n}{n(n + 1)} = \\frac{1}{n(n + 1)}.\n' +
        '$$\n\n' +
        '**2. Calcul de la somme télescopique $S$**\n\n' +
        'Appliquons l’identité précédente pour $n = 1, 2, 3, \\dots, 99$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'S &= \\left(1 - \\frac{1}{2}\\right) + \\left(\\frac{1}{2} - \\frac{1}{3}\\right) + \\left(\\frac{1}{3} - \\frac{1}{4}\\right) + \\dots + \\left(\\frac{1}{99} - \\frac{1}{100}\\right) \\\\\n' +
        '&= 1 - \\frac{1}{100} = \\frac{99}{100}.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Tous les termes intermédiaires s’annulent deux à deux ($-\\frac{1}{2} + \\frac{1}{2} = 0$, $-\\frac{1}{3} + \\frac{1}{3} = 0$, etc.) : seuls survivent le tout premier et le tout dernier terme !\n\n' +
        '**3. Décompositions en fractions égyptiennes**\n\n' +
        'a) De $\\dfrac{1}{n} - \\dfrac{1}{n + 1} = \\dfrac{1}{n(n + 1)}$, on tire $\\dfrac{1}{n} = \\dfrac{1}{n + 1} + \\dfrac{1}{n(n + 1)}$. Pour $n = 5$ :\n' +
        '$$\n' +
        '\\frac{1}{5} = \\frac{1}{6} + \\frac{1}{30}.\n' +
        '$$\n' +
        'b) En remplaçant un des deux termes de $\\dfrac{2}{5} = \\dfrac{1}{5} + \\dfrac{1}{5}$, on obtient trois fractions unitaires distinctes :\n' +
        '$$\n' +
        '\\frac{2}{5} = \\frac{1}{5} + \\frac{1}{6} + \\frac{1}{30}.\n' +
        '$$\n' +
        'Pour deux fractions unitaires seulement, choisissons la plus grande fraction unitaire inférieure à $\\dfrac{2}{5} = 0{,}4$, à savoir $\\dfrac{1}{3} \\approx 0{,}333$ :\n' +
        '$$\n' +
        '\\frac{2}{5} - \\frac{1}{3} = \\frac{6}{15} - \\frac{5}{15} = \\frac{1}{15}, \\qquad \\text{d’où} \\qquad \\frac{2}{5} = \\frac{1}{3} + \\frac{1}{15}.\n' +
        '$$\n\n' +
        '**4. Calcul de la somme $T$**\n\n' +
        'Pour tout $n \\ge 1$, on a :\n' +
        '$$\n' +
        '\\frac{1}{n} - \\frac{1}{n + 2} = \\frac{(n + 2) - n}{n(n + 2)} = \\frac{2}{n(n + 2)} \\implies \\frac{1}{n(n + 2)} = \\frac{1}{2}\\left(\\frac{1}{n} - \\frac{1}{n + 2}\\right).\n' +
        '$$\n' +
        'En mettant $\\dfrac{1}{2}$ en facteur dans la somme $T$, on obtient un nouveau télescopage :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'T &= \\frac{1}{2}\\left[\\left(1 - \\frac{1}{3}\\right) + \\left(\\frac{1}{3} - \\frac{1}{5}\\right) + \\left(\\frac{1}{5} - \\frac{1}{7}\\right) + \\dots + \\left(\\frac{1}{19} - \\frac{1}{21}\\right)\\right] \\\\\n' +
        '&= \\frac{1}{2}\\left(1 - \\frac{1}{21}\\right) = \\frac{1}{2} \\times \\frac{20}{21} = \\frac{10}{21}.\n' +
        '\\end{aligned}\n' +
        '$$',
      agregNote:
        'Le principe des **sommes télescopiques** $\\sum (u_k - u_{k+1}) = u_1 - u_{n+1}$ est un outil fondamental jusqu’en classes préparatoires (CPGE). Quant à l’algorithme utilisé en 3b (« soustraire la plus grande fraction unitaire possible »), c’est l’algorithme glouton de Fibonacci–Sylvester !'
    },

    // -------------------------------------------------------------------------
    // 4e-2 : Puissances d’exposant entier relatif et notation scientifique
    // -------------------------------------------------------------------------
    {
      id: 'ex-4e-2-3',
      level: '4e',
      chapterId: '4e-2',
      title: 'Règles de calcul sur les puissances et exposants négatifs',
      difficulty: 1,
      duration: '12 min',
      tags: ['Puissances', 'Exposants négatifs', 'Règles de calcul'],
      statement:
        '1. Calculer chaque nombre et donner son écriture décimale ou sa forme de fraction irréductible (vigilance sur les signes et les parenthèses !) :\n' +
        '- $A = (-3)^4$ et $B = -3^4$\n' +
        '- $C = 5^{-2}$ et $D = (-2)^{-3}$\n' +
        '- $E = \\left(\\dfrac{3}{4}\\right)^{-2}$\n\n' +
        '2. Écrire chacune des expressions suivantes sous la forme d’une seule puissance $a^n$ ($n \\in \\mathbb{Z}$) :\n' +
        '- $F = 7^5 \\times 7^{-8} \\times 7^2$\n' +
        '- $G = \\dfrac{3^{-4} \\times (3^2)^5}{3^{-3}}$\n' +
        '- $H = 2^6 \\times 5^6$\n' +
        '- $I = \\dfrac{12^4}{3^4}$\n\n' +
        '3. Sans calculatrice, calculer $K = 3^{-1} + 3^{-2} - 3^0$ et donner le résultat sous forme de fraction irréductible.',
      hints: [
        'Ne jamais confondre $(-3)^4 = (-3)\\times(-3)\\times(-3)\\times(-3)$ et $-3^4 = -(3^4)$ ! De même, un exposant négatif signifie « prendre l’inverse » ($a^{-n} = \\dfrac{1}{a^n}$), et NON un signe négatif.',
        'Pour $H$ et $I$, utiliser les propriétés à exposant commun : $a^n \\times b^n = (a \\times b)^n$ et $\\dfrac{a^n}{b^n} = \\left(\\dfrac{a}{b}\\right)^n$. Pour $K$, il n’existe aucune formule pour additionner des puissances : revenir aux fractions !'
      ],
      solution:
        '**1. Calculs directs et exposants négatifs**\n\n' +
        '- $A = (-3)^4 = (-3) \\times (-3) \\times (-3) \\times (-3) = +81$.\n' +
        '- $B = -3^4 = -(3 \\times 3 \\times 3 \\times 3) = -81$.\n' +
        '- $C = 5^{-2} = \\dfrac{1}{5^2} = \\dfrac{1}{25} = 0{,}04$.\n' +
        '- $D = (-2)^{-3} = \\dfrac{1}{(-2)^3} = \\dfrac{1}{-8} = -\\dfrac{1}{8} = -0{,}125$.\n' +
        '- $E = \\left(\\dfrac{3}{4}\\right)^{-2} = \\left(\\dfrac{4}{3}\\right)^2 = \\dfrac{16}{9}$.\n\n' +
        '**2. Écriture sous forme d’une seule puissance**\n\n' +
        '- $F = 7^{5 + (-8) + 2} = 7^{-1}$.\n' +
        '- $G = \\dfrac{3^{-4} \\times 3^{2 \\times 5}}{3^{-3}} = \\dfrac{3^{-4} \\times 3^{10}}{3^{-3}} = \\dfrac{3^6}{3^{-3}} = 3^{6 - (-3)} = 3^{6 + 3} = 3^9$.\n' +
        '- $H = 2^6 \\times 5^6 = (2 \\times 5)^6 = 10^6$.\n' +
        '- $I = \\dfrac{12^4}{3^4} = \\left(\\dfrac{12}{3}\\right)^4 = 4^4$ *(ou $2^8$)*.\n\n' +
        '**3. Somme et différence de puissances**\n\n' +
        'Attention : on ne peut pas additionner les exposants dans une somme ! On remplace chaque puissance par sa valeur ($3^0 = 1$) :\n' +
        '$$\n' +
        'K = \\frac{1}{3} + \\frac{1}{9} - 1 = \\frac{3}{9} + \\frac{1}{9} - \\frac{9}{9} = -\\frac{5}{9}.\n' +
        '$$',
      agregNote:
        'Trois réflexes qui éliminent $90\\,\\%$ des erreurs sur les puissances : (1) vérifier si le signe « $-$ » est dans la parenthèse ; (2) traduire $a^{-n}$ par « inverse de $a^n$ » (jamais par $-a^n$ !) ; (3) pour $a^n + a^m$, revenir aux valeurs ou factoriser, jamais additionner les exposants.'
    },
    {
      id: 'ex-4e-2-4',
      level: '4e',
      chapterId: '4e-2',
      title: 'Notation scientifique dans l’infiniment petit : atomes et bactéries',
      difficulty: 2,
      duration: '15 min',
      tags: ['Notation scientifique', 'Puissances de 10', 'Physique-Chimie'],
      statement:
        'On rappelle les préfixes du Système international : $1\\text{ nm} = 10^{-9}\\text{ m}$ (nanomètre) et $1\\,\\mu\\text{m} = 10^{-6}\\text{ m}$ (micromètre).\n\n' +
        '1. Le diamètre d’un atome d’hydrogène mesure environ $0{,}106\\text{ nm}$, tandis qu’une bactérie *Escherichia coli* mesure environ $2{,}12\\,\\mu\\text{m}$ de long.\n' +
        'a) Convertir ces deux longueurs en mètres et les exprimer en notation scientifique.\n' +
        'b) Combien d’atomes d’hydrogène faudrait-il aligner côte à côte pour obtenir la longueur d’une seule bactérie *E. coli* ? Donner le résultat en notation scientifique puis en écriture décimale.\n\n' +
        '2. La masse d’un atome de carbone est d’environ $m_{\\text{C}} = 1{,}99 \\times 10^{-26}\\text{ kg}$. Une mine de crayon en graphite pur a une masse de $0{,}398\\text{ g}$.\n' +
        'a) Convertir la masse de la mine en kilogrammes et l’écrire en notation scientifique.\n' +
        'b) Calculer le nombre approximatif d’atomes de carbone contenus dans cette mine de crayon (en notation scientifique).',
      hints: [
        'Pour convertir $0{,}106\\text{ nm}$ en mètres, remplacer $\\text{nm}$ par $10^{-9}\\text{ m}$, puis réécrire $0{,}106 = 1{,}06 \\times 10^{-1}$ afin d’obtenir une mantisse comprise entre $1$ et $10$.',
        'Pour diviser deux nombres en notation scientifique, séparer le quotient des mantisses et le quotient des puissances de $10$, en prenant garde au signe dans $10^a / 10^b = 10^{a - b}$ !'
      ],
      solution:
        '**1. Comparaison d’un atome d’hydrogène et d’une bactérie**\n\n' +
        'a) Conversion en mètres et écriture scientifique :\n' +
        '- Atome d’hydrogène :\n' +
        '$$\n' +
        'd_{\\text{H}} = 0{,}106\\text{ nm} = 0{,}106 \\times 10^{-9}\\text{ m} = (1{,}06 \\times 10^{-1}) \\times 10^{-9}\\text{ m} = 1{,}06 \\times 10^{-10}\\text{ m}.\n' +
        '$$\n' +
        '- Bactérie *E. coli* :\n' +
        '$$\n' +
        'L_{\\text{bact}} = 2{,}12\\,\\mu\\text{m} = 2{,}12 \\times 10^{-6}\\text{ m}.\n' +
        '$$\n\n' +
        'b) Nombre $N_1$ d’atomes d’hydrogène à aligner :\n' +
        '$$\n' +
        'N_1 = \\frac{L_{\\text{bact}}}{d_{\\text{H}}} = \\frac{2{,}12 \\times 10^{-6}}{1{,}06 \\times 10^{-10}} = \\frac{2{,}12}{1{,}06} \\times \\frac{10^{-6}}{10^{-10}} = 2 \\times 10^{-6 - (-10)} = 2 \\times 10^4.\n' +
        '$$\n' +
        'Il faudrait aligner **$2 \\times 10^4$**, soit **$20\\,000$ atomes d’hydrogène**, pour égaler la longueur d’une seule bactérie.\n\n' +
        '**2. Nombre d’atomes de carbone dans une mine de crayon**\n\n' +
        'a) Comme $1\\text{ g} = 10^{-3}\\text{ kg}$, la masse de la mine en kilogrammes vaut :\n' +
        '$$\n' +
        'M = 0{,}398\\text{ g} = 0{,}398 \\times 10^{-3}\\text{ kg} = (3{,}98 \\times 10^{-1}) \\times 10^{-3}\\text{ kg} = 3{,}98 \\times 10^{-4}\\text{ kg}.\n' +
        '$$\n\n' +
        'b) Nombre $N_2$ d’atomes de carbone (les deux masses étant bien dans la même unité, le kilogramme) :\n' +
        '$$\n' +
        'N_2 = \\frac{M}{m_{\\text{C}}} = \\frac{3{,}98 \\times 10^{-4}}{1{,}99 \\times 10^{-26}} = \\frac{3{,}98}{1{,}99} \\times 10^{-4 - (-26)} = 2 \\times 10^{22}.\n' +
        '$$\n' +
        'La mine de crayon contient environ **$2 \\times 10^{22}$ atomes de carbone** (vingt mille milliards de milliards !).',
      agregNote:
        'Toujours effectuer un **contrôle d’ordre de grandeur** : un nombre d’atomes dans un objet macroscopique doit être gigantesque (exposant positif de l’ordre de $10^{22}$ à $10^{23}$, lié au nombre d’Avogadro). Si vous trouviez $10^{-30}$, c’est que vous auriez fait $-4 + (-26)$ au lieu de $-4 - (-26)$ !'
    },
    {
      id: 'ex-4e-2-5',
      level: '4e',
      chapterId: '4e-2',
      title: 'Comparaison et classement de grandes puissances sans calculatrice',
      difficulty: 3,
      duration: '18 min',
      tags: ['Puissances', 'Comparaison', 'Ordre de grandeur'],
      statement:
        'Sans utiliser la calculatrice, répondre aux questions suivantes en justifiant chaque étape par les règles sur les puissances :\n\n' +
        '1. Comparer les nombres $2^{30}$ et $3^{20}$.\n\n' +
        '2. Ranger dans l’ordre croissant les trois grands entiers suivants :\n' +
        '$$\n' +
        'A = 2^{55}, \\qquad B = 3^{44}, \\qquad C = 5^{33}.\n' +
        '$$\n\n' +
        '3. Comparer $4^{25}$ et $8^{17}$.\n\n' +
        '4. Déterminer le nombre exact de chiffres de l’écriture décimale du produit $N = 2^{18} \\times 5^{15}$.',
      hints: [
        'Pour comparer deux puissances dont les bases sont différentes ($2^{30}$ et $3^{20}$), chercher un **exposant commun** grâce à $(a^m)^n = a^{m \\times n}$ ! Par exemple, $30 = 3 \\times 10$ et $20 = 2 \\times 10$.',
        'Pour la question 3, ramener les deux nombres à une **base commune** ($2$). Pour la question 4, faire apparaître une puissance de $10$ à l’aide de $2^{15} \\times 5^{15} = 10^{15}$.'
      ],
      solution:
        '**1. Comparaison de $2^{30}$ et $3^{20}$**\n\n' +
        'Écrivons les deux nombres avec le même exposant $10$ :\n' +
        '$$\n' +
        '2^{30} = (2^3)^{10} = 8^{10} \\qquad \\text{et} \\qquad 3^{20} = (3^2)^{10} = 9^{10}.\n' +
        '$$\n' +
        'Comme $0 < 8 < 9$, élever à la puissance $10$ conserve l’ordre : $8^{10} < 9^{10}$, donc **$2^{30} < 3^{20}$**.\n\n' +
        '**2. Classement de $A = 2^{55}$, $B = 3^{44}$ et $C = 5^{33}$**\n\n' +
        'Les exposants $55$, $44$ et $33$ sont tous multiples de $11$. Réécrivons chaque nombre avec l’exposant commun $11$ :\n' +
        '- $A = 2^{5 \\times 11} = (2^5)^{11} = 32^{11}$ ;\n' +
        '- $B = 3^{4 \\times 11} = (3^4)^{11} = 81^{11}$ ;\n' +
        '- $C = 5^{3 \\times 11} = (5^3)^{11} = 125^{11}$.\n\n' +
        'Puisque $0 < 32 < 81 < 125$, on obtient $32^{11} < 81^{11} < 125^{11}$, c’est-à-dire :\n' +
        '$$\n' +
        '2^{55} < 3^{44} < 5^{33}.\n' +
        '$$\n\n' +
        '**3. Comparaison de $4^{25}$ et $8^{17}$**\n\n' +
        'Ici, $4 = 2^2$ et $8 = 2^3$ sont tous deux des puissances de $2$. Ramenons-les à la même base $2$ :\n' +
        '$$\n' +
        '4^{25} = (2^2)^{25} = 2^{50} \\qquad \\text{et} \\qquad 8^{17} = (2^3)^{17} = 2^{51}.\n' +
        '$$\n' +
        'Comme la base vaut $2 > 1$ et que $50 < 51$, on a $2^{50} < 2^{51}$, donc **$4^{25} < 8^{17}$**.\n\n' +
        '**4. Nombre de chiffres de $N = 2^{18} \\times 5^{15}$**\n\n' +
        'Décomposons $2^{18} = 2^3 \\times 2^{15}$ pour associer $2^{15}$ et $5^{15}$ :\n' +
        '$$\n' +
        'N = 2^3 \\times 2^{15} \\times 5^{15} = 8 \\times (2 \\times 5)^{15} = 8 \\times 10^{15}.\n' +
        '$$\n' +
        'L’écriture décimale de $N$ est constituée du chiffre $8$ suivi de $15$ zéros : elle comporte donc exactement **$16$ chiffres**.',
      agregNote:
        'Retenez cette double stratégie de comparaison : ramener deux puissances soit à la **même base** (quand elles sont puissances d’un même entier), soit au **même exposant** (en utilisant le PGCD des exposants). Et pour compter les chiffres d’un entier $a \\times 10^n$ avec $1 \\le a < 10$, le nombre de chiffres vaut toujours $n + 1$ !'
    },
    {
      id: 'ex-4e-2-6',
      level: '4e',
      chapterId: '4e-2',
      title: 'Défi : chiffre des unités de $7^{2026}$ et périodicité des puissances',
      difficulty: 4,
      duration: '25 min',
      tags: ['Puissances', 'Périodicité', 'Défi Majorant'],
      statement:
        'L’écriture décimale du nombre $7^{2026}$ comporte plus de $1\\,700$ chiffres : aucune calculatrice de collège ne peut l’afficher ! On se propose pourtant de trouver exactement son **chiffre des unités**.\n\n' +
        '1. Calculer $7^1$, $7^2$, $7^3$, $7^4$, $7^5$ et $7^6$, puis dresser le tableau de leur chiffre des unités.\n\n' +
        '2. Expliquer pourquoi la suite des chiffres des unités de $7^n$ (pour $n \\ge 1$) répète indéfiniment le même cycle de longueur $4$.\n\n' +
        '3. Effectuer la division euclidienne de $2026$ par $4$, puis en déduire le chiffre des unités de $7^{2026}$.\n\n' +
        '4. Par une méthode analogue, déterminer le chiffre des unités de la somme $S = 3^{2026} + 2^{2026}$.',
      hints: [
        'Lorsqu’on multiplie deux entiers, le chiffre des unités du produit ne dépend que des chiffres des unités de chacun des deux facteurs ! Dès que le chiffre des unités retombe sur $7$ (à $7^5$), le cycle recommence à l’identique.',
        'Écrire $2026 = 4 \\times q + r$ avec $0 \\le r < 4$ : alors $7^{2026} = (7^4)^q \\times 7^r$, et toute puissance de $7^4$ (qui se termine par $1$) se termine aussi par $1$ !'
      ],
      solution:
        '**1. Premières puissances de $7$ et chiffre des unités**\n\n' +
        '- $7^1 = 7$ (chiffre des unités : **$7$**)\n' +
        '- $7^2 = 49$ (chiffre des unités : **$9$**)\n' +
        '- $7^3 = 343$ (chiffre des unités : **$3$**)\n' +
        '- $7^4 = 2\\,401$ (chiffre des unités : **$1$**)\n' +
        '- $7^5 = 16\\,807$ (chiffre des unités : **$7$**)\n' +
        '- $7^6 = 117\\,649$ (chiffre des unités : **$9$**)\n\n' +
        '| Exposant $n$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |\n' +
        '| --- | --- | --- | --- | --- | --- | --- |\n' +
        '| Chiffre des unités de $7^n$ | $7$ | $9$ | $3$ | $1$ | $7$ | $9$ |\n\n' +
        '**2. Justification de la périodicité de période $4$**\n\n' +
        'Le chiffre des unités d’un produit d’entiers ne dépend que des chiffres des unités des facteurs. Or $7^4 = 2\\,401$ se termine par $1$. Ainsi, pour tout entier $k \\ge 1$, multiplier $7^k$ par $7^4$ ne change pas son chiffre des unités :\n' +
        '$$\n' +
        '7^{k + 4} = 7^k \\times 7^4 = 7^k \\times 2\\,401\n' +
        '$$\n' +
        'a exactement le même chiffre des unités que $7^k$. Le motif $(7\\,;\\, 9\\,;\\, 3\\,;\\, 1)$ se répète donc périodiquement tous les $4$ rangs.\n\n' +
        '**3. Chiffre des unités de $7^{2026}$**\n\n' +
        'Effectuons la division euclidienne de $2026$ par $4$ :\n' +
        '$$\n' +
        '2026 = 4 \\times 506 + 2 \\qquad (0 \\le 2 < 4).\n' +
        '$$\n' +
        'On peut donc écrire :\n' +
        '$$\n' +
        '7^{2026} = 7^{4 \\times 506 + 2} = (7^4)^{506} \\times 7^2.\n' +
        '$$\n' +
        'Puisque $7^4$ se termine par $1$, la puissance $(7^4)^{506}$ se termine également par $1$. Comme $7^2 = 49$ se termine par $9$, le produit se termine comme $1 \\times 9 = 9$.\n' +
        'Le chiffre des unités de $7^{2026}$ est donc **$9$**.\n\n' +
        '**4. Chiffre des unités de $S = 3^{2026} + 2^{2026}$**\n\n' +
        '- **Pour les puissances de $3$ :** $3^1 = 3$, $3^2 = 9$, $3^3 = 27$ (finit par $7$), $3^4 = 81$ (finit par $1$). Le cycle $(3\\,;\\, 9\\,;\\, 7\\,;\\, 1)$ est de période $4$. Comme $2026 = 4 \\times 506 + 2$, $3^{2026} = (3^4)^{506} \\times 3^2$ se termine comme $1 \\times 9$, soit par **$9$**.\n' +
        '- **Pour les puissances de $2$ :** $2^1 = 2$, $2^2 = 4$, $2^3 = 8$, $2^4 = 16$ (finit par $6$), $2^5 = 32$ (finit par $2$). Le cycle $(2\\,;\\, 4\\,;\\, 8\\,;\\, 6)$ est de période $4$ (en effet $6 \\times 6 = 36$, toute puissance de $2^4$ se termine par $6$, et $6 \\times 4 = 24$ finit par $4$). Avec $2026 = 4 \\times 506 + 2$, $2^{2026} = (2^4)^{506} \\times 2^2$ se termine comme $6 \\times 4 = 24$, soit par **$4$**.\n' +
        '- **Pour la somme $S$ :** $9 + 4 = 13$, donc le chiffre des unités de $3^{2026} + 2^{2026}$ est **$3$**.',
      agregNote:
        'Ce problème est la porte d’entrée idéale vers l’arithmétique modulaire de Terminale Maths Expertes (congruences modulo $10$ et théorème d’Euler : $7^4 \\equiv 1 \\pmod{10}$). Remarquez que même pour $2^n$ où le cycle ne contient jamais $1$, la période reste $4$ car $6$ joue le rôle d’élément neutre pour les chiffres pairs modulo $10$ !'
    },

    // -------------------------------------------------------------------------
    // 4e-3 : Calcul littéral, factorisation et équations du 1er degré
    // -------------------------------------------------------------------------
    {
      id: 'ex-4e-3-3',
      level: '4e',
      chapterId: '4e-3',
      title: 'Développement, réduction et pièges du signe moins devant une parenthèse',
      difficulty: 1,
      duration: '12 min',
      tags: ['Calcul littéral', 'Développement', 'Signes'],
      statement:
        '1. Supprimer les parenthèses puis réduire les expressions suivantes :\n' +
        '- $A = 5x - (3x - 7) + (-2x + 4)$\n' +
        '- $B = 4x^2 - (2x^2 - 5x + 1) - (x^2 + 3x - 6)$\n\n' +
        '2. Développer et réduire les expressions suivantes en prenant garde aux signes :\n' +
        '- $C = 3(2x - 5) - 4(x - 2)$\n' +
        '- $D = -2x(3x - 4) - (5x + 1)(x - 3)$\n\n' +
        '3. Effectuer un contrôle de cohérence sur $D$ en calculant séparément la valeur de l’expression initiale et celle de l’expression réduite pour $x = 2$.',
      hints: [
        'Un signe « $-$ » devant une parenthèse change le signe de **tous** les termes à l’intérieur de cette parenthèse (et pas seulement du premier !).',
        'Pour $D$, développer d’abord $(5x + 1)(x - 3)$ à l’intérieur de crochets $-\\bigl[\\dots\\bigr]$, réduire l’intérieur des crochets, puis seulement changer tous les signes en retirant les crochets.'
      ],
      solution:
        '**1. Suppression de parenthèses et réduction**\n\n' +
        '- **Expression $A$ :**\n' +
        '$$\n' +
        'A = 5x - 3x + 7 - 2x + 4 = (5 - 3 - 2)x + (7 + 4) = 11.\n' +
        '$$\n' +
        '*(Surprise : $A$ est constante et vaut $11$ quelle que soit la valeur de $x$ !)*\n\n' +
        '- **Expression $B$ :**\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'B &= 4x^2 - 2x^2 + 5x - 1 - x^2 - 3x + 6 \\\\\n' +
        '&= (4 - 2 - 1)x^2 + (5 - 3)x + (-1 + 6) \\\\\n' +
        '&= x^2 + 2x + 5.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '**2. Développement et réduction**\n\n' +
        '- **Expression $C$ :** attention à $-4 \\times (-2) = +8$ !\n' +
        '$$\n' +
        'C = 6x - 15 - 4x + 8 = 2x - 7.\n' +
        '$$\n\n' +
        '- **Expression $D$ :** protégeons le second produit par des crochets :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'D &= (-6x^2 + 8x) - \\bigl[5x^2 - 15x + x - 3\\bigr] \\\\\n' +
        '&= -6x^2 + 8x - (5x^2 - 14x - 3) \\\\\n' +
        '&= -6x^2 + 8x - 5x^2 + 14x + 3 \\\\\n' +
        '&= -11x^2 + 22x + 3.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '**3. Test numérique de vérification pour $x = 2$**\n\n' +
        '- Forme initiale : $D = -2(2)(3 \\times 2 - 4) - (5 \\times 2 + 1)(2 - 3) = -4 \\times 2 - 11 \\times (-1) = -8 + 11 = 3$.\n' +
        '- Forme réduite : $D = -11 \\times 2^2 + 22 \\times 2 + 3 = -44 + 44 + 3 = 3$.\n' +
        'Les deux valeurs coïncident : le développement est validé !',
      agregNote:
        'En devoir sur table, le test numérique rapide en $x = 0$, $x = 1$ ou $x = 2$ détecte instantanément presque toute erreur de signe. Par exemple, si un élève avait oublié de changer le signe du $-3$ dans $D$, il aurait trouvé $-3$ en $x = 0$ au lieu de $+3$ !'
    },
    {
      id: 'ex-4e-3-4',
      level: '4e',
      chapterId: '4e-3',
      title: 'Factorisations variées par facteur commun et preuve arithmétique',
      difficulty: 2,
      duration: '15 min',
      tags: ['Factorisation', 'Calcul littéral', 'Démonstration'],
      statement:
        '1. Factoriser au maximum chacune des expressions suivantes en mettant en évidence le plus grand facteur commun :\n' +
        '- $A = 12x + 18$\n' +
        '- $B = 15x^2 - 25x$\n' +
        '- $C = 14a^2b - 21ab^2 + 7ab$\n' +
        '- $D = (x + 2)(3x - 1) + (x + 2)(5 - x)$\n' +
        '- $E = (2x - 7)(4x + 1) - (2x - 7)$\n\n' +
        '2. Calculer mentalement et sans calculatrice :\n' +
        '$$\n' +
        'K = 37 \\times 18{,}4 + 37 \\times 81{,}6.\n' +
        '$$\n\n' +
        '3. Démontrer que la somme de cinq nombres entiers consécutifs est toujours un multiple de $5$.',
      hints: [
        'Lorsque le facteur commun apparaît seul dans un terme (comme $+7ab$ dans $C$ ou $-(2x - 7)$ dans $E$), penser à le réécrire $+7ab \\times 1$ ou $-(2x - 7) \\times 1$ pour ne jamais oublier le $1$ dans la parenthèse !',
        'Pour la question 3, noter $n$ le plus petit des cinq entiers consécutifs : les quatre suivants sont alors $n + 1$, $n + 2$, $n + 3$ et $n + 4$.'
      ],
      solution:
        '**1. Factorisations par facteur commun**\n\n' +
        '- $A = 6 \\times 2x + 6 \\times 3 = 6(2x + 3)$.\n' +
        '- $B = 5x \\times 3x - 5x \\times 5 = 5x(3x - 5)$.\n' +
        '- $C = 7ab \\times 2a - 7ab \\times 3b + 7ab \\times 1 = 7ab(2a - 3b + 1)$.\n' +
        '- Pour $D$, le facteur commun est $(x + 2)$ :\n' +
        '$$\n' +
        'D = (x + 2)\\bigl[(3x - 1) + (5 - x)\\bigr] = (x + 2)(2x + 4) = 2(x + 2)(x + 2) = 2(x + 2)^2.\n' +
        '$$\n' +
        '- Pour $E$, réécrivons $-(2x - 7) = -(2x - 7) \\times 1$ :\n' +
        '$$\n' +
        'E = (2x - 7)\\bigl[(4x + 1) - 1\\bigr] = (2x - 7) \\times 4x = 4x(2x - 7).\n' +
        '$$\n\n' +
        '**2. Calcul mental par factorisation**\n\n' +
        '$$\n' +
        'K = 37 \\times (18{,}4 + 81{,}6) = 37 \\times 100 = 3\\,700.\n' +
        '$$\n\n' +
        '**3. Somme de cinq entiers consécutifs**\n\n' +
        'Soit $n$ un nombre entier. Cinq entiers consécutifs s’écrivent $n$, $n + 1$, $n + 2$, $n + 3$ et $n + 4$. Leur somme vaut :\n' +
        '$$\n' +
        'S = n + (n + 1) + (n + 2) + (n + 3) + (n + 4) = 5n + 10 = 5(n + 2).\n' +
        '$$\n' +
        'Comme $n + 2$ est un entier, $S$ est bien le produit de $5$ par un entier : **la somme de cinq entiers consécutifs est toujours un multiple de $5$** *(et vaut même $5$ fois l’entier central $n + 2$ !)*',
      agregNote:
        'Dans $D$, s’arrêter à $(x + 2)(2x + 4)$ est déjà correct, mais repérer que $2x + 4 = 2(x + 2)$ permet d’aboutir à la forme complètement factorisée $2(x + 2)^2$. Au lycée, ce réflexe de « pousser la factorisation jusqu’au bout » devient indispensable.'
    },
    {
      id: 'ex-4e-3-5',
      level: '4e',
      chapterId: '4e-3',
      title: 'Équations du premier degré avec fractions',
      difficulty: 3,
      duration: '18 min',
      tags: ['Équations', 'Fractions', 'Calcul littéral'],
      statement:
        'Résoudre les quatre équations suivantes en donnant chaque solution sous forme exacte (entier ou fraction irréductible), puis vérifier mentalement ou par écrit chaque résultat :\n\n' +
        '- $(E_1) : \\dfrac{x}{2} + \\dfrac{x}{3} = 15$\n' +
        '- $(E_2) : \\dfrac{2x - 1}{3} - \\dfrac{x + 2}{6} = \\dfrac{5}{2}$\n' +
        '- $(E_3) : \\dfrac{3x + 4}{5} - x = \\dfrac{x - 2}{2} - 1$\n' +
        '- $(E_4) : \\dfrac{1}{4}(2x - 3) + \\dfrac{1}{2} = \\dfrac{1}{3}(x + 1)$',
      hints: [
        'Méthode universelle pour éliminer tous les dénominateurs en une seule ligne : multiplier **chaque terme** des deux membres par un multiple commun de tous les dénominateurs (ici $6$ pour $E_1$ et $E_2$, $10$ pour $E_3$, $12$ pour $E_4$).',
        'Dans $(E_2)$, attention au signe « $-$ » devant la barre de fraction $-\\dfrac{x + 2}{6}$ : une barre de fraction joue le rôle de parenthèses ! En multipliant par $6$, on obtient $-(x + 2) = -x - 2$ (et non $-x + 2$).'
      ],
      solution:
        '- **Équation $(E_1) : \\dfrac{x}{2} + \\dfrac{x}{3} = 15$**\n' +
        'Multiplions les deux membres par $6$ :\n' +
        '$$\n' +
        '3x + 2x = 90 \\iff 5x = 90 \\iff x = \\frac{90}{5} = 18.\n' +
        '$$\n' +
        '*(Vérification : $\\dfrac{18}{2} + \\dfrac{18}{3} = 9 + 6 = 15$.)* Solution : **$x = 18$**.\n\n' +
        '- **Équation $(E_2) : \\dfrac{2x - 1}{3} - \\dfrac{x + 2}{6} = \\dfrac{5}{2}$**\n' +
        'Multiplions chaque terme par $6$ (en plaçant des parenthèses autour des numérateurs) :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '2(2x - 1) - (x + 2) &= 3 \\times 5 \\\\\n' +
        '4x - 2 - x - 2 &= 15 \\\\\n' +
        '3x - 4 &= 15 \\\\\n' +
        '3x &= 19 \\iff x = \\frac{19}{3}.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '*(Vérification : $\\dfrac{\\frac{38}{3} - 1}{3} - \\dfrac{\\frac{19}{3} + 2}{6} = \\dfrac{35}{9} - \\dfrac{25}{18} = \\dfrac{70 - 25}{18} = \\dfrac{45}{18} = \\dfrac{5}{2}$.)* Solution : **$x = \\dfrac{19}{3}$**.\n\n' +
        '- **Équation $(E_3) : \\dfrac{3x + 4}{5} - x = \\dfrac{x - 2}{2} - 1$**\n' +
        'Multiplions **tous** les termes (y compris $-x$ et $-1$ !) par $10$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '2(3x + 4) - 10x &= 5(x - 2) - 10 \\\\\n' +
        '6x + 8 - 10x &= 5x - 10 - 10 \\\\\n' +
        '-4x + 8 &= 5x - 20 \\\\\n' +
        '28 &= 9x \\iff x = \\frac{28}{9}.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '*(Vérification : à gauche $\\dfrac{\\frac{84}{9} + 4}{5} - \\dfrac{28}{9} = \\dfrac{120}{45} - \\dfrac{28}{9} = \\dfrac{24 - 28}{9} = -\\dfrac{4}{9}$ ; à droite $\\dfrac{\\frac{28}{9} - 2}{2} - 1 = \\dfrac{5}{9} - 1 = -\\dfrac{4}{9}$.)* Solution : **$x = \\dfrac{28}{9}$**.\n\n' +
        '- **Équation $(E_4) : \\dfrac{1}{4}(2x - 3) + \\dfrac{1}{2} = \\dfrac{1}{3}(x + 1)$**\n' +
        'Multiplions tous les termes par $12$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '3(2x - 3) + 6 &= 4(x + 1) \\\\\n' +
        '6x - 9 + 6 &= 4x + 4 \\\\\n' +
        '6x - 3 &= 4x + 4 \\\\\n' +
        '2x &= 7 \\iff x = \\frac{7}{2}.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '*(Vérification : à gauche $\\dfrac{1}{4}(7 - 3) + \\dfrac{1}{2} = 1 + \\dfrac{1}{2} = \\dfrac{3}{2}$ ; à droite $\\dfrac{1}{3}\\left(\\dfrac{7}{2} + 1\\right) = \\dfrac{1}{3} \\times \\dfrac{9}{2} = \\dfrac{3}{2}$.)* Solution : **$x = \\dfrac{7}{2}$**.',
      agregNote:
        'Dans $(E_3)$, l’oubli classique consiste à multiplier les fractions par $10$ en oubliant de multiplier aussi les termes sans dénominateur ($-x$ et $-1$). Retenez : une équation est une balance — si l’on multiplie un plateau par $10$, **chaque terme** des deux plateaux doit être multiplié par $10$ !'
    },
    {
      id: 'ex-4e-3-6',
      level: '4e',
      chapterId: '4e-3',
      title: 'Mises en équation : âges, tarifs et problème de mélange',
      difficulty: 4,
      duration: '22 min',
      tags: ['Mise en équation', 'Problèmes', 'Modélisation'],
      statement:
        'Résoudre chacun des trois problèmes suivants en rédigeant soigneusement les quatre étapes (choix de l’inconnue, mise en équation, résolution, vérification et phrase de conclusion).\n\n' +
        '1. **Problème d’âges :** Aujourd’hui, une mère a $41$ ans et sa fille a $13$ ans. Dans combien d’années l’âge de la mère sera-t-il exactement le double de celui de sa fille ?\n\n' +
        '2. **Problème de tarifs :** Une salle d’escalade propose deux formules annuelles :\n' +
        '- *Formule Liberté :* $14$ € par séance sans abonnement ;\n' +
        '- *Formule Pass :* un abonnement annuel de $60$ € puis $9$ € par séance.\n' +
        'Pour quel nombre de séances annuelles les deux formules reviennent-elles exactement au même prix ?\n\n' +
        '3. **Problème de mélange *(Défi)* :** En laboratoire, un chimiste dispose d’une solution salée $S_1$ contenant $10\\,\\%$ de sel en masse, et d’une solution salée $S_2$ contenant $25\\,\\%$ de sel en masse. Il souhaite préparer exactement $600\\text{ g}$ d’un mélange dosé à $15\\,\\%$ de sel.\n' +
        'Quelle masse de solution $S_1$ et quelle masse de solution $S_2$ doit-il mélanger ?',
      hints: [
        'Pour le problème d’âges, dans $x$ années la mère aura $41 + x$ ans **et** la fille aura $13 + x$ ans : ne pas oublier de faire vieillir les deux personnes !',
        'Pour le mélange, si l’on prélève $x$ grammes de $S_1$, il faut prélever $(600 - x)$ grammes de $S_2$ ; écrire ensuite la conservation de la **masse totale de sel pur**.'
      ],
      solution:
        '**1. Problème d’âges**\n\n' +
        '- *Choix de l’inconnue :* soit $x$ le nombre d’années cherché.\n' +
        '- *Mise en équation :* dans $x$ années, la mère aura $41 + x$ ans et sa fille aura $13 + x$ ans. On traduit « l’âge de la mère est le double de celui de sa fille » :\n' +
        '$$\n' +
        '41 + x = 2(13 + x).\n' +
        '$$\n' +
        '- *Résolution :*\n' +
        '$$\n' +
        '41 + x = 26 + 2x \\iff 41 - 26 = 2x - x \\iff x = 15.\n' +
        '$$\n' +
        '- *Vérification et conclusion :* dans $15$ ans, la mère aura $41 + 15 = 56$ ans et sa fille $13 + 15 = 28$ ans, et $56 = 2 \\times 28$. C’est donc dans **$15$ ans**.\n\n' +
        '**2. Problème de tarifs**\n\n' +
        '- *Choix de l’inconnue :* soit $n$ le nombre de séances effectuées dans l’année.\n' +
        '- *Mise en équation :* la formule Liberté coûte $14n$ euros et la formule Pass coûte $60 + 9n$ euros. L’égalité des prix donne :\n' +
        '$$\n' +
        '14n = 60 + 9n.\n' +
        '$$\n' +
        '- *Résolution :*\n' +
        '$$\n' +
        '14n - 9n = 60 \\iff 5n = 60 \\iff n = 12.\n' +
        '$$\n' +
        '- *Vérification et conclusion :* pour $12$ séances, les deux formules coûtent exactement $14 \\times 12 = 168$ € et $60 + 9 \\times 12 = 168$ €. Les deux formules ont donc le même prix pour **$12$ séances**.\n\n' +
        '**3. Problème de mélange**\n\n' +
        '- *Choix de l’inconnue :* soit $x$ la masse (en grammes) de solution $S_1$ à $10\\,\\%$. La masse de solution $S_2$ à $25\\,\\%$ vaut alors $600 - x$ grammes.\n' +
        '- *Mise en équation :* la masse de sel dans le mélange final vaut $15\\,\\%$ de $600\\text{ g}$, soit $0{,}15 \\times 600 = 90\\text{ g}$. Cette masse provient du sel contenu dans $S_1$ ($0{,}10x$) et dans $S_2$ ($0{,}25(600 - x)$) :\n' +
        '$$\n' +
        '0{,}10x + 0{,}25(600 - x) = 90.\n' +
        '$$\n' +
        '- *Résolution :*\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '0{,}10x + 150 - 0{,}25x &= 90 \\\\\n' +
        '-0{,}15x &= 90 - 150 = -60 \\\\\n' +
        'x &= \\frac{-60}{-0{,}15} = \\frac{6\\,000}{15} = 400.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '- *Vérification et conclusion :* il faut prélever **$400\\text{ g}$ de solution $S_1$** (qui apportent $40\\text{ g}$ de sel) et $600 - 400 = \\mathbf{200\\text{ g}}$ **de solution $S_2$** (qui apportent $50\\text{ g}$ de sel), soit bien $90\\text{ g}$ de sel dans $600\\text{ g}$ ($\\dfrac{90}{600} = 15\\,\\%$).',
      agregNote:
        'Dans le problème 3, observez l’interprétation par barycentre : $15\\,\\%$ est deux fois plus proche de $10\\,\\%$ (écart $5$) que de $25\\,\\%$ (écart $10$), il faut donc exactement deux fois plus de solution à $10\\,\\%$ ($400\\text{ g}$) que de solution à $25\\,\\%$ ($200\\text{ g}$). Un contrôle physique d’une élégance redoutable !'
    },

    // -------------------------------------------------------------------------
    // 4e-4 : Théorème de Pythagore, réciproque et contraposée
    // -------------------------------------------------------------------------
    {
      id: 'ex-4e-4-3',
      level: '4e',
      chapterId: '4e-4',
      title: 'Calcul d’un côté de l’angle droit et arrondi de précision',
      difficulty: 1,
      duration: '12 min',
      tags: ['Pythagore', 'Racine carrée', 'Arrondi'],
      statement:
        '1. Soit $RST$ un triangle rectangle en $R$ tel que $ST = 13\\text{ cm}$ et $RS = 7\\text{ cm}$.\n' +
        'a) Calculer la valeur exacte de la longueur $RT$.\n' +
        'b) En déduire son arrondi au millimètre près *(on donne $\\sqrt{120} \\approx 10{,}954$)*.\n\n' +
        '2. Un téléviseur possède un écran rectangulaire de largeur $L = 121\\text{ cm}$ et de diagonale $d = 139\\text{ cm}$.\n' +
        'Calculer la valeur exacte de la hauteur $h$ de l’écran, puis son arrondi au dixième de centimètre près *(on donne $\\sqrt{4\\,680} \\approx 68{,}4105$)*.',
      hints: [
        'Dans les deux questions, le côté le plus long (hypoténuse) est **connu** : la longueur cherchée est un côté de l’angle droit, qui s’obtient donc par une **soustraction** de carrés !',
        'Pour arrondir $10{,}954\\text{ cm}$ au millimètre près (soit au dixième de centimètre), observer le chiffre des centièmes ($5$) : on arrondit par excès en conservant le zéro significatif après la virgule.'
      ],
      solution:
        '**1. Calcul du côté $RT$ dans le triangle $RST$**\n\n' +
        'a) Le triangle $RST$ est rectangle en $R$, donc son hypoténuse est le côté $[ST]$. D’après le **théorème de Pythagore** :\n' +
        '$$\n' +
        'ST^2 = RS^2 + RT^2 \\implies RT^2 = ST^2 - RS^2 = 13^2 - 7^2 = 169 - 49 = 120.\n' +
        '$$\n' +
        'Comme $RT$ est une longueur ($RT > 0$), sa valeur exacte est **$RT = \\sqrt{120}\\text{ cm}$**.\n\n' +
        'b) Sachant que $\\sqrt{120} \\approx 10{,}954\\text{ cm}$ et que $1\\text{ mm} = 0{,}1\\text{ cm}$, le chiffre des centièmes est $5$ : on arrondit au dixième supérieur, soit **$RT \\approx 11{,}0\\text{ cm}$** (ou $110\\text{ mm}$).\n\n' +
        '**2. Hauteur de l’écran de télévision**\n\n' +
        'La diagonale découpe l’écran rectangulaire en deux triangles rectangles dont les côtés de l’angle droit mesurent $L = 121\\text{ cm}$ et $h$, et dont l’hypoténuse est la diagonale $d = 139\\text{ cm}$.\n' +
        'D’après le **théorème de Pythagore** :\n' +
        '$$\n' +
        'd^2 = L^2 + h^2 \\implies h^2 = d^2 - L^2 = 139^2 - 121^2 = 19\\,321 - 14\\,641 = 4\\,680.\n' +
        '$$\n' +
        'Comme $h > 0$, la hauteur exacte vaut **$h = \\sqrt{4\\,680}\\text{ cm}$**.\n' +
        'Puisque $\\sqrt{4\\,680} \\approx 68{,}4105$, l’arrondi au dixième de centimètre près est **$h \\approx 68{,}4\\text{ cm}$**.\n' +
        '*(Vérification de vraisemblance : $68{,}4 < 121 < 139$, et le rapport $\\dfrac{121}{68{,}4} \\approx 1{,}77 \\approx \\dfrac{16}{9}$, format standard d’un téléviseur 16/9 !)*',
      agregNote:
        'Deux détails que les jurys regardent à la loupe : (1) distinguer le symbole $=$ pour la valeur exacte ($RT = \\sqrt{120}\\text{ cm}$) du symbole $\\approx$ pour la valeur arrondie ; (2) conserver le chiffre $0$ dans $11{,}0\\text{ cm}$ pour indiquer que la précision est bien au dixième de centimètre !'
    },
    {
      id: 'ex-4e-4-4',
      level: '4e',
      chapterId: '4e-4',
      title: 'Réciproque et contraposée de Pythagore rédigées façon Brevet',
      difficulty: 2,
      duration: '15 min',
      tags: ['Pythagore', 'Réciproque', 'Contraposée', 'Rédaction Brevet'],
      statement:
        'Rédiger chacune des trois démonstrations suivantes avec toute la rigueur attendue au Brevet.\n\n' +
        '1. Un maçon souhaite vérifier si deux murs $[AB]$ et $[AC]$ forment un angle droit au coin $A$. Il marque un point $B$ tel que $AB = 1{,}8\\text{ m}$, un point $C$ tel que $AC = 2{,}4\\text{ m}$, puis mesure la distance $BC = 3\\text{ m}$. Les deux murs sont-ils perpendiculaires ?\n\n' +
        '2. Un menuisier découpe un panneau triangulaire $LMN$ dont les côtés mesurent $LM = 7{,}5\\text{ dm}$, $MN = 10\\text{ dm}$ et $LN = 12{,}4\\text{ dm}$. Ce panneau possède-t-il un angle droit ?\n\n' +
        '3. Soit un triangle $PQR$ tel que $PQ = 2{,}1\\text{ cm}$, $PR = 2{,}8\\text{ cm}$ et $QR = 3{,}5\\text{ cm}$.\n' +
        'Démontrer que $PQR$ est un triangle rectangle, puis calculer son aire exacte en $\\text{cm}^2$.',
      hints: [
        'Toujours identifier d’abord le **plus grand côté** du triangle, puis calculer **séparément** son carré et la somme des carrés des deux autres côtés — ne jamais écrire le signe « $=$ » entre les deux avant d’avoir constaté l’égalité !',
        'S’il y a égalité, conclure grâce à la **réciproque du théorème de Pythagore** (en précisant le sommet de l’angle droit) ; s’il y a inégalité, conclure grâce à la **contraposée du théorème de Pythagore**.'
      ],
      solution:
        '**1. Perpendicularité des deux murs**\n\n' +
        'Dans le triangle $ABC$, le plus grand côté est $[BC]$. Calculons séparément :\n' +
        '- d’une part : $BC^2 = 3^2 = 9$ ;\n' +
        '- d’autre part : $AB^2 + AC^2 = 1{,}8^2 + 2{,}4^2 = 3{,}24 + 5{,}76 = 9$.\n\n' +
        'On constate que $BC^2 = AB^2 + AC^2$.\n' +
        'D’après la **réciproque du théorème de Pythagore**, le triangle $ABC$ est **rectangle en $A$**.\n' +
        'Les deux murs $[AB]$ et $[AC]$ sont donc bien **perpendiculaires**.\n\n' +
        '**2. Nature du panneau triangulaire $LMN$**\n\n' +
        'Dans le triangle $LMN$, le plus grand côté est $[LN]$. Calculons séparément :\n' +
        '- d’une part : $LN^2 = 12{,}4^2 = 153{,}76$ ;\n' +
        '- d’autre part : $LM^2 + MN^2 = 7{,}5^2 + 10^2 = 56{,}25 + 100 = 156{,}25$.\n\n' +
        'On constate que $LN^2 \\neq LM^2 + MN^2$.\n' +
        'D’après la **contraposée du théorème de Pythagore**, le triangle $LMN$ **n’est pas rectangle** : le panneau ne possède aucun angle droit *(il aurait fallu $LN = 12{,}5\\text{ dm}$ pour qu’il le soit)*.\n\n' +
        '**3. Nature et aire du triangle $PQR$**\n\n' +
        'Dans le triangle $PQR$, le plus grand côté est $[QR]$. Calculons séparément :\n' +
        '- $QR^2 = 3{,}5^2 = 12{,}25$ ;\n' +
        '- $PQ^2 + PR^2 = 2{,}1^2 + 2{,}8^2 = 4{,}41 + 7{,}84 = 12{,}25$.\n\n' +
        'Comme $QR^2 = PQ^2 + PR^2$, d’après la **réciproque du théorème de Pythagore**, le triangle $PQR$ est **rectangle en $P$**.\n' +
        'Son aire vaut donc la moitié du produit des deux côtés de l’angle droit :\n' +
        '$$\n' +
        '\\mathcal{A}_{PQR} = \\frac{PQ \\times PR}{2} = \\frac{2{,}1 \\times 2{,}8}{2} = 2{,}1 \\times 1{,}4 = 2{,}94\\text{ cm}^2.\n' +
        '$$',
      agregNote:
        'Pourquoi le jury pénalise-t-il l’écriture « $LM^2 + MN^2 = LN^2 \\implies 156{,}25 = 153{,}76$, faux » ? Parce qu’on ne doit jamais écrire une égalité fausse ! Les deux calculs séparés (« d’une part… d’autre part… ») garantissent une logique irréprochable.'
    },
    {
      id: 'ex-4e-4-5',
      level: '4e',
      chapterId: '4e-4',
      title: 'Pythagore dans l’espace : grande diagonale d’un pavé droit',
      difficulty: 3,
      duration: '18 min',
      tags: ['Pythagore', 'Géométrie dans l’espace', 'Pavé droit'],
      statement:
        'On considère un coffre en bois ayant la forme d’un pavé droit (parallélépipède rectangle) $ABCDEFGH$ de base rectangulaire $ABCD$ telle que $AB = 60\\text{ cm}$, $BC = 30\\text{ cm}$, et de hauteur verticale $AE = CG = 20\\text{ cm}$.\n\n' +
        '1. Dans la face inférieure $ABCD$, calculer la valeur exacte de $AC^2$, puis en déduire la valeur exacte de la diagonale $AC$.\n\n' +
        '2. On admet que l’arête verticale $[CG]$ est perpendiculaire à toute droite de la face $ABCD$ passant par $C$, donc que le triangle $ACG$ est rectangle en $C$.\n' +
        'Calculer la longueur exacte de la grande diagonale $[AG]$ traversant l’intérieur du pavé droit.\n\n' +
        '3. Une architecte souhaite ranger une règle rigide de longueur $72\\text{ cm}$ à l’intérieur de ce coffre. Pourra-t-elle refermer le couvercle ? Justifier.\n\n' +
        '4. **Généralisation :** Démontrer que pour tout pavé droit d’arêtes $a$, $b$ et $c$, la longueur $D$ de la grande diagonale est donnée par la formule :\n' +
        '$$\n' +
        'D = \\sqrt{a^2 + b^2 + c^2}.\n' +
        '$$',
      hints: [
        'Pour la question 2, **ne pas arrondir** $AC = \\sqrt{4\\,500}$ avant de réinjecter dans le second théorème de Pythagore : utiliser directement la valeur exacte $AC^2 = 4\\,500$ !',
        'La plus grande distance possible entre deux points d’un pavé droit est la longueur de sa grande diagonale $AG$.'
      ],
      solution:
        '**1. Calcul de la diagonale de base $AC$**\n\n' +
        'La face $ABCD$ étant un rectangle, le triangle $ABC$ est rectangle en $B$. D’après le théorème de Pythagore :\n' +
        '$$\n' +
        'AC^2 = AB^2 + BC^2 = 60^2 + 30^2 = 3\\,600 + 900 = 4\\,500.\n' +
        '$$\n' +
        'Comme $AC > 0$, on a la valeur exacte **$AC = \\sqrt{4\\,500}\\text{ cm}$** *(environ $67{,}1\\text{ cm}$, mais on conserve $AC^2 = 4\\,500$ pour la suite !)*.\n\n' +
        '**2. Calcul de la grande diagonale $AG$**\n\n' +
        'Le triangle $ACG$ est rectangle en $C$. D’après le théorème de Pythagore :\n' +
        '$$\n' +
        'AG^2 = AC^2 + CG^2 = 4\\,500 + 20^2 = 4\\,500 + 400 = 4\\,900.\n' +
        '$$\n' +
        'Comme $AG > 0$, on obtient :\n' +
        '$$\n' +
        'AG = \\sqrt{4\\,900} = 70\\text{ cm}.\n' +
        '$$\n' +
        'La grande diagonale du coffre mesure exactement **$70\\text{ cm}$**.\n\n' +
        '**3. Rangement de la règle de $72\\text{ cm}$**\n\n' +
        'La distance maximale entre deux points à l’intérieur du pavé droit est la longueur de sa grande diagonale, soit $70\\text{ cm}$. Or $72\\text{ cm} > 70\\text{ cm}$ : l’architecte **ne pourra pas** ranger la règle et refermer le couvercle.\n\n' +
        '**4. Formule générale de la grande diagonale**\n\n' +
        'Soit un pavé droit d’arêtes $AB = a$, $BC = b$ et $CG = c$.\n' +
        '- Dans le triangle $ABC$ rectangle en $B$, le théorème de Pythagore donne $AC^2 = a^2 + b^2$.\n' +
        '- Dans le triangle $ACG$ rectangle en $C$, le théorème de Pythagore donne :\n' +
        '$$\n' +
        'D^2 = AG^2 = AC^2 + CG^2 = (a^2 + b^2) + c^2 = a^2 + b^2 + c^2.\n' +
        '$$\n' +
        'Comme $D > 0$, on conclut que **$D = \\sqrt{a^2 + b^2 + c^2}$** *(en particulier, pour un cube d’arête $a$, $D = a\\sqrt{3}$)*!',
      agregNote:
        'Cet exercice illustre un principe d’or du calcul scientifique : **ne jamais arrondir un résultat intermédiaire**. En gardant $AC^2 = 4\\,500$ exact, le carré parfait $4\\,900 = 70^2$ apparaît miraculeusement ! La formule $D = \\sqrt{a^2 + b^2 + c^2}$ est l’ancêtre direct de la norme euclidienne dans l’espace $\\mathbb{R}^3$ en Terminale.'
    },
    {
      id: 'ex-4e-4-6',
      level: '4e',
      chapterId: '4e-4',
      title: 'Défi : hauteur d’un triangle équilatéral et spirale de Théodore',
      difficulty: 4,
      duration: '25 min',
      tags: ['Pythagore', 'Triangle équilatéral', 'Défi Majorant'],
      statement:
        '**Partie A — Hauteur et aire d’un triangle équilatéral**\n\n' +
        'Soit $ABC$ un triangle équilatéral de côté $a > 0$, et soit $H$ le pied de la hauteur issue de $A$.\n\n' +
        '1. Justifier que $H$ est le milieu du segment $[BC]$, puis démontrer par le théorème de Pythagore que $AH^2 = \\dfrac{3a^2}{4}$, et en déduire que $AH = \\dfrac{a\\sqrt{3}}{2}$.\n\n' +
        '2. En déduire que l’aire d’un triangle équilatéral de côté $a$ vaut $\\mathcal{A} = \\dfrac{a^2\\sqrt{3}}{4}$. Calculer la valeur exacte puis l’arrondi au dixième près de cette aire pour $a = 8\\text{ cm}$ *(on donne $\\sqrt{3} \\approx 1{,}732$)*.\n\n' +
        '**Partie B — La spirale de Théodore de Cyrène (escargot de Pythagore)**\n\n' +
        'On construit une suite de triangles rectangles $OA_1A_2$, $OA_2A_3$, $OA_3A_4$, $\\dots$ de la manière suivante :\n' +
        '- on part d’un segment $[OA_1]$ de longueur $OA_1 = 1\\text{ cm}$ ;\n' +
        '- pour chaque entier $n \\ge 1$, on construit le point $A_{n+1}$ (toujours du même côté en tournant autour de $O$) tel que le triangle $OA_nA_{n+1}$ soit rectangle en $A_n$ avec $A_nA_{n+1} = 1\\text{ cm}$.\n\n' +
        '3. Calculer les longueurs exactes $OA_2$, $OA_3$, $OA_4$ et $OA_5$.\n\n' +
        '4. Quelle formule peut-on conjecturer pour $OA_n$ (pour tout entier $n \\ge 1$) ? Montrer que si $OA_n = \\sqrt{n}$, alors $OA_{n+1} = \\sqrt{n + 1}$.\n\n' +
        '5. Combien de triangles rectangles faut-il construire au minimum pour obtenir une hypoténuse de longueur entière égale à $4\\text{ cm}$ ?',
      hints: [
        'Dans un triangle équilatéral (en particulier isocèle en $A$), la hauteur issue de $A$ est aussi médiane et médiatrice de $[BC]$, donc $BH = \\dfrac{a}{2}$ et $\\left(\\dfrac{a}{2}\\right)^2 = \\dfrac{a^2}{4}$.',
        'Pour la question 5, résoudre $\\sqrt{n} = 4$ pour trouver l’indice $n$ du point $A_n$, puis compter attentivement le **nombre de triangles** construits ($OA_1A_2$ est le 1er triangle, $OA_2A_3$ le 2e, etc.).'
      ],
      solution:
        '**Partie A — Triangle équilatéral**\n\n' +
        '1. Comme $ABC$ est équilatéral, on a $AB = AC = a$, donc $A$ appartient à la médiatrice de $[BC]$. La hauteur issue de $A$ est perpendiculaire à $(BC)$ et passe par $A$ : c’est donc la médiatrice de $[BC]$, et son pied $H$ est le **milieu de $[BC]$**, d’où $BH = \\dfrac{a}{2}$.\n' +
        'Dans le triangle $ABH$ rectangle en $H$, le théorème de Pythagore donne :\n' +
        '$$\n' +
        'AH^2 = AB^2 - BH^2 = a^2 - \\left(\\frac{a}{2}\\right)^2 = a^2 - \\frac{a^2}{4} = \\frac{3a^2}{4}.\n' +
        '$$\n' +
        'Puisque $AH > 0$ et $a > 0$, on en déduit :\n' +
        '$$\n' +
        'AH = \\sqrt{\\frac{3a^2}{4}} = \\frac{a\\sqrt{3}}{2}.\n' +
        '$$\n\n' +
        '2. L’aire du triangle équilatéral $ABC$ vaut :\n' +
        '$$\n' +
        '\\mathcal{A} = \\frac{BC \\times AH}{2} = \\frac{a \\times \\dfrac{a\\sqrt{3}}{2}}{2} = \\frac{a^2\\sqrt{3}}{4}.\n' +
        '$$\n' +
        'Pour $a = 8\\text{ cm}$ :\n' +
        '$$\n' +
        '\\mathcal{A} = \\frac{8^2\\sqrt{3}}{4} = 16\\sqrt{3}\\text{ cm}^2 \\approx 16 \\times 1{,}732 = 27{,}712 \\approx 27{,}7\\text{ cm}^2.\n' +
        '$$\n\n' +
        '**Partie B — Spirale de Théodore**\n\n' +
        '3. Appliquons successivement le théorème de Pythagore :\n' +
        '- Dans $OA_1A_2$ rectangle en $A_1$ : $OA_2^2 = OA_1^2 + A_1A_2^2 = 1^2 + 1^2 = 2 \\implies OA_2 = \\sqrt{2}\\text{ cm}$.\n' +
        '- Dans $OA_2A_3$ rectangle en $A_2$ : $OA_3^2 = OA_2^2 + A_2A_3^2 = (\\sqrt{2})^2 + 1^2 = 3 \\implies OA_3 = \\sqrt{3}\\text{ cm}$.\n' +
        '- Dans $OA_3A_4$ rectangle en $A_3$ : $OA_4^2 = 3 + 1 = 4 \\implies OA_4 = \\sqrt{4} = 2\\text{ cm}$.\n' +
        '- Dans $OA_4A_5$ rectangle en $A_4$ : $OA_5^2 = 4 + 1 = 5 \\implies OA_5 = \\sqrt{5}\\text{ cm}$.\n\n' +
        '4. On conjecture que pour tout entier $n \\ge 1$, **$OA_n = \\sqrt{n}\\text{ cm}$**.\n' +
        'En effet, si $OA_n = \\sqrt{n}$, alors dans le triangle $OA_nA_{n+1}$ rectangle en $A_n$ :\n' +
        '$$\n' +
        'OA_{n+1}^2 = OA_n^2 + A_nA_{n+1}^2 = (\\sqrt{n})^2 + 1^2 = n + 1 \\implies OA_{n+1} = \\sqrt{n + 1}.\n' +
        '$$\n' +
        'Comme la propriété est vraie pour $n = 1$ ($OA_1 = 1 = \\sqrt{1}$), elle se propage de proche en proche pour tous les entiers $n \\ge 1$.\n\n' +
        '5. On cherche $n$ tel que $OA_n = 4$, soit $\\sqrt{n} = 4 \\iff n = 4^2 = 16$.\n' +
        'Le segment $[OA_{16}]$ est l’hypoténuse du triangle $OA_{15}A_{16}$ : il faut donc construire exactement **$15$ triangles rectangles** *(et non $16$ !)*',
      agregNote:
        'Retenez par cœur les deux formules du triangle équilatéral ($h = \\frac{a\\sqrt{3}}{2}$ et $\\mathcal{A} = \\frac{a^2\\sqrt{3}}{4}$) : elles reviennent sans cesse du Brevet à la Terminale. Et remarquez comment la question 4 vous a initiés en douceur au **raisonnement par récurrence** !'
    },

    // -------------------------------------------------------------------------
    // 4e-5 : Thalès (triangles emboîtés), triangles semblables et cosinus
    // -------------------------------------------------------------------------
    {
      id: 'ex-4e-5-2',
      level: '4e',
      chapterId: '4e-5',
      title: 'Thalès emboîté et résolution d’équation pour trouver une longueur',
      difficulty: 3,
      duration: '18 min',
      tags: ['Thalès', 'Équation', 'Triangles emboîtés'],
      statement:
        'Dans un triangle $ABC$, on place un point $M$ sur le segment $[AB]$ et un point $N$ sur le segment $[AC]$ tels que les droites $(MN)$ et $(BC)$ soient parallèles.\n' +
        'On connaît les longueurs : $MB = 3\\text{ cm}$, $MN = 4{,}5\\text{ cm}$ et $BC = 7{,}5\\text{ cm}$.\n' +
        'On pose $AM = x$ (en centimètres, avec $x > 0$).\n\n' +
        '1. Exprimer la longueur $AB$ en fonction de $x$.\n\n' +
        '2. En rédigeant soigneusement les conditions d’application du théorème de Thalès, démontrer que $x$ vérifie l’équation :\n' +
        '$$\n' +
        '\\frac{x}{x + 3} = \\frac{3}{5}.\n' +
        '$$\n\n' +
        '3. Résoudre cette équation afin de déterminer les longueurs exactes $AM$ et $AB$.\n\n' +
        '4. On donne de plus $AC = 10\\text{ cm}$. Calculer les longueurs $AN$ et $NC$.',
      hints: [
        'Comme $M$ appartient au segment $[AB]$, les longueurs s’additionnent : $AB = AM + MB = x + 3$. Simplifier ensuite le rapport $\\dfrac{4{,}5}{7{,}5}$ en fraction irréductible !',
        'Pour résoudre $\\dfrac{x}{x + 3} = \\dfrac{3}{5}$, utiliser l’égalité des produits en croix : $5x = 3(x + 3)$.'
      ],
      solution:
        '**1. Expression de $AB$**\n\n' +
        'Le point $M$ appartient au segment $[AB]$, donc :\n' +
        '$$\n' +
        'AB = AM + MB = x + 3.\n' +
        '$$\n\n' +
        '**2. Mise en équation par le théorème de Thalès**\n\n' +
        'Dans le triangle $ABC$ :\n' +
        '- $M \\in [AB]$ et $N \\in [AC]$ (les points $A, M, B$ d’une part et $A, N, C$ d’autre part sont alignés) ;\n' +
        '- les droites $(MN)$ et $(BC)$ sont parallèles.\n\n' +
        'D’après le **théorème de Thalès**, on a l’égalité des trois rapports :\n' +
        '$$\n' +
        '\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}.\n' +
        '$$\n' +
        'En remplaçant par les données et en simplifiant $\\dfrac{4{,}5}{7{,}5} = \\dfrac{45}{75} = \\dfrac{3 \\times 15}{5 \\times 15} = \\dfrac{3}{5}$, on obtient :\n' +
        '$$\n' +
        '\\frac{x}{x + 3} = \\frac{3}{5}.\n' +
        '$$\n\n' +
        '**3. Résolution de l’équation**\n\n' +
        'Par égalité des produits en croix (ou multiplication par $5(x + 3)$) :\n' +
        '$$\n' +
        '5x = 3(x + 3) \\iff 5x = 3x + 9 \\iff 2x = 9 \\iff x = 4{,}5.\n' +
        '$$\n' +
        'On obtient donc **$AM = 4{,}5\\text{ cm}$** et **$AB = 4{,}5 + 3 = 7{,}5\\text{ cm}$**.\n' +
        '*(Vérification : $\\dfrac{AM}{AB} = \\dfrac{4{,}5}{7{,}5} = 0{,}6 = \\dfrac{3}{5}$.)*\n\n' +
        '**4. Calcul de $AN$ et $NC$**\n\n' +
        'D’après l’égalité $\\dfrac{AN}{AC} = \\dfrac{3}{5}$ avec $AC = 10\\text{ cm}$ :\n' +
        '$$\n' +
        'AN = \\frac{3}{5} \\times 10 = 6\\text{ cm}.\n' +
        '$$\n' +
        'Comme $N \\in [AC]$, on en déduit **$NC = AC - AN = 10 - 6 = 4\\text{ cm}$**.',
      agregNote:
        'Un piège classique dans ce type de sujet consiste à écrire à tort $\\dfrac{AM}{MB} = \\dfrac{MN}{BC}$ ! Rappelez-vous que Thalès compare toujours les côtés des **deux triangles** $AMN$ et $ABC$ : le dénominateur est la longueur totale $AB = AM + MB$, jamais le seul morceau $MB$.'
    },
    {
      id: 'ex-4e-5-3',
      level: '4e',
      chapterId: '4e-5',
      title: 'Triangles semblables : angles, rapport de similitude et perpendicularité',
      difficulty: 2,
      duration: '15 min',
      tags: ['Triangles semblables', 'Angles', 'Proportionnalité'],
      statement:
        '**Partie A — Caractérisation par les angles**\n\n' +
        'On considère deux triangles $ABC$ et $DEF$ tels que :\n' +
        '- dans $ABC$ : $\\widehat{BAC} = 48^\\circ$ et $\\widehat{ABC} = 67^\\circ$ ;\n' +
        '- dans $DEF$ : $\\widehat{EDF} = 65^\\circ$ et $\\widehat{DEF} = 67^\\circ$.\n\n' +
        '1. Calculer la mesure du troisième angle dans chacun des deux triangles.\n\n' +
        '2. En déduire que les triangles $ABC$ et $DEF$ sont semblables, et préciser les paires de sommets homologues.\n\n' +
        '3. On sait de plus que $AB = 6\\text{ cm}$, $FE = 9\\text{ cm}$ et que le périmètre du triangle $ABC$ vaut $17\\text{ cm}$.\n' +
        'Calculer le rapport de similitude $k$ permettant de passer du triangle $ABC$ au triangle $DEF$, puis en déduire le périmètre du triangle $DEF$.\n\n' +
        '**Partie B — Caractérisation par la proportionnalité des côtés**\n\n' +
        'On donne deux triangles $IJK$ et $RST$ définis par leurs longueurs (en cm) :\n' +
        '- $IJ = 4{,}2$, $JK = 5{,}6$, $IK = 7$ ;\n' +
        '- $RS = 6{,}3$, $ST = 8{,}4$, $RT = 10{,}5$.\n\n' +
        '4. Démontrer que les triangles $IJK$ et $RST$ sont semblables et donner le coefficient d’agrandissement.\n\n' +
        '5. Démontrer que le triangle $IJK$ est rectangle en $J$, puis en déduire **sans nouveau calcul de carrés** la nature du triangle $RST$.',
      hints: [
        'La somme des mesures des trois angles d’un triangle vaut toujours $180^\\circ$. Deux triangles qui ont leurs angles deux à deux de même mesure sont semblables : bien associer les sommets portant des angles égaux !',
        'Pour la question 4, ranger les trois côtés de chaque triangle du plus petit au plus grand et vérifier que les trois quotients $\\dfrac{\\text{grand côté}}{\\text{petit côté}}$ sont égaux.'
      ],
      solution:
        '**Partie A — Caractérisation par les angles**\n\n' +
        '1. La somme des angles d’un triangle vaut $180^\\circ$ :\n' +
        '- dans $ABC$ : $\\widehat{ACB} = 180^\\circ - (48^\\circ + 67^\\circ) = 180^\\circ - 115^\\circ = 65^\\circ$ ;\n' +
        '- dans $DEF$ : $\\widehat{DFE} = 180^\\circ - (65^\\circ + 67^\\circ) = 180^\\circ - 132^\\circ = 48^\\circ$.\n\n' +
        '2. Les triangles $ABC$ et $DEF$ ont leurs angles deux à deux égaux ($48^\\circ$, $67^\\circ$ et $65^\\circ$) : ils sont donc **semblables**.\n' +
        'Les sommets homologues (portant des angles égaux) sont :\n' +
        '- $A \\leftrightarrow F$ ($48^\\circ$), $B \\leftrightarrow E$ ($67^\\circ$), $C \\leftrightarrow D$ ($65^\\circ$).\n' +
        'Ainsi, les côtés homologues sont $[AB]$ et $[FE]$, $[BC]$ et $[ED]$, $[AC]$ et $[FD]$.\n\n' +
        '3. Le rapport d’agrandissement $k$ de $ABC$ vers $FED$ vaut :\n' +
        '$$\n' +
        'k = \\frac{FE}{AB} = \\frac{9}{6} = 1{,}5.\n' +
        '$$\n' +
        'Chaque longueur étant multipliée par $1{,}5$, le périmètre l’est aussi :\n' +
        '$$\n' +
        '\\mathcal{P}_{DEF} = 1{,}5 \\times \\mathcal{P}_{ABC} = 1{,}5 \\times 17 = 25{,}5\\text{ cm}.\n' +
        '$$\n\n' +
        '**Partie B — Caractérisation par les côtés**\n\n' +
        '4. Rangeons les côtés par ordre croissant et calculons les rapports :\n' +
        '- $\\dfrac{RS}{IJ} = \\dfrac{6{,}3}{4{,}2} = \\dfrac{63}{42} = \\dfrac{3}{2} = 1{,}5$ ;\n' +
        '- $\\dfrac{ST}{JK} = \\dfrac{8{,}4}{5{,}6} = \\dfrac{84}{56} = \\dfrac{3}{2} = 1{,}5$ ;\n' +
        '- $\\dfrac{RT}{IK} = \\dfrac{10{,}5}{7} = 1{,}5$.\n\n' +
        'Les longueurs des côtés des deux triangles sont proportionnelles : les triangles $IJK$ et $RST$ sont donc **semblables**, avec un coefficient d’agrandissement de **$1{,}5$**.\n\n' +
        '5. Dans $IJK$, le plus grand côté est $[IK]$ :\n' +
        '- $IK^2 = 7^2 = 49$ ;\n' +
        '- $IJ^2 + JK^2 = 4{,}2^2 + 5{,}6^2 = 17{,}64 + 31{,}36 = 49$.\n\n' +
        'Comme $IK^2 = IJ^2 + JK^2$, d’après la réciproque du théorème de Pythagore, $IJK$ est **rectangle en $J$**.\n' +
        'Puisque $IJK$ et $RST$ sont semblables, leurs angles homologues ont la même mesure : l’angle $\\widehat{RST}$ (homologue de $\\widehat{IJK}$) mesure donc $90^\\circ$. Le triangle $RST$ est **rectangle en $S$**.',
      agregNote:
        'Dans la partie A, il suffisait même de vérifier l’égalité de **deux** paires d’angles pour conclure à la similitude, car le troisième angle est automatiquement égal par la règle des $180^\\circ$ ! Veillez toujours à associer soigneusement les sommets homologues : confondre $[FE]$ et $[DE]$ fausserait le rapport $k$.'
    },
    {
      id: 'ex-4e-5-4',
      level: '4e',
      chapterId: '4e-5',
      title: 'Cosinus d’un angle aigu : calcul d’angle ($\\arccos$) et d’hypoténuse',
      difficulty: 3,
      duration: '18 min',
      tags: ['Cosinus', 'Trigonométrie', 'Triangle rectangle'],
      statement:
        '1. **Calcul d’une mesure d’angle :** Soit $ABC$ un triangle rectangle en $A$ tel que $AB = 5{,}4\\text{ cm}$ et $BC = 9\\text{ cm}$.\n' +
        'a) Calculer la valeur exacte de $\\cos\\!\\left(\\widehat{ABC}\\right)$.\n' +
        'b) En utilisant la fonction $\\arccos$, donner la mesure de l’angle $\\widehat{ABC}$ arrondie au degré près *(on donne $\\arccos(0{,}6) \\approx 53{,}13^\\circ$)*.\n' +
        'c) En déduire la mesure arrondie au degré près de l’angle $\\widehat{ACB}$.\n\n' +
        '2. **Calcul de l’hypoténuse :** Un câble rectiligne tendu relie le sommet $S$ d’un mât vertical à un point d’ancrage $P$ situé au sol horizontal à $12\\text{ m}$ du pied $H$ du mât. Le câble forme avec le sol un angle $\\widehat{SPH} = 35^\\circ$.\n' +
        'Calculer la valeur exacte de la longueur du câble $SP$, puis son arrondi au décimètre près *(on donne $\\cos(35^\\circ) \\approx 0{,}8192$)*.\n\n' +
        '3. **Valeur remarquable sans calculatrice :** Un triangle $DEF$ rectangle en $D$ est tel que $DE = 4\\text{ cm}$ et $\\widehat{DEF} = 60^\\circ$.\n' +
        'Sachant que $\\cos(60^\\circ) = \\dfrac{1}{2}$, calculer la longueur exacte de l’hypoténuse $EF$, puis la valeur exacte de la longueur $DF$.',
      hints: [
        'Dans un triangle rectangle, toujours écrire la formule $\\cos(\\text{angle}) = \\dfrac{\\text{côté adjacent}}{\\text{hypoténuse}}$ avant d’isoler l’inconnue : quand l’inconnue est au **dénominateur** (hypoténuse), il faut **diviser** par le cosinus !',
        'Dans un triangle rectangle, les deux angles aigus sont complémentaires : leur somme vaut $90^\\circ$.'
      ],
      solution:
        '**1. Calcul d’angles dans le triangle $ABC$**\n\n' +
        'a) Le triangle $ABC$ est rectangle en $A$ : l’hypoténuse est $[BC]$ et le côté adjacent à l’angle $\\widehat{ABC}$ est $[AB]$. Donc :\n' +
        '$$\n' +
        '\\cos\\!\\left(\\widehat{ABC}\\right) = \\frac{AB}{BC} = \\frac{5{,}4}{9} = 0{,}6 = \\frac{3}{5}.\n' +
        '$$\n' +
        'b) Par définition de la fonction réciproque $\\arccos$ :\n' +
        '$$\n' +
        '\\widehat{ABC} = \\arccos(0{,}6) \\approx 53{,}13^\\circ \\approx 53^\\circ.\n' +
        '$$\n' +
        'c) Les deux angles aigus d’un triangle rectangle étant complémentaires :\n' +
        '$$\n' +
        '\\widehat{ACB} = 90^\\circ - \\widehat{ABC} \\approx 90^\\circ - 53{,}13^\\circ = 36{,}87^\\circ \\approx 37^\\circ.\n' +
        '$$\n\n' +
        '**2. Longueur du câble $SP$**\n\n' +
        'Le mât étant vertical et le sol horizontal, le triangle $SHP$ est rectangle en $H$. L’hypoténuse est le câble $[SP]$ et le côté adjacent à l’angle $\\widehat{SPH} = 35^\\circ$ est $[PH]$ ($PH = 12\\text{ m}$).\n' +
        '$$\n' +
        '\\cos\\!\\left(\\widehat{SPH}\\right) = \\frac{PH}{SP} \\implies \\cos(35^\\circ) = \\frac{12}{SP} \\implies SP = \\frac{12}{\\cos(35^\\circ)}.\n' +
        '$$\n' +
        'Avec $\\cos(35^\\circ) \\approx 0{,}8192$, on calcule :\n' +
        '$$\n' +
        'SP \\approx \\frac{12}{0{,}8192} \\approx 14{,}65\\text{ m}.\n' +
        '$$\n' +
        'Arrondie au décimètre près (au dixième de mètre), la longueur du câble est **$14{,}6\\text{ m}$** *(en utilisant la valeur plus précise $\\cos(35^\\circ) \\approx 0{,}81915$, on a $12 / 0{,}81915 \\approx 14{,}649\\text{ m}$, qui s’arrondit bien à $14{,}6\\text{ m}$)*.\n\n' +
        '**3. Triangle $DEF$ avec angle de $60^\\circ$**\n\n' +
        'Dans le triangle $DEF$ rectangle en $D$, $[DE]$ est adjacent à $\\widehat{DEF} = 60^\\circ$ et $[EF]$ est l’hypoténuse :\n' +
        '$$\n' +
        '\\cos(60^\\circ) = \\frac{DE}{EF} \\implies \\frac{1}{2} = \\frac{4}{EF} \\implies EF = 4 \\times 2 = 8\\text{ cm}.\n' +
        '$$\n' +
        'Appliquons ensuite le théorème de Pythagore dans $DEF$ rectangle en $D$ :\n' +
        '$$\n' +
        'DF^2 = EF^2 - DE^2 = 8^2 - 4^2 = 64 - 16 = 48 \\implies DF = \\sqrt{48}\\text{ cm} \\;(= 4\\sqrt{3}\\text{ cm}).\n' +
        '$$',
      agregNote:
        'Contrôle instantané sur la question 2 : l’hypoténuse $SP$ doit impérativement être **plus longue** que le côté adjacent $PH = 12\\text{ m}$. Si un élève avait fait par erreur $12 \\times \\cos(35^\\circ) \\approx 9{,}8\\text{ m}$, cette incohérence géométrique l’aurait immédiatement alerté ! Et sur la question 3, reconnaissez un demi-triangle équilatéral de côté $8\\text{ cm}$ !'
    },

    // -------------------------------------------------------------------------
    // 4e-6 : Grandeurs composées, statistiques, probabilités et pyramides/cônes
    // -------------------------------------------------------------------------
    {
      id: 'ex-4e-6-2',
      level: '4e',
      chapterId: '4e-6',
      title: 'Grandeurs composées : conversions $\\text{km/h} \\leftrightarrow \\text{m/s}$, débit et masse volumique',
      difficulty: 2,
      duration: '15 min',
      tags: ['Grandeurs composées', 'Conversions', 'Masse volumique'],
      statement:
        '1. **Conversions de vitesses :**\n' +
        'a) En pleine course, un guépard atteint une pointe de vitesse de $108\\text{ km/h}$. Convertir cette vitesse en $\\text{m/s}$ en détaillant la démarche.\n' +
        'b) Un sprinter court à la vitesse moyenne de $10{,}5\\text{ m/s}$. Convertir cette vitesse en $\\text{km/h}$.\n\n' +
        '2. **Débit d’une pompe :** Une pompe d’arrosage délivre de l’eau au débit constant de $15\\text{ L/min}$.\n' +
        'a) Convertir ce débit en $\\text{m}^3\\text{/h}$ *(on rappelle que $1\\text{ m}^3 = 1\\,000\\text{ L}$)*.\n' +
        'b) Combien de temps (exprimé en heures et minutes) faut-il pour remplir un bassin de capacité $2{,}25\\text{ m}^3$ ?\n\n' +
        '3. **Masse volumique :** Un lingot métallique homogène de volume $V = 250\\text{ cm}^3$ a une masse $m = 2{,}225\\text{ kg}$.\n' +
        'Calculer sa masse volumique $\\rho = \\dfrac{m}{V}$ en $\\text{g/cm}^3$, puis en $\\text{kg/m}^3$. Ce lingot peut-il être en cuivre ($\\rho_{\\text{Cu}} = 8{,}9\\text{ g/cm}^3$) ou en argent ($\\rho_{\\text{Ag}} = 10{,}5\\text{ g/cm}^3$) ?',
      hints: [
        'Pour convertir des $\\text{km/h}$ en $\\text{m/s}$, on divise par $3{,}6$ (car $1\\text{ km} = 1\\,000\\text{ m}$ et $1\\text{ h} = 3\\,600\\text{ s}$, d’où $\\dfrac{1\\,000}{3\\,600} = \\dfrac{1}{3{,}6}$) ; dans l’autre sens, on multiplie par $3{,}6$.',
        'Pour la masse volumique en $\\text{g/cm}^3$, convertir d’abord la masse en grammes ; puis pour passer en $\\text{kg/m}^3$, retenir que $1\\text{ g/cm}^3 = 1\\,000\\text{ kg/m}^3$ (car $1\\text{ m}^3 = 10^6\\text{ cm}^3$ et $1\\text{ kg} = 10^3\\text{ g}$).'
      ],
      solution:
        '**1. Conversions de vitesses**\n\n' +
        'a) En $1\\text{ h} = 3\\,600\\text{ s}$, le guépard parcourt $108\\text{ km} = 108\\,000\\text{ m}$ :\n' +
        '$$\n' +
        'v = \\frac{108\\,000\\text{ m}}{3\\,600\\text{ s}} = \\frac{108}{3{,}6} = 30\\text{ m/s}.\n' +
        '$$\n' +
        'b) En $1\\text{ s}$, le sprinter parcourt $10{,}5\\text{ m}$, donc en $1\\text{ h} = 3\\,600\\text{ s}$ il parcourt $10{,}5 \\times 3\\,600 = 37\\,800\\text{ m} = 37{,}8\\text{ km}$ :\n' +
        '$$\n' +
        'v = 10{,}5 \\times 3{,}6 = 37{,}8\\text{ km/h}.\n' +
        '$$\n\n' +
        '**2. Débit et durée de remplissage**\n\n' +
        'a) En $1\\text{ h} = 60\\text{ min}$, la pompe débite :\n' +
        '$$\n' +
        '15 \\times 60 = 900\\text{ L/h} = \\frac{900}{1\\,000}\\text{ m}^3\\text{/h} = 0{,}9\\text{ m}^3\\text{/h}.\n' +
        '$$\n' +
        'b) La durée $t$ nécessaire pour remplir $2{,}25\\text{ m}^3$ vaut :\n' +
        '$$\n' +
        't = \\frac{V}{D} = \\frac{2{,}25}{0{,}9} = 2{,}5\\text{ h}.\n' +
        '$$\n' +
        'Attention : $0{,}5\\text{ h} = 0{,}5 \\times 60 = 30\\text{ min}$ (et non $50\\text{ min}$ !). Il faut donc **$2\\text{ h }30\\text{ min}$**.\n\n' +
        '**3. Masse volumique et identification du métal**\n\n' +
        'Convertissons la masse en grammes : $m = 2{,}225\\text{ kg} = 2\\,225\\text{ g}$. Alors :\n' +
        '$$\n' +
        '\\rho = \\frac{m}{V} = \\frac{2\\,225\\text{ g}}{250\\text{ cm}^3} = 8{,}9\\text{ g/cm}^3.\n' +
        '$$\n' +
        'Puisque $1\\text{ m}^3 = 1\\,000\\,000\\text{ cm}^3$, un mètre cube de ce métal a une masse de $8{,}9 \\times 10^6\\text{ g} = 8\\,900\\text{ kg}$, donc :\n' +
        '$$\n' +
        '\\rho = 8\\,900\\text{ kg/m}^3.\n' +
        '$$\n' +
        'Cette valeur correspond exactement à la masse volumique du **cuivre** ($8{,}9\\text{ g/cm}^3$).',
      agregNote:
        'Savoir jongler avec les unités composées ($\\text{km/h} \\leftrightarrow \\text{m/s}$, $\\text{L/min} \\leftrightarrow \\text{m}^3\\text{/h}$, $\\text{g/cm}^3 \\leftrightarrow \\text{kg/m}^3$) rapporte des points faciles aussi bien en mathématiques qu’en physique-chimie au Brevet. Et ne tombez jamais dans le piège sexagésimal : $2{,}5\\text{ h} = 2\\text{ h }30\\text{ min}$, pas $2\\text{ h }50\\text{ min}$ !'
    },
    {
      id: 'ex-4e-6-3',
      level: '4e',
      chapterId: '4e-6',
      title: 'Statistiques sur tableau d’effectifs (médiane paire/impaire) et probabilités',
      difficulty: 2,
      duration: '18 min',
      tags: ['Statistiques', 'Médiane', 'Moyenne', 'Probabilités'],
      statement:
        'On a interrogé les élèves d’une classe de 4e sur le nombre de livres qu’ils ont lus depuis la rentrée. Les résultats sont regroupés dans le tableau ci-dessous :\n\n' +
        '| Nombre de livres lus | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $7$ |\n' +
        '| --- | --- | --- | --- | --- | --- | --- | --- |\n' +
        '| Effectif (nombre d’élèves) | $2$ | $4$ | $6$ | $5$ | $4$ | $2$ | $2$ |\n\n' +
        '1. Calculer l’effectif total $N$ de cette classe, puis la moyenne exacte du nombre de livres lus par élève.\n\n' +
        '2. Compléter le tableau par la ligne des **effectifs cumulés croissants (ECC)**, puis déterminer la médiane de cette série statistique. Donner une interprétation concrète de cette médiane.\n\n' +
        '3. Un nouvel élève rejoint la classe en cours d’année : il a lu $1$ livre depuis la rentrée.\n' +
        'Déterminer le nouvel effectif total $N\'$ (désormais pair) et recalculer la nouvelle médiane.\n\n' +
        '4. On revient à la classe initiale de $25$ élèves et l’on choisit un élève au hasard (situation d’équiprobabilité). Calculer, sous forme de fraction irréductible puis en pourcentage, la probabilité de chacun des événements :\n' +
        '- $A$ : « L’élève choisi a lu exactement $2$ livres » ;\n' +
        '- $B$ : « L’élève choisi a lu au moins $4$ livres » ;\n' +
        '- $\\overline{B}$ : l’événement contraire de $B$ (préciser sa signification par une phrase).',
      hints: [
        'Pour la moyenne pondérée, diviser la somme des produits $(\\text{valeur} \\times \\text{effectif})$ par l’effectif total $N$ (et surtout pas par le nombre $7$ de colonnes !).',
        'Pour la médiane : si $N = 25$ (impair), c’est la $\\dfrac{25 + 1}{2} = 13^{\\text{e}}$ valeur ordonnée ; si $N\' = 26$ (pair), c’est la demi-somme des $13^{\\text{e}}$ et $14^{\\text{e}}$ valeurs ordonnées.'
      ],
      solution:
        '**1. Effectif total et moyenne pondérée**\n\n' +
        'L’effectif total vaut :\n' +
        '$$\n' +
        'N = 2 + 4 + 6 + 5 + 4 + 2 + 2 = 25\\text{ élèves}.\n' +
        '$$\n' +
        'La moyenne pondérée du nombre de livres lus est :\n' +
        '$$\n' +
        '\\bar{x} = \\frac{0 \\times 2 + 1 \\times 4 + 2 \\times 6 + 3 \\times 5 + 4 \\times 4 + 5 \\times 2 + 7 \\times 2}{25} = \\frac{0 + 4 + 12 + 15 + 16 + 10 + 14}{25} = \\frac{71}{25} = 2{,}84.\n' +
        '$$\n' +
        'Les élèves ont lu en moyenne **$2{,}84$ livres**.\n\n' +
        '**2. Effectifs cumulés croissants et médiane ($N = 25$ impair)**\n\n' +
        '| Nombre de livres lus | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ | $7$ |\n' +
        '| --- | --- | --- | --- | --- | --- | --- | --- |\n' +
        '| Effectif | $2$ | $4$ | $6$ | $5$ | $4$ | $2$ | $2$ |\n' +
        '| Effectif cumulé croissant (ECC) | $2$ | $6$ | $12$ | $17$ | $21$ | $23$ | $25$ |\n\n' +
        'Comme l’effectif total $N = 25$ est impair ($25 = 2 \\times 12 + 1$), la médiane est la **$13^{\\text{e}}$ valeur** de la série rangée par ordre croissant.\n' +
        'D’après la ligne des ECC, les valeurs de rangs $1$ à $12$ sont inférieures ou égales à $2$, et les valeurs de rangs $13$ à $17$ sont toutes égales à $3$.\n' +
        'La médiane est donc **$\\text{Me} = 3$ livres** : au moins la moitié des élèves de la classe a lu $3$ livres ou moins (et au moins la moitié a lu $3$ livres ou plus).\n\n' +
        '**3. Nouvelle médiane avec l’arrivée du $26^{\\text{e}}$ élève ($N\' = 26$ pair)**\n\n' +
        'L’effectif de la valeur $1$ passe de $4$ à $5$, et l’effectif total devient $N\' = 26$ (pair). Les nouveaux ECC sont :\n' +
        '$2 \\;\\to\\; 7 \\;\\to\\; 13 \\;\\to\\; 18 \\;\\to\\; 22 \\;\\to\\; 24 \\;\\to\\; 26$.\n' +
        'La médiane est la demi-somme de la $13^{\\text{e}}$ valeur (qui vaut désormais $2$) et de la $14^{\\text{e}}$ valeur (qui vaut $3$) :\n' +
        '$$\n' +
        '\\text{Me}\' = \\frac{2 + 3}{2} = 2{,}5\\text{ livres}.\n' +
        '$$\n\n' +
        '**4. Calculs de probabilités (sur $N = 25$ élèves)**\n\n' +
        '- $P(A) = \\dfrac{6}{25} = 0{,}24 = 24\\,\\%$.\n' +
        '- « Au moins $4$ livres » signifie $4$, $5$ ou $7$ livres, soit $4 + 2 + 2 = 8$ élèves :\n' +
        '$$\n' +
        'P(B) = \\frac{8}{25} = 0{,}32 = 32\\,\\%.\n' +
        '$$\n' +
        '- L’événement contraire $\\overline{B}$ signifie : **« L’élève choisi a lu au plus $3$ livres »** (strictement moins de $4$ livres). Sa probabilité vaut :\n' +
        '$$\n' +
        'P(\\overline{B}) = 1 - P(B) = 1 - \\frac{8}{25} = \\frac{17}{25} = 0{,}68 = 68\\,\\%.\n' +
        '$$',
      agregNote:
        'Au Brevet, l’erreur la plus coûteuse sur les tableaux statistiques consiste à confondre la **valeur** ($3$ livres) et son **rang** ($13^{\\text{e}}$ élève), ou à oublier la ligne des effectifs cumulés croissants ! Retenez aussi que le contraire de « au moins $4$ » ($\\ge 4$) est « au plus $3$ » ($\\le 3$), jamais « au plus $4$ ».'
    },
    {
      id: 'ex-4e-6-4',
      level: '4e',
      chapterId: '4e-6',
      title: 'Volume d’une pyramide régulière (hauteur par Pythagore) et d’un cône',
      difficulty: 3,
      duration: '20 min',
      tags: ['Pyramide', 'Cône', 'Pythagore', 'Volumes'],
      statement:
        '**1. Pyramide régulière à base carrée :**\n' +
        'On considère une pyramide régulière $SABCD$ dont la base est un carré $ABCD$ de côté $12\\text{ cm}$ et de centre $O$. La hauteur $[SO]$ est perpendiculaire à la base $ABCD$, et chaque arête latérale mesure $SA = SB = SC = SD = 11\\text{ cm}$.\n' +
        'a) Dans le triangle $ABC$ rectangle en $B$, calculer la valeur exacte de $AC^2$, puis justifier que $OA^2 = 72$.\n' +
        'b) Dans le triangle $SOA$ rectangle en $O$, calculer la hauteur exacte $SO$ de la pyramide.\n' +
        'c) En déduire le volume exact $\\mathcal{V}_1$ de la pyramide $SABCD$ en $\\text{cm}^3$.\n\n' +
        '**2. Cône de révolution :**\n' +
        'Un cône de révolution a pour rayon de base $R = 5\\text{ cm}$ et pour génératrice $g = 13\\text{ cm}$.\n' +
        'a) Calculer la hauteur exacte $h$ de ce cône à l’aide du théorème de Pythagore.\n' +
        'b) Calculer le volume exact $\\mathcal{V}_2$ de ce cône (en fonction de $\\pi$), puis son arrondi au $\\text{cm}^3$ près *(avec $\\pi \\approx 3{,}1416$)*.\n\n' +
        '**3. Comparaison :** Lequel des deux solides possède le plus grand volume ?',
      hints: [
        'Pour la question 1a, comme $O$ est le milieu de la diagonale $[AC]$, on a $OA = \\dfrac{AC}{2}$, donc en élevant au carré : $OA^2 = \\dfrac{AC^2}{4}$ (attention : divisé par $4$, pas par $2$ !).',
        'Rappeler la formule commune à tous les solides « pointus » (pyramides et cônes) : $\\mathcal{V} = \\dfrac{1}{3} \\times \\mathcal{A}_{\\text{base}} \\times \\text{hauteur}$.'
      ],
      solution:
        '**1. Pyramide régulière $SABCD$**\n\n' +
        'a) La base $ABCD$ est un carré de côté $12\\text{ cm}$, donc le triangle $ABC$ est rectangle en $B$ :\n' +
        '$$\n' +
        'AC^2 = AB^2 + BC^2 = 12^2 + 12^2 = 144 + 144 = 288.\n' +
        '$$\n' +
        'Le centre $O$ du carré est le milieu de la diagonale $[AC]$, donc $OA = \\dfrac{AC}{2}$, ce qui donne au carré :\n' +
        '$$\n' +
        'OA^2 = \\left(\\frac{AC}{2}\\right)^2 = \\frac{AC^2}{4} = \\frac{288}{4} = 72.\n' +
        '$$\n\n' +
        'b) La pyramide étant régulière, la hauteur $[SO]$ est perpendiculaire à la base, donc le triangle $SOA$ est rectangle en $O$, d’hypoténuse $[SA]$. D’après le théorème de Pythagore :\n' +
        '$$\n' +
        'SO^2 = SA^2 - OA^2 = 11^2 - 72 = 121 - 72 = 49.\n' +
        '$$\n' +
        'Comme $SO > 0$, on obtient exactement **$SO = \\sqrt{49} = 7\\text{ cm}$**.\n\n' +
        'c) L’aire de la base carrée est $\\mathcal{A}_{ABCD} = 12^2 = 144\\text{ cm}^2$. Le volume de la pyramide vaut :\n' +
        '$$\n' +
        '\\mathcal{V}_1 = \\frac{1}{3} \\times \\mathcal{A}_{ABCD} \\times SO = \\frac{1}{3} \\times 144 \\times 7 = 48 \\times 7 = 336\\text{ cm}^3.\n' +
        '$$\n\n' +
        '**2. Cône de révolution**\n\n' +
        'a) La hauteur $h$, le rayon de base $R = 5\\text{ cm}$ et la génératrice $g = 13\\text{ cm}$ forment un triangle rectangle dont la génératrice est l’hypoténuse. D’après le théorème de Pythagore :\n' +
        '$$\n' +
        'h^2 = g^2 - R^2 = 13^2 - 5^2 = 169 - 25 = 144 \\implies h = \\sqrt{144} = 12\\text{ cm}.\n' +
        '$$\n\n' +
        'b) Le volume exact du cône vaut :\n' +
        '$$\n' +
        '\\mathcal{V}_2 = \\frac{1}{3} \\times \\pi \\times R^2 \\times h = \\frac{1}{3} \\times \\pi \\times 5^2 \\times 12 = 100\\pi\\text{ cm}^3.\n' +
        '$$\n' +
        'En valeur approchée : $\\mathcal{V}_2 \\approx 100 \\times 3{,}1416 = 314{,}16 \\approx \\mathbf{314\\text{ cm}^3}$.\n\n' +
        '**3. Comparaison des volumes**\n\n' +
        'On a $\\mathcal{V}_1 = 336\\text{ cm}^3 > \\mathcal{V}_2 \\approx 314\\text{ cm}^3$ : c’est donc la **pyramide régulière** qui possède le plus grand volume.',
      agregNote:
        'Deux pièges classiques de géométrie dans l’espace sont ici désamorcés : (1) confondre l’arête latérale $SA$ ou la génératrice $g$ avec la **hauteur** du solide ; (2) oublier le facteur $\\dfrac{1}{3}$ dans la formule du volume d’une pyramide ou d’un cône !'
    },

    // =========================================================================
    // TROISIÈME — PARTIE A (3e-1 à 3e-4) — 16 nouveaux exercices
    // =========================================================================

    // -------------------------------------------------------------------------
    // 3e-1 : Arithmétique (primalité, diviseurs, PPCM, divisibilité)
    // -------------------------------------------------------------------------
    {
      id: 'ex-3e-1-3',
      level: '3e',
      chapterId: '3e-1',
      title: 'Test de primalité : pourquoi s’arrêter à $\\sqrt{n}$ ?',
      difficulty: 1,
      duration: '12 min',
      tags: ['Arithmétique', 'Nombres premiers', 'Test de primalité'],
      statement:
        '1. **Comprendre le critère :** Supposons qu’un entier $n \\ge 2$ ne soit pas premier, c’est-à-dire qu’il s’écrive $n = a \\times b$ avec $2 \\le a \\le b$. Expliquer en deux lignes pourquoi l’on a nécessairement $a \\le \\sqrt{n}$, et pourquoi il suffit donc de tester la divisibilité de $n$ par les **nombres premiers** inférieurs ou égaux à $\\sqrt{n}$.\n\n' +
        '2. En appliquant rigoureusement ce critère (et en précisant à chaque fois tous les nombres premiers testés), déterminer si chacun des entiers suivants est premier ou composé :\n' +
        '- a) $197$\n' +
        '- b) $221$\n' +
        '- c) $251$\n\n' +
        '3. **Vigilance critique :** Un élève affirme : « $299$ n’est divisible ni par $2$, ni par $3$, ni par $5$, ni par $7$, ni par $11$, donc $299$ est premier. »\n' +
        'Cette affirmation est-elle vraie ou fausse ? Justifier précisément.',
      hints: [
        'Si l’on avait à la fois $a > \\sqrt{n}$ et $b > \\sqrt{n}$, que pourrait-on dire du produit $a \\times b$ par rapport à $n$ ? Et tout diviseur $a \\ge 2$ admet lui-même un diviseur premier $p \\le a \\le \\sqrt{n}$.',
        'Pour chaque nombre, encadrer $\\sqrt{n}$ entre deux entiers consécutifs grâce aux carrés parfaits ($13^2 = 169$, $14^2 = 196$, $15^2 = 225$, $16^2 = 256$, $17^2 = 289$, $18^2 = 324$).'
      ],
      solution:
        '**1. Justification du critère d’arrêt à $\\sqrt{n}$**\n\n' +
        'Si $n = a \\times b$ avec $2 \\le a \\le b$, alors $a^2 = a \\times a \\le a \\times b = n$, donc **$a \\le \\sqrt{n}$** *(sinon, si l’on avait $a > \\sqrt{n}$ et $b \\ge a > \\sqrt{n}$, on obtiendrait $a \\times b > (\\sqrt{n})^2 = n$, absurde !)*. De plus, comme $a \\ge 2$, $a$ possède au moins un diviseur premier $p \\le a \\le \\sqrt{n}$, qui divise aussi $n$.\n' +
        'Par contraposition, si aucun nombre premier $p \\le \\sqrt{n}$ ne divise $n$, alors **$n$ est premier**.\n\n' +
        '**2. Tests de primalité**\n\n' +
        '- **a) $197$ :** on a $14^2 = 196 < 197 < 225 = 15^2$, donc $\\sqrt{197} \\approx 14{,}04$. Les nombres premiers inférieurs ou égaux à $14$ sont $2, 3, 5, 7, 11, 13$.\n' +
        '  - $197$ est impair (non divisible par $2$) ; somme des chiffres $1 + 9 + 7 = 17$ (non divisible par $3$) ; ne finit ni par $0$ ni par $5$ (non divisible par $5$) ;\n' +
        '  - $197 = 7 \\times 28 + 1$ ; $197 = 11 \\times 17 + 10$ ; $197 = 13 \\times 15 + 2$.\n' +
        '  Aucun nombre premier $p \\le \\sqrt{197}$ ne divise $197$ : **$197$ est premier**.\n\n' +
        '- **b) $221$ :** on a $14^2 = 196 < 221 < 225 = 15^2$, donc $\\sqrt{221} \\approx 14{,}87$. On teste $2, 3, 5, 7, 11, 13$ :\n' +
        '  - $221$ n’est divisible ni par $2$, ni par $3$ ($2+2+1=5$), ni par $5$, ni par $7$ ($221 = 7 \\times 31 + 4$), ni par $11$ ($221 = 11 \\times 20 + 1$) ;\n' +
        '  - en revanche, $221 = 13 \\times 17$ !\n' +
        '  Donc **$221$ n’est pas premier** (il est composé).\n\n' +
        '- **c) $251$ :** on a $15^2 = 225 < 251 < 256 = 16^2$, donc $\\sqrt{251} \\approx 15{,}84$. Les nombres premiers $\\le 15$ sont encore $2, 3, 5, 7, 11, 13$ :\n' +
        '  - non divisible par $2$, $3$ ($2+5+1=8$), $5$ ;\n' +
        '  - $251 = 7 \\times 35 + 6$ ; $251 = 11 \\times 22 + 9$ ; $251 = 13 \\times 19 + 4$.\n' +
        '  Aucun de ces nombres premiers ne divise $251$ : **$251$ est premier**.\n\n' +
        '**3. Critique de l’affirmation sur $299$**\n\n' +
        'L’affirmation est **fausse** ! En effet, $17^2 = 289 < 299 < 324 = 18^2$, donc $\\sqrt{299} \\approx 17{,}29$ : l’élève s’est arrêté trop tôt à $11$ et a oublié de tester les nombres premiers $13$ et $17$.\n' +
        'Or **$299 = 13 \\times 23$** : $299$ est donc **composé** *(remarque astucieuse : $299 = 324 - 25 = 18^2 - 5^2 = (18 - 5)(18 + 5) = 13 \\times 23$ !)*',
      agregNote:
        'Un grand classique de 3e (et de Seconde en Python !) : s’arrêter à $11$ ne suffit que jusqu’à $13^2 - 1 = 168$. Dès $169 = 13^2$, il faut tester $13$ ; dès $289 = 17^2$, il faut tester $17$. Remarquez aussi la beauté de l’identité remarquable cachée : $221 = 15^2 - 2^2 = 13 \\times 17$ et $299 = 18^2 - 5^2 = 13 \\times 23$ !'
    },
    {
      id: 'ex-3e-1-4',
      level: '3e',
      chapterId: '3e-1',
      title: 'Liste exhaustive des diviseurs via les facteurs premiers et optimisation',
      difficulty: 2,
      duration: '15 min',
      tags: ['Arithmétique', 'Diviseurs', 'Facteurs premiers'],
      statement:
        '1. Décomposer l’entier $180$ en produit de facteurs premiers.\n\n' +
        '2. À l’aide de cette décomposition (par exemple en dressant un tableau croisé ou un arbre de choix sur les exposants), déterminer **le nombre exact** puis la **liste complète**, rangée dans l’ordre croissant, de tous les diviseurs positifs de $180$.\n\n' +
        '3. Un maraîcher souhaite aménager une parcelle potagère rectangulaire d’aire exactement égale à $180\\text{ m}^2$, dont la largeur $\\ell$ et la longueur $L$ (avec $\\ell \\le L$) sont des **nombres entiers de mètres**.\n' +
        'a) Combien de rectangles différents (non superposables) peut-il tracer ? Lister toutes les paires $(\\ell\\,;\\, L)$ possibles.\n' +
        'b) Pour minimiser le coût de la clôture, il choisit la parcelle dont le **périmètre est le plus petit possible**. Quelles sont alors ses dimensions et la longueur de clôture nécessaire ?',
      hints: [
        'Tout diviseur positif de $180 = 2^2 \\times 3^2 \\times 5^1$ s’écrit de façon unique $2^a \\times 3^b \\times 5^c$ avec $a \\in \\{0, 1, 2\\}$, $b \\in \\{0, 1, 2\\}$ et $c \\in \\{0, 1\\}$. Cela garantit de n’en oublier aucun !',
        'Pour la question 3, regrouper les diviseurs de $180$ par paires complémentaires $(\\ell\\,;\\, L)$ telles que $\\ell \\times L = 180$ et comparer les demi-périmètres $\\ell + L$.'
      ],
      solution:
        '**1. Décomposition de $180$ en facteurs premiers**\n\n' +
        '$$\n' +
        '180 = 18 \\times 10 = (2 \\times 3^2) \\times (2 \\times 5) = 2^2 \\times 3^2 \\times 5^1.\n' +
        '$$\n\n' +
        '**2. Nombre et liste exhaustive des diviseurs positifs de $180$**\n\n' +
        'Les diviseurs positifs de $180$ sont tous les nombres de la forme $2^a \\times 3^b \\times 5^c$ avec $a \\in \\{0, 1, 2\\}$ ($3$ choix), $b \\in \\{0, 1, 2\\}$ ($3$ choix) et $c \\in \\{0, 1\\}$ ($2$ choix). Il y a donc exactement :\n' +
        '$$\n' +
        '(2 + 1) \\times (2 + 1) \\times (1 + 1) = 3 \\times 3 \\times 2 = 18\\text{ diviseurs positifs}.\n' +
        '$$\n' +
        'Formons d’abord les $9$ produits $2^a \\times 3^b$ ($c = 0$), puis multiplions chacun par $5$ ($c = 1$) :\n\n' +
        '| | $2^0 = 1$ | $2^1 = 2$ | $2^2 = 4$ |\n' +
        '| --- | --- | --- | --- |\n' +
        '| $3^0 = 1$ | $1$ (et $\\times 5 : 5$) | $2$ (et $\\times 5 : 10$) | $4$ (et $\\times 5 : 20$) |\n' +
        '| $3^1 = 3$ | $3$ (et $\\times 5 : 15$) | $6$ (et $\\times 5 : 30$) | $12$ (et $\\times 5 : 60$) |\n' +
        '| $3^2 = 9$ | $9$ (et $\\times 5 : 45$) | $18$ (et $\\times 5 : 90$) | $36$ (et $\\times 5 : 180$) |\n\n' +
        'En rangeant les **$18$ diviseurs** dans l’ordre croissant :\n' +
        '$$\n' +
        '\\mathcal{D}(180) = \\{1\\,;\\, 2\\,;\\, 3\\,;\\, 4\\,;\\, 5\\,;\\, 6\\,;\\, 9\\,;\\, 10\\,;\\, 12\\,;\\, 15\\,;\\, 18\\,;\\, 20\\,;\\, 30\\,;\\, 36\\,;\\, 45\\,;\\, 60\\,;\\, 90\\,;\\, 180\\}.\n' +
        '$$\n\n' +
        '**3. Parcelles rectangulaires d’aire $180\\text{ m}^2$**\n\n' +
        'a) Les dimensions $(\\ell\\,;\\, L)$ avec $\\ell \\le L$ vérifient $\\ell \\times L = 180$. En associant les $18$ diviseurs deux par deux (les extrêmes ensemble), on obtient exactement **$9$ rectangles distincts** :\n' +
        '- $(1\\,;\\, 180)$, périmètre $362\\text{ m}$ ;\n' +
        '- $(2\\,;\\, 90)$, périmètre $184\\text{ m}$ ;\n' +
        '- $(3\\,;\\, 60)$, périmètre $126\\text{ m}$ ;\n' +
        '- $(4\\,;\\, 45)$, périmètre $98\\text{ m}$ ;\n' +
        '- $(5\\,;\\, 36)$, périmètre $82\\text{ m}$ ;\n' +
        '- $(6\\,;\\, 30)$, périmètre $72\\text{ m}$ ;\n' +
        '- $(9\\,;\\, 20)$, périmètre $58\\text{ m}$ ;\n' +
        '- $(10\\,;\\, 18)$, périmètre $56\\text{ m}$ ;\n' +
        '- $(12\\,;\\, 15)$, périmètre $54\\text{ m}$.\n\n' +
        'b) Le périmètre minimal est obtenu pour la forme la plus proche d’un carré, soit **$12\\text{ m}$ de largeur sur $15\\text{ m}$ de longueur**, pour une longueur de clôture de **$54\\text{ m}$**.',
      agregNote:
        'Toujours recompter vos diviseurs à l’aide de la formule $(e_1 + 1)(e_2 + 1)\\cdots$ : c’est un filet de sécurité infaillible pour être certain de n’en avoir manqué aucun ! Et notez le principe géométrique profond de la question 3b : à aire fixée, plus un rectangle se rapproche du carré ($\\sqrt{180} \\approx 13{,}4$), plus son périmètre est petit (conséquence directe de l’inégalité $L + \\ell \\ge 2\\sqrt{L\\ell}$).'
    },
    {
      id: 'ex-3e-1-5',
      level: '3e',
      chapterId: '3e-1',
      title: 'Problèmes de PPCM : synchronisation de trois phares et engrenages',
      difficulty: 3,
      duration: '18 min',
      tags: ['Arithmétique', 'PPCM', 'Brevet', 'Engrenages'],
      statement:
        '**1. Synchronisation de trois phares maritimes :**\n' +
        'Sur un littoral, trois phares émettent chacun un éclat lumineux à intervalle régulier :\n' +
        '- le phare A toutes les $18\\text{ secondes}$ ;\n' +
        '- le phare B toutes les $24\\text{ secondes}$ ;\n' +
        '- le phare C toutes les $40\\text{ secondes}$.\n' +
        'À exactement $22\\text{ h }00\\text{ min }00\\text{ s}$, les trois phares brillent simultanément.\n' +
        'a) Décomposer $18$, $24$ et $40$ en produits de facteurs premiers, puis déterminer au bout de combien de secondes (et de minutes) les trois phares brilleront à nouveau ensemble pour la première fois.\n' +
        'b) Combien de fois observera-t-on un éclat simultané des trois phares entre $22\\text{ h }00$ inclus et $23\\text{ h }00$ inclus ?\n\n' +
        '**2. Engrenage de deux roues dentées *(classique Brevet)* :**\n' +
        'Un mécanisme d’horlogerie comporte une petite roue $R_1$ de $28$ dents qui entraîne une grande roue $R_2$ de $42$ dents. On marque d’un trait rouge deux dents en contact au départ.\n' +
        'Quel est le nombre minimal de tours complets que doit effectuer chacune des deux roues pour que les deux dents marquées se retrouvent à nouveau en contact pour la première fois ?',
      hints: [
        'Pour obtenir le plus petit multiple commun ($\\operatorname{PPCM}$) de plusieurs entiers à partir de leurs décompositions en facteurs premiers, on prend **tous** les facteurs premiers présents, chacun affecté de son **plus grand exposant**.',
        'Attention au piège des bornes incluses dans la question 1b : entre $0$ et $60$ minutes avec un pas de $6$ minutes, il y a $10$ intervalles, donc combien d’instants ?'
      ],
      solution:
        '**1. Synchronisation des trois phares**\n\n' +
        'a) Décomposons les trois périodes en facteurs premiers :\n' +
        '- $18 = 2 \\times 3^2$ ;\n' +
        '- $24 = 2^3 \\times 3$ ;\n' +
        '- $40 = 2^3 \\times 5$.\n\n' +
        'La durée cherchée doit être le plus petit multiple commun non nul à $18$, $24$ et $40$. On prend chaque facteur premier présent ($2$, $3$ et $5$) avec son plus grand exposant :\n' +
        '$$\n' +
        '\\operatorname{PPCM}(18, 24, 40) = 2^3 \\times 3^2 \\times 5 = 8 \\times 9 \\times 5 = 360\\text{ secondes}.\n' +
        '$$\n' +
        'Or $360\\text{ s} = 6 \\times 60\\text{ s} = 6\\text{ min}$.\n' +
        'Les trois phares brilleront donc à nouveau ensemble au bout de **$360\\text{ s}$** (soit **$6\\text{ minutes}$**, à $22\\text{ h }06$).\n' +
        '*(Vérification : en $360\\text{ s}$, le phare A aura fait $20$ cycles, le phare B $15$ cycles et le phare C $9$ cycles : trois nombres entiers !)*\n\n' +
        'b) Entre $22\\text{ h }00$ et $23\\text{ h }00$, il s’écoule $60\\text{ minutes}$, soit $60 \\div 6 = 10$ intervalles de $6$ minutes. Comme les deux bornes ($22\\text{ h }00$ et $23\\text{ h }00$) sont incluses, on compte :\n' +
        '$$\n' +
        '10 + 1 = 11\\text{ éclats simultanés}\n' +
        '$$\n' +
        '*(à $22\\text{ h }00, 22\\text{ h }06, 22\\text{ h }12, \\dots, 22\\text{ h }54, 23\\text{ h }00$)*.\n\n' +
        '**2. Engrenage des deux roues dentées**\n\n' +
        'À chaque dent qui passe au point de contact, les deux roues avancent exactement du même nombre $D$ de dents. Pour que les deux dents marquées se retrouvent en contact, chaque roue doit avoir effectué un nombre entier de tours complets : $D$ doit donc être un multiple commun non nul de $28$ et $42$.\n' +
        'Décomposons :\n' +
        '$$\n' +
        '28 = 2^2 \\times 7 \\qquad \\text{et} \\qquad 42 = 2 \\times 3 \\times 7.\n' +
        '$$\n' +
        'Le plus petit nombre de dents passées au point de contact vaut :\n' +
        '$$\n' +
        '\\operatorname{PPCM}(28, 42) = 2^2 \\times 3 \\times 7 = 84\\text{ dents}.\n' +
        '$$\n' +
        'On en déduit le nombre de tours complets effectués par chaque roue :\n' +
        '- roue $R_1$ ($28$ dents) : $84 \\div 28 = \\mathbf{3\\text{ tours}}$ ;\n' +
        '- roue $R_2$ ($42$ dents) : $84 \\div 42 = \\mathbf{2\\text{ tours}}$.',
      agregNote:
        'Le problème des engrenages est un incontournable des sujets officiels du DNB ! Notez que la petite roue fait toujours **plus** de tours que la grande roue, et que le rapport du nombre de tours ($3 / 2$) est exactement l’inverse du rapport du nombre de dents ($28 / 42 = 2 / 3$).'
    },
    {
      id: 'ex-3e-1-6',
      level: '3e',
      chapterId: '3e-1',
      title: 'Défi : divisibilité des produits d’entiers consécutifs et de $n^5 - n$',
      difficulty: 4,
      duration: '25 min',
      tags: ['Arithmétique', 'Divisibilité', 'Démonstration', 'Défi Majorant'],
      statement:
        'Dans tout cet exercice, $n$ désigne un entier naturel.\n\n' +
        '1. **Produit de trois entiers consécutifs :** On pose $P_3(n) = n(n + 1)(n + 2)$.\n' +
        'En raisonnant par disjonction de cas sur le reste de la division euclidienne de $n$ par $2$, puis par $3$, démontrer rigoureusement que $P_3(n)$ est toujours divisible par $6$.\n\n' +
        '2. **Produit de quatre entiers consécutifs :** On pose $P_4(n) = n(n + 1)(n + 2)(n + 3)$.\n' +
        'a) Justifier que parmi quatre entiers consécutifs, il y a exactement deux entiers pairs, et que l’un de ces deux entiers pairs est nécessairement multiple de $4$. En déduire que $P_4(n)$ est divisible par $8$.\n' +
        'b) En déduire que $P_4(n)$ est toujours un multiple de $24$.\n\n' +
        '3. **Cas d’un entier impair :** Démontrer que si $n$ est un entier **impair**, alors $n(n^2 - 1)$ est toujours un multiple de $24$.\n\n' +
        '4. *(Passerelle Lycée)* Vérifier que $n^5 - n = (n - 1)n(n + 1)(n^2 + 1)$, puis démontrer que pour tout entier naturel $n \\ge 1$, le nombre $n^5 - n$ est toujours divisible par $30$.',
      hints: [
        'Pour la question 1, écrire la division euclidienne de $n$ par $3$ : $n = 3q$, $n = 3q + 1$ ou $n = 3q + 2$, et repérer quel facteur parmi $n$, $n + 1$, $n + 2$ est multiple de $3$ dans chaque cas !',
        'Pour la question 4, la divisibilité par $6$ vient directement du facteur $(n - 1)n(n + 1)$ ; pour la divisibilité par $5$, discuter les $5$ restes possibles de $n$ dans la division par $5$ ($5q$, $5q + 1$, $5q + 2$, $5q + 3$, $5q + 4$) !'
      ],
      solution:
        '**1. Divisibilité de $P_3(n) = n(n + 1)(n + 2)$ par $6$**\n\n' +
        '- *Divisibilité par $2$ :* dans la division euclidienne par $2$, soit $n = 2q$ (et $n$ est multiple de $2$), soit $n = 2q + 1$ (alors $n + 1 = 2(q + 1)$ est multiple de $2$). Dans tous les cas, $P_3(n)$ est divisible par $2$.\n' +
        '- *Divisibilité par $3$ :* dans la division euclidienne par $3$, trois cas sont possibles :\n' +
        '  - si $n = 3q$, alors $n$ est multiple de $3$ ;\n' +
        '  - si $n = 3q + 1$, alors $n + 2 = 3q + 3 = 3(q + 1)$ est multiple de $3$ ;\n' +
        '  - si $n = 3q + 2$, alors $n + 1 = 3q + 3 = 3(q + 1)$ est multiple de $3$.\n' +
        '  Dans tous les cas, $P_3(n)$ est divisible par $3$.\n\n' +
        'Puisque $2$ et $3$ sont premiers entre eux (n’ont aucun diviseur commun autre que $1$), tout entier multiple à la fois de $2$ et de $3$ est **multiple de $2 \\times 3 = 6$**.\n\n' +
        '**2. Divisibilité de $P_4(n) = n(n + 1)(n + 2)(n + 3)$ par $24$**\n\n' +
        'a) Quatre entiers consécutifs alternent pair et impair : il y a donc exactement deux entiers pairs consécutifs, de la forme $2k$ et $2k + 2 = 2(k + 1)$. Leur produit vaut $4k(k + 1)$. Or parmi les deux entiers consécutifs $k$ et $k + 1$, l’un est pair, donc $k(k + 1)$ est pair (autrement dit, l’un des deux pairs $2k$ ou $2k + 2$ est multiple de $4$). Le produit de ces deux facteurs pairs est donc multiple de $2 \\times 4 = 8$, et par suite **$P_4(n)$ est divisible par $8$**.\n\n' +
        'b) Par ailleurs, $P_4(n) = P_3(n) \\times (n + 3)$ contient trois entiers consécutifs, donc $P_4(n)$ est aussi **divisible par $3$**. Comme $8 = 2^3$ et $3$ n’ont aucun facteur premier commun, $P_4(n)$ est nécessairement **multiple de $8 \\times 3 = 24$**.\n\n' +
        '**3. Cas de $n(n^2 - 1)$ pour $n$ impair**\n\n' +
        'Écrivons $n$ impair sous la forme $n = 2k + 1$ ($k \\in \\mathbb{N}$). Alors :\n' +
        '$$\n' +
        'n(n^2 - 1) = (n - 1)n(n + 1) = 2k \\cdot (2k + 1) \\cdot (2k + 2) = 4k(k + 1)(2k + 1).\n' +
        '$$\n' +
        '- Comme $k(k + 1)$ est pair, $4k(k + 1)$ est multiple de $8$, donc $n(n^2 - 1)$ est **multiple de $8$**.\n' +
        '- De plus, $(n - 1)n(n + 1)$ est le produit de trois entiers consécutifs, donc il est **multiple de $3$**.\n' +
        'Comme $8$ et $3$ sont premiers entre eux, **$n(n^2 - 1)$ est multiple de $24$**.\n\n' +
        '**4. Divisibilité de $n^5 - n$ par $30$**\n\n' +
        'Factorisons à l’aide de l’identité $a^2 - b^2$ appliquée deux fois :\n' +
        '$$\n' +
        'n^5 - n = n(n^4 - 1) = n(n^2 - 1)(n^2 + 1) = (n - 1)n(n + 1)(n^2 + 1).\n' +
        '$$\n' +
        '- **Divisibilité par $6$ :** le produit $(n - 1)n(n + 1)$ de trois entiers consécutifs est divisible par $6$ d’après la question 1.\n' +
        '- **Divisibilité par $5$ :** discutons selon le reste de la division euclidienne de $n$ par $5$ :\n' +
        '  - si $n = 5q$, le facteur $n$ est multiple de $5$ ;\n' +
        '  - si $n = 5q + 1$, le facteur $n - 1 = 5q$ est multiple de $5$ ;\n' +
        '  - si $n = 5q + 4$, le facteur $n + 1 = 5(q + 1)$ est multiple de $5$ ;\n' +
        '  - si $n = 5q + 2$, alors $n^2 + 1 = (25q^2 + 20q + 4) + 1 = 5(5q^2 + 4q + 1)$ est multiple de $5$ ;\n' +
        '  - si $n = 5q + 3$, alors $n^2 + 1 = (25q^2 + 30q + 9) + 1 = 5(5q^2 + 6q + 2)$ est multiple de $5$.\n\n' +
        'Dans les cinq cas, $n^5 - n$ est divisible par $5$. Puisque $6 = 2 \\times 3$ et $5$ n’ont aucun facteur premier commun, **$n^5 - n$ est toujours divisible par $6 \\times 5 = 30$** *(ce qui entraîne en particulier que $n^5$ et $n$ ont toujours le même chiffre des unités !)*',
      agregNote:
        'Vous venez de redémontrer par des moyens purement élémentaires le cas $p = 5$ du **petit théorème de Fermat** ($n^5 \\equiv n \\pmod{5}$) ainsi que le fait que le produit de $k$ entiers consécutifs est toujours divisible par $k! = 1 \\times 2 \\times \\dots \\times k$ ($3! = 6$, $4! = 24$). Un joyau d’arithmétique !'
    },

    // -------------------------------------------------------------------------
    // 3e-2 : Calcul littéral, identités remarquables, équations produit & x^2=a
    // -------------------------------------------------------------------------
    {
      id: 'ex-3e-2-3',
      level: '3e',
      chapterId: '3e-2',
      title: 'Calcul mental rapide grâce aux identités remarquables',
      difficulty: 1,
      duration: '12 min',
      tags: ['Identités remarquables', 'Calcul mental', 'Calcul littéral'],
      statement:
        '1. Sans poser de multiplication ni utiliser la calculatrice, calculer la valeur exacte de chacun des nombres suivants en faisant apparaître explicitement l’identité remarquable utilisée :\n' +
        '- $A = 99^2$\n' +
        '- $B = 105^2$\n' +
        '- $C = 103 \\times 97$\n' +
        '- $D = 52^2 - 48^2$\n' +
        '- $E = 20{,}1^2 - 19{,}9^2$\n\n' +
        '2. **Secret du carré des entiers se terminant par $5$ :**\n' +
        'Tout entier naturel se terminant par le chiffre $5$ peut s’écrire $10d + 5$, où $d$ désigne son nombre de dizaines (par exemple $65 = 10 \\times 6 + 5$).\n' +
        'a) Développer $(10d + 5)^2$ et montrer qu’on peut l’écrire $100\\,d(d + 1) + 25$.\n' +
        'b) En déduire une règle mentale instantanée pour calculer $65^2$ et $115^2$.',
      hints: [
        'Décomposer chaque nombre autour d’une puissance de $10$ ou d’un multiple rond : $99 = 100 - 1$, $105 = 100 + 5$, et $103 \\times 97 = (100 + 3)(100 - 3)$ !',
        'Pour $D$ et $E$, ne surtout pas calculer les carrés séparément : reconnaître la différence de deux carrés $a^2 - b^2 = (a - b)(a + b)$ !'
      ],
      solution:
        '**1. Calculs mentaux par identités remarquables**\n\n' +
        '- **$A = 99^2$ :** on utilise $(a - b)^2 = a^2 - 2ab + b^2$ avec $a = 100$ et $b = 1$ :\n' +
        '$$\n' +
        'A = (100 - 1)^2 = 100^2 - 2 \\times 100 \\times 1 + 1^2 = 10\\,000 - 200 + 1 = 9\\,801.\n' +
        '$$\n\n' +
        '- **$B = 105^2$ :** on utilise $(a + b)^2 = a^2 + 2ab + b^2$ :\n' +
        '$$\n' +
        'B = (100 + 5)^2 = 100^2 + 2 \\times 100 \\times 5 + 5^2 = 10\\,000 + 1\\,000 + 25 = 11\\,025.\n' +
        '$$\n\n' +
        '- **$C = 103 \\times 97$ :** on utilise $(a + b)(a - b) = a^2 - b^2$ :\n' +
        '$$\n' +
        'C = (100 + 3)(100 - 3) = 100^2 - 3^2 = 10\\,000 - 9 = 9\\,991.\n' +
        '$$\n\n' +
        '- **$D = 52^2 - 48^2$ :** on factorise $a^2 - b^2 = (a - b)(a + b)$ :\n' +
        '$$\n' +
        'D = (52 - 48)(52 + 48) = 4 \\times 100 = 400.\n' +
        '$$\n\n' +
        '- **$E = 20{,}1^2 - 19{,}9^2$ :** même identité remarquable :\n' +
        '$$\n' +
        'E = (20{,}1 - 19{,}9)(20{,}1 + 19{,}9) = 0{,}2 \\times 40 = 8.\n' +
        '$$\n\n' +
        '**2. Carré d’un entier se terminant par $5$**\n\n' +
        'a) Développons à l’aide de $(a + b)^2 = a^2 + 2ab + b^2$ :\n' +
        '$$\n' +
        '(10d + 5)^2 = (10d)^2 + 2 \\times 10d \\times 5 + 5^2 = 100d^2 + 100d + 25 = 100\\,d(d + 1) + 25.\n' +
        '$$\n' +
        'b) *Règle mentale :* pour élever au carré un nombre finissant par $5$, on multiplie son nombre de dizaines $d$ par le suivant $d + 1$, puis on accole les chiffres `25` à droite !\n' +
        '- Pour $65^2$ ($d = 6$) : $6 \\times 7 = 42$, donc **$65^2 = 4\\,225$**.\n' +
        '- Pour $115^2$ ($d = 11$) : $11 \\times 12 = 132$, donc **$115^2 = 13\\,225$**.',
      agregNote:
        'L’erreur classique sur $99^2$ ou $105^2$ est d’oublier le **double produit** $2ab$ (en écrivant à tort $(100 + 5)^2 = 10\\,000 + 25$ !). Vérifiez toujours votre résultat avec un ordre de grandeur : $105^2$ dépasse $100 \\times 110 = 11\\,000$.'
    },
    {
      id: 'ex-3e-2-4',
      level: '3e',
      chapterId: '3e-2',
      title: 'Factorisations en deux temps : facteur commun puis identité $a^2 - b^2$',
      difficulty: 2,
      duration: '16 min',
      tags: ['Factorisation', 'Identités remarquables', 'Calcul littéral'],
      statement:
        'Factoriser le plus complètement possible chacune des expressions suivantes (le résultat final doit être un produit de facteurs du premier degré) :\n\n' +
        '1. $A(x) = 3x^2 - 27$\n\n' +
        '2. $B(x) = 5x^3 - 20x$\n\n' +
        '3. $C(x) = 16x^2 - 25$\n\n' +
        '4. $D(x) = (x^2 - 1) + (x + 1)(2x - 5)$\n\n' +
        '5. $E(x) = (4x^2 - 9) - (2x + 3)(x - 4)$',
      hints: [
        'Pour $A(x)$ et $B(x)$, commencer toujours par chercher un **facteur commun** ($3$ puis $5x$) : c’est après cette première étape qu’apparaît la différence de deux carrés $a^2 - b^2$ !',
        'Pour $D(x)$ et $E(x)$, il n’y a pas de facteur commun visible immédiatement : factoriser d’abord la première parenthèse à l’aide de $a^2 - b^2$ pour faire surgir le facteur commun caché !'
      ],
      solution:
        '**1. Factorisation de $A(x) = 3x^2 - 27$**\n\n' +
        'On met d’abord $3$ en facteur, puis on reconnaît $x^2 - 3^2$ :\n' +
        '$$\n' +
        'A(x) = 3(x^2 - 9) = 3(x^2 - 3^2) = 3(x - 3)(x + 3).\n' +
        '$$\n\n' +
        '**2. Factorisation de $B(x) = 5x^3 - 20x$**\n\n' +
        'On met $5x$ en facteur, puis on factorise $x^2 - 4 = x^2 - 2^2$ :\n' +
        '$$\n' +
        'B(x) = 5x(x^2 - 4) = 5x(x - 2)(x + 2).\n' +
        '$$\n\n' +
        '**3. Factorisation de $C(x) = 16x^2 - 25$**\n\n' +
        'Attention : $16x^2 = (4x)^2$ (ne pas oublier de prendre la racine carrée de $16$ !) :\n' +
        '$$\n' +
        'C(x) = (4x)^2 - 5^2 = (4x - 5)(4x + 5).\n' +
        '$$\n\n' +
        '**4. Factorisation de $D(x) = (x^2 - 1) + (x + 1)(2x - 5)$**\n\n' +
        'Factorisons d’abord $x^2 - 1 = (x - 1)(x + 1)$ pour faire apparaître le facteur commun $(x + 1)$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'D(x) &= (x - 1)(x + 1) + (x + 1)(2x - 5) \\\\\n' +
        '&= (x + 1)\\bigl[(x - 1) + (2x - 5)\\bigr] \\\\\n' +
        '&= (x + 1)(3x - 6) \\\\\n' +
        '&= 3(x + 1)(x - 2).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '*(Vérification en $x = 0$ : $(-1) + (1)(-5) = -6$ et $3(1)(-2) = -6$.)*\n\n' +
        '**5. Factorisation de $E(x) = (4x^2 - 9) - (2x + 3)(x - 4)$**\n\n' +
        'Remarquons que $4x^2 - 9 = (2x)^2 - 3^2 = (2x - 3)(2x + 3)$, ce qui révèle le facteur commun $(2x + 3)$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'E(x) &= (2x - 3)(2x + 3) - (2x + 3)(x - 4) \\\\\n' +
        '&= (2x + 3)\\bigl[(2x - 3) - (x - 4)\\bigr] \\\\\n' +
        '&= (2x + 3)(2x - 3 - x + 4) \\\\\n' +
        '&= (2x + 3)(x + 1).\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        '*(Vérification en $x = 0$ : $(-9) - (3)(-4) = -9 + 12 = 3$ et $(3)(1) = 3$.)*',
      agregNote:
        'Retenez la hiérarchie absolue de la factorisation (valable jusqu’en Terminale !) : (1) chercher d’abord un facteur commun évident ; (2) sinon, reconnaître une identité remarquable ($a^2 - b^2$) sur l’ensemble ou sur une sous-expression pour faire apparaître un facteur commun caché ; (3) vérifier enfin si aucun des facteurs obtenus ne se refactorise (comme $3x - 6 = 3(x - 2)$ dans $D(x)$).'
    },
    {
      id: 'ex-3e-2-5',
      level: '3e',
      chapterId: '3e-2',
      title: 'Équations produit nul et équations $x^2 = a$ (tous les cas, y compris $a < 0$)',
      difficulty: 3,
      duration: '18 min',
      tags: ['Équations produit nul', 'Équation $x^2 = a$', 'Brevet'],
      statement:
        'Résoudre dans $\\mathbb{R}$ chacune des sept équations suivantes en rédigeant soigneusement chaque étape et en donnant les valeurs exactes des solutions :\n\n' +
        '1. $(E_1) : (3x + 5)(4 - 2x) = 0$\n' +
        '2. $(E_2) : 4x^2 - 12x = 0$\n' +
        '3. $(E_3) : (x - 4)^2 = 25$\n' +
        '4. $(E_4) : 2x^2 - 14 = 0$\n' +
        '5. $(E_5) : 5x^2 + 20 = 0$\n' +
        '6. $(E_6) : (2x + 1)^2 + 3 = 0$\n' +
        '7. $(E_7) : 9x^2 - 6x + 1 = 0$',
      hints: [
        'Pour $(E_2)$, ne **jamais diviser par $x$** (on perdrait la solution $x = 0$ !) : factoriser par $4x$ pour obtenir une équation produit nul.',
        'Pour $(E_5)$ et $(E_6)$, isoler le carré et se souvenir qu’un carré de nombre réel est toujours positif ou nul ! Pour $(E_7)$, reconnaître le développement d’un carré parfait $(a - b)^2$.'
      ],
      solution:
        '- **$(E_1) : (3x + 5)(4 - 2x) = 0$**\n' +
        'Un produit de facteurs est nul si et seulement si l’un au moins des facteurs est nul :\n' +
        '$$\n' +
        '3x + 5 = 0 \\quad \\text{ou} \\quad 4 - 2x = 0 \\iff x = -\\frac{5}{3} \\quad \\text{ou} \\quad x = 2.\n' +
        '$$\n' +
        'Ensemble des solutions : $\\mathcal{S}_1 = \\left\\{-\\dfrac{5}{3}\\,;\\, 2\\right\\}$.\n\n' +
        '- **$(E_2) : 4x^2 - 12x = 0$**\n' +
        'Factorisons le membre de gauche par $4x$ :\n' +
        '$$\n' +
        '4x(x - 3) = 0 \\iff 4x = 0 \\quad \\text{ou} \\quad x - 3 = 0 \\iff x = 0 \\quad \\text{ou} \\quad x = 3.\n' +
        '$$\n' +
        'Ensemble des solutions : $\\mathcal{S}_2 = \\{0\\,;\\, 3\\}$.\n\n' +
        '- **$(E_3) : (x - 4)^2 = 25$**\n' +
        'Comme $25 > 0$ et $\\sqrt{25} = 5$, on a deux cas :\n' +
        '$$\n' +
        'x - 4 = 5 \\quad \\text{ou} \\quad x - 4 = -5 \\iff x = 9 \\quad \\text{ou} \\quad x = -1.\n' +
        '$$\n' +
        '*(Variante par factorisation : $(x - 4)^2 - 5^2 = (x - 9)(x + 1) = 0$.)*\n' +
        'Ensemble des solutions : $\\mathcal{S}_3 = \\{-1\\,;\\, 9\\}$.\n\n' +
        '- **$(E_4) : 2x^2 - 14 = 0$**\n' +
        '$$\n' +
        '2x^2 = 14 \\iff x^2 = 7.\n' +
        '$$\n' +
        'Comme $7 > 0$, l’équation admet deux solutions exactes opposées : $x = \\sqrt{7}$ et $x = -\\sqrt{7}$.\n' +
        'Ensemble des solutions : $\\mathcal{S}_4 = \\{-\\sqrt{7}\\,;\\, \\sqrt{7}\\}$.\n\n' +
        '- **$(E_5) : 5x^2 + 20 = 0$**\n' +
        '$$\n' +
        '5x^2 = -20 \\iff x^2 = -4.\n' +
        '$$\n' +
        'Or, pour tout réel $x$, $x^2 \\ge 0$ alors que $-4 < 0$ : cette équation n’admet **aucune solution réelle** ($\\mathcal{S}_5 = \\varnothing$).\n\n' +
        '- **$(E_6) : (2x + 1)^2 + 3 = 0$**\n' +
        '$$\n' +
        '(2x + 1)^2 = -3.\n' +
        '$$\n' +
        'Un carré étant toujours positif ou nul, $(2x + 1)^2 \\ge 0 > -3$ : l’équation n’admet **aucune solution réelle** ($\\mathcal{S}_6 = \\varnothing$).\n\n' +
        '- **$(E_7) : 9x^2 - 6x + 1 = 0$**\n' +
        'Reconnaissons l’identité remarquable $(3x - 1)^2 = 9x^2 - 6x + 1$ :\n' +
        '$$\n' +
        '(3x - 1)^2 = 0 \\iff 3x - 1 = 0 \\iff x = \\frac{1}{3}.\n' +
        '$$\n' +
        'Cette équation admet une **unique solution** : $\\mathcal{S}_7 = \\left\\{\\dfrac{1}{3}\\right\\}$.',
      agregNote:
        'Ce florilège réunit les trois pièges mortels du Brevet sur le degré $2$ : (1) diviser par $x$ dans $4x^2 = 12x$ et perdre $x = 0$ ; (2) oublier la racine négative dans $(x - 4)^2 = 25$ ou $x^2 = 7$ ; (3) écrire $\\sqrt{-4}$ (qui n’existe pas dans $\\mathbb{R}$ !) au lieu de conclure à l’absence de solution.'
    },
    {
      id: 'ex-3e-2-6',
      level: '3e',
      chapterId: '3e-2',
      title: 'Défi : équation $(2x - 3)^2 = (x + 5)^2$ par deux méthodes et sens géométrique',
      difficulty: 4,
      duration: '22 min',
      tags: ['Équations', 'Identités remarquables', 'Défi Majorant'],
      statement:
        '1. Résoudre dans $\\mathbb{R}$ l’équation $(E) : (2x - 3)^2 = (x + 5)^2$ en utilisant **deux méthodes distinctes** :\n' +
        '- **Méthode 1 :** tout ramener dans le membre de gauche, factoriser grâce à l’identité $A^2 - B^2 = (A - B)(A + B)$, puis résoudre l’équation produit nul obtenue.\n' +
        '- **Méthode 2 :** utiliser la propriété « deux nombres réels ont le même carré si et seulement s’ils sont égaux ou opposés » ($A^2 = B^2 \\iff A = B \\text{ ou } A = -B$).\n\n' +
        '2. Expliquer pourquoi un élève qui « enlève directement les carrés » en écrivant $2x - 3 = x + 5$ commet une erreur de raisonnement.\n\n' +
        '3. **Application directe :** En s’inspirant de la méthode 1, résoudre dans $\\mathbb{R}$ l’équation :\n' +
        '$$\n' +
        '4(x - 1)^2 = 9(x + 2)^2.\n' +
        '$$\n\n' +
        '4. **Interprétation géométrique :** Pour $x > 1{,}5$, on considère un carré $\\mathcal{C}_1$ de côté $2x - 3$ et un carré $\\mathcal{C}_2$ de côté $x + 5$.\n' +
        'Parmi les solutions trouvées à la question 1, laquelle (ou lesquelles) répond(ent) au problème : « Pour quelle(s) valeur(s) de $x$ les deux carrés ont-ils la même aire ? » Justifier.',
      hints: [
        'Dans la méthode 1, conserver des crochets lors de la soustraction $(2x - 3) - (x + 5) = 2x - 3 - x - 5$ pour éviter l’erreur de signe sur $+5$ !',
        'Pour la question 3, écrire $4(x - 1)^2 = \\bigl[2(x - 1)\\bigr]^2 = (2x - 2)^2$ et $9(x + 2)^2 = \\bigl[3(x + 2)\\bigr]^2 = (3x + 6)^2$ avant d’appliquer $A^2 - B^2 = 0$.'
      ],
      solution:
        '**1. Résolution de $(E) : (2x - 3)^2 = (x + 5)^2$**\n\n' +
        '- **Méthode 1 (différence de deux carrés) :**\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '(2x - 3)^2 - (x + 5)^2 &= 0 \\\\\n' +
        '\\bigl[(2x - 3) - (x + 5)\\bigr]\\bigl[(2x - 3) + (x + 5)\\bigr] &= 0 \\\\\n' +
        '(2x - 3 - x - 5)(2x - 3 + x + 5) &= 0 \\\\\n' +
        '(x - 8)(3x + 2) &= 0.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Par règle du produit nul :\n' +
        '$$\n' +
        'x - 8 = 0 \\quad \\text{ou} \\quad 3x + 2 = 0 \\iff x = 8 \\quad \\text{ou} \\quad x = -\\frac{2}{3}.\n' +
        '$$\n\n' +
        '- **Méthode 2 (propriété $A^2 = B^2 \\iff A = B \\text{ ou } A = -B$) :**\n' +
        '$$\n' +
        '2x - 3 = x + 5 \\quad \\text{ou} \\quad 2x - 3 = -(x + 5)\n' +
        '$$\n' +
        '  - Premier cas : $2x - 3 = x + 5 \\iff x = 8$.\n' +
        '  - Second cas : $2x - 3 = -x - 5 \\iff 3x = -2 \\iff x = -\\dfrac{2}{3}$.\n\n' +
        '*(Vérification : pour $x = 8$, $13^2 = 13^2 = 169$ ; pour $x = -\\dfrac{2}{3}$, $\\left(-\\dfrac{13}{3}\\right)^2 = \\left(+\\dfrac{13}{3}\\right)^2 = \\dfrac{169}{9}$.)*\n' +
        'Les deux méthodes donnent $\\mathcal{S} = \\left\\{-\\dfrac{2}{3}\\,;\\, 8\\right\\}$.\n\n' +
        '**2. Pourquoi ne peut-on pas simplement « enlever les carrés » ?**\n\n' +
        'Deux nombres opposés (comme $-13$ et $+13$, ou $-\\dfrac{13}{3}$ et $+\\dfrac{13}{3}$) ont le **même carré** sans être égaux ! En écrivant seulement $2x - 3 = x + 5$, on perd systématiquement la branche $2x - 3 = -(x + 5)$ et donc la solution $x = -\\dfrac{2}{3}$.\n\n' +
        '**3. Résolution de $4(x - 1)^2 = 9(x + 2)^2$**\n\n' +
        'Réécrivons chaque membre comme le carré d’une expression :\n' +
        '$$\n' +
        '4(x - 1)^2 = (2x - 2)^2 \\qquad \\text{et} \\qquad 9(x + 2)^2 = (3x + 6)^2.\n' +
        '$$\n' +
        'L’équation devient :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '(2x - 2)^2 - (3x + 6)^2 &= 0 \\\\\n' +
        '\\bigl[(2x - 2) - (3x + 6)\\bigr]\\bigl[(2x - 2) + (3x + 6)\\bigr] &= 0 \\\\\n' +
        '(-x - 8)(5x + 4) &= 0.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'Par règle du produit nul : $-x - 8 = 0$ ou $5x + 4 = 0$, soit **$x = -8$** ou **$x = -\\dfrac{4}{5} = -0{,}8$**.\n' +
        '*(Vérification : pour $x = -8$, $4(-9)^2 = 324$ et $9(-6)^2 = 324$ ; pour $x = -0{,}8$, $4(-1{,}8)^2 = 12{,}96$ et $9(1{,}2)^2 = 12{,}96$.)*\n\n' +
        '**4. Interprétation géométrique**\n\n' +
        'L’égalité des aires des deux carrés se traduit par $(2x - 3)^2 = (x + 5)^2$. Or, pour que les côtés soient strictement positifs, on exige $2x - 3 > 0$ (soit $x > 1{,}5$) et $x + 5 > 0$.\n' +
        'La solution algébrique $x = -\\dfrac{2}{3}$ ne convient donc pas géométriquement (elle donnerait un côté négatif $2x - 3 = -\\dfrac{13}{3} < 0$). Seule la solution **$x = 8$** est acceptable (les deux carrés ont alors le même côté $13$ et la même aire $169$).',
      agregNote:
        'En mathématiques, la méthode 1 (transposer et factoriser) est universelle et évite tout oubli de cas ; la méthode 2 annonce la notion de **valeur absolue** vue en Seconde : $A^2 = B^2 \\iff |A| = |B| \\iff A = B \\text{ ou } A = -B$.'
    },

    // -------------------------------------------------------------------------
    // 3e-3 : Notion de fonction (tableaux, modélisation, tableur, extremum)
    // -------------------------------------------------------------------------
    {
      id: 'ex-3e-3-3',
      level: '3e',
      chapterId: '3e-3',
      title: 'Tableau de valeurs, lecture d’images et recherche d’antécédents',
      difficulty: 1,
      duration: '14 min',
      tags: ['Fonctions', 'Tableau de valeurs', 'Images et antécédents'],
      statement:
        'On considère la fonction $g$ définie sur $\\mathbb{R}$ par :\n' +
        '$$\n' +
        'g(x) = x^2 - 4x - 5.\n' +
        '$$\n\n' +
        '1. Recopier et compléter le tableau de valeurs ci-dessous :\n\n' +
        '| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |\n' +
        '| --- | --- | --- | --- | --- | --- | --- | --- | --- |\n' +
        '| $g(x)$ | $\\dots$ | $\\dots$ | $\\dots$ | $\\dots$ | $\\dots$ | $\\dots$ | $\\dots$ | $\\dots$ |\n\n' +
        '2. Par simple lecture du tableau complété :\n' +
        'a) Quelle est l’image de $3$ par $g$ ?\n' +
        'b) Citer deux antécédents de $0$ par $g$, puis deux antécédents de $-5$ par $g$.\n\n' +
        '3. Retrouver par le calcul **tous** les antécédents de $-5$ par la fonction $g$.\n\n' +
        '4. Vérifier que pour tout réel $x$, $g(x) = (x - 5)(x + 1)$, puis en déduire par le calcul tous les antécédents de $0$ par $g$.\n\n' +
        '5. Le point $K(-3\\,;\\, 15)$ appartient-il à la courbe représentative $\\mathcal{C}_g$ de la fonction $g$ ? Justifier.',
      hints: [
        'Pour calculer $g(-2)$ et $g(-1)$, mettre systématiquement des parenthèses autour des nombres négatifs : $(-2)^2 = +4$ et $-4 \\times (-2) = +8$.',
        'Un tableau de valeurs ne permet jamais à lui seul d’affirmer qu’on a trouvé *tous* les antécédents : seule la résolution algébrique d’une équation ($g(x) = -5$ ou $g(x) = 0$) donne la liste complète !'
      ],
      solution:
        '**1. Tableau de valeurs complété**\n\n' +
        'Calculons chaque image en détaillant les valeurs négatives :\n' +
        '- $g(-2) = (-2)^2 - 4(-2) - 5 = 4 + 8 - 5 = 7$ ;\n' +
        '- $g(-1) = (-1)^2 - 4(-1) - 5 = 1 + 4 - 5 = 0$ ;\n' +
        '- $g(0) = -5$ ; $g(1) = 1 - 4 - 5 = -8$ ; $g(2) = 4 - 8 - 5 = -9$ ;\n' +
        '- $g(3) = 9 - 12 - 5 = -8$ ; $g(4) = 16 - 16 - 5 = -5$ ; $g(5) = 25 - 20 - 5 = 0$.\n\n' +
        '| $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ | $4$ | $5$ |\n' +
        '| --- | --- | --- | --- | --- | --- | --- | --- | --- |\n' +
        '| $g(x)$ | $7$ | $0$ | $-5$ | $-8$ | $-9$ | $-8$ | $-5$ | $0$ |\n\n' +
        '**2. Lectures dans le tableau**\n\n' +
        'a) L’image de $3$ par $g$ est **$g(3) = -8$**.\n' +
        'b) D’après le tableau :\n' +
        '- $-1$ et $5$ sont deux antécédents de $0$ par $g$ ;\n' +
        '- $0$ et $4$ sont deux antécédents de $-5$ par $g$.\n\n' +
        '**3. Recherche algébrique des antécédents de $-5$**\n\n' +
        'Résolvons l’équation $g(x) = -5$ :\n' +
        '$$\n' +
        'x^2 - 4x - 5 = -5 \\iff x^2 - 4x = 0 \\iff x(x - 4) = 0.\n' +
        '$$\n' +
        'Par règle du produit nul, $x = 0$ ou $x = 4$. Les antécédents de $-5$ par $g$ sont donc exactement **$0$ et $4$**.\n\n' +
        '**4. Forme factorisée et antécédents de $0$**\n\n' +
        'Développons $(x - 5)(x + 1)$ :\n' +
        '$$\n' +
        '(x - 5)(x + 1) = x^2 + x - 5x - 5 = x^2 - 4x - 5 = g(x).\n' +
        '$$\n' +
        'Résolvons $g(x) = 0 \\iff (x - 5)(x + 1) = 0$. Par règle du produit nul, $x - 5 = 0$ ou $x + 1 = 0$, soit $x = 5$ ou $x = -1$.\n' +
        'Les antécédents de $0$ par $g$ sont donc exactement **$-1$ et $5$**.\n\n' +
        '**5. Appartenance du point $K(-3\\,;\\, 15)$ à $\\mathcal{C}_g$**\n\n' +
        'Calculons l’image de l’abscisse $x_K = -3$ :\n' +
        '$$\n' +
        'g(-3) = (-3)^2 - 4 \\times (-3) - 5 = 9 + 12 - 5 = 16.\n' +
        '$$\n' +
        'Comme $g(-3) = 16 \\neq 15$, le point $K(-3\\,;\\, 15)$ **n’appartient pas** à la courbe $\\mathcal{C}_g$.',
      agregNote:
        'Observez la magnifique symétrie du tableau de valeurs autour de $x = 2$ : $g(1) = g(3) = -8$, $g(0) = g(4) = -5$, $g(-1) = g(5) = 0$ ! Cette symétrie vient du fait que $g(x) = (x - 2)^2 - 9$ : la courbe de $g$ est une parabole d’axe de symétrie $x = 2$ et de minimum $-9$.'
    },
    {
      id: 'ex-3e-3-4',
      level: '3e',
      chapterId: '3e-3',
      title: 'Modélisation géométrique d’une aire $\\mathcal{A}(x)$ dans un rectangle',
      difficulty: 2,
      duration: '18 min',
      tags: ['Fonctions', 'Modélisation', 'Géométrie', 'Aire'],
      statement:
        'On considère un rectangle $ABCD$ de longueur $AB = 10\\text{ cm}$ et de largeur $AD = 6\\text{ cm}$.\n' +
        'On place un point $M$ sur le segment $[AB]$ et un point $N$ sur le segment $[AD]$ tels que $AM = AN = x$ (en centimètres).\n' +
        'On trace la parallèle à $(AD)$ passant par $M$ (qui coupe $[DC]$ en $R$) et la parallèle à $(AB)$ passant par $N$ (qui coupe $[BC]$ en $Q$). Ces deux droites se coupent en un point $P$ à l’intérieur du rectangle, partageant $ABCD$ en quatre rectangles :\n' +
        '- le carré $AMPN$ de côté $x$ ;\n' +
        '- le rectangle $PQCR$ opposé au carré par le sommet $P$ ;\n' +
        '- deux autres rectangles non coloriés.\n' +
        'On colorie uniquement la réunion du carré $AMPN$ et du rectangle $PQCR$, et l’on note $\\mathcal{A}(x)$ l’aire totale de la zone coloriée (en $\\text{cm}^2$).\n\n' +
        '1. Justifier que le nombre $x$ appartient à l’intervalle $[0\\,;\\, 6]$.\n\n' +
        '2. Exprimer les longueurs $PQ$ et $PR$ en fonction de $x$, puis démontrer que pour tout $x \\in [0\\,;\\, 6]$ :\n' +
        '$$\n' +
        '\\mathcal{A}(x) = 2x^2 - 16x + 60.\n' +
        '$$\n\n' +
        '3. Calculer $\\mathcal{A}(0)$, $\\mathcal{A}(3)$ et $\\mathcal{A}(6)$, et interpréter géométriquement la valeur $\\mathcal{A}(0)$.\n\n' +
        '4. Montrer que pour tout réel $x$, $\\mathcal{A}(x) - 30 = 2(x - 3)(x - 5)$, puis déterminer toutes les valeurs de $x \\in [0\\,;\\, 6]$ pour lesquelles l’aire coloriée est égale exactement à la moitié de l’aire du rectangle $ABCD$.',
      hints: [
        'Pour l’intervalle de $x$, vérifier les deux contraintes $M \\in [AB]$ ($0 \\le x \\le 10$) et $N \\in [AD]$ ($0 \\le x \\le 6$) : c’est le côté le plus court qui limite $x$ !',
        'Dans la question 4, l’aire totale du rectangle $ABCD$ vaut $10 \\times 6 = 60\\text{ cm}^2$, donc sa moitié vaut $30\\text{ cm}^2$ : il s’agit de résoudre $\\mathcal{A}(x) = 30$, soit $\\mathcal{A}(x) - 30 = 0$.'
      ],
      solution:
        '**1. Ensemble de définition de la fonction $\\mathcal{A}$**\n\n' +
        'Le point $M$ appartient au segment $[AB]$ de longueur $10\\text{ cm}$, donc $0 \\le x \\le 10$.\n' +
        'Le point $N$ appartient au segment $[AD]$ de longueur $6\\text{ cm}$, donc $0 \\le x \\le 6$.\n' +
        'Les deux conditions devant être réalisées simultanément, $x$ appartient à l’intervalle **$[0\\,;\\, 6]$**.\n\n' +
        '**2. Expression algébrique de $\\mathcal{A}(x)$**\n\n' +
        '- Le carré $AMPN$ a pour côté $x$, donc son aire vaut $x^2$.\n' +
        '- Les dimensions du rectangle $PQCR$ sont $PQ = MB = 10 - x$ et $PR = ND = 6 - x$. Son aire vaut donc $(10 - x)(6 - x)$.\n' +
        'En additionnant les deux aires disjointes :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '\\mathcal{A}(x) &= x^2 + (10 - x)(6 - x) \\\\\n' +
        '&= x^2 + 60 - 10x - 6x + x^2 \\\\\n' +
        '&= 2x^2 - 16x + 60.\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '**3. Calculs d’images et interprétation**\n\n' +
        '- $\\mathcal{A}(0) = 60\\text{ cm}^2$ : lorsque $x = 0$, le carré $AMPN$ est réduit au point $A$ et le rectangle $PQCR$ coïncide avec tout le rectangle $ABCD$, d’aire $10 \\times 6 = 60\\text{ cm}^2$.\n' +
        '- $\\mathcal{A}(3) = 2 \\times 3^2 - 16 \\times 3 + 60 = 18 - 48 + 60 = 30\\text{ cm}^2$.\n' +
        '- $\\mathcal{A}(6) = 2 \\times 6^2 - 16 \\times 6 + 60 = 72 - 96 + 60 = 36\\text{ cm}^2$ *(le rectangle $PQCR$ est écrasé contre $[DC]$ et seul subsiste le carré de côté $6\\text{ cm}$)*.\n\n' +
        '**4. Aire coloriée égale à la moitié de celle de $ABCD$**\n\n' +
        'Développons $2(x - 3)(x - 5)$ :\n' +
        '$$\n' +
        '2(x - 3)(x - 5) = 2(x^2 - 5x - 3x + 15) = 2(x^2 - 8x + 15) = 2x^2 - 16x + 30.\n' +
        '$$\n' +
        'Or $\\mathcal{A}(x) - 30 = (2x^2 - 16x + 60) - 30 = 2x^2 - 16x + 30$, l’égalité est bien démontrée.\n' +
        'La moitié de l’aire de $ABCD$ vaut $\\dfrac{60}{2} = 30\\text{ cm}^2$. On résout :\n' +
        '$$\n' +
        '\\mathcal{A}(x) = 30 \\iff \\mathcal{A}(x) - 30 = 0 \\iff 2(x - 3)(x - 5) = 0.\n' +
        '$$\n' +
        'Par règle du produit nul (et $2 \\neq 0$), $x - 3 = 0$ ou $x - 5 = 0$, soit $x = 3$ ou $x = 5$.\n' +
        'Ces deux valeurs appartiennent bien à l’intervalle $[0\\,;\\, 6]$ : l’aire coloriée est égale à la moitié de celle de $ABCD$ pour **$x = 3\\text{ cm}$** et pour **$x = 5\\text{ cm}$**.',
      agregNote:
        'Remarquez la vérification géométrique immédiate aux bornes $x = 0$ et $x = 6$ : si votre formule algébrique $\\mathcal{A}(x)$ ne redonne pas $60$ en $x = 0$ et $36$ en $x = 6$, c’est qu’il y a une erreur de développement ! Ce réflexe des « cas limites » est celui des chercheurs et des candidats majorants.'
    },
    {
      id: 'ex-3e-3-5',
      level: '3e',
      chapterId: '3e-3',
      title: 'Étude de deux fonctions polynômes au tableur (sujet type Brevet)',
      difficulty: 3,
      duration: '20 min',
      tags: ['Fonctions', 'Tableur', 'Équations', 'Brevet'],
      statement:
        'On considère deux fonctions polynômes $f$ et $g$ définies sur $\\mathbb{R}$ par :\n' +
        '$$\n' +
        'f(x) = 2x^2 - 3x - 5 \\qquad \\text{et} \\qquad g(x) = x^2 - x + 3.\n' +
        '$$\n' +
        'À l’aide d’un tableur, un élève a obtenu le tableau de valeurs suivant :\n\n' +
        '| | A | B | C | D | E | F | G |\n' +
        '| --- | --- | --- | --- | --- | --- | --- | --- |\n' +
        '| **1** | $x$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |\n' +
        '| **2** | $f(x)$ | $9$ | $0$ | $-5$ | $-6$ | $-3$ | $4$ |\n' +
        '| **3** | $g(x)$ | $9$ | $5$ | $3$ | $3$ | $5$ | $9$ |\n\n' +
        '1. Quelle formule de tableur doit-on saisir dans la cellule `B2` avant de l’étirer vers la droite jusqu’en `G2` pour obtenir la ligne 2 ? Même question pour la cellule `B3`.\n\n' +
        '2. Par simple lecture du tableau, donner :\n' +
        'a) une solution de l’équation $f(x) = 0$ ;\n' +
        'b) une solution de l’équation $f(x) = g(x)$.\n\n' +
        '3. Vérifier par développement que $f(x) = (x + 1)(2x - 5)$, puis déterminer par le calcul **toutes** les solutions de l’équation $f(x) = 0$.\n\n' +
        '4. Démontrer que pour tout réel $x$, $f(x) - g(x) = (x + 2)(x - 4)$, puis résoudre l’équation $f(x) = g(x)$.\n' +
        'Expliquer pourquoi la feuille de calcul ne permettait pas de voir la seconde solution.',
      hints: [
        'Au tableur, toute formule commence obligatoirement par le signe `=`, utilise `*` pour la multiplication (jamais `2B1` !) et référence la cellule `B1` contenant la valeur de $x$ (jamais le nombre `-2` écrit en dur !).',
        'L’équation $f(x) = g(x)$ est équivalente à $f(x) - g(x) = 0$, ce qui ramène directement à une équation produit nul grâce à la factorisation donnée à la question 4.'
      ],
      solution:
        '**1. Formules de tableur**\n\n' +
        '- En cellule `B2` : `=2*B1^2-3*B1-5` *(ou `=2*B1*B1-3*B1-5`)*.\n' +
        '- En cellule `B3` : `=B1^2-B1+3` *(ou `=B1*B1-B1+3`)*.\n\n' +
        '**2. Lectures dans la feuille de calcul**\n\n' +
        'a) Dans la colonne `C`, on lit $f(-1) = 0$ : **$x = -1$** est une solution de $f(x) = 0$.\n' +
        'b) Dans la colonne `B`, on lit $f(-2) = 9$ et $g(-2) = 9$, soit $f(-2) = g(-2)$ : **$x = -2$** est une solution de $f(x) = g(x)$.\n\n' +
        '**3. Résolution complète de $f(x) = 0$**\n\n' +
        'Développons $(x + 1)(2x - 5)$ :\n' +
        '$$\n' +
        '(x + 1)(2x - 5) = 2x^2 - 5x + 2x - 5 = 2x^2 - 3x - 5 = f(x).\n' +
        '$$\n' +
        'L’équation $f(x) = 0$ s’écrit donc $(x + 1)(2x - 5) = 0$. Par règle du produit nul :\n' +
        '$$\n' +
        'x + 1 = 0 \\quad \\text{ou} \\quad 2x - 5 = 0 \\iff x = -1 \\quad \\text{ou} \\quad x = \\frac{5}{2} = 2{,}5.\n' +
        '$$\n' +
        'Les solutions de $f(x) = 0$ sont **$-1$** et **$2{,}5$** *(cette seconde solution non entière se situe entre $2$ et $3$, là où $f(x)$ passe de $-3$ à $+4$)*.\n\n' +
        '**4. Résolution complète de $f(x) = g(x)$**\n\n' +
        'Calculons d’abord $f(x) - g(x)$ en prenant garde aux parenthèses autour de $g(x)$ :\n' +
        '$$\n' +
        'f(x) - g(x) = (2x^2 - 3x - 5) - (x^2 - x + 3) = 2x^2 - 3x - 5 - x^2 + x - 3 = x^2 - 2x - 8.\n' +
        '$$\n' +
        'Développons $(x + 2)(x - 4)$ :\n' +
        '$$\n' +
        '(x + 2)(x - 4) = x^2 - 4x + 2x - 8 = x^2 - 2x - 8 = f(x) - g(x).\n' +
        '$$\n' +
        'Ainsi :\n' +
        '$$\n' +
        'f(x) = g(x) \\iff f(x) - g(x) = 0 \\iff (x + 2)(x - 4) = 0 \\iff x = -2 \\quad \\text{ou} \\quad x = 4.\n' +
        '$$\n' +
        'La seconde solution est **$x = 4$** *(on a bien $f(4) = 32 - 12 - 5 = 15$ et $g(4) = 16 - 4 + 3 = 15$)*. Le tableur ne l’affichait pas car la plage de valeurs de $x$ s’arrêtait à $x = 3$ (colonne `G`) !',
      agregNote:
        'C’est l’archétype absolu de l’exercice « Fonctions + Tableur » du DNB ! Retenez les deux leçons clés : (1) dans une formule tableur, ne jamais oublier `=` et `*` ; (2) un tableau de valeurs discret peut « sauter » une solution non entière ($2{,}5$) ou située hors de la fenêtre affichée ($4$). Seule l’algèbre apporte la certitude.'
    },
    {
      id: 'ex-3e-3-6',
      level: '3e',
      chapterId: '3e-3',
      title: 'Défi : recherche d’extremum par la forme canonique $a \\pm b(x - c)^2$',
      difficulty: 4,
      duration: '25 min',
      tags: ['Fonctions', 'Extremum', 'Forme canonique', 'Défi Majorant'],
      statement:
        'L’objectif de cet exercice est de déterminer rigoureusement un **maximum** puis un **minimum** d’une fonction du second degré, en utilisant uniquement la positivité d’un carré.\n\n' +
        '**Partie A — Trajectoire d’un lancer de poids (maximum)**\n\n' +
        'Lors d’une compétition d’athlétisme, la hauteur (en mètres) d’un boulet au-dessus du sol en fonction de la distance horizontale $x$ parcourue (en mètres, $x \\ge 0$) est modélisée par :\n' +
        '$$\n' +
        'h(x) = -0{,}05x^2 + 0{,}8x + 1{,}8.\n' +
        '$$\n' +
        '1. À quelle hauteur le boulet quitte-t-il la main du lanceur (en $x = 0$) ?\n\n' +
        '2. Démontrer par développement que pour tout nombre réel $x$ :\n' +
        '$$\n' +
        'h(x) = 5 - 0{,}05(x - 8)^2.\n' +
        '$$\n\n' +
        '3. En déduire rigoureusement la hauteur maximale atteinte par le boulet ainsi que la distance horizontale correspondante.\n\n' +
        '4. Résoudre l’équation $h(x) = 0$ (en utilisant la forme de la question 2) afin de déterminer la longueur exacte du lancer lorsque le boulet retombe au sol.\n\n' +
        '**Partie B — Minimisation d’un coût (initiative complète)**\n\n' +
        'On considère la fonction $C$ définie sur $\\mathbb{R}$ par $C(x) = 3x^2 - 18x + 35$.\n\n' +
        '5. Mettre $C(x)$ sous la forme $a + b(x - c)^2$ en déterminant les trois réels $a$, $b$ et $c$ *(indication : factoriser d’abord les deux premiers termes par $3$, puis reconnaître le début du développement de $(x - 3)^2$)*.\n\n' +
        '6. En déduire le minimum de la fonction $C$ sur $\\mathbb{R}$ et la valeur de $x$ pour laquelle ce minimum est atteint.',
      hints: [
        'Pour prouver qu’un nombre $M$ est le **maximum** d’une fonction $h$, deux étapes obligatoires : (1) prouver que $h(x) \\le M$ pour tout $x$ (grâce à $(x - 8)^2 \\ge 0$) ; (2) montrer que la valeur $M$ est effectivement atteinte pour une valeur précise de $x$ !',
        'Pour la question 5, écrire $3x^2 - 18x + 35 = 3(x^2 - 6x) + 35$, puis remplacer $x^2 - 6x$ par $(x - 3)^2 - 9$ !'
      ],
      solution:
        '**Partie A — Trajectoire du boulet**\n\n' +
        '1. En $x = 0$, $h(0) = 1{,}8\\text{ m}$ : le boulet est lâché à **$1{,}80\\text{ m}$** du sol.\n\n' +
        '2. Développons $5 - 0{,}05(x - 8)^2$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        '5 - 0{,}05(x - 8)^2 &= 5 - 0{,}05(x^2 - 16x + 64) \\\\\n' +
        '&= 5 - 0{,}05x^2 + 0{,}8x - 3{,}2 \\\\\n' +
        '&= -0{,}05x^2 + 0{,}8x + 1{,}8 = h(x).\n' +
        '\\end{aligned}\n' +
        '$$\n\n' +
        '3. Pour tout réel $x \\ge 0$, un carré étant toujours positif ou nul, $(x - 8)^2 \\ge 0$. En multipliant par le nombre négatif $-0{,}05$ (ce qui inverse le sens de l’inégalité) :\n' +
        '$$\n' +
        '-0{,}05(x - 8)^2 \\le 0 \\implies h(x) = 5 - 0{,}05(x - 8)^2 \\le 5.\n' +
        '$$\n' +
        'De plus, cette borne $5$ est effectivement atteinte lorsque $(x - 8)^2 = 0$, c’est-à-dire pour $x = 8$ ($h(8) = 5$). La hauteur maximale atteinte par le boulet est donc exactement **$5\\text{ m}$**, atteinte à **$8\\text{ m}$** du point de lancer.\n\n' +
        '4. Le boulet touche le sol lorsque $h(x) = 0$ :\n' +
        '$$\n' +
        '5 - 0{,}05(x - 8)^2 = 0 \\iff 0{,}05(x - 8)^2 = 5 \\iff (x - 8)^2 = \\frac{5}{0{,}05} = 100.\n' +
        '$$\n' +
        'Comme $100 = 10^2 > 0$, on obtient :\n' +
        '$$\n' +
        'x - 8 = 10 \\quad \\text{ou} \\quad x - 8 = -10 \\iff x = 18 \\quad \\text{ou} \\quad x = -2.\n' +
        '$$\n' +
        'La distance horizontale devant être positive ($x \\ge 0$), on rejette $x = -2$. Le boulet retombe au sol à exactement **$18\\text{ m}$** !\n\n' +
        '**Partie B — Minimum de $C(x) = 3x^2 - 18x + 35$**\n\n' +
        '5. Mettons $3$ en facteur dans les deux premiers termes et faisons apparaître $(x - 3)^2 = x^2 - 6x + 9$ :\n' +
        '$$\n' +
        '\\begin{aligned}\n' +
        'C(x) &= 3(x^2 - 6x) + 35 \\\\\n' +
        '&= 3\\bigl[(x - 3)^2 - 9\\bigr] + 35 \\\\\n' +
        '&= 3(x - 3)^2 - 27 + 35 \\\\\n' +
        '&= 8 + 3(x - 3)^2.\n' +
        '\\end{aligned}\n' +
        '$$\n' +
        'On identifie donc $a = 8$, $b = 3$ et $c = 3$.\n\n' +
        '6. Pour tout réel $x$, $(x - 3)^2 \\ge 0$, donc $3(x - 3)^2 \\ge 0$, et par suite :\n' +
        '$$\n' +
        'C(x) = 8 + 3(x - 3)^2 \\ge 8.\n' +
        '$$\n' +
        'De plus, $C(3) = 8 + 3 \\times 0^2 = 8$. Le minimum de la fonction $C$ sur $\\mathbb{R}$ vaut donc **$8$**, et il est atteint uniquement en **$x = 3$**.',
      agregNote:
        'La technique utilisée dans la partie B (« compléter le carré » pour passer à la **forme canonique**) est le cœur même du chapitre *Second degré* de Première Spécialité ! La maîtriser dès la 3e donne une avance considérable au lycée.'
    },

    // -------------------------------------------------------------------------
    // 3e-4 : Fonctions linéaires, affines et pourcentages d’évolution
    // -------------------------------------------------------------------------
    {
      id: 'ex-3e-4-3',
      level: '3e',
      chapterId: '3e-4',
      title: 'Fonction affine par deux points, alignement et échelles Celsius–Fahrenheit',
      difficulty: 2,
      duration: '15 min',
      tags: ['Fonctions affines', 'Taux d’accroissement', 'Système'],
      statement:
        '1. Déterminer l’expression algébrique de la fonction affine $f(x) = ax + b$ dont la droite représentative $(d)$ passe par les points $A(-3\\,;\\, -5)$ et $B(5\\,;\\, 7)$ :\n' +
        'a) en calculant le coefficient directeur $a$ par la formule du taux d’accroissement, puis l’ordonnée à l’origine $b$ ;\n' +
        'b) en vérifiant que le couple $(a\\,;\\, b)$ trouvé est bien solution du système :\n' +
        '$$\n' +
        '\\begin{cases}\n' +
        '-3a + b = -5 \\\\\n' +
        '5a + b = 7\n' +
        '\\end{cases}\n' +
        '$$\n\n' +
        '2. Calculer les coordonnées du point d’intersection de la droite $(d)$ avec l’axe des ordonnées, puis avec l’axe des abscisses.\n\n' +
        '3. Les points $A(-3\\,;\\, -5)$, $B(5\\,;\\, 7)$ et $C(11\\,;\\, 16)$ sont-ils alignés ? Justifier par un calcul.\n\n' +
        '4. **Application physique (Celsius $\\to$ Fahrenheit) :** La conversion d’une température $x$ exprimée en degrés Celsius ($^\\circ\\text{C}$) en une température $T(x)$ exprimée en degrés Fahrenheit ($^\\circ\\text{F}$) est une fonction affine vérifiant $T(0) = 32$ (gel de l’eau) et $T(100) = 212$ (ébullition de l’eau).\n' +
        'Déterminer l’expression de $T(x)$, puis trouver l’unique température qui s’exprime par le même nombre dans les deux échelles.',
      hints: [
        'Pour le coefficient directeur, veiller à garder le **même ordre** au numérateur et au dénominateur : $a = \\dfrac{y_B - y_A}{x_B - x_A}$, en mettant des parenthèses autour des coordonnées négatives !',
        'Un point de la droite appartient à l’axe des ordonnées lorsque $x = 0$, et à l’axe des abscisses lorsque $f(x) = 0$. Pour la question 4, résoudre l’équation $T(x) = x$.'
      ],
      solution:
        '**1. Détermination de la fonction affine $f(x) = ax + b$**\n\n' +
        'a) Comme la droite passe par $A(-3\\,;\\, -5)$ et $B(5\\,;\\, 7)$, on a $f(-3) = -5$ et $f(5) = 7$.\n' +
        '- Coefficient directeur (taux d’accroissement) :\n' +
        '$$\n' +
        'a = \\frac{f(5) - f(-3)}{5 - (-3)} = \\frac{7 - (-5)}{5 + 3} = \\frac{12}{8} = \\frac{3}{2} = 1{,}5.\n' +
        '$$\n' +
        '- Ordonnée à l’origine $b$ : utilisons $f(5) = 7$ avec $f(x) = 1{,}5x + b$ :\n' +
        '$$\n' +
        '1{,}5 \\times 5 + b = 7 \\iff 7{,}5 + b = 7 \\iff b = -0{,}5 = -\\frac{1}{2}.\n' +
        '$$\n' +
        'Ainsi **$f(x) = \\dfrac{3}{2}x - \\dfrac{1}{2}$** *(soit $1{,}5x - 0{,}5$)*.\n\n' +
        'b) Vérification dans le système (remarquons d’ailleurs que soustraire les deux équations donne directement $8a = 12$, d’où $a = 1{,}5$) :\n' +
        '- $-3 \\times 1{,}5 + (-0{,}5) = -4{,}5 - 0{,}5 = -5$ ;\n' +
        '- $5 \\times 1{,}5 + (-0{,}5) = 7{,}5 - 0{,}5 = 7$.\n' +
        'Les deux équations sont bien satisfaites.\n\n' +
        '**2. Intersections avec les axes du repère**\n\n' +
        '- **Axe des ordonnées ($x = 0$) :** $f(0) = -0{,}5$, d’où le point **$(0\\,;\\, -0{,}5)$**.\n' +
        '- **Axe des abscisses ($f(x) = 0$) :**\n' +
        '$$\n' +
        '\\frac{3}{2}x - \\frac{1}{2} = 0 \\iff 3x = 1 \\iff x = \\frac{1}{3},\n' +
        '$$\n' +
        'd’où le point **$\\left(\\dfrac{1}{3}\\,;\\, 0\\right)$**.\n\n' +
        '**3. Alignement de $A$, $B$ et $C(11\\,;\\, 16)$**\n\n' +
        'La droite $(AB)$ est la représentation graphique de $f$. Calculons l’image de $x_C = 11$ :\n' +
        '$$\n' +
        'f(11) = 1{,}5 \\times 11 - 0{,}5 = 16{,}5 - 0{,}5 = 16 = y_C.\n' +
        '$$\n' +
        'Le point $C$ appartient donc à la droite $(AB)$ : les points $A$, $B$ et $C$ sont **alignés**.\n\n' +
        '**4. Conversion Celsius–Fahrenheit**\n\n' +
        'La fonction $T$ est affine ($T(x) = ax + b$) avec $T(0) = 32$, donc directement $b = 32$. Son coefficient directeur vaut :\n' +
        '$$\n' +
        'a = \\frac{T(100) - T(0)}{100 - 0} = \\frac{212 - 32}{100} = \\frac{180}{100} = 1{,}8 = \\frac{9}{5}.\n' +
        '$$\n' +
        'On a donc **$T(x) = 1{,}8x + 32$**.\n' +
        'Cherchons $x$ tel que $T(x) = x$ :\n' +
        '$$\n' +
        '1{,}8x + 32 = x \\iff 0{,}8x = -32 \\iff x = \\frac{-32}{0{,}8} = -40.\n' +
        '$$\n' +
        'À **$-40\\,^\\circ\\text{C}$**, le thermomètre indique exactement **$-40\\,^\\circ\\text{F}$** !',
      agregNote:
        'Retenez le lien étroit entre la question 1a et la question 1b : calculer le taux d’accroissement $a = \\dfrac{y_B - y_A}{x_B - x_A}$ revient exactement à éliminer l’inconnue $b$ par soustraction des deux équations du système !'
    },
    {
      id: 'ex-3e-4-4',
      level: '3e',
      chapterId: '3e-4',
      title: 'Coefficients multiplicateurs, évolutions successives et taux réciproque',
      difficulty: 2,
      duration: '16 min',
      tags: ['Pourcentages', 'Coefficients multiplicateurs', 'Fonctions linéaires'],
      statement:
        '1. **Automatismes sur les coefficients multiplicateurs :** Compléter chacune des phrases suivantes :\n' +
        '- a) Augmenter une grandeur de $35\\,\\%$ revient à la multiplier par $\\dots$\n' +
        '- b) Diminuer une grandeur de $7\\,\\%$ revient à la multiplier par $\\dots$\n' +
        '- c) Multiplier une grandeur par $1{,}045$ correspond à une $\\dots$ de $\\dots\\,\\%$.\n' +
        '- d) Multiplier une grandeur par $0{,}62$ correspond à une $\\dots$ de $\\dots\\,\\%$.\n' +
        '- e) Multiplier une grandeur par $2{,}5$ correspond à une $\\dots$ de $\\dots\\,\\%$.\n\n' +
        '2. **Double démarque pendant les soldes :** Un vélo électrique affiché à $1\\,600$ € subit une première remise de $10\\,\\%$, puis une seconde remise de $15\\,\\%$ sur le prix déjà soldé.\n' +
        'a) Un client pense bénéficier d’une remise totale de $25\\,\\%$. A-t-il raison ? Calculer le coefficient multiplicateur global et le pourcentage exact de baisse globale.\n' +
        'b) Calculer le prix final du vélo après les deux démarques.\n\n' +
        '3. **Évolution réciproque exacte :** En cinq ans, un loyer augmente de $25\\,\\%$. De quel pourcentage exact devrait-il diminuer pour retrouver exactement son montant initial ?\n\n' +
        '4. **Propriété générale *(Vigilance)* :** Un article subit une hausse de $t\\,\\%$ suivie d’une baisse de $t\\,\\%$ (avec $t > 0$). À l’aide d’une identité remarquable, démontrer que son prix final est **toujours strictement inférieur** à son prix initial.',
      hints: [
        'Pour traduire un coefficient multiplicateur $k$ en taux d’évolution, calculer $k - 1$ puis multiplier par $100$ : par exemple pour $k = 2{,}5$, on a $2{,}5 - 1 = +1{,}50$, soit $+150\\,\\%$ (et non $+250\\,\\%$ !).',
        'Pour des évolutions successives, les **coefficients multiplicateurs se multiplient** (jamais les pourcentages ne s’additionnent !). Pour la question 3, l’inverse de $1{,}25 = \\dfrac{5}{4}$ vaut $\\dfrac{4}{5} = 0{,}80$.'
      ],
      solution:
        '**1. Automatismes sur les coefficients multiplicateurs**\n\n' +
        '- a) $1 + \\dfrac{35}{100} = \\mathbf{1{,}35}$.\n' +
        '- b) $1 - \\dfrac{7}{100} = \\mathbf{0{,}93}$.\n' +
        '- c) $1{,}045 - 1 = +0{,}045$ : une **hausse de $4{,}5\\,\\%$**.\n' +
        '- d) $0{,}62 - 1 = -0{,}38$ : une **baisse de $38\\,\\%$**.\n' +
        '- e) $2{,}5 - 1 = +1{,}50$ : une **hausse de $150\\,\\%$** *(attention au piège très classique consistant à répondre $+250\\,\\%$ !)*.\n\n' +
        '**2. Double démarque sur le vélo électrique**\n\n' +
        'a) Les deux remises s’appliquent successivement : les coefficients multiplicateurs associés sont $k_1 = 1 - 0{,}10 = 0{,}90$ et $k_2 = 1 - 0{,}15 = 0{,}85$. Le coefficient multiplicateur global vaut :\n' +
        '$$\n' +
        'k = k_1 \\times k_2 = 0{,}90 \\times 0{,}85 = 0{,}765.\n' +
        '$$\n' +
        'Or $0{,}765 - 1 = -0{,}235$ : le vélo subit une **baisse globale de $23{,}5\\,\\%$** (le client a donc tort, la remise est moindre que $25\\,\\%$ car la seconde remise porte sur un prix déjà réduit).\n\n' +
        'b) Prix final du vélo :\n' +
        '$$\n' +
        'P_{\\text{final}} = 1\\,600 \\times 0{,}765 = 1\\,224\\text{ euros}.\n' +
        '$$\n\n' +
        '**3. Évolution réciproque d’une hausse de $25\\,\\%$**\n\n' +
        'Une augmentation de $25\\,\\%$ correspond au coefficient multiplicateur $k = 1{,}25 = \\dfrac{5}{4}$. Pour revenir au loyer initial, il faut multiplier par le coefficient réciproque :\n' +
        '$$\n' +
        'k\' = \\frac{1}{k} = \\frac{1}{1{,}25} = \\frac{4}{5} = 0{,}80 = 1 - 0{,}20.\n' +
        '$$\n' +
        'Le loyer doit donc diminuer exactement de **$20\\,\\%$** *(et surtout pas de $25\\,\\%$ !)*.\n\n' +
        '**4. Hausse de $t\\,\\%$ suivie d’une baisse de $t\\,\\%$**\n\n' +
        'Le coefficient multiplicateur global vaut, d’après l’identité $(a + b)(a - b) = a^2 - b^2$ :\n' +
        '$$\n' +
        'k = \\left(1 + \\frac{t}{100}\\right)\\left(1 - \\frac{t}{100}\\right) = 1^2 - \\left(\\frac{t}{100}\\right)^2 = 1 - \\frac{t^2}{10\\,000}.\n' +
        '$$\n' +
        'Comme $t > 0$, on a $\\dfrac{t^2}{10\\,000} > 0$, donc $k < 1$ : **le prix final est toujours strictement inférieur au prix initial** *(de même si l’on commence par la baisse puis la hausse, car la multiplication est commutative !)*',
      agregNote:
        'La formule $1 - \\dfrac{t^2}{10\\,000}$ de la question 4 est d’une utilité remarquable : $+10\\,\\%$ puis $-10\\,\\%$ donne exactement $-1\\,\\%$ ; $+20\\,\\%$ puis $-20\\,\\%$ donne $-4\\,\\%$ ; $+50\\,\\%$ puis $-50\\,\\%$ donne $-25\\,\\%$ !'
    },
    {
      id: 'ex-3e-4-5',
      level: '3e',
      chapterId: '3e-4',
      title: 'Comparaison de trois formules d’abonnement par équations et inéquations',
      difficulty: 3,
      duration: '20 min',
      tags: ['Fonctions affines', 'Inéquations', 'Comparaison de tarifs', 'Brevet'],
      statement:
        'Un réseau de transports régionaux propose trois formules mensuelles pour un trajet domicile–lycée :\n' +
        '- **Formule A (Ticket unité) :** $4{,}50$ € par trajet ;\n' +
        '- **Formule B (Carte Réduc) :** un abonnement fixe de $21$ € par mois, puis $2{,}40$ € par trajet ;\n' +
        '- **Formule C (Illimité) :** un forfait mensuel fixe de $69$ €, quel que soit le nombre de trajets effectués.\n\n' +
        'On note $x$ le nombre entier de trajets effectués au cours d’un mois ($x \\in \\mathbb{N}$).\n\n' +
        '1. Exprimer les coûts mensuels $f_A(x)$, $f_B(x)$ et $f_C(x)$ (en euros) en fonction de $x$, et préciser la nature mathématique de chacune de ces trois fonctions.\n\n' +
        '2. Résoudre l’équation $f_A(x) = f_B(x)$, puis l’inéquation $f_B(x) < f_A(x)$.\n' +
        'À partir de combien de trajets mensuels la formule B est-elle strictement plus économique que la formule A ?\n\n' +
        '3. Résoudre l’équation $f_B(x) = f_C(x)$, puis l’inéquation $f_C(x) < f_B(x)$.\n' +
        'À partir de combien de trajets mensuels le forfait illimité C est-il strictement plus économique que la formule B ?\n\n' +
        '4. Dresser le bilan complet de la formule la plus avantageuse selon le nombre entier $x$ de trajets dans le mois.\n' +
        'Quelle formule conseiller à un élève qui effectue $18$ trajets par mois, et quelle économie réalise-t-il par rapport à chacune des deux autres formules ?',
      hints: [
        'Une fonction de la forme $x \\mapsto ax$ est **linéaire** ; une fonction de la forme $x \\mapsto ax + b$ est **affine** ; une fonction de la forme $x \\mapsto b$ (coefficient directeur nul) est **constante** (cas particulier de fonction affine).',
        'Bien distinguer le seuil d’égalité ($f_B(x) = f_A(x)$) du premier nombre entier pour lequel l’inégalité est **stricte** ($x > 10 \\implies$ dès $11$ trajets).'
      ],
      solution:
        '**1. Expressions et natures des trois fonctions**\n\n' +
        'Pour $x \\in \\mathbb{N}$ trajets mensuels :\n' +
        '- **$f_A(x) = 4{,}5x$** : fonction **linéaire** (situation de proportionnalité, coefficient directeur $4{,}5$) ;\n' +
        '- **$f_B(x) = 2{,}4x + 21$** : fonction **affine** (coefficient directeur $2{,}4$, ordonnée à l’origine $21$) ;\n' +
        '- **$f_C(x) = 69$** : fonction **constante** (cas particulier de fonction affine avec $a = 0$ et $b = 69$).\n\n' +
        '**2. Comparaison des formules A et B**\n\n' +
        '- *Équation $f_A(x) = f_B(x)$ :*\n' +
        '$$\n' +
        '4{,}5x = 2{,}4x + 21 \\iff 2{,}1x = 21 \\iff x = \\frac{21}{2{,}1} = 10.\n' +
        '$$\n' +
        'Pour $10$ trajets, les formules A et B coûtent exactement le même prix ($45$ €).\n\n' +
        '- *Inéquation $f_B(x) < f_A(x)$ :*\n' +
        '$$\n' +
        '2{,}4x + 21 < 4{,}5x \\iff 21 < 2{,}1x \\iff x > 10.\n' +
        '$$\n' +
        'Le nombre de trajets étant entier, la formule B devient strictement plus économique que la formule A à partir de **$11$ trajets**.\n\n' +
        '**3. Comparaison des formules B et C**\n\n' +
        '- *Équation $f_B(x) = f_C(x)$ :*\n' +
        '$$\n' +
        '2{,}4x + 21 = 69 \\iff 2{,}4x = 48 \\iff x = \\frac{48}{2{,}4} = 20.\n' +
        '$$\n' +
        'Pour $20$ trajets, les formules B et C coûtent toutes deux $69$ €.\n\n' +
        '- *Inéquation $f_C(x) < f_B(x)$ :*\n' +
        '$$\n' +
        '69 < 2{,}4x + 21 \\iff 48 < 2{,}4x \\iff x > 20.\n' +
        '$$\n' +
        'Le forfait illimité C est donc strictement plus économique que la formule B à partir de **$21$ trajets**.\n\n' +
        '**4. Bilan complet et cas de $18$ trajets**\n\n' +
        'Puisque pour $x \\ge 21$ on a $f_C(x) < f_B(x) < f_A(x)$ et pour $x \\le 9$ on a $f_A(x) < f_B(x) < f_C(x)$ :\n' +
        '- de **$0$ à $9$ trajets** : la **formule A** est strictement la moins chère ;\n' +
        '- pour **$10$ trajets** : les **formules A et B** sont à égalité ($45$ €) ;\n' +
        '- de **$11$ à $19$ trajets** : la **formule B** est strictement la moins chère ;\n' +
        '- pour **$20$ trajets** : les **formules B et C** sont à égalité ($69$ €) ;\n' +
        '- à partir de **$21$ trajets** : la **formule C** est strictement la moins chère.\n\n' +
        'Pour $x = 18$ trajets, on conseille la **formule B** :\n' +
        '- $f_A(18) = 4{,}5 \\times 18 = 81$ € ;\n' +
        '- $f_B(18) = 2{,}4 \\times 18 + 21 = 43{,}20 + 21 = 64{,}20$ € ;\n' +
        '- $f_C(18) = 69$ €.\n' +
        'L’élève économise **$16{,}80$ €** par rapport à la formule A et **$4{,}80$ €** par rapport à la formule C.',
      agregNote:
        'Sur un graphique, la fonction « coût minimal » $x \\mapsto \\min(f_A(x), f_B(x), f_C(x))$ est représentée par l’enveloppe inférieure des trois droites : c’est une ligne brisée concave composée de trois segments de pentes décroissantes ($4{,}5$, puis $2{,}4$, puis $0$). Un modèle classique d’économie mathématique !'
    },
    {
      id: 'ex-3e-4-6',
      level: '3e',
      chapterId: '3e-4',
      title: 'Défi : impôt progressif par tranches et fonction affine par morceaux',
      difficulty: 4,
      duration: '25 min',
      tags: ['Fonctions affines', 'Affine par morceaux', 'Modélisation', 'Défi Majorant'],
      statement:
        'Dans un pays fictif, l’impôt annuel sur le revenu $I(x)$ (pour un revenu annuel imposable $x \\ge 0$, en euros) est calculé selon un **barème progressif par tranches** :\n\n' +
        '| Tranche de revenu annuel $x$ | Taux marginal d’imposition |\n' +
        '| --- | --- |\n' +
        '| Jusqu’à $12\\,000$ € ($0 \\le x \\le 12\\,000$) | $0\\,\\%$ |\n' +
        '| De $12\\,000$ € à $30\\,000$ € ($12\\,000 < x \\le 30\\,000$) | $10\\,\\%$ |\n' +
        '| Au-delà de $30\\,000$ € ($x > 30\\,000$) | $30\\,\\%$ |\n\n' +
        '*(Principe du barème progressif : seule la part du revenu comprise dans une tranche donnée est imposée au taux de cette tranche.)*\n\n' +
        '1. Calculer l’impôt $I(x)$ payé par trois contribuables dont les revenus annuels respectifs sont $10\\,000$ €, $25\\,000$ € et $45\\,000$ €.\n\n' +
        '2. Démontrer que $I$ est une **fonction affine par morceaux** définie sur $[0\\,;\\, +\\infty[$ par :\n' +
        '$$\n' +
        'I(x) = \\begin{cases}\n' +
        '0 & \\text{si } 0 \\le x \\le 12\\,000, \\\\\n' +
        '0{,}1x - 1\\,200 & \\text{si } 12\\,000 \\le x \\le 30\\,000, \\\\\n' +
        '0{,}3x - 7\\,200 & \\text{si } x \\ge 30\\,000.\n' +
        '\\end{cases}\n' +
        '$$\n' +
        'Vérifier que les formules se raccordent exactement aux seuils $x = 12\\,000$ et $x = 30\\,000$ (pas de « saut » brutal !).\n\n' +
        '3. **Déconstruire une idée reçue :** Un salarié gagnant $29\\,800$ € par an refuse une augmentation de $500$ € (qui porterait son revenu à $30\\,300$ €), persuadé qu’en « changeant de tranche » son revenu net après impôt ($R_{\\text{net}} = x - I(x)$) va diminuer.\n' +
        'Calculer son revenu net dans les deux situations et expliquer son erreur de raisonnement.\n\n' +
        '4. Déterminer le revenu annuel $x$ d’un contribuable qui paie exactement $3\\,900$ € d’impôt, puis calculer son **taux moyen d’imposition** $\\dfrac{I(x)}{x}$ (exprimé en pourcentage arrondi au dixième) et le comparer à son taux marginal de $30\\,\\%$.',
      hints: [
        'Pour un revenu $x > 30\\,000$, décomposer $x$ en trois morceaux : les $12\\,000$ € de la tranche 1 (impôt $0$ €), les $30\\,000 - 12\\,000 = 18\\,000$ € de la tranche 2 (impôt $10\\,\\% \\times 18\\,000 = 1\\,800$ €), et les $(x - 30\\,000)$ € de la tranche 3 (impôt $30\\,\\%$).',
        'Pour la question 4, comparer d’abord $3\\,900$ € à l’impôt maximal payé dans la deuxième tranche ($I(30\\,000) = 1\\,800$ €) afin de savoir quelle formule affine utiliser !'
      ],
      solution:
        '**1. Calcul de l’impôt pour trois revenus**\n\n' +
        '- Pour $x = 10\\,000$ € (tranche 1 uniquement) : **$I(10\\,000) = 0$ €**.\n' +
        '- Pour $x = 25\\,000$ € : les premiers $12\\,000$ € sont imposés à $0\\,\\%$ et les $25\\,000 - 12\\,000 = 13\\,000$ € suivants à $10\\,\\%$ :\n' +
        '$$\n' +
        'I(25\\,000) = 0{,}10 \\times 13\\,000 = 1\\,300\\text{ euros}.\n' +
        '$$\n' +
        '- Pour $x = 45\\,000$ € :\n' +
        '  - tranche 1 ($0$ à $12\\,000$ €) : $0$ € ;\n' +
        '  - tranche 2 ($12\\,000$ à $30\\,000$ €, largeur $18\\,000$ €) : $0{,}10 \\times 18\\,000 = 1\\,800$ € ;\n' +
        '  - tranche 3 ($30\\,000$ à $45\\,000$ €, excédent $15\\,000$ €) : $0{,}30 \\times 15\\,000 = 4\\,500$ €.\n' +
        '  Au total : **$I(45\\,000) = 1\\,800 + 4\\,500 = 6\\,300$ €**.\n\n' +
        '**2. Expressions affines par morceaux et raccordement**\n\n' +
        '- Si $0 \\le x \\le 12\\,000$, tout le revenu est dans la tranche à $0\\,\\%$, donc $I(x) = 0$.\n' +
        '- Si $12\\,000 \\le x \\le 30\\,000$, la part dans la tranche 2 vaut $x - 12\\,000$, donc :\n' +
        '$$\n' +
        'I(x) = 0{,}10(x - 12\\,000) = 0{,}1x - 1\\,200.\n' +
        '$$\n' +
        '- Si $x \\ge 30\\,000$, la tranche 2 est saturée ($1\\,800$ €) et la part dans la tranche 3 vaut $x - 30\\,000$, donc :\n' +
        '$$\n' +
        'I(x) = 1\\,800 + 0{,}30(x - 30\\,000) = 1\\,800 + 0{,}3x - 9\\,000 = 0{,}3x - 7\\,200.\n' +
        '$$\n' +
        '- *Vérification de continuité aux seuils :*\n' +
        '  - en $x = 12\\,000$ : $0{,}1 \\times 12\\,000 - 1\\,200 = 0$, ce qui raccorde la tranche 1 ;\n' +
        '  - en $x = 30\\,000$ : $0{,}1 \\times 30\\,000 - 1\\,200 = 1\\,800$ et $0{,}3 \\times 30\\,000 - 7\\,200 = 9\\,000 - 7\\,200 = 1\\,800$, ce qui raccorde exactement la tranche 2 et la tranche 3 !\n\n' +
        '**3. Revenu net avant et après augmentation**\n\n' +
        '- Pour $x = 29\\,800$ € (tranche 2) : $I(29\\,800) = 0{,}1 \\times 29\\,800 - 1\\,200 = 1\\,780$ €, d’où un revenu net de :\n' +
        '$$\n' +
        'R_{\\text{net}}(29\\,800) = 29\\,800 - 1\\,780 = 28\\,020\\text{ euros}.\n' +
        '$$\n' +
        '- Pour $x = 30\\,300$ € (tranche 3) : $I(30\\,300) = 0{,}3 \\times 30\\,300 - 7\\,200 = 9\\,090 - 7\\,200 = 1\\,890$ €, d’où un revenu net de :\n' +
        '$$\n' +
        'R_{\\text{net}}(30\\,300) = 30\\,300 - 1\\,890 = 28\\,410\\text{ euros}.\n' +
        '$$\n' +
        'Le salarié gagne en réalité **$+390$ € nets** ! Son erreur était de croire que tout son revenu passait à $30\\,\\%$, alors que seuls les $300$ € au-dessus de $30\\,000$ € sont imposés à $30\\,\\%$ (soit $90$ €), tandis que les $200$ € de $29\\,800$ à $30\\,000$ € restent imposés à $10\\,\\%$ (soit $20$ €) : son impôt n’augmente que de $110$ € pour $500$ € bruts de plus.\n\n' +
        '**4. Revenu pour $3\\,900$ € d’impôt et taux moyen**\n\n' +
        'L’impôt maximal en tranche 2 vaut $I(30\\,000) = 1\\,800$ €. Puisque $3\\,900 > 1\\,800$, ce contribuable se situe nécessairement dans la tranche 3 ($x > 30\\,000$). On résout donc :\n' +
        '$$\n' +
        '0{,}3x - 7\\,200 = 3\\,900 \\iff 0{,}3x = 11\\,100 \\iff x = \\frac{11\\,100}{0{,}3} = 37\\,000\\text{ euros}.\n' +
        '$$\n' +
        'Son taux moyen d’imposition vaut alors :\n' +
        '$$\n' +
        '\\frac{I(37\\,000)}{37\\,000} = \\frac{3\\,900}{37\\,000} = \\frac{39}{370} \\approx 0{,}1054 \\approx 10{,}5\\,\\%.\n' +
        '$$\n' +
        'Son taux moyen ($10{,}5\\,\\%$) est presque trois fois plus faible que son taux marginal ($30\\,\\%$) !',
      agregNote:
        'Un chef-d’œuvre de mathématiques citoyennes : la fonction $R_{\\text{net}}(x) = x - I(x)$ est affine par morceaux de pentes respectives $1$, $0{,}9$ et $0{,}7$ — toutes strictement positives ! Avec un barème progressif continu dont les taux restent inférieurs à $100\\,\\%$, une hausse de salaire augmente **mathématiquement toujours** le revenu net.'
    }
  );
})();
