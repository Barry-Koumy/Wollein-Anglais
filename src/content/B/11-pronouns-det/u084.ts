import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 84,
  title: "There… or it…?",
  summary: { en: "Use there to say something exists or to introduce new information, and it to refer to a specific thing, situation, time or distance." },
  lesson: [
    {
      title: "There… or it…?",
      en: "We use there + be when we say that something exists or happens for the first time. We use it to refer to a specific thing, place or situation already known.",
      table: [
        ["there", "it"],
        ["There’s a new restaurant in King Street.", "It’s very good."],
        ["There was a storm last night.", "It was very strong."],
        ["Is there a bank near here?", "Yes, it’s next to the station."],
      ],
      examples: [
        { en: "There’s somebody at the door." },
        { en: "There will be a meeting tomorrow." },
      ],
    },
    {
      title: "It for time, weather, distance and situations",
      en: "We use it for time, dates, weather, distance and to talk about a situation. It is also used as a dummy subject with adjectives + to-infinitive.",
      examples: [
        { en: "It’s ten o’clock. / It’s Tuesday." },
        { en: "It’s raining. / It’s cold." },
        { en: "How far is it from here to the airport?" },
        { en: "It’s a pity you can’t come." },
        { en: "It’s difficult to understand him." },
      ],
    },
    {
      title: "There is likely / bound to be",
      en: "There + be can combine with seem, appear, be likely, be bound: There seems to be a problem.",
      examples: [
        { en: "There’s no need to hurry." },
        { en: "There’s bound to be a lot of traffic." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with there or it." },
      items: [
        { prompt: "___ is a big park near my house.", blanks: [["There"]] },
        { prompt: "___ is very beautiful in spring.", blanks: [["It"]] },
        { prompt: "___ was a lot of rain last week.", blanks: [["There"]] },
        { prompt: "___ is a long way from here to the station.", blanks: [["It"]] },
        { prompt: "Is ___ a chemist near here?", blanks: [["there"]] },
        { prompt: "I’ve lost my phone. ___ was on the table a minute ago.", blanks: [["It"]] },
        { prompt: "___ is no point in arguing.", blanks: [["There"]] },
        { prompt: "___ is a shame that you missed the party.", blanks: [["It"]] },
        { prompt: "___ seems to be something wrong with the car.", blanks: [["There"]] },
        { prompt: "How far is ___ to the coast?", blanks: [["it"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "___ is a strange smell in here.", options: ["It", "There", "This", "That"], answer: 1 },
        { prompt: "I like this town. ___ is very friendly.", options: ["There", "It", "This is", "That’s"], answer: 1 },
        { prompt: "___ was nobody in the office.", options: ["It", "There", "They", "That"], answer: 1 },
        { prompt: "___ is important to drink enough water.", options: ["There", "It", "This", "That"], answer: 1 },
        { prompt: "___ will be a concert in the park tonight.", options: ["It", "There", "They", "That"], answer: 1 },
        { prompt: "“What’s the weather like?” “___ is sunny.”", options: ["There", "It", "This", "That"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "It is a problem with my computer.", answers: ["There is a problem with my computer.", "There’s a problem with my computer."] },
        { prompt: "There is very cold today.", answers: ["It is very cold today.", "It’s very cold today."] },
        { prompt: "Is far from here to the beach?", answers: ["Is it far from here to the beach?"] },
        { prompt: "There was impossible to sleep.", answers: ["It was impossible to sleep."] },
        { prompt: "It were a lot of people at the party.", answers: ["There were a lot of people at the party."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite beginning with There or It." },
      items: [
        { prompt: "A lot of people came to the meeting.", answers: ["There were a lot of people at the meeting."] },
        { prompt: "Learning a language is difficult.", answers: ["It is difficult to learn a language.", "It’s difficult to learn a language."] },
        { prompt: "A woman is waiting outside.", answers: ["There is a woman waiting outside.", "There’s a woman waiting outside."] },
        { prompt: "To travel by train is cheaper.", answers: ["It is cheaper to travel by train.", "It’s cheaper to travel by train."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["There’s", "no", "milk", "in the fridge."] },
        { words: ["It’s", "too", "late", "to", "call her."] },
        { words: ["Is", "there", "a", "bus", "to the airport?"] },
        { words: ["It", "takes", "an hour", "to get there."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the questions and answers." },
      pairs: [
        ["Is there a bank near here?", "Yes, there’s one on Main Street."],
        ["What’s the time?", "It’s half past six."],
        ["Is it far to the station?", "No, it’s only five minutes."],
        ["Was there much traffic?", "No, there wasn’t."],
        ["What’s the new café like?", "It’s really nice."],
      ],
    },
  ],
})
