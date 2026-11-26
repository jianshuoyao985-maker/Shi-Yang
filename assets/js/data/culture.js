/* =========================================================
   食养知味 · Food culture learning content
   Cultural education only. No diagnosis, treatment or diet prescription.
   ========================================================= */

window.AppData = window.AppData || {};

AppData.culture = {
  sections: [
    {
      id: "homology",
      num: "01",
      titleKey: "culture.sectionOneTitle",
      subKey: "culture.sectionOneSub",
      stateKey: "culture.sectionOneState",
      bodyKeys: [
        "culture.sectionOneP1",
        "culture.sectionOneP2",
        "culture.sectionOneP3"
      ],
      noteKey: "culture.sectionOneNote"
    },
    {
      id: "everyday",
      num: "02",
      titleKey: "culture.sectionTwoTitle",
      subKey: "culture.sectionTwoSub",
      stateKey: "culture.sectionTwoState",
      bodyKeys: [
        "culture.sectionTwoP1",
        "culture.sectionTwoP2",
        "culture.sectionTwoP3"
      ],
      noteKey: "culture.sectionTwoNote"
    },
    {
      id: "seasonal",
      num: "03",
      titleKey: "culture.sectionThreeTitle",
      subKey: "culture.sectionThreeSub",
      stateKey: "culture.sectionThreeState",
      bodyKeys: [
        "culture.sectionThreeP1",
        "culture.sectionThreeP2",
        "culture.sectionThreeP3"
      ],
      noteKey: "culture.sectionThreeNote"
    }
  ],
  quizzes: [
    {
      id: "homology-meaning",
      questionKey: "culture.q1",
      options: [
        { key: "culture.q1a" },
        { key: "culture.q1b" }
      ],
      correct: 1,
      explanationKey: "culture.q1Exp"
    },
    {
      id: "regional-difference",
      questionKey: "culture.q2",
      options: [
        { key: "culture.q2b" },
        { key: "culture.q2a" },
        { key: "culture.q2c" }
      ],
      correct: 0,
      explanationKey: "culture.q2Exp"
    },
    {
      id: "winter-solstice",
      questionKey: "culture.q3",
      options: [
        { key: "culture.q3c" },
        { key: "culture.q3b" },
        { key: "culture.q3a" }
      ],
      correct: 1,
      explanationKey: "culture.q3Exp"
    },
    {
      id: "health-claims",
      questionKey: "culture.q4",
      options: [
        { key: "culture.q4b" },
        { key: "culture.q4c" },
        { key: "culture.q4a" }
      ],
      correct: 0,
      explanationKey: "culture.q4Exp"
    }
  ],
  sources: [
    {
      label: {
        zh: "联合国教科文组织 · 二十四节气",
        en: "UNESCO · The Twenty-Four Solar Terms"
      },
      detail: {
        zh: "“二十四节气——中国人通过观察太阳周年运动而形成的时间知识体系及其实践”于2016年列入联合国教科文组织人类非物质文化遗产代表作名录。本产品对节气与饮食关系的介绍仅为文化科普。",
        en: "“The Twenty-Four Solar Terms, knowledge of time and practices developed in China through observation of the sun's annual motion” was inscribed on UNESCO's Representative List in 2016. This product presents the link between solar terms and food as cultural education only."
      },
      url: "https://ich.unesco.org/en/RL/the-twenty-four-solar-terms-knowledge-of-time-and-practices-developed-in-china-through-observation-of-the-sun-s-annual-motion-00663"
    },
    {
      label: {
        zh: "国家卫生健康委员会 · 既是食品又是中药材的物质管理",
        en: "National Health Commission · Substances traditionally used as both food and Chinese medicinal materials"
      },
      detail: {
        zh: "中国对“按照传统既是食品又是中药材的物质”实行目录管理。产品中的相关表述强调传统语境与管理边界，不提供药用功效结论。具体目录应以国家主管部门现行正式文件为准。",
        en: "China manages substances “traditionally used as both food and Chinese medicinal materials” through a catalogue. This product emphasises historical context and regulatory boundaries and makes no claims about medicinal effects. The current official catalogue should be consulted for specifics."
      },
      url: "http://www.nhc.gov.cn/"
    },
    {
      label: {
        zh: "中国农业博物馆 · 二十四节气科普",
        en: "China Agricultural Museum · Solar term education"
      },
      detail: {
        zh: "用于理解节气与农事、物候和季节变化的关系。产品中的饮食习俗均以概括性、地区化方式表述。",
        en: "Used to understand the relationship between solar terms, farming, natural phenomena and seasonal change. Food customs in this product are described generally and with regional variation."
      },
      url: "https://www.cnam.org.cn/"
    },
    {
      label: {
        zh: "周敦颐《爱莲说》（宋代，公版文献）",
        en: "Zhou Dunyi, “On the Love of the Lotus” (Song dynasty, public domain)"
      },
      detail: {
        zh: "用于说明莲在中国文化中“出淤泥而不染”的常见意象。原文属公版文献，本页仅作简短转述。",
        en: "Used to explain the common Chinese cultural image of the lotus rising unstained from mud. The original is public domain; this page paraphrases it briefly."
      },
      url: ""
    }
  ]
};
