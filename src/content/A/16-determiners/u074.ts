import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 74,
  title: 'This, that, these, those',
  titleEn: 'This, that, these, those',
  summary: {
    fr: 'Montrer ce qui est proche (this / these) ou éloigné (that / those).',
    en: 'this/these for things near you; that/those for things further away.',
  },
  lesson: [
    {
      title: 'Proche ou éloigné, singulier ou pluriel',
      titleEn: 'Near or far, singular or plural',
      fr: '• this (singulier) / these (pluriel) : ce qui est proche de moi → this bag, these shoes\n• that (singulier) / those (pluriel) : ce qui est plus loin → that house, those trees\nIls peuvent s’utiliser avec ou sans nom : Is this yours? Who are those people?',
      en: 'this/these = near; that/those = far. With or without a noun.',
      table: [
        ['', 'Proche', 'Éloigné'],
        ['Singulier', 'this', 'that'],
        ['Pluriel', 'these', 'those'],
      ],
      tableEn: [
        ['', 'Near', 'Far'],
        ['Singular', 'this', 'that'],
        ['Plural', 'these', 'those'],
      ],
      examples: [{ en: 'These apples are sweet, but those ones are sour.', fr: 'Ces pommes-ci sont sucrées, mais celles-là sont acides.' }],
    },
    {
      title: 'Autres emplois',
      titleEn: 'Other uses',
      fr: '• Au téléphone : Hello, this is Anna. (C’est Anna.) / Is that Mark?\n• Pour présenter quelqu’un : This is my friend Leo.\n• that pour réagir à ce qui vient d’être dit : That’s a great idea! That’s right.\n• this pour le temps présent : this morning, this week ; that pour le passé : that day.',
      en: 'Phone: This is Anna. Is that Mark? Introducing: This is Leo. Reacting: That’s great!',
      examples: [{ en: 'I failed my test. — Oh, that’s a shame.', fr: 'J’ai raté mon examen. — Oh, c’est dommage.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis this, that, these ou those.', en: 'Choose this, that, these or those.' },
      items: [
        { prompt: '(dans ma main) ___ phone is new.', options: ['This', 'These', 'Those'], answer: 0 },
        { prompt: '(là-bas) Look at ___ birds in the sky!', options: ['these', 'those', 'that'], answer: 1 },
        { prompt: '(à mes pieds) ___ shoes are too small.', options: ['These', 'This', 'That'], answer: 0 },
        { prompt: '(au loin) Who is ___ man over there?', options: ['this', 'that', 'those'], answer: 1 },
        { prompt: 'Hello, ___ is Peter. Can I speak to Kate?', options: ['this', 'these', 'those'], answer: 0 },
        { prompt: 'I passed my exam! — ___’s fantastic!', options: ['These', 'That', 'Those'], answer: 1 },
        { prompt: 'Mum, ___ is my friend Lucy.', options: ['this', 'these', 'those'], answer: 0 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Mets la phrase au pluriel.', en: 'Make the sentence plural.' },
      items: [
        { prompt: 'This book is boring. → ___ books are boring.', blanks: [['These']] },
        { prompt: 'That car is fast. → ___ cars are fast.', blanks: [['Those']] },
        { prompt: 'Is this seat free? → Are ___ seats free?', blanks: [['these']] },
        { prompt: 'That woman is a doctor. → ___ women are doctors.', blanks: [['Those']] },
        { prompt: 'This flower smells nice. → ___ flowers smell nice.', blanks: [['These']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'This shoes are expensive.', answers: ['These shoes are expensive.'] },
        { prompt: 'Who are that people?', answers: ['Who are those people?'] },
        { prompt: 'These is my brother.', answers: ['This is my brother.'] },
        { prompt: 'Those house is very old.', answers: ['That house is very old.'] },
        { prompt: 'I like this trousers.', answers: ['I like these trousers.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['Are', 'these', 'your', 'keys?'], fr: 'Ce sont tes clés ?' },
        { words: ['That', 'was', 'a', 'great', 'film!'], fr: 'C’était un super film !' },
        { words: ['I', 'don’t', 'like', 'those', 'curtains.'], fr: 'Je n’aime pas ces rideaux-là.' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Cette robe est jolie. (proche)', answers: ['This dress is pretty.', 'This dress is nice.', 'This dress is beautiful.'] },
        { prompt: 'Ces maisons-là sont grandes.', answers: ['Those houses are big.', 'Those houses are large.'] },
        { prompt: 'C’est une bonne idée !', answers: ['That’s a good idea!', 'That is a good idea!'] },
        { prompt: 'Qui sont ces gens-là ?', answers: ['Who are those people?'] },
        { prompt: 'Ce matin, j’étais fatigué.', answers: ['This morning I was tired.', 'I was tired this morning.'] },
        { prompt: 'Allô, c’est Paul.', answers: ['Hello, this is Paul.', 'Hi, this is Paul.', 'Hello, it’s Paul.'] },
      ],
    },
  ],
})
