import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 73,
  title: "Comparative phrases and clauses",
  summary: { en: "Use comparative phrases and clauses: as… as, the same as, than + clause, so… as, twice as… as, and comparisons with nouns." },
  lesson: [
    {
      title: "Comparative clauses",
      en: "After than and as we can use a noun phrase, a pronoun or a clause. In a clause, we often leave out repeated words or use an auxiliary.",
      examples: [
        { en: "He’s taller than his brother (is)." },
        { en: "The job was more difficult than I (had) expected." },
        { en: "She works harder than she used to." },
        { en: "It’s not as easy as it looks." },
        { en: "We can use a past participle: The hotel was better than expected." },
      ],
    },
    {
      title: "Equality, multiples and nouns",
      en: "As… as shows equality; not as/so… as shows inequality. Multiples use twice / three times / half as… as. We can compare nouns with as much/many… as and more/fewer/less… than.",
      table: [
        ["Pattern", "Example"],
        ["as + adj + as", "The new model is as fast as the old one."],
        ["not so/as + adj + as", "It’s not so cold as yesterday."],
        ["twice as + adj + as", "Petrol is twice as expensive as it was."],
        ["as much/many + noun + as", "I don’t have as much time as you."],
        ["the same + noun + as", "She has the same car as me."],
      ],
      examples: [
        { en: "Comparisons with like and similar to: His house is similar to mine. / It looks like a castle." },
        { en: "Different from (or to, in British English): This is different from what I ordered." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete the comparisons." },
      items: [
        { prompt: "The film was much longer ___ I expected.", blanks: [["than"]] },
        { prompt: "She’s just ___ talented as her sister.", blanks: [["as"]] },
        { prompt: "This box is ___ as heavy as that one. It weighs half.", blanks: [["half"]] },
        { prompt: "I don’t earn as ___ money as my boss.", blanks: [["much"]] },
        { prompt: "There weren’t as ___ people as last year.", blanks: [["many"]] },
        { prompt: "Your phone is the ___ as mine.", blanks: [["same"]] },
        { prompt: "The new system is very different ___ the old one.", blanks: [["from", "to"]] },
        { prompt: "Houses here cost three ___ as much as in my town.", blanks: [["times"]] },
        { prompt: "It’s not ___ hot as it was yesterday.", blanks: [["as", "so"]] },
        { prompt: "He drives more carefully ___ he used to.", blanks: [["than"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "The test was easier ___ I thought.", options: ["as", "than", "that", "then"], answer: 1 },
        { prompt: "She has the same dress ___ me.", options: ["like", "as", "than", "that"], answer: 1 },
        { prompt: "This hotel is twice ___ expensive as the other one.", options: ["more", "as", "so", "much"], answer: 1 },
        { prompt: "I have ___ books as you.", options: ["as much", "as many", "more many", "so much"], answer: 1 },
        { prompt: "The result was better ___ expected.", options: ["as", "than", "that", "from"], answer: 1 },
        { prompt: "My bag is similar ___ yours.", options: ["as", "to", "than", "with"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "She is as tall than her brother.", answers: ["She is as tall as her brother."] },
        { prompt: "This one is the same like that one.", answers: ["This one is the same as that one."] },
        { prompt: "I have more money as you.", answers: ["I have more money than you."] },
        { prompt: "The house is twice as big than ours.", answers: ["The house is twice as big as ours."] },
        { prompt: "I don’t have as many time as you.", answers: ["I don’t have as much time as you."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the words in brackets." },
      items: [
        { prompt: "The film wasn’t as good as I expected. (worse)", answers: ["The film was worse than I expected."] },
        { prompt: "Her salary is double his. (twice as much)", answers: ["She earns twice as much as he does.", "She earns twice as much as him."] },
        { prompt: "Tom has fewer friends than Ana. (as many)", answers: ["Tom doesn’t have as many friends as Ana."] },
        { prompt: "My phone and yours are the same model. (the same)", answers: ["My phone is the same as yours."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["It’s", "not", "as", "easy", "as it looks."] },
        { words: ["She", "earns", "twice", "as much", "as I do."] },
        { words: ["The", "exam", "was", "harder", "than expected."] },
        { words: ["I", "have", "the", "same", "bag as you."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The journey took longer", "than we had planned."],
        ["Life in the city is very different", "from life in a village."],
        ["He isn’t nearly as clever", "as he thinks he is."],
        ["Prices are three times as high", "as they were ten years ago."],
        ["I don’t have as much free time", "as I used to."],
      ],
    },
  ],
})
