import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 101,
  title: 'Relatives : who, that, which',
  titleEn: 'Relative clauses: who, that, which',
  summary: {
    fr: 'Ajouter une information sur un nom : the woman who lives next door, the car that I bought.',
    en: 'who for people, which for things, that for both.',
  },
  lesson: [
    {
      title: 'Who pour les personnes, which pour les choses',
      titleEn: 'who for people, which for things',
      fr: 'Une proposition relative donne une information sur un nom. Le pronom relatif dépend de ce nom :\n• who → une personne : the man who called you\n• which → une chose ou un animal : the bus which goes to the airport\n• that → personne ou chose (très courant à l’oral) : the man that called you / the bus that goes to the airport',
      en: 'who for people, which for things, that for both: the man who / that called; the bus which / that goes…',
      table: [
        ['Antécédent', 'Pronom', 'Exemple'],
        ['personne', 'who / that', 'A vet is a person who treats animals.'],
        ['chose', 'which / that', 'This is the key which opens the safe.'],
        ['animal', 'which / that', 'I have a dog that barks all night.'],
      ],
      tableEn: [
        ['Noun', 'Pronoun', 'Example'],
        ['person', 'who / that', 'A vet is a person who treats animals.'],
        ['thing', 'which / that', 'This is the key which opens the safe.'],
        ['animal', 'which / that', 'I have a dog that barks all night.'],
      ],
      examples: [{ en: 'The people who live upstairs are very noisy.', fr: 'Les gens qui habitent au-dessus sont très bruyants.' }],
    },
    {
      title: 'Pas de pronom en double',
      titleEn: 'No extra pronoun',
      fr: 'Le pronom relatif remplace le sujet ou le complément. On ne le répète pas :\n• The woman who she lives next door ✗ → The woman who lives next door ✓\n• The film that I saw it ✗ → The film that I saw ✓\nRemarque : what n’est pas un pronom relatif après un nom. On dit the thing that, et non « the thing what ».',
      en: 'Don’t repeat the pronoun: the woman who lives (not “who she lives”). Never “the thing what”.',
      examples: [{ en: 'Where are the photos that you took in Spain?', fr: 'Où sont les photos que tu as prises en Espagne ?' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis who ou which.', en: 'Choose who or which.' },
      items: [
        { prompt: 'A baker is a person ___ makes bread.', options: ['who', 'which'], answer: 0 },
        { prompt: 'This is the train ___ goes to Oxford.', options: ['who', 'which'], answer: 1 },
        { prompt: 'I met a girl ___ speaks five languages.', options: ['who', 'which'], answer: 0 },
        { prompt: 'Where’s the book ___ was on the table?', options: ['who', 'which'], answer: 1 },
        { prompt: 'The doctor ___ saw me was very kind.', options: ['who', 'which'], answer: 0 },
        { prompt: 'We stayed in a hotel ___ had a big pool.', options: ['who', 'which'], answer: 1 },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Relie les deux phrases avec who ou which.', en: 'Join the two sentences with who or which.' },
      items: [
        { prompt: 'I know a man. He plays the violin.', answers: ['I know a man who plays the violin.', 'I know a man that plays the violin.'] },
        { prompt: 'This is the bag. It was on sale.', answers: ['This is the bag which was on sale.', 'This is the bag that was on sale.'] },
        { prompt: 'She has a brother. He works in a bank.', answers: ['She has a brother who works in a bank.', 'She has a brother that works in a bank.'] },
        { prompt: 'We saw a film. It was very funny.', answers: ['We saw a film which was very funny.', 'We saw a film that was very funny.'] },
        { prompt: 'The girl is my cousin. She called you.', answers: ['The girl who called you is my cousin.', 'The girl that called you is my cousin.'] },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec who ou which.', en: 'Complete with who or which.' },
      items: [
        { prompt: 'The children ___ live next door are very noisy.', blanks: [['who', 'that']] },
        { prompt: 'I don’t like films ___ have sad endings.', blanks: [['which', 'that']] },
        { prompt: 'What’s the name of the man ___ fixed your car?', blanks: [['who', 'that']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'The man which lives here is a pilot.', answers: ['The man who lives here is a pilot.', 'The man that lives here is a pilot.'] },
        { prompt: 'The car who I bought is red.', answers: ['The car which I bought is red.', 'The car that I bought is red.', 'The car I bought is red.'] },
        { prompt: 'The woman who she called is my aunt.', answers: ['The woman who called is my aunt.'] },
        { prompt: 'This is the thing what I wanted.', answers: ['This is the thing that I wanted.', 'This is the thing I wanted.', 'This is the thing which I wanted.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque mot à sa définition.', en: 'Match each word with its definition.' },
      pairs: [
        ['a dentist', 'a person who looks after your teeth'],
        ['a fridge', 'a machine which keeps food cold'],
        ['a pilot', 'a person who flies planes'],
        ['a dictionary', 'a book that explains words'],
        ['a thief', 'a person who steals things'],
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'la femme qui habite ici', answers: ['the woman who lives here', 'the woman that lives here'] },
        { prompt: 'le livre qui est sur la table', answers: ['the book which is on the table', 'the book that is on the table', 'the book on the table'] },
        { prompt: 'J’ai un ami qui parle russe.', answers: ['I have a friend who speaks Russian.', 'I’ve got a friend who speaks Russian.', 'I have a friend that speaks Russian.'] },
        { prompt: 'C’est le bus qui va à la gare.', answers: ['It’s the bus which goes to the station.', 'It’s the bus that goes to the station.', 'This is the bus that goes to the station.', 'This is the bus which goes to the station.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['The', 'man', 'who', 'helped', 'us', 'was', 'kind.'], fr: 'L’homme qui nous a aidés était gentil.' },
        { words: ['I', 'lost', 'the', 'ring', 'that', 'you', 'gave', 'me.'], fr: 'J’ai perdu la bague que tu m’as donnée.' },
        { words: ['Is', 'this', 'the', 'road', 'which', 'goes', 'to', 'York?'], fr: 'Est-ce la route qui va à York ?' },
      ],
    },
  ],
})
