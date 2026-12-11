import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 8,
  title: "Present perfect (2): ever, never, just, already, yet",
  summary: { en: "Use the present perfect with ever, never, just, already, yet and with periods of time up to now." },
  lesson: [
    {
      title: "Experience: ever and never",
      en: "We use the present perfect to talk about experiences in our life up to now: ever in questions, never in negatives. It’s the first time… is followed by the present perfect.",
      examples: [
        { en: "Have you ever eaten octopus?" },
        { en: "I’ve never been in a helicopter." },
        { en: "This is the first time I’ve driven on the left." },
        { en: "She’s read all of his novels." },
      ],
    },
    {
      title: "Just, already and yet",
      en: "Just = a short time ago. Already = sooner than expected. Yet = until now (in questions and negatives, at the end).",
      table: [
        ["Word", "Position", "Example"],
        ["just", "before the participle", "I’ve just had lunch."],
        ["already", "before the participle", "They’ve already left."],
        ["yet", "end of the sentence", "Have you finished yet? / I haven’t finished yet."],
      ],
      examples: [
        { en: "“Do you want something to eat?” “No thanks, I’ve just eaten.”" },
      ],
    },
    {
      title: "Unfinished periods",
      en: "We use the present perfect with periods of time that continue up to now: today, this week, this year, recently, lately, so far.",
      examples: [
        { en: "I haven’t seen Paul this week." },
        { en: "Have you been busy recently?" },
        { en: "We’ve sold 300 tickets so far." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the present perfect and the word in brackets." },
      items: [
        { prompt: "I ___ (never / ride) a horse.", blanks: [["have never ridden", "’ve never ridden", "'ve never ridden"]] },
        { prompt: "___ you ___ (ever / be) to Iceland?", blanks: [["Have"], ["ever been"]] },
        { prompt: "The film ___ (just / start). Sit down!", blanks: [["has just started", "’s just started"]] },
        { prompt: "I ___ (already / tell) you twice!", blanks: [["have already told", "’ve already told", "'ve already told"]] },
        { prompt: "Have you booked the hotel ___?", blanks: [["yet"]] },
        { prompt: "We ___ (not / decide) where to go yet.", blanks: [["haven’t decided", "have not decided", "haven't decided"]] },
        { prompt: "It’s the first time I ___ (see) snow.", blanks: [["have seen", "’ve seen", "'ve seen"]] },
        { prompt: "How many cups of coffee ___ you ___ (have) today?", blanks: [["have"], ["had"]] },
        { prompt: "She ___ (not / call) me recently.", blanks: [["hasn’t called", "has not called", "hasn't called"]] },
        { prompt: "“Where’s Max?” “He ___ (just / go) out.”", blanks: [["has just gone", "’s just gone"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "Have you ___ played golf?", options: ["yet", "ever", "already", "just"], answer: 1 },
        { prompt: "I haven’t done the shopping ___.", options: ["already", "just", "yet", "ever"], answer: 2 },
        { prompt: "“Is Kate here?” “No, she’s ___ left.”", options: ["yet", "just", "ever", "still"], answer: 1 },
        { prompt: "This is the first time I ___ a speech.", options: ["give", "gave", "’ve given", "am giving"], answer: 2 },
        { prompt: "We’ve ___ visited that museum. Let’s go somewhere else.", options: ["yet", "already", "ever", "still"], answer: 1 },
        { prompt: "I ___ him this month.", options: ["didn’t see", "haven’t seen", "don’t see", "wasn’t seen"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I have never went to Africa.", answers: ["I have never been to Africa.", "I’ve never been to Africa."] },
        { prompt: "Have you finished already the report?", answers: ["Have you already finished the report?"] },
        { prompt: "She has yet seen the film.", answers: ["She hasn’t seen the film yet.", "She has not seen the film yet."] },
        { prompt: "It’s the first time I eat sushi.", answers: ["It’s the first time I’ve eaten sushi.", "It’s the first time I have eaten sushi."] },
        { prompt: "I just have had breakfast.", answers: ["I have just had breakfast.", "I’ve just had breakfast."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the word in brackets." },
      items: [
        { prompt: "I haven’t done it before. (never)", answers: ["I have never done it before.", "I’ve never done it before."] },
        { prompt: "They went out a moment ago. (just)", answers: ["They have just gone out.", "They’ve just gone out."] },
        { prompt: "Is the letter written? (yet)", answers: ["Have you written the letter yet?"] },
        { prompt: "She did the washing-up earlier than I expected. (already)", answers: ["She has already done the washing-up.", "She’s already done the washing-up."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Have", "you", "ever", "been", "to India?"] },
        { words: ["I", "have", "just", "sent", "you an email."] },
        { words: ["We", "haven’t", "heard", "the results", "yet."] },
        { words: ["He", "has", "already", "spent", "all his money."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the questions and answers." },
      pairs: [
        ["Have you ever met a famous person?", "No, never."],
        ["Has the film started yet?", "Yes, it’s just started."],
        ["Have you done your homework?", "Yes, I’ve already done it."],
        ["Have you seen Rita this week?", "No, I haven’t seen her for days."],
        ["Is this your first visit to London?", "Yes, I’ve never been here before."],
      ],
    },
  ],
})
