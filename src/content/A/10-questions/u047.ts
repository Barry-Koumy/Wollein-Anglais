import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 47,
  title: 'What, which, how…',
  titleEn: 'What, which, how…',
  summary: {
    fr: 'Choisir entre what et which, et utiliser how + adjectif : How tall? How often?',
    en: 'What or which? How + adjective/adverb: how big, how often, how many.',
  },
  lesson: [
    {
      title: 'What ou which ?',
      titleEn: 'What or which?',
      fr: 'Les deux veulent dire « quel / quelle », mais :\n• what : le choix est ouvert, il y a beaucoup de possibilités → What music do you like?\n• which : le choix est limité à quelques options connues → Which colour do you want, red or blue?\nAvant of, on utilise toujours which : Which of these bags is yours?',
      en: 'what = open choice; which = choice from a small, known group. Which of…?',
      examples: [
        { en: 'What sports do you play?', fr: 'Quels sports pratiques-tu ?' },
        { en: 'There are two exits. Which one is closer?', fr: 'Il y a deux sorties. Laquelle est la plus proche ?' },
      ],
    },
    {
      title: 'How + adjectif / adverbe',
      titleEn: 'How + adjective / adverb',
      fr: 'how se combine avec un adjectif ou un adverbe pour demander une mesure ou une fréquence :\n• How old…? (âge) · How tall…? (taille) · How far…? (distance)\n• How long…? (durée) · How often…? (fréquence)\n• How much…? (+ indénombrable, prix) · How many…? (+ pluriel)',
      en: 'how old / tall / far / long / often / much / many…',
      table: [
        ['Question', 'Réponse possible'],
        ['How often do you swim?', 'Twice a week.'],
        ['How much is this?', 'Twelve euros.'],
        ['How many cousins have you got?', 'Seven.'],
        ['How far is the beach?', 'About 2 km.'],
      ],
      tableEn: [
        ['Question', 'Possible answer'],
        ['How often do you swim?', 'Twice a week.'],
        ['How much is this?', 'Twelve euros.'],
        ['How many cousins have you got?', 'Seven.'],
        ['How far is the beach?', 'About 2 km.'],
      ],
      examples: [{ en: 'How long does the film last?', fr: 'Combien de temps dure le film ?' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Choisis what ou which.', en: 'Choose what or which.' },
      items: [
        { prompt: '___ is your favourite food?', options: ['What', 'Which'], answer: 0 },
        { prompt: '___ hand do you write with, left or right?', options: ['What', 'Which'], answer: 1 },
        { prompt: '___ of these photos do you prefer?', options: ['What', 'Which'], answer: 1 },
        { prompt: '___ time is it?', options: ['What', 'Which'], answer: 0 },
        { prompt: 'There are three doors. ___ one is the kitchen?', options: ['What', 'Which'], answer: 1 },
        { prompt: '___ kind of films do you watch?', options: ['What', 'Which'], answer: 0 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec how + le bon mot : old, often, far, long, much, many.', en: 'Complete with how + old, often, far, long, much or many.' },
      items: [
        { prompt: 'How ___ is your grandmother? — She’s 92.', blanks: [['old']] },
        { prompt: 'How ___ do you go to the cinema? — Once a month.', blanks: [['often']] },
        { prompt: 'How ___ is it to the airport? — 30 km.', blanks: [['far']] },
        { prompt: 'How ___ did you stay in Rome? — A week.', blanks: [['long']] },
        { prompt: 'How ___ does this jacket cost? — 80 euros.', blanks: [['much']] },
        { prompt: 'How ___ people came to the party? — About fifty.', blanks: [['many']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'How much brothers have you got?', answers: ['How many brothers have you got?'] },
        { prompt: 'What of these is yours?', answers: ['Which of these is yours?'] },
        { prompt: 'How many money do you need?', answers: ['How much money do you need?'] },
        { prompt: 'How years old are you?', answers: ['How old are you?'] },
        { prompt: 'How long time does it take?', answers: ['How long does it take?'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Combien ça coûte ?', answers: ['How much is it?', 'How much does it cost?'] },
        { prompt: 'Combien de frères as-tu ?', answers: ['How many brothers have you got?', 'How many brothers do you have?'] },
        { prompt: 'Tu vas à la piscine tous les combien ?', answers: ['How often do you go to the swimming pool?', 'How often do you go swimming?', 'How often do you go to the pool?'] },
        { prompt: 'Lequel préfères-tu ?', answers: ['Which one do you prefer?', 'Which do you prefer?'] },
        { prompt: 'Quelle est ta couleur préférée ?', answers: ['What is your favourite colour?', 'What is your favorite color?', 'What is your favourite color?'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['How', 'often', 'do', 'you', 'eat', 'out?'], fr: 'Tu manges au restaurant tous les combien ?' },
        { words: ['Which', 'of', 'these', 'coats', 'is', 'yours?'], fr: 'Lequel de ces manteaux est le tien ?' },
        { words: ['How', 'far', 'is', 'the', 'nearest', 'shop?'], fr: 'À quelle distance est le magasin le plus proche ?' },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque question à sa réponse.', en: 'Match each question with its answer.' },
      pairs: [
        ['How tall are you?', 'One metre seventy.'],
        ['How often does the bus run?', 'Every ten minutes.'],
        ['Which bag is yours?', 'The black one.'],
        ['What’s your job?', 'I’m a mechanic.'],
        ['How long is the flight?', 'Three hours.'],
      ],
    },
  ],
})
