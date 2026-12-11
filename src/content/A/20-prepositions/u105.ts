import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 105,
  title: 'Before, after, during, while',
  titleEn: 'Before, after, during, while',
  summary: {
    fr: 'Situer une action dans le temps : before / after (avant / après), during + nom, while + proposition.',
    en: 'before / after, during + noun, while + subject + verb.',
  },
  lesson: [
    {
      title: 'Before et after',
      titleEn: 'before and after',
      fr: 'before (avant) et after (après) peuvent être suivis :\n• d’un nom : before lunch, after the film\n• d’une proposition : before you leave, after we finished\n• d’un verbe en -ing : before going to bed, after eating (et non « before to go »)',
      en: 'before / after + noun (before lunch), + clause (after we finished), + -ing (before going to bed).',
      examples: [{ en: 'Always wash your hands before eating.', fr: 'Lave-toi toujours les mains avant de manger.' }],
    },
    {
      title: 'During ou while ?',
      titleEn: 'during or while?',
      fr: 'Les deux signifient « pendant », mais :\n• during + nom : during the film, during the night, during my holiday\n• while + sujet + verbe : while I was sleeping, while you were out\n• for + durée (combien de temps) : for two hours (et non « during two hours »)',
      en: 'during + noun (during the film); while + subject + verb (while I was asleep); for + length of time.',
      table: [
        ['Mot', '+', 'Exemple'],
        ['during', 'nom', 'during the lesson'],
        ['while', 'sujet + verbe', 'while she was cooking'],
        ['for', 'durée', 'for three weeks'],
        ['before / after', 'nom, -ing ou proposition', 'after leaving school'],
      ],
      tableEn: [
        ['Word', '+', 'Example'],
        ['during', 'noun', 'during the lesson'],
        ['while', 'subject + verb', 'while she was cooking'],
        ['for', 'period of time', 'for three weeks'],
        ['before / after', 'noun, -ing or clause', 'after leaving school'],
      ],
      examples: [{ en: 'Somebody called while you were in the shower.', fr: 'Quelqu’un a appelé pendant que tu étais sous la douche.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis during, while ou for.', en: 'Choose during, while or for.' },
      items: [
        { prompt: 'I fell asleep ___ the film.', options: ['during', 'while', 'for'], answer: 0 },
        { prompt: 'She called ___ I was having dinner.', options: ['during', 'while', 'for'], answer: 1 },
        { prompt: 'We stayed in Rome ___ a week.', options: ['during', 'while', 'for'], answer: 2 },
        { prompt: 'Don’t talk ___ the exam.', options: ['during', 'while', 'for'], answer: 0 },
        { prompt: 'I read a book ___ I was waiting.', options: ['during', 'while', 'for'], answer: 1 },
        { prompt: 'It rained ___ three days.', options: ['during', 'while', 'for'], answer: 2 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Mets le verbe entre parenthèses à la forme en -ing.', en: 'Put the verb in brackets in the -ing form.' },
      items: [
        { prompt: 'Brush your teeth before ___ (go) to bed.', blanks: [['going']] },
        { prompt: 'After ___ (finish) school, she went to university.', blanks: [['finishing']] },
        { prompt: 'Think carefully before ___ (answer).', blanks: [['answering']] },
        { prompt: 'I felt better after ___ (sleep) for a few hours.', blanks: [['sleeping']] },
        { prompt: 'Read the instructions before ___ (use) the machine.', blanks: [['using']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I lived there during three years.', answers: ['I lived there for three years.'] },
        { prompt: 'He called during I was out.', answers: ['He called while I was out.'] },
        { prompt: 'Before to leave, close the door.', answers: ['Before leaving, close the door.', 'Before you leave, close the door.'] },
        { prompt: 'She worked while the summer.', answers: ['She worked during the summer.'] },
        { prompt: 'I always read during I eat.', answers: ['I always read while I eat.', 'I always read while I’m eating.'] },
        { prompt: 'After eat, we went for a walk.', answers: ['After eating, we went for a walk.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'pendant le match', answers: ['during the match', 'during the game'] },
        { prompt: 'pendant deux heures', answers: ['for two hours'] },
        { prompt: 'avant de partir', answers: ['before leaving', 'before going'] },
        { prompt: 'J’ai lu pendant qu’il dormait.', answers: ['I read while he was sleeping.', 'I read while he slept.', 'I was reading while he was sleeping.'] },
        { prompt: 'après le dîner', answers: ['after dinner'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['I', 'met', 'him', 'during', 'my', 'holiday.'], fr: 'Je l’ai rencontré pendant mes vacances.' },
        { words: ['She', 'cooked', 'while', 'I', 'cleaned.'], fr: 'Elle a cuisiné pendant que je faisais le ménage.' },
        { words: ['We', 'went', 'home', 'after', 'the', 'concert.'], fr: 'Nous sommes rentrés après le concert.' },
      ],
    },
  ],
})
