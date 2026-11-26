# 素材来源清单 · Asset Inventory

项目：食养知味 TASTE THE WISDOM  
版本：A 端游客版 · 比赛展示版  
整理日期：2026-11-26

## 1. 总体说明

本项目的视觉素材以**项目内原创 SVG 与 CSS 图形**为主，不使用来源不明的网络图片、商业图库图片、带水印素材、第三方图标库或外部 Web Font。

除 favicon 外，所有插画、食材图、节气图、主题封面、地图场景、徽章、体验图、小禾角色、四季小灶碗图和界面图标，均直接内联在 `assets/js/data/art.js` 中，由原生 `<svg>` 路径、圆形、曲线、渐变和项目色板组合绘制。小禾提示卡与烹饪台的布局、星级、蒸汽动画由 `assets/css/kitchen.css` 原创实现。这样既避免外部图片请求，也便于在静态部署中保持清晰度。

项目没有使用照片素材。`assets/images/original/` 为后续自行拍摄或授权图片预留，当前不包含外部照片。

## 2. 原创素材清单

| 素材 | 代码位置 | 用途 | 来源/授权 |
|---|---|---|---|
| 品牌印章 favicon | `assets/icons/original/seal.svg` | 浏览器页签图标、品牌印章基础 | 本项目原创 SVG |
| 首页主视觉 | `assets/js/data/art.js` → `Art.hero()` | 首页中国传统食养文化场景 | 本项目原创 SVG |
| 食材插画 6 幅 | `Art.ingredient(item)` | 枸杞、红枣、山药、莲子、百合、生姜卡片与详情 | 本项目原创 SVG |
| 四季插画 4 幅 | `Art.season(id)` | 节气页春、夏、秋、冬 | 本项目原创 SVG |
| 主题封面 4 幅 | `Art.theme(id)` | 探索主题选择卡 | 本项目原创 SVG |
| 主题长封面 | `Art.journeyCover()` | 寻味四时介绍页 | 本项目原创 SVG |
| 探索地图场景 | `Art.mapScenery()` | 地图远山、云纹、路径氛围 | 本项目原创 SVG |
| 路线虚线 | `pages/journey-map.js` 内联 SVG | 四站连续路线 | 本项目原创 SVG |
| 角色「小禾」 | `Art.guide(mood)` + `assets/css/kitchen.css` | 贯穿 11 页的节气厨房 NPC 头像与提示卡 | 本项目原创 SVG |
| 四季小灶碗图 | `Art.kitchenBowl(options)` | 随季节、2–4 味食材和做法变化的碗/杯、蒸汽与食材 | 本项目原创 SVG |
| 小灶烹饪台与切配 | `assets/css/kitchen.css` | 季节、食材台、切配板、做法、食单卡、星星与蒸汽动画 | 本项目原创 CSS |
| 旅人身份与食味护照 | `assets/js/data/player.js` + `assets/css/round3.css` | 三种身份印章、四信物与护照排版 | 本项目原创文字标记/CSS |
| 采集分拣 | `assets/js/data/sorting.js` + `assets/css/round3.css` | 果实/根茎/种子/鳞茎四类食篮与食材归属 | 本项目原创 CSS |
| 四季宴 | `assets/js/data/banquet.js` + `assets/css/round3.css` | 季节、食材、食养原则与宴席结果卡 | 本项目原创 CSS |
| 古谱回响 | `assets/js/data/heritage.js` + `assets/css/round4.css` | 传统搭配参考与呼应星级 | 本项目原创 CSS |
| 线下好物与取货单 | `assets/js/data/shop.js` + `assets/css/round4.css` | 谷/记/茶三件示例好物、取货单弹窗 | 本项目原创文字标记/CSS |
| 文化热线 | `assets/js/components/hotline.js` + `assets/css/round4.css` | 小禾电话界面、消息线程与本地问答 | 本项目原创 CSS/交互 |
| 徽章 3 枚 | `Art.badge(id)` | 食材发现者、节气探索者、食养文化探索者 | 本项目原创 SVG |
| 线下体验插画 3 幅 | `Art.experience(id)` | 食材观察、茶饮品鉴、饮食文化体验 | 本项目原创 SVG |
| 界面线性图标 | `Art.icon(name)` | 导航、按钮、状态、提示、电话、刀等 | 本项目原创 SVG，24×24 视图框 |
| 纸纹背景 | `assets/css/theme.css` 中内联 data URI | 暖米白纸感底纹 | 本项目原创 CSS/SVG data URI |
| 装饰圆环、印章、分隔线 | CSS 伪元素与内联样式 | 页面层次与东方视觉细节 | 本项目原创 CSS |

## 3. 字体

- 中文：设备系统字体栈中的宋体/思源宋体/苹方等可用字体（不下载、不打包字体文件）。
- 英文、俄语、葡萄牙语、印地语：设备系统无衬线/衬线字体栈，按操作系统选择可用的西里尔字母与天城文字形。
- 项目没有引入 Google Fonts、Adobe Fonts、方正/汉仪等商业字体，也没有通过 `@font-face` 加载外部字体。
- 由于完全依赖设备字体，不同设备上的俄语、印地语字形可能略有差异；不影响内容与交互。

具体字体栈见 `assets/css/theme.css` 的 `--font-display` 与 `--font-body`。

## 4. 第三方依赖与外部请求

- 无前端框架、无第三方图标库、无动画库、无游戏引擎。
- 无 CSS 框架。
- 无外部 CDN。
- 无外部图片 URL。
- 无外部字体请求。
- 无运行时 API 请求。
- 文化来源链接仅出现在页面底部的来源说明中，作为信息参考；它们不是页面渲染依赖，也不在运行时自动加载。

## 5. 视觉相似性与人工复核提示

所有 SVG 均由本项目自行组合路径与色板生成，未描摹特定艺术家作品，也未使用游戏、影视、动漫角色或商业 Logo。项目使用“现代东方美学 + 游戏化探索”的通用设计语言，但页面布局、卡片结构、地图、徽章和插画均为本项目独立实现。

正式参赛或商业发布前，仍建议：

1. 由团队人工复核所有页面与插画的视觉相似性；
2. 对“食养知味”名称做商标可用性检索；
3. 若后续加入自行拍摄照片或外部授权素材，在本清单中补充：文件名、作者/机构、来源 URL、授权方式、使用范围与限制；
4. 保留设计稿、SVG 源文件与修改记录。
