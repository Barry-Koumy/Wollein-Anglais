import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 80,
  title: "Noun + noun: a bus driver, a headache",
  summary: { en: "Use noun + noun combinations (a bus driver, a tennis ball, a two-hour journey) where the first noun works like an adjective." },
  lesson: [
    {
      title: "Noun + noun",
      en: "We often use two nouns together. The first noun describes the second, like an adjective. The first noun is usually singular.",
      table: [
        ["Noun + noun", "Meaning"],
        ["a bus driver", "a person who drives a bus"],
        ["a coffee cup", "a cup for coffee"],
        ["a city centre", "the centre of a city"],
        ["a car door", "the door of a car"],
        ["a toothbrush", "a brush for teeth (singular tooth)"],
      ],
      examples: [
        { en: "Do you have a phone charger?" },
        { en: "I need some kitchen scissors." },
        { en: "Sometimes there are three nouns: a car park ticket, a winter sports holiday." },
      ],
    },
    {
      title: "Numbers + noun",
      en: "When a number and a noun come before another noun, the noun is singular and the words are joined with a hyphen.",
      examples: [
        { en: "a ten-pound note (not a ten-pounds note)" },
        { en: "a two-hour journey" },
        { en: "a five-year-old girl" },
        { en: "But: The journey took two hours. / The girl is five years old." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Write the noun + noun combination." },
      items: [
        { prompt: "a person who drives a taxi → a ___", blanks: [["taxi driver"]] },
        { prompt: "a ticket for the train → a ___", blanks: [["train ticket"]] },
        { prompt: "a shop that sells shoes → a ___", blanks: [["shoe shop"]] },
        { prompt: "a station for buses → a ___", blanks: [["bus station"]] },
        { prompt: "a race of five kilometres → a ___ race", blanks: [["five-kilometre", "five-kilometer", "5-kilometre"]] },
        { prompt: "a holiday that lasts two weeks → a ___ holiday", blanks: [["two-week"]] },
        { prompt: "a boy who is ten years old → a ___ boy", blanks: [["ten-year-old"]] },
        { prompt: "the key of the house → the ___", blanks: [["house key", "door key"]] },
        { prompt: "a cup for tea → a ___", blanks: [["teacup", "tea cup"]] },
        { prompt: "a match of football → a ___", blanks: [["football match"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I need to buy a ___.", options: ["shoes shop", "shoe shop", "shop shoes", "shop of shoes"], answer: 1 },
        { prompt: "It was a ___ flight.", options: ["three-hours", "three-hour", "three hours", "three hour’s"], answer: 1 },
        { prompt: "She’s a ___ girl.", options: ["six-years-old", "six-year-old", "six years old", "six-year-olds"], answer: 1 },
        { prompt: "Where’s the ___?", options: ["key of the car", "car key", "cars key", "key car"], answer: 1 },
        { prompt: "We stayed in a ___ hotel.", options: ["five-stars", "five-star", "five star’s", "five stars"], answer: 1 },
        { prompt: "He’s a ___ teacher.", options: ["maths’s", "maths", "math’s", "of maths"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I have a twenty-euros note.", answers: ["I have a twenty-euro note."] },
        { prompt: "She works in a shop of books.", answers: ["She works in a bookshop.", "She works in a book shop."] },
        { prompt: "It was a ten-minutes walk.", answers: ["It was a ten-minute walk."] },
        { prompt: "My brother is a drivers bus.", answers: ["My brother is a bus driver."] },
        { prompt: "We took a three-weeks holiday.", answers: ["We took a three-week holiday."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using a number + noun combination." },
      items: [
        { prompt: "The walk took twenty minutes. It was…", answers: ["It was a twenty-minute walk."] },
        { prompt: "The film lasted two hours. It was…", answers: ["It was a two-hour film."] },
        { prompt: "The building has ten floors. It’s…", answers: ["It’s a ten-floor building.", "It’s a ten-storey building."] },
        { prompt: "Her daughter is three years old. She has…", answers: ["She has a three-year-old daughter."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Where", "is", "the", "bus", "stop?"] },
        { words: ["It’s", "a", "four-hour", "drive."] },
        { words: ["I", "lost", "my", "phone", "charger."] },
        { words: ["She", "has", "a", "two-year-old", "son."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the parts to make noun + noun combinations." },
      pairs: [
        ["traffic", "lights"],
        ["credit", "card"],
        ["birthday", "party"],
        ["road", "sign"],
        ["alarm", "clock"],
      ],
    },
  ],
})
