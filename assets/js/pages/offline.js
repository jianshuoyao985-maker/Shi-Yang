/* =========================================================
   食养知味 · Offline experiences
   Illustrative content only: no venue, price or booking claims.
   ========================================================= */

window.Pages = window.Pages || {};

Pages.Offline = (function () {
  "use strict";

  function experienceCard(item, index) {
    return (
      '<article class="experience-card"><div class="experience-card__art">' +
      '<span class="experience-card__index">' +
      UI.escape(item.order) +
      " · " +
      UI.escape(I18n.t("offline.exampleBadge")) +
      "</span>" +
      Art.experience(item.art) +
      '</div><div class="experience-card__body">' +
      '<span class="experience-card__label">' +
      UI.escape(I18n.t("offline.exampleBadge")) +
      "</span><h2>" +
      UI.escape(I18n.t(item.titleKey)) +
      '</h2><p class="experience-card__en">' +
      UI.escape(I18n.t(item.enKey)) +
      '</p><p class="experience-card__intro">' +
      UI.escape(I18n.t(item.textKey)) +
      '</p><div class="experience-facts">' +
      '<div class="experience-fact"><h4>' +
      UI.escape(I18n.t("offline.goalLabel")) +
      "</h4><p>" +
      UI.escape(I18n.t(item.goalKey)) +
      '</p></div><div class="experience-fact"><h4>' +
      UI.escape(I18n.t("offline.joinLabel")) +
      "</h4><p>" +
      UI.escape(I18n.t(item.joinKey)) +
      "</p></div></div>" +
      '<p class="experience-note">' +
      UI.icon("info") +
      "<span><strong>" +
      UI.escape(I18n.t("offline.noticeLabel")) +
      " · " +
      UI.escape(I18n.t("offline.allergenLabel")) +
      " · </strong> " +
      UI.escape(I18n.t(item.noticeKey)) +
      "</span></p>" +
      '<div class="experience-tags">' +
      item.tags
        .map(function (tag) {
          return '<span class="chip">' + UI.escape(I18n.pick(tag)) + "</span>";
        })
        .join("") +
      "</div></div></article>"
    );
  }

  function shopSection() {
    var bag = Game.state.shopBag || [];
    return (
      '<section class="shop-section"><div class="section-head"><div class="section-head__copy"><p class="eyebrow">' +
      UI.escape(I18n.t("shop.eyebrow")) +
      "</p><h2>" +
      UI.escape(I18n.t("shop.title")) +
      '</h2><p class="lede">' +
      UI.escape(I18n.t("shop.intro")) +
      "</p></div><button type=\"button\" class=\"btn btn--outline btn--small\" data-shop-checkout>" +
      UI.icon("scroll") +
      UI.escape(I18n.t("shop.bag", { n: bag.length })) +
      "</button></div>" +
      '<p class="shop-note">' +
      UI.icon("info") +
      UI.escape(I18n.t("shop.subtitle")) +
      '</p><div class="shop-grid">' +
      AppData.shop.items
        .map(function (item) {
          var added = bag.indexOf(item.id) !== -1;
          return (
            '<article class="shop-card"><span class="shop-card__mark">' +
            UI.escape(item.mark) +
            "</span><h3>" +
            UI.escape(Shop.name(item)) +
            "</h3><p>" +
            UI.escape(Shop.desc(item)) +
            '</p><button type="button" class="shop-card__action' +
            (added ? " is-added" : "") +
            '" data-shop-toggle="' +
            UI.attr(item.id) +
            '">' +
            UI.icon(added ? "check" : "star") +
            UI.escape(I18n.t(added ? "shop.added" : "shop.add")) +
            "</button></article>"
          );
        })
        .join("") +
      "</div></section>"
    );
  }

  function shopModal() {
    var bag = Game.state.shopBag || [];
    var items = bag
      .map(function (id) {
        return Shop.itemById(id);
      })
      .filter(Boolean);
    var modal = UI.openModal(
      '<div class="shop-order"><p class="eyebrow">' +
        UI.escape(I18n.t("shop.title")) +
        "</p><h2>" +
        UI.escape(I18n.t("shop.orderTitle")) +
        "</h2>" +
        (items.length
          ? '<ul class="shop-order__list">' +
            items
              .map(function (item) {
                return '<li><span class="shop-card__mark">' + UI.escape(item.mark) + "</span><div><strong>" + UI.escape(Shop.name(item)) + "</strong><p>" + UI.escape(Shop.desc(item)) + "</p></div></li>";
              })
              .join("") +
            "</ul>"
          : '<p class="shop-order__empty">' + UI.escape(I18n.t("shop.empty")) + "</p>") +
        '<p class="shop-order__note">' +
        UI.icon("info") +
        UI.escape(I18n.t("shop.orderNote")) +
        '</p><div class="btn-row"><button type="button" class="btn btn--primary" data-close-modal>' +
        UI.escape(I18n.t("shop.close")) +
        "</button></div></div>",
      { wide: false, label: I18n.t("shop.orderTitle") }
    );
    var closer = modal.body.querySelector("[data-close-modal]");
    if (closer) closer.addEventListener("click", modal.close);
  }

  function render() {
    return (
      '<section class="page page--offline"><div class="container">' +
      '<div class="offline-hero"><div class="offline-hero__copy">' +
      '<p class="eyebrow">' +
      UI.escape(I18n.t("offline.eyebrow")) +
      "</p><h1>" +
      UI.escape(I18n.t("offline.title")) +
      '</h1><p class="offline-hero__en">' +
      UI.escape(I18n.t("offline.subtitle")) +
      "</p><p>" +
      UI.escape(I18n.t("offline.intro")) +
      '</p><div class="sample-notice">' +
      UI.icon("info") +
      "<span>" +
      UI.escape(I18n.t("offline.disclaimerTop")) +
      "</span></div>" +
      '<div class="btn-row"><a class="btn btn--gold" href="' +
      Router.href("profile") +
      '">' +
      UI.escape(I18n.t("offline.ctaProfile")) +
      " " +
      UI.icon("arrowRight") +
      '</a><button type="button" class="btn btn--outline" data-open-hotline>' +
      UI.icon("phone") +
      UI.escape(I18n.t("hotline.label")) +
      "</button></div></div>" +
      '<div class="offline-hero__art">' +
      Art.experience("tea") +
      "</div></div>" +
      Guide.note("offline", { compact: true }) +
      '<div class="section-head"><div class="section-head__copy"><p class="eyebrow">' +
      UI.escape(I18n.t("offline.exampleBadge")) +
      "</p><h2>" +
      UI.escape(I18n.t("nav.offline")) +
      "</h2></div></div>" +
      '<div class="experience-list">' +
      AppData.experiences
        .map(function (item, index) {
          return experienceCard(item, index);
        })
        .join("") +
      "</div>" +
      shopSection() +
      '<div class="offline-disclaimer">' +
      UI.icon("info") +
      "<div><strong>" +
      UI.escape(I18n.t("offline.bottomNote")) +
      "</strong><br>" +
      UI.escape(I18n.t("offline.planTip")) +
      "</div></div>" +
      '<div class="page-actions"><a class="btn btn--ghost" href="' +
      Router.href("home") +
      '">' +
      UI.icon("arrowLeft") +
      UI.escape(I18n.t("offline.backHome")) +
      "</a>" +
      (Game.isJourneyComplete()
        ? '<a class="btn btn--outline" href="' +
          Router.href("achievement") +
          '">' +
          UI.escape(I18n.t("offline.backAchievement")) +
          "</a>"
        : "") +
      "</div></div></section>"
    );
  }

  function mount() {
    var page = document.querySelector(".page--offline");
    if (page && page.dataset.offlineBound !== "1") {
      page.dataset.offlineBound = "1";
      page.addEventListener("click", function (event) {
        var toggle = event.target.closest("[data-shop-toggle]");
        if (toggle) {
          var result = Game.toggleShopItem(toggle.getAttribute("data-shop-toggle"));
          if (result.ok) {
            UI.toast(I18n.t(result.added ? "shop.added" : "shop.remove"), result.added ? "success" : "gold");
            var section = page.querySelector(".shop-section");
            if (section) section.outerHTML = shopSection();
          }
          return;
        }
        if (event.target.closest("[data-shop-checkout]")) {
          shopModal();
        }
      });
    }
    UI.reveal(".reveal");
  }

  return { render: render, mount: mount };
})();
