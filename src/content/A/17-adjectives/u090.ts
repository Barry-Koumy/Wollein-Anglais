import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 90,
  title: 'Superlatif : the oldest, the most…',
  titleEn: 'Superlatives: the oldest, the most…',
  summary: {
    fr: 'Dire « le plus… » : the + -est pour les adjectifs courts, the most pour les longs.',
    en: 'the + -est for short adjectives; the most + long adjectives; the best, the worst.',
  },
  lesson: [
    {
      title: 'Formation',
      titleEn: 'Formation',
      fr: 'Le superlatif se forme comme le comparatif, avec the devant :\n• adjectif court : the + -est → the oldest, the biggest, the nicest, the easiest\n• adjectif long : the most + adjectif → the most expensive, the most beautiful\n• irréguliers : good → the best, bad → the worst, far → the furthest',
      en: 'the + -est (the oldest, the biggest); the most + long adjective; the best, the worst, the furthest.',
      table: [
        ['Adjectif', 'Comparatif', 'Superlatif'],
        ['long', 'longer', 'the longest'],
        ['hot', 'hotter', 'the hottest'],
        ['happy', 'happier', 'the happiest'],
        ['famous', 'more famous', 'the most famous'],
        ['good', 'better', 'the best'],
        ['bad', 'worse', 'the worst'],
      ],
      tableEn: [
        ['Adjective', 'Comparative', 'Superlative'],
        ['long', 'longer', 'the longest'],
        ['hot', 'hotter', 'the hottest'],
        ['happy', 'happier', 'the happiest'],
        ['famous', 'more famous', 'the most famous'],
        ['good', 'better', 'the best'],
        ['bad', 'worse', 'the worst'],
      ],
      examples: [{ en: 'The Nile is the longest river in Africa.', fr: 'Le Nil est le plus long fleuve d’Afrique.' }],
    },
    {
      title: 'In ou of ? Et le present perfect',
      titleEn: 'in or of? And the present perfect',
      fr: '• the… in + lieu / groupe : the tallest building in the world, the best student in the class\n• the… of + période ou nombre : the best day of my life, the oldest of the three\nOn utilise souvent le superlatif avec le present perfect + ever :\n• It’s the best film I’ve ever seen.',
      en: 'in + place/group (the tallest in the world); of + period (the best day of my life). The best… I’ve ever…',
      examples: [{ en: 'That was the worst meal I’ve ever eaten.', fr: 'C’était le pire repas que j’aie jamais mangé.' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Écris le superlatif (avec the).', en: 'Write the superlative (with the).' },
      items: [
        { prompt: 'cheap → ___', blanks: [['the cheapest']] },
        { prompt: 'big → ___', blanks: [['the biggest']] },
        { prompt: 'funny → ___', blanks: [['the funniest']] },
        { prompt: 'important → ___', blanks: [['the most important']] },
        { prompt: 'good → ___', blanks: [['the best']] },
        { prompt: 'bad → ___', blanks: [['the worst']] },
        { prompt: 'safe → ___', blanks: [['the safest']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne réponse.', en: 'Choose the correct answer.' },
      items: [
        { prompt: 'Everest is the highest mountain ___ the world.', options: ['in', 'of'], answer: 0 },
        { prompt: 'It was the happiest day ___ my life.', options: ['in', 'of'], answer: 1 },
        { prompt: 'This is the ___ book I’ve ever read.', options: ['most good', 'best', 'better'], answer: 1 },
        { prompt: 'She’s the ___ person in our team.', options: ['most clever', 'cleverest', 'more clever'], answer: 1 },
        { prompt: 'August is usually the ___ month.', options: ['hotest', 'hottest', 'most hot'], answer: 1 },
        { prompt: 'It’s the ___ expensive hotel in town.', options: ['more', 'most', 'much'], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'He is the most tall in the class.', answers: ['He is the tallest in the class.'] },
        { prompt: 'It’s the more beautiful city in Europe.', answers: ['It’s the most beautiful city in Europe.'] },
        { prompt: 'She’s the best player of the team.', answers: ['She’s the best player in the team.'] },
        { prompt: 'That was the baddest day ever.', answers: ['That was the worst day ever.'] },
        { prompt: 'It’s best restaurant in town.', answers: ['It’s the best restaurant in town.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'le plus grand pays du monde', answers: ['the biggest country in the world', 'the largest country in the world'] },
        { prompt: 'C’est le meilleur film que j’aie jamais vu.', answers: ['It’s the best film I’ve ever seen.', 'It is the best film I have ever seen.', 'It’s the best movie I’ve ever seen.'] },
        { prompt: 'la personne la plus drôle', answers: ['the funniest person'] },
        { prompt: 'le jour le plus froid de l’année', answers: ['the coldest day of the year'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['She', 'is', 'the', 'youngest', 'in', 'the', 'family.'], fr: 'Elle est la plus jeune de la famille.' },
        { words: ['What’s', 'the', 'most', 'popular', 'sport', 'here?'], fr: 'Quel est le sport le plus populaire ici ?' },
        { words: ['It', 'was', 'the', 'worst', 'day', 'of', 'my', 'life.'], fr: 'C’était le pire jour de ma vie.' },
      ],
    },
  ],
})
