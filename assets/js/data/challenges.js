/* =========================================================
   食养知味 · Final challenge data
   Mobile-first tap interactions; no drag-only tasks.
   ========================================================= */

window.AppData = window.AppData || {};

AppData.challenges = {
  identify: {
    id: "identify",
    ingredientId: "goji",
    options: ["jujube", "goji", "lotus"],
    correct: "goji",
    questionKey: "challenge.identifyQuestion",
    hintKey: "challenge.identifyHint",
    correctKey: "challenge.identifyCorrect",
    wrongKey: "challenge.identifyWrong",
    explanationKey: "challenge.identifyExp",
    points: 20
  },
  matching: {
    id: "matching",
    points: 30,
    pairs: [
      {
        id: "solar",
        conceptKey: "challenge.matchOneConcept",
        meaningKey: "challenge.matchOneMeaning"
      },
      {
        id: "homology",
        conceptKey: "challenge.matchTwoConcept",
        meaningKey: "challenge.matchTwoMeaning"
      },
      {
        id: "regional",
        conceptKey: "challenge.matchThreeConcept",
        meaningKey: "challenge.matchThreeMeaning"
      }
    ],
    // Display order is intentionally different from the concept order.
    meaningOrder: ["regional", "solar", "homology"]
  },
  scenario: {
    id: "scenario",
    points: 30,
    textKey: "challenge.scenarioText",
    promptKey: "challenge.scenarioPrompt",
    correct: false,
    explanationKey: "challenge.scenarioExp"
  },
  completion: {
    id: "challengeComplete",
    points: 25
  }
};
