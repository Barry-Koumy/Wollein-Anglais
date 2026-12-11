import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 61,
  title: 'Whose ? Pronoms possessifs : mine, yours…',
  titleEn: 'Whose? Possessive pronouns: mine, yours…',
  summary: {
    fr: 'Demander à qui est un objet (Whose is this?) et répondre sans répéter le nom (It’s mine).',
    en: 'Asking Whose…? and answering with mine, yours, his, hers, ours, theirs.',
  },
  lesson: [
    {
      title: 'Les pronoms possessifs',
      titleEn: 'Possessive pronouns',
      fr: 'Le pronom possessif remplace « possessif + nom ». Il s’utilise seul, sans nom après.\n• This is my bag. → This bag is mine.\n• Is that your coat? → Is that coat yours?\nOn ne met jamais the devant : « It’s mine » (et non « the mine »).',
      en: 'Possessive pronouns stand alone: mine, yours, his, hers, ours, theirs. No noun after them, no the before.',
      table: [
        ['Possessif + nom', 'Pronom possessif'],
        ['my book', 'mine'],
        ['your book', 'yours'],
        ['his book', 'his'],
        ['her book', 'hers'],
        ['our book', 'ours'],
        ['their book', 'theirs'],
      ],
      tableEn: [
        ['Possessive + noun', 'Possessive pronoun'],
        ['my book', 'mine'],
        ['your book', 'yours'],
        ['his book', 'his'],
        ['her book', 'hers'],
        ['our book', 'ours'],
        ['their book', 'theirs'],
      ],
      examples: [{ en: 'Their garden is bigger than ours.', fr: 'Leur jardin est plus grand que le nôtre.' }],
    },
    {
      title: 'Whose… ? = À qui… ?',
      titleEn: 'Whose…? = belonging to whom?',
      fr: 'Pour demander à qui appartient quelque chose, on utilise whose, avec ou sans nom.\n• Whose is this umbrella? / Whose umbrella is this? — It’s mine.\n• Whose are these shoes? — They’re Kate’s.\nAttention : whose (à qui) se prononce comme who’s (= who is).',
      en: 'Whose is this? / Whose umbrella is this? — It’s mine / Kate’s. Don’t confuse with who’s (who is).',
      examples: [{ en: 'Whose phone is ringing? — I think it’s yours.', fr: 'À qui est le téléphone qui sonne ? — Je crois que c’est le tien.' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Complète avec le pronom possessif.', en: 'Complete with the possessive pronoun.' },
      items: [
        { prompt: 'This is my seat. → This seat is ___.', blanks: [['mine']] },
        { prompt: 'These are her keys. → These keys are ___.', blanks: [['hers']] },
        { prompt: 'That’s our car. → That car is ___.', blanks: [['ours']] },
        { prompt: 'Is this your pen? → Is this pen ___?', blanks: [['yours']] },
        { prompt: 'Those are their bikes. → Those bikes are ___.', blanks: [['theirs']] },
        { prompt: 'It’s his jacket. → The jacket is ___.', blanks: [['his']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: 'Is this ___ bag?', options: ['your', 'yours'], answer: 0 },
        { prompt: 'No, it isn’t ___.', options: ['my', 'mine'], answer: 1 },
        { prompt: '___ shoes are these?', options: ['Who’s', 'Whose'], answer: 1 },
        { prompt: 'Their house is old, but ___ is new.', options: ['our', 'ours'], answer: 1 },
        { prompt: 'Anna lent me ___ umbrella.', options: ['her', 'hers'], answer: 0 },
        { prompt: '___ that man over there?', options: ['Who’s', 'Whose'], answer: 0 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'This book is the mine.', answers: ['This book is mine.'] },
        { prompt: 'Who’s car is this?', answers: ['Whose car is this?'] },
        { prompt: 'These seats are our.', answers: ['These seats are ours.'] },
        { prompt: 'Is this yours phone?', answers: ['Is this your phone?'] },
        { prompt: 'That coat is her’s.', answers: ['That coat is hers.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['Whose', 'coat', 'is', 'this?'], fr: 'À qui est ce manteau ?' },
        { words: ['I', 'think', 'it’s', 'yours.'], fr: 'Je crois que c’est le tien.' },
        { words: ['Their', 'flat', 'is', 'smaller', 'than', 'ours.'], fr: 'Leur appartement est plus petit que le nôtre.' },
        { words: ['Is', 'this', 'umbrella', 'hers?'], fr: 'Ce parapluie est à elle ?' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'C’est à moi.', answers: ['It’s mine.', 'It is mine.', 'That’s mine.'] },
        { prompt: 'À qui est ce sac ?', answers: ['Whose bag is this?', 'Whose is this bag?', 'Whose bag is that?'] },
        { prompt: 'Ces clés sont à lui.', answers: ['These keys are his.', 'Those keys are his.'] },
        { prompt: 'Le tien est plus beau.', answers: ['Yours is nicer.', 'Yours is more beautiful.', 'Yours is prettier.'] },
        { prompt: 'Cette voiture est à eux.', answers: ['This car is theirs.', 'That car is theirs.'] },
      ],
    },
  ],
})
