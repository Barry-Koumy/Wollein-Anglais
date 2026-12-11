import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 42,
  title: 'Too / either, so am I / neither do I',
  titleEn: 'Too / either, so am I / neither do I',
  summary: {
    fr: 'Dire « moi aussi » et « moi non plus » : I’m tired. — So am I. I don’t smoke. — Neither do I.',
    en: 'Agreeing with too, either, so and neither.',
  },
  lesson: [
    {
      title: 'Too et either',
      titleEn: 'too and either',
      fr: '« Aussi » et « non plus » se placent en fin de phrase :\n• too après une phrase affirmative : I like jazz. — I like it too.\n• either après une phrase négative : I can’t swim. — I can’t either.',
      en: 'too after positive sentences; either after negative sentences.',
      examples: [
        { en: 'Lucy is French and her husband is French too.', fr: 'Lucy est française et son mari aussi.' },
        { en: 'I didn’t see the match. — I didn’t either.', fr: 'Je n’ai pas vu le match. — Moi non plus.' },
      ],
    },
    {
      title: 'So am I / Neither do I',
      titleEn: 'So am I / Neither do I',
      fr: 'Pour dire « moi aussi » ou « moi non plus » de façon courte, on utilise so (affirmatif) ou neither (négatif), suivi de l’auxiliaire, puis du sujet. Attention à l’ordre inversé !\n• I’m hungry. — So am I.\n• I like tea. — So do I.\n• I haven’t finished. — Neither have I.\n• I can’t drive. — Neither can I.',
      en: 'so + auxiliary + subject (positive). neither + auxiliary + subject (negative). Note the inversion.',
      table: [
        ['Phrase', 'Moi aussi / Moi non plus'],
        ['I’m cold.', 'So am I.'],
        ['I went to bed late.', 'So did I.'],
        ['I don’t understand.', 'Neither do I.'],
        ['I won’t be there.', 'Neither will I.'],
      ],
      tableEn: [
        ['Statement', 'Me too / Me neither'],
        ['I’m cold.', 'So am I.'],
        ['I went to bed late.', 'So did I.'],
        ['I don’t understand.', 'Neither do I.'],
        ['I won’t be there.', 'Neither will I.'],
      ],
      examples: [{ en: 'I’ve never been to Asia. — Neither has my brother.', fr: 'Je ne suis jamais allé en Asie. — Mon frère non plus.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis too ou either.', en: 'Choose too or either.' },
      items: [
        { prompt: 'I love this song. — I love it ___.', options: ['too', 'either'], answer: 0 },
        { prompt: 'She doesn’t eat meat. — I don’t ___.', options: ['too', 'either'], answer: 1 },
        { prompt: 'Tom can’t come, and Sara can’t come ___.', options: ['too', 'either'], answer: 1 },
        { prompt: 'I’m tired. — I’m tired ___.', options: ['too', 'either'], answer: 0 },
        { prompt: 'We didn’t like the film. — We didn’t ___.', options: ['too', 'either'], answer: 1 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Réponds avec So … I ou Neither … I.', en: 'Answer with So … I or Neither … I.' },
      items: [
        { prompt: 'I’m hungry. — ___ ___ I.', blanks: [['So'], ['am']] },
        { prompt: 'I don’t like spiders. — ___ ___ I.', blanks: [['Neither', 'Nor'], ['do']] },
        { prompt: 'I went to the concert. — ___ ___ I.', blanks: [['So'], ['did']] },
        { prompt: 'I can’t whistle. — ___ ___ I.', blanks: [['Neither', 'Nor'], ['can']] },
        { prompt: 'I’ve seen that film. — ___ ___ I.', blanks: [['So'], ['have']] },
        { prompt: 'I wasn’t at home. — ___ ___ I.', blanks: [['Neither', 'Nor'], ['was']] },
        { prompt: 'I’ll be late. — ___ ___ I.', blanks: [['So'], ['will']] },
        { prompt: 'I live in a flat. — ___ ___ I.', blanks: [['So'], ['do']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I like cats. — So I do.', answers: ['I like cats. — So do I.'] },
        { prompt: 'I’m not ready. — Neither I am.', answers: ['I’m not ready. — Neither am I.'] },
        { prompt: 'I don’t smoke. — I don’t too.', answers: ['I don’t smoke. — I don’t either.'] },
        { prompt: 'I can swim. — So do I.', answers: ['I can swim. — So can I.'] },
        { prompt: 'I didn’t go. — Neither do I.', answers: ['I didn’t go. — Neither did I.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais avec so ou neither.', en: 'Translate into English with so or neither.' },
      items: [
        { prompt: 'J’ai froid. — Moi aussi.', answers: ['I am cold. — So am I.', 'I am cold. So am I.'] },
        { prompt: 'Je n’aime pas le thé. — Moi non plus.', answers: ['I don’t like tea. — Neither do I.', 'I don’t like tea. Neither do I.', 'I don’t like tea. — Nor do I.'] },
        { prompt: 'J’ai fini. — Moi aussi.', answers: ['I have finished. — So have I.', 'I have finished. So have I.', 'I finished. — So did I.'] },
        { prompt: 'Je ne peux pas venir. — Moi non plus.', answers: ['I can’t come. — Neither can I.', 'I can’t come. Neither can I.', 'I can’t come. — Nor can I.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['My', 'brother', 'is', 'a', 'teacher', 'too.'], fr: 'Mon frère est professeur aussi.' },
        { words: ['I', 'don’t', 'like', 'it', 'either.'], fr: 'Je ne l’aime pas non plus.' },
        { words: ['So', 'does', 'my', 'sister.'], fr: 'Ma sœur aussi.' },
        { words: ['Neither', 'have', 'my', 'parents.'], fr: 'Mes parents non plus.' },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque phrase à la bonne réponse.', en: 'Match each statement with the right answer.' },
      pairs: [
        ['I’m from Lille.', 'So am I!'],
        ['I don’t like Mondays.', 'Neither do I.'],
        ['I watched the final.', 'So did I.'],
        ['I haven’t got a car.', 'Neither have I.'],
        ['I can speak Spanish.', 'So can I.'],
      ],
    },
  ],
})
