import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 13,
  title: "Other ways to talk about the future: be due to, be set to, be on the point of",
  summary: { en: "Use other future expressions: be due to, be set to, be bound to, be sure to, be likely to and be certain to." },
  lesson: [
    {
      title: "Scheduled and expected events",
      en: "Be due to + infinitive = expected or scheduled at a certain time. Be set to = likely to happen, often used in news.",
      examples: [
        { en: "The flight is due to arrive at 9.40." },
        { en: "The new law is due to come into force in January." },
        { en: "The film is set to break box-office records." },
        { en: "Interest rates are set to rise again." },
        { en: "Be due can also be used with a noun: The baby is due in May." },
      ],
    },
    {
      title: "Degrees of probability",
      en: "Be bound to / be sure to / be certain to = we are confident it will happen. Be likely to / be unlikely to = probable / not probable.",
      table: [
        ["Expression", "Meaning", "Example"],
        ["be bound to", "it will certainly happen", "It’s bound to rain — it always does on holiday."],
        ["be sure / certain to", "almost certainly", "She’s sure to win."],
        ["be likely to", "probably", "Prices are likely to go up."],
        ["be unlikely to", "probably not", "He’s unlikely to come."],
      ],
      examples: [
        { en: "It is likely that… / It is certain that… are also used: It’s likely that the shops will be busy." },
        { en: "Note: we say be sure to do, not be sure of to do. Make sure (that) + clause is an instruction: Make sure you lock the door." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with due, set, bound, likely or unlikely." },
      items: [
        { prompt: "The train is ___ to arrive at 6.15.", blanks: [["due"]] },
        { prompt: "Don’t worry. She’s ___ to call you soon. She always does.", blanks: [["bound", "sure", "certain", "likely"]] },
        { prompt: "The new film is ___ to be a huge success.", blanks: [["set", "bound", "likely", "sure"]] },
        { prompt: "It’s ___ to snow — it’s too warm.", blanks: [["unlikely"]] },
        { prompt: "The building work is ___ to finish in May.", blanks: [["due"]] },
        { prompt: "Unemployment is ___ to rise sharply this year.", blanks: [["set", "likely", "bound"]] },
        { prompt: "The match is ___ to be cancelled if the rain continues.", blanks: [["likely", "bound", "sure", "certain"]] },
        { prompt: "Our baby is ___ in December.", blanks: [["due"]] },
        { prompt: "He’s ___ to forget — he forgets everything.", blanks: [["bound", "sure", "certain", "likely"]] },
        { prompt: "I’m ___ to finish today, but I’ll try.", blanks: [["unlikely"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the more appropriate option." },
      items: [
        { prompt: "The meeting is ___ to start at 3 p.m.", options: ["bound", "due", "set it", "likely being"], answer: 1 },
        { prompt: "House prices are ___ to fall next year, experts say.", options: ["due", "set", "bound it", "certain of"], answer: 1 },
        { prompt: "If you leave your bike here, it’s ___ to get stolen.", options: ["due", "bound", "set", "unlikely of"], answer: 1 },
        { prompt: "She’s ___ to pass. She has worked very hard.", options: ["due", "sure", "unlikely", "set of"], answer: 1 },
        { prompt: "It’s very ___ that the shops will be open on Christmas Day.", options: ["due", "unlikely", "bound", "set"], answer: 1 },
        { prompt: "The flight was ___ to leave at noon, but it was delayed.", options: ["likely", "due", "bound", "set"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "The plane is due to arriving at 5.", answers: ["The plane is due to arrive at 5."] },
        { prompt: "He’s bound to winning the race.", answers: ["He’s bound to win the race."] },
        { prompt: "It’s likely that it rains tomorrow.", answers: ["It’s likely that it will rain tomorrow.", "It’s likely to rain tomorrow."] },
        { prompt: "She is sure of to get the job.", answers: ["She is sure to get the job."] },
        { prompt: "The company is set for announcing record profits.", answers: ["The company is set to announce record profits."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the word in brackets." },
      items: [
        { prompt: "The train should arrive at 8 according to the timetable. (due)", answers: ["The train is due to arrive at 8.", "The train is due at 8."] },
        { prompt: "It will almost certainly rain tomorrow. (bound)", answers: ["It’s bound to rain tomorrow.", "It is bound to rain tomorrow."] },
        { prompt: "He probably won’t come to the party. (unlikely)", answers: ["He is unlikely to come to the party.", "He’s unlikely to come to the party."] },
        { prompt: "The team will probably win the league, according to the news. (set)", answers: ["The team is set to win the league."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["The", "bus", "is", "due", "at noon."] },
        { words: ["She’s", "bound", "to", "find", "out."] },
        { words: ["Prices", "are", "set", "to", "rise."] },
        { words: ["He’s", "unlikely", "to", "be", "late."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The exhibition is due", "to open next week."],
        ["If you shout at him, he’s bound", "to get upset."],
        ["The election result is unlikely", "to be known before midnight."],
        ["The new phone is set", "to be the best-selling model of the year."],
        ["Don’t worry, they’re sure", "to like your present."],
      ],
    },
  ],
})
