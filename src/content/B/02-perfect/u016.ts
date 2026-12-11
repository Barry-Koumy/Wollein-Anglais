import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 16,
  title: "Past perfect continuous: I had been doing",
  summary: { en: "Use the past perfect continuous (had been + -ing) for an activity that was going on for some time before a past moment." },
  lesson: [
    {
      title: "Form and use",
      en: "The past perfect continuous is had been + verb-ing. We use it for an activity that continued for a period up to a moment in the past, or had just stopped, often with a visible result.",
      examples: [
        { en: "Her eyes were red. She had been crying." },
        { en: "When I arrived, they had been waiting for an hour." },
        { en: "The ground was wet. It had been raining." },
      ],
    },
    {
      title: "Compare with other forms",
      en: "It is the past of the present perfect continuous. Compare it with the past continuous (in progress at a moment) and the past perfect simple (completed).",
      table: [
        ["Form", "Example"],
        ["Present perfect continuous", "I’m tired. I’ve been running."],
        ["Past perfect continuous", "I was tired. I’d been running."],
        ["Past continuous", "I was running when I fell. (in progress)"],
        ["Past perfect simple", "I had run 10 km by 8 a.m. (completed result)"],
      ],
      examples: [
        { en: "We had been playing for half an hour when it started to rain." },
        { en: "State verbs use the simple form: I had known him for years. (not had been knowing)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the past perfect continuous." },
      items: [
        { prompt: "I was out of breath because I ___ (run).", blanks: [["had been running", "’d been running", "'d been running"]] },
        { prompt: "They ___ (drive) for six hours when they finally stopped.", blanks: [["had been driving", "’d been driving"]] },
        { prompt: "Her hands were dirty because she ___ (work) in the garden.", blanks: [["had been working", "’d been working"]] },
        { prompt: "How long ___ you ___ (wait) when the bus came?", blanks: [["had"], ["been waiting"]] },
        { prompt: "We ___ (not / sleep) for long when the baby woke us.", blanks: [["hadn’t been sleeping", "had not been sleeping", "hadn't been sleeping"]] },
        { prompt: "He was tired because he ___ (study) all night.", blanks: [["had been studying", "’d been studying"]] },
        { prompt: "The road was flooded. It ___ (rain) for days.", blanks: [["had been raining"]] },
        { prompt: "She ___ (live) in Spain for ten years before she moved to Italy.", blanks: [["had been living", "’d been living"]] },
        { prompt: "I ___ (try) to call you all morning, but you didn’t answer.", blanks: [["had been trying", "’d been trying", "'d been trying"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "He was sweating because he ___ football.", options: ["was playing", "had been playing", "has been playing", "had played"], answer: 1 },
        { prompt: "When I met him, I ___ him for years.", options: ["had been knowing", "had known", "was knowing", "have known"], answer: 1 },
        { prompt: "We ___ for two hours when the car broke down.", options: ["were driving", "had been driving", "have driven", "drove"], answer: 1 },
        { prompt: "The kitchen was a mess. The kids ___.", options: ["cooked", "had been cooking", "have been cooking", "cook"], answer: 1 },
        { prompt: "I ___ TV when the phone rang.", options: ["had been watched", "was watching", "have watched", "watch"], answer: 1 },
        { prompt: "By midnight she ___ five chapters.", options: ["had been writing", "had written", "was writing", "has written"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "She was tired because she had be working all day.", answers: ["She was tired because she had been working all day.", "She was tired because she’d been working all day."] },
        { prompt: "We had been knowing each other for years.", answers: ["We had known each other for years.", "We’d known each other for years."] },
        { prompt: "His eyes were red. He has been crying.", answers: ["His eyes were red. He had been crying.", "His eyes were red. He’d been crying."] },
        { prompt: "They had been wait for hours when the train arrived.", answers: ["They had been waiting for hours when the train arrived.", "They’d been waiting for hours when the train arrived."] },
        { prompt: "I had been finish my work when he called.", answers: ["I had finished my work when he called.", "I’d finished my work when he called."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Explain the situation with the past perfect continuous." },
      items: [
        { prompt: "The grass was wet. (it / rain)", answers: ["It had been raining.", "It’d been raining."] },
        { prompt: "He was out of breath. (he / run)", answers: ["He had been running.", "He’d been running."] },
        { prompt: "She had a headache. (she / look / at a screen / all day)", answers: ["She had been looking at a screen all day.", "She’d been looking at a screen all day."] },
        { prompt: "They were very hungry. (they / walk / for hours)", answers: ["They had been walking for hours.", "They’d been walking for hours."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["We", "had", "been", "waiting", "for ages."] },
        { words: ["How", "long", "had", "you", "been", "working", "there?"] },
        { words: ["She", "had", "been", "crying", "all night."] },
        { words: ["They", "had", "been", "arguing", "before I arrived."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the situations with the explanations." },
      pairs: [
        ["The streets were white.", "It had been snowing."],
        ["He had a sunburn.", "He had been lying in the sun."],
        ["The floor was wet.", "Someone had been washing it."],
        ["She knew the city well.", "She had been living there for years."],
        ["I was very tired.", "I had been working since dawn."],
      ],
    },
  ],
})
