import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 136,
  title: "Verb + preposition (5): in, into, with, to, on",
  summary: { en: "Learn verbs with in, into, with, to and on: believe in, specialise in, crash into, translate into, provide with, happen to, invest in." },
  lesson: [
    {
      title: "Verb + in / into",
      en: "Believe in, specialise in, succeed in, invest in, involve in. Into is used for change or movement: break into, crash / drive / bump into, divide / cut / translate into.",
      table: [
        ["in", "into"],
        ["believe in ghosts", "crash into a tree"],
        ["succeed in finding a job", "translate into Spanish"],
        ["specialise in law", "divide into groups"],
        ["invest in a company", "break into a house"],
      ],
      examples: [
        { en: "Do you believe in luck?" },
        { en: "She succeeded in passing the test." },
        { en: "I bumped into an old friend yesterday. (met by chance)" },
      ],
    },
    {
      title: "Verb + with / to / on",
      en: "Provide / supply somebody with, fill with, agree / disagree with, deal with, share with. Happen to, prefer one thing to another, invite to, react to. Concentrate on, comment on, operate on.",
      examples: [
        { en: "The hotel provided us with towels." },
        { en: "I agree with you completely." },
        { en: "I prefer tea to coffee." },
        { en: "What happened to the money?" },
        { en: "The doctors operated on her knee." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with in, into, with, to or on." },
      items: [
        { prompt: "Do you believe ___ life on other planets?", blanks: [["in"]] },
        { prompt: "The book has been translated ___ thirty languages.", blanks: [["into"]] },
        { prompt: "The school provides students ___ laptops.", blanks: [["with"]] },
        { prompt: "I prefer walking ___ cycling.", blanks: [["to"]] },
        { prompt: "The car crashed ___ a lamp post.", blanks: [["into"]] },
        { prompt: "This lawyer specialises ___ family law.", blanks: [["in"]] },
        { prompt: "I don’t agree ___ what you said.", blanks: [["with"]] },
        { prompt: "Let’s divide the class ___ four groups.", blanks: [["into"]] },
        { prompt: "She has invested a lot of money ___ property.", blanks: [["in"]] },
        { prompt: "Who is going to deal ___ this problem?", blanks: [["with"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "We were invited ___ their wedding.", options: ["at", "to", "for", "in"], answer: 1 },
        { prompt: "I bumped ___ my old teacher in town.", options: ["on", "into", "with", "to"], answer: 1 },
        { prompt: "The glass was filled ___ orange juice.", options: ["of", "with", "by", "in"], answer: 1 },
        { prompt: "They succeeded ___ climbing the mountain.", options: ["to", "in", "on", "at"], answer: 1 },
        { prompt: "He refused to comment ___ the news.", options: ["about", "on", "to", "for"], answer: 1 },
        { prompt: "I’d like to share this pizza ___ you.", options: ["to", "with", "for", "at"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I don’t believe on ghosts.", answers: ["I don’t believe in ghosts."] },
        { prompt: "She translated the letter in English.", answers: ["She translated the letter into English."] },
        { prompt: "I prefer cats than dogs.", answers: ["I prefer cats to dogs."] },
        { prompt: "They provided us of food and water.", answers: ["They provided us with food and water."] },
        { prompt: "I agree to you.", answers: ["I agree with you."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the verb in brackets." },
      items: [
        { prompt: "Someone entered the house illegally last night. (break into)", answers: ["Someone broke into the house last night."] },
        { prompt: "I met Maria by chance in the supermarket. (bump into)", answers: ["I bumped into Maria in the supermarket."] },
        { prompt: "I like swimming more than running. (prefer)", answers: ["I prefer swimming to running."] },
        { prompt: "They gave every guest a free drink. (provide with)", answers: ["They provided every guest with a free drink."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She", "believes", "in", "hard", "work."] },
        { words: ["The", "car", "crashed", "into", "a wall."] },
        { words: ["I", "prefer", "summer", "to", "winter."] },
        { words: ["We", "filled", "the", "bottles", "with water."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The cake was cut", "into eight pieces."],
        ["This shop specialises", "in second-hand books."],
        ["I completely agree", "with your opinion."],
        ["What has happened", "to your hair?"],
        ["The surgeon operated", "on his heart."],
      ],
    },
  ],
})
