import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 55,
  title: 'Go to, go on, go for, go + -ing',
  titleEn: 'Go to, go on, go for, go + -ing',
  summary: {
    fr: 'Les expressions courantes avec go : go to work, go on holiday, go for a walk, go shopping.',
    en: 'Common expressions with go.',
  },
  lesson: [
    {
      title: 'Go to / go on / go for',
      titleEn: 'go to / go on / go for',
      fr: '• go to + lieu : go to school, go to the cinema, go to Paris\n• go on + certains événements : go on holiday, go on a trip, go on a cruise\n• go for + activité courte : go for a walk, go for a swim, go for a coffee, go for a run\nAttention : on dit go home (sans to).',
      en: 'go to + place · go on holiday / a trip · go for a walk / a drink · go home (no to).',
      examples: [
        { en: 'Shall we go for a coffee after class?', fr: 'On va prendre un café après le cours ?' },
        { en: 'They’re going on holiday to Crete.', fr: 'Ils partent en vacances en Crète.' },
      ],
    },
    {
      title: 'Go + -ing pour les activités',
      titleEn: 'go + -ing for activities',
      fr: 'Pour beaucoup d’activités de loisir ou de sport, on utilise go + verbe en -ing :\ngo shopping, go swimming, go skiing, go fishing, go running, go camping, go dancing, go sightseeing.\n• We went skiing in the Alps.\n• Let’s go shopping on Saturday.',
      en: 'go + -ing for activities: go shopping, go swimming, go skiing, go camping.',
      table: [
        ['go to', 'go on', 'go for', 'go + -ing'],
        ['go to bed', 'go on holiday', 'go for a walk', 'go shopping'],
        ['go to work', 'go on a trip', 'go for a swim', 'go swimming'],
        ['go to the gym', 'go on a tour', 'go for a meal', 'go camping'],
      ],
      tableEn: [
        ['go to', 'go on', 'go for', 'go + -ing'],
        ['go to bed', 'go on holiday', 'go for a walk', 'go shopping'],
        ['go to work', 'go on a trip', 'go for a swim', 'go swimming'],
        ['go to the gym', 'go on a tour', 'go for a meal', 'go camping'],
      ],
      examples: [{ en: 'My grandfather goes fishing every Sunday.', fr: 'Mon grand-père va à la pêche tous les dimanches.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis to, on ou for.', en: 'Choose to, on or for.' },
      items: [
        { prompt: 'We’re going ___ holiday next week.', options: ['to', 'on', 'for'], answer: 1 },
        { prompt: 'Let’s go ___ a walk by the river.', options: ['to', 'on', 'for'], answer: 2 },
        { prompt: 'I usually go ___ bed at eleven.', options: ['to', 'on', 'for'], answer: 0 },
        { prompt: 'They went ___ a trip to the mountains.', options: ['to', 'on', 'for'], answer: 1 },
        { prompt: 'Do you want to go ___ a drink?', options: ['to', 'on', 'for'], answer: 2 },
        { prompt: 'She goes ___ the gym three times a week.', options: ['to', 'on', 'for'], answer: 0 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec go + -ing (au bon temps).', en: 'Complete with go + -ing (correct tense).' },
      items: [
        { prompt: 'Last winter we ___ ___ (ski) in Austria.', blanks: [['went'], ['skiing']] },
        { prompt: 'I need new shoes. Let’s ___ ___ (shop).', blanks: [['go'], ['shopping']] },
        { prompt: 'My dad ___ ___ (fish) every weekend.', blanks: [['goes'], ['fishing']] },
        { prompt: 'Are you ___ ___ (swim) this afternoon?', blanks: [['going'], ['swimming']] },
        { prompt: 'We ___ ___ (camp) last summer.', blanks: [['went'], ['camping']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I’m going to home.', answers: ['I’m going home.'] },
        { prompt: 'We went to shopping yesterday.', answers: ['We went shopping yesterday.'] },
        { prompt: 'Let’s go to a walk.', answers: ['Let’s go for a walk.'] },
        { prompt: 'They’re going in holiday.', answers: ['They’re going on holiday.'] },
        { prompt: 'She goes to swim every day.', answers: ['She goes swimming every day.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Je vais au travail en bus.', answers: ['I go to work by bus.'] },
        { prompt: 'Allons faire les courses.', answers: ['Let’s go shopping.'] },
        { prompt: 'Ils sont partis en vacances.', answers: ['They went on holiday.', 'They have gone on holiday.', 'They went on vacation.'] },
        { prompt: 'Nous sommes allés nager.', answers: ['We went swimming.', 'We went for a swim.'] },
        { prompt: 'Je rentre à la maison.', answers: ['I am going home.', 'I go home.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['We', 'went', 'sightseeing', 'in', 'Rome.'], fr: 'Nous avons visité Rome.' },
        { words: ['Let’s', 'go', 'for', 'a', 'pizza', 'tonight.'], fr: 'Allons manger une pizza ce soir.' },
        { words: ['She', 'goes', 'running', 'every', 'morning.'], fr: 'Elle va courir tous les matins.' },
        { words: ['Are', 'you', 'going', 'home', 'now?'], fr: 'Tu rentres chez toi maintenant ?' },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe pour former des expressions.', en: 'Match to make expressions.' },
      pairs: [
        ['go on', 'a cruise'],
        ['go for', 'a run'],
        ['go to', 'the dentist'],
        ['go', 'sightseeing'],
        ['go', 'home'],
      ],
    },
  ],
})
