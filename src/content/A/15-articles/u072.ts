import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 72,
  title: 'Généralités : I like music',
  titleEn: 'General ideas: I like music',
  summary: {
    fr: 'Pas d’article pour parler de choses en général : I like music. Cats are independent.',
    en: 'No the for general ideas: I like music. Cats are independent.',
  },
  lesson: [
    {
      title: 'Parler en général : pas de the',
      titleEn: 'Talking in general: no the',
      fr: 'En français, on dit « J’aime la musique », « Les chats sont indépendants ». En anglais, quand on parle d’une chose en général, on n’utilise pas the.\n• I like music. (la musique en général)\n• Cats are independent. (tous les chats)\n• Life is short. / Sugar is bad for your teeth.\nC’est souvent le cas avec les sports, les matières, les langues, les repas : I play tennis. I study history. She speaks Japanese.',
      en: 'No the for things in general: I like music, Cats are independent, Life is short. Sports, school subjects, languages: no the.',
      examples: [{ en: 'Children need love and attention.', fr: 'Les enfants ont besoin d’amour et d’attention.' }],
    },
    {
      title: 'Avec the : une chose précise',
      titleEn: 'With the: something specific',
      fr: 'On utilise the quand on parle de quelque chose de précis.\n• I like music. / I like the music in this film.\n• Cats are independent. / The cats next door are noisy.\n• Coffee is expensive. / The coffee in this café is good.',
      en: 'Use the for something specific: the music in this film, the cats next door.',
      table: [
        ['Général', 'Précis'],
        ['Dogs are loyal.', 'The dogs in the park are loud.'],
        ['I love chocolate.', 'The chocolate you bought is delicious.'],
        ['History is interesting.', 'The history of this town is interesting.'],
      ],
      tableEn: [
        ['General', 'Specific'],
        ['Dogs are loyal.', 'The dogs in the park are loud.'],
        ['I love chocolate.', 'The chocolate you bought is delicious.'],
        ['History is interesting.', 'The history of this town is interesting.'],
      ],
      examples: [{ en: 'I don’t like vegetables, but the vegetables in this soup are OK.', fr: 'Je n’aime pas les légumes, mais ceux de cette soupe sont bons.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Avec ou sans the ?', en: 'With or without the?' },
      items: [
        { prompt: 'I don’t like ___ horror films.', options: ['the', '—'], answer: 1 },
        { prompt: '___ film we saw last night was great.', options: ['The', '—'], answer: 0 },
        { prompt: '___ money doesn’t make you happy.', options: ['The', '—'], answer: 1 },
        { prompt: 'Where’s ___ money I gave you?', options: ['the', '—'], answer: 0 },
        { prompt: 'She’s very good at ___ maths.', options: ['the', '—'], answer: 1 },
        { prompt: '___ dogs are often better friends than people.', options: ['The', '—'], answer: 1 },
        { prompt: 'Can you pass me ___ salt, please?', options: ['the', '—'], answer: 0 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec the, ou écris – s’il ne faut rien.', en: 'Complete with the, or write – for nothing.' },
      items: [
        { prompt: 'I love ___ nature.', blanks: [['–', '-']] },
        { prompt: '___ flowers in your garden are beautiful.', blanks: [['The']] },
        { prompt: 'My brother plays ___ football every weekend.', blanks: [['–', '-']] },
        { prompt: '___ water in this lake is very cold.', blanks: [['The']] },
        { prompt: 'Most people like ___ ice cream.', blanks: [['–', '-']] },
        { prompt: 'Do you speak ___ Spanish?', blanks: [['–', '-']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I love the music.', answers: ['I love music.'] },
        { prompt: 'The life is beautiful.', answers: ['Life is beautiful.'] },
        { prompt: 'The cats don’t like the water.', answers: ['Cats don’t like water.'] },
        { prompt: 'She studies the history at university.', answers: ['She studies history at university.'] },
        { prompt: 'Vegetables in this shop are fresh.', answers: ['The vegetables in this shop are fresh.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'J’aime le sport.', answers: ['I like sport.', 'I like sports.', 'I love sport.'] },
        { prompt: 'Les enfants aiment les bonbons.', answers: ['Children like sweets.', 'Children love sweets.', 'Children like candy.', 'Kids like sweets.'] },
        { prompt: 'Le café est trop chaud. (ce café-là)', answers: ['The coffee is too hot.'] },
        { prompt: 'Elle déteste le froid.', answers: ['She hates cold weather.', 'She hates the cold.', 'She hates cold.'] },
        { prompt: 'L’anglais est une langue utile.', answers: ['English is a useful language.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['I', 'don’t', 'like', 'cold', 'weather.'], fr: 'Je n’aime pas le temps froid.' },
        { words: ['The', 'food', 'in', 'this', 'restaurant', 'is', 'excellent.'], fr: 'La nourriture de ce restaurant est excellente.' },
        { words: ['Fruit', 'is', 'good', 'for', 'you.'], fr: 'Les fruits sont bons pour la santé.' },
      ],
    },
  ],
})
