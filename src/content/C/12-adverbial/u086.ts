import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 86,
  title: "If… not and unless; if or whether",
  summary: { en: "Use if… not and unless correctly, and choose between if and whether in indirect questions and after prepositions." },
  lesson: [
    {
      title: "If… not and unless",
      en: "Unless means “except if” and is often similar to if… not. But we use if… not, not unless, when the result is caused by something not happening, or with feelings (I’ll be surprised if…), and in hypothetical past conditions.",
      table: [
        ["unless (= except if)", "if… not only"],
        ["I’ll go unless it rains.", "I’ll be surprised if she doesn’t come."],
        ["Unless you hurry, you’ll miss it.", "If I hadn’t met you, I’d be lonely. (not Unless I had met you)"],
      ],
      examples: [
        { en: "Unless is not used in questions: What will you do if she doesn’t agree? (not unless she agrees)" },
        { en: "Provided (that), as long as, on condition that = only if: You can borrow it as long as you return it." },
      ],
    },
    {
      title: "If or whether?",
      en: "In indirect yes/no questions, if and whether are both possible. Only whether is used after prepositions, before to-infinitives, before or not directly, and as the subject at the start of a sentence.",
      table: [
        ["Only whether", "Example"],
        ["after prepositions", "It depends on whether he agrees."],
        ["before to-infinitive", "I can’t decide whether to go."],
        ["directly before or not", "I don’t know whether or not she’ll come."],
        ["subject at the start", "Whether he’ll win is uncertain."],
      ],
      examples: [
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with if, unless or whether." },
      items: [
        { prompt: "I won’t come ___ you invite me.", blanks: [["unless"]] },
        { prompt: "I’d be very surprised ___ he didn’t win.", blanks: [["if"]] },
        { prompt: "I’m not sure ___ to accept the job.", blanks: [["whether"]] },
        { prompt: "It depends on ___ the weather is good.", blanks: [["whether"]] },
        { prompt: "___ you hurry, you’ll miss the bus.", blanks: [["Unless"]] },
        { prompt: "I don’t know ___ or not she’s coming.", blanks: [["whether"]] },
        { prompt: "What will you do ___ you don’t get the job?", blanks: [["if"]] },
        { prompt: "___ he’s guilty is for the jury to decide.", blanks: [["Whether"]] },
        { prompt: "You can stay ___ you don’t make a mess.", blanks: [["if", "as long as"]] },
        { prompt: "I asked her ___ she wanted a drink.", blanks: [["if", "whether"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I can’t decide ___ to buy it.", options: ["if", "whether", "unless", "that"], answer: 1 },
        { prompt: "We’ll go to the beach ___ it rains.", options: ["if", "unless", "whether", "provided"], answer: 1 },
        { prompt: "It depends on ___ we have enough money.", options: ["if", "whether", "unless", "that"], answer: 1 },
        { prompt: "I’ll be angry ___ you don’t tell me the truth.", options: ["unless", "if", "whether", "provided"], answer: 1 },
        { prompt: "I’ll be upset ___ you don’t call me.", options: ["unless", "if", "whether", "provided"], answer: 1 },
        { prompt: "___ you work hard, you won’t succeed.", options: ["If", "Unless", "Whether", "Provided"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Unless I hadn’t seen the car, I would have crossed the road.", answers: ["If I hadn’t seen the car, I would have crossed the road."] },
        { prompt: "I don’t know if to call her.", answers: ["I don’t know whether to call her."] },
        { prompt: "It depends on if he agrees.", answers: ["It depends on whether he agrees."] },
        { prompt: "I’ll be disappointed unless she comes.", answers: ["I’ll be disappointed if she doesn’t come."] },
        { prompt: "Unless you don’t study, you won’t pass.", answers: ["Unless you study, you won’t pass."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using unless or whether." },
      items: [
        { prompt: "If you don’t leave now, you’ll be late. (Unless)", answers: ["Unless you leave now, you’ll be late."] },
        { prompt: "I can’t decide: should I go or stay? (whether to)", answers: ["I can’t decide whether to go or stay."] },
        { prompt: "We don’t know if he’ll agree. That’s the question. (Whether…)", answers: ["Whether he’ll agree is the question."] },
        { prompt: "I won’t sign it if you don’t pay me first. (unless)", answers: ["I won’t sign it unless you pay me first."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "won’t", "go", "unless", "you come."] },
        { words: ["I", "wonder", "whether", "she", "knows."] },
        { words: ["It", "depends", "on", "whether", "it rains."] },
        { words: ["I’m", "not", "sure", "whether", "to stay."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Don’t call me", "unless it’s an emergency."],
        ["I couldn’t decide", "whether to laugh or cry."],
        ["I’ll be amazed", "if he doesn’t pass."],
        ["Whether we win or lose", "doesn’t matter."],
        ["You can borrow my car", "as long as you drive carefully."],
      ],
    },
  ],
})
