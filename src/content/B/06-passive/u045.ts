import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 45,
  title: "It is said that… / he is said to… / supposed to",
  summary: { en: "Use it is said that…, he is said to… and be supposed to for reporting what people say or believe, and for what is expected." },
  lesson: [
    {
      title: "It is said that… / He is said to…",
      en: "With verbs like say, believe, think, know, report, expect, consider, we can use two passive structures.",
      table: [
        ["Structure", "Example"],
        ["It is said that + clause", "It is said that he is very rich."],
        ["Subject + is said to + infinitive", "He is said to be very rich."],
        ["Subject + is said to have + past participle (past)", "He is said to have made his money in oil."],
      ],
      examples: [
        { en: "It is believed that the painting is a fake. → The painting is believed to be a fake." },
        { en: "It is thought that two people were injured. → Two people are thought to have been injured." },
        { en: "It is expected that prices will rise. → Prices are expected to rise." },
      ],
    },
    {
      title: "Be supposed to",
      en: "Be supposed to can mean “it is said” (He is supposed to be a good cook). It also means what is intended, arranged or expected, often when this is different from what happens. Not supposed to = not allowed.",
      examples: [
        { en: "The film is supposed to be very funny." },
        { en: "The train was supposed to arrive at 9, but it was late." },
        { en: "You’re not supposed to park here." },
        { en: "What are we supposed to do now?" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete the sentences." },
      items: [
        { prompt: "It is said that the castle ___ haunted.", blanks: [["is"]] },
        { prompt: "The castle is said ___ haunted.", blanks: [["to be"]] },
        { prompt: "The thief is believed ___ escaped through the window.", blanks: [["to have"]] },
        { prompt: "It ___ expected that the economy will grow.", blanks: [["is"]] },
        { prompt: "He is thought ___ (be) about 90 years old.", blanks: [["to be"]] },
        { prompt: "The meeting ___ supposed to start at ten, but it started late.", blanks: [["was"]] },
        { prompt: "You’re not ___ to smoke in here.", blanks: [["supposed"]] },
        { prompt: "The new restaurant is supposed ___ (be) excellent.", blanks: [["to be"]] },
        { prompt: "The company is reported ___ (make) a loss last year.", blanks: [["to have made"]] },
        { prompt: "It is known ___ she was born in Ireland.", blanks: [["that"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "The president is expected ___ a speech tomorrow.", options: ["give", "to give", "giving", "to have given"], answer: 1 },
        { prompt: "It ___ that the fire was started deliberately.", options: ["says", "is believed", "believes", "is believed to"], answer: 1 },
        { prompt: "She is said ___ in China for many years.", options: ["to live there", "to have lived", "living", "lived"], answer: 1 },
        { prompt: "You ___ use your phone during the exam.", options: ["are supposed to not", "are not supposed to", "not supposed", "supposed not"], answer: 1 },
        { prompt: "I was supposed ___ Kate yesterday, but I forgot.", options: ["calling", "to call", "to have call", "call"], answer: 1 },
        { prompt: "The suspects are thought ___ the country.", options: ["to leave yesterday", "to have left", "have left", "leaving"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "It says that he is a genius.", answers: ["It is said that he is a genius."] },
        { prompt: "He is said be very generous.", answers: ["He is said to be very generous."] },
        { prompt: "They are believed to escaped last night.", answers: ["They are believed to have escaped last night."] },
        { prompt: "You are supposed not to eat in the library.", answers: ["You aren’t supposed to eat in the library.", "You are not supposed to eat in the library."] },
        { prompt: "She supposed to be here at 8.", answers: ["She is supposed to be here at 8.", "She’s supposed to be here at 8.", "She was supposed to be here at 8."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite beginning with the subject given." },
      items: [
        { prompt: "It is said that the hotel is very expensive. — The hotel…", answers: ["The hotel is said to be very expensive."] },
        { prompt: "It is believed that the robbers stole a car. — The robbers…", answers: ["The robbers are believed to have stolen a car."] },
        { prompt: "It is expected that the minister will resign. — The minister…", answers: ["The minister is expected to resign."] },
        { prompt: "It is reported that two people were hurt. — Two people…", answers: ["Two people are reported to have been hurt."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["The house", "is", "said", "to", "be", "haunted."] },
        { words: ["You’re", "not", "supposed", "to", "park here."] },
        { words: ["He", "is", "believed", "to", "have", "left the country."] },
        { words: ["It", "is", "expected", "that", "prices", "will rise."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["This restaurant is supposed to", "be the best in town."],
        ["The bus was supposed to", "arrive ten minutes ago."],
        ["The painting is believed to", "be worth millions."],
        ["The fire is thought to", "have started in the kitchen."],
        ["You aren’t supposed to", "walk on the grass."],
      ],
    },
  ],
})
