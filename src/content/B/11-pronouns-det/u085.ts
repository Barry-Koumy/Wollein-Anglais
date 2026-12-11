import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 85,
  title: "Some and any",
  summary: { en: "Use some in positive sentences and offers, any in negatives and questions, and any meaning “it doesn’t matter which”." },
  lesson: [
    {
      title: "Some and any: the basics",
      en: "We generally use some in positive sentences and any in negative sentences and questions. We use some in questions when we offer or ask for something, or expect the answer yes.",
      table: [
        ["some", "any"],
        ["I’ve got some money.", "I haven’t got any money."],
        ["Would you like some tea? (offer)", "Have you got any brothers?"],
        ["Can I have some water? (request)", "Is there any milk left?"],
      ],
      examples: [
        { en: "There are some letters for you." },
        { en: "We didn’t buy any bread." },
      ],
    },
    {
      title: "Any = it doesn’t matter which",
      en: "In positive sentences any can mean “it doesn’t matter which one / who / what”. Compounds work the same way: somebody / anybody, something / anything, somewhere / anywhere.",
      examples: [
        { en: "You can take any bus. They all go to the centre." },
        { en: "Come and see me any time." },
        { en: "She’ll talk to anybody." },
        { en: "If there are any problems, call me. (any after if)" },
        { en: "I didn’t see anyone. / I saw someone in the garden." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with some, any, someone, anyone, something or anything." },
      items: [
        { prompt: "I need ___ help with my homework.", blanks: [["some"]] },
        { prompt: "There isn’t ___ coffee left.", blanks: [["any"]] },
        { prompt: "Would you like ___ cake?", blanks: [["some"]] },
        { prompt: "Did you buy ___ eggs?", blanks: [["any"]] },
        { prompt: "___ is knocking at the door.", blanks: [["Someone", "Somebody"]] },
        { prompt: "I can’t see ___ in the dark.", blanks: [["anything", "anyone", "anybody"]] },
        { prompt: "You can sit ___ where you like.", blanks: [["any", "anywhere"]] },
        { prompt: "Is there ___ I can do to help?", blanks: [["anything"]] },
        { prompt: "If you have ___ questions, just ask.", blanks: [["any"]] },
        { prompt: "I’d like ___ to drink, please.", blanks: [["something"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "Can I have ___ water, please?", options: ["any", "some", "no", "anything"], answer: 1 },
        { prompt: "I didn’t meet ___ interesting.", options: ["someone", "anyone", "no one", "somebody"], answer: 1 },
        { prompt: "You can choose ___ colour you like.", options: ["some", "any", "no", "something"], answer: 1 },
        { prompt: "Has ___ seen my glasses?", options: ["someone", "anyone", "somebody else’s", "no one"], answer: 1 },
        { prompt: "There’s ___ in my eye.", options: ["anything", "something", "nothing", "everything"], answer: 1 },
        { prompt: "We don’t have ___ plans for the weekend.", options: ["some", "any", "no", "none"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I haven’t got some money.", answers: ["I haven’t got any money.", "I have no money."] },
        { prompt: "Would you like any coffee? (offer)", answers: ["Would you like some coffee?"] },
        { prompt: "Is somebody here? I can’t see anybody. (genuine question)", answers: ["Is anybody here? I can’t see anybody.", "Is anyone here? I can’t see anybody."] },
        { prompt: "I didn’t say nothing.", answers: ["I didn’t say anything.", "I said nothing."] },
        { prompt: "There is any bread on the table.", answers: ["There is some bread on the table.", "There’s some bread on the table."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite the sentences as negatives." },
      items: [
        { prompt: "I bought some fruit.", answers: ["I didn’t buy any fruit."] },
        { prompt: "She saw someone in the garden.", answers: ["She didn’t see anyone in the garden.", "She didn’t see anybody in the garden."] },
        { prompt: "There are some chairs in the room.", answers: ["There aren’t any chairs in the room.", "There are no chairs in the room."] },
        { prompt: "He said something.", answers: ["He didn’t say anything."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Is", "there", "anything", "to eat?"] },
        { words: ["I", "don’t", "know", "anyone", "here."] },
        { words: ["Could", "I", "have", "some", "more?"] },
        { words: ["You", "can", "call", "me", "any time."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Would you like", "some more soup?"],
        ["I didn’t hear", "anything strange."],
        ["Take any book", "you like."],
        ["Somebody left", "their umbrella here."],
        ["If anyone calls,", "tell them I’m out."],
      ],
    },
  ],
})
