import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 116,
  title: "As: time and reason",
  summary: { en: "Use as for two things happening at the same time (as I walked…) and as meaning “because”." },
  lesson: [
    {
      title: "As = at the same time",
      en: "As + clause can mean that two things happened at the same time. It is often used with continuous or simple forms for short and long actions.",
      examples: [
        { en: "As I was walking home, it started to rain." },
        { en: "She smiled as she opened the present." },
        { en: "As the day went on, it got hotter. (gradual change)" },
        { en: "Compare with when: I was walking home when it started to rain." },
      ],
    },
    {
      title: "As = because",
      en: "As can also mean because, often at the beginning of the sentence and when the reason is already known.",
      table: [
        ["Use", "Example"],
        ["as (time)", "As I left the house, I saw my neighbour."],
        ["as (reason)", "As it was late, we took a taxi."],
        ["since (reason)", "Since you’re here, can you help me?"],
      ],
      examples: [
        { en: "As I didn’t have any money, I couldn’t buy lunch." },
        { en: "We can’t go out as the weather is terrible." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with as." },
      items: [
        { prompt: "___ I was getting out of the car, I dropped my keys.", blanks: [["As"]] },
        { prompt: "I phoned her ___ I wanted to apologise.", blanks: [["as", "because", "since"]] },
        { prompt: "___ it was raining, we stayed in.", blanks: [["As", "Because", "Since"]] },
        { prompt: "The audience cheered ___ the band came on stage.", blanks: [["as", "when"]] },
        { prompt: "___ the evening went on, more people arrived.", blanks: [["As"]] },
        { prompt: "She waved ___ the train left the station.", blanks: [["as"]] },
        { prompt: "___ you’re hungry, I’ll make you a sandwich.", blanks: [["As", "Since", "Because"]] },
        { prompt: "I saw an accident ___ I was driving to work.", blanks: [["as", "while", "when"]] },
        { prompt: "___ he’s the oldest, he makes the decisions.", blanks: [["As", "Since", "Because"]] },
        { prompt: "They arrived ___ we were leaving.", blanks: [["as", "just as", "while", "when"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "___ I was cooking, the phone rang.", options: ["Because", "As", "Since", "Unless"], answer: 1 },
        { prompt: "___ it’s your birthday, I’ll pay.", options: ["Although", "As", "Unless", "Despite"], answer: 1 },
        { prompt: "He looked back ___ he walked away.", options: ["since", "as", "because", "unless"], answer: 1 },
        { prompt: "___ the sun went down, it got cooler.", options: ["Because of", "As", "Since", "Despite"], answer: 1 },
        { prompt: "I didn’t go out ___ I was tired.", options: ["despite", "as", "although", "unless"], answer: 1 },
        { prompt: "She sang ___ she worked.", options: ["because", "as", "since", "despite"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "As I walked home, it was starting to rain.", answers: ["As I was walking home, it started to rain.", "As I walked home, it started to rain."] },
        { prompt: "As it raining, we stayed in.", answers: ["As it was raining, we stayed in."] },
        { prompt: "As of the noise, I couldn’t sleep.", answers: ["Because of the noise, I couldn’t sleep.", "As it was noisy, I couldn’t sleep."] },
        { prompt: "She smiled as she was opening the door. She opened it once and smiled at that moment.", answers: ["She smiled as she opened the door. She opened it once and smiled at that moment."] },
        { prompt: "As I didn’t had time, I didn’t call.", answers: ["As I didn’t have time, I didn’t call."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Join the sentences using as." },
      items: [
        { prompt: "It was late. We went home.", answers: ["As it was late, we went home.", "We went home as it was late."] },
        { prompt: "I was leaving the office. My boss called me.", answers: ["As I was leaving the office, my boss called me."] },
        { prompt: "She doesn’t speak French. I translated for her.", answers: ["As she doesn’t speak French, I translated for her."] },
        { prompt: "The train left. We arrived at the platform.", answers: ["As we arrived at the platform, the train left.", "The train left as we arrived at the platform."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["As", "I", "was", "leaving,", "it started to snow."] },
        { words: ["As", "it’s", "late,", "let’s", "go home."] },
        { words: ["She", "cried", "as", "she", "read the letter."] },
        { words: ["As", "time", "went", "by,", "we became friends."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["As I was crossing the road,", "a car nearly hit me."],
        ["As it was a holiday,", "the shops were closed."],
        ["As the plane took off,", "she closed her eyes."],
        ["As I don’t know the way,", "I’ll use my phone."],
        ["As the weeks passed,", "he became more confident."],
      ],
    },
  ],
})
