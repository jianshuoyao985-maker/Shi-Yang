/* =========================================================
   食养知味 · Application bootstrap
   ========================================================= */

(function () {
  "use strict";

  function applyChromeLabels() {
    var skip = document.querySelector(".skip-link");
    if (skip) skip.textContent = I18n.t("a11y.skip");
    var tabBar = document.querySelector(".tab-bar");
    if (tabBar) tabBar.setAttribute("aria-label", I18n.t("a11y.nav"));
    var description = document.querySelector('meta[name="description"]');
    if (description && I18n.t("meta.description")) {
      description.setAttribute("content", I18n.t("meta.description"));
    }
  }

  function boot() {
    try {
      Game.init();
    } catch (error) {
      console.error("Game state could not be initialized", error);
    }

    Header.mount();
    Header.render();
    BottomNav.render();
    applyChromeLabels();

    I18n.onChange(function () {
      Header.render();
      BottomNav.render();
      applyChromeLabels();
      Router.render();
      UI.toast(I18n.t("toast.langChanged"), "success");
    });

    if (window.Hotline) Hotline.init();
    Router.init();

    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) Game.save();
    });

    window.addEventListener("pagehide", function () {
      Game.save();
    });

    if (document.fonts && document.fonts.ready) {
      document.documentElement.classList.add("fonts-loading");
      document.fonts.ready.then(function () {
        document.documentElement.classList.remove("fonts-loading");
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
