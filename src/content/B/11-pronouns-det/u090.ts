import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 90,
  title: "All, every and whole",
  summary: { en: "Use all, every and whole correctly: all + plural/uncountable, every + singular, the whole + singular noun." },
  lesson: [
    {
      title: "All and every",
      en: "Every + singular countable noun with a singular verb. All + plural or uncountable noun. Every day = all the days, regularly; all day = the whole day.",
      table: [
        ["every", "all"],
        ["Every student has a laptop.", "All the students have laptops."],
        ["I go swimming every day. (Mon, Tue…)", "I was at home all day. (from morning to evening)"],
        ["everybody / everything (singular verb)", "all (of) us / all of it"],
      ],
      examples: [
        { en: "Everybody is here. (not are)" },
        { en: "Everything was perfect." },
        { en: "All I need is a holiday. (= the only thing I need)" },
      ],
    },
    {
      title: "Whole",
      en: "Whole = complete, entire. We normally use the/my/a + whole + singular noun. We don’t use whole with uncountable nouns.",
      examples: [
        { en: "She ate the whole cake." },
        { en: "I spent the whole day in bed. / I spent all day in bed." },
        { en: "The whole family came. / All the family came." },
        { en: "We say all the money (not the whole money)." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with all, every, everybody, everything or whole." },
      items: [
        { prompt: "She reads the newspaper ___ morning.", blanks: [["every"]] },
        { prompt: "I’ve been waiting ___ day!", blanks: [["all"]] },
        { prompt: "___ is ready. Let’s start.", blanks: [["Everything"]] },
        { prompt: "He spent the ___ weekend studying.", blanks: [["whole"]] },
        { prompt: "___ the shops were closed.", blanks: [["All"]] },
        { prompt: "___ knows the answer. It’s easy.", blanks: [["Everybody", "Everyone"]] },
        { prompt: "I’ve read the ___ book in one night.", blanks: [["whole"]] },
        { prompt: "___ room in the hotel has a balcony.", blanks: [["Every"]] },
        { prompt: "She told me ___ about her trip.", blanks: [["everything"]] },
        { prompt: "We spent ___ our money on the trip.", blanks: [["all"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "___ student must bring a pencil.", options: ["All", "Every", "Whole", "The all"], answer: 1 },
        { prompt: "I didn’t sleep. I was awake ___ night.", options: ["every", "all", "whole", "the every"], answer: 1 },
        { prompt: "___ are here now.", options: ["Everybody", "All of us", "Every", "Whole"], answer: 1 },
        { prompt: "She drank the ___ bottle.", options: ["all", "whole", "every", "everything"], answer: 1 },
        { prompt: "___ was lost in the fire.", options: ["Every", "Everything", "Whole", "All of"], answer: 1 },
        { prompt: "We go to the gym ___ week.", options: ["all", "every", "whole", "the whole"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Everybody are waiting for you.", answers: ["Everybody is waiting for you.", "Everyone is waiting for you."] },
        { prompt: "I go to work all day except Sunday.", answers: ["I go to work every day except Sunday."] },
        { prompt: "Every the students passed.", answers: ["All the students passed.", "Every student passed."] },
        { prompt: "She spent the whole money.", answers: ["She spent all the money.", "She spent all her money."] },
        { prompt: "I have read every books in the library.", answers: ["I have read every book in the library.", "I have read all the books in the library."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the word in brackets." },
      items: [
        { prompt: "All the children have a uniform. (every)", answers: ["Every child has a uniform."] },
        { prompt: "I was ill for the whole week. (all)", answers: ["I was ill all week."] },
        { prompt: "Everybody in the family came. (the whole)", answers: ["The whole family came."] },
        { prompt: "I watched all of the film. (the whole)", answers: ["I watched the whole film."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Everything", "is", "under", "control."] },
        { words: ["I", "spent", "the", "whole", "day", "at the beach."] },
        { words: ["Every", "room", "has", "a", "view."] },
        { words: ["All", "I", "want", "is", "some sleep."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I go jogging", "every morning."],
        ["It rained", "all day yesterday."],
        ["She told the whole", "story from the beginning."],
        ["Everybody", "was very kind to us."],
        ["All the chairs", "were taken."],
      ],
    },
  ],
})
