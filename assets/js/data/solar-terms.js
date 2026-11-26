/* =========================================================
   食养知味 · Solar term and seasonal food data
   Seasonal customs are described with regional variation.
   ========================================================= */

window.AppData = window.AppData || {};

AppData.solarTerms = {
  intro: {
    zh: "二十四节气是中国古人观察太阳周年运动、认识季节与物候变化而形成的时间知识体系。2016年，二十四节气被列入联合国教科文组织人类非物质文化遗产代表作名录。",
    en: "The 24 solar terms form a traditional time system developed by observing the sun's annual movement, the seasons and changes in nature. In 2016 the system was inscribed on UNESCO's Representative List of the Intangible Cultural Heritage of Humanity."
  },
  winterCase: {
    title: {
      zh: "冬至的一桌两味",
      en: "One winter solstice, different tables"
    },
    text: {
      zh: "中国不同地区的冬至饮食习俗有所不同，例如部分北方地区有吃饺子的习俗，部分南方地区有吃汤圆的习俗；也有地方喝羊肉汤或准备其他应节食物。这些差异与地方物产、气候和家庭传统有关，并不存在全国统一的标准。",
      en: "Winter solstice food customs differ across China. In some northern regions people eat dumplings; in some southern regions they eat tangyuan; elsewhere lamb soup or other seasonal foods may appear. These differences reflect local produce, climate and family traditions. There is no single national standard."
    }
  },
  seasons: [
    {
      id: "spring",
      order: 1,
      name: { zh: "春季", en: "Spring" },
      short: { zh: "春", en: "Spring" },
      terms: {
        zh: ["立春", "雨水", "惊蛰", "春分", "清明", "谷雨"],
        en: ["Beginning of Spring", "Rain Water", "Awakening of Insects", "Spring Equinox", "Clear and Bright", "Grain Rain"]
      },
      intro: {
        zh: "春天万物生发，饮食上常强调“尝鲜”。在江南等地，清明前后的青团是常见的节令食物；北方一些地方则有立春吃春饼的习惯。",
        en: "Spring is a season of growth, and food traditions often emphasise freshness. In parts of the Jiangnan region, green rice balls (qingtuan) are common around Qingming; in some northern areas, spring pancakes are eaten at the Beginning of Spring."
      },
      foods: {
        zh: ["春饼", "青团", "春笋", "荠菜"],
        en: ["spring pancakes", "green rice balls", "spring bamboo shoots", "shepherd's purse"]
      },
      foodNote: {
        zh: "春季饮食习俗以地方物产为基础。春饼、青团、春笋等食物在不同地区的做法和食用时间并不相同。",
        en: "Spring food customs are rooted in local produce. Spring pancakes, green rice balls and bamboo shoots are prepared and eaten differently in different regions."
      },
      story: {
        zh: "春饼卷起时令蔬菜：一些北方地区在立春前后用薄饼卷菜，寓意迎接春天。",
        en: "Spring pancakes with seasonal vegetables: in some northern areas, thin pancakes are rolled around fresh vegetables around the Beginning of Spring."
      },
      storyTitle: { zh: "春 · 立春尝鲜", en: "Spring · A first taste of the year" },
      matchKey: "spring"
    },
    {
      id: "summer",
      order: 2,
      name: { zh: "夏季", en: "Summer" },
      short: { zh: "夏", en: "Summer" },
      terms: {
        zh: ["立夏", "小满", "芒种", "夏至", "小暑", "大暑"],
        en: ["Beginning of Summer", "Grain Buds", "Grain in Ear", "Summer Solstice", "Minor Heat", "Major Heat"]
      },
      intro: {
        zh: "夏季天气炎热，新鲜瓜果和清淡食物常见于餐桌。江南部分地区有“立夏尝新”的习俗；夏至吃面则见于一些地区，寓意顺遂。",
        en: "Summer is hot, and fresh produce and lighter dishes often appear at the table. In parts of Jiangnan there are “first taste of summer” customs at the Beginning of Summer; eating noodles at the Summer Solstice is found in some regions."
      },
      foods: {
        zh: ["夏至面", "绿豆汤", "莲子", "时令瓜果"],
        en: ["summer solstice noodles", "mung bean soup", "lotus seeds", "seasonal melons and fruit"]
      },
      foodNote: {
        zh: "夏季饮食习俗强调消暑与时令。绿豆汤、莲子羹等食物常见于家庭餐桌，但具体做法和食用习惯因地区而异。",
        en: "Summer food customs often focus on cooling and seasonal produce. Mung bean soup and lotus seed soup are common home dishes, with recipes and habits varying by region."
      },
      story: {
        zh: "夏至面：一些地区在夏至吃凉面或汤面，把新麦与盛夏的餐桌联系起来。",
        en: "Summer solstice noodles: in some regions, cold or hot noodles are eaten at the Summer Solstice, connecting the new wheat harvest with the midsummer table."
      },
      storyTitle: { zh: "夏 · 夏至尝面", en: "Summer · Noodles at midsummer" },
      matchKey: "summer"
    },
    {
      id: "autumn",
      order: 3,
      name: { zh: "秋季", en: "Autumn" },
      short: { zh: "秋", en: "Autumn" },
      terms: {
        zh: ["立秋", "处暑", "白露", "秋分", "寒露", "霜降"],
        en: ["Beginning of Autumn", "End of Heat", "White Dew", "Autumn Equinox", "Cold Dew", "Frost's Descent"]
      },
      intro: {
        zh: "秋天是收获的季节。一些地区有“贴秋膘”的说法，会在立秋前后吃较丰盛的肉食；中秋时节，月饼和桂花食品也常出现在家庭餐桌上。",
        en: "Autumn is a harvest season. In some regions, richer meat dishes are eaten around the Beginning of Autumn; at Mid-Autumn, mooncakes and osmanthus-flavoured foods often appear on family tables."
      },
      foods: {
        zh: ["月饼", "桂花糕", "秋梨", "莲藕"],
        en: ["mooncakes", "osmanthus cake", "autumn pears", "lotus root"]
      },
      foodNote: {
        zh: "秋季食物常与丰收、团圆相关。月饼属于中秋节的节令食品，并不是二十四节气之一的专属食物。",
        en: "Autumn foods are often linked to harvest and reunion. Mooncakes belong to the Mid-Autumn Festival rather than to one solar term specifically."
      },
      story: {
        zh: "桂花与中秋：秋季桂花开放，一些地方用桂花做糕、酿酒，把花香带进团圆餐桌。",
        en: "Osmanthus and Mid-Autumn: osmanthus blooms in autumn, and some regions use it in cakes or wine, bringing its fragrance to reunion meals."
      },
      storyTitle: { zh: "秋 · 桂香团圆", en: "Autumn · Fragrance and reunion" },
      matchKey: "autumn"
    },
    {
      id: "winter",
      order: 4,
      name: { zh: "冬季", en: "Winter" },
      short: { zh: "冬", en: "Winter" },
      terms: {
        zh: ["立冬", "小雪", "大雪", "冬至", "小寒", "大寒"],
        en: ["Beginning of Winter", "Minor Snow", "Major Snow", "Winter Solstice", "Minor Cold", "Major Cold"]
      },
      intro: {
        zh: "冬季寒冷，热汤、炖菜和节令食物常见于餐桌。冬至尤其能体现地域差异：部分地区吃饺子，部分地区吃汤圆，也有地方喝羊肉汤。",
        en: "Winter is cold, and hot soups, stews and seasonal foods are common. The winter solstice shows especially clear regional differences: some places eat dumplings, some eat tangyuan, and others have lamb soup."
      },
      foods: {
        zh: ["饺子", "汤圆", "羊肉汤", "腊八粥"],
        en: ["dumplings", "tangyuan", "lamb soup", "Laba porridge"]
      },
      foodNote: {
        zh: "冬至食俗因地区而异。饺子、汤圆、羊肉汤等都可能出现在不同地方的冬至餐桌上；腊八粥则与腊八节相关。",
        en: "Winter solstice food customs vary by region. Dumplings, tangyuan and lamb soup may all appear in different places; Laba porridge is associated with the Laba Festival."
      },
      story: {
        zh: "冬至的一桌两味：北方部分地区吃饺子，南方部分地区吃汤圆，也有地方准备羊肉汤或其他应节食物。",
        en: "Two tastes at the winter solstice: some northern regions eat dumplings, some southern regions eat tangyuan, and elsewhere lamb soup or other seasonal foods are prepared."
      },
      storyTitle: { zh: "冬 · 冬至一桌", en: "Winter · A winter solstice table" },
      matchKey: "winter"
    }
  ],
  matching: {
    title: { zh: "季节 · 节气 · 故事", en: "Season · Solar Term · Story" },
    seasons: [
      { key: "spring", label: { zh: "春 · 立春", en: "Spring · Beginning of Spring" } },
      { key: "summer", label: { zh: "夏 · 夏至", en: "Summer · Summer Solstice" } },
      { key: "autumn", label: { zh: "秋 · 秋分", en: "Autumn · Autumn Equinox" } },
      { key: "winter", label: { zh: "冬 · 冬至", en: "Winter · Winter Solstice" } }
    ],
    explanations: {
      spring: {
        zh: "立春前后，一些北方地区有吃春饼的习俗，用薄饼卷起时令蔬菜，迎接春天。",
        en: "Around the Beginning of Spring, some northern regions eat spring pancakes, rolling seasonal vegetables in thin pancakes to welcome the new season."
      },
      summer: {
        zh: "夏至时节，一些地区有吃面的习俗，新麦与盛夏的餐桌由此联系起来。",
        en: "At the Summer Solstice, some regions eat noodles, connecting the new wheat harvest with the midsummer table."
      },
      autumn: {
        zh: "秋分前后是收获时节，一些地方用桂花制作糕点，把秋日的香气带进家庭餐桌。",
        en: "Around the Autumn Equinox, harvest season, some places use osmanthus in cakes, bringing autumn fragrance to the family table."
      },
      winter: {
        zh: "冬至食俗存在地域差异：部分地区吃饺子，部分地区吃汤圆，也有地方喝羊肉汤。",
        en: "Winter solstice food customs vary by region: some places eat dumplings, some eat tangyuan, and others have lamb soup."
      }
    }
  },
  sources: [
    {
      zh: "联合国教科文组织：二十四节气——中国人通过观察太阳周年运动而形成的时间知识体系及其实践（2016年列入人类非物质文化遗产代表作名录）。",
      en: "UNESCO: The Twenty-Four Solar Terms, knowledge of time and practices developed in China through observation of the sun's annual motion (inscribed in 2016)."
    },
    {
      zh: "中国农业博物馆及公开文化资料中关于二十四节气的科普介绍。",
      en: "Public educational materials on the 24 solar terms from the China Agricultural Museum and other public cultural sources."
    },
    {
      zh: "关于冬至南北饮食差异的公开文化报道与民俗资料；本页仅作概括性、地区化表述。",
      en: "Public cultural reporting and folklore materials on regional winter solstice food differences; this page gives a general, region-specific summary only."
    }
  ]
};
