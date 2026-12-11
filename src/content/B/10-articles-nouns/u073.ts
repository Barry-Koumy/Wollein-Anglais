import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 73,
  title: "The (1): unique things and fixed expressions",
  summary: { en: "Use the with things that are unique (the sun, the world), in fixed expressions (the cinema, the sea) and with superlatives." },
  lesson: [
    {
      title: "The with unique things",
      en: "We use the when there is only one of something: the sun, the moon, the world, the sky, the sea, the ground, the environment, the internet. We say a/an + adjective + noun to describe a type: a full moon, a blue sky.",
      examples: [
        { en: "The sun rises in the east." },
        { en: "We should protect the environment." },
        { en: "There was a full moon last night." },
      ],
    },
    {
      title: "Fixed expressions with and without the",
      en: "Many everyday expressions always take the, while others never do. It is best to learn them as fixed phrases.",
      table: [
        ["With the", "Without the"],
        ["go to the cinema / the theatre", "watch television / TV"],
        ["listen to the radio", "have breakfast / lunch / dinner"],
        ["the same, the first, the last, the next (in a sequence)", "next week, last month (relative to now)"],
        ["the beginning, the end, the top, the middle", "at home, at work, by bus"],
      ],
      examples: [
        { en: "We had dinner and then went to the theatre." },
        { en: "What did you do last weekend? / The next day it rained." },
        { en: "Superlatives take the: It was the best day of my life." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the or – (no article: type – or 0)." },
      items: [
        { prompt: "___ moon goes round ___ earth.", blanks: [["The"], ["the"]] },
        { prompt: "I watched ___ TV all evening.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "Let’s go to ___ cinema tonight.", blanks: [["the"]] },
        { prompt: "What did you have for ___ breakfast?", blanks: [["–", "-", "0", "x"]] },
        { prompt: "It was ___ best holiday I’ve ever had.", blanks: [["the"]] },
        { prompt: "I’ll see you ___ next week.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "She’s ___ tallest girl in the class.", blanks: [["the"]] },
        { prompt: "I heard it on ___ radio.", blanks: [["the"]] },
        { prompt: "We’re going to ___ theatre on Saturday.", blanks: [["the"]] },
        { prompt: "He reached ___ top of the mountain.", blanks: [["the"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "Look at ___ sky!", options: ["a", "the", "–", "an"], answer: 1 },
        { prompt: "We usually have ___ lunch at one.", options: ["the", "–", "a", "an"], answer: 1 },
        { prompt: "I don’t watch ___ television much.", options: ["the", "–", "a", "an"], answer: 1 },
        { prompt: "Have you seen ___ new film by that director?", options: ["a", "the", "–", "an"], answer: 1 },
        { prompt: "She went to Paris ___ last year.", options: ["the", "–", "a", "in the"], answer: 1 },
        { prompt: "It’s ___ same as before.", options: ["a", "the", "–", "an"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I like watching the TV in the evening.", answers: ["I like watching TV in the evening."] },
        { prompt: "We had a dinner at nine.", answers: ["We had dinner at nine."] },
        { prompt: "Sun is very hot today.", answers: ["The sun is very hot today."] },
        { prompt: "He is best player in the team.", answers: ["He is the best player in the team.", "He’s the best player in the team."] },
        { prompt: "I’ll call you the next week.", answers: ["I’ll call you next week."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite with the correct article." },
      items: [
        { prompt: "Let’s go to cinema.", answers: ["Let’s go to the cinema."] },
        { prompt: "I love listening to radio.", answers: ["I love listening to the radio."] },
        { prompt: "She is cleverest student in her year.", answers: ["She is the cleverest student in her year."] },
        { prompt: "We should all protect environment.", answers: ["We should all protect the environment."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["The", "earth", "goes", "round", "the sun."] },
        { words: ["What", "did", "you", "have", "for dinner?"] },
        { words: ["She’s", "the", "best", "swimmer", "in the club."] },
        { words: ["We", "went", "to", "the", "theatre."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["We swam in", "the sea."],
        ["I’ll see you", "next Tuesday."],
        ["There was a beautiful", "full moon."],
        ["We sat at the back", "of the cinema."],
        ["It was the funniest film", "I’ve ever seen."],
      ],
    },
  ],
})
