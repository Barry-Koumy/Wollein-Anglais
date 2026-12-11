import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 81,
  title: "Purpose and result: in order to, so as to, so that",
  summary: { en: "Express purpose with to, in order to, so as to, so that, and result with so, so… that, such… that, and with the result that." },
  lesson: [
    {
      title: "Purpose",
      en: "To-infinitive is the most common way to express purpose. In order to and so as to are more formal and are used especially in negatives (in order not to, so as not to). So that + clause is used when the subject changes or with modals (can, could, will, would).",
      table: [
        ["Structure", "Example"],
        ["to + infinitive", "I went out to buy some milk."],
        ["in order (not) to", "We left early in order to avoid the traffic."],
        ["so as (not) to", "I whispered so as not to wake the baby."],
        ["so that + modal", "I’ll leave the key so that you can get in."],
      ],
      examples: [
        { en: "Not: I whispered for not waking the baby. / I came here for study." },
        { en: "For + noun can express purpose: We stopped for lunch. / This knife is for cutting bread." },
      ],
    },
    {
      title: "Result",
      en: "So + clause gives a result. So + adjective/adverb + that and such (a/an) + adjective + noun + that give a result with emphasis. With the result that is formal.",
      examples: [
        { en: "It was raining, so we stayed in." },
        { en: "The film was so boring that I fell asleep." },
        { en: "It was such a boring film that I fell asleep." },
        { en: "The bridge collapsed, with the result that the town was cut off." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with to, in order to, so as not to, so that, so or such." },
      items: [
        { prompt: "I went to the bank ___ get some money.", blanks: [["to", "in order to"]] },
        { prompt: "I spoke quietly ___ wake anyone.", blanks: [["so as not to", "in order not to"]] },
        { prompt: "She saved money ___ she could buy a car.", blanks: [["so that"]] },
        { prompt: "The test was ___ difficult that nobody passed.", blanks: [["so"]] },
        { prompt: "It was ___ a long journey that we stopped twice.", blanks: [["such"]] },
        { prompt: "I was tired, ___ I went to bed.", blanks: [["so"]] },
        { prompt: "He took notes ___ he wouldn’t forget anything.", blanks: [["so that"]] },
        { prompt: "We left early ___ to miss the train.", blanks: [["so as not", "in order not"]] },
        { prompt: "She studied hard ___ pass the exam.", blanks: [["to", "in order to", "so as to"]] },
        { prompt: "They were ___ good friends that they shared everything.", blanks: [["such"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I came here ___ English.", options: ["for study", "to study", "for studying", "so as study"], answer: 1 },
        { prompt: "Turn the music down ___ I can sleep.", options: ["to", "so that", "in order to", "so as"], answer: 1 },
        { prompt: "We took a taxi ___ be late.", options: ["so that not", "so as not to", "for not", "to not to"], answer: 1 },
        { prompt: "He spoke ___ quickly that I couldn’t understand.", options: ["such", "so", "such a", "too"], answer: 1 },
        { prompt: "It was ___ terrible weather that we stayed in.", options: ["so", "such", "such a", "so a"], answer: 1 },
        { prompt: "I wrote it down ___ I wouldn’t forget.", options: ["in order to", "so that", "so as", "for to"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I went to Spain for learn Spanish.", answers: ["I went to Spain to learn Spanish."] },
        { prompt: "We left early for not miss the bus.", answers: ["We left early so as not to miss the bus.", "We left early in order not to miss the bus."] },
        { prompt: "It was so a good film that I watched it twice.", answers: ["It was such a good film that I watched it twice."] },
        { prompt: "She worked hard so that to get promoted.", answers: ["She worked hard so that she would get promoted.", "She worked hard to get promoted."] },
        { prompt: "The coffee was such hot that I couldn’t drink it.", answers: ["The coffee was so hot that I couldn’t drink it."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the words in brackets." },
      items: [
        { prompt: "I set an alarm because I didn’t want to oversleep. (so as not to)", answers: ["I set an alarm so as not to oversleep."] },
        { prompt: "I’ll give you my number. Then you can call me. (so that)", answers: ["I’ll give you my number so that you can call me."] },
        { prompt: "The house was very old. It was falling down. (so… that)", answers: ["The house was so old that it was falling down."] },
        { prompt: "He’s a very kind man. Everyone likes him. (such… that)", answers: ["He’s such a kind man that everyone likes him."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "left", "early", "to", "avoid the traffic."] },
        { words: ["She", "whispered", "so as", "not", "to wake him."] },
        { words: ["It", "was", "such", "a", "hot day."] },
        { words: ["I’ll", "write", "it", "down", "so that I remember."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["She went to the market", "to buy some vegetables."],
        ["I’ll leave the door open", "so that you can get in."],
        ["He was so tired", "that he fell asleep at his desk."],
        ["We spoke quietly", "so as not to disturb anyone."],
        ["It was such a lovely day", "that we went to the beach."],
      ],
    },
  ],
})
