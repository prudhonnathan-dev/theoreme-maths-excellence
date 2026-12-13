(function () {
  window.THEOREME = window.THEOREME || {};
  var STORAGE_KEY = 'theoreme_maths_state_v1';

  var memoryFallback = {
    masteredChapters: {},
    exerciseStatus: {},   // id -> 'done' | 'review'
    bookmarks: {},        // key -> { type, id, title, sub }
    annaleScores: {},     // annaleId -> { questionKey: number }
    gameProgress: {
      sound: true,
      freeMode: false,
      brevet: {
        unlockedLevel: 1,
        stars: {},        // levelId -> 1 | 2 | 3
        xp: 0,
        bestSurvival: 0,
        bestStreak: 0,
        badges: [],
        mistakes: []      // array of question ids
      },
      bac: {
        unlockedLevel: 1,
        stars: {},
        xp: 0,
        bestSurvival: 0,
        bestStreak: 0,
        badges: [],
        mistakes: []
      }
    }
  };

  function defaultExamGame() {
    return {
      unlockedLevel: 1,
      stars: {},
      xp: 0,
      bestSurvival: 0,
      bestStreak: 0,
      badges: [],
      mistakes: []
    };
  }

  function normalizeGame(gp) {
    gp = gp || {};
    function normExam(ex) {
      ex = ex || {};
      return {
        unlockedLevel: Math.max(1, Number(ex.unlockedLevel) || 1),
        stars: ex.stars && typeof ex.stars === 'object' ? ex.stars : {},
        xp: Number(ex.xp) || 0,
        bestSurvival: Number(ex.bestSurvival) || 0,
        bestStreak: Number(ex.bestStreak) || 0,
        badges: Array.isArray(ex.badges) ? ex.badges : [],
        mistakes: Array.isArray(ex.mistakes) ? ex.mistakes : []
      };
    }
    return {
      sound: gp.sound !== undefined ? !!gp.sound : true,
      freeMode: !!gp.freeMode,
      brevet: normExam(gp.brevet),
      bac: normExam(gp.bac)
    };
  }

  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(memoryFallback));
      var parsed = JSON.parse(raw);
      return {
        masteredChapters: parsed.masteredChapters || {},
        exerciseStatus: parsed.exerciseStatus || {},
        bookmarks: parsed.bookmarks || {},
        annaleScores: parsed.annaleScores || {},
        gameProgress: normalizeGame(parsed.gameProgress)
      };
    } catch (e) {
      return JSON.parse(JSON.stringify(memoryFallback));
    }
  }

  function saveState(state) {
    memoryFallback = state;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Sandboxed iframe without localStorage: keep in memory silently
    }
  }

  var state = loadState();

  function ensureExam(exam) {
    if (!state.gameProgress) state.gameProgress = normalizeGame({});
    if (!state.gameProgress[exam]) state.gameProgress[exam] = defaultExamGame();
    return state.gameProgress[exam];
  }

  window.THEOREME.storage = {
    isChapterMastered: function (id) {
      return !!state.masteredChapters[id];
    },
    toggleChapterMastered: function (id) {
      if (state.masteredChapters[id]) delete state.masteredChapters[id];
      else state.masteredChapters[id] = Date.now();
      saveState(state);
      return !!state.masteredChapters[id];
    },
    getMasteredCount: function () {
      return Object.keys(state.masteredChapters).length;
    },
    getExerciseStatus: function (id) {
      return state.exerciseStatus[id] || '';
    },
    setExerciseStatus: function (id, status) {
      if (!status) delete state.exerciseStatus[id];
      else state.exerciseStatus[id] = status;
      saveState(state);
    },
    getDoneExercisesCount: function () {
      return Object.keys(state.exerciseStatus).filter(function (k) {
        return state.exerciseStatus[k] === 'done';
      }).length;
    },
    isBookmarked: function (key) {
      return !!state.bookmarks[key];
    },
    toggleBookmark: function (key, item) {
      if (state.bookmarks[key]) delete state.bookmarks[key];
      else state.bookmarks[key] = item;
      saveState(state);
      return !!state.bookmarks[key];
    },
    getBookmarks: function () {
      return Object.values(state.bookmarks);
    },
    getQuestionScore: function (annaleId, qKey) {
      if (!state.annaleScores[annaleId]) return null;
      var val = state.annaleScores[annaleId][qKey];
      return typeof val === 'number' ? val : null;
    },
    setQuestionScore: function (annaleId, qKey, score) {
      if (!state.annaleScores[annaleId]) state.annaleScores[annaleId] = {};
      if (score === null || score === '' || Number.isNaN(Number(score))) {
        delete state.annaleScores[annaleId][qKey];
      } else {
        state.annaleScores[annaleId][qKey] = Number(score);
      }
      saveState(state);
    },
    getAnnaleTotalScore: function (annaleId) {
      var map = state.annaleScores[annaleId];
      if (!map) return { earned: 0, graded: 0 };
      var keys = Object.keys(map);
      var sum = keys.reduce(function (acc, k) { return acc + (Number(map[k]) || 0); }, 0);
      return { earned: Math.round(sum * 100) / 100, graded: keys.length };
    },
    resetAnnaleScores: function (annaleId) {
      delete state.annaleScores[annaleId];
      saveState(state);
    },

    /* ---- Jeu Révision Brevet & Bac ---- */
    getGamePrefs: function () {
      if (!state.gameProgress) state.gameProgress = normalizeGame({});
      return {
        sound: state.gameProgress.sound,
        freeMode: state.gameProgress.freeMode
      };
    },
    toggleGameSound: function () {
      if (!state.gameProgress) state.gameProgress = normalizeGame({});
      state.gameProgress.sound = !state.gameProgress.sound;
      saveState(state);
      return state.gameProgress.sound;
    },
    toggleGameFreeMode: function () {
      if (!state.gameProgress) state.gameProgress = normalizeGame({});
      state.gameProgress.freeMode = !state.gameProgress.freeMode;
      saveState(state);
      return state.gameProgress.freeMode;
    },
    getGameExamState: function (exam) {
      return ensureExam(exam);
    },
    recordLevelWin: function (exam, levelId, levelNumber, stars, xpGained, maxStreak) {
      var g = ensureExam(exam);
      g.stars[levelId] = Math.max(Number(g.stars[levelId]) || 0, stars);
      if (levelNumber + 1 > g.unlockedLevel) {
        g.unlockedLevel = Math.min(10, levelNumber + 1);
      }
      g.xp += Math.max(0, Math.round(xpGained));
      if (maxStreak > g.bestStreak) g.bestStreak = maxStreak;
      saveState(state);
      return g;
    },
    recordSurvivalRun: function (exam, score, xpGained, maxStreak) {
      var g = ensureExam(exam);
      if (score > g.bestSurvival) g.bestSurvival = score;
      if (maxStreak > g.bestStreak) g.bestStreak = maxStreak;
      g.xp += Math.max(0, Math.round(xpGained));
      saveState(state);
      return g;
    },
    addGameXp: function (exam, xpGained, maxStreak) {
      var g = ensureExam(exam);
      g.xp += Math.max(0, Math.round(xpGained));
      if (maxStreak && maxStreak > g.bestStreak) g.bestStreak = maxStreak;
      saveState(state);
      return g;
    },
    awardBadge: function (exam, badgeId) {
      var g = ensureExam(exam);
      if (g.badges.indexOf(badgeId) === -1) {
        g.badges.push(badgeId);
        saveState(state);
        return true;
      }
      return false;
    },
    addMistake: function (exam, questionId) {
      if (!questionId || String(questionId).indexOf('dyn-') === 0) return;
      var g = ensureExam(exam);
      if (g.mistakes.indexOf(questionId) === -1) {
        g.mistakes.push(questionId);
        saveState(state);
      }
    },
    removeMistake: function (exam, questionId) {
      var g = ensureExam(exam);
      var idx = g.mistakes.indexOf(questionId);
      if (idx !== -1) {
        g.mistakes.splice(idx, 1);
        saveState(state);
      }
    },
    resetGameExam: function (exam) {
      if (!state.gameProgress) state.gameProgress = normalizeGame({});
      state.gameProgress[exam] = defaultExamGame();
      state.gameProgress.freeMode = false;
      saveState(state);
    }
  };
})();
