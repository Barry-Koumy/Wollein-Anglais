import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 81,
  title: "’s or of…?",
  summary: { en: "Use ’s for people and animals (my sister’s car) and of for things (the end of the film); learn some special uses." },
  lesson: [
    {
      title: "’s for people and animals",
      en: "We normally use ’s for people and animals. After a plural ending in -s we add only an apostrophe.",
      table: [
        ["Form", "Example"],
        ["singular + ’s", "my sister’s car, the dog’s bowl"],
        ["plural in -s + ’", "my parents’ house, the students’ books"],
        ["irregular plural + ’s", "the children’s toys, women’s clothes"],
      ],
      examples: [
        { en: "Is this Daniel’s phone?" },
        { en: "We can use ’s without a noun: “Whose coat is this?” “It’s Kate’s.” / I’m staying at my aunt’s. (= house)" },
      ],
    },
    {
      title: "Of for things",
      en: "For things, ideas and places we normally use of: the end of the street, the title of the book, the roof of the house. We can use ’s with organisations and places, and with time expressions.",
      examples: [
        { en: "the name of the hotel (not the hotel’s name — possible, but of is more usual)" },
        { en: "the government’s decision / the city’s population" },
        { en: "yesterday’s newspaper / next week’s meeting / a day’s work / two weeks’ holiday" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete using ’s, ’ or of." },
      items: [
        { prompt: "This is my ___ (brother) bedroom.", blanks: [["brother’s", "brother's"]] },
        { prompt: "The ___ (girls) changing room is on the left.", blanks: [["girls’", "girls'"]] },
        { prompt: "I don’t know the name ___ this song.", blanks: [["of"]] },
        { prompt: "The ___ (children) toys are everywhere.", blanks: [["children’s", "children's"]] },
        { prompt: "Have you read ___ (today) newspaper?", blanks: [["today’s", "today's"]] },
        { prompt: "We had a ___ (week) holiday in May.", blanks: [["week’s", "week's"]] },
        { prompt: "I spent the night at my ___ (grandmother).", blanks: [["grandmother’s", "grandmother's"]] },
        { prompt: "The beginning ___ the film was boring.", blanks: [["of"]] },
        { prompt: "My ___ (parents) car is very old.", blanks: [["parents’", "parents'"]] },
        { prompt: "It was a long ___ (day) work.", blanks: [["day’s", "day's"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "This is ___ office.", options: ["the boss", "the boss’s", "the bosses", "of the boss’"], answer: 1 },
        { prompt: "Where is ___?", options: ["the car’s key", "the key of the car", "the car key’s", "key of car’s"], answer: 1 },
        { prompt: "We visited ___ house.", options: ["my parent’s two", "my parents’", "my parents’s", "my parentes"], answer: 1 },
        { prompt: "The ___ department is on the second floor.", options: ["womens", "women’s", "womens’", "woman’s’"], answer: 1 },
        { prompt: "I read about it in ___ paper.", options: ["yesterday", "yesterday’s", "yesterdays", "of yesterday’s"], answer: 1 },
        { prompt: "The ___ is very high.", options: ["table’s leg", "price of the flat", "flat price’s", "price’s flat"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "This is the car of my father.", answers: ["This is my father’s car."] },
        { prompt: "The roof’s house is red.", answers: ["The roof of the house is red."] },
        { prompt: "The childrens’ room is upstairs.", answers: ["The children’s room is upstairs."] },
        { prompt: "I’m going to the doctor’s’ tomorrow.", answers: ["I’m going to the doctor’s tomorrow."] },
        { prompt: "My brothers’s car is new. (one brother)", answers: ["My brother’s car is new."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using ’s or of." },
      items: [
        { prompt: "the dress that belongs to Maria", answers: ["Maria’s dress"] },
        { prompt: "the end that the meeting had", answers: ["the end of the meeting"] },
        { prompt: "the toys that the dogs have", answers: ["the dogs’ toys"] },
        { prompt: "the newspaper from yesterday", answers: ["yesterday’s newspaper"] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["This", "is", "my", "sister’s", "bike."] },
        { words: ["I", "didn’t", "see", "the", "end", "of the film."] },
        { words: ["We", "stayed", "at", "my", "cousin’s."] },
        { words: ["It’s", "ten", "minutes’", "walk", "from here."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I don’t remember the name", "of the restaurant."],
        ["That isn’t my coat;", "it’s Ben’s."],
        ["The students’ results", "were excellent."],
        ["It’s just an hour’s drive", "from the airport."],
        ["The president’s speech", "was very long."],
      ],
    },
  ],
})
