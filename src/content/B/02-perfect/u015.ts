import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 15,
  title: "Past perfect: I had done",
  summary: { en: "Use the past perfect (had + past participle) for something that happened before another past event." },
  lesson: [
    {
      title: "Form",
      en: "The past perfect is had + past participle for all persons: I had (I’d) finished, she hadn’t left, had you seen…?",
      examples: [
        { en: "When I got to the station, the train had left." },
        { en: "I didn’t recognise him. He had changed a lot." },
        { en: "Had you met Sarah before the party?" },
      ],
    },
    {
      title: "Use: the earlier past",
      en: "When we are already talking about the past, we use the past perfect to go back to an earlier time.",
      table: [
        ["Past simple only (one after the other)", "Past perfect (earlier)"],
        ["When we arrived, the film started. (We arrived, then it started.)", "When we arrived, the film had started. (It started before we arrived.)"],
        ["Ken left when I came in.", "Ken had left when I came in."],
      ],
      examples: [
        { en: "The house was very quiet. Everybody had gone to bed." },
        { en: "I wasn’t hungry because I’d just eaten." },
      ],
    },
    {
      title: "The past perfect with experience",
      en: "The past perfect also expresses experience up to a past time: it is the past of the present perfect.",
      examples: [
        { en: "It was the first time I had flown in a plane." },
        { en: "She had never seen the sea before she was twenty." },
        { en: "Present perfect: I’ve never seen a whale. → Past perfect: I had never seen a whale until that day." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the past perfect of the verb in brackets." },
      items: [
        { prompt: "When I got home, my brother ___ (already / eat) all the pizza.", blanks: [["had already eaten", "’d already eaten"]] },
        { prompt: "I couldn’t get in because I ___ (lose) my key.", blanks: [["had lost", "’d lost", "'d lost"]] },
        { prompt: "She was nervous because she ___ (never / speak) in public before.", blanks: [["had never spoken", "’d never spoken"]] },
        { prompt: "We ___ (not / book) a table, so we couldn’t get in.", blanks: [["hadn’t booked", "had not booked", "hadn't booked"]] },
        { prompt: "___ you ___ (finish) your work when the manager arrived?", blanks: [["Had"], ["finished"]] },
        { prompt: "By the time the police arrived, the thieves ___ (escape).", blanks: [["had escaped", "’d escaped"]] },
        { prompt: "It was the first time I ___ (drive) a car abroad.", blanks: [["had driven", "’d driven", "'d driven"]] },
        { prompt: "The concert ___ (start) when we got there, so we missed the first song.", blanks: [["had started"]] },
        { prompt: "He told me he ___ (not / receive) my email.", blanks: [["hadn’t received", "had not received", "hadn't received"]] },
        { prompt: "I recognised her at once. I ___ (meet) her before.", blanks: [["had met", "’d met", "'d met"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "When I arrived at the party, Anna ___ home. She left at ten.", options: ["went", "had gone", "has gone", "goes"], answer: 1 },
        { prompt: "I ___ the book before, so I knew the ending.", options: ["read", "had read", "have read", "was reading"], answer: 1 },
        { prompt: "She was sad because her cat ___.", options: ["died", "had died", "has died", "was dying"], answer: 1 },
        { prompt: "The shops ___ by the time we got to town.", options: ["closed", "had closed", "have closed", "close"], answer: 1 },
        { prompt: "When I saw him, I ___ to him.", options: ["had waved", "waved", "have waved", "was waved"], answer: 1 },
        { prompt: "He ___ in a restaurant before he became a teacher.", options: ["has worked", "had worked", "works", "was work"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "When we got to the cinema, the film already started.", answers: ["When we got to the cinema, the film had already started."] },
        { prompt: "I had went to bed before you called.", answers: ["I had gone to bed before you called.", "I’d gone to bed before you called."] },
        { prompt: "She didn’t want to see the film because she has seen it before.", answers: ["She didn’t want to see the film because she had seen it before.", "She didn’t want to see the film because she’d seen it before."] },
        { prompt: "They hadn’t never been to Spain before.", answers: ["They had never been to Spain before.", "They’d never been to Spain before."] },
        { prompt: "I was tired because I have worked all day.", answers: ["I was tired because I had worked all day.", "I was tired because I’d worked all day."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Join the two sentences with when and the past perfect." },
      items: [
        { prompt: "The film started. Then we arrived.", answers: ["When we arrived, the film had started."] },
        { prompt: "The guests left. Then I got there.", answers: ["When I got there, the guests had left."] },
        { prompt: "The rain stopped. Then we went out.", answers: ["When we went out, the rain had stopped."] },
        { prompt: "She finished her homework. Then her parents came home.", answers: ["When her parents came home, she had finished her homework."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "had", "never", "seen", "snow", "before."] },
        { words: ["By the time", "we", "arrived,", "the shop", "had", "closed."] },
        { words: ["Had", "you", "met", "him", "before?"] },
        { words: ["She", "realised", "she", "had", "forgotten", "her passport."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The streets were wet", "because it had rained in the night."],
        ["He couldn’t pay", "because he had left his wallet at home."],
        ["I didn’t know anyone", "because I hadn’t been there before."],
        ["She felt sick", "because she had eaten too much."],
        ["We were late", "because we had missed the bus."],
      ],
    },
  ],
})
