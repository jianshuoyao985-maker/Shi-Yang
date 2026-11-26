/* =========================================================
   食养知味 · Solar terms and seasonal food
   ========================================================= */

window.Pages = window.Pages || {};

Pages.SolarTerms = (function () {
  "use strict";

  var data = function () {
    return AppData.solarTerms;
  };
  var activeSeason = "spring";
  var selectedMatch = "";

  function seasonById(id) {
    return data().seasons.filter(function (season) {
      return season.id === id;
    })[0];
  }

  function isRead(id) {
    return Game.state.progress.solarRead.indexOf(id) !== -1;
  }

  function localizedList(value) {
    if (!value) return [];
    var lang = I18n.getLang();
    return value[lang] || value.en || value.zh || [];
  }

  function secondaryName(season) {
    return I18n.getLang() === "zh" ? season.name.en : season.name.zh;
  }

  function solvedPairs() {
    return Game.state.progress.solarMatch.solvedPairs || [];
  }

  function pairSolved(id) {
    return solvedPairs().indexOf(id) !== -1;
  }

  function complete() {
    return Scoring.missionComplete(Game.state, "solar");
  }

  function readProgress() {
    return Game.state.progress.solarRead.length;
  }

  function completionBanner() {
    if (!complete()) return "";
    return (
      '<div class="mission-complete-banner">' +
      "<div><h3>" +
      UI.escape(I18n.t("solar.completeTitle")) +
      "</h3><p>" +
      UI.escape(I18n.t("solar.completeText")) +
      "</p></div>" +
      '<div class="mission-complete-banner__badge">' +
      UI.icon("sun") +
      UI.escape(I18n.t("solar.matchAllDone")) +
      '<a class="btn btn--gold btn--small" href="' +
      Router.href("food-culture") +
      '">' +
      UI.escape(I18n.t("solar.completeCta")) +
      " " +
      UI.icon("arrowRight") +
      "</a></div></div>"
    );
  }

  function seasonTabs() {
    return data()
      .seasons.map(function (season) {
        var read = isRead(season.id);
        return (
          '<button type="button" class="season-tab ' +
          (season.id === activeSeason ? "is-active" : "") +
          (read ? " is-read" : "") +
          '" data-season="' +
          UI.attr(season.id) +
          '" aria-pressed="' +
          (season.id === activeSeason ? "true" : "false") +
          '"><span class="season-tab__glyph" aria-hidden="true">' +
          UI.escape(season.short.zh) +
          '</span><span class="season-tab__name">' +
          UI.escape(I18n.pick(season.name)) +
          '</span><span class="season-tab__en">' +
          UI.escape(secondaryName(season)) +
          '</span><span class="season-tab__read">' +
          UI.icon(read ? "check" : "book") +
          UI.escape(read ? I18n.t("solar.readOk") : I18n.t("solar.readNo")) +
          "</span></button>"
        );
      })
      .join("");
  }

  function seasonPanel() {
    var season = seasonById(activeSeason);
    var terms = localizedList(season.terms);
    var foods = localizedList(season.foods);
    return (
      '<article class="season-panel" data-season-panel="true">' +
      '<div class="season-panel__art">' +
      Art.season(season.id) +
      '<div class="season-panel__season-label"><strong>' +
      UI.escape(season.short.zh) +
      "</strong><span>" +
      UI.escape(I18n.pick(season.short)) +
      "</span></div></div>" +
      '<div class="season-panel__body">' +
      '<div class="season-terms">' +
      terms
        .map(function (term, index) {
          return (
            '<span class="season-term-chip"><b>' +
            String(index + 1).padStart(2, "0") +
            "</b>" +
            UI.escape(term) +
            "</span>"
          );
        })
        .join("") +
      "</div>" +
      "<h3>" +
      UI.escape(I18n.pick(season.storyTitle)) +
      "</h3><p>" +
      UI.escape(I18n.pick(season.intro)) +
      '</p><div class="season-foods"><span class="season-foods__label">' +
      UI.escape(I18n.t("solar.seasonFoodTitle")) +
      "</span>" +
      foods
        .map(function (food) {
          return '<span class="season-food-tag">' + UI.escape(food) + "</span>";
        })
        .join("") +
      '</div><div class="region-note">' +
      UI.icon("info") +
      "<span>" +
      UI.escape(I18n.pick(season.foodNote)) +
      "</span></div></div></article>"
    );
  }

  function winterCase() {
    return (
      '<section class="winter-case">' +
      '<div class="winter-case__art">' +
      Art.season("winter") +
      "</div>" +
      '<div class="winter-case__copy">' +
      '<p class="eyebrow">' +
      UI.escape(I18n.t("solar.matchEyebrow")) +
      "</p><h2>" +
      UI.escape(I18n.pick(data().winterCase.title)) +
      "</h2><p>" +
      UI.escape(I18n.pick(data().winterCase.text)) +
      '</p><div class="region-note">' +
      UI.icon("info") +
      "<span>" +
      UI.escape(I18n.t("solar.winterCaseNote")) +
      "</span></div></div></section>"
    );
  }

  function leftItems() {
    var pairs = solvedPairs();
    return data()
      .matching.seasons.map(function (season, index) {
        var matched = pairs.indexOf(season.key) !== -1;
        return (
          '<button type="button" class="match-item' +
          (matched ? " is-matched" : "") +
          '" data-match-season="' +
          UI.attr(season.key) +
          '"' +
          (matched ? " disabled" : "") +
          '><span class="match-item__mark">' +
          (matched ? UI.icon("check") : String(index + 1).padStart(2, "0")) +
          '</span><span class="match-term"><strong>' +
          UI.escape(I18n.pick(season.label)) +
          "</strong><span>" +
          UI.escape(season.key.toUpperCase()) +
          "</span></span></button>"
        );
      })
      .join("");
  }

  function rightItems() {
    var order = ["summer", "winter", "spring", "autumn"];
    var pairs = solvedPairs();
    return order
      .map(function (key, index) {
        var matched = pairs.indexOf(key) !== -1;
        return (
          '<button type="button" class="match-item' +
          (matched ? " is-matched" : "") +
          '" data-match-story="' +
          UI.attr(key) +
          '"' +
          (matched ? " disabled" : "") +
          '><span class="match-item__mark">' +
          (matched ? UI.icon("check") : String.fromCharCode(65 + index)) +
          '</span><span class="match-story">' +
          UI.escape(I18n.pick(data().matching.explanations[key])) +
          "</span></button>"
        );
      })
      .join("");
  }

  function matchingSection() {
    return (
      '<section class="matching-section section" id="solar-match">' +
      '<div class="matching-section__head"><div>' +
      '<p class="eyebrow">' +
      UI.escape(I18n.t("solar.matchEyebrow")) +
      "</p><h2>" +
      UI.escape(I18n.t("solar.matchTitle")) +
      "</h2><p>" +
      UI.escape(I18n.t("solar.matchText")) +
      "</p></div>" +
      '<span class="match-progress" data-match-progress="true">' +
      UI.escape(I18n.t("solar.matchStatus", { done: solvedPairs().length })) +
      "</span></div>" +
      '<div class="match-grid"><div class="match-column">' +
      '<span class="match-column__label">' +
      UI.escape(I18n.t("solar.matchColumnSeason")) +
      "</span>" +
      leftItems() +
      '</div><div class="match-column">' +
      '<span class="match-column__label">' +
      UI.escape(I18n.t("solar.matchColumnStory")) +
      "</span>" +
      rightItems() +
      "</div></div>" +
      '<p class="match-hint">' +
      UI.escape(I18n.t("solar.matchHint")) +
      "</p>" +
      '<div class="inline-feedback" data-match-feedback="true">' +
      UI.icon("spark") +
      "<span>" +
      UI.escape(I18n.t("solar.matchText")) +
      "</span></div>" +
      "</section>"
    );
  }

  function sources() {
    return (
      '<div class="solar-sources"><p class="solar-sources__title">' +
      UI.escape(I18n.t("ingredients.sourceLabel")) +
      "</p><ul>" +
      data()
        .sources.map(function (source) {
          return "<li>" + UI.escape(I18n.pick(source)) + "</li>";
        })
        .join("") +
      "</ul></div>"
    );
  }

  function render() {
    var missionDone = complete();
    return (
      '<section class="page page--solar"><div class="container">' +
      '<div class="page-heading">' +
      '<p class="eyebrow">' +
      UI.escape(I18n.t("solar.eyebrow")) +
      "</p><h1>" +
      UI.escape(I18n.t("solar.title")) +
      "</h1><p>" +
      UI.escape(I18n.t("solar.subtitle")) +
      "</p><p>" +
      UI.escape(I18n.t("solar.intro")) +
      "</p></div>" +
      Guide.note("solar", { compact: true }) +
      '<div class="solar-intro-strip">' +
      '<div class="solar-fact"><div class="solar-fact__value">' +
      UI.escape(I18n.t("solar.factOneValue")) +
      '</div><div class="solar-fact__label">' +
      UI.escape(I18n.t("solar.factOneLabel")) +
      '</div></div><div class="solar-fact"><div class="solar-fact__value">' +
      UI.escape(I18n.t("solar.factTwoValue")) +
      '</div><div class="solar-fact__label">' +
      UI.escape(I18n.t("solar.factTwoLabel")) +
      '</div></div><div class="solar-fact"><div class="solar-fact__value">' +
      UI.escape(I18n.t("solar.factThreeValue")) +
      '</div><div class="solar-fact__label">' +
      UI.escape(I18n.t("solar.factThreeLabel")) +
      "</div></div></div>" +
      '<div class="solar-guide">' +
      '<span class="solar-guide__icon">' +
      UI.icon("sun") +
      '</span><div><h2>' +
      UI.escape(I18n.t("solar.guideTitle")) +
      "</h2><p>" +
      UI.escape(I18n.t("solar.guideText")) +
      '</p></div><span class="solar-guide__count" data-read-progress="true">' +
      UI.escape(I18n.t("solar.readingProgress", { done: readProgress() })) +
      "</span></div>" +
      '<div data-completion="' +
      (missionDone ? "done" : "open") +
      '">' +
      completionBanner() +
      "</div>" +
      '<div class="solar-layout"><div class="season-sidebar">' +
      '<div class="season-tabs" role="group" aria-label="' +
      UI.attr(I18n.t("solar.tabsLabel")) +
      '" data-season-tabs="true">' +
      seasonTabs() +
      '</div><div class="season-reading-progress" data-season-progress="true">' +
      UI.escape(I18n.t("solar.readingProgress", { done: readProgress() })) +
      "</div></div>" +
      '<div data-season-panel-wrap="true">' +
      seasonPanel() +
      "</div></div>" +
      winterCase() +
      matchingSection() +
      sources() +
      '<div class="page-actions"><a class="btn btn--ghost" href="' +
      Router.href("map") +
      '">' +
      UI.icon("arrowLeft") +
      UI.escape(I18n.t("solar.backMap")) +
      "</a></div>" +
      "</div></section>"
    );
  }

  function refreshProgress() {
    var reading = I18n.t("solar.readingProgress", { done: readProgress() });
    document.querySelectorAll("[data-read-progress], [data-season-progress]").forEach(function (node) {
      node.textContent = reading;
    });
    var match = document.querySelector("[data-match-progress]");
    if (match) match.textContent = I18n.t("solar.matchStatus", { done: solvedPairs().length });
    var holder = document.querySelector("[data-completion]");
    if (holder) {
      holder.innerHTML = completionBanner();
      holder.setAttribute("data-completion", complete() ? "done" : "open");
    }
  }

  function showFeedback(kind, text) {
    var holder = document.querySelector("[data-match-feedback]");
    if (!holder) return;
    holder.className = "inline-feedback " + (kind ? "is-" + kind : "");
    holder.innerHTML = UI.icon(kind === "wrong" ? "question" : "check") + "<span>" + UI.escape(text) + "</span>";
  }

  function bindSeasonTabs() {
    var wrap = document.querySelector("[data-season-tabs]");
    if (!wrap) return;
    wrap.addEventListener("click", function (event) {
      var tab = event.target.closest("[data-season]");
      if (!tab) return;
      activeSeason = tab.getAttribute("data-season");
      if (!isRead(activeSeason)) {
        Game.markSolarRead(activeSeason);
      }
      var panelWrap = document.querySelector("[data-season-panel-wrap]");
      if (panelWrap) panelWrap.innerHTML = seasonPanel();
      wrap.querySelectorAll("[data-season]").forEach(function (button) {
        var id = button.getAttribute("data-season");
        button.classList.toggle("is-active", id === activeSeason);
        button.classList.toggle("is-read", isRead(id));
        button.setAttribute("aria-pressed", id === activeSeason ? "true" : "false");
        var readLabel = button.querySelector(".season-tab__read");
        if (readLabel) {
          readLabel.innerHTML =
            UI.icon(isRead(id) ? "check" : "book") +
            UI.escape(isRead(id) ? I18n.t("solar.readOk") : I18n.t("solar.readNo"));
        }
      });
      refreshProgress();
    });
  }

  function bindMatching() {
    var section = document.getElementById("solar-match");
    if (!section) return;
    section.addEventListener("click", function (event) {
      var seasonButton = event.target.closest("[data-match-season]");
      var storyButton = event.target.closest("[data-match-story]");
      if (seasonButton && !seasonButton.disabled) {
        selectedMatch = seasonButton.getAttribute("data-match-season");
        section.querySelectorAll("[data-match-season]").forEach(function (button) {
          button.classList.toggle("is-selected", button === seasonButton);
        });
        showFeedback("", I18n.t("solar.matchHint"));
        return;
      }
      if (!storyButton || storyButton.disabled) return;
      var meaning = storyButton.getAttribute("data-match-story");
      if (!selectedMatch) {
        showFeedback("wrong", I18n.t("solar.matchHint"));
        return;
      }
      if (selectedMatch === meaning) {
        var result = Game.markSolarPair(selectedMatch);
        var explanation = I18n.pick(data().matching.explanations[meaning]);
        section.querySelectorAll('[data-match-season="' + meaning + '"]').forEach(function (node) {
          node.classList.remove("is-selected");
          node.classList.add("is-matched");
          node.disabled = true;
          var mark = node.querySelector(".match-item__mark");
          if (mark) mark.innerHTML = UI.icon("check");
        });
        section.querySelectorAll('[data-match-story="' + meaning + '"]').forEach(function (node) {
          node.classList.add("is-matched");
          node.disabled = true;
          var mark = node.querySelector(".match-item__mark");
          if (mark) mark.innerHTML = UI.icon("check");
        });
        showFeedback("correct", I18n.t("solar.matchSuccess") + " " + explanation);
        selectedMatch = "";
        refreshProgress();
        if (result.solved && !complete()) {
          refreshProgress();
        }
      } else {
        Game.noteSolarAttempt();
        storyButton.classList.add("is-wrong");
        showFeedback("wrong", I18n.t("solar.matchWrong"));
        window.setTimeout(function () {
          storyButton.classList.remove("is-wrong");
        }, 420);
      }
    });
  }

  function mount() {
    if (!seasonById(activeSeason)) activeSeason = "spring";
    bindSeasonTabs();
    bindMatching();
    var target = document.getElementById("solar-match");
    if (complete() && target && !document.querySelector(".mission-complete-banner")) {
      refreshProgress();
    }
    UI.reveal(".reveal");
  }

  return { render: render, mount: mount };
})();
