import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 77,
  title: "Degree adverbs and focus adverbs",
  summary: { en: "Use degree adverbs (extremely, quite, rather, hardly) and focus adverbs (only, even, just, also, especially) and place them correctly." },
  lesson: [
    {
      title: "Degree adverbs",
      en: "Degree adverbs say “how much” and go before adjectives, adverbs or verbs: extremely, very, really, quite, rather, pretty, fairly, slightly, a bit, completely, almost, hardly, scarcely.",
      examples: [
        { en: "It’s extremely important." },
        { en: "I almost forgot." },
        { en: "I can hardly believe it." },
        { en: "She rather liked him. (fairly, to some degree)" },
        { en: "Enough goes after adjectives/adverbs: good enough, fast enough." },
      ],
    },
    {
      title: "Focus adverbs",
      en: "Focus adverbs (only, even, just, also, especially, particularly, mainly, simply) point to the part of the sentence that is important. Their position can change the meaning, especially in writing. In speech, only and even usually go in mid position, and stress shows the focus.",
      table: [
        ["Sentence", "Meaning"],
        ["Only I saw the accident.", "Nobody else saw it."],
        ["I only saw the accident. (stress on saw)", "I didn’t do anything else."],
        ["I saw only the accident.", "I didn’t see anything else."],
      ],
      examples: [
        { en: "Even my grandmother uses social media. (surprising)" },
        { en: "I like all fruit, especially mangoes." },
        { en: "In formal writing, place only directly before the word it focuses on: The service is available only to members." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a suitable adverb (extremely, hardly, almost, only, even, just, especially, slightly, enough, also)." },
      items: [
        { prompt: "I ___ forgot my keys — luckily I remembered at the door.", blanks: [["almost", "nearly"]] },
        { prompt: "She speaks five languages. She ___ speaks Chinese!", blanks: [["even"]] },
        { prompt: "The test was ___ difficult. Nobody finished it.", blanks: [["extremely"]] },
        { prompt: "I can ___ hear you. Please speak up.", blanks: [["hardly", "barely", "scarcely"]] },
        { prompt: "He’s not old ___ to vote.", blanks: [["enough"]] },
        { prompt: "Members ___ can use the pool — no visitors.", blanks: [["only"]] },
        { prompt: "I love all sports, ___ football.", blanks: [["especially", "particularly"]] },
        { prompt: "The new version is ___ better than the old one.", blanks: [["slightly"]] },
        { prompt: "She plays the piano and she ___ sings.", blanks: [["also"]] },
        { prompt: "I ___ want to say thank you.", blanks: [["just", "only", "simply"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "___ the teacher didn’t know the answer.", options: ["Only", "Even", "Just", "Hardly"], answer: 1 },
        { prompt: "I ___ know him — we’ve met once.", options: ["especially", "hardly", "almost", "even"], answer: 1 },
        { prompt: "It’s ___ cold in here. Can you close the window?", options: ["slight", "rather", "enough", "even"], answer: 1 },
        { prompt: "The room isn’t big ___ for a party.", options: ["too", "enough", "quite", "very"], answer: 1 },
        { prompt: "I like Italian food, ___ pasta.", options: ["even", "especially", "only", "hardly"], answer: 1 },
        { prompt: "This offer is available ___ until Friday.", options: ["even", "only", "especially", "hardly"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I almost can’t hear you.", answers: ["I can hardly hear you.", "I can barely hear you."] },
        { prompt: "He isn’t enough old to drive.", answers: ["He isn’t old enough to drive."] },
        { prompt: "Even my grandmother she uses email.", answers: ["Even my grandmother uses email."] },
        { prompt: "She hardly doesn’t eat anything.", answers: ["She hardly eats anything."] },
        { prompt: "I like especially chocolate cake.", answers: ["I especially like chocolate cake.", "I like chocolate cake especially."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the word in brackets." },
      items: [
        { prompt: "Nobody except Tom knew the answer. (only)", answers: ["Only Tom knew the answer."] },
        { prompt: "It was very surprising that my dad danced. (even)", answers: ["Even my dad danced."] },
        { prompt: "I nearly fell over. (almost)", answers: ["I almost fell over."] },
        { prompt: "I have very little money. (hardly any)", answers: ["I have hardly any money."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "can", "hardly", "believe", "it."] },
        { words: ["Even", "the", "children", "enjoyed", "the opera."] },
        { words: ["The", "car", "isn’t", "fast", "enough."] },
        { words: ["I", "love", "animals,", "especially", "dogs."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Only members", "can use the gym."],
        ["I can hardly", "keep my eyes open."],
        ["Even the best players", "make mistakes."],
        ["I almost", "missed the last train."],
        ["The water isn’t warm enough", "to swim in."],
      ],
    },
  ],
})
