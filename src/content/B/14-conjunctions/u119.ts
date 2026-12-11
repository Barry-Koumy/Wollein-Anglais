import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 119,
  title: "During, for or while?",
  summary: { en: "Use during + noun (when), for + period (how long) and while + clause." },
  lesson: [
    {
      title: "During and for",
      en: "During + noun says when something happens. For + a period of time says how long it lasts.",
      table: [
        ["during (when?)", "for (how long?)"],
        ["I fell asleep during the film.", "I slept for two hours."],
        ["It rained during the night.", "It rained for three days."],
        ["We met during our holiday.", "We stayed for a week."],
      ],
      examples: [
        { en: "We cannot use during with a period of time: for two weeks (not during two weeks)" },
      ],
    },
    {
      title: "During and while",
      en: "During is a preposition (+ noun). While is a conjunction (+ subject + verb). After while we use the present for the future.",
      table: [
        ["during + noun", "while + clause"],
        ["during the meeting", "while we were having the meeting"],
        ["during my stay", "while I was staying there"],
      ],
      examples: [
        { en: "Somebody called while you were out." },
        { en: "I’ll cook while you tidy up." },
        { en: "While can also show contrast: While I like the city, I prefer the countryside." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with during, for or while." },
      items: [
        { prompt: "I lived in Spain ___ three years.", blanks: [["for"]] },
        { prompt: "The phone rang ___ the night.", blanks: [["during", "in"]] },
        { prompt: "She fell asleep ___ she was reading.", blanks: [["while"]] },
        { prompt: "We visited many museums ___ our trip to Paris.", blanks: [["during", "on"]] },
        { prompt: "I’ll wait here ___ you do the shopping.", blanks: [["while"]] },
        { prompt: "He has been ill ___ a long time.", blanks: [["for"]] },
        { prompt: "Don’t talk ___ the exam.", blanks: [["during"]] },
        { prompt: "I met my wife ___ I was working in Rome.", blanks: [["while", "when"]] },
        { prompt: "It snowed ___ two days without stopping.", blanks: [["for"]] },
        { prompt: "Please switch off your phones ___ the performance.", blanks: [["during"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I was on holiday ___ two weeks.", options: ["during", "for", "while", "since"], answer: 1 },
        { prompt: "___ the lesson, the fire alarm went off.", options: ["While", "During", "For", "Since"], answer: 1 },
        { prompt: "Someone stole my bag ___ I was asleep.", options: ["during", "while", "for", "since"], answer: 1 },
        { prompt: "I woke up three times ___ the night.", options: ["for", "during", "while", "since"], answer: 1 },
        { prompt: "I’ll read a book ___ you’re in the shower.", options: ["during", "while", "for", "since"], answer: 1 },
        { prompt: "She worked as a waitress ___ the summer.", options: ["while", "during", "for", "since"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I stayed in London during two weeks.", answers: ["I stayed in London for two weeks."] },
        { prompt: "During I was in the bath, the doorbell rang.", answers: ["While I was in the bath, the doorbell rang."] },
        { prompt: "I lost my phone while the concert.", answers: ["I lost my phone during the concert."] },
        { prompt: "We talked for the dinner.", answers: ["We talked during dinner.", "We talked during the dinner."] },
        { prompt: "She cooked during I set the table.", answers: ["She cooked while I set the table."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using during." },
      items: [
        { prompt: "While we were on holiday, the weather was great.", answers: ["During our holiday, the weather was great.", "During the holiday, the weather was great."] },
        { prompt: "While the film was on, my phone rang.", answers: ["During the film, my phone rang."] },
        { prompt: "While I was at university, I learned Spanish.", answers: ["During my time at university, I learned Spanish.", "During university, I learned Spanish."] },
        { prompt: "While the meeting was happening, nobody spoke.", answers: ["During the meeting, nobody spoke."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "slept", "for", "ten", "hours."] },
        { words: ["It", "rained", "during", "the night."] },
        { words: ["She", "called", "while", "I", "was out."] },
        { words: ["We", "waited", "for", "ages."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I read a magazine", "while I was waiting."],
        ["We went swimming every day", "during our holiday."],
        ["They lived abroad", "for five years."],
        ["Don’t use your phone", "during the meeting."],
        ["She looked after the kids", "while I was at work."],
      ],
    },
  ],
})
