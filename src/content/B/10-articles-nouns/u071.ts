import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 71,
  title: "Countable nouns with a/an and some",
  summary: { en: "Use a/an with singular countable nouns to say what something is or what somebody does; use plural nouns and some for plurals." },
  lesson: [
    {
      title: "A/an and singular countable nouns",
      en: "A singular countable noun needs a determiner (a, the, my…). We use a/an to say what kind of thing or person something is, including jobs.",
      examples: [
        { en: "That’s a nice hat." },
        { en: "My sister is an architect." },
        { en: "A dog is an animal. / Dogs are animals." },
        { en: "What a beautiful day!" },
      ],
    },
    {
      title: "Plurals and some",
      en: "We use plurals without an article to talk about things in general. We use some with plurals when we mean a number of things but not all or a specific number.",
      table: [
        ["General", "Some (an amount)"],
        ["I love flowers.", "I bought some flowers for Mum."],
        ["Are oranges good for you?", "There are some oranges in the fridge."],
        ["Doctors work long hours.", "Some doctors work at night."],
      ],
      examples: [
        { en: "We don’t use some when we describe what something is: Those are beautiful flowers. (not some beautiful flowers)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a/an, some or – (no article: type – or 0)." },
      items: [
        { prompt: "Her father is ___ engineer.", blanks: [["an"]] },
        { prompt: "I’ve got ___ friends coming for dinner.", blanks: [["some"]] },
        { prompt: "Do you like ___ cats?", blanks: [["–", "-", "0", "x"]] },
        { prompt: "What ___ lovely garden!", blanks: [["a"]] },
        { prompt: "There are ___ apples in the bowl. Help yourself.", blanks: [["some"]] },
        { prompt: "Those are ___ really nice shoes.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "I’ve got ___ idea!", blanks: [["an"]] },
        { prompt: "Elephants are ___ intelligent animals.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "He’s ___ honest person.", blanks: [["an"]] },
        { prompt: "We saw ___ interesting films at the festival.", blanks: [["some"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "She works as ___ nurse.", options: ["–", "a", "some", "the one"], answer: 1 },
        { prompt: "I need ___ new shoes.", options: ["a", "some", "an", "one"], answer: 1 },
        { prompt: "I don’t like ___.", options: ["a spider", "spiders", "some spiders", "spider"], answer: 1 },
        { prompt: "Are these ___ glasses?", options: ["a your", "your", "the your", "yours"], answer: 1 },
        { prompt: "He is ___ university student.", options: ["an", "a", "some", "–"], answer: 1 },
        { prompt: "What ___ terrible weather!", options: ["a", "–", "an", "some"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "My brother is doctor.", answers: ["My brother is a doctor."] },
        { prompt: "I bought a new trousers.", answers: ["I bought some new trousers.", "I bought new trousers.", "I bought a new pair of trousers."] },
        { prompt: "What a nice weather!", answers: ["What nice weather!"] },
        { prompt: "She has an useful phone.", answers: ["She has a useful phone."] },
        { prompt: "We need a some eggs.", answers: ["We need some eggs."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Write what these people do, using a/an." },
      items: [
        { prompt: "Maria designs buildings. (architect)", answers: ["Maria is an architect.", "She is an architect."] },
        { prompt: "Tom flies planes. (pilot)", answers: ["Tom is a pilot.", "He is a pilot."] },
        { prompt: "Sam works in a hospital and helps doctors. (nurse)", answers: ["Sam is a nurse.", "He is a nurse."] },
        { prompt: "Anna teaches at a university. (lecturer)", answers: ["Anna is a lecturer.", "She is a lecturer."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["My", "aunt", "is", "an", "artist."] },
        { words: ["There", "are", "some", "letters", "for you."] },
        { words: ["What", "a", "beautiful", "view!"] },
        { words: ["I", "don’t", "like", "horror films."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["A bee is", "an insect."],
        ["Carrots are", "vegetables."],
        ["My uncle is", "an electrician."],
        ["I picked some flowers", "from the garden."],
        ["What an", "unusual idea!"],
      ],
    },
  ],
})
