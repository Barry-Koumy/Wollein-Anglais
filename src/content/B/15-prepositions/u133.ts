import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 133,
  title: "Verb + preposition (2): about, for, of, after",
  summary: { en: "Use verbs with about, for, of and after: talk about, ask for, look for, apply for, take care of, look after." },
  lesson: [
    {
      title: "Verb + about",
      en: "Talk / read / know / hear / think / dream about. We don’t use about with discuss.",
      examples: [
        { en: "We talked about our plans." },
        { en: "Have you heard about the new café?" },
        { en: "We discussed the problem. (not discussed about)" },
        { en: "Do something about = take action: The government should do something about the traffic." },
      ],
    },
    {
      title: "Verb + for",
      en: "We use for after ask (for something you want), apply, wait, search, pay (for something), look (= search).",
      table: [
        ["Verb + for", "Example"],
        ["ask for", "He asked for the bill."],
        ["apply for", "She applied for a job."],
        ["wait for", "We’re waiting for the bus."],
        ["look / search for", "I’m looking for my keys."],
        ["pay for", "Who paid for the meal?"],
      ],
      examples: [
        { en: "But: ask somebody a question (no for), pay a bill (no for)." },
      ],
    },
    {
      title: "Look after / take care of",
      en: "Look after and take care of = to keep safe, to protect. Care about = think something is important. Care for = like (formal) or look after.",
      examples: [
        { en: "Can you look after the children tonight?" },
        { en: "She takes care of her elderly parents." },
        { en: "He doesn’t care about money." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with about, for, of, after or – (no preposition: type – or 0)." },
      items: [
        { prompt: "I’m looking ___ my glasses. Have you seen them?", blanks: [["for"]] },
        { prompt: "We need to discuss ___ the budget.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "She applied ___ a job at the bank.", blanks: [["for"]] },
        { prompt: "Who will look ___ the dog while we’re away?", blanks: [["after"]] },
        { prompt: "I often dream ___ travelling around the world.", blanks: [["about"]] },
        { prompt: "How much did you pay ___ that jacket?", blanks: [["for"]] },
        { prompt: "Can you take care ___ my plants?", blanks: [["of"]] },
        { prompt: "I asked the waiter ___ some water.", blanks: [["for"]] },
        { prompt: "Have you heard ___ the accident?", blanks: [["about", "of"]] },
        { prompt: "He doesn’t care ___ what other people think.", blanks: [["about"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "We waited ___ the train for an hour.", options: ["to", "for", "about", "after"], answer: 1 },
        { prompt: "She looks ___ her younger sister.", options: ["for", "after", "at", "of"], answer: 1 },
        { prompt: "Let’s discuss ___ it tomorrow.", options: ["about", "–", "on", "for"], answer: 1 },
        { prompt: "I asked ___ a discount.", options: ["to", "for", "about", "of"], answer: 1 },
        { prompt: "He takes care ___ his car very well.", options: ["about", "of", "for", "after"], answer: 1 },
        { prompt: "Who’s going to pay ___ the tickets?", options: ["–", "for", "about", "of"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "We discussed about the plan.", answers: ["We discussed the plan."] },
        { prompt: "I’m looking my wallet.", answers: ["I’m looking for my wallet."] },
        { prompt: "She asked for me a question.", answers: ["She asked me a question."] },
        { prompt: "He takes care about his grandmother.", answers: ["He takes care of his grandmother.", "He looks after his grandmother."] },
        { prompt: "I paid the coffee.", answers: ["I paid for the coffee."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the verb in brackets." },
      items: [
        { prompt: "Who will take care of the baby? (look after)", answers: ["Who will look after the baby?"] },
        { prompt: "I’m trying to find my phone. (look for)", answers: ["I’m looking for my phone."] },
        { prompt: "She sent an application for the job. (apply)", answers: ["She applied for the job."] },
        { prompt: "They had a conversation about the film. (talk)", answers: ["They talked about the film."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I’m", "waiting", "for", "a", "phone call."] },
        { words: ["She", "asked", "for", "the", "menu."] },
        { words: ["We", "talked", "about", "the", "holiday."] },
        { words: ["Can", "you", "look", "after", "my cat?"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["He’s searching", "for a new flat."],
        ["We need to do something", "about the noise."],
        ["She looks", "after her grandfather."],
        ["I applied", "for a scholarship."],
        ["They’re talking", "about the election."],
      ],
    },
  ],
})
