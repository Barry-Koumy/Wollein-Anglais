import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 2,
  title: 'Questions avec be',
  titleEn: 'Questions with be',
  summary: {
    fr: 'Poser des questions avec am / is / are et y répondre brièvement.',
    en: 'Making questions with am, is, are and giving short answers.',
  },
  lesson: [
    {
      title: 'Inverser le sujet et le verbe',
      titleEn: 'Swap the subject and the verb',
      fr: 'Pour poser une question avec be, on place am / is / are avant le sujet. C’est l’inverse de la phrase affirmative :\n• You are tired. → Are you tired?\n• The bus is late. → Is the bus late?\nOn n’utilise jamais do avec be : on dit « Are you ready? » et pas « Do you be ready? ».',
      en: 'Question: am/is/are + subject. You are ready → Are you ready? Never use do with be.',
      table: [
        ['Affirmation', 'Question'],
        ['I am late.', 'Am I late?'],
        ['She is at home.', 'Is she at home?'],
        ['They are friends.', 'Are they friends?'],
      ],
      tableEn: [
        ['Statement', 'Question'],
        ['I am late.', 'Am I late?'],
        ['She is at home.', 'Is she at home?'],
        ['They are friends.', 'Are they friends?'],
      ],
      examples: [
        { en: 'Is your phone charged?', fr: 'Ton téléphone est-il chargé ?' },
        { en: 'Are the windows open?', fr: 'Les fenêtres sont-elles ouvertes ?' },
      ],
    },
    {
      title: 'Avec un mot interrogatif',
      titleEn: 'With a question word',
      fr: 'Le mot interrogatif (what, where, who, how, why, how old…) se place en premier, puis vient be, puis le sujet.\n• Where is the station?\n• How old are your children?\n• What’s your phone number? (what’s = what is)',
      en: 'Question word + be + subject: Where is…? How old are…? What’s…?',
      examples: [
        { en: 'Where are my glasses?', fr: 'Où sont mes lunettes ?' },
        { en: 'How is your mother?', fr: 'Comment va ta mère ?' },
        { en: 'Why are you angry?', fr: 'Pourquoi es-tu en colère ?' },
      ],
    },
    {
      title: 'Les réponses courtes',
      titleEn: 'Short answers',
      fr: 'En anglais, on répond rarement par « Yes » ou « No » tout seul. On reprend le sujet et le verbe : Yes, I am. / No, she isn’t.\nAttention : dans une réponse affirmative, on ne contracte pas (Yes, I am. et non « Yes, I’m. »).',
      en: 'Short answers: Yes, I am. / No, I’m not. Yes, it is. / No, it isn’t. No contraction in positive short answers.',
      examples: [
        { en: 'Are you French? — Yes, I am.', fr: 'Tu es français ? — Oui.' },
        { en: 'Is it cold outside? — No, it isn’t.', fr: 'Il fait froid dehors ? — Non.' },
      ],
    },
  ],
  exercises: [
    {
      type: 'transform',
      instruction: { fr: 'Transforme en question.', en: 'Make a question.' },
      items: [
        { prompt: 'You are hungry.', answers: ['Are you hungry?'] },
        { prompt: 'The museum is open today.', answers: ['Is the museum open today?'] },
        { prompt: 'They are in the garden.', answers: ['Are they in the garden?'] },
        { prompt: 'She is your teacher.', answers: ['Is she your teacher?'] },
        { prompt: 'I am late.', answers: ['Am I late?'] },
        { prompt: 'The tickets are expensive.', answers: ['Are the tickets expensive?'] },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec am, is ou are.', en: 'Complete with am, is or are.' },
      items: [
        { prompt: '___ you a student?', blanks: [['Are']] },
        { prompt: 'Where ___ the toilets, please?', blanks: [['are']] },
        { prompt: 'What ___ your name?', blanks: [['is']] },
        { prompt: '___ I in the right room?', blanks: [['Am']] },
        { prompt: 'How old ___ your sister?', blanks: [['is']] },
        { prompt: 'Why ___ the children so quiet?', blanks: [['are']] },
        { prompt: '___ this seat free?', blanks: [['Is']] },
        { prompt: 'Who ___ that man over there?', blanks: [['is']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne réponse courte.', en: 'Choose the correct short answer.' },
      items: [
        { prompt: 'Are you tired? — Yes, ___', options: ['I am.', 'I’m.', 'I do.'], answer: 0, explain: 'Pas de contraction dans une réponse courte affirmative.', explainEn: 'No contraction in a positive short answer.' },
        { prompt: 'Is your brother at home? — No, ___', options: ['he not.', 'he isn’t.', 'he doesn’t.'], answer: 1 },
        { prompt: 'Are they from Spain? — Yes, ___', options: ['they are.', 'they’re.', 'are they.'], answer: 0 },
        { prompt: 'Is it far? — No, ___', options: ['it’s not far.', 'it isn’t.', 'Both are correct.'], answer: 2 },
        { prompt: 'Am I right? — Yes, ___', options: ['you are.', 'I am.', 'you is.'], answer: 0 },
        { prompt: 'Are you and Tom cousins? — Yes, ___', options: ['we are.', 'they are.', 'you are.'], answer: 0, explain: 'You and Tom → la réponse se fait avec we.', explainEn: 'You and Tom → answer with we.' },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre pour former une question.', en: 'Put the words in order to make a question.' },
      items: [
        { words: ['Where', 'is', 'your', 'car?'], fr: 'Où est ta voiture ?' },
        { words: ['Are', 'you', 'ready', 'for', 'the', 'test?'], fr: 'Es-tu prêt pour le test ?' },
        { words: ['How', 'old', 'is', 'your', 'grandfather?'], fr: 'Quel âge a ton grand-père ?' },
        { words: ['Is', 'the', 'shop', 'open', 'on', 'Sundays?'], fr: 'Le magasin est-il ouvert le dimanche ?' },
        { words: ['What', 'colour', 'is', 'her', 'bike?'], fr: 'De quelle couleur est son vélo ?' },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur dans chaque question.', en: 'Correct the mistake in each question.' },
      items: [
        { prompt: 'You are ready?', answers: ['Are you ready?'], explain: 'À l’écrit, on inverse le sujet et le verbe.', explainEn: 'In written English, swap the subject and the verb.' },
        { prompt: 'Where the station is?', answers: ['Where is the station?'] },
        { prompt: 'Do you be hungry?', answers: ['Are you hungry?'], explain: 'Jamais de do avec be.', explainEn: 'Never use do with be.' },
        { prompt: 'How old you are?', answers: ['How old are you?'] },
        { prompt: 'Is they at school?', answers: ['Are they at school?'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Est-ce que tu es malade ?', answers: ['Are you ill?', 'Are you sick?'] },
        { prompt: 'Où sont les clés ?', answers: ['Where are the keys?'] },
        { prompt: 'Quel âge as-tu ?', answers: ['How old are you?'] },
        { prompt: 'Est-ce que le film est long ?', answers: ['Is the film long?', 'Is the movie long?'] },
        { prompt: 'Comment vas-tu ?', answers: ['How are you?'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque question à sa réponse.', en: 'Match each question with its answer.' },
      pairs: [
        ['Where is Lisa?', 'She’s in the kitchen.'],
        ['How old is your dog?', 'He’s four.'],
        ['Are you hungry?', 'Yes, I am.'],
        ['Is it expensive?', 'No, it’s cheap.'],
        ['What colour are your eyes?', 'They’re brown.'],
      ],
    },
  ],
})
