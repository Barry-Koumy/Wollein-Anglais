import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 49,
  title: "Questions (1): word order and subject questions",
  summary: { en: "Make questions with the right word order, and know when a question has no do/does/did (subject questions)." },
  lesson: [
    {
      title: "Word order in questions",
      en: "In most questions the auxiliary verb (am/is/are, have, can, will…) comes before the subject. In the present and past simple we use do/does/did + base verb.",
      table: [
        ["Statement", "Question"],
        ["You are tired.", "Are you tired?"],
        ["She has gone.", "Where has she gone?"],
        ["They live here.", "Do they live here?"],
        ["He arrived late.", "When did he arrive?"],
      ],
      examples: [
        { en: "What time does the film start?" },
        { en: "How many people did you invite?" },
      ],
    },
    {
      title: "Subject questions: who, what, which without do",
      en: "When who/what/which is the subject of the question, we do not use do/does/did. The word order is the same as in a statement.",
      table: [
        ["Object question", "Subject question"],
        ["Who did you see? (You saw someone.)", "Who saw you? (Someone saw you.)"],
        ["What did Emma say?", "What happened?"],
      ],
      examples: [
        { en: "Who lives in that house?" },
        { en: "Which bus goes to the airport?" },
      ],
    },
    {
      title: "Prepositions at the end; negative questions",
      en: "In questions with a preposition, the preposition usually goes at the end. Negative questions show surprise or ask for agreement.",
      examples: [
        { en: "Who are you talking to? / What is this book about?" },
        { en: "Didn’t you hear the alarm? (I’m surprised.)" },
        { en: "Isn’t it a beautiful day?" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete the questions." },
      items: [
        { prompt: "Where ___ you live?", blanks: [["do"]] },
        { prompt: "What time ___ the train leave yesterday?", blanks: [["did"]] },
        { prompt: "How long ___ you been waiting?", blanks: [["have"]] },
        { prompt: "Who ___ (break) the window?", blanks: [["broke"]] },
        { prompt: "What ___ you talking about?", blanks: [["are"]] },
        { prompt: "What ___ (happen) at the meeting yesterday?", blanks: [["happened"]] },
        { prompt: "Which team ___ (win) the match?", blanks: [["won"]] },
        { prompt: "Who ___ you invite to your party?", blanks: [["did"]] },
        { prompt: "What ___ this word mean?", blanks: [["does"]] },
        { prompt: "Who ___ (phone) you last night?", blanks: [["phoned"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "Who ___ the first moon landing?", options: ["did watch", "watched", "did watched", "watches"], answer: 1 },
        { prompt: "What ___ you buy at the market?", options: ["did", "do did", "were", "has"], answer: 0 },
        { prompt: "Who ___ to at the party?", options: ["you spoke", "did you speak", "spoke you", "you did speak"], answer: 1 },
        { prompt: "How many people ___ the concert?", options: ["did come to", "came to", "came", "did came"], answer: 1 },
        { prompt: "Where ___ he work?", options: ["is", "does", "do", "has"], answer: 1 },
        { prompt: "“___ you hear the alarm?” “No, I was asleep.”", options: ["Didn’t", "Weren’t", "Hadn’t", "Wasn’t"], answer: 0 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Where you went on holiday?", answers: ["Where did you go on holiday?"] },
        { prompt: "Who did tell you that?", answers: ["Who told you that?"] },
        { prompt: "What does she wants?", answers: ["What does she want?"] },
        { prompt: "Who you are waiting for?", answers: ["Who are you waiting for?"] },
        { prompt: "What did happen last night?", answers: ["What happened last night?"] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Write questions about the words in brackets." },
      items: [
        { prompt: "Someone called the police. (Who…?)", answers: ["Who called the police?"] },
        { prompt: "Lucy called someone. (Who…?)", answers: ["Who did Lucy call?"] },
        { prompt: "Something broke. (What…?)", answers: ["What broke?"] },
        { prompt: "Tom is thinking about something. (What…?)", answers: ["What is Tom thinking about?", "What’s Tom thinking about?"] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Who", "lives", "in", "that flat?"] },
        { words: ["What", "are", "you", "looking", "at?"] },
        { words: ["How", "often", "do", "you", "go swimming?"] },
        { words: ["Which", "bus", "goes", "to the beach?"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the questions and answers." },
      pairs: [
        ["Who called you?", "My sister did."],
        ["Who did you call?", "I called my sister."],
        ["What happened?", "There was an accident."],
        ["What are you looking for?", "My glasses."],
        ["Which one do you want?", "The red one."],
      ],
    },
  ],
})
