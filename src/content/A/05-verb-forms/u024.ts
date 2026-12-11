import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 24,
  title: 'Verbes réguliers et irréguliers',
  titleEn: 'Regular and irregular verbs',
  summary: {
    fr: 'Les trois formes des verbes (base, prétérit, participe passé) et quand utiliser chacune.',
    en: 'The three verb forms (base, past simple, past participle) and when to use each.',
  },
  lesson: [
    {
      title: 'Les trois formes',
      titleEn: 'The three forms',
      fr: 'Chaque verbe a trois formes principales :\n1. la base : go, work\n2. le prétérit : went, worked\n3. le participe passé : gone, worked\nPour les verbes réguliers, le prétérit et le participe sont identiques (-ed). Pour les irréguliers, il faut les apprendre (page Verbes).',
      en: 'Base / past simple / past participle. Regular: work–worked–worked. Irregular: go–went–gone.',
      table: [
        ['Base', 'Prétérit', 'Participe passé'],
        ['work', 'worked', 'worked'],
        ['buy', 'bought', 'bought'],
        ['see', 'saw', 'seen'],
        ['write', 'wrote', 'written'],
        ['put', 'put', 'put'],
      ],
      tableEn: [
        ['Base', 'Past simple', 'Past participle'],
        ['work', 'worked', 'worked'],
        ['buy', 'bought', 'bought'],
        ['see', 'saw', 'seen'],
        ['write', 'wrote', 'written'],
        ['put', 'put', 'put'],
      ],
      examples: [{ en: 'I saw her yesterday. / I have seen her twice.', fr: 'Je l’ai vue hier. / Je l’ai vue deux fois.' }],
    },
    {
      title: 'Quelle forme utiliser ?',
      titleEn: 'Which form to use?',
      fr: '• Prétérit : seulement dans les phrases affirmatives au passé simple (She wrote a book).\n• Participe passé : après have (present perfect) et après be (passif) → She has written. It was written.\n• Base : après do / does / did, après les modaux (can, must, will…) et après to.',
      en: 'Past simple: positive past sentences. Past participle: after have and be (passive). Base: after do/did, modals and to.',
      examples: [
        { en: 'Did you write it? — Yes, I wrote it. It was written last week.', fr: 'C’est toi qui l’as écrit ? — Oui. Il a été écrit la semaine dernière.' },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Écris le prétérit.', en: 'Write the past simple.' },
      items: [
        { prompt: 'bring → ___', blanks: [['brought']] },
        { prompt: 'think → ___', blanks: [['thought']] },
        { prompt: 'sleep → ___', blanks: [['slept']] },
        { prompt: 'begin → ___', blanks: [['began']] },
        { prompt: 'try → ___', blanks: [['tried']] },
        { prompt: 'fall → ___', blanks: [['fell']] },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Écris le participe passé.', en: 'Write the past participle.' },
      items: [
        { prompt: 'speak → ___', blanks: [['spoken']] },
        { prompt: 'break → ___', blanks: [['broken']] },
        { prompt: 'drive → ___', blanks: [['driven']] },
        { prompt: 'forget → ___', blanks: [['forgotten']] },
        { prompt: 'swim → ___', blanks: [['swum']] },
        { prompt: 'choose → ___', blanks: [['chosen']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme du verbe.', en: 'Choose the correct verb form.' },
      items: [
        { prompt: 'I have never ___ a horse.', options: ['rode', 'ridden', 'ride'], answer: 1 },
        { prompt: 'Did you ___ the news?', options: ['hear', 'heard', 'hearing'], answer: 0 },
        { prompt: 'The window was ___ by the wind.', options: ['broke', 'broken', 'break'], answer: 1 },
        { prompt: 'She ___ a great speech yesterday.', options: ['gave', 'given', 'give'], answer: 0 },
        { prompt: 'You must ___ the answer.', options: ['knew', 'known', 'know'], answer: 2 },
        { prompt: 'They have ___ all the cake.', options: ['ate', 'eaten', 'eat'], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I have spoke to him.', answers: ['I have spoken to him.'] },
        { prompt: 'She drived to work.', answers: ['She drove to work.'] },
        { prompt: 'Did you saw it?', answers: ['Did you see it?'] },
        { prompt: 'The book was wrote in 1990.', answers: ['The book was written in 1990.'] },
        { prompt: 'We have went there before.', answers: ['We have been there before.', 'We have gone there before.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'J’ai oublié son nom.', answers: ['I have forgotten his name.', 'I have forgotten her name.', 'I forgot his name.', 'I forgot her name.'] },
        { prompt: 'Elle a conduit toute la nuit.', answers: ['She drove all night.', 'She has driven all night.'] },
        { prompt: 'Le vase a été cassé.', answers: ['The vase was broken.', 'The vase has been broken.'] },
        { prompt: 'Nous avons choisi une couleur.', answers: ['We have chosen a colour.', 'We chose a colour.', 'We have chosen a color.', 'We chose a color.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque verbe à son participe passé.', en: 'Match each verb with its past participle.' },
      pairs: [
        ['wear', 'worn'],
        ['steal', 'stolen'],
        ['sing', 'sung'],
        ['teach', 'taught'],
        ['grow', 'grown'],
        ['fly', 'flown'],
      ],
    },
  ],
})
