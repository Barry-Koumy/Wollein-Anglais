import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 17,
  title: 'Have you ever… ? (expériences)',
  titleEn: 'Have you ever…? (experiences)',
  summary: {
    fr: 'Parler de ses expériences de vie : Have you ever been to Japan? I’ve never tried it.',
    en: 'Talking about life experiences with ever and never.',
  },
  lesson: [
    {
      title: 'Les expériences de vie',
      titleEn: 'Life experiences',
      fr: 'Le present perfect sert à dire ce qu’on a fait (ou pas) dans sa vie jusqu’à maintenant, sans dire quand.\n• I’ve visited Canada twice.\n• She’s run three marathons.\nPour compter : once (une fois), twice (deux fois), three times…',
      en: 'Present perfect for experiences up to now, with no specific time: I’ve visited Canada twice.',
      examples: [
        { en: 'I’ve read this book five times.', fr: 'J’ai lu ce livre cinq fois.' },
        { en: 'We’ve lived in four different countries.', fr: 'Nous avons vécu dans quatre pays différents.' },
      ],
    },
    {
      title: 'Ever et never',
      titleEn: 'Ever and never',
      fr: 'ever (= déjà, un jour) s’emploie surtout dans les questions : Have you ever eaten snails?\nnever (= jamais) rend la phrase négative : I’ve never eaten snails. On ne met pas not avec never.\nBeen to = être allé quelque part (et revenu) : Have you ever been to London?',
      en: 'ever in questions; never = not ever. Been to = visited and come back.',
      examples: [
        { en: 'Have you ever met a famous person? — No, never.', fr: 'As-tu déjà rencontré une célébrité ? — Non, jamais.' },
        { en: 'My grandmother has never used a computer.', fr: 'Ma grand-mère n’a jamais utilisé d’ordinateur.' },
      ],
    },
    {
      title: 'Puis on raconte au prétérit',
      titleEn: 'Then give details in the past simple',
      fr: 'On commence souvent par le present perfect, puis on donne des détails (quand, où, comment) au prétérit.\n• Have you ever been to Italy? — Yes, I have. I went there in 2019. It was beautiful.',
      en: 'Ask with the present perfect, give details with the past simple.',
      examples: [{ en: 'I’ve tried surfing once. I went to Biarritz last summer and fell off a lot!', fr: 'J’ai essayé le surf une fois. Je suis allé à Biarritz l’été dernier et je suis beaucoup tombé !' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Complète la question avec ever et le participe passé.', en: 'Complete the question with ever and the past participle.' },
      items: [
        { prompt: 'Have you ___ ___ (be) to Scotland?', blanks: [['ever'], ['been']] },
        { prompt: 'Has she ___ ___ (ride) a horse?', blanks: [['ever'], ['ridden']] },
        { prompt: 'Have they ___ ___ (eat) Indian food?', blanks: [['ever'], ['eaten']] },
        { prompt: 'Have you ___ ___ (lose) your passport?', blanks: [['ever'], ['lost']] },
        { prompt: 'Has he ___ ___ (win) a prize?', blanks: [['ever'], ['won']] },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Fais une phrase avec never.', en: 'Make a sentence with never.' },
      items: [
        { prompt: 'I ___ (never / see) snow.', blanks: [['’ve never seen', 'have never seen']] },
        { prompt: 'My dad ___ (never / fly) in a plane.', blanks: [['’s never flown', 'has never flown']] },
        { prompt: 'We ___ (never / try) sushi.', blanks: [['’ve never tried', 'have never tried']] },
        { prompt: 'She ___ (never / drive) a car.', blanks: [['’s never driven', 'has never driven']] },
        { prompt: 'They ___ (never / hear) of that band.', blanks: [['’ve never heard', 'have never heard']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: 'Have you ever ___ to Australia?', options: ['gone', 'been', 'went'], answer: 1, explain: 'Pour une expérience de voyage : been to.', explainEn: 'For travel experience: been to.' },
        { prompt: 'I’ve ___ climbed a mountain.', options: ['ever', 'never', 'yet'], answer: 1 },
        { prompt: 'Have you been to Paris? — Yes, I went there ___.', options: ['since three years', 'three years ago', 'for three years'], answer: 1, explain: 'Moment précis → prétérit + ago.', explainEn: 'Specific time → past simple + ago.' },
        { prompt: 'She’s seen that film ___.', options: ['two times', 'twice', 'Both are correct.'], answer: 2 },
        { prompt: 'Have you ever met her? — No, ___', options: ['I haven’t.', 'I didn’t.', 'I don’t.'], answer: 0 },
        { prompt: 'I ___ that book when I was a child.', options: ['have read', 'read'], answer: 1, explain: '« when I was a child » est un moment terminé → prétérit.', explainEn: '“when I was a child” is a finished time → past simple.' },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I haven’t never been to Spain.', answers: ['I have never been to Spain.', 'I haven’t ever been to Spain.'], explain: 'Pas de double négation en anglais.', explainEn: 'No double negatives in English.' },
        { prompt: 'Did you ever see a ghost?', answers: ['Have you ever seen a ghost?'] },
        { prompt: 'Have you ever ate frogs’ legs?', answers: ['Have you ever eaten frogs’ legs?'] },
        { prompt: 'I have been to Rome in 2020.', answers: ['I went to Rome in 2020.'] },
        { prompt: 'She has ever written a book.', answers: ['She has never written a book.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Es-tu déjà allé à New York ?', answers: ['Have you ever been to New York?'] },
        { prompt: 'Je n’ai jamais vu la mer.', answers: ['I have never seen the sea.'] },
        { prompt: 'Elle a visité le Japon deux fois.', answers: ['She has visited Japan twice.', 'She has been to Japan twice.'] },
        { prompt: 'Nous n’avons jamais essayé.', answers: ['We have never tried.', 'We have never tried it.'] },
        { prompt: 'As-tu déjà mangé des escargots ?', answers: ['Have you ever eaten snails?'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque question à une réponse logique.', en: 'Match each question with a logical answer.' },
      pairs: [
        ['Have you ever broken a bone?', 'Yes, I broke my arm in 2018.'],
        ['Have you ever been on TV?', 'No, never.'],
        ['Has she ever worked abroad?', 'Yes, she spent a year in Chile.'],
        ['How many times have you seen it?', 'Three times.'],
        ['Have they ever met the president?', 'No, they haven’t.'],
      ],
    },
  ],
})
