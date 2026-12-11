import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 75,
  title: 'One / ones',
  titleEn: 'One / ones',
  summary: {
    fr: 'Éviter de répéter un nom : I don’t like the red shirt, I prefer the blue one.',
    en: 'Use one/ones to avoid repeating a noun: the blue one, the big ones.',
  },
  lesson: [
    {
      title: 'One remplace un nom singulier',
      titleEn: 'one replaces a singular noun',
      fr: 'Pour ne pas répéter un nom dénombrable, on le remplace par one (singulier) ou ones (pluriel). En français, on dit « celui-ci », « le bleu », « les grands »…\n• Which bag do you want? — The black one. (le noir)\n• I need a pen. Have you got one? (un)\n• This one or that one? (celui-ci ou celui-là ?)',
      en: 'one replaces a singular countable noun: the black one, this one, a new one.',
      examples: [{ en: 'My phone is broken. I need a new one.', fr: 'Mon téléphone est cassé. Il m’en faut un nouveau.' }],
    },
    {
      title: 'Ones pour le pluriel',
      titleEn: 'ones for plurals',
      fr: 'Au pluriel, on utilise ones :\n• These shoes are too small. I need bigger ones.\n• Which grapes do you want? — The green ones.\nOn ne l’utilise pas avec les indénombrables : I like red wine more than white. (et non « white one »)',
      en: 'ones replaces a plural noun: the green ones, bigger ones. Not with uncountable nouns.',
      table: [
        ['Question', 'Réponse'],
        ['Which cake would you like?', 'The chocolate one.'],
        ['Which flowers are yours?', 'The yellow ones.'],
        ['Do you have a bike?', 'Yes, I’ve got one.'],
      ],
      tableEn: [
        ['Question', 'Answer'],
        ['Which cake would you like?', 'The chocolate one.'],
        ['Which flowers are yours?', 'The yellow ones.'],
        ['Do you have a bike?', 'Yes, I’ve got one.'],
      ],
      examples: [{ en: 'I don’t like these socks. Can I see the striped ones?', fr: 'Je n’aime pas ces chaussettes. Je peux voir celles à rayures ?' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis one ou ones.', en: 'Choose one or ones.' },
      items: [
        { prompt: 'I like the red car, but I prefer the white ___.', options: ['one', 'ones'], answer: 0 },
        { prompt: 'These glasses are dirty. Can I have clean ___?', options: ['one', 'ones'], answer: 1 },
        { prompt: 'Which T-shirt? This ___ or that ___?', options: ['one / one', 'ones / ones'], answer: 0 },
        { prompt: 'My boots are old. I need some new ___.', options: ['one', 'ones'], answer: 1 },
        { prompt: 'Is there a bank near here? — Yes, there’s ___ in Main Street.', options: ['one', 'ones'], answer: 0 },
        { prompt: 'Which biscuits do you want? — The chocolate ___.', options: ['one', 'ones'], answer: 1 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec one ou ones.', en: 'Complete with one or ones.' },
      items: [
        { prompt: 'This room is too small. Have you got a bigger ___?', blanks: [['one']] },
        { prompt: 'I’ve read the old books. Have you got any new ___?', blanks: [['ones']] },
        { prompt: 'Which is your house? — The ___ with the blue door.', blanks: [['one']] },
        { prompt: 'These apples are good, but the ___ we bought last week were better.', blanks: [['ones']] },
        { prompt: 'I need an umbrella. Can you lend me ___?', blanks: [['one']] },
        { prompt: 'Which shoes are yours? — The black ___.', blanks: [['ones']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I don’t like these jeans. I prefer the blue one.', answers: ['I don’t like these jeans. I prefer the blue ones.'] },
        { prompt: 'My bike is old. I want a new.', answers: ['My bike is old. I want a new one.'] },
        { prompt: 'Which ones do you want? — The big one. (plusieurs)', answers: ['Which ones do you want? — The big ones.'] },
        { prompt: 'I prefer white wine to red one.', answers: ['I prefer white wine to red.', 'I prefer white wine to red wine.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['I’ll', 'take', 'the', 'green', 'one.'], fr: 'Je prends le vert.' },
        { words: ['Which', 'ones', 'are', 'cheaper?'], fr: 'Lesquels sont moins chers ?' },
        { words: ['Have', 'you', 'got', 'a', 'smaller', 'one?'], fr: 'Vous en avez un plus petit ?' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Je préfère le rouge. (un sac)', answers: ['I prefer the red one.'] },
        { prompt: 'Lesquelles veux-tu ? (des chaussures)', answers: ['Which ones do you want?', 'Which ones would you like?'] },
        { prompt: 'Celui-ci ou celui-là ?', answers: ['This one or that one?'] },
        { prompt: 'J’en ai besoin d’un nouveau.', answers: ['I need a new one.'] },
        { prompt: 'Les petits sont moins chers.', answers: ['The small ones are cheaper.', 'The little ones are cheaper.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque question à sa réponse.', en: 'Match each question with its answer.' },
      pairs: [
        ['Which pizza do you want?', 'The vegetarian one.'],
        ['Which earrings did you buy?', 'The silver ones.'],
        ['Have you got a charger?', 'Yes, I’ve got one.'],
        ['Is this your seat?', 'No, mine is the one by the window.'],
      ],
    },
  ],
})
