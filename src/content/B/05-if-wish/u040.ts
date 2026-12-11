import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 40,
  title: "If I had known… / I wish I had known…",
  summary: { en: "Use if + past perfect and I wish + past perfect to talk about imagined situations in the past." },
  lesson: [
    {
      title: "If I had known… (third conditional)",
      en: "To talk about something that did not happen in the past, we use if + had + past participle, and would / could / might have + past participle in the other part.",
      examples: [
        { en: "If I had known you were in hospital, I would have visited you. (I didn’t know.)" },
        { en: "If she hadn’t missed the bus, she wouldn’t have been late." },
        { en: "We might have won if we had trained harder." },
        { en: "Do not use would have in the if-part: If I had seen you… (not If I would have seen you)" },
      ],
    },
    {
      title: "I wish I had known…",
      en: "I wish + past perfect is used to express regret about the past. If only… is similar but stronger.",
      table: [
        ["What happened", "Regret"],
        ["I didn’t study.", "I wish I had studied."],
        ["I said something stupid.", "I wish I hadn’t said that."],
        ["We went by car.", "If only we had taken the train!"],
      ],
      examples: [
        { en: "I wish I had listened to your advice." },
        { en: "Note: I wish I could have gone = I wanted to go but it was impossible." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the correct form of the verb in brackets." },
      items: [
        { prompt: "If I ___ (know) about the party, I would have come.", blanks: [["had known", "’d known"]] },
        { prompt: "If you had told me, I ___ (help) you.", blanks: [["would have helped", "’d have helped"]] },
        { prompt: "I wish I ___ (not / eat) so much. I feel sick.", blanks: [["hadn’t eaten", "had not eaten", "hadn't eaten"]] },
        { prompt: "She ___ (not / fail) the exam if she had studied.", blanks: [["wouldn’t have failed", "would not have failed", "wouldn't have failed"]] },
        { prompt: "If we ___ (leave) earlier, we wouldn’t have missed the plane.", blanks: [["had left", "’d left"]] },
        { prompt: "I wish I ___ (go) to university.", blanks: [["had gone", "’d gone"]] },
        { prompt: "If he ___ (not / drive) so fast, he wouldn’t have crashed.", blanks: [["hadn’t driven", "had not driven", "hadn't driven"]] },
        { prompt: "What ___ you ___ (do) if you had lost your passport?", blanks: [["would"], ["have done"]] },
        { prompt: "I wish you ___ (tell) me the truth.", blanks: [["had told", "’d told"]] },
        { prompt: "If it ___ (not / rain), we would have gone to the beach.", blanks: [["hadn’t rained", "had not rained", "hadn't rained"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "If I ___ the ad, I wouldn’t have applied.", options: ["didn’t see", "hadn’t seen", "wouldn’t have seen", "haven’t seen"], answer: 1 },
        { prompt: "If you had asked, I ___ you a lift.", options: ["would give", "would have given", "had given", "will give"], answer: 1 },
        { prompt: "I wish I ___ that car. It was a mistake.", options: ["didn’t buy", "hadn’t bought", "wouldn’t buy", "don’t buy"], answer: 1 },
        { prompt: "If she had been more careful, she ___ her phone.", options: ["wouldn’t lose", "wouldn’t have lost", "hadn’t lost", "won’t lose"], answer: 1 },
        { prompt: "If only I ___ harder at school!", options: ["studied", "had studied", "would study", "have studied"], answer: 1 },
        { prompt: "We ___ the match if our best player hadn’t been injured.", options: ["would win", "might have won", "had won", "will win"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "If I would have known, I would have come.", answers: ["If I had known, I would have come.", "If I’d known, I would have come."] },
        { prompt: "I wish I didn’t say that yesterday.", answers: ["I wish I hadn’t said that yesterday.", "I wish I had not said that yesterday."] },
        { prompt: "If she had studied, she would pass. (She didn’t pass.)", answers: ["If she had studied, she would have passed."] },
        { prompt: "If we had took a map, we wouldn’t have got lost.", answers: ["If we had taken a map, we wouldn’t have got lost."] },
        { prompt: "I wish I have seen the film.", answers: ["I wish I had seen the film."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Write a sentence with if + past perfect." },
      items: [
        { prompt: "I didn’t know you were ill, so I didn’t visit you.", answers: ["If I had known you were ill, I would have visited you."] },
        { prompt: "She didn’t hear the alarm, so she was late.", answers: ["If she had heard the alarm, she wouldn’t have been late.", "If she had heard the alarm, she would not have been late."] },
        { prompt: "We didn’t book, so we didn’t get a table.", answers: ["If we had booked, we would have got a table.", "If we had booked, we would have gotten a table."] },
        { prompt: "He wasn’t careful, so he fell.", answers: ["If he had been careful, he wouldn’t have fallen.", "If he had been careful, he would not have fallen."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["If", "I’d", "known,", "I’d", "have", "helped."] },
        { words: ["I", "wish", "I", "hadn’t", "lost", "it."] },
        { words: ["What", "would", "you", "have", "done?"] },
        { words: ["If only", "we", "had", "left", "earlier!"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["If I had seen the sign,", "I would have stopped."],
        ["If you had told me earlier,", "I could have helped."],
        ["I wish I had taken a photo.", "It was a beautiful view."],
        ["If she hadn’t gone to that party,", "she wouldn’t have met her husband."],
        ["If only I hadn’t sent", "that angry email!"],
      ],
    },
  ],
})
