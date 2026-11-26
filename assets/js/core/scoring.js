/* =========================================================
   食养知味 · Missions and score rules
   Progress is derived from real actions, never from a manually
   editable total. Replaying a completed activity earns nothing.
   ========================================================= */

window.Scoring = (function () {
  "use strict";

  var MISSION_ORDER = ["ingredients", "solar", "culture", "challenge"];
  var MISSION_KEYS = {
    ingredients: "map.stationOneTitle",
    solar: "map.stationTwoTitle",
    culture: "map.stationThreeTitle",
    challenge: "map.stationFourTitle"
  };

  var POINTS = {
    ingredient: 10,
    solarRead: 5,
    solarMatch: 25,
    solarMission: 10,
    cultureQuiz: 15,
    cultureDish: 20,
    cultureMission: 10,
    identify: 20,
    matching: 30,
    scenario: 30,
    challengeComplete: 25
  };

  var MAX_SCORE =
    POINTS.ingredient * 6 +
    POINTS.solarRead * 4 +
    POINTS.solarMatch +
    POINTS.solarMission +
    POINTS.cultureQuiz * 4 +
    POINTS.cultureDish +
    POINTS.cultureMission +
    POINTS.identify +
    POINTS.matching +
    POINTS.scenario +
    POINTS.challengeComplete;

  function safeState(state) {
    return state && state.progress ? state : { progress: {} };
  }

  function ingredientList() {
    return (window.AppData && AppData.ingredients) || [];
  }

  function cultureData() {
    return (window.AppData && AppData.culture) || { sections: [], quizzes: [] };
  }

  function solvedIngredientIds(state) {
    var quiz = (safeState(state).progress.ingredientQuiz) || {};
    return ingredientList()
      .map(function (item) {
        return item.id;
      })
      .filter(function (id) {
        return !!(quiz[id] && quiz[id].solved);
      });
  }

  function solvedCultureIds(state) {
    var quiz = (safeState(state).progress.cultureQuiz) || {};
    return (cultureData().quizzes || [])
      .map(function (item) {
        return item.id;
      })
      .filter(function (id) {
        return !!(quiz[id] && quiz[id].solved);
      });
  }

  function sortingComplete(state) {
    var sorting = (safeState(state).progress.sorting) || {};
    if (sorting.completed === true) return true;
    var items = (window.AppData && AppData.sorting && AppData.sorting.items) || [];
    if (!items.length) return false;
    var placed = sorting.placed || {};
    return items.every(function (item) {
      return placed[item.id] === true;
    });
  }

  function banquetComplete(state) {
    var banquet = (safeState(state).progress.banquet) || {};
    return banquet.held === true && !!banquet.selection;
  }

  function challengeDoneCount(state) {
    var challenge = (safeState(state).progress.challenge) || {};
    var count = ["identify", "matching", "scenario"].filter(function (key) {
      return !!(challenge[key] && challenge[key].solved);
    }).length;
    return count + (banquetComplete(state) ? 1 : 0);
  }

  function dishes(state) {
    var kitchen = (safeState(state).progress.kitchen) || {};
    return Array.isArray(kitchen.dishes) ? kitchen.dishes : [];
  }

  function kitchenComplete(state) {
    var kitchen = (safeState(state).progress.kitchen) || {};
    return kitchen.created === true || dishes(state).length > 0;
  }

  function missionComplete(state, missionId) {
    var safe = safeState(state);
    var progress = safe.progress || {};
    var legacyDoneAt = safe.missionCompletedAt || {};
    if (legacyDoneAt[missionId]) return true;
    if (missionId === "ingredients") {
      return solvedIngredientIds(state).length >= 4 && sortingComplete(state);
    }
    if (missionId === "solar") {
      var matcher = progress.solarMatch || {};
      return (
        (progress.solarRead || []).length >= 4 &&
        (matcher.solved === true || (matcher.solvedPairs || []).length >= 4)
      );
    }
    if (missionId === "culture") {
      return (
        (progress.cultureRead || []).length >= 3 &&
        solvedCultureIds(state).length >= 4 &&
        kitchenComplete(state)
      );
    }
    if (missionId === "challenge") {
      var challenge = progress.challenge || {};
      return (
        ["identify", "matching", "scenario"].every(function (key) {
          return !!(challenge[key] && challenge[key].solved);
        }) && banquetComplete(state)
      );
    }
    return false;
  }

  function missionUnlocked(state, missionId) {
    var index = MISSION_ORDER.indexOf(missionId);
    if (index <= 0) return true;
    var previous = MISSION_ORDER[index - 1];
    return missionComplete(state, previous);
  }

  function missionStates(state) {
    var completedAt = (safeState(state).missionCompletedAt) || {};
    return MISSION_ORDER.map(function (id, index) {
      var done = missionComplete(state, id);
      return {
        id: id,
        order: index + 1,
        nameKey: MISSION_KEYS[id],
        completed: done,
        unlocked: missionUnlocked(state, id),
        completedAt: completedAt[id] || null
      };
    });
  }

  function completedMissionCount(state) {
    return MISSION_ORDER.filter(function (id) {
      return missionComplete(state, id);
    }).length;
  }

  function challengeScore(state) {
    var challenge = (safeState(state).progress.challenge) || {};
    var score = 0;
    if (challenge.identify && challenge.identify.solved) score += POINTS.identify;
    if (challenge.matching && challenge.matching.solved) score += POINTS.matching;
    if (challenge.scenario && challenge.scenario.solved) score += POINTS.scenario;
    if (missionComplete(state, "challenge")) score += POINTS.challengeComplete;
    return score;
  }

  function breakdown(state) {
    var progress = safeState(state).progress || {};
    var solar = progress.solarMatch || {};
    var cultureCount = solvedCultureIds(state).length;
    var solarMission = missionComplete(state, "solar");
    var cultureMission = missionComplete(state, "culture");
    return [
      { key: "ingredient", labelKey: "achievement.statIngredients", value: solvedIngredientIds(state).length * POINTS.ingredient, count: solvedIngredientIds(state).length },
      { key: "solarRead", labelKey: "solar.readingProgress", value: (progress.solarRead || []).length * POINTS.solarRead, count: (progress.solarRead || []).length },
      { key: "solarMatch", labelKey: "solar.matchTitle", value: solar.solved || (solar.solvedPairs || []).length >= 4 ? POINTS.solarMatch : 0, count: 1 },
      { key: "solarMission", labelKey: "map.stationTwoTitle", value: solarMission ? POINTS.solarMission : 0, count: 1 },
      { key: "cultureQuiz", labelKey: "culture.quizTitle", value: cultureCount * POINTS.cultureQuiz, count: cultureCount },
      { key: "cultureDish", labelKey: "kitchen.resultTitle", value: kitchenComplete(state) ? POINTS.cultureDish : 0, count: dishes(state).length },
      { key: "cultureMission", labelKey: "map.stationThreeTitle", value: cultureMission ? POINTS.cultureMission : 0, count: 1 },
      { key: "identify", labelKey: "challenge.stageOneTitle", value: progress.challenge && progress.challenge.identify.solved ? POINTS.identify : 0, count: 1 },
      { key: "matching", labelKey: "challenge.stageTwoTitle", value: progress.challenge && progress.challenge.matching.solved ? POINTS.matching : 0, count: 1 },
      { key: "scenario", labelKey: "challenge.stageThreeTitle", value: progress.challenge && progress.challenge.scenario.solved ? POINTS.scenario : 0, count: 1 },
      { key: "challengeComplete", labelKey: "challenge.completeTitle", value: missionComplete(state, "challenge") ? POINTS.challengeComplete : 0, count: 1 }
    ].filter(function (item) {
      return item.value > 0;
    });
  }

  function score(state) {
    return breakdown(state).reduce(function (total, item) {
      return total + item.value;
    }, 0);
  }

  function answeredCount(state) {
    var progress = safeState(state).progress || {};
    var challenge = progress.challenge || {};
    var count =
      solvedIngredientIds(state).length +
      solvedCultureIds(state).length +
      ["identify", "matching", "scenario"].filter(function (key) {
        return challenge[key] && challenge[key].solved;
      }).length;
    return count;
  }

  function firstTryCount(state) {
    var challenge = (safeState(state).progress.challenge) || {};
    return ["identify", "matching", "scenario"].filter(function (key) {
      return challenge[key] && challenge[key].firstTry === true;
    }).length;
  }

  function duration(state) {
    var safe = safeState(state);
    if (!safe.startedAt || !safe.completedAt) return 0;
    return Math.max(0, safe.completedAt - safe.startedAt);
  }

  function level(state) {
    if (missionComplete(state, "challenge")) return 3;
    if (score(state) > 0 || (safeState(state).progress.viewedIngredients || []).length > 0) return 2;
    return 1;
  }

  function summary(state) {
    return {
      score: score(state),
      maxScore: MAX_SCORE,
      viewedIngredients: (safeState(state).progress.viewedIngredients || []).length,
      solvedIngredients: solvedIngredientIds(state).length,
      favorites: (safeState(state).progress.favorites || []).length,
      badges: (safeState(state).badges || []).length,
      missionsDone: completedMissionCount(state),
      missionsTotal: MISSION_ORDER.length,
      cultureSolved: solvedCultureIds(state).length,
      dishCount: dishes(state).length,
      dishes: dishes(state).slice(-6),
      sortingComplete: sortingComplete(state),
      banquetHeld: banquetComplete(state),
      challengeDone: challengeDoneCount(state),
      challengeScore: challengeScore(state),
      answered: answeredCount(state),
      firstTry: firstTryCount(state),
      startedAt: safeState(state).startedAt || null,
      completedAt: safeState(state).completedAt || null,
      duration: duration(state),
      level: level(state)
    };
  }

  return {
    MISSION_ORDER: MISSION_ORDER,
    MISSION_KEYS: MISSION_KEYS,
    POINTS: POINTS,
    MAX_SCORE: MAX_SCORE,
    missionComplete: missionComplete,
    missionUnlocked: missionUnlocked,
    missionStates: missionStates,
    completedMissionCount: completedMissionCount,
    solvedIngredientIds: solvedIngredientIds,
    solvedCultureIds: solvedCultureIds,
    kitchenComplete: kitchenComplete,
    dishes: dishes,
    sortingComplete: sortingComplete,
    banquetComplete: banquetComplete,
    challengeDoneCount: challengeDoneCount,
    challengeScore: challengeScore,
    breakdown: breakdown,
    score: score,
    answeredCount: answeredCount,
    firstTryCount: firstTryCount,
    duration: duration,
    level: level,
    summary: summary
  };
})();
