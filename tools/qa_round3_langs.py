"""Third-round regression: five languages, desktop/mobile layouts, new activities."""

import json
import sys
import time

sys.path.insert(0, "tools")
from cdp import CDP

BASE = "http://127.0.0.1:8123/index.html?r3langs=1"
LANGS = {
    "zh": "zh-CN",
    "en": "en-GB",
    "ru": "ru-RU",
    "pt": "pt-BR",
    "hi": "hi-IN",
}
ROUTES = {
    "home": "#/home",
    "explore": "#/explore",
    "journey": "#/journey",
    "map": "#/map",
    "ingredients": "#/ingredients",
    "solar": "#/solar-terms",
    "culture": "#/food-culture",
    "challenge": "#/challenge",
    "achievement": "#/achievement",
    "offline": "#/offline",
    "profile": "#/profile",
}
FAILS = []
CHECKS = 0
PER_LANG = []


def check(ok, label, detail=None):
    global CHECKS
    CHECKS += 1
    if not ok:
        FAILS.append({"label": label, "detail": detail})
        print("FAIL", label, detail if detail is not None else "")


def q(script):
    return browser.eval(script)


def seed(lang):
    browser.go(BASE + "#/home")
    time.sleep(0.9)
    browser.eval(
        """(function(){Game.reset();Game.setLang('%s');Game.startJourney();"""
        """var p=Game.state.progress;"""
        """p.playerRole='envoy';"""
        """p.viewedIngredients=['goji','jujube','yam','lotus','lily','ginger'];"""
        """['goji','jujube','yam','lotus'].forEach(function(id){p.ingredientQuiz[id]={solved:true,attempts:1};});"""
        """p.favorites=['goji'];"""
        """p.sorting={placed:{goji:true,jujube:true,yam:true,ginger:true,lotus:true,lily:true},completed:true,attempts:6};"""
        """p.solarRead=['spring','summer','autumn','winter'];"""
        """p.solarMatch={solved:true,solvedPairs:['spring','summer','autumn','winter'],attempts:4};"""
        """p.cultureRead=['homology','everyday','seasonal'];"""
        """p.cultureQuiz={'homology-meaning':{solved:true,attempts:1},'regional-difference':{solved:true,attempts:1},'winter-solstice':{solved:true,attempts:1},'health-claims':{solved:true,attempts:1}};"""
        """p.challenge.identify={solved:true,attempts:1,firstTry:true};"""
        """p.challenge.matching={solved:true,solvedPairs:['solar','homology','regional'],attempts:3,firstTry:true};"""
        """p.challenge.scenario={solved:true,attempts:1,firstTry:true};"""
        """p.kitchen={created:false,attempts:0,dishes:[]};"""
        """p.banquet={held:true,attempts:1,selection:{season:'winter',ingredient:'jujube',principle:'seasonal'},at:Date.now()};"""
        """p.shopBag=['pantry'];"""
        """Game.createDish({season:'winter',ingredients:['jujube','ginger','goji','yam'],method:'soup'});"""
        """Game.sync();Game.save();return true;})()"""
        % lang
    )
    time.sleep(0.35)
    browser.eval("document.querySelectorAll('.toast').forEach(function(n){n.remove();});true")


def page_state():
    return q(
        """({route:location.hash,lang:Game.state.lang,docLang:document.documentElement.lang,"""
        """h1:document.querySelector('#view h1')?document.querySelector('#view h1').innerText:'',"""
        """body:document.body.innerText,iw:innerWidth,sw:document.documentElement.scrollWidth,"""
        """roles:document.querySelectorAll('[data-player-role]').length,"""
        """relics:document.querySelectorAll('.passport .relic.is-earned').length,"""
        """kitchen:!!document.querySelector('[data-kitchen]'),sortingGame:!!document.querySelector('.sorting-game'),sortBaskets:document.querySelectorAll('[data-sorting-basket]').length,"""
        """banquet:!!document.querySelector('.banquet-stage'),shop:document.querySelectorAll('.shop-card').length,"""
        """hotline:!!document.querySelector('[data-open-hotline]')})"""
    )


browser = CDP()
browser.send("Network.enable")
browser.send("Network.clearBrowserCache")
browser.send("Network.setCacheDisabled", {"cacheDisabled": True})

try:
    for width, height, mode, label in [
        (1280, 1000, False, "desktop"),
        (768, 1024, False, "tablet"),
        (390, 844, True, "mobile"),
        (320, 700, True, "small"),
    ]:
        browser.viewport(width, height, mode)
        for lang, locale in LANGS.items():
            print("SCENARIO", label, lang)
            seed(lang)
            for name, route in ROUTES.items():
                browser.eval("location.hash='%s';true" % route)
                time.sleep(0.42)
                data = page_state()
                tag = "%s/%s/%s" % (label, lang, name)
                check(data["route"] == route, "route " + tag, data["route"])
                check(data["lang"] == lang, "state lang " + tag, data["lang"])
                check(data["docLang"] == locale, "document locale " + tag, data["docLang"])
                check(len(data["h1"]) > 1, "heading " + tag, data["h1"])
                check("{" not in data["body"].replace("{{", ""), "no placeholders " + tag)
                check("undefined" not in data["body"] and "null" not in data["body"], "no nullish text " + tag)
                check(data["sw"] <= data["iw"] + 1, "no horizontal overflow " + tag, (data["iw"], data["sw"]))
                if name == "journey":
                    check(data["roles"] == 3, "three roles " + tag, data["roles"])
                if name == "map":
                    check(data["relics"] == 4, "four relics " + tag, data["relics"])
                if name == "ingredients":
                    check(data["sortingGame"], "sorting game " + tag, data["sortBaskets"])
                if name == "culture":
                    check(data["kitchen"], "kitchen " + tag)
                if name == "challenge":
                    check(data["banquet"], "banquet " + tag)
                if name == "offline":
                    check(data["shop"] == 3, "three shop items " + tag, data["shop"])
                    check(data["hotline"], "hotline entry " + tag)
                if name == "achievement":
                    check(data["relics"] == 4, "achievement passport " + tag, data["relics"])
            if lang in ("ru", "hi", "pt") and label == "desktop":
                browser.eval("location.hash='#/home';true")
                time.sleep(0.4)
                browser.eval("document.querySelector('.lang-current').click();true")
                time.sleep(0.25)
                options = q("document.querySelectorAll('.language-option').length")
                check(options == 5, "language modal options " + lang, options)
                browser.eval("document.querySelector('.modal-close').click();true")
            PER_LANG.append({"width": width, "lang": lang, "route": "#/home"})
    check(not browser.console, "console clean", browser.console[-3:])
    check(not browser.exceptions, "exceptions clean", browser.exceptions[-3:])
finally:
    out = {
        "checks": CHECKS,
        "fails": FAILS,
        "console": browser.console,
        "exceptions": browser.exceptions,
        "scenarios": PER_LANG,
    }
    with open("qa/r3-lang-results.json", "w", encoding="utf-8") as fh:
        json.dump(out, fh, ensure_ascii=False, indent=2)
    print("SUMMARY", CHECKS - len(FAILS), "/", CHECKS)
    print("FAILS", json.dumps(FAILS, ensure_ascii=False))
    print("CONSOLE", browser.console)
    print("EXCEPTIONS", browser.exceptions)
