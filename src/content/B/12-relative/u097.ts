import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 97,
  title: "-ing and -ed clauses: the woman talking, the boy injured",
  summary: { en: "Use -ing clauses (the woman talking to Tom) and -ed clauses (the boy injured in the accident) to give information about a noun." },
  lesson: [
    {
      title: "-ing clauses",
      en: "An -ing clause can follow a noun to say what someone or something is doing or does. It replaces who/which + active verb.",
      examples: [
        { en: "The woman talking to Tom is my aunt. (= who is talking)" },
        { en: "Passengers travelling to Rome should go to gate 5. (= who are travelling)" },
        { en: "I live in a street leading to the station. (= which leads)" },
      ],
    },
    {
      title: "-ed clauses (past participle)",
      en: "A past participle clause has a passive meaning. It replaces who/which + passive verb.",
      table: [
        ["Full relative clause", "Participle clause"],
        ["The boy who was injured in the accident…", "The boy injured in the accident…"],
        ["Most of the goods which are made here…", "Most of the goods made here…"],
        ["The car that was stolen last night…", "The car stolen last night…"],
      ],
      examples: [
        { en: "The paintings shown in this room are by Monet." },
        { en: "We often use left after there is / there are: There’s some cake left." },
        { en: "Irregular verbs use their past participle: the money stolen, a book written in 1850." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the -ing or past participle form of the verb in brackets." },
      items: [
        { prompt: "The girl ___ (sit) by the window is my sister.", blanks: [["sitting"]] },
        { prompt: "The car ___ (park) outside is mine.", blanks: [["parked"]] },
        { prompt: "Anyone ___ (want) a ticket should queue here.", blanks: [["wanting"]] },
        { prompt: "The man ___ (arrest) yesterday has been released.", blanks: [["arrested"]] },
        { prompt: "There are three biscuits ___ (leave).", blanks: [["left"]] },
        { prompt: "I got a letter ___ (invite) me to an interview.", blanks: [["inviting"]] },
        { prompt: "The bridge ___ (build) in 1900 is still in use.", blanks: [["built"]] },
        { prompt: "Who is the man ___ (wear) a red jacket?", blanks: [["wearing"]] },
        { prompt: "Most of the people ___ (invite) to the party came.", blanks: [["invited"]] },
        { prompt: "The road ___ (join) the two villages is very narrow.", blanks: [["joining"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "The children ___ in the garden are my nephews.", options: ["played", "playing", "play", "plays"], answer: 1 },
        { prompt: "The book ___ by her father became a bestseller.", options: ["writing", "written", "wrote", "writes"], answer: 1 },
        { prompt: "Is there any coffee ___?", options: ["leaving", "left", "leave", "to left"], answer: 1 },
        { prompt: "Most of the clothes ___ here are made in Asia.", options: ["selling", "sold", "sell", "sells"], answer: 1 },
        { prompt: "A man ___ a big dog walked past.", options: ["carried", "carrying", "carry", "to carry"], answer: 1 },
        { prompt: "The people ___ in the crash were taken to hospital.", options: ["injuring", "injured", "injure", "injures"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "The woman worked in the shop is very friendly.", answers: ["The woman working in the shop is very friendly.", "The woman who works in the shop is very friendly."] },
        { prompt: "The money stealing from the bank was never found.", answers: ["The money stolen from the bank was never found."] },
        { prompt: "The man drove the bus was very careful.", answers: ["The man driving the bus was very careful."] },
        { prompt: "There is no milk leaving.", answers: ["There is no milk left."] },
        { prompt: "The letters writing by Napoleon are in a museum.", answers: ["The letters written by Napoleon are in a museum."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using an -ing or -ed clause." },
      items: [
        { prompt: "The man who is standing at the door is my boss.", answers: ["The man standing at the door is my boss."] },
        { prompt: "The bike that was found in the river belonged to Tom.", answers: ["The bike found in the river belonged to Tom."] },
        { prompt: "People who live in cities often feel stressed.", answers: ["People living in cities often feel stressed."] },
        { prompt: "The cake that was made by my grandmother was delicious.", answers: ["The cake made by my grandmother was delicious."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["The", "man", "sitting", "next to me", "snored."] },
        { words: ["The", "photos", "taken", "on holiday", "are great."] },
        { words: ["Is", "there", "any", "soup", "left?"] },
        { words: ["Anyone", "needing", "help", "should call this number."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The woman talking to the manager", "is a famous actress."],
        ["The cars made in this factory", "are sold worldwide."],
        ["The man injured in the accident", "is now in hospital."],
        ["Students wishing to apply", "should fill in this form."],
        ["The trees damaged by the storm", "will be removed."],
      ],
    },
  ],
})
