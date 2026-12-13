(function () {
  window.THEOREME = window.THEOREME || {};

  /* ========================================================================
     BADGES & TROPHÉES COMMUNS
     ======================================================================== */
  var BADGE_CATALOG = [
    { id: 'first_win',   icon: '🏁', name: 'Première étape',    desc: 'Valider le niveau 1' },
    { id: 'perfect',     icon: '✨', name: 'Sans faute',        desc: 'Obtenir 3 étoiles sur un niveau' },
    { id: 'streak_5',    icon: '🔥', name: 'Série de 5',        desc: '5 bonnes réponses d’affilée' },
    { id: 'streak_10',   icon: '⚡', name: 'Inarrêtable',       desc: '10 bonnes réponses d’affilée' },
    { id: 'clutch',      icon: '💖', name: 'Rescapé héroïque',  desc: 'Réussir un niveau avec 1 seul cœur' },
    { id: 'boss_slayer', icon: '👑', name: 'Vainqueur du Boss', desc: 'Battre le Boss Final (Niveau 10)' },
    { id: 'survivor',    icon: '🚀', name: 'Survivant 10+',     desc: 'Enchaîner 10 réponses en Mode Survie' },
    { id: 'star_master', icon: '🌟', name: 'Collectionneur',    desc: 'Récolter au moins 20 étoiles' }
  ];

  /* ========================================================================
     SYNTHÉTISEUR AUDIO WEB AUDIO API (ZÉRO FICHIER EXTERNE, 100 % HORS-LIGNE)
     ======================================================================== */
  var audioCtx = null;

  function getAudioCtx() {
    if (!audioCtx && (window.AudioContext || window.webkitAudioContext)) {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      try { audioCtx.resume(); } catch (e) {}
    }
    return audioCtx;
  }

  function playTone(freq, duration, type, volume, delay) {
    try {
      var prefs = window.THEOREME.storage.getGamePrefs();
      if (!prefs.sound) return;
      var ctx = getAudioCtx();
      if (!ctx) return;
      var now = ctx.currentTime + (delay || 0);
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(volume || 0.08, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (e) {}
  }

  function sfxCorrect(streak) {
    var base = [523.25, 587.33, 659.25, 698.46, 783.99][Math.min(4, Math.max(0, (streak || 1) - 1))];
    playTone(base, 0.14, 'triangle', 0.09, 0);
    playTone(base * 1.25, 0.2, 'triangle', 0.09, 0.07);
  }

  function sfxWrong() {
    playTone(230, 0.16, 'sawtooth', 0.045, 0);
    playTone(185, 0.22, 'sawtooth', 0.04, 0.09);
  }

  function sfxHeartRegen() {
    playTone(587.33, 0.12, 'sine', 0.08, 0);
    playTone(739.99, 0.12, 'sine', 0.08, 0.08);
    playTone(880.0, 0.22, 'sine', 0.09, 0.16);
  }

  function sfxVictory(isBoss) {
    var notes = isBoss
      ? [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5]
      : [523.25, 659.25, 783.99, 1046.5];
    notes.forEach(function (f, i) {
      playTone(f, 0.22, 'triangle', 0.09, i * 0.09);
    });
  }

  function sfxGameOver() {
    playTone(392.0, 0.18, 'triangle', 0.07, 0);
    playTone(349.23, 0.18, 'triangle', 0.07, 0.14);
    playTone(293.66, 0.3, 'triangle', 0.07, 0.28);
  }

  /* ========================================================================
     CONFETTIS CANVAS LÉGERS (VICTOIRE / BOSS)
     ======================================================================== */
  function launchConfetti(intense) {
    try {
      var canvas = document.createElement('canvas');
      canvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9999;';
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      document.body.appendChild(canvas);
      var ctx = canvas.getContext('2d');
      var colors = ['#1d4ed8', '#047857', '#d97706', '#dc2626', '#7c3aed', '#0ea5e9'];
      var count = intense ? 110 : 60;
      var parts = [];
      for (var i = 0; i < count; i++) {
        parts.push({
          x: Math.random() * canvas.width,
          y: -20 - Math.random() * 140,
          vx: (Math.random() - 0.5) * 5,
          vy: 2.5 + Math.random() * 4.5,
          size: 5 + Math.random() * 6,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.2,
          color: colors[i % colors.length]
        });
      }
      var frames = 0;
      var maxFrames = intense ? 130 : 95;
      function step() {
        frames++;
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        var alpha = frames > maxFrames - 25 ? Math.max(0, (maxFrames - frames) / 25) : 1;
        ctx.globalAlpha = alpha;
        parts.forEach(function (p) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.07;
          p.rot += p.vrot;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.6);
          ctx.restore();
        });
        if (frames < maxFrames) {
          window.requestAnimationFrame(step);
        } else if (canvas.parentNode) {
          canvas.parentNode.removeChild(canvas);
        }
      }
      window.requestAnimationFrame(step);
    } catch (e) {}
  }

  /* ========================================================================
     UTILITAIRES MATHÉMATIQUES & PARSEUR DE RÉPONSE DIRECTE
     ======================================================================== */
  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function gcd(a, b) {
    a = Math.abs(a); b = Math.abs(b);
    while (b) { var t = b; b = a % b; a = t; }
    return a || 1;
  }

  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i]; copy[i] = copy[j]; copy[j] = tmp;
    }
    return copy;
  }

  function normalizeTextAnswer(str) {
    return String(str || '')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '')
      .replace(/,/g, '.')
      .replace(/[−–—]/g, '-')
      .replace(/π/g, 'pi')
      .replace(/√/g, 'sqrt')
      .replace(/×/g, '*')
      .replace(/\*/g, '');
  }

  function parseNumericAnswer(str) {
    var s = String(str || '')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, '')
      .replace(/,/g, '.')
      .replace(/[−–—]/g, '-')
      .replace(/%$/, '');
    if (!s) return NaN;
    // Simple fraction a/b
    var frac = s.match(/^([+-]?\d+(?:\.\d+)?)\/([+-]?\d+(?:\.\d+)?)$/);
    if (frac) {
      var num = Number(frac[1]);
      var den = Number(frac[2]);
      if (den !== 0 && !Number.isNaN(num) && !Number.isNaN(den)) return num / den;
      return NaN;
    }
    if (/^[+-]?\d+(?:\.\d+)?$/.test(s)) {
      return Number(s);
    }
    return NaN;
  }

  function checkInputAnswer(raw, q) {
    var norm = normalizeTextAnswer(raw);
    if (!norm) return false;
    var accepted = Array.isArray(q.accept) ? q.accept : [];
    for (var i = 0; i < accepted.length; i++) {
      if (normalizeTextAnswer(accepted[i]) === norm) return true;
    }
    if (typeof q.numericValue === 'number' && !Number.isNaN(q.numericValue)) {
      var parsed = parseNumericAnswer(raw);
      if (!Number.isNaN(parsed) && Math.abs(parsed - q.numericValue) <= 1e-4) {
        return true;
      }
    }
    return false;
  }

  /* ========================================================================
     GÉNÉRATEUR INFINI DE QUESTIONS RAPIDES (POUR LE MODE SURVIE)
     ======================================================================== */
  var dynCounter = 0;

  function generateSurvivalQuestion(exam) {
    dynCounter++;
    var id = 'dyn-' + exam + '-' + dynCounter + '-' + Date.now();
    if (exam === 'brevet') {
      var kind = randInt(1, 6);
      if (kind === 1) {
        var a = randInt(2, 9), b = randInt(2, 6), c = randInt(2, 9), d = randInt(1, 5);
        var val = a + b * (c - d);
        var wrong1 = (a + b) * (c - d);
        var wrong2 = a + b * c - d;
        var wrong3 = val + (Math.random() < 0.5 ? 2 : -2);
        var opts = Array.from(new Set([val, wrong1, wrong2, wrong3]));
        while (opts.length < 4) opts.push(val + opts.length * 3);
        return {
          id: id, type: 'mcq', tag: 'Calcul rapide', chapterId: '5e-1',
          prompt: 'Calcule : $' + a + ' + ' + b + ' \\times (' + c + ' - ' + d + ')$',
          choices: opts.map(function (n) { return '$' + n + '$'; }),
          answerIndex: 0,
          hint: 'Calcule d’abord la parenthèse, puis la multiplication.',
          explanation: '$(' + c + ' - ' + d + ') = ' + (c - d) + '$, puis $' + b + ' \\times ' + (c - d) + ' = ' + (b * (c - d)) + '$, et enfin $' + a + ' + ' + (b * (c - d)) + ' = ' + val + '$.'
        };
      }
      if (kind === 2) {
        var k = randInt(1, 4);
        var triplets = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10]];
        var tr = triplets[randInt(0, triplets.length - 1)];
        var ab = tr[0] * k, ac = tr[1] * k, bc = tr[2] * k;
        return {
          id: id, type: 'input', tag: 'Pythagore', chapterId: '4e-4',
          prompt: 'Dans un triangle $ABC$ rectangle en $A$, on a $AB = ' + ab + '\\text{ cm}$ et $AC = ' + ac + '\\text{ cm}$. Quelle est la longueur de l’hypoténuse $BC$ (en cm) ?',
          placeholder: 'Longueur en cm (nombre entier)',
          answerDisplay: '$' + bc + '\\text{ cm}$',
          accept: [String(bc)],
          numericValue: bc,
          hint: 'Utilise le théorème de Pythagore : $BC^2 = AB^2 + AC^2$.',
          explanation: '$BC^2 = ' + ab + '^2 + ' + ac + '^2 = ' + (ab * ab) + ' + ' + (ac * ac) + ' = ' + (bc * bc) + '$, donc $BC = \\sqrt{' + (bc * bc) + '} = ' + bc + '\\text{ cm}$.'
        };
      }
      if (kind === 3) {
        var pct = [10, 20, 25, 30, 40, 50][randInt(0, 5)];
        var base = randInt(2, 12) * 10;
        var isUp = Math.random() < 0.5;
        var res = isUp ? base * (100 + pct) / 100 : base * (100 - pct) / 100;
        return {
          id: id, type: 'input', tag: 'Pourcentages', chapterId: '3e-4',
          prompt: 'Un article coûte $' + base + '\\text{ €}$. Il subit une ' + (isUp ? 'hausse' : 'réduction') + ' de $' + pct + '\\,\\%$. Quel est son nouveau prix (en €) ?',
          placeholder: 'Nouveau prix en €',
          answerDisplay: '$' + res + '\\text{ €}$',
          accept: [String(res)],
          numericValue: res,
          hint: 'Multiplie le prix initial par le coefficient multiplicateur $' + (isUp ? (1 + pct / 100).toFixed(2) : (1 - pct / 100).toFixed(2)).replace('.', '{,}') + '$.',
          explanation: (isUp ? 'Hausse' : 'Baisse') + ' de $' + pct + '\\,\\%$ : $' + base + ' \\times ' + (isUp ? (100 + pct) / 100 : (100 - pct) / 100).toString().replace('.', '{,}') + ' = ' + res + '\\text{ €}$.'
        };
      }
      if (kind === 4) {
        var sol = randInt(-6, 8);
        var coef = randInt(2, 7);
        var bVal = randInt(-9, 9);
        var rhs = coef * sol + bVal;
        var bSign = bVal >= 0 ? ' + ' + bVal : ' - ' + Math.abs(bVal);
        return {
          id: id, type: 'input', tag: 'Équation', chapterId: '3e-2',
          prompt: 'Résous l’équation : $' + coef + 'x' + bSign + ' = ' + rhs + '$. Quelle est la valeur de $x$ ?',
          placeholder: 'Valeur de x (entier relatif)',
          answerDisplay: '$x = ' + sol + '$',
          accept: [String(sol)],
          numericValue: sol,
          hint: 'Isole d’abord $' + coef + 'x$, puis divise par $' + coef + '$.',
          explanation: '$' + coef + 'x = ' + rhs + (bVal >= 0 ? ' - ' + bVal : ' + ' + Math.abs(bVal)) + ' = ' + (coef * sol) + '$, donc $x = \\dfrac{' + (coef * sol) + '}{' + coef + '} = ' + sol + '$.'
        };
      }
      if (kind === 5) {
        var m = randInt(-5, 6) || 2;
        var p = randInt(-7, 7);
        var x0 = randInt(-4, 5);
        var img = m * x0 + p;
        var pSign = p >= 0 ? ' + ' + p : ' - ' + Math.abs(p);
        return {
          id: id, type: 'input', tag: 'Fonction affine', chapterId: '3e-3',
          prompt: 'Soit $f(x) = ' + m + 'x' + pSign + '$. Quelle est l’image de $' + x0 + '$ par $f$ ?',
          placeholder: 'Ta réponse (entier relatif)',
          answerDisplay: '$f(' + x0 + ') = ' + img + '$',
          accept: [String(img)],
          numericValue: img,
          hint: 'Remplace simplement $x$ par $' + x0 + '$ dans l’expression de $f(x)$.',
          explanation: '$f(' + x0 + ') = ' + m + ' \\times (' + x0 + ')' + pSign + ' = ' + (m * x0) + pSign + ' = ' + img + '$.'
        };
      }
      // kind 6: PGCD
      var g = [6, 8, 9, 12, 14, 15, 18][randInt(0, 6)];
      var u = randInt(2, 5), v = randInt(2, 6);
      while (gcd(u, v) !== 1) v++;
      var n1 = g * u, n2 = g * v;
      return {
        id: id, type: 'input', tag: 'Arithmétique', chapterId: '3e-1',
        prompt: 'Quel est le plus grand diviseur commun (PGCD) de $' + n1 + '$ et $' + n2 + '$ ?',
        placeholder: 'Entier positif',
        answerDisplay: '$' + g + '$',
        accept: [String(g)],
        numericValue: g,
        hint: 'Cherche le plus grand entier qui divise à la fois $' + n1 + '$ et $' + n2 + '$.',
        explanation: '$' + n1 + ' = ' + g + ' \\times ' + u + '$ et $' + n2 + ' = ' + g + ' \\times ' + v + '$ avec $' + u + '$ et $' + v + '$ premiers entre eux : le PGCD vaut donc $' + g + '$.'
      };
    }

    // BAC dynamic questions
    var bk = randInt(1, 5);
    if (bk === 1) {
      var a1 = randInt(2, 6), n1b = randInt(2, 4), b1 = randInt(-5, 6);
      var x1 = randInt(1, 2);
      var derivAt = a1 * n1b * Math.pow(x1, n1b - 1) + b1;
      var bStr = b1 >= 0 ? ' + ' + b1 + 'x' : ' - ' + Math.abs(b1) + 'x';
      return {
        id: id, type: 'input', tag: 'Dérivation', chapterId: 'tle-5',
        prompt: 'Soit $f(x) = ' + a1 + 'x^{' + n1b + '}' + bStr + ' + 7$. Calcule le nombre dérivé $f\'(' + x1 + ')$.',
        placeholder: 'Nombre entier relatif',
        answerDisplay: '$f\'(' + x1 + ') = ' + derivAt + '$',
        accept: [String(derivAt)],
        numericValue: derivAt,
        hint: 'Dérive terme à terme avec $(x^n)\' = n x^{n-1}$, puis remplace $x$ par $' + x1 + '$.',
        explanation: '$f\'(x) = ' + (a1 * n1b) + 'x^{' + (n1b - 1) + '}' + (b1 >= 0 ? ' + ' + b1 : ' - ' + Math.abs(b1)) + '$, donc $f\'(' + x1 + ') = ' + derivAt + '$.'
      };
    }
    if (bk === 2) {
      var ux = randInt(-3, 4), uy = randInt(-3, 4), uz = randInt(-3, 4);
      var vx = randInt(-3, 4), vy = randInt(-3, 4), vz = randInt(-3, 4);
      var dot = ux * vx + uy * vy + uz * vz;
      return {
        id: id, type: 'input', tag: 'Espace 3D', chapterId: 'tle-11',
        prompt: 'Dans un repère orthonormé, calcule le produit scalaire $\\vec{u} \\cdot \\vec{v}$ pour $\\vec{u}(' + ux + '\\,;\\,' + uy + '\\,;\\,' + uz + ')$ et $\\vec{v}(' + vx + '\\,;\\,' + vy + '\\,;\\,' + vz + ')$.',
        placeholder: 'Nombre entier relatif',
        answerDisplay: '$' + dot + '$',
        accept: [String(dot)],
        numericValue: dot,
        hint: 'Calcule $x_u x_v + y_u y_v + z_u z_v$.',
        explanation: '$\\vec{u}\\cdot\\vec{v} = (' + ux + ')(' + vx + ') + (' + uy + ')(' + vy + ') + (' + uz + ')(' + vz + ') = ' + (ux * vx) + ' + (' + (uy * vy) + ') + (' + (uz * vz) + ') = ' + dot + '$.'
      };
    }
    if (bk === 3) {
      var a2 = randInt(1, 5), b2 = randInt(1, 6);
      return {
        id: id, type: 'mcq', tag: 'Équa. diff.', chapterId: 'tle-8',
        prompt: 'Quelles sont toutes les solutions sur $\\mathbb{R}$ de l’équation différentielle $y\' = ' + a2 + 'y + ' + (a2 * b2) + '$ ?',
        choices: [
          '$y(x) = C\\mathrm{e}^{' + a2 + 'x} - ' + b2 + '$ ($C \\in \\mathbb{R}$)',
          '$y(x) = C\\mathrm{e}^{' + a2 + 'x} + ' + b2 + '$ ($C \\in \\mathbb{R}$)',
          '$y(x) = C\\mathrm{e}^{-' + a2 + 'x} - ' + b2 + '$ ($C \\in \\mathbb{R}$)',
          '$y(x) = C\\mathrm{e}^{' + a2 + 'x} - ' + (a2 * b2) + '$ ($C \\in \\mathbb{R}$)'
        ],
        answerIndex: 0,
        hint: 'Pour $y\' = ay + b$, la solution particulière constante vaut $-\\dfrac{b}{a}$.',
        explanation: 'Ici $a = ' + a2 + '$ et $b = ' + (a2 * b2) + '$, donc $-\\dfrac{b}{a} = -' + b2 + '$. Les solutions sont $y(x) = C\\mathrm{e}^{' + a2 + 'x} - ' + b2 + '$.'
      };
    }
    if (bk === 4) {
      var re = [3, 4, 5, 6, 8][randInt(0, 4)];
      var imMap = { 3: 4, 4: 3, 5: 12, 6: 8, 8: 6 };
      var im = imMap[re];
      var mod = Math.round(Math.sqrt(re * re + im * im));
      var sign = Math.random() < 0.5 ? '+' : '-';
      return {
        id: id, type: 'input', tag: 'Complexes', chapterId: 'exp-1',
        prompt: 'Quel est le module $|z|$ du nombre complexe $z = ' + re + ' ' + sign + ' ' + im + '\\mathrm{i}$ ?',
        placeholder: 'Entier positif',
        answerDisplay: '$|z| = ' + mod + '$',
        accept: [String(mod)],
        numericValue: mod,
        hint: 'Calcule $|z| = \\sqrt{a^2 + b^2}$ sans jamais mettre $\\mathrm{i}^2$ dans la racine !',
        explanation: '$|z| = \\sqrt{' + re + '^2 + (' + (sign === '-' ? '-' : '') + im + ')^2} = \\sqrt{' + (re * re) + ' + ' + (im * im) + '} = \\sqrt{' + (mod * mod) + '} = ' + mod + '$.'
      };
    }
    // bk === 5: Integral of x^n
    var pwr = randInt(1, 3);
    var coefI = pwr + 1;
    var upper = randInt(1, 3);
    var valI = Math.pow(upper, pwr + 1);
    return {
      id: id, type: 'input', tag: 'Intégrale', chapterId: 'tle-9',
      prompt: 'Calcule la valeur exacte de l’intégrale $\\displaystyle \\int_0^{' + upper + '} ' + coefI + 'x' + (pwr > 1 ? '^' + pwr : '') + '\\,\\mathrm{d}x$.',
      placeholder: 'Valeur exacte (entier)',
      answerDisplay: '$' + valI + '$',
      accept: [String(valI)],
      numericValue: valI,
      hint: 'Une primitive de $' + coefI + 'x' + (pwr > 1 ? '^' + pwr : '') + '$ est $x^{' + (pwr + 1) + '}$.',
      explanation: '$\\left[x^{' + (pwr + 1) + '}\\right]_0^{' + upper + '} = ' + upper + '^{' + (pwr + 1) + '} - 0 = ' + valI + '$.'
    };
  }

  /* ========================================================================
     ÉTAT DE SESSION DE JEU EN COURS
     ======================================================================== */
  var gState = {
    exam: null,            // 'brevet' | 'bac'
    screen: 'map',         // 'map' | 'play' | 'result'
    difficultyMode: 'standard', // 'chill' (5 hearts) | 'standard' (3 hearts) | 'sudden' (1 heart)
    mode: 'campaign',      // 'campaign' | 'survival' | 'mistakes'
    levelObj: null,
    questions: [],
    qIndex: 0,
    currentPrepared: null,
    lives: 3,
    maxLives: 3,
    streak: 0,
    maxStreak: 0,
    correctCount: 0,
    xpSession: 0,
    jokers: { fifty: true, hint: true, shield: true },
    eliminatedIndices: [],
    hintShown: false,
    shieldActive: false,
    answered: false,
    lastCorrect: false,
    lastHeartRegen: false,
    lastShieldSaved: false,
    lastChosenIndex: null,
    lastUserInput: '',
    sessionMistakes: [],
    newBadges: [],
    won: false,
    starsEarned: 0,
    timerSec: 0,
    timerMax: 25,
    timerHandle: null,
    keyHandler: null,
    containerEl: null,
    resetConfirming: false
  };

  function M() { return window.THEOREME.math; }
  function S() { return window.THEOREME.storage; }
  function getGameConfig(exam) {
    return (window.THEOREME_DATA && window.THEOREME_DATA.games && window.THEOREME_DATA.games[exam]) || null;
  }

  function scrollToGameTop() {
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      try {
        window.scrollTo({ top: 0, behavior: 'instant' });
      } catch (e) {
        window.scrollTo(0, 0);
      }
    }
  }

  function truncateTitle(str, max) {
    var s = String(str || '');
    if (s.length <= max) return s;
    var cut = s.slice(0, max);
    var sp = cut.lastIndexOf(' ');
    if (sp > max * 0.6) cut = cut.slice(0, sp);
    return cut.replace(/[,\s—–:-]+$/, '') + '…';
  }

  function findChapter(chapterId) {
    var list = (window.THEOREME_DATA && window.THEOREME_DATA.courses) || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === chapterId) return list[i];
    }
    return null;
  }

  function findQuestionById(exam, qid) {
    var cfg = getGameConfig(exam);
    if (!cfg) return null;
    for (var i = 0; i < cfg.levels.length; i++) {
      var qs = cfg.levels[i].questions || [];
      for (var j = 0; j < qs.length; j++) {
        if (qs[j].id === qid) return qs[j];
      }
    }
    return null;
  }

  function getRank(cfg, xp) {
    var ranks = cfg.ranks || [];
    var current = ranks[0] || { name: 'Candidat', icon: '🎯', minXp: 0 };
    var next = null;
    for (var i = 0; i < ranks.length; i++) {
      if (xp >= ranks[i].minXp) {
        current = ranks[i];
        next = ranks[i + 1] || null;
      }
    }
    return { current: current, next: next };
  }

  function stopSurvivalTimer() {
    if (gState.timerHandle) {
      clearInterval(gState.timerHandle);
      gState.timerHandle = null;
    }
  }

  function removeKeyHandler() {
    if (gState.keyHandler) {
      document.removeEventListener('keydown', gState.keyHandler);
      gState.keyHandler = null;
    }
  }

  function cleanup() {
    stopSurvivalTimer();
    removeKeyHandler();
  }

  function prepareQuestion(q) {
    if (!q) return null;
    if (q.type === 'mcq') {
      var items = (q.choices || []).map(function (txt, idx) {
        return { text: txt, isCorrect: idx === q.answerIndex };
      });
      var shuffled = shuffle(items);
      return {
        raw: q,
        choices: shuffled
      };
    }
    return { raw: q, choices: [] };
  }

  function getInitialLives() {
    if (gState.mode === 'mistakes') return 5;
    if (gState.mode === 'survival') return 3;
    if (gState.difficultyMode === 'chill') return 5;
    if (gState.difficultyMode === 'sudden') return 1;
    return 3;
  }

  function startCampaignLevel(exam, levelId) {
    var cfg = getGameConfig(exam);
    if (!cfg) return;
    var lvl = cfg.levels.find(function (l) { return l.id === levelId; });
    if (!lvl) return;
    cleanup();
    gState.exam = exam;
    gState.mode = 'campaign';
    gState.screen = 'play';
    gState.levelObj = lvl;
    gState.questions = shuffle(lvl.questions || []);
    gState.qIndex = 0;
    gState.maxLives = getInitialLives();
    gState.lives = gState.maxLives;
    gState.streak = 0;
    gState.maxStreak = 0;
    gState.correctCount = 0;
    gState.xpSession = 0;
    gState.jokers = { fifty: true, hint: true, shield: true };
    gState.sessionMistakes = [];
    gState.newBadges = [];
    gState.won = false;
    gState.starsEarned = 0;
    gState.resetConfirming = false;
    loadCurrentQuestion();
    rerender();
    scrollToGameTop();
  }

  function startSurvivalMode(exam) {
    var cfg = getGameConfig(exam);
    if (!cfg) return;
    cleanup();
    var allBank = [];
    cfg.levels.forEach(function (l) {
      (l.questions || []).forEach(function (q) { allBank.push(q); });
    });
    gState.exam = exam;
    gState.mode = 'survival';
    gState.screen = 'play';
    gState.levelObj = {
      id: 'survival',
      number: 0,
      title: 'Mode Survie Infini',
      theme: 'Contre-la-montre · Tout le programme',
      icon: '⚡',
      isBoss: false
    };
    gState.questions = shuffle(allBank);
    gState.qIndex = 0;
    gState.maxLives = 3;
    gState.lives = 3;
    gState.streak = 0;
    gState.maxStreak = 0;
    gState.correctCount = 0;
    gState.xpSession = 0;
    gState.jokers = { fifty: true, hint: true, shield: true };
    gState.sessionMistakes = [];
    gState.newBadges = [];
    gState.won = false;
    gState.starsEarned = 0;
    gState.resetConfirming = false;
    gState.timerMax = cfg.survivalTimeSec || 25;
    loadCurrentQuestion();
    rerender();
    scrollToGameTop();
  }

  function startMistakesMode(exam) {
    var exState = S().getGameExamState(exam);
    var list = (exState.mistakes || []).map(function (qid) {
      return findQuestionById(exam, qid);
    }).filter(Boolean);
    if (!list.length) return;
    cleanup();
    gState.exam = exam;
    gState.mode = 'mistakes';
    gState.screen = 'play';
    gState.levelObj = {
      id: 'mistakes',
      number: 0,
      title: 'Carnet d’Erreurs',
      theme: 'Transforme tes pièges en points forts',
      icon: '🎯',
      isBoss: false
    };
    gState.questions = shuffle(list);
    gState.qIndex = 0;
    gState.maxLives = 5;
    gState.lives = 5;
    gState.streak = 0;
    gState.maxStreak = 0;
    gState.correctCount = 0;
    gState.xpSession = 0;
    gState.jokers = { fifty: true, hint: true, shield: true };
    gState.sessionMistakes = [];
    gState.newBadges = [];
    gState.won = false;
    gState.starsEarned = 0;
    gState.resetConfirming = false;
    loadCurrentQuestion();
    rerender();
    scrollToGameTop();
  }

  function loadCurrentQuestion() {
    stopSurvivalTimer();
    if (gState.mode === 'survival') {
      // Alternate bank questions with dynamic procedural questions once bank gets low, or mix 30% dynamic after q 5
      var q;
      if (gState.qIndex >= gState.questions.length || (gState.qIndex > 4 && gState.qIndex % 3 === 2)) {
        q = generateSurvivalQuestion(gState.exam);
      } else {
        q = gState.questions[gState.qIndex];
      }
      gState.currentPrepared = prepareQuestion(q);
    } else {
      gState.currentPrepared = prepareQuestion(gState.questions[gState.qIndex]);
    }
    gState.eliminatedIndices = [];
    gState.hintShown = false;
    gState.shieldActive = false;
    gState.answered = false;
    gState.lastCorrect = false;
    gState.lastHeartRegen = false;
    gState.lastShieldSaved = false;
    gState.lastChosenIndex = null;
    gState.lastUserInput = '';

    if (gState.mode === 'survival') {
      gState.timerSec = gState.timerMax;
      gState.timerHandle = setInterval(function () {
        if (gState.answered || gState.screen !== 'play') return;
        gState.timerSec = Math.max(0, gState.timerSec - 1);
        var lbl = document.getElementById('game-timer-val');
        var bar = document.getElementById('game-timer-fill');
        if (lbl) lbl.textContent = gState.timerSec + 's';
        if (bar) bar.style.width = ((gState.timerSec / gState.timerMax) * 100) + '%';
        if (gState.timerSec <= 0) {
          stopSurvivalTimer();
          handleAnswer(false, null, '(Temps écoulé)');
        }
      }, 1000);
    }
  }

  function handleAnswer(isCorrect, chosenIdx, userInput) {
    if (gState.answered) return;
    stopSurvivalTimer();
    var q = gState.currentPrepared.raw;
    gState.answered = true;
    gState.answeredAt = Date.now();
    gState.lastCorrect = isCorrect;
    gState.lastChosenIndex = chosenIdx;
    gState.lastUserInput = userInput || '';
    gState.lastHeartRegen = false;
    gState.lastShieldSaved = false;

    var xpMult = gState.difficultyMode === 'sudden' ? 2 : (gState.difficultyMode === 'chill' ? 0.8 : 1);

    if (isCorrect) {
      gState.correctCount++;
      gState.streak++;
      if (gState.streak > gState.maxStreak) gState.maxStreak = gState.streak;
      var gained = Math.round((25 + Math.min(25, (gState.streak - 1) * 5)) * xpMult);
      gState.xpSession += gained;

      // Remove from mistake notebook if present!
      S().removeMistake(gState.exam, q.id);

      // Every 4 in a row regenerates +1 heart if missing!
      if (gState.streak > 0 && gState.streak % 4 === 0 && gState.lives < gState.maxLives) {
        gState.lives++;
        gState.lastHeartRegen = true;
        sfxHeartRegen();
      } else {
        sfxCorrect(gState.streak);
      }

      // Live streak badges
      if (gState.streak >= 5 && S().awardBadge(gState.exam, 'streak_5')) gState.newBadges.push('streak_5');
      if (gState.streak >= 10 && S().awardBadge(gState.exam, 'streak_10')) gState.newBadges.push('streak_10');
      if (gState.mode === 'survival' && gState.correctCount >= 10 && S().awardBadge(gState.exam, 'survivor')) {
        gState.newBadges.push('survivor');
      }
    } else {
      gState.streak = 0;
      gState.sessionMistakes.push(q);
      S().addMistake(gState.exam, q.id);
      if (gState.shieldActive) {
        gState.lastShieldSaved = true;
        gState.shieldActive = false;
        playTone(440, 0.14, 'sine', 0.08, 0);
      } else {
        gState.lives = Math.max(0, gState.lives - 1);
        sfxWrong();
      }
    }
    rerender();
  }

  function advanceQuestion() {
    if (gState.lives <= 0) {
      finishSession(false);
      return;
    }
    if (gState.mode === 'survival') {
      gState.qIndex++;
      loadCurrentQuestion();
      rerender();
      scrollToGameTop();
      return;
    }
    if (gState.qIndex + 1 >= gState.questions.length) {
      finishSession(true);
      return;
    }
    gState.qIndex++;
    loadCurrentQuestion();
    rerender();
    scrollToGameTop();
  }

  function finishSession(won) {
    stopSurvivalTimer();
    gState.screen = 'result';
    gState.won = won;

    if (gState.mode === 'campaign' && won) {
      var mistakesMade = gState.sessionMistakes.length;
      var stars = mistakesMade === 0 ? 3 : (mistakesMade === 1 ? 2 : 1);
      gState.starsEarned = stars;
      var bonusXp = stars * 30 + (gState.levelObj.isBoss ? 150 : 0);
      gState.xpSession += bonusXp;
      var updated = S().recordLevelWin(
        gState.exam,
        gState.levelObj.id,
        gState.levelObj.number,
        stars,
        gState.xpSession,
        gState.maxStreak
      );

      if (gState.levelObj.number === 1 && S().awardBadge(gState.exam, 'first_win')) gState.newBadges.push('first_win');
      if (mistakesMade === 0 && S().awardBadge(gState.exam, 'perfect')) gState.newBadges.push('perfect');
      if (gState.lives === 1 && gState.maxLives >= 3 && S().awardBadge(gState.exam, 'clutch')) gState.newBadges.push('clutch');
      if (gState.levelObj.isBoss && S().awardBadge(gState.exam, 'boss_slayer')) gState.newBadges.push('boss_slayer');

      var totalStars = Object.values(updated.stars || {}).reduce(function (a, b) { return a + (Number(b) || 0); }, 0);
      if (totalStars >= 20 && S().awardBadge(gState.exam, 'star_master')) gState.newBadges.push('star_master');

      sfxVictory(!!gState.levelObj.isBoss);
      launchConfetti(!!gState.levelObj.isBoss);
    } else if (gState.mode === 'survival') {
      S().recordSurvivalRun(gState.exam, gState.correctCount, gState.xpSession, gState.maxStreak);
      if (gState.correctCount >= 5) {
        sfxVictory(false);
        launchConfetti(false);
      } else {
        sfxGameOver();
      }
    } else if (gState.mode === 'mistakes') {
      S().addGameXp(gState.exam, gState.xpSession, gState.maxStreak);
      if (won) {
        sfxVictory(false);
        launchConfetti(false);
      } else {
        sfxGameOver();
      }
    } else {
      // Lost campaign level: still keep partial XP for effort!
      S().addGameXp(gState.exam, Math.round(gState.xpSession * 0.4), gState.maxStreak);
      sfxGameOver();
    }
    rerender();
    scrollToGameTop();
  }

  /* ========================================================================
     RENDU DES 3 ÉCRANS (CARTE / PARTIE / RÉSULTAT)
     ======================================================================== */
  function renderHeartsHtml(lives, maxLives, animateLoss, animateRegen) {
    var html = '';
    for (var i = 0; i < maxLives; i++) {
      var alive = i < lives;
      var extra = '';
      if (animateLoss && i === lives) extra = ' heart-lost';
      if (animateRegen && i === lives - 1) extra = ' heart-gain';
      html += '<span class="game-heart ' + (alive ? 'alive' : 'empty') + extra + '" aria-hidden="true">' + (alive ? '♥' : '♡') + '</span>';
    }
    return '<div class="game-hearts" title="' + lives + ' vie(s) restante(s) sur ' + maxLives + '" aria-label="' + lives + ' vies sur ' + maxLives + '">' + html + '</div>';
  }

  function renderStarsHtml(count) {
    var s = '';
    for (var i = 1; i <= 3; i++) {
      s += '<span class="game-star ' + (i <= count ? 'filled' : 'empty') + '">' + (i <= count ? '★' : '☆') + '</span>';
    }
    return '<span class="game-stars">' + s + '</span>';
  }

  function renderMapScreen(exam) {
    var cfg = getGameConfig(exam);
    if (!cfg) return '<main class="page-shell"><p>Données du jeu introuvables.</p></main>';
    var exState = S().getGameExamState(exam);
    var prefs = S().getGamePrefs();
    var rankInfo = getRank(cfg, exState.xp);
    var levels = cfg.levels || [];
    var totalStars = levels.reduce(function (acc, l) { return acc + (Number(exState.stars[l.id]) || 0); }, 0);
    var maxStars = levels.length * 3;
    var clearedCount = levels.filter(function (l) { return (Number(exState.stars[l.id]) || 0) > 0; }).length;
    var mistakesCount = (exState.mistakes || []).length;

    var xpPct = 100;
    var nextLabel = 'Rang maximal atteint !';
    if (rankInfo.next) {
      var span = Math.max(1, rankInfo.next.minXp - rankInfo.current.minXp);
      xpPct = Math.min(100, Math.round(((exState.xp - rankInfo.current.minXp) / span) * 100));
      nextLabel = 'Prochain rang : ' + rankInfo.next.name + ' (' + rankInfo.next.minXp + ' XP)';
    }

    var diffPills = [
      { id: 'chill',    label: 'Tranquille (5 ♥)',  sub: '80 % XP' },
      { id: 'standard', label: 'Classique (3 ♥)',   sub: '100 % XP' },
      { id: 'sudden',   label: 'Mort Subite (1 ♥)', sub: '×2 XP' }
    ].map(function (dm) {
      return '<button class="game-diff-pill ' + (gState.difficultyMode === dm.id ? 'active' : '') + '" data-game-diff="' + dm.id + '">' +
        '<span>' + dm.label + '</span><small>' + dm.sub + '</small></button>';
    }).join('');

    var mapCards = levels.map(function (lvl) {
      var stars = Number(exState.stars[lvl.id]) || 0;
      var unlocked = prefs.freeMode || lvl.number <= exState.unlockedLevel;
      var isCurrent = unlocked && stars === 0 && lvl.number === exState.unlockedLevel;
      var cls = 'game-level-card' +
        (lvl.isBoss ? ' is-boss' : '') +
        (!unlocked ? ' is-locked' : '') +
        (stars === 3 ? ' is-perfect' : (stars > 0 ? ' is-cleared' : '')) +
        (isCurrent ? ' is-current' : '');

      var statusChip = !unlocked
        ? '<span class="game-lvl-status locked">🔒 Niveau ' + (lvl.number - 1) + ' requis</span>'
        : (stars > 0
          ? renderStarsHtml(stars)
          : (lvl.isBoss ? '<span class="game-lvl-status boss">⚔️ BOSS FINAL</span>' : '<span class="game-lvl-status ready">À jouer</span>'));

      return '<div class="' + cls + '" ' + (unlocked ? 'data-start-level="' + lvl.id + '"' : '') + '>' +
        '<div class="game-lvl-top">' +
        '  <div class="game-lvl-num-wrap">' +
        '    <span class="game-lvl-icon">' + lvl.icon + '</span>' +
        '    <div>' +
        '      <div class="game-lvl-kicker">Niveau ' + lvl.number + ' · ' + M().renderMathInline(lvl.theme) + '</div>' +
        '      <h3 class="game-lvl-title">' + M().renderMathInline(lvl.title) + '</h3>' +
        '    </div>' +
        '  </div>' +
        '  <div>' + statusChip + '</div>' +
        '</div>' +
        '<p class="game-lvl-desc">' + M().renderMathInline(lvl.description) + '</p>' +
        '<div class="game-lvl-foot">' +
        '  <span class="game-lvl-qcount">' + (lvl.questions || []).length + ' questions · 3 jokers</span>' +
        (unlocked
          ? '<button class="btn btn-sm ' + (lvl.isBoss ? 'btn-accent' : (stars > 0 ? 'btn-outline' : 'btn-primary')) + '" data-start-level="' + lvl.id + '">' + (stars > 0 ? 'Rejouer' : (lvl.isBoss ? 'Affronter le Boss →' : 'Jouer →')) + '</button>'
          : '<span style="font-size:0.78rem;color:var(--ink-muted);">Verrouillé</span>') +
        '</div>' +
        '</div>';
    }).join('');

    var badgesHtml = BADGE_CATALOG.map(function (b) {
      var has = (exState.badges || []).indexOf(b.id) !== -1;
      return '<div class="game-badge-item ' + (has ? 'earned' : 'locked') + '" title="' + M().escapeHtml(b.desc) + '">' +
        '<span class="game-badge-ico">' + b.icon + '</span>' +
        '<div><div class="game-badge-name">' + M().escapeHtml(b.name) + '</div><div class="game-badge-desc">' + M().escapeHtml(b.desc) + '</div></div>' +
        '</div>';
    }).join('');

    var otherExam = exam === 'brevet' ? 'bac' : 'brevet';
    var otherLabel = exam === 'brevet' ? 'Passer à Révision Bac →' : 'Passer à Révision Brevet →';

    var resetControlsHtml = gState.resetConfirming
      ? '<span class="game-reset-confirm" style="display:inline-flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">' +
        '<span style="font-size:0.82rem;color:#b91c1c;font-weight:600;">Tout effacer pour ce parcours ?</span>' +
        '<button class="btn btn-sm" id="game-reset-confirm" style="background:#dc2626;color:#fff;border-color:#dc2626;">Confirmer</button>' +
        '<button class="btn btn-ghost btn-sm" id="game-reset-cancel">Annuler</button>' +
        '</span>'
      : '<button class="btn btn-ghost btn-sm" id="game-reset-btn" style="color:var(--ink-muted);">Réinitialiser ma progression</button>';

    return '<main class="page-shell">' +
      '<section class="game-hero ' + (exam === 'bac' ? 'theme-bac' : 'theme-brevet') + '">' +
      '  <div class="game-hero-top">' +
      '    <div>' +
      '      <div class="hero-kicker">' + M().escapeHtml(cfg.examLabel) + ' · Parcours ludique interactif</div>' +
      '      <h1 class="game-hero-title">' + M().renderMathInline(cfg.title) + '</h1>' +
      '      <p class="game-hero-sub">' + M().renderMathInline(cfg.subtitle) + '</p>' +
      '    </div>' +
      '    <div class="game-hero-tools">' +
      '      <button class="btn btn-sm btn-outline" id="game-sound-btn" title="Activer ou couper les effets sonores">' + (prefs.sound ? '🔊 Sons activés' : '🔇 Sons coupés') + '</button>' +
      '      <button class="btn btn-sm ' + (prefs.freeMode ? 'btn-success-soft' : 'btn-outline') + '" id="game-freemode-btn" title="Accéder librement à tous les niveaux sans attendre">' + (prefs.freeMode ? '🔓 Mode libre actif' : '🔒 Progression guidée') + '</button>' +
      '      <button class="btn btn-sm btn-ghost" data-nav="#/revision-' + otherExam + '">' + otherLabel + '</button>' +
      '    </div>' +
      '  </div>' +

      '  <div class="game-dashboard">' +
      '    <div class="game-rank-card">' +
      '      <div class="game-rank-head">' +
      '        <span class="game-rank-ico">' + rankInfo.current.icon + '</span>' +
      '        <div>' +
      '          <div class="game-rank-label">Ton rang actuel</div>' +
      '          <div class="game-rank-name">' + M().escapeHtml(rankInfo.current.name) + '</div>' +
      '        </div>' +
      '        <span class="game-xp-pill">' + exState.xp + ' XP</span>' +
      '      </div>' +
      '      <div class="game-progress-track"><div class="game-progress-fill" style="width:' + xpPct + '%;"></div></div>' +
      '      <div class="game-rank-next">' + M().escapeHtml(nextLabel) + '</div>' +
      '    </div>' +

      '    <div class="game-kpi-grid">' +
      '      <div class="game-kpi"><span class="game-kpi-val">★ ' + totalStars + '/' + maxStars + '</span><span class="game-kpi-lbl">Étoiles obtenues</span></div>' +
      '      <div class="game-kpi"><span class="game-kpi-val">' + clearedCount + '/' + levels.length + '</span><span class="game-kpi-lbl">Niveaux validés</span></div>' +
      '      <div class="game-kpi"><span class="game-kpi-val">🔥 ' + exState.bestStreak + '</span><span class="game-kpi-lbl">Meilleure série</span></div>' +
      '      <div class="game-kpi"><span class="game-kpi-val">⚡ ' + exState.bestSurvival + '</span><span class="game-kpi-lbl">Record Survie</span></div>' +
      '    </div>' +
      '  </div>' +

      '  <div class="game-modes-bar">' +
      '    <div class="game-diff-group">' +
      '      <span class="game-diff-lbl">Vies par niveau :</span>' + diffPills +
      '    </div>' +
      '    <div class="game-bonus-actions">' +
      '      <button class="btn btn-accent btn-sm" id="game-start-survival">⚡ Mode Survie Infini (' + (cfg.survivalTimeSec || 25) + 's / question)</button>' +
      '      <button class="btn btn-outline btn-sm" id="game-start-mistakes" ' + (mistakesCount === 0 ? 'disabled style="opacity:0.55;cursor:not-allowed;"' : '') + '>🎯 Carnet d’erreurs (' + mistakesCount + ')</button>' +
      '    </div>' +
      '  </div>' +
      '</section>' +

      '<section class="home-section">' +
      '  <div class="section-header"><div><h2>Carte des 10 Niveaux</h2><p class="section-sub">Réussis un niveau avec au moins 1 cœur pour débloquer le suivant. <strong>4 bonnes réponses d’affilée</strong> te rendent 1 cœur perdu ♥ !</p></div></div>' +
      '  <div class="game-map-grid">' + mapCards + '</div>' +
      '</section>' +

      '<section class="home-section">' +
      '  <div class="section-header"><div><h2>Trophées & Badges (' + (exState.badges || []).length + '/' + BADGE_CATALOG.length + ')</h2></div>' +
      '    ' + resetControlsHtml +
      '  </div>' +
      '  <div class="game-badges-grid">' + badgesHtml + '</div>' +
      '</section>' +
      '</main>';
  }

  function renderPlayScreen() {
    var cfg = getGameConfig(gState.exam);
    var prep = gState.currentPrepared;
    var q = prep.raw;
    var lvl = gState.levelObj;
    var isBoss = !!(lvl && lvl.isBoss);
    var totalQ = gState.mode === 'survival' ? null : gState.questions.length;
    var pct = totalQ ? Math.round(((gState.qIndex + (gState.answered ? 1 : 0)) / totalQ) * 100) : 100;

    // Boss HP bar
    var bossHtml = '';
    if (isBoss && totalQ) {
      var remainingHp = Math.max(0, totalQ - gState.correctCount);
      var hpPct = Math.round((remainingHp / totalQ) * 100);
      bossHtml = '<div class="game-boss-banner">' +
        '<div class="game-boss-head">' +
        '  <span>⚔️ <strong>' + M().escapeHtml(lvl.bossName || 'Boss Final') + '</strong></span>' +
        '  <span>PV du Boss : ' + remainingHp + ' / ' + totalQ + '</span>' +
        '</div>' +
        '<div class="game-boss-track"><div class="game-boss-fill" style="width:' + hpPct + '%;"></div></div>' +
        '</div>';
    }

    // Survival timer bar
    var timerHtml = '';
    if (gState.mode === 'survival') {
      var tPct = Math.round((gState.timerSec / gState.timerMax) * 100);
      timerHtml = '<div class="game-timer-wrap">' +
        '<div class="game-timer-head"><span>⏱ Chrono survie</span><strong id="game-timer-val">' + gState.timerSec + 's</strong></div>' +
        '<div class="game-timer-track"><div class="game-timer-fill" id="game-timer-fill" style="width:' + tPct + '%;"></div></div>' +
        '</div>';
    }

    // Jokers
    var canFifty = gState.jokers.fifty && !gState.answered && q.type === 'mcq';
    var canHint = gState.jokers.hint && !gState.answered && !gState.hintShown && !!q.hint;
    var canShield = gState.jokers.shield && !gState.answered && !gState.shieldActive;

    var jokersHtml = '<div class="game-jokers">' +
      '<button class="game-joker-btn ' + (canFifty ? '' : 'used') + '" id="jk-fifty" ' + (canFifty ? '' : 'disabled') + ' title="Élimine 2 mauvaises réponses (QCM)">✂️ 50/50</button>' +
      '<button class="game-joker-btn ' + (canHint ? '' : 'used') + '" id="jk-hint" ' + (canHint ? '' : 'disabled') + ' title="Affiche un coup de pouce méthodologique">💡 Indice</button>' +
      '<button class="game-joker-btn ' + (gState.shieldActive ? 'shield-on' : (canShield ? '' : 'used')) + '" id="jk-shield" ' + (canShield ? '' : 'disabled') + ' title="Protège ton cœur en cas d’erreur sur cette question">🛡️ ' + (gState.shieldActive ? 'Bouclier actif !' : 'Bouclier') + '</button>' +
      '</div>';

    // Question interaction body
    var interactionHtml = '';
    var typeLabel = q.type === 'tf' ? 'Vrai ou Faux' : (q.type === 'input' ? 'Réponse directe' : 'QCM');

    if (q.type === 'mcq') {
      var letters = ['A', 'B', 'C', 'D'];
      interactionHtml = '<div class="game-choices-grid">' +
        prep.choices.map(function (ch, idx) {
          var isElim = gState.eliminatedIndices.indexOf(idx) !== -1;
          var stateCls = '';
          if (gState.answered) {
            if (ch.isCorrect) stateCls = ' is-correct';
            else if (gState.lastChosenIndex === idx) stateCls = ' is-wrong';
            else stateCls = ' is-dim';
          } else if (isElim) {
            stateCls = ' is-eliminated';
          }
          return '<button class="game-choice-btn' + stateCls + '" data-choice-idx="' + idx + '" ' + (gState.answered || isElim ? 'disabled' : '') + '>' +
            '<span class="game-choice-key">' + letters[idx] + '</span>' +
            '<span class="game-choice-txt">' + M().renderMathInline(ch.text) + '</span>' +
            '</button>';
        }).join('') +
        '</div>';
    } else if (q.type === 'tf') {
      var vCls = '';
      var fCls = '';
      if (gState.answered) {
        vCls = q.answerBool === true ? ' is-correct' : (gState.lastChosenIndex === 1 ? ' is-wrong' : ' is-dim');
        fCls = q.answerBool === false ? ' is-correct' : (gState.lastChosenIndex === 0 ? ' is-wrong' : ' is-dim');
      }
      interactionHtml = '<div class="game-tf-grid">' +
        '<button class="game-tf-btn' + vCls + '" data-tf="true" ' + (gState.answered ? 'disabled' : '') + '><span class="game-choice-key">V</span><span>✓ VRAI</span></button>' +
        '<button class="game-tf-btn' + fCls + '" data-tf="false" ' + (gState.answered ? 'disabled' : '') + '><span class="game-choice-key">F</span><span>✕ FAUX</span></button>' +
        '</div>';
    } else if (q.type === 'input') {
      var padSyms = ['-', '/', ',', 'pi', 'sqrt(', 'e'];
      interactionHtml = '<form class="game-input-form" id="game-input-form">' +
        '<div class="game-input-row">' +
        '  <input type="text" id="game-answer-input" class="game-text-input" autocomplete="off" spellcheck="false" ' +
        '    placeholder="' + M().escapeHtml(q.placeholder || 'Ta réponse…') + '" ' +
        '    value="' + M().escapeHtml(gState.lastUserInput) + '" ' + (gState.answered ? 'disabled' : '') + ' />' +
        '  <button type="submit" class="btn btn-primary" ' + (gState.answered ? 'disabled' : '') + '>Valider</button>' +
        '</div>' +
        (!gState.answered
          ? '<div class="game-sym-pad"><span style="font-size:0.78rem;color:var(--ink-muted);">Symboles rapides :</span>' +
            padSyms.map(function (sym) {
              return '<button type="button" class="game-sym-btn" data-insert-sym="' + M().escapeHtml(sym) + '">' + M().escapeHtml(sym) + '</button>';
            }).join('') + '</div>'
          : '') +
        '</form>';
    }

    // Hint box
    var hintHtml = gState.hintShown && q.hint
      ? '<div class="game-hint-box"><strong>💡 Indice du Prof :</strong> ' + M().renderMathInline(q.hint) + '</div>'
      : '';

    // Feedback box
    var feedbackHtml = '';
    if (gState.answered) {
      var chObj = findChapter(q.chapterId);
      var titleText = gState.lastCorrect
        ? (gState.streak >= 3 ? '🔥 Superbe série (×' + gState.streak + ') !' : '✓ Bonne réponse !')
        : (gState.lastShieldSaved ? '🛡️ Bouclier activé — ton cœur est sauvé !' : '✕ Pas tout à fait… (-1 ♥)');
      var extraNotice = gState.lastHeartRegen ? ' <span class="game-regen-pill">+1 ♥ récupéré grâce à ta série !</span>' : '';
      var expectedLine = (!gState.lastCorrect && q.type === 'input' && q.answerDisplay)
        ? '<div style="margin-bottom:0.45rem;"><strong>Réponse attendue :</strong> ' + M().renderMathInline(q.answerDisplay) + '</div>'
        : '';
      var nextBtnLabel = gState.lives <= 0
        ? 'Voir le bilan →'
        : (gState.mode !== 'survival' && gState.qIndex + 1 >= gState.questions.length ? 'Terminer le niveau 🏆' : 'Question suivante →');

      feedbackHtml = '<div class="game-feedback ' + (gState.lastCorrect ? 'ok' : (gState.lastShieldSaved ? 'shield' : 'ko')) + '">' +
        '<div class="game-feedback-head">' +
        '  <strong>' + titleText + '</strong>' + extraNotice +
        '</div>' +
        expectedLine +
        '<div class="game-feedback-exp">' + M().renderRichText(q.explanation || '') + '</div>' +
        '<div class="game-feedback-foot">' +
        (chObj ? '<button class="btn btn-ghost btn-sm" data-nav="#/cours/' + chObj.level + '/' + chObj.id + '">📖 Revoir le cours : ' + M().escapeHtml(truncateTitle(chObj.title, 42)) + '</button>' : '<span></span>') +
        '  <button class="btn btn-primary" id="game-next-btn">' + nextBtnLabel + '</button>' +
        '</div>' +
        '</div>';
    }

    var qCounter = gState.mode === 'survival'
      ? 'Question #' + (gState.qIndex + 1) + ' · Score : ' + gState.correctCount
      : 'Question ' + (gState.qIndex + 1) + ' / ' + totalQ;

    return '<main class="page-shell narrow">' +
      '<div class="game-hud">' +
      '  <div class="game-hud-left">' +
      '    <button class="btn btn-ghost btn-sm" id="game-quit-btn">← Carte</button>' +
      '    <div>' +
      '      <div class="game-hud-lvl">' + (lvl.icon || '🎯') + ' ' + M().renderMathInline(lvl.title) + '</div>' +
      '      <div class="game-hud-sub">' + qCounter + '</div>' +
      '    </div>' +
      '  </div>' +
      '  <div class="game-hud-right">' +
      renderHeartsHtml(gState.lives, gState.maxLives, gState.answered && !gState.lastCorrect && !gState.lastShieldSaved, gState.lastHeartRegen) +
      (gState.streak >= 2 ? '<span class="game-combo-pill">🔥 ×' + gState.streak + '</span>' : '') +
      '    <span class="game-xp-pill">+' + gState.xpSession + ' XP</span>' +
      '  </div>' +
      '</div>' +

      (totalQ ? '<div class="game-progress-track" style="margin-bottom:1rem;"><div class="game-progress-fill" style="width:' + pct + '%;"></div></div>' : '') +
      bossHtml +
      timerHtml +

      '<div class="game-question-card ' + (gState.answered && !gState.lastCorrect && !gState.lastShieldSaved ? 'shake-once' : '') + '">' +
      '  <div class="game-q-meta">' +
      '    <div class="badge-row">' +
      '      <span class="tag-chip" style="background:var(--accent-tint);color:var(--accent-deep);border-color:#bfdbfe;font-weight:600;">' + typeLabel + '</span>' +
      (q.tag ? '<span class="tag-chip">' + M().renderMathInline(q.tag) + '</span>' : '') +
      (gState.shieldActive ? '<span class="tag-chip" style="background:#ecfdf5;color:#047857;border-color:#a7f3d0;">🛡️ Bouclier actif</span>' : '') +
      '    </div>' +
      jokersHtml +
      '  </div>' +
      '  <div class="game-q-prompt">' + M().renderRichText(q.prompt) + '</div>' +
      hintHtml +
      interactionHtml +
      feedbackHtml +
      '</div>' +

      '<div class="game-kbd-tip">Raccourcis clavier : ' +
      (q.type === 'mcq' ? '<kbd class="search-kbd">1</kbd>–<kbd class="search-kbd">4</kbd> pour répondre · ' : (q.type === 'tf' ? '<kbd class="search-kbd">V</kbd> / <kbd class="search-kbd">F</kbd> · ' : '')) +
      '<kbd class="search-kbd">Entrée</kbd> pour continuer</div>' +
      '</main>';
  }

  function renderResultScreen() {
    var cfg = getGameConfig(gState.exam);
    var lvl = gState.levelObj;
    var exState = S().getGameExamState(gState.exam);
    var totalQ = gState.mode === 'survival' ? (gState.qIndex + 1) : gState.questions.length;

    var nextLvl = null;
    if (gState.mode === 'campaign' && lvl) {
      nextLvl = (cfg.levels || []).find(function (l) { return l.number === lvl.number + 1; });
    }

    var headline = '';
    var subline = '';
    if (gState.mode === 'survival') {
      headline = '⚡ Mode Survie terminé — Score : ' + gState.correctCount;
      subline = 'Meilleur record personnel : ' + exState.bestSurvival + ' · Série max : ' + gState.maxStreak + ' · +' + gState.xpSession + ' XP gagnés !';
    } else if (gState.mode === 'mistakes') {
      headline = gState.won ? '🎯 Carnet d’erreurs nettoyé !' : '🎯 Session Carnet d’erreurs terminée';
      subline = 'Tu as corrigé ' + gState.correctCount + ' question(s) sur ' + totalQ + '. Il reste ' + (exState.mistakes || []).length + ' erreur(s) dans ton carnet.';
    } else if (gState.won) {
      headline = lvl.isBoss
        ? '👑 VICTOIRE SUR LE BOSS FINAL !'
        : (gState.starsEarned === 3 ? '🌟 Niveau parfait (3 étoiles) !' : '🎉 Niveau ' + lvl.number + ' validé !');
      subline = nextLvl
        ? 'Le Niveau ' + nextLvl.number + ' (« ' + nextLvl.title + ' ») est maintenant débloqué !'
        : 'Tu as conquis l’ensemble du parcours ' + cfg.examLabel + ' !';
    } else {
      headline = '💔 Plus de vies… mais tu progresses !';
      subline = 'Tu as réussi ' + gState.correctCount + ' question(s). Relis tes erreurs ci-dessous puis retente le niveau !';
    }

    var newBadgesHtml = gState.newBadges.length ? (
      '<div class="game-new-badges">' +
      '  <div class="game-new-badges-title">🏅 Nouveaux badges débloqués !</div>' +
      '  <div class="badge-row" style="justify-content:center;margin-top:0.5rem;">' +
      gState.newBadges.map(function (bid) {
        var b = BADGE_CATALOG.find(function (x) { return x.id === bid; });
        return b ? '<span class="game-badge-pill">' + b.icon + ' ' + M().escapeHtml(b.name) + '</span>' : '';
      }).join('') +
      '  </div></div>'
    ) : '';

    var mistakesReviewHtml = gState.sessionMistakes.length ? (
      '<div class="game-review-box">' +
      '  <h3>📌 Points à retenir sur tes erreurs (' + gState.sessionMistakes.length + ')</h3>' +
      gState.sessionMistakes.map(function (mq) {
        var chObj = findChapter(mq.chapterId);
        return '<div class="game-review-item">' +
          '<div class="game-review-q">' + M().renderMathInline(mq.prompt) + '</div>' +
          '<div class="game-review-exp">' + M().renderRichText(mq.explanation || '') + '</div>' +
          (chObj ? '<button class="btn btn-ghost btn-sm" style="margin-top:0.35rem;" data-nav="#/cours/' + chObj.level + '/' + chObj.id + '">📖 Revoir : ' + M().escapeHtml(chObj.title) + '</button>' : '') +
          '</div>';
      }).join('') +
      '</div>'
    ) : '';

    return '<main class="page-shell narrow">' +
      '<div class="game-result-card ' + (gState.won || gState.mode === 'survival' ? 'is-win' : 'is-loss') + '">' +
      (gState.mode === 'campaign' && gState.won ? '<div class="game-result-stars">' + renderStarsHtml(gState.starsEarned) + '</div>' : '<div style="font-size:2.6rem;margin-bottom:0.4rem;">' + (gState.mode === 'survival' ? '⚡' : (gState.won ? '🏆' : '💪')) + '</div>') +
      '  <h1>' + M().escapeHtml(headline) + '</h1>' +
      '  <p class="game-result-sub">' + M().renderMathInline(subline) + '</p>' +

      '  <div class="game-result-stats">' +
      '    <div class="game-kpi"><span class="game-kpi-val">' + gState.correctCount + (gState.mode === 'survival' ? '' : '/' + totalQ) + '</span><span class="game-kpi-lbl">Bonnes réponses</span></div>' +
      '    <div class="game-kpi"><span class="game-kpi-val">♥ ' + gState.lives + '/' + gState.maxLives + '</span><span class="game-kpi-lbl">Vies restantes</span></div>' +
      '    <div class="game-kpi"><span class="game-kpi-val">🔥 ' + gState.maxStreak + '</span><span class="game-kpi-lbl">Meilleure série</span></div>' +
      '    <div class="game-kpi"><span class="game-kpi-val">+' + gState.xpSession + ' XP</span><span class="game-kpi-lbl">Expérience</span></div>' +
      '  </div>' +

      newBadgesHtml +

      '  <div class="game-result-actions">' +
      (gState.mode === 'campaign' && gState.won && nextLvl
        ? '<button class="btn btn-primary" data-start-level="' + nextLvl.id + '">Niveau suivant : ' + M().renderMathInline(nextLvl.title) + ' →</button>'
        : '') +
      (gState.mode === 'campaign'
        ? '<button class="btn ' + (gState.won && nextLvl ? 'btn-outline' : 'btn-primary') + '" data-start-level="' + lvl.id + '">' + (gState.won ? 'Rejouer ce niveau' : 'Retenter ce niveau ↻') + '</button>'
        : (gState.mode === 'survival'
          ? '<button class="btn btn-primary" id="game-replay-survival">Relancer le Mode Survie ⚡</button>'
          : '')) +
      '    <button class="btn btn-outline" id="game-back-map-btn">Retour à la carte</button>' +
      '  </div>' +
      '</div>' +
      mistakesReviewHtml +
      '</main>';
  }

  /* ========================================================================
     MONTAGE & ÉVÉNEMENTS
     ======================================================================== */
  function rerender() {
    if (!gState.containerEl) return;
    gState.containerEl.innerHTML = renderInner(gState.exam);
    bindInner(gState.exam, gState.containerEl);
  }

  function renderInner(exam) {
    if (gState.exam !== exam) {
      cleanup();
      gState.exam = exam;
      gState.screen = 'map';
      gState.resetConfirming = false;
    }
    if (gState.screen === 'play') return renderPlayScreen();
    if (gState.screen === 'result') return renderResultScreen();
    return renderMapScreen(exam);
  }

  function bindInner(exam, container) {
    gState.containerEl = container;
    removeKeyHandler();

    // Navigation links inside game (data-nav handled globally by ui.js if bubbled, or direct hash)
    container.querySelectorAll('[data-nav]').forEach(function (el) {
      el.addEventListener('click', function () {
        cleanup();
        gState.screen = 'map';
        gState.resetConfirming = false;
        window.location.hash = el.getAttribute('data-nav');
      });
    });

    // Sound & freeMode toggles
    var snd = container.querySelector('#game-sound-btn');
    if (snd) snd.addEventListener('click', function () {
      var on = S().toggleGameSound();
      if (on) playTone(659.25, 0.12, 'triangle', 0.08, 0);
      rerender();
    });

    var fm = container.querySelector('#game-freemode-btn');
    if (fm) fm.addEventListener('click', function () {
      S().toggleGameFreeMode();
      rerender();
    });

    // Difficulty mode pills
    container.querySelectorAll('[data-game-diff]').forEach(function (b) {
      b.addEventListener('click', function () {
        gState.difficultyMode = b.getAttribute('data-game-diff');
        rerender();
      });
    });

    // Start campaign level
    container.querySelectorAll('[data-start-level]').forEach(function (el) {
      el.addEventListener('click', function (ev) {
        ev.stopPropagation();
        startCampaignLevel(exam, el.getAttribute('data-start-level'));
      });
    });

    // Start survival / mistakes / 2-step reset
    var survBtn = container.querySelector('#game-start-survival') || container.querySelector('#game-replay-survival');
    if (survBtn) survBtn.addEventListener('click', function () { startSurvivalMode(exam); });

    var mistBtn = container.querySelector('#game-start-mistakes');
    if (mistBtn) mistBtn.addEventListener('click', function () { startMistakesMode(exam); });

    var resetBtn = container.querySelector('#game-reset-btn');
    if (resetBtn) resetBtn.addEventListener('click', function () {
      gState.resetConfirming = true;
      rerender();
    });

    var resetConfirm = container.querySelector('#game-reset-confirm');
    if (resetConfirm) resetConfirm.addEventListener('click', function () {
      S().resetGameExam(exam);
      gState.resetConfirming = false;
      rerender();
    });

    var resetCancel = container.querySelector('#game-reset-cancel');
    if (resetCancel) resetCancel.addEventListener('click', function () {
      gState.resetConfirming = false;
      rerender();
    });

    // Back to map / quit
    var quitBtn = container.querySelector('#game-quit-btn') || container.querySelector('#game-back-map-btn');
    if (quitBtn) quitBtn.addEventListener('click', function () {
      cleanup();
      gState.screen = 'map';
      gState.resetConfirming = false;
      rerender();
      scrollToGameTop();
    });

    // Play screen bindings
    if (gState.screen === 'play') {
      var prep = gState.currentPrepared;
      var q = prep.raw;

      // MCQ choices
      container.querySelectorAll('[data-choice-idx]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var idx = Number(btn.getAttribute('data-choice-idx'));
          var ch = prep.choices[idx];
          handleAnswer(!!(ch && ch.isCorrect), idx);
        });
      });

      // True/False
      container.querySelectorAll('[data-tf]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var val = btn.getAttribute('data-tf') === 'true';
          handleAnswer(val === q.answerBool, val ? 1 : 0);
        });
      });

      // Input form
      var form = container.querySelector('#game-input-form');
      var inputEl = container.querySelector('#game-answer-input');
      if (inputEl && !gState.answered) {
        setTimeout(function () { try { inputEl.focus(); } catch (e) {} }, 30);
      }
      if (form && inputEl) {
        form.addEventListener('submit', function (ev) {
          ev.preventDefault();
          var raw = inputEl.value.trim();
          if (!raw) return;
          handleAnswer(checkInputAnswer(raw, q), null, raw);
        });
      }
      container.querySelectorAll('[data-insert-sym]').forEach(function (sb) {
        sb.addEventListener('click', function () {
          if (!inputEl || gState.answered) return;
          var sym = sb.getAttribute('data-insert-sym');
          inputEl.value += sym;
          inputEl.focus();
        });
      });

      // Jokers
      var jkFifty = container.querySelector('#jk-fifty');
      if (jkFifty) jkFifty.addEventListener('click', function () {
        if (!gState.jokers.fifty || gState.answered || q.type !== 'mcq') return;
        gState.jokers.fifty = false;
        var wrongs = [];
        prep.choices.forEach(function (c, idx) { if (!c.isCorrect) wrongs.push(idx); });
        gState.eliminatedIndices = shuffle(wrongs).slice(0, 2);
        playTone(600, 0.1, 'sine', 0.06, 0);
        rerender();
      });

      var jkHint = container.querySelector('#jk-hint');
      if (jkHint) jkHint.addEventListener('click', function () {
        if (!gState.jokers.hint || gState.answered || gState.hintShown) return;
        gState.jokers.hint = false;
        gState.hintShown = true;
        playTone(720, 0.12, 'sine', 0.06, 0);
        rerender();
      });

      var jkShield = container.querySelector('#jk-shield');
      if (jkShield) jkShield.addEventListener('click', function () {
        if (!gState.jokers.shield || gState.answered || gState.shieldActive) return;
        gState.jokers.shield = false;
        gState.shieldActive = true;
        playTone(500, 0.14, 'triangle', 0.07, 0);
        rerender();
      });

      // Next button
      var nextBtn = container.querySelector('#game-next-btn');
      if (nextBtn) nextBtn.addEventListener('click', function () { advanceQuestion(); });

      // Keyboard shortcuts
      gState.keyHandler = function (e) {
        if (gState.screen !== 'play') return;
        if (document.getElementById('search-modal-input')) return;
        if (gState.answered) {
          if ((e.key === 'Enter' || e.key === ' ') && (Date.now() - (gState.answeredAt || 0) > 220)) {
            e.preventDefault();
            advanceQuestion();
          }
          return;
        }
        if (q.type === 'mcq' && ['1', '2', '3', '4'].indexOf(e.key) !== -1) {
          var idx = Number(e.key) - 1;
          if (gState.eliminatedIndices.indexOf(idx) === -1 && prep.choices[idx]) {
            e.preventDefault();
            handleAnswer(!!prep.choices[idx].isCorrect, idx);
          }
        } else if (q.type === 'tf') {
          var k = e.key.toLowerCase();
          if (k === 'v') { e.preventDefault(); handleAnswer(true === q.answerBool, 1); }
          if (k === 'f') { e.preventDefault(); handleAnswer(false === q.answerBool, 0); }
        }
      };
      document.addEventListener('keydown', gState.keyHandler);
    }
  }

  window.THEOREME.game = {
    render: function (exam) {
      return '<div id="game-root-slot">' + renderInner(exam) + '</div>';
    },
    bind: function (exam) {
      var slot = document.getElementById('game-root-slot');
      if (slot) bindInner(exam, slot);
    },
    cleanup: cleanup,
    generateSurvivalQuestion: generateSurvivalQuestion
  };
})();
