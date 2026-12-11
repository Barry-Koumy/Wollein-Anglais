import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 104,
  title: "Quite, pretty, rather and fairly",
  summary: { en: "Use quite, pretty, rather and fairly to make adjectives and adverbs weaker or stronger; learn the two meanings of quite." },
  lesson: [
    {
      title: "Quite and pretty",
      en: "Quite and pretty = less than very but more than a little. Pretty is informal. Quite goes before a/an: quite a nice day.",
      examples: [
        { en: "It’s quite cold today. / It’s pretty cold today." },
        { en: "She speaks English quite well." },
        { en: "It was quite a good film. (not a quite good film)" },
        { en: "I quite like jazz. (quite + verb)" },
      ],
    },
    {
      title: "Rather and fairly",
      en: "Fairly is weaker than quite. Rather is similar to quite, but we often use it for negative ideas, or for surprise. Rather can go before or after a/an.",
      table: [
        ["Word", "Typical use"],
        ["fairly", "a little: The hotel was fairly clean."],
        ["quite / pretty", "moderately: The hotel was quite clean."],
        ["rather", "often negative / surprising: The hotel was rather expensive."],
      ],
      examples: [
        { en: "It’s a rather long journey. / It’s rather a long journey." },
        { en: "Rather + comparative: It was rather more difficult than I expected." },
      ],
    },
    {
      title: "Quite = completely",
      en: "With some adjectives, quite means “completely”: quite sure, quite right, quite different, quite impossible, quite amazing, quite true, quite certain. Not quite = not completely.",
      examples: [
        { en: "Are you quite sure? (= completely sure)" },
        { en: "You’re quite right." },
        { en: "I haven’t quite finished." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with quite, pretty, rather or fairly." },
      items: [
        { prompt: "It was ___ a long walk, but we enjoyed it.", blanks: [["quite", "rather"]] },
        { prompt: "I’m not ___ ready yet. Give me five minutes.", blanks: [["quite"]] },
        { prompt: "You’re ___ right. I agree completely.", blanks: [["quite"]] },
        { prompt: "The exam was ___ easy, so I finished early.", blanks: [["quite", "fairly", "pretty", "rather"]] },
        { prompt: "It’s ___ cold today. Take a jacket.", blanks: [["quite", "pretty", "rather", "fairly"]] },
        { prompt: "The film was ___ more boring than I expected.", blanks: [["rather"]] },
        { prompt: "She’s ___ good at tennis, but not excellent.", blanks: [["quite", "fairly", "pretty"]] },
        { prompt: "Are you ___ sure you locked the door?", blanks: [["quite"]] },
        { prompt: "That’s ___ impossible. It can’t happen.", blanks: [["quite"]] },
        { prompt: "The meal was ___ expensive, I’m afraid.", blanks: [["rather", "quite", "pretty"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "It was ___ interesting book.", options: ["a quite", "quite an", "quite a", "an quite"], answer: 1 },
        { prompt: "I ___ enjoyed the concert.", options: ["rather much", "quite", "fairly", "pretty"], answer: 1 },
        { prompt: "That’s ___ different from what I thought.", options: ["fairly", "quite", "pretty a", "rather a"], answer: 1 },
        { prompt: "I’m sorry, I haven’t ___ finished.", options: ["pretty", "quite", "fairly", "rather"], answer: 1 },
        { prompt: "The weather was ___ worse than yesterday.", options: ["quite", "rather", "fairly", "pretty a"], answer: 1 },
        { prompt: "She’s ___ intelligent, but not a genius.", options: ["quite a", "fairly", "quite an", "rather a"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "It’s a quite big house.", answers: ["It’s quite a big house."] },
        { prompt: "You’re quite rightly.", answers: ["You’re quite right."] },
        { prompt: "I haven’t finished quite.", answers: ["I haven’t quite finished."] },
        { prompt: "It was a fairly a good meal.", answers: ["It was a fairly good meal."] },
        { prompt: "It was rather more cheap than I expected.", answers: ["It was rather cheaper than I expected."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using quite a / quite an." },
      items: [
        { prompt: "The house is rather big. (It’s quite…)", answers: ["It’s quite a big house."] },
        { prompt: "The story was fairly interesting. (It was quite…)", answers: ["It was quite an interesting story."] },
        { prompt: "The day was quite long. (It was quite…)", answers: ["It was quite a long day."] },
        { prompt: "The trip was quite expensive. (It was quite…)", answers: ["It was quite an expensive trip."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["It’s", "quite", "a", "long", "way."] },
        { words: ["I’m", "not", "quite", "sure."] },
        { words: ["The", "food", "was", "pretty", "good."] },
        { words: ["It", "was", "rather", "a", "strange experience."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I’m not quite", "ready to leave."],
        ["You’re quite", "right about that."],
        ["It was rather", "colder than I expected."],
        ["She speaks Italian fairly", "well, but she makes mistakes."],
        ["It’s pretty", "hot today, isn’t it?"],
      ],
    },
  ],
})
