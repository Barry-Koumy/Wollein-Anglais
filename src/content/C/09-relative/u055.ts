import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 55,
  title: "Prepositions in relative clauses",
  summary: { en: "Place prepositions in relative clauses: formal (to whom, in which) and informal (who… to, which… in) styles, and phrasal verbs." },
  lesson: [
    {
      title: "Formal and informal styles",
      en: "In formal English, a preposition comes before whom or which. In informal English, it comes at the end of the clause, and the pronoun is often left out. We cannot use that or who directly after a preposition.",
      table: [
        ["Formal", "Informal"],
        ["the man to whom I spoke", "the man (who) I spoke to"],
        ["the house in which they live", "the house (that) they live in"],
        ["the job for which she applied", "the job (that) she applied for"],
      ],
      examples: [
        { en: "Not: the man to who I spoke / the house in that they live" },
        { en: "Some prepositions are not usually moved to the end because they belong to the noun phrase: during which, beyond which, outside which." },
      ],
    },
    {
      title: "Phrasal verbs and quantifiers",
      en: "With phrasal verbs, the particle stays with the verb. With quantity expressions, we use of whom / of which in non-defining clauses.",
      examples: [
        { en: "The problem (that) we came across was serious. (not across which we came)" },
        { en: "She has three brothers, two of whom live abroad." },
        { en: "I bought ten apples, half of which were rotten." },
        { en: "We visited several museums, the best of which was the Prado." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete the relative clauses with the missing word(s)." },
      items: [
        { prompt: "The man to ___ I was introduced is a famous writer.", blanks: [["whom"]] },
        { prompt: "The flat ___ which they live is very small.", blanks: [["in"]] },
        { prompt: "Is this the book you were looking ___?", blanks: [["for"]] },
        { prompt: "She has two sisters, both of ___ are teachers.", blanks: [["whom"]] },
        { prompt: "The company for ___ he works is based in Berlin.", blanks: [["which"]] },
        { prompt: "The friend I went on holiday ___ is very funny.", blanks: [["with"]] },
        { prompt: "I bought six eggs, three of ___ were broken.", blanks: [["which"]] },
        { prompt: "The topic ___ which we talked was politics.", blanks: [["about"]] },
        { prompt: "He’s the person I can rely ___.", blanks: [["on"]] },
        { prompt: "The meeting, during ___ nothing was decided, lasted three hours.", blanks: [["which"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "The woman ___ I spoke was very helpful.", options: ["to who", "to whom", "to that", "whom to"], answer: 1 },
        { prompt: "The town ___ she grew up is in Wales.", options: ["in that", "in which", "in who", "which in it"], answer: 1 },
        { prompt: "The people I work ___ are friendly.", options: ["–", "with", "with them", "with whom"], answer: 1 },
        { prompt: "She has five cousins, ___ live in Spain.", options: ["most of them", "most of whom", "most of who", "most whom"], answer: 1 },
        { prompt: "The chair ___ was broken.", options: ["which on I sat", "I sat on", "on that I sat", "I sat on it"], answer: 1 },
        { prompt: "This is the problem ___.", options: ["which we came across it", "that we came across", "across which we came", "we came across it"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "The person to who I sent the email didn’t reply.", answers: ["The person to whom I sent the email didn’t reply.", "The person I sent the email to didn’t reply."] },
        { prompt: "The hotel in that we stayed was lovely.", answers: ["The hotel in which we stayed was lovely.", "The hotel we stayed in was lovely."] },
        { prompt: "This is the house which I was born in it.", answers: ["This is the house which I was born in.", "This is the house I was born in."] },
        { prompt: "I have two brothers, both of them are older than me.", answers: ["I have two brothers, both of whom are older than me."] },
        { prompt: "The music which we listened was great.", answers: ["The music which we listened to was great.", "The music we listened to was great."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite in a formal style with preposition + whom/which." },
      items: [
        { prompt: "The man I was talking to is my boss.", answers: ["The man to whom I was talking is my boss."] },
        { prompt: "The house we lived in has been sold.", answers: ["The house in which we lived has been sold."] },
        { prompt: "The course I applied for is full.", answers: ["The course for which I applied is full."] },
        { prompt: "The people she works with are very kind.", answers: ["The people with whom she works are very kind."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["The", "man", "to", "whom", "I spoke", "was rude."] },
        { words: ["This", "is", "the", "bed", "I slept in."] },
        { words: ["He", "has", "ten", "books,", "most", "of which", "are novels."] },
        { words: ["The", "city", "in", "which", "she lives", "is huge."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The issue to which I am referring", "is the cost of housing."],
        ["The firm I used to work for", "went bankrupt."],
        ["We interviewed twenty candidates,", "none of whom was suitable."],
        ["The town where I grew up", "has changed a lot."],
        ["The problem we ran into", "was the lack of money."],
      ],
    },
  ],
})
