import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 43,
  title: "Compound nouns and complex noun phrases",
  summary: { en: "Form compound nouns (a car park, a two-hour meeting) and build complex noun phrases with adjectives, nouns, prepositional phrases and clauses." },
  lesson: [
    {
      title: "Compound nouns",
      en: "A compound noun combines two (or more) nouns. The first noun works like an adjective and is usually singular, even if the meaning is plural. Numbers + noun used before another noun are hyphenated and singular.",
      table: [
        ["Compound", "Meaning"],
        ["a bus stop / a toothbrush", "a stop for buses / a brush for teeth"],
        ["a shoe shop", "a shop that sells shoes (not shoes shop)"],
        ["a ten-minute walk", "a walk that takes ten minutes"],
        ["a five-year-old boy", "a boy who is five years old"],
      ],
      examples: [
        { en: "Some plural first nouns are used: sports car, clothes shop, savings account, arms dealer." },
        { en: "Compare: a coffee cup (a cup for coffee) / a cup of coffee (a cup full of coffee)." },
      ],
    },
    {
      title: "Complex noun phrases",
      en: "In academic and news writing, information is often packed into long noun phrases. A noun can be modified before it (adjectives, nouns) and after it (prepositional phrases, relative clauses, -ing / -ed clauses, to-infinitives).",
      examples: [
        { en: "a significant increase in the number of young people living alone" },
        { en: "the government’s new five-year plan to reduce air pollution in cities" },
        { en: "recent research carried out by scientists at Oxford University" },
        { en: "Long noun phrases can often replace whole clauses: Because prices rose quickly… → The rapid rise in prices…" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete the compound nouns." },
      items: [
        { prompt: "A shop that sells books is a ___.", blanks: [["bookshop", "book shop"]] },
        { prompt: "A walk that takes twenty minutes is a twenty-___ walk.", blanks: [["minute"]] },
        { prompt: "A girl who is ten years old is a ten-___-old girl.", blanks: [["year"]] },
        { prompt: "A place where you park cars is a car ___.", blanks: [["park"]] },
        { prompt: "A brush for your teeth is a ___.", blanks: [["toothbrush"]] },
        { prompt: "A trip lasting three days is a ___ trip.", blanks: [["three-day"]] },
        { prompt: "A note of five pounds is a five-___ note.", blanks: [["pound"]] },
        { prompt: "A key for a door is a ___ key.", blanks: [["door"]] },
        { prompt: "A manager of a bank is a bank ___.", blanks: [["manager"]] },
        { prompt: "A cup used for drinking tea is a ___ cup.", blanks: [["tea"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "We went on a ___ holiday.", options: ["two-weeks", "two-week", "two weeks’s", "two-weeks’"], answer: 1 },
        { prompt: "She works in a ___ shop.", options: ["shoes", "shoe", "shoe’s", "shoes’"], answer: 1 },
        { prompt: "I’d like a ___, please. (a cup full of coffee)", options: ["coffee cup", "cup of coffee", "coffee’s cup", "coffees cup"], answer: 1 },
        { prompt: "It’s a ___ drive from here.", options: ["three-hours", "three-hour", "three hour’s", "three-hours’"], answer: 1 },
        { prompt: "He has a ___ son.", options: ["six-years-old", "six-year-old", "six-year-olds", "six years-old"], answer: 1 },
        { prompt: "We met at the ___.", options: ["stop bus", "bus stop", "bus’s stop", "buses stop"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "We stayed in a five-stars hotel.", answers: ["We stayed in a five-star hotel."] },
        { prompt: "She has a three-years-old daughter.", answers: ["She has a three-year-old daughter."] },
        { prompt: "I bought it at the shoes shop.", answers: ["I bought it at the shoe shop."] },
        { prompt: "It was a ten-kilometres race.", answers: ["It was a ten-kilometre race."] },
        { prompt: "He works in a books shop.", answers: ["He works in a book shop.", "He works in a bookshop."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using a compound noun or a complex noun phrase." },
      items: [
        { prompt: "The journey took four hours. (It was a…)", answers: ["It was a four-hour journey."] },
        { prompt: "a programme on television", answers: ["a television programme", "a TV programme"] },
        { prompt: "The flat has two bedrooms. (It’s a…)", answers: ["It’s a two-bedroom flat."] },
        { prompt: "Prices rose sharply. This worried everyone. (The sharp rise…)", answers: ["The sharp rise in prices worried everyone."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["It’s", "a", "ten-minute", "walk", "from here."] },
        { words: ["She", "has", "a", "two-year-old", "son."] },
        { words: ["We", "need", "a", "new", "washing machine."] },
        { words: ["There", "has", "been", "a", "rise", "in unemployment."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the compound nouns with their meanings." },
      pairs: [
        ["a wine glass", "a glass for drinking wine"],
        ["a glass of wine", "a glass containing wine"],
        ["a sports car", "a fast car designed for driving fun"],
        ["a credit card", "a card used to buy things on credit"],
        ["a fire alarm", "a device that warns of fire"],
      ],
    },
  ],
})
