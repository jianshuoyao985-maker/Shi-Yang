/* =========================================================
   食养知味 · Five-language runtime
   Chinese and English live in translations.js. Russian, Portuguese
   and Hindi are loaded as local language packs and fall back to
   English for any missing interface key.
   ========================================================= */

window.I18n = (function () {
  "use strict";

  var SUPPORTED = ["zh", "en", "ru", "pt", "hi"];
  var FALLBACK = "en";
  var lang = "zh";
  var listeners = [];

  function languages() {
    return (window.AppData && AppData.languages) || [];
  }

  function meta(code) {
    var list = languages();
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].code === code) return list[i];
    }
    return null;
  }

  function normalize(code) {
    return SUPPORTED.indexOf(code) !== -1 ? code : "zh";
  }

  function isSupported(code) {
    return SUPPORTED.indexOf(code) !== -1;
  }

  function pack(code) {
    return (window.AppData && AppData.langPacks && AppData.langPacks[code]) || null;
  }

  function deepLookup(source, key) {
    if (!source) return undefined;
    return key.split(".").reduce(function (node, part) {
      if (node && typeof node === "object" && Object.prototype.hasOwnProperty.call(node, part)) {
        return node[part];
      }
      return undefined;
    }, source);
  }

  function lookup(code, key) {
    var all = (window.AppData && window.AppData.translations) || {};
    /* Runtime overrides (lang-extra.js / round3-extra.js) live in the
       translations tree and must win over the larger base language pack. */
    var direct = deepLookup(all[code], key);
    if (direct !== undefined) return direct;
    var localPack = pack(code);
    if (localPack && localPack.ui) {
      var packValue = deepLookup(localPack.ui, key);
      if (packValue !== undefined) return packValue;
    }
    if (code !== FALLBACK) {
      var fallback = deepLookup(all[FALLBACK], key);
      if (fallback !== undefined) return fallback;
    }
    return deepLookup(all.zh, key);
  }

  function interpolate(text, vars) {
    if (!vars) return text;
    return String(text).replace(/\{(\w+)\}/g, function (match, name) {
      return Object.prototype.hasOwnProperty.call(vars, name) ? String(vars[name]) : match;
    });
  }

  function t(key, vars) {
    var value = lookup(lang, key);
    if (value === undefined) return key;
    if (typeof value === "object") return value;
    return interpolate(value, vars);
  }

  function pick(value) {
    if (value === null || value === undefined) return "";
    if (typeof value === "string" || typeof value === "number") return String(value);
    if (Array.isArray(value)) return value.join(" · ");
    if (typeof value === "object") {
      if (value[lang] !== undefined) return value[lang];
      if (lang === "zh" && value.zh !== undefined) return value.zh;
      if (value.en !== undefined) return value.en;
      if (value.zh !== undefined) return value.zh;
    }
    return "";
  }

  function setLang(next, options) {
    options = options || {};
    lang = normalize(next);
    var info = meta(lang);
    document.documentElement.lang = info ? info.locale : lang;
    document.documentElement.setAttribute("data-lang", lang);
    document.documentElement.setAttribute("dir", info ? info.dir : "ltr");
    if (!options.persist) {
      try {
        window.Store.saveLang(lang);
      } catch (error) {
        /* storage may be unavailable; the UI still switches */
      }
    }
    if (!options.silent) {
      listeners.slice().forEach(function (fn) {
        try {
          fn(lang);
        } catch (error) {
          console.error("Language listener failed", error);
        }
      });
    }
  }

  function onChange(fn) {
    if (typeof fn !== "function") return function () {};
    listeners.push(fn);
    return function () {
      listeners = listeners.filter(function (item) {
        return item !== fn;
      });
    };
  }

  function init() {
    var saved = "zh";
    try {
      saved = window.Store.loadLang();
    } catch (error) {
      saved = "zh";
    }
    setLang(saved, { silent: true, persist: true });
    return lang;
  }

  function locale() {
    var info = meta(lang);
    return info ? info.locale : "en-GB";
  }

  function formatDate(timestamp) {
    if (!timestamp) return "";
    try {
      return new Intl.DateTimeFormat(locale(), {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date(timestamp));
    } catch (error) {
      return new Date(timestamp).toLocaleString();
    }
  }

  function formatShortDate(timestamp) {
    if (!timestamp) return "";
    try {
      return new Intl.DateTimeFormat(locale(), {
        year: "numeric",
        month: "short",
        day: "numeric"
      }).format(new Date(timestamp));
    } catch (error) {
      return new Date(timestamp).toLocaleDateString();
    }
  }

  function formatDuration(ms) {
    if (!ms || ms < 0) ms = 0;
    var totalSeconds = Math.max(0, Math.round(ms / 1000));
    var minutes = Math.floor(totalSeconds / 60);
    var seconds = totalSeconds % 60;
    var hours = Math.floor(minutes / 60);
    if (hours > 0) return I18n.t("achievement.durationFormat", { m: hours * 60 + (minutes % 60), s: seconds });
    return I18n.t("achievement.durationFormat", { m: minutes, s: seconds });
  }

  function langLabel(code) {
    var info = meta(code);
    return info ? info.native : code;
  }

  window.I18n = {
    SUPPORTED: SUPPORTED,
    init: init,
    t: t,
    pick: pick,
    setLang: setLang,
    getLang: function () {
      return lang;
    },
    normalize: normalize,
    isSupported: isSupported,
    languages: languages,
    meta: meta,
    locale: locale,
    onChange: onChange,
    formatDate: formatDate,
    formatShortDate: formatShortDate,
    formatDuration: formatDuration,
    langLabel: langLabel
  };

  return window.I18n;
})();
