import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 40,
  title: 'Réponses courtes : I am, I don’t…',
  titleEn: 'Short answers: I am, I don’t…',
  summary: {
    fr: 'Répondre sans répéter tout le verbe : Are you tired? — Yes, I am. Do you smoke? — No, I don’t.',
    en: 'Using auxiliaries to avoid repeating the whole verb.',
  },
  lesson: [
    {
      title: 'On reprend l’auxiliaire',
      titleEn: 'Repeat only the auxiliary',
      fr: 'Pour éviter de répéter toute la phrase, l’anglais reprend seulement l’auxiliaire (be, have, do, can, will…).\n• Are you French? — Yes, I am.\n• Have you finished? — No, I haven’t.\n• Can she swim? — Yes, she can.\n• Do you like it? — Yes, I do.\nOn ne contracte pas dans une réponse affirmative : Yes, I am (et non « Yes, I’m »).',
      en: 'Short answers repeat the auxiliary: Yes, I am. / No, I haven’t. / Yes, she can. / Yes, I do.',
      table: [
        ['Question', 'Oui', 'Non'],
        ['Is it ready?', 'Yes, it is.', 'No, it isn’t.'],
        ['Did they call?', 'Yes, they did.', 'No, they didn’t.'],
        ['Will you come?', 'Yes, I will.', 'No, I won’t.'],
        ['Has he left?', 'Yes, he has.', 'No, he hasn’t.'],
      ],
      tableEn: [
        ['Question', 'Yes', 'No'],
        ['Is it ready?', 'Yes, it is.', 'No, it isn’t.'],
        ['Did they call?', 'Yes, they did.', 'No, they didn’t.'],
        ['Will you come?', 'Yes, I will.', 'No, I won’t.'],
        ['Has he left?', 'Yes, he has.', 'No, he hasn’t.'],
      ],
      examples: [{ en: 'You don’t like jazz, do you? — Actually, I do!', fr: 'Tu n’aimes pas le jazz, n’est-ce pas ? — En fait, si !' }],
    },
    {
      title: 'Aussi après une phrase',
      titleEn: 'Also after a statement',
      fr: 'On utilise la même technique pour ne pas répéter un verbe :\n• I haven’t seen the film, but my sister has.\n• She can’t drive, but I can.\n• I like tea. — I don’t.',
      en: 'Use an auxiliary to avoid repetition: I can’t swim, but my brother can.',
      examples: [{ en: 'I wasn’t tired, but the children were.', fr: 'Je n’étais pas fatigué, mais les enfants, si.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne réponse courte.', en: 'Choose the correct short answer.' },
      items: [
        { prompt: 'Do you speak Italian? — No, ___', options: ['I don’t.', 'I’m not.', 'I can’t speak.'], answer: 0 },
        { prompt: 'Is your brother at home? — Yes, ___', options: ['he’s.', 'he is.', 'he does.'], answer: 1 },
        { prompt: 'Have you got a pen? — Yes, ___', options: ['I have.', 'I do.', 'I’ve.'], answer: 0 },
        { prompt: 'Can you help me? — Of course ___', options: ['I do.', 'I can.', 'I am.'], answer: 1 },
        { prompt: 'Did they enjoy the trip? — Yes, ___', options: ['they were.', 'they did.', 'they enjoyed.'], answer: 1 },
        { prompt: 'Will you be home late? — No, ___', options: ['I won’t.', 'I don’t.', 'I’m not.'], answer: 0 },
        { prompt: 'Were you at the meeting? — No, ___', options: ['I didn’t.', 'I wasn’t.', 'I weren’t.'], answer: 1 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec l’auxiliaire qui convient.', en: 'Complete with the right auxiliary.' },
      items: [
        { prompt: 'I don’t like horror films, but my friends ___.', blanks: [['do']] },
        { prompt: 'She can play chess, but her brother ___.', blanks: [['can’t', 'cannot']] },
        { prompt: 'I haven’t been to Rome, but my parents ___.', blanks: [['have']] },
        { prompt: 'He wasn’t at school yesterday, but his sister ___.', blanks: [['was']] },
        { prompt: 'We didn’t see the accident, but our neighbours ___.', blanks: [['did']] },
        { prompt: 'I’m not hungry, but Tom ___.', blanks: [['is']] },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Réponds par une réponse courte (oui = yes, non = no).', en: 'Give a short answer.' },
      items: [
        { prompt: 'Are they from Canada? (oui) — Yes, ___ ___.', blanks: [['they'], ['are']] },
        { prompt: 'Does he play the piano? (non) — No, ___ ___.', blanks: [['he'], ['doesn’t', 'does not']] },
        { prompt: 'Have you ever been to Wales? (non) — No, ___ ___.', blanks: [['I'], ['haven’t', 'have not']] },
        { prompt: 'Was the hotel nice? (oui) — Yes, ___ ___.', blanks: [['it'], ['was']] },
        { prompt: 'Can your dog swim? (oui) — Yes, ___ ___.', blanks: [['it', 'he', 'she'], ['can']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'Is it ready? — Yes, it does.', answers: ['Is it ready? — Yes, it is.'] },
        { prompt: 'Does she work here? — Yes, she works.', answers: ['Does she work here? — Yes, she does.'] },
        { prompt: 'Have you eaten? — No, I didn’t.', answers: ['Have you eaten? — No, I haven’t.'] },
        { prompt: 'I can’t swim, but my sister does.', answers: ['I can’t swim, but my sister can.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais (réponses courtes).', en: 'Translate into English.' },
      items: [
        { prompt: 'Tu es prêt ? — Oui.', answers: ['Are you ready? — Yes, I am.', 'Are you ready? Yes, I am.'] },
        { prompt: 'Tu as faim ? — Non.', answers: ['Are you hungry? — No, I’m not.', 'Are you hungry? No, I’m not.', 'Are you hungry? — No, I am not.'] },
        { prompt: 'Elle a appelé ? — Oui.', answers: ['Did she call? — Yes, she did.', 'Did she call? Yes, she did.', 'Has she called? — Yes, she has.'] },
        { prompt: 'Je n’aime pas le café, mais ma femme, si.', answers: ['I don’t like coffee, but my wife does.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque question à sa réponse courte.', en: 'Match each question with its short answer.' },
      pairs: [
        ['Is it raining?', 'No, it isn’t.'],
        ['Do you like it?', 'Yes, I do.'],
        ['Has she finished?', 'Yes, she has.'],
        ['Can they come?', 'No, they can’t.'],
        ['Did he win?', 'Yes, he did.'],
        ['Will it be expensive?', 'No, it won’t.'],
      ],
    },
  ],
})
