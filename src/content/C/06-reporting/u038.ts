import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 38,
  title: "Reporting with nouns and adjectives: the claim that…",
  summary: { en: "Report with nouns and adjectives followed by that-clauses or to-infinitives: the claim that…, a promise to…, I’m sure that…." },
  lesson: [
    {
      title: "Reporting nouns",
      en: "Many reporting verbs have related nouns that can be followed by a that-clause or a to-infinitive. These are common in formal and news writing.",
      table: [
        ["Noun + that-clause", "Noun + to-infinitive"],
        ["the claim that he was innocent", "a promise to reduce taxes"],
        ["the fact that she resigned", "a decision to close the factory"],
        ["the news that prices would rise", "a request to leave"],
        ["the suggestion that we should wait", "an offer to help"],
      ],
      examples: [
        { en: "There is growing concern that the river is polluted." },
        { en: "The government’s promise to build more homes was broken." },
        { en: "We cannot say the fact to: the fact that is the only pattern." },
      ],
    },
    {
      title: "Reporting adjectives",
      en: "Adjectives of feeling, certainty and knowledge can be followed by a that-clause, and some by a to-infinitive.",
      examples: [
        { en: "I’m sure that she’ll pass." },
        { en: "She was aware that she was being watched." },
        { en: "He was convinced that he was right." },
        { en: "We were surprised to hear the news." },
        { en: "Common adjectives: afraid, aware, certain, confident, convinced, disappointed, glad, pleased, sorry, sure, surprised." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a suitable noun or adjective (claim, decision, fact, promise, news, aware, sure, convinced, suggestion, offer)." },
      items: [
        { prompt: "The ___ that she had lied shocked everyone.", blanks: [["fact", "news", "claim"]] },
        { prompt: "His ___ to resign surprised the board.", blanks: [["decision", "offer"]] },
        { prompt: "The minister made a ___ to cut taxes.", blanks: [["promise"]] },
        { prompt: "I’m not ___ that this is the right way.", blanks: [["sure", "convinced", "certain"]] },
        { prompt: "Were you ___ that the shop had closed?", blanks: [["aware"]] },
        { prompt: "The ___ that he was a spy was never proved.", blanks: [["claim", "suggestion"]] },
        { prompt: "We were delighted by the ___ that you’re getting married.", blanks: [["news"]] },
        { prompt: "She’s ___ that she’s going to win.", blanks: [["convinced", "sure", "certain", "confident"]] },
        { prompt: "They rejected our ___ that we should share the costs.", blanks: [["suggestion", "proposal"]] },
        { prompt: "He made an ___ to drive us home.", blanks: [["offer"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "The ___ that he was guilty was never proved.", options: ["offer", "claim", "decision", "promise"], answer: 1 },
        { prompt: "She made a ___ to work harder.", options: ["fact", "promise", "claim that", "news"], answer: 1 },
        { prompt: "I’m ___ that I left my keys here.", options: ["aware of", "sure", "sure of", "certain of that"], answer: 1 },
        { prompt: "Her ___ to leave the company surprised us.", options: ["fact", "decision", "news", "claim that"], answer: 1 },
        { prompt: "We were ___ to hear about your accident.", options: ["sorry that", "sorry", "sorrow", "sorry for to"], answer: 1 },
        { prompt: "There is concern ___ the bridge is unsafe.", options: ["to", "that", "of", "for"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "The fact to he lied made me angry.", answers: ["The fact that he lied made me angry."] },
        { prompt: "She made a promise that to call me.", answers: ["She made a promise to call me.", "She promised to call me."] },
        { prompt: "I’m sure of that he is right.", answers: ["I’m sure that he is right."] },
        { prompt: "Their decision that to sell the house was surprising.", answers: ["Their decision to sell the house was surprising."] },
        { prompt: "He was aware about the danger.", answers: ["He was aware of the danger."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the noun in brackets." },
      items: [
        { prompt: "He claimed that he was innocent, but no one believed it. (His claim…)", answers: ["His claim that he was innocent was not believed.", "Nobody believed his claim that he was innocent."] },
        { prompt: "They decided to close the school. It upset parents. (Their decision…)", answers: ["Their decision to close the school upset parents."] },
        { prompt: "She offered to help. I accepted. (I accepted…)", answers: ["I accepted her offer to help.", "I accepted her offer of help."] },
        { prompt: "He promised he would change. Nobody believed it. (Nobody believed his promise…)", answers: ["Nobody believed his promise that he would change.", "Nobody believed his promise to change."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I’m", "sure", "that", "she’s", "right."] },
        { words: ["His", "promise", "to", "help", "was broken."] },
        { words: ["The", "news", "that", "he", "had won", "spread quickly."] },
        { words: ["She", "was", "aware", "that", "they were watching."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["There is a growing fear", "that the economy will slow down."],
        ["The company announced its decision", "to relocate to Dublin."],
        ["I’m confident", "that we will succeed."],
        ["They rejected the suggestion", "that the meeting be postponed."],
        ["We were surprised", "to see him at the party."],
      ],
    },
  ],
})
