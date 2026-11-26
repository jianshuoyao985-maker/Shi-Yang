/* =========================================================
   食养知味 · Sample take-home shelf
   A demonstration pick-up list only. There is no real shop,
   price, stock, payment or fulfilment behind these items.
   ========================================================= */

window.AppData = window.AppData || {};

AppData.shop = {
  items: [
    {
      id: "pantry",
      mark: "谷",
      name: {
        zh: "四时食材小包",
        en: "Four-season pantry sachet",
        ru: "Сезонный набор продуктов",
        pt: "Saquinho de ingredientes das quatro estações",
        hi: "चार ऋतुओं की सामग्री थैली"
      },
      desc: {
        zh: "示例：小份枸杞、红枣与陈皮的闻香包，用于认识食材气味。",
        en: "Sample: a small smell-and-learn pouch of goji, jujube and dried citrus peel.",
        ru: "Пример: небольшой набор для знакомства с ароматами годжи, ююбы и сушёной цедры.",
        pt: "Exemplo: saquinho para conhecer aromas de goji, jujuba e casca de cítrico seca.",
        hi: "नमूना: गोजी, बेर और सूखे छिलके की सुगंध सीखने वाली छोटी थैली।"
      }
    },
    {
      id: "journal",
      mark: "记",
      name: {
        zh: "节气食养手账",
        en: "Seasonal food-culture journal",
        ru: "Дневник сезонной кухни",
        pt: "Caderno de cultura alimentar sazonal",
        hi: "मौसमी भोजन-संस्कृति डायरी"
      },
      desc: {
        zh: "示例：可带走的空白食单页，记录你观察到的食材与地方吃法。",
        en: "Sample: blank menu pages for recording the ingredients and local food customs you notice.",
        ru: "Пример: пустые страницы для записи продуктов и местных обычаев, которые вы заметили.",
        pt: "Exemplo: páginas em branco para registrar ingredientes e costumes locais que você observar.",
        hi: "नमूना: देखी गई सामग्री और स्थानीय भोजन-परंपराओं को लिखने के लिए खाली पन्ने।"
      }
    },
    {
      id: "tea-kit",
      mark: "茶",
      name: {
        zh: "茶饮闻香体验包",
        en: "Tea-aroma tasting kit",
        ru: "Набор для знакомства с ароматами чая",
        pt: "Kit de aromas de chá",
        hi: "चाय सुगंध अनुभव किट"
      },
      desc: {
        zh: "示例：茶样闻香卡与冲泡提示，具体茶样以场馆现场为准。",
        en: "Sample: tea-aroma cards and brewing prompts; actual teas depend on the venue.",
        ru: "Пример: карточки ароматов чая и подсказки по завариванию; чай зависит от площадки.",
        pt: "Exemplo: cartões de aroma e dicas de infusão; os chás dependem do local.",
        hi: "नमूना: चाय सुगंध कार्ड और बनाने के संकेत; वास्तविक चाय स्थल पर निर्भर है।"
      }
    }
  ]
};

window.Shop = (function () {
  "use strict";

  function itemById(id) {
    var list = AppData.shop.items;
    for (var i = 0; i < list.length; i += 1) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function name(item) {
    return item && window.I18n ? I18n.pick(item.name) : "";
  }

  function desc(item) {
    return item && window.I18n ? I18n.pick(item.desc) : "";
  }

  function count(state) {
    return (state && state.shopBag ? state.shopBag : []).length;
  }

  return {
    items: AppData.shop.items,
    itemById: itemById,
    name: name,
    desc: desc,
    count: count
  };
})();
