import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 51,
  title: 'Infinitif et forme en -ing',
  titleEn: 'Infinitive and -ing form',
  summary: {
    fr: 'Reconnaître les trois formes après un verbe : base (can go), to + base (want to go), -ing (enjoy going).',
    en: 'Base form, to + base form and -ing form after different verbs.',
  },
  lesson: [
    {
      title: 'Trois formes possibles',
      titleEn: 'Three possible forms',
      fr: 'Quand deux verbes se suivent, le second peut prendre trois formes, selon le premier verbe :\n1. base verbale après les modaux et do : I can go, you should go, did you go?\n2. to + base après want, need, decide, hope, plan, learn… : I want to go\n3. -ing après enjoy, finish, stop, mind, suggest… : I enjoy going',
      en: 'Base after modals and do; to + base after want, need, decide…; -ing after enjoy, finish, stop…',
      table: [
        ['Forme', 'Après…', 'Exemple'],
        ['base', 'can, must, will, should, do / did', 'She can swim.'],
        ['to + base', 'want, need, hope, decide, learn', 'She wants to swim.'],
        ['-ing', 'enjoy, finish, stop, mind, suggest', 'She enjoys swimming.'],
      ],
      tableEn: [
        ['Form', 'After…', 'Example'],
        ['base', 'can, must, will, should, do / did', 'She can swim.'],
        ['to + base', 'want, need, hope, decide, learn', 'She wants to swim.'],
        ['-ing', 'enjoy, finish, stop, mind, suggest', 'She enjoys swimming.'],
      ],
      examples: [
        { en: 'I need to buy some bread.', fr: 'J’ai besoin d’acheter du pain.' },
        { en: 'Have you finished eating?', fr: 'As-tu fini de manger ?' },
      ],
    },
    {
      title: 'Le -ing comme nom',
      titleEn: 'The -ing form as a noun',
      fr: 'La forme en -ing peut aussi jouer le rôle d’un nom, souvent en début de phrase. En français, on utilise alors l’infinitif.\n• Swimming is good for you. → Nager est bon pour la santé.\n• Learning a language takes time.',
      en: 'The -ing form can be a subject: Swimming is good for you.',
      examples: [{ en: 'Cooking for ten people is not easy.', fr: 'Cuisiner pour dix personnes n’est pas facile.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: 'I can’t ___ you.', options: ['hear', 'to hear', 'hearing'], answer: 0 },
        { prompt: 'She wants ___ a doctor.', options: ['be', 'to be', 'being'], answer: 1 },
        { prompt: 'We enjoyed ___ the museum.', options: ['visit', 'to visit', 'visiting'], answer: 2 },
        { prompt: 'You should ___ more water.', options: ['drink', 'to drink', 'drinking'], answer: 0 },
        { prompt: 'Have you finished ___ the dishes?', options: ['do', 'to do', 'doing'], answer: 2 },
        { prompt: 'They decided ___ a new car.', options: ['buy', 'to buy', 'buying'], answer: 1 },
        { prompt: '___ is my favourite hobby.', options: ['Read', 'To reading', 'Reading'], answer: 2 },
        { prompt: 'Did you ___ the news?', options: ['hear', 'to hear', 'heard'], answer: 0 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Mets le verbe à la bonne forme.', en: 'Put the verb in the correct form.' },
      items: [
        { prompt: 'I hope ___ (see) you soon.', blanks: [['to see']] },
        { prompt: 'Would you mind ___ (open) the window?', blanks: [['opening']] },
        { prompt: 'You must ___ (wear) a helmet.', blanks: [['wear']] },
        { prompt: 'She’s learning ___ (drive).', blanks: [['to drive']] },
        { prompt: 'He stopped ___ (smoke) last year.', blanks: [['smoking']] },
        { prompt: 'I’ll ___ (call) you tomorrow.', blanks: [['call']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I want go home.', answers: ['I want to go home.'] },
        { prompt: 'She enjoys to dance.', answers: ['She enjoys dancing.'] },
        { prompt: 'You must to listen.', answers: ['You must listen.'] },
        { prompt: 'Swim is good exercise.', answers: ['Swimming is good exercise.'] },
        { prompt: 'We finished to eat at nine.', answers: ['We finished eating at nine.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['I', 'need', 'to', 'buy', 'a', 'new', 'phone.'], fr: 'J’ai besoin d’acheter un nouveau téléphone.' },
        { words: ['Do', 'you', 'enjoy', 'playing', 'chess?'], fr: 'Tu aimes jouer aux échecs ?' },
        { words: ['Running', 'is', 'good', 'for', 'your', 'heart.'], fr: 'Courir est bon pour le cœur.' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Je veux partir.', answers: ['I want to go.', 'I want to leave.'] },
        { prompt: 'J’aime beaucoup cuisiner.', answers: ['I really enjoy cooking.', 'I really like cooking.', 'I love cooking.', 'I enjoy cooking a lot.'] },
        { prompt: 'Lire est important.', answers: ['Reading is important.'] },
        { prompt: 'Il a besoin de dormir.', answers: ['He needs to sleep.'] },
      ],
    },
  ],
})
