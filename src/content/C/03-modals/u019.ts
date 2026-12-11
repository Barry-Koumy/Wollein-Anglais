import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 19,
  title: "Needn’t, don’t need to and don’t have to",
  summary: { en: "Distinguish needn’t, don’t need to and don’t have to, and know the difference between didn’t need to and needn’t have." },
  lesson: [
    {
      title: "Absence of obligation",
      en: "Needn’t, don’t need to and don’t have to all mean that something isn’t necessary. Needn’t is often used when the speaker gives permission not to do something; don’t have to is more common for general or external situations.",
      examples: [
        { en: "You needn’t come tomorrow. I can manage. (the speaker decides)" },
        { en: "You don’t have to be a member to use the pool. (a rule)" },
        { en: "You don’t need to bring anything." },
        { en: "Need as a modal (needn’t) is mainly used in negatives and in questions in formal style: Need I say more?" },
      ],
    },
    {
      title: "Didn’t need to vs needn’t have",
      en: "Didn’t need to = it wasn’t necessary, so we probably didn’t do it (or we don’t know). Needn’t have + past participle = we did something, but it was unnecessary.",
      table: [
        ["didn’t need to", "needn’t have"],
        ["I didn’t need to take a taxi — Tom gave me a lift.", "I needn’t have taken a taxi. The station was only five minutes away. (I did take one.)"],
        ["We didn’t need to buy food.", "We needn’t have bought so much food. Half of it was wasted."],
      ],
      examples: [
        { en: "Didn’t need to + infinitive can also be used when the action happened: I didn’t need to go, but I went anyway." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with needn’t, don’t need to, didn’t need to or needn’t have." },
      items: [
        { prompt: "You ___ hurry. We have lots of time.", blanks: [["needn’t", "don’t need to", "don’t have to"]] },
        { prompt: "I ___ worried. The exam was really easy.", blanks: [["needn’t have"]] },
        { prompt: "We ___ buy tickets because a friend gave us some.", blanks: [["didn’t need to"]] },
        { prompt: "You ___ wear a suit to the interview. Smart casual is fine.", blanks: [["don’t need to", "needn’t", "don’t have to"]] },
        { prompt: "I ___ cooked so much. Nobody was hungry.", blanks: [["needn’t have"]] },
        { prompt: "She ___ go to work yesterday because it was a holiday.", blanks: [["didn’t need to", "didn’t have to"]] },
        { prompt: "You ___ come if you don’t want to.", blanks: [["needn’t", "don’t need to", "don’t have to"]] },
        { prompt: "I ___ brought my umbrella — it didn’t rain.", blanks: [["needn’t have"]] },
        { prompt: "They ___ take a map because they knew the way.", blanks: [["didn’t need to", "didn’t have to"]] },
        { prompt: "___ I remind you that smoking is not allowed?", blanks: [["Need"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the more appropriate option." },
      items: [
        { prompt: "I ___ paid for the book. It was free online.", options: ["didn’t need to", "needn’t have", "mustn’t have", "don’t need"], answer: 1 },
        { prompt: "You ___ wait for me. I’ll be late.", options: ["mustn’t", "needn’t", "don’t need", "needn’t to"], answer: 1 },
        { prompt: "We ___ take a taxi because the hotel was near.", options: ["needn’t have", "didn’t need to", "needn’t", "mustn’t"], answer: 1 },
        { prompt: "She ___ have phoned. I already knew.", options: ["didn’t need", "needn’t", "doesn’t need", "mustn’t"], answer: 1 },
        { prompt: "You ___ to show your ID at the door.", options: ["needn’t", "don’t need", "mustn’t", "needn’t have"], answer: 1 },
        { prompt: "I ___ studied so hard. The test was cancelled.", options: ["didn’t need to", "needn’t have", "needn’t", "don’t need to"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "You needn’t to bring anything.", answers: ["You needn’t bring anything.", "You don’t need to bring anything."] },
        { prompt: "I didn’t need to buy flowers — she already had lots. I bought them and they were wasted.", answers: ["I needn’t have bought flowers — she already had lots."] },
        { prompt: "He doesn’t needs to come.", answers: ["He doesn’t need to come.", "He needn’t come."] },
        { prompt: "We needn’t have go to the bank.", answers: ["We needn’t have gone to the bank."] },
        { prompt: "You don’t need come early.", answers: ["You don’t need to come early.", "You needn’t come early."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using needn’t have." },
      items: [
        { prompt: "I took a coat, but it was warm.", answers: ["I needn’t have taken a coat."] },
        { prompt: "We booked a table, but the restaurant was empty.", answers: ["We needn’t have booked a table."] },
        { prompt: "She cooked dinner, but we had already eaten.", answers: ["She needn’t have cooked dinner."] },
        { prompt: "I worried about the interview, but it went well.", answers: ["I needn’t have worried about the interview."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["You", "needn’t", "come", "with", "me."] },
        { words: ["I", "needn’t", "have", "bought", "so much."] },
        { words: ["We", "didn’t", "need", "to", "wait long."] },
        { words: ["You", "don’t", "need", "to", "apologise."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["You needn’t have washed up —", "we have a dishwasher."],
        ["We didn’t need to buy tickets —", "our friends had spare ones."],
        ["You needn’t worry —", "I’ll take care of everything."],
        ["You don’t need to", "be an expert to use this software."],
        ["I needn’t have rushed —", "the meeting started late."],
      ],
    },
  ],
})
