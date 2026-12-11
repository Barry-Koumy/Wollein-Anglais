import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 54,
  title: 'To pour exprimer le but',
  titleEn: 'To for purpose',
  summary: {
    fr: 'Expliquer pourquoi on fait quelque chose : I went to the shop to buy bread.',
    en: 'to + base to say why: I went to the shop to buy bread.',
  },
  lesson: [
    {
      title: 'To = « pour »',
      titleEn: 'to = in order to',
      fr: 'Pour dire pourquoi on fait quelque chose, on utilise simplement to + verbe de base. On ne dit pas « for + verbe ».\n• I went to the bakery to buy some bread. (et non « for buy »)\n• She’s saving money to buy a car.',
      en: 'to + base explains the purpose: I went out to buy bread (not “for buy”).',
      examples: [
        { en: 'We got up early to catch the first train.', fr: 'Nous nous sommes levés tôt pour prendre le premier train.' },
        { en: 'I called the hotel to book a room.', fr: 'J’ai appelé l’hôtel pour réserver une chambre.' },
      ],
    },
    {
      title: 'For + nom',
      titleEn: 'for + noun',
      fr: 'Avant un nom, on utilise for :\n• I went to the shop for some milk.\n• Let’s go out for a walk / for dinner.\nComparer : I went out to get a pizza. / I went out for a pizza.',
      en: 'for + noun: go for a walk, go out for dinner. Compare: to get a pizza / for a pizza.',
      table: [
        ['to + verbe', 'for + nom'],
        ['I came to see you.', 'I came for a visit.'],
        ['She went out to get coffee.', 'She went out for coffee.'],
        ['We stopped to have lunch.', 'We stopped for lunch.'],
      ],
      tableEn: [
        ['to + verb', 'for + noun'],
        ['I came to see you.', 'I came for a visit.'],
        ['She went out to get coffee.', 'She went out for coffee.'],
        ['We stopped to have lunch.', 'We stopped for lunch.'],
      ],
      examples: [{ en: 'What is this button for? — It’s for turning off the alarm.', fr: 'À quoi sert ce bouton ? — À éteindre l’alarme.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis to ou for.', en: 'Choose to or for.' },
      items: [
        { prompt: 'I went to the post office ___ send a parcel.', options: ['to', 'for'], answer: 0 },
        { prompt: 'Let’s go out ___ a drink.', options: ['to', 'for'], answer: 1 },
        { prompt: 'She went to the bank ___ get some money.', options: ['to', 'for'], answer: 0 },
        { prompt: 'We stopped ___ a break.', options: ['to', 'for'], answer: 1 },
        { prompt: 'He’s studying hard ___ pass his exams.', options: ['to', 'for'], answer: 0 },
        { prompt: 'They came to London ___ a holiday.', options: ['to', 'for'], answer: 1 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec to + un verbe : buy, see, learn, catch, ask, wake.', en: 'Complete with to + buy, see, learn, catch, ask, wake.' },
      items: [
        { prompt: 'I’m going to the library ___ ___ a book.', blanks: [['to'], ['borrow', 'get', 'find', 'read']] },
        { prompt: 'She ran ___ ___ the bus.', blanks: [['to'], ['catch']] },
        { prompt: 'I called the doctor ___ ___ for advice.', blanks: [['to'], ['ask']] },
        { prompt: 'He went to Spain ___ ___ Spanish.', blanks: [['to'], ['learn']] },
        { prompt: 'We went to the market ___ ___ some fruit.', blanks: [['to'], ['buy', 'get']] },
        { prompt: 'I set two alarms ___ ___ up on time.', blanks: [['to'], ['wake', 'get']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I came here for see you.', answers: ['I came here to see you.'] },
        { prompt: 'She went out for buy bread.', answers: ['She went out to buy bread.'] },
        { prompt: 'We went to the beach for to swim.', answers: ['We went to the beach to swim.'] },
        { prompt: 'Let’s go out to a walk.', answers: ['Let’s go out for a walk.'] },
        { prompt: 'He works hard for earning money.', answers: ['He works hard to earn money.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['I', 'went', 'out', 'to', 'buy', 'a', 'newspaper.'], fr: 'Je suis sorti pour acheter un journal.' },
        { words: ['She', 'saved', 'money', 'to', 'travel.'], fr: 'Elle a économisé de l’argent pour voyager.' },
        { words: ['Let’s', 'go', 'out', 'for', 'dinner.'], fr: 'Allons dîner dehors.' },
        { words: ['We', 'phoned', 'to', 'book', 'a', 'table.'], fr: 'Nous avons téléphoné pour réserver une table.' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Je suis venu pour t’aider.', answers: ['I came to help you.', 'I have come to help you.'] },
        { prompt: 'Elle apprend l’anglais pour voyager.', answers: ['She is learning English to travel.', 'She learns English to travel.'] },
        { prompt: 'Allons faire une promenade.', answers: ['Let’s go for a walk.'] },
        { prompt: 'Il est allé à la banque pour retirer de l’argent.', answers: ['He went to the bank to get some money.', 'He went to the bank to withdraw money.', 'He went to the bank to get money.', 'He went to the bank to withdraw some money.'] },
      ],
    },
  ],
})
