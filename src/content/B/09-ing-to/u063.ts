import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 63,
  title: "There’s no point in…, it’s worth…, have trouble…",
  summary: { en: "Learn expressions followed by -ing: there’s no point in, it’s (not) worth, have difficulty, spend time, a waste of time, go swimming." },
  lesson: [
    {
      title: "Expressions + -ing",
      en: "These expressions describe whether an action is useful, difficult or worth doing; the action is in the -ing form.",
      table: [
        ["Expression", "Example"],
        ["There’s no point in…", "There’s no point in waiting. The bus has gone."],
        ["It’s (not) worth…", "The museum is worth visiting. / It’s not worth repairing."],
        ["It’s no use / no good…", "It’s no use complaining."],
        ["have difficulty / trouble / problems (in)…", "I had difficulty finding the hotel."],
        ["a waste of time / money…", "It’s a waste of time arguing."],
        ["spend / waste (time)…", "He spends hours playing games."],
      ],
      examples: [
      ],
    },
    {
      title: "Be busy, go + -ing",
      en: "We use -ing after be busy and in expressions with go for activities: go swimming, go shopping, go skiing, go fishing, go dancing.",
      examples: [
        { en: "She’s busy preparing for the exam." },
        { en: "Let’s go cycling this weekend." },
        { en: "Did you go shopping yesterday?" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the -ing form of the verb in brackets." },
      items: [
        { prompt: "There’s no point in ___ (argue) about it.", blanks: [["arguing"]] },
        { prompt: "This book is really worth ___ (read).", blanks: [["reading"]] },
        { prompt: "I had trouble ___ (find) a parking space.", blanks: [["finding"]] },
        { prompt: "She spends most evenings ___ (study).", blanks: [["studying"]] },
        { prompt: "It’s no use ___ (cry). It won’t help.", blanks: [["crying"]] },
        { prompt: "It’s a waste of money ___ (buy) cheap shoes.", blanks: [["buying"]] },
        { prompt: "I’m busy ___ (pack) for my trip.", blanks: [["packing"]] },
        { prompt: "We went ___ (ski) in the Alps.", blanks: [["skiing"]] },
        { prompt: "He had difficulty ___ (understand) the accent.", blanks: [["understanding"]] },
        { prompt: "It isn’t worth ___ (fix) that old TV.", blanks: [["fixing"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "There’s no point ___ him. He never answers.", options: ["to call", "in calling", "calling to", "of calling"], answer: 1 },
        { prompt: "The film is worth ___.", options: ["to see", "seeing", "see", "seen"], answer: 1 },
        { prompt: "I spent the whole day ___ the garden.", options: ["to tidy", "tidying", "tidy", "tidied"], answer: 1 },
        { prompt: "Let’s go ___ on Saturday.", options: ["to swim", "swimming", "swim", "for swimming"], answer: 1 },
        { prompt: "I have difficulty ___ early.", options: ["get up", "getting up", "to get up", "got up"], answer: 1 },
        { prompt: "It’s no good ___ to persuade her.", options: ["to try", "trying", "try", "tried"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "There’s no point to wait any longer.", answers: ["There’s no point in waiting any longer.", "There is no point in waiting any longer."] },
        { prompt: "It’s worth to visit the old town.", answers: ["It’s worth visiting the old town."] },
        { prompt: "I had problems to find a job.", answers: ["I had problems finding a job."] },
        { prompt: "She spent two hours to do her homework.", answers: ["She spent two hours doing her homework."] },
        { prompt: "Let’s go to shopping.", answers: ["Let’s go shopping."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the words in brackets." },
      items: [
        { prompt: "Waiting is useless. (There’s no point in)", answers: ["There’s no point in waiting.", "There is no point in waiting."] },
        { prompt: "It was difficult for me to sleep. (I had difficulty)", answers: ["I had difficulty sleeping."] },
        { prompt: "You should visit the castle. It’s good. (worth)", answers: ["The castle is worth visiting.", "It’s worth visiting the castle."] },
        { prompt: "He watches TV for hours every day. (spends)", answers: ["He spends hours watching TV every day."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["It’s", "not", "worth", "waiting", "for him."] },
        { words: ["I", "had", "trouble", "opening", "the door."] },
        { words: ["We", "went", "fishing", "last weekend."] },
        { words: ["There’s", "no", "point", "in", "worrying."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The shop is closed, so", "there’s no point in going now."],
        ["The view from the top", "is worth climbing up for."],
        ["She’s busy", "doing her homework."],
        ["I had difficulty", "understanding the instructions."],
        ["It’s a waste of time", "talking to him."],
      ],
    },
  ],
})
