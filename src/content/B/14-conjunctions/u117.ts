import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 117,
  title: "Like or as?",
  summary: { en: "Use like + noun/pronoun for similarity and as + noun for a role or job; as + clause for “in the same way”." },
  lesson: [
    {
      title: "Like = similar to",
      en: "Like is a preposition, so it is followed by a noun, pronoun or -ing. It means “similar to” or “for example”.",
      examples: [
        { en: "She looks like her mother." },
        { en: "What a lovely house! It’s like a palace." },
        { en: "I enjoy outdoor sports like cycling and climbing." },
        { en: "Don’t talk like that!" },
      ],
    },
    {
      title: "As = in the role of",
      en: "As + noun means “in the role of”, “in the position of” — it describes a real job or function.",
      table: [
        ["like (similar, not real)", "as (real role)"],
        ["He talks like a teacher. (He isn’t one.)", "He works as a teacher. (He is one.)"],
        ["The room was like an oven.", "We used the room as an office."],
      ],
      examples: [
        { en: "As a child, I lived in Ireland. (when I was a child)" },
      ],
    },
    {
      title: "As + clause",
      en: "As (conjunction) + subject + verb means “in the same way”. In informal English like is also used, but as is more correct. Some fixed expressions: as usual, as I said, as you know, such as.",
      examples: [
        { en: "Do it as I showed you." },
        { en: "As usual, he was late." },
        { en: "As you know, the meeting has been cancelled." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with like or as." },
      items: [
        { prompt: "She works ___ a nurse in a hospital.", blanks: [["as"]] },
        { prompt: "Your perfume smells ___ roses.", blanks: [["like"]] },
        { prompt: "___ a teenager, I wanted to be a pilot.", blanks: [["As"]] },
        { prompt: "He sings ___ an angel.", blanks: [["like"]] },
        { prompt: "___ usual, she arrived late.", blanks: [["As"]] },
        { prompt: "We used the old box ___ a table.", blanks: [["as"]] },
        { prompt: "I don’t like cities ___ London — they’re too big.", blanks: [["like"]] },
        { prompt: "Do exactly ___ I say.", blanks: [["as"]] },
        { prompt: "That sounds ___ a good idea.", blanks: [["like"]] },
        { prompt: "___ you know, I’m leaving next month.", blanks: [["As"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "She looks ___ a film star.", options: ["as", "like", "as if", "such"], answer: 1 },
        { prompt: "He got a job ___ a waiter.", options: ["like", "as", "as if", "for"], answer: 1 },
        { prompt: "___ I said, the shop is closed.", options: ["Like", "As", "As if", "Such"], answer: 1 },
        { prompt: "It was ___ a dream.", options: ["as", "like", "as if", "so"], answer: 1 },
        { prompt: "I worked ___ a tour guide last summer.", options: ["like", "as", "such as", "so"], answer: 1 },
        { prompt: "I love fruit ___ mangoes and pineapples.", options: ["as", "like", "as if", "so as"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "She works like a manager in a bank.", answers: ["She works as a manager in a bank."] },
        { prompt: "He behaves as a child. (He is an adult.)", answers: ["He behaves like a child."] },
        { prompt: "Like I told you, we’re closing early.", answers: ["As I told you, we’re closing early."] },
        { prompt: "Like usual, he forgot his keys.", answers: ["As usual, he forgot his keys."] },
        { prompt: "It feels as a holiday.", answers: ["It feels like a holiday."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using like or as." },
      items: [
        { prompt: "He is a doctor by profession. (He works…)", answers: ["He works as a doctor."] },
        { prompt: "She is similar to her father. (She looks…)", answers: ["She looks like her father."] },
        { prompt: "When I was a student, I lived in Paris. (As…)", answers: ["As a student, I lived in Paris."] },
        { prompt: "The room was very hot — similar to a sauna. (The room was…)", answers: ["The room was like a sauna."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["He", "works", "as", "a", "chef."] },
        { words: ["It", "tastes", "like", "chicken."] },
        { words: ["As", "usual,", "she", "was", "late."] },
        { words: ["Do", "it", "as", "I", "showed you."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["She works", "as a translator."],
        ["You look", "like your brother."],
        ["As a child,", "he was very shy."],
        ["I love sports", "like tennis and golf."],
        ["As I said before,", "this is very important."],
      ],
    },
  ],
})
