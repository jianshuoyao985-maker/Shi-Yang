/* =========================================================
   食养知味 · Mobile bottom navigation
   ========================================================= */

window.BottomNav = (function () {
  "use strict";

  var links = [
    { nav: "home", path: "home", label: "nav.home", icon: "home" },
    { nav: "explore", path: "explore", label: "nav.explore", icon: "explore" },
    { nav: "map", path: "map", label: "nav.map", icon: "map" },
    { nav: "offline", path: "offline", label: "nav.offline", icon: "tea" },
    { nav: "profile", path: "profile", label: "nav.profile", icon: "user" }
  ];

  function render() {
    var host = document.getElementById("tab-bar");
    if (!host) return;
    host.innerHTML =
      '<div class="tab-bar__inner">' +
      links
        .map(function (link) {
          return (
            '<a class="tab-bar__link" data-nav="' +
            link.nav +
            '" href="' +
            Router.href(link.path) +
            '">' +
            UI.icon(link.icon) +
            "<span>" +
            UI.escape(I18n.t(link.label)) +
            "</span></a>"
          );
        })
        .join("") +
      "</div>";
    var route = Router.routes[Router.currentPath()];
    update(route ? route.nav : "home");
  }

  function update(activeNav) {
    var host = document.getElementById("tab-bar");
    if (!host) return;
    Array.prototype.forEach.call(host.querySelectorAll("[data-nav]"), function (link) {
      var active = link.getAttribute("data-nav") === activeNav;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  }

  return {
    render: render,
    update: update
  };
})();
