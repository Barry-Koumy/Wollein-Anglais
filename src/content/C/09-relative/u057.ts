import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 57,
  title: "Adding information to noun phrases (2): prepositional phrases and infinitives",
  summary: { en: "Add information after nouns with prepositional phrases (a man with a beard) and to-infinitives (the first person to arrive, a place to stay)." },
  lesson: [
    {
      title: "Prepositional phrases after nouns",
      en: "A prepositional phrase after a noun can replace a relative clause and gives information about the noun. Common prepositions are with, in, on, of, from, about, near, without.",
      examples: [
        { en: "The girl with long hair is my sister. (= who has long hair)" },
        { en: "The house on the corner is for sale. (= which is on the corner)" },
        { en: "A book about the war won the prize." },
        { en: "People from all over the world came." },
        { en: "Children without parents need special care." },
      ],
    },
    {
      title: "To-infinitive after nouns",
      en: "A to-infinitive clause can follow a noun. It is common after first, second, last, next, only, and superlatives, and after nouns to express purpose or what can/should be done.",
      table: [
        ["Use", "Example"],
        ["after first / last / only", "She was the first woman to fly solo across the Atlantic."],
        ["purpose / possibility", "We need somewhere to stay. / Is there anything to eat?"],
        ["passive meaning", "There are lots of things to be done."],
        ["with for + subject", "It’s time for us to leave."],
      ],
      examples: [
        { en: "The last person to leave must turn off the lights. (= the last person who leaves)" },
        { en: "Nouns like attempt, decision, desire, plan, refusal, wish take a to-infinitive: their decision to sell the house." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a suitable preposition or to-infinitive." },
      items: [
        { prompt: "The man ___ the red hat is my uncle.", blanks: [["in", "with", "wearing"]] },
        { prompt: "She was the first person ___ (arrive).", blanks: [["to arrive"]] },
        { prompt: "I need something ___ (read) on the train.", blanks: [["to read"]] },
        { prompt: "The house ___ the end of the street is empty.", blanks: [["at"]] },
        { prompt: "Neil Armstrong was the first man ___ (walk) on the Moon.", blanks: [["to walk"]] },
        { prompt: "Is there anywhere ___ (park) near here?", blanks: [["to park"]] },
        { prompt: "A woman ___ a dog came into the café.", blanks: [["with"]] },
        { prompt: "It’s time ___ us to go home.", blanks: [["for"]] },
        { prompt: "He was the only one ___ (offer) to help.", blanks: [["to offer"]] },
        { prompt: "I read an article ___ climate change.", blanks: [["about", "on"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "She was the youngest athlete ___ a gold medal.", options: ["who winning", "to win", "winning that", "for win"], answer: 1 },
        { prompt: "We’re looking for a place ___ the night.", options: ["staying", "to stay", "for stay", "stay"], answer: 1 },
        { prompt: "The boy ___ glasses is very clever.", options: ["in", "with", "of", "on"], answer: 1 },
        { prompt: "Their decision ___ the factory shocked everyone.", options: ["of closing", "to close", "closing", "for close"], answer: 1 },
        { prompt: "I have a lot of work ___.", options: ["doing", "to do", "for doing", "done"], answer: 1 },
        { prompt: "The last person ___ the room must lock the door.", options: ["leaves", "to leave", "leaving it", "left"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "She was the first woman who to climb the mountain.", answers: ["She was the first woman to climb the mountain."] },
        { prompt: "I need something for read.", answers: ["I need something to read."] },
        { prompt: "The man has a beard is my teacher.", answers: ["The man with a beard is my teacher."] },
        { prompt: "It’s time to we go.", answers: ["It’s time for us to go.", "It’s time to go."] },
        { prompt: "Their refusal of paying the bill caused problems.", answers: ["Their refusal to pay the bill caused problems."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using a prepositional phrase or to-infinitive." },
      items: [
        { prompt: "The woman who is wearing a green coat is a doctor.", answers: ["The woman in the green coat is a doctor.", "The woman in a green coat is a doctor."] },
        { prompt: "He was the last person who left the office.", answers: ["He was the last person to leave the office."] },
        { prompt: "We need a place where we can sleep.", answers: ["We need a place to sleep.", "We need somewhere to sleep."] },
        { prompt: "The house that has the blue door is ours.", answers: ["The house with the blue door is ours."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["He", "was", "the", "first", "to leave."] },
        { words: ["Is", "there", "anything", "to", "eat?"] },
        { words: ["The", "girl", "with", "red", "hair", "is Irish."] },
        { words: ["It’s", "time", "for", "us", "to go."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["She was the first woman", "to become prime minister."],
        ["We need someone", "to look after the children."],
        ["The building on the hill", "used to be a castle."],
        ["He made an attempt", "to climb the wall."],
        ["There’s nothing", "to worry about."],
      ],
    },
  ],
})
