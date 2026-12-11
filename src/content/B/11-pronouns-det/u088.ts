import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 88,
  title: "All, most, no, none (of)",
  summary: { en: "Use all, most, some, any, no and none with or without of: most people / most of the people." },
  lesson: [
    {
      title: "Without of: general meaning",
      en: "We use all, most, some, any, no + noun (without the) when we talk about things or people in general.",
      examples: [
        { en: "Most people like chocolate." },
        { en: "All cars need regular servicing." },
        { en: "Some children are scared of the dark." },
        { en: "No students are allowed in the staff room." },
      ],
    },
    {
      title: "With of: a particular group",
      en: "We use all of, most of, some of, any of, none of + the/my/these/those + noun, or + us/you/them, when we mean a particular group.",
      table: [
        ["general", "particular group"],
        ["Most people enjoy music.", "Most of the people at the party were students."],
        ["Some books are boring.", "Some of these books are mine."],
        ["No shops were open.", "None of the shops were open."],
      ],
      examples: [
        { en: "All of us were tired. / We were all tired." },
        { en: "With all we can leave out of before a noun: all the students / all of the students. But with pronouns we need of: all of them (not all them)." },
        { en: "Most of it was eaten. / I didn’t like any of the songs." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with of or – (no word: type – or 0)." },
      items: [
        { prompt: "Most ___ people want a good job.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "Most ___ my friends live in the city.", blanks: [["of"]] },
        { prompt: "Some ___ the questions were very difficult.", blanks: [["of"]] },
        { prompt: "All ___ cats are good hunters.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "None ___ them knew what to do.", blanks: [["of"]] },
        { prompt: "I spent all ___ my money.", blanks: [["of", "–", "-", "0"]] },
        { prompt: "Did you eat any ___ the cake?", blanks: [["of"]] },
        { prompt: "Some ___ people believe in ghosts.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "Not all ___ us agreed with the decision.", blanks: [["of"]] },
        { prompt: "Most ___ it was useless.", blanks: [["of"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "___ children like ice cream.", options: ["Most of", "Most", "The most", "Most the"], answer: 1 },
        { prompt: "___ my colleagues are friendly.", options: ["Most", "Most of", "The most", "Most the"], answer: 1 },
        { prompt: "I invited ten people, but ___ came.", options: ["no", "none of them", "none them", "nobody of them"], answer: 1 },
        { prompt: "___ the shops are closed on Sunday.", options: ["Some", "Some of", "Of some", "Any"], answer: 1 },
        { prompt: "I’ve read ___ his books.", options: ["all them", "all of", "all of the", "each of"], answer: 1 },
        { prompt: "___ us want to go home.", options: ["All", "All of", "Every", "All the"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Most of people like music.", answers: ["Most people like music."] },
        { prompt: "All them were very kind.", answers: ["All of them were very kind.", "They were all very kind."] },
        { prompt: "None of student passed.", answers: ["None of the students passed."] },
        { prompt: "Some my friends are coming.", answers: ["Some of my friends are coming."] },
        { prompt: "The most people have mobile phones.", answers: ["Most people have mobile phones."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the word in brackets + of." },
      items: [
        { prompt: "They were all at home. (all)", answers: ["All of them were at home."] },
        { prompt: "Not one of the answers was right. (none)", answers: ["None of the answers were right.", "None of the answers was right."] },
        { prompt: "Nearly all the guests left early. (most)", answers: ["Most of the guests left early."] },
        { prompt: "A few of my cousins live in Spain. (some)", answers: ["Some of my cousins live in Spain."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Most", "of", "the", "guests", "were late."] },
        { words: ["None", "of", "us", "knew", "the way."] },
        { words: ["All", "children", "need", "love."] },
        { words: ["Some", "of", "these", "photos", "are mine."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Most people", "have a mobile phone these days."],
        ["Most of the people in my office", "cycle to work."],
        ["All of us", "were invited."],
        ["None of the tickets", "were sold."],
        ["Some of the food", "was cold."],
      ],
    },
  ],
})
