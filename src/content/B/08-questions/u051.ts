import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 51,
  title: "Auxiliary verbs in short answers; I think so / I hope so",
  summary: { en: "Use auxiliary verbs to avoid repeating, in short answers, with so/neither, and in I think so / I hope not." },
  lesson: [
    {
      title: "Auxiliary verbs instead of repeating",
      en: "We often use an auxiliary verb (am, is, have, do, can, will…) instead of repeating a whole verb phrase. For the present and past simple we use do/does/did.",
      examples: [
        { en: "“Have you finished?” “Yes, I have.”" },
        { en: "I wasn’t tired, but my friends were." },
        { en: "“Do you like opera?” “No, I don’t, but my wife does.”" },
        { en: "She can swim faster than I can." },
        { en: "Short questions show interest: “I’ve just won a prize.” “Have you? That’s great!”" },
      ],
    },
    {
      title: "So and neither",
      en: "So + auxiliary + subject = also (after a positive sentence). Neither / Nor + auxiliary + subject = also not (after a negative sentence).",
      table: [
        ["Statement", "Agreement"],
        ["I’m hungry.", "So am I."],
        ["I don’t like fish.", "Neither do I. / Nor do I."],
        ["Tom has been to Peru.", "So has Emma."],
        ["I can’t swim.", "Neither can I."],
      ],
      examples: [
      ],
    },
    {
      title: "I think so / I hope not",
      en: "We use so after think, hope, expect, suppose, guess, I’m afraid to avoid repeating a clause. For negatives: I don’t think so / I hope not / I’m afraid not / I suppose not.",
      examples: [
        { en: "“Is it going to rain?” “I hope not.”" },
        { en: "“Will you be home early?” “I think so.”" },
        { en: "“Is the shop open?” “I don’t think so.”" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with an auxiliary verb (am, is, are, do, does, did, have, has, can, will…)." },
      items: [
        { prompt: "“Are you hungry?” “Yes, I ___.”", blanks: [["am"]] },
        { prompt: "I don’t like coffee, but my sister ___.", blanks: [["does"]] },
        { prompt: "“Have you seen Tom?” “No, I ___.”", blanks: [["haven’t", "have not", "haven't"]] },
        { prompt: "She can speak French, but I ___.", blanks: [["can’t", "cannot", "can't"]] },
        { prompt: "“I’m tired.” “So ___ I.”", blanks: [["am"]] },
        { prompt: "“I didn’t go to the party.” “Neither ___ I.”", blanks: [["did"]] },
        { prompt: "He said he would help, but he ___.", blanks: [["didn’t", "did not", "didn't"]] },
        { prompt: "“I’ve been to Japan.” “So ___ my brother.”", blanks: [["has"]] },
        { prompt: "“I won’t be there.” “Nor ___ we.”", blanks: [["will"]] },
        { prompt: "“I bought a new car.” “___ you? What kind?”", blanks: [["Did"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "“I love chocolate.” “So ___ I.”", options: ["am", "do", "have", "love"], answer: 1 },
        { prompt: "“I can’t drive.” “Neither ___ I.”", options: ["do", "can", "am", "can’t"], answer: 1 },
        { prompt: "“Is it going to snow?” “I ___ not.”", options: ["think", "hope", "don’t think", "am"], answer: 1 },
        { prompt: "“Will the train be late?” “I don’t ___.”", options: ["think it", "think so", "hope so", "so think"], answer: 1 },
        { prompt: "“I wasn’t at school yesterday.” “Neither ___ Lucy.”", options: ["did", "was", "wasn’t", "is"], answer: 1 },
        { prompt: "“She has a dog.” “___ she? I didn’t know.”", options: ["Is", "Has", "Does", "Did"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "“I’m cold.” “So I am.”", answers: ["“I’m cold.” “So am I.”"] },
        { prompt: "“I don’t eat meat.” “Neither I do.”", answers: ["“I don’t eat meat.” “Neither do I.”"] },
        { prompt: "“Is she coming?” “I think yes.”", answers: ["“Is she coming?” “I think so.”"] },
        { prompt: "“Will it rain?” “I don’t hope so.”", answers: ["“Will it rain?” “I hope not.”"] },
        { prompt: "“I like tennis.” “So am I.”", answers: ["“I like tennis.” “So do I.”"] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Agree with these statements using So… or Neither…." },
      items: [
        { prompt: "I’m very tired.", answers: ["So am I."] },
        { prompt: "I didn’t sleep well.", answers: ["Neither did I.", "Nor did I."] },
        { prompt: "I’ve never been to Spain.", answers: ["Neither have I.", "Nor have I."] },
        { prompt: "I can play the piano.", answers: ["So can I."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "don’t", "think", "so."] },
        { words: ["So", "does", "my brother."] },
        { words: ["Neither", "have", "I."] },
        { words: ["I’m", "afraid", "not."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the statements and responses." },
      pairs: [
        ["“I’m going to Rome.”", "“Are you? Lucky you!”"],
        ["“I don’t understand.”", "“Neither do I.”"],
        ["“Is the shop still open?”", "“I think so.”"],
        ["“I’ve lost my wallet.”", "“Have you? Oh no!”"],
        ["“I can’t come tonight.”", "“Nor can I.”"],
      ],
    },
  ],
})
