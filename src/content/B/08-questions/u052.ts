import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 52,
  title: "Question tags",
  summary: { en: "Use question tags (isn’t it? / do you?) to check information or ask for agreement." },
  lesson: [
    {
      title: "Form",
      en: "A question tag is a short question at the end of a sentence. A positive sentence has a negative tag; a negative sentence has a positive tag. The tag uses the same auxiliary verb (or do/does/did) and a pronoun.",
      table: [
        ["Sentence", "Tag"],
        ["It’s cold,", "isn’t it?"],
        ["You don’t smoke,", "do you?"],
        ["She lives here,", "doesn’t she?"],
        ["They went home,", "didn’t they?"],
        ["You haven’t seen Joe,", "have you?"],
        ["He can swim,", "can’t he?"],
      ],
      examples: [
        { en: "You’re coming tonight, aren’t you?" },
      ],
    },
    {
      title: "Special cases and meaning",
      en: "I am → aren’t I? Let’s → shall we? Imperative → will you? / can you? There is → isn’t there? Negative words (never, nobody, nothing) make the sentence negative, so the tag is positive.",
      examples: [
        { en: "I’m late, aren’t I?" },
        { en: "Let’s go out, shall we?" },
        { en: "Open the door, will you?" },
        { en: "Nobody called, did they?" },
        { en: "You never listen, do you?" },
        { en: "With falling intonation we expect agreement; with rising intonation it is a real question." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a question tag." },
      items: [
        { prompt: "It’s a lovely day, ___?", blanks: [["isn’t it", "is not it", "isn't it"]] },
        { prompt: "You don’t like fish, ___?", blanks: [["do you"]] },
        { prompt: "She can drive, ___?", blanks: [["can’t she", "cannot she", "can't she"]] },
        { prompt: "They went to Italy, ___?", blanks: [["didn’t they", "didn't they"]] },
        { prompt: "You’ve met Tom, ___?", blanks: [["haven’t you", "haven't you"]] },
        { prompt: "He isn’t married, ___?", blanks: [["is he"]] },
        { prompt: "I’m right, ___?", blanks: [["aren’t I", "aren't I"]] },
        { prompt: "Let’s have a break, ___?", blanks: [["shall we"]] },
        { prompt: "Nobody phoned, ___?", blanks: [["did they"]] },
        { prompt: "Pass me the salt, ___?", blanks: [["will you", "can you", "could you", "would you"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "You’re a doctor, ___?", options: ["are you", "aren’t you", "don’t you", "isn’t it"], answer: 1 },
        { prompt: "She works here, ___?", options: ["isn’t she", "doesn’t she", "does she", "didn’t she"], answer: 1 },
        { prompt: "There’s a bank near here, ___?", options: ["isn’t it", "isn’t there", "is there", "hasn’t it"], answer: 1 },
        { prompt: "You never eat meat, ___?", options: ["don’t you", "do you", "aren’t you", "never you"], answer: 1 },
        { prompt: "Let’s go to the beach, ___?", options: ["let’s we", "shall we", "will we", "don’t we"], answer: 1 },
        { prompt: "He won’t be late, ___?", options: ["won’t he", "will he", "does he", "is he"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "You live in London, isn’t it?", answers: ["You live in London, don’t you?"] },
        { prompt: "She’s been here before, isn’t she?", answers: ["She’s been here before, hasn’t she?"] },
        { prompt: "I’m late, amn’t I?", answers: ["I’m late, aren’t I?"] },
        { prompt: "They didn’t call, didn’t they?", answers: ["They didn’t call, did they?"] },
        { prompt: "Let’s start, will we?", answers: ["Let’s start, shall we?"] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Add a question tag." },
      items: [
        { prompt: "You’re tired.", answers: ["You’re tired, aren’t you?"] },
        { prompt: "She didn’t come.", answers: ["She didn’t come, did she?"] },
        { prompt: "They’ll help us.", answers: ["They’ll help us, won’t they?"] },
        { prompt: "He has finished.", answers: ["He has finished, hasn’t he?"] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["You", "can", "swim,", "can’t", "you?"] },
        { words: ["It", "wasn’t", "expensive,", "was", "it?"] },
        { words: ["Let’s", "eat", "out,", "shall", "we?"] },
        { words: ["You’ve", "been", "there,", "haven’t", "you?"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentences with the tags." },
      pairs: [
        ["You speak German,", "don’t you?"],
        ["She’s from Brazil,", "isn’t she?"],
        ["They haven’t arrived,", "have they?"],
        ["He’ll be here soon,", "won’t he?"],
        ["I’m invited,", "aren’t I?"],
      ],
    },
  ],
})
