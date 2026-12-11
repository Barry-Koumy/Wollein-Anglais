import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 77,
  title: 'Not any, no, none',
  titleEn: 'Not any, no, none',
  summary: {
    fr: 'Trois façons de dire « pas de » / « aucun » : not any, no + nom, none (seul).',
    en: 'not any = no + noun; none is used alone.',
  },
  lesson: [
    {
      title: 'Not any = no',
      titleEn: 'not any = no',
      fr: 'not any et no ont le même sens, mais no s’utilise avec un verbe affirmatif.\n• There isn’t any sugar. = There’s no sugar.\n• We haven’t got any time. = We’ve got no time.\nAttention : jamais deux négations → « There isn’t no sugar » est faux.\nno est un peu plus fort, surtout après there is / have got.',
      en: 'not any = no (with a positive verb): There isn’t any sugar = There’s no sugar. Never two negatives.',
      examples: [{ en: 'Sorry, there are no tickets left.', fr: 'Désolé, il n’y a plus de billets.' }],
    },
    {
      title: 'None = aucun (seul)',
      titleEn: 'none = not one (alone)',
      fr: 'none s’utilise seul, sans nom après, souvent dans une réponse courte. On peut dire none of + the / my / them…\n• How many children have they got? — None.\n• None of my friends came.\nComparer : no money (+ nom) / none (seul).',
      en: 'none is used without a noun: How much? — None. None of my friends came.',
      table: [
        ['+ nom', 'seul'],
        ['There’s no milk.', 'How much milk is there? — None.'],
        ['I’ve got no idea.', 'Ideas? I’ve got none.'],
        ['No students failed.', 'None of the students failed.'],
      ],
      tableEn: [
        ['+ noun', 'alone'],
        ['There’s no milk.', 'How much milk is there? — None.'],
        ['I’ve got no idea.', 'Ideas? I’ve got none.'],
        ['No students failed.', 'None of the students failed.'],
      ],
      examples: [{ en: 'How many mistakes did you make? — None!', fr: 'Combien d’erreurs as-tu faites ? — Aucune !' }],
    },
  ],
  exercises: [
    {
      type: 'transform',
      instruction: { fr: 'Réécris avec no.', en: 'Rewrite with no.' },
      items: [
        { prompt: 'There isn’t any coffee.', answers: ['There is no coffee.', 'There’s no coffee.'] },
        { prompt: 'We haven’t got any money.', answers: ['We have got no money.', 'We’ve got no money.', 'We have no money.'] },
        { prompt: 'There aren’t any buses after midnight.', answers: ['There are no buses after midnight.'] },
        { prompt: 'She hasn’t got any brothers.', answers: ['She has got no brothers.', 'She’s got no brothers.', 'She has no brothers.'] },
        { prompt: 'I haven’t got any time.', answers: ['I have got no time.', 'I’ve got no time.', 'I have no time.'] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis no, any ou none.', en: 'Choose no, any or none.' },
      items: [
        { prompt: 'There’s ___ milk in the fridge.', options: ['no', 'any', 'none'], answer: 0 },
        { prompt: 'There isn’t ___ milk in the fridge.', options: ['no', 'any', 'none'], answer: 1 },
        { prompt: 'How much milk is there? — ___.', options: ['No', 'Any', 'None'], answer: 2 },
        { prompt: '___ of my friends can swim.', options: ['No', 'Any', 'None'], answer: 2 },
        { prompt: 'I’ve got ___ idea what he means.', options: ['no', 'any', 'none'], answer: 0 },
        { prompt: 'Did you take ___ photos?', options: ['no', 'any', 'none'], answer: 1 },
        { prompt: 'How many emails did you get? — ___.', options: ['No', 'Any', 'None'], answer: 2 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'There isn’t no water.', answers: ['There isn’t any water.', 'There is no water.'] },
        { prompt: 'How many cats have you got? — No.', answers: ['How many cats have you got? — None.'] },
        { prompt: 'None people came.', answers: ['No people came.', 'Nobody came.', 'No one came.'] },
        { prompt: 'None of the money are mine.', answers: ['None of the money is mine.'] },
        { prompt: 'There’s no any bread.', answers: ['There’s no bread.', 'There isn’t any bread.'] },
        { prompt: 'I have any money.', answers: ['I have no money.', 'I don’t have any money.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['There', 'are', 'no', 'chairs', 'here.'], fr: 'Il n’y a pas de chaises ici.' },
        { words: ['None', 'of', 'them', 'knew', 'the', 'answer.'], fr: 'Aucun d’eux ne connaissait la réponse.' },
        { words: ['I', 'didn’t', 'get', 'any', 'presents.'], fr: 'Je n’ai reçu aucun cadeau.' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Il n’y a pas de pain.', answers: ['There is no bread.', 'There’s no bread.', 'There isn’t any bread.'] },
        { prompt: 'Je n’ai aucune idée.', answers: ['I have no idea.', 'I’ve got no idea.', 'I don’t have any idea.'] },
        { prompt: 'Combien ? — Aucun.', answers: ['How many? — None.', 'How many? None.', 'How much? — None.'] },
        { prompt: 'Aucun de mes amis n’est venu.', answers: ['None of my friends came.'] },
        { prompt: 'Nous n’avons pas de voiture.', answers: ['We have no car.', 'We don’t have a car.', 'We haven’t got a car.', 'We’ve got no car.'] },
      ],
    },
  ],
})
