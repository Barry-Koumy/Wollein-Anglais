import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 66,
  title: 'Singulier et pluriel',
  titleEn: 'Singular and plural',
  summary: {
    fr: 'Former le pluriel des noms (-s, -es, -ies, irréguliers) et connaître les noms toujours pluriels.',
    en: 'Plural spelling (-s, -es, -ies), irregular plurals and always-plural nouns.',
  },
  lesson: [
    {
      title: 'Les règles d’orthographe',
      titleEn: 'Spelling rules',
      fr: '• En général, + s : a car → cars, a day → days\n• Après s, ss, sh, ch, x : + es → bus → buses, box → boxes, watch → watches\n• Consonne + y → ies : city → cities, baby → babies\n• Certains -f / -fe → ves : knife → knives, leaf → leaves, wife → wives',
      en: '+s; +es after s, sh, ch, x; consonant + y → ies; some f/fe → ves.',
      table: [
        ['Singulier', 'Pluriel'],
        ['bus', 'buses'],
        ['dish', 'dishes'],
        ['party', 'parties'],
        ['shelf', 'shelves'],
        ['potato', 'potatoes'],
      ],
      tableEn: [
        ['Singular', 'Plural'],
        ['bus', 'buses'],
        ['dish', 'dishes'],
        ['party', 'parties'],
        ['shelf', 'shelves'],
        ['potato', 'potatoes'],
      ],
      examples: [{ en: 'There are three boxes on the shelves.', fr: 'Il y a trois boîtes sur les étagères.' }],
    },
    {
      title: 'Pluriels irréguliers et noms toujours pluriels',
      titleEn: 'Irregular plurals and plural-only nouns',
      fr: 'Quelques pluriels irréguliers à connaître : man → men, woman → women, child → children, person → people, foot → feet, tooth → teeth, mouse → mice, sheep → sheep, fish → fish.\nCertains noms sont toujours au pluriel : trousers, jeans, shorts, glasses, scissors, pyjamas → My jeans are new. On dit a pair of jeans.\nAttention : people est pluriel → People are friendly here.',
      en: 'Irregular: men, women, children, people, feet, teeth, mice. Always plural: trousers, jeans, glasses, scissors (a pair of…).',
      examples: [{ en: 'These trousers are too long.', fr: 'Ce pantalon est trop long.' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Écris le pluriel.', en: 'Write the plural.' },
      items: [
        { prompt: 'one church → two ___', blanks: [['churches']] },
        { prompt: 'one city → two ___', blanks: [['cities']] },
        { prompt: 'one knife → two ___', blanks: [['knives']] },
        { prompt: 'one child → two ___', blanks: [['children']] },
        { prompt: 'one tooth → two ___', blanks: [['teeth']] },
        { prompt: 'one key → two ___', blanks: [['keys']] },
        { prompt: 'one woman → two ___', blanks: [['women']] },
        { prompt: 'one box → two ___', blanks: [['boxes']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: 'My glasses ___ on the table.', options: ['is', 'are'], answer: 1 },
        { prompt: 'There were a lot of ___ at the concert.', options: ['peoples', 'people'], answer: 1 },
        { prompt: 'I bought ___.', options: ['a new jeans', 'some new jeans'], answer: 1 },
        { prompt: 'The ___ are playing in the garden.', options: ['childs', 'children'], answer: 1 },
        { prompt: 'My ___ hurt after the walk.', options: ['foots', 'feet'], answer: 1 },
        { prompt: 'These scissors ___ very sharp.', options: ['is', 'are'], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I have two babys.', answers: ['I have two babies.'] },
        { prompt: 'My trousers is dirty.', answers: ['My trousers are dirty.'] },
        { prompt: 'There are three mans outside.', answers: ['There are three men outside.'] },
        { prompt: 'The people is very nice.', answers: ['The people are very nice.'] },
        { prompt: 'She washed the dishs.', answers: ['She washed the dishes.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['I', 'need', 'a', 'pair', 'of', 'shorts.'], fr: 'J’ai besoin d’un short.' },
        { words: ['The', 'women', 'are', 'talking', 'outside.'], fr: 'Les femmes parlent dehors.' },
        { words: ['Where', 'are', 'my', 'glasses?'], fr: 'Où sont mes lunettes ?' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Mon pantalon est neuf.', answers: ['My trousers are new.', 'My pants are new.'] },
        { prompt: 'Les gens sont sympathiques.', answers: ['People are friendly.', 'The people are friendly.', 'People are nice.', 'The people are nice.'] },
        { prompt: 'trois souris', answers: ['three mice'] },
        { prompt: 'J’ai mal aux dents.', answers: ['My teeth hurt.', 'I have toothache.', 'I have a toothache.'] },
      ],
    },
  ],
})
