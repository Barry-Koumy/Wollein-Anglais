import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 65,
  title: 'A / an',
  titleEn: 'A / an',
  summary: {
    fr: 'L’article indéfini : a devant un son consonne, an devant un son voyelle, et son emploi avec les métiers.',
    en: 'a before a consonant sound, an before a vowel sound; a/an with jobs.',
  },
  lesson: [
    {
      title: 'A ou an : c’est le son qui compte',
      titleEn: 'a or an: the sound matters',
      fr: 'On utilise a devant un son consonne et an devant un son voyelle. C’est la prononciation qui décide, pas l’orthographe.\n• a book, a car, a university (« you »), a European city (« you »)\n• an apple, an egg, an hour (h muet), an umbrella, an MP3 (« em »)',
      en: 'a + consonant sound (a university); an + vowel sound (an hour, an umbrella).',
      table: [
        ['a', 'an'],
        ['a dog', 'an orange'],
        ['a house', 'an hour'],
        ['a uniform', 'an uncle'],
        ['a one-way street', 'an old man'],
      ],
      tableEn: [
        ['a', 'an'],
        ['a dog', 'an orange'],
        ['a house', 'an hour'],
        ['a uniform', 'an uncle'],
        ['a one-way street', 'an old man'],
      ],
      examples: [{ en: 'I waited for an hour in a queue.', fr: 'J’ai attendu une heure dans une file.' }],
    },
    {
      title: 'Les métiers et les descriptions',
      titleEn: 'Jobs and descriptions',
      fr: 'En anglais, on met toujours a / an devant un métier ou une description au singulier, contrairement au français.\n• Elle est médecin. → She is a doctor.\n• C’est une ville magnifique. → It’s a beautiful city.\nPas de a / an devant un pluriel ou un nom indénombrable : They are doctors. I need water.',
      en: 'Use a/an with jobs: She’s a doctor. No a/an with plurals or uncountable nouns.',
      examples: [{ en: 'My father is an engineer and my mother is a nurse.', fr: 'Mon père est ingénieur et ma mère est infirmière.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis a ou an.', en: 'Choose a or an.' },
      items: [
        { prompt: '___ elephant', options: ['a', 'an'], answer: 1 },
        { prompt: '___ university', options: ['a', 'an'], answer: 0 },
        { prompt: '___ hour', options: ['a', 'an'], answer: 1 },
        { prompt: '___ horse', options: ['a', 'an'], answer: 0 },
        { prompt: '___ interesting book', options: ['a', 'an'], answer: 1 },
        { prompt: '___ European country', options: ['a', 'an'], answer: 0 },
        { prompt: '___ umbrella', options: ['a', 'an'], answer: 1 },
        { prompt: '___ useful tool', options: ['a', 'an'], answer: 0 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec a ou an.', en: 'Complete with a or an.' },
      items: [
        { prompt: 'My sister is ___ architect.', blanks: [['an']] },
        { prompt: 'He drives ___ old car.', blanks: [['an']] },
        { prompt: 'I’d like ___ glass of water, please.', blanks: [['a']] },
        { prompt: 'It was ___ honest mistake.', blanks: [['an']] },
        { prompt: 'She works in ___ hospital.', blanks: [['a']] },
        { prompt: 'We saw ___ owl in the garden.', blanks: [['an']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'She is teacher.', answers: ['She is a teacher.'] },
        { prompt: 'I ate a apple.', answers: ['I ate an apple.'] },
        { prompt: 'They are a students.', answers: ['They are students.'] },
        { prompt: 'He is an university student.', answers: ['He is a university student.'] },
        { prompt: 'I need an information.', answers: ['I need some information.', 'I need information.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['My', 'uncle', 'is', 'an', 'actor.'], fr: 'Mon oncle est acteur.' },
        { words: ['It’s', 'a', 'very', 'old', 'house.'], fr: 'C’est une très vieille maison.' },
        { words: ['I', 'have', 'an', 'idea!'], fr: 'J’ai une idée !' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Il est avocat.', answers: ['He is a lawyer.'] },
        { prompt: 'J’ai attendu une heure.', answers: ['I waited an hour.', 'I waited for an hour.', 'I have waited for an hour.'] },
        { prompt: 'Elle a un parapluie.', answers: ['She has an umbrella.', 'She has got an umbrella.'] },
        { prompt: 'C’est une bonne idée.', answers: ['It’s a good idea.', 'It is a good idea.', 'That’s a good idea.'] },
        { prompt: 'Ils sont infirmiers.', answers: ['They are nurses.'] },
      ],
    },
  ],
})
