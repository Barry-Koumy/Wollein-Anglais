import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 110,
  title: 'Mouvement : up, over, through…',
  titleEn: 'Movement: up, over, through…',
  summary: {
    fr: 'Décrire un déplacement : up, down, into, out of, over, under, through, across, along, round, past.',
    en: 'Movement: up, down, into, out of, over, through, across, along, round, past.',
  },
  lesson: [
    {
      title: 'Les prépositions de mouvement',
      titleEn: 'Prepositions of movement',
      fr: '• up / down = monter / descendre : walk up the hill, run down the stairs\n• into / out of = entrer / sortir : go into the shop, get out of the car\n• over = par-dessus · under = par-dessous\n• through = à travers (un espace fermé : tunnel, forêt, porte)\n• across = d’un côté à l’autre (rue, rivière, pont)\n• along = le long de · round / around = autour de · past = devant, en passant',
      en: 'up/down, into/out of, over/under, through (inside), across (side to side), along, round, past.',
      table: [
        ['Préposition', 'Exemple'],
        ['through', 'The train went through a tunnel.'],
        ['across', 'We swam across the river.'],
        ['along', 'They walked along the beach.'],
        ['over', 'The horse jumped over the fence.'],
        ['past', 'Go past the church and turn left.'],
        ['round', 'The earth goes round the sun.'],
      ],
      tableEn: [
        ['Preposition', 'Example'],
        ['through', 'The train went through a tunnel.'],
        ['across', 'We swam across the river.'],
        ['along', 'They walked along the beach.'],
        ['over', 'The horse jumped over the fence.'],
        ['past', 'Go past the church and turn left.'],
        ['round', 'The earth goes round the sun.'],
      ],
      examples: [{ en: 'A cat ran across the road and into the garden.', fr: 'Un chat a traversé la route en courant et est entré dans le jardin.' }],
    },
    {
      title: 'Le verbe dit comment, la préposition dit où',
      titleEn: 'The verb says how, the preposition says where',
      fr: 'En français, le verbe indique souvent la direction (traverser, entrer, monter). En anglais, c’est la préposition qui la donne, et le verbe dit comment on se déplace :\n• traverser la rue en courant → run across the street\n• entrer en nageant → swim into the cave\n• monter l’escalier → go up the stairs',
      en: 'English: verb = how (walk, run, swim), preposition = where (across, into, up).',
      examples: [{ en: 'She walked out of the room without a word.', fr: 'Elle est sortie de la pièce sans un mot.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne préposition.', en: 'Choose the correct preposition.' },
      items: [
        { prompt: 'We drove ___ a long tunnel.', options: ['across', 'through', 'over'], answer: 1 },
        { prompt: 'Be careful when you walk ___ the road.', options: ['across', 'through', 'along'], answer: 0 },
        { prompt: 'She ran ___ the stairs to the first floor.', options: ['up', 'down', 'out of'], answer: 0 },
        { prompt: 'He got ___ the taxi and paid the driver.', options: ['out of', 'off', 'through'], answer: 0 },
        { prompt: 'The dog jumped ___ the wall.', options: ['over', 'through', 'along'], answer: 0 },
        { prompt: 'We walked ___ the river to the bridge.', options: ['along', 'into', 'up'], answer: 0 },
        { prompt: 'Go ___ the bank, and the café is on your left.', options: ['past', 'into', 'under'], answer: 0 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec into, out of, through, across, round, under ou down.', en: 'Complete with into, out of, through, across, round, under or down.' },
      items: [
        { prompt: 'The boat sailed ___ the bridge.', blanks: [['under']] },
        { prompt: 'She jumped ___ the pool.', blanks: [['into']] },
        { prompt: 'Take the keys ___ your pocket.', blanks: [['out of']] },
        { prompt: 'We walked ___ the forest for hours.', blanks: [['through']] },
        { prompt: 'They sailed ___ the world in a year.', blanks: [['round', 'around']] },
        { prompt: 'The ball rolled ___ the hill.', blanks: [['down']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'He came in the room.', answers: ['He came into the room.'] },
        { prompt: 'She got out the car.', answers: ['She got out of the car.'] },
        { prompt: 'We crossed across the street.', answers: ['We walked across the street.', 'We crossed the street.'] },
        { prompt: 'The thief climbed through the wall.', answers: ['The thief climbed over the wall.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe le début et la fin de chaque phrase.', en: 'Match the beginnings and endings.' },
      pairs: [
        ['The plane flew', 'over the mountains.'],
        ['The children ran', 'out of the school.'],
        ['We climbed', 'up the hill.'],
        ['The road goes', 'round the lake.'],
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Il a traversé la rue en courant.', answers: ['He ran across the street.', 'He ran across the road.'] },
        { prompt: 'Elle est entrée dans la cuisine.', answers: ['She went into the kitchen.', 'She came into the kitchen.', 'She walked into the kitchen.'] },
        { prompt: 'Nous avons marché le long de la plage.', answers: ['We walked along the beach.'] },
        { prompt: 'Le train passe dans un tunnel.', answers: ['The train goes through a tunnel.', 'The train is going through a tunnel.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['The', 'bird', 'flew', 'out', 'of', 'the', 'window.'], fr: 'L’oiseau est sorti par la fenêtre.' },
        { words: ['We', 'swam', 'across', 'the', 'lake.'], fr: 'Nous avons traversé le lac à la nage.' },
        { words: ['She', 'walked', 'past', 'me', 'without', 'smiling.'], fr: 'Elle est passée devant moi sans sourire.' },
      ],
    },
  ],
})
