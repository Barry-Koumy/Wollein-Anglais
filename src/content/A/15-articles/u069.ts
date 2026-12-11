import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 69,
  title: 'A / an ou the ?',
  titleEn: 'A / an or the?',
  summary: {
    fr: 'a / an pour une chose nouvelle ou quelconque, the pour une chose précise ou déjà connue.',
    en: 'a/an for something new or not specific; the for something specific or already known.',
  },
  lesson: [
    {
      title: 'Première mention et chose connue',
      titleEn: 'First mention and known things',
      fr: 'On utilise a / an quand on parle de quelque chose pour la première fois, ou d’une chose parmi d’autres. On utilise the quand l’auditeur sait de quoi on parle.\n• I saw a dog and a cat. The dog was chasing the cat.\n• Can you close the door? (la porte de cette pièce, on sait laquelle)',
      en: 'a/an: first mention or one of many. the: the listener knows which one.',
      examples: [{ en: 'We stayed in a hotel. The hotel was next to the sea.', fr: 'Nous avons logé dans un hôtel. L’hôtel était au bord de la mer.' }],
    },
    {
      title: 'The pour ce qui est unique',
      titleEn: 'the for unique things',
      fr: 'On utilise the quand il n’y en a qu’un : the sun, the moon, the sky, the world, the capital of Italy, the first day, the best restaurant.\nEt pour les lieux habituels d’une ville : the station, the bank, the post office, the city centre (il y en a un qu’on connaît).',
      en: 'the for unique things: the sun, the world, the capital, the best…; and familiar places: the station, the bank.',
      table: [
        ['a / an', 'the'],
        ['I’ve got a car.', 'The car is in the garage.'],
        ['Is there a bank near here?', 'I’m going to the bank.'],
        ['She’s a good teacher.', 'She’s the best teacher in the school.'],
      ],
      tableEn: [
        ['a / an', 'the'],
        ['I’ve got a car.', 'The car is in the garage.'],
        ['Is there a bank near here?', 'I’m going to the bank.'],
        ['She’s a good teacher.', 'She’s the best teacher in the school.'],
      ],
      examples: [{ en: 'The moon goes round the earth.', fr: 'La lune tourne autour de la Terre.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis a, an ou the.', en: 'Choose a, an or the.' },
      items: [
        { prompt: 'I bought ___ jacket and a shirt. ___ jacket was expensive.', options: ['a / The', 'the / A', 'a / A'], answer: 0 },
        { prompt: 'What’s ___ capital of Spain?', options: ['a', 'the'], answer: 1 },
        { prompt: 'There’s ___ spider on your shoulder!', options: ['a', 'the'], answer: 0 },
        { prompt: 'Please turn off ___ light when you leave.', options: ['a', 'the'], answer: 1 },
        { prompt: 'She’s ___ nicest person I know.', options: ['a', 'the'], answer: 1 },
        { prompt: 'Is there ___ chemist’s near here?', options: ['a', 'the'], answer: 0 },
        { prompt: '___ sun is very hot today.', options: ['A', 'The'], answer: 1 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec a, an ou the.', en: 'Complete with a, an or the.' },
      items: [
        { prompt: 'We have ___ dog and two cats.', blanks: [['a']] },
        { prompt: '___ dog is called Max.', blanks: [['The']] },
        { prompt: 'I’m going to ___ supermarket. Do you need anything?', blanks: [['the']] },
        { prompt: 'He had ___ accident last week.', blanks: [['an']] },
        { prompt: 'This is ___ best film of the year.', blanks: [['the']] },
        { prompt: 'Can you open ___ window? It’s hot in here.', blanks: [['the']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'My brother is the engineer.', answers: ['My brother is an engineer.'] },
        { prompt: 'A moon is beautiful tonight.', answers: ['The moon is beautiful tonight.'] },
        { prompt: 'Paris is the capital of a France.', answers: ['Paris is the capital of France.'] },
        { prompt: 'She is the best student in a class.', answers: ['She is the best student in the class.'] },
        { prompt: 'I saw the film last night. A film was great.', answers: ['I saw a film last night. The film was great.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['Is', 'there', 'a', 'post', 'office', 'near', 'here?'], fr: 'Y a-t-il une poste près d’ici ?' },
        { words: ['The', 'sky', 'is', 'very', 'blue', 'today.'], fr: 'Le ciel est très bleu aujourd’hui.' },
        { words: ['Can', 'you', 'close', 'the', 'door,', 'please?'], fr: 'Tu peux fermer la porte, s’il te plaît ?' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'J’ai un chat. Le chat est noir.', answers: ['I have a cat. The cat is black.', 'I’ve got a cat. The cat is black.'] },
        { prompt: 'Je vais à la gare.', answers: ['I’m going to the station.', 'I am going to the station.', 'I go to the station.'] },
        { prompt: 'C’est le meilleur restaurant de la ville.', answers: ['It’s the best restaurant in the town.', 'It’s the best restaurant in town.', 'It is the best restaurant in the city.', 'It’s the best restaurant in the city.'] },
        { prompt: 'Le soleil brille.', answers: ['The sun is shining.', 'The sun shines.'] },
        { prompt: 'Elle a un problème.', answers: ['She has a problem.', 'She’s got a problem.'] },
      ],
    },
  ],
})
