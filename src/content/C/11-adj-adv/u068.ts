import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 68,
  title: "Gradable and non-gradable adjectives (2): modifying adverbs",
  summary: { en: "Use modifying adverbs with adjectives: collocations (highly unlikely, deeply concerned), focusing adverbs and adverbs with comparatives." },
  lesson: [
    {
      title: "Adverb + adjective collocations",
      en: "Certain adverbs combine with certain adjectives. These collocations are common in formal and written English.",
      table: [
        ["Adverb", "Typical adjectives"],
        ["highly", "unlikely, successful, recommended, qualified, effective"],
        ["deeply", "concerned, disappointed, moved, committed, rooted"],
        ["bitterly", "disappointed, cold, opposed"],
        ["perfectly", "normal, reasonable, acceptable, safe"],
        ["seriously / badly", "injured, ill, damaged"],
        ["fully", "aware, qualified, booked"],
      ],
      examples: [
        { en: "It’s highly unlikely that he’ll come." },
        { en: "We were bitterly disappointed with the result." },
        { en: "She is fully aware of the risks." },
      ],
    },
    {
      title: "Adverbs with comparatives and too",
      en: "Before comparatives, we use much, far, a lot, a little, slightly, considerably, significantly, rather, even (not very). Before too, we use much, far, a little, rather (not very).",
      examples: [
        { en: "This one is far better. (not very better)" },
        { en: "It’s considerably more expensive." },
        { en: "The shoes are much too small." },
        { en: "Very much + comparative is also possible: very much better." },
        { en: "Not at all / not in the least + gradable adjective for strong negatives: I’m not in the least surprised." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a suitable adverb (highly, deeply, bitterly, perfectly, fully, seriously, far, much, slightly, considerably)." },
      items: [
        { prompt: "It’s ___ unlikely that it will snow in July.", blanks: [["highly"]] },
        { prompt: "The fans were ___ disappointed by the defeat.", blanks: [["bitterly", "deeply"]] },
        { prompt: "Your request is ___ reasonable.", blanks: [["perfectly"]] },
        { prompt: "She was ___ injured in the accident.", blanks: [["seriously", "badly"]] },
        { prompt: "The hotel is ___ booked for the summer.", blanks: [["fully"]] },
        { prompt: "This method is ___ better than the old one.", blanks: [["far", "much", "considerably"]] },
        { prompt: "The dress was ___ too small for her.", blanks: [["much", "far"]] },
        { prompt: "I was ___ moved by his speech.", blanks: [["deeply"]] },
        { prompt: "The price has risen ___. It’s now 5% higher.", blanks: [["slightly", "considerably"]] },
        { prompt: "He is a ___ qualified engineer.", blanks: [["highly", "fully"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "This film is ___ better than the first one.", options: ["very", "far", "too", "so"], answer: 1 },
        { prompt: "I’m ___ aware of the problem.", options: ["highly", "fully", "bitterly", "deeply"], answer: 1 },
        { prompt: "The restaurant is ___ recommended.", options: ["bitterly", "highly", "deeply", "perfectly"], answer: 1 },
        { prompt: "It was ___ cold in the mountains.", options: ["highly", "bitterly", "fully", "deeply"], answer: 1 },
        { prompt: "These shoes are ___ too big.", options: ["very", "much", "so", "more"], answer: 1 },
        { prompt: "It’s ___ safe to swim here.", options: ["highly", "perfectly", "bitterly", "fully"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "This hotel is very cheaper than the other.", answers: ["This hotel is much cheaper than the other.", "This hotel is far cheaper than the other."] },
        { prompt: "I’m bitterly concerned about the situation.", answers: ["I’m deeply concerned about the situation."] },
        { prompt: "The coat is very too expensive.", answers: ["The coat is much too expensive.", "The coat is far too expensive."] },
        { prompt: "It’s deeply unlikely he’ll win.", answers: ["It’s highly unlikely he’ll win."] },
        { prompt: "She was highly injured in the crash.", answers: ["She was seriously injured in the crash.", "She was badly injured in the crash."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the adverb in brackets." },
      items: [
        { prompt: "There’s very little chance that she’ll agree. (highly)", answers: ["It’s highly unlikely that she’ll agree."] },
        { prompt: "This car is a lot more expensive. (considerably)", answers: ["This car is considerably more expensive."] },
        { prompt: "I know about the risks completely. (fully aware)", answers: ["I’m fully aware of the risks."] },
        { prompt: "We were very sad and disappointed. (bitterly)", answers: ["We were bitterly disappointed."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["It’s", "highly", "unlikely", "to rain."] },
        { words: ["I’m", "deeply", "sorry", "for your loss."] },
        { words: ["This", "is", "far", "more", "interesting."] },
        { words: ["She’s", "fully", "aware", "of the danger."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The book is highly", "recommended by critics."],
        ["They were seriously", "injured in the crash."],
        ["I was deeply", "moved by the film."],
        ["It’s a perfectly", "normal reaction."],
        ["The new model is significantly", "faster than the old one."],
      ],
    },
  ],
})
