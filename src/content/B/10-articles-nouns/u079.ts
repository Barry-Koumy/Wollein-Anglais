import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 79,
  title: "Singular and plural: tricky nouns",
  summary: { en: "Learn nouns that are always plural (trousers, scissors), nouns ending in -s that are singular (news, maths), and group nouns." },
  lesson: [
    {
      title: "Plural nouns and pairs",
      en: "Some nouns are only plural and take a plural verb: trousers, jeans, shorts, glasses, scissors, pyjamas, tights. To count them we say a pair of. Others: clothes, goods, belongings, outskirts, stairs.",
      examples: [
        { en: "My jeans are too tight. (not My jeans is)" },
        { en: "I need a new pair of glasses." },
        { en: "Where are the scissors?" },
        { en: "Police and people are plural: The police are coming. / Many people were there." },
      ],
    },
    {
      title: "Singular nouns ending in -s",
      en: "News is uncountable and singular. Subjects like mathematics, physics, economics, athletics and gymnastics are singular. Some nouns have the same singular and plural form: a means / two means, a species, a series, sheep, fish.",
      table: [
        ["Noun", "Verb"],
        ["news", "The news is on at nine."],
        ["maths / physics", "Maths is my favourite subject."],
        ["a series / species", "This series is very popular."],
      ],
      examples: [
        { en: "Group nouns (team, family, government, company) can take a singular or plural verb in British English: The team is/are playing well." },
      ],
    },
    {
      title: "Numbers and amounts",
      en: "We use a singular verb with a sum of money, a distance or a period of time.",
      examples: [
        { en: "Fifty euros is too much for a T-shirt." },
        { en: "Three kilometres isn’t far to walk." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with is or are." },
      items: [
        { prompt: "My new glasses ___ very expensive.", blanks: [["are"]] },
        { prompt: "The news ___ really surprising.", blanks: [["is"]] },
        { prompt: "Physics ___ a difficult subject.", blanks: [["is"]] },
        { prompt: "The police ___ looking for a missing man.", blanks: [["are"]] },
        { prompt: "These trousers ___ too long for me.", blanks: [["are"]] },
        { prompt: "Twenty minutes ___ a long time to wait.", blanks: [["is"]] },
        { prompt: "Where ___ my scissors?", blanks: [["are"]] },
        { prompt: "A new species of bird ___ been discovered.", blanks: [["has"]] },
        { prompt: "The people next door ___ very friendly.", blanks: [["are"]] },
        { prompt: "Economics ___ what she studies.", blanks: [["is"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I need ___ new jeans.", options: ["a", "some", "an", "one"], answer: 1 },
        { prompt: "The news ___ not good.", options: ["are", "is", "were", "have"], answer: 1 },
        { prompt: "How many ___ are there in the field?", options: ["sheeps", "sheep", "sheepes", "a sheep"], answer: 1 },
        { prompt: "Where ___ my pyjamas?", options: ["is", "are", "was", "has"], answer: 1 },
        { prompt: "Athletics ___ my favourite sport.", options: ["are", "is", "were", "have been"], answer: 1 },
        { prompt: "I bought ___ of shorts.", options: ["a shorts", "a pair", "one", "some pair"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "My trousers is dirty.", answers: ["My trousers are dirty."] },
        { prompt: "The news are on TV now.", answers: ["The news is on TV now."] },
        { prompt: "I need a new scissor.", answers: ["I need some new scissors.", "I need a new pair of scissors."] },
        { prompt: "Mathematics are hard.", answers: ["Mathematics is hard."] },
        { prompt: "The police is coming.", answers: ["The police are coming."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using a pair of." },
      items: [
        { prompt: "I bought new jeans.", answers: ["I bought a new pair of jeans."] },
        { prompt: "She needs glasses for reading.", answers: ["She needs a pair of glasses for reading."] },
        { prompt: "Can you lend me some scissors?", answers: ["Can you lend me a pair of scissors?"] },
        { prompt: "He packed two shorts.", answers: ["He packed two pairs of shorts."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["The", "news", "is", "very", "bad."] },
        { words: ["I", "need", "a", "pair", "of sunglasses."] },
        { words: ["Ten euros", "is", "not", "enough."] },
        { words: ["My", "clothes", "are", "in the bag."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Gymnastics", "is a very popular sport."],
        ["My headphones", "are broken."],
        ["The stairs", "are very steep."],
        ["A hundred kilometres", "is a long way to cycle."],
        ["The goods", "were delivered yesterday."],
      ],
    },
  ],
})
