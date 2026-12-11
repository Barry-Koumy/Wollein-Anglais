import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 55,
  title: "Verb + object + to-infinitive: I want you to…",
  summary: { en: "Use verb + object + to-infinitive after want, ask, tell, advise, expect, allow, persuade, would like, and make/let + object + base verb." },
  lesson: [
    {
      title: "Verb + object + to…",
      en: "With want, would like, ask, tell, advise, expect, allow, encourage, persuade, remind, warn, invite, teach, help we can use object + to-infinitive.",
      table: [
        ["Verb", "Example"],
        ["want", "I want you to listen."],
        ["tell", "She told me to wait."],
        ["advise", "The doctor advised him to rest."],
        ["persuade", "We persuaded her to stay."],
        ["remind", "Remind me to call Sam."],
      ],
      examples: [
        { en: "I’d like you to meet my parents." },
        { en: "Do you want me to help you? (not Do you want that I help you)" },
        { en: "My parents didn’t allow me to go out." },
      ],
    },
    {
      title: "Make and let",
      en: "Make and let are followed by object + base verb (no to). In the passive, make takes to: He was made to wait.",
      examples: [
        { en: "The film made me cry." },
        { en: "They let us stay up late." },
        { en: "Help can be followed by the infinitive with or without to: She helped me (to) move the sofa." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the correct form of the verb in brackets." },
      items: [
        { prompt: "I want you ___ (be) honest with me.", blanks: [["to be"]] },
        { prompt: "The teacher told us ___ (open) our books.", blanks: [["to open"]] },
        { prompt: "My parents let me ___ (stay) at a friend’s house.", blanks: [["stay"]] },
        { prompt: "She made him ___ (apologise).", blanks: [["apologise", "apologize"]] },
        { prompt: "They persuaded me ___ (join) the club.", blanks: [["to join"]] },
        { prompt: "Remind me ___ (buy) some milk.", blanks: [["to buy"]] },
        { prompt: "Do you want me ___ (come) with you?", blanks: [["to come"]] },
        { prompt: "The doctor advised her ___ (not / work) so hard.", blanks: [["not to work"]] },
        { prompt: "He helped me ___ (carry) the boxes.", blanks: [["carry", "to carry"]] },
        { prompt: "We were made ___ (wait) for two hours.", blanks: [["to wait"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I’d like you ___ me.", options: ["help", "to help", "helping", "that you help"], answer: 1 },
        { prompt: "Don’t make me ___.", options: ["to laugh", "laugh", "laughing", "laughed"], answer: 1 },
        { prompt: "They didn’t let us ___ photos.", options: ["to take", "take", "taking", "took"], answer: 1 },
        { prompt: "He warned me ___ the water.", options: ["not drink", "not to drink", "don’t drink", "not drinking"], answer: 1 },
        { prompt: "What do you want ___?", options: ["that I do", "me to do", "me do", "I do"], answer: 1 },
        { prompt: "She encouraged me ___ for the job.", options: ["apply", "to apply", "applying", "applied"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I want that you come with me.", answers: ["I want you to come with me."] },
        { prompt: "She let me to use her laptop.", answers: ["She let me use her laptop."] },
        { prompt: "They made us to wait outside.", answers: ["They made us wait outside."] },
        { prompt: "He told me don’t worry.", answers: ["He told me not to worry."] },
        { prompt: "My boss asked me finishing the report.", answers: ["My boss asked me to finish the report."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the verb in brackets + object + to-infinitive." },
      items: [
        { prompt: "“Please sit down,” she said to me. (ask)", answers: ["She asked me to sit down."] },
        { prompt: "“You should see a doctor,” he said to Ann. (advise)", answers: ["He advised Ann to see a doctor."] },
        { prompt: "“Don’t forget your keys,” Mum said to me. (remind)", answers: ["Mum reminded me not to forget my keys.", "Mum reminded me to take my keys."] },
        { prompt: "“You can use my car,” she said to Tom. (allow)", answers: ["She allowed Tom to use her car."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "want", "you", "to", "be", "happy."] },
        { words: ["They", "let", "us", "go", "home early."] },
        { words: ["She", "persuaded", "me", "to", "change my mind."] },
        { words: ["What", "made", "you", "decide", "that?"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["My parents want me", "to study medicine."],
        ["The film made everyone", "cry."],
        ["The guide warned us", "not to swim there."],
        ["She taught her son", "to ride a bike."],
        ["Will you let me", "explain?"],
      ],
    },
  ],
})
