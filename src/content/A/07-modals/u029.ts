import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 29,
  title: 'Might',
  titleEn: 'Might',
  summary: {
    fr: 'Exprimer une possibilité : I might go out tonight (peut-être).',
    en: 'might for possibility: I might go out tonight.',
  },
  lesson: [
    {
      title: 'Might = « peut-être »',
      titleEn: 'might = perhaps',
      fr: 'might + verbe de base exprime une possibilité dans le présent ou le futur. Ce n’est pas sûr.\n• I might go to the party. = Perhaps I’ll go to the party.\n• It might rain later.\nNégation : might not (mightn’t) → She might not come. = Perhaps she won’t come.',
      en: 'might + base verb = perhaps. Negative: might not.',
      table: [
        ['Sûr', 'Possible'],
        ['I’ll be late.', 'I might be late.'],
        ['It won’t snow.', 'It might not snow.'],
      ],
      tableEn: [
        ['Certain', 'Possible'],
        ['I’ll be late.', 'I might be late.'],
        ['It won’t snow.', 'It might not snow.'],
      ],
      examples: [
        { en: 'Take a jacket. It might get cold this evening.', fr: 'Prends une veste. Il pourrait faire froid ce soir.' },
        { en: 'I’m not sure, but I might change jobs next year.', fr: 'Je ne suis pas sûr, mais je changerai peut-être de travail l’année prochaine.' },
      ],
    },
    {
      title: 'May : un synonyme plus formel',
      titleEn: 'may: a more formal synonym',
      fr: 'may a le même sens que might dans ce cas, avec un ton un peu plus formel. Comme tous les modaux, might et may ne prennent jamais de -s et sont suivis du verbe sans to.\n• She might know. (et non « She mights know » ou « might to know »)',
      en: 'may = might (more formal). No -s, no to: She might know.',
      examples: [{ en: 'The flight may be delayed because of the fog.', fr: 'Le vol pourrait être retardé à cause du brouillard.' }],
    },
  ],
  exercises: [
    {
      type: 'transform',
      instruction: { fr: 'Réécris la phrase avec might.', en: 'Rewrite the sentence with might.' },
      items: [
        { prompt: 'Perhaps I’ll go to the beach.', answers: ['I might go to the beach.'] },
        { prompt: 'Perhaps it will snow tonight.', answers: ['It might snow tonight.'] },
        { prompt: 'Perhaps she won’t come.', answers: ['She might not come.'] },
        { prompt: 'Perhaps they’re at home.', answers: ['They might be at home.'] },
        { prompt: 'Perhaps he knows the answer.', answers: ['He might know the answer.'] },
        { prompt: 'Perhaps we won’t have time.', answers: ['We might not have time.'] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: 'I ___ see you at the concert.', options: ['might', 'might to', 'mights'], answer: 0 },
        { prompt: 'She might ___ the job.', options: ['gets', 'get', 'to get'], answer: 1 },
        { prompt: 'Be careful. The dog ___ bite.', options: ['might', 'is might', 'might be'], answer: 0 },
        { prompt: 'I’m not sure. I ___ go.', options: ['might not', 'don’t might', 'mightn’t to'], answer: 0 },
        { prompt: 'Where’s Tom? — He ___ in the garden.', options: ['might be', 'might is', 'might'], answer: 0 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec might ou might not et le verbe.', en: 'Complete with might or might not and the verb.' },
      items: [
        { prompt: 'Don’t wait for me. I ___ (be) late.', blanks: [['might be']] },
        { prompt: 'Call Lisa. She ___ (want) to come with us.', blanks: [['might want']] },
        { prompt: 'Buy the tickets now. There ___ (be) any left later.', blanks: [['might not be']] },
        { prompt: 'I ___ (not / have) enough money for the trip.', blanks: [['might not have']] },
        { prompt: 'Ask Ben. He ___ (know) the way.', blanks: [['might know']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'It mights rain.', answers: ['It might rain.'] },
        { prompt: 'I might to go out.', answers: ['I might go out.'] },
        { prompt: 'She don’t might come.', answers: ['She might not come.'] },
        { prompt: 'He might is tired.', answers: ['He might be tired.'] },
        { prompt: 'We might going to Italy.', answers: ['We might go to Italy.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais avec might.', en: 'Translate into English with might.' },
      items: [
        { prompt: 'Il va peut-être pleuvoir.', answers: ['It might rain.'] },
        { prompt: 'Je serai peut-être en retard.', answers: ['I might be late.'] },
        { prompt: 'Elle ne viendra peut-être pas.', answers: ['She might not come.'] },
        { prompt: 'Ils sont peut-être fatigués.', answers: ['They might be tired.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque phrase à sa suite logique.', en: 'Match each sentence with a logical continuation.' },
      pairs: [
        ['Take an umbrella.', 'It might rain.'],
        ['Don’t eat that mushroom.', 'It might be poisonous.'],
        ['Let’s book a table.', 'The restaurant might be full.'],
        ['Speak quietly.', 'The baby might wake up.'],
        ['Keep the receipt.', 'You might want to return it.'],
      ],
    },
  ],
})
