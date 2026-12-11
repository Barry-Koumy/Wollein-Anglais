import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 63,
  title: 'Pronoms réfléchis : myself, themselves…',
  titleEn: 'Reflexive pronouns: myself, themselves…',
  summary: {
    fr: 'Utiliser myself, yourself, themselves… quand le sujet et le complément sont la même personne.',
    en: 'myself, yourself, themselves… when subject and object are the same person.',
  },
  lesson: [
    {
      title: 'Sujet = complément',
      titleEn: 'Subject = object',
      fr: 'On utilise un pronom réfléchi quand la personne fait l’action sur elle-même.\n• I cut myself. → Je me suis coupé.\n• They enjoyed themselves. → Ils se sont bien amusés.\nAttention : beaucoup de verbes pronominaux français ne le sont pas en anglais : se lever = get up, se laver = wash, s’habiller = get dressed, se sentir = feel, se détendre = relax.',
      en: 'Use a reflexive pronoun when subject and object are the same: I cut myself. But: get up, wash, feel, relax (no reflexive).',
      table: [
        ['Sujet', 'Réfléchi'],
        ['I', 'myself'],
        ['you (sing.)', 'yourself'],
        ['he / she / it', 'himself / herself / itself'],
        ['we', 'ourselves'],
        ['you (plur.)', 'yourselves'],
        ['they', 'themselves'],
      ],
      tableEn: [
        ['Subject', 'Reflexive'],
        ['I', 'myself'],
        ['you (singular)', 'yourself'],
        ['he / she / it', 'himself / herself / itself'],
        ['we', 'ourselves'],
        ['you (plural)', 'yourselves'],
        ['they', 'themselves'],
      ],
      examples: [{ en: 'Help yourself to some cake!', fr: 'Sers-toi du gâteau !' }],
    },
    {
      title: 'By myself et each other',
      titleEn: 'by myself and each other',
      fr: '• by myself / by yourself… = tout seul : She lives by herself.\n• each other = l’un l’autre (deux personnes, action réciproque) :\n  They looked at themselves. → Ils se sont regardés eux-mêmes (dans un miroir).\n  They looked at each other. → Ils se sont regardés (l’un l’autre).',
      en: 'by myself = alone. each other = one another: They love each other.',
      examples: [{ en: 'Tom and Lisa phone each other every day.', fr: 'Tom et Lisa s’appellent tous les jours.' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Complète avec un pronom réfléchi.', en: 'Complete with a reflexive pronoun.' },
      items: [
        { prompt: 'Be careful! You’ll hurt ___.', blanks: [['yourself']] },
        { prompt: 'He taught ___ to play the guitar.', blanks: [['himself']] },
        { prompt: 'We really enjoyed ___ at the party.', blanks: [['ourselves']] },
        { prompt: 'She looked at ___ in the mirror.', blanks: [['herself']] },
        { prompt: 'I made this cake ___.', blanks: [['myself']] },
        { prompt: 'The children dressed ___ today.', blanks: [['themselves']] },
        { prompt: 'The door closes by ___.', blanks: [['itself']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne réponse.', en: 'Choose the correct answer.' },
      items: [
        { prompt: 'Anna and Ben write to ___ every week.', options: ['themselves', 'each other'], answer: 1 },
        { prompt: 'I usually get ___ at seven.', options: ['up', 'myself up'], answer: 0 },
        { prompt: 'My grandmother lives by ___.', options: ['her', 'herself'], answer: 1 },
        { prompt: 'Do you feel ___ today?', options: ['better', 'yourself better'], answer: 0 },
        { prompt: 'Did you paint the room ___?', options: ['yourself', 'by you'], answer: 0 },
        { prompt: 'The two brothers don’t speak to ___.', options: ['themselves', 'each other'], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I wash myself my hair every day.', answers: ['I wash my hair every day.'] },
        { prompt: 'She relaxed herself on the beach.', answers: ['She relaxed on the beach.'] },
        { prompt: 'They enjoyed themself.', answers: ['They enjoyed themselves.'] },
        { prompt: 'He hurt hisself.', answers: ['He hurt himself.'] },
        { prompt: 'We love ourselves very much. (l’un l’autre)', answers: ['We love each other very much.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['Help', 'yourselves', 'to', 'drinks.'], fr: 'Servez-vous à boire.' },
        { words: ['She', 'went', 'on', 'holiday', 'by', 'herself.'], fr: 'Elle est partie en vacances toute seule.' },
        { words: ['They', 'smiled', 'at', 'each', 'other.'], fr: 'Ils se sont souri.' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Je me suis coupé.', answers: ['I cut myself.', 'I have cut myself.'] },
        { prompt: 'Amusez-vous bien ! (à un groupe)', answers: ['Enjoy yourselves!'] },
        { prompt: 'Il vit tout seul.', answers: ['He lives by himself.', 'He lives alone.', 'He lives on his own.'] },
        { prompt: 'Ils se connaissent bien.', answers: ['They know each other well.'] },
      ],
    },
  ],
})
