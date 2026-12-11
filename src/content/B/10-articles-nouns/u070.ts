import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 70,
  title: "Countable and uncountable nouns (2)",
  summary: { en: "Some nouns can be countable or uncountable with different meanings; learn common uncountable nouns that are countable in other languages." },
  lesson: [
    {
      title: "Countable or uncountable: different meanings",
      en: "Many nouns can be used both ways, often with a difference in meaning.",
      table: [
        ["Countable", "Uncountable"],
        ["I heard a noise. (one sound)", "It’s too noisy. There’s too much noise."],
        ["a paper (a newspaper) / papers (documents)", "paper (material)"],
        ["a hair (one hair)", "hair (all the hair on your head)"],
        ["a room (in a house)", "room (= space)"],
        ["an experience (something that happened)", "experience (knowledge)"],
        ["a time (an occasion)", "time (minutes, hours)"],
      ],
      examples: [
        { en: "We had some great experiences in Peru." },
        { en: "Do you have any experience of teaching?" },
        { en: "There’s no room in the car." },
      ],
    },
    {
      title: "Food and drink",
      en: "Coffee, tea, beer, juice are usually uncountable, but a coffee = a cup of coffee. Chicken, cake, chocolate, lamb are uncountable as food but countable as items.",
      examples: [
        { en: "I’d like a coffee, please. (a cup)" },
        { en: "I don’t drink coffee. (in general)" },
        { en: "We had chicken for dinner. / The farmer has twenty chickens." },
        { en: "Would you like some cake? / She made a cake." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a/an or – (no article: type – or 0)." },
      items: [
        { prompt: "Can I have ___ coffee, please? (one cup)", blanks: [["a"]] },
        { prompt: "I don’t like ___ coffee.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "There was ___ strange noise in the night.", blanks: [["a"]] },
        { prompt: "I can’t work with so much ___ noise.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "Is there ___ room for one more person in the car?", blanks: [["–", "-", "0", "x"]] },
        { prompt: "I’ve had ___ interesting experience today.", blanks: [["an"]] },
        { prompt: "Do you have ___ experience of working with children?", blanks: [["–", "-", "0", "x"]] },
        { prompt: "She has beautiful long ___ hair.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "There’s ___ hair in my soup!", blanks: [["a"]] },
        { prompt: "I bought ___ paper to read on the train.", blanks: [["a"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I’m busy. I haven’t got much ___.", options: ["times", "time", "a time", "the times"], answer: 1 },
        { prompt: "We had a great ___ in London.", options: ["times", "time", "timing", "the time of"], answer: 1 },
        { prompt: "There are three ___ in the flat.", options: ["room", "rooms", "roomful", "roomy"], answer: 1 },
        { prompt: "I need some ___ to write on.", options: ["papers", "paper", "a paper", "the papers"], answer: 1 },
        { prompt: "Would you like ___ chocolate?", options: ["a few", "some", "many", "an"], answer: 1 },
        { prompt: "She has a lot of ___ in marketing.", options: ["experiences", "experience", "an experience", "experienced"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I don’t have many times today.", answers: ["I don’t have much time today."] },
        { prompt: "She has a long hair.", answers: ["She has long hair."] },
        { prompt: "I need a paper to print this.", answers: ["I need some paper to print this.", "I need paper to print this."] },
        { prompt: "There isn’t many room in this flat.", answers: ["There isn’t much room in this flat."] },
        { prompt: "He has many experience in sales.", answers: ["He has a lot of experience in sales.", "He has much experience in sales."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite with a countable noun phrase." },
      items: [
        { prompt: "I’d like some coffee in a cup.", answers: ["I’d like a coffee.", "I’d like a cup of coffee."] },
        { prompt: "We went to Paris three times. It was great every time. (We had…)", answers: ["We had a great time every time."] },
        { prompt: "I heard something. It was a loud sound.", answers: ["I heard a loud noise."] },
        { prompt: "Give me some cake — one slice.", answers: ["Give me a piece of cake.", "Give me a slice of cake."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I’d", "like", "two", "coffees,", "please."] },
        { words: ["Do", "you", "have", "any", "experience?"] },
        { words: ["There’s", "not", "enough", "room", "here."] },
        { words: ["We", "had", "a", "wonderful", "time."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I had an amazing experience", "swimming with dolphins."],
        ["There’s no room", "for a piano in this flat."],
        ["I read the paper", "every morning."],
        ["Did you hear a noise", "outside?"],
        ["I’ve been there", "three times."],
      ],
    },
  ],
})
