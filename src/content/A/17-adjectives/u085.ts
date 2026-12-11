import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 85,
  title: 'Les adjectifs',
  titleEn: 'Adjectives',
  summary: {
    fr: 'Place et forme des adjectifs : invariables, avant le nom, après be / look / feel…',
    en: 'Adjectives never change, go before nouns, and after be, look, feel, seem.',
  },
  lesson: [
    {
      title: 'Invariables et avant le nom',
      titleEn: 'No change, before the noun',
      fr: 'En anglais, l’adjectif ne s’accorde jamais : pas de féminin, pas de pluriel.\n• a tall man, a tall woman, tall people\nIl se place avant le nom : a red car (et non « a car red »), an interesting book.',
      en: 'Adjectives never change (no plural, no feminine) and go before the noun: a red car.',
      examples: [{ en: 'They live in a big old house with a beautiful garden.', fr: 'Ils vivent dans une grande maison ancienne avec un beau jardin.' }],
    },
    {
      title: 'Après be et les verbes d’état',
      titleEn: 'After be and linking verbs',
      fr: 'L’adjectif peut aussi venir après be et après les verbes look, feel, seem, smell, taste, sound, get, become :\n• You look tired. (Tu as l’air fatigué.)\n• This soup tastes delicious.\n• That sounds interesting.\nAttention : après ces verbes, on met un adjectif, pas un adverbe : She looks happy (et non « happily »).',
      en: 'After be, look, feel, seem, smell, taste, sound: You look tired. It sounds great.',
      table: [
        ['Verbe', 'Exemple'],
        ['look', 'You look great!'],
        ['feel', 'I feel sick.'],
        ['smell', 'The flowers smell nice.'],
        ['taste', 'This cake tastes sweet.'],
        ['sound', 'Your plan sounds good.'],
      ],
      tableEn: [
        ['Verb', 'Example'],
        ['look', 'You look great!'],
        ['feel', 'I feel sick.'],
        ['smell', 'The flowers smell nice.'],
        ['taste', 'This cake tastes sweet.'],
        ['sound', 'Your plan sounds good.'],
      ],
      examples: [{ en: 'Are you OK? You seem nervous.', fr: 'Ça va ? Tu as l’air nerveux.' }],
    },
  ],
  exercises: [
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['She', 'has', 'a', 'black', 'cat.'], fr: 'Elle a un chat noir.' },
        { words: ['We', 'stayed', 'in', 'a', 'small', 'hotel.'], fr: 'Nous avons séjourné dans un petit hôtel.' },
        { words: ['They', 'are', 'very', 'kind', 'people.'], fr: 'Ce sont des gens très gentils.' },
        { words: ['This', 'is', 'an', 'easy', 'exercise.'], fr: 'C’est un exercice facile.' },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I bought a dress red.', answers: ['I bought a red dress.'] },
        { prompt: 'They are goods students.', answers: ['They are good students.'] },
        { prompt: 'You look tiredly.', answers: ['You look tired.'] },
        { prompt: 'She has two bigs dogs.', answers: ['She has two big dogs.'] },
        { prompt: 'This soup smells well.', answers: ['This soup smells good.'] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne phrase.', en: 'Choose the correct sentence.' },
      items: [
        { prompt: 'une voiture rapide', options: ['a car fast', 'a fast car'], answer: 1 },
        { prompt: 'des chaussures neuves', options: ['new shoes', 'news shoes'], answer: 0 },
        { prompt: 'Tu as l’air heureux.', options: ['You look happy.', 'You look happily.'], answer: 0 },
        { prompt: 'Ça a l’air intéressant.', options: ['It sounds interesting.', 'It sounds interestingly.'], answer: 0 },
        { prompt: 'une femme intelligente', options: ['an intelligent woman', 'a woman intelligent'], answer: 0 },
        { prompt: 'Je me sens mieux.', options: ['I feel better.', 'I feel me better.'], answer: 0 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec look, feel, smell, taste ou sound (à la bonne forme).', en: 'Complete with look, feel, smell, taste or sound.' },
      items: [
        { prompt: 'Mmm! This bread ___ fresh. (odeur)', blanks: [['smells']] },
        { prompt: 'I ___ cold. Can I borrow your jumper?', blanks: [['feel', '’m feeling']] },
        { prompt: 'You ___ lovely in that dress!', blanks: [['look']] },
        { prompt: 'Let’s go to the beach! — That ___ like a great idea.', blanks: [['sounds']] },
        { prompt: 'This coffee ___ bitter. (goût)', blanks: [['tastes']] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'une grande maison blanche', answers: ['a big white house', 'a large white house'] },
        { prompt: 'Tu as l’air fatigué.', answers: ['You look tired.', 'You seem tired.'] },
        { prompt: 'Ce sont des livres intéressants.', answers: ['They are interesting books.', 'These are interesting books.', 'Those are interesting books.'] },
        { prompt: 'Ça sent bon.', answers: ['It smells good.', 'That smells good.', 'It smells nice.'] },
        { prompt: 'Je me sens malade.', answers: ['I feel sick.', 'I feel ill.'] },
      ],
    },
  ],
})
