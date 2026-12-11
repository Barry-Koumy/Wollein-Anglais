import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 19,
  title: 'For, since, ago',
  titleEn: 'For, since, ago',
  summary: {
    fr: 'Ne plus confondre for (une durée), since (un point de départ) et ago (il y a).',
    en: 'for = a period, since = a starting point, ago = before now.',
  },
  lesson: [
    {
      title: 'For et since : « depuis »',
      titleEn: 'For and since',
      fr: '« Depuis » se traduit de deux façons :\n• for + une durée : for two hours, for three days, for a long time\n• since + un point de départ : since 9 o’clock, since Monday, since 2018, since I was a child\nAstuce : si tu peux compter (deux heures, trois ans), c’est for.',
      en: 'for + a period of time (for two hours). since + the start time (since Monday).',
      table: [
        ['for (durée)', 'since (point de départ)'],
        ['for ten minutes', 'since 8:30'],
        ['for two weeks', 'since last Tuesday'],
        ['for six months', 'since January'],
        ['for ages', 'since I was born'],
      ],
      tableEn: [
        ['for (period)', 'since (starting point)'],
        ['for ten minutes', 'since 8:30'],
        ['for two weeks', 'since last Tuesday'],
        ['for six months', 'since January'],
        ['for ages', 'since I was born'],
      ],
      examples: [
        { en: 'I’ve worked here for six months — since January.', fr: 'Je travaille ici depuis six mois — depuis janvier.' },
      ],
    },
    {
      title: 'Ago : « il y a »',
      titleEn: 'Ago',
      fr: 'ago se place après une durée et signifie « il y a ». Il s’emploie avec le prétérit, car il indique un moment terminé.\n• I met her two years ago. → Je l’ai rencontrée il y a deux ans.\n• The film started ten minutes ago.',
      en: 'period + ago = before now. Use it with the past simple: two years ago.',
      examples: [{ en: 'She left an hour ago.', fr: 'Elle est partie il y a une heure.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis for ou since.', en: 'Choose for or since.' },
      items: [
        { prompt: 'I’ve been here ___ ten o’clock.', options: ['for', 'since'], answer: 1 },
        { prompt: 'We’ve lived in Lille ___ three years.', options: ['for', 'since'], answer: 0 },
        { prompt: 'She hasn’t eaten ___ breakfast.', options: ['for', 'since'], answer: 1 },
        { prompt: 'They’ve been married ___ a long time.', options: ['for', 'since'], answer: 0 },
        { prompt: 'I haven’t seen him ___ last summer.', options: ['for', 'since'], answer: 1 },
        { prompt: 'He’s been ill ___ a week.', options: ['for', 'since'], answer: 0 },
        { prompt: 'It’s been cold ___ Christmas.', options: ['for', 'since'], answer: 1 },
        { prompt: 'I’ve known her ___ we were kids.', options: ['for', 'since'], answer: 1 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec for, since ou ago.', en: 'Complete with for, since or ago.' },
      items: [
        { prompt: 'I bought this phone two years ___.', blanks: [['ago']] },
        { prompt: 'She has been at the gym ___ two hours.', blanks: [['for']] },
        { prompt: 'The shop opened a month ___.', blanks: [['ago']] },
        { prompt: 'We haven’t had a holiday ___ 2021.', blanks: [['since']] },
        { prompt: 'He moved to London five years ___.', blanks: [['ago']] },
        { prompt: 'I’ve been waiting ___ 3 pm.', blanks: [['since']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I’ve lived here since five years.', answers: ['I’ve lived here for five years.'] },
        { prompt: 'She arrived since two hours.', answers: ['She arrived two hours ago.'] },
        { prompt: 'We have met three years ago.', answers: ['We met three years ago.'] },
        { prompt: 'He’s been here for Monday.', answers: ['He’s been here since Monday.'] },
        { prompt: 'I saw him ago two days.', answers: ['I saw him two days ago.'] },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Réécris la phrase avec for (aujourd’hui on est en 2026).', en: 'Rewrite the sentence with for (it is now 2026).' },
      items: [
        { prompt: 'I have lived here since 2020.', answers: ['I have lived here for six years.', 'I have lived here for 6 years.'] },
        { prompt: 'She has worked here since 2023.', answers: ['She has worked here for three years.', 'She has worked here for 3 years.'] },
        { prompt: 'They have been friends since 2016.', answers: ['They have been friends for ten years.', 'They have been friends for 10 years.'] },
        { prompt: 'He has had his car since 2025.', answers: ['He has had his car for a year.', 'He has had his car for one year.', 'He has had his car for 1 year.'] },
        { prompt: 'We have been married since 2006.', answers: ['We have been married for twenty years.', 'We have been married for 20 years.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Je suis arrivé il y a dix minutes.', answers: ['I arrived ten minutes ago.', 'I arrived 10 minutes ago.'] },
        { prompt: 'Elle travaille ici depuis 2022.', answers: ['She has worked here since 2022.', 'She has been working here since 2022.'] },
        { prompt: 'Nous attendons depuis vingt minutes.', answers: ['We have been waiting for twenty minutes.', 'We have been waiting for 20 minutes.', 'We have waited for twenty minutes.'] },
        { prompt: 'Il est parti il y a une semaine.', answers: ['He left a week ago.', 'He left one week ago.'] },
        { prompt: 'Je ne l’ai pas vu depuis lundi.', answers: ['I haven’t seen him since Monday.', 'I haven’t seen it since Monday.'] },
      ],
    },
  ],
})
