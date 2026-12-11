import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 22,
  title: 'Passif : is being done / has been done',
  titleEn: 'Passive: is being done / has been done',
  summary: {
    fr: 'Le passif au présent continu (is being repaired) et au present perfect (has been sold).',
    en: 'The passive in the present continuous and present perfect.',
  },
  lesson: [
    {
      title: 'Passif en cours : is being + participe',
      titleEn: 'In progress: is being + participle',
      fr: 'Pour une action passive en train de se faire : am / is / are + being + participe passé.\n• The road is being repaired. → La route est en cours de réparation.\n• We are being watched! → On nous observe !',
      en: 'am/is/are being + past participle for passive actions in progress.',
      examples: [
        { en: 'My car is being serviced, so I’m taking the bus.', fr: 'Ma voiture est en révision, alors je prends le bus.' },
        { en: 'A new hospital is being built near the station.', fr: 'Un nouvel hôpital est en construction près de la gare.' },
      ],
    },
    {
      title: 'Passif accompli : has been + participe',
      titleEn: 'Completed: has been + participle',
      fr: 'Pour une action passive terminée avec un résultat maintenant : have / has + been + participe passé.\n• The house has been sold. → La maison a été vendue (elle n’est plus à vendre).\n• All the tickets have been booked.',
      en: 'have/has been + past participle for completed passive actions with a present result.',
      table: [
        ['Temps', 'Actif', 'Passif'],
        ['Présent continu', 'They are painting the door.', 'The door is being painted.'],
        ['Present perfect', 'They have painted the door.', 'The door has been painted.'],
      ],
      tableEn: [
        ['Tense', 'Active', 'Passive'],
        ['Present continuous', 'They are painting the door.', 'The door is being painted.'],
        ['Present perfect', 'They have painted the door.', 'The door has been painted.'],
      ],
      examples: [{ en: 'Your order has been sent.', fr: 'Votre commande a été expédiée.' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Mets le verbe au passif présent continu.', en: 'Put the verb in the present continuous passive.' },
      items: [
        { prompt: 'The kitchen ___ (paint) at the moment.', blanks: [['is being painted']] },
        { prompt: 'Two new bridges ___ (build).', blanks: [['are being built']] },
        { prompt: 'Your room ___ (clean) right now.', blanks: [['is being cleaned']] },
        { prompt: 'I think we ___ (follow).', blanks: [['are being followed', '’re being followed']] },
        { prompt: 'The problem ___ (discuss) in the meeting.', blanks: [['is being discussed']] },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Mets le verbe au passif present perfect.', en: 'Put the verb in the present perfect passive.' },
      items: [
        { prompt: 'My wallet ___ (steal)!', blanks: [['has been stolen', '’s been stolen']] },
        { prompt: 'The flights ___ (cancel).', blanks: [['have been cancelled', 'have been canceled']] },
        { prompt: 'The results ___ (publish).', blanks: [['have been published']] },
        { prompt: 'This film ___ (translate) into 30 languages.', blanks: [['has been translated']] },
        { prompt: 'Has the report ___ (finish) yet?', blanks: [['been finished']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: 'Sorry, the lift ___ repaired. Use the stairs.', options: ['is being', 'has been', 'is'], answer: 0 },
        { prompt: 'Good news: the lift ___ repaired. You can use it.', options: ['is being', 'has been', 'was being'], answer: 1 },
        { prompt: 'The meeting ___ postponed until Friday.', options: ['has been', 'has being', 'is been'], answer: 0 },
        { prompt: 'Our house ___ painted this week, so it’s a mess.', options: ['is being', 'has been', 'been'], answer: 0 },
        { prompt: 'All the cakes ___ eaten. There are none left.', options: ['are being', 'have been', 'has been'], answer: 1 },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Mets la phrase au passif (sans by).', en: 'Make the sentence passive (without by).' },
      items: [
        { prompt: 'Someone is using the computer.', answers: ['The computer is being used.'] },
        { prompt: 'Somebody has opened the window.', answers: ['The window has been opened.'] },
        { prompt: 'They are building a new stadium.', answers: ['A new stadium is being built.'] },
        { prompt: 'They have changed the date.', answers: ['The date has been changed.'] },
        { prompt: 'Someone has taken my umbrella.', answers: ['My umbrella has been taken.'] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'The road is been repaired.', answers: ['The road is being repaired.', 'The road has been repaired.'] },
        { prompt: 'My bag has being stolen.', answers: ['My bag has been stolen.'] },
        { prompt: 'The house have been sold.', answers: ['The house has been sold.'] },
        { prompt: 'The letters are being send now.', answers: ['The letters are being sent now.'] },
        { prompt: 'Dinner has been cook.', answers: ['Dinner has been cooked.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais avec le passif.', en: 'Translate into English using the passive.' },
      items: [
        { prompt: 'La voiture est en réparation.', answers: ['The car is being repaired.'] },
        { prompt: 'Le vol a été annulé.', answers: ['The flight has been cancelled.', 'The flight has been canceled.', 'The flight was cancelled.', 'The flight was canceled.'] },
        { prompt: 'Un nouveau pont est en construction.', answers: ['A new bridge is being built.'] },
        { prompt: 'Les billets ont été vendus.', answers: ['The tickets have been sold.'] },
      ],
    },
  ],
})
