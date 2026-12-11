import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 112,
  title: "Even",
  summary: { en: "Use even to say something is surprising or unusual, and even + comparative, even if / even when / even though." },
  lesson: [
    {
      title: "Even",
      en: "We use even to say that something is unusual or surprising. Even usually goes in the middle of the sentence (with the verb), but can go before the word it focuses on. Not even = surprising in a negative sentence.",
      examples: [
        { en: "Everybody came to the party, even Tom. (Tom rarely goes to parties.)" },
        { en: "She’s very rich. She even has her own plane." },
        { en: "He didn’t even say thank you." },
        { en: "I can’t even remember her name." },
      ],
    },
    {
      title: "Even + comparative",
      en: "Even + comparative makes the comparison stronger.",
      examples: [
        { en: "It was cold yesterday, but today it’s even colder." },
        { en: "The second book is even better than the first." },
      ],
    },
    {
      title: "Even though, even if, even when",
      en: "Even though = although (a fact). Even if = it doesn’t matter if something happens (a possibility). Even when = it doesn’t matter when.",
      table: [
        ["Expression", "Example"],
        ["even though + fact", "Even though she was tired, she kept working."],
        ["even if + possibility", "I’ll go even if it rains."],
        ["even when", "He never smiles, even when he’s happy."],
      ],
      examples: [
        { en: "We cannot use even alone to join clauses: Even though it was late, we went out. (not Even it was late)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with even, even though, even if or even when." },
      items: [
        { prompt: "She speaks five languages. She ___ speaks Chinese.", blanks: [["even"]] },
        { prompt: "I couldn’t sleep ___ I was very tired.", blanks: [["even though"]] },
        { prompt: "I’ll finish this ___ it takes all night.", blanks: [["even if"]] },
        { prompt: "This test is ___ harder than the last one.", blanks: [["even"]] },
        { prompt: "He didn’t ___ say goodbye.", blanks: [["even"]] },
        { prompt: "She’s always cheerful, ___ things go wrong.", blanks: [["even when"]] },
        { prompt: "___ he’s rich, he lives in a small flat.", blanks: [["Even though"]] },
        { prompt: "I wouldn’t tell you ___ I knew.", blanks: [["even if"]] },
        { prompt: "Everyone was there — ___ my grandmother came!", blanks: [["even"]] },
        { prompt: "I never go out ___ I have time.", blanks: [["even when", "even if"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "___ it was raining, we went for a walk.", options: ["Even", "Even though", "Even if", "Even when"], answer: 1 },
        { prompt: "I’ll come to the party, ___ I’m tired.", options: ["even", "even if", "even so", "even when if"], answer: 1 },
        { prompt: "She didn’t ___ look at me.", options: ["even though", "even", "even if", "yet"], answer: 1 },
        { prompt: "This hotel is ___ more expensive than the last one.", options: ["even if", "even", "very", "even though"], answer: 1 },
        { prompt: "He works hard ___ he’s on holiday.", options: ["even though if", "even when", "even", "yet"], answer: 1 },
        { prompt: "___ my little brother knows that!", options: ["Even if", "Even", "Even though", "Even so"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Even it was cold, we went swimming.", answers: ["Even though it was cold, we went swimming."] },
        { prompt: "I can’t remember even his name.", answers: ["I can’t even remember his name."] },
        { prompt: "She is even more tall than her mother.", answers: ["She is even taller than her mother."] },
        { prompt: "Even though I have time tomorrow, I won’t go. (I don’t know if I’ll have time)", answers: ["Even if I have time tomorrow, I won’t go."] },
        { prompt: "He didn’t even to say sorry.", answers: ["He didn’t even say sorry."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the word in brackets." },
      items: [
        { prompt: "She was ill, but she went to work. (even though)", answers: ["Even though she was ill, she went to work.", "She went to work even though she was ill."] },
        { prompt: "It doesn’t matter if it’s expensive. I’ll buy it. (even if)", answers: ["I’ll buy it even if it’s expensive.", "Even if it’s expensive, I’ll buy it."] },
        { prompt: "Yesterday was hot. Today is hotter. (even)", answers: ["Today is even hotter than yesterday.", "Today is even hotter."] },
        { prompt: "He didn’t say hello. That surprised me. (not even)", answers: ["He didn’t even say hello."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She", "didn’t", "even", "call me."] },
        { words: ["It’s", "even", "colder", "than yesterday."] },
        { words: ["I’ll", "go", "even", "if", "it rains."] },
        { words: ["Even", "my", "dad", "liked", "the film."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I couldn’t sleep,", "even though I was exhausted."],
        ["She’ll help you", "even if she’s busy."],
        ["He’s always polite,", "even when he’s angry."],
        ["Everyone laughed,", "even the teacher."],
        ["The sequel is", "even better than the original."],
      ],
    },
  ],
})
