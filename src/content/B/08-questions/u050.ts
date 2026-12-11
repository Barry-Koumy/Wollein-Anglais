import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 50,
  title: "Questions (2): indirect questions — do you know where…?",
  summary: { en: "Use indirect questions (Do you know where…? / He asked me where…) with statement word order and no do/does/did." },
  lesson: [
    {
      title: "Indirect questions",
      en: "When a question is inside another sentence (Do you know…?, Can you tell me…?, I wonder…, I’d like to know…), we use statement word order: subject + verb, without do/does/did. For yes/no questions we use if or whether.",
      table: [
        ["Direct question", "Indirect question"],
        ["Where is the station?", "Can you tell me where the station is?"],
        ["What time does it start?", "Do you know what time it starts?"],
        ["Did she go?", "I wonder if she went."],
        ["Is it open?", "Do you know whether it’s open?"],
      ],
      examples: [
        { en: "I don’t know what he wants." },
        { en: "Have you any idea how much it costs?" },
      ],
    },
    {
      title: "Reported questions",
      en: "When we report a question, we also use statement word order, and the verb usually moves back into the past. Asked can be followed by the person.",
      examples: [
        { en: "“Where do you live?” → She asked me where I lived." },
        { en: "“Are you married?” → He asked me if I was married." },
        { en: "“Why did you leave?” → They asked why I had left." },
        { en: "Note: no question mark is used after a reported question." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete the indirect questions." },
      items: [
        { prompt: "Where is the bank? → Do you know where the bank ___?", blanks: [["is"]] },
        { prompt: "What time does the shop close? → Can you tell me what time the shop ___?", blanks: [["closes"]] },
        { prompt: "Did they arrive? → I wonder ___ they arrived.", blanks: [["if", "whether"]] },
        { prompt: "How much did it cost? → I’d like to know how much it ___.", blanks: [["cost"]] },
        { prompt: "Is she married? → He asked me ___ she was married.", blanks: [["if", "whether"]] },
        { prompt: "“Where do you work?” → She asked me where I ___.", blanks: [["worked"]] },
        { prompt: "“Can you swim?” → He asked me if I ___ swim.", blanks: [["could"]] },
        { prompt: "“What are you doing?” → She asked what I ___ doing.", blanks: [["was"]] },
        { prompt: "Why is he angry? → I don’t know why he ___ angry.", blanks: [["is"]] },
        { prompt: "“Have you seen my keys?” → She asked if I ___ seen her keys.", blanks: [["had"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "Do you know where ___?", options: ["is the post office", "the post office is", "does the post office", "the post office does be"], answer: 1 },
        { prompt: "Can you tell me what time ___?", options: ["does the train leave", "the train leaves", "leaves the train", "the train does leave"], answer: 1 },
        { prompt: "She asked me where ___.", options: ["did I live", "I lived", "do I live", "I do live"], answer: 1 },
        { prompt: "I wonder ___ he’s coming.", options: ["that", "if", "what", "which"], answer: 1 },
        { prompt: "He asked me ___ I was tired.", options: ["that", "whether", "what", "do"], answer: 1 },
        { prompt: "Have you any idea how old ___?", options: ["is she", "she is", "does she", "she does be"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Do you know where does she live?", answers: ["Do you know where she lives?"] },
        { prompt: "Can you tell me what time is it?", answers: ["Can you tell me what time it is?"] },
        { prompt: "He asked me where did I go.", answers: ["He asked me where I went.", "He asked me where I had gone."] },
        { prompt: "I wonder what does this word mean.", answers: ["I wonder what this word means."] },
        { prompt: "She asked me was I hungry.", answers: ["She asked me if I was hungry.", "She asked me whether I was hungry."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Make indirect questions with the words in brackets." },
      items: [
        { prompt: "Where is the museum? (Can you tell me…)", answers: ["Can you tell me where the museum is?"] },
        { prompt: "How much does this cost? (Do you know…)", answers: ["Do you know how much this costs?"] },
        { prompt: "Is the restaurant open on Sundays? (I’d like to know…)", answers: ["I’d like to know if the restaurant is open on Sundays.", "I’d like to know whether the restaurant is open on Sundays."] },
        { prompt: "What did he say? (I don’t know…)", answers: ["I don’t know what he said."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Do", "you", "know", "where", "the toilets", "are?"] },
        { words: ["She", "asked", "me", "how old", "I", "was."] },
        { words: ["I", "wonder", "if", "it", "will rain."] },
        { words: ["Can", "you", "tell", "me", "what", "happened?"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the direct and indirect questions." },
      pairs: [
        ["Where does he live?", "Do you know where he lives?"],
        ["Is he at home?", "Do you know if he’s at home?"],
        ["When did he leave?", "Do you know when he left?"],
        ["Can he drive?", "Do you know if he can drive?"],
        ["What does he do?", "Do you know what he does?"],
      ],
    },
  ],
})
