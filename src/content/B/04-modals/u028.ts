import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 28,
  title: "Must and can’t for deduction",
  summary: { en: "Use must when you are sure something is true and can’t when you are sure it is not true; use must have / can’t have for the past." },
  lesson: [
    {
      title: "Must and can’t for deduction",
      en: "Must = I am sure this is true. Can’t = I am sure this is not true. We use them to make logical deductions from what we know.",
      examples: [
        { en: "You’ve been travelling all day. You must be tired." },
        { en: "That can’t be Tom. Tom is in Australia." },
        { en: "She must be at home. Her car is outside." },
        { en: "They can’t be hungry. They’ve just eaten." },
      ],
    },
    {
      title: "Must have done and can’t have done",
      en: "For the past, use must have / can’t have (or couldn’t have) + past participle.",
      table: [
        ["Present", "Past"],
        ["He must be asleep.", "He must have been asleep."],
        ["She can’t know the answer.", "She can’t have known the answer."],
        ["They must be lost.", "They must have got lost."],
      ],
      examples: [
        { en: "The ground is wet. It must have rained in the night." },
        { en: "She walked past without speaking. She can’t have seen me." },
        { en: "Note: mustn’t means “it is not allowed”, not deduction. For negative deduction use can’t." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with must, can’t, must have or can’t have." },
      items: [
        { prompt: "You’ve got three jobs? You ___ be very busy.", blanks: [["must"]] },
        { prompt: "That ___ be right. 2 + 2 is not 5.", blanks: [["can’t", "cannot", "can't"]] },
        { prompt: "I can’t find my wallet. I ___ left it in the shop.", blanks: [["must have"]] },
        { prompt: "He ___ finished already — he only started ten minutes ago.", blanks: [["can’t have", "couldn’t have", "cannot have"]] },
        { prompt: "There are lights on. Someone ___ be at home.", blanks: [["must"]] },
        { prompt: "She speaks French perfectly. She ___ lived in France.", blanks: [["must have"]] },
        { prompt: "You ___ be serious! That’s a terrible idea.", blanks: [["can’t", "cannot", "can't"]] },
        { prompt: "They ___ heard the doorbell. They were listening to loud music.", blanks: [["can’t have", "couldn’t have"]] },
        { prompt: "The streets are white. It ___ snowed.", blanks: [["must have"]] },
        { prompt: "He ___ be more than twenty. He looks very young.", blanks: [["can’t", "cannot", "can't"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "Ann looks very happy. She ___ passed her exam.", options: ["can’t have", "must have", "must", "mustn’t"], answer: 1 },
        { prompt: "That ___ be John’s car. His car is blue.", options: ["mustn’t", "can’t", "must", "can"], answer: 1 },
        { prompt: "The phone rang ten times. She ___ out.", options: ["can’t be", "must be", "must have", "can’t have"], answer: 1 },
        { prompt: "You ___ seen her yesterday. She was in Paris.", options: ["must have", "can’t have", "mustn’t have", "must"], answer: 1 },
        { prompt: "I left my bag here and now it’s gone. Somebody ___ it.", options: ["can’t have taken", "must have taken", "must take", "must taken"], answer: 1 },
        { prompt: "He ___ be hungry. He’s eaten three sandwiches.", options: ["must", "can’t", "mustn’t", "must have"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "She mustn’t be at work. It’s Sunday.", answers: ["She can’t be at work. It’s Sunday.", "She cannot be at work. It’s Sunday."] },
        { prompt: "He must have forget about the meeting.", answers: ["He must have forgotten about the meeting."] },
        { prompt: "They can’t had seen us.", answers: ["They can’t have seen us.", "They cannot have seen us."] },
        { prompt: "It must rained last night.", answers: ["It must have rained last night."] },
        { prompt: "You must be very worried yesterday.", answers: ["You must have been very worried yesterday."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using must, can’t, must have or can’t have." },
      items: [
        { prompt: "I’m sure she is very rich.", answers: ["She must be very rich."] },
        { prompt: "I’m sure he didn’t hear you.", answers: ["He can’t have heard you.", "He couldn’t have heard you."] },
        { prompt: "I’m sure they lost the way.", answers: ["They must have lost the way."] },
        { prompt: "I’m sure it isn’t true.", answers: ["It can’t be true.", "It cannot be true."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["You", "must", "be", "joking!"] },
        { words: ["She", "can’t", "have", "meant", "that."] },
        { words: ["They", "must", "have", "left", "early."] },
        { words: ["That", "can’t", "be", "the right address."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the situations with the deductions." },
      pairs: [
        ["The house is dark and silent.", "They must be away."],
        ["He failed every exam.", "He can’t have studied."],
        ["Her eyes are red.", "She must have been crying."],
        ["It’s only 5 o’clock.", "The shops can’t be closed yet."],
        ["He knows all my secrets.", "Someone must have told him."],
      ],
    },
  ],
})
