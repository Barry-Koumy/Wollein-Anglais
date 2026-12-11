import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 98,
  title: "Focusing: it-clauses and what-clauses (cleft sentences)",
  summary: { en: "Use cleft sentences with it is/was… that/who and what-clauses to focus on particular information." },
  lesson: [
    {
      title: "It-cleft sentences",
      en: "It is/was + focus + that/who + rest of the sentence puts emphasis on one part of the sentence, often to correct or contrast.",
      table: [
        ["Neutral", "It-cleft (focus)"],
        ["Tom broke the window.", "It was Tom who broke the window. (not Anna)"],
        ["I met her in Paris.", "It was in Paris that I met her. (not in Rome)"],
        ["I need help now.", "It’s now that I need help."],
      ],
      examples: [
        { en: "It was only when I got home that I realised my phone was missing." },
        { en: "It’s not the money that worries me, it’s the time." },
      ],
    },
    {
      title: "What-cleft sentences",
      en: "What + clause + be + focus puts emphasis on the information at the end. All and the thing that are similar. With an action, we use do: What I did was (to) call the police.",
      table: [
        ["Neutral", "What-cleft"],
        ["I need a holiday.", "What I need is a holiday."],
        ["The price surprised me.", "What surprised me was the price."],
        ["He left the door open.", "What he did was leave the door open."],
      ],
      examples: [
        { en: "All I want is some peace and quiet. (= the only thing)" },
        { en: "The reason (why)… is that… / The place where… is… / The person who… is…" },
        { en: "Reversed: A holiday is what I need." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete the cleft sentences." },
      items: [
        { prompt: "It was my sister ___ found the money.", blanks: [["who", "that"]] },
        { prompt: "It was in 2010 ___ we moved to Berlin.", blanks: [["that"]] },
        { prompt: "___ I really need is a good night’s sleep.", blanks: [["What"]] },
        { prompt: "___ I want is a cup of tea. (= the only thing)", blanks: [["All", "What"]] },
        { prompt: "What she did ___ phone the police.", blanks: [["was"]] },
        { prompt: "It wasn’t the noise ___ annoyed me, it was the smell.", blanks: [["that", "which"]] },
        { prompt: "What surprised me ___ his reaction.", blanks: [["was"]] },
        { prompt: "It was only when I got home ___ I noticed the mistake.", blanks: [["that"]] },
        { prompt: "The reason ___ I left is that I was bored.", blanks: [["why", "that"]] },
        { prompt: "___ was the manager who made the decision.", blanks: [["It"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "It was John ___ told me.", options: ["which", "who", "what", "where"], answer: 1 },
        { prompt: "___ I like about her is her honesty.", options: ["That", "What", "It", "Which"], answer: 1 },
        { prompt: "What he did ___ resign.", options: ["is", "was", "did", "has"], answer: 1 },
        { prompt: "It was in Spain ___ they met.", options: ["where", "that", "which", "who"], answer: 1 },
        { prompt: "___ we need is more time.", options: ["That", "What", "It", "Which"], answer: 1 },
        { prompt: "It ___ my brother who called, not me.", options: ["is being", "was", "were", "did"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "It was Anna which broke the vase.", answers: ["It was Anna who broke the vase.", "It was Anna that broke the vase."] },
        { prompt: "That I need is a holiday.", answers: ["What I need is a holiday."] },
        { prompt: "What she did was she called a taxi.", answers: ["What she did was call a taxi.", "What she did was to call a taxi."] },
        { prompt: "It was in Rome where we got married.", answers: ["It was in Rome that we got married."] },
        { prompt: "The thing what annoys me is his attitude.", answers: ["The thing that annoys me is his attitude.", "What annoys me is his attitude."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite as a cleft sentence beginning with the words in brackets." },
      items: [
        { prompt: "Maria won the prize. (It was…)", answers: ["It was Maria who won the prize.", "It was Maria that won the prize."] },
        { prompt: "I want some peace and quiet. (What…)", answers: ["What I want is some peace and quiet."] },
        { prompt: "His rudeness annoyed me. (What…)", answers: ["What annoyed me was his rudeness."] },
        { prompt: "We met in a café. (It was…)", answers: ["It was in a café that we met."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["What", "I", "need", "is", "a coffee."] },
        { words: ["It", "was", "Tom", "who", "told me."] },
        { words: ["All", "I", "want", "is", "to sleep."] },
        { words: ["It", "was", "then", "that", "I understood."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["It was the cat", "that knocked over the vase."],
        ["What I love about this city", "is its architecture."],
        ["All you need", "is love."],
        ["It was only later", "that I realised my mistake."],
        ["What we should do", "is ask for help."],
      ],
    },
  ],
})
