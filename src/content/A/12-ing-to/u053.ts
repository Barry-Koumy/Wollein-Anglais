import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 53,
  title: 'I want you to… / I told you to…',
  titleEn: 'I want you to… / I told you to…',
  summary: {
    fr: 'Exprimer ce qu’on veut que quelqu’un fasse : I want you to stay. She asked me to help.',
    en: 'verb + object + to + base: I want you to stay.',
  },
  lesson: [
    {
      title: 'Verbe + personne + to + base',
      titleEn: 'Verb + person + to + base',
      fr: 'En français on dit « je veux que tu restes ». En anglais, on n’utilise pas « that » ici : on dit I want you to stay.\nStructure : verbe + personne (pronom complément : me, you, him, her, us, them) + to + base.\n• She wants me to help her.\n• Would you like us to come?',
      en: 'want / would like + person + to + base: I want you to stay (not “I want that you stay”).',
      examples: [
        { en: 'My parents want me to study law.', fr: 'Mes parents veulent que j’étudie le droit.' },
        { en: 'Do you want me to drive?', fr: 'Tu veux que je conduise ?' },
      ],
    },
    {
      title: 'Tell, ask, advise, allow…',
      titleEn: 'tell, ask, advise, allow…',
      fr: 'D’autres verbes suivent la même structure : tell, ask, advise, allow, teach, remind, invite, help.\n• The doctor told me to rest.\n• She asked him to wait.\nNégation : not to → I told you not to touch it!',
      en: 'tell / ask / advise / allow / remind + person + (not) to + base.',
      table: [
        ['Paroles', 'Structure'],
        ['“Sit down, please.”', 'She asked me to sit down.'],
        ['“Don’t be late.”', 'He told us not to be late.'],
        ['“You should rest.”', 'The doctor advised me to rest.'],
      ],
      tableEn: [
        ['Words', 'Structure'],
        ['“Sit down, please.”', 'She asked me to sit down.'],
        ['“Don’t be late.”', 'He told us not to be late.'],
        ['“You should rest.”', 'The doctor advised me to rest.'],
      ],
      examples: [{ en: 'Remind me to buy some milk.', fr: 'Rappelle-moi d’acheter du lait.' }],
    },
  ],
  exercises: [
    {
      type: 'transform',
      instruction: { fr: 'Réécris avec la structure verbe + personne + to.', en: 'Rewrite with verb + person + to.' },
      items: [
        { prompt: 'Mum said to me: “Tidy your room.” → Mum told me…', answers: ['Mum told me to tidy my room.'] },
        { prompt: 'I said to Tom: “Please help me.” → I asked Tom…', answers: ['I asked Tom to help me.'] },
        { prompt: 'The teacher said: “Don’t talk.” → The teacher told us…', answers: ['The teacher told us not to talk.'] },
        { prompt: 'She said to him: “Don’t forget.” → She reminded him…', answers: ['She reminded him not to forget.'] },
        { prompt: '“Come to my party,” Lisa said to us. → Lisa invited us…', answers: ['Lisa invited us to come to her party.', 'Lisa invited us to her party.'] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne phrase.', en: 'Choose the correct sentence.' },
      items: [
        { prompt: 'Je veux que tu viennes.', options: ['I want that you come.', 'I want you to come.', 'I want you come.'], answer: 1 },
        { prompt: 'Elle m’a demandé de l’aider.', options: ['She asked me to help her.', 'She asked me help her.', 'She asked to me help her.'], answer: 0 },
        { prompt: 'Il nous a dit de ne pas bouger.', options: ['He told us don’t move.', 'He told us not to move.', 'He said us not move.'], answer: 1 },
        { prompt: 'Tu veux que je t’aide ?', options: ['Do you want I help you?', 'Do you want me to help you?', 'Do you want me help you?'], answer: 1 },
        { prompt: 'Le médecin lui a conseillé de marcher.', options: ['The doctor advised him to walk.', 'The doctor advised him walking.', 'The doctor advised to him walk.'], answer: 0 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec le pronom et to.', en: 'Complete with the pronoun and to.' },
      items: [
        { prompt: 'I’d like ___ ___ meet my parents. (tu)', blanks: [['you'], ['to']] },
        { prompt: 'She told ___ ___ wait outside. (nous)', blanks: [['us'], ['to']] },
        { prompt: 'Do you want ___ ___ call you? (je)', blanks: [['me'], ['to']] },
        { prompt: 'They asked ___ ___ leave. (il)', blanks: [['him'], ['to']] },
        { prompt: 'He told ___ ___ ___ worry. (elle, négatif)', blanks: [['her'], ['not'], ['to']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I want that you stay.', answers: ['I want you to stay.'] },
        { prompt: 'She told me don’t worry.', answers: ['She told me not to worry.'] },
        { prompt: 'He asked me help him.', answers: ['He asked me to help him.'] },
        { prompt: 'My parents want I go to university.', answers: ['My parents want me to go to university.'] },
        { prompt: 'Do you want me opening the window?', answers: ['Do you want me to open the window?'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Je veux que tu m’écoutes.', answers: ['I want you to listen to me.'] },
        { prompt: 'Il m’a demandé de rester.', answers: ['He asked me to stay.'] },
        { prompt: 'Elle nous a dit de ne pas parler.', answers: ['She told us not to talk.', 'She told us not to speak.'] },
        { prompt: 'Rappelle-moi d’appeler Paul.', answers: ['Remind me to call Paul.', 'Remind me to phone Paul.'] },
        { prompt: 'Veux-tu que je vienne ?', answers: ['Do you want me to come?', 'Would you like me to come?'] },
      ],
    },
  ],
})
