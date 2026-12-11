import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 100,
  title: "Inversion (2): conditionals, so/such, and as/than",
  summary: { en: "Use inversion in conditionals (Had I known…, Were I to…, Should you…), after so/such at the start, and after as and than in formal comparisons." },
  lesson: [
    {
      title: "Inverted conditionals",
      en: "In formal English, we can leave out if and invert the subject and auxiliary with had, were and should. Negative forms do not contract.",
      table: [
        ["With if", "Inverted (formal)"],
        ["If I had known, I would have helped.", "Had I known, I would have helped."],
        ["If she were to resign, the company would suffer.", "Were she to resign, the company would suffer."],
        ["If you should need anything, call me.", "Should you need anything, call me."],
        ["If I hadn’t seen it, I wouldn’t have believed it.", "Had I not seen it, I wouldn’t have believed it."],
      ],
      examples: [
        { en: "Not: Hadn’t I seen it…" },
      ],
    },
    {
      title: "So, such, as and than",
      en: "After so + adjective / such + be at the start of a sentence, the subject and verb are inverted. After as and than in formal comparisons, inversion is possible with auxiliaries.",
      examples: [
        { en: "So beautiful was the view that we stayed for hours." },
        { en: "Such was the noise that we couldn’t hear each other." },
        { en: "She was very religious, as was her mother." },
        { en: "City people spend more than do people in the countryside. (formal)" },
        { en: "Neither/nor and so + auxiliary: I didn’t like it, and neither did she. / I’m tired, and so is he." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the correct inverted form." },
      items: [
        { prompt: "___ I known about the problem, I would have helped.", blanks: [["Had"]] },
        { prompt: "___ you require assistance, please ask at reception.", blanks: [["Should"]] },
        { prompt: "___ he to win the election, it would be a surprise.", blanks: [["Were"]] },
        { prompt: "___ I not seen it myself, I wouldn’t have believed it.", blanks: [["Had"]] },
        { prompt: "So strong ___ the wind that trees were blown down.", blanks: [["was"]] },
        { prompt: "___ was her anger that she couldn’t speak.", blanks: [["Such"]] },
        { prompt: "He was a keen gardener, as ___ his father.", blanks: [["was"]] },
        { prompt: "I don’t eat meat, and neither ___ my wife.", blanks: [["does"]] },
        { prompt: "___ the weather be bad, the event will be cancelled.", blanks: [["Should"]] },
        { prompt: "___ it not for your help, we would have failed.", blanks: [["Were"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "___ you change your mind, let me know.", options: ["Would", "Should", "Had", "Were"], answer: 1 },
        { prompt: "___ I been there, I would have stopped him.", options: ["Were", "Had", "Should", "Would"], answer: 1 },
        { prompt: "___ the government to raise taxes, there would be protests.", options: ["Had", "Were", "Should", "Would"], answer: 1 },
        { prompt: "___ the noise that nobody could sleep.", options: ["So was", "Such was", "So did", "Such did"], answer: 1 },
        { prompt: "So difficult ___ the test that most students failed.", options: ["were", "was", "did", "had"], answer: 1 },
        { prompt: "She enjoys hiking, as ___ her husband.", options: ["is", "does", "has", "did"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Hadn’t I seen him, I would have crashed.", answers: ["Had I not seen him, I would have crashed."] },
        { prompt: "Should you will need help, call me.", answers: ["Should you need help, call me."] },
        { prompt: "Were I knew the answer, I would tell you.", answers: ["If I knew the answer, I would tell you.", "Were I to know the answer, I would tell you."] },
        { prompt: "Such the storm was that the roads were closed.", answers: ["Such was the storm that the roads were closed."] },
        { prompt: "So tired I was that I fell asleep.", answers: ["So tired was I that I fell asleep."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using inversion, beginning with the word in brackets." },
      items: [
        { prompt: "If I had known the truth, I would have left. (Had)", answers: ["Had I known the truth, I would have left."] },
        { prompt: "If you need more information, contact us. (Should)", answers: ["Should you need more information, contact us."] },
        { prompt: "If she were to leave, we would miss her. (Were)", answers: ["Were she to leave, we would miss her."] },
        { prompt: "The music was so loud that we couldn’t talk. (So)", answers: ["So loud was the music that we couldn’t talk."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Had", "I", "known,", "I’d", "have come."] },
        { words: ["Should", "you", "have", "any questions,", "ask me."] },
        { words: ["Were", "he", "to", "apologise,", "I’d forgive him."] },
        { words: ["Such", "was", "the", "demand", "that tickets sold out."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Had we left earlier,", "we would have caught the train."],
        ["Should the problem continue,", "please contact customer service."],
        ["Were I in your position,", "I would accept the offer."],
        ["So great was the demand", "that the shop ran out of stock."],
        ["She was a talented musician,", "as was her brother."],
      ],
    },
  ],
})
