/* =========================================================
   食养知味 · Journey map
   ========================================================= */

window.Pages = window.Pages || {};

Pages.JourneyMap = (function () {
  "use strict";

  var meta = {
    ingredients: { num: "01", route: "ingredients", icon: "leaf", key: "stationOne" },
    solar: { num: "02", route: "solar-terms", icon: "sun", key: "stationTwo" },
    culture: { num: "03", route: "food-culture", icon: "bowl", key: "stationThree" },
    challenge: { num: "04", route: "challenge", icon: "trophy", key: "stationFour" }
  };

  function passportPanel() {
    var role = Player.currentRole(Game.state);
    var relics = Player.relicStates(Game.state);
    var earned = Player.relicCount(Game.state);
    return (
      '<section class="passport" data-passport="true">' +
      '<div class="passport__head"><div><p class="eyebrow">' +
      UI.escape(I18n.t("passport.eyebrow")) +
      "</p><h2>" +
      UI.escape(I18n.t("passport.title")) +
      '</h2><p class="passport__role">' +
      UI.icon(role.icon) +
      UI.escape(I18n.t("passport.role")) +
      " <strong>" +
      UI.escape(Player.roleName(role)) +
      "</strong></p></div>" +
      '<span class="passport__count">' +
      UI.escape(I18n.t("passport.progress", { done: earned, total: Player.relics.length })) +
      "</span></div>" +
      '<div class="passport__relics">' +
      relics
        .map(function (relic) {
          return (
            '<div class="relic' +
            (relic.earned ? " is-earned" : " is-locked") +
            '"><span class="relic__mark">' +
            (relic.earned ? UI.escape(relic.data.mark) : UI.icon("lock")) +
            '</span><span class="relic__body"><strong>' +
            UI.escape(I18n.t("relic." + relic.data.missionId)) +
            "</strong><span>" +
            UI.escape(I18n.t(relic.earned ? "relic.earned" : "relic.locked")) +
            "</span></span></div>"
          );
        })
        .join("") +
      "</div>" +
      (earned === Player.relics.length
        ? '<p class="passport__hint">' + UI.escape(I18n.t("passport.complete")) + "</p>"
        : '<p class="passport__hint">' + UI.escape(I18n.t("passport.hint")) + "</p>") +
      "</section>"
    );
  }

  function render() {
    var missions = Game.missionSummary();
    var summary = Game.summary();
    var done = missions.filter(function (mission) {
      return mission.completed;
    }).length;
    var percent = Math.round((done / missions.length) * 100);
    var next = missions.filter(function (mission) {
      return mission.unlocked && !mission.completed;
    })[0];

    return (
      '<section class="page page--map"><div class="container">' +
      '<div class="page-heading page-heading--center">' +
      '<p class="eyebrow">' +
      UI.escape(I18n.t("map.eyebrow")) +
      "</p><h1>" +
      UI.escape(I18n.t("map.title")) +
      "</h1><p>" +
      UI.escape(I18n.t("map.subtitle")) +
      "</p></div>" +
      Guide.note("map", { compact: true }) +
      passportPanel() +
      '<div class="map-summary">' +
      '<div class="map-summary__copy"><span class="chip chip--gold">' +
      UI.escape(I18n.t("map.overview")) +
      "</span><p>" +
      UI.escape(
        done === missions.length
          ? I18n.t("map.allDoneText")
          : next
            ? I18n.t("map.nextUp", {
                name: I18n.t("map." + meta[next.id].key + "Title")
              })
            : I18n.t("map.nextHint")
      ) +
      "</p></div>" +
      '<div class="map-summary__right">' +
      '<div class="progress-orb" style="--progress:' +
      percent +
      '"><span class="progress-orb__inner"><span class="progress-orb__value">' +
      percent +
      '%</span><span class="progress-orb__label">' +
      UI.escape(I18n.t("map.progressDone", { done: done, total: missions.length })) +
      "</span></span></div>" +
      '<div class="score-mini"><span class="score-mini__value">' +
      summary.score +
      '</span><span class="score-mini__label">' +
      UI.escape(I18n.t("map.scoreLabel")) +
      "</span></div></div></div>" +
      '<div class="map-board">' +
      '<div class="map-board__scenery">' +
      Art.mapScenery() +
      "</div>" +
      '<div class="map-trail" aria-hidden="true">' +
      '<svg viewBox="0 0 900 820" preserveAspectRatio="none" focusable="false">' +
      '<path d="M150 170 C 360 60, 660 175, 742 292 C 828 416, 360 438, 240 548 C 160 622, 580 626, 716 750" fill="none" stroke="url(#trailGold)" stroke-width="2.4" stroke-dasharray="3 11" stroke-linecap="round"/>' +
      '<defs><linearGradient id="trailGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C4A66A"/><stop offset="1" stop-color="#52796F"/></linearGradient></defs>' +
      "</svg></div>" +
      missions
        .map(function (mission) {
          var info = meta[mission.id];
          var stateClass = mission.completed
            ? "station-card--completed"
            : mission.unlocked
              ? "station-card--available"
              : "station-card--locked";
          var statusText = mission.completed
            ? I18n.t("map.statusDone")
            : mission.unlocked
              ? I18n.t("map.statusOpen")
              : I18n.t("map.statusLocked");
          var statusIcon = mission.completed ? "check" : mission.unlocked ? "arrowRight" : "lock";
          var foot = mission.completed
            ? I18n.t("map.review")
            : mission.unlocked
              ? I18n.t("map.enter")
              : I18n.t("map.locked");
          var tag = mission.unlocked ? "a" : "div";
          var hrefAttr = mission.unlocked ? ' href="' + Router.href(info.route) + '"' : "";
          return (
            '<div class="map-station map-station--' +
            mission.order +
            '">' +
            '<span class="station-pin ' +
            (mission.completed ? "station-pin--done" : mission.unlocked ? "" : "station-pin--locked") +
            '" aria-hidden="true">' +
            UI.icon(mission.completed ? "check" : mission.unlocked ? "pin" : "lock") +
            "</span>" +
            "<" +
            tag +
            ' class="station-card ' +
            stateClass +
            '"' +
            hrefAttr +
            (mission.unlocked ? "" : ' aria-disabled="true"') +
            ">" +
            '<span class="station-card__top"><span class="station-card__step">' +
            UI.escape(I18n.t("map.station", { n: info.num })) +
            '</span><span class="station-card__status">' +
            UI.icon(statusIcon) +
            UI.escape(statusText) +
            "</span></span>" +
            '<span class="station-card__main"><span class="station-card__medallion">' +
            UI.icon(info.icon) +
            '</span><span class="station-card__body"><span class="station-card__names"><strong>' +
            UI.escape(I18n.t("map." + info.key + "Title")) +
            "</strong><span class=\"station-card__en\">" +
            UI.escape(I18n.t("map." + info.key + "En")) +
            "</span></span><span class=\"station-card__desc\">" +
            UI.escape(I18n.t("map." + info.key + "Desc")) +
            "</span></span></span>" +
            '<span class="station-card__foot"><span class="station-card__foot-label">' +
            UI.escape(foot) +
            '</span><span class="arrow">' +
            UI.icon(mission.unlocked ? "arrowRight" : "lock") +
            "</span></span></" +
            tag +
            "></div>"
          );
        })
        .join("") +
      "</div>" +
      '<div class="map-legend"><span class="map-legend__item"><span class="map-legend__dot map-legend__dot--done"></span>' +
      UI.escape(I18n.t("map.legendDone")) +
      '</span><span class="map-legend__item"><span class="map-legend__dot map-legend__dot--open"></span>' +
      UI.escape(I18n.t("map.legendOpen")) +
      '</span><span class="map-legend__item"><span class="map-legend__dot"></span>' +
      UI.escape(I18n.t("map.legendLocked")) +
      "</span></div>" +
      '<p class="map-next">' +
      UI.icon("spark") +
      "<span>" +
      UI.escape(
        done === missions.length
          ? I18n.t("map.allDoneText")
          : next
            ? I18n.t("map.nextUp", {
                name: I18n.t("map." + meta[next.id].key + "Title")
              })
            : I18n.t("map.nextHint")
      ) +
      "</span></p>" +
      (done === missions.length
        ? '<div class="map-complete"><a class="btn btn--gold" href="' +
          Router.href("achievement") +
          '">' +
          UI.escape(I18n.t("map.allDoneCta")) +
          " " +
          UI.icon("arrowRight") +
          "</a></div>"
        : "") +
      "</div></section>"
    );
  }

  function mount() {
    if (!Game.state.startedAt) Game.startJourney();
    UI.reveal(".reveal");
  }

  return { render: render, mount: mount };
})();
