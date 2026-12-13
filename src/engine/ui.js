(function () {
  window.THEOREME = window.THEOREME || {};

  var state = {
    view: 'home', // 'home' | 'cours' | 'exercices' | 'brevet' | 'bac' | 'methodes'
    level: 'tle-spe',
    chapterId: null,
    exTab: 'bank', // 'bank' | 'generator'
    exFilterLevel: 'all',
    exFilterChapter: 'all',
    exFilterDiff: 'all',
    exFilterStatus: 'all',
    exFilterQuery: '',
    exVisibleCount: 20,
    genSelectedId: 'derivee_tangente',
    genItems: [],
    brevetId: null,
    bacId: null,
    examMode: false,
    examRevealAll: false,
    timerRunning: false,
    timerRemaining: 0,
    timerExamKey: null,
    timerHandle: null,
    methodTab: 'fiches', // 'fiches' | 'formulaires' | 'labo'
    methodId: null,
    labTab: 'plotter', // 'plotter' | 'trigo' | 'binomial' | 'expertes'
    searchOpen: false,
    mobileNavOpen: false
  };

  function data() { return window.THEOREME_DATA || {}; }
  function M() { return window.THEOREME.math; }
  function S() { return window.THEOREME.storage; }

  function levelById(id) {
    return (data().levels || []).find(function (l) { return l.id === id; });
  }

  function coursesByLevel(lvl) {
    return (data().courses || [])
      .filter(function (c) { return c.level === lvl; })
      .sort(function (a, b) { return (a.number || 0) - (b.number || 0); });
  }

  function formatTimer(sec) {
    var s = Math.max(0, Math.floor(sec));
    var h = Math.floor(s / 3600);
    var m = Math.floor((s % 3600) / 60);
    var r = s % 60;
    return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  }

  function stopTimer() {
    if (state.timerHandle) {
      clearInterval(state.timerHandle);
      state.timerHandle = null;
    }
    state.timerRunning = false;
  }

  function startTimer(annale) {
    stopTimer();
    var key = annale.id;
    if (state.timerExamKey !== key || state.timerRemaining <= 0) {
      state.timerExamKey = key;
      state.timerRemaining = (annale.durationMinutes || 120) * 60;
    }
    state.timerRunning = true;
    state.timerHandle = setInterval(function () {
      state.timerRemaining = Math.max(0, state.timerRemaining - 1);
      var clock = document.getElementById('exam-clock-display');
      if (clock) clock.textContent = formatTimer(state.timerRemaining);
      if (state.timerRemaining <= 0) stopTimer();
    }, 1000);
  }

  function navigate(hash) {
    if (window.location.hash !== hash) {
      window.location.hash = hash;
    } else {
      parseHashAndRender();
    }
  }

  function parseHashAndRender() {
    var raw = (window.location.hash || '#/').replace(/^#/, '');
    var parts = raw.split('?');
    var pathPart = parts[0] || '/';
    var queryPart = parts[1] || '';
    var anchor = '';
    if (pathPart.indexOf('#') !== -1) {
      var splitA = pathPart.split('#');
      pathPart = splitA[0];
      anchor = splitA[1];
    }
    var segs = pathPart.split('/').filter(Boolean);
    var params = new URLSearchParams(queryPart);

    state.mobileNavOpen = false;
    var route = segs[0] || 'home';

    if (route === 'cours') {
      state.view = 'cours';
      if (segs[1] && levelById(segs[1])) {
        state.level = segs[1];
      } else if (segs[1]) {
        var directCourse = (data().courses || []).find(function (c) { return c.id === segs[1]; });
        if (directCourse) {
          state.level = directCourse.level;
          state.chapterId = directCourse.id;
        }
      }
      var lvlCourses = coursesByLevel(state.level);
      if (segs[2] && lvlCourses.some(function (c) { return c.id === segs[2]; })) {
        state.chapterId = segs[2];
      } else if (!state.chapterId || !lvlCourses.some(function (c) { return c.id === state.chapterId; })) {
        state.chapterId = lvlCourses[0] ? lvlCourses[0].id : null;
      }
    } else if (route === 'exercices') {
      state.view = 'exercices';
      if (params.get('tab')) state.exTab = params.get('tab');
      if (params.get('level')) state.exFilterLevel = params.get('level');
      if (params.get('chapter')) state.exFilterChapter = params.get('chapter');
      else if (params.get('level') && !params.get('chapter')) state.exFilterChapter = 'all';
      if (params.get('ex')) {
        state.exFilterQuery = '';
        state.exVisibleCount = 999;
      } else {
        state.exVisibleCount = 20;
      }
    } else if (route === 'brevet') {
      state.view = 'brevet';
      var bList = data().brevet || [];
      if (segs[1] && bList.some(function (a) { return a.id === segs[1]; })) {
        if (state.brevetId !== segs[1]) {
          state.brevetId = segs[1];
          state.examRevealAll = false;
        }
      } else if (!state.brevetId && bList[0]) {
        state.brevetId = bList[0].id;
      }
    } else if (route === 'bac') {
      state.view = 'bac';
      var bacList = data().bac || [];
      if (segs[1] && bacList.some(function (a) { return a.id === segs[1]; })) {
        if (state.bacId !== segs[1]) {
          state.bacId = segs[1];
          state.examRevealAll = false;
        }
      } else if (!state.bacId && bacList[0]) {
        state.bacId = bacList[0].id;
      }
    } else if (route === 'revision-brevet') {
      state.view = 'revision-brevet';
    } else if (route === 'revision-bac') {
      state.view = 'revision-bac';
    } else if (route === 'methodes') {
      state.view = 'methodes';
      if (params.get('tab')) state.methodTab = params.get('tab');
      if (params.get('id')) state.methodId = params.get('id');
      if (params.get('lab')) state.labTab = params.get('lab');
    } else {
      state.view = 'home';
    }

    if (state.view !== 'revision-brevet' && state.view !== 'revision-bac' && window.THEOREME.game) {
      window.THEOREME.game.cleanup();
    }

    renderApp();

    if (anchor) {
      setTimeout(function () {
        var el = document.getElementById(anchor);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    } else if (params.get('ex')) {
      setTimeout(function () {
        var el = document.getElementById('card-' + params.get('ex'));
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  /* ========================================================================
     RENDERERS PAR SECTION
     ======================================================================== */

  function renderHeader() {
    var navItems = [
      { id: 'home', label: 'Accueil', hash: '#/' },
      { id: 'cours', label: 'Cours', hash: '#/cours/' + state.level },
      { id: 'exercices', label: 'Exercices', hash: '#/exercices' },
      { id: 'revision-brevet', label: '🎮 Révision Brevet', hash: '#/revision-brevet', game: true },
      { id: 'revision-bac', label: '🏆 Révision Bac', hash: '#/revision-bac', game: true },
      { id: 'brevet', label: 'Annales Brevet', hash: '#/brevet' },
      { id: 'bac', label: 'Annales Bac', hash: '#/bac' },
      { id: 'methodes', label: 'Méthodes', hash: '#/methodes' }
    ];

    return '<header class="site-header">' +
      '<div class="header-inner">' +
      '  <button class="brand" data-nav="#/" aria-label="Accueil Théorème">' +
      '    <span class="brand-mark">∀</span>' +
      '    <span class="brand-text">' +
      '      <span class="brand-name">Théorème</span>' +
      '      <span class="brand-sub">6e → Tle Maths Expertes</span>' +
      '    </span>' +
      '  </button>' +
      '  <nav class="primary-nav ' + (state.mobileNavOpen ? 'mobile-open' : '') + '" aria-label="Navigation principale">' +
      navItems.map(function (it) {
        return '<button class="nav-btn ' + (it.game ? 'nav-btn-game ' : '') + (state.view === it.id ? 'active' : '') + '" data-nav="' + it.hash + '">' + it.label + '</button>';
      }).join('') +
      '  </nav>' +
      '  <div class="header-actions">' +
      '    <button class="search-trigger" id="open-search-btn" title="Rechercher (Ctrl+K)">' +
      '      <span>Rechercher…</span><span class="search-kbd">Ctrl K</span>' +
      '    </button>' +
      '    <button class="mobile-menu-btn" id="toggle-mobile-nav" aria-label="Menu">☰</button>' +
      '  </div>' +
      '</div></header>';
  }

  function renderHome() {
    var d = data();
    var totalCourses = (d.courses || []).length;
    var totalEx = (d.exercises || []).length;
    var totalBrevet = (d.brevet || []).length;
    var totalBac = (d.bac || []).length;
    var totalAnnaleQ = (d.brevet || []).concat(d.bac || []).reduce(function (acc, a) {
      return acc + (a.exercises || []).reduce(function (s, e) { return s + (e.questions || []).length; }, 0);
    }, 0);

    var collegeLevels = (d.levels || []).filter(function (l) { return l.group === 'college'; });
    var lyceeLevels = (d.levels || []).filter(function (l) { return l.group === 'lycee'; });

    function levelCardHtml(lvl) {
      var chs = coursesByLevel(lvl.id);
      var mastered = chs.filter(function (c) { return S().isChapterMastered(c.id); }).length;
      var exCount = (d.exercises || []).filter(function (e) { return e.level === lvl.id; }).length;
      return '<div class="level-card" data-nav="#/cours/' + lvl.id + '">' +
        '<div>' +
        '  <div class="level-card-top">' +
        '    <span class="level-badge">' + M().escapeHtml(lvl.name) + '</span>' +
        '    <span class="level-tag">' + M().escapeHtml(lvl.examBadge) + '</span>' +
        '  </div>' +
        '  <div class="level-desc">' + M().escapeHtml(lvl.tagline) + '</div>' +
        '</div>' +
        '<div class="level-meta">' +
        '  <span><strong>' + chs.length + '</strong> chapitres · <strong>' + exCount + '</strong> exos</span>' +
        '  <span>' + (mastered > 0 ? '<span class="check-dot">✓ ' + mastered + '/' + chs.length + '</span>' : 'Ouvrir →') + '</span>' +
        '</div></div>';
    }

    var bookmarks = S().getBookmarks();
    var bookmarksHtml = bookmarks.length ? (
      '<section class="home-section">' +
      '  <div class="section-header"><h2>Vos favoris & révisions enregistrées</h2></div>' +
      '  <div class="level-grid">' +
      bookmarks.map(function (b) {
        return '<div class="level-card" data-nav="' + M().escapeHtml(b.route) + '">' +
          '<div class="level-card-top"><span class="level-badge" style="font-size:0.96rem;">' + M().escapeHtml(b.title) + '</span><span class="level-tag">' + M().escapeHtml(b.type) + '</span></div>' +
          '<div class="level-desc" style="margin-bottom:0;">' + M().escapeHtml(b.sub) + '</div></div>';
      }).join('') +
      '  </div></section>'
    ) : '';

    return '<main class="page-shell">' +
      '<section class="hero-editorial">' +
      '  <div class="hero-kicker">Cours de l’Agrégé · Programme Officiel & Excellence</div>' +
      '  <h1 class="hero-title">Tout pour majorer en mathématiques, de la 6e à la Terminale Maths Expertes.</h1>' +
      '  <p class="hero-lead">Une encyclopédie complète sur fond blanc, claire et sans distraction : tous les cours rigoureusement démontrés, des exercices gradués jusqu’au niveau passerelle CPGE, un atelier d’entraînement infini et des annales intégrales du Brevet et du Bac entièrement rédigées et décomposées question par question.</p>' +
      '  <div class="hero-cta-row">' +
      '    <button class="btn btn-primary" data-nav="#/cours/tle-spe">Explorer les cours</button>' +
      '    <button class="btn btn-accent" data-nav="#/revision-brevet">🎮 Jeu Révision Brevet</button>' +
      '    <button class="btn btn-accent" data-nav="#/revision-bac">🏆 Jeu Révision Bac</button>' +
      '    <button class="btn btn-outline" data-nav="#/bac">Annales Bac</button>' +
      '    <button class="btn btn-outline" data-nav="#/brevet">Annales Brevet</button>' +
      '  </div>' +
      '  <div class="stats-strip">' +
      '    <div class="stat-cell"><span class="stat-value">' + totalCourses + '</span><span class="stat-label">Chapitres clairs (9 niveaux)</span></div>' +
      '    <div class="stat-cell"><span class="stat-value">' + totalEx + ' + ∞</span><span class="stat-label">Exercices gradués & générateur</span></div>' +
      '    <div class="stat-cell"><span class="stat-value">20 niveaux</span><span class="stat-label">Jeux Révision Brevet & Bac (vies + Boss)</span></div>' +
      '    <div class="stat-cell"><span class="stat-value">' + (totalBrevet + totalBac) + ' sujets</span><span class="stat-label">' + totalAnnaleQ + ' questions d’annales décomposées</span></div>' +
      '  </div>' +
      '</section>' +

      '<section class="home-section">' +
      '  <div class="section-header"><div><h2>🎮 Jeux de Révision — Brevet & Bac</h2><p class="section-sub">Révise en jouant : 10 niveaux progressifs + Boss Final, 3 vies (♥), séries combo, jokers, Mode Survie infini et Carnet d’erreurs.</p></div></div>' +
      '  <div class="annales-spotlight">' +
      '    <div class="spotlight-card" style="border-top:4px solid #1d4ed8;">' +
      '      <div>' +
      '        <div class="spotlight-kicker">Collège · 10 Niveaux + Boss · 80 questions DNB + Survie</div>' +
      '        <h3>🎮 Révision Brevet — L’Ascension du DNB</h3>' +
      '        <p style="font-size:0.9rem;color:var(--ink-secondary);">Fractions, arithmétique, proportionnalité, calcul littéral, fonctions, Pythagore, Thalès, trigonométrie, probabilités & Scratch — passe chaque niveau sans perdre tes vies et affronte le Boss Final Mention Très Bien !</p>' +
      '      </div>' +
      '      <div><button class="btn btn-primary btn-sm" data-nav="#/revision-brevet">Lancer Révision Brevet →</button></div>' +
      '    </div>' +
      '    <div class="spotlight-card" style="border-top:4px solid #7c3aed;">' +
      '      <div>' +
      '        <div class="spotlight-kicker">Terminale · 10 Niveaux + Boss · 80 questions Bac + Survie</div>' +
      '        <h3>🏆 Révision Bac — Objectif 20/20</h3>' +
      '        <p style="font-size:0.9rem;color:var(--ink-secondary);">Suites, limites, dérivation, ln/exp, intégrales & IPP, équations différentielles, espace 3D, probabilités, Maths Expertes (complexes, Bézout, matrices) — débloque les étoiles et vaincs le Jury du Bac !</p>' +
      '      </div>' +
      '      <div><button class="btn btn-accent btn-sm" data-nav="#/revision-bac">Lancer Révision Bac →</button></div>' +
      '    </div>' +
      '  </div>' +
      '</section>' +

      '<section class="home-section">' +
      '  <div class="section-header"><div><h2>Parcours par niveau</h2><p class="section-sub">Des cours clairs, progressifs et faciles à comprendre, avec exemples concrets, méthodes pas-à-pas, pièges à éviter et prolongements optionnels.</p></div></div>' +
      '  <div class="level-group-title">Collège · Cycle 3 & Cycle 4 (Objectif Mention Très Bien au Brevet)</div>' +
      '  <div class="level-grid">' + collegeLevels.map(levelCardHtml).join('') + '</div>' +
      '  <div class="level-group-title">Lycée Général · Tronc Commun, Spécialité & Maths Expertes (Objectif 20/20 au Bac & CPGE)</div>' +
      '  <div class="level-grid">' + lyceeLevels.map(levelCardHtml).join('') + '</div>' +
      '</section>' +

      '<section class="home-section">' +
      '  <div class="section-header"><div><h2>Annales intégrales rédigées & décomposées</h2><p class="section-sub">Chaque question est disséquée en 5 volets : Décodage stratégique, Coup de pouce, Rédaction modèle 20/20, Garde-fou et Vigilance jury. Mode Examen chronométré inclus.</p></div></div>' +
      '  <div class="annales-spotlight">' +
      '    <div class="spotlight-card">' +
      '      <div>' +
      '        <div class="spotlight-kicker">Diplôme National du Brevet · 2h00 · /100 pts</div>' +
      '        <h3>Annales du Brevet (DNB)</h3>' +
      '        <p style="font-size:0.9rem;color:var(--ink-secondary);">' + totalBrevet + ' sujets complets de 5 exercices chacun (Pythagore, Thalès, arithmétique, fonctions, probabilités, espace et Scratch), rédigés avec les phrases exactes attendues par les correcteurs.</p>' +
      '        <ul class="spotlight-list">' +
      (d.brevet || []).map(function (a) {
        return '<li data-nav="#/brevet/' + a.id + '"><span>' + M().escapeHtml(a.title) + '</span><span style="color:var(--accent);font-size:0.8rem;">Ouvrir →</span></li>';
      }).join('') +
      '        </ul>' +
      '      </div>' +
      '      <div><button class="btn btn-outline btn-sm" data-nav="#/brevet">Tous les sujets du Brevet →</button></div>' +
      '    </div>' +
      '    <div class="spotlight-card">' +
      '      <div>' +
      '        <div class="spotlight-kicker">Baccalauréat Général · 4h00 · /20 pts</div>' +
      '        <h3>Annales du Bac (Spécialité & Expertes)</h3>' +
      '        <p style="font-size:0.9rem;color:var(--ink-secondary);">' + totalBac + ' sujets complets couvrant Analyse, Suites, Espace 3D, Probabilités, Équations différentielles, IPP, Complexes, Arithmétique, Matrices et Chaînes de Markov.</p>' +
      '        <ul class="spotlight-list">' +
      (d.bac || []).map(function (a) {
        return '<li data-nav="#/bac/' + a.id + '"><span>' + M().escapeHtml(a.title) + '</span><span style="color:var(--accent);font-size:0.8rem;">Ouvrir →</span></li>';
      }).join('') +
      '        </ul>' +
      '      </div>' +
      '      <div><button class="btn btn-accent btn-sm" data-nav="#/bac">Tous les sujets du Bac →</button></div>' +
      '    </div>' +
      '  </div>' +
      '</section>' +

      bookmarksHtml +

      '<section class="home-section">' +
      '  <div class="section-header"><div><h2>Outils du Majorant</h2></div></div>' +
      '  <div class="level-grid">' +
      '    <div class="level-card" data-nav="#/methodes?tab=fiches">' +
      '      <div class="level-card-top"><span class="level-badge">Fiches Méthodes</span><span class="level-tag">' + ((d.methods && d.methods.methodSheets) || []).length + ' guides</span></div>' +
      '      <div class="level-desc">Logique, récurrence, absurde, étude de fonction, IPP, espace 3D, Bézout, rédaction Brevet, Python & Scratch.</div>' +
      '      <div class="level-meta"><span>Modèles prêts pour la copie</span><span>Ouvrir →</span></div>' +
      '    </div>' +
      '    <div class="level-card" data-nav="#/methodes?tab=formulaires">' +
      '      <div class="level-card-top"><span class="level-badge">Formulaires Complets</span><span class="level-tag">' + ((d.methods && d.methods.formulas) || []).length + ' tables</span></div>' +
      '      <div class="level-desc">Toutes les formules officielles de la 6e aux Maths Expertes réunies dans des tableaux clairs et imprimables.</div>' +
      '      <div class="level-meta"><span>Dérivées, primitives, trigo, 3D</span><span>Ouvrir →</span></div>' +
      '    </div>' +
      '    <div class="level-card" data-nav="#/methodes?tab=labo">' +
      '      <div class="level-card-top"><span class="level-badge">Laboratoire Interactif</span><span class="level-tag">4 outils</span></div>' +
      '      <div class="level-desc">Traceur de courbes/tangentes/intégrales, cercle trigonométrique & Moivre, loi binomiale, calculateur Euclide/Bézout/Matrices.</div>' +
      '      <div class="level-meta"><span>Manipulation visuelle directe</span><span>Ouvrir →</span></div>' +
      '    </div>' +
      '    <div class="level-card" data-nav="#/exercices?tab=generator">' +
      '      <div class="level-card-top"><span class="level-badge">Atelier d’Entraînement Infini</span><span class="level-tag">' + (window.THEOREME.generator ? window.THEOREME.generator.catalog.length : 18) + ' générateurs</span></div>' +
      '      <div class="level-desc">Générez des exercices paramétrés inédits (fractions, Pythagore, dérivées, IPP, complexes, Bézout, matrices) avec corrigés rédigés automatiquement.</div>' +
      '      <div class="level-meta"><span>Entraînement illimité</span><span>Lancer →</span></div>' +
      '    </div>' +
      '  </div>' +
      '</section>' +

      '<blockquote class="agreg-quote">' +
      '  <p>« En mathématiques, on ne majore pas en récitant des recettes : on majore en comprenant pourquoi chaque hypothèse d’un théorème est indispensable, en maîtrisant la rédaction irréprochable qui convainc le correcteur dès la première ligne, et en s’entraînant méthodiquement sur des problèmes complets. »</p>' +
      '  <footer>— Note pédagogique du Professeur Agrégé</footer>' +
      '</blockquote>' +
      '</main>';
  }

  function cleanBlockTitle(title) {
    return String(title || '')
      .replace(/^(Définition|Théorème|Propriété|Méthode|Exemple résolu|Exemple|Piège classique\s*&\s*Vigilance jury|Piège classique|Vigilance jury|Note de l['’]Agrégé|Prolongement)\s*[—–:\-]\s*/i, '')
      .trim();
  }

  function renderCourseBlock(b, isCollege) {
    if (!b) return '';
    var title = cleanBlockTitle(b.title);
    switch (b.type) {
      case 'prose':
        return '<div style="margin:0.8rem 0;">' + M().renderRichText(b.content) + '</div>';

      case 'definition':
        return '<div class="math-block block-definition">' +
          '<div class="math-block-head"><div class="math-block-title"><span class="math-block-kind">' + (isCollege ? 'À connaître' : 'Définition') + '</span>' + M().renderMathInline(title) + '</div></div>' +
          '<div>' + M().renderRichText(b.content) + '</div></div>';

      case 'theorem':
        return '<div class="math-block block-theorem">' +
          '<div class="math-block-head"><div class="math-block-title"><span class="math-block-kind">Théorème</span>' + M().renderMathInline(title) + '</div>' +
          (b.badge ? '<span class="meta-pill" style="background:#ffffff;color:var(--accent-deep);border-color:#bfdbfe;">' + M().escapeHtml(b.badge) + '</span>' : '') +
          '</div><div>' + M().renderRichText(b.content) + '</div></div>';

      case 'property':
        return '<div class="math-block block-property">' +
          '<div class="math-block-head"><div class="math-block-title"><span class="math-block-kind">' + (isCollege ? 'Règle clé' : 'Propriété') + '</span>' + M().renderMathInline(title) + '</div></div>' +
          '<div>' + M().renderRichText(b.content) + '</div></div>';

      case 'proof':
        return '<details class="math-details block-proof" data-proof-box>' +
          '<summary><span style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;"><span class="math-block-kind">' + (isCollege ? 'Pourquoi ça marche ?' : 'Démonstration') + '</span><span>' + M().renderMathInline(title || 'Preuve') + '</span>' +
          (b.exigible ? '<span class="meta-pill" style="background:#ffffff;color:var(--proof-color);border-color:#a7f3d0;">Exigible</span>' : '') +
          '</span></summary>' +
          '<div class="math-details-body">' + M().renderRichText(b.content) + '<span class="qed-mark" title="Ce qu’il fallait démontrer">□</span></div></details>';

      case 'method':
        return '<div class="math-block block-method">' +
          '<div class="math-block-head"><div class="math-block-title"><span class="math-block-kind">Méthode</span>' + M().renderMathInline(title) + '</div></div>' +
          (b.content ? '<div>' + M().renderRichText(b.content) + '</div>' : '') +
          (b.steps && b.steps.length ? '<ol class="method-steps">' + b.steps.map(function (st) { return '<li>' + M().renderRichText(st).replace(/^<p>|<\/p>$/g, '') + '</li>'; }).join('') + '</ol>' : '') +
          '</div>';

      case 'example':
        return '<div class="math-block block-example">' +
          '<div class="math-block-head"><div class="math-block-title"><span class="math-block-kind">Exemple</span>' + M().renderMathInline(title) + '</div></div>' +
          '<div class="example-statement">' + M().renderRichText(b.statement) + '</div>' +
          '<details class="math-details" style="margin:0.4rem 0 0;border-color:var(--border-light);"><summary style="padding:0.55rem 0.85rem;font-size:0.86rem;color:var(--accent-deep);">Voir la solution étape par étape</summary>' +
          '<div class="math-details-body">' + M().renderRichText(b.solution) + '</div></details></div>';

      case 'warning':
        return '<div class="math-block block-warning">' +
          '<div class="math-block-head"><div class="math-block-title"><span class="math-block-kind">' + (isCollege ? 'Attention au piège' : 'Piège classique') + '</span>' + M().renderMathInline(title || 'Erreur fréquente à éviter') + '</div></div>' +
          '<div>' + M().renderRichText(b.content) + '</div></div>';

      case 'agrege':
        return '<details class="math-details block-agrege" data-proof-box>' +
          '<summary><span style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;"><span class="math-block-kind">' + (isCollege ? 'Pour aller plus loin' : 'Approfondir · CPGE') + '</span><span>' + M().renderMathInline(title || 'Pour viser 20/20') + '</span></span></summary>' +
          '<div class="math-details-body">' + M().renderRichText(b.content) + '</div></details>';

      case 'code':
        return '<div class="code-block-wrap">' +
          '<div class="code-block-head"><span>' + M().escapeHtml(b.title || 'Algorithme') + '</span><span class="code-lang-badge">' + M().escapeHtml(b.lang || 'python') + '</span></div>' +
          '<pre class="code-pre"><code>' + M().highlightCode(b.code || '', b.lang || 'python') + '</code></pre>' +
          (b.explanation ? '<div class="code-explanation">' + M().renderRichText(b.explanation) + '</div>' : '') +
          '</div>';

      case 'variation':
        return M().renderVariationTable(b);

      case 'svg':
        return '<figure class="figure-card">' +
          (b.title ? '<div style="font-weight:600;font-size:0.9rem;margin-bottom:0.5rem;color:var(--ink-primary);">' + M().escapeHtml(b.title) + '</div>' : '') +
          (b.svg || '') +
          (b.caption ? '<figcaption class="figure-caption">' + M().renderRichText(b.caption).replace(/^<p>|<\/p>$/g, '') + '</figcaption>' : '') +
          '</figure>';

      default:
        return b.content ? '<div>' + M().renderRichText(b.content) + '</div>' : '';
    }
  }

  function renderCours() {
    var d = data();
    var levels = d.levels || [];
    var currentLvl = levelById(state.level) || levels[0];
    var isCollege = currentLvl && currentLvl.group === 'college';
    var lvlCourses = coursesByLevel(currentLvl.id);
    var chIndex = lvlCourses.findIndex(function (c) { return c.id === state.chapterId; });
    if (chIndex < 0) chIndex = 0;
    var ch = lvlCourses[chIndex];

    var levelStripHtml = '<div class="level-strip">' +
      levels.map(function (l, i) {
        var sep = (i > 0 && levels[i - 1].group !== l.group) ? '<span class="level-sep"></span>' : '';
        return sep + '<button class="level-pill ' + (l.id === currentLvl.id ? 'active' : '') + '" data-nav="#/cours/' + l.id + '">' + M().escapeHtml(l.short) + '</button>';
      }).join('') + '</div>';

    var sidebarHtml = '<aside class="sidebar">' +
      '<div class="sidebar-section">' +
      '  <div class="sidebar-label">' + M().escapeHtml(currentLvl.name) + ' (' + lvlCourses.length + ' chapitres)</div>' +
      lvlCourses.map(function (c) {
        var isDone = S().isChapterMastered(c.id);
        return '<button class="sidebar-item ' + (ch && c.id === ch.id ? 'active' : '') + '" data-nav="#/cours/' + currentLvl.id + '/' + c.id + '">' +
          '<span style="display:flex;gap:0.45rem;"><span class="sidebar-num">' + String(c.number).padStart(2, '0') + '</span><span>' + M().renderMathInline(c.title) + '</span></span>' +
          (isDone ? '<span class="check-dot" title="Maîtrisé">✓</span>' : '') +
          '</button>';
      }).join('') +
      '</div></aside>';

    if (!ch) {
      return '<main class="page-shell">' + levelStripHtml + '<p>Aucun chapitre disponible pour ce niveau.</p></main>';
    }

    var mastered = S().isChapterMastered(ch.id);
    var bmKey = 'course:' + ch.id;
    var bookmarked = S().isBookmarked(bmKey);
    var linkedExCount = (d.exercises || []).filter(function (e) { return e.chapterId === ch.id; }).length;
    var prevCh = chIndex > 0 ? lvlCourses[chIndex - 1] : null;
    var nextCh = chIndex < lvlCourses.length - 1 ? lvlCourses[chIndex + 1] : null;

    var articleHtml = '<article class="course-article">' +
      '<div class="course-header">' +
      '  <div class="breadcrumb">' +
      '    <span>' + M().escapeHtml(currentLvl.cycle) + '</span><span>·</span><span>' + M().escapeHtml(currentLvl.name) + '</span><span>·</span><span>Chapitre ' + ch.number + '</span>' +
      '  </div>' +
      '  <h1>' + M().renderMathInline(ch.title) + '</h1>' +
      '  <p class="course-subtitle">' + M().renderMathInline(ch.subtitle || '') + '</p>' +
      '  <div class="course-toolbar">' +
      '    <div class="meta-pills">' +
      '      <span class="meta-pill">⏱ ' + M().escapeHtml(ch.duration || '2h') + '</span>' +
      '      <span class="meta-pill">' + (ch.sections || []).length + ' parties</span>' +
      '    </div>' +
      '    <div style="display:flex;flex-wrap:wrap;gap:0.45rem;">' +
      '      <button class="btn btn-sm ' + (mastered ? 'btn-success-soft' : 'btn-outline') + '" id="toggle-mastered-btn" data-id="' + ch.id + '">' + (mastered ? '✓ Maîtrisé' : 'Marquer maîtrisé') + '</button>' +
      '      <button class="btn btn-sm btn-outline" id="toggle-bookmark-btn">' + (bookmarked ? '★ Enregistré' : '☆ Favori') + '</button>' +
      '      <button class="btn btn-sm btn-outline" id="expand-all-proofs-btn">Déplier tout</button>' +
      '      <button class="btn btn-sm btn-outline" id="print-page-btn">Imprimer</button>' +
      (linkedExCount > 0 ? '<button class="btn btn-sm btn-accent" data-nav="#/exercices?tab=bank&level=' + ch.level + '&chapter=' + ch.id + '">Exercices (' + linkedExCount + ') →</button>' : '') +
      '      <button class="btn btn-sm btn-outline" data-nav="#/revision-' + (isCollege ? 'brevet' : 'bac') + '">' + (isCollege ? '🎮 Jeu Brevet' : '🏆 Jeu Bac') + '</button>' +
      '    </div>' +
      '  </div>' +
      '</div>' +

      '<div class="objectives-box"><div class="objectives-grid">' +
      '  <div><h4>' + (isCollege ? 'Ce que tu vas savoir faire' : 'Objectifs du chapitre') + '</h4><ul>' + (ch.objectives || []).map(function (o) { return '<li>' + M().renderRichText(o).replace(/^<p>|<\/p>$/g, '') + '</li>'; }).join('') + '</ul></div>' +
      '  <div><h4>' + (isCollege ? 'Ce qu’il faut déjà connaître' : 'Prérequis utiles') + '</h4><ul>' + (ch.prerequisites || []).map(function (p) { return '<li>' + M().renderRichText(p).replace(/^<p>|<\/p>$/g, '') + '</li>'; }).join('') + '</ul></div>' +
      '</div></div>' +

      (ch.agregIntro ? '<div class="agreg-intro"><div class="agreg-intro-label">' + (isCollege ? 'L’essentiel en 30 secondes' : 'L’idée clé du chapitre') + '</div>' + M().renderRichText(ch.agregIntro) + '</div>' : '') +

      '<div class="course-toc-inline">' +
      (ch.sections || []).map(function (sec) {
        return '<a class="toc-chip" href="#/cours/' + currentLvl.id + '/' + ch.id + '#' + sec.id + '">' + M().renderMathInline(sec.title) + '</a>';
      }).join('') +
      '</div>' +

      (ch.sections || []).map(function (sec) {
        return '<section class="course-section" id="' + M().escapeHtml(sec.id) + '">' +
          '<h2 class="course-section-title">' + M().renderMathInline(sec.title) + '</h2>' +
          (sec.blocks || []).map(function (blk) { return renderCourseBlock(blk, isCollege); }).join('') +
          '</section>';
      }).join('') +

      (ch.summary && ch.summary.length ? '<div class="summary-card"><h3>' + (isCollege ? 'À retenir par cœur' : 'L’essentiel à retenir pour le jour J') + '</h3><ul>' +
        ch.summary.map(function (s) { return '<li>' + M().renderRichText(s).replace(/^<p>|<\/p>$/g, '') + '</li>'; }).join('') +
        '</ul></div>' : '') +

      '<div style="display:flex;justify-content:space-between;gap:1rem;margin-top:2rem;padding-top:1.5rem;border-top:1px solid var(--border-default);flex-wrap:wrap;">' +
      (prevCh ? '<button class="btn btn-outline" data-nav="#/cours/' + currentLvl.id + '/' + prevCh.id + '">← Ch. ' + prevCh.number + ' : ' + M().escapeHtml(prevCh.title) + '</button>' : '<span></span>') +
      (nextCh ? '<button class="btn btn-primary" data-nav="#/cours/' + currentLvl.id + '/' + nextCh.id + '">Ch. ' + nextCh.number + ' : ' + M().escapeHtml(nextCh.title) + ' →</button>' : '<span></span>') +
      '</div>' +
      '</article>';

    return '<main class="page-shell">' + levelStripHtml + '<div class="split-layout">' + sidebarHtml + articleHtml + '</div></main>';
  }

  function renderExercices() {
    var d = data();
    var subtabs = '<div class="subtab-bar">' +
      '<button class="subtab-btn ' + (state.exTab === 'bank' ? 'active' : '') + '" data-extab="bank">Banque graduée (' + (d.exercises || []).length + ' exercices)</button>' +
      '<button class="subtab-btn ' + (state.exTab === 'generator' ? 'active' : '') + '" data-extab="generator">Atelier d’entraînement infini (Générateur)</button>' +
      '</div>';

    if (state.exTab === 'generator') {
      var cats = window.THEOREME.generator.catalog;
      if (!state.genItems.length) {
        state.genItems = [window.THEOREME.generator.generateById(state.genSelectedId)];
      }
      var genBody = '<div class="filter-bar">' +
        '<select id="gen-topic-select" class="filter-select" style="min-width:290px;">' +
        cats.map(function (g) {
          return '<option value="' + g.id + '" ' + (g.id === state.genSelectedId ? 'selected' : '') + '>[' + g.level + '] ' + M().escapeHtml(g.title) + '</option>';
        }).join('') +
        '</select>' +
        '<button class="btn btn-primary btn-sm" id="gen-one-btn">Nouvel exercice</button>' +
        '<button class="btn btn-outline btn-sm" id="gen-sheet-btn">Feuille de 5 exercices variés</button>' +
        '<button class="btn btn-outline btn-sm" id="print-page-btn">Imprimer la feuille</button>' +
        '</div>' +
        '<div class="exercise-list">' +
        state.genItems.map(function (it, idx) {
          return '<div class="exercise-card">' +
            '<div class="exercise-card-head">' +
            '  <div><div class="exercise-title">Exercice ' + (idx + 1) + ' — ' + M().escapeHtml(it.title) + '</div>' +
            '  <div class="badge-row"><span class="tag-chip">' + M().escapeHtml(it.level) + '</span><span class="tag-chip">Généré aléatoirement</span></div></div>' +
            '</div>' +
            '<div class="exercise-body">' + M().renderRichText(it.statement) + '</div>' +
            '<details class="math-details"><summary style="padding:0.65rem 1rem;font-size:0.88rem;color:var(--prop-color);">Coup de pouce méthodologique</summary><div class="math-details-body">' + M().renderRichText(it.hint) + '</div></details>' +
            '<details class="math-details block-proof"><summary style="padding:0.65rem 1rem;font-size:0.88rem;color:var(--proof-color);">Corrigé intégral rédigé étape par étape</summary><div class="math-details-body">' + M().renderRichText(it.solution) + '</div></details>' +
            '</div>';
        }).join('') +
        '</div>';

      return '<main class="page-shell narrow">' +
        '<h1>Exercices & Entraînement</h1>' +
        '<p class="section-sub" style="margin-bottom:1.25rem;">Entraînez-vous à l’infini sur des exercices paramétrés, tous vérifiés et rédigés étape par étape.</p>' +
        subtabs + genBody + '</main>';
    }

    // Bank mode
    var levels = d.levels || [];
    var allExercises = d.exercises || [];
    var countByLvl = {};
    var countByCh = {};
    allExercises.forEach(function (ex) {
      countByLvl[ex.level] = (countByLvl[ex.level] || 0) + 1;
      countByCh[ex.chapterId] = (countByCh[ex.chapterId] || 0) + 1;
    });

    var availChapters = (d.courses || []).filter(function (c) {
      return state.exFilterLevel === 'all' || c.level === state.exFilterLevel;
    });
    var qNorm = state.exFilterQuery.toLowerCase().trim();
    var diffMap = d.difficultyLabels || {};
    var chapterMap = {};
    (d.courses || []).forEach(function (c) { chapterMap[c.id] = c; });
    var levelRank = {};
    levels.forEach(function (l, idx) { levelRank[l.id] = idx; });

    var filtered = allExercises.filter(function (ex) {
      if (state.exFilterLevel !== 'all' && ex.level !== state.exFilterLevel) return false;
      if (state.exFilterChapter !== 'all' && ex.chapterId !== state.exFilterChapter) return false;
      if (state.exFilterDiff !== 'all' && String(ex.difficulty) !== state.exFilterDiff) return false;
      var st = S().getExerciseStatus(ex.id);
      if (state.exFilterStatus === 'done' && st !== 'done') return false;
      if (state.exFilterStatus === 'review' && st !== 'review') return false;
      if (state.exFilterStatus === 'todo' && st === 'done') return false;
      if (qNorm) {
        var hay = (ex.title + ' ' + ex.statement + ' ' + (ex.tags || []).join(' ')).toLowerCase();
        if (hay.indexOf(qNorm) === -1) return false;
      }
      return true;
    }).sort(function (a, b) {
      var la = levelRank[a.level] !== undefined ? levelRank[a.level] : 99;
      var lb = levelRank[b.level] !== undefined ? levelRank[b.level] : 99;
      if (la !== lb) return la - lb;
      var ca = chapterMap[a.chapterId] ? chapterMap[a.chapterId].number : 999;
      var cb = chapterMap[b.chapterId] ? chapterMap[b.chapterId].number : 999;
      if (ca !== cb) return ca - cb;
      return (a.difficulty || 0) - (b.difficulty || 0);
    });

    var exLevelStrip = '<div class="level-strip">' +
      '<button class="level-pill ' + (state.exFilterLevel === 'all' ? 'active' : '') + '" data-ex-lvl="all">Tous (' + allExercises.length + ')</button>' +
      levels.map(function (l, i) {
        var sep = (i > 0 && levels[i - 1].group !== l.group) ? '<span class="level-sep"></span>' : '';
        return sep + '<button class="level-pill ' + (state.exFilterLevel === l.id ? 'active' : '') + '" data-ex-lvl="' + l.id + '">' + M().escapeHtml(l.short) + ' (' + (countByLvl[l.id] || 0) + ')</button>';
      }).join('') +
      '</div>';

    var filtersHtml = '<div class="filter-bar">' +
      '<select id="ex-f-level" class="filter-select">' +
      '  <option value="all">Tous les niveaux (' + allExercises.length + ' exos)</option>' +
      levels.map(function (l) {
        return '<option value="' + l.id + '" ' + (state.exFilterLevel === l.id ? 'selected' : '') + '>' + M().escapeHtml(l.name) + ' (' + (countByLvl[l.id] || 0) + ')</option>';
      }).join('') +
      '</select>' +
      '<select id="ex-f-chapter" class="filter-select" style="max-width:270px;">' +
      '  <option value="all">Tous les chapitres</option>' +
      availChapters.map(function (c) {
        return '<option value="' + c.id + '" ' + (state.exFilterChapter === c.id ? 'selected' : '') + '>[' + c.level + '] Ch.' + c.number + ' ' + M().escapeHtml(c.title.slice(0, 30)) + ' (' + (countByCh[c.id] || 0) + ')</option>';
      }).join('') +
      '</select>' +
      '<select id="ex-f-diff" class="filter-select">' +
      '  <option value="all">Toutes difficultés</option>' +
      '  <option value="1" ' + (state.exFilterDiff === '1' ? 'selected' : '') + '>★ Socle</option>' +
      '  <option value="2" ' + (state.exFilterDiff === '2' ? 'selected' : '') + '>★★ Classique Examen</option>' +
      '  <option value="3" ' + (state.exFilterDiff === '3' ? 'selected' : '') + '>★★★ Approfondissement</option>' +
      '  <option value="4" ' + (state.exFilterDiff === '4' ? 'selected' : '') + '>★★★★ Défi Majorant</option>' +
      '</select>' +
      '<select id="ex-f-status" class="filter-select">' +
      '  <option value="all">Tous statuts</option>' +
      '  <option value="todo" ' + (state.exFilterStatus === 'todo' ? 'selected' : '') + '>À faire</option>' +
      '  <option value="done" ' + (state.exFilterStatus === 'done' ? 'selected' : '') + '>Faits (✓)</option>' +
      '  <option value="review" ' + (state.exFilterStatus === 'review' ? 'selected' : '') + '>À revoir</option>' +
      '</select>' +
      '<input id="ex-f-query" class="filter-input" type="search" placeholder="Filtrer par mot-clé (ex: IPP, Bézout, Thalès…)" value="' + M().escapeHtml(state.exFilterQuery) + '" />' +
      '</div>';

    var visibleList = filtered.slice(0, state.exVisibleCount);
    var remaining = filtered.length - visibleList.length;

    var listHtml = visibleList.length ? visibleList.map(function (ex) {
      var dl = diffMap[ex.difficulty] || { label: 'Classique', stars: '★★', cls: 'diff-2' };
      var st = S().getExerciseStatus(ex.id);
      var ch = chapterMap[ex.chapterId];
      var lvl = levelById(ex.level);
      return '<div class="exercise-card ' + (st === 'done' ? 'done' : '') + '" id="card-' + ex.id + '">' +
        '<div class="exercise-card-head">' +
        '  <div>' +
        '    <div class="exercise-title">' + M().renderMathInline(ex.title) + '</div>' +
        '    <div class="badge-row">' +
        '      <span class="diff-badge ' + dl.cls + '">' + dl.stars + ' ' + dl.label + '</span>' +
        '      <span class="tag-chip">' + M().escapeHtml(lvl ? lvl.short : ex.level) + '</span>' +
        (ch ? '<span class="tag-chip">Ch. ' + ch.number + '</span>' : '') +
        (ex.duration ? '<span class="tag-chip">⏱ ' + M().escapeHtml(ex.duration) + '</span>' : '') +
        (ex.tags || []).map(function (t) { return '<span class="tag-chip">' + M().escapeHtml(t) + '</span>'; }).join('') +
        '    </div>' +
        '  </div>' +
        '  <div style="display:flex;gap:0.35rem;">' +
        (ch ? '<button class="btn btn-ghost btn-sm" data-nav="#/cours/' + ch.level + '/' + ch.id + '">Revoir le cours</button>' : '') +
        '    <button class="btn btn-sm ' + (st === 'done' ? 'btn-success-soft' : 'btn-outline') + '" data-ex-status="' + ex.id + '" data-val="done">' + (st === 'done' ? '✓ Fait' : 'Fait') + '</button>' +
        '    <button class="btn btn-sm ' + (st === 'review' ? 'btn-outline' : 'btn-ghost') + '" style="' + (st === 'review' ? 'border-color:var(--method-color);color:var(--method-color);' : '') + '" data-ex-status="' + ex.id + '" data-val="review">À revoir</button>' +
        '  </div>' +
        '</div>' +
        '<div class="exercise-body">' + M().renderRichText(ex.statement) + '</div>' +
        (ex.hints || []).map(function (h, i) {
          return '<details class="math-details"><summary style="padding:0.58rem 0.95rem;font-size:0.86rem;color:var(--prop-color);">Coup de pouce ' + (i + 1) + '</summary><div class="math-details-body">' + M().renderRichText(h) + '</div></details>';
        }).join('') +
        '<details class="math-details block-proof"><summary style="padding:0.65rem 1rem;font-size:0.88rem;color:var(--proof-color);">Corrigé intégral rédigé (Copie modèle)</summary><div class="math-details-body">' +
        M().renderRichText(ex.solution) +
        (ex.agregNote ? '<div class="math-block block-agrege" style="margin:0.85rem 0 0;"><div class="math-block-head"><div class="math-block-title"><span class="math-block-kind">Note de l’Agrégé</span></div></div>' + M().renderRichText(ex.agregNote) + '</div>' : '') +
        '</div></details>' +
        '</div>';
    }).join('') : '<div class="lab-card" style="text-align:center;color:var(--ink-muted);">Aucun exercice ne correspond à ces filtres. Essayez d’élargir votre sélection ou passez à l’Atelier Infini !</div>';

    var pagerHtml = remaining > 0 ? (
      '<div style="display:flex;justify-content:center;gap:0.75rem;margin-top:1.5rem;flex-wrap:wrap;">' +
      '  <button class="btn btn-primary" id="ex-load-more-btn">Afficher ' + Math.min(20, remaining) + ' exercices supplémentaires (' + remaining + ' restants)</button>' +
      '  <button class="btn btn-outline" id="ex-load-all-btn">Tout afficher (' + filtered.length + ')</button>' +
      '</div>'
    ) : '';

    return '<main class="page-shell narrow">' +
      '<div class="section-header"><div><h1>Exercices gradués & Entraînement</h1><p class="section-sub">Du socle fondamental aux défis Majorant / passerelle CPGE — ' + visibleList.length + ' affiché(s) sur ' + filtered.length + ' exercice(s) correspondant(s).</p></div></div>' +
      subtabs + exLevelStrip + filtersHtml + '<div class="exercise-list">' + listHtml + '</div>' + pagerHtml + '</main>';
  }

  function renderAnnaleView(kind) {
    var list = kind === 'brevet' ? (data().brevet || []) : (data().bac || []);
    var activeId = kind === 'brevet' ? state.brevetId : state.bacId;
    var annale = list.find(function (a) { return a.id === activeId; }) || list[0];
    if (!annale) return '<main class="page-shell"><p>Aucune annale chargée.</p></main>';

    if (kind === 'brevet') state.brevetId = annale.id;
    else state.bacId = annale.id;

    var sidebarHtml = '<aside class="sidebar">' +
      '<div class="sidebar-section">' +
      '  <div class="sidebar-label">' + (kind === 'brevet' ? 'Annales du Brevet (DNB)' : 'Annales du Bac') + ' (' + list.length + ' sujets)</div>' +
      list.map(function (a, i) {
        var sc = S().getAnnaleTotalScore(a.id);
        return '<button class="sidebar-item ' + (a.id === annale.id ? 'active' : '') + '" data-nav="#/' + kind + '/' + a.id + '">' +
          '<span style="display:flex;gap:0.45rem;"><span class="sidebar-num">S' + (i + 1) + '</span><span>' + M().escapeHtml(a.title) + '</span></span>' +
          (sc.graded > 0 ? '<span class="check-dot">' + sc.earned + '/' + a.totalPoints + '</span>' : '') +
          '</button>';
      }).join('') +
      '</div>' +
      '<div class="sidebar-section">' +
      '  <div class="sidebar-label">Exercices de ce sujet</div>' +
      (annale.exercises || []).map(function (ex) {
        return '<a class="sidebar-item" href="#/' + kind + '/' + annale.id + '#ex-' + ex.number + '" style="text-decoration:none;">' +
          '<span><strong>Ex. ' + ex.number + '</strong> — ' + M().escapeHtml(ex.title) + '</span>' +
          '<span class="sidebar-num">' + ex.points + ' pts</span></a>';
      }).join('') +
      '</div></aside>';

    var scoreInfo = S().getAnnaleTotalScore(annale.id);
    var clockVal = (state.timerExamKey === annale.id && state.timerRemaining > 0)
      ? state.timerRemaining
      : (annale.durationMinutes || 120) * 60;

    var bmKey = kind + ':' + annale.id;
    var bookmarked = S().isBookmarked(bmKey);

    var bodyHtml = '<div style="min-width:0;">' +
      '<div class="exam-hero">' +
      '  <div class="breadcrumb"><span>' + M().escapeHtml(annale.track) + '</span><span>·</span><span>' + M().escapeHtml(annale.session) + '</span></div>' +
      '  <h1>' + M().escapeHtml(annale.title) + '</h1>' +
      '  <div class="exam-meta-grid">' +
      '    <span><strong>Durée :</strong> ' + Math.floor(annale.durationMinutes / 60) + 'h' + String(annale.durationMinutes % 60).padStart(2, '0') + '</span>' +
      '    <span><strong>Barème :</strong> /' + annale.totalPoints + ' points</span>' +
      '    <span><strong>Niveau :</strong> ' + M().escapeHtml(annale.difficulty) + '</span>' +
      '    <span><strong>Exercices :</strong> ' + (annale.exercises || []).length + ' exercices complets</span>' +
      '  </div>' +
      '  <div class="badge-row" style="margin-bottom:0.9rem;">' + (annale.themes || []).map(function (t) { return '<span class="tag-chip">' + M().escapeHtml(t) + '</span>'; }).join('') + '</div>' +
      '  <div class="agreg-intro" style="margin-bottom:0;"><div class="agreg-intro-label">Stratégie globale du Professeur Agrégé</div>' + M().renderRichText(annale.overview) + '</div>' +
      '</div>' +

      '<div class="exam-timer-bar no-print">' +
      '  <div style="display:flex;align-items:center;gap:0.75rem;flex-wrap:wrap;">' +
      '    <span class="timer-clock" id="exam-clock-display">' + formatTimer(clockVal) + '</span>' +
      '    <button class="btn btn-sm ' + (state.timerRunning ? 'btn-outline' : 'btn-primary') + '" id="timer-toggle-btn">' + (state.timerRunning ? 'Pause chrono' : 'Mode Examen (Chrono)') + '</button>' +
      '    <button class="btn btn-sm btn-ghost" id="timer-reset-btn">Réinit.</button>' +
      '  </div>' +
      '  <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">' +
      '    <span class="score-pill" id="annale-score-display">Auto-note : ' + scoreInfo.earned + ' / ' + annale.totalPoints + '</span>' +
      '    <button class="btn btn-sm btn-outline" id="toggle-reveal-all-btn">' + (state.examRevealAll ? 'Replier corrigés' : 'Tout décomposer') + '</button>' +
      '    <button class="btn btn-sm btn-outline" id="toggle-annale-bm-btn">' + (bookmarked ? '★ Favori' : '☆ Favori') + '</button>' +
      '    <button class="btn btn-sm btn-outline" id="print-page-btn">Imprimer / PDF</button>' +
      '  </div>' +
      '</div>' +

      (annale.exercises || []).map(function (ex) {
        return '<section class="annale-exercise" id="ex-' + ex.number + '">' +
          '<div class="annale-ex-header">' +
          '  <div>' +
          '    <div class="annale-ex-num">Exercice ' + ex.number + ' · ' + ex.points + ' points · Conseillé : ' + M().escapeHtml(ex.recommendedTime || '30 min') + '</div>' +
          '    <h2 style="margin:0.2rem 0 0;font-size:1.25rem;">' + M().renderMathInline(ex.title) + '</h2>' +
          '  </div>' +
          '  <div class="badge-row">' + (ex.themes || []).map(function (t) { return '<span class="tag-chip">' + M().escapeHtml(t) + '</span>'; }).join('') + '</div>' +
          '</div>' +
          (ex.context ? '<div class="annale-ex-context">' + M().renderRichText(ex.context) +
            (ex.svg ? '<div class="figure-card" style="margin:1rem 0 0;">' + ex.svg + '</div>' : '') + '</div>' : '') +
          (ex.questions || []).map(function (q, qIdx) {
            var qKey = 'e' + ex.number + '_q' + qIdx;
            var savedScore = S().getQuestionScore(annale.id, qKey);
            var stepOptions = [];
            var pts = Number(q.points) || 1;
            var step = pts <= 2 ? 0.25 : (pts <= 5 ? 0.5 : 1);
            for (var v = 0; v <= pts + 0.001; v += step) {
              var vr = Math.round(v * 100) / 100;
              stepOptions.push('<option value="' + vr + '" ' + (savedScore === vr ? 'selected' : '') + '>' + vr + ' / ' + pts + '</option>');
            }
            var openAttr = state.examRevealAll ? 'open' : '';
            return '<div class="question-item">' +
              '<div class="question-head">' +
              '  <span class="question-label">Question ' + M().escapeHtml(q.label) + '</span>' +
              '  <span class="question-pts">' + q.points + ' pt' + (q.points > 1 ? 's' : '') + '</span>' +
              '</div>' +
              '<div class="question-statement">' + M().renderRichText(q.statement) + '</div>' +

              '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.4rem;">' +
              '  <span style="font-size:0.78rem;color:var(--ink-muted);">Décomposition de l’Agrégé :</span>' +
              '  <label class="self-grade-row no-print">Ma note :' +
              '    <select class="self-grade-select" data-annale="' + annale.id + '" data-qkey="' + qKey + '" data-total="' + annale.totalPoints + '">' +
              '      <option value="">—</option>' + stepOptions.join('') +
              '    </select>' +
              '  </label>' +
              '</div>' +

              '<details class="math-details" ' + openAttr + ' style="border-left:3px solid var(--method-color);background:var(--method-bg);margin:0.45rem 0;">' +
              '  <summary style="padding:0.55rem 0.9rem;font-size:0.86rem;color:#92400e;">1. Décodage de l’énoncé (Ce qu’il faut repérer immédiatement)</summary>' +
              '  <div class="math-details-body">' + M().renderRichText(q.decoding) + '</div>' +
              '</details>' +

              (q.hint ? '<details class="math-details" ' + openAttr + ' style="border-left:3px solid var(--prop-color);background:var(--prop-bg);margin:0.45rem 0;">' +
              '  <summary style="padding:0.55rem 0.9rem;font-size:0.86rem;color:var(--prop-color);">2. Coup de pouce méthodologique</summary>' +
              '  <div class="math-details-body">' + M().renderRichText(q.hint) + '</div>' +
              '</details>' : '') +

              '<details class="math-details block-proof" ' + openAttr + ' style="margin:0.45rem 0;">' +
              '  <summary style="padding:0.62rem 0.9rem;font-size:0.88rem;color:var(--proof-color);">3. Rédaction modèle intégrale (' + (kind === 'brevet' ? '100/100' : '20/20') + ')</summary>' +
              '  <div class="math-details-body">' + M().renderRichText(q.solution) +
              (q.verification ? '<div class="decomp-panel panel-verif"><div class="panel-heading" style="color:var(--accent-deep);">Garde-fou & Vérification rapide</div>' + M().renderRichText(q.verification) + '</div>' : '') +
              '  </div>' +
              '</details>' +

              (q.pitfalls ? '<details class="math-details" ' + openAttr + ' style="border-left:3px solid var(--warn-color);background:var(--warn-bg);margin:0.45rem 0;">' +
              '  <summary style="padding:0.55rem 0.9rem;font-size:0.86rem;color:var(--warn-color);">4. Vigilance jury & Pièges qui coûtent des points</summary>' +
              '  <div class="math-details-body">' + M().renderRichText(q.pitfalls) + '</div>' +
              '</details>' : '') +
              '</div>';
          }).join('') +
          '</section>';
      }).join('') +
      '</div>';

    return '<main class="page-shell"><div class="split-layout">' + sidebarHtml + bodyHtml + '</div></main>';
  }

  function renderMethodes() {
    var mData = (data().methods) || { methodSheets: [], formulas: [] };
    var subtabs = '<div class="subtab-bar">' +
      '<button class="subtab-btn ' + (state.methodTab === 'fiches' ? 'active' : '') + '" data-mtab="fiches">Fiches Méthodes (' + (mData.methodSheets || []).length + ')</button>' +
      '<button class="subtab-btn ' + (state.methodTab === 'formulaires' ? 'active' : '') + '" data-mtab="formulaires">Formulaires complets (' + (mData.formulas || []).length + ')</button>' +
      '<button class="subtab-btn ' + (state.methodTab === 'labo' ? 'active' : '') + '" data-mtab="labo">Laboratoire Interactif (4 outils)</button>' +
      '</div>';

    if (state.methodTab === 'labo') {
      var labTabs = '<div class="level-strip" style="margin-top:0.5rem;">' +
        '<button class="level-pill ' + (state.labTab === 'plotter' ? 'active' : '') + '" data-lab="plotter">Traceur, Tangente & Intégrale</button>' +
        '<button class="level-pill ' + (state.labTab === 'trigo' ? 'active' : '') + '" data-lab="trigo">Cercle Trigonométrique & Complexes</button>' +
        '<button class="level-pill ' + (state.labTab === 'binomial' ? 'active' : '') + '" data-lab="binomial">Loi Binomiale B(n, p)</button>' +
        '<button class="level-pill ' + (state.labTab === 'expertes' ? 'active' : '') + '" data-lab="expertes">Maths Expertes : Euclide, Bézout & Matrices</button>' +
        '</div>';
      return '<main class="page-shell">' +
        '<h1>Méthodes, Formulaires & Laboratoire</h1>' +
        '<p class="section-sub" style="margin-bottom:1.25rem;">Les outils visuels et méthodologiques indispensables pour sécuriser chaque démonstration.</p>' +
        subtabs + labTabs + '<div class="lab-card" id="active-lab-mount"></div></main>';
    }

    if (state.methodTab === 'formulaires') {
      var formulasHtml = (mData.formulas || []).map(function (f) {
        return '<section class="lab-card" id="' + M().escapeHtml(f.id) + '">' +
          '<div class="section-header" style="margin-bottom:0.85rem;"><div><h2 style="font-size:1.25rem;">' + M().escapeHtml(f.title) + '</h2></div><span class="tag-chip">' + M().escapeHtml(f.levelGroup) + '</span></div>' +
          '<div class="prose-table-wrap"><table class="prose-table"><thead><tr><th>Expression / Notion</th><th>Formule / Résultat</th><th>Conditions / Domaine</th><th>Remarque de l’Agrégé</th></tr></thead><tbody>' +
          (f.rows || []).map(function (r) {
            return '<tr><td>' + M().renderMathInline(r.expr) + '</td><td><strong>' + M().renderMathInline(r.result) + '</strong></td><td>' + M().renderMathInline(r.domain || '—') + '</td><td style="font-size:0.85rem;color:var(--ink-secondary);">' + M().renderRichText(r.note || '').replace(/^<p>|<\/p>$/g, '') + '</td></tr>';
          }).join('') +
          '</tbody></table></div></section>';
      }).join('');

      return '<main class="page-shell">' +
        '<div class="section-header"><div><h1>Formulaires Complets (6e → Maths Expertes)</h1><p class="section-sub">L’intégralité des identités, dérivées, primitives, probabilités et théorèmes à connaître sur le bout des doigts.</p></div><button class="btn btn-outline btn-sm" id="print-page-btn">Imprimer / PDF</button></div>' +
        subtabs + formulasHtml + '</main>';
    }

    // Fiches méthodes
    var sheets = mData.methodSheets || [];
    var activeSheet = sheets.find(function (m) { return m.id === state.methodId; }) || sheets[0];
    if (!activeSheet) return '<main class="page-shell">' + subtabs + '<p>Aucune fiche méthode.</p></main>';
    state.methodId = activeSheet.id;

    var sidebar = '<aside class="sidebar"><div class="sidebar-section"><div class="sidebar-label">Fiches Méthodes du Majorant</div>' +
      sheets.map(function (m, idx) {
        return '<button class="sidebar-item ' + (m.id === activeSheet.id ? 'active' : '') + '" data-method-id="' + m.id + '">' +
          '<span style="display:flex;gap:0.45rem;"><span class="sidebar-num">' + String(idx + 1).padStart(2, '0') + '</span><span>' + M().escapeHtml(m.title) + '</span></span></button>';
      }).join('') +
      '</div></aside>';

    var detail = '<article class="course-article">' +
      '<div class="course-header">' +
      '  <div class="breadcrumb"><span>' + M().escapeHtml(activeSheet.category) + '</span><span>·</span><span>Niveaux : ' + (activeSheet.levels || []).join(', ') + '</span></div>' +
      '  <h1>' + M().escapeHtml(activeSheet.title) + '</h1>' +
      '  <p class="course-subtitle">' + M().renderRichText(activeSheet.summary).replace(/^<p>|<\/p>$/g, '') + '</p>' +
      '</div>' +
      '<div class="math-block block-method"><div class="math-block-head"><div class="math-block-title"><span class="math-block-kind">Protocole</span>Démarche étape par étape</div></div>' +
      '<ol class="method-steps">' + (activeSheet.steps || []).map(function (s) {
        return '<li><strong>' + M().escapeHtml(s.title) + '</strong> — ' + M().renderRichText(s.content).replace(/^<p>|<\/p>$/g, '') + '</li>';
      }).join('') + '</ol></div>' +
      (activeSheet.template ? '<div class="math-block block-definition"><div class="math-block-head"><div class="math-block-title"><span class="math-block-kind">Modèle 20/20</span>Trame de rédaction canonique pour la copie</div></div>' + M().renderRichText(activeSheet.template) + '</div>' : '') +
      (activeSheet.pitfalls && activeSheet.pitfalls.length ? '<div class="math-block block-warning"><div class="math-block-head"><div class="math-block-title"><span class="math-block-kind">Vigilance Jury</span>Erreurs classiques à bannir</div></div><ul>' + activeSheet.pitfalls.map(function (p) { return '<li>' + M().renderRichText(p).replace(/^<p>|<\/p>$/g, '') + '</li>'; }).join('') + '</ul></div>' : '') +
      (activeSheet.workedExample ? '<div class="math-block block-example"><div class="math-block-head"><div class="math-block-title"><span class="math-block-kind">Application modèle</span>Exemple entièrement rédigé</div></div><div class="example-statement">' + M().renderRichText(activeSheet.workedExample.statement) + '</div><div>' + M().renderRichText(activeSheet.workedExample.solution) + '</div></div>' : '') +
      '</article>';

    return '<main class="page-shell">' + subtabs + '<div class="split-layout">' + sidebar + detail + '</div></main>';
  }

  function renderSearchModal() {
    if (!state.searchOpen) return '';
    return '<div class="search-backdrop" id="search-backdrop">' +
      '<div class="search-modal" role="dialog" aria-label="Recherche globale">' +
      '  <div class="search-modal-head">' +
      '    <span style="color:var(--ink-muted);">⌕</span>' +
      '    <input id="global-search-input" class="search-modal-input" type="search" placeholder="Rechercher un théorème, un cours, un exercice, une annale (ex: Pythagore, TVI, IPP, Bézout, Markov)…" autofocus />' +
      '    <button class="btn btn-ghost btn-sm" id="close-search-btn">Échap</button>' +
      '  </div>' +
      '  <div class="search-results" id="global-search-results"></div>' +
      '</div></div>';
  }

  function updateSearchResults(q) {
    var box = document.getElementById('global-search-results');
    if (!box) return;
    var results = window.THEOREME.search.query(q, 24);
    if (!results.length) {
      box.innerHTML = '<div style="padding:1.5rem;text-align:center;color:var(--ink-muted);">Aucun résultat pour « ' + M().escapeHtml(q) + ' ».</div>';
      return;
    }
    box.innerHTML = results.map(function (r) {
      return '<button class="search-result-item" data-search-nav="' + M().escapeHtml(r.route) + '">' +
        '<div><div class="search-result-title">' + M().renderMathInline(r.title) + '</div><div class="search-result-sub">' + M().renderMathInline(r.sub) + '</div></div>' +
        '<span class="search-type-pill">' + M().escapeHtml(r.type) + '</span></button>';
    }).join('');
    box.querySelectorAll('[data-search-nav]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.searchOpen = false;
        navigate(btn.getAttribute('data-search-nav'));
      });
    });
  }

  function renderFooter() {
    return '<footer class="site-footer"><div class="footer-inner">' +
      '<span><strong>Théorème</strong> — Cours, Exercices & Annales Décomposées (6e → Terminale Maths Expertes) · Édition Professeur Agrégé</span>' +
      '<span>Raccourci recherche : <kbd class="search-kbd">Ctrl K</kbd> · Impression PDF disponible sur chaque cours et annale</span>' +
      '</div></footer>';
  }

  function renderApp() {
    var root = document.getElementById('app-root');
    if (!root) return;
    var mainHtml = '';
    if (state.view === 'cours') mainHtml = renderCours();
    else if (state.view === 'exercices') mainHtml = renderExercices();
    else if (state.view === 'revision-brevet') mainHtml = window.THEOREME.game ? window.THEOREME.game.render('brevet') : '<main class="page-shell"><p>Chargement du jeu…</p></main>';
    else if (state.view === 'revision-bac') mainHtml = window.THEOREME.game ? window.THEOREME.game.render('bac') : '<main class="page-shell"><p>Chargement du jeu…</p></main>';
    else if (state.view === 'brevet') mainHtml = renderAnnaleView('brevet');
    else if (state.view === 'bac') mainHtml = renderAnnaleView('bac');
    else if (state.view === 'methodes') mainHtml = renderMethodes();
    else mainHtml = renderHome();

    root.innerHTML = renderHeader() + mainHtml + renderFooter() + renderSearchModal();
    bindEvents();
  }

  function bindEvents() {
    if (state.view === 'revision-brevet' && window.THEOREME.game) {
      window.THEOREME.game.bind('brevet');
    } else if (state.view === 'revision-bac' && window.THEOREME.game) {
      window.THEOREME.game.bind('bac');
    }

    // Navigation buttons
    document.querySelectorAll('[data-nav]').forEach(function (el) {
      if (el.closest('#game-root-slot')) return;
      el.addEventListener('click', function () {
        navigate(el.getAttribute('data-nav'));
      });
    });

    // Mobile nav toggle
    var mobBtn = document.getElementById('toggle-mobile-nav');
    if (mobBtn) {
      mobBtn.addEventListener('click', function () {
        state.mobileNavOpen = !state.mobileNavOpen;
        var nav = document.querySelector('.primary-nav');
        if (nav) nav.classList.toggle('mobile-open', state.mobileNavOpen);
      });
    }

    // Search open/close
    var openSearch = document.getElementById('open-search-btn');
    if (openSearch) {
      openSearch.addEventListener('click', function () {
        state.searchOpen = true;
        renderApp();
        setTimeout(function () {
          var inp = document.getElementById('global-search-input');
          if (inp) { inp.focus(); updateSearchResults(''); }
        }, 15);
      });
    }
    var closeSearch = document.getElementById('close-search-btn');
    if (closeSearch) {
      closeSearch.addEventListener('click', function () { state.searchOpen = false; renderApp(); });
    }
    var backdrop = document.getElementById('search-backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', function (e) {
        if (e.target === backdrop) { state.searchOpen = false; renderApp(); }
      });
    }
    var searchInp = document.getElementById('global-search-input');
    if (searchInp) {
      updateSearchResults(searchInp.value);
      searchInp.addEventListener('input', function () { updateSearchResults(searchInp.value); });
    }

    // Print button
    document.querySelectorAll('#print-page-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('details.math-details').forEach(function (d) { d.open = true; });
        window.print();
      });
    });

    // Course actions
    var masterBtn = document.getElementById('toggle-mastered-btn');
    if (masterBtn) {
      masterBtn.addEventListener('click', function () {
        S().toggleChapterMastered(masterBtn.getAttribute('data-id'));
        renderApp();
      });
    }
    var bmBtn = document.getElementById('toggle-bookmark-btn');
    if (bmBtn) {
      bmBtn.addEventListener('click', function () {
        var ch = (data().courses || []).find(function (c) { return c.id === state.chapterId; });
        if (ch) {
          S().toggleBookmark('course:' + ch.id, {
            type: 'Cours',
            title: ch.title,
            sub: ch.level + ' · Ch. ' + ch.number,
            route: '#/cours/' + ch.level + '/' + ch.id
          });
          renderApp();
        }
      });
    }
    var expProofs = document.getElementById('expand-all-proofs-btn');
    if (expProofs) {
      expProofs.addEventListener('click', function () {
        var boxes = Array.prototype.slice.call(document.querySelectorAll('article details.math-details'));
        var anyClosed = boxes.some(function (b) { return !b.open; });
        boxes.forEach(function (b) { b.open = anyClosed; });
        expProofs.textContent = anyClosed ? 'Replier tout' : 'Déplier tout';
      });
    }

    // Exercises tabs & filters
    document.querySelectorAll('[data-extab]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.exTab = b.getAttribute('data-extab');
        renderApp();
      });
    });
    document.querySelectorAll('[data-ex-lvl]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.exFilterLevel = b.getAttribute('data-ex-lvl');
        state.exFilterChapter = 'all';
        state.exVisibleCount = 20;
        renderApp();
      });
    });
    var exLvl = document.getElementById('ex-f-level');
    if (exLvl) exLvl.addEventListener('change', function () { state.exFilterLevel = exLvl.value; state.exFilterChapter = 'all'; state.exVisibleCount = 20; renderApp(); });
    var exCh = document.getElementById('ex-f-chapter');
    if (exCh) exCh.addEventListener('change', function () { state.exFilterChapter = exCh.value; state.exVisibleCount = 20; renderApp(); });
    var exDiff = document.getElementById('ex-f-diff');
    if (exDiff) exDiff.addEventListener('change', function () { state.exFilterDiff = exDiff.value; state.exVisibleCount = 20; renderApp(); });
    var exStat = document.getElementById('ex-f-status');
    if (exStat) exStat.addEventListener('change', function () { state.exFilterStatus = exStat.value; state.exVisibleCount = 20; renderApp(); });
    var exQ = document.getElementById('ex-f-query');
    if (exQ) exQ.addEventListener('input', function () { state.exFilterQuery = exQ.value; state.exVisibleCount = 20; renderApp(); });

    var loadMoreBtn = document.getElementById('ex-load-more-btn');
    if (loadMoreBtn) {
      loadMoreBtn.addEventListener('click', function () {
        state.exVisibleCount += 20;
        renderApp();
      });
    }
    var loadAllBtn = document.getElementById('ex-load-all-btn');
    if (loadAllBtn) {
      loadAllBtn.addEventListener('click', function () {
        state.exVisibleCount = 9999;
        renderApp();
      });
    }

    document.querySelectorAll('[data-ex-status]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-ex-status');
        var val = b.getAttribute('data-val');
        var cur = S().getExerciseStatus(id);
        S().setExerciseStatus(id, cur === val ? '' : val);
        renderApp();
      });
    });

    // Generator controls
    var genSel = document.getElementById('gen-topic-select');
    if (genSel) {
      genSel.addEventListener('change', function () {
        state.genSelectedId = genSel.value;
        state.genItems = [window.THEOREME.generator.generateById(state.genSelectedId)];
        renderApp();
      });
    }
    var genOne = document.getElementById('gen-one-btn');
    if (genOne) {
      genOne.addEventListener('click', function () {
        state.genItems = [window.THEOREME.generator.generateById(state.genSelectedId)];
        renderApp();
      });
    }
    var genSheet = document.getElementById('gen-sheet-btn');
    if (genSheet) {
      genSheet.addEventListener('click', function () {
        var allIds = window.THEOREME.generator.catalog.map(function (c) { return c.id; });
        var shuffled = allIds.slice().sort(function () { return Math.random() - 0.5; });
        state.genItems = window.THEOREME.generator.generateSheet(shuffled.slice(0, 5), 5);
        renderApp();
      });
    }

    // Annale controls
    var timerToggle = document.getElementById('timer-toggle-btn');
    if (timerToggle) {
      timerToggle.addEventListener('click', function () {
        var list = state.view === 'brevet' ? data().brevet : data().bac;
        var activeId = state.view === 'brevet' ? state.brevetId : state.bacId;
        var annale = list.find(function (a) { return a.id === activeId; });
        if (!annale) return;
        if (state.timerRunning) {
          stopTimer();
        } else {
          state.examRevealAll = false;
          startTimer(annale);
        }
        renderApp();
      });
    }
    var timerReset = document.getElementById('timer-reset-btn');
    if (timerReset) {
      timerReset.addEventListener('click', function () {
        stopTimer();
        state.timerRemaining = 0;
        state.timerExamKey = null;
        renderApp();
      });
    }
    var revealAll = document.getElementById('toggle-reveal-all-btn');
    if (revealAll) {
      revealAll.addEventListener('click', function () {
        state.examRevealAll = !state.examRevealAll;
        renderApp();
      });
    }
    var annaleBm = document.getElementById('toggle-annale-bm-btn');
    if (annaleBm) {
      annaleBm.addEventListener('click', function () {
        var list = state.view === 'brevet' ? data().brevet : data().bac;
        var activeId = state.view === 'brevet' ? state.brevetId : state.bacId;
        var a = list.find(function (x) { return x.id === activeId; });
        if (a) {
          S().toggleBookmark(state.view + ':' + a.id, {
            type: state.view === 'brevet' ? 'Annale Brevet' : 'Annale Bac',
            title: a.title,
            sub: a.session,
            route: '#/' + state.view + '/' + a.id
          });
          renderApp();
        }
      });
    }
    document.querySelectorAll('.self-grade-select').forEach(function (sel) {
      sel.addEventListener('change', function () {
        var aId = sel.getAttribute('data-annale');
        var qk = sel.getAttribute('data-qkey');
        var tot = sel.getAttribute('data-total');
        S().setQuestionScore(aId, qk, sel.value);
        var sc = S().getAnnaleTotalScore(aId);
        var pill = document.getElementById('annale-score-display');
        if (pill) pill.textContent = 'Auto-note : ' + sc.earned + ' / ' + tot;
      });
    });

    // Method tabs & interactive labs
    document.querySelectorAll('[data-mtab]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.methodTab = b.getAttribute('data-mtab');
        renderApp();
      });
    });
    document.querySelectorAll('[data-method-id]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.methodId = b.getAttribute('data-method-id');
        renderApp();
      });
    });
    document.querySelectorAll('[data-lab]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.labTab = b.getAttribute('data-lab');
        renderApp();
      });
    });
    var labMount = document.getElementById('active-lab-mount');
    if (labMount && window.THEOREME.labs) {
      if (state.labTab === 'plotter') window.THEOREME.labs.mountPlotterLab(labMount);
      else if (state.labTab === 'trigo') window.THEOREME.labs.mountTrigoLab(labMount);
      else if (state.labTab === 'binomial') window.THEOREME.labs.mountBinomialLab(labMount);
      else if (state.labTab === 'expertes') window.THEOREME.labs.mountExpertesLab(labMount);
    }
  }

  // Global keyboard shortcuts (Ctrl+K / Escape)
  window.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      state.searchOpen = !state.searchOpen;
      renderApp();
      if (state.searchOpen) {
        setTimeout(function () {
          var inp = document.getElementById('global-search-input');
          if (inp) { inp.focus(); updateSearchResults(''); }
        }, 15);
      }
    } else if (e.key === 'Escape' && state.searchOpen) {
      state.searchOpen = false;
      renderApp();
    }
  });

  window.addEventListener('hashchange', parseHashAndRender);
  window.addEventListener('DOMContentLoaded', parseHashAndRender);

  window.THEOREME.ui = {
    init: parseHashAndRender,
    navigate: navigate
  };
})();
