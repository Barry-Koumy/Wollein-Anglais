import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 34,
  title: "Verb + wh-clause",
  summary: { en: "Use verbs followed by wh-clauses (explain how, wonder what, decide whether) and by wh-word + to-infinitive." },
  lesson: [
    {
      title: "Verb + wh-clause",
      en: "Many verbs can be followed by a clause beginning with who, what, where, when, why, how, whether or if. These clauses use statement word order.",
      examples: [
        { en: "I can’t decide what I should wear." },
        { en: "Can you explain how this machine works?" },
        { en: "I wonder whether she’ll come." },
        { en: "Nobody knows why he left." },
        { en: "Common verbs: ask, decide, discover, explain, find out, forget, know, remember, see, show, think, understand, wonder." },
      ],
    },
    {
      title: "Verb + wh-word + to-infinitive",
      en: "With some verbs, we can use wh-word + to-infinitive instead of a full clause, when the subject is the same or the meaning is general. Why is not used in this pattern.",
      table: [
        ["wh-clause", "wh-word + to-infinitive"],
        ["I don’t know what I should do.", "I don’t know what to do."],
        ["Can you show me how I can use it?", "Can you show me how to use it?"],
        ["She couldn’t decide whether she should go.", "She couldn’t decide whether to go."],
      ],
      examples: [
        { en: "Whether (not if) is used before to-infinitive: I don’t know whether to stay or leave." },
        { en: "Some verbs need an object before the wh-word: show, teach, tell, advise, remind: He showed me how to do it." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a wh-word (what, where, how, when, whether, who)." },
      items: [
        { prompt: "I don’t know ___ to cook for dinner.", blanks: [["what"]] },
        { prompt: "Can you show me ___ to turn on the computer?", blanks: [["how"]] },
        { prompt: "She couldn’t decide ___ to accept the offer or not.", blanks: [["whether"]] },
        { prompt: "I forgot ___ I had parked the car.", blanks: [["where"]] },
        { prompt: "Do you know ___ the meeting starts?", blanks: [["when", "what time"]] },
        { prompt: "Nobody knows ___ sent the letter.", blanks: [["who"]] },
        { prompt: "I wonder ___ he’s so angry.", blanks: [["why"]] },
        { prompt: "Tell me ___ to go. I don’t know the way.", blanks: [["where", "how"]] },
        { prompt: "I’m not sure ___ to invite to the party.", blanks: [["who", "whom"]] },
        { prompt: "Have you found out ___ much the tickets cost?", blanks: [["how"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I can’t decide ___ to buy the red one or the blue one.", options: ["if", "whether", "what", "that"], answer: 1 },
        { prompt: "Could you tell me ___?", options: ["where is the bank", "where the bank is", "the bank where is", "where’s is the bank"], answer: 1 },
        { prompt: "He showed ___ to use the camera.", options: ["how me", "me how", "to me how", "how to me"], answer: 1 },
        { prompt: "I don’t know ___ to do.", options: ["why", "what", "that", "whether what"], answer: 1 },
        { prompt: "We wondered ___ the plane was late.", options: ["what", "why", "how to", "whether to"], answer: 1 },
        { prompt: "Do you remember ___ we first met?", options: ["where did", "where", "that where", "where to"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I don’t know what should I do.", answers: ["I don’t know what I should do.", "I don’t know what to do."] },
        { prompt: "She asked me where was the station.", answers: ["She asked me where the station was."] },
        { prompt: "I can’t decide if to go or not.", answers: ["I can’t decide whether to go or not."] },
        { prompt: "He explained how to me to fix it.", answers: ["He explained to me how to fix it.", "He explained how to fix it."] },
        { prompt: "Do you know why to she left?", answers: ["Do you know why she left?"] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using wh-word + to-infinitive." },
      items: [
        { prompt: "I don’t know what I should say.", answers: ["I don’t know what to say."] },
        { prompt: "Can you tell me how I can get to the museum?", answers: ["Can you tell me how to get to the museum?"] },
        { prompt: "She wasn’t sure whether she should call him.", answers: ["She wasn’t sure whether to call him."] },
        { prompt: "We discussed where we should go on holiday.", answers: ["We discussed where to go on holiday."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "don’t", "know", "where", "to start."] },
        { words: ["Can", "you", "explain", "how", "it works?"] },
        { words: ["She", "wondered", "whether", "to", "tell him."] },
        { words: ["He", "showed", "me", "how", "to do it."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I’m not sure", "whether to laugh or cry."],
        ["Could you tell me", "what time the shop opens?"],
        ["My grandmother taught me", "how to knit."],
        ["Nobody knows", "why the dinosaurs died out."],
        ["We need to decide", "who to invite."],
      ],
    },
  ],
})
