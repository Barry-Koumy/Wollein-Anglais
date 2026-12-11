import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 112,
  title: 'Adjectif + préposition ; préposition + -ing',
  titleEn: 'Adjective + preposition; preposition + -ing',
  summary: {
    fr: 'Les adjectifs suivis d’une préposition fixe (afraid of, good at…) et le -ing après une préposition.',
    en: 'Fixed adjective + preposition (afraid of, good at) and preposition + -ing.',
  },
  lesson: [
    {
      title: 'Adjectif + préposition',
      titleEn: 'Adjective + preposition',
      fr: 'Certains adjectifs sont toujours suivis de la même préposition. Il faut les apprendre ensemble :\n• afraid of (avoir peur de), proud of, tired of (en avoir assez de), full of\n• good at / bad at (doué / nul en)\n• interested in (intéressé par)\n• angry with / about, nice / kind to\n• different from, married to, famous for, responsible for',
      en: 'afraid of, proud of, good at, bad at, interested in, angry with, kind to, different from, famous for.',
      table: [
        ['Adjectif + préposition', 'Exemple'],
        ['afraid of', 'She’s afraid of spiders.'],
        ['good at', 'He’s good at maths.'],
        ['interested in', 'I’m interested in art.'],
        ['famous for', 'Paris is famous for its museums.'],
        ['proud of', 'We’re proud of you.'],
      ],
      tableEn: [
        ['Adjective + preposition', 'Example'],
        ['afraid of', 'She’s afraid of spiders.'],
        ['good at', 'He’s good at maths.'],
        ['interested in', 'I’m interested in art.'],
        ['famous for', 'Paris is famous for its museums.'],
        ['proud of', 'We’re proud of you.'],
      ],
      examples: [{ en: 'I’m tired of waiting. Let’s go.', fr: 'J’en ai assez d’attendre. Allons-y.' }],
    },
    {
      title: 'Préposition + -ing',
      titleEn: 'Preposition + -ing',
      fr: 'Après une préposition (of, at, in, about, for, without, before, after…), un verbe se met toujours à la forme en -ing. En français, on utilise l’infinitif.\n• She’s good at drawing. (Elle est douée pour dessiner.)\n• I’m thinking about moving. (Je pense à déménager.)\n• He left without saying goodbye. (sans dire au revoir)\n• Thank you for helping me.',
      en: 'After a preposition, use the -ing form: good at drawing, without saying, thanks for helping.',
      examples: [{ en: 'Are you interested in learning Chinese?', fr: 'Ça t’intéresse d’apprendre le chinois ?' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne préposition.', en: 'Choose the correct preposition.' },
      items: [
        { prompt: 'My little brother is afraid ___ the dark.', options: ['of', 'from', 'at'], answer: 0 },
        { prompt: 'She’s very good ___ languages.', options: ['in', 'at', 'for'], answer: 1 },
        { prompt: 'Are you interested ___ football?', options: ['in', 'on', 'for'], answer: 0 },
        { prompt: 'Italy is famous ___ its food.', options: ['of', 'for', 'with'], answer: 1 },
        { prompt: 'Your phone is different ___ mine.', options: ['from', 'of', 'than'], answer: 0 },
        { prompt: 'Why are you angry ___ me?', options: ['with', 'on', 'at of'], answer: 0 },
        { prompt: 'The box was full ___ old photos.', options: ['with of', 'of', 'in'], answer: 1 },
        { prompt: 'She is married ___ a doctor.', options: ['with', 'to', 'at'], answer: 1 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Mets le verbe entre parenthèses à la bonne forme.', en: 'Put the verb in brackets in the correct form.' },
      items: [
        { prompt: 'I’m bad at ___ (remember) names.', blanks: [['remembering']] },
        { prompt: 'Thank you for ___ (come).', blanks: [['coming']] },
        { prompt: 'She left without ___ (pay).', blanks: [['paying']] },
        { prompt: 'We’re thinking of ___ (buy) a new car.', blanks: [['buying']] },
        { prompt: 'He’s tired of ___ (work) at weekends.', blanks: [['working']] },
        { prompt: 'Are you interested in ___ (join) our club?', blanks: [['joining']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I’m interested by history.', answers: ['I’m interested in history.'] },
        { prompt: 'She’s good in tennis.', answers: ['She’s good at tennis.'] },
        { prompt: 'He left without say anything.', answers: ['He left without saying anything.'] },
        { prompt: 'Thanks for to help me.', answers: ['Thanks for helping me.'] },
        { prompt: 'I’m afraid from dogs.', answers: ['I’m afraid of dogs.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'J’ai peur des serpents.', answers: ['I’m afraid of snakes.', 'I am afraid of snakes.', 'I’m scared of snakes.'] },
        { prompt: 'Elle est douée en dessin.', answers: ['She is good at drawing.', 'She’s good at drawing.', 'She’s good at art.'] },
        { prompt: 'Merci de m’avoir aidé.', answers: ['Thank you for helping me.', 'Thanks for helping me.'] },
        { prompt: 'Je suis fier de toi.', answers: ['I’m proud of you.', 'I am proud of you.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['She', 'is', 'good', 'at', 'singing.'], fr: 'Elle chante bien.' },
        { words: ['I’m', 'not', 'interested', 'in', 'politics.'], fr: 'La politique ne m’intéresse pas.' },
        { words: ['Thanks', 'for', 'waiting.'], fr: 'Merci d’avoir attendu.' },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque adjectif à sa préposition.', en: 'Match each adjective with its preposition.' },
      pairs: [
        ['tired', 'of'],
        ['good', 'at'],
        ['interested', 'in'],
        ['different', 'from'],
        ['kind', 'to'],
      ],
    },
  ],
})
