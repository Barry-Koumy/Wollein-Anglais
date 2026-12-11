import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 91,
  title: 'Enough',
  titleEn: 'Enough',
  summary: {
    fr: 'Dire « assez » : enough + nom (enough money), adjectif + enough (old enough).',
    en: 'enough + noun (enough money); adjective + enough (old enough).',
  },
  lesson: [
    {
      title: 'Avant le nom, après l’adjectif',
      titleEn: 'Before nouns, after adjectives',
      fr: 'La place de enough dépend du mot qui l’accompagne :\n• enough + nom : We haven’t got enough chairs. Is there enough time?\n• adjectif / adverbe + enough : She isn’t old enough. You didn’t work hard enough.\nAttention à l’ordre : big enough (et non « enough big »).',
      en: 'enough + noun (enough chairs); adjective/adverb + enough (old enough, fast enough).',
      table: [
        ['enough + nom', 'adjectif + enough'],
        ['enough money', 'rich enough'],
        ['enough food', 'big enough'],
        ['enough players', 'good enough'],
      ],
      tableEn: [
        ['enough + noun', 'adjective + enough'],
        ['enough money', 'rich enough'],
        ['enough food', 'big enough'],
        ['enough players', 'good enough'],
      ],
      examples: [{ en: 'This coat isn’t warm enough for the winter.', fr: 'Ce manteau n’est pas assez chaud pour l’hiver.' }],
    },
    {
      title: 'Enough for / enough to',
      titleEn: 'enough for / enough to',
      fr: '• enough for + personne / chose : Is there enough cake for everyone?\n• enough to + verbe : He’s old enough to drive. I don’t have enough money to buy it.\nOn peut aussi utiliser enough seul : I’ve had enough, thanks! (J’en ai assez, merci.)',
      en: 'enough for + someone; enough to + verb: old enough to drive. I’ve had enough.',
      examples: [{ en: 'She didn’t study enough to pass the exam.', fr: 'Elle n’a pas assez étudié pour réussir l’examen.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne place de enough.', en: 'Choose the correct position of enough.' },
      items: [
        { prompt: 'We don’t have ___.', options: ['enough eggs', 'eggs enough'], answer: 0 },
        { prompt: 'He isn’t ___ to vote.', options: ['enough old', 'old enough'], answer: 1 },
        { prompt: 'Is the room ___ for five people?', options: ['enough big', 'big enough'], answer: 1 },
        { prompt: 'There isn’t ___ in the bottle.', options: ['enough water', 'water enough'], answer: 0 },
        { prompt: 'You’re not speaking ___. I can’t hear you.', options: ['enough loudly', 'loudly enough'], answer: 1 },
        { prompt: 'Did you get ___ last night?', options: ['enough sleep', 'sleep enough'], answer: 0 },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Réécris avec enough.', en: 'Rewrite with enough.' },
      items: [
        { prompt: 'The box is too small. → The box isn’t…', answers: ['The box isn’t big enough.', 'The box is not big enough.', 'The box isn’t large enough.'] },
        { prompt: 'She is too young to drive. → She isn’t…', answers: ['She isn’t old enough to drive.', 'She is not old enough to drive.'] },
        { prompt: 'The coffee is too cold. → The coffee isn’t…', answers: ['The coffee isn’t hot enough.', 'The coffee is not hot enough.', 'The coffee isn’t warm enough.'] },
        { prompt: 'There are too few chairs. → There aren’t…', answers: ['There aren’t enough chairs.', 'There are not enough chairs.'] },
        { prompt: 'He is too slow to win. → He isn’t…', answers: ['He isn’t fast enough to win.', 'He is not fast enough to win.', 'He isn’t quick enough to win.'] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I’m not enough tall.', answers: ['I’m not tall enough.'] },
        { prompt: 'We have money enough.', answers: ['We have enough money.'] },
        { prompt: 'He isn’t strong enough for lift it.', answers: ['He isn’t strong enough to lift it.'] },
        { prompt: 'There isn’t enough of time.', answers: ['There isn’t enough time.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['Is', 'there', 'enough', 'food', 'for', 'everyone?'], fr: 'Y a-t-il assez à manger pour tout le monde ?' },
        { words: ['The', 'water', 'isn’t', 'warm', 'enough.'], fr: 'L’eau n’est pas assez chaude.' },
        { words: ['I', 'didn’t', 'have', 'enough', 'time', 'to', 'finish.'], fr: 'Je n’ai pas eu assez de temps pour finir.' },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec enough + le mot entre parenthèses, dans le bon ordre.', en: 'Complete with enough + the word in brackets, in the right order.' },
      items: [
        { prompt: 'Are you ___ ___? You can take my jumper. (warm)', blanks: [['warm'], ['enough']] },
        { prompt: 'We don’t have ___ ___ for a new car. (money)', blanks: [['enough'], ['money']] },
        { prompt: 'She didn’t run ___ ___ to catch the bus. (fast)', blanks: [['fast'], ['enough']] },
        { prompt: 'There aren’t ___ ___ for everybody. (glasses)', blanks: [['enough'], ['glasses']] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Je n’ai pas assez d’argent.', answers: ['I don’t have enough money.', 'I haven’t got enough money.'] },
        { prompt: 'Il est assez grand.', answers: ['He is tall enough.', 'He’s tall enough.', 'It is big enough.', 'It’s big enough.'] },
        { prompt: 'J’en ai assez !', answers: ['I’ve had enough!', 'I have had enough!'] },
        { prompt: 'Tu n’es pas assez âgé pour conduire.', answers: ['You aren’t old enough to drive.', 'You’re not old enough to drive.', 'You are not old enough to drive.'] },
        { prompt: 'Il y a assez de place ?', answers: ['Is there enough room?', 'Is there enough space?'] },
      ],
    },
  ],
})
