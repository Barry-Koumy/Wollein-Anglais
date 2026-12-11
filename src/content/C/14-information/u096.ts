import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 96,
  title: "It (1): anticipatory it as subject",
  summary: { en: "Use anticipatory it as subject with to-infinitive, -ing and that-clauses (It’s important to…, It’s no use…), and with seem / appear / happen." },
  lesson: [
    {
      title: "It + adjective / noun + clause",
      en: "When the subject is a long clause (to-infinitive, that-clause, -ing clause), we often put it at the end and use it as a “preparatory” subject.",
      table: [
        ["Long subject at the start (less natural)", "Anticipatory it"],
        ["To learn a language takes time.", "It takes time to learn a language."],
        ["That he resigned surprised everyone.", "It surprised everyone that he resigned."],
        ["Talking to you was nice.", "It was nice talking to you."],
      ],
      examples: [
        { en: "It’s important to stay calm." },
        { en: "It’s a pity (that) you can’t come." },
        { en: "It’s no use / no good + -ing: It’s no use complaining. / It’s no good crying." },
        { en: "It’s worth + -ing: It’s worth visiting the castle." },
      ],
    },
    {
      title: "It + seem, appear, happen, look, turn out",
      en: "These verbs can be used with it + that-clause (or as if). The same idea can often be expressed with the person as subject + to-infinitive.",
      examples: [
        { en: "It seems (that) she’s already left. / She seems to have left." },
        { en: "It appears that nobody saw the accident." },
        { en: "It happened that I was there at the time. / I happened to be there." },
        { en: "It turned out that he was a spy." },
        { en: "It looks as if it’s going to rain." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with it and the correct form of the word in brackets." },
      items: [
        { prompt: "___ (be) difficult to understand his accent.", blanks: [["It’s", "It is"]] },
        { prompt: "___ (seem) that they’ve gone on holiday.", blanks: [["It seems"]] },
        { prompt: "___ no use ___ (cry) over spilt milk.", blanks: [["It’s", "It is"], ["crying"]] },
        { prompt: "___ worth ___ (visit) the old town.", blanks: [["It’s", "It is"], ["visiting"]] },
        { prompt: "___ (surprise) me that she passed.", blanks: [["It surprised"]] },
        { prompt: "___ (turn out) that the money had been stolen.", blanks: [["It turned out"]] },
        { prompt: "___ (look) as if it’s going to snow.", blanks: [["It looks"]] },
        { prompt: "___ a shame that you missed the party.", blanks: [["It’s", "It is"]] },
        { prompt: "___ (take) me two hours to get home yesterday.", blanks: [["It took"]] },
        { prompt: "___ (appear) that nobody was hurt.", blanks: [["It appears"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "___ is important to drink plenty of water.", options: ["There", "It", "This", "That"], answer: 1 },
        { prompt: "It’s no good ___ to him. He never listens.", options: ["to talk", "talking", "talk", "talked"], answer: 1 },
        { prompt: "It ___ that the shop had already closed.", options: ["turned", "turned out", "turns", "turning out"], answer: 1 },
        { prompt: "___ was nice meeting you.", options: ["There", "It", "That", "This"], answer: 1 },
        { prompt: "It took ___ three years to write the book.", options: ["to her", "her", "she", "for her"], answer: 1 },
        { prompt: "It’s worth ___ the museum.", options: ["to see", "seeing", "see", "seen"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Is important to be on time.", answers: ["It is important to be on time.", "It’s important to be on time."] },
        { prompt: "It’s no use to complain.", answers: ["It’s no use complaining."] },
        { prompt: "It’s worth to visit Rome.", answers: ["It’s worth visiting Rome."] },
        { prompt: "There seems that he forgot.", answers: ["It seems that he forgot.", "It seems he forgot."] },
        { prompt: "That he lied it surprised me.", answers: ["It surprised me that he lied."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite beginning with It." },
      items: [
        { prompt: "To get a visa is difficult.", answers: ["It is difficult to get a visa.", "It’s difficult to get a visa."] },
        { prompt: "That you didn’t call me is strange.", answers: ["It is strange that you didn’t call me.", "It’s strange that you didn’t call me."] },
        { prompt: "She seems to be ill.", answers: ["It seems that she is ill.", "It seems that she’s ill."] },
        { prompt: "I happened to see him yesterday.", answers: ["It happened that I saw him yesterday."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["It’s", "no", "use", "worrying", "about it."] },
        { words: ["It", "took", "us", "an", "hour."] },
        { words: ["It", "seems", "that", "they’ve", "left."] },
        { words: ["It’s", "worth", "reading", "this book."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["It’s no use", "trying to change his mind."],
        ["It turned out", "that we had met before."],
        ["It’s a pity", "that you can’t stay longer."],
        ["It took them years", "to build the cathedral."],
        ["It looks as if", "we’re going to miss the train."],
      ],
    },
  ],
})
