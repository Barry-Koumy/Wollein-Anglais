import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 69,
  title: "Participle adjectives and compound adjectives",
  summary: { en: "Form and use participle adjectives (-ing / -ed) and compound adjectives (well-known, time-consuming, left-handed)." },
  lesson: [
    {
      title: "Participle adjectives",
      en: "Present participle adjectives (-ing) describe what causes a feeling or what something does; past participle adjectives (-ed) describe a feeling or a result. Some participle adjectives have no corresponding verb use (a talented player, a skilled worker).",
      table: [
        ["-ing (active / cause)", "-ed (passive / result / feeling)"],
        ["a boring lecture", "a bored student"],
        ["a growing problem", "a grown man"],
        ["falling prices", "fallen leaves"],
        ["a frightening experience", "frightened children"],
      ],
      examples: [
        { en: "an amusing story / an amused audience" },
        { en: "a broken window / a well-paid job / a locked door" },
      ],
    },
    {
      title: "Compound adjectives",
      en: "Compound adjectives are formed with a hyphen when they come before a noun. Common patterns combine adjective/adverb/noun with a participle, or number + noun.",
      table: [
        ["Pattern", "Examples"],
        ["adverb + past participle", "well-known, badly-paid, well-dressed"],
        ["adjective + -ing", "good-looking, easy-going, long-lasting"],
        ["noun + -ing", "time-consuming, record-breaking, mouth-watering"],
        ["adjective + noun + -ed", "left-handed, blue-eyed, open-minded, kind-hearted"],
        ["self- + participle", "self-employed, self-confident"],
      ],
      examples: [
        { en: "After the noun, the hyphen is often omitted: The author is well known." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the -ing or -ed form of the verb in brackets, or a compound adjective." },
      items: [
        { prompt: "The film had a very ___ (surprise) ending.", blanks: [["surprising"]] },
        { prompt: "The ___ (exhaust) runners crossed the finish line.", blanks: [["exhausted"]] },
        { prompt: "We swept up the ___ (fall) leaves.", blanks: [["fallen"]] },
        { prompt: "She’s a well-___ (know) writer.", blanks: [["known"]] },
        { prompt: "It’s a ___ (time) -consuming job.", blanks: [["time"]] },
        { prompt: "He has blue eyes. He’s ___-eyed.", blanks: [["blue"]] },
        { prompt: "There is a ___ (grow) demand for electric cars.", blanks: [["growing"]] },
        { prompt: "She works for herself. She’s ___-employed.", blanks: [["self"]] },
        { prompt: "He writes with his left hand. He’s left-___.", blanks: [["handed"]] },
        { prompt: "The news was ___ (worry), so we called home.", blanks: [["worrying"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "It was an ___ experience. I’ll never forget it.", options: ["amazed", "amazing", "amaze", "amazement"], answer: 1 },
        { prompt: "The kitchen smelled of ___ bread.", options: ["baking", "freshly baked", "fresh baking", "freshly baking"], answer: 1 },
        { prompt: "He’s a very ___ person — nothing worries him.", options: ["easily-going", "easy-going", "easy-went", "going-easy"], answer: 1 },
        { prompt: "The museum was full of ___ tourists.", options: ["boring", "bored", "bore", "bores"], answer: 1 },
        { prompt: "We need a ___ solution to this problem.", options: ["last-longing", "long-lasting", "longly-lasting", "lasting-long"], answer: 1 },
        { prompt: "She’s a ___ doctor.", options: ["high-qualifying", "highly qualified", "highly qualifying", "high qualified"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I was very interesting in the lecture.", answers: ["I was very interested in the lecture."] },
        { prompt: "He’s a well-know actor.", answers: ["He’s a well-known actor."] },
        { prompt: "The broke window must be repaired.", answers: ["The broken window must be repaired."] },
        { prompt: "It was a record-broken performance.", answers: ["It was a record-breaking performance."] },
        { prompt: "She’s a very kind-heart woman.", answers: ["She’s a very kind-hearted woman."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using a compound adjective." },
      items: [
        { prompt: "The job pays very well. (It’s a…)", answers: ["It’s a well-paid job."] },
        { prompt: "This task takes a lot of time. (It’s a…)", answers: ["It’s a time-consuming task."] },
        { prompt: "He has a lot of confidence in himself. (He’s…)", answers: ["He’s self-confident.", "He is self-confident."] },
        { prompt: "The food makes your mouth water. (It’s…)", answers: ["It’s mouth-watering.", "It’s mouth-watering food."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She’s", "a", "well-known", "journalist."] },
        { words: ["It’s", "a", "very", "time-consuming", "process."] },
        { words: ["We", "were", "amazed", "by the view."] },
        { words: ["He", "is", "an", "open-minded", "person."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the compound adjectives with their meanings." },
      pairs: [
        ["easy-going", "relaxed and not easily upset"],
        ["open-minded", "willing to accept new ideas"],
        ["self-employed", "working for yourself"],
        ["short-sighted", "unable to see far clearly"],
        ["well-off", "rich"],
      ],
    },
  ],
})
