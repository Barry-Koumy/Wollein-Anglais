import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 39,
  title: 'It (temps, météo, distances…)',
  titleEn: 'It (time, weather, distance…)',
  summary: {
    fr: 'Utiliser it comme sujet « vide » pour l’heure, la météo, les distances : It’s raining. It’s 5 km.',
    en: 'it as an empty subject for time, weather, distance and opinions.',
  },
  lesson: [
    {
      title: 'Un sujet obligatoire',
      titleEn: 'A subject is always needed',
      fr: 'En anglais, une phrase a toujours un sujet. Quand il n’y a pas de vrai sujet, on utilise it :\n• l’heure et la date : It’s half past six. It’s Monday.\n• la météo : It’s cold. It’s snowing.\n• les distances : It’s 3 km to the station. How far is it?\n• les jugements : It’s easy. It’s nice to see you.',
      en: 'English always needs a subject: It’s raining. It’s 10 o’clock. It’s far. It’s difficult to say.',
      examples: [
        { en: 'What time is it? — It’s ten to nine.', fr: 'Quelle heure est-il ? — Il est neuf heures moins dix.' },
        { en: 'It’s a long way from here to the coast.', fr: 'C’est loin d’ici jusqu’à la côte.' },
      ],
    },
    {
      title: 'It + be + adjectif + to…',
      titleEn: 'It + be + adjective + to…',
      fr: 'Pour donner son avis sur une action : It’s + adjectif + to + verbe.\n• It’s dangerous to swim here.\n• It was interesting to meet them.\nEn français : « C’est dangereux de nager ici. »',
      en: 'It is + adjective + to + verb: It’s hard to learn Chinese.',
      examples: [{ en: 'It’s important to drink water when it’s hot.', fr: 'C’est important de boire de l’eau quand il fait chaud.' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Complète avec it’s ou is it.', en: 'Complete with it’s or is it.' },
      items: [
        { prompt: '___ very windy today.', blanks: [['It’s', 'It is']] },
        { prompt: 'What day ___ today?', blanks: [['is it']] },
        { prompt: 'How far ___ to the airport?', blanks: [['is it']] },
        { prompt: '___ nice to meet you.', blanks: [['It’s', 'It is']] },
        { prompt: '___ cold outside? Should I take a coat?', blanks: [['Is it']] },
        { prompt: '___ five kilometres from here.', blanks: [['It’s', 'It is']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: '___ raining again.', options: ['Is', 'It’s', 'There’s'], answer: 1 },
        { prompt: '___ a lot of rain here in winter.', options: ['It’s', 'There’s', 'It has'], answer: 1 },
        { prompt: '___ difficult to understand him.', options: ['Is', 'It’s', 'There’s'], answer: 1 },
        { prompt: 'How long ___ from Paris to Lyon by train?', options: ['is it', 'it is', 'is'], answer: 0 },
        { prompt: '___ my birthday tomorrow!', options: ['It’s', 'Is', 'There’s'], answer: 0 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur (le sujet manque !).', en: 'Correct the mistake.' },
      items: [
        { prompt: 'Is very hot today.', answers: ['It is very hot today.'] },
        { prompt: 'Is ten o’clock.', answers: ['It is ten o’clock.'] },
        { prompt: 'Is easy to make this cake.', answers: ['It is easy to make this cake.'] },
        { prompt: 'Was a great party.', answers: ['It was a great party.'] },
        { prompt: 'How far is to the beach?', answers: ['How far is it to the beach?'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['It’s', 'dangerous', 'to', 'swim', 'here.'], fr: 'C’est dangereux de nager ici.' },
        { words: ['What', 'time', 'is', 'it?'], fr: 'Quelle heure est-il ?' },
        { words: ['It', 'was', 'very', 'cold', 'yesterday.'], fr: 'Il faisait très froid hier.' },
        { words: ['How', 'far', 'is', 'it', 'to', 'the', 'station?'], fr: 'La gare est à quelle distance ?' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Il fait chaud.', answers: ['It is hot.', 'It is warm.'] },
        { prompt: 'Il est huit heures.', answers: ['It is eight o’clock.', 'It is eight.', 'It is 8 o’clock.'] },
        { prompt: 'C’est difficile de parler anglais.', answers: ['It is difficult to speak English.', 'It is hard to speak English.'] },
        { prompt: 'Il neige.', answers: ['It is snowing.'] },
        { prompt: 'C’est loin ?', answers: ['Is it far?'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque question à sa réponse.', en: 'Match each question with its answer.' },
      pairs: [
        ['What time is it?', 'It’s quarter past two.'],
        ['What’s the weather like?', 'It’s sunny and warm.'],
        ['How far is it to the museum?', 'It’s about ten minutes on foot.'],
        ['What’s the date today?', 'It’s the third of May.'],
        ['Is it easy to park here?', 'No, it’s almost impossible.'],
      ],
    },
  ],
})
