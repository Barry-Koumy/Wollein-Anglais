import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 42,
  title: "Subject–verb agreement (3): long subjects and clauses",
  summary: { en: "Make the verb agree with the real subject in long subjects, with relative clauses, with each/every, either/neither, and with what-clauses and -ing subjects." },
  lesson: [
    {
      title: "Finding the real subject",
      en: "In long noun phrases, the verb agrees with the head noun, not with a noun that comes just before the verb.",
      examples: [
        { en: "The quality of the products is excellent. (not are)" },
        { en: "A list of the candidates’ names was published." },
        { en: "The man with the two dogs lives next door." },
        { en: "The results of the survey were surprising." },
      ],
    },
    {
      title: "Special cases",
      en: "Some subjects follow special agreement rules.",
      table: [
        ["Subject", "Verb"],
        ["each / every / everyone / nobody", "singular: Every student has a locker."],
        ["either / neither (of) + plural", "singular (formal) or plural (informal): Neither of them is / are ready."],
        ["one of + plural noun", "singular: One of my friends is a pilot."],
        ["-ing form / clause as subject", "singular: Swimming is good exercise. / What we need is more time."],
      ],
      examples: [
        { en: "Two subjects joined by and take a plural verb: My brother and sister live in Rome. But a single idea takes a singular verb: Fish and chips is my favourite meal." },
        { en: "With there is / there are, the verb agrees with the noun that follows: There are a lot of people. / There is a man and two women. (informal: There’s…)" },
        { en: "A what-clause takes a singular verb, but plural is possible before a plural complement: What we need are new ideas." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the correct form of be (present)." },
      items: [
        { prompt: "The cost of the repairs ___ very high.", blanks: [["is"]] },
        { prompt: "One of my brothers ___ a doctor.", blanks: [["is"]] },
        { prompt: "Each of the rooms ___ a balcony. (have)", blanks: [["has"]] },
        { prompt: "Learning languages ___ fun.", blanks: [["is"]] },
        { prompt: "The books on the top shelf ___ mine.", blanks: [["are"]] },
        { prompt: "Neither of the answers ___ correct.", blanks: [["is", "are"]] },
        { prompt: "What I need ___ a long holiday.", blanks: [["is"]] },
        { prompt: "My mother and father ___ both teachers.", blanks: [["are"]] },
        { prompt: "Every child ___ the right to education. (have)", blanks: [["has"]] },
        { prompt: "The house with the red windows ___ for sale.", blanks: [["is"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "The price of these shoes ___ too high.", options: ["are", "is", "were", "have"], answer: 1 },
        { prompt: "One of the students ___ missing.", options: ["are", "is", "were", "have"], answer: 1 },
        { prompt: "Everybody ___ happy with the result.", options: ["are", "is", "were", "have"], answer: 1 },
        { prompt: "Reading novels ___ my favourite hobby.", options: ["are", "is", "were", "have"], answer: 1 },
        { prompt: "The keys to the car ___ on the table.", options: ["is", "are", "was", "has"], answer: 1 },
        { prompt: "Each of the players ___ a different number.", options: ["have", "has", "are", "were"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "The quality of the photos are excellent.", answers: ["The quality of the photos is excellent."] },
        { prompt: "One of my friends live in Japan.", answers: ["One of my friends lives in Japan."] },
        { prompt: "Every student have to wear a uniform.", answers: ["Every student has to wear a uniform."] },
        { prompt: "Smoking cigarettes are bad for you.", answers: ["Smoking cigarettes is bad for you."] },
        { prompt: "The people in the office is very friendly.", answers: ["The people in the office are very friendly."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite beginning with the words given." },
      items: [
        { prompt: "The students each have a laptop. (Each of the students…)", answers: ["Each of the students has a laptop."] },
        { prompt: "We need more time. (What we need…)", answers: ["What we need is more time."] },
        { prompt: "She swims every day. It keeps her fit. (Swimming every day…)", answers: ["Swimming every day keeps her fit."] },
        { prompt: "Not one of the two films was good. (Neither of…)", answers: ["Neither of the films was good.", "Neither of the two films was good."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["One", "of", "my", "sisters", "is a nurse."] },
        { words: ["Everyone", "has", "gone", "home."] },
        { words: ["The", "colour", "of", "her eyes", "is blue."] },
        { words: ["Cycling", "is", "good", "for you."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The results of the experiment", "were unexpected."],
        ["Each of the children", "has a name tag."],
        ["What worries me", "is the cost."],
        ["The leader of the protesters", "was arrested."],
        ["Jogging in the park", "is my favourite way to relax."],
      ],
    },
  ],
})
