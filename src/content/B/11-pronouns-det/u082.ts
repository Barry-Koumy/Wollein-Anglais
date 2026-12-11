import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 82,
  title: "Reflexive pronouns: myself, themselves, each other",
  summary: { en: "Use reflexive pronouns (myself, themselves) when subject and object are the same, by myself for “alone”, and each other for a mutual action." },
  lesson: [
    {
      title: "Reflexive pronouns",
      en: "We use myself, yourself, himself, herself, itself, ourselves, yourselves, themselves when the subject and object are the same person. We also use them for emphasis.",
      table: [
        ["Subject", "Reflexive"],
        ["I / you", "myself / yourself"],
        ["he / she / it", "himself / herself / itself"],
        ["we / you (plural) / they", "ourselves / yourselves / themselves"],
      ],
      examples: [
        { en: "She cut herself while cooking." },
        { en: "Help yourselves to drinks!" },
        { en: "I fixed the car myself. (nobody helped me)" },
      ],
    },
    {
      title: "Verbs without reflexive pronouns",
      en: "Some verbs that are reflexive in other languages are not reflexive in English: feel, relax, concentrate, meet, wash, dress, shave (unless for emphasis).",
      examples: [
        { en: "I feel great today. (not I feel myself)" },
        { en: "Try to relax." },
        { en: "He got up, washed and got dressed." },
      ],
    },
    {
      title: "Each other; by myself",
      en: "Each other (or one another) shows a mutual action: A does it to B and B does it to A. By myself = alone.",
      examples: [
        { en: "They looked at themselves in the mirror. (each looked at his/her own reflection)" },
        { en: "They looked at each other. (A looked at B, B looked at A)" },
        { en: "She lives by herself." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a reflexive pronoun or each other." },
      items: [
        { prompt: "Be careful! You’ll hurt ___.", blanks: [["yourself", "yourselves"]] },
        { prompt: "We enjoyed ___ at the party.", blanks: [["ourselves"]] },
        { prompt: "He taught ___ to play the guitar.", blanks: [["himself"]] },
        { prompt: "The children dressed ___ without help.", blanks: [["themselves"]] },
        { prompt: "Sam and Anna have known ___ since school.", blanks: [["each other", "one another"]] },
        { prompt: "The machine switches ___ off automatically.", blanks: [["itself"]] },
        { prompt: "I made this cake ___.", blanks: [["myself"]] },
        { prompt: "They send ___ messages every day.", blanks: [["each other", "one another"]] },
        { prompt: "Did you paint the house ___, Tom?", blanks: [["yourself"]] },
        { prompt: "She looked at ___ in the mirror.", blanks: [["herself"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I can’t concentrate ___.", options: ["myself", "–", "me", "by me"], answer: 1 },
        { prompt: "Please help ___ to some cake, everyone.", options: ["yourself", "yourselves", "ourselves", "themselves"], answer: 1 },
        { prompt: "They hate ___. They are always arguing.", options: ["themselves", "each other", "itself", "ourselves"], answer: 1 },
        { prompt: "He lives ___. He doesn’t have a flatmate.", options: ["by him", "by himself", "himself alone", "of himself"], answer: 1 },
        { prompt: "Do you feel ___ today?", options: ["better yourself", "better", "yourself better", "better you"], answer: 1 },
        { prompt: "Let’s meet ___ at the station.", options: ["ourselves", "–", "each other", "us"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I feel myself tired.", answers: ["I feel tired."] },
        { prompt: "They introduced themself.", answers: ["They introduced themselves."] },
        { prompt: "We looked at ourselves and smiled. (She looked at me; I looked at her.)", answers: ["We looked at each other and smiled."] },
        { prompt: "She did it by her own.", answers: ["She did it by herself.", "She did it on her own."] },
        { prompt: "He hurt him when he fell.", answers: ["He hurt himself when he fell."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using a reflexive pronoun or by + reflexive." },
      items: [
        { prompt: "Nobody helped me. I built it.", answers: ["I built it myself."] },
        { prompt: "She was alone at home.", answers: ["She was at home by herself."] },
        { prompt: "I love you and you love me. (We…)", answers: ["We love each other."] },
        { prompt: "The door closed. Nobody touched it.", answers: ["The door closed by itself."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Did", "you", "enjoy", "yourselves?"] },
        { words: ["She", "lives", "by", "herself."] },
        { words: ["They", "don’t", "talk", "to", "each other."] },
        { words: ["He", "cut", "himself", "shaving."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Help yourself", "to some coffee."],
        ["They blamed", "themselves for the accident."],
        ["We’ve known", "each other for years."],
        ["The cat washed", "itself carefully."],
        ["I taught", "myself to swim."],
      ],
    },
  ],
})
