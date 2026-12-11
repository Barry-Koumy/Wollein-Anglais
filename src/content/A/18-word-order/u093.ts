import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 93,
  title: 'Verbe + complément',
  titleEn: 'Verb + object',
  summary: {
    fr: 'L’ordre de base : sujet + verbe + complément + lieu + temps. Rien entre le verbe et son complément.',
    en: 'Subject + verb + object + place + time. Nothing between the verb and its object.',
  },
  lesson: [
    {
      title: 'Verbe et complément restent ensemble',
      titleEn: 'Verb and object stay together',
      fr: 'En anglais, on ne sépare pas le verbe de son complément d’objet direct. Un adverbe ne vient pas entre les deux.\n• I like music very much. (et non « I like very much music »)\n• She speaks English well. (et non « She speaks well English »)\n• We ate quickly our lunch. ✗ → We ate our lunch quickly. ✓',
      en: 'Don’t put anything between a verb and its object: I like music very much (not “I like very much music”).',
      examples: [{ en: 'Tom plays the guitar very well.', fr: 'Tom joue très bien de la guitare.' }],
    },
    {
      title: 'Lieu puis temps',
      titleEn: 'Place before time',
      fr: 'Quand une phrase contient un lieu et un moment, on met d’abord le lieu, puis le temps :\n• I go to work every day.\n• We arrived at the hotel late last night.\nLe moment peut aussi aller en début de phrase : Last summer we went to Greece.\nOrdre complet : sujet + verbe + complément + lieu + temps.',
      en: 'Place (where) comes before time (when): She went to Paris last week.',
      table: [
        ['Sujet', 'Verbe', 'Complément', 'Lieu', 'Temps'],
        ['I', 'met', 'my friends', 'at the café', 'yesterday.'],
        ['She', 'bought', 'a dress', 'in town', 'on Saturday.'],
        ['We', 'had', 'dinner', 'at home', 'last night.'],
      ],
      tableEn: [
        ['Subject', 'Verb', 'Object', 'Place', 'Time'],
        ['I', 'met', 'my friends', 'at the café', 'yesterday.'],
        ['She', 'bought', 'a dress', 'in town', 'on Saturday.'],
        ['We', 'had', 'dinner', 'at home', 'last night.'],
      ],
      examples: [{ en: 'I studied English at school for six years.', fr: 'J’ai étudié l’anglais à l’école pendant six ans.' }],
    },
  ],
  exercises: [
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['I', 'like', 'this', 'song', 'very', 'much.'], fr: 'J’aime beaucoup cette chanson.' },
        { words: ['She', 'speaks', 'Japanese', 'well.'], fr: 'Elle parle bien japonais.' },
        { words: ['We', 'went', 'to', 'the', 'beach', 'yesterday.'], fr: 'Nous sommes allés à la plage hier.' },
        { words: ['He', 'reads', 'the', 'newspaper', 'every', 'morning.'], fr: 'Il lit le journal tous les matins.' },
        { words: ['They', 'arrived', 'at', 'the', 'station', 'early.'], fr: 'Ils sont arrivés tôt à la gare.' },
        { words: ['I', 'met', 'Anna', 'in', 'town', 'on', 'Friday.'], fr: 'J’ai rencontré Anna en ville vendredi.' },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la phrase correcte.', en: 'Choose the correct sentence.' },
      items: [
        { prompt: '—', options: ['I love very much chocolate.', 'I love chocolate very much.'], answer: 1 },
        { prompt: '—', options: ['She plays well tennis.', 'She plays tennis well.'], answer: 1 },
        { prompt: '—', options: ['We went last week to London.', 'We went to London last week.'], answer: 1 },
        { prompt: '—', options: ['He opened slowly the door.', 'He opened the door slowly.'], answer: 1 },
        { prompt: '—', options: ['I’ll see you at the cinema tonight.', 'I’ll see you tonight at the cinema at.'], answer: 0 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’ordre des mots.', en: 'Correct the word order.' },
      items: [
        { prompt: 'I drink every day coffee.', answers: ['I drink coffee every day.'] },
        { prompt: 'He speaks very well French.', answers: ['He speaks French very well.'] },
        { prompt: 'We watched on TV the match.', answers: ['We watched the match on TV.'] },
        { prompt: 'She finished quickly her homework.', answers: ['She finished her homework quickly.'] },
        { prompt: 'I go every morning to the gym.', answers: ['I go to the gym every morning.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'J’aime beaucoup le football.', answers: ['I like football very much.', 'I like football a lot.', 'I really like football.', 'I love football.'] },
        { prompt: 'Elle parle bien anglais.', answers: ['She speaks English well.', 'She speaks good English.'] },
        { prompt: 'Nous sommes allés au cinéma samedi.', answers: ['We went to the cinema on Saturday.'] },
        { prompt: 'Il a lu le livre rapidement.', answers: ['He read the book quickly.'] },
        { prompt: 'J’ai vu Paul au parc ce matin.', answers: ['I saw Paul in the park this morning.'] },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Ajoute les mots entre parenthèses à la bonne place.', en: 'Add the words in brackets in the right place.' },
      items: [
        { prompt: 'I enjoyed the party. (very much)', answers: ['I enjoyed the party very much.'] },
        { prompt: 'She plays the piano. (beautifully)', answers: ['She plays the piano beautifully.'] },
        { prompt: 'We had lunch. (in a café / yesterday)', answers: ['We had lunch in a café yesterday.'] },
        { prompt: 'They are going. (to Spain / next month)', answers: ['They are going to Spain next month.'] },
      ],
    },
  ],
})
