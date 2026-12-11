import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 87,
  title: "Much, many, little, few, a lot, plenty",
  summary: { en: "Use much / many / a lot of / plenty of for large quantities and little / a little / few / a few for small quantities." },
  lesson: [
    {
      title: "Much, many, a lot of, plenty of",
      en: "Much + uncountable, many + plural countable. Much and many are most common in negatives and questions. In positive sentences we usually say a lot of / lots of. Plenty of = more than enough.",
      table: [
        ["uncountable", "countable plural"],
        ["much time / How much money?", "many friends / How many people?"],
        ["a lot of / lots of / plenty of + both", "a lot of / lots of / plenty of + both"],
      ],
      examples: [
        { en: "We didn’t spend much money." },
        { en: "Do you have many friends here?" },
        { en: "There’s a lot of traffic today." },
        { en: "Take your time. We have plenty of time." },
      ],
    },
    {
      title: "Little, a little, few, a few",
      en: "Little + uncountable, few + plural countable. A little / a few = some, a small amount (positive idea). Little / few without a = not much, not many (negative idea, often “not enough”).",
      table: [
        ["positive (some)", "negative (not enough)"],
        ["I have a little money, so we can buy lunch.", "I have little money. I can’t afford it."],
        ["She has a few friends.", "She has few friends. She’s lonely."],
      ],
      examples: [
        { en: "Only a few people came." },
        { en: "There was very little rain this summer." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with much, many, a lot of, little, a little, few or a few." },
      items: [
        { prompt: "How ___ sugar do you take?", blanks: [["much"]] },
        { prompt: "How ___ people were at the meeting?", blanks: [["many"]] },
        { prompt: "I need ___ help with this box. Can you lend a hand?", blanks: [["a little"]] },
        { prompt: "He has very ___ friends. He’s quite lonely.", blanks: [["few"]] },
        { prompt: "We have ___ time, so let’s have a coffee.", blanks: [["a little", "plenty of", "a lot of"]] },
        { prompt: "There weren’t ___ cars on the road.", blanks: [["many"]] },
        { prompt: "I’ve got ___ questions for you.", blanks: [["a few", "a lot of"]] },
        { prompt: "There’s ___ hope of finding them alive. It’s very unlikely.", blanks: [["little"]] },
        { prompt: "She has ___ money — she’s very rich.", blanks: [["a lot of", "lots of", "plenty of"]] },
        { prompt: "Can you wait ___ minutes?", blanks: [["a few"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I don’t have ___ free time.", options: ["many", "much", "a few", "few"], answer: 1 },
        { prompt: "There are ___ good restaurants in this street.", options: ["much", "a lot of", "a little", "little"], answer: 1 },
        { prompt: "Hurry! There’s ___ time left.", options: ["few", "little", "a few", "many"], answer: 1 },
        { prompt: "I have ___ friends in Paris, so I won’t be lonely.", options: ["few", "a few", "little", "a little"], answer: 1 },
        { prompt: "How ___ eggs do we need?", options: ["much", "many", "a lot", "little"], answer: 1 },
        { prompt: "Don’t worry, we have ___ food for everyone.", options: ["many", "plenty of", "a few", "few"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "How many money do you have?", answers: ["How much money do you have?"] },
        { prompt: "There is much people here.", answers: ["There are a lot of people here.", "There are many people here."] },
        { prompt: "I have a few time.", answers: ["I have a little time."] },
        { prompt: "She made little mistakes, so she got a great score.", answers: ["She made few mistakes, so she got a great score."] },
        { prompt: "We don’t have much chairs.", answers: ["We don’t have many chairs."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite with the word in brackets." },
      items: [
        { prompt: "There aren’t many people here. (few)", answers: ["There are few people here."] },
        { prompt: "I don’t have much money, but I have some. (a little)", answers: ["I have a little money."] },
        { prompt: "We have more than enough time. (plenty of)", answers: ["We have plenty of time."] },
        { prompt: "She has some good ideas. (a few)", answers: ["She has a few good ideas."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["How", "many", "languages", "do", "you speak?"] },
        { words: ["There", "is", "very", "little", "time left."] },
        { words: ["I", "need", "a", "few", "more minutes."] },
        { words: ["We", "have", "plenty", "of", "chairs."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I only know a few", "words of Greek."],
        ["There’s very little", "milk left. Can you buy some?"],
        ["How much", "does this cost?"],
        ["We’ve got plenty of", "food, so invite more people."],
        ["Few people", "remember his name today."],
      ],
    },
  ],
})
