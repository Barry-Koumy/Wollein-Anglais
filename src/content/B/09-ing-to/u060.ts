import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 60,
  title: "Preposition + -ing",
  summary: { en: "After a preposition (in, on, for, about, without, before, after, instead of…) we use the -ing form of a verb." },
  lesson: [
    {
      title: "Preposition + -ing",
      en: "If a verb follows a preposition, it is in the -ing form. This includes before, after, without, instead of, besides, in spite of, as well as prepositions after adjectives and nouns (interested in, good at, the idea of).",
      table: [
        ["Preposition", "Example"],
        ["interested in", "Are you interested in learning Spanish?"],
        ["good at", "She’s good at solving problems."],
        ["instead of", "Why don’t you walk instead of taking the car?"],
        ["without", "He left without saying goodbye."],
        ["before / after", "Wash your hands before eating."],
      ],
      examples: [
        { en: "I’m thinking of buying a bike." },
        { en: "Thank you for helping me." },
      ],
    },
    {
      title: "By -ing; to as a preposition",
      en: "By + -ing says how something is done. In some expressions to is a preposition, not part of the infinitive, so it is followed by -ing: look forward to, be used to, object to, prefer… to.",
      examples: [
        { en: "You can improve your English by reading every day." },
        { en: "I’m looking forward to seeing you. (not to see you)" },
        { en: "She’s used to working at night." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a preposition + -ing form of the verb in brackets." },
      items: [
        { prompt: "She left ___ ___ (say) goodbye.", blanks: [["without"], ["saying"]] },
        { prompt: "Thanks ___ ___ (invite) me.", blanks: [["for"], ["inviting"]] },
        { prompt: "I’m interested ___ ___ (learn) to dive.", blanks: [["in"], ["learning"]] },
        { prompt: "He’s very good ___ ___ (fix) things.", blanks: [["at"], ["fixing"]] },
        { prompt: "You can save money ___ ___ (cook) at home.", blanks: [["by"], ["cooking"]] },
        { prompt: "___ ___ (go) to bed, she read a book.", blanks: [["Before"], ["going"]] },
        { prompt: "I’m looking forward to ___ (meet) you.", blanks: [["meeting"]] },
        { prompt: "We took the stairs instead ___ ___ (use) the lift.", blanks: [["of"], ["using"]] },
        { prompt: "I’m tired ___ ___ (wait).", blanks: [["of"], ["waiting"]] },
        { prompt: "___ ___ (finish) her degree, she travelled for a year.", blanks: [["After"], ["finishing"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "How about ___ for a walk?", options: ["go", "going", "to go", "went"], answer: 1 },
        { prompt: "He apologised for ___ late.", options: ["to be", "being", "be", "was"], answer: 1 },
        { prompt: "I’m looking forward to ___ my family.", options: ["see", "seeing", "to see", "saw"], answer: 1 },
        { prompt: "She is afraid of ___ alone.", options: ["be", "being", "to being", "been"], answer: 1 },
        { prompt: "You can’t get fit without ___ exercise.", options: ["to do", "doing", "do", "did"], answer: 1 },
        { prompt: "Instead of ___, why don’t you help me?", options: ["to complain", "complaining", "complain", "complained"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I’m interested in learn Chinese.", answers: ["I’m interested in learning Chinese.", "I am interested in learning Chinese."] },
        { prompt: "He went out without to lock the door.", answers: ["He went out without locking the door."] },
        { prompt: "I look forward to hear from you.", answers: ["I look forward to hearing from you."] },
        { prompt: "Thank you for help me.", answers: ["Thank you for helping me."] },
        { prompt: "She is good at to draw.", answers: ["She is good at drawing.", "She’s good at drawing."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the word in brackets + -ing." },
      items: [
        { prompt: "He didn’t say anything and he left. (without)", answers: ["He left without saying anything."] },
        { prompt: "She read the instructions and then she started. (after)", answers: ["After reading the instructions, she started.", "She started after reading the instructions."] },
        { prompt: "I learned French. I lived in Paris. (by)", answers: ["I learned French by living in Paris.", "I learnt French by living in Paris."] },
        { prompt: "I won’t go by car. I’ll walk. (instead of)", answers: ["I’ll walk instead of going by car.", "I will walk instead of going by car."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She’s", "good", "at", "remembering", "names."] },
        { words: ["I’m", "looking", "forward", "to", "the holidays."] },
        { words: ["He", "left", "without", "paying", "the bill."] },
        { words: ["What", "about", "having", "a break?"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I’m tired of", "doing the same thing every day."],
        ["He’s worried about", "losing his job."],
        ["She succeeded in", "passing the exam."],
        ["We’re thinking of", "moving to the coast."],
        ["They insisted on", "paying for dinner."],
      ],
    },
  ],
})
