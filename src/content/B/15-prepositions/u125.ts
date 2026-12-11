import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 125,
  title: "In, at, on for position (3)",
  summary: { en: "Use in / at / on with buildings, towns and addresses: at the cinema, in the cinema, in London, at an event." },
  lesson: [
    {
      title: "At or in a building?",
      en: "We usually use at when we say where an event happens or where something is as a meeting point (at the cinema, at the theatre, at the restaurant). We use in when we mean inside the building.",
      table: [
        ["at (event / place in general)", "in (inside the building)"],
        ["We were at the cinema last night.", "It was cold in the cinema."],
        ["I’ll meet you at the hotel.", "There’s a swimming pool in the hotel."],
        ["She works at the hospital.", "She’s in hospital. (as a patient)"],
      ],
      examples: [
        { en: "We say at somebody’s house: I was at Sarah’s house / at Sarah’s." },
      ],
    },
    {
      title: "Towns and addresses",
      en: "We use in for towns, cities and countries. We use at for a stop on a journey. We use on for a street (British English) and at for a full address with a number.",
      examples: [
        { en: "She lives in Manchester." },
        { en: "Does this train stop at York?" },
        { en: "They live on Park Road." },
        { en: "They live at 21 Park Road." },
        { en: "Arrive in a city/country; arrive at a building or event: We arrived in Paris. / We arrived at the hotel." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with in, at or on." },
      items: [
        { prompt: "They live ___ Berlin.", blanks: [["in"]] },
        { prompt: "We arrived ___ the airport at 5 a.m.", blanks: [["at"]] },
        { prompt: "I stayed ___ my aunt’s house last night.", blanks: [["at"]] },
        { prompt: "Our office is ___ 15 King Street.", blanks: [["at"]] },
        { prompt: "They live ___ King Street.", blanks: [["on", "in"]] },
        { prompt: "We arrived ___ Japan on Monday.", blanks: [["in"]] },
        { prompt: "The train doesn’t stop ___ Oxford.", blanks: [["at"]] },
        { prompt: "I was ___ the theatre last night.", blanks: [["at"]] },
        { prompt: "It was very hot ___ the theatre.", blanks: [["in"]] },
        { prompt: "She’s studying ___ Oxford University.", blanks: [["at"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "We arrived ___ Madrid at midnight.", options: ["at", "in", "to", "on"], answer: 1 },
        { prompt: "When did you arrive ___ the hotel?", options: ["in", "at", "to", "on"], answer: 1 },
        { prompt: "I met him ___ a friend’s house.", options: ["in", "at", "on", "to"], answer: 1 },
        { prompt: "The plane stopped ___ Dubai.", options: ["in a", "at", "on", "to"], answer: 1 },
        { prompt: "She lives ___ 8 Green Lane.", options: ["in", "at", "on", "to"], answer: 1 },
        { prompt: "There are 200 rooms ___ the hotel.", options: ["at", "in", "on", "to"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "We arrived to London last night.", answers: ["We arrived in London last night."] },
        { prompt: "I was in Tom’s last night.", answers: ["I was at Tom’s last night."] },
        { prompt: "She lives in 12 High Street.", answers: ["She lives at 12 High Street."] },
        { prompt: "We arrived in the station late.", answers: ["We arrived at the station late."] },
        { prompt: "They live at Spain.", answers: ["They live in Spain."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the word in brackets." },
      items: [
        { prompt: "We got to Rome on Friday. (arrived)", answers: ["We arrived in Rome on Friday."] },
        { prompt: "We got to the museum at ten. (arrived)", answers: ["We arrived at the museum at ten."] },
        { prompt: "Her home address is 5 Elm Road. (lives at)", answers: ["She lives at 5 Elm Road."] },
        { prompt: "I spent the evening at my parents’ home. (at my parents’)", answers: ["I spent the evening at my parents’."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["We", "arrived", "in", "Lisbon", "on Monday."] },
        { words: ["She’s", "at", "a", "friend’s", "house."] },
        { words: ["They", "live", "on", "a", "busy street."] },
        { words: ["Does", "the", "bus", "stop", "at the airport?"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["We had dinner", "at a lovely restaurant."],
        ["The music was very loud", "in the restaurant."],
        ["They arrived", "in Australia last week."],
        ["I’ll see you", "at the station."],
        ["He grew up", "in a small village."],
      ],
    },
  ],
})
