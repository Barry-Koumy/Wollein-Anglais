import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 39,
  title: "Should in that-clauses; the present subjunctive",
  summary: { en: "Use should + infinitive or the present subjunctive (base form) in that-clauses after verbs, nouns and adjectives of necessity, advice and importance." },
  lesson: [
    {
      title: "Should in that-clauses",
      en: "After verbs like advise, insist, propose, recommend, request, suggest, demand, and adjectives like essential, important, vital, necessary, crucial, we can use should + infinitive in the that-clause.",
      examples: [
        { en: "They recommended that the building should be closed." },
        { en: "It is essential that everyone should attend." },
        { en: "I insist that he should apologise." },
      ],
    },
    {
      title: "The present subjunctive",
      en: "In formal English, especially American English, we can use the present subjunctive instead: the base form of the verb for all persons, with no -s and no do in negatives.",
      table: [
        ["should + infinitive", "Present subjunctive"],
        ["It’s vital that he should be informed.", "It’s vital that he be informed."],
        ["They suggested that she should take a break.", "They suggested that she take a break."],
        ["I propose that the meeting should not be held.", "I propose that the meeting not be held."],
      ],
      examples: [
        { en: "We also use should after adjectives of feeling and judgement: It’s strange that she should say that. / I’m surprised that he should feel that way." },
        { en: "Fixed expressions with the subjunctive: God save the King. / Be that as it may… / Long live…" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with should + verb or the present subjunctive of the verb in brackets." },
      items: [
        { prompt: "The doctor recommended that he ___ (stop) smoking.", blanks: [["stop", "should stop"]] },
        { prompt: "It is essential that every student ___ (have) a copy.", blanks: [["have", "should have"]] },
        { prompt: "They demanded that the manager ___ (resign).", blanks: [["resign", "should resign"]] },
        { prompt: "I suggest that she ___ (not / drive) in this weather.", blanks: [["not drive", "should not drive", "shouldn’t drive"]] },
        { prompt: "It’s vital that the patient ___ (be) kept warm.", blanks: [["be", "should be"]] },
        { prompt: "The committee proposed that the rules ___ (change).", blanks: [["be changed", "should be changed"]] },
        { prompt: "It is important that he ___ (arrive) on time.", blanks: [["arrive", "should arrive"]] },
        { prompt: "She insisted that I ___ (stay) for lunch.", blanks: [["stay", "should stay"]] },
        { prompt: "It’s odd that she ___ (say) such a thing.", blanks: [["should say", "said"]] },
        { prompt: "We request that all phones ___ (switch off).", blanks: [["be switched off", "should be switched off"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "It is crucial that she ___ the truth.", options: ["tells it", "be told", "is telling", "tells to"], answer: 1 },
        { prompt: "The judge ordered that the prisoner ___ released.", options: ["is being", "be", "was be", "to be"], answer: 1 },
        { prompt: "I recommend that he ___ a lawyer.", options: ["sees to", "see", "seeing", "to see"], answer: 1 },
        { prompt: "They insisted that we ___ late.", options: ["don’t be", "not be", "not to be", "weren’t being"], answer: 1 },
        { prompt: "It’s essential that the meeting ___ cancelled.", options: ["not is", "not be", "doesn’t be", "isn’t to"], answer: 1 },
        { prompt: "She suggested that I ___ for the job.", options: ["to apply", "apply", "applying", "applies to"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I suggest that he applies for the job. (formal subjunctive)", answers: ["I suggest that he apply for the job.", "I suggest that he should apply for the job."] },
        { prompt: "It’s important that she doesn’t be late.", answers: ["It’s important that she not be late.", "It’s important that she shouldn’t be late.", "It’s important that she isn’t late."] },
        { prompt: "They demanded that he to leave.", answers: ["They demanded that he leave.", "They demanded that he should leave."] },
        { prompt: "The doctor recommended him to rest. (use a that-clause)", answers: ["The doctor recommended that he rest.", "The doctor recommended that he should rest."] },
        { prompt: "It is vital that everyone is be informed.", answers: ["It is vital that everyone be informed.", "It is vital that everyone should be informed."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using a that-clause with the present subjunctive." },
      items: [
        { prompt: "“You should take a holiday,” the doctor said to her. (recommended)", answers: ["The doctor recommended that she take a holiday."] },
        { prompt: "Everyone must wear a helmet. It’s essential. (It is essential that…)", answers: ["It is essential that everyone wear a helmet."] },
        { prompt: "“Leave immediately!” they said to him. (demanded)", answers: ["They demanded that he leave immediately."] },
        { prompt: "“The report should be finished by Monday,” the boss said. (insisted)", answers: ["The boss insisted that the report be finished by Monday."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["It’s", "vital", "that", "she", "be told."] },
        { words: ["I", "suggest", "that", "he", "rest."] },
        { words: ["They", "insisted", "that", "we", "stay."] },
        { words: ["It’s", "strange", "that", "he", "should say that."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The union demanded that", "wages be increased."],
        ["It is essential that", "all passengers wear seat belts."],
        ["I propose that", "we take a short break."],
        ["It’s surprising that", "she should feel so upset."],
        ["The teacher insisted that", "everyone hand in their work."],
      ],
    },
  ],
})
