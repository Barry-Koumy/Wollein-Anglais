import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 72,
  title: "Comparative and superlative forms: finer points",
  summary: { en: "Use finer points of comparative and superlative forms: two-syllable adjectives, irregular forms, older/elder, further/farther, and most = very." },
  lesson: [
    {
      title: "Forming comparatives and superlatives",
      en: "Two-syllable adjectives vary. Those ending in -y, -le, -ow, -er often take -er/-est (happier, simpler, narrower, cleverer), but many can also take more/most (more simple, most clever). Adjectives ending in -ful, -less, -ing, -ed always take more/most.",
      table: [
        ["Usually -er / -est", "Both possible", "Always more / most"],
        ["easy, happy, busy", "clever, simple, narrow, quiet, polite", "careful, useless, boring, tired"],
      ],
      examples: [
        { en: "The more/most form is common when the adjective comes after a linking verb or for emphasis: It couldn’t be more simple." },
        { en: "Real is always more real; right / wrong: more right / more wrong." },
      ],
    },
    {
      title: "Irregular and special forms",
      en: "Some adjectives have two comparative or superlative forms, and each form has its own use.",
      table: [
        ["Adjective", "Comparative", "Superlative", "Note"],
        ["old", "older / elder", "oldest / eldest", "elder/eldest only for family members, before a noun"],
        ["far", "further / farther", "furthest / farthest", "further also means “additional”"],
        ["late", "later / latter", "latest / last", "latter = second of two; last = final"],
      ],
      examples: [
        { en: "My elder sister / She is older than me. (not elder than)" },
        { en: "For further information, call us. (additional — not farther)" },
        { en: "Most + adjective without the = very (formal): It was a most interesting talk." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the comparative or superlative form of the word in brackets." },
      items: [
        { prompt: "She’s my ___ (old) sister. (family, before a noun)", blanks: [["elder", "older"]] },
        { prompt: "He’s three years ___ (old) than me.", blanks: [["older"]] },
        { prompt: "This is the ___ (narrow) street in the city.", blanks: [["narrowest", "most narrow"]] },
        { prompt: "For ___ (far) details, please visit our website.", blanks: [["further"]] },
        { prompt: "I was the ___ (tired) person in the room.", blanks: [["most tired"]] },
        { prompt: "Which is the ___ (late) version of the software?", blanks: [["latest"]] },
        { prompt: "It was the ___ (useful) advice I’ve ever had.", blanks: [["most useful"]] },
        { prompt: "Of the two options, I prefer the ___ (late).", blanks: [["latter"]] },
        { prompt: "The ___ (far) planet from the sun is Neptune.", blanks: [["farthest", "furthest"]] },
        { prompt: "That was a ___ (most) enjoyable evening. (= very)", blanks: [["most"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "My brother is ___ than me.", options: ["elder", "older", "eldest", "more old"], answer: 1 },
        { prompt: "Have you heard the ___ news?", options: ["last", "latest", "latter", "lately"], answer: 1 },
        { prompt: "We need ___ information before we decide.", options: ["farther", "further", "far", "farthest"], answer: 1 },
        { prompt: "She’s the ___ person I know.", options: ["most happy of", "happiest", "happier", "most happiest"], answer: 1 },
        { prompt: "This is ___ boring film I’ve ever seen.", options: ["the more", "the most", "most", "the boringest"], answer: 1 },
        { prompt: "It was a ___ interesting lecture. (= very)", options: ["more", "most", "the most", "much"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "My sister is elder than me.", answers: ["My sister is older than me."] },
        { prompt: "This is the most easy exercise.", answers: ["This is the easiest exercise."] },
        { prompt: "For farther information, contact the office.", answers: ["For further information, contact the office."] },
        { prompt: "She is more careful as her brother.", answers: ["She is more careful than her brother."] },
        { prompt: "He is the most tiredest of all.", answers: ["He is the most tired of all."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the word in brackets." },
      items: [
        { prompt: "Of the two plans, I prefer the second one. (latter)", answers: ["I prefer the latter."] },
        { prompt: "I need more information. (further)", answers: ["I need further information."] },
        { prompt: "She was born before all her siblings. (eldest)", answers: ["She is the eldest.", "She is the eldest child."] },
        { prompt: "It was a very interesting talk. (most)", answers: ["It was a most interesting talk."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["My", "eldest", "son", "is", "a doctor."] },
        { words: ["This", "is", "the", "most", "beautiful view."] },
        { words: ["For", "further", "details,", "call", "us."] },
        { words: ["She", "is", "cleverer", "than", "her brother."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Of tea and coffee,", "I prefer the former."],
        ["For further information,", "visit our website."],
        ["My elder brother", "is a pilot."],
        ["This is the latest", "model of the phone."],
        ["It was a most", "unusual experience."],
      ],
    },
  ],
})
