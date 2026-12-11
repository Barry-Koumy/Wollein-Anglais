import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 75,
  title: "The (3): general and specific — children or the children?",
  summary: { en: "Use no article for things in general (children, music) and the for particular things (the children in my class)." },
  lesson: [
    {
      title: "General meaning: no article",
      en: "When we talk about things or people in general, we use plural or uncountable nouns without the.",
      examples: [
        { en: "I love music." },
        { en: "Children learn quickly." },
        { en: "Life is complicated." },
        { en: "I’m afraid of dogs." },
        { en: "Crime is a big problem in many cities." },
      ],
    },
    {
      title: "Specific meaning: the",
      en: "When we mean particular things or people, we use the.",
      table: [
        ["General (no the)", "Specific (the)"],
        ["I like music.", "The music in this café is too loud."],
        ["Children need love.", "The children in my class are very noisy."],
        ["Vegetables are good for you.", "The vegetables in this soup are fresh."],
        ["History is interesting.", "The history of this town is interesting."],
      ],
      examples: [
        { en: "Do you like jazz? / Did you like the jazz at the concert?" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the or – (no article: type – or 0)." },
      items: [
        { prompt: "I don’t like ___ coffee very much.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "___ coffee we had at the hotel was excellent.", blanks: [["The"]] },
        { prompt: "___ dogs are friendly animals.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "___ dogs next door bark all night.", blanks: [["The"]] },
        { prompt: "She’s interested in ___ art.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "Did you enjoy ___ music at the party?", blanks: [["the"]] },
        { prompt: "___ life is too short to waste time.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "___ people in this town are very helpful.", blanks: [["The"]] },
        { prompt: "I’m afraid of ___ snakes.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "Who painted ___ pictures in this room?", blanks: [["the"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "___ is important for everybody.", options: ["The education", "Education", "An education", "Educations"], answer: 1 },
        { prompt: "___ in this restaurant is delicious.", options: ["Food", "The food", "A food", "Foods"], answer: 1 },
        { prompt: "I hate ___.", options: ["the violence", "violence", "a violence", "violences"], answer: 1 },
        { prompt: "___ of the Roman Empire is fascinating.", options: ["History", "The history", "A history", "Histories"], answer: 1 },
        { prompt: "Do you believe in ___?", options: ["the ghosts", "ghosts", "a ghosts", "ghost"], answer: 1 },
        { prompt: "___ who live next door are from Spain.", options: ["People", "The people", "A people", "Peoples"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "The life is beautiful.", answers: ["Life is beautiful."] },
        { prompt: "I love the nature.", answers: ["I love nature."] },
        { prompt: "Water in this lake is very cold.", answers: ["The water in this lake is very cold."] },
        { prompt: "The cats are independent animals. (in general)", answers: ["Cats are independent animals."] },
        { prompt: "I didn’t like food we had last night.", answers: ["I didn’t like the food we had last night."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Make the sentence specific by adding the and the phrase in brackets." },
      items: [
        { prompt: "Students are very polite. (in my class)", answers: ["The students in my class are very polite."] },
        { prompt: "Music is too loud. (in this bar)", answers: ["The music in this bar is too loud."] },
        { prompt: "Flowers smell lovely. (in your garden)", answers: ["The flowers in your garden smell lovely."] },
        { prompt: "Food was terrible. (at the hotel)", answers: ["The food at the hotel was terrible."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I’m", "not", "interested", "in", "politics."] },
        { words: ["The", "food", "here", "is", "great."] },
        { words: ["Money", "doesn’t", "buy", "happiness."] },
        { words: ["The", "children", "are", "in the garden."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I love reading", "books about history."],
        ["The books on that shelf", "belong to my father."],
        ["Water", "boils at 100 °C."],
        ["The water in this bottle", "tastes strange."],
        ["Fresh air", "is good for you."],
      ],
    },
  ],
})
