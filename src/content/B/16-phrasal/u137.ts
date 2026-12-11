import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 137,
  title: "Phrasal verbs: how they work",
  summary: { en: "Understand how phrasal verbs work: verb + adverb (in, out, up, off…), and where to put the object." },
  lesson: [
    {
      title: "What is a phrasal verb?",
      en: "A phrasal verb is a verb + a small word like in, out, on, off, up, down, away, back, over, about, round, through. Sometimes the meaning is easy to guess (come in, go out); sometimes it is idiomatic (give up = stop, find out = discover).",
      table: [
        ["Literal meaning", "Idiomatic meaning"],
        ["sit down / stand up", "give up (= stop trying)"],
        ["go out / come back", "find out (= discover)"],
        ["get on (a bus)", "get on (= have a good relationship)"],
      ],
      examples: [
        { en: "Please come in and sit down." },
        { en: "The plane took off at 8. (left the ground)" },
        { en: "I’ve given up sugar. (stopped eating it)" },
      ],
    },
    {
      title: "Position of the object",
      en: "With a noun object, the adverb can go before or after the noun. With a pronoun (it, them, me, him…), the pronoun must go between the verb and the adverb.",
      table: [
        ["Noun object", "Pronoun object"],
        ["Turn off the light. / Turn the light off.", "Turn it off. (not turn off it)"],
        ["Pick up your shoes. / Pick your shoes up.", "Pick them up."],
        ["Fill in the form. / Fill the form in.", "Fill it in."],
      ],
      examples: [
        { en: "Some phrasal verbs have a preposition too: I’m looking forward to the trip. / We ran out of milk." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the correct word: in, out, up, down, off, on, back, away." },
      items: [
        { prompt: "Please sit ___. The doctor will see you soon.", blanks: [["down"]] },
        { prompt: "The plane took ___ on time.", blanks: [["off"]] },
        { prompt: "Don’t give ___! You can do it.", blanks: [["up"]] },
        { prompt: "I need to find ___ what time the train leaves.", blanks: [["out"]] },
        { prompt: "Come ___! The door’s open.", blanks: [["in"]] },
        { prompt: "He went ___ to get some milk.", blanks: [["out"]] },
        { prompt: "When are you coming ___ from your holiday?", blanks: [["back"]] },
        { prompt: "Put your coat ___. It’s cold outside.", blanks: [["on"]] },
        { prompt: "Throw that old newspaper ___.", blanks: [["away"]] },
        { prompt: "Please stand ___ when the judge enters.", blanks: [["up"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "This is my new jacket. I’d like to try ___.", options: ["on it", "it on", "it in", "in it"], answer: 1 },
        { prompt: "Your toys are on the floor. Pick ___.", options: ["up them", "them up", "them off", "off them"], answer: 1 },
        { prompt: "I haven’t got my keys. I can’t get ___.", options: ["on", "in", "off", "down"], answer: 1 },
        { prompt: "The light is on. Please turn ___.", options: ["off it", "it off", "it down", "down it"], answer: 1 },
        { prompt: "We’ve run ___ coffee. Can you buy some?", options: ["out", "out of", "off", "away of"], answer: 1 },
        { prompt: "I wrote down the number, but I threw ___.", options: ["away it", "it away", "it off", "off it"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Can you turn off it, please?", answers: ["Can you turn it off, please?"] },
        { prompt: "I filled in it and sent it back.", answers: ["I filled it in and sent it back."] },
        { prompt: "Put on them — they’re your new shoes.", answers: ["Put them on — they’re your new shoes."] },
        { prompt: "Please wake up me at seven.", answers: ["Please wake me up at seven."] },
        { prompt: "I gave up it last year.", answers: ["I gave it up last year."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Replace the noun with a pronoun (it / them / him / her)." },
      items: [
        { prompt: "Turn off the TV.", answers: ["Turn it off."] },
        { prompt: "Take off your shoes.", answers: ["Take them off."] },
        { prompt: "Pick up the children at four.", answers: ["Pick them up at four."] },
        { prompt: "Write down this address.", answers: ["Write it down."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Please", "sit", "down", "and relax."] },
        { words: ["Can", "you", "turn", "it", "down?"] },
        { words: ["The", "plane", "took", "off", "late."] },
        { words: ["I", "looked", "it", "up", "online."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the phrasal verbs with their meanings." },
      pairs: [
        ["give up", "stop trying"],
        ["find out", "discover information"],
        ["take off (a plane)", "leave the ground"],
        ["look forward to", "be excited about a future event"],
        ["run out of", "have none left"],
      ],
    },
  ],
})
