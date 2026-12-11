import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 36,
  title: "Would: imagined situations and past habits",
  summary: { en: "Use would for imagined situations, after wish, for past habits, and in the future in the past." },
  lesson: [
    {
      title: "Would for imagined situations",
      en: "We use would (’d) / wouldn’t when we imagine a situation or action that is not real. Would have done is used for imagined past situations.",
      examples: [
        { en: "It would be nice to live by the sea." },
        { en: "I wouldn’t like to be a politician." },
        { en: "What would you do without your phone?" },
        { en: "I would have called you, but I didn’t have your number." },
      ],
    },
    {
      title: "Would after wish and in reported promises",
      en: "I wish… would is used to complain about something that someone keeps doing, or to say we want something to change. Would is also the past of will in reported speech.",
      examples: [
        { en: "I wish you would stop interrupting me." },
        { en: "I wish it would stop raining." },
        { en: "He promised he would phone. (He said, “I’ll phone.”)" },
        { en: "They knew the journey would be difficult." },
      ],
    },
    {
      title: "Would for past habits",
      en: "Would can describe things that happened regularly in the past (like used to), but only actions, not states. Wouldn’t can mean someone refused to do something.",
      table: [
        ["would (past actions)", "used to (actions and states)"],
        ["Every Sunday we would visit my grandmother.", "We used to visit my grandmother."],
        ["(not possible)", "We used to live in a small flat."],
      ],
      examples: [
        { en: "The car wouldn’t start this morning." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with would or wouldn’t and the verb in brackets." },
      items: [
        { prompt: "It ___ (be) great to have more free time.", blanks: [["would be", "’d be"]] },
        { prompt: "I ___ (not / want) to live in a big city.", blanks: [["wouldn’t want", "would not want", "wouldn't want"]] },
        { prompt: "I wish you ___ (listen) to me for once.", blanks: [["would listen"]] },
        { prompt: "When I was a child, my dad ___ (read) me a story every night.", blanks: [["would read", "used to read"]] },
        { prompt: "She promised she ___ (help) me, but she didn’t.", blanks: [["would help", "’d help"]] },
        { prompt: "What ___ you ___ (do) if you won the lottery?", blanks: [["would"], ["do"]] },
        { prompt: "I tried to open the window, but it ___ (open).", blanks: [["wouldn’t open", "would not open", "wouldn't open"]] },
        { prompt: "I ___ (go) to the party, but I was ill.", blanks: [["would have gone", "’d have gone"]] },
        { prompt: "I wish my neighbours ___ (stop) playing loud music.", blanks: [["would stop"]] },
        { prompt: "He said he ___ (be) home by six.", blanks: [["would be", "’d be"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I ___ like to visit Japan one day.", options: ["will", "would", "wish", "used"], answer: 1 },
        { prompt: "We ___ in a small house when I was young.", options: ["would live", "used to live", "would living", "wouldn’t live"], answer: 1 },
        { prompt: "I wish you ___ smoking.", options: ["stop", "would stop", "will stop", "stopped to"], answer: 1 },
        { prompt: "She asked him to help, but he ___.", options: ["didn’t would", "wouldn’t", "won’t", "wasn’t"], answer: 1 },
        { prompt: "I ___ have helped you if you had asked.", options: ["will", "would", "wish", "used to"], answer: 1 },
        { prompt: "He said he ___ call me later.", options: ["will to", "would", "wish", "used"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I would to like a coffee, please.", answers: ["I would like a coffee, please.", "I’d like a coffee, please."] },
        { prompt: "When I was young, I would have a red bike.", answers: ["When I was young, I used to have a red bike.", "When I was young, I had a red bike."] },
        { prompt: "I wish it will stop raining.", answers: ["I wish it would stop raining."] },
        { prompt: "She said she will come, but she didn’t.", answers: ["She said she would come, but she didn’t.", "She said she’d come, but she didn’t."] },
        { prompt: "What would you done in my position?", answers: ["What would you have done in my position?", "What would you do in my position?"] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using would." },
      items: [
        { prompt: "He said, “I’ll be careful.” (He promised…)", answers: ["He promised he would be careful.", "He promised he’d be careful."] },
        { prompt: "The door refused to open. (The door…)", answers: ["The door wouldn’t open.", "The door would not open."] },
        { prompt: "Every morning we walked to the river. (Every morning we…)", answers: ["Every morning we would walk to the river."] },
        { prompt: "I want you to stop complaining. (I wish…)", answers: ["I wish you would stop complaining.", "I wish you’d stop complaining."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["What", "would", "you", "like", "to drink?"] },
        { words: ["I", "wish", "you", "would", "be quiet."] },
        { words: ["She", "said", "she", "would", "help us."] },
        { words: ["I", "wouldn’t", "do", "that", "if I were you."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["It would be lovely", "to see you again."],
        ["My grandmother would tell us stories", "every evening before bed."],
        ["I wish he would", "tidy his room for once."],
        ["The baby wouldn’t stop crying,", "so we took her for a walk."],
        ["They told us", "they would be late."],
      ],
    },
  ],
})
