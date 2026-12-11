import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 23,
  title: 'Be, have, do aux temps présents et passés',
  titleEn: 'Be, have, do in present and past tenses',
  summary: {
    fr: 'Comprendre le rôle des auxiliaires be, have et do dans tous les temps vus jusqu’ici.',
    en: 'How the auxiliaries be, have and do build the tenses.',
  },
  lesson: [
    {
      title: 'Trois auxiliaires, trois rôles',
      titleEn: 'Three auxiliaries, three jobs',
      fr: 'Les temps anglais se construisent avec un auxiliaire :\n• be + -ing → formes continues (I am working, she was sleeping) ; be + participe → passif (it is made)\n• have + participe passé → present perfect (I have finished)\n• do / does / did → questions et négations au présent simple et au prétérit (Do you know? I didn’t go)',
      en: 'be + -ing (continuous), be + participle (passive), have + participle (perfect), do/does/did (simple questions and negatives).',
      table: [
        ['Auxiliaire', 'Forme du verbe', 'Exemple'],
        ['be', 'verbe + -ing', 'She is reading.'],
        ['be', 'participe passé', 'It was built in 1900.'],
        ['have', 'participe passé', 'They have left.'],
        ['do / does / did', 'base verbale', 'Did you call?'],
      ],
      tableEn: [
        ['Auxiliary', 'Verb form', 'Example'],
        ['be', 'verb + -ing', 'She is reading.'],
        ['be', 'past participle', 'It was built in 1900.'],
        ['have', 'past participle', 'They have left.'],
        ['do / does / did', 'base form', 'Did you call?'],
      ],
      examples: [{ en: 'Are you coming? Have you eaten? Do you want a drink?', fr: 'Tu viens ? Tu as mangé ? Tu veux boire quelque chose ?' }],
    },
    {
      title: 'Questions et négations : on utilise l’auxiliaire',
      titleEn: 'Questions and negatives use the auxiliary',
      fr: 'Pour une question, on place l’auxiliaire devant le sujet. Pour une négation, on ajoute not après l’auxiliaire. S’il n’y a pas d’auxiliaire (présent simple, prétérit), on ajoute do / does / did.\n• She is working. → Is she working? She isn’t working.\n• She works. → Does she work? She doesn’t work.',
      en: 'Question: auxiliary before the subject. Negative: auxiliary + not. No auxiliary? Add do/does/did.',
      examples: [{ en: 'Has he finished? — No, he hasn’t. He didn’t start until ten.', fr: 'Il a fini ? — Non. Il n’a commencé qu’à dix heures.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis le bon auxiliaire.', en: 'Choose the correct auxiliary.' },
      items: [
        { prompt: '___ you speak Chinese?', options: ['Are', 'Do', 'Have'], answer: 1 },
        { prompt: '___ you ever been to Ireland?', options: ['Have', 'Did', 'Are'], answer: 0 },
        { prompt: 'Where ___ you going?', options: ['do', 'are', 'have'], answer: 1 },
        { prompt: 'What ___ you do last weekend?', options: ['did', 'were', 'have'], answer: 0 },
        { prompt: '___ the windows cleaned yesterday?', options: ['Did', 'Were', 'Have'], answer: 1 },
        { prompt: 'Why ___ she crying?', options: ['does', 'is', 'has'], answer: 1 },
        { prompt: '___ they finished yet?', options: ['Did', 'Have', 'Are'], answer: 1 },
        { prompt: 'How often ___ he go running?', options: ['does', 'is', 'has'], answer: 0 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec la forme négative de l’auxiliaire.', en: 'Complete with the negative auxiliary.' },
      items: [
        { prompt: 'I ___ seen him today.', blanks: [['haven’t', 'have not']] },
        { prompt: 'She ___ like cheese.', blanks: [['doesn’t', 'does not']] },
        { prompt: 'They ___ watching TV, they’re reading.', blanks: [['aren’t', 'are not']] },
        { prompt: 'We ___ go out last night.', blanks: [['didn’t', 'did not']] },
        { prompt: 'The car ___ been repaired yet.', blanks: [['hasn’t', 'has not']] },
        { prompt: 'I ___ sleeping when you called.', blanks: [['wasn’t', 'was not']] },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Transforme en question.', en: 'Make a question.' },
      items: [
        { prompt: 'She has finished her work.', answers: ['Has she finished her work?'] },
        { prompt: 'They were playing chess.', answers: ['Were they playing chess?'] },
        { prompt: 'He lives near here.', answers: ['Does he live near here?'] },
        { prompt: 'You saw the accident.', answers: ['Did you see the accident?'] },
        { prompt: 'The letter was posted.', answers: ['Was the letter posted?'] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'Do you finished?', answers: ['Have you finished?', 'Did you finish?'] },
        { prompt: 'Are you like coffee?', answers: ['Do you like coffee?'] },
        { prompt: 'She hasn’t went home.', answers: ['She hasn’t gone home.'] },
        { prompt: 'Did they arrived?', answers: ['Did they arrive?'] },
        { prompt: 'He doesn’t working today.', answers: ['He isn’t working today.', 'He doesn’t work today.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'As-tu fini ?', answers: ['Have you finished?'] },
        { prompt: 'Est-ce qu’il travaille aujourd’hui ?', answers: ['Is he working today?', 'Does he work today?'] },
        { prompt: 'Elle n’a pas appelé.', answers: ['She didn’t call.', 'She hasn’t called.'] },
        { prompt: 'Ils ne regardaient pas.', answers: ['They weren’t watching.', 'They were not looking.', 'They weren’t looking.'] },
      ],
    },
  ],
})
