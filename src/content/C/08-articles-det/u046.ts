import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 46,
  title: "A/an, the and zero article (2): institutions, time and places",
  summary: { en: "Use articles with institutions (school, hospital, prison), meals, times, seasons, and place names." },
  lesson: [
    {
      title: "Institutions",
      en: "With school, university, college, hospital, prison, church, court, bed, work, we use no article when we refer to the main purpose of the place, and the when we refer to the building or a specific one.",
      table: [
        ["Main purpose (no article)", "Building / specific (the)"],
        ["She’s in hospital. (as a patient)", "I went to the hospital to visit her."],
        ["He was sent to prison.", "They visited the prison to interview prisoners."],
        ["The children are at school.", "The school has a new gym."],
      ],
      examples: [
        { en: "We say go to bed / be in bed, go to work / be at work, go home / be at home (no article)." },
      ],
    },
    {
      title: "Meals, times and seasons",
      en: "We usually use no article with meals, days, months, years, seasons and times of day after at and by. We use a/an or the when an adjective is added or a specific occasion is meant.",
      examples: [
        { en: "We have breakfast at seven." },
        { en: "That was a delicious lunch." },
        { en: "The dinner we had in Paris was unforgettable." },
        { en: "See you on Monday. / at night / by car / in spring (or in the spring)" },
      ],
    },
    {
      title: "Place names",
      en: "Most countries, cities, lakes, single mountains and streets have no article. We use the with plural names, republics, kingdoms, states, rivers, seas, oceans, mountain ranges and deserts.",
      table: [
        ["No article", "the"],
        ["France, London, Lake Geneva", "the United States, the UK, the Netherlands"],
        ["Mount Everest, Oxford Street", "the Alps, the Sahara, the Thames, the Pacific"],
      ],
      examples: [
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a, the or – (zero article: type – or 0)." },
      items: [
        { prompt: "My uncle is in ___ prison for robbery.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "We went to ___ prison to visit him.", blanks: [["the"]] },
        { prompt: "She goes to ___ church every Sunday.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "I usually have ___ lunch at one o’clock.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "We had ___ wonderful dinner on our anniversary.", blanks: [["a"]] },
        { prompt: "They live near ___ River Thames.", blanks: [["the"]] },
        { prompt: "Have you ever climbed ___ Mount Kilimanjaro?", blanks: [["–", "-", "0", "x"]] },
        { prompt: "I’d love to visit ___ Netherlands.", blanks: [["the"]] },
        { prompt: "They crossed ___ Sahara on camels.", blanks: [["the"]] },
        { prompt: "He’s still at ___ work.", blanks: [["–", "-", "0", "x"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "My mother was taken to ___ hospital last night.", options: ["the a", "–", "a the", "an"], answer: 1 },
        { prompt: "She lives in ___ United Kingdom.", options: ["–", "the", "a", "an"], answer: 1 },
        { prompt: "They went skiing in ___ Alps.", options: ["–", "the", "a", "an"], answer: 1 },
        { prompt: "I’m going to ___ bed now. Goodnight.", options: ["the", "–", "a", "my the"], answer: 1 },
        { prompt: "___ Lake Victoria is in Africa.", options: ["The", "–", "A", "An"], answer: 1 },
        { prompt: "We met ___ very cold winter.", options: ["in the", "in a", "in", "on"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I go to the bed at eleven.", answers: ["I go to bed at eleven."] },
        { prompt: "They swam in Atlantic.", answers: ["They swam in the Atlantic."] },
        { prompt: "We visited the Mount Fuji last year.", answers: ["We visited Mount Fuji last year."] },
        { prompt: "She is in the university studying law.", answers: ["She is at university studying law."] },
        { prompt: "I had the breakfast at 7.", answers: ["I had breakfast at 7."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite with or without the, as appropriate." },
      items: [
        { prompt: "Her son is a pupil there. (Her son goes to…)", answers: ["Her son goes to school."] },
        { prompt: "We visited the building of the church. It was old. (We visited…)", answers: ["We visited the church."] },
        { prompt: "He was a patient there for a week. (He was in…)", answers: ["He was in hospital for a week."] },
        { prompt: "We ate the meal in the evening. (We had…)", answers: ["We had dinner in the evening."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She", "was", "in", "hospital", "for a week."] },
        { words: ["They", "live", "in", "the", "United States."] },
        { words: ["We", "had", "a", "lovely", "lunch."] },
        { words: ["I", "went", "to", "bed", "early."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["He was sent to prison", "for five years."],
        ["The Nile flows", "into the Mediterranean."],
        ["My children go to school", "by bus."],
        ["We had a delicious breakfast", "at the hotel."],
        ["They spent their honeymoon in", "the Maldives."],
      ],
    },
  ],
})
