import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 71,
  title: "Adjective or adverb? Tricky cases",
  summary: { en: "Choose between adjective and adverb in tricky cases: linking verbs, flat adverbs (hard, late, fast), and adverbs with two forms (high/highly, near/nearly)." },
  lesson: [
    {
      title: "Adjective after linking verbs; adverb after action verbs",
      en: "Look, feel, smell, sound, taste, appear, seem are followed by an adjective when they describe the subject, and by an adverb when they describe an action.",
      table: [
        ["Adjective (describes subject)", "Adverb (describes action)"],
        ["She looked angry.", "She looked angrily at the boy."],
        ["The soup tastes good.", "The chef tasted the soup carefully."],
        ["He appeared calm.", "He appeared suddenly in the doorway."],
      ],
      examples: [
      ],
    },
    {
      title: "Flat adverbs and two-form adverbs",
      en: "Some adverbs have the same form as the adjective: fast, hard, late, early, straight, high, low, deep, wide, near, direct. Some of these also have an -ly form with a different meaning.",
      table: [
        ["Without -ly", "With -ly (different meaning)"],
        ["He works hard.", "He hardly works. (almost not)"],
        ["She arrived late.", "Have you seen her lately? (recently)"],
        ["The bird flew high.", "It’s highly unlikely. (very)"],
        ["Don’t go near the edge.", "I nearly fell. (almost)"],
        ["The door was wide open.", "It is widely believed… (by many people)"],
        ["We flew direct to Rome.", "I’ll call you directly. (immediately)"],
      ],
      examples: [
        { en: "Friendly, lovely, lonely, silly, ugly, likely end in -ly but are adjectives: She smiled in a friendly way." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the correct form of the word in brackets." },
      items: [
        { prompt: "The milk smells ___ (bad). Don’t drink it.", blanks: [["bad"]] },
        { prompt: "She looked ___ (nervous) around the room.", blanks: [["nervously"]] },
        { prompt: "I could ___ (hard) hear him.", blanks: [["hardly"]] },
        { prompt: "He works very ___ (hard).", blanks: [["hard"]] },
        { prompt: "It is ___ (wide) accepted that smoking is harmful.", blanks: [["widely"]] },
        { prompt: "The plane flew ___ (high) above the clouds.", blanks: [["high"]] },
        { prompt: "I ___ (near) missed the train.", blanks: [["nearly"]] },
        { prompt: "Have you heard from Tom ___ (late)?", blanks: [["lately"]] },
        { prompt: "She’s a ___ (highly / high) respected scientist.", blanks: [["highly"]] },
        { prompt: "He spoke to me in a ___ (friendly) way.", blanks: [["friendly"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "The flowers smell ___.", options: ["beautifully", "beautiful", "beauty", "beautify"], answer: 1 },
        { prompt: "She ___ ever goes out.", options: ["hard", "hardly", "hardest", "harder"], answer: 1 },
        { prompt: "He was ___ praised for his work.", options: ["high", "highly", "higher", "highest"], answer: 1 },
        { prompt: "The train arrived ___.", options: ["lately", "late", "latest", "later on"], answer: 1 },
        { prompt: "I ___ forgot your birthday!", options: ["near", "nearly", "nearest", "nearby"], answer: 1 },
        { prompt: "He looked ___ at the letter.", options: ["careful", "carefully", "care", "cared"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "This cake tastes deliciously.", answers: ["This cake tastes delicious."] },
        { prompt: "She works very hardly.", answers: ["She works very hard."] },
        { prompt: "I haven’t been sleeping well late.", answers: ["I haven’t been sleeping well lately."] },
        { prompt: "It’s high unlikely that he’ll call.", answers: ["It’s highly unlikely that he’ll call."] },
        { prompt: "He smiled friendly at me.", answers: ["He smiled at me in a friendly way."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the word in brackets." },
      items: [
        { prompt: "I almost lost my passport. (nearly)", answers: ["I nearly lost my passport."] },
        { prompt: "Many people believe that the story is true. (widely)", answers: ["It is widely believed that the story is true."] },
        { prompt: "She’s a person who works with great effort. (hard)", answers: ["She works hard."] },
        { prompt: "I can almost not see. (hardly)", answers: ["I can hardly see."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["The", "soup", "smells", "delicious."] },
        { words: ["She", "looked", "angrily", "at him."] },
        { words: ["I", "have", "hardly", "any", "money."] },
        { words: ["He", "arrived", "late", "again."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The door was wide", "open when we arrived."],
        ["It is widely", "believed that he will resign."],
        ["I could hardly", "breathe in the heat."],
        ["The kite flew high", "over the beach."],
        ["She sounded upset", "when she called."],
      ],
    },
  ],
})
