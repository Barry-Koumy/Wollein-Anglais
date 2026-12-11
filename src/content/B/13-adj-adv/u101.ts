import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 101,
  title: "Adjectives and adverbs (2): well, fast, late, hard / hardly",
  summary: { en: "Learn the adverbs well, fast, late and hard, and the difference between hard/hardly and late/lately." },
  lesson: [
    {
      title: "Good and well",
      en: "Good is an adjective. Well is the adverb. But well can also be an adjective meaning “in good health”.",
      examples: [
        { en: "You speak good English. / You speak English well." },
        { en: "She’s a good singer. She sings well." },
        { en: "“How are you?” “I’m very well, thanks.” (healthy)" },
        { en: "Well-known, well-paid, well-dressed: compound adjectives with well." },
      ],
    },
    {
      title: "Fast, hard, late",
      en: "Fast, hard and late are both adjectives and adverbs (no -ly).",
      table: [
        ["Adjective", "Adverb"],
        ["a fast car", "He drives fast."],
        ["a hard worker", "She works hard."],
        ["a late train", "The train arrived late."],
      ],
      examples: [
      ],
    },
    {
      title: "Hardly and lately",
      en: "Hardly is not the adverb of hard: hardly = almost not. Lately = recently. Hardly any = almost no; hardly ever = almost never.",
      examples: [
        { en: "I hardly know her. (I know her very little.)" },
        { en: "I can hardly hear you. Speak up!" },
        { en: "There’s hardly any milk left." },
        { en: "Have you seen Tom lately?" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with good, well, fast, hard, hardly, late or lately." },
      items: [
        { prompt: "She plays the piano very ___.", blanks: [["well"]] },
        { prompt: "He’s a ___ cook.", blanks: [["good"]] },
        { prompt: "I’m tired. I worked very ___ today.", blanks: [["hard"]] },
        { prompt: "I ___ slept last night. I was awake almost all night.", blanks: [["hardly"]] },
        { prompt: "The bus came ___ again.", blanks: [["late"]] },
        { prompt: "Have you been to the cinema ___?", blanks: [["lately"]] },
        { prompt: "Don’t drive so ___!", blanks: [["fast"]] },
        { prompt: "There’s ___ any food in the house.", blanks: [["hardly"]] },
        { prompt: "“How are you?” “I’m not very ___, I’ve got a cold.”", blanks: [["well"]] },
        { prompt: "He’s a ___-known writer.", blanks: [["well"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "She speaks French very ___.", options: ["good", "well", "goodly", "best"], answer: 1 },
        { prompt: "I tried ___, but I couldn’t open it.", options: ["hardly", "hard", "hardest", "harder than"], answer: 1 },
        { prompt: "I’ve been very busy ___.", options: ["late", "lately", "latest", "later on"], answer: 1 },
        { prompt: "She ___ ever eats meat.", options: ["hard", "hardly", "hardest", "harder"], answer: 1 },
        { prompt: "He often works ___ in the evening, so he’s always tired.", options: ["lately", "late", "latest", "lateness"], answer: 1 },
        { prompt: "We ___ know each other. We’ve only met once.", options: ["hard", "hardly", "harder", "hardest"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "She dances very good.", answers: ["She dances very well."] },
        { prompt: "He works very hardly.", answers: ["He works very hard."] },
        { prompt: "I haven’t seen her late.", answers: ["I haven’t seen her lately."] },
        { prompt: "I can hard hear you.", answers: ["I can hardly hear you."] },
        { prompt: "He drives very fastly.", answers: ["He drives very fast."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the word in brackets." },
      items: [
        { prompt: "There is almost no money left. (hardly any)", answers: ["There is hardly any money left.", "There’s hardly any money left."] },
        { prompt: "She is a good tennis player. (She plays…)", answers: ["She plays tennis well."] },
        { prompt: "He almost never goes out. (hardly ever)", answers: ["He hardly ever goes out."] },
        { prompt: "She is a hard worker. (She works…)", answers: ["She works hard."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "can", "hardly", "believe", "it."] },
        { words: ["She", "did", "very", "well", "in the exam."] },
        { words: ["Have", "you", "been", "busy", "lately?"] },
        { words: ["He", "runs", "really", "fast."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I could hardly", "keep my eyes open."],
        ["She’s a well-paid", "lawyer."],
        ["Our train arrived", "two hours late."],
        ["He studied hard", "and passed easily."],
        ["I haven’t been sleeping well", "lately."],
      ],
    },
  ],
})
