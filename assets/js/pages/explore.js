/* =========================================================
   食养知味 · Explore themes
   ========================================================= */

window.Pages = window.Pages || {};

Pages.Explore = (function () {
  "use strict";

  var minorThemes = [
    {
      id: "ingredients",
      num: "02",
      title: "explore.themeTwoTitle",
      en: "explore.themeTwoEn",
      text: "explore.themeTwoText"
    },
    {
      id: "homology",
      num: "03",
      title: "explore.themeThreeTitle",
      en: "explore.themeThreeEn",
      text: "explore.themeThreeText"
    },
    {
      id: "stories",
      num: "04",
      title: "explore.themeFourTitle",
      en: "explore.themeFourEn",
      text: "explore.themeFourText"
    }
  ];

  function render() {
    return (
      '<section class="page page--explore">' +
      '<div class="container">' +
      '<div class="page-heading page-heading--center">' +
      '<p class="eyebrow">' +
      UI.escape(I18n.t("explore.eyebrow")) +
      "</p><h1>" +
      UI.escape(I18n.t("explore.title")) +
      "</h1><p>" +
      UI.escape(I18n.t("explore.subtitle")) +
      "</p><p>" +
      UI.escape(I18n.t("explore.intro")) +
      "</p></div>" +
      Guide.note("explore") +
      '<a class="theme-feature" href="' +
      Router.href("journey") +
      '" aria-label="' +
      UI.attr(I18n.t("explore.themeOneTitle") + " · " + I18n.t("explore.startThis")) +
      '">' +
      '<div class="theme-feature__body">' +
      '<span class="theme-feature__badge">' +
      UI.escape(I18n.t("explore.openTag")) +
      "</span>" +
      "<h2>" +
      UI.escape(I18n.t("explore.themeOneTitle")) +
      "</h2>" +
      '<p class="theme-feature__en">' +
      UI.escape(I18n.t("explore.themeOneEn")) +
      "</p><p>" +
      UI.escape(I18n.t("explore.themeOneText")) +
      '</p><span class="theme-feature__cta">' +
      UI.escape(I18n.t("explore.startThis")) +
      " " +
      UI.icon("arrowRight") +
      "</span></div>" +
      '<div class="theme-feature__art">' +
      '<span class="theme-feature__number" aria-hidden="true">01</span>' +
      Art.theme("seasons") +
      "</div></a>" +
      '<div class="theme-minor-grid">' +
      minorThemes
        .map(function (theme) {
          return (
            '<article class="theme-minor theme-minor--soon">' +
            '<span class="theme-minor__status">' +
            UI.escape(I18n.t("explore.soonTag")) +
            "</span>" +
            '<div class="theme-minor__art">' +
            Art.theme(theme.id) +
            "</div>" +
            '<div class="theme-minor__body"><span class="theme-minor__en">' +
            UI.escape(I18n.t("explore.eyebrow") + " · " + theme.num) +
            "</span><h3>" +
            UI.escape(I18n.t(theme.title)) +
            "</h3><span class=\"theme-minor__en\">" +
            UI.escape(I18n.t(theme.en)) +
            "</span><p>" +
            UI.escape(I18n.t(theme.text)) +
            "</p></div></article>"
          );
        })
        .join("") +
      "</div>" +
      '<p class="theme-note">' +
      UI.icon("info") +
      "<span>" +
      UI.escape(I18n.t("explore.note")) +
      "</span></p>" +
      "</div></section>"
    );
  }

  function mount() {
    UI.reveal(".reveal");
  }

  return { render: render, mount: mount };
})();
