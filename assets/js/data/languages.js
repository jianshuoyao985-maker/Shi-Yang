/* =========================================================
   食养知味 · Language registry
   Five BRICS founding-member languages are exposed in the
   interface. All interface strings are loaded from local files;
   no network translation service is used.
   ========================================================= */

window.AppData = window.AppData || {};

AppData.languages = [
  {
    code: "zh",
    short: "中",
    native: "中文",
    english: "Chinese",
    country: "中国 · China",
    locale: "zh-CN",
    dir: "ltr"
  },
  {
    code: "en",
    short: "EN",
    native: "English",
    english: "English",
    country: "International",
    locale: "en-GB",
    dir: "ltr"
  },
  {
    code: "ru",
    short: "RU",
    native: "Русский",
    english: "Russian",
    country: "Россия · Russia",
    locale: "ru-RU",
    dir: "ltr"
  },
  {
    code: "pt",
    short: "PT",
    native: "Português",
    english: "Portuguese",
    country: "Brasil · Brazil",
    locale: "pt-BR",
    dir: "ltr"
  },
  {
    code: "hi",
    short: "हि",
    native: "हिन्दी",
    english: "Hindi",
    country: "भारत · India",
    locale: "hi-IN",
    dir: "ltr"
  }
];

AppData.languageByCode = {};
AppData.languages.forEach(function (language) {
  AppData.languageByCode[language.code] = language;
});

AppData.langPacks = AppData.langPacks || {};
