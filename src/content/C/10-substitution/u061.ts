import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 61,
  title: "One and ones",
  summary: { en: "Use one and ones to avoid repeating a countable noun, and know when one cannot be used (uncountable nouns, after possessives)." },
  lesson: [
    {
      title: "One and ones",
      en: "We use one (singular) and ones (plural) instead of repeating a countable noun, often after an adjective, after this/that/which, or with the.",
      examples: [
        { en: "I don’t like this shirt. I prefer the blue one." },
        { en: "“Which cakes do you want?” “The ones with chocolate.”" },
        { en: "My phone is old. I need a new one." },
        { en: "Which one is yours?" },
      ],
    },
    {
      title: "When we don’t use one",
      en: "We don’t use one/ones with uncountable nouns, directly after possessives (my, your, Tom’s), or after numbers without an adjective. After these, we leave out the noun or use a possessive pronoun.",
      table: [
        ["Not possible", "Use instead"],
        ["I like white wine, not red one.", "I like white wine, not red."],
        ["This is my car, not your one.", "This is my car, not yours."],
        ["I bought three ones.", "I bought three."],
      ],
      examples: [
        { en: "After these/those, we often omit ones: I prefer these (ones)." },
        { en: "One can also mean “people in general” in formal English: One should always be polite." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with one, ones or – (no word: type – or 0)." },
      items: [
        { prompt: "These shoes are too small. I need bigger ___.", blanks: [["ones"]] },
        { prompt: "“Which pen do you want?” “The red ___.”", blanks: [["one"]] },
        { prompt: "I prefer brown bread to white ___.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "My laptop is broken, so I’m buying a new ___.", blanks: [["one"]] },
        { prompt: "This isn’t my coat. Mine is the long ___.", blanks: [["one"]] },
        { prompt: "I have two cats and Anna has three ___.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "The old houses are more beautiful than the new ___.", blanks: [["ones"]] },
        { prompt: "Do you want this cup or that ___?", blanks: [["one"]] },
        { prompt: "I don’t want cold coffee. I want hot ___.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "Which ___ are yours, the black boots or the brown?", blanks: [["ones"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I don’t like this hat. I prefer the green ___.", options: ["ones", "one", "–", "it"], answer: 1 },
        { prompt: "These grapes are sweeter than the ___ we bought yesterday.", options: ["one", "ones", "it", "them one"], answer: 1 },
        { prompt: "This is my bike, and that’s ___.", options: ["Tom’s one", "Tom’s", "Tom one", "one of Tom"], answer: 1 },
        { prompt: "I need some advice. Can you give me some good ___?", options: ["one", "–", "ones", "advices"], answer: 1 },
        { prompt: "I’ve got three brothers, and she’s got two ___.", options: ["ones", "–", "one", "of ones"], answer: 1 },
        { prompt: "___ should always tell the truth. (formal, general)", options: ["You one", "One", "Ones", "A one"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I prefer red wine to white one.", answers: ["I prefer red wine to white."] },
        { prompt: "This book is my one.", answers: ["This book is mine."] },
        { prompt: "I have two dogs and my sister has three ones.", answers: ["I have two dogs and my sister has three."] },
        { prompt: "These apples are nicer than that ones.", answers: ["These apples are nicer than those ones.", "These apples are nicer than those."] },
        { prompt: "I don’t want this jacket, I want the other.", answers: ["I don’t want this jacket, I want the other one."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using one or ones to avoid repetition." },
      items: [
        { prompt: "I don’t like these trousers. I prefer those trousers.", answers: ["I prefer those ones.", "I prefer those."] },
        { prompt: "My car is old. I need a new car.", answers: ["I need a new one."] },
        { prompt: "Which bag is yours? The black bag?", answers: ["The black one?"] },
        { prompt: "I like the large rooms better than the small rooms.", answers: ["I like the large rooms better than the small ones."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I’ll", "take", "the", "blue", "one."] },
        { words: ["Which", "ones", "do", "you", "want?"] },
        { words: ["This", "one", "is", "better."] },
        { words: ["I", "prefer", "the", "ones", "on the left."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the questions and answers." },
      pairs: [
        ["Which cup is yours?", "The one with flowers on it."],
        ["Do you want a big box or a small one?", "A small one, please."],
        ["Which shoes should I wear?", "The black ones."],
        ["Is this your umbrella?", "No, mine’s the red one."],
        ["Have you got any stamps?", "Yes, I’ve got some first-class ones."],
      ],
    },
  ],
})
