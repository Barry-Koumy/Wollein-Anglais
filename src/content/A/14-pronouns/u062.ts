import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 62,
  title: 'I / me / my / mine',
  titleEn: 'I / me / my / mine',
  summary: {
    fr: 'Révision des quatre familles : pronom sujet, complément, adjectif possessif et pronom possessif.',
    en: 'Review: subject, object, possessive adjective and possessive pronoun.',
  },
  lesson: [
    {
      title: 'Le tableau complet',
      titleEn: 'The complete table',
      fr: 'Chaque personne a quatre formes :\n• sujet (avant le verbe) : I know Tom.\n• complément (après le verbe ou une préposition) : Tom knows me.\n• adjectif possessif (+ nom) : It’s my car.\n• pronom possessif (seul) : The car is mine.',
      en: 'Subject (I), object (me), possessive adjective + noun (my car), possessive pronoun alone (mine).',
      table: [
        ['Sujet', 'Complément', 'Adj. possessif', 'Pronom possessif'],
        ['I', 'me', 'my', 'mine'],
        ['you', 'you', 'your', 'yours'],
        ['he', 'him', 'his', 'his'],
        ['she', 'her', 'her', 'hers'],
        ['we', 'us', 'our', 'ours'],
        ['they', 'them', 'their', 'theirs'],
      ],
      tableEn: [
        ['Subject', 'Object', 'Possessive adj.', 'Possessive pronoun'],
        ['I', 'me', 'my', 'mine'],
        ['you', 'you', 'your', 'yours'],
        ['he', 'him', 'his', 'his'],
        ['she', 'her', 'her', 'hers'],
        ['we', 'us', 'our', 'ours'],
        ['they', 'them', 'their', 'theirs'],
      ],
      examples: [{ en: 'She gave me her number, and I gave her mine.', fr: 'Elle m’a donné son numéro, et je lui ai donné le mien.' }],
    },
    {
      title: 'Comment choisir',
      titleEn: 'How to choose',
      fr: 'Pose-toi deux questions :\n1. Le mot fait-il l’action (sujet) ou la subit-il (complément) ?\n2. Y a-t-il un nom juste après ? Si oui → my, your… Sinon → mine, yours…\n• Is that her bag? — Yes, it’s hers.',
      en: 'Does it do the action (I) or receive it (me)? Is there a noun after it (my) or not (mine)?',
      examples: [{ en: 'We invited them to our party, and they invited us to theirs.', fr: 'Nous les avons invités à notre fête, et ils nous ont invités à la leur.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: 'Do you know Sam? ___ is my cousin.', options: ['He', 'Him', 'His'], answer: 0 },
        { prompt: 'That isn’t my phone. ___ is black.', options: ['My', 'Mine', 'Me'], answer: 1 },
        { prompt: 'Can you lend ___ your pen?', options: ['I', 'me', 'my'], answer: 1 },
        { prompt: 'Lisa and ___ husband live in York.', options: ['she', 'her', 'hers'], answer: 1 },
        { prompt: 'Those aren’t your shoes. They’re ___.', options: ['us', 'our', 'ours'], answer: 2 },
        { prompt: 'The children are in ___ room.', options: ['them', 'their', 'theirs'], answer: 1 },
        { prompt: 'I saw Paul and talked to ___.', options: ['he', 'him', 'his'], answer: 1 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec la forme de la personne entre parenthèses.', en: 'Complete with the right form of the pronoun in brackets.' },
      items: [
        { prompt: 'This is ___ bike. (I)', blanks: [['my']] },
        { prompt: 'The bike is ___. (I)', blanks: [['mine']] },
        { prompt: 'Please wait for ___. (we)', blanks: [['us']] },
        { prompt: 'Is this coat ___? (she)', blanks: [['hers']] },
        { prompt: '___ don’t eat meat. (they)', blanks: [['They']] },
        { prompt: 'I know ___ brother very well. (he)', blanks: [['his']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'Me and my sister are twins.', answers: ['My sister and I are twins.'] },
        { prompt: 'This seat is my.', answers: ['This seat is mine.'] },
        { prompt: 'Give they the money.', answers: ['Give them the money.'] },
        { prompt: 'Is this yours car?', answers: ['Is this your car?'] },
        { prompt: 'Her is a doctor.', answers: ['She is a doctor.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['She', 'lent', 'me', 'her', 'car.'], fr: 'Elle m’a prêté sa voiture.' },
        { words: ['Is', 'this', 'book', 'yours', 'or', 'mine?'], fr: 'Ce livre est à toi ou à moi ?' },
        { words: ['We', 'told', 'them', 'our', 'plans.'], fr: 'Nous leur avons parlé de nos projets.' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Il m’a donné son numéro.', answers: ['He gave me his number.'] },
        { prompt: 'Cette maison est à nous.', answers: ['This house is ours.', 'That house is ours.'] },
        { prompt: 'Elle nous connaît.', answers: ['She knows us.'] },
        { prompt: 'Leur fils est médecin.', answers: ['Their son is a doctor.'] },
      ],
    },
  ],
})
