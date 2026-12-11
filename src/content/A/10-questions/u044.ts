import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 44,
  title: 'Former une question',
  titleEn: 'Making questions',
  summary: {
    fr: 'La règle générale des questions : auxiliaire avant le sujet, ou do / does / did.',
    en: 'The general rule: auxiliary before the subject, or do / does / did.',
  },
  lesson: [
    {
      title: 'L’auxiliaire passe devant le sujet',
      titleEn: 'The auxiliary goes before the subject',
      fr: 'Quand la phrase contient un auxiliaire (be, have, can, will, should…), on le place devant le sujet.\n• You are tired. → Are you tired?\n• She has left. → Has she left?\n• They can help. → Can they help?\nAvec un mot interrogatif, il se place en tête : Where have you been?',
      en: 'Put the auxiliary before the subject: Are you…? Has she…? Can they…? Where have you been?',
      table: [
        ['Mot interrogatif', 'Auxiliaire', 'Sujet', 'Verbe'],
        ['—', 'Is', 'Paul', 'coming?'],
        ['Why', 'are', 'you', 'laughing?'],
        ['How long', 'have', 'they', 'lived here?'],
        ['When', 'will', 'it', 'end?'],
      ],
      tableEn: [
        ['Question word', 'Auxiliary', 'Subject', 'Verb'],
        ['—', 'Is', 'Paul', 'coming?'],
        ['Why', 'are', 'you', 'laughing?'],
        ['How long', 'have', 'they', 'lived here?'],
        ['When', 'will', 'it', 'end?'],
      ],
      examples: [{ en: 'What are you reading?', fr: 'Qu’est-ce que tu lis ?' }],
    },
    {
      title: 'Sans auxiliaire : do / does / did',
      titleEn: 'No auxiliary: do / does / did',
      fr: 'Au présent simple et au prétérit, il n’y a pas d’auxiliaire dans la phrase affirmative. On ajoute donc do / does / did, et le verbe revient à la base.\n• She lives here. → Does she live here?\n• They arrived. → When did they arrive?',
      en: 'Present simple and past simple: add do/does/did and use the base verb.',
      examples: [{ en: 'How did you find the house? — Easily, thanks to the map.', fr: 'Comment as-tu trouvé la maison ? — Facilement, grâce au plan.' }],
    },
  ],
  exercises: [
    {
      type: 'transform',
      instruction: { fr: 'Transforme en question.', en: 'Make a question.' },
      items: [
        { prompt: 'She can play the piano.', answers: ['Can she play the piano?'] },
        { prompt: 'They have finished.', answers: ['Have they finished?'] },
        { prompt: 'He works at night.', answers: ['Does he work at night?'] },
        { prompt: 'You will help me.', answers: ['Will you help me?'] },
        { prompt: 'The children went to bed.', answers: ['Did the children go to bed?'] },
        { prompt: 'It was raining.', answers: ['Was it raining?'] },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète la question avec l’auxiliaire qui convient.', en: 'Complete the question with the right auxiliary.' },
      items: [
        { prompt: 'Where ___ you born?', blanks: [['were']] },
        { prompt: 'What time ___ the train leave?', blanks: [['does']] },
        { prompt: 'How long ___ you known her?', blanks: [['have']] },
        { prompt: 'Why ___ you call me yesterday?', blanks: [['didn’t', 'did']] },
        { prompt: 'What ___ you doing at the moment?', blanks: [['are']] },
        { prompt: 'When ___ you be back?', blanks: [['will']] },
        { prompt: 'Where ___ I park my car?', blanks: [['can', 'should', 'do']] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['Where', 'did', 'you', 'buy', 'it?'], fr: 'Où l’as-tu acheté ?' },
        { words: ['How', 'long', 'have', 'you', 'been', 'here?'], fr: 'Depuis combien de temps es-tu ici ?' },
        { words: ['What', 'are', 'you', 'going', 'to', 'do?'], fr: 'Qu’est-ce que tu vas faire ?' },
        { words: ['Why', 'is', 'the', 'shop', 'closed?'], fr: 'Pourquoi le magasin est-il fermé ?' },
        { words: ['Can', 'you', 'speak', 'more', 'slowly?'], fr: 'Peux-tu parler plus lentement ?' },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'Where you are going?', answers: ['Where are you going?'] },
        { prompt: 'What time you get up?', answers: ['What time do you get up?'] },
        { prompt: 'Did she went to work?', answers: ['Did she go to work?'] },
        { prompt: 'Why he is angry?', answers: ['Why is he angry?'] },
        { prompt: 'Does he can drive?', answers: ['Can he drive?'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Où es-tu né ?', answers: ['Where were you born?'] },
        { prompt: 'Pourquoi pleures-tu ?', answers: ['Why are you crying?'] },
        { prompt: 'Quand l’as-tu vu ?', answers: ['When did you see him?', 'When did you see it?', 'When have you seen him?'] },
        { prompt: 'Peux-tu m’aider ?', answers: ['Can you help me?', 'Could you help me?'] },
        { prompt: 'Qu’est-ce qu’il veut ?', answers: ['What does he want?'] },
      ],
    },
  ],
})
