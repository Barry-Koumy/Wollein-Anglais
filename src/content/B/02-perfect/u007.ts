import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 7,
  title: "Present perfect (1): past actions with a present result",
  summary: { en: "Use the present perfect (have/has + past participle) for past actions that have a result or connection now." },
  lesson: [
    {
      title: "Form",
      en: "The present perfect is have/has + past participle (worked, finished, gone, seen, done…).",
      table: [
        ["Positive", "Negative", "Question"],
        ["I/we/you/they have (’ve) lost", "I haven’t lost", "Have you lost…?"],
        ["he/she/it has (’s) lost", "she hasn’t lost", "Has he lost…?"],
      ],
      examples: [
        { en: "I’ve lost my keys. (I don’t have them now.)" },
        { en: "Has the post arrived?" },
        { en: "They haven’t decided yet." },
      ],
    },
    {
      title: "Past action, present result",
      en: "We use the present perfect when we think about a past action and its connection with now. We don’t say exactly when it happened. It is common for news and new information.",
      examples: [
        { en: "Somebody has broken the window. (It is broken now.)" },
        { en: "The police have arrested two men in connection with the robbery." },
        { en: "Look! It’s stopped raining." },
        { en: "Have you heard? Emma has got a new job." },
      ],
    },
    {
      title: "Gone or been?",
      en: "He has gone to Spain = he is there now or on his way. He has been to Spain = he went there and has come back.",
      examples: [
        { en: "“Where’s Ana?” “She’s gone to the shop.”" },
        { en: "I’ve been to the shop. I bought some milk." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the present perfect of the verb in brackets." },
      items: [
        { prompt: "Oh no! I ___ (forget) my password again.", blanks: [["have forgotten", "’ve forgotten", "'ve forgotten"]] },
        { prompt: "The price of petrol ___ (go up) a lot.", blanks: [["has gone up", "’s gone up"]] },
        { prompt: "___ you ___ (finish) your homework?", blanks: [["Have"], ["finished"]] },
        { prompt: "They ___ (not / arrive) yet.", blanks: [["haven’t arrived", "have not arrived", "haven't arrived"]] },
        { prompt: "Somebody ___ (take) my umbrella.", blanks: [["has taken", "’s taken"]] },
        { prompt: "I ___ (cut) my finger. It’s bleeding.", blanks: [["have cut", "’ve cut", "'ve cut"]] },
        { prompt: "___ Mark ___ (call) you back?", blanks: [["Has"], ["called"]] },
        { prompt: "Scientists ___ (discover) a new species of frog.", blanks: [["have discovered", "’ve discovered"]] },
        { prompt: "We ___ (not / see) the new film.", blanks: [["haven’t seen", "have not seen", "haven't seen"]] },
        { prompt: "Look! Someone ___ (park) in front of our garage.", blanks: [["has parked", "’s parked"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "“Is Tom here?” “No, he ___ home.”", options: ["has been", "has gone", "goes", "is gone"], answer: 1 },
        { prompt: "I can’t walk. I ___ my ankle.", options: ["’ve hurt", "hurt", "’m hurting", "had hurt"], answer: 0 },
        { prompt: "___ you ever ___ to Mexico?", options: ["Did / been", "Have / been", "Have / gone", "Are / been"], answer: 1 },
        { prompt: "The company ___ 200 new workers.", options: ["has employed", "have employed", "employ", "is employed"], answer: 0 },
        { prompt: "Sorry, I ___ your name.", options: ["forget", "’ve forgotten", "’m forgetting", "have forget"], answer: 1 },
        { prompt: "She ___ her bike, so she’s walking to work.", options: ["’s sold", "sell", "has sell", "is sold"], answer: 0 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I have lose my glasses.", answers: ["I have lost my glasses.", "I’ve lost my glasses."] },
        { prompt: "Have you finish the report?", answers: ["Have you finished the report?"] },
        { prompt: "She has went to the bank.", answers: ["She has gone to the bank.", "She’s gone to the bank."] },
        { prompt: "They hasn’t replied to my message.", answers: ["They haven’t replied to my message.", "They have not replied to my message."] },
        { prompt: "Where are my keys? Somebody took them! I can’t find them.", answers: ["Where are my keys? Somebody has taken them! I can’t find them.", "Where are my keys? Somebody’s taken them! I can’t find them."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Write a sentence with the present perfect to explain the situation." },
      items: [
        { prompt: "Tom had long hair. Now it is short. (cut)", answers: ["Tom has cut his hair.", "Tom’s cut his hair."] },
        { prompt: "The bus fare was 2 euros. Now it is 3 euros. (go up)", answers: ["The bus fare has gone up.", "The bus fare’s gone up."] },
        { prompt: "Sara was in Rome. Now she is home. (come back)", answers: ["Sara has come back.", "Sara’s come back."] },
        { prompt: "I had a phone. Now I can’t find it. (lose)", answers: ["I have lost my phone.", "I’ve lost my phone."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Have", "you", "seen", "my glasses?"] },
        { words: ["The weather", "has", "changed", "a lot."] },
        { words: ["I", "haven’t", "heard", "from Mia."] },
        { words: ["Somebody", "has", "eaten", "all the biscuits."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentences with what they mean." },
      pairs: [
        ["He’s gone to Japan.", "He is in Japan now."],
        ["He’s been to Japan.", "He visited it and came back."],
        ["I’ve lost my wallet.", "I don’t have it now."],
        ["The shop has closed.", "It isn’t open now."],
        ["She’s painted the kitchen.", "The kitchen looks different now."],
      ],
    },
  ],
})
