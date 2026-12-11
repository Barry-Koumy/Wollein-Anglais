import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 29,
  title: "May and might (1): present and past possibility",
  summary: { en: "Use may and might to say that something is possibly true now, and may have / might have for past possibility." },
  lesson: [
    {
      title: "May and might: present possibility",
      en: "May and might both mean “it is possible”. They are followed by the base verb (or be + -ing). The negative is may not / might not (mightn’t).",
      examples: [
        { en: "“Where’s Kate?” “She may be in the kitchen.”" },
        { en: "I’m not sure, but the answer might be wrong." },
        { en: "He might be working late tonight." },
        { en: "She may not know about the change. (Perhaps she doesn’t know.)" },
      ],
    },
    {
      title: "May have and might have: past possibility",
      en: "May/might have + past participle = it is possible that something happened.",
      table: [
        ["Present", "Past"],
        ["She may be ill.", "She may have been ill."],
        ["He might know.", "He might have known."],
        ["They may not be at home.", "They may not have been at home."],
      ],
      examples: [
        { en: "“Why didn’t he answer?” “He might have been asleep.”" },
        { en: "I can’t find my glasses. I may have left them at work." },
      ],
    },
    {
      title: "Could have, might have",
      en: "Could also expresses possibility (It could be true). But couldn’t = impossible, while might not = possibly not.",
      examples: [
        { en: "She might not have got my message. (Perhaps she didn’t.)" },
        { en: "She couldn’t have got my message. (It was impossible.)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with may, might, may have or might have and the verb in brackets." },
      items: [
        { prompt: "Take an umbrella. It ___ (rain) later.", blanks: [["may rain", "might rain"]] },
        { prompt: "I don’t know where Paul is. He ___ (be) at the gym.", blanks: [["may be", "might be"]] },
        { prompt: "She didn’t reply. She ___ (not / see) my message.", blanks: [["may not have seen", "might not have seen"]] },
        { prompt: "“Why is the light off?” “He ___ (go) to bed.”", blanks: [["may have gone", "might have gone"]] },
        { prompt: "I’m not sure, but they ___ (not / come) tonight.", blanks: [["may not come", "might not come"]] },
        { prompt: "He looks tired. He ___ (work) too hard.", blanks: [["may be working", "might be working", "may have been working", "might have been working"]] },
        { prompt: "The museum ___ (be) closed. Let’s check first.", blanks: [["may be", "might be"]] },
        { prompt: "I ___ (leave) my phone in the taxi. I can’t find it anywhere.", blanks: [["may have left", "might have left"]] },
        { prompt: "She ___ (know) the answer. Ask her.", blanks: [["may know", "might know"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "“Is Tom at home?” “I don’t know. He ___ be.”", options: ["must", "might", "can’t", "shall"], answer: 1 },
        { prompt: "She ___ forgotten about the meeting.", options: ["may", "might have", "must", "can"], answer: 1 },
        { prompt: "I ___ go to the party. I haven’t decided.", options: ["must", "may", "can’t", "have to"], answer: 1 },
        { prompt: "They ___ heard the news yet.", options: ["mustn’t have", "may not have", "can have", "might not"], answer: 1 },
        { prompt: "He wasn’t at work. He ___ ill.", options: ["might be", "might have been", "must be", "might"], answer: 1 },
        { prompt: "The road ___ be icy. Drive carefully.", options: ["must to", "may", "might to", "can"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "She might has missed the train.", answers: ["She might have missed the train."] },
        { prompt: "It may to rain this afternoon.", answers: ["It may rain this afternoon."] },
        { prompt: "He might not to know.", answers: ["He might not know."] },
        { prompt: "They may have forget the address.", answers: ["They may have forgotten the address."] },
        { prompt: "I might be went to Spain next year.", answers: ["I might go to Spain next year."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using may or might (have)." },
      items: [
        { prompt: "Perhaps she is at home.", answers: ["She may be at home.", "She might be at home."] },
        { prompt: "Perhaps he missed the bus.", answers: ["He may have missed the bus.", "He might have missed the bus."] },
        { prompt: "Perhaps they don’t know.", answers: ["They may not know.", "They might not know."] },
        { prompt: "Perhaps you left it at school.", answers: ["You may have left it at school.", "You might have left it at school."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She", "might", "be", "sleeping."] },
        { words: ["He", "may", "not", "have", "understood."] },
        { words: ["We", "might", "need", "more chairs."] },
        { words: ["It", "may", "have", "been", "an accident."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the questions and answers." },
      pairs: [
        ["Why is Jo late?", "She might have missed her train."],
        ["Where are my keys?", "They may be in your jacket."],
        ["Is it going to rain?", "It might. Take an umbrella."],
        ["Why didn’t he call?", "He may not have had his phone."],
        ["Who is that man?", "He might be the new manager."],
      ],
    },
  ],
})
