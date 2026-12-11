import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 63,
  title: "Do so; such",
  summary: { en: "Use do so, do it and do that to replace verb phrases, and such to refer back to a type of thing or person." },
  lesson: [
    {
      title: "Do so, do it, do that",
      en: "To avoid repeating a verb phrase, we can use do so (formal), do it or do that. Do it and do that usually refer to a specific, deliberate action; do that adds emphasis or contrast.",
      table: [
        ["Form", "Example"],
        ["do so (formal)", "The police asked him to stop the car, and he did so."],
        ["do it", "“I need to fix the tap.” “I’ll do it for you.”"],
        ["do that", "“He shouted at the teacher.” “Why did he do that?”"],
      ],
      examples: [
        { en: "Do so is mostly used with actions, not states: I like jazz, and so does she. (not and she does so)" },
        { en: "After modals and to, we can use do so: She promised to call, but she didn’t do so." },
      ],
    },
    {
      title: "Such",
      en: "Such (= like this / of this type) refers back to a type of thing or person already mentioned. Such + a/an + singular noun; such + plural or uncountable noun. In formal English, such can be used alone: Such is life.",
      examples: [
        { en: "I didn’t say anything rude. I would never say such a thing." },
        { en: "The museum has paintings, sculptures and other such works." },
        { en: "Such behaviour is unacceptable." },
        { en: "As such = in that role / in the exact sense: He is the manager and, as such, he is responsible." },
        { en: "Such as introduces examples: fruits such as apples and pears." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with do so, do it, do that or such." },
      items: [
        { prompt: "I asked him to leave, and he finally ___.", blanks: [["did so", "did it"]] },
        { prompt: "“Who broke the window?” “Tom ___.”", blanks: [["did it"]] },
        { prompt: "I’ve never heard ___ a ridiculous story.", blanks: [["such"]] },
        { prompt: "You can apply online. If you wish to ___, visit our website.", blanks: [["do so"]] },
        { prompt: "“She called me a liar!” “Why would she ___?”", blanks: [["do that"]] },
        { prompt: "There’s no ___ thing as a free lunch.", blanks: [["such"]] },
        { prompt: "Please hand in your forms. Those who have not ___ must do so today.", blanks: [["done so"]] },
        { prompt: "I love sports ___ as tennis and golf.", blanks: [["such"]] },
        { prompt: "___ was the noise that we couldn’t sleep.", blanks: [["Such"]] },
        { prompt: "I’ll tidy the kitchen. Don’t worry, I’ll ___.", blanks: [["do it"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I wanted to apologise but didn’t have the chance to ___.", options: ["so", "do so", "such", "make so"], answer: 1 },
        { prompt: "I’ve never seen ___ beautiful flowers.", options: ["such a", "such", "so", "so much"], answer: 1 },
        { prompt: "Who would ___ a terrible thing?", options: ["do so", "do such", "do it so", "so do"], answer: 1 },
        { prompt: "He’s a doctor and, ___, he must keep secrets.", options: ["such", "as such", "such as", "so such"], answer: 1 },
        { prompt: "She was asked to resign, but she refused to ___.", options: ["so", "do so", "do such", "make so"], answer: 1 },
        { prompt: "I like animals ___ cats and dogs.", options: ["as such", "such as", "so as", "such"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I’ve never seen a such big house.", answers: ["I’ve never seen such a big house."] },
        { prompt: "He promised to help, but he didn’t make so.", answers: ["He promised to help, but he didn’t do so."] },
        { prompt: "I like jazz and she does so.", answers: ["I like jazz and so does she."] },
        { prompt: "Such like behaviour is not allowed.", answers: ["Such behaviour is not allowed."] },
        { prompt: "I enjoy sports such like swimming.", answers: ["I enjoy sports such as swimming."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using do so or such." },
      items: [
        { prompt: "You may leave early if you want to leave early. (do so)", answers: ["You may leave early if you want to do so.", "You may leave early if you wish to do so."] },
        { prompt: "I would never say a thing like that. (such)", answers: ["I would never say such a thing."] },
        { prompt: "Behaviour of this kind will not be tolerated. (Such)", answers: ["Such behaviour will not be tolerated."] },
        { prompt: "They asked me to sign it, and I signed it. (did so)", answers: ["They asked me to sign it, and I did so."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I’d", "never", "do", "such", "a thing."] },
        { words: ["He", "was", "told", "to stop,", "and he did so."] },
        { words: ["Such", "is", "life."] },
        { words: ["Why", "did", "you", "do", "that?"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Students may use dictionaries,", "but they are not required to do so."],
        ["I would never tell such", "a lie."],
        ["She is the team leader and, as such,", "she has to make the decisions."],
        ["“Someone painted the wall red.”", "“Who would do that?”"],
        ["I like spicy dishes such as", "curry and chilli."],
      ],
    },
  ],
})
