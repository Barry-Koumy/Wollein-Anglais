import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 121,
  title: "At, on, in for time",
  summary: { en: "Use at for clock times and festivals, on for days and dates, in for longer periods; know when no preposition is used." },
  lesson: [
    {
      title: "At, on, in",
      en: "We use at for times of the day and some fixed expressions, on for days and dates, and in for longer periods such as months, years, seasons and centuries.",
      table: [
        ["at", "on", "in"],
        ["at 6 o’clock / at midnight", "on Monday / on 3 May", "in April / in 2020"],
        ["at night / at the weekend", "on my birthday", "in summer / in the 1990s"],
        ["at Christmas / at the moment", "on Christmas Day", "in the morning / in the evening"],
      ],
      examples: [
        { en: "I’ll see you at 10." },
        { en: "The shop is closed on Sundays." },
        { en: "She was born in 1998." },
        { en: "We say on Friday morning, on Sunday evening (day + part of the day)." },
      ],
    },
    {
      title: "No preposition; in = after a period",
      en: "We don’t use at/on/in before last, next, this, every, today, tomorrow, yesterday. In + period can mean “after/at the end of” a period in the future.",
      examples: [
        { en: "I’ll see you next Friday. (not on next Friday)" },
        { en: "They got married last June." },
        { en: "The train leaves in ten minutes. (ten minutes from now)" },
        { en: "I learned to drive in four weeks. (how long it took)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with at, on, in, or – (no preposition: type – or 0)." },
      items: [
        { prompt: "The meeting is ___ 3 p.m.", blanks: [["at"]] },
        { prompt: "I was born ___ 15 March.", blanks: [["on"]] },
        { prompt: "We often go skiing ___ winter.", blanks: [["in"]] },
        { prompt: "What are you doing ___ the weekend?", blanks: [["at", "on"]] },
        { prompt: "I’ll call you ___ next week.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "She doesn’t like driving ___ night.", blanks: [["at"]] },
        { prompt: "The film starts ___ five minutes.", blanks: [["in"]] },
        { prompt: "They moved here ___ 2016.", blanks: [["in"]] },
        { prompt: "We have a party ___ New Year’s Eve.", blanks: [["on"]] },
        { prompt: "I saw him ___ yesterday afternoon.", blanks: [["–", "-", "0", "x"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I usually get up ___ 7 o’clock.", options: ["in", "at", "on", "–"], answer: 1 },
        { prompt: "We’re going away ___ August.", options: ["at", "in", "on", "–"], answer: 1 },
        { prompt: "My birthday is ___ Friday.", options: ["in", "on", "at", "–"], answer: 1 },
        { prompt: "I’ll see you ___ tomorrow.", options: ["on", "–", "at", "in"], answer: 1 },
        { prompt: "The phone rang ___ the middle of the night.", options: ["at", "in", "on", "–"], answer: 1 },
        { prompt: "He was busy ___ the moment.", options: ["in", "at", "on", "–"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I’ll see you on next Monday.", answers: ["I’ll see you next Monday."] },
        { prompt: "She was born at 1995.", answers: ["She was born in 1995."] },
        { prompt: "We have English in Tuesday.", answers: ["We have English on Tuesday."] },
        { prompt: "The shop opens on 9 o’clock.", answers: ["The shop opens at 9 o’clock."] },
        { prompt: "I always feel tired in night.", answers: ["I always feel tired at night."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the word in brackets." },
      items: [
        { prompt: "The bus will come ten minutes from now. (in)", answers: ["The bus will come in ten minutes."] },
        { prompt: "Our holiday starts on 1 July. That’s in the summer. (in summer)", answers: ["Our holiday starts in summer."] },
        { prompt: "I go swimming every Saturday morning. (on)", answers: ["I go swimming on Saturday mornings."] },
        { prompt: "The concert finishes at 11 tonight. (at)", answers: ["The concert finishes at 11 o’clock tonight.", "The concert finishes at 11 tonight."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I’ll", "meet", "you", "at", "noon."] },
        { words: ["She", "started", "work", "in", "2019."] },
        { words: ["We", "met", "on", "a", "rainy Tuesday."] },
        { words: ["See", "you", "next", "week."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The film starts", "at 8 o’clock."],
        ["Our anniversary is", "on 12 June."],
        ["The castle was built", "in the 14th century."],
        ["I’ll be ready", "in five minutes."],
        ["We usually go away", "at Easter."],
      ],
    },
  ],
})
