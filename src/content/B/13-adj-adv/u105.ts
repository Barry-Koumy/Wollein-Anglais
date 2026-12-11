import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 105,
  title: "Comparatives (1): cheaper, more expensive",
  summary: { en: "Form comparatives with -er (cheaper) for short adjectives and more (more expensive) for longer ones." },
  lesson: [
    {
      title: "-er or more?",
      en: "We use -er for one-syllable adjectives and two-syllable adjectives ending in -y. We use more for most other adjectives of two or more syllables, and for adverbs ending in -ly.",
      table: [
        ["Type", "Comparative"],
        ["short (one syllable)", "cheap → cheaper, big → bigger, nice → nicer"],
        ["ending in -y", "easy → easier, happy → happier, early → earlier"],
        ["long (two+ syllables)", "expensive → more expensive, modern → more modern"],
        ["-ly adverbs", "slowly → more slowly, carefully → more carefully"],
      ],
      examples: [
        { en: "Some adjectives use both: quieter / more quiet, clever / more clever, narrow, simple." },
        { en: "Less is the opposite of more: This car is less expensive." },
      ],
    },
    {
      title: "Irregular comparatives",
      en: "A few very common adjectives and adverbs have irregular comparative forms.",
      table: [
        ["Base", "Comparative"],
        ["good / well", "better"],
        ["bad / badly", "worse"],
        ["far", "further / farther"],
      ],
      examples: [
        { en: "Is your leg feeling better today?" },
        { en: "The weather got worse." },
        { en: "How much further is it?" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Write the comparative form of the word in brackets." },
      items: [
        { prompt: "This chair is ___ (comfortable) than that one.", blanks: [["more comfortable"]] },
        { prompt: "My brother is ___ (old) than me.", blanks: [["older"]] },
        { prompt: "Today is ___ (hot) than yesterday.", blanks: [["hotter"]] },
        { prompt: "The test was ___ (easy) than I expected.", blanks: [["easier"]] },
        { prompt: "Can you speak ___ (slowly), please?", blanks: [["more slowly"]] },
        { prompt: "Her English is ___ (good) than mine.", blanks: [["better"]] },
        { prompt: "The traffic is ___ (bad) today than usual.", blanks: [["worse"]] },
        { prompt: "This street is ___ (busy) than ours.", blanks: [["busier"]] },
        { prompt: "Is it much ___ (far) to the beach?", blanks: [["further", "farther"]] },
        { prompt: "Gold is ___ (expensive) than silver.", blanks: [["more expensive"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "My car is ___ than yours.", options: ["more fast", "faster", "fastest", "more faster"], answer: 1 },
        { prompt: "She’s ___ than her sister.", options: ["more pretty", "prettier", "prettiest", "more prettier"], answer: 1 },
        { prompt: "This film is ___ than the book.", options: ["interestinger", "more interesting", "most interesting", "interesting more"], answer: 1 },
        { prompt: "I feel ___ today.", options: ["more good", "better", "best", "gooder"], answer: 1 },
        { prompt: "He drives ___ than his wife.", options: ["carefuler", "more carefully", "more careful", "carefully more"], answer: 1 },
        { prompt: "The weather is getting ___.", options: ["badder", "worse", "worst", "more bad"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "This exercise is more easy than the last one.", answers: ["This exercise is easier than the last one."] },
        { prompt: "He is more taller than me.", answers: ["He is taller than me.", "He is taller than I am."] },
        { prompt: "My new job is more good than my old one.", answers: ["My new job is better than my old one."] },
        { prompt: "Her house is biger than mine.", answers: ["Her house is bigger than mine."] },
        { prompt: "Can you work more quick?", answers: ["Can you work more quickly?", "Can you work quicker?"] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the comparative of the adjective in brackets." },
      items: [
        { prompt: "My bag isn’t as heavy as yours. (heavy)", answers: ["Your bag is heavier than mine."] },
        { prompt: "The bus isn’t as fast as the train. (fast)", answers: ["The train is faster than the bus."] },
        { prompt: "This hotel is not as modern as that one. (modern)", answers: ["That hotel is more modern than this one."] },
        { prompt: "Yesterday wasn’t as cold as today. (cold)", answers: ["Today is colder than yesterday."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["My", "sister", "is", "younger", "than me."] },
        { words: ["This", "one", "is", "more", "expensive."] },
        { words: ["The", "weather", "is", "getting", "better."] },
        { words: ["Can", "you", "speak", "more", "clearly?"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the adjectives with their comparatives." },
      pairs: [
        ["good", "better"],
        ["bad", "worse"],
        ["far", "further"],
        ["thin", "thinner"],
        ["dry", "drier"],
      ],
    },
  ],
})
