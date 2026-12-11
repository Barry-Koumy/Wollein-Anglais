import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 95,
  title: 'Still, yet, already',
  titleEn: 'Still, yet, already',
  summary: {
    fr: 'still (encore, toujours), yet (pas encore / déjà ? en question), already (déjà) : sens et place.',
    en: 'still (continuing), yet (negatives and questions), already (sooner than expected).',
  },
  lesson: [
    {
      title: 'Still = toujours, encore',
      titleEn: 'still = continuing',
      fr: 'still indique qu’une situation continue, qu’elle n’a pas changé. Il se place avant le verbe principal ou après be.\n• It’s ten o’clock and Sam is still in bed.\n• Do you still live in Leeds?\n• I still don’t understand. (avant l’auxiliaire négatif)',
      en: 'still = something continues, hasn’t changed: He’s still in bed. I still don’t understand.',
      examples: [{ en: 'It stopped raining an hour ago, but it’s still cold.', fr: 'Il a arrêté de pleuvoir il y a une heure, mais il fait toujours froid.' }],
    },
    {
      title: 'Yet et already',
      titleEn: 'yet and already',
      fr: '• yet = encore (négation) / déjà (question). Il se place à la fin de la phrase, surtout avec le present perfect :\n  Has the film started yet? — No, not yet. I haven’t finished yet.\n• already = déjà, plus tôt que prévu. Il se place avant le verbe principal ou après be :\n  I’ve already eaten. She’s already here!',
      en: 'yet at the end of negatives and questions (Have you finished yet?). already before the main verb (I’ve already eaten).',
      table: [
        ['Mot', 'Phrase', 'Place'],
        ['still', 'She’s still asleep.', 'avant le verbe / après be'],
        ['yet', 'He hasn’t called yet.', 'en fin de phrase'],
        ['already', 'We’ve already paid.', 'avant le verbe / après be'],
      ],
      tableEn: [
        ['Word', 'Sentence', 'Position'],
        ['still', 'She’s still asleep.', 'before the verb / after be'],
        ['yet', 'He hasn’t called yet.', 'at the end'],
        ['already', 'We’ve already paid.', 'before the verb / after be'],
      ],
      examples: [{ en: 'Is dinner ready yet? — Yes, it’s already on the table.', fr: 'Le dîner est prêt ? — Oui, il est déjà sur la table.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis still, yet ou already.', en: 'Choose still, yet or already.' },
      items: [
        { prompt: 'Have you done your homework ___?', options: ['still', 'yet', 'already'], answer: 1 },
        { prompt: 'I’ve ___ seen this film. Let’s watch something else.', options: ['still', 'yet', 'already'], answer: 2 },
        { prompt: 'He’s 40, but he ___ lives with his parents.', options: ['still', 'yet', 'already'], answer: 0 },
        { prompt: 'The shop hasn’t opened ___.', options: ['still', 'yet', 'already'], answer: 1 },
        { prompt: 'Is it ___ raining? I want to go out.', options: ['still', 'yet', 'already'], answer: 0 },
        { prompt: 'Wow, you’re ___ here! You’re early.', options: ['still', 'yet', 'already'], answer: 2 },
        { prompt: 'I ___ don’t know the answer.', options: ['still', 'yet', 'already'], answer: 0 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec still, yet ou already.', en: 'Complete with still, yet or already.' },
      items: [
        { prompt: 'Don’t tell me the end. I haven’t finished the book ___.', blanks: [['yet']] },
        { prompt: 'Do you ___ play the guitar?', blanks: [['still']] },
        { prompt: 'We don’t need to buy bread. I’ve ___ bought some.', blanks: [['already']] },
        { prompt: 'Has the post arrived ___?', blanks: [['yet']] },
        { prompt: 'It’s midnight and the neighbours are ___ having a party.', blanks: [['still']] },
        { prompt: 'She’s only 8, but she can ___ read very well.', blanks: [['already']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I haven’t yet finished.', answers: ['I haven’t finished yet.'] },
        { prompt: 'She is yet at work. (toujours)', answers: ['She is still at work.'] },
        { prompt: 'Have you eaten already? → (question neutre)', answers: ['Have you eaten yet?'] },
        { prompt: 'He lives still in Paris.', answers: ['He still lives in Paris.'] },
        { prompt: 'I have finished already my work.', answers: ['I have already finished my work.', 'I have finished my work already.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['Has', 'the', 'bus', 'left', 'yet?'], fr: 'Le bus est-il déjà parti ?' },
        { words: ['I’ve', 'already', 'told', 'you.'], fr: 'Je te l’ai déjà dit.' },
        { words: ['Are', 'you', 'still', 'hungry?'], fr: 'As-tu encore faim ?' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Il pleut encore.', answers: ['It’s still raining.', 'It is still raining.'] },
        { prompt: 'Je n’ai pas encore mangé.', answers: ['I haven’t eaten yet.', 'I have not eaten yet.'] },
        { prompt: 'Elle est déjà partie.', answers: ['She has already left.', 'She’s already left.', 'She has already gone.'] },
        { prompt: 'Tu as fini ? (déjà)', answers: ['Have you finished yet?', 'Have you already finished?'] },
      ],
    },
  ],
})
