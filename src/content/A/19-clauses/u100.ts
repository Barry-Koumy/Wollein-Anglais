import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 100,
  title: 'If I had… / If we went…',
  titleEn: 'If I had… / If we went…',
  summary: {
    fr: 'Les situations imaginaires : if + prétérit, would + verbe. If I had money, I would travel.',
    en: 'Imaginary situations: if + past simple, would + verb.',
  },
  lesson: [
    {
      title: 'Une situation irréelle',
      titleEn: 'An unreal situation',
      fr: 'Pour imaginer une situation qui n’est pas vraie (ou peu probable), on utilise if + prétérit, puis would (’d) + verbe de base. C’est l’équivalent du « si + imparfait, conditionnel » français.\n• If I had a car, I would drive to work. (mais je n’ai pas de voiture)\n• If she lived here, we’d see her more often.\nAttention : le prétérit ici ne parle pas du passé, mais d’une situation imaginaire au présent.',
      en: 'if + past simple, would + base verb for imaginary situations: If I had a car, I would drive.',
      table: [
        ['Réalité', 'Situation imaginaire'],
        ['I don’t have time.', 'If I had time, I’d help you.'],
        ['He doesn’t speak English.', 'If he spoke English, he’d get the job.'],
        ['We live in a city.', 'If we lived by the sea, we’d swim every day.'],
      ],
      tableEn: [
        ['Reality', 'Imaginary situation'],
        ['I don’t have time.', 'If I had time, I’d help you.'],
        ['He doesn’t speak English.', 'If he spoke English, he’d get the job.'],
        ['We live in a city.', 'If we lived by the sea, we’d swim every day.'],
      ],
      examples: [{ en: 'What would you do if you won the lottery?', fr: 'Que ferais-tu si tu gagnais au loto ?' }],
    },
    {
      title: 'If I were you…',
      titleEn: 'If I were you…',
      fr: 'Avec be, on peut utiliser were pour toutes les personnes : If I were rich… If it were cheaper…\nL’expression If I were you, I would… sert à donner un conseil (« À ta place, je… »).\n• If I were you, I’d see a doctor.\nOn peut aussi utiliser could (= would be able to) : If I had more money, I could buy a house.',
      en: 'If I were you, I’d… gives advice. could = would be able to.',
      examples: [{ en: 'If I were you, I wouldn’t buy that car.', fr: 'À ta place, je n’achèterais pas cette voiture.' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Mets les verbes à la bonne forme.', en: 'Put the verbs in the correct form.' },
      items: [
        { prompt: 'If I ___ (have) more time, I ___ (learn) the piano.', blanks: [['had'], ['would learn', '’d learn']] },
        { prompt: 'If she ___ (live) closer, we ___ (see) her more.', blanks: [['lived'], ['would see', '’d see']] },
        { prompt: 'If I ___ (be) you, I’d accept the job.', blanks: [['were', 'was']] },
        { prompt: 'We ___ (go) out if it ___ (not / rain).', blanks: [['would go', '’d go'], ['wasn’t raining', 'didn’t rain', 'weren’t raining']] },
        { prompt: 'What ___ you ___ (do) if you lost your phone?', blanks: [['would'], ['do']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: 'If I ___ rich, I would travel around the world.', options: ['am', 'were', 'will be'], answer: 1 },
        { prompt: 'If he studied more, he ___ his exams.', options: ['will pass', 'would pass', 'passes'], answer: 1 },
        { prompt: 'If I were you, I ___ tell her.', options: ['would', 'will', 'did'], answer: 0 },
        { prompt: 'If we ___ a garden, we would grow vegetables.', options: ['have', 'had', 'would have'], answer: 1 },
        { prompt: 'She ___ happier if she had more friends.', options: ['would be', 'will be', 'is'], answer: 0 },
        { prompt: 'If it rains tomorrow, we ___ stay at home. (réel)', options: ['would', 'will', 'did'], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'If I would have a car, I would drive.', answers: ['If I had a car, I would drive.', 'If I had a car, I’d drive.'] },
        { prompt: 'If I were you, I will go.', answers: ['If I were you, I would go.', 'If I were you, I’d go.'] },
        { prompt: 'If she knows his number, she would call him.', answers: ['If she knew his number, she would call him.', 'If she knew his number, she’d call him.'] },
        { prompt: 'I would buy it if it is cheaper.', answers: ['I would buy it if it was cheaper.', 'I would buy it if it were cheaper.'] },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Imagine le contraire avec if.', en: 'Imagine the opposite with if.' },
      items: [
        { prompt: 'I don’t have a bike, so I don’t cycle to work. → If I…', answers: ['If I had a bike, I would cycle to work.', 'If I had a bike, I’d cycle to work.'] },
        { prompt: 'He isn’t tall, so he doesn’t play basketball. → If he…', answers: ['If he was tall, he would play basketball.', 'If he were tall, he would play basketball.', 'If he were tall, he’d play basketball.', 'If he was tall, he’d play basketball.'] },
        { prompt: 'We don’t have money, so we can’t buy a house. → If we…', answers: ['If we had money, we could buy a house.', 'If we had money, we would buy a house.', 'If we had money, we’d buy a house.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Si j’étais riche, j’achèterais une maison.', answers: ['If I were rich, I would buy a house.', 'If I was rich, I would buy a house.', 'If I were rich, I’d buy a house.', 'If I was rich, I’d buy a house.'] },
        { prompt: 'À ta place, je partirais.', answers: ['If I were you, I would leave.', 'If I were you, I’d leave.', 'If I were you, I’d go.', 'If I were you, I would go.'] },
        { prompt: 'Que ferais-tu ?', answers: ['What would you do?'] },
        { prompt: 'Si j’avais le temps, je t’aiderais.', answers: ['If I had time, I would help you.', 'If I had time, I’d help you.', 'If I had the time, I’d help you.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['If', 'I', 'were', 'you,', 'I’d', 'rest.'], fr: 'À ta place, je me reposerais.' },
        { words: ['What', 'would', 'you', 'do', 'if', 'you', 'were', 'me?'], fr: 'Que ferais-tu si tu étais moi ?' },
        { words: ['If', 'I', 'knew', 'the', 'answer,', 'I’d', 'tell', 'you.'], fr: 'Si je connaissais la réponse, je te la dirais.' },
      ],
    },
  ],
})
