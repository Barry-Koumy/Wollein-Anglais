import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 60,
  title: "Reflexive pronouns: emphasis and special uses",
  summary: { en: "Use reflexive pronouns for emphasis (I did it myself), after prepositions, and in special expressions; know when not to use them." },
  lesson: [
    {
      title: "Emphatic use",
      en: "Reflexive pronouns can emphasise the subject or object: “that person and nobody else”, or “without help”. In this use they are not essential to the sentence and can go after the noun or at the end.",
      examples: [
        { en: "The president himself opened the exhibition." },
        { en: "I built the shed myself. (without help)" },
        { en: "The hotel itself was lovely, but the area was noisy." },
        { en: "Did you cut your hair yourself?" },
      ],
    },
    {
      title: "After prepositions",
      en: "After a preposition we use a reflexive pronoun when it refers to the subject, but an object pronoun after prepositions of place and after with meaning “accompanied by”.",
      table: [
        ["Reflexive (refers to subject)", "Object pronoun (place / with)"],
        ["She talks to herself.", "She put her bag beside her."],
        ["He’s very proud of himself.", "I didn’t have any money with me."],
        ["Look after yourself!", "He closed the door behind him."],
      ],
      examples: [
      ],
    },
    {
      title: "Special expressions; verbs without reflexives",
      en: "Common expressions: by myself (alone), help yourself, enjoy yourself, make yourself at home, behave yourself, (all) to myself (not shared), be yourself. Some verbs that are reflexive in other languages are not reflexive in English: relax, concentrate, feel, meet, wake up, get dressed, worry (but: hurt yourself, introduce yourself).",
      examples: [
        { en: "I had the whole house to myself." },
        { en: "Help yourselves to drinks." },
        { en: "Just relax. (not relax yourself)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a reflexive pronoun or an object pronoun." },
      items: [
        { prompt: "I’d like to speak to the manager ___.", blanks: [["himself", "herself"]] },
        { prompt: "She looked around ___ but saw nobody.", blanks: [["her"]] },
        { prompt: "Did you make this cake ___?", blanks: [["yourself", "yourselves"]] },
        { prompt: "They had the beach all to ___.", blanks: [["themselves"]] },
        { prompt: "He took his little brother with ___.", blanks: [["him"]] },
        { prompt: "Make ___ at home.", blanks: [["yourself", "yourselves"]] },
        { prompt: "We enjoyed ___ at the festival.", blanks: [["ourselves"]] },
        { prompt: "The film ___ was boring, but the music was great.", blanks: [["itself"]] },
        { prompt: "She’s always talking to ___.", blanks: [["herself"]] },
        { prompt: "The teacher ___ didn’t know the answer!", blanks: [["himself", "herself"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I can’t concentrate ___ today.", options: ["myself", "–", "me", "on myself"], answer: 1 },
        { prompt: "He put the box down next to ___.", options: ["himself", "him", "he", "his self"], answer: 1 },
        { prompt: "The children behaved ___ very well.", options: ["them", "themselves", "theirselves", "themself"], answer: 1 },
        { prompt: "She lives by ___.", options: ["her", "herself", "hers", "her own self"], answer: 1 },
        { prompt: "The Queen ___ came to visit.", options: ["itself", "herself", "her", "she"], answer: 1 },
        { prompt: "Don’t worry ___. It’ll be fine.", options: ["yourself", "–", "you", "to yourself"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I need to relax myself after work.", answers: ["I need to relax after work."] },
        { prompt: "He closed the door behind himself.", answers: ["He closed the door behind him."] },
        { prompt: "They enjoyed theirselves at the party.", answers: ["They enjoyed themselves at the party."] },
        { prompt: "Please help you to some coffee.", answers: ["Please help yourself to some coffee.", "Please help yourselves to some coffee."] },
        { prompt: "She hurt her while playing tennis.", answers: ["She hurt herself while playing tennis."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using a reflexive pronoun for emphasis or the expression in brackets." },
      items: [
        { prompt: "Nobody helped me paint the room.", answers: ["I painted the room myself."] },
        { prompt: "The director, not an assistant, called me.", answers: ["The director himself called me.", "The director herself called me."] },
        { prompt: "I didn’t have to share the room with anyone. (to myself)", answers: ["I had the room to myself."] },
        { prompt: "She was alone at the cinema. (by herself)", answers: ["She went to the cinema by herself."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "had", "the", "flat", "to myself."] },
        { words: ["The", "mayor", "herself", "opened", "the park."] },
        { words: ["Did", "you", "enjoy", "yourselves?"] },
        { words: ["He", "took", "an", "umbrella", "with him."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The idea itself is good,", "but it will be expensive."],
        ["I don’t trust anyone.", "I’ll do it myself."],
        ["She had the whole office", "to herself on Friday."],
        ["Please make yourselves", "at home."],
        ["He looked behind him", "and saw a dog following."],
      ],
    },
  ],
})
