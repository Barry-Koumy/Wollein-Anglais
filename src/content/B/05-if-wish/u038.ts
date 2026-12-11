import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 38,
  title: "If I do… and if I did…",
  summary: { en: "Compare if I do (a real possibility) with if I did (an imagined, unlikely or unreal situation)." },
  lesson: [
    {
      title: "If I do… (real possibility)",
      en: "We use if + present simple … will for things that are possible and that we think may really happen.",
      examples: [
        { en: "If it rains this afternoon, we’ll stay at home." },
        { en: "If you don’t hurry, you’ll miss the bus." },
        { en: "I’ll lend you the money if you need it." },
      ],
    },
    {
      title: "If I did… (imagined situation)",
      en: "We use if + past simple … would for situations that are imaginary or unlikely. The past form does not refer to the past: it shows that the situation is not real.",
      table: [
        ["Real possibility", "Imagined situation"],
        ["If I find a job, I’ll buy a car. (I’m looking for a job.)", "If I found a million euros, I’d buy a house. (unlikely)"],
        ["If we take a taxi, we’ll be on time.", "If we had a car, we wouldn’t need taxis. (We don’t have one.)"],
      ],
      examples: [
        { en: "What would you do if you lost your passport?" },
        { en: "If I were rich, I’d travel the world. (were is possible for all persons)" },
        { en: "We do not normally use would in the if-part: If I knew, I would tell you. (not If I would know)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Put the verbs into the correct form." },
      items: [
        { prompt: "If you ___ (study) hard, you’ll pass the exam.", blanks: [["study"]] },
        { prompt: "If I ___ (have) more time, I’d learn the piano.", blanks: [["had"]] },
        { prompt: "I ___ (call) you if I hear any news.", blanks: [["will call", "’ll call", "'ll call"]] },
        { prompt: "If he ___ (be) taller, he could be a model.", blanks: [["were", "was"]] },
        { prompt: "What ___ you ___ (do) if you saw a ghost?", blanks: [["would"], ["do"]] },
        { prompt: "If we ___ (not / leave) now, we’ll be late.", blanks: [["don’t leave", "do not leave", "don't leave"]] },
        { prompt: "I ___ (not / do) that if I were you.", blanks: [["wouldn’t do", "would not do", "wouldn't do"]] },
        { prompt: "If it ___ (not / be) so expensive, I’d buy it.", blanks: [["weren’t", "wasn’t", "were not", "was not"]] },
        { prompt: "If you ___ (heat) ice, it melts.", blanks: [["heat"]] },
        { prompt: "She ___ (be) angry if she finds out.", blanks: [["will be", "’ll be"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "If I ___ the answer, I would tell you.", options: ["know", "knew", "would know", "had know"], answer: 1 },
        { prompt: "If it ___ tomorrow, we’ll have a barbecue.", options: ["will be sunny", "is sunny", "was sunny", "would be sunny"], answer: 1 },
        { prompt: "I ___ that job if they offered it to me.", options: ["will take", "would take", "take", "took"], answer: 1 },
        { prompt: "If I ___ you, I’d apologise.", options: ["am", "were", "would be", "be"], answer: 1 },
        { prompt: "What will you do if you ___ the train?", options: ["would miss", "miss", "missed", "will miss"], answer: 1 },
        { prompt: "If people ___ more, the world would be healthier.", options: ["will walk", "walked", "walk", "would walk"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "If I would have a car, I would drive to work.", answers: ["If I had a car, I would drive to work.", "If I had a car, I’d drive to work."] },
        { prompt: "If it will rain, we’ll stay inside.", answers: ["If it rains, we’ll stay inside.", "If it rains, we will stay inside."] },
        { prompt: "I would help you if I can.", answers: ["I would help you if I could.", "I’d help you if I could."] },
        { prompt: "If she knew, she will tell us.", answers: ["If she knew, she would tell us.", "If she knew, she’d tell us."] },
        { prompt: "If I am you, I would accept.", answers: ["If I were you, I would accept.", "If I were you, I’d accept."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite as an imagined situation with if + past." },
      items: [
        { prompt: "I don’t have a garden, so I can’t grow vegetables.", answers: ["If I had a garden, I could grow vegetables.", "If I had a garden, I would grow vegetables."] },
        { prompt: "He doesn’t speak English, so he can’t get the job.", answers: ["If he spoke English, he could get the job.", "If he spoke English, he would get the job."] },
        { prompt: "We don’t live near the sea, so we don’t swim often.", answers: ["If we lived near the sea, we would swim often.", "If we lived near the sea, we’d swim often.", "If we lived near the sea, we would swim more often."] },
        { prompt: "I’m not tall, so I can’t reach the shelf.", answers: ["If I were tall, I could reach the shelf.", "If I was tall, I could reach the shelf."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["If", "I", "were", "you,", "I’d", "say sorry."] },
        { words: ["What", "would", "you", "do", "if", "you", "won?"] },
        { words: ["If", "it’s", "sunny,", "we’ll", "go out."] },
        { words: ["I’d", "buy", "it", "if", "it", "were cheaper."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["If you press this button,", "the machine will start."],
        ["If I won the lottery,", "I’d give up work."],
        ["If you see Ana,", "tell her to call me."],
        ["If I knew her number,", "I would call her."],
        ["If we leave now,", "we’ll catch the train."],
      ],
    },
  ],
})
