import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 108,
  title: 'To, in, at',
  titleEn: 'To, in, at',
  summary: {
    fr: 'Mouvement (go to, come to) ou position (be in / at) : I went to Rome. I was in Rome.',
    en: 'go / come / travel to (movement) vs be in / at (position); arrive in / at.',
  },
  lesson: [
    {
      title: 'To pour le mouvement',
      titleEn: 'to for movement',
      fr: 'Après les verbes de mouvement (go, come, travel, fly, drive, walk, return…), on utilise to :\n• I went to Japan last year.\n• She’s coming to the party.\nMais : go home (pas de to).\nUne fois sur place, on utilise in ou at pour la position :\n• I went to London. I was in London for a week.',
      en: 'go / come / travel to + place (movement). be in / at (position). go home (no to).',
      examples: [{ en: 'We drove to the coast and stayed at a campsite.', fr: 'Nous avons roulé jusqu’à la côte et dormi dans un camping.' }],
    },
    {
      title: 'Arrive in / arrive at',
      titleEn: 'arrive in / arrive at',
      fr: 'Attention : avec arrive, on ne dit jamais « arrive to ».\n• arrive in + ville ou pays : We arrived in Paris at noon.\n• arrive at + autre lieu (bâtiment, gare, aéroport, fête) : We arrived at the hotel late.\n• arrive home (sans préposition) ; get to = arriver à : What time did you get to the station?',
      en: 'arrive in + town/country; arrive at + building/event. Never “arrive to”. arrive home.',
      table: [
        ['Mouvement', 'Position'],
        ['go to the bank', 'be at the bank'],
        ['fly to Spain', 'be in Spain'],
        ['come to my house', 'be at my house'],
        ['arrive in Tokyo', 'stay in Tokyo'],
      ],
      tableEn: [
        ['Movement', 'Position'],
        ['go to the bank', 'be at the bank'],
        ['fly to Spain', 'be in Spain'],
        ['come to my house', 'be at my house'],
        ['arrive in Tokyo', 'stay in Tokyo'],
      ],
      examples: [{ en: 'When did you arrive in Canada?', fr: 'Quand es-tu arrivé au Canada ?' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis to, in ou at.', en: 'Choose to, in or at.' },
      items: [
        { prompt: 'We’re going ___ Greece in July.', options: ['to', 'in', 'at'], answer: 0 },
        { prompt: 'She lives ___ Australia.', options: ['to', 'in', 'at'], answer: 1 },
        { prompt: 'What time did you arrive ___ the airport?', options: ['to', 'in', 'at'], answer: 2 },
        { prompt: 'They arrived ___ Rome on Monday.', options: ['to', 'in', 'at'], answer: 1 },
        { prompt: 'I walk ___ school every day.', options: ['to', 'in', 'at'], answer: 0 },
        { prompt: 'Were you ___ the meeting yesterday?', options: ['to', 'in', 'at'], answer: 2 },
        { prompt: 'Come ___ my house after school.', options: ['to', 'in', 'at'], answer: 0 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec to, in, at ou – (rien).', en: 'Complete with to, in, at or – (nothing).' },
      items: [
        { prompt: 'I’m tired. I’m going ___ home.', blanks: [['–', '-']] },
        { prompt: 'We arrived ___ the hotel at midnight.', blanks: [['at']] },
        { prompt: 'Have you ever been ___ India?', blanks: [['to']] },
        { prompt: 'He stayed ___ Lisbon for three days.', blanks: [['in']] },
        { prompt: 'When did you get ___ the office?', blanks: [['to']] },
        { prompt: 'She arrived ___ home very late.', blanks: [['–', '-']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'We arrived to London at six.', answers: ['We arrived in London at six.'] },
        { prompt: 'I went in Spain last summer.', answers: ['I went to Spain last summer.'] },
        { prompt: 'She is going to home.', answers: ['She is going home.'] },
        { prompt: 'They arrived in the station late.', answers: ['They arrived at the station late.'] },
        { prompt: 'I’ve never been in America.', answers: ['I’ve never been to America.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Je vais à Londres.', answers: ['I’m going to London.', 'I am going to London.', 'I go to London.'] },
        { prompt: 'Nous sommes arrivés à Paris.', answers: ['We arrived in Paris.', 'We have arrived in Paris.', 'We got to Paris.'] },
        { prompt: 'Elle est à la banque.', answers: ['She is at the bank.', 'She’s at the bank.'] },
        { prompt: 'Es-tu déjà allé en Chine ?', answers: ['Have you ever been to China?'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['We', 'flew', 'to', 'Madrid', 'on', 'Friday.'], fr: 'Nous sommes partis en avion à Madrid vendredi.' },
        { words: ['The', 'train', 'arrived', 'at', 'the', 'station.'], fr: 'Le train est arrivé à la gare.' },
        { words: ['I', 'was', 'in', 'Italy', 'last', 'week.'], fr: 'J’étais en Italie la semaine dernière.' },
      ],
    },
  ],
})
