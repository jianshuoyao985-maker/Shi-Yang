/* =========================================================
   食养知味 · Xiao He hotline
   A local, rule-based cultural Q&A. It is not an external AI
   service and never gives diagnosis, dosage or treatment advice.
   ========================================================= */

window.AppData = window.AppData || {};

AppData.hotline = {
  topics: [
    {
      id: "homology",
      keywords: ["药食同源", "homology", "food medicine", "лекар", "гомолог", "medicina", "homologia", "औषधि", "भोजन"],
      question: {
        zh: "药食同源是什么意思？",
        en: "What does food-medicine homology mean?",
        ru: "Что означает «пища и лекарство имеют общий исток»?",
        pt: "O que significa a homologia entre alimento e medicina?",
        hi: "भोजन और औषधि की समानता का क्या अर्थ है?"
      },
      answer: {
        zh: "它说的是部分食物与药物在传统知识中有共同来源，并且一些物质被列入“按照传统既是食品又是中药材”的目录管理。它不等于“所有食物都能当药”，也不能代替医疗建议。",
        en: "It means that some foods and medicines share a background in traditional knowledge, and selected substances are managed in the catalogue of materials traditionally used as both food and Chinese medicinal materials. It does not mean every food is a medicine, and it never replaces medical advice.",
        ru: "Это означает, что часть продуктов и лекарств имеет общие истоки в традиционных знаниях, а отдельные вещества входят в официальный перечень «традиционно и пища, и лекарственное сырьё». Это не значит, что любая еда является лекарством, и не заменяет консультацию врача.",
        pt: "Significa que alguns alimentos e medicamentos compartilham uma base no conhecimento tradicional, e certas substâncias constam do catálogo de materiais tradicionalmente usados como alimento e como matéria medicinal chinesa. Não significa que todo alimento seja remédio nem substitui orientação médica.",
        hi: "इसका अर्थ है कि कुछ खाद्य और औषधियाँ पारंपरिक ज्ञान में साझा पृष्ठभूमि रखती हैं, और चुने हुए पदार्थ 'पारंपरिक रूप से भोजन और औषधि दोनों' सूची में हैं। इसका अर्थ यह नहीं कि हर भोजन औषधि है, और यह चिकित्सकीय सलाह का विकल्प नहीं है।"
      }
    },
    {
      id: "solar",
      keywords: ["节气", "solar", "24", "сезон", "солнеч", "solar term", "estaç", "मौसम", "सौर"],
      question: {
        zh: "二十四节气和吃饭有什么关系？",
        en: "How are the 24 solar terms connected to food?",
        ru: "Как 24 сезона связаны с едой?",
        pt: "Como os 24 períodos solares se ligam à comida?",
        hi: "24 सौर मौसम भोजन से कैसे जुड़े हैं?"
      },
      answer: {
        zh: "二十四节气是观察太阳周年运动、季节与物候变化形成的时间知识体系。它影响人们对食材上市、腌制、采收和节令餐桌的安排，但各地做法并不相同。",
        en: "The 24 solar terms are a time system built from observing the sun's annual movement, seasons and natural changes. They have shaped when people expect ingredients, preserve food and set seasonal tables, but customs differ from place to place.",
        ru: "24 сезона — система времени, основанная на наблюдении за годовым движением солнца, сезонами и природными изменениями. Она влияла на сбор, заготовки и сезонный стол, но обычаи различаются по регионам.",
        pt: "Os 24 períodos solares formam um sistema de tempo baseado na observação do movimento anual do sol, das estações e das mudanças naturais. Eles influenciam colheita, conservação e mesas sazonais, mas os costumes variam por região.",
        hi: "24 सौर मौसम सूर्य की वार्षिक गति, ऋतुओं और प्राकृतिक बदलावों पर आधारित समय-प्रणाली है। इसने सामग्री, संरक्षण और मौसमी भोजन को प्रभावित किया, पर रीतियाँ हर क्षेत्र में अलग हैं।"
      }
    },
    {
      id: "winter",
      keywords: ["冬至", "winter solstice", "dumpling", "tangyuan", "пельмен", "танъюань", "solstício", "dumplings", "शीतकाल", "डंपलिंग"],
      question: {
        zh: "冬至一定要吃饺子吗？",
        en: "Must everyone eat dumplings at the winter solstice?",
        ru: "Обязательно ли есть пельмени в зимнее солнцестояние?",
        pt: "Todos precisam comer dumplings no solstício de inverno?",
        hi: "क्या शीतकाल में सभी को डंपलिंग खानी चाहिए?"
      },
      answer: {
        zh: "不一定。部分地区有吃饺子的习俗，部分地区吃汤圆，也有地方吃羊肉汤或其他应节食物。冬至食俗有明显地域差异，不存在全国统一标准。",
        en: "No. Some regions eat dumplings, some eat tangyuan, and others prepare lamb soup or different seasonal foods. Winter-solstice customs vary clearly by region; there is no single national rule.",
        ru: "Нет. В одних регионах едят пельмени, в других — танъюань, в третьих — суп с бараниной или другие сезонные блюда. Обычаи заметно различаются, единого правила нет.",
        pt: "Não. Algumas regiões comem dumplings, outras comem tangyuan, e outras preparam sopa de cordeiro ou alimentos sazonais diferentes. Os costumes variam por região, sem regra nacional única.",
        hi: "नहीं। कुछ क्षेत्रों में डंपलिंग, कुछ में तांगयुआन, और कुछ में मटन सूप या अन्य मौसमी भोजन बनता है। रीतियाँ क्षेत्र से बदलती हैं, कोई एक राष्ट्रीय नियम नहीं।"
      }
    },
    {
      id: "ingredients",
      keywords: ["枸杞", "红枣", "姜", "goji", "jujube", "ginger", "годжи", "ююб", "имбир", "gengibre", "jujuba", "गोजी", "अदरक"],
      question: {
        zh: "枸杞、红枣和生姜在饮食里怎么用？",
        en: "How are goji, jujube and ginger used in food?",
        ru: "Как используют годжи, ююбу и имбирь в еде?",
        pt: "Como goji, jujuba e gengibre são usados na comida?",
        hi: "गोजी, बेर और अदरक भोजन में कैसे प्रयोग होते हैं?"
      },
      answer: {
        zh: "它们常见于茶饮、汤品、粥品和日常烹饪：枸杞常点缀茶汤，红枣常用于甜汤与炖煮，生姜多作调味。这里是饮食文化介绍，不提供用量或疗效建议。",
        en: "They often appear in teas, soups, congee and everyday cooking: goji in tea and broth, jujube in sweet soups and simmered dishes, ginger as a seasoning. This is food-culture information, not dosage or medical advice.",
        ru: "Они часто встречаются в чае, супах, кашах и повседневной кухне: годжи — в чае и бульонах, ююба — в сладких супах и тушёных блюдах, имбирь — как приправа. Это культурная справка, а не дозировка или лечение.",
        pt: "Eles aparecem em chás, sopas, congees e na cozinha diária: goji em chá e caldo, jujuba em sopas doces e cozidos, gengibre como tempero. É informação cultural, não dose ou orientação médica.",
        hi: "ये चाय, सूप, दलिया और रोज़ की रसोई में आते हैं: गोजी चाय और शोरबे में, बेर मीठे सूप और पकाए व्यंजनों में, अदरक मसाले के रूप में। यह सांस्कृतिक जानकारी है, मात्रा या चिकित्सा सलाह नहीं।"
      }
    },
    {
      id: "kitchen",
      keywords: ["食单", "小灶", "bowl", "kitchen", "рецепт", "кухн", "cozinha", "tigela", "रसोई", "कटोरी"],
      question: {
        zh: "四季小灶为什么没有唯一答案？",
        en: "Why is there no single right answer in the seasonal kitchen?",
        ru: "Почему на сезонной кухне нет единственного правильного ответа?",
        pt: "Por que não há uma única resposta certa na cozinha sazonal?",
        hi: "मौसमी रसोई में एक ही सही उत्तर क्यों नहीं है?"
      },
      answer: {
        zh: "因为小灶练习的是季节、食材与做法的文化组合，不是营养评分。星级只表示这一搭配与当季常见风味的契合度，你可以继续尝试不同组合。",
        en: "Because the kitchen is a cultural pairing exercise across season, ingredient and method, not a nutrition score. The stars only show how closely a combination follows common seasonal flavours; you can keep experimenting.",
        ru: "Потому что кухня — это культурное сочетание сезона, продукта и способа приготовления, а не оценка питания. Звёзды показывают лишь близость к частым сезонным вкусам; можно продолжать пробовать.",
        pt: "Porque a cozinha é um exercício cultural de combinar estação, ingrediente e método, não uma nota nutricional. As estrelas mostram apenas a proximidade com sabores sazonais comuns; continue experimentando.",
        hi: "क्योंकि रसोई मौसम, सामग्री और विधि का सांस्कृतिक संयोजन है, पोषण स्कोर नहीं। सितारे केवल सामान्य मौसमी स्वाद से निकटता दिखाते हैं; आप और संयोजन आज़मा सकते हैं।"
      }
    },
    {
      id: "medical",
      keywords: ["过敏", "medical", "doctor", "allergy", "врач", "аллерг", "médic", "alergia", "चिकित्सक", "एलर्जी"],
      question: {
        zh: "如果我对某种食材过敏怎么办？",
        en: "What if I have a food allergy?",
        ru: "Что делать при аллергии на продукт?",
        pt: "E se eu tiver alergia alimentar?",
        hi: "अगर मुझे किसी भोजन से एलर्जी है तो क्या करूँ?"
      },
      answer: {
        zh: "请以现场食材标识和工作人员说明为准；如有过敏史，请先告知工作人员并避免不确定的食材。本产品不提供诊断、处方或治疗建议。",
        en: "Follow the venue's ingredient labels and staff guidance. If you have an allergy history, tell the staff first and avoid ingredients you are unsure about. This product does not provide diagnosis, prescriptions or treatment advice.",
        ru: "Ориентируйтесь на маркировку продуктов и указания сотрудников. При аллергии сообщите персоналу и избегайте неясных ингредиентов. Продукт не даёт диагнозов, рецептов или лечения.",
        pt: "Siga os rótulos de ingredientes e a orientação da equipe. Se tiver histórico de alergia, avise a equipe e evite ingredientes incertos. Este produto não oferece diagnóstico, receita ou tratamento.",
        hi: "स्थल के सामग्री-लेबल और कर्मचारियों के निर्देशों का पालन करें। एलर्जी हो तो कर्मचारियों को पहले बताएँ और अनिश्चित सामग्री से बचें। यह उत्पाद निदान, पर्चा या उपचार नहीं देता।"
      }
    }
  ],
  labels: {
    title: {
      zh: "小禾文化热线",
      en: "Xiao He Culture Hotline",
      ru: "Культурная линия Сяо Хэ",
      pt: "Linha cultural Xiao He",
      hi: "शियाओ हे संस्कृति हेल्पलाइन"
    },
    subtitle: {
      zh: "本地文化问答 · 演示通话 · 不连接外部 AI",
      en: "Local cultural Q&A · demo call · no external AI",
      ru: "Локальные культурные вопросы · демо-звонок · без внешнего ИИ",
      pt: "Perguntas culturais locais · chamada demo · sem IA externa",
      hi: "स्थानीय सांस्कृतिक प्रश्न · डेमो कॉल · बाहरी AI नहीं"
    },
    prompt: {
      zh: "拨通后，可以问问小禾关于食材、节气或食养文化的问题。",
      en: "Call Xiao He and ask about ingredients, solar terms or food culture.",
      ru: "Позвоните Сяо Хэ и спросите о продуктах, сезонах или пищевой культуре.",
      pt: "Ligue para Xiao He e pergunte sobre ingredientes, períodos solares ou cultura alimentar.",
      hi: "शियाओ हे को कॉल करें और सामग्री, सौर मौसम या भोजन-संस्कृति पूछें।"
    },
    call: {
      zh: "拨通小禾热线",
      en: "Call Xiao He",
      ru: "Позвонить Сяо Хэ",
      pt: "Ligar para Xiao He",
      hi: "शियाओ हे को कॉल करें"
    },
    connected: {
      zh: "通话中 · 本地文化问答",
      en: "Connected · local culture line",
      ru: "На связи · локальная линия",
      pt: "Conectado · linha cultural local",
      hi: "जुड़े हुए · स्थानीय संस्कृति लाइन"
    },
    placeholder: {
      zh: "问问食材、节气或食养文化…",
      en: "Ask about ingredients, seasons or food culture…",
      ru: "Спросите о продуктах, сезонах или культуре…",
      pt: "Pergunte sobre ingredientes, estações ou cultura…",
      hi: "सामग्री, मौसम या संस्कृति के बारे में पूछें…"
    },
    send: {
      zh: "发送",
      en: "Send",
      ru: "Отправить",
      pt: "Enviar",
      hi: "भेजें"
    },
    fallback: {
      zh: "这个问题需要更具体的文化资料。你可以问：药食同源、二十四节气、冬至食俗、食材用法，或四季小灶。",
      en: "This needs a more specific cultural source. Try asking about food-medicine homology, the 24 solar terms, winter-solstice customs, ingredients, or the seasonal kitchen.",
      ru: "Нужен более конкретный культурный источник. Спросите о «пища и лекарство», 24 сезонах, зимнем солнцестоянии, продуктах или сезонной кухне.",
      pt: "Preciso de uma referência cultural mais específica. Pergunte sobre alimento e medicina, os 24 períodos solares, costumes do solstício, ingredientes ou a cozinha sazonal.",
      hi: "इसके लिए अधिक विशिष्ट सांस्कृतिक स्रोत चाहिए। भोजन-औषधि, 24 सौर मौसम, शीतकाल रीति, सामग्री या मौसमी रसोई पूछें।"
    },
    disclaimer: {
      zh: "回答来自内置文化资料，不是医疗建议，也不会连接网络或外部 AI。",
      en: "Answers come from built-in cultural notes. They are not medical advice and do not connect to the internet or an external AI.",
      ru: "Ответы основаны на встроенных культурных материалах. Это не медицинская консультация; соединения с интернетом или внешним ИИ нет.",
      pt: "As respostas vêm de notas culturais internas. Não são orientação médica e não acessam a internet nem uma IA externa.",
      hi: "उत्तर अंतर्निहित सांस्कृतिक सामग्री से हैं। ये चिकित्सा सलाह नहीं हैं और इंटरनेट या बाहरी AI से नहीं जुड़ते।"
    },
    end: {
      zh: "结束通话",
      en: "End call",
      ru: "Завершить",
      pt: "Encerrar",
      hi: "कॉल समाप्त"
    }
  }
};

window.HotlineData = AppData.hotline;
