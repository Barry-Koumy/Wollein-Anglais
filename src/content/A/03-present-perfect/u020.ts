import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 20,
  title: 'Present perfect ou prétérit ?',
  titleEn: 'Present perfect or past simple?',
  summary: {
    fr: 'Choisir entre I have done (lien avec maintenant) et I did (moment terminé).',
    en: 'Choosing between I have done (connected to now) and I did (finished time).',
  },
  lesson: [
    {
      title: 'Le moment est-il précisé ?',
      titleEn: 'Is the time stated?',
      fr: 'C’est la grande différence avec le français, où « j’ai fait » sert pour les deux.\n• Prétérit : le moment est terminé ou précisé (yesterday, last week, in 2010, two days ago, when I was young).\n• Present perfect : pas de moment précis, ou une période qui n’est pas finie (today, this week, ever, never, yet, since…).',
      en: 'Past simple: finished or stated time (yesterday, in 2010, ago). Present perfect: no stated time or an unfinished period.',
      table: [
        ['Present perfect', 'Prétérit'],
        ['I’ve lost my keys. (je ne les ai pas)', 'I lost my keys yesterday.'],
        ['Have you seen Tom today?', 'Did you see Tom yesterday?'],
        ['She’s lived here since 2020.', 'She lived in Paris from 2015 to 2020.'],
      ],
      tableEn: [
        ['Present perfect', 'Past simple'],
        ['I’ve lost my keys. (I still haven’t got them)', 'I lost my keys yesterday.'],
        ['Have you seen Tom today?', 'Did you see Tom yesterday?'],
        ['She’s lived here since 2020.', 'She lived in Paris from 2015 to 2020.'],
      ],
      examples: [{ en: 'I’ve finished the report. I finished it at six this morning.', fr: 'J’ai fini le rapport. Je l’ai fini à six heures ce matin.' }],
    },
    {
      title: 'Questions avec when et what time',
      titleEn: 'Questions with when and what time',
      fr: 'Une question avec when ou what time demande un moment précis : on utilise donc toujours le prétérit.\n• When did you arrive? (et non « When have you arrived? »)',
      en: 'Questions with When…? / What time…? always use the past simple.',
      examples: [{ en: 'When did you start learning the piano?', fr: 'Quand as-tu commencé à apprendre le piano ?' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis le bon temps.', en: 'Choose the correct tense.' },
      items: [
        { prompt: 'I ___ my wallet. Can you lend me some money?', options: ['lost', '’ve lost'], answer: 1 },
        { prompt: 'I ___ my wallet last week, but I found it.', options: ['lost', '’ve lost'], answer: 0 },
        { prompt: 'When ___ the new manager?', options: ['have you met', 'did you meet'], answer: 1 },
        { prompt: 'She ___ to Spain three times.', options: ['went', '’s been'], answer: 1 },
        { prompt: 'Shakespeare ___ many plays.', options: ['wrote', 'has written'], answer: 0, explain: 'Shakespeare est mort : sa vie est une période terminée.', explainEn: 'Shakespeare is dead: his life is a finished period.' },
        { prompt: '___ you ever ___ a cat?', options: ['Did … have', 'Have … had'], answer: 1 },
        { prompt: 'We ___ a great time at the party last night.', options: ['had', 'have had'], answer: 0 },
        { prompt: 'I ___ much today. I’m so lazy!', options: ['didn’t do', 'haven’t done'], answer: 1, explain: 'today n’est pas terminé → present perfect.', explainEn: 'today isn’t finished → present perfect.' },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Mets le verbe au present perfect ou au prétérit.', en: 'Use the present perfect or the past simple.' },
      items: [
        { prompt: 'I ___ (see) that film last Saturday.', blanks: [['saw']] },
        { prompt: 'My sister ___ (never / be) to America.', blanks: [['’s never been', 'has never been']] },
        { prompt: 'They ___ (move) to Nice in 2018.', blanks: [['moved']] },
        { prompt: 'Look! Someone ___ (break) the window.', blanks: [['’s broken', 'has broken']] },
        { prompt: 'What time ___ you ___ (get) home yesterday?', blanks: [['did'], ['get']] },
        { prompt: 'We ___ (know) each other since 2015.', blanks: [['’ve known', 'have known']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I have seen him yesterday.', answers: ['I saw him yesterday.'] },
        { prompt: 'When have you arrived?', answers: ['When did you arrive?'] },
        { prompt: 'Did you ever go to Rome?', answers: ['Have you ever been to Rome?'] },
        { prompt: 'She has left two hours ago.', answers: ['She left two hours ago.'] },
        { prompt: 'I live here since 2019.', answers: ['I have lived here since 2019.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['I', 'have', 'never', 'seen', 'the', 'sea.'], fr: 'Je n’ai jamais vu la mer.' },
        { words: ['When', 'did', 'you', 'buy', 'your', 'car?'], fr: 'Quand as-tu acheté ta voiture ?' },
        { words: ['She', 'visited', 'Rome', 'in', '2019.'], fr: 'Elle a visité Rome en 2019.' },
        { words: ['Have', 'you', 'finished', 'your', 'homework?'], fr: 'As-tu fini tes devoirs ?' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais. Attention au choix du temps !', en: 'Translate into English.' },
      items: [
        { prompt: 'J’ai vu ce film hier.', answers: ['I saw this film yesterday.', 'I saw that film yesterday.', 'I saw this movie yesterday.', 'I saw that movie yesterday.'] },
        { prompt: 'J’ai déjà vu ce film.', answers: ['I have already seen this film.', 'I have already seen that film.', 'I have seen this film before.', 'I have already seen this movie.', 'I have already seen that movie.'] },
        { prompt: 'Quand es-tu arrivé ?', answers: ['When did you arrive?'] },
        { prompt: 'Elle a perdu son téléphone (elle ne l’a toujours pas).', answers: ['She has lost her phone.'] },
        { prompt: 'Nous sommes allés en Grèce l’année dernière.', answers: ['We went to Greece last year.'] },
      ],
    },
  ],
})
