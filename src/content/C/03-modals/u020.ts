import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 20,
  title: "Should, ought to and had better",
  summary: { en: "Use should, ought to and had better for advice, expectation and warnings, and should have for criticism of the past." },
  lesson: [
    {
      title: "Should and ought to",
      en: "Should and ought to are used to give advice, to say what is right, and to say what we expect to happen. Ought to is less common, especially in questions and negatives.",
      examples: [
        { en: "You should see a doctor about that cough." },
        { en: "You ought to apologise to her." },
        { en: "The train should arrive soon. (expectation)" },
        { en: "There shouldn’t be any problems." },
        { en: "Should / ought to + have + past participle = criticism or regret about the past: You should have told me. / I ought to have left earlier." },
      ],
    },
    {
      title: "Had better",
      en: "Had better (’d better) + infinitive gives strong advice about a specific situation, often with a warning or threat. It refers to the present or future, not the past. The negative is had better not.",
      table: [
        ["should", "had better"],
        ["You should eat more fruit. (general advice)", "You’d better hurry or you’ll miss the train. (specific, urgent)"],
        ["People shouldn’t drive too fast.", "We’d better not be late. The boss is furious already."],
      ],
      examples: [
        { en: "Note: had better is followed by the infinitive without to: You’d better go. (not to go)" },
        { en: "In formal style, should can replace if: Should you need help, call this number." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with should, shouldn’t, ought to, had better or had better not." },
      items: [
        { prompt: "You look tired. You ___ go to bed early.", blanks: [["should", "ought to"]] },
        { prompt: "It’s going to rain. We ___ take an umbrella.", blanks: [["’d better", "had better", "should"]] },
        { prompt: "You ___ have told me the truth. Now it’s too late.", blanks: [["should", "ought to"]] },
        { prompt: "You ___ eat so much sugar. It’s bad for you.", blanks: [["shouldn’t", "should not"]] },
        { prompt: "I ___ be late again, or I’ll lose my job.", blanks: [["’d better not", "had better not"]] },
        { prompt: "The parcel ___ arrive tomorrow. It was sent on Monday.", blanks: [["should", "ought to"]] },
        { prompt: "He ___ to see a lawyer about it.", blanks: [["ought"]] },
        { prompt: "We ___ not make too much noise. The baby is asleep.", blanks: [["’d better", "had better"]] },
        { prompt: "___ you require further information, please contact us.", blanks: [["Should"]] },
        { prompt: "I ___ have spent all my money. Now I can’t pay the rent.", blanks: [["shouldn’t", "should not", "ought not to"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the more appropriate option." },
      items: [
        { prompt: "You ___ to call your mother more often.", options: ["should", "ought", "had better", "must"], answer: 1 },
        { prompt: "The film ___ be good. It got great reviews.", options: ["had better", "should", "ought", "must to"], answer: 1 },
        { prompt: "We’d better ___ now or we’ll miss the bus.", options: ["to leave", "leave", "leaving", "left"], answer: 1 },
        { prompt: "You ___ have said that. It was very rude.", options: ["had better not", "shouldn’t", "ought", "needn’t"], answer: 1 },
        { prompt: "You’d better ___ tell Dad about the car.", options: ["don’t", "not", "no", "not to"], answer: 1 },
        { prompt: "___ you have any questions, ask the staff.", options: ["Had", "Should", "Ought", "Would"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "You had better to see a doctor.", answers: ["You had better see a doctor.", "You’d better see a doctor."] },
        { prompt: "You should told me earlier.", answers: ["You should have told me earlier."] },
        { prompt: "We ought not leaving yet.", answers: ["We ought not to leave yet.", "We shouldn’t leave yet."] },
        { prompt: "You’d not better tell anyone.", answers: ["You’d better not tell anyone.", "You had better not tell anyone."] },
        { prompt: "She should to rest.", answers: ["She should rest."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the words in brackets." },
      items: [
        { prompt: "It was a mistake to sell the house. (shouldn’t have)", answers: ["We shouldn’t have sold the house.", "You shouldn’t have sold the house.", "I shouldn’t have sold the house."] },
        { prompt: "I strongly advise you to hurry or you’ll be late. (had better)", answers: ["You’d better hurry or you’ll be late.", "You had better hurry or you’ll be late."] },
        { prompt: "I expect the meeting to finish by five. (should)", answers: ["The meeting should finish by five."] },
        { prompt: "If you need any help, call me. (Should)", answers: ["Should you need any help, call me."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["You", "should", "have", "asked", "me."] },
        { words: ["We’d", "better", "not", "be", "late."] },
        { words: ["You", "ought", "to", "see", "this film."] },
        { words: ["Should", "you", "need", "anything,", "just ask."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["You should have listened to me —", "now look what’s happened!"],
        ["You’d better take a jacket —", "it’s freezing outside."],
        ["The repairs should be finished", "by the end of the week."],
        ["You ought to", "apologise to your sister."],
        ["Should you wish to cancel,", "please give 24 hours’ notice."],
      ],
    },
  ],
})
