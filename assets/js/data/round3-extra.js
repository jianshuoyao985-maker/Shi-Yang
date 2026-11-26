/* =========================================================
   食养知味 · Third-round interface additions
   The free kitchen, heritage echo, take-home shelf and local
   culture hotline are labelled in all five interface languages.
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

  AppData.translations = AppData.translations || {};

  var packs = {
    zh: {
      guide: {
        call: "呼叫小禾",
        kitchen: "先选季节，再挑两到四味食材和一种做法。没有唯一答案，我只替你记下这碗的时令默契。"
      },
      challenge: {
        intro: "把前三个站点学到的知识串起来。完成三种互动并设下四季宴，即可生成你的探索成果。",
        completeText: "你已完成三种互动，并以四季宴收束了这趟旅程。最终徽章已解锁。",
        finalHint: "四种体验都已完成，点击生成探索成果。"
      },
      kitchen: {
        subtitle: "选一个季节，挑两到四味食材，盛一碗属于你的节气食单。",
        ingredientStep: "02 · 挑两到四味食材",
        selected: "已选 {done} / 4",
        methodStep: "04 · 选一种做法",
        prepStep: "03 · 切配备菜",
        prepHint: "依次点按每种食材，切好后再盛碗。",
        chop: "下刀切配",
        chopped: "已切好",
        needPrep: "还有 {n} 味食材没切好，先把它们切配完。",
        maxIngredients: "一碗最多四味，新的食材会替换最早的一味。",
        bowlHint: "选两到四味食材，碗里就会长出颜色。",
        bowlTip: "一季数味，便是你自己的餐桌。",
        methodTeaHint: "代茶饮只搭配枸杞、红枣和生姜；换一味食材，或换一种做法。",
        noteThree: "所选食材与当季的常见搭配相合。记住：这只是一种文化搭配，不是健康配方。",
        heritageTitle: "古谱回响",
        heritageEcho: "与这席传统搭配的呼应",
        heritageSource: "文化参照",
        freeNote: "食材、做法和切配都由你决定；星级只谈季节风味与古谱意象，不是营养或疗效评分。"
      },
      heritage: {
        one: "一点余韵",
        two: "气息相近",
        three: "古谱回响"
      },
      profile: {
        historyRole: "选择旅人身份 · {name}",
        historySorting: "完成食材分拣 · 四类归篮",
        historyBanquet: "设下四季宴 · {name}",
        passportTitle: "食味护照",
        roleLabel: "旅人身份",
        banquetLabel: "四季宴",
        banquetEmpty: "尚未设宴",
        dataRelics: "信物"
      },
      shop: {
        eyebrow: "TASTE SHELF · 示例好物",
        title: "把一味带回家",
        subtitle: "到馆选购清单 · 不连接真实支付",
        intro: "这里展示可以带走的示例文化好物。你可以先加入取货单，到合作场馆再按现场信息确认。",
        bag: "取货单 · {n} 件",
        add: "加入取货单",
        added: "已加入",
        remove: "移出取货单",
        checkout: "查看到馆取货单",
        empty: "取货单还是空的。",
        orderTitle: "到馆取货单（示例）",
        orderNote: "这不是订单、支付凭证或预约凭证。实际品类、库存与领取方式以合作场馆现场为准。",
        close: "关闭"
      },
      hotline: {
        label: "小禾文化热线",
        title: "给小禾打个电话",
        subtitle: "本地文化问答 · 不连接网络或外部 AI"
      }
    },
    en: {
      guide: {
        call: "Call Xiao He",
        kitchen: "Choose a season, two to four ingredients and a method. There is no single answer — I will simply note how the bowl meets the season."
      },
      challenge: {
        intro: "Bring together what you learned at the first three stations. Complete the three interactions and set the four-season banquet to generate your journey result.",
        completeText: "You've completed the three interactions and closed the journey with a four-season banquet. Your final badge is unlocked.",
        finalHint: "All four experiences are complete. Generate your journey result."
      },
      kitchen: {
        subtitle: "Choose a season, two to four ingredients and a method, then plate a bowl that belongs to you.",
        ingredientStep: "02 · Pick two to four ingredients",
        selected: "{done} of 4 chosen",
        methodStep: "04 · Choose a method",
        prepStep: "03 · Prep and chop",
        prepHint: "Tap each ingredient to chop it, then plate the bowl.",
        chop: "Chop",
        chopped: "Chopped",
        needPrep: "{n} ingredient(s) still need chopping.",
        maxIngredients: "Four ingredients fit in one bowl; a fifth replaces the earliest one.",
        bowlHint: "Pick two to four ingredients and watch colour arrive in the bowl.",
        bowlTip: "A few tastes from one season — that is your table.",
        methodTeaHint: "Tea infusions pair only with goji, jujube and ginger; change an ingredient or the method.",
        noteThree: "The chosen ingredients echo common seasonal pairings. Remember: this is a cultural pairing, not a health formula.",
        heritageTitle: "Heritage echo",
        heritageEcho: "Echo of a traditional pairing",
        heritageSource: "Cultural reference",
        freeNote: "You choose the ingredients, method and cut. The stars speak only of seasonal flavour and heritage imagery, not nutrition or medical effect."
      },
      heritage: {
        one: "A faint echo",
        two: "A close resonance",
        three: "A strong heritage echo"
      },
      profile: {
        historyRole: "Chose a traveller · {name}",
        historySorting: "Sorted ingredients into four baskets",
        historyBanquet: "Set the four-season banquet · {name}",
        passportTitle: "Taste Passport",
        roleLabel: "Traveller",
        banquetLabel: "Four-season banquet",
        banquetEmpty: "No banquet set yet",
        dataRelics: "Relics"
      },
      shop: {
        eyebrow: "TASTE SHELF · SAMPLE GOODS",
        title: "Take a taste home",
        subtitle: "Venue pick-up list · no real payment",
        intro: "These are sample cultural goods to take home. Add them to a pick-up list, then confirm details at a partner venue.",
        bag: "Pick-up list · {n}",
        add: "Add to list",
        added: "Added",
        remove: "Remove",
        checkout: "View pick-up slip",
        empty: "Your pick-up list is empty.",
        orderTitle: "Venue pick-up slip (sample)",
        orderNote: "This is not an order, payment receipt or booking. Actual items, stock and collection depend on the partner venue.",
        close: "Close"
      },
      hotline: {
        label: "Xiao He Culture Hotline",
        title: "Call Xiao He",
        subtitle: "Local cultural Q&A · no internet or external AI"
      }
    },
    ru: {
      guide: {
        call: "Позвонить Сяо Хэ",
        kitchen: "Выберите сезон, от двух до четырёх продуктов и способ приготовления. Единственного правильного ответа нет — я лишь отмечу, как чаша встречает сезон."
      },
      challenge: {
        intro: "Соберите знания первых трёх станций. Пройдите три испытания и накройте стол четырёх сезонов, чтобы получить итог путешествия.",
        completeText: "Вы прошли три испытания и завершили путь столом четырёх сезонов. Финальный знак открыт.",
        finalHint: "Все четыре этапа пройдены. Создайте итог путешествия."
      },
      kitchen: {
        subtitle: "Выберите сезон, от двух до четырёх продуктов и способ приготовления — и подайте свою чашу.",
        ingredientStep: "02 · Выберите от двух до четырёх продуктов",
        selected: "Выбрано {done} из 4",
        methodStep: "04 · Выберите способ приготовления",
        prepStep: "03 · Подготовка и нарезка",
        prepHint: "Нажмите на каждый продукт, чтобы нарезать его, затем подайте чашу.",
        chop: "Нарезать",
        chopped: "Нарезано",
        needPrep: "Ещё {n} продукт(а) нужно нарезать.",
        maxIngredients: "В чаше помещаются четыре продукта; пятый заменит первый.",
        bowlHint: "Выберите от двух до четырёх продуктов — и чаша оживёт красками.",
        bowlTip: "Несколько вкусов одного сезона — вот ваш стол.",
        methodTeaHint: "Травяной настой сочетается только с годжи, ююбой и имбирём; замените продукт или способ.",
        noteThree: "Выбранные продукты перекликаются с обычными сезонными сочетаниями. Помните: это культурное сочетание, а не лечебная формула.",
        heritageTitle: "Отзвук традиции",
        heritageEcho: "Перекличка с традиционным сочетанием",
        heritageSource: "Культурная справка",
        freeNote: "Продукты, способ и нарезку выбираете вы. Звёзды говорят только о сезонном вкусе и культурном образе, а не о питании или лечении."
      },
      heritage: { one: "Слабый отзвук", two: "Близкое созвучие", three: "Сильный отзвук традиции" },
      profile: {
        historyRole: "Выбран образ путешественника · {name}",
        historySorting: "Продукты разложены по четырём корзинам",
        historyBanquet: "Накрыт стол четырёх сезонов · {name}",
        passportTitle: "Паспорт вкусов",
        roleLabel: "Образ путешественника",
        banquetLabel: "Стол четырёх сезонов",
        banquetEmpty: "Стол ещё не накрыт",
        dataRelics: "Печати"
      },
      shop: {
        eyebrow: "TASTE SHELF · ПРИМЕРЫ",
        title: "Заберите вкус с собой",
        subtitle: "Список получения на месте · без реальной оплаты",
        intro: "Это примеры культурных товаров. Добавьте их в список, а детали уточните на площадке.",
        bag: "Список · {n}",
        add: "Добавить",
        added: "Добавлено",
        remove: "Убрать",
        checkout: "Открыть список",
        empty: "Список пока пуст.",
        orderTitle: "Лист получения (пример)",
        orderNote: "Это не заказ, чек или бронь. Наличие и выдача зависят от площадки.",
        close: "Закрыть"
      },
      hotline: {
        label: "Культурная линия Сяо Хэ",
        title: "Позвонить Сяо Хэ",
        subtitle: "Локальные вопросы о культуре · без интернета и внешнего ИИ"
      }
    },
    pt: {
      guide: {
        call: "Ligar para Xiao He",
        kitchen: "Escolha uma estação, de dois a quatro ingredientes e um modo de preparo. Não há resposta única — apenas registro como a tigela encontra a estação."
      },
      challenge: {
        intro: "Reúna o que aprendeu nas três primeiras estações. Conclua as três interações e ponha a mesa das quatro estações para gerar o resultado da jornada.",
        completeText: "Você concluiu as três interações e encerrou a jornada com a mesa das quatro estações. Seu selo final foi desbloqueado.",
        finalHint: "As quatro experiências estão completas. Gere o resultado da sua jornada."
      },
      kitchen: {
        subtitle: "Escolha uma estação, de dois a quatro ingredientes e um método, e monte uma tigela que seja sua.",
        ingredientStep: "02 · Escolha de dois a quatro ingredientes",
        selected: "{done} de 4 escolhidos",
        methodStep: "04 · Escolha um método",
        prepStep: "03 · Preparar e cortar",
        prepHint: "Toque em cada ingrediente para cortar e depois monte a tigela.",
        chop: "Cortar",
        chopped: "Cortado",
        needPrep: "{n} ingrediente(s) ainda precisam ser cortados.",
        maxIngredients: "Cabem quatro ingredientes na tigela; o quinto substitui o primeiro.",
        bowlHint: "Escolha de dois a quatro ingredientes e veja a cor chegar à tigela.",
        bowlTip: "Alguns sabores de uma estação — essa é a sua mesa.",
        methodTeaHint: "A infusão combina apenas com goji, jujuba e gengibre; troque um ingrediente ou o método.",
        noteThree: "Os ingredientes escolhidos dialogam com combinações sazonais comuns. Lembre-se: é uma combinação cultural, não uma fórmula de saúde.",
        heritageTitle: "Eco da tradição",
        heritageEcho: "Ressonância com uma combinação tradicional",
        heritageSource: "Referência cultural",
        freeNote: "Você escolhe ingredientes, método e corte. As estrelas falam apenas de sabor sazonal e imagem cultural, não de nutrição ou efeito medicinal."
      },
      heritage: { one: "Um eco tênue", two: "Ressonância próxima", three: "Forte eco tradicional" },
      profile: {
        historyRole: "Viajante escolhido · {name}",
        historySorting: "Ingredientes organizados em quatro cestos",
        historyBanquet: "Mesa das quatro estações posta · {name}",
        passportTitle: "Passaporte de sabores",
        roleLabel: "Viajante",
        banquetLabel: "Mesa das quatro estações",
        banquetEmpty: "Nenhuma mesa posta",
        dataRelics: "Selos"
      },
      shop: {
        eyebrow: "TASTE SHELF · AMOSTRAS",
        title: "Leve um sabor para casa",
        subtitle: "Lista de retirada no local · sem pagamento real",
        intro: "Estes são exemplos de produtos culturais. Adicione à lista e confirme os detalhes no local parceiro.",
        bag: "Lista · {n}",
        add: "Adicionar",
        added: "Adicionado",
        remove: "Remover",
        checkout: "Ver lista de retirada",
        empty: "Sua lista está vazia.",
        orderTitle: "Comprovante de retirada (exemplo)",
        orderNote: "Isto não é pedido, pagamento ou reserva. Itens e retirada dependem do local parceiro.",
        close: "Fechar"
      },
      hotline: {
        label: "Linha cultural Xiao He",
        title: "Ligar para Xiao He",
        subtitle: "Perguntas culturais locais · sem internet ou IA externa"
      }
    },
    hi: {
      guide: {
        call: "शियाओ हे को कॉल करें",
        kitchen: "ऋतु, दो से चार सामग्री और बनाने की विधि चुनें। कोई एक सही उत्तर नहीं — मैं बस लिखूँगा कि कटोरी ऋतु से कैसे मिलती है।"
      },
      challenge: {
        intro: "पहले तीन स्टेशनों में सीखी बातें जोड़ें। तीन गतिविधियाँ पूरी करें और चार ऋतुओं की दावत सजाएँ, फिर अपना यात्रा परिणाम बनाएँ।",
        completeText: "आपने तीन गतिविधियाँ पूरी कीं और चार ऋतुओं की दावत से यात्रा समेटी। अंतिम बैज खुल गया।",
        finalHint: "चारों अनुभव पूरे हुए। अपना यात्रा परिणाम बनाएँ।"
      },
      kitchen: {
        subtitle: "एक ऋतु, दो से चार सामग्री और एक विधि चुनें, फिर अपनी कटोरी सजाएँ।",
        ingredientStep: "02 · दो से चार सामग्री चुनें",
        selected: "4 में से {done} चुने",
        methodStep: "04 · बनाने की विधि चुनें",
        prepStep: "03 · काट-छाँट और तैयारी",
        prepHint: "हर सामग्री पर टैप करके काटें, फिर कटोरी सजाएँ।",
        chop: "काटें",
        chopped: "कट गया",
        needPrep: "अभी {n} सामग्री काटनी बाकी है।",
        maxIngredients: "एक कटोरी में चार सामग्री आती हैं; पाँचवीं पहली को बदल देगी।",
        bowlHint: "दो से चार सामग्री चुनें और कटोरी में रंग भरते देखें।",
        bowlTip: "एक ऋतु के कुछ स्वाद — यही आपकी मेज़ है।",
        methodTeaHint: "हर्बल चाय केवल गोजी, जुजुब और अदरक के साथ मेल खाती है; सामग्री या विधि बदलें।",
        noteThree: "चुनी गई सामग्री मौसमी जोड़ों की सामान्य परंपरा से मेल खाती है। याद रखें: यह सांस्कृतिक जोड़ है, स्वास्थ्य का नुस्ख़ा नहीं।",
        heritageTitle: "परंपरा की प्रतिध्वनि",
        heritageEcho: "पारंपरिक जोड़ी से जुड़ाव",
        heritageSource: "सांस्कृतिक संदर्भ",
        freeNote: "सामग्री, विधि और कटाई आप चुनते हैं। सितारे केवल मौसमी स्वाद और सांस्कृतिक भाव बताते हैं, पोषण या चिकित्सा नहीं।"
      },
      heritage: { one: "हल्की प्रतिध्वनि", two: "निकट जुड़ाव", three: "गहरी पारंपरिक प्रतिध्वनि" },
      profile: {
        historyRole: "यात्री पहचान चुनी · {name}",
        historySorting: "सामग्री चार टोकरियों में रखी",
        historyBanquet: "चार ऋतुओं की दावत सजी · {name}",
        passportTitle: "स्वाद पासपोर्ट",
        roleLabel: "यात्री",
        banquetLabel: "चार ऋतुओं की दावत",
        banquetEmpty: "अभी कोई दावत नहीं",
        dataRelics: "चिह्न"
      },
      shop: {
        eyebrow: "TASTE SHELF · नमूना",
        title: "स्वाद घर ले जाएँ",
        subtitle: "स्थल से लेने की सूची · वास्तविक भुगतान नहीं",
        intro: "ये सांस्कृतिक वस्तुओं के नमूने हैं। सूची में जोड़ें और स्थल पर विवरण जाँचें।",
        bag: "सूची · {n}",
        add: "सूची में जोड़ें",
        added: "जुड़ गया",
        remove: "हटाएँ",
        checkout: "लेने की पर्ची देखें",
        empty: "सूची खाली है।",
        orderTitle: "स्थल लेने की पर्ची (नमूना)",
        orderNote: "यह ऑर्डर, भुगतान या बुकिंग नहीं है। वस्तु और वितरण साझेदार स्थल पर निर्भर हैं।",
        close: "बंद करें"
      },
      hotline: {
        label: "शियाओ हे संस्कृति हेल्पलाइन",
        title: "शियाओ हे को कॉल करें",
        subtitle: "स्थानीय सांस्कृतिक प्रश्न · इंटरनेट या बाहरी AI नहीं"
      }
    }
  };

  Object.keys(packs).forEach(function (code) {
    AppData.translations[code] = AppData.translations[code] || {};
    merge(AppData.translations[code], packs[code]);
  });
})();
