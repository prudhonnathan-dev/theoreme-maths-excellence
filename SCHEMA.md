# Schéma de Données — Théorème (Mathématiques 6e → Tle Maths Expertes)

## Règles critiques de syntaxe JavaScript & LaTeX
1. Chaque fichier de données s'enregistre sur `window.THEOREME_DATA` dans une IIFE `(function () { ... })();`.
2. **ÉCHAPPEMENT LATEX CRITIQUE** : Dans les chaînes JS (quotes ou backticks), **TOUJOURS doubler les antislashs** (`\\frac`, `\\sqrt`, `\\times`, `\\text`, `\\mathbb`, `\\overrightarrow`, `\\begin`, `\\end`, `\\le`, `\\ge`, `\\neq`, `\\infty`, `\\implies`, `\\iff`, `\\ln`, `\\cos`, `\\sin`, `\\tan`, `\\int`, `\\sum`, `\\lim`, `\\binom`, `\\equiv`, `\\pmod`, `\\cdot`, `\\left`, `\\right`, `\\quad`, `\\,`, `\\mathrm`, `\\mathcal`, `\\overline`, `\\vec`, `\\Delta`, `\\pi`, `\\theta`, `\\alpha`, `\\beta`, `\\lambda`, `\\sigma`, `\\mu`, `\\forall`, `\\exists`, `\\in`, `\\notin`, `\\subset`, `\\cup`, `\\cap`, `\\approx`).
   - Pour les sauts de ligne LaTeX dans `aligned`, `cases`, `pmatrix`, écrire `\\\\` (quatre antislashs en chaîne JS -> deux `\\` en LaTeX!).
   - Ne JAMAIS utiliser `$` pour une monnaie (utiliser `€`).
   - Formules en ligne : `$...$`. Formules centrées : `$$...$$` sur leur propre ligne.
   - Ne jamais mettre de caractère de contrôle accidentel (`\f`, `\t`, `\b`, `\r`, `\v`).
3. **Voix éditoriale** : Professeur Agrégé de Mathématiques — français académique impeccable, précis, bienveillant mais exigeant, mettant l'accent sur la rigueur des hypothèses, la clarté de rédaction attendue par les jurys (Brevet & Bac) et les réflexes permettant de majorer (18–20/20 et préparation CPGE).
4. **Identifiants de niveaux (`level`) autorisés** :
   - `'6e'`, `'5e'`, `'4e'`, `'3e'` (Collège)
   - `'2de'`, `'1re'`, `'tle-spe'`, `'tle-comp'`, `'tle-exp'` (Lycée)

## 1. Cours (`window.THEOREME_DATA.courses.push(...)`)
```js
{
  id: 'slug-unique', // ex: '6e-1', 'tle-2', 'exp-1'
  level: 'tle-spe',
  number: 1,
  title: 'Titre complet du chapitre',
  subtitle: 'Sous-titre précis des notions clés',
  duration: '3h d’étude',
  prerequisites: ['Prérequis 1', 'Prérequis 2'],
  objectives: ['Objectif 1', 'Objectif 2', 'Objectif 3'],
  agregIntro: 'Introduction du Professeur Agrégé (enjeux, liens avec examens et supérieur).',
  sections: [
    {
      id: 'sec-1',
      title: 'I. Titre de section',
      blocks: [
        { type: 'prose', content: '...' },
        { type: 'definition', title: 'Définition — ...', content: '...' },
        { type: 'theorem', title: 'Théorème — ...', badge: 'Exigible', content: '...' },
        { type: 'property', title: 'Propriété — ...', content: '...' },
        { type: 'proof', title: 'Démonstration — ...', exigible: true, content: '...' },
        { type: 'method', title: 'Méthode — ...', steps: ['Étape 1...', 'Étape 2...'], content: 'Remarque éventuelle...' },
        { type: 'example', title: 'Exemple résolu — ...', statement: '...', solution: '...' },
        { type: 'warning', title: 'Piège classique & Vigilance jury', content: '...' },
        { type: 'agrege', title: 'Note de l’Agrégé (Majorant / Prépa)', content: '...' },
        { type: 'code', lang: 'python', title: '...', code: '...', explanation: '...' },
        { type: 'variation', title: 'Tableau de variations', x: ['-\\infty', '0', '+\\infty'], rows: [
            { label: "$f'(x)$", type: 'sign', values: ['-', '0', '+'] },
            { label: '$f(x)$', type: 'var', points: [{ pos: 'top', val: '$+\\infty$' }, { pos: 'bottom', val: '$1$' }, { pos: 'top', val: '$+\\infty$' }] }
        ]},
        { type: 'svg', title: 'Figure', caption: 'Légende', svg: '<svg viewBox="0 0 360 200" xmlns="http://www.w3.org/2000/svg">...</svg>' }
      ]
    }
  ],
  summary: ['Point clé 1...', 'Point clé 2...']
}
```
Note sur `variation`:
- Si `x` a $k$ bornes ($k \ge 2$), alors pour une ligne `type: 'sign'`, `values` a longueur $2k - 3$ (alternance signe sur intervalle, marque sous borne intérieure : `'0'`, `'||'`, `''`, etc.) ; pour `type: 'var'`, `points` a longueur $k$ (chaque élément `{ pos: 'top'|'mid'|'bottom', val: '$...$', doubleBar?: true, leftVal?: '$...$', rightVal?: '$...$' }`).

## 2. Exercices (`window.THEOREME_DATA.exercises.push(...)`)
```js
{
  id: 'ex-6e-1-1',
  level: '6e',
  chapterId: '6e-1',
  title: 'Titre court',
  difficulty: 2, // 1=Socle, 2=Classique Brevet/Bac, 3=Approfondissement, 4=Défi Majorant
  duration: '15 min',
  tags: ['Tag1', 'Tag2'],
  statement: 'Énoncé complet...',
  hints: ['Coup de pouce 1...', 'Coup de pouce 2...'],
  solution: 'Corrigé intégral rédigé façon jury...',
  agregNote: 'Remarque de l’Agrégé...'
}
```

## 3. Annales Brevet (`window.THEOREME_DATA.brevet.push(...)`) & Bac (`window.THEOREME_DATA.bac.push(...)`)
```js
{
  id: 'dnb-metropole-1', // ou 'bac-metropole-j1'
  exam: 'brevet', // ou 'bac'
  track: 'Série Générale (DNB)', // ou 'Spécialité Mathématiques' / 'Mathématiques Expertes'
  title: 'Titre complet du sujet',
  session: 'Session Juin · Sujet Type Officiel',
  durationMinutes: 120, // 240 pour Bac
  totalPoints: 100, // 20 pour Bac
  difficulty: 'Standard DNB',
  themes: ['Arithmétique', 'Géométrie', 'Fonctions', 'Probabilités', 'Scratch'],
  overview: 'Stratégie globale de gestion du temps et conseil de l’Agrégé...',
  exercises: [
    {
      number: 1,
      title: 'Titre de l’exercice',
      points: 20, // ou 5 pour Bac
      recommendedTime: '20 min',
      themes: ['Thème 1', 'Thème 2'],
      context: 'Mise en situation, données, figure ou code...',
      svg: '', // optionnel
      questions: [
        {
          label: '1.a',
          points: 4,
          statement: 'Énoncé exact de la question...',
          decoding: 'Décodage de l’Agrégé : ce qu’il faut repérer immédiatement dans l’énoncé.',
          hint: 'Coup de pouce méthodologique.',
          solution: 'Rédaction complète modèle (20/20 ou 100/100) étape par étape.',
          verification: 'Garde-fou / vérification rapide.',
          pitfalls: 'Vigilance jury : les pièges qui coûtent des points.'
        }
      ]
    }
  ]
}
```

## 4. Méthodes & Formulaires (`window.THEOREME_DATA.methods = { methodSheets: [...], formulas: [...] }`)
```js
window.THEOREME_DATA.methods = {
  methodSheets: [
    {
      id: 'meth-...',
      category: 'Raisonnement & Rédaction',
      levels: ['tle-spe', 'tle-exp'],
      title: '...',
      summary: '...',
      steps: [{ title: '...', content: '...' }],
      template: '...',
      pitfalls: ['...'],
      workedExample: { statement: '...', solution: '...' }
    }
  ],
  formulas: [
    {
      id: 'form-...',
      title: '...',
      levelGroup: 'Collège (6e–3e)',
      rows: [{ expr: '$...$', result: '$...$', domain: '$...$', note: '...' }]
    }
  ]
};
```
