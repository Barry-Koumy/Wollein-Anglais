import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 123,
  title: "In, at, on for position (1)",
  summary: { en: "Use in for places inside an area, at for points, and on for surfaces." },
  lesson: [
    {
      title: "In",
      en: "We use in when something is inside a three-dimensional space or an area with limits: a room, a building, a box, a garden, a city, a country, water.",
      examples: [
        { en: "There’s nobody in the room." },
        { en: "She’s swimming in the pool." },
        { en: "They live in a small town in Portugal." },
        { en: "We say in a line / in a row / in a queue / in a picture / in a mirror." },
      ],
    },
    {
      title: "At and on",
      en: "At is used for a point, a position: at the bus stop, at the door, at the traffic lights, at the top/bottom of. On is used for a surface: on the table, on the wall, on the floor, on the ceiling, on a page.",
      table: [
        ["in", "at", "on"],
        ["in the kitchen", "at the door", "on the wall"],
        ["in the garden", "at the bus stop", "on the floor"],
        ["in the water", "at the top of the page", "on page 12"],
      ],
      examples: [
        { en: "There’s a spider on the ceiling." },
        { en: "Turn left at the traffic lights." },
        { en: "Write your name at the top of the page." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with in, at or on." },
      items: [
        { prompt: "Who is that woman standing ___ the door?", blanks: [["at"]] },
        { prompt: "There are some nice pictures ___ the wall.", blanks: [["on"]] },
        { prompt: "There’s no milk ___ the fridge.", blanks: [["in"]] },
        { prompt: "I’ll meet you ___ the bus stop.", blanks: [["at"]] },
        { prompt: "The keys are ___ the table.", blanks: [["on"]] },
        { prompt: "The children are playing ___ the garden.", blanks: [["in"]] },
        { prompt: "Look at the photo ___ page 24.", blanks: [["on"]] },
        { prompt: "Turn right ___ the end of the road.", blanks: [["at"]] },
        { prompt: "There were lots of fish ___ the river.", blanks: [["in"]] },
        { prompt: "I saw myself ___ the mirror.", blanks: [["in"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "There’s a fly ___ the ceiling.", options: ["in", "on", "at", "into"], answer: 1 },
        { prompt: "She’s waiting ___ the traffic lights.", options: ["on", "at", "in", "to"], answer: 1 },
        { prompt: "The money is ___ my wallet.", options: ["on", "in", "at", "to"], answer: 1 },
        { prompt: "Please sign your name ___ the bottom of the form.", options: ["in", "at", "on", "by"], answer: 1 },
        { prompt: "Who is the man ___ this photo?", options: ["on", "in", "at", "of"], answer: 1 },
        { prompt: "I stood ___ a long queue.", options: ["on", "in", "at", "by"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "There’s a picture in the wall.", answers: ["There’s a picture on the wall."] },
        { prompt: "She’s waiting on the bus stop.", answers: ["She’s waiting at the bus stop."] },
        { prompt: "My phone is at my bag.", answers: ["My phone is in my bag."] },
        { prompt: "The answer is in page 10.", answers: ["The answer is on page 10."] },
        { prompt: "The cat is sleeping in the floor.", answers: ["The cat is sleeping on the floor."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Complete the second sentence so it means the same." },
      items: [
        { prompt: "The lamp hangs from the ceiling. (The lamp is…)", answers: ["The lamp is on the ceiling."] },
        { prompt: "The car is inside the garage. (The car is…)", answers: ["The car is in the garage."] },
        { prompt: "Tom is standing by the entrance. (Tom is…)", answers: ["Tom is at the entrance.", "Tom is at the door."] },
        { prompt: "Her name is written at the top of the list. (Her name is…)", answers: ["Her name is at the top of the list."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["The", "cups", "are", "in", "the cupboard."] },
        { words: ["There’s", "a", "clock", "on", "the wall."] },
        { words: ["Wait", "for", "me", "at", "the corner."] },
        { words: ["They", "were", "swimming", "in", "the sea."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["There’s a mark", "on your shirt."],
        ["He was standing", "at the window."],
        ["The children were playing", "in the park."],
        ["Your glasses are", "on your head!"],
        ["We stood", "in a long queue."],
      ],
    },
  ],
})
