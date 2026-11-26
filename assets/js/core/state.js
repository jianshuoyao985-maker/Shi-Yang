/* =========================================================
   食养知味 · Game state and actions
   This is the single source of truth for progress. Pages only
   render state and call these actions; every award is derived
   from a completed activity.
   ========================================================= */

window.Game = (function () {
  "use strict";

  var state = null;
  var storageWarned = false;

  function defaults() {
    return window.Store.createDefault();
  }

  function validMission(id) {
    return Scoring.MISSION_ORDER.indexOf(id) !== -1;
  }

  function badgeDefinitions() {
    return (window.AppData && AppData.badges) || [];
  }

  function badgeConditionMet(badge) {
    if (badge.condition === "ingredients") return Scoring.missionComplete(state, "ingredients");
    if (badge.condition === "solar") return Scoring.missionComplete(state, "solar");
    if (badge.condition === "challenge") return Scoring.missionComplete(state, "challenge");
    return false;
  }

  function addHistory(type, extra) {
    if (!state) return;
    var entry = {
      type: type,
      at: Date.now(),
      missionId: "",
      ingredientId: ""
    };
    if (extra) {
      Object.keys(extra).forEach(function (key) {
        entry[key] = extra[key];
      });
    }
    state.history.push(entry);
    if (state.history.length > 60) state.history = state.history.slice(-60);
  }

  function persist() {
    if (!state) return false;
    var ok = false;
    try {
      ok = Store.saveState(state);
    } catch (error) {
      ok = false;
    }
    if (!ok && !storageWarned) {
      storageWarned = true;
      if (window.UI && UI.toast) {
        window.setTimeout(function () {
          UI.toast(I18n.t("toast.storageError"), "error");
        }, 0);
      }
    }
    return ok;
  }

  function sync(options) {
    options = options || {};
    var before = Scoring.missionStates(state);
    var beforeUnlocked = {};
    before.forEach(function (mission) {
      beforeUnlocked[mission.id] = mission.unlocked;
    });

    var events = { completed: [], unlocked: [], badges: [] };
    var changed = false;

    Scoring.MISSION_ORDER.forEach(function (missionId) {
      if (!Scoring.missionComplete(state, missionId)) return;
      if (!state.missionCompletedAt[missionId]) {
        state.missionCompletedAt[missionId] = Date.now();
        addHistory("mission", { missionId: missionId });
        events.completed.push(missionId);
        changed = true;
      }
    });

    var after = Scoring.missionStates(state);
    after.forEach(function (mission) {
      if (!beforeUnlocked[mission.id] && mission.unlocked) {
        events.unlocked.push(mission.id);
      }
    });

    badgeDefinitions().forEach(function (badge) {
      if (!badge || !badge.id) return;
      if (state.badges.indexOf(badge.id) !== -1) return;
      if (badgeConditionMet(badge)) {
        state.badges.push(badge.id);
        events.badges.push(badge.id);
        changed = true;
      }
    });

    if (Scoring.missionComplete(state, "challenge") && !state.completedAt) {
      state.completedAt = Date.now();
      addHistory("completed", {});
      changed = true;
    }

    if (changed) persist();

    if (!options.silent && window.UI && UI.notifyGame) {
      UI.notifyGame(events);
    }
    return events;
  }

  function finish() {
    return sync({ silent: false });
  }

  function getIngredientEntry(id) {
    var all = state.progress.ingredientQuiz;
    if (!all[id]) all[id] = { solved: false, attempts: 0 };
    return all[id];
  }

  function init() {
    state = Store.loadState();
    var savedLang = "zh";
    try {
      savedLang = Store.loadLang();
    } catch (error) {
      savedLang = state.lang;
    }
    state.lang = window.I18n ? I18n.normalize(savedLang) : savedLang;
    if (window.ContentI18n) ContentI18n.apply(state.lang);
    if (window.I18n) I18n.setLang(state.lang, { silent: true, persist: true });
    sync({ silent: true });
    persist();
    return state;
  }

  function setLang(code) {
    if (!state) return;
    var next = window.I18n ? I18n.normalize(code) : code === "en" ? "en" : "zh";
    state.lang = next;
    if (window.ContentI18n) ContentI18n.apply(next);
    if (window.I18n) I18n.setLang(next, { silent: false, persist: false });
    try {
      Store.saveLang(next);
    } catch (error) {
      /* ignore */
    }
    persist();
  }

  function setPlayerRole(roleId) {
    if (!state || !window.Player) return { ok: false, role: "wanderer" };
    var role = Player.roleById(roleId);
    if (!role) return { ok: false, role: state.playerRole };
    if (state.playerRole === role.id) return { ok: true, changed: false, role: role.id };
    state.playerRole = role.id;
    addHistory("player", { role: role.id });
    persist();
    return { ok: true, changed: true, role: role.id };
  }

  function toggleShopItem(itemId) {
    if (!state || !window.Shop || !Shop.itemById(itemId)) {
      return { ok: false, added: false, count: 0 };
    }
    var bag = Array.isArray(state.shopBag) ? state.shopBag : [];
    var index = bag.indexOf(itemId);
    if (index === -1) {
      bag.push(itemId);
    } else {
      bag.splice(index, 1);
    }
    state.shopBag = bag;
    persist();
    return { ok: true, added: index === -1, count: bag.length };
  }

  function placeSorting(itemId, categoryId) {
    if (!state || !window.Sorting) return { ok: false, reason: "unavailable" };
    var item = Sorting.itemById(itemId);
    if (!item) return { ok: false, reason: "item" };
    var progress = state.progress.sorting;
    if (progress.placed[itemId] === true) {
      return { ok: true, changed: false, completed: Sorting.isComplete(state) };
    }
    progress.attempts += 1;
    if (categoryId !== item.category) {
      persist();
      return { ok: false, reason: "category", attempts: progress.attempts };
    }
    progress.placed[itemId] = true;
    var completed = Sorting.isComplete(state);
    var newlyCompleted = completed && progress.completed !== true;
    progress.completed = completed;
    if (newlyCompleted) addHistory("sorting", {});
    persist();
    var events = finish();
    return {
      ok: true,
      changed: true,
      completed: completed,
      newlyCompleted: newlyCompleted,
      placed: Sorting.placedIds(state),
      events: events
    };
  }

  function noteSortingAttempt() {
    if (!state) return;
    state.progress.sorting.attempts += 1;
    persist();
  }

  function holdBanquet(selection) {
    if (!state || !window.Banquet) return { ok: false, reason: "unavailable" };
    var checked = Banquet.validate(selection || {});
    if (!checked.ok) return { ok: false, reason: checked.reason };
    var index =
      typeof selection.dishIndex === "number" ? selection.dishIndex : state.progress.kitchen.dishes.length - 1;
    var dish = Banquet.dishAt(state, index);
    if (!dish) return { ok: false, reason: "dish" };
    var value = {
      season: selection.season,
      ingredient: selection.ingredient,
      principle: selection.principle,
      dishIndex: index
    };
    var newlyHeld = state.progress.banquet.held !== true;
    state.progress.banquet.held = true;
    state.progress.banquet.selection = value;
    state.progress.banquet.at = Date.now();
    state.progress.banquet.attempts += 1;
    if (newlyHeld) addHistory("banquet", { season: value.season });
    persist();
    var events = finish();
    return {
      ok: true,
      selection: value,
      newlyHeld: newlyHeld,
      dish: dish,
      events: events
    };
  }

  function startJourney() {
    if (!state.startedAt) {
      state.startedAt = Date.now();
      addHistory("started", {});
      persist();
    }
    return state.startedAt;
  }

  function recordIngredientView(id) {
    if (!id) return { firstView: false };
    var firstView = false;
    if (state.progress.viewedIngredients.indexOf(id) === -1) {
      state.progress.viewedIngredients.push(id);
      addHistory("ingredient", { ingredientId: id });
      firstView = true;
      persist();
    }
    return { firstView: firstView };
  }

  function answerIngredient(id, correct) {
    if (!id) return { correct: false, newlySolved: false, events: {} };
    recordIngredientView(id);
    var entry = getIngredientEntry(id);
    entry.attempts += 1;
    var newlySolved = false;
    if (correct && !entry.solved) {
      entry.solved = true;
      newlySolved = true;
    }
    persist();
    var events = finish();
    return {
      correct: correct === true,
      newlySolved: newlySolved,
      solved: entry.solved,
      attempts: entry.attempts,
      events: events
    };
  }

  function isFavorite(id) {
    return state.progress.favorites.indexOf(id) !== -1;
  }

  function toggleFavorite(id) {
    if (!id) return { favorite: false, changed: false };
    var index = state.progress.favorites.indexOf(id);
    var favorite;
    if (index === -1) {
      state.progress.favorites.push(id);
      addHistory("favorite", { ingredientId: id });
      favorite = true;
    } else {
      state.progress.favorites.splice(index, 1);
      favorite = false;
    }
    persist();
    return { favorite: favorite, changed: true, total: state.progress.favorites.length };
  }

  function markSolarRead(id) {
    if (["spring", "summer", "autumn", "winter"].indexOf(id) === -1) return false;
    if (state.progress.solarRead.indexOf(id) !== -1) return false;
    state.progress.solarRead.push(id);
    persist();
    finish();
    return true;
  }

  function markSolarPair(id) {
    var matcher = state.progress.solarMatch;
    if (["spring", "summer", "autumn", "winter"].indexOf(id) === -1) {
      return { added: false, solved: matcher.solved };
    }
    if (matcher.solvedPairs.indexOf(id) === -1) {
      matcher.solvedPairs.push(id);
    }
    if (matcher.solvedPairs.length >= 4) matcher.solved = true;
    persist();
    var events = finish();
    return {
      added: true,
      solved: matcher.solved,
      pairs: matcher.solvedPairs.slice(),
      events: events
    };
  }

  function noteSolarAttempt() {
    state.progress.solarMatch.attempts += 1;
    persist();
  }

  function markCultureRead(id) {
    if (["homology", "everyday", "seasonal"].indexOf(id) === -1) return false;
    if (state.progress.cultureRead.indexOf(id) !== -1) return false;
    state.progress.cultureRead.push(id);
    persist();
    finish();
    return true;
  }

  function answerCultureQuiz(id, correct) {
    if (!id) return { correct: false, newlySolved: false };
    if (!state.progress.cultureQuiz[id]) {
      state.progress.cultureQuiz[id] = { solved: false, attempts: 0 };
    }
    var entry = state.progress.cultureQuiz[id];
    entry.attempts += 1;
    var newlySolved = false;
    if (correct && !entry.solved) {
      entry.solved = true;
      newlySolved = true;
    }
    persist();
    var events = finish();
    return {
      correct: correct === true,
      newlySolved: newlySolved,
      solved: entry.solved,
      attempts: entry.attempts,
      events: events
    };
  }

  function createDish(dish) {
    if (!window.Kitchen) return { ok: false, reason: "unavailable" };
    var checked = Kitchen.validate(dish || {});
    if (!checked.ok) {
      return { ok: false, reason: checked.reason };
    }
    var kitchen = state.progress.kitchen;
    var entry = {
      season: dish.season,
      ingredients: dish.ingredients.slice(0, 4),
      method: dish.method,
      stars: checked.stars,
      at: Date.now()
    };
    var newlyCreated = kitchen.created !== true;
    kitchen.created = true;
    kitchen.attempts += 1;
    kitchen.dishes.push(entry);
    if (kitchen.dishes.length > Kitchen.maxDishes) {
      kitchen.dishes = kitchen.dishes.slice(-Kitchen.maxDishes);
    }
    addHistory("dish", { season: entry.season, stars: entry.stars });
    persist();
    var events = finish();
    return {
      ok: true,
      dish: entry,
      newlyCreated: newlyCreated,
      stars: entry.stars,
      events: events
    };
  }

  function answerIdentify(choice) {
    var data = (window.AppData && AppData.challenges) ? AppData.challenges.identify : null;
    if (!data) return { correct: false };
    var entry = state.progress.challenge.identify;
    var correct = choice === data.correct;
    entry.attempts += 1;
    var newlySolved = false;
    if (correct && !entry.solved) {
      entry.solved = true;
      entry.firstTry = entry.attempts === 1;
      newlySolved = true;
    }
    persist();
    var events = finish();
    return {
      correct: correct,
      newlySolved: newlySolved,
      solved: entry.solved,
      attempts: entry.attempts,
      events: events
    };
  }

  function answerChallengeMatch(conceptId, meaningId) {
    var entry = state.progress.challenge.matching;
    var correct = conceptId && meaningId && conceptId === meaningId;
    entry.attempts += 1;
    var added = false;
    if (correct && entry.solvedPairs.indexOf(conceptId) === -1) {
      entry.solvedPairs.push(conceptId);
      added = true;
    }
    var newlySolved = false;
    if (entry.solvedPairs.length >= 3 && !entry.solved) {
      entry.solved = true;
      entry.firstTry = entry.attempts === 3;
      newlySolved = true;
    }
    persist();
    var events = finish();
    return {
      correct: !!correct,
      added: added,
      solved: entry.solved,
      solvedPairs: entry.solvedPairs.slice(),
      newlySolved: newlySolved,
      attempts: entry.attempts,
      events: events
    };
  }

  function answerScenario(suitable) {
    var data = (window.AppData && AppData.challenges) ? AppData.challenges.scenario : null;
    if (!data) return { correct: false };
    var entry = state.progress.challenge.scenario;
    var correct = suitable === data.correct;
    entry.attempts += 1;
    var newlySolved = false;
    if (correct && !entry.solved) {
      entry.solved = true;
      entry.firstTry = entry.attempts === 1;
      newlySolved = true;
    }
    persist();
    var events = finish();
    return {
      correct: correct,
      newlySolved: newlySolved,
      solved: entry.solved,
      attempts: entry.attempts,
      events: events
    };
  }

  function reset() {
    var lang = state ? state.lang : (window.I18n ? I18n.getLang() : "zh");
    state = defaults();
    state.lang = lang;
    persist();
    try {
      Store.saveLang(lang);
    } catch (error) {
      /* ignore */
    }
    if (window.I18n) I18n.setLang(lang, { silent: true, persist: true });
    return state;
  }

  function getBadges() {
    return badgeDefinitions().map(function (badge) {
      return {
        data: badge,
        earned: state.badges.indexOf(badge.id) !== -1,
        conditionMet: badgeConditionMet(badge)
      };
    });
  }

  function missionSummary() {
    return Scoring.missionStates(state);
  }

  function isJourneyComplete() {
    return Scoring.missionComplete(state, "challenge") && !!state.completedAt;
  }

  function getMission(index) {
    return Scoring.missionStates(state)[index] || null;
  }

  return {
    init: init,
    get state() {
      return state;
    },
    get lang() {
      return state ? state.lang : "zh";
    },
    save: persist,
    setLang: setLang,
    setPlayerRole: setPlayerRole,
    startJourney: startJourney,
    recordIngredientView: recordIngredientView,
    answerIngredient: answerIngredient,
    placeSorting: placeSorting,
    noteSortingAttempt: noteSortingAttempt,
    isFavorite: isFavorite,
    toggleFavorite: toggleFavorite,
    markSolarRead: markSolarRead,
    markSolarPair: markSolarPair,
    noteSolarAttempt: noteSolarAttempt,
    markCultureRead: markCultureRead,
    answerCultureQuiz: answerCultureQuiz,
    createDish: createDish,
    toggleShopItem: toggleShopItem,
    holdBanquet: holdBanquet,
    answerIdentify: answerIdentify,
    answerChallengeMatch: answerChallengeMatch,
    answerScenario: answerScenario,
    reset: reset,
    getBadges: getBadges,
    missionSummary: missionSummary,
    isJourneyComplete: isJourneyComplete,
    getMission: getMission,
    sync: sync,
    summary: function () {
      return Scoring.summary(state);
    },
    duration: function () {
      return Scoring.duration(state);
    },
    level: function () {
      return Scoring.level(state);
    }
  };
})();
