import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 21,
  title: "Will and shall (1): instant decisions, offers, promises",
  summary: { en: "Use will for decisions made at the moment of speaking, offers, promises and requests; use shall I / shall we for offers and suggestions." },
  lesson: [
    {
      title: "Decisions at the moment of speaking",
      en: "Use will (’ll) when you decide to do something at the time of speaking. Will is not used for plans already made.",
      examples: [
        { en: "“There’s no milk.” “Oh, I’ll get some.”" },
        { en: "I think I’ll have the fish, please." },
        { en: "“Did you call Jo?” “Oh no, I forgot. I’ll call her now.”" },
      ],
    },
    {
      title: "Offers, promises, agreeing and refusing, requests",
      en: "Will is also used to offer, promise, agree or refuse to do something, and to ask someone to do something. Won’t can mean that a person or thing refuses to do something.",
      table: [
        ["Use", "Example"],
        ["Offering", "That bag looks heavy. I’ll carry it."],
        ["Promising", "I won’t tell anybody. I promise."],
        ["Agreeing", "“Can you help me?” “Sure, I’ll help you.”"],
        ["Refusing (won’t)", "The car won’t start. / She won’t listen to me."],
        ["Asking", "Will you shut the door, please?"],
      ],
      examples: [
        { en: "Won’t = will not." },
      ],
    },
    {
      title: "Shall I…? / Shall we…?",
      en: "Use shall with I and we in questions to make offers and suggestions or ask for advice.",
      examples: [
        { en: "Shall I open the window?" },
        { en: "Shall we go out for dinner tonight?" },
        { en: "Where shall we meet?" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with ’ll, won’t or shall and the verb in brackets where given." },
      items: [
        { prompt: "“I’m thirsty.” “I ___ (get) you a glass of water.”", blanks: [["’ll get", "'ll get", "will get"]] },
        { prompt: "I promise I ___ (be) late again.", blanks: [["won’t be", "will not be", "won't be"]] },
        { prompt: "___ I help you with your bags?", blanks: [["Shall"]] },
        { prompt: "The door ___ (open). I think it’s locked.", blanks: [["won’t open", "will not open", "won't open"]] },
        { prompt: "___ we go to the cinema this evening?", blanks: [["Shall"]] },
        { prompt: "“The phone’s ringing.” “I ___ (answer) it.”", blanks: [["’ll answer", "'ll answer", "will answer"]] },
        { prompt: "Don’t worry, I ___ (tell) your secret to anyone.", blanks: [["won’t tell", "will not tell", "won't tell"]] },
        { prompt: "___ you marry me?", blanks: [["Will"]] },
        { prompt: "“What would you like?” “I think I ___ (have) a salad.”", blanks: [["’ll have", "'ll have", "will have"]] },
        { prompt: "What time ___ we meet tomorrow?", blanks: [["shall"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "“It’s cold in here.” “___ close the window.”", options: ["I’m closing", "I’ll", "I’m going to", "I"], answer: 1 },
        { prompt: "It’s late. I ___ a taxi.", options: ["’ll call", "call", "’m calling to", "am call"], answer: 0 },
        { prompt: "My computer ___ work.", options: ["doesn’t will", "won’t", "will not to", "isn’t will"], answer: 1 },
        { prompt: "___ I make some tea?", options: ["Will", "Shall", "Do", "Am"], answer: 1 },
        { prompt: "“Can you help me tomorrow?” “Of course, I ___.”", options: ["help", "will", "shall to", "am"], answer: 1 },
        { prompt: "I ___ forget your birthday this year, I promise.", options: ["don’t", "won’t", "am not", "not will"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I’ll to call you tonight.", answers: ["I’ll call you tonight.", "I will call you tonight."] },
        { prompt: "Shall you carry this for me?", answers: ["Will you carry this for me?"] },
        { prompt: "“There’s someone at the door.” “I go.”", answers: ["“There’s someone at the door.” “I’ll go.”", "“There’s someone at the door.” “I will go.”"] },
        { prompt: "The baby willn’t stop crying.", answers: ["The baby won’t stop crying.", "The baby will not stop crying."] },
        { prompt: "I promise I don’t do it again.", answers: ["I promise I won’t do it again.", "I promise I will not do it again."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Make an offer with I’ll or shall I…?" },
      items: [
        { prompt: "You see someone carrying heavy boxes. (help)", answers: ["I’ll help you.", "Shall I help you?"] },
        { prompt: "Your friend is cold. (close the window)", answers: ["I’ll close the window.", "Shall I close the window?"] },
        { prompt: "Your friend has no money for the bus. (lend you some)", answers: ["I’ll lend you some.", "Shall I lend you some?"] },
        { prompt: "Your mother is tired. (make dinner)", answers: ["I’ll make dinner.", "Shall I make dinner?"] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Shall", "we", "go", "for a walk?"] },
        { words: ["I", "won’t", "say", "a word."] },
        { words: ["Will", "you", "turn", "the music down?"] },
        { words: ["I", "think", "I’ll", "stay", "at home."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the situations with the responses." },
      pairs: [
        ["“I’ve left my wallet at home.”", "Don’t worry, I’ll pay."],
        ["“This box is so heavy.”", "I’ll help you carry it."],
        ["“What shall we do tonight?”", "Shall we watch a film?"],
        ["“Please don’t tell Mum.”", "I won’t, I promise."],
        ["“The car won’t start.”", "I’ll call a mechanic."],
      ],
    },
  ],
})
