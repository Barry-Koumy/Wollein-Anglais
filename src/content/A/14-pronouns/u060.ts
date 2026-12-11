import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 60,
  title: 'Adjectifs possessifs : my, his, their…',
  titleEn: 'Possessive adjectives: my, his, their…',
  summary: {
    fr: 'Dire à qui appartient quelque chose : my car, her brother, their house.',
    en: 'my, your, his, her, its, our, their + noun.',
  },
  lesson: [
    {
      title: 'Le possesseur décide',
      titleEn: 'The owner decides',
      fr: 'En français, « son / sa / ses » s’accorde avec l’objet possédé. En anglais, l’adjectif possessif dépend du possesseur, et il est invariable.\n• Tom et sa sœur → Tom and his sister (Tom est un homme)\n• Anna et son frère → Anna and her brother (Anna est une femme)\n• Le chien et sa niche → the dog and its kennel',
      en: 'The possessive depends on the owner, not the thing: Tom and his sister, Anna and her brother.',
      table: [
        ['Pronom', 'Possessif', 'Exemple'],
        ['I', 'my', 'my phone'],
        ['you', 'your', 'your bag'],
        ['he', 'his', 'his car'],
        ['she', 'her', 'her keys'],
        ['it', 'its', 'its tail'],
        ['we', 'our', 'our house'],
        ['they', 'their', 'their children'],
      ],
      tableEn: [
        ['Pronoun', 'Possessive', 'Example'],
        ['I', 'my', 'my phone'],
        ['you', 'your', 'your bag'],
        ['he', 'his', 'his car'],
        ['she', 'her', 'her keys'],
        ['it', 'its', 'its tail'],
        ['we', 'our', 'our house'],
        ['they', 'their', 'their children'],
      ],
      examples: [{ en: 'Mark lives with his parents and his sister.', fr: 'Mark vit avec ses parents et sa sœur.' }],
    },
    {
      title: 'Its ≠ it’s, their ≠ there',
      titleEn: 'its ≠ it’s, their ≠ there',
      fr: 'Attention aux mots qui se prononcent pareil :\n• its = son / sa (chose, animal) ; it’s = it is\n• their = leur(s) ; they’re = they are ; there = là\nEn anglais, on utilise aussi le possessif pour les parties du corps : I washed my hands (et non « the hands »).',
      en: 'its (possessive) vs it’s (it is); their vs they’re vs there. Use possessives with body parts: I hurt my leg.',
      examples: [{ en: 'He broke his arm playing football.', fr: 'Il s’est cassé le bras en jouant au foot.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis le bon possessif.', en: 'Choose the correct possessive.' },
      items: [
        { prompt: 'Sarah lives with ___ grandmother.', options: ['his', 'her', 'their'], answer: 1 },
        { prompt: 'Paul is looking for ___ glasses.', options: ['his', 'her', 'its'], answer: 0 },
        { prompt: 'The cat is eating ___ food.', options: ['it’s', 'its', 'his'], answer: 1 },
        { prompt: 'My neighbours sold ___ car.', options: ['there', 'they’re', 'their'], answer: 2 },
        { prompt: 'We love ___ new flat.', options: ['our', 'us', 'we'], answer: 0 },
        { prompt: 'Is this ___ coat, Emma?', options: ['you', 'your', 'yours'], answer: 1 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec my, your, his, her, its, our ou their.', en: 'Complete with my, your, his, her, its, our or their.' },
      items: [
        { prompt: 'I’ve lost ___ wallet.', blanks: [['my']] },
        { prompt: 'Jack and Amy are with ___ children.', blanks: [['their']] },
        { prompt: 'Mrs Smith is talking to ___ husband.', blanks: [['her']] },
        { prompt: 'Mr Lee drives ___ car to work.', blanks: [['his']] },
        { prompt: 'The tree is losing ___ leaves.', blanks: [['its']] },
        { prompt: 'We’re proud of ___ team.', blanks: [['our']] },
        { prompt: 'Did you brush ___ teeth?', blanks: [['your']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'Julie is with his mother.', answers: ['Julie is with her mother.'] },
        { prompt: 'The dog wagged it’s tail.', answers: ['The dog wagged its tail.'] },
        { prompt: 'They forgot there tickets.', answers: ['They forgot their tickets.'] },
        { prompt: 'I hurt the knee.', answers: ['I hurt my knee.'] },
        { prompt: 'Tom phoned her brother, Ben.', answers: ['Tom phoned his brother, Ben.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['Emma', 'is', 'visiting', 'her', 'grandparents.'], fr: 'Emma rend visite à ses grands-parents.' },
        { words: ['Our', 'teacher', 'gave', 'us', 'a', 'test.'], fr: 'Notre professeur nous a donné un contrôle.' },
        { words: ['The', 'bird', 'built', 'its', 'nest.'], fr: 'L’oiseau a construit son nid.' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Marie et son père', answers: ['Marie and her father', 'Marie and her dad'] },
        { prompt: 'Luc et sa mère', answers: ['Luc and his mother', 'Luc and his mum', 'Luc and his mom'] },
        { prompt: 'Ils aiment leur maison.', answers: ['They like their house.', 'They love their house.'] },
        { prompt: 'Lave-toi les mains.', answers: ['Wash your hands.'] },
        { prompt: 'C’est notre voiture.', answers: ['It’s our car.', 'It is our car.', 'This is our car.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque sujet à la bonne suite.', en: 'Match each subject with the right ending.' },
      pairs: [
        ['Peter loves', 'his job.'],
        ['Kate loves', 'her job.'],
        ['The company is moving', 'its office.'],
        ['My friends and I love', 'our town.'],
        ['The students love', 'their teacher.'],
      ],
    },
  ],
})
