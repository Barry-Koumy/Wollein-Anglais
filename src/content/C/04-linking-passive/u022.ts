import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 22,
  title: "Forming passives (1): tenses, modals and multi-word verbs",
  summary: { en: "Form passives in all tenses and with modals, and form passives of phrasal and prepositional verbs." },
  lesson: [
    {
      title: "Passive forms in all tenses",
      en: "The passive is formed with the appropriate form of be + past participle. Continuous passives use being.",
      table: [
        ["Tense", "Passive"],
        ["present simple / continuous", "is made / is being made"],
        ["past simple / continuous", "was made / was being made"],
        ["present perfect / past perfect", "has been made / had been made"],
        ["future / modal", "will be made / should be made"],
        ["modal perfect", "must have been made / could have been made"],
      ],
      examples: [
        { en: "The bridge is being repaired. (now)" },
        { en: "The results will have been published by then." },
        { en: "The window must have been left open." },
      ],
    },
    {
      title: "Multi-word verbs in the passive",
      en: "With phrasal verbs and prepositional verbs, the particle or preposition stays after the verb in the passive.",
      examples: [
        { en: "The meeting has been put off until next week." },
        { en: "The children are well looked after." },
        { en: "This problem needs to be dealt with immediately." },
        { en: "He was laughed at by the other kids." },
        { en: "Note: only verbs with an object (transitive) can be made passive: The accident happened. (not was happened)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the passive form of the verb in brackets." },
      items: [
        { prompt: "The new hospital ___ (build) at the moment.", blanks: [["is being built"]] },
        { prompt: "The letter ___ (send) yesterday.", blanks: [["was sent"]] },
        { prompt: "Thousands of trees ___ (plant) since 2010.", blanks: [["have been planted"]] },
        { prompt: "The work ___ (finish) by tomorrow.", blanks: [["will be finished", "will have been finished"]] },
        { prompt: "The car ___ (should / service) every year.", blanks: [["should be serviced"]] },
        { prompt: "The match ___ (call off) because of the rain.", blanks: [["was called off", "has been called off"]] },
        { prompt: "When I got there, the room ___ (still / clean).", blanks: [["was still being cleaned"]] },
        { prompt: "The documents must ___ (steal) during the night.", blanks: [["have been stolen"]] },
        { prompt: "Small children need to ___ (look after) all the time.", blanks: [["be looked after"]] },
        { prompt: "By 6 p.m. all the tickets ___ (sell).", blanks: [["had been sold"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct passive form." },
      items: [
        { prompt: "The road ___ for two weeks now.", options: ["is closed since", "has been closed", "was being closed", "had been closing"], answer: 1 },
        { prompt: "The suspect ___ by police at the moment.", options: ["is questioned", "is being questioned", "has questioning", "is questioning"], answer: 1 },
        { prompt: "The problem should ___ immediately.", options: ["be dealt", "be dealt with", "dealt with", "being dealt"], answer: 1 },
        { prompt: "The accident ___ at 6 p.m.", options: ["was happened", "happened", "has been happened", "was happening by"], answer: 1 },
        { prompt: "The report might ___ already.", options: ["be finished", "have been finished", "been finished", "have finished being"], answer: 1 },
        { prompt: "The concert ___ until next month.", options: ["has put off", "has been put off", "has been put", "is putting off"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "The house is building at the moment.", answers: ["The house is being built at the moment."] },
        { prompt: "The problem was dealt yesterday.", answers: ["The problem was dealt with yesterday."] },
        { prompt: "The accident was happened last night.", answers: ["The accident happened last night."] },
        { prompt: "The letter should have be sent yesterday.", answers: ["The letter should have been sent yesterday."] },
        { prompt: "The children were looked by their grandmother.", answers: ["The children were looked after by their grandmother."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite in the passive, without mentioning the agent." },
      items: [
        { prompt: "They are repairing my car.", answers: ["My car is being repaired."] },
        { prompt: "Someone has stolen my wallet.", answers: ["My wallet has been stolen."] },
        { prompt: "They will have finished the bridge by May.", answers: ["The bridge will have been finished by May."] },
        { prompt: "They put off the meeting.", answers: ["The meeting was put off."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["The", "house", "is", "being", "painted."] },
        { words: ["The", "issue", "must", "be", "dealt with."] },
        { words: ["The", "letter", "should", "have", "been sent."] },
        { words: ["He", "was", "looked", "up", "to by everyone."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The patients are being", "seen by a specialist."],
        ["The keys must have been", "left in the car."],
        ["The old factory will be", "turned into flats."],
        ["The plan was turned", "down by the committee."],
        ["By the time we arrived, the food had been", "eaten."],
      ],
    },
  ],
})
