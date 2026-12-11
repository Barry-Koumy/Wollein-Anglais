import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 94,
  title: 'Place des adverbes de fréquence',
  titleEn: 'Position of frequency adverbs',
  summary: {
    fr: 'Où placer always, usually, often, sometimes, never : avant le verbe, mais après be.',
    en: 'always, usually, often, sometimes, never: before the main verb, after be.',
  },
  lesson: [
    {
      title: 'Avant le verbe principal',
      titleEn: 'Before the main verb',
      fr: 'Les adverbes de fréquence (always, usually, often, sometimes, rarely, never) et certains autres (also, just, already, all, both) se placent avant le verbe principal :\n• I always get up at seven.\n• She often goes to the cinema.\n• We never eat meat.\n• They also speak Italian.',
      en: 'Frequency adverbs go before the main verb: I always get up early.',
      table: [
        ['Adverbe', 'Fréquence'],
        ['always', '100 %'],
        ['usually', '≈ 80 %'],
        ['often', '≈ 60 %'],
        ['sometimes', '≈ 40 %'],
        ['rarely', '≈ 10 %'],
        ['never', '0 %'],
      ],
      tableEn: [
        ['Adverb', 'How often'],
        ['always', '100 %'],
        ['usually', '≈ 80 %'],
        ['often', '≈ 60 %'],
        ['sometimes', '≈ 40 %'],
        ['rarely', '≈ 10 %'],
        ['never', '0 %'],
      ],
      examples: [{ en: 'I usually walk to work, but I sometimes take the bus.', fr: 'D’habitude je vais au travail à pied, mais parfois je prends le bus.' }],
    },
    {
      title: 'Après be et après le premier auxiliaire',
      titleEn: 'After be and after the first auxiliary',
      fr: '• Après be : She is always late. They are never at home.\n• Après le premier auxiliaire : I have never been to Asia. You can always call me. He doesn’t often go out.\nDans une question : Do you often eat out? Are you always this tired?',
      en: 'After be (She is always late) and after the first auxiliary (I have never seen it, You can always call me).',
      examples: [{ en: 'Have you ever seen a ghost? — No, I’ve never seen one.', fr: 'As-tu déjà vu un fantôme ? — Non, je n’en ai jamais vu.' }],
    },
  ],
  exercises: [
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['I', 'always', 'drink', 'tea', 'in', 'the', 'morning.'], fr: 'Je bois toujours du thé le matin.' },
        { words: ['She', 'is', 'never', 'late.'], fr: 'Elle n’est jamais en retard.' },
        { words: ['We', 'often', 'go', 'to', 'the', 'park.'], fr: 'Nous allons souvent au parc.' },
        { words: ['They', 'have', 'never', 'been', 'to', 'Paris.'], fr: 'Ils ne sont jamais allés à Paris.' },
        { words: ['Do', 'you', 'usually', 'walk', 'to', 'school?'], fr: 'Vas-tu habituellement à l’école à pied ?' },
        { words: ['He', 'can', 'always', 'help', 'you.'], fr: 'Il peut toujours t’aider.' },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Ajoute l’adverbe entre parenthèses à la bonne place.', en: 'Add the adverb in brackets in the right place.' },
      items: [
        { prompt: 'I get up early. (usually)', answers: ['I usually get up early.'] },
        { prompt: 'She is tired. (often)', answers: ['She is often tired.', 'She’s often tired.'] },
        { prompt: 'They eat fish. (never)', answers: ['They never eat fish.'] },
        { prompt: 'He has been to Japan. (also)', answers: ['He has also been to Japan.'] },
        { prompt: 'We go swimming on Sundays. (sometimes)', answers: ['We sometimes go swimming on Sundays.', 'Sometimes we go swimming on Sundays.'] },
        { prompt: 'You are welcome here. (always)', answers: ['You are always welcome here.'] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’ordre des mots.', en: 'Correct the word order.' },
      items: [
        { prompt: 'I go always to bed late.', answers: ['I always go to bed late.'] },
        { prompt: 'She never is angry.', answers: ['She is never angry.'] },
        { prompt: 'We often have seen him here.', answers: ['We have often seen him here.'] },
        { prompt: 'He drinks sometimes coffee.', answers: ['He sometimes drinks coffee.'] },
        { prompt: 'They speak also German.', answers: ['They also speak German.'] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la phrase correcte.', en: 'Choose the correct sentence.' },
      items: [
        { prompt: '—', options: ['I usually am at home on Sundays.', 'I am usually at home on Sundays.'], answer: 1 },
        { prompt: '—', options: ['She doesn’t often call me.', 'She often doesn’t call me often.'], answer: 0 },
        { prompt: '—', options: ['We have always lived here.', 'We have lived always here.'], answer: 0 },
        { prompt: '—', options: ['They never are hungry.', 'They are never hungry.'], answer: 1 },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Je suis toujours fatigué.', answers: ['I am always tired.', 'I’m always tired.'] },
        { prompt: 'Elle ne mange jamais de viande.', answers: ['She never eats meat.'] },
        { prompt: 'Nous allons souvent au cinéma.', answers: ['We often go to the cinema.'] },
        { prompt: 'Il n’a jamais vu la mer.', answers: ['He has never seen the sea.', 'He’s never seen the sea.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque adverbe à sa fréquence.', en: 'Match each adverb with how often.' },
      pairs: [
        ['always', 'every time'],
        ['usually', 'most of the time'],
        ['often', 'many times'],
        ['sometimes', 'now and then'],
        ['never', 'not once'],
      ],
    },
  ],
})
