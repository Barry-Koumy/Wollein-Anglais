import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 34,
  title: "Should (2): should after certain verbs and adjectives",
  summary: { en: "Use should after certain verbs, adjectives and phrases (insist, suggest, important…), and in phrases like in case something should happen." },
  lesson: [
    {
      title: "Should after verbs like suggest and insist",
      en: "After insist, suggest, recommend, demand, propose, we can use that + should + base verb, or just the base verb (subjunctive), or a normal tense in less formal English.",
      examples: [
        { en: "They insisted that we should stay for dinner." },
        { en: "They insisted that we stay for dinner." },
        { en: "The doctor recommended that she should rest for a week." },
        { en: "Suggest can also be followed by -ing: I suggested going to the beach. (not suggested to go)" },
      ],
    },
    {
      title: "Should after adjectives",
      en: "We use should after important, essential, vital, strange, odd, surprising, typical, natural, a pity.",
      table: [
        ["Expression", "Example"],
        ["It’s important that…", "It’s important that everyone should be informed."],
        ["It’s strange that…", "It’s strange that she should say that."],
        ["It’s a pity that…", "It’s a pity that you should feel this way."],
      ],
      examples: [
        { en: "It’s essential that the patient should not eat before the operation." },
      ],
    },
    {
      title: "If… should and I should…",
      en: "If something should happen = if it happens (less likely). In British English I should… (= I would…) is also used for advice: I should be careful if I were you.",
      examples: [
        { en: "If anyone should call, tell them I’m in a meeting." },
        { en: "Should you need any help, please contact reception. (formal)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete each sentence with should and the verb in brackets, or with the base verb." },
      items: [
        { prompt: "The teacher suggested that we ___ (read) the book again.", blanks: [["should read", "read"]] },
        { prompt: "It’s important that everyone ___ (arrive) on time.", blanks: [["should arrive", "arrive"]] },
        { prompt: "My parents insisted that I ___ (call) them every day.", blanks: [["should call", "call"]] },
        { prompt: "If anyone ___ (ask) for me, I’ll be in the library.", blanks: [["should ask", "asks"]] },
        { prompt: "It’s strange that he ___ (say) nothing about it.", blanks: [["should say", "said"]] },
        { prompt: "They recommended that we ___ (book) early.", blanks: [["should book", "book"]] },
        { prompt: "___ you have any questions, please contact us.", blanks: [["Should"]] },
        { prompt: "It’s essential that the forms ___ (be) completed in pen.", blanks: [["should be", "be"]] },
        { prompt: "I suggest that you ___ (take) a taxi.", blanks: [["should take", "take"]] },
        { prompt: "It’s a pity that you ___ (have to) leave so soon.", blanks: [["should have to", "have to"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I suggested ___ to the cinema.", options: ["to go", "going", "go to", "that go"], answer: 1 },
        { prompt: "She insisted that he ___ a doctor.", options: ["sees to", "see", "seeing", "to see"], answer: 1 },
        { prompt: "___ you require assistance, please ring the bell.", options: ["If", "Should", "Would", "Had"], answer: 1 },
        { prompt: "It’s vital that nobody ___ the room.", options: ["leaves to", "should leave", "leaving", "to leave"], answer: 1 },
        { prompt: "They demanded that the manager ___ immediately.", options: ["resigning", "resign", "resigns to", "to resign"], answer: 1 },
        { prompt: "It’s natural that you ___ nervous before an exam.", options: ["should to feel", "should feel", "feeling", "to feel"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I suggest you to take a holiday.", answers: ["I suggest you take a holiday.", "I suggest that you take a holiday.", "I suggest that you should take a holiday."] },
        { prompt: "She suggested to meet at the café.", answers: ["She suggested meeting at the café."] },
        { prompt: "They insisted that I should to stay.", answers: ["They insisted that I should stay.", "They insisted that I stay."] },
        { prompt: "It’s important that he should is told.", answers: ["It’s important that he should be told.", "It’s important that he be told."] },
        { prompt: "If you should needing help, call me.", answers: ["If you should need help, call me."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite the sentence starting with the words given." },
      items: [
        { prompt: "“Why don’t we go out for dinner?” said Jo. — Jo suggested…", answers: ["Jo suggested going out for dinner.", "Jo suggested that we should go out for dinner.", "Jo suggested that we go out for dinner."] },
        { prompt: "“You really must stay,” they said to us. — They insisted…", answers: ["They insisted that we should stay.", "They insisted that we stay.", "They insisted on us staying."] },
        { prompt: "If you need anything, just ask. — Should…", answers: ["Should you need anything, just ask."] },
        { prompt: "“You should rest,” the doctor said to Max. — The doctor recommended…", answers: ["The doctor recommended that Max should rest.", "The doctor recommended that Max rest."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "suggest", "that", "you", "should", "apply."] },
        { words: ["It’s", "important", "that", "we", "should", "agree."] },
        { words: ["Should", "anything", "go", "wrong,", "call me."] },
        { words: ["They", "insisted", "that", "I", "stay."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["If anyone should phone,", "take a message."],
        ["The doctor recommended", "that I should rest."],
        ["It’s essential", "that you should wear a helmet."],
        ["I suggested", "going for a walk."],
        ["It’s strange", "that she should say that."],
      ],
    },
  ],
})
