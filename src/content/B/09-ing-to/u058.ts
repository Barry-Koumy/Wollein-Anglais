import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 58,
  title: "Verb + -ing or to (3): like, love, would like",
  summary: { en: "Use -ing or to-infinitive after like, love, hate, prefer, and to-infinitive after would like / would love / would prefer." },
  lesson: [
    {
      title: "Like, love, hate, can’t stand",
      en: "After like, love, hate, prefer we can use -ing or to with little difference in meaning. -ing is more common for enjoying an activity in general. To is common for choices and habits (I like to… = I think it’s a good idea). After enjoy, mind and can’t stand we use only -ing.",
      examples: [
        { en: "I love swimming / I love to swim in the sea." },
        { en: "I like to pay my bills on time. (I think it’s right to do this.)" },
        { en: "I can’t stand waiting. (not can’t stand to wait)" },
        { en: "She doesn’t mind working at weekends." },
      ],
    },
    {
      title: "Would like, would love, would prefer, would hate",
      en: "After would like / would love / would prefer / would hate we use the to-infinitive (for a particular situation). Would like to have done = something we didn’t do but are sorry about.",
      table: [
        ["General", "Particular situation"],
        ["Do you like dancing?", "Would you like to dance?"],
        ["I love travelling.", "I’d love to travel to Japan next year."],
      ],
      examples: [
        { en: "I’d like to have seen that film. (I didn’t see it.)" },
        { en: "Would you prefer to eat now or later?" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the -ing form or the to-infinitive (sometimes both are possible)." },
      items: [
        { prompt: "I enjoy ___ (dance).", blanks: [["dancing"]] },
        { prompt: "Would you like ___ (come) with us?", blanks: [["to come"]] },
        { prompt: "I can’t stand ___ (get) up early.", blanks: [["getting"]] },
        { prompt: "I’d love ___ (visit) Canada one day.", blanks: [["to visit"]] },
        { prompt: "She doesn’t mind ___ (do) the cooking.", blanks: [["doing"]] },
        { prompt: "Do you like ___ (watch) horror films?", blanks: [["watching", "to watch"]] },
        { prompt: "I’d prefer ___ (stay) at home tonight.", blanks: [["to stay"]] },
        { prompt: "He hates ___ (lose) at cards.", blanks: [["losing", "to lose"]] },
        { prompt: "I would like ___ (see) the concert, but the tickets sold out.", blanks: [["to have seen", "to see"]] },
        { prompt: "I like ___ (go) to the dentist twice a year. It’s sensible.", blanks: [["to go", "going"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "Would you like ___ something to eat?", options: ["having", "to have", "have", "had"], answer: 1 },
        { prompt: "I really enjoy ___ new people.", options: ["to meet", "meeting", "meet", "met"], answer: 1 },
        { prompt: "She can’t stand ___ in traffic.", options: ["to sit for", "sitting", "sit", "sat"], answer: 1 },
        { prompt: "I’d love ___ you again.", options: ["seeing", "to see", "see", "saw"], answer: 1 },
        { prompt: "Do you mind ___ the door?", options: ["to close", "closing", "close", "closed"], answer: 1 },
        { prompt: "I would prefer ___ by train.", options: ["travelling to", "to travel", "travel", "travelled"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I would like going to the party.", answers: ["I would like to go to the party.", "I’d like to go to the party."] },
        { prompt: "She enjoys to read in bed.", answers: ["She enjoys reading in bed."] },
        { prompt: "I can’t stand to listen to that music.", answers: ["I can’t stand listening to that music."] },
        { prompt: "Would you love come to dinner?", answers: ["Would you like to come to dinner?", "Would you love to come to dinner?"] },
        { prompt: "Do you mind to wait here?", answers: ["Do you mind waiting here?"] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Make an invitation or a preference with would." },
      items: [
        { prompt: "Do you want to dance? (Would you like…)", answers: ["Would you like to dance?"] },
        { prompt: "I want to go home now. (I’d prefer…)", answers: ["I’d prefer to go home now.", "I would prefer to go home now."] },
        { prompt: "I really want to visit Peru. (I’d love…)", answers: ["I’d love to visit Peru.", "I would love to visit Peru."] },
        { prompt: "I didn’t meet your parents and I’m sorry. (I’d like…)", answers: ["I’d like to have met your parents.", "I would like to have met your parents."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Would", "you", "like", "to", "join us?"] },
        { words: ["I", "don’t", "mind", "waiting."] },
        { words: ["I’d", "love", "to", "see", "your new flat."] },
        { words: ["She", "hates", "being", "late."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the questions and answers." },
      pairs: [
        ["Would you like a drink?", "Yes, please. Some water."],
        ["Do you like cooking?", "Yes, I love it."],
        ["Would you like to come with us?", "I’d love to, thanks."],
        ["Do you mind waiting?", "No, not at all."],
        ["Would you prefer tea or coffee?", "Tea, please."],
      ],
    },
  ],
})
