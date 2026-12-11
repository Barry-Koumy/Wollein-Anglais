import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 38,
  title: 'There was / there has been / there will be',
  titleEn: 'There was / there has been / there will be',
  summary: {
    fr: 'Utiliser « il y a » au passé et au futur : There was a storm. There will be a party.',
    en: 'there in the past, present perfect and future.',
  },
  lesson: [
    {
      title: 'There à tous les temps',
      titleEn: 'there in different tenses',
      fr: 'On change simplement le verbe be :\n• passé : there was / there were → There was a lot of traffic.\n• present perfect : there has been / there have been → There has been an accident.\n• futur : there will be → There will be a meeting on Monday.',
      en: 'there was/were (past), there has/have been (present perfect), there will be (future).',
      table: [
        ['Temps', 'Singulier', 'Pluriel'],
        ['Passé', 'There was a storm.', 'There were many people.'],
        ['Present perfect', 'There has been a change.', 'There have been problems.'],
        ['Futur', 'There will be a test.', 'There will be two tests.'],
      ],
      tableEn: [
        ['Tense', 'Singular', 'Plural'],
        ['Past', 'There was a storm.', 'There were many people.'],
        ['Present perfect', 'There has been a change.', 'There have been problems.'],
        ['Future', 'There will be a test.', 'There will be two tests.'],
      ],
      examples: [
        { en: 'There were no tickets left, so we went home.', fr: 'Il n’y avait plus de billets, alors nous sommes rentrés.' },
        { en: 'There’s been a lot of rain this month.', fr: 'Il a beaucoup plu ce mois-ci.' },
      ],
    },
    {
      title: 'Questions et formes avec un modal',
      titleEn: 'Questions and modal verbs',
      fr: 'Pour la question, on inverse there et le verbe : Was there…? Were there…? Has there been…? Will there be…?\nAvec un modal, la forme reste there + modal + be : There might be a problem. There must be a mistake. There should be more buses.',
      en: 'Questions: Was there…? Will there be…? With modals: there might be, there must be, there should be.',
      examples: [
        { en: 'Will there be food at the party?', fr: 'Y aura-t-il à manger à la fête ?' },
        { en: 'There must be a mistake in the bill.', fr: 'Il doit y avoir une erreur dans l’addition.' },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Complète avec there was ou there were.', en: 'Complete with there was or there were.' },
      items: [
        { prompt: '___ a lot of people at the concert.', blanks: [['There were']] },
        { prompt: '___ a strange noise last night.', blanks: [['There was']] },
        { prompt: '___ no buses because of the strike.', blanks: [['There were']] },
        { prompt: '___ a big tree in our old garden.', blanks: [['There was']] },
        { prompt: '___ any problems?', blanks: [['Were there']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: 'Look! ___ an accident.', options: ['There has been', 'There will be', 'There were'], answer: 0 },
        { prompt: 'I think ___ a lot of traffic tomorrow.', options: ['there was', 'there will be', 'there has been'], answer: 1 },
        { prompt: '___ a party at Tom’s house last Saturday.', options: ['There was', 'There has been', 'There will be'], answer: 0 },
        { prompt: '___ many changes in the town since 2010.', options: ['There were', 'There have been', 'There will be'], answer: 1 },
        { prompt: 'Will there ___ enough food for everyone?', options: ['be', 'is', 'been'], answer: 0 },
        { prompt: '___ any milk in the fridge yesterday?', options: ['Was there', 'Were there', 'Is there'], answer: 0 },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Mets la phrase au passé.', en: 'Put the sentence in the past.' },
      items: [
        { prompt: 'There is a problem with the car.', answers: ['There was a problem with the car.'] },
        { prompt: 'There are ten people in the room.', answers: ['There were ten people in the room.'] },
        { prompt: 'There isn’t any food.', answers: ['There wasn’t any food.'] },
        { prompt: 'Is there a cinema in your town?', answers: ['Was there a cinema in your town?'] },
        { prompt: 'There aren’t many cars.', answers: ['There weren’t many cars.'] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'There was many people.', answers: ['There were many people.'] },
        { prompt: 'There will is a test tomorrow.', answers: ['There will be a test tomorrow.'] },
        { prompt: 'There has been two accidents.', answers: ['There have been two accidents.'] },
        { prompt: 'It was a storm last night.', answers: ['There was a storm last night.'] },
        { prompt: 'Were there a problem?', answers: ['Was there a problem?'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Il y avait beaucoup de bruit.', answers: ['There was a lot of noise.', 'There was lots of noise.'] },
        { prompt: 'Il y aura une fête samedi.', answers: ['There will be a party on Saturday.'] },
        { prompt: 'Il y a eu un accident.', answers: ['There has been an accident.', 'There was an accident.'] },
        { prompt: 'Il n’y avait pas de place.', answers: ['There was no room.', 'There wasn’t any room.', 'There was no space.', 'There wasn’t any space.'] },
        { prompt: 'Y aura-t-il assez de chaises ?', answers: ['Will there be enough chairs?'] },
      ],
    },
  ],
})
