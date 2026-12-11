import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 88,
  title: 'Comparatif : older than…',
  titleEn: 'Comparatives: older than…',
  summary: {
    fr: 'Comparer deux choses avec than, et nuancer avec much, a bit, a little.',
    en: 'Comparing with than; much / a bit / a little + comparative.',
  },
  lesson: [
    {
      title: 'Comparatif + than',
      titleEn: 'Comparative + than',
      fr: 'Pour comparer deux éléments, on utilise comparatif + than (= que) :\n• Lisa is taller than her brother.\n• Flying is more expensive than taking the train.\nAprès than, on peut mettre un pronom complément (than me, than him) ou une proposition (than I am, than I did).\n• She’s older than me. / She’s older than I am.',
      en: 'comparative + than: taller than, more expensive than. than me = than I am.',
      examples: [{ en: 'The test was easier than I expected.', fr: 'L’examen était plus facile que je ne le pensais.' }],
    },
    {
      title: 'Much, a bit, a little',
      titleEn: 'much, a bit, a little',
      fr: 'On peut nuancer la comparaison :\n• much / a lot / far + comparatif = beaucoup plus : much bigger, a lot cheaper\n• a bit / a little / slightly + comparatif = un peu plus : a bit older, a little more expensive\nOn ne dit pas « very bigger ».',
      en: 'much / a lot + comparative (much bigger); a bit / a little + comparative (a bit older). Not “very bigger”.',
      table: [
        ['Nuance', 'Exemple'],
        ['beaucoup plus', 'Spain is much hotter than Scotland.'],
        ['un peu plus', 'My coffee is a bit stronger than yours.'],
        ['beaucoup moins', 'The bus is a lot cheaper than a taxi.'],
      ],
      tableEn: [
        ['Degree', 'Example'],
        ['much more', 'Spain is much hotter than Scotland.'],
        ['a little more', 'My coffee is a bit stronger than yours.'],
        ['a lot (cheaper)', 'The bus is a lot cheaper than a taxi.'],
      ],
      examples: [{ en: 'You look much better than yesterday.', fr: 'Tu as l’air beaucoup mieux qu’hier.' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Complète avec le comparatif + than.', en: 'Complete with the comparative + than.' },
      items: [
        { prompt: 'A mouse is ___ ___ an elephant. (small)', blanks: [['smaller'], ['than']] },
        { prompt: 'Gold is ___ ___ ___ silver. (expensive)', blanks: [['more'], ['expensive'], ['than']] },
        { prompt: 'My English is ___ ___ last year. (good)', blanks: [['better'], ['than']] },
        { prompt: 'Today is ___ ___ yesterday. (hot)', blanks: [['hotter'], ['than']] },
        { prompt: 'This road is ___ ___ the motorway. (dangerous)', blanks: [['more dangerous'], ['than']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne réponse.', en: 'Choose the correct answer.' },
      items: [
        { prompt: 'My sister is older ___ me.', options: ['that', 'than', 'as'], answer: 1 },
        { prompt: 'This hotel is ___ more comfortable than the other one.', options: ['very', 'much', 'more'], answer: 1 },
        { prompt: 'He’s taller than ___.', options: ['I', 'me', 'my'], answer: 1 },
        { prompt: 'The film was ___ longer than I thought.', options: ['a bit', 'a few', 'very'], answer: 0 },
        { prompt: 'She runs faster than I ___.', options: ['do', 'am', 'does'], answer: 0 },
        { prompt: 'Your flat is ___ bigger than mine.', options: ['a lot', 'many', 'very'], answer: 0 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'Tom is taller that his father.', answers: ['Tom is taller than his father.'] },
        { prompt: 'It’s very colder today.', answers: ['It’s much colder today.', 'It’s a lot colder today.'] },
        { prompt: 'She is more young than me.', answers: ['She is younger than me.'] },
        { prompt: 'My car is more fast than yours.', answers: ['My car is faster than yours.'] },
        { prompt: 'Cats are more quieter than dogs.', answers: ['Cats are quieter than dogs.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['London', 'is', 'bigger', 'than', 'Paris.'], fr: 'Londres est plus grand que Paris.' },
        { words: ['This', 'one', 'is', 'a', 'bit', 'cheaper.'], fr: 'Celui-ci est un peu moins cher.' },
        { words: ['She', 'works', 'harder', 'than', 'me.'], fr: 'Elle travaille plus dur que moi.' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Il est plus âgé que moi.', answers: ['He is older than me.', 'He’s older than me.', 'He is older than I am.'] },
        { prompt: 'Le train est beaucoup plus rapide.', answers: ['The train is much faster.', 'The train is a lot faster.', 'The train is much quicker.'] },
        { prompt: 'Ce livre est meilleur que le film.', answers: ['This book is better than the film.', 'The book is better than the film.', 'The book is better than the movie.'] },
        { prompt: 'Aujourd’hui il fait un peu plus froid.', answers: ['Today it is a bit colder.', 'It’s a bit colder today.', 'It’s a little colder today.', 'It is a bit colder today.'] },
        { prompt: 'Le Canada est plus grand que la France.', answers: ['Canada is bigger than France.', 'Canada is larger than France.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe le début et la fin de chaque phrase.', en: 'Match the beginnings and endings.' },
      pairs: [
        ['A bike is slower', 'than a car.'],
        ['Summer is warmer', 'than winter.'],
        ['Diamonds are harder', 'than glass.'],
        ['The moon is closer', 'than the sun.'],
      ],
    },
  ],
})
