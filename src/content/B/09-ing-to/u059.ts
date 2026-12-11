import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 59,
  title: "Prefer and would rather",
  summary: { en: "Use prefer to compare things in general, and would rather / would prefer for a particular situation." },
  lesson: [
    {
      title: "Prefer",
      en: "Prefer + noun / -ing / to-infinitive is used for general preferences. Note the patterns: prefer A to B; prefer doing A to doing B; prefer to do A rather than (do) B.",
      examples: [
        { en: "I prefer tea to coffee." },
        { en: "She prefers walking to cycling." },
        { en: "I prefer to live in the country rather than in a city." },
      ],
    },
    {
      title: "Would prefer and would rather",
      en: "For a particular situation, use would prefer + to-infinitive, or would rather + base verb (no to). The negative is would rather not.",
      table: [
        ["would prefer", "would rather"],
        ["I’d prefer to stay in tonight.", "I’d rather stay in tonight."],
        ["I’d prefer to walk than take the bus.", "I’d rather walk than take the bus."],
        ["I’d prefer not to go.", "I’d rather not go."],
      ],
      examples: [
      ],
    },
    {
      title: "Would rather somebody did",
      en: "When we want another person to do something, we use would rather + subject + past simple (with present or future meaning).",
      examples: [
        { en: "I’d rather you didn’t smoke in here." },
        { en: "Would you rather I called you later?" },
        { en: "I’d rather you told me the truth." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the correct form of the verb in brackets." },
      items: [
        { prompt: "I’d rather ___ (stay) at home tonight.", blanks: [["stay"]] },
        { prompt: "I’d prefer ___ (eat) out this evening.", blanks: [["to eat"]] },
        { prompt: "I prefer swimming ___ running.", blanks: [["to"]] },
        { prompt: "I’d rather you ___ (not / tell) anyone.", blanks: [["didn’t tell", "did not tell", "didn't tell"]] },
        { prompt: "She prefers ___ (read) to ___ (watch) TV.", blanks: [["reading"], ["watching"]] },
        { prompt: "I’d rather walk ___ take the bus.", blanks: [["than"]] },
        { prompt: "Would you rather I ___ (come) tomorrow?", blanks: [["came"]] },
        { prompt: "I’d rather ___ (not / talk) about it.", blanks: [["not talk"]] },
        { prompt: "I’d prefer ___ (not / go) to the party.", blanks: [["not to go"]] },
        { prompt: "I prefer to cook at home rather ___ eat out.", blanks: [["than"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I’d rather ___ by train.", options: ["to travel", "travel", "travelling", "travelled"], answer: 1 },
        { prompt: "I prefer tea ___ coffee.", options: ["than", "to", "that", "from"], answer: 1 },
        { prompt: "I’d prefer ___ now.", options: ["leave", "to leave", "leaving", "left"], answer: 1 },
        { prompt: "I’d rather you ___ late again.", options: ["won’t be", "weren’t", "aren’t", "not be"], answer: 1 },
        { prompt: "Would you rather ___ out or stay in?", options: ["to go", "go", "going", "went"], answer: 1 },
        { prompt: "I prefer ___ to driving.", options: ["to cycle", "cycling", "cycle", "cycled"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I’d rather to go home.", answers: ["I’d rather go home.", "I would rather go home."] },
        { prompt: "I prefer coffee than tea.", answers: ["I prefer coffee to tea."] },
        { prompt: "I’d rather you don’t say that.", answers: ["I’d rather you didn’t say that."] },
        { prompt: "I’d prefer staying here tonight.", answers: ["I’d prefer to stay here tonight.", "I would prefer to stay here tonight."] },
        { prompt: "I’d rather not to answer that.", answers: ["I’d rather not answer that."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite with would rather." },
      items: [
        { prompt: "I’d prefer to eat now.", answers: ["I’d rather eat now.", "I would rather eat now."] },
        { prompt: "I’d prefer not to go out.", answers: ["I’d rather not go out.", "I would rather not go out."] },
        { prompt: "I’d prefer you to pay in cash.", answers: ["I’d rather you paid in cash.", "I would rather you paid in cash."] },
        { prompt: "I’d prefer to walk than drive.", answers: ["I’d rather walk than drive.", "I would rather walk than drive."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I’d", "rather", "not", "go", "out tonight."] },
        { words: ["She", "prefers", "dogs", "to", "cats."] },
        { words: ["I’d", "rather", "you", "didn’t", "call", "so late."] },
        { words: ["Would", "you", "prefer", "to", "sit", "outside?"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I prefer summer", "to winter."],
        ["I’d rather stay in", "than go to the cinema."],
        ["I’d rather you", "came a bit earlier."],
        ["I’d prefer", "not to talk about it."],
        ["She prefers to work alone", "rather than in a team."],
      ],
    },
  ],
})
