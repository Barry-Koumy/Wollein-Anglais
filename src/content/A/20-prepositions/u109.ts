import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 109,
  title: 'Under, behind, opposite…',
  titleEn: 'Under, behind, opposite…',
  summary: {
    fr: 'Les prépositions de position : next to, between, in front of, behind, opposite, under, above, below, near.',
    en: 'Position: next to, between, in front of, behind, opposite, under, above, below, near.',
  },
  lesson: [
    {
      title: 'Où est-ce ?',
      titleEn: 'Where is it?',
      fr: '• next to / beside = à côté de\n• between = entre (deux choses)\n• in front of = devant · behind = derrière\n• opposite = en face de\n• under = sous · over / above = au-dessus de\n• below = en dessous de\n• near = près de',
      en: 'next to, between, in front of, behind, opposite, under, over/above, below, near.',
      table: [
        ['Préposition', 'Sens', 'Exemple'],
        ['next to', 'à côté de', 'The bank is next to the café.'],
        ['between', 'entre', 'I sat between Tom and Anna.'],
        ['in front of', 'devant', 'There’s a tree in front of the house.'],
        ['behind', 'derrière', 'The garden is behind the house.'],
        ['opposite', 'en face de', 'She lives opposite the school.'],
        ['under', 'sous', 'The cat is under the bed.'],
      ],
      tableEn: [
        ['Preposition', 'Meaning', 'Example'],
        ['next to', 'beside', 'The bank is next to the café.'],
        ['between', 'in the middle of two', 'I sat between Tom and Anna.'],
        ['in front of', 'ahead of', 'There’s a tree in front of the house.'],
        ['behind', 'at the back of', 'The garden is behind the house.'],
        ['opposite', 'facing', 'She lives opposite the school.'],
        ['under', 'below and covered', 'The cat is under the bed.'],
      ],
      examples: [{ en: 'The post office is opposite the station, between the bank and the cinema.', fr: 'La poste est en face de la gare, entre la banque et le cinéma.' }],
    },
    {
      title: 'Attention aux faux amis',
      titleEn: 'Watch out',
      fr: '• « devant » = in front of (et non « before », qui parle du temps)\n• « en face de » = opposite (de l’autre côté de la rue), ce n’est pas in front of\n• above / below = plus haut / plus bas, sans contact : The plane flew above the clouds. Our flat is below theirs.',
      en: 'in front of (place) ≠ before (time). opposite = across the street. above/below = higher/lower.',
      examples: [{ en: 'The picture is above the sofa.', fr: 'Le tableau est au-dessus du canapé.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne préposition.', en: 'Choose the correct preposition.' },
      items: [
        { prompt: 'The dog is sleeping ___ the table. (sous)', options: ['under', 'above', 'behind'], answer: 0 },
        { prompt: 'Park your car ___ the house. (devant)', options: ['before', 'in front of', 'opposite'], answer: 1 },
        { prompt: 'The chemist’s is ___ the bank and the bakery.', options: ['between', 'next', 'among of'], answer: 0 },
        { prompt: 'Who’s the man standing ___ you in the photo? (derrière)', options: ['behind', 'under', 'over'], answer: 0 },
        { prompt: 'The hotel is ___ the beach. Just cross the road. (en face)', options: ['opposite', 'between', 'under'], answer: 0 },
        { prompt: 'Sit ___ me. There’s a free chair. (à côté)', options: ['next to', 'between', 'above'], answer: 0 },
        { prompt: 'The helicopter flew ___ the city.', options: ['under', 'over', 'between'], answer: 1 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec next to, behind, under, between, opposite ou near.', en: 'Complete with next to, behind, under, between, opposite or near.' },
      items: [
        { prompt: 'The shoes are ___ the bed. (sous)', blanks: [['under']] },
        { prompt: 'Is there a cash machine ___ here? (près)', blanks: [['near']] },
        { prompt: 'The letter B is ___ A and C.', blanks: [['between']] },
        { prompt: 'The car park is ___ the supermarket. (derrière)', blanks: [['behind']] },
        { prompt: 'My desk is ___ the window. (à côté)', blanks: [['next to', 'beside', 'by']] },
        { prompt: 'The museum is ___ the park, on the other side of the road.', blanks: [['opposite']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'Meet me before the cinema. (lieu)', answers: ['Meet me in front of the cinema.', 'Meet me outside the cinema.'] },
        { prompt: 'She sat next me.', answers: ['She sat next to me.'] },
        { prompt: 'The cat is in front the TV.', answers: ['The cat is in front of the TV.'] },
        { prompt: 'The shop is between the bank or the café.', answers: ['The shop is between the bank and the café.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'sous la table', answers: ['under the table'] },
        { prompt: 'derrière la porte', answers: ['behind the door'] },
        { prompt: 'en face de la gare', answers: ['opposite the station', 'across from the station'] },
        { prompt: 'à côté de moi', answers: ['next to me', 'beside me'] },
        { prompt: 'devant l’école', answers: ['in front of the school', 'outside the school'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['The', 'bus', 'stop', 'is', 'opposite', 'the', 'church.'], fr: 'L’arrêt de bus est en face de l’église.' },
        { words: ['I', 'found', 'my', 'phone', 'under', 'the', 'sofa.'], fr: 'J’ai trouvé mon téléphone sous le canapé.' },
        { words: ['She', 'stood', 'between', 'her', 'parents.'], fr: 'Elle se tenait entre ses parents.' },
      ],
    },
  ],
})
