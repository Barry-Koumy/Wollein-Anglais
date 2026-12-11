import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 76,
  title: "The (4): the + adjective, species and inventions",
  summary: { en: "Use the + singular noun for a type of animal or invention, the + adjective for groups of people, and the + nationality words." },
  lesson: [
    {
      title: "The + singular noun for a type",
      en: "We can use the + singular countable noun to talk about a type of animal, plant or machine in general, especially in scientific or formal writing. We also say the + musical instrument when we play it.",
      examples: [
        { en: "The tiger is in danger of extinction. (= tigers in general)" },
        { en: "Who invented the telephone?" },
        { en: "The smartphone has changed our lives." },
        { en: "Can you play the guitar?" },
      ],
    },
    {
      title: "The + adjective for groups of people",
      en: "We use the + adjective (without a noun) to talk about groups of people: the rich, the poor, the young, the old, the elderly, the sick, the homeless, the unemployed, the disabled. The meaning is plural.",
      table: [
        ["Expression", "Meaning"],
        ["the rich", "rich people"],
        ["the unemployed", "people without jobs"],
        ["the elderly", "old people"],
      ],
      examples: [
        { en: "The rich are getting richer." },
        { en: "We should do more to help the homeless." },
      ],
    },
    {
      title: "The + nationality",
      en: "For nationality adjectives ending in -sh, -ch, -ese, -ss we use the + adjective to mean the people: the French, the British, the Chinese, the Swiss. Others use a plural noun: the Brazilians, the Italians, the Turks.",
      examples: [
        { en: "The Japanese are famous for their technology." },
        { en: "The Mexicans celebrate the Day of the Dead." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the + a word from the brackets." },
      items: [
        { prompt: "___ (rich) don’t always pay enough tax.", blanks: [["The rich"]] },
        { prompt: "Can you play ___ (piano)?", blanks: [["the piano"]] },
        { prompt: "___ (whale) is the largest animal in the world.", blanks: [["The whale"]] },
        { prompt: "The government should help ___ (poor).", blanks: [["the poor"]] },
        { prompt: "___ (French) are famous for their cheese.", blanks: [["The French"]] },
        { prompt: "Who invented ___ (wheel)?", blanks: [["the wheel"]] },
        { prompt: "This organisation helps ___ (homeless).", blanks: [["the homeless"]] },
        { prompt: "___ (elderly) often feel lonely.", blanks: [["The elderly"]] },
        { prompt: "___ (Swiss) have four official languages.", blanks: [["The Swiss"]] },
        { prompt: "___ (computer) has changed the way we work.", blanks: [["The computer"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "___ are getting poorer.", options: ["Poors", "The poor", "The poors", "Poor"], answer: 1 },
        { prompt: "She plays ___ in an orchestra.", options: ["violin", "the violin", "a violin music", "violins the"], answer: 1 },
        { prompt: "___ is a very intelligent animal.", options: ["Dolphin", "The dolphin", "A dolphins", "Dolphins the"], answer: 1 },
        { prompt: "___ love football.", options: ["The Brazilian", "The Brazilians", "Brazilian", "The Brazil"], answer: 1 },
        { prompt: "We need more facilities for ___.", options: ["disabled", "the disabled", "the disableds", "disabled people the"], answer: 1 },
        { prompt: "___ drink a lot of tea.", options: ["English", "The English", "The Englishes", "Englishmans"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "The rich is very powerful.", answers: ["The rich are very powerful."] },
        { prompt: "My brother plays drums in a band.", answers: ["My brother plays the drums in a band."] },
        { prompt: "The unemployeds need help.", answers: ["The unemployed need help."] },
        { prompt: "Who invented camera?", answers: ["Who invented the camera?"] },
        { prompt: "The Chinese is very hard-working.", answers: ["The Chinese are very hard-working."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the + adjective." },
      items: [
        { prompt: "Young people often have different values.", answers: ["The young often have different values."] },
        { prompt: "Sick people need care.", answers: ["The sick need care."] },
        { prompt: "People without jobs are looking for work.", answers: ["The unemployed are looking for work."] },
        { prompt: "People from Spain eat dinner late.", answers: ["The Spanish eat dinner late."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["The", "cheetah", "is", "very", "fast."] },
        { words: ["Who", "invented", "the", "light bulb?"] },
        { words: ["The", "old", "deserve", "respect."] },
        { words: ["The", "Dutch", "love", "cycling."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the groups with their meanings." },
      pairs: [
        ["the homeless", "people without a place to live"],
        ["the elderly", "old people"],
        ["the injured", "people who have been hurt"],
        ["the unemployed", "people without a job"],
        ["the wealthy", "people with a lot of money"],
      ],
    },
  ],
})
