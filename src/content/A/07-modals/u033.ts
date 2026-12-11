import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 33,
  title: 'Have to',
  titleEn: 'Have to',
  summary: {
    fr: 'Exprimer une obligation venant de l’extérieur, à tous les temps : I have to work on Saturday.',
    en: 'have to for obligations, in all tenses.',
  },
  lesson: [
    {
      title: 'Have to = être obligé de',
      titleEn: 'have to = it is necessary',
      fr: 'have to + verbe de base exprime une obligation, souvent imposée par une règle ou une situation. Avec he / she / it : has to.\n• I have to wear a uniform at work.\n• She has to take the bus every day.\nIl existe à tous les temps : had to (passé), will have to (futur).',
      en: 'have/has to + base verb. Past: had to. Future: will have to.',
      table: [
        ['Temps', 'Forme', 'Exemple'],
        ['Présent', 'have / has to', 'I have to get up early.'],
        ['Passé', 'had to', 'We had to wait.'],
        ['Futur', 'will have to', 'You’ll have to pay.'],
      ],
      tableEn: [
        ['Tense', 'Form', 'Example'],
        ['Present', 'have / has to', 'I have to get up early.'],
        ['Past', 'had to', 'We had to wait.'],
        ['Future', 'will have to', 'You’ll have to pay.'],
      ],
      examples: [{ en: 'The shop was closed, so we had to go somewhere else.', fr: 'Le magasin était fermé, alors nous avons dû aller ailleurs.' }],
    },
    {
      title: 'Questions et négations avec do',
      titleEn: 'Questions and negatives with do',
      fr: 'have to se comporte comme un verbe ordinaire : on utilise do / does / did.\n• Do you have to work tomorrow?\n• She doesn’t have to wear a suit. → Elle n’est pas obligée (ce n’est pas nécessaire).\n• Did you have to pay?\nAttention : don’t have to = pas obligé, mais mustn’t = interdit.',
      en: 'Do you have to…? / I don’t have to (= not necessary). Compare with mustn’t (= forbidden).',
      examples: [{ en: 'You don’t have to come if you’re busy.', fr: 'Tu n’es pas obligé de venir si tu es occupé.' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Complète avec have to, has to ou had to.', en: 'Complete with have to, has to or had to.' },
      items: [
        { prompt: 'My sister ___ work on Saturdays.', blanks: [['has to']] },
        { prompt: 'We ___ leave early yesterday.', blanks: [['had to']] },
        { prompt: 'I ___ go to the dentist tomorrow.', blanks: [['have to']] },
        { prompt: 'He ___ take his medicine three times a day.', blanks: [['has to']] },
        { prompt: 'Last year they ___ sell their car.', blanks: [['had to']] },
        { prompt: 'Students ___ wear a uniform at this school.', blanks: [['have to']] },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Transforme en question.', en: 'Make a question.' },
      items: [
        { prompt: 'You have to go now.', answers: ['Do you have to go now?'] },
        { prompt: 'She has to work late.', answers: ['Does she have to work late?'] },
        { prompt: 'They had to wait a long time.', answers: ['Did they have to wait a long time?'] },
        { prompt: 'We have to book.', answers: ['Do we have to book?'] },
        { prompt: 'He had to pay a fine.', answers: ['Did he have to pay a fine?'] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: 'It’s a holiday. We ___ go to school.', options: ['don’t have to', 'mustn’t', 'haven’t to'], answer: 0 },
        { prompt: 'You ___ drive without a licence. It’s illegal.', options: ['don’t have to', 'mustn’t'], answer: 1 },
        { prompt: '___ she have to work tomorrow?', options: ['Do', 'Does', 'Has'], answer: 1 },
        { prompt: 'I ___ call my boss last night.', options: ['must', 'had to', 'have to'], answer: 1 },
        { prompt: 'If you miss the bus, you’ll ___ walk.', options: ['have to', 'must', 'had to'], answer: 0 },
        { prompt: 'He doesn’t ___ get up early.', options: ['has to', 'have to', 'having to'], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'She have to study.', answers: ['She has to study.'] },
        { prompt: 'Do you have go?', answers: ['Do you have to go?'] },
        { prompt: 'I didn’t had to pay.', answers: ['I didn’t have to pay.'] },
        { prompt: 'He doesn’t has to come.', answers: ['He doesn’t have to come.'] },
        { prompt: 'We musted wait.', answers: ['We had to wait.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais avec have to.', en: 'Translate into English with have to.' },
      items: [
        { prompt: 'Je dois travailler demain.', answers: ['I have to work tomorrow.'] },
        { prompt: 'Elle n’est pas obligée de venir.', answers: ['She doesn’t have to come.'] },
        { prompt: 'Nous avons dû attendre une heure.', answers: ['We had to wait an hour.', 'We had to wait for an hour.', 'We had to wait one hour.'] },
        { prompt: 'Est-ce que tu dois partir ?', answers: ['Do you have to go?', 'Do you have to leave?'] },
        { prompt: 'Il devra payer.', answers: ['He will have to pay.'] },
      ],
    },
  ],
})
