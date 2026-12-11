import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 90,
  title: "Prepositions of time: in, during, over, throughout",
  summary: { en: "Use prepositions of time: in, during, over, throughout, for, by, until, within, and the difference between during and in, over and throughout." },
  lesson: [
    {
      title: "In, during, over, throughout",
      en: "During + noun says when something happens (at some point or all the time in a period). In is similar but used for periods like months, years and the morning. Over = during a period, often with change or a series of actions. Throughout = from beginning to end, all the time.",
      table: [
        ["Preposition", "Example"],
        ["during", "I fell asleep during the film."],
        ["in", "It happened in the summer of 2010."],
        ["over", "Over the last ten years, prices have doubled."],
        ["throughout", "It rained throughout the day."],
      ],
      examples: [
        { en: "During is used with an event (during the meeting) more than in. We say in the night or during the night." },
      ],
    },
    {
      title: "Within, for, by, until",
      en: "Within = before the end of a period. For = duration. By = no later than. Until = up to a time, then stops. Since = from a point in the past until now.",
      examples: [
        { en: "Please reply within seven days." },
        { en: "We stayed for two weeks." },
        { en: "The report must be finished by Friday." },
        { en: "The shop is open until 10 p.m." },
        { en: "Over and during with holidays: What did you do over/during the holidays?" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with in, during, over, throughout, within, for, by or until." },
      items: [
        { prompt: "The phone rang ___ dinner.", blanks: [["during"]] },
        { prompt: "___ the past few years, the city has changed a lot.", blanks: [["Over", "In", "During"]] },
        { prompt: "She was nervous ___ the whole interview.", blanks: [["throughout", "during"]] },
        { prompt: "The parcel will be delivered ___ 48 hours.", blanks: [["within", "in"]] },
        { prompt: "I’ve lived here ___ ten years.", blanks: [["for"]] },
        { prompt: "I need the report ___ Monday at the latest.", blanks: [["by"]] },
        { prompt: "The museum is open ___ 6 p.m.", blanks: [["until", "till"]] },
        { prompt: "It snowed ___ the night.", blanks: [["during", "in", "throughout"]] },
        { prompt: "He worked ___ the summer to pay for his studies.", blanks: [["during", "throughout", "over"]] },
        { prompt: "The museum was built ___ 1890.", blanks: [["in"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I woke up twice ___ the night.", options: ["over", "during", "for", "by"], answer: 1 },
        { prompt: "Sales have risen ___ the last decade.", options: ["during the", "over", "since", "by"], answer: 1 },
        { prompt: "Please complete the form ___ ten days.", options: ["until", "within", "since", "during"], answer: 1 },
        { prompt: "It rained ___ the whole holiday.", options: ["in", "throughout", "by", "within"], answer: 1 },
        { prompt: "She has been ill ___ a week.", options: ["since", "for", "during", "by"], answer: 1 },
        { prompt: "You must arrive ___ 9 o’clock.", options: ["until", "by", "within", "since"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I stayed in London during three weeks.", answers: ["I stayed in London for three weeks."] },
        { prompt: "Please finish the work until Friday.", answers: ["Please finish the work by Friday."] },
        { prompt: "The shop is open by midnight.", answers: ["The shop is open until midnight."] },
        { prompt: "I slept for the film.", answers: ["I slept during the film."] },
        { prompt: "She has lived here since five years.", answers: ["She has lived here for five years."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the preposition in brackets." },
      items: [
        { prompt: "It rained from the start of the day to the end. (throughout)", answers: ["It rained throughout the day."] },
        { prompt: "You must reply in less than a week. (within)", answers: ["You must reply within a week."] },
        { prompt: "In the last five years, the company has grown. (Over)", answers: ["Over the last five years, the company has grown."] },
        { prompt: "The deadline is no later than 5 p.m. (by)", answers: ["The deadline is by 5 p.m.", "The work must be done by 5 p.m."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["It", "snowed", "throughout", "the", "night."] },
        { words: ["Please", "reply", "within", "three", "days."] },
        { words: ["Over", "the", "years,", "we", "became friends."] },
        { words: ["I", "fell", "asleep", "during", "the lecture."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The baby cried", "throughout the flight."],
        ["The refund will be paid", "within 14 days."],
        ["Over the past century,", "life expectancy has increased greatly."],
        ["Someone called", "during the meeting."],
        ["I’ll be in the office", "until six."],
      ],
    },
  ],
})
