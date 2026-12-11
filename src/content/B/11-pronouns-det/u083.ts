import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 83,
  title: "A friend of mine, my own…, on my own / by myself",
  summary: { en: "Use a friend of mine, my own, and on my own / by myself." },
  lesson: [
    {
      title: "A friend of mine",
      en: "We say a friend of mine/yours/his/hers/ours/theirs (= one of my friends), or a friend of + name’s. We don’t say a my friend.",
      examples: [
        { en: "I met a friend of mine in town." },
        { en: "Is he a colleague of yours?" },
        { en: "That’s a good idea of Tom’s." },
        { en: "He is a cousin of Maria’s." },
      ],
    },
    {
      title: "My own",
      en: "We use own after my/your/his etc. to emphasise that something belongs to one person only, or that someone does it without help. We can say my own + noun or a … of my own.",
      table: [
        ["Pattern", "Example"],
        ["my own + noun", "I’d like my own room."],
        ["a … of my own", "I’d like a room of my own."],
        ["own + verb", "She makes her own clothes."],
      ],
      examples: [
        { en: "We need our own car." },
      ],
    },
    {
      title: "On my own / by myself",
      en: "On my own and by myself both mean “alone” or “without help”.",
      examples: [
        { en: "I went to the cinema on my own." },
        { en: "Did you do this by yourself?" },
        { en: "The children are too young to be at home on their own." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete the sentences." },
      items: [
        { prompt: "She’s a good friend of ___ (I).", blanks: [["mine"]] },
        { prompt: "I’ve always wanted a room ___ ___ own.", blanks: [["of"], ["my"]] },
        { prompt: "He’s an old colleague of ___ (she).", blanks: [["hers"]] },
        { prompt: "They grow their ___ vegetables.", blanks: [["own"]] },
        { prompt: "I don’t need help. I can do it ___ my own.", blanks: [["on"]] },
        { prompt: "Is this a book of ___ (you)?", blanks: [["yours"]] },
        { prompt: "He lives on his ___.", blanks: [["own"]] },
        { prompt: "I met a friend of ___ (Tom).", blanks: [["Tom’s", "Tom's"]] },
        { prompt: "We want ___ ___ house one day.", blanks: [["our"], ["own"]] },
        { prompt: "She did the whole puzzle ___ herself.", blanks: [["by"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I went on holiday with ___.", options: ["a my friend", "a friend of mine", "friend of me", "a friend of my"], answer: 1 },
        { prompt: "She wants a car ___.", options: ["of her", "of her own", "of hers own", "her own of"], answer: 1 },
        { prompt: "Do you live ___?", options: ["by your own", "on your own", "of your own", "by you"], answer: 1 },
        { prompt: "He makes ___ bread.", options: ["his", "his own", "own", "of his own"], answer: 1 },
        { prompt: "They are neighbours ___.", options: ["of us", "of ours", "of our", "ours of"], answer: 1 },
        { prompt: "I painted the room ___.", options: ["on myself", "by myself", "of myself", "by my own"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "She’s a friend of me.", answers: ["She’s a friend of mine."] },
        { prompt: "I want an own flat.", answers: ["I want my own flat.", "I want a flat of my own."] },
        { prompt: "He did it by his own.", answers: ["He did it on his own.", "He did it by himself."] },
        { prompt: "They’re friends of our.", answers: ["They’re friends of ours."] },
        { prompt: "I’d like a room of me own.", answers: ["I’d like a room of my own."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the words in brackets." },
      items: [
        { prompt: "One of my friends called me. (a friend of mine)", answers: ["A friend of mine called me."] },
        { prompt: "Nobody helped her. She did it alone. (on her own)", answers: ["She did it on her own."] },
        { prompt: "I don’t want to share a bedroom. (my own)", answers: ["I want my own bedroom.", "I want a bedroom of my own."] },
        { prompt: "He is one of Lisa’s cousins. (a cousin of)", answers: ["He is a cousin of Lisa’s."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She’s", "an", "old", "friend", "of mine."] },
        { words: ["I’d", "love", "a", "garden", "of my own."] },
        { words: ["He", "likes", "travelling", "on", "his own."] },
        { words: ["They", "built", "their", "own", "house."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["He’s a cousin", "of mine."],
        ["They wanted a place", "of their own."],
        ["She lives", "on her own."],
        ["I fixed it", "by myself."],
        ["We cook", "our own food."],
      ],
    },
  ],
})
