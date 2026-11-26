/* =========================================================
   食养知味 · 小禾的四季小灶
   A small, open-ended pairing game: choose a season, two
   ingredients and a cooking method, then plate your own bowl.
   The rules describe food-culture affinity, never health claims.
   ========================================================= */

(function () {
  "use strict";

  const data = {
    seasons: [
      {
        id: "spring",
        code: "01",
        label: { zh: "春", en: "Spring", ru: "Весна", pt: "Primavera", hi: "वसंत" },
        short: { zh: "春", en: "Spring", ru: "Весна", pt: "Primavera", hi: "वसंत" },
        affinity: ["yam", "lily"],
        noteKey: "kitchen.springNote"
      },
      {
        id: "summer",
        code: "02",
        label: { zh: "夏", en: "Summer", ru: "Лето", pt: "Verão", hi: "ग्रीष्म" },
        short: { zh: "夏", en: "Summer", ru: "Лето", pt: "Verão", hi: "ग्रीष्म" },
        affinity: ["lotus", "lily"],
        noteKey: "kitchen.summerNote"
      },
      {
        id: "autumn",
        code: "03",
        label: { zh: "秋", en: "Autumn", ru: "Осень", pt: "Outono", hi: "शरद" },
        short: { zh: "秋", en: "Autumn", ru: "Осень", pt: "Outono", hi: "शरद" },
        affinity: ["yam", "lotus"],
        noteKey: "kitchen.autumnNote"
      },
      {
        id: "winter",
        code: "04",
        label: { zh: "冬", en: "Winter", ru: "Зима", pt: "Inverno", hi: "शीत" },
        short: { zh: "冬", en: "Winter", ru: "Зима", pt: "Inverno", hi: "शीत" },
        affinity: ["jujube", "ginger", "goji"],
        noteKey: "kitchen.winterNote"
      }
    ],
    methods: [
      {
        id: "congee",
        label: { zh: "煮粥", en: "Congee", ru: "Сварить кашу", pt: "Cozinhar mingau", hi: "दलिया पकाएँ" },
        suffix: { zh: "粥", en: "Congee", ru: "каша", pt: "mingau", hi: "दलिया" },
        icon: "bowl",
        tea: false
      },
      {
        id: "soup",
        label: { zh: "煨汤", en: "Soup", ru: "Сварить суп", pt: "Preparar sopa", hi: "सूप बनाएँ" },
        suffix: { zh: "汤", en: "Soup", ru: "суп", pt: "sopa", hi: "सूप" },
        icon: "spark",
        tea: false
      },
      {
        id: "tea",
        label: { zh: "代茶饮", en: "Tea", ru: "Травяной настой", pt: "Infusão", hi: "हर्बल चाय" },
        suffix: { zh: "茶", en: "Tea", ru: "настой", pt: "infusão", hi: "चाय" },
        icon: "tea",
        tea: true,
        allowed: ["goji", "jujube", "ginger"]
      }
    ],
    maxDishes: 12
  };

  function find(list, id) {
    for (let i = 0; i < list.length; i += 1) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function seasonById(id) {
    return find(data.seasons, id);
  }

  function methodById(id) {
    return find(data.methods, id);
  }

  function ingredientById(id) {
    var list = (window.AppData && AppData.ingredients) || [];
    return find(list, id);
  }

  function seasonLabel(id) {
    const item = seasonById(id);
    if (!item) return "";
    return window.I18n ? I18n.pick(item.label) : item.label.zh;
  }

  function methodLabel(id) {
    const item = methodById(id);
    if (!item) return "";
    return window.I18n ? I18n.pick(item.label) : item.label.zh;
  }

  function ingredientLabel(id) {
    const item = ingredientById(id);
    if (!item) return "";
    return window.I18n ? I18n.pick(item.name) : item.name.zh;
  }

  function stars(seasonId, ingredientIds) {
    const season = seasonById(seasonId);
    const ids = Array.isArray(ingredientIds) ? ingredientIds : [];
    if (!season || ids.length < 2) return 0;
    let hits = 0;
    ids.forEach(function (id) {
      if (season.affinity.indexOf(id) !== -1) hits += 1;
    });
    if (hits === ids.length) return 3;
    if (hits * 2 >= ids.length) return 2;
    return 1;
  }

  function teaCompatible(ingredientIds) {
    const tea = methodById("tea");
    if (!tea || !Array.isArray(ingredientIds)) return false;
    return ingredientIds.every(function (id) {
      return tea.allowed.indexOf(id) !== -1;
    });
  }

  function validate(dish) {
    const value = dish || {};
    if (!seasonById(value.season)) return { ok: false, reason: "season" };
    if (!methodById(value.method)) return { ok: false, reason: "method" };
    const ids = Array.isArray(value.ingredients) ? value.ingredients : [];
    if (ids.length < 2 || ids.length > 4) {
      return { ok: false, reason: "ingredients" };
    }
    const unique = ids.every(function (id, index) {
      return ids.indexOf(id) === index;
    });
    if (!unique) return { ok: false, reason: "ingredients" };
    const validIds = ids.every(function (id) {
      return !!ingredientById(id);
    });
    if (!validIds) return { ok: false, reason: "ingredients" };
    const method = methodById(value.method);
    if (method.tea && !teaCompatible(ids)) {
      return { ok: false, reason: "tea" };
    }
    return { ok: true, stars: stars(value.season, ids) };
  }

  function dishName(dish) {
    const value = dish || {};
    const season = seasonLabel(value.season);
    const method = methodById(value.method);
    const names = (value.ingredients || []).map(ingredientLabel);
    if (!season || !method || names.length < 2) return "";
    const lang = window.I18n ? I18n.getLang() : "zh";
    if (lang === "zh") {
      return season + " · " + names.join("、") + method.suffix.zh;
    }
    const connector = { ru: " и ", pt: " e ", hi: " और " }[lang] || " & ";
    const joined =
      names.length > 2
        ? names.slice(0, -1).join(", ") + connector + names[names.length - 1]
        : names.join(connector);
    const suffix = method.suffix[lang] || method.suffix.en;
    return season + " · " + joined + " " + suffix;
  }

  function currentDishName(dish) {
    return dishName(dish);
  }

  function bestStarsBySeason(dishes) {
    const result = {};
    (dishes || []).forEach(function (dish) {
      const value = Number(dish.stars) || 0;
      if (!result[dish.season] || value > result[dish.season]) {
        result[dish.season] = value;
      }
    });
    return result;
  }

  function reactionKey(starsValue) {
    if (starsValue >= 3) return "kitchen.reactionThree";
    if (starsValue === 2) return "kitchen.reactionTwo";
    return "kitchen.reactionOne";
  }

  function noteKey(starsValue) {
    if (starsValue >= 3) return "kitchen.noteThree";
    if (starsValue === 2) return "kitchen.noteTwo";
    return "kitchen.noteOne";
  }

  window.AppData.kitchen = data;
  window.Kitchen = {
    seasons: data.seasons,
    methods: data.methods,
    maxDishes: data.maxDishes,
    seasonById: seasonById,
    methodById: methodById,
    ingredientById: ingredientById,
    seasonLabel: seasonLabel,
    methodLabel: methodLabel,
    ingredientLabel: ingredientLabel,
    stars: stars,
    teaCompatible: teaCompatible,
    validate: validate,
    dishName: dishName,
    currentDishName: currentDishName,
    bestStarsBySeason: bestStarsBySeason,
    reactionKey: reactionKey,
    noteKey: noteKey
  };
})();
