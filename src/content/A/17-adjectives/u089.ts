import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 89,
  title: 'Not as… as',
  titleEn: 'Not as… as',
  summary: {
    fr: 'Comparer avec as… as (aussi… que) et not as… as (pas aussi… que), et the same as.',
    en: 'as… as (equal), not as… as (less), the same as.',
  },
  lesson: [
    {
      title: 'As… as et not as… as',
      titleEn: 'as… as and not as… as',
      fr: '• as + adjectif + as = aussi… que : Tom is as tall as his father. (même taille)\n• not as + adjectif + as = pas aussi… que : The bus isn’t as fast as the train. (= the bus is slower)\nL’adjectif reste à sa forme simple (pas de -er) : as tall as (et non « as taller as »).\nOn peut aussi l’utiliser avec un adverbe : She doesn’t drive as carefully as you.',
      en: 'as + adjective + as = equal. not as… as = less. The adjective doesn’t change: as tall as.',
      examples: [{ en: 'This sofa isn’t as comfortable as the old one.', fr: 'Ce canapé n’est pas aussi confortable que l’ancien.' }],
    },
    {
      title: 'The same as / different from',
      titleEn: 'the same as / different from',
      fr: '• the same as = le / la même que : Your phone is the same as mine.\n• the same + nom + as : She’s the same age as me.\n• different from = différent de : This version is different from the first one.\nAttention : on dit the same as (et non « the same than »).',
      en: 'the same as (not “the same than”); the same age as; different from.',
      table: [
        ['Structure', 'Exemple'],
        ['as… as', 'My bag is as heavy as yours.'],
        ['not as… as', 'June isn’t as hot as July.'],
        ['the same as', 'My answer is the same as yours.'],
        ['the same + nom + as', 'He’s the same height as me.'],
      ],
      tableEn: [
        ['Structure', 'Example'],
        ['as… as', 'My bag is as heavy as yours.'],
        ['not as… as', 'June isn’t as hot as July.'],
        ['the same as', 'My answer is the same as yours.'],
        ['the same + noun + as', 'He’s the same height as me.'],
      ],
      examples: [{ en: 'Her dress is the same colour as mine!', fr: 'Sa robe est de la même couleur que la mienne !' }],
    },
  ],
  exercises: [
    {
      type: 'transform',
      instruction: { fr: 'Réécris avec not as… as.', en: 'Rewrite with not as… as.' },
      items: [
        { prompt: 'The bus is slower than the train. → The bus isn’t…', answers: ['The bus isn’t as fast as the train.', 'The bus is not as fast as the train.'] },
        { prompt: 'My room is smaller than yours. → My room isn’t…', answers: ['My room isn’t as big as yours.', 'My room is not as big as yours.', 'My room isn’t as large as yours.'] },
        { prompt: 'Tom is younger than Sam. → Tom isn’t…', answers: ['Tom isn’t as old as Sam.', 'Tom is not as old as Sam.'] },
        { prompt: 'This book is less interesting than that one. → This book isn’t…', answers: ['This book isn’t as interesting as that one.', 'This book is not as interesting as that one.'] },
        { prompt: 'Rome is colder than Naples. → Rome isn’t…', answers: ['Rome isn’t as warm as Naples.', 'Rome isn’t as hot as Naples.', 'Rome is not as warm as Naples.'] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne réponse.', en: 'Choose the correct answer.' },
      items: [
        { prompt: 'She’s as tall ___ her mother.', options: ['as', 'than', 'that'], answer: 0 },
        { prompt: 'My car is the same ___ yours.', options: ['as', 'than', 'like'], answer: 0 },
        { prompt: 'It isn’t as ___ as yesterday.', options: ['cold', 'colder', 'coldest'], answer: 0 },
        { prompt: 'Our house is different ___ theirs.', options: ['as', 'from', 'than'], answer: 1 },
        { prompt: 'I’m the same age ___ my husband.', options: ['as', 'than', 'that'], answer: 0 },
        { prompt: 'He doesn’t play as ___ as his brother.', options: ['good', 'well', 'better'], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'She is as taller as her sister.', answers: ['She is as tall as her sister.'] },
        { prompt: 'My shoes are the same than yours.', answers: ['My shoes are the same as yours.'] },
        { prompt: 'It isn’t so expensive than I thought.', answers: ['It isn’t as expensive as I thought.', 'It isn’t so expensive as I thought.'] },
        { prompt: 'He is as old than me.', answers: ['He is as old as me.', 'He is as old as I am.'] },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec as, than ou from.', en: 'Complete with as, than or from.' },
      items: [
        { prompt: 'Lyon isn’t as big ___ Paris.', blanks: [['as']] },
        { prompt: 'Paris is bigger ___ Lyon.', blanks: [['than']] },
        { prompt: 'My opinion is different ___ yours.', blanks: [['from']] },
        { prompt: 'I got the same mark ___ you.', blanks: [['as']] },
        { prompt: 'She sings as beautifully ___ a professional.', blanks: [['as']] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Il est aussi grand que moi.', answers: ['He is as tall as me.', 'He’s as tall as me.', 'He is as tall as I am.'] },
        { prompt: 'Ce n’est pas aussi cher que ça.', answers: ['It isn’t as expensive as that.', 'It’s not as expensive as that.', 'It isn’t that expensive.'] },
        { prompt: 'Nous avons le même âge.', answers: ['We are the same age.', 'We’re the same age.'] },
        { prompt: 'Ton sac est le même que le mien.', answers: ['Your bag is the same as mine.'] },
        { prompt: 'C’est différent de la photo.', answers: ['It’s different from the photo.', 'It is different from the photo.', 'It’s different from the picture.'] },
      ],
    },
  ],
})
