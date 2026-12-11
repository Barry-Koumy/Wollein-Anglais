import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 66,
  title: "Afraid to do or afraid of doing?",
  summary: { en: "Distinguish afraid to do / afraid of doing, sorry to / sorry for, interested to / interested in, and sure to / sure of." },
  lesson: [
    {
      title: "Afraid to do and afraid of doing",
      en: "Afraid to do = you don’t want to do something because it is dangerous or the result could be bad. Afraid of doing = you are worried that something bad might happen (often accidentally).",
      examples: [
        { en: "I was afraid to go out alone at night. (So I didn’t go.)" },
        { en: "I’m afraid of falling on the ice. (It might happen.)" },
        { en: "She was afraid to tell him the truth." },
        { en: "We were afraid of missing the plane." },
      ],
    },
    {
      title: "Interested, sorry and other pairs",
      en: "Several adjectives can be followed by a to-infinitive or by a preposition + -ing, with a difference in meaning.",
      table: [
        ["to-infinitive", "preposition + -ing"],
        ["interested to hear / know / read (react to information)", "interested in learning (want to know more about)"],
        ["sorry to say / hear (sorry for the news now)", "sorry for doing (apologise for something done)"],
        ["sure / certain to (it will definitely happen)", "sure / certain of (the person feels sure)"],
      ],
      examples: [
        { en: "I was interested to hear that you are moving." },
        { en: "I’m interested in starting my own business." },
        { en: "Sorry to interrupt, but… / I’m sorry for shouting at you." },
        { en: "She’s sure to win. / She’s sure of winning. (She feels confident.)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with to + infinitive or preposition + -ing." },
      items: [
        { prompt: "I was afraid ___ (touch) the dog in case it bit me.", blanks: [["to touch"]] },
        { prompt: "She’s afraid ___ ___ (lose) her job.", blanks: [["of"], ["losing"]] },
        { prompt: "I’m interested ___ ___ (learn) more about history.", blanks: [["in"], ["learning"]] },
        { prompt: "We were interested ___ (read) your article.", blanks: [["to read"]] },
        { prompt: "I’m sorry ___ (hear) about your accident.", blanks: [["to hear"]] },
        { prompt: "I’m sorry ___ ___ (be) rude yesterday.", blanks: [["for"], ["being"]] },
        { prompt: "He’s sure ___ (call) you tonight.", blanks: [["to call"]] },
        { prompt: "He was afraid ___ (jump) into the cold water.", blanks: [["to jump"]] },
        { prompt: "I’m afraid ___ ___ (forget) my lines on stage.", blanks: [["of"], ["forgetting"]] },
        { prompt: "She’s certain ___ (pass). She’s worked so hard.", blanks: [["to pass"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I was afraid ___ him what had happened.", options: ["of telling", "to tell", "telling", "for telling"], answer: 1 },
        { prompt: "Be careful! You’re afraid ___ the vase, aren’t you?", options: ["to break", "of breaking", "breaking", "break"], answer: 1 },
        { prompt: "I’m interested ___ for that job.", options: ["to apply", "in applying", "applying", "to applying"], answer: 1 },
        { prompt: "We were sorry ___ that you’re leaving.", options: ["for hearing", "to hear", "hearing", "of hearing"], answer: 1 },
        { prompt: "I’m sorry ___ you.", options: ["for disturbing at", "to disturb", "disturbed", "of disturbing"], answer: 1 },
        { prompt: "I’m sorry ___ your birthday last week.", options: ["to forget", "for forgetting", "forget", "forgetting"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I’m interested to learn Japanese next year. (want to study it)", answers: ["I’m interested in learning Japanese next year."] },
        { prompt: "She’s afraid of to fly.", answers: ["She’s afraid of flying.", "She’s afraid to fly."] },
        { prompt: "Sorry for interrupt you.", answers: ["Sorry for interrupting you.", "Sorry to interrupt you."] },
        { prompt: "I was sorry for hear the bad news.", answers: ["I was sorry to hear the bad news."] },
        { prompt: "He’s sure of win the match.", answers: ["He’s sure to win the match.", "He’s sure of winning the match."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite with the words in brackets." },
      items: [
        { prompt: "I didn’t go into the water because I was scared. (afraid to)", answers: ["I was afraid to go into the water."] },
        { prompt: "I worry that I might get lost. (afraid of)", answers: ["I’m afraid of getting lost.", "I am afraid of getting lost."] },
        { prompt: "I apologise because I was late. (sorry for)", answers: ["I’m sorry for being late.", "I am sorry for being late."] },
        { prompt: "It will definitely rain this afternoon. (sure to)", answers: ["It’s sure to rain this afternoon.", "It is sure to rain this afternoon."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I’m", "afraid", "of", "losing", "my keys."] },
        { words: ["She", "was", "afraid", "to", "say anything."] },
        { words: ["I’m", "sorry", "for", "shouting", "at you."] },
        { words: ["We’re", "interested", "in", "buying", "a house."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I was sorry to hear", "that you’ve been ill."],
        ["I’m sorry for", "breaking your glass."],
        ["I’m interested in", "photography."],
        ["He was afraid to", "ask for help."],
        ["She’s afraid of", "spiders."],
      ],
    },
  ],
})
