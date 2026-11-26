/* =========================================================
   食养知味 · Third-round language overlays
   The three additional BRICS language packs are generated in
   separate files. This small overlay covers the third-round
   interface, badge labels and kitchen vocabulary that were
   added after those packs were written.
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

  var extras = {
    ru: {
      badges: {
        "ingredient-explorer": {
          name: "Первооткрыватель ингредиентов",
          subtitle: "INGREDIENT EXPLORER",
          description: "Пройдите станцию ингредиентов и познакомьтесь как минимум с четырьмя традиционными продуктами."
        },
        "solar-term-explorer": {
          name: "Исследователь сезонов",
          subtitle: "SOLAR TERM EXPLORER",
          description: "Прочитайте заметки о четырёх сезонах и завершите сопоставление сезонов и историй."
        },
        "food-culture-explorer": {
          name: "Знаток пищевой культуры",
          subtitle: "FOOD CULTURE EXPLORER",
          description: "Пройдите культурные испытания и уловите контекст традиционной культуры питания."
        }
      },
      kitchenSeasons: { spring: "Весна", summer: "Лето", autumn: "Осень", winter: "Зима" },
      kitchenMethods: { congee: "Каша", soup: "Суп", tea: "Чай" },
      ui: {
        language: {
          title: "Выберите язык",
          subtitle: "Выберите язык, на котором вам удобнее исследовать.",
          current: "Текущий язык",
          switch: "Сменить язык"
        },
        player: {
          eyebrow: "ВАШ ПУТНИК",
          title: "Выберите образ путешественника",
          subtitle: "Это путешествие ведёт Сяо Хэ, но глаза — ваши.",
          hint: "Образ меняет только повествование и титул, а не задания и баллы.",
          current: "Текущий образ: {name}",
          changed: "Образ обновлён: {name}",
          roleWandererName: "Искатель вкусов",
          roleWandererDesc: "Идти за ароматами и сезонами, собирая вкусы дороги.",
          roleArchivistName: "Хранитель четырёх сезонов",
          roleArchivistDesc: "Записывать, откуда пришёл продукт, как его готовят и что любят в разных местах.",
          roleEnvoyName: "Посол за столом",
          roleEnvoyDesc: "Рассказывать о китайском вкусе далёким гостям и приносить их взгляд на кухню.",
          passportTitle: "Паспорт вкусов",
          passportHint: "Каждая из четырёх станций оставляет печать."
        },
        passport: {
          eyebrow: "ПАСПОРТ ВКУСОВ",
          title: "Паспорт вкусов",
          role: "Образ путешественника",
          relics: "Печати",
          progress: "{done} / 4",
          next: "Следующая: {name}",
          complete: "Все четыре печати собраны",
          hint: "Каждая пройденная станция оставляет печать."
        },
        relic: {
          ingredients: "Свиток ингредиентов",
          solar: "Круг сезонов",
          culture: "Заметка о пищевой культуре",
          challenge: "Меню четырёх сезонов",
          earned: "Получено",
          locked: "Закрыто"
        },
        sorting: {
          eyebrow: "ПРАКТИЧЕСКОЕ ЗАДАНИЕ",
          title: "Сбор и сортировка",
          subtitle: "Верните шесть ингредиентов в правильные корзины.",
          intro: "Сначала выберите продукт, затем корзину. Это не экзамен, а способ узнать их заново.",
          progress: "Размещено {done} / 6",
          selected: "Выбрано: {name}",
          pickHint: "Сначала выберите продукт, затем корзину.",
          chooseBasket: "Выберите корзину",
          fruit: "Плоды",
          root: "Корни",
          seed: "Семена",
          bulb: "Луковицы",
          fruitHint: "Плод развивается из цветка и часто хранит семена.",
          rootHint: "Корнеплоды растут в земле и служат растению запасом.",
          seedHint: "Семя — начало нового растения; его часто сушат.",
          bulbHint: "Луковица собрана из плотных сочных чешуй.",
          correctTitle: "Верно",
          correctText: "{name} относится к категории «{category}».",
          wrongTitle: "Посмотрите ещё раз",
          wrongText: "{name} не относится к категории «{category}». {hint}",
          doneTitle: "Сортировка завершена",
          doneText: "Все шесть продуктов на месте. Свиток первой станции раскрыт.",
          task: "Пройдите не менее четырёх интерактивов и разложите шесть ингредиентов.",
          guide: "Сяо Хэ пододвигает корзины: сначала форма, потом — где это растёт."
        },
        banquet: {
          eyebrow: "СТОЛ ЧЕТЫРЁХ СЕЗОНОВ",
          title: "Меню четырёх сезонов",
          subtitle: "Соберите всё, что дали четыре станции, за одним столом.",
          intro: "Возьмите сезон, главный продукт и заметку о пищевой культуре, добавьте блюдо из кухни — и соберите свой стол.",
          locked: "Стол откроется после трёх культурных испытаний.",
          stepSeason: "01 · Выберите сезон",
          stepIngredient: "02 · Выберите главный продукт",
          stepPrinciple: "03 · Возьмите заметку",
          stepDish: "04 · Добавьте блюдо",
          seasonHint: "Выберите время года из четырёх сезонов.",
          ingredientHint: "Выберите главный продукт из своего свитка.",
          principleHint: "Выберите мысль о еде, которую хотите взять с собой.",
          dishHint: "Возьмите последнее блюдо из кухни:",
          noDish: "Блюда ещё нет. Сначала приготовьте его на кухне.",
          goKitchen: "На кухню за блюдом",
          open: "Открыть стол",
          again: "Собрать другой стол",
          needSeason: "Сначала выберите сезон.",
          needIngredient: "Теперь выберите главный продукт.",
          needPrinciple: "Возьмите одну заметку о пищевой культуре.",
          principleSeasonalName: "Есть по сезону",
          principleSeasonalDesc: "Строить стол вслед за сезоном — распространённая идея традиционной пищевой культуры.",
          principleRegionalName: "У каждого места свой вкус",
          principleRegionalDesc: "В один сезон в разных местах едят по-разному; нельзя сводить всё к одному обычаю.",
          principleContextName: "У культуры еды есть границы",
          principleContextDesc: "Идея «еда и лекарство из одного истока» имеет культурный контекст и границы; она не заменяет медицинскую консультацию.",
          resultEyebrow: "ВАШ СТОЛ",
          resultTitle: "Стол четырёх сезонов",
          feastName: "{season} · стол «{ingredient}»",
          resultNote: "{season} садится за стол; вкус задаёт {ingredient}, смысл — {principle}, рядом — {dish}. Это не эталон, а путь, который вы прошли.",
          roleWanderer: "Вы прошли этот путь искателем вкусов и собрали четыре сезона за одним столом.",
          roleArchivist: "Вы записали происхождение каждого вкуса, как хранитель четырёх сезонов.",
          roleEnvoy: "Вы слушали как посол за столом, позволяя разным вкусам понять друг друга.",
          relicEarned: "Меню четырёх сезонов вложено в паспорт вкусов."
        },
        guide: {
          player: "Сначала выберите образ путешественника. Эти четыре сезона — уже не только моя история.",
          sorting: "Сначала форма, потом — где это растёт. Разложите шесть продуктов, и свиток первой станции будет готов.",
          banquet: "Соберите сезон, продукт, заметку и блюдо за одним столом. Единственного ответа нет — важно, как вы их соедините."
        },
        challenge: {
          stageFour: "ФИНАЛ",
          stageFourTitle: "Стол четырёх сезонов",
          stageFourText: "Соедините четыре станции за одним столом и завершите культурный путь.",
          banquetLocked: "Сначала пройдите три испытания, чтобы открыть стол.",
          banquetDone: "Стол четырёх сезонов открыт",
          progress: "Пройдено {done} из 4 культурных этапов"
        },
        achievement: {
          detailRole: "Образ путешественника",
          detailRelics: "Паспорт вкусов",
          detailBanquet: "Стол четырёх сезонов",
          detailBanquetEmpty: "Стол ещё не собран"
        },
        profile: {
          roleLabel: "Образ путешественника",
          passportTitle: "Паспорт вкусов",
          banquetLabel: "Стол четырёх сезонов",
          banquetEmpty: "Стол ещё не собран"
        },
        toast: {
          playerChanged: "Образ обновлён: {name}",
          sortingDone: "Сортировка завершена — свиток первой станции раскрыт.",
          banquetDone: "Стол четырёх сезонов собран."
        }
      }
    },

    pt: {
      badges: {
        "ingredient-explorer": {
          name: "Explorador de ingredientes",
          subtitle: "INGREDIENT EXPLORER",
          description: "Concluiu a estação dos ingredientes e conheceu pelo menos quatro alimentos tradicionais."
        },
        "solar-term-explorer": {
          name: "Explorador dos períodos solares",
          subtitle: "SOLAR TERM EXPLORER",
          description: "Leu as notas das quatro estações e completou a correspondência entre estações e histórias."
        },
        "food-culture-explorer": {
          name: "Explorador da cultura alimentar",
          subtitle: "FOOD CULTURE EXPLORER",
          description: "Concluiu os desafios culturais e compreendeu o contexto da sabedoria alimentar tradicional."
        }
      },
      kitchenSeasons: { spring: "Primavera", summer: "Verão", autumn: "Outono", winter: "Inverno" },
      kitchenMethods: { congee: "Congee", soup: "Sopa", tea: "Chá" },
      ui: {
        language: {
          title: "Escolha um idioma",
          subtitle: "Escolha o idioma em que prefere explorar.",
          current: "Idioma atual",
          switch: "Mudar idioma"
        },
        player: {
          eyebrow: "SEU VIAJANTE",
          title: "Escolha seu viajante",
          subtitle: "A jornada é guiada por Xiao He, mas os olhos são seus.",
          hint: "O papel muda apenas a narrativa e o título, não as tarefas nem a pontuação.",
          current: "Papel atual: {name}",
          changed: "Papel atualizado: {name}",
          roleWandererName: "Buscador de sabores",
          roleWandererDesc: "Seguir aromas e estações, guardando os sabores encontrados pelo caminho.",
          roleArchivistName: "Cronista das quatro estações",
          roleArchivistDesc: "Registrar de onde vem cada alimento, como é preparado e o que se come em cada lugar.",
          roleEnvoyName: "Enviado à mesa",
          roleEnvoyDesc: "Levar o sabor chinês a quem vem de longe e trazer outros olhares para a cozinha.",
          passportTitle: "Passaporte de sabores",
          passportHint: "Cada uma das quatro estações deixa um selo."
        },
        passport: {
          eyebrow: "PASSAPORTE DE SABORES",
          title: "Passaporte de sabores",
          role: "Papel do viajante",
          relics: "Selos",
          progress: "{done} / 4",
          next: "Próximo: {name}",
          complete: "Os quatro selos foram reunidos",
          hint: "Cada estação concluída deixa um selo."
        },
        relic: {
          ingredients: "Registro dos ingredientes",
          solar: "Roda das estações",
          culture: "Nota de cultura alimentar",
          challenge: "Menu das quatro estações",
          earned: "Selado",
          locked: "Bloqueado"
        },
        sorting: {
          eyebrow: "TAREFA PRÁTICA",
          title: "Colheita e triagem",
          subtitle: "Devolva os seis ingredientes às cestas certas.",
          intro: "Escolha um ingrediente e depois a cesta correspondente. Não é uma prova: é uma forma de reconhecê-los de novo.",
          progress: "Colocados {done} / 6",
          selected: "Selecionado: {name}",
          pickHint: "Escolha um ingrediente e depois uma cesta.",
          chooseBasket: "Escolha a cesta",
          fruit: "Frutas",
          root: "Raízes",
          seed: "Sementes",
          bulb: "Bulbos",
          fruitHint: "O fruto nasce da flor e costuma guardar sementes.",
          rootHint: "Raízes e rizomas crescem na terra e guardam reservas da planta.",
          seedHint: "A semente é o começo de uma nova planta e costuma ser seca.",
          bulbHint: "O bulbo é formado por camadas carnudas e sobrepostas.",
          correctTitle: "Lugar certo",
          correctText: "{name} pertence a {category}.",
          wrongTitle: "Observe de novo",
          wrongText: "{name} não pertence a {category}. {hint}",
          doneTitle: "Triagem concluída",
          doneText: "Os seis ingredientes estão no lugar. O registro da primeira estação foi aberto.",
          task: "Conclua pelo menos quatro interações e organize os seis ingredientes.",
          guide: "Xiao He aproxima as cestas: primeiro a forma, depois onde a planta cresce."
        },
        banquet: {
          eyebrow: "A MESA DAS QUATRO ESTAÇÕES",
          title: "Menu das quatro estações",
          subtitle: "Reúna o que as quatro estações trouxeram em uma só mesa.",
          intro: "Escolha uma estação, um ingrediente principal e uma nota de cultura alimentar; junte o prato preparado na cozinha e monte sua mesa.",
          locked: "A mesa abre depois dos três desafios culturais.",
          stepSeason: "01 · Escolha a estação",
          stepIngredient: "02 · Escolha o ingrediente principal",
          stepPrinciple: "03 · Escolha uma nota cultural",
          stepDish: "04 · Traga um prato",
          seasonHint: "Escolha uma estação entre as quatro.",
          ingredientHint: "Escolha o ingrediente principal do seu registro.",
          principleHint: "Escolha uma ideia sobre comida para levar com você.",
          dishHint: "Use o prato mais recente da cozinha:",
          noDish: "Ainda não há prato. Prepare um na cozinha primeiro.",
          goKitchen: "Ir à cozinha preparar um prato",
          open: "Abrir a mesa",
          again: "Montar outra mesa",
          needSeason: "Escolha uma estação primeiro.",
          needIngredient: "Agora escolha o ingrediente principal.",
          needPrinciple: "Escolha uma nota de cultura alimentar.",
          principleSeasonalName: "Comer conforme a estação",
          principleSeasonalDesc: "Organizar a mesa seguindo as estações é uma ideia comum na cultura alimentar tradicional.",
          principleRegionalName: "Cada lugar tem seu costume",
          principleRegionalDesc: "Na mesma estação, lugares diferentes podem comer de modos diferentes; não há um único padrão nacional.",
          principleContextName: "A cultura alimentar tem limites",
          principleContextDesc: "A ideia de alimentos e medicamentos com a mesma origem tem contexto cultural e limites próprios; não substitui orientação médica.",
          resultEyebrow: "SUA MESA",
          resultTitle: "Mesa das quatro estações",
          feastName: "{season} · mesa de {ingredient}",
          resultNote: "{season} senta-se à mesa; {ingredient} traz o sabor, {principle} orienta o sentido e {dish} acompanha. Não é uma resposta padrão, mas o caminho que você percorreu.",
          roleWanderer: "Você caminhou como buscador de sabores e reuniu as quatro estações à mesa.",
          roleArchivist: "Você registrou a origem de cada sabor como cronista das quatro estações.",
          roleEnvoy: "Você ouviu como enviado à mesa, deixando sabores de lugares diferentes se compreenderem.",
          relicEarned: "O menu das quatro estações foi selado no passaporte de sabores."
        },
        guide: {
          player: "Escolha primeiro um papel de viajante. Estas quatro estações já não são só a minha história.",
          sorting: "Primeiro a forma, depois onde cresce. Organize os seis ingredientes e o registro da primeira estação estará pronto.",
          banquet: "Reúna estação, ingrediente, nota cultural e prato à mesa. Não há resposta única — importa como você os conecta."
        },
        challenge: {
          stageFour: "FINAL",
          stageFourTitle: "Mesa das quatro estações",
          stageFourText: "Reúna as quatro estações em uma mesa e conclua a síntese cultural.",
          banquetLocked: "Conclua os três desafios para abrir a mesa.",
          banquetDone: "Mesa das quatro estações aberta",
          progress: "{done} de 4 etapas culturais concluídas"
        },
        achievement: {
          detailRole: "Papel do viajante",
          detailRelics: "Passaporte de sabores",
          detailBanquet: "Mesa das quatro estações",
          detailBanquetEmpty: "Mesa ainda não montada"
        },
        profile: {
          roleLabel: "Papel do viajante",
          passportTitle: "Passaporte de sabores",
          banquetLabel: "Mesa das quatro estações",
          banquetEmpty: "Mesa ainda não montada"
        },
        toast: {
          playerChanged: "Papel atualizado: {name}",
          sortingDone: "Triagem concluída — o registro da primeira estação foi aberto.",
          banquetDone: "Mesa das quatro estações montada."
        }
      }
    },

    hi: {
      badges: {
        "ingredient-explorer": {
          name: "सामग्री खोजी",
          subtitle: "INGREDIENT EXPLORER",
          description: "सामग्री स्टेशन पूरा किया और कम से कम चार पारंपरिक खाद्य सामग्रियों को जाना।"
        },
        "solar-term-explorer": {
          name: "ऋतु खोजी",
          subtitle: "SOLAR TERM EXPLORER",
          description: "चारों ऋतुओं की बातें पढ़ीं और ऋतु-कथा मिलान पूरा किया।"
        },
        "food-culture-explorer": {
          name: "खाद्य संस्कृति खोजी",
          subtitle: "FOOD CULTURE EXPLORER",
          description: "सांस्कृतिक चुनौतियाँ पूरी कीं और पारंपरिक खाद्य ज्ञान का संदर्भ समझा।"
        }
      },
      kitchenSeasons: { spring: "वसंत", summer: "ग्रीष्म", autumn: "शरद", winter: "शीत" },
      kitchenMethods: { congee: "दलिया", soup: "सूप", tea: "चाय" },
      ui: {
        language: {
          title: "भाषा चुनें",
          subtitle: "वह भाषा चुनें जिसमें आप यात्रा करना चाहते हैं।",
          current: "वर्तमान भाषा",
          switch: "भाषा बदलें"
        },
        player: {
          eyebrow: "आपका यात्री",
          title: "अपना यात्री चुनें",
          subtitle: "यात्रा शियाओ हे दिखाते हैं, पर आँखें आपकी हैं।",
          hint: "भूमिका केवल कहानी और उपाधि बदलती है, कार्य या अंक नहीं।",
          current: "वर्तमान भूमिका: {name}",
          changed: "भूमिका बदली: {name}",
          roleWandererName: "स्वाद का यात्री",
          roleWandererDesc: "सुगंध और ऋतुओं के पीछे चलकर रास्ते के स्वाद इकट्ठे करना।",
          roleArchivistName: "चार ऋतुओं का लेखक",
          roleArchivistDesc: "हर सामग्री का स्रोत, बनाने का तरीका और स्थानीय आदतें लिखना।",
          roleEnvoyName: "भोजन का दूत",
          roleEnvoyDesc: "चीनी स्वाद दूर के लोगों तक पहुँचाना और उनकी दृष्टि रसोई तक लाना।",
          passportTitle: "स्वाद पासपोर्ट",
          passportHint: "चारों में से हर स्टेशन एक मोहर छोड़ता है।"
        },
        passport: {
          eyebrow: "स्वाद पासपोर्ट",
          title: "स्वाद पासपोर्ट",
          role: "यात्री भूमिका",
          relics: "मोहरें",
          progress: "{done} / 4",
          next: "अगली: {name}",
          complete: "चारों मोहरें इकट्ठी हो गईं",
          hint: "हर पूरा स्टेशन एक मोहर छोड़ता है।"
        },
        relic: {
          ingredients: "सामग्री पत्र",
          solar: "ऋतु चक्र",
          culture: "खाद्य संस्कृति पत्र",
          challenge: "चार ऋतुओं का भोज",
          earned: "प्राप्त",
          locked: "बंद"
        },
        sorting: {
          eyebrow: "व्यावहारिक कार्य",
          title: "संग्रह और छँटाई",
          subtitle: "छह सामग्रियों को सही टोकरियों में रखें।",
          intro: "पहले सामग्री चुनें, फिर टोकरी। यह परीक्षा नहीं, उन्हें फिर से पहचानना है।",
          progress: "रखी गईं {done} / 6",
          selected: "चुना गया: {name}",
          pickHint: "पहले सामग्री चुनें, फिर टोकरी।",
          chooseBasket: "टोकरी चुनें",
          fruit: "फल",
          root: "जड़ें",
          seed: "बीज",
          bulb: "कंद",
          fruitHint: "फल फूल से बनता है और अक्सर बीज रखता है।",
          rootHint: "जड़ें मिट्टी में बढ़ती हैं और पौधे का भंडार बनती हैं।",
          seedHint: "बीज नए पौधे की शुरुआत है और अक्सर सुखाकर रखा जाता है।",
          bulbHint: "कंद मोटी परतों से बनता है।",
          correctTitle: "सही जगह",
          correctText: "{name} {category} में आता है।",
          wrongTitle: "फिर से देखें",
          wrongText: "{name} {category} में नहीं आता। {hint}",
          doneTitle: "छँटाई पूरी",
          doneText: "छहों सामग्रियाँ अपनी जगह पर हैं। पहले स्टेशन का पत्र खुल गया।",
          task: "कम से कम चार इंटरैक्शन पूरे करें और छह सामग्रियाँ छाँटें।",
          guide: "शियाओ हे टोकरियाँ आगे बढ़ाते हैं: पहले आकार, फिर यह कि यह कहाँ उगती है।"
        },
        banquet: {
          eyebrow: "चार ऋतुओं की मेज",
          title: "चार ऋतुओं का भोज",
          subtitle: "चारों स्टेशनों को एक मेज पर सजाएँ।",
          intro: "ऋतु, मुख्य सामग्री और खाद्य संस्कृति पत्र चुनें; रसोई का बना व्यंजन जोड़ें और अपनी मेज बनाएँ।",
          locked: "तीन सांस्कृतिक चुनौतियों के बाद मेज खुलेगी।",
          stepSeason: "01 · ऋतु चुनें",
          stepIngredient: "02 · मुख्य सामग्री चुनें",
          stepPrinciple: "03 · एक सांस्कृतिक पत्र लें",
          stepDish: "04 · एक व्यंजन जोड़ें",
          seasonHint: "चारों ऋतुओं में से एक चुनें।",
          ingredientHint: "अपने पत्र में से एक मुख्य सामग्री चुनें।",
          principleHint: "भोजन के बारे में एक विचार चुनें जो साथ ले जाना चाहें।",
          dishHint: "रसोई का सबसे नया व्यंजन लें:",
          noDish: "अभी कोई व्यंजन नहीं है। पहले रसोई में बनाएँ।",
          goKitchen: "रसोई में व्यंजन बनाएँ",
          open: "मेज खोलें",
          again: "दूसरी मेज सजाएँ",
          needSeason: "पहले ऋतु चुनें।",
          needIngredient: "अब मुख्य सामग्री चुनें।",
          needPrinciple: "एक खाद्य संस्कृति पत्र चुनें।",
          principleSeasonalName: "ऋतु के अनुसार भोजन",
          principleSeasonalDesc: "ऋतुओं के साथ मेज सजाना पारंपरिक खाद्य संस्कृति में आम विचार है।",
          principleRegionalName: "हर स्थान का अपना स्वाद",
          principleRegionalDesc: "एक ही ऋतु में अलग-अलग स्थानों पर खाने के तरीके भिन्न हो सकते हैं; सबको एक नियम नहीं कहा जा सकता।",
          principleContextName: "खाद्य संस्कृति की सीमा",
          principleContextDesc: "भोजन और औषधि के एक स्रोत का अपना सांस्कृतिक संदर्भ और सीमा है; यह चिकित्सकीय सलाह का विकल्प नहीं है।",
          resultEyebrow: "आपकी मेज",
          resultTitle: "चार ऋतुओं की मेज",
          feastName: "{season} · {ingredient} की मेज",
          resultNote: "{season} मेज पर बैठता है; {ingredient} स्वाद देती है, {principle} अर्थ, और साथ में {dish}। यह मानक उत्तर नहीं, आपका चला हुआ रास्ता है।",
          roleWanderer: "आपने स्वाद के यात्री बनकर चारों ऋतुओं को एक मेज पर लाया।",
          roleArchivist: "आपने चार ऋतुओं के लेखक बनकर हर स्वाद का स्रोत लिखा।",
          roleEnvoy: "आपने भोजन के दूत बनकर अलग-अलग जगहों के स्वादों को समझाया।",
          relicEarned: "चार ऋतुओं का भोज स्वाद पासपोर्ट में दर्ज हो गया।"
        },
        guide: {
          player: "पहले यात्री भूमिका चुनें। अब ये चार ऋतुएँ केवल मेरी कहानी नहीं हैं।",
          sorting: "पहले आकार देखें, फिर सोचें कि यह कहाँ उगती है। छह सामग्रियाँ छाँटें और पहले स्टेशन का पत्र तैयार होगा।",
          banquet: "ऋतु, सामग्री, सांस्कृतिक पत्र और व्यंजन एक मेज पर रखें। कोई एक उत्तर नहीं — देखें आप उन्हें कैसे जोड़ते हैं।"
        },
        challenge: {
          stageFour: "अंतिम",
          stageFourTitle: "चार ऋतुओं का भोज",
          stageFourText: "चारों स्टेशनों को एक मेज पर लाकर सांस्कृतिक यात्रा पूरी करें।",
          banquetLocked: "मेज खोलने के लिए पहले तीन चुनौतियाँ पूरी करें।",
          banquetDone: "चार ऋतुओं की मेज खुल गई",
          progress: "4 में से {done} सांस्कृतिक चरण पूरे"
        },
        achievement: {
          detailRole: "यात्री भूमिका",
          detailRelics: "स्वाद पासपोर्ट",
          detailBanquet: "चार ऋतुओं का भोज",
          detailBanquetEmpty: "मेज अभी नहीं सजी"
        },
        profile: {
          roleLabel: "यात्री भूमिका",
          passportTitle: "स्वाद पासपोर्ट",
          banquetLabel: "चार ऋतुओं का भोज",
          banquetEmpty: "मेज अभी नहीं सजी"
        },
        toast: {
          playerChanged: "भूमिका बदली: {name}",
          sortingDone: "छँटाई पूरी — पहले स्टेशन का पत्र खुल गया।",
          banquetDone: "चार ऋतुओं का भोज सज गया।"
        }
      }
    }
  };

  Object.keys(extras).forEach(function (code) {
    var pack = (AppData.langPacks && AppData.langPacks[code]) || {};
    pack.ui = merge(pack.ui || {}, extras[code].ui || {});
    pack.badges = merge(pack.badges || {}, extras[code].badges || {});
    pack.kitchenSeasons = merge(pack.kitchenSeasons || {}, extras[code].kitchenSeasons || {});
    pack.kitchenMethods = merge(pack.kitchenMethods || {}, extras[code].kitchenMethods || {});
    AppData.langPacks[code] = pack;
  });
})();
