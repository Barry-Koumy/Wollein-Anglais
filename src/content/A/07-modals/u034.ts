import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 34,
  title: 'Would you like… ? / I’d like…',
  titleEn: 'Would you like…? / I’d like…',
  summary: {
    fr: 'Proposer, inviter et demander poliment : Would you like a drink? I’d like a ticket, please.',
    en: 'Polite offers, invitations and requests with would like.',
  },
  lesson: [
    {
      title: 'Would you like… ? pour proposer',
      titleEn: 'Would you like…? for offers',
      fr: 'Would you like + nom ? ou Would you like to + verbe ? sert à proposer ou inviter poliment.\n• Would you like some tea? → Voulez-vous du thé ?\n• Would you like to come to dinner on Friday?\nRéponses : Yes, please. / No, thank you. / I’d love to!',
      en: 'Would you like + noun / to + verb? = polite offer or invitation.',
      examples: [{ en: 'Would you like to dance? — I’d love to!', fr: 'Voulez-vous danser ? — Avec plaisir !' }],
    },
    {
      title: 'I’d like… pour demander',
      titleEn: 'I’d like… for requests',
      fr: 'I’d like (= I would like) est plus poli que I want, notamment au restaurant ou dans un magasin.\n• I’d like a coffee, please.\n• I’d like to book a room.',
      en: 'I’d like = I would like, more polite than I want.',
      examples: [{ en: 'I’d like to speak to the manager, please.', fr: 'J’aimerais parler au responsable, s’il vous plaît.' }],
    },
    {
      title: 'Do you like… ? ou Would you like… ?',
      titleEn: 'Do you like…? or Would you like…?',
      fr: 'Ne pas confondre :\n• Do you like coffee? → Aimes-tu le café ? (en général)\n• Would you like a coffee? → Veux-tu un café ? (maintenant)',
      en: 'Do you like…? = in general. Would you like…? = do you want now?',
      table: [
        ['Question', 'Sens'],
        ['Do you like tennis?', 'Tu aimes le tennis (en général) ?'],
        ['Would you like to play tennis?', 'Tu veux jouer au tennis (maintenant / bientôt) ?'],
      ],
      tableEn: [
        ['Question', 'Meaning'],
        ['Do you like tennis?', 'Is tennis something you enjoy in general?'],
        ['Would you like to play tennis?', 'Do you want to play tennis now or soon?'],
      ],
      examples: [{ en: 'Do you like Thai food? Would you like to try that new restaurant?', fr: 'Tu aimes la cuisine thaïe ? Tu veux essayer ce nouveau restaurant ?' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: '___ a sandwich? — Yes, please.', options: ['Do you like', 'Would you like'], answer: 1 },
        { prompt: '___ cats? — Yes, I love them.', options: ['Do you like', 'Would you like'], answer: 0 },
        { prompt: 'I ___ a table for two, please.', options: ['’d like', 'like'], answer: 0 },
        { prompt: 'Would you like ___ with us?', options: ['come', 'to come', 'coming'], answer: 1 },
        { prompt: 'Would you like to go out tonight? — ___', options: ['I’d love to.', 'Yes, I would like.', 'Yes, I like.'], answer: 0 },
        { prompt: 'What ___ to drink?', options: ['do you like', 'would you like'], answer: 1 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec would like (forme courte si possible) et to si nécessaire.', en: 'Complete with would like, adding to where needed.' },
      items: [
        { prompt: 'I ___ a glass of water, please.', blanks: [['’d like', 'would like']] },
        { prompt: 'She ___ ___ visit Japan one day.', blanks: [['’d like', 'would like'], ['to']] },
        { prompt: '___ you like some more cake?', blanks: [['Would']] },
        { prompt: 'We ___ ___ book a room for two nights.', blanks: [['’d like', 'would like'], ['to']] },
        { prompt: 'Where would you like ___ go?', blanks: [['to']] },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Rends la phrase plus polie avec I’d like.', en: 'Make it more polite with I’d like.' },
      items: [
        { prompt: 'I want a coffee.', answers: ['I’d like a coffee.', 'I would like a coffee.', 'I’d like a coffee, please.'] },
        { prompt: 'I want to pay.', answers: ['I’d like to pay.', 'I would like to pay.', 'I’d like to pay, please.'] },
        { prompt: 'I want the menu.', answers: ['I’d like the menu.', 'I would like the menu.', 'I’d like the menu, please.'] },
        { prompt: 'I want to sit by the window.', answers: ['I’d like to sit by the window.', 'I would like to sit by the window.'] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'Would you like come with me?', answers: ['Would you like to come with me?'] },
        { prompt: 'Do you like a drink?', answers: ['Would you like a drink?'] },
        { prompt: 'I’d like to a sandwich.', answers: ['I’d like a sandwich.'] },
        { prompt: 'Would you like to dance? — Yes, I’d like.', answers: ['Would you like to dance? — Yes, I’d love to.', 'Would you like to dance? — Yes, I’d like to.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Voulez-vous un café ?', answers: ['Would you like a coffee?', 'Would you like some coffee?'] },
        { prompt: 'Je voudrais un billet, s’il vous plaît.', answers: ['I would like a ticket, please.', 'I would like a ticket please.'] },
        { prompt: 'Tu veux venir au cinéma ?', answers: ['Would you like to come to the cinema?', 'Would you like to go to the cinema?', 'Would you like to come to the movies?'] },
        { prompt: 'Aimes-tu le jazz ?', answers: ['Do you like jazz?'] },
        { prompt: 'J’aimerais voyager.', answers: ['I would like to travel.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque question à la bonne réponse.', en: 'Match each question with the right answer.' },
      pairs: [
        ['Would you like some soup?', 'No, thank you. I’m not hungry.'],
        ['Do you like football?', 'Not really. I prefer tennis.'],
        ['Would you like to come to my party?', 'I’d love to!'],
        ['What would you like to eat?', 'The fish, please.'],
        ['Where would you like to sit?', 'Near the window.'],
      ],
    },
  ],
})
