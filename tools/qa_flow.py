import os
import sys
import json
import time

sys.path.insert(0, os.path.dirname(__file__))
from cdp import CDP

BASE = "http://127.0.0.1:8123/"
checks = []


def check(name, condition, detail=""):
    checks.append((name, bool(condition), detail))
    print(("PASS " if condition else "FAIL ") + name + ((" :: " + str(detail)) if detail else ""))


def q(expression):
    return browser.eval(expression)


def click(selector):
    return browser.eval(
        "(() => { const node = document.querySelector(%s); if (!node) return 'MISSING'; node.click(); return 'OK'; })()"
        % json.dumps(selector)
    )


def wait(seconds=0.5):
    time.sleep(seconds)


def state():
    return q(
        """(() => ({
          route: location.hash,
          lang: document.documentElement.lang,
          title: document.title,
          overflow: document.documentElement.scrollWidth - window.innerWidth,
          h1: document.querySelector('h1') ? document.querySelector('h1').innerText : '',
          game: window.Game ? Game.summary() : null,
          badges: window.Game ? Game.state.badges.slice() : []
        }))()"""
    )


browser = CDP()
browser.send("Network.enable")
browser.send("Network.setCacheDisabled", {"cacheDisabled": True})
browser.viewport(1280, 1000)
browser.go(BASE + "?qa=flow-" + str(int(time.time())) + "#/home")
time.sleep(0.6)
q("Game.reset(); Game.setLang('zh'); location.hash = '#/home'; Router.render(); true")
wait(0.7)

# Guard: a deep link before starting must return to the introduction.
q("location.hash = '#/ingredients'")
wait(0.7)
check("deep-link guard before journey", state()["route"] == "#/journey", state())
q("Router.navigate('home')")
wait(0.5)

# Language switch on home.
check("home rendered", state()["route"] == "#/home" and "探索" in state()["h1"], state())
click('.lang-current')
wait(0.25)
click('[data-set-lang="en"]')
wait(0.6)
s = state()
check("English language switch", s["lang"].startswith("en") and "Explore" in s["h1"], s["h1"])
check("English persisted", q("localStorage.getItem('shiyang-zhiyi.lang.v1')") == "en")
browser.shot("qa/home-en-desktop.png")
for code in ["ru", "pt", "hi"]:
    click('.lang-current')
    wait(0.25)
    click('[data-set-lang="%s"]' % code)
    wait(0.45)
    s = state()
    check("%s language switch" % code, s["lang"].startswith(code), (s["lang"], s["h1"]))
click('.lang-current')
wait(0.25)
click('[data-set-lang="zh"]')
wait(0.5)
check("Chinese language switch back", state()["lang"].startswith("zh"), state()["lang"])

# Start exploring and choose the one open theme.
click('.home-actions a.btn')
wait(0.5)
check("explore route", state()["route"] == "#/explore")
browser.shot("qa/explore-desktop.png")
click('.theme-feature')
wait(0.5)
check("journey detail route", state()["route"] == "#/journey")
click('[data-player-role="archivist"]')
wait(0.3)
check("traveller role saved", q("Game.state.playerRole") == "archivist", q("Game.state.playerRole"))
check("three traveller roles shown", q("document.querySelectorAll('[data-player-role]').length") == 3)
browser.shot("qa/journey-desktop.png")
click('[data-start-journey]')
wait(0.6)
s = state()
check("map route", s["route"] == "#/map", s)
check("journey started timestamp saved", q("!!Game.state.startedAt"))
browser.shot("qa/map-initial-desktop.png")

# Enter ingredients.
click('a.station-card[href="#/ingredients"]')
wait(0.7)
check("ingredients route", state()["route"] == "#/ingredients")
browser.shot("qa/ingredients-desktop.png")

# Open one card, favourite it, answer correctly, close.
click('[data-open-ingredient="goji"]')
wait(0.5)
check("ingredient sheet opens", q("!!document.querySelector('.ingredient-sheet')"))
click('[data-toggle-favorite]')
wait(0.35)
check("favourite saved", q("Game.isFavorite('goji')"))
check("favourite button feedback", q("!!document.querySelector('[data-toggle-favorite].is-saved')") or q("document.querySelector('[data-toggle-favorite]').getAttribute('aria-pressed') === 'true'"))
browser.shot("qa/ingredient-sheet-desktop.png")
correct = q("AppData.ingredients.find(i => i.id === 'goji').quiz.correct")
click('[data-option="%s"]' % correct)
wait(0.9)
check("ingredient quiz correct saved", q("!!Game.state.progress.ingredientQuiz.goji && Game.state.progress.ingredientQuiz.goji.solved"))
# Wrong answer state on a different ingredient.
click('.modal-close')
wait(0.35)
click('[data-open-ingredient="jujube"]')
wait(0.4)
wrong = (q("AppData.ingredients.find(i => i.id === 'jujube').quiz.correct") + 1) % 3
click('[data-option="%s"]' % wrong)
wait(0.35)
check("wrong ingredient answer feedback", q("!!document.querySelector('.quiz-option.is-wrong')"))
check("wrong answer is not marked solved", q("!Game.state.progress.ingredientQuiz.jujube.solved"))
click('.modal-close')
wait(0.3)

# Solve four ingredients and close each sheet.
for item_id in ["goji", "jujube", "yam", "lotus"]:
    if not q("!!(Game.state.progress.ingredientQuiz['%s'] && Game.state.progress.ingredientQuiz['%s'].solved)" % (item_id, item_id)):
        click('[data-open-ingredient="%s"]' % item_id)
        wait(0.35)
        idx = q("AppData.ingredients.find(i => i.id === '%s').quiz.correct" % item_id)
        click('[data-option="%s"]' % idx)
        wait(0.7)
        click('.modal-close')
        wait(0.3)
# Hands-on sorting: one deliberate mistake, then all six baskets.
click('[data-sorting-item="goji"]')
click('[data-sorting-basket="root"]')
wait(0.35)
check("sorting wrong feedback", "不属于" in q("document.querySelector('[data-sorting-feedback]').innerText"))
for item_id, category_id in [
    ("goji", "fruit"), ("jujube", "fruit"), ("yam", "root"),
    ("ginger", "root"), ("lotus", "seed"), ("lily", "bulb")
]:
    click('[data-sorting-item="%s"]' % item_id)
    click('[data-sorting-basket="%s"]' % category_id)
    wait(0.18)
check("sorting game complete", q("Game.state.progress.sorting.completed"))
s = state()
check("ingredient mission complete", "ingredients" in [b for b in q("Scoring.missionStates(Game.state).filter(m=>m.completed).map(m=>m.id)")], s["game"])
check("ingredient completion banner", q("!!document.querySelector('.mission-complete-banner')"))
check("first badge earned", "ingredient-explorer" in s["badges"], s["badges"])
browser.shot("qa/ingredients-complete-desktop.png")

# Go to solar.
q("Router.navigate('solar-terms')")
wait(0.7)
check("solar route", state()["route"] == "#/solar-terms")
browser.shot("qa/solar-desktop.png")
for key in ["spring", "summer", "autumn", "winter"]:
    click('[data-season="%s"]' % key)
    wait(0.3)
check("four seasons read", q("Game.state.progress.solarRead.length") == 4)
for key in ["spring", "summer", "autumn", "winter"]:
    click('[data-match-season="%s"]' % key)
    wait(0.15)
    click('[data-match-story="%s"]' % key)
    wait(0.3)
s = state()
check("solar pairs solved", q("Game.state.progress.solarMatch.solvedPairs.length") == 4)
check("solar mission complete", "solar" in q("Scoring.missionStates(Game.state).filter(m=>m.completed).map(m=>m.id)"), s["game"])
check("solar badge earned", "solar-term-explorer" in s["badges"], s["badges"])
browser.shot("qa/solar-complete-desktop.png")

# Culture.
q("Router.navigate('food-culture')")
wait(0.7)
check("culture route", state()["route"] == "#/food-culture")
browser.shot("qa/culture-desktop.png")
for section_id in ["homology", "everyday", "seasonal"]:
    click('[data-culture-toggle="%s"]' % section_id)
    wait(0.35)
check("three culture sections read", q("Game.state.progress.cultureRead.length") == 3)
for quiz_id in ["homology-meaning", "regional-difference", "winter-solstice", "health-claims"]:
    idx = q("AppData.culture.quizzes.find(q => q.id === '%s').correct" % quiz_id)
    click('[data-culture-quiz="%s"] [data-culture-option="%s"]' % (quiz_id, idx))
    wait(0.45)
check("all culture quizzes solved", q("Object.values(Game.state.progress.cultureQuiz).filter(q=>q.solved).length") == 4, q("Game.state.progress.cultureQuiz"))
check("culture not complete before cooking", "culture" not in q("Scoring.missionStates(Game.state).filter(m=>m.completed).map(m=>m.id)"))

# Seasonal kitchen: choose winter, jujube + ginger, congee, then plate.
score_before_kitchen = q("Scoring.score(Game.state)")
click('[data-kitchen-season="winter"]')
wait(0.2)
for ingredient in ["jujube", "ginger", "goji", "yam"]:
    click('[data-kitchen-ingredient="%s"]' % ingredient)
    wait(0.12)
click('[data-kitchen-method="soup"]')
wait(0.18)
check("kitchen four ingredients selected", q("document.querySelectorAll('.kitchen-ingredient.is-selected').length") == 4)
for ingredient in ["jujube", "ginger", "goji", "yam"]:
    click('[data-kitchen-prep="%s"]' % ingredient)
    wait(0.1)
wait(0.2)
check("kitchen ingredients chopped", q("document.querySelectorAll('.kitchen-prep__item.is-chopped').length") == 4)
click('[data-kitchen-plate]')
wait(0.8)
check("kitchen keeps four ingredients", q("Game.state.progress.kitchen.dishes[0].ingredients.length") == 4)
check("dish created", q("Game.state.progress.kitchen.created"))
check("dish and mission add live points", q("Scoring.score(Game.state)") == score_before_kitchen + 30, q("Scoring.score(Game.state)"))
score_after_first_dish = q("Scoring.score(Game.state)")
check("kitchen result visible", q("!!document.querySelector('.kitchen-result')"))
s = state()
check("culture mission complete", "culture" in q("Scoring.missionStates(Game.state).filter(m=>m.completed).map(m=>m.id)"), s["game"])
check("culture preparation complete", len(s["badges"]) == 2, s["badges"])
browser.shot("qa/culture-complete-desktop.png")

# A second bowl is allowed, but must not add points twice.
click('[data-kitchen-reset]')
wait(0.25)
click('[data-kitchen-season="spring"]')
wait(0.18)
click('[data-kitchen-ingredient="yam"]')
wait(0.18)
click('[data-kitchen-ingredient="lily"]')
wait(0.18)
click('[data-kitchen-method="soup"]')
wait(0.18)
click('[data-kitchen-prep="yam"]')
click('[data-kitchen-prep="lily"]')
wait(0.25)
click('[data-kitchen-plate]')
wait(0.7)
check("second dish saved", q("Game.state.progress.kitchen.dishes.length") == 2, q("Game.state.progress.kitchen.dishes"))
check("repeat cooking adds no points", q("Scoring.score(Game.state)") == score_after_first_dish, q("Scoring.score(Game.state)"))

# Challenge.
q("Router.navigate('challenge')")
wait(0.7)
check("challenge route", state()["route"] == "#/challenge")
browser.shot("qa/challenge-desktop.png")
click('[data-identify="goji"]')
wait(0.4)
check("identify correct", q("Game.state.progress.challenge.identify.solved"))
for concept in ["solar", "homology", "regional"]:
    click('[data-ch-concept="%s"]' % concept)
    wait(0.16)
    click('[data-ch-meaning="%s"]' % concept)
    wait(0.3)
check("challenge three pairs", q("Game.state.progress.challenge.matching.solved"))
click('[data-scenario="false"]')
wait(0.6)
check("challenge interactions solved", q("Game.state.progress.challenge.scenario.solved"))
click('[data-banquet-season="spring"]')
click('[data-banquet-ingredient="yam"]')
click('[data-banquet-principle="seasonal"]')
wait(0.25)
click('[data-banquet-hold]')
wait(0.8)
s = state()
check("four-season banquet held", q("Game.state.progress.banquet.held"))
check("challenge complete", q("Game.state.progress.challenge.scenario.solved") and q("!!Game.state.completedAt"), s["game"])
check("all three badges", len(s["badges"]) == 3, s["badges"])
check("score is live and positive", s["game"]["score"] > 0, s["game"])
browser.shot("qa/challenge-complete-desktop.png")

# Achievement.
click('.challenge-complete a[href="#/achievement"]')
wait(0.8)
check("achievement route", state()["route"] == "#/achievement")
check("result card exists", q("!!document.querySelector('#result-card')"))
check("achievement traveller role", q("document.querySelector('.result-card__role').innerText") == "四时记事官")
check("achievement passport four relics", q("document.querySelectorAll('.passport .relic.is-earned').length") == 4)
check("achievement dish list", q("document.querySelectorAll('.result-dish-list .result-dish').length") == 2)
stats = q("Scoring.summary(Game.state)")
check("result numbers dynamic", q("document.querySelector('#result-card').innerText.includes('%s')" % stats["score"]), stats)
browser.shot("qa/achievement-desktop.png")

# Offline.
click('a[href="#/offline"]')
wait(0.7)
check("offline route", state()["route"] == "#/offline")
check("offline sample label", "示例" in q("document.querySelector('.page--offline').innerText"))
check("offline allergen note", "过敏" in q("document.querySelector('.page--offline').innerText"))
check("no fake booking button", q("!document.querySelector('.page--offline [href*=\"book\"], .page--offline [data-book]')"))
click('[data-shop-toggle]')
wait(0.3)
check("take-home bag saved", q("Game.state.shopBag.length") == 1, q("Game.state.shopBag"))
click('[data-shop-checkout]')
wait(0.3)
check("take-home slip opens", q("!!document.querySelector('.shop-order')"))
click('.modal-close')
wait(0.25)
click('[data-open-hotline]')
wait(0.3)
click('[data-hotline-start]')
wait(0.3)
check("hotline call connected", q("!!document.querySelector('.hotline-live')"))
click('[data-hotline-prompt]')
wait(0.9)
check("hotline gives local culture answer", "目录" in q("document.querySelector('.hotline-thread').innerText"))
click('.modal-close')
wait(0.25)
browser.shot("qa/offline-desktop.png")

# Profile.
q("Router.navigate('profile')")
wait(0.7)
check("profile route", state()["route"] == "#/profile")
check("profile favourite visible", q("!!document.querySelector('.collection-item')"))
check("profile badge count", q("document.querySelectorAll('.profile-badge.is-earned').length") == 3)
browser.shot("qa/profile-desktop.png")

# Persistence reload.
q("Game.save(); true")
browser.go(BASE + "#/profile")
s = state()
check("reload keeps progress", q("Scoring.completedMissionCount(Game.state)") == 4, s["game"])
check("reload keeps badges", len(s["badges"]) == 3)
check("reload keeps dishes", q("Game.state.progress.kitchen.dishes.length") == 2)
check("reload keeps favourites", q("Game.state.progress.favorites.includes('goji')"))
check("reload keeps language", s["lang"].startswith("zh"))

# Reset confirmation, first cancel.
click('[data-reset-profile]')
wait(0.35)
check("reset opens confirm", q("!!document.querySelector('.confirm-body')"))
click('.confirm-actions .btn:not(.btn--red)')
wait(0.3)
check("reset cancel keeps data", q("!!Game.state.startedAt"))
click('[data-reset-profile]')
wait(0.3)
click('.confirm-actions .btn--red')
wait(0.6)
check("reset clears progress", q("!Game.state.startedAt && Game.state.progress.favorites.length === 0"))
check("reset returns home", state()["route"] == "#/home")

# Mobile layout spot checks.
browser.viewport(390, 844, mobile=True)
browser.go(BASE + "#/home")
wait(0.6)
check("mobile no horizontal overflow home", state()["overflow"] <= 1, state()["overflow"])
check("mobile tab bar visible", q("getComputedStyle(document.querySelector('.tab-bar')).display !== 'none'"))
browser.shot("qa/home-mobile.png")
q("Router.navigate('explore')")
wait(0.5)
check("mobile no overflow explore", state()["overflow"] <= 1, state()["overflow"])
browser.shot("qa/explore-mobile.png")

print("\nSUMMARY", sum(1 for _, ok, _ in checks if ok), "/", len(checks))
print("CONSOLE", browser.console)
print("EXCEPTIONS", browser.exceptions)
with open("qa/flow-checks.json", "w", encoding="utf-8") as handle:
    json.dump(
        {
            "checks": [{"name": n, "ok": ok, "detail": str(d)} for n, ok, d in checks],
            "console": browser.console,
            "exceptions": browser.exceptions,
        },
        handle,
        ensure_ascii=False,
        indent=2,
    )
