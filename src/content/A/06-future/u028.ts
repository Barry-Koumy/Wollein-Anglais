import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 28,
  title: 'Will / shall (2)',
  titleEn: 'Will / shall (2)',
  summary: {
    fr: 'Faire des prédictions et parler de l’avenir : I think it will be a good year.',
    en: 'will for predictions and future facts.',
  },
  lesson: [
    {
      title: 'Prédire l’avenir',
      titleEn: 'Predicting the future',
      fr: 'On utilise will pour dire ce qu’on pense ou ce qu’on sait de l’avenir. On l’accompagne souvent de I think, I’m sure, probably, I don’t think…\n• I think it will snow tonight.\n• She’ll probably be late.\n• I don’t think he’ll come. (plus naturel que « I think he won’t come »)',
      en: 'will for predictions and opinions about the future: I think…, I’m sure…, probably…',
      examples: [
        { en: 'Don’t worry, you’ll pass the exam.', fr: 'Ne t’inquiète pas, tu réussiras l’examen.' },
        { en: 'In 2050, most cars will be electric.', fr: 'En 2050, la plupart des voitures seront électriques.' },
      ],
    },
    {
      title: 'Will ou présent continu / going to ?',
      titleEn: 'will or present continuous / going to?',
      fr: 'Pour un projet déjà décidé ou organisé, on n’utilise pas will :\n• I’m going to visit Rome. / I’m visiting Rome next week. (projet)\n• I think I’ll visit Rome one day. (idée, prédiction, décision soudaine)',
      en: 'Use going to / present continuous for plans already made; will for predictions and sudden decisions.',
      table: [
        ['Situation', 'Forme', 'Exemple'],
        ['Décision sur le moment', 'will', 'I’ll have a coffee.'],
        ['Intention déjà décidée', 'going to', 'I’m going to buy a car.'],
        ['Rendez-vous organisé', 'présent continu', 'I’m meeting Jo at six.'],
        ['Opinion sur l’avenir', 'will', 'You’ll love it.'],
      ],
      tableEn: [
        ['Situation', 'Form', 'Example'],
        ['Decision now', 'will', 'I’ll have a coffee.'],
        ['Intention already decided', 'going to', 'I’m going to buy a car.'],
        ['Arrangement', 'present continuous', 'I’m meeting Jo at six.'],
        ['Opinion about the future', 'will', 'You’ll love it.'],
      ],
      examples: [{ en: 'Where will you be this time next year?', fr: 'Où seras-tu à cette époque l’année prochaine ?' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Complète avec will (’ll) ou won’t et le verbe.', en: 'Complete with will (’ll) or won’t and the verb.' },
      items: [
        { prompt: 'Take an umbrella. It ___ (rain) later.', blanks: [['’ll rain', 'will rain']] },
        { prompt: 'I’m sure you ___ (like) this restaurant.', blanks: [['’ll like', 'will like']] },
        { prompt: 'Don’t tell him. He ___ (not / understand).', blanks: [['won’t understand', 'will not understand']] },
        { prompt: 'She ___ (be) 30 next month.', blanks: [['’ll be', 'will be']] },
        { prompt: 'I don’t think they ___ (win).', blanks: [['’ll win', 'will win']] },
        { prompt: 'It’s a long trip. We ___ (not / arrive) before midnight.', blanks: [['won’t arrive', 'will not arrive']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la forme la plus naturelle.', en: 'Choose the most natural form.' },
      items: [
        { prompt: 'I’ve already decided: I ___ a new phone.', options: ['’ll buy', '’m going to buy'], answer: 1 },
        { prompt: 'Do you think it ___ cold tomorrow?', options: ['will be', 'is being'], answer: 0 },
        { prompt: 'I ___ my aunt on Sunday. It’s all organised.', options: ['’ll visit', '’m visiting'], answer: 1 },
        { prompt: 'Robots ___ many jobs in the future.', options: ['will do', 'are doing'], answer: 0 },
        { prompt: 'I ___ he’ll come.', options: ['don’t think', 'think not'], answer: 0 },
        { prompt: 'Sorry, I can’t come tonight. I ___ late.', options: ['’ll work', '’m working'], answer: 1 },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Transforme en question avec will.', en: 'Make a question with will.' },
      items: [
        { prompt: 'You will be at home tonight.', answers: ['Will you be at home tonight?'] },
        { prompt: 'She will pass the test.', answers: ['Will she pass the test?'] },
        { prompt: 'It will be expensive.', answers: ['Will it be expensive?'] },
        { prompt: 'They will arrive on time.', answers: ['Will they arrive on time?'] },
        { prompt: 'The shop will be open.', answers: ['Will the shop be open?'] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I think it will raining tomorrow.', answers: ['I think it will rain tomorrow.'] },
        { prompt: 'She will be arrive soon.', answers: ['She will arrive soon.'] },
        { prompt: 'Will you to come?', answers: ['Will you come?'] },
        { prompt: 'I think he won’t come.', answers: ['I don’t think he will come.'] },
        { prompt: 'They willn’t be happy.', answers: ['They won’t be happy.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Je pense qu’il fera beau demain.', answers: ['I think it will be nice tomorrow.', 'I think the weather will be nice tomorrow.', 'I think it will be sunny tomorrow.', 'I think it will be fine tomorrow.'] },
        { prompt: 'Tu vas adorer ce livre.', answers: ['You will love this book.', 'You will love that book.'] },
        { prompt: 'Je ne pense pas qu’elle viendra.', answers: ['I don’t think she will come.'] },
        { prompt: 'Seras-tu là demain ?', answers: ['Will you be there tomorrow?', 'Will you be here tomorrow?'] },
      ],
    },
  ],
})
