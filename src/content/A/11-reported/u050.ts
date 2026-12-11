import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 50,
  title: 'She said that… / He told me that…',
  titleEn: 'She said that… / He told me that…',
  summary: {
    fr: 'Rapporter les paroles de quelqu’un : « I’m tired » → She said (that) she was tired.',
    en: 'Reported speech with say and tell, and the backshift of tenses.',
  },
  lesson: [
    {
      title: 'Le temps recule d’un cran',
      titleEn: 'Tenses move back',
      fr: 'Quand on rapporte au passé ce que quelqu’un a dit, le verbe « recule » souvent dans le passé :\n• am / is → was ; are → were\n• present simple → past simple (I like → she liked)\n• will → would ; can → could\n• present perfect / past simple → past perfect (had + participe)\nLes pronoms changent aussi : « I’m busy » → He said he was busy.',
      en: 'In reported speech, tenses usually move back: is → was, like → liked, will → would, can → could.',
      table: [
        ['Paroles', 'Discours rapporté'],
        ['“I’m hungry.”', 'She said she was hungry.'],
        ['“I live in Leeds.”', 'He said he lived in Leeds.'],
        ['“I’ll call you.”', 'She said she would call me.'],
        ['“I can’t swim.”', 'He said he couldn’t swim.'],
        ['“I’ve lost my bag.”', 'She said she had lost her bag.'],
      ],
      tableEn: [
        ['Direct speech', 'Reported speech'],
        ['“I’m hungry.”', 'She said she was hungry.'],
        ['“I live in Leeds.”', 'He said he lived in Leeds.'],
        ['“I’ll call you.”', 'She said she would call me.'],
        ['“I can’t swim.”', 'He said he couldn’t swim.'],
        ['“I’ve lost my bag.”', 'She said she had lost her bag.'],
      ],
      examples: [{ en: 'Jo said (that) she didn’t feel well.', fr: 'Jo a dit qu’elle ne se sentait pas bien.' }],
    },
    {
      title: 'Say ou tell ?',
      titleEn: 'Say or tell?',
      fr: 'say + (that) + phrase : He said that he was tired.\ntell + personne + (that) + phrase : He told me that he was tired.\nOn ne dit pas « He said me » ni « He told that ».\nThat est facultatif.',
      en: 'say (that)…; tell + person (that)… Not “said me” or “told that”.',
      examples: [
        { en: 'She told her boss she was leaving.', fr: 'Elle a dit à son patron qu’elle partait.' },
        { en: 'They said they would be late.', fr: 'Ils ont dit qu’ils seraient en retard.' },
      ],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis said ou told.', en: 'Choose said or told.' },
      items: [
        { prompt: 'She ___ me she was busy.', options: ['said', 'told'], answer: 1 },
        { prompt: 'He ___ that the film was boring.', options: ['said', 'told'], answer: 0 },
        { prompt: 'They ___ us they were tired.', options: ['said', 'told'], answer: 1 },
        { prompt: 'What did you ___ to him?', options: ['say', 'tell'], answer: 0 },
        { prompt: 'Can you ___ me the time?', options: ['say', 'tell'], answer: 1 },
        { prompt: 'Anna ___ she would come later.', options: ['said', 'told'], answer: 0 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Rapporte les paroles. Complète le verbe.', en: 'Report the words. Complete the verb.' },
      items: [
        { prompt: '“I’m cold.” → She said she ___ cold.', blanks: [['was']] },
        { prompt: '“We live in Paris.” → They said they ___ in Paris.', blanks: [['lived']] },
        { prompt: '“I’ll help you.” → He said he ___ help me.', blanks: [['would']] },
        { prompt: '“I can’t come.” → She said she ___ come.', blanks: [['couldn’t', 'could not']] },
        { prompt: '“I don’t like fish.” → He said he ___ like fish.', blanks: [['didn’t', 'did not']] },
        { prompt: '“We’re leaving.” → They said they ___ leaving.', blanks: [['were']] },
        { prompt: '“I’ve finished.” → She said she ___ finished.', blanks: [['had']] },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Rapporte les paroles avec He said (that)…', en: 'Report the words with He said (that)…' },
      items: [
        { prompt: '“I’m tired.”', answers: ['He said he was tired.', 'He said that he was tired.'] },
        { prompt: '“I work in a bank.”', answers: ['He said he worked in a bank.', 'He said that he worked in a bank.'] },
        { prompt: '“I will be late.”', answers: ['He said he would be late.', 'He said that he would be late.'] },
        { prompt: '“I can drive.”', answers: ['He said he could drive.', 'He said that he could drive.'] },
        { prompt: '“I don’t know.”', answers: ['He said he didn’t know.', 'He said that he didn’t know.'] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'She said me she was ill.', answers: ['She told me she was ill.', 'She said she was ill.', 'She told me that she was ill.'] },
        { prompt: 'He told that he was hungry.', answers: ['He said that he was hungry.', 'He told me that he was hungry.', 'He said he was hungry.'] },
        { prompt: 'They said they will come.', answers: ['They said they would come.'] },
        { prompt: 'She said she can swim.', answers: ['She said she could swim.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Il a dit qu’il était fatigué.', answers: ['He said he was tired.', 'He said that he was tired.'] },
        { prompt: 'Elle m’a dit qu’elle partait.', answers: ['She told me she was leaving.', 'She told me that she was leaving.'] },
        { prompt: 'Ils ont dit qu’ils viendraient.', answers: ['They said they would come.', 'They said that they would come.'] },
        { prompt: 'Tu m’as dit que tu aimais le jazz.', answers: ['You told me you liked jazz.', 'You told me that you liked jazz.'] },
      ],
    },
  ],
})
