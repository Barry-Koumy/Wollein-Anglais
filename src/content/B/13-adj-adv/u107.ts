import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 107,
  title: "Comparatives (3): as… as, than",
  summary: { en: "Use as… as to say things are equal, not as… as for less, and use than / as with pronouns correctly." },
  lesson: [
    {
      title: "As… as and not as… as",
      en: "As + adjective/adverb + as means equal. Not as/so… as means less.",
      examples: [
        { en: "My bike is as fast as yours. (the same)" },
        { en: "Tom isn’t as tall as his brother. (= Tom is shorter)" },
        { en: "It’s not as cold as yesterday." },
        { en: "Twice as / three times as: Petrol is twice as expensive as it was." },
        { en: "As much as / as many as: I don’t earn as much as you." },
      ],
    },
    {
      title: "The same as",
      en: "We say the same as (not the same like).",
      examples: [
        { en: "Your phone is the same as mine." },
        { en: "She has the same job as her mother." },
      ],
    },
    {
      title: "Than me / than I am",
      en: "After than and as we can use object pronouns (me, him, her) or subject + auxiliary (I am, he does) — the second is more formal.",
      table: [
        ["Informal", "Formal"],
        ["She’s older than me.", "She’s older than I am."],
        ["He works as hard as her.", "He works as hard as she does."],
      ],
      examples: [
        { en: "You’re much better at this than I am." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with as, than or the same as." },
      items: [
        { prompt: "She’s as tall ___ her father.", blanks: [["as"]] },
        { prompt: "My house is bigger ___ yours.", blanks: [["than"]] },
        { prompt: "This book isn’t ___ good as the film.", blanks: [["as"]] },
        { prompt: "Your bag is ___ mine. Did we buy them in the same shop?", blanks: [["the same as"]] },
        { prompt: "He earns twice ___ much as I do.", blanks: [["as"]] },
        { prompt: "I don’t speak French as well ___ you.", blanks: [["as"]] },
        { prompt: "She’s older ___ I am.", blanks: [["than"]] },
        { prompt: "The weather today is ___ yesterday — grey and rainy.", blanks: [["the same as"]] },
        { prompt: "It’s not ___ expensive as I thought.", blanks: [["as", "so"]] },
        { prompt: "You’re much faster ___ me.", blanks: [["than"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "My score was the same ___ yours.", options: ["like", "as", "than", "that"], answer: 1 },
        { prompt: "He’s not ___ clever as he thinks.", options: ["more", "as", "than", "same"], answer: 1 },
        { prompt: "She can run as fast ___ me.", options: ["than", "as", "like", "that"], answer: 1 },
        { prompt: "This room is three times as big ___ the other one.", options: ["than", "as", "like", "so"], answer: 1 },
        { prompt: "You are taller ___ him.", options: ["as", "than", "that", "like"], answer: 1 },
        { prompt: "I didn’t enjoy it as ___ as I expected.", options: ["more", "much", "many", "most"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "She is as tall than her brother.", answers: ["She is as tall as her brother."] },
        { prompt: "My phone is the same like yours.", answers: ["My phone is the same as yours."] },
        { prompt: "He is not so clever like his sister.", answers: ["He is not as clever as his sister.", "He isn’t as clever as his sister."] },
        { prompt: "I am older as you.", answers: ["I am older than you.", "I’m older than you."] },
        { prompt: "This city is twice as big than mine.", answers: ["This city is twice as big as mine."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using not as… as." },
      items: [
        { prompt: "Anna is taller than Lisa. (Lisa…)", answers: ["Lisa isn’t as tall as Anna.", "Lisa is not as tall as Anna."] },
        { prompt: "The train is more comfortable than the bus. (The bus…)", answers: ["The bus isn’t as comfortable as the train.", "The bus is not as comfortable as the train."] },
        { prompt: "Today is warmer than yesterday. (Yesterday…)", answers: ["Yesterday wasn’t as warm as today.", "Yesterday was not as warm as today."] },
        { prompt: "He works harder than me. (I…)", answers: ["I don’t work as hard as him.", "I don’t work as hard as he does."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She", "isn’t", "as", "old", "as me."] },
        { words: ["Your", "car", "is", "the same", "as mine."] },
        { words: ["It’s", "twice", "as", "big", "as our flat."] },
        { words: ["He’s", "taller", "than", "I", "am."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["This test wasn’t as hard", "as the last one."],
        ["She has the same eyes", "as her mother."],
        ["I don’t have as much time", "as I would like."],
        ["He is much taller", "than his father."],
        ["The tickets cost twice as much", "as last year."],
      ],
    },
  ],
})
