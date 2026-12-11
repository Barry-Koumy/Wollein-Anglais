import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 32,
  title: "Must, mustn’t and needn’t",
  summary: { en: "Distinguish must, mustn’t and needn’t / don’t need to, and use needn’t have done for unnecessary past actions." },
  lesson: [
    {
      title: "Must, mustn’t, needn’t",
      en: "Must = it is necessary. Mustn’t = it is necessary NOT to do it (it is forbidden). Needn’t / don’t need to = it is not necessary, but you can if you want.",
      table: [
        ["Modal", "Meaning", "Example"],
        ["must", "necessary", "You must be on time."],
        ["mustn’t", "necessary not to", "You mustn’t be late."],
        ["needn’t / don’t need to", "not necessary", "You needn’t come early. / You don’t need to come early."],
      ],
      examples: [
        { en: "We needn’t hurry. We have plenty of time." },
        { en: "You mustn’t forget your passport." },
      ],
    },
    {
      title: "Needn’t have done and didn’t need to",
      en: "Needn’t have + past participle = somebody did something that was not necessary. Didn’t need to usually means it was not necessary (and often we didn’t do it).",
      examples: [
        { en: "I needn’t have cooked so much food. Nobody was hungry. (I cooked it, but it was unnecessary.)" },
        { en: "I didn’t need to go to the bank, so I stayed at home. (unnecessary, not done)" },
        { en: "You needn’t have bought me a present, but thank you!" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with must, mustn’t, needn’t or don’t need to." },
      items: [
        { prompt: "You ___ shout. I can hear you perfectly.", blanks: [["needn’t", "don’t need to", "need not", "needn't"]] },
        { prompt: "You ___ cross the road here. It’s dangerous.", blanks: [["mustn’t", "must not", "mustn't"]] },
        { prompt: "I ___ remember to send that email today.", blanks: [["must"]] },
        { prompt: "We ___ take an umbrella. It isn’t going to rain.", blanks: [["needn’t", "don’t need to", "need not", "needn't"]] },
        { prompt: "Visitors ___ feed the animals.", blanks: [["mustn’t", "must not", "mustn't"]] },
        { prompt: "You ___ pay now. You can pay later.", blanks: [["needn’t", "don’t need to", "need not", "needn't"]] },
        { prompt: "Students ___ use phones during the exam.", blanks: [["mustn’t", "must not", "mustn't"]] },
        { prompt: "She ___ work tomorrow. It’s a holiday.", blanks: [["doesn’t need to", "needn’t", "does not need to", "doesn't need to"]] },
        { prompt: "You ___ wear a seat belt. It’s the law.", blanks: [["must"]] },
        { prompt: "We ___ make a noise. The baby is sleeping.", blanks: [["mustn’t", "must not", "mustn't"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I ___ taken a taxi. The station was very close.", options: ["mustn’t have", "needn’t have", "needn’t", "mustn’t"], answer: 1 },
        { prompt: "We ___ queue because we had tickets already.", options: ["mustn’t", "didn’t need to", "needn’t", "mustn’t have"], answer: 1 },
        { prompt: "You ___ tell her. She already knows.", options: ["mustn’t", "needn’t", "must", "needn’t to"], answer: 1 },
        { prompt: "You ___ take photos inside the museum. It’s forbidden.", options: ["needn’t", "mustn’t", "don’t need", "don’t have"], answer: 1 },
        { prompt: "I ___ studied so hard. The test was easy.", options: ["mustn’t have", "needn’t have", "must have", "didn’t need"], answer: 1 },
        { prompt: "You ___ wash those. They’re clean.", options: ["mustn’t", "don’t need to", "needn’t to", "must"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "You needn’t to come if you’re busy.", answers: ["You needn’t come if you’re busy.", "You don’t need to come if you’re busy."] },
        { prompt: "I needn’t have buy so much bread.", answers: ["I needn’t have bought so much bread."] },
        { prompt: "You mustn’t to smoke here.", answers: ["You mustn’t smoke here.", "You must not smoke here."] },
        { prompt: "She doesn’t need wear a uniform.", answers: ["She doesn’t need to wear a uniform.", "She does not need to wear a uniform."] },
        { prompt: "We needn’t worried. Everything was fine.", answers: ["We needn’t have worried. Everything was fine."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using needn’t have + past participle." },
      items: [
        { prompt: "I took a coat, but it wasn’t necessary.", answers: ["I needn’t have taken a coat."] },
        { prompt: "She hurried, but it wasn’t necessary.", answers: ["She needn’t have hurried."] },
        { prompt: "We booked a table, but the restaurant was empty.", answers: ["We needn’t have booked a table."] },
        { prompt: "They worried, but there was no problem.", answers: ["They needn’t have worried."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["You", "needn’t", "have", "waited", "for me."] },
        { words: ["We", "mustn’t", "be", "late", "again."] },
        { words: ["You", "don’t", "need", "to", "bring anything."] },
        { words: ["I", "didn’t", "need", "to", "show my passport."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["You mustn’t drink this water.", "It isn’t safe."],
        ["You needn’t bring food.", "There will be plenty."],
        ["I needn’t have cleaned the car.", "It rained the next day."],
        ["You must wear a helmet", "when you ride a motorbike."],
        ["We didn’t need to buy tickets,", "so we went straight in."],
      ],
    },
  ],
})
