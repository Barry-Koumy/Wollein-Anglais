import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 86,
  title: 'Les adverbes : quickly, badly…',
  titleEn: 'Adverbs: quickly, badly…',
  summary: {
    fr: 'Former les adverbes en -ly et les distinguer des adjectifs : a slow driver / He drives slowly.',
    en: 'Adverbs in -ly describe verbs: a slow driver / He drives slowly.',
  },
  lesson: [
    {
      title: 'Adjectif + -ly',
      titleEn: 'Adjective + -ly',
      fr: 'L’adverbe décrit comment on fait une action. On le forme en général avec adjectif + -ly :\nquick → quickly, quiet → quietly, careful → carefully, bad → badly\nOrthographe : easy → easily (y → ily), terrible → terribly (-le → -ly).\nAdjectif = décrit un nom ; adverbe = décrit un verbe.\n• She is a careful driver. → She drives carefully.',
      en: 'Adjective + -ly = adverb: quick → quickly, easy → easily. Adjectives describe nouns; adverbs describe verbs.',
      table: [
        ['Adjectif', 'Adverbe'],
        ['slow', 'slowly'],
        ['happy', 'happily'],
        ['careful', 'carefully'],
        ['gentle', 'gently'],
      ],
      tableEn: [
        ['Adjective', 'Adverb'],
        ['slow', 'slowly'],
        ['happy', 'happily'],
        ['careful', 'carefully'],
        ['gentle', 'gently'],
      ],
      examples: [{ en: 'Please speak quietly. The baby is sleeping.', fr: 'Parle doucement, s’il te plaît. Le bébé dort.' }],
    },
    {
      title: 'Les exceptions',
      titleEn: 'Exceptions',
      fr: 'Certains adverbes sont irréguliers :\n• good → well : She’s a good singer. She sings well.\n• fast → fast, hard → hard, late → late, early → early\nAttention : hardly = à peine, et lately = récemment. Ce ne sont pas les adverbes de hard et late !\n• He works hard. (Il travaille dur.) ≠ He hardly works. (Il travaille à peine.)',
      en: 'good → well; fast, hard, late, early stay the same. hardly = almost not; lately = recently.',
      examples: [{ en: 'He’s a fast runner. He runs fast.', fr: 'C’est un coureur rapide. Il court vite.' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Forme l’adverbe à partir de l’adjectif.', en: 'Make the adverb from the adjective.' },
      items: [
        { prompt: 'quiet → ___', blanks: [['quietly']] },
        { prompt: 'easy → ___', blanks: [['easily']] },
        { prompt: 'good → ___', blanks: [['well']] },
        { prompt: 'fast → ___', blanks: [['fast']] },
        { prompt: 'careful → ___', blanks: [['carefully']] },
        { prompt: 'terrible → ___', blanks: [['terribly']] },
        { prompt: 'hard → ___', blanks: [['hard']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Adjectif ou adverbe ?', en: 'Adjective or adverb?' },
      items: [
        { prompt: 'She speaks English very ___.', options: ['good', 'well'], answer: 1 },
        { prompt: 'This is a ___ exercise.', options: ['difficult', 'difficultly'], answer: 0 },
        { prompt: 'Drive ___! The road is icy.', options: ['careful', 'carefully'], answer: 1 },
        { prompt: 'He was ___ after the long walk.', options: ['tired', 'tiredly'], answer: 0 },
        { prompt: 'They played ___ and lost the match.', options: ['bad', 'badly'], answer: 1 },
        { prompt: 'The children waited ___.', options: ['patient', 'patiently'], answer: 1 },
        { prompt: 'Your English is very ___.', options: ['good', 'well'], answer: 0 },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Réécris avec un adverbe.', en: 'Rewrite with an adverb.' },
      items: [
        { prompt: 'She is a slow reader. → She reads…', answers: ['She reads slowly.'] },
        { prompt: 'He is a good cook. → He cooks…', answers: ['He cooks well.'] },
        { prompt: 'They are hard workers. → They work…', answers: ['They work hard.'] },
        { prompt: 'She is a beautiful dancer. → She dances…', answers: ['She dances beautifully.'] },
        { prompt: 'He is a fast swimmer. → He swims…', answers: ['He swims fast.'] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'He drives very dangerous.', answers: ['He drives very dangerously.'] },
        { prompt: 'She plays the piano good.', answers: ['She plays the piano well.'] },
        { prompt: 'He runs fastly.', answers: ['He runs fast.'] },
        { prompt: 'I work hardly every day. (dur)', answers: ['I work hard every day.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Elle chante bien.', answers: ['She sings well.'] },
        { prompt: 'Parle lentement.', answers: ['Speak slowly.', 'Talk slowly.'] },
        { prompt: 'Il travaille dur.', answers: ['He works hard.'] },
        { prompt: 'Ferme la porte doucement.', answers: ['Close the door quietly.', 'Close the door gently.', 'Shut the door quietly.'] },
      ],
    },
  ],
})
