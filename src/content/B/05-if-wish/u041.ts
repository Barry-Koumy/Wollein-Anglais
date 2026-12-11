import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 41,
  title: "Wish: wishes about the present, past and future",
  summary: { en: "Use wish with the past simple, past perfect and would to talk about different kinds of wishes." },
  lesson: [
    {
      title: "Three patterns with wish",
      en: "Wish can be followed by three different structures, depending on whether we talk about the present, the past, or something we want someone to change.",
      table: [
        ["Pattern", "Use", "Example"],
        ["wish + past simple", "present situation we want to be different", "I wish I had more money."],
        ["wish + past perfect", "regret about the past", "I wish I had saved more money."],
        ["wish + would", "we want someone or something to change; often a complaint", "I wish you would stop talking."],
      ],
      examples: [
        { en: "I wish I lived in the country." },
        { en: "I wish I hadn’t sold my old guitar." },
        { en: "I wish the bus would come." },
      ],
    },
    {
      title: "Wish and hope; wish + would",
      en: "We use hope (not wish) for things that are possible in the future: I hope you pass the exam. We can wish somebody something: I wish you luck. We cannot use I wish I would…, but I wish I could… is fine. Wish + would is not used for things that cannot change: I wish he were taller (not would be).",
      examples: [
        { en: "I hope it doesn’t rain tomorrow. (possible)" },
        { en: "I wish it would stop raining. (I want it to stop.)" },
        { en: "We wish you a happy new year." },
        { en: "I wish you wouldn’t leave your shoes in the hall. (a complaint)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the correct form of the verb in brackets." },
      items: [
        { prompt: "I wish I ___ (be) better at maths.", blanks: [["were", "was"]] },
        { prompt: "I wish you ___ (stop) biting your nails.", blanks: [["would stop"]] },
        { prompt: "I wish I ___ (not / spend) all my money yesterday.", blanks: [["hadn’t spent", "had not spent", "hadn't spent"]] },
        { prompt: "I wish my neighbours ___ (be) quieter.", blanks: [["were", "would be"]] },
        { prompt: "I hope you ___ (have) a great holiday.", blanks: [["have"]] },
        { prompt: "I wish I ___ (see) the concert last night. Everyone says it was fantastic.", blanks: [["had seen", "’d seen"]] },
        { prompt: "I wish it ___ (stop) snowing.", blanks: [["would stop"]] },
        { prompt: "I wish I ___ (can) remember her name.", blanks: [["could"]] },
        { prompt: "I wish we ___ (not / have to) go home.", blanks: [["didn’t have to", "did not have to", "didn't have to"]] },
        { prompt: "I wish you ___ (not / leave) your clothes on the floor.", blanks: [["wouldn’t leave", "would not leave", "wouldn't leave"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I ___ you get the job.", options: ["wish", "hope", "want", "would"], answer: 1 },
        { prompt: "I wish I ___ to the party last night.", options: ["went", "had gone", "would go", "have gone"], answer: 1 },
        { prompt: "I wish he ___ so loudly. It’s annoying.", options: ["doesn’t talk", "wouldn’t talk", "hadn’t talked", "won’t talk"], answer: 1 },
        { prompt: "I wish I ___ taller.", options: ["would be", "were", "had been", "am"], answer: 1 },
        { prompt: "I wish I ___ the answer to this question.", options: ["would know", "knew", "know", "will know"], answer: 1 },
        { prompt: "We ___ you a merry Christmas.", options: ["hope", "wish", "want", "like"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I wish I would be rich.", answers: ["I wish I were rich.", "I wish I was rich."] },
        { prompt: "I wish you pass your test tomorrow.", answers: ["I hope you pass your test tomorrow."] },
        { prompt: "I wish I didn’t lose my phone last week.", answers: ["I wish I hadn’t lost my phone last week.", "I wish I had not lost my phone last week."] },
        { prompt: "I wish you will stop shouting.", answers: ["I wish you would stop shouting."] },
        { prompt: "I wish I can drive.", answers: ["I wish I could drive."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Write a sentence with wish." },
      items: [
        { prompt: "I’m sorry I didn’t go to the meeting.", answers: ["I wish I had gone to the meeting.", "I wish I’d gone to the meeting."] },
        { prompt: "It’s annoying that you always interrupt me.", answers: ["I wish you wouldn’t interrupt me.", "I wish you would stop interrupting me."] },
        { prompt: "It’s a pity I don’t live near my family.", answers: ["I wish I lived near my family."] },
        { prompt: "I regret telling him my secret.", answers: ["I wish I hadn’t told him my secret.", "I wish I had not told him my secret."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "wish", "you", "would", "listen to me."] },
        { words: ["I", "hope", "you", "feel", "better soon."] },
        { words: ["I", "wish", "I", "had", "studied harder."] },
        { words: ["I", "wish", "I", "weren’t", "so busy."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I wish you would", "turn the TV down."],
        ["I hope", "the weather is good tomorrow."],
        ["I wish I had", "booked a better hotel."],
        ["I wish I lived", "closer to work."],
        ["I wish you a", "happy birthday."],
      ],
    },
  ],
})
