import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 89,
  title: "Both, neither, either (of)",
  summary: { en: "Use both, neither and either to talk about two things or people." },
  lesson: [
    {
      title: "Both, neither, either",
      en: "We use these words when we talk about two things or people. Both = the one and the other. Neither = not the one and not the other. Either = one or the other (it doesn’t matter which).",
      table: [
        ["Word", "Example"],
        ["both + plural noun", "Both restaurants are good."],
        ["neither + singular noun", "Neither restaurant is expensive."],
        ["either + singular noun", "We can go to either restaurant."],
      ],
      examples: [
        { en: "“Do you want tea or coffee?” “Either. I don’t mind.”" },
        { en: "“Which do you prefer?” “Neither. I don’t like either of them.”" },
      ],
    },
    {
      title: "Both of, neither of, either of",
      en: "With the/these/my + noun or with us/you/them we use of. After neither of we can use a singular or a plural verb.",
      examples: [
        { en: "Both of my parents are teachers. / Both my parents…" },
        { en: "Neither of us has / have been there." },
        { en: "Can either of you help me?" },
      ],
    },
    {
      title: "Both… and, neither… nor, either… or",
      en: "These pairs link two words or phrases. With neither… nor the verb is positive, because neither already makes the sentence negative.",
      examples: [
        { en: "Both Tom and Ann were late." },
        { en: "Neither Tom nor Ann came." },
        { en: "You can pay either by cash or by card." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with both, neither or either." },
      items: [
        { prompt: "“Is it Monday or Tuesday?” “___. It’s Wednesday.”", blanks: [["Neither"]] },
        { prompt: "___ my brothers live in London.", blanks: [["Both"]] },
        { prompt: "You can sit on ___ side. It doesn’t matter.", blanks: [["either"]] },
        { prompt: "___ of the hotels was very good. We were disappointed.", blanks: [["Neither"]] },
        { prompt: "I’ll have ___ the fish or the chicken.", blanks: [["either"]] },
        { prompt: "___ Ana and Luis speak French.", blanks: [["Both"]] },
        { prompt: "I like ___ of them. They’re both nice.", blanks: [["both"]] },
        { prompt: "I don’t like ___ of them.", blanks: [["either"]] },
        { prompt: "___ the bus nor the train goes there.", blanks: [["Neither"]] },
        { prompt: "We can meet ___ today or tomorrow.", blanks: [["either"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "___ of my parents are doctors.", options: ["Either", "Both", "Neither", "All"], answer: 1 },
        { prompt: "“Tea or coffee?” “___ — I’m not thirsty.”", options: ["Both", "Neither", "Either", "None"], answer: 1 },
        { prompt: "There are shops on ___ side of the street.", options: ["both", "either", "neither", "all"], answer: 1 },
        { prompt: "___ Tom nor his sister can swim.", options: ["Either", "Neither", "Both", "Not"], answer: 1 },
        { prompt: "Have ___ of you seen my keys?", options: ["both", "either", "neither", "all"], answer: 1 },
        { prompt: "We invited Jo and Kim, but ___ of them came.", options: ["either", "neither", "both", "none of both"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Both of restaurants are expensive.", answers: ["Both restaurants are expensive.", "Both of the restaurants are expensive."] },
        { prompt: "Neither my sister nor my brother don’t smoke.", answers: ["Neither my sister nor my brother smokes."] },
        { prompt: "I don’t like neither of them.", answers: ["I don’t like either of them.", "I like neither of them."] },
        { prompt: "Either Tom and Ann can help you.", answers: ["Either Tom or Ann can help you."] },
        { prompt: "Both of them is coming.", answers: ["Both of them are coming."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using both… and / neither… nor / either… or." },
      items: [
        { prompt: "Tom is tired. Ann is tired too.", answers: ["Both Tom and Ann are tired."] },
        { prompt: "He doesn’t speak French. He doesn’t speak German.", answers: ["He speaks neither French nor German."] },
        { prompt: "You can come on Friday. Or you can come on Saturday.", answers: ["You can come either on Friday or on Saturday.", "You can come on either Friday or Saturday."] },
        { prompt: "The film wasn’t funny. It wasn’t exciting.", answers: ["The film was neither funny nor exciting."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Both", "of", "them", "are", "students."] },
        { words: ["Neither", "of", "us", "was", "hungry."] },
        { words: ["You", "can", "take", "either", "one."] },
        { words: ["I", "speak", "both", "English", "and Spanish."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Both my sisters", "are married."],
        ["Neither answer", "is correct."],
        ["Either of these buses", "goes to the centre."],
        ["I like both", "cats and dogs."],
        ["She’s neither", "rich nor famous."],
      ],
    },
  ],
})
