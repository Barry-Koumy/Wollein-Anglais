import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 6,
  title: 'Présent simple : la négation',
  titleEn: 'Present simple negative',
  summary: {
    fr: 'Dire ce qu’on ne fait pas : I don’t eat meat, she doesn’t drive.',
    en: 'Negatives with don’t and doesn’t.',
  },
  lesson: [
    {
      title: 'don’t / doesn’t + verbe de base',
      titleEn: 'don’t / doesn’t + base verb',
      fr: 'Pour la négation, on utilise l’auxiliaire do :\n• I / you / we / they → don’t (= do not)\n• he / she / it → doesn’t (= does not)\nLe verbe principal reste à la forme de base, sans -s : she doesn’t work (et non « she doesn’t works »). Le -s est déjà porté par does.',
      en: 'don’t / doesn’t + base verb. She doesn’t work (not doesn’t works).',
      table: [
        ['Affirmatif', 'Négatif'],
        ['I like fish.', 'I don’t like fish.'],
        ['He plays chess.', 'He doesn’t play chess.'],
        ['They live here.', 'They don’t live here.'],
      ],
      tableEn: [
        ['Affirmative', 'Negative'],
        ['I like fish.', 'I don’t like fish.'],
        ['He plays chess.', 'He doesn’t play chess.'],
        ['They live here.', 'They don’t live here.'],
      ],
      examples: [
        { en: 'I don’t understand this word.', fr: 'Je ne comprends pas ce mot.' },
        { en: 'My phone doesn’t work.', fr: 'Mon téléphone ne marche pas.' },
      ],
    },
    {
      title: 'Ne pas confondre avec be',
      titleEn: 'Don’t confuse it with be',
      fr: 'Avec be, on ne met jamais don’t : I’m not hungry (et non « I don’t be hungry »). Avec les autres verbes, on utilise don’t / doesn’t.\n• She isn’t French. (be)\n• She doesn’t speak French. (speak)',
      en: 'Be: I’m not / she isn’t. Other verbs: I don’t / she doesn’t.',
      examples: [{ en: 'He isn’t lazy, he just doesn’t like mornings.', fr: 'Il n’est pas paresseux, il n’aime juste pas les matins.' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Complète avec don’t ou doesn’t.', en: 'Complete with don’t or doesn’t.' },
      items: [
        { prompt: 'I ___ eat meat.', blanks: [['don’t', 'do not']] },
        { prompt: 'My sister ___ like spiders.', blanks: [['doesn’t', 'does not']] },
        { prompt: 'We ___ have a car.', blanks: [['don’t', 'do not']] },
        { prompt: 'The shop ___ open on Mondays.', blanks: [['doesn’t', 'does not']] },
        { prompt: 'You ___ need a ticket.', blanks: [['don’t', 'do not']] },
        { prompt: 'Paul ___ watch TV.', blanks: [['doesn’t', 'does not']] },
        { prompt: 'They ___ speak Italian.', blanks: [['don’t', 'do not']] },
        { prompt: 'It ___ snow here in winter.', blanks: [['doesn’t', 'does not']] },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Mets la phrase à la forme négative.', en: 'Make the sentence negative.' },
      items: [
        { prompt: 'She drinks coffee.', answers: ['She doesn’t drink coffee.'] },
        { prompt: 'I know the answer.', answers: ['I don’t know the answer.'] },
        { prompt: 'The train stops here.', answers: ['The train doesn’t stop here.'] },
        { prompt: 'They go to the gym.', answers: ['They don’t go to the gym.'] },
        { prompt: 'He has a brother.', answers: ['He doesn’t have a brother.'] },
        { prompt: 'We play cards.', answers: ['We don’t play cards.'] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: 'He doesn’t ___ in London.', options: ['live', 'lives', 'living'], answer: 0, explain: 'Après doesn’t : verbe de base.', explainEn: 'After doesn’t: base verb.' },
        { prompt: 'I ___ tired today.', options: ['don’t', 'am not', 'doesn’t'], answer: 1, explain: 'tired va avec be.', explainEn: 'tired goes with be.' },
        { prompt: 'My parents ___ use social media.', options: ['don’t', 'doesn’t', 'aren’t'], answer: 0 },
        { prompt: 'This pen ___ write.', options: ['don’t', 'doesn’t', 'isn’t'], answer: 1 },
        { prompt: 'She ___ a doctor.', options: ['doesn’t', 'don’t', 'isn’t'], answer: 2 },
        { prompt: 'We ___ remember his name.', options: ['don’t', 'doesn’t', 'aren’t'], answer: 0 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'She doesn’t likes tea.', answers: ['She doesn’t like tea.'] },
        { prompt: 'He don’t work on Saturdays.', answers: ['He doesn’t work on Saturdays.'] },
        { prompt: 'I not understand.', answers: ['I don’t understand.'] },
        { prompt: 'They doesn’t eat pork.', answers: ['They don’t eat pork.'] },
        { prompt: 'I don’t be hungry.', answers: ['I am not hungry.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Je ne fume pas.', answers: ['I don’t smoke.'] },
        { prompt: 'Elle ne mange pas de viande.', answers: ['She doesn’t eat meat.'] },
        { prompt: 'Nous n’avons pas d’enfants.', answers: ['We don’t have children.', 'We don’t have any children.', 'We have no children.'] },
        { prompt: 'Ça ne marche pas.', answers: ['It doesn’t work.'] },
        { prompt: 'Ils n’habitent pas ici.', answers: ['They don’t live here.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe pour former des phrases logiques.', en: 'Match to make logical sentences.' },
      pairs: [
        ['I’m a vegetarian, so I', 'don’t eat meat.'],
        ['He’s always late because he', 'doesn’t have a watch.'],
        ['We walk everywhere. We', 'don’t have a car.'],
        ['The baby can’t talk. She', 'doesn’t know any words.'],
        ['They’re not English, so they', 'don’t understand.'],
      ],
    },
  ],
})
