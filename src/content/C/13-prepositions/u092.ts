import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 92,
  title: "Prepositions after verbs",
  summary: { en: "Learn verbs followed by particular prepositions and verbs with object + preposition: accuse of, approve of, consist of, insist on, object to, prevent from, result in/from." },
  lesson: [
    {
      title: "Verb + preposition",
      en: "Many verbs are followed by a particular preposition before an object. If a verb follows the preposition, it is in the -ing form.",
      table: [
        ["Preposition", "Verbs"],
        ["of", "approve of, consist of, dream of, think of"],
        ["on", "depend on, insist on, rely on, concentrate on, comment on"],
        ["to", "object to, refer to, respond to, adapt to, belong to"],
        ["from", "recover from, suffer from, benefit from, result from"],
        ["in", "result in, succeed in, specialise in, believe in, invest in"],
        ["with", "cope with, deal with, agree with, interfere with"],
      ],
      examples: [
        { en: "She insisted on paying." },
        { en: "I object to being treated like a child." },
        { en: "The accident resulted from a mechanical failure. / The failure resulted in an accident." },
      ],
    },
    {
      title: "Verb + object + preposition",
      en: "Some verbs take an object followed by a preposition.",
      table: [
        ["Pattern", "Example"],
        ["accuse somebody of", "They accused him of lying."],
        ["blame somebody for / blame something on", "She blamed me for the delay. / She blamed the delay on me."],
        ["prevent / stop somebody from", "The rain prevented us from going out."],
        ["congratulate somebody on", "We congratulated her on her success."],
        ["protect somebody from / against", "Sunscreen protects you from the sun."],
        ["remind somebody of / about", "You remind me of my brother."],
      ],
      examples: [
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the correct preposition." },
      items: [
        { prompt: "My parents don’t approve ___ my new boyfriend.", blanks: [["of"]] },
        { prompt: "The team consists ___ eleven players.", blanks: [["of"]] },
        { prompt: "I object ___ paying for something I didn’t order.", blanks: [["to"]] },
        { prompt: "She succeeded ___ finding a new job.", blanks: [["in"]] },
        { prompt: "The storm prevented us ___ leaving.", blanks: [["from"]] },
        { prompt: "They accused him ___ stealing the car.", blanks: [["of"]] },
        { prompt: "We congratulated her ___ passing her exams.", blanks: [["on"]] },
        { prompt: "The flood resulted ___ heavy damage.", blanks: [["in"]] },
        { prompt: "He blamed the accident ___ the weather.", blanks: [["on"]] },
        { prompt: "It’s hard to cope ___ so much stress.", blanks: [["with"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "He insisted ___ paying for the meal.", options: ["to", "on", "in", "for"], answer: 1 },
        { prompt: "She suffers ___ terrible headaches.", options: ["of", "from", "with", "by"], answer: 1 },
        { prompt: "Success depends ___ hard work.", options: ["of", "on", "from", "in"], answer: 1 },
        { prompt: "The police accused her ___ fraud.", options: ["for", "of", "with", "about"], answer: 1 },
        { prompt: "The disease resulted ___ poor hygiene.", options: ["in", "from", "to", "on"], answer: 1 },
        { prompt: "I can’t concentrate ___ my work.", options: ["in", "on", "at", "to"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "He insisted to pay the bill.", answers: ["He insisted on paying the bill."] },
        { prompt: "The rain prevented us to go out.", answers: ["The rain prevented us from going out."] },
        { prompt: "I object to be treated like this.", answers: ["I object to being treated like this."] },
        { prompt: "She blamed me of the mistake.", answers: ["She blamed me for the mistake.", "She blamed the mistake on me."] },
        { prompt: "The book consists in ten chapters.", answers: ["The book consists of ten chapters."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the verb in brackets." },
      items: [
        { prompt: "“You stole the money!” they said to him. (accused)", answers: ["They accused him of stealing the money."] },
        { prompt: "The fog stopped the plane from landing. (prevented)", answers: ["The fog prevented the plane from landing."] },
        { prompt: "“Well done on your new job!” I said to her. (congratulated)", answers: ["I congratulated her on her new job."] },
        { prompt: "The fire was caused by a cigarette. (resulted from)", answers: ["The fire resulted from a cigarette."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She", "insisted", "on", "paying", "the bill."] },
        { words: ["The", "course", "consists", "of", "six modules."] },
        { words: ["They", "accused", "him", "of", "cheating."] },
        { words: ["Nothing", "can", "prevent", "us", "from winning."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Children benefit", "from regular exercise."],
        ["The meeting resulted", "in a new agreement."],
        ["I strongly object", "to being called a liar."],
        ["She specialises", "in children’s literature."],
        ["He has never recovered", "from the shock."],
      ],
    },
  ],
})
