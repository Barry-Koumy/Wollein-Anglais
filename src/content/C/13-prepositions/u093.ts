import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 93,
  title: "Prepositions after nouns",
  summary: { en: "Learn nouns followed by particular prepositions: increase in, demand for, cause of, effect on, solution to, attitude towards, lack of, advantage of/over." },
  lesson: [
    {
      title: "Noun + preposition",
      en: "Many nouns are followed by a particular preposition. Some nouns related to verbs take a different preposition from the verb (or no preposition): discuss something → a discussion about something; affect → effect on.",
      table: [
        ["Preposition", "Nouns"],
        ["in", "increase, rise, decrease, fall, change, interest, decline"],
        ["for", "demand, need, reason, cure, respect, admiration, responsibility"],
        ["of", "cause, lack, example, knowledge, advantage, fear, awareness"],
        ["on", "effect, influence, impact, ban, tax, attack, emphasis"],
        ["to", "solution, answer, key, reaction, threat, damage, approach"],
        ["with / between", "contact, problem, relationship (with) / difference, link (between)"],
      ],
      examples: [
        { en: "There has been a sharp increase in crime." },
        { en: "The lack of rain is causing problems." },
        { en: "The new law will have a big impact on small businesses." },
      ],
    },
    {
      title: "Same noun, different prepositions",
      en: "Some nouns can take different prepositions with different meanings.",
      examples: [
        { en: "an advantage of the plan (a good point of it) / an advantage over competitors (something that makes you better)" },
        { en: "an attitude to / towards something" },
        { en: "a rise in prices / a rise of 5% (the amount)" },
        { en: "a cheque for 100 euros (the amount) / a demand for cheaper housing" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the correct preposition." },
      items: [
        { prompt: "There has been a dramatic rise ___ the cost of living.", blanks: [["in"]] },
        { prompt: "Scientists are looking for a cure ___ the disease.", blanks: [["for"]] },
        { prompt: "What was the cause ___ the fire?", blanks: [["of"]] },
        { prompt: "Smoking has a negative effect ___ your health.", blanks: [["on"]] },
        { prompt: "There’s no easy solution ___ this problem.", blanks: [["to"]] },
        { prompt: "The main advantage ___ the new system is its speed.", blanks: [["of"]] },
        { prompt: "His attitude ___ his colleagues is very negative.", blanks: [["to", "towards"]] },
        { prompt: "There is a growing demand ___ organic food.", blanks: [["for"]] },
        { prompt: "The government has put a ban ___ smoking in public places.", blanks: [["on"]] },
        { prompt: "Prices have gone up by an increase ___ 10%.", blanks: [["of"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "There is a lack ___ affordable housing.", options: ["in", "of", "for", "on"], answer: 1 },
        { prompt: "Climate change is a serious threat ___ wildlife.", options: ["for", "to", "on", "of"], answer: 1 },
        { prompt: "What is the reason ___ the delay?", options: ["of", "for", "about", "to"], answer: 1 },
        { prompt: "I have a lot of respect ___ my teacher.", options: ["to", "for", "of", "on"], answer: 1 },
        { prompt: "Our team has an advantage ___ the others.", options: ["of", "over", "to", "for"], answer: 1 },
        { prompt: "The war had a terrible impact ___ the economy.", options: ["in", "on", "to", "for"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "There has been an increase of crime in the area.", answers: ["There has been an increase in crime in the area."] },
        { prompt: "The medicine had an immediate effect in him.", answers: ["The medicine had an immediate effect on him."] },
        { prompt: "We need a solution for this problem.", answers: ["We need a solution to this problem."] },
        { prompt: "What is the reason of his anger?", answers: ["What is the reason for his anger?"] },
        { prompt: "There’s a big demand of nurses.", answers: ["There’s a big demand for nurses."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the noun in brackets." },
      items: [
        { prompt: "Prices have risen sharply. (rise)", answers: ["There has been a sharp rise in prices."] },
        { prompt: "We don’t have enough money. (lack)", answers: ["There is a lack of money.", "We have a lack of money."] },
        { prompt: "Pollution affects health badly. (effect)", answers: ["Pollution has a bad effect on health."] },
        { prompt: "Why did you leave? (reason)", answers: ["What was your reason for leaving?", "What was the reason for leaving?"] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["There", "is", "a", "lack", "of evidence."] },
        { words: ["What", "is", "the", "cause", "of the problem?"] },
        { words: ["This", "has", "a", "huge", "impact", "on sales."] },
        { words: ["There’s", "no", "answer", "to", "that question."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["There has been a sharp fall", "in unemployment."],
        ["The key", "to success is hard work."],
        ["She has a great knowledge", "of ancient history."],
        ["There’s a strong link", "between diet and health."],
        ["The new tax", "on sugar will start in May."],
      ],
    },
  ],
})
