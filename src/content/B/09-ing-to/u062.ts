import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 62,
  title: "Verb + preposition + -ing",
  summary: { en: "Many verbs are followed by a preposition + -ing: succeed in, insist on, think of, apologise for, accuse… of, prevent… from." },
  lesson: [
    {
      title: "Verb + preposition + -ing",
      en: "When a verb is followed by a preposition and then another verb, the second verb is in the -ing form.",
      table: [
        ["Verb + preposition", "Example"],
        ["succeed in", "She succeeded in finding a job."],
        ["insist on", "He insisted on paying."],
        ["think of / about", "I’m thinking of changing my car."],
        ["apologise for", "I apologised for being late."],
        ["look forward to", "I’m looking forward to meeting you."],
        ["feel like", "I don’t feel like going out."],
      ],
      examples: [
        { en: "They talked about moving abroad." },
      ],
    },
    {
      title: "Verb + object + preposition + -ing",
      en: "Some verbs have an object before the preposition: accuse somebody of, congratulate somebody on, prevent/stop somebody from, thank somebody for, suspect somebody of, blame somebody for, warn somebody against.",
      examples: [
        { en: "They accused him of lying." },
        { en: "I congratulated her on winning the prize." },
        { en: "The rain prevented us from playing." },
        { en: "Thank you for helping me." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the correct preposition and the -ing form of the verb in brackets." },
      items: [
        { prompt: "He insisted ___ ___ (drive) me home.", blanks: [["on"], ["driving"]] },
        { prompt: "She succeeded ___ ___ (pass) her driving test.", blanks: [["in"], ["passing"]] },
        { prompt: "I apologised ___ ___ (forget) her birthday.", blanks: [["for"], ["forgetting"]] },
        { prompt: "We’re thinking ___ ___ (buy) a house.", blanks: [["of", "about"], ["buying"]] },
        { prompt: "The police accused him ___ ___ (steal) a car.", blanks: [["of"], ["stealing"]] },
        { prompt: "They congratulated me ___ ___ (get) the job.", blanks: [["on"], ["getting"]] },
        { prompt: "The noise prevented me ___ ___ (sleep).", blanks: [["from"], ["sleeping"]] },
        { prompt: "I don’t feel ___ ___ (cook) tonight.", blanks: [["like"], ["cooking"]] },
        { prompt: "Thank you ___ ___ (come).", blanks: [["for"], ["coming"]] },
        { prompt: "She blamed me ___ ___ (lose) the keys.", blanks: [["for"], ["losing"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "He apologised ___ the mistake.", options: ["about", "for", "of", "on"], answer: 1 },
        { prompt: "I don’t feel like ___ out tonight.", options: ["go", "going", "to go", "went"], answer: 1 },
        { prompt: "She was accused ___ lying.", options: ["for", "of", "about", "from"], answer: 1 },
        { prompt: "Nothing will stop me ___ trying.", options: ["of", "from", "for", "to"], answer: 1 },
        { prompt: "We congratulated them ___ their wedding.", options: ["for", "on", "of", "about"], answer: 1 },
        { prompt: "They succeeded ___ the mountain.", options: ["to climb", "in climbing", "climbing", "on climbing"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "She insisted to pay for the meal.", answers: ["She insisted on paying for the meal."] },
        { prompt: "He was accused for cheating.", answers: ["He was accused of cheating."] },
        { prompt: "I’m thinking to change jobs.", answers: ["I’m thinking of changing jobs.", "I’m thinking about changing jobs."] },
        { prompt: "They prevented us to enter.", answers: ["They prevented us from entering."] },
        { prompt: "I apologise for be late.", answers: ["I apologise for being late.", "I apologize for being late."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the verb in brackets." },
      items: [
        { prompt: "“Sorry I shouted,” he said. (apologise)", answers: ["He apologised for shouting.", "He apologized for shouting."] },
        { prompt: "“You broke the vase!” she said to me. (accuse)", answers: ["She accused me of breaking the vase."] },
        { prompt: "“Well done for passing your exam!” I said to Ann. (congratulate)", answers: ["I congratulated Ann on passing her exam."] },
        { prompt: "“I really must pay,” said Tom. (insist)", answers: ["Tom insisted on paying."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "don’t", "feel", "like", "working."] },
        { words: ["She", "thanked", "me", "for", "helping her."] },
        { words: ["He", "is", "thinking", "about", "leaving."] },
        { words: ["The fog", "prevented", "the plane", "from", "landing."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["She was arrested", "for driving too fast."],
        ["He was warned", "against swimming there."],
        ["They talked", "about opening a café."],
        ["I’m looking forward", "to seeing you soon."],
        ["We succeeded", "in finding a solution."],
      ],
    },
  ],
})
