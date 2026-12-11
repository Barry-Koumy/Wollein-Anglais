import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 96,
  title: "Extra-information clauses (2): prepositions and which",
  summary: { en: "Use prepositions with whom/which in extra information clauses, all of / most of whom, and which referring to a whole clause." },
  lesson: [
    {
      title: "Preposition + whom / which",
      en: "In extra information clauses, a preposition can go before whom (people) or which (things), especially in formal English. In informal English the preposition goes at the end.",
      examples: [
        { en: "Mr Ward, to whom I spoke on the phone, was very helpful. (formal)" },
        { en: "Mr Ward, who I spoke to on the phone, was very helpful. (informal)" },
        { en: "The house, for which they paid a fortune, is falling down." },
      ],
    },
    {
      title: "All of whom, most of which…",
      en: "We can use all of / most of / none of / some of / neither of / many of + whom/which.",
      table: [
        ["Example", "Meaning"],
        ["I have two brothers, both of whom are doctors.", "Both of them are doctors."],
        ["She wrote ten books, most of which were bestsellers.", "Most of them were bestsellers."],
        ["We were given three options, none of which were good.", "None of them were good."],
      ],
      examples: [
      ],
    },
    {
      title: "Which referring to a whole clause",
      en: "Which can refer to the whole previous clause, not just one noun. We cannot use what in this way.",
      examples: [
        { en: "It rained all day, which was a shame." },
        { en: "She didn’t call me, which made me angry. (not what made me angry)" },
        { en: "He passed his test, which surprised everyone." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with whom or which." },
      items: [
        { prompt: "Mrs Kay, with ___ I worked for years, has retired.", blanks: [["whom"]] },
        { prompt: "He has two sons, both of ___ live abroad.", blanks: [["whom"]] },
        { prompt: "She bought three dresses, none of ___ fitted her.", blanks: [["which"]] },
        { prompt: "The train was late, ___ meant we missed the start.", blanks: [["which"]] },
        { prompt: "The firm, for ___ she has worked for ten years, is closing.", blanks: [["which"]] },
        { prompt: "The students, most of ___ were tired, went to bed early.", blanks: [["whom"]] },
        { prompt: "He offered to pay, ___ was very kind of him.", blanks: [["which"]] },
        { prompt: "I have lots of books, many of ___ I’ve never read.", blanks: [["which"]] },
        { prompt: "The man to ___ I was talking is my uncle.", blanks: [["whom"]] },
        { prompt: "She didn’t remember my name, ___ was embarrassing.", blanks: [["which"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "He failed the exam, ___ upset his parents.", options: ["what", "which", "that", "who"], answer: 1 },
        { prompt: "I have three cousins, all of ___ live in Spain.", options: ["them", "whom", "who", "which"], answer: 1 },
        { prompt: "The guests, most of ___ were from abroad, loved the party.", options: ["who", "whom", "which", "them"], answer: 1 },
        { prompt: "We visited four castles, two of ___ were in ruins.", options: ["them", "which", "whom", "what"], answer: 1 },
        { prompt: "The boss, ___ I report every week, is very busy.", options: ["to who", "to whom", "whom to", "which to"], answer: 1 },
        { prompt: "They gave me a free upgrade, ___ was a nice surprise.", options: ["what", "which", "that", "it"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "She lost her job, what was a big shock.", answers: ["She lost her job, which was a big shock."] },
        { prompt: "I have two sisters, both of them are married.", answers: ["I have two sisters, both of whom are married."] },
        { prompt: "The players, most of who were young, played well.", answers: ["The players, most of whom were young, played well."] },
        { prompt: "He arrived late, that annoyed everyone.", answers: ["He arrived late, which annoyed everyone."] },
        { prompt: "The company, for that she works, is very big.", answers: ["The company, for which she works, is very big.", "The company, which she works for, is very big."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Join the sentences using the words in brackets." },
      items: [
        { prompt: "I have many friends. Most of them live in Paris. (most of whom)", answers: ["I have many friends, most of whom live in Paris."] },
        { prompt: "She has two cars. Neither of them works. (neither of which)", answers: ["She has two cars, neither of which works."] },
        { prompt: "He told me the truth. This surprised me. (which)", answers: ["He told me the truth, which surprised me."] },
        { prompt: "I met ten people. None of them spoke English. (none of whom)", answers: ["I met ten people, none of whom spoke English."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She", "has", "three", "kids,", "all", "of", "whom", "are teenagers."] },
        { words: ["The", "weather", "was", "great,", "which", "was lucky."] },
        { words: ["The", "man", "to", "whom", "I", "spoke", "was rude."] },
        { words: ["He", "wrote", "six", "novels,", "two", "of", "which", "became films."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The meeting finished early,", "which meant we could go home."],
        ["I invited twenty people,", "most of whom came."],
        ["We saw three flats,", "none of which we liked."],
        ["The doctor, to whom I explained my problem,", "was very patient."],
        ["She passed all her exams,", "which made her parents proud."],
      ],
    },
  ],
})
