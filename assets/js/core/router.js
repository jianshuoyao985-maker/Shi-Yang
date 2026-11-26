/* =========================================================
   食养知味 · Hash router
   Static-host friendly: every view is served from index.html and
   every navigation has a real browser-history entry.
   ========================================================= */

window.Router = (function () {
  "use strict";

  var routes = {
    home: { page: "Home", title: "meta.title", nav: "home" },
    explore: { page: "Explore", title: "explore.title", nav: "explore" },
    journey: { page: "Journey", title: "journey.title", nav: "explore" },
    map: { page: "JourneyMap", title: "map.title", nav: "map" },
    ingredients: { page: "Ingredients", title: "ingredients.title", nav: "map" },
    "solar-terms": { page: "SolarTerms", title: "solar.title", nav: "map" },
    "food-culture": { page: "FoodCulture", title: "culture.title", nav: "map" },
    challenge: { page: "Challenges", title: "challenge.title", nav: "map" },
    achievement: { page: "Achievement", title: "achievement.title", nav: "profile" },
    offline: { page: "Offline", title: "offline.title", nav: "offline" },
    profile: { page: "Profile", title: "profile.title", nav: "profile" }
  };

  var current = null;
  var initialized = false;
  var previousPage = null;

  function normalizePath(raw) {
    var value = String(raw || "").replace(/^#/, "");
    value = value.split("?")[0].replace(/^\/+|\/+$/g, "");
    if (!value) return "home";
    return value;
  }

  function pathOf(hash) {
    return normalizePath(hash || window.location.hash);
  }

  function href(path) {
    return "#/" + normalizePath(path);
  }

  /* Keep the journey sequential even when a visitor opens a deep link
     directly, while still allowing completed stations to be revisited. */
  function guard(path) {
    if (!window.Game || !Game.state) return null;
    var started = !!Game.state.startedAt;
    var missionIndex = {
      ingredients: 0,
      "solar-terms": 1,
      "food-culture": 2,
      challenge: 3
    };
    if (path === "map") return started ? null : "journey";
    if (Object.prototype.hasOwnProperty.call(missionIndex, path)) {
      if (!started) return "journey";
      var mission = Game.getMission(missionIndex[path]);
      if (mission && !mission.unlocked) return "map";
    }
    if (path === "achievement") {
      if (!started) return "journey";
      if (!Game.isJourneyComplete()) return "map";
    }
    return null;
  }

  function navigate(path, options) {
    options = options || {};
    var target = href(path);
    if (window.location.hash === target) {
      render();
      return;
    }
    if (options.replace) {
      window.history.replaceState(null, "", target);
      render();
    } else {
      window.location.hash = target;
    }
  }

  function notFoundHtml(message) {
    return (
      '<section class="page page--notfound"><div class="container">' +
      '<div class="not-found">' +
      '<div class="not-found__code">404</div>' +
      "<h1>" +
      UI.escape(I18n.t("common.notFoundTitle")) +
      "</h1>" +
      "<p>" +
      UI.escape(message || I18n.t("common.notFoundText")) +
      "</p>" +
      '<a class="btn btn--primary" href="#/map">' +
      UI.escape(I18n.t("common.backToMap")) +
      "</a>" +
      "</div></div></section>"
    );
  }

  function render(options) {
    options = options || {};
    var path = pathOf();
    var route = routes[path];

    if (!route) {
      current = { path: path, route: null, page: null };
      UI.closeModals();
      var view = document.getElementById("view");
      if (view) view.innerHTML = notFoundHtml();
      if (window.Header && Header.update) Header.update(null);
      if (window.BottomNav && BottomNav.update) BottomNav.update(null);
      UI.setTitle("common.notFoundTitle");
      return;
    }

    var redirect = guard(path);
    if (redirect && redirect !== path) {
      path = redirect;
      route = routes[path];
      try {
        window.history.replaceState(null, "", href(path));
      } catch (error) {
        window.location.hash = href(path);
      }
    }

    var page = window.Pages ? window.Pages[route.page] : null;
    if (!page || typeof page.render !== "function") {
      var missing = document.getElementById("view");
      if (missing) missing.innerHTML = notFoundHtml("Page module not available: " + route.page);
      console.error("Missing page module", route.page);
      return;
    }

    UI.closeModals();

    var html = "";
    try {
      html = page.render();
    } catch (error) {
      console.error("Page render failed", path, error);
      html = notFoundHtml("The page could not be rendered. Please return to the journey map.");
    }

    var target = document.getElementById("view");
    if (!target) return;
    target.innerHTML = html;
    target.classList.remove("view--enter");
    /* restart the entrance animation on each navigation */
    void target.offsetWidth;
    target.classList.add("view--enter");

    if (window.Header && Header.update) Header.update(route.nav);
    if (window.BottomNav && BottomNav.update) BottomNav.update(route.nav);
    UI.setTitle(route.title);

    if (typeof page.mount === "function") {
      try {
        page.mount();
      } catch (error) {
        console.error("Page mount failed", path, error);
        UI.toast("The page interaction could not start. Please reload.", "error");
      }
    }

    current = { path: path, route: route, page: page };
    if (!options.keepScroll) UI.scrollTop("auto");
    if (options.focus !== false) UI.focusView();
    previousPage = path;
  }

  function refresh(options) {
    options = options || {};
    var scrollX = window.scrollX;
    var scrollY = window.scrollY;
    render({ keepScroll: true, focus: false });
    if (options.keepScroll !== false) {
      window.scrollTo(scrollX, scrollY);
    }
  }

  function init() {
    if (initialized) return;
    initialized = true;
    var raw = window.location.hash;
    if (!raw || raw === "#" || raw === "#/") {
      window.history.replaceState(null, "", "#/home");
    }
    window.addEventListener("hashchange", function () {
      render();
    });
    render();
  }

  function currentPath() {
    return pathOf();
  }

  function currentPage() {
    return current ? current.page : null;
  }

  function previous() {
    return previousPage;
  }

  return {
    routes: routes,
    href: href,
    navigate: navigate,
    refresh: refresh,
    render: render,
    init: init,
    currentPath: currentPath,
    currentPage: currentPage,
    previous: previous,
    normalizePath: normalizePath
  };
})();
