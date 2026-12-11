import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 16,
  title: 'Just, already, yet',
  titleEn: 'Just, already, yet',
  summary: {
    fr: 'Préciser quand une action a eu lieu avec le present perfect : I’ve just arrived, she’s already left, have you finished yet?',
    en: 'Using just, already and yet with the present perfect.',
  },
  lesson: [
    {
      title: 'Just = « venir de »',
      titleEn: 'Just = a short time ago',
      fr: 'just indique qu’une action vient de se produire. Il se place entre have/has et le participe passé.\n• I’ve just finished my homework. → Je viens de finir mes devoirs.\n• The bus has just left. → Le bus vient de partir.',
      en: 'just = a short time ago. Position: have/has + just + past participle.',
      examples: [{ en: 'Don’t sit there — I’ve just painted that chair!', fr: 'Ne t’assieds pas là, je viens de peindre cette chaise !' }],
    },
    {
      title: 'Already = « déjà »',
      titleEn: 'Already = sooner than expected',
      fr: 'already signifie « déjà », souvent plus tôt que prévu. Il se place aussi entre have/has et le participe.\n• She has already read the book. → Elle a déjà lu le livre.',
      en: 'already = before now, often sooner than expected. have/has + already + past participle.',
      examples: [{ en: 'Do you want to see the film? — No, I’ve already seen it.', fr: 'Tu veux voir le film ? — Non, je l’ai déjà vu.' }],
    },
    {
      title: 'Yet = « déjà ? » / « pas encore »',
      titleEn: 'Yet in questions and negatives',
      fr: 'yet s’emploie dans les questions et les phrases négatives, et se place en fin de phrase.\n• Have you finished yet? → Tu as déjà fini ?\n• I haven’t finished yet. → Je n’ai pas encore fini.',
      en: 'yet goes at the end of questions (= so far?) and negatives (= not so far).',
      table: [
        ['Mot', 'Type de phrase', 'Place'],
        ['just', 'affirmative', 'have + just + participe'],
        ['already', 'affirmative (ou question)', 'have + already + participe'],
        ['yet', 'question / négative', 'en fin de phrase'],
      ],
      tableEn: [
        ['Word', 'Sentence type', 'Position'],
        ['just', 'positive', 'have + just + participle'],
        ['already', 'positive (or question)', 'have + already + participle'],
        ['yet', 'question / negative', 'end of the sentence'],
      ],
      examples: [{ en: 'Has the parcel arrived yet? — No, not yet.', fr: 'Le colis est-il arrivé ? — Non, pas encore.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis just, already ou yet.', en: 'Choose just, already or yet.' },
      items: [
        { prompt: 'Have you done your homework ___?', options: ['just', 'already', 'yet'], answer: 2 },
        { prompt: 'I’m not hungry. I’ve ___ eaten.', options: ['yet', 'already', 'still'], answer: 1 },
        { prompt: 'He hasn’t called me ___.', options: ['yet', 'just', 'already'], answer: 0 },
        { prompt: 'Wow, you’ve ___ finished? That was fast!', options: ['yet', 'already', 'ever'], answer: 1 },
        { prompt: 'Sorry, Mr Lee has ___ gone out. He left a minute ago.', options: ['just', 'yet', 'never'], answer: 0 },
        { prompt: 'The film hasn’t started ___.', options: ['already', 'just', 'yet'], answer: 2 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec le present perfect et le mot entre parenthèses.', en: 'Complete with the present perfect and the word in brackets.' },
      items: [
        { prompt: 'I ___ (just / see) your brother.', blanks: [['’ve just seen', 'have just seen']] },
        { prompt: 'She ___ (already / leave).', blanks: [['’s already left', 'has already left']] },
        { prompt: 'We ___ (not / decide) yet.', blanks: [['haven’t decided', 'have not decided']] },
        { prompt: 'They ___ (just / buy) a house.', blanks: [['’ve just bought', 'have just bought']] },
        { prompt: '___ you ___ (pay) yet?', blanks: [['Have'], ['paid']] },
        { prompt: 'The rain ___ (just / stop).', blanks: [['’s just stopped', 'has just stopped']] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['I’ve', 'just', 'had', 'lunch.'], fr: 'Je viens de déjeuner.' },
        { words: ['Have', 'you', 'booked', 'the', 'tickets', 'yet?'], fr: 'As-tu déjà réservé les billets ?' },
        { words: ['She', 'has', 'already', 'told', 'me.'], fr: 'Elle me l’a déjà dit.' },
        { words: ['We', 'haven’t', 'met', 'him', 'yet.'], fr: 'Nous ne l’avons pas encore rencontré.' },
        { words: ['The', 'guests', 'have', 'just', 'arrived.'], fr: 'Les invités viennent d’arriver.' },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I have yet finished.', answers: ['I have already finished.', 'I have just finished.', 'I haven’t finished yet.'] },
        { prompt: 'Have you yet eaten?', answers: ['Have you eaten yet?'] },
        { prompt: 'She has just went out.', answers: ['She has just gone out.'] },
        { prompt: 'I haven’t already seen it.', answers: ['I haven’t seen it yet.'] },
        { prompt: 'He just has arrived.', answers: ['He has just arrived.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Je viens d’arriver.', answers: ['I have just arrived.', 'I just arrived.'] },
        { prompt: 'Tu as déjà fini ?', answers: ['Have you finished yet?', 'Have you already finished?'] },
        { prompt: 'Il n’a pas encore répondu.', answers: ['He hasn’t answered yet.', 'He hasn’t replied yet.'] },
        { prompt: 'Nous avons déjà mangé.', answers: ['We have already eaten.'] },
        { prompt: 'Le train vient de partir.', answers: ['The train has just left.', 'The train just left.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque situation à la bonne phrase.', en: 'Match each situation with the right sentence.' },
      pairs: [
        ['Your hair is wet.', 'I’ve just had a shower.'],
        ['Do you want to watch this film?', 'No, I’ve already seen it.'],
        ['Is the report ready?', 'Not yet, sorry.'],
        ['Why are you so happy?', 'I’ve just passed my exam!'],
        ['Shall I tell Sam?', 'No need, I’ve already told him.'],
      ],
    },
  ],
})
