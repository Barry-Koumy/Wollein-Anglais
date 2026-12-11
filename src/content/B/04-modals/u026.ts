import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 26,
  title: "Can, could and be able to",
  summary: { en: "Use can, could and be able to to talk about ability and possibility in the present, past and future." },
  lesson: [
    {
      title: "Can and be able to",
      en: "Can is used for ability and possibility in the present. Be able to is possible too, but less common. Can has no infinitive or -ing form, so in other tenses we use be able to.",
      table: [
        ["Form", "Example"],
        ["can / can’t", "I can swim. / She can’t come tonight."],
        ["will be able to", "I’ll be able to help you tomorrow."],
        ["have been able to", "I haven’t been able to sleep recently."],
        ["to be able to", "It’s nice to be able to relax."],
      ],
      examples: [
        { en: "Can you see the mountains from your window?" },
        { en: "I used to be able to touch my toes." },
      ],
    },
    {
      title: "Could and was able to",
      en: "Could is used for general ability in the past. For one particular situation where somebody managed to do something, we use was/were able to or managed to, not could. In the negative, couldn’t is possible in all cases.",
      examples: [
        { en: "My grandfather could speak five languages. (general ability)" },
        { en: "The fire spread quickly, but everybody was able to escape. (one situation)" },
        { en: "We didn’t have a map, but we managed to find the hotel." },
        { en: "I tried, but I couldn’t open the jar." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with can, can’t, could, couldn’t or a form of be able to." },
      items: [
        { prompt: "I ___ ride a bike when I was four.", blanks: [["could", "was able to"]] },
        { prompt: "I’m sorry, I ___ come to your party on Saturday.", blanks: [["can’t", "cannot", "can't", "won’t be able to"]] },
        { prompt: "After the operation, she ___ walk again soon.", blanks: [["will be able to", "’ll be able to"]] },
        { prompt: "I haven’t ___ contact Tom all week.", blanks: [["been able to"]] },
        { prompt: "The exam was hard, but I ___ answer most of the questions.", blanks: [["was able to", "managed to"]] },
        { prompt: "I’d love ___ play the guitar.", blanks: [["to be able to"]] },
        { prompt: "My phone was dead, so I ___ call anyone.", blanks: [["couldn’t", "could not", "couldn't", "wasn’t able to"]] },
        { prompt: "___ you hear me at the back?", blanks: [["Can", "Could"]] },
        { prompt: "The door was locked, but we ___ get in through a window.", blanks: [["were able to", "managed to"]] },
        { prompt: "I ___ understand people when they speak fast.", blanks: [["can’t", "cannot", "can't", "am not able to"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I ___ to find a parking space after twenty minutes.", options: ["could", "managed", "can", "was able"], answer: 1 },
        { prompt: "When she was young, she ___ run very fast.", options: ["could", "can", "is able to", "will be able to"], answer: 0 },
        { prompt: "I hope I ___ visit you next month.", options: ["can to", "’ll be able to", "could to", "am able"], answer: 1 },
        { prompt: "They ___ see the stage because of the tall man in front.", options: ["can’t", "couldn’t", "weren’t able", "didn’t can"], answer: 1 },
        { prompt: "He hasn’t ___ work since his accident.", options: ["could", "been able to", "can", "be able"], answer: 1 },
        { prompt: "Although the sea was rough, she ___ swim to the boat.", options: ["could", "was able to", "can", "is able to"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I will can help you tomorrow.", answers: ["I will be able to help you tomorrow.", "I’ll be able to help you tomorrow."] },
        { prompt: "She has could swim since she was five.", answers: ["She has been able to swim since she was five."] },
        { prompt: "The fire was big, but everyone could escape.", answers: ["The fire was big, but everyone was able to escape.", "The fire was big, but everyone managed to escape."] },
        { prompt: "I’d like to can speak Japanese.", answers: ["I’d like to be able to speak Japanese.", "I would like to be able to speak Japanese."] },
        { prompt: "Do you can drive?", answers: ["Can you drive?"] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using be able to in the correct form." },
      items: [
        { prompt: "I can’t come tomorrow.", answers: ["I won’t be able to come tomorrow.", "I will not be able to come tomorrow."] },
        { prompt: "She managed to finish the race.", answers: ["She was able to finish the race."] },
        { prompt: "He can’t sleep. It started last week.", answers: ["He hasn’t been able to sleep since last week.", "He has not been able to sleep since last week."] },
        { prompt: "Can you fix it? (future)", answers: ["Will you be able to fix it?"] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "wasn’t", "able", "to", "get a ticket."] },
        { words: ["Will", "you", "be", "able", "to come?"] },
        { words: ["She", "could", "read", "when she was three."] },
        { words: ["We", "managed", "to", "reach", "the top."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I could swim", "when I was five."],
        ["I was able to swim to the shore", "even though I was exhausted."],
        ["I can’t hear you", "because the music is too loud."],
        ["I’ll be able to drive", "after I pass my test."],
        ["I haven’t been able to work", "since I hurt my back."],
      ],
    },
  ],
})
