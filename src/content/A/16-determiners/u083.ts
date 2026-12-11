import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 83,
  title: 'A lot, much, many',
  titleEn: 'A lot, much, many',
  summary: {
    fr: 'Dire « beaucoup » : many + pluriel, much + indénombrable, a lot of avec les deux.',
    en: 'many + plural, much + uncountable, a lot of with both.',
  },
  lesson: [
    {
      title: 'Much ou many ?',
      titleEn: 'much or many?',
      fr: '• many + nom pluriel dénombrable : many friends, many cars\n• much + nom indénombrable : much time, much money\nOn les utilise surtout dans les questions et les négations :\n• How many people came? / I don’t have much time.',
      en: 'many + plural (many books); much + uncountable (much money). Mostly in questions and negatives.',
      table: [
        ['', 'many (+ pluriel)', 'much (+ indénombrable)'],
        ['?', 'How many brothers?', 'How much sugar?'],
        ['–', 'not many people', 'not much rain'],
      ],
      tableEn: [
        ['', 'many (+ plural)', 'much (+ uncountable)'],
        ['?', 'How many brothers?', 'How much sugar?'],
        ['–', 'not many people', 'not much rain'],
      ],
      examples: [{ en: 'There weren’t many people at the concert.', fr: 'Il n’y avait pas beaucoup de monde au concert.' }],
    },
    {
      title: 'A lot of dans les phrases affirmatives',
      titleEn: 'a lot of in positive sentences',
      fr: 'Dans une phrase affirmative, on préfère a lot of (ou lots of), avec les dénombrables comme avec les indénombrables :\n• We’ve got a lot of time. (plus naturel que « much time »)\n• She has a lot of friends.\nSans nom après, on dit a lot (sans of) : I like it a lot. Do you travel? — Yes, a lot.',
      en: 'Positive sentences: a lot of / lots of (+ plural or uncountable). Without a noun: a lot.',
      examples: [{ en: 'She reads a lot. She has lots of books.', fr: 'Elle lit beaucoup. Elle a beaucoup de livres.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis much ou many.', en: 'Choose much or many.' },
      items: [
        { prompt: 'How ___ money have you got?', options: ['much', 'many'], answer: 0 },
        { prompt: 'There aren’t ___ cafés in this village.', options: ['much', 'many'], answer: 1 },
        { prompt: 'I don’t eat ___ meat.', options: ['much', 'many'], answer: 0 },
        { prompt: 'How ___ languages do you speak?', options: ['much', 'many'], answer: 1 },
        { prompt: 'We didn’t have ___ rain last summer.', options: ['much', 'many'], answer: 0 },
        { prompt: 'Were there ___ people at the meeting?', options: ['much', 'many'], answer: 1 },
        { prompt: 'There isn’t ___ traffic today.', options: ['much', 'many'], answer: 0 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec a lot of, much, many ou a lot.', en: 'Complete with a lot of, much, many or a lot.' },
      items: [
        { prompt: 'She has ___ friends in London. (affirmatif)', blanks: [['a lot of', 'lots of']] },
        { prompt: 'I don’t have ___ free time.', blanks: [['much']] },
        { prompt: 'He travels ___ for his job.', blanks: [['a lot']] },
        { prompt: 'How ___ eggs do we need?', blanks: [['many']] },
        { prompt: 'There’s ___ snow in the mountains. (affirmatif)', blanks: [['a lot of', 'lots of']] },
        { prompt: 'Did you take ___ photos?', blanks: [['many', 'a lot of', 'lots of']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'How much people live here?', answers: ['How many people live here?'] },
        { prompt: 'I haven’t got many money.', answers: ['I haven’t got much money.'] },
        { prompt: 'She drinks a lot coffee.', answers: ['She drinks a lot of coffee.'] },
        { prompt: 'I like this song a lot of.', answers: ['I like this song a lot.'] },
        { prompt: 'There are much tourists in summer.', answers: ['There are a lot of tourists in summer.', 'There are many tourists in summer.', 'There are lots of tourists in summer.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['How', 'much', 'does', 'it', 'cost?'], fr: 'Combien ça coûte ?' },
        { words: ['We', 'don’t', 'have', 'many', 'neighbours.'], fr: 'Nous n’avons pas beaucoup de voisins.' },
        { words: ['He', 'eats', 'a', 'lot', 'of', 'fruit.'], fr: 'Il mange beaucoup de fruits.' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Combien de livres as-tu ?', answers: ['How many books do you have?', 'How many books have you got?'] },
        { prompt: 'Je n’ai pas beaucoup de temps.', answers: ['I don’t have much time.', 'I haven’t got much time.', 'I don’t have a lot of time.'] },
        { prompt: 'Il y a beaucoup de voitures.', answers: ['There are a lot of cars.', 'There are lots of cars.', 'There are many cars.'] },
        { prompt: 'Elle travaille beaucoup.', answers: ['She works a lot.', 'She works hard.'] },
      ],
    },
  ],
})
