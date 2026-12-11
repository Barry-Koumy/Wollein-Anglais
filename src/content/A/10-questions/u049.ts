import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 49,
  title: 'Questions indirectes : Do you know where… ?',
  titleEn: 'Indirect questions: Do you know where…?',
  summary: {
    fr: 'Poser une question plus poliment ou l’intégrer dans une phrase : Do you know where the station is?',
    en: 'Indirect questions keep normal word order: Do you know where the station is?',
  },
  lesson: [
    {
      title: 'Ordre normal après le mot interrogatif',
      titleEn: 'Normal word order after the question word',
      fr: 'Après Do you know…?, Can you tell me…?, I don’t know…, I wonder…, la deuxième partie garde l’ordre d’une phrase affirmative : sujet + verbe. On n’utilise pas do / does / did.\n• Where is the station? → Do you know where the station is?\n• What time does it start? → Can you tell me what time it starts?',
      en: 'After Do you know / Can you tell me / I don’t know: subject + verb, no do/does/did.',
      table: [
        ['Question directe', 'Question indirecte'],
        ['Where is she?', 'Do you know where she is?'],
        ['What does it mean?', 'I don’t know what it means.'],
        ['When did they leave?', 'Can you tell me when they left?'],
      ],
      tableEn: [
        ['Direct question', 'Indirect question'],
        ['Where is she?', 'Do you know where she is?'],
        ['What does it mean?', 'I don’t know what it means.'],
        ['When did they leave?', 'Can you tell me when they left?'],
      ],
      examples: [{ en: 'Excuse me, could you tell me how much this costs?', fr: 'Excusez-moi, pourriez-vous me dire combien ça coûte ?' }],
    },
    {
      title: 'Questions oui / non : if',
      titleEn: 'Yes/no questions: if',
      fr: 'Pour une question fermée (réponse oui / non), on ajoute if (ou whether).\n• Is he at home? → Do you know if he’s at home?\n• Did she call? → I wonder if she called.',
      en: 'For yes/no questions, add if: Do you know if he’s at home?',
      examples: [{ en: 'I don’t know if the shop is open on Sundays.', fr: 'Je ne sais pas si le magasin est ouvert le dimanche.' }],
    },
  ],
  exercises: [
    {
      type: 'transform',
      instruction: { fr: 'Commence par Do you know… ?', en: 'Start with Do you know…?' },
      items: [
        { prompt: 'Where is the bank?', answers: ['Do you know where the bank is?'] },
        { prompt: 'What time is it?', answers: ['Do you know what time it is?'] },
        { prompt: 'Where does Tom live?', answers: ['Do you know where Tom lives?'] },
        { prompt: 'When did the film start?', answers: ['Do you know when the film started?'] },
        { prompt: 'Is the museum open?', answers: ['Do you know if the museum is open?', 'Do you know whether the museum is open?'] },
        { prompt: 'How much does it cost?', answers: ['Do you know how much it costs?'] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne phrase.', en: 'Choose the correct sentence.' },
      items: [
        { prompt: 'Can you tell me ___?', options: ['where is the toilet', 'where the toilet is'], answer: 1 },
        { prompt: 'I don’t know ___.', options: ['what she wants', 'what does she want'], answer: 0 },
        { prompt: 'Do you know ___ tomorrow?', options: ['if it will rain', 'will it rain'], answer: 0 },
        { prompt: 'I wonder ___.', options: ['why did he leave', 'why he left'], answer: 1 },
        { prompt: 'Could you tell me ___?', options: ['what time the train leaves', 'what time does the train leave'], answer: 0 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'Do you know where does she work?', answers: ['Do you know where she works?'] },
        { prompt: 'I don’t know what is his name.', answers: ['I don’t know what his name is.'] },
        { prompt: 'Can you tell me when did it happen?', answers: ['Can you tell me when it happened?'] },
        { prompt: 'I wonder is he coming.', answers: ['I wonder if he is coming.', 'I wonder whether he is coming.'] },
        { prompt: 'Do you know how old is she?', answers: ['Do you know how old she is?'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['Do', 'you', 'know', 'where', 'my', 'keys', 'are?'], fr: 'Sais-tu où sont mes clés ?' },
        { words: ['I', 'don’t', 'know', 'what', 'he', 'means.'], fr: 'Je ne sais pas ce qu’il veut dire.' },
        { words: ['Can', 'you', 'tell', 'me', 'how', 'it', 'works?'], fr: 'Peux-tu me dire comment ça marche ?' },
        { words: ['I', 'wonder', 'if', 'she', 'remembers', 'me.'], fr: 'Je me demande si elle se souvient de moi.' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Savez-vous où est la gare ?', answers: ['Do you know where the station is?', 'Do you know where the train station is?'] },
        { prompt: 'Je ne sais pas ce qu’elle veut.', answers: ['I don’t know what she wants.'] },
        { prompt: 'Pouvez-vous me dire à quelle heure ça commence ?', answers: ['Can you tell me what time it starts?', 'Could you tell me what time it starts?', 'Can you tell me when it starts?', 'Could you tell me when it starts?'] },
        { prompt: 'Je me demande s’il viendra.', answers: ['I wonder if he will come.', 'I wonder whether he will come.'] },
        { prompt: 'Sais-tu s’il est marié ?', answers: ['Do you know if he is married?', 'Do you know whether he is married?'] },
      ],
    },
  ],
})
