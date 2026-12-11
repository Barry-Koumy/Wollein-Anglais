import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 70,
  title: 'The',
  titleEn: 'The',
  summary: {
    fr: 'Les emplois fixes de the : the same, the cinema, the radio, the morning… et ses absences : TV, breakfast, next week.',
    en: 'Fixed uses of the (the same, the cinema, the radio, in the morning) and no the (TV, breakfast, next week).',
  },
  lesson: [
    {
      title: 'Expressions avec the',
      titleEn: 'Expressions with the',
      fr: 'On dit toujours :\n• the same : We live in the same street.\n• the cinema, the theatre : I went to the cinema.\n• the radio : I listen to the radio.\n• the sea, the countryside, the mountains\n• in the morning / afternoon / evening\n• the top / the bottom / the end / the middle',
      en: 'the same, the cinema, the theatre, the radio, the sea, the countryside, in the morning, the end.',
      examples: [{ en: 'We spent the day by the sea.', fr: 'Nous avons passé la journée au bord de la mer.' }],
    },
    {
      title: 'Pas de the',
      titleEn: 'No the',
      fr: 'En revanche, on ne met pas the dans :\n• television / TV : I watched TV. (mais : Turn off the TV = l’appareil)\n• les repas : have breakfast / lunch / dinner\n• next / last + temps : next week, last month (et non « the next week »)\n• at night, at Christmas',
      en: 'No the: watch TV, have breakfast, next week, last year, at night.',
      table: [
        ['Avec the', 'Sans the'],
        ['listen to the radio', 'watch TV'],
        ['go to the cinema', 'have dinner'],
        ['in the morning', 'at night'],
        ['the same day', 'next Monday'],
      ],
      tableEn: [
        ['With the', 'Without the'],
        ['listen to the radio', 'watch TV'],
        ['go to the cinema', 'have dinner'],
        ['in the morning', 'at night'],
        ['the same day', 'next Monday'],
      ],
      examples: [{ en: 'What did you have for lunch? — I watched TV and forgot to eat!', fr: 'Qu’as-tu mangé à midi ? — J’ai regardé la télé et j’ai oublié de manger !' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Avec ou sans the ?', en: 'With or without the?' },
      items: [
        { prompt: 'I often listen to ___ radio in the car.', options: ['the', '—'], answer: 0 },
        { prompt: 'What’s on ___ TV tonight?', options: ['the', '—'], answer: 1 },
        { prompt: 'Let’s go to ___ cinema.', options: ['the', '—'], answer: 0 },
        { prompt: 'We had ___ dinner at eight.', options: ['the', '—'], answer: 1 },
        { prompt: 'I’ll see you ___ next week.', options: ['the', '—'], answer: 1 },
        { prompt: 'They live in ___ countryside.', options: ['the', '—'], answer: 0 },
        { prompt: 'I don’t like driving at ___ night.', options: ['the', '—'], answer: 1 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec the, ou écris – s’il ne faut rien.', en: 'Complete with the, or write – for nothing.' },
      items: [
        { prompt: 'She and I were born on ___ same day.', blanks: [['the']] },
        { prompt: 'I usually have ___ breakfast at seven.', blanks: [['–', '-']] },
        { prompt: 'I work best in ___ morning.', blanks: [['the']] },
        { prompt: 'We went to Spain ___ last summer.', blanks: [['–', '-']] },
        { prompt: 'Your name is at ___ top of the list.', blanks: [['the']] },
        { prompt: 'We swam in ___ sea every day.', blanks: [['the']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I watched the TV all evening.', answers: ['I watched TV all evening.'] },
        { prompt: 'We are in same class.', answers: ['We are in the same class.'] },
        { prompt: 'I’ll call you the next week.', answers: ['I’ll call you next week.'] },
        { prompt: 'What did you have for the lunch?', answers: ['What did you have for lunch?'] },
        { prompt: 'I get up early in morning.', answers: ['I get up early in the morning.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Je regarde la télé.', answers: ['I’m watching TV.', 'I watch TV.', 'I am watching TV.', 'I’m watching television.'] },
        { prompt: 'Nous sommes allés au cinéma.', answers: ['We went to the cinema.', 'We have been to the cinema.'] },
        { prompt: 'à la fin du film', answers: ['at the end of the film', 'at the end of the movie'] },
        { prompt: 'Je pars la semaine prochaine.', answers: ['I’m leaving next week.', 'I am leaving next week.', 'I leave next week.'] },
        { prompt: 'Ils habitent dans la même rue.', answers: ['They live in the same street.', 'They live on the same street.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['We', 'had', 'lunch', 'by', 'the', 'sea.'], fr: 'Nous avons déjeuné au bord de la mer.' },
        { words: ['I', 'heard', 'it', 'on', 'the', 'radio.'], fr: 'Je l’ai entendu à la radio.' },
        { words: ['She', 'works', 'at', 'night.'], fr: 'Elle travaille la nuit.' },
      ],
    },
  ],
})
