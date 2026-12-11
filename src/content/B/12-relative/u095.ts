import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 95,
  title: "Extra-information clauses (1)",
  summary: { en: "Use non-defining relative clauses (with commas) to add extra information about a person or thing already identified." },
  lesson: [
    {
      title: "Two types of relative clause",
      en: "A defining clause tells us which person or thing we mean. A non-defining (extra information) clause gives more information about someone or something already identified. It is separated by commas.",
      table: [
        ["Defining (no commas)", "Non-defining (commas)"],
        ["The woman who lives next door is a doctor. (which woman?)", "My sister, who lives in Leeds, is a doctor. (I have one sister — extra information)"],
        ["The book that I’m reading is good.", "This book, which I bought in Paris, is very good."],
      ],
      examples: [
        { en: "Paul, who you met last week, is getting married." },
        { en: "We stayed at the Grand Hotel, which was recommended by a friend." },
      ],
    },
    {
      title: "Rules for non-defining clauses",
      en: "In extra information clauses we use who for people and which for things; we cannot use that, and we cannot leave out the pronoun.",
      examples: [
        { en: "My brother, who lives in Rome, is an architect. (not that lives)" },
        { en: "Our flat, which we bought last year, is near the river. (not Our flat, we bought…)" },
        { en: "The clause can go in the middle or at the end of the sentence." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with who or which, and decide where the commas go if you write the full sentence." },
      items: [
        { prompt: "My father, ___ is 70, still plays tennis.", blanks: [["who"]] },
        { prompt: "The Eiffel Tower, ___ was built in 1889, is in Paris.", blanks: [["which"]] },
        { prompt: "Ms Patel, ___ teaches us maths, is very strict.", blanks: [["who"]] },
        { prompt: "I gave her a necklace, ___ she loved.", blanks: [["which"]] },
        { prompt: "Our neighbours, ___ have three dogs, are very noisy.", blanks: [["who"]] },
        { prompt: "The Amazon, ___ flows through Brazil, is a huge river.", blanks: [["which"]] },
        { prompt: "My car, ___ is twenty years old, still runs well.", blanks: [["which"]] },
        { prompt: "Mozart, ___ was born in Salzburg, died young.", blanks: [["who"]] },
        { prompt: "Tokyo, ___ is the capital of Japan, is a huge city.", blanks: [["which"]] },
        { prompt: "Lucy, ___ sister you know, is coming to dinner.", blanks: [["whose"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "My mother, ___ is a nurse, works nights.", options: ["that", "who", "which", "–"], answer: 1 },
        { prompt: "The Nile, ___ is in Africa, is very long.", options: ["that", "which", "who", "–"], answer: 1 },
        { prompt: "Peter, ___ I’ve known for years, is moving away.", options: ["that", "who", "which", "–"], answer: 1 },
        { prompt: "I lost my phone, ___ was very annoying.", options: ["that", "which", "who", "what"], answer: 1 },
        { prompt: "Rome, ___ I visited last year, is beautiful.", options: ["that", "which", "where", "–"], answer: 1 },
        { prompt: "Her husband, ___ car was stolen, called the police.", options: ["who", "whose", "which", "that"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "My brother, that lives in London, is a lawyer.", answers: ["My brother, who lives in London, is a lawyer."] },
        { prompt: "Barcelona, I visited last summer, is a great city.", answers: ["Barcelona, which I visited last summer, is a great city."] },
        { prompt: "My grandmother, which is 90, lives alone.", answers: ["My grandmother, who is 90, lives alone."] },
        { prompt: "The Thames, that flows through London, is quite short.", answers: ["The Thames, which flows through London, is quite short."] },
        { prompt: "Our teacher, who her name is Mrs Brown, is very kind.", answers: ["Our teacher, whose name is Mrs Brown, is very kind."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Join the sentences with an extra information clause." },
      items: [
        { prompt: "My sister is a teacher. She lives in Rome.", answers: ["My sister, who lives in Rome, is a teacher."] },
        { prompt: "The museum is free. It opened last year.", answers: ["The museum, which opened last year, is free."] },
        { prompt: "Mr Lee is retiring. He has worked here for 30 years.", answers: ["Mr Lee, who has worked here for 30 years, is retiring."] },
        { prompt: "My laptop is very slow. I bought it in 2015.", answers: ["My laptop, which I bought in 2015, is very slow."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["My", "boss,", "who", "is", "Italian,", "is very funny."] },
        { words: ["We", "went", "to", "Prague,", "which", "was beautiful."] },
        { words: ["Anna,", "whose", "father", "is a doctor,", "wants to study medicine."] },
        { words: ["The", "hotel,", "which", "was", "cheap,", "was very clean."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["My grandfather, who was a sailor,", "told amazing stories."],
        ["The Louvre, which is in Paris,", "is the world’s most visited museum."],
        ["Our dog, which is very old,", "sleeps most of the day."],
        ["Sara, whose son is in my class,", "is a dentist."],
        ["Mount Fuji, which is in Japan,", "is an active volcano."],
      ],
    },
  ],
})
