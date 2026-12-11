import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 69,
  title: "Countable and uncountable nouns (1)",
  summary: { en: "Understand countable nouns (a car, two cars) and uncountable nouns (water, advice), and how they work with a/an and plurals." },
  lesson: [
    {
      title: "Countable and uncountable",
      en: "Countable nouns can be counted: one book, two books. They can be singular or plural. Uncountable nouns cannot be counted: we don’t use a/an with them and they have no plural.",
      table: [
        ["Countable", "Uncountable"],
        ["a job, two jobs", "work (not a work)"],
        ["a suggestion, suggestions", "advice (not an advice, advices)"],
        ["a song, songs", "music"],
        ["a suitcase, suitcases", "luggage"],
        ["a fact, facts", "information"],
      ],
      examples: [
        { en: "Can you give me some advice?" },
        { en: "I need some information about trains." },
      ],
    },
    {
      title: "Using them correctly",
      en: "With a singular countable noun we need a/an/the/my etc. Uncountable nouns take a singular verb and we can use some, much, a lot of, a piece of with them.",
      examples: [
        { en: "She’s an engineer. (not She’s engineer)" },
        { en: "The news is good. (not The news are)" },
        { en: "How much luggage do you have?" },
        { en: "Let me give you a piece of advice." },
        { en: "Common uncountable nouns: accommodation, behaviour, bread, damage, furniture, homework, money, progress, research, scenery, traffic, travel, weather, work." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a/an or – (no article: type – or 0)." },
      items: [
        { prompt: "Do you have ___ umbrella?", blanks: [["an"]] },
        { prompt: "I need ___ help with this.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "She’s looking for ___ job.", blanks: [["a"]] },
        { prompt: "She’s looking for ___ work.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "We had ___ terrible weather on holiday.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "That’s ___ good idea.", blanks: [["a"]] },
        { prompt: "I’d like ___ information about the course.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "He gave me ___ useful suggestion.", blanks: [["a"]] },
        { prompt: "We bought ___ new furniture for the flat.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "Have you got ___ appointment?", blanks: [["an"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "Can you give me some ___?", options: ["advices", "advice", "an advice", "advise"], answer: 1 },
        { prompt: "The news ___ very bad.", options: ["are", "is", "were", "have"], answer: 1 },
        { prompt: "How much ___ do you have?", options: ["suitcases", "luggage", "luggages", "bags"], answer: 1 },
        { prompt: "We’re making good ___.", options: ["progresses", "progress", "a progress", "progressing"], answer: 1 },
        { prompt: "There ___ a lot of traffic this morning.", options: ["were", "was", "are", "have been"], answer: 1 },
        { prompt: "I have ___ homework to do.", options: ["many", "a lot of", "a", "an"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "She gave me an advice.", answers: ["She gave me some advice.", "She gave me a piece of advice.", "She gave me advice."] },
        { prompt: "I need some informations.", answers: ["I need some information."] },
        { prompt: "The furnitures are new.", answers: ["The furniture is new."] },
        { prompt: "He is teacher.", answers: ["He is a teacher.", "He’s a teacher."] },
        { prompt: "We had a lovely weather.", answers: ["We had lovely weather."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using a piece of / some." },
      items: [
        { prompt: "Give me an advice.", answers: ["Give me a piece of advice.", "Give me some advice."] },
        { prompt: "I have a news for you.", answers: ["I have some news for you.", "I have a piece of news for you."] },
        { prompt: "We bought two furnitures.", answers: ["We bought two pieces of furniture."] },
        { prompt: "I want to tell you an information.", answers: ["I want to tell you some information.", "I want to tell you a piece of information."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Let", "me", "give", "you", "some advice."] },
        { words: ["How", "much", "luggage", "do", "you have?"] },
        { words: ["The news", "is", "not", "good."] },
        { words: ["We", "made", "a lot", "of progress."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the uncountable nouns with countable equivalents." },
      pairs: [
        ["work", "a job"],
        ["luggage", "a suitcase"],
        ["advice", "a suggestion"],
        ["furniture", "a chair"],
        ["money", "a coin"],
      ],
    },
  ],
})
