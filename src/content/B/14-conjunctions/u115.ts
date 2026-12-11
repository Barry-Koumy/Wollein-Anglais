import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 115,
  title: "Unless, as long as, provided",
  summary: { en: "Use unless (= except if), and as long as / provided (that) / providing (that) (= only if) to talk about conditions." },
  lesson: [
    {
      title: "Unless",
      en: "Unless = except if / if… not. We use the present tense for the future after unless.",
      table: [
        ["if… not", "unless"],
        ["We’ll be late if we don’t hurry.", "We’ll be late unless we hurry."],
        ["I won’t go if you don’t come.", "I won’t go unless you come."],
      ],
      examples: [
        { en: "Don’t tell her unless she asks. (= if she doesn’t ask)" },
        { en: "I’ll be there at 8 unless my train is late." },
        { en: "You can’t go in unless you have a ticket." },
      ],
    },
    {
      title: "As long as, provided, providing",
      en: "As long as / so long as / provided (that) / providing (that) all mean “if” or “on condition that”. They emphasise that the condition is necessary.",
      examples: [
        { en: "You can borrow my car as long as you drive carefully." },
        { en: "I’ll come provided that I finish work early." },
        { en: "Providing the weather is good, we’ll have a picnic." },
        { en: "Do not use will after these words: as long as you are careful (not you will be)." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with unless or as long as / provided." },
      items: [
        { prompt: "I won’t go ___ you come with me.", blanks: [["unless"]] },
        { prompt: "You can stay ___ you’re quiet.", blanks: [["as long as", "provided", "providing", "so long as"]] },
        { prompt: "We’ll have the party outside ___ it rains.", blanks: [["unless"]] },
        { prompt: "You’ll pass ___ you work hard.", blanks: [["as long as", "provided", "providing", "if"]] },
        { prompt: "Don’t call me ___ it’s urgent.", blanks: [["unless"]] },
        { prompt: "I don’t mind lending you money ___ you pay me back.", blanks: [["as long as", "provided", "providing"]] },
        { prompt: "___ the train is late, we’ll be there by six.", blanks: [["Unless"]] },
        { prompt: "You can’t park here ___ you have a permit.", blanks: [["unless"]] },
        { prompt: "I’ll do it ___ you help me.", blanks: [["as long as", "provided", "providing", "if"]] },
        { prompt: "The dog won’t bite ___ you annoy it.", blanks: [["unless"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I’ll go ___ it rains.", options: ["as long as", "unless", "provided", "in case of"], answer: 1 },
        { prompt: "You can come ___ you behave yourself.", options: ["unless", "as long as", "in case", "even if"], answer: 1 },
        { prompt: "___ you hurry, you’ll miss the bus.", options: ["As long as", "Unless", "Provided", "If"], answer: 1 },
        { prompt: "I’ll lend you the book ___ you give it back.", options: ["unless", "provided", "in case", "although"], answer: 1 },
        { prompt: "We won’t start ___ everyone is here.", options: ["as long as", "unless", "provided", "providing"], answer: 1 },
        { prompt: "She’ll help you ___ you ask her nicely.", options: ["unless", "as long as", "in spite of", "despite"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I won’t come unless you won’t invite me.", answers: ["I won’t come unless you invite me."] },
        { prompt: "You can go out as long as you will be home by ten.", answers: ["You can go out as long as you are home by ten.", "You can go out as long as you’re home by ten."] },
        { prompt: "Unless you don’t study, you won’t pass.", answers: ["Unless you study, you won’t pass."] },
        { prompt: "Provided it will be sunny, we’ll go to the beach.", answers: ["Provided it is sunny, we’ll go to the beach.", "Provided it’s sunny, we’ll go to the beach."] },
        { prompt: "I’ll be angry unless you don’t tell me the truth.", answers: ["I’ll be angry unless you tell me the truth."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using unless." },
      items: [
        { prompt: "If you don’t hurry, you’ll be late.", answers: ["Unless you hurry, you’ll be late.", "You’ll be late unless you hurry."] },
        { prompt: "If it doesn’t rain, we’ll eat outside.", answers: ["Unless it rains, we’ll eat outside.", "We’ll eat outside unless it rains."] },
        { prompt: "You can’t come in if you don’t have a ticket.", answers: ["You can’t come in unless you have a ticket."] },
        { prompt: "I won’t call you if I don’t need help.", answers: ["I won’t call you unless I need help."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I’ll", "come", "unless", "I’m busy."] },
        { words: ["You", "can", "go", "as long as", "you’re careful."] },
        { words: ["Unless", "you", "try,", "you won’t know."] },
        { words: ["Provided", "we", "leave now,", "we’ll be on time."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["We’ll play tennis tomorrow", "unless it rains."],
        ["You can use my laptop", "as long as you’re careful with it."],
        ["I won’t tell anyone", "unless you want me to."],
        ["Provided the price is right,", "we’ll buy the house."],
        ["The plants will die", "unless you water them."],
      ],
    },
  ],
})
