import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 82,
  title: "Contrast: although, even though, even if, while, whereas",
  summary: { en: "Express contrast with although, even though, though, even if, while, whereas, but, however, and despite / in spite of." },
  lesson: [
    {
      title: "Although, even though, though",
      en: "Although and even though introduce a fact that contrasts with the main clause. Even though is stronger. Though is less formal and can go at the end of a sentence (= however).",
      examples: [
        { en: "Although she was ill, she went to work." },
        { en: "Even though I’d set an alarm, I overslept." },
        { en: "It was a great holiday. The hotel was noisy, though." },
        { en: "Much as + clause (formal): Much as I like him, I can’t agree with him." },
      ],
    },
    {
      title: "Even if vs even though",
      en: "Even if introduces a condition (it doesn’t matter whether it is true). Even though introduces a fact.",
      table: [
        ["even though (fact)", "even if (condition)"],
        ["Even though it’s raining, we’ll go out. (It is raining.)", "Even if it rains, we’ll go out. (It may rain or not.)"],
        ["Even though he apologised, I’m still angry.", "Even if he apologises, I won’t forgive him."],
      ],
      examples: [
      ],
    },
    {
      title: "While and whereas",
      en: "While and whereas compare two contrasting facts. While can also mean “although” at the start of a sentence.",
      examples: [
        { en: "My sister loves sport, whereas I prefer reading." },
        { en: "While I understand your point, I don’t agree." },
        { en: "Despite / in spite of + noun or -ing; however and nevertheless start a new sentence: It was expensive. However, it was worth it." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with although, even if, even though, though, whereas or despite." },
      items: [
        { prompt: "___ she’s very rich, she lives simply.", blanks: [["Although", "Even though", "Though"]] },
        { prompt: "I’ll finish this ___ it takes all night.", blanks: [["even if"]] },
        { prompt: "Tom likes cities, ___ his wife prefers the countryside.", blanks: [["whereas", "while"]] },
        { prompt: "We went out ___ the rain.", blanks: [["despite", "in spite of"]] },
        { prompt: "The food was good. The service was slow, ___.", blanks: [["though"]] },
        { prompt: "___ I had studied hard, I failed the test.", blanks: [["Although", "Even though", "Though"]] },
        { prompt: "___ you don’t like it, you have to do it.", blanks: [["Even if", "Although", "Even though"]] },
        { prompt: "She’s very shy, ___ her brother is very outgoing.", blanks: [["whereas", "while"]] },
        { prompt: "___ being tired, he went to the gym.", blanks: [["Despite", "In spite of"]] },
        { prompt: "___ I like her, I don’t trust her.", blanks: [["Although", "Much as", "While", "Though"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "___ it may rain, we’ll still have the picnic.", options: ["Even though", "Even if", "Despite", "Whereas"], answer: 1 },
        { prompt: "___ he worked hard, he didn’t get promoted.", options: ["Even if", "Even though", "Despite", "In spite"], answer: 1 },
        { prompt: "I liked the film. It was too long, ___.", options: ["although", "though", "whereas", "despite"], answer: 1 },
        { prompt: "___ the cost, they bought the house.", options: ["Although", "Despite", "Even though", "Whereas"], answer: 1 },
        { prompt: "I’m tall, ___ my brother is short.", options: ["even if", "whereas", "despite", "though of"], answer: 1 },
        { prompt: "She went to work ___ feeling ill.", options: ["although", "in spite of", "even though", "whereas"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Despite it was raining, we went out.", answers: ["Although it was raining, we went out.", "Despite the rain, we went out."] },
        { prompt: "Even if I was tired, I finished the work. (I was tired)", answers: ["Even though I was tired, I finished the work."] },
        { prompt: "Although of the traffic, we arrived on time.", answers: ["Despite the traffic, we arrived on time.", "In spite of the traffic, we arrived on time."] },
        { prompt: "Whereas the rain, we went out.", answers: ["Despite the rain, we went out.", "In spite of the rain, we went out."] },
        { prompt: "In spite she was young, she was very wise.", answers: ["Although she was young, she was very wise.", "In spite of being young, she was very wise."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the words in brackets." },
      items: [
        { prompt: "It was cold, but we swam. (Even though)", answers: ["Even though it was cold, we swam."] },
        { prompt: "He has a lot of money, but he isn’t happy. (Despite)", answers: ["Despite having a lot of money, he isn’t happy.", "Despite his money, he isn’t happy."] },
        { prompt: "It doesn’t matter if you apologise; I won’t forgive you. (Even if)", answers: ["Even if you apologise, I won’t forgive you."] },
        { prompt: "I enjoy hot weather. My husband hates it. (whereas)", answers: ["I enjoy hot weather, whereas my husband hates it."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Even", "though", "I", "was", "tired,", "I went out."] },
        { words: ["I’ll", "go", "even", "if", "it snows."] },
        { words: ["She", "likes", "tea,", "whereas", "I like coffee."] },
        { words: ["Despite", "the", "noise,", "she", "slept well."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Even though he’s 90,", "he still drives."],
        ["Even if you hate the job,", "stay until you find another."],
        ["Some people love winter,", "whereas others hate it."],
        ["Despite the bad reviews,", "the film was a big success."],
        ["Much as I’d like to help,", "I really don’t have time."],
      ],
    },
  ],
})
