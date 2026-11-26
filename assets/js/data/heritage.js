/* =========================================================
   食养知味 · Heritage echoes for the seasonal kitchen
   Real traditional pairings, presented as cultural echoes.
   This is not a restoration of an ancient recipe, and it is
   not a nutrition or medical judgement.
   ========================================================= */

window.AppData = window.AppData || {};

AppData.heritage = {
  spring: {
    id: "spring",
    title: {
      zh: "百合山药羹",
      en: "Lily & Yam Broth",
      ru: "Суп из лилии и ямса",
      pt: "Caldo de lírio e inhame",
      hi: "लिली और याम का शोरबा"
    },
    source: {
      zh: "宋代《山家清供》记有以百合入馔；本页取百合与山药的日常搭配作文化联想。",
      en: "Song-dynasty Shanjia Qinggong records lily used in food. This page uses the everyday lily-and-yam pairing as a cultural echo, not a restored recipe.",
      ru: "В сунском сборнике «Шаньцзя цингун» упоминается лилия в кулинарии. Здесь пара «лилия и ямс» — культурная ассоциация, а не восстановленный рецепт.",
      pt: "A obra Song Shanjia Qinggong registra o uso culinário do lírio. Aqui, a dupla lírio e inhame é uma associação cultural, não uma receita restaurada.",
      hi: "सोंग काल की शानजिया चिंगोंग में लिली के भोजन-प्रयोग का उल्लेख है। यहाँ लिली और याम की जोड़ी सांस्कृतिक स्मृति है, पुनर्निर्मित व्यंजन नहीं।"
    },
    note: {
      zh: "春日的清润搭配，常见于家常羹汤。",
      en: "A light spring pairing often found in home-style broths.",
      ru: "Лёгкое весеннее сочетание, знакомое по домашним супам.",
      pt: "Uma combinação leve de primavera, comum em caldos caseiros.",
      hi: "वसंत की हल्की जोड़ी, अक्सर घर के शोरबे में।"
    },
    ingredients: ["yam", "lily"],
    methods: ["soup", "congee"]
  },
  summer: {
    id: "summer",
    title: {
      zh: "莲子百合汤",
      en: "Lotus Seed & Lily Soup",
      ru: "Суп из семян лотоса и лилии",
      pt: "Sopa de sementes de lótus e lírio",
      hi: "कमल बीज और लिली का सूप"
    },
    source: {
      zh: "莲子与百合是南方夏日甜汤中常见的组合，各地做法与甜度不同。",
      en: "Lotus seed and lily are a common summer sweet-soup pairing in southern China; recipes and sweetness vary by region.",
      ru: "Семена лотоса и лилия — частая летняя пара в сладких супах юга Китая; рецепты различаются по регионам.",
      pt: "Sementes de lótus e lírio formam uma dupla comum em sopas doces de verão no sul da China; as receitas variam.",
      hi: "दक्षिणी चीन में गर्मियों की मीठी सूप में कमल बीज और लिली आम जोड़ी है; विधियाँ क्षेत्र से बदलती हैं।"
    },
    note: {
      zh: "夏日晚餐后的一碗清甜，是许多地方的家常记忆。",
      en: "A gentle sweet bowl after a summer meal, remembered in many local kitchens.",
      ru: "Лёгкая сладкая чаша после летней трапезы — домашняя память многих мест.",
      pt: "Uma tigela doce e leve depois da refeição de verão, lembrada em muitas cozinhas.",
      hi: "गर्मियों के भोजन के बाद हल्की मीठी कटोरी, कई रसोइयों की स्मृति।"
    },
    ingredients: ["lotus", "lily"],
    methods: ["soup", "congee"]
  },
  autumn: {
    id: "autumn",
    title: {
      zh: "山药莲子羹",
      en: "Yam & Lotus Seed Broth",
      ru: "Суп из ямса и семян лотоса",
      pt: "Caldo de inhame e sementes de lótus",
      hi: "याम और कमल बीज का शोरबा"
    },
    source: {
      zh: "山药与莲子在多地秋日家常食养搭配中出现，常以羹、粥形式呈现。",
      en: "Yam and lotus seed appear together in autumn home cooking in many regions, often as a broth or congee.",
      ru: "Ямс и семена лотоса часто встречаются вместе в осенней домашней кухне разных регионов — в супе или каше.",
      pt: "Inhame e sementes de lótus aparecem juntos na cozinha caseira de outono em muitas regiões, em caldo ou congee.",
      hi: "शरद ऋतु के घरेलू भोजन में याम और कमल बीज कई क्षेत्रों में साथ आते हैं, अक्सर शोरबे या दलिया के रूप में।"
    },
    note: {
      zh: "秋收之后的温润一碗，重在食材本味。",
      en: "A soft bowl after the autumn harvest, letting the ingredients speak plainly.",
      ru: "Мягкая чаша после осеннего урожая, где главный вкус — сам продукт.",
      pt: "Uma tigela macia depois da colheita de outono, deixando os ingredientes falarem.",
      hi: "शरद फसल के बाद एक कोमल कटोरी, जिसमें सामग्री का स्वाद मुख्य है।"
    },
    ingredients: ["yam", "lotus"],
    methods: ["congee", "soup"]
  },
  winter: {
    id: "winter",
    title: {
      zh: "姜枣饮",
      en: "Ginger & Jujube Tea",
      ru: "Чай с имбирём и ююбой",
      pt: "Chá de gengibre e jujuba",
      hi: "अदरक और बेर की चाय"
    },
    source: {
      zh: "姜枣同煮是冬令民间饮食传统，不同地区会加入不同配料，配方并不统一。",
      en: "Simmering ginger with jujube is a winter folk-food tradition; different regions add different ingredients, so there is no single national recipe.",
      ru: "Имбирь с ююбой — зимняя народная традиция; в разных регионах добавляют разные продукты, единого рецепта нет.",
      pt: "Ferver gengibre com jujuba é uma tradição popular de inverno; cada região acrescenta ingredientes diferentes, sem receita nacional única.",
      hi: "अदरक और बेर को उबालना सर्दियों की लोक-परंपरा है; हर क्षेत्र में अलग सामग्री जुड़ती है, एक ही राष्ट्रीय विधि नहीं।"
    },
    note: {
      zh: "冬夜的一盏暖饮，是许多地方共同的冬日记忆。",
      en: "A warm cup on a winter night, a shared seasonal memory in many places.",
      ru: "Тёплая чашка зимним вечером — общая сезонная память многих мест.",
      pt: "Uma xícara quente numa noite de inverno, memória sazonal compartilhada.",
      hi: "सर्दी की रात में गरम कप, कई जगहों की साझा मौसमी स्मृति।"
    },
    ingredients: ["jujube", "ginger"],
    methods: ["tea", "soup"]
  }
};

window.Heritage = (function () {
  "use strict";

  function bySeason(seasonId) {
    return AppData.heritage[seasonId] || null;
  }

  function text(value) {
    return window.I18n ? I18n.pick(value) : (value && value.zh) || "";
  }

  function evaluate(dish) {
    var reference = bySeason(dish && dish.season);
    if (!reference) return null;
    var ids = (dish.ingredients || []).filter(function (id) {
      return reference.ingredients.indexOf(id) !== -1;
    });
    var methodMatch = reference.methods.indexOf(dish.method) !== -1;
    var score = 1;
    if (ids.length >= 1) score = 2;
    if (ids.length >= 2 && methodMatch) score = 3;
    var levelKey = score >= 3 ? "heritage.three" : score === 2 ? "heritage.two" : "heritage.one";
    return {
      reference: reference,
      title: text(reference.title),
      source: text(reference.source),
      note: text(reference.note),
      score: score,
      levelKey: levelKey,
      level: window.I18n ? I18n.t(levelKey) : ""
    };
  }

  return {
    bySeason: bySeason,
    evaluate: evaluate,
    text: text
  };
})();
