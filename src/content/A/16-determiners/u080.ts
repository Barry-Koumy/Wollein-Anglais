import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 80,
  title: 'Every et all',
  titleEn: 'Every and all',
  summary: {
    fr: 'every + nom singulier (every day), all + nom pluriel (all the students), et every day ≠ all day.',
    en: 'every + singular noun; all + plural/uncountable; every day ≠ all day.',
  },
  lesson: [
    {
      title: 'Every + singulier',
      titleEn: 'every + singular',
      fr: 'every signifie « chaque / tous les ». Il est suivi d’un nom singulier et d’un verbe au singulier.\n• Every student has a laptop. (Tous les élèves ont un portable.)\n• I go swimming every Sunday.\nComparer : every student = all the students (même sens, mais all + pluriel).',
      en: 'every + singular noun + singular verb: Every student has a laptop. = All the students have laptops.',
      examples: [{ en: 'Every room in the hotel has a balcony.', fr: 'Toutes les chambres de l’hôtel ont un balcon.' }],
    },
    {
      title: 'Every day ou all day ?',
      titleEn: 'every day or all day?',
      fr: 'Attention à la différence :\n• every day = tous les jours (lundi, mardi, mercredi…)\n• all day = toute la journée (du matin au soir)\nDe même : every morning (chaque matin) / all morning (toute la matinée), every week / all week.\nAvec all + nom pluriel : All my friends live here. All the shops were closed.',
      en: 'every day = Monday, Tuesday, Wednesday…; all day = the whole day. all + plural: all my friends.',
      table: [
        ['every', 'all'],
        ['every day (tous les jours)', 'all day (toute la journée)'],
        ['every child', 'all (the) children'],
        ['Every seat was taken.', 'All the seats were taken.'],
      ],
      tableEn: [
        ['every', 'all'],
        ['every day (each day)', 'all day (the whole day)'],
        ['every child', 'all (the) children'],
        ['Every seat was taken.', 'All the seats were taken.'],
      ],
      examples: [{ en: 'It rained all day, so we stayed in.', fr: 'Il a plu toute la journée, alors nous sommes restés à l’intérieur.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis every ou all.', en: 'Choose every or all.' },
      items: [
        { prompt: 'I go to the gym ___ Monday.', options: ['every', 'all'], answer: 0 },
        { prompt: '___ the windows were open.', options: ['Every', 'All'], answer: 1 },
        { prompt: 'I was so tired that I slept ___ day.', options: ['every', 'all'], answer: 1 },
        { prompt: '___ house in this street is white.', options: ['Every', 'All'], answer: 0 },
        { prompt: 'She knows ___ the answers.', options: ['every', 'all'], answer: 1 },
        { prompt: 'We go on holiday ___ summer.', options: ['every', 'all'], answer: 0 },
        { prompt: 'I worked ___ week without a break.', options: ['every', 'all'], answer: 1 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec le verbe au bon nombre (singulier ou pluriel).', en: 'Complete with the verb in singular or plural.' },
      items: [
        { prompt: 'Every child ___ (need) love.', blanks: [['needs']] },
        { prompt: 'All children ___ (need) love.', blanks: [['need']] },
        { prompt: 'Every room ___ (be) clean.', blanks: [['is']] },
        { prompt: 'All the rooms ___ (be) clean.', blanks: [['are']] },
        { prompt: 'Everybody ___ (want) to come.', blanks: [['wants']] },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Réécris avec all.', en: 'Rewrite with all.' },
      items: [
        { prompt: 'Every student passed.', answers: ['All the students passed.', 'All students passed.'] },
        { prompt: 'Every shop was closed.', answers: ['All the shops were closed.'] },
        { prompt: 'Every player is tired.', answers: ['All the players are tired.'] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'Every students have a book.', answers: ['Every student has a book.', 'All the students have a book.'] },
        { prompt: 'I play tennis all Saturday. (chaque samedi)', answers: ['I play tennis every Saturday.'] },
        { prompt: 'All the house is empty.', answers: ['The whole house is empty.', 'All the houses are empty.'] },
        { prompt: 'Every people were happy.', answers: ['Everybody was happy.', 'All the people were happy.', 'Everyone was happy.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Je cours tous les matins.', answers: ['I run every morning.', 'I go running every morning.'] },
        { prompt: 'J’ai travaillé toute la matinée.', answers: ['I worked all morning.', 'I have worked all morning.', 'I’ve worked all morning.'] },
        { prompt: 'Tous mes amis sont venus.', answers: ['All my friends came.', 'All of my friends came.'] },
        { prompt: 'Chaque chambre a une douche.', answers: ['Every room has a shower.', 'Each room has a shower.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['It', 'snowed', 'all', 'night.'], fr: 'Il a neigé toute la nuit.' },
        { words: ['Every', 'seat', 'was', 'taken.'], fr: 'Toutes les places étaient prises.' },
        { words: ['All', 'the', 'lights', 'were', 'off.'], fr: 'Toutes les lumières étaient éteintes.' },
      ],
    },
  ],
})
