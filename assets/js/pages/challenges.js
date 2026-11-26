/* =========================================================
   食养知味 · Cultural challenge
   All three interactions are tap based and replay-safe.
   ========================================================= */

window.Pages = window.Pages || {};

Pages.Challenges = (function () {
  "use strict";

  var selectedConcept = "";
  var selectedMeaning = "";
  var identifyMessage = null;
  var matchMessage = null;
  var scenarioMessage = null;
  var banquetDraft = null;
  var banquetMessage = null;

  function data() {
    return AppData.challenges;
  }

  function entry(id) {
    return Game.state.progress.challenge[id] || {
      solved: false,
      attempts: 0,
      firstTry: false,
      solvedPairs: []
    };
  }

  function doneCount() {
    return Scoring.challengeDoneCount(Game.state);
  }

  function feedbackBlock(message, kind) {
    if (!message) return "";
    return (
      '<div class="quiz-feedback is-' +
      kind +
      '">' +
      UI.icon(kind === "correct" ? "check" : "question") +
      "<div><strong>" +
      UI.escape(message.title) +
      "</strong><br>" +
      UI.escape(message.text) +
      "</div></div>"
    );
  }

  function stageHead(num, label, title, text, done) {
    return (
      '<div class="challenge-stage__head"><span class="challenge-stage__num">' +
      (done ? UI.icon("check") : num) +
      '</span><div class="challenge-stage__title"><h2>' +
      UI.escape(label) +
      " · " +
      UI.escape(title) +
      "</h2><p>" +
      UI.escape(text) +
      '</p></div><span class="stage-status">' +
      UI.icon(done ? "check" : "play") +
      UI.escape(done ? I18n.t("quiz.answered") : I18n.t("quiz.chooseOne")) +
      "</span></div>"
    );
  }

  function identifyStage() {
    var challenge = data().identify;
    var state = entry("identify");
    var correctIndex = challenge.options.indexOf(challenge.correct);
    var artItem = AppData.ingredients.filter(function (item) {
      return item.id === challenge.ingredientId;
    })[0];

    var options = challenge.options
      .map(function (id, index) {
        var label = I18n.t("challenge.identifyOptions")[index] || id;
        var classes = "quiz-option";
        if (state.solved && index === correctIndex) classes += " is-correct";
        return (
          '<button type="button" class="' +
          classes +
          '" data-identify="' +
          UI.attr(id) +
          '"' +
          (state.solved ? " disabled" : "") +
          '><span class="quiz-option__key">' +
          String.fromCharCode(65 + index) +
          "</span><span>" +
          UI.escape(label) +
          "</span>" +
          (state.solved && index === correctIndex
            ? '<span class="quiz-option__check">' + UI.icon("check") + "</span>"
            : "") +
          "</button>"
        );
      })
      .join("");

    return (
      '<section class="challenge-stage' +
      (state.solved ? " is-done" : "") +
      '" data-stage="identify">' +
      stageHead(
        "01",
        I18n.t("challenge.stageOne"),
        I18n.t("challenge.stageOneTitle"),
        I18n.t("challenge.stageOneText"),
        state.solved
      ) +
      '<div class="challenge-stage__body"><div class="identify-layout">' +
      '<div class="identify-art">' +
      Art.ingredient(artItem) +
      '<span class="identify-art__veil">' +
      UI.icon("spark") +
      UI.escape(I18n.t("challenge.stageOneTitle")) +
      "</span></div>" +
      '<div class="identify-copy">' +
      '<div class="round-dots"><span class="round-dot is-done"></span>' +
      '<span class="round-dot ' +
      (state.solved ? "is-done" : "is-current") +
      '"></span><span class="round-dot"></span></div>' +
      "<h3>" +
      UI.escape(I18n.t("challenge.identifyQuestion")) +
      "</h3><p>" +
      UI.escape(I18n.t("challenge.identifyHint")) +
      '</p><div class="quiz-options">' +
      options +
      "</div>" +
      (state.solved
        ? feedbackBlock(
            {
              title: I18n.t("challenge.identifyCorrect"),
              text: I18n.t("challenge.identifyExp")
            },
            "correct"
          )
        : feedbackBlock(identifyMessage, "wrong")) +
      (state.solved
        ? '<div class="stage-next"><a class="btn btn--gold btn--small" href="#challenge-match">' +
          UI.escape(I18n.t("challenge.nextChallenge")) +
          " " +
          UI.icon("arrowRight") +
          "</a></div>"
        : "") +
      "</div></div></div></section>"
    );
  }

  function matchStage() {
    var matching = data().matching;
    var state = entry("matching");
    var solvedPairs = state.solvedPairs || [];

    var concepts = matching.pairs
      .map(function (pair) {
        var matched = solvedPairs.indexOf(pair.id) !== -1;
        var selected = selectedConcept === pair.id;
        return (
          '<button type="button" class="match-item' +
          (selected ? " is-selected" : "") +
          (matched ? " is-matched" : "") +
          '" data-ch-concept="' +
          UI.attr(pair.id) +
          '"' +
          (matched ? " disabled" : "") +
          '><span class="match-item__mark">' +
          (matched ? UI.icon("check") : "") +
          '</span><span class="match-term"><strong>' +
          UI.escape(I18n.t(pair.conceptKey)) +
          "</strong><span>" +
          UI.escape(I18n.t("challenge.matchConcept")) +
          "</span></span></button>"
        );
      })
      .join("");

    var meanings = matching.meaningOrder
      .map(function (id) {
        var pair = matching.pairs.filter(function (candidate) {
          return candidate.id === id;
        })[0];
        var matched = solvedPairs.indexOf(id) !== -1;
        var selected = selectedMeaning === id;
        return (
          '<button type="button" class="match-item' +
          (selected ? " is-selected" : "") +
          (matched ? " is-matched" : "") +
          '" data-ch-meaning="' +
          UI.attr(id) +
          '"' +
          (matched ? " disabled" : "") +
          '><span class="match-item__mark">' +
          (matched ? UI.icon("check") : "") +
          '</span><span class="match-story">' +
          UI.escape(I18n.t(pair.meaningKey)) +
          "</span></button>"
        );
      })
      .join("");

    return (
      '<section class="challenge-stage' +
      (state.solved ? " is-done" : "") +
      '" id="challenge-match" data-stage="matching">' +
      stageHead(
        "02",
        I18n.t("challenge.stageTwo"),
        I18n.t("challenge.stageTwoTitle"),
        I18n.t("challenge.stageTwoText"),
        state.solved
      ) +
      '<div class="challenge-stage__body">' +
      '<div class="match-progress"><span class="chip chip--gold">' +
      UI.escape(I18n.t("challenge.progress", { done: doneCount() })) +
      "</span><span>" +
      UI.escape(I18n.t("challenge.matchProgress", { done: solvedPairs.length })) +
      "</span></div>" +
      '<div class="match-game"><div class="match-column"><span class="match-column__label">' +
      UI.escape(I18n.t("challenge.matchConcept")) +
      "</span>" +
      concepts +
      '</div><div class="match-column"><span class="match-column__label">' +
      UI.escape(I18n.t("challenge.matchMeaning")) +
      "</span>" +
      meanings +
      "</div></div>" +
      (state.solved
        ? feedbackBlock(
            {
              title: I18n.t("challenge.matchSuccess"),
              text: I18n.t("challenge.stageTwoDone")
            },
            "correct"
          )
        : feedbackBlock(matchMessage, "wrong")) +
      (state.solved
        ? '<div class="stage-next"><a class="btn btn--gold btn--small" href="#challenge-scenario">' +
          UI.escape(I18n.t("challenge.nextChallenge")) +
          " " +
          UI.icon("arrowRight") +
          "</a></div>"
        : "") +
      "</div></section>"
    );
  }

  function scenarioStage() {
    var scenario = data().scenario;
    var state = entry("scenario");
    return (
      '<section class="challenge-stage' +
      (state.solved ? " is-done" : "") +
      '" id="challenge-scenario" data-stage="scenario">' +
      stageHead(
        "03",
        I18n.t("challenge.stageThree"),
        I18n.t("challenge.stageThreeTitle"),
        I18n.t("challenge.stageThreeText"),
        state.solved
      ) +
      '<div class="challenge-stage__body"><div class="scenario-list"><div class="scenario-card' +
      (state.solved ? " is-correct" : "") +
      '"><div class="scenario-card__scene"><span class="scenario-card__scene-icon">' +
      UI.icon("quote") +
      '</span><div><p>' +
      UI.escape(I18n.t(scenario.textKey)) +
      "</p></div></div>" +
      '<p class="quiz-card__prompt">' +
      UI.escape(I18n.t(scenario.promptKey)) +
      '</p><div class="btn-row">' +
      '<button type="button" class="btn btn--small ' +
      (state.solved && scenario.correct === true ? "btn--primary" : "btn--outline") +
      '" data-scenario="true"' +
      (state.solved ? " disabled" : "") +
      ">" +
      UI.escape(I18n.t("challenge.scenarioSuitable")) +
      "</button>" +
      '<button type="button" class="btn btn--small ' +
      (state.solved && scenario.correct === false ? "btn--primary" : "btn--outline") +
      '" data-scenario="false"' +
      (state.solved ? " disabled" : "") +
      ">" +
      UI.escape(I18n.t("challenge.scenarioUnsuitable")) +
      "</button></div>" +
      (state.solved
        ? feedbackBlock(
            {
              title: I18n.t("challenge.scenarioCorrect"),
              text: I18n.t(scenario.explanationKey)
            },
            "correct"
          )
        : feedbackBlock(scenarioMessage, "wrong")) +
      "</div></div></div></section>"
    );
  }

  function draft() {
    if (!banquetDraft) {
      var saved = Game.state.progress.banquet.selection;
      var dish = Banquet.latestDish(Game.state);
      banquetDraft = {
        season: (saved && saved.season) || (dish && dish.season) || "",
        ingredient: (saved && saved.ingredient) || "",
        principle: (saved && saved.principle) || ""
      };
    }
    return banquetDraft;
  }

  function banquetStage() {
    var held = Game.state.progress.banquet.held;
    var selection = Game.state.progress.banquet.selection;
    var dish = Banquet.latestDish(Game.state);
    var threeDone = ["identify", "matching", "scenario"].every(function (key) {
      return entry(key).solved;
    });

    if (!dish) {
      return (
        '<section class="challenge-stage banquet-stage is-locked" id="challenge-banquet" data-stage="banquet">' +
        stageHead(
          "04",
          I18n.t("challenge.stageFour"),
          I18n.t("challenge.stageFourTitle"),
          I18n.t("challenge.stageFourText"),
          false
        ) +
        '<div class="challenge-stage__body"><div class="banquet-locked">' +
        UI.icon("lock") +
        "<div><h3>" +
        UI.escape(I18n.t("banquet.locked")) +
        "</h3><p>" +
        UI.escape(I18n.t("challenge.banquetLocked")) +
        '</p><a class="btn btn--gold btn--small" href="' +
        Router.href("food-culture") +
        '">' +
        UI.escape(I18n.t("banquet.goKitchen")) +
        " " +
        UI.icon("arrowRight") +
        "</a></div></div></div></section>"
      );
    }

    if (!threeDone) {
      return (
        '<section class="challenge-stage banquet-stage is-locked" id="challenge-banquet" data-stage="banquet">' +
        stageHead(
          "04",
          I18n.t("challenge.stageFour"),
          I18n.t("challenge.stageFourTitle"),
          I18n.t("challenge.stageFourText"),
          false
        ) +
        '<div class="challenge-stage__body"><div class="banquet-locked">' +
        UI.icon("lock") +
        "<div><h3>" +
        UI.escape(I18n.t("challenge.banquetLocked")) +
        "</h3><p>" +
        UI.escape(I18n.t("banquet.intro")) +
        "</p></div></div></div></section>"
      );
    }

    var chosen = held && selection ? selection : draft();
    var steps = [
      {
        id: "season",
        label: I18n.t("banquet.stepSeason"),
        options: AppData.solarTerms.seasons.map(function (season) {
          return { id: season.id, label: I18n.pick(season.name), mark: season.short.zh };
        })
      },
      {
        id: "ingredient",
        label: I18n.t("banquet.stepIngredient"),
        options: (dish.ingredients || []).map(function (id) {
          var ingredient = Banquet.ingredientById(id);
          return {
            id: id,
            label: ingredient ? I18n.pick(ingredient.name) : id,
            mark: ingredient ? ingredient.name.zh.charAt(0) : ""
          };
        })
      },
      {
        id: "principle",
        label: I18n.t("banquet.stepPrinciple"),
        options: Banquet.principles.map(function (principle) {
          return {
            id: principle.id,
            label: I18n.t(principle.nameKey),
            mark: principle.mark
          };
        })
      }
    ];

    if (held && selection) {
      return (
        '<section class="challenge-stage banquet-stage is-done" id="challenge-banquet" data-stage="banquet">' +
        stageHead(
          "04",
          I18n.t("challenge.stageFour"),
          I18n.t("challenge.stageFourTitle"),
          I18n.t("challenge.stageFourText"),
          true
        ) +
        '<div class="challenge-stage__body"><div class="banquet-result">' +
        '<span class="banquet-result__seal">' +
        UI.escape(I18n.t("banquet.resultEyebrow")) +
        "</span><h3>" +
        UI.escape(Banquet.feastName(selection)) +
        "</h3><p>" +
        UI.escape(Banquet.resultNote(selection, Game.state)) +
        '</p><div class="banquet-result__meta">' +
        '<span class="chip">' +
        UI.icon("sun") +
        UI.escape(Banquet.seasonLabel(selection.season)) +
        '</span><span class="chip">' +
        UI.icon("leaf") +
        UI.escape(Banquet.ingredientLabel(selection.ingredient)) +
        '</span><span class="chip">' +
        UI.icon("book") +
        UI.escape(Banquet.principleName(selection.principle)) +
        "</span></div><p class=\"banquet-result__role\">" +
        UI.escape(Banquet.roleLine(Game.state.playerRole)) +
        '</p><p class="banquet-result__note">' +
        UI.icon("spark") +
        UI.escape(I18n.t("challenge.banquetDone")) +
        "</p></div></div></section>"
      );
    }

    return (
      '<section class="challenge-stage banquet-stage" id="challenge-banquet" data-stage="banquet">' +
      stageHead(
        "04",
        I18n.t("challenge.stageFour"),
        I18n.t("challenge.stageFourTitle"),
        I18n.t("challenge.stageFourText"),
        false
      ) +
      '<div class="challenge-stage__body"><div class="banquet-intro">' +
      Guide.note("banquet", { compact: true, text: I18n.t("banquet.intro") }) +
      '<div class="banquet-steps">' +
      steps
        .map(function (step) {
          return (
            '<div class="banquet-step"><span class="banquet-step__label">' +
            UI.escape(step.label) +
            '</span><div class="banquet-options">' +
            step.options
              .map(function (option) {
                var active = chosen[step.id] === option.id;
                return (
                  '<button type="button" class="banquet-option' +
                  (active ? " is-selected" : "") +
                  '" data-banquet-' +
                  step.id +
                  '="' +
                  UI.attr(option.id) +
                  '" aria-pressed="' +
                  (active ? "true" : "false") +
                  '"><span class="banquet-option__mark">' +
                  UI.escape(option.mark) +
                  "</span>" +
                  UI.escape(option.label) +
                  "</button>"
                );
              })
              .join("") +
            "</div></div>"
          );
        })
        .join("") +
      "</div>" +
      '<div class="banquet-actions"><p class="banquet-dish">' +
      UI.icon("bowl") +
      UI.escape(I18n.t("banquet.dishHint")) +
      " <strong>" +
      UI.escape(Kitchen.dishName(dish)) +
      "</strong></p><button type=\"button\" class=\"btn btn--primary\" data-banquet-hold" +
      (!chosen.season || !chosen.ingredient || !chosen.principle ? " disabled" : "") +
      ">" +
      UI.escape(I18n.t("banquet.open")) +
      " " +
      UI.icon("arrowRight") +
      "</button></div>" +
      (banquetMessage ? feedbackBlock(banquetMessage, "wrong") : "") +
      "</div></div></section>"
    );
  }

  function completion() {
    if (!Scoring.missionComplete(Game.state, "challenge")) return "";
    return (
      '<section class="challenge-complete"><div class="result-seal">' +
      UI.icon("trophy") +
      "</div><p class=\"eyebrow\">" +
      UI.escape(I18n.t("challenge.completeEyebrow")) +
      "</p><h2>" +
      UI.escape(I18n.t("challenge.completeTitle")) +
      "</h2><p>" +
      UI.escape(I18n.t("challenge.completeText")) +
      "</p>" +
      '<div class="challenge-stats">' +
      '<div class="challenge-stat"><div class="challenge-stat__value">' +
      Scoring.challengeScore(Game.state) +
      '</div><div class="challenge-stat__label">' +
      UI.escape(I18n.t("challenge.completeScore")) +
      "</div></div>" +
      '<div class="challenge-stat"><div class="challenge-stat__value">' +
      Scoring.firstTryCount(Game.state) +
      " / 3</div><div class=\"challenge-stat__label\">" +
      UI.escape(I18n.t("challenge.completeAccuracy")) +
      "</div></div>" +
      '<div class="challenge-stat"><div class="challenge-stat__value">' +
      UI.escape(I18n.t("challenge.completeBadge")) +
      '</div><div class="challenge-stat__label">' +
      UI.escape(I18n.t("profile.badgesTitle")) +
      "</div></div></div>" +
      '<div class="btn-row"><a class="btn btn--primary" href="' +
      Router.href("achievement") +
      '">' +
      UI.escape(I18n.t("challenge.completeCta")) +
      " " +
      UI.icon("arrowRight") +
      "</a>" +
      '<a class="btn btn--ghost" href="' +
      Router.href("map") +
      '">' +
      UI.escape(I18n.t("challenge.completeBackMap")) +
      "</a></div>" +
      '<p class="challenge-reset-note">' +
      UI.escape(I18n.t("challenge.resetNotice")) +
      "</p></section>"
    );
  }

  function render() {
    var done = doneCount();
    return (
      '<section class="page page--challenge"><div class="container">' +
      '<div class="challenge-hero"><div>' +
      '<p class="eyebrow eyebrow--light">' +
      UI.escape(I18n.t("challenge.eyebrow")) +
      "</p><h1>" +
      UI.escape(I18n.t("challenge.title")) +
      "</h1><p>" +
      UI.escape(I18n.t("challenge.intro")) +
      '</p><p class="challenge-hero__progress" data-challenge-count="true">' +
      UI.escape(I18n.t("challenge.progress", { done: done })) +
      "</p></div>" +
      '<div class="challenge-hero__score"><div class="challenge-hero__score-ring" data-challenge-score="true">' +
      Scoring.challengeScore(Game.state) +
      '</div><div class="challenge-hero__score-label">' +
      UI.escape(I18n.t("challenge.scoreLabel")) +
      "</div></div></div>" +
      Guide.note("challenge", { compact: true, mood: "proud" }) +
      '<div data-challenge-body="true">' +
      identifyStage() +
      matchStage() +
      scenarioStage() +
      banquetStage() +
      '<div data-challenge-complete="true">' +
      completion() +
      "</div></div>" +
      '<div class="page-actions"><a class="btn btn--ghost" href="' +
      Router.href("map") +
      '">' +
      UI.icon("arrowLeft") +
      UI.escape(I18n.t("common.backToMap")) +
      "</a></div>" +
      "</div></section>"
    );
  }

  function refreshStages() {
    var body = document.querySelector("[data-challenge-body]");
    if (!body) return;
    body.innerHTML =
      identifyStage() +
      matchStage() +
      scenarioStage() +
      banquetStage() +
      '<div data-challenge-complete="true">' +
      completion() +
      "</div>";
    var count = document.querySelector("[data-challenge-count]");
    if (count) {
      count.textContent = I18n.t("challenge.progress", { done: doneCount() });
    }
    var score = document.querySelector("[data-challenge-score]");
    if (score) score.textContent = Scoring.challengeScore(Game.state);
  }

  function handleIdentify(target) {
    var state = entry("identify");
    if (state.solved) return;
    var choice = target.getAttribute("data-identify");
    var result = Game.answerIdentify(choice);
    if (result.correct) {
      identifyMessage = null;
      refreshStages();
      var next = document.querySelector("#challenge-match");
      if (next) next.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      identifyMessage = {
        title: I18n.t("challenge.identifyWrong"),
        text: I18n.t("challenge.identifyHint")
      };
      refreshStages();
    }
  }

  function handleMatch(target) {
    var state = entry("matching");
    if (state.solved) return;
    if (target.hasAttribute("data-ch-concept")) {
      var concept = target.getAttribute("data-ch-concept");
      if ((state.solvedPairs || []).indexOf(concept) !== -1) return;
      selectedConcept = selectedConcept === concept ? "" : concept;
      if (!selectedConcept) selectedMeaning = "";
      matchMessage = null;
      refreshStages();
      return;
    }
    var meaning = target.getAttribute("data-ch-meaning");
    if ((state.solvedPairs || []).indexOf(meaning) !== -1) return;
    selectedMeaning = selectedMeaning === meaning ? "" : meaning;
    if (!selectedConcept || !selectedMeaning) {
      refreshStages();
      return;
    }
    var result = Game.answerChallengeMatch(selectedConcept, selectedMeaning);
    if (result.correct) {
      matchMessage = {
        title: I18n.t("challenge.matchSuccess"),
        text: I18n.t("challenge.stageTwoDone")
      };
      selectedConcept = "";
      selectedMeaning = "";
      refreshStages();
      if (result.newlySolved) {
        var next = document.querySelector("#challenge-scenario");
        if (next) next.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      matchMessage = {
        title: I18n.t("challenge.matchWrong"),
        text: I18n.t("challenge.stageTwoText")
      };
      selectedConcept = "";
      selectedMeaning = "";
      refreshStages();
    }
  }

  function handleScenario(target) {
    var state = entry("scenario");
    if (state.solved) return;
    var suitable = target.getAttribute("data-scenario") === "true";
    var result = Game.answerScenario(suitable);
    if (result.correct) {
      scenarioMessage = null;
      refreshStages();
    } else {
      scenarioMessage = {
        title: I18n.t("challenge.scenarioWrong"),
        text: I18n.t("challenge.scenarioExp")
      };
      refreshStages();
    }
  }

  function handleBanquetOption(attribute, value) {
    if (Game.state.progress.banquet.held) return;
    var selected = draft();
    if (attribute === "season") selected.season = value;
    if (attribute === "ingredient") selected.ingredient = value;
    if (attribute === "principle") selected.principle = value;
    banquetMessage = null;
    refreshStages();
  }

  function handleBanquetHold() {
    if (Game.state.progress.banquet.held) return;
    var selected = draft();
    if (!selected.season) {
      banquetMessage = { title: I18n.t("banquet.needSeason"), text: "" };
      refreshStages();
      return;
    }
    if (!selected.ingredient) {
      banquetMessage = { title: I18n.t("banquet.needIngredient"), text: "" };
      refreshStages();
      return;
    }
    if (!selected.principle) {
      banquetMessage = { title: I18n.t("banquet.needPrinciple"), text: "" };
      refreshStages();
      return;
    }
    var result = Game.holdBanquet({
      season: selected.season,
      ingredient: selected.ingredient,
      principle: selected.principle
    });
    if (!result.ok) {
      banquetMessage = {
        title: I18n.t("banquet.needIngredient"),
        text: I18n.t("challenge.banquetLocked")
      };
      refreshStages();
      return;
    }
    banquetMessage = null;
    refreshStages();
    var seat = document.querySelector("#challenge-banquet");
    if (seat) seat.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function mount() {
    var page = document.querySelector(".page--challenge");
    if (page && !page.dataset.challengeBound) {
      page.dataset.challengeBound = "true";
      page.addEventListener("click", function (event) {
        var identify = event.target.closest("[data-identify]");
        if (identify) {
          handleIdentify(identify);
          return;
        }
        var match = event.target.closest("[data-ch-concept],[data-ch-meaning]");
        if (match) {
          handleMatch(match);
          return;
        }
        var scenario = event.target.closest("[data-scenario]");
        if (scenario) {
          handleScenario(scenario);
          return;
        }
        var banquetHold = event.target.closest("[data-banquet-hold]");
        if (banquetHold) {
          handleBanquetHold();
          return;
        }
        var banquetSeason = event.target.closest("[data-banquet-season]");
        if (banquetSeason) {
          handleBanquetOption("season", banquetSeason.getAttribute("data-banquet-season"));
          return;
        }
        var banquetIngredient = event.target.closest("[data-banquet-ingredient]");
        if (banquetIngredient) {
          handleBanquetOption(
            "ingredient",
            banquetIngredient.getAttribute("data-banquet-ingredient")
          );
          return;
        }
        var banquetPrinciple = event.target.closest("[data-banquet-principle]");
        if (banquetPrinciple) {
          handleBanquetOption(
            "principle",
            banquetPrinciple.getAttribute("data-banquet-principle")
          );
        }
      });
    }
    identifyMessage = null;
    matchMessage = null;
    scenarioMessage = null;
    banquetDraft = null;
    banquetMessage = null;
    selectedConcept = "";
    selectedMeaning = "";
    UI.reveal(".reveal");
  }

  return { render: render, mount: mount };
})();
