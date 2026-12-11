import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 31,
  title: 'Must, mustn’t, don’t need to',
  titleEn: 'Must, mustn’t, don’t need to',
  summary: {
    fr: 'Exprimer l’obligation (must), l’interdiction (mustn’t) et l’absence d’obligation (don’t need to).',
    en: 'must (necessary), mustn’t (forbidden), don’t need to (not necessary).',
  },
  lesson: [
    {
      title: 'Must = il faut',
      titleEn: 'must = it is necessary',
      fr: 'must + verbe de base exprime une obligation ou quelque chose de très important, souvent selon l’avis de celui qui parle.\n• I must call my mum tonight.\n• You must see this film, it’s brilliant!\nAu passé, on utilise had to : I had to work late yesterday.',
      en: 'must + base verb = it is necessary / very important. Past: had to.',
      examples: [{ en: 'Passengers must wear a seat belt.', fr: 'Les passagers doivent porter une ceinture.' }],
    },
    {
      title: 'Mustn’t = interdiction',
      titleEn: 'mustn’t = don’t do it',
      fr: 'mustn’t (= must not) signifie qu’il ne faut surtout pas faire quelque chose : c’est interdit ou dangereux.\n• You mustn’t touch that wire.\n• We mustn’t be late.',
      en: 'mustn’t = it is forbidden / a bad idea. You mustn’t touch it.',
      examples: [{ en: 'You mustn’t tell anyone. It’s a secret.', fr: 'Tu ne dois le dire à personne. C’est un secret.' }],
    },
    {
      title: 'Don’t need to = pas besoin',
      titleEn: 'don’t need to = not necessary',
      fr: 'Attention : mustn’t ne veut pas dire « pas besoin de ». Pour dire qu’une chose n’est pas nécessaire, on utilise don’t need to (ou needn’t).\n• You don’t need to come. → Tu n’as pas besoin de venir (mais tu peux).\n• You mustn’t come. → Tu ne dois pas venir (c’est interdit).',
      en: 'don’t need to / needn’t = not necessary (but you can). Very different from mustn’t.',
      table: [
        ['Forme', 'Sens', 'Exemple'],
        ['must', 'c’est nécessaire', 'You must show your passport.'],
        ['mustn’t', 'c’est interdit', 'You mustn’t smoke here.'],
        ['don’t need to', 'ce n’est pas nécessaire', 'You don’t need to pay. It’s free.'],
      ],
      tableEn: [
        ['Form', 'Meaning', 'Example'],
        ['must', 'it’s necessary', 'You must show your passport.'],
        ['mustn’t', 'it’s forbidden', 'You mustn’t smoke here.'],
        ['don’t need to', 'it isn’t necessary', 'You don’t need to pay. It’s free.'],
      ],
      examples: [{ en: 'We don’t need to hurry. We have plenty of time.', fr: 'Pas besoin de se dépêcher. Nous avons tout notre temps.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis must, mustn’t ou don’t need to.', en: 'Choose must, mustn’t or don’t need to.' },
      items: [
        { prompt: 'You ___ cross the road when the light is red.', options: ['must', 'mustn’t', 'don’t need to'], answer: 1 },
        { prompt: 'It’s Sunday tomorrow. I ___ get up early.', options: ['must', 'mustn’t', 'don’t need to'], answer: 2 },
        { prompt: 'I ___ remember to buy bread.', options: ['must', 'mustn’t', 'don’t need to'], answer: 0 },
        { prompt: 'You ___ bring food. There will be plenty.', options: ['must', 'mustn’t', 'don’t need to'], answer: 2 },
        { prompt: 'Students ___ use their phones during the exam.', options: ['must', 'mustn’t', 'don’t need to'], answer: 1 },
        { prompt: 'This medicine is strong. You ___ take more than two a day.', options: ['must', 'mustn’t', 'don’t need to'], answer: 1 },
        { prompt: 'You ___ book. There are always free tables.', options: ['must', 'mustn’t', 'don’t need to'], answer: 2 },
        { prompt: 'I ___ study harder or I’ll fail.', options: ['must', 'mustn’t', 'don’t need to'], answer: 0 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec must, mustn’t ou had to.', en: 'Complete with must, mustn’t or had to.' },
      items: [
        { prompt: 'Yesterday I ___ wait two hours at the doctor’s.', blanks: [['had to']] },
        { prompt: 'You ___ forget your passport!', blanks: [['mustn’t', 'must not']] },
        { prompt: 'It’s late. I ___ go now.', blanks: [['must']] },
        { prompt: 'We ___ walk home because there were no buses.', blanks: [['had to']] },
        { prompt: 'You ___ park in front of the gate.', blanks: [['mustn’t', 'must not']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'You must to wear a helmet.', answers: ['You must wear a helmet.'] },
        { prompt: 'She musts finish her work.', answers: ['She must finish her work.'] },
        { prompt: 'Yesterday I must work late.', answers: ['Yesterday I had to work late.'] },
        { prompt: 'You don’t need come.', answers: ['You don’t need to come.', 'You needn’t come.'] },
        { prompt: 'It’s free, so you mustn’t pay.', answers: ['It’s free, so you don’t need to pay.', 'It’s free, so you needn’t pay.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['You', 'mustn’t', 'open', 'this', 'door.'], fr: 'Tu ne dois pas ouvrir cette porte.' },
        { words: ['We', 'don’t', 'need', 'to', 'hurry.'], fr: 'Nous n’avons pas besoin de nous dépêcher.' },
        { words: ['I', 'must', 'buy', 'a', 'present', 'for', 'Mum.'], fr: 'Je dois acheter un cadeau pour maman.' },
        { words: ['She', 'had', 'to', 'leave', 'early.'], fr: 'Elle a dû partir tôt.' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Je dois partir.', answers: ['I must go.', 'I must leave.', 'I have to go.', 'I have to leave.'] },
        { prompt: 'Tu ne dois pas fumer ici.', answers: ['You mustn’t smoke here.'] },
        { prompt: 'Tu n’as pas besoin de venir.', answers: ['You don’t need to come.', 'You needn’t come.'] },
        { prompt: 'J’ai dû attendre.', answers: ['I had to wait.'] },
        { prompt: 'Nous ne devons pas être en retard.', answers: ['We mustn’t be late.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque panneau à son sens.', en: 'Match each sign with its meaning.' },
      pairs: [
        ['NO SMOKING', 'You mustn’t smoke.'],
        ['FREE ENTRY', 'You don’t need to pay.'],
        ['SHOW YOUR TICKET', 'You must show your ticket.'],
        ['DO NOT FEED THE ANIMALS', 'You mustn’t give the animals food.'],
        ['BOOKING NOT REQUIRED', 'You don’t need to book.'],
      ],
    },
  ],
})
