import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 18,
  title: "Must and have (got) to",
  summary: { en: "Distinguish must (speaker’s obligation, deduction) and have (got) to (external obligation), and their negatives mustn’t and don’t have to." },
  lesson: [
    {
      title: "Obligation",
      en: "Must often expresses the speaker’s own feeling of obligation or an order. Have to expresses obligation from outside (rules, laws, other people). In written rules, must is common. Have got to is informal.",
      table: [
        ["must (internal / speaker)", "have to (external)"],
        ["I must call my mother — I haven’t spoken to her for weeks.", "I have to wear a uniform at work."],
        ["You must try this cake!", "Drivers have to stop at red lights."],
      ],
      examples: [
        { en: "Must has no past or future form: I had to work late yesterday. / You’ll have to wait." },
      ],
    },
    {
      title: "Mustn’t vs don’t have to",
      en: "Mustn’t means “it is forbidden” or “it is important not to”. Don’t have to means “it isn’t necessary”.",
      table: [
        ["mustn’t (prohibition)", "don’t have to (no obligation)"],
        ["You mustn’t tell anyone. It’s a secret.", "You don’t have to come if you don’t want to."],
        ["Passengers mustn’t smoke.", "We don’t have to get up early tomorrow — it’s Sunday."],
      ],
      examples: [
      ],
    },
    {
      title: "Deduction",
      en: "Must is also used for logical deduction (= I’m sure it’s true). The opposite is can’t.",
      examples: [
        { en: "You’ve been travelling all day. You must be tired." },
        { en: "She must have left already. Her coat has gone." },
        { en: "That can’t be Ana. She’s in Brazil." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with must, mustn’t, have to, has to, had to or don’t have to." },
      items: [
        { prompt: "You ___ park here. It’s a fire exit.", blanks: [["mustn’t", "must not"]] },
        { prompt: "I ___ leave early yesterday because I had a doctor’s appointment.", blanks: [["had to"]] },
        { prompt: "We ___ hurry. We have plenty of time.", blanks: [["don’t have to", "do not have to"]] },
        { prompt: "She ___ wear glasses for reading.", blanks: [["has to"]] },
        { prompt: "I really ___ go on a diet. My clothes don’t fit any more.", blanks: [["must", "have to"]] },
        { prompt: "He’s been working for 12 hours. He ___ be exhausted.", blanks: [["must"]] },
        { prompt: "In many countries, you ___ carry an ID card.", blanks: [["have to", "must"]] },
        { prompt: "You ___ come to the meeting if you’re busy. It’s optional.", blanks: [["don’t have to"]] },
        { prompt: "You ___ forget to lock the door.", blanks: [["mustn’t", "must not"]] },
        { prompt: "Will we ___ show our passports at the border?", blanks: [["have to"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the more appropriate option." },
      items: [
        { prompt: "You ___ pay for the drinks. They’re free.", options: ["mustn’t", "don’t have to", "must", "have to"], answer: 1 },
        { prompt: "Children ___ play near the river. It’s dangerous.", options: ["don’t have to", "mustn’t", "needn’t to", "haven’t to"], answer: 1 },
        { prompt: "She ___ work on Saturdays. It’s part of her contract.", options: ["must to", "has to", "have to", "must have"], answer: 1 },
        { prompt: "The lights are off. They ___ be out.", options: ["have to", "must", "mustn’t", "don’t have to"], answer: 1 },
        { prompt: "I ___ get a visa when I went to China.", options: ["must", "had to", "have to", "must have"], answer: 1 },
        { prompt: "“Is that Kate?” “No, it ___ be. She’s abroad.”", options: ["mustn’t", "can’t", "doesn’t have to", "must"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "You don’t have to cheat in exams. It’s against the rules.", answers: ["You mustn’t cheat in exams. It’s against the rules."] },
        { prompt: "I must to finish this today.", answers: ["I must finish this today."] },
        { prompt: "Yesterday I must work late.", answers: ["Yesterday I had to work late."] },
        { prompt: "You mustn’t bring food. We’ll have plenty.", answers: ["You don’t have to bring food. We’ll have plenty."] },
        { prompt: "She musts be very rich.", answers: ["She must be very rich."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using must, mustn’t or don’t have to." },
      items: [
        { prompt: "It isn’t necessary to wear a tie.", answers: ["You don’t have to wear a tie."] },
        { prompt: "It is forbidden to take photos here.", answers: ["You mustn’t take photos here."] },
        { prompt: "I’m sure he is at home. The lights are on.", answers: ["He must be at home."] },
        { prompt: "It isn’t necessary for us to book a table.", answers: ["We don’t have to book a table."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["You", "mustn’t", "touch", "the", "paintings."] },
        { words: ["We", "don’t", "have", "to", "leave yet."] },
        { words: ["I", "had", "to", "wait", "for an hour."] },
        { words: ["She", "must", "be", "very", "happy."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["You mustn’t drive", "without a licence."],
        ["You don’t have to tip", "in this restaurant — service is included."],
        ["She must be cold —", "she isn’t wearing a coat."],
        ["We had to cancel the trip", "because of the strike."],
        ["All visitors must", "sign in at reception."],
      ],
    },
  ],
})
