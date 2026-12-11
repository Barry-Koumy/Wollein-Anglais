import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 77,
  title: "Place names with and without the (1)",
  summary: { en: "Learn when to use the with names of people, places, continents, countries, lakes and mountains." },
  lesson: [
    {
      title: "Names without the",
      en: "We don’t normally use the with names of people, most places, continents, countries, states, cities, streets, single mountains, islands and lakes.",
      table: [
        ["Type", "Example"],
        ["continents", "Africa, Asia, Europe"],
        ["countries / states", "France, Japan, Texas"],
        ["cities / towns", "Rome, Cairo"],
        ["mountains / islands / lakes", "Everest, Sicily, Lake Geneva"],
      ],
      examples: [
        { en: "Mount Fuji is in Japan." },
        { en: "We spent a week in Corsica." },
      ],
    },
    {
      title: "Names with the",
      en: "We use the with names that include republic, kingdom, states, union; with plural names; and with the names of oceans, seas, rivers, canals, deserts and mountain ranges, and groups of islands.",
      table: [
        ["Type", "Example"],
        ["republic, kingdom, states", "the Czech Republic, the United Kingdom, the USA"],
        ["plural names", "the Netherlands, the Philippines"],
        ["oceans, seas, rivers, canals", "the Atlantic, the Mediterranean, the Nile, the Panama Canal"],
        ["deserts, mountain ranges, island groups", "the Sahara, the Alps, the Canary Islands"],
      ],
      examples: [
        { en: "We sailed across the Pacific." },
        { en: "Places with of usually take the: the north of England, the Gulf of Mexico." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the or – (no article: type – or 0)." },
      items: [
        { prompt: "___ Nile is the longest river in Africa.", blanks: [["The"]] },
        { prompt: "She was born in ___ Canada.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "We went skiing in ___ Alps.", blanks: [["the"]] },
        { prompt: "___ Mount Everest is in ___ Himalayas.", blanks: [["–", "-", "0", "x"], ["the"]] },
        { prompt: "They live in ___ United States.", blanks: [["the"]] },
        { prompt: "___ Lake Victoria is in East Africa.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "We flew over ___ Atlantic Ocean.", blanks: [["the"]] },
        { prompt: "I’ve never been to ___ Asia.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "___ Sahara is the largest hot desert.", blanks: [["The"]] },
        { prompt: "She’s from ___ Philippines.", blanks: [["the"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "Have you ever been to ___ Italy?", options: ["the", "–", "a", "an"], answer: 1 },
        { prompt: "___ Mediterranean Sea is warm in summer.", options: ["–", "The", "A", "An"], answer: 1 },
        { prompt: "They climbed ___ Kilimanjaro.", options: ["the", "–", "a", "an"], answer: 1 },
        { prompt: "We visited ___ Netherlands last year.", options: ["–", "the", "a", "an"], answer: 1 },
        { prompt: "Paris is in ___ north of France.", options: ["–", "the", "a", "an"], answer: 1 },
        { prompt: "___ Amazon flows through Brazil.", options: ["–", "The", "A", "An"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I’d love to visit the Japan.", answers: ["I’d love to visit Japan."] },
        { prompt: "We swam in Pacific.", answers: ["We swam in the Pacific."] },
        { prompt: "She lives in the United Kingdom of England.", answers: ["She lives in the United Kingdom.", "She lives in England."] },
        { prompt: "They went hiking in Rocky Mountains.", answers: ["They went hiking in the Rocky Mountains."] },
        { prompt: "The Lake Como is beautiful.", answers: ["Lake Como is beautiful."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite with the correct use of the." },
      items: [
        { prompt: "We went to Canary Islands.", answers: ["We went to the Canary Islands."] },
        { prompt: "Thames flows through London.", answers: ["The Thames flows through London."] },
        { prompt: "She is from the Brazil.", answers: ["She is from Brazil."] },
        { prompt: "He crossed Sahara by camel.", answers: ["He crossed the Sahara by camel."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["The", "Danube", "flows", "through", "Vienna."] },
        { words: ["We", "went", "climbing", "in", "the Andes."] },
        { words: ["Lake Titicaca", "is", "in", "South America."] },
        { words: ["She", "lives", "in", "the Czech Republic."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the names with the type of place." },
      pairs: [
        ["the Andes", "a mountain range"],
        ["the Gobi", "a desert"],
        ["the Seine", "a river"],
        ["the Bahamas", "a group of islands"],
        ["the Indian Ocean", "an ocean"],
      ],
    },
  ],
})
