/* =========================================================
   食养知味 · Home
   ========================================================= */

window.Pages = window.Pages || {};

Pages.Home = (function () {
  "use strict";

  function render() {
    var zh = I18n.getLang() === "zh";
    var title = I18n.t("home.title");
    var otherTitle = I18n.t("home.titleEn");
    var intro = I18n.t("home.intro");
    var otherIntro = I18n.t("home.introEn");
    var startLabel = I18n.t("home.cta");

    return (
      '<section class="page page--home home-page">' +
      '<div class="home-hero">' +
      '<div class="home-hero__inner">' +
      '<div class="home-copy">' +
      '<div class="home-lockup">' +
      '<span class="home-lockup__mark" aria-hidden="true">食养</span>' +
      '<span class="home-lockup__text">' +
      '<span class="home-lockup__zh">' +
      UI.escape(I18n.t("common.brandZh")) +
      "</span>" +
      '<span class="home-lockup__en">' +
      UI.escape(I18n.t("common.brandEn")) +
      "</span>" +
      "</span></div>" +
      '<p class="eyebrow">' +
      UI.escape(I18n.t("home.eyebrow")) +
      "</p>" +
      '<h1 class="home-title"><span class="home-title__line">' +
      UI.escape(title) +
      "</span></h1>" +
      '<p class="home-subline"><span>' +
      UI.escape(otherTitle) +
      '</span><span class="home-subline__dot"></span><span>' +
      UI.escape(zh ? "TASTE · LEARN · CONNECT" : "寻 · 知 · 味") +
      "</span></p>" +
      '<p class="home-intro">' +
      UI.escape(intro) +
      "</p>" +
      '<p class="home-intro home-intro--aside" lang="' +
      (zh ? "en" : "zh-CN") +
      '">' +
      UI.escape(otherIntro) +
      "</p>" +
      '<div class="home-actions">' +
      '<a class="btn btn--primary" href="' +
      Router.href("explore") +
      '">' +
      '<span class="btn__stack">' +
      UI.escape(startLabel) +
      '<span class="btn__bilingual">' +
      UI.escape(zh ? "START EXPLORING" : "开始探索") +
      "</span></span>" +
      UI.icon("arrowRight") +
      "</a>" +
      '<span class="home-actions__hint">' +
      UI.icon("globe") +
      UI.escape(I18n.t("home.hint")) +
      "</span></div>" +
      '<div class="home-meta">' +
      '<div class="home-meta__item"><span class="home-meta__num">' +
      UI.escape(I18n.t("home.metaIngredientsValue")) +
      '</span><span class="home-meta__label">' +
      UI.escape(I18n.t("home.metaIngredientsLabel")) +
      "</span></div>" +
      '<div class="home-meta__item"><span class="home-meta__num">' +
      UI.escape(I18n.t("home.metaSolarValue")) +
      '</span><span class="home-meta__label">' +
      UI.escape(I18n.t("home.metaSolarLabel")) +
      "</span></div>" +
      '<div class="home-meta__item"><span class="home-meta__num">' +
      UI.escape(I18n.t("home.metaStationsValue")) +
      '</span><span class="home-meta__label">' +
      UI.escape(I18n.t("home.metaStationsLabel")) +
      "</span></div>" +
      "</div></div>" +
      '<div class="hero-art">' +
      '<div class="hero-art__halo" aria-hidden="true"></div>' +
      '<div class="hero-art__frame">' +
      Art.hero() +
      "</div>" +
      '<div class="hero-art__label hero-art__label--one">' +
      '<span class="hero-art__label-zh">枸杞</span>' +
      '<span class="hero-art__label-en">GOJI BERRY</span>' +
      "</div>" +
      '<div class="hero-art__label hero-art__label--two">' +
      '<span class="hero-art__label-zh">节气</span>' +
      '<span class="hero-art__label-en">SOLAR TERMS</span>' +
      "</div>" +
      '<div class="hero-art__seal" aria-hidden="true">食养<br>知味</div>' +
      "</div></div></div>" +
      '<div class="home-strip"><div class="home-strip__inner">' +
      '<span class="home-strip__saying">' +
      UI.escape(I18n.t("home.stripSaying")) +
      "</span>" +
      '<div class="home-strip__tags">' +
      '<span class="home-strip__tag">Learn</span>' +
      '<span class="home-strip__tag">Discover</span>' +
      '<span class="home-strip__tag">Experience</span>' +
      "</div></div></div>" +
      '<div class="container home-guide">' +
      Guide.note("home") +
      "</div>" +
      '<section class="section home-philosophy"><div class="container">' +
      '<div class="section-head"><div class="section-head__copy reveal">' +
      '<p class="eyebrow">' +
      UI.escape(I18n.t("home.philosophyEyebrow")) +
      "</p>" +
      "<h2>" +
      UI.escape(I18n.t("home.philosophyTitle")) +
      "</h2><p>" +
      UI.escape(I18n.t("home.philosophyText")) +
      "</p></div>" +
      '<a class="section-head__link" href="' +
      Router.href("journey") +
      '">' +
      UI.escape(I18n.t("home.previewCta")) +
      " " +
      UI.icon("arrowRight") +
      "</a></div>" +
      '<div class="value-grid">' +
      '<article class="value-card reveal"><span class="value-card__index">01</span>' +
      '<span class="value-card__icon">' +
      UI.icon("map") +
      "</span><h3>" +
      UI.escape(I18n.t("home.valueOneTitle")) +
      "</h3><p>" +
      UI.escape(I18n.t("home.valueOneText")) +
      "</p></article>" +
      '<article class="value-card reveal"><span class="value-card__index">02</span>' +
      '<span class="value-card__icon">' +
      UI.icon("leaf") +
      "</span><h3>" +
      UI.escape(I18n.t("home.valueTwoTitle")) +
      "</h3><p>" +
      UI.escape(I18n.t("home.valueTwoText")) +
      "</p></article>" +
      '<article class="value-card reveal"><span class="value-card__index">03</span>' +
      '<span class="value-card__icon">' +
      UI.icon("tea") +
      "</span><h3>" +
      UI.escape(I18n.t("home.valueThreeTitle")) +
      "</h3><p>" +
      UI.escape(I18n.t("home.valueThreeText")) +
      "</p></article>" +
      "</div>" +
      '<div class="journey-preview reveal">' +
      '<div class="journey-preview__head"><div>' +
      '<p class="eyebrow">' +
      UI.escape(I18n.t("home.previewEyebrow")) +
      "</p><h3>" +
      UI.escape(I18n.t("home.previewTitle")) +
      "</h3></div>" +
      '<a class="btn btn--gold btn--small" href="' +
      Router.href("journey") +
      '">' +
      UI.escape(I18n.t("home.previewCta")) +
      " " +
      UI.icon("arrowRight") +
      "</a></div>" +
      '<div class="journey-steps">' +
      [
        ["01", "home.stepOne", "home.stepOneEn"],
        ["02", "home.stepTwo", "home.stepTwoEn"],
        ["03", "home.stepThree", "home.stepThreeEn"],
        ["04", "home.stepFour", "home.stepFourEn"]
      ]
        .map(function (step) {
          return (
            '<div class="journey-step"><span class="journey-step__num">' +
            step[0] +
            '</span><div class="journey-step__name">' +
            UI.escape(I18n.t(step[1])) +
            '</div><div class="journey-step__en">' +
            UI.escape(I18n.t(step[2])) +
            "</div></div>"
          );
        })
        .join("") +
      "</div></div></div></section>" +
      '<section class="section--tight"><div class="container">' +
      '<div class="home-closing"><div class="home-closing__panel">' +
      '<p class="eyebrow eyebrow--plain">' +
      UI.escape(I18n.t("home.closingEyebrow")) +
      "</p><h2>" +
      UI.escape(I18n.t("home.closingTitle")) +
      "</h2><p>" +
      UI.escape(I18n.t("home.closingText")) +
      "</p>" +
      '<a class="btn btn--primary" href="' +
      Router.href("explore") +
      '">' +
      UI.escape(I18n.t("home.closingCta")) +
      " " +
      UI.icon("arrowRight") +
      "</a>" +
      '<p class="home-closing__foot">Learn · Discover · Experience</p>' +
      "</div></div></div></section>" +
      "</section>"
    );
  }

  function mount() {
    UI.reveal(".reveal");
  }

  return { render: render, mount: mount };
})();
