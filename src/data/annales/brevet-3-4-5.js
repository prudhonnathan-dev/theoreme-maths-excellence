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
       SUJET 3 : BREVET (DNB) — POLYNÉSIE & ASIE (SUJET COMPLET)
       ===================================================================== */
    {
      id: 'dnb-polynesie-3',
      exam: 'brevet',
      track: 'Série Générale (DNB)',
      title: 'Brevet (DNB) — Polynésie & Asie (Sujet Complet)',
      session: 'Polynésie & Asie · Sujet Type Officiel',
      durationMinutes: 120,
      totalPoints: 100,
      difficulty: 'Standard DNB',
      themes: [
        'Vrai / Faux justifié',
        'Sphère, Boule & Section plane',
        'Fonction parabolique & Tableur',
        'Triangles semblables, Pythagore & Rampe PMR',
        'Scratch & Transformations du plan'
      ],
      overview:
        'Sujet typique des centres de **Polynésie et d’Asie**, réputé pour sa richesse conceptuelle (100 points, 5 exercices de 20 points). Il mobilise des compétences incontournables : **réfuter par contre-exemple ou prouver dans le cas général** (Exercice 1), raisonner dans l’**espace sphérique** (Exercice 2), exploiter une **fonction non linéaire** avec tableur et forme canonique guidée (Exercice 3), utiliser les **triangles semblables** dans un problème normatif concret (Exercice 4) et relier **Scratch aux transformations géométriques** (Exercice 5). **Conseil de l’Agrégé** : sur un Vrai/Faux, ne confondez jamais un exemple qui marche avec une démonstration !',
      exercises: [
        /* -------------------- EX 1 : VRAI / FAUX JUSTIFIÉ (20 pts) -------------------- */
        {
          number: 1,
          title: 'Affirmations Vrai / Faux entièrement justifiées',
          points: 20,
          recommendedTime: '20 min',
          themes: ['Calcul littéral', 'Pourcentages successifs', 'Probabilités', 'Agrandissement-réduction'],
          context:
            'Pour chacune des quatre affirmations suivantes, indiquer sur votre copie si elle est **VRAIE** ou **FAUSSE**, en **justifiant rigoureusement** votre réponse.\n\n*Rappel de méthode de l’Agrégé* : pour prouver qu’une affirmation générale est **fausse**, un seul **contre-exemple** bien calculé suffit ; pour prouver qu’elle est **vraie**, un raisonnement général ou une étude exhaustive de toutes les issues est indispensable.',
          svg: '',
          questions: [
            {
              label: '1',
              points: 5,
              statement:
                '**Affirmation 1** : « Pour tout nombre $x$, on a $(2x - 5)^2 = 4x^2 - 25$. »',
              decoding:
                'Piège algébrique numéro 1 au collège : confondre $(a - b)^2 = a^2 - 2ab + b^2$ avec $a^2 - b^2$ ! Dès qu’une égalité « pour tout $x$ » paraît suspecte, tester $x = 0$ ou $x = 1$ pour exhiber un contre-exemple instantané.',
              hint:
                'Tester la valeur $x = 0$ (ou $x = 1$) dans chacun des deux membres, et développer $(2x - 5)^2 = (2x - 5)(2x - 5)$ pour comprendre l’erreur.',
              solution:
                '**Affirmation 1 : FAUSSE.**\n\n- **Justification par contre-exemple** : choisissons $x = 0$.\n  - Membre de gauche : $(2 \\times 0 - 5)^2 = (-5)^2 = 25$.\n  - Membre de droite : $4 \\times 0^2 - 25 = -25$.\n  Comme $25 \\neq -25$, l’égalité n’est pas vraie pour tout nombre $x$.\n\n- **Explication algébrique complète** : en développant $(2x - 5)^2$ par double distributivité ou identité remarquable :\n$$(2x - 5)^2 = (2x - 5)(2x - 5) = 4x^2 - 10x - 10x + 25 = 4x^2 - 20x + 25 \\neq 4x^2 - 25$$',
              verification:
                'Pour $x = 1$ également : $(2 - 5)^2 = (-3)^2 = 9$, alors que $4(1)^2 - 25 = -21 \\neq 9$.',
              pitfalls:
                'Ne pas se contenter d’écrire « Faux, on a oublié le double produit » sans fournir soit le développement exact, soit un contre-exemple chiffré ! Attention aussi au piège du contre-exemple mal choisi : pour $x = 2{,}5$, les deux membres valent $0$ !'
            },
            {
              label: '2',
              points: 5,
              statement:
                '**Affirmation 2** : « Augmenter le prix d’un article de $20\\,\\%$, puis diminuer le nouveau prix obtenu de $20\\,\\%$, revient exactement au prix de départ. »',
              decoding:
                'Grand classique des **évolutions successives** : les pourcentages ne s’additionnent et ne se soustraient jamais ; ce sont les **coefficients multiplicateurs** qui se multiplient !',
              hint:
                'Tester sur un prix initial de $100\\text{ €}$, ou calculer le produit des deux coefficients multiplicateurs : $1{,}20 \\times 0{,}80$.',
              solution:
                '**Affirmation 2 : FAUSSE.**\n\n- **Démonstration par coefficients multiplicateurs** :\n  - Augmenter un prix de $20\\,\\%$ revient à le multiplier par $1 + \\dfrac{20}{100} = 1{,}20$.\n  - Diminuer le nouveau prix de $20\\,\\%$ revient à le multiplier par $1 - \\dfrac{20}{100} = 0{,}80$.\n  Globalement, le prix initial $P$ est multiplié par :\n$$1{,}20 \\times 0{,}80 = 0{,}96 = 1 - \\frac{4}{100}$$\n  Cela correspond à une **baisse globale de $4\\,\\%$** (et non à un retour au prix initial).\n\n- **Contre-exemple chiffré** : pour un article à $100\\text{ €}$, après $+20\\,\\%$ il coûte $120\\text{ €}$ ; puis $20\\,\\%$ de $120\\text{ €}$ vaut $24\\text{ €}$, donc le prix final est $120 - 24 = 96\\text{ €} \\neq 100\\text{ €}$.',
              verification:
                'Quel que soit l’ordre (baisse puis hausse ou hausse puis baisse), $0{,}80 \\times 1{,}20 = 1{,}20 \\times 0{,}80 = 0{,}96 < 1$.',
              pitfalls:
                'Croire intuitivement que $+20\\,\\%$ et $-20\\,\\%$ se compensent : la baisse de $20\\,\\%$ s’applique sur une base **plus élevée** ($120\\text{ €}$), elle retire donc plus d’euros que la hausse n’en avait ajouté !'
            },
            {
              label: '3',
              points: 5,
              statement:
                '**Affirmation 3** : « On lance deux fois de suite une pièce de monnaie équilibrée. La probabilité d’obtenir exactement une fois Pile et une fois Face est égale à $\\dfrac{1}{2}$. »',
              decoding:
                'Vigilance absolue sur l’**ordre des lancers** ! Les résultats « deux Piles », « deux Faces » et « un Pile et un Face » ne sont **pas** équiprobables car « un Pile et un Face » correspond à **deux** issues ordonnées distinctes.',
              hint:
                'Dresser la liste de toutes les issues ordonnées équiprobables lors de deux lancers (il y en a $2 \\times 2 = 4$) et compter celles qui contiennent exactement un Pile et un Face.',
              solution:
                '**Affirmation 3 : VRAIE.**\n\nLa pièce étant équilibrée, les $4$ issues ordonnées possibles lors de deux lancers successifs sont équiprobables (chacune a pour probabilité $\\dfrac{1}{2} \\times \\dfrac{1}{2} = \\dfrac{1}{4}$) :\n\n$$(\\text{Pile}\\,; \\text{Pile}) \\;;\\quad (\\text{Pile}\\,; \\text{Face}) \\;;\\quad (\\text{Face}\\,; \\text{Pile}) \\;;\\quad (\\text{Face}\\,; \\text{Face})$$\n\nParmi ces $4$ issues équiprobables, exactement **$2$** réalisent l’événement « obtenir une fois Pile et une fois Face » : $(\\text{Pile}\\,; \\text{Face})$ et $(\\text{Face}\\,; \\text{Pile})$.\n\nLa probabilité cherchée est donc :\n\n$$p = \\frac{2}{4} = \\frac{1}{2}$$',
              verification:
                'Somme des probabilités des $3$ cas : $P(\\text{2 Piles}) = \\dfrac{1}{4}$, $P(\\text{1 Pile, 1 Face}) = \\dfrac{2}{4} = \\dfrac{1}{2}$, $P(\\text{2 Faces}) = \\dfrac{1}{4}$ ; total $= 1$.',
              pitfalls:
                'Erreur historique célèbre (d’Alembert !) : penser qu’il n’y a que $3$ issues (« 2 Piles », « 2 Faces », « 1 de chaque ») et conclure à tort que la probabilité vaut $\\dfrac{1}{3}$. Toujours distinguer le 1er et le 2e lancer !'
            },
            {
              label: '4',
              points: 5,
              statement:
                '**Affirmation 4** : « Si l’on multiplie par $3$ toutes les dimensions d’un rectangle, alors son périmètre est multiplié par $3$ et son aire est multipliée par $6$. »',
              decoding:
                'Test direct du cours sur l’**agrandissement de rapport $k = 3$** : les longueurs (donc le périmètre) sont multipliées par $k = 3$, mais les **aires** sont multipliées par **$k^2 = 3^2 = 9$** (et non $2k = 6$ !).',
              hint:
                'Tester sur un rectangle simple de longueur $L$ et de largeur $\\ell$ (par exemple $L = 2\\text{ cm}$ et $\\ell = 1\\text{ cm}$) : que deviennent le périmètre et l’aire quand on triple $L$ et $\\ell$ ?',
              solution:
                '**Affirmation 4 : FAUSSE.**\n\nSoit un rectangle de longueur $L$ et de largeur $\\ell$. Si l’on multiplie ses dimensions par $k = 3$, les nouvelles dimensions sont $3L$ et $3\\ell$ :\n\n- **Périmètre** : $\\mathcal{P}\' = 2(3L + 3\\ell) = 3 \\times 2(L + \\ell) = 3\\mathcal{P}$. La première partie de l’affirmation est vraie.\n- **Aire** : $\\mathcal{A}\' = (3L) \\times (3\\ell) = 9 \\times (L \\times \\ell) = 9\\mathcal{A}$ (les aires sont multipliées par $k^2 = 3^2 = 9$, et **non par $6$**).\n\n*Contre-exemple numérique* : un rectangle de $2\\text{ cm}$ sur $1\\text{ cm}$ a pour aire $2\\text{ cm}^2$. En triplant ses dimensions, on obtient un rectangle de $6\\text{ cm}$ sur $3\\text{ cm}$, dont l’aire vaut $18\\text{ cm}^2 = 9 \\times 2\\text{ cm}^2$ (et non $6 \\times 2 = 12\\text{ cm}^2$).\n\nUne affirmation composée de deux propositions reliées par « et » étant fausse dès que l’une d’elles est fausse, **l’affirmation 4 est FAUSSE**.',
              verification:
                'Confirmer avec un carré de côté $1$ : aire $1 \\to$ côté $3$, aire $9 = 3^2 \\neq 6$.',
              pitfalls:
                'Confondre $3^2 = 9$ avec $3 \\times 2 = 6$, ou croire que l’affirmation est « à moitié vraie » : en mathématiques, si une partie d’un énoncé relié par « et » est fausse, toute l’affirmation est fausse.'
            }
          ]
        },

        /* -------------------- EX 2 : SPHÈRE & SECTION PLANE (20 pts) -------------------- */
        {
          number: 2,
          title: 'Géométrie dans l’espace — Aquarium sphérique et section plane',
          points: 20,
          recommendedTime: '25 min',
          themes: ['Sphère et boule', 'Section par un plan', 'Pythagore dans l’espace', 'Volumes & Litres'],
          context:
            'Un aquarium a la forme d’une boule de centre $O$ et de rayon $R = 13\\text{ cm}$, coupée dans sa partie supérieure par un plan horizontal situé à une distance $OH = 5\\text{ cm}$ au-dessus du centre $O$, formant ainsi une ouverture circulaire de centre $H$. On note $M$ un point situé sur le bord de cette ouverture.\n\n*Rappels* : $V_{\\text{boule}} = \\dfrac{4}{3}\\pi R^3$ ; $V_{\\text{cylindre}} = \\pi r^2 h$ ; $1\\text{ L} = 1\\,000\\text{ cm}^3$.',
          svg:
            '<svg viewBox="0 0 380 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Aquarium sphérique sectionné par un plan horizontal">' +
            '<rect width="380" height="260" rx="10" fill="#F8FAFC" stroke="#E2E8F0"/>' +
            '<circle cx="175" cy="142" r="96" fill="#EFF6FF" fill-opacity="0.55" stroke="none"/>' +
            '<path d="M 86.4 105 A 96 96 0 0 1 263.6 105" fill="none" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="5,4"/>' +
            '<path d="M 86.4 105 A 96 96 0 1 0 263.6 105" fill="none" stroke="#1E293B" stroke-width="2.3"/>' +
            '<ellipse cx="175" cy="142" rx="96" ry="18" fill="none" stroke="#94A3B8" stroke-width="1.2" stroke-dasharray="4,4"/>' +
            '<ellipse cx="175" cy="105" rx="88.6" ry="16" fill="#DBEAFE" fill-opacity="0.7" stroke="#0F766E" stroke-width="2.1"/>' +
            '<polygon points="175,142 175,105 263.6,105" fill="#FEF3C7" fill-opacity="0.75"/>' +
            '<rect x="175" y="105" width="11" height="11" fill="none" stroke="#1E293B" stroke-width="1.4"/>' +
            '<line x1="175" y1="142" x2="175" y2="105" stroke="#1E3A8A" stroke-width="2.1"/>' +
            '<line x1="175" y1="105" x2="263.6" y2="105" stroke="#0F766E" stroke-width="2.1"/>' +
            '<line x1="175" y1="142" x2="263.6" y2="105" stroke="#DC2626" stroke-width="2.1"/>' +
            '<circle cx="175" cy="142" r="3.4" fill="#0F172A"/>' +
            '<circle cx="175" cy="105" r="3.4" fill="#0F766E"/>' +
            '<circle cx="263.6" cy="105" r="3.4" fill="#DC2626"/>' +
            '<g font-family="system-ui, -apple-system, sans-serif" font-size="13.5" font-weight="700" fill="#0F172A">' +
            '<text x="157" y="150">O</text>' +
            '<text x="157" y="103" fill="#0F766E">H</text>' +
            '<text x="271" y="108" fill="#DC2626">M</text>' +
            '</g>' +
            '<g font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600">' +
            '<text x="128" y="129" fill="#1E3A8A">5 cm</text>' +
            '<text x="216" y="138" fill="#DC2626">R = 13 cm</text>' +
            '<text x="210" y="96" fill="#0F766E">r = HM</text>' +
            '<text x="268" y="246" font-size="11" font-weight="500" fill="#64748B">Section plane</text>' +
            '</g></svg>',
          questions: [
            {
              label: '1',
              points: 3,
              statement:
                'Quelle est la nature géométrique exacte de l’ouverture supérieure de l’aquarium ? Quelle est la nature du triangle $OHM$ ? Justifier brièvement.',
              decoding:
                'Question de cours sur les **sections de sphères** : la section d’une sphère de centre $O$ par un plan (à une distance inférieure au rayon) est toujours un **cercle** de centre $H$, pied de la perpendiculaire abaissée de $O$ sur ce plan $\\implies (OH) \\perp (HM)$.',
              hint:
                'Rappeler la nature de la section d’une sphère par un plan, puis indiquer pourquoi les droites $(OH)$ et $(HM)$ sont perpendiculaires.',
              solution:
                '- **Nature de l’ouverture** : la section d’une sphère par un plan passant à une distance strictement inférieure au rayon ($OH = 5\\text{ cm} < 13\\text{ cm}$) est un **cercle** (et la section de la boule pleine est un **disque**) de centre $H$.\n- **Nature du triangle $OHM$** : $H$ étant le centre de la section, la droite $(OH)$ est perpendiculaire au plan de section, donc perpendiculaire à toute droite de ce plan passant par $H$, en particulier à la droite $(HM)$.\n\n**L’ouverture supérieure est un cercle de centre $H$ et le triangle $OHM$ est rectangle en $H$.**',
              verification:
                'De plus, $M$ appartient à la sphère de centre $O$ et de rayon $13\\text{ cm}$, donc l’hypoténuse vaut exactement $OM = R = 13\\text{ cm}$.',
              pitfalls:
                'Dire que le triangle $OHM$ est « rectangle en $O$ » ! L’angle droit est toujours situé en $H$, le centre du cercle de section, jamais au centre $O$ de la sphère.'
            },
            {
              label: '2',
              points: 4,
              statement:
                'Calculer le rayon exact $HM$ de l’ouverture circulaire, puis calculer le périmètre de cette ouverture (arrondi au millimètre près).',
              decoding:
                'Dans le triangle $OHM$ rectangle en $H$, on connaît l’hypoténuse $OM = R = 13\\text{ cm}$ et un côté de l’angle droit $OH = 5\\text{ cm}$ $\\implies$ **théorème de Pythagore** (soustraction !). Puis périmètre du cercle $= 2\\pi r$.',
              hint:
                'Écrire $OM^2 = OH^2 + HM^2$, isoler $HM^2 = 13^2 - 5^2$, puis calculer $2 \\times \\pi \\times HM$.',
              solution:
                'Le point $M$ appartient à la sphère de centre $O$ et de rayon $13\\text{ cm}$, donc $OM = 13\\text{ cm}$.\n\nDans le triangle $OHM$ rectangle en $H$, d’après le **théorème de Pythagore** :\n\n$$OM^2 = OH^2 + HM^2$$\n\n$$13^2 = 5^2 + HM^2 \\iff 169 = 25 + HM^2 \\iff HM^2 = 169 - 25 = 144$$\n\nComme $HM > 0$, on obtient :\n\n$$HM = \\sqrt{144} = 12\\text{ cm}$$\n\nCalculons ensuite le périmètre $\\mathcal{P}$ du cercle de rayon $r = 12\\text{ cm}$ :\n\n$$\\mathcal{P} = 2 \\times \\pi \\times r = 2 \\times \\pi \\times 12 = 24\\pi\\text{ cm} \\approx 75{,}398\\text{ cm}$$\n\n**Le rayon exact de l’ouverture est $HM = 12\\text{ cm}$, et son périmètre vaut environ $75{,}4\\text{ cm}$ (arrondi au millimètre près).**',
              verification:
                '$(5\\,; 12\\,; 13)$ est un célèbre triplet pythagoricien ! Et $24 \\times 3{,}1416 \\approx 75{,}40\\text{ cm}$.',
              pitfalls:
                'Additionner $13^2 + 5^2$ au lieu de soustraire ! Bien repérer que $OM$ est l’**hypoténuse**, et que $HM$ doit être strictement inférieur au rayon de la sphère ($12 < 13$).'
            },
            {
              label: '3',
              points: 4,
              statement:
                'Calculer le volume exact (en fonction de $\\pi$, en $\\text{cm}^3$) de la boule entière de rayon $13\\text{ cm}$, puis son volume en litres arrondi au centième près.',
              decoding:
                'Application directe de $V_{\\text{boule}} = \\dfrac{4}{3}\\pi R^3$ avec $R = 13\\text{ cm}$ (attention : rayon au **cube**, pas au carré !), puis conversion $\\text{cm}^3 \\to \\text{L}$ en divisant par $1\\,000$.',
              hint:
                'Calculer $13^3 = 13 \\times 13 \\times 13 = 2\\,197$, multiplier par $\\dfrac{4}{3}\\pi$, puis diviser par $1\\,000$.',
              solution:
                'Le volume de la boule entière de rayon $R = 13\\text{ cm}$ est :\n\n$$V_{\\text{boule}} = \\frac{4}{3} \\times \\pi \\times R^3 = \\frac{4}{3} \\times \\pi \\times 13^3$$\n\nOr $13^3 = 169 \\times 13 = 2\\,197$, et $4 \\times 2\\,197 = 8\\,788$. Ainsi :\n\n$$V_{\\text{boule}} = \\frac{8\\,788}{3}\\pi\\text{ cm}^3 \\approx 9\\,202{,}772\\text{ cm}^3$$\n\nEn convertissant en litres ($1\\text{ L} = 1\\,000\\text{ cm}^3$) :\n\n$$V_{\\text{boule}} \\approx 9{,}2028\\text{ L}$$\n\n**Le volume exact de la boule entière est $\\dfrac{8\\,788}{3}\\pi\\text{ cm}^3$, soit environ $9{,}20\\text{ L}$ arrondis au centième de litre près.**',
              verification:
                'Encadrement : $\\dfrac{4}{3}\\pi \\approx 4{,}189$ et $4{,}189 \\times 2\\,197 \\approx 9\\,203\\text{ cm}^3 = 9{,}20\\text{ L}$.',
              pitfalls:
                'Oublier le cube ($R^2$ au lieu de $R^3$ donne un volume $13$ fois trop petit !), ou écrire $9{,}2\\text{ L}$ au lieu de $9{,}20\\text{ L}$ alors que la précision demandée est le **centième**.'
            },
            {
              label: '4',
              points: 4,
              statement:
                'On remplit l’aquarium d’un volume d’eau égal exactement aux $\\dfrac{3}{4}$ du volume de la boule entière. Montrer que ce volume d’eau vaut exactement $2\\,197\\pi\\text{ cm}^3$, puis en donner une valeur approchée en litres arrondie au dixième près.',
              decoding:
                'Simplification remarquable : $\\dfrac{3}{4} \\times \\dfrac{4}{3}\\pi R^3 = \\pi R^3$ ! Garder la forme exacte simplifie spectaculairement le calcul.',
              hint:
                'Multiplier $\\dfrac{3}{4}$ par $\\dfrac{4}{3}\\pi \\times 13^3$ : les fractions $\\dfrac{3}{4}$ et $\\dfrac{4}{3}$ sont inverses l’une de l’autre !',
              solution:
                'Calculons les $\\dfrac{3}{4}$ du volume exact de la boule :\n\n$$V_{\\text{eau}} = \\frac{3}{4} \\times V_{\\text{boule}} = \\frac{3}{4} \\times \\frac{4}{3}\\pi \\times 13^3 = 1 \\times \\pi \\times 13^3 = 2\\,197\\pi\\text{ cm}^3$$\n\nCalculons la valeur approchée en $\\text{cm}^3$ puis en litres :\n\n$$V_{\\text{eau}} = 2\\,197\\pi\\text{ cm}^3 \\approx 6\\,902{,}08\\text{ cm}^3 \\approx 6{,}902\\text{ L}$$\n\n**Le volume d’eau vaut exactement $2\\,197\\pi\\text{ cm}^3$, soit environ $6{,}9\\text{ L}$ arrondis au dixième près.**',
              verification:
                '$\\dfrac{3}{4} \\times 9{,}2028\\text{ L} = 6{,}9021\\text{ L} \\approx 6{,}9\\text{ L}$. Parfaitement cohérent !',
              pitfalls:
                'Partir de l’arrondi $9{,}20\\text{ L}$ pour « montrer » une valeur exacte en fonction de $\\pi$ : une démonstration d’égalité exacte exige impérativement le calcul exact avec $\\pi$.'
            },
            {
              label: '5',
              points: 5,
              statement:
                'Pour nettoyer l’aquarium, on transvase l’intégralité de cette eau ($2\\,197\\pi\\text{ cm}^3$) dans un seau cylindrique vide de rayon $r_s = 10\\text{ cm}$ et de hauteur $H_s = 25\\text{ cm}$. L’eau va-t-elle déborder ? Si non, calculer la hauteur **exacte** (en cm) atteinte par l’eau dans le seau.',
              decoding:
                'Comparer $V_{\\text{eau}}$ au volume total du seau $V_{\\text{seau}} = \\pi r_s^2 H_s$ (les deux étant des multiples de $\\pi$, la comparaison est immédiate !). Puis résoudre $\\pi r_s^2 h = 2\\,197\\pi$ où $\\pi$ se simplifie !',
              hint:
                'Calculer $V_{\\text{seau}} = \\pi \\times 10^2 \\times 25 = 2\\,500\\pi\\text{ cm}^3$, comparer à $2\\,197\\pi\\text{ cm}^3$, puis diviser par $100\\pi$ pour trouver la hauteur $h$.',
              solution:
                '- **Comparaison des volumes** : calculons le volume exact du seau cylindrique :\n$$V_{\\text{seau}} = \\pi \\times r_s^2 \\times H_s = \\pi \\times 10^2 \\times 25 = 2\\,500\\pi\\text{ cm}^3$$\nComme $2\\,197\\pi < 2\\,500\\pi$ (car $2\\,197 < 2\\,500$), le volume d’eau est strictement inférieur à la capacité du seau : **l’eau ne déborde pas**.\n\n- **Hauteur exacte $h$ de l’eau dans le seau** : l’eau occupe un cylindre de rayon $10\\text{ cm}$ et de hauteur $h$ (en cm), dont le volume vaut $\\pi \\times 10^2 \\times h = 100\\pi h$. On résout :\n$$100\\pi h = 2\\,197\\pi$$\nEn divisant les deux membres par $100\\pi \\neq 0$ :\n$$h = \\frac{2\\,197}{100} = 21{,}97\\text{ cm}$$\n\n**L’eau ne déborde pas et atteint une hauteur exacte de $21{,}97\\text{ cm}$ dans le seau.**',
              verification:
                '$21{,}97\\text{ cm} < 25\\text{ cm}$, ce qui confirme que le seau n’est pas plein (il reste $3{,}03\\text{ cm}$ de marge) ; et $\\pi \\times 10^2 \\times 21{,}97 = 2\\,197\\pi\\text{ cm}^3$.',
              pitfalls:
                'Utiliser la valeur approchée $6{,}9\\text{ L} = 6\\,900\\text{ cm}^3$ et diviser par $314$ : cela empêcherait de trouver la **valeur exacte** $21{,}97\\text{ cm}$ et donnerait un résultat approximatif ($21{,}96\\text{ cm}$).'
            }
          ]
        },

        /* -------------------- EX 3 : FONCTION PARABOLIQUE & TABLEUR (20 pts) -------------------- */
        {
          number: 3,
          title: 'Étude d’une fonction non linéaire — Trajectoire parabolique d’un ballon',
          points: 20,
          recommendedTime: '25 min',
          themes: ['Fonction du second degré', 'Tableur', 'Image & Antécédent', 'Maximum', 'Équation'],
          context:
            'Lors d’un match de rugby, un joueur frappe un ballon. La hauteur $h(t)$ du ballon au-dessus du sol (en mètres), en fonction du temps $t$ écoulé depuis la frappe (en secondes, $t \\ge 0$), est modélisée par la fonction :\n\n$$h(t) = -5t^2 + 20t + 1{,}6$$\n\nOn a utilisé un tableur pour obtenir le tableau de valeurs suivant :\n\n| | A | B | C | D | E | F | G | H | I | J | K |\n| :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |\n| **1** | **$t$ (s)** | $0$ | $0{,}5$ | $1$ | $1{,}5$ | $2$ | $2{,}5$ | $3$ | $3{,}5$ | $4$ | $4{,}1$ |\n| **2** | **$h(t)$ (m)** | $1{,}6$ | $10{,}35$ | $16{,}6$ | $20{,}35$ | $21{,}6$ | $20{,}35$ | $16{,}6$ | $10{,}35$ | $1{,}6$ | $-0{,}45$ |',
          svg: '',
          questions: [
            {
              label: '1',
              points: 3,
              statement:
                'Quelle formule a été saisie dans la cellule `B2` du tableur avant d’être étirée vers la droite jusqu’en `K2` ?',
              decoding:
                'Formule de tableur traduisant $-5t^2 + 20t + 1{,}6$ avec $t$ stocké dans la cellule `B1` : ne pas oublier le signe `=` initial ni les symboles de multiplication explicites !',
              hint:
                'Remplacer $t$ par `B1`, utiliser le symbole de multiplication et la puissance `^2` (ou `B1` multiplié par `B1`), et commencer par `=`.',
              solution:
                'La valeur de $t$ étant contenue dans la cellule `B1`, la formule à saisir dans `B2` est :\n\n```text\n=-5*B1^2+20*B1+1,6\n```\n\n*(Les écritures équivalentes $\\texttt{=-5*B1*B1+20*B1+1,6}$ ou avec point décimal `1.6` selon la langue du logiciel sont également acceptées.)*',
              verification:
                'En étirant vers la droite jusqu’en `F2` (où `F1` vaut $2$), la formule devient $\\texttt{=-5*F1\\textasciicircum 2+20*F1+1,6}$, qui calcule $-5(4) + 40 + 1{,}6 = 21{,}6$, conforme au tableau !',
              pitfalls:
                'Écrire `=-5B1^2+20B1+1,6` en omettant le signe de multiplication, ou écrire $\\texttt{=-5*t\\textasciicircum 2+20*t+1,6}$ (le tableur ne connaît pas la variable `t`, uniquement la référence de cellule `B1`).'
            },
            {
              label: '2',
              points: 4,
              statement:
                'Calculer l’image de $0$ par la fonction $h$, puis l’image de $1{,}2$ par $h$. Interpréter concrètement la valeur $h(0)$ dans le contexte de l’exercice.',
              decoding:
                'Calculer l’**image** d’un nombre $a$ par $h$, c’est remplacer $t$ par $a$ dans l’expression $h(t) = -5t^2 + 20t + 1{,}6$. Attention à la priorité du carré : $-5t^2$ signifie $-5 \\times (t^2)$, jamais $(-5t)^2$ !',
              hint:
                'Calculer $h(0)$ puis $h(1{,}2) = -5 \\times 1{,}2^2 + 20 \\times 1{,}2 + 1{,}6$ (avec $1{,}2^2 = 1{,}44$).',
              solution:
                '- **Image de $0$** :\n$$h(0) = -5 \\times 0^2 + 20 \\times 0 + 1{,}6 = 1{,}6$$\n*Interprétation concrète* : à l’instant initial $t = 0\\text{ s}$ (au moment exact où le joueur frappe le ballon), le ballon se situe à **$1{,}6\\text{ m}$ au-dessus du sol**.\n\n- **Image de $1{,}2$** :\n$$\\begin{aligned} h(1{,}2) &= -5 \\times (1{,}2)^2 + 20 \\times 1{,}2 + 1{,}6 \\\\ &= -5 \\times 1{,}44 + 24 + 1{,}6 \\\\ &= -7{,}2 + 25{,}6 \\\\ &= 18{,}4 \\end{aligned}$$\n\n**L’image de $0$ est $1{,}6$ (hauteur initiale de frappe : $1{,}6\\text{ m}$) et l’image de $1{,}2$ est $18{,}4$ (au bout de $1{,}2\\text{ s}$, le ballon est à $18{,}4\\text{ m}$ d’altitude).**',
              verification:
                'Dans le tableau, $h(1) = 16{,}6$ et $h(1{,}5) = 20{,}35$ : notre valeur $h(1{,}2) = 18{,}4$ est bien comprise entre $16{,}6$ et $20{,}35$ !',
              pitfalls:
                'Calculer $(-5 \\times 1{,}2)^2 = (-6)^2 = +36$ au lieu de $-5 \\times (1{,}2^2) = -7{,}2$ ! Le carré ne s’applique qu’à $t$, pas au facteur $-5$.'
            },
            {
              label: '3',
              points: 4,
              statement:
                'À l’aide du tableau, donner deux antécédents de $16{,}6$ par la fonction $h$. Vérifier ensuite par le calcul que $h(4) = 1{,}6$ et interpréter concrètement ce résultat.',
              decoding:
                'Lire un **antécédent** dans un tableau : repérer $16{,}6$ dans la **ligne 2** ($h(t)$) et lire les valeurs correspondantes dans la **ligne 1** ($t$). Remarquer la symétrie de la parabole autour de $t = 2$ !',
              hint:
                'Repérer les deux colonnes où $h(t) = 16{,}6$, puis calculer $-5 \\times 4^2 + 20 \\times 4 + 1{,}6$.',
              solution:
                '- **Antécédents de $16{,}6$** : d’après la ligne 2 du tableau, $h(t) = 16{,}6$ dans la colonne D ($t = 1$) et dans la colonne H ($t = 3$). **Deux antécédents de $16{,}6$ par $h$ sont donc $1$ et $3$** (le ballon passe à $16{,}6\\text{ m}$ d’altitude à $t = 1\\text{ s}$ en montant, puis à $t = 3\\text{ s}$ en redescendant).\n\n- **Calcul de $h(4)$** :\n$$h(4) = -5 \\times 4^2 + 20 \\times 4 + 1{,}6 = -5 \\times 16 + 80 + 1{,}6 = -80 + 80 + 1{,}6 = 1{,}6$$\n*Interprétation concrète* : au bout de **$4\\text{ secondes}$**, le ballon repasse exactement à sa hauteur initiale de **$1{,}6\\text{ m}$** au-dessus du sol, lors de sa redescente.',
              verification:
                'La symétrie autour de $t = 2$ vérifie $h(2 - u) = h(2 + u)$ : ainsi $h(1) = h(3) = 16{,}6$ et $h(0) = h(4) = 1{,}6$. Parfait !',
              pitfalls:
                'Ne donner qu’un seul antécédent ($1$) en oubliant le second ($3$), ou oublier d’expliquer concrètement la signification de $h(4) = 1{,}6$.'
            },
            {
              label: '4',
              points: 4,
              statement:
                'Montrer que, pour tout nombre $t$, on a $h(t) = 21{,}6 - 5(t - 2)^2$. En déduire rigoureusement la hauteur maximale atteinte par le ballon et l’instant auquel elle est atteinte.',
              decoding:
                'Première partie : développer $21{,}6 - 5(t - 2)^2$ pour retrouver $-5t^2 + 20t + 1{,}6$. Seconde partie (raisonnement d’excellence préparant la Seconde) : **un carré est toujours positif ou nul**, donc $(t - 2)^2 \\ge 0 \\implies -5(t - 2)^2 \\le 0 \\implies h(t) \\le 21{,}6$ !',
              hint:
                'Développer $(t - 2)^2 = t^2 - 4t + 4$, multiplier par $-5$ (attention aux signes !), ajouter $21{,}6$. Puis utiliser le fait que $-5(t - 2)^2 \\le 0$ pour tout $t$.',
              solution:
                '- **Vérification de l’identité** : pour tout nombre $t$, développons le second membre :\n$$\\begin{aligned} 21{,}6 - 5(t - 2)^2 &= 21{,}6 - 5(t^2 - 4t + 4) \\\\ &= 21{,}6 - 5t^2 + 20t - 20 \\\\ &= -5t^2 + 20t + 1{,}6 \\\\ &= h(t) \\end{aligned}$$\n\n- **Déduction du maximum** : pour tout nombre réel $t$, un carré est toujours positif ou nul, donc $(t - 2)^2 \\ge 0$. En multipliant par $-5 < 0$, on obtient :\n$$-5(t - 2)^2 \\le 0 \\implies 21{,}6 - 5(t - 2)^2 \\le 21{,}6 \\implies h(t) \\le 21{,}6$$\nDe plus, cette borne $21{,}6$ est atteinte lorsque $(t - 2)^2 = 0$, c’est-à-dire pour **$t = 2$** ($h(2) = 21{,}6$).\n\n**La hauteur maximale atteinte par le ballon est exactement $21{,}6\\text{ m}$, atteinte à l’instant $t = 2\\text{ secondes}$.**',
              verification:
                'Cela confirme rigoureusement ce que suggérait le tableau ($21{,}6$ en colonne F pour $t = 2$), tout en prouvant que le ballon ne monte pas plus haut entre $1{,}5\\text{ s}$ et $2{,}5\\text{ s}$ !',
              pitfalls:
                'Attention à la distributivité de $-5$ sur $(t^2 - 4t + 4)$ : $-5 \\times (-4t) = +20t$ et $-5 \\times (+4) = -20$ ! De plus, un tableau de valeurs discret ne **prouve** jamais un maximum ; seule l’inégalité $h(t) \\le 21{,}6$ le démontre.'
            },
            {
              label: '5',
              points: 5,
              statement:
                'Donner un encadrement à $0{,}1\\text{ s}$ près de l’instant auquel le ballon touche le sol à l’aide du tableau, puis utiliser la forme de la question 4 pour résoudre $h(t) = 0$ et déterminer cet instant arrondi au centième de seconde près.',
              decoding:
                '« Le ballon touche le sol » $\\iff h(t) = 0$. Dans le tableau, $h(t)$ change de signe entre $4$ et $4{,}1$. Algébriquement, l’équation $21{,}6 - 5(t - 2)^2 = 0$ se ramène à $(t - 2)^2 = 4{,}32$ !',
              hint:
                'Isoler $(t - 2)^2 = \\dfrac{21{,}6}{5} = 4{,}32$, puis utiliser les solutions de $X^2 = a$ ($X = \\sqrt{a}$ ou $X = -\\sqrt{a}$) en ne gardant que la solution positive $t > 0$.',
              solution:
                '- **Encadrement à l’aide du tableau** : le ballon touche le sol lorsque $h(t) = 0$. Or d’après le tableau, $h(4) = 1{,}6 > 0$ et $h(4{,}1) = -0{,}45 < 0$. L’instant cherché est donc compris entre **$4\\text{ s}$ et $4{,}1\\text{ s}$**.\n\n- **Résolution exacte de $h(t) = 0$** : d’après la question 4 :\n$$\\begin{aligned} 21{,}6 - 5(t - 2)^2 &= 0 \\\\ 5(t - 2)^2 &= 21{,}6 \\\\ (t - 2)^2 &= \\frac{21{,}6}{5} = 4{,}32 \\end{aligned}$$\nComme $4{,}32 > 0$, cette équation admet deux solutions :\n$$t - 2 = \\sqrt{4{,}32} \\qquad \\text{ou} \\qquad t - 2 = -\\sqrt{4{,}32}$$\n$$t = 2 + \\sqrt{4{,}32} \\approx 4{,}0785 \\qquad \\text{ou} \\qquad t = 2 - \\sqrt{4{,}32} \\approx -0{,}0785$$\nComme le temps écoulé depuis la frappe est positif ($t \\ge 0$), on rejette la solution négative.\n\n**Le ballon touche le sol au bout de $t = 2 + \\sqrt{4{,}32} \\approx 4{,}08\\text{ secondes}$ (arrondi au centième près).**',
              verification:
                'Contrôle : $h(4{,}08) = -5 \\times 4{,}08^2 + 20 \\times 4{,}08 + 1{,}6 = -83{,}232 + 81{,}6 + 1{,}6 = -0{,}032 \\approx 0$, bien compris entre $4$ et $4{,}1$ !',
              pitfalls:
                'Oublier de mentionner pourquoi on écarte la racine négative $2 - \\sqrt{4{,}32} < 0$, ou arrondir $4{,}0785$ à $4{,}07$ au lieu de $4{,}08$.'
            }
          ]
        },

        /* -------------------- EX 4 : TRIANGLES SEMBLABLES & RAMPE PMR (20 pts) -------------------- */
        {
          number: 4,
          title: 'Triangles semblables, Pythagore et Trigonométrie — Norme d’une rampe PMR',
          points: 20,
          recommendedTime: '25 min',
          themes: ['Pourcentage de pente', 'Pythagore', 'Trigonométrie', 'Triangles semblables', 'Aires'],
          context:
            'Un collège aménage une rampe d’accès pour Personnes à Mobilité Réduite (PMR) afin de franchir une dénivellation verticale $BC = 0{,}60\\text{ m}$ ($60\\text{ cm}$).\n\nLa coupe de la rampe est modélisée par un triangle $ABC$ **rectangle en $C$**, avec une longueur horizontale au sol $AC = 12\\text{ m}$. Pour consolider l’ouvrage, un poteau vertical $[DE]$ (perpendiculaire au sol $[AC]$, avec $E \\in [AC]$ et $D \\in [AB]$) est implanté à une distance $AE = 4{,}5\\text{ m}$ du pied $A$ de la rampe.\n\n*Règlementation PMR* : pour une rampe de longueur supérieure à $2\\text{ m}$, la **pente** définie par $\\dfrac{\\text{dénivelé vertical}}{\\text{longueur horizontale}} = \\dfrac{BC}{AC}$ doit être **inférieure ou égale à $5\\,\\%$**, et l’angle d’inclinaison $\\widehat{BAC}$ doit être **inférieur ou égal à $3^\\circ$**.',
          svg:
            '<svg viewBox="0 0 460 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Schéma de la rampe PMR ABC avec poteau vertical DE">' +
            '<rect width="460" height="220" rx="10" fill="#F8FAFC" stroke="#E2E8F0"/>' +
            '<polygon points="40,175 410,175 410,65" fill="#EFF6FF" fill-opacity="0.7"/>' +
            '<polygon points="40,175 179,175 179,134" fill="#CCFBF1" fill-opacity="0.75"/>' +
            '<rect x="396" y="161" width="14" height="14" fill="none" stroke="#1E293B" stroke-width="1.5"/>' +
            '<rect x="167" y="163" width="12" height="12" fill="none" stroke="#0F766E" stroke-width="1.5"/>' +
            '<path d="M 88 175 A 48 48 0 0 0 85.9 161.4" fill="none" stroke="#DC2626" stroke-width="1.8"/>' +
            '<polygon points="40,175 410,175 410,65" fill="none" stroke="#1E293B" stroke-width="2.3"/>' +
            '<line x1="179" y1="175" x2="179" y2="134" stroke="#0F766E" stroke-width="2.6"/>' +
            '<circle cx="40" cy="175" r="3.4" fill="#0F172A"/>' +
            '<circle cx="410" cy="175" r="3.4" fill="#0F172A"/>' +
            '<circle cx="410" cy="65" r="3.4" fill="#0F172A"/>' +
            '<circle cx="179" cy="175" r="3.4" fill="#0F766E"/>' +
            '<circle cx="179" cy="134" r="3.4" fill="#0F766E"/>' +
            '<g font-family="system-ui, -apple-system, sans-serif" font-size="13.5" font-weight="700" fill="#0F172A">' +
            '<text x="24" y="182">A</text>' +
            '<text x="418" y="68">B</text>' +
            '<text x="418" y="182">C</text>' +
            '<text x="172" y="124" fill="#0F766E">D</text>' +
            '<text x="174" y="194" fill="#0F766E">E</text>' +
            '</g>' +
            '<g font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600">' +
            '<text x="86" y="194" fill="#0F766E">AE = 4,5 m</text>' +
            '<text x="260" y="198" fill="#1E3A8A">AC = 12 m</text>' +
            '<text x="342" y="124" fill="#1E3A8A">BC = 0,60 m</text>' +
            '<text x="186" y="156" fill="#0F766E">poteau</text>' +
            '<text x="18" y="28" font-size="11.5" font-weight="500" fill="#64748B">Schéma non à l\'échelle (hauteur exagérée pour la lisibilité)</text>' +
            '</g></svg>',
          questions: [
            {
              label: '1',
              points: 3,
              statement:
                'Calculer la pente de cette rampe exprimée en pourcentage. Respecte-t-elle la norme PMR sur la pente ?',
              decoding:
                'Appliquer exactement la formule donnée dans l’énoncé $\\dfrac{BC}{AC}$ (en vérifiant que $BC$ et $AC$ sont dans la **même unité**, ici le mètre), puis multiplier par $100$ pour exprimer en pourcentage.',
              hint:
                'Calculer $\\dfrac{0{,}60}{12}$ puis exprimer le résultat décimal en pourcentage et le comparer à $5\\,\\%$.',
              solution:
                'Les longueurs $BC = 0{,}60\\text{ m}$ et $AC = 12\\text{ m}$ sont toutes deux exprimées en mètres. La pente de la rampe vaut :\n\n$$\\text{pente} = \\frac{BC}{AC} = \\frac{0{,}60}{12} = 0{,}05 = \\frac{5}{100} = 5\\,\\%$$\n\nComme $5\\,\\% \\le 5\\,\\%$, **la rampe respecte exactement la norme PMR sur la pente**.',
              verification:
                '$5\\,\\%$ de $12\\text{ m}$ vaut $0{,}05 \\times 12 = 0{,}60\\text{ m}$. Exact !',
              pitfalls:
                'Mélanger centimètres et mètres ($\\dfrac{60}{12} = 5$ donnant $500\\,\\%$ !), ou écrire $0{,}05\\,\\%$ au lieu de $5\\,\\%$ !'
            },
            {
              label: '2',
              points: 4,
              statement:
                'Calculer la longueur inclinée $AB$ de la rampe (valeur exacte, puis arrondi au centimètre près).',
              decoding:
                'Triangle $ABC$ **rectangle en $C$**, deux côtés de l’angle droit connus $\\implies$ **théorème de Pythagore** pour calculer l’hypoténuse $AB$. Attention à l’arrondi « au centimètre près » = au **centième de mètre** !',
              hint:
                'Calculer $AB^2 = 12^2 + 0{,}60^2 = 144 + 0{,}36$, puis prendre la racine carrée et arrondir au centième de mètre.',
              solution:
                'Dans le triangle $ABC$ rectangle en $C$, d’après le **théorème de Pythagore** :\n\n$$AB^2 = AC^2 + BC^2 = 12^2 + 0{,}60^2 = 144 + 0{,}36 = 144{,}36$$\n\nComme $AB$ est une longueur positive :\n\n$$AB = \\sqrt{144{,}36}\\text{ m} \\approx 12{,}01499\\text{ m}$$\n\nLe chiffre des millièmes étant $4 < 5$, l’arrondi au centième de mètre (au centimètre près) est $12{,}01\\text{ m}$.\n\n**La longueur inclinée exacte est $\\sqrt{144{,}36}\\text{ m}$, soit environ $12{,}01\\text{ m}$ (arrondi au centimètre près).**',
              verification:
                '$12{,}01^2 = 144{,}2401$ et $12{,}02^2 = 144{,}4804$ ; $144{,}36$ est bien plus proche de $144{,}2401$ (écart $0{,}1199$) que de $144{,}4804$ (écart $0{,}1204$) !',
              pitfalls:
                'Piège de calcul subtil : $12{,}01499\\dots$ est très proche de $12{,}015$ mais **inférieur** à $12{,}015$, donc son arrondi au centième est bien **$12{,}01$** et non $12{,}02$ ! Attention aussi à $0{,}6^2 = 0{,}36$ (et non $3{,}6$).'
            },
            {
              label: '3',
              points: 4,
              statement:
                'Calculer la mesure de l’angle d’inclinaison $\\widehat{BAC}$, arrondie au dixième de degré près. La seconde condition de la norme PMR ($\\le 3^\\circ$) est-elle respectée ?',
              decoding:
                'Pour un angle très faible, utiliser les **valeurs exactes** $BC = 0{,}60$ et $AC = 12$ via la **tangente** (plutôt que le cosinus avec un $AB$ arrondi qui détruirait la précision !).',
              hint:
                'Dans $ABC$ rectangle en $C$, écrire $\\tan\\!\\left(\\widehat{BAC}\\right) = \\dfrac{BC}{AC} = 0{,}05$, puis calculer $\\arctan(0{,}05)$ en mode degrés.',
              solution:
                'Dans le triangle $ABC$ rectangle en $C$, utilisons la tangente de l’angle $\\widehat{BAC}$ (afin de n’utiliser que les données exactes) :\n\n$$\\tan\\!\\left(\\widehat{BAC}\\right) = \\frac{BC}{AC} = \\frac{0{,}60}{12} = 0{,}05$$\n\nÀ la calculatrice (mode degrés) :\n\n$$\\widehat{BAC} = \\arctan(0{,}05) \\approx 2{,}8624^\\circ$$\n\nArrondi au dixième de degré près, on obtient $\\widehat{BAC} \\approx 2{,}9^\\circ$.\n\nComme $2{,}9^\\circ \\le 3^\\circ$, **la seconde condition de la norme PMR est également respectée**.',
              verification:
                'Avec le sinus exact : $\\arcsin\\!\\left(\\dfrac{0{,}60}{\\sqrt{144{,}36}}\\right) \\approx 2{,}8624^\\circ$. Cohérence totale !',
              pitfalls:
                'Utiliser $\\cos(\\widehat{BAC}) \\approx \\dfrac{12}{12{,}01} \\approx 0{,}99917$ donnerait $\\arccos(0{,}99917) \\approx 2{,}34^\\circ$, une erreur énorme de plus de $0{,}5^\\circ$ due à l’arrondi de $AB$ ! Toujours préférer la formule trigonométrique utilisant les **données exactes de l’énoncé**.'
            },
            {
              label: '4',
              points: 4,
              statement:
                'Démontrer que les triangles $ADE$ et $ABC$ sont semblables.',
              decoding:
                'Critère royal des **triangles semblables** en 3e : il suffit de prouver que deux triangles ont **deux angles respectivement de même mesure** ! (Le troisième angle est alors automatiquement égal car la somme vaut $180^\\circ$.)',
              hint:
                'Repérer deux paires d’angles égaux dans les triangles $ADE$ et $ABC$ : un angle droit dans chacun, et un angle commun en $A$.',
              solution:
                'Comparons les angles des triangles $ADE$ et $ABC$ :\n\n1. Le poteau $[DE]$ étant perpendiculaire au sol $[AC]$, le triangle $ADE$ est rectangle en $E$, tandis que $ABC$ est rectangle en $C$. Donc :\n$$\\widehat{AED} = \\widehat{ACB} = 90^\\circ$$\n2. Les points $A, E, C$ sont alignés (dans cet ordre) et $A, D, B$ sont alignés (dans cet ordre), donc les deux triangles partagent l’angle au sommet $A$ :\n$$\\widehat{DAE} = \\widehat{BAC}$$\n\nOr, **si deux triangles ont deux angles respectivement de même mesure, alors ils sont semblables**.\n\n**Les triangles $ADE$ et $ABC$ sont donc semblables.**',
              verification:
                'Les sommets homologues se correspondent dans l’ordre exact : $A \\leftrightarrow A$, $D \\leftrightarrow B$, $E \\leftrightarrow C$.',
              pitfalls:
                'Dire simplement « ils ont la même forme » ou « d’après la figure » ne constitue pas une démonstration : il faut citer explicitement les **deux égalités d’angles** et la propriété de cours !'
            },
            {
              label: '5',
              points: 5,
              statement:
                'En déduire la hauteur exacte $DE$ du poteau de soutien (en mètres, puis en centimètres), puis calculer l’aire de revêtement antidérapant nécessaire pour recouvrir cette rampe sachant qu’elle mesure $1{,}40\\text{ m}$ de large (arrondie au dixième de $\\text{m}^2$).',
              decoding:
                'Conséquence directe des triangles semblables : les longueurs des côtés homologues sont **proportionnelles** ! Et la surface de la rampe est un rectangle de longueur inclinée $AB$ (et non $AC$ !) et de largeur $1{,}40\\text{ m}$.',
              hint:
                'Écrire $\\dfrac{DE}{BC} = \\dfrac{AE}{AC}$ pour trouver $DE$, puis multiplier la longueur inclinée exacte $AB = \\sqrt{144{,}36}\\text{ m}$ par $1{,}40\\text{ m}$.',
              solution:
                '- **Hauteur exacte $DE$ du poteau** : les triangles $ADE$ et $ABC$ étant semblables (sommets homologues $A \\leftrightarrow A$, $D \\leftrightarrow B$, $E \\leftrightarrow C$), leurs côtés homologues sont proportionnels :\n$$\\frac{DE}{BC} = \\frac{AE}{AC} \\implies \\frac{DE}{0{,}60} = \\frac{4{,}5}{12}$$\nD’où :\n$$DE = 0{,}60 \\times \\frac{4{,}5}{12} = 0{,}60 \\times 0{,}375 = 0{,}225\\text{ m} = 22{,}5\\text{ cm}$$\n\n- **Surface de revêtement antidérapant** : le tablier incliné de la rampe est un rectangle de longueur $AB = \\sqrt{144{,}36}\\text{ m}$ et de largeur $\\ell = 1{,}40\\text{ m}$. Son aire vaut :\n$$\\mathcal{A} = AB \\times \\ell = \\sqrt{144{,}36} \\times 1{,}40 \\approx 12{,}01499 \\times 1{,}40 \\approx 16{,}821\\text{ m}^2$$\n\n**Le poteau mesure exactement $0{,}225\\text{ m}$ (soit $22{,}5\\text{ cm}$) de haut, et il faut environ $16{,}8\\text{ m}^2$ de revêtement antidérapant (arrondi au dixième de $\\text{m}^2$).**',
              verification:
                'À $4{,}5\\text{ m}$ avec une pente de $5\\,\\%$, la hauteur vaut bien $5\\,\\% \\times 4{,}5 = 0{,}225\\text{ m} = 22{,}5\\text{ cm}$ ! Et $12{,}01 \\times 1{,}40 = 16{,}814 \\approx 16{,}8\\text{ m}^2$.',
              pitfalls:
                'Utiliser la longueur horizontale $AC = 12\\text{ m}$ au lieu de la longueur inclinée $AB$ pour la surface du revêtement (ici $12 \\times 1{,}40 = 16{,}8\\text{ m}^2$ donne par hasard le même arrondi au dixième, mais la démarche serait fautive aux yeux du jury !).'
            }
          ]
        },

        /* -------------------- EX 5 : SCRATCH & TRANSFORMATIONS (20 pts) -------------------- */
        {
          number: 5,
          title: 'Algorithmique Scratch — Rosace géométrique et transformations du plan',
          points: 20,
          recommendedTime: '30 min',
          themes: ['Scratch (bloc personnalisé)', 'Losange & Angles', 'Périmètre', 'Rotation, Symétrie, Translation'],
          context:
            'On souhaite tracer une rosace étoilée à l’aide du logiciel Scratch. On définit d’abord un bloc personnalisé `Losange` puis le script principal suivant :\n\n```scratch\ndéfinir Losange (côté)\nStylo en position d\'écriture\nRépéter 2 fois\n    Avancer de (côté) pas\n    Tourner de 60 degrés (sens antihoraire)\n    Avancer de (côté) pas\n    Tourner de 120 degrés (sens antihoraire)\nfin\nRelever le stylo\n```\n\n```scratch\nQuand le drapeau vert est cliqué\nEffacer tout\nAller à x: 0 y: 0\nS\'orienter à 90\nRépéter 6 fois\n    Losange (50)\n    Tourner de 60 degrés (sens antihoraire)\nfin\n```\n\nLe résultat obtenu à l’écran est représenté ci-dessous : les $6$ losanges tracés successivement autour du point $O(0\\,; 0)$ sont numérotés $L_1, L_2, L_3, L_4, L_5, L_6$.',
          svg:
            '<svg viewBox="0 0 360 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rosace Scratch de 6 losanges L1 à L6 autour de O">' +
            '<rect width="360" height="280" rx="10" fill="#F8FAFC" stroke="#E2E8F0"/>' +
            '<polygon points="180,140 234.0,140.0 261.0,93.2 207.0,93.2" fill="#DBEAFE" stroke="#1E3A8A" stroke-width="2.1"/>' +
            '<polygon points="180,140 207.0,93.2 180.0,46.5 153.0,93.2" fill="#CCFBF1" stroke="#0F766E" stroke-width="2"/>' +
            '<polygon points="180,140 153.0,93.2 99.0,93.2 126.0,140.0" fill="#EFF6FF" stroke="#1E293B" stroke-width="2"/>' +
            '<polygon points="180,140 126.0,140.0 99.0,186.8 153.0,186.8" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/>' +
            '<polygon points="180,140 153.0,186.8 180.0,233.5 207.0,186.8" fill="#EFF6FF" stroke="#1E293B" stroke-width="2"/>' +
            '<polygon points="180,140 207.0,186.8 261.0,186.8 234.0,140.0" fill="#F1F5F9" stroke="#475569" stroke-width="2"/>' +
            '<line x1="72" y1="140" x2="295" y2="140" stroke="#DC2626" stroke-width="1.2" stroke-dasharray="5,4"/>' +
            '<circle cx="180" cy="140" r="3.8" fill="#DC2626"/>' +
            '<circle cx="234" cy="140" r="3" fill="#1E3A8A"/>' +
            '<g font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" text-anchor="middle">' +
            '<text x="220.5" y="120" fill="#1E3A8A">L₁</text>' +
            '<text x="180" y="97" fill="#0F766E">L₂</text>' +
            '<text x="139.5" y="120" fill="#1E293B">L₃</text>' +
            '<text x="139.5" y="168" fill="#B45309">L₄</text>' +
            '<text x="180" y="191" fill="#1E293B">L₅</text>' +
            '<text x="220.5" y="168" fill="#475569">L₆</text>' +
            '<text x="171" y="156" font-size="12.5" fill="#DC2626">O</text>' +
            '<text x="246" y="154" font-size="12" fill="#1E3A8A">A₁</text>' +
            '<text x="308" y="144" font-size="11" font-weight="500" fill="#DC2626">(d)</text>' +
            '</g>' +
            '<text x="16" y="264" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" fill="#64748B">Sens antihoraire · Départ en O(0 ; 0), orienté vers la droite (90°)</text>' +
            '</svg>',
          questions: [
            {
              label: '1',
              points: 4,
              statement:
                'Justifier que l’appel `Losange (50)` trace effectivement un losange fermé de côté $50$ pas, et déterminer la mesure de chacun de ses quatre angles intérieurs.',
              decoding:
                'Un quadrilatère ayant **quatre côtés de même longueur** est un **losange**. Comme dans tout tracé Scratch, chaque angle intérieur est le **supplémentaire** ($180^\\circ - \\text{rotation}$) de l’angle de rotation du lutin !',
              hint:
                'Vérifier la somme des angles de rotation ($2 \\times (60^\\circ + 120^\\circ) = 360^\\circ$), compter les $4$ côtés égaux à $50$ pas, et calculer $180^\\circ - 60^\\circ$ et $180^\\circ - 120^\\circ$.',
              solution:
                'La boucle `Répéter 2 fois` du bloc `Losange (50)` fait tracer au lutin $2 \\times 2 = 4$ segments tous de même longueur **$50$ pas**.\n\nDe plus, la somme totale des angles de rotation vaut :\n\n$$2 \\times (60^\\circ + 120^\\circ) = 2 \\times 180^\\circ = 360^\\circ$$\n\nLe lutin revient donc exactement à son point de départ $O$ dans son orientation initiale : la figure est un quadrilatère fermé ayant $4$ côtés de même longueur, c’est donc bien un **losange de côté $50$ pas**.\n\nLes angles intérieurs sont les supplémentaires des angles de rotation extérieurs :\n- Après une rotation de $60^\\circ$ : angle intérieur $= 180^\\circ - 60^\\circ = 120^\\circ$ ;\n- Après une rotation de $120^\\circ$ : angle intérieur $= 180^\\circ - 120^\\circ = 60^\\circ$.\n\n**Le losange possède donc deux angles opposés de $60^\\circ$ (dont celui en $O$) et deux angles opposés de $120^\\circ$.**',
              verification:
                'Somme des quatre angles intérieurs : $60^\\circ + 120^\\circ + 60^\\circ + 120^\\circ = 360^\\circ$, conforme à tout quadrilatère.',
              pitfalls:
                'Oublier de vérifier que la figure se referme ($360^\\circ$) ou inverser les angles en $O$ et en $A_1$ : le premier virage (en $A_1$) est de $60^\\circ$, donc l’angle en $A_1$ mesure $120^\\circ$, et l’angle en $O$ mesure $60^\\circ$ !'
            },
            {
              label: '2',
              points: 4,
              statement:
                'Expliquer pourquoi les $6$ losanges sont exactement jointifs autour du point $O$ sans aucun recouvrement. Calculer la distance totale (en pas) parcourue par le lutin stylo posé lors de l’exécution du script principal.',
              decoding:
                'L’angle intérieur de chaque losange au sommet $O$ est **$60^\\circ$**, et le script fait tourner le lutin de **$60^\\circ$** après chaque losange ($6 \\times 60^\\circ = 360^\\circ$). Pour la distance stylo posé, compter tous les segments tracés par les $6$ appels !',
              hint:
                'Comparer l’angle au sommet $O$ ($60^\\circ$) à l’angle de rotation entre deux losanges ($60^\\circ$), puis calculer $6 \\times (4 \\times 50)$.',
              solution:
                '- **Assemblage parfait autour de $O$** : à la fin de `Losange (50)`, le lutin est revenu en $O$ avec son orientation de départ, et l’angle intérieur du losange au point $O$ mesure exactement **$60^\\circ$**. En tournant ensuite de **$60^\\circ$** dans le sens antihoraire, le premier côté du losange suivant se superpose exactement au dernier côté du losange précédent. Après $6$ répétitions, on couvre exactement $6 \\times 60^\\circ = 360^\\circ$ : **les $6$ losanges sont donc bord à bord autour de $O$, sans vide ni chevauchement**.\n\n- **Distance totale parcourue stylo posé** : chaque losange fait avancer le lutin de $4 \\times 50 = 200\\text{ pas}$. Sur $6$ losanges, le lutin parcourt :\n$$D = 6 \\times 200 = 1\\,200\\text{ pas}$$',
              verification:
                'Dans la boucle principale, `Losange (50)` s’exécute $6$ fois ; chaque appel exécute $2$ fois deux avances de $50$ pas $= 4 \\times 50 = 200$ pas, soit $1\\,200$ pas.',
              pitfalls:
                'Ne compter que $2$ avances par losange en oubliant la boucle `Répéter 2 fois` à l’intérieur de `Losange` ($6 \\times 100 = 600$ pas serait faux pour la distance parcourue !).'
            },
            {
              label: '3',
              points: 4,
              statement:
                'Déterminer le **périmètre du contour extérieur** de la rosace complète (en pas). Expliquer pourquoi ce périmètre est strictement inférieur à la distance parcourue calculée à la question 2.',
              decoding:
                'Attention à ne pas confondre **longueur totale de trait tracé** (avec segments intérieurs parcourus deux fois !) et **périmètre du contour extérieur** de la figure.',
              hint:
                'Compter le nombre de côtés de longueur $50$ situés sur le bord extérieur de l’étoile ($2$ côtés extérieurs par losange), et identifier les segments intérieurs qui ne font pas partie du périmètre.',
              solution:
                'Chacun des $6$ losanges possède $4$ côtés de $50$ pas :\n- **$2$ côtés intérieurs** issus du centre $O$, partagés avec les losanges voisins (et donc parcourus deux fois chacun par le lutin : $6$ rayons intérieurs $\\times 2 = 12$ trajets de $50$ pas $= 600$ pas) ;\n- **$2$ côtés extérieurs** formant le contour de l’étoile.\n\nLe contour extérieur est donc constitué de $6 \\times 2 = 12$ segments de $50$ pas chacun. Son périmètre vaut :\n\n$$\\mathcal{P}_{\\text{extérieur}} = 12 \\times 50 = 600\\text{ pas}$$\n\nCe périmètre ($600$ pas) est la moitié de la distance parcourue par le lutin ($1\\,200$ pas) car **les $6$ segments intérieurs issus de $O$ ne font pas partie du contour extérieur** et sont chacun repassés deux fois.',
              verification:
                'Décomposition exacte des $1\\,200$ pas : $600$ pas sur le contour extérieur $+ 600$ pas sur les $6$ segments intérieurs tracés en double $= 1\\,200$ pas.',
              pitfalls:
                'Répondre $1\\,200$ pas pour le périmètre extérieur ! Un périmètre ne compte jamais les arêtes situées à l’intérieur d’une figure.'
            },
            {
              label: '4',
              points: 4,
              statement:
                'Préciser la transformation géométrique (nature et éléments caractéristiques complets) qui transforme :\n- a) le losange $L_1$ en le losange $L_2$ ;\n- b) le losange $L_1$ en le losange $L_4$ ;\n- c) le losange $L_1$ en le losange $L_6$ par une **symétrie axiale**.',
              decoding:
                'Au Brevet, une transformation géométrique n’est complète que si **tous ses éléments caractéristiques** sont cités : centre + angle + sens (rotation), centre (symétrie centrale), axe nommé (symétrie axiale).',
              hint:
                'a) Chaque passage d’un losange au suivant correspond à l’instruction `Tourner de 60 degrés (sens antihoraire)`. b) $3 \\times 60^\\circ = 180^\\circ$ ! c) Observer la droite horizontale $(d) = (OA_1)$ tracée en pointillés rouges.',
              solution:
                '- **a) De $L_1$ à $L_2$** : c’est la **rotation de centre $O$, d’angle $60^\\circ$ dans le sens antihoraire**.\n- **b) De $L_1$ à $L_4$** : on effectue $3$ rotations successives de $60^\\circ$, soit une **rotation de centre $O$ et d’angle $180^\\circ$**, ce qui correspond exactement à la **symétrie centrale de centre $O$**.\n- **c) De $L_1$ à $L_6$** : c’est la **symétrie axiale d’axe la droite horizontale $(d)$** (c’est-à-dire la droite $(OA_1)$ passant par le côté commun à $L_1$ et $L_6$).',
              verification:
                'Sur la figure SVG, $L_1$ et $L_4$ sont parfaitement opposés par rapport à $O$ (symétrie centrale), et $L_6$ est le miroir exact de $L_1$ par rapport à l’axe horizontal $(d)$.',
              pitfalls:
                'Oublier le **sens** (horaire ou antihoraire) pour la rotation de $60^\\circ$ ! Une rotation sans sens précisé perd systématiquement la moitié des points.'
            },
            {
              label: '5',
              points: 4,
              statement:
                'On souhaite modifier le script principal pour tracer une **frise horizontale** de $4$ losanges identiques à $L_1$, chacun étant l’image du précédent par la **translation** de $120$ pas vers la droite (sans aucune rotation). Écrire la nouvelle boucle `Répéter 4 fois` du script principal.',
              decoding:
                'Puisque le bloc `Losange (50)` relève le stylo à la fin et ramène le lutin à son point de départ orienté à $90^\\circ$ (vers la droite), il suffit de remplacer `Tourner de 60 degrés` par un déplacement horizontal de $120$ pas vers la droite !',
              hint:
                'À la fin de `Losange (50)`, le stylo est déjà relevé et le lutin regarde vers la droite ($90^\\circ$). Quelle instruction le déplace de $120$ pas vers la droite sans tracer de trait ?',
              solution:
                'Comme le bloc `Losange (50)` termine avec le **stylo relevé** et le lutin revenu à son orientation initiale ($90^\\circ$, soit vers la droite), il suffit d’ajouter un déplacement de $120$ pas vers la droite (via `Avancer de 120 pas` ou `Ajouter 120 à x`) à la place de la rotation :\n\n```scratch\nRépéter 4 fois\n    Losange (50)\n    Avancer de 120 pas\nfin\n```\n\n*(L’instruction `Ajouter 120 à x` à la place de `Avancer de 120 pas` produit exactement la même translation horizontale vers la droite.)*',
              verification:
                'La largeur horizontale d’un losange $L_1$ vaut $50 + 50\\cos(60^\\circ) = 50 + 25 = 75$ pas $< 120$ pas : les $4$ losanges de la frise sont donc bien séparés et espacés régulièrement !',
              pitfalls:
                'Oublier de vérifier l’état du stylo (ici `Relever le stylo` est déjà présent en fin de `Losange`, donc aucun trait parasite n’est tracé pendant l’avance de $120$ pas) ou laisser `Tourner de 60 degrés` dans la boucle.'
            }
          ]
        }
      ]
    },

    /* =====================================================================
       SUJET 4 : BREVET (DNB) — ANTILLES-GUYANE & NOUVELLE-CALÉDONIE
       ===================================================================== */
    {
      id: 'dnb-antilles-4',
      exam: 'brevet',
      track: 'Série Générale (DNB)',
      title: 'Brevet (DNB) — Antilles-Guyane & Nouvelle-Calédonie (Sujet Complet)',
      session: 'Antilles-Guyane & Nouvelle-Calédonie · Sujet Type Officiel',
      durationMinutes: 120,
      totalPoints: 100,
      difficulty: 'Standard DNB',
      themes: [
        'Notation scientifique & Astronomie',
        'Probabilités composées & Fréquences',
        'Algèbre & Géométrie couplées',
        'Navigation maritime & Trigonométrie',
        'Pyramide régulière & Tronc de pyramide'
      ],
      overview:
        'Sujet inspiré des annales d’**Antilles-Guyane et de Nouvelle-Calédonie** (100 points, 5 exercices de 20 points). Ce sujet valorise les **situations ancrées dans le réel** (astronomie, navigation en milles nautiques, aménagement paysager, flacon pyramidal) et teste votre capacité à articuler **calcul algébrique et géométrie**. **Conseil de l’Agrégé** : surveillez de près les conversions d’unités de temps (heures décimales $\\leftrightarrow$ h-min-s) et l’astuce de hauteur restante sur la pyramide ($SO\' = SO - OO\'$) !',
      exercises: [
        /* -------------------- EX 1 : ASTRONOMIE & NOTATION SCIENTIFIQUE (20 pts) -------------------- */
        {
          number: 1,
          title: 'Notation scientifique, astronomie et proportionnalité',
          points: 20,
          recommendedTime: '20 min',
          themes: ['Notation scientifique', 'Puissances de 10', 'Vitesse de la lumière', 'Échelles & Proportionnalité'],
          context:
            'On dispose des données astronomiques approchées suivantes concernant notre Système solaire :\n\n- Distance moyenne Terre–Soleil : $d_{TS} = 1{,}5 \\times 10^8\\text{ km}$ ;\n- Distance moyenne Neptune–Soleil : $d_{NS} = 4{,}5 \\times 10^9\\text{ km}$ ;\n- Vitesse de la lumière dans le vide : $c = 3 \\times 10^5\\text{ km/s}$ ;\n- Rayon du Soleil : $R_S = 6{,}96 \\times 10^5\\text{ km}$.',
          svg: '',
          questions: [
            {
              label: '1',
              points: 4,
              statement:
                'Écrire en notation décimale (écriture usuelle) la distance Terre–Soleil en kilomètres, puis convertir cette distance en mètres en **notation scientifique**.',
              decoding:
                'Maîtrise des puissances de $10$ et conversion d’unités : $1\\text{ km} = 1\\,000\\text{ m} = 10^3\\text{ m}$, donc on ajoute $3$ à l’exposant !',
              hint:
                'Multiplier $1{,}5$ par $10^8 = 100\\,000\\,000$, puis multiplier $1{,}5 \\times 10^8$ par $10^3$ en utilisant $10^8 \\times 10^3 = 10^{11}$.',
              solution:
                '- **Écriture décimale en kilomètres** :\n$$d_{TS} = 1{,}5 \\times 10^8\\text{ km} = 150\\,000\\,000\\text{ km}$$\n*(soit $150$ millions de kilomètres)*.\n\n- **Conversion en mètres en notation scientifique** : comme $1\\text{ km} = 10^3\\text{ m}$ :\n$$d_{TS} = 1{,}5 \\times 10^8 \\times 10^3\\text{ m} = 1{,}5 \\times 10^{8+3}\\text{ m} = 1{,}5 \\times 10^{11}\\text{ m}$$\nComme $1 \\le 1{,}5 < 10$, l’expression $1{,}5 \\times 10^{11}\\text{ m}$ est bien en notation scientifique.',
              verification:
                '$150\\,000\\,000\\text{ km} = 150\\,000\\,000\\,000\\text{ m}$ ($150$ milliards de mètres, soit $1{,}5$ suivi de $11$ rangs $= 1{,}5 \\times 10^{11}$).',
              pitfalls:
                'Écrire $150\\,000\\,000\\,0$ (un zéro de trop en ajoutant $8$ zéros après $15$ au lieu de décaler la virgule de $8$ rangs !) ou soustraire $3$ à l’exposant au lieu d’ajouter $3$ (en mètres, le nombre est plus grand !).'
            },
            {
              label: '2',
              points: 4,
              statement:
                'Calculer le temps mis par un rayon lumineux issu du Soleil pour atteindre la Terre (en secondes, puis exprimé en minutes et secondes).',
              decoding:
                'Appliquer $t = \\dfrac{d}{v}$ avec les notations scientifiques en vérifiant les unités ($\\text{km}$ et $\\text{km/s} \\implies \\text{s}$), puis convertir en minutes et secondes par division euclidienne par $60$.',
              hint:
                'Calculer $\\dfrac{1{,}5 \\times 10^8}{3 \\times 10^5} = 0{,}5 \\times 10^3 = 500\\text{ s}$, puis effectuer la division euclidienne de $500$ par $60$.',
              solution:
                'La lumière se déplace à la vitesse constante $c = 3 \\times 10^5\\text{ km/s}$. La durée $t$ du trajet Soleil–Terre vaut :\n\n$$t = \\frac{d_{TS}}{c} = \\frac{1{,}5 \\times 10^8}{3 \\times 10^5} = \\frac{1{,}5}{3} \\times 10^{8 - 5} = 0{,}5 \\times 10^3 = 500\\text{ s}$$\n\nConvertissons $500\\text{ s}$ en minutes et secondes grâce à la division euclidienne par $60$ :\n\n$$500 = 60 \\times 8 + 20$$\n\n**La lumière du Soleil met $500\\text{ secondes}$, soit $8\\text{ minutes}$ et $20\\text{ secondes}$, pour atteindre la Terre.**',
              verification:
                '$8 \\times 60 + 20 = 480 + 20 = 500\\text{ s}$, et $500 \\times 300\\,000 = 150\\,000\\,000\\text{ km}$. Exact !',
              pitfalls:
                'Trouver $500\\text{ s} \\approx 8{,}33\\text{ min}$ et écrire « $8\\text{ min } 33\\text{ s}$ » ! La partie décimale $0{,}333\\dots$ d’une minute correspond à $\\dfrac{1}{3} \\times 60 = 20\\text{ s}$, pas $33\\text{ s}$ !'
            },
            {
              label: '3',
              points: 4,
              statement:
                'Combien de fois la planète Neptune est-elle plus éloignée du Soleil que la Terre ? En déduire le temps (exprimé en heures et minutes) mis par la lumière du Soleil pour atteindre Neptune.',
              decoding:
                '« Combien de fois plus grand » $\\implies$ quotient $\\dfrac{d_{NS}}{d_{TS}}$. Ensuite, utiliser la **proportionnalité** entre distance et temps à vitesse constante ($t_{NS} = 30 \\times t_{TS}$) !',
              hint:
                'Calculer $\\dfrac{4{,}5 \\times 10^9}{1{,}5 \\times 10^8} = 30$, puis multiplier $500\\text{ s}$ (ou $8\\text{ min } 20\\text{ s}$) par $30$.',
              solution:
                '- **Rapport des distances** :\n$$\\frac{d_{NS}}{d_{TS}} = \\frac{4{,}5 \\times 10^9}{1{,}5 \\times 10^8} = \\frac{4{,}5}{1{,}5} \\times 10^{9 - 8} = 3 \\times 10^1 = 30$$\n**Neptune est $30$ fois plus éloignée du Soleil que la Terre.**\n\n- **Temps de trajet de la lumière jusqu’à Neptune** : la vitesse de la lumière étant constante, la durée est proportionnelle à la distance :\n$$t_{NS} = 30 \\times 500\\text{ s} = 15\\,000\\text{ s}$$\nConvertissons en minutes, puis en heures et minutes :\n$$\\frac{15\\,000}{60} = 250\\text{ min} \\qquad \\text{et} \\qquad 250 = 60 \\times 4 + 10$$\n\n**La lumière du Soleil met $4\\text{ heures}$ et $10\\text{ minutes}$ pour atteindre Neptune.**',
              verification:
                'Autre calcul rapide : $30 \\times (8\\text{ min } 20\\text{ s}) = 240\\text{ min} + 600\\text{ s} = 4\\text{ h} + 10\\text{ min} = 4\\text{ h } 10\\text{ min}$. Superbe !',
              pitfalls:
                'Diviser $4{,}5 \\div 1{,}5 = 3$ en oubliant la différence des exposants ($10^9 / 10^8 = 10^1$), ce qui ferait croire que Neptune n’est que $3$ fois plus loin que la Terre !'
            },
            {
              label: '4',
              points: 4,
              statement:
                'Une sonde spatiale quitte la Terre vers Neptune à la vitesse constante de $5 \\times 10^4\\text{ km/h}$ sur une distance estimée à $4{,}35 \\times 10^9\\text{ km}$. Calculer la durée de ce voyage en heures, puis en jours, et enfin en années (en prenant $1\\text{ an} = 365\\text{ jours}$, arrondi au dixième près).',
              decoding:
                'Enchaînement de divisions propres : $t = \\dfrac{d}{v}$ en heures, puis $\\div 24$ pour obtenir des jours, puis $\\div 365$ pour obtenir des années.',
              hint:
                'Calculer $\\dfrac{4{,}35 \\times 10^9}{5 \\times 10^4} = 87\\,000\\text{ h}$, diviser par $24$ ($3\\,625$ jours exact !), puis diviser par $365$.',
              solution:
                '- **Durée en heures** :\n$$t = \\frac{4{,}35 \\times 10^9}{5 \\times 10^4} = \\frac{4{,}35}{5} \\times 10^{9 - 4} = 0{,}87 \\times 10^5 = 87\\,000\\text{ h}$$\n\n- **Durée en jours** (avec $1\\text{ jour} = 24\\text{ h}$) :\n$$\\frac{87\\,000}{24} = 3\\,625\\text{ jours}$$\n\n- **Durée en années** (avec $1\\text{ an} = 365\\text{ jours}$) :\n$$\\frac{3\\,625}{365} \\approx 9{,}9315\\text{ ans}$$\n\n**Le voyage de la sonde dure $87\\,000\\text{ heures}$, soit exactement $3\\,625\\text{ jours}$, ou environ $9{,}9\\text{ années}$ (arrondi au dixième près).**',
              verification:
                '$9{,}93 \\times 365 \\approx 3\\,624{,}5$ jours ; $3\\,625 \\times 24 = 87\\,000\\text{ h}$ ; $87\\,000 \\times 50\\,000 = 4{,}35 \\times 10^9\\text{ km}$. Exact !',
              pitfalls:
                'Diviser par $60$ au lieu de $24$ pour passer des heures aux jours, ou oublier d’indiquer l’unité à chaque étape.'
            },
            {
              label: '5',
              points: 4,
              statement:
                'Pour une exposition scientifique, on construit une maquette à l’échelle du Système solaire dans laquelle le Soleil (de rayon réel $R_S = 6{,}96 \\times 10^5\\text{ km}$) est représenté par une sphère de rayon $10\\text{ cm}$ ($0{,}10\\text{ m}$). À cette même échelle, quelle serait (en mètres, arrondie au dixième près) la distance Terre–Soleil sur la maquette ?',
              decoding:
                'Tableau de **proportionnalité** entre dimensions réelles (en $\\text{km}$) et dimensions sur la maquette (en $\\text{m}$), puis produit en croix !',
              hint:
                'Poser le tableau : $6{,}96 \\times 10^5\\text{ km} \\leftrightarrow 0{,}10\\text{ m}$, et chercher la valeur associée à $1{,}5 \\times 10^8\\text{ km}$.',
              solution:
                'Les longueurs sur la maquette sont proportionnelles aux longueurs réelles :\n\n| Grandeur | Rayon du Soleil | Distance Terre–Soleil |\n| :--- | :---: | :---: |\n| **Réalité (km)** | $6{,}96 \\times 10^5$ | $1{,}5 \\times 10^8$ |\n| **Maquette (m)** | $0{,}10$ | $x$ |\n\nPar produit en croix :\n\n$$x = \\frac{1{,}5 \\times 10^8 \\times 0{,}10}{6{,}96 \\times 10^5} = \\frac{1{,}5 \\times 10^7}{6{,}96 \\times 10^5} = \\frac{1{,}5}{6{,}96} \\times 10^2 = \\frac{150}{6{,}96} \\approx 21{,}5517\\text{ m}$$\n\n**Sur cette maquette, la Terre devrait être placée à environ $21{,}6\\text{ m}$ du Soleil (arrondi au dixième près).**',
              verification:
                'La distance Terre–Soleil vaut environ $215{,}5$ rayons solaires ($1{,}5\\times 10^8 / 6{,}96\\times 10^5 \\approx 215{,}5$) ; $215{,}5 \\times 10\\text{ cm} = 2\\,155\\text{ cm} = 21{,}55\\text{ m} \\approx 21{,}6\\text{ m}$ !',
              pitfalls:
                'Ne pas convertir $10\\text{ cm}$ en $0{,}10\\text{ m}$ (ce qui donne $2\\,155\\text{ cm}$, qu’il ne faut pas présenter comme des mètres !), ou confondre rayon et diamètre.'
            }
          ]
        },

        /* -------------------- EX 2 : PROBABILITÉS COMPOSÉES & FRÉQUENCES (20 pts) -------------------- */
        {
          number: 2,
          title: 'Probabilités composées, tableau à double entrée et fréquences',
          points: 20,
          recommendedTime: '25 min',
          themes: ['Tableau à double entrée', 'Équiprobabilité', 'Événement contraire', 'Fréquence & Fluctuation'],
          context:
            'Lors d’une kermesse, un stand propose le jeu suivant en deux étapes :\n\n1. Le joueur fait tourner une **roue équilibrée** partagée en $4$ secteurs identiques numérotés $1$, $2$, $3$ et $4$.\n2. Le joueur lance ensuite un **dé cubique équilibré** dont les $6$ faces sont numérotées de $1$ à $6$.\n\nLe score $S$ obtenu par le joueur est la **somme** des deux nombres obtenus.',
          svg: '',
          questions: [
            {
              label: '1',
              points: 4,
              statement:
                'Construire un tableau à double entrée recensant toutes les issues possibles et la somme $S$ correspondante. Combien y a-t-il d’issues équiprobables au total ?',
              decoding:
                'Expérience à deux épreuves avec équiprobabilité à chaque étape $\\implies$ le **tableau à double entrée** est l’outil le plus rapide, le plus lisible et le moins sujet aux erreurs de comptage !',
              hint:
                'Mettre les $4$ résultats de la roue en lignes et les $6$ faces du dé en colonnes, puis remplir chaque case avec leur somme.',
              solution:
                'Construisons le tableau à double entrée donnant la somme $S = (\\text{roue}) + (\\text{dé})$ :\n\n| Roue $\\backslash$ Dé | **1** | **2** | **3** | **4** | **5** | **6** |\n| :---: | :---: | :---: | :---: | :---: | :---: | :---: |\n| **1** | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ |\n| **2** | $3$ | $4$ | $5$ | $6$ | $7$ | $8$ |\n| **3** | $4$ | $5$ | $6$ | $7$ | $8$ | $9$ |\n| **4** | $5$ | $6$ | $7$ | $8$ | $9$ | $10$ |\n\nLa roue et le dé étant équilibrés et les deux épreuves indépendantes, toutes les cases ont la même probabilité d’apparaître.\n\n**Il y a au total $4 \\times 6 = 24$ issues équiprobables.**',
              verification:
                'Somme minimale : $1 + 1 = 2$ (en haut à gauche) ; somme maximale : $4 + 6 = 10$ (en bas à droite). Toutes les diagonales descendantes vers la gauche portent le même nombre !',
              pitfalls:
                'Confondre le nombre d’issues équiprobables ($24$ couples) avec le nombre de sommes possibles ($9$ valeurs de $2$ à $10$, qui elles ne sont **pas** équiprobables !).'
            },
            {
              label: '2',
              points: 4,
              statement:
                'Calculer, sous forme de fraction irréductible, la probabilité de chacun des deux événements suivants :\n- $A$ : « la somme obtenue est égale à $7$ » ;\n- $B$ : « la somme obtenue est strictement supérieure à $8$ ».',
              decoding:
                'En situation d’équiprobabilité : $P(E) = \\dfrac{\\text{nombre d’issues favorables}}{\\text{nombre total d’issues}}$. Vigilance sur le mot **strictement** supérieur à $8$ : cela exclut $8$ (donc $S \\in \\{9\\,; 10\\}$) !',
              hint:
                'Compter les cases contenant $7$ dans le tableau, puis celles contenant $9$ ou $10$, diviser par $24$ et simplifier.',
              solution:
                'Les $24$ issues du tableau étant équiprobables :\n\n- **Événement $A$ ($S = 7$)** : le nombre $7$ apparaît $4$ fois dans le tableau : $(1\\,;6)$, $(2\\,;5)$, $(3\\,;4)$ et $(4\\,;3)$. Donc :\n$$P(A) = \\frac{4}{24} = \\frac{1}{6}$$\n\n- **Événement $B$ ($S > 8$)** : les sommes strictement supérieures à $8$ sont $9$ (apparaissant $2$ fois : $(3\\,;6)$ et $(4\\,;5)$) et $10$ (apparaissant $1$ fois : $(4\\,;6)$), soit $2 + 1 = 3$ issues favorables. Donc :\n$$P(B) = \\frac{3}{24} = \\frac{1}{8}$$\n\n**On obtient $P(A) = \\dfrac{1}{6}$ et $P(B) = \\dfrac{1}{8}$.**',
              verification:
                'Vérifions le décompte des $9$ valeurs possibles : $1+2+3+4+4+4+3+2+1 = 24$ cases. Les effectifs de $7$ ($4$) et de $\\{9\\,;10\\}$ ($3$) sont exacts.',
              pitfalls:
                'Compter les cases portant $8$ dans l’événement $B$ (« strictement supérieur à $8$ » signifie $S > 8$, pas $S \\ge 8$ !), ou oublier de rendre les fractions irréductibles.'
            },
            {
              label: '3',
              points: 4,
              statement:
                'On note $C$ l’événement : « la somme obtenue est au moins égale à $4$ ». Définir par une phrase l’événement contraire $\\overline{C}$, calculer $P(\\overline{C})$, puis en déduire $P(C)$.',
              decoding:
                'Contraire de « au moins égale à $4$ » ($S \\ge 4$) $\\iff$ **« strictement inférieure à $4$ »** ($S < 4$, soit $S = 2$ ou $S = 3$). Compter les $3$ petites cases est bien plus rapide et fiable que compter les $21$ grandes !',
              hint:
                'Lister les issues où $S < 4$ : $(1\\,;1)$, $(1\\,;2)$ et $(2\\,;1)$. Calculer $P(\\overline{C}) = \\dfrac{3}{24}$ puis $P(C) = 1 - P(\\overline{C})$.',
              solution:
                '- **Événement contraire $\\overline{C}$** : « la somme obtenue est **strictement inférieure à $4$** » (c’est-à-dire égale à $2$ ou à $3$).\n\n- **Calcul de $P(\\overline{C})$** : dans le tableau, les sommes égales à $2$ ou $3$ correspondent aux $3$ issues $(1\\,;1)$, $(1\\,;2)$ et $(2\\,;1)$. Donc :\n$$P(\\overline{C}) = \\frac{3}{24} = \\frac{1}{8}$$\n\n- **Calcul de $P(C)$** : d’après la propriété de l’événement contraire :\n$$P(C) = 1 - P(\\overline{C}) = 1 - \\frac{1}{8} = \\frac{7}{8} = 0{,}875$$\n\n**On a $P(\\overline{C}) = \\dfrac{1}{8}$ et $P(C) = \\dfrac{7}{8}$ (soit $0{,}875$).**',
              verification:
                'Comptage direct des cases $\\ge 4$ : $24 - 3 = 21$ cases, et $\\dfrac{21}{24} = \\dfrac{7}{8}$. Exact !',
              pitfalls:
                'Définir $\\overline{C}$ par « la somme est inférieure ou égale à $4$ » : le nombre $4$ ne peut pas appartenir à la fois à $C$ et à $\\overline{C}$ !'
            },
            {
              label: '4',
              points: 4,
              statement:
                'Calculer la probabilité de l’événement $D$ : « les deux nombres obtenus (sur la roue et sur le dé) sont égaux ».',
              decoding:
                'Attention : cet événement porte sur les **deux nombres tirés**, pas directement sur la somme ! Il faut repérer les doubles $(k\\,; k)$ dans le tableau.',
              hint:
                'Lister les couples où le résultat de la roue est égal à celui du dé : $(1\\,;1), (2\\,;2), (3\\,;3), (4\\,;4)$. Attention : $(5\\,;5)$ et $(6\\,;6)$ sont impossibles car la roue s’arrête à $4$ !',
              solution:
                'Les issues où les deux nombres obtenus sont égaux sont les couples :\n\n$$(1\\,;1) \\;;\\quad (2\\,;2) \\;;\\quad (3\\,;3) \\;;\\quad (4\\,;4)$$\n\n*(Les couples $(5\\,;5)$ et $(6\\,;6)$ n’existent pas puisque la roue ne porte que les nombres de $1$ à $4$.)*\n\nIl y a donc $4$ issues favorables sur les $24$ issues équiprobables :\n\n$$P(D) = \\frac{4}{24} = \\frac{1}{6}$$\n\n**La probabilité d’obtenir deux nombres égaux est $\\dfrac{1}{6}$.**',
              verification:
                'Autre raisonnement brillant : quel que soit le résultat $k \\in \\{1, 2, 3, 4\\}$ obtenu sur la roue, le dé a exactement $1$ chance sur $6$ de tomber aussi sur $k$, donc $P(D) = \\dfrac{1}{6}$ !',
              pitfalls:
                'Répondre $\\dfrac{6}{24} = \\dfrac{1}{4}$ par réflexe des deux dés à $6$ faces, en oubliant que la roue ne possède pas de $5$ ni de $6$ !'
            },
            {
              label: '5',
              points: 4,
              statement:
                'Au cours de la kermesse, les élèves jouent $200$ parties et obtiennent $38$ fois une somme égale à $7$. Calculer la fréquence observée de l’événement $A$, puis expliquer pourquoi elle diffère légèrement de la probabilité théorique trouvée à la question 2.',
              decoding:
                'Distinction fondamentale entre **fréquence expérimentale** ($f = \\dfrac{\\text{effectif}}{\\text{nombre d’essais}}$) et **probabilité théorique** ($P(A) = \\dfrac{1}{6} \\approx 0{,}167$) : invoquer la **fluctuation d’échantillonnage** et la stabilisation sur un très grand nombre de répétitions.',
              hint:
                'Calculer $f = \\dfrac{38}{200} = 0{,}19$, comparer à $\\dfrac{1}{6} \\approx 0{,}167$, et rappeler que le hasard fluctue sur un échantillon fini ($200$ parties).',
              solution:
                '- **Fréquence observée** :\n$$f = \\frac{38}{200} = \\frac{19}{100} = 0{,}19 \\quad (\\text{soit } 19\\,\\%)$$\n\n- **Comparaison et explication** : la probabilité théorique de l’événement $A$ est $P(A) = \\dfrac{1}{6} \\approx 0{,}167$ (soit environ $16{,}7\\,\\%$, ce qui correspondrait en moyenne à $\\approx 33$ réussites sur $200$ parties).\n\nL’écart léger entre la fréquence observée ($0{,}19$) et la probabilité théorique ($\\approx 0{,}167$) est tout à fait normal : il s’agit du phénomène de **fluctuation d’échantillonnage** lié au hasard sur un nombre fini ($200$) de répétitions. Ce n’est que lorsque le nombre de parties devient **très grand** que la fréquence observée se stabilise autour de la probabilité théorique $\\dfrac{1}{6}$ (loi des grands nombres).',
              verification:
                '$0{,}19$ est proche de $0{,}167$ (écart de $0{,}023$, tout à fait classique pour $n = 200$ où l’intervalle de fluctuation usuel est environ $\\pm \\dfrac{1}{\\sqrt{200}} \\approx \\pm 0{,}07$).',
              pitfalls:
                'Conclure hâtivement que « la roue ou le dé est truqué » à cause d’un petit écart de $5$ parties sur $200$ ! Sur $200$ essais, un tel écart est parfaitement compatible avec un jeu équilibré.'
            }
          ]
        },

        /* -------------------- EX 3 : ALGÈBRE & GÉOMÉTRIE COUPLÉES (20 pts) -------------------- */
        {
          number: 3,
          title: 'Algèbre et géométrie couplées — Allées en croix dans un jardin',
          points: 20,
          recommendedTime: '25 min',
          themes: ['Calcul d’aire littéral', 'Développement', 'Équation produit nul', 'Valeur exacte & Racine carrée'],
          context:
            'Un jardin rectangulaire mesure $20\\text{ m}$ de long sur $12\\text{ m}$ de large. On y aménage deux allées perpendiculaires de même largeur $x$ (en mètres, avec $0 < x < 12$), l’une parallèle à la longueur et l’autre parallèle à la largeur, formant une croix qui découpe la pelouse en quatre parcelles rectangulaires.',
          svg:
            '<svg viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Jardin rectangulaire de 20 m sur 12 m avec deux allées en croix de largeur x">' +
            '<rect width="420" height="260" rx="10" fill="#F8FAFC" stroke="#E2E8F0"/>' +
            '<rect x="60" y="34" width="300" height="180" fill="#DCFCE7" stroke="#15803D" stroke-width="2.2"/>' +
            '<rect x="60" y="106" width="300" height="36" fill="#FEF3C7" stroke="#D97706" stroke-width="1.4" stroke-dasharray="5,3"/>' +
            '<rect x="192" y="34" width="36" height="180" fill="#FEF3C7" stroke="#D97706" stroke-width="1.4" stroke-dasharray="5,3"/>' +
            '<rect x="192" y="106" width="36" height="36" fill="#FDE68A" stroke="#B45309" stroke-width="1.5"/>' +
            '<rect x="60" y="34" width="300" height="180" fill="none" stroke="#1E293B" stroke-width="2.2"/>' +
            '<line x1="60" y1="232" x2="360" y2="232" stroke="#1E293B" stroke-width="1.5"/>' +
            '<line x1="60" y1="227" x2="60" y2="237" stroke="#1E293B" stroke-width="1.5"/>' +
            '<line x1="360" y1="227" x2="360" y2="237" stroke="#1E293B" stroke-width="1.5"/>' +
            '<line x1="42" y1="34" x2="42" y2="214" stroke="#1E293B" stroke-width="1.5"/>' +
            '<line x1="37" y1="34" x2="47" y2="34" stroke="#1E293B" stroke-width="1.5"/>' +
            '<line x1="37" y1="214" x2="47" y2="214" stroke="#1E293B" stroke-width="1.5"/>' +
            '<line x1="192" y1="20" x2="228" y2="20" stroke="#B45309" stroke-width="1.6"/>' +
            '<line x1="192" y1="15" x2="192" y2="25" stroke="#B45309" stroke-width="1.6"/>' +
            '<line x1="228" y1="15" x2="228" y2="25" stroke="#B45309" stroke-width="1.6"/>' +
            '<line x1="376" y1="106" x2="376" y2="142" stroke="#B45309" stroke-width="1.6"/>' +
            '<line x1="371" y1="106" x2="381" y2="106" stroke="#B45309" stroke-width="1.6"/>' +
            '<line x1="371" y1="142" x2="381" y2="142" stroke="#B45309" stroke-width="1.6"/>' +
            '<g font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700">' +
            '<text x="210" y="250" text-anchor="middle" fill="#0F172A">20 m</text>' +
            '<text x="22" y="128" text-anchor="middle" fill="#0F172A">12 m</text>' +
            '<text x="210" y="15" text-anchor="middle" fill="#B45309">x</text>' +
            '<text x="392" y="129" text-anchor="middle" fill="#B45309">x</text>' +
            '<text x="125" y="76" text-anchor="middle" font-size="12" fill="#166534">Pelouse</text>' +
            '<text x="294" y="182" text-anchor="middle" font-size="12" fill="#166534">Pelouse</text>' +
            '<text x="210" y="129" text-anchor="middle" font-size="11.5" fill="#92400E">x²</text>' +
            '</g></svg>',
          questions: [
            {
              label: '1',
              points: 3,
              statement:
                'Calculer l’aire de la pelouse lorsque la largeur des allées est $x = 1{,}5\\text{ m}$.',
              decoding:
                'Deux façons superbes : soit soustraire l’aire des allées en prenant garde au **carré central** de chevauchement ($x^2$), soit faire glisser mentalement les allées sur les bords pour regrouper la pelouse en un seul rectangle de dimensions $(20 - x)$ par $(12 - x)$ !',
              hint:
                'Aire du jardin $= 20 \\times 12 = 240\\text{ m}^2$. Aire des allées $= 20 \\times 1{,}5 + 12 \\times 1{,}5 - 1{,}5^2$. Ou directement $(20 - 1{,}5)(12 - 1{,}5)$.',
              solution:
                '- **Méthode 1 (par regroupement des $4$ parcelles)** : en faisant glisser les deux allées le long des bords du jardin, les quatre parcelles de pelouse forment exactement un rectangle de longueur $20 - 1{,}5 = 18{,}5\\text{ m}$ et de largeur $12 - 1{,}5 = 10{,}5\\text{ m}$. Son aire vaut :\n$$\\mathcal{A} = 18{,}5 \\times 10{,}5 = 194{,}25\\text{ m}^2$$\n\n- **Méthode 2 (par soustraction des allées)** : l’aire totale du jardin vaut $20 \\times 12 = 240\\text{ m}^2$. L’aire des deux allées (en retirant une fois le carré central d’aire $1{,}5^2$ compté deux fois) vaut :\n$$20 \\times 1{,}5 + 12 \\times 1{,}5 - 1{,}5^2 = 30 + 18 - 2{,}25 = 45{,}75\\text{ m}^2$$\nD’où $\\mathcal{A} = 240 - 45{,}75 = 194{,}25\\text{ m}^2$.\n\n**Pour $x = 1{,}5\\text{ m}$, l’aire de la pelouse est exactement $194{,}25\\text{ m}^2$.**',
              verification:
                'Les deux méthodes indépendantes donnent exactement $194{,}25\\text{ m}^2$ !',
              pitfalls:
                'Oublier de retrancher le carré central $x^2$ dans la méthode 2 (écrire $240 - 30 - 18 = 192\\text{ m}^2$ est FAUX car le carrefour central a été soustrait deux fois !).'
            },
            {
              label: '2',
              points: 4,
              statement:
                'Exprimer en fonction de $x$ l’aire $\\mathcal{A}(x)$ de la pelouse, puis montrer que :\n\n$$\\mathcal{A}(x) = x^2 - 32x + 240$$',
              decoding:
                'Généraliser la démarche de la question 1 avec la variable $x$, puis développer et ordonner selon les puissances décroissantes de $x$.',
              hint:
                'Écrire $\\mathcal{A}(x) = (20 - x)(12 - x)$ (ou $240 - (20x + 12x - x^2)$) et développer soigneusement.',
              solution:
                'Par regroupement des quatre parcelles de pelouse en un rectangle de dimensions $(20 - x)$ et $(12 - x)$ (ou par soustraction $\\mathcal{A}(x) = 240 - (20x + 12x - x^2)$), on a :\n\n$$\\mathcal{A}(x) = (20 - x)(12 - x)$$\n\nDéveloppons par double distributivité :\n\n$$\\begin{aligned} \\mathcal{A}(x) &= 20 \\times 12 - 20x - 12x + (-x)(-x) \\\\ &= 240 - 32x + x^2 \\\\ &= x^2 - 32x + 240 \\end{aligned}$$\n\n**On obtient bien $\\mathcal{A}(x) = x^2 - 32x + 240$.**',
              verification:
                'Pour $x = 1{,}5$ : $1{,}5^2 - 32(1{,}5) + 240 = 2{,}25 - 48 + 240 = 194{,}25$, identique à la question 1 ! Pour $x = 0$, $\\mathcal{A}(0) = 240$ (tout le jardin).',
              pitfalls:
                'Erreur de signe classique : écrire $(-x)(-x) = -x^2$ au lieu de $+x^2$, ou mal supprimer les parenthèses dans $240 - (32x - x^2) = 240 - 32x + x^2$.'
            },
            {
              label: '3',
              points: 4,
              statement:
                'Le propriétaire souhaite que l’aire de la pelouse soit exactement égale à $180\\text{ m}^2$. Montrer que cela revient à résoudre l’équation $x^2 - 32x + 60 = 0$, puis vérifier que pour tout $x$, $(x - 2)(x - 30) = x^2 - 32x + 60$.',
              decoding:
                'Deux étapes très propres : 1) poser $\\mathcal{A}(x) = 180$ et soustraire $180$ aux deux membres ; 2) développer $(x - 2)(x - 30)$ par double distributivité.',
              hint:
                'Écrire $x^2 - 32x + 240 = 180$, passer $180$ à gauche ($240 - 180 = 60$), puis développer $(x - 2)(x - 30)$.',
              solution:
                '- **Mise en équation** : l’aire de la pelouse vaut $180\\text{ m}^2$ si et seulement si $\\mathcal{A}(x) = 180$, soit :\n$$\\begin{aligned} x^2 - 32x + 240 &= 180 \\\\ x^2 - 32x + 240 - 180 &= 0 \\\\ x^2 - 32x + 60 &= 0 \\end{aligned}$$\n\n- **Vérification de la forme factorisée** : pour tout nombre $x$, développons $(x - 2)(x - 30)$ :\n$$\\begin{aligned} (x - 2)(x - 30) &= x^2 - 30x - 2x + (-2)(-30) \\\\ &= x^2 - 32x + 60 \\end{aligned}$$\n\n**L’égalité $(x - 2)(x - 30) = x^2 - 32x + 60$ est donc vérifiée pour tout $x$.**',
              verification:
                'Pour $x = 2$ : $(2-2)(2-30) = 0$ et $4 - 64 + 60 = 0$. Pour $x = 0$ : $(-2)(-30) = 60$. Exact !',
              pitfalls:
                'Attention au signe de $(-2) \\times (-30) = +60$ lors du développement !'
            },
            {
              label: '4',
              points: 4,
              statement:
                'Résoudre l’équation $(x - 2)(x - 30) = 0$ et en déduire la largeur d’allée $x$ répondant au souhait du propriétaire.',
              decoding:
                'Équation produit nul donnant **deux** solutions mathématiques ($2$ et $30$), suivie d’une **sélection géométrique indispensable** : la largeur $x$ doit vérifier $0 < x < 12$ !',
              hint:
                'Appliquer la règle de l’équation produit nul pour trouver $x = 2$ ou $x = 30$, puis rejeter la solution impossible géométriquement.',
              solution:
                'Résolvons l’équation produit nul $(x - 2)(x - 30) = 0$.\n\nUn produit de facteurs est nul si et seulement si au moins l’un de ses facteurs est nul :\n\n$$x - 2 = 0 \\qquad \\text{ou} \\qquad x - 30 = 0$$\n\n$$x = 2 \\qquad \\text{ou} \\qquad x = 30$$\n\nOr la largeur $x$ d’une allée ne peut pas dépasser la largeur du jardin ($0 < x < 12$). La solution $x = 30$ est donc géométriquement impossible et doit être écartée.\n\n**Pour obtenir une pelouse de $180\\text{ m}^2$, la largeur des allées doit être exactement de $2\\text{ mètres}$.**',
              verification:
                'Avec $x = 2\\text{ m}$ : la pelouse regroupée mesure $(20 - 2) \\times (12 - 2) = 18 \\times 10 = 180\\text{ m}^2$ ! Exact !',
              pitfalls:
                'Oublier d’écarter $x = 30\\text{ m}$ (une allée de $30\\text{ m}$ de large dans un jardin de $12\\text{ m}$ de large n’a aucun sens concret !).'
            },
            {
              label: '5',
              points: 5,
              statement:
                'On souhaite finalement que la pelouse occupe exactement la **moitié** de la surface totale du jardin ($120\\text{ m}^2$). Vérifier que $\\mathcal{A}(x) - 120 = (x - 16)^2 - 136$, puis déterminer la **valeur exacte** de la largeur $x$ correspondante, ainsi que son arrondi au centimètre près.',
              decoding:
                'Résolution d’une équation du second degré guidée par la **forme canonique** : $(x - 16)^2 = 136 \\iff x - 16 = \\pm \\sqrt{136}$. Ne garder que la solution appartenant à $]0\\,; 12[$ !',
              hint:
                'Développer $(x - 16)^2 - 136$ pour vérifier qu’il vaut $x^2 - 32x + 120$. Résoudre $(x - 16)^2 = 136$ et vérifier laquelle des deux racines ($16 - \\sqrt{136}$ ou $16 + \\sqrt{136}$) appartient à $]0\\,; 12[$.',
              solution:
                '- **Vérification de l’égalité** : d’une part, $\\mathcal{A}(x) - 120 = x^2 - 32x + 240 - 120 = x^2 - 32x + 120$.\n  D’autre part, en développant :\n$$(x - 16)^2 - 136 = x^2 - 32x + 256 - 136 = x^2 - 32x + 120$$\n  On a donc bien $\\mathcal{A}(x) - 120 = (x - 16)^2 - 136$.\n\n- **Résolution de $\\mathcal{A}(x) = 120$** : cela équivaut à :\n$$(x - 16)^2 - 136 = 0 \\iff (x - 16)^2 = 136$$\nComme $136 > 0$, cette équation admet deux solutions :\n$$x - 16 = \\sqrt{136} \\qquad \\text{ou} \\qquad x - 16 = -\\sqrt{136}$$\n$$x = 16 + \\sqrt{136} \\approx 27{,}66 \\qquad \\text{ou} \\qquad x = 16 - \\sqrt{136} \\approx 4{,}3381$$\n\nOr $0 < x < 12$, donc on rejette $16 + \\sqrt{136} > 12$.\n\n**La largeur exacte des allées est $x = 16 - \\sqrt{136}\\text{ m}$ (soit $16 - 2\\sqrt{34}\\text{ m}$), ce qui donne environ $4{,}34\\text{ m}$ arrondis au centimètre près.**',
              verification:
                'Testons avec $x \\approx 4{,}3381$ : $(20 - 4{,}3381)(12 - 4{,}3381) = 15{,}6619 \\times 7{,}6619 \\approx 120{,}00\\text{ m}^2$. Parfait !',
              pitfalls:
                'Oublier la solution avec le signe « $-$ » devant la racine carrée : si l’on n’écrit que $x - 16 = \\sqrt{136}$, on trouve uniquement $27{,}66 > 12$ et on croit à tort qu’il n’y a pas de solution !'
            }
          ]
        },

        /* -------------------- EX 4 : NAVIGATION MARITIME & TRIGO (20 pts) -------------------- */
        {
          number: 4,
          title: 'Navigation maritime, trigonométrie et durées (h-min-s)',
          points: 20,
          recommendedTime: '25 min',
          themes: ['Cosinus & Sinus', 'Pythagore', 'Tangente', 'Conversions maritimes', 'Durées en h-min-s'],
          context:
            'Un voilier quitte un port $P$ situé sur une côte rectiligne d’axe Ouest–Est et navigue en ligne droite jusqu’à une bouée $B$ située à une distance $PB = 8{,}5\\text{ milles nautiques}$.\n\nOn note $H$ le projeté orthogonal de $B$ sur la côte (le triangle $PHB$ est donc **rectangle en $H$**). L’angle entre la côte $(PH)$ et la route $(PB)$ mesure $\\widehat{HPB} = 32^\\circ$.\n\nDepuis la bouée $B$, le voilier met ensuite le cap plein Nord pour rejoindre un phare $F$ tel que les points $H, B, F$ sont alignés dans cet ordre et $BF = 3{,}5\\text{ milles}$, avant de rentrer en ligne droite au port $P$.\n\n*Rappels maritimes* : $1\\text{ mille nautique} = 1\\,852\\text{ m}$ ; une vitesse de $1\\text{ nœud}$ correspond à $1\\text{ mille nautique par heure}$.',
          svg:
            '<svg viewBox="0 0 440 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Trajectoire maritime P-B-F-P avec côte rectiligne PH">' +
            '<rect width="440" height="280" rx="10" fill="#EFF6FF" stroke="#CBD5E1"/>' +
            '<rect x="0" y="235" width="440" height="45" rx="0" fill="#FEF3C7"/>' +
            '<line x1="0" y1="235" x2="440" y2="235" stroke="#92400E" stroke-width="2.6"/>' +
            '<polygon points="80,235 260,235 260,122.5" fill="#DBEAFE" fill-opacity="0.7"/>' +
            '<rect x="247" y="222" width="13" height="13" fill="none" stroke="#1E293B" stroke-width="1.5"/>' +
            '<path d="M 122 235 A 42 42 0 0 0 115.6 212.7" fill="none" stroke="#DC2626" stroke-width="2"/>' +
            '<line x1="80" y1="235" x2="260" y2="122.5" stroke="#1E3A8A" stroke-width="2.4"/>' +
            '<line x1="260" y1="235" x2="260" y2="35" stroke="#0F766E" stroke-width="2.2"/>' +
            '<line x1="260" y1="35" x2="80" y2="235" stroke="#B45309" stroke-width="2.2" stroke-dasharray="6,4"/>' +
            '<circle cx="80" cy="235" r="4" fill="#0F172A"/>' +
            '<circle cx="260" cy="235" r="3.6" fill="#0F172A"/>' +
            '<circle cx="260" cy="122.5" r="4" fill="#DC2626"/>' +
            '<circle cx="260" cy="35" r="4.5" fill="#B45309"/>' +
            '<g stroke="#334155" stroke-width="1.6">' +
            '<line x1="395" y1="68" x2="395" y2="26"/><polygon points="395,22 391,31 399,31" fill="#334155"/>' +
            '</g>' +
            '<g font-family="system-ui, -apple-system, sans-serif" font-size="13.5" font-weight="700" fill="#0F172A">' +
            '<text x="64" y="254">P (Port)</text>' +
            '<text x="255" y="254">H</text>' +
            '<text x="272" y="127" fill="#DC2626">B (Bouée)</text>' +
            '<text x="272" y="40" fill="#B45309">F (Phare)</text>' +
            '<text x="395" y="84" text-anchor="middle" font-size="12" fill="#334155">Nord</text>' +
            '</g>' +
            '<g font-family="system-ui, -apple-system, sans-serif" font-size="12" font-weight="600">' +
            '<text x="128" y="226" fill="#DC2626">32°</text>' +
            '<text x="152" y="168" fill="#1E3A8A" transform="rotate(-32 152 168)">8,5 milles</text>' +
            '<text x="272" y="84" fill="#0F766E">3,5 milles</text>' +
            '<text x="340" y="262" font-size="11.5" font-weight="500" fill="#92400E">Côte (Ouest → Est)</text>' +
            '</g></svg>',
          questions: [
            {
              label: '1',
              points: 4,
              statement:
                'Calculer la distance $BH$ séparant la bouée de la côte, ainsi que la distance $PH$ (arrondies au centième de mille nautique près).',
              decoding:
                'Dans le triangle $PHB$ rectangle en $H$, on connaît l’hypoténuse $PB = 8{,}5$ et l’angle aigu $\\widehat{HPB} = 32^\\circ$ $\\implies$ **sinus** pour le côté opposé $BH$, **cosinus** pour le côté adjacent $PH$ !',
              hint:
                'Écrire $\\sin(32^\\circ) = \\dfrac{BH}{8{,}5}$ et $\\cos(32^\\circ) = \\dfrac{PH}{8{,}5}$, calculatrice en mode **degrés**.',
              solution:
                'Dans le triangle $PHB$ rectangle en $H$ :\n\n- **Calcul de $BH$** (côté opposé à $\\widehat{HPB}$) :\n$$\\sin\\!\\left(\\widehat{HPB}\\right) = \\frac{BH}{PB} \\implies \\sin(32^\\circ) = \\frac{BH}{8{,}5}$$\n$$BH = 8{,}5 \\times \\sin(32^\\circ) \\approx 8{,}5 \\times 0{,}52992 \\approx 4{,}5043\\text{ milles}$$\n\n- **Calcul de $PH$** (côté adjacent à $\\widehat{HPB}$) :\n$$\\cos\\!\\left(\\widehat{HPB}\\right) = \\frac{PH}{PB} \\implies \\cos(32^\\circ) = \\frac{PH}{8{,}5}$$\n$$PH = 8{,}5 \\times \\cos(32^\\circ) \\approx 8{,}5 \\times 0{,}84805 \\approx 7{,}2084\\text{ milles}$$\n\n**Arrondies au centième, les distances valent $BH \\approx 4{,}50\\text{ milles}$ et $PH \\approx 7{,}21\\text{ milles}$.**',
              verification:
                'Contrôle par Pythagore : $4{,}5043^2 + 7{,}2084^2 = 20{,}289 + 51{,}961 = 72{,}25 = 8{,}5^2$. Précision parfaite !',
              pitfalls:
                'Confondre sinus et cosinus (ce qui inverserait $BH$ et $PH$), ou omettre le zéro significatif dans $4{,}50$ (arrondi au **centième**).'
            },
            {
              label: '2',
              points: 4,
              statement:
                'Convertir la distance $PB = 8{,}5\\text{ milles nautiques}$ en kilomètres, puis convertir la vitesse de croisière du voilier ($6\\text{ nœuds}$) en $\\text{km/h}$ (arrondie au dixième près).',
              decoding:
                'Proportionnalité d’unités avec $1\\text{ mille nautique} = 1\\,852\\text{ m} = 1{,}852\\text{ km}$.',
              hint:
                'Multiplier $8{,}5$ par $1{,}852$ pour les kilomètres, et $6$ par $1{,}852$ pour les $\\text{km/h}$.',
              solution:
                'Comme $1\\text{ mille nautique} = 1\\,852\\text{ m} = 1{,}852\\text{ km}$ :\n\n- **Distance $PB$ en kilomètres** :\n$$PB = 8{,}5 \\times 1{,}852 = 15{,}742\\text{ km}$$\n\n- **Vitesse de $6\\text{ nœuds}$ en $\\text{km/h}$** : $6\\text{ nœuds} = 6\\text{ milles/h}$, donc :\n$$v = 6 \\times 1{,}852 = 11{,}112\\text{ km/h} \\approx 11{,}1\\text{ km/h}$$\n\n**La distance $PB$ vaut exactement $15{,}742\\text{ km}$, et une vitesse de $6\\text{ nœuds}$ correspond à environ $11{,}1\\text{ km/h}$.**',
              verification:
                'Un mille nautique vaut un peu moins de $2\\text{ km}$, donc $8{,}5$ milles $\\approx 16\\text{ km}$ et $6$ nœuds $\\approx 11\\text{ km/h}$. Ordres de grandeur parfaitement cohérents !',
              pitfalls:
                'Multiplier par $1\\,852$ et oublier de diviser par $1\\,000$ pour passer des mètres aux kilomètres (ce qui donnerait $15\\,742\\text{ km}$ !).'
            },
            {
              label: '3',
              points: 4,
              statement:
                'Pour la suite de l’exercice, on prendra $BH = 4{,}50\\text{ milles}$ et $PH = 7{,}21\\text{ milles}$. Calculer la longueur $HF$, puis la distance directe $FP$ de retour du phare au port (arrondie au centième de mille près).',
              decoding:
                'Alignement de $H, B, F$ dans cet ordre $\\implies HF = HB + BF$ et triangle $PHF$ **rectangle en $H$** $\\implies$ **théorème de Pythagore** pour l’hypoténuse $FP$ !',
              hint:
                'Calculer $HF = 4{,}50 + 3{,}5 = 8{,}00\\text{ milles}$, puis appliquer Pythagore dans $PHF$ rectangle en $H$ : $FP^2 = PH^2 + HF^2$.',
              solution:
                'Les points $H, B, F$ étant alignés dans cet ordre :\n\n$$HF = HB + BF = 4{,}50 + 3{,}5 = 8{,}00\\text{ milles}$$\n\nDe plus, comme $F \\in (HB)$ et $(HB) \\perp (PH)$, le triangle $PHF$ est **rectangle en $H$**. D’après le **théorème de Pythagore** :\n\n$$FP^2 = PH^2 + HF^2 = 7{,}21^2 + 8{,}00^2 = 51{,}9841 + 64 = 115{,}9841$$\n\nComme $FP > 0$, on obtient :\n\n$$FP = \\sqrt{115{,}9841} \\approx 10{,}7696\\text{ milles}$$\n\n**La distance directe de retour $FP$ vaut environ $10{,}77\\text{ milles nautiques}$ (arrondie au centième près).**',
              verification:
                'L’inégalité triangulaire dans $PBF$ est vérifiée : $FP = 10{,}77 < PB + BF = 8{,}5 + 3{,}5 = 12$, et $FP > HF = 8$. Cohérent !',
              pitfalls:
                'Appliquer le théorème de Pythagore dans le triangle $PBF$ (qui n’est **pas** rectangle !) au lieu du triangle rectangle $PHF$.'
            },
            {
              label: '4',
              points: 4,
              statement:
                'Calculer la mesure de l’angle $\\widehat{HPF}$ arrondie au dixième de degré près, puis en déduire la mesure de l’angle $\\widehat{BPF}$.',
              decoding:
                'Dans $PHF$ rectangle en $H$, calculer $\\widehat{HPF}$ par la **tangente** $\\dfrac{HF}{PH}$, puis utiliser la soustraction d’angles adjacents : $\\widehat{BPF} = \\widehat{HPF} - \\widehat{HPB}$.',
              hint:
                'Calculer $\\tan\\!\\left(\\widehat{HPF}\\right) = \\dfrac{8{,}00}{7{,}21}$, prendre l’arctangente en degrés, puis soustraire $32^\\circ$.',
              solution:
                'Dans le triangle $PHF$ rectangle en $H$ :\n\n$$\\tan\\!\\left(\\widehat{HPF}\\right) = \\frac{HF}{PH} = \\frac{8{,}00}{7{,}21}$$\n\nÀ la calculatrice (mode degrés) :\n\n$$\\widehat{HPF} = \\arctan\\!\\left(\\frac{8{,}00}{7{,}21}\\right) \\approx 47{,}973^\\circ \\approx 48{,}0^\\circ$$\n\nComme le point $B$ appartient au segment $[HF]$, on a :\n\n$$\\widehat{BPF} = \\widehat{HPF} - \\widehat{HPB} \\approx 48{,}0^\\circ - 32^\\circ = 16{,}0^\\circ$$\n\n**On obtient $\\widehat{HPF} \\approx 48{,}0^\\circ$ et $\\widehat{BPF} \\approx 16{,}0^\\circ$ (arrondis au dixième de degré près).**',
              verification:
                'Comme $HF = 8{,}00$ est légèrement supérieur à $PH = 7{,}21$, l’angle $\\widehat{HPF}$ doit être légèrement supérieur à $45^\\circ$ : $48{,}0^\\circ$ est parfaitement logique !',
              pitfalls:
                'Arrondir $\\dfrac{8{,}00}{7{,}21}$ trop brutalement à $1{,}1$ avant d’appuyer sur $\\arctan$ : cela donnerait $47{,}7^\\circ$ au lieu de $48{,}0^\\circ$ ! Toujours saisir la fraction exacte `8/7.21` directement dans $\\arctan$.'
            },
            {
              label: '5',
              points: 4,
              statement:
                'Le voilier effectue la boucle complète $P \\to B \\to F \\to P$ (en prenant $FP = 10{,}77\\text{ milles}$) à une vitesse moyenne de $6\\text{ nœuds}$. Calculer la durée totale de la sortie en mer, exprimée en **heures, minutes et secondes**.',
              decoding:
                'Additionner les trois segments du parcours, diviser par $6\\text{ milles/h}$ pour obtenir la durée en heures décimales, puis convertir soigneusement les décimales en minutes et secondes ($\\times 60$, puis $\\times 60$) !',
              hint:
                'Distance totale $= 8{,}5 + 3{,}5 + 10{,}77 = 22{,}77\\text{ milles}$. Diviser par $6$ pour trouver $3{,}795\\text{ h}$, puis convertir $0{,}795\\text{ h}$ en minutes et secondes.',
              solution:
                '- **Distance totale parcourue** :\n$$D = PB + BF + FP = 8{,}5 + 3{,}5 + 10{,}77 = 22{,}77\\text{ milles nautiques}$$\n\n- **Durée en heures décimales** (à $v = 6\\text{ milles/h}$) :\n$$t = \\frac{D}{v} = \\frac{22{,}77}{6} = 3{,}795\\text{ h}$$\n\n- **Conversion en heures, minutes et secondes** :\n  - Heures entières : **$3\\text{ h}$**, reste $0{,}795\\text{ h}$.\n  - Minutes : $0{,}795 \\times 60 = 47{,}7\\text{ min}$, soit **$47\\text{ min}$** et un reste de $0{,}7\\text{ min}$.\n  - Secondes : $0{,}7 \\times 60 = 42\\text{ s}$.\n\n**La durée totale de la sortie en mer est exactement de $3\\text{ heures}$, $47\\text{ minutes}$ et $42\\text{ secondes}$.**',
              verification:
                'En secondes : $3 \\times 3\\,600 + 47 \\times 60 + 42 = 10\\,800 + 2\\,820 + 42 = 13\\,662\\text{ s}$, et $13\\,662 \\div 3\\,600 = 3{,}795\\text{ h}$. Exact à la seconde près !',
              pitfalls:
                'Oublier un côté de la boucle (par exemple $BF = 3{,}5$), ou convertir $3{,}795\\text{ h}$ en « $3\\text{ h } 79\\text{ min } 5\\text{ s}$ » (confusion entre base $10$ et base $60$) !'
            }
          ]
        },

        /* -------------------- EX 5 : PYRAMIDE RÉGULIÈRE & TRONC (20 pts) -------------------- */
        {
          number: 5,
          title: 'Pyramide régulière à base carrée, section parallèle et tronc de pyramide',
          points: 20,
          recommendedTime: '30 min',
          themes: ['Pyramide régulière', 'Pythagore dans l’espace', 'Section parallèle & Réduction k', 'Tronc de pyramide'],
          context:
            'Un parfumeur conçoit un flacon dont la forme est obtenue à partir d’une **pyramide régulière** $SABCD$ à base carrée $ABCD$ de centre $O$ et de côté $AB = 12\\text{ cm}$.\n\nOn note $M$ le milieu de l’arête $[BC]$ ; la hauteur de la face triangulaire latérale $SBC$ mesure $SM = 10\\text{ cm}$.\n\nPour obtenir le flacon (tronc de pyramide) et son bouchon (petite pyramide), on coupe la pyramide $SABCD$ par un plan parallèle à sa base $ABCD$ passant par le point $O\'$ de la hauteur $[SO]$ situé à **$2\\text{ cm}$ au-dessus de la base** ($OO\' = 2\\text{ cm}$). On note $A\'B\'C\'D\'$ la section obtenue.\n\n*Rappels* : $V_{\\text{pyramide}} = \\dfrac{1}{3} \\times \\mathcal{A}_{\\text{base}} \\times h$ ; $1\\text{ L} = 100\\text{ cL} = 1\\,000\\text{ cm}^3$.',
          svg:
            '<svg viewBox="0 0 400 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pyramide régulière SABCD avec hauteur SO, apothème SM et section parallèle A prime B prime C prime D prime">' +
            '<rect width="400" height="280" rx="10" fill="#F8FAFC" stroke="#E2E8F0"/>' +
            '<polygon points="80,235 260,235 320,185 140,185" fill="#EFF6FF" fill-opacity="0.7"/>' +
            '<polygon points="110,185.8 245,185.8 290,148.3 155,148.3" fill="#CCFBF1" fill-opacity="0.72" stroke="#0F766E" stroke-width="1.9"/>' +
            '<line x1="80" y1="235" x2="140" y2="185" stroke="#64748B" stroke-width="1.5" stroke-dasharray="5,4"/>' +
            '<line x1="140" y1="185" x2="320" y2="185" stroke="#64748B" stroke-width="1.5" stroke-dasharray="5,4"/>' +
            '<line x1="200" y1="38" x2="140" y2="185" stroke="#64748B" stroke-width="1.5" stroke-dasharray="5,4"/>' +
            '<line x1="80" y1="235" x2="260" y2="235" stroke="#1E293B" stroke-width="2.2"/>' +
            '<line x1="260" y1="235" x2="320" y2="185" stroke="#1E293B" stroke-width="2.2"/>' +
            '<line x1="200" y1="38" x2="80" y2="235" stroke="#1E293B" stroke-width="2.2"/>' +
            '<line x1="200" y1="38" x2="260" y2="235" stroke="#1E293B" stroke-width="2.2"/>' +
            '<line x1="200" y1="38" x2="320" y2="185" stroke="#1E293B" stroke-width="2.2"/>' +
            '<line x1="200" y1="38" x2="200" y2="210" stroke="#2563EB" stroke-width="2" stroke-dasharray="4,3"/>' +
            '<line x1="200" y1="210" x2="290" y2="210" stroke="#2563EB" stroke-width="1.9"/>' +
            '<line x1="200" y1="38" x2="290" y2="210" stroke="#DC2626" stroke-width="2.1"/>' +
            '<rect x="200" y="198" width="12" height="12" fill="none" stroke="#2563EB" stroke-width="1.4"/>' +
            '<circle cx="200" cy="38" r="3.4" fill="#0F172A"/>' +
            '<circle cx="200" cy="210" r="3.2" fill="#2563EB"/>' +
            '<circle cx="200" cy="167" r="3.2" fill="#0F766E"/>' +
            '<circle cx="290" cy="210" r="3.2" fill="#DC2626"/>' +
            '<g font-family="system-ui, -apple-system, sans-serif" font-size="13.5" font-weight="700" fill="#0F172A">' +
            '<text x="196" y="28">S</text>' +
            '<text x="64" y="246">A</text>' +
            '<text x="262" y="250">B</text>' +
            '<text x="328" y="188">C</text>' +
            '<text x="122" y="184" fill="#475569">D</text>' +
            '<text x="184" y="222" fill="#2563EB">O</text>' +
            '<text x="180" y="168" fill="#0F766E">O\'</text>' +
            '<text x="298" y="220" fill="#DC2626">M</text>' +
            '<text x="89" y="187" font-size="12" fill="#0F766E">A\'</text>' +
            '<text x="250" y="183" font-size="12" fill="#0F766E">B\'</text>' +
            '<text x="296" y="150" font-size="12" fill="#0F766E">C\'</text>' +
            '<text x="142" y="146" font-size="12" fill="#0F766E">D\'</text>' +
            '</g>' +
            '<g font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="600">' +
            '<text x="158" y="255" fill="#1E293B">AB = 12 cm</text>' +
            '<text x="262" y="114" fill="#DC2626">SM = 10 cm</text>' +
            '<text x="206" y="192" fill="#2563EB">OO\' = 2</text>' +
            '</g></svg>',
          questions: [
            {
              label: '1',
              points: 4,
              statement:
                'Justifier que $OM = 6\\text{ cm}$, puis calculer la hauteur exacte $SO$ de la pyramide $SABCD$.',
              decoding:
                'Dans le carré $ABCD$ de centre $O$, la distance du centre $O$ au milieu $M$ d’un côté vaut exactement la **moitié du côté**. Puis $SO$ étant la hauteur, le triangle $SOM$ est **rectangle en $O$** $\\implies$ **Pythagore** !',
              hint:
                '$OM = \\dfrac{AB}{2} = 6\\text{ cm}$. Dans le triangle $SOM$ rectangle en $O$, $SM^2 = SO^2 + OM^2$ avec $SM = 10\\text{ cm}$.',
              solution:
                '- **Justification de $OM = 6\\text{ cm}$** : dans le carré $ABCD$ de centre $O$ et de côté $AB = 12\\text{ cm}$, le point $O$ est le milieu des diagonales et $M$ est le milieu de $[BC]$. La distance du centre d’un carré au milieu de l’un de ses côtés est égale à la moitié du côté (par le théorème des milieux dans le triangle $ABC$, $OM = \\dfrac{AB}{2}$) :\n$$OM = \\frac{12}{2} = 6\\text{ cm}$$\n\n- **Calcul de la hauteur $SO$** : la pyramide $SABCD$ étant régulière, la hauteur $[SO]$ est perpendiculaire au plan de la base $(ABCD)$, donc perpendiculaire à $(OM)$ : le triangle $SOM$ est **rectangle en $O$**.\n  D’après le **théorème de Pythagore** :\n$$SM^2 = SO^2 + OM^2 \\implies 10^2 = SO^2 + 6^2 \\implies SO^2 = 100 - 36 = 64$$\n  Comme $SO > 0$, on obtient :\n$$SO = \\sqrt{64} = 8\\text{ cm}$$\n\n**La hauteur exacte de la pyramide $SABCD$ est $SO = 8\\text{ cm}$.**',
              verification:
                '$(6\\,; 8\\,; 10)$ est le double du triplet pythagoricien $(3\\,; 4\\,; 5)$ : $SO = 8\\text{ cm}$ est exact !',
              pitfalls:
                'Confondre $OM$ ($6\\text{ cm}$) avec la demi-diagonale $OB$ ($6\\sqrt{2} \\approx 8{,}49\\text{ cm}$), ou additionner $10^2 + 6^2$ alors que $SM$ est l’hypoténuse !'
            },
            {
              label: '2',
              points: 4,
              statement:
                'Calculer le volume exact (en $\\text{cm}^3$) de la grande pyramide $SABCD$.',
              decoding:
                'Application directe de $V = \\dfrac{1}{3} \\times \\mathcal{A}_{\\text{base}} \\times h$ avec une base carrée d’aire $AB^2 = 12^2 = 144\\text{ cm}^2$ et $h = SO = 8\\text{ cm}$.',
              hint:
                'Calculer d’abord $\\mathcal{A}(ABCD) = 12^2 = 144\\text{ cm}^2$, puis $V = \\dfrac{1}{3} \\times 144 \\times 8$.',
              solution:
                'La base $ABCD$ est un carré de côté $12\\text{ cm}$, donc son aire vaut :\n\n$$\\mathcal{A}_{ABCD} = 12^2 = 144\\text{ cm}^2$$\n\nLe volume de la pyramide $SABCD$ de hauteur $SO = 8\\text{ cm}$ est donc :\n\n$$V_{SABCD} = \\frac{1}{3} \\times \\mathcal{A}_{ABCD} \\times SO = \\frac{1}{3} \\times 144 \\times 8 = 48 \\times 8 = 384\\text{ cm}^3$$\n\n**Le volume exact de la pyramide $SABCD$ est $384\\text{ cm}^3$.**',
              verification:
                '$144 \\div 3 = 48$ exact, et $48 \\times 8 = (50 - 2) \\times 8 = 400 - 16 = 384\\text{ cm}^3$.',
              pitfalls:
                'Oublier le facteur $\\dfrac{1}{3}$, ou utiliser $SM = 10\\text{ cm}$ au lieu de la hauteur verticale $SO = 8\\text{ cm}$ !'
            },
            {
              label: '3',
              points: 4,
              statement:
                'Déterminer le coefficient de réduction $k$ permettant de passer de la grande pyramide $SABCD$ à la petite pyramide $SA\'B\'C\'D\'$, puis préciser la nature géométrique et les dimensions exactes de la section $A\'B\'C\'D\'$.',
              decoding:
                '**Piège classique du Brevet** : le plan de coupe est à $2\\text{ cm}$ de la **base** ($OO\' = 2\\text{ cm}$), alors que le rapport de réduction se mesure toujours depuis le **sommet $S$** : $k = \\dfrac{SO\'}{SO}$ !',
              hint:
                'Calculer d’abord $SO\' = SO - OO\' = 8 - 2 = 6\\text{ cm}$, puis $k = \\dfrac{SO\'}{SO} = \\dfrac{6}{8} = \\dfrac{3}{4}$. Multiplier le côté $12\\text{ cm}$ par $k$.',
              solution:
                '- **Calcul de $SO\'$ et du coefficient $k$** : comme $O\' \\in [SO]$ avec $SO = 8\\text{ cm}$ et $OO\' = 2\\text{ cm}$ :\n$$SO\' = SO - OO\' = 8 - 2 = 6\\text{ cm}$$\nLe plan de coupe étant parallèle à la base, la pyramide $SA\'B\'C\'D\'$ est une réduction de la pyramide $SABCD$ de rapport :\n$$k = \\frac{SO\'}{SO} = \\frac{6}{8} = \\frac{3}{4} = 0{,}75$$\n\n- **Nature et dimensions de la section** : la section d’une pyramide par un plan parallèle à sa base est une réduction de la base de rapport $k$. Comme $ABCD$ est un carré de côté $12\\text{ cm}$, la section $A\'B\'C\'D\'$ est un **carré** de côté :\n$$A\'B\' = k \\times AB = \\frac{3}{4} \\times 12 = 9\\text{ cm}$$\n\n**Le coefficient de réduction est $k = \\dfrac{3}{4}$ ($0{,}75$) et la section $A\'B\'C\'D\'$ est un carré de côté $9\\text{ cm}$.**',
              verification:
                'On a bien $0 < k < 1$ et $9\\text{ cm} < 12\\text{ cm}$. Si la coupe était à $0\\text{ cm}$ de la base, $SO\' = 8$ et $k = 1$ (tout le carré). Cohérent !',
              pitfalls:
                'Écrire $k = \\dfrac{2}{8} = \\dfrac{1}{4}$ en confondant la distance à la base $OO\' = 2\\text{ cm}$ avec la hauteur de la petite pyramide $SO\' = 6\\text{ cm}$ ! C’est le piège n° 1 de cet exercice.'
            },
            {
              label: '4',
              points: 4,
              statement:
                'À l’aide du coefficient de réduction $k$, calculer l’aire de la section $A\'B\'C\'D\'$, puis le volume exact de la pyramide réduite $SA\'B\'C\'D\'$.',
              decoding:
                'Règle d’or des réductions : les aires sont multipliées par **$k^2$** et les volumes sont multipliés par **$k^3$** !',
              hint:
                'Avec $k = \\dfrac{3}{4}$, calculer $k^2 = \\dfrac{9}{16}$ et $k^3 = \\dfrac{27}{64}$, puis multiplier respectivement par $144\\text{ cm}^2$ et $384\\text{ cm}^3$.',
              solution:
                'Lors d’une réduction de rapport $k = \\dfrac{3}{4}$ :\n\n- **Aire de la section $A\'B\'C\'D\'$** (les aires sont multipliées par $k^2 = \\left(\\dfrac{3}{4}\\right)^2 = \\dfrac{9}{16}$) :\n$$\\mathcal{A}_{A\'B\'C\'D\'} = \\frac{9}{16} \\times 144 = 9 \\times 9 = 81\\text{ cm}^2$$\n\n- **Volume de la pyramide réduite $SA\'B\'C\'D\'$** (les volumes sont multipliés par $k^3 = \\left(\\dfrac{3}{4}\\right)^3 = \\dfrac{27}{64}$) :\n$$V_{SA\'B\'C\'D\'} = \\frac{27}{64} \\times 384 = 27 \\times 6 = 162\\text{ cm}^3$$\n\n**La section a une aire exacte de $81\\text{ cm}^2$ et la pyramide réduite a un volume exact de $162\\text{ cm}^3$.**',
              verification:
                'Contrôle par calcul direct (sans $k$) : carré de côté $9\\text{ cm} \\implies \\mathcal{A} = 9^2 = 81\\text{ cm}^2$, et $V\' = \\dfrac{1}{3} \\times 81 \\times 6 = 27 \\times 6 = 162\\text{ cm}^3$ ! Concordance absolue !',
              pitfalls:
                'Oublier de mettre $k$ au cube pour le volume (écrire $\\dfrac{3}{4} \\times 384 = 288\\text{ cm}^3$ ou $\\dfrac{9}{16} \\times 384 = 216\\text{ cm}^3$ est FAUX !).'
            },
            {
              label: '5',
              points: 4,
              statement:
                'En déduire le volume exact (en $\\text{cm}^3$, puis en centilitres) du **tronc de pyramide** formant le flacon. Combien de flacons identiques peut-on remplir entièrement avec un bidon de $5\\text{ L}$ de parfum ?',
              decoding:
                'Volume du tronc = $\\text{Grande pyramide} - \\text{Petite pyramide}$. Puis conversion $\\text{cm}^3 \\to \\text{cL}$ ($1\\text{ cL} = 10\\text{ cm}^3$) et division avec **troncature à l’entier inférieur** (on demande le nombre de flacons remplis **entièrement**) !',
              hint:
                'Calculer $384 - 162 = 222\\text{ cm}^3$, convertir $5\\text{ L}$ en $5\\,000\\text{ cm}^3$ et diviser $5\\,000$ par $222$.',
              solution:
                '- **Volume du tronc de pyramide** :\n$$V_{\\text{flacon}} = V_{SABCD} - V_{SA\'B\'C\'D\'} = 384 - 162 = 222\\text{ cm}^3$$\nComme $1\\text{ L} = 100\\text{ cL} = 1\\,000\\text{ cm}^3$, on a $1\\text{ cL} = 10\\text{ cm}^3$, donc :\n$$V_{\\text{flacon}} = \\frac{222}{10} = 22{,}2\\text{ cL}$$\n\n- **Nombre maximal de flacons entièrement remplis avec $5\\text{ L}$** : convertissons $5\\text{ L} = 5\\,000\\text{ cm}^3$ (soit $500\\text{ cL}$) :\n$$\\frac{5\\,000}{222} \\approx 22{,}52$$\nAvec $22$ flacons, on utilise $22 \\times 222 = 4\\,884\\text{ cm}^3 \\le 5\\,000\\text{ cm}^3$ (il reste $116\\text{ cm}^3$, insuffisant pour remplir un $23^\\text{e}$ flacon).\n\n**Le flacon a une contenance exacte de $222\\text{ cm}^3$ (soit $22{,}2\\text{ cL}$), et un bidon de $5\\text{ L}$ permet d’en remplir entièrement $22$.**',
              verification:
                '$22 \\times 22{,}2\\text{ cL} = 488{,}4\\text{ cL} \\le 500\\text{ cL} < 510{,}6\\text{ cL} = 23 \\times 22{,}2\\text{ cL}$. Exact !',
              pitfalls:
                'Arrondir $22{,}52$ à l’entier le plus proche ($23$) ! Ici le mot **entièrement** impose la valeur par défaut ($22$ flacons complets).'
            }
          ]
        }
      ]
    },

    /* =====================================================================
       SUJET 5 : BREVET (DNB) — SUJET « DÉFI MENTION TRÈS BIEN »
       ===================================================================== */
    {
      id: 'dnb-majorant-5',
      exam: 'brevet',
      track: 'Série Générale (DNB) · Niveau Mention Très Bien',
      title: 'Brevet (DNB) — Sujet « Défi Mention Très Bien » (Synthèse de l’Agrégé)',
      session: 'Sujet d’Excellence · Passerelle 3e → 2de',
      durationMinutes: 120,
      totalPoints: 100,
      difficulty: 'Défi Mention Très Bien',
      themes: [
        'Démonstrations d’arithmétique littérale',
        'Géométrie plane sans guidage',
        'Modélisation économique & Inéquations',
        'Probabilités à deux étapes sans remise',
        'Scratch (spirale & coordonnées) & Volume composé'
      ],
      overview:
        'Sujet de synthèse conçu par un Professeur Agrégé pour **viser 100/100 au DNB et préparer l’entrée en Seconde Générale d’excellence**. Contrairement aux sujets standards très guidés, certaines étapes intermédiaires doivent être **initiées par vous-même** (prouver un angle droit avant d’invoquer le parallélisme, calculer une hauteur par la double expression de l’aire, raisonner par disjonction de cas en arithmétique, gérer un tirage **sans remise**). **Conseil de l’Agrégé** : face à une question ouverte, posez-vous toujours deux questions : « Qu’est-ce que je sais ? » et « Quel théorème permet d’obtenir ce que je veux ? ».',
      exercises: [
        /* -------------------- EX 1 : DÉMONSTRATION LITTÉRALE D'ARITHMÉTIQUE (20 pts) -------------------- */
        {
          number: 1,
          title: 'Démonstration littérale d’arithmétique — Entiers consécutifs et parité',
          points: 20,
          recommendedTime: '25 min',
          themes: ['Calcul littéral', 'Multiples & Divisibilité', 'Parité (2k / 2k+1)', 'Disjonction de cas', 'Identités remarquables'],
          context:
            'Cet exercice entraîne à la **démonstration générale en arithmétique** (compétence reine du passage en Seconde). On rappelle qu’un entier relatif $a$ est dit :\n- **pair** s’il existe un entier $k$ tel que $a = 2k$ ;\n- **impair** s’il existe un entier $k$ tel que $a = 2k + 1$ ;\n- **multiple d’un entier $d$** s’il existe un entier $m$ tel que $a = d \\times m$.',
          svg: '',
          questions: [
            {
              label: '1',
              points: 3,
              statement:
                'Calculer la somme de trois entiers consécutifs sur trois exemples de votre choix. Quelle conjecture peut-on formuler quant à la divisibilité de cette somme ? Démontrer rigoureusement cette conjecture pour tout entier $n$.',
              decoding:
                'Trois entiers consécutifs s’écrivent $n$, $n + 1$ et $n + 2$ (ou encore plus symétriquement $m - 1$, $m$, $m + 1$ !). Factoriser la somme par $3$ pour prouver qu’elle est toujours multiple de $3$.',
              hint:
                'Additionner $n + (n + 1) + (n + 2)$, réduire, puis mettre $3$ en facteur.',
              solution:
                '- **Essais numériques** :\n  - $1 + 2 + 3 = 6 = 3 \\times 2$ ;\n  - $4 + 5 + 6 = 15 = 3 \\times 5$ ;\n  - $10 + 11 + 12 = 33 = 3 \\times 11$.\n  *Conjecture* : la somme de trois entiers consécutifs semble toujours être un **multiple de $3$** (et même égale au triple de l’entier du milieu).\n\n- **Démonstration générale** : soit $n$ un entier quelconque. Les trois entiers consécutifs commençant à $n$ sont $n$, $n + 1$ et $n + 2$. Leur somme vaut :\n$$S = n + (n + 1) + (n + 2) = 3n + 3 = 3(n + 1)$$\nComme $n$ est un entier, $n + 1$ est un entier, donc $S$ est bien de la forme $3m$ avec $m = n + 1 \\in \\mathbb{Z}$.\n\n**La somme de trois entiers consécutifs est donc toujours un multiple de $3$.**',
              verification:
                'Test avec des négatifs : $(-2) + (-1) + 0 = -3 = 3 \\times (-1)$, bien multiple de $3$ !',
              pitfalls:
                'Se contenter des trois exemples sans faire la preuve avec la lettre $n$ : trois exemples ne démontrent jamais une propriété vraie « pour tout entier » !'
            },
            {
              label: '2',
              points: 4,
              statement:
                'La somme de **quatre** entiers consécutifs est-elle toujours un multiple de $4$ ? Est-elle toujours paire ? Démontrer rigoureusement vos réponses.',
              decoding:
                'Calculer $n + (n+1) + (n+2) + (n+3) = 4n + 6$ : elle n’est **jamais** multiple de $4$ (reste $2$ modulo $4$), mais elle est **toujours paire** car $4n + 6 = 2(2n + 3)$ !',
              hint:
                'Calculer $S_4 = n + (n+1) + (n+2) + (n+3) = 4n + 6$. Tester $n = 1$ pour la divisibilité par $4$, et mettre $2$ en facteur pour la parité.',
              solution:
                'Soit $n$ un entier quelconque. La somme des quatre entiers consécutifs $n$, $n+1$, $n+2$ et $n+3$ vaut :\n\n$$S_4 = n + (n + 1) + (n + 2) + (n + 3) = 4n + 6$$\n\n- **Multiple de $4$ ? Non !** Contre-exemple : pour $n = 1$, $1 + 2 + 3 + 4 = 10$, qui n’est pas divisible par $4$. Plus généralement, $S_4 = 4(n + 1) + 2$, donc le reste de la division euclidienne de $S_4$ par $4$ vaut toujours $2 \\neq 0$ : la somme de quatre entiers consécutifs n’est **jamais** un multiple de $4$.\n- **Toujours paire ? Oui !** En factorisant par $2$ :\n$$S_4 = 4n + 6 = 2(2n + 3)$$\nComme $2n + 3$ est un entier, $S_4$ est toujours un multiple de $2$.\n\n**La somme de quatre entiers consécutifs n’est jamais un multiple de $4$, mais elle est toujours paire.**',
              verification:
                'Exemples : $0+1+2+3 = 6$ (pair, non multiple de $4$) ; $2+3+4+5 = 14$ (pair, non multiple de $4$).',
              pitfalls:
                'Généraliser naïvement la question 1 en pensant que « la somme de $k$ entiers consécutifs est toujours multiple de $k$ » : ce n’est vrai que lorsque $k$ est **impair** !'
            },
            {
              label: '3',
              points: 4,
              statement:
                'Démontrer que le **produit** de deux entiers consécutifs est toujours pair, puis démontrer que la **somme des carrés** de deux entiers consécutifs est toujours impaire.',
              decoding:
                'Première partie : preuve par **disjonction de cas** sur la parité de $n$ ($n = 2k$ ou $n = 2k + 1$). Seconde partie : calcul littéral direct $n^2 + (n + 1)^2 = 2(n^2 + n) + 1$ !',
              hint:
                'Pour $n(n + 1)$, traiter le cas $n$ pair ($n = 2k$) puis le cas $n$ impair ($n = 2k + 1$). Pour $n^2 + (n + 1)^2$, développer et faire apparaître $2(\\dots) + 1$.',
              solution:
                '- **Produit $n(n + 1)$ toujours pair** : distinguons deux cas selon la parité de l’entier $n$ :\n  - *Cas 1* : $n$ est pair, donc il existe $k \\in \\mathbb{Z}$ tel que $n = 2k$. Alors $n(n + 1) = 2k(2k + 1) = 2 \\times [k(2k + 1)]$, qui est pair.\n  - *Cas 2* : $n$ est impair, donc il existe $k \\in \\mathbb{Z}$ tel que $n = 2k + 1$. Alors $n + 1 = 2k + 2 = 2(k + 1)$ est pair, d’où $n(n + 1) = 2 \\times [(2k + 1)(k + 1)]$, qui est également pair.\n  Dans tous les cas, **le produit de deux entiers consécutifs est toujours pair**.\n\n- **Somme des carrés $n^2 + (n + 1)^2$ toujours impaire** : développons :\n$$n^2 + (n + 1)^2 = n^2 + (n^2 + 2n + 1) = 2n^2 + 2n + 1 = 2(n^2 + n) + 1$$\nComme $K = n^2 + n$ est un entier, cette expression est de la forme $2K + 1$.\n\n**La somme des carrés de deux entiers consécutifs est donc toujours un nombre impair.**',
              verification:
                'Pour $n = 3$ et $n + 1 = 4$ : produit $3 \\times 4 = 12$ (pair) ; somme des carrés $9 + 16 = 25$ (impair). Exact !',
              pitfalls:
                'Écrire « un des deux nombres est pair donc le produit est pair » sans rédiger explicitement les deux cas $n = 2k$ et $n = 2k + 1$ peut sembler un peu trop elliptique pour une copie Mention Très Bien : la disjonction de cas est irréprochable.'
            },
            {
              label: '4',
              points: 4,
              statement:
                'Démontrer que si l’on soustrait $1$ au carré d’un nombre impair quelconque, on obtient toujours un **multiple de $8$**.',
              decoding:
                'Magnifique enchaînement avec la question 3 ! Un entier impair s’écrit $2k + 1$. En développant $(2k + 1)^2 - 1$, on trouve $4k(k + 1)$ : comme $k(k + 1)$ est **pair** (question 3 !), le facteur $4 \\times 2 = 8$ apparaît !',
              hint:
                'Écrire l’entier impair sous la forme $2k + 1$, calculer $(2k + 1)^2 - 1$, factoriser par $4k$, puis réutiliser la question 3 sur $k(k + 1)$.',
              solution:
                'Soit $a$ un entier impair quelconque. Il existe un entier $k$ tel que $a = 2k + 1$. Calculons $a^2 - 1$ :\n\n$$\\begin{aligned} a^2 - 1 &= (2k + 1)^2 - 1 \\\\ &= (4k^2 + 4k + 1) - 1 \\\\ &= 4k^2 + 4k \\\\ &= 4k(k + 1) \\end{aligned}$$\n\nOr $k$ et $k + 1$ sont deux entiers consécutifs. D’après la question 3, leur produit $k(k + 1)$ est **toujours pair**, donc il existe un entier $m$ tel que $k(k + 1) = 2m$. On en déduit :\n\n$$a^2 - 1 = 4 \\times (2m) = 8m$$\n\n**Ainsi, en retranchant $1$ au carré de n’importe quel nombre impair, on obtient toujours un multiple de $8$.**',
              verification:
                'Exemples : $3^2 - 1 = 8 = 8 \\times 1$ ; $5^2 - 1 = 24 = 8 \\times 3$ ; $7^2 - 1 = 48 = 8 \\times 6$ ; $11^2 - 1 = 120 = 8 \\times 15$. Impressionnant !',
              pitfalls:
                'S’arrêter à $4k(k + 1)$ en ne prouvant que la divisibilité par $4$ ! C’est le lien avec la parité de $k(k + 1)$ qui fournit le facteur $2$ manquant pour atteindre $8$.'
            },
            {
              label: '5',
              points: 5,
              statement:
                'On pose, pour tout entier naturel $n$, $A(n) = (n + 2)^2 - (n - 2)^2$. Démontrer que $A(n) = 8n$ (donc que $A(n)$ est toujours un multiple de $8$), puis déterminer tous les entiers naturels $n$ tels que $50 \\le A(n) \\le 75$.',
              decoding:
                'Deux méthodes propres pour simplifier $A(n)$ : soit l’identité remarquable $a^2 - b^2 = (a - b)(a + b)$ (ultra rapide !), soit le développement des deux carrés. Puis encadrer $n$ en divisant la double inégalité par $8 > 0$.',
              hint:
                'Factoriser $(n + 2)^2 - (n - 2)^2 = [(n + 2) - (n - 2)][(n + 2) + (n - 2)]$, puis résoudre $50 \\le 8n \\le 75$ en cherchant les entiers $n$.',
              solution:
                '- **Simplification de $A(n)$** (par l’identité $a^2 - b^2 = (a - b)(a + b)$ avec $a = n + 2$ et $b = n - 2$) :\n$$\\begin{aligned} A(n) &= \\big((n + 2) - (n - 2)\\big)\\big((n + 2) + (n - 2)\\big) \\\\ &= (n + 2 - n + 2)(n + 2 + n - 2) \\\\ &= 4 \\times 2n = 8n \\end{aligned}$$\n*(Autre méthode : $(n^2 + 4n + 4) - (n^2 - 4n + 4) = 8n$.)*\nAinsi, pour tout entier $n$, $A(n) = 8n$ est bien un multiple de $8$.\n\n- **Détermination des entiers $n$ tels que $50 \\le A(n) \\le 75$** :\n$$50 \\le 8n \\le 75 \\iff \\frac{50}{8} \\le n \\le \\frac{75}{8} \\iff 6{,}25 \\le n \\le 9{,}375$$\nComme $n$ est un entier naturel, les valeurs possibles sont **$n = 7$, $n = 8$ et $n = 9$**.\n\n**Les entiers naturels cherchés sont $7$, $8$ et $9$** (donnant respectivement $A(7) = 56$, $A(8) = 64$ et $A(9) = 72$).',
              verification:
                '$8 \\times 6 = 48 < 50$ ; $8 \\times 7 = 56$ ; $8 \\times 8 = 64$ ; $8 \\times 9 = 72$ ; $8 \\times 10 = 80 > 75$. Exact !',
              pitfalls:
                'Erreur de parenthèses sur le signe moins : écrire $(n^2 + 4n + 4) - n^2 - 4n + 4 = 8$ au lieu de distribuer le signe moins sur tout $(n^2 - 4n + 4)$ !'
            }
          ]
        },

        /* -------------------- EX 2 : GÉOMÉTRIE SANS GUIDAGE (20 pts) -------------------- */
        {
          number: 2,
          title: 'Géométrie plane sans guidage — Étude d’une passerelle de montagne',
          points: 20,
          recommendedTime: '25 min',
          themes: ['Pythagore & Réciproque', 'Thalès', 'Distance d’un point à une droite', 'Parallélogramme', 'Trigonométrie'],
          context:
            'Un bureau d’études modélise le profil d’une passerelle métallique à l’aide de la figure ci-dessous :\n\n- Un triangle $ABC$ dont les côtés mesurent $AB = 7{,}5\\text{ m}$, $AC = 10\\text{ m}$ et $BC = 12{,}5\\text{ m}$ ;\n- Un point $D$ sur le segment $[AC]$ tel que $AD = 4\\text{ m}$ ;\n- La droite perpendiculaire à $(AC)$ passant par $D$ coupe le segment $[BC]$ en un point $E$ ;\n- Dans les questions 4 et 5, on place de plus un point $F$ sur la demi-droite $[BA)$ au-delà de $A$ tel que $AF = 4{,}5\\text{ m}$.',
          svg:
            '<svg viewBox="0 0 420 270" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Profil géométrique de la passerelle ABC avec D, E et F">' +
            '<rect width="420" height="270" rx="10" fill="#F8FAFC" stroke="#E2E8F0"/>' +
            '<polygon points="85,165 85,30 265,165" fill="#EFF6FF" fill-opacity="0.72"/>' +
            '<polygon points="157,165 157,84 265,165" fill="#CCFBF1" fill-opacity="0.65"/>' +
            '<rect x="157" y="153" width="12" height="12" fill="none" stroke="#0F766E" stroke-width="1.5"/>' +
            '<line x1="85" y1="30" x2="85" y2="246" stroke="#1E3A8A" stroke-width="2.2"/>' +
            '<line x1="85" y1="165" x2="265" y2="165" stroke="#1E293B" stroke-width="2.2"/>' +
            '<line x1="85" y1="30" x2="265" y2="165" stroke="#1E293B" stroke-width="2.2"/>' +
            '<line x1="157" y1="165" x2="157" y2="84" stroke="#0F766E" stroke-width="2.4"/>' +
            '<line x1="85" y1="246" x2="157" y2="84" stroke="#B45309" stroke-width="1.8" stroke-dasharray="5,4"/>' +
            '<line x1="85" y1="246" x2="265" y2="165" stroke="#DC2626" stroke-width="1.7" stroke-dasharray="5,4"/>' +
            '<line x1="85" y1="246" x2="157" y2="165" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="4,4"/>' +
            '<circle cx="85" cy="165" r="3.4" fill="#0F172A"/>' +
            '<circle cx="85" cy="30" r="3.4" fill="#0F172A"/>' +
            '<circle cx="265" cy="165" r="3.4" fill="#0F172A"/>' +
            '<circle cx="157" cy="165" r="3.4" fill="#0F766E"/>' +
            '<circle cx="157" cy="84" r="3.4" fill="#0F766E"/>' +
            '<circle cx="85" cy="246" r="3.4" fill="#B45309"/>' +
            '<g font-family="system-ui, -apple-system, sans-serif" font-size="13.5" font-weight="700" fill="#0F172A">' +
            '<text x="66" y="170">A</text>' +
            '<text x="66" y="34">B</text>' +
            '<text x="274" y="170">C</text>' +
            '<text x="155" y="185" fill="#0F766E">D</text>' +
            '<text x="159" y="74" fill="#0F766E">E</text>' +
            '<text x="66" y="253" fill="#B45309">F</text>' +
            '</g>' +
            '<g font-family="system-ui, -apple-system, sans-serif" font-size="11.5" font-weight="600">' +
            '<text x="32" y="102" fill="#1E3A8A">7,5 m</text>' +
            '<text x="32" y="210" fill="#B45309">4,5 m</text>' +
            '<text x="180" y="88" fill="#334155">12,5 m</text>' +
            '<text x="112" y="157" fill="#0F766E">4 m</text>' +
            '<text x="200" y="185" fill="#334155">AC = 10 m</text>' +
            '<text x="295" y="42" font-size="11" font-weight="500" fill="#64748B">(DE) ⊥ (AC)</text>' +
            '<text x="295" y="58" font-size="11" font-weight="500" fill="#64748B">B, A, F alignés</text>' +
            '</g></svg>',
          questions: [
            {
              label: '1',
              points: 4,
              statement:
                'Démontrer que les droites $(AB)$ et $(DE)$ sont parallèles.',
              decoding:
                '**Question sans guidage typique Mention Très Bien** : on sait que $(DE) \\perp (AC)$, donc pour prouver $(AB) \\parallel (DE)$, il faut d’abord avoir l’initiative de prouver que $(AB) \\perp (AC)$ grâce à la **réciproque du théorème de Pythagore** dans $ABC$ !',
              hint:
                'Étape 1 : dans $ABC$, comparer $BC^2$ et $AB^2 + AC^2$ pour montrer que $ABC$ est rectangle en $A$. Étape 2 : utiliser la propriété de deux droites perpendiculaires à une même troisième $(AC)$.',
              solution:
                '- **Étape 1 : Nature du triangle $ABC$**.\n  Le plus grand côté est $[BC]$ ($12{,}5 > 10 > 7{,}5$). Calculons séparément :\n  - $BC^2 = 12{,}5^2 = 156{,}25$ ;\n  - $AB^2 + AC^2 = 7{,}5^2 + 10^2 = 56{,}25 + 100 = 156{,}25$.\n  On constate que $BC^2 = AB^2 + AC^2$. D’après la **réciproque du théorème de Pythagore**, le triangle $ABC$ est **rectangle en $A$**, donc $(AB) \\perp (AC)$.\n\n- **Étape 2 : Parallélisme**.\n  On a démontré que $(AB) \\perp (AC)$, et par hypothèse $(DE) \\perp (AC)$.\n  Or, **si deux droites sont perpendiculaires à une même troisième droite, alors elles sont parallèles entre elles**.\n\n**Les droites $(AB)$ et $(DE)$ sont donc parallèles.**',
              verification:
                '$(7{,}5\\,; 10\\,; 12{,}5) = 2{,}5 \\times (3\\,; 4\\,; 5)$ : le triangle est rigoureusement rectangle en $A$.',
              pitfalls:
                'Sauter l’étape 1 en affirmant « d’après la figure, $(AB) \\perp (AC)$ » : l’angle droit en $A$ n’est **pas** donné dans l’énoncé, il doit être démontré !'
            },
            {
              label: '2',
              points: 4,
              statement:
                'Calculer les longueurs exactes $DE$, $CE$ et $EB$.',
              decoding:
                'Dans le triangle $CAB$, $D \\in [CA]$, $E \\in [CB]$ et $(DE) \\parallel (AB)$ $\\implies$ **théorème de Thalès** depuis le sommet $C$ ! Attention : calculer d’abord $CD = AC - AD = 6\\text{ m}$ (ne pas prendre $AD = 4\\text{ m}$ !).',
              hint:
                'Calculer $CD = 10 - 4 = 6\\text{ m}$, appliquer Thalès depuis $C$ : $\\dfrac{CD}{CA} = \\dfrac{CE}{CB} = \\dfrac{DE}{AB}$, puis $EB = CB - CE$.',
              solution:
                'Comme $D \\in [AC]$ avec $AC = 10\\text{ m}$ et $AD = 4\\text{ m}$, on a :\n\n$$CD = AC - AD = 10 - 4 = 6\\text{ m}$$\n\nDans le triangle $CAB$, les points $C, D, A$ et $C, E, B$ sont alignés et les droites $(DE)$ et $(AB)$ sont parallèles (question 1). D’après le **théorème de Thalès** :\n\n$$\\frac{CD}{CA} = \\frac{CE}{CB} = \\frac{DE}{AB} \\implies \\frac{6}{10} = \\frac{CE}{12{,}5} = \\frac{DE}{7{,}5}$$\n\nLe rapport vaut $0{,}6$. On en déduit :\n- $DE = 0{,}6 \\times 7{,}5 = 4{,}5\\text{ m}$ ;\n- $CE = 0{,}6 \\times 12{,}5 = 7{,}5\\text{ m}$.\n\nEnfin, comme $E \\in [CB]$ :\n\n$$EB = CB - CE = 12{,}5 - 7{,}5 = 5\\text{ m}$$\n\n**On obtient exactement $DE = 4{,}5\\text{ m}$, $CE = 7{,}5\\text{ m}$ et $EB = 5\\text{ m}$.**',
              verification:
                'Dans $CDE$ rectangle en $D$ : $CD^2 + DE^2 = 6^2 + 4{,}5^2 = 36 + 20{,}25 = 56{,}25 = 7{,}5^2 = CE^2$. Exact !',
              pitfalls:
                'Piège redoutable : écrire $\\dfrac{AD}{AC} = \\dfrac{4}{10}$ au lieu de $\\dfrac{CD}{CA} = \\dfrac{6}{10}$ ! Les quotients de Thalès partent toujours du **sommet opposé aux parallèles** (ici $C$, et non $A$).'
            },
            {
              label: '3',
              points: 4,
              statement:
                'Un câble de renfort doit relier le point $A$ au point $H$ de la poutre $[BC]$ tel que la longueur $AH$ soit minimale (autrement dit, $AH$ est la **distance du point $A$ à la droite $(BC)$**). Calculer la longueur exacte $AH$.',
              decoding:
                '**Réflexe de Majorant** : la distance d’un point à une droite est la longueur de la **hauteur** issue de $A$ ! Dans un triangle rectangle, elle s’obtient instantanément en écrivant l’**aire de deux façons différentes** : $\\dfrac{AB \\times AC}{2} = \\dfrac{BC \\times AH}{2}$ !',
              hint:
                'Exprimer l’aire du triangle $ABC$ d’une part avec les côtés de l’angle droit $AB$ et $AC$, d’autre part avec la base $BC$ et la hauteur $AH$.',
              solution:
                'La distance du point $A$ à la droite $(BC)$ est la longueur $AH$ où $H$ est le pied de la hauteur issue de $A$ dans le triangle $ABC$ (donc $(AH) \\perp (BC)$).\n\nExprimons l’aire du triangle $ABC$ de deux façons :\n\n1. Comme $ABC$ est rectangle en $A$ :\n$$\\mathcal{A}(ABC) = \\frac{AB \\times AC}{2} = \\frac{7{,}5 \\times 10}{2} = 37{,}5\\text{ m}^2$$\n2. En prenant $[BC]$ comme base et $[AH]$ comme hauteur associée :\n$$\\mathcal{A}(ABC) = \\frac{BC \\times AH}{2} = \\frac{12{,}5 \\times AH}{2}$$\n\nEn égalisant les deux expressions :\n\n$$\\frac{12{,}5 \\times AH}{2} = 37{,}5 \\iff 12{,}5 \\times AH = 75 \\iff AH = \\frac{75}{12{,}5} = 6\\text{ m}$$\n\n*(Autre méthode par trigonométrie : $\\sin(\\widehat{ABC}) = \\dfrac{AC}{BC} = \\dfrac{10}{12{,}5} = 0{,}8$, et dans $ABH$ rectangle en $H$, $AH = AB \\times \\sin(\\widehat{ABC}) = 7{,}5 \\times 0{,}8 = 6\\text{ m}$.)*\n\n**La longueur exacte du câble de renfort est $AH = 6\\text{ m}$.**',
              verification:
                '$6\\text{ m} < AB = 7{,}5\\text{ m} < AC = 10\\text{ m}$ (la hauteur est bien plus courte que les deux côtés de l’angle droit !).',
              pitfalls:
                'Croire que $H$ est le milieu de $[BC]$ ! Dans un triangle rectangle non isocèle, la hauteur issue de l’angle droit ne tombe **jamais** au milieu de l’hypoténuse.'
            },
            {
              label: '4',
              points: 4,
              statement:
                'Démontrer que le quadrilatère $AFDE$ est un parallélogramme, puis calculer la longueur exacte de sa diagonale $[FE]$ (ainsi que son arrondi au centimètre près).',
              decoding:
                'Un quadrilatère non croisé possédant **deux côtés opposés parallèles et de même longueur** ($[AF]$ et $[DE]$) est un parallélogramme ! Pour la diagonale $FE$, repérer que les diagonales d’un parallélogramme se coupent en leur **milieu $I$**, donc $AI = \\dfrac{AD}{2} = 2\\text{ m}$, puis Pythagore dans $AIF$ rectangle en $A$ (ou projeter $E$ sur $(FB)$) !',
              hint:
                'Comparer les directions et les longueurs de $[AF]$ et $[DE]$ ($4{,}5\\text{ m}$ chacun !). Puis calculer $FE$ en notant $I$ le milieu de $[AD]$ ($FE = 2 IF$ avec $IF^2 = AI^2 + AF^2$), ou en formant le triangle rectangle de côtés $4\\text{ m}$ et $4{,}5 + 4{,}5 = 9\\text{ m}$.',
              solution:
                '- **Nature du quadrilatère $AFDE$** :\n  - Les points $B, A, F$ étant alignés, les droites $(AF)$ et $(AB)$ sont confondues. Or $(AB) \\parallel (DE)$ (question 1), donc $(AF) \\parallel (DE)$.\n  - De plus, $AF = 4{,}5\\text{ m}$ (énoncé) et $DE = 4{,}5\\text{ m}$ (question 2), donc $AF = DE$.\n  - Enfin, $F$ et $E$ sont situés de part et d’autre de la droite $(AC)$, donc le quadrilatère $AFDE$ est non croisé.\n  Or **un quadrilatère non croisé ayant deux côtés opposés parallèles et de même longueur est un parallélogramme**. **Donc $AFDE$ est un parallélogramme.**\n\n- **Longueur exacte de la diagonale $[FE]$** :\n  Les diagonales $[AD]$ et $[FE]$ du parallélogramme $AFDE$ se coupent en leur milieu commun $I$. Ainsi $AI = \\dfrac{AD}{2} = \\dfrac{4}{2} = 2\\text{ m}$ et $FE = 2 \\times IF$.\n  Dans le triangle $AIF$ rectangle en $A$ (car $(AF) \\perp (AC)$), d’après le **théorème de Pythagore** :\n$$IF^2 = AI^2 + AF^2 = 2^2 + 4{,}5^2 = 4 + 20{,}25 = 24{,}25$$\n  D’où $IF = \\sqrt{24{,}25}\\text{ m}$ et :\n$$FE = 2\\sqrt{24{,}25} = \\sqrt{4 \\times 24{,}25} = \\sqrt{97}\\text{ m} \\approx 9{,}8489\\text{ m}$$\n*(Vérification immédiate : horizontalement entre $F$ et $E$ il y a $4\\text{ m}$, verticalement il y a $4{,}5 + 4{,}5 = 9\\text{ m}$, d’où $FE = \\sqrt{4^2 + 9^2} = \\sqrt{16 + 81} = \\sqrt{97}\\text{ m}$.)*\n\n**La diagonale mesure exactement $FE = \\sqrt{97}\\text{ m}$, soit environ $9{,}85\\text{ m}$ (arrondi au centimètre près).**',
              verification:
                '$9{,}8^2 = 96{,}04 < 97 < 98{,}01 = 9{,}9^2$, et $9{,}85^2 = 97{,}0225$ : arrondi $9{,}85\\text{ m}$ rigoureusement exact !',
              pitfalls:
                'Croire que $AFDE$ est un **rectangle** ! $F$ est au-delà de $A$ (en dessous de $(AC)$) alors que $E$ est au-dessus de $(AC)$ : les côtés $[AF]$ et $[DE]$ sont orientés en sens contraires, donc l’angle $\\widehat{FAD}$ vaut $90^\\circ$, mais l’angle $\\widehat{AFD}$ est aigu !'
            },
            {
              label: '5',
              points: 4,
              statement:
                'Calculer la mesure de l’angle $\\widehat{ACB}$ et celle de l’angle $\\widehat{ACF}$ (arrondies au dixième de degré près), puis en déduire la mesure de l’angle $\\widehat{FCB}$ arrondie au dixième de degré près.',
              decoding:
                'Deux triangles rectangles en $A$ ($ABC$ et $AFC$) partagent le côté $[AC]$ : calculer chaque angle par la **tangente** en gardant une précision interne suffisante avant d’additionner $\\widehat{FCB} = \\widehat{ACB} + \\widehat{ACF}$ !',
              hint:
                'Dans $ABC$ rectangle en $A$, $\\tan(\\widehat{ACB}) = \\dfrac{7{,}5}{10}$. Dans $AFC$ rectangle en $A$, $\\tan(\\widehat{ACF}) = \\dfrac{4{,}5}{10}$. Attention à additionner les valeurs non arrondies avant d’arrondir la somme !',
              solution:
                '- **Calcul de $\\widehat{ACB}$** : dans le triangle $ABC$ rectangle en $A$ :\n$$\\tan\\!\\left(\\widehat{ACB}\\right) = \\frac{AB}{AC} = \\frac{7{,}5}{10} = 0{,}75 \\implies \\widehat{ACB} = \\arctan(0{,}75) \\approx 36{,}870^\\circ$$\nArrondi au dixième près : **$\\widehat{ACB} \\approx 36{,}9^\\circ$**.\n\n- **Calcul de $\\widehat{ACF}$** : le triangle $AFC$ est également rectangle en $A$ (car $F \\in (AB)$ et $(AB) \\perp (AC)$) :\n$$\\tan\\!\\left(\\widehat{ACF}\\right) = \\frac{AF}{AC} = \\frac{4{,}5}{10} = 0{,}45 \\implies \\widehat{ACF} = \\arctan(0{,}45) \\approx 24{,}228^\\circ$$\nArrondi au dixième près : **$\\widehat{ACF} \\approx 24{,}2^\\circ$**.\n\n- **Déduction de $\\widehat{FCB}$** : comme $A \\in [BF]$, les angles $\\widehat{ACB}$ et $\\widehat{ACF}$ sont adjacents :\n$$\\widehat{FCB} = \\widehat{ACB} + \\widehat{ACF} \\approx 36{,}870^\\circ + 24{,}228^\\circ = 61{,}098^\\circ$$\n\n**On obtient $\\widehat{ACB} \\approx 36{,}9^\\circ$, $\\widehat{ACF} \\approx 24{,}2^\\circ$ et $\\widehat{FCB} \\approx 61{,}1^\\circ$ (arrondis au dixième de degré près).**',
              verification:
                'Ici, même la somme des arrondis $36{,}9 + 24{,}2 = 61{,}1^\\circ$ coïncide avec l’arrondi de la somme exacte $61{,}098^\\circ \\approx 61{,}1^\\circ$ !',
              pitfalls:
                'Oublier de justifier pourquoi le triangle $AFC$ est rectangle en $A$, ou prendre $\\dfrac{10}{4{,}5}$ (qui donne l’angle $\\widehat{AFC} \\approx 65{,}8^\\circ$ au lieu de $\\widehat{ACF}$).'
            }
          ]
        },

        /* -------------------- EX 3 : MODÉLISATION FONCTIONNELLE & INÉQUATION (20 pts) -------------------- */
        {
          number: 3,
          title: 'Modélisation fonctionnelle — Gestion budgétaire et inéquations',
          points: 20,
          recommendedTime: '25 min',
          themes: ['Fonctions linéaire et affine', 'Bénéfice = Recette - Coût', 'Inéquations du 1er degré', 'Pourcentage d’évolution'],
          context:
            'Une association d’élèves fabrique et vend des gourdes isothermes gravées au logo du collège pour financer un voyage scientifique.\n\n- Les **coûts fixes** (maquette et location de la graveuse) s’élèvent à $450\\text{ €}$ ;\n- Le **coût variable de fabrication** est de $7{,}50\\text{ €}$ par gourde ;\n- Chaque gourde est vendue au **prix unitaire** de $15\\text{ €}$.\n\nOn note $x$ le nombre de gourdes fabriquées et vendues (avec $0 \\le x \\le 200$, capacité maximale de production).',
          svg: '',
          questions: [
            {
              label: '1',
              points: 3,
              statement:
                'Exprimer en fonction de $x$ le coût total de fabrication $C(x)$ et la recette totale $R(x)$. Préciser la nature mathématique de chacune de ces deux fonctions.',
              decoding:
                'Modélisation économique standard (très présente en 2de et 1re) : coût total = coût variable $\\times x +$ coûts fixes ; recette = prix de vente $\\times x$.',
              hint:
                '$C(x) = 7{,}5x + 450$ et $R(x) = 15x$. Distinguer fonction **affine** ($ax + b$) et fonction **linéaire** ($ax$).',
              solution:
                'Pour $x$ gourdes produites et vendues :\n\n- **Coût total** : $C(x) = 7{,}5x + 450$. Il s’agit d’une **fonction affine** (de la forme $ax + b$ avec $a = 7{,}5$ et $b = 450 \\neq 0$).\n- **Recette totale** : $R(x) = 15x$. Il s’agit d’une **fonction linéaire** (de la forme $ax$ avec $a = 15$, traduisant une situation de proportionnalité).',
              verification:
                'Pour $x = 0$ gourde : $C(0) = 450\\text{ €}$ (les coûts fixes restent dus) et $R(0) = 0\\text{ €}$. Cohérent !',
              pitfalls:
                'Inverser coûts fixes et coût variable (écrire $450x + 7{,}5$ !) ou qualifier $C(x)$ de « linéaire ».'
            },
            {
              label: '2',
              points: 4,
              statement:
                'Le bénéfice $B(x)$ est défini par $B(x) = R(x) - C(x)$. Montrer que $B(x) = 7{,}5x - 450$. Calculer $B(40)$ et interpréter concrètement ce résultat.',
              decoding:
                'Piège de parenthèses : dans $R(x) - C(x)$, il faut impérativement entourer $C(x)$ de parenthèses pour soustraire **aussi** les $450\\text{ €}$ de coûts fixes !',
              hint:
                'Écrire $B(x) = 15x - (7{,}5x + 450)$, supprimer les parenthèses en changeant les signes, puis remplacer $x$ par $40$.',
              solution:
                'Par définition du bénéfice :\n\n$$\\begin{aligned} B(x) &= R(x) - C(x) \\\\ &= 15x - (7{,}5x + 450) \\\\ &= 15x - 7{,}5x - 450 \\\\ &= 7{,}5x - 450 \\end{aligned}$$\n\nCalculons $B(40)$ :\n\n$$B(40) = 7{,}5 \\times 40 - 450 = 300 - 450 = -150$$\n\n*Interprétation concrète* : si l’association ne vend que $40$ gourdes, le bénéfice est négatif, ce qui signifie qu’elle subit une **perte (un déficit) de $150\\text{ €}$**.',
              verification:
                'Vérification séparée : $R(40) = 15 \\times 40 = 600\\text{ €}$ et $C(40) = 7{,}5 \\times 40 + 450 = 750\\text{ €}$ ; $600 - 750 = -150\\text{ €}$. Exact !',
              pitfalls:
                'Écrire $15x - 7{,}5x + 450 = 7{,}5x + 450$ en oubliant les parenthèses autour de $C(x)$ : cela ferait croire que le bénéfice est toujours positif !'
            },
            {
              label: '3',
              points: 4,
              statement:
                'Résoudre l’inéquation $B(x) > 0$. À partir de combien de gourdes vendues l’opération dégage-t-elle un bénéfice strictement positif ?',
              decoding:
                'Résolution d’une inéquation du premier degré : diviser par $7{,}5 > 0$ **conserve** le sens de l’inégalité. Attention au passage à l’entier suivant pour une inégalité **stricte** !',
              hint:
                'Résoudre $7{,}5x - 450 > 0 \\iff 7{,}5x > 450 \\iff x > 60$. Que se passe-t-il pour $x = 60$ ?',
              solution:
                'Résolvons l’inéquation $B(x) > 0$ :\n\n$$\\begin{aligned} 7{,}5x - 450 &> 0 \\\\ 7{,}5x &> 450 \\\\ x &> \\frac{450}{7{,}5} \\\\ x &> 60 \\end{aligned}$$\n\n*(Le sens de l’inégalité est conservé car $7{,}5 > 0$.)*\n\nPour $x = 60$, le bénéfice est nul ($B(60) = 0\\text{ €}$, c’est le seuil d’équilibre). Comme $x$ est un entier, $x > 60$ signifie $x \\ge 61$.\n\n**L’opération dégage un bénéfice strictement positif à partir de $61$ gourdes vendues.**',
              verification:
                '$B(60) = 7{,}5 \\times 60 - 450 = 0\\text{ €}$ ; $B(61) = 7{,}5 \\times 61 - 450 = +7{,}50\\text{ €} > 0$. Exact !',
              pitfalls:
                'Répondre « à partir de $60$ gourdes » alors qu’à $60$ gourdes, le bénéfice vaut $0\\text{ €}$ et n’est donc pas strictement positif !'
            },
            {
              label: '4',
              points: 4,
              statement:
                'L’association a besoin d’un bénéfice d’**au moins $780\\text{ €}$** pour payer le transport du voyage. Poser et résoudre une inéquation afin de déterminer le nombre minimal de gourdes à vendre.',
              decoding:
                '« Au moins $780\\text{ €}$ » $\\iff B(x) \\ge 780$ (inégalité **large** cette fois !).',
              hint:
                'Résoudre $7{,}5x - 450 \\ge 780$, soit $7{,}5x \\ge 1\\,230$.',
              solution:
                'On cherche les entiers $x \\in [0\\,; 200]$ tels que $B(x) \\ge 780$ :\n\n$$\\begin{aligned} 7{,}5x - 450 &\\ge 780 \\\\ 7{,}5x &\\ge 780 + 450 \\\\ 7{,}5x &\\ge 1\\,230 \\\\ x &\\ge \\frac{1\\,230}{7{,}5} \\\\ x &\\ge 164 \\end{aligned}$$\n\nComme $164 \\le 200$, cet objectif est réalisable dans la limite de la capacité de production.\n\n**L’association doit vendre au minimum $164$ gourdes pour dégager au moins $780\\text{ €}$ de bénéfice.**',
              verification:
                '$7{,}5 \\times 164 = 1\\,230$, donc $B(164) = 1\\,230 - 450 = 780\\text{ €}$ exactement ; $B(163) = 772{,}50\\text{ €} < 780\\text{ €}$.',
              pitfalls:
                'Oublier de vérifier que la solution ($164$) respecte bien la capacité maximale de production ($200$ gourdes).'
            },
            {
              label: '5',
              points: 5,
              statement:
                'Un second fournisseur propose de réduire le coût variable de fabrication de **$20\\,\\%$**, mais exige en contrepartie une hausse de **$90\\text{ €}$** des coûts fixes.\n- Exprimer le nouveau coût total $C_2(x)$ en fonction de $x$ ;\n- Résoudre une inéquation pour déterminer à partir de combien de gourdes cette nouvelle offre est **strictement plus avantageuse** que l’offre initiale ;\n- Calculer le pourcentage d’augmentation du bénéfice maximal (pour $200$ gourdes vendues) obtenu grâce à cette offre.',
              decoding:
                'Synthèse complète de 3 compétences : baisse de $20\\,\\%$ ($\\times 0{,}80$), inéquation comparative $C_2(x) < C(x)$ (attention au signe si l’on passe les $x$ à gauche !), et taux d’évolution $\\dfrac{B_2 - B}{B} \\times 100$.',
              hint:
                'Nouveau coût unitaire $= 7{,}50 \\times 0{,}80 = 6\\text{ €}$ ; nouveaux coûts fixes $= 450 + 90 = 540\\text{ €}$. Résoudre $6x + 540 < 7{,}5x + 450$. Puis comparer $B(200)$ et $B_2(200)$.',
              solution:
                '- **Expression de $C_2(x)$** :\n  - Nouveau coût unitaire après baisse de $20\\,\\%$ : $7{,}50 \\times (1 - 0{,}20) = 7{,}50 \\times 0{,}80 = 6\\text{ €}$.\n  - Nouveaux coûts fixes : $450 + 90 = 540\\text{ €}$.\n  Donc :\n$$C_2(x) = 6x + 540$$\n\n- **Comparaison des offres** : la nouvelle offre est strictement plus avantageuse lorsque $C_2(x) < C(x)$ :\n$$\\begin{aligned} 6x + 540 &< 7{,}5x + 450 \\\\ 540 - 450 &< 7{,}5x - 6x \\\\ 90 &< 1{,}5x \\\\ \\frac{90}{1{,}5} &< x \\\\ 60 &< x \\end{aligned}$$\n  La nouvelle offre est donc **strictement plus avantageuse à partir de $61$ gourdes fabriquées**.\n\n- **Pourcentage d’augmentation du bénéfice maximal (pour $x = 200$)** :\n  - Bénéfice maximal initial : $B(200) = 7{,}5 \\times 200 - 450 = 1\\,500 - 450 = 1\\,050\\text{ €}$.\n  - Nouveau bénéfice maximal : $R(200) = 15 \\times 200 = 3\\,000\\text{ €}$ et $C_2(200) = 6 \\times 200 + 540 = 1\\,740\\text{ €}$, d’où :\n$$B_2(200) = 3\\,000 - 1\\,740 = 1\\,260\\text{ €}$$\n  - Taux d’augmentation :\n$$\\frac{B_2(200) - B(200)}{B(200)} \\times 100 = \\frac{1\\,260 - 1\\,050}{1\\,050} \\times 100 = \\frac{210}{1\\,050} \\times 100 = 0{,}20 \\times 100 = 20\\,\\%$$\n\n**Cette offre est strictement plus avantageuse dès $61$ gourdes et fait augmenter le bénéfice maximal d’exactement $20\\,\\%$ (de $1\\,050\\text{ €}$ à $1\\,260\\text{ €}$).**',
              verification:
                '$1\\,050 \\times 1{,}20 = 1\\,260\\text{ €}$, et pour $x = 60$ : $C(60) = 900\\text{ €} = C_2(60)$ ! Exact !',
              pitfalls:
                'Si l’on résout $-1{,}5x < -90$, **ne surtout pas oublier d’inverser le sens de l’inégalité** en divisant par $-1{,}5 < 0$ ($x > 60$) ! Pour le pourcentage d’augmentation, toujours diviser par la **valeur initiale** ($1\\,050$), jamais par la valeur finale ($1\\,260$).'
            }
          ]
        },

        /* -------------------- EX 4 : PROBABILITÉS SANS REMISE (20 pts) -------------------- */
        {
          number: 4,
          title: 'Probabilités à deux étapes sans remise & Équation probabiliste',
          points: 20,
          recommendedTime: '20 min',
          themes: ['Tirage sans remise', 'Arbre pondéré', 'Événement contraire', 'Mise en équation'],
          context:
            'Une boîte opaque contient $10$ jetons indiscernables au toucher :\n- $5$ jetons rouges ($R$) ;\n- $3$ jetons verts ($V$) ;\n- $2$ jetons bleus ($B$).\n\nDans les questions 1 à 4, on tire au hasard successivement et **sans remise** deux jetons de la boîte.',
          svg: '',
          questions: [
            {
              label: '1',
              points: 4,
              statement:
                'Expliquer comment évoluent les probabilités lors du second tirage (sans remise), puis dresser l’arbre pondéré (ou le tableau complet des $9$ chemins pondérés) représentant cette expérience aléatoire.',
              decoding:
                'Mot-clé décisif : **SANS REMISE** ! Au second tirage, il ne reste plus que **$9$ jetons** dans la boîte, et l’effectif de la couleur déjà tirée a diminué de $1$ !',
              hint:
                'Au 1er tirage, les dénominateurs valent $10$. Au 2e tirage, tous les dénominateurs valent $9$ ; par exemple après avoir tiré $R$, il reste $4$ rouges, $3$ verts et $2$ bleus.',
              solution:
                'Puisque le tirage s’effectue **sans remise**, après le premier tirage il ne reste que **$9$ jetons** dans la boîte, et le nombre de jetons de la couleur déjà tirée a diminué de $1$ (tandis que les effectifs des deux autres couleurs restent inchangés).\n\nIl y a $3 \\times 3 = 9$ chemins possibles dans l’arbre pondéré, récapitulés ci-dessous :\n\n| 1er tirage (sur $10$) | 2e tirage (sur $9$) | Issue | Probabilité du chemin |\n| :---: | :---: | :---: | :---: |\n| $R \\; (5/10)$ | $R \\; (4/9)$ | $(R\\,;R)$ | $\\dfrac{5}{10}\\times\\dfrac{4}{9}=\\dfrac{20}{90}$ |\n| $R \\; (5/10)$ | $V \\; (3/9)$ | $(R\\,;V)$ | $\\dfrac{5}{10}\\times\\dfrac{3}{9}=\\dfrac{15}{90}$ |\n| $R \\; (5/10)$ | $B \\; (2/9)$ | $(R\\,;B)$ | $\\dfrac{5}{10}\\times\\dfrac{2}{9}=\\dfrac{10}{90}$ |\n| $V \\; (3/10)$ | $R \\; (5/9)$ | $(V\\,;R)$ | $\\dfrac{3}{10}\\times\\dfrac{5}{9}=\\dfrac{15}{90}$ |\n| $V \\; (3/10)$ | $V \\; (2/9)$ | $(V\\,;V)$ | $\\dfrac{3}{10}\\times\\dfrac{2}{9}=\\dfrac{6}{90}$ |\n| $V \\; (3/10)$ | $B \\; (2/9)$ | $(V\\,;B)$ | $\\dfrac{3}{10}\\times\\dfrac{2}{9}=\\dfrac{6}{90}$ |\n| $B \\; (2/10)$ | $R \\; (5/9)$ | $(B\\,;R)$ | $\\dfrac{2}{10}\\times\\dfrac{5}{9}=\\dfrac{10}{90}$ |\n| $B \\; (2/10)$ | $V \\; (3/9)$ | $(B\\,;V)$ | $\\dfrac{2}{10}\\times\\dfrac{3}{9}=\\dfrac{6}{90}$ |\n| $B \\; (2/10)$ | $B \\; (1/9)$ | $(B\\,;B)$ | $\\dfrac{2}{10}\\times\\dfrac{1}{9}=\\dfrac{2}{90}$ |',
              verification:
                'Somme des $9$ probabilités : $\\dfrac{20 + 15 + 10 + 15 + 6 + 6 + 10 + 6 + 2}{90} = \\dfrac{90}{90} = 1$. Et à chaque nœud, la somme des $3$ branches vaut bien $1$ ($\\frac{4+3+2}{9}$, $\\frac{5+2+2}{9}$, $\\frac{5+3+1}{9}$).',
              pitfalls:
                'Garder le dénominateur $10$ au deuxième tirage (comme dans un tirage avec remise) ou diminuer l’effectif de **toutes** les couleurs au lieu de celle qui vient d’être tirée !'
            },
            {
              label: '2',
              points: 4,
              statement:
                'Calculer, sous forme de fraction irréductible, la probabilité d’obtenir **deux jetons de la même couleur**, puis en déduire la probabilité d’obtenir **deux jetons de couleurs différentes**.',
              decoding:
                'Additionner les $3$ chemins « même couleur » $(R\\,;R)$, $(V\\,;V)$ et $(B\\,;B)$ (garder le dénominateur commun $90$ avant de simplifier à la fin !), puis utiliser l’événement contraire ($1 - P$).',
              hint:
                'Additionner $\\dfrac{20}{90} + \\dfrac{6}{90} + \\dfrac{2}{90}$, simplifier par $2$, puis soustraire le résultat à $1$.',
              solution:
                'Notons $M$ l’événement « obtenir deux jetons de la même couleur ». Il est réalisé par les trois issues incompatibles $(R\\,;R)$, $(V\\,;V)$ et $(B\\,;B)$ :\n\n$$\\begin{aligned} P(M) &= P(R\\,;R) + P(V\\,;V) + P(B\\,;B) \\\\ &= \\frac{20}{90} + \\frac{6}{90} + \\frac{2}{90} = \\frac{28}{90} = \\frac{14}{45} \\end{aligned}$$\n\nL’événement « obtenir deux jetons de couleurs différentes » est l’événement contraire $\\overline{M}$ :\n\n$$P(\\overline{M}) = 1 - P(M) = 1 - \\frac{14}{45} = \\frac{45 - 14}{45} = \\frac{31}{45}$$\n\n**La probabilité d’obtenir deux jetons de même couleur est $\\dfrac{14}{45}$, et celle d’obtenir deux couleurs différentes est $\\dfrac{31}{45}$.**',
              verification:
                'Somme directe des $6$ chemins bicolores : $\\dfrac{15 + 10 + 15 + 6 + 10 + 6}{90} = \\dfrac{62}{90} = \\dfrac{31}{45}$. Parfait !',
              pitfalls:
                'Oublier le chemin $(B\\,;B)$ en pensant à tort qu’il n’y a qu’un seul jeton bleu (il y en a $2$, donc $(B\\,;B)$ est bien possible avec probabilité $\\dfrac{2}{90}$ !).'
            },
            {
              label: '3',
              points: 4,
              statement:
                'Calculer, sous forme de fraction irréductible, la probabilité d’obtenir **un jeton rouge et un jeton vert** (quel que soit l’ordre de tirage).',
              decoding:
                'Ne jamais oublier les **deux ordres possibles** : $(R\\,;V)$ ET $(V\\,;R)$ !',
              hint:
                'Additionner $P(R\\,;V)$ et $P(V\\,;R)$ lus dans le tableau de la question 1, puis simplifier la fraction.',
              solution:
                'L’événement $E$ « obtenir un jeton rouge et un jeton vert » est réalisé par les deux chemins incompatibles $(R\\,;V)$ et $(V\\,;R)$ :\n\n$$P(E) = P(R\\,;V) + P(V\\,;R) = \\frac{15}{90} + \\frac{15}{90} = \\frac{30}{90} = \\frac{1}{3}$$\n\n**La probabilité d’obtenir un jeton rouge et un jeton vert est exactement $\\dfrac{1}{3}$.**',
              verification:
                'Remarque remarquable : $P(R\\,;V) = \\dfrac{5 \\times 3}{10 \\times 9} = \\dfrac{3 \\times 5}{10 \\times 9} = P(V\\,;R)$, les deux ordres ont toujours la même probabilité !',
              pitfalls:
                'Ne compter que le premier ordre $(R\\,;V)$ et répondre $\\dfrac{15}{90} = \\dfrac{1}{6}$ : on perd la moitié des cas favorables !'
            },
            {
              label: '4',
              points: 4,
              statement:
                'À l’aide de l’événement contraire, calculer la probabilité d’obtenir **au moins un jeton bleu**.',
              decoding:
                'Méthode rapide et élégante : l’événement contraire est « n’obtenir **aucun** jeton bleu ». Parmi les $10$ jetons initiaux, $8$ ne sont pas bleus ; au second tirage sans remise, il reste $7$ jetons non bleus sur $9$ !',
              hint:
                'Calculer $P(\\text{aucun } B) = \\dfrac{8}{10} \\times \\dfrac{7}{9} = \\dfrac{56}{90}$, puis $1 - P(\\text{aucun } B)$ et simplifier.',
              solution:
                'Notons $F$ l’événement « obtenir au moins un jeton bleu ». Son événement contraire $\\overline{F}$ est « n’obtenir aucun jeton bleu ».\n\nIl y a initialement $5 + 3 = 8$ jetons qui ne sont pas bleus sur $10$. Sans remise, après avoir tiré un premier jeton non bleu, il en reste $7$ sur $9$. Ainsi :\n\n$$P(\\overline{F}) = \\frac{8}{10} \\times \\frac{7}{9} = \\frac{56}{90} = \\frac{28}{45}$$\n\n*(Vérification via les $4$ chemins sans $B$ du tableau : $\\dfrac{20 + 15 + 15 + 6}{90} = \\dfrac{56}{90} = \\dfrac{28}{45}$.)*\n\nOn en déduit :\n\n$$P(F) = 1 - P(\\overline{F}) = 1 - \\frac{28}{45} = \\frac{45 - 28}{45} = \\frac{17}{45}$$\n\n**La probabilité d’obtenir au moins un jeton bleu est $\\dfrac{17}{45}$.**',
              verification:
                'Somme directe des $5$ chemins contenant au moins un $B$ : $\\dfrac{10 + 6 + 10 + 6 + 2}{90} = \\dfrac{34}{90} = \\dfrac{17}{45}$. Exact !',
              pitfalls:
                'Écrire $\\dfrac{8}{10} \\times \\dfrac{8}{10} = 0{,}64$ en oubliant le tirage **sans remise** !'
            },
            {
              label: '5',
              points: 4,
              statement:
                'On revient à la boîte initiale ($5$ rouges, $3$ verts, $2$ bleus) et on ajoute $n$ jetons bleus supplémentaires avant de tirer **un seul jeton** au hasard. Déterminer, en résolvant une équation, le nombre $n$ de jetons bleus à ajouter pour que la probabilité de tirer un jeton bleu soit exactement égale à $\\dfrac{1}{2}$.',
              decoding:
                'Piège ultra classique des problèmes d’ajout dans une urne : en ajoutant $n$ jetons bleus, le numérateur devient $2 + n$ **ET le dénominateur (nombre total de jetons) devient aussi $10 + n$** !',
              hint:
                'Poser l’équation $\\dfrac{2 + n}{10 + n} = \\dfrac{1}{2}$ et résoudre par produit en croix.',
              solution:
                'Après ajout de $n$ jetons bleus :\n- le nombre de jetons bleus est $2 + n$ ;\n- le nombre total de jetons dans la boîte est $10 + n$.\n\nLa probabilité de tirer un jeton bleu vaut donc $\\dfrac{2 + n}{10 + n}$. On résout :\n\n$$\\frac{2 + n}{10 + n} = \\frac{1}{2}$$\n\nPar égalité des produits en croix (avec $10 + n > 0$) :\n\n$$\\begin{aligned} 2(2 + n) &= 1 \\times (10 + n) \\\\ 4 + 2n &= 10 + n \\\\ 2n - n &= 10 - 4 \\\\ n &= 6 \\end{aligned}$$\n\n**Il faut ajouter exactement $6$ jetons bleus dans la boîte.**',
              verification:
                'Avec $6$ jetons bleus ajoutés, il y a $2 + 6 = 8$ jetons bleus et $5 + 3 = 8$ jetons non bleus, soit $16$ jetons au total : $\\dfrac{8}{16} = \\dfrac{1}{2}$ ! (On retrouve aussi intuitivement qu’il faut autant de bleus que de non-bleus : $8 - 2 = 6$ !)',
              pitfalls:
                'Oublier d’ajouter $n$ au dénominateur en posant $\\dfrac{2 + n}{10} = \\dfrac{1}{2}$, ce qui conduirait à la réponse fausse $n = 3$ (avec $3$ bleus ajoutés, on aurait $\\dfrac{5}{13} \\neq \\dfrac{1}{2}$ !).'
            }
          ]
        },

        /* -------------------- EX 5 : SCRATCH SPIRALE & VOLUME COMPOSÉ (20 pts) -------------------- */
        {
          number: 5,
          title: 'Scratch (spirale & coordonnées) & Solide composé (réservoir gélule)',
          points: 20,
          recommendedTime: '25 min',
          themes: ['Scratch (boucle, accumulateur, repérage)', 'Cylindre & Sphère', 'Volume & Pourcentage', 'Aire de surface'],
          context:
            '**Partie A — Algorithmique (Scratch)**\n\nOn exécute le script Scratch suivant dans le repère usuel (abscisse `x` vers la droite, ordonnée `y` vers le haut ; l’orientation `90` correspond à la droite, c’est-à-dire la direction des `x` croissants) :\n\n```scratch\nQuand le drapeau vert est cliqué\nEffacer tout\nAller à x: 0 y: 0\nS\'orienter à 90\nMettre pas à 10\nMettre total à 0\nStylo en position d\'écriture\nRépéter 8 fois\n    Avancer de (pas) pas\n    Tourner de 90 degrés (sens antihoraire)\n    Ajouter (pas) à total\n    Ajouter 10 à pas\nfin\nDire (total)\n```\n\n**Partie B — Réservoir de propane (solide composé)**\n\nUn réservoir industriel de propane a la forme d’une « gélule » constituée d’un cylindre de révolution de rayon $R = 60\\text{ cm}$ ($0{,}6\\text{ m}$) et de longueur $L = 200\\text{ cm}$ ($2\\text{ m}$), fermé à ses deux extrémités par **deux demi-boules** de même rayon $R = 60\\text{ cm}$.\n\n*Rappels* : $V_{\\text{cylindre}} = \\pi R^2 L$ ; $V_{\\text{boule}} = \\dfrac{4}{3}\\pi R^3$ ; aire latérale d’un cylindre $= 2\\pi R L$ ; aire d’une sphère $= 4\\pi R^2$ ; $1\\text{ m}^3 = 1\\,000\\text{ L}$.',
          svg:
            '<svg viewBox="0 0 420 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Réservoir de propane composé d un cylindre et de deux demi-sphères">' +
            '<rect width="420" height="200" rx="10" fill="#F8FAFC" stroke="#E2E8F0"/>' +
            '<path d="M 110 42 L 310 42 A 58 58 0 0 1 310 158 L 110 158 A 58 58 0 0 1 110 42 Z" fill="#EFF6FF" stroke="#1E293B" stroke-width="2.3"/>' +
            '<ellipse cx="110" cy="100" rx="14" ry="58" fill="none" stroke="#64748B" stroke-width="1.5" stroke-dasharray="5,4"/>' +
            '<path d="M 310 42 A 14 58 0 0 1 310 158" fill="none" stroke="#1E293B" stroke-width="1.6"/>' +
            '<path d="M 310 42 A 14 58 0 0 0 310 158" fill="none" stroke="#64748B" stroke-width="1.5" stroke-dasharray="5,4"/>' +
            '<line x1="310" y1="100" x2="368" y2="100" stroke="#DC2626" stroke-width="2"/>' +
            '<circle cx="310" cy="100" r="3" fill="#DC2626"/>' +
            '<line x1="110" y1="176" x2="310" y2="176" stroke="#1E3A8A" stroke-width="1.6"/>' +
            '<line x1="110" y1="171" x2="110" y2="181" stroke="#1E3A8A" stroke-width="1.6"/>' +
            '<line x1="310" y1="171" x2="310" y2="181" stroke="#1E3A8A" stroke-width="1.6"/>' +
            '<g font-family="system-ui, -apple-system, sans-serif" font-size="12.5" font-weight="700">' +
            '<text x="210" y="193" text-anchor="middle" fill="#1E3A8A">L = 200 cm (2 m)</text>' +
            '<text x="339" y="92" text-anchor="middle" fill="#DC2626">R = 60 cm</text>' +
            '<text x="210" y="104" text-anchor="middle" font-size="12" font-weight="600" fill="#475569">Cylindre</text>' +
            '<text x="76" y="104" text-anchor="middle" font-size="11" font-weight="600" fill="#0F766E">½ boule</text>' +
            '</g></svg>',
          questions: [
            {
              label: '1.a',
              points: 4,
              statement:
                'Pour le script Scratch de la Partie A, dresser le tableau de suivi des valeurs de `total` et `pas` à la fin de chacune des $8$ itérations. Quelle valeur le lutin affiche-t-il à la fin ? Quelle est la valeur finale de la variable `pas` ?',
              decoding:
                'Traçage rigoureux d’une boucle à deux variables (`pas` compteur arithmétique et `total` accumulateur) : bien respecter l’**ordre** des instructions (`Ajouter pas à total` s’exécute **avant** `Ajouter 10 à pas`) !',
              hint:
                'À l’itération $1$, `total` reçoit $10$ puis `pas` passe à $20$. À l’itération $2$, `total` reçoit $20$ (donc $30$) puis `pas` passe à $30$… Continuer jusqu’à $8$.',
              solution:
                'Suivons l’état des variables à la fin de chaque itération de la boucle `Répéter 8 fois` :\n\n| Itération | Avance effectuée | `total` en fin d’itération | `pas` en fin d’itération |\n| :---: | :---: | :---: | :---: |\n| **Initial** | — | $0$ | $10$ |\n| **1** | $10$ | $10$ | $20$ |\n| **2** | $20$ | $30$ | $30$ |\n| **3** | $30$ | $60$ | $40$ |\n| **4** | $40$ | $100$ | $50$ |\n| **5** | $50$ | $150$ | $60$ |\n| **6** | $60$ | $210$ | $70$ |\n| **7** | $70$ | $280$ | $80$ |\n| **8** | $80$ | $360$ | $90$ |\n\n**À la fin du script, le lutin affiche `360` (longueur totale de la spirale tracée), et la variable `pas` vaut `90`.**',
              verification:
                'Somme arithmétique : $10 + 20 + 30 + 40 + 50 + 60 + 70 + 80 = 10 \\times (1 + 2 + \\dots + 8) = 10 \\times \\dfrac{8 \\times 9}{2} = 360$. Exact !',
              pitfalls:
                'Inverser l’ordre des deux `Ajouter` (ce qui additionnerait $20 + 30 + \\dots + 90 = 440$ !), ou penser que `pas` vaut $80$ à la fin.'
            },
            {
              label: '1.b',
              points: 4,
              statement:
                'Déterminer les coordonnées finales $(x\\,; y)$ du lutin à l’issue des $8$ itérations, puis calculer la distance exacte (en pas) entre son point de départ $O(0\\,; 0)$ et sa position finale $A$ (ainsi que son arrondi au dixième près).',
              decoding:
                'Suivre les $4$ directions successives (sens antihoraire de $90^\\circ$ en $90^\\circ$) : **Droite ($+x$), Haut ($+y$), Gauche ($-x$), Bas ($-y$)**, répétées deux fois ! Puis **Pythagore** pour la distance $OA$ !',
              hint:
                'Regrouper tous les déplacements horizontaux ($+10 - 30 + 50 - 70$) pour $x$, et tous les déplacements verticaux ($+20 - 40 + 60 - 80$) pour $y$ !',
              solution:
                'Partant de $(0\\,; 0)$ orienté vers la droite, le lutin tourne de $90^\\circ$ dans le sens antihoraire après chaque segment ; les directions suivies sont successivement : Droite ($+x$), Haut ($+y$), Gauche ($-x$), Bas ($-y$), puis à nouveau ce même cycle :\n\n1. $+10$ en $x \\implies (10\\,; 0)$ ;\n2. $+20$ en $y \\implies (10\\,; 20)$ ;\n3. $-30$ en $x \\implies (-20\\,; 20)$ ;\n4. $-40$ en $y \\implies (-20\\,; -20)$ ;\n5. $+50$ en $x \\implies (30\\,; -20)$ ;\n6. $+60$ en $y \\implies (30\\,; 40)$ ;\n7. $-70$ en $x \\implies (-40\\,; 40)$ ;\n8. $-80$ en $y \\implies (-40\\,; -40)$.\n\n*(Bilan direct : $x = 10 - 30 + 50 - 70 = -40$ et $y = 20 - 40 + 60 - 80 = -40$.)*\n\nLe point d’arrivée est donc **$A(-40\\,; -40)$**.\n\nPar le **théorème de Pythagore** (dans le triangle rectangle formé avec l’axe des abscisses) :\n\n$$OA^2 = (-40)^2 + (-40)^2 = 1\\,600 + 1\\,600 = 3\\,200$$\n\n$$OA = \\sqrt{3\\,200} = 40\\sqrt{2} \\approx 56{,}569\\text{ pas}$$\n\n**Le lutin arrive au point $A(-40\\,; -40)$, situé à une distance exacte de $40\\sqrt{2}\\text{ pas}$ (environ $56{,}6\\text{ pas}$) de l’origine.**',
              verification:
                'Chaque cycle complet de $4$ segments décale le lutin de $(-20\\,; -20)$ ! Donc après $2$ cycles ($8$ segments), il arrive bien en $2 \\times (-20\\,; -20) = (-40\\,; -40)$ !',
              pitfalls:
                'Tourner dans le sens **horaire** au lieu du sens antihoraire (ce qui inverserait le signe de $y$ et donnerait $(-40\\,; +40)$), ou écrire $(-40)^2 = -1\\,600$ !'
            },
            {
              label: '2.a',
              points: 4,
              statement:
                'Pour le réservoir de la Partie B, calculer son volume exact en $\\text{m}^3$ (en fonction de $\\pi$), puis en litres (en fonction de $\\pi$), et en donner l’arrondi au litre près.',
              decoding:
                'Astuce géométrique immédiate : les **deux demi-boules** de même rayon $R = 0{,}6\\text{ m}$ réunies forment exactement **une boule complète** ! Travailler directement en mètres ($R = 0{,}6\\text{ m}$, $L = 2\\text{ m}$) puis multiplier par $1\\,000$ pour passer en litres.',
              hint:
                '$V_{\\text{cyl}} = \\pi \\times 0{,}6^2 \\times 2 = 0{,}72\\pi\\text{ m}^3$ et $V_{\\text{boule}} = \\dfrac{4}{3}\\pi \\times 0{,}6^3 = 0{,}288\\pi\\text{ m}^3$. Additionner et convertir en litres ($\\times 1\\,000$).',
              solution:
                'Les deux extrémités demi-sphériques de rayon $R = 0{,}6\\text{ m}$ forment ensemble **une boule complète** de rayon $0{,}6\\text{ m}$.\n\n- **Volume du cylindre central** ($R = 0{,}6\\text{ m}$, $L = 2\\text{ m}$) :\n$$V_{\\text{cylindre}} = \\pi \\times 0{,}6^2 \\times 2 = \\pi \\times 0{,}36 \\times 2 = 0{,}72\\pi\\text{ m}^3$$\n\n- **Volume de la boule (les deux demi-boules réunies)** :\n$$V_{\\text{boule}} = \\frac{4}{3} \\times \\pi \\times 0{,}6^3 = \\frac{4}{3} \\times \\pi \\times 0{,}216 = 0{,}288\\pi\\text{ m}^3$$\n\n- **Volume total du réservoir** :\n$$V_{\\text{total}} = 0{,}72\\pi + 0{,}288\\pi = 1{,}008\\pi\\text{ m}^3$$\n\nEn convertissant en litres ($1\\text{ m}^3 = 1\\,000\\text{ L}$) :\n\n$$V_{\\text{total}} = 1\\,008\\pi\\text{ L} \\approx 3\\,166{,}73\\text{ L}$$\n\n**Le volume exact du réservoir est $1{,}008\\pi\\text{ m}^3$, soit $1\\,008\\pi\\text{ L}$, ce qui représente environ $3\\,167\\text{ L}$ (arrondi au litre près).**',
              verification:
                'En $\\text{cm}^3$ : $V_{\\text{cyl}} = \\pi \\times 3\\,600 \\times 200 = 720\\,000\\pi$ et $V_{\\text{boule}} = \\dfrac{4}{3}\\pi \\times 216\\,000 = 288\\,000\\pi$, somme $= 1\\,008\\,000\\pi\\text{ cm}^3 = 1\\,008\\pi\\text{ L}$. Identique !',
              pitfalls:
                'Mélanger centimètres et mètres (utiliser $R = 60$ et $L = 2$), ou calculer deux boules entières au lieu de deux **demi-boules** !'
            },
            {
              label: '2.b',
              points: 4,
              statement:
                'Par mesure de sécurité, ce réservoir ne doit jamais être rempli à plus de $85\\,\\%$ de sa capacité totale. Sachant que la masse volumique du propane liquide est $\\rho = 0{,}51\\text{ kg/L}$, calculer la masse maximale (en kilogrammes, arrondie à l’unité) de propane liquide que peut contenir ce réservoir.',
              decoding:
                'Calculer d’abord le volume maximal autorisé $V_{\\max} = 0{,}85 \\times V_{\\text{total}}$ (en conservant la valeur exacte $1\\,008\\pi\\text{ L}$), puis multiplier par $\\rho = 0{,}51\\text{ kg/L}$ !',
              hint:
                '$V_{\\max} = 0{,}85 \\times 1\\,008\\pi\\text{ L} = 856{,}8\\pi\\text{ L}$, puis $m_{\\max} = V_{\\max} \\times 0{,}51$.',
              solution:
                '- **Volume maximal de propane autorisé** ($85\\,\\%$ de $1\\,008\\pi\\text{ L}$) :\n$$V_{\\max} = 0{,}85 \\times 1\\,008\\pi = 856{,}8\\pi\\text{ L} \\approx 2\\,691{,}72\\text{ L}$$\n\n- **Masse maximale correspondante** (d’après $m = \\rho \\times V$) :\n$$m_{\\max} = 0{,}51 \\times 856{,}8\\pi = 436{,}968\\pi\\text{ kg} \\approx 1\\,372{,}78\\text{ kg}$$\n\n**La masse maximale de propane liquide que peut contenir le réservoir est d’environ $1\\,373\\text{ kg}$ (arrondie à l’unité).**',
              verification:
                'Avec $3\\,167\\text{ L}$ arrondi : $3\\,167 \\times 0{,}85 \\times 0{,}51 \\approx 1\\,372{,}9\\text{ kg} \\approx 1\\,373\\text{ kg}$, même entier !',
              pitfalls:
                'Diviser par $0{,}51$ au lieu de multiplier : $1\\text{ L}$ de propane pèse $0{,}51\\text{ kg}$ (environ une demi-livre de plus qu’un demi-kilo), donc $2\\,692\\text{ L}$ pèsent un peu plus de $1\\,350\\text{ kg}$ !'
            },
            {
              label: '2.c',
              points: 4,
              statement:
                'On souhaite appliquer **deux couches** de peinture anticorrosion sur l’intégralité de la surface extérieure du réservoir. Sachant qu’un pot de peinture couvre $4{,}5\\text{ m}^2$, combien de pots faut-il acheter ?',
              decoding:
                'Attention à deux pièges cumulatifs : 1) la surface extérieure se compose de la **surface latérale** du cylindre (sans les deux disques de jonction intérieurs !) + la surface d’une **sphère** entière ; 2) il faut **deux couches**, puis arrondir le nombre de pots à l’**entier supérieur** !',
              hint:
                'Calculer $\\mathcal{A}_{\\text{ext}} = 2\\pi R L + 4\\pi R^2 = 3{,}84\\pi\\text{ m}^2$, multiplier par $2$ pour les deux couches, puis diviser par $4{,}5$ et prendre l’entier supérieur.',
              solution:
                '- **Aire extérieure du réservoir** (surface latérale du cylindre $+$ deux demi-sphères $=$ une sphère complète) :\n  - Surface latérale du cylindre : $\\mathcal{A}_{\\text{cyl}} = 2\\pi R L = 2\\pi \\times 0{,}6 \\times 2 = 2{,}4\\pi\\text{ m}^2$.\n  - Surface de la sphère : $\\mathcal{A}_{\\text{sph}} = 4\\pi R^2 = 4\\pi \\times 0{,}6^2 = 1{,}44\\pi\\text{ m}^2$.\n  - Aire extérieure totale pour une couche :\n$$\\mathcal{A}_{\\text{ext}} = 2{,}4\\pi + 1{,}44\\pi = 3{,}84\\pi\\text{ m}^2 \\approx 12{,}064\\text{ m}^2$$\n\n- **Surface totale à peindre pour deux couches** :\n$$\\mathcal{A}_{2\\text{ couches}} = 2 \\times 3{,}84\\pi = 7{,}68\\pi\\text{ m}^2 \\approx 24{,}127\\text{ m}^2$$\n\n- **Nombre de pots de peinture nécessaires** :\n$$\\frac{24{,}127}{4{,}5} \\approx 5{,}36$$\n$5$ pots ne couvriraient que $5 \\times 4{,}5 = 22{,}5\\text{ m}^2 < 24{,}13\\text{ m}^2$. Il faut donc arrondir à l’entier supérieur.\n\n**Il faut acheter $6$ pots de peinture anticorrosion.**',
              verification:
                '$6 \\times 4{,}5 = 27\\text{ m}^2 \\ge 24{,}13\\text{ m}^2 > 22{,}5\\text{ m}^2 = 5 \\times 4{,}5$. Exact !',
              pitfalls:
                'Oublier de multiplier par $2$ pour les **deux couches** (ce qui donnerait $3$ pots !), ajouter à tort les deux disques intérieurs $2\\pi R^2$ du cylindre (qui ne sont pas à l’extérieur !), ou arrondir $5{,}36$ à $5$ pots.'
            }
          ]
        }
      ]
    }
  );
})();
