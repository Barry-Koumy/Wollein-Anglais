import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 27,
  title: "Negative questions, echo questions, questions with that-clauses",
  summary: { en: "Use negative questions for surprise, criticism and expecting agreement; echo questions; and questions with that-clauses and do you think." },
  lesson: [
    {
      title: "Negative questions",
      en: "Negative questions can express surprise, annoyance or criticism, or show that we expect the answer yes. Formal: Do you not…? Informal: Don’t you…?",
      examples: [
        { en: "Haven’t you finished yet? (surprise / impatience)" },
        { en: "Didn’t I tell you to be careful? (criticism)" },
        { en: "Isn’t it a beautiful day? (expecting agreement)" },
        { en: "Why don’t we eat out tonight? (suggestion)" },
        { en: "Answers: “Didn’t you like the film?” “No, I didn’t.” (= I didn’t like it) / “Yes, I did.” (= I liked it)" },
      ],
    },
    {
      title: "Echo questions",
      en: "Echo questions repeat part of what someone said, to show interest, surprise or that we didn’t hear clearly. They often use rising intonation and a question word in the place of missing information.",
      examples: [
        { en: "“I’ve just won the lottery.” “You’ve what?”" },
        { en: "“She’s moving to Peru.” “She’s moving where?”" },
        { en: "“I met the President.” “Did you?” (interest)" },
      ],
    },
    {
      title: "Questions with that-clauses and indirect questions",
      en: "With think, believe, suppose, imagine, the question word comes first: What do you think…? In indirect questions (Do you know…, Can you tell me…), we use statement word order.",
      table: [
        ["Question word + do you think", "Indirect question"],
        ["Where do you think she is?", "Do you know where she is?"],
        ["Who do you suppose won?", "Can you tell me who won?"],
      ],
      examples: [
        { en: "Not: Do you think where she is? / Do you know where is she?" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete the questions." },
      items: [
        { prompt: "___ you hear the alarm? It was really loud! (negative)", blanks: [["Didn’t"]] },
        { prompt: "“I’ve bought a horse.” “You’ve bought a ___?”", blanks: [["what"]] },
        { prompt: "Where do you ___ he’s gone?", blanks: [["think", "suppose", "imagine"]] },
        { prompt: "Can you tell me where the station ___?", blanks: [["is"]] },
        { prompt: "___ it a lovely view? (negative, expecting yes)", blanks: [["Isn’t"]] },
        { prompt: "Why ___ we take a taxi? It’s quicker.", blanks: [["don’t"]] },
        { prompt: "Do you know what time the shop ___?", blanks: [["opens", "closes"]] },
        { prompt: "Who do you think ___ win the election?", blanks: [["will"]] },
        { prompt: "“We’re getting married!” “You’re ___ married?”", blanks: [["getting"]] },
        { prompt: "Do you remember where I ___ my keys?", blanks: [["put", "left"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct question." },
      items: [
        { prompt: "Which question is correct?", options: ["Do you think who will win?", "Who do you think will win?", "Who you think will win?", "Who do you think does win will?"], answer: 1 },
        { prompt: "Which question is correct?", options: ["Do you know where does she live?", "Do you know where she lives?", "Do you know where lives she?", "Where do you know she lives?"], answer: 1 },
        { prompt: "Which question is correct?", options: ["Aren’t you hungry not?", "Aren’t you hungry?", "Not are you hungry?", "Are you not hungry not?"], answer: 1 },
        { prompt: "Which question is correct?", options: ["Can you tell me what time is it?", "Can you tell me what time it is?", "Can you tell me what is the time?", "What time can you tell me it is?"], answer: 1 },
        { prompt: "Which question is correct?", options: ["What do you suppose did happen?", "What do you suppose happened?", "Do you suppose what happened?", "What you suppose happened?"], answer: 1 },
        { prompt: "Which question is correct?", options: ["Why you don’t come with us?", "Why don’t you come with us?", "Why not you come with us?", "Why don’t come you with us?"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each question." },
      items: [
        { prompt: "Do you think where he went?", answers: ["Where do you think he went?"] },
        { prompt: "Could you tell me where is the bank?", answers: ["Could you tell me where the bank is?"] },
        { prompt: "Do you know what time does the film start?", answers: ["Do you know what time the film starts?"] },
        { prompt: "Why you don’t ask him?", answers: ["Why don’t you ask him?"] },
        { prompt: "Who do you think did win the prize?", answers: ["Who do you think won the prize?"] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite as an indirect question beginning with the words in brackets." },
      items: [
        { prompt: "Where is the nearest pharmacy? (Could you tell me…)", answers: ["Could you tell me where the nearest pharmacy is?"] },
        { prompt: "What time does the train leave? (Do you know…)", answers: ["Do you know what time the train leaves?"] },
        { prompt: "Who will be the next manager? (Who do you think…)", answers: ["Who do you think will be the next manager?"] },
        { prompt: "Why did she leave? (I wonder…)", answers: ["I wonder why she left."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Don’t", "you", "like", "it?"] },
        { words: ["Where", "do", "you", "think", "she is?"] },
        { words: ["Do", "you", "know", "who", "he is?"] },
        { words: ["Isn’t", "it", "a", "lovely", "day?"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Haven’t you finished", "your homework yet?"],
        ["“I’m going to Antarctica.”", "“You’re going where?”"],
        ["Do you know how much", "this costs?"],
        ["Who do you think", "is the best player?"],
        ["Why don’t you", "take a day off?"],
      ],
    },
  ],
})
