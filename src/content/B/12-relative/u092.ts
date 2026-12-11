import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 92,
  title: "Relative clauses (1): who, that, which",
  summary: { en: "Use relative clauses with who, that and which to say which person or thing you mean." },
  lesson: [
    {
      title: "Who and that for people",
      en: "A relative clause tells us which person or thing the speaker means. For people we use who or that. The relative pronoun is the subject of the clause.",
      examples: [
        { en: "The woman who lives next door is a doctor." },
        { en: "The man that answered the phone was very polite." },
        { en: "Do you know anyone who speaks Greek?" },
      ],
    },
    {
      title: "Which and that for things",
      en: "For things we use which or that. We don’t repeat the subject with a pronoun inside the relative clause.",
      table: [
        ["Right", "Wrong"],
        ["The bus that goes to the airport is number 7.", "The bus that it goes to the airport…"],
        ["I lost the keys which were in my bag.", "I lost the keys which they were in my bag."],
      ],
      examples: [
        { en: "Where is the cheese that was in the fridge?" },
        { en: "We use what (not that) to mean “the thing that”: I didn’t understand what he said." },
        { en: "After all, everything, nothing, something, only we usually use that: Everything that happened was my fault." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with who or which." },
      items: [
        { prompt: "The girl ___ sits next to me is from Japan.", blanks: [["who", "that"]] },
        { prompt: "I’ve lost the book ___ you lent me.", blanks: [["which", "that"]] },
        { prompt: "That’s the man ___ stole my bag!", blanks: [["who", "that"]] },
        { prompt: "The film ___ we saw last night was brilliant.", blanks: [["which", "that"]] },
        { prompt: "A dentist is a person ___ looks after your teeth.", blanks: [["who", "that"]] },
        { prompt: "Where are the photos ___ were on the table?", blanks: [["which", "that"]] },
        { prompt: "Do you know the people ___ live upstairs?", blanks: [["who", "that"]] },
        { prompt: "This is the car ___ broke down yesterday.", blanks: [["which", "that"]] },
        { prompt: "The students ___ passed the test got a certificate.", blanks: [["who", "that"]] },
        { prompt: "It’s a machine ___ makes ice.", blanks: [["which", "that"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "The man ___ called you is waiting outside.", options: ["which", "who", "what", "whose"], answer: 1 },
        { prompt: "This is the bike ___ I bought last year.", options: ["who", "that", "what", "whom"], answer: 1 },
        { prompt: "I didn’t understand ___ she said.", options: ["that", "what", "which", "who"], answer: 1 },
        { prompt: "A vegetarian is someone ___ doesn’t eat meat.", options: ["which", "who", "what", "where"], answer: 1 },
        { prompt: "The road ___ goes to the beach is closed.", options: ["who", "which", "what", "it"], answer: 1 },
        { prompt: "Everything ___ he told us was true.", options: ["what", "that", "who", "whose"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "The man who he lives next door is very old.", answers: ["The man who lives next door is very old."] },
        { prompt: "The book which it is on the table is mine.", answers: ["The book which is on the table is mine."] },
        { prompt: "I liked the people which I met.", answers: ["I liked the people who I met.", "I liked the people that I met.", "I liked the people I met."] },
        { prompt: "Thank you for everything what you did.", answers: ["Thank you for everything that you did.", "Thank you for everything you did."] },
        { prompt: "The woman which works here is kind.", answers: ["The woman who works here is kind.", "The woman that works here is kind."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Join the sentences with who or which." },
      items: [
        { prompt: "A man phoned. He didn’t give his name.", answers: ["A man who phoned didn’t give his name.", "The man who phoned didn’t give his name."] },
        { prompt: "A building was destroyed. It is being rebuilt now.", answers: ["The building which was destroyed is being rebuilt now.", "The building that was destroyed is being rebuilt now."] },
        { prompt: "I met a woman. She works for the UN.", answers: ["I met a woman who works for the UN.", "I met a woman that works for the UN."] },
        { prompt: "We stayed at a hotel. It had a lovely pool.", answers: ["We stayed at a hotel which had a lovely pool.", "We stayed at a hotel that had a lovely pool."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["The", "woman", "who", "lives", "here", "is a nurse."] },
        { words: ["Is", "this", "the", "bus", "that", "goes to town?"] },
        { words: ["I", "know", "someone", "who", "can help."] },
        { words: ["The", "cake", "which", "you", "made", "was delicious."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the definitions." },
      pairs: [
        ["A chef is a person", "who cooks in a restaurant."],
        ["A fridge is a machine", "which keeps food cold."],
        ["An orphan is a child", "whose parents are dead."],
        ["A dictionary is a book", "which gives the meaning of words."],
        ["A librarian is someone", "who works in a library."],
      ],
    },
  ],
})
