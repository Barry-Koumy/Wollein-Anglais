import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 102,
  title: "So and such",
  summary: { en: "Use so + adjective/adverb and such (a/an) + adjective + noun to make a meaning stronger, often with that." },
  lesson: [
    {
      title: "So and such",
      en: "So and such make the meaning of an adjective stronger. We use so + adjective or adverb (without a noun), and such + (a/an) + adjective + noun.",
      table: [
        ["so", "such"],
        ["It was so hot.", "It was such a hot day."],
        ["She’s so kind.", "She’s such a kind person."],
        ["The food was so good.", "It was such good food. (uncountable: no a)"],
        ["They’re so nice.", "They’re such nice people. (plural: no a)"],
      ],
      examples: [
        { en: "I didn’t know it was such a long way." },
        { en: "Why are you so angry?" },
      ],
    },
    {
      title: "So… that / such… that",
      en: "We often use so / such… that to give the result.",
      examples: [
        { en: "The book was so good that I couldn’t put it down." },
        { en: "It was such a good book that I couldn’t put it down." },
        { en: "So much / so many / so little / so few + noun: There were so many people that we couldn’t get in." },
        { en: "Such a lot of is also possible: There were such a lot of people." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with so, such or such a." },
      items: [
        { prompt: "The weather was ___ nice that we ate outside.", blanks: [["so"]] },
        { prompt: "It was ___ lovely day that we went to the beach.", blanks: [["such a"]] },
        { prompt: "They are ___ friendly people.", blanks: [["such"]] },
        { prompt: "I’m ___ tired. I need to sleep.", blanks: [["so"]] },
        { prompt: "It was ___ terrible film that we left.", blanks: [["such a"]] },
        { prompt: "She speaks ___ quickly that I can’t understand her.", blanks: [["so"]] },
        { prompt: "We had ___ good time at the party.", blanks: [["such a"]] },
        { prompt: "There were ___ many people that I couldn’t move.", blanks: [["so"]] },
        { prompt: "I’ve never had ___ delicious food.", blanks: [["such"]] },
        { prompt: "Don’t be ___ silly!", blanks: [["so"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "The view was ___ beautiful.", options: ["such", "so", "such a", "so a"], answer: 1 },
        { prompt: "It’s ___ long time since we met.", options: ["so", "such a", "such", "so a"], answer: 1 },
        { prompt: "I’ve never seen ___ big dog.", options: ["so", "such a", "such", "so a"], answer: 1 },
        { prompt: "They have ___ beautiful children.", options: ["so", "such", "such a", "so a"], answer: 1 },
        { prompt: "There was ___ much traffic that we were late.", options: ["such", "so", "such a", "so a"], answer: 1 },
        { prompt: "It was ___ awful weather.", options: ["so", "such", "such an", "so an"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "It was so a good film.", answers: ["It was such a good film.", "The film was so good."] },
        { prompt: "She is such kind.", answers: ["She is so kind."] },
        { prompt: "They are such a nice people.", answers: ["They are such nice people."] },
        { prompt: "There were such many cars on the road.", answers: ["There were so many cars on the road."] },
        { prompt: "I had such an horrible day.", answers: ["I had such a horrible day."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using such or so." },
      items: [
        { prompt: "The day was so hot. (It was such…)", answers: ["It was such a hot day."] },
        { prompt: "She is such an interesting person. (She is so…)", answers: ["She is so interesting."] },
        { prompt: "The questions were so easy. (They were such…)", answers: ["They were such easy questions."] },
        { prompt: "It was such a cold night that we stayed in. (The night was so…)", answers: ["The night was so cold that we stayed in."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["It", "was", "such", "a", "beautiful", "day."] },
        { words: ["The", "test", "was", "so", "difficult."] },
        { words: ["We", "had", "such", "fun", "at the party."] },
        { words: ["I", "was", "so", "tired", "that", "I fell asleep."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The film was so funny", "that we couldn’t stop laughing."],
        ["It was such a long journey", "that we stopped twice."],
        ["He spoke so quietly", "that nobody heard him."],
        ["There was so much noise", "that I couldn’t think."],
        ["They’re such good friends", "that they go everywhere together."],
      ],
    },
  ],
})
