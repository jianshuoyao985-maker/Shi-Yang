"""Audit all interface keys and core culture data in the five languages."""

import json
import os
import re
import sys
import time

sys.path.insert(0, os.path.dirname(__file__))
from cdp import CDP

root = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
used = set()
guide_contexts = set()
for dirpath, _, files in os.walk(os.path.join(root, "assets", "js")):
    for name in files:
        if not name.endswith(".js"):
            continue
        text = open(os.path.join(dirpath, name), encoding="utf-8").read()
        used.update(re.findall(r'I18n\.t\(\s*["\']([^"\']+)["\']', text))
        guide_contexts.update(re.findall(r'Guide\.note\(\s*["\']([^"\']+)["\']', text))
for context in guide_contexts:
    used.add("guide." + context)
used.update(
    [
        "kitchen.springNote",
        "kitchen.summerNote",
        "kitchen.autumnNote",
        "kitchen.winterNote",
        "kitchen.noteOne",
        "kitchen.noteTwo",
        "kitchen.noteThree",
        "kitchen.reactionOne",
        "kitchen.reactionTwo",
        "kitchen.reactionThree",
        "relic.ingredients",
        "relic.solar",
        "relic.culture",
        "relic.challenge",
        "banquet.principleSeasonalName",
        "banquet.principleSeasonalDesc",
        "banquet.principleRegionalName",
        "banquet.principleRegionalDesc",
        "banquet.principleContextName",
        "banquet.principleContextDesc",
    ]
)
used = sorted(k for k in used if not k.endswith("."))
print("used keys", len(used))

browser = CDP()
browser.send("Network.enable")
browser.send("Network.clearBrowserCache")
browser.send("Network.setCacheDisabled", {"cacheDisabled": True})
browser.go("http://127.0.0.1:8123/?i18n5=" + str(int(time.time())) + "#/home")
time.sleep(0.8)

expr = """(() => {
  const keys = %s;
  const langs = ['zh','en','ru','pt','hi'];
  const result = {missing: {}, placeholder: {}, nullish: {}, leaves: {}, missingLeaves: {}, content: {}};
  const vars = { n:1, done:1, seen:1, points:1, score:1, name:'x', date:'x', m:1, s:1,
    season:'season', ingredient:'ingredient', principle:'principle', dish:'dish', category:'category', hint:'hint' };
  function leaves(obj, prefix, out) {
    if (!obj || typeof obj !== 'object') return;
    Object.keys(obj).forEach(function (key) {
      const value = obj[key];
      const path = prefix ? prefix + '.' + key : key;
      if (value && typeof value === 'object') leaves(value, path, out);
      else out.push(path);
    });
  }
  const sets = {};
  langs.forEach(function (lang) {
    const values = [];
    leaves(AppData.translations[lang], '', values);
    if (AppData.langPacks[lang] && AppData.langPacks[lang].ui) leaves(AppData.langPacks[lang].ui, '', values);
    sets[lang] = Array.from(new Set(values));
    result.leaves[lang] = sets[lang].length;
    I18n.setLang(lang, {silent: true, persist: true});
    result.missing[lang] = [];
    result.placeholder[lang] = [];
    result.nullish[lang] = [];
    keys.forEach(function (key) {
      const value = I18n.t(key, vars);
      if (value === key) result.missing[lang].push(key);
      else if (/\\{[a-zA-Z]+\\}/.test(value)) result.placeholder[lang].push(key + '=' + value);
      else if (/undefined|null/.test(value)) result.nullish[lang].push(key + '=' + value);
    });
    if (ContentI18n && ContentI18n.apply) ContentI18n.apply(lang);
    const ing = AppData.ingredients[0];
    const season = AppData.solarTerms.seasons[0];
    const source = AppData.culture.sources && AppData.culture.sources[0];
    const badge = AppData.badges[0];
    result.content[lang] = {
      ingredient: ing.name,
      season: season.name,
      term: (season.terms || [])[0],
      source: source ? source.label : '',
      badge: badge ? badge.name : '',
      quiz: ing.quiz.prompt
    };
  });
  result.missingLeaves = {};
  const zhSet = new Set(sets.zh);
  langs.forEach(function (lang) {
    result.missingLeaves[lang] = sets[lang].filter(function (k) { return !zhSet.has(k); });
  });
  I18n.setLang('zh', {silent: true, persist: true});
  if (ContentI18n && ContentI18n.apply) ContentI18n.apply('zh');
  return result;
})()""" % json.dumps(used, ensure_ascii=False)

result = browser.eval(expr)
print(json.dumps(result, ensure_ascii=False, indent=2))
print("CONSOLE", json.dumps(browser.console, ensure_ascii=False))
print("EXCEPTIONS", json.dumps(browser.exceptions, ensure_ascii=False))
