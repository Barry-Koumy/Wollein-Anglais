import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 58,
  title: "Participle clauses with adverbial meaning (1)",
  summary: { en: "Use participle clauses with an adverbial meaning (time, reason, result, condition): Walking home, I met Tom. / Not knowing what to do, she called me." },
  lesson: [
    {
      title: "-ing clauses as adverbials",
      en: "An -ing (present participle) clause can replace an adverbial clause of time, reason or result. The subject of the participle clause must normally be the same as the subject of the main clause.",
      table: [
        ["Full clause", "Participle clause"],
        ["While I was walking home, I met Tom.", "Walking home, I met Tom."],
        ["Because she didn’t know what to do, she called me.", "Not knowing what to do, she called me."],
        ["He fell, and broke his arm.", "He fell, breaking his arm. (result)"],
      ],
      examples: [
        { en: "Conjunctions can be kept for clarity: After finishing work, she went home. / While waiting, I read a book." },
        { en: "Being + adjective/noun gives a reason: Being a doctor, she knew what to do." },
      ],
    },
    {
      title: "Avoiding dangling participles",
      en: "If the subject of the participle is not the same as the main subject, the sentence is wrong or unintentionally funny.",
      examples: [
        { en: "Wrong: Walking down the street, a car hit me. (The car wasn’t walking.)" },
        { en: "Right: Walking down the street, I was hit by a car." },
        { en: "Some fixed expressions are exceptions: Generally speaking, considering…, judging by…, assuming…: Judging by his accent, he’s Scottish." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the -ing form of the verb in brackets (add not if needed)." },
      items: [
        { prompt: "___ (feel) tired, I went to bed early.", blanks: [["Feeling"]] },
        { prompt: "___ (not / have) a car, we took the bus.", blanks: [["Not having"]] },
        { prompt: "She ran out of the room, ___ (slam) the door behind her.", blanks: [["slamming"]] },
        { prompt: "___ (look) out of the window, I saw a strange light.", blanks: [["Looking"]] },
        { prompt: "After ___ (finish) the report, he went home.", blanks: [["finishing"]] },
        { prompt: "___ (be) a vegetarian, she didn’t eat the steak.", blanks: [["Being"]] },
        { prompt: "While ___ (wait) for the bus, I read the newspaper.", blanks: [["waiting"]] },
        { prompt: "___ (know) the area well, he offered to guide us.", blanks: [["Knowing"]] },
        { prompt: "___ (judge) by the clouds, it will rain soon.", blanks: [["Judging"]] },
        { prompt: "He fell off his bike, ___ (break) his wrist.", blanks: [["breaking"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct sentence." },
      items: [
        { prompt: "Which sentence is correct?", options: ["Walking to school, it started to rain on me.", "Walking to school, I got caught in the rain.", "Walking to school, the rain started.", "Walking to school, rain fell on me."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["Not wanting to be late, a taxi was taken.", "Not wanting to be late, we took a taxi.", "Not wanting to be late, the taxi came.", "We not wanting to be late took a taxi."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["Being cold, the heating was turned on.", "Being cold, I turned on the heating.", "Being cold, it turned on the heating.", "Cold being, I turned on the heating."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["Opening the door, a cat ran in.", "Opening the door, I saw a cat run in.", "Opening the door, the cat ran in.", "Opened the door, a cat ran in."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["Having no money, the trip was cancelled.", "Having no money, we cancelled the trip.", "Having no money, it was cancelled.", "No having money, we cancelled the trip."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["Before leave, check the windows.", "Before leaving, check the windows.", "Before to leave, check the windows.", "Before left, check the windows."], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Driving home, a deer jumped in front of my car.", answers: ["Driving home, I saw a deer jump in front of my car.", "While I was driving home, a deer jumped in front of my car."] },
        { prompt: "Not know the answer, she stayed silent.", answers: ["Not knowing the answer, she stayed silent."] },
        { prompt: "After finish dinner, we watched a film.", answers: ["After finishing dinner, we watched a film."] },
        { prompt: "Knowing not what to say, he left.", answers: ["Not knowing what to say, he left."] },
        { prompt: "Being sunny, we went to the beach.", answers: ["It being sunny, we went to the beach.", "As it was sunny, we went to the beach."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using a participle clause." },
      items: [
        { prompt: "As I didn’t want to wake anyone, I crept upstairs.", answers: ["Not wanting to wake anyone, I crept upstairs."] },
        { prompt: "While she was cooking, she cut her finger.", answers: ["While cooking, she cut her finger.", "Cooking, she cut her finger."] },
        { prompt: "Because he is a lawyer, he understands contracts.", answers: ["Being a lawyer, he understands contracts."] },
        { prompt: "The storm hit the coast and destroyed many houses.", answers: ["The storm hit the coast, destroying many houses."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Not", "knowing", "the way,", "we", "got lost."] },
        { words: ["Hearing", "the", "news,", "she", "burst into tears."] },
        { words: ["After", "finishing", "work,", "he", "went running."] },
        { words: ["She", "left,", "closing", "the door", "quietly."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Feeling hungry,", "I made myself a sandwich."],
        ["Not having a key,", "he had to wait outside."],
        ["Judging by her smile,", "she must have passed."],
        ["The earthquake struck at night,", "killing hundreds of people."],
        ["While travelling in Asia,", "she learned to cook Thai food."],
      ],
    },
  ],
})
