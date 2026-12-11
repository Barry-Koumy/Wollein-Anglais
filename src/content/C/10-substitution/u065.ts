import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 65,
  title: "Leaving out to-infinitives",
  summary: { en: "Leave out the verb after to when the meaning is clear (I’d like to), and know when to keep to and when to drop it." },
  lesson: [
    {
      title: "Leaving out the infinitive after to",
      en: "To avoid repetition, we can use to alone instead of the full to-infinitive, after verbs like want, like, love, hate, hope, try, need, have, be going, used, ought.",
      examples: [
        { en: "“Are you coming to the party?” “I’d love to.”" },
        { en: "I didn’t want to go, but I had to." },
        { en: "You can borrow my car if you need to." },
        { en: "She doesn’t work as hard as she used to." },
        { en: "We keep be and have (as main verbs): “Are you a member?” “No, but I’d like to be.” / “Have you got a car?” “No, but I’d like to have one.”" },
      ],
    },
    {
      title: "Leaving out to altogether",
      en: "After want and like in clauses with if, when, what, where, as, we can leave out to completely. After some verbs (agree, promise, refuse, start, try) and adjectives (afraid, happy, willing) we can also leave out the whole to-infinitive.",
      table: [
        ["Keep to", "Leave out to"],
        ["I’d like to. (would like)", "Do whatever you like."],
        ["I don’t want to.", "Come when you want."],
        ["He promised to.", "He promised. (also possible)"],
      ],
      examples: [
        { en: "Not: I’d like. (would like needs to)" },
        { en: "“Can you help?” “I’ll try.” / “I’ll try to.”" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with to or – (no word: type – or 0)." },
      items: [
        { prompt: "“Would you like to come?” “Yes, I’d love ___.”", blanks: [["to"]] },
        { prompt: "You can stay as long as you want ___.", blanks: [["–", "-", "0", "x", "to"]] },
        { prompt: "I don’t smoke now, but I used ___.", blanks: [["to"]] },
        { prompt: "“Are you going to apply?” “I hope ___.”", blanks: [["to", "–", "-", "0"]] },
        { prompt: "I didn’t want to tell him, but I had ___.", blanks: [["to"]] },
        { prompt: "Take as many as you like ___.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "“Are you a vegetarian?” “No, but I’d like ___ be.”", blanks: [["to"]] },
        { prompt: "“Can you finish by Friday?” “I’ll try ___.”", blanks: [["to", "–", "-", "0"]] },
        { prompt: "She wanted to come, but she wasn’t able ___.", blanks: [["to"]] },
        { prompt: "Sit wherever you like ___.", blanks: [["–", "-", "0", "x"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "“Do you want to dance?” “I’d ___.”", options: ["love", "love to", "love it", "loving"], answer: 1 },
        { prompt: "I meant to call, but I forgot ___.", options: ["it", "to", "–", "to it"], answer: 1 },
        { prompt: "“Are you rich?” “No, but I’d like to ___.”", options: ["–", "be", "being", "to be"], answer: 1 },
        { prompt: "You don’t have to come if you don’t ___.", options: ["want", "want to", "want it", "wanting"], answer: 1 },
        { prompt: "“Did you go?” “No, I wasn’t allowed ___.”", options: ["–", "to", "it", "so"], answer: 1 },
        { prompt: "Leave whenever you ___.", options: ["like to it", "like", "like it to", "to like"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "“Will you come?” “I’d like.”", answers: ["“Will you come?” “I’d like to.”"] },
        { prompt: "I wanted to go, but I couldn’t to.", answers: ["I wanted to go, but I couldn’t."] },
        { prompt: "“Are you a teacher?” “No, but I’d like to.”", answers: ["“Are you a teacher?” “No, but I’d like to be.”"] },
        { prompt: "I don’t go out much now, but I used.", answers: ["I don’t go out much now, but I used to."] },
        { prompt: "Do whatever you like to it.", answers: ["Do whatever you like."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite to avoid repeating the verb." },
      items: [
        { prompt: "I didn’t want to work late, but I had to work late.", answers: ["I didn’t want to work late, but I had to."] },
        { prompt: "“Will you help me?” “I’d be happy to help you.”", answers: ["I’d be happy to."] },
        { prompt: "You can use my phone if you need to use my phone.", answers: ["You can use my phone if you need to."] },
        { prompt: "She doesn’t play tennis now, but she used to play tennis.", answers: ["She doesn’t play tennis now, but she used to."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I’d", "love", "to."] },
        { words: ["You", "don’t", "have", "to."] },
        { words: ["Come", "whenever", "you", "like."] },
        { words: ["I", "tried", "to,", "but", "I couldn’t."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["“Are you coming to the beach?”", "“I’d love to.”"],
        ["I don’t want to go,", "but I have to."],
        ["Have another biscuit", "if you want."],
        ["He doesn’t visit as often", "as he used to."],
        ["“Is she a doctor?”", "“No, but she’s training to be.”"],
      ],
    },
  ],
})
