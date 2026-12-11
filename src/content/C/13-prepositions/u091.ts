import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 91,
  title: "Talking about exceptions: except, except for, apart from",
  summary: { en: "Talk about exceptions with except, except for, apart from, but, other than, and know the differences in position and use." },
  lesson: [
    {
      title: "Except and except for",
      en: "Except and except for mean “not including”. After general words (all, every, no, everybody, nothing, anything), we can use except or except for. At the start of a sentence, or when there is no general word before, we use except for.",
      table: [
        ["except / except for", "except for only"],
        ["Everyone came except (for) Tom.", "Except for Tom, everyone came."],
        ["I eat everything except (for) fish.", "The story is true, except for the ending."],
      ],
      examples: [
        { en: "Except + preposition / clause / infinitive: I go everywhere by bike except in winter. / I know nothing except that he’s ill." },
        { en: "But (= except) after all, every, no, nothing, anybody, and in questions: Nobody but Tom knew." },
      ],
    },
    {
      title: "Apart from, other than, besides",
      en: "Apart from (aside from) can mean “except” or “in addition to”, depending on context. Besides normally means “in addition to”. Other than is often used after negatives.",
      table: [
        ["Expression", "Meaning", "Example"],
        ["apart from", "except", "Apart from the rain, it was a great day."],
        ["apart from", "in addition to", "Apart from French, she speaks Arabic."],
        ["besides", "in addition to", "Besides being clever, he’s very kind."],
        ["other than", "except (often negative)", "I have no choice other than to resign."],
      ],
      examples: [
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with except, except for, but, apart from, besides or other than." },
      items: [
        { prompt: "Everyone passed the exam ___ Jack.", blanks: [["except", "except for", "but", "apart from"]] },
        { prompt: "___ the weather, it was a wonderful trip.", blanks: [["Apart from", "Except for"]] },
        { prompt: "I have no option ___ to accept.", blanks: [["other than", "but"]] },
        { prompt: "___ English, she also speaks Japanese.", blanks: [["Besides", "Apart from", "As well as"]] },
        { prompt: "The shop is open every day ___ Sunday.", blanks: [["except", "except for", "but", "apart from"]] },
        { prompt: "Nobody ___ me knows the password.", blanks: [["but", "except", "apart from", "other than"]] },
        { prompt: "___ a few spelling mistakes, your essay is excellent.", blanks: [["Apart from", "Except for"]] },
        { prompt: "He does nothing ___ watch TV.", blanks: [["but", "except"]] },
        { prompt: "___ being expensive, the hotel was also dirty.", blanks: [["Besides", "Apart from"]] },
        { prompt: "I don’t want anything ___ a cup of tea.", blanks: [["except", "but", "other than", "apart from"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "___ the ending, I loved the film.", options: ["Except", "Except for", "Besides of", "But"], answer: 1 },
        { prompt: "I like all vegetables ___ cabbage.", options: ["besides", "except", "without", "out"], answer: 1 },
        { prompt: "She knows no one here ___ her sister.", options: ["besides of", "but", "except of", "apart"], answer: 1 },
        { prompt: "___ playing the piano, she also sings.", options: ["Except for", "Besides", "Except", "But"], answer: 1 },
        { prompt: "I can’t do anything ___ wait.", options: ["except for", "but", "apart", "besides of"], answer: 1 },
        { prompt: "___ being late, he forgot the tickets. (in addition)", options: ["Except", "Apart from", "Except for", "But for"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Except the rain, we had a great day.", answers: ["Except for the rain, we had a great day.", "Apart from the rain, we had a great day."] },
        { prompt: "Besides of English, he speaks Spanish.", answers: ["Besides English, he speaks Spanish."] },
        { prompt: "Nobody came except of my mother.", answers: ["Nobody came except my mother.", "Nobody came except for my mother."] },
        { prompt: "I have no choice other to leave.", answers: ["I have no choice other than to leave."] },
        { prompt: "Apart of the price, it’s a good car.", answers: ["Apart from the price, it’s a good car."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the words in brackets." },
      items: [
        { prompt: "All the students came, but Tom didn’t. (except)", answers: ["All the students came except Tom.", "All the students came except for Tom."] },
        { prompt: "The book was good. Only the ending was bad. (Apart from)", answers: ["Apart from the ending, the book was good."] },
        { prompt: "He is clever and he is also funny. (Besides)", answers: ["Besides being clever, he is funny."] },
        { prompt: "I have only one option: to wait. (other than)", answers: ["I have no option other than to wait."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Everyone", "came", "except", "for", "Anna."] },
        { words: ["Apart", "from", "that,", "it", "was perfect."] },
        { words: ["Nobody", "but", "you", "knows", "this."] },
        { words: ["Besides", "tennis,", "she", "plays", "golf."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The restaurant is open every day", "except Monday."],
        ["Apart from a few minor problems,", "the event was a success."],
        ["Besides being a doctor,", "she is also a talented painter."],
        ["There was nothing we could do", "but wait."],
        ["I have no plans", "other than to relax."],
      ],
    },
  ],
})
