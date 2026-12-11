import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 87,
  title: 'Comparatif : older, more expensive',
  titleEn: 'Comparatives: older, more expensive',
  summary: {
    fr: 'Former le comparatif : -er pour les adjectifs courts, more pour les longs, et les irréguliers.',
    en: 'Short adjectives + -er; long adjectives: more + adjective; irregular: better, worse, further.',
  },
  lesson: [
    {
      title: 'Adjectifs courts : -er',
      titleEn: 'Short adjectives: -er',
      fr: 'Pour les adjectifs d’une syllabe, on ajoute -er :\nold → older, cheap → cheaper, tall → taller\nOrthographe :\n• -e → -r : nice → nicer, large → larger\n• consonne-voyelle-consonne → on double : big → bigger, hot → hotter\n• adjectifs de 2 syllabes en -y → -ier : easy → easier, happy → happier, busy → busier',
      en: 'One syllable: + er (cheaper, bigger, nicer). Two syllables ending in -y: -ier (easier, happier).',
      examples: [{ en: 'My bag is heavier than yours.', fr: 'Mon sac est plus lourd que le tien.' }],
    },
    {
      title: 'Adjectifs longs : more',
      titleEn: 'Long adjectives: more',
      fr: 'Pour les adjectifs de deux syllabes ou plus (sauf en -y), on met more devant :\nmore expensive, more interesting, more beautiful, more modern, more careful\nIrréguliers à connaître :\n• good → better\n• bad → worse\n• far → further / farther',
      en: 'Two or more syllables: more + adjective (more expensive). Irregular: good → better, bad → worse, far → further.',
      table: [
        ['Adjectif', 'Comparatif'],
        ['cheap', 'cheaper'],
        ['thin', 'thinner'],
        ['funny', 'funnier'],
        ['famous', 'more famous'],
        ['good', 'better'],
        ['bad', 'worse'],
      ],
      tableEn: [
        ['Adjective', 'Comparative'],
        ['cheap', 'cheaper'],
        ['thin', 'thinner'],
        ['funny', 'funnier'],
        ['famous', 'more famous'],
        ['good', 'better'],
        ['bad', 'worse'],
      ],
      examples: [{ en: 'The weather is worse today, but tomorrow will be better.', fr: 'Le temps est pire aujourd’hui, mais demain sera meilleur.' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Écris le comparatif.', en: 'Write the comparative.' },
      items: [
        { prompt: 'small → ___', blanks: [['smaller']] },
        { prompt: 'hot → ___', blanks: [['hotter']] },
        { prompt: 'easy → ___', blanks: [['easier']] },
        { prompt: 'expensive → ___', blanks: [['more expensive']] },
        { prompt: 'good → ___', blanks: [['better']] },
        { prompt: 'nice → ___', blanks: [['nicer']] },
        { prompt: 'bad → ___', blanks: [['worse']] },
        { prompt: 'dangerous → ___', blanks: [['more dangerous']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: 'This test is ___ than the last one.', options: ['difficulter', 'more difficult'], answer: 1 },
        { prompt: 'Trains are ___ than planes.', options: ['slower', 'more slow'], answer: 0 },
        { prompt: 'I feel ___ today than yesterday.', options: ['gooder', 'better'], answer: 1 },
        { prompt: 'She is ___ than her sister.', options: ['busier', 'more busy'], answer: 0 },
        { prompt: 'The second film was ___ than the first.', options: ['badder', 'worse'], answer: 1 },
        { prompt: 'My new flat is ___ than the old one.', options: ['bigger', 'biger'], answer: 0 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'This car is more cheap.', answers: ['This car is cheaper.'] },
        { prompt: 'She is more happier now.', answers: ['She is happier now.'] },
        { prompt: 'Your idea is more good.', answers: ['Your idea is better.'] },
        { prompt: 'This book is interestinger.', answers: ['This book is more interesting.'] },
        { prompt: 'The sea is hoter today.', answers: ['The sea is hotter today.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'plus grand', answers: ['bigger', 'taller', 'larger'] },
        { prompt: 'plus intéressant', answers: ['more interesting'] },
        { prompt: 'Ça va mieux.', answers: ['It’s better.', 'I feel better.', 'It is better.'] },
        { prompt: 'C’est pire.', answers: ['It’s worse.', 'It is worse.', 'That’s worse.'] },
        { prompt: 'plus facile', answers: ['easier'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque adjectif à son comparatif.', en: 'Match each adjective with its comparative.' },
      pairs: [
        ['far', 'further'],
        ['thin', 'thinner'],
        ['heavy', 'heavier'],
        ['modern', 'more modern'],
        ['late', 'later'],
      ],
    },
  ],
})
