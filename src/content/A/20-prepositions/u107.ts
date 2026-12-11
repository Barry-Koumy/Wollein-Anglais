import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 107,
  title: 'Lieu : in, at, on (2)',
  titleEn: 'Place: in, at, on (2)',
  summary: {
    fr: 'Les lieux de la vie : in bed / at home / at work / on a train / in a car / at a party…',
    en: 'Everyday places: in bed, at home, at work, at a party, on a bus, in a car.',
  },
  lesson: [
    {
      title: 'At pour les lieux d’activité',
      titleEn: 'at for places of activity',
      fr: 'On utilise at pour un lieu où l’on fait une activité, un événement :\nat home, at work, at school, at university, at the station, at the airport, at a party, at a concert, at a conference, at the doctor’s, at Anna’s (chez Anna)\nin s’utilise pour une ville ou un pays : in London, in Japan.',
      en: 'at home / work / school / the airport / a party / a concert; in + town or country.',
      examples: [{ en: 'I was at a wedding in Scotland last weekend.', fr: 'J’étais à un mariage en Écosse le week-end dernier.' }],
    },
    {
      title: 'In ou on pour les transports',
      titleEn: 'in or on for transport',
      fr: '• in + petit véhicule (voiture, taxi) : in a car, in a taxi\n• on + transport public ou véhicule où l’on peut se tenir debout : on a bus, on a train, on a plane, on a ship, on a bike\n• Quelques autres : in bed, in hospital, in prison, in the street (mais on the road)',
      en: 'in a car / taxi; on a bus / train / plane / bike. in bed, in hospital.',
      table: [
        ['in', 'at', 'on'],
        ['in a taxi', 'at the airport', 'on a plane'],
        ['in bed', 'at home', 'on the bus'],
        ['in Paris', 'at a party', 'on a bike'],
        ['in hospital', 'at work', 'on the train'],
      ],
      tableEn: [
        ['in', 'at', 'on'],
        ['in a taxi', 'at the airport', 'on a plane'],
        ['in bed', 'at home', 'on the bus'],
        ['in Paris', 'at a party', 'on a bike'],
        ['in hospital', 'at work', 'on the train'],
      ],
      examples: [{ en: 'I read a lot on the train, but I can’t read in a car.', fr: 'Je lis beaucoup dans le train, mais je ne peux pas lire en voiture.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis in, at ou on.', en: 'Choose in, at or on.' },
      items: [
        { prompt: 'I met my wife ___ a party.', options: ['in', 'at', 'on'], answer: 1 },
        { prompt: 'We were ___ the train for six hours.', options: ['in', 'at', 'on'], answer: 2 },
        { prompt: 'She lives ___ Berlin.', options: ['in', 'at', 'on'], answer: 0 },
        { prompt: 'He came home ___ a taxi.', options: ['in', 'at', 'on'], answer: 0 },
        { prompt: 'I’ll meet you ___ the station.', options: ['in', 'at', 'on'], answer: 1 },
        { prompt: 'There were no free seats ___ the bus.', options: ['in', 'at', 'on'], answer: 2 },
        { prompt: 'Are you still ___ bed?', options: ['in', 'at', 'on'], answer: 0 },
        { prompt: 'My sister is ___ university in York.', options: ['in', 'at', 'on'], answer: 1 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec in, at ou on.', en: 'Complete with in, at or on.' },
      items: [
        { prompt: 'Is your father ___ home?', blanks: [['at']] },
        { prompt: 'I left my umbrella ___ the plane.', blanks: [['on']] },
        { prompt: 'They live ___ a small village.', blanks: [['in']] },
        { prompt: 'We had dinner ___ Tom’s.', blanks: [['at']] },
        { prompt: 'She goes to school ___ her bike.', blanks: [['on']] },
        { prompt: 'My grandmother is ___ hospital.', blanks: [['in']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I was in the bus.', answers: ['I was on the bus.'] },
        { prompt: 'She lives at Madrid.', answers: ['She lives in Madrid.'] },
        { prompt: 'We were on a concert.', answers: ['We were at a concert.'] },
        { prompt: 'They came on a taxi.', answers: ['They came in a taxi.', 'They came by taxi.'] },
        { prompt: 'He is in work now.', answers: ['He is at work now.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe pour former des expressions.', en: 'Match to make expressions.' },
      pairs: [
        ['in', 'a taxi'],
        ['on', 'a ship'],
        ['at', 'the dentist’s'],
        ['in', 'prison'],
        ['at', 'a wedding'],
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Je suis à la maison.', answers: ['I am at home.', 'I’m at home.', 'I’m home.'] },
        { prompt: 'dans le train', answers: ['on the train'] },
        { prompt: 'Elle est au travail.', answers: ['She is at work.', 'She’s at work.'] },
        { prompt: 'Ils habitent au Canada.', answers: ['They live in Canada.'] },
        { prompt: 'à l’aéroport', answers: ['at the airport'] },
      ],
    },
  ],
})
