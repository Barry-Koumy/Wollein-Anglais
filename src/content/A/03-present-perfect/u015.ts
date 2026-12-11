import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 15,
  title: 'Present perfect : I have done',
  titleEn: 'Present perfect: I have done',
  summary: {
    fr: 'Parler d’une action passée qui a un résultat maintenant : I’ve lost my keys.',
    en: 'Present perfect: have/has + past participle, for past actions with a present result.',
  },
  lesson: [
    {
      title: 'Former le present perfect',
      titleEn: 'Forming the present perfect',
      fr: 'Le present perfect se forme avec have ou has, suivi du participe passé du verbe.\n• I, you, we, they → have (forme courte : ’ve)\n• he, she, it → has (forme courte : ’s)\nPour les verbes réguliers, le participe passé est identique au prétérit (worked, played). Pour les irréguliers, c’est la 3e colonne de la liste : gone, seen, taken, written…',
      en: 'have/has + past participle. I’ve finished. She’s gone. They haven’t arrived. Has he called?',
      table: [
        ['Affirmatif', 'Négatif', 'Question'],
        ['I’ve finished', 'I haven’t finished', 'Have I finished?'],
        ['she’s finished', 'she hasn’t finished', 'Has she finished?'],
        ['they’ve finished', 'they haven’t finished', 'Have they finished?'],
      ],
      tableEn: [
        ['Affirmative', 'Negative', 'Question'],
        ['I’ve finished', 'I haven’t finished', 'Have I finished?'],
        ['she’s finished', 'she hasn’t finished', 'Has she finished?'],
        ['they’ve finished', 'they haven’t finished', 'Have they finished?'],
      ],
      examples: [
        { en: 'I’ve broken my glasses.', fr: 'J’ai cassé mes lunettes.' },
        { en: 'Has the post arrived?', fr: 'Le courrier est-il arrivé ?' },
      ],
    },
    {
      title: 'Quand l’utiliser ?',
      titleEn: 'When to use it',
      fr: 'On l’utilise quand une action passée a un lien avec le présent : on voit son résultat maintenant. On ne dit pas quand l’action a eu lieu, car c’est le résultat qui compte.\n• I’ve lost my phone. → Je ne l’ai pas en ce moment.\n• She’s cut her hair. → Elle a les cheveux courts maintenant.',
      en: 'Use it for a past action with a result now. The time is not important or not mentioned.',
      examples: [
        { en: 'Someone has eaten my sandwich!', fr: 'Quelqu’un a mangé mon sandwich ! (il n’est plus là)' },
        { en: 'We’ve painted the kitchen. It looks great.', fr: 'Nous avons repeint la cuisine. C’est très beau.' },
        { en: 'The prices have gone up.', fr: 'Les prix ont augmenté.' },
      ],
    },
    {
      title: 'Gone ou been ?',
      titleEn: 'Gone or been?',
      fr: 'He has gone to London : il est parti à Londres et il y est encore.\nHe has been to London : il est allé à Londres et il est revenu.',
      en: 'gone = went and is still there; been = went and came back.',
      examples: [
        { en: 'Where’s Mia? — She’s gone to the shop.', fr: 'Où est Mia ? — Elle est partie au magasin.' },
        { en: 'I’ve been to the dentist. My tooth is fine now.', fr: 'Je suis allé chez le dentiste. Ma dent va bien maintenant.' },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Complète avec have ou has.', en: 'Complete with have or has.' },
      items: [
        { prompt: 'She ___ finished her homework.', blanks: [['has']] },
        { prompt: 'We ___ bought a new car.', blanks: [['have']] },
        { prompt: 'My parents ___ gone out.', blanks: [['have']] },
        { prompt: 'The rain ___ stopped.', blanks: [['has']], explain: 'The rain = it → has.', explainEn: 'The rain = it → has.' },
        { prompt: 'I ___ forgotten his name.', blanks: [['have']] },
        { prompt: '___ you seen my glasses?', blanks: [['have']] },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Mets le verbe au present perfect (forme courte si possible).', en: 'Put the verb in the present perfect.' },
      items: [
        { prompt: 'Oh no! I ___ (lose) my wallet.', blanks: [['’ve lost', 'have lost']] },
        { prompt: 'Look! Tom ___ (cut) his hair.', blanks: [['’s cut', 'has cut']] },
        { prompt: 'The guests ___ (arrive).', blanks: [['have arrived', '’ve arrived']] },
        { prompt: 'She ___ (write) three books.', blanks: [['has written', '’s written']] },
        { prompt: 'We ___ (not / finish) yet.', blanks: [['haven’t finished', 'have not finished']] },
        { prompt: 'He ___ (break) his arm.', blanks: [['has broken', '’s broken']] },
        { prompt: 'I ___ (not / see) that film.', blanks: [['haven’t seen', 'have not seen']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis le bon participe passé.', en: 'Choose the correct past participle.' },
      items: [
        { prompt: 'Have you ___ the news?', options: ['heared', 'heard', 'hear'], answer: 1 },
        { prompt: 'She has ___ a lot of water.', options: ['drank', 'drinked', 'drunk'], answer: 2, explain: 'drink – drank – drunk.', explainEn: 'drink – drank – drunk.' },
        { prompt: 'They have ___ the house.', options: ['sold', 'selled', 'sell'], answer: 0 },
        { prompt: 'I’ve ___ my homework.', options: ['did', 'done', 'do'], answer: 1, explain: 'do – did – done.', explainEn: 'do – did – done.' },
        { prompt: 'Has he ___ the bus?', options: ['took', 'taken', 'take'], answer: 1 },
        { prompt: 'Where’s Paul? — He’s ___ to work.', options: ['been', 'gone', 'went'], answer: 1, explain: 'Il est parti et n’est pas encore revenu → gone.', explainEn: 'He left and hasn’t come back yet → gone.' },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Transforme en question.', en: 'Make a question.' },
      items: [
        { prompt: 'You’ve finished your meal.', answers: ['Have you finished your meal?'] },
        { prompt: 'She has called the doctor.', answers: ['Has she called the doctor?'] },
        { prompt: 'They’ve found the keys.', answers: ['Have they found the keys?'] },
        { prompt: 'The film has started.', answers: ['Has the film started?'] },
        { prompt: 'He’s left the office.', answers: ['Has he left the office?'] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'She have lost her bag.', answers: ['She has lost her bag.'] },
        { prompt: 'I have went to the shop.', answers: ['I have gone to the shop.', 'I have been to the shop.'], explain: 'Après have : le participe passé (gone), pas le prétérit (went).', explainEn: 'After have, use the past participle (gone), not the past simple (went).' },
        { prompt: 'We has eaten.', answers: ['We have eaten.'] },
        { prompt: 'He has broke the window.', answers: ['He has broken the window.'] },
        { prompt: 'They haven’t finish.', answers: ['They haven’t finished.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais (present perfect).', en: 'Translate into English.' },
      items: [
        { prompt: 'J’ai perdu mes clés.', answers: ['I have lost my keys.'] },
        { prompt: 'Elle est partie.', answers: ['She has gone.', 'She has left.', 'She has gone out.'] },
        { prompt: 'Nous n’avons pas fini.', answers: ['We have not finished.'] },
        { prompt: 'As-tu vu mon téléphone ?', answers: ['Have you seen my phone?', 'Have you seen my mobile?'] },
        { prompt: 'Il a cassé la tasse.', answers: ['He has broken the cup.', 'He has broken the mug.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque situation à la phrase qui convient.', en: 'Match each situation with the right sentence.' },
      pairs: [
        ['The floor is wet.', 'Someone has spilt some water.'],
        ['I can’t get into my flat.', 'I’ve lost my keys.'],
        ['Anna looks very different.', 'She’s dyed her hair.'],
        ['There’s no more milk.', 'The children have drunk it all.'],
        ['Max isn’t at his desk.', 'He’s gone home.'],
      ],
    },
  ],
})
