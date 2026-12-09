(function () {
  window.THEOREME = window.THEOREME || {};

  function normalize(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  var cachedIndex = null;

  function buildIndex() {
    if (cachedIndex) return cachedIndex;
    var data = window.THEOREME_DATA || {};
    var levelMap = {};
    (data.levels || []).forEach(function (l) { levelMap[l.id] = l.name; });

    var items = [];

    // Courses & key theorems/definitions inside courses
    (data.courses || []).forEach(function (c) {
      var lvlName = levelMap[c.level] || c.level;
      var bodyText = [c.title, c.subtitle, c.agregIntro, (c.objectives || []).join(' '), (c.summary || []).join(' ')].join(' ');
      (c.sections || []).forEach(function (sec) {
        bodyText += ' ' + sec.title;
        (sec.blocks || []).forEach(function (b) {
          if (b.title) bodyText += ' ' + b.title;
          if (b.content) bodyText += ' ' + b.content.slice(0, 350);
          if ((b.type === 'theorem' || b.type === 'definition') && b.title) {
            items.push({
              type: b.type === 'theorem' ? 'Théorème' : 'Définition',
              title: b.title,
              sub: lvlName + ' · Ch. ' + c.number + ' — ' + c.title,
              route: '#/cours/' + c.level + '/' + c.id + '#' + sec.id,
              haystack: normalize(b.title + ' ' + (b.content || '') + ' ' + c.title + ' ' + lvlName),
              boost: 2
            });
          }
        });
      });
      items.push({
        type: 'Cours',
        title: 'Ch. ' + c.number + ' — ' + c.title,
        sub: lvlName + ' · ' + (c.subtitle || ''),
        route: '#/cours/' + c.level + '/' + c.id,
        haystack: normalize(bodyText + ' ' + lvlName),
        boost: 4
      });
    });

    // Exercises
    (data.exercises || []).forEach(function (ex) {
      var lvlName = levelMap[ex.level] || ex.level;
      items.push({
        type: 'Exercice',
        title: ex.title,
        sub: lvlName + ' · ' + (ex.tags || []).join(', '),
        route: '#/exercices?level=' + ex.level + '&ex=' + ex.id,
        haystack: normalize(ex.title + ' ' + ex.statement + ' ' + (ex.tags || []).join(' ') + ' ' + lvlName),
        boost: 2
      });
    });

    // Brevet Annales
    (data.brevet || []).forEach(function (a) {
      var exText = (a.exercises || []).map(function (e) { return e.title + ' ' + (e.themes || []).join(' '); }).join(' ');
      items.push({
        type: 'Annale Brevet',
        title: a.title,
        sub: a.session + ' · ' + (a.themes || []).slice(0, 4).join(', '),
        route: '#/brevet/' + a.id,
        haystack: normalize(a.title + ' ' + a.session + ' ' + exText + ' brevet dnb 3e'),
        boost: 3
      });
    });

    // Bac Annales
    (data.bac || []).forEach(function (a) {
      var exText = (a.exercises || []).map(function (e) { return e.title + ' ' + (e.themes || []).join(' '); }).join(' ');
      items.push({
        type: 'Annale Bac',
        title: a.title,
        sub: a.track + ' · ' + (a.themes || []).slice(0, 4).join(', '),
        route: '#/bac/' + a.id,
        haystack: normalize(a.title + ' ' + a.track + ' ' + exText + ' bac terminale'),
        boost: 3
      });
    });

    // Method Sheets
    ((data.methods && data.methods.methodSheets) || []).forEach(function (m) {
      items.push({
        type: 'Méthode',
        title: m.title,
        sub: m.category + ' · ' + (m.summary || '').slice(0, 80),
        route: '#/methodes?tab=fiches&id=' + m.id,
        haystack: normalize(m.title + ' ' + m.category + ' ' + m.summary),
        boost: 3
      });
    });

    // Formulas
    ((data.methods && data.methods.formulas) || []).forEach(function (f) {
      var rowText = (f.rows || []).map(function (r) { return r.expr + ' ' + r.result + ' ' + (r.note || ''); }).join(' ');
      items.push({
        type: 'Formulaire',
        title: f.title,
        sub: f.levelGroup,
        route: '#/methodes?tab=formulaires&id=' + f.id,
        haystack: normalize(f.title + ' ' + f.levelGroup + ' ' + rowText),
        boost: 2
      });
    });

    // Revision Games (Brevet & Bac)
    Object.keys(data.games || {}).forEach(function (examKey) {
      var g = data.games[examKey];
      if (!g) return;
      items.push({
        type: 'Jeu de révision',
        title: g.title,
        sub: g.examLabel + ' · 10 niveaux + Boss + Mode Survie',
        route: '#/revision-' + examKey,
        haystack: normalize(g.title + ' ' + g.subtitle + ' jeu revision ' + examKey + ' vies boss niveaux'),
        boost: 5
      });
      (g.levels || []).forEach(function (lvl) {
        items.push({
          type: 'Jeu · Niveau ' + lvl.number,
          title: lvl.title,
          sub: g.title + ' · ' + lvl.theme,
          route: '#/revision-' + examKey,
          haystack: normalize(lvl.title + ' ' + lvl.theme + ' ' + lvl.description + ' jeu revision ' + examKey),
          boost: 2
        });
      });
    });

    cachedIndex = items;
    return items;
  }

  function query(q, limit) {
    var norm = normalize(q);
    var idx = buildIndex();
    if (!norm) {
      return idx.filter(function (it) { return it.boost >= 3; }).slice(0, limit || 14);
    }
    var terms = norm.split(' ').filter(Boolean);
    var scored = [];
    for (var i = 0; i < idx.length; i++) {
      var item = idx[i];
      var allMatch = true;
      var score = item.boost;
      var titleNorm = normalize(item.title);
      for (var t = 0; t < terms.length; t++) {
        var term = terms[t];
        if (item.haystack.indexOf(term) === -1) {
          allMatch = false;
          break;
        }
        if (titleNorm.indexOf(term) !== -1) score += 6;
        else score += 1;
      }
      if (allMatch) {
        scored.push({ item: item, score: score });
      }
    }
    scored.sort(function (a, b) { return b.score - a.score; });
    return scored.slice(0, limit || 24).map(function (s) { return s.item; });
  }

  window.THEOREME.search = {
    query: query,
    invalidate: function () { cachedIndex = null; }
  };
})();
