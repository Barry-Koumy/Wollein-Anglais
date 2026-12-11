import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 50,
  title: "Much, many, a lot of, lots of: style and register",
  summary: { en: "Choose between much, many, a lot of, lots of and plenty of according to register (formal / informal) and sentence type." },
  lesson: [
    {
      title: "In positive sentences",
      en: "In informal positive sentences we usually use a lot of, lots of or plenty of rather than much and many. Much and many in positive sentences sound formal, but they are normal after too, so, as and very.",
      table: [
        ["Informal positive", "Formal positive / after too, so, as"],
        ["We’ve got a lot of time.", "Much time was wasted on the project."],
        ["There were lots of people.", "Many people believe that…"],
        ["There’s plenty of food.", "There were too many people."],
      ],
      examples: [
        { en: "Much has been written about this topic. (formal)" },
        { en: "I’ve got so much work to do!" },
      ],
    },
    {
      title: "In negatives and questions",
      en: "Much and many are normal in negatives and questions in all styles. A lot of is also possible.",
      examples: [
        { en: "I don’t have much money. / I don’t have a lot of money." },
        { en: "Did you take many photos?" },
        { en: "Is there much traffic?" },
      ],
    },
    {
      title: "As pronouns and adverbs",
      en: "Much and many can be used without a noun. A lot (without of) is used as a pronoun and an adverb. Much as an adverb is mostly used in negatives and questions, and with very / so / too.",
      examples: [
        { en: "“Was there any food left?” “Not much.”" },
        { en: "I like her a lot. (not I like her much in positive sentences)" },
        { en: "Thanks very much." },
        { en: "Plenty means “more than enough”: Don’t buy more milk — we’ve got plenty." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with much, many, a lot (of) or plenty (of)." },
      items: [
        { prompt: "There were ___ people at the party. (informal)", blanks: [["a lot of", "lots of", "plenty of"]] },
        { prompt: "I don’t have ___ time today.", blanks: [["much", "a lot of"]] },
        { prompt: "How ___ children do you have?", blanks: [["many"]] },
        { prompt: "___ research has been done on this topic. (formal)", blanks: [["Much"]] },
        { prompt: "I like this song ___.", blanks: [["a lot", "very much"]] },
        { prompt: "There’s ___ room in the car. Don’t worry.", blanks: [["plenty of"]] },
        { prompt: "I’ve got too ___ things to do.", blanks: [["many"]] },
        { prompt: "Thank you very ___.", blanks: [["much"]] },
        { prompt: "“Did you buy any cheese?” “Not ___.”", blanks: [["much"]] },
        { prompt: "___ experts believe that the climate is changing. (formal)", blanks: [["Many"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the more appropriate option." },
      items: [
        { prompt: "I really like her ___.", options: ["much", "a lot", "many", "plenty"], answer: 1 },
        { prompt: "We have ___ time. No need to rush.", options: ["many", "plenty of", "much of", "a lot"], answer: 1 },
        { prompt: "There isn’t ___ milk in the fridge.", options: ["many", "much", "plenty", "a lots of"], answer: 1 },
        { prompt: "I’ve got so ___ homework!", options: ["many", "much", "a lot of", "lots"], answer: 1 },
        { prompt: "___ has been said about the decision. (formal)", options: ["A lot", "Much", "Many", "Plenty"], answer: 1 },
        { prompt: "How ___ does it cost?", options: ["many", "much", "a lot", "plenty"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I like very much chocolate.", answers: ["I like chocolate very much.", "I like chocolate a lot."] },
        { prompt: "There were much people at the concert.", answers: ["There were a lot of people at the concert.", "There were many people at the concert."] },
        { prompt: "We have plenty time.", answers: ["We have plenty of time."] },
        { prompt: "She has a lot friends.", answers: ["She has a lot of friends."] },
        { prompt: "I enjoyed the film much.", answers: ["I enjoyed the film very much.", "I enjoyed the film a lot."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite in a more formal style using much or many." },
      items: [
        { prompt: "A lot of people believe that the law is unfair.", answers: ["Many people believe that the law is unfair."] },
        { prompt: "A lot of money was spent on the project.", answers: ["Much money was spent on the project."] },
        { prompt: "Lots of experts agree.", answers: ["Many experts agree."] },
        { prompt: "A lot of time has been wasted.", answers: ["Much time has been wasted."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["We", "don’t", "have", "much", "time."] },
        { words: ["There", "were", "a", "lot", "of people."] },
        { words: ["I", "enjoyed", "it", "very", "much."] },
        { words: ["We’ve", "got", "plenty", "of", "food."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Don’t buy more bread —", "we’ve got plenty."],
        ["Much of the city", "was destroyed in the earthquake."],
        ["I don’t eat", "much meat."],
        ["There were too many", "people on the bus."],
        ["I miss you", "a lot."],
      ],
    },
  ],
})
