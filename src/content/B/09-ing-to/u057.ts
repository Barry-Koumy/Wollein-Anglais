import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 57,
  title: "Verb + -ing or to (2): try, need, help",
  summary: { en: "Understand the difference between try + -ing and try + to, need + -ing and need + to, and help + (to) do / can’t help doing." },
  lesson: [
    {
      title: "Try",
      en: "Try to do = make an effort to do something difficult. Try doing = do something as an experiment to see if it works.",
      table: [
        ["try to do", "try doing"],
        ["I tried to move the piano, but it was too heavy.", "“The room is hot.” “Try opening the window.”"],
        ["Please try to be quiet.", "If you can’t sleep, try drinking warm milk."],
      ],
      examples: [
      ],
    },
    {
      title: "Need",
      en: "Need to do = it is necessary for someone to do it. Need + -ing (= need to be done) means something requires an action; it has a passive meaning.",
      examples: [
        { en: "I need to buy a new phone." },
        { en: "The car needs washing. (= The car needs to be washed.)" },
        { en: "Your hair needs cutting." },
      ],
    },
    {
      title: "Help and can’t help",
      en: "Help can be followed by the infinitive with or without to. Can’t help doing = can’t stop yourself doing something.",
      examples: [
        { en: "Can you help me (to) find my keys?" },
        { en: "I couldn’t help laughing when he fell over." },
        { en: "She’s so nice. You can’t help liking her." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the -ing form or the to-infinitive." },
      items: [
        { prompt: "I tried ___ (open) the jar, but the lid was stuck.", blanks: [["to open"]] },
        { prompt: "If your computer is slow, try ___ (restart) it.", blanks: [["restarting"]] },
        { prompt: "The grass is very long. It needs ___ (cut).", blanks: [["cutting", "to be cut"]] },
        { prompt: "I need ___ (finish) this essay by Friday.", blanks: [["to finish"]] },
        { prompt: "I couldn’t help ___ (smile) when I saw the photo.", blanks: [["smiling"]] },
        { prompt: "Can you help me ___ (choose) a present?", blanks: [["choose", "to choose"]] },
        { prompt: "These shoes need ___ (clean).", blanks: [["cleaning", "to be cleaned"]] },
        { prompt: "Try ___ (not / worry) too much.", blanks: [["not to worry"]] },
        { prompt: "“I can’t find the station.” “Try ___ (ask) that police officer.”", blanks: [["asking"]] },
        { prompt: "She can’t help ___ (feel) nervous before exams.", blanks: [["feeling"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I tried ___ him, but his phone was off.", options: ["calling to", "to call", "call", "called"], answer: 1 },
        { prompt: "“My headache won’t go.” “Try ___ some water.”", options: ["to drink fast", "drinking", "drink", "drank"], answer: 1 },
        { prompt: "The windows need ___.", options: ["to clean", "cleaning", "clean", "cleaned"], answer: 1 },
        { prompt: "I couldn’t help ___ their conversation.", options: ["to overhear", "overhearing", "overhear", "overheard"], answer: 1 },
        { prompt: "Do you need ___ a break?", options: ["taking", "to take", "take", "took"], answer: 1 },
        { prompt: "She helped me ___ the problem.", options: ["solving", "solve", "solved", "to solving"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "The room needs to clean.", answers: ["The room needs cleaning.", "The room needs to be cleaned."] },
        { prompt: "I couldn’t help to laugh.", answers: ["I couldn’t help laughing."] },
        { prompt: "I need finishing this today.", answers: ["I need to finish this today."] },
        { prompt: "Try to put some salt on it — maybe it will taste better. (experiment)", answers: ["Try putting some salt on it — maybe it will taste better."] },
        { prompt: "She tried hard passing the exam.", answers: ["She tried hard to pass the exam."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using need + -ing." },
      items: [
        { prompt: "The car must be repaired.", answers: ["The car needs repairing.", "The car needs to be repaired."] },
        { prompt: "Your shirt must be ironed.", answers: ["Your shirt needs ironing.", "Your shirt needs to be ironed."] },
        { prompt: "The plants must be watered.", answers: ["The plants need watering.", "The plants need to be watered."] },
        { prompt: "This room must be painted.", answers: ["This room needs painting.", "This room needs to be painted."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "tried", "to", "stay", "awake."] },
        { words: ["The fridge", "needs", "cleaning."] },
        { words: ["I", "can’t", "help", "thinking", "about it."] },
        { words: ["Try", "turning", "it", "off and on again."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the problems with the suggestions." },
      pairs: [
        ["I can’t sleep.", "Try reading before bed."],
        ["My phone keeps freezing.", "Try restarting it."],
        ["The soup is bland.", "Try adding some pepper."],
        ["I can’t reach the shelf.", "Try standing on a chair."],
        ["I keep forgetting words.", "Try writing them down."],
      ],
    },
  ],
})
