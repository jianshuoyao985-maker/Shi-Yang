import sys, time, json
sys.path.insert(0, "tools")
from cdp import CDP

b = CDP()
b.send("Network.enable", {})
b.send("Network.setCacheDisabled", {"cacheDisabled": True})
b.viewport(390, 844, mobile=True)
b.go("http://127.0.0.1:8123/?qa=mobile-" + str(int(time.time())) + "#/home")
time.sleep(0.8)

seed = """(() => {
  Game.reset(); Game.setLang('zh'); Game.startJourney();
  ['goji','jujube','yam','lotus'].forEach(id => {
    Game.recordIngredientView(id); Game.answerIngredient(id, true);
  });
  Game.toggleFavorite('goji');
  ['spring','summer','autumn','winter'].forEach(k => Game.markSolarRead(k));
  ['spring','summer','autumn','winter'].forEach(k => Game.markSolarPair(k));
  AppData.culture.sections.forEach(s => Game.markCultureRead(s.id));
  AppData.culture.quizzes.forEach(qz => Game.answerCultureQuiz(qz.id, true));
  Sorting.items.forEach(it => Game.placeSorting(it.id, it.category));
  Game.createDish({season:'winter', ingredients:['jujube','ginger','goji','yam'], method:'soup'});
  Game.answerIdentify('goji');
  AppData.challenges.matching.pairs.forEach(p => Game.answerChallengeMatch(p.id, p.id));
  Game.answerScenario(false);
  Game.holdBanquet({season:'winter', ingredient:'jujube', principle:'seasonal'});
  Game.save();
  return Scoring.summary(Game.state);
})()"""
print("SEED", json.dumps(b.eval(seed), ensure_ascii=False))

routes = ["home","explore","journey","map","ingredients","solar-terms","food-culture","challenge","achievement","offline","profile"]
for route in routes:
    b.eval("Router.navigate('%s')" % route)
    time.sleep(0.6)
    b.eval("document.querySelectorAll('.toast').forEach(n=>n.remove())")
    info = b.eval("""(() => {
      const de = document.documentElement;
      const btns = [...document.querySelectorAll('.page .btn')].map(n => {
        const r = n.getBoundingClientRect();
        return {t:n.innerText.slice(0,18), w:Math.round(r.width), h:Math.round(r.height)};
      }).filter(x => x.h > 66);
      return {route: location.hash, overflow: de.scrollWidth - innerWidth,
        tabbar: getComputedStyle(document.querySelector('.tab-bar')).display,
        title: document.querySelector('h1') ? document.querySelector('h1').innerText : '',
        tallButtons: btns};
    })()""")
    print(route, json.dumps(info, ensure_ascii=False))
    b.shot("qa/mobile-%s.png" % route, full_page=False)

# Ingredient sheet at mobile.
b.eval("Router.navigate('ingredients')"); time.sleep(0.5)
b.eval("document.querySelectorAll('.toast').forEach(n=>n.remove())")
b.eval("document.querySelector('.ingredient-card').click()"); time.sleep(0.5)
b.eval("document.querySelectorAll('.toast').forEach(n=>n.remove())")
print("sheet", json.dumps(b.eval("""(() => {
  const p = document.querySelector('.modal-panel');
  const r = p ? p.getBoundingClientRect() : null;
  return {open: !!p, w: r ? Math.round(r.width) : 0, h: r ? Math.round(r.height) : 0,
    overflow: document.documentElement.scrollWidth - innerWidth};
})()"""), ensure_ascii=False))
b.shot("qa/mobile-ingredient-sheet.png", full_page=False)
print("CONSOLE", b.console)
print("EXCEPTIONS", b.exceptions)
