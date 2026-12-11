import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 85,
  title: "If I were you…; imagine he were to win",
  summary: { en: "Give advice with If I were you, and talk about imaginary situations with imagine, suppose, supposing, what if, and wish / if only." },
  lesson: [
    {
      title: "If I were you; imaginary situations",
      en: "If I were you (or I’d… if I were you) is a common way to give advice. Imagine, suppose, supposing and what if introduce imaginary situations; they are followed by a present tense (real possibility) or a past tense (less likely).",
      examples: [
        { en: "If I were you, I’d accept the offer." },
        { en: "I wouldn’t worry if I were you." },
        { en: "Suppose you won the lottery. What would you do?" },
        { en: "Supposing it rains, what will we do?" },
        { en: "What if he finds out?" },
        { en: "Imagine (that) he were to win the election! (formal, unlikely)" },
      ],
    },
    {
      title: "Wish and if only",
      en: "Wish / if only + past simple expresses regret about the present; + past perfect, regret about the past; + would, annoyance or a wish for change in somebody else’s behaviour.",
      table: [
        ["Time", "Example"],
        ["present", "I wish I had more time. / If only I knew the answer."],
        ["past", "I wish I hadn’t said that."],
        ["future change / annoyance", "I wish you would stop interrupting."],
      ],
      examples: [
        { en: "We don’t use wish + would about ourselves: I wish I could swim. (not I wish I would swim)" },
        { en: "It’s (high) time + past simple: It’s time we went home." },
        { en: "I’d rather + past simple: I’d rather you didn’t smoke here." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the correct form of the verb in brackets." },
      items: [
        { prompt: "If I ___ (be) you, I’d see a doctor.", blanks: [["were", "was"]] },
        { prompt: "I wish I ___ (have) a bigger flat.", blanks: [["had"]] },
        { prompt: "If only I ___ (not / eat) so much last night!", blanks: [["hadn’t eaten", "had not eaten"]] },
        { prompt: "I wish you ___ (stop) making that noise.", blanks: [["would stop"]] },
        { prompt: "Suppose you ___ (lose) your job. What would you do?", blanks: [["lost"]] },
        { prompt: "It’s time we ___ (leave).", blanks: [["left"]] },
        { prompt: "I’d rather you ___ (not / tell) anyone.", blanks: [["didn’t tell", "did not tell"]] },
        { prompt: "I wish I ___ (can) speak French.", blanks: [["could"]] },
        { prompt: "What ___ the train is late?", blanks: [["if"]] },
        { prompt: "Supposing you ___ (meet) a famous actor, what would you say?", blanks: [["met"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I wish I ___ to the party. It sounds like it was fun.", options: ["went", "had gone", "would go", "have gone"], answer: 1 },
        { prompt: "If only it ___ raining!", options: ["stops", "would stop", "stopped it", "will stop"], answer: 1 },
        { prompt: "It’s high time you ___ a job.", options: ["get", "got", "will get", "getting"], answer: 1 },
        { prompt: "I wish I ___ taller.", options: ["would be", "were", "am", "have been"], answer: 1 },
        { prompt: "I’d rather you ___ here.", options: ["don’t smoke", "didn’t smoke", "won’t smoke", "not smoke"], answer: 1 },
        { prompt: "___ if we get lost?", options: ["Suppose", "What", "Imagine", "Wish"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I wish I would be rich.", answers: ["I wish I were rich.", "I wish I was rich."] },
        { prompt: "If I am you, I would call her.", answers: ["If I were you, I would call her.", "If I was you, I would call her."] },
        { prompt: "I wish I didn’t say that yesterday.", answers: ["I wish I hadn’t said that yesterday."] },
        { prompt: "It’s time we go home.", answers: ["It’s time we went home."] },
        { prompt: "I’d rather you don’t come.", answers: ["I’d rather you didn’t come."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the words in brackets." },
      items: [
        { prompt: "I’m sorry I don’t know the answer. (I wish)", answers: ["I wish I knew the answer."] },
        { prompt: "I regret buying this car. (If only)", answers: ["If only I hadn’t bought this car."] },
        { prompt: "My advice is to take a break. (If I were you)", answers: ["If I were you, I’d take a break.", "If I were you, I would take a break."] },
        { prompt: "Please stop complaining — it annoys me. (I wish you would)", answers: ["I wish you would stop complaining."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["If", "I", "were", "you,", "I’d go."] },
        { words: ["I", "wish", "I", "had", "more money."] },
        { words: ["It’s", "time", "we", "went", "home."] },
        { words: ["What", "if", "she", "doesn’t come?"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["If I were you,", "I’d apologise immediately."],
        ["I wish I hadn’t", "eaten that last piece of cake."],
        ["I wish you would", "listen to me for once."],
        ["Suppose you could live anywhere —", "where would you choose?"],
        ["It’s high time", "the government did something."],
      ],
    },
  ],
})
