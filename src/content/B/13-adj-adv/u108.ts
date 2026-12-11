import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 108,
  title: "Superlatives: the longest, the most enjoyable",
  summary: { en: "Form superlatives (the longest, the most enjoyable) and use them with in, of, and the present perfect." },
  lesson: [
    {
      title: "Form",
      en: "We use the + -est for short adjectives and the most / the least for longer ones. Spelling rules are the same as for comparatives.",
      table: [
        ["Adjective", "Superlative"],
        ["long", "the longest"],
        ["big", "the biggest"],
        ["happy", "the happiest"],
        ["enjoyable", "the most enjoyable"],
        ["good / bad / far", "the best / the worst / the furthest"],
      ],
      examples: [
        { en: "Mount Everest is the highest mountain in the world." },
        { en: "It was the most boring film I’ve ever seen." },
      ],
    },
    {
      title: "In, of, ever and one of",
      en: "After superlatives we use in for places and groups (in the world, in the class) and of for periods or numbers (of the year, of the three). We often use the present perfect with ever.",
      examples: [
        { en: "He’s the best player in the team." },
        { en: "It was the hottest day of the year." },
        { en: "She’s the nicest person I’ve ever met." },
        { en: "One of the + superlative + plural noun: It’s one of the oldest buildings in the city." },
        { en: "Most + adjective without the can mean “very”: That’s most kind of you." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Write the superlative form of the word in brackets." },
      items: [
        { prompt: "It’s the ___ (cold) winter for twenty years.", blanks: [["coldest"]] },
        { prompt: "She’s the ___ (intelligent) student in the class.", blanks: [["most intelligent"]] },
        { prompt: "That was the ___ (bad) meal I’ve ever eaten.", blanks: [["worst"]] },
        { prompt: "Who is the ___ (good) singer in the world?", blanks: [["best"]] },
        { prompt: "This is the ___ (easy) question of all.", blanks: [["easiest"]] },
        { prompt: "It’s one of the ___ (big) cities in Europe.", blanks: [["biggest"]] },
        { prompt: "What’s the ___ (far) you have ever run?", blanks: [["furthest", "farthest"]] },
        { prompt: "That’s the ___ (funny) joke I’ve ever heard.", blanks: [["funniest"]] },
        { prompt: "It was the ___ (exciting) day of my life.", blanks: [["most exciting"]] },
        { prompt: "Which is the ___ (expensive) of the three?", blanks: [["most expensive"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "It’s the tallest building ___ the city.", options: ["of", "in", "at", "on"], answer: 1 },
        { prompt: "She’s the best student ___ the three.", options: ["in", "of", "at", "on"], answer: 1 },
        { prompt: "This is the ___ book I’ve ever read.", options: ["more interesting", "most interesting", "interestingest", "most interested"], answer: 1 },
        { prompt: "He is one of the richest ___ in the world.", options: ["man", "men", "mans", "of men"], answer: 1 },
        { prompt: "That’s the ___ film I’ve ever seen!", options: ["baddest", "worst", "most bad", "worse"], answer: 1 },
        { prompt: "It was the ___ day of the year.", options: ["hotest", "hottest", "most hot", "hoter"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "She is the most tall girl in the school.", answers: ["She is the tallest girl in the school."] },
        { prompt: "It is the better restaurant in town.", answers: ["It is the best restaurant in town."] },
        { prompt: "He is one of the best player in the team.", answers: ["He is one of the best players in the team."] },
        { prompt: "This is the most cheap hotel.", answers: ["This is the cheapest hotel."] },
        { prompt: "It was the happiest day in my life.", answers: ["It was the happiest day of my life."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using a superlative + ever." },
      items: [
        { prompt: "I have never seen such a beautiful place.", answers: ["It’s the most beautiful place I’ve ever seen.", "It is the most beautiful place I have ever seen."] },
        { prompt: "I have never eaten such a good pizza.", answers: ["It’s the best pizza I’ve ever eaten.", "It is the best pizza I have ever eaten."] },
        { prompt: "I have never read such a boring book.", answers: ["It’s the most boring book I’ve ever read.", "It is the most boring book I have ever read."] },
        { prompt: "I have never met such a funny person.", answers: ["He’s the funniest person I’ve ever met.", "She’s the funniest person I’ve ever met.", "They’re the funniest person I’ve ever met."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["It’s", "the", "longest", "river", "in Europe."] },
        { words: ["She’s", "the", "kindest", "person", "I know."] },
        { words: ["What’s", "the", "most", "dangerous", "animal?"] },
        { words: ["It", "was", "one", "of", "the best days", "of my life."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The Pacific is the largest", "ocean in the world."],
        ["Today is the shortest", "day of the year."],
        ["She’s the youngest", "person in the team."],
        ["That was the worst", "storm in years."],
        ["It’s one of the most popular", "tourist attractions in Spain."],
      ],
    },
  ],
})
