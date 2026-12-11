import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 111,
  title: "Still, any more, yet, already",
  summary: { en: "Use still, any more / any longer / no longer, yet and already to talk about whether something continues, has stopped or has happened." },
  lesson: [
    {
      title: "Still and any more",
      en: "Still = something continues; it has not stopped. Not… any more / not… any longer / no longer = something has stopped. No longer goes in the middle of the sentence and is more formal.",
      table: [
        ["Continues", "Has stopped"],
        ["She still lives in Rome.", "She doesn’t live in Rome any more."],
        ["It’s still raining.", "It isn’t raining any longer."],
        ["I still remember it.", "He no longer works here."],
      ],
      examples: [
        { en: "Still usually goes in the middle (I still love you), but before a negative auxiliary: I still haven’t finished." },
      ],
    },
    {
      title: "Yet and already",
      en: "Yet = until now; it is used in questions and negatives, usually at the end. Already = something has happened sooner than expected; it goes in the middle.",
      examples: [
        { en: "Have you finished yet?" },
        { en: "I haven’t decided yet." },
        { en: "“When is Kate leaving?” “She has already left.”" },
        { en: "Is it ten o’clock already? (surprise)" },
        { en: "Compare: She still hasn’t replied. (stronger, surprised) / She hasn’t replied yet." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with still, yet, already or any more." },
      items: [
        { prompt: "Have you finished your homework ___?", blanks: [["yet"]] },
        { prompt: "I’m ___ hungry. Is there any more food?", blanks: [["still"]] },
        { prompt: "He doesn’t work here ___. He left last year.", blanks: [["any more", "any longer"]] },
        { prompt: "Hurry up! The film has ___ started.", blanks: [["already"]] },
        { prompt: "It’s 11 o’clock and she ___ hasn’t woken up.", blanks: [["still"]] },
        { prompt: "“Shall I call Tom?” “I’ve ___ called him.”", blanks: [["already"]] },
        { prompt: "We haven’t booked our holiday ___.", blanks: [["yet"]] },
        { prompt: "Do you ___ live in the same flat?", blanks: [["still"]] },
        { prompt: "I don’t play the piano ___. I stopped years ago.", blanks: [["any more", "any longer"]] },
        { prompt: "Is it lunchtime ___? The morning went so fast.", blanks: [["already"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I ___ remember my first day at school.", options: ["yet", "still", "already", "any more"], answer: 1 },
        { prompt: "She’s ___ arrived. She’s in the kitchen.", options: ["yet", "already", "still", "any more"], answer: 1 },
        { prompt: "They don’t live here ___.", options: ["still", "any more", "already", "yet"], answer: 1 },
        { prompt: "Have you read the book ___?", options: ["still", "yet", "already yet", "any more"], answer: 1 },
        { prompt: "He ___ hasn’t paid me back.", options: ["yet", "still", "already", "any more"], answer: 1 },
        { prompt: "I ___ smoke. I gave up last year.", options: ["still not", "no longer", "any longer", "yet"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I haven’t yet finished.", answers: ["I haven’t finished yet."] },
        { prompt: "She doesn’t still live with her parents. (she has moved out)", answers: ["She doesn’t live with her parents any more.", "She no longer lives with her parents."] },
        { prompt: "Have you already eaten yet?", answers: ["Have you eaten yet?", "Have you already eaten?"] },
        { prompt: "He works no longer here.", answers: ["He no longer works here.", "He doesn’t work here any more."] },
        { prompt: "I still don’t have finished.", answers: ["I still haven’t finished."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the word in brackets." },
      items: [
        { prompt: "She stopped working at the bank. (any more)", answers: ["She doesn’t work at the bank any more."] },
        { prompt: "The rain hasn’t stopped. (still)", answers: ["It’s still raining.", "It is still raining."] },
        { prompt: "I haven’t done it. I’ll do it later. (yet)", answers: ["I haven’t done it yet."] },
        { prompt: "They don’t live in Paris now. (no longer)", answers: ["They no longer live in Paris."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Is", "it", "still", "raining?"] },
        { words: ["I", "haven’t", "decided", "yet."] },
        { words: ["She", "has", "already", "left."] },
        { words: ["We", "don’t", "go", "there", "any more."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the questions and answers." },
      pairs: [
        ["Are you still working at the bank?", "No, I left last month."],
        ["Have you finished yet?", "Not yet. Give me five minutes."],
        ["Has the train left already?", "Yes, you just missed it."],
        ["Do you still play tennis?", "Yes, every Sunday."],
        ["Is Tom still asleep?", "No, he’s already up."],
      ],
    },
  ],
})
