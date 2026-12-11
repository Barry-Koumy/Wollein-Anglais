import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 103,
  title: 'Temps : at, on, in',
  titleEn: 'Time: at, on, in',
  summary: {
    fr: 'at + heure, on + jour / date, in + mois / année / saison / partie de la journée.',
    en: 'at + time, on + day/date, in + month/year/season/part of the day.',
  },
  lesson: [
    {
      title: 'Du plus précis au plus large',
      titleEn: 'From precise to general',
      fr: '• at + heure précise et quelques expressions : at 7 o’clock, at midnight, at night, at the weekend, at Christmas\n• on + jour et date : on Monday, on 3 May, on my birthday, on Saturday morning\n• in + période plus longue : in June, in 2010, in (the) summer, in the morning, in the 1990s',
      en: 'at + clock time (at 7), on + day/date (on Monday), in + month/year/season (in June, in 2010).',
      table: [
        ['at', 'on', 'in'],
        ['at 6.30', 'on Friday', 'in April'],
        ['at noon', 'on 25 December', 'in 1999'],
        ['at night', 'on New Year’s Day', 'in winter'],
        ['at the weekend', 'on Sunday evening', 'in the afternoon'],
      ],
      tableEn: [
        ['at', 'on', 'in'],
        ['at 6.30', 'on Friday', 'in April'],
        ['at noon', 'on 25 December', 'in 1999'],
        ['at night', 'on New Year’s Day', 'in winter'],
        ['at the weekend', 'on Sunday evening', 'in the afternoon'],
      ],
      examples: [{ en: 'The shop opens at 9 on weekdays and closes early on Sundays.', fr: 'Le magasin ouvre à 9 h en semaine et ferme tôt le dimanche.' }],
    },
    {
      title: 'Pas de préposition',
      titleEn: 'No preposition',
      fr: 'On ne met pas de préposition devant next, last, this, every, tomorrow, yesterday :\n• I’ll see you next Friday. (et non « on next Friday »)\n• We met last summer.\nin + durée = dans (futur) : The train leaves in ten minutes.',
      en: 'No preposition before next, last, this, every: next Friday, last summer. in ten minutes = ten minutes from now.',
      examples: [{ en: 'I’ll be back in an hour.', fr: 'Je reviens dans une heure.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis at, on ou in.', en: 'Choose at, on or in.' },
      items: [
        { prompt: 'The meeting starts ___ 10 o’clock.', options: ['at', 'on', 'in'], answer: 0 },
        { prompt: 'My birthday is ___ March.', options: ['at', 'on', 'in'], answer: 2 },
        { prompt: 'We play football ___ Saturdays.', options: ['at', 'on', 'in'], answer: 1 },
        { prompt: 'It’s cold ___ winter.', options: ['at', 'on', 'in'], answer: 2 },
        { prompt: 'I can’t sleep ___ night.', options: ['at', 'on', 'in'], answer: 0 },
        { prompt: 'She was born ___ 2005.', options: ['at', 'on', 'in'], answer: 2 },
        { prompt: 'See you ___ Monday morning!', options: ['at', 'on', 'in'], answer: 1 },
        { prompt: 'I always read ___ the evening.', options: ['at', 'on', 'in'], answer: 2 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec at, on, in ou – (rien).', en: 'Complete with at, on, in or – (nothing).' },
      items: [
        { prompt: 'We’re going to Italy ___ next month.', blanks: [['–', '-']] },
        { prompt: 'The film starts ___ 8.15.', blanks: [['at']] },
        { prompt: 'They got married ___ 14 July.', blanks: [['on']] },
        { prompt: 'I’ll call you back ___ five minutes.', blanks: [['in']] },
        { prompt: 'What do you do ___ the weekend?', blanks: [['at']] },
        { prompt: 'I saw him ___ yesterday.', blanks: [['–', '-']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I get up in 7 o’clock.', answers: ['I get up at 7 o’clock.'] },
        { prompt: 'We met in Friday.', answers: ['We met on Friday.'] },
        { prompt: 'She was born on 1998.', answers: ['She was born in 1998.'] },
        { prompt: 'I’ll see you on next week.', answers: ['I’ll see you next week.'] },
        { prompt: 'It snows a lot at January.', answers: ['It snows a lot in January.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['The', 'concert', 'is', 'on', 'Saturday', 'at', 'eight.'], fr: 'Le concert est samedi à vingt heures.' },
        { words: ['We', 'usually', 'go', 'skiing', 'in', 'February.'], fr: 'Nous allons généralement skier en février.' },
        { words: ['I’ll', 'be', 'ready', 'in', 'ten', 'minutes.'], fr: 'Je serai prêt dans dix minutes.' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'à midi', answers: ['at noon', 'at midday', 'at twelve o’clock'] },
        { prompt: 'le lundi', answers: ['on Monday', 'on Mondays'] },
        { prompt: 'en été', answers: ['in summer', 'in the summer'] },
        { prompt: 'Je pars dans deux jours.', answers: ['I’m leaving in two days.', 'I am leaving in two days.', 'I leave in two days.'] },
        { prompt: 'le matin', answers: ['in the morning'] },
      ],
    },
  ],
})
