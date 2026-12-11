import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 42,
  title: "Passive (1): is done / was done",
  summary: { en: "Form the passive with be + past participle (is done, was done) and use it when the action is more important than who does it." },
  lesson: [
    {
      title: "Form and use",
      en: "The passive is be + past participle. We use it when we don’t know or don’t care who does the action, or when it is obvious. If we want to say who does it, we use by.",
      table: [
        ["Active", "Passive"],
        ["Someone cleans the office every day.", "The office is cleaned every day."],
        ["Someone stole my bike yesterday.", "My bike was stolen yesterday."],
        ["Marie Curie discovered radium.", "Radium was discovered by Marie Curie."],
      ],
      examples: [
        { en: "Butter is made from milk." },
        { en: "The castle was built in the 13th century." },
        { en: "How is this word pronounced?" },
      ],
    },
    {
      title: "Present simple and past simple passive",
      en: "The verb be shows the tense; the past participle stays the same. Questions and negatives are made with be, not do.",
      table: [
        ["Tense", "Passive form", "Example"],
        ["present simple", "am/is/are + done", "English is spoken all over the world."],
        ["past simple", "was/were + done", "We were invited to the wedding."],
        ["negative", "isn’t/wasn’t + done", "The letter wasn’t sent."],
        ["question", "is/was… done?", "Where was the film made?"],
      ],
      examples: [
        { en: "Many accidents are caused by careless driving." },
        { en: "I was born in 1999. (not I am born)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the present simple or past simple passive." },
      items: [
        { prompt: "Rice ___ (grow) in many Asian countries.", blanks: [["is grown"]] },
        { prompt: "The Mona Lisa ___ (paint) by Leonardo da Vinci.", blanks: [["was painted"]] },
        { prompt: "These cars ___ (make) in Japan.", blanks: [["are made"]] },
        { prompt: "When ___ the bridge ___ (build)?", blanks: [["was"], ["built"]] },
        { prompt: "I ___ (bear) in a small town.", blanks: [["was born"]] },
        { prompt: "The windows ___ (clean) every week.", blanks: [["are cleaned"]] },
        { prompt: "The match ___ (cancel) because of the rain.", blanks: [["was cancelled", "was canceled"]] },
        { prompt: "How ___ your name ___ (spell)?", blanks: [["is"], ["spelt", "spelled"]] },
        { prompt: "The thieves ___ (not / catch).", blanks: [["weren’t caught", "were not caught", "weren't caught"]] },
        { prompt: "Visitors ___ (ask) not to take photos.", blanks: [["are asked"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "The letters ___ yesterday.", options: ["sent", "were sent", "are sent", "was sent"], answer: 1 },
        { prompt: "This house ___ in 1880.", options: ["built", "was built", "is built", "has built"], answer: 1 },
        { prompt: "Cheese ___ from milk.", options: ["makes", "is made", "made", "was make"], answer: 1 },
        { prompt: "My phone ___ last night.", options: ["stole", "was stolen", "is stolen", "was stole"], answer: 1 },
        { prompt: "Where ___ these shoes made?", options: ["are", "were", "did", "was"], answer: 1 },
        { prompt: "The office ___ every evening.", options: ["cleans", "is cleaned", "cleaned", "is clean"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "The museum was build in 1920.", answers: ["The museum was built in 1920."] },
        { prompt: "English speaks in many countries.", answers: ["English is spoken in many countries."] },
        { prompt: "I am born in Paris.", answers: ["I was born in Paris."] },
        { prompt: "The car was repair yesterday.", answers: ["The car was repaired yesterday."] },
        { prompt: "These photos was taken by my father.", answers: ["These photos were taken by my father."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite the sentences in the passive." },
      items: [
        { prompt: "Someone stole my wallet.", answers: ["My wallet was stolen."] },
        { prompt: "They grow coffee in Brazil.", answers: ["Coffee is grown in Brazil."] },
        { prompt: "Picasso painted this picture.", answers: ["This picture was painted by Picasso."] },
        { prompt: "They don’t allow dogs in the shop.", answers: ["Dogs aren’t allowed in the shop.", "Dogs are not allowed in the shop."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["The book", "was", "written", "in 1950."] },
        { words: ["These cakes", "are", "made", "by hand."] },
        { words: ["Where", "was", "your car", "found?"] },
        { words: ["The meeting", "was", "postponed", "until Friday."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the subjects with the passive sentences." },
      pairs: [
        ["Paper", "is made from wood."],
        ["The telephone", "was invented by Bell."],
        ["Spanish", "is spoken in Mexico."],
        ["The pyramids", "were built thousands of years ago."],
        ["Champagne", "is produced in France."],
      ],
    },
  ],
})
