import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 41,
  title: "Subject–verb agreement (2): quantities, pairs and plural-looking nouns",
  summary: { en: "Choose verb agreement with quantities and measurements, nouns in pairs (trousers), and plural-looking singular nouns (news, physics, means)." },
  lesson: [
    {
      title: "Quantities, amounts and measurements",
      en: "When we talk about a sum of money, a period of time, a distance or a weight as a single amount, we use a singular verb, even if the noun is plural.",
      examples: [
        { en: "Ten euros is too much for a coffee." },
        { en: "Three weeks is a long time to wait." },
        { en: "Fifty kilometres is quite a long way to walk." },
        { en: "A number of + plural noun takes a plural verb (a number of people are…). The number of + plural noun takes a singular verb (the number of people is…)." },
        { en: "A majority of / a lot of + plural noun: plural verb; + uncountable noun: singular verb." },
      ],
    },
    {
      title: "Plural-looking nouns and pairs",
      en: "Some nouns ending in -s are singular: news, physics, mathematics, economics, athletics, measles, means, series, species (singular and plural). Nouns for things with two parts are plural: trousers, jeans, glasses, scissors, pyjamas.",
      table: [
        ["Singular verb", "Plural verb"],
        ["The news is good.", "My jeans are too tight."],
        ["Mathematics is my favourite subject.", "These scissors aren’t sharp."],
        ["Economics was hard at first.", "Your glasses are on the table."],
      ],
      examples: [
        { en: "With a pair of, we use a singular verb: A pair of scissors is in the drawer." },
        { en: "Means, series and species can be singular or plural: This species is rare. / These species are rare." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with is or are, was or were." },
      items: [
        { prompt: "The news ___ very surprising.", blanks: [["is", "was"]] },
        { prompt: "My new trousers ___ too long.", blanks: [["are", "were"]] },
        { prompt: "Two hours ___ not enough time to see the museum.", blanks: [["is", "was"]] },
        { prompt: "Physics ___ my best subject at school.", blanks: [["is", "was"]] },
        { prompt: "A number of students ___ absent today.", blanks: [["are", "were"]] },
        { prompt: "The number of students ___ increasing.", blanks: [["is"]] },
        { prompt: "Where ___ my glasses?", blanks: [["are"]] },
        { prompt: "A pair of scissors ___ in the top drawer.", blanks: [["is"]] },
        { prompt: "Twenty euros ___ a fair price.", blanks: [["is"]] },
        { prompt: "Athletics ___ very popular in Kenya.", blanks: [["is"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "The news ___ on at 9.", options: ["are", "is", "have", "were being"], answer: 1 },
        { prompt: "Your jeans ___ dirty.", options: ["is", "are", "has", "was being"], answer: 1 },
        { prompt: "Economics ___ a difficult subject.", options: ["are", "is", "were", "have"], answer: 1 },
        { prompt: "Five kilometres ___ a long way for a child.", options: ["are", "is", "were", "have"], answer: 1 },
        { prompt: "The number of cars ___ risen.", options: ["have", "has", "are", "were"], answer: 1 },
        { prompt: "These scissors ___ blunt.", options: ["is", "are", "was", "has"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "The news are bad, I’m afraid.", answers: ["The news is bad, I’m afraid."] },
        { prompt: "My pyjamas is in the wash.", answers: ["My pyjamas are in the wash."] },
        { prompt: "Mathematics are my favourite subject.", answers: ["Mathematics is my favourite subject."] },
        { prompt: "A number of people has complained.", answers: ["A number of people have complained."] },
        { prompt: "Ten years are a long time.", answers: ["Ten years is a long time."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the words in brackets." },
      items: [
        { prompt: "These trousers are torn. (This pair of…)", answers: ["This pair of trousers is torn."] },
        { prompt: "Many complaints have been received. (A number of…)", answers: ["A number of complaints have been received."] },
        { prompt: "How many visitors are there? It’s rising. (The number of…)", answers: ["The number of visitors is rising."] },
        { prompt: "I need two weeks. That’s enough. (Two weeks…)", answers: ["Two weeks is enough."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["The", "news", "is", "not", "good."] },
        { words: ["My", "glasses", "are", "on", "the table."] },
        { words: ["Physics", "is", "a", "fascinating", "subject."] },
        { words: ["A", "number", "of", "people", "have left."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Linguistics is", "the study of language."],
        ["These shorts are", "too big for me."],
        ["A thousand pounds is", "a lot of money."],
        ["The number of tourists has", "doubled this year."],
        ["A number of shops have", "closed recently."],
      ],
    },
  ],
})
