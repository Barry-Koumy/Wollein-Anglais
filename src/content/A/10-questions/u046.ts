import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 46,
  title: 'Prépositions en fin de question',
  titleEn: 'Prepositions at the end of questions',
  summary: {
    fr: 'Placer la préposition à la fin : Who are you talking to? What is it about?',
    en: 'In everyday English, prepositions usually go at the end of questions.',
  },
  lesson: [
    {
      title: 'La préposition reste à la fin',
      titleEn: 'The preposition stays at the end',
      fr: 'En français, la préposition commence la question (« À qui parles-tu ? »). En anglais courant, elle se met à la fin.\n• Who are you talking to?\n• Where are you from?\n• What are you looking at?\n• Who did you go with?',
      en: 'Who are you talking to? Where are you from? What are you looking at?',
      table: [
        ['Français', 'Anglais'],
        ['D’où viens-tu ?', 'Where are you from?'],
        ['Avec qui vis-tu ?', 'Who do you live with?'],
        ['De quoi parle le livre ?', 'What is the book about?'],
        ['Pour qui est ce cadeau ?', 'Who is this present for?'],
      ],
      tableEn: [
        ['French', 'English'],
        ['D’où viens-tu ?', 'Where are you from?'],
        ['Avec qui vis-tu ?', 'Who do you live with?'],
        ['De quoi parle le livre ?', 'What is the book about?'],
        ['Pour qui est ce cadeau ?', 'Who is this present for?'],
      ],
      examples: [{ en: 'What are you worried about?', fr: 'Qu’est-ce qui t’inquiète ?' }],
    },
    {
      title: 'What… for ? / What… like ?',
      titleEn: 'What… for? / What… like?',
      fr: 'Deux expressions très utiles :\n• What… for? = Pourquoi ? / Pour quoi faire ? → What did you do that for?\n• What is… like? = Comment est… ? → What’s your new teacher like?',
      en: 'What… for? = why? / What is… like? = describe it.',
      examples: [{ en: 'What was the weather like in Rome?', fr: 'Quel temps faisait-il à Rome ?' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Complète avec la préposition : to, from, about, with, for, at.', en: 'Complete with the preposition: to, from, about, with, for, at.' },
      items: [
        { prompt: 'Where is your teacher ___?', blanks: [['from']] },
        { prompt: 'Who are you waiting ___?', blanks: [['for']] },
        { prompt: 'What is this film ___?', blanks: [['about']] },
        { prompt: 'Who does she live ___?', blanks: [['with']] },
        { prompt: 'What are you looking ___?', blanks: [['at']] },
        { prompt: 'Who were you speaking ___?', blanks: [['to']] },
        { prompt: 'What’s your new flat ___?', blanks: [['like']] },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Pose la question sur le mot en majuscules.', en: 'Ask about the word in capitals.' },
      items: [
        { prompt: 'I’m thinking about MY EXAM.', answers: ['What are you thinking about?'] },
        { prompt: 'She went to the cinema with HER SISTER.', answers: ['Who did she go to the cinema with?', 'Who did she go with?'] },
        { prompt: 'This letter is for YOUR BROTHER.', answers: ['Who is this letter for?'] },
        { prompt: 'They come from SWEDEN.', answers: ['Where do they come from?', 'Where are they from?'] },
        { prompt: 'He is listening to JAZZ.', answers: ['What is he listening to?'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['Who', 'are', 'you', 'talking', 'to?'], fr: 'À qui parles-tu ?' },
        { words: ['What', 'is', 'the', 'story', 'about?'], fr: 'De quoi parle l’histoire ?' },
        { words: ['Where', 'is', 'your', 'friend', 'from?'], fr: 'D’où vient ton ami ?' },
        { words: ['What', 'was', 'the', 'hotel', 'like?'], fr: 'Comment était l’hôtel ?' },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'Where are you?  — I’m from Italy.', answers: ['Where are you from? — I’m from Italy.'] },
        { prompt: 'Who you are waiting for?', answers: ['Who are you waiting for?'] },
        { prompt: 'How is your new house like?', answers: ['What is your new house like?'] },
        { prompt: 'What does she talk about it?', answers: ['What does she talk about?'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'D’où viens-tu ?', answers: ['Where are you from?', 'Where do you come from?'] },
        { prompt: 'À quoi penses-tu ?', answers: ['What are you thinking about?', 'What are you thinking of?'] },
        { prompt: 'Avec qui es-tu venu ?', answers: ['Who did you come with?', 'Who have you come with?'] },
        { prompt: 'Comment est ton patron ?', answers: ['What is your boss like?'] },
        { prompt: 'Qui attends-tu ?', answers: ['Who are you waiting for?'] },
      ],
    },
  ],
})
