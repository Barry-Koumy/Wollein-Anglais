import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 103,
  title: "Enough and too",
  summary: { en: "Use enough after adjectives and before nouns, and too + adjective/adverb, often with for somebody and to-infinitive." },
  lesson: [
    {
      title: "Enough",
      en: "Enough goes after an adjective or adverb, but before a noun.",
      table: [
        ["adjective/adverb + enough", "enough + noun"],
        ["He isn’t old enough to drive.", "We don’t have enough money."],
        ["You’re not walking fast enough.", "Is there enough time?"],
      ],
      examples: [
        { en: "The water isn’t warm enough for swimming." },
        { en: "I didn’t sleep enough last night. (enough alone, after a verb)" },
      ],
    },
    {
      title: "Too",
      en: "Too + adjective/adverb = more than is good or possible. Too much + uncountable noun, too many + plural noun. Compare too (= more than necessary) and very.",
      examples: [
        { en: "This coffee is too hot to drink." },
        { en: "You’re driving too fast." },
        { en: "There’s too much salt in this soup." },
        { en: "There were too many people." },
        { en: "The bag was very heavy, but I carried it. / The bag was too heavy. I couldn’t carry it." },
      ],
    },
    {
      title: "For somebody / to do something",
      en: "After enough and too we often use for + person and/or to + infinitive. We don’t repeat the object at the end.",
      examples: [
        { en: "The box was too heavy for me to lift. (not to lift it)" },
        { en: "The film is too violent for children." },
        { en: "Is the water clean enough to drink?" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with too, too much, too many or enough." },
      items: [
        { prompt: "I can’t buy it. It’s ___ expensive.", blanks: [["too"]] },
        { prompt: "We haven’t got ___ chairs for everyone.", blanks: [["enough"]] },
        { prompt: "There’s ___ sugar in this tea.", blanks: [["too much"]] },
        { prompt: "He isn’t tall ___ to reach the shelf.", blanks: [["enough"]] },
        { prompt: "There are ___ cars in the city centre.", blanks: [["too many"]] },
        { prompt: "Are you warm ___?", blanks: [["enough"]] },
        { prompt: "She was ___ tired to go out.", blanks: [["too"]] },
        { prompt: "I didn’t have ___ time to finish the test.", blanks: [["enough"]] },
        { prompt: "You talk ___! Let other people speak.", blanks: [["too much"]] },
        { prompt: "The jacket wasn’t big ___ for me.", blanks: [["enough"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "She isn’t ___ to vote.", options: ["enough old", "old enough", "too old", "very old enough"], answer: 1 },
        { prompt: "There isn’t ___ for everyone.", options: ["food enough", "enough food", "too food", "food too"], answer: 1 },
        { prompt: "The coffee is ___ to drink.", options: ["very hot", "too hot", "hot enough", "too much hot"], answer: 1 },
        { prompt: "I’ve eaten ___. I feel sick.", options: ["too many", "too much", "enough much", "too"], answer: 1 },
        { prompt: "The box was too heavy for me to ___.", options: ["lift it", "lift", "lifting", "lifted"], answer: 1 },
        { prompt: "There were ___ people in the room.", options: ["too much", "too many", "enough of", "too"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "He isn’t enough old to drive.", answers: ["He isn’t old enough to drive."] },
        { prompt: "There are too much cars in this street.", answers: ["There are too many cars in this street."] },
        { prompt: "The water is too cold to swim in it.", answers: ["The water is too cold to swim in."] },
        { prompt: "We don’t have money enough.", answers: ["We don’t have enough money."] },
        { prompt: "This bag is too much heavy.", answers: ["This bag is too heavy."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using too or enough." },
      items: [
        { prompt: "The shelf is too high. I can’t reach it. (I’m not tall…)", answers: ["I’m not tall enough to reach it.", "I’m not tall enough to reach the shelf."] },
        { prompt: "He is very young. He can’t drive. (He’s too…)", answers: ["He’s too young to drive.", "He is too young to drive."] },
        { prompt: "The room isn’t big. We can’t have a party there. (The room is too…)", answers: ["The room is too small for a party.", "The room is too small to have a party in."] },
        { prompt: "The tea is very hot. I can’t drink it. (The tea is too…)", answers: ["The tea is too hot to drink.", "The tea is too hot for me to drink."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I’m", "not", "hungry", "enough", "to eat that."] },
        { words: ["It’s", "too", "cold", "to", "go swimming."] },
        { words: ["There", "aren’t", "enough", "seats", "for us."] },
        { words: ["She", "spends", "too", "much", "money."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The shoes were too small", "for me to wear."],
        ["The water is warm enough", "to swim in."],
        ["We left early because there were", "too many people."],
        ["I didn’t study enough", "and I failed the test."],
        ["The music is too loud", "for me to concentrate."],
      ],
    },
  ],
})
