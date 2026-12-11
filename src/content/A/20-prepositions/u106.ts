import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 106,
  title: 'Lieu : in, at, on (1)',
  titleEn: 'Place: in, at, on (1)',
  summary: {
    fr: 'in = dans (un espace fermé), at = à (un point), on = sur (une surface).',
    en: 'in = inside a space, at = at a point, on = on a surface.',
  },
  lesson: [
    {
      title: 'Trois idées de base',
      titleEn: 'Three basic ideas',
      fr: '• in = à l’intérieur d’un espace : in a room, in the box, in the garden, in the water, in a car\n• at = à un point, un endroit précis : at the door, at the bus stop, at the traffic lights, at the end of the street\n• on = sur une surface : on the table, on the wall, on the floor, on the door, on page 10',
      en: 'in = inside (in the box); at = a point (at the door); on = a surface (on the wall).',
      table: [
        ['in', 'at', 'on'],
        ['in the kitchen', 'at the window', 'on the shelf'],
        ['in my pocket', 'at the corner', 'on the ceiling'],
        ['in the sea', 'at the top of the page', 'on the beach'],
      ],
      tableEn: [
        ['in', 'at', 'on'],
        ['in the kitchen', 'at the window', 'on the shelf'],
        ['in my pocket', 'at the corner', 'on the ceiling'],
        ['in the sea', 'at the top of the page', 'on the beach'],
      ],
      examples: [{ en: 'There’s a man at the door with a parcel in his hand.', fr: 'Il y a un homme à la porte avec un colis à la main.' }],
    },
    {
      title: 'Expressions fréquentes',
      titleEn: 'Common expressions',
      fr: '• in : in a line / queue, in the sky, in a photo, in the newspaper, in the middle\n• at : at the top / bottom, at the front / back (of a building)\n• on : on the left / right, on the first floor, on the map, on a menu, on a list\nAttention : sur une photo = in a photo.',
      en: 'in a photo, in the sky, in the middle; at the top/bottom; on the left/right, on the first floor, on the menu.',
      examples: [{ en: 'Who is the woman on the left in this photo?', fr: 'Qui est la femme à gauche sur cette photo ?' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis in, at ou on.', en: 'Choose in, at or on.' },
      items: [
        { prompt: 'The milk is ___ the fridge.', options: ['in', 'at', 'on'], answer: 0 },
        { prompt: 'There’s a picture ___ the wall.', options: ['in', 'at', 'on'], answer: 2 },
        { prompt: 'Wait for me ___ the bus stop.', options: ['in', 'at', 'on'], answer: 1 },
        { prompt: 'Look at the birds ___ the sky!', options: ['in', 'at', 'on'], answer: 0 },
        { prompt: 'Our flat is ___ the second floor.', options: ['in', 'at', 'on'], answer: 2 },
        { prompt: 'Turn left ___ the traffic lights.', options: ['in', 'at', 'on'], answer: 1 },
        { prompt: 'Who’s the man ___ this photo?', options: ['in', 'at', 'on'], answer: 0 },
        { prompt: 'Sign your name ___ the bottom of the page.', options: ['in', 'at', 'on'], answer: 1 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec in, at ou on.', en: 'Complete with in, at or on.' },
      items: [
        { prompt: 'My keys are ___ my bag.', blanks: [['in']] },
        { prompt: 'Somebody is ___ the door.', blanks: [['at']] },
        { prompt: 'Your glasses are ___ the table.', blanks: [['on']] },
        { prompt: 'The children are playing ___ the garden.', blanks: [['in']] },
        { prompt: 'The bank is ___ the right.', blanks: [['on']] },
        { prompt: 'Our house is ___ the end of the street.', blanks: [['at']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'The cat is sleeping in the sofa.', answers: ['The cat is sleeping on the sofa.'] },
        { prompt: 'She lives at the third floor.', answers: ['She lives on the third floor.'] },
        { prompt: 'I saw it on the newspaper.', answers: ['I saw it in the newspaper.'] },
        { prompt: 'He’s waiting on the bus stop.', answers: ['He’s waiting at the bus stop.'] },
        { prompt: 'You look great on this photo.', answers: ['You look great in this photo.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'dans la cuisine', answers: ['in the kitchen'] },
        { prompt: 'sur la table', answers: ['on the table'] },
        { prompt: 'à la porte', answers: ['at the door'] },
        { prompt: 'Il habite au premier étage.', answers: ['He lives on the first floor.'] },
        { prompt: 'sur la photo', answers: ['in the photo', 'in the picture'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['The', 'book', 'is', 'on', 'the', 'shelf.'], fr: 'Le livre est sur l’étagère.' },
        { words: ['There', 'is', 'someone', 'at', 'the', 'window.'], fr: 'Il y a quelqu’un à la fenêtre.' },
        { words: ['We', 'swam', 'in', 'the', 'lake.'], fr: 'Nous avons nagé dans le lac.' },
      ],
    },
  ],
})
