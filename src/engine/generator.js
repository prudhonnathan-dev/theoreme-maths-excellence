(function () {
  window.THEOREME = window.THEOREME || {};

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  function randNonZero(min, max) {
    var v = 0;
    while (v === 0) v = randInt(min, max);
    return v;
  }
  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }
  function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b !== 0) { var t = a % b; a = b; b = t; }
    return a || 1;
  }
  function lcm(a, b) {
    return Math.abs(a * b) / gcd(a, b);
  }
  function simpFrac(n, d) {
    if (d < 0) { n = -n; d = -d; }
    var g = gcd(n, d);
    return [n / g, d / g];
  }
  function fracTex(n, d) {
    var f = simpFrac(n, d);
    if (f[1] === 1) return String(f[0]);
    if (f[0] < 0) return '-\\frac{' + Math.abs(f[0]) + '}{' + f[1] + '}';
    return '\\frac{' + f[0] + '}{' + f[1] + '}';
  }
  function signedTerm(coef, sym, isFirst) {
    if (coef === 0) return '';
    var sign = coef > 0 ? (isFirst ? '' : ' + ') : (isFirst ? '-' : ' - ');
    var abs = Math.abs(coef);
    if (!sym) return sign + abs;
    return sign + (abs === 1 ? '' : abs) + sym;
  }
  function primeFactors(n) {
    var res = [];
    var d = 2;
    var x = n;
    while (d * d <= x) {
      var exp = 0;
      while (x % d === 0) { exp++; x /= d; }
      if (exp > 0) res.push([d, exp]);
      d++;
    }
    if (x > 1) res.push([x, 1]);
    return res;
  }
  function factorTex(factors) {
    return factors.map(function (f) {
      return f[1] === 1 ? String(f[0]) : f[0] + '^{' + f[1] + '}';
    }).join(' \\times ');
  }
  function extEuclid(a, b) {
    var steps = [];
    var r0 = a, r1 = b, u0 = 1, u1 = 0, v0 = 0, v1 = 1;
    while (r1 !== 0) {
      var q = Math.floor(r0 / r1);
      var r2 = r0 - q * r1;
      steps.push({ a: r0, b: r1, q: q, r: r2 });
      var u2 = u0 - q * u1;
      var v2 = v0 - q * v1;
      r0 = r1; r1 = r2;
      u0 = u1; u1 = u2;
      v0 = v1; v1 = v2;
    }
    return { d: r0, u: u0, v: v0, steps: steps };
  }
  function binom(n, k) {
    if (k < 0 || k > n) return 0;
    if (k === 0 || k === n) return 1;
    var r = 1;
    for (var i = 1; i <= Math.min(k, n - k); i++) {
      r = (r * (n - i + 1)) / i;
    }
    return Math.round(r);
  }

  var GENERATORS = [
    {
      id: 'fractions',
      level: '5e–4e',
      group: 'Collège',
      title: 'Fractions & priorités opératoires',
      generate: function () {
        var a = randInt(1, 9), b = pick([2, 3, 4, 5, 6, 8]);
        var c = randInt(1, 7), d = pick([3, 4, 5, 6, 9]);
        var e = randInt(1, 7), f = pick([2, 3, 5, 7]);
        var op = pick(['+', '-']);
        var prodN = c * e, prodD = d * f;
        var pSimp = simpFrac(prodN, prodD);
        var resN = op === '+' ? a * pSimp[1] + pSimp[0] * b : a * pSimp[1] - pSimp[0] * b;
        var resD = b * pSimp[1];
        var finalF = simpFrac(resN, resD);
        var expr = '\\frac{' + a + '}{' + b + '} ' + op + ' \\frac{' + c + '}{' + d + '} \\times \\frac{' + e + '}{' + f + '}';
        return {
          title: 'Calcul fractionnaire irréductible',
          level: '5e–4e',
          statement: 'Calculer l’expression suivante et donner le résultat sous forme de **fraction irréductible** :\n\n$$A = ' + expr + '$$',
          hint: 'Respectez la priorité opératoire : la multiplication s’effectue avant l’addition ou la soustraction. Pensez à simplifier avant de réduire au même dénominateur.',
          solution: '1. **Priorité à la multiplication** :\n$$\\frac{' + c + '}{' + d + '} \\times \\frac{' + e + '}{' + f + '} = \\frac{' + prodN + '}{' + prodD + '} = ' + fracTex(pSimp[0], pSimp[1]) + '$$\n\n2. **Mise au même dénominateur** (dénominateur commun $' + resD + '$) :\n$$A = \\frac{' + a + '}{' + b + '} ' + op + ' ' + fracTex(pSimp[0], pSimp[1]) + ' = \\frac{' + (a * pSimp[1]) + ' ' + op + ' ' + (pSimp[0] * b) + '}{' + resD + '} = \\frac{' + resN + '}{' + resD + '}$$\n\n3. **Forme irréductible** (en divisant numérateur et dénominateur par $\\mathrm{PGCD}(' + Math.abs(resN) + ', ' + resD + ') = ' + gcd(resN, resD) + '$) :\n$$A = ' + fracTex(finalF[0], finalF[1]) + '$$'
        };
      }
    },
    {
      id: 'pythagore',
      level: '4e–3e',
      group: 'Collège',
      title: 'Théorème de Pythagore (direct & réciproque)',
      generate: function () {
        var mode = pick(['direct', 'reciproque']);
        if (mode === 'direct') {
          var triples = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [9, 12, 15], [7, 24, 25]];
          var k = pick([1, 2]);
          var t = pick(triples);
          var ab = t[0] * k, ac = t[1] * k, bc = t[2] * k;
          var askHyp = pick([true, false]);
          if (askHyp) {
            return {
              title: 'Calcul de l’hypoténuse (Pythagore)',
              level: '4e–3e',
              statement: 'Soit $ABC$ un triangle rectangle en $A$ tel que $AB = ' + ab + '\\,\\text{cm}$ et $AC = ' + ac + '\\,\\text{cm}$.\n\nCalculer la longueur exacte de l’hypoténuse $BC$.',
              hint: 'Citez d’abord l’hypothèse (« rectangle en $A$ »), nommez le théorème de Pythagore, puis écrivez l’égalité avec l’hypoténuse seule à gauche.',
              solution: 'Dans le triangle $ABC$ rectangle en $A$, d’après le **théorème de Pythagore** :\n$$BC^2 = AB^2 + AC^2$$\n$$BC^2 = ' + ab + '^2 + ' + ac + '^2 = ' + (ab * ab) + ' + ' + (ac * ac) + ' = ' + (bc * bc) + '$$\nComme une longueur est positive, $BC = \\sqrt{' + (bc * bc) + '} = ' + bc + '\\,\\text{cm}$.'
            };
          } else {
            return {
              title: 'Calcul d’un côté de l’angle droit (Pythagore)',
              level: '4e–3e',
              statement: 'Soit $ABC$ un triangle rectangle en $A$ tel que $AB = ' + ab + '\\,\\text{cm}$ et $BC = ' + bc + '\\,\\text{cm}$.\n\nCalculer la longueur exacte $AC$.',
              hint: 'L’hypoténuse $[BC]$ est connue : il faudra donc effectuer une soustraction après avoir écrit l’égalité de Pythagore.',
              solution: 'Dans le triangle $ABC$ rectangle en $A$, d’après le **théorème de Pythagore** :\n$$BC^2 = AB^2 + AC^2$$\nOn isole $AC^2$ :\n$$AC^2 = BC^2 - AB^2 = ' + bc + '^2 - ' + ab + '^2 = ' + (bc * bc) + ' - ' + (ab * ab) + ' = ' + (ac * ac) + '$$\nComme $AC > 0$, on obtient $AC = \\sqrt{' + (ac * ac) + '} = ' + ac + '\\,\\text{cm}$.'
            };
          }
        } else {
          var isRight = pick([true, false]);
          var t2 = pick([[5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]]);
          var a = t2[0], b = t2[1], c = isRight ? t2[2] : t2[2] + 1;
          return {
            title: 'Nature d’un triangle (Réciproque / Contraposée)',
            level: '4e–3e',
            statement: 'On considère un triangle $EFG$ tel que $EF = ' + a + '\\,\\text{cm}$, $EG = ' + b + '\\,\\text{cm}$ et $FG = ' + c + '\\,\\text{cm}$.\n\nLe triangle $EFG$ est-il rectangle ? Justifier rigoureusement.',
            hint: 'Calculez **séparément** le carré du plus grand côté $FG^2$ et la somme des carrés des deux autres côtés $EF^2 + EG^2$. Ne présupposez jamais l’égalité avant de la tester !',
            solution: 'Le côté le plus long est $[FG]$. Calculons **séparément** :\n- D’une part : $FG^2 = ' + c + '^2 = ' + (c * c) + '$.\n- D’autre part : $EF^2 + EG^2 = ' + a + '^2 + ' + b + '^2 = ' + (a * a) + ' + ' + (b * b) + ' = ' + (a * a + b * b) + '$.\n\n' +
              (isRight
                ? 'On constate que $FG^2 = EF^2 + EG^2$. D’après la **réciproque du théorème de Pythagore**, le triangle $EFG$ est **rectangle en $E$**.'
                : 'On constate que $FG^2 \\neq EF^2 + EG^2$ ($' + (c * c) + ' \\neq ' + (a * a + b * b) + '$). D’après la **contraposée du théorème de Pythagore**, le triangle $EFG$ **n’est pas rectangle**.')
          };
        }
      }
    },
    {
      id: 'thales',
      level: '3e',
      group: 'Collège',
      title: 'Théorème de Thalès (emboîté ou papillon)',
      generate: function () {
        var config = pick(['emboîtée', 'papillon']);
        var am = randInt(3, 8);
        var ab = am + randInt(2, 7);
        var ac = randInt(4, 12);
        var bc = randInt(5, 11);
        var anFrac = simpFrac(am * ac, ab);
        var mnFrac = simpFrac(am * bc, ab);
        var desc = config === 'emboîtée'
          ? 'Les points $A, M, B$ et $A, N, C$ sont alignés dans cet ordre, et les droites $(MN)$ et $(BC)$ sont parallèles.'
          : 'Les droites $(BM)$ et $(CN)$ sont sécantes en $A$ (configuration papillon : $A$ est entre $M$ et $B$, et entre $N$ et $C$), et les droites $(MN)$ et $(BC)$ sont parallèles.';
        return {
          title: 'Calcul de longueurs (Thalès — configuration ' + config + ')',
          level: '3e',
          statement: desc + '\nOn donne $AM = ' + am + '\\,\\text{cm}$, $AB = ' + ab + '\\,\\text{cm}$, $AC = ' + ac + '\\,\\text{cm}$ et $BC = ' + bc + '\\,\\text{cm}$.\n\nCalculer les valeurs exactes (puis arrondies au dixième) de $AN$ et $MN$.',
          hint: 'Vérifiez et rédigez les deux hypothèses : droites sécantes en $A$ (ou alignement des points) et parallélisme $(MN) \\parallel (BC)$.',
          solution: 'Les droites $(BM)$ et $(CN)$ sont sécantes en $A$ et les droites $(MN)$ et $(BC)$ sont parallèles. D’après le **théorème de Thalès** :\n$$\\frac{AM}{AB} = \\frac{AN}{AC} = \\frac{MN}{BC}$$\nEn remplaçant par les valeurs connues :\n$$\\frac{' + am + '}{' + ab + '} = \\frac{AN}{' + ac + '} = \\frac{MN}{' + bc + '}$$\nPar produit en croix :\n- $AN = \\frac{' + am + ' \\times ' + ac + '}{' + ab + '} = ' + fracTex(anFrac[0], anFrac[1]) + ' \\approx ' + ((am * ac) / ab).toFixed(1).replace('.', ',') + '\\,\\text{cm}$.\n- $MN = \\frac{' + am + ' \\times ' + bc + '}{' + ab + '} = ' + fracTex(mnFrac[0], mnFrac[1]) + ' \\approx ' + ((am * bc) / ab).toFixed(1).replace('.', ',') + '\\,\\text{cm}$.'
        };
      }
    },
    {
      id: 'pgcd_decomp',
      level: '3e',
      group: 'Collège',
      title: 'Arithmétique : Facteurs premiers, PGCD & PPCM',
      generate: function () {
        var g = pick([6, 12, 14, 15, 18, 20, 24, 30, 36]);
        var p1 = pick([5, 7, 11, 13]);
        var p2 = pick([3, 4, 8, 9, 10]);
        while (gcd(p1, p2) !== 1) p2 = pick([2, 3, 5, 7, 11]);
        var A = g * p1, B = g * p2;
        var fA = primeFactors(A), fB = primeFactors(B);
        var realG = gcd(A, B), realL = lcm(A, B);
        return {
          title: 'Décomposition en facteurs premiers, PGCD & PPCM',
          level: '3e',
          statement: 'On considère les entiers $A = ' + A + '$ et $B = ' + B + '$.\n\n1. Décomposer $A$ et $B$ en produits de facteurs premiers.\n2. En déduire $\\mathrm{PGCD}(' + A + ', ' + B + ')$ et $\\mathrm{PPCM}(' + A + ', ' + B + ')$.\n3. Rendre la fraction $\\frac{' + A + '}{' + B + '}$ irréductible.',
          hint: 'Pour le PGCD, prenez les facteurs premiers communs avec le **plus petit** exposant. Pour le PPCM, prenez tous les facteurs premiers présents avec le **plus grand** exposant.',
          solution: '1. **Décompositions en facteurs premiers** :\n$$A = ' + A + ' = ' + factorTex(fA) + ' \\qquad \\text{et} \\qquad B = ' + B + ' = ' + factorTex(fB) + '$$\n\n2. **PGCD et PPCM** :\n- $\\mathrm{PGCD}(' + A + ', ' + B + ') = ' + factorTex(primeFactors(realG)) + ' = ' + realG + '$.\n- $\\mathrm{PPCM}(' + A + ', ' + B + ') = ' + factorTex(primeFactors(realL)) + ' = ' + realL + '$.\n*(Vérification : $A \\times B = ' + (A * B) + ' = ' + realG + ' \\times ' + realL + '$.)*\n\n3. **Fraction irréductible** (on divise numérateur et dénominateur par $' + realG + '$) :\n$$\\frac{' + A + '}{' + B + '} = \\frac{' + (A / realG) + ' \\times ' + realG + '}{' + (B / realG) + ' \\times ' + realG + '} = ' + fracTex(A, B) + '$$'
        };
      }
    },
    {
      id: 'affine',
      level: '3e–2de',
      group: 'Collège / 2de',
      title: 'Fonction affine passant par deux points',
      generate: function () {
        var m = randNonZero(-5, 5);
        var p = randInt(-8, 8);
        var x1 = randInt(-4, 2);
        var x2 = x1 + randInt(2, 5);
        var y1 = m * x1 + p;
        var y2 = m * x2 + p;
        var target = randInt(-6, 10);
        var ant = simpFrac(target - p, m);
        var fx = signedTerm(m, 'x', true) + signedTerm(p, '', false);
        return {
          title: 'Détermination algébrique d’une fonction affine',
          level: '3e–2de',
          statement: 'Soit $f$ la fonction affine telle que $f(' + x1 + ') = ' + y1 + '$ et $f(' + x2 + ') = ' + y2 + '$.\n\n1. Déterminer l’expression algébrique $f(x)$.\n2. Déterminer le sens de variation de $f$ sur $\\mathbb{R}$.\n3. Calculer l’antécédent de $' + target + '$ par $f$.',
          hint: 'Calculez d’abord le coefficient directeur $m = \\frac{f(x_2)-f(x_1)}{x_2-x_1}$, puis trouvez l’ordonnée à l’origine $p$ en utilisant $f(' + x1 + ') = ' + y1 + '$.',
          solution: '1. Comme $f$ est affine, il existe deux réels $m$ et $p$ tels que $f(x) = mx + p$.\n- **Coefficient directeur** :\n$$m = \\frac{f(' + x2 + ') - f(' + x1 + ')}{' + x2 + ' - (' + x1 + ')} = \\frac{' + y2 + ' - (' + y1 + ')}{' + (x2 - x1) + '} = \\frac{' + (y2 - y1) + '}{' + (x2 - x1) + '} = ' + m + '$$\n- **Ordonnée à l’origine** : $f(' + x1 + ') = ' + y1 + ' \\iff ' + m + ' \\times (' + x1 + ') + p = ' + y1 + ' \\iff p = ' + y1 + ' - (' + (m * x1) + ') = ' + p + '$.\nAinsi, pour tout $x \\in \\mathbb{R}$, $f(x) = ' + fx + '$.\n\n2. **Sens de variation** : puisque $m = ' + m + (m > 0 ? ' > 0$, la fonction $f$ est **strictement croissante** sur $\\mathbb{R}$.' : ' < 0$, la fonction $f$ est **strictement décroissante** sur $\\mathbb{R}$.') + '\n\n3. **Antécédent de $' + target + '$** : on résout $f(x) = ' + target + '$ :\n$$' + fx + ' = ' + target + ' \\iff ' + m + 'x = ' + (target - p) + ' \\iff x = ' + fracTex(ant[0], ant[1]) + '$$'
        };
      }
    },
    {
      id: 'second_degre',
      level: '1re Spé',
      group: 'Lycée',
      title: 'Second degré : forme canonique, Δ et signe',
      generate: function () {
        var a = pick([1, 2, -1, -2, 3]);
        var r1 = randInt(-5, 4);
        var r2 = r1 + pick([0, 2, 3, 4, 5]);
        var b = -a * (r1 + r2);
        var c = a * r1 * r2;
        var delta = b * b - 4 * a * c;
        var alphaF = simpFrac(-b, 2 * a);
        var betaF = simpFrac(-delta, 4 * a);
        var poly = signedTerm(a, 'x^2', true) + signedTerm(b, 'x', false) + signedTerm(c, '', false);
        var rootsStr = r1 === r2
          ? 'Racine double $x_0 = ' + r1 + '$.\nFactorisation : $P(x) = ' + (a === 1 ? '' : (a === -1 ? '-' : a)) + '(x ' + (r1 >= 0 ? '- ' + r1 : '+ ' + (-r1)) + ')^2$.'
          : 'Deux racines réelles distinctes :\n$$x_1 = \\frac{' + (-b) + ' - ' + Math.round(Math.sqrt(delta)) + '}{' + (2 * a) + '} = ' + (a > 0 ? r1 : r2) + ' \\qquad \\text{et} \\qquad x_2 = \\frac{' + (-b) + ' + ' + Math.round(Math.sqrt(delta)) + '}{' + (2 * a) + '} = ' + (a > 0 ? r2 : r1) + '$$\nFactorisation : $P(x) = ' + (a === 1 ? '' : (a === -1 ? '-' : a)) + '(x ' + (r1 >= 0 ? '- ' + r1 : '+ ' + (-r1)) + ')(x ' + (r2 >= 0 ? '- ' + r2 : '+ ' + (-r2)) + ')$.';
        var signStr = r1 === r2
          ? '$P(x)$ est du signe de $a = ' + a + '$ (' + (a > 0 ? 'positif' : 'négatif') + ') sur $\\mathbb{R} \\setminus \\{' + r1 + '\\}$ et s’annule en $' + r1 + '$.'
          : '$P(x)$ est du signe de $a = ' + a + '$ (' + (a > 0 ? 'positif' : 'négatif') + ') à l’extérieur des racines $]-\\infty ; ' + r1 + '[ \\cup ]' + r2 + ' ; +\\infty[$, et du signe de $-a$ (' + (a > 0 ? 'négatif' : 'positif') + ') sur $]' + r1 + ' ; ' + r2 + '[$.';
        return {
          title: 'Étude complète d’un trinôme du second degré',
          level: '1re Spé',
          statement: 'Soit le polynôme $P(x) = ' + poly + '$ défini sur $\\mathbb{R}$.\n\n1. Calculer le discriminant $\\Delta$, les racines éventuelles et factoriser $P(x)$.\n2. Déterminer la forme canonique de $P(x)$.\n3. Donner le signe de $P(x)$ sur $\\mathbb{R}$.',
          hint: 'Identifiez $a = ' + a + '$, $b = ' + b + '$, $c = ' + c + '$, puis calculez $\\Delta = b^2 - 4ac$, $\\alpha = -\\frac{b}{2a}$ et $\\beta = P(\\alpha)$.',
          solution: '1. **Discriminant et racines** : avec $a = ' + a + '$, $b = ' + b + '$, $c = ' + c + '$ :\n$$\\Delta = (' + b + ')^2 - 4(' + a + ')(' + c + ') = ' + (b * b) + ' - (' + (4 * a * c) + ') = ' + delta + '$$\n' + rootsStr + '\n\n2. **Forme canonique** :\n$$\\alpha = -\\frac{b}{2a} = ' + fracTex(alphaF[0], alphaF[1]) + ', \\qquad \\beta = -\\frac{\\Delta}{4a} = ' + fracTex(betaF[0], betaF[1]) + '$$\nDonc $P(x) = ' + (a === 1 ? '' : (a === -1 ? '-' : a)) + '\\left(x ' + (alphaF[0] >= 0 ? '- ' + fracTex(alphaF[0], alphaF[1]) : '+ ' + fracTex(-alphaF[0], alphaF[1])) + '\\right)^2 ' + (betaF[0] >= 0 ? '+ ' + fracTex(betaF[0], betaF[1]) : '- ' + fracTex(-betaF[0], betaF[1])) + '$.\n\n3. **Signe sur $\\mathbb{R}$** :\n' + signStr
        };
      }
    },
    {
      id: 'derivee_tangente',
      level: '1re–Tle Spé',
      group: 'Lycée',
      title: 'Dérivation & équation de tangente',
      generate: function () {
        var a = randNonZero(-3, 4);
        var b = randNonZero(-5, 5);
        var x0 = pick([0, 1, -1]);
        // f(x) = (ax + b) e^x
        var f0 = a * x0 + b;
        var fp0 = a + f0; // f'(x) = (ax + a + b) e^x
        var lin = signedTerm(a, 'x', true) + signedTerm(b, '', false);
        var dlin = signedTerm(a, 'x', true) + signedTerm(a + b, '', false);
        var exp0 = x0 === 0 ? '' : (x0 === 1 ? '\\mathrm{e}' : '\\mathrm{e}^{-1}');
        var aExp = a === 1 ? '\\mathrm{e}^x' : (a === -1 ? '-\\mathrm{e}^x' : a + '\\mathrm{e}^x');
        var tang = x0 === 0
          ? 'y = ' + signedTerm(fp0, 'x', true) + signedTerm(f0, '', false)
          : 'y = ' + fp0 + exp0 + '(x ' + (x0 > 0 ? '- 1' : '+ 1') + ') + ' + f0 + exp0;
        return {
          title: 'Dérivée d’un produit avec exponentielle et tangente',
          level: '1re–Tle Spé',
          statement: 'Soit $f$ la fonction définie sur $\\mathbb{R}$ par :\n$$f(x) = (' + lin + ')\\mathrm{e}^x$$\n1. Calculer $f\'(x)$ et étudier son signe sur $\\mathbb{R}$.\n2. Déterminer l’équation réduite de la tangente $T$ à la courbe $\\mathcal{C}_f$ au point d’abscisse $x_0 = ' + x0 + '$.',
          hint: 'Posez $u(x) = ' + lin + '$ et $v(x) = \\mathrm{e}^x$, appliquez $(uv)\' = u\'v + uv\'$ puis **factorisez immédiatement par $\\mathrm{e}^x$**.',
          solution: '1. **$f$ est dérivable sur $\\mathbb{R}$** comme produit de fonctions dérivables.\nAvec $u(x) = ' + lin + '$ ($u\'(x) = ' + a + '$) et $v(x) = \\mathrm{e}^x$ ($v\'(x) = \\mathrm{e}^x$) :\n$$f\'(x) = ' + aExp + ' + (' + lin + ')\\mathrm{e}^x = (' + dlin + ')\\mathrm{e}^x$$\nComme $\\mathrm{e}^x > 0$ pour tout $x \\in \\mathbb{R}$, $f\'(x)$ est du signe de $' + dlin + '$, qui s’annule en $x = ' + fracTex(-(a + b), a) + '$.\n\n2. **Tangente en $x_0 = ' + x0 + '$** :\nOn rappelle $T : y = f\'(x_0)(x - x_0) + f(x_0)$.\n- $f(' + x0 + ') = ' + f0 + exp0 + '$\n- $f\'(' + x0 + ') = ' + fp0 + exp0 + '$\nD’où : $$T : ' + tang + '$$'
        };
      }
    },
    {
      id: 'suites_ag',
      level: 'Tle Spé',
      group: 'Lycée',
      title: 'Suite arithmético-géométrique & convergence',
      generate: function () {
        var qNum = pick([1, 2, 3, 4]);
        var qDen = pick([2, 3, 4, 5]);
        while (qNum >= qDen || gcd(qNum, qDen) !== 1) { qNum = randInt(1, 4); qDen = randInt(qNum + 1, 6); }
        var L = randInt(4, 20);
        // b = L * (1 - q) = L * (qDen - qNum) / qDen -> choose L multiple of qDen so b integer!
        L = qDen * randInt(2, 6);
        var b = (L * (qDen - qNum)) / qDen;
        var u0 = L + randNonZero(-10, 10);
        var v0 = u0 - L;
        return {
          title: 'Étude complète d’une suite arithmético-géométrique',
          level: 'Tle Spé',
          statement: 'On définit la suite $(u_n)$ par $u_0 = ' + u0 + '$ et, pour tout $n \\in \\mathbb{N}$ :\n$$u_{n+1} = \\frac{' + qNum + '}{' + qDen + '}u_n + ' + b + '$$\n1. Déterminer le point fixe $\\ell$ tel que $\\ell = \\frac{' + qNum + '}{' + qDen + '}\\ell + ' + b + '$.\n2. On pose $v_n = u_n - \\ell$. Montrer que $(v_n)$ est géométrique.\n3. En déduire l’expression explicite de $u_n$ en fonction de $n$, puis $\\lim_{n \\to +\\infty} u_n$.',
          hint: 'Pour la question 2, exprimez $v_{n+1} = u_{n+1} - ' + L + '$ puis factorisez par $\\frac{' + qNum + '}{' + qDen + '}$.',
          solution: '1. **Point fixe** :\n$$\\ell = \\frac{' + qNum + '}{' + qDen + '}\\ell + ' + b + ' \\iff \\frac{' + (qDen - qNum) + '}{' + qDen + '}\\ell = ' + b + ' \\iff \\ell = ' + L + '$$\n\n2. **Nature de $(v_n)$** : pour tout $n \\in \\mathbb{N}$, $v_n = u_n - ' + L + '$, donc $u_n = v_n + ' + L + '$.\n$$v_{n+1} = u_{n+1} - ' + L + ' = \\frac{' + qNum + '}{' + qDen + '}u_n + ' + b + ' - ' + L + ' = \\frac{' + qNum + '}{' + qDen + '}u_n - ' + (L - b) + ' = \\frac{' + qNum + '}{' + qDen + '}(u_n - ' + L + ') = \\frac{' + qNum + '}{' + qDen + '}v_n$$\nAinsi, $(v_n)$ est **géométrique** de raison $q = \\frac{' + qNum + '}{' + qDen + '}$ et de premier terme $v_0 = u_0 - ' + L + ' = ' + v0 + '$.\n\n3. **Forme explicite et limite** :\nPour tout $n \\in \\mathbb{N}$, $v_n = ' + v0 + ' \\left(\\frac{' + qNum + '}{' + qDen + '}\\right)^n$, d’où :\n$$u_n = ' + L + (v0 >= 0 ? ' + ' + v0 : ' - ' + Math.abs(v0)) + '\\left(\\frac{' + qNum + '}{' + qDen + '}\\right)^n$$\nComme $-1 < \\frac{' + qNum + '}{' + qDen + '} < 1$, on a $\\lim_{n \\to +\\infty} \\left(\\frac{' + qNum + '}{' + qDen + '}\\right)^n = 0$, et donc :\n$$\\lim_{n \\to +\\infty} u_n = ' + L + '$$'
        };
      }
    },
    {
      id: 'eq_diff',
      level: 'Tle Spé',
      group: 'Lycée',
      title: 'Équation différentielle y’ = ay + b avec condition initiale',
      generate: function () {
        var a = randNonZero(-4, 4);
        var k = randNonZero(-5, 5);
        var b = -a * k; // particular constant solution is -b/a = k (clean integer!)
        var y0 = k + randNonZero(-6, 6);
        var C = y0 - k;
        return {
          title: 'Résolution d’une équation différentielle du 1er ordre',
          level: 'Tle Spé',
          statement: 'On considère l’équation différentielle $(E) : y\' = ' + signedTerm(a, 'y', true) + signedTerm(b, '', false) + '$.\n\n1. Déterminer toutes les solutions de $(E)$ sur $\\mathbb{R}$.\n2. Déterminer l’unique solution $f$ de $(E)$ vérifiant $f(0) = ' + y0 + '$.',
          hint: 'Les solutions de $y\' = ay + b$ ($a \\neq 0$) sont les fonctions $x \\mapsto C\\mathrm{e}^{ax} - \\frac{b}{a}$ avec $C \\in \\mathbb{R}$.',
          solution: '1. **Solution générale** : ici $a = ' + a + ' \\neq 0$ et $b = ' + b + '$.\nLa fonction constante solution particulière est $y_p(x) = -\\frac{b}{a} = -\\frac{' + b + '}{' + a + '} = ' + k + '$.\nLes solutions de $(E)$ sur $\\mathbb{R}$ sont donc les fonctions de la forme :\n$$y(x) = C\\mathrm{e}^{' + (a === 1 ? '' : (a === -1 ? '-' : a)) + 'x} ' + (k >= 0 ? '+ ' + k : '- ' + Math.abs(k)) + ', \\qquad C \\in \\mathbb{R}$$\n\n2. **Condition initiale $f(0) = ' + y0 + '$** :\n$$f(0) = C\\mathrm{e}^{0} ' + (k >= 0 ? '+ ' + k : '- ' + Math.abs(k)) + ' = C ' + (k >= 0 ? '+ ' + k : '- ' + Math.abs(k)) + ' = ' + y0 + ' \\iff C = ' + C + '$$\nL’unique solution cherchée est donc :\n$$f(x) = ' + C + '\\mathrm{e}^{' + (a === 1 ? '' : (a === -1 ? '-' : a)) + 'x} ' + (k >= 0 ? '+ ' + k : '- ' + Math.abs(k)) + '$$'
        };
      }
    },
    {
      id: 'integrale_ipp',
      level: 'Tle Spé',
      group: 'Lycée',
      title: 'Calcul d’intégrale par Intégration par Parties (IPP)',
      generate: function () {
        var a = randInt(1, 5);
        var b = randInt(-3, 4);
        var lin = signedTerm(a, 'x', true) + signedTerm(b, '', false);
        // I = int_0^1 (ax + b) e^x dx = [(ax+b)e^x]_0^1 - a [e^x]_0^1 = (a+b)e - b - a(e - 1) = b*e + (a - b)
        var coefE = b;
        var constT = a - b;
        var resTex = (coefE === 0 ? '' : (coefE === 1 ? '\\mathrm{e}' : (coefE === -1 ? '-\\mathrm{e}' : coefE + '\\mathrm{e}'))) +
          (constT === 0 ? (coefE === 0 ? '0' : '') : (coefE === 0 ? String(constT) : (constT > 0 ? ' + ' + constT : ' - ' + Math.abs(constT))));
        return {
          title: 'Intégration par parties exacte',
          level: 'Tle Spé',
          statement: 'Calculer la valeur exacte de l’intégrale suivante à l’aide d’une **intégration par parties** :\n$$I = \\int_0^1 (' + lin + ')\\mathrm{e}^x\\,\\mathrm{d}x$$',
          hint: 'Dérivez le polynôme ($u(x) = ' + lin + '$) et primitivez l’exponentielle ($v\'(x) = \\mathrm{e}^x$), conformément à la règle ALPES.',
          solution: 'Posons sur $[0 ; 1]$ :\n- $u(x) = ' + lin + '$ $\\implies u\'(x) = ' + a + '$\n- $v\'(x) = \\mathrm{e}^x$ $\\implies v(x) = \\mathrm{e}^x$\n\nLes fonctions $u$ et $v$ sont dérivables à dérivées continues sur $[0 ; 1]$. D’après la **formule d’intégration par parties** :\n$$I = \\Big[(' + lin + ')\\mathrm{e}^x\\Big]_0^1 - \\int_0^1 ' + a + '\\mathrm{e}^x\\,\\mathrm{d}x$$\n- Crochet : $(' + (a + b) + ')\\mathrm{e} - (' + b + ')\\mathrm{e}^0 = ' + (a + b) + '\\mathrm{e} ' + (-b >= 0 ? '+ ' + (-b) : '- ' + b) + '$.\n- Deuxième intégrale : $\\int_0^1 ' + a + '\\mathrm{e}^x\\,\\mathrm{d}x = ' + a + '(\\mathrm{e} - 1) = ' + a + '\\mathrm{e} - ' + a + '$.\n\nPar soustraction :\n$$I = (' + (a + b) + '\\mathrm{e} ' + (-b >= 0 ? '+ ' + (-b) : '- ' + b) + ') - (' + a + '\\mathrm{e} - ' + a + ') = ' + resTex + '$$'
        };
      }
    },
    {
      id: 'plan_espace',
      level: 'Tle Spé',
      group: 'Lycée',
      title: 'Géométrie 3D : Équation de plan & distance',
      generate: function () {
        var nx = randNonZero(-2, 3), ny = randNonZero(-2, 3), nz = randNonZero(-2, 3);
        var ax = randInt(-2, 2), ay = randInt(-2, 2), az = randInt(-2, 2);
        var d = -(nx * ax + ny * ay + nz * az);
        var dx = ax + randNonZero(-3, 3), dy = ay + randInt(-2, 3), dz = az + randInt(-2, 3);
        var num = Math.abs(nx * dx + ny * dy + nz * dz + d);
        var norm2 = nx * nx + ny * ny + nz * nz;
        var eq = signedTerm(nx, 'x', true) + signedTerm(ny, 'y', false) + signedTerm(nz, 'z', false) + signedTerm(d, '', false) + ' = 0';
        return {
          title: 'Équation cartésienne de plan et distance point-plan',
          level: 'Tle Spé',
          statement: 'Dans un repère orthonormé $(O ; \\vec{i}, \\vec{j}, \\vec{k})$, on considère le plan $\\mathcal{P}$ passant par $A(' + ax + ' ; ' + ay + ' ; ' + az + ')$ de vecteur normal $\\vec{n}\\begin{pmatrix}' + nx + ' \\\\ ' + ny + ' \\\\ ' + nz + '\\end{pmatrix}$, et le point $D(' + dx + ' ; ' + dy + ' ; ' + dz + ')$.\n\n1. Déterminer une équation cartésienne du plan $\\mathcal{P}$.\n2. Calculer la distance exacte du point $D$ au plan $\\mathcal{P}$.',
          hint: 'Un plan de vecteur normal $(a,b,c)$ admet une équation $ax+by+cz+d=0$. Utilisez $A \\in \\mathcal{P}$ pour déterminer $d$, puis la formule $d(D, \\mathcal{P}) = \\frac{|ax_D+by_D+cz_D+d|}{\\sqrt{a^2+b^2+c^2}}$.',
          solution: '1. **Équation cartésienne** : comme $\\vec{n}(' + nx + ' ; ' + ny + ' ; ' + nz + ')$ est normal à $\\mathcal{P}$, une équation cartésienne est de la forme :\n$$' + signedTerm(nx, 'x', true) + signedTerm(ny, 'y', false) + signedTerm(nz, 'z', false) + ' + d = 0$$\nOr $A(' + ax + ' ; ' + ay + ' ; ' + az + ') \\in \\mathcal{P}$, donc :\n$$' + (nx * ax) + ' + (' + (ny * ay) + ') + (' + (nz * az) + ') + d = 0 \\iff d = ' + d + '$$\nUne équation cartésienne de $\\mathcal{P}$ est donc : $' + eq + '$.\n\n2. **Distance $d(D, \\mathcal{P})$** :\n$$d(D, \\mathcal{P}) = \\frac{|' + nx + '(' + dx + ') + (' + ny + ')(' + dy + ') + (' + nz + ')(' + dz + ') + (' + d + ')|}{\\sqrt{' + nx + '^2 + (' + ny + ')^2 + (' + nz + ')^2}} = \\frac{' + num + '}{\\sqrt{' + norm2 + '}}$$'
        };
      }
    },
    {
      id: 'binomiale',
      level: 'Tle Spé',
      group: 'Lycée',
      title: 'Loi binomiale B(n, p), espérance et écart-type',
      generate: function () {
        var n = randInt(5, 10);
        var p = pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6]);
        var k = randInt(1, Math.min(4, n - 1));
        var cnk = binom(n, k);
        var pk = cnk * Math.pow(p, k) * Math.pow(1 - p, n - k);
        var p0 = Math.pow(1 - p, n);
        var pGe1 = 1 - p0;
        var E = n * p;
        var V = n * p * (1 - p);
        var sig = Math.sqrt(V);
        return {
          title: 'Calculs de probabilités pour une loi binomiale',
          level: 'Tle Spé',
          statement: 'Soit $X$ une variable aléatoire suivant la loi binomiale $\\mathcal{B}(' + n + ' ; ' + String(p).replace('.', ',') + ')$.\n\n1. Calculer $P(X = ' + k + ')$ (valeur exacte avec coefficient binomial, puis arrondie à $10^{-4}$).\n2. Calculer $P(X \\ge 1)$ à $10^{-4}$ près.\n3. Calculer l’espérance $E(X)$, la variance $V(X)$ et l’écart-type $\\sigma(X)$.',
          hint: 'Utilisez $P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}$ et passez par l’événement contraire pour $P(X \\ge 1) = 1 - P(X = 0)$.',
          solution: '1. **Probabilité ponctuelle** :\n$$P(X = ' + k + ') = \\binom{' + n + '}{' + k + '} ' + String(p).replace('.', ',') + '^{' + k + '} \\times ' + String(Math.round((1 - p) * 100) / 100).replace('.', ',') + '^{' + (n - k) + '} = ' + cnk + ' \\times ' + String(p).replace('.', ',') + '^{' + k + '} \\times ' + String(Math.round((1 - p) * 100) / 100).replace('.', ',') + '^{' + (n - k) + '} \\approx ' + pk.toFixed(4).replace('.', ',') + '$$\n\n2. **Événement contraire** :\n$$P(X \\ge 1) = 1 - P(X = 0) = 1 - ' + String(Math.round((1 - p) * 100) / 100).replace('.', ',') + '^{' + n + '} \\approx ' + pGe1.toFixed(4).replace('.', ',') + '$$\n\n3. **Paramètres** :\n- $E(X) = np = ' + n + ' \\times ' + String(p).replace('.', ',') + ' = ' + E.toFixed(2).replace('.', ',') + '$\n- $V(X) = np(1-p) = ' + V.toFixed(3).replace('.', ',') + '$\n- $\\sigma(X) = \\sqrt{V(X)} \\approx ' + sig.toFixed(3).replace('.', ',') + '$'
        };
      }
    },
    {
      id: 'complexes',
      level: 'Tle Expertes',
      group: 'Maths Expertes',
      title: 'Nombres complexes : quotient, module & argument',
      generate: function () {
        var a = randNonZero(-4, 4), b = randNonZero(-4, 4);
        var c = randNonZero(-3, 3), d = randNonZero(-3, 3);
        var den = c * c + d * d;
        var reNum = a * c + b * d;
        var imNum = b * c - a * d;
        var z1Str = a + (b >= 0 ? ' + ' + b + 'i' : ' - ' + Math.abs(b) + 'i');
        var z2Str = c + (d >= 0 ? ' + ' + d + 'i' : ' - ' + Math.abs(d) + 'i');
        var z2Conj = c + (d >= 0 ? ' - ' + d + 'i' : ' + ' + Math.abs(d) + 'i');
        return {
          title: 'Forme algébrique d’un quotient complexe et module',
          level: 'Tle Expertes',
          statement: 'On pose $z_1 = ' + z1Str + '$ et $z_2 = ' + z2Str + '$.\n\n1. Déterminer la forme algébrique du quotient $Z = \\frac{z_1}{z_2}$.\n2. Calculer $|z_1|$, $|z_2|$ et vérifier que $|Z| = \\frac{|z_1|}{|z_2|}$.',
          hint: 'Multipliez le numérateur et le dénominateur par le **conjugué** $\\overline{z_2} = ' + z2Conj + '$ afin de faire apparaître $z_2 \\overline{z_2} = |z_2|^2 \\in \\mathbb{R}_+^*$.',
          solution: '1. **Multiplication par le conjugué $\\overline{z_2} = ' + z2Conj + '$** :\n$$Z = \\frac{(' + z1Str + ')(' + z2Conj + ')}{(' + z2Str + ')(' + z2Conj + ')} = \\frac{(' + (a * c) + ' + ' + (b * d) + ') + (' + (b * c) + ' - (' + (a * d) + '))i}{' + c + '^2 + (' + d + ')^2} = ' + fracTex(reNum, den) + (imNum >= 0 ? ' + ' + fracTex(imNum, den) + 'i' : ' - ' + fracTex(-imNum, den) + 'i') + '$$\n\n2. **Modules** :\n- $|z_1| = \\sqrt{' + a + '^2 + (' + b + ')^2} = \\sqrt{' + (a * a + b * b) + '}$\n- $|z_2| = \\sqrt{' + c + '^2 + (' + d + ')^2} = \\sqrt{' + den + '}$\n- $|Z| = \\frac{|z_1|}{|z_2|} = \\sqrt{\\frac{' + (a * a + b * b) + '}{' + den + '}} = \\sqrt{' + fracTex(a * a + b * b, den) + '}$.'
        };
      }
    },
    {
      id: 'bezout',
      level: 'Tle Expertes',
      group: 'Maths Expertes',
      title: 'Algorithme d’Euclide étendu & identité de Bézout',
      generate: function () {
        var pairs = [[37, 15], [41, 17], [53, 19], [47, 18], [61, 23], [59, 17], [73, 27], [89, 34]];
        var p = pick(pairs);
        var a = p[0], b = p[1];
        var res = extEuclid(a, b);
        var stepLines = res.steps.map(function (s) {
          return '$' + s.a + ' = ' + s.b + ' \\times ' + s.q + ' + ' + s.r + '$';
        }).join('\n- ');
        var inv = ((res.v % a) + a) % a;
        return {
          title: 'Identité de Bézout et inverse modulaire',
          level: 'Tle Expertes',
          statement: 'On considère les entiers $a = ' + a + '$ et $b = ' + b + '$.\n\n1. Montrer à l’aide de l’algorithme d’Euclide que $a$ et $b$ sont premiers entre eux.\n2. Déterminer un couple d’entiers relatifs $(u, v)$ tel que $' + a + 'u + ' + b + 'v = 1$.\n3. En déduire l’inverse de $' + b + '$ modulo $' + a + '$.',
          hint: 'Posez les divisions euclidiennes successives jusqu’au reste $1$, puis remontez l’algorithme en exprimant chaque reste comme combinaison linéaire de $' + a + '$ et $' + b + '$.',
          solution: '1. **Algorithme d’Euclide** :\n- ' + stepLines + '\nLe dernier reste non nul est $1$, donc $\\mathrm{PGCD}(' + a + ', ' + b + ') = 1$ : les entiers sont premiers entre eux.\n\n2. **Remontée de Bézout** :\nEn remontant les égalités ci-dessus, on obtient la relation de Bézout :\n$$' + a + ' \\times (' + res.u + ') + ' + b + ' \\times (' + res.v + ') = 1$$\n*(Vérification : $' + (a * res.u) + ' + (' + (b * res.v) + ') = ' + (a * res.u + b * res.v) + '$.)*\n\n3. **Inverse modulaire** :\nEn réduisant modulo $' + a + '$, on obtient $' + b + ' \\times (' + res.v + ') \\equiv 1 \\pmod{' + a + '}$.\nComme $' + res.v + ' \\equiv ' + inv + ' \\pmod{' + a + '}$, l’inverse de $' + b + '$ modulo $' + a + '$ dans $\\{0, \\dots, ' + (a - 1) + '\\}$ est **$' + inv + '$**.'
        };
      }
    },
    {
      id: 'matrice_inv',
      level: 'Tle Expertes',
      group: 'Maths Expertes',
      title: 'Matrice 2×2 : déterminant, inverse et système AX = B',
      generate: function () {
        // Construct clean invertible 2x2 matrix with det = ±1 or ±2
        var mats = [
          { a: 3, b: 2, c: 4, d: 3 },
          { a: 5, b: 3, c: 3, d: 2 },
          { a: 2, b: 5, c: 1, d: 3 },
          { a: 4, b: 3, c: 3, d: 2 },
          { a: 7, b: 4, c: 5, d: 3 },
          { a: 3, b: -2, c: -1, d: 1 }
        ];
        var m = pick(mats);
        var det = m.a * m.d - m.b * m.c;
        var x = randInt(-3, 4), y = randInt(-3, 4);
        var b1 = m.a * x + m.b * y;
        var b2 = m.c * x + m.d * y;
        var ia = m.d / det, ib = -m.b / det, ic = -m.c / det, id = m.a / det;
        return {
          title: 'Inversion matricielle 2×2 et résolution d’un système',
          level: 'Tle Expertes',
          statement: 'On considère la matrice $A = \\begin{pmatrix} ' + m.a + ' & ' + m.b + ' \\\\ ' + m.c + ' & ' + m.d + ' \\end{pmatrix}$ et le vecteur $B = \\begin{pmatrix} ' + b1 + ' \\\\ ' + b2 + ' \\end{pmatrix}$.\n\n1. Calculer $\\det(A)$ et justifier que $A$ est inversible.\n2. Déterminer la matrice inverse $A^{-1}$.\n3. En déduire l’unique solution $X = \\begin{pmatrix} x \\\\ y \\end{pmatrix}$ du système $AX = B$.',
          hint: 'Pour une matrice $2\\times 2$, $A^{-1} = \\frac{1}{ad - bc}\\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$, puis $X = A^{-1}B$.',
          solution: '1. **Déterminant** :\n$$\\det(A) = (' + m.a + ')(' + m.d + ') - (' + m.b + ')(' + m.c + ') = ' + (m.a * m.d) + ' - (' + (m.b * m.c) + ') = ' + det + ' \\neq 0$$\nComme $\\det(A) \\neq 0$, la matrice $A$ est inversible.\n\n2. **Matrice inverse** :\n$$A^{-1} = \\frac{1}{' + det + '}\\begin{pmatrix} ' + m.d + ' & ' + (-m.b) + ' \\\\ ' + (-m.c) + ' & ' + m.a + ' \\end{pmatrix} = \\begin{pmatrix} ' + ia + ' & ' + ib + ' \\\\ ' + ic + ' & ' + id + ' \\end{pmatrix}$$\n\n3. **Résolution de $AX = B$** :\n$$X = A^{-1}B = \\begin{pmatrix} ' + ia + ' & ' + ib + ' \\\\ ' + ic + ' & ' + id + ' \\end{pmatrix} \\begin{pmatrix} ' + b1 + ' \\\\ ' + b2 + ' \\end{pmatrix} = \\begin{pmatrix} ' + x + ' \\\\ ' + y + ' \\end{pmatrix}$$\nL’unique couple solution est donc $(x ; y) = (' + x + ' ; ' + y + ')$.'
        };
      }
    },
    {
      id: 'relatifs_5e',
      level: '6e–5e',
      group: 'Collège',
      title: 'Priorités opératoires & nombres relatifs',
      generate: function () {
        var a = randNonZero(-9, 9);
        var b = randNonZero(-6, 6);
        var c = randNonZero(-7, 7);
        var d = randNonZero(-5, 5);
        var inner = b - c;
        var prod = a * inner;
        var res = prod + d;
        return {
          title: 'Enchaînement d’opérations avec relatifs',
          level: '6e–5e',
          statement: 'Calculer en détaillant chaque étape et en respectant les priorités opératoires :\n$$E = ' + a + ' \\times (' + b + ' - (' + c + ')) + (' + d + ')$$',
          hint: 'Commencez impérativement par le calcul à l’intérieur des parenthèses (soustraire un nombre revient à ajouter son opposé), puis effectuez la multiplication avant l’addition.',
          solution: '1. **Parenthèses d’abord** : $' + b + ' - (' + c + ') = ' + b + ' + (' + (-c) + ') = ' + inner + '$.\n2. **Multiplication ensuite** : $' + a + ' \\times (' + inner + ') = ' + prod + '$ *(règle des signes)*.\n3. **Addition finale** : $E = ' + prod + ' + (' + d + ') = ' + res + '$.'
        };
      }
    },
    {
      id: 'identites_3e',
      level: '3e–2de',
      group: 'Collège / 2de',
      title: 'Identités remarquables, factorisation & équation produit nul',
      generate: function () {
        var a = pick([2, 3, 4, 5]);
        var b = randInt(1, 6);
        var c = pick([1, 2, 3, 4, 5]);
        // E(x) = (ax + b)^2 - c^2
        var r1 = simpFrac(c - b, a);
        var r2 = simpFrac(-c - b, a);
        return {
          title: 'Développement, factorisation de a² − b² et résolution',
          level: '3e–2de',
          statement: 'On considère l’expression $E(x) = (' + a + 'x + ' + b + ')^2 - ' + (c * c) + '$.\n\n1. Développer et réduire $E(x)$.\n2. Factoriser $E(x)$ à l’aide d’une identité remarquable.\n3. Résoudre l’équation $E(x) = 0$.',
          hint: 'Pour développer, utilisez $(A+B)^2 = A^2 + 2AB + B^2$. Pour factoriser, reconnaissez $A^2 - B^2 = (A - B)(A + B)$ avec $B = ' + c + '$.',
          solution: '1. **Développement** :\n$$E(x) = (' + a + 'x)^2 + 2 \\times ' + a + 'x \\times ' + b + ' + ' + b + '^2 - ' + (c * c) + ' = ' + (a * a) + 'x^2 + ' + (2 * a * b) + 'x + ' + (b * b - c * c) + '$$\n\n2. **Factorisation** (identité $A^2 - B^2 = (A-B)(A+B)$ avec $A = ' + a + 'x + ' + b + '$ et $B = ' + c + '$) :\n$$E(x) = (' + a + 'x + ' + b + ' - ' + c + ')(' + a + 'x + ' + b + ' + ' + c + ') = (' + a + 'x ' + ((b - c) >= 0 ? '+ ' + (b - c) : '- ' + Math.abs(b - c)) + ')(' + a + 'x + ' + (b + c) + ')$$\n\n3. **Équation produit nul** : un produit de facteurs est nul si et seulement si l’un au moins des facteurs est nul :\n- $' + a + 'x ' + ((b - c) >= 0 ? '+ ' + (b - c) : '- ' + Math.abs(b - c)) + ' = 0 \\iff x = ' + fracTex(r1[0], r1[1]) + '$\n- $' + a + 'x + ' + (b + c) + ' = 0 \\iff x = ' + fracTex(r2[0], r2[1]) + '$\n\nAinsi, $\\mathcal{S} = \\left\\{' + fracTex(r2[0], r2[1]) + ' ; ' + fracTex(r1[0], r1[1]) + '\\right\\}$.'
        };
      }
    },
    {
      id: 'trigo_3e',
      level: '3e',
      group: 'Collège',
      title: 'Trigonométrie dans le triangle rectangle (cos, sin, tan)',
      generate: function () {
        var angle = pick([25, 30, 35, 40, 48, 55, 62]);
        var hyp = randInt(6, 15);
        var rad = (angle * Math.PI) / 180;
        var adj = hyp * Math.cos(rad);
        var opp = hyp * Math.sin(rad);
        return {
          title: 'Calcul de longueurs par trigonométrie (Rédaction Brevet)',
          level: '3e',
          statement: 'Soit $RST$ un triangle rectangle en $R$ tel que l’hypoténuse $ST = ' + hyp + '\\,\\text{cm}$ et $\\widehat{RST} = ' + angle + '^\\circ$.\n\nCalculer les longueurs $RS$ et $RT$, arrondies au millimètre ($0,1\\,\\text{cm}$).',
          hint: 'Par rapport à l’angle $\\widehat{RST}$, $[RS]$ est le côté **adjacent** (utilisez le cosinus) et $[RT]$ est le côté **opposé** (utilisez le sinus). Vérifiez que la calculatrice est en mode **degrés**.',
          solution: 'Dans le triangle $RST$ **rectangle en $R$** :\n\n1. **Calcul de $RS$ (côté adjacent)** :\n$$\\cos(\\widehat{RST}) = \\frac{RS}{ST} \\implies \\cos(' + angle + '^\\circ) = \\frac{RS}{' + hyp + '}$$\n$$RS = ' + hyp + ' \\times \\cos(' + angle + '^\\circ) \\approx ' + adj.toFixed(1).replace('.', ',') + '\\,\\text{cm}$$\n\n2. **Calcul de $RT$ (côté opposé)** :\n$$\\sin(\\widehat{RST}) = \\frac{RT}{ST} \\implies \\sin(' + angle + '^\\circ) = \\frac{RT}{' + hyp + '}$$\n$$RT = ' + hyp + ' \\times \\sin(' + angle + '^\\circ) \\approx ' + opp.toFixed(1).replace('.', ',') + '\\,\\text{cm}$$\n*(Vérification : $RS^2 + RT^2 \\approx ' + (adj * adj + opp * opp).toFixed(1) + ' = ' + (hyp * hyp) + ' = ST^2$.)*'
        };
      }
    },
    {
      id: 'limites_tle',
      level: 'Tle Spé',
      group: 'Lycée',
      title: 'Limites de fonctions & levée de formes indéterminées',
      generate: function () {
        var variant = pick(['rationnelle', 'croissance_exp', 'croissance_ln']);
        if (variant === 'rationnelle') {
          var a = randNonZero(2, 6), b = randNonZero(-5, 5), c = randInt(-4, 4);
          var d = randNonZero(1, 5), e = randInt(-4, 4);
          var lim = simpFrac(a, d);
          return {
            title: 'Limite en +∞ d’une fonction rationnelle (F.I. ∞/∞)',
            level: 'Tle Spé',
            statement: 'Déterminer la limite suivante en justifiant rigoureusement la levée de l’indétermination :\n$$\\lim_{x \\to +\\infty} \\frac{' + a + 'x^2 ' + signedTerm(b, 'x', false) + signedTerm(c, '', false) + '}{' + d + 'x^2 ' + signedTerm(e, '', false) + '}$$',
            hint: 'Factorisez le numérateur et le dénominateur par le terme de plus haut degré ($x^2$), puis simplifiez pour $x \\neq 0$.',
            solution: 'C’est une forme indéterminée du type « $\\frac{\\infty}{\\infty}$ ». Pour tout $x > 0$, factorisons numérateur et dénominateur par $x^2$ :\n$$\\frac{' + a + 'x^2 ' + signedTerm(b, 'x', false) + signedTerm(c, '', false) + '}{' + d + 'x^2 ' + signedTerm(e, '', false) + '} = \\frac{x^2\\left(' + a + ' + \\frac{' + b + '}{x} + \\frac{' + c + '}{x^2}\\right)}{x^2\\left(' + d + ' + \\frac{' + e + '}{x^2}\\right)} = \\frac{' + a + ' + \\frac{' + b + '}{x} + \\frac{' + c + '}{x^2}}{' + d + ' + \\frac{' + e + '}{x^2}}$$\nOr $\\lim_{x \\to +\\infty} \\frac{1}{x} = 0$ et $\\lim_{x \\to +\\infty} \\frac{1}{x^2} = 0$. Par somme et quotient de limites :\n$$\\lim_{x \\to +\\infty} f(x) = ' + fracTex(lim[0], lim[1]) + '$$'
          };
        } else if (variant === 'croissance_exp') {
          var k = pick([2, 3, 4, 5]);
          var n = pick([2, 3]);
          return {
            title: 'Levée de forme indéterminée par croissances comparées (exp)',
            level: 'Tle Spé',
            statement: 'Déterminer la limite suivante :\n$$\\lim_{x \\to +\\infty} \\left(\\mathrm{e}^x - ' + k + 'x^{' + n + '}\\right)$$',
            hint: 'Il s’agit d’une forme indéterminée « $+\\infty - \\infty$ ». Factorisez par le terme dominant $x^{' + n + '}$ (ou par $\\mathrm{e}^x$) afin de faire apparaître le quotient de croissance comparée $\\frac{\\mathrm{e}^x}{x^{' + n + '}}$.',
            solution: 'C’est une forme indéterminée du type « $+\\infty - \\infty$ ». Pour tout $x > 0$, factorisons par $x^{' + n + '}$ :\n$$\\mathrm{e}^x - ' + k + 'x^{' + n + '} = x^{' + n + '}\\left(\\frac{\\mathrm{e}^x}{x^{' + n + '}} - ' + k + '\\right)$$\nOr, par **croissance comparée**, $\\lim_{x \\to +\\infty} \\frac{\\mathrm{e}^x}{x^{' + n + '}} = +\\infty$, donc $\\lim_{x \\to +\\infty} \\left(\\frac{\\mathrm{e}^x}{x^{' + n + '}} - ' + k + '\\right) = +\\infty$.\nDe plus, $\\lim_{x \\to +\\infty} x^{' + n + '} = +\\infty$. Par produit de limites :\n$$\\lim_{x \\to +\\infty} \\left(\\mathrm{e}^x - ' + k + 'x^{' + n + '}\\right) = +\\infty$$'
          };
        } else {
          var m = pick([2, 3, 4, 5]);
          return {
            title: 'Levée de forme indéterminée par croissances comparées (ln)',
            level: 'Tle Spé',
            statement: 'Déterminer la limite suivante :\n$$\\lim_{x \\to +\\infty} \\left(' + m + 'x - \\ln(x)\\right)$$',
            hint: 'Factorisez par le terme dominant $x$ afin de faire apparaître $\\frac{\\ln(x)}{x}$, dont la limite en $+\\infty$ vaut $0$.',
            solution: 'C’est une forme indéterminée « $+\\infty - \\infty$ ». Pour tout $x > 0$, factorisons par $x$ :\n$$' + m + 'x - \\ln(x) = x\\left(' + m + ' - \\frac{\\ln(x)}{x}\\right)$$\nPar **croissance comparée**, $\\lim_{x \\to +\\infty} \\frac{\\ln(x)}{x} = 0$, donc $\\lim_{x \\to +\\infty} \\left(' + m + ' - \\frac{\\ln(x)}{x}\\right) = ' + m + ' > 0$.\nComme $\\lim_{x \\to +\\infty} x = +\\infty$, par produit :\n$$\\lim_{x \\to +\\infty} \\left(' + m + 'x - \\ln(x)\\right) = +\\infty$$'
          };
        }
      }
    },
    {
      id: 'congruences_exp',
      level: 'Tle Expertes',
      group: 'Maths Expertes',
      title: 'Congruences & reste d’une grande puissance (Fermat)',
      generate: function () {
        var p = pick([7, 11, 13]);
        var a = pick([2, 3, 5]);
        while (a % p === 0) a++;
        var exp = randInt(2025, 2099);
        var q = Math.floor(exp / (p - 1));
        var r = exp % (p - 1);
        var rem = 1;
        for (var i = 0; i < r; i++) rem = (rem * a) % p;
        return {
          title: 'Reste d’une grande puissance modulo un nombre premier',
          level: 'Tle Expertes',
          statement: 'Déterminer le reste de la division euclidienne de $' + a + '^{' + exp + '}$ par $' + p + '$.',
          hint: 'Remarquez que $' + p + '$ est premier et ne divise pas $' + a + '$ : utilisez le **petit théorème de Fermat** ($' + a + '^{' + (p - 1) + '} \\equiv 1 \\pmod{' + p + '}$), puis effectuez la division euclidienne de $' + exp + '$ par $' + (p - 1) + '$.',
          solution: '1. **Petit théorème de Fermat** : $' + p + '$ est premier et $' + p + '$ ne divise pas $' + a + '$, donc :\n$$' + a + '^{' + (p - 1) + '} \\equiv 1 \\pmod{' + p + '}$$\n\n2. **Division euclidienne de l’exposant $' + exp + '$ par $' + (p - 1) + '$** :\n$$' + exp + ' = ' + (p - 1) + ' \\times ' + q + ' + ' + r + '$$\n\n3. **Réduction modulaire** :\n$$' + a + '^{' + exp + '} = \\left(' + a + '^{' + (p - 1) + '}\\right)^{' + q + '} \\times ' + a + '^{' + r + '} \\equiv 1^{' + q + '} \\times ' + a + '^{' + r + '} \\equiv ' + Math.pow(a, r) + ' \\equiv ' + rem + ' \\pmod{' + p + '}$$\nComme $0 \\le ' + rem + ' < ' + p + '$, le reste de la division euclidienne de $' + a + '^{' + exp + '}$ par $' + p + '$ est **$' + rem + '$**.'
        };
      }
    }
  ];

  window.THEOREME.generator = {
    catalog: GENERATORS,
    generateById: function (id) {
      var found = GENERATORS.find(function (g) { return g.id === id; }) || GENERATORS[0];
      var ex = found.generate();
      ex.generatorId = found.id;
      return ex;
    },
    generateSheet: function (ids, count) {
      var pool = ids && ids.length ? GENERATORS.filter(function (g) { return ids.indexOf(g.id) !== -1; }) : GENERATORS;
      var out = [];
      for (var i = 0; i < (count || 5); i++) {
        var g = pool[i % pool.length];
        var item = g.generate();
        item.generatorId = g.id;
        out.push(item);
      }
      return out;
    }
  };
})();
