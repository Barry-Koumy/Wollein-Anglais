import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 97,
  title: 'And, but, or, so, because',
  titleEn: 'And, but, or, so, because',
  summary: {
    fr: 'Relier deux idées : and (et), but (mais), or (ou), so (donc), because (parce que).',
    en: 'Linking ideas with and, but, or, so and because.',
  },
  lesson: [
    {
      title: 'Les cinq conjonctions de base',
      titleEn: 'The five basic conjunctions',
      fr: '• and = ajout : I like tea and coffee.\n• but = opposition : It’s small but comfortable.\n• or = choix : Do you want tea or coffee?\n• so = conséquence (donc, alors) : It was raining, so we stayed home.\n• because = cause (parce que) : We stayed home because it was raining.',
      en: 'and (addition), but (contrast), or (choice), so (result), because (reason).',
      table: [
        ['Conjonction', 'Sens', 'Exemple'],
        ['and', 'et', 'She sings and dances.'],
        ['but', 'mais', 'I called, but nobody answered.'],
        ['or', 'ou', 'Is it true or false?'],
        ['so', 'donc', 'I was tired, so I went to bed.'],
        ['because', 'parce que', 'I went to bed because I was tired.'],
      ],
      tableEn: [
        ['Conjunction', 'Use', 'Example'],
        ['and', 'addition', 'She sings and dances.'],
        ['but', 'contrast', 'I called, but nobody answered.'],
        ['or', 'choice', 'Is it true or false?'],
        ['so', 'result', 'I was tired, so I went to bed.'],
        ['because', 'reason', 'I went to bed because I was tired.'],
      ],
      examples: [{ en: 'The shop was closed, so I went to the market.', fr: 'Le magasin était fermé, alors je suis allé au marché.' }],
    },
    {
      title: 'So ou because ?',
      titleEn: 'so or because?',
      fr: 'so et because relient les mêmes idées, mais dans l’ordre inverse :\n• cause → so → conséquence : I missed the bus, so I was late.\n• conséquence → because → cause : I was late because I missed the bus.\nOn met souvent une virgule avant so et but, rarement avant because.',
      en: 'cause, so result. / result because cause. Comma before so and but.',
      examples: [{ en: 'She didn’t come because she was ill. / She was ill, so she didn’t come.', fr: 'Elle n’est pas venue parce qu’elle était malade. / Elle était malade, donc elle n’est pas venue.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne conjonction.', en: 'Choose the correct conjunction.' },
      items: [
        { prompt: 'I wanted to go out, ___ it was too cold.', options: ['and', 'but', 'so'], answer: 1 },
        { prompt: 'Would you like rice ___ pasta?', options: ['or', 'but', 'so'], answer: 0 },
        { prompt: 'I was hungry, ___ I made a sandwich.', options: ['because', 'but', 'so'], answer: 2 },
        { prompt: 'She’s happy ___ she passed her exam.', options: ['because', 'so', 'or'], answer: 0 },
        { prompt: 'We went to the shop ___ bought some bread.', options: ['and', 'or', 'because'], answer: 0 },
        { prompt: 'The film was long, ___ it was very good.', options: ['so', 'but', 'or'], answer: 1 },
        { prompt: 'It started to rain, ___ we went inside.', options: ['because', 'so', 'or'], answer: 1 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec and, but, or, so ou because.', en: 'Complete with and, but, or, so or because.' },
      items: [
        { prompt: 'I can’t come tonight ___ I have to work.', blanks: [['because']] },
        { prompt: 'The hotel was cheap ___ clean.', blanks: [['and', 'but']] },
        { prompt: 'Hurry up, ___ we’ll miss the train!', blanks: [['or']] },
        { prompt: 'He doesn’t speak French, ___ his wife does.', blanks: [['but']] },
        { prompt: 'The road was closed, ___ we took another way.', blanks: [['so']] },
        { prompt: 'I’m learning English ___ I want to travel.', blanks: [['because']] },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Réécris avec so.', en: 'Rewrite with so.' },
      items: [
        { prompt: 'I stayed at home because I was ill.', answers: ['I was ill, so I stayed at home.', 'I was ill so I stayed at home.'] },
        { prompt: 'We took a taxi because it was late.', answers: ['It was late, so we took a taxi.', 'It was late so we took a taxi.'] },
        { prompt: 'She went to bed because she was tired.', answers: ['She was tired, so she went to bed.', 'She was tired so she went to bed.'] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I was tired, because I went to bed.', answers: ['I was tired, so I went to bed.', 'I went to bed because I was tired.'] },
        { prompt: 'Do you prefer cats and dogs?', answers: ['Do you prefer cats or dogs?'] },
        { prompt: 'It’s expensive, so it’s very good. (opposition)', answers: ['It’s expensive, but it’s very good.'] },
        { prompt: 'I like her so she is funny.', answers: ['I like her because she is funny.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['I', 'was', 'cold,', 'so', 'I', 'closed', 'the', 'window.'], fr: 'J’avais froid, alors j’ai fermé la fenêtre.' },
        { words: ['She', 'smiled', 'because', 'she', 'was', 'happy.'], fr: 'Elle a souri parce qu’elle était contente.' },
        { words: ['Do', 'you', 'want', 'to', 'stay', 'or', 'go?'], fr: 'Tu veux rester ou partir ?' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Il pleuvait, donc nous sommes restés à la maison.', answers: ['It was raining, so we stayed at home.', 'It was raining, so we stayed home.'] },
        { prompt: 'Je suis en retard parce que j’ai raté le bus.', answers: ['I’m late because I missed the bus.', 'I am late because I missed the bus.'] },
        { prompt: 'Thé ou café ?', answers: ['Tea or coffee?'] },
        { prompt: 'C’est petit mais joli.', answers: ['It’s small but pretty.', 'It is small but pretty.', 'It’s small but nice.'] },
      ],
    },
  ],
})
