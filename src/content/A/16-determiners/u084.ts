import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 84,
  title: '(A) little, (a) few',
  titleEn: '(A) little, (a) few',
  summary: {
    fr: 'Dire « un peu » : a little + indénombrable, a few + pluriel, et la nuance little / a little.',
    en: 'a little + uncountable, a few + plural; little/few (negative) vs a little/a few (positive).',
  },
  lesson: [
    {
      title: 'A little ou a few ?',
      titleEn: 'a little or a few?',
      fr: '• a little + indénombrable : a little milk, a little time, a little money\n• a few + pluriel : a few days, a few friends, a few minutes\nLes deux signifient « un peu / quelques », une petite quantité, mais suffisante.',
      en: 'a little + uncountable (a little time); a few + plural (a few days).',
      table: [
        ['a little (+ indénombrable)', 'a few (+ pluriel)'],
        ['a little sugar', 'a few apples'],
        ['a little help', 'a few questions'],
        ['a little English', 'a few words'],
      ],
      tableEn: [
        ['a little (+ uncountable)', 'a few (+ plural)'],
        ['a little sugar', 'a few apples'],
        ['a little help', 'a few questions'],
        ['a little English', 'a few words'],
      ],
      examples: [{ en: 'Can you wait a few minutes? I need a little time to get ready.', fr: 'Tu peux attendre quelques minutes ? J’ai besoin d’un peu de temps pour me préparer.' }],
    },
    {
      title: 'Little / few (sans a) = pas beaucoup',
      titleEn: 'little / few (without a) = not much / not many',
      fr: 'Sans a, little et few ont un sens négatif : « peu de », « pas assez ».\n• I have a little money. → J’ai un peu d’argent (ça va).\n• I have little money. → J’ai peu d’argent (c’est un problème).\n• She has a few friends. → Elle a quelques amis.\n• She has few friends. → Elle a peu d’amis (elle est un peu seule).',
      en: 'a little / a few = some (positive). little / few = not much / not many (negative).',
      examples: [{ en: 'Few people visit this village in winter.', fr: 'Peu de gens visitent ce village en hiver.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis a little ou a few.', en: 'Choose a little or a few.' },
      items: [
        { prompt: 'I’d like ___ milk in my tea.', options: ['a little', 'a few'], answer: 0 },
        { prompt: 'We stayed in Rome for ___ days.', options: ['a little', 'a few'], answer: 1 },
        { prompt: 'She speaks ___ Italian.', options: ['a little', 'a few'], answer: 0 },
        { prompt: 'I have ___ questions for you.', options: ['a little', 'a few'], answer: 1 },
        { prompt: 'Add ___ salt to the soup.', options: ['a little', 'a few'], answer: 0 },
        { prompt: 'I’ve got ___ friends in Berlin.', options: ['a little', 'a few'], answer: 1 },
        { prompt: 'Can you give me ___ help?', options: ['a little', 'a few'], answer: 0 },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Sens positif (un peu) ou négatif (peu) ? Choisis.', en: 'Positive or negative meaning? Choose.' },
      items: [
        { prompt: 'The test was hard. ___ students passed. (presque personne)', options: ['A few', 'Few'], answer: 1 },
        { prompt: 'Don’t worry, we have ___ time left. (un peu)', options: ['a little', 'little'], answer: 0 },
        { prompt: 'He’s very shy and has ___ friends. (peu)', options: ['a few', 'few'], answer: 1 },
        { prompt: 'There’s ___ hope now. It’s too late. (presque pas)', options: ['a little', 'little'], answer: 1 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec little ou few.', en: 'Complete with little or few.' },
      items: [
        { prompt: 'I only need a ___ minutes.', blanks: [['few']] },
        { prompt: 'There’s a ___ coffee left. Do you want it?', blanks: [['little']] },
        { prompt: 'We saw a ___ dolphins from the boat.', blanks: [['few']] },
        { prompt: 'Could you speak a ___ more slowly?', blanks: [['little']] },
        { prompt: 'Very ___ people know this secret.', blanks: [['few']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I have a few money.', answers: ['I have a little money.'] },
        { prompt: 'She ate a little biscuits.', answers: ['She ate a few biscuits.'] },
        { prompt: 'Wait a little minutes.', answers: ['Wait a few minutes.'] },
        { prompt: 'I speak a few Spanish.', answers: ['I speak a little Spanish.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'quelques jours', answers: ['a few days'] },
        { prompt: 'un peu de sucre', answers: ['a little sugar', 'some sugar'] },
        { prompt: 'Je parle un peu anglais.', answers: ['I speak a little English.'] },
        { prompt: 'Peu de gens le savent.', answers: ['Few people know it.', 'Few people know.', 'Very few people know it.', 'Not many people know it.'] },
        { prompt: 'Attends quelques minutes.', answers: ['Wait a few minutes.'] },
      ],
    },
  ],
})
