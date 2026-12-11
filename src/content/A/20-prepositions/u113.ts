import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 113,
  title: 'Verbe + préposition',
  titleEn: 'Verb + preposition',
  summary: {
    fr: 'Les verbes suivis d’une préposition fixe : listen to, wait for, look at, depend on…',
    en: 'Verbs with fixed prepositions: listen to, wait for, look at, depend on…',
  },
  lesson: [
    {
      title: 'Les plus courants',
      titleEn: 'The most common',
      fr: 'Beaucoup de verbes anglais ont besoin d’une préposition, souvent différente du français (ou absente en français) :\n• listen to (écouter), look at (regarder), wait for (attendre), ask for (demander)\n• talk / speak to someone (parler à), talk about something (parler de)\n• think about / of (penser à), dream of / about (rêver de)\n• depend on (dépendre de), pay for (payer quelque chose), belong to (appartenir à)',
      en: 'listen to, look at, wait for, ask for, talk to/about, think about, depend on, pay for, belong to.',
      table: [
        ['Français', 'Anglais'],
        ['écouter la radio', 'listen to the radio'],
        ['attendre le bus', 'wait for the bus'],
        ['regarder la photo', 'look at the photo'],
        ['payer le repas', 'pay for the meal'],
        ['ça dépend du temps', 'it depends on the weather'],
      ],
      tableEn: [
        ['French', 'English'],
        ['écouter la radio', 'listen to the radio'],
        ['attendre le bus', 'wait for the bus'],
        ['regarder la photo', 'look at the photo'],
        ['payer le repas', 'pay for the meal'],
        ['ça dépend du temps', 'it depends on the weather'],
      ],
      examples: [{ en: 'Who does this bag belong to?', fr: 'À qui appartient ce sac ?' }],
    },
    {
      title: 'Sans préposition',
      titleEn: 'No preposition',
      fr: 'À l’inverse, certains verbes n’ont pas de préposition en anglais :\n• phone / call someone (téléphoner à quelqu’un) → I phoned my mum.\n• answer a question (répondre à)\n• enter a room (entrer dans)\n• discuss something (discuter de) → We discussed the plan.',
      en: 'No preposition: phone someone, answer a question, enter a room, discuss something.',
      examples: [{ en: 'Did you answer her email? — Not yet, but I phoned her.', fr: 'Tu as répondu à son e-mail ? — Pas encore, mais je lui ai téléphoné.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne préposition (– = aucune).', en: 'Choose the correct preposition (– = none).' },
      items: [
        { prompt: 'I’m waiting ___ my sister.', options: ['for', 'at', '–'], answer: 0 },
        { prompt: 'Listen ___ me!', options: ['–', 'to', 'at'], answer: 1 },
        { prompt: 'Look ___ this beautiful sunset.', options: ['at', 'to', '–'], answer: 0 },
        { prompt: 'Please answer ___ the question.', options: ['to', 'at', '–'], answer: 2 },
        { prompt: 'It depends ___ the price.', options: ['of', 'on', 'from'], answer: 1 },
        { prompt: 'I’ll phone ___ you tomorrow.', options: ['to', 'at', '–'], answer: 2 },
        { prompt: 'Who paid ___ the drinks?', options: ['for', '–', 'to'], answer: 0 },
        { prompt: 'What are you thinking ___?', options: ['about', 'on', 'to'], answer: 0 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec to, at, for, on, about ou – (rien).', en: 'Complete with to, at, for, on, about or – (nothing).' },
      items: [
        { prompt: 'Can I speak ___ the manager?', blanks: [['to']] },
        { prompt: 'We discussed ___ the problem for hours.', blanks: [['–', '-']] },
        { prompt: 'She asked ___ the bill.', blanks: [['for']] },
        { prompt: 'This car belongs ___ my uncle.', blanks: [['to']] },
        { prompt: 'Don’t look ___ me like that!', blanks: [['at']] },
        { prompt: 'I often dream ___ flying.', blanks: [['about', 'of']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I’m listening music.', answers: ['I’m listening to music.'] },
        { prompt: 'Wait me here.', answers: ['Wait for me here.'] },
        { prompt: 'I called to my brother.', answers: ['I called my brother.'] },
        { prompt: 'It depends of the weather.', answers: ['It depends on the weather.'] },
        { prompt: 'She entered in the room.', answers: ['She entered the room.', 'She went into the room.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['What', 'are', 'you', 'looking', 'at?'], fr: 'Qu’est-ce que tu regardes ?' },
        { words: ['I’m', 'waiting', 'for', 'a', 'phone', 'call.'], fr: 'J’attends un appel.' },
        { words: ['Who', 'does', 'this', 'coat', 'belong', 'to?'], fr: 'À qui est ce manteau ?' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'J’attends le train.', answers: ['I’m waiting for the train.', 'I am waiting for the train.'] },
        { prompt: 'Regarde-moi !', answers: ['Look at me!'] },
        { prompt: 'Ça dépend de toi.', answers: ['It depends on you.'] },
        { prompt: 'J’ai téléphoné à Marie.', answers: ['I phoned Marie.', 'I called Marie.', 'I rang Marie.'] },
        { prompt: 'Écoute cette chanson.', answers: ['Listen to this song.'] },
      ],
    },
  ],
})
