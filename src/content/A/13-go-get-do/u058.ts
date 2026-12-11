import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 58,
  title: 'Have',
  titleEn: 'Have',
  summary: {
    fr: 'Have pour la possession et dans de nombreuses expressions d’action : have breakfast, have a shower, have fun.',
    en: 'have for possession and in many action expressions.',
  },
  lesson: [
    {
      title: 'Have dans les expressions d’action',
      titleEn: 'have in action expressions',
      fr: 'have s’utilise dans beaucoup d’expressions où le français emploie d’autres verbes :\n• repas : have breakfast / lunch / dinner, have a coffee\n• soins : have a shower, have a bath, have a rest, have a nap\n• expériences : have a good time, have fun, have a party, have a problem, have a look, have a chat, have a baby\nDans ces cas, have peut se mettre au présent continu (I’m having lunch) et on n’utilise pas have got.',
      en: 'have + noun = an action: have lunch, have a shower, have a good time, have a look. Can be continuous; no have got.',
      table: [
        ['Expression', 'Sens'],
        ['have breakfast', 'prendre le petit-déjeuner'],
        ['have a shower', 'prendre une douche'],
        ['have a good time', 'passer un bon moment'],
        ['have a look', 'jeter un coup d’œil'],
        ['have a rest', 'se reposer'],
      ],
      tableEn: [
        ['Expression', 'Meaning'],
        ['have breakfast', 'eat the morning meal'],
        ['have a shower', 'wash under a shower'],
        ['have a good time', 'enjoy yourself'],
        ['have a look', 'look quickly'],
        ['have a rest', 'relax for a while'],
      ],
      examples: [
        { en: 'Can I call you back? I’m having dinner.', fr: 'Je peux te rappeler ? Je suis en train de dîner.' },
        { en: 'Have a look at this photo!', fr: 'Jette un coup d’œil à cette photo !' },
      ],
    },
    {
      title: 'Questions et négations',
      titleEn: 'Questions and negatives',
      fr: 'Avec ces expressions, on utilise do / does / did pour les questions et les négations :\n• What time do you have lunch?\n• I didn’t have breakfast this morning.\n• Did you have a good weekend?',
      en: 'Use do/does/did: Did you have a good time? I don’t have lunch at home.',
      examples: [{ en: 'Did you have a nice holiday? — Yes, we had a great time.', fr: 'Tu as passé de bonnes vacances ? — Oui, c’était génial.' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Complète avec la bonne forme de have.', en: 'Complete with the correct form of have.' },
      items: [
        { prompt: 'I usually ___ a shower in the morning.', blanks: [['have']] },
        { prompt: 'We ___ a great time at the party last night.', blanks: [['had']] },
        { prompt: 'Don’t call now. They’re ___ dinner.', blanks: [['having']] },
        { prompt: 'Did you ___ a nice weekend?', blanks: [['have']] },
        { prompt: 'She ___ lunch at her desk every day.', blanks: [['has']] },
        { prompt: 'I didn’t ___ breakfast this morning.', blanks: [['have']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: 'I ___ a bath when the phone rang.', options: ['had', 'was having', 'have got'], answer: 1 },
        { prompt: '___ a good trip!', options: ['Have', 'Do', 'Make'], answer: 0 },
        { prompt: 'What time ___ you have lunch?', options: ['have', 'do', 'are'], answer: 1 },
        { prompt: 'Let’s ___ a break.', options: ['have', 'do', 'make'], answer: 0 },
        { prompt: 'They ___ a baby last month.', options: ['had', 'got have', 'have'], answer: 0 },
        { prompt: 'I’m tired. I’m going to ___ a rest.', options: ['have', 'make', 'do'], answer: 0 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I’ve got breakfast at eight.', answers: ['I have breakfast at eight.'] },
        { prompt: 'Did you had a good time?', answers: ['Did you have a good time?'] },
        { prompt: 'She is taking a shower now.', answers: ['She is having a shower now.'] },
        { prompt: 'We haven’t lunch on Sundays.', answers: ['We don’t have lunch on Sundays.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais avec have.', en: 'Translate into English with have.' },
      items: [
        { prompt: 'Je prends une douche.', answers: ['I am having a shower.', 'I have a shower.'] },
        { prompt: 'Amusez-vous bien !', answers: ['Have fun!', 'Have a good time!', 'Have a nice time!'] },
        { prompt: 'Nous avons déjeuné au restaurant.', answers: ['We had lunch at a restaurant.', 'We had lunch in a restaurant.', 'We had lunch at the restaurant.'] },
        { prompt: 'Jette un coup d’œil !', answers: ['Have a look!'] },
        { prompt: 'Est-ce que tu as passé une bonne journée ?', answers: ['Did you have a good day?', 'Did you have a nice day?', 'Have you had a good day?'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['We', 'had', 'a', 'great', 'time', 'in', 'Spain.'], fr: 'Nous avons passé un super moment en Espagne.' },
        { words: ['What', 'time', 'do', 'you', 'have', 'dinner?'], fr: 'À quelle heure dînes-tu ?' },
        { words: ['She’s', 'having', 'a', 'bath', 'right', 'now.'], fr: 'Elle prend un bain en ce moment.' },
        { words: ['I', 'didn’t', 'have', 'time', 'for', 'lunch.'], fr: 'Je n’ai pas eu le temps de déjeuner.' },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe pour former des expressions avec have.', en: 'Match to make expressions with have.' },
      pairs: [
        ['have a', 'party'],
        ['have', 'dinner'],
        ['have a', 'chat'],
        ['have', 'fun'],
        ['have a', 'nap'],
      ],
    },
  ],
})
