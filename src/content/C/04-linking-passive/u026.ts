import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 26,
  title: "Wh-questions with who, whom, which, how and whose",
  summary: { en: "Form wh-questions correctly, including subject and object questions with who, which, what, and questions with whom, whose, how and prepositions." },
  lesson: [
    {
      title: "Subject and object questions",
      en: "When who, what or which is the subject, there is no auxiliary do and the word order is the same as in a statement. When it is the object, we use an auxiliary and question word order.",
      table: [
        ["Subject question", "Object question"],
        ["Who called you? (Someone called you.)", "Who did you call? (You called someone.)"],
        ["What happened?", "What did you say?"],
        ["Which team won?", "Which team did you support?"],
      ],
      examples: [
        { en: "Whose car is blocking the road? (subject)" },
        { en: "Whose car did you borrow? (object)" },
      ],
    },
    {
      title: "Whom, prepositions and how",
      en: "Whom is formal and used as an object, especially after prepositions. In informal English, the preposition goes at the end and we use who. How combines with adjectives and adverbs: how long, how often, how far, how much.",
      examples: [
        { en: "Who did you give it to? (informal)" },
        { en: "To whom did you give it? (formal)" },
        { en: "What are you looking at?" },
        { en: "Who is this present for?" },
        { en: "How long does it take to get there?" },
        { en: "Which vs what: which for a limited choice, what for a general question: Which colour do you prefer, red or blue? / What colour is your car?" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete the questions." },
      items: [
        { prompt: "___ broke the window? Nobody saw it happen.", blanks: [["Who"]] },
        { prompt: "Who ___ you see at the party?", blanks: [["did"]] },
        { prompt: "What ___ to your car? It’s badly damaged.", blanks: [["happened"]] },
        { prompt: "___ bag is this? It was left on the bus.", blanks: [["Whose"]] },
        { prompt: "To ___ should I address the letter?", blanks: [["whom"]] },
        { prompt: "Who are you waiting ___?", blanks: [["for"]] },
        { prompt: "___ of these two jackets do you prefer?", blanks: [["Which"]] },
        { prompt: "___ often do you go to the gym?", blanks: [["How"]] },
        { prompt: "What are you talking ___?", blanks: [["about"]] },
        { prompt: "Who ___ the most goals last season?", blanks: [["scored"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct question." },
      items: [
        { prompt: "Which question is correct?", options: ["Who did tell you about the party?", "Who told you about the party?", "Who you told about the party?", "Who did told you about the party?"], answer: 1 },
        { prompt: "Which question is correct?", options: ["What did happen next?", "What happened next?", "What was happened next?", "What happens it next?"], answer: 1 },
        { prompt: "Which question is correct?", options: ["With who did you go?", "Who did you go with?", "Who you went with?", "With whom you went?"], answer: 1 },
        { prompt: "Which question is correct?", options: ["Whose is this phone?", "Whose phone is this?", "Whose this phone is?", "Who’s phone is this?"], answer: 1 },
        { prompt: "Which question is correct?", options: ["What you are looking for?", "What are you looking for?", "For what you are looking?", "What looking for are you?"], answer: 1 },
        { prompt: "Which question is correct?", options: ["How much costs it?", "How much does it cost?", "How much it costs?", "How much does it costs?"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each question." },
      items: [
        { prompt: "Who did invent the telephone?", answers: ["Who invented the telephone?"] },
        { prompt: "What did happen to your arm?", answers: ["What happened to your arm?"] },
        { prompt: "Who you are talking to?", answers: ["Who are you talking to?"] },
        { prompt: "Whom told you that?", answers: ["Who told you that?"] },
        { prompt: "Who this umbrella belongs to?", answers: ["Who does this umbrella belong to?", "Whose umbrella is this?"] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Write a question about the underlined information (in brackets)." },
      items: [
        { prompt: "(Sara) called the police.", answers: ["Who called the police?"] },
        { prompt: "She called (the police).", answers: ["Who did she call?"] },
        { prompt: "They were arguing (about money).", answers: ["What were they arguing about?"] },
        { prompt: "I sent the parcel (to my brother).", answers: ["Who did you send the parcel to?", "To whom did you send the parcel?"] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Who", "are", "you", "going", "with?"] },
        { words: ["What", "made", "you", "change your mind?"] },
        { words: ["Whose", "idea", "was", "it?"] },
        { words: ["How", "long", "have", "you", "lived here?"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the questions and answers." },
      pairs: [
        ["Who wrote this letter?", "My lawyer did."],
        ["Who did you write to?", "To my lawyer."],
        ["What caused the delay?", "A problem with the engine."],
        ["Whose coat is this?", "It’s Anna’s."],
        ["Which bus goes to the centre?", "The number 12."],
      ],
    },
  ],
})
