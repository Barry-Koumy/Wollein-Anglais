import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 20,
  title: "Going to: plans and predictions",
  summary: { en: "Use be going to for intentions and for predictions based on present evidence." },
  lesson: [
    {
      title: "Intentions",
      en: "Be going to + base verb says what we have already decided or intend to do. (Present continuous is used when the plan is also arranged.)",
      table: [
        ["Positive", "Negative", "Question"],
        ["I’m going to study.", "I’m not going to study.", "Am I going to study?"],
        ["She’s going to call.", "She isn’t going to call.", "Is she going to call?"],
        ["They’re going to buy…", "They aren’t going to buy…", "Are they going to buy…?"],
      ],
      examples: [
        { en: "I’m going to learn to drive this year." },
        { en: "What are you going to wear to the wedding?" },
        { en: "We aren’t going to sell the house after all." },
      ],
    },
    {
      title: "Predictions from evidence",
      en: "We use going to when we can see now that something will happen.",
      examples: [
        { en: "Look at those clouds. It’s going to rain." },
        { en: "Careful! You’re going to drop that." },
        { en: "She’s going to have a baby." },
      ],
    },
    {
      title: "Was / were going to",
      en: "Was/were going to says what somebody intended but did not do.",
      examples: [
        { en: "I was going to call you, but I forgot." },
        { en: "We were going to go out, but it started raining." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the correct form of be going to and the verb in brackets." },
      items: [
        { prompt: "I ___ (paint) the bedroom this weekend.", blanks: [["am going to paint", "’m going to paint", "'m going to paint"]] },
        { prompt: "Look at that car! It ___ (crash).", blanks: [["is going to crash", "’s going to crash"]] },
        { prompt: "What ___ you ___ (do) after university?", blanks: [["are"], ["going to do"]] },
        { prompt: "We ___ (not / take) the car. We’re walking.", blanks: [["are not going to take", "aren’t going to take", "’re not going to take"]] },
        { prompt: "He’s eating too fast. He ___ (be) sick.", blanks: [["is going to be", "’s going to be"]] },
        { prompt: "___ they ___ (move) to Spain?", blanks: [["Are"], ["going to move"]] },
        { prompt: "I ___ (phone) you last night, but I fell asleep.", blanks: [["was going to phone"]] },
        { prompt: "She ___ (not / apply) for the job. She’s happy where she is.", blanks: [["isn’t going to apply", "is not going to apply", "’s not going to apply"]] },
        { prompt: "The sky is so blue. It ___ (be) a beautiful day.", blanks: [["is going to be", "’s going to be"]] },
        { prompt: "We ___ (visit) the castle, but it was closed.", blanks: [["were going to visit"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "Watch out! You ___ fall.", options: ["will", "’re going to", "are going", "go to"], answer: 1 },
        { prompt: "I’ve decided. I ___ for that job.", options: ["apply", "’m going to apply", "’ll applying", "applied"], answer: 1 },
        { prompt: "“Why are you buying flour?” “I ___ a cake.”", options: ["will make", "’m going to make", "make", "made"], answer: 1 },
        { prompt: "We ___ to the beach, but it rained.", options: ["are going to go", "were going to go", "went to going", "will go"], answer: 1 },
        { prompt: "The team is losing 4–0. They ___ lose this match.", options: ["will be", "are going to", "go to", "were going"], answer: 1 },
        { prompt: "Is it true that Sam ___ his job?", options: ["leaves", "is going to leave", "going to leave", "will leaving"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I going to visit my aunt tomorrow.", answers: ["I’m going to visit my aunt tomorrow.", "I am going to visit my aunt tomorrow."] },
        { prompt: "Are you going buy a new car?", answers: ["Are you going to buy a new car?"] },
        { prompt: "She’s going to has a baby.", answers: ["She’s going to have a baby.", "She is going to have a baby."] },
        { prompt: "We was going to call you.", answers: ["We were going to call you."] },
        { prompt: "Look at the sky. It will snow.", answers: ["Look at the sky. It’s going to snow.", "Look at the sky. It is going to snow."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Write what the person intends to do, using going to." },
      items: [
        { prompt: "Tom has bought a lot of paint. (paint the kitchen)", answers: ["He is going to paint the kitchen.", "He’s going to paint the kitchen."] },
        { prompt: "Ana has decided to stop eating sugar. (stop eating sugar)", answers: ["She is going to stop eating sugar.", "She’s going to stop eating sugar."] },
        { prompt: "We have booked a flight to Peru. (travel to Peru)", answers: ["We are going to travel to Peru.", "We’re going to travel to Peru."] },
        { prompt: "I have made a decision: no more TV in the evenings. (not watch TV)", answers: ["I am not going to watch TV.", "I’m not going to watch TV."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I’m", "going", "to", "start", "running", "again."] },
        { words: ["What", "are", "you", "going", "to", "cook?"] },
        { words: ["It’s", "going", "to", "be", "a long day."] },
        { words: ["We", "were", "going", "to", "stay", "longer."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the situations with the predictions." },
      pairs: [
        ["The ice is very thin.", "Someone is going to fall in."],
        ["She’s running towards the bus.", "She’s going to catch it."],
        ["He’s carrying too many plates.", "He’s going to drop them."],
        ["The score is 5–0 with one minute left.", "They’re going to win."],
        ["Those clouds are very dark.", "There’s going to be a storm."],
      ],
    },
  ],
})
