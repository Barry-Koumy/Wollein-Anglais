import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 52,
  title: 'Verbe + to ou verbe + -ing',
  titleEn: 'Verb + to or verb + -ing',
  summary: {
    fr: 'Savoir quels verbes sont suivis de to (decide to go) et lesquels du -ing (enjoy going).',
    en: 'Which verbs take to + infinitive and which take -ing.',
  },
  lesson: [
    {
      title: 'Verbes suivis de to + base',
      titleEn: 'Verbs followed by to + base',
      fr: 'Ces verbes expriment souvent un projet, un souhait ou une décision tournés vers l’avenir :\nwant, need, decide, hope, plan, promise, agree, refuse, offer, learn, forget, try, expect, would like.\n• We decided to stay at home.\n• She promised to call me.',
      en: 'want, need, decide, hope, plan, promise, agree, refuse, offer, learn, forget, would like + to + base.',
      examples: [{ en: 'He refused to answer the question.', fr: 'Il a refusé de répondre à la question.' }],
    },
    {
      title: 'Verbes suivis de -ing',
      titleEn: 'Verbs followed by -ing',
      fr: 'Ces verbes sont toujours suivis de la forme en -ing :\nenjoy, finish, stop, mind, suggest, keep, avoid, imagine, practise, miss, give up, carry on.\n• I don’t mind waiting.\n• He keeps forgetting my name.',
      en: 'enjoy, finish, stop, mind, suggest, keep, avoid, imagine, practise, miss, give up + -ing.',
      examples: [{ en: 'You should avoid eating late at night.', fr: 'Tu devrais éviter de manger tard le soir.' }],
    },
    {
      title: 'Verbes qui acceptent les deux',
      titleEn: 'Verbs that take both',
      fr: 'like, love, hate, prefer, start, begin, continue peuvent être suivis de to ou de -ing, presque sans différence de sens.\n• It started to rain. = It started raining.\n• I love to travel. = I love travelling.\nMais would like est toujours suivi de to : I’d like to go.',
      en: 'like, love, hate, start, begin, continue + to or -ing (same meaning). But would like + to.',
      table: [
        ['+ to', '+ -ing', '+ les deux'],
        ['want, decide, hope', 'enjoy, finish, mind', 'like, love, hate'],
        ['promise, refuse, learn', 'stop, suggest, keep', 'start, begin'],
        ['need, plan, offer', 'avoid, imagine, miss', 'continue, prefer'],
      ],
      tableEn: [
        ['+ to', '+ -ing', '+ both'],
        ['want, decide, hope', 'enjoy, finish, mind', 'like, love, hate'],
        ['promise, refuse, learn', 'stop, suggest, keep', 'start, begin'],
        ['need, plan, offer', 'avoid, imagine, miss', 'continue, prefer'],
      ],
      examples: [{ en: 'I hate getting up early. / I hate to get up early.', fr: 'Je déteste me lever tôt.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: 'I enjoy ___ to music.', options: ['to listen', 'listening'], answer: 1 },
        { prompt: 'She agreed ___ me.', options: ['to help', 'helping'], answer: 0 },
        { prompt: 'Would you mind ___ quiet?', options: ['to be', 'being'], answer: 1 },
        { prompt: 'We’re planning ___ to Greece.', options: ['to go', 'going'], answer: 0 },
        { prompt: 'He suggested ___ a taxi.', options: ['to take', 'taking'], answer: 1 },
        { prompt: 'I’d like ___ a question.', options: ['to ask', 'asking'], answer: 0 },
        { prompt: 'They kept ___ during the film.', options: ['to talk', 'talking'], answer: 1 },
        { prompt: 'Don’t forget ___ the door.', options: ['to lock', 'locking'], answer: 0 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Mets le verbe entre parenthèses à la bonne forme.', en: 'Put the verb in brackets in the correct form.' },
      items: [
        { prompt: 'I’ve decided ___ (learn) Italian.', blanks: [['to learn']] },
        { prompt: 'Have you finished ___ (write) your essay?', blanks: [['writing']] },
        { prompt: 'She refused ___ (pay) the bill.', blanks: [['to pay']] },
        { prompt: 'I miss ___ (live) by the sea.', blanks: [['living']] },
        { prompt: 'He offered ___ (carry) my bag.', blanks: [['to carry']] },
        { prompt: 'Try to avoid ___ (make) the same mistake.', blanks: [['making']] },
        { prompt: 'We hope ___ (see) you at the wedding.', blanks: [['to see']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I don’t mind to wait.', answers: ['I don’t mind waiting.'] },
        { prompt: 'She decided going home.', answers: ['She decided to go home.'] },
        { prompt: 'We enjoyed to swim in the lake.', answers: ['We enjoyed swimming in the lake.'] },
        { prompt: 'He promised calling me.', answers: ['He promised to call me.'] },
        { prompt: 'I’d like going out tonight.', answers: ['I’d like to go out tonight.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Il a arrêté de fumer.', answers: ['He stopped smoking.', 'He has stopped smoking.', 'He gave up smoking.'] },
        { prompt: 'J’espère te revoir.', answers: ['I hope to see you again.'] },
        { prompt: 'Elle a promis de venir.', answers: ['She promised to come.'] },
        { prompt: 'Ça ne me dérange pas d’attendre.', answers: ['I don’t mind waiting.'] },
        { prompt: 'Nous avons décidé de rester.', answers: ['We decided to stay.', 'We have decided to stay.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe le début et la fin de chaque phrase.', en: 'Match the beginnings and endings.' },
      pairs: [
        ['She finally finished', 'painting the kitchen.'],
        ['They’ve decided', 'to sell their house.'],
        ['I really miss', 'seeing my old friends.'],
        ['He forgot', 'to turn off the oven.'],
        ['Would you mind', 'closing the door?'],
      ],
    },
  ],
})
