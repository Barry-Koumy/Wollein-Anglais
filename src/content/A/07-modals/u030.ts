import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 30,
  title: 'Can et could',
  titleEn: 'Can and could',
  summary: {
    fr: 'Exprimer la capacité, la possibilité et faire des demandes polies : I can swim. Could you help me?',
    en: 'can and could for ability, possibility and polite requests.',
  },
  lesson: [
    {
      title: 'Can = savoir / pouvoir',
      titleEn: 'can = ability and possibility',
      fr: 'can + verbe de base exprime une capacité (« savoir faire ») ou une possibilité (« pouvoir »). Pas de -s, pas de to. Négation : can’t (= cannot). Question : Can you…?\n• She can speak four languages.\n• I can’t come tonight.\n• Can you see the sea from your window?',
      en: 'can + base verb for ability and possibility. Negative: can’t / cannot.',
      examples: [
        { en: 'Can you swim? — Yes, I can.', fr: 'Sais-tu nager ? — Oui.' },
        { en: 'We can’t park here.', fr: 'Nous ne pouvons pas nous garer ici.' },
      ],
    },
    {
      title: 'Could = passé de can',
      titleEn: 'could = past of can',
      fr: 'could est le passé de can pour la capacité générale : When I was five, I could read. Négation : couldn’t.\n• I couldn’t sleep last night because of the noise.',
      en: 'could / couldn’t = past ability: I couldn’t sleep last night.',
      examples: [{ en: 'My grandfather could play the violin.', fr: 'Mon grand-père savait jouer du violon.' }],
    },
    {
      title: 'Demandes et permissions',
      titleEn: 'Requests and permission',
      fr: 'On utilise Can you…? ou, plus poliment, Could you…? pour demander quelque chose. Can I…? / Could I…? sert à demander la permission.\n• Could you open the door, please?\n• Can I use your phone?',
      en: 'Can you / Could you…? (requests, could is more polite). Can I / Could I…? (permission).',
      examples: [{ en: 'Could I have the bill, please?', fr: 'Pourrais-je avoir l’addition, s’il vous plaît ?' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Complète avec can, can’t, could ou couldn’t.', en: 'Complete with can, can’t, could or couldn’t.' },
      items: [
        { prompt: 'I’m sorry, I ___ hear you. Can you speak louder?', blanks: [['can’t', 'cannot']] },
        { prompt: 'When she was young, she ___ run very fast.', blanks: [['could']] },
        { prompt: 'I ___ find my keys yesterday.', blanks: [['couldn’t', 'could not']] },
        { prompt: '___ you help me with this box, please?', blanks: [['Can', 'Could']] },
        { prompt: 'Penguins ___ fly.', blanks: [['can’t', 'cannot']] },
        { prompt: 'My little brother ___ count to a hundred now.', blanks: [['can']] },
        { prompt: 'We ___ go out last night because it was raining.', blanks: [['couldn’t', 'could not']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: 'She can ___ the guitar.', options: ['play', 'plays', 'to play'], answer: 0 },
        { prompt: '___ I sit here?', options: ['Do', 'Can', 'Am'], answer: 1 },
        { prompt: 'He ___ speak Japanese.', options: ['cans', 'can', 'can to'], answer: 1 },
        { prompt: 'I ___ open the jar. It was too tight.', options: ['can’t', 'couldn’t', 'don’t can'], answer: 1 },
        { prompt: 'Could you ___ me the salt?', options: ['pass', 'passing', 'to pass'], answer: 0 },
        { prompt: 'Can you drive? — No, I ___', options: ['don’t.', 'can’t.', 'couldn’t.'], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'She cans swim.', answers: ['She can swim.'] },
        { prompt: 'I can to help you.', answers: ['I can help you.'] },
        { prompt: 'Do you can come?', answers: ['Can you come?'] },
        { prompt: 'He don’t can drive.', answers: ['He can’t drive.'] },
        { prompt: 'Yesterday I can’t sleep.', answers: ['Yesterday I couldn’t sleep.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['Could', 'you', 'call', 'me', 'back?'], fr: 'Pourriez-vous me rappeler ?' },
        { words: ['Can', 'I', 'borrow', 'your', 'pen?'], fr: 'Je peux emprunter ton stylo ?' },
        { words: ['I', 'couldn’t', 'understand', 'the', 'question.'], fr: 'Je n’ai pas pu comprendre la question.' },
        { words: ['She', 'can’t', 'come', 'to', 'the', 'party.'], fr: 'Elle ne peut pas venir à la fête.' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Je sais nager.', answers: ['I can swim.'] },
        { prompt: 'Pourriez-vous m’aider, s’il vous plaît ?', answers: ['Could you help me, please?', 'Could you help me please?', 'Can you help me, please?'] },
        { prompt: 'Je ne pouvais pas dormir.', answers: ['I couldn’t sleep.'] },
        { prompt: 'Est-ce que je peux entrer ?', answers: ['Can I come in?', 'Could I come in?', 'May I come in?'] },
        { prompt: 'Il ne sait pas conduire.', answers: ['He can’t drive.'] },
      ],
    },
  ],
})
