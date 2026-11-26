/* =========================================================
   Content localization for the five-language edition.
   The base data files stay bilingual (zh/en). Russian,
   Portuguese and Hindi packs override culture content in place,
   always restoring the originals before applying a new pack.
   ========================================================= */

window.ContentI18n = (function () {
  "use strict";

  var snapshot = null;

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function capture() {
    if (snapshot) return;
    snapshot = {
      ingredients: clone(window.AppData.ingredients),
      solar: clone(window.AppData.solarTerms),
      sources: clone(window.AppData.culture.sources),
      badges: clone(window.AppData.badges)
    };
  }

  function restore() {
    var data = window.AppData;
    data.ingredients.length = 0;
    snapshot.ingredients.forEach(function (item) { data.ingredients.push(clone(item)); });
    data.solarTerms = clone(snapshot.solar);
    data.culture.sources = clone(snapshot.sources);
    data.badges = clone(snapshot.badges);
  }

  function localized(target, key, value, lang) {
    if (value === undefined || value === null) return;
    if (target[key] && typeof target[key] === "object" && !Array.isArray(target[key])) {
      target[key][lang] = value;
    } else if (Array.isArray(target[key])) {
      target[key][lang] = value;
    } else {
      target[key] = value;
    }
  }

  function applyIngredients(pack, lang) {
    if (!pack || !pack.ingredients) return;
    window.AppData.ingredients.forEach(function (item) {
      var next = pack.ingredients[item.id];
      if (!next) return;
      ["name", "short", "appearance", "origin", "culture", "knowledge"].forEach(function (key) {
        localized(item, key, next[key], lang);
      });
      if (next.quiz && item.quiz) {
        localized(item.quiz, "prompt", next.quiz.prompt, lang);
        localized(item.quiz, "explanation", next.quiz.explanation, lang);
        if (Array.isArray(next.quiz.options)) {
          item.quiz.options.forEach(function (option, index) {
            if (next.quiz.options[index] !== undefined) option[lang] = next.quiz.options[index];
          });
        }
      }
    });
  }

  function applySolar(pack, lang) {
    if (!pack || !pack.solar) return;
    var terms = window.AppData.solarTerms;
    var next = pack.solar;
    localized(terms, "intro", next.intro, lang);
    if (next.winterCase) {
      localized(terms.winterCase, "title", next.winterCase.title, lang);
      localized(terms.winterCase, "text", next.winterCase.text, lang);
    }
    terms.seasons.forEach(function (season) {
      var incoming = next.seasons && next.seasons[season.id];
      if (!incoming) return;
      ["name", "short", "intro", "foodNote", "story", "storyTitle"].forEach(function (key) {
        localized(season, key, incoming[key], lang);
      });
      if (Array.isArray(incoming.terms)) season.terms[lang] = incoming.terms.slice();
      if (Array.isArray(incoming.foods)) season.foods[lang] = incoming.foods.slice();
    });
    if (next.matching) {
      localized(terms.matching, "title", next.matching.title, lang);
      terms.matching.seasons.forEach(function (season) {
        if (next.matching.labels && next.matching.labels[season.key]) {
          season.label[lang] = next.matching.labels[season.key];
        }
        if (next.matching.explanations && next.matching.explanations[season.key]) {
          terms.matching.explanations[season.key][lang] = next.matching.explanations[season.key];
        }
      });
    }
  }

  function applyCulture(pack, lang) {
    if (!pack) return;
    var sources = window.AppData.culture.sources || [];
    if (Array.isArray(pack.cultureSources)) {
      sources.forEach(function (source, index) {
        var incoming = pack.cultureSources[index];
        if (!incoming) return;
        localized(source, "label", incoming.label, lang);
        localized(source, "detail", incoming.detail, lang);
      });
    }
  }

  function applyBadges(pack, lang) {
    if (!pack || !pack.badges) return;
    window.AppData.badges.forEach(function (badge) {
      var incoming = pack.badges[badge.id];
      if (!incoming) return;
      ["name", "subtitle", "description"].forEach(function (key) {
        localized(badge, key, incoming[key], lang);
      });
    });
  }

  function applyKitchen(pack, lang) {
    if (!pack) return;
    var kitchen = window.AppData.kitchen;
    if (!kitchen) return;
    if (pack.kitchenSeasons) {
      kitchen.seasons.forEach(function (season) {
        var text = pack.kitchenSeasons[season.id];
        if (text) season.label[lang] = text;
      });
    }
    if (pack.kitchenMethods) {
      kitchen.methods.forEach(function (method) {
        var tag = pack.kitchenMethods[method.id];
        if (typeof tag === "string") {
          method.label[lang] = tag;
          method.suffix[lang] = tag;
        } else if (tag && tag.label) {
          method.label[lang] = tag.label;
          method.suffix[lang] = tag.label;
        }
      });
    }
  }

  function apply(lang) {
    capture();
    restore();
    var code = lang || (window.I18n ? I18n.getLang() : "zh");
    var pack = window.AppData.langPacks && window.AppData.langPacks[code];
    if (!pack) return;
    applyIngredients(pack, code);
    applySolar(pack, code);
    applyCulture(pack, code);
    applyBadges(pack, code);
    applyKitchen(pack, code);
  }

  return { apply: apply, capture: capture };
})();
