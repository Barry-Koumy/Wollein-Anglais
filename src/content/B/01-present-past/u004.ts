import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 4,
  title: "Present continuous or present simple? (2): state verbs",
  summary: { en: "Some verbs describe states, not actions, and are not normally used in the continuous; others change meaning." },
  lesson: [
    {
      title: "State verbs",
      en: "Some verbs are normally used only in simple tenses because they describe states, not actions: like, love, hate, want, need, prefer, know, realise, believe, mean, understand, remember, belong, own, contain, consist, seem.",
      examples: [
        { en: "I don’t understand this sentence. (not I’m not understanding)" },
        { en: "Do you know that woman over there?" },
        { en: "This box contains old photos." },
        { en: "It seems that nobody is at home." },
      ],
    },
    {
      title: "Verbs with two meanings",
      en: "Some verbs have a state meaning (simple) and an action meaning (continuous): think, have, see, taste, smell, be.",
      table: [
        ["State (simple)", "Action (continuous)"],
        ["I think you’re right. (= believe)", "I’m thinking about my plans. (= considering)"],
        ["She has a car. (= owns)", "She’s having a shower. (= taking)"],
        ["I see what you mean. (= understand)", "I’m seeing the doctor tomorrow. (= meeting)"],
        ["This soup tastes good.", "He’s tasting the soup."],
        ["He’s selfish. (character)", "He’s being selfish. (behaviour now)"],
      ],
      examples: [
        { en: "Are you thinking of moving? / What do you think of my idea?" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Put the verb into the correct form, present simple or present continuous." },
      items: [
        { prompt: "I ___ (not / believe) a word he says.", blanks: [["don’t believe", "do not believe", "don't believe"]] },
        { prompt: "This bag ___ (belong) to my brother.", blanks: [["belongs"]] },
        { prompt: "Who ___ this car ___ (belong) to?", blanks: [["does"], ["belong"]] },
        { prompt: "I ___ (think) about changing my job.", blanks: [["am thinking", "’m thinking", "'m thinking"]] },
        { prompt: "I ___ (think) you should apologise.", blanks: [["think"]] },
        { prompt: "We ___ (have) a great time here!", blanks: [["are having", "’re having"]] },
        { prompt: "They ___ (have) three children.", blanks: [["have"]] },
        { prompt: "This cake ___ (taste) delicious.", blanks: [["tastes"]] },
        { prompt: "I ___ (need) some help with these bags.", blanks: [["need"]] },
        { prompt: "Why ___ you ___ (be) so unfriendly today? You’re not usually like this.", blanks: [["are"], ["being"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I ___ what you mean.", options: ["see", "am seeing", "sees", "seeing"], answer: 0 },
        { prompt: "Do you ___ my phone number?", options: ["remembering", "remember", "remembers", "are remember"], answer: 1 },
        { prompt: "She ___ her lawyer this afternoon.", options: ["sees", "is seeing", "see", "seeing"], answer: 1 },
        { prompt: "This book ___ to the library.", options: ["is belonging", "belongs", "belong", "belonging"], answer: 1 },
        { prompt: "What ___ of the new teacher?", options: ["are you thinking", "do you think", "you think", "think you"], answer: 1 },
        { prompt: "I ___ a terrible headache today.", options: ["am having", "have", "has", "having"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I’m knowing her very well.", answers: ["I know her very well."] },
        { prompt: "Are you wanting a drink?", answers: ["Do you want a drink?"] },
        { prompt: "This soup is tasting too salty.", answers: ["This soup tastes too salty."] },
        { prompt: "I’m not understanding the question.", answers: ["I don’t understand the question.", "I do not understand the question."] },
        { prompt: "He’s owning two flats in the city.", answers: ["He owns two flats in the city."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the verb in brackets in the correct form." },
      items: [
        { prompt: "In my opinion, it’s a good idea. (think)", answers: ["I think it’s a good idea.", "I think it is a good idea."] },
        { prompt: "She’s considering a trip to Japan. (think about)", answers: ["She’s thinking about a trip to Japan.", "She is thinking about a trip to Japan."] },
        { prompt: "The jar is full of coins. (contain)", answers: ["The jar contains coins."] },
        { prompt: "Tim is behaving very rudely at the moment. (be)", answers: ["Tim is being very rude.", "Tim’s being very rude."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "don’t", "remember", "his name."] },
        { words: ["What", "are", "you", "thinking", "about?"] },
        { words: ["Who", "does", "this umbrella", "belong", "to?"] },
        { words: ["The kitchen", "smells", "of fresh bread."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence with its meaning." },
      pairs: [
        ["I’m having lunch.", "I’m eating it now."],
        ["I have a bike.", "I own one."],
        ["I think so.", "That is my opinion."],
        ["I’m thinking.", "My mind is working on it."],
        ["I’m seeing Jo tonight.", "I have arranged to meet her."],
      ],
    },
  ],
})
