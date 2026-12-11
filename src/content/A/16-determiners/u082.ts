import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 82,
  title: 'Both, either, neither',
  titleEn: 'Both, either, neither',
  summary: {
    fr: 'Parler de deux éléments : both (les deux), either (l’un ou l’autre), neither (aucun des deux).',
    en: 'For two things: both, either, neither.',
  },
  lesson: [
    {
      title: 'Trois mots pour deux choses',
      titleEn: 'Three words for two things',
      fr: '• both = les deux : Both restaurants are good. (+ pluriel)\n• either = l’un ou l’autre, n’importe lequel des deux : You can take either bus. (+ singulier)\n• neither = ni l’un ni l’autre : Neither answer is correct. (+ singulier, verbe affirmatif)\nAvec of : both of / either of / neither of + the / my / them.',
      en: 'both = the two (plural). either = one or the other (singular). neither = not one and not the other (singular).',
      table: [
        ['Mot', 'Sens', 'Exemple'],
        ['both', 'les deux', 'Both my sisters are tall.'],
        ['either', 'l’un ou l’autre', 'Either day is fine for me.'],
        ['neither', 'aucun des deux', 'Neither hotel was cheap.'],
      ],
      tableEn: [
        ['Word', 'Meaning', 'Example'],
        ['both', 'the two', 'Both my sisters are tall.'],
        ['either', 'one or the other', 'Either day is fine for me.'],
        ['neither', 'not one or the other', 'Neither hotel was cheap.'],
      ],
      examples: [{ en: 'Tea or coffee? — Either. I don’t mind.', fr: 'Thé ou café ? — L’un ou l’autre. Ça m’est égal.' }],
    },
    {
      title: 'Both… and / either… or / neither… nor',
      titleEn: 'both… and / either… or / neither… nor',
      fr: '• both… and… : Both Tom and Lisa speak German.\n• either… or… : We can go either today or tomorrow.\n• neither… nor… : Neither Tom nor Lisa was there.',
      en: 'both X and Y; either X or Y; neither X nor Y.',
      examples: [{ en: 'The film was both funny and sad.', fr: 'Le film était à la fois drôle et triste.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis both, either ou neither.', en: 'Choose both, either or neither.' },
      items: [
        { prompt: 'I have two brothers. ___ of them live in Paris. (les deux)', options: ['Both', 'Either', 'Neither'], answer: 0 },
        { prompt: 'Which shirt? — I don’t mind. ___ is OK.', options: ['Both', 'Either', 'Neither'], answer: 1 },
        { prompt: 'I tried two keys, but ___ of them worked.', options: ['both', 'either', 'neither'], answer: 2 },
        { prompt: 'We can meet ___ on Monday or on Tuesday.', options: ['both', 'either', 'neither'], answer: 1 },
        { prompt: '___ my parents are teachers. (les deux)', options: ['Both', 'Either', 'Neither'], answer: 0 },
        { prompt: '___ Anna nor Ben came to the party.', options: ['Both', 'Either', 'Neither'], answer: 2 },
        { prompt: 'She speaks ___ English and Chinese.', options: ['both', 'either', 'neither'], answer: 0 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec and, or ou nor.', en: 'Complete with and, or or nor.' },
      items: [
        { prompt: 'Both Paris ___ Rome are beautiful cities.', blanks: [['and']] },
        { prompt: 'You can pay either by card ___ in cash.', blanks: [['or']] },
        { prompt: 'Neither my sister ___ my brother can drive.', blanks: [['nor']] },
        { prompt: 'The room was both small ___ dirty.', blanks: [['and']] },
        { prompt: 'I’ll call you either tonight ___ tomorrow morning.', blanks: [['or']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'Both of them is my friends.', answers: ['Both of them are my friends.'] },
        { prompt: 'Neither of the films were good. (registre soutenu)', answers: ['Neither of the films was good.'] },
        { prompt: 'Neither Tom or Sam came.', answers: ['Neither Tom nor Sam came.'] },
        { prompt: 'Both restaurant are expensive.', answers: ['Both restaurants are expensive.'] },
        { prompt: 'You can use either computers.', answers: ['You can use either computer.'] },
        { prompt: 'I don’t like neither of them.', answers: ['I don’t like either of them.', 'I like neither of them.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Les deux sont bons.', answers: ['Both are good.', 'They are both good.', 'Both of them are good.'] },
        { prompt: 'Aucun des deux n’est venu.', answers: ['Neither came.', 'Neither of them came.'] },
        { prompt: 'Tu peux prendre l’un ou l’autre.', answers: ['You can take either.', 'You can take either one.', 'You can take either of them.'] },
        { prompt: 'Elle parle à la fois français et espagnol.', answers: ['She speaks both French and Spanish.'] },
        { prompt: 'Ni Paul ni Marie ne sont là.', answers: ['Neither Paul nor Marie is here.', 'Neither Paul nor Marie are here.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['Both', 'answers', 'are', 'correct.'], fr: 'Les deux réponses sont correctes.' },
        { words: ['Neither', 'of', 'us', 'was', 'hungry.'], fr: 'Aucun de nous deux n’avait faim.' },
        { words: ['You', 'can', 'sit', 'on', 'either', 'side.'], fr: 'Tu peux t’asseoir d’un côté ou de l’autre.' },
      ],
    },
  ],
})
