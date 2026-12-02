// rupkotha-bd -- pure logic (shared by the app and the node unit tests).
// No DOM, no localStorage here. All strings are plain ASCII; Bengali
// content lives in js/data.js / js/i18n.js as \uXXXX escapes.
(function (root, factory) {
  var api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.RUPKOTHA_LOGIC = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var BN_DIGITS = ['\u09e6', '\u09e7', '\u09e8', '\u09e9', '\u09ea',
                   '\u09eb', '\u09ec', '\u09ed', '\u09ee', '\u09ef'];
  var STORAGE_KEY = 'rupkotha-bd-v1';
  var LANG_KEY = 'rupkotha-bd-lang';
  var APP_VERSION = 1;

  function toBnDigits(value) {
    return String(value).replace(/[0-9]/g, function (d) { return BN_DIGITS[+d]; });
  }

  function fmtNum(value, lang) {
    return lang === 'bn' ? toBnDigits(value) : String(value);
  }

  function defaultState() {
    return { version: APP_VERSION, read: [], favs: [], quizBest: null, fontSize: 18 };
  }

  // ---- Library search + filters (pure) ----
  // Matches against EN + BN titles and morals, plus the EN id slug.
  function filterTales(tales, opts) {
    var q = (opts.query || '').trim().toLowerCase();
    var type = opts.type || 'all';
    var age = opts.age || 'all';
    var favOnly = !!opts.favOnly;
    var favs = opts.favs || [];
    return tales.filter(function (t) {
      if (type !== 'all' && t.type !== type) return false;
      if (age !== 'all' && t.age !== age) return false;
      if (favOnly && favs.indexOf(t.id) === -1) return false;
      if (q) {
        var hay = (t.title.en + ' ' + t.title.bn + ' ' + t.moral.en + ' ' +
                   t.moral.bn + ' ' + t.id).toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
  }

  // ---- Quiz helpers (pure) ----
  function shuffle(arr, rand) {
    var a = arr.slice();
    var r = rand || Math.random;
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(r() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  // Returns a shuffled copy of the quiz: questions shuffled, and each
  // question's options shuffled with the answer index tracked.
  function buildQuizRound(quiz, rand) {
    return shuffle(quiz, rand).map(function (q) {
      var idx = shuffle([0, 1, 2, 3], rand);
      return {
        tale: q.tale,
        q: q.q,
        options: idx.map(function (i) { return { en: q.options.en[i], bn: q.options.bn[i] }; }),
        answer: idx.indexOf(q.answer)
      };
    });
  }

  function scoreQuiz(round, picks) {
    var score = 0;
    round.forEach(function (q, i) {
      if (picks[i] === q.answer) score++;
    });
    return score;
  }

  // ---- Export / import (pure validation) ----
  function buildExport(state) {
    return {
      app: 'rupkotha-bd',
      version: APP_VERSION,
      exportedAt: new Date().toISOString(),
      state: {
        read: state.read.slice(),
        favs: state.favs.slice(),
        quizBest: state.quizBest,
        fontSize: state.fontSize
      }
    };
  }

  // Returns { ok: true, state } or { ok: false, error }.
  // Never throws on malformed input; the caller's data is left untouched.
  function validateImport(parsed, taleIds) {
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, error: 'not a JSON object' };
    }
    if (parsed.app !== 'rupkotha-bd') {
      return { ok: false, error: 'not a Rupkotha BD backup (wrong app)' };
    }
    if (parsed.version !== APP_VERSION) {
      return { ok: false, error: 'unsupported backup version' };
    }
    var s = parsed.state;
    if (!s || typeof s !== 'object' || Array.isArray(s)) {
      return { ok: false, error: 'missing state object' };
    }
    if (!Array.isArray(s.read) || !Array.isArray(s.favs)) {
      return { ok: false, error: 'read/favs must be arrays' };
    }
    var bad = s.read.concat(s.favs).filter(function (id) {
      return typeof id !== 'string' || taleIds.indexOf(id) === -1;
    });
    if (bad.length) {
      return { ok: false, error: 'unknown tale id: ' + bad[0] };
    }
    if (s.quizBest !== null &&
        (typeof s.quizBest !== 'number' || s.quizBest < 0 || s.quizBest > 10 ||
         Math.floor(s.quizBest) !== s.quizBest)) {
      return { ok: false, error: 'quizBest must be null or an integer 0-10' };
    }
    if (typeof s.fontSize !== 'number' || s.fontSize < 16 || s.fontSize > 26) {
      return { ok: false, error: 'fontSize must be 16-26' };
    }
    var state = defaultState();
    state.read = s.read.slice();
    state.favs = s.favs.slice();
    state.quizBest = s.quizBest;
    state.fontSize = s.fontSize;
    return { ok: true, state: state };
  }

  function parseImport(text, taleIds) {
    var parsed;
    try {
      parsed = JSON.parse(text);
    } catch (e) {
      return { ok: false, error: 'invalid JSON: ' + e.message };
    }
    return validateImport(parsed, taleIds);
  }

  return {
    BN_DIGITS: BN_DIGITS,
    STORAGE_KEY: STORAGE_KEY,
    LANG_KEY: LANG_KEY,
    APP_VERSION: APP_VERSION,
    toBnDigits: toBnDigits,
    fmtNum: fmtNum,
    defaultState: defaultState,
    filterTales: filterTales,
    shuffle: shuffle,
    buildQuizRound: buildQuizRound,
    scoreQuiz: scoreQuiz,
    buildExport: buildExport,
    validateImport: validateImport,
    parseImport: parseImport
  };
});
