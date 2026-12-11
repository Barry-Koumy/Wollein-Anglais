import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 43,
  title: 'Formes négatives : isn’t, haven’t, don’t…',
  titleEn: 'Negatives: isn’t, haven’t, don’t…',
  summary: {
    fr: 'Faire une phrase négative avec n’importe quel temps : on ajoute not à l’auxiliaire.',
    en: 'Making negatives in any tense by adding not to the auxiliary.',
  },
  lesson: [
    {
      title: 'Auxiliaire + not',
      titleEn: 'Auxiliary + not',
      fr: 'Pour mettre une phrase à la forme négative, on ajoute not (n’t) après le premier auxiliaire.\n• She is working → She isn’t working.\n• They have left → They haven’t left.\n• I can swim → I can’t swim.\n• He will come → He won’t come.\nS’il n’y a pas d’auxiliaire, on utilise don’t / doesn’t / didn’t + verbe de base.',
      en: 'Add not (n’t) after the auxiliary. No auxiliary? Use don’t / doesn’t / didn’t + base verb.',
      table: [
        ['Affirmatif', 'Négatif'],
        ['I am late.', 'I’m not late.'],
        ['It was easy.', 'It wasn’t easy.'],
        ['We have got time.', 'We haven’t got time.'],
        ['She plays golf.', 'She doesn’t play golf.'],
        ['They went out.', 'They didn’t go out.'],
        ['You should go.', 'You shouldn’t go.'],
      ],
      tableEn: [
        ['Affirmative', 'Negative'],
        ['I am late.', 'I’m not late.'],
        ['It was easy.', 'It wasn’t easy.'],
        ['We have got time.', 'We haven’t got time.'],
        ['She plays golf.', 'She doesn’t play golf.'],
        ['They went out.', 'They didn’t go out.'],
        ['You should go.', 'You shouldn’t go.'],
      ],
      examples: [{ en: 'I couldn’t sleep, so I didn’t go to work.', fr: 'Je n’ai pas pu dormir, alors je ne suis pas allé au travail.' }],
    },
    {
      title: 'Une seule négation',
      titleEn: 'Only one negative',
      fr: 'En anglais, on n’utilise qu’une seule négation par phrase. « Je ne vois personne » = I don’t see anybody ou I see nobody (et non « I don’t see nobody »).',
      en: 'Use only one negative word: I didn’t say anything (not “I didn’t say nothing”).',
      examples: [{ en: 'We didn’t buy anything. / We bought nothing.', fr: 'Nous n’avons rien acheté.' }],
    },
  ],
  exercises: [
    {
      type: 'transform',
      instruction: { fr: 'Mets la phrase à la forme négative (formes courtes).', en: 'Make the sentence negative (short forms).' },
      items: [
        { prompt: 'She is coming.', answers: ['She isn’t coming.', 'She’s not coming.'] },
        { prompt: 'I have finished.', answers: ['I haven’t finished.'] },
        { prompt: 'They can come.', answers: ['They can’t come.'] },
        { prompt: 'He likes jazz.', answers: ['He doesn’t like jazz.'] },
        { prompt: 'We saw the film.', answers: ['We didn’t see the film.'] },
        { prompt: 'It will rain.', answers: ['It won’t rain.'] },
        { prompt: 'You were right.', answers: ['You weren’t right.'] },
        { prompt: 'I should go.', answers: ['I shouldn’t go.'] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme négative.', en: 'Choose the correct negative form.' },
      items: [
        { prompt: 'My phone ___ working.', options: ['doesn’t', 'isn’t', 'hasn’t'], answer: 1 },
        { prompt: 'I ___ understand the question.', options: ['don’t', 'am not', 'haven’t'], answer: 0 },
        { prompt: 'She ___ been to Japan.', options: ['doesn’t', 'hasn’t', 'isn’t'], answer: 1 },
        { prompt: 'We ___ go out last night.', options: ['weren’t', 'didn’t', 'haven’t'], answer: 1 },
        { prompt: 'They ___ at home yesterday.', options: ['didn’t', 'weren’t', 'wasn’t'], answer: 1 },
        { prompt: 'He ___ drive. He’s too young.', options: ['can’t', 'doesn’t can', 'isn’t'], answer: 0 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I don’t know nothing.', answers: ['I don’t know anything.', 'I know nothing.'] },
        { prompt: 'She not likes fish.', answers: ['She doesn’t like fish.'] },
        { prompt: 'They didn’t went home.', answers: ['They didn’t go home.'] },
        { prompt: 'He doesn’t can swim.', answers: ['He can’t swim.'] },
        { prompt: 'I haven’t seen nobody.', answers: ['I haven’t seen anybody.', 'I haven’t seen anyone.', 'I have seen nobody.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['I', 'didn’t', 'buy', 'anything.'], fr: 'Je n’ai rien acheté.' },
        { words: ['She', 'hasn’t', 'called', 'me', 'yet.'], fr: 'Elle ne m’a pas encore appelé.' },
        { words: ['We', 'weren’t', 'at', 'home', 'yesterday.'], fr: 'Nous n’étions pas à la maison hier.' },
        { words: ['He', 'doesn’t', 'eat', 'breakfast.'], fr: 'Il ne prend pas de petit-déjeuner.' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Je ne suis pas d’accord.', answers: ['I don’t agree.', 'I disagree.'] },
        { prompt: 'Elle n’a pas répondu.', answers: ['She didn’t answer.', 'She hasn’t answered.', 'She didn’t reply.', 'She hasn’t replied.'] },
        { prompt: 'Nous ne pouvons pas rester.', answers: ['We can’t stay.'] },
        { prompt: 'Il ne viendra pas.', answers: ['He won’t come.'] },
        { prompt: 'Je n’ai rien dit.', answers: ['I didn’t say anything.', 'I said nothing.'] },
      ],
    },
  ],
})
