import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 74,
  title: "Position of adverbs (1)",
  summary: { en: "Position adverbs correctly: front, mid and end position; adverbs of manner, place and time at the end; and focus with front position." },
  lesson: [
    {
      title: "Three positions",
      en: "Adverbs can go in front position (before the subject), mid position (between the subject and the main verb, or after be or the first auxiliary) or end position (after the verb and object).",
      table: [
        ["Position", "Example"],
        ["front", "Suddenly, the lights went out."],
        ["mid", "She often works late. / He has probably left. / They are usually busy."],
        ["end", "She works late often. (less common) / He spoke quietly."],
      ],
      examples: [
        { en: "An adverb doesn’t normally go between a verb and its object: She speaks English well. (not speaks well English)" },
      ],
    },
    {
      title: "Adverbs at the end",
      en: "Adverbs of manner, place and time usually go at the end. The usual order is manner → place → time, but with verbs of movement, place often comes before manner.",
      examples: [
        { en: "She sang beautifully at the concert last night." },
        { en: "He walked home slowly. (movement verb: place before manner)" },
        { en: "We arrived at the hotel late." },
        { en: "Long adverbial phrases usually go at the end: I’ll meet you outside the cinema at eight." },
        { en: "Front position gives emphasis or contrast: Last year we went to Spain; this year we’re staying here." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Write the adverb in brackets in the most natural position. Complete the sentence." },
      items: [
        { prompt: "She ___ to the gym. (often)", blanks: [["often goes"]] },
        { prompt: "They ___ finished their work. (have / already)", blanks: [["have already"]] },
        { prompt: "He opened the door ___. (quietly)", blanks: [["quietly"]] },
        { prompt: "___, the car broke down. (Unfortunately)", blanks: [["Unfortunately"]] },
        { prompt: "I met him ___. (in Paris / last year)", blanks: [["in Paris last year"]] },
        { prompt: "She speaks ___. (Italian / fluently)", blanks: [["Italian fluently"]] },
        { prompt: "We ___ eat out on Fridays. (usually)", blanks: [["usually"]] },
        { prompt: "He ___ forgotten. (has / probably)", blanks: [["has probably"]] },
        { prompt: "The children played ___. (happily / in the garden)", blanks: [["happily in the garden"]] },
        { prompt: "I’ll see you ___. (at the station / tomorrow)", blanks: [["at the station tomorrow"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct sentence." },
      items: [
        { prompt: "Which sentence is correct?", options: ["She plays very well the piano.", "She plays the piano very well.", "She very well plays the piano.", "Very well she plays the piano."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["I have seen never this film.", "I have never seen this film.", "I never have seen this film film.", "Never I have seen this film."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["He drove carefully home.", "He drove home carefully.", "He carefully home drove.", "Home he carefully drove."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["We arrived late at the airport last night.", "We arrived at the airport late last night.", "We last night arrived at the airport late.", "We arrived last night late at the airport."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["They are busy always.", "They are always busy.", "They always are busy.", "Always they busy are."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["She reads every evening the paper.", "She reads the paper every evening.", "She every evening reads the paper.", "She reads the every evening paper."], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the word order." },
      items: [
        { prompt: "I like very much this music.", answers: ["I like this music very much."] },
        { prompt: "She has finished already her homework.", answers: ["She has already finished her homework."] },
        { prompt: "He speaks quite well English.", answers: ["He speaks English quite well."] },
        { prompt: "We went last summer to Greece.", answers: ["We went to Greece last summer."] },
        { prompt: "They play often tennis.", answers: ["They often play tennis."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Add the adverb in brackets in the most natural position." },
      items: [
        { prompt: "I have been to Japan. (never)", answers: ["I have never been to Japan."] },
        { prompt: "She closed the window. (slowly)", answers: ["She closed the window slowly.", "She slowly closed the window."] },
        { prompt: "We will be late. (probably)", answers: ["We will probably be late."] },
        { prompt: "The train left. (suddenly — front position)", answers: ["Suddenly, the train left.", "Suddenly the train left."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She", "always", "gets", "up", "early."] },
        { words: ["He", "has", "probably", "missed", "the bus."] },
        { words: ["We", "walked", "home", "slowly."] },
        { words: ["Luckily,", "nobody", "was", "hurt."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["She spoke", "very clearly during the interview."],
        ["They have just", "arrived at the station."],
        ["Suddenly,", "there was a loud knock at the door."],
        ["He usually", "cycles to work."],
        ["I’ll call you", "from the office tomorrow."],
      ],
    },
  ],
})
