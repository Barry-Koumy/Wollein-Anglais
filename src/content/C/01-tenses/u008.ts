import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 8,
  title: "Present and past time: review",
  summary: { en: "Review and contrast present and past tenses in context, including the choice of tense in longer texts." },
  lesson: [
    {
      title: "Choosing the right tense",
      en: "In real texts, we move between tenses according to time and the speaker’s point of view. Ask: is the time finished or connected to now? Is the focus on an activity or a result? Is something background or a main event?",
      table: [
        ["Question", "Tense"],
        ["Is it a general fact or habit?", "present simple"],
        ["Is it happening now / temporary?", "present continuous"],
        ["Is it past with a link to now?", "present perfect (simple/continuous)"],
        ["Is it a finished past event?", "past simple"],
        ["Was it in progress at a past time?", "past continuous"],
        ["Did it happen before another past event?", "past perfect (simple/continuous)"],
      ],
      examples: [
      ],
    },
    {
      title: "Typical text patterns",
      en: "News stories often begin with the present perfect and continue in the past simple. Personal stories usually use the past simple for events and the past continuous for background. Biographies of living people mix past simple and present perfect.",
      examples: [
        { en: "Police have arrested a man after a robbery in the city centre. The man was seen running from the bank at 3 p.m." },
        { en: "She was born in Glasgow in 1985. She has lived in London since 2010 and has published four books." },
        { en: "I was walking home when I realised I had left my bag at the office." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the correct tense of the verb in brackets." },
      items: [
        { prompt: "Scientists ___ (discover) a new species of frog. It was found in the Amazon last month.", blanks: [["have discovered", "’ve discovered"]] },
        { prompt: "She ___ (grow up) in Mexico, but she has lived in Canada for twenty years.", blanks: [["grew up"]] },
        { prompt: "Every morning he ___ (go) jogging before work.", blanks: [["goes"]] },
        { prompt: "This week I ___ (stay) with my cousin while my flat is being painted.", blanks: [["’m staying", "am staying"]] },
        { prompt: "When I got to the office, I realised I ___ (forget) my laptop.", blanks: [["had forgotten", "’d forgotten"]] },
        { prompt: "I ___ (try) to get through to you all day. Is your phone off?", blanks: [["’ve been trying", "have been trying"]] },
        { prompt: "At 7 o’clock yesterday morning, I ___ (sleep).", blanks: [["was sleeping"]] },
        { prompt: "He ___ (write) twelve books, and he’s working on the thirteenth.", blanks: [["has written", "’s written"]] },
        { prompt: "We ___ (drive) for an hour when we realised we were lost.", blanks: [["had been driving", "’d been driving"]] },
        { prompt: "Look! The sun ___ (come) out.", blanks: [["is coming", "’s coming"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the more appropriate option." },
      items: [
        { prompt: "The company ___ its profits every year since 2015.", options: ["increased", "has increased", "increases", "had increased"], answer: 1 },
        { prompt: "I ___ him for the first time in 2012.", options: ["have met", "met", "had met", "was meeting"], answer: 1 },
        { prompt: "Water ___ at 0°C.", options: ["is freezing", "freezes", "has frozen", "froze"], answer: 1 },
        { prompt: "She ___ very hard recently. She looks tired.", options: ["has worked", "has been working", "worked", "works"], answer: 1 },
        { prompt: "When we arrived, the party ___ already.", options: ["has finished", "had finished", "finished", "was finishing"], answer: 1 },
        { prompt: "I ___ to work by bus this month because my car is in the garage.", options: ["go", "’m going", "went", "had gone"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I live in this town since 2015.", answers: ["I have lived in this town since 2015.", "I’ve lived in this town since 2015.", "I’ve been living in this town since 2015."] },
        { prompt: "Yesterday I have seen a very good film.", answers: ["Yesterday I saw a very good film."] },
        { prompt: "When I came home, my parents already went to bed.", answers: ["When I came home, my parents had already gone to bed."] },
        { prompt: "She is working here for ten years.", answers: ["She has worked here for ten years.", "She has been working here for ten years.", "She’s been working here for ten years."] },
        { prompt: "While I watched TV, the lights were going out.", answers: ["While I was watching TV, the lights went out."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the tense indicated." },
      items: [
        { prompt: "She started teaching at this school in 2018. (present perfect + since)", answers: ["She has taught at this school since 2018.", "She’s taught at this school since 2018.", "She has been teaching at this school since 2018."] },
        { prompt: "I finished the essay, then I went to bed. (past perfect + after)", answers: ["After I had finished the essay, I went to bed."] },
        { prompt: "He’s a smoker. (present simple)", answers: ["He smokes."] },
        { prompt: "The phone rang during my shower. (past continuous + while)", answers: ["The phone rang while I was having a shower."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "have", "never", "been", "to Asia."] },
        { words: ["She", "was", "working", "when", "I arrived."] },
        { words: ["They", "had", "already", "left", "by ten."] },
        { words: ["He", "usually", "walks", "to", "work."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The government has announced a new law.", "It was approved by parliament yesterday."],
        ["I was reading the newspaper", "when I saw my own name."],
        ["Prices are rising", "faster than wages."],
        ["She had studied French for years,", "so the exam was easy."],
        ["I’ve been learning to drive", "for the past six months."],
      ],
    },
  ],
})
