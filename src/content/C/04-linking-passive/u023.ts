import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 23,
  title: "Forming passives (2): passive -ing forms and infinitives",
  summary: { en: "Use passive -ing forms (being + past participle) and passive infinitives (to be done, to have been done)." },
  lesson: [
    {
      title: "Passive -ing forms",
      en: "After verbs, prepositions and as subjects, we use being + past participle for a passive -ing form. Having been + past participle is the perfect passive -ing form.",
      examples: [
        { en: "I hate being told what to do." },
        { en: "She was upset about not being invited." },
        { en: "Being chosen for the team was a great honour." },
        { en: "Having been warned about the weather, we took warm clothes." },
        { en: "Verbs often followed by being + participle: avoid, deny, enjoy, hate, like, mind, remember, risk." },
      ],
    },
    {
      title: "Passive infinitives",
      en: "After verbs, adjectives and nouns, we use to be + past participle. To have been + past participle refers to the past.",
      table: [
        ["Active infinitive", "Passive infinitive"],
        ["I want to tell you something.", "I want to be told the truth."],
        ["She expects to win.", "She expects to be chosen."],
        ["He appears to have stolen it.", "It appears to have been stolen."],
      ],
      examples: [
        { en: "The windows need to be cleaned. / The windows need cleaning. (need + -ing has a passive meaning)" },
        { en: "There’s a lot of work to be done." },
        { en: "He is said to have been seen in Paris." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a passive -ing form or passive infinitive of the verb in brackets." },
      items: [
        { prompt: "I don’t like ___ (laugh at).", blanks: [["being laughed at"]] },
        { prompt: "She hopes ___ (promote) next year.", blanks: [["to be promoted"]] },
        { prompt: "He denied ___ (involve) in the crime.", blanks: [["being involved", "having been involved"]] },
        { prompt: "The car needs ___ (wash).", blanks: [["to be washed", "washing"]] },
        { prompt: "There are still three rooms ___ (paint).", blanks: [["to be painted"]] },
        { prompt: "I remember ___ (take) to the zoo as a child.", blanks: [["being taken"]] },
        { prompt: "The painting is believed ___ (steal) in 1990.", blanks: [["to have been stolen"]] },
        { prompt: "___ (give) the job was the best day of my life.", blanks: [["Being given"]] },
        { prompt: "She was angry about ___ (not / invite).", blanks: [["not being invited"]] },
        { prompt: "The house seems ___ (abandon) years ago.", blanks: [["to have been abandoned"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I can’t stand ___ while I’m working.", options: ["interrupting", "being interrupted", "to interrupt", "interrupted"], answer: 1 },
        { prompt: "The building is expected ___ next year.", options: ["completing", "to be completed", "to complete", "being complete"], answer: 1 },
        { prompt: "He hates ___ what to do.", options: ["telling", "being told", "to tell", "told"], answer: 1 },
        { prompt: "The letter appears ___ by mistake.", options: ["to send", "to have been sent", "being sent", "to have sent"], answer: 1 },
        { prompt: "These documents need ___ by Friday.", options: ["sign", "to be signed", "to sign", "being signing"], answer: 1 },
        { prompt: "She avoided ___ by the press.", options: ["photographing", "being photographed", "to be photographed", "photographed"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I don’t like to being criticised.", answers: ["I don’t like being criticised.", "I don’t like to be criticised."] },
        { prompt: "The report is expected to publish tomorrow.", answers: ["The report is expected to be published tomorrow."] },
        { prompt: "He denied to be involved.", answers: ["He denied being involved.", "He denied having been involved."] },
        { prompt: "The vase seems to have broken by the cat.", answers: ["The vase seems to have been broken by the cat."] },
        { prompt: "After been arrested, he was taken to the station.", answers: ["After being arrested, he was taken to the station.", "After having been arrested, he was taken to the station."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using a passive -ing form or infinitive." },
      items: [
        { prompt: "I don’t want people to disturb me. (I don’t want to be…)", answers: ["I don’t want to be disturbed."] },
        { prompt: "She remembers that her grandmother took her to the beach. (She remembers being…)", answers: ["She remembers being taken to the beach by her grandmother."] },
        { prompt: "People say the castle was built in 1200. (The castle is said…)", answers: ["The castle is said to have been built in 1200."] },
        { prompt: "Someone must clean these windows. (These windows need…)", answers: ["These windows need to be cleaned.", "These windows need cleaning."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "hate", "being", "kept", "waiting."] },
        { words: ["The", "work", "has", "to", "be done today."] },
        { words: ["He", "seems", "to", "have", "been forgotten."] },
        { words: ["She", "enjoys", "being", "looked", "after."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Nobody likes being", "made a fool of."],
        ["The thief is thought", "to have been caught."],
        ["There are still some questions", "to be answered."],
        ["Having been told the news,", "she sat down in shock."],
        ["The garden needs", "to be watered every evening."],
      ],
    },
  ],
})
