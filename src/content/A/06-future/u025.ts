import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 25,
  title: 'Présent continu pour le futur',
  titleEn: 'Present continuous for the future',
  summary: {
    fr: 'Parler de ce qu’on a organisé : I’m meeting Sam tomorrow.',
    en: 'Present continuous for arrangements: I’m meeting Sam tomorrow.',
  },
  lesson: [
    {
      title: 'Les projets organisés',
      titleEn: 'Fixed arrangements',
      fr: 'Le présent continu peut parler du futur quand quelque chose est déjà organisé : rendez-vous, billets réservés, personnes prévenues. On précise souvent quand (tomorrow, on Friday, next week…).\n• I’m seeing the dentist on Thursday.\n• We’re flying to Lisbon next month.',
      en: 'Use the present continuous for arranged future plans, usually with a time expression.',
      examples: [
        { en: 'What are you doing this weekend? — I’m visiting my grandparents.', fr: 'Que fais-tu ce week-end ? — Je rends visite à mes grands-parents.' },
        { en: 'She’s starting her new job on Monday.', fr: 'Elle commence son nouveau travail lundi.' },
      ],
    },
    {
      title: 'Les horaires : présent simple',
      titleEn: 'Timetables: present simple',
      fr: 'Pour les horaires officiels (trains, films, cours, magasins), on utilise le présent simple, même pour le futur.\n• The train leaves at 7:15 tomorrow.\n• The film starts at nine.\nComparer : I’m leaving at seven (mon projet) / The train leaves at seven (l’horaire).',
      en: 'For timetables and schedules, use the present simple: The train leaves at 7:15.',
      examples: [{ en: 'My flight lands at midnight, so I’m taking a taxi home.', fr: 'Mon vol atterrit à minuit, donc je rentre en taxi.' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Mets le verbe au présent continu (projet organisé).', en: 'Use the present continuous (arrangement).' },
      items: [
        { prompt: 'I ___ (meet) Lucy for lunch tomorrow.', blanks: [['’m meeting', 'am meeting']] },
        { prompt: 'We ___ (go) to a concert on Saturday.', blanks: [['’re going', 'are going']] },
        { prompt: 'My parents ___ (come) to visit next week.', blanks: [['are coming', '’re coming']] },
        { prompt: 'She ___ (not / work) on Friday.', blanks: [['isn’t working', 'is not working', '’s not working']] },
        { prompt: 'What time ___ you ___ (leave) tomorrow?', blanks: [['are'], ['leaving']] },
        { prompt: 'He ___ (play) football after school.', blanks: [['is playing', '’s playing']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Projet ou horaire ? Choisis la bonne forme.', en: 'Plan or timetable? Choose the correct form.' },
      items: [
        { prompt: 'The museum ___ at 10 am tomorrow.', options: ['opens', 'is opening'], answer: 0 },
        { prompt: 'I ___ my cousin at the station at six.', options: ['meet', 'am meeting'], answer: 1 },
        { prompt: 'Hurry up! The film ___ in five minutes.', options: ['starts', 'is starting'], answer: 0 },
        { prompt: 'We ___ a party next Saturday. Do you want to come?', options: ['have', 'are having'], answer: 1 },
        { prompt: 'What time ___ the next bus leave?', options: ['is', 'does'], answer: 1 },
        { prompt: '___ you doing anything tonight?', options: ['Are', 'Do'], answer: 0 },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['I’m', 'having', 'dinner', 'with', 'Max', 'tonight.'], fr: 'Je dîne avec Max ce soir.' },
        { words: ['What', 'are', 'you', 'doing', 'tomorrow?'], fr: 'Que fais-tu demain ?' },
        { words: ['The', 'train', 'leaves', 'at', 'noon.'], fr: 'Le train part à midi.' },
        { words: ['We’re', 'not', 'going', 'out', 'this', 'evening.'], fr: 'Nous ne sortons pas ce soir.' },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I meet the doctor tomorrow at ten.', answers: ['I am meeting the doctor tomorrow at ten.', 'I am seeing the doctor tomorrow at ten.'] },
        { prompt: 'What do you do this evening?', answers: ['What are you doing this evening?'] },
        { prompt: 'The concert is start at 8 pm.', answers: ['The concert starts at 8 pm.', 'The concert is starting at 8 pm.'] },
        { prompt: 'We going to Spain next week.', answers: ['We are going to Spain next week.'] },
        { prompt: 'Are you work on Sunday?', answers: ['Are you working on Sunday?'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Je vois Paul demain.', answers: ['I am seeing Paul tomorrow.', 'I am meeting Paul tomorrow.'] },
        { prompt: 'Qu’est-ce que tu fais ce soir ?', answers: ['What are you doing tonight?', 'What are you doing this evening?'] },
        { prompt: 'Le film commence à 20 heures.', answers: ['The film starts at 8 pm.', 'The film starts at eight.', 'The movie starts at 8 pm.', 'The film starts at 8.', 'The movie starts at eight.', 'The film starts at 8 p.m.'] },
        { prompt: 'Nous partons en vacances samedi.', answers: ['We are going on holiday on Saturday.', 'We are going on vacation on Saturday.', 'We are leaving on holiday on Saturday.'] },
        { prompt: 'Elle ne vient pas à la fête.', answers: ['She is not coming to the party.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque question à sa réponse.', en: 'Match each question with its answer.' },
      pairs: [
        ['What are you doing on Friday?', 'I’m going to the cinema.'],
        ['When does the shop open?', 'At nine o’clock.'],
        ['Who are you meeting?', 'An old school friend.'],
        ['Are you coming with us?', 'Sorry, I’m working.'],
        ['What time does your plane leave?', 'At 6:40.'],
      ],
    },
  ],
})
