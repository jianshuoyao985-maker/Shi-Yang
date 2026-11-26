/* =========================================================
   食养知味 · Traditional food culture
   ========================================================= */

window.Pages = window.Pages || {};

Pages.FoodCulture = (function () {
  "use strict";

  var openSections = {};
  var draft = null;
  var resultDish = null;
  var kitchenMessage = "";
  var kitchenJustPlated = false;
  var knownDishCount = 0;

  function culture() {
    return AppData.culture;
  }

  function isRead(id) {
    return Game.state.progress.cultureRead.indexOf(id) !== -1;
  }

  function quizEntry(id) {
    return Game.state.progress.cultureQuiz[id] || { solved: false, attempts: 0 };
  }

  function solvedCount() {
    return culture().quizzes.filter(function (quiz) {
      return quizEntry(quiz.id).solved;
    }).length;
  }

  function dishes() {
    var kitchen = Game.state.progress.kitchen || {};
    return Array.isArray(kitchen.dishes) ? kitchen.dishes : [];
  }

  function dishDone() {
    return dishes().length > 0 || Game.state.progress.kitchen.created === true;
  }

  function complete() {
    return Scoring.missionComplete(Game.state, "culture");
  }

  function completionBanner() {
    if (!complete()) return "";
    return (
      '<div class="mission-complete-banner">' +
      "<div><h3>" +
      UI.escape(I18n.t("culture.completeTitle")) +
      "</h3><p>" +
      UI.escape(I18n.t("culture.completeText")) +
      "</p></div>" +
      '<div class="mission-complete-banner__badge">' +
      UI.icon("trophy") +
      UI.escape(I18n.t("culture.completeTitle")) +
      '<a class="btn btn--gold btn--small" href="' +
      Router.href("challenge") +
      '">' +
      UI.escape(I18n.t("culture.completeCta")) +
      " " +
      UI.icon("arrowRight") +
      "</a></div></div>"
    );
  }

  function sectionState(section) {
    return isRead(section.id) ? I18n.t("common.read") : I18n.t(section.stateKey);
  }

  function renderSection(section) {
    var open = !!openSections[section.id];
    return (
      '<article class="culture-section' +
      (open ? " is-open" : "") +
      '" data-culture-section="' +
      UI.attr(section.id) +
      '"><button type="button" class="culture-section__toggle" data-culture-toggle="' +
      UI.attr(section.id) +
      '" aria-expanded="' +
      (open ? "true" : "false") +
      '"><span class="culture-section__num">' +
      UI.escape(section.num) +
      '</span><span class="culture-section__title"><span class="culture-section__name">' +
      UI.escape(I18n.t(section.titleKey)) +
      "</span><span>" +
      UI.escape(I18n.t(section.subKey)) +
      '</span></span><span class="culture-section__state">' +
      UI.icon(isRead(section.id) ? "check" : "book") +
      UI.escape(sectionState(section)) +
      UI.icon("chevronDown") +
      "</span></button>" +
      (open
        ? '<div class="culture-section__body">' +
          section.bodyKeys
            .map(function (key) {
              return "<p>" + UI.escape(I18n.t(key)) + "</p>";
            })
            .join("") +
          '<div class="culture-callout">' +
          UI.icon("spark") +
          "<span>" +
          UI.escape(I18n.t(section.noteKey)) +
          "</span></div></div>"
        : "") +
      "</article>"
    );
  }

  function optionButton(quiz, option, index) {
    var solved = quizEntry(quiz.id).solved;
    var classes = "quiz-option";
    if (solved && index === quiz.correct) classes += " is-correct";
    return (
      '<button type="button" class="' +
      classes +
      '" data-culture-option="' +
      index +
      '"' +
      (solved ? " disabled" : "") +
      '><span class="quiz-option__key">' +
      String.fromCharCode(65 + index) +
      "</span><span>" +
      UI.escape(I18n.t(option.key)) +
      "</span>" +
      (solved && index === quiz.correct
        ? '<span class="quiz-option__check">' + UI.icon("check") + "</span>"
        : "") +
      "</button>"
    );
  }

  function renderQuiz(quiz, index) {
    var solved = quizEntry(quiz.id).solved;
    return (
      '<article class="culture-quiz-card' +
      (solved ? " is-correct" : "") +
      '" data-culture-quiz="' +
      UI.attr(quiz.id) +
      '"><span class="culture-quiz-card__index">' +
      String(index + 1).padStart(2, "0") +
      '</span><div class="culture-quiz-card__body">' +
      '<p class="quiz-card__prompt">' +
      UI.escape(I18n.t(quiz.questionKey)) +
      "</p>" +
      '<div class="quiz-options">' +
      quiz.options
        .map(function (option, optionIndex) {
          return optionButton(quiz, option, optionIndex);
        })
        .join("") +
      "</div>" +
      (solved
        ? '<div class="quiz-feedback is-correct">' +
          UI.icon("check") +
          "<div><strong>" +
          UI.escape(I18n.t("quiz.correct")) +
          "</strong><br>" +
          UI.escape(I18n.t(quiz.explanationKey)) +
          '<span class="quiz-feedback__points">' +
          UI.escape(I18n.t("quiz.pointsAwarded", { points: Scoring.POINTS.cultureQuiz })) +
          "</span></div></div>"
        : '<div data-culture-feedback="' +
          UI.attr(quiz.id) +
          '"></div>') +
      "</div></article>"
    );
  }

  function progressPanel() {
    var read = Game.state.progress.cultureRead.length;
    var solved = solvedCount();
    var made = dishDone() ? 1 : 0;
    return (
      '<div class="culture-progress-card" data-culture-progress="true">' +
      '<div class="culture-progress-card__head"><span>' +
      UI.escape(I18n.t("culture.progressTitle")) +
      "</span><strong>" +
      read +
      " / 3 · " +
      solved +
      " / 4 · " +
      made +
      " / 1</strong></div>" +
      '<div class="culture-progress-row"><span>' +
      UI.escape(I18n.t("culture.progressRead", { done: read })) +
      '</span><div class="mini-progress"><div class="mini-progress__fill" style="width:' +
      Math.round((read / 3) * 100) +
      '%"></div></div></div>' +
      '<div class="culture-progress-row"><span>' +
      UI.escape(I18n.t("culture.progressQuiz", { done: solved })) +
      '</span><div class="mini-progress"><div class="mini-progress__fill" style="width:' +
      Math.round((solved / 4) * 100) +
      '%"></div></div></div>' +
      '<div class="culture-progress-row"><span>' +
      UI.escape(I18n.t("culture.progressKitchen", { done: made })) +
      '</span><div class="mini-progress"><div class="mini-progress__fill" style="width:' +
      made * 100 +
      '%"></div></div></div>' +
      '<div class="culture-progress-card__items"><span>' +
      UI.icon("book") +
      UI.escape(I18n.t("culture.progressRead", { done: read })) +
      "</span><span>" +
      UI.icon("check") +
      UI.escape(I18n.t("culture.progressQuiz", { done: solved })) +
      "</span><span>" +
      UI.icon("bowl") +
      UI.escape(I18n.t("culture.progressKitchen", { done: made })) +
      "</span></div></div>"
    );
  }

  function sourcesPanel() {
    return (
      '<section class="culture-sources">' +
      '<h2>' +
      UI.escape(I18n.t("ingredients.sourceLabel")) +
      "</h2><p>" +
      UI.escape(I18n.t("culture.sourceNote")) +
      "</p><ul>" +
      culture()
        .sources.map(function (source) {
          return (
            '<li><strong>' +
            UI.escape(I18n.pick(source.label)) +
            "</strong><span>" +
            UI.escape(I18n.pick(source.detail)) +
            "</span></li>"
          );
        })
        .join("") +
      "</ul></section>"
    );
  }

  function altName(item) {
    var key = I18n.getLang() === "zh" ? "en" : "zh";
    return item.name[key] || "";
  }

  function emptyDraft(season) {
    return { season: season || "spring", ingredients: [], prepared: [], method: "" };
  }

  function seedDraft() {
    var list = dishes();
    if (list.length < knownDishCount) {
      draft = null;
      resultDish = null;
      kitchenJustPlated = false;
    }
    knownDishCount = list.length;
    if (!draft) {
      var last = list.length ? list[list.length - 1] : null;
      if (last) {
        draft = {
          season: last.season,
          ingredients: last.ingredients.slice(0, 4),
          prepared: last.ingredients.slice(0, 4),
          method: last.method
        };
        resultDish = last;
      } else {
        draft = emptyDraft("spring");
      }
    }
    if (!resultDish && list.length && draft.ingredients.length >= 2) {
      var latest = list[list.length - 1];
      if (
        latest.season === draft.season &&
        latest.method === draft.method &&
        latest.ingredients.join("|") === draft.ingredients.join("|")
      ) {
        resultDish = latest;
      }
    }
    kitchenJustPlated = false;
    return draft;
  }

  function currentSeason() {
    return Kitchen.seasonById(draft.season) || Kitchen.seasons[0];
  }

  function prepComplete() {
    return (
      draft.ingredients.length >= 2 &&
      draft.ingredients.every(function (id) {
        return draft.prepared.indexOf(id) !== -1;
      })
    );
  }

  function missingPrepCount() {
    return draft.ingredients.filter(function (id) {
      return draft.prepared.indexOf(id) === -1;
    }).length;
  }

  function draftValid() {
    var checked = Kitchen.validate({
      season: draft.season,
      ingredients: draft.ingredients,
      method: draft.method
    });
    if (checked.ok && !prepComplete()) {
      return { ok: false, reason: "prep", stars: checked.stars };
    }
    return checked;
  }

  function bestMap() {
    return Kitchen.bestStarsBySeason(dishes());
  }

  function pips(stars) {
    var out = '<span class="kitchen-pips" aria-hidden="true">';
    for (var i = 1; i <= 3; i += 1) {
      out += '<i class="' + (i <= stars ? "is-filled" : "") + '"></i>';
    }
    return out + "</span>";
  }

  function seasonTabs() {
    var best = bestMap();
    var zh = I18n.getLang() === "zh";
    return (
      '<div class="kitchen-seasons" role="tablist" aria-label="' +
      UI.attr(I18n.t("kitchen.seasonStep")) +
      '">' +
      Kitchen.seasons
        .map(function (season) {
          var active = draft.season === season.id;
          var label = I18n.pick(season.label);
          var secondary = zh ? season.label.en.toUpperCase() : "SEASON " + season.code;
          return (
            '<button type="button" class="kitchen-season' +
            (active ? " is-active" : "") +
            '" role="tab" aria-selected="' +
            (active ? "true" : "false") +
            '" data-kitchen-season="' +
            season.id +
            '"><span class="kitchen-season__glyph">' +
            UI.escape(label) +
            '</span><span class="kitchen-season__meta">' +
            '<span class="kitchen-season__label">' +
            UI.escape(secondary) +
            "</span>" +
            pips(best[season.id] || 0) +
            "</span></button>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function selectedChips() {
    if (!draft.ingredients.length) {
      return (
        '<span class="kitchen-picked__empty">' +
        UI.escape(I18n.t("kitchen.bowlEmpty")) +
        "</span>"
      );
    }
    return draft.ingredients
      .map(function (id) {
        return (
          '<span class="kitchen-pick-chip">' +
          UI.escape(Kitchen.ingredientLabel(id)) +
          '<button type="button" data-kitchen-remove="' +
          id +
          '" aria-label="' +
          UI.attr(I18n.t("kitchen.remove")) +
          '">' +
          UI.icon("close") +
          "</button></span>"
        );
      })
      .join("");
  }

  function prepPanel() {
    if (!draft.ingredients.length) return "";
    return (
      '<div class="kitchen-prep" data-kitchen-prep-panel="true"><div class="kitchen-step-head"><span>' +
      UI.escape(I18n.t("kitchen.prepStep")) +
      '</span><strong>' +
      UI.escape(I18n.t("kitchen.prepHint")) +
      '</strong></div><div class="kitchen-prep__grid">' +
      draft.ingredients
        .map(function (id) {
          var chopped = draft.prepared.indexOf(id) !== -1;
          return (
            '<button type="button" class="kitchen-prep__item' +
            (chopped ? " is-chopped" : "") +
            '" data-kitchen-prep="' +
            UI.attr(id) +
            '" aria-pressed="' +
            (chopped ? "true" : "false") +
            '">' +
            UI.icon(chopped ? "check" : "knife") +
            "<span>" +
            UI.escape(Kitchen.ingredientLabel(id)) +
            "</span><small>" +
            UI.escape(I18n.t(chopped ? "kitchen.chopped" : "kitchen.chop")) +
            "</small></button>"
          );
        })
        .join("") +
      "</div></div>"
    );
  }

  function starsRow(stars) {
    var out = '<span class="kitchen-stars" aria-label="' + stars + ' / 3">';
    for (var i = 1; i <= 3; i += 1) {
      out +=
        '<span class="kitchen-star ' +
        (i <= stars ? "is-filled" : "is-muted") +
        '">' +
        UI.icon("star") +
        "</span>";
    }
    return out + "</span>";
  }

  function starsLabel(stars) {
    if (stars >= 3) return I18n.t("kitchen.starThree");
    if (stars === 2) return I18n.t("kitchen.starTwo");
    return I18n.t("kitchen.starOne");
  }

  function resultPanel() {
    if (!resultDish) return "";
    var stars = Number(resultDish.stars) || Kitchen.stars(resultDish.season, resultDish.ingredients);
    var names = resultDish.ingredients.map(Kitchen.ingredientLabel).join(
      I18n.getLang() === "zh" ? " · " : " & "
    );
    var heritage = window.Heritage ? Heritage.evaluate(resultDish) : null;
    return (
      '<article class="kitchen-result' +
      (kitchenJustPlated ? " is-new" : "") +
      '" data-kitchen-result="true">' +
      '<div class="kitchen-result__seal">' +
      UI.escape(I18n.getLang() === "zh" ? "食单" : "MENU") +
      "</div>" +
      '<p class="eyebrow">' +
      UI.escape(I18n.t("kitchen.resultEyebrow")) +
      "</p><h3>" +
      UI.escape(Kitchen.dishName(resultDish)) +
      '</h3><div class="kitchen-result__stars">' +
      starsRow(stars) +
      "<span>" +
      UI.escape(I18n.t("kitchen.starsLabel")) +
      " · " +
      UI.escape(starsLabel(stars)) +
      "</span>" +
      (kitchenJustPlated
        ? '<span class="kitchen-result__points">+' +
          Scoring.POINTS.cultureDish +
          " " +
          UI.escape(I18n.t("common.pts")) +
          "</span>"
        : "") +
      "</div>" +
      '<dl class="kitchen-result__facts"><div><dt>' +
      UI.escape(I18n.t("kitchen.ingredientsLabel")) +
      "</dt><dd>" +
      UI.escape(names) +
      "</dd></div><div><dt>" +
      UI.escape(I18n.t("kitchen.methodLabel")) +
      "</dt><dd>" +
      UI.escape(Kitchen.methodLabel(resultDish.method)) +
      "</dd></div></dl>" +
      '<p class="kitchen-result__note">' +
      UI.escape(I18n.t(Kitchen.noteKey(stars))) +
      "</p>" +
      (heritage
        ? '<div class="heritage-echo"><div class="heritage-echo__head"><span>' +
          UI.escape(I18n.t("kitchen.heritageEcho")) +
          '</span><strong>' +
          UI.escape(heritage.level) +
          " · " +
          heritage.score +
          '/3</strong></div><h4>' +
          UI.escape(heritage.title) +
          '</h4><p>' +
          UI.escape(heritage.note) +
          '</p><small>' +
          UI.escape(I18n.t("kitchen.heritageSource")) +
          " · " +
          UI.escape(heritage.source) +
          "</small></div>"
        : "") +
      '<p class="kitchen-result__reaction">' +
      UI.icon("spark") +
      "<span>" +
      UI.escape(I18n.t(Kitchen.reactionKey(stars))) +
      "</span></p>" +
      '<button type="button" class="btn btn--outline btn--small" data-kitchen-reset>' +
      UI.icon("reset") +
      UI.escape(I18n.t("kitchen.replate")) +
      "</button></article>"
    );
  }

  function stagePanel() {
    var season = currentSeason();
    var checked = draftValid();
    var hint = kitchenMessage || "";
    if (!hint) {
      if (checked.ok) {
        hint = I18n.t("kitchen.bowlTip");
      } else if (checked.reason === "tea") {
        hint = I18n.t("kitchen.methodTeaHint");
      } else if (checked.reason === "prep") {
        hint = I18n.t("kitchen.needPrep", { n: missingPrepCount() });
      } else if (draft.ingredients.length < 2) {
        hint = I18n.t("kitchen.bowlHint");
      } else {
        hint = I18n.t("kitchen.needMethod");
      }
    }
    return (
      '<div class="kitchen-stage" data-kitchen-stage="true">' +
      '<div class="kitchen-bowl" data-kitchen-bowl="true">' +
      Art.kitchenBowl({
        season: draft.season,
        ingredients: draft.ingredients,
        method: draft.method || "congee"
      }) +
      '<span class="kitchen-bowl__season">' +
      UI.escape(I18n.pick(season.label)) +
      "</span></div>" +
      '<div class="kitchen-picked"><span class="kitchen-picked__label">' +
      UI.escape(I18n.t("kitchen.selected", { done: draft.ingredients.length })) +
      "</span>" +
      selectedChips() +
      "</div>" +
      '<div class="kitchen-plate-row"><button type="button" class="btn btn--primary" data-kitchen-plate="true">' +
      UI.icon("bowl") +
      UI.escape(I18n.t("kitchen.plate")) +
      "</button>" +
      '<p class="kitchen-hint' +
      (checked.reason === "tea" || checked.reason === "prep" ? " is-warning" : "") +
      '" data-kitchen-hint="true">' +
      UI.escape(hint) +
      "</p></div>" +
      resultPanel() +
      "</div>"
    );
  }

  function pantryPanel() {
    var season = currentSeason();
    return (
      '<div class="kitchen-pantry">' +
      '<p class="kitchen-season-note" data-kitchen-season-note="true">' +
      UI.escape(I18n.t(season.noteKey)) +
      "</p>" +
      '<div class="kitchen-step-head"><span>' +
      UI.escape(I18n.t("kitchen.ingredientStep")) +
      '</span><strong data-kitchen-count="true">' +
      UI.escape(I18n.t("kitchen.selected", { done: draft.ingredients.length })) +
      "</strong></div>" +
      '<div class="kitchen-ingredients">' +
      AppData.ingredients
        .map(function (item) {
          var index = draft.ingredients.indexOf(item.id);
          var selected = index !== -1;
          return (
            '<button type="button" class="kitchen-ingredient' +
            (selected ? " is-selected" : "") +
            '" data-kitchen-ingredient="' +
            item.id +
            '" aria-pressed="' +
            (selected ? "true" : "false") +
            '"><span class="kitchen-ingredient__art">' +
            Art.ingredient(item) +
            '</span><span class="kitchen-ingredient__body"><span class="kitchen-ingredient__name">' +
            UI.escape(I18n.pick(item.name)) +
            '</span><span class="kitchen-ingredient__alt">' +
            UI.escape(altName(item)) +
            "</span></span>" +
            (selected
              ? '<span class="kitchen-ingredient__order">' + (index + 1) + "</span>"
              : "") +
            "</button>"
          );
        })
        .join("") +
      "</div>" +
      prepPanel() +
      '<div class="kitchen-step-head"><span>' +
      UI.escape(I18n.t("kitchen.methodStep")) +
      "</span></div>" +
      '<div class="kitchen-methods">' +
      Kitchen.methods
        .map(function (method) {
          var active = draft.method === method.id;
          return (
            '<button type="button" class="kitchen-method' +
            (active ? " is-active" : "") +
            '" data-kitchen-method="' +
            method.id +
            '" aria-pressed="' +
            (active ? "true" : "false") +
            '">' +
            UI.icon(method.icon) +
            "<span>" +
            UI.escape(Kitchen.methodLabel(method.id)) +
            "</span></button>"
          );
        })
        .join("") +
      "</div>" +
      '<div class="kitchen-pairing"><span class="kitchen-pairing__label">' +
      UI.escape(I18n.t("kitchen.seasonPairing")) +
      '</span><span class="kitchen-pairing__list">' +
      season.affinity
        .map(function (id) {
          return (
            '<span class="kitchen-pairing__chip">' +
            UI.escape(Kitchen.ingredientLabel(id)) +
            "</span>"
          );
        })
        .join("") +
      "</span></div></div>"
    );
  }

  function kitchenSection() {
    return (
      '<section class="kitchen" id="seasonal-kitchen" data-kitchen="true">' +
      '<div class="kitchen-head"><div><p class="eyebrow">' +
      UI.escape(I18n.t("kitchen.eyebrow")) +
      "</p><h2>" +
      UI.escape(I18n.t("kitchen.title")) +
      "</h2><p>" +
      UI.escape(I18n.t("kitchen.subtitle")) +
      '</p></div><div class="kitchen-head__meta"><span class="chip chip--gold">' +
      UI.escape(I18n.t("kitchen.count", { n: dishes().length })) +
      "</span><p>" +
      UI.escape(I18n.t("kitchen.intro")) +
      "</p></div></div>" +
      Guide.note("kitchen", { compact: true, className: "guide-note--kitchen", mood: "think" }) +
      '<p class="kitchen-step-label">' +
      UI.escape(I18n.t("kitchen.seasonStep")) +
      "</p>" +
      seasonTabs() +
      '<div class="kitchen-workbench">' +
      stagePanel() +
      pantryPanel() +
      "</div>" +
      '<p class="kitchen-footnote">' +
      UI.icon("info") +
      UI.escape(I18n.t("kitchen.historyNote")) +
      "</p></section>"
    );
  }

  function render() {
    seedDraft();
    return (
      '<section class="page page--culture"><div class="container">' +
      '<div class="page-heading">' +
      '<p class="eyebrow">' +
      UI.escape(I18n.t("culture.eyebrow")) +
      "</p><h1>" +
      UI.escape(I18n.t("culture.title")) +
      "</h1><p>" +
      UI.escape(I18n.t("culture.subtitle")) +
      "</p><p>" +
      UI.escape(I18n.t("culture.intro")) +
      "</p></div>" +
      Guide.note("culture") +
      '<div data-culture-completion="true">' +
      completionBanner() +
      "</div>" +
      '<div class="culture-layout">' +
      '<aside class="culture-aside">' +
      '<div class="culture-emblem">' +
      '<div class="culture-emblem__seal">食养</div>' +
      '<h2>"' +
      UI.escape(I18n.t("culture.introAside")) +
      '"</h2>' +
      '<p class="en">FOOD · CULTURE · SEASON</p>' +
      '<p>' +
      UI.escape(I18n.t("culture.intro")) +
      '</p><div class="culture-emblem__note">' +
      UI.escape(I18n.t("culture.asideNote")) +
      "</div></div>" +
      '<div class="culture-keywords">' +
      '<span class="chip chip--gold">' +
      UI.escape(I18n.t("culture.asideOne")) +
      "</span><span class=\"chip\">" +
      UI.escape(I18n.t("culture.asideTwo")) +
      "</span><span class=\"chip\">" +
      UI.escape(I18n.t("culture.asideThree")) +
      "</span></div>" +
      progressPanel() +
      '<div class="culture-aside__links">' +
      '<button type="button" class="btn btn--ghost btn--small" data-scroll-to="seasonal-kitchen">' +
      UI.icon("bowl") +
      UI.escape(I18n.t("culture.asideKitchen")) +
      "</button>" +
      '<button type="button" class="btn btn--ghost btn--small" data-scroll-to="culture-quiz">' +
      UI.icon("question") +
      UI.escape(I18n.t("culture.asideQuiz")) +
      "</button></div></aside>" +
      '<div class="culture-main">' +
      culture()
        .sections.map(function (section) {
          return renderSection(section);
        })
        .join("") +
      "</div></div>" +
      kitchenSection() +
      '<section class="culture-quiz-wrap" id="culture-quiz">' +
      '<div class="culture-quiz-head"><div>' +
      '<p class="eyebrow">' +
      UI.escape(I18n.t("culture.quizEyebrow")) +
      "</p><h2>" +
      UI.escape(I18n.t("culture.quizTitle")) +
      "</h2><p>" +
      UI.escape(I18n.t("culture.quizText")) +
      '</p></div><span class="chip chip--gold" data-quiz-count="true">' +
      UI.escape(I18n.t("culture.quizProgress", { done: solvedCount() })) +
      "</span></div>" +
      '<div class="quiz-stack" data-culture-quizzes="true">' +
      culture()
        .quizzes.map(function (quiz, index) {
          return renderQuiz(quiz, index);
        })
        .join("") +
      "</div></section>" +
      sourcesPanel() +
      '<div class="page-actions"><a class="btn btn--ghost" href="' +
      Router.href("map") +
      '">' +
      UI.icon("arrowLeft") +
      UI.escape(I18n.t("culture.backMap")) +
      "</a></div>" +
      "</div></section>"
    );
  }

  function refreshCulture() {
    var holder = document.querySelector("[data-culture-completion]");
    if (holder) holder.innerHTML = completionBanner();
    var progress = document.querySelector("[data-culture-progress]");
    if (progress) progress.outerHTML = progressPanel();
    var counter = document.querySelector("[data-quiz-count]");
    if (counter) {
      counter.textContent = I18n.t("culture.quizProgress", { done: solvedCount() });
    }
    document.querySelectorAll("[data-culture-section]").forEach(function (node) {
      var id = node.getAttribute("data-culture-section");
      var state = node.querySelector(".culture-section__state");
      var section = culture().sections.filter(function (candidate) {
        return candidate.id === id;
      })[0];
      if (state && section) {
        state.innerHTML =
          UI.icon(isRead(id) ? "check" : "book") +
          UI.escape(sectionState(section)) +
          UI.icon("chevronDown");
      }
    });
  }

  function bindSections() {
    var main = document.querySelector(".culture-main");
    if (!main) return;
    main.addEventListener("click", function (event) {
      var toggle = event.target.closest("[data-culture-toggle]");
      if (!toggle) return;
      var id = toggle.getAttribute("data-culture-toggle");
      openSections[id] = !openSections[id];
      if (openSections[id]) {
        Game.markCultureRead(id);
      }
      var section = culture().sections.filter(function (candidate) {
        return candidate.id === id;
      })[0];
      var node = toggle.closest("[data-culture-section]");
      if (node && section) node.outerHTML = renderSection(section);
      refreshCulture();
    });
  }

  function bindQuizzes() {
    var stack = document.querySelector("[data-culture-quizzes]");
    if (!stack) return;
    stack.addEventListener("click", function (event) {
      var option = event.target.closest("[data-culture-option]");
      if (!option) return;
      var card = option.closest("[data-culture-quiz]");
      if (!card) return;
      var id = card.getAttribute("data-culture-quiz");
      var quiz = culture().quizzes.filter(function (candidate) {
        return candidate.id === id;
      })[0];
      if (!quiz || quizEntry(id).solved) return;
      var index = Number(option.getAttribute("data-culture-option"));
      var correct = index === quiz.correct;
      var result = Game.answerCultureQuiz(id, correct);
      if (correct) {
        var indexNumber = culture().quizzes.indexOf(quiz);
        card.outerHTML = renderQuiz(quiz, indexNumber);
        refreshCulture();
      } else {
        option.classList.add("is-wrong");
        option.disabled = true;
        var feedback = card.querySelector('[data-culture-feedback="' + id + '"]');
        if (feedback) {
          feedback.innerHTML =
            '<div class="quiz-feedback is-wrong">' +
            UI.icon("question") +
            "<div><strong>" +
            UI.escape(I18n.t("quiz.incorrect")) +
            "</strong><br>" +
            UI.escape(I18n.t(quiz.explanationKey)) +
            '<span class="quiz-feedback__points">' +
            UI.escape(I18n.t("quiz.retry")) +
            "</span></div></div>";
        }
        refreshCulture();
      }
      if (result && result.newlySolved) refreshCulture();
    });
  }

  function refreshKitchenPartial() {
    var holder = document.querySelector("[data-kitchen]");
    if (!holder) return;
    var stage = holder.querySelector("[data-kitchen-stage]");
    if (stage) stage.outerHTML = stagePanel();
    var pantry = holder.querySelector(".kitchen-pantry");
    if (pantry) pantry.outerHTML = pantryPanel();
    var tabs = holder.querySelector(".kitchen-seasons");
    if (tabs) tabs.outerHTML = seasonTabs();
    var count = holder.querySelector(".kitchen-head .chip");
    if (count) {
      count.textContent = I18n.t("kitchen.count", { n: dishes().length });
    }
  }

  function refreshKitchenFull() {
    var holder = document.querySelector("[data-kitchen]");
    if (holder) holder.outerHTML = kitchenSection();
  }

  function setKitchenMessage(message) {
    kitchenMessage = message || "";
    refreshKitchenPartial();
  }

  function plateDish() {
    var checked = draftValid();
    if (!checked.ok) {
      var text = I18n.t("kitchen.needIngredients", {
        n: Math.max(0, 2 - draft.ingredients.length)
      });
      if (checked.reason === "method") text = I18n.t("kitchen.needMethod");
      if (checked.reason === "tea") text = I18n.t("kitchen.methodTeaHint");
      if (checked.reason === "prep") text = I18n.t("kitchen.needPrep", { n: missingPrepCount() });
      setKitchenMessage(text);
      return;
    }
    var result = Game.createDish({
      season: draft.season,
      ingredients: draft.ingredients.slice(),
      method: draft.method
    });
    if (!result.ok) {
      var errorText = I18n.t("kitchen.needIngredients", {
        n: Math.max(0, 2 - draft.ingredients.length)
      });
      if (result.reason === "method") errorText = I18n.t("kitchen.needMethod");
      if (result.reason === "tea") errorText = I18n.t("kitchen.methodTeaHint");
      setKitchenMessage(errorText);
      return;
    }
    draft = {
      season: result.dish.season,
      ingredients: result.dish.ingredients.slice(),
      prepared: result.dish.ingredients.slice(),
      method: result.dish.method
    };
    resultDish = result.dish;
    kitchenJustPlated = true;
    kitchenMessage = "";
    refreshKitchenFull();
    refreshCulture();
    var card = document.querySelector("[data-kitchen-result]");
    if (card) {
      try {
        card.scrollIntoView({ behavior: "smooth", block: "center" });
      } catch (error) {
        card.scrollIntoView();
      }
    }
  }

  function bindKitchen() {
    var page = document.querySelector(".page--culture");
    if (!page || page.dataset.kitchenBound === "true") return;
    page.dataset.kitchenBound = "true";
    page.addEventListener("click", function (event) {
      var scroll = event.target.closest("[data-scroll-to]");
      if (scroll) {
        var target = document.getElementById(scroll.getAttribute("data-scroll-to"));
        if (target) {
          try {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
          } catch (error) {
            target.scrollIntoView();
          }
        }
        return;
      }
      if (!event.target.closest("[data-kitchen]")) return;
      var season = event.target.closest("[data-kitchen-season]");
      if (season) {
        draft.season = season.getAttribute("data-kitchen-season");
        kitchenMessage = "";
        resultDish = null;
        refreshKitchenPartial();
        return;
      }
      var ingredient = event.target.closest("[data-kitchen-ingredient]");
      if (ingredient) {
        var id = ingredient.getAttribute("data-kitchen-ingredient");
        var index = draft.ingredients.indexOf(id);
        if (index === -1) {
          if (draft.ingredients.length < 4) {
            draft.ingredients.push(id);
          } else {
            var dropped = draft.ingredients.shift();
            draft.prepared = draft.prepared.filter(function (value) {
              return value !== dropped;
            });
            draft.ingredients.push(id);
          }
        } else {
          draft.ingredients.splice(index, 1);
          draft.prepared = draft.prepared.filter(function (value) {
            return value !== id;
          });
        }
        kitchenMessage = "";
        resultDish = null;
        refreshKitchenPartial();
        return;
      }
      var remove = event.target.closest("[data-kitchen-remove]");
      if (remove) {
        var removeId = remove.getAttribute("data-kitchen-remove");
        draft.ingredients = draft.ingredients.filter(function (item) {
          return item !== removeId;
        });
        draft.prepared = draft.prepared.filter(function (item) {
          return item !== removeId;
        });
        kitchenMessage = "";
        resultDish = null;
        refreshKitchenPartial();
        return;
      }
      var prep = event.target.closest("[data-kitchen-prep]");
      if (prep) {
        var prepId = prep.getAttribute("data-kitchen-prep");
        if (draft.ingredients.indexOf(prepId) !== -1 && draft.prepared.indexOf(prepId) === -1) {
          draft.prepared.push(prepId);
          kitchenMessage = "";
          resultDish = null;
          refreshKitchenPartial();
        }
        return;
      }
      var method = event.target.closest("[data-kitchen-method]");
      if (method) {
        draft.method = method.getAttribute("data-kitchen-method");
        kitchenMessage = "";
        resultDish = null;
        refreshKitchenPartial();
        return;
      }
      var plate = event.target.closest("[data-kitchen-plate]");
      if (plate) {
        plateDish();
        return;
      }
      var reset = event.target.closest("[data-kitchen-reset]");
      if (reset) {
        draft = emptyDraft(draft.season);
        kitchenMessage = "";
        resultDish = null;
        kitchenJustPlated = false;
        refreshKitchenPartial();
      }
    });
  }

  function mount() {
    bindSections();
    bindQuizzes();
    bindKitchen();
    openSections = {};
    UI.reveal(".reveal");
  }

  return { render: render, mount: mount };
})();
