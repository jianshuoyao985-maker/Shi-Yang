/* =========================================================
   食养知味 · Progress bar component
   ========================================================= */

window.ProgressBar = (function () {
  "use strict";

  function render(options) {
    options = options || {};
    var value = Math.max(0, Number(options.value) || 0);
    var max = Math.max(1, Number(options.max) || 1);
    var percent = Math.min(100, Math.round((value / max) * 100));
    return (
      '<div class="progress-meter' +
      (options.className ? " " + options.className : "") +
      '" role="progressbar" aria-valuemin="0" aria-valuemax="' +
      max +
      '" aria-valuenow="' +
      value +
      '" aria-label="' +
      UI.attr(options.label || I18n.t("a11y.progress")) +
      '">' +
      (options.caption
        ? '<div class="progress-meter__caption"><span>' +
          UI.escape(options.caption) +
          "</span><strong>" +
          percent +
          '%</strong></div>'
        : "") +
      '<div class="progress-meter__track"><span class="progress-meter__fill" style="width:' +
      percent +
      '%"></span></div>' +
      (options.note ? '<p class="progress-meter__note">' + UI.escape(options.note) + "</p>" : "") +
      "</div>"
    );
  }

  return { render: render };
})();
