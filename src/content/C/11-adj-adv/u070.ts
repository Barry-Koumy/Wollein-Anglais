import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 70,
  title: "Adjective + to-infinitive, -ing, that-clause or wh-clause",
  summary: { en: "Use adjectives followed by to-infinitive (easy to use), -ing (worth seeing), that-clauses (sure that) and wh-clauses (unclear why)." },
  lesson: [
    {
      title: "Adjective + to-infinitive",
      en: "Many adjectives can be followed by a to-infinitive. With easy, hard, difficult, impossible, nice, pleasant, the subject of the sentence is the object of the infinitive.",
      examples: [
        { en: "This phone is easy to use. (= It’s easy to use this phone.)" },
        { en: "He’s difficult to talk to." },
        { en: "I’m happy to help." },
        { en: "She was the first to arrive." },
        { en: "It’s kind of you to come. (of + person with adjectives of character: kind, nice, stupid, careless)" },
      ],
    },
    {
      title: "Adjective + -ing, that-clause or wh-clause",
      en: "Some adjectives are followed by -ing (worth, busy, no good). Adjectives of feeling and certainty can be followed by a that-clause. Some adjectives can be followed by a wh-clause, especially in negative or interrogative sentences.",
      table: [
        ["Pattern", "Example"],
        ["adjective + -ing", "The film is worth seeing. / She’s busy writing."],
        ["adjective + that-clause", "I’m sure that he’ll come. / It’s strange that she left."],
        ["adjective + wh-clause", "I’m not sure why he left. / It’s unclear what happened."],
      ],
      examples: [
        { en: "Afraid of + -ing vs afraid to + infinitive: I’m afraid of flying. (fear) / I was afraid to open the door. (too frightened to do it)" },
        { en: "Sure/certain to + infinitive = the speaker is sure: He’s sure to win. / He’s sure (that) he’ll win = he believes it." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with to + infinitive, -ing, that or a wh-word." },
      items: [
        { prompt: "This book is worth ___ (read).", blanks: [["reading"]] },
        { prompt: "The instructions were easy ___ (follow).", blanks: [["to follow"]] },
        { prompt: "I’m not sure ___ she lives.", blanks: [["where"]] },
        { prompt: "It’s amazing ___ nobody was hurt.", blanks: [["that"]] },
        { prompt: "She’s busy ___ (prepare) for the exam.", blanks: [["preparing"]] },
        { prompt: "It was careless of you ___ (leave) the door open.", blanks: [["to leave"]] },
        { prompt: "I was afraid ___ (move) in case the dog attacked.", blanks: [["to move"]] },
        { prompt: "It’s unclear ___ the accident happened.", blanks: [["how", "why", "when"]] },
        { prompt: "He’s certain ___ (pass) the test. He’s an excellent student.", blanks: [["to pass"]] },
        { prompt: "I’m delighted ___ you could come.", blanks: [["that"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "This machine is difficult ___.", options: ["to using", "to use", "using", "use it"], answer: 1 },
        { prompt: "The museum is ___ visiting.", options: ["worthy", "worth", "worth of", "worthwhile of"], answer: 1 },
        { prompt: "It was nice ___ you to call.", options: ["for", "of", "to", "with"], answer: 1 },
        { prompt: "I’m afraid ___ heights.", options: ["to", "of", "from", "for"], answer: 1 },
        { prompt: "It’s not clear ___ she resigned.", options: ["that", "why", "what", "which"], answer: 1 },
        { prompt: "She’s sure ___ the job. Everyone agrees.", options: ["getting", "to get", "of get", "get"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "This book is worth to read.", answers: ["This book is worth reading."] },
        { prompt: "The exercise is easy to do it.", answers: ["The exercise is easy to do."] },
        { prompt: "It was kind for you to help.", answers: ["It was kind of you to help."] },
        { prompt: "I’m not sure what did he mean.", answers: ["I’m not sure what he meant."] },
        { prompt: "She is busy to cook dinner.", answers: ["She is busy cooking dinner."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the adjective in brackets." },
      items: [
        { prompt: "Talking to him is difficult. (He is…)", answers: ["He is difficult to talk to.", "He’s difficult to talk to."] },
        { prompt: "You should see the exhibition. (worth)", answers: ["The exhibition is worth seeing."] },
        { prompt: "I don’t know why she left. (not sure)", answers: ["I’m not sure why she left."] },
        { prompt: "You helped me. That was kind. (It was kind…)", answers: ["It was kind of you to help me."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["The", "film", "is", "worth", "seeing."] },
        { words: ["It’s", "easy", "to", "get", "lost here."] },
        { words: ["I’m", "not", "sure", "where", "he is."] },
        { words: ["It", "was", "silly", "of", "me to forget."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["This software is easy", "to install."],
        ["That restaurant is worth", "trying."],
        ["I’m glad", "that you enjoyed the party."],
        ["It’s unclear", "who will win the election."],
        ["She was the last", "to leave the office."],
      ],
    },
  ],
})
