import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 10,
  title: 'Be au passé : was / were',
  titleEn: 'Be in the past: was / were',
  summary: {
    fr: 'Dire où on était, comment c’était : I was tired, they were at home.',
    en: 'The past of be: was and were.',
  },
  lesson: [
    {
      title: 'Was ou were ?',
      titleEn: 'Was or were?',
      fr: 'Au passé, be a deux formes :\n• I, he, she, it → was\n• we, you, they → were\nNégation : wasn’t (= was not), weren’t (= were not).\nEn français, cela correspond à « j’étais », « il a été », etc.',
      en: 'I/he/she/it was · we/you/they were. Negative: wasn’t, weren’t.',
      table: [
        ['Présent', 'Passé'],
        ['I am', 'I was'],
        ['he / she / it is', 'he / she / it was'],
        ['we / you / they are', 'we / you / they were'],
      ],
      tableEn: [
        ['Present', 'Past'],
        ['I am', 'I was'],
        ['he / she / it is', 'he / she / it was'],
        ['we / you / they are', 'we / you / they were'],
      ],
      examples: [
        { en: 'I was at the cinema last night.', fr: 'J’étais au cinéma hier soir.' },
        { en: 'The tickets weren’t expensive.', fr: 'Les billets n’étaient pas chers.' },
      ],
    },
    {
      title: 'Questions et réponses courtes',
      titleEn: 'Questions and short answers',
      fr: 'On inverse le sujet et was / were : Was it good? Where were you?\nRéponses courtes : Yes, it was. / No, they weren’t.',
      en: 'Was/were + subject: Was it good? Where were you? — Yes, it was. / No, they weren’t.',
      examples: [
        { en: 'Where were you on Saturday? — I was at my aunt’s.', fr: 'Où étais-tu samedi ? — J’étais chez ma tante.' },
        { en: 'Was the exam difficult? — No, it wasn’t.', fr: 'L’examen était difficile ? — Non.' },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Complète avec was ou were.', en: 'Complete with was or were.' },
      items: [
        { prompt: 'I ___ very tired yesterday.', blanks: [['was']] },
        { prompt: 'We ___ in Rome last summer.', blanks: [['were']] },
        { prompt: 'The weather ___ terrible.', blanks: [['was']] },
        { prompt: 'My grandparents ___ farmers.', blanks: [['were']] },
        { prompt: 'It ___ my birthday on Monday.', blanks: [['was']] },
        { prompt: 'You ___ right!', blanks: [['were']] },
        { prompt: 'The shops ___ closed.', blanks: [['were']] },
        { prompt: 'She ___ ill last week.', blanks: [['was']] },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec wasn’t ou weren’t.', en: 'Complete with wasn’t or weren’t.' },
      items: [
        { prompt: 'The film ___ very good.', blanks: [['wasn’t', 'was not']] },
        { prompt: 'They ___ at home when I called.', blanks: [['weren’t', 'were not']] },
        { prompt: 'I ___ hungry, so I didn’t eat.', blanks: [['wasn’t', 'was not']] },
        { prompt: 'We ___ late for once!', blanks: [['weren’t', 'were not']] },
        { prompt: 'The questions ___ easy.', blanks: [['weren’t', 'were not']] },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Transforme en question.', en: 'Make a question.' },
      items: [
        { prompt: 'The party was fun.', answers: ['Was the party fun?'] },
        { prompt: 'You were at work.', answers: ['Were you at work?'] },
        { prompt: 'Your parents were angry.', answers: ['Were your parents angry?'] },
        { prompt: 'It was cold.', answers: ['Was it cold?'] },
        { prompt: 'He was your teacher.', answers: ['Was he your teacher?'] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'We was at the beach.', answers: ['We were at the beach.'] },
        { prompt: 'I were very happy.', answers: ['I was very happy.'] },
        { prompt: 'Where you were yesterday?', answers: ['Where were you yesterday?'] },
        { prompt: 'The children wasn’t tired.', answers: ['The children weren’t tired.'] },
        { prompt: 'Did you be at home?', answers: ['Were you at home?'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'J’étais fatigué.', answers: ['I was tired.'] },
        { prompt: 'Où étiez-vous ?', answers: ['Where were you?'] },
        { prompt: 'Le repas était délicieux.', answers: ['The meal was delicious.', 'The food was delicious.'] },
        { prompt: 'Ils n’étaient pas contents.', answers: ['They weren’t happy.', 'They weren’t pleased.'] },
        { prompt: 'Est-ce que c’était cher ?', answers: ['Was it expensive?'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque question à sa réponse.', en: 'Match each question with its answer.' },
      pairs: [
        ['Was it a good film?', 'Yes, it was great.'],
        ['Where were you?', 'At the library.'],
        ['Were they late?', 'No, they weren’t.'],
        ['Why were you angry?', 'Because he lied.'],
        ['How was your holiday?', 'Wonderful, thanks.'],
      ],
    },
  ],
})
