import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 32,
  title: 'Should',
  titleEn: 'Should',
  summary: {
    fr: 'Donner un conseil ou une opinion : You should see a doctor.',
    en: 'should for advice and opinions.',
  },
  lesson: [
    {
      title: 'Should = « devrait », un conseil',
      titleEn: 'should = advice',
      fr: 'should + verbe de base sert à conseiller ou à dire ce qui est une bonne idée. C’est moins fort que must. Négation : shouldn’t.\n• You should drink more water.\n• You shouldn’t work so hard.\n• Should I call him? → Est-ce que je devrais l’appeler ?',
      en: 'should + base verb = it’s a good idea. shouldn’t = it’s a bad idea.',
      examples: [
        { en: 'You look tired. You should go to bed.', fr: 'Tu as l’air fatigué. Tu devrais aller te coucher.' },
        { en: 'Children shouldn’t eat too much sugar.', fr: 'Les enfants ne devraient pas manger trop de sucre.' },
      ],
    },
    {
      title: 'I think… / I don’t think… should',
      titleEn: 'I think / I don’t think + should',
      fr: 'On adoucit souvent le conseil avec I think ou I don’t think.\n• I think you should apologise.\n• I don’t think you should buy it. (plus naturel que « I think you shouldn’t »)\nPour demander un avis : What should I do? / Do you think I should…?',
      en: 'I think you should… / I don’t think you should… / What should I do?',
      examples: [{ en: 'Do you think I should take the job?', fr: 'Tu penses que je devrais accepter le poste ?' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis le conseil logique.', en: 'Choose the logical advice.' },
      items: [
        { prompt: 'I have a terrible toothache.', options: ['You should see a dentist.', 'You should eat more sweets.'], answer: 0 },
        { prompt: 'I’m always tired.', options: ['You should go to bed earlier.', 'You should drink more coffee at night.'], answer: 0 },
        { prompt: 'My English isn’t very good.', options: ['You should practise every day.', 'You shouldn’t speak English.'], answer: 0 },
        { prompt: 'It’s very icy outside.', options: ['You shouldn’t drive fast.', 'You should drive fast.'], answer: 0 },
        { prompt: 'I lost my bank card.', options: ['You should call your bank.', 'You shouldn’t tell anyone.'], answer: 0 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec should ou shouldn’t.', en: 'Complete with should or shouldn’t.' },
      items: [
        { prompt: 'You ___ eat so much fast food. It’s not healthy.', blanks: [['shouldn’t', 'should not']] },
        { prompt: 'We ___ leave now if we want to catch the train.', blanks: [['should']] },
        { prompt: 'People ___ use their phones while driving.', blanks: [['shouldn’t', 'should not']] },
        { prompt: 'You ___ try this cake. It’s delicious!', blanks: [['should']] },
        { prompt: 'He ___ be so rude to his parents.', blanks: [['shouldn’t', 'should not']] },
        { prompt: 'What time ___ we meet?', blanks: [['should']] },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Réécris en commençant par I don’t think…', en: 'Rewrite starting with I don’t think…' },
      items: [
        { prompt: 'I think you shouldn’t go.', answers: ['I don’t think you should go.'] },
        { prompt: 'I think she shouldn’t buy that dress.', answers: ['I don’t think she should buy that dress.'] },
        { prompt: 'I think we shouldn’t wait.', answers: ['I don’t think we should wait.'] },
        { prompt: 'I think they shouldn’t move.', answers: ['I don’t think they should move.'] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'You should to rest.', answers: ['You should rest.'] },
        { prompt: 'She shoulds call him.', answers: ['She should call him.'] },
        { prompt: 'Do I should go?', answers: ['Should I go?'] },
        { prompt: 'You don’t should worry.', answers: ['You shouldn’t worry.'] },
        { prompt: 'What I should do?', answers: ['What should I do?'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Tu devrais te reposer.', answers: ['You should rest.', 'You should have a rest.'] },
        { prompt: 'Tu ne devrais pas fumer.', answers: ['You shouldn’t smoke.'] },
        { prompt: 'Qu’est-ce que je devrais faire ?', answers: ['What should I do?'] },
        { prompt: 'Je pense que tu devrais l’appeler.', answers: ['I think you should call him.', 'I think you should call her.', 'I think you should phone him.', 'I think you should phone her.'] },
        { prompt: 'Nous devrions partir.', answers: ['We should go.', 'We should leave.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque problème à un conseil.', en: 'Match each problem with some advice.' },
      pairs: [
        ['I can’t sleep.', 'You shouldn’t drink coffee in the evening.'],
        ['I’ve got a cold.', 'You should stay in bed.'],
        ['I’m bored.', 'You should find a hobby.'],
        ['My room is a mess.', 'You should tidy it.'],
        ['I always forget things.', 'You should write a list.'],
      ],
    },
  ],
})
