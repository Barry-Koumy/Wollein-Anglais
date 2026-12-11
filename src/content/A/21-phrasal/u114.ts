import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 114,
  title: 'Go in, fall off, run away…',
  titleEn: 'Go in, fall off, run away…',
  summary: {
    fr: 'Les verbes à particule de mouvement : verbe + in, out, on, off, up, down, away, back, over, round.',
    en: 'Phrasal verbs of movement: verb + in, out, up, down, away, back, off, over, round.',
  },
  lesson: [
    {
      title: 'Verbe + particule',
      titleEn: 'Verb + particle',
      fr: 'Un verbe à particule (phrasal verb) est un verbe suivi d’un petit mot (in, out, up, down, away, back, off…). La particule indique souvent la direction :\n• in / out : come in (entrer), go out (sortir)\n• up / down : stand up (se lever), sit down (s’asseoir)\n• away : run away (s’enfuir), go away (partir)\n• back : come back (revenir), go back (retourner)\n• off : fall off (tomber de), take off (décoller)\n• round : turn round (se retourner)',
      en: 'in/out (come in), up/down (sit down), away (run away), back (come back), off (fall off), round (turn round).',
      table: [
        ['Verbe', 'Sens'],
        ['come in', 'entrer'],
        ['get up', 'se lever (du lit)'],
        ['sit down', 's’asseoir'],
        ['go away', 's’en aller'],
        ['come back', 'revenir'],
        ['fall over', 'tomber (par terre)'],
      ],
      tableEn: [
        ['Verb', 'Meaning'],
        ['come in', 'enter'],
        ['get up', 'leave your bed'],
        ['sit down', 'take a seat'],
        ['go away', 'leave'],
        ['come back', 'return'],
        ['fall over', 'fall to the ground'],
      ],
      examples: [{ en: 'The door was open, so I went in.', fr: 'La porte était ouverte, alors je suis entré.' }],
    },
    {
      title: 'Sens figurés',
      titleEn: 'Other meanings',
      fr: 'Certains verbes à particule ont un sens qui n’est pas évident :\n• break down = tomber en panne · take off = décoller (avion)\n• look out! = attention ! · hold on = attendre, ne pas raccrocher\n• get on (with someone) = bien s’entendre · carry on = continuer\n• slow down = ralentir · speak up = parler plus fort',
      en: 'break down (stop working), take off (leave the ground), look out!, hold on, carry on, slow down, speak up.',
      examples: [{ en: 'Our car broke down on the motorway.', fr: 'Notre voiture est tombée en panne sur l’autoroute.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne particule.', en: 'Choose the correct particle.' },
      items: [
        { prompt: 'Please come ___ and sit ___.', options: ['in / down', 'out / up', 'back / off'], answer: 0 },
        { prompt: 'The plane took ___ at six o’clock.', options: ['up', 'off', 'away'], answer: 1 },
        { prompt: 'I’m going out. I’ll be ___ in an hour.', options: ['back', 'away', 'off'], answer: 0 },
        { prompt: 'The thief ran ___ before the police arrived.', options: ['away', 'back', 'in'], answer: 0 },
        { prompt: 'Look ___! There’s a car coming!', options: ['out', 'in', 'up'], answer: 0 },
        { prompt: 'I can’t hear you. Can you speak ___?', options: ['up', 'down', 'off'], answer: 0 },
        { prompt: 'He fell ___ his bike and hurt his knee.', options: ['off', 'out', 'away'], answer: 0 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec in, out, up, down, away, back, off ou on.', en: 'Complete with in, out, up, down, away, back, off or on.' },
      items: [
        { prompt: 'Hold ___, I’ll get a pen.', blanks: [['on']] },
        { prompt: 'Our car broke ___ in the middle of nowhere.', blanks: [['down']] },
        { prompt: 'Don’t stop. Carry ___!', blanks: [['on']] },
        { prompt: 'She stood ___ and left the room.', blanks: [['up']] },
        { prompt: 'Go ___! I don’t want to talk to you.', blanks: [['away']] },
        { prompt: 'You’re driving too fast. Slow ___!', blanks: [['down']] },
        { prompt: 'Let’s eat ___ tonight. I don’t want to cook.', blanks: [['out']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'Please sit up. (asseyez-vous)', answers: ['Please sit down.'] },
        { prompt: 'The car broke up. (panne)', answers: ['The car broke down.'] },
        { prompt: 'I’ll come again back tomorrow.', answers: ['I’ll come back tomorrow.'] },
        { prompt: 'She got off the bed at seven.', answers: ['She got out of bed at seven.', 'She got up at seven.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['The', 'bus', 'broke', 'down', 'again.'], fr: 'Le bus est encore tombé en panne.' },
        { words: ['When', 'are', 'you', 'coming', 'back?'], fr: 'Quand reviens-tu ?' },
        { words: ['Please', 'sit', 'down', 'and', 'relax.'], fr: 'Asseyez-vous et détendez-vous.' },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque verbe à son sens.', en: 'Match each verb with its meaning.' },
      pairs: [
        ['take off', 'leave the ground (a plane)'],
        ['break down', 'stop working (a machine)'],
        ['come back', 'return'],
        ['look out', 'be careful'],
        ['carry on', 'continue'],
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Entrez !', answers: ['Come in!'] },
        { prompt: 'Asseyez-vous, s’il vous plaît.', answers: ['Sit down, please.', 'Please sit down.'] },
        { prompt: 'Je reviens tout de suite.', answers: ['I’ll be right back.', 'I’ll come back right away.', 'I’ll be back in a minute.'] },
        { prompt: 'L’avion a décollé.', answers: ['The plane took off.', 'The plane has taken off.'] },
        { prompt: 'Attention !', answers: ['Look out!', 'Watch out!', 'Be careful!'] },
      ],
    },
  ],
})
