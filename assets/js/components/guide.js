/* =========================================================
   食养知味 · Xiao He, the guide
   A small reusable voice that threads through the journey.
   ========================================================= */

window.Guide = (function () {
  "use strict";

  function note(context, options) {
    const opts = options || {};
    const key = "guide." + context;
    const text = opts.text || I18n.t(key);
    const mood = opts.mood || "happy";
    const classes = ["guide-note"];
    if (opts.compact) classes.push("guide-note--compact");
    if (opts.className) classes.push(opts.className);
    const label = I18n.t("guide.label");
    return (
      '<aside class="' +
      classes.join(" ") +
      '" aria-label="' +
      UI.attr(label) +
      '">' +
      '<span class="guide-note__avatar">' +
      Art.guide(mood) +
      "</span>" +
      '<div class="guide-note__body">' +
      '<div class="guide-note__meta"><span class="guide-note__label">' +
      UI.escape(label) +
      '</span><span class="guide-note__role">' +
      UI.escape(I18n.t("guide.role")) +
      "</span></div>" +
      "<p>" +
      UI.escape(text) +
      "</p>" +
      '<button type="button" class="guide-note__call" data-open-hotline="true">' +
      UI.icon("phone") +
      "<span>" +
      UI.escape(I18n.t("guide.call")) +
      "</span></button>" +
      "</div></aside>"
    );
  }

  function avatar(mood) {
    return '<span class="guide-avatar">' + Art.guide(mood || "happy") + "</span>";
  }

  return { note: note, avatar: avatar };
})();
