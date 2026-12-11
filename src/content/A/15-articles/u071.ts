import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 71,
  title: 'Go to work, go home… (sans article)',
  titleEn: 'Go to work, go home… (no article)',
  summary: {
    fr: 'Les expressions sans article : go to school, be at work, go to bed, be in hospital, go home.',
    en: 'Expressions with no article: go to school, at work, in bed, go home.',
  },
  lesson: [
    {
      title: 'Les lieux de la vie quotidienne',
      titleEn: 'Everyday places',
      fr: 'Avec certains lieux, quand on parle de leur fonction habituelle, on n’utilise pas d’article :\n• school, university, college : go to school, be at school\n• work : go to work, be at work, start / finish work\n• bed : go to bed, be in bed\n• hospital, prison : be in hospital\n• church : go to church\n• home : go home, be at home, come home (jamais « to home »)',
      en: 'No article: go to school / work / bed / church, be in hospital, go home (no to).',
      table: [
        ['Aller', 'Être'],
        ['go to work', 'be at work'],
        ['go to school', 'be at school'],
        ['go to bed', 'be in bed'],
        ['go home', 'be at home'],
        ['go to hospital', 'be in hospital'],
      ],
      tableEn: [
        ['Go', 'Be'],
        ['go to work', 'be at work'],
        ['go to school', 'be at school'],
        ['go to bed', 'be in bed'],
        ['go home', 'be at home'],
        ['go to hospital', 'be in hospital'],
      ],
      examples: [{ en: 'Tom is in bed with flu, so he isn’t at work today.', fr: 'Tom est au lit avec la grippe, donc il n’est pas au travail aujourd’hui.' }],
    },
    {
      title: 'Les moyens de transport',
      titleEn: 'Transport',
      fr: 'Avec by + transport, pas d’article non plus : by car, by bus, by train, by plane, by bike. Mais on dit on foot (à pied).\nComparer : I go to work by bus. / I took the bus.',
      en: 'by car / bus / train / plane / bike (no article), but on foot.',
      examples: [{ en: 'We went to Edinburgh by train.', fr: 'Nous sommes allés à Édimbourg en train.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne expression.', en: 'Choose the correct expression.' },
      items: [
        { prompt: 'It’s late. I’m going ___.', options: ['to home', 'home', 'to the home'], answer: 1 },
        { prompt: 'My little brother is ___.', options: ['at school', 'at the school', 'in school the'], answer: 0 },
        { prompt: 'She goes to work ___.', options: ['by the car', 'by car', 'with car'], answer: 1 },
        { prompt: 'I usually go ___ at eleven.', options: ['to bed', 'to the bed', 'in bed'], answer: 0 },
        { prompt: 'My grandfather is ___ after his operation.', options: ['in hospital', 'at the hospital in'], answer: 0 },
        { prompt: 'Do you walk? — Yes, I go ___.', options: ['by foot', 'on foot', 'with feet'], answer: 1 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec la préposition qui convient (to, at, in, by) ou – s’il ne faut rien.', en: 'Complete with to, at, in, by, or – for nothing.' },
      items: [
        { prompt: 'What time do you finish ___ work?', blanks: [['–', '-']] },
        { prompt: 'Are you ___ home this evening?', blanks: [['at']] },
        { prompt: 'She’s still ___ bed. She’s tired.', blanks: [['in']] },
        { prompt: 'Let’s go ___ home now.', blanks: [['–', '-']] },
        { prompt: 'They travelled ___ plane.', blanks: [['by']] },
        { prompt: 'My sister goes ___ university in Leeds.', blanks: [['to']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I go to the work by the bus.', answers: ['I go to work by bus.'] },
        { prompt: 'She went to home early.', answers: ['She went home early.'] },
        { prompt: 'The children are at the school.', answers: ['The children are at school.'] },
        { prompt: 'He’s in the bed.', answers: ['He’s in bed.'] },
        { prompt: 'We came by foot.', answers: ['We came on foot.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['I', 'go', 'to', 'work', 'by', 'bike.'], fr: 'Je vais au travail à vélo.' },
        { words: ['She', 'stayed', 'at', 'home', 'yesterday.'], fr: 'Elle est restée à la maison hier.' },
        { words: ['What', 'time', 'did', 'you', 'go', 'to', 'bed?'], fr: 'À quelle heure t’es-tu couché ?' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Je rentre à la maison.', answers: ['I’m going home.', 'I am going home.', 'I go home.'] },
        { prompt: 'Il est au travail.', answers: ['He is at work.', 'He’s at work.'] },
        { prompt: 'Nous sommes venus en voiture.', answers: ['We came by car.'] },
        { prompt: 'Elle est à l’hôpital.', answers: ['She is in hospital.', 'She’s in hospital.', 'She is in the hospital.'] },
        { prompt: 'Les enfants vont à l’école à pied.', answers: ['The children go to school on foot.', 'The children walk to school.'] },
      ],
    },
  ],
})
