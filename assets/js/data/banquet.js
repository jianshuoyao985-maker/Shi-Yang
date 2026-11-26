/* =========================================================
   食养知味 · Four-season banquet
   The closing composition gathers the four stations:
   a solar term, an ingredient, a food-culture principle and
   the bowl made in the seasonal kitchen.
   ========================================================= */

window.AppData = window.AppData || {};

AppData.banquet = {
  principles: [
    {
      id: "seasonal",
      mark: "时",
      nameKey: "banquet.principleSeasonalName",
      descKey: "banquet.principleSeasonalDesc"
    },
    {
      id: "regional",
      mark: "方",
      nameKey: "banquet.principleRegionalName",
      descKey: "banquet.principleRegionalDesc"
    },
    {
      id: "context",
      mark: "界",
      nameKey: "banquet.principleContextName",
      descKey: "banquet.principleContextDesc"
    }
  ]
};

window.Banquet = (function () {
  "use strict";

  var data = AppData.banquet;

  function principleById(id) {
    for (var i = 0; i < data.principles.length; i += 1) {
      if (data.principles[i].id === id) return data.principles[i];
    }
    return null;
  }

  function seasonById(id) {
    var list = (window.AppData && AppData.solarTerms && AppData.solarTerms.seasons) || [];
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function ingredientById(id) {
    var list = (window.AppData && AppData.ingredients) || [];
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function latestDish(state) {
    var dishes =
      state && state.progress && state.progress.kitchen && state.progress.kitchen.dishes;
    if (!Array.isArray(dishes) || !dishes.length) return null;
    return dishes[dishes.length - 1];
  }

  function dishAt(state, index) {
    var dishes =
      state && state.progress && state.progress.kitchen && state.progress.kitchen.dishes;
    if (!Array.isArray(dishes) || !dishes.length) return null;
    var actual = typeof index === "number" ? index : dishes.length - 1;
    return dishes[actual] || null;
  }

  function seasonLabel(id) {
    var season = seasonById(id);
    if (!season) return "";
    return window.I18n ? I18n.pick(season.name) : id;
  }

  function ingredientLabel(id) {
    var item = ingredientById(id);
    if (!item) return "";
    return window.I18n ? I18n.pick(item.name) : id;
  }

  function principleName(id) {
    var item = principleById(id);
    return item && window.I18n ? I18n.t(item.nameKey) : "";
  }

  function validate(selection) {
    var value = selection || {};
    if (!seasonById(value.season)) return { ok: false, reason: "season" };
    if (!ingredientById(value.ingredient)) return { ok: false, reason: "ingredient" };
    if (!principleById(value.principle)) return { ok: false, reason: "principle" };
    return { ok: true };
  }

  function feastName(selection) {
    if (!selection) return "";
    return I18n.t("banquet.feastName", {
      season: seasonLabel(selection.season),
      ingredient: ingredientLabel(selection.ingredient)
    });
  }

  function resultNote(selection, state) {
    if (!selection) return "";
    var dish = dishAt(state, selection.dishIndex);
    var dishName = dish && window.Kitchen ? Kitchen.dishName(dish) : "";
    return I18n.t("banquet.resultNote", {
      season: seasonLabel(selection.season),
      ingredient: ingredientLabel(selection.ingredient),
      principle: principleName(selection.principle),
      dish: dishName
    });
  }

  function roleLine(roleId) {
    if (roleId === "archivist") return I18n.t("banquet.roleArchivist");
    if (roleId === "envoy") return I18n.t("banquet.roleEnvoy");
    return I18n.t("banquet.roleWanderer");
  }

  function historyLabel(selection) {
    return I18n.t("banquet.history", {
      season: seasonLabel(selection && selection.season)
    });
  }

  return {
    principles: data.principles,
    principleById: principleById,
    seasonById: seasonById,
    ingredientById: ingredientById,
    latestDish: latestDish,
    dishAt: dishAt,
    seasonLabel: seasonLabel,
    ingredientLabel: ingredientLabel,
    principleName: principleName,
    validate: validate,
    feastName: feastName,
    resultNote: resultNote,
    roleLine: roleLine,
    historyLabel: historyLabel
  };
})();
