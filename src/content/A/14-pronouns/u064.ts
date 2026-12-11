import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 64,
  title: 'Le génitif : Kate’s car',
  titleEn: 'Possessive ’s: Kate’s car',
  summary: {
    fr: 'Exprimer la possession avec ’s : Kate’s car (la voiture de Kate), my parents’ house.',
    en: 'Kate’s car, my parents’ house, the end of the film.',
  },
  lesson: [
    {
      title: 'Personne + ’s + objet',
      titleEn: 'Person + ’s + thing',
      fr: 'Pour une personne ou un animal, on met le possesseur d’abord, puis ’s, puis l’objet. L’ordre est inversé par rapport au français.\n• la voiture de Kate → Kate’s car\n• le frère de mon ami → my friend’s brother\nAu pluriel en -s, on ajoute seulement l’apostrophe : my parents’ house (la maison de mes parents). Pluriels irréguliers : the children’s room, women’s clothes.',
      en: 'Owner + ’s + thing: Kate’s car. Plural in -s: just ’ (my parents’ house). Irregular plurals: children’s.',
      table: [
        ['Français', 'Anglais'],
        ['le chien de Tom', 'Tom’s dog'],
        ['la chambre de ma sœur', 'my sister’s room'],
        ['la maison de mes parents', 'my parents’ house'],
        ['les jouets des enfants', 'the children’s toys'],
      ],
      tableEn: [
        ['French', 'English'],
        ['le chien de Tom', 'Tom’s dog'],
        ['la chambre de ma sœur', 'my sister’s room'],
        ['la maison de mes parents', 'my parents’ house'],
        ['les jouets des enfants', 'the children’s toys'],
      ],
      examples: [{ en: 'Is this Sarah’s bag or Mike’s?', fr: 'C’est le sac de Sarah ou celui de Mike ?' }],
    },
    {
      title: 'Of pour les choses',
      titleEn: 'of for things',
      fr: 'Pour les objets et les lieux, on utilise plutôt of :\n• the end of the film (la fin du film)\n• the door of the house / the name of the street\n’s s’emploie aussi pour aller chez quelqu’un : at Tom’s (chez Tom), at the doctor’s (chez le médecin).',
      en: 'Use of for things: the end of the film. at Tom’s = at Tom’s house; at the doctor’s.',
      examples: [{ en: 'We had dinner at my uncle’s.', fr: 'Nous avons dîné chez mon oncle.' }],
    },
  ],
  exercises: [
    {
      type: 'transform',
      instruction: { fr: 'Réécris avec ’s ou ’.', en: 'Rewrite with ’s or ’.' },
      items: [
        { prompt: 'the car of my father', answers: ['my father’s car'] },
        { prompt: 'the phone of Julia', answers: ['Julia’s phone'] },
        { prompt: 'the room of the children', answers: ['the children’s room'] },
        { prompt: 'the garden of my neighbours', answers: ['my neighbours’ garden'] },
        { prompt: 'the birthday of my mother', answers: ['my mother’s birthday'] },
        { prompt: 'the bikes of the boys', answers: ['the boys’ bikes'] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne expression.', en: 'Choose the correct expression.' },
      items: [
        { prompt: 'la fin de l’histoire', options: ['the story’s end', 'the end of the story'], answer: 1 },
        { prompt: 'le chat de Lucy', options: ['Lucy’s cat', 'the cat of Lucy'], answer: 0 },
        { prompt: 'la voiture de mes parents', options: ['my parent’s car', 'my parents’ car'], answer: 1 },
        { prompt: 'le toit de la maison', options: ['the roof of the house', 'the house’s of roof'], answer: 0 },
        { prompt: 'chez le dentiste', options: ['at the dentist’s', 'at the dentist of'], answer: 0 },
        { prompt: 'les vêtements des femmes', options: ['womens’ clothes', 'women’s clothes'], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'This is the house of Peter.', answers: ['This is Peter’s house.'] },
        { prompt: 'I met my brothers wife.', answers: ['I met my brother’s wife.', 'I met my brothers’ wives.'] },
        { prompt: 'The childrens’ toys are everywhere.', answers: ['The children’s toys are everywhere.'] },
        { prompt: 'We stayed at Anna.', answers: ['We stayed at Anna’s.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['Where', 'is', 'Tom’s', 'jacket?'], fr: 'Où est la veste de Tom ?' },
        { words: ['I', 'love', 'my', 'grandmother’s', 'cooking.'], fr: 'J’adore la cuisine de ma grand-mère.' },
        { words: ['We', 'missed', 'the', 'start', 'of', 'the', 'match.'], fr: 'Nous avons raté le début du match.' },
      ],
    },
    {
      type: 'match',
      instruction: { fr: 'Associe chaque lieu à son sens.', en: 'Match each place with its meaning.' },
      pairs: [
        ['at the baker’s', 'at the bread shop'],
        ['at the doctor’s', 'at the doctor’s surgery'],
        ['at my aunt’s', 'at my aunt’s house'],
        ['at the hairdresser’s', 'where you get a haircut'],
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'le vélo de Marc', answers: ['Marc’s bike', 'Marc’s bicycle'] },
        { prompt: 'la femme de mon frère', answers: ['my brother’s wife'] },
        { prompt: 'la maison de mes grands-parents', answers: ['my grandparents’ house'] },
        { prompt: 'Je suis chez Julie.', answers: ['I am at Julie’s.', 'I’m at Julie’s house.', 'I am at Julie’s house.'] },
        { prompt: 'le nom de la rue', answers: ['the name of the street', 'the street name'] },
      ],
    },
  ],
})
