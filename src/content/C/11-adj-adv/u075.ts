import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 75,
  title: "Position of adverbs (2): mid-position and end-position",
  summary: { en: "Know the details of mid-position and end-position adverbs: with auxiliaries, in negatives, with probably/certainly, and stressed auxiliaries." },
  lesson: [
    {
      title: "Mid position with auxiliaries and negatives",
      en: "In mid position the adverb comes after the first auxiliary, after be as a main verb, and before other verbs. In negative sentences, some adverbs come before the negative auxiliary (probably, certainly, definitely, still) and others after it (always, ever, often, really).",
      table: [
        ["Before the negative", "After the negative"],
        ["He probably won’t come.", "I don’t often go there."],
        ["She still hasn’t replied.", "They don’t always agree."],
        ["I definitely didn’t say that.", "You haven’t really finished."],
      ],
      examples: [
        { en: "Really changes meaning: I don’t really like it. (not very much) / I really don’t like it. (I strongly dislike it)" },
      ],
    },
    {
      title: "Stressed auxiliaries and short answers",
      en: "When the auxiliary is stressed (for emphasis or contrast), or in short answers, the adverb usually comes before it.",
      examples: [
        { en: "“You should call her.” “I already have called her.” → “I already HAVE.”" },
        { en: "“Are you working tonight?” “I usually am.”" },
        { en: "“Does he help?” “He sometimes does.”" },
      ],
    },
    {
      title: "End position for certain adverbs",
      en: "Some adverbs prefer end position: yet, anymore, too, as well, either, again, before, afterwards, still (with negative contrast).",
      examples: [
        { en: "Have you finished yet?" },
        { en: "She doesn’t live here anymore." },
        { en: "I like it too. / I don’t like it either." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Write the adverb in brackets in the correct position. Complete the sentence." },
      items: [
        { prompt: "He ___ come to the party. (probably / won’t)", blanks: [["probably won’t", "probably will not"]] },
        { prompt: "I ___ go to the cinema. (don’t / often)", blanks: [["don’t often", "do not often"]] },
        { prompt: "She ___ answered my email. (still / hasn’t)", blanks: [["still hasn’t", "still has not"]] },
        { prompt: "I ___ like spicy food. It’s OK, but not my favourite. (don’t / really)", blanks: [["don’t really", "do not really"]] },
        { prompt: "“Have you called her?” “Yes, I ___.” (already / have)", blanks: [["already have"]] },
        { prompt: "They ___ eat meat. (don’t / usually)", blanks: [["don’t usually", "do not usually"]] },
        { prompt: "“Do you cook?” “I ___.” (sometimes / do)", blanks: [["sometimes do"]] },
        { prompt: "I ___ said that! (definitely / didn’t)", blanks: [["definitely didn’t", "definitely did not"]] },
        { prompt: "She doesn’t work here ___. (anymore)", blanks: [["anymore", "any more"]] },
        { prompt: "I didn’t like the film, and my wife didn’t like it ___. (either)", blanks: [["either"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct sentence." },
      items: [
        { prompt: "Which sentence is correct?", options: ["He won’t probably be late.", "He probably won’t be late.", "He won’t be late probably not.", "Probably won’t he be late."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["I really don’t mind. Do what you like.", "I don’t really mind. Do what you like.", "I don’t mind really really.", "Really I mind don’t."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["She hasn’t still called.", "She still hasn’t called.", "She hasn’t called still yet.", "Still she called hasn’t."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["I usually don’t go out on Mondays.", "I don’t usually go out on Mondays.", "I don’t go usually out on Mondays.", "I go usually not out on Mondays."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["“Are you happy?” “I am usually.”", "“Are you happy?” “I usually am.”", "“Are you happy?” “Usually I.”", "“Are you happy?” “I usually.”"], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["Have you yet finished?", "Have you finished yet?", "Yet have you finished?", "Have yet you finished?"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the word order." },
      items: [
        { prompt: "She doesn’t probably know.", answers: ["She probably doesn’t know."] },
        { prompt: "I haven’t yet seen it.", answers: ["I haven’t seen it yet."] },
        { prompt: "He hasn’t still paid me.", answers: ["He still hasn’t paid me."] },
        { prompt: "I don’t anymore live there.", answers: ["I don’t live there anymore.", "I don’t live there any more."] },
        { prompt: "They won’t certainly agree.", answers: ["They certainly won’t agree."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Add the adverb in brackets in the correct position." },
      items: [
        { prompt: "I can’t believe it. (still)", answers: ["I still can’t believe it."] },
        { prompt: "She doesn’t eat breakfast. (always)", answers: ["She doesn’t always eat breakfast."] },
        { prompt: "We won’t finish today. (definitely)", answers: ["We definitely won’t finish today."] },
        { prompt: "I don’t like opera. (really — meaning “not very much”)", answers: ["I don’t really like opera."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She", "probably", "won’t", "come."] },
        { words: ["I", "don’t", "often", "eat", "meat."] },
        { words: ["He", "still", "hasn’t", "found", "a job."] },
        { words: ["Have", "you", "eaten", "yet?"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I still haven’t", "decided what to do."],
        ["They probably won’t", "be able to come."],
        ["“Do you ever go jogging?”", "“I sometimes do.”"],
        ["I don’t really like", "modern art."],
        ["I really don’t like", "being lied to."],
      ],
    },
  ],
})
