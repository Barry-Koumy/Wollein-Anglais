import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 1,
  title: 'Le verbe be : am / is / are',
  titleEn: 'be: am / is / are',
  summary: {
    fr: 'Dire qui on est, comment on va, d’où on vient, avec le verbe « être » au présent.',
    en: 'Using be in the present: am, is, are.',
  },
  lesson: [
    {
      title: 'Les trois formes de be',
      titleEn: 'The three forms of be',
      fr: 'Au présent, « être » a trois formes en anglais. Le choix dépend du sujet :\n• I → am\n• he, she, it (et un nom au singulier) → is\n• we, you, they (et un nom au pluriel) → are\nÀ l’oral et dans les messages, on utilise presque toujours la forme courte (I’m, she’s, they’re…).',
      en: 'I am · he/she/it is · we/you/they are. Short forms: I’m, you’re, he’s, she’s, it’s, we’re, they’re.',
      table: [
        ['Forme longue', 'Forme courte'],
        ['I am', 'I’m'],
        ['he / she / it is', 'he’s / she’s / it’s'],
        ['we / you / they are', 'we’re / you’re / they’re'],
      ],
      tableEn: [
        ['Full form', 'Short form'],
        ['I am', 'I’m'],
        ['he / she / it is', 'he’s / she’s / it’s'],
        ['we / you / they are', 'we’re / you’re / they’re'],
      ],
      examples: [
        { en: 'I’m Léa. I’m from Lyon.', fr: 'Je suis Léa. Je viens de Lyon.' },
        { en: 'My brother is twenty-two.', fr: 'Mon frère a vingt-deux ans.' },
        { en: 'The shops are closed on Sunday.', fr: 'Les magasins sont fermés le dimanche.' },
      ],
    },
    {
      title: 'La négation : not',
      titleEn: 'The negative: not',
      fr: 'Pour dire le contraire, on ajoute not après am / is / are. Il existe deux formes courtes pour is not et are not : he isn’t = he’s not, they aren’t = they’re not. Pour I am not, une seule forme courte : I’m not.',
      en: 'Negative: am not / is not / are not. Short forms: I’m not, isn’t (= ’s not), aren’t (= ’re not).',
      examples: [
        { en: 'I’m not tired, I’m just bored.', fr: 'Je ne suis pas fatigué, je m’ennuie juste.' },
        { en: 'It isn’t far. / It’s not far.', fr: 'Ce n’est pas loin.' },
        { en: 'We aren’t ready yet.', fr: 'Nous ne sommes pas encore prêts.' },
      ],
    },
    {
      title: 'Attention aux pièges des francophones',
      titleEn: 'Common traps for French speakers',
      fr: '1) L’âge se dit avec be, et non avec « avoir » : I am 15 (years old).\n2) Même chose pour avoir faim, soif, froid, chaud, peur, raison ou tort : I’m hungry, she’s cold, you’re right.\n3) « C’est » se dit it’s. « Ce sont » se dit they’re.',
      en: 'Use be (not have) for age and for hungry, thirsty, cold, hot, afraid, right, wrong.',
      examples: [
        { en: 'How old are you? — I’m fifteen.', fr: 'Quel âge as-tu ? — J’ai quinze ans.' },
        { en: 'Close the window, I’m cold.', fr: 'Ferme la fenêtre, j’ai froid.' },
        { en: 'You’re right, it’s a good idea.', fr: 'Tu as raison, c’est une bonne idée.' },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Complète avec am, is ou are.', en: 'Complete with am, is or are.' },
      items: [
        { prompt: 'My name ___ Karim.', blanks: [['is']], explain: '« My name » = un sujet singulier → is.', explainEn: '“My name” is a singular subject → is.' },
        { prompt: 'We ___ in the same class.', blanks: [['are']], explain: 'we → are.', explainEn: 'we → are.' },
        { prompt: 'I ___ very happy today.', blanks: [['am']], explain: 'I → am.', explainEn: 'I → am.' },
        { prompt: 'These shoes ___ too small.', blanks: [['are']], explain: '« These shoes » est au pluriel → are.', explainEn: '“These shoes” is plural → are.' },
        { prompt: 'The weather ___ nice this morning.', blanks: [['is']], explain: 'Un nom singulier → is.', explainEn: 'A singular noun → is.' },
        { prompt: 'You ___ late again!', blanks: [['are']], explain: 'you → are (au singulier comme au pluriel).', explainEn: 'you → are (singular and plural).' },
        { prompt: 'My parents ___ at work.', blanks: [['are']], explain: '« My parents » = they → are.', explainEn: '“My parents” = they → are.' },
        { prompt: 'It ___ ten o’clock.', blanks: [['is']], explain: 'it → is.', explainEn: 'it → is.' },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: 'Sarah and I ___ cousins.', options: ['am', 'is', 'are'], answer: 2, explain: 'Sarah and I = we → are.', explainEn: 'Sarah and I = we → are.' },
        { prompt: 'Your phone ___ on the table.', options: ['am', 'is', 'are'], answer: 1, explain: 'Un objet au singulier → is.', explainEn: 'A singular thing → is.' },
        { prompt: 'I ___ 14 years old.', options: ['have', 'am', 'is'], answer: 1, explain: 'L’âge se dit avec be : I am 14.', explainEn: 'Age uses be: I am 14.' },
        { prompt: 'Are you thirsty? — Yes, I ___ very thirsty.', options: ['have', 'am', 'is'], answer: 1, explain: 'Avoir soif = be thirsty.', explainEn: 'In English you “are” thirsty: be thirsty.' },
        { prompt: 'The children ___ in the garden.', options: ['is', 'are', 'am'], answer: 1, explain: 'children est le pluriel de child → are.', explainEn: 'children is the plural of child → are.' },
        { prompt: '___ a beautiful day!', options: ['It’s', 'Its', 'It are'], answer: 0, explain: 'It’s = it is. « Its » (sans apostrophe) est un possessif.', explainEn: 'It’s = it is. “Its” (no apostrophe) is a possessive.' },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Mets la phrase à la forme négative (forme courte).', en: 'Make the sentence negative (short form).' },
      items: [
        { prompt: 'I’m at home.', answers: ['I’m not at home.'], explain: 'I am → I’m not.', explainEn: 'I am → I’m not.' },
        { prompt: 'She’s a teacher.', answers: ['She isn’t a teacher.', 'She’s not a teacher.'] },
        { prompt: 'They’re French.', answers: ['They aren’t French.', 'They’re not French.'] },
        { prompt: 'The film is very long.', answers: ['The film isn’t very long.', 'The film’s not very long.'] },
        { prompt: 'We’re hungry.', answers: ['We aren’t hungry.', 'We’re not hungry.'] },
        { prompt: 'It’s expensive.', answers: ['It isn’t expensive.', 'It’s not expensive.'] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Chaque phrase contient une erreur. Corrige-la.', en: 'Each sentence has one mistake. Correct it.' },
      items: [
        { prompt: 'I have 16 years.', answers: ['I am 16 years old.', 'I am 16.', 'I am 16 years.'], explain: 'L’âge : I am 16 (years old).', explainEn: 'Age uses be: I am 16 (years old).' },
        { prompt: 'My friends is nice.', answers: ['My friends are nice.'], explain: 'Sujet pluriel → are.', explainEn: 'Plural subject → are.' },
        { prompt: 'He are my brother.', answers: ['He is my brother.'], explain: 'he → is.', explainEn: 'he → is.' },
        { prompt: 'I amn’t ready.', answers: ['I am not ready.'], explain: '« amn’t » n’existe pas : I’m not.', explainEn: '“amn’t” does not exist: I’m not.' },
        { prompt: 'She have cold.', answers: ['She is cold.'], explain: 'Avoir froid = be cold.', explainEn: 'In English you “are” cold: be cold.' },
        { prompt: 'We is in the kitchen.', answers: ['We are in the kitchen.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['My', 'sister', 'is', 'a', 'doctor.'], fr: 'Ma sœur est médecin.' },
        { words: ['We', 'aren’t', 'from', 'Paris.'], fr: 'Nous ne sommes pas de Paris.' },
        { words: ['I’m', 'not', 'afraid', 'of', 'dogs.'], fr: 'Je n’ai pas peur des chiens.' },
        { words: ['The', 'museum', 'is', 'closed', 'today.'], fr: 'Le musée est fermé aujourd’hui.' },
        { words: ['You’re', 'right', 'about', 'that.'], fr: 'Tu as raison à ce sujet.' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'J’ai faim.', answers: ['I am hungry.'] },
        { prompt: 'Ils ne sont pas à l’école.', answers: ['They are not at school.', 'They are not at the school.'] },
        { prompt: 'Mon père a 45 ans.', answers: ['My father is 45.', 'My father is 45 years old.', 'My dad is 45.', 'My dad is 45 years old.'] },
        { prompt: 'C’est mon livre.', answers: ['It is my book.', 'This is my book.', 'That is my book.'] },
        { prompt: 'Tu as tort.', answers: ['You are wrong.'] },
        { prompt: 'Nous sommes fatigués.', answers: ['We are tired.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque début de phrase à sa fin.', en: 'Match the beginnings and endings.' },
      pairs: [
        ['I’m', 'twelve years old.'],
        ['Emma is', 'my best friend.'],
        ['The keys are', 'in your bag.'],
        ['We aren’t', 'brothers, we’re cousins.'],
        ['It isn’t', 'cold today.'],
      ],
    },
  ],
})
