import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 127,
  title: "In, on, at: other uses",
  summary: { en: "Learn other common uses of in, on and at: in the rain, on holiday, at 100 km an hour, on TV, in pencil." },
  lesson: [
    {
      title: "In",
      en: "In is used for weather, languages, materials for writing, feelings and opinions.",
      table: [
        ["Expression", "Example"],
        ["in the rain / in the sun / in the shade", "We walked in the rain."],
        ["in a language / in pen / in pencil", "Write it in ink."],
        ["in love (with) / in a hurry", "She’s in love with him."],
        ["in my opinion", "In my opinion, it’s a mistake."],
      ],
      examples: [
        { en: "We say in + colour/clothes: the man in the black coat." },
      ],
    },
    {
      title: "On",
      en: "On is used for holidays and trips, media and communication, and some states or situations.",
      table: [
        ["Expression", "Example"],
        ["on holiday / on business / on a trip", "She’s on holiday in Greece."],
        ["on TV / on the radio / on the phone / on the internet", "I saw it on TV."],
        ["on fire / on purpose / on strike / on a diet", "The building is on fire."],
      ],
      examples: [
        { en: "Did you do that on purpose? (deliberately)" },
      ],
    },
    {
      title: "At",
      en: "At is used with speeds, temperatures, ages and some fixed expressions.",
      examples: [
        { en: "The train travelled at 200 km an hour." },
        { en: "Water boils at 100 degrees." },
        { en: "He left school at 16. (at the age of 16)" },
        { en: "at first / at last / at once / at war / at risk" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with in, on or at." },
      items: [
        { prompt: "Don’t sit ___ the sun too long.", blanks: [["in"]] },
        { prompt: "I heard the news ___ the radio.", blanks: [["on"]] },
        { prompt: "The car was going ___ 150 km an hour.", blanks: [["at"]] },
        { prompt: "They’re ___ holiday in Spain.", blanks: [["on"]] },
        { prompt: "Please write ___ pen, not pencil.", blanks: [["in"]] },
        { prompt: "She broke the vase ___ purpose.", blanks: [["on"]] },
        { prompt: "He became a father ___ 25.", blanks: [["at"]] },
        { prompt: "They were ___ love with each other.", blanks: [["in"]] },
        { prompt: "The workers are ___ strike again.", blanks: [["on"]] },
        { prompt: "___ my opinion, the film was too long.", blanks: [["In"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I can’t talk now. I’m ___ a hurry.", options: ["on", "in", "at", "by"], answer: 1 },
        { prompt: "She’s ___ the phone with her mum.", options: ["in", "on", "at", "by"], answer: 1 },
        { prompt: "Look! That house is ___ fire!", options: ["in", "on", "at", "by"], answer: 1 },
        { prompt: "Water freezes ___ 0 degrees.", options: ["on", "at", "in", "by"], answer: 1 },
        { prompt: "He’s travelling ___ business.", options: ["in", "on", "at", "by"], answer: 1 },
        { prompt: "Who’s the girl ___ the red dress?", options: ["on", "in", "at", "with"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I saw it in TV.", answers: ["I saw it on TV."] },
        { prompt: "We went to Italy in holiday.", answers: ["We went to Italy on holiday."] },
        { prompt: "She learned to read in the age of four.", answers: ["She learned to read at the age of four."] },
        { prompt: "He did it in purpose.", answers: ["He did it on purpose."] },
        { prompt: "It’s written on French.", answers: ["It’s written in French."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the expression in brackets." },
      items: [
        { prompt: "He didn’t do it by accident. (on purpose)", answers: ["He did it on purpose."] },
        { prompt: "She started university when she was 18. (at 18)", answers: ["She started university at 18."] },
        { prompt: "The book was written using a pencil. (in pencil)", answers: ["The book was written in pencil."] },
        { prompt: "The workers have stopped work as a protest. (on strike)", answers: ["The workers are on strike."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She", "is", "on", "a", "diet."] },
        { words: ["We", "walked", "home", "in", "the rain."] },
        { words: ["I", "saw", "it", "on", "the internet."] },
        { words: ["He", "drove", "at", "90", "miles an hour."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I’m sorry, I didn’t do it", "on purpose."],
        ["She left school", "at 17."],
        ["We sat", "in the shade."],
        ["They met while they were", "on holiday."],
        ["The forest is", "on fire."],
      ],
    },
  ],
})
