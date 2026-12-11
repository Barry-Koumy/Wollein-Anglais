import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 94,
  title: "Relative clauses (3): whose, whom, where",
  summary: { en: "Use whose for possession, whom as a formal object pronoun, and where / when / why in relative clauses." },
  lesson: [
    {
      title: "Whose",
      en: "We use whose in relative clauses instead of his/her/their. It shows possession and is followed by a noun.",
      examples: [
        { en: "I met a man whose wife is a famous singer. (= his wife)" },
        { en: "The children whose parents work late go to an after-school club." },
        { en: "It’s the company whose products are sold everywhere." },
      ],
    },
    {
      title: "Whom",
      en: "Whom is possible instead of who when it is the object of the clause, especially after a preposition. It is formal; in everyday speech we use who or leave it out.",
      examples: [
        { en: "The woman whom I wanted to see was on holiday. (formal)" },
        { en: "The woman I wanted to see was on holiday. (informal)" },
        { en: "The people with whom I work are very friendly. (formal)" },
      ],
    },
    {
      title: "Where, when, why",
      en: "Where = in/at which (place). When = the time/day/year in which. Why = the reason for which.",
      table: [
        ["Word", "Example"],
        ["where", "The hotel where we stayed was cheap."],
        ["when", "Do you remember the day when we met?"],
        ["why", "The reason why I’m calling is to apologise."],
      ],
      examples: [
        { en: "We can leave out when and why: the day (when) we met / the reason (why) I came." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with whose, whom, where, when or why." },
      items: [
        { prompt: "That’s the boy ___ dog bit me.", blanks: [["whose"]] },
        { prompt: "This is the town ___ I was born.", blanks: [["where"]] },
        { prompt: "I’ll never forget the day ___ I passed my driving test.", blanks: [["when", "that"]] },
        { prompt: "The reason ___ I’m late is the traffic.", blanks: [["why", "that"]] },
        { prompt: "The woman to ___ I spoke was very helpful.", blanks: [["whom"]] },
        { prompt: "Do you know anyone ___ car I could borrow?", blanks: [["whose"]] },
        { prompt: "The restaurant ___ we had lunch was excellent.", blanks: [["where"]] },
        { prompt: "1990 was the year ___ my sister was born.", blanks: [["when", "that"]] },
        { prompt: "A widow is a woman ___ husband has died.", blanks: [["whose"]] },
        { prompt: "I don’t know the reason ___ he left.", blanks: [["why", "that"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I know a girl ___ brother is a pilot.", options: ["who", "whose", "who’s", "whom"], answer: 1 },
        { prompt: "This is the café ___ we first met.", options: ["which", "where", "when", "whose"], answer: 1 },
        { prompt: "The day ___ we arrived, it rained.", options: ["where", "when", "which", "whose"], answer: 1 },
        { prompt: "The man ___ car was stolen called the police.", options: ["who", "whose", "whom", "which"], answer: 1 },
        { prompt: "The students, most of ___ were tired, went home.", options: ["who", "whom", "whose", "which"], answer: 1 },
        { prompt: "That’s the reason ___ I can’t come.", options: ["where", "why", "when", "which"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I have a friend who his father is an actor.", answers: ["I have a friend whose father is an actor."] },
        { prompt: "The house which I grew up is now a museum.", answers: ["The house where I grew up is now a museum.", "The house which I grew up in is now a museum."] },
        { prompt: "The man who’s wallet I found gave me a reward.", answers: ["The man whose wallet I found gave me a reward."] },
        { prompt: "The person to who I sent the letter didn’t reply.", answers: ["The person to whom I sent the letter didn’t reply."] },
        { prompt: "That’s the hotel when we stayed last year.", answers: ["That’s the hotel where we stayed last year."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Join the sentences using whose or where." },
      items: [
        { prompt: "I met a woman. Her son is a famous footballer.", answers: ["I met a woman whose son is a famous footballer."] },
        { prompt: "This is the shop. I bought my bike there.", answers: ["This is the shop where I bought my bike."] },
        { prompt: "We saw a house. Its windows were all broken.", answers: ["We saw a house whose windows were all broken."] },
        { prompt: "That’s the beach. We had a picnic there.", answers: ["That’s the beach where we had a picnic."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["That’s", "the", "man", "whose", "house", "burned down."] },
        { words: ["I", "remember", "the", "day", "when", "we met."] },
        { words: ["This", "is", "the", "park", "where", "I run."] },
        { words: ["The", "reason", "why", "I", "called", "is simple."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["A hospital is a place", "where sick people are treated."],
        ["An orphan is a child", "whose parents have died."],
        ["Summer is the season", "when many people go on holiday."],
        ["I don’t understand the reason", "why she is angry."],
        ["The manager, to whom", "I complained, was very apologetic."],
      ],
    },
  ],
})
