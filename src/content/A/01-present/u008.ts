import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 8,
  title: 'Présent continu ou présent simple ?',
  titleEn: 'Present continuous or present simple?',
  summary: {
    fr: 'Choisir entre « en ce moment » (I’m working) et « en général » (I work).',
    en: 'Choosing between now (I’m working) and in general (I work).',
  },
  lesson: [
    {
      title: 'Maintenant ou en général ?',
      titleEn: 'Now or in general?',
      fr: 'Le français n’a qu’un seul présent (« je travaille »), mais l’anglais en a deux :\n• présent continu = action en cours, temporaire : I’m working now.\n• présent simple = habitude, fait permanent : I work every day.\nAstuce : si tu peux dire « en train de », c’est souvent le présent continu.',
      en: 'Continuous: happening now, temporary. Simple: habits, permanent facts.',
      table: [
        ['Présent continu', 'Présent simple'],
        ['now, at the moment, today, look!', 'always, usually, often, every day'],
        ['She’s reading a book now.', 'She reads a lot.'],
        ['It’s raining.', 'It rains a lot in Brittany.'],
      ],
      tableEn: [
        ['Present continuous', 'Present simple'],
        ['now, at the moment, today, look!', 'always, usually, often, every day'],
        ['She’s reading a book now.', 'She reads a lot.'],
        ['It’s raining.', 'It rains a lot in Brittany.'],
      ],
      examples: [
        { en: 'Tom usually walks to work, but today he’s taking the bus.', fr: 'Tom va d’habitude au travail à pied, mais aujourd’hui il prend le bus.' },
        { en: 'What do you do? — I’m a nurse. / What are you doing? — I’m making tea.', fr: 'Que fais-tu (métier) ? — Je suis infirmier. / Que fais-tu (maintenant) ? — Je fais du thé.' },
      ],
    },
    {
      title: 'Les verbes d’état',
      titleEn: 'State verbs',
      fr: 'Certains verbes décrivent un état et non une action. On les utilise presque toujours au présent simple, même pour « maintenant » : like, love, hate, want, need, know, understand, believe, remember, mean, prefer, belong.\n• I know the answer. (et non « I’m knowing »)\n• Do you understand? (et non « Are you understanding? »)',
      en: 'State verbs (like, want, know, understand, need…) are normally not used in the continuous.',
      examples: [
        { en: 'I need a coffee right now.', fr: 'J’ai besoin d’un café tout de suite.' },
        { en: 'This bag belongs to my sister.', fr: 'Ce sac appartient à ma sœur.' },
      ],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis le bon temps.', en: 'Choose the correct tense.' },
      items: [
        { prompt: 'Look! The man ___ the wrong way.', options: ['drives', 'is driving'], answer: 1 },
        { prompt: 'I ___ to the gym three times a week.', options: ['go', 'am going'], answer: 0 },
        { prompt: 'Be quiet, I ___ to the radio.', options: ['listen', 'am listening'], answer: 1 },
        { prompt: 'She ___ French and Arabic.', options: ['speaks', 'is speaking'], answer: 0 },
        { prompt: 'I ___ what you mean.', options: ['understand', 'am understanding'], answer: 0, explain: 'understand est un verbe d’état.', explainEn: 'understand is a state verb.' },
        { prompt: 'Why ___ you wearing a coat? It’s hot!', options: ['do', 'are'], answer: 1 },
        { prompt: 'Water ___ at 0 °C.', options: ['freezes', 'is freezing'], answer: 0 },
        { prompt: 'He ___ a new car. He wants a red one.', options: ['wants', 'is wanting'], answer: 0, explain: 'want est un verbe d’état.', explainEn: 'want is a state verb.' },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Mets le verbe au présent simple ou au présent continu.', en: 'Use the present simple or present continuous.' },
      items: [
        { prompt: 'My mum ___ (cook) every evening, but tonight my dad ___ (cook).', blanks: [['cooks'], ['is cooking', '’s cooking']] },
        { prompt: 'Shh! The children ___ (sleep).', blanks: [['are sleeping', '’re sleeping']] },
        { prompt: 'I ___ (not / like) horror films.', blanks: [['don’t like', 'do not like']] },
        { prompt: 'Where’s Lucy? — She ___ (have) a shower.', blanks: [['is having', '’s having']] },
        { prompt: 'How often ___ you ___ (clean) your room?', blanks: [['do'], ['clean']] },
        { prompt: 'It ___ (get) dark. Let’s go home.', blanks: [['is getting', '’s getting']] },
        { prompt: 'This word ___ (mean) “house”.', blanks: [['means']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I am knowing the answer.', answers: ['I know the answer.'] },
        { prompt: 'She is going to school every day.', answers: ['She goes to school every day.'] },
        { prompt: 'Look! It snows.', answers: ['Look! It is snowing.'] },
        { prompt: 'Are you liking pizza?', answers: ['Do you like pizza?'] },
        { prompt: 'What do you do now? — I’m reading.', answers: ['What are you doing now? — I’m reading.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['He', 'usually', 'works', 'from', 'home.'], fr: 'Il travaille d’habitude à la maison.' },
        { words: ['I’m', 'waiting', 'for', 'a', 'friend.'], fr: 'J’attends un ami.' },
        { words: ['Do', 'you', 'remember', 'my', 'name?'], fr: 'Tu te souviens de mon nom ?' },
        { words: ['What', 'are', 'you', 'looking', 'at?'], fr: 'Qu’est-ce que tu regardes ?' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais. Attention au choix du présent !', en: 'Translate into English.' },
      items: [
        { prompt: 'Je travaille dans une banque.', answers: ['I work in a bank.', 'I work at a bank.'] },
        { prompt: 'Je travaille en ce moment, rappelle-moi plus tard.', answers: ['I am working at the moment, call me later.', 'I am working right now, call me later.', 'I am working now, call me later.', 'I am working at the moment, call me back later.'] },
        { prompt: 'Il pleut beaucoup en Écosse.', answers: ['It rains a lot in Scotland.'] },
        { prompt: 'Regarde, il pleut !', answers: ['Look, it is raining!', 'Look! It is raining!'] },
        { prompt: 'J’ai besoin d’aide.', answers: ['I need help.', 'I need some help.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque question à la bonne réponse.', en: 'Match each question with the right answer.' },
      pairs: [
        ['What do you do?', 'I’m an engineer.'],
        ['What are you doing?', 'I’m fixing my bike.'],
        ['Where do you live?', 'In Nantes.'],
        ['Where are you going?', 'To the bakery.'],
        ['Do you like it?', 'Yes, I love it.'],
      ],
    },
  ],
})
