import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 54,
  title: "Verb + to-infinitive: decide to, forget to",
  summary: { en: "Some verbs are followed by to + infinitive: decide, agree, plan, refuse, promise, offer, hope, manage, forget…" },
  lesson: [
    {
      title: "Verb + to-infinitive",
      en: "After certain verbs we use to + base verb. The negative is not to + verb.",
      table: [
        ["Common verbs + to-infinitive"],
        ["agree, refuse, promise, threaten, offer, decide, plan, arrange, hope"],
        ["manage, fail, deserve, afford, forget, learn, tend, seem, appear, pretend"],
      ],
      examples: [
        { en: "We decided to take the train." },
        { en: "She refused to answer." },
        { en: "I can’t afford to buy a new car." },
        { en: "He promised not to be late." },
      ],
    },
    {
      title: "Seem, appear, pretend and question words",
      en: "Seem, appear, pretend and claim can be followed by a continuous or perfect infinitive. After ask, decide, know, remember, forget, explain, learn, understand, wonder we can use a question word + to-infinitive.",
      examples: [
        { en: "He seems to be enjoying himself." },
        { en: "She pretended to have forgotten." },
        { en: "Do you know how to use this machine?" },
        { en: "I can’t decide what to wear." },
        { en: "Can you show me where to park?" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the to-infinitive of the verb in brackets." },
      items: [
        { prompt: "We’ve decided ___ (sell) the house.", blanks: [["to sell"]] },
        { prompt: "She agreed ___ (help) me with my homework.", blanks: [["to help"]] },
        { prompt: "I hope ___ (see) you again soon.", blanks: [["to see"]] },
        { prompt: "They can’t afford ___ (go) on holiday.", blanks: [["to go"]] },
        { prompt: "He promised ___ (not / tell) anyone.", blanks: [["not to tell"]] },
        { prompt: "I managed ___ (finish) the report on time.", blanks: [["to finish"]] },
        { prompt: "She pretended ___ (be) asleep.", blanks: [["to be"]] },
        { prompt: "He seems ___ (know) a lot about cars.", blanks: [["to know"]] },
        { prompt: "Do you know how ___ (change) a tyre?", blanks: [["to change"]] },
        { prompt: "I forgot ___ (lock) the door.", blanks: [["to lock"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "She offered ___ me to the airport.", options: ["driving", "to drive", "drive", "drove"], answer: 1 },
        { prompt: "I don’t know what ___.", options: ["do", "to do", "doing", "done"], answer: 1 },
        { prompt: "He refused ___ the bill.", options: ["paying", "to pay", "pay", "to paying"], answer: 1 },
        { prompt: "They seem ___ a good time.", options: ["to have had fun", "to be having", "being having", "having"], answer: 1 },
        { prompt: "We’re planning ___ a party.", options: ["having", "to have", "have", "had"], answer: 1 },
        { prompt: "He failed ___ the exam.", options: ["passing", "to pass", "pass", "to passing"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I decided going home early.", answers: ["I decided to go home early."] },
        { prompt: "She agreed helping me.", answers: ["She agreed to help me."] },
        { prompt: "He promised to not be late.", answers: ["He promised not to be late."] },
        { prompt: "I can’t afford buying a new phone.", answers: ["I can’t afford to buy a new phone."] },
        { prompt: "Do you know where go?", answers: ["Do you know where to go?"] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the verb in brackets + to-infinitive." },
      items: [
        { prompt: "“I won’t do it,” she said. (refuse)", answers: ["She refused to do it."] },
        { prompt: "“I’ll call you tomorrow,” he said. (promise)", answers: ["He promised to call me tomorrow."] },
        { prompt: "“Shall I carry your bag?” he said. (offer)", answers: ["He offered to carry my bag."] },
        { prompt: "It looks as if she is tired. (seem)", answers: ["She seems to be tired."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["We", "can’t", "afford", "to", "eat out."] },
        { words: ["He", "pretended", "not", "to", "see me."] },
        { words: ["I", "didn’t", "know", "what", "to say."] },
        { words: ["They", "agreed", "to", "meet", "on Friday."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I can’t decide", "what to wear tonight."],
        ["She threatened", "to call the police."],
        ["He tends", "to exaggerate."],
        ["We arranged", "to meet at the station."],
        ["They hope", "to finish by June."],
      ],
    },
  ],
})
