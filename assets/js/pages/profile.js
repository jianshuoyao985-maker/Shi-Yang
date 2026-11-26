/* =========================================================
   食养知味 · My Journey
   A local, no-sign-in record of the visitor's exploration.
   ========================================================= */

window.Pages = window.Pages || {};

Pages.Profile = (function () {
  "use strict";

  function ingredientById(id) {
    return AppData.ingredients.filter(function (item) {
      return item.id === id;
    })[0];
  }

  function levelKey() {
    var level = Scoring.level(Game.state);
    if (level === 3) return "profile.levelThree";
    if (level === 2) return "profile.levelTwo";
    return "profile.levelOne";
  }

  function missionRoute(id) {
    if (id === "ingredients") return "ingredients";
    if (id === "solar") return "solar-terms";
    if (id === "culture") return "food-culture";
    return "challenge";
  }

  function missionList() {
    return Game.missionSummary()
      .map(function (mission) {
        var state = mission.completed
          ? I18n.t("common.completed")
          : mission.unlocked
          ? I18n.t("common.open")
          : I18n.t("common.locked");
        var cls = mission.completed
          ? "is-done"
          : mission.unlocked
          ? "is-open"
          : "is-locked";
        var inner =
          '<span class="progress-mission__icon">' +
          UI.icon(mission.completed ? "check" : mission.unlocked ? "play" : "lock") +
          '</span><span class="progress-mission__copy"><h3>' +
          UI.escape(I18n.t(mission.nameKey)) +
          "</h3><p>" +
          UI.escape(I18n.t("map.station", { n: mission.order })) +
          '</p></span><span class="progress-mission__state">' +
          UI.escape(state) +
          "</span>";
        if (mission.unlocked) {
          return (
            '<a class="progress-mission ' +
            cls +
            '" href="' +
            Router.href(missionRoute(mission.id)) +
            '">' +
            inner +
            "</a>"
          );
        }
        return '<div class="progress-mission ' + cls + '">' + inner + "</div>";
      })
      .join("");
  }

  function collectionPanel() {
    var favorites = Game.state.progress.favorites;
    if (!favorites.length) {
      return (
        '<div class="collection-empty"><p>' +
        UI.escape(I18n.t("profile.collectionEmpty")) +
        '</p><a class="btn btn--ghost btn--small" href="' +
        Router.href("ingredients") +
        '">' +
        UI.escape(I18n.t("profile.collectionCta")) +
        "</a></div>"
      );
    }
    return (
      '<div class="collection-panel">' +
      favorites
        .map(function (id) {
          var item = ingredientById(id);
          if (!item) return "";
          return (
            '<a class="collection-item" href="' +
            Router.href("ingredients") +
            '"><span class="collection-item__art">' +
            Art.ingredient(item) +
            '</span><span class="collection-item__name"><strong>' +
            UI.escape(I18n.pick(item.name)) +
            "</strong><span>" +
            UI.escape(I18n.pick(item.botanical)) +
            '</span></span><span class="collection-item__heart">' +
            UI.icon("heart") +
            "</span></a>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function badgeGrid() {
    var badges = Game.getBadges();
    if (!badges.length) {
      return '<p class="collection-empty">' + UI.escape(I18n.t("profile.badgesEmpty")) + "</p>";
    }
    return (
      '<div class="profile-badges">' +
      badges
        .map(function (entry) {
          return (
            '<div class="profile-badge ' +
            (entry.earned ? "is-earned" : "") +
            '" title="' +
            UI.attr(I18n.pick(entry.data.description)) +
            '">' +
            Art.badge(entry.data.art) +
            "<span>" +
            UI.escape(I18n.pick(entry.data.name)) +
            "</span></div>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function passportPanel() {
    var role = Player.currentRole(Game.state);
    var relics = Player.relicStates(Game.state);
    var banquet = Game.state.progress.banquet || {};
    var banquetText = I18n.t("profile.banquetEmpty");
    if (banquet.held && banquet.selection) {
      banquetText =
        Banquet.seasonLabel(banquet.selection.season) +
        " · " +
        Banquet.ingredientLabel(banquet.selection.ingredient);
    }
    return (
      '<section class="passport profile-passport"><div class="passport__head"><div>' +
      '<p class="eyebrow">' +
      UI.escape(I18n.t("profile.passportTitle")) +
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
      UI.escape(banquetText) +
      "</p></section>"
    );
  }

  function historyText(item) {
    if (item.type === "player") {
      var chosen = Player.roleById(item.role);
      return I18n.t("profile.historyRole", {
        name: chosen ? Player.roleName(chosen) : ""
      });
    }
    if (item.type === "sorting") return I18n.t("profile.historySorting");
    if (item.type === "banquet") {
      var feastSeason = Kitchen.seasonById(item.season);
      return I18n.t("profile.historyBanquet", {
        name: feastSeason ? I18n.pick(feastSeason.label) : ""
      });
    }
    if (item.type === "started") return I18n.t("profile.historyStarted");
    if (item.type === "reset") return I18n.t("profile.historyReset");
    if (item.type === "completed") return I18n.t("profile.historyCompleted");
    if (item.type === "ingredient") {
      var met = ingredientById(item.ingredientId);
      return I18n.t("profile.historyIngredient", {
        name: met ? I18n.pick(met.name) : ""
      });
    }
    if (item.type === "favorite") {
      var saved = ingredientById(item.ingredientId);
      return I18n.t("profile.historyFavorite", {
        name: saved ? I18n.pick(saved.name) : ""
      });
    }
    if (item.type === "dish") {
      var season = Kitchen.seasonById(item.season);
      return I18n.t("profile.historyDish", {
        name: season ? I18n.pick(season.label) : ""
      });
    }
    if (item.type === "mission") {
      var index = Scoring.MISSION_ORDER.indexOf(item.missionId);
      if (index === -1) return "";
      if (item.missionId === "challenge") return I18n.t("profile.historyChallenge");
      return I18n.t("profile.historyMission", {
        n: index + 1,
        name: I18n.t(Scoring.MISSION_KEYS[item.missionId])
      });
    }
    return "";
  }

  function historyTime(value) {
    var date = new Date(value);
    if (isNaN(date.getTime())) return "";
    return String(date.getHours()).padStart(2, "0") + ":" + String(date.getMinutes()).padStart(2, "0");
  }

  function historyTimeline() {
    var items = (Game.state.history || [])
      .slice()
      .reverse()
      .filter(function (item) {
        return !!historyText(item);
      });
    if (!items.length) {
      return '<p class="collection-empty">' + UI.escape(I18n.t("profile.historyEmpty")) + "</p>";
    }
    return (
      '<div class="timeline">' +
      items
        .map(function (item) {
          var dot = "timeline__dot";
          if (
            item.type === "completed" ||
            item.type === "mission" ||
            item.type === "dish" ||
            item.type === "player" ||
            item.type === "sorting" ||
            item.type === "banquet"
          )
            dot += " timeline__dot--gold";
          if (item.type === "favorite" || item.type === "reset") dot += " timeline__dot--red";
          return (
            '<div class="timeline__item"><span class="timeline__time">' +
            UI.escape(historyTime(item.at)) +
            '</span><span class="timeline__rail"><span class="' +
            dot +
            '"></span></span><span class="timeline__copy"><strong>' +
            UI.escape(historyText(item)) +
            "</strong><span>" +
            UI.escape(I18n.formatDate(item.at)) +
            "</span></span></div>"
          );
        })
        .join("") +
      "</div>"
    );
  }

  function render() {
    var stats = Scoring.summary(Game.state);
    var started = !!Game.state.startedAt;
    var pct = Math.round((stats.missionsDone / stats.missionsTotal) * 100);
    var collectionCount = Game.state.progress.favorites.length;
    return (
      '<section class="page page--profile"><div class="container">' +
      '<header class="profile-hero"><div class="profile-identity">' +
      '<div class="profile-avatar">知</div><div><h1>' +
      UI.escape(I18n.t("profile.title")) +
      "</h1><p>" +
      UI.escape(I18n.t("profile.guest")) +
      " · " +
      UI.escape(I18n.t("profile.guestNote")) +
      "</p><p>" +
      UI.escape(
        started
          ? I18n.t("profile.startedOn", { date: I18n.formatShortDate(Game.state.startedAt) })
          : I18n.t("profile.notStarted")
      ) +
      "</p></div></div>" +
      '<div class="profile-score"><div class="progress-orb" style="--progress:' +
      pct +
      '"><div class="progress-orb__inner"><strong class="progress-orb__value">' +
      stats.score +
      '</strong><span class="progress-orb__label">' +
      UI.escape(I18n.t("profile.scoreLabel")) +
      '</span></div></div><div><p class="eyebrow">' +
      UI.escape(I18n.t("profile.levelLabel")) +
      "</p><strong>" +
      UI.escape(I18n.t(levelKey())) +
      "</strong><p>" +
      UI.escape(I18n.t("profile.viewedIngredients")) +
      " · " +
      stats.viewedIngredients +
      "</p></div></div></header>" +
      Guide.note("profile", { compact: true }) +
      passportPanel() +
      '<div class="profile-dashboard">' +
      '<section class="panel"><div class="panel__head"><h2>' +
      UI.escape(I18n.t("profile.progressTitle")) +
      "</h2><span>" +
      UI.escape(I18n.t("profile.progressText", { done: stats.missionsDone, score: stats.score })) +
      '</span></div><div class="panel__body">' +
      '<div class="profile-progress"><div class="profile-progress__bar"><span style="width:' +
      pct +
      '%"></span></div></div><div class="progress-mission-list">' +
      missionList() +
      "</div></div></section>" +
      '<div class="profile-side">' +
      '<section class="panel"><div class="panel__head"><h2>' +
      UI.escape(I18n.t("profile.collectionTitle")) +
      "</h2><span>" +
      UI.escape(I18n.t("profile.collectionCount", { n: collectionCount })) +
      '</span></div><div class="panel__body">' +
      collectionPanel() +
      "</div></section>" +
      '<section class="panel"><div class="panel__head"><h2>' +
      UI.escape(I18n.t("profile.badgesTitle")) +
      "</h2><span>" +
      stats.badges +
      " / 3</span></div><div class=\"panel__body\">" +
      badgeGrid() +
      "</div></section>" +
      '<section class="panel"><div class="panel__head"><h2>' +
      UI.escape(I18n.t("profile.dataTitle")) +
      '</h2></div><div class="profile-data-grid">' +
      '<div class="profile-data"><strong>' +
      stats.answered +
      "</strong><span>" +
      UI.escape(I18n.t("profile.dataAnswered")) +
      "</span></div>" +
      '<div class="profile-data"><strong>' +
      stats.favorites +
      "</strong><span>" +
      UI.escape(I18n.t("profile.dataFavorite")) +
      "</span></div>" +
      '<div class="profile-data"><strong>' +
      stats.badges +
      "</strong><span>" +
      UI.escape(I18n.t("profile.dataBadges")) +
      "</span></div>" +
      '<div class="profile-data"><strong>' +
      stats.dishCount +
      "</strong><span>" +
      UI.escape(I18n.t("profile.dataDishes")) +
      "</span></div>" +
      '<div class="profile-data"><strong>' +
      Player.relicCount(Game.state) +
      " / 4</strong><span>" +
      UI.escape(I18n.t("profile.dataRelics")) +
      "</span></div>" +
      '<div class="profile-data"><strong>' +
      UI.escape(stats.duration ? I18n.formatDuration(stats.duration) : I18n.t("profile.noRecord")) +
      "</strong><span>" +
      UI.escape(I18n.t("profile.dataTime")) +
      "</span></div></div></section></div></div>" +
      '<section class="panel history-panel"><div class="panel__head"><h2>' +
      UI.escape(I18n.t("profile.historyTitle")) +
      "</h2><span>" +
      UI.escape(I18n.t("profile.savedLocally")) +
      '</span></div><div class="panel__body">' +
      historyTimeline() +
      "</div></section>" +
      '<div class="profile-actions">' +
      '<div class="device-note">' +
      UI.icon("info") +
      UI.escape(I18n.t("profile.savedLocally")) +
      "</div>" +
      '<div class="btn-row">' +
      (Game.isJourneyComplete()
        ? '<a class="btn btn--gold btn--small" href="' +
          Router.href("achievement") +
          '">' +
          UI.escape(I18n.t("profile.viewResult")) +
          "</a>"
        : "") +
      (started
        ? '<a class="btn btn--primary btn--small" href="' +
          Router.href("map") +
          '">' +
          UI.escape(I18n.t("profile.viewMap")) +
          "</a>"
        : '<a class="btn btn--primary btn--small" href="' +
          Router.href("journey") +
          '">' +
          UI.escape(I18n.t("profile.startJourney")) +
          "</a>") +
      '<button type="button" class="danger-link" data-reset-profile>' +
      UI.escape(I18n.t("profile.resetTitle")) +
      "</button></div></div>" +
      '<p class="profile-source">' +
      UI.escape(I18n.t("profile.sourceTitle")) +
      " · " +
      UI.escape(I18n.t("profile.sourceText")) +
      "</p>" +
      "</div></section>"
    );
  }

  function mount() {
    var reset = document.querySelector("[data-reset-profile]");
    if (reset) {
      reset.addEventListener("click", function () {
        UI.confirm({
          title: I18n.t("profile.resetConfirmTitle"),
          text: I18n.t("profile.resetConfirmText"),
          confirmLabel: I18n.t("profile.resetConfirmBtn"),
          cancelLabel: I18n.t("profile.resetCancel"),
          danger: true
        }).then(function (ok) {
          if (!ok) return;
          Game.reset();
          UI.toast(I18n.t("toast.resetDone"), "success");
          Router.navigate("home");
        });
      });
    }
    UI.reveal(".reveal");
  }

  return { render: render, mount: mount };
})();
