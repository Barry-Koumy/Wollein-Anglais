import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 13,
  title: "Present perfect or past simple? (1)",
  summary: { en: "Choose the present perfect when the time is up to now and the past simple when the time is finished." },
  lesson: [
    {
      title: "Connection with now or finished time?",
      en: "Use the present perfect when the action is connected with now or when no time is given. Use the past simple when the action belongs to a finished time (yesterday, last week, in 2015, when I was young).",
      table: [
        ["Present perfect", "Past simple"],
        ["I’ve lost my keys. (I still can’t find them.)", "I lost my keys last week. (finished time)"],
        ["Tom has gone to Canada. (He is there now.)", "Tom went to Canada, but he came back."],
        ["Have you seen Kate? (recently)", "Did you see Kate at the party?"],
      ],
      examples: [
        { en: "The plane has landed. (news, now)" },
        { en: "The plane landed at 6.15. (time given)" },
      ],
    },
    {
      title: "Do not use the present perfect with a finished time",
      en: "We cannot use the present perfect with a finished time expression or with questions beginning with when…?",
      examples: [
        { en: "I saw that film yesterday. (not I’ve seen that film yesterday)" },
        { en: "When did they leave? (not When have they left?)" },
        { en: "Shakespeare wrote many plays. (He is dead: his life is finished.)" },
        { en: "My sister has written three books. (She is alive and may write more.)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Put the verb into the present perfect or past simple." },
      items: [
        { prompt: "I ___ (lose) my phone. Can you help me find it?", blanks: [["have lost", "’ve lost", "'ve lost"]] },
        { prompt: "I ___ (lose) my phone last week, but I found it again.", blanks: [["lost"]] },
        { prompt: "Mozart ___ (compose) over 600 works.", blanks: [["composed"]] },
        { prompt: "___ you ___ (see) Maria yesterday?", blanks: [["Did"], ["see"]] },
        { prompt: "Look! Somebody ___ (break) the window.", blanks: [["has broken", "’s broken"]] },
        { prompt: "We ___ (go) to Egypt in 2019.", blanks: [["went"]] },
        { prompt: "“Where’s Paul?” “He ___ (go) out.”", blanks: [["has gone", "’s gone"]] },
        { prompt: "When ___ the accident ___ (happen)?", blanks: [["did"], ["happen"]] },
        { prompt: "My grandfather ___ (work) in a mine all his life. He died in 1990.", blanks: [["worked"]] },
        { prompt: "I ___ (not / finish) my essay. I’m still writing it.", blanks: [["haven’t finished", "have not finished", "haven't finished"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I ___ in Paris last year.", options: ["have been", "was", "’ve gone", "am"], answer: 1 },
        { prompt: "Picasso ___ thousands of paintings.", options: ["has painted", "painted", "paints", "has been painting"], answer: 1 },
        { prompt: "“Is Lucy here?” “No, she ___ out ten minutes ago.”", options: ["has gone", "went", "has been", "goes"], answer: 1 },
        { prompt: "___ the new Bond film? Is it good?", options: ["Did you see", "Have you seen", "Do you see", "Were you seeing"], answer: 1 },
        { prompt: "The train ___ at 8.05 this morning.", options: ["has left", "left", "leaves", "is left"], answer: 1 },
        { prompt: "I ___ my keys. I can’t get in.", options: ["lost", "’ve lost", "’m losing", "lose"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I’ve seen him yesterday.", answers: ["I saw him yesterday."] },
        { prompt: "When have you bought that car?", answers: ["When did you buy that car?"] },
        { prompt: "Einstein has developed the theory of relativity.", answers: ["Einstein developed the theory of relativity."] },
        { prompt: "Did you ever eat snails?", answers: ["Have you ever eaten snails?"] },
        { prompt: "I’ve finished university in 2018.", answers: ["I finished university in 2018."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the time expression in brackets and the correct tense." },
      items: [
        { prompt: "I have had a sandwich. (an hour ago)", answers: ["I had a sandwich an hour ago."] },
        { prompt: "She’s moved house. (last month)", answers: ["She moved house last month."] },
        { prompt: "They have arrived. (at 6 o’clock)", answers: ["They arrived at 6 o’clock."] },
        { prompt: "We have met before. (in 2020)", answers: ["We met in 2020."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "have", "never", "tried", "skiing."] },
        { words: ["When", "did", "you", "finish", "university?"] },
        { words: ["She", "has", "just", "passed", "her exam."] },
        { words: ["We", "visited", "my uncle", "last weekend."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I’ve broken my arm,", "so I can’t play tennis."],
        ["I broke my arm", "when I was ten."],
        ["They’ve gone on holiday,", "so their house is empty."],
        ["They went on holiday", "in August."],
        ["He’s lived here", "for many years."],
      ],
    },
  ],
})
