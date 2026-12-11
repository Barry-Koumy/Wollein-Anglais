import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 45,
  title: "A/an, the and zero article (1): general and specific",
  summary: { en: "Use the, a/an and zero article for general and specific meanings, with countable, uncountable and plural nouns." },
  lesson: [
    {
      title: "General and specific",
      en: "For general statements about plural and uncountable nouns we use no article. When we mean a specific thing or group, known from the context, we use the.",
      table: [
        ["General (zero article)", "Specific (the)"],
        ["Cats are independent animals.", "The cats next door are very noisy."],
        ["I love music.", "The music at the wedding was great."],
        ["Life is short.", "The life of a soldier is hard."],
      ],
      examples: [
        { en: "A/an + singular noun can also be general: A doctor must be patient. (= any doctor)" },
        { en: "The + singular noun can refer to a whole class of things: The tiger is in danger of extinction. / The computer has changed our lives." },
      ],
    },
    {
      title: "First mention, unique things and superlatives",
      en: "We use a/an when we mention something for the first time and the when it is known. We use the for unique things, superlatives, ordinals and only.",
      examples: [
        { en: "I bought a lamp and a rug. The lamp was cheap, but the rug was expensive." },
        { en: "the sun, the sky, the internet, the government" },
        { en: "It’s the best restaurant in town. / the first time / the only person" },
        { en: "Adjectives + the for groups of people: the rich, the poor, the elderly, the unemployed." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a, an, the or – (zero article: type – or 0)." },
      items: [
        { prompt: "___ water is essential for life.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "___ water in this river is polluted.", blanks: [["The"]] },
        { prompt: "She’s ___ best student in the class.", blanks: [["the"]] },
        { prompt: "I saw ___ interesting film last night.", blanks: [["an"]] },
        { prompt: "___ film was about a family in Italy.", blanks: [["The"]] },
        { prompt: "___ children need love and attention.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "___ internet has changed everything.", blanks: [["The"]] },
        { prompt: "He gave all his money to ___ poor.", blanks: [["the"]] },
        { prompt: "___ elephant is the largest land animal.", blanks: [["The", "An"]] },
        { prompt: "I don’t like ___ coffee. It’s too bitter.", blanks: [["–", "-", "0", "x"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "___ honesty is the best policy.", options: ["The", "–", "A", "An"], answer: 1 },
        { prompt: "Have you seen ___ moon tonight?", options: ["a", "the", "–", "one"], answer: 1 },
        { prompt: "___ books on the table are mine.", options: ["–", "The", "A", "Some the"], answer: 1 },
        { prompt: "She is ___ only person who knows the truth.", options: ["an", "the", "–", "a"], answer: 1 },
        { prompt: "I need ___ advice.", options: ["an", "some", "the an", "a"], answer: 1 },
        { prompt: "___ rich should pay more taxes.", options: ["–", "The", "A", "Some"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "The life is beautiful.", answers: ["Life is beautiful."] },
        { prompt: "I love the music of all kinds.", answers: ["I love music of all kinds."] },
        { prompt: "She is best player in the team.", answers: ["She is the best player in the team."] },
        { prompt: "Sun is very hot today.", answers: ["The sun is very hot today."] },
        { prompt: "Elderly need more care.", answers: ["The elderly need more care."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite making the statement general (no article, plural or uncountable)." },
      items: [
        { prompt: "The dogs in our street are noisy. (general: dogs)", answers: ["Dogs are noisy."] },
        { prompt: "The coffee in this café is strong. (general: coffee)", answers: ["Coffee is strong."] },
        { prompt: "The tiger is an endangered species. (plural)", answers: ["Tigers are an endangered species."] },
        { prompt: "A teacher needs patience. (plural)", answers: ["Teachers need patience."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["The", "rich", "are", "getting", "richer."] },
        { words: ["Love", "is", "all", "you", "need."] },
        { words: ["The", "sun", "rises", "in", "the east."] },
        { words: ["She’s", "the", "only", "one", "who came."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Money", "can’t buy happiness."],
        ["The money in my wallet", "isn’t enough for a taxi."],
        ["The whale", "is the largest mammal on Earth."],
        ["I met a man on the train.", "The man was a famous writer."],
        ["The unemployed", "need more support from the state."],
      ],
    },
  ],
})
