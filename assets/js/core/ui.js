/* =========================================================
   食养知味 · Shared UI helpers
   Toasts, accessible dialogs and feedback for game events.
   ========================================================= */

window.UI = (function () {
  "use strict";

  var modalStack = [];
  var toastCount = 0;
  var previousFocus = null;

  function escapeHtml(value) {
    return String(value === null || value === undefined ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttr(value) {
    return escapeHtml(value).replace(/`/g, "&#96;");
  }

  function icon(name) {
    if (window.Art && Art.icon) return Art.icon(name);
    return "";
  }

  function toast(message, type) {
    var root = document.getElementById("toast-root");
    if (!root || !message) return;
    while (root.children.length >= 3) {
      root.removeChild(root.firstElementChild);
    }
    var node = document.createElement("div");
    node.className = "toast" + (type ? " toast--" + type : "");
    node.setAttribute("role", "status");
    node.innerHTML =
      (type === "gold" ? icon("star") : type === "error" ? icon("info") : icon("check")) +
      "<span>" +
      escapeHtml(message) +
      "</span>";
    root.appendChild(node);
    toastCount += 1;
    var mine = toastCount;
    window.setTimeout(function () {
      if (!node.parentNode) return;
      node.classList.add("is-leaving");
      window.setTimeout(function () {
        if (node.parentNode) node.parentNode.removeChild(node);
      }, 220);
    }, 3200 + Math.min(mine, 2) * 180);
  }

  function updateBodyLock() {
    if (modalStack.length) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }

  function focusables(panel) {
    return Array.prototype.slice
      .call(
        panel.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      )
      .filter(function (node) {
        return node.offsetParent !== null;
      });
  }

  function closeModal(instance) {
    if (!instance || instance.closed) return;
    instance.closed = true;
    if (instance.layer && instance.layer.parentNode) instance.layer.parentNode.removeChild(instance.layer);
    modalStack = modalStack.filter(function (item) {
      return item !== instance;
    });
    updateBodyLock();
    if (instance.onClose) {
      try {
        instance.onClose(instance);
      } catch (error) {
        console.error("Modal close handler failed", error);
      }
    }
    var focusTarget = instance.returnFocus || previousFocus;
    if (focusTarget && typeof focusTarget.focus === "function" && document.contains(focusTarget)) {
      try {
        focusTarget.focus({ preventScroll: true });
      } catch (error) {
        focusTarget.focus();
      }
    }
  }

  function closeTop() {
    if (modalStack.length) closeModal(modalStack[modalStack.length - 1]);
  }

  function closeModals() {
    modalStack.slice().forEach(closeModal);
  }

  function openModal(contentHtml, options) {
    options = options || {};
    var root = document.getElementById("modal-root");
    if (!root) return null;
    previousFocus = document.activeElement;

    var layer = document.createElement("div");
    layer.className = "modal-layer";
    layer.setAttribute("role", "presentation");

    var panel = document.createElement("div");
    panel.className =
      "modal-panel" +
      (options.wide ? " modal-panel--wide" : "") +
      (options.compact ? " modal-panel--compact" : "") +
      (options.className ? " " + options.className : "");
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-label", options.label || "Dialog");

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "modal-close";
    closeBtn.setAttribute("aria-label", I18n.t("a11y.closeModal"));
    closeBtn.innerHTML = icon("close");

    var body = document.createElement("div");
    body.className = "modal-body";
    body.innerHTML = contentHtml || "";

    panel.appendChild(closeBtn);
    panel.appendChild(body);
    layer.appendChild(panel);
    root.appendChild(layer);
    updateBodyLock();

    var instance = {
      layer: layer,
      panel: panel,
      body: body,
      closeBtn: closeBtn,
      closed: false,
      onClose: options.onClose || null,
      returnFocus: options.returnFocus || previousFocus
    };
    layer.addEventListener("click", function (event) {
      if (event.target === layer && options.dismissible !== false) closeModal(instance);
    });
    closeBtn.addEventListener("click", function () {
      closeModal(instance);
    });
    layer.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && options.dismissible !== false) {
        event.preventDefault();
        closeModal(instance);
        return;
      }
      if (event.key !== "Tab") return;
      var items = focusables(panel);
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    modalStack.push(instance);
    window.setTimeout(function () {
      if (options.autoFocus === false) return;
      var items = focusables(panel);
      if (items.length) {
        var target =
          options.initialFocus === "panel"
            ? panel
            : items.filter(function (item) {
                return item !== closeBtn;
              })[0] || closeBtn;
        try {
          target.focus({ preventScroll: true });
        } catch (error) {
          target.focus();
        }
      }
    }, 30);

    return instance;
  }

  function confirmDialog(options) {
    options = options || {};
    return new Promise(function (resolve) {
      var instance = openModal(
        '<div class="confirm-body">' +
          '<div class="confirm-icon">' +
          icon(options.danger ? "reset" : "lock") +
          "</div>" +
          (options.step ? '<span class="confirm-step">' + escapeHtml(options.step) + "</span>" : "") +
          "<h2>" +
          escapeHtml(options.title || "") +
          "</h2>" +
          "<p>" +
          escapeHtml(options.text || "") +
          "</p>" +
          '<div class="confirm-actions">' +
          '<button type="button" class="btn btn--ghost" data-confirm-cancel>' +
          escapeHtml(options.cancelLabel || I18n.t("common.cancel")) +
          "</button>" +
          '<button type="button" class="btn ' +
          (options.danger ? "btn--red" : "btn--primary") +
          '" data-confirm-ok>' +
          escapeHtml(options.confirmLabel || I18n.t("common.confirm")) +
          "</button>" +
          "</div></div>",
        { compact: true, label: options.title || "Confirm", onClose: function () { resolve(false); } }
      );
      if (!instance) {
        resolve(false);
        return;
      }
      var settled = false;
      function settle(value) {
        if (settled) return;
        settled = true;
        instance.onClose = null;
        closeModal(instance);
        resolve(value);
      }
      instance.body.querySelector("[data-confirm-ok]").addEventListener("click", function () {
        settle(true);
      });
      instance.body.querySelector("[data-confirm-cancel]").addEventListener("click", function () {
        settle(false);
      });
      var cancelBtn = instance.body.querySelector("[data-confirm-cancel]");
      if (cancelBtn) {
        try {
          cancelBtn.focus({ preventScroll: true });
        } catch (error) {
          cancelBtn.focus();
        }
      }
    });
  }

  function badgeName(id) {
    var badge = ((window.AppData && AppData.badges) || []).filter(function (item) {
      return item.id === id;
    })[0];
    return badge ? I18n.pick(badge.name) : id;
  }

  function notifyGame(events) {
    if (!events) return;
    (events.completed || []).slice(0, 2).forEach(function (id) {
      var key = Scoring.MISSION_KEYS[id];
      if (!key) return;
      toast(I18n.t("toast.missionComplete", { name: I18n.t(key) }), "success");
    });
    (events.unlocked || []).slice(0, 2).forEach(function (id) {
      var key = Scoring.MISSION_KEYS[id];
      if (!key) return;
      window.setTimeout(function () {
        toast(I18n.t("toast.missionUnlocked", { name: I18n.t(key) }), "success");
      }, 280);
    });
    (events.badges || []).forEach(function (id) {
      window.setTimeout(function () {
        toast(I18n.t("toast.badgeEarned", { name: badgeName(id) }), "gold");
      }, 560);
    });
  }

  function scrollTop(behavior) {
    try {
      window.scrollTo({ top: 0, left: 0, behavior: behavior || "auto" });
    } catch (error) {
      window.scrollTo(0, 0);
    }
  }

  function focusView() {
    var view = document.getElementById("view");
    if (!view) return;
    try {
      view.focus({ preventScroll: true });
    } catch (error) {
      view.focus();
    }
  }

  function setTitle(key) {
    var title = key ? I18n.t(key) : "";
    var brand = I18n.getLang() === "en"
      ? "TASTE THE WISDOM"
      : "食养知味 TASTE THE WISDOM";
    if (!title) {
      document.title = I18n.getLang() === "en"
        ? "TASTE THE WISDOM · Chinese Food Culture Journey"
        : "食养知味 · TASTE THE WISDOM";
    } else if (title.indexOf("TASTE THE WISDOM") !== -1) {
      document.title = title;
    } else {
      document.title = title + " · " + brand;
    }
  }

  function statusClass(done, unlocked) {
    if (done) return "is-done";
    return unlocked ? "is-open" : "is-locked";
  }

  function progressDots(done, total) {
    var html = "";
    for (var i = 0; i < total; i += 1) {
      html += '<span class="progress-dot' + (i < done ? " is-done" : "") + '"></span>';
    }
    return html;
  }

  function emptyState(title, text, actionHtml) {
    return (
      '<div class="empty-state">' +
      '<div class="empty-state__art">' +
      (window.Art ? Art.sealMark() : "") +
      "</div><h2>" +
      escapeHtml(title) +
      "</h2><p>" +
      escapeHtml(text) +
      "</p>" +
      (actionHtml || "") +
      "</div>"
    );
  }

  function reveal(selector) {
    var nodes = Array.prototype.slice.call(document.querySelectorAll(selector || ".reveal"));
    if (!nodes.length) return;
    if (!("IntersectionObserver" in window)) {
      nodes.forEach(function (node) {
        node.classList.add("is-visible");
      });
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    nodes.forEach(function (node) {
      observer.observe(node);
    });
  }

  return {
    escape: escapeHtml,
    attr: escapeAttr,
    icon: icon,
    toast: toast,
    openModal: openModal,
    closeModal: closeModal,
    closeTop: closeTop,
    closeModals: closeModals,
    confirm: confirmDialog,
    notifyGame: notifyGame,
    badgeName: badgeName,
    scrollTop: scrollTop,
    focusView: focusView,
    setTitle: setTitle,
    statusClass: statusClass,
    progressDots: progressDots,
    emptyState: emptyState,
    reveal: reveal
  };
})();
