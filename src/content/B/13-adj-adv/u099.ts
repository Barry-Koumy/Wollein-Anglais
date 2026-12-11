import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 99,
  title: "Adjective order; adjectives after look, feel, seem",
  summary: { en: "Put adjectives in the right order (a nice new house) and use adjectives after linking verbs (you look tired)." },
  lesson: [
    {
      title: "Order of adjectives",
      en: "Opinion adjectives (nice, beautiful, interesting) usually come before fact adjectives (size, age, shape, colour, origin, material, purpose).",
      table: [
        ["opinion", "size", "age", "shape", "colour", "origin", "material", "noun"],
        ["a lovely", "small", "old", "–", "–", "French", "–", "village"],
        ["a beautiful", "–", "new", "–", "red", "–", "silk", "dress"],
        ["an interesting", "–", "–", "round", "–", "–", "wooden", "table"],
      ],
      examples: [
        { en: "a big black cat / a nice long holiday / a tall young man" },
        { en: "We don’t normally use and between adjectives before a noun, except colours: a black and white photo." },
      ],
    },
    {
      title: "Adjectives after be, look, feel, seem…",
      en: "After be, look, feel, sound, taste, smell, seem, get, become we use an adjective (not an adverb), because it describes the subject.",
      examples: [
        { en: "You look tired. (not tiredly)" },
        { en: "This soup tastes delicious." },
        { en: "Your idea sounds interesting." },
        { en: "He seemed nervous before the exam." },
        { en: "Compare: She looked happy. (adjective — her appearance) / She looked at me happily. (adverb — how she looked at me)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Put the adjectives in brackets in the right order." },
      items: [
        { prompt: "a ___ ___ table (wooden / round)", blanks: [["round"], ["wooden"]] },
        { prompt: "an ___ ___ car (expensive / German)", blanks: [["expensive"], ["German"]] },
        { prompt: "a ___ ___ dog (black / big)", blanks: [["big"], ["black"]] },
        { prompt: "some ___ ___ shoes (leather / old)", blanks: [["old"], ["leather"]] },
        { prompt: "a ___ ___ city (Italian / beautiful)", blanks: [["beautiful"], ["Italian"]] },
        { prompt: "a ___ ___ girl (young / tall)", blanks: [["tall"], ["young"]] },
        { prompt: "This cake tastes ___ (wonderful / wonderfully).", blanks: [["wonderful"]] },
        { prompt: "You look ___ (sad / sadly). What’s wrong?", blanks: [["sad"]] },
        { prompt: "The plan sounds ___ (good / well).", blanks: [["good"]] },
        { prompt: "She felt ___ (nervous / nervously) before her interview.", blanks: [["nervous"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "She bought a ___ dress.", options: ["silk red beautiful", "beautiful red silk", "red beautiful silk", "silk beautiful red"], answer: 1 },
        { prompt: "They live in a ___ house.", options: ["white big old", "big old white", "old white big", "white old big"], answer: 1 },
        { prompt: "This milk smells ___.", options: ["badly", "bad", "worse", "badness"], answer: 1 },
        { prompt: "He looked ___ at the photos.", options: ["sad", "sadly", "sadness", "more sad"], answer: 1 },
        { prompt: "You sound ___. Have you got a cold?", options: ["strangely", "strange", "stranger", "strangeness"], answer: 1 },
        { prompt: "It’s a ___ table.", options: ["wooden lovely", "lovely wooden", "lovely and wooden", "wood lovely"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "She has a red new car.", answers: ["She has a new red car."] },
        { prompt: "You look beautifully today.", answers: ["You look beautiful today."] },
        { prompt: "It’s a wooden old box.", answers: ["It’s an old wooden box."] },
        { prompt: "This tastes very nicely.", answers: ["This tastes very nice."] },
        { prompt: "They live in a French lovely village.", answers: ["They live in a lovely French village."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Describe each thing using the adjectives in the correct order." },
      items: [
        { prompt: "a sofa: comfortable / grey / large", answers: ["a comfortable large grey sofa", "a large comfortable grey sofa"] },
        { prompt: "a vase: Chinese / old / beautiful", answers: ["a beautiful old Chinese vase"] },
        { prompt: "a ring: gold / small / lovely", answers: ["a lovely small gold ring", "a lovely little gold ring"] },
        { prompt: "a jacket: leather / black / new", answers: ["a new black leather jacket"] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She", "has", "a", "lovely", "old", "house."] },
        { words: ["You", "look", "really", "happy", "today."] },
        { words: ["It’s", "a", "small", "plastic", "bag."] },
        { words: ["The", "music", "sounds", "great."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["This coffee tastes", "strong."],
        ["You seem", "worried about something."],
        ["The flowers smell", "lovely."],
        ["He became", "very famous."],
        ["Your plan sounds", "perfect."],
      ],
    },
  ],
})
