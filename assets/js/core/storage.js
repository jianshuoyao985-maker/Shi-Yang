/* =========================================================
   食养知味 · Local persistence
   All data stays in this browser. Every read is defensive:
   missing, malformed or unavailable storage falls back safely.
   ========================================================= */

window.Store = (function () {
  "use strict";

  var STATE_KEY = "shiyang-zhiyi.state.v1";
  var LANG_KEY = "shiyang-zhiyi.lang.v1";
  var lastError = null;

  function defaultState() {
    return {
      version: 1,
      lang: "zh",
      playerRole: "wanderer",
      shopBag: [],
      startedAt: null,
      completedAt: null,
      lastSeen: null,
      progress: {
        viewedIngredients: [],
        ingredientQuiz: {},
        favorites: [],
        sorting: { placed: {}, completed: false, attempts: 0 },
        solarRead: [],
        solarMatch: { solved: false, solvedPairs: [], attempts: 0 },
        cultureRead: [],
        cultureQuiz: {},
        kitchen: { created: false, attempts: 0, dishes: [] },
        banquet: { held: false, attempts: 0, selection: null, at: null },
        challenge: {
          identify: { solved: false, attempts: 0, firstTry: false },
          matching: { solved: false, solvedPairs: [], attempts: 0, firstTry: false },
          scenario: { solved: false, attempts: 0, firstTry: false }
        }
      },
      missionCompletedAt: {},
      scoreEvents: {},
      badges: [],
      history: []
    };
  }

  function isObject(value) {
    return !!value && typeof value === "object" && !Array.isArray(value);
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function uniqueStrings(value, allowed) {
    var out = [];
    if (!Array.isArray(value)) return out;
    value.forEach(function (item) {
      if (typeof item !== "string") return;
      if (allowed && allowed.indexOf(item) === -1) return;
      if (out.indexOf(item) === -1) out.push(item);
    });
    return out;
  }

  function num(value) {
    return typeof value === "number" && isFinite(value) && value >= 0 ? value : 0;
  }

  function normalize(raw) {
    var base = defaultState();
    if (!isObject(raw)) return base;

    var state = base;
    state.lang = ["zh", "en", "ru", "pt", "hi"].indexOf(raw.lang) !== -1 ? raw.lang : "zh";
    state.playerRole =
      ["wanderer", "archivist", "envoy"].indexOf(raw.playerRole) !== -1
        ? raw.playerRole
        : "wanderer";
    state.shopBag = [];
    if (Array.isArray(raw.shopBag)) {
      raw.shopBag.forEach(function (id) {
        if (
          typeof id === "string" &&
          window.Shop &&
          Shop.itemById(id) &&
          state.shopBag.indexOf(id) === -1
        ) {
          state.shopBag.push(id);
        }
      });
    }
    state.startedAt = typeof raw.startedAt === "number" ? raw.startedAt : null;
    state.completedAt = typeof raw.completedAt === "number" ? raw.completedAt : null;
    state.lastSeen = typeof raw.lastSeen === "number" ? raw.lastSeen : null;
    state.badges = uniqueStrings(raw.badges);
    state.scoreEvents = isObject(raw.scoreEvents) ? raw.scoreEvents : {};

    var p = isObject(raw.progress) ? raw.progress : {};
    state.progress.viewedIngredients = uniqueStrings(p.viewedIngredients);
    state.progress.favorites = uniqueStrings(p.favorites);
    state.progress.solarRead = uniqueStrings(p.solarRead, ["spring", "summer", "autumn", "winter"]);
    state.progress.cultureRead = uniqueStrings(p.cultureRead, ["homology", "everyday", "seasonal"]);

    state.progress.ingredientQuiz = {};
    if (isObject(p.ingredientQuiz)) {
      Object.keys(p.ingredientQuiz).forEach(function (id) {
        var entry = p.ingredientQuiz[id];
        if (!isObject(entry)) return;
        state.progress.ingredientQuiz[id] = {
          solved: entry.solved === true,
          attempts: num(entry.attempts)
        };
      });
    }

    var sorting = isObject(p.sorting) ? p.sorting : {};
    var placed = isObject(sorting.placed) ? sorting.placed : {};
    state.progress.sorting = { placed: {}, completed: false, attempts: num(sorting.attempts) };
    var sortingItems = (window.AppData && AppData.sorting && AppData.sorting.items) || [];
    sortingItems.forEach(function (item) {
      if (placed[item.id] === true) state.progress.sorting.placed[item.id] = true;
    });
    state.progress.sorting.completed =
      sortingItems.length > 0 &&
      sortingItems.every(function (item) {
        return state.progress.sorting.placed[item.id] === true;
      });

    state.progress.cultureQuiz = {};
    if (isObject(p.cultureQuiz)) {
      Object.keys(p.cultureQuiz).forEach(function (id) {
        var entry = p.cultureQuiz[id];
        if (!isObject(entry)) return;
        state.progress.cultureQuiz[id] = {
          solved: entry.solved === true,
          attempts: num(entry.attempts)
        };
      });
    }

    var sm = isObject(p.solarMatch) ? p.solarMatch : {};
    state.progress.solarMatch = {
      solved: sm.solved === true,
      solvedPairs: uniqueStrings(sm.solvedPairs, ["spring", "summer", "autumn", "winter"]),
      attempts: num(sm.attempts)
    };
    if (state.progress.solarMatch.solvedPairs.length >= 4) {
      state.progress.solarMatch.solved = true;
    }

    var kitchen = isObject(p.kitchen) ? p.kitchen : {};
    state.progress.kitchen = {
      created: kitchen.created === true,
      attempts: num(kitchen.attempts),
      dishes: []
    };
    if (Array.isArray(kitchen.dishes) && window.Kitchen) {
      kitchen.dishes.slice(-12).forEach(function (dish) {
        if (!isObject(dish)) return;
        var candidate = {
          season: typeof dish.season === "string" ? dish.season : "",
          ingredients: uniqueStrings(dish.ingredients),
          method: typeof dish.method === "string" ? dish.method : ""
        };
        var checked = Kitchen.validate(candidate);
        if (!checked.ok) return;
        state.progress.kitchen.dishes.push({
          season: candidate.season,
          ingredients: candidate.ingredients,
          method: candidate.method,
          stars: checked.stars,
          at: typeof dish.at === "number" ? dish.at : Date.now()
        });
      });
    }
    if (state.progress.kitchen.dishes.length > 0) {
      state.progress.kitchen.created = true;
    }

    var banquet = isObject(p.banquet) ? p.banquet : {};
    state.progress.banquet = { held: false, attempts: num(banquet.attempts), selection: null, at: null };
    if (isObject(banquet.selection)) {
      var selection = {
        season: typeof banquet.selection.season === "string" ? banquet.selection.season : "",
        ingredient:
          typeof banquet.selection.ingredient === "string" ? banquet.selection.ingredient : "",
        principle:
          typeof banquet.selection.principle === "string" ? banquet.selection.principle : "",
        dishIndex:
          typeof banquet.selection.dishIndex === "number"
            ? Math.floor(banquet.selection.dishIndex)
            : -1
      };
      var checkedBanquet = window.Banquet ? Banquet.validate(selection) : { ok: false };
      if (checkedBanquet.ok) {
        state.progress.banquet.selection = selection;
        state.progress.banquet.held = banquet.held === true;
        state.progress.banquet.at =
          typeof banquet.at === "number" && banquet.at > 0 ? banquet.at : null;
      }
    }

    var challenge = isObject(p.challenge) ? p.challenge : {};
    ["identify", "matching", "scenario"].forEach(function (key) {
      var source = isObject(challenge[key]) ? challenge[key] : {};
      state.progress.challenge[key] = {
        solved: source.solved === true,
        attempts: num(source.attempts),
        firstTry: source.firstTry === true
      };
    });
    var matching = isObject(challenge.matching) ? challenge.matching : {};
    state.progress.challenge.matching.solvedPairs = uniqueStrings(matching.solvedPairs, [
      "solar",
      "homology",
      "regional"
    ]);
    if (state.progress.challenge.matching.solvedPairs.length >= 3) {
      state.progress.challenge.matching.solved = true;
    }

    state.missionCompletedAt = {};
    if (isObject(raw.missionCompletedAt)) {
      ["ingredients", "solar", "culture", "challenge"].forEach(function (key) {
        var at = raw.missionCompletedAt[key];
        if (typeof at === "number" && at > 0) state.missionCompletedAt[key] = at;
      });
    }

    state.history = [];
    if (Array.isArray(raw.history)) {
      raw.history.slice(-60).forEach(function (item) {
        if (!isObject(item) || typeof item.type !== "string") return;
        state.history.push({
          type: item.type,
          at: typeof item.at === "number" ? item.at : Date.now(),
          missionId: typeof item.missionId === "string" ? item.missionId : "",
          ingredientId: typeof item.ingredientId === "string" ? item.ingredientId : "",
          season: ["spring", "summer", "autumn", "winter"].indexOf(item.season) !== -1 ? item.season : "",
          role: ["wanderer", "archivist", "envoy"].indexOf(item.role) !== -1 ? item.role : "",
          stars: typeof item.stars === "number" ? item.stars : 0
        });
      });
    }

    return state;
  }

  function readLocal(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (error) {
      lastError = error;
      return null;
    }
  }

  function writeLocal(key, value) {
    try {
      window.localStorage.setItem(key, value);
      return true;
    } catch (error) {
      lastError = error;
      return false;
    }
  }

  function loadState() {
    var raw = readLocal(STATE_KEY);
    if (!raw) return defaultState();
    try {
      return normalize(JSON.parse(raw));
    } catch (error) {
      lastError = error;
      return defaultState();
    }
  }

  function saveState(state) {
    if (!isObject(state)) return false;
    state.lastSeen = Date.now();
    return writeLocal(STATE_KEY, JSON.stringify(state));
  }

  function loadLang() {
    var raw = readLocal(LANG_KEY);
    if (["zh", "en", "ru", "pt", "hi"].indexOf(raw) !== -1) return raw;
    var state = loadState();
    return ["zh", "en", "ru", "pt", "hi"].indexOf(state.lang) !== -1 ? state.lang : "zh";
  }

  function saveLang(lang) {
    return writeLocal(LANG_KEY, ["zh", "en", "ru", "pt", "hi"].indexOf(lang) !== -1 ? lang : "zh");
  }

  function clear() {
    try {
      window.localStorage.removeItem(STATE_KEY);
      window.localStorage.removeItem(LANG_KEY);
      return true;
    } catch (error) {
      lastError = error;
      return false;
    }
  }

  return {
    STATE_KEY: STATE_KEY,
    LANG_KEY: LANG_KEY,
    createDefault: defaultState,
    loadState: loadState,
    saveState: saveState,
    loadLang: loadLang,
    saveLang: saveLang,
    clear: clear,
    normalize: normalize,
    clone: clone,
    getLastError: function () {
      return lastError;
    }
  };
})();
