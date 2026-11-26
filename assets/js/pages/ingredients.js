/* =========================================================
   食养知味 · Ingredient discovery
   ========================================================= */

window.Pages = window.Pages || {};

Pages.Ingredients = (function () {
  "use strict";

  var items = function () {
    return AppData.ingredients || [];
  };
  var pageBound = false;

  function entry(id) {
    return (Game.state.progress.ingredientQuiz || {})[id] || { solved: false, attempts: 0 };
  }

  function viewed(id) {
    return Game.state.progress.viewedIngredients.indexOf(id) !== -1;
  }

  function stats() {
    var solved = items().filter(function (item) {
      return entry(item.id).solved;
    }).length;
    return {
      solved: solved,
      viewed: items().filter(function (item) {
        return viewed(item.id);
      }).length,
      favorites: Game.state.progress.favorites.length,
      complete: Scoring.missionComplete(Game.state, "ingredients")
    };
  }

  function cardMarks(item) {
    var marks = "";
    if (viewed(item.id)) {
      marks +=
        '<span class="ingredient-card__mark">' +
        UI.icon("check") +
        UI.escape(I18n.t("ingredients.badgeSeen")) +
        "</span>";
    }
    if (entry(item.id).solved) {
      marks +=
        '<span class="ingredient-card__mark ingredient-card__mark--done">' +
        UI.icon("star") +
        UI.escape(I18n.t("ingredients.badgeDone")) +
        "</span>";
    }
    if (Game.isFavorite(item.id)) {
      marks +=
        '<span class="ingredient-card__mark ingredient-card__mark--saved">' +
        UI.icon("heart") +
        UI.escape(I18n.t("ingredients.badgeFav")) +
        "</span>";
    }
    return marks;
  }

  function card(item) {
    var done = entry(item.id).solved;
    return (
      '<button type="button" class="ingredient-card" data-open-ingredient="' +
      UI.attr(item.id) +
      '" aria-label="' +
      UI.attr(I18n.t("ingredients.detail") + ": " + I18n.pick(item.name)) +
      '">' +
      '<span class="ingredient-card__art">' +
      Art.ingredient(item) +
      '<span class="ingredient-card__badges" data-marks="' +
      UI.attr(item.id) +
      '">' +
      cardMarks(item) +
      "</span>" +
      '<span class="ingredient-card__index" aria-hidden="true">' +
      UI.escape(item.num) +
      "</span></span>" +
      '<span class="ingredient-card__body">' +
      '<span class="ingredient-card__kicker">' +
      UI.escape(item.botanical) +
      '</span><span class="ingredient-card__title">' +
      UI.escape(I18n.pick(item.name)) +
      '</span><span class="ingredient-card__en">' +
      UI.escape(I18n.getLang() === "zh" ? item.name.en : item.name.zh) +
      '</span><span class="ingredient-card__desc">' +
      UI.escape(I18n.pick(item.short)) +
      '</span><span class="ingredient-card__foot"><span>' +
      UI.escape(done ? I18n.t("ingredients.badgeDone") : I18n.t("ingredients.detail")) +
      "</span>" +
      UI.icon("arrowRight") +
      "</span></span></button>"
    );
  }

  function missionArea() {
    var s = stats();
    return (
      '<div class="mission-complete-banner" data-mission-area="true">' +
      "<div><h3>" +
      UI.escape(s.complete ? I18n.t("ingredients.completeTitle") : I18n.t("ingredients.mission")) +
      "</h3><p>" +
      UI.escape(s.complete ? I18n.t("ingredients.completeText") : I18n.t("ingredients.missionText")) +
      "</p></div>" +
      (s.complete
        ? '<div class="mission-complete-banner__badge">' +
          UI.icon("trophy") +
          UI.escape(I18n.t("ingredients.completeTitle")) +
          '<a class="btn btn--gold btn--small" href="' +
          Router.href("solar-terms") +
          '">' +
          UI.escape(I18n.t("ingredients.completeCta")) +
          " " +
          UI.icon("arrowRight") +
          "</a></div>"
        : '<span class="mission-complete-banner__badge">' +
          UI.icon("leaf") +
          UI.escape(I18n.t("ingredients.progress", { seen: s.viewed, done: Math.min(s.solved, 6) })) +
          "</span>") +
      "</div>"
    );
  }

  var selectedSorting = "";
  var sortingMessage = "";

  function sortingItemButton(item) {
    var ingredient = Sorting.ingredient(item.id);
    if (!ingredient) return "";
    return (
      '<button type="button" class="sorting-item' +
      (selectedSorting === item.id ? " is-selected" : "") +
      '" data-sorting-item="' +
      UI.attr(item.id) +
      '" aria-pressed="' +
      (selectedSorting === item.id ? "true" : "false") +
      '"><span class="sorting-item__art">' +
      Art.ingredient(ingredient) +
      '</span><span class="sorting-item__name">' +
      UI.escape(I18n.pick(ingredient.name)) +
      "</span></button>"
    );
  }

  function sortingGame() {
    var state = Game.state;
    var placed = Sorting.placedIds(state);
    var remaining = Sorting.remaining(state);
    var complete = Sorting.isComplete(state);
    return (
      '<section class="sorting-game' +
      (complete ? " is-complete" : "") +
      '" id="ingredient-sorting" data-sorting-area="true">' +
      '<div class="sorting-game__head"><div><p class="eyebrow">' +
      UI.escape(I18n.t("sorting.eyebrow")) +
      "</p><h2>" +
      UI.escape(I18n.t("sorting.title")) +
      '</h2><p class="sorting-game__intro">' +
      UI.escape(I18n.t("sorting.intro")) +
      "</p></div>" +
      '<span class="sorting-game__count">' +
      UI.escape(I18n.t("sorting.progress", { done: placed.length, total: Sorting.items.length })) +
      "</span></div>" +
      Guide.note("sorting", {
        compact: true,
        text: I18n.t("sorting.guide")
      }) +
      (complete
        ? '<div class="sorting-complete">' +
          UI.icon("check") +
          "<div><strong>" +
          UI.escape(I18n.t("sorting.doneTitle")) +
          "</strong><span>" +
          UI.escape(I18n.t("sorting.doneText")) +
          "</span></div></div>"
        : '<div class="sorting-workspace">' +
          '<div class="sorting-pool"><span class="sorting-label">' +
          UI.escape(I18n.t("sorting.pickHint")) +
          '</span><div class="sorting-items">' +
          remaining
            .map(function (item) {
              return sortingItemButton(item);
            })
            .join("") +
          "</div></div>" +
          '<p class="sorting-selected">' +
          UI.icon(selectedSorting ? "arrowRight" : "question") +
          "<span>" +
          UI.escape(
            selectedSorting
              ? I18n.t("sorting.selected", {
                  name: I18n.pick(Sorting.ingredient(selectedSorting).name)
                })
              : I18n.t("sorting.chooseBasket")
          ) +
          "</span></p>" +
          '<div class="sorting-baskets">' +
          Sorting.categories
            .map(function (category) {
              var inside = placed.filter(function (id) {
                return Sorting.itemById(id).category === category.id;
              });
              return (
                '<button type="button" class="sorting-basket" data-sorting-basket="' +
                UI.attr(category.id) +
                '"><span class="sorting-basket__mark">' +
                UI.escape(category.mark) +
                '</span><span class="sorting-basket__name">' +
                UI.escape(I18n.t(category.nameKey)) +
                '</span><span class="sorting-basket__hint">' +
                UI.escape(I18n.t(category.hintKey)) +
                '</span><span class="sorting-basket__count">' +
                inside.length +
                " / " +
                Sorting.items.filter(function (item) {
                  return item.category === category.id;
                }).length +
                "</span></button>"
              );
            })
            .join("") +
          "</div></div>") +
      '<div class="sorting-feedback" data-sorting-feedback aria-live="polite">' +
      (complete ? "" : UI.escape(sortingMessage)) +
      "</div></section>"
    );
  }

  function summaryBar() {
    var s = stats();
    var dots = items()
      .map(function (item) {
        return (
          '<span class="collection-dot ' +
          (entry(item.id).solved ? "is-done" : "") +
          '"></span>'
        );
      })
      .join("");
    return (
      '<div class="collection-bar" data-summary="true">' +
      '<div class="collection-bar__progress"><div class="collection-bar__dots" aria-hidden="true">' +
      dots +
      '</div><span class="collection-bar__text">' +
      UI.escape(I18n.t("ingredients.progress", { seen: s.viewed, done: Math.min(s.solved, 6) })) +
      "</span></div>" +
      '<a class="btn btn--ghost btn--small" href="' +
      Router.href("profile") +
      '">' +
      UI.icon("heart") +
      UI.escape(I18n.t("ingredients.collection")) +
      " · " +
      UI.escape(I18n.t("ingredients.collectionCount", { n: s.favorites })) +
      "</a></div>"
    );
  }

  function optionHtml(item, option, index) {
    var quiz = item.quiz;
    var solved = entry(item.id).solved;
    var classes = "quiz-option";
    if (solved && index === quiz.correct) classes += " is-correct";
    return (
      '<button type="button" class="' +
      classes +
      '" data-option="' +
      index +
      '"' +
      (solved ? " disabled" : "") +
      '><span class="quiz-option__key">' +
      String.fromCharCode(65 + index) +
      "</span><span>" +
      UI.escape(I18n.pick(option)) +
      "</span>" +
      (solved && index === quiz.correct ? '<span class="quiz-option__check">' + UI.icon("check") + "</span>" : "") +
      "</button>"
    );
  }

  function quizHtml(item) {
    var quiz = item.quiz;
    var current = entry(item.id);
    var solved = current.solved;
    var feedback = "";
    if (solved) {
      feedback =
        '<div class="quiz-feedback is-correct">' +
        UI.icon("check") +
        '<div><strong>' +
        UI.escape(I18n.t("quiz.correct")) +
        "</strong><br>" +
        UI.escape(I18n.pick(quiz.explanation)) +
        '<span class="quiz-feedback__points">' +
        UI.escape(I18n.t("quiz.pointsAwarded", { points: Scoring.POINTS.ingredient })) +
        "</span></div></div>";
    }
    return (
      '<div class="quiz-card">' +
      '<p class="quiz-card__prompt">' +
      UI.escape(I18n.pick(quiz.prompt)) +
      "</p>" +
      '<div class="quiz-options">' +
      quiz.options
        .map(function (option, index) {
          return optionHtml(item, option, index);
        })
        .join("") +
      "</div>" +
      (solved ? '<div class="quiz-result-row">' + UI.icon("check") + UI.escape(I18n.t("quiz.answered")) + "</div>" : "") +
      '<div data-feedback="' +
      UI.attr(item.id) +
      '">' +
      feedback +
      "</div>" +
      '<p class="quiz-hint">' +
      UI.escape(I18n.t("ingredients.quizHint")) +
      "</p>" +
      "</div>"
    );
  }

  function sheet(item) {
    var current = entry(item.id);
    var saved = Game.isFavorite(item.id);
    return (
      '<div class="ingredient-sheet" data-sheet="' +
      UI.attr(item.id) +
      '">' +
      '<aside class="ingredient-sheet__aside">' +
      '<div class="ingredient-sheet__art">' +
      Art.ingredient(item) +
      "</div>" +
      '<p class="ingredient-sheet__aside-note">' +
      UI.icon("info") +
      " " +
      UI.escape(I18n.t("ingredients.allergy")) +
      "</p></aside>" +
      '<div class="ingredient-sheet__main">' +
      '<div class="ingredient-sheet__top"><div class="ingredient-sheet__heading">' +
      '<span class="sheet-kicker">' +
      UI.escape(item.num + " · " + item.botanical) +
      "</span><h2>" +
      UI.escape(item.name.zh) +
      "</h2>" +
      '<span class="ingredient-sheet__name-en">' +
      UI.escape(item.name.en) +
      "</span></div>" +
      '<button type="button" class="save-btn ' +
      (saved ? "is-saved" : "") +
      '" data-toggle-favorite="' +
      UI.attr(item.id) +
      '">' +
      UI.icon("heart") +
      UI.escape(saved ? I18n.t("ingredients.removeFav") : I18n.t("ingredients.addFav")) +
      "</button></div>" +
      '<section class="sheet-section"><h3 class="sheet-section__label">' +
      UI.escape(I18n.t("ingredients.basicTitle")) +
      '</h3><div class="sheet-section__grid">' +
      '<div class="sheet-info"><h4>' +
      UI.escape(I18n.t("ingredients.basicAppearance")) +
      "</h4><p>" +
      UI.escape(I18n.pick(item.appearance)) +
      '</p></div><div class="sheet-info"><h4>' +
      UI.escape(I18n.t("ingredients.basicOrigin")) +
      "</h4><p>" +
      UI.escape(I18n.pick(item.origin)) +
      "</p></div></div></section>" +
      '<section class="sheet-section"><h3 class="sheet-section__label">' +
      UI.escape(I18n.t("ingredients.cultureTitle")) +
      "</h3><p>" +
      UI.escape(I18n.pick(item.culture)) +
      "</p></section>" +
      '<section class="sheet-section"><h3 class="sheet-section__label">' +
      UI.escape(I18n.t("ingredients.knowledgeTitle")) +
      '</h3><div class="fact-card"><span class="fact-card__icon">' +
      UI.icon("spark") +
      "</span><p>" +
      UI.escape(I18n.pick(item.knowledge)) +
      "</p></div></section>" +
      '<section class="sheet-section"><h3 class="sheet-section__label">' +
      UI.escape(I18n.t("ingredients.interactionTitle")) +
      "</h3>" +
      quizHtml(item) +
      "</section>" +
      '<div class="ingredient-sheet__footer"><span>' +
      UI.escape(I18n.t("ingredients.sourceLabel")) +
      ": " +
      UI.escape(I18n.pick(item.source)) +
      "</span>" +
      '<a class="text-link" href="' +
      Router.href("map") +
      '">' +
      UI.escape(I18n.t("ingredients.backMap")) +
      " " +
      UI.icon("arrowRight") +
      "</a></div>" +
      "</div></div>"
    );
  }

  function openSheet(id, trigger) {
    var item = items().filter(function (candidate) {
      return candidate.id === id;
    })[0];
    if (!item) return;
    Game.recordIngredientView(id);

    var instance = UI.openModal(sheet(item), {
      wide: true,
      label: item.name.zh + " / " + item.name.en,
      returnFocus: trigger || null,
      onClose: function () {
        refreshPageParts();
      }
    });
    if (!instance) return;

    function bind() {
      var sheetEl = instance.body.querySelector(".ingredient-sheet");
      if (!sheetEl) return;
      sheetEl.addEventListener("click", function (event) {
        var favorite = event.target.closest("[data-toggle-favorite]");
        if (favorite) {
          Game.toggleFavorite(id);
          instance.body.innerHTML = sheet(item);
          bind();
          refreshPageParts();
          UI.toast(
            I18n.t(Game.isFavorite(id) ? "toast.saved" : "toast.removed"),
            Game.isFavorite(id) ? "success" : ""
          );
          return;
        }
        var option = event.target.closest("[data-option]");
        if (option && !entry(id).solved) {
          var index = Number(option.getAttribute("data-option"));
          var correct = index === item.quiz.correct;
          var result = Game.answerIngredient(id, correct);
          var holder = instance.body.querySelector('[data-feedback="' + id + '"]');
          if (holder) {
            holder.innerHTML = correct
              ? '<div class="quiz-feedback is-correct">' +
                UI.icon("check") +
                "<div><strong>" +
                UI.escape(I18n.t("quiz.correct")) +
                "</strong><br>" +
                UI.escape(I18n.pick(item.quiz.explanation)) +
                (result.newlySolved
                  ? '<span class="quiz-feedback__points">' +
                    UI.escape(I18n.t("quiz.pointsAwarded", { points: Scoring.POINTS.ingredient })) +
                    "</span>"
                  : "") +
                "</div></div>"
              : '<div class="quiz-feedback is-wrong">' +
                UI.icon("question") +
                "<div><strong>" +
                UI.escape(I18n.t("quiz.incorrect")) +
                "</strong><br>" +
                UI.escape(I18n.pick(item.quiz.explanation)) +
                '<span class="quiz-feedback__points">' +
                UI.escape(I18n.t("quiz.retry")) +
                "</span></div></div>";
          }
          if (correct) {
            window.setTimeout(function () {
              if (instance.closed) return;
              instance.body.innerHTML = sheet(item);
              var close = instance.body.querySelector("[data-sheet]");
              if (close) bind();
            }, 720);
          } else {
            option.classList.add("is-wrong");
            option.disabled = true;
          }
          refreshPageParts();
        }
      });
    }
    bind();
  }

  function refreshPageParts() {
    var summary = document.querySelector("[data-summary]");
    if (summary) summary.outerHTML = summaryBar();
    var mission = document.querySelector("[data-mission-area]");
    if (mission) mission.outerHTML = missionArea();
    items().forEach(function (item) {
      var holder = document.querySelector('[data-marks="' + item.id + '"]');
      if (holder) holder.innerHTML = cardMarks(item);
    });
  }

  function render() {
    if (!Sorting.placedIds(Game.state).length) sortingMessage = "";
    return (
      '<section class="page page--ingredients"><div class="container">' +
      '<div class="page-heading">' +
      '<p class="eyebrow">' +
      UI.escape(I18n.t("ingredients.eyebrow")) +
      "</p><h1>" +
      UI.escape(I18n.t("ingredients.title")) +
      "</h1><p>" +
      UI.escape(I18n.t("ingredients.subtitle")) +
      "</p><p>" +
      UI.escape(I18n.t("ingredients.intro")) +
      "</p></div>" +
      Guide.note("ingredients", { compact: true }) +
      summaryBar() +
      missionArea() +
      sortingGame() +
      '<div class="ingredient-grid section">' +
      items()
        .map(function (item) {
          return card(item);
        })
        .join("") +
      "</div>" +
      '<div class="page-actions"><a class="btn btn--ghost" href="' +
      Router.href("map") +
      '">' +
      UI.icon("arrowLeft") +
      UI.escape(I18n.t("ingredients.backMap")) +
      "</a></div>" +
      "</div></section>"
    );
  }

  function mount() {
    if (!pageBound) {
      pageBound = true;
      document.addEventListener("click", function (event) {
        var page = event.target.closest(".page--ingredients");
        if (!page) return;

        var sortItem = event.target.closest("[data-sorting-item]");
        if (sortItem) {
          selectedSorting = sortItem.getAttribute("data-sorting-item");
          sortingMessage = "";
          Array.prototype.forEach.call(page.querySelectorAll("[data-sorting-item]"), function (node) {
            var active = node === sortItem;
            node.classList.toggle("is-selected", active);
            node.setAttribute("aria-pressed", active ? "true" : "false");
          });
          var selectedLabel = page.querySelector(".sorting-selected span");
          if (selectedLabel && Sorting.ingredient(selectedSorting)) {
            selectedLabel.textContent = I18n.t("sorting.selected", {
              name: I18n.pick(Sorting.ingredient(selectedSorting).name)
            });
          }
          var feedback = page.querySelector("[data-sorting-feedback]");
          if (feedback) feedback.textContent = "";
          return;
        }

        var basket = event.target.closest("[data-sorting-basket]");
        if (basket) {
          if (!selectedSorting) {
            sortingMessage = I18n.t("sorting.pickHint");
            var hint = page.querySelector("[data-sorting-feedback]");
            if (hint) hint.textContent = sortingMessage;
            return;
          }
          var result = Game.placeSorting(
            selectedSorting,
            basket.getAttribute("data-sorting-basket")
          );
          if (!result.ok) {
            var wrongItem = Sorting.ingredient(selectedSorting);
            var wrongCategory = Sorting.categoryById(
              basket.getAttribute("data-sorting-basket")
            );
            basket.classList.add("is-wrong");
            sortingMessage = I18n.t("sorting.wrongText", {
              name: wrongItem ? I18n.pick(wrongItem.name) : "",
              category: wrongCategory ? I18n.t(wrongCategory.nameKey) : "",
              hint: wrongCategory ? I18n.t(wrongCategory.hintKey) : ""
            });
            var wrong = page.querySelector("[data-sorting-feedback]");
            if (wrong) wrong.textContent = sortingMessage;
            window.setTimeout(function () {
              basket.classList.remove("is-wrong");
            }, 520);
            return;
          }
          var sortedItem = Sorting.ingredient(selectedSorting);
          var sortedCategory = Sorting.categoryById(
            basket.getAttribute("data-sorting-basket")
          );
          selectedSorting = "";
          sortingMessage = I18n.t("sorting.correctText", {
            name: sortedItem ? I18n.pick(sortedItem.name) : "",
            category: sortedCategory ? I18n.t(sortedCategory.nameKey) : ""
          });
          var area = page.querySelector("[data-sorting-area]");
          if (area) area.outerHTML = sortingGame();
          refreshPageParts();
          if (result.newlyCompleted) UI.toast(I18n.t("toast.sortingDone"), "success");
          return;
        }

        var target = event.target.closest("[data-open-ingredient]");
        if (!target || !document.body.contains(target)) return;
        event.preventDefault();
        openSheet(target.getAttribute("data-open-ingredient"), target);
      });
    }
    UI.reveal(".reveal");
  }

  return { render: render, mount: mount };
})();
