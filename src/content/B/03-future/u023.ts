import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 23,
  title: "Will or going to?",
  summary: { en: "Choose between will (decided now, predictions from opinion) and going to (decided before, predictions from evidence)." },
  lesson: [
    {
      title: "Decisions: will or going to?",
      en: "Use will when you decide at the moment of speaking. Use going to when you decided before.",
      table: [
        ["Will (decided now)", "Going to (decided before)"],
        ["“We need some bread.” “I’ll get some.”", "“We need some bread.” “I know. I’m going to get some.”"],
        ["I’ll answer it. (phone rings now)", "I’m going to call Rob later. (I planned it.)"],
      ],
      examples: [
        { en: "“Gary has gone into hospital.” “Oh really? I’ll visit him.”" },
        { en: "“Gary has gone into hospital.” “Yes, I know. I’m going to visit him tomorrow.”" },
      ],
    },
    {
      title: "Predictions: will or going to?",
      en: "Both are possible for predictions. Use going to when there is something in the present situation that shows what will happen. Use will for what you think, expect or know.",
      examples: [
        { en: "Look at the sky! It’s going to rain. (I can see the clouds.)" },
        { en: "I think it will rain later. (my opinion)" },
        { en: "She’s going to have a baby. (She’s pregnant.)" },
        { en: "The meeting will probably finish at five." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with will (’ll) or going to and the verb in brackets." },
      items: [
        { prompt: "“The phone’s ringing.” “OK, I ___ (answer) it.”", blanks: [["’ll answer", "will answer", "'ll answer"]] },
        { prompt: "“Why are you wearing old clothes?” “I ___ (clean) the garage.”", blanks: [["am going to clean", "’m going to clean", "'m going to clean"]] },
        { prompt: "Look out! That ladder ___ (fall).", blanks: [["is going to fall", "’s going to fall"]] },
        { prompt: "“I don’t understand this.” “Don’t worry, I ___ (explain) it.”", blanks: [["’ll explain", "will explain", "'ll explain"]] },
        { prompt: "We’ve decided. We ___ (sell) our car.", blanks: [["are going to sell", "’re going to sell"]] },
        { prompt: "I think you ___ (like) her. She’s very nice.", blanks: [["will like", "’ll like"]] },
        { prompt: "“Did you book the restaurant?” “Oh no, I forgot! I ___ (do) it now.”", blanks: [["’ll do", "will do", "'ll do"]] },
        { prompt: "He’s driving much too fast. He ___ (have) an accident.", blanks: [["is going to have", "’s going to have"]] },
        { prompt: "“Have you decided what to study?” “Yes, I ___ (study) medicine.”", blanks: [["am going to study", "’m going to study", "'m going to study"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "“It’s very hot in here.” “OK, I ___ the window.”", options: ["am going to open", "’ll open", "open", "opened"], answer: 1 },
        { prompt: "“What are your plans for the summer?” “We ___ in Ireland.”", options: ["will travel", "’re going to travel", "travel", "travelled"], answer: 1 },
        { prompt: "Look! That glass ___ off the table!", options: ["will fall", "is going to fall", "falls", "fell"], answer: 1 },
        { prompt: "“Can you lend me five euros?” “Sure, I ___ you ten.”", options: ["am going to lend", "’ll lend", "lend", "lent"], answer: 1 },
        { prompt: "I bought some wool. I ___ a scarf.", options: ["will knit", "’m going to knit", "knit", "knitted"], answer: 1 },
        { prompt: "“Do you want tea or coffee?” “I ___ tea, please.”", options: ["am going to have", "’ll have", "have had", "having"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "“There’s no sugar.” “I’m going to buy some.” (decided now)", answers: ["“There’s no sugar.” “I’ll buy some.”", "“There’s no sugar.” “I will buy some.”"] },
        { prompt: "I’ve made up my mind: I’ll leave my job.", answers: ["I’ve made up my mind: I’m going to leave my job.", "I’ve made up my mind: I am going to leave my job."] },
        { prompt: "Watch out! You’ll hit that car!", answers: ["Watch out! You’re going to hit that car!", "Watch out! You are going to hit that car!"] },
        { prompt: "We will having a baby in May.", answers: ["We are going to have a baby in May.", "We’re going to have a baby in May.", "We will have a baby in May."] },
        { prompt: "I think I’m going to have the soup, please. (decided now, in a restaurant)", answers: ["I think I’ll have the soup, please.", "I think I will have the soup, please."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Respond using will (decided now) or going to (decided before) as indicated." },
      items: [
        { prompt: "“The windows are dirty.” (decided now: clean them)", answers: ["I’ll clean them.", "I will clean them."] },
        { prompt: "“The windows are dirty.” (decided before: clean them tomorrow)", answers: ["I’m going to clean them tomorrow.", "I am going to clean them tomorrow."] },
        { prompt: "“Jo is in town.” (decided now: phone her)", answers: ["I’ll phone her.", "I will phone her."] },
        { prompt: "“Jo is in town.” (decided before: meet her for lunch)", answers: ["I’m going to meet her for lunch.", "I am going to meet her for lunch."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I’m", "going", "to", "repaint", "my room."] },
        { words: ["Don’t", "worry,", "I’ll", "help", "you."] },
        { words: ["It’s", "going", "to", "be", "a hot day."] },
        { words: ["I", "think", "I’ll", "go", "to bed now."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentences with the reasons." },
      pairs: [
        ["I’ll carry that for you.", "an offer made now"],
        ["I’m going to sell my bike.", "an intention"],
        ["It’s going to rain.", "evidence in the present"],
        ["I think it will rain.", "personal opinion"],
        ["I’ll have the steak, please.", "a decision at the moment of speaking"],
      ],
    },
  ],
})
