import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 128,
  title: "By: means, authorship and deadlines",
  summary: { en: "Use by for means of transport (by car), the agent of a passive (by Picasso), by + -ing, and by = next to / not later than." },
  lesson: [
    {
      title: "By + transport and communication",
      en: "We use by + noun without an article for transport and communication: by car, by train, by bus, by plane, by bike, by email, by post, by phone, by credit card. But we say on foot. With a/the/my we use in or on.",
      table: [
        ["by + no article", "with an article"],
        ["by car", "in my car / in a taxi"],
        ["by bus / by train", "on the bus / on the 8.15 train"],
        ["by credit card", "with my credit card"],
      ],
      examples: [
        { en: "We came by train." },
        { en: "Can I pay by card?" },
      ],
    },
    {
      title: "By for authorship, by + -ing, by = next to",
      en: "By is used for the agent in passive sentences and to say who wrote/painted/made something. By + -ing says how somebody does something. By also means “next to” and “passing”.",
      examples: [
        { en: "This picture was painted by Monet." },
        { en: "a novel by Tolstoy" },
        { en: "You can improve your English by reading more." },
        { en: "Come and sit by me. (next to me)" },
        { en: "By also shows a difference: Prices went up by 10%." },
        { en: "By + time = not later than: Please reply by Friday." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with by, on, in or with." },
      items: [
        { prompt: "We travelled to Rome ___ plane.", blanks: [["by"]] },
        { prompt: "I’ll send it to you ___ email.", blanks: [["by"]] },
        { prompt: "She goes to school ___ foot.", blanks: [["on"]] },
        { prompt: "We went to the airport ___ my brother’s car.", blanks: [["in"]] },
        { prompt: "“Hamlet” was written ___ Shakespeare.", blanks: [["by"]] },
        { prompt: "You can save money ___ cooking at home.", blanks: [["by"]] },
        { prompt: "Can I pay ___ my credit card?", blanks: [["with", "by"]] },
        { prompt: "They sat ___ the fire to keep warm.", blanks: [["by"]] },
        { prompt: "Prices have increased ___ 5%.", blanks: [["by"]] },
        { prompt: "We went to the city centre ___ the bus.", blanks: [["on"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "Did you come ___ taxi?", options: ["with", "by", "on", "in the"], answer: 1 },
        { prompt: "I go to work ___ bike.", options: ["with", "by", "in", "on the"], answer: 1 },
        { prompt: "We went there ___ foot.", options: ["by", "on", "with", "in"], answer: 1 },
        { prompt: "This song is ___ The Beatles.", options: ["from", "by", "of the", "with"], answer: 1 },
        { prompt: "She learned Spanish ___ watching films.", options: ["with", "by", "from", "for"], answer: 1 },
        { prompt: "We came ___ John’s car.", options: ["by", "in", "with", "on"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I came here by the bus.", answers: ["I came here by bus.", "I came here on the bus."] },
        { prompt: "They travelled by foot.", answers: ["They travelled on foot."] },
        { prompt: "This book was written from a famous journalist.", answers: ["This book was written by a famous journalist."] },
        { prompt: "We went to the beach by my car.", answers: ["We went to the beach in my car."] },
        { prompt: "You can learn a lot by watch documentaries.", answers: ["You can learn a lot by watching documentaries."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using by." },
      items: [
        { prompt: "Picasso painted this picture. (This picture was…)", answers: ["This picture was painted by Picasso."] },
        { prompt: "I paid using cash. (I paid…)", answers: ["I paid by cash.", "I paid in cash."] },
        { prompt: "He got fit because he ran every day. (He got fit by…)", answers: ["He got fit by running every day."] },
        { prompt: "The price rose from 100 to 120 euros. (The price rose by…)", answers: ["The price rose by 20 euros.", "The price rose by 20%."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "sent", "the", "documents", "by post."] },
        { words: ["We", "crossed", "the", "river", "by boat."] },
        { words: ["She", "relaxes", "by", "listening", "to music."] },
        { words: ["This", "opera", "is", "by", "Verdi."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["You can contact us", "by phone or email."],
        ["This film was directed", "by Steven Spielberg."],
        ["She lost weight", "by eating less sugar."],
        ["We went to the coast", "in my dad’s car."],
        ["I usually go to work", "on foot."],
      ],
    },
  ],
})
