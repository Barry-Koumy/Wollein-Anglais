import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 13,
  title: 'Passé continu : I was doing',
  titleEn: 'Past continuous: I was doing',
  summary: {
    fr: 'Décrire une action en cours à un moment du passé : At 8 pm I was having dinner.',
    en: 'Past continuous for actions in progress at a moment in the past.',
  },
  lesson: [
    {
      title: 'Former le passé continu',
      titleEn: 'Forming the past continuous',
      fr: 'On utilise was / were + verbe en -ing.\n• I was reading. / They were playing.\nNégation : wasn’t / weren’t + -ing. Question : Was she sleeping? What were you doing?',
      en: 'was/were + verb-ing. Negative: wasn’t/weren’t + -ing. Question: Was she sleeping?',
      table: [
        ['Sujet', 'was / were', 'verbe + -ing'],
        ['I / he / she / it', 'was', 'working'],
        ['we / you / they', 'were', 'working'],
      ],
      tableEn: [
        ['Subject', 'was / were', 'verb + -ing'],
        ['I / he / she / it', 'was', 'working'],
        ['we / you / they', 'were', 'working'],
      ],
      examples: [{ en: 'What were you doing at midnight? — I was sleeping, of course!', fr: 'Que faisais-tu à minuit ? — Je dormais, bien sûr !' }],
    },
    {
      title: 'Quand l’utiliser ?',
      titleEn: 'When to use it',
      fr: 'Le passé continu décrit une action qui était en cours à un moment précis du passé. L’action avait commencé avant et n’était pas terminée. Il correspond souvent à l’imparfait français (« j’étais en train de… »).\n• At seven o’clock this morning, I was taking a shower.\n• This time last year, we were living in Spain.',
      en: 'Use it for an action in progress at a particular past time.',
      examples: [
        { en: 'It was snowing when we woke up.', fr: 'Il neigeait quand nous nous sommes réveillés.' },
        { en: 'The children were playing in the garden all afternoon.', fr: 'Les enfants ont joué dans le jardin tout l’après-midi.' },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Mets le verbe au passé continu.', en: 'Put the verb in the past continuous.' },
      items: [
        { prompt: 'At 10 pm I ___ (watch) a film.', blanks: [['was watching']] },
        { prompt: 'The sun ___ (shine) all day.', blanks: [['was shining']] },
        { prompt: 'We ___ (wait) for the bus in the rain.', blanks: [['were waiting']] },
        { prompt: 'She ___ (talk) on the phone when I arrived.', blanks: [['was talking']] },
        { prompt: 'They ___ (not / listen) to the teacher.', blanks: [['weren’t listening', 'were not listening']] },
        { prompt: 'I ___ (not / sleep), I was just resting.', blanks: [['wasn’t sleeping', 'was not sleeping']] },
        { prompt: 'What ___ you ___ (do) at 6 o’clock?', blanks: [['were'], ['doing']] },
        { prompt: '___ it ___ (rain) when you left?', blanks: [['Was'], ['raining']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: 'My parents ___ dinner at 8 pm.', options: ['was having', 'were having', 'were have'], answer: 1 },
        { prompt: 'I ___ for you for an hour!', options: ['was waiting', 'were waiting', 'waiting'], answer: 0 },
        { prompt: 'What ___ he wearing?', options: ['was', 'were', 'did'], answer: 0 },
        { prompt: 'The baby ___ crying all night.', options: ['wasn’t', 'weren’t', 'didn’t'], answer: 0 },
        { prompt: 'Were you ___ TV when I called?', options: ['watch', 'watched', 'watching'], answer: 2 },
        { prompt: 'Two men ___ outside the bank.', options: ['was standing', 'were standing', 'standing'], answer: 1 },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['I', 'was', 'cooking', 'when', 'you', 'called.'], fr: 'Je cuisinais quand tu as appelé.' },
        { words: ['They', 'were', 'living', 'in', 'Lyon', 'then.'], fr: 'Ils habitaient à Lyon à ce moment-là.' },
        { words: ['What', 'were', 'you', 'thinking', 'about?'], fr: 'À quoi pensais-tu ?' },
        { words: ['She', 'wasn’t', 'wearing', 'a', 'coat.'], fr: 'Elle ne portait pas de manteau.' },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'We was playing cards.', answers: ['We were playing cards.'] },
        { prompt: 'I was read a book.', answers: ['I was reading a book.'] },
        { prompt: 'What you were doing?', answers: ['What were you doing?'] },
        { prompt: 'She were sleeping.', answers: ['She was sleeping.'] },
        { prompt: 'It was rain all day.', answers: ['It was raining all day.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais (passé continu).', en: 'Translate into English.' },
      items: [
        { prompt: 'Il pleuvait.', answers: ['It was raining.'] },
        { prompt: 'Que faisais-tu ?', answers: ['What were you doing?'] },
        { prompt: 'Nous regardions un match.', answers: ['We were watching a match.', 'We were watching a game.'] },
        { prompt: 'Elle ne dormait pas.', answers: ['She wasn’t sleeping.'] },
        { prompt: 'Les enfants jouaient dehors.', answers: ['The children were playing outside.', 'The kids were playing outside.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque heure à une activité logique.', en: 'Match each time with a logical activity.' },
      pairs: [
        ['At 7 am, I was', 'having breakfast.'],
        ['At 1 pm, we were', 'eating lunch at the canteen.'],
        ['At 5 pm, the kids were', 'doing their homework.'],
        ['At 9 pm, my dad was', 'watching the news.'],
        ['At 3 am, everybody was', 'sleeping.'],
      ],
    },
  ],
})
