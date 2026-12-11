import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 115,
  title: 'Put on your shoes / put your shoes on',
  titleEn: 'Put on your shoes / put your shoes on',
  summary: {
    fr: 'Les verbes à particule avec un complément : put on your coat / put your coat on / put it on.',
    en: 'Phrasal verbs with an object: put on your coat / put your coat on / put it on.',
  },
  lesson: [
    {
      title: 'Deux places pour le nom',
      titleEn: 'Two positions for the noun',
      fr: 'Avec beaucoup de verbes à particule (put on, take off, turn on/off, pick up, throw away, give back, write down, try on, wake up, fill in…), le complément peut se placer avant ou après la particule :\n• Put on your coat. = Put your coat on.\n• Turn off the light. = Turn the light off.\n• Pick up that paper. = Pick that paper up.',
      en: 'With a noun, the object can go before or after the particle: put on your coat = put your coat on.',
      table: [
        ['Verbe', 'Sens', 'Exemple'],
        ['put on', 'mettre (vêtement)', 'Put on your hat.'],
        ['take off', 'enlever', 'Take your shoes off.'],
        ['turn on / off', 'allumer / éteindre', 'Turn off the TV.'],
        ['throw away', 'jeter', 'Throw away those old papers.'],
        ['give back', 'rendre', 'Give me back my pen!'],
        ['try on', 'essayer (vêtement)', 'Can I try these jeans on?'],
      ],
      tableEn: [
        ['Verb', 'Meaning', 'Example'],
        ['put on', 'start wearing', 'Put on your hat.'],
        ['take off', 'remove', 'Take your shoes off.'],
        ['turn on / off', 'start / stop a machine', 'Turn off the TV.'],
        ['throw away', 'put in the bin', 'Throw away those old papers.'],
        ['give back', 'return', 'Give me back my pen!'],
        ['try on', 'test clothes', 'Can I try these jeans on?'],
      ],
      examples: [{ en: 'It’s cold. Put a jumper on.', fr: 'Il fait froid. Mets un pull.' }],
    },
    {
      title: 'Avec un pronom : au milieu !',
      titleEn: 'With a pronoun: in the middle!',
      fr: 'Quand le complément est un pronom (it, them, me, him, her…), il se place obligatoirement entre le verbe et la particule :\n• Put it on. (et non « Put on it »)\n• Turn them off.\n• Can you wake me up at seven?\n• I wrote it down so I wouldn’t forget.',
      en: 'A pronoun must go between the verb and the particle: put it on (not “put on it”), turn them off, wake me up.',
      examples: [{ en: 'These shoes are dirty. Take them off before you come in.', fr: 'Ces chaussures sont sales. Enlève-les avant d’entrer.' }],
    },
  ],
  exercises: [
    {
      type: 'transform',
      instruction: { fr: 'Remplace le nom par it ou them.', en: 'Replace the noun with it or them.' },
      items: [
        { prompt: 'Put on your coat.', answers: ['Put it on.'] },
        { prompt: 'Turn off the lights.', answers: ['Turn them off.'] },
        { prompt: 'Throw away this box.', answers: ['Throw it away.'] },
        { prompt: 'Take off your boots.', answers: ['Take them off.'] },
        { prompt: 'Write down the address.', answers: ['Write it down.'] },
        { prompt: 'Give back my keys!', answers: ['Give them back!', 'Give me them back!', 'Give them back to me!'] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la phrase correcte.', en: 'Choose the correct sentence.' },
      items: [
        { prompt: '—', options: ['Turn on it.', 'Turn it on.'], answer: 1 },
        { prompt: '—', options: ['Pick up your toys.', 'Pick your up toys.'], answer: 0 },
        { prompt: '—', options: ['Can I try on them?', 'Can I try them on?'], answer: 1 },
        { prompt: '—', options: ['Wake me up at six.', 'Wake up me at six.'], answer: 0 },
        { prompt: '—', options: ['Take off your hat.', 'Take off it.'], answer: 0 },
        { prompt: '—', options: ['She filled in the form.', 'She filled in it.'], answer: 0 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I liked the dress, so I tried on it.', answers: ['I liked the dress, so I tried it on.'] },
        { prompt: 'The radio is too loud. Turn down it.', answers: ['The radio is too loud. Turn it down.'] },
        { prompt: 'This is your book. I’m giving back it.', answers: ['This is your book. I’m giving it back.'] },
        { prompt: 'Those are old. Throw away them.', answers: ['Those are old. Throw them away.'] },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec on, off, up, down, away ou back.', en: 'Complete with on, off, up, down, away or back.' },
      items: [
        { prompt: 'It’s dark. Can you turn the light ___?', blanks: [['on']] },
        { prompt: 'Take your shoes ___, please. The floor is clean.', blanks: [['off']] },
        { prompt: 'Don’t throw that ___! I still need it.', blanks: [['away']] },
        { prompt: 'Write the number ___ before you forget it.', blanks: [['down']] },
        { prompt: 'Can you pick me ___ from the station?', blanks: [['up']] },
        { prompt: 'Lend me your bike. I’ll give it ___ tomorrow.', blanks: [['back']] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Mets ton manteau.', answers: ['Put your coat on.', 'Put on your coat.'] },
        { prompt: 'Éteins la télé.', answers: ['Turn off the TV.', 'Turn the TV off.', 'Switch off the TV.', 'Switch the TV off.'] },
        { prompt: 'Enlève-les.', answers: ['Take them off.'] },
        { prompt: 'Je peux l’essayer ?', answers: ['Can I try it on?', 'May I try it on?', 'Could I try it on?'] },
        { prompt: 'Réveille-moi à sept heures.', answers: ['Wake me up at seven.', 'Wake me up at seven o’clock.', 'Wake me up at 7.'] },
      ],
    },
  ],
})
