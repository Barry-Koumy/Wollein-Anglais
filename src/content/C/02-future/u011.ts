import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 11,
  title: "Future continuous and future perfect (continuous)",
  summary: { en: "Use the future continuous for actions in progress or arranged in the future, and the future perfect (continuous) for actions completed or ongoing up to a future time." },
  lesson: [
    {
      title: "Future continuous",
      en: "Will be + -ing describes an action in progress at a particular time in the future, or something that will happen as part of the normal course of events. It is also a polite way to ask about plans.",
      examples: [
        { en: "This time tomorrow I’ll be lying on a beach." },
        { en: "Don’t call at 8 — we’ll be having dinner." },
        { en: "I’ll be seeing Tom later, so I can give him the message. (it will happen anyway)" },
        { en: "Will you be using the car tonight? (polite question about plans)" },
      ],
    },
    {
      title: "Future perfect and future perfect continuous",
      en: "Will have + past participle describes something that will be completed before a time in the future. Will have been + -ing describes the duration of an activity up to a future time.",
      table: [
        ["Form", "Example"],
        ["future perfect", "By 2030, we’ll have paid off the mortgage."],
        ["future perfect", "I’ll have finished the report by Friday."],
        ["future perfect continuous", "Next month I’ll have been working here for ten years."],
      ],
      examples: [
        { en: "We often use by + time with the future perfect: by then, by the end of the year." },
        { en: "Will have can also express a confident assumption about the present: You’ll have heard the news, I suppose." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the future continuous, future perfect or future perfect continuous." },
      items: [
        { prompt: "This time next week I ___ (travel) around Japan.", blanks: [["’ll be travelling", "will be travelling", "’ll be traveling", "will be traveling"]] },
        { prompt: "By the time you arrive, I ___ (finish) cooking.", blanks: [["’ll have finished", "will have finished"]] },
        { prompt: "In June, they ___ (live) here for twenty years.", blanks: [["’ll have been living", "will have been living", "’ll have lived", "will have lived"]] },
        { prompt: "Don’t phone between 2 and 4 — I ___ (sit) an exam.", blanks: [["’ll be sitting", "will be sitting"]] },
        { prompt: "___ you ___ (use) your laptop this evening?", blanks: [["Will"], ["be using"]] },
        { prompt: "By the end of the year, she ___ (save) enough money for a car.", blanks: [["’ll have saved", "will have saved"]] },
        { prompt: "At midnight, we ___ (still / dance).", blanks: [["’ll still be dancing", "will still be dancing"]] },
        { prompt: "He ___ (work) for 12 hours by the time he gets home.", blanks: [["’ll have been working", "will have been working"]] },
        { prompt: "I ___ (see) Anna at work tomorrow, so I’ll ask her.", blanks: [["’ll be seeing", "will be seeing", "’ll see", "will see"]] },
        { prompt: "You ___ (hear) about the accident already, I expect.", blanks: [["’ll have heard", "will have heard"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the more appropriate option." },
      items: [
        { prompt: "By next year, the new bridge ___.", options: ["will be finishing", "will have been finished", "will finish being", "is finishing"], answer: 1 },
        { prompt: "This time tomorrow, we ___ over the Atlantic.", options: ["will have flown", "will be flying", "fly", "have flown"], answer: 1 },
        { prompt: "By 2040, scientists ___ a cure for this disease.", options: ["will be finding", "will have found", "find", "are finding"], answer: 1 },
        { prompt: "___ past the post office? Could you post this for me?", options: ["Will you go", "Will you be going", "Do you go", "Have you gone"], answer: 1 },
        { prompt: "In September I ___ English for five years.", options: ["will study", "will have been studying", "am studying", "study"], answer: 1 },
        { prompt: "I ___ my homework by the time you get back.", options: ["will be doing", "will have done", "do", "did"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "By next week I will finish the project.", answers: ["By next week I will have finished the project.", "By next week I’ll have finished the project."] },
        { prompt: "At 10 tomorrow, I will have sat in a meeting.", answers: ["At 10 tomorrow, I will be sitting in a meeting.", "At 10 tomorrow, I’ll be sitting in a meeting."] },
        { prompt: "In May we will be married for 25 years.", answers: ["In May we will have been married for 25 years."] },
        { prompt: "Will you use the printer this afternoon? I need it. (polite enquiry)", answers: ["Will you be using the printer this afternoon? I need it."] },
        { prompt: "By the time she retires, she will be working here for 40 years.", answers: ["By the time she retires, she will have been working here for 40 years.", "By the time she retires, she will have worked here for 40 years."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the future perfect or future continuous." },
      items: [
        { prompt: "I’ll finish the book before Sunday. (by Sunday)", answers: ["I’ll have finished the book by Sunday.", "I will have finished the book by Sunday."] },
        { prompt: "Tomorrow at 9 I’ll be in the middle of my driving test. (take)", answers: ["Tomorrow at 9 I’ll be taking my driving test.", "At 9 tomorrow I’ll be taking my driving test."] },
        { prompt: "He started running at 6. At 8 it will be two hours. (By 8…)", answers: ["By 8 he’ll have been running for two hours.", "By 8 he will have been running for two hours."] },
        { prompt: "Are you planning to come to the party? (Will you be…)", answers: ["Will you be coming to the party?"] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I’ll", "be", "working", "late", "tonight."] },
        { words: ["She", "will", "have", "left", "by then."] },
        { words: ["Will", "you", "be", "needing", "the car?"] },
        { words: ["By", "June,", "we’ll", "have", "moved house."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["This time next month,", "I’ll be living in Berlin."],
        ["By the end of the course,", "you’ll have learned all the basics."],
        ["Don’t call me at seven —", "I’ll be driving."],
        ["By the time we get there,", "the film will have started."],
        ["Next year she’ll have been teaching", "for thirty years."],
      ],
    },
  ],
})
