import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 109,
  title: "Word order (1): verb + object; place and time",
  summary: { en: "Put the object directly after the verb, and put place before time at the end of a sentence." },
  lesson: [
    {
      title: "Verb + object",
      en: "The verb and the object normally go together. We don’t put an adverb or other words between them.",
      table: [
        ["Right", "Wrong"],
        ["I like football very much.", "I like very much football."],
        ["She speaks English well.", "She speaks well English."],
        ["Did you see Tom yesterday?", "Did you see yesterday Tom?"],
      ],
      examples: [
        { en: "I read the newspaper every day." },
        { en: "He ate his breakfast quickly. / He quickly ate his breakfast." },
      ],
    },
    {
      title: "Place and time",
      en: "After a verb, we usually say where (place) before when (time). Time can also go at the beginning.",
      table: [
        ["Place", "Time"],
        ["I go to work", "every morning."],
        ["We arrived at the hotel", "late at night."],
        ["She was born in Lisbon", "in 1990."],
      ],
      examples: [
        { en: "I’ve lived in this house since I was a child." },
        { en: "On Saturday we went to the beach." },
        { en: "Order of place expressions: small before big — at a café in the old town in Rome." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Write the words in brackets in the correct position." },
      items: [
        { prompt: "I like ___ (very much / chocolate).", blanks: [["chocolate very much"]] },
        { prompt: "She speaks ___ (Japanese / fluently).", blanks: [["Japanese fluently"]] },
        { prompt: "We went ___ (last summer / to Greece).", blanks: [["to Greece last summer"]] },
        { prompt: "He arrived ___ (at 8 o’clock / at work).", blanks: [["at work at 8 o’clock"]] },
        { prompt: "I met ___ (in the street / your sister) yesterday.", blanks: [["your sister in the street"]] },
        { prompt: "Please read ___ (carefully / the instructions).", blanks: [["the instructions carefully"]] },
        { prompt: "She has worked ___ (since 2015 / at the bank).", blanks: [["at the bank since 2015"]] },
        { prompt: "I didn’t sleep ___ (last night / well).", blanks: [["well last night"]] },
        { prompt: "They play ___ (every Sunday / tennis).", blanks: [["tennis every Sunday"]] },
        { prompt: "We’ll see you ___ (tomorrow / at the station).", blanks: [["at the station tomorrow"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct sentence." },
      items: [
        { prompt: "Which sentence is correct?", options: ["I like very much this song.", "I like this song very much.", "I very much this song like.", "Very much I like this song."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["She plays well the piano.", "She plays the piano well.", "She well plays the piano.", "Well she plays the piano."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["We went last week to Rome.", "We went to Rome last week.", "We last week to Rome went.", "To Rome went we last week."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["He drinks every morning coffee.", "He drinks coffee every morning.", "He coffee drinks every morning.", "Every morning drinks he coffee."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["I left at 7 home.", "I left home at 7.", "I at 7 left home.", "Home I left at 7."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["They have lived since 2010 here.", "They have lived here since 2010.", "They here have lived since 2010.", "Since 2010 here they have lived."], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the word order." },
      items: [
        { prompt: "I bought for my mother a present.", answers: ["I bought a present for my mother.", "I bought my mother a present."] },
        { prompt: "She cleaned very carefully the room.", answers: ["She cleaned the room very carefully."] },
        { prompt: "We arrived yesterday in London.", answers: ["We arrived in London yesterday."] },
        { prompt: "He speaks very well French.", answers: ["He speaks French very well."] },
        { prompt: "I go every day to the gym.", answers: ["I go to the gym every day."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite the sentence starting with the time expression." },
      items: [
        { prompt: "We went to the cinema on Friday. (On Friday…)", answers: ["On Friday we went to the cinema.", "On Friday, we went to the cinema."] },
        { prompt: "I visited my grandparents last weekend. (Last weekend…)", answers: ["Last weekend I visited my grandparents.", "Last weekend, I visited my grandparents."] },
        { prompt: "She moved to Canada in 2019. (In 2019…)", answers: ["In 2019 she moved to Canada.", "In 2019, she moved to Canada."] },
        { prompt: "They play football every Saturday. (Every Saturday…)", answers: ["Every Saturday they play football.", "Every Saturday, they play football."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "didn’t", "like", "the film", "very much."] },
        { words: ["She", "goes", "to the gym", "three times a week."] },
        { words: ["We", "met", "at a café", "in the old town."] },
        { words: ["He", "read", "the letter", "slowly."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I’ve been waiting", "at the bus stop for an hour."],
        ["She speaks Spanish", "very well."],
        ["We had dinner", "at a lovely restaurant last night."],
        ["He finished his homework", "quickly."],
        ["They got married", "in Paris in 2018."],
      ],
    },
  ],
})
