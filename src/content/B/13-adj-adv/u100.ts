import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 100,
  title: "Adjectives and adverbs (1): quick or quickly?",
  summary: { en: "Use adjectives to describe nouns and adverbs (often -ly) to describe verbs, adjectives and other adverbs." },
  lesson: [
    {
      title: "Adjective or adverb?",
      en: "Adjectives tell us about a noun. Adverbs tell us about a verb: how something happens or how somebody does something. Many adverbs are adjective + -ly.",
      table: [
        ["Adjective", "Adverb"],
        ["a quick lunch", "She ate quickly."],
        ["a careful driver", "He drives carefully."],
        ["a quiet voice", "Please speak quietly."],
      ],
      examples: [
        { en: "Spelling: easy → easily, gentle → gently, terrible → terribly, automatic → automatically." },
      ],
    },
    {
      title: "Adverbs before adjectives and adverbs",
      en: "Adverbs can also describe adjectives and other adverbs: extremely, unusually, terribly, completely, reasonably.",
      examples: [
        { en: "The hotel was reasonably cheap. (not reasonable cheap)" },
        { en: "It was terribly cold." },
        { en: "She speaks English incredibly well." },
        { en: "Some words ending in -ly are adjectives, not adverbs: friendly, lovely, lonely, silly, ugly. We say in a friendly way." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the adjective or the adverb form of the word in brackets." },
      items: [
        { prompt: "She sings ___ (beautiful).", blanks: [["beautifully"]] },
        { prompt: "He’s a very ___ (careful) driver.", blanks: [["careful"]] },
        { prompt: "Please drive ___ (careful).", blanks: [["carefully"]] },
        { prompt: "The exam was ___ (surprising) easy.", blanks: [["surprisingly"]] },
        { prompt: "I ___ (complete) forgot your birthday. Sorry!", blanks: [["completely"]] },
        { prompt: "They spoke very ___ (quiet).", blanks: [["quietly"]] },
        { prompt: "It’s an ___ (easy) question.", blanks: [["easy"]] },
        { prompt: "I passed the test ___ (easy).", blanks: [["easily"]] },
        { prompt: "The film was ___ (extreme) long.", blanks: [["extremely"]] },
        { prompt: "She smiled at me in a ___ (friendly) way.", blanks: [["friendly"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "He drives very ___.", options: ["dangerous", "dangerously", "danger", "dangerousness"], answer: 1 },
        { prompt: "She is a ___ swimmer.", options: ["quickly", "quick", "quicklier", "quicker than"], answer: 1 },
        { prompt: "The room was ___ clean.", options: ["perfect", "perfectly", "perfection", "perfects"], answer: 1 },
        { prompt: "He explained it very ___.", options: ["clear", "clearly", "clearer", "clearness"], answer: 1 },
        { prompt: "She looked at me ___.", options: ["angry", "angrily", "anger", "angrier"], answer: 1 },
        { prompt: "It was a ___ day.", options: ["terribly", "terrible", "terror", "terribleness"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "He speaks English very good.", answers: ["He speaks English very well."] },
        { prompt: "She works very hardly.", answers: ["She works very hard."] },
        { prompt: "The bus was incredible slow.", answers: ["The bus was incredibly slow."] },
        { prompt: "Walk quick! We’re late.", answers: ["Walk quickly! We’re late."] },
        { prompt: "He spoke to me friendly.", answers: ["He spoke to me in a friendly way."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using an adverb." },
      items: [
        { prompt: "She is a slow walker. (She walks…)", answers: ["She walks slowly."] },
        { prompt: "He is a careless writer. (He writes…)", answers: ["He writes carelessly."] },
        { prompt: "They are polite speakers. (They speak…)", answers: ["They speak politely."] },
        { prompt: "She is a fluent speaker of Spanish. (She speaks Spanish…)", answers: ["She speaks Spanish fluently."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She", "answered", "the question", "correctly."] },
        { words: ["The", "test", "was", "unbelievably", "difficult."] },
        { words: ["He", "closed", "the", "door", "quietly."] },
        { words: ["They", "were", "extremely", "helpful."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The children played", "happily in the garden."],
        ["He was seriously", "injured in the accident."],
        ["She dresses", "very elegantly."],
        ["The museum was", "surprisingly empty."],
        ["Please read the instructions", "carefully."],
      ],
    },
  ],
})
