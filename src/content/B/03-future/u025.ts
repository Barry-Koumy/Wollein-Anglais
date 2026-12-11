import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 25,
  title: "Time clauses: when I do / when I have done; if or when",
  summary: { en: "After when, as soon as, before, after, until and if we use a present tense (not will) to talk about the future." },
  lesson: [
    {
      title: "Present tense after time words",
      en: "In clauses beginning with when, while, before, after, as soon as, until, unless, if (and in case) we use the present simple for the future, not will.",
      examples: [
        { en: "I’ll call you when I arrive. (not when I will arrive)" },
        { en: "Wait here until I come back." },
        { en: "As soon as the rain stops, we’ll go out." },
        { en: "What will you do after you finish school?" },
      ],
    },
    {
      title: "When I’ve done",
      en: "We can use the present perfect after these words to show that the first action will be complete before the second.",
      examples: [
        { en: "When I’ve read the book, I’ll lend it to you." },
        { en: "Don’t say anything until you’ve heard the whole story." },
        { en: "I’ll come out as soon as I’ve finished my coffee." },
      ],
    },
    {
      title: "If or when?",
      en: "Use when for something we are sure will happen. Use if for something that may or may not happen.",
      table: [
        ["when (certain)", "if (possible)"],
        ["I’ll call you when I get home. (I’ll definitely get home.)", "I’ll call you if I have time. (Maybe I won’t.)"],
        ["When I’m 18, I’ll learn to drive.", "If I pass the exam, I’ll celebrate."],
      ],
      examples: [
        { en: "If it rains, we’ll stay inside." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Put the verb into the correct form." },
      items: [
        { prompt: "I’ll tell you when I ___ (know) the results.", blanks: [["know"]] },
        { prompt: "We’ll start dinner as soon as Dad ___ (get) home.", blanks: [["gets"]] },
        { prompt: "Don’t go out until it ___ (stop) raining.", blanks: [["stops"]] },
        { prompt: "If you ___ (see) Tim, tell him to call me.", blanks: [["see"]] },
        { prompt: "I ___ (wait) here until you come back.", blanks: [["will wait", "’ll wait", "'ll wait"]] },
        { prompt: "When I ___ (finish) this, I’ll help you.", blanks: [["have finished", "’ve finished", "finish"]] },
        { prompt: "After she ___ (leave) school, she’ll go to university.", blanks: [["leaves", "has left"]] },
        { prompt: "What will you do if you ___ (not / get) the job?", blanks: [["don’t get", "do not get", "don't get"]] },
        { prompt: "I’ll lend you the book when I ___ (read) it.", blanks: [["have read", "’ve read", "'ve read"]] },
        { prompt: "Before you ___ (go), give me your address.", blanks: [["go"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "Call me as soon as you ___ at the airport.", options: ["will arrive", "arrive", "are arriving", "arrived"], answer: 1 },
        { prompt: "I’ll be ready when you ___.", options: ["will come", "come", "came", "coming"], answer: 1 },
        { prompt: "___ I see her, I’ll give her the message. (I’m sure I’ll see her.)", options: ["If", "When", "Unless", "Until"], answer: 1 },
        { prompt: "___ it’s sunny tomorrow, we’ll have a picnic. (Maybe it won’t be.)", options: ["When", "If", "As soon as", "Until"], answer: 1 },
        { prompt: "We won’t leave until everyone ___.", options: ["will arrive", "has arrived", "arrived", "is arrive"], answer: 1 },
        { prompt: "She ___ angry if you don’t phone her.", options: ["is", "will be", "would", "was"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I’ll call you when I will get home.", answers: ["I’ll call you when I get home.", "I will call you when I get home."] },
        { prompt: "If it will rain, we’ll stay at home.", answers: ["If it rains, we’ll stay at home.", "If it rains, we will stay at home."] },
        { prompt: "Wait until I will be ready.", answers: ["Wait until I’m ready.", "Wait until I am ready."] },
        { prompt: "As soon as I will finish, I’ll send it.", answers: ["As soon as I finish, I’ll send it.", "As soon as I’ve finished, I’ll send it."] },
        { prompt: "We’ll have dinner after you will arrive.", answers: ["We’ll have dinner after you arrive.", "We will have dinner after you arrive."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Join the two sentences with the word in brackets." },
      items: [
        { prompt: "I’ll finish my homework. Then I’ll watch TV. (when)", answers: ["When I’ve finished my homework, I’ll watch TV.", "When I finish my homework, I’ll watch TV."] },
        { prompt: "The film will end. Then we’ll go home. (after)", answers: ["After the film ends, we’ll go home.", "We’ll go home after the film ends."] },
        { prompt: "You’ll get your passport. Then you can travel. (as soon as)", answers: ["As soon as you get your passport, you can travel.", "You can travel as soon as you get your passport."] },
        { prompt: "I’ll stay here. You’ll come back. (until)", answers: ["I’ll stay here until you come back.", "I will stay here until you come back."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I’ll", "text", "you", "when", "I", "arrive."] },
        { words: ["Don’t", "open", "it", "until", "your birthday."] },
        { words: ["If", "you", "need", "help,", "call me."] },
        { words: ["As soon as", "I", "hear", "anything,", "I’ll", "let you know."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I’ll phone you", "when I get to the hotel."],
        ["We’ll go to the beach", "if the weather is nice."],
        ["Don’t cross the road", "until the light turns green."],
        ["I’ll send you the photos", "as soon as I’ve downloaded them."],
        ["Brush your teeth", "before you go to bed."],
      ],
    },
  ],
})
