import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 67,
  title: 'Dénombrables et indénombrables (1)',
  titleEn: 'Countable and uncountable (1)',
  summary: {
    fr: 'Distinguer les noms qu’on peut compter (a banana, two bananas) de ceux qu’on ne compte pas (water, money).',
    en: 'Countable nouns (a banana, two bananas) and uncountable nouns (water, money).',
  },
  lesson: [
    {
      title: 'Dénombrables',
      titleEn: 'Countable nouns',
      fr: 'Un nom dénombrable peut être compté : one apple, two apples. Au singulier, il a besoin d’un déterminant (a, the, my…) : I’ve got a car (et non « I’ve got car »).',
      en: 'Countable nouns can be singular or plural: one apple, two apples. Singular needs a/the/my…',
      examples: [{ en: 'I bought a lamp and two chairs.', fr: 'J’ai acheté une lampe et deux chaises.' }],
    },
    {
      title: 'Indénombrables',
      titleEn: 'Uncountable nouns',
      fr: 'Un nom indénombrable ne se compte pas : water, rice, money, music, bread, furniture, information, advice, news, luggage, weather, work…\n• Pas de a / an : I need advice (et non « an advice »)\n• Pas de pluriel : furniture (et non « furnitures »)\n• Verbe au singulier : The news is good.\nAttention : certains mots sont dénombrables en français mais pas en anglais (un conseil, des informations, des meubles, des bagages).',
      en: 'Uncountable: water, money, bread, furniture, information, advice, news, luggage. No a/an, no plural, singular verb.',
      table: [
        ['Dénombrable', 'Indénombrable'],
        ['a job', 'work'],
        ['a suitcase', 'luggage'],
        ['a chair', 'furniture'],
        ['a song', 'music'],
        ['a coin', 'money'],
      ],
      tableEn: [
        ['Countable', 'Uncountable'],
        ['a job', 'work'],
        ['a suitcase', 'luggage'],
        ['a chair', 'furniture'],
        ['a song', 'music'],
        ['a coin', 'money'],
      ],
      examples: [{ en: 'Can you give me some advice?', fr: 'Peux-tu me donner un conseil ?' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Dénombrable (C) ou indénombrable (U) ?', en: 'Countable (C) or uncountable (U)?' },
      items: [
        { prompt: 'bread', options: ['C', 'U'], answer: 1 },
        { prompt: 'sandwich', options: ['C', 'U'], answer: 0 },
        { prompt: 'advice', options: ['C', 'U'], answer: 1 },
        { prompt: 'idea', options: ['C', 'U'], answer: 0 },
        { prompt: 'luggage', options: ['C', 'U'], answer: 1 },
        { prompt: 'suitcase', options: ['C', 'U'], answer: 0 },
        { prompt: 'news', options: ['C', 'U'], answer: 1 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec a / an ou rien (écris – pour rien).', en: 'Complete with a / an or nothing (write –).' },
      items: [
        { prompt: 'I’d like ___ cup of tea.', blanks: [['a']] },
        { prompt: 'She listens to ___ music all day.', blanks: [['–', '-']] },
        { prompt: 'We need ___ new sofa.', blanks: [['a']] },
        { prompt: 'Do you have ___ information about the trip?', blanks: [['–', '-', 'any']] },
        { prompt: 'I’ve got ___ idea!', blanks: [['an']] },
        { prompt: 'They’ve got ___ beautiful furniture.', blanks: [['–', '-']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'Can you give me an advice?', answers: ['Can you give me some advice?', 'Can you give me a piece of advice?', 'Can you give me advice?'] },
        { prompt: 'The news are bad.', answers: ['The news is bad.'] },
        { prompt: 'We bought new furnitures.', answers: ['We bought new furniture.'] },
        { prompt: 'I have a lot of homeworks.', answers: ['I have a lot of homework.'] },
        { prompt: 'Her hairs are long.', answers: ['Her hair is long.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['The', 'weather', 'is', 'lovely', 'today.'], fr: 'Il fait très beau aujourd’hui.' },
        { words: ['I', 'need', 'some', 'information.'], fr: 'J’ai besoin de renseignements.' },
        { words: ['How', 'much', 'luggage', 'have', 'you', 'got?'], fr: 'Combien de bagages as-tu ?' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'J’ai besoin d’argent.', answers: ['I need money.', 'I need some money.'] },
        { prompt: 'Les nouvelles sont bonnes.', answers: ['The news is good.'] },
        { prompt: 'Il m’a donné un bon conseil.', answers: ['He gave me some good advice.', 'He gave me a good piece of advice.', 'He gave me good advice.'] },
        { prompt: 'Nous avons beaucoup de travail.', answers: ['We have a lot of work.', 'We’ve got a lot of work.', 'We have lots of work.'] },
      ],
    },
  ],
})
