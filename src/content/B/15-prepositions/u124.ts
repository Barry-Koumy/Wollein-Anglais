import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 124,
  title: "In, at, on for position (2)",
  summary: { en: "Use in, at and on with places such as in bed, at home, on a bus, at the station, and in/on with transport." },
  lesson: [
    {
      title: "Common expressions with in",
      en: "Many everyday places and situations use in. Learn them as fixed expressions.",
      examples: [
        { en: "in bed / in hospital / in prison" },
        { en: "in the sky / in the world / in the country(side)" },
        { en: "in a newspaper / in a book / in a letter" },
        { en: "in the front / back of a car" },
        { en: "in a car / in a taxi" },
      ],
    },
    {
      title: "Common expressions with at and on",
      en: "We use at for places where an activity happens, and on for most public transport and for floors and sides.",
      table: [
        ["at", "on"],
        ["at home / at work / at school / at university", "on a bus / on a train / on a plane / on a ship"],
        ["at the station / at the airport", "on a bike / on a horse / on foot"],
        ["at a party / at a concert / at a conference", "on the left / on the right"],
        ["at the top / at the bottom", "on the ground floor / on the first floor"],
      ],
      examples: [
        { en: "I’m at home this evening." },
        { en: "He works on the second floor." },
        { en: "We sat at the back of the room. / in the back row." },
        { en: "Cars and taxis: in. Buses, trains, planes, bikes: on." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with in, at or on." },
      items: [
        { prompt: "My sister is ___ hospital with a broken leg.", blanks: [["in"]] },
        { prompt: "I’ll be ___ work until six.", blanks: [["at"]] },
        { prompt: "We met ___ a party last year.", blanks: [["at"]] },
        { prompt: "She lives ___ the third floor.", blanks: [["on"]] },
        { prompt: "Did you see the article ___ the newspaper?", blanks: [["in"]] },
        { prompt: "I went to school ___ foot.", blanks: [["on"]] },
        { prompt: "Let’s get ___ the bus.", blanks: [["on"]] },
        { prompt: "He’s still ___ bed.", blanks: [["in"]] },
        { prompt: "I’ll pick you up ___ the airport.", blanks: [["at"]] },
        { prompt: "They sat ___ the back of the taxi.", blanks: [["in"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I was ___ a train when you called.", options: ["in", "on", "at", "by"], answer: 1 },
        { prompt: "There was nobody ___ home.", options: ["in", "at", "on", "to"], answer: 1 },
        { prompt: "She got ___ the car and drove away.", options: ["on", "in", "at", "into the on"], answer: 1 },
        { prompt: "The office is ___ the left.", options: ["in", "on", "at", "by"], answer: 1 },
        { prompt: "He spent two years ___ prison.", options: ["at", "in", "on", "into"], answer: 1 },
        { prompt: "We stayed ___ the station for an hour.", options: ["on", "at", "in a", "by"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I left my umbrella in the bus.", answers: ["I left my umbrella on the bus."] },
        { prompt: "She is at bed with flu.", answers: ["She is in bed with flu."] },
        { prompt: "We met on a concert.", answers: ["We met at a concert."] },
        { prompt: "They live at the fourth floor.", answers: ["They live on the fourth floor."] },
        { prompt: "He is on hospital.", answers: ["He is in hospital."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using in, at or on." },
      items: [
        { prompt: "She is a student at a university. (She is…)", answers: ["She is at university."] },
        { prompt: "He travels to work by bus. (He goes to work…)", answers: ["He goes to work on the bus.", "He goes to work on a bus."] },
        { prompt: "We walked there. (We went…)", answers: ["We went on foot."] },
        { prompt: "The bathroom is the first door to the right. (The bathroom is…)", answers: ["The bathroom is on the right."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "read", "it", "in", "a magazine."] },
        { words: ["She", "works", "on", "the top floor."] },
        { words: ["There", "were", "lots", "of", "people", "at the concert."] },
        { words: ["He", "fell", "asleep", "on", "the train."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["She’s been ill", "in bed all week."],
        ["I’ll meet you", "at the station."],
        ["Our flat is", "on the ground floor."],
        ["We came here", "on foot."],
        ["I read about it", "in the paper."],
      ],
    },
  ],
})
