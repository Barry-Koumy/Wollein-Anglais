import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 79,
  title: "Adverbial clauses of time",
  summary: { en: "Use adverbial clauses of time with when, while, as, as soon as, once, until, by the time, before, after, since, and tense choice in them." },
  lesson: [
    {
      title: "Time conjunctions",
      en: "Time clauses tell us when something happens. We use present tenses (not will) for future meaning. The present perfect stresses that one action will be completed before the other.",
      table: [
        ["Conjunction", "Example"],
        ["as soon as / once", "I’ll call you as soon as I arrive. / Once you’ve paid, you can go in."],
        ["until / till", "Wait here until I come back."],
        ["by the time", "By the time we get there, the shop will have closed."],
        ["before / after", "I’ll check the tickets before we leave."],
        ["since", "I’ve known her since we were children."],
      ],
      examples: [
        { en: "Hardly / No sooner / Scarcely… than/when (formal): No sooner had I sat down than the phone rang." },
      ],
    },
    {
      title: "When, while, as",
      en: "When is used for single events and periods. While emphasises duration (often with continuous tenses). As can mean “at the same time” or show gradual change, or mean “because”.",
      examples: [
        { en: "When I was young, I lived in Lisbon." },
        { en: "While I was waiting, I read a magazine." },
        { en: "As the sun rose, the birds began to sing." },
        { en: "As I got older, I became more patient. (gradual change)" },
        { en: "Just as = exactly when: Just as I was leaving, the phone rang." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a suitable time conjunction (as soon as, once, until, by the time, while, since, as, before, after, when)." },
      items: [
        { prompt: "I’ll phone you ___ I get to the hotel.", blanks: [["as soon as", "when", "once"]] },
        { prompt: "Don’t start ___ everyone has arrived.", blanks: [["until", "before"]] },
        { prompt: "___ we arrived, the film had already started.", blanks: [["By the time", "When"]] },
        { prompt: "She read a book ___ she was waiting for the bus.", blanks: [["while", "as"]] },
        { prompt: "I haven’t seen him ___ he moved to Berlin.", blanks: [["since"]] },
        { prompt: "___ the years passed, she grew more confident.", blanks: [["As"]] },
        { prompt: "Brush your teeth ___ you go to bed.", blanks: [["before"]] },
        { prompt: "___ you’ve learned the basics, it’s easy.", blanks: [["Once", "When", "After"]] },
        { prompt: "I’ll stay here ___ the rain stops.", blanks: [["until", "till"]] },
        { prompt: "___ finishing school, he travelled for a year.", blanks: [["After"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I’ll tell her ___ I see her.", options: ["until", "as soon as", "since", "by"], answer: 1 },
        { prompt: "We waited ___ midnight.", options: ["by", "until", "by the time", "since"], answer: 1 },
        { prompt: "___ you get this letter, I’ll be in Australia.", options: ["Until", "By the time", "Since", "While"], answer: 1 },
        { prompt: "I’ve lived here ___ 2015.", options: ["for", "since", "until", "by"], answer: 1 },
        { prompt: "___ I was cooking, the doorbell rang.", options: ["Until", "While", "By the time", "Since"], answer: 1 },
        { prompt: "I’ll wait until he ___.", options: ["will come", "comes", "came", "will have come"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I’ll call you when I will arrive.", answers: ["I’ll call you when I arrive."] },
        { prompt: "Wait here until I will come back.", answers: ["Wait here until I come back."] },
        { prompt: "By the time we arrived, the party finished.", answers: ["By the time we arrived, the party had finished."] },
        { prompt: "I have known her since three years.", answers: ["I have known her for three years."] },
        { prompt: "As soon as I will finish, I’ll help you.", answers: ["As soon as I finish, I’ll help you.", "As soon as I’ve finished, I’ll help you."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Join the sentences using the conjunction in brackets." },
      items: [
        { prompt: "I’ll finish this. Then I’ll go home. (as soon as)", answers: ["As soon as I finish this, I’ll go home.", "I’ll go home as soon as I finish this.", "I’ll go home as soon as I’ve finished this."] },
        { prompt: "We got to the station. The train had already left. (By the time)", answers: ["By the time we got to the station, the train had already left."] },
        { prompt: "She was walking home. She saw an accident. (While)", answers: ["While she was walking home, she saw an accident."] },
        { prompt: "I sat down. Immediately the phone rang. (No sooner)", answers: ["No sooner had I sat down than the phone rang."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I’ll", "wait", "until", "you’re", "ready."] },
        { words: ["Once", "you’ve", "signed,", "you", "can start."] },
        { words: ["As", "it", "got", "darker,", "it got colder."] },
        { words: ["I’ll", "text", "you", "as soon as", "I land."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["By the time the police arrived,", "the thieves had escaped."],
        ["Just as I was falling asleep,", "the alarm went off."],
        ["Once you’ve tried it,", "you’ll love it."],
        ["I’ve felt much better", "since I started yoga."],
        ["Keep stirring the sauce", "until it thickens."],
      ],
    },
  ],
})
