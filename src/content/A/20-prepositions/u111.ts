import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 111,
  title: 'On, at, by, with, about',
  titleEn: 'On, at, by, with, about',
  summary: {
    fr: 'Des expressions courantes : on holiday, at 100 km/h, by car, a man with a beard, a book about history.',
    en: 'on holiday, at 100 km/h, by car, with a beard, a book about history.',
  },
  lesson: [
    {
      title: 'On, at et by',
      titleEn: 'on, at and by',
      fr: '• on : on holiday, on TV, on the radio, on the phone, on fire, on time (à l’heure)\n• at : at the age of 20, at 50 km/h, at 30 degrees\n• by : moyen de transport (by car, by bus, by plane, mais on foot), auteur (a book by Dickens), et « à côté de » (by the window)',
      en: 'on holiday / TV / the phone / time; at the age of / at 100 km/h; by car, a book by…, by the window.',
      examples: [{ en: 'She learnt to drive at the age of 17 and now she goes to work by car.', fr: 'Elle a appris à conduire à 17 ans et maintenant elle va au travail en voiture.' }],
    },
    {
      title: 'With, without et about',
      titleEn: 'with, without and about',
      fr: '• with = avec, ou pour décrire quelqu’un / quelque chose : a girl with long hair, a room with a view\n• without = sans : coffee without sugar\n• about = au sujet de, sur : a film about the war, What are you talking about?',
      en: 'with (a man with a beard), without (tea without milk), about (a book about history).',
      table: [
        ['Préposition', 'Exemple'],
        ['on', 'We met on holiday.'],
        ['at', 'He drove at 130 km/h.'],
        ['by', 'a song by the Beatles'],
        ['with', 'a house with a red door'],
        ['about', 'a documentary about bees'],
      ],
      tableEn: [
        ['Preposition', 'Example'],
        ['on', 'We met on holiday.'],
        ['at', 'He drove at 130 km/h.'],
        ['by', 'a song by the Beatles'],
        ['with', 'a house with a red door'],
        ['about', 'a documentary about bees'],
      ],
      examples: [{ en: 'Who’s the woman with the glasses? — The one talking on the phone?', fr: 'Qui est la femme avec les lunettes ? — Celle qui parle au téléphone ?' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne préposition.', en: 'Choose the correct preposition.' },
      items: [
        { prompt: 'They’re ___ holiday in Spain.', options: ['on', 'in', 'at'], answer: 0 },
        { prompt: 'I watched it ___ TV.', options: ['in', 'on', 'at'], answer: 1 },
        { prompt: 'We travelled ___ train.', options: ['by', 'with', 'on'], answer: 0 },
        { prompt: 'She left school ___ the age of 16.', options: ['in', 'at', 'on'], answer: 1 },
        { prompt: 'This is a painting ___ Monet.', options: ['of', 'by', 'from'], answer: 1 },
        { prompt: 'I’d like a room ___ a sea view.', options: ['with', 'by', 'of'], answer: 0 },
        { prompt: 'It’s a book ___ dinosaurs.', options: ['on about', 'about', 'with'], answer: 1 },
        { prompt: 'The train arrived ___ time.', options: ['in', 'on', 'at'], answer: 1 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec on, at, by, with, without ou about.', en: 'Complete with on, at, by, with, without or about.' },
      items: [
        { prompt: 'Can you call back later? I’m ___ the phone.', blanks: [['on']] },
        { prompt: 'I drink my coffee ___ sugar. I don’t like it sweet.', blanks: [['without']] },
        { prompt: 'Who’s the man ___ the beard?', blanks: [['with']] },
        { prompt: 'The car was going ___ 90 km/h.', blanks: [['at']] },
        { prompt: 'What’s the film ___?', blanks: [['about']] },
        { prompt: 'I always sit ___ the window on the plane.', blanks: [['by', 'next to']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'We went there with car.', answers: ['We went there by car.'] },
        { prompt: 'I saw it in TV.', answers: ['I saw it on TV.'] },
        { prompt: 'She is in holiday.', answers: ['She is on holiday.'] },
        { prompt: 'It’s a song of Adele.', answers: ['It’s a song by Adele.'] },
        { prompt: 'We came by foot.', answers: ['We came on foot.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['I', 'met', 'her', 'on', 'holiday.'], fr: 'Je l’ai rencontrée en vacances.' },
        { words: ['It’s', 'a', 'film', 'about', 'love.'], fr: 'C’est un film sur l’amour.' },
        { words: ['She’s', 'the', 'girl', 'with', 'red', 'hair.'], fr: 'C’est la fille aux cheveux roux.' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'en vacances', answers: ['on holiday', 'on vacation'] },
        { prompt: 'un livre sur l’histoire', answers: ['a book about history', 'a book on history'] },
        { prompt: 'une fille aux cheveux longs', answers: ['a girl with long hair'] },
        { prompt: 'Je suis venu en bus.', answers: ['I came by bus.'] },
        { prompt: 'un thé sans lait', answers: ['a tea without milk', 'tea without milk'] },
      ],
    },
  ],
})
