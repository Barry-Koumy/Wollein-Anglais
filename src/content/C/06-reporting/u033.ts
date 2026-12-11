import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 33,
  title: "Reporting statements with that-clauses",
  summary: { en: "Use reporting verbs with that-clauses, including verbs that need an object (assure, inform, remind) and that omitted in informal speech." },
  lesson: [
    {
      title: "Verbs + that-clause",
      en: "Many reporting verbs can be followed by a that-clause: admit, agree, announce, claim, complain, confirm, deny, explain, insist, mention, promise, reply, state, suggest. That is often omitted in informal English after common verbs (say, think, tell), but rarely after formal verbs (reply, state, complain).",
      examples: [
        { en: "She admitted (that) she had made a mistake." },
        { en: "He claimed that he had never seen the woman before." },
        { en: "The minister confirmed that taxes would rise." },
        { en: "He replied that he was not interested. (that not normally omitted)" },
      ],
    },
    {
      title: "Verb + object + that-clause",
      en: "Some reporting verbs need a person object before the that-clause: assure, convince, inform, notify, persuade, remind, tell, warn. Others can take to + person: admit, explain, mention, say, suggest.",
      table: [
        ["Verb + object + that", "Verb + (to + person) + that"],
        ["She reminded me that the shop closed early.", "She mentioned (to me) that the shop closed early."],
        ["He assured us that everything was fine.", "He explained (to us) that everything was fine."],
        ["They informed the staff that the office would close.", "They announced (to the staff) that the office would close."],
      ],
      examples: [
        { en: "Not: He explained me that… / She reminded that…" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a reporting verb in the correct form (admit, assure, complain, inform, remind, deny, explain, claim, warn, announce)." },
      items: [
        { prompt: "He ___ that he had broken the window.", blanks: [["admitted", "confessed"]] },
        { prompt: "The airline ___ passengers that the flight was delayed.", blanks: [["informed"]] },
        { prompt: "She ___ me that I had an appointment at four.", blanks: [["reminded"]] },
        { prompt: "They ___ to the hotel manager that the room was too noisy.", blanks: [["complained"]] },
        { prompt: "The doctor ___ us that the operation was routine.", blanks: [["assured"]] },
        { prompt: "He ___ that he had ever met her.", blanks: [["denied"]] },
        { prompt: "The teacher ___ to the class that the test had been moved.", blanks: [["explained", "announced"]] },
        { prompt: "The company ___ that its products were the best on the market.", blanks: [["claimed"]] },
        { prompt: "She ___ us that the ice was very thin.", blanks: [["warned"]] },
        { prompt: "The government ___ that elections would be held in May.", blanks: [["announced"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "She ___ us that the train would be late.", options: ["explained", "informed", "said", "announced"], answer: 1 },
        { prompt: "He ___ that he was innocent.", options: ["assured", "insisted", "told", "informed"], answer: 1 },
        { prompt: "They ___ to us that they were moving.", options: ["told", "mentioned", "informed", "reminded"], answer: 1 },
        { prompt: "I ___ him that he needed to bring his passport.", options: ["explained", "reminded", "said", "suggested"], answer: 1 },
        { prompt: "The police ___ that two men had been arrested.", options: ["told", "confirmed", "informed", "assured"], answer: 1 },
        { prompt: "Can you ___ to me why this happened?", options: ["tell", "explain", "inform", "assure"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "He explained me that the shop was closed.", answers: ["He explained to me that the shop was closed.", "He explained that the shop was closed."] },
        { prompt: "She reminded that I owed her money.", answers: ["She reminded me that I owed her money."] },
        { prompt: "They informed that the meeting was cancelled.", answers: ["They informed us that the meeting was cancelled."] },
        { prompt: "He assured that everything would be fine.", answers: ["He assured me that everything would be fine.", "He assured us that everything would be fine."] },
        { prompt: "She mentioned me that she was tired.", answers: ["She mentioned to me that she was tired."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the reporting verb in brackets." },
      items: [
        { prompt: "“Yes, I lied,” he said. (admitted)", answers: ["He admitted that he had lied.", "He admitted lying."] },
        { prompt: "“Don’t forget the meeting is at 9,” she told me. (reminded)", answers: ["She reminded me that the meeting was at 9."] },
        { prompt: "“The road is dangerous,” he told us. (warned)", answers: ["He warned us that the road was dangerous."] },
        { prompt: "“I didn’t take the money,” she said. (denied)", answers: ["She denied that she had taken the money.", "She denied taking the money."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She", "assured", "me", "that", "it was safe."] },
        { words: ["He", "admitted", "that", "he", "was wrong."] },
        { words: ["They", "informed", "us", "of", "the changes."] },
        { words: ["I", "explained", "to", "them", "what had happened."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The manager assured the customers", "that the problem would be fixed."],
        ["He complained", "that the food was cold."],
        ["She reminded me", "that it was her birthday."],
        ["The spokesperson confirmed", "that the company was closing."],
        ["He mentioned to me", "that he was thinking of leaving."],
      ],
    },
  ],
})
