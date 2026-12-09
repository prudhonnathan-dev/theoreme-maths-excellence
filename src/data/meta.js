(function () {
  window.THEOREME_DATA = window.THEOREME_DATA || {
    levels: [],
    courses: [],
    exercises: [],
    brevet: [],
    bac: [],
    methods: { methodSheets: [], formulas: [] }
  };

  window.THEOREME_DATA.levels = [
    {
      id: '6e',
      short: '6e',
      name: 'Sixième',
      cycle: 'Collège · Cycle 3',
      group: 'college',
      tagline: 'Les fondations du calcul, des fractions et de la géométrie rigoureuse',
      accent: '#2563EB',
      examBadge: 'Socle Collège'
    },
    {
      id: '5e',
      short: '5e',
      name: 'Cinquième',
      cycle: 'Collège · Cycle 4',
      group: 'college',
      tagline: 'Nombres relatifs, calcul littéral, symétrie centrale et premières démonstrations',
      accent: '#1D4ED8',
      examBadge: 'Cycle 4'
    },
    {
      id: '4e',
      short: '4e',
      name: 'Quatrième',
      cycle: 'Collège · Cycle 4',
      group: 'college',
      tagline: 'Pythagore, Thalès, puissances, équations du premier degré et cosinus',
      accent: '#1E40AF',
      examBadge: 'Cycle 4'
    },
    {
      id: '3e',
      short: '3e',
      name: 'Troisième',
      cycle: 'Collège · Préparation Brevet (DNB)',
      group: 'college',
      tagline: 'Arithmétique, fonctions affines, trigonométrie, espace et rédaction Mention Très Bien',
      accent: '#0F766E',
      examBadge: 'Objectif Brevet'
    },
    {
      id: '2de',
      short: '2de',
      name: 'Seconde Générale',
      cycle: 'Lycée · Tronc Commun',
      group: 'lycee',
      tagline: 'Ensembles de nombres, fonctions de référence, vecteurs, droites et probabilités',
      accent: '#1E3A8A',
      examBadge: 'Socle Lycée'
    },
    {
      id: '1re',
      short: '1re Spé',
      name: 'Première Spécialité',
      cycle: 'Lycée · Spécialité Mathématiques',
      group: 'lycee',
      tagline: 'Second degré, dérivation, exponentielle, suites, produit scalaire et probabilités conditionnelles',
      accent: '#1D4ED8',
      examBadge: 'Spécialité'
    },
    {
      id: 'tle-spe',
      short: 'Tle Spé',
      name: 'Terminale Spécialité',
      cycle: 'Lycée · Programme Officiel Baccalauréat',
      group: 'lycee',
      tagline: 'Récurrence, limites, TVI, convexité, ln, équations différentielles, intégrales, espace 3D et binomiale',
      accent: '#0369A1',
      examBadge: 'Objectif Bac 20/20'
    },
    {
      id: 'tle-comp',
      short: 'Tle Comp.',
      name: 'Terminale Maths Complémentaires',
      cycle: 'Lycée · Option Terminale',
      group: 'lycee',
      tagline: 'Modèles discrets et continus, lois à densité (uniforme, exponentielle) et statistiques bivariées',
      accent: '#475569',
      examBadge: 'Option'
    },
    {
      id: 'tle-exp',
      short: 'Tle Expertes',
      name: 'Terminale Maths Expertes',
      cycle: 'Lycée · Voie Royale CPGE / Majorant',
      group: 'lycee',
      tagline: 'Nombres complexes, polynômes, arithmétique (Bézout, Gauss, Fermat), matrices, graphes et chaînes de Markov',
      accent: '#B45309',
      examBadge: 'Excellence · Prépa'
    }
  ];

  window.THEOREME_DATA.difficultyLabels = {
    1: { label: 'Socle', stars: '★', cls: 'diff-1', desc: 'Application directe du cours' },
    2: { label: 'Classique Examen', stars: '★★', cls: 'diff-2', desc: 'Niveau type Brevet / Bac' },
    3: { label: 'Approfondissement', stars: '★★★', cls: 'diff-3', desc: 'Raisonnement multi-étapes' },
    4: { label: 'Défi Majorant', stars: '★★★★', cls: 'diff-4', desc: 'Mention Très Bien / Passerelle CPGE' }
  };
})();
