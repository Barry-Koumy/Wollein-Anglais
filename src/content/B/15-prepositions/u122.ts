import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 122,
  title: "On time / in time; at the end / in the end",
  summary: { en: "Distinguish on time (punctual) and in time (early enough), at the end (of) and in the end (finally)." },
  lesson: [
    {
      title: "On time and in time",
      en: "On time = punctual, at the planned time. In time (for something / to do something) = soon enough, not too late. Just in time = almost too late.",
      table: [
        ["on time", "in time"],
        ["The train left on time. (at 9.30 as planned)", "We got to the station in time for the train."],
        ["Please be on time tomorrow.", "I got home in time to see the match."],
      ],
      examples: [
        { en: "We arrived just in time — the doors were closing." },
        { en: "The opposite of in time is too late: I got there too late." },
      ],
    },
    {
      title: "At the end and in the end",
      en: "At the end (of something) = at the time when something ends. In the end = finally, after a long time or a lot of discussion.",
      table: [
        ["at the end (of)", "in the end"],
        ["at the end of the film", "We didn’t know where to go. In the end, we stayed at home."],
        ["at the end of the month", "In the end, everything was fine."],
      ],
      examples: [
        { en: "The opposite of at the end (of) is at the beginning (of)." },
        { en: "The opposite of in the end is at first." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with on, in or at." },
      items: [
        { prompt: "The plane took off exactly ___ time.", blanks: [["on"]] },
        { prompt: "Will we be home ___ time for dinner?", blanks: [["in"]] },
        { prompt: "I’ll pay you ___ the end of the month.", blanks: [["at"]] },
        { prompt: "We argued for hours, but ___ the end we agreed.", blanks: [["in"]] },
        { prompt: "The bus is never ___ time. It’s always late.", blanks: [["on"]] },
        { prompt: "We got to the cinema just ___ time to see the start.", blanks: [["in"]] },
        { prompt: "There’s a surprise ___ the end of the story.", blanks: [["at"]] },
        { prompt: "___ the end, he decided not to buy the car.", blanks: [["In"]] },
        { prompt: "She always arrives ___ time for work.", blanks: [["on"]] },
        { prompt: "I hope the parcel arrives ___ time for her birthday.", blanks: [["in"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "The meeting started exactly ___.", options: ["in time", "on time", "at time", "at the end"], answer: 1 },
        { prompt: "We got to the airport ___ to catch our flight.", options: ["on time", "in time", "at time", "in the time"], answer: 1 },
        { prompt: "Write your name ___ of the page.", options: ["in the end", "at the end", "on the end", "at end"], answer: 1 },
        { prompt: "We couldn’t decide where to eat. ___ we got a pizza.", options: ["At the end", "In the end", "On the end", "At end"], answer: 1 },
        { prompt: "The concert ended ___ 11 p.m.", options: ["in", "at", "on", "in the end"], answer: 1 },
        { prompt: "I got to the shop just ___ — it was closing.", options: ["on time", "in time", "at time", "at the time"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "The train left at time.", answers: ["The train left on time."] },
        { prompt: "We got home on time for the start of the film.", answers: ["We got home in time for the start of the film."] },
        { prompt: "In the end of the lesson, we had a test.", answers: ["At the end of the lesson, we had a test."] },
        { prompt: "At the end, she found her keys in her bag. (finally)", answers: ["In the end, she found her keys in her bag."] },
        { prompt: "I’ll see you in the end of the week.", answers: ["I’ll see you at the end of the week."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the expression in brackets." },
      items: [
        { prompt: "After a long discussion, we finally chose the blue one. (in the end)", answers: ["In the end, we chose the blue one."] },
        { prompt: "The game finished at 9 as planned. (on time)", answers: ["The game finished on time."] },
        { prompt: "We arrived early enough to get good seats. (in time)", answers: ["We arrived in time to get good seats."] },
        { prompt: "The hero dies when the book finishes. (at the end of)", answers: ["The hero dies at the end of the book."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Please", "try", "to", "be", "on time."] },
        { words: ["In", "the", "end,", "we", "stayed home."] },
        { words: ["We", "got", "there", "just", "in time."] },
        { words: ["Pay", "at", "the", "end", "of the meal."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["At first I didn’t like the city,", "but in the end I loved it."],
        ["The flight arrived", "on time, despite the weather."],
        ["We arrived in time", "to say goodbye."],
        ["There’s a party", "at the end of the course."],
        ["We ran and got to the station", "just in time."],
      ],
    },
  ],
})
