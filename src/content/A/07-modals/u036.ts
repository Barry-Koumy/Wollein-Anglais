import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 36,
  title: 'Used to',
  titleEn: 'Used to',
  summary: {
    fr: 'Parler d’habitudes ou de situations passées qui n’existent plus : I used to live in Paris.',
    en: 'used to for past habits and states that are no longer true.',
  },
  lesson: [
    {
      title: 'Une habitude passée',
      titleEn: 'A past habit or state',
      fr: 'used to + verbe de base décrit quelque chose qui était vrai ou habituel dans le passé, mais qui ne l’est plus. Il correspond souvent à l’imparfait français.\n• I used to play the piano. (je n’en joue plus)\n• There used to be a cinema here. (il n’y en a plus)\nLa forme est la même pour toutes les personnes.',
      en: 'used to + base verb = something that was true in the past but isn’t now.',
      examples: [
        { en: 'My dad used to have long hair.', fr: 'Mon père avait les cheveux longs (autrefois).' },
        { en: 'We used to go camping every summer.', fr: 'Nous faisions du camping chaque été.' },
      ],
    },
    {
      title: 'Négation et question',
      titleEn: 'Negative and question',
      fr: 'Avec did, on écrit use to (sans d) :\n• I didn’t use to like vegetables.\n• Did you use to walk to school?\nPour le présent, on n’utilise pas used to : on dit simplement I usually… (I usually go to bed at eleven).',
      en: 'didn’t use to / Did you use to…? For present habits, use the present simple, not used to.',
      table: [
        ['Affirmatif', 'Négatif', 'Question'],
        ['She used to smoke.', 'She didn’t use to smoke.', 'Did she use to smoke?'],
      ],
      tableEn: [
        ['Affirmative', 'Negative', 'Question'],
        ['She used to smoke.', 'She didn’t use to smoke.', 'Did she use to smoke?'],
      ],
      examples: [{ en: 'Did this town use to be bigger?', fr: 'Cette ville était-elle plus grande autrefois ?' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Complète avec used to et le verbe.', en: 'Complete with used to and the verb.' },
      items: [
        { prompt: 'I ___ (live) near the sea when I was a child.', blanks: [['used to live']] },
        { prompt: 'She ___ (be) very shy, but now she’s confident.', blanks: [['used to be']] },
        { prompt: 'There ___ (be) a bakery on this corner.', blanks: [['used to be']] },
        { prompt: 'We ___ (play) in the street after school.', blanks: [['used to play']] },
        { prompt: 'My grandparents ___ (have) a farm.', blanks: [['used to have']] },
        { prompt: 'He ___ (not / like) coffee.', blanks: [['didn’t use to like', 'did not use to like']] },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Réécris avec used to.', en: 'Rewrite with used to.' },
      items: [
        { prompt: 'In the past, I smoked. Now I don’t.', answers: ['I used to smoke.'] },
        { prompt: 'When she was young, she had long hair.', answers: ['She used to have long hair.'] },
        { prompt: 'Before, they lived in Madrid.', answers: ['They used to live in Madrid.'] },
        { prompt: 'In the past, he didn’t eat fish.', answers: ['He didn’t use to eat fish.'] },
        { prompt: 'Did you play an instrument as a child?', answers: ['Did you use to play an instrument?', 'Did you use to play an instrument as a child?'] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: 'I ___ go to school by bike.', options: ['used to', 'use to', 'was used to'], answer: 0 },
        { prompt: 'Did you ___ have a pet?', options: ['used to', 'use to', 'using to'], answer: 1 },
        { prompt: 'She ___ to like spinach.', options: ['didn’t use', 'didn’t used', 'not used'], answer: 0 },
        { prompt: 'I ___ go to the gym on Mondays. (habitude actuelle)', options: ['used to', 'usually'], answer: 1 },
        { prompt: 'This building ___ be a hospital.', options: ['used to', 'uses to', 'is used to'], answer: 0 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I use to live in Spain.', answers: ['I used to live in Spain.'] },
        { prompt: 'Did you used to smoke?', answers: ['Did you use to smoke?'] },
        { prompt: 'He used to playing tennis.', answers: ['He used to play tennis.'] },
        { prompt: 'I used to get up at seven every day now.', answers: ['I usually get up at seven every day now.', 'I get up at seven every day now.'] },
        { prompt: 'She didn’t used to work.', answers: ['She didn’t use to work.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais avec used to.', en: 'Translate into English with used to.' },
      items: [
        { prompt: 'J’habitais à Lyon (autrefois).', answers: ['I used to live in Lyon.'] },
        { prompt: 'Il y avait un parc ici.', answers: ['There used to be a park here.'] },
        { prompt: 'Elle ne mangeait pas de viande.', answers: ['She didn’t use to eat meat.'] },
        { prompt: 'Est-ce que tu jouais au foot ?', answers: ['Did you use to play football?', 'Did you use to play soccer?'] },
        { prompt: 'Nous allions à la plage tous les étés.', answers: ['We used to go to the beach every summer.'] },
      ],
    },
  ],
})
