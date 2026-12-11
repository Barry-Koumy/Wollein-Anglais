import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 79,
  title: 'Somebody, anything, nowhere…',
  titleEn: 'Somebody, anything, nowhere…',
  summary: {
    fr: 'Les composés de some-, any-, no-, every- avec -body, -thing, -where.',
    en: 'Compounds with some-, any-, no-, every- + -body, -thing, -where.',
  },
  lesson: [
    {
      title: 'Le tableau des composés',
      titleEn: 'The compound table',
      fr: '-body / -one = une personne ; -thing = une chose ; -where = un lieu.\nOn suit les mêmes règles que some / any :\n• affirmatif → some- : Somebody called. I want something to eat.\n• négation et question → any- : Did anybody call? I can’t find it anywhere.\n• offres et demandes → some- : Would you like something to drink?',
      en: 'some- (positive, offers), any- (negatives, questions), no- (= not any), every- (all).',
      table: [
        ['', 'personne', 'chose', 'lieu'],
        ['some-', 'somebody / someone', 'something', 'somewhere'],
        ['any-', 'anybody / anyone', 'anything', 'anywhere'],
        ['no-', 'nobody / no one', 'nothing', 'nowhere'],
        ['every-', 'everybody / everyone', 'everything', 'everywhere'],
      ],
      tableEn: [
        ['', 'person', 'thing', 'place'],
        ['some-', 'somebody / someone', 'something', 'somewhere'],
        ['any-', 'anybody / anyone', 'anything', 'anywhere'],
        ['no-', 'nobody / no one', 'nothing', 'nowhere'],
        ['every-', 'everybody / everyone', 'everything', 'everywhere'],
      ],
      examples: [{ en: 'I’ve lost my glasses. I’ve looked everywhere!', fr: 'J’ai perdu mes lunettes. J’ai cherché partout !' }],
    },
    {
      title: 'Avec un adjectif ou to + verbe',
      titleEn: 'With an adjective or to + verb',
      fr: 'L’adjectif se place après le composé : something nice, somewhere quiet, nothing new.\nOn peut aussi ajouter to + verbe : something to eat, somewhere to sleep, nothing to do.\nEverybody / everything prennent un verbe au singulier : Everybody is here. Everything was perfect.',
      en: 'Adjective after: something nice, somewhere quiet. + to: something to eat. every- takes a singular verb.',
      examples: [{ en: 'Let’s go somewhere quiet. I need something to drink.', fr: 'Allons dans un endroit calme. J’ai besoin de quelque chose à boire.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne réponse.', en: 'Choose the correct answer.' },
      items: [
        { prompt: 'There’s ___ at the door. Can you open it?', options: ['somebody', 'anybody'], answer: 0 },
        { prompt: 'Did you go ___ interesting at the weekend?', options: ['somewhere', 'anywhere'], answer: 1 },
        { prompt: 'Would you like ___ to eat?', options: ['something', 'anything'], answer: 0 },
        { prompt: '___ was very kind to us.', options: ['Everybody', 'Anybody'], answer: 0 },
        { prompt: 'I’m bored. There’s ___ to do here.', options: ['nothing', 'anything'], answer: 0 },
        { prompt: 'Is there ___ I can do to help?', options: ['something', 'anything'], answer: 1 },
        { prompt: 'My keys must be ___ in this room.', options: ['somewhere', 'anywhere'], answer: 0 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec somebody, something, somewhere, anything, anywhere, everything ou everybody.', en: 'Complete with somebody, something, somewhere, anything, anywhere, everything or everybody.' },
      items: [
        { prompt: 'I want to live ___ warm.', blanks: [['somewhere']] },
        { prompt: '___ in my class passed the exam. We were all happy.', blanks: [['Everybody', 'Everyone']] },
        { prompt: 'Did you buy ___ at the market?', blanks: [['anything']] },
        { prompt: '___ has taken my umbrella!', blanks: [['Somebody', 'Someone']] },
        { prompt: 'Thanks for ___. It was a lovely evening.', blanks: [['everything']] },
        { prompt: 'I’m hungry. I need ___ to eat.', blanks: [['something']] },
        { prompt: 'I can’t find my phone ___.', blanks: [['anywhere']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'Everybody are here.', answers: ['Everybody is here.'] },
        { prompt: 'I want to go nice somewhere.', answers: ['I want to go somewhere nice.'] },
        { prompt: 'Did somebody call me? (vraie question)', answers: ['Did anybody call me?', 'Did anyone call me?'] },
        { prompt: 'There is nothing new nothing.', answers: ['There is nothing new.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['Let’s', 'go', 'somewhere', 'different.'], fr: 'Allons quelque part ailleurs.' },
        { words: ['Is', 'there', 'anything', 'to', 'drink?'], fr: 'Y a-t-il quelque chose à boire ?' },
        { words: ['Everything', 'was', 'perfect.'], fr: 'Tout était parfait.' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Quelqu’un a appelé.', answers: ['Somebody called.', 'Someone called.', 'Somebody phoned.', 'Someone phoned.'] },
        { prompt: 'Tout le monde est content.', answers: ['Everybody is happy.', 'Everyone is happy.'] },
        { prompt: 'J’ai quelque chose pour toi.', answers: ['I have something for you.', 'I’ve got something for you.'] },
        { prompt: 'Il y a de la neige partout.', answers: ['There is snow everywhere.', 'There’s snow everywhere.'] },
      ],
    },
  ],
})
