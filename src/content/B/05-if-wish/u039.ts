import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 39,
  title: "If I knew… / I wish I knew…",
  summary: { en: "Use if + past and I wish + past to talk about present situations that are not real." },
  lesson: [
    {
      title: "If I knew… = I don’t know",
      en: "In if-sentences about the present, the past form shows the situation is not true now.",
      examples: [
        { en: "If I knew his address, I would send him an invitation. (I don’t know it.)" },
        { en: "If she had more money, she would buy a new car. (She doesn’t have much.)" },
        { en: "It would be nice if the weather were better." },
      ],
    },
    {
      title: "I wish I knew…",
      en: "We use I wish + past simple for a present situation that we would like to be different. After wish we can use were instead of was. I wish I could = I would like to be able to.",
      table: [
        ["Reality", "Wish"],
        ["I don’t know the answer.", "I wish I knew the answer."],
        ["I can’t swim.", "I wish I could swim."],
        ["It’s raining.", "I wish it weren’t raining. / I wish it wasn’t raining."],
        ["I live in a small flat.", "I wish I lived in a bigger flat."],
      ],
      examples: [
        { en: "I wish you were here." },
        { en: "Do not use would for your own situation: I wish I had a car. (not I wish I would have)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the correct form of the verb in brackets." },
      items: [
        { prompt: "I wish I ___ (have) a brother.", blanks: [["had"]] },
        { prompt: "If I ___ (know) the answer, I’d tell you.", blanks: [["knew"]] },
        { prompt: "I wish I ___ (can) speak Italian.", blanks: [["could"]] },
        { prompt: "I wish it ___ (be) the weekend.", blanks: [["were", "was"]] },
        { prompt: "If you ___ (live) closer, we could see each other more often.", blanks: [["lived"]] },
        { prompt: "I wish I ___ (not / have to) work today.", blanks: [["didn’t have to", "did not have to", "didn't have to"]] },
        { prompt: "I wish we ___ (not / live) in such a noisy street.", blanks: [["didn’t live", "did not live", "didn't live"]] },
        { prompt: "If he ___ (be) more patient, he’d be a good teacher.", blanks: [["were", "was"]] },
        { prompt: "I wish you ___ (be) here with us.", blanks: [["were", "was"]] },
        { prompt: "If I ___ (not / be) so tired, I’d come out with you.", blanks: [["weren’t", "wasn’t", "were not", "was not"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I wish I ___ the guitar.", options: ["can play", "could play", "would play", "play"], answer: 1 },
        { prompt: "If I ___ more time, I would help you.", options: ["have", "had", "would have", "will have"], answer: 1 },
        { prompt: "I wish my flat ___ bigger.", options: ["is", "were", "would be", "be"], answer: 1 },
        { prompt: "I wish I ___ so much work to do.", options: ["don’t have", "didn’t have", "won’t have", "haven’t"], answer: 1 },
        { prompt: "If she ___ how to drive, she could get the job.", options: ["knows", "knew", "would know", "had known"], answer: 1 },
        { prompt: "I wish I ___ where my keys are.", options: ["know", "knew", "would know", "known"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I wish I would have a car.", answers: ["I wish I had a car."] },
        { prompt: "If I would know, I would tell you.", answers: ["If I knew, I would tell you.", "If I knew, I’d tell you."] },
        { prompt: "I wish I can come to your party.", answers: ["I wish I could come to your party."] },
        { prompt: "I wish it is summer.", answers: ["I wish it were summer.", "I wish it was summer."] },
        { prompt: "If I have wings, I would fly.", answers: ["If I had wings, I would fly.", "If I had wings, I’d fly."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Write a sentence with I wish." },
      items: [
        { prompt: "I don’t speak Chinese.", answers: ["I wish I spoke Chinese.", "I wish I could speak Chinese."] },
        { prompt: "I can’t play tennis.", answers: ["I wish I could play tennis."] },
        { prompt: "I’m not on holiday.", answers: ["I wish I were on holiday.", "I wish I was on holiday."] },
        { prompt: "I have to get up early tomorrow.", answers: ["I wish I didn’t have to get up early tomorrow."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "wish", "I", "knew", "the answer."] },
        { words: ["If", "I", "had", "a car,", "I’d drive."] },
        { words: ["I", "wish", "I", "could", "stay longer."] },
        { words: ["I", "wish", "it", "weren’t", "so cold."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the realities with the wishes." },
      pairs: [
        ["I don’t have a garden.", "I wish I had a garden."],
        ["I can’t dance.", "I wish I could dance."],
        ["It’s Monday.", "I wish it were Saturday."],
        ["I’m always tired.", "I wish I had more energy."],
        ["My job is boring.", "I wish my job were more interesting."],
      ],
    },
  ],
})
