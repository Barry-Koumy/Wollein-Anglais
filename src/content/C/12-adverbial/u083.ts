import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 83,
  title: "If (1): real and hypothetical conditions",
  summary: { en: "Use real and hypothetical conditionals, including mixed conditionals and variations with modals, imperatives and continuous forms." },
  lesson: [
    {
      title: "Real and hypothetical conditions",
      en: "Real conditions are possible or likely (present tense in the if-clause). Hypothetical conditions are imaginary or unlikely (past tense for the present/future; past perfect for the past).",
      table: [
        ["Type", "Example"],
        ["real (present / future)", "If you heat ice, it melts. / If it rains, we’ll stay in."],
        ["hypothetical present / future", "If I had more time, I would learn Japanese."],
        ["hypothetical past", "If we had left earlier, we wouldn’t have missed the train."],
      ],
      examples: [
        { en: "Modals and imperatives in real conditionals: If you’re tired, go to bed. / If he’s at home, he might answer." },
        { en: "Continuous forms: If you’re going to the shop, buy some milk. / If I weren’t working, I’d come." },
      ],
    },
    {
      title: "Mixed conditionals",
      en: "We can mix time references: a past condition with a present result, or a present condition with a past result.",
      table: [
        ["Mixed type", "Example"],
        ["past condition → present result", "If I had taken the job, I would be rich now."],
        ["present condition → past result", "If I weren’t so shy, I would have spoken to her."],
      ],
      examples: [
        { en: "Were is used for all persons in formal style: If I were you… / If she were here…" },
        { en: "Will in if-clauses is possible for willingness or results: If you will help me, I’ll be grateful. (= if you are willing)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the correct form of the verb in brackets." },
      items: [
        { prompt: "If you ___ (mix) red and blue, you get purple.", blanks: [["mix"]] },
        { prompt: "If it ___ (rain) tomorrow, we’ll cancel the picnic.", blanks: [["rains"]] },
        { prompt: "If I ___ (have) a car, I would drive to work.", blanks: [["had"]] },
        { prompt: "If she ___ (study) harder, she would have passed.", blanks: [["had studied", "’d studied"]] },
        { prompt: "If I had won the lottery, I ___ (be) rich now.", blanks: [["would be", "’d be"]] },
        { prompt: "If he ___ (not / be) so lazy, he would have finished.", blanks: [["weren’t", "wasn’t", "were not", "was not"]] },
        { prompt: "If I ___ (be) you, I’d apologise.", blanks: [["were", "was"]] },
        { prompt: "If you ___ (go) out, take an umbrella.", blanks: [["’re going", "are going", "go"]] },
        { prompt: "If we ___ (leave) earlier, we wouldn’t be stuck in traffic now.", blanks: [["had left", "’d left"]] },
        { prompt: "If she calls, ___ (tell) her I’m out.", blanks: [["tell"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "If I ___ more money, I would travel the world.", options: ["have", "had", "would have", "will have"], answer: 1 },
        { prompt: "If you ___ me, I would have helped you.", options: ["asked", "had asked", "would ask", "have asked"], answer: 1 },
        { prompt: "If I had gone to bed earlier, I ___ so tired now.", options: ["wouldn’t have been", "wouldn’t be", "won’t be", "hadn’t been"], answer: 1 },
        { prompt: "If water reaches 100°C, it ___.", options: ["would boil", "boils", "boiled", "will have boiled"], answer: 1 },
        { prompt: "If she weren’t afraid of flying, she ___ to Japan last year.", options: ["would go", "would have gone", "went", "had gone"], answer: 1 },
        { prompt: "If you ___ hungry, there’s food in the fridge.", options: ["would be", "are", "were", "had been"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "If I would have time, I would help you.", answers: ["If I had time, I would help you."] },
        { prompt: "If she had known, she would tell me.", answers: ["If she had known, she would have told me."] },
        { prompt: "If it will rain, we’ll stay at home.", answers: ["If it rains, we’ll stay at home."] },
        { prompt: "If I was you, I’d take the job. (formal)", answers: ["If I were you, I’d take the job."] },
        { prompt: "If I had taken the medicine, I would have felt better now.", answers: ["If I had taken the medicine, I would feel better now."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using a conditional." },
      items: [
        { prompt: "I don’t have a garden, so I can’t grow vegetables.", answers: ["If I had a garden, I could grow vegetables.", "If I had a garden, I would grow vegetables."] },
        { prompt: "She didn’t take the job, so she isn’t living in Paris now.", answers: ["If she had taken the job, she would be living in Paris now.", "If she had taken the job, she would live in Paris now."] },
        { prompt: "We missed the bus because we left late.", answers: ["If we hadn’t left late, we wouldn’t have missed the bus.", "If we had left earlier, we wouldn’t have missed the bus."] },
        { prompt: "I’m not tall, so I didn’t become a basketball player.", answers: ["If I were tall, I would have become a basketball player.", "If I was tall, I would have become a basketball player."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["If", "I", "were", "you,", "I’d stay."] },
        { words: ["If", "it", "rains,", "we’ll", "stay in."] },
        { words: ["If", "I’d", "known,", "I’d", "have come."] },
        { words: ["If", "you’re", "tired,", "go", "to bed."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["If I had more free time,", "I would take up painting."],
        ["If you press this button,", "the machine starts."],
        ["If we had booked earlier,", "we would have got a better price."],
        ["If I hadn’t met you,", "I wouldn’t be so happy now."],
        ["If you see Tom,", "tell him to call me."],
      ],
    },
  ],
})
