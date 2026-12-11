import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 62,
  title: "So and not as substitutes for clauses",
  summary: { en: "Use so and not to replace a that-clause after think, hope, expect, believe, suppose, and I’m afraid." },
  lesson: [
    {
      title: "So after verbs of thinking",
      en: "After verbs like think, believe, expect, hope, imagine, suppose, guess and I’m afraid, we can use so instead of repeating a that-clause in a positive answer.",
      examples: [
        { en: "“Is it going to rain?” “I think so.”" },
        { en: "“Will she come?” “I hope so.”" },
        { en: "“Has he forgotten?” “I’m afraid so.”" },
        { en: "We don’t use so after know or be sure: “Is it true?” “I know.” / “I’m sure.”" },
      ],
    },
    {
      title: "Negative forms",
      en: "For negatives, there are two patterns. With think, believe, expect, imagine, suppose, we usually say I don’t think so. With hope and be afraid, we say I hope not / I’m afraid not.",
      table: [
        ["Pattern", "Example"],
        ["don’t + verb + so", "“Is it far?” “I don’t think so.”"],
        ["verb + not", "“Will it rain?” “I hope not.”"],
        ["verb + not (formal)", "“Will it rain?” “I believe not.”"],
        ["be afraid + not", "“Is there any milk?” “I’m afraid not.”"],
      ],
      examples: [
        { en: "So can come first for emphasis or after say / tell: So I hear. / So I’ve been told. / “He’s leaving.” “So he said.”" },
        { en: "So + auxiliary + subject = also: I’m tired, and so is Tom. / So do I." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with so or not." },
      items: [
        { prompt: "“Will you be late tonight?” “I don’t think ___.”", blanks: [["so"]] },
        { prompt: "“Is the shop open on Sundays?” “I believe ___.”", blanks: [["so"]] },
        { prompt: "“Did you fail the exam?” “I hope ___!”", blanks: [["not"]] },
        { prompt: "“Is there any more coffee?” “I’m afraid ___.”", blanks: [["not"]] },
        { prompt: "“Is Paul coming?” “I expect ___.”", blanks: [["so"]] },
        { prompt: "“Will the flight be delayed?” “I hope ___.”", blanks: [["not"]] },
        { prompt: "“Has she got the job?” “I think ___. She looked happy.”", blanks: [["so"]] },
        { prompt: "“Is it going to snow?” “I don’t imagine ___.”", blanks: [["so"]] },
        { prompt: "“They’re getting divorced.” “___ I’ve heard.”", blanks: [["So"]] },
        { prompt: "“Do we have to pay?” “I’m afraid ___. Ten euros each.”", blanks: [["so"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "“Will it hurt?” “I hope ___.”", options: ["no", "not", "so not", "don’t"], answer: 1 },
        { prompt: "“Is Ana at home?” “I ___ so.”", options: ["not think", "think", "thinking", "thought not"], answer: 1 },
        { prompt: "“Are we lost?” “I’m afraid ___.”", options: ["yes", "so", "it", "that"], answer: 1 },
        { prompt: "“Will he win?” “I don’t ___.”", options: ["think it", "think so", "think not", "thinking so"], answer: 1 },
        { prompt: "“Is it true?” “I ___.”", options: ["know so", "know", "knowing it", "know that so"], answer: 1 },
        { prompt: "“Is the museum free?” “I ___ not.”", options: ["don’t believe", "believe", "believing", "believed so"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "“Will she pass?” “I hope it.”", answers: ["“Will she pass?” “I hope so.”"] },
        { prompt: "“Is it raining?” “I think not so.”", answers: ["“Is it raining?” “I don’t think so.”", "“Is it raining?” “I think not.”"] },
        { prompt: "“Did you lose?” “I’m afraid yes.”", answers: ["“Did you lose?” “I’m afraid so.”"] },
        { prompt: "“Will it be cold?” “I don’t hope so.”", answers: ["“Will it be cold?” “I hope not.”"] },
        { prompt: "“Is it correct?” “I know so.”", answers: ["“Is it correct?” “I know.”"] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Answer using the word in brackets + so or not." },
      items: [
        { prompt: "“Is he coming to the party?” (think — positive)", answers: ["I think so."] },
        { prompt: "“Will it rain tomorrow?” (hope — negative)", answers: ["I hope not."] },
        { prompt: "“Is there any cake left?” (afraid — negative)", answers: ["I’m afraid not."] },
        { prompt: "“Will the train be on time?” (expect — positive)", answers: ["I expect so."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "don’t", "think", "so."] },
        { words: ["I’m", "afraid", "not."] },
        { words: ["I", "suppose", "so."] },
        { words: ["So", "I’ve", "been", "told."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the questions and answers." },
      pairs: [
        ["“Are you coming to the wedding?”", "“I hope so — if I can get time off.”"],
        ["“Is it going to be expensive?”", "“I’m afraid so.”"],
        ["“Is there a bus after midnight?”", "“I don’t think so.”"],
        ["“Will it rain on Saturday?”", "“I hope not — it’s our barbecue.”"],
        ["“Has the parcel arrived?”", "“I believe so. Check the kitchen.”"],
      ],
    },
  ],
})
