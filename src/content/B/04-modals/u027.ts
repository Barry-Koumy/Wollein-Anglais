import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 27,
  title: "Could do and could have done",
  summary: { en: "Use could for possibility and suggestions now, and could have done for past possibilities that did not happen." },
  lesson: [
    {
      title: "Could for possibility and suggestions",
      en: "Could can mean that something is possible now or in the future. We also use could to make suggestions and to say that something is possible but unlikely or unreal (= would be able to).",
      examples: [
        { en: "“Where’s Maria?” “She could be in the library.”" },
        { en: "We could go to the beach tomorrow if it’s sunny." },
        { en: "I’m so tired I could sleep for a week." },
        { en: "This job is boring. I could get a better one." },
      ],
    },
    {
      title: "Could have done",
      en: "Could have + past participle is used for things that were possible in the past but did not happen, and to say that something possibly happened. Couldn’t have done means it was impossible.",
      table: [
        ["Form", "Meaning"],
        ["I could have gone to the party.", "It was possible, but I didn’t go."],
        ["You could have told me!", "You didn’t tell me (criticism)."],
        ["He could have taken the wrong train.", "Maybe he did."],
        ["I couldn’t have done it without you.", "It was impossible."],
      ],
      examples: [
        { en: "The accident could have been much worse." },
        { en: "Why did you take a taxi? I could have given you a lift." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with could or could have and the verb in brackets." },
      items: [
        { prompt: "We ___ (go) to the cinema tonight. What do you think?", blanks: [["could go"]] },
        { prompt: "I was so angry I ___ (scream).", blanks: [["could have screamed"]] },
        { prompt: "Why didn’t you ask me? I ___ (help) you.", blanks: [["could have helped"]] },
        { prompt: "“Where’s my bag?” “It ___ (be) in the car.”", blanks: [["could be"]] },
        { prompt: "She ___ (win) the race, but she fell.", blanks: [["could have won"]] },
        { prompt: "You ___ (call) me! I was worried.", blanks: [["could have called"]] },
        { prompt: "I don’t know why he’s late. He ___ (miss) the bus.", blanks: [["could have missed"]] },
        { prompt: "We ___ (not / do) it without your help. It was impossible.", blanks: [["couldn’t have done", "could not have done", "couldn't have done"]] },
        { prompt: "It’s a lovely day. We ___ (have) lunch outside.", blanks: [["could have"]] },
        { prompt: "The situation was dangerous. Someone ___ (get) hurt.", blanks: [["could have got", "could have gotten"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I ___ to university, but I decided to work.", options: ["could go", "could have gone", "can go", "could gone"], answer: 1 },
        { prompt: "“What shall we do?” “We ___ a walk.”", options: ["could have gone", "could go for", "can have", "could went"], answer: 1 },
        { prompt: "He ___ the window — he was at work all day.", options: ["could have broken", "couldn’t have broken", "can’t break", "could break"], answer: 1 },
        { prompt: "Don’t leave the knife there. Someone ___ themselves.", options: ["could have cut", "could cut", "can cutting", "could to cut"], answer: 1 },
        { prompt: "The fall ___ him. He was lucky.", options: ["could kill", "could have killed", "can have killed", "could killed"], answer: 1 },
        { prompt: "I ___ cry when I heard the news. I was so happy.", options: ["could have", "could", "can", "could to"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "You could have tell me earlier.", answers: ["You could have told me earlier."] },
        { prompt: "We could went to the park tomorrow.", answers: ["We could go to the park tomorrow."] },
        { prompt: "I could have came with you, but nobody asked me.", answers: ["I could have come with you, but nobody asked me."] },
        { prompt: "He can have taken the wrong road.", answers: ["He could have taken the wrong road."] },
        { prompt: "It could has been worse.", answers: ["It could have been worse."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using could have." },
      items: [
        { prompt: "It was possible for me to buy it, but I didn’t.", answers: ["I could have bought it."] },
        { prompt: "It was possible for them to win, but they lost.", answers: ["They could have won."] },
        { prompt: "Maybe she forgot.", answers: ["She could have forgotten."] },
        { prompt: "It was possible for you to tell me, but you didn’t.", answers: ["You could have told me."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["We", "could", "have", "a picnic", "tomorrow."] },
        { words: ["You", "could", "have", "asked", "me first."] },
        { words: ["It", "could", "have", "been", "much worse."] },
        { words: ["I", "couldn’t", "have", "done", "it alone."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Why did you walk home?", "I could have picked you up."],
        ["The test was easy.", "I could have done it in my sleep."],
        ["Don’t worry, the keys", "could be in your other coat."],
        ["If you’re bored,", "we could play cards."],
        ["You were lucky —", "you could have been injured."],
      ],
    },
  ],
})
