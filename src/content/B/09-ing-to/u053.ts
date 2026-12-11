import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 53,
  title: "Verb + -ing: enjoy doing, stop doing",
  summary: { en: "Some verbs are followed by -ing: enjoy, mind, finish, avoid, suggest, stop, keep, consider, deny, imagine…" },
  lesson: [
    {
      title: "Verb + -ing",
      en: "After certain verbs we use the -ing form (not the to-infinitive). The negative is not + -ing.",
      table: [
        ["Common verbs + -ing"],
        ["enjoy, mind, finish, stop, suggest, avoid, consider, admit, deny, imagine"],
        ["miss, practise, risk, delay, postpone, put off, give up, keep (on), carry on, go on"],
      ],
      examples: [
        { en: "I enjoy cooking for friends." },
        { en: "Would you mind closing the window?" },
        { en: "She suggested taking a taxi." },
        { en: "Have you considered not going?" },
        { en: "He kept interrupting me." },
      ],
    },
    {
      title: "Points to note",
      en: "After some of these verbs we can also use a that-clause (suggest, admit, deny). We can use a perfect -ing form (having done) for a past action, but the simple -ing form is also fine.",
      examples: [
        { en: "He admitted stealing the money. / He admitted that he had stolen the money." },
        { en: "She denied having seen him. / She denied seeing him." },
        { en: "Stop doing = no longer do. Keep doing = continue or repeat." },
        { en: "I can’t imagine living without music." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the -ing form of the verb in brackets." },
      items: [
        { prompt: "I really enjoy ___ (walk) in the mountains.", blanks: [["walking"]] },
        { prompt: "Would you mind ___ (wait) a moment?", blanks: [["waiting"]] },
        { prompt: "Have you finished ___ (read) that book?", blanks: [["reading"]] },
        { prompt: "He suggested ___ (go) to the cinema.", blanks: [["going"]] },
        { prompt: "Try to avoid ___ (eat) late at night.", blanks: [["eating"]] },
        { prompt: "She keeps ___ (forget) my name.", blanks: [["forgetting"]] },
        { prompt: "I’m thinking of ___ (move) to Spain.", blanks: [["moving"]] },
        { prompt: "He denied ___ (break) the window.", blanks: [["breaking", "having broken"]] },
        { prompt: "I miss ___ (live) near the sea.", blanks: [["living"]] },
        { prompt: "She gave up ___ (smoke) last year.", blanks: [["smoking"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I don’t mind ___ the washing-up.", options: ["to do", "doing", "do", "done"], answer: 1 },
        { prompt: "They postponed ___ the meeting.", options: ["to have", "having", "have", "had"], answer: 1 },
        { prompt: "Can you imagine ___ on Mars?", options: ["to live", "living", "live", "lived"], answer: 1 },
        { prompt: "He admitted ___ the money.", options: ["to take", "taking", "take", "to taking"], answer: 1 },
        { prompt: "Have you considered ___ a new job?", options: ["to find", "finding", "find", "found"], answer: 1 },
        { prompt: "Stop ___ so much noise!", options: ["to make", "making", "make", "made"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I enjoy to swim in the sea.", answers: ["I enjoy swimming in the sea."] },
        { prompt: "She suggested to go for a walk.", answers: ["She suggested going for a walk."] },
        { prompt: "Would you mind to help me?", answers: ["Would you mind helping me?"] },
        { prompt: "He avoided to answer the question.", answers: ["He avoided answering the question."] },
        { prompt: "They finished to eat at nine.", answers: ["They finished eating at nine."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the verb in brackets + -ing." },
      items: [
        { prompt: "He said, “I didn’t steal it.” (deny)", answers: ["He denied stealing it.", "He denied having stolen it."] },
        { prompt: "She doesn’t smoke any more. (give up)", answers: ["She has given up smoking.", "She gave up smoking.", "She’s given up smoking."] },
        { prompt: "He continued talking. (keep)", answers: ["He kept talking.", "He kept on talking."] },
        { prompt: "“Let’s eat out,” said Tom. (suggest)", answers: ["Tom suggested eating out."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "don’t", "mind", "working", "late."] },
        { words: ["She", "keeps", "losing", "her keys."] },
        { words: ["Have", "you", "finished", "cleaning", "your room?"] },
        { words: ["He", "suggested", "meeting", "at the café."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I can’t stand", "waiting in queues."],
        ["She practises", "playing the violin every day."],
        ["He risked", "losing everything."],
        ["We put off", "making a decision."],
        ["They carried on", "working after midnight."],
      ],
    },
  ],
})
