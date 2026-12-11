import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 56,
  title: 'Get',
  titleEn: 'Get',
  summary: {
    fr: 'Les sens principaux de get : recevoir, obtenir, devenir, arriver.',
    en: 'The main meanings of get: receive, obtain, become, arrive.',
  },
  lesson: [
    {
      title: 'Get + nom = recevoir, obtenir, acheter',
      titleEn: 'get + noun = receive, obtain, buy',
      fr: 'get + nom a souvent le sens de recevoir, obtenir, acheter ou aller chercher.\n• I got a message from Sara. (recevoir)\n• Where did you get that jacket? (acheter)\n• Can you get some bread? (acheter / aller chercher)\n• She got a job in a bank. (obtenir)',
      en: 'get + noun = receive, obtain, buy, fetch.',
      examples: [{ en: 'I’ll get you a glass of water.', fr: 'Je vais te chercher un verre d’eau.' }],
    },
    {
      title: 'Get + adjectif = devenir',
      titleEn: 'get + adjective = become',
      fr: 'get + adjectif exprime un changement d’état :\nget tired, get hungry, get cold, get dark, get better, get worse, get married, get lost, get ready, get angry.\n• It’s getting late. → Il se fait tard.\n• They got married in June.',
      en: 'get + adjective = become: get tired, get dark, get married, get lost.',
      examples: [{ en: 'We got lost in the old town.', fr: 'Nous nous sommes perdus dans la vieille ville.' }],
    },
    {
      title: 'Get to = arriver ; get + particule = mouvement',
      titleEn: 'get to = arrive; get + particle = movement',
      fr: '• get to + lieu = arriver à : What time did you get to the airport? (mais get home, sans to)\n• get in / out (of a car), get on / off (a bus, a train, a bike), get up (se lever)',
      en: 'get to + place = arrive (get home). get in/out of a car, get on/off a bus, get up.',
      table: [
        ['Expression', 'Sens'],
        ['get up', 'se lever'],
        ['get to work', 'arriver au travail'],
        ['get on the bus', 'monter dans le bus'],
        ['get off the train', 'descendre du train'],
        ['get into the car', 'monter dans la voiture'],
      ],
      tableEn: [
        ['Expression', 'Meaning'],
        ['get up', 'leave your bed'],
        ['get to work', 'arrive at work'],
        ['get on the bus', 'enter the bus'],
        ['get off the train', 'leave the train'],
        ['get into the car', 'enter the car'],
      ],
      examples: [{ en: 'I usually get home at about seven.', fr: 'D’habitude, j’arrive à la maison vers sept heures.' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Quel est le sens de get dans la phrase ?', en: 'What does get mean in the sentence?' },
      items: [
        { prompt: 'I got a postcard from my aunt.', options: ['received', 'became', 'arrived'], answer: 0 },
        { prompt: 'It’s getting cold. Close the window.', options: ['buying', 'becoming', 'arriving'], answer: 1 },
        { prompt: 'What time did you get to the party?', options: ['arrive at', 'buy', 'become'], answer: 0 },
        { prompt: 'Can you get some milk on your way home?', options: ['buy', 'become', 'arrive'], answer: 0 },
        { prompt: 'He got angry when he saw the mess.', options: ['received', 'became', 'arrived'], answer: 1 },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec get / got et un mot : married, lost, ready, up, home, better.', en: 'Complete with get/got and: married, lost, ready, up, home, better.' },
      items: [
        { prompt: 'We ___ ___ in the forest and had to call for help.', blanks: [['got'], ['lost']] },
        { prompt: 'Hurry up and ___ ___! We’re leaving in five minutes.', blanks: [['get'], ['ready']] },
        { prompt: 'I usually ___ ___ at seven o’clock.', blanks: [['get'], ['up']] },
        { prompt: 'They ___ ___ last summer in a little church.', blanks: [['got'], ['married']] },
        { prompt: 'I was ill, but I’m ___ ___ now.', blanks: [['getting'], ['better']] },
        { prompt: 'What time did you ___ ___ last night?', blanks: [['get'], ['home']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne particule.', en: 'Choose the correct particle.' },
      items: [
        { prompt: 'Get ___ the car, quick!', options: ['into', 'on', 'off'], answer: 0 },
        { prompt: 'We got ___ the bus at the last stop.', options: ['off', 'out', 'up'], answer: 0 },
        { prompt: 'She got ___ the train with a big suitcase.', options: ['on', 'in', 'up'], answer: 0 },
        { prompt: 'He got ___ of the taxi and paid.', options: ['out', 'off', 'down'], answer: 0 },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['It’s', 'getting', 'dark', 'outside.'], fr: 'Il commence à faire nuit dehors.' },
        { words: ['Where', 'did', 'you', 'get', 'that', 'hat?'], fr: 'Où as-tu trouvé ce chapeau ?' },
        { words: ['We', 'got', 'off', 'the', 'train', 'in', 'Lyon.'], fr: 'Nous sommes descendus du train à Lyon.' },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'What time did you get to home?', answers: ['What time did you get home?'] },
        { prompt: 'It’s getting to dark.', answers: ['It’s getting dark.'] },
        { prompt: 'She got off the car.', answers: ['She got out of the car.'] },
        { prompt: 'They getted married in May.', answers: ['They got married in May.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais avec get.', en: 'Translate into English with get.' },
      items: [
        { prompt: 'Il se fait tard.', answers: ['It is getting late.'] },
        { prompt: 'J’ai reçu ton message.', answers: ['I got your message.', 'I have got your message.'] },
        { prompt: 'Ils se sont mariés en 2020.', answers: ['They got married in 2020.'] },
        { prompt: 'Je me lève à six heures.', answers: ['I get up at six.', 'I get up at six o’clock.', 'I get up at 6.'] },
        { prompt: 'Nous sommes arrivés à l’aéroport à midi.', answers: ['We got to the airport at noon.', 'We got to the airport at midday.', 'We arrived at the airport at noon.'] },
      ],
    },
  ],
})
