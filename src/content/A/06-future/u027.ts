import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 27,
  title: 'Will / shall (1)',
  titleEn: 'Will / shall (1)',
  summary: {
    fr: 'Décider sur le moment, proposer, promettre : I’ll help you. Shall I open the window?',
    en: 'will for instant decisions, offers and promises; shall I / shall we for suggestions.',
  },
  lesson: [
    {
      title: 'Will + verbe de base',
      titleEn: 'will + base verb',
      fr: 'will (forme courte ’ll) + verbe de base, pour toutes les personnes. Négation : won’t (= will not).\nOn l’utilise pour une décision prise au moment où l’on parle :\n• The phone’s ringing. — I’ll answer it!\n• I’m cold. — I’ll close the window.',
      en: 'will (’ll) + base verb; negative won’t. Use it for decisions made at the moment of speaking.',
      examples: [
        { en: 'I think I’ll have the chicken, please.', fr: 'Je crois que je vais prendre le poulet, s’il vous plaît.' },
        { en: 'It’s late. I won’t stay long.', fr: 'Il est tard. Je ne vais pas rester longtemps.' },
      ],
    },
    {
      title: 'Offrir, promettre, accepter, refuser',
      titleEn: 'Offers, promises, agreeing, refusing',
      fr: '• Proposer son aide : I’ll carry your bag.\n• Promettre : I’ll call you tonight, I promise. / I won’t tell anyone.\n• Refuser : The door won’t open. (= elle refuse de s’ouvrir)',
      en: 'Offers (I’ll help), promises (I won’t tell anyone), refusals (The car won’t start).',
      examples: [{ en: 'Don’t worry, I’ll pay you back tomorrow.', fr: 'Ne t’inquiète pas, je te rembourserai demain.' }],
    },
    {
      title: 'Shall I… ? / Shall we… ?',
      titleEn: 'Shall I…? / Shall we…?',
      fr: 'shall s’emploie surtout dans des questions avec I ou we pour proposer quelque chose ou demander l’avis de l’autre.\n• Shall I help you? → Je t’aide ?\n• Shall we go to the beach? → On va à la plage ?\n• What shall we do tonight? → Qu’est-ce qu’on fait ce soir ?',
      en: 'Shall I…? (offer) / Shall we…? (suggestion) / What shall we do?',
      examples: [{ en: 'It’s hot in here. Shall I open the window?', fr: 'Il fait chaud ici. J’ouvre la fenêtre ?' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Complète avec ’ll + un verbe de la liste : get, answer, lend, help, call, have.', en: 'Complete with ’ll + one of the verbs: get, answer, lend, help, call, have.' },
      items: [
        { prompt: 'Somebody’s at the door. — I ___ it.', blanks: [['’ll get', 'will get', '’ll answer', 'will answer']] },
        { prompt: 'I haven’t got any money. — Don’t worry, I ___ you some.', blanks: [['’ll lend', 'will lend']] },
        { prompt: 'This box is very heavy. — I ___ you.', blanks: [['’ll help', 'will help']] },
        { prompt: 'What would you like to drink? — I ___ an orange juice, please.', blanks: [['’ll have', 'will have']] },
        { prompt: 'I can’t talk now. I ___ you later.', blanks: [['’ll call', 'will call']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne réponse.', en: 'Choose the correct answer.' },
      items: [
        { prompt: 'It’s dark in here. — ___ turn on the light?', options: ['Will I', 'Shall I', 'Do I'], answer: 1 },
        { prompt: 'I promise I ___ be late again.', options: ['won’t', 'don’t', 'shan’t not'], answer: 0 },
        { prompt: 'Where ___ we go for dinner?', options: ['shall', 'will', 'do'], answer: 0 },
        { prompt: 'My car ___ start. Can you help me?', options: ['doesn’t', 'won’t', 'isn’t'], answer: 1, explain: 'won’t = refuse de… (ici : ne veut pas démarrer).', explainEn: 'won’t = refuses to (the car won’t start).' },
        { prompt: 'Which one do you want? — I ___ the blue one.', options: ['take', '’ll take', '’m taking'], answer: 1 },
        { prompt: 'I’m thirsty. — I ___ you a glass of water.', options: ['’ll get', 'get', '’m getting'], answer: 0 },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['Shall', 'we', 'take', 'a', 'taxi?'], fr: 'On prend un taxi ?' },
        { words: ['I’ll', 'send', 'you', 'the', 'photos.'], fr: 'Je t’enverrai les photos.' },
        { words: ['I', 'won’t', 'forget', 'your', 'birthday.'], fr: 'Je n’oublierai pas ton anniversaire.' },
        { words: ['What', 'shall', 'I', 'cook', 'tonight?'], fr: 'Qu’est-ce que je cuisine ce soir ?' },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I will to help you.', answers: ['I will help you.'] },
        { prompt: 'She wills come tomorrow.', answers: ['She will come tomorrow.'] },
        { prompt: 'I don’t will tell anyone.', answers: ['I won’t tell anyone.'] },
        { prompt: 'Shall we going to the park?', answers: ['Shall we go to the park?'] },
        { prompt: 'The phone is ringing. — I answer it!', answers: ['The phone is ringing. — I’ll answer it!'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Je t’aide ?', answers: ['Shall I help you?'] },
        { prompt: 'Je t’appellerai demain.', answers: ['I will call you tomorrow.', 'I will phone you tomorrow.'] },
        { prompt: 'On va au cinéma ?', answers: ['Shall we go to the cinema?', 'Shall we go to the movies?'] },
        { prompt: 'Je ne dirai rien.', answers: ['I won’t say anything.', 'I won’t tell anyone.', 'I will say nothing.'] },
        { prompt: 'La porte ne veut pas s’ouvrir.', answers: ['The door won’t open.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque situation à la bonne réaction.', en: 'Match each situation with the right reaction.' },
      pairs: [
        ['I’ve left my wallet at home.', 'Don’t worry, I’ll pay.'],
        ['It’s cold in here.', 'Shall I close the window?'],
        ['This is a secret.', 'I won’t tell anybody.'],
        ['What shall we do tonight?', 'Let’s watch a film.'],
        ['I need a lift to the station.', 'I’ll drive you.'],
      ],
    },
  ],
})
