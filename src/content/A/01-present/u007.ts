import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 7,
  title: 'Présent simple : les questions',
  titleEn: 'Present simple questions',
  summary: {
    fr: 'Poser des questions sur les habitudes : Do you like…? Where does she live?',
    en: 'Questions with do and does.',
  },
  lesson: [
    {
      title: 'Do / does + sujet + verbe de base',
      titleEn: 'Do / does + subject + base verb',
      fr: 'On place do (ou does avec he / she / it) devant le sujet. Le verbe principal reste à la forme de base.\n• You like jazz. → Do you like jazz?\n• She works here. → Does she work here? (et non « Does she works »)',
      en: 'Do/Does + subject + base verb? Does she work here?',
      table: [
        ['Mot interrogatif', 'do / does', 'sujet', 'verbe'],
        ['—', 'Do', 'you', 'smoke?'],
        ['Where', 'does', 'Emma', 'live?'],
        ['What time', 'do', 'they', 'arrive?'],
      ],
      tableEn: [
        ['Question word', 'do / does', 'subject', 'verb'],
        ['—', 'Do', 'you', 'smoke?'],
        ['Where', 'does', 'Emma', 'live?'],
        ['What time', 'do', 'they', 'arrive?'],
      ],
      examples: [
        { en: 'How often do you go swimming?', fr: 'Tu vas nager tous les combien ?' },
        { en: 'What does this word mean?', fr: 'Que veut dire ce mot ?' },
      ],
    },
    {
      title: 'Réponses courtes',
      titleEn: 'Short answers',
      fr: 'Yes, I do. / No, I don’t. — Yes, she does. / No, she doesn’t.',
      en: 'Yes, I do. / No, I don’t. Yes, she does. / No, she doesn’t.',
      examples: [{ en: 'Do you know Mark? — Yes, I do. We work together.', fr: 'Tu connais Mark ? — Oui. Nous travaillons ensemble.' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Complète avec do ou does.', en: 'Complete with do or does.' },
      items: [
        { prompt: '___ you speak German?', blanks: [['Do']] },
        { prompt: 'Where ___ your parents live?', blanks: [['do']] },
        { prompt: '___ the bus stop here?', blanks: [['Does']] },
        { prompt: 'What time ___ the film start?', blanks: [['does']] },
        { prompt: 'How ___ you spell your name?', blanks: [['do']] },
        { prompt: '___ your brother play an instrument?', blanks: [['Does']] },
        { prompt: 'Why ___ she always arrive late?', blanks: [['does']] },
        { prompt: 'What ___ they do at the weekend?', blanks: [['do']] },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Transforme en question (oui / non).', en: 'Make a yes/no question.' },
      items: [
        { prompt: 'You like spicy food.', answers: ['Do you like spicy food?'] },
        { prompt: 'She plays the piano.', answers: ['Does she play the piano?'] },
        { prompt: 'They live in a flat.', answers: ['Do they live in a flat?'] },
        { prompt: 'Your dog bites.', answers: ['Does your dog bite?'] },
        { prompt: 'He has a bike.', answers: ['Does he have a bike?'] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne réponse.', en: 'Choose the correct answer.' },
      items: [
        { prompt: 'Does Kate drive? — No, ___', options: ['she doesn’t.', 'she don’t.', 'she isn’t.'], answer: 0 },
        { prompt: 'Do you like cats? — Yes, ___', options: ['I like.', 'I do.', 'I am.'], answer: 1 },
        { prompt: 'Where ___ he work?', options: ['do', 'does', 'is'], answer: 1 },
        { prompt: 'Does it ___ a lot here?', options: ['rain', 'rains', 'raining'], answer: 0 },
        { prompt: '___ you tired?', options: ['Do', 'Are', 'Does'], answer: 1, explain: 'tired → be : Are you tired?', explainEn: 'tired → be: Are you tired?' },
        { prompt: 'What ___ you usually have for breakfast?', options: ['do', 'are', 'does'], answer: 0 },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['Where', 'do', 'you', 'work?'], fr: 'Où travailles-tu ?' },
        { words: ['Does', 'your', 'sister', 'like', 'horses?'], fr: 'Ta sœur aime-t-elle les chevaux ?' },
        { words: ['How', 'often', 'do', 'you', 'cook?'], fr: 'Tu cuisines souvent ?' },
        { words: ['What', 'does', 'your', 'father', 'do?'], fr: 'Que fait ton père (comme métier) ?' },
        { words: ['When', 'does', 'the', 'shop', 'close?'], fr: 'Quand le magasin ferme-t-il ?' },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'Does she works here?', answers: ['Does she work here?'] },
        { prompt: 'Where you live?', answers: ['Where do you live?'] },
        { prompt: 'Do he like football?', answers: ['Does he like football?'] },
        { prompt: 'What time the lesson starts?', answers: ['What time does the lesson start?'] },
        { prompt: 'You speak English?', answers: ['Do you speak English?'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Où habites-tu ?', answers: ['Where do you live?'] },
        { prompt: 'Est-ce qu’elle parle français ?', answers: ['Does she speak French?'] },
        { prompt: 'À quelle heure commence le cours ?', answers: ['What time does the lesson start?', 'When does the lesson start?', 'What time does the class start?', 'When does the class start?'] },
        { prompt: 'Est-ce que tu aimes le chocolat ?', answers: ['Do you like chocolate?'] },
        { prompt: 'Que veut dire ce mot ?', answers: ['What does this word mean?'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque question à sa réponse.', en: 'Match each question with its answer.' },
      pairs: [
        ['Do you smoke?', 'No, I don’t.'],
        ['Does Ali work here?', 'Yes, he does.'],
        ['Where do they live?', 'In Glasgow.'],
        ['What time do you get up?', 'At half past six.'],
        ['How do you go to school?', 'By bus.'],
      ],
    },
  ],
})
