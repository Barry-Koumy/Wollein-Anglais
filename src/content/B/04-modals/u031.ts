import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 31,
  title: "Have to and must",
  summary: { en: "Use have to and must for obligation; must often shows the speaker’s opinion, have to shows rules and facts." },
  lesson: [
    {
      title: "Have to and must",
      en: "Both express obligation. Must is often used when the speaker feels it is necessary. Have to is used for rules, laws and situations that come from outside. Must has no past or future form, so we use had to and will have to.",
      table: [
        ["must (speaker’s feeling)", "have to (external rule)"],
        ["I must call my mother. (I think it’s important.)", "I have to wear a uniform at work. (It’s a rule.)"],
        ["You must come and see us.", "You have to show your ID at the door."],
      ],
      examples: [
        { en: "I had to work late yesterday. (not I must work)" },
        { en: "Will you have to leave early?" },
        { en: "Do you have to pay to park here? (questions and negatives use do)" },
      ],
    },
    {
      title: "Don’t have to and mustn’t",
      en: "Don’t have to = it is not necessary. Mustn’t = it is not allowed; it is important not to do it.",
      table: [
        ["don’t have to", "mustn’t"],
        ["You don’t have to come. (but you can if you want)", "You mustn’t come. (Don’t come!)"],
        ["We don’t have to wear a tie.", "You mustn’t smoke in the building."],
      ],
      examples: [
        { en: "Have got to can be used for have to in informal British English: I’ve got to go now." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with must, mustn’t, have to, has to, had to or don’t / doesn’t have to." },
      items: [
        { prompt: "Nurses ___ work at night sometimes.", blanks: [["have to"]] },
        { prompt: "I ___ get up early yesterday to catch a train.", blanks: [["had to"]] },
        { prompt: "You ___ tell anyone. It’s a secret!", blanks: [["mustn’t", "must not", "mustn't"]] },
        { prompt: "It’s Saturday, so I ___ go to work.", blanks: [["don’t have to", "do not have to", "don't have to"]] },
        { prompt: "She ___ wear glasses for reading.", blanks: [["has to"]] },
        { prompt: "We will ___ book a table in advance.", blanks: [["have to"]] },
        { prompt: "I ___ remember to buy bread.", blanks: [["must", "have to"]] },
        { prompt: "Children under 12 ___ pay. It’s free for them.", blanks: [["don’t have to", "do not have to", "don't have to"]] },
        { prompt: "Did you ___ wait long?", blanks: [["have to"]] },
        { prompt: "You ___ park here. It’s a fire exit.", blanks: [["mustn’t", "must not", "mustn't", "can’t"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I ___ finish this report yesterday.", options: ["must", "had to", "have to", "must have"], answer: 1 },
        { prompt: "You ___ cook tonight. We’re going out to eat.", options: ["mustn’t", "don’t have to", "must", "have to"], answer: 1 },
        { prompt: "You ___ touch that wire. It’s dangerous!", options: ["don’t have to", "mustn’t", "haven’t to", "needn’t to"], answer: 1 },
        { prompt: "___ she have to work on Sundays?", options: ["Has", "Does", "Is", "Must"], answer: 1 },
        { prompt: "We ___ wear a uniform at my school. It’s the rule.", options: ["must to", "have to", "has to", "had"], answer: 1 },
        { prompt: "I ___ go now, or I’ll miss my bus.", options: ["must", "mustn’t", "don’t have to", "had to"], answer: 0 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I must to leave now.", answers: ["I must leave now."] },
        { prompt: "She don’t have to work tomorrow.", answers: ["She doesn’t have to work tomorrow.", "She does not have to work tomorrow."] },
        { prompt: "We must wear uniforms last year.", answers: ["We had to wear uniforms last year."] },
        { prompt: "Do you must work on Saturdays?", answers: ["Do you have to work on Saturdays?"] },
        { prompt: "He will must take a taxi.", answers: ["He will have to take a taxi.", "He’ll have to take a taxi."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the words in brackets." },
      items: [
        { prompt: "It isn’t necessary for you to come. (don’t have to)", answers: ["You don’t have to come.", "You do not have to come."] },
        { prompt: "It was necessary for us to wait. (had to)", answers: ["We had to wait."] },
        { prompt: "Don’t open this door! (mustn’t)", answers: ["You mustn’t open this door.", "You must not open this door."] },
        { prompt: "Is it necessary for him to pay? (have to)", answers: ["Does he have to pay?"] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Do", "you", "have", "to", "work", "tomorrow?"] },
        { words: ["We", "had", "to", "leave", "early."] },
        { words: ["You", "mustn’t", "tell", "anybody."] },
        { words: ["She", "doesn’t", "have", "to", "get up early."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the signs and statements with their meanings." },
      pairs: [
        ["You mustn’t smoke here.", "Smoking is not allowed."],
        ["You don’t have to pay.", "It’s free."],
        ["You have to show a ticket.", "A ticket is required."],
        ["I had to walk home.", "It was necessary yesterday."],
        ["I must remember her birthday.", "I personally think it’s important."],
      ],
    },
  ],
})
