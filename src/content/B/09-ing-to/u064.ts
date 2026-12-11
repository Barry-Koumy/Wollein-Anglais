import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 64,
  title: "Purpose: to…, for… and so that…",
  summary: { en: "Express purpose with to-infinitive, in order to, so as to, for + noun / -ing, and so that + clause." },
  lesson: [
    {
      title: "To… and in order to…",
      en: "We use to + infinitive to say why someone does something. In order to and so as to are more formal; they are useful in the negative.",
      examples: [
        { en: "I went out to buy some milk." },
        { en: "She’s saving money to buy a car." },
        { en: "We left early in order to avoid the traffic." },
        { en: "I spoke quietly so as not to wake the baby. (not to not wake)" },
      ],
    },
    {
      title: "For…",
      en: "We use for + noun to say why (go out for a walk). For + -ing describes the general purpose of a thing. We do not use for + -ing to say why somebody does something.",
      table: [
        ["Right", "Wrong"],
        ["I went to the shop to buy bread.", "I went to the shop for buying bread."],
        ["This knife is for cutting bread.", "(general purpose — correct)"],
        ["Let’s go out for a coffee.", "(for + noun — correct)"],
      ],
      examples: [
      ],
    },
    {
      title: "So that…",
      en: "We use so that + clause, especially when the purpose is negative or when there is a different subject. So that is often followed by can/could/will/would.",
      examples: [
        { en: "I’ll write it down so that I don’t forget." },
        { en: "She spoke slowly so that everyone could understand." },
        { en: "Leave early so that you won’t miss the train." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with to, for or so that." },
      items: [
        { prompt: "I went to the bank ___ get some money.", blanks: [["to"]] },
        { prompt: "We stopped ___ a coffee.", blanks: [["for"]] },
        { prompt: "Turn up the volume ___ we can hear.", blanks: [["so that"]] },
        { prompt: "I’m learning Spanish ___ talk to my neighbours.", blanks: [["to"]] },
        { prompt: "This tool is ___ opening tins.", blanks: [["for"]] },
        { prompt: "I’ll leave the light on ___ you can see.", blanks: [["so that"]] },
        { prompt: "She went to the doctor ___ a check-up.", blanks: [["for"]] },
        { prompt: "They whispered ___ not to disturb anyone.", blanks: [["so as"]] },
        { prompt: "He works hard ___ that his children can go to university.", blanks: [["so"]] },
        { prompt: "We got up early in order ___ catch the first train.", blanks: [["to"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I came here ___ you.", options: ["for see", "to see", "for seeing", "so that see"], answer: 1 },
        { prompt: "What’s this button ___?", options: ["to", "for", "so that", "in order"], answer: 1 },
        { prompt: "Let’s take a taxi ___ we aren’t late.", options: ["to", "so that", "for", "in order"], answer: 1 },
        { prompt: "She went out ___ some fresh air.", options: ["to", "for", "so that", "in order to"], answer: 1 },
        { prompt: "I wrote the number down ___ forget it.", options: ["so that not", "so as not to", "to not", "for not"], answer: 1 },
        { prompt: "He saved money ___ buy a house.", options: ["for", "to", "so that", "for to"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I went to the shop for buy some bread.", answers: ["I went to the shop to buy some bread."] },
        { prompt: "She studies hard for passing her exams.", answers: ["She studies hard to pass her exams.", "She studies hard in order to pass her exams."] },
        { prompt: "I left early for not missing the bus.", answers: ["I left early so as not to miss the bus.", "I left early so that I didn’t miss the bus.", "I left early in order not to miss the bus."] },
        { prompt: "We went out to a walk.", answers: ["We went out for a walk."] },
        { prompt: "Speak clearly so everybody hear you.", answers: ["Speak clearly so that everybody can hear you.", "Speak clearly so everybody can hear you."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Join the sentences using the words in brackets." },
      items: [
        { prompt: "I went to the post office. I wanted to send a parcel. (to)", answers: ["I went to the post office to send a parcel."] },
        { prompt: "She closed the window. She didn’t want to get cold. (so that)", answers: ["She closed the window so that she didn’t get cold.", "She closed the window so that she wouldn’t get cold."] },
        { prompt: "I’ll give you my number. You can call me. (so that)", answers: ["I’ll give you my number so that you can call me."] },
        { prompt: "He took a taxi. He didn’t want to be late. (so as not to)", answers: ["He took a taxi so as not to be late."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "phoned", "to", "ask", "about the job."] },
        { words: ["We", "went", "out", "for", "a meal."] },
        { words: ["She", "left", "early", "so that", "she", "could", "rest."] },
        { words: ["This machine", "is", "for", "making coffee."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I set two alarms", "so that I wouldn’t oversleep."],
        ["We went to the station", "to meet my aunt."],
        ["This app is", "for learning vocabulary."],
        ["She went to Paris", "for a conference."],
        ["Speak slowly", "so that they can understand you."],
      ],
    },
  ],
})
