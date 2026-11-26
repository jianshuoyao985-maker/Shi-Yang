/* =========================================================
   食养知味 · Ingredient data
   Descriptions focus on everyday food culture, shape and use.
   No medical claims are made.
   ========================================================= */

window.AppData = window.AppData || {};

AppData.ingredients = [
  {
    id: "goji",
    num: "01",
    name: { zh: "枸杞", en: "Goji Berry" },
    botanical: "Lycium barbarum",
    short: {
      zh: "小小的红色果实，常见于茶饮、汤品与粥品。",
      en: "A small red berry often seen in tea, soups and congee."
    },
    appearance: {
      zh: "成熟果实呈椭圆或长圆形，颜色从橙红到深红。鲜果饱满多汁，日常更常见的是干燥后的红色果干，表面有细密皱纹。",
      en: "The ripe fruit is oval or oblong, ranging from orange-red to deep red. Fresh berries are plump and juicy; the dried red berries seen in everyday cooking are more common and have a finely wrinkled surface."
    },
    origin: {
      zh: "枸杞是茄科植物的果实。中国西北地区，如宁夏、甘肃、青海等地，是常见的枸杞产区。",
      en: "Goji is the fruit of a plant in the nightshade family. Northwest China — including parts of Ningxia, Gansu and Qinghai — is known for growing it."
    },
    culture: {
      zh: "枸杞常出现在茶饮、汤品和粥品中。有人喜欢在泡茶时放几粒，也有人把它加入银耳汤、山药粥或炖煮的汤水里。它更多是一种日常食材，而不是“越多越好”的补品。",
      en: "Goji berries often appear in tea, soups and congee. Some people add a few to a pot of tea; others use them in white fungus soup, yam congee or slow-cooked broths. It is an everyday ingredient, not something to be consumed in ever-larger amounts."
    },
    knowledge: {
      zh: "“枸杞”这个名字在中国古代文献中早有出现。今天，它既是一种地方农产品，也常被当作带有东方意象的视觉符号：一小把红果，点在米白或青绿的餐桌上。",
      en: "The name “goji” appears in early Chinese written records. Today it is both a regional agricultural product and a recognisable visual symbol of the Chinese table — a handful of red berries against rice-white or jade-green."
    },
    quiz: {
      prompt: {
        zh: "哪一种食材常见于中国的茶饮、汤品和粥品，果实小而呈红色？",
        en: "Which ingredient, a small red fruit, is commonly used in Chinese tea, soups and congee?"
      },
      options: [
        { zh: "枸杞", en: "Goji Berry" },
        { zh: "莲子", en: "Lotus Seed" },
        { zh: "生姜", en: "Ginger" }
      ],
      correct: 0,
      explanation: {
        zh: "枸杞果实小而呈红色，常见于茶饮、汤品和粥品。这是日常饮食用法，不代表适合所有人，也不构成健康建议。",
        en: "Goji berries are small red fruits commonly used in tea, soups and congee. This describes everyday food use; it does not mean the ingredient suits everyone or constitutes health advice."
      }
    },
    source: {
      zh: "参考：中国饮食文化公开资料与常见食材介绍；具体历史与产区信息以权威出版物为准。",
      en: "Reference: public materials on Chinese food culture and common ingredient introductions. Consult authoritative publications for detailed history and production areas."
    },
    palette: ["#f6e7d8", "#b94b40", "#52796f"]
  },
  {
    id: "jujube",
    num: "02",
    name: { zh: "红枣", en: "Chinese Jujube" },
    botanical: "Ziziphus jujuba",
    short: {
      zh: "红褐色的小枣，常见于传统汤品、甜品和茶饮。",
      en: "A small reddish-brown date often used in soups, sweets and tea."
    },
    appearance: {
      zh: "红枣多呈椭圆形，成熟干燥后为红褐色，表皮有自然皱纹。果肉柔软，带甜味，中间有一枚坚硬的果核。",
      en: "Chinese jujubes are usually oval. Once ripe and dried they turn reddish-brown with natural wrinkles. The flesh is soft and sweet, with a hard stone in the centre."
    },
    origin: {
      zh: "枣树原产中国，栽培历史很长。黄河中下游及北方多地是传统产区，不同地方有各自的鲜枣和干枣品种。",
      en: "The jujube tree is native to China and has a long history of cultivation. The middle and lower reaches of the Yellow River and many northern areas are traditional production regions, each with local fresh and dried varieties."
    },
    culture: {
      zh: "红枣常见于传统汤品、甜品和茶饮。在一些地方的家常做法里，它会和银耳、莲子、桂圆一起煮成甜汤，也会被放进粥或炖汤中，为食物添一点自然的甜味。",
      en: "Chinese jujubes often appear in traditional soups, sweets and tea. In some regional home cooking they are simmered with white fungus, lotus seeds and longan into a sweet soup, or added to congee and broths for a little natural sweetness."
    },
    knowledge: {
      zh: "“枣”在中国饮食记录中出现得很早。因为“枣”与“早”同音，一些地方的婚俗会用红枣表达“早生贵子”的祝愿；这类习俗因地区和家庭而异。",
      en: "“Zao” (jujube) appears early in Chinese food records. Because it sounds like the word for “early”, some regional wedding customs use red jujubes to express good wishes. Such customs vary by place and family."
    },
    quiz: {
      prompt: {
        zh: "红枣在传统饮食中更常见于哪一组食物？",
        en: "In traditional food, Chinese jujubes are most commonly found in which group?"
      },
      options: [
        { zh: "汤品、甜品和茶饮", en: "Soups, sweets and tea" },
        { zh: "只用于凉拌菜", en: "Only cold dishes" },
        { zh: "只用于烘焙面包", en: "Only baked bread" }
      ],
      correct: 0,
      explanation: {
        zh: "红枣常见于传统汤品、甜品和茶饮。不同地区的搭配方式并不相同，这里介绍的是常见用法。",
        en: "Chinese jujubes commonly appear in traditional soups, sweets and tea. Pairings differ between regions; this describes common uses."
      }
    },
    source: {
      zh: "参考：中国饮食文化公开资料；红枣栽培与产区信息参考农业公开资料。",
      en: "Reference: public materials on Chinese food culture; cultivation and production information from public agricultural materials."
    },
    palette: ["#f3e1d0", "#a94338", "#c4a66a"]
  },
  {
    id: "yam",
    num: "03",
    name: { zh: "山药", en: "Chinese Yam" },
    botanical: "Dioscorea polystachya",
    short: {
      zh: "长圆柱形的根茎，常见于蒸制菜肴、汤品和粥品。",
      en: "A long cylindrical root often steamed, or used in soups and congee."
    },
    appearance: {
      zh: "山药是长圆柱形的地下根茎，外皮多为浅褐色，带有细根痕迹。削皮后肉质洁白、黏滑，切开后容易氧化变色。",
      en: "Chinese yam is a long, cylindrical underground root. Its skin is usually light brown with traces of fine roots. Peeled, the flesh is white and slightly slippery, and it oxidises quickly after cutting."
    },
    origin: {
      zh: "山药是薯蓣科植物的根茎，中国多地都有栽培。河南、山东、河北等地出产不同品种，其中一些地方品种较为知名。",
      en: "Chinese yam is the root of a plant in the Dioscorea family and is cultivated in many parts of China. Henan, Shandong and Hebei produce different varieties, some of which are well known locally."
    },
    culture: {
      zh: "山药常见于蒸制菜肴、汤品和粥品。它可以切段蒸熟后直接蘸食，也可以与排骨、鸡肉一起煲汤，或切碎放进米粥里。口感细腻，味道清淡，容易与其他食材搭配。",
      en: "Chinese yam is often steamed, or used in soups and congee. It can be steamed in sections and eaten with a simple dip, simmered with pork ribs or chicken, or chopped into rice congee. Its mild flavour and smooth texture pair easily with other ingredients."
    },
    knowledge: {
      zh: "山药在中文里有“山中之药”的字面联想，但它首先是一种常见的根茎类食物。不同品种的口感差异很大，有的粉糯，有的脆爽，适合的做法也不同。",
      en: "The Chinese name for yam carries a literal association with “medicine from the mountains”, yet it is first of all a common root vegetable. Varieties differ greatly in texture — some floury, some crisp — and suit different cooking methods."
    },
    quiz: {
      prompt: {
        zh: "山药的哪一个特点最符合它的日常烹饪方式？",
        en: "Which characteristic best matches how Chinese yam is commonly cooked?"
      },
      options: [
        { zh: "味道清淡，适合蒸、煮汤和煮粥", en: "Mild in flavour, suited to steaming, soups and congee" },
        { zh: "只能生吃，不能加热", en: "Only eaten raw, never cooked" },
        { zh: "主要用来制作饮料颜色", en: "Mainly used to colour drinks" }
      ],
      correct: 0,
      explanation: {
        zh: "山药味道清淡、口感细腻，常见于蒸制菜肴、汤品和粥品。具体做法因地区和家庭习惯而不同。",
        en: "Chinese yam has a mild flavour and smooth texture and is commonly steamed or used in soups and congee. Specific methods vary by region and family."
      }
    },
    source: {
      zh: "参考：中国常见食材与地方饮食公开资料；山药品种和产区信息参考农业公开资料。",
      en: "Reference: public materials on common Chinese ingredients and regional food; variety and production information from public agricultural materials."
    },
    palette: ["#eee7d5", "#8b7a5d", "#5f7d6a"]
  },
  {
    id: "lotus",
    num: "04",
    name: { zh: "莲子", en: "Lotus Seed" },
    botanical: "Nelumbo nucifera",
    short: {
      zh: "莲蓬中的种子，常见于甜品、汤品和粥品。",
      en: "The seed of the lotus pod, often used in sweets, soups and congee."
    },
    appearance: {
      zh: "莲子呈椭圆形或圆形，成熟干燥后为淡黄或乳白色，表面光滑。剥开后可看到两瓣子叶，中间有绿色的莲心，味道偏苦。",
      en: "Lotus seeds are oval or round, pale yellow to creamy white when dried, with a smooth surface. Inside the husk are two cotyledons around a green, slightly bitter plumule."
    },
    origin: {
      zh: "莲子来自莲，莲是多年生水生植物，中国南方湖泊和水乡广泛种植。湖南、江西、福建、浙江等地都有传统莲产区。",
      en: "Lotus seeds come from the lotus, a perennial aquatic plant widely grown in the lakes and water towns of southern China. Hunan, Jiangxi, Fujian and Zhejiang all have traditional lotus-growing areas."
    },
    culture: {
      zh: "莲子常见于甜品、汤品和粥品。在中秋月饼、八宝饭、银耳莲子羹等节令或家常食物中，都能见到它的身影。煮前常需浸泡，炖煮后口感粉糯。",
      en: "Lotus seeds often appear in sweets, soups and congee. They feature in festival and home foods such as mooncakes, eight-treasure rice and white fungus and lotus seed soup. They are usually soaked before cooking and become soft and floury when simmered."
    },
    knowledge: {
      zh: "在中国文化中，莲常被赋予清雅、自持的寓意。宋代文人周敦颐在《爱莲说》中写莲“出淤泥而不染”，这句话后来成为形容品格高洁的常见表达。",
      en: "In Chinese culture the lotus often symbolises purity and integrity. The Song-dynasty writer Zhou Dunyi wrote in “On the Love of the Lotus” that it rises from mud yet remains unstained — an image later widely used for noble character."
    },
    quiz: {
      prompt: {
        zh: "莲子最常出现在下列哪类食物中？",
        en: "Lotus seeds most often appear in which kind of food?"
      },
      options: [
        { zh: "甜品、汤品和粥品", en: "Sweets, soups and congee" },
        { zh: "咖啡和可可饮品", en: "Coffee and cocoa drinks" },
        { zh: "只用于生食沙拉", en: "Only raw salads" }
      ],
      correct: 0,
      explanation: {
        zh: "莲子常见于甜品、汤品和粥品，如银耳莲子羹、八宝饭等。具体做法因地区和节令而异。",
        en: "Lotus seeds often appear in sweets, soups and congee, such as white fungus and lotus seed soup or eight-treasure rice. Methods vary by region and season."
      }
    },
    source: {
      zh: "参考：中国饮食文化公开资料；《爱莲说》为宋代周敦颐作品，属公版文献。",
      en: "Reference: public materials on Chinese food culture; “On the Love of the Lotus” is a public-domain Song-dynasty text by Zhou Dunyi."
    },
    palette: ["#e7efe2", "#8ca684", "#b94b40"]
  },
  {
    id: "lily",
    num: "05",
    name: { zh: "百合", en: "Lily Bulb" },
    botanical: "Lilium",
    short: {
      zh: "层叠洁白的鳞茎，常见于部分地区的甜品和汤品。",
      en: "A layered white bulb used in sweets and soups in some regions."
    },
    appearance: {
      zh: "食用百合是百合属植物的鳞茎，由许多白色肉质鳞片层叠抱合而成，形状像一头蒜。鲜品洁白脆嫩，干品则呈淡黄色。",
      en: "Edible lily bulb is the scaly bulb of a lily plant, made of many white fleshy scales wrapped around one another, rather like a head of garlic. Fresh bulbs are white and crisp; dried ones are pale yellow."
    },
    origin: {
      zh: "百合属植物分布广泛，中国多地栽培食用百合。甘肃兰州、湖南龙山、江西万载等地以不同品种的百合闻名。",
      en: "Lilies grow widely, and edible varieties are cultivated in many parts of China. Lanzhou in Gansu, Longshan in Hunan and Wanzai in Jiangxi are known for different local varieties."
    },
    culture: {
      zh: "百合常见于部分地区的甜品和汤品，例如与莲子、银耳同煮的甜汤，或与西芹一起清炒。甘肃等地的鲜百合也常被蒸制或做成甜品。",
      en: "Lily bulbs appear in sweets and soups in some regions — for example, simmered with lotus seeds and white fungus, or stir-fried with celery. In Gansu and elsewhere, fresh bulbs are also steamed or made into desserts."
    },
    knowledge: {
      zh: "“百合”在中文里有“百年好合”的谐音联想，因此一些地方的婚庆场合会用百合表达祝愿。这是一种语言与民俗的结合，并非植物本身的文化含义。",
      en: "The Chinese name “baihe” echoes “a hundred years of harmony”, so some regional wedding customs use lilies to express good wishes. This is a play on words combined with local custom, not an inherent meaning of the plant."
    },
    quiz: {
      prompt: {
        zh: "关于百合的饮食文化，哪种表述更准确？",
        en: "Which statement about lily bulb in food culture is more accurate?"
      },
      options: [
        { zh: "在部分地区常见于甜品和汤品", en: "In some regions it is common in sweets and soups" },
        { zh: "全国各地都只用来做辣味火锅", en: "Everywhere it is used only in spicy hotpot" },
        { zh: "它不是食物，只用于观赏", en: "It is not a food and is only ornamental" }
      ],
      correct: 0,
      explanation: {
        zh: "百合在部分地区常见于甜品和汤品。中国饮食习俗存在地域差异，不宜用“全国统一”的方式描述。",
        en: "Lily bulb is common in sweets and soups in some regions. Chinese food customs vary by place and should not be described as nationally uniform."
      }
    },
    source: {
      zh: "参考：中国地方饮食与常见食材公开资料；兰州百合等地理标志信息参考公开农业资料。",
      en: "Reference: public materials on regional Chinese food and common ingredients; geographical indication information on Lanzhou lily from public agricultural materials."
    },
    palette: ["#f4efe4", "#d8cbb0", "#a98b5c"]
  },
  {
    id: "ginger",
    num: "06",
    name: { zh: "生姜", en: "Ginger" },
    botanical: "Zingiber officinale",
    short: {
      zh: "辛香的根茎，常作为调味食材用于烹饪和汤品。",
      en: "A pungent rhizome often used to season dishes and soups."
    },
    appearance: {
      zh: "生姜是姜科植物的地下根茎，表面呈浅黄褐色，有不规则的节和芽眼。切开后肉质淡黄，纤维明显，气味辛香。",
      en: "Ginger is the underground rhizome of a plant in the ginger family. Its surface is pale yellowish-brown with irregular nodes and buds. Cut open, the flesh is pale yellow, visibly fibrous and strongly aromatic."
    },
    origin: {
      zh: "姜原产于亚洲热带地区，中国南方多地有栽培。山东、四川、云南、广西等地都有不同规模的生姜产区。",
      en: "Ginger is native to tropical Asia and is cultivated in many parts of southern China. Shandong, Sichuan, Yunnan and Guangxi all have ginger-growing areas of different scales."
    },
    culture: {
      zh: "生姜常作为调味食材用于烹饪和汤品。炒菜时用它去腥增香，煮鱼汤或肉汤时放几片，也有人把姜丝加入茶饮。它通常用量不大，却会影响整道菜的气味。",
      en: "Ginger is commonly used to season cooking and soups. A few slices remove unwanted odours and add aroma to stir-fries, fish soups or meat broths, and shredded ginger may be added to tea. It is used in small amounts but can shape the aroma of a whole dish."
    },
    knowledge: {
      zh: "姜在中国饮食中出现得很早，既作调味，也作日常食材。民间有“冬吃萝卜夏吃姜”一类的说法，但这类俗语带有地方性和时代背景，不宜当作普遍适用的健康建议。",
      en: "Ginger appears early in Chinese food history, used both as a seasoning and as an everyday ingredient. Folk sayings about eating ginger in summer or radish in winter exist in some regions, but such sayings are local and historical rather than universally applicable health advice."
    },
    quiz: {
      prompt: {
        zh: "生姜在中国传统烹饪中最常见的角色是什么？",
        en: "What is ginger's most common role in traditional Chinese cooking?"
      },
      options: [
        { zh: "调味食材，用于去腥增香", en: "A seasoning used to reduce odours and add aroma" },
        { zh: "唯一的主食", en: "The only staple food" },
        { zh: "只用于制作甜品糖霜", en: "Used only for dessert icing" }
      ],
      correct: 0,
      explanation: {
        zh: "生姜常作为调味食材用于烹饪和汤品，用量通常不大。这是烹饪文化中的常见用法，不构成健康建议。",
        en: "Ginger is commonly used as a seasoning in cooking and soups, usually in small amounts. This is a common culinary use and does not constitute health advice."
      }
    },
    source: {
      zh: "参考：中国烹饪与饮食文化公开资料；生姜栽培与产区信息参考农业公开资料。",
      en: "Reference: public materials on Chinese cooking and food culture; cultivation and production information from public agricultural materials."
    },
    palette: ["#f2e7ce", "#c99743", "#6d7f5e"]
  }
];
