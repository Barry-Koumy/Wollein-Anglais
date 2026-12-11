import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 68,
  title: "-ing clauses: he hurt his knee playing football",
  summary: { en: "Use -ing clauses to describe actions happening at the same time, one after another, or to give a reason." },
  lesson: [
    {
      title: "Actions at the same time or one after another",
      en: "An -ing clause can describe two things the same person does at the same time, or an action that happens during a longer action. Having done shows a completed action before another.",
      examples: [
        { en: "She walked out of the room smiling." },
        { en: "He hurt his knee playing football. (while he was playing)" },
        { en: "Be careful when crossing the road." },
        { en: "Having finished her work, she went home." },
        { en: "Taking a key from her pocket, she opened the door. (one after the other)" },
      ],
    },
    {
      title: "-ing clauses for reasons",
      en: "An -ing clause can explain why something happens, like because or as. Not comes before the -ing form.",
      table: [
        ["Full clause", "-ing clause"],
        ["Because I felt tired, I went to bed early.", "Feeling tired, I went to bed early."],
        ["As she didn’t know anyone, she felt lonely.", "Not knowing anyone, she felt lonely."],
        ["Because he had seen the film before, he didn’t want to go.", "Having seen the film before, he didn’t want to go."],
      ],
      examples: [
        { en: "The subject of the -ing clause and the main clause must be the same." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the -ing form (or having + past participle) of the verb in brackets." },
      items: [
        { prompt: "She cut her finger ___ (prepare) dinner.", blanks: [["preparing"]] },
        { prompt: "___ (feel) hungry, I made myself a sandwich.", blanks: [["Feeling"]] },
        { prompt: "___ (not / know) what to do, he called his father.", blanks: [["Not knowing"]] },
        { prompt: "___ (finish) the book, she lent it to me.", blanks: [["Having finished", "Finishing"]] },
        { prompt: "He ran out of the house ___ (shout) for help.", blanks: [["shouting"]] },
        { prompt: "Be careful when ___ (use) a sharp knife.", blanks: [["using"]] },
        { prompt: "___ (be) a nurse, she knew what to do.", blanks: [["Being"]] },
        { prompt: "I fell asleep ___ (watch) a film.", blanks: [["watching"]] },
        { prompt: "___ (spend) all his money, he had to walk home.", blanks: [["Having spent"]] },
        { prompt: "She stood at the window ___ (wait) for the postman.", blanks: [["waiting"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "___ the door, she went into the house.", options: ["Opened", "Opening", "To open", "Opens"], answer: 1 },
        { prompt: "___ what to say, I stayed silent.", options: ["Not knew", "Not knowing", "Knowing not", "Didn’t know"], answer: 1 },
        { prompt: "He broke his arm ___ off a ladder.", options: ["fell", "falling", "to fall", "fallen"], answer: 1 },
        { prompt: "___ the report, he sent it to his boss.", options: ["To have written", "Having written", "Wrote", "Have written"], answer: 1 },
        { prompt: "She left the room ___ the door behind her.", options: ["slammed", "slamming", "to slam", "slams"], answer: 1 },
        { prompt: "___ very tired, we went straight to bed.", options: ["Been", "Being", "Be", "To be"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Not feel well, she stayed at home.", answers: ["Not feeling well, she stayed at home."] },
        { prompt: "He hurt his back lift the box.", answers: ["He hurt his back lifting the box."] },
        { prompt: "Having eat lunch, we went for a walk.", answers: ["Having eaten lunch, we went for a walk."] },
        { prompt: "Be careful when you crossing the road.", answers: ["Be careful when you cross the road.", "Be careful when crossing the road."] },
        { prompt: "Knowing not the answer, he guessed.", answers: ["Not knowing the answer, he guessed."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using an -ing clause." },
      items: [
        { prompt: "Because I was tired, I went home early.", answers: ["Being tired, I went home early.", "Feeling tired, I went home early."] },
        { prompt: "She was reading a book and she fell asleep.", answers: ["She fell asleep reading a book."] },
        { prompt: "After he had locked the door, he left.", answers: ["Having locked the door, he left."] },
        { prompt: "As he didn’t have any money, he couldn’t buy a ticket.", answers: ["Not having any money, he couldn’t buy a ticket."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She", "hurt", "her ankle", "running", "for the bus."] },
        { words: ["Having", "finished", "dinner,", "we", "watched TV."] },
        { words: ["Not", "wanting", "to wake", "anyone,", "he", "whispered."] },
        { words: ["He", "walked", "away", "laughing."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Feeling cold,", "she put on a jumper."],
        ["He injured himself", "playing rugby."],
        ["Having missed the bus,", "I took a taxi."],
        ["Not wanting to be late,", "we left early."],
        ["She sat by the fire", "reading a novel."],
      ],
    },
  ],
})
