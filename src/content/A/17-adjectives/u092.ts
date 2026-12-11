import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 92,
  title: 'Too',
  titleEn: 'Too',
  summary: {
    fr: 'Dire « trop » : too + adjectif (too hot), too much / too many + nom.',
    en: 'too + adjective (too hot); too much / too many + noun.',
  },
  lesson: [
    {
      title: 'Too + adjectif',
      titleEn: 'too + adjective',
      fr: 'too + adjectif ou adverbe = trop. Il indique un problème, plus que ce qu’il faut.\n• This coffee is too hot. I can’t drink it.\n• You’re driving too fast!\nComparer : very = très (pas forcément un problème) / too = trop (c’est un problème).\n• It’s very expensive, but I can buy it. / It’s too expensive. I can’t buy it.',
      en: 'too + adjective = more than OK, a problem: too hot, too fast. very ≠ too.',
      examples: [{ en: 'These shoes are too small. Have you got a bigger size?', fr: 'Ces chaussures sont trop petites. Vous avez une taille au-dessus ?' }],
    },
    {
      title: 'Too much / too many / too… to',
      titleEn: 'too much / too many / too… to',
      fr: '• too much + indénombrable : too much sugar, too much noise\n• too many + pluriel : too many people, too many mistakes\n• too… for + personne / too… to + verbe : It’s too cold to swim. This exercise is too difficult for me.\nAttention : too est aussi le mot « aussi » en fin de phrase (I like it too).',
      en: 'too much + uncountable; too many + plural. too… to + verb: too cold to swim. too… for me.',
      table: [
        ['Structure', 'Exemple'],
        ['too + adj.', 'The bag is too heavy.'],
        ['too much + indénombrable', 'You eat too much salt.'],
        ['too many + pluriel', 'There are too many cars.'],
        ['too + adj. + to', 'It’s too late to call him.'],
      ],
      tableEn: [
        ['Structure', 'Example'],
        ['too + adj.', 'The bag is too heavy.'],
        ['too much + uncountable', 'You eat too much salt.'],
        ['too many + plural', 'There are too many cars.'],
        ['too + adj. + to', 'It’s too late to call him.'],
      ],
      examples: [{ en: 'I was too tired to go out last night.', fr: 'J’étais trop fatigué pour sortir hier soir.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis too, too much ou too many.', en: 'Choose too, too much or too many.' },
      items: [
        { prompt: 'There are ___ people on this bus.', options: ['too', 'too much', 'too many'], answer: 2 },
        { prompt: 'This soup is ___ salty.', options: ['too', 'too much', 'too many'], answer: 0 },
        { prompt: 'You spend ___ money on clothes.', options: ['too', 'too much', 'too many'], answer: 1 },
        { prompt: 'I made ___ mistakes in the test.', options: ['too', 'too much', 'too many'], answer: 2 },
        { prompt: 'It’s ___ late to go out now.', options: ['too', 'too much', 'too many'], answer: 0 },
        { prompt: 'Don’t put ___ sugar in my tea.', options: ['too', 'too much', 'too many'], answer: 1 },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Very ou too ?', en: 'very or too?' },
      items: [
        { prompt: 'The film was ___ good. I loved it!', options: ['very', 'too'], answer: 0 },
        { prompt: 'The box is ___ heavy. I can’t lift it.', options: ['very', 'too'], answer: 1 },
        { prompt: 'It’s ___ cold, but we can still go for a walk.', options: ['very', 'too'], answer: 0 },
        { prompt: 'She’s ___ young to watch this film. She’s only six.', options: ['very', 'too'], answer: 1 },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Réécris avec too.', en: 'Rewrite with too.' },
      items: [
        { prompt: 'The water isn’t warm enough. → The water is…', answers: ['The water is too cold.'] },
        { prompt: 'He isn’t old enough to vote. → He is…', answers: ['He is too young to vote.', 'He’s too young to vote.'] },
        { prompt: 'The room isn’t big enough. → The room is…', answers: ['The room is too small.'] },
        { prompt: 'I’m not strong enough to carry it. → I’m…', answers: ['I’m too weak to carry it.', 'I am too weak to carry it.'] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'There is too many noise.', answers: ['There is too much noise.'] },
        { prompt: 'I have too much problems.', answers: ['I have too many problems.'] },
        { prompt: 'It’s too hot for swim.', answers: ['It’s too hot to swim.'] },
        { prompt: 'This jacket is too much big.', answers: ['This jacket is too big.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'C’est trop cher.', answers: ['It’s too expensive.', 'It is too expensive.'] },
        { prompt: 'Il y a trop de monde.', answers: ['There are too many people.'] },
        { prompt: 'Tu parles trop vite.', answers: ['You speak too fast.', 'You talk too fast.', 'You speak too quickly.', 'You’re speaking too fast.'] },
        { prompt: 'J’ai trop mangé.', answers: ['I ate too much.', 'I have eaten too much.', 'I’ve eaten too much.'] },
        { prompt: 'Il fait trop froid pour sortir.', answers: ['It’s too cold to go out.', 'It is too cold to go out.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['This', 'tea', 'is', 'too', 'hot', 'to', 'drink.'], fr: 'Ce thé est trop chaud pour être bu.' },
        { words: ['You', 'work', 'too', 'much.'], fr: 'Tu travailles trop.' },
        { words: ['There', 'are', 'too', 'many', 'questions.'], fr: 'Il y a trop de questions.' },
      ],
    },
  ],
})
