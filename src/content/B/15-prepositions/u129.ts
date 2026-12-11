import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 129,
  title: "Noun + preposition: reason for, cause of",
  summary: { en: "Learn which preposition follows common nouns: a reason for, a cause of, an increase in, a solution to, a relationship with." },
  lesson: [
    {
      title: "Noun + for, of, in",
      en: "Many nouns are followed by a particular preposition. It is best to learn them together.",
      table: [
        ["Noun + for", "Noun + of", "Noun + in"],
        ["a reason for", "a cause of", "an increase / a decrease in"],
        ["a demand / a need for", "a picture / a photo of", "a rise / a fall in"],
        ["a cheque for (100 euros)", "an advantage / a disadvantage of", "a change in"],
      ],
      examples: [
        { en: "What was the reason for the delay?" },
        { en: "Nobody knows the cause of the fire." },
        { en: "There has been an increase in prices." },
        { en: "But: There are many advantages in living alone. / The advantage of living alone is…" },
      ],
    },
    {
      title: "Noun + to, with, between",
      en: "Other nouns take to, with or between.",
      table: [
        ["Noun + to", "Noun + with / between"],
        ["a solution / an answer to", "a relationship / a connection with"],
        ["a key to", "contact with"],
        ["an invitation to", "a difference between"],
        ["a reaction / an attitude to", "a connection between"],
      ],
      examples: [
        { en: "Is there a solution to this problem?" },
        { en: "Her relationship with her brother is good." },
        { en: "What’s the difference between these two words?" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the correct preposition." },
      items: [
        { prompt: "Is there any reason ___ his behaviour?", blanks: [["for"]] },
        { prompt: "The police are trying to find the cause ___ the accident.", blanks: [["of"]] },
        { prompt: "There has been a big increase ___ the number of tourists.", blanks: [["in"]] },
        { prompt: "I didn’t get an invitation ___ the wedding.", blanks: [["to"]] },
        { prompt: "Do you know the answer ___ this question?", blanks: [["to"]] },
        { prompt: "What’s the difference ___ a crocodile and an alligator?", blanks: [["between"]] },
        { prompt: "She has a good relationship ___ her boss.", blanks: [["with"]] },
        { prompt: "There’s a growing demand ___ electric cars.", blanks: [["for"]] },
        { prompt: "Have you got a photo ___ your family?", blanks: [["of"]] },
        { prompt: "I’ve lost the key ___ the front door.", blanks: [["to", "for"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "There’s no need ___ worry.", options: ["of", "for", "to", "with"], answer: 1 },
        { prompt: "What was her reaction ___ the news?", options: ["of", "to", "for", "with"], answer: 1 },
        { prompt: "I don’t see any connection ___ the two events.", options: ["of", "between", "from", "with them"], answer: 1 },
        { prompt: "There has been a fall ___ unemployment.", options: ["of", "in", "for", "to"], answer: 1 },
        { prompt: "The main advantage ___ the plan is the price.", options: ["for", "of", "in", "to"], answer: 1 },
        { prompt: "I have no contact ___ him any more.", options: ["to", "with", "of", "for"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "What is the reason of your visit?", answers: ["What is the reason for your visit?"] },
        { prompt: "There is a solution for every problem.", answers: ["There is a solution to every problem."] },
        { prompt: "We noticed a big change of the weather.", answers: ["We noticed a big change in the weather."] },
        { prompt: "I don’t understand the difference of these words.", answers: ["I don’t understand the difference between these words."] },
        { prompt: "He wrote a cheque of 500 euros.", answers: ["He wrote a cheque for 500 euros."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the noun in brackets + preposition." },
      items: [
        { prompt: "Why did the train arrive late? (the reason)", answers: ["What was the reason for the late train?", "What was the reason for the delay?"] },
        { prompt: "Prices have gone up. (increase)", answers: ["There has been an increase in prices."] },
        { prompt: "How did she react to the decision? (reaction)", answers: ["What was her reaction to the decision?"] },
        { prompt: "What caused the problem? (the cause)", answers: ["What was the cause of the problem?"] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Is", "there", "an", "answer", "to this question?"] },
        { words: ["She", "has", "a", "good", "relationship", "with her parents."] },
        { words: ["There’s", "a", "big", "demand", "for nurses."] },
        { words: ["What’s", "the", "cause", "of", "the delay?"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["There’s been a rise", "in crime in the area."],
        ["We need a solution", "to the traffic problem."],
        ["I got an invitation", "to their party."],
        ["There’s no connection", "between the two cases."],
        ["There is a great need", "for more teachers."],
      ],
    },
  ],
})
