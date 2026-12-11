import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 59,
  title: 'Pronoms sujets et compléments',
  titleEn: 'Subject and object pronouns',
  summary: {
    fr: 'I / me, he / him, she / her, we / us, they / them : choisir le pronom selon sa place dans la phrase.',
    en: 'I/me, he/him, she/her, we/us, they/them: subject or object?',
  },
  lesson: [
    {
      title: 'Sujet ou complément ?',
      titleEn: 'Subject or object?',
      fr: 'Le pronom sujet se place avant le verbe : c’est lui qui fait l’action. Le pronom complément se place après le verbe ou après une préposition.\n• I know her. → She knows me.\n• We saw them. → They saw us.\nyou et it ne changent pas.',
      en: 'Subject pronouns go before the verb; object pronouns go after a verb or a preposition. you and it do not change.',
      table: [
        ['Sujet', 'Complément'],
        ['I', 'me'],
        ['you', 'you'],
        ['he', 'him'],
        ['she', 'her'],
        ['it', 'it'],
        ['we', 'us'],
        ['they', 'them'],
      ],
      tableEn: [
        ['Subject', 'Object'],
        ['I', 'me'],
        ['you', 'you'],
        ['he', 'him'],
        ['she', 'her'],
        ['it', 'it'],
        ['we', 'us'],
        ['they', 'them'],
      ],
      examples: [{ en: 'I like Anna, and she likes me.', fr: 'J’aime bien Anna, et elle m’aime bien.' }],
    },
    {
      title: 'Après une préposition',
      titleEn: 'After a preposition',
      fr: 'Après with, for, to, about, from…, on utilise toujours le pronom complément.\n• Come with me.\n• This present is for them.\n• Are you talking about us?\nEt dans les réponses courtes : Who wants tea? — Me!',
      en: 'After prepositions use object pronouns: with me, for them, about us. Short answers: Me!',
      examples: [{ en: 'Can you give this letter to him?', fr: 'Tu peux lui donner cette lettre ?' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis le bon pronom.', en: 'Choose the correct pronoun.' },
      items: [
        { prompt: 'Where is Tom? I can’t see ___.', options: ['he', 'him', 'his'], answer: 1 },
        { prompt: '___ are my best friends.', options: ['They', 'Them', 'Their'], answer: 0 },
        { prompt: 'Lucy called ___ yesterday. (nous)', options: ['we', 'us', 'our'], answer: 1 },
        { prompt: 'This cake is for ___. (elle)', options: ['she', 'her', 'hers'], answer: 1 },
        { prompt: 'My parents? I phone ___ every Sunday.', options: ['they', 'them', 'their'], answer: 1 },
        { prompt: '___ and my brother went to the cinema.', options: ['I', 'Me', 'My'], answer: 0 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Remplace le mot entre parenthèses par un pronom complément.', en: 'Replace the word in brackets with an object pronoun.' },
      items: [
        { prompt: 'I don’t know ___. (that woman)', blanks: [['her']] },
        { prompt: 'Can you help ___? (my friends and me)', blanks: [['us']] },
        { prompt: 'Have you seen ___? (my keys)', blanks: [['them']] },
        { prompt: 'Please give the book to ___. (Mr Brown)', blanks: [['him']] },
        { prompt: 'I love ___. (this song)', blanks: [['it']] },
        { prompt: 'She’s waiting for ___. (the children)', blanks: [['them']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'Him is my teacher.', answers: ['He is my teacher.'] },
        { prompt: 'Can you call I later?', answers: ['Can you call me later?'] },
        { prompt: 'Come with we!', answers: ['Come with us!'] },
        { prompt: 'Them live in Berlin.', answers: ['They live in Berlin.'] },
        { prompt: 'I gave the money to she.', answers: ['I gave the money to her.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['She', 'invited', 'us', 'to', 'dinner.'], fr: 'Elle nous a invités à dîner.' },
        { words: ['I', 'bought', 'it', 'for', 'him.'], fr: 'Je l’ai acheté pour lui.' },
        { words: ['They', 'don’t', 'like', 'me.'], fr: 'Ils ne m’aiment pas.' },
        { words: ['Can', 'we', 'come', 'with', 'you?'], fr: 'On peut venir avec toi ?' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Je le connais.', answers: ['I know him.', 'I know it.'] },
        { prompt: 'Elle nous aide.', answers: ['She helps us.', 'She is helping us.'] },
        { prompt: 'Appelle-moi !', answers: ['Call me!', 'Phone me!'] },
        { prompt: 'C’est pour eux.', answers: ['It’s for them.', 'It is for them.'] },
        { prompt: 'Nous les avons vus.', answers: ['We saw them.', 'We have seen them.'] },
      ],
    },
  ],
})
