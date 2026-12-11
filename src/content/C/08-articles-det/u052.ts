import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 52,
  title: "Few, little, fewer and less",
  summary: { en: "Use few / a few and little / a little, and fewer vs less, including formal and informal usage." },
  lesson: [
    {
      title: "Few, a few, little, a little",
      en: "A few (with plural nouns) and a little (with uncountable nouns) have a positive meaning: “some”. Few and little without a have a negative meaning: “not many / not much”, often “not enough”. Few and little alone are rather formal; in informal speech we prefer not many / not much.",
      table: [
        ["Positive (some)", "Negative (not enough)"],
        ["I have a few friends here.", "Few people understand him."],
        ["There’s a little milk left.", "There’s little hope of success."],
        ["Quite a few = a fairly large number", "Very few / very little = almost none"],
      ],
      examples: [
        { en: "I’ve got quite a few books on this subject. (many)" },
        { en: "Only a few people came. (a small number)" },
      ],
    },
    {
      title: "Fewer and less",
      en: "Fewer is the comparative of few (plural countable nouns); less is the comparative of little (uncountable nouns). In informal English, less is often used with plurals, but this is considered incorrect in formal writing.",
      examples: [
        { en: "There are fewer students this year." },
        { en: "I spend less money on clothes now." },
        { en: "Less than / fewer than: Fewer than 100 people came. / less than 10 kilos." },
        { en: "With numbers expressing amounts, less is normal: It costs less than 20 euros. / The journey takes less than three hours." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with few, a few, little, a little, fewer or less." },
      items: [
        { prompt: "I need ___ help with this. Can you spare a minute?", blanks: [["a little"]] },
        { prompt: "___ people know the real story. It’s a secret.", blanks: [["Few"]] },
        { prompt: "There were ___ accidents this year than last year.", blanks: [["fewer"]] },
        { prompt: "I’ve got ___ friends coming over tonight.", blanks: [["a few"]] },
        { prompt: "There’s very ___ time left. Hurry!", blanks: [["little"]] },
        { prompt: "You should eat ___ sugar.", blanks: [["less"]] },
        { prompt: "Quite ___ people complained about the noise.", blanks: [["a few"]] },
        { prompt: "He has ___ interest in politics. He never reads the news.", blanks: [["little"]] },
        { prompt: "___ than ten people came to the meeting.", blanks: [["Fewer"]] },
        { prompt: "Add ___ salt — just a pinch.", blanks: [["a little"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "Very ___ students failed the test. Almost all passed.", options: ["little", "few", "less", "a little"], answer: 1 },
        { prompt: "I have ___ money, so I can buy you a coffee.", options: ["little", "a little", "few", "a few"], answer: 1 },
        { prompt: "There are ___ cars on the road on Sundays.", options: ["less", "fewer", "little", "a little"], answer: 1 },
        { prompt: "We have ___ time left — only five minutes.", options: ["few", "little", "fewer", "a few"], answer: 1 },
        { prompt: "Can I ask you ___ questions?", options: ["a little", "a few", "few", "little"], answer: 1 },
        { prompt: "I drink ___ coffee than I used to.", options: ["fewer", "less", "few", "little"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "There were less people at the party than I expected.", answers: ["There were fewer people at the party than I expected."] },
        { prompt: "I have a little friends in this city.", answers: ["I have a few friends in this city."] },
        { prompt: "We have few milk.", answers: ["We have little milk.", "We have a little milk.", "We don’t have much milk."] },
        { prompt: "She made a few mistakes, so she failed. (not enough correct)", answers: ["She made quite a few mistakes, so she failed.", "She made a lot of mistakes, so she failed."] },
        { prompt: "Fewer than 5 kilos of sugar.", answers: ["Less than 5 kilos of sugar."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the word in brackets." },
      items: [
        { prompt: "There aren’t many people who know the answer. (few)", answers: ["Few people know the answer."] },
        { prompt: "I have some money, but not much. (a little)", answers: ["I have a little money."] },
        { prompt: "There were 100 students last year and 80 this year. (fewer)", answers: ["There are fewer students this year."] },
        { prompt: "I used to eat a lot of meat; now I eat less. (less)", answers: ["I eat less meat now.", "I eat less meat than I used to."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "have", "a", "few", "ideas."] },
        { words: ["There", "is", "little", "hope", "left."] },
        { words: ["We", "need", "fewer", "cars", "in the city."] },
        { words: ["Could", "I", "have", "a little", "more?"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Few people", "have ever seen this animal in the wild."],
        ["I speak a little", "Spanish, enough to order food."],
        ["There is little", "point in arguing."],
        ["This year, fewer tourists", "visited the island."],
        ["Quite a few people", "turned up, so the event was a success."],
      ],
    },
  ],
})
