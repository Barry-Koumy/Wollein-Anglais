import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 99,
  title: 'If we go… / If you see…',
  titleEn: 'If we go… / If you see…',
  summary: {
    fr: 'Les conditions réelles : if + présent, will / impératif. If it rains, we’ll stay at home.',
    en: 'Real conditions: if + present, will / imperative.',
  },
  lesson: [
    {
      title: 'If + présent, will + verbe',
      titleEn: 'if + present, will + verb',
      fr: 'Pour parler d’une situation possible dans le futur, on utilise if + présent, puis will (ou un impératif, can, might…) dans l’autre partie.\n• If it rains tomorrow, we’ll stay at home.\n• If you see Anna, tell her to call me.\nComme avec when, pas de will après if : If I will have time ✗ → If I have time ✓',
      en: 'if + present simple, will / imperative: If it rains, we’ll stay home. No will after if.',
      table: [
        ['Condition (if + présent)', 'Résultat'],
        ['If you’re hungry,', 'there’s some cake.'],
        ['If it’s sunny,', 'we’ll go to the beach.'],
        ['If you need help,', 'call me.'],
        ['If we don’t hurry,', 'we’ll miss the train.'],
      ],
      tableEn: [
        ['Condition (if + present)', 'Result'],
        ['If you’re hungry,', 'there’s some cake.'],
        ['If it’s sunny,', 'we’ll go to the beach.'],
        ['If you need help,', 'call me.'],
        ['If we don’t hurry,', 'we’ll miss the train.'],
      ],
      examples: [{ en: 'If you don’t wear a coat, you’ll be cold.', fr: 'Si tu ne mets pas de manteau, tu auras froid.' }],
    },
    {
      title: 'If ou when ?',
      titleEn: 'if or when?',
      fr: '• if = peut-être (ce n’est pas sûr) : If I see Tom, I’ll tell him. (je ne sais pas si je le verrai)\n• when = c’est sûr, c’est seulement une question de moment : When I see Tom, I’ll tell him. (je vais le voir)\nLa proposition avec if peut aussi venir à la fin, sans virgule : I’ll tell him if I see him.',
      en: 'if = maybe; when = for sure. If-clause can also go at the end: I’ll tell him if I see him.',
      examples: [{ en: 'If I get the job, I’ll move to London. When I get home, I’ll call you.', fr: 'Si j’obtiens le poste, je déménagerai à Londres. Quand je rentrerai, je t’appellerai.' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Mets les verbes à la bonne forme.', en: 'Put the verbs in the correct form.' },
      items: [
        { prompt: 'If it ___ (be) sunny tomorrow, we ___ (go) to the park.', blanks: [['is'], ['will go', '’ll go']] },
        { prompt: 'If you ___ (not / hurry), you’ll be late.', blanks: [['don’t hurry', 'do not hurry']] },
        { prompt: 'I ___ (help) you if you ___ (want).', blanks: [['will help', '’ll help'], ['want']] },
        { prompt: 'If she ___ (call), tell her I’m out.', blanks: [['calls']] },
        { prompt: 'If they ___ (miss) the train, they ___ (take) a taxi.', blanks: [['miss'], ['will take', '’ll take']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis if ou when.', en: 'Choose if or when.' },
      items: [
        { prompt: '___ I wake up tomorrow, I’ll make breakfast. (c’est sûr)', options: ['If', 'When'], answer: 1 },
        { prompt: '___ it snows, we’ll go skiing. (peut-être)', options: ['If', 'When'], answer: 0 },
        { prompt: '___ you find my keys, please tell me.', options: ['If', 'When'], answer: 0 },
        { prompt: 'I’ll have a bath ___ I get home tonight.', options: ['if', 'when'], answer: 1 },
        { prompt: '___ I win the lottery, I’ll buy a boat.', options: ['If', 'When'], answer: 0 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'If it will rain, we’ll stay inside.', answers: ['If it rains, we’ll stay inside.', 'If it rains, we will stay inside.'] },
        { prompt: 'If you will need me, call me.', answers: ['If you need me, call me.'] },
        { prompt: 'If I see him, I tell him tomorrow.', answers: ['If I see him, I’ll tell him tomorrow.', 'If I see him, I will tell him tomorrow.'] },
        { prompt: 'We miss the bus if we don’t leave now.', answers: ['We’ll miss the bus if we don’t leave now.', 'We will miss the bus if we don’t leave now.'] },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Relie les deux phrases avec if.', en: 'Join the two sentences with if.' },
      items: [
        { prompt: 'Maybe it will be cold. I’ll stay at home. → If…', answers: ['If it’s cold, I’ll stay at home.', 'If it is cold, I will stay at home.', 'If it’s cold, I’ll stay home.'] },
        { prompt: 'Maybe you will see Tom. Say hello. → If…', answers: ['If you see Tom, say hello.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque condition à son résultat.', en: 'Match each condition with its result.' },
      pairs: [
        ['If you heat ice,', 'it melts.'],
        ['If you’re tired,', 'go to bed.'],
        ['If it’s cold tomorrow,', 'I’ll wear my scarf.'],
        ['If you study hard,', 'you’ll pass.'],
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'S’il pleut, je prendrai le bus.', answers: ['If it rains, I’ll take the bus.', 'If it rains, I will take the bus.'] },
        { prompt: 'Si tu as faim, mange une pomme.', answers: ['If you are hungry, eat an apple.', 'If you’re hungry, eat an apple.', 'If you’re hungry, have an apple.'] },
        { prompt: 'Si je le vois, je lui dirai.', answers: ['If I see him, I’ll tell him.', 'If I see him, I will tell him.'] },
        { prompt: 'Tu seras en retard si tu ne pars pas maintenant.', answers: ['You’ll be late if you don’t leave now.', 'You will be late if you don’t leave now.', 'You’ll be late if you don’t go now.'] },
        { prompt: 'Si tu veux, je peux t’aider.', answers: ['If you want, I can help you.', 'I can help you if you want.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['If', 'you', 'need', 'anything,', 'ask', 'me.'], fr: 'Si tu as besoin de quoi que ce soit, demande-moi.' },
        { words: ['We’ll', 'be', 'late', 'if', 'we', 'don’t', 'hurry.'], fr: 'Nous serons en retard si nous ne nous dépêchons pas.' },
        { words: ['If', 'it’s', 'sunny,', 'we’ll', 'have', 'a', 'picnic.'], fr: 'S’il fait beau, nous ferons un pique-nique.' },
      ],
    },
  ],
})
