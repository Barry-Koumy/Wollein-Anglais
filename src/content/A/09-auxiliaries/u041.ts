import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 41,
  title: 'Questions de réaction : Have you? Are you?',
  titleEn: 'Reply questions: Have you? Are you?',
  summary: {
    fr: 'Réagir à ce que dit quelqu’un pour montrer son intérêt : I’ve just got married. — Have you? Congratulations!',
    en: 'Short reply questions to show interest or surprise.',
  },
  lesson: [
    {
      title: 'Montrer son intérêt',
      titleEn: 'Showing interest',
      fr: 'Pour réagir à une information (« Ah bon ? », « Vraiment ? »), on pose une mini-question avec l’auxiliaire de la phrase et le pronom sujet.\n• I’m moving to Canada. — Are you? Why?\n• Tom has bought a boat. — Has he?\n• I don’t eat meat. — Don’t you?\n• We saw a whale. — Did you? Wow!',
      en: 'Reply questions use the auxiliary + pronoun: Are you? Has he? Don’t you? Did you?',
      table: [
        ['Phrase', 'Réaction'],
        ['I’m tired.', 'Are you?'],
        ['She can speak Russian.', 'Can she?'],
        ['They live in a castle.', 'Do they?'],
        ['He didn’t pass.', 'Didn’t he?'],
      ],
      tableEn: [
        ['Statement', 'Reply'],
        ['I’m tired.', 'Are you?'],
        ['She can speak Russian.', 'Can she?'],
        ['They live in a castle.', 'Do they?'],
        ['He didn’t pass.', 'Didn’t he?'],
      ],
      examples: [{ en: 'I’ve never been on a plane. — Haven’t you? That’s surprising.', fr: 'Je n’ai jamais pris l’avion. — Ah bon ? C’est étonnant.' }],
    },
    {
      title: 'Les question tags : …, isn’t it?',
      titleEn: 'Question tags',
      fr: 'À la fin d’une phrase, on ajoute souvent un mini-question pour demander confirmation (« n’est-ce pas ? »). Si la phrase est affirmative, le tag est négatif, et inversement.\n• It’s a nice day, isn’t it?\n• You don’t smoke, do you?\n• She was there, wasn’t she?',
      en: 'Positive sentence → negative tag (It’s nice, isn’t it?). Negative sentence → positive tag (You don’t smoke, do you?).',
      examples: [{ en: 'You’ve met my brother, haven’t you?', fr: 'Tu as déjà rencontré mon frère, n’est-ce pas ?' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Écris la question de réaction.', en: 'Write the reply question.' },
      items: [
        { prompt: 'I’m learning Chinese. — ___ you?', blanks: [['Are']] },
        { prompt: 'My sister has three dogs. — ___ she?', blanks: [['Has', 'Does']] },
        { prompt: 'I don’t like chocolate. — ___ you?', blanks: [['Don’t', 'Do not']] },
        { prompt: 'We went to Iceland. — ___ you?', blanks: [['Did']] },
        { prompt: 'He can’t swim. — ___ he?', blanks: [['Can’t']] },
        { prompt: 'It was very expensive. — ___ it?', blanks: [['Was']] },
        { prompt: 'They’ll be here at six. — ___ they?', blanks: [['Will']] },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Ajoute le question tag.', en: 'Add the question tag.' },
      items: [
        { prompt: 'It’s cold today, ___ it?', blanks: [['isn’t']] },
        { prompt: 'You like pizza, ___ you?', blanks: [['don’t']] },
        { prompt: 'She isn’t married, ___ she?', blanks: [['is']] },
        { prompt: 'They live near here, ___ they?', blanks: [['don’t']] },
        { prompt: 'You didn’t call him, ___ you?', blanks: [['did']] },
        { prompt: 'He can drive, ___ he?', blanks: [['can’t']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne réaction.', en: 'Choose the correct reply.' },
      items: [
        { prompt: 'I work in a zoo.', options: ['Are you?', 'Do you?', 'Did you?'], answer: 1 },
        { prompt: 'My parents are on holiday.', options: ['Are they?', 'Do they?', 'Have they?'], answer: 0 },
        { prompt: 'I haven’t had breakfast.', options: ['Haven’t you?', 'Didn’t you?', 'Don’t you?'], answer: 0 },
        { prompt: 'Lucy got the job.', options: ['Has she?', 'Did she?', 'Does she?'], answer: 1 },
        { prompt: 'I won’t be at the party.', options: ['Won’t you?', 'Aren’t you?', 'Don’t you?'], answer: 0 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'It’s a nice day, is it?', answers: ['It’s a nice day, isn’t it?'] },
        { prompt: 'You don’t eat fish, don’t you?', answers: ['You don’t eat fish, do you?'] },
        { prompt: 'I live in Spain. — Are you?', answers: ['I live in Spain. — Do you?'] },
        { prompt: 'She was late, isn’t she?', answers: ['She was late, wasn’t she?'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['You’re', 'coming', 'tonight,', 'aren’t', 'you?'], fr: 'Tu viens ce soir, n’est-ce pas ?' },
        { words: ['It', 'wasn’t', 'expensive,', 'was', 'it?'], fr: 'Ce n’était pas cher, si ?' },
        { words: ['She', 'speaks', 'German,', 'doesn’t', 'she?'], fr: 'Elle parle allemand, n’est-ce pas ?' },
        { words: ['They', 'haven’t', 'arrived,', 'have', 'they?'], fr: 'Ils ne sont pas arrivés, si ?' },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque phrase à sa réaction.', en: 'Match each statement with its reply.' },
      pairs: [
        ['I’m getting married.', 'Are you? Congratulations!'],
        ['I’ve lost my phone again.', 'Have you? Oh no!'],
        ['Max doesn’t drink coffee.', 'Doesn’t he? I didn’t know.'],
        ['We saw a celebrity yesterday.', 'Did you? Who?'],
        ['My cat can open doors.', 'Can it? Clever cat!'],
      ],
    },
  ],
})
