import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 96,
  title: 'Give me that book ! (deux compléments)',
  titleEn: 'Give me that book! (two objects)',
  summary: {
    fr: 'Les verbes à deux compléments : give someone something / give something to someone.',
    en: 'Verbs with two objects: give someone something / give something to someone.',
  },
  lesson: [
    {
      title: 'Deux ordres possibles',
      titleEn: 'Two possible orders',
      fr: 'Avec give, lend, send, show, pass, sell, pay, write, bring, buy, tell, teach…, on peut dire :\n1. verbe + personne + chose : I gave Anna a present.\n2. verbe + chose + to / for + personne : I gave a present to Anna.\nAttention : dans l’ordre 1, pas de to : Give me the salt (et non « Give to me the salt »).\nbuy, make, get, cook utilisent for : She bought a bike for her son. = She bought her son a bike.',
      en: 'give someone something = give something to someone. No to in the first pattern. buy/make/get use for.',
      table: [
        ['Personne + chose', 'Chose + to / for + personne'],
        ['Show me your photos.', 'Show your photos to me.'],
        ['I sent Tom an email.', 'I sent an email to Tom.'],
        ['He bought his wife flowers.', 'He bought flowers for his wife.'],
      ],
      tableEn: [
        ['Person + thing', 'Thing + to / for + person'],
        ['Show me your photos.', 'Show your photos to me.'],
        ['I sent Tom an email.', 'I sent an email to Tom.'],
        ['He bought his wife flowers.', 'He bought flowers for his wife.'],
      ],
      examples: [{ en: 'Can you lend me your pen? — Sure, I’ll lend it to you.', fr: 'Tu peux me prêter ton stylo ? — Bien sûr, je te le prête.' }],
    },
    {
      title: 'Avec it / them',
      titleEn: 'With it / them',
      fr: 'Quand la chose est un pronom (it, them), on préfère l’ordre 2 :\n• Give it to me. (et non « Give me it »)\n• I sent them to my brother.\nEt quand on veut insister sur la personne, on la met à la fin : I gave the keys to Sam, not to you!',
      en: 'With it/them, use thing + to + person: Give it to me. I sent them to my brother.',
      examples: [{ en: 'Where’s my book? — I gave it to your sister.', fr: 'Où est mon livre ? — Je l’ai donné à ta sœur.' }],
    },
  ],
  exercises: [
    {
      type: 'transform',
      instruction: { fr: 'Réécris avec to ou for.', en: 'Rewrite with to or for.' },
      items: [
        { prompt: 'I gave Lucy my old bike.', answers: ['I gave my old bike to Lucy.'] },
        { prompt: 'She showed us her new flat.', answers: ['She showed her new flat to us.'] },
        { prompt: 'He bought his mother a scarf.', answers: ['He bought a scarf for his mother.'] },
        { prompt: 'Can you pass me the bread?', answers: ['Can you pass the bread to me?'] },
        { prompt: 'We sent our friends a postcard.', answers: ['We sent a postcard to our friends.'] },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Réécris sans to ni for (personne + chose).', en: 'Rewrite without to/for (person + thing).' },
      items: [
        { prompt: 'I lent my car to Tom.', answers: ['I lent Tom my car.'] },
        { prompt: 'She told a story to the children.', answers: ['She told the children a story.'] },
        { prompt: 'He made a cake for me.', answers: ['He made me a cake.'] },
        { prompt: 'Give the money to her.', answers: ['Give her the money.'] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la phrase correcte.', en: 'Choose the correct sentence.' },
      items: [
        { prompt: '—', options: ['Give to me the keys.', 'Give me the keys.'], answer: 1 },
        { prompt: '—', options: ['I gave it to him.', 'I gave him to it.'], answer: 0 },
        { prompt: '—', options: ['She bought a present to me.', 'She bought a present for me.'], answer: 1 },
        { prompt: '—', options: ['Can you send me the photos?', 'Can you send to me the photos?'], answer: 0 },
        { prompt: '—', options: ['Show it me.', 'Show it to me.'], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'Explain me the problem.', answers: ['Explain the problem to me.'] },
        { prompt: 'I wrote to her a letter.', answers: ['I wrote her a letter.', 'I wrote a letter to her.'] },
        { prompt: 'He gave to Sam the book.', answers: ['He gave Sam the book.', 'He gave the book to Sam.'] },
        { prompt: 'Lend it me, please.', answers: ['Lend it to me, please.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Donne-moi le sel.', answers: ['Give me the salt.', 'Pass me the salt.'] },
        { prompt: 'Je le lui ai donné. (à elle)', answers: ['I gave it to her.'] },
        { prompt: 'Montre-moi tes photos.', answers: ['Show me your photos.', 'Show me your pictures.'] },
        { prompt: 'Il m’a acheté une glace.', answers: ['He bought me an ice cream.', 'He bought an ice cream for me.'] },
        { prompt: 'Envoie-moi un message.', answers: ['Send me a message.', 'Send me a text.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['Can', 'you', 'lend', 'me', 'some', 'money?'], fr: 'Tu peux me prêter de l’argent ?' },
        { words: ['I', 'sent', 'it', 'to', 'my', 'boss.'], fr: 'Je l’ai envoyé à mon patron.' },
        { words: ['She', 'made', 'us', 'a', 'cake.'], fr: 'Elle nous a fait un gâteau.' },
      ],
    },
  ],
})
