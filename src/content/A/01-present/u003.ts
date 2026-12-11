import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 3,
  title: 'Présent continu : I am doing',
  titleEn: 'Present continuous: I am doing',
  summary: {
    fr: 'Décrire ce qui se passe en ce moment : I’m reading, it’s raining.',
    en: 'Present continuous for actions happening now.',
  },
  lesson: [
    {
      title: 'Former le présent continu',
      titleEn: 'Forming the present continuous',
      fr: 'On utilise am / is / are + verbe en -ing.\n• I am working. (I’m working)\n• She is sleeping. (she’s sleeping)\n• They are playing. (they’re playing)\nNégation : I’m not working, she isn’t sleeping, they aren’t playing.',
      en: 'am/is/are + verb-ing. Negative: am not / isn’t / aren’t + verb-ing.',
      table: [
        ['Sujet', 'be', 'verbe + -ing'],
        ['I', 'am (’m)', 'eating'],
        ['he / she / it', 'is (’s)', 'eating'],
        ['we / you / they', 'are (’re)', 'eating'],
      ],
      tableEn: [
        ['Subject', 'be', 'verb + -ing'],
        ['I', 'am (’m)', 'eating'],
        ['he / she / it', 'is (’s)', 'eating'],
        ['we / you / they', 'are (’re)', 'eating'],
      ],
      examples: [
        { en: 'Be quiet! The baby is sleeping.', fr: 'Silence ! Le bébé dort.' },
        { en: 'I’m not watching TV, you can turn it off.', fr: 'Je ne regarde pas la télé, tu peux l’éteindre.' },
      ],
    },
    {
      title: 'Quand l’utiliser ?',
      titleEn: 'When to use it',
      fr: 'Le présent continu décrit une action en cours : maintenant, ou autour de maintenant (cette semaine, en ce moment). En français, on dit souvent « être en train de ».\n• Look! It’s snowing. → Regarde ! Il neige (en ce moment).\n• I’m reading a great book this week. → Pas forcément à la seconde même, mais en ce moment de ma vie.',
      en: 'Use it for actions in progress now or around now (this week, at the moment).',
      examples: [
        { en: 'Where’s Ben? — He’s having a shower.', fr: 'Où est Ben ? — Il prend sa douche.' },
        { en: 'We’re learning Spanish this year.', fr: 'Nous apprenons l’espagnol cette année.' },
      ],
    },
    {
      title: 'L’orthographe du -ing',
      titleEn: 'Spelling of -ing',
      fr: '• En général : + ing (read → reading)\n• Le verbe finit par un -e muet : on enlève le e (make → making, write → writing)\n• Verbe court consonne-voyelle-consonne : on double la consonne (sit → sitting, run → running, swim → swimming)\n• -ie devient -ying (lie → lying, die → dying)',
      en: 'make → making, sit → sitting, lie → lying, read → reading.',
      examples: [{ en: 'The kids are swimming and their dad is sitting on the beach.', fr: 'Les enfants nagent et leur père est assis sur la plage.' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Mets le verbe au présent continu (forme courte si possible).', en: 'Put the verb in the present continuous.' },
      items: [
        { prompt: 'Listen! Someone ___ (knock) at the door.', blanks: [['is knocking', '’s knocking']] },
        { prompt: 'I ___ (cook) dinner right now.', blanks: [['’m cooking', 'am cooking']] },
        { prompt: 'The children ___ (play) in the park.', blanks: [['are playing', '’re playing']] },
        { prompt: 'She ___ (write) an email to her boss.', blanks: [['is writing', '’s writing']], explain: 'write → writing (on enlève le e).', explainEn: 'write → writing (drop the e).' },
        { prompt: 'We ___ (sit) in the garden.', blanks: [['are sitting', '’re sitting']], explain: 'sit → sitting (consonne doublée).', explainEn: 'sit → sitting (double consonant).' },
        { prompt: 'Look, the dog ___ (run) after a cat!', blanks: [['is running', '’s running']] },
        { prompt: 'My parents ___ (travel) in Asia this month.', blanks: [['are travelling', '’re travelling', 'are traveling', '’re traveling']] },
        { prompt: 'It ___ (rain) again.', blanks: [['is raining', '’s raining']] },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Écris la forme négative.', en: 'Write the negative form.' },
      items: [
        { prompt: 'I ___ (not / sleep), I’m just resting.', blanks: [['’m not sleeping', 'am not sleeping']] },
        { prompt: 'He ___ (not / listen) to the teacher.', blanks: [['isn’t listening', 'is not listening', '’s not listening']] },
        { prompt: 'They ___ (not / work) today.', blanks: [['aren’t working', 'are not working', '’re not working']] },
        { prompt: 'The TV ___ (not / work). It’s broken.', blanks: [['isn’t working', 'is not working', '’s not working']] },
        { prompt: 'We ___ (not / wait) for anybody.', blanks: [['aren’t waiting', 'are not waiting', '’re not waiting']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: 'Shh! Dad ___ on the phone.', options: ['is talking', 'talking', 'are talking'], answer: 0, explain: 'Il faut be + -ing : is talking.', explainEn: 'You need be + -ing: is talking.' },
        { prompt: 'I ___ a new film on my laptop.', options: ['am watch', 'am watching', 'watching'], answer: 1 },
        { prompt: 'Why ___ you laughing?', options: ['is', 'do', 'are'], answer: 2 },
        { prompt: 'She is ___ a letter.', options: ['writeing', 'writing', 'writting'], answer: 1 },
        { prompt: 'The sun ___ today.', options: ['is shining', 'shining', 'are shining'], answer: 0 },
        { prompt: 'They are ___ in the lake.', options: ['swiming', 'swimming', 'swimmming'], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I reading a magazine.', answers: ['I am reading a magazine.'], explain: 'Il manque be : I am reading.', explainEn: 'be is missing: I am reading.' },
        { prompt: 'She is make a cake.', answers: ['She is making a cake.'] },
        { prompt: 'They is waiting outside.', answers: ['They are waiting outside.'] },
        { prompt: 'We are siting on the floor.', answers: ['We are sitting on the floor.'] },
        { prompt: 'He not is working today.', answers: ['He is not working today.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['My', 'brother', 'is', 'washing', 'the', 'car.'], fr: 'Mon frère lave la voiture.' },
        { words: ['We', 'are', 'having', 'lunch', 'now.'], fr: 'Nous déjeunons maintenant.' },
        { words: ['I’m', 'not', 'wearing', 'a', 'coat.'], fr: 'Je ne porte pas de manteau.' },
        { words: ['The', 'students', 'are', 'doing', 'an', 'exam.'], fr: 'Les élèves passent un examen.' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais (présent continu).', en: 'Translate into English.' },
      items: [
        { prompt: 'Il pleut.', answers: ['It is raining.'] },
        { prompt: 'Je regarde la télé.', answers: ['I am watching TV.', 'I am watching television.', 'I am watching the TV.'] },
        { prompt: 'Elle ne travaille pas aujourd’hui.', answers: ['She is not working today.'] },
        { prompt: 'Les enfants dorment.', answers: ['The children are sleeping.', 'The kids are sleeping.'] },
        { prompt: 'Nous attendons le bus.', answers: ['We are waiting for the bus.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe le verbe à sa forme en -ing.', en: 'Match each verb with its -ing form.' },
      pairs: [
        ['come', 'coming'],
        ['stop', 'stopping'],
        ['lie', 'lying'],
        ['play', 'playing'],
        ['take', 'taking'],
        ['begin', 'beginning'],
      ],
    },
  ],
})
