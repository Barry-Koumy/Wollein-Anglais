import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 120,
  title: "By, until and by the time…",
  summary: { en: "Use by (= not later than) and until (= up to a time), and by the time + clause." },
  lesson: [
    {
      title: "By and until",
      en: "By + time = not later than; something will happen at or before that time. Until (or till) = continuing up to a time, then stopping.",
      table: [
        ["by (deadline)", "until (continuing up to)"],
        ["Please finish the report by Friday.", "I’ll be at work until 6."],
        ["I’ll be home by 7. (at 7 or earlier)", "I’ll wait until 7. (and then stop)"],
        ["The letter should arrive by Monday.", "The shop is open until midnight."],
      ],
      examples: [
        { en: "Not… until = not before: I didn’t get home until midnight." },
      ],
    },
    {
      title: "By the time",
      en: "By the time + clause = at or before the moment something happens. We often use the past perfect or future perfect in the other clause.",
      examples: [
        { en: "By the time we arrived, the film had started." },
        { en: "By the time you get this letter, I will have left." },
        { en: "By then = by that time: The party starts at 9. By then I’ll be ready." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with by or until." },
      items: [
        { prompt: "You need to hand in your essay ___ Friday.", blanks: [["by"]] },
        { prompt: "I’ll stay here ___ the rain stops.", blanks: [["until", "till"]] },
        { prompt: "The shop is open ___ 10 p.m.", blanks: [["until", "till"]] },
        { prompt: "I’ll be back ___ six at the latest.", blanks: [["by"]] },
        { prompt: "We waited ___ midnight, but she didn’t come.", blanks: [["until", "till"]] },
        { prompt: "Can you reply ___ tomorrow morning?", blanks: [["by"]] },
        { prompt: "I didn’t start learning English ___ I was 20.", blanks: [["until", "till"]] },
        { prompt: "___ the time we got to the station, the train had left.", blanks: [["By"]] },
        { prompt: "I’ll be at the office ___ 5, then I’ll go home.", blanks: [["until", "till"]] },
        { prompt: "I need the money ___ the end of the month.", blanks: [["by"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "Please pay the bill ___ the 15th.", options: ["until", "by", "till", "for"], answer: 1 },
        { prompt: "I’ll wait for you ___ 9 o’clock.", options: ["by", "until", "by the time", "in"], answer: 1 },
        { prompt: "___ the time she called, I had already left.", options: ["Until", "By", "Since", "For"], answer: 1 },
        { prompt: "The museum is closed ___ further notice.", options: ["by", "until", "for", "at"], answer: 1 },
        { prompt: "He didn’t go to bed ___ 3 a.m.", options: ["by", "until", "for", "since"], answer: 1 },
        { prompt: "I should be finished ___ then.", options: ["until", "by", "till", "at"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I must finish this until Monday.", answers: ["I must finish this by Monday."] },
        { prompt: "I’ll wait for you by six o’clock.", answers: ["I’ll wait for you until six o’clock.", "I’ll wait for you till six o’clock."] },
        { prompt: "Until the time we arrived, they had eaten.", answers: ["By the time we arrived, they had eaten."] },
        { prompt: "I didn’t know the truth by yesterday.", answers: ["I didn’t know the truth until yesterday."] },
        { prompt: "The report must be ready till 5 p.m.", answers: ["The report must be ready by 5 p.m."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using by the time." },
      items: [
        { prompt: "We arrived. Everyone had gone home before that.", answers: ["By the time we arrived, everyone had gone home."] },
        { prompt: "You’ll get home. I’ll have cooked dinner before that.", answers: ["By the time you get home, I’ll have cooked dinner.", "By the time you get home, I will have cooked dinner."] },
        { prompt: "The police came. The thief had escaped before that.", answers: ["By the time the police came, the thief had escaped."] },
        { prompt: "I finished the book. It was very late by then.", answers: ["By the time I finished the book, it was very late."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I’ll", "be", "home", "by", "ten."] },
        { words: ["We", "stayed", "until", "the end."] },
        { words: ["By", "the time", "we", "got there,", "it was dark."] },
        { words: ["She", "didn’t", "call", "until", "Friday."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The tickets must be booked", "by the end of the week."],
        ["We danced", "until the sun came up."],
        ["By the time I woke up,", "everyone had left."],
        ["I can’t give you an answer", "until tomorrow."],
        ["The work should be done", "by next Monday."],
      ],
    },
  ],
})
