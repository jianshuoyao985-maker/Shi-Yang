/* =========================================================
   食养知味 · Offline experiences and badges
   All experiences are clearly labelled as samples.
   ========================================================= */

window.AppData = window.AppData || {};

AppData.experiences = [
  {
    id: "observe",
    order: "01",
    art: "observe",
    titleKey: "offline.expOneTitle",
    enKey: "offline.expOneEn",
    textKey: "offline.expOneText",
    goalKey: "offline.expOneGoal",
    joinKey: "offline.expOneJoin",
    noticeKey: "offline.expOneNotice",
    tags: [
      { zh: "观察", en: "Observation" },
      { zh: "记录", en: "Recording" },
      { zh: "文化讲解", en: "Cultural guidance" }
    ]
  },
  {
    id: "tea",
    order: "02",
    art: "tea",
    titleKey: "offline.expTwoTitle",
    enKey: "offline.expTwoEn",
    textKey: "offline.expTwoText",
    goalKey: "offline.expTwoGoal",
    joinKey: "offline.expTwoJoin",
    noticeKey: "offline.expTwoNotice",
    tags: [
      { zh: "茶饮", en: "Tea" },
      { zh: "品鉴", en: "Tasting" },
      { zh: "日常礼仪", en: "Everyday etiquette" }
    ]
  },
  {
    id: "meal",
    order: "03",
    art: "meal",
    titleKey: "offline.expThreeTitle",
    enKey: "offline.expThreeEn",
    textKey: "offline.expThreeText",
    goalKey: "offline.expThreeGoal",
    joinKey: "offline.expThreeJoin",
    noticeKey: "offline.expThreeNotice",
    tags: [
      { zh: "节气", en: "Solar terms" },
      { zh: "餐桌", en: "The table" },
      { zh: "文化体验", en: "Cultural experience" }
    ]
  }
];

AppData.badges = [
  {
    id: "ingredient-explorer",
    order: "01",
    art: "ingredient",
    name: { zh: "食材发现者", en: "Ingredient Explorer" },
    subtitle: { zh: "INGREDIENT EXPLORER", en: "食材发现者" },
    description: {
      zh: "完成食材寻踪，认识至少四种传统食材。",
      en: "Completed Ingredient Discovery and met at least four traditional ingredients."
    },
    condition: "ingredients",
    palette: ["#52796f", "#c4a66a", "#f7f5ef"]
  },
  {
    id: "solar-term-explorer",
    order: "02",
    art: "solar",
    name: { zh: "节气探索者", en: "Solar Term Explorer" },
    subtitle: { zh: "SOLAR TERM EXPLORER", en: "节气探索者" },
    description: {
      zh: "读完四季节气文化，并完成季节与文化故事的配对。",
      en: "Read the seasonal solar-term notes and completed the season-and-story match."
    },
    condition: "solar",
    palette: ["#b94b40", "#c4a66a", "#f7f5ef"]
  },
  {
    id: "food-culture-explorer",
    order: "03",
    art: "culture",
    name: { zh: "食养文化探索者", en: "Food Culture Explorer" },
    subtitle: { zh: "FOOD CULTURE EXPLORER", en: "食养文化探索者" },
    description: {
      zh: "完成全部文化挑战，理解传统食养文化的基本语境。",
      en: "Completed the full cultural challenge and the core context of traditional food wisdom."
    },
    condition: "challenge",
    palette: ["#c4a66a", "#52796f", "#263c35"]
  }
];
