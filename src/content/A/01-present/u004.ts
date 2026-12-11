import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 4,
  title: 'Questions au présent continu',
  titleEn: 'Present continuous questions',
  summary: {
    fr: 'Demander ce qui se passe en ce moment : Are you working? What are you doing?',
    en: 'Asking about actions in progress: Are you working? What are you doing?',
  },
  lesson: [
    {
      title: 'Is / are + sujet + -ing ?',
      titleEn: 'Is / are + subject + -ing?',
      fr: 'Comme pour be seul, on inverse : le verbe be passe devant le sujet, et le verbe en -ing reste après.\n• You are working. → Are you working?\n• It is raining. → Is it raining?',
      en: 'am/is/are + subject + verb-ing? Are you working? Is it raining?',
      examples: [
        { en: 'Are you listening to me?', fr: 'Tu m’écoutes ?' },
        { en: 'Is the printer working?', fr: 'L’imprimante fonctionne-t-elle ?' },
      ],
    },
    {
      title: 'Avec un mot interrogatif',
      titleEn: 'With a question word',
      fr: 'Mot interrogatif + am/is/are + sujet + -ing.\n• What are you doing?\n• Where is she going?\n• Why are they shouting?',
      en: 'Question word + am/is/are + subject + -ing: What are you doing? Where is she going?',
      examples: [
        { en: 'What are you cooking? It smells great.', fr: 'Qu’est-ce que tu cuisines ? Ça sent bon.' },
        { en: 'Who is she talking to?', fr: 'À qui parle-t-elle ?' },
      ],
    },
    {
      title: 'Réponses courtes',
      titleEn: 'Short answers',
      fr: 'On répond avec le sujet et be, sans répéter le verbe en -ing : Yes, I am. / No, he isn’t. / Yes, they are.',
      en: 'Short answers repeat only be: Yes, I am. No, he isn’t.',
      examples: [{ en: 'Is Sara coming to the party? — Yes, she is.', fr: 'Sara vient à la fête ? — Oui.' }],
    },
  ],
  exercises: [
    {
      type: 'transform',
      instruction: { fr: 'Transforme en question.', en: 'Make a question.' },
      items: [
        { prompt: 'You are watching the match.', answers: ['Are you watching the match?'] },
        { prompt: 'She is studying for her exam.', answers: ['Is she studying for her exam?'] },
        { prompt: 'They are building a new school.', answers: ['Are they building a new school?'] },
        { prompt: 'It is snowing in the mountains.', answers: ['Is it snowing in the mountains?'] },
        { prompt: 'Your brother is using the computer.', answers: ['Is your brother using the computer?'] },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète la question avec le verbe entre parenthèses.', en: 'Complete the question with the verb in brackets.' },
      items: [
        { prompt: 'What ___ you ___ (read)?', blanks: [['are'], ['reading']] },
        { prompt: 'Where ___ Tom ___ (go)?', blanks: [['is'], ['going']] },
        { prompt: 'Why ___ the baby ___ (cry)?', blanks: [['is'], ['crying']] },
        { prompt: '___ you ___ (wait) for someone?', blanks: [['Are'], ['waiting']] },
        { prompt: 'Who ___ they ___ (talk) to?', blanks: [['are'], ['talking']] },
        { prompt: 'What ___ she ___ (wear) tonight?', blanks: [['is'], ['wearing']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne réponse.', en: 'Choose the correct answer.' },
      items: [
        { prompt: 'Are you enjoying the film? — Yes, ___', options: ['I am.', 'I enjoy.', 'I’m enjoying.'], answer: 0 },
        { prompt: '___ your parents working today?', options: ['Is', 'Are', 'Do'], answer: 1 },
        { prompt: 'What ___ he doing?', options: ['is', 'are', 'does'], answer: 0 },
        { prompt: 'Is it raining? — No, ___', options: ['it doesn’t.', 'it isn’t.', 'it not.'], answer: 1 },
        { prompt: 'Where ___ going?', options: ['you are', 'are you', 'do you'], answer: 1 },
        { prompt: 'Is Max sleeping? — Yes, ___', options: ['he is.', 'he’s.', 'he sleeps.'], answer: 0 },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['What', 'are', 'you', 'doing', 'here?'], fr: 'Qu’est-ce que tu fais ici ?' },
        { words: ['Is', 'anybody', 'using', 'this', 'chair?'], fr: 'Quelqu’un utilise cette chaise ?' },
        { words: ['Why', 'are', 'you', 'smiling?'], fr: 'Pourquoi souris-tu ?' },
        { words: ['Where', 'is', 'the', 'train', 'going?'], fr: 'Où va le train ?' },
        { words: ['Are', 'they', 'coming', 'with', 'us?'], fr: 'Est-ce qu’ils viennent avec nous ?' },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'What you are doing?', answers: ['What are you doing?'] },
        { prompt: 'Is they playing football?', answers: ['Are they playing football?'] },
        { prompt: 'Are you work today?', answers: ['Are you working today?'] },
        { prompt: 'Where she is going?', answers: ['Where is she going?'] },
        { prompt: 'Do you watching TV?', answers: ['Are you watching TV?'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Qu’est-ce que tu fais ?', answers: ['What are you doing?'] },
        { prompt: 'Est-ce qu’il pleut ?', answers: ['Is it raining?'] },
        { prompt: 'Où vas-tu ?', answers: ['Where are you going?'] },
        { prompt: 'Est-ce que tu m’écoutes ?', answers: ['Are you listening to me?'] },
        { prompt: 'Pourquoi est-ce qu’elle pleure ?', answers: ['Why is she crying?'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque question à sa réponse.', en: 'Match each question with its answer.' },
      pairs: [
        ['What are you eating?', 'An apple.'],
        ['Where are you going?', 'To the gym.'],
        ['Is it snowing?', 'Yes, it is.'],
        ['Why are you running?', 'Because I’m late!'],
        ['Who is she waiting for?', 'Her brother.'],
      ],
    },
  ],
})
