import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 14,
  title: "The future seen from the past: was going to, would, was to",
  summary: { en: "Talk about the future seen from the past with was going to, would, was to and was about to." },
  lesson: [
    {
      title: "Future in the past",
      en: "When we talk about the past, we sometimes want to say what was in the future at that time. We use the past forms of future expressions.",
      table: [
        ["Future form", "Future in the past"],
        ["I’m going to call her.", "I was going to call her (but I forgot)."],
        ["She’ll help us.", "She said she would help us."],
        ["The train leaves at 8.", "The train was leaving at 8, so we had to hurry."],
        ["He’s about to resign.", "He was about to resign when they offered him more money."],
      ],
      examples: [
        { en: "We were meeting at 7, but she cancelled." },
      ],
    },
    {
      title: "Plans that did not happen",
      en: "Was going to, was about to, was hoping to, was supposed to and was/were to have + past participle often express plans that did not happen.",
      examples: [
        { en: "I was going to buy a new car, but I couldn’t afford it." },
        { en: "We were supposed to meet at 6, but he didn’t turn up." },
        { en: "The bridge was to have been finished in 2020, but work was delayed. (formal)" },
        { en: "In contrast, was to + infinitive (without have) can show that the plan did happen, especially in narratives: He left in 1990. He was never to return. (He never returned.)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the correct form of be going to, would, be about to or be supposed to." },
      items: [
        { prompt: "I ___ (going to) phone you, but I lost your number.", blanks: [["was going to"]] },
        { prompt: "She promised she ___ (would) help me move house.", blanks: [["would"]] },
        { prompt: "I ___ (about to) leave when the boss called me into her office.", blanks: [["was about to"]] },
        { prompt: "We ___ (supposed to) be there at 7, but we were late.", blanks: [["were supposed to"]] },
        { prompt: "They ___ (going to) get married in June, but they postponed it.", blanks: [["were going to"]] },
        { prompt: "He said the parcel ___ (would) arrive on Monday.", blanks: [["would"]] },
        { prompt: "I ___ (about to) say the same thing!", blanks: [["was about to", "was just about to"]] },
        { prompt: "You ___ (supposed to) tell me first!", blanks: [["were supposed to"]] },
        { prompt: "The concert ___ (be to) have taken place in the park, but it rained.", blanks: [["was to"]] },
        { prompt: "She left the village in 1950 and ___ (be to) never see it again.", blanks: [["was"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the more appropriate option." },
      items: [
        { prompt: "I ___ go out, but then it started to rain.", options: ["will", "was going to", "am going to", "went to"], answer: 1 },
        { prompt: "He told me he ___ call me back.", options: ["will", "would", "was going", "was about"], answer: 1 },
        { prompt: "We ___ meet at 8, but she forgot.", options: ["are supposed to", "were supposed to", "supposed to", "will supposed to"], answer: 1 },
        { prompt: "The building ___ have opened last year, but it is still unfinished.", options: ["is to", "was to", "was going", "would to"], answer: 1 },
        { prompt: "I ___ to call you. What a coincidence!", options: ["was going about", "was just about", "was about", "was going"], answer: 1 },
        { prompt: "They knew the trip ___ be difficult.", options: ["will", "would", "is going to", "was being"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I was going to visiting you, but I was ill.", answers: ["I was going to visit you, but I was ill."] },
        { prompt: "She said she will come, but she didn’t.", answers: ["She said she would come, but she didn’t."] },
        { prompt: "We are supposed to meet yesterday.", answers: ["We were supposed to meet yesterday."] },
        { prompt: "I was about leaving when you arrived.", answers: ["I was about to leave when you arrived."] },
        { prompt: "The bridge was to be finished last year, but it is still not finished. (plan that failed)", answers: ["The bridge was to have been finished last year, but it is still not finished."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the words in brackets." },
      items: [
        { prompt: "I intended to email you, but I forgot. (was going to)", answers: ["I was going to email you, but I forgot."] },
        { prompt: "The plan was to finish by May, but we didn’t. (were supposed to)", answers: ["We were supposed to finish by May, but we didn’t."] },
        { prompt: "I had almost left the house when the phone rang. (was about to)", answers: ["I was about to leave the house when the phone rang."] },
        { prompt: "He promised: “I’ll be on time.” (He promised he…)", answers: ["He promised he would be on time."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "was", "going", "to", "tell you."] },
        { words: ["She", "said", "she", "would", "help."] },
        { words: ["We", "were", "supposed", "to", "meet at six."] },
        { words: ["He", "was", "never", "to", "return."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I was going to cook dinner,", "but we ordered a pizza instead."],
        ["She said she would be late,", "so we started without her."],
        ["We were about to give up", "when we finally found the house."],
        ["The new stadium was to have been ready by 2022,", "but building problems caused delays."],
        ["He left for America in 1912,", "and he was never to see his family again."],
      ],
    },
  ],
})
