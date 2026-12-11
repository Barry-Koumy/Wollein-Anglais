import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 143,
  title: "Phrasal verbs with up (1)",
  summary: { en: "Learn phrasal verbs with up: give up, take up, make up, grow up, bring up, set up, end up, look up." },
  lesson: [
    {
      title: "Up = start, appear, finish",
      en: "Up has many meanings. Here are some common phrasal verbs with up.",
      table: [
        ["Phrasal verb", "Meaning"],
        ["give up", "stop doing something / stop trying"],
        ["take up", "start a new hobby or activity"],
        ["set up", "start a company or organisation"],
        ["grow up", "become an adult"],
        ["bring up", "raise children; mention a subject"],
      ],
      examples: [
        { en: "She gave up smoking two years ago." },
        { en: "I’ve taken up yoga." },
        { en: "He set up his own business." },
        { en: "I grew up in a small village." },
        { en: "My grandparents brought me up." },
      ],
    },
    {
      title: "More verbs with up",
      en: "Make up = invent (a story, an excuse) or become friends again after an argument. End up = finally be in a place or situation you didn’t plan. Look up = find information in a book or online. Turn up / show up = arrive, appear.",
      examples: [
        { en: "He made up an excuse for being late." },
        { en: "They had an argument, but they made up the next day." },
        { en: "We got lost and ended up in a tiny village." },
        { en: "Look up the word in a dictionary." },
        { en: "Only five people turned up for the meeting." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a phrasal verb with up in the correct form." },
      items: [
        { prompt: "She ___ up in Canada but now lives in Spain.", blanks: [["grew"]] },
        { prompt: "I ___ up tennis last year. I play every week now.", blanks: [["took"]] },
        { prompt: "He’s always ___ up stories. Nobody believes him.", blanks: [["making"]] },
        { prompt: "I don’t know this word. I’ll ___ it up.", blanks: [["look"]] },
        { prompt: "They ___ up a new company in 2020.", blanks: [["set"]] },
        { prompt: "We wanted to go to Rome, but we ___ up in Venice.", blanks: [["ended"]] },
        { prompt: "She ___ up her job to travel the world.", blanks: [["gave"]] },
        { prompt: "He was ___ up by his aunt after his parents died.", blanks: [["brought"]] },
        { prompt: "Only half the students ___ up for the class.", blanks: [["turned", "showed"]] },
        { prompt: "They argued, but they ___ up later.", blanks: [["made"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I’ve decided to ___ painting.", options: ["take on", "take up", "take off", "take over"], answer: 1 },
        { prompt: "Don’t ___ now — you’re nearly finished!", options: ["give in up", "give up", "give off", "give out"], answer: 1 },
        { prompt: "He ___ a crazy excuse.", options: ["made out", "made up", "made off", "made on"], answer: 1 },
        { prompt: "We ___ sleeping at the airport.", options: ["ended out", "ended up", "ended off", "ended in up"], answer: 1 },
        { prompt: "She was ___ in a big family.", options: ["brought out", "brought up", "brought on", "brought off"], answer: 1 },
        { prompt: "He didn’t ___ until midnight.", options: ["turn off", "turn up", "turn on", "turn out up"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I grew in up London.", answers: ["I grew up in London."] },
        { prompt: "She looked the word on in the dictionary.", answers: ["She looked the word up in the dictionary.", "She looked up the word in the dictionary."] },
        { prompt: "He gave off smoking last year.", answers: ["He gave up smoking last year."] },
        { prompt: "They set on a charity to help children.", answers: ["They set up a charity to help children."] },
        { prompt: "I took up it last month.", answers: ["I took it up last month."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using a phrasal verb with up." },
      items: [
        { prompt: "I stopped eating meat. (gave)", answers: ["I gave up eating meat.", "I gave up meat."] },
        { prompt: "She started doing photography. (took)", answers: ["She took up photography."] },
        { prompt: "He invented the whole story. (made)", answers: ["He made up the whole story.", "He made the whole story up."] },
        { prompt: "We didn’t plan it, but we finally stayed at a cheap hotel. (ended)", answers: ["We ended up at a cheap hotel.", "We ended up staying at a cheap hotel."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Where", "did", "you", "grow", "up?"] },
        { words: ["I", "looked", "it", "up", "online."] },
        { words: ["He", "set", "up", "his", "own company."] },
        { words: ["She", "made", "up", "an", "excuse."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the phrasal verbs with their meanings." },
      pairs: [
        ["take up", "start a new hobby"],
        ["make up", "invent a story or excuse"],
        ["end up", "finally be in an unplanned situation"],
        ["bring up", "raise a child"],
        ["turn up", "arrive or appear"],
      ],
    },
  ],
})
