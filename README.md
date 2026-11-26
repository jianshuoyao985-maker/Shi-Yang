# 食养知味 TASTE THE WISDOM

面向入境游客的中国传统食养文化游戏化自主探索平台 · A 端游客版。

游客可以选择自己的旅人身份，与小禾这位节气厨房 NPC 同行，从首页进入「寻味四时」旅程：在食材站完成采集分拣，在节气站读懂四季，在食养小灶里自由选择 2–4 味食材、切配备菜、选择做法，盛出一碗属于自己的节气食单，并与传统搭配产生「古谱回响」。四站完成后，用食单、节气、食材与食养原则开一席「四季宴」，收齐食味护照的四枚信物，生成探索成果。线下页还可加入示例好物取货单，并拨打本地文化热线向小禾提问。

界面提供 **中文、English、Русский、Português、हिन्दी** 五种语言，覆盖金砖国家主要语言。项目为纯静态原生网页，可直接用于比赛现场投屏、手机扫码体验和静态网站部署。

> English summary: A static, mobile-first cultural exploration experience about Chinese food, seasonal customs and traditional dietary wisdom. No framework, no build step, no backend, no third-party runtime dependency.

**在线体验（GitHub Pages）**：<https://jianshuoyao985-maker.github.io/Shi-Yang/>

> GitHub 仓库为控制体积未提交本地 `qa/` 测试截图；源码、测试脚本与文档均已提交，完整测试证据保留在本地项目。

---

## 1. 快速启动

项目不需要安装依赖，也不需要构建。请通过本地 HTTP 服务器打开，不要直接双击 `index.html`（部分浏览器会限制 `file://` 下的本地存储行为）。

在项目根目录执行：

```powershell
py -m http.server 8123 --bind 127.0.0.1
```

macOS / Linux 或已配置 `python3` 的环境：

```bash
python3 -m http.server 8123 --bind 127.0.0.1
```

然后打开：

```text
http://127.0.0.1:8123/
```

如果系统已把 Python 加入 PATH，也可以使用 `python -m http.server 8123 --bind 127.0.0.1`。不要直接双击 `index.html`，否则部分浏览器会限制本地存储行为。

本次开发机上 Python 未加入 PATH，真实路径为：

```powershell
$py = "C:\Users\Aurora\AppData\Local\Programs\Python\Python312\python.exe"
& $py -m http.server 8123 --bind 127.0.0.1
```

停止服务器：在运行服务器的终端按 `Ctrl+C`。

### 推荐体验路径

1. 首页点击「开始探索 / START EXPLORING」；右上角语言按钮可切换五种语言。
2. 主题选择页点击唯一开放主题「寻味四时」。
3. 阅读主题介绍，选择一位旅人身份（寻味行者 / 四时记事官 / 餐桌译使），点击「开始旅程」。
4. 在探索地图查看「食味护照」与四枚待钤印的信物，点击第一站「食材寻踪」。
5. 至少打开 4 种食材，各回答 1 道题；完成「采集分拣」：先点食材，再点果实/根茎/种子/鳞茎食篮，把 6 种食材归位。
6. 返回地图，进入「节气之谜」：读完 4 个季节，完成 4 组季节—故事配对。
7. 进入「食养智慧」：展开 3 个文化专题，完成 4 道文化题；再到「小禾的四季小灶」选择季节、2–4 味食材，逐一切配，选择煮粥/煨汤/代茶饮，点击「盛碗」生成自己的节气食单，并查看与古谱参考的呼应度。
8. 进入「文化挑战」：完成食材识别、知识匹配、情境判断，再用前面四站的成果开一席「四季宴」。
9. 查看「探索完成」成果页、角色、四信物、徽章、节气食单与探索成果卡。
10. 打开「线下体验」：加入示例好物取货单，拨打「小禾文化热线」问一个文化常识；再到「我的探索」查看角色、护照、收藏、徽章、宴席、食单和历史记录。

刷新页面后进度会保留。需要从头开始时，可在「我的探索」底部点击「重新开始探索」，二次确认后清空当前浏览器的探索数据。

---

## 2. 已实现范围

### 页面

| # | 页面 | 路由 | 状态 |
|---|---|---|---|
| 1 | 首页 Welcome | `#/home` | 完成 |
| 2 | 探索主题选择 Explore | `#/explore` | 完成 |
| 3 | 寻味四时主题介绍 Journey Detail | `#/journey` | 完成 |
| 4 | 探索地图 Journey Map | `#/map` | 完成 |
| 5 | 食材探索 Ingredient Discovery | `#/ingredients` | 完成 |
| 6 | 节气文化 Solar Terms | `#/solar-terms` | 完成 |
| 7 | 食养智慧 Food Culture | `#/food-culture` | 完成 |
| 8 | 文化挑战 Cultural Challenge | `#/challenge` | 完成 |
| 9 | 探索成果 Achievement | `#/achievement` | 完成 |
| 10 | 线下体验 Offline Experience | `#/offline` | 完成 |
| 11 | 我的探索 My Journey | `#/profile` | 完成 |

### 交互与机制

- 五语界面：中文、English、Русский、Português、हिन्दी；语言选择持久化，数据内容与界面文案同步切换；缺失 key 自动回退英文，不出现原始 key。
- 旅人身份：游客可选择寻味行者 / 四时记事官 / 餐桌译使，小禾改为 NPC 同行者，在 11 个页面提供提示、任务说明和完成回应。
- 食味护照：四站分别钤印食材谱、节气盘、食养笺、四季宴帖，地图、成果页和个人中心同步展示。
- Hash 路由、浏览器返回、刷新恢复、深链访问守卫。
- 四站顺序解锁：未完成任务不能提前进入。
- 食材详情弹窗、6 种食材、收藏/取消收藏、答题反馈与解析。
- 采集分拣互动：6 种食材按果实/根茎/种子/鳞茎分类，点食材再点食篮；错误有解释，完成显示已归位计数。
- 节气四季阅读、季节—节气—文化故事点击配对、冬至地域差异案例。
- 食养文化专题折叠阅读、药食同源概念辨析、4 道文化题。
- 四季食养小灶：选季节、2–4 味食材、逐一切配、选煮粥/煨汤/代茶饮；生成原创碗图、菜名、时令默契星级、文化说明与古谱回响；食单可保存、刷新恢复，重复创作不重复得分。
- 文化挑战四种互动：识别、配对、情境判断、四季宴；答错可重试。
- 积分按真实完成情况动态计算；重复进入或重复答题不会重复加分，满分 310。
- 三枚原创徽章按条件自动颁发并持久化。
- 成果页所有数字动态生成，包含旅人身份、四信物、探索成果卡、逐项积分明细、四季宴与「我的节气食单」。
- 线下体验为示例内容，明示无真实场馆/价格/预约；含过敏原提示；另有示例好物取货单（非支付）与本地文化热线。
- 「我的探索」展示角色、护照、进度、收藏、徽章、数据、宴席、食单和历史记录与重置。
- localStorage 读取失败、损坏 JSON、非法语言值时回退默认状态，不崩溃。
- 320 / 360 / 390 / 768 / 1024 / 1280 宽度、五种语言响应式检查通过，无横向溢出。

### 明确不包含（按任务书范围）

- 场馆管理后台、商家管理、真实预约、支付、注册登录、后端数据库。
- 需要 API 密钥的 AI 功能、真实合作场馆数据、真实活动价格/名额/开放时间。

---

## 3. 项目结构

```text
shiyang-zhiyi/
├─ index.html                     应用外壳，按顺序加载全部脚本
├─ assets/
│  ├─ css/
│  │  ├─ reset.css                 自写基础重置与可访问性基础
│  │  ├─ theme.css                 色板、字体、按钮、通用组件
│  │  ├─ style.css                 11 个页面与地图、徽章、弹窗样式
│  │  ├─ kitchen.css               小禾角色卡与四季小灶交互样式
│  │  ├─ round3.css                语言弹层、旅人身份、护照、分拣、宴席
│  │  ├─ round4.css                热线、取货单、切配与古谱回响
│  │  └─ responsive.css            手机 / 平板 / 桌面断点
│  ├─ icons/original/seal.svg      原创印章 favicon
│  ├─ images/original/             预留位，说明见目录内 README
│  └─ js/
│     ├─ data/
│     │  ├─ translations.js        中文、英文基础界面文案
│     │  ├─ languages.js           五语元数据与语言代码
│     │  ├─ lang-ru.js             俄语语言包与内容覆盖
│     │  ├─ lang-pt.js             葡萄牙语语言包与内容覆盖
│     │  ├─ lang-hi.js             印地语语言包与内容覆盖
│     │  ├─ lang-extra.js          三语徽章、厨房标签补充
│     │  ├─ ui-extra.js            第二轮新增界面文案
│     │  ├─ round3-extra.js        五语第三轮界面文案
│     │  ├─ ingredients.js         6 种食材与题目
│     │  ├─ solar-terms.js         四季、24 节气、配对与冬至案例
│     │  ├─ culture.js             3 个食养专题、4 道题、来源
│     │  ├─ kitchen.js             四季小灶、2–4 味搭配规则与菜名
│     │  ├─ heritage.js            四季古谱/传统搭配参考
│     │  ├─ sorting.js             采集分拣类别与食材归属
│     │  ├─ player.js              三种旅人身份与四信物
│     │  ├─ banquet.js             四季宴原则、校验与命名
│     │  ├─ shop.js                线下示例好物（无价格/支付）
│     │  ├─ hotline.js             本地文化问答主题与五语文案
│     │  ├─ challenges.js          文化挑战题目
│     │  ├─ experiences.js         3 个线下示例体验
│     │  └─ art.js                 全部原创内联 SVG 插画、小禾与图标
│     ├─ core/
│     │  ├─ storage.js             localStorage 读写、校验、回退
│     │  ├─ i18n.js                五语查询、回退、日期格式与语言切换
│     │  ├─ content-i18n.js        食材/节气/文化与徽章内容覆盖
│     │  ├─ scoring.js             任务完成条件、积分、等级、汇总
│     │  ├─ state.js               游戏状态与进度动作
│     │  ├─ ui.js                  弹窗、Toast、焦点陷阱、确认框
│     │  └─ router.js              Hash 路由与页面守卫
│     ├─ components/               header、tabbar、进度条、Guide、Hotline
│     ├─ pages/                    11 个页面模块
│     └─ app.js                    应用初始化入口
├─ docs/
│  ├─ ASSETS.md                    图片与素材来源清单
│  ├─ CULTURAL-SOURCES.md          文化知识来源清单
│  ├─ COPYRIGHT-CHECK.md           版权与依赖合规检查
│  ├─ DEVELOPMENT-LOG.md           开发阶段、关键决策与修复记录
│  └─ TEST-REPORT.md               实际测试记录
├─ qa/                             自动化测试截图与结果（本地保留；仓库未上传）
└─ tools/                          可复现的 Chrome CDP 测试脚本
```

所有资源使用相对路径，不依赖外部 CDN、字体、图片或接口。

---

## 4. 如何修改内容

### 4.1 修改食材数据

文件：`assets/js/data/ingredients.js`

每个食材对象包含：

```js
{
  id: "goji",
  num: "01",
  name: { zh: "枸杞", en: "Goji Berry" },
  botanical: "Lycium barbarum",
  short: { zh: "…", en: "…" },
  appearance: { zh: "…", en: "…" },
  origin: { zh: "…", en: "…" },
  culture: { zh: "…", en: "…" },
  knowledge: { zh: "…", en: "…" },
  quiz: {
    prompt: { zh: "…", en: "…" },
    options: [{ zh: "…", en: "…" }],
    correct: 0,
    explanation: { zh: "…", en: "…" }
  },
  source: { zh: "…", en: "…" },
  palette: { ... }
}
```

- 基础数据保持 `zh` 与 `en`；俄语、葡萄牙语、印地语内容在 `lang-ru.js`、`lang-pt.js`、`lang-hi.js` 的 `ingredients` 块维护，并由 `ContentI18n` 覆盖。
- 题目正确答案使用 0 起的索引。
- 内容只描述外观、产区、日常饮食文化，不写治疗、预防疾病等医疗结论。
- 如新增食材，请同时：
  1. 在 `assets/js/data/art.js` 的 `Art.ingredient` 中为新 `id` 增加插画分支；
  2. 在 `assets/js/data/sorting.js` 中补充分拣类别；
  3. 在三个语言包的 `ingredients` 中补充该食材；
  4. 检查 `assets/js/core/scoring.js` 的 `MAX_SCORE`（当前满分 310）和第一站徽章条件；
  5. 跑一遍相关测试。

### 4.2 修改四季小灶

文件：`assets/js/data/kitchen.js`

- `seasons` 定义四季名称、节气提示、季节说明和当季 affinity 食材；`methods` 定义煮粥、煨汤、代茶饮。
- 游客可选择 2–4 味食材，逐一切配后盛碗，不设唯一答案；当季 affinity 仅影响 1—3 星「时令默契」，不构成健康或营养评价。
- 代茶饮只允许枸杞、红枣、生姜；新增代茶饮食材时同步修改 `teaCompatible`。
- `assets/js/data/heritage.js` 保存四季传统搭配参考，只用于显示「古谱回响」，不声称复原古方或营养功效。
- 新增或调整搭配规则后，请检查 `Scoring` 的文化完成条件、成果页食单显示和个人中心历史。
- 小灶只做文化搭配练习，不提供个性化食疗处方，不宣称疗效。

### 4.3 增加或修改文化任务

- 食养文化专题/题目：`assets/js/data/culture.js`，题目通过 `questionKey`、`options[].key`、`explanationKey` 关联 `translations.js`。新增题目时需同步：
  - 在 `translations.js` 增加对应题目文案；
  - 检查 `assets/js/core/scoring.js` 的 `cultureComplete` 条件与 `MAX_SCORE`；
  - 检查成果页积分明细显示。
- 节气季节内容/配对：`assets/js/data/solar-terms.js`。
- 文化挑战题目：`assets/js/data/challenges.js`，注意 `identify.correct`、`matching.pairs`、`scenario.correct`。
- 任何新任务都必须在 `Scoring` 中定义完成条件，并由 `Game` 状态动作记录，不能只改界面。

### 4.4 修改多语言内容

- `assets/js/data/translations.js`：中文、英文基础界面文案。
- `assets/js/data/languages.js`：五种语言的 native name、locale 与顺序。
- `assets/js/data/lang-ru.js`、`lang-pt.js`、`lang-hi.js`：俄语、葡萄牙语、印地语界面与食材/节气/文化内容覆盖。
- `assets/js/data/lang-extra.js`：三种新增语言的徽章与小灶标签补充。
- `assets/js/data/round3-extra.js`：五种语言的第三轮新增界面文案。
- 读取统一通过 `I18n.t("key")`、`I18n.pick({zh,en,ru,pt,hi})`；不要在页面里硬编码某一种语言。
- 占位符使用 `{n}`、`{done}`、`{score}`、`{name}`、`{date}`、`{m}`、`{s}`、`{season}`、`{ingredient}`、`{principle}`、`{dish}` 等，修改时不要误删。
- 缺失 key 的查询顺序是：当前语言 → 英文 → 中文；可在浏览器控制台执行 `I18n.t("home.title")` 检查。
- 英文、俄语、葡萄牙语、印地语界面会保留少量中文品牌名、食材中文名作为文化层；主体、题目、按钮和反馈均为当前语言。

### 4.5 设计调整

- 颜色、间距、字体、按钮：`assets/css/theme.css`。
- 页面布局：`assets/css/style.css`。
- 小禾角色卡、四季小灶、备菜与食单：`assets/css/kitchen.css`。
- 语言弹层、旅人身份、食味护照、分拣与四季宴：`assets/css/round3.css`。
- 文化热线、取货单、切配细节与古谱回响：`assets/css/round4.css`。
- 响应式：`assets/css/responsive.css`。
- 原创插画、徽章、节气图、食材图、小禾与碗：`assets/js/data/art.js`。
- 请优先复用现有 CSS 变量与组件类，避免新增外部依赖。

---

## 5. 测试方法

### 手动测试

按第 1 节的推荐路径完整走一遍，并重点检查：

- 未开始时直接访问 `#/ingredients` 应跳回 `#/journey`。
- 第一站未完成前，地图第二站应保持锁定。
- 选择旅人身份后，地图护照、成果页与个人中心显示同一身份；四信物在四站完成后全部钤印。
- 答错后能重试；重复答对不重复加分。
- 食材分拣先点食材再点错误食篮，应出现分类解释；完成 6 种后第一站任务满足。
- 在食养智慧页选择季节、2–4 味食材，逐一切配，再选做法后能盛碗；结果卡显示菜名、食材、做法、星级与古谱回响。
- 再配一碗会保留上一份食单但不会重复加分；刷新后食单、徽章、历史记录仍在。
- 文化挑战最后可开四季宴；完成后第四站与「四季宴帖」同步达成。
- 线下页加入取货单，明确非支付；小禾文化热线可拨通、点建议问题并获得本地答案。
- 刷新页面后语言、进度、收藏、徽章、宴席、取货单和历史记录保留。
- 「重新开始探索」有二次确认；取消不清空，确认后回到首页。
- 手机宽度 320 / 360 / 390 无横向滚动，底部导航可操作。
- 五种语言（中文/English/Русский/Português/हिन्दी）切换后主标题、正文、按钮、题目、反馈均同步切换。

### 自动化验收（可复现）

前置：启动 `http://127.0.0.1:8123` 静态服务器，另开 Chrome headless 调试实例：

```powershell
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --remote-debugging-port=9222 --user-data-dir="$env:TEMP\shiyang-qa" --window-size=1280,1000 about:blank
```

运行：

```powershell
$py = "C:\Users\Aurora\AppData\Local\Programs\Python\Python312\python.exe"
& $py tools/qa_flow.py
& $py tools/qa_layout.py
& $py tools/qa_mobile_all.py
& $py tools/qa_i18n_keys.py
& $py tools/qa_round3_langs.py
& $py tools/qa_corrupt.py
```

本次交付前实测结果：

- `tools/qa_flow.py`：**82 / 82 PASS**，覆盖五语切换、3 个旅人身份、分拣、4 味厨房与切配、首次盛碗 +30（食单 20 + 文化任务 10）、第二碗不重复加分、商店取货单、热线问答、四季宴、成果页角色/四信物/宴席、刷新持久化与重置确认；console 与 exceptions 均为空。
- `tools/qa_layout.py`：11 条路由 × 6 个宽度无横向溢出、无异常按钮高度；成果页移动端明细面板宽度 354px（与内容区一致）；损坏数据回退正常。
- `tools/qa_mobile_all.py`：11 条路由与食材弹窗在 390px 宽度下均无横向溢出，`tallButtons=[]`，底部导航可见。
- `tools/qa_i18n_keys.py`：**470 个代码引用 key** 在五种语言中全部可解析；每种语言均有 **763 个界面叶子 key**，缺失 0、占位符残留 0、undefined/null 0；食材、节气、来源与徽章内容覆盖正常。
- `tools/qa_round3_langs.py`：五种语言 × 11 条路由 × 4 个视口（1280 / 768 / 390 / 320），**1705 / 1705 项通过**；路由、locale、h1、无占位符/undefined、无页面横向溢出、3 个角色、4 枚信物、分拣/厨房/宴席/商店/热线入口均通过；console 与 exceptions 为空。
- `tools/qa_corrupt.py`：损坏 localStorage JSON、非法语言值均回退默认状态，score 0，无控制台错误。
- 详细记录见 `docs/TEST-REPORT.md`，截图见 `qa/`。

自动化测试会操作 localStorage 并重置当前测试浏览器数据；请使用专用测试浏览器配置，不要在日常浏览器配置上运行。

---

## 6. 静态部署

### GitHub Pages

1. 将项目根目录（含 `index.html`、`assets/`、`docs/`）上传到仓库。
2. 仓库 Settings → Pages → Source 选择分支与根目录。
3. 访问 `https://<用户名>.github.io/<仓库名>/`。
4. Hash 路由不需要服务器 rewrite 规则，刷新不会 404。

### Cloudflare Pages

1. 新建 Pages 项目并连接仓库。
2. Framework preset 选择 **None**，Build command 留空，Output directory 填 `/`。
3. 部署完成后使用生成的域名访问。

### 其他静态服务器

把整个项目目录作为网站根目录即可。不要将 `assets/` 改名为绝对路径；所有资源使用相对路径。

---

## 7. 数据、隐私与限制

- 所有进度仅保存在当前浏览器的 `localStorage` 中：
  - `shiyang-zhiyi.state.v1`：语言、旅人身份、四站进度、分拣、食单、宴席、取货单、徽章与历史。
  - `shiyang-zhiyi.lang.v1`：当前语言。
- 不上传服务器，不收集个人信息，不接入第三方统计、广告、在线支付或外部 AI 接口。
- 换浏览器、无痕模式或清除站点数据后无法恢复。
- 当前为比赛展示用静态原型，不包含真实预约/支付/登录/后台，不代表合作场馆的最终安排。
- 「把一味带回家」是**到馆取货单演示**，不显示价格、不扣款、不生成真实订单、不保留支付信息；取货安排以合作场馆现场为准。
- 「小禾文化热线」是**本地规则匹配的演示问答**，不连接网络、不调用外部 AI、不是医疗咨询；回答基于内置文化资料，涉及健康问题时建议咨询专业人员。
- 线下体验为示例内容，实际活动、食材组成与参与安排以合作场馆现场信息为准；有食物过敏史者请现场确认食材与过敏原。
- 本项目是文化科普与旅游体验产品，不提供疾病诊断、治疗建议或个性化食疗处方。
- 「四季小灶」是文化搭配练习，星级表示与当季常见食材的契合度，不构成营养评价或健康建议；任何饮食选择都应结合个人情况，有过敏史者请先确认食材。

---

## 8. 版权、素材与知识来源

- 全部页面结构、业务代码、CSS、SVG 插画与徽章为针对本项目自主编写/绘制。
- 不使用 React/Vue/Angular、Bootstrap/Tailwind、第三方图标库、游戏引擎、模板或外部 CDN。
- 字体仅使用设备系统字体，不加载商业 Web Font。
- 文化内容为自主组织与概括，参考公开文化资料；关于药食同源、二十四节气、冬至地域差异的表述边界见 `docs/CULTURAL-SOURCES.md`。
- 素材清单：`docs/ASSETS.md`。
- 依赖与版权检查：`docs/COPYRIGHT-CHECK.md`。

> 说明：AI 辅助生成不自动等同于完成所有权利的最终审查。项目用于正式比赛或商业发布前，建议由团队对最终文本、视觉相似性和商标名称再做一次人工知识产权复核；本 README 与合规文档不构成法律意见。
