import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 51,
  title: "All, whole, every and each",
  summary: { en: "Use all, whole, every and each with fine distinctions of meaning and grammar." },
  lesson: [
    {
      title: "All and whole",
      en: "All and whole both mean “complete”. Whole goes after a determiner (the, my, a) and is used with singular countable nouns. All is used with plural and uncountable nouns, and with singular nouns for time.",
      table: [
        ["all", "whole"],
        ["all the cake / all (of) the cake", "the whole cake"],
        ["all day / all night", "the whole day / the whole night"],
        ["all the books (plural)", "whole books (complete books, not parts)"],
      ],
      examples: [
        { en: "Whole is not used with uncountable nouns: all the money (not the whole money)." },
        { en: "All can come after the subject or auxiliary: They all came. / We have all finished." },
      ],
    },
    {
      title: "Every and each",
      en: "Every and each both take singular nouns. Each sees things individually, one by one; every sees them as a group. Each can refer to two things; every cannot. Each can be used alone as a pronoun; every needs every one.",
      examples: [
        { en: "Each of the two candidates spoke for ten minutes." },
        { en: "Every seat was taken." },
        { en: "The children each received a present." },
        { en: "Every one of the windows was broken. (not every of)" },
        { en: "Every + time expression = how often: every other week, every three days." },
        { en: "We say almost every / nearly every but not almost each." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with all, whole, every or each." },
      items: [
        { prompt: "I spent the ___ weekend cleaning the house.", blanks: [["whole"]] },
        { prompt: "She gave a sweet to ___ of the two children.", blanks: [["each"]] },
        { prompt: "I’ve read ___ book in the series.", blanks: [["every"]] },
        { prompt: "___ the money has been spent.", blanks: [["All"]] },
        { prompt: "He ate the ___ pizza by himself.", blanks: [["whole"]] },
        { prompt: "We see each other ___ other weekend.", blanks: [["every"]] },
        { prompt: "The players ___ have their own locker.", blanks: [["each", "all"]] },
        { prompt: "Nearly ___ house in the street has a garden.", blanks: [["every"]] },
        { prompt: "It rained ___ day yesterday.", blanks: [["all"]] },
        { prompt: "They ___ agreed with the plan.", blanks: [["all"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "___ of the twins has a different hobby.", options: ["Every", "Each", "All", "Whole"], answer: 1 },
        { prompt: "I lost ___ money.", options: ["the whole my", "all my", "the whole", "whole my"], answer: 1 },
        { prompt: "She stayed in bed ___.", options: ["whole day", "all day", "every day long", "the all day"], answer: 1 },
        { prompt: "___ one of the students passed.", options: ["Each", "Every", "All", "Whole"], answer: 1 },
        { prompt: "He visits his mother ___ two weeks.", options: ["each", "every", "all", "whole"], answer: 1 },
        { prompt: "The ___ town was flooded.", options: ["all", "whole", "every", "each"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I spent the whole money on clothes.", answers: ["I spent all the money on clothes.", "I spent all my money on clothes."] },
        { prompt: "Every of the rooms has air conditioning.", answers: ["Every one of the rooms has air conditioning.", "Each of the rooms has air conditioning."] },
        { prompt: "Almost each student came to the party.", answers: ["Almost every student came to the party."] },
        { prompt: "They whole came to the meeting.", answers: ["They all came to the meeting."] },
        { prompt: "I go swimming each two days.", answers: ["I go swimming every two days."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the word in brackets." },
      items: [
        { prompt: "I was ill for the whole week. (all)", answers: ["I was ill all week."] },
        { prompt: "All the students have a laptop. (each of)", answers: ["Each of the students has a laptop."] },
        { prompt: "He drank all the bottle. (whole)", answers: ["He drank the whole bottle."] },
        { prompt: "All of the seats were taken. (every)", answers: ["Every seat was taken."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["We", "spent", "the", "whole", "day", "at the beach."] },
        { words: ["Each", "of", "us", "paid", "ten euros."] },
        { words: ["Every", "single", "ticket", "was sold."] },
        { words: ["They", "have", "all", "gone", "home."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["She spent the whole evening", "reading."],
        ["We all", "agreed to help."],
        ["Each player", "has two cards."],
        ["I check my email", "every hour."],
        ["All the information", "is on our website."],
      ],
    },
  ],
})
