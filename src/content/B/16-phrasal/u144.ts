import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 144,
  title: "Phrasal verbs with up (2)",
  summary: { en: "Learn more phrasal verbs with up: break up, cheer up, fix up, tidy up, use up, keep up, catch up, mix up, hold up." },
  lesson: [
    {
      title: "Up = completely, improve",
      en: "Up can mean doing something completely or improving a situation.",
      table: [
        ["Phrasal verb", "Meaning"],
        ["use up", "use all of something"],
        ["tidy up / clean up", "make a place tidy"],
        ["cheer up", "become or make happier"],
        ["fix up / do up", "repair and improve (a house)"],
        ["wrap up", "wrap completely; finish"],
      ],
      examples: [
        { en: "We’ve used up all the paper." },
        { en: "Please tidy up your room." },
        { en: "Cheer up! It isn’t that bad." },
        { en: "They bought an old house and did it up." },
      ],
    },
    {
      title: "Up = relationships, speed, delays",
      en: "Break up = end a relationship. Keep up (with) = go at the same speed. Catch up (with) = reach the same level after being behind. Mix up = confuse two things. Hold up = delay. Put up with = tolerate.",
      examples: [
        { en: "Tom and Lisa have broken up." },
        { en: "Slow down! I can’t keep up with you." },
        { en: "I missed a week of school, so I need to catch up." },
        { en: "I always mix up the twins’ names." },
        { en: "Sorry I’m late — I was held up in traffic." },
        { en: "I can’t put up with this noise any longer." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a phrasal verb with up in the correct form." },
      items: [
        { prompt: "We’ve ___ up all the milk.", blanks: [["used"]] },
        { prompt: "She ___ up with her boyfriend last week.", blanks: [["broke"]] },
        { prompt: "I was ___ up in a meeting, so I couldn’t call.", blanks: [["held"]] },
        { prompt: "You walk too fast. I can’t ___ up with you.", blanks: [["keep"]] },
        { prompt: "I always ___ up “affect” and “effect”.", blanks: [["mix"]] },
        { prompt: "The kids ___ up the toys before bed.", blanks: [["tidied"]] },
        { prompt: "I was away for two weeks and now I have to ___ up on my work.", blanks: [["catch"]] },
        { prompt: "She looked sad, so we tried to ___ her up.", blanks: [["cheer"]] },
        { prompt: "How do you ___ up with such noisy neighbours?", blanks: [["put"]] },
        { prompt: "They ___ up the old cottage and sold it.", blanks: [["did", "fixed"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I can’t ___ his rude behaviour any longer.", options: ["put up", "put up with", "put on with", "put off with"], answer: 1 },
        { prompt: "After the party, we had to ___ the kitchen.", options: ["clean on", "clean up", "clean off", "clean out up"], answer: 1 },
        { prompt: "The flight was ___ by bad weather.", options: ["held on", "held up", "held off", "held out"], answer: 1 },
        { prompt: "Sorry, I ___ your name ___ with someone else’s.", options: ["mixed / out", "mixed / up", "took / up", "made / up"], answer: 1 },
        { prompt: "They ___ after five years together.", options: ["broke out", "broke up", "broke down", "broke off up"], answer: 1 },
        { prompt: "She ___ all her money on holiday.", options: ["used off", "used up", "used out", "used on"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I can’t put up this noise.", answers: ["I can’t put up with this noise."] },
        { prompt: "They broke down after ten years. (ended their relationship)", answers: ["They broke up after ten years."] },
        { prompt: "Cheer on! Things will get better.", answers: ["Cheer up! Things will get better."] },
        { prompt: "I need to catch up to my homework.", answers: ["I need to catch up on my homework."] },
        { prompt: "We used down all the paper.", answers: ["We used up all the paper."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using a phrasal verb with up." },
      items: [
        { prompt: "The traffic delayed us. (held)", answers: ["We were held up by the traffic.", "The traffic held us up."] },
        { prompt: "I confused the two dates. (mixed)", answers: ["I mixed up the two dates.", "I mixed the two dates up."] },
        { prompt: "I can’t tolerate his jokes. (put)", answers: ["I can’t put up with his jokes."] },
        { prompt: "They ended their relationship. (broke)", answers: ["They broke up."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Please", "tidy", "up", "your", "room."] },
        { words: ["I", "can’t", "keep", "up", "with you."] },
        { words: ["They", "did", "up", "an", "old farmhouse."] },
        { words: ["We", "were", "held", "up", "at the border."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the phrasal verbs with their meanings." },
      pairs: [
        ["put up with", "tolerate"],
        ["catch up", "reach the same level as others"],
        ["hold up", "delay"],
        ["break up", "end a relationship"],
        ["use up", "finish a supply completely"],
      ],
    },
  ],
})
