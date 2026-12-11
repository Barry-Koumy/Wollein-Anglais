import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 54,
  title: "Other relative words: whose, when, whereby, wherein",
  summary: { en: "Use other relative words: whose (also for things), when, where, why, whereby, wherein and what in relative clauses." },
  lesson: [
    {
      title: "Whose",
      en: "Whose shows possession and can refer to people, animals, things, organisations and places. With things, of which is a formal alternative.",
      examples: [
        { en: "The writer whose novel won the prize is only 25." },
        { en: "It’s a city whose history goes back 2,000 years." },
        { en: "a house whose roof needs repairing / a house the roof of which needs repairing (formal)" },
      ],
    },
    {
      title: "When, where, why",
      en: "When refers to times, where to places and why to reasons (usually after the reason). They can be replaced by preposition + which, and when and why can often be omitted or replaced by that.",
      table: [
        ["Relative adverb", "Alternative"],
        ["the day when we met", "the day (that) we met / the day on which we met"],
        ["the town where I grew up", "the town in which I grew up / the town (that) I grew up in"],
        ["the reason why he left", "the reason (that) he left"],
      ],
      examples: [
      ],
    },
    {
      title: "Whereby, wherein, what",
      en: "Whereby (= by which) is formal and used in legal and official contexts. Wherein (= in which) is very formal. What = the thing(s) that; it is not used after a noun.",
      examples: [
        { en: "a system whereby employees can share profits" },
        { en: "What I need is a holiday. (not The thing what I need)" },
        { en: "I don’t understand what you mean." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with whose, when, where, why, whereby or what." },
      items: [
        { prompt: "That’s the house ___ I was born.", blanks: [["where"]] },
        { prompt: "Do you remember the year ___ we went to Greece?", blanks: [["when", "that"]] },
        { prompt: "I met a woman ___ son is a famous singer.", blanks: [["whose"]] },
        { prompt: "I don’t understand ___ he wants.", blanks: [["what"]] },
        { prompt: "The reason ___ I’m calling is to invite you.", blanks: [["why", "that"]] },
        { prompt: "It’s a company ___ products are sold worldwide.", blanks: [["whose"]] },
        { prompt: "There’s a new scheme ___ customers can pay in instalments.", blanks: [["whereby"]] },
        { prompt: "___ surprised me most was his calm reaction.", blanks: [["What"]] },
        { prompt: "Summer is the time ___ most people take holidays.", blanks: [["when"]] },
        { prompt: "This is the café ___ we first met.", blanks: [["where"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "He’s the man ___ car was stolen.", options: ["who", "whose", "which", "that"], answer: 1 },
        { prompt: "This is the shop ___ I bought my jacket.", options: ["which", "where", "when", "whose"], answer: 1 },
        { prompt: "Tell me ___ you need.", options: ["that", "what", "which", "whose"], answer: 1 },
        { prompt: "I’ll never forget the moment ___ I saw her.", options: ["where", "when", "whose", "what"], answer: 1 },
        { prompt: "They introduced a system ___ workers could choose their hours.", options: ["whose", "whereby", "when", "what"], answer: 1 },
        { prompt: "The building, ___ roof was damaged, will be repaired.", options: ["which", "whose", "where", "that its"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "That’s the man who his wife is a judge.", answers: ["That’s the man whose wife is a judge."] },
        { prompt: "The thing what I like most is the music.", answers: ["The thing that I like most is the music.", "What I like most is the music."] },
        { prompt: "This is the village which I grew up.", answers: ["This is the village where I grew up.", "This is the village which I grew up in.", "This is the village in which I grew up."] },
        { prompt: "I can’t remember the day where we met.", answers: ["I can’t remember the day when we met.", "I can’t remember the day we met."] },
        { prompt: "The reason because he left is unclear.", answers: ["The reason why he left is unclear.", "The reason he left is unclear."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Join the sentences using whose, where or when." },
      items: [
        { prompt: "I know a girl. Her father is a famous chef.", answers: ["I know a girl whose father is a famous chef."] },
        { prompt: "This is the room. We hold our meetings here.", answers: ["This is the room where we hold our meetings."] },
        { prompt: "2010 was the year. I started my business then.", answers: ["2010 was the year when I started my business.", "2010 was the year I started my business."] },
        { prompt: "The country has a long history. Its capital is very old.", answers: ["The country, whose capital is very old, has a long history."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["What", "I", "need", "is", "some rest."] },
        { words: ["That’s", "the", "girl", "whose", "dog bit me."] },
        { words: ["This", "is", "where", "I", "work."] },
        { words: ["I", "remember", "the", "day", "we met."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["A library is a place", "where you can borrow books."],
        ["An orphan is a child", "whose parents have died."],
        ["Midnight is the time", "when the clock strikes twelve."],
        ["I can’t understand", "what she sees in him."],
        ["They have an agreement", "whereby they share the costs."],
      ],
    },
  ],
})
