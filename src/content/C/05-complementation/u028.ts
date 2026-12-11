import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 28,
  title: "Verbs, objects and complements",
  summary: { en: "Identify intransitive and transitive verbs, verbs that can be both, and verbs followed by object + complement (They elected her president)." },
  lesson: [
    {
      title: "Transitive and intransitive verbs",
      en: "Transitive verbs need an object (enjoy, describe, reach). Intransitive verbs have no object (arrive, happen, sleep). Many verbs can be both, sometimes with a change of meaning.",
      table: [
        ["Intransitive", "Transitive"],
        ["The door opened.", "She opened the door."],
        ["The ice melted.", "The sun melted the ice."],
        ["Prices have increased.", "They have increased prices."],
      ],
      examples: [
        { en: "I enjoyed the party. (not I enjoyed.) / I enjoyed myself." },
        { en: "We arrived at the station. (not arrived the station)" },
        { en: "Some transitive verbs need an object even when it is obvious: Did you reach the top? / Did you reach it?" },
      ],
    },
    {
      title: "Object + complement",
      en: "Some verbs are followed by an object + a complement (adjective or noun) that describes the object: call, consider, elect, find, keep, leave, make, name, prove, think.",
      examples: [
        { en: "They elected her president." },
        { en: "I found the film rather boring." },
        { en: "The news made him very happy." },
        { en: "Leave the door open, please." },
        { en: "We consider him (to be) the best candidate." },
      ],
    },
    {
      title: "Verbs with an object or a complement + preposition",
      en: "Some verbs need both an object and a prepositional phrase: put the keys on the table, lay the baby in the cot.",
      examples: [
        { en: "She put the book on the shelf. (not She put the book.)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a suitable verb in the correct form (arrive, find, happen, make, reach, elect, keep, leave, enjoy, increase)." },
      items: [
        { prompt: "The noise ___ it impossible to sleep.", blanks: [["made"]] },
        { prompt: "What time did you ___ at the hotel?", blanks: [["arrive"]] },
        { prompt: "The team ___ the final after a difficult season.", blanks: [["reached"]] },
        { prompt: "I ___ the exam surprisingly easy.", blanks: [["found"]] },
        { prompt: "They ___ him captain of the team.", blanks: [["elected", "made"]] },
        { prompt: "Something strange ___ last night.", blanks: [["happened"]] },
        { prompt: "Please ___ the windows closed.", blanks: [["keep"]] },
        { prompt: "We really ___ ourselves at the festival.", blanks: [["enjoyed"]] },
        { prompt: "The company has ___ its prices by 10%.", blanks: [["increased", "raised"]] },
        { prompt: "Don’t ___ the children alone in the house.", blanks: [["leave"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct sentence." },
      items: [
        { prompt: "Which sentence is correct?", options: ["We arrived the airport at six.", "We arrived at the airport at six.", "We arrived to the airport at six.", "We arrived airport at six."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["I really enjoyed at the concert.", "I really enjoyed the concert.", "I really enjoyed with the concert.", "I really enjoyed."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["The accident was happened at 3 p.m.", "The accident happened at 3 p.m.", "The accident happened it at 3 p.m.", "Happened the accident at 3 p.m."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["They named Maria the baby.", "They named the baby Maria.", "They named the baby as Maria to.", "The baby they named to Maria."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["She made happy him.", "She made him happy.", "She made him to be happy.", "She made happily him."], answer: 1 },
        { prompt: "Which sentence is correct?", options: ["He put on the table.", "He put the cup on the table.", "He put the cup.", "He put to the table the cup."], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I enjoyed very much.", answers: ["I enjoyed it very much.", "I enjoyed myself very much."] },
        { prompt: "We reached to the summit at noon.", answers: ["We reached the summit at noon."] },
        { prompt: "The film made me to cry.", answers: ["The film made me cry."] },
        { prompt: "They considered him as the best player.", answers: ["They considered him the best player.", "They considered him to be the best player."] },
        { prompt: "She discussed about the problem.", answers: ["She discussed the problem."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the verb in brackets with object + complement." },
      items: [
        { prompt: "I think the book is very interesting. (find)", answers: ["I find the book very interesting."] },
        { prompt: "The people chose her as their leader. (elect)", answers: ["The people elected her their leader.", "The people elected her leader."] },
        { prompt: "Don’t close the door. (leave)", answers: ["Leave the door open."] },
        { prompt: "The present caused her to feel happy. (make)", answers: ["The present made her happy."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["They", "named", "their", "son", "Leo."] },
        { words: ["I", "find", "the", "work", "very rewarding."] },
        { words: ["The", "news", "made", "everyone", "nervous."] },
        { words: ["Please", "keep", "the", "room", "tidy."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The ice melted", "in the sun."],
        ["The government has raised", "taxes again."],
        ["They appointed her", "head of department."],
        ["I consider him", "a close friend."],
        ["The long walk left us", "exhausted."],
      ],
    },
  ],
})
