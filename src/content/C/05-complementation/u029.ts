import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 29,
  title: "Verbs with two objects",
  summary: { en: "Use verbs with two objects (give her a book / give a book to her), and verbs that only allow one pattern (explain, describe, suggest)." },
  lesson: [
    {
      title: "Two objects: two patterns",
      en: "Verbs such as give, send, lend, show, offer, tell, bring, buy, make can have an indirect object (usually a person) and a direct object (a thing). We can use verb + indirect object + direct object, or verb + direct object + to/for + indirect object.",
      table: [
        ["Indirect + direct", "Direct + to / for + indirect"],
        ["She gave me a present.", "She gave a present to me."],
        ["I’ll send you the details.", "I’ll send the details to you."],
        ["He bought his wife some flowers.", "He bought some flowers for his wife."],
      ],
      examples: [
        { en: "We use to with give, lend, offer, send, show, teach, tell, and for with buy, find, make, get, keep, save." },
        { en: "We prefer to put new or longer information at the end: She gave the money to a homeless man she met on the street." },
        { en: "With pronouns as direct objects, use to/for: Give it to me. (not Give me it, which is informal)" },
      ],
    },
    {
      title: "Verbs with only one pattern",
      en: "Some verbs cannot take the indirect object directly after the verb: explain, describe, suggest, announce, introduce, report, say, mention, propose. We must use to + person.",
      examples: [
        { en: "Can you explain the problem to me? (not explain me the problem)" },
        { en: "She described the man to the police." },
        { en: "He suggested a new idea to us." },
        { en: "Let me introduce you to my sister." },
        { en: "Some verbs take two objects but no to-pattern: The repairs cost us a fortune. / I envy you your freedom." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with to or for." },
      items: [
        { prompt: "Could you pass the salt ___ me?", blanks: [["to"]] },
        { prompt: "I bought a new scarf ___ my mother.", blanks: [["for"]] },
        { prompt: "She explained the rules ___ the new players.", blanks: [["to"]] },
        { prompt: "He made a cake ___ his daughter’s birthday.", blanks: [["for"]] },
        { prompt: "Can you describe the thief ___ us?", blanks: [["to"]] },
        { prompt: "I sent an email ___ the manager.", blanks: [["to"]] },
        { prompt: "Could you save a seat ___ me?", blanks: [["for"]] },
        { prompt: "She suggested a good restaurant ___ us.", blanks: [["to"]] },
        { prompt: "I’ll get a coffee ___ you.", blanks: [["for"]] },
        { prompt: "The teacher announced the results ___ the class.", blanks: [["to"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct sentence." },
      items: [
        { prompt: "Which sentence is correct?", options: ["Can you explain me this word?", "Can you explain this word to me?", "Can you explain to me word this?", "Can you explain this word me?"], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["She described me the house.", "She described the house to me.", "She described for me the house to.", "She described the house me."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["He lent to me his car.", "He lent me his car.", "He lent me to his car.", "He lent his car me."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["I bought to her a present.", "I bought her a present.", "I bought a present to her.", "I bought her for a present."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["Let me introduce you my friend.", "Let me introduce you to my friend.", "Let me introduce my friend you.", "Let me introduce to you my friend to."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["The trip cost to us a lot of money.", "The trip cost us a lot of money.", "The trip cost a lot of money to us.", "The trip cost for us a lot of money."], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Could you explain me how this works?", answers: ["Could you explain to me how this works?", "Could you explain how this works to me?"] },
        { prompt: "He suggested me a good book.", answers: ["He suggested a good book to me."] },
        { prompt: "She bought a ticket to me.", answers: ["She bought a ticket for me.", "She bought me a ticket."] },
        { prompt: "Give me it, please.", answers: ["Give it to me, please."] },
        { prompt: "I described him the problem.", answers: ["I described the problem to him."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite the sentence using the other pattern." },
      items: [
        { prompt: "She showed us her photos.", answers: ["She showed her photos to us."] },
        { prompt: "I made a sandwich for my brother.", answers: ["I made my brother a sandwich."] },
        { prompt: "They offered the job to Kate.", answers: ["They offered Kate the job."] },
        { prompt: "He sent his parents a postcard.", answers: ["He sent a postcard to his parents."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She", "told", "us", "a", "funny story."] },
        { words: ["Can", "you", "lend", "me", "some money?"] },
        { words: ["He", "explained", "the", "plan", "to the team."] },
        { words: ["I’ll", "buy", "you", "a", "drink."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Could you explain", "the instructions to me?"],
        ["She taught", "the children a song."],
        ["I bought", "a gift for my teacher."],
        ["He described", "the accident to the police."],
        ["They offered", "him a better salary."],
      ],
    },
  ],
})
