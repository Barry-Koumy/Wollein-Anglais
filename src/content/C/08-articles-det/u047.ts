import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 47,
  title: "A/an, the and zero article (3): abstract nouns and set phrases",
  summary: { en: "Use articles with abstract nouns, illnesses, jobs, and in common set phrases." },
  lesson: [
    {
      title: "Abstract nouns",
      en: "Abstract nouns (love, freedom, education, history, nature, society) have no article when used in a general sense. We use the when they are made specific, often by an of-phrase or relative clause, and a/an with an adjective in some expressions (a good education, a deep love).",
      table: [
        ["General", "Specific"],
        ["Education is important.", "The education of girls is a priority."],
        ["History fascinates me.", "The history of Rome is fascinating."],
        ["Nature is beautiful.", "the nature of the problem"],
      ],
      examples: [
        { en: "She received a good education." },
        { en: "He has a great love of music." },
      ],
    },
    {
      title: "Illnesses, jobs and set phrases",
      en: "Most illnesses take no article (flu, cancer, measles), but common minor ones can take a (a cold, a headache) and some can take the (the flu). We use a/an with jobs. Many set phrases have no article.",
      table: [
        ["Category", "Examples"],
        ["illnesses", "I’ve got a cold. / She has cancer. / He’s got (the) flu."],
        ["jobs", "She’s an architect. (not She’s architect.)"],
        ["set phrases (no article)", "by hand, on foot, in fact, at first sight, on purpose, in person, at war, by mistake"],
      ],
      examples: [
        { en: "Exception: as + job title for a unique position: She was elected (as) president." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a, an, the or – (zero article: type – or 0)." },
      items: [
        { prompt: "___ freedom of speech is a basic right.", blanks: [["–", "-", "0", "x", "The"]] },
        { prompt: "___ history of the castle goes back 800 years.", blanks: [["The"]] },
        { prompt: "She has ___ terrible headache.", blanks: [["a"]] },
        { prompt: "My brother is ___ engineer.", blanks: [["an"]] },
        { prompt: "They met by ___ chance at a party.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "He was diagnosed with ___ diabetes.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "I’ve got ___ cold.", blanks: [["a"]] },
        { prompt: "She has ___ deep knowledge of art.", blanks: [["a"]] },
        { prompt: "It was love at ___ first sight.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "I’m interested in ___ nature and wildlife.", blanks: [["–", "-", "0", "x"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "___ society has changed a lot in fifty years.", options: ["The", "–", "A", "An"], answer: 1 },
        { prompt: "She works as ___ nurse.", options: ["–", "a", "the", "an"], answer: 1 },
        { prompt: "I think I’m getting ___ flu.", options: ["a", "the", "an", "some"], answer: 1 },
        { prompt: "He did it on ___ purpose.", options: ["a", "–", "the", "an"], answer: 1 },
        { prompt: "She was elected ___ president of the club.", options: ["a", "–", "an", "one"], answer: 1 },
        { prompt: "___ unemployment is rising.", options: ["The an", "–", "A", "An"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "She is doctor.", answers: ["She is a doctor."] },
        { prompt: "The happiness is more important than money.", answers: ["Happiness is more important than money."] },
        { prompt: "I’ve got cold.", answers: ["I’ve got a cold."] },
        { prompt: "We came here on the foot.", answers: ["We came here on foot."] },
        { prompt: "History of my family is complicated.", answers: ["The history of my family is complicated."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite making the abstract noun specific with the + of." },
      items: [
        { prompt: "Science interests me. (the… of food)", answers: ["The science of food interests me."] },
        { prompt: "Music is wonderful. (the… of Mozart)", answers: ["The music of Mozart is wonderful."] },
        { prompt: "Education should be free. (the… of children)", answers: ["The education of children should be free."] },
        { prompt: "Psychology is complex. (the… of crowds)", answers: ["The psychology of crowds is complex."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She’s", "an", "excellent", "lawyer."] },
        { words: ["In", "fact,", "I", "agree", "with you."] },
        { words: ["Life", "is", "full", "of", "surprises."] },
        { words: ["He", "had", "a", "good", "education."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["He broke the vase", "by accident."],
        ["The education of women", "has improved greatly."],
        ["She wants to be", "a pilot."],
        ["I’d like to thank you", "in person."],
        ["Knowledge", "is power."],
      ],
    },
  ],
})
