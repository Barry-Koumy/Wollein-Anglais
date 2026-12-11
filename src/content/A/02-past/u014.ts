import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 14,
  title: 'Passé continu ou prétérit ?',
  titleEn: 'Past continuous or past simple?',
  summary: {
    fr: 'Raconter une histoire : une action en cours (was doing) interrompue par une autre (did).',
    en: 'Telling stories: an action in progress interrupted by another one.',
  },
  lesson: [
    {
      title: 'Une action longue et une action courte',
      titleEn: 'A long action and a short action',
      fr: 'Dans un récit, le passé continu donne le décor (ce qui était en cours), et le prétérit raconte l’événement (ce qui s’est produit).\n• I was walking home when I saw an accident.\n• While she was cooking, the phone rang.\nwhen introduit souvent l’action courte, while l’action longue.',
      en: 'Past continuous = background action in progress; past simple = the event that happened.',
      examples: [
        { en: 'We were having dinner when the lights went out.', fr: 'Nous dînions quand les lumières se sont éteintes.' },
        { en: 'While I was waiting for the bus, I met an old friend.', fr: 'Pendant que j’attendais le bus, j’ai croisé un vieil ami.' },
      ],
    },
    {
      title: 'Des actions qui se suivent',
      titleEn: 'Actions one after another',
      fr: 'Quand plusieurs actions se succèdent, on utilise le prétérit pour chacune :\n• When the alarm rang, I got up, had a shower and left.\nComparer :\n• When she arrived, we were eating. (nous avions déjà commencé)\n• When she arrived, we ate. (elle est arrivée, puis nous avons mangé)',
      en: 'For a sequence of actions, use the past simple. Compare: we were eating (already started) / we ate (after she arrived).',
      examples: [{ en: 'He opened the door, looked around and walked in.', fr: 'Il a ouvert la porte, a regardé autour de lui et est entré.' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Mets les verbes au passé continu ou au prétérit.', en: 'Use the past continuous or the past simple.' },
      items: [
        { prompt: 'I ___ (read) when the doorbell ___ (ring).', blanks: [['was reading'], ['rang']] },
        { prompt: 'She ___ (fall) while she ___ (run).', blanks: [['fell'], ['was running']] },
        { prompt: 'When we ___ (arrive), it ___ (rain).', blanks: [['arrived'], ['was raining']] },
        { prompt: 'They ___ (play) tennis when the storm ___ (start).', blanks: [['were playing'], ['started']] },
        { prompt: 'He ___ (cut) his finger while he ___ (cook).', blanks: [['cut'], ['was cooking']] },
        { prompt: 'I ___ (see) Julie while I ___ (shop).', blanks: [['saw'], ['was shopping']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: 'The phone rang while I ___ a shower.', options: ['had', 'was having'], answer: 1 },
        { prompt: 'When I saw the spider, I ___.', options: ['screamed', 'was screaming'], answer: 0 },
        { prompt: 'We ___ along the beach when we found a bottle.', options: ['walked', 'were walking'], answer: 1 },
        { prompt: 'She ___ her keys, opened the door and went in.', options: ['took', 'was taking'], answer: 0 },
        { prompt: 'What ___ when the accident happened?', options: ['did you do', 'were you doing'], answer: 1 },
        { prompt: 'It ___ when we left the house.', options: ['was snowing', 'snowed'], answer: 0 },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['I', 'was', 'sleeping', 'when', 'you', 'arrived.'], alt: ['When you arrived I was sleeping.', 'When you arrived, I was sleeping.'], fr: 'Je dormais quand tu es arrivé.' },
        { words: ['While', 'she', 'was', 'driving,', 'she', 'had', 'an', 'idea.'], fr: 'Pendant qu’elle conduisait, elle a eu une idée.' },
        { words: ['The', 'lights', 'went', 'out', 'while', 'we', 'were', 'eating.'], fr: 'Les lumières se sont éteintes pendant que nous mangions.' },
        { words: ['He', 'broke', 'his', 'leg', 'when', 'he', 'was', 'skiing.'], fr: 'Il s’est cassé la jambe en faisant du ski.' },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I was seeing a fox while I was jogging.', answers: ['I saw a fox while I was jogging.'] },
        { prompt: 'When the film ended, we were going home.', answers: ['When the film ended, we went home.'] },
        { prompt: 'She read when I came in.', answers: ['She was reading when I came in.'] },
        { prompt: 'While I cooked, I was burning my hand.', answers: ['While I was cooking, I burnt my hand.', 'While I was cooking, I burned my hand.'] },
        { prompt: 'They were watch TV when I called.', answers: ['They were watching TV when I called.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Je dormais quand le téléphone a sonné.', answers: ['I was sleeping when the phone rang.'] },
        { prompt: 'Il pleuvait quand nous sommes partis.', answers: ['It was raining when we left.'] },
        { prompt: 'Elle est tombée pendant qu’elle courait.', answers: ['She fell while she was running.', 'She fell when she was running.'] },
        { prompt: 'Que faisais-tu quand je t’ai appelé ?', answers: ['What were you doing when I called you?', 'What were you doing when I phoned you?'] },
        { prompt: 'Nous avons vu un renard pendant que nous marchions.', answers: ['We saw a fox while we were walking.', 'We saw a fox when we were walking.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe le début et la fin de chaque phrase.', en: 'Match the beginnings and endings.' },
      pairs: [
        ['I was having a bath', 'when someone knocked at the door.'],
        ['The dog started barking', 'while we were sleeping.'],
        ['She was crossing the road', 'when she dropped her phone.'],
        ['We met each other', 'while we were studying in Berlin.'],
        ['He was singing in the shower', 'when the water went cold.'],
      ],
    },
  ],
})
