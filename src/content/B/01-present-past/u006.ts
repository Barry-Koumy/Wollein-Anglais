import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 6,
  title: "Past continuous: actions in progress in the past",
  summary: { en: "Use the past continuous (was/were + -ing) for an action in progress at a past moment, often interrupted by a shorter action." },
  lesson: [
    {
      title: "Form and use",
      en: "The past continuous is was/were + verb-ing. It describes an action that was in progress at a particular time in the past: it had started but had not finished.",
      table: [
        ["Positive", "Negative", "Question"],
        ["I/he/she/it was working", "I wasn’t working", "Was she working?"],
        ["we/you/they were working", "they weren’t working", "Were you working?"],
      ],
      examples: [
        { en: "At 8 o’clock last night I was watching a film." },
        { en: "This time yesterday we were flying over the Alps." },
        { en: "It was raining when I woke up." },
      ],
    },
    {
      title: "Past continuous and past simple together",
      en: "Use the past continuous for the longer background action and the past simple for the shorter action that happened in the middle of it. Use the past simple (not continuous) for actions that happened one after another.",
      examples: [
        { en: "I was walking home when I saw an old friend." },
        { en: "While she was cooking, the phone rang." },
        { en: "When the phone rang, she answered it. (one action after the other)" },
        { en: "The sun was shining and the birds were singing. (scene description)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Put the verb into the past continuous." },
      items: [
        { prompt: "At midnight I ___ (still / study).", blanks: [["was still studying"]] },
        { prompt: "What ___ you ___ (do) at ten o’clock this morning?", blanks: [["were"], ["doing"]] },
        { prompt: "We ___ (not / listen), so we didn’t hear the announcement.", blanks: [["weren’t listening", "were not listening", "weren't listening"]] },
        { prompt: "It ___ (snow) when we left the house.", blanks: [["was snowing"]] },
        { prompt: "The children ___ (play) in the garden all afternoon.", blanks: [["were playing"]] },
        { prompt: "___ she ___ (wear) a coat when you saw her?", blanks: [["Was"], ["wearing"]] },
        { prompt: "I ___ (not / drive) fast when the accident happened.", blanks: [["wasn’t driving", "was not driving", "wasn't driving"]] },
        { prompt: "They ___ (have) dinner when the lights went out.", blanks: [["were having"]] },
        { prompt: "Who ___ you ___ (talk) to when I came in?", blanks: [["were"], ["talking"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I ___ in the shower when you called.", options: ["was", "was being", "were", "am"], answer: 1 },
        { prompt: "While we ___ dinner, the doorbell rang.", options: ["had", "were having", "have", "was having"], answer: 1 },
        { prompt: "He ___ his arm when he was playing rugby.", options: ["was breaking", "broke", "breaks", "has broken"], answer: 1 },
        { prompt: "When I arrived, they ___ for me.", options: ["waited", "were waiting", "was waiting", "wait"], answer: 1 },
        { prompt: "She opened the letter and ___ it.", options: ["was reading", "read", "reading", "were reading"], answer: 1 },
        { prompt: "What ___ when the fire started?", options: ["did you do", "were you doing", "you were doing", "have you done"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I was see a strange light in the sky.", answers: ["I saw a strange light in the sky."] },
        { prompt: "When the teacher came in, we talked loudly.", answers: ["When the teacher came in, we were talking loudly."] },
        { prompt: "They was waiting at the bus stop.", answers: ["They were waiting at the bus stop."] },
        { prompt: "While I walked to work, I met Tom.", answers: ["While I was walking to work, I met Tom."] },
        { prompt: "What did you doing at nine o’clock?", answers: ["What were you doing at nine o’clock?"] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Join the sentences using when and the past continuous / past simple." },
      items: [
        { prompt: "I was having a bath. The phone rang.", answers: ["I was having a bath when the phone rang."] },
        { prompt: "We were watching TV. The power went off.", answers: ["We were watching TV when the power went off."] },
        { prompt: "She was crossing the road. She dropped her bag.", answers: ["She was crossing the road when she dropped her bag."] },
        { prompt: "They were sleeping. The alarm went off.", answers: ["They were sleeping when the alarm went off."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["What", "were", "you", "doing", "at midnight?"] },
        { words: ["The sun", "was", "shining", "when we arrived."] },
        { words: ["I", "wasn’t", "paying", "attention", "to the teacher."] },
        { words: ["While", "they", "were", "talking,", "the train", "left."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I cut my finger", "while I was chopping onions."],
        ["He fell asleep", "while he was reading."],
        ["We met our neighbours", "when we were walking the dog."],
        ["She was living in Berlin", "when she met her husband."],
        ["The phone rang", "while I was driving."],
      ],
    },
  ],
})
