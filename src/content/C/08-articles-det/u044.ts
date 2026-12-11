import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 44,
  title: "A/an or one?",
  summary: { en: "Choose between a/an and one: one for emphasis on number, contrast with other(s), and in fixed expressions; a/an elsewhere." },
  lesson: [
    {
      title: "A/an or one?",
      en: "Both a/an and one refer to a single thing, but one emphasises the number (only one, not two or more) or contrasts with other, another or a larger number. A/an simply introduces a singular countable noun.",
      table: [
        ["a / an", "one"],
        ["I’d like a coffee, please.", "I asked for one coffee, not two."],
        ["There’s a bank in the high street.", "There’s only one bank in the whole town."],
        ["She has a brother.", "One brother lives in Spain and the other in Peru."],
      ],
      examples: [
        { en: "One day / one morning (in stories): One day, a stranger arrived in town." },
        { en: "We use one with hundred, thousand, million for precision: one hundred and five." },
      ],
    },
    {
      title: "Fixed expressions and one + of",
      en: "We use one in expressions like one of + plural noun, one or two, one day, one after another, and in contrast: on (the) one hand… on the other hand. We use a in expressions of frequency and price: twice a week, two euros a kilo.",
      examples: [
        { en: "She is one of the best players in the world." },
        { en: "I’ve got one or two questions." },
        { en: "The guests arrived one after another." },
        { en: "I go swimming three times a week." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a, an or one." },
      items: [
        { prompt: "I’ve got ___ idea! Let’s have a picnic.", blanks: [["an"]] },
        { prompt: "Only ___ person passed the exam. Everyone else failed.", blanks: [["one"]] },
        { prompt: "___ day, I’ll write a novel.", blanks: [["One"]] },
        { prompt: "She is ___ of the most famous singers in Brazil.", blanks: [["one"]] },
        { prompt: "I need ___ umbrella. It’s raining.", blanks: [["an"]] },
        { prompt: "I visit my grandparents twice ___ month.", blanks: [["a"]] },
        { prompt: "There were two cakes — ___ chocolate and the other lemon.", blanks: [["one"]] },
        { prompt: "Can I have ___ glass of water?", blanks: [["a"]] },
        { prompt: "I had ___ or two problems with the software.", blanks: [["one"]] },
        { prompt: "These apples cost three euros ___ kilo.", blanks: [["a"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the more appropriate option." },
      items: [
        { prompt: "I’ve only got ___ pair of shoes.", options: ["a", "one", "an", "the"], answer: 1 },
        { prompt: "She works as ___ engineer.", options: ["one", "an", "a", "the"], answer: 1 },
        { prompt: "___ of my friends is getting married.", options: ["A", "One", "An", "The one"], answer: 1 },
        { prompt: "He has two cars: ___ is red and the other is black.", options: ["a", "one", "an", "the one of"], answer: 1 },
        { prompt: "It was ___ amazing experience.", options: ["one", "an", "a", "the one"], answer: 1 },
        { prompt: "I go to the cinema once ___ month.", options: ["one", "a", "the", "per one"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "She is a of the best teachers in the school.", answers: ["She is one of the best teachers in the school."] },
        { prompt: "I take the bus five times one week.", answers: ["I take the bus five times a week."] },
        { prompt: "We only have a bathroom for six people. (emphasis on number)", answers: ["We only have one bathroom for six people."] },
        { prompt: "One day I went shopping and I bought one shirt. (no emphasis on number)", answers: ["One day I went shopping and I bought a shirt."] },
        { prompt: "I have one or more question.", answers: ["I have one or two questions.", "I have one or more questions."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using one." },
      items: [
        { prompt: "There isn’t more than a single shop in the village.", answers: ["There is only one shop in the village.", "There’s only one shop in the village."] },
        { prompt: "Some day in the future, we’ll meet again.", answers: ["One day, we’ll meet again."] },
        { prompt: "She is among the best doctors in the country.", answers: ["She is one of the best doctors in the country."] },
        { prompt: "I have a few questions — just a couple.", answers: ["I have one or two questions."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["One", "of", "my", "sisters", "is an artist."] },
        { words: ["I", "go", "running", "three times", "a week."] },
        { words: ["There’s", "only", "one", "chair", "left."] },
        { words: ["One", "day", "she", "disappeared."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I have two brothers.", "One is a teacher, and the other is a nurse."],
        ["On the one hand, it’s cheap;", "on the other hand, it’s ugly."],
        ["He drinks two litres of water", "a day."],
        ["The children came in", "one after another."],
        ["She’s one of", "the kindest people I know."],
      ],
    },
  ],
})
