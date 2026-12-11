import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 73,
  title: 'The et les noms de lieux',
  titleEn: 'The with place names',
  summary: {
    fr: 'Quand mettre the devant un nom géographique : France mais the USA, Everest mais the Alps.',
    en: 'When to use the with place names: France but the USA, Everest but the Alps.',
  },
  lesson: [
    {
      title: 'Pas de the',
      titleEn: 'No the',
      fr: 'La plupart des noms de lieux au singulier n’ont pas d’article :\n• continents : Europe, Asia\n• pays : France, Japan, Italy\n• villes : London, Tokyo\n• rues : Oxford Street, Park Road\n• montagnes isolées et lacs : Everest, Lake Geneva\nAttention : le français met souvent un article (la France, le Japon), l’anglais non.',
      en: 'No the with most singular place names: Europe, France, London, Oxford Street, Everest, Lake Geneva.',
      examples: [{ en: 'Japan is bigger than Italy.', fr: 'Le Japon est plus grand que l’Italie.' }],
    },
    {
      title: 'Avec the',
      titleEn: 'With the',
      fr: 'On met the devant :\n• les pays avec Republic, Kingdom, States : the United Kingdom, the USA, the Czech Republic\n• les noms au pluriel : the Netherlands, the Alps, the Canary Islands\n• les mers, océans, fleuves et canaux : the Atlantic, the Mediterranean, the Thames, the Nile\n• les déserts : the Sahara',
      en: 'Use the with Republic/Kingdom/States, plural names, seas, oceans, rivers, deserts.',
      table: [
        ['Sans the', 'Avec the'],
        ['France', 'the United States'],
        ['Mont Blanc', 'the Alps'],
        ['Lake Victoria', 'the River Nile'],
        ['Spain', 'the Netherlands'],
        ['Africa', 'the Sahara'],
      ],
      tableEn: [
        ['No the', 'With the'],
        ['France', 'the United States'],
        ['Mont Blanc', 'the Alps'],
        ['Lake Victoria', 'the River Nile'],
        ['Spain', 'the Netherlands'],
        ['Africa', 'the Sahara'],
      ],
      examples: [{ en: 'The Rhine flows through Germany and the Netherlands.', fr: 'Le Rhin traverse l’Allemagne et les Pays-Bas.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Avec ou sans the ?', en: 'With or without the?' },
      items: [
        { prompt: '___ Canada is a huge country.', options: ['The', '—'], answer: 1 },
        { prompt: 'We sailed across ___ Atlantic.', options: ['the', '—'], answer: 0 },
        { prompt: 'She lives in ___ United Kingdom.', options: ['the', '—'], answer: 0 },
        { prompt: 'Have you been to ___ Brazil?', options: ['the', '—'], answer: 1 },
        { prompt: '___ Danube is a long river.', options: ['The', '—'], answer: 0 },
        { prompt: 'They went skiing in ___ Pyrenees.', options: ['the', '—'], answer: 0 },
        { prompt: 'My office is in ___ King Street.', options: ['the', '—'], answer: 1 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec the, ou écris – s’il ne faut rien.', en: 'Complete with the, or write – for nothing.' },
      items: [
        { prompt: '___ Asia is the largest continent.', blanks: [['–', '-']] },
        { prompt: 'Have you ever crossed ___ Sahara?', blanks: [['the']] },
        { prompt: 'We spent a week in ___ Rome.', blanks: [['–', '-']] },
        { prompt: 'The ship sank in ___ Pacific Ocean.', blanks: [['the']] },
        { prompt: 'Amsterdam is in ___ Netherlands.', blanks: [['the']] },
        { prompt: 'We swam in ___ Lake Como.', blanks: [['–', '-']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'The France is a beautiful country.', answers: ['France is a beautiful country.'] },
        { prompt: 'She lives in USA.', answers: ['She lives in the USA.'] },
        { prompt: 'Paris is on Seine.', answers: ['Paris is on the Seine.'] },
        { prompt: 'We climbed the Everest.', answers: ['We climbed Everest.'] },
        { prompt: 'The Italy is in the Europe.', answers: ['Italy is in Europe.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Le Japon est en Asie.', answers: ['Japan is in Asia.'] },
        { prompt: 'Ils vivent aux États-Unis.', answers: ['They live in the United States.', 'They live in the USA.', 'They live in the US.'] },
        { prompt: 'la mer Méditerranée', answers: ['the Mediterranean Sea', 'the Mediterranean'] },
        { prompt: 'J’aime l’Italie.', answers: ['I like Italy.', 'I love Italy.'] },
        { prompt: 'La Tamise traverse Londres.', answers: ['The Thames flows through London.', 'The Thames goes through London.', 'The River Thames flows through London.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['The', 'Nile', 'is', 'in', 'Africa.'], fr: 'Le Nil est en Afrique.' },
        { words: ['We', 'flew', 'over', 'the', 'Alps.'], fr: 'Nous avons survolé les Alpes.' },
        { words: ['Lisbon', 'is', 'the', 'capital', 'of', 'Portugal.'], fr: 'Lisbonne est la capitale du Portugal.' },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque nom à sa catégorie.', en: 'Match each name with its category.' },
      pairs: [
        ['the Amazon', 'a river'],
        ['the Andes', 'a mountain range'],
        ['the Indian Ocean', 'an ocean'],
        ['the Gobi', 'a desert'],
        ['the Philippines', 'a group of islands'],
      ],
    },
  ],
})
