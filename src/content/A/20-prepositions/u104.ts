import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 104,
  title: 'From… to, until, since, for',
  titleEn: 'From… to, until, since, for',
  summary: {
    fr: 'Exprimer le début, la fin et la durée : from… to, until, since, for.',
    en: 'from… to, until (till), since (starting point), for (duration).',
  },
  lesson: [
    {
      title: 'From… to et until',
      titleEn: 'from… to and until',
      fr: '• from… to (ou until) = de… à : The shop is open from 9 to 6. I work from Monday to Friday.\n• until (ou till) = jusqu’à : I’ll wait until 5 o’clock. Let’s stay until the end.\nAvec until, on regarde la fin de l’action.',
      en: 'from… to = start and end: from 9 to 6. until = up to a time: Wait until 5.',
      examples: [{ en: 'We were on holiday from 2 to 16 August.', fr: 'Nous étions en vacances du 2 au 16 août.' }],
    },
    {
      title: 'Since ou for ?',
      titleEn: 'since or for?',
      fr: 'Avec le present perfect (I have lived here…) :\n• since + point de départ : since 2018, since Monday, since 8 o’clock, since I was a child\n• for + durée : for three years, for a week, for ten minutes, for a long time\nEn français, les deux se traduisent par « depuis » !\nfor s’utilise aussi avec les autres temps : I lived in Rome for two years.',
      en: 'since + starting point (since 2018); for + period of time (for three years).',
      table: [
        ['since (point de départ)', 'for (durée)'],
        ['since Monday', 'for four days'],
        ['since 2015', 'for ten years'],
        ['since 9 o’clock', 'for two hours'],
        ['since I left school', 'for a long time'],
      ],
      tableEn: [
        ['since (starting point)', 'for (period)'],
        ['since Monday', 'for four days'],
        ['since 2015', 'for ten years'],
        ['since 9 o’clock', 'for two hours'],
        ['since I left school', 'for a long time'],
      ],
      examples: [{ en: 'I’ve known her since we were six. I’ve known her for twenty years.', fr: 'Je la connais depuis nos six ans. Je la connais depuis vingt ans.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis since ou for.', en: 'Choose since or for.' },
      items: [
        { prompt: 'I’ve lived here ___ 2019.', options: ['since', 'for'], answer: 0 },
        { prompt: 'She’s been ill ___ a week.', options: ['since', 'for'], answer: 1 },
        { prompt: 'We’ve been waiting ___ an hour.', options: ['since', 'for'], answer: 1 },
        { prompt: 'He hasn’t eaten ___ breakfast.', options: ['since', 'for'], answer: 0 },
        { prompt: 'They’ve been married ___ 30 years.', options: ['since', 'for'], answer: 1 },
        { prompt: 'I haven’t seen her ___ Christmas.', options: ['since', 'for'], answer: 0 },
        { prompt: 'It’s been raining ___ this morning.', options: ['since', 'for'], answer: 0 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec from, to, until, since ou for.', en: 'Complete with from, to, until, since or for.' },
      items: [
        { prompt: 'The museum is open ___ 10 ___ 5.', blanks: [['from'], ['to', 'until', 'till']] },
        { prompt: 'Can you wait ___ I come back?', blanks: [['until', 'till']] },
        { prompt: 'I lived in Spain ___ two years.', blanks: [['for']] },
        { prompt: 'She’s worked here ___ May.', blanks: [['since']] },
        { prompt: 'The shop is closed ___ Monday. It reopens on Tuesday.', blanks: [['until', 'till']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I’ve lived here since five years.', answers: ['I’ve lived here for five years.'] },
        { prompt: 'She has worked here for 2020.', answers: ['She has worked here since 2020.'] },
        { prompt: 'I work since 9 to 5.', answers: ['I work from 9 to 5.'] },
        { prompt: 'I’ve been here for 10 o’clock.', answers: ['I’ve been here since 10 o’clock.'] },
        { prompt: 'Wait here since I come back.', answers: ['Wait here until I come back.', 'Wait here till I come back.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'J’habite ici depuis 2010.', answers: ['I have lived here since 2010.', 'I’ve lived here since 2010.', 'I’ve been living here since 2010.'] },
        { prompt: 'J’attends depuis une heure.', answers: ['I have been waiting for an hour.', 'I’ve been waiting for an hour.', 'I have waited for an hour.'] },
        { prompt: 'du lundi au vendredi', answers: ['from Monday to Friday', 'from Monday until Friday'] },
        { prompt: 'Je reste jusqu’à dimanche.', answers: ['I’m staying until Sunday.', 'I am staying until Sunday.', 'I’m staying till Sunday.', 'I stay until Sunday.'] },
        { prompt: 'Je la connais depuis longtemps.', answers: ['I have known her for a long time.', 'I’ve known her for a long time.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['I’ve', 'been', 'here', 'since', 'eight', 'o’clock.'], fr: 'Je suis ici depuis huit heures.' },
        { words: ['We', 'waited', 'until', 'midnight.'], fr: 'Nous avons attendu jusqu’à minuit.' },
        { words: ['She', 'studied', 'for', 'three', 'hours.'], fr: 'Elle a étudié pendant trois heures.' },
      ],
    },
  ],
})
