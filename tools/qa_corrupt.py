import os, sys, json, time
sys.path.insert(0, os.path.dirname(__file__))
from cdp import CDP

BASE = "http://127.0.0.1:8123/"
b = CDP()
b.send("Network.enable")
b.send("Network.setCacheDisabled", {"cacheDisabled": True})
b.go(BASE + "?corrupt2=" + str(int(time.time())) + "#/home")
time.sleep(0.7)
b.eval("""(() => {
  Game.save = function () {};
  Store.saveState = function () {};
  window.addEventListener('pagehide', function (e) { e.stopImmediatePropagation(); }, true);
  localStorage.setItem('shiyang-zhiyi.state.v1', '{broken json');
  localStorage.setItem('shiyang-zhiyi.lang.v1', 'fr');
  return {state: localStorage.getItem('shiyang-zhiyi.state.v1'), lang: localStorage.getItem('shiyang-zhiyi.lang.v1')};
})()""")
b.go(BASE + "?corrupt2b=" + str(int(time.time())) + "#/home")
time.sleep(0.9)
print(b.eval("({route:location.hash, title:document.title, lang:document.documentElement.lang, score:Game.summary().score, started:!!Game.state.startedAt, badges:Game.state.badges.length, progress:!!Game.state.progress})"))
print("CONSOLE", json.dumps(b.console, ensure_ascii=False))
print("EXCEPTIONS", json.dumps(b.exceptions, ensure_ascii=False))
