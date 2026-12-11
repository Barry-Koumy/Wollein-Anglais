import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 98,
  title: 'When…',
  titleEn: 'When…',
  summary: {
    fr: 'Les propositions avec when (quand), before, after, until, as soon as, et le présent pour le futur.',
    en: 'Time clauses with when, before, after, until, as soon as; present tense for the future.',
  },
  lesson: [
    {
      title: 'When + passé ou présent',
      titleEn: 'when + past or present',
      fr: 'when (= quand, lorsque) relie deux actions. La proposition avec when peut venir au début (avec une virgule) ou à la fin :\n• When I was a child, I lived in Spain.\n• I lived in Spain when I was a child.\n• I always feel happy when the sun shines.',
      en: 'when-clause at the start (with a comma) or at the end: When I was young, I lived in Spain.',
      examples: [{ en: 'When the phone rang, I was in the shower.', fr: 'Quand le téléphone a sonné, j’étais sous la douche.' }],
    },
    {
      title: 'Le présent pour parler du futur',
      titleEn: 'Present for the future',
      fr: 'Attention : après when, before, after, until, as soon as, on utilise le présent pour parler du futur (et non will). En français, on met le futur !\n• Quand j’arriverai, je t’appellerai. → When I arrive, I’ll call you. (et non « When I will arrive »)\n• Wait here until I come back.\n• I’ll tell her as soon as I see her.',
      en: 'After when / before / after / until / as soon as, use the present for the future: When I arrive, I’ll call you.',
      table: [
        ['Proposition de temps (présent)', 'Proposition principale (futur)'],
        ['When I get home,', 'I’ll have a shower.'],
        ['Before you leave,', 'close the windows.'],
        ['As soon as it stops raining,', 'we’ll go out.'],
      ],
      tableEn: [
        ['Time clause (present)', 'Main clause (future)'],
        ['When I get home,', 'I’ll have a shower.'],
        ['Before you leave,', 'close the windows.'],
        ['As soon as it stops raining,', 'we’ll go out.'],
      ],
      examples: [{ en: 'I’ll wait until you’re ready.', fr: 'J’attendrai que tu sois prêt.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: 'When I ___ to London, I’ll visit the British Museum.', options: ['go', 'will go'], answer: 0 },
        { prompt: 'I ___ you when I get home.', options: ['call', 'will call'], answer: 1 },
        { prompt: 'Wait until the light ___ green.', options: ['turns', 'will turn'], answer: 0 },
        { prompt: 'As soon as she ___, we’ll start the meeting.', options: ['arrives', 'will arrive'], answer: 0 },
        { prompt: 'When I was young, I ___ in the countryside.', options: ['lived', 'will live'], answer: 0 },
        { prompt: 'Before you ___ out, finish your homework.', options: ['go', 'will go'], answer: 0 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Mets le verbe entre parenthèses à la bonne forme.', en: 'Put the verb in brackets in the correct form.' },
      items: [
        { prompt: 'When I ___ (finish) this book, I’ll lend it to you.', blanks: [['finish']] },
        { prompt: 'I ___ (phone) you as soon as I arrive.', blanks: [['will phone', '’ll phone']] },
        { prompt: 'We’ll stay here until the rain ___ (stop).', blanks: [['stops']] },
        { prompt: 'After she ___ (leave) school, she’ll go to university.', blanks: [['leaves']] },
        { prompt: 'When we ___ (be) in Rome last year, it was very hot.', blanks: [['were']] },
        { prompt: 'Please turn off the lights before you ___ (go) to bed.', blanks: [['go']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'When I will see him, I’ll tell him.', answers: ['When I see him, I’ll tell him.', 'When I see him, I will tell him.'] },
        { prompt: 'I’ll wait until you will come back.', answers: ['I’ll wait until you come back.'] },
        { prompt: 'As soon as I’ll get the money, I’ll pay you.', answers: ['As soon as I get the money, I’ll pay you.'] },
        { prompt: 'Call me when you will arrive.', answers: ['Call me when you arrive.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['When', 'I', 'get', 'up,', 'I', 'drink', 'water.'], fr: 'Quand je me lève, je bois de l’eau.' },
        { words: ['I’ll', 'call', 'you', 'when', 'I', 'arrive.'], fr: 'Je t’appellerai quand j’arriverai.' },
        { words: ['Wait', 'here', 'until', 'I', 'come', 'back.'], fr: 'Attends ici jusqu’à ce que je revienne.' },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe le début et la fin de chaque phrase.', en: 'Match the beginnings and endings.' },
      pairs: [
        ['When I get to the airport,', 'I’ll text you.'],
        ['Before you cross the road,', 'look both ways.'],
        ['As soon as the film ends,', 'we’ll go home.'],
        ['After we have lunch,', 'we’ll go for a walk.'],
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Relie les deux phrases avec when.', en: 'Join the two sentences with when.' },
      items: [
        { prompt: 'I’ll arrive. I’ll call you. → When I…', answers: ['When I arrive, I’ll call you.', 'When I arrive, I will call you.'] },
        { prompt: 'She’ll finish work. She’ll go shopping. → When she…', answers: ['When she finishes work, she’ll go shopping.', 'When she finishes work, she will go shopping.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Quand j’étais petit, j’avais un chien.', answers: ['When I was little, I had a dog.', 'When I was a child, I had a dog.', 'When I was young, I had a dog.'] },
        { prompt: 'Je te le dirai quand je le verrai.', answers: ['I’ll tell you when I see him.', 'I will tell you when I see him.', 'I’ll tell you when I see it.'] },
        { prompt: 'Appelle-moi dès que tu arrives.', answers: ['Call me as soon as you arrive.', 'Phone me as soon as you arrive.'] },
        { prompt: 'Avant de partir, ferme la porte.', answers: ['Before you leave, close the door.', 'Before you go, close the door.', 'Before leaving, close the door.'] },
      ],
    },
  ],
})
