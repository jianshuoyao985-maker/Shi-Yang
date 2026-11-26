# 版权与依赖合规检查 · Copyright & Dependency Check

项目：食养知味 TASTE THE WISDOM  
版本：A 端游客版 · 比赛展示版  
检查日期：2026-11-26

## 1. 检查结论

本次检查未发现：

- 来自 GitHub、Gitee、CodePen 等平台复制的项目代码；
- 商业网页模板；
- React、Vue、Angular 等前端框架；
- Bootstrap、Tailwind CSS 等样式框架；
- Lucide、Font Awesome 等第三方图标库；
- 第三方游戏引擎或现成游戏模板；
- 外部 CDN 脚本或样式；
- 第三方 JavaScript 插件；
- 外部 Web Font 或商业字体文件；
- 来源不明的照片、带水印图片或商业图库素材；
- 第三方商业 Logo、游戏/影视/动漫角色；
- 大段复制的文章、论文或书籍原文；
- 付费 API、API 密钥、后端接口调用；
- 真实支付、真实预约、真实订单或真实合作场馆数据；
- 外部 AI 服务调用（“小禾文化热线”完全由本地规则与内置文本驱动）。

## 2. 代码检查

### 2.1 文件与结构

- 入口：`index.html`，全部脚本均为本地相对路径。
- 业务逻辑按 `data / core / components / pages` 分层。
- 页面模块 11 个，未将所有页面堆积在单一 HTML 文件中。
- 样式拆分为 reset、theme、style、kitchen、round3、round4、responsive。
- 新增小禾角色（`components/guide.js`）、四季小灶（`data/kitchen.js`、`css/kitchen.css`）均围绕本项目独立编写。
- 第三轮新增语言包、`ContentI18n`、旅人身份、食味护照、分拣、四季宴、古谱、好物取货单与文化热线，全部为项目内的本地数据与原生代码。
- 五种语言的语言包为项目自建文案与经 AI 辅助整理/翻译的文本；正式发布前建议由母语者复核，不声称等同于专业出版级译文。
- 所有页面通过原生 ES6+ 与 DOM API 实现，无构建工具与运行时依赖。

### 2.2 依赖扫描

检查命令与结果（在项目根目录执行）：

```powershell
Select-String -Path 'index.html' -Pattern '<script|<link|src=|href='
```

结果：全部为 `assets/...` 本地相对路径，无外部脚本/样式。

```powershell
Get-ChildItem -Path 'assets/css' -Recurse -Filter '*.css' |
  Select-String -Pattern '@font-face|url\(["'']?http|@import'
```

结果：无外部字体、无外部 CSS 导入。纸纹为内联 SVG data URI。

```powershell
Get-ChildItem -Path 'assets/js' -Recurse -Filter '*.js' |
  Select-String -Pattern 'cdn\.|unpkg|jsdelivr|fonts\.googleapis'
```

结果：无匹配。

```powershell
Get-ChildItem -Path 'assets/js' -Recurse -Filter '*.js' |
  Select-String -Pattern 'fetch\s*\(|XMLHttpRequest|WebSocket|EventSource'
```

结果：无运行时网络请求代码。文化来源中的 URL 仅为字符串数据，`Hotline.answerFor` 使用本地关键词匹配。

全项目代码检索 `react|vue|angular|bootstrap|tailwind|jquery|lucide|fontawesome`，仅命中 `app.js` 注释中的 “Application”、`kitchen.js` 的 `reactionKey` 等英文单词子串；未发现相关框架或库。

### 2.3 外部 URL 说明

代码中存在的外部 URL 只出现在文化来源数据中（`assets/js/data/culture.js`），指向：

- UNESCO 二十四节气页面；
- 国家卫生健康委员会官网；
- 中国农业博物馆官网。

这些 URL 仅作为来源说明展示，不在页面加载时请求，也不构成运行时依赖。`art.js` 中的 `xmlns="http://www.w3.org/2000/svg"` 是 SVG 命名空间标识，不会产生网络请求。

## 3. 视觉素材检查

- 插画、食材图、节气图、主题封面、地图场景、徽章、体验图、小禾角色、四季小灶碗图、界面图标：全部为 `assets/js/data/art.js` 中的原创内联 SVG。
- 小禾提示卡、厨房工作台、食单卡、星级与蒸汽动画：`assets/css/kitchen.css` 原创 CSS。
- 旅人身份、食味护照、分拣篮、四季宴：`assets/css/round3.css`、`assets/js/data/player.js`、`sorting.js`、`banquet.js`。
- 古谱回响、好物取货单、文化热线与切配细节：`assets/css/round4.css`、`assets/js/data/heritage.js`、`shop.js`、`hotline.js`、`components/hotline.js`。
- favicon：`assets/icons/original/seal.svg`，项目原创。
- 纸纹：`assets/css/theme.css` 内联 SVG data URI，项目原创。
- 字体：仅使用设备系统字体栈，无字体文件；俄语、印地语使用系统可用的西里尔/天城文字形。
- 未使用网络图片直链、图库 ID、带水印素材或第三方品牌 Logo。
- 详见 `docs/ASSETS.md`。

## 4. 文本与知识内容检查

- 页面文案、题目、解析、徽章说明、线下体验介绍均为自主组织。
- 文化事实参考 UNESCO、国家卫健委、中国农业博物馆等公开资料，并作概括性转述。
- 周敦颐《爱莲说》为宋代公版文献，页面仅作简短意译，不整段复制。
- 地方饮食习俗明确写出地域差异，未把一地做法表述为全国统一标准。
- 未出现疾病诊断、治疗、预防承诺或个性化食疗处方。
- 四季小灶、古谱回响与四季宴均标注为文化搭配/文化联想，不作为配方复原、营养评价或医疗建议。
- 好物取货单是示例清单，不含价格、库存、支付或真实订单。
- 文化热线是内置本地问答，不调用外部 AI；页面已标明非医疗建议。
- 五种语言文案由项目自主组织、AI 辅助整理与翻译；正式发布前建议母语者复核。
- 详见 `docs/CULTURAL-SOURCES.md`。

## 5. 名称、商标与商业化提示

- 项目未使用任何第三方商业 Logo 或商标图形。
- “食养知味 / TASTE THE WISDOM”名称用于本项目展示；正式商业发布前建议做商标可用性检索。
- AI 辅助生成不等同于完成所有权利的最终审查，也不保证绝对不存在相似作品。
- 正式参赛和商业使用前，建议由团队对最终代码、文案、图形相似性与名称做一次人工知识产权复核。

## 6. 素材使用记录要求

后续如需加入外部素材，必须先在 `docs/ASSETS.md` 补充：

- 文件名与存放路径；
- 作者/机构；
- 来源 URL；
- 授权方式（CC、商业授权、书面许可等）；
- 使用范围与限制；
- 是否允许修改、是否要求署名。

来源不明、授权不清、带水印或仅“搜索引擎可见”的素材不得加入项目。

## 7. 人工复核清单

- [x] 页面结构与业务代码为项目自主实现
- [x] 无第三方框架、插件、图标库、游戏引擎
- [x] 无外部 CDN、Web Font、运行时 API
- [x] 图片/插画/徽章/地图为原创 SVG 或 CSS
- [x] 文化文案为自主组织，来源已记录
- [x] 药食同源内容有传统语境与目录边界说明
- [x] 地方习俗标明地区差异
- [x] 线下活动标注示例，不虚构场馆价格与名额
- [x] 无医疗诊断、治疗或疗效承诺
- [x] 四季小灶注明为文化搭配练习，星级不作为营养或健康评价
- [x] 古谱回响与四季宴注明为文化联想，不声称复原古方
- [x] 好物取货单不含真实支付/订单；热线不调用外部 AI
- [x] 五种语言主体内容与数据已完成 key 覆盖
- [x] 提供素材清单、文化来源清单与测试记录
- [ ] 正式发布前完成名称商标检索（建议）
- [ ] 正式发布前完成人工视觉相似性复核（建议）
- [ ] 正式发布前由俄语/葡萄牙语/印地语母语者复核译文（建议）

> 本文件是开发过程的合规自查记录，不构成法律意见。
