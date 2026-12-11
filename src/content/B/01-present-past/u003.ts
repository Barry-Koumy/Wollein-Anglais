import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 3,
  title: "Present continuous or present simple? (1)",
  summary: { en: "Choose between the present continuous (now, temporary) and the present simple (always, permanent)." },
  lesson: [
    {
      title: "Now or in general?",
      en: "Use the present continuous for something in progress now or around now. Use the present simple for things in general or things that happen repeatedly.",
      table: [
        ["Present continuous", "Present simple"],
        ["The water is boiling. Turn it off.", "Water boils at 100 °C."],
        ["Why are you laughing?", "Why do you always laugh at my jokes?"],
        ["Lisa is cooking dinner tonight.", "Lisa cooks dinner most evenings."],
      ],
      examples: [
        { en: "I’m wearing a jacket because it’s cold today." },
        { en: "I usually wear a jacket in winter." },
      ],
    },
    {
      title: "Temporary or permanent?",
      en: "The present continuous is for temporary situations; the present simple is for permanent ones. Always + present continuous means “too often” and often sounds annoyed.",
      examples: [
        { en: "I’m living with friends until I find a place of my own. (temporary)" },
        { en: "My parents live in Toronto. (permanent)" },
        { en: "You’re always interrupting me! (annoying habit)" },
        { en: "I always get up early. (normal habit)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Put the verb into the present continuous or the present simple." },
      items: [
        { prompt: "Kim ___ (work) in a café this summer, but she’s a student.", blanks: [["is working", "’s working"]] },
        { prompt: "Kim ___ (work) in a café every summer.", blanks: [["works"]] },
        { prompt: "Listen! Somebody ___ (knock) at the door.", blanks: [["is knocking", "’s knocking"]] },
        { prompt: "The River Thames ___ (flow) through London.", blanks: [["flows"]] },
        { prompt: "I ___ (not / usually / drive) to work, but my bike is broken.", blanks: [["don’t usually drive", "do not usually drive", "don't usually drive"]] },
        { prompt: "I ___ (drive) to work this week.", blanks: [["am driving", "’m driving", "'m driving"]] },
        { prompt: "What ___ you usually ___ (do) at weekends?", blanks: [["do"], ["do"]] },
        { prompt: "What ___ you ___ (do)? Stop it!", blanks: [["are"], ["doing"]] },
        { prompt: "He ___ (always / lose) his keys. It drives me crazy!", blanks: [["is always losing", "’s always losing"]] },
        { prompt: "How much ___ it ___ (cost) to send a parcel to Spain?", blanks: [["does"], ["cost"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "“Where’s Sara?” “She ___ in the garden.”", options: ["works", "’s working", "work", "worked"], answer: 1 },
        { prompt: "I ___ to bed late every night.", options: ["go", "am going", "goes", "going"], answer: 0 },
        { prompt: "Hurry! The bus ___.", options: ["leaves now", "is leaving", "leave", "leaving now is"], answer: 1 },
        { prompt: "Normally I ___ tea, but today I’m having coffee.", options: ["am drinking", "drink", "drinks", "drinking"], answer: 1 },
        { prompt: "My sister ___ for a new job at the moment.", options: ["looks", "is looking", "look", "looked"], answer: 1 },
        { prompt: "He’s so annoying — he ___ his phone during meals!", options: ["always checks", "is always checking", "always check", "check always"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I’m usually going to work by bus.", answers: ["I usually go to work by bus."] },
        { prompt: "Look! The man over there tries to open your car.", answers: ["Look! The man over there is trying to open your car."] },
        { prompt: "Water is boiling at 100 degrees.", answers: ["Water boils at 100 degrees."] },
        { prompt: "Sorry, I can’t talk. I have dinner.", answers: ["Sorry, I can’t talk. I’m having dinner.", "Sorry, I can’t talk. I am having dinner."] },
        { prompt: "They live in a hotel until their house is ready.", answers: ["They’re living in a hotel until their house is ready.", "They are living in a hotel until their house is ready."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite each sentence as an annoyed complaint using always + present continuous." },
      items: [
        { prompt: "He leaves the door open.", answers: ["He’s always leaving the door open.", "He is always leaving the door open."] },
        { prompt: "You forget my birthday.", answers: ["You’re always forgetting my birthday.", "You are always forgetting my birthday."] },
        { prompt: "They complain about the food.", answers: ["They’re always complaining about the food.", "They are always complaining about the food."] },
        { prompt: "She borrows my clothes.", answers: ["She’s always borrowing my clothes.", "She is always borrowing my clothes."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "am", "staying", "with my cousin", "this month."] },
        { words: ["My cousin", "lives", "in", "a big house", "near the sea."] },
        { words: ["What", "are", "you", "reading", "at the moment?"] },
        { words: ["How", "often", "does", "it", "rain", "here?"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match each sentence with its meaning." },
      pairs: [
        ["I’m living in Rome.", "temporary situation"],
        ["I live in Rome.", "permanent situation"],
        ["It’s raining.", "happening now"],
        ["It rains a lot in autumn.", "general fact"],
        ["You’re always shouting!", "annoying habit"],
      ],
    },
  ],
})
