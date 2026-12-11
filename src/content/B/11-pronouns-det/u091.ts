import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 91,
  title: "Each and every",
  summary: { en: "Distinguish each (things seen separately) and every (things seen as a group), and use each of / each one." },
  lesson: [
    {
      title: "Each and every",
      en: "Each and every are similar and both take a singular noun. We use each when we think of things or people separately, one by one, usually in a smaller group. We use every when we think of them as a group, like all. Each can be used for two things; every cannot.",
      table: [
        ["each", "every"],
        ["Each student received a certificate. (one by one)", "Every student passed. (all of them)"],
        ["She had a ring on each hand. (two hands)", "Every house in the street is white."],
      ],
      examples: [
        { en: "Each player has two cards." },
        { en: "I’ve read every book by this author." },
      ],
    },
    {
      title: "Each of, each one, and every + numbers",
      en: "We can say each of + the/these/us/them, but not every of (use every one of). Each can also go after the subject or at the end.",
      examples: [
        { en: "Each of the rooms has a TV. / Every one of the rooms has a TV." },
        { en: "The tickets cost ten euros each." },
        { en: "We each have our own room. / We have our own room each." },
        { en: "Every + number = how often: every two weeks, every three hours, every other day." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with each or every." },
      items: [
        { prompt: "There were four of us and ___ person paid ten euros.", blanks: [["each"]] },
        { prompt: "She visits her parents ___ weekend.", blanks: [["every"]] },
        { prompt: "The children ___ got a present.", blanks: [["each"]] },
        { prompt: "He has a tattoo on ___ arm.", blanks: [["each"]] },
        { prompt: "I take the medicine ___ six hours.", blanks: [["every"]] },
        { prompt: "___ of the students had to give a talk.", blanks: [["Each"]] },
        { prompt: "These apples cost 50 cents ___.", blanks: [["each"]] },
        { prompt: "I’ve watched ___ episode of the series.", blanks: [["every"]] },
        { prompt: "The bus comes ___ ten minutes.", blanks: [["every"]] },
        { prompt: "We ___ have different hobbies.", blanks: [["each"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "___ of my friends came to the party.", options: ["Every", "Each", "All", "Whole"], answer: 1 },
        { prompt: "The lessons are on ___ other day.", options: ["each", "every", "all", "whole"], answer: 1 },
        { prompt: "He shook hands with ___ guest one by one.", options: ["all", "each", "every of", "whole"], answer: 1 },
        { prompt: "The tickets are 15 euros ___.", options: ["every", "each", "all", "one"], answer: 1 },
        { prompt: "There are trees on ___ side of the road.", options: ["every", "each", "all", "both of"], answer: 1 },
        { prompt: "___ house in the village was destroyed.", options: ["All", "Every", "Each of", "The whole"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Every of the rooms has a balcony.", answers: ["Each of the rooms has a balcony.", "Every one of the rooms has a balcony."] },
        { prompt: "She had a bag in every hand.", answers: ["She had a bag in each hand."] },
        { prompt: "Each students got a book.", answers: ["Each student got a book."] },
        { prompt: "I go to the dentist each six months.", answers: ["I go to the dentist every six months."] },
        { prompt: "The pens cost one euro every.", answers: ["The pens cost one euro each."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using each of or every one of." },
      items: [
        { prompt: "All the players have a number. (each of)", answers: ["Each of the players has a number."] },
        { prompt: "All of the houses are painted blue. (every one of)", answers: ["Every one of the houses is painted blue."] },
        { prompt: "They each have a car. (each of them)", answers: ["Each of them has a car."] },
        { prompt: "All the questions were difficult. (every one of)", answers: ["Every one of the questions was difficult."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Each", "of", "us", "has", "a key."] },
        { words: ["I", "see", "her", "every", "day."] },
        { words: ["The", "books", "cost", "five euros", "each."] },
        { words: ["Every", "seat", "was", "taken."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The teacher spoke to each", "student individually."],
        ["We have a meeting every", "two weeks."],
        ["Each of the twins", "has a different personality."],
        ["Every room in the hotel", "has free Wi-Fi."],
        ["They gave us two sweets", "each."],
      ],
    },
  ],
})
