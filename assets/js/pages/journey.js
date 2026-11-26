/* =========================================================
   食养知味 · Journey detail
   ========================================================= */

window.Pages = window.Pages || {};

Pages.Journey = (function () {
  "use strict";

  function render() {
    var started = !!(Game.state && Game.state.startedAt);
    var rules = [
      ["journey.ruleOneTitle", "journey.ruleOneText", "01"],
      ["journey.ruleTwoTitle", "journey.ruleTwoText", "02"],
      ["journey.ruleThreeTitle", "journey.ruleThreeText", "03"],
      ["journey.ruleFourTitle", "journey.ruleFourText", "04"]
    ];

    return (
      '<section class="page page--journey"><div class="container">' +
      '<div class="page-topline"><a class="back-link" href="' +
      Router.href("explore") +
      '">' +
      UI.icon("arrowLeft") +
      UI.escape(I18n.t("journey.back")) +
      "</a>" +
      '<span class="secure-note">' +
      UI.icon("clock") +
      UI.escape(I18n.t("journey.factsTimeLabel") + " · " + I18n.t("journey.factsTimeValue")) +
      "</span></div>" +
      '<div class="journey-detail-hero">' +
      '<div class="journey-cover reveal">' +
      Art.journeyCover() +
      '<span class="journey-cover__stamp">寻味<br>四时</span>' +
      "</div>" +
      '<div class="journey-detail-copy reveal">' +
      '<p class="eyebrow">' +
      UI.escape(I18n.t("journey.eyebrow")) +
      "</p><h1>" +
      UI.escape(I18n.t("journey.title")) +
      "</h1>" +
      '<p class="journey-detail-copy__en">' +
      UI.escape(I18n.t("journey.subtitle")) +
      "</p>" +
      '<p class="lede">' +
      UI.escape(I18n.t("journey.intro")) +
      "</p>" +
      Guide.note("journey", { compact: true }) +
      '<section class="player-picker" data-player-picker aria-labelledby="player-picker-title">' +
      '<div class="player-picker__head"><span class="player-picker__eyebrow">' +
      UI.escape(I18n.t("player.eyebrow")) +
      '</span><h2 id="player-picker-title">' +
      UI.escape(I18n.t("player.title")) +
      "</h2><p>" +
      UI.escape(I18n.t("player.subtitle")) +
      "</p></div>" +
      '<div class="player-picker__roles">' +
      Player.roles
        .map(function (role) {
          var active = role.id === Player.currentRole(Game.state).id;
          return (
            '<button type="button" class="player-role' +
            (active ? " is-active" : "") +
            '" data-player-role="' +
            UI.attr(role.id) +
            '" aria-pressed="' +
            (active ? "true" : "false") +
            '"><span class="player-role__mark" aria-hidden="true">' +
            UI.escape(role.mark) +
            '</span><span class="player-role__name">' +
            UI.escape(Player.roleName(role)) +
            "</span></button>"
          );
        })
        .join("") +
      '</div><p class="player-picker__desc" data-player-desc>' +
      UI.escape(I18n.t(Player.currentRole(Game.state).descKey)) +
      "</p></section>" +
      '<div class="journey-facts">' +
      '<span class="chip">' +
      UI.icon("map") +
      UI.escape(I18n.t("journey.factsMissionLabel") + " " + I18n.t("journey.factsMissionValue")) +
      "</span>" +
      '<span class="chip">' +
      UI.icon("clock") +
      UI.escape(I18n.t("journey.factsTimeLabel") + " " + I18n.t("journey.factsTimeValue")) +
      "</span>" +
      '<span class="chip">' +
      UI.icon("spark") +
      UI.escape(I18n.t("journey.factsModeValue")) +
      "</span>" +
      '<span class="chip">' +
      UI.icon("globe") +
      UI.escape(I18n.t("journey.factsLangValue")) +
      "</span></div>" +
      '<div class="btn-row"><a class="btn btn--primary" href="' +
      Router.href("map") +
      '" data-start-journey>' +
      UI.escape(started ? I18n.t("common.continue") : I18n.t("journey.start")) +
      " " +
      UI.icon("arrowRight") +
      "</a></div>" +
      '<p class="journey-note">' +
      UI.escape(I18n.t("journey.note")) +
      "</p></div></div>" +
      '<div class="journey-detail-grid">' +
      '<section class="rules-card reveal">' +
      '<p class="eyebrow">' +
      UI.escape(I18n.t("journey.rulesEyebrow")) +
      "</p><h2>" +
      UI.escape(I18n.t("journey.rulesTitle")) +
      '</h2><div class="rule-list">' +
      rules
        .map(function (rule) {
          return (
            '<div class="rule-item"><span class="rule-item__num">' +
            rule[2] +
            '</span><div><h3>' +
            UI.escape(I18n.t(rule[0])) +
            "</h3><p>" +
            UI.escape(I18n.t(rule[1])) +
            "</p></div></div>"
          );
        })
        .join("") +
      "</div></section>" +
      '<aside class="about-card reveal">' +
      '<p class="eyebrow">' +
      UI.escape(I18n.t("journey.aboutEyebrow")) +
      "</p><h2>" +
      UI.escape(I18n.t("journey.aboutTitle")) +
      "</h2>" +
      '<blockquote class="about-card__quote">' +
      UI.escape(I18n.getLang() === "zh" ? "“不时不食，顺时而食。”" : "“Eat in season, move with the seasons.”") +
      "<cite>" +
      UI.escape(I18n.getLang() === "zh" ? "中国传统饮食观念" : "A traditional Chinese food principle") +
      "</cite></blockquote>" +
      '<p class="about-card__note">' +
      UI.escape(I18n.t("journey.aboutText")) +
      "</p></aside></div>" +
      "</div></section>"
    );
  }

  function mount() {
    var start = document.querySelector("[data-start-journey]");
    if (start) {
      start.addEventListener("click", function () {
        Game.startJourney();
      });
    }
    var picker = document.querySelector("[data-player-picker]");
    if (picker) {
      picker.addEventListener("click", function (event) {
        var button = event.target.closest("[data-player-role]");
        if (!button) return;
        var roleId = button.getAttribute("data-player-role");
        Game.setPlayerRole(roleId);
        var role = Player.roleById(roleId);
        Array.prototype.forEach.call(picker.querySelectorAll("[data-player-role]"), function (node) {
          var active = node === button;
          node.classList.toggle("is-active", active);
          node.setAttribute("aria-pressed", active ? "true" : "false");
        });
        var desc = picker.querySelector("[data-player-desc]");
        if (desc) desc.textContent = I18n.t(role.descKey);
      });
    }
    UI.reveal(".reveal");
  }

  return { render: render, mount: mount };
})();
