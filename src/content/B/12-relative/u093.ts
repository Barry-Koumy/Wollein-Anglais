import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 93,
  title: "Relative clauses (2): leaving out the relative pronoun",
  summary: { en: "Leave out who/that/which when it is the object of the relative clause; keep it when it is the subject." },
  lesson: [
    {
      title: "Object of the clause: you can leave it out",
      en: "When who/that/which is the object of the verb in the relative clause, we can leave it out. When it is the subject, we must keep it.",
      table: [
        ["Subject (keep it)", "Object (can leave it out)"],
        ["The woman who lives next door…", "The woman (who) I met yesterday…"],
        ["The film that won the prize…", "The film (that) we watched…"],
      ],
      examples: [
        { en: "Did you find the keys (that) you lost?" },
        { en: "The man (who) I wanted to see was out." },
        { en: "The man who wanted to see me was out. (who is the subject — keep it)" },
      ],
    },
    {
      title: "Prepositions at the end",
      en: "In relative clauses we often put the preposition at the end, and usually leave out the pronoun. In formal English the preposition can go before which/whom.",
      examples: [
        { en: "The man (who) I was talking to is my boss." },
        { en: "This is the house (that) I grew up in." },
        { en: "Formal: the subject about which we spoke." },
        { en: "Note: what = the thing that: What you need is a holiday. (not that you need)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with who/that/which if necessary; if not necessary, type – or 0." },
      items: [
        { prompt: "The man ___ I met yesterday is a pilot.", blanks: [["–", "-", "0", "x", "who", "that"]] },
        { prompt: "The man ___ lives next door is a pilot.", blanks: [["who", "that"]] },
        { prompt: "The cake ___ you made was delicious.", blanks: [["–", "-", "0", "x", "which", "that"]] },
        { prompt: "I can’t find the shoes ___ were in the hall.", blanks: [["which", "that"]] },
        { prompt: "The people ___ we visited were very kind.", blanks: [["–", "-", "0", "x", "who", "that"]] },
        { prompt: "The bus ___ stops here goes to the zoo.", blanks: [["which", "that"]] },
        { prompt: "Is this the book ___ you were looking for?", blanks: [["–", "-", "0", "x", "which", "that"]] },
        { prompt: "The girl ___ won the race is only twelve.", blanks: [["who", "that"]] },
        { prompt: "Everything ___ she said was true.", blanks: [["–", "-", "0", "x", "that"]] },
        { prompt: "The song ___ we listened to was beautiful.", blanks: [["–", "-", "0", "x", "which", "that"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct sentence." },
      items: [
        { prompt: "Which sentence is correct?", options: ["The man I spoke to him was rude.", "The man I spoke to was rude.", "The man to I spoke was rude.", "The man spoke to me was rude."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["The bag you were looking for it is here.", "The bag you were looking for is here.", "The bag which you looking for is here.", "The bag was looking for is here."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["The person phoned you was Tom.", "The person who phoned you was Tom.", "The person phoned was you Tom.", "The person whom phoned you was Tom."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["That’s the house I was born in it.", "That’s the house I was born in.", "That’s the house which I born in.", "That’s the house was I born."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["I didn’t like that she said.", "I didn’t like what she said.", "I didn’t like which she said.", "I didn’t like who she said."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["The film we saw it was great.", "The film we saw was great.", "The film saw we was great.", "The film what we saw was great."], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "The song that we listened to it was lovely.", answers: ["The song that we listened to was lovely.", "The song we listened to was lovely."] },
        { prompt: "The woman I talked was very helpful.", answers: ["The woman I talked to was very helpful.", "The woman who I talked to was very helpful."] },
        { prompt: "The car crashed was mine.", answers: ["The car that crashed was mine.", "The car which crashed was mine."] },
        { prompt: "That you need is a good rest.", answers: ["What you need is a good rest."] },
        { prompt: "The people with who I work are friendly.", answers: ["The people with whom I work are friendly.", "The people I work with are friendly."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Join the sentences without who/that/which." },
      items: [
        { prompt: "I bought a phone. It doesn’t work. (The phone…)", answers: ["The phone I bought doesn’t work."] },
        { prompt: "We met some people. They were from Chile. (The people…)", answers: ["The people we met were from Chile."] },
        { prompt: "You recommended a restaurant. It was closed. (The restaurant…)", answers: ["The restaurant you recommended was closed."] },
        { prompt: "I was waiting for a bus. It was late. (The bus…)", answers: ["The bus I was waiting for was late."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["The", "film", "we", "saw", "was", "boring."] },
        { words: ["Is", "this", "the", "key", "you", "lost?"] },
        { words: ["The", "man", "I", "work", "with", "is French."] },
        { words: ["What", "I", "need", "is", "a coffee."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The hotel we stayed at", "was right on the beach."],
        ["The person you should talk to", "is the manager."],
        ["What I don’t understand", "is why she left."],
        ["The present you gave me", "is perfect."],
        ["The friends I went with", "had a great time."],
      ],
    },
  ],
})
