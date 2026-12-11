import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 12,
  title: "Be to + infinitive; be about to",
  summary: { en: "Use be to + infinitive for official arrangements, instructions and destiny, and be about to / be on the point of for the immediate future." },
  lesson: [
    {
      title: "Be to + infinitive",
      en: "Be to + infinitive is used, especially in formal or news contexts, for official plans and arrangements, for instructions and orders, and in if-clauses meaning “if this is to happen”.",
      table: [
        ["Use", "Example"],
        ["official arrangement", "The President is to visit China next month."],
        ["instruction / order", "You are to report to reception at 9 a.m."],
        ["prohibition", "Students are not to use phones during exams."],
        ["condition (if)", "If we are to succeed, we must work together."],
      ],
      examples: [
        { en: "In past narratives, was/were to can express destiny: She was to become one of the greatest scientists of her time." },
        { en: "Newspaper headlines often omit be: PM to resign." },
      ],
    },
    {
      title: "Be about to / be on the point of",
      en: "Be about to + infinitive and be on the point of + -ing mean that something will happen very soon. Just can be added for emphasis. Not about to can mean “have no intention of”.",
      examples: [
        { en: "Hurry up! The train is about to leave." },
        { en: "I was just about to call you." },
        { en: "The company is on the point of collapse." },
        { en: "I’m not about to give up now! (I have no intention of giving up.)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the correct form of be to, be about to or be on the point of." },
      items: [
        { prompt: "The Queen ___ open the new hospital next week.", blanks: [["is to"]] },
        { prompt: "Sit down, everyone. The show ___ start.", blanks: [["is about to", "’s about to"]] },
        { prompt: "I was ___ leaving when the phone rang.", blanks: [["on the point of"]] },
        { prompt: "All visitors ___ sign in at reception.", blanks: [["are to"]] },
        { prompt: "If we ___ catch the train, we must leave now.", blanks: [["are to"]] },
        { prompt: "She ___ become the first woman to win the prize.", blanks: [["was to"]] },
        { prompt: "I was just ___ go to bed when you called.", blanks: [["about to"]] },
        { prompt: "You ___ not leave the building without permission.", blanks: [["are"]] },
        { prompt: "He’s ___ giving up his job. He’s had enough.", blanks: [["on the point of"]] },
        { prompt: "I’m not ___ apologise. I did nothing wrong!", blanks: [["about to"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the more appropriate option." },
      items: [
        { prompt: "The minister ___ meet union leaders tomorrow.", options: ["is to be", "is to", "is about", "is on the point to"], answer: 1 },
        { prompt: "Quick! The film ___ start.", options: ["is on the point to", "is about to", "is to be", "is going start"], answer: 1 },
        { prompt: "I was ___ resigning when they offered me a pay rise.", options: ["about to", "on the point of", "to", "about"], answer: 1 },
        { prompt: "If you ___ pass, you must revise every day.", options: ["are about to", "are to", "will be", "are on the point"], answer: 1 },
        { prompt: "They met in 1990. Ten years later they ___ marry.", options: ["are to", "were to", "were about", "are about"], answer: 1 },
        { prompt: "Employees ___ wear their badges at all times.", options: ["are about to", "are to", "are on the point of", "will to"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "The plane is about to taking off.", answers: ["The plane is about to take off."] },
        { prompt: "I was on the point to call you.", answers: ["I was on the point of calling you."] },
        { prompt: "The prime minister is to visiting Japan next week.", answers: ["The prime minister is to visit Japan next week."] },
        { prompt: "If we will be to win, we need a new strategy.", answers: ["If we are to win, we need a new strategy."] },
        { prompt: "She was about leaving when it started to rain.", answers: ["She was about to leave when it started to rain."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the words in brackets." },
      items: [
        { prompt: "The President will visit Spain officially next month. (is to)", answers: ["The President is to visit Spain next month."] },
        { prompt: "The concert will start in a moment. (about to)", answers: ["The concert is about to start."] },
        { prompt: "The company will go bankrupt very soon. (on the point of)", answers: ["The company is on the point of going bankrupt."] },
        { prompt: "You must not leave until the end of the test. (are not to)", answers: ["You are not to leave until the end of the test."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["The", "match", "is", "about", "to start."] },
        { words: ["You", "are", "to", "remain", "seated."] },
        { words: ["She", "was", "on", "the point", "of crying."] },
        { words: ["He", "was", "to", "become", "a famous writer."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The government is to", "introduce new taxes next year."],
        ["Hurry up, the shop is about to", "close."],
        ["If we are to finish on time,", "we need more staff."],
        ["The bridge was on the point of", "collapsing when it was repaired."],
        ["Little did she know that she was to", "meet him again ten years later."],
      ],
    },
  ],
})
