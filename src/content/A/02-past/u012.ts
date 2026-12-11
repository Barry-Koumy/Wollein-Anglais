import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 12,
  title: 'Prétérit : négation et questions',
  titleEn: 'Past simple: negatives and questions',
  summary: {
    fr: 'Dire ce qu’on n’a pas fait et poser des questions au passé : I didn’t go. Did you see it?',
    en: 'Past simple negatives and questions with didn’t and did.',
  },
  lesson: [
    {
      title: 'didn’t + verbe de base',
      titleEn: 'didn’t + base verb',
      fr: 'Pour la négation au prétérit, on utilise didn’t (= did not) pour toutes les personnes, suivi du verbe à la forme de base. Le passé est déjà porté par did :\n• I went → I didn’t go (et non « I didn’t went »)\n• She bought → She didn’t buy',
      en: 'didn’t + base verb for every person. I didn’t go (not didn’t went).',
      examples: [
        { en: 'We didn’t see the end of the film.', fr: 'Nous n’avons pas vu la fin du film.' },
        { en: 'He didn’t call me back.', fr: 'Il ne m’a pas rappelé.' },
      ],
    },
    {
      title: 'Did + sujet + verbe de base ?',
      titleEn: 'Did + subject + base verb?',
      fr: 'Pour la question : (mot interrogatif) + did + sujet + verbe de base.\n• Did you sleep well?\n• What did she say?\n• Where did they go?\nRéponses courtes : Yes, I did. / No, I didn’t.',
      en: '(Question word) + did + subject + base verb? Did you sleep well? Where did they go?',
      table: [
        ['Affirmatif', 'Négatif', 'Question'],
        ['I worked.', 'I didn’t work.', 'Did I work?'],
        ['She saw it.', 'She didn’t see it.', 'Did she see it?'],
        ['They left.', 'They didn’t leave.', 'Did they leave?'],
      ],
      tableEn: [
        ['Affirmative', 'Negative', 'Question'],
        ['I worked.', 'I didn’t work.', 'Did I work?'],
        ['She saw it.', 'She didn’t see it.', 'Did she see it?'],
        ['They left.', 'They didn’t leave.', 'Did they leave?'],
      ],
      examples: [{ en: 'Did you enjoy the trip? — Yes, I did, thanks.', fr: 'Le voyage t’a plu ? — Oui, merci.' }],
    },
  ],
  exercises: [
    {
      type: 'transform',
      instruction: { fr: 'Mets la phrase à la forme négative.', en: 'Make the sentence negative.' },
      items: [
        { prompt: 'I went to the party.', answers: ['I didn’t go to the party.'] },
        { prompt: 'She bought a new dress.', answers: ['She didn’t buy a new dress.'] },
        { prompt: 'We watched the match.', answers: ['We didn’t watch the match.'] },
        { prompt: 'He wrote the report.', answers: ['He didn’t write the report.'] },
        { prompt: 'They came by car.', answers: ['They didn’t come by car.'] },
        { prompt: 'I understood the question.', answers: ['I didn’t understand the question.'] },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Transforme en question.', en: 'Make a question.' },
      items: [
        { prompt: 'You saw the news.', answers: ['Did you see the news?'] },
        { prompt: 'She passed her driving test.', answers: ['Did she pass her driving test?'] },
        { prompt: 'They had a good time.', answers: ['Did they have a good time?'] },
        { prompt: 'He lost his wallet.', answers: ['Did he lose his wallet?'] },
        { prompt: 'The train arrived on time.', answers: ['Did the train arrive on time?'] },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète la question.', en: 'Complete the question.' },
      items: [
        { prompt: 'Where ___ you ___ (go) on holiday?', blanks: [['did'], ['go']] },
        { prompt: 'What ___ he ___ (say)?', blanks: [['did'], ['say']] },
        { prompt: 'What time ___ you ___ (get) up?', blanks: [['did'], ['get']] },
        { prompt: 'Why ___ she ___ (leave) early?', blanks: [['did'], ['leave']] },
        { prompt: 'How ___ they ___ (meet)?', blanks: [['did'], ['meet']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: 'I didn’t ___ your message.', options: ['get', 'got', 'gets'], answer: 0 },
        { prompt: '___ you like the concert?', options: ['Do', 'Did', 'Were'], answer: 1 },
        { prompt: 'Did she call you? — No, she ___', options: ['didn’t.', 'doesn’t.', 'wasn’t.'], answer: 0 },
        { prompt: 'Where did you ___ these shoes?', options: ['bought', 'buy', 'buying'], answer: 1 },
        { prompt: 'We ___ at home yesterday.', options: ['didn’t be', 'weren’t', 'wasn’t'], answer: 1, explain: 'Avec be, on utilise wasn’t / weren’t, pas didn’t.', explainEn: 'With be, use wasn’t / weren’t, not didn’t.' },
        { prompt: 'He ___ anything.', options: ['didn’t eat', 'didn’t ate', 'not ate'], answer: 0 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I didn’t saw him.', answers: ['I didn’t see him.'] },
        { prompt: 'Did you went to school?', answers: ['Did you go to school?'] },
        { prompt: 'Where you did go?', answers: ['Where did you go?'] },
        { prompt: 'She don’t come yesterday.', answers: ['She didn’t come yesterday.'] },
        { prompt: 'What you did yesterday?', answers: ['What did you do yesterday?'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Je n’ai pas dormi.', answers: ['I didn’t sleep.'] },
        { prompt: 'As-tu vu le film ?', answers: ['Did you see the film?', 'Did you see the movie?'] },
        { prompt: 'Qu’est-ce qu’elle a dit ?', answers: ['What did she say?'] },
        { prompt: 'Ils ne sont pas venus.', answers: ['They didn’t come.'] },
        { prompt: 'Où êtes-vous allés ?', answers: ['Where did you go?'] },
      ],
    },
  ],
})
