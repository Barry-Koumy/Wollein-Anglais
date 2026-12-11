import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 18,
  title: "Used to do",
  summary: { en: "Use used to + base verb for past habits and states that are no longer true." },
  lesson: [
    {
      title: "Used to do",
      en: "Used to + base verb describes something that happened regularly or was true in the past but is not true now.",
      table: [
        ["Positive", "Negative", "Question"],
        ["I used to smoke.", "I didn’t use to smoke.", "Did you use to smoke?"],
      ],
      examples: [
        { en: "I used to play the violin, but I stopped years ago." },
        { en: "There used to be a cinema here. Now it’s a supermarket." },
        { en: "She used to have very long hair." },
        { en: "Did you use to live in the city centre?" },
      ],
    },
    {
      title: "Points to remember",
      en: "Used to only exists in the past; for the present, use the present simple. Used to is for repeated actions and states, not single events. Don’t confuse used to do (past habit) with be used to doing (be familiar with — see unit 61).",
      examples: [
        { en: "I used to go to the gym. Now I go swimming. (not I use to go swimming)" },
        { en: "I went to Rome last year. (single event, not used to go)" },
        { en: "Would can also describe repeated past actions: Every summer we would go to the lake." },
        { en: "But we use only used to for states: I used to have a cat. (not would have)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with used to or didn’t use to and the verb in brackets." },
      items: [
        { prompt: "I ___ (live) in Madrid, but now I live in Seville.", blanks: [["used to live"]] },
        { prompt: "She ___ (like) vegetables, but now she loves them.", blanks: [["didn’t use to like", "did not use to like", "didn't use to like"]] },
        { prompt: "There ___ (be) a lot of trees here.", blanks: [["used to be"]] },
        { prompt: "___ you ___ (play) football at school?", blanks: [["Did"], ["use to play"]] },
        { prompt: "We ___ (go) camping every summer when I was a child.", blanks: [["used to go"]] },
        { prompt: "He ___ (not / wear) glasses. They’re new.", blanks: [["didn’t use to wear", "did not use to wear", "didn't use to wear"]] },
        { prompt: "My grandparents ___ (have) a farm.", blanks: [["used to have"]] },
        { prompt: "This street ___ (be) very quiet. Now it’s full of traffic.", blanks: [["used to be"]] },
        { prompt: "I ___ (be) afraid of the dark.", blanks: [["used to be"]] },
        { prompt: "Where ___ you ___ (live) before you came here?", blanks: [["did"], ["use to live"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I ___ in a bank, but now I’m a teacher.", options: ["use to work", "used to work", "used to working", "was used to work"], answer: 1 },
        { prompt: "Did you ___ walk to school?", options: ["used to", "use to", "using to", "uses to"], answer: 1 },
        { prompt: "She ___ to Paris last month.", options: ["used to go", "went", "use to go", "used go"], answer: 1 },
        { prompt: "There ___ to be a castle on that hill.", options: ["use", "used", "uses", "using"], answer: 1 },
        { prompt: "He ___ coffee, but now he drinks it every day.", options: ["used to drink", "didn’t use to drink", "doesn’t use to drink", "not used to drink"], answer: 1 },
        { prompt: "Now I ___ to work by bike.", options: ["use to go", "go", "used to go", "am used go"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I use to live in London when I was young.", answers: ["I used to live in London when I was young."] },
        { prompt: "Did you used to have long hair?", answers: ["Did you use to have long hair?"] },
        { prompt: "She used to going to the beach every day.", answers: ["She used to go to the beach every day."] },
        { prompt: "We didn’t used to have a car.", answers: ["We didn’t use to have a car.", "We did not use to have a car."] },
        { prompt: "I use to drink a lot of tea now.", answers: ["I drink a lot of tea now."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite the sentences with used to." },
      items: [
        { prompt: "When I was young, I played the piano. I don’t now.", answers: ["I used to play the piano."] },
        { prompt: "He was very shy as a child. He isn’t now.", answers: ["He used to be very shy."] },
        { prompt: "In the past there were no cars here.", answers: ["There didn’t use to be any cars here.", "There used to be no cars here."] },
        { prompt: "She had a red bike when she was a child.", answers: ["She used to have a red bike."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "used", "to", "be", "a vegetarian."] },
        { words: ["Did", "you", "use", "to", "climb", "trees?"] },
        { words: ["We", "didn’t", "use", "to", "have", "a TV."] },
        { words: ["There", "used", "to", "be", "a bakery", "here."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I used to be shy,", "but now I’m very confident."],
        ["He used to smoke,", "but he gave up in 2010."],
        ["They didn’t use to like each other,", "but now they’re best friends."],
        ["There used to be a factory here,", "but it closed years ago."],
        ["We used to live in the country,", "but now we live in town."],
      ],
    },
  ],
})
