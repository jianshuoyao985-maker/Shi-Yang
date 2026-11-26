/* =========================================================
   食养知味 · Journey result
   Every number on this page is derived from real actions.
   ========================================================= */

window.Pages = window.Pages || {};

Pages.Achievement = (function () {
  "use strict";

  function summary() {
    return Scoring.summary(Game.state);
  }

  function missionRows() {
    return Game.missionSummary()
      .map(function (mission) {
        return (
          '<li class="result-mission' +
          (mission.completed ? " is-done" : "") +
          '"><span class="result-mission__mark">' +
          UI.icon(mission.completed ? "check" : "lock") +
          "</span><span>" +
          UI.escape(I18n.t(mission.nameKey)) +
          '</span><span class="result-mission__state">' +
          UI.escape(mission.completed ? I18n.t("quiz.answered") : I18n.t("common.locked")) +
          "</span></li>"
        );
      })
      .join("");
  }

  function breakdownRows() {
    return Scoring.breakdown(Game.state)
      .map(function (row) {
        var label = row.key === "solarRead"
          ? I18n.t(row.labelKey, { done: row.count })
          : I18n.t(row.labelKey);
        return (
          '<li><span>' +
          UI.escape(label) +
          "</span><strong>+" +
          row.value +
          "</strong></li>"
        );
      })
      .join("");
  }

  function badgeCards() {
    return Game.getBadges()
      .map(function (entry) {
        var badge = entry.data;
        return (
          '<article class="badge-card ' +
          (entry.earned ? "is-earned" : "is-locked") +
          '"><div class="badge-card__art">' +
          Art.badge(badge.art) +
          "</div><h3>" +
          UI.escape(I18n.pick(badge.name)) +
          '</h3><span class="badge-card__en">' +
          UI.escape(I18n.pick(badge.subtitle)) +
          "</span><p>" +
          UI.escape(I18n.pick(badge.description)) +
          '</p><span class="badge-card__status">' +
          UI.icon(entry.earned ? "check" : "lock") +
          UI.escape(
            entry.earned ? I18n.t("a11y.badgeUnlocked") : I18n.t("a11y.badgeLocked")
          ) +
          "</span></article>"
        );
      })
      .join("");
  }

  function collectionChips() {
    var favorites = Game.state.progress.favorites;
    if (!favorites.length) {
      return '<p class="result-empty">' + UI.escape(I18n.t("achievement.detailCollectionEmpty")) + "</p>";
    }
    return (
      '<div class="result-favorites">' +
      favorites
        .map(function (id) {
          var item = AppData.ingredients.filter(function (candidate) {
            return candidate.id === id;
          })[0];
          return item
            ? '<span class="chip">' +
                UI.escape(I18n.pick(item.name)) +
                "</span>"
            : "";
        })
        .join("") +
      "</div>"
    );
  }

  function dishRows() {
    var kitchen = Game.state.progress.kitchen || {};
    var list = Array.isArray(kitchen.dishes) ? kitchen.dishes : [];
    if (!list.length) {
      return '<p class="result-empty">' + UI.escape(I18n.t("achievement.detailDishesEmpty")) + "</p>";
    }
    return (
      '<ul class="result-dish-list">' +
      list
        .slice()
        .reverse()
        .map(function (dish) {
          var stars = Number(dish.stars) || Kitchen.stars(dish.season, dish.ingredients);
          var pip = "";
          for (var i = 1; i <= 3; i += 1) {
            pip += '<i class="' + (i <= stars ? "is-filled" : "") + '"></i>';
          }
          return (
            '<li class="result-dish"><span class="result-dish__name">' +
            UI.escape(Kitchen.dishName(dish)) +
            '</span><span class="result-dish__stars" aria-hidden="true">' +
            pip +
            "</span></li>"
          );
        })
        .join("") +
      "</ul>"
    );
  }

  function passportSection() {
    var role = Player.currentRole(Game.state);
    var relics = Player.relicStates(Game.state);
    var banquet = Game.state.progress.banquet || {};
    var feast = banquet.held && banquet.selection ? Banquet.feastName(banquet.selection) : "";
    return (
      '<section class="passport achievement-passport"><div class="passport__head"><div>' +
      '<p class="eyebrow">' +
      UI.escape(I18n.t("achievement.detailRole")) +
      "</p><h2>" +
      UI.escape(Player.roleName(role)) +
      '</h2><p class="passport__role">' +
      UI.icon(role.icon) +
      UI.escape(I18n.t(role.descKey)) +
      "</p></div><span class=\"passport__count\">" +
      Player.relicCount(Game.state) +
      " / 4</span></div>" +
      '<div class="passport__relics">' +
      relics
        .map(function (relic) {
          return (
            '<div class="relic' +
            (relic.earned ? " is-earned" : "") +
            '"><span class="relic__mark">' +
            UI.icon(relic.earned ? relic.data.icon : "lock") +
            '</span><span class="relic__body"><strong>' +
            UI.escape(I18n.t("relic." + relic.data.missionId)) +
            "</strong><span>" +
            UI.escape(I18n.t(relic.earned ? "relic.earned" : "relic.locked")) +
            "</span></span></div>"
          );
        })
        .join("") +
      '</div><p class="passport__hint">' +
      UI.escape(I18n.t("profile.banquetLabel")) +
      " · " +
      UI.escape(feast || I18n.t("achievement.detailBanquetEmpty")) +
      "</p></section>"
    );
  }

  function resultCard(summaryValue) {
    var completed = Game.state.completedAt || Date.now();
    return (
      '<article class="result-card" id="result-card">' +
      '<div class="result-card__head"><div class="result-card__brand">' +
      '<span class="result-card__seal">食养</span>' +
      '<span class="result-card__brand-text"><strong>TASTE THE WISDOM</strong><span>食养知味</span></span>' +
      '</div><span class="result-card__year">' +
      new Date(completed).getFullYear() +
      "</span></div>" +
      '<div class="result-card__hero"><p class="eyebrow">' +
      UI.escape(I18n.t("achievement.cardEyebrow")) +
      "</p><h2>" +
      UI.escape(I18n.t("achievement.cardTitle")) +
      "</h2><p>" +
      UI.escape(I18n.t("achievement.cardSubtitle")) +
      '</p><p class="result-card__role">' +
      UI.escape(Player.roleName(Player.currentRole(Game.state))) +
      "</p></div>" +
      '<div><div class="result-card__stats">' +
      '<div class="result-card__stat"><b>' +
      summaryValue.missionsDone +
      "</b><span>" +
      UI.escape(I18n.t("achievement.statMissions")) +
      "</span></div>" +
      '<div class="result-card__stat"><b>' +
      summaryValue.solvedIngredients +
      "</b><span>" +
      UI.escape(I18n.t("achievement.statIngredients")) +
      "</span></div>" +
      '<div class="result-card__stat"><b>' +
      summaryValue.score +
      "</b><span>" +
      UI.escape(I18n.t("achievement.statScore")) +
      "</span></div></div>" +
      '<div class="result-card__foot"><div class="result-card__date">' +
      UI.escape(I18n.t("achievement.cardDateLabel")) +
      "<br>" +
      UI.escape(I18n.formatShortDate(completed)) +
      '</div><div class="result-card__stamp">四时<br>寻味</div></div></div></article>'
    );
  }

  function render() {
    var stats = summary();
    var completed = Game.state.completedAt || Date.now();
    return (
      '<section class="page page--achievement"><div class="container">' +
      '<header class="achievement-hero">' +
      '<div class="achievement-hero__seal">寻味</div>' +
      '<p class="eyebrow">' +
      UI.escape(I18n.t("achievement.eyebrow")) +
      "</p><h1>" +
      UI.escape(I18n.t("achievement.title")) +
      '</h1><p class="achievement-hero__en">' +
      UI.escape(I18n.t("achievement.subtitle")) +
      "</p><p>" +
      UI.escape(I18n.t("achievement.intro")) +
      "</p></header>" +
      Guide.note("achievement", { compact: true, mood: "proud" }) +
      passportSection() +
      '<div class="achievement-layout">' +
      '<div class="result-card-wrap">' +
      resultCard(stats) +
      '<div class="result-actions">' +
      '<a class="btn btn--primary btn--small" href="' +
      Router.href("offline") +
      '">' +
      UI.icon("tea") +
      UI.escape(I18n.t("achievement.goOffline")) +
      "</a>" +
      '<a class="btn btn--outline btn--small" href="' +
      Router.href("profile") +
      '">' +
      UI.escape(I18n.t("achievement.goProfile")) +
      "</a></div>" +
      '<p class="result-share-tip">' +
      UI.icon("info") +
      UI.escape(I18n.t("achievement.shareTip")) +
      "</p></div>" +
      '<div class="achievement-detail">' +
      '<div class="stat-panel">' +
      '<div class="stat-card"><div class="stat-card__value">' +
      stats.score +
      '</div><div class="stat-card__label">' +
      UI.escape(I18n.t("achievement.statScore")) +
      " · / " +
      stats.maxScore +
      "</div></div>" +
      '<div class="stat-card"><div class="stat-card__value">' +
      stats.solvedIngredients +
      '</div><div class="stat-card__label">' +
      UI.escape(I18n.t("achievement.statIngredients")) +
      "</div></div>" +
      '<div class="stat-card"><div class="stat-card__value">' +
      stats.badges +
      " / 3" +
      '</div><div class="stat-card__label">' +
      UI.escape(I18n.t("achievement.statBadges")) +
      "</div></div>" +
      '<div class="stat-card"><div class="stat-card__value">' +
      stats.answered +
      '</div><div class="stat-card__label">' +
      UI.escape(I18n.t("profile.dataAnswered")) +
      "</div></div></div>" +
      '<div class="completion-story"><h3>' +
      UI.escape(I18n.t("achievement.storyTitle")) +
      "</h3><p>" +
      UI.escape(I18n.t("achievement.storyText")) +
      '</p><div class="completion-meta"><span class="chip">' +
      UI.escape(I18n.t("profile.levelLabel")) +
      " · " +
      UI.escape(I18n.t("achievement.levelMaster")) +
      '</span><span class="chip">' +
      UI.escape(I18n.t("achievement.cardDurationLabel")) +
      " · " +
      UI.escape(I18n.formatDuration(Scoring.duration(Game.state))) +
      '</span><span class="chip">' +
      UI.escape(I18n.formatDate(completed)) +
      "</span></div></div>" +
      '<div class="jump-panel"><h3>' +
      UI.escape(I18n.t("achievement.detailTitle")) +
      '</h3><div class="jump-grid"><div><p class="jump-label">' +
      UI.escape(I18n.t("achievement.detailMissions")) +
      '</p><ul class="result-mission-list">' +
      missionRows() +
      '</ul></div><div><p class="jump-label">' +
      UI.escape(I18n.t("achievement.detailScore")) +
      '</p><ul class="result-score-list">' +
      breakdownRows() +
      "</ul></div></div>" +
      '<div class="result-collection"><p class="jump-label">' +
      UI.escape(I18n.t("achievement.detailCollection")) +
      "</p>" +
      collectionChips() +
      '</div><div class="result-dishes"><p class="jump-label">' +
      UI.escape(I18n.t("achievement.detailDishes")) +
      "</p>" +
      dishRows() +
      "</div></div>" +
      '<div class="btn-row"><button type="button" class="btn btn--outline" data-restart-journey>' +
      UI.icon("reset") +
      UI.escape(I18n.t("achievement.restart")) +
      "</button><a class=\"btn btn--ghost\" href=\"" +
      Router.href("home") +
      '">' +
      UI.escape(I18n.t("achievement.goHome")) +
      "</a></div>" +
      "</div></div>" +
      '<section class="badge-section"><div class="badge-section__head"><div><p class="eyebrow">' +
      UI.escape(I18n.t("achievement.badgeSectionEyebrow")) +
      "</p><h2>" +
      UI.escape(I18n.t("achievement.badgeSectionTitle")) +
      "</h2><p>" +
      UI.escape(I18n.t("achievement.badgeSectionText")) +
      '</p></div></div><div class="badge-grid">' +
      badgeCards() +
      "</div></section>" +
      "</div></section>"
    );
  }

  function mount() {
    var restart = document.querySelector("[data-restart-journey]");
    if (restart) {
      restart.addEventListener("click", function () {
        UI.confirm({
          title: I18n.t("achievement.restartConfirmTitle"),
          text: I18n.t("achievement.restartConfirmText"),
          confirmLabel: I18n.t("achievement.restartConfirm"),
          cancelLabel: I18n.t("profile.resetCancel"),
          danger: true
        }).then(function (ok) {
          if (!ok) return;
          Game.reset();
          UI.toast(I18n.t("toast.resetDone"), "success");
          Router.navigate("journey");
        });
      });
    }
    UI.reveal(".reveal");
  }

  return { render: render, mount: mount };
})();
