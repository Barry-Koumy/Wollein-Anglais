import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 30,
  title: "Verb + -ing or infinitive (1)",
  summary: { en: "Choose between verb + -ing and verb + to-infinitive, including verbs that take both with little change in meaning." },
  lesson: [
    {
      title: "Verb + -ing or to-infinitive",
      en: "Some verbs are followed by -ing (admit, avoid, consider, deny, enjoy, finish, imagine, involve, mind, miss, postpone, risk, suggest). Others are followed by a to-infinitive (afford, agree, arrange, decide, expect, fail, hope, manage, offer, plan, promise, refuse, seem, tend, threaten).",
      table: [
        ["Verb + -ing", "Verb + to-infinitive"],
        ["She avoided answering the question.", "She refused to answer the question."],
        ["I’m considering moving abroad.", "I’ve decided to move abroad."],
        ["Do you mind waiting?", "They agreed to wait."],
      ],
      examples: [
        { en: "Some verbs take object + to-infinitive: advise, allow, encourage, force, invite, persuade, remind, teach, tell, warn. She persuaded me to come." },
        { en: "Advise, allow, encourage, permit, recommend take -ing without an object: They don’t allow smoking. / They don’t allow us to smoke." },
      ],
    },
    {
      title: "Verbs with both patterns and little difference",
      en: "Begin, start, continue, intend, bother can be followed by -ing or to-infinitive with little difference in meaning. Like, love, hate, prefer usually take both; the -ing form often emphasises enjoyment, and would like/love/hate/prefer always take to-infinitive.",
      examples: [
        { en: "It started raining / to rain." },
        { en: "I hate getting up early. / I hate to get up early." },
        { en: "I’d love to come to your party. (not I’d love coming)" },
        { en: "We avoid two -ing forms together: It was starting to rain. (not starting raining)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the -ing form or to-infinitive of the verb in brackets." },
      items: [
        { prompt: "I can’t afford ___ (buy) a new car.", blanks: [["to buy"]] },
        { prompt: "Would you mind ___ (open) the window?", blanks: [["opening"]] },
        { prompt: "She denied ___ (take) the money.", blanks: [["taking", "having taken"]] },
        { prompt: "They’ve agreed ___ (lend) us their van.", blanks: [["to lend"]] },
        { prompt: "I’m considering ___ (apply) for that job.", blanks: [["applying"]] },
        { prompt: "He refused ___ (help) us.", blanks: [["to help"]] },
        { prompt: "Have you finished ___ (read) that book?", blanks: [["reading"]] },
        { prompt: "The doctor advised me ___ (rest) for a week.", blanks: [["to rest"]] },
        { prompt: "I’d love ___ (visit) Japan one day.", blanks: [["to visit"]] },
        { prompt: "She suggested ___ (go) to the cinema.", blanks: [["going"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "He managed ___ the door.", options: ["opening", "to open", "open", "opened"], answer: 1 },
        { prompt: "I really enjoy ___ in the sea.", options: ["to swim", "swimming", "swim", "swum"], answer: 1 },
        { prompt: "They threatened ___ the police.", options: ["calling", "to call", "call", "called"], answer: 1 },
        { prompt: "I don’t mind ___ the washing-up.", options: ["to do", "doing", "do", "done"], answer: 1 },
        { prompt: "She persuaded me ___ the course.", options: ["taking", "to take", "take", "that I take"], answer: 1 },
        { prompt: "The museum doesn’t allow ___ photos.", options: ["to take", "taking", "take", "us take"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I enjoy to read in bed.", answers: ["I enjoy reading in bed."] },
        { prompt: "She decided studying law.", answers: ["She decided to study law."] },
        { prompt: "They suggested us to wait.", answers: ["They suggested that we wait.", "They suggested waiting.", "They suggested that we should wait."] },
        { prompt: "I’d love going to the concert with you.", answers: ["I’d love to go to the concert with you."] },
        { prompt: "It was beginning getting dark.", answers: ["It was beginning to get dark."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the verb in brackets." },
      items: [
        { prompt: "“I didn’t break the vase,” he said. (deny)", answers: ["He denied breaking the vase.", "He denied having broken the vase."] },
        { prompt: "“Let’s take a taxi,” she said. (suggest)", answers: ["She suggested taking a taxi."] },
        { prompt: "“I’ll help you,” he said. (offer)", answers: ["He offered to help me.", "He offered to help."] },
        { prompt: "“You should see a doctor,” she told me. (advise)", answers: ["She advised me to see a doctor."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "can’t", "imagine", "living", "without music."] },
        { words: ["She", "promised", "to", "call", "me."] },
        { words: ["They", "avoided", "talking", "about", "it."] },
        { words: ["He", "encouraged", "me", "to", "apply."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["We’re planning", "to spend the summer in Italy."],
        ["I’ll never forgive him for", "lying to me."],
        ["She risked", "losing her job."],
        ["My parents taught me", "to be honest."],
        ["Would you mind", "closing the door?"],
      ],
    },
  ],
})
