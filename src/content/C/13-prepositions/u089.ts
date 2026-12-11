import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 89,
  title: "Between or among?",
  summary: { en: "Distinguish between (separate individual items, usually two) and among (part of a group or mass), with fixed uses." },
  lesson: [
    {
      title: "Between and among",
      en: "We use between when we see people or things as separate individuals, usually two, but also more when they are clearly separate. We use among when we see them as part of a group or mass, without considering individuals.",
      table: [
        ["between", "among"],
        ["The house is between the bank and the school.", "The house is hidden among the trees."],
        ["Switzerland is between France, Germany, Italy and Austria.", "She was among the best students in the class."],
        ["Divide the money between the two of you.", "Divide the money among the whole team."],
      ],
      examples: [
        { en: "Among = one of: Paris is among the most beautiful cities in the world." },
        { en: "Among is also used for “in a group”: There was disagreement among the members." },
      ],
    },
    {
      title: "Fixed uses of between",
      en: "We always use between for differences, relationships, choices and agreements, and for time and numbers.",
      examples: [
        { en: "What’s the difference between a frog and a toad?" },
        { en: "There’s a strong relationship between diet and health." },
        { en: "The museum is closed between 1 and 2 p.m." },
        { en: "The price is between 50 and 60 euros." },
        { en: "Between you and me (= secretly), I think she’s wrong." },
        { en: "Amongst is a less common, more formal form of among." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with between or among." },
      items: [
        { prompt: "The ball landed ___ the two goalposts.", blanks: [["between"]] },
        { prompt: "She found the letter ___ a pile of old papers.", blanks: [["among", "amongst"]] },
        { prompt: "What’s the difference ___ these two words?", blanks: [["between"]] },
        { prompt: "The shop is closed ___ 12 and 1 o’clock.", blanks: [["between"]] },
        { prompt: "He was ___ the first people to arrive.", blanks: [["among", "amongst"]] },
        { prompt: "There’s a lot of anger ___ the workers.", blanks: [["among", "amongst"]] },
        { prompt: "The treaty ___ the three countries was signed yesterday.", blanks: [["between"]] },
        { prompt: "I sat ___ my mother and my sister.", blanks: [["between"]] },
        { prompt: "The money was shared ___ all the villagers.", blanks: [["among", "amongst", "between"]] },
        { prompt: "___ you and me, I don’t like the new boss.", blanks: [["Between"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "Luxembourg is situated ___ France, Germany and Belgium.", options: ["among", "between", "through", "amongst all"], answer: 1 },
        { prompt: "The cottage was hidden ___ the trees.", options: ["between", "among", "along", "through"], answer: 1 },
        { prompt: "Choose ___ the red and the blue one.", options: ["among", "between", "from among", "amongst"], answer: 1 },
        { prompt: "Unemployment is high ___ young people.", options: ["between", "among", "along", "across"], answer: 1 },
        { prompt: "There’s a close link ___ smoking and cancer.", options: ["among", "between", "amongst", "along"], answer: 1 },
        { prompt: "She is ___ the best doctors in the country.", options: ["between", "among", "along", "through"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "The child was standing among his parents.", answers: ["The child was standing between his parents."] },
        { prompt: "What is the difference among the two plans?", answers: ["What is the difference between the two plans?"] },
        { prompt: "The village is between the mountains, hidden away.", answers: ["The village is among the mountains, hidden away."] },
        { prompt: "She is between the most famous singers in the world.", answers: ["She is among the most famous singers in the world."] },
        { prompt: "The meeting is among 2 and 4 p.m.", answers: ["The meeting is between 2 and 4 p.m."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using between or among." },
      items: [
        { prompt: "She is one of the top students. (among)", answers: ["She is among the top students."] },
        { prompt: "The bank is on one side of me and the school on the other. (between)", answers: ["I am between the bank and the school."] },
        { prompt: "The price is somewhere from 20 to 30 euros. (between)", answers: ["The price is between 20 and 30 euros."] },
        { prompt: "Many voters are unhappy. (among)", answers: ["There is unhappiness among voters.", "There is a lot of unhappiness among voters."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She", "sat", "between", "her", "two sons."] },
        { words: ["He", "was", "among", "the", "survivors."] },
        { words: ["The", "shop", "is", "closed", "between 1 and 2."] },
        { words: ["There’s", "a", "link", "between", "sleep and health."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The town lies between", "two large lakes."],
        ["I found my ring among", "the sand on the beach."],
        ["There is great excitement among", "the fans."],
        ["You have to choose between", "the cake and the ice cream."],
        ["This secret is just between", "you and me."],
      ],
    },
  ],
})
