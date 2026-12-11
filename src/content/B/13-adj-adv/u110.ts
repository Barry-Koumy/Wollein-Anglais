import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 110,
  title: "Word order (2): adverbs with the verb",
  summary: { en: "Put frequency adverbs and words like also, just, still, all, both in the middle of the sentence, in the right position." },
  lesson: [
    {
      title: "Position in the middle",
      en: "Some adverbs (always, often, usually, sometimes, never, also, just, already, still, probably, even, all, both) go in the middle of the sentence. Their position depends on the verb.",
      table: [
        ["Verb", "Position", "Example"],
        ["be (am/is/are/was)", "after be", "She is always late."],
        ["one-word verb", "before the verb", "I often go out."],
        ["auxiliary + verb", "after the first auxiliary", "I have never been there. / I can always help."],
      ],
      examples: [
        { en: "We were both tired." },
        { en: "They have all gone home." },
        { en: "She probably knows the answer." },
      ],
    },
    {
      title: "Questions and negatives",
      en: "In questions, the adverb goes after the subject. In negative sentences, probably goes before the negative auxiliary.",
      examples: [
        { en: "Do you often go swimming?" },
        { en: "Have you ever been to Peru?" },
        { en: "He probably won’t come. (not He won’t probably come)" },
        { en: "I don’t usually eat breakfast. (usually after don’t)" },
        { en: "Sometimes and usually can also go at the beginning: Sometimes I walk to work." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Write the adverb in brackets in the correct position." },
      items: [
        { prompt: "She ___ late. (is / always)", blanks: [["is always"]] },
        { prompt: "I ___ breakfast (never / eat).", blanks: [["never eat"]] },
        { prompt: "They ___ (have / already) left.", blanks: [["have already"]] },
        { prompt: "We ___ (were / both) very happy.", blanks: [["were both"]] },
        { prompt: "He ___ (probably / won’t) come.", blanks: [["probably won’t", "probably will not"]] },
        { prompt: "Do you ___ (often / go) to the cinema?", blanks: [["often go"]] },
        { prompt: "I ___ (can / never) remember his name.", blanks: [["can never"]] },
        { prompt: "She ___ (also / speaks) Italian.", blanks: [["also speaks"]] },
        { prompt: "They ___ (are / still) waiting.", blanks: [["are still"]] },
        { prompt: "I ___ (have / just) finished my work.", blanks: [["have just", "’ve just"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct sentence." },
      items: [
        { prompt: "Which sentence is correct?", options: ["She always is happy.", "She is always happy.", "Always she is happy.", "She is happy always is."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["I go never to the gym.", "I never go to the gym.", "I go to the gym never.", "Never go I to the gym."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["We have finished all.", "We have all finished.", "We all have finished.", "All we have finished."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["He won’t probably come.", "He probably won’t come.", "He won’t come probably not.", "Probably he come won’t."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["I have been never to Japan.", "I have never been to Japan.", "I never have been to Japan.", "Never I have been to Japan."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["Are always you so busy?", "Are you always so busy?", "Always are you so busy?", "You are so busy always are?"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the word order." },
      items: [
        { prompt: "I eat usually at home.", answers: ["I usually eat at home."] },
        { prompt: "She is late often.", answers: ["She is often late."] },
        { prompt: "They have finished both.", answers: ["They have both finished."] },
        { prompt: "I don’t know still the answer.", answers: ["I still don’t know the answer."] },
        { prompt: "He has been always kind to me.", answers: ["He has always been kind to me."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Add the word in brackets in the correct position." },
      items: [
        { prompt: "I go to the cinema. (rarely)", answers: ["I rarely go to the cinema."] },
        { prompt: "She has finished. (already)", answers: ["She has already finished."] },
        { prompt: "We were tired. (all)", answers: ["We were all tired."] },
        { prompt: "They will be late. (probably)", answers: ["They will probably be late."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "have", "never", "seen", "snow."] },
        { words: ["She", "is", "always", "in a hurry."] },
        { words: ["We", "usually", "have", "lunch", "at one."] },
        { words: ["They", "can", "both", "speak", "German."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I always", "drink coffee in the morning."],
        ["She has never", "been on a plane."],
        ["We were all", "very surprised."],
        ["He will probably", "call you tonight."],
        ["You can also", "pay by card."],
      ],
    },
  ],
})
