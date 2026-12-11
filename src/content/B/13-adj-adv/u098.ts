import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 98,
  title: "Adjectives ending in -ing and -ed",
  summary: { en: "Use adjectives ending in -ed for how people feel and -ing for the thing or person that causes the feeling." },
  lesson: [
    {
      title: "-ed and -ing adjectives",
      en: "Many adjectives come in pairs: bored / boring, interested / interesting, tired / tiring. The -ed adjective describes how somebody feels. The -ing adjective describes the person, thing or situation that causes the feeling.",
      table: [
        ["-ed (how you feel)", "-ing (what causes it)"],
        ["I’m bored.", "The film is boring."],
        ["She was surprised.", "The news was surprising."],
        ["We were exhausted.", "The journey was exhausting."],
      ],
      examples: [
        { en: "I’m interested in history. History is interesting." },
        { en: "He’s so boring! (He makes other people bored.)" },
        { en: "He’s bored. (He feels bored.)" },
      ],
    },
    {
      title: "Common pairs",
      en: "Other common pairs: amazed/amazing, annoyed/annoying, confused/confusing, disappointed/disappointing, embarrassed/embarrassing, excited/exciting, frightened/frightening, shocked/shocking, worried/worrying, relaxed/relaxing, satisfied/satisfying.",
      examples: [
        { en: "It was an embarrassing moment. I felt really embarrassed." },
        { en: "The instructions were confusing, so I was confused." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the -ed or -ing form of the word in brackets." },
      items: [
        { prompt: "The lesson was really ___ (bore). I nearly fell asleep.", blanks: [["boring"]] },
        { prompt: "I’m ___ (interest) in learning Japanese.", blanks: [["interested"]] },
        { prompt: "It was a ___ (tire) day. I need to sleep.", blanks: [["tiring"]] },
        { prompt: "We were ___ (amaze) by the view.", blanks: [["amazed"]] },
        { prompt: "The results were very ___ (disappoint).", blanks: [["disappointing"]] },
        { prompt: "She felt ___ (embarrass) when she fell over.", blanks: [["embarrassed"]] },
        { prompt: "Horror films are ___ (frighten).", blanks: [["frightening"]] },
        { prompt: "I’m ___ (excite) about the trip.", blanks: [["excited"]] },
        { prompt: "The news about the factory is ___ (worry).", blanks: [["worrying"]] },
        { prompt: "He was ___ (confuse) by all the questions.", blanks: [["confused"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I was very ___ when I heard the news.", options: ["shocking", "shocked", "shock", "shocks"], answer: 1 },
        { prompt: "That was a really ___ book.", options: ["interested", "interesting", "interest", "interests"], answer: 1 },
        { prompt: "Are you ___? You can sit down.", options: ["tiring", "tired", "tire", "tires"], answer: 1 },
        { prompt: "The film was so ___ that I left early.", options: ["bored", "boring", "bore", "boredom"], answer: 1 },
        { prompt: "Yoga is very ___.", options: ["relaxed", "relaxing", "relax", "relaxes"], answer: 1 },
        { prompt: "I’m ___ with my exam results.", options: ["satisfying", "satisfied", "satisfy", "satisfaction"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I am very boring today. There’s nothing to do.", answers: ["I am very bored today. There’s nothing to do."] },
        { prompt: "It was an excited match.", answers: ["It was an exciting match."] },
        { prompt: "I’m very interesting in art.", answers: ["I’m very interested in art.", "I am very interested in art."] },
        { prompt: "The news was very surprised.", answers: ["The news was very surprising."] },
        { prompt: "She was annoying because the bus was late.", answers: ["She was annoyed because the bus was late."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using an -ed or -ing adjective." },
      items: [
        { prompt: "The film bored me. (The film was…)", answers: ["The film was boring."] },
        { prompt: "The film bored me. (I was…)", answers: ["I was bored."] },
        { prompt: "The noise annoys me. (The noise is…)", answers: ["The noise is annoying."] },
        { prompt: "The test results surprised us. (We were…)", answers: ["We were surprised."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "was", "really", "disappointed", "with the hotel."] },
        { words: ["That", "was", "an", "amazing", "concert."] },
        { words: ["She", "felt", "embarrassed", "and", "left."] },
        { words: ["The", "journey", "was", "exhausting."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I was so frightened", "that I couldn’t move."],
        ["The lecture was so boring", "that half the students fell asleep."],
        ["We were very excited", "about our holiday."],
        ["The instructions were confusing,", "so I asked for help."],
        ["It’s a very relaxing place", "to spend a weekend."],
      ],
    },
  ],
})
