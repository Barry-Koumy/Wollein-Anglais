import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 5,
  title: 'Présent simple : I work, she works',
  titleEn: 'Present simple: I work, she works',
  summary: {
    fr: 'Parler des habitudes, des vérités générales et des faits : I work in a bank.',
    en: 'Present simple for habits, facts and things that are generally true.',
  },
  lesson: [
    {
      title: 'Former le présent simple',
      titleEn: 'Forming the present simple',
      fr: 'Le verbe garde sa forme de base (work, like, live), sauf avec he / she / it : on ajoute alors -s.\n• I work, you work, we work, they work\n• he works, she works, it works\nC’est l’erreur la plus fréquente : il ne faut jamais oublier le -s à la 3e personne du singulier.',
      en: 'Base form for I/you/we/they; add -s for he/she/it: she works, it rains.',
      table: [
        ['I / you / we / they', 'he / she / it'],
        ['work', 'works'],
        ['play', 'plays'],
        ['live', 'lives'],
      ],
      tableEn: [
        ['I / you / we / they', 'he / she / it'],
        ['work', 'works'],
        ['play', 'plays'],
        ['live', 'lives'],
      ],
      examples: [
        { en: 'My cousin lives in Marseille.', fr: 'Mon cousin habite à Marseille.' },
        { en: 'We play tennis on Fridays.', fr: 'Nous jouons au tennis le vendredi.' },
      ],
    },
    {
      title: 'L’orthographe du -s',
      titleEn: 'Spelling of the -s',
      fr: '• Après -s, -sh, -ch, -x, -o : -es (watch → watches, go → goes, do → does, fix → fixes)\n• Consonne + y : -ies (study → studies, fly → flies)\n• Voyelle + y : -s (play → plays)\n• have devient has.',
      en: 'watch → watches, go → goes, study → studies, play → plays, have → has.',
      examples: [{ en: 'She goes to work by bike and has lunch at her desk.', fr: 'Elle va au travail à vélo et déjeune à son bureau.' }],
    },
    {
      title: 'Quand l’utiliser ?',
      titleEn: 'When to use it',
      fr: 'Pour les habitudes et la fréquence (always, usually, often, sometimes, never, every day…), pour les faits permanents et les vérités générales.\n• I usually get up at seven.\n• Water boils at 100 degrees.',
      en: 'Habits and routines, permanent facts, general truths.',
      examples: [
        { en: 'The shop opens at nine and closes at seven.', fr: 'Le magasin ouvre à neuf heures et ferme à sept heures.' },
        { en: 'Cats sleep a lot.', fr: 'Les chats dorment beaucoup.' },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Mets le verbe au présent simple.', en: 'Put the verb in the present simple.' },
      items: [
        { prompt: 'My father ___ (work) in a hospital.', blanks: [['works']] },
        { prompt: 'I ___ (like) chocolate.', blanks: [['like']] },
        { prompt: 'She ___ (watch) a series every evening.', blanks: [['watches']], explain: '-ch → -es.', explainEn: '-ch → -es.' },
        { prompt: 'The bus ___ (go) to the airport.', blanks: [['goes']] },
        { prompt: 'Tom ___ (study) medicine.', blanks: [['studies']], explain: 'Consonne + y → -ies.', explainEn: 'Consonant + y → -ies.' },
        { prompt: 'We ___ (live) near the beach.', blanks: [['live']] },
        { prompt: 'It ___ (rain) a lot in November.', blanks: [['rains']] },
        { prompt: 'My sister ___ (have) two children.', blanks: [['has']] },
        { prompt: 'He ___ (play) the guitar very well.', blanks: [['plays']], explain: 'Voyelle + y → -s.', explainEn: 'Vowel + y → -s.' },
        { prompt: 'They ___ (speak) three languages.', blanks: [['speak']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: 'Anna ___ coffee every morning.', options: ['drink', 'drinks', 'drinking'], answer: 1 },
        { prompt: 'My friends ___ in London.', options: ['live', 'lives', 'living'], answer: 0 },
        { prompt: 'The film ___ at 8 pm.', options: ['start', 'starts', 'is start'], answer: 1 },
        { prompt: 'He ___ his homework after dinner.', options: ['do', 'dos', 'does'], answer: 2 },
        { prompt: 'Babies ___ a lot.', options: ['cry', 'cries', 'crys'], answer: 0 },
        { prompt: 'The baby ___ a lot.', options: ['cry', 'cries', 'crys'], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'She work in an office.', answers: ['She works in an office.'], explain: 'he/she/it → -s.', explainEn: 'he/she/it → -s.' },
        { prompt: 'My brother haves a new car.', answers: ['My brother has a new car.'] },
        { prompt: 'He gos to school by bus.', answers: ['He goes to school by bus.'] },
        { prompt: 'They plays football on Sundays.', answers: ['They play football on Sundays.'] },
        { prompt: 'The teacher teachs maths.', answers: ['The teacher teaches maths.', 'The teacher teaches math.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['She', 'always', 'takes', 'the', 'train.'], fr: 'Elle prend toujours le train.' },
        { words: ['We', 'eat', 'fish', 'on', 'Fridays.'], fr: 'Nous mangeons du poisson le vendredi.' },
        { words: ['My', 'dog', 'sleeps', 'under', 'the', 'table.'], fr: 'Mon chien dort sous la table.' },
        { words: ['The', 'museum', 'closes', 'at', 'six.'], fr: 'Le musée ferme à six heures.' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Il habite à Paris.', answers: ['He lives in Paris.'] },
        { prompt: 'Je bois du thé tous les matins.', answers: ['I drink tea every morning.'] },
        { prompt: 'Elle parle anglais.', answers: ['She speaks English.'] },
        { prompt: 'Mon frère joue au foot.', answers: ['My brother plays football.', 'My brother plays soccer.'] },
        { prompt: 'Les magasins ferment à 19 heures.', answers: ['The shops close at 7 pm.', 'The shops close at seven.', 'The shops close at 7.', 'Shops close at 7 pm.', 'The shops close at 7 p.m.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe le verbe à sa forme avec he / she / it.', en: 'Match each verb with its he/she/it form.' },
      pairs: [
        ['fly', 'flies'],
        ['wash', 'washes'],
        ['buy', 'buys'],
        ['have', 'has'],
        ['fix', 'fixes'],
      ],
    },
  ],
})
