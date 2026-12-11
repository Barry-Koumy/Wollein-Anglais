import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 22,
  title: "Will and shall (2): predictions and opinions",
  summary: { en: "Use will to predict what we think, know or believe about the future, often with I think, probably, I’m sure." },
  lesson: [
    {
      title: "Predictions and beliefs",
      en: "We use will to say what we think or believe will happen in the future. It is common after I think, I expect, I’m sure, I bet, I wonder, I don’t think and with probably, definitely, certainly.",
      examples: [
        { en: "I think it’ll rain tomorrow." },
        { en: "You’ll love this film." },
        { en: "She probably won’t come. (not She won’t probably come)" },
        { en: "I don’t think they’ll win. (more natural than I think they won’t win)" },
        { en: "I wonder what life will be like in 2100." },
      ],
    },
    {
      title: "Will for facts in the future",
      en: "We also use will for things that are certain because of nature or the calendar.",
      examples: [
        { en: "I’ll be thirty next month." },
        { en: "The sun will set at 7.42 this evening." },
      ],
    },
    {
      title: "Will be + -ing and will be able to",
      en: "Will be able to is the future of can.",
      table: [
        ["Present", "Future"],
        ["I can drive.", "I’ll be able to drive soon."],
        ["It’s easy.", "It’ll be easy."],
        ["There is…", "There will be…"],
      ],
      examples: [
        { en: "There will be fewer cars in city centres." },
        { en: "Don’t worry. You’ll be able to find it." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with will or won’t and the verb in brackets." },
      items: [
        { prompt: "I think Real Madrid ___ (win) the match.", blanks: [["will win", "’ll win"]] },
        { prompt: "Don’t lend him money. He ___ (pay) you back.", blanks: [["won’t pay", "will not pay", "won't pay"]] },
        { prompt: "I’m sure you ___ (pass) your exam.", blanks: [["will pass", "’ll pass"]] },
        { prompt: "She ___ (probably / be) late. She always is.", blanks: [["will probably be", "’ll probably be"]] },
        { prompt: "I don’t think it ___ (rain) today.", blanks: [["will rain", "’ll rain"]] },
        { prompt: "My father ___ (be) sixty next week.", blanks: [["will be", "’ll be"]] },
        { prompt: "In the future, people ___ (live) longer.", blanks: [["will live", "’ll live"]] },
        { prompt: "There ___ (be) a lot of traffic on Friday evening.", blanks: [["will be", "’ll be"]] },
        { prompt: "You ___ (not / recognise) the town. It has changed a lot.", blanks: [["won’t recognise", "will not recognise", "won’t recognize"]] },
        { prompt: "I wonder who ___ (win) the election.", blanks: [["will win"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I think they ___ get married.", options: ["are", "will", "shall", "going to"], answer: 1 },
        { prompt: "She’s ill, so she ___ come tonight.", options: ["probably won’t", "won’t probably", "not will probably", "probably not will"], answer: 0 },
        { prompt: "“Will you be at the meeting?” “No, I ___ be there.”", options: ["don’t", "won’t", "shan’t to", "am not will"], answer: 1 },
        { prompt: "I’m sure you ___ enjoy the trip.", options: ["are", "’ll", "shall", "going"], answer: 1 },
        { prompt: "Next year I ___ drive. I’ll be eighteen.", options: ["can", "’ll be able to", "will can", "’ll can"], answer: 1 },
        { prompt: "I ___ they’ll find the answer.", options: ["don’t think", "think not", "not think", "am not thinking"], answer: 0 },
        { prompt: "In fifty years there ___ robots in every home.", options: ["will have", "will be", "are being", "shall have"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I think it won’t be sunny tomorrow.", answers: ["I don’t think it’ll be sunny tomorrow.", "I don’t think it will be sunny tomorrow."] },
        { prompt: "She won’t probably pass the test.", answers: ["She probably won’t pass the test.", "She probably will not pass the test."] },
        { prompt: "One day I will can speak Chinese.", answers: ["One day I will be able to speak Chinese.", "One day I’ll be able to speak Chinese."] },
        { prompt: "I’m sure you enjoy the party tonight.", answers: ["I’m sure you’ll enjoy the party tonight.", "I’m sure you will enjoy the party tonight."] },
        { prompt: "There will to be snow in the mountains.", answers: ["There will be snow in the mountains."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Make predictions with I think… will or I don’t think… will." },
      items: [
        { prompt: "Tom / pass the exam (yes)", answers: ["I think Tom will pass the exam.", "I think Tom’ll pass the exam."] },
        { prompt: "it / rain (no)", answers: ["I don’t think it will rain.", "I don’t think it’ll rain."] },
        { prompt: "the shops / be open (no)", answers: ["I don’t think the shops will be open."] },
        { prompt: "you / like this book (yes)", answers: ["I think you will like this book.", "I think you’ll like this book."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "don’t", "think", "she’ll", "agree."] },
        { words: ["You’ll", "probably", "need", "an umbrella."] },
        { words: ["What", "do", "you", "think", "will", "happen?"] },
        { words: ["I’m", "sure", "everything", "will", "be", "fine."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Don’t worry about the test.", "I’m sure you’ll do well."],
        ["Take a jumper.", "It’ll be cold in the evening."],
        ["Don’t ask Jim to help.", "He won’t do it."],
        ["Next year I’ll be eighteen,", "so I’ll be able to vote."],
        ["I wonder", "what the weather will be like tomorrow."],
      ],
    },
  ],
})
