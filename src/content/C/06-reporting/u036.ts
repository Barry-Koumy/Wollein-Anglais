import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 36,
  title: "Reporting offers, suggestions, orders and intentions",
  summary: { en: "Report offers, suggestions, orders, requests and intentions with verb + to-infinitive, verb + object + to-infinitive, verb + -ing, and suggest/recommend + that." },
  lesson: [
    {
      title: "Verb (+ object) + to-infinitive",
      en: "To report orders, requests, advice and warnings, we often use verb + object + to-infinitive (tell, ask, order, advise, urge, warn, invite, encourage, remind). For offers, promises, threats and refusals we use verb + to-infinitive (offer, promise, threaten, refuse, agree).",
      table: [
        ["Direct", "Reported"],
        ["“Please sit down.”", "She asked me to sit down."],
        ["“Don’t touch it!”", "He told us not to touch it."],
        ["“I’ll carry your bag.”", "He offered to carry my bag."],
        ["“I won’t pay!”", "She refused to pay."],
      ],
      examples: [
        { en: "Ask can also take to-infinitive without an object: She asked to see the manager." },
      ],
    },
    {
      title: "Suggest, recommend, propose, insist",
      en: "Suggest, recommend, propose and insist are not followed by object + to-infinitive. Use -ing or a that-clause (often with should or a present-subjunctive base form).",
      table: [
        ["Direct", "Reported"],
        ["“Let’s take a taxi.”", "She suggested taking a taxi."],
        ["“You should see a doctor.”", "He suggested (that) I (should) see a doctor."],
        ["“You must stay for dinner!”", "They insisted on my staying / that I stay for dinner."],
      ],
      examples: [
        { en: "Not: He suggested me to see a doctor." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete the reported sentences." },
      items: [
        { prompt: "“Please help me.” → She asked me ___ her.", blanks: [["to help"]] },
        { prompt: "“Don’t be late.” → He told us ___ late.", blanks: [["not to be"]] },
        { prompt: "“I’ll lend you my bike.” → He offered ___ me his bike.", blanks: [["to lend"]] },
        { prompt: "“Let’s go to the beach.” → She suggested ___ to the beach.", blanks: [["going"]] },
        { prompt: "“I won’t do it.” → He refused ___ it.", blanks: [["to do"]] },
        { prompt: "“You should read this book.” → She recommended ___ the book.", blanks: [["reading"]] },
        { prompt: "“I’ll call the police!” → The man threatened ___ the police.", blanks: [["to call"]] },
        { prompt: "“You must try the fish.” → He insisted that I ___ the fish.", blanks: [["try", "should try"]] },
        { prompt: "“Remember to lock the door.” → She reminded me ___ the door.", blanks: [["to lock"]] },
        { prompt: "“Please come to my party.” → He invited me ___ to his party.", blanks: [["to come"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "She suggested ___ the train.", options: ["us to take", "taking", "to take", "take it"], answer: 1 },
        { prompt: "He advised me ___ the contract carefully.", options: ["reading", "to read", "read", "that read"], answer: 1 },
        { prompt: "They offered ___ us at the station.", options: ["meeting", "to meet", "us to meet", "meet"], answer: 1 },
        { prompt: "The doctor recommended that he ___ more exercise.", options: ["to take", "take", "taking", "takes to"], answer: 1 },
        { prompt: "She warned us ___ swim in the river.", options: ["to not", "not to", "don’t", "no to"], answer: 1 },
        { prompt: "He insisted ___ for the meal.", options: ["to pay", "on paying", "paying", "that paying"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "He suggested me to apply for the job.", answers: ["He suggested that I apply for the job.", "He suggested that I should apply for the job.", "He suggested applying for the job."] },
        { prompt: "She told me don’t worry.", answers: ["She told me not to worry."] },
        { prompt: "They offered helping us.", answers: ["They offered to help us."] },
        { prompt: "He recommended me to visit the museum.", answers: ["He recommended that I visit the museum.", "He recommended visiting the museum.", "He recommended that I should visit the museum."] },
        { prompt: "She refused paying the bill.", answers: ["She refused to pay the bill."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Report the sentences using the verb in brackets." },
      items: [
        { prompt: "“Shall I carry your suitcase?” he said. (offered)", answers: ["He offered to carry my suitcase."] },
        { prompt: "“Why don’t we eat out tonight?” she said. (suggested)", answers: ["She suggested eating out tonight.", "She suggested eating out that night.", "She suggested that we eat out."] },
        { prompt: "“Don’t go out alone at night,” he said to me. (warned)", answers: ["He warned me not to go out alone at night."] },
        { prompt: "“I’ll definitely be there,” she said. (promised)", answers: ["She promised to be there.", "She promised that she would be there."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She", "told", "me", "not", "to worry."] },
        { words: ["He", "suggested", "going", "for", "a walk."] },
        { words: ["They", "invited", "us", "to", "dinner."] },
        { words: ["She", "refused", "to", "answer", "the question."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The guide warned us", "not to feed the animals."],
        ["My friend suggested", "trying the new café."],
        ["He promised", "to pay me back on Friday."],
        ["The manager insisted", "that everyone attend the meeting."],
        ["She encouraged me", "to enter the competition."],
      ],
    },
  ],
})
