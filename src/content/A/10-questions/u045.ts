import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 45,
  title: 'Who saw you ? / Who did you see ?',
  titleEn: 'Who saw you? / Who did you see?',
  summary: {
    fr: 'Distinguer les questions sur le sujet (Who called?) et sur le complément (Who did you call?).',
    en: 'Subject questions (Who called?) and object questions (Who did you call?).',
  },
  lesson: [
    {
      title: 'Question sur le sujet : pas de do',
      titleEn: 'Subject questions: no do',
      fr: 'Quand who ou what est le sujet de la phrase (celui qui fait l’action), on garde l’ordre de la phrase affirmative, sans do / does / did.\n• Someone called. → Who called? (et non « Who did call? »)\n• Something happened. → What happened?',
      en: 'When who/what is the subject, keep normal word order and don’t use do: Who called? What happened?',
      examples: [
        { en: 'Who lives in that house?', fr: 'Qui habite dans cette maison ?' },
        { en: 'What made that noise?', fr: 'Qu’est-ce qui a fait ce bruit ?' },
      ],
    },
    {
      title: 'Question sur le complément : avec do',
      titleEn: 'Object questions: with do',
      fr: 'Quand who ou what est le complément (celui qui subit l’action), on forme une question normale avec do / does / did.\n• Emma called someone. → Who did Emma call?\n• You saw something. → What did you see?',
      en: 'When who/what is the object, use a normal question with do: Who did Emma call?',
      table: [
        ['Phrase', 'Question sur le sujet', 'Question sur le complément'],
        ['Tom loves Anna.', 'Who loves Anna? — Tom.', 'Who does Tom love? — Anna.'],
        ['The dog bit the man.', 'What bit the man? — The dog.', 'Who did the dog bite? — The man.'],
      ],
      tableEn: [
        ['Sentence', 'Subject question', 'Object question'],
        ['Tom loves Anna.', 'Who loves Anna? — Tom.', 'Who does Tom love? — Anna.'],
        ['The dog bit the man.', 'What bit the man? — The dog.', 'Who did the dog bite? — The man.'],
      ],
      examples: [{ en: 'Who broke the window? — Who did you tell?', fr: 'Qui a cassé la fenêtre ? — À qui l’as-tu dit ?' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne question.', en: 'Choose the correct question.' },
      items: [
        { prompt: 'Somebody took my pen. → ___', options: ['Who took your pen?', 'Who did take your pen?'], answer: 0 },
        { prompt: 'Sam met somebody. → ___', options: ['Who met Sam?', 'Who did Sam meet?'], answer: 1 },
        { prompt: 'Something fell off the shelf. → ___', options: ['What fell off the shelf?', 'What did fall off the shelf?'], answer: 0 },
        { prompt: 'She bought something. → ___', options: ['What bought she?', 'What did she buy?'], answer: 1 },
        { prompt: 'Someone knows the answer. → ___', options: ['Who knows the answer?', 'Who does know the answer?'], answer: 0 },
        { prompt: 'They invited someone. → ___', options: ['Who invited them?', 'Who did they invite?'], answer: 1 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Écris la question avec who ou what.', en: 'Write the question with who or what.' },
      items: [
        { prompt: 'Someone opened the door. → Who ___ the door?', blanks: [['opened']] },
        { prompt: 'Lucy phoned someone. → Who ___ Lucy ___?', blanks: [['did'], ['phone']] },
        { prompt: 'Something happened last night. → What ___ last night?', blanks: [['happened']] },
        { prompt: 'Max wants something. → What ___ Max ___?', blanks: [['does'], ['want']] },
        { prompt: 'Somebody lives next door. → Who ___ next door?', blanks: [['lives']] },
        { prompt: 'You saw someone. → Who ___ you ___?', blanks: [['did'], ['see']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'Who did call you?', answers: ['Who called you?'] },
        { prompt: 'What did happen?', answers: ['What happened?'] },
        { prompt: 'Who you saw at the party?', answers: ['Who did you see at the party?'] },
        { prompt: 'Who does live here?', answers: ['Who lives here?'] },
        { prompt: 'What she said?', answers: ['What did she say?'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['Who', 'wrote', 'this', 'letter?'], fr: 'Qui a écrit cette lettre ?' },
        { words: ['Who', 'did', 'you', 'invite?'], fr: 'Qui as-tu invité ?' },
        { words: ['What', 'caused', 'the', 'fire?'], fr: 'Qu’est-ce qui a causé l’incendie ?' },
        { words: ['What', 'did', 'the', 'doctor', 'say?'], fr: 'Qu’a dit le médecin ?' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Qui a gagné ?', answers: ['Who won?'] },
        { prompt: 'Qui as-tu appelé ?', answers: ['Who did you call?', 'Who did you phone?'] },
        { prompt: 'Que s’est-il passé ?', answers: ['What happened?'] },
        { prompt: 'Qu’est-ce que tu as vu ?', answers: ['What did you see?'] },
        { prompt: 'Qui habite ici ?', answers: ['Who lives here?'] },
      ],
    },
  ],
})
