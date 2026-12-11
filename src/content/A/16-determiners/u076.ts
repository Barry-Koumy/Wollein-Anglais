import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 76,
  title: 'Some et any',
  titleEn: 'Some and any',
  summary: {
    fr: 'some dans les phrases affirmatives, any dans les négations et les questions, et les exceptions.',
    en: 'some in positive sentences, any in negatives and questions, plus offers and requests.',
  },
  lesson: [
    {
      title: 'La règle de base',
      titleEn: 'The basic rule',
      fr: 'some et any s’utilisent avec les noms pluriels et indénombrables :\n• phrase affirmative → some : There’s some milk. I bought some apples.\n• phrase négative → any : There isn’t any milk. I didn’t buy any apples.\n• question → any : Is there any milk? Have you got any apples?',
      en: 'Positive: some. Negative and questions: any. With plural and uncountable nouns.',
      table: [
        ['', 'Exemple'],
        ['+', 'We’ve got some eggs.'],
        ['–', 'We haven’t got any eggs.'],
        ['?', 'Have we got any eggs?'],
      ],
      tableEn: [
        ['', 'Example'],
        ['+', 'We’ve got some eggs.'],
        ['–', 'We haven’t got any eggs.'],
        ['?', 'Have we got any eggs?'],
      ],
      examples: [{ en: 'I’ve got some questions, but I haven’t got any answers.', fr: 'J’ai des questions, mais je n’ai aucune réponse.' }],
    },
    {
      title: 'Some dans les offres et les demandes',
      titleEn: 'some in offers and requests',
      fr: 'Dans une question qui est en fait une offre ou une demande (on attend « oui »), on utilise some :\n• Would you like some tea? (offre)\n• Can I have some water, please? (demande)\nOn peut aussi utiliser some et any seuls : I need stamps. Have you got any? — Yes, I’ve got some.',
      en: 'Use some in offers and requests: Would you like some tea? Can I have some water?',
      examples: [{ en: 'Could you lend me some money?', fr: 'Tu pourrais me prêter de l’argent ?' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis some ou any.', en: 'Choose some or any.' },
      items: [
        { prompt: 'I need ___ help with my homework.', options: ['some', 'any'], answer: 0 },
        { prompt: 'There aren’t ___ chairs in the room.', options: ['some', 'any'], answer: 1 },
        { prompt: 'Have you got ___ brothers or sisters?', options: ['some', 'any'], answer: 1 },
        { prompt: 'Would you like ___ cake?', options: ['some', 'any'], answer: 0 },
        { prompt: 'We didn’t see ___ animals in the forest.', options: ['some', 'any'], answer: 1 },
        { prompt: 'Can I have ___ more coffee, please?', options: ['some', 'any'], answer: 0 },
        { prompt: 'Are there ___ good restaurants near here?', options: ['some', 'any'], answer: 1 },
        { prompt: 'She bought ___ new clothes.', options: ['some', 'any'], answer: 0 },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Mets la phrase à la forme négative.', en: 'Make the sentence negative.' },
      items: [
        { prompt: 'There is some bread.', answers: ['There isn’t any bread.', 'There is not any bread.'] },
        { prompt: 'I have some money.', answers: ['I don’t have any money.', 'I haven’t got any money.'] },
        { prompt: 'We bought some vegetables.', answers: ['We didn’t buy any vegetables.'] },
        { prompt: 'She has got some friends here.', answers: ['She hasn’t got any friends here.', 'She doesn’t have any friends here.'] },
        { prompt: 'There are some letters for you.', answers: ['There aren’t any letters for you.', 'There are not any letters for you.'] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I haven’t got some time.', answers: ['I haven’t got any time.'] },
        { prompt: 'Would you like any biscuits?', answers: ['Would you like some biscuits?'] },
        { prompt: 'There are any people outside.', answers: ['There are some people outside.'] },
        { prompt: 'Did you buy some milk?', answers: ['Did you buy any milk?'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['Is', 'there', 'any', 'sugar', 'left?'], fr: 'Il reste du sucre ?' },
        { words: ['Would', 'you', 'like', 'some', 'juice?'], fr: 'Tu veux du jus ?' },
        { words: ['We', 'haven’t', 'got', 'any', 'bread.'], fr: 'Nous n’avons pas de pain.' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'J’ai acheté des fleurs.', answers: ['I bought some flowers.', 'I have bought some flowers.'] },
        { prompt: 'Il n’y a pas de lait.', answers: ['There isn’t any milk.', 'There is no milk.', 'There’s no milk.'] },
        { prompt: 'Tu as des questions ?', answers: ['Do you have any questions?', 'Have you got any questions?'] },
        { prompt: 'Je n’ai pas d’amis ici.', answers: ['I don’t have any friends here.', 'I haven’t got any friends here.'] },
        { prompt: 'Je peux avoir de l’eau ?', answers: ['Can I have some water?', 'Could I have some water?'] },
        { prompt: 'Voulez-vous du thé ?', answers: ['Would you like some tea?', 'Do you want some tea?'] },
      ],
    },
  ],
})
