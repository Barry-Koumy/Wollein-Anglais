import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 81,
  title: 'All, most, some, any, no / none',
  titleEn: 'All, most, some, any, no / none',
  summary: {
    fr: 'Parler de quantités : all / most / some / no + nom, et all of / most of / some of / none of + the, my, them…',
    en: 'all / most / some / no + noun, and … of + the / my / them.',
  },
  lesson: [
    {
      title: 'En général : + nom',
      titleEn: 'In general: + noun',
      fr: 'Pour parler en général (sans préciser un groupe), on met directement le nom :\n• All cars have wheels. (toutes les voitures du monde)\n• Most people like music. (la plupart des gens)\n• Some birds can’t fly.\n• No animals can live without water.\nAttention : « la plupart des gens » = most people (et non « the most people » ni « most of people »).',
      en: 'In general, + noun: All cars, Most people, Some birds, No animals.',
      examples: [{ en: 'Most children like sweets.', fr: 'La plupart des enfants aiment les bonbons.' }],
    },
    {
      title: 'Un groupe précis : + of',
      titleEn: 'A specific group: + of',
      fr: 'Pour un groupe précis, on utilise of + the / my / these / them / us… :\n• Most of my friends are students.\n• Some of the photos are blurry.\n• None of them speak French.\n• All of us were late. (ou All my friends, sans of)',
      en: 'Specific group: all / most / some / none of + the / my / them…',
      table: [
        ['Général', 'Précis'],
        ['Most people', 'Most of the people in the room'],
        ['Some flowers', 'Some of these flowers'],
        ['No students', 'None of the students'],
        ['All cats', 'All (of) my cats'],
      ],
      tableEn: [
        ['General', 'Specific'],
        ['Most people', 'Most of the people in the room'],
        ['Some flowers', 'Some of these flowers'],
        ['No students', 'None of the students'],
        ['All cats', 'All (of) my cats'],
      ],
      examples: [{ en: 'Some of us want to go, but most of us want to stay.', fr: 'Certains d’entre nous veulent partir, mais la plupart veulent rester.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: '___ people have a mobile phone.', options: ['Most', 'Most of', 'The most'], answer: 0 },
        { prompt: '___ my friends live in the city.', options: ['Most', 'Most of', 'The most of'], answer: 1 },
        { prompt: '___ the students passed the test. Nobody failed!', options: ['All', 'None of', 'Some'], answer: 0 },
        { prompt: '___ them could answer. It was too hard.', options: ['All of', 'None of', 'Most'], answer: 1 },
        { prompt: '___ birds can swim, but not all.', options: ['Some', 'Some of', 'None'], answer: 0 },
        { prompt: 'I ate ___ the cake. There’s a little left.', options: ['all', 'most of', 'none of'], answer: 1 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec of ou – s’il ne faut rien.', en: 'Complete with of or – for nothing.' },
      items: [
        { prompt: 'Most ___ people enjoy holidays.', blanks: [['–', '-']] },
        { prompt: 'Most ___ the people at the party were young.', blanks: [['of']] },
        { prompt: 'Some ___ my clothes are too small.', blanks: [['of']] },
        { prompt: 'Some ___ shops open on Sundays.', blanks: [['–', '-']] },
        { prompt: 'None ___ us knew the way.', blanks: [['of']] },
        { prompt: 'No ___ cars are allowed in the centre.', blanks: [['–', '-']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'The most people like chocolate.', answers: ['Most people like chocolate.'] },
        { prompt: 'Most of people are friendly.', answers: ['Most people are friendly.'] },
        { prompt: 'Some my friends are coming.', answers: ['Some of my friends are coming.'] },
        { prompt: 'None of they came.', answers: ['None of them came.'] },
        { prompt: 'All of students were tired.', answers: ['All the students were tired.', 'All of the students were tired.', 'All students were tired.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['Most', 'of', 'the', 'shops', 'were', 'closed.'], fr: 'La plupart des magasins étaient fermés.' },
        { words: ['None', 'of', 'us', 'were', 'ready.'], fr: 'Aucun de nous n’était prêt.' },
        { words: ['Some', 'people', 'don’t', 'like', 'cats.'], fr: 'Certaines personnes n’aiment pas les chats.' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'La plupart des gens travaillent.', answers: ['Most people work.'] },
        { prompt: 'Certains de mes amis sont ici.', answers: ['Some of my friends are here.'] },
        { prompt: 'Aucun d’eux ne parle anglais.', answers: ['None of them speak English.', 'None of them speaks English.'] },
        { prompt: 'Tous les enfants aiment jouer.', answers: ['All children like playing.', 'All children like to play.', 'All children love playing.'] },
        { prompt: 'J’ai mangé la plupart des biscuits.', answers: ['I ate most of the biscuits.', 'I have eaten most of the biscuits.', 'I ate most of the cookies.'] },
      ],
    },
  ],
})
