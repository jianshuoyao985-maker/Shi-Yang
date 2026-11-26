/* =========================================================
   食养知味 · Site header
   ========================================================= */

window.Header = (function () {
  "use strict";

  var bound = false;

  var links = [
    { nav: "home", path: "home", label: "nav.home", icon: "home" },
    { nav: "explore", path: "explore", label: "nav.explore", icon: "explore" },
    { nav: "map", path: "map", label: "nav.map", icon: "map" },
    { nav: "offline", path: "offline", label: "nav.offline", icon: "tea" },
    { nav: "profile", path: "profile", label: "nav.profile", icon: "user" }
  ];

  function html() {
    var current = I18n.meta(I18n.getLang());
    return (
      '<div class="site-header__inner">' +
      '<a class="brand" href="#/home" aria-label="' +
      UI.attr(I18n.t("common.brandZh") + " · " + I18n.t("common.brandEn")) +
      '">' +
      '<span class="brand__seal" aria-hidden="true">食养</span>' +
      '<span class="brand__text">' +
      '<span class="brand__zh">' +
      UI.escape(I18n.t("common.brandZh")) +
      "</span>" +
      '<span class="brand__en">' +
      UI.escape(I18n.t("common.brandEn")) +
      "</span>" +
      "</span></a>" +
      '<nav class="primary-nav" aria-label="' +
      UI.attr(I18n.t("a11y.nav")) +
      '">' +
      links
        .map(function (link) {
          return (
            '<a class="primary-nav__link" data-nav="' +
            link.nav +
            '" href="' +
            Router.href(link.path) +
            '">' +
            UI.escape(I18n.t(link.label)) +
            "</a>"
          );
        })
        .join("") +
      "</nav>" +
      '<div class="header-tools">' +
      '<button type="button" class="lang-current" data-open-languages ' +
      'aria-haspopup="dialog" aria-label="' +
      UI.attr(I18n.t("language.switch") + " · " + (current ? current.native : I18n.langLabel())) +
      '">' +
      UI.icon("globe") +
      '<span class="lang-current__native">' +
      UI.escape(current ? current.native : I18n.langLabel()) +
      "</span>" +
      '<span class="lang-current__code">' +
      UI.escape(current ? current.short : I18n.getLang().toUpperCase()) +
      "</span>" +
      UI.icon("chevronDown") +
      "</button>" +
      "</div></div>"
    );
  }

  function languageOptions() {
    return I18n.languages()
      .map(function (item) {
        var active = item.code === I18n.getLang();
        return (
          '<button type="button" class="language-option' +
          (active ? " is-active" : "") +
          '" data-set-lang="' +
          UI.attr(item.code) +
          '" aria-pressed="' +
          (active ? "true" : "false") +
          '">' +
          '<span class="language-option__seal" aria-hidden="true">' +
          UI.escape(item.short) +
          "</span>" +
          '<span class="language-option__body">' +
          '<strong dir="' +
          UI.attr(item.dir || "ltr") +
          '">' +
          UI.escape(item.native) +
          "</strong>" +
          '<span>' +
          UI.escape(item.english) +
          " · " +
          UI.escape(item.country) +
          "</span>" +
          "</span>" +
          '<span class="language-option__check" aria-hidden="true">' +
          (active ? UI.icon("check") : "") +
          "</span>" +
          "</button>"
        );
      })
      .join("");
  }

  function openLanguages() {
    UI.openModal(
      '<div class="language-modal">' +
        '<p class="eyebrow">' +
        UI.escape(I18n.t("language.current")) +
        "</p>" +
        "<h2>" +
        UI.escape(I18n.t("language.title")) +
        "</h2>" +
        "<p>" +
        UI.escape(I18n.t("language.subtitle")) +
        "</p>" +
        '<div class="language-list" role="group" aria-label="' +
        UI.attr(I18n.t("a11y.langSwitch")) +
        '">' +
        languageOptions() +
        "</div>" +
        "</div>",
      { compact: false, label: I18n.t("language.title") }
    );
  }

  function render() {
    var host = document.getElementById("site-header");
    if (!host) return;
    host.className = "site-header";
    host.innerHTML = html();
    var active = Router.currentPage();
    var nav = active ? Router.routes[Router.currentPath()] : null;
    update(nav ? nav.nav : "home");
  }

  function update(activeNav) {
    var host = document.getElementById("site-header");
    if (!host) return;
    Array.prototype.forEach.call(host.querySelectorAll("[data-nav]"), function (link) {
      var active = link.getAttribute("data-nav") === activeNav;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  function mount() {
    var host = document.getElementById("site-header");
    if (!host || bound) return;
    bound = true;
    document.addEventListener("click", function (event) {
      var opener = event.target.closest("[data-open-languages]");
      if (opener) {
        event.preventDefault();
        openLanguages();
        return;
      }
      var button = event.target.closest("[data-set-lang]");
      if (!button) return;
      var lang = button.getAttribute("data-set-lang");
      if (!lang) return;
      if (!I18n.isSupported(lang)) return;
      if (lang === I18n.getLang()) {
        UI.closeModal();
        return;
      }
      Game.setLang(lang);
      UI.closeModal();
    });
  }

  return {
    render: render,
    update: update,
    mount: mount,
    openLanguages: openLanguages
  };
})();
