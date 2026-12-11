import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 21,
  title: 'Passif : is done / was done',
  titleEn: 'Passive: is done / was done',
  summary: {
    fr: 'Mettre l’accent sur ce qui subit l’action : English is spoken here. The house was built in 1900.',
    en: 'The passive in the present and past simple.',
  },
  lesson: [
    {
      title: 'Former le passif',
      titleEn: 'Forming the passive',
      fr: 'Le passif se forme avec be + participe passé. Le temps est porté par be :\n• présent : am / is / are + participe → Cheese is made from milk.\n• prétérit : was / were + participe → The bridge was built in 1890.',
      en: 'be + past participle. Present: is/are made. Past: was/were built.',
      table: [
        ['Actif', 'Passif'],
        ['They clean the room every day.', 'The room is cleaned every day.'],
        ['Someone stole my bike.', 'My bike was stolen.'],
        ['People speak English here.', 'English is spoken here.'],
      ],
      tableEn: [
        ['Active', 'Passive'],
        ['They clean the room every day.', 'The room is cleaned every day.'],
        ['Someone stole my bike.', 'My bike was stolen.'],
        ['People speak English here.', 'English is spoken here.'],
      ],
      examples: [
        { en: 'These phones are made in Korea.', fr: 'Ces téléphones sont fabriqués en Corée.' },
        { en: 'The windows were broken during the storm.', fr: 'Les fenêtres ont été cassées pendant la tempête.' },
      ],
    },
    {
      title: 'Pourquoi utiliser le passif ?',
      titleEn: 'Why use the passive?',
      fr: 'On utilise le passif quand on ne sait pas qui fait l’action, quand ce n’est pas important, ou quand c’est évident. Le français utilise souvent « on » dans ces cas : « On parle anglais ici » = English is spoken here.\nPour dire qui a fait l’action, on ajoute by : The film was directed by a young woman.',
      en: 'Use it when the doer is unknown, unimportant or obvious. Add by + person to say who did it.',
      examples: [{ en: 'The Mona Lisa was painted by Leonardo da Vinci.', fr: 'La Joconde a été peinte par Léonard de Vinci.' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Mets le verbe au passif présent (is / are + participe).', en: 'Put the verb in the present passive.' },
      items: [
        { prompt: 'Rice ___ (grow) in many Asian countries.', blanks: [['is grown']] },
        { prompt: 'These cars ___ (make) in Germany.', blanks: [['are made']] },
        { prompt: 'The post ___ (deliver) every morning.', blanks: [['is delivered']] },
        { prompt: 'Spanish ___ (speak) in Mexico.', blanks: [['is spoken']] },
        { prompt: 'The rooms ___ (clean) every day.', blanks: [['are cleaned']] },
        { prompt: 'Breakfast ___ (serve) from 7 to 10.', blanks: [['is served']] },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Mets le verbe au passif prétérit (was / were + participe).', en: 'Put the verb in the past passive.' },
      items: [
        { prompt: 'This church ___ (build) in the 12th century.', blanks: [['was built']] },
        { prompt: 'My car ___ (steal) last night.', blanks: [['was stolen']] },
        { prompt: 'The letters ___ (send) yesterday.', blanks: [['were sent']] },
        { prompt: 'Penicillin ___ (discover) in 1928.', blanks: [['was discovered']] },
        { prompt: 'We ___ (invite) to the wedding.', blanks: [['were invited']] },
        { prompt: 'The match ___ (cancel) because of the rain.', blanks: [['was cancelled', 'was canceled']] },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Mets la phrase au passif (sans by).', en: 'Make the sentence passive (without by).' },
      items: [
        { prompt: 'They open the gates at 9 am.', answers: ['The gates are opened at 9 am.', 'The gates are opened at 9.', 'The gates are opened at 9 a.m.'] },
        { prompt: 'Someone found my keys.', answers: ['My keys were found.'] },
        { prompt: 'They sell stamps here.', answers: ['Stamps are sold here.'] },
        { prompt: 'Somebody repaired the roof.', answers: ['The roof was repaired.'] },
        { prompt: 'People use this road a lot.', answers: ['This road is used a lot.'] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Actif ou passif ? Choisis la bonne forme.', en: 'Active or passive? Choose the correct form.' },
      items: [
        { prompt: 'The thief ___ by the police.', options: ['caught', 'was caught'], answer: 1 },
        { prompt: 'My grandmother ___ this jumper.', options: ['made', 'was made'], answer: 0 },
        { prompt: 'Coffee ___ in Brazil.', options: ['grows', 'is grown'], answer: 1 },
        { prompt: 'Where ___ these photos taken?', options: ['did', 'were'], answer: 1 },
        { prompt: 'The museum ___ every year by millions of people.', options: ['visits', 'is visited'], answer: 1 },
        { prompt: 'Who ___ the telephone?', options: ['invented', 'was invented'], answer: 0 },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais avec le passif.', en: 'Translate into English using the passive.' },
      items: [
        { prompt: 'On parle français ici.', answers: ['French is spoken here.'] },
        { prompt: 'Mon vélo a été volé.', answers: ['My bike was stolen.', 'My bicycle was stolen.'] },
        { prompt: 'Cette maison a été construite en 1950.', answers: ['This house was built in 1950.'] },
        { prompt: 'Le magasin est fermé le dimanche.', answers: ['The shop is closed on Sundays.', 'The shop is closed on Sunday.', 'The store is closed on Sundays.'] },
        { prompt: 'Nous avons été invités.', answers: ['We were invited.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe pour former des phrases vraies.', en: 'Match to make true sentences.' },
      pairs: [
        ['Paper is made', 'from wood.'],
        ['The first iPhone was released', 'in 2007.'],
        ['Champagne is produced', 'in France.'],
        ['The Harry Potter books were written', 'by J. K. Rowling.'],
        ['Football is played', 'all over the world.'],
      ],
    },
  ],
})
