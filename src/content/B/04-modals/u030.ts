import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 30,
  title: "May and might (2): future possibility; may as well",
  summary: { en: "Use may and might for possible future actions, might as well for reluctant decisions, and may/might be doing." },
  lesson: [
    {
      title: "Future possibility",
      en: "We use may or might to talk about possible future actions or happenings. Might is slightly less sure. For questions about the future we usually say Do you think…? or Are you going to…?",
      examples: [
        { en: "I may go to the concert tonight, but I’m not sure." },
        { en: "Take a coat. You might need it." },
        { en: "She might not be able to come." },
        { en: "Do you think it will rain? (more natural than May it rain?)" },
      ],
    },
    {
      title: "Might as well / may as well",
      en: "We might as well do something = it is the best thing to do because there is no better alternative or it makes no difference.",
      examples: [
        { en: "The bus is late. We might as well walk." },
        { en: "There’s nothing on TV. We may as well go to bed." },
        { en: "You’ve already paid for it, so you might as well use it." },
      ],
    },
    {
      title: "May/might be + -ing and might + would",
      en: "We can use may/might be + -ing for possible future arrangements or actions in progress.",
      examples: [
        { en: "I might be working tomorrow, so I can’t promise." },
        { en: "Don’t call at 9. We may be having dinner." },
        { en: "Compare: If I had time, I might learn Chinese. (= would perhaps)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with may, might, might as well or may be + -ing." },
      items: [
        { prompt: "I ___ go out tonight. I haven’t decided yet.", blanks: [["may", "might"]] },
        { prompt: "There’s no point in waiting. We ___ go home.", blanks: [["might as well", "may as well"]] },
        { prompt: "Don’t phone me tomorrow afternoon. I ___ (drive).", blanks: [["may be driving", "might be driving"]] },
        { prompt: "Be careful. You ___ fall.", blanks: [["may", "might"]] },
        { prompt: "The film is boring. We ___ switch it off.", blanks: [["might as well", "may as well"]] },
        { prompt: "She ___ not come to the meeting. She’s very busy.", blanks: [["may", "might"]] },
        { prompt: "I ___ see you later. I’m not sure.", blanks: [["may", "might"]] },
        { prompt: "Prices ___ go up next year.", blanks: [["may", "might"]] },
        { prompt: "We’ve missed the last train. We ___ get a taxi.", blanks: [["might as well", "may as well"]] },
        { prompt: "They ___ (move) house next month.", blanks: [["may be moving", "might be moving"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I ___ apply for that job. What do you think?", options: ["must", "might", "can’t", "will to"], answer: 1 },
        { prompt: "The shop is closed. We ___ go home.", options: ["might well", "might as well", "may to", "could as well to"], answer: 1 },
        { prompt: "She ___ be coming to the party. She hasn’t said.", options: ["must", "might", "can’t", "should"], answer: 1 },
        { prompt: "Take your passport. You ___ need it.", options: ["might to", "might", "may to", "must"], answer: 1 },
        { prompt: "I ___ play tennis tomorrow if my knee is better.", options: ["will to", "may", "might to", "can to"], answer: 1 },
        { prompt: "He’s not sure, but he ___ be working on Saturday.", options: ["must", "may", "mustn’t", "might to"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I might to go to the party.", answers: ["I might go to the party."] },
        { prompt: "We may as well to start now.", answers: ["We may as well start now."] },
        { prompt: "She mights come tomorrow.", answers: ["She might come tomorrow."] },
        { prompt: "They may be stay with us next week.", answers: ["They may be staying with us next week.", "They may stay with us next week."] },
        { prompt: "You may need not a ticket.", answers: ["You may not need a ticket."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using might or might as well." },
      items: [
        { prompt: "Perhaps I will go to Spain this summer.", answers: ["I might go to Spain this summer."] },
        { prompt: "It’s the best thing to do — let’s take a taxi. (We…)", answers: ["We might as well take a taxi.", "We may as well take a taxi."] },
        { prompt: "Perhaps it won’t snow.", answers: ["It might not snow.", "It may not snow."] },
        { prompt: "There’s nothing else to do, so let’s watch TV. (We…)", answers: ["We might as well watch TV.", "We may as well watch TV."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["We", "might", "as", "well", "leave now."] },
        { words: ["I", "may", "not", "be", "home tonight."] },
        { words: ["She", "might", "be", "getting", "a new job."] },
        { words: ["You", "might", "need", "some help."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The restaurant is full.", "We might as well go somewhere else."],
        ["I may be late tonight,", "so don’t wait for me."],
        ["Bring your swimsuit.", "We might go to the lake."],
        ["She hasn’t decided yet.", "She may study law or medicine."],
        ["The tickets are free,", "so we may as well use them."],
      ],
    },
  ],
})
