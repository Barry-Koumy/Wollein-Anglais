import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 26,
  title: 'Be going to',
  titleEn: 'Be going to',
  summary: {
    fr: 'Exprimer une intention (I’m going to learn Spanish) ou une prédiction évidente (It’s going to rain).',
    en: 'going to for intentions and for predictions based on what we can see.',
  },
  lesson: [
    {
      title: 'Une intention, une décision déjà prise',
      titleEn: 'An intention or a decision already made',
      fr: 'am / is / are + going to + verbe de base exprime ce qu’on a l’intention de faire. La décision est déjà prise.\n• I’m going to paint my room this weekend.\n• She’s going to study medicine.\nC’est proche du « futur proche » français (« je vais peindre »).',
      en: 'am/is/are going to + base verb for plans and intentions already decided.',
      table: [
        ['Affirmatif', 'Négatif', 'Question'],
        ['I’m going to try.', 'I’m not going to try.', 'Am I going to try?'],
        ['He’s going to call.', 'He isn’t going to call.', 'Is he going to call?'],
        ['They’re going to win.', 'They aren’t going to win.', 'Are they going to win?'],
      ],
      tableEn: [
        ['Affirmative', 'Negative', 'Question'],
        ['I’m going to try.', 'I’m not going to try.', 'Am I going to try?'],
        ['He’s going to call.', 'He isn’t going to call.', 'Is he going to call?'],
        ['They’re going to win.', 'They aren’t going to win.', 'Are they going to win?'],
      ],
      examples: [{ en: 'What are you going to do after university?', fr: 'Que vas-tu faire après l’université ?' }],
    },
    {
      title: 'Une prédiction évidente',
      titleEn: 'A prediction from what we can see',
      fr: 'On utilise aussi going to quand on voit maintenant que quelque chose va arriver.\n• Look at those clouds. It’s going to rain.\n• Watch out! You’re going to fall!',
      en: 'Use going to when present evidence shows something will happen.',
      examples: [{ en: 'The score is 4–0. They’re going to lose.', fr: 'Le score est de 4 à 0. Ils vont perdre.' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Complète avec be going to.', en: 'Complete with be going to.' },
      items: [
        { prompt: 'I ___ (buy) a new laptop.', blanks: [['’m going to buy', 'am going to buy']] },
        { prompt: 'She ___ (learn) to drive.', blanks: [['’s going to learn', 'is going to learn']] },
        { prompt: 'We ___ (not / tell) anyone.', blanks: [['aren’t going to tell', 'are not going to tell', '’re not going to tell']] },
        { prompt: 'They ___ (move) to the countryside.', blanks: [['’re going to move', 'are going to move']] },
        { prompt: '___ you ___ (invite) Tom?', blanks: [['Are'], ['going to invite']] },
        { prompt: 'It ___ (be) a hot day.', blanks: [['’s going to be', 'is going to be']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la prédiction logique.', en: 'Choose the logical prediction.' },
      items: [
        { prompt: 'The sky is very dark.', options: ['It’s going to rain.', 'It’s going to be sunny.'], answer: 0 },
        { prompt: 'He’s running very fast on the ice.', options: ['He’s going to fall.', 'He’s going to sleep.'], answer: 0 },
        { prompt: 'She hasn’t studied at all.', options: ['She’s going to fail.', 'She’s going to pass easily.'], answer: 0 },
        { prompt: 'The car has no petrol.', options: ['It’s going to stop.', 'It’s going to go faster.'], answer: 0 },
        { prompt: 'I’ve eaten too much cake.', options: ['I’m going to be sick.', 'I’m going to be hungry.'], answer: 0 },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Mets la phrase à la forme négative.', en: 'Make the sentence negative.' },
      items: [
        { prompt: 'I’m going to wait.', answers: ['I’m not going to wait.'] },
        { prompt: 'He’s going to come.', answers: ['He isn’t going to come.', 'He’s not going to come.'] },
        { prompt: 'We’re going to stay long.', answers: ['We aren’t going to stay long.', 'We’re not going to stay long.'] },
        { prompt: 'It’s going to be easy.', answers: ['It isn’t going to be easy.', 'It’s not going to be easy.'] },
        { prompt: 'They’re going to sell the house.', answers: ['They aren’t going to sell the house.', 'They’re not going to sell the house.'] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I going to call you.', answers: ['I am going to call you.'] },
        { prompt: 'She is going to buys a car.', answers: ['She is going to buy a car.'] },
        { prompt: 'Are you going see him?', answers: ['Are you going to see him?'] },
        { prompt: 'It go to rain.', answers: ['It is going to rain.'] },
        { prompt: 'We is going to win.', answers: ['We are going to win.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais avec going to.', en: 'Translate into English with going to.' },
      items: [
        { prompt: 'Je vais apprendre l’espagnol.', answers: ['I am going to learn Spanish.'] },
        { prompt: 'Il va pleuvoir.', answers: ['It is going to rain.'] },
        { prompt: 'Qu’est-ce que tu vas faire ?', answers: ['What are you going to do?'] },
        { prompt: 'Nous n’allons pas partir.', answers: ['We are not going to leave.', 'We are not going to go.'] },
        { prompt: 'Elle va être en retard.', answers: ['She is going to be late.'] },
      ],
    },
  ],
})
