import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 138,
  title: "Phrasal verbs with in and out",
  summary: { en: "Learn phrasal verbs with in and out: come in, check in, fill in, drop in, move in/out, get out, eat out, lock out." },
  lesson: [
    {
      title: "In = into a place; out = leave a place",
      en: "In usually means entering (a room, a building, a car) and out means leaving.",
      table: [
        ["in", "out"],
        ["come in / walk in / go in", "go out / get out / walk out"],
        ["check in (at a hotel / airport)", "check out (of a hotel)"],
        ["move in (to a new home)", "move out"],
        ["drop in / call in (visit briefly)", "eat out (eat at a restaurant)"],
      ],
      examples: [
        { en: "Come in and close the door." },
        { en: "We checked in at the hotel at 3 p.m." },
        { en: "They’ve just moved into a new flat. / They moved in last month." },
        { en: "Let’s eat out tonight." },
      ],
    },
    {
      title: "Other uses",
      en: "Fill in a form = complete it. Join in = take part in an activity. Hand in = give your work to a teacher. Lock somebody out = lock a door so they can’t enter. Drop out (of school/university) = stop before finishing.",
      examples: [
        { en: "Please fill in this form." },
        { en: "Everybody joined in the singing." },
        { en: "I locked myself out — my keys are inside!" },
        { en: "Hand in your essays by Friday." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with in or out." },
      items: [
        { prompt: "Please check ___ before 11 a.m. on your last day.", blanks: [["out"]] },
        { prompt: "Could you fill ___ this form, please?", blanks: [["in"]] },
        { prompt: "I’ll drop ___ and see you on my way home.", blanks: [["in"]] },
        { prompt: "We don’t cook much — we often eat ___.", blanks: [["out"]] },
        { prompt: "The children all joined ___ the game.", blanks: [["in"]] },
        { prompt: "They’re moving ___ of their flat next week.", blanks: [["out"]] },
        { prompt: "Hand ___ your homework on Monday.", blanks: [["in"]] },
        { prompt: "I locked myself ___ and had to call a locksmith.", blanks: [["out"]] },
        { prompt: "He dropped ___ of university after one year.", blanks: [["out"]] },
        { prompt: "We arrived at the airport and checked ___.", blanks: [["in"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "Did you ___ at the hotel yet?", options: ["check out in", "check in", "check on", "check up"], answer: 1 },
        { prompt: "Our new neighbours ___ last week.", options: ["moved out in", "moved in", "moved on", "moved over"], answer: 1 },
        { prompt: "I can’t ___ — the door is locked.", options: ["get out in", "get in", "get on", "get up"], answer: 1 },
        { prompt: "She ___ of the race because she was injured.", options: ["dropped in", "dropped out", "dropped off", "dropped up"], answer: 1 },
        { prompt: "Let’s ___ tonight. I don’t want to cook.", options: ["eat in out", "eat out", "eat off", "eat up"], answer: 1 },
        { prompt: "Please ___ your name and address here.", options: ["fill on", "fill in", "fill up of", "fill at"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I need to check out at the hotel. I’ve just arrived.", answers: ["I need to check in at the hotel. I’ve just arrived."] },
        { prompt: "Please fill out in this form.", answers: ["Please fill in this form.", "Please fill out this form."] },
        { prompt: "We ate inside out at a restaurant.", answers: ["We ate out at a restaurant."] },
        { prompt: "He dropped of university.", answers: ["He dropped out of university."] },
        { prompt: "She handed out her essay to the teacher. (gave it to the teacher)", answers: ["She handed in her essay to the teacher."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using a phrasal verb with in or out." },
      items: [
        { prompt: "Please complete this form. (fill)", answers: ["Please fill in this form.", "Please fill this form in."] },
        { prompt: "We had dinner at a restaurant. (eat)", answers: ["We ate out."] },
        { prompt: "She left university before finishing. (drop)", answers: ["She dropped out of university."] },
        { prompt: "Please give your tests to me now. (hand)", answers: ["Please hand in your tests now.", "Please hand your tests in now."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["We", "moved", "in", "last", "Saturday."] },
        { words: ["I", "locked", "myself", "out", "again."] },
        { words: ["Why", "don’t", "you", "join", "in?"] },
        { words: ["Check", "out", "is", "at", "noon."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the phrasal verbs with their meanings." },
      pairs: [
        ["drop in", "visit someone briefly"],
        ["join in", "take part in an activity"],
        ["check out", "leave a hotel after paying"],
        ["move in", "start living in a new home"],
        ["hand in", "give work to a teacher"],
      ],
    },
  ],
})
