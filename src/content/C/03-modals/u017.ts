import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 17,
  title: "May and might: possibility, concession and permission",
  summary: { en: "Use may and might for present and future possibility, for concession (may… but), and may for formal permission." },
  lesson: [
    {
      title: "Possibility",
      en: "May, might and could express possibility about the present or future. Might is slightly less certain than may. May not and might not mean “perhaps not”; can’t / couldn’t mean “impossible”.",
      examples: [
        { en: "She may be at home now. (perhaps she is)" },
        { en: "It might rain later." },
        { en: "He may not know about the meeting. (perhaps he doesn’t)" },
        { en: "He can’t know about it. I told nobody! (impossible)" },
        { en: "May/might + have + past participle = past possibility: She might have missed the train." },
      ],
    },
    {
      title: "Concession",
      en: "May… but and might… but can be used to accept that something is true before introducing a contrasting point.",
      examples: [
        { en: "He may be rich, but he isn’t happy." },
        { en: "The hotel might be expensive, but it’s worth it." },
        { en: "You may think this is easy, but it isn’t." },
      ],
    },
    {
      title: "Permission and wishes",
      en: "May is used for formal permission and requests. Might is very formal for requests. May is also used in formal wishes and hopes.",
      table: [
        ["Use", "Example"],
        ["formal request", "May I come in?"],
        ["formal permission", "You may now open your exam papers."],
        ["wish / hope", "May you both be very happy."],
      ],
      examples: [
        { en: "Might as well / may as well = there is no better option: There’s nothing on TV. We might as well go to bed." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with may, might, may not or can’t." },
      items: [
        { prompt: "Take an umbrella. It ___ rain.", blanks: [["may", "might", "could"]] },
        { prompt: "___ I use your phone, please?", blanks: [["May", "Can", "Could"]] },
        { prompt: "She ___ be at work. She never works on Sundays.", blanks: [["can’t", "cannot"]] },
        { prompt: "He ___ be clever, but he’s very lazy.", blanks: [["may", "might"]] },
        { prompt: "I ___ go to the party. I haven’t decided yet.", blanks: [["may", "might"]] },
        { prompt: "The shop is closed. We ___ as well go home.", blanks: [["might", "may"]] },
        { prompt: "They ___ have got lost. They should be here by now.", blanks: [["may", "might", "could"]] },
        { prompt: "I ___ not finish today, but I’ll try.", blanks: [["may", "might"]] },
        { prompt: "Candidates ___ use a dictionary in this exam.", blanks: [["may", "can"]] },
        { prompt: "It ___ be true! I don’t believe it.", blanks: [["can’t", "cannot"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the more appropriate option." },
      items: [
        { prompt: "The test ___ be difficult, but you’ll pass.", options: ["can’t", "may", "must", "should"], answer: 1 },
        { prompt: "“Where’s Tom?” “He ___ be in the garden.”", options: ["may to", "might", "can", "mights"], answer: 1 },
        { prompt: "It ___ be him. He’s in Australia now.", options: ["may", "can’t", "might", "may not"], answer: 1 },
        { prompt: "___ I ask you a personal question?", options: ["Might I to", "May", "Must", "Should"], answer: 1 },
        { prompt: "There’s no bus for an hour. We ___ as well walk.", options: ["can", "might", "must", "should"], answer: 1 },
        { prompt: "He ___ have forgotten about the meeting. He’s not here yet.", options: ["can", "may", "must to", "mays"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "She mays come later.", answers: ["She may come later."] },
        { prompt: "It might to rain this afternoon.", answers: ["It might rain this afternoon."] },
        { prompt: "May be she’s right.", answers: ["Maybe she’s right.", "She may be right."] },
        { prompt: "He may be young, and he is very experienced.", answers: ["He may be young, but he is very experienced."] },
        { prompt: "I may not to have time tomorrow.", answers: ["I may not have time tomorrow."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using may or might." },
      items: [
        { prompt: "Perhaps she is ill.", answers: ["She may be ill.", "She might be ill."] },
        { prompt: "It’s possible that they didn’t receive the email.", answers: ["They may not have received the email.", "They might not have received the email."] },
        { prompt: "I accept the job pays well, but it’s very stressful. (may… but)", answers: ["The job may pay well, but it’s very stressful."] },
        { prompt: "There’s nothing else to do, so let’s go home. (might as well)", answers: ["We might as well go home."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["It", "might", "snow", "tonight."] },
        { words: ["May", "I", "sit", "here?"] },
        { words: ["He", "may", "not", "be", "at home."] },
        { words: ["We", "might", "as well", "start", "now."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["She may be tired,", "but she’ll finish the job."],
        ["May I", "see your passport, please?"],
        ["The road might be icy,", "so drive carefully."],
        ["Since the train has gone,", "we may as well take a taxi."],
        ["May you both", "have a long and happy life together."],
      ],
    },
  ],
})
