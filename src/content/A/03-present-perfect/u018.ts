import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 18,
  title: 'How long have you… ?',
  titleEn: 'How long have you…?',
  summary: {
    fr: 'Dire depuis combien de temps une situation dure : I’ve lived here for ten years.',
    en: 'Present perfect for situations that started in the past and continue now.',
  },
  lesson: [
    {
      title: 'Une situation qui dure encore',
      titleEn: 'A situation that is still true',
      fr: 'Pour une situation qui a commencé dans le passé et qui continue maintenant, le français utilise le présent (« J’habite ici depuis dix ans »). L’anglais, lui, utilise le present perfect :\n• I’ve lived here for ten years. (et non « I live here for ten years »)\n• She’s been a teacher since 2015.',
      en: 'For something that started in the past and is still true now, use the present perfect, not the present simple.',
      examples: [
        { en: 'We’ve known each other since primary school.', fr: 'Nous nous connaissons depuis l’école primaire.' },
        { en: 'He’s had that car for twenty years.', fr: 'Il a cette voiture depuis vingt ans.' },
      ],
    },
    {
      title: 'How long… ?',
      titleEn: 'How long…?',
      fr: 'Pour demander la durée : How long have you + participe passé… ?\n• How long have you been married? → Depuis combien de temps es-tu marié ?\n• How long has she worked here? → Depuis combien de temps travaille-t-elle ici ?\nAvec les actions, on emploie souvent le present perfect continu : How long have you been waiting? I’ve been waiting for an hour.',
      en: 'How long have you + past participle? For actions, often: have been + -ing (I’ve been waiting for an hour).',
      table: [
        ['Français', 'Anglais'],
        ['Je suis ici depuis une heure.', 'I’ve been here for an hour.'],
        ['Il pleut depuis ce matin.', 'It’s been raining since this morning.'],
        ['Depuis combien de temps le connais-tu ?', 'How long have you known him?'],
      ],
      tableEn: [
        ['French', 'English'],
        ['Je suis ici depuis une heure.', 'I’ve been here for an hour.'],
        ['Il pleut depuis ce matin.', 'It’s been raining since this morning.'],
        ['Depuis combien de temps le connais-tu ?', 'How long have you known him?'],
      ],
      examples: [{ en: 'How long have you been learning English? — For about two years.', fr: 'Depuis combien de temps apprends-tu l’anglais ? — Depuis environ deux ans.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: 'I ___ here since Monday.', options: ['am', 'have been', 'was'], answer: 1 },
        { prompt: 'How long ___ you known Lisa?', options: ['do', 'are', 'have'], answer: 2 },
        { prompt: 'They ___ married for five years.', options: ['are', 'have been', 'were'], answer: 1, explain: 'Ils sont toujours mariés → present perfect.', explainEn: 'They are still married → present perfect.' },
        { prompt: 'She ___ in this company since 2019.', options: ['works', 'has worked', 'is working'], answer: 1 },
        { prompt: 'It ___ raining all day.', options: ['is', 'has been', 'was been'], answer: 1 },
        { prompt: 'How long ___ waiting?', options: ['have you been', 'are you', 'do you'], answer: 0 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Mets le verbe au present perfect.', en: 'Put the verb in the present perfect.' },
      items: [
        { prompt: 'I ___ (know) him for years.', blanks: [['’ve known', 'have known']] },
        { prompt: 'She ___ (have) a cold since Friday.', blanks: [['’s had', 'has had']] },
        { prompt: 'We ___ (be) friends for a long time.', blanks: [['’ve been', 'have been']] },
        { prompt: 'How long ___ they ___ (live) in Berlin?', blanks: [['have'], ['lived']] },
        { prompt: 'He ___ (not / see) his parents for months.', blanks: [['hasn’t seen', 'has not seen']] },
        { prompt: 'How long ___ your brother ___ (be) a pilot?', blanks: [['has'], ['been']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur (piège du français !).', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I live here for ten years.', answers: ['I have lived here for ten years.', 'I have been living here for ten years.'] },
        { prompt: 'How long are you married?', answers: ['How long have you been married?'] },
        { prompt: 'She is ill since Monday.', answers: ['She has been ill since Monday.'] },
        { prompt: 'I know Tom since 2010.', answers: ['I have known Tom since 2010.'] },
        { prompt: 'How long do you wait?', answers: ['How long have you been waiting?', 'How long have you waited?'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['How', 'long', 'have', 'you', 'lived', 'here?'], fr: 'Depuis combien de temps habites-tu ici ?' },
        { words: ['I’ve', 'had', 'this', 'watch', 'for', 'years.'], fr: 'J’ai cette montre depuis des années.' },
        { words: ['She', 'has', 'been', 'here', 'since', 'noon.'], fr: 'Elle est ici depuis midi.' },
        { words: ['We', 'have', 'been', 'waiting', 'for', 'ages.'], fr: 'Nous attendons depuis une éternité.' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'J’habite ici depuis cinq ans.', answers: ['I have lived here for five years.', 'I have been living here for five years.'] },
        { prompt: 'Depuis combien de temps es-tu ici ?', answers: ['How long have you been here?'] },
        { prompt: 'Il est malade depuis lundi.', answers: ['He has been ill since Monday.', 'He has been sick since Monday.'] },
        { prompt: 'Nous nous connaissons depuis longtemps.', answers: ['We have known each other for a long time.'] },
        { prompt: 'Elle attend depuis une heure.', answers: ['She has been waiting for an hour.', 'She has waited for an hour.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque question à sa réponse.', en: 'Match each question with its answer.' },
      pairs: [
        ['How long have you had your dog?', 'Since he was a puppy.'],
        ['How long has she been a doctor?', 'For about ten years.'],
        ['How long have you been waiting?', 'Only five minutes.'],
        ['How long have they known each other?', 'Since university.'],
        ['How long has it been raining?', 'All morning.'],
      ],
    },
  ],
})
