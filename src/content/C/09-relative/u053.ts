import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 53,
  title: "Relative pronouns: choices and omission",
  summary: { en: "Choose relative pronouns (who, which, that, whom, zero) in defining and non-defining clauses, and know when they can be omitted." },
  lesson: [
    {
      title: "Defining and non-defining clauses",
      en: "Defining clauses identify which person or thing we mean; they have no commas, and we can use who, which or that. Non-defining clauses add extra information; they have commas, and we use who, whom or which, never that.",
      table: [
        ["Defining", "Non-defining"],
        ["The woman who/that lives next door is a vet.", "My sister, who lives in Oslo, is a vet."],
        ["The car which/that I bought is red.", "My car, which I bought last year, is red."],
      ],
      examples: [
        { en: "That is preferred after all, everything, nothing, something, only, and superlatives: It’s the best film that I’ve ever seen." },
        { en: "In non-defining clauses, which can refer to the whole previous clause: He was late again, which annoyed everyone." },
      ],
    },
    {
      title: "Leaving out the pronoun",
      en: "In defining clauses, we can omit the pronoun when it is the object of the clause. We cannot omit it when it is the subject, or in non-defining clauses.",
      table: [
        ["Object (can omit)", "Subject (cannot omit)"],
        ["The book (that) I read was long.", "The book that won the prize was long."],
        ["The man (who) we met was kind.", "The man who met us was kind."],
      ],
      examples: [
        { en: "Not: My father, I love very much, is ill. (non-defining — pronoun needed: whom / who)" },
        { en: "Whom is formal and used as an object: the people with whom she works. In informal English: the people (who) she works with." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with who, whom, which, that or – (no pronoun needed: type – or 0)." },
      items: [
        { prompt: "The man ___ fixed my car was very honest.", blanks: [["who", "that"]] },
        { prompt: "The book ___ you lent me is excellent.", blanks: [["–", "-", "0", "x", "which", "that"]] },
        { prompt: "My grandmother, ___ is 95, still lives alone.", blanks: [["who"]] },
        { prompt: "The people with ___ I work are very friendly.", blanks: [["whom"]] },
        { prompt: "He failed the exam, ___ surprised everyone.", blanks: [["which"]] },
        { prompt: "Everything ___ she said was true.", blanks: [["–", "-", "0", "x", "that"]] },
        { prompt: "This is the hotel ___ was recommended to us.", blanks: [["which", "that"]] },
        { prompt: "Mr Jones, ___ I met at the conference, is a lawyer.", blanks: [["whom", "who"]] },
        { prompt: "It’s the best meal ___ I’ve ever had.", blanks: [["–", "-", "0", "x", "that"]] },
        { prompt: "The bus ___ goes to the airport leaves from here.", blanks: [["which", "that"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "My brother, ___ lives in Canada, is visiting next week.", options: ["that", "who", "which", "–"], answer: 1 },
        { prompt: "The film ___ we watched was terrible.", options: ["what", "we watched", "who", "whom"], answer: 1 },
        { prompt: "The house, ___ was built in 1900, is for sale.", options: ["that", "which", "who", "what"], answer: 1 },
        { prompt: "She’s the person ___ I trust most.", options: ["which", "–", "whose", "what"], answer: 1 },
        { prompt: "The company ___ he works for is in Paris.", options: ["who", "that", "what", "whom"], answer: 1 },
        { prompt: "He lost his job, ___ was a shock to everyone.", options: ["that", "which", "what", "who"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "My mother, that is a teacher, loves books.", answers: ["My mother, who is a teacher, loves books."] },
        { prompt: "The man lives next door is a doctor.", answers: ["The man who lives next door is a doctor.", "The man that lives next door is a doctor."] },
        { prompt: "She didn’t call me, what made me angry.", answers: ["She didn’t call me, which made me angry."] },
        { prompt: "The people with who I live are students.", answers: ["The people with whom I live are students.", "The people I live with are students."] },
        { prompt: "Paris, I visited last year, is beautiful.", answers: ["Paris, which I visited last year, is beautiful."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Join the sentences using a relative clause." },
      items: [
        { prompt: "The woman is my aunt. You saw her at the shop.", answers: ["The woman you saw at the shop is my aunt.", "The woman who you saw at the shop is my aunt."] },
        { prompt: "My car broke down. It is only two years old. (non-defining)", answers: ["My car, which is only two years old, broke down."] },
        { prompt: "The train was cancelled. This meant we had to take a taxi.", answers: ["The train was cancelled, which meant we had to take a taxi."] },
        { prompt: "I spoke to a man. He was very helpful.", answers: ["The man I spoke to was very helpful.", "I spoke to a man who was very helpful."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["The", "film", "we", "saw", "was great."] },
        { words: ["My", "boss,", "who", "is", "French,", "speaks five languages."] },
        { words: ["He", "arrived", "late,", "which", "annoyed me."] },
        { words: ["It’s", "the", "only", "thing", "that matters."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The people who live upstairs", "are very noisy."],
        ["My father, who is a pilot,", "travels all over the world."],
        ["She passed all her exams,", "which was a great achievement."],
        ["The keys I lost", "were in my coat pocket."],
        ["The person to whom this letter is addressed", "has moved away."],
      ],
    },
  ],
})
