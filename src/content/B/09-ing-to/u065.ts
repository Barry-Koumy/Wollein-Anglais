import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 65,
  title: "Adjective + to-infinitive",
  summary: { en: "Use adjective + to-infinitive: easy to do, nice to meet, the first to arrive, and it’s kind of you to…." },
  lesson: [
    {
      title: "It’s easy to… / He’s difficult to…",
      en: "After many adjectives we use to-infinitive: easy, difficult, hard, impossible, safe, dangerous, nice, interesting. We can say It is easy to understand him or He is easy to understand.",
      table: [
        ["Structure", "Example"],
        ["It + be + adjective + to…", "It’s difficult to read his writing."],
        ["Subject + be + adjective + to…", "His writing is difficult to read. (not to read it)"],
      ],
      examples: [
        { en: "This question is impossible to answer." },
        { en: "Is the water safe to drink?" },
      ],
    },
    {
      title: "Nice of you to…; the first to…",
      en: "We say It’s kind/nice/silly/stupid of somebody to do something. We also use to after the first, the last, the next, the only, the best.",
      examples: [
        { en: "It was kind of you to help me." },
        { en: "It was careless of me to lose it." },
        { en: "She was the first to arrive." },
        { en: "He was the only one to notice." },
      ],
    },
    {
      title: "Adjectives of feeling + to",
      en: "We use to after adjectives of feeling to give the reason: glad, pleased, sorry, surprised, sad, disappointed, relieved. Sure / certain / likely / bound + to means “probably/definitely will”.",
      examples: [
        { en: "I was surprised to see her there." },
        { en: "Nice to meet you." },
        { en: "It’s likely to rain later. / She’s bound to be late." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the to-infinitive of the verb in brackets." },
      items: [
        { prompt: "This book is easy ___ (understand).", blanks: [["to understand"]] },
        { prompt: "It was nice of you ___ (call).", blanks: [["to call"]] },
        { prompt: "I was surprised ___ (hear) the news.", blanks: [["to hear"]] },
        { prompt: "She was the last person ___ (leave) the office.", blanks: [["to leave"]] },
        { prompt: "His handwriting is impossible ___ (read).", blanks: [["to read"]] },
        { prompt: "It’s dangerous ___ (swim) here.", blanks: [["to swim"]] },
        { prompt: "We were relieved ___ (get) home safely.", blanks: [["to get"]] },
        { prompt: "He’s sure ___ (win). He’s the best player.", blanks: [["to win"]] },
        { prompt: "It was stupid of me ___ (forget) my passport.", blanks: [["to forget"]] },
        { prompt: "Is this water safe ___ (drink)?", blanks: [["to drink"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "Her accent is difficult ___.", options: ["to understand it", "to understand", "understanding", "understand"], answer: 1 },
        { prompt: "It was very kind ___ you to help.", options: ["for", "of", "to", "with"], answer: 1 },
        { prompt: "I was sorry ___ that you were ill.", options: ["hearing", "to hear", "hear", "for hearing"], answer: 1 },
        { prompt: "He was the first ___ the answer.", options: ["who find", "to find", "finding", "found"], answer: 1 },
        { prompt: "This chair isn’t comfortable ___ on.", options: ["sitting", "to sit", "sit", "to sit it"], answer: 1 },
        { prompt: "They’re likely ___ late.", options: ["being", "to be", "be", "been"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "This exercise is easy to do it.", answers: ["This exercise is easy to do."] },
        { prompt: "It was nice for you to come.", answers: ["It was nice of you to come."] },
        { prompt: "I was happy seeing you.", answers: ["I was happy to see you."] },
        { prompt: "She was the only to pass the test.", answers: ["She was the only one to pass the test."] },
        { prompt: "It’s hard understand him.", answers: ["It’s hard to understand him.", "It is hard to understand him."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite beginning with the words given." },
      items: [
        { prompt: "It is easy to use this machine. — This machine…", answers: ["This machine is easy to use."] },
        { prompt: "It’s hard to find a good plumber. — A good plumber…", answers: ["A good plumber is hard to find."] },
        { prompt: "You helped me. That was kind. — It was kind…", answers: ["It was kind of you to help me."] },
        { prompt: "She arrived before everyone else. — She was the first…", answers: ["She was the first to arrive."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["It’s", "nice", "to", "meet", "you."] },
        { words: ["The question", "was", "hard", "to", "answer."] },
        { words: ["It", "was", "silly", "of", "me", "to forget."] },
        { words: ["She", "was", "the", "last", "to leave."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I was delighted", "to receive your letter."],
        ["It was careless of him", "to leave the door open."],
        ["This fish is difficult", "to cook well."],
        ["He’s bound", "to be late — he always is."],
        ["She was the youngest person", "to win the prize."],
      ],
    },
  ],
})
