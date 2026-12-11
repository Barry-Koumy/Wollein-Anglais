import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 131,
  title: "Adjective + preposition (2)",
  summary: { en: "Learn more adjective + preposition combinations: good at, interested in, afraid of, famous for, similar to, different from." },
  lesson: [
    {
      title: "Adjective + of",
      en: "Several common adjectives take of.",
      table: [
        ["Adjective", "Example"],
        ["afraid / scared / frightened / terrified of", "She’s afraid of dogs."],
        ["proud / ashamed of", "I’m proud of you."],
        ["aware / conscious of", "Are you aware of the risks?"],
        ["capable / incapable of", "He’s capable of doing better."],
        ["fond / tired / sick / full / short / jealous of", "I’m tired of waiting."],
      ],
      examples: [
        { en: "The room was full of people." },
      ],
    },
    {
      title: "Adjective + at, in, for, to, on, from",
      en: "Other adjectives have their own preposition.",
      table: [
        ["Preposition", "Adjectives"],
        ["at", "good / bad / brilliant / hopeless at"],
        ["in", "interested / involved in"],
        ["for", "famous / responsible / known for"],
        ["to", "similar / married / used to"],
        ["on", "keen / dependent on"],
        ["from / to", "different from (or to)"],
      ],
      examples: [
        { en: "She’s brilliant at maths." },
        { en: "Are you interested in art?" },
        { en: "The town is famous for its cheese." },
        { en: "Your bag is similar to mine." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the correct preposition." },
      items: [
        { prompt: "I’ve never been very good ___ sport.", blanks: [["at"]] },
        { prompt: "She’s interested ___ photography.", blanks: [["in"]] },
        { prompt: "My little brother is scared ___ the dark.", blanks: [["of"]] },
        { prompt: "Who is responsible ___ this mess?", blanks: [["for"]] },
        { prompt: "Your phone is very similar ___ mine.", blanks: [["to"]] },
        { prompt: "He’s very proud ___ his children.", blanks: [["of"]] },
        { prompt: "I’m not very keen ___ spicy food.", blanks: [["on"]] },
        { prompt: "This city is famous ___ its architecture.", blanks: [["for"]] },
        { prompt: "I’m tired ___ doing the same thing every day.", blanks: [["of"]] },
        { prompt: "London is very different ___ Paris.", blanks: [["from", "to"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "He’s hopeless ___ cooking.", options: ["in", "at", "on", "of"], answer: 1 },
        { prompt: "She’s married ___ a doctor.", options: ["with", "to", "for", "of"], answer: 1 },
        { prompt: "I’m fond ___ my old teacher.", options: ["to", "of", "for", "with"], answer: 1 },
        { prompt: "Are you aware ___ the problem?", options: ["about", "of", "for", "at"], answer: 1 },
        { prompt: "The bottle is full ___ water.", options: ["with of", "of", "from", "at"], answer: 1 },
        { prompt: "She’s very involved ___ the project.", options: ["on", "in", "at", "for"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I’m very good in languages.", answers: ["I’m very good at languages."] },
        { prompt: "He’s interested on history.", answers: ["He’s interested in history."] },
        { prompt: "She’s married with an Italian.", answers: ["She’s married to an Italian."] },
        { prompt: "I’m afraid from spiders.", answers: ["I’m afraid of spiders."] },
        { prompt: "This hotel is famous of its views.", answers: ["This hotel is famous for its views."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the adjective in brackets + preposition." },
      items: [
        { prompt: "She plays the piano extremely well. (brilliant)", answers: ["She’s brilliant at playing the piano.", "She is brilliant at the piano."] },
        { prompt: "Spiders frighten me. (afraid)", answers: ["I’m afraid of spiders.", "I am afraid of spiders."] },
        { prompt: "I like history a lot. (interested)", answers: ["I’m interested in history.", "I am interested in history."] },
        { prompt: "My sister and I look alike. (similar)", answers: ["My sister is similar to me.", "I am similar to my sister.", "I’m similar to my sister."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She’s", "very", "proud", "of", "her son."] },
        { words: ["Are", "you", "good", "at", "tennis?"] },
        { words: ["This", "area", "is", "famous", "for its wine."] },
        { words: ["I’m", "not", "keen", "on", "horror films."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["He is very jealous", "of his brother’s success."],
        ["The region is known", "for its beautiful beaches."],
        ["I’m not very interested", "in politics."],
        ["She has always been good", "at languages."],
        ["Our house is very different", "from yours."],
      ],
    },
  ],
})
