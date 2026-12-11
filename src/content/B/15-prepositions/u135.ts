import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 135,
  title: "Verb + preposition (4): of, for, from, on",
  summary: { en: "Learn verbs with of, for, from and on: accuse of, blame for, suffer from, depend on, rely on, congratulate on." },
  lesson: [
    {
      title: "Verb + of / for",
      en: "Accuse / suspect somebody of. Approve / disapprove of. Die of (an illness). Consist of. Blame somebody for. Thank / forgive / punish somebody for.",
      table: [
        ["of", "for"],
        ["accuse somebody of", "blame somebody for"],
        ["suspect somebody of", "thank somebody for"],
        ["consist of", "apologise for"],
        ["die of", "forgive somebody for"],
      ],
      examples: [
        { en: "They accused him of stealing the money." },
        { en: "The meal consisted of three courses." },
        { en: "She blamed me for the mistake." },
      ],
    },
    {
      title: "Verb + from / on",
      en: "Suffer from, protect from, prevent from, borrow from. Depend on, rely on, live on, congratulate somebody on, concentrate on, insist on, spend money on.",
      examples: [
        { en: "He suffers from headaches." },
        { en: "Sun cream protects your skin from the sun." },
        { en: "It depends on the weather. (We can also say It depends what / where…)" },
        { en: "I spend a lot of money on clothes." },
        { en: "I congratulated her on passing the exam." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with of, for, from or on." },
      items: [
        { prompt: "The police suspected him ___ the crime.", blanks: [["of"]] },
        { prompt: "Thank you ___ the lovely present.", blanks: [["for"]] },
        { prompt: "She suffers ___ asthma.", blanks: [["from"]] },
        { prompt: "You can always rely ___ me.", blanks: [["on"]] },
        { prompt: "Don’t blame me ___ your problems.", blanks: [["for"]] },
        { prompt: "I want to congratulate you ___ your new job.", blanks: [["on"]] },
        { prompt: "The team consists ___ eleven players.", blanks: [["of"]] },
        { prompt: "I can’t concentrate ___ my work with this noise.", blanks: [["on"]] },
        { prompt: "These glasses protect your eyes ___ the light.", blanks: [["from"]] },
        { prompt: "He died ___ a heart attack.", blanks: [["of", "from"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "They accused her ___ lying.", options: ["for", "of", "from", "on"], answer: 1 },
        { prompt: "Our holiday plans depend ___ the price.", options: ["of", "on", "from", "to"], answer: 1 },
        { prompt: "He spends all his money ___ games.", options: ["for", "on", "in", "to"], answer: 1 },
        { prompt: "I apologised ___ being late.", options: ["of", "for", "from", "on"], answer: 1 },
        { prompt: "My parents don’t approve ___ my boyfriend.", options: ["for", "of", "on", "from"], answer: 1 },
        { prompt: "The rain prevented us ___ going out.", options: ["of", "from", "on", "for"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "It depends of the weather.", answers: ["It depends on the weather."] },
        { prompt: "They accused him for cheating.", answers: ["They accused him of cheating."] },
        { prompt: "She suffers of back pain.", answers: ["She suffers from back pain."] },
        { prompt: "He spends too much money in clothes.", answers: ["He spends too much money on clothes."] },
        { prompt: "I congratulated him for his wedding.", answers: ["I congratulated him on his wedding."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the verb in brackets." },
      items: [
        { prompt: "The police think he stole the car. (suspect)", answers: ["The police suspect him of stealing the car."] },
        { prompt: "It was my fault, she said. (blame)", answers: ["She blamed me for it."] },
        { prompt: "You can trust Ana to help. (rely on)", answers: ["You can rely on Ana to help.", "You can rely on Ana."] },
        { prompt: "“Well done on your exam!” he said to me. (congratulate)", answers: ["He congratulated me on my exam.", "He congratulated me on passing my exam."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She", "was", "accused", "of", "theft."] },
        { words: ["I", "spend", "a lot", "on", "books."] },
        { words: ["It", "all", "depends", "on", "you."] },
        { words: ["Thank", "you", "for", "your", "help."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The book consists", "of twelve short stories."],
        ["He was punished", "for breaking the window."],
        ["Many people suffer", "from hay fever in spring."],
        ["We insisted", "on paying for the meal."],
        ["The coat protected me", "from the cold."],
      ],
    },
  ],
})
