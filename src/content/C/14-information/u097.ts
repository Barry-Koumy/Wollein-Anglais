import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 97,
  title: "It (2): it as object; it’s no use…",
  summary: { en: "Use it as an object (I find it hard to…, I’d appreciate it if…), and in expressions like I hate it when, I take it that, make it." },
  lesson: [
    {
      title: "It as a preparatory object",
      en: "After verbs such as find, make, consider, think, feel + adjective/noun, we use it as a preparatory object when the real object is a to-infinitive or that-clause.",
      table: [
        ["Pattern", "Example"],
        ["find it + adj + to", "I find it difficult to concentrate."],
        ["make it + adj + to/that", "The noise made it impossible to sleep."],
        ["consider it + adj/noun + to", "We consider it our duty to help."],
        ["think it + adj + that", "I think it strange that she didn’t call."],
      ],
      examples: [
        { en: "Not: I find difficult to concentrate." },
      ],
    },
    {
      title: "Like it / hate it / appreciate it when / if…",
      en: "With verbs of liking and disliking, and with appreciate, we use it before when or if clauses.",
      examples: [
        { en: "I hate it when people are late." },
        { en: "I like it when you sing." },
        { en: "I’d appreciate it if you could reply soon." },
        { en: "I love it here. (= I love being here)" },
      ],
    },
    {
      title: "Other expressions with it",
      en: "It is also part of many fixed everyday expressions.",
      examples: [
        { en: "I take it (that) you’re not coming. (= I assume)" },
        { en: "We made it! (= we succeeded / arrived in time)" },
        { en: "Leave it to me. (= I’ll deal with it)" },
        { en: "Take it easy. / I can’t help it. / That’s it! (= that’s all)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with it where necessary, or – (no word: type – or 0)." },
      items: [
        { prompt: "I find ___ hard to wake up early.", blanks: [["it"]] },
        { prompt: "I’d appreciate ___ if you could help.", blanks: [["it"]] },
        { prompt: "The fog made ___ impossible to drive.", blanks: [["it"]] },
        { prompt: "I hate ___ when my phone battery dies.", blanks: [["it"]] },
        { prompt: "I take ___ you won’t be coming to the party.", blanks: [["it"]] },
        { prompt: "We ran and just made ___ in time for the train.", blanks: [["it"]] },
        { prompt: "She considers ___ rude to arrive late.", blanks: [["it"]] },
        { prompt: "I love ___ living by the sea.", blanks: [["it", "–", "-", "0"]] },
        { prompt: "Leave ___ to me — I’ll fix it.", blanks: [["it"]] },
        { prompt: "I find ___ this book interesting.", blanks: [["–", "-", "0", "x"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I find ___ to relax on holiday.", options: ["easy", "it easy", "easily", "it easily to"], answer: 1 },
        { prompt: "I’d appreciate ___ you didn’t smoke here.", options: ["if", "it if", "it when", "that if"], answer: 1 },
        { prompt: "I hate ___ people talk during films.", options: ["when", "it when", "it that", "if it"], answer: 1 },
        { prompt: "The rain made ___ difficult to see.", options: ["–", "it", "that", "there"], answer: 1 },
        { prompt: "I ___ you’ve heard the news.", options: ["take it that it", "take it", "take", "took it"], answer: 1 },
        { prompt: "Don’t worry. ___ to me.", options: ["Leave that it", "Leave it", "Leave", "Leave it it"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I find difficult to understand him.", answers: ["I find it difficult to understand him."] },
        { prompt: "I would appreciate if you replied quickly.", answers: ["I would appreciate it if you replied quickly."] },
        { prompt: "I hate when people shout.", answers: ["I hate it when people shout."] },
        { prompt: "The noise made impossible to sleep.", answers: ["The noise made it impossible to sleep."] },
        { prompt: "I consider my duty to help them.", answers: ["I consider it my duty to help them."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using it." },
      items: [
        { prompt: "Understanding the instructions was hard for me. (I found…)", answers: ["I found it hard to understand the instructions."] },
        { prompt: "Please reply quickly. I’d be grateful. (I’d appreciate…)", answers: ["I’d appreciate it if you replied quickly.", "I’d appreciate it if you could reply quickly."] },
        { prompt: "People are rude, and I don’t like that. (I hate…)", answers: ["I hate it when people are rude."] },
        { prompt: "I assume you agree. (I take…)", answers: ["I take it you agree.", "I take it that you agree."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "find", "it", "hard", "to say no."] },
        { words: ["I’d", "appreciate", "it", "if", "you helped."] },
        { words: ["I", "hate", "it", "when", "it rains."] },
        { words: ["We", "made", "it", "just", "in time."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I find it strange", "that he never calls his mother."],
        ["I’d really appreciate it", "if you could keep this secret."],
        ["I can’t stand it when", "people talk with their mouths full."],
        ["The fog made it", "impossible to land the plane."],
        ["I take it", "you’ve already eaten."],
      ],
    },
  ],
})
