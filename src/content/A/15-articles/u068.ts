import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 68,
  title: 'Dénombrables et indénombrables (2)',
  titleEn: 'Countable and uncountable (2)',
  summary: {
    fr: 'Some, any, a piece of, a bottle of… : parler de quantités avec les indénombrables.',
    en: 'some/any and containers (a piece of, a bottle of) with uncountable nouns.',
  },
  lesson: [
    {
      title: 'A / an ou some',
      titleEn: 'a/an or some',
      fr: '• Dénombrable singulier → a / an : a banana\n• Dénombrable pluriel → some : some bananas\n• Indénombrable → some : some milk, some bread\nSome correspond souvent à « du, de la, des » en français.',
      en: 'a/an + singular countable; some + plural countable or uncountable: some bananas, some milk.',
      examples: [{ en: 'I bought a melon, some grapes and some cheese.', fr: 'J’ai acheté un melon, du raisin et du fromage.' }],
    },
    {
      title: 'Compter l’indénombrable',
      titleEn: 'Counting uncountable things',
      fr: 'Pour « compter » un indénombrable, on utilise un mot de quantité + of :\na piece of cake / paper / advice / furniture · a slice of bread · a bottle of water · a cup of coffee · a glass of milk · a bar of chocolate · a loaf of bread · a carton of juice',
      en: 'Use a container or unit + of: a piece of cake, a bottle of water, a slice of bread, a bar of chocolate.',
      table: [
        ['Unité', 'Exemple'],
        ['a piece of', 'a piece of paper'],
        ['a slice of', 'a slice of ham'],
        ['a bottle of', 'a bottle of oil'],
        ['a cup of', 'a cup of tea'],
        ['a bar of', 'a bar of soap'],
      ],
      tableEn: [
        ['Unit', 'Example'],
        ['a piece of', 'a piece of paper'],
        ['a slice of', 'a slice of ham'],
        ['a bottle of', 'a bottle of oil'],
        ['a cup of', 'a cup of tea'],
        ['a bar of', 'a bar of soap'],
      ],
      examples: [{ en: 'Could I have two slices of toast and a cup of coffee?', fr: 'Je pourrais avoir deux tranches de pain grillé et une tasse de café ?' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis a, an ou some.', en: 'Choose a, an or some.' },
      items: [
        { prompt: 'I’d like ___ orange juice.', options: ['an', 'some'], answer: 1 },
        { prompt: 'She ate ___ egg for breakfast.', options: ['an', 'some'], answer: 0 },
        { prompt: 'We need ___ rice for dinner.', options: ['a', 'some'], answer: 1 },
        { prompt: 'There’s ___ letter for you.', options: ['a', 'some'], answer: 0 },
        { prompt: 'Can I have ___ water, please?', options: ['a', 'some'], answer: 1 },
        { prompt: 'I bought ___ flowers for my mum.', options: ['a', 'some'], answer: 1 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec piece, slice, bottle, cup, bar ou glass.', en: 'Complete with piece, slice, bottle, cup, bar or glass.' },
      items: [
        { prompt: 'Would you like a ___ of tea?', blanks: [['cup']] },
        { prompt: 'Write it on a ___ of paper.', blanks: [['piece', 'sheet']] },
        { prompt: 'I’ll have a ___ of pizza.', blanks: [['slice', 'piece']] },
        { prompt: 'We drank a ___ of wine with dinner.', blanks: [['bottle', 'glass']] },
        { prompt: 'He gave me a ___ of chocolate.', blanks: [['bar', 'piece']] },
        { prompt: 'Can I have a ___ of milk?', blanks: [['glass', 'bottle', 'cup']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I’d like a bread, please.', answers: ['I’d like some bread, please.', 'I’d like a loaf of bread, please.'] },
        { prompt: 'She gave me two advices.', answers: ['She gave me two pieces of advice.'] },
        { prompt: 'Let’s buy a cheese.', answers: ['Let’s buy some cheese.'] },
        { prompt: 'There are some furnitures in the room.', answers: ['There is some furniture in the room.'] },
        { prompt: 'I drank three cups of teas.', answers: ['I drank three cups of tea.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['Can', 'I', 'have', 'a', 'piece', 'of', 'cake?'], fr: 'Je peux avoir un morceau de gâteau ?' },
        { words: ['We', 'need', 'some', 'butter', 'and', 'eggs.'], fr: 'Il nous faut du beurre et des œufs.' },
        { words: ['She', 'bought', 'two', 'bottles', 'of', 'water.'], fr: 'Elle a acheté deux bouteilles d’eau.' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Je voudrais du café.', answers: ['I’d like some coffee.', 'I would like some coffee.'] },
        { prompt: 'une tranche de pain', answers: ['a slice of bread', 'a piece of bread'] },
        { prompt: 'Il y a du lait dans le frigo.', answers: ['There’s some milk in the fridge.', 'There is some milk in the fridge.', 'There is milk in the fridge.'] },
        { prompt: 'deux morceaux de papier', answers: ['two pieces of paper', 'two sheets of paper'] },
        { prompt: 'J’ai acheté des pommes et du fromage.', answers: ['I bought some apples and some cheese.', 'I bought apples and cheese.', 'I bought some apples and cheese.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque unité à un produit.', en: 'Match each unit with a product.' },
      pairs: [
        ['a loaf of', 'bread'],
        ['a carton of', 'juice'],
        ['a bar of', 'soap'],
        ['a jar of', 'jam'],
        ['a tube of', 'toothpaste'],
      ],
    },
  ],
})
