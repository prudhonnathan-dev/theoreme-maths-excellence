(function () {
  window.THEOREME = window.THEOREME || {};
  var STORAGE_KEY = 'theoreme_maths_state_v1';

  var memoryFallback = {
    masteredChapters: {},
    exerciseStatus: {},   // id -> 'done' | 'review'
    bookmarks: {},        // key -> { type, id, title, sub }
    annaleScores: {}      // annaleId -> { questionKey: number }
  };

  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(memoryFallback));
      var parsed = JSON.parse(raw);
      return {
        masteredChapters: parsed.masteredChapters || {},
        exerciseStatus: parsed.exerciseStatus || {},
        bookmarks: parsed.bookmarks || {},
        annaleScores: parsed.annaleScores || {}
      };
    } catch (e) {
      return memoryFallback;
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
    }
  };
})();
