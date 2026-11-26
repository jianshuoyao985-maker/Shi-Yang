import os, sys, json, time
sys.path.insert(0, os.path.dirname(__file__))
from cdp import CDP

BASE = "http://127.0.0.1:8123/"
b = CDP()
b.send("Network.enable")
b.send("Network.setCacheDisabled", {"cacheDisabled": True})
b.viewport(1280, 1000)
b.go(BASE + "?layout=" + str(int(time.time())) + "#/home")
time.sleep(0.7)

def q(expr):
    return b.eval(expr)

def wait(sec=0.35):
    time.sleep(sec)

q("Game.reset(); Game.setLang('zh'); Game.startJourney(); true")
# Complete all content through the same public game methods used by the UI.
q("""(() => {
  AppData.ingredients.forEach(function (item, index) {
    Game.recordIngredientView(item.id);
    Game.answerIngredient(item.id, true);
    if (index === 0) Game.toggleFavorite(item.id);
  });
  ['spring','summer','autumn','winter'].forEach(function (id) { Game.markSolarRead(id); Game.markSolarPair(id); });
  ['homology','everyday','seasonal'].forEach(function (id) { Game.markCultureRead(id); });
  ['homology-meaning','regional-difference','winter-solstice','health-claims'].forEach(function (id) { Game.answerCultureQuiz(id, true); });
  Sorting.items.forEach(function (item) { Game.placeSorting(item.id, item.category); });
  Game.createDish({season:'winter', ingredients:['jujube','ginger','goji','yam'], method:'soup'});
  Game.answerIdentify('goji');
  AppData.challenges.matching.pairs.forEach(function (pair) { Game.answerChallengeMatch(pair.id, pair.id); });
  Game.answerScenario(false);
  Game.holdBanquet({season:'winter', ingredient:'jujube', principle:'seasonal'});
  document.querySelectorAll('.toast-stack .toast').forEach(function (n) { n.remove(); });
  return Game.summary();
})()""")
wait(0.5)

# 390 mobile visual checks for the two recently changed layouts.
b.viewport(390, 844, mobile=True)
for route, path in [("achievement", "qa/mobile-achievement-final.png"), ("profile", "qa/mobile-profile-final.png")]:
    q("Router.navigate(%s)" % json.dumps(route))
    wait(0.55)
    q("document.querySelectorAll('.toast-stack .toast').forEach(function(n){n.remove()}); true")
    b.shot(path)
    print(route, q("({route:location.hash, jump:document.querySelector('.jump-panel') ? Math.round(document.querySelector('.jump-panel').getBoundingClientRect().width) : null, detail:document.querySelector('.achievement-detail') ? Math.round(document.querySelector('.achievement-detail').getBoundingClientRect().width) : null, overflow:document.documentElement.scrollWidth-window.innerWidth})"))

# Responsive sweep across every route.
routes = ["home", "explore", "journey", "map", "ingredients", "solar-terms", "food-culture", "challenge", "achievement", "offline", "profile"]
widths = [(320, 700), (360, 780), (390, 844), (768, 900), (1024, 900), (1280, 1000)]
issues = []
for width, height in widths:
    b.viewport(width, height, mobile=width < 768)
    for route in routes:
        q("Router.navigate(%s)" % json.dumps(route))
        wait(0.12)
        info = q("""(() => {
          const bad = Array.from(document.querySelectorAll('.btn, .tab-bar__link, .primary-nav__link, .station-card')).filter(function (n) {
            const r = n.getBoundingClientRect();
            return r.width > 0 && r.height > 0 && (r.right > window.innerWidth + 1 || r.left < -1 || (n.classList.contains('btn') && r.height > 72));
          }).map(function(n){ return (n.className || n.tagName) + ':' + Math.round(n.getBoundingClientRect().width) + 'x' + Math.round(n.getBoundingClientRect().height); });
          return {overflow: document.documentElement.scrollWidth - window.innerWidth, bad: bad.slice(0, 6)};
        })()""")
        if info["overflow"] > 1 or info["bad"]:
            issues.append({"width": width, "route": route, **info})
    if width == 320:
        q("Router.navigate('home')"); wait(0.3)
        b.shot("qa/mobile-320-home.png")
    if width == 768:
        q("Router.navigate('map')"); wait(0.3)
        b.shot("qa/tablet-768-map.png")

print("LAYOUT_ISSUES", json.dumps(issues, ensure_ascii=False))
print("CONSOLE", json.dumps(b.console, ensure_ascii=False))
print("EXCEPTIONS", json.dumps(b.exceptions, ensure_ascii=False))

# Corrupt stored data should fall back to defaults instead of crashing.
# Stop the pagehide autosave so the deliberately broken value survives the reload.
q("Game.save = function () {}; Store.saveState = function () {}; localStorage.setItem('shiyang-zhiyi.state.v1', '{broken json'); localStorage.setItem('shiyang-zhiyi.lang.v1', 'fr'); true")
b.go(BASE + "?corrupt=" + str(int(time.time())) + "#/home")
time.sleep(0.8)
print("CORRUPT_RECOVERY", q("({route:location.hash, title:document.title, lang:document.documentElement.lang, score:Game.summary().score, hasState:!!Game.state.progress})"))
print("CONSOLE_AFTER_CORRUPT", json.dumps(b.console, ensure_ascii=False))
print("EXCEPTIONS_AFTER_CORRUPT", json.dumps(b.exceptions, ensure_ascii=False))
