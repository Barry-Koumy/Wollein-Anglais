import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 3,
  title: "Past simple or present perfect: time and relevance",
  summary: { en: "Choose between the past simple and the present perfect according to time reference, relevance to now, and news." },
  lesson: [
    {
      title: "Finished time vs time up to now",
      en: "The past simple refers to a finished time or a specific past event. The present perfect links the past to the present: it refers to a period up to now, or to a past event with present relevance.",
      table: [
        ["Past simple (finished time)", "Present perfect (up to now)"],
        ["I saw her last week.", "I’ve seen her three times this week."],
        ["He wrote two novels in the 1990s.", "He has written ten novels so far."],
        ["Did you go to the gym this morning? (it’s now afternoon)", "Have you been to the gym this morning? (it’s still morning)"],
      ],
      examples: [
        { en: "Shakespeare wrote 39 plays. (He is dead — finished period.)" },
        { en: "Ian McEwan has written many novels. (He is alive and still writing.)" },
      ],
    },
    {
      title: "News and recent events",
      en: "We often introduce news with the present perfect, then give details in the past simple.",
      examples: [
        { en: "A major earthquake has hit the region. It struck at 6 a.m. and destroyed hundreds of homes." },
        { en: "I’ve cut my finger. I did it while I was chopping onions." },
        { en: "We use the present perfect with just, already, yet, ever, never, so far, recently, since." },
      ],
    },
    {
      title: "It’s the first time…; This is the best…",
      en: "After It’s / This is the first (second, etc.) time… and after superlatives referring to experience up to now, we use the present perfect. With It was the first time…, we use the past perfect.",
      examples: [
        { en: "It’s the first time I’ve flown business class." },
        { en: "This is the best meal I’ve had for years." },
        { en: "It was the first time she had seen snow." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the past simple or present perfect of the verb in brackets." },
      items: [
        { prompt: "I ___ (live) here since 2015.", blanks: [["’ve lived", "have lived"]] },
        { prompt: "We ___ (meet) at a conference in 2018.", blanks: [["met"]] },
        { prompt: "Picasso ___ (produce) thousands of works.", blanks: [["produced"]] },
        { prompt: "___ you ___ (finish) the report yet?", blanks: [["Have"], ["finished"]] },
        { prompt: "The Prime Minister ___ (resign). She made the announcement this morning.", blanks: [["has resigned", "’s resigned"]] },
        { prompt: "This is the first time I ___ (try) sushi.", blanks: [["’ve tried", "have tried"]] },
        { prompt: "When ___ you ___ (start) learning English?", blanks: [["did"], ["start"]] },
        { prompt: "I ___ (not / see) Paul since his wedding.", blanks: [["haven’t seen", "have not seen"]] },
        { prompt: "She ___ (break) her leg skiing last winter.", blanks: [["broke"]] },
        { prompt: "How many cups of coffee ___ you ___ (have) today?", blanks: [["have"], ["had"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the more appropriate option." },
      items: [
        { prompt: "I ___ him at the party last night.", options: ["have met", "met", "have been meeting", "had met"], answer: 1 },
        { prompt: "Look! Somebody ___ my bike.", options: ["stole", "has stolen", "was stealing", "steals"], answer: 1 },
        { prompt: "My grandfather ___ in a factory all his life. (He died last year.)", options: ["has worked", "worked", "has been working", "works"], answer: 1 },
        { prompt: "She ___ three books so far this year.", options: ["wrote", "has written", "writes", "had written"], answer: 1 },
        { prompt: "___ you ever ___ to Australia?", options: ["Did / go", "Have / been", "Were / going", "Had / gone"], answer: 1 },
        { prompt: "It’s the second time he ___ his keys this week.", options: ["lost", "has lost", "had lost", "loses"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I have visited Paris in 2019.", answers: ["I visited Paris in 2019."] },
        { prompt: "Did you ever eat snails?", answers: ["Have you ever eaten snails?"] },
        { prompt: "I know her since we were children.", answers: ["I have known her since we were children.", "I’ve known her since we were children."] },
        { prompt: "It’s the first time I see this film.", answers: ["It’s the first time I’ve seen this film.", "It’s the first time I have seen this film."] },
        { prompt: "When have you arrived?", answers: ["When did you arrive?"] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the words in brackets." },
      items: [
        { prompt: "I started working here three years ago. (for)", answers: ["I’ve worked here for three years.", "I have worked here for three years.", "I’ve been working here for three years."] },
        { prompt: "I’ve never eaten such a good pizza. (the best)", answers: ["This is the best pizza I’ve ever eaten.", "It’s the best pizza I’ve ever eaten."] },
        { prompt: "I haven’t been to the theatre for a year. (The last time)", answers: ["The last time I went to the theatre was a year ago."] },
        { prompt: "She has never driven a car before. (It’s the first time)", answers: ["It’s the first time she has driven a car.", "It’s the first time she’s driven a car."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Have", "you", "seen", "my", "glasses?"] },
        { words: ["I", "bought", "this", "coat", "last year."] },
        { words: ["It’s", "the", "first", "time", "I’ve been here."] },
        { words: ["She", "has", "just", "left", "the office."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I lost my phone", "on the train yesterday."],
        ["I’ve lost my phone,", "so I can’t call anyone."],
        ["Mozart composed", "more than 600 pieces."],
        ["She has published", "two novels so far."],
        ["A volcano has erupted in Iceland.", "It began early this morning."],
      ],
    },
  ],
})
