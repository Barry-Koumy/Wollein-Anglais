import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 57,
  title: 'Do et make',
  titleEn: 'Do and make',
  summary: {
    fr: 'Choisir entre do et make, qui se traduisent tous les deux par « faire ».',
    en: 'Choosing between do and make.',
  },
  lesson: [
    {
      title: 'Make = fabriquer, créer',
      titleEn: 'make = create, produce',
      fr: 'make s’utilise quand on crée ou produit quelque chose qui n’existait pas avant.\n• make a cake, make a dress, make coffee, make a film\nEt dans des expressions à retenir : make a mistake, make a noise, make a phone call, make a decision, make friends, make money, make a plan, make the bed.',
      en: 'make = create something: make a cake, make coffee. Also: make a mistake, a noise, a decision, money, friends.',
      examples: [
        { en: 'Be quiet! You’re making too much noise.', fr: 'Silence ! Tu fais trop de bruit.' },
        { en: 'I made a mistake in the address.', fr: 'J’ai fait une erreur dans l’adresse.' },
      ],
    },
    {
      title: 'Do = une activité, un travail',
      titleEn: 'do = an activity, a job',
      fr: 'do s’utilise pour les activités, les tâches et le travail en général :\n• do homework, do the shopping, do the washing-up, do the housework, do an exam, do sport, do exercise, do your best, do someone a favour\nEt avec something / nothing / anything : What are you doing? I didn’t do anything.',
      en: 'do = activities and tasks: do homework, the shopping, the washing-up, exercise, your best. What are you doing?',
      table: [
        ['make', 'do'],
        ['make a cake', 'do the cooking'],
        ['make a mistake', 'do an exercise'],
        ['make a phone call', 'do the shopping'],
        ['make friends', 'do someone a favour'],
        ['make the bed', 'do the housework'],
      ],
      tableEn: [
        ['make', 'do'],
        ['make a cake', 'do the cooking'],
        ['make a mistake', 'do an exercise'],
        ['make a phone call', 'do the shopping'],
        ['make friends', 'do someone a favour'],
        ['make the bed', 'do the housework'],
      ],
      examples: [{ en: 'Can you do me a favour and make some tea?', fr: 'Tu peux me rendre service et faire du thé ?' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis do ou make.', en: 'Choose do or make.' },
      items: [
        { prompt: 'I need to ___ a phone call.', options: ['do', 'make'], answer: 1 },
        { prompt: 'Have you ___ your homework?', options: ['done', 'made'], answer: 0 },
        { prompt: 'She ___ a beautiful cake for my birthday.', options: ['did', 'made'], answer: 1 },
        { prompt: 'Who ___ the shopping in your family?', options: ['does', 'makes'], answer: 0 },
        { prompt: 'Don’t ___ so much noise!', options: ['do', 'make'], answer: 1 },
        { prompt: 'I always ___ my best.', options: ['do', 'make'], answer: 0 },
        { prompt: 'It’s hard to ___ friends in a new city.', options: ['do', 'make'], answer: 1 },
        { prompt: 'You should ___ more exercise.', options: ['do', 'make'], answer: 0 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec la bonne forme de do ou make.', en: 'Complete with the correct form of do or make.' },
      items: [
        { prompt: 'Sorry, I ___ a mistake. (prétérit)', blanks: [['made']] },
        { prompt: 'What are you ___ this weekend?', blanks: [['doing']] },
        { prompt: 'Could you ___ me a favour?', blanks: [['do']] },
        { prompt: 'Have you ___ a decision yet?', blanks: [['made']] },
        { prompt: 'He ___ the washing-up every evening.', blanks: [['does']] },
        { prompt: 'I’m ___ some coffee. Do you want some?', blanks: [['making']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I did a mistake.', answers: ['I made a mistake.'] },
        { prompt: 'She makes her homework after school.', answers: ['She does her homework after school.'] },
        { prompt: 'Can you make me a favour?', answers: ['Can you do me a favour?'] },
        { prompt: 'We did a lot of noise.', answers: ['We made a lot of noise.'] },
        { prompt: 'I don’t like making the housework.', answers: ['I don’t like doing the housework.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Je fais mes devoirs.', answers: ['I am doing my homework.', 'I do my homework.'] },
        { prompt: 'Elle a fait un gâteau.', answers: ['She made a cake.', 'She has made a cake.'] },
        { prompt: 'Qu’est-ce que tu fais ?', answers: ['What are you doing?', 'What do you do?'] },
        { prompt: 'Il fait beaucoup de bruit.', answers: ['He makes a lot of noise.', 'He is making a lot of noise.'] },
        { prompt: 'Nous faisons les courses le samedi.', answers: ['We do the shopping on Saturdays.', 'We do the shopping on Saturday.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque verbe à son complément.', en: 'Match each verb with its noun.' },
      pairs: [
        ['make', 'a decision'],
        ['do', 'the ironing'],
        ['make', 'the bed'],
        ['do', 'a test'],
        ['make', 'an appointment'],
      ],
    },
  ],
})
