# 测试记录 · Test Report

项目：食养知味 TASTE THE WISDOM  
版本：A 端游客版 · 比赛展示版  
测试日期：2026-11-27  
测试执行：Chrome Headless + Chrome DevTools Protocol（CDP）真实 DOM 交互  
静态服务器：`http://127.0.0.1:8123`

## 1. 测试环境

- 操作系统：Windows
- 浏览器：本机 Google Chrome（Headless 新模式，远程调试端口 9222）
- 服务器：Python 3.12 内置 `http.server`
- 自动化脚本：`tools/cdp.py`、`tools/qa_flow.py`、`tools/qa_layout.py`、`tools/qa_mobile_all.py`、`tools/qa_i18n_keys.py`、`tools/qa_round3_langs.py`、`tools/qa_corrupt.py`，以及保留的历史测试脚本
- 测试视口：1280×1000、1024×900、768×900 / 1024、390×844、360×780、320×700
- 产品无构建步骤、无后端、无外部网络依赖

启动方式：

```powershell
python -m http.server 8123 --bind 127.0.0.1
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --remote-debugging-port=9222 --user-data-dir="$env:TEMP\shiyang-qa" --window-size=1280,1000 about:blank
```

## 2. 功能全流程测试

脚本：`tools/qa_flow.py`  
结果：**82 / 82 PASS**  
控制台错误：**0**  
未捕获异常：**0**

覆盖过程：

1. 未开始旅程时直接深链 `#/ingredients`，正确重定向到 `#/journey`。
2. 首页中文渲染；依次切到 English、Русский、Português、हिन्दी 再切回中文，检查路由、文档语言和持久化。
3. 开始探索 → 主题选择 → 寻味四时介绍；选择「四时记事官」旅人身份 → 开始旅程 → 探索地图。
4. 地图写入起点时间；3 个角色按钮均可见。
5. 食材页：打开枸杞详情、收藏、答对；完成错误反馈检查。
6. 采集分拣：先制造一次分类错误并检查解释，再把 6 种食材全部归位；第一站任务条件满足。
7. 完成 4 种食材互动：第一站完成，食材徽章颁发，完成横幅出现。
8. 节气页：读完 4 个季节、完成 4 组季节—故事配对；第二站完成，节气徽章颁发。
9. 食养智慧页：展开 3 个专题、答对 4 道文化题；此时因未完成食单，第三站仍未完成。
10. 四季小灶：冬季 + 红枣/生姜/枸杞/山药四味，逐一切配，选择煨汤并盛碗；生成四味食单与古谱回响，首次获得食单 20 分与文化任务 10 分，第三站完成。
11. 再次选择春季、山药、百合、煨汤；第二份食单保存，但积分不重复增加。
12. 文化挑战：识别枸杞、完成 3 组知识配对、情境判断选择“不合适”；三项完成。
13. 四季宴：以冬季、红枣、顺时而食开席；`banquet.held=true`，第四站完成。
14. 成果数字动态一致：完成 4 站、认识 4 种食材、2 道食单、3 枚徽章、11 道题、290 / 310 分；结果卡显示旅人身份，四信物全部钤印，食单与四季宴正确显示。
15. 线下体验：加入 1 件示例好物并打开取货单，确认非支付；拨打小禾文化热线，点建议问题并得到本地答案。
16. 我的探索：角色、护照、收藏、3 枚徽章、食单、宴席、进度与积分正确。
17. 刷新页面：积分、徽章、收藏、食单、旅人身份、取货单、语言均保留。
18. 重置：弹出二次确认；取消后数据保留；确认后清空进度并返回首页。
19. 移动端 390×844：无横向溢出，底部导航可见，探索页无溢出。

耗时：本轮真实点击流程约 28 秒，成果页记录与本地存储一致。

## 3. 响应式布局测试

脚本：`tools/qa_layout.py`  
范围：11 条路由 × 6 个视口 = 66 个页面状态  
结果：**LAYOUT_ISSUES = []**  
控制台错误：**0**  
未捕获异常：**0**

检查项：

- `document.documentElement.scrollWidth - window.innerWidth <= 1`（无横向溢出）；
- 按钮不出现异常纵向拉伸（高度不超过 72px）；
- 按钮、导航链接、站点卡不超出视口左右边界；
- 成果页移动端子面板宽度与内容区一致（实测 354px，视口 390，内容区 354）；
- 小禾 Guide、语言按钮、旅人身份、食味护照、分拣、四季宴与厨房在 11 个页面均正常显示，无页面级横向溢出；
- 320、360、390、768、1024、1280 均通过；320px 下厨房容器 284px、工作台 252px、结果食单 226px，仍可操作；
- 第三轮五语专项：`tools/qa_round3_langs.py` 对 5 种语言 × 11 条路由 × 4 个视口（1280/768/390/320）执行 **1705 项检查，1705 / 1705 通过**。

测试截图：

- `qa/home-desktop.png`
- `qa/en-home.png`
- `qa/explore-desktop.png`
- `qa/journey-desktop.png`
- `qa/map-initial-desktop.png`
- `qa/ingredients-desktop.png`
- `qa/ingredient-sheet-desktop.png`
- `qa/solar-desktop.png`
- `qa/culture-desktop.png`
- `qa/challenge-desktop.png`
- `qa/achievement-desktop.png`
- `qa/offline-desktop.png`
- `qa/profile-desktop.png`
- `qa/home-mobile.png`
- `qa/explore-mobile.png`
- `qa/mobile-map.png`
- `qa/mobile-solar-terms.png`
- `qa/mobile-food-culture.png`
- `qa/mobile-challenge.png`
- `qa/mobile-ingredient-sheet.png`
- `qa/mobile-achievement-final.png`
- `qa/mobile-profile-final.png`
- `qa/mobile-320-home.png`
- `qa/tablet-768-map.png`
- `qa/kitchen-initial-desktop.png`
- `qa/kitchen-draft-desktop.png`
- `qa/kitchen-result-desktop.png`
- `qa/final-round2-kitchen-view.png`
- `qa/r2-320-food-culture.png`
- `qa/r2-en-desktop-*.png`
- `qa/r2-en-mobile-*.png`
- `qa/r2-en-320-kitchen-final.png`
- `qa/r3-journey-role-fixed.png`
- `qa/r3-map-passport.png`
- `qa/r3-sorting-initial.png`
- `qa/r3-kitchen-4ing-final.png`
- `qa/r3-banquet-final.png`
- `qa/r3-profile-passport.png`
- `qa/r3-achievement-passport.png`
- `qa/r3-offline-shop.png`
- `qa/r3-hotline-chat.png`
- `qa/r3-language-modal-ru.png`
- `qa/r3-mobile-language.png`
- `qa/r3-mobile-hotline-live.png`
- `qa/r3-hi-mobile-home.png`
- `qa/r3-hi-mobile-journey.png`
- `qa/final3-kitchen.png`
- `qa/final3-map-passport.png`

> 全页截图中的固定底部导航可能出现在截图中部，这是 Chrome 全页截图对 `position: fixed` 元素的拼接表现；元素本身的视口定位和横向溢出已用计算样式与滚动宽度单独验证。

## 4. 五语审计

脚本：`tools/qa_round3_langs.py`  
语言：中文 `zh-CN`、English `en-GB`、Русский `ru-RU`、Português `pt-BR`、हिन्दी `hi-IN`。

结果：

- 五种语言下 11 个页面均可访问，路由与 `documentElement.lang` 正确；
- 五种语言的主标题、正文、按钮、题目、反馈均切换；无原始 key、无 `{placeholder}`、无 `undefined` / `null`；
- 页面级横向溢出 0，console 与未捕获异常为空；
- 3 个旅人角色、4 枚信物、分拣、厨房、四季宴、商店与热线入口在五种语言下均可用。

说明：非中文界面保留少量中文品牌名、食材中文名或文化名称作为文化层；主体内容、操作与反馈均为当前语言。这是有意的多语文化展示，不表示页面未翻译。

### 4.1 英文排版专项检查

- 11 页英文主标题全部正确，无 `{placeholder}`、无 `undefined` / `null`；
- 英文长标题（The Mystery of Solar Terms、Traditional Dietary Wisdom）在桌面单行显示；
- 小禾提示、四季小灶、切配与古谱回响、食单结果、成果页、个人中心均正常；
- 按钮文字不再被图标压成竖排；
- 320px 英文窄屏复核：11 条路由的布局宽度与 `scrollWidth` 均为 320px；完成横幅按钮自动换行，厨房食材台在 320px 改为单列，长英文食材名不再截断；
- console 与未捕获异常均为空。

### 4.2 翻译 key 覆盖审计

脚本：`tools/qa_i18n_keys.py`  
结果：

- 从 `assets/js` 提取到 **470 个** `I18n.t()` 引用 key（含动态 `Guide.note`、古谱、宴席、商店、热线等）；
- 五种语言下全部 key 可解析，未插值占位符 0，缺失 key 0，undefined/null 0；
- 每种语言（基础词典 + 语言包 + 增量包合并后）均有 **763 个界面叶子 key**，缺失集合为空；
- 食材、节气、来源、徽章内容覆盖到 ru/pt/hi；console 与未捕获异常为空。

最终输出示例：

```text
used keys 470
missing: {"zh":[],"en":[],"ru":[],"pt":[],"hi":[]}
placeholder: {"zh":[],"en":[],"ru":[],"pt":[],"hi":[]}
nullish: {"zh":[],"en":[],"ru":[],"pt":[],"hi":[]}
leaves: {"zh":763,"en":763,"ru":763,"pt":763,"hi":763}
```

## 5. 数据容错测试

脚本：`tools/qa_corrupt.py`  
结果：

- 将 `shiyang-zhiyi.state.v1` 写入非法 JSON；
- 将 `shiyang-zhiyi.lang.v1` 写为不支持的语言值 `fr`；
- 刷新后应用正常回退到首页与默认中文状态；
- `score = 0`，`startedAt = false`，`progress` 对象存在；
- console 与未捕获异常均为空。

`tools/qa_layout.py` 也包含同样的恢复检查，最终输出：

```text
CORRUPT_RECOVERY {'route': '#/home', 'lang': 'zh-CN', 'score': 0, 'hasState': True}
CONSOLE_AFTER_CORRUPT []
EXCEPTIONS_AFTER_CORRUPT []
```

## 6. 关键验收对照

| 验收项 | 结果 | 说明 |
|---|---|---|
| 首页正常打开 | 通过 | 无 console 错误，原创插画正常 |
| 五语切换 | 通过 | 中文 / English / Русский / Português / हिन्दी；全站主文案与数据内容切换，语言持久化 |
| 所有页面跳转 | 通过 | 11 条路由均可访问 |
| 主题选择 | 通过 | 仅寻味四时开放，其余为 COMING SOON 非交互卡 |
| 游客角色 | 通过 | 3 种旅人身份；选择后地图、成果、个人中心一致 |
| 食味护照 | 通过 | 四站信物依次钤印；完成态 4/4 |
| 探索地图 | 通过 | 四站顺序解锁、完成/锁定状态、进度环 |
| 食材卡片 | 通过 | 6 种食材详情与插画正常 |
| 采集分拣 | 通过 | 错误有解释；6 种食材归位后任务完成 |
| 收藏/取消收藏 | 通过 | 刷新保留，我的探索同步 |
| 答题提交 | 通过 | 正确/错误反馈与解析 |
| 小禾 NPC | 通过 | 11 个页面提示与热线入口；小禾不再是 1P 视角 |
| 四季小灶 | 通过 | 2–4 味食材、逐一切配、三种做法；碗图、菜名、星级与古谱回响实时生成 |
| 食单持久化 | 通过 | 刷新后食单保留；重复创作不加分 |
| 四季宴 | 通过 | 季节 + 食材 + 食养原则 + 食单组合开席；第四站完成 |
| 顺序解锁 | 通过 | 文化站必须完成食单后才解锁文化挑战；挑战含四季宴 |
| 积分动态计算 | 通过 | 由实际进度推导，满分 310；重复完成不重复加分 |
| 徽章 | 通过 | 3 枚按条件自动颁发并保存 |
| 成果页动态生成 | 通过 | 4 站、4 食材、2 道食单、3 徽章、11 题、290/310 分，角色、四信物与宴席一致 |
| 刷新保留 | 通过 | 语言、身份、进度、收藏、徽章、食单、宴席、取货单、历史均保留 |
| 重新开始 | 通过 | 二次确认，取消保留，确认清空 |
| 线下体验 | 通过 | 示例标记、过敏原提示，无虚假预约 |
| 示例取货单 | 通过 | 3 件好物、加入/移除、取货单弹窗；无价格/支付 |
| 小禾文化热线 | 通过 | 拨通、建议问题、本地规则回答；无外部 AI |
| 个人中心 | 通过 | 角色、护照、进度、收藏、徽章、食单、宴席、数据、历史正确 |
| 五语完整性 | 通过 | 无占位符/undefined；470 key、每语 763 叶子 key 均覆盖 |
| 手机 320/360/390 | 通过 | 无横向溢出；320px 厨房/护照/分拣仍可操作 |
| 平板 768 / 桌面 1024/1280 | 通过 | 无横向溢出，布局单列/双列正常 |
| 220 个五语页面状态 | 通过 | 5 语言 × 11 路由 × 4 视口；共 1705 项检查 |
| 无后端运行 | 通过 | 原生静态文件 |
| 无第三方库/CDN | 通过 | 见 COPYRIGHT-CHECK.md |

## 7. 已知问题与说明

未发现阻塞流程的功能缺陷。以下是使用或展示时需要注意的说明：

1. **全页截图伪影**：固定底部导航与瞬态 Toast 在全页截图中可能出现在页面中部或覆盖内容；实际视口中它们是固定/瞬态元素，不影响滚动与操作。
2. **多语辅助层**：非中文界面保留少量汉字品牌名、食材名、节气名等作为文化辅助；主体内容、题目、按钮与反馈均使用当前语言。
3. **翻译审校**：俄语、葡萄牙语、印地语内容已逐 key 覆盖并通过 763 叶子 key 审计，但比赛或正式发布前仍建议由母语者做一次人工润色。
4. **无痕/清站点数据**：进度只存在当前浏览器 localStorage，清除数据或换设备无法恢复。这是静态展示版设计范围。
5. **成果用时为真实操作时长**：自动化脚本通过 API 快速完成时，成果页会显示接近 0 分钟；真实手动体验会按实际时间计算。
6. **线下体验为示例内容**：没有真实合作场馆、价格、开放时间与预约名额，页面已明确标注。
7. **满分说明**：满分 310 分，由 6 种食材互动、4 季阅读与配对、4 道文化题、1 道食单和全部挑战组成；分拣、角色、护照与四季宴作为完成条件与叙事奖励，不额外计分。完成最低要求的 4 种食材时通常为 290 分。
8. **小灶文化边界**：星级只表达与当季常见食材的搭配契合度，不表示营养评分、功效或医疗建议；古谱回响是文化联想，不是复原古方。
9. **商店与热线为演示**：取货单不接支付、不生成真实订单；热线为内置规则问答，不联网、不调用外部 AI，也不是医疗咨询。
10. **明确不包含**：真实预约、支付、登录、管理后台、数据库、外部 AI API。这些不是未完成的缺陷，而是任务书范围外内容。

## 8. 复现命令

```powershell
# 终端 1：静态服务器
python -m http.server 8123 --bind 127.0.0.1

# 终端 2：headless Chrome（保持运行）
& "C:\Program Files\Google\Chrome\Application\chrome.exe" --headless=new --remote-debugging-port=9222 --user-data-dir="$env:TEMP\shiyang-qa" --window-size=1280,1000 about:blank

# 终端 3：自动化
& "C:\Users\Aurora\AppData\Local\Programs\Python\Python312\python.exe" tools/qa_flow.py
& "C:\Users\Aurora\AppData\Local\Programs\Python\Python312\python.exe" tools/qa_layout.py
& "C:\Users\Aurora\AppData\Local\Programs\Python\Python312\python.exe" tools/qa_mobile_all.py
& "C:\Users\Aurora\AppData\Local\Programs\Python\Python312\python.exe" tools/qa_i18n_keys.py
& "C:\Users\Aurora\AppData\Local\Programs\Python\Python312\python.exe" tools/qa_round3_langs.py
& "C:\Users\Aurora\AppData\Local\Programs\Python\Python312\python.exe" tools/qa_corrupt.py
```
