import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 37,
  title: 'There is / there are',
  titleEn: 'There is / there are',
  summary: {
    fr: 'Dire qu’une chose existe ou se trouve quelque part : There’s a bank near here. There are two cafés.',
    en: 'there is / there are to say that something exists or is somewhere.',
  },
  lesson: [
    {
      title: 'There is / there are = « il y a »',
      titleEn: 'there is / there are',
      fr: '« Il y a » se traduit par :\n• there is (there’s) + singulier ou indénombrable : There’s a problem. There’s some milk in the fridge.\n• there are + pluriel : There are three bedrooms.\nNégation : there isn’t / there aren’t (any). Question : Is there…? / Are there…?',
      en: 'there is + singular/uncountable; there are + plural. Negative: isn’t / aren’t. Question: Is there…? Are there…?',
      table: [
        ['', 'Singulier', 'Pluriel'],
        ['Affirmatif', 'There’s a park.', 'There are some shops.'],
        ['Négatif', 'There isn’t a park.', 'There aren’t any shops.'],
        ['Question', 'Is there a park?', 'Are there any shops?'],
      ],
      tableEn: [
        ['', 'Singular', 'Plural'],
        ['Affirmative', 'There’s a park.', 'There are some shops.'],
        ['Negative', 'There isn’t a park.', 'There aren’t any shops.'],
        ['Question', 'Is there a park?', 'Are there any shops?'],
      ],
      examples: [
        { en: 'Is there a chemist near here? — Yes, there’s one opposite the station.', fr: 'Y a-t-il une pharmacie près d’ici ? — Oui, il y en a une en face de la gare.' },
        { en: 'How many students are there in your class?', fr: 'Combien d’élèves y a-t-il dans ta classe ?' },
      ],
    },
    {
      title: 'There ou it ?',
      titleEn: 'There or it?',
      fr: 'There is présente une chose pour la première fois. Ensuite, on en parle avec it (ou they).\n• There’s a new café in town. It’s very nice.\nOn ne dit pas « It has a café » pour « il y a un café ».',
      en: 'Use there is to introduce something; then refer to it with it/they.',
      examples: [{ en: 'There’s a letter for you. It’s on the table.', fr: 'Il y a une lettre pour toi. Elle est sur la table.' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Complète avec there is ou there are.', en: 'Complete with there is or there are.' },
      items: [
        { prompt: '___ a cat on the roof.', blanks: [['There is', 'There’s']] },
        { prompt: '___ twenty students in my class.', blanks: [['There are']] },
        { prompt: '___ some bread on the table.', blanks: [['There is', 'There’s']] },
        { prompt: '___ lots of trees in the park.', blanks: [['There are']] },
        { prompt: '___ a message for you.', blanks: [['There is', 'There’s']] },
        { prompt: '___ two bathrooms in the flat.', blanks: [['There are']] },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Transforme en question.', en: 'Make a question.' },
      items: [
        { prompt: 'There is a bus stop near here.', answers: ['Is there a bus stop near here?'] },
        { prompt: 'There are some eggs in the fridge.', answers: ['Are there any eggs in the fridge?', 'Are there some eggs in the fridge?'] },
        { prompt: 'There is a lift in the building.', answers: ['Is there a lift in the building?'] },
        { prompt: 'There are many tourists in summer.', answers: ['Are there many tourists in summer?'] },
        { prompt: 'There is a problem.', answers: ['Is there a problem?'] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: '___ any milk left?', options: ['Is there', 'Are there', 'Has it'], answer: 0, explain: 'milk est indénombrable → is.', explainEn: 'milk is uncountable → is.' },
        { prompt: 'There ___ any chairs in the room.', options: ['isn’t', 'aren’t', 'don’t'], answer: 1 },
        { prompt: '___ a good film on TV tonight.', options: ['It’s', 'There’s', 'It has'], answer: 1 },
        { prompt: 'There’s a new restaurant in town. ___ Italian.', options: ['There’s', 'It’s', 'It has'], answer: 1 },
        { prompt: 'How many people ___ at the party?', options: ['is there', 'are there', 'there are'], answer: 1 },
        { prompt: 'Is there a hotel near the station? — Yes, ___', options: ['there is.', 'it is.', 'there’s.'], answer: 0 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'It has a supermarket near my house.', answers: ['There is a supermarket near my house.'] },
        { prompt: 'There is three bedrooms.', answers: ['There are three bedrooms.'] },
        { prompt: 'Are there a bank here?', answers: ['Is there a bank here?'] },
        { prompt: 'There aren’t no buses today.', answers: ['There aren’t any buses today.', 'There are no buses today.'] },
        { prompt: 'There is a phone for you. There is in the kitchen.', answers: ['There is a phone for you. It is in the kitchen.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Il y a un problème.', answers: ['There is a problem.'] },
        { prompt: 'Y a-t-il une pharmacie près d’ici ?', answers: ['Is there a chemist near here?', 'Is there a pharmacy near here?', 'Is there a chemist’s near here?'] },
        { prompt: 'Il n’y a pas de lait.', answers: ['There isn’t any milk.', 'There is no milk.'] },
        { prompt: 'Il y a beaucoup de monde.', answers: ['There are a lot of people.', 'There are lots of people.', 'There are many people.'] },
        { prompt: 'Combien de chambres y a-t-il ?', answers: ['How many bedrooms are there?', 'How many rooms are there?'] },
      ],
    },
  ],
})
