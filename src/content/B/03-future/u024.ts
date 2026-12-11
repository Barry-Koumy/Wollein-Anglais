import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 24,
  title: "Future continuous and future perfect",
  summary: { en: "Use the future continuous for actions in progress at a future time, and the future perfect for actions completed before a future time." },
  lesson: [
    {
      title: "Will be doing (future continuous)",
      en: "Will be + -ing means that we will be in the middle of an action at a certain time in the future. It is also used for things that will happen as part of a normal routine or plan.",
      examples: [
        { en: "This time tomorrow I’ll be lying on a beach." },
        { en: "Don’t call at 8. We’ll be having dinner." },
        { en: "Will you be using the car tonight? (polite question about plans)" },
        { en: "The minister will be visiting the school next week." },
      ],
    },
    {
      title: "Will have done (future perfect)",
      en: "Will have + past participle means that something will be complete before a time in the future. It is often used with by (by then, by Friday, by the time…).",
      table: [
        ["Future continuous", "Future perfect"],
        ["At 10 I’ll be working. (in progress)", "By 10 I’ll have finished. (complete)"],
        ["Next year she’ll be studying.", "By next year she’ll have graduated."],
      ],
      examples: [
        { en: "By the end of the year, we’ll have saved enough money." },
        { en: "Next month we’ll have been married for twenty years." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with will be + -ing or will have + past participle." },
      items: [
        { prompt: "At midnight tonight, I ___ (sleep).", blanks: [["will be sleeping", "’ll be sleeping"]] },
        { prompt: "By the time you get home, I ___ (cook) dinner.", blanks: [["will have cooked", "’ll have cooked"]] },
        { prompt: "This time next week we ___ (ski) in the Alps.", blanks: [["will be skiing", "’ll be skiing"]] },
        { prompt: "Call me after 6. I ___ (finish) work by then.", blanks: [["will have finished", "’ll have finished"]] },
        { prompt: "___ you ___ (use) your laptop this afternoon?", blanks: [["Will"], ["be using"]] },
        { prompt: "By 2030, the population ___ (double).", blanks: [["will have doubled"]] },
        { prompt: "Don’t phone between 2 and 4. I ___ (have) a meeting.", blanks: [["will be having", "’ll be having"]] },
        { prompt: "By the end of the course, you ___ (learn) a lot.", blanks: [["will have learned", "will have learnt", "’ll have learned"]] },
        { prompt: "Next June, they ___ (live) here for ten years.", blanks: [["will have lived", "will have been living", "’ll have lived"]] },
        { prompt: "Tomorrow at this time I ___ (fly) to Tokyo.", blanks: [["will be flying", "’ll be flying"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "At 9 tomorrow, I ___ a test.", options: ["will do", "will be doing", "will have done", "am doing now"], answer: 1 },
        { prompt: "By Friday, the builders ___ the work.", options: ["will be finishing", "will have finished", "finish", "finished"], answer: 1 },
        { prompt: "Don’t visit at 7. We ___ dinner.", options: ["will have had", "’ll be having", "have", "had"], answer: 1 },
        { prompt: "By the time we get there, the film ___.", options: ["will be starting", "will have started", "starts", "is starting"], answer: 1 },
        { prompt: "___ the car tomorrow? I’d like to borrow it.", options: ["Will you use", "Will you be using", "Will you have used", "Are you use"], answer: 1 },
        { prompt: "In 2040 I ___ for thirty years.", options: ["will work", "will have worked", "will be working", "work"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "This time next week I will lie on a beach.", answers: ["This time next week I will be lying on a beach.", "This time next week I’ll be lying on a beach."] },
        { prompt: "By Monday I will finish the report. (completed before Monday)", answers: ["By Monday I will have finished the report.", "By Monday I’ll have finished the report."] },
        { prompt: "At 8 tonight she will be finish her shift.", answers: ["At 8 tonight she will be finishing her shift.", "At 8 tonight she will have finished her shift."] },
        { prompt: "By next year they will have build the bridge.", answers: ["By next year they will have built the bridge."] },
        { prompt: "Will you be come to the party?", answers: ["Will you be coming to the party?"] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using will have + past participle." },
      items: [
        { prompt: "I will finish the book before Sunday. (by Sunday)", answers: ["I will have finished the book by Sunday.", "I’ll have finished the book by Sunday."] },
        { prompt: "The company will hire 50 people before the end of the year. (by the end of the year)", answers: ["The company will have hired 50 people by the end of the year."] },
        { prompt: "She will leave before you arrive. (by the time)", answers: ["She will have left by the time you arrive."] },
        { prompt: "We will spend all our money before the end of the trip. (by the end of the trip)", answers: ["We will have spent all our money by the end of the trip.", "We’ll have spent all our money by the end of the trip."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["This time", "tomorrow", "I’ll", "be", "travelling."] },
        { words: ["By", "next week", "we’ll", "have", "moved."] },
        { words: ["Will", "you", "be", "working", "late tonight?"] },
        { words: ["The film", "will", "have", "started", "by now."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["At 3 p.m. tomorrow", "I’ll be sitting an exam."],
        ["By 3 p.m. tomorrow", "I’ll have finished the exam."],
        ["This time next year", "I’ll be living in Canada."],
        ["By next summer", "I’ll have saved enough for a car."],
        ["In two years’ time", "she’ll have qualified as a doctor."],
      ],
    },
  ],
})
