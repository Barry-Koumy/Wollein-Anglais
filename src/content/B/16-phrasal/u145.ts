import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 145,
  title: "Phrasal verbs with away and back",
  summary: { en: "Learn phrasal verbs with away and back: go away, run away, give away, put away, call back, pay back, take back, look back." },
  lesson: [
    {
      title: "Away = leave, remove",
      en: "Away often means leaving a place or removing something.",
      table: [
        ["Phrasal verb", "Meaning"],
        ["go away", "leave a place / go on holiday"],
        ["run away", "escape"],
        ["give away", "give something free"],
        ["put away", "put in its usual place"],
        ["throw away", "put in the rubbish"],
      ],
      examples: [
        { en: "Go away! I’m busy." },
        { en: "The dog ran away and we never found it." },
        { en: "She gave away all her old books." },
        { en: "Put your toys away, please." },
      ],
    },
    {
      title: "Back = return",
      en: "Back means returning: to a place, a state, or to the person who gave something.",
      table: [
        ["Phrasal verb", "Meaning"],
        ["come / go / get back", "return to a place"],
        ["call / phone back", "return a phone call"],
        ["pay back", "return money"],
        ["take back", "return something to a shop; withdraw your words"],
        ["look back (on)", "think about the past"],
      ],
      examples: [
        { en: "I’ll call you back in ten minutes." },
        { en: "When are you going to pay me back?" },
        { en: "I took the shoes back because they were too small." },
        { en: "I take back what I said. I was wrong." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with away or back." },
      items: [
        { prompt: "I’ll lend you the money if you pay me ___ next week.", blanks: [["back"]] },
        { prompt: "Please put your clothes ___.", blanks: [["away"]] },
        { prompt: "He was busy, so I said I’d call ___ later.", blanks: [["back"]] },
        { prompt: "We’re going ___ for the weekend.", blanks: [["away"]] },
        { prompt: "These shoes don’t fit. I’ll take them ___.", blanks: [["back"]] },
        { prompt: "The cat ran ___ when it saw the dog.", blanks: [["away"]] },
        { prompt: "She gave ___ her old bike to a neighbour.", blanks: [["away"]] },
        { prompt: "When do you get ___ from your trip?", blanks: [["back"]] },
        { prompt: "Don’t throw that ___ — it might be useful.", blanks: [["away"]] },
        { prompt: "When I look ___, I realise I was very lucky.", blanks: [["back"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I’m busy now. Can I ___ later?", options: ["call you away", "call you back", "call back you", "call away you"], answer: 1 },
        { prompt: "The boy ___ from home when he was 15.", options: ["ran back", "ran away", "ran off back", "ran out back"], answer: 1 },
        { prompt: "I lent him 50 euros and he never ___.", options: ["paid me away", "paid me back", "paid back me", "paid away me"], answer: 1 },
        { prompt: "I didn’t mean it. I ___ what I said.", options: ["take away", "take back", "give back", "put away"], answer: 1 },
        { prompt: "They are ___ millions of euros to charity.", options: ["giving back", "giving away", "putting away", "taking back"], answer: 1 },
        { prompt: "Put ___ and listen to me.", options: ["away your phone back", "your phone away", "your phone back", "back your phone"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Call back me when you can.", answers: ["Call me back when you can."] },
        { prompt: "He never paid away the money I lent him.", answers: ["He never paid back the money I lent him.", "He never paid the money back."] },
        { prompt: "Please put back your toys in the box. Put them where they belong.", answers: ["Please put away your toys in the box. Put them where they belong.", "Please put your toys away in the box. Put them where they belong."] },
        { prompt: "She ran back from the dangerous dog.", answers: ["She ran away from the dangerous dog."] },
        { prompt: "I gave back all my old clothes to charity.", answers: ["I gave away all my old clothes to charity."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using a phrasal verb with away or back." },
      items: [
        { prompt: "Return my call, please. (call)", answers: ["Call me back, please.", "Please call me back."] },
        { prompt: "I returned the jacket to the shop. (took)", answers: ["I took the jacket back to the shop.", "I took back the jacket."] },
        { prompt: "She escaped from the prison. (ran)", answers: ["She ran away from the prison."] },
        { prompt: "I put the plates in the cupboard. (put)", answers: ["I put the plates away.", "I put away the plates."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I’ll", "call", "you", "back", "tomorrow."] },
        { words: ["Please", "go", "away", "and leave me alone."] },
        { words: ["He", "paid", "me", "back", "at last."] },
        { words: ["She", "put", "the", "dishes", "away."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the phrasal verbs with their meanings." },
      pairs: [
        ["give away", "give something for free"],
        ["pay back", "return borrowed money"],
        ["run away", "escape from a place"],
        ["look back", "think about the past"],
        ["take back", "return something to a shop"],
      ],
    },
  ],
})
