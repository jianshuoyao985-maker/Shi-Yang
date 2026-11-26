/* =========================================================
   食养知味 · Third-round interface copy
   Added on top of translations.js. Kept in a separate file so
   the base bilingual dictionary remains easy to audit.
   ========================================================= */

(function () {
  "use strict";

  function isObject(value) {
    return !!value && typeof value === "object" && !Array.isArray(value);
  }

  function merge(base, extra) {
    Object.keys(extra).forEach(function (key) {
      if (isObject(extra[key]) && isObject(base[key])) {
        merge(base[key], extra[key]);
      } else {
        base[key] = extra[key];
      }
    });
    return base;
  }

  AppData.translations = AppData.translations || { zh: {}, en: {} };
  AppData.translations.zh = AppData.translations.zh || {};
  AppData.translations.en = AppData.translations.en || {};

  merge(AppData.translations.zh, {
    language: {
      title: "选择语言",
      subtitle: "选择你阅读这场探索时最舒服的语言。",
      current: "当前语言",
      switch: "切换语言"
    },
    player: {
      eyebrow: "YOUR TRAVELLER",
      title: "选择你的旅人身份",
      subtitle: "这一趟，不只跟着小禾走，也带着你自己的目光。",
      hint: "身份只改变叙事与称号，不影响任务与积分。",
      current: "当前身份：{name}",
      changed: "身份已更新：{name}",
      roleWandererName: "寻味行者",
      roleWandererDesc: "循着香气与节气行走，把沿途尝到的风物收进脚步。",
      roleArchivistName: "四时记事官",
      roleArchivistDesc: "替四季记事，留意食材的来处、做法和一地人的习惯。",
      roleEnvoyName: "餐桌译使",
      roleEnvoyDesc: "把一桌中国味道讲给远方的人听，也把远方的目光带回厨房。",
      passportTitle: "食味护照",
      passportHint: "四站各有一枚站印，走完一程便集齐。"
    },
    passport: {
      eyebrow: "TASTE PASSPORT",
      title: "食味护照",
      role: "旅人身份",
      relics: "站印",
      progress: "{done} / 4",
      next: "下一枚：{name}",
      complete: "四枚站印已集齐",
      hint: "每完成一站，便会留下一枚站印。"
    },
    relic: {
      ingredients: "食材谱",
      solar: "节气盘",
      culture: "食养笺",
      challenge: "四季宴帖",
      earned: "已钤印",
      locked: "待解锁"
    },
    sorting: {
      eyebrow: "HANDS-ON TASK",
      title: "采集分拣",
      subtitle: "把六味食材送回正确的食篮。",
      intro: "先点一味食材，再点相应的食篮。这不是考试，是把它们重新认一遍。",
      progress: "已归位 {done} / 6",
      selected: "已选：{name}",
      pickHint: "先选一味食材，再选食篮。",
      chooseBasket: "选择食篮",
      fruit: "果实",
      root: "根茎",
      seed: "种子",
      bulb: "鳞茎",
      fruitHint: "果实由花发育而来，里面常藏着种子。",
      rootHint: "根茎类食材长在土里，是植物的贮藏部分。",
      seedHint: "种子是植物繁衍的起点，常被晒干保存。",
      bulbHint: "鳞茎由一层层肥厚的鳞片抱合而成。",
      correctTitle: "归位正确",
      correctText: "{name} 属于{category}。",
      wrongTitle: "再认一认",
      wrongText: "{name} 不属于{category}。{hint}",
      doneTitle: "分拣完成",
      doneText: "六味食材都归了位。第一站的食材谱已经展开。",
      task: "完成至少 4 道食材互动，并把 6 味食材分拣归位。",
      guide: "小禾把竹篮推到你面前：先看形状，再想它长在土上还是土里。"
    },
    banquet: {
      eyebrow: "THE FOUR-SEASON TABLE",
      title: "四季宴帖",
      subtitle: "把四站所得摆成一张桌子。",
      intro: "从节气、食材与食养笺中各取一项，再配上你在小灶里盛出的食单，合成属于你的四季宴。",
      locked: "完成前面的三项文化挑战后，这张桌子才会为你展开。",
      stepSeason: "01 · 定一席时节",
      stepIngredient: "02 · 选一味主材",
      stepPrinciple: "03 · 取一则食养笺",
      stepDish: "04 · 备一道食单",
      seasonHint: "从二十四节气里挑一个时令。",
      ingredientHint: "从食材谱中挑一味主材。",
      principleHint: "选一句你愿意带走的食养观。",
      dishHint: "以小灶里最近的食单入席。",
      noDish: "还没有食单，请先到食养小灶盛一碗。",
      goKitchen: "去小灶备食单",
      open: "开席",
      again: "重新布席",
      needSeason: "先选一席时节。",
      needIngredient: "再选一味主材。",
      needPrinciple: "取一则食养笺。",
      principleSeasonalName: "顺时而食",
      principleSeasonalDesc: "跟着季节安排餐桌，是传统饮食文化中常见的思路。",
      principleRegionalName: "地域有别",
      principleRegionalDesc: "同一节气，不同地方可能有不同的吃法，不能一概而论。",
      principleContextName: "食养有界",
      principleContextDesc: "药食同源有特定文化语境与目录边界，不能替代专业医疗建议。",
      resultEyebrow: "YOUR BANQUET",
      resultTitle: "四季宴成",
      feastName: "{season} · {ingredient}宴",
      resultNote: "{season}入席，以{ingredient}为味，循{principle}之意，佐以{dish}。这一席不是标准答案，而是你走过的四站。",
      roleWanderer: "你以寻味者的脚步，把四时风味收进一席。",
      roleArchivist: "你以记事官的笔，把每道风味的来处写进食单。",
      roleEnvoy: "你以译使的耳朵，让不同地方的味道彼此听懂。",
      history: "设四季宴 · {season}",
      relicEarned: "四季宴帖已钤入食味护照。",
      stageTitle: "四季宴",
      statusLocked: "待前序完成",
      statusReady: "可以开席",
      statusDone: "已开席"
    },
    guide: {
      player: "先选一个旅人身份。接下来这桌四季，不只是我的故事，也是你的。",
      sorting: "先看形状，再想它长在土上还是土里。分好六味食材，第一站的谱就齐了。",
      banquet: "把一路收下的时令、食材、食养笺与食单摆上桌。没有唯一答案，只看你如何把它们连成一席。"
    },
    challenge: {
      stageFour: "终章",
      stageFourTitle: "四季宴",
      stageFourText: "把四站所得合为一席，完成最后的文化收束。",
      banquetLocked: "完成前三项挑战后开启四季宴。",
      banquetDone: "四季宴已开席"
    },
    achievement: {
      detailRole: "旅人身份",
      detailRelics: "食味护照",
      detailBanquet: "四季宴帖",
      detailBanquetEmpty: "尚未设宴"
    },
    profile: {
      roleLabel: "旅人身份",
      passportTitle: "食味护照",
      banquetLabel: "四季宴帖",
      banquetEmpty: "尚未设宴"
    },
    toast: {
      playerChanged: "旅人身份已更新：{name}",
      sortingDone: "分拣完成，第一站食材谱已展开。",
      banquetDone: "四季宴成，四站的风味汇于一席。"
    }
  });

  merge(AppData.translations.en, {
    language: {
      title: "Choose a language",
      subtitle: "Pick the language you would like to explore in.",
      current: "Current language",
      switch: "Switch language"
    },
    player: {
      eyebrow: "YOUR TRAVELLER",
      title: "Choose your traveller",
      subtitle: "This journey is led by Xiao He, but the eyes are yours.",
      hint: "Your role changes the storytelling and your title, not the tasks or points.",
      current: "Travelling as: {name}",
      changed: "Traveller updated: {name}",
      roleWandererName: "Flavour Wayfarer",
      roleWandererDesc: "Follow the scents and seasons, gathering the tastes you meet along the road.",
      roleArchivistName: "Seasonal Chronicler",
      roleArchivistDesc: "Keep the record of each season: where an ingredient comes from, how it is cooked, and how a place makes it its own.",
      roleEnvoyName: "Table Envoy",
      roleEnvoyDesc: "Carry a Chinese table to faraway ears, and bring a traveller's questions back into the kitchen.",
      passportTitle: "Taste Passport",
      passportHint: "Each station leaves a seal. Complete the route and the passport is full."
    },
    passport: {
      eyebrow: "TASTE PASSPORT",
      title: "Taste Passport",
      role: "Traveller",
      relics: "Station seals",
      progress: "{done} / 4",
      next: "Next seal: {name}",
      complete: "All four station seals collected",
      hint: "Each completed station leaves a seal in your passport."
    },
    relic: {
      ingredients: "Taste Codex",
      solar: "Season Dial",
      culture: "Nourishment Note",
      challenge: "Feast Letter",
      earned: "Sealed",
      locked: "Locked"
    },
    sorting: {
      eyebrow: "HANDS-ON TASK",
      title: "Harvest sorting",
      subtitle: "Send six ingredients back to the right baskets.",
      intro: "Tap an ingredient, then tap its basket. This is not a test — it is a second look at what these foods are.",
      progress: "{done} / 6 sorted",
      selected: "Selected: {name}",
      pickHint: "Choose an ingredient, then choose a basket.",
      chooseBasket: "Choose a basket",
      fruit: "Fruit",
      root: "Root & rhizome",
      seed: "Seed",
      bulb: "Bulb",
      fruitHint: "A fruit develops from a flower and usually holds the seeds.",
      rootHint: "Root and rhizome ingredients grow in the earth and store the plant's energy.",
      seedHint: "A seed is where a new plant begins, often dried to keep.",
      bulbHint: "A bulb is made of thick, fleshy layers folded around one another.",
      correctTitle: "Correct basket",
      correctText: "{name} belongs with {category}.",
      wrongTitle: "Look again",
      wrongText: "{name} does not belong with {category}. {hint}",
      doneTitle: "Sorting complete",
      doneText: "All six ingredients are home, and the first station's Taste Codex is open.",
      task: "Complete at least four ingredient interactions and sort all six ingredients.",
      guide: "Xiao He pushes the bamboo baskets towards you: look at the shape first, then ask whether it grew above the soil or below it."
    },
    banquet: {
      eyebrow: "THE FOUR-SEASON TABLE",
      title: "Four-Season Banquet",
      subtitle: "Set one table from what the four stations have given you.",
      intro: "Choose a season, an ingredient and a principle, then place the bowl you made in the kitchen at the centre. No single answer — only the table you build.",
      locked: "Complete the three challenge interactions first; then this table opens for you.",
      stepSeason: "01 · Set a season",
      stepIngredient: "02 · Choose a main ingredient",
      stepPrinciple: "03 · Take a food-culture note",
      stepDish: "04 · Bring a bowl from the kitchen",
      seasonHint: "Choose a moment from the twenty-four solar terms.",
      ingredientHint: "Choose one ingredient from your Taste Codex.",
      principleHint: "Choose one idea about food and culture to carry with you.",
      dishHint: "Your latest bowl from the seasonal kitchen joins the table.",
      noDish: "No bowl yet. Visit the seasonal kitchen and plate one first.",
      goKitchen: "Go to the kitchen",
      open: "Open the banquet",
      again: "Set another table",
      needSeason: "Choose a season first.",
      needIngredient: "Choose a main ingredient next.",
      needPrinciple: "Choose one food-culture note.",
      principleSeasonalName: "Eat with the seasons",
      principleSeasonalDesc: "Arranging the table around the seasons is a recurring idea in traditional food culture.",
      principleRegionalName: "Place changes the table",
      principleRegionalDesc: "The same solar term can be marked with different foods in different regions; one local custom is not the national rule.",
      principleContextName: "Know the boundary",
      principleContextDesc: "Food-medicine homology has a specific cultural context and catalogue boundary; it is not a substitute for professional medical advice.",
      resultEyebrow: "YOUR BANQUET",
      resultTitle: "The four-season table is set",
      feastName: "{season} · {ingredient} Table",
      resultNote: "{season} takes its seat, with {ingredient} as the main taste, guided by {principle}, beside {dish}. This is not a standard answer; it is the table made by the four stations you walked.",
      roleWanderer: "You walked as a wayfarer and gathered the flavours of four seasons into one table.",
      roleArchivist: "You wrote as a chronicler, setting each flavour beside the place and season it came from.",
      roleEnvoy: "You listened as an envoy, letting the tastes of different places understand one another.",
      history: "Set the four-season banquet · {season}",
      relicEarned: "The Feast Letter has been sealed into your Taste Passport.",
      stageTitle: "Four-Season Banquet",
      statusLocked: "Waiting for the first three",
      statusReady: "Ready to open",
      statusDone: "Banquet opened"
    },
    guide: {
      player: "Choose a traveller first. The four seasons ahead are not only my story — they are yours too.",
      sorting: "Look at the shape, then ask whether it grew above the soil or below it. Sort all six, and the first station's codex is complete.",
      banquet: "Lay the season, ingredient, food-culture note and bowl on one table. There is no single answer — only the way you connect them."
    },
    challenge: {
      stageFour: "FINALE",
      stageFourTitle: "Four-Season Banquet",
      stageFourText: "Bring the four stations to one table and complete the final cultural synthesis.",
      banquetLocked: "Complete the three challenge interactions to open the four-season banquet.",
      banquetDone: "Four-season banquet opened"
    },
    achievement: {
      detailRole: "Traveller",
      detailRelics: "Taste Passport",
      detailBanquet: "Four-season banquet",
      detailBanquetEmpty: "No banquet set yet"
    },
    profile: {
      roleLabel: "Traveller",
      passportTitle: "Taste Passport",
      banquetLabel: "Four-season banquet",
      banquetEmpty: "No banquet set yet"
    },
    toast: {
      playerChanged: "Traveller updated: {name}",
      sortingDone: "Sorting complete — the first station's Taste Codex is open.",
      banquetDone: "The four-season banquet is set."
    }
  });
})();
