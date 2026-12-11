import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 67,
  title: "Gradable and non-gradable adjectives (1)",
  summary: { en: "Distinguish gradable adjectives (cold, big) from non-gradable ones (freezing, enormous, unique) and use the right intensifiers." },
  lesson: [
    {
      title: "Gradable and non-gradable adjectives",
      en: "Gradable adjectives describe qualities that can be more or less (hot, big, tired, interesting). Non-gradable adjectives describe extreme qualities (boiling, huge, exhausted, fascinating) or absolute categories (dead, married, unique, impossible, perfect).",
      table: [
        ["Gradable", "Extreme (non-gradable)"],
        ["cold", "freezing"],
        ["big", "enormous / huge"],
        ["tired", "exhausted"],
        ["good", "excellent / fantastic"],
        ["bad", "awful / terrible"],
        ["angry", "furious"],
        ["interesting", "fascinating"],
        ["surprised", "astonished / amazed"],
      ],
      examples: [
        { en: "Classifying adjectives (non-gradable): electric, nuclear, medical, annual, wooden, French." },
      ],
    },
    {
      title: "Which intensifiers?",
      en: "With gradable adjectives we use very, extremely, rather, fairly, a bit, slightly, reasonably. With extreme adjectives we use absolutely, completely, totally, utterly. Really and quite work with both (quite has different meanings).",
      table: [
        ["Gradable", "Non-gradable"],
        ["very cold (not absolutely cold)", "absolutely freezing (not very freezing)"],
        ["extremely tired", "completely exhausted"],
        ["rather angry", "utterly furious"],
      ],
      examples: [
        { en: "Quite + gradable = fairly: The film was quite good. Quite + non-gradable = completely: You’re quite right." },
        { en: "Really can be used with both: really hot / really boiling." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with very or absolutely." },
      items: [
        { prompt: "The water was ___ cold.", blanks: [["very"]] },
        { prompt: "The soup was ___ delicious.", blanks: [["absolutely"]] },
        { prompt: "I was ___ tired after the walk.", blanks: [["very"]] },
        { prompt: "After the marathon, I was ___ exhausted.", blanks: [["absolutely"]] },
        { prompt: "Their house is ___ enormous.", blanks: [["absolutely"]] },
        { prompt: "The test was ___ difficult.", blanks: [["very"]] },
        { prompt: "The view from the top was ___ amazing.", blanks: [["absolutely"]] },
        { prompt: "The film was ___ good.", blanks: [["very"]] },
        { prompt: "She was ___ furious when she found out.", blanks: [["absolutely"]] },
        { prompt: "It’s ___ impossible to finish by tomorrow.", blanks: [["absolutely", "completely", "totally"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "It was ___ freezing outside.", options: ["very", "absolutely", "slightly", "fairly"], answer: 1 },
        { prompt: "I’m ___ hungry. Let’s eat.", options: ["absolutely", "very", "completely", "utterly"], answer: 1 },
        { prompt: "The museum was ___ fascinating.", options: ["a bit", "absolutely", "very", "rather"], answer: 1 },
        { prompt: "His story is ___ unbelievable.", options: ["very", "completely", "slightly", "fairly"], answer: 1 },
        { prompt: "She was ___ surprised to see me.", options: ["absolutely", "very", "utterly", "completely"], answer: 1 },
        { prompt: "You’re ___ right. I agree completely.", options: ["very", "quite", "fairly", "slightly"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "The weather was very boiling.", answers: ["The weather was absolutely boiling."] },
        { prompt: "I’m absolutely tired.", answers: ["I’m very tired.", "I’m absolutely exhausted."] },
        { prompt: "The concert was very fantastic.", answers: ["The concert was absolutely fantastic.", "The concert was really fantastic."] },
        { prompt: "The house is completely big.", answers: ["The house is very big.", "The house is completely enormous."] },
        { prompt: "That idea is very perfect.", answers: ["That idea is absolutely perfect."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using an extreme adjective and absolutely." },
      items: [
        { prompt: "The room was very big.", answers: ["The room was absolutely enormous.", "The room was absolutely huge."] },
        { prompt: "I was very angry.", answers: ["I was absolutely furious."] },
        { prompt: "The food was very good.", answers: ["The food was absolutely delicious.", "The food was absolutely excellent.", "The food was absolutely fantastic."] },
        { prompt: "The hotel was very bad.", answers: ["The hotel was absolutely awful.", "The hotel was absolutely terrible."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["It’s", "absolutely", "freezing", "in here."] },
        { words: ["The", "book", "was", "very", "interesting."] },
        { words: ["I’m", "completely", "exhausted", "after work."] },
        { words: ["You’re", "quite", "right."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the gradable adjectives with the extreme adjectives." },
      pairs: [
        ["hot", "boiling"],
        ["small", "tiny"],
        ["dirty", "filthy"],
        ["hungry", "starving"],
        ["frightened", "terrified"],
      ],
    },
  ],
})
