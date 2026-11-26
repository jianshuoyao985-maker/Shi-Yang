/* =========================================================
   食养知味 · Xiao He culture hotline
   A call-like local Q&A interface. It never reaches the network:
   every answer comes from AppData.hotline in this repository.
   ========================================================= */

window.Hotline = (function () {
  "use strict";

  function pick(value) {
    return value && window.I18n ? I18n.pick(value) : "";
  }

  function label(key) {
    var labels = (AppData.hotline && AppData.hotline.labels) || {};
    return pick(labels[key]);
  }

  function topicQuestion(topic) {
    return pick(topic.question);
  }

  function answerFor(text) {
    var query = String(text || "").toLowerCase();
    var topics = (AppData.hotline && AppData.hotline.topics) || [];
    var best = null;
    topics.forEach(function (topic) {
      var score = 0;
      (topic.keywords || []).forEach(function (word) {
        if (query.indexOf(String(word).toLowerCase()) !== -1) score += 1;
      });
      if (score > 0 && (!best || score > best.score)) best = { topic: topic, score: score };
    });
    return best ? pick(best.topic.answer) : pick(AppData.hotline.labels.fallback);
  }

  function intro() {
    return (
      '<div class="hotline-intro" data-hotline-intro="true">' +
      '<div class="hotline-portrait">' + Art.guide("happy") + "</div>" +
      '<p class="eyebrow">' + UI.escape(label("subtitle")) + "</p>" +
      "<p>" + UI.escape(label("prompt")) + "</p>" +
      '<button type="button" class="btn btn--primary" data-hotline-start="true">' +
      UI.icon("phone") + UI.escape(label("call")) +
      "</button>" +
      '<p class="hotline-disclaimer">' + UI.icon("info") + UI.escape(label("disclaimer")) + "</p>" +
      "</div>"
    );
  }

  function suggestions() {
    return ((AppData.hotline && AppData.hotline.topics) || [])
      .slice(0, 4)
      .map(function (topic) {
        return (
          '<button type="button" class="hotline-chip" data-hotline-prompt="' +
          UI.attr(topicQuestion(topic)) +
          '">' + UI.escape(topicQuestion(topic)) + "</button>"
        );
      })
      .join("");
  }

  function chat() {
    return (
      '<div class="hotline-call" data-hotline-call="true">' +
      '<div class="hotline-top"><span class="hotline-live"><i></i>' +
      UI.escape(label("connected")) +
      '</span><span class="hotline-time">00:00</span></div>' +
      '<div class="hotline-thread" data-hotline-thread="true" aria-live="polite">' +
      '<div class="hotline-message hotline-message--xiaohe"><span class="hotline-message__who">' +
      UI.escape(I18n.t("guide.name")) +
      "</span><p>" +
      UI.escape(pick(AppData.hotline.labels.prompt)) +
      "</p></div></div>" +
      '<div class="hotline-suggestions">' + suggestions() + "</div>" +
      '<form class="hotline-form" data-hotline-form="true">' +
      '<label class="sr-only" for="hotline-input">' + UI.escape(label("placeholder")) + "</label>" +
      '<input id="hotline-input" type="text" autocomplete="off" data-hotline-input="true" placeholder="' +
      UI.attr(label("placeholder")) + '">' +
      '<button type="submit" class="btn btn--primary btn--small">' +
      UI.escape(label("send")) + "</button></form>" +
      '<p class="hotline-disclaimer">' + UI.icon("info") + UI.escape(label("disclaimer")) + "</p>" +
      "</div>"
    );
  }

  function addMessage(thread, role, text) {
    if (!thread) return;
    var node = document.createElement("div");
    node.className = "hotline-message hotline-message--" + role;
    var who =
      role === "visitor"
        ? Player.roleName(Player.currentRole(Game.state))
        : I18n.t("guide.name");
    node.innerHTML =
      '<span class="hotline-message__who">' +
      UI.escape(who) +
      "</span><p>" + UI.escape(text) + "</p>";
    thread.appendChild(node);
    thread.scrollTop = thread.scrollHeight;
  }

  function ask(thread, input, text) {
    var value = String(text || "").trim();
    if (!value) return;
    addMessage(thread, "visitor", value);
    if (input) input.value = "";
    var thinking = document.createElement("div");
    thinking.className = "hotline-message hotline-message--xiaohe is-thinking";
    thinking.innerHTML = "<p>· · ·</p>";
    thread.appendChild(thinking);
    thread.scrollTop = thread.scrollHeight;
    window.setTimeout(function () {
      if (!document.body.contains(thinking)) return;
      thinking.className = "hotline-message hotline-message--xiaohe";
      thinking.innerHTML =
        '<span class="hotline-message__who">' +
        UI.escape(I18n.t("guide.name")) +
        "</span><p>" +
        UI.escape(answerFor(value)) +
        "</p>";
      thread.scrollTop = thread.scrollHeight;
    }, 420);
  }

  function open() {
    var modal = UI.openModal(
      '<div class="hotline">' +
        '<div class="hotline-head"><div><p class="eyebrow">' +
        UI.escape(label("subtitle")) +
        "</p><h1>" +
        UI.escape(label("title")) +
        "</h1></div><span class=\"hotline-seal\">禾</span></div>" +
        '<div data-hotline-body="true">' + intro() + "</div>" +
        "</div>",
      { wide: true, label: label("title"), className: "hotline-modal" }
    );
    var body = modal.body.querySelector("[data-hotline-body]");
    body.addEventListener("click", function (event) {
      if (event.target.closest("[data-hotline-start]")) {
        body.innerHTML = chat();
        return;
      }
      var prompt = event.target.closest("[data-hotline-prompt]");
      if (prompt) {
        var thread = body.querySelector("[data-hotline-thread]");
        var input = body.querySelector("[data-hotline-input]");
        ask(thread, input, prompt.getAttribute("data-hotline-prompt"));
      }
    });
    body.addEventListener("submit", function (event) {
      if (!event.target.closest("[data-hotline-form]")) return;
      event.preventDefault();
      var input = body.querySelector("[data-hotline-input]");
      var thread = body.querySelector("[data-hotline-thread]");
      ask(thread, input, input ? input.value : "");
    });
  }

  function init() {
    if (document.documentElement.dataset.hotlineBound === "true") return;
    document.documentElement.dataset.hotlineBound = "true";
    document.addEventListener("click", function (event) {
      var trigger = event.target.closest("[data-open-hotline]");
      if (!trigger) return;
      event.preventDefault();
      open();
    });
  }

  return {
    init: init,
    open: open,
    answerFor: answerFor
  };
})();
