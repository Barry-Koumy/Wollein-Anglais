import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 126,
  title: "To, at, in and into",
  summary: { en: "Use to for movement towards a place, at/in for position, and into for movement from outside to inside." },
  lesson: [
    {
      title: "To, at and in",
      en: "We go / come / travel / fly / walk to a place or event. We are / stay / work / study at or in a place. We don’t say go to home (go home).",
      table: [
        ["Movement (to)", "Position (at / in)"],
        ["I’m going to the bank.", "I’m at the bank."],
        ["She went to Italy.", "She’s in Italy."],
        ["We walked to the park.", "We sat in the park."],
      ],
      examples: [
        { en: "Go home / come home / get home (no to)." },
        { en: "Get to = arrive at: What time did you get to the office?" },
        { en: "Been to = visited: I’ve been to Japan twice." },
      ],
    },
    {
      title: "Into and out of",
      en: "Into = movement from outside to inside. Out of = movement from inside to outside. With some verbs (put, go, get) we can also use in.",
      examples: [
        { en: "She walked into the room." },
        { en: "He got into the car. / He got out of the car." },
        { en: "Put the money in/into your wallet." },
        { en: "Get on / off a bus, train, plane." },
        { en: "Into can also mean “hit”: The car crashed into a tree." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with to, at, in, into or – (no preposition: type – or 0)." },
      items: [
        { prompt: "I’m going ___ the supermarket.", blanks: [["to"]] },
        { prompt: "She’s ___ the supermarket now.", blanks: [["at", "in"]] },
        { prompt: "What time did you get ___ home?", blanks: [["–", "-", "0", "x"]] },
        { prompt: "He jumped ___ the swimming pool.", blanks: [["into", "in"]] },
        { prompt: "Have you ever been ___ Mexico?", blanks: [["to"]] },
        { prompt: "We arrived ___ the cinema too late.", blanks: [["at"]] },
        { prompt: "She walked ___ the office and sat down.", blanks: [["into"]] },
        { prompt: "I went ___ bed early last night.", blanks: [["to"]] },
        { prompt: "Put the eggs ___ the fridge.", blanks: [["in", "into"]] },
        { prompt: "The bus crashed ___ a wall.", blanks: [["into"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I’m going ___ home now.", options: ["to", "–", "at", "into"], answer: 1 },
        { prompt: "We drove ___ Scotland for our holiday.", options: ["at", "to", "in", "into"], answer: 1 },
        { prompt: "She jumped ___ the water.", options: ["at", "into", "to", "on"], answer: 1 },
        { prompt: "He’s been ___ China many times.", options: ["in", "to", "at", "into"], answer: 1 },
        { prompt: "Get ___ the car, quick!", options: ["on", "into", "to", "at"], answer: 1 },
        { prompt: "I’ll see you ___ the restaurant.", options: ["to", "at", "into", "–"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I go to home at five.", answers: ["I go home at five."] },
        { prompt: "She went at the doctor’s yesterday.", answers: ["She went to the doctor’s yesterday."] },
        { prompt: "He came in to the kitchen.", answers: ["He came into the kitchen."] },
        { prompt: "I have been in London twice. (visited)", answers: ["I have been to London twice."] },
        { prompt: "We arrived to the hotel late.", answers: ["We arrived at the hotel late."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using into or out of." },
      items: [
        { prompt: "He opened the door and went in the house.", answers: ["He went into the house."] },
        { prompt: "She left the room. (She walked…)", answers: ["She walked out of the room."] },
        { prompt: "He climbed in the taxi. (He got…)", answers: ["He got into the taxi."] },
        { prompt: "The bird flew from inside the cage. (The bird flew…)", answers: ["The bird flew out of the cage."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She", "walked", "into", "the", "room."] },
        { words: ["I’ve", "never", "been", "to", "Africa."] },
        { words: ["We", "got", "home", "very", "late."] },
        { words: ["He", "fell", "into", "the river."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I went", "to the dentist yesterday."],
        ["She’s", "at the dentist right now."],
        ["He got", "out of the car."],
        ["The thief broke", "into the house."],
        ["We flew", "to Paris for the weekend."],
      ],
    },
  ],
})
