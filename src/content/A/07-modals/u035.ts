import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 35,
  title: 'L’impératif et let’s',
  titleEn: 'Imperatives and let’s',
  summary: {
    fr: 'Donner un ordre ou un conseil (Sit down! Don’t worry!) et faire une suggestion (Let’s go!).',
    en: 'Imperatives (Come in! Don’t touch!) and suggestions with let’s.',
  },
  lesson: [
    {
      title: 'L’impératif',
      titleEn: 'The imperative',
      fr: 'L’impératif se forme avec le verbe de base, sans sujet. Il sert à donner un ordre, une consigne, un conseil ou à inviter.\n• Open your books.\n• Have a nice day!\n• Turn left at the bank.\nNégation : Don’t + verbe → Don’t forget! Don’t be late!',
      en: 'Base verb with no subject: Sit down! Negative: Don’t + verb: Don’t worry!',
      examples: [
        { en: 'Come in and take a seat.', fr: 'Entrez et asseyez-vous.' },
        { en: 'Don’t touch the paint. It’s still wet.', fr: 'Ne touche pas la peinture. Elle est encore fraîche.' },
      ],
    },
    {
      title: 'Let’s = « allons », « on… »',
      titleEn: 'let’s = a suggestion for us',
      fr: 'Let’s (= let us) + verbe de base sert à proposer quelque chose qu’on fera ensemble.\n• Let’s go to the park. → Allons au parc. / On va au parc.\n• Let’s not argue. → Ne nous disputons pas.',
      en: 'Let’s + base verb = I suggest we do this together. Negative: let’s not.',
      table: [
        ['Forme', 'Exemple', 'Sens'],
        ['Verbe de base', 'Wait here.', 'Attends ici.'],
        ['Don’t + verbe', 'Don’t wait.', 'N’attends pas.'],
        ['Let’s + verbe', 'Let’s wait.', 'Attendons.'],
        ['Let’s not + verbe', 'Let’s not wait.', 'N’attendons pas.'],
      ],
      tableEn: [
        ['Form', 'Example', 'Meaning'],
        ['Base verb', 'Wait here.', 'an instruction to you'],
        ['Don’t + verb', 'Don’t wait.', 'a negative instruction'],
        ['Let’s + verb', 'Let’s wait.', 'a suggestion for us'],
        ['Let’s not + verb', 'Let’s not wait.', 'a negative suggestion for us'],
      ],
      examples: [{ en: 'It’s a lovely day. Let’s have lunch outside.', fr: 'Il fait beau. Déjeunons dehors.' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Complète avec un verbe à l’impératif : be, close, take, don’t, turn, have.', en: 'Complete with an imperative: be, close, take, don’t, turn, have.' },
      items: [
        { prompt: '___ careful! The floor is wet.', blanks: [['Be']] },
        { prompt: '___ the door, please. It’s cold.', blanks: [['Close', 'Shut']] },
        { prompt: '___ worry, everything will be fine.', blanks: [['Don’t', 'Do not']] },
        { prompt: '___ right at the traffic lights.', blanks: [['Turn']] },
        { prompt: '___ a good weekend!', blanks: [['Have']] },
        { prompt: '___ an umbrella with you.', blanks: [['Take']] },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Mets la phrase à la forme négative.', en: 'Make the sentence negative.' },
      items: [
        { prompt: 'Shout!', answers: ['Don’t shout!'] },
        { prompt: 'Be late.', answers: ['Don’t be late.'] },
        { prompt: 'Let’s go out.', answers: ['Let’s not go out.'] },
        { prompt: 'Open the window.', answers: ['Don’t open the window.'] },
        { prompt: 'Let’s tell him.', answers: ['Let’s not tell him.'] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: 'I’m bored. — ___ a game!', options: ['Let’s play', 'Let’s to play', 'Let’s playing'], answer: 0 },
        { prompt: '___ afraid. The dog is friendly.', options: ['Don’t be', 'Not be', 'Don’t'], answer: 0 },
        { prompt: 'It’s late. ___ go home.', options: ['Let’s', 'Let', 'We let'], answer: 0 },
        { prompt: '___ your hands before dinner.', options: ['Wash', 'You wash', 'Washing'], answer: 0 },
        { prompt: 'Shall we take a taxi? — No, ___ walk. It’s not far.', options: ['let’s', 'let’s not', 'don’t'], answer: 0 },
        { prompt: 'Shall we watch the news? — No, ___. It’s too depressing.', options: ['let’s', 'let’s not', 'don’t let'], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'Not touch that!', answers: ['Don’t touch that!'] },
        { prompt: 'Let’s to go!', answers: ['Let’s go!'] },
        { prompt: 'Don’t to worry.', answers: ['Don’t worry.'] },
        { prompt: 'Let’s don’t wait.', answers: ['Let’s not wait.'] },
        { prompt: 'You sit down, please.', answers: ['Sit down, please.', 'Please sit down.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Assieds-toi.', answers: ['Sit down.'] },
        { prompt: 'Ne t’inquiète pas.', answers: ['Don’t worry.'] },
        { prompt: 'Allons à la plage !', answers: ['Let’s go to the beach!'] },
        { prompt: 'N’oublie pas ton sac.', answers: ['Don’t forget your bag.'] },
        { prompt: 'Ne restons pas ici.', answers: ['Let’s not stay here.'] },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque situation à la bonne phrase.', en: 'Match each situation with the right sentence.' },
      pairs: [
        ['The soup is very hot.', 'Don’t burn yourself.'],
        ['It’s your friend’s birthday.', 'Have a great day!'],
        ['We’re hungry.', 'Let’s order a pizza.'],
        ['Someone is at the door.', 'Come in!'],
        ['The baby is asleep.', 'Don’t make any noise.'],
      ],
    },
  ],
})
