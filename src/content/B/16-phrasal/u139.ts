import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 139,
  title: "More phrasal verbs with out",
  summary: { en: "Learn more phrasal verbs with out: find out, work out, run out, sort out, point out, turn out, break out, carry out." },
  lesson: [
    {
      title: "Out = not available, discover, solve",
      en: "Out often has the idea of finishing, discovering or solving something.",
      table: [
        ["Phrasal verb", "Meaning"],
        ["run out (of)", "have no more left"],
        ["find out", "discover information"],
        ["work out", "calculate, solve; exercise"],
        ["sort out", "organise, solve a problem"],
        ["figure out", "understand after thinking"],
      ],
      examples: [
        { en: "We’ve run out of bread." },
        { en: "I can’t work out the answer." },
        { en: "Did you find out what happened?" },
        { en: "He works out at the gym three times a week." },
      ],
    },
    {
      title: "Other common out verbs",
      en: "Point out = draw attention to. Turn out = happen in the end / be discovered. Break out = start suddenly (war, fire). Carry out = do, perform (a plan, an experiment). Leave out = not include. Stand out = be very noticeable.",
      examples: [
        { en: "She pointed out a mistake in my report." },
        { en: "The party turned out to be fun." },
        { en: "A fire broke out in the kitchen." },
        { en: "Scientists carried out a new study." },
        { en: "Don’t leave out any details." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a phrasal verb with out in the correct form." },
      items: [
        { prompt: "We’ve ___ out of sugar. Can you get some?", blanks: [["run"]] },
        { prompt: "I can’t ___ out how to use this machine.", blanks: [["work", "figure"]] },
        { prompt: "She ___ out that her neighbour was a famous actor.", blanks: [["found"]] },
        { prompt: "The war ___ out in 1939.", blanks: [["broke"]] },
        { prompt: "He ___ out several problems with my plan.", blanks: [["pointed"]] },
        { prompt: "The weather was bad, but it ___ out to be a lovely day.", blanks: [["turned"]] },
        { prompt: "The police are ___ out an investigation.", blanks: [["carrying"]] },
        { prompt: "Please don’t ___ me out! I want to come too.", blanks: [["leave"]] },
        { prompt: "Don’t worry, we’ll ___ out the problem together.", blanks: [["sort", "work"]] },
        { prompt: "Her red coat really ___ out in the crowd.", blanks: [["stood", "stands"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "Can you ___ what time the film starts?", options: ["find up", "find out", "find off", "find away"], answer: 1 },
        { prompt: "The printer has ___ of ink.", options: ["run off", "run out", "run up", "run away"], answer: 1 },
        { prompt: "The experiment was ___ by students.", options: ["carried on", "carried out", "carried off", "carried up"], answer: 1 },
        { prompt: "He ___ to be a really nice guy.", options: ["turned up", "turned out", "turned off", "turned on"], answer: 1 },
        { prompt: "A fight ___ outside the club.", options: ["broke off", "broke out", "broke up", "broke down"], answer: 1 },
        { prompt: "I can’t ___ this sum. Can you help?", options: ["work up", "work out", "work off", "work on"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "We have run out the milk.", answers: ["We have run out of milk.", "We have run out of the milk."] },
        { prompt: "I found up the truth yesterday.", answers: ["I found out the truth yesterday."] },
        { prompt: "She pointed up my mistakes.", answers: ["She pointed out my mistakes."] },
        { prompt: "The fire broke up at midnight.", answers: ["The fire broke out at midnight."] },
        { prompt: "Don’t leave off any names on the list.", answers: ["Don’t leave out any names on the list."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using a phrasal verb with out." },
      items: [
        { prompt: "There is no more coffee. (We’ve…)", answers: ["We’ve run out of coffee.", "We have run out of coffee."] },
        { prompt: "I discovered that he was lying. (I found…)", answers: ["I found out that he was lying."] },
        { prompt: "Can you solve this problem? (Can you sort…)", answers: ["Can you sort out this problem?", "Can you sort this problem out?"] },
        { prompt: "In the end, the film was very good. (The film turned…)", answers: ["The film turned out to be very good.", "The film turned out very good."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["We’ve", "run", "out", "of", "petrol."] },
        { words: ["I", "need", "to", "find", "out the truth."] },
        { words: ["The", "test", "turned", "out", "to be easy."] },
        { words: ["They", "carried", "out", "a", "survey."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the phrasal verbs with their meanings." },
      pairs: [
        ["point out", "draw attention to something"],
        ["break out", "start suddenly (a war, a fire)"],
        ["leave out", "not include"],
        ["carry out", "do or perform a task"],
        ["stand out", "be very easy to notice"],
      ],
    },
  ],
})
