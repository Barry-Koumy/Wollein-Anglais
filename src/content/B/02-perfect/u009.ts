import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 9,
  title: "Present perfect continuous: I have been doing",
  summary: { en: "Use the present perfect continuous (have/has been + -ing) for activities that started in the past and are still going on or have just stopped." },
  lesson: [
    {
      title: "Form",
      en: "The present perfect continuous is have/has been + verb-ing.",
      table: [
        ["Positive", "Negative", "Question"],
        ["I/you/we/they have been waiting", "I haven’t been waiting", "Have you been waiting?"],
        ["he/she/it has been waiting", "she hasn’t been waiting", "Has it been raining?"],
      ],
      examples: [
        { en: "I’ve been waiting for you since 9 o’clock." },
        { en: "It has been raining all day." },
      ],
    },
    {
      title: "Recently stopped activity with a result now",
      en: "We use it for an activity that has been happening recently and has just stopped, often with a visible result now.",
      examples: [
        { en: "“Why are your hands dirty?” “I’ve been fixing my bike.”" },
        { en: "You’re out of breath. Have you been running?" },
        { en: "Her eyes are red. She’s been crying." },
      ],
    },
    {
      title: "Activity continuing up to now",
      en: "We also use it with how long, for and since for an activity that started in the past and is still continuing.",
      examples: [
        { en: "How long have you been learning English?" },
        { en: "They’ve been living here for ten years." },
        { en: "I’ve been feeling tired lately." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the present perfect continuous of the verb in brackets." },
      items: [
        { prompt: "I ___ (look) for my keys for half an hour.", blanks: [["have been looking", "’ve been looking", "'ve been looking"]] },
        { prompt: "It ___ (snow) since this morning.", blanks: [["has been snowing", "’s been snowing"]] },
        { prompt: "How long ___ you ___ (wait)?", blanks: [["have"], ["been waiting"]] },
        { prompt: "She ___ (study) very hard recently.", blanks: [["has been studying", "’s been studying"]] },
        { prompt: "Why are you so tired? What ___ you ___ (do)?", blanks: [["have"], ["been doing"]] },
        { prompt: "We ___ (not / sleep) well lately.", blanks: [["haven’t been sleeping", "have not been sleeping", "haven't been sleeping"]] },
        { prompt: "They ___ (talk) on the phone for two hours!", blanks: [["have been talking", "’ve been talking"]] },
        { prompt: "The kitchen smells of onions. ___ you ___ (cook)?", blanks: [["Have"], ["been cooking"]] },
        { prompt: "He ___ (work) here since March.", blanks: [["has been working", "’s been working"]] },
        { prompt: "My back hurts. I ___ (garden) all morning.", blanks: [["have been gardening", "’ve been gardening", "'ve been gardening"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "You look hot. ___ running?", options: ["Did you", "Have you been", "Are you", "Have you"], answer: 1 },
        { prompt: "How long ___ here?", options: ["are you living", "have you been living", "do you live", "you have lived"], answer: 1 },
        { prompt: "It ___ all week. The ground is very wet.", options: ["rains", "’s been raining", "is raining", "rained"], answer: 1 },
        { prompt: "I ___ about you lately.", options: ["’ve been thinking", "think", "thought", "’m thinking"], answer: 0 },
        { prompt: "She ___ for that company since 2019.", options: ["works", "has been working", "is working", "worked"], answer: 1 },
        { prompt: "Why is the grass wet? ___ raining?", options: ["Was it", "Has it been", "Is it", "Did it"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I am waiting here since two o’clock.", answers: ["I have been waiting here since two o’clock.", "I’ve been waiting here since two o’clock."] },
        { prompt: "How long have you been study Spanish?", answers: ["How long have you been studying Spanish?"] },
        { prompt: "She has being working too hard.", answers: ["She has been working too hard.", "She’s been working too hard."] },
        { prompt: "They have been live in this town for years.", answers: ["They have been living in this town for years.", "They’ve been living in this town for years."] },
        { prompt: "Have you been wait long?", answers: ["Have you been waiting long?"] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Write a sentence with the present perfect continuous to explain the situation." },
      items: [
        { prompt: "Her eyes are red. (she / cry)", answers: ["She has been crying.", "She’s been crying."] },
        { prompt: "The road is wet. (it / rain)", answers: ["It has been raining.", "It’s been raining."] },
        { prompt: "You are covered in paint. (you / paint / the house)", answers: ["You have been painting the house.", "You’ve been painting the house."] },
        { prompt: "He is out of breath. (he / run)", answers: ["He has been running.", "He’s been running."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["How", "long", "have", "you", "been", "waiting?"] },
        { words: ["I’ve", "been", "trying", "to call you", "all day."] },
        { words: ["We", "have", "been", "walking", "for hours."] },
        { words: ["What", "have", "you", "been", "doing", "lately?"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the situations with the explanations." },
      pairs: [
        ["Your hands are black.", "I’ve been repairing the car."],
        ["The floor is wet.", "I’ve been washing it."],
        ["I’m exhausted.", "I’ve been working since six."],
        ["She knows a lot about birds.", "She’s been studying them for years."],
        ["The children are dirty.", "They’ve been playing in the mud."],
      ],
    },
  ],
})
