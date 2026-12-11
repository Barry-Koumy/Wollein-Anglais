import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 59,
  title: "Participle clauses with adverbial meaning (2): perfect and passive forms",
  summary: { en: "Use perfect participle clauses (having done), passive participle clauses (built in 1900, having been told) and participles with their own subject." },
  lesson: [
    {
      title: "Perfect participle: having + past participle",
      en: "Having + past participle shows that one action was completed before another. It emphasises sequence or gives a reason based on a previous action.",
      examples: [
        { en: "Having finished her homework, she went out. (= after she had finished)" },
        { en: "Having lived in Spain for years, he speaks fluent Spanish." },
        { en: "Not having seen the film, I couldn’t comment." },
        { en: "When the order is obvious, the simple -ing form is often enough: Opening the letter, she started to read." },
      ],
    },
    {
      title: "Passive participle clauses",
      en: "A past participle (-ed) clause has a passive meaning. Having been + past participle is the perfect passive form.",
      table: [
        ["Full clause", "Participle clause"],
        ["Because it was written in a hurry, the letter had mistakes.", "Written in a hurry, the letter had mistakes."],
        ["If it is stored correctly, the wine will last for years.", "Stored correctly, the wine will last for years."],
        ["After he had been warned twice, he was fired.", "Having been warned twice, he was fired."],
      ],
      examples: [
      ],
    },
    {
      title: "Participle with its own subject",
      en: "In formal or literary English, a participle clause can have its own subject (an absolute clause). With often introduces this structure in informal style.",
      examples: [
        { en: "The weather being fine, we went for a walk." },
        { en: "All things considered, it was a successful trip." },
        { en: "With prices rising, many families are struggling." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with having + past participle, a past participle, or having been + past participle." },
      items: [
        { prompt: "___ (finish) the report, she sent it to her boss.", blanks: [["Having finished"]] },
        { prompt: "___ (build) in 1650, the church is the oldest in town.", blanks: [["Built"]] },
        { prompt: "___ (warn) about the danger, we decided not to go.", blanks: [["Having been warned"]] },
        { prompt: "___ (not / receive) a reply, I phoned again.", blanks: [["Not having received"]] },
        { prompt: "___ (store) in a cool place, this cheese keeps for weeks.", blanks: [["Stored"]] },
        { prompt: "___ (lose) all his money, he had to borrow from friends.", blanks: [["Having lost"]] },
        { prompt: "___ (invite) to the party, I felt I had to go.", blanks: [["Having been invited", "Invited"]] },
        { prompt: "___ (write) by a teenager, the novel became a bestseller.", blanks: [["Written"]] },
        { prompt: "The work ___ (do), we went home.", blanks: [["done", "having been done"]] },
        { prompt: "___ (spend) ten years abroad, she found it hard to settle back home.", blanks: [["Having spent"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "___ the film before, I knew the ending.", options: ["Seeing", "Having seen", "Seen", "Having been seen"], answer: 1 },
        { prompt: "___ by the news, she sat down.", options: ["Shocking", "Shocked", "Having shocked", "Shock"], answer: 1 },
        { prompt: "___ twice, the man was finally arrested.", options: ["Having warned", "Having been warned", "Warning", "Being warning"], answer: 1 },
        { prompt: "___ in the 19th century, the bridge needs repairs.", options: ["Building", "Built", "Having built", "Being built"], answer: 1 },
        { prompt: "___ my keys, I couldn’t get in.", options: ["Lost", "Having lost", "Having been lost", "Losing been"], answer: 1 },
        { prompt: "With prices ___, people are buying less.", options: ["rise", "rising", "risen", "to rise"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Having finish the exam, he left the room.", answers: ["Having finished the exam, he left the room."] },
        { prompt: "Writing in 1850, the book is still popular.", answers: ["Written in 1850, the book is still popular."] },
        { prompt: "Having told about the delay, we waited patiently. (we received the information)", answers: ["Having been told about the delay, we waited patiently."] },
        { prompt: "Not having see the email, I missed the meeting.", answers: ["Not having seen the email, I missed the meeting."] },
        { prompt: "Having been lived abroad, she speaks three languages.", answers: ["Having lived abroad, she speaks three languages."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using a participle clause." },
      items: [
        { prompt: "After he had cleaned the house, he relaxed.", answers: ["Having cleaned the house, he relaxed."] },
        { prompt: "The painting was damaged in the fire, so it was sent for restoration.", answers: ["Damaged in the fire, the painting was sent for restoration."] },
        { prompt: "After she had been promoted, she moved to London.", answers: ["Having been promoted, she moved to London."] },
        { prompt: "Because I hadn’t read the book, I didn’t understand the film.", answers: ["Not having read the book, I didn’t understand the film."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Having", "eaten,", "we", "went", "for a walk."] },
        { words: ["Built", "in", "1900,", "the house", "is very old."] },
        { words: ["Having", "been", "told", "the truth,", "she cried."] },
        { words: ["With", "the", "children", "asleep,", "we relaxed."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Having lived in Paris for years,", "she knew the city well."],
        ["Made from recycled plastic,", "the bags are very strong."],
        ["Having been rejected three times,", "he finally got the job."],
        ["All things considered,", "the trip was a success."],
        ["With the deadline approaching,", "everyone worked late."],
      ],
    },
  ],
})
