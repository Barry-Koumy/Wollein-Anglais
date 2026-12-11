import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 9,
  title: 'Have et have got',
  titleEn: 'Have and have got',
  summary: {
    fr: 'Dire ce qu’on possède : I have a car = I’ve got a car.',
    en: 'Talking about possession with have and have got.',
  },
  lesson: [
    {
      title: 'Deux façons de dire « avoir »',
      titleEn: 'Two ways to say “have”',
      fr: 'Pour la possession, la famille, les maladies ou les caractéristiques, on peut dire have ou have got. Le sens est le même ; have got est plus courant à l’oral en anglais britannique.\n• I have a sister. = I’ve got a sister.\n• She has blue eyes. = She’s got blue eyes.',
      en: 'have = have got for possession, family, illness, features. She has / she’s got blue eyes.',
      table: [
        ['have', 'have got'],
        ['I have a dog.', 'I’ve got a dog.'],
        ['He has a cold.', 'He’s got a cold.'],
        ['Do you have a pen?', 'Have you got a pen?'],
        ['I don’t have time.', 'I haven’t got time.'],
      ],
      tableEn: [
        ['have', 'have got'],
        ['I have a dog.', 'I’ve got a dog.'],
        ['He has a cold.', 'He’s got a cold.'],
        ['Do you have a pen?', 'Have you got a pen?'],
        ['I don’t have time.', 'I haven’t got time.'],
      ],
      examples: [{ en: 'We’ve got a big garden but we don’t have a garage.', fr: 'Nous avons un grand jardin mais pas de garage.' }],
    },
    {
      title: 'Questions et négations',
      titleEn: 'Questions and negatives',
      fr: 'Attention à ne pas mélanger les deux systèmes :\n• avec have : Do you have…? / I don’t have…\n• avec have got : Have you got…? / I haven’t got…\nOn ne dit pas « Do you have got…? ».',
      en: 'Do you have…? / I don’t have… OR Have you got…? / I haven’t got… Never mix them.',
      examples: [
        { en: 'Has your flat got a balcony? — No, it hasn’t.', fr: 'Ton appartement a-t-il un balcon ? — Non.' },
        { en: 'Does she have any brothers? — Yes, she does.', fr: 'A-t-elle des frères ? — Oui.' },
      ],
    },
    {
      title: 'Have pour les actions',
      titleEn: 'Have for actions',
      fr: 'have s’emploie aussi dans des expressions d’action : have breakfast, have a shower, have a good time, have a rest. Dans ces cas, on ne peut pas utiliser have got.\n• I have lunch at noon. (et non « I’ve got lunch »)',
      en: 'In action expressions (have breakfast, have a shower) use have, not have got.',
      examples: [{ en: 'We usually have dinner at eight.', fr: 'Nous dînons habituellement à huit heures.' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Complète avec have got ou has got (forme courte).', en: 'Complete with ’ve got or ’s got.' },
      items: [
        { prompt: 'I ___ a new phone.', blanks: [['’ve got', 'have got']] },
        { prompt: 'My sister ___ long hair.', blanks: [['’s got', 'has got']] },
        { prompt: 'They ___ three cats.', blanks: [['’ve got', 'have got']] },
        { prompt: 'The hotel ___ a swimming pool.', blanks: [['’s got', 'has got']] },
        { prompt: 'We ___ an exam tomorrow.', blanks: [['’ve got', 'have got']] },
        { prompt: 'He ___ a bad headache.', blanks: [['’s got', 'has got']] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne forme.', en: 'Choose the correct form.' },
      items: [
        { prompt: '___ you got a minute?', options: ['Do', 'Have', 'Are'], answer: 1 },
        { prompt: 'Do you ___ a car?', options: ['have', 'have got', 'has'], answer: 0 },
        { prompt: 'She ___ any children.', options: ['hasn’t got', 'haven’t got', 'doesn’t got'], answer: 0 },
        { prompt: 'I ___ a shower every morning.', options: ['have got', 'have', '’ve got'], answer: 1, explain: 'Expression d’action : have, pas have got.', explainEn: 'Action expression: have, not have got.' },
        { prompt: 'Does your house ___ a garden?', options: ['have', 'has', 'have got'], answer: 0 },
        { prompt: 'We ___ time to talk now.', options: ['don’t have', 'haven’t', 'doesn’t have'], answer: 0 },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Réécris la phrase avec have got.', en: 'Rewrite the sentence with have got.' },
      items: [
        { prompt: 'I have a question.', answers: ['I’ve got a question.', 'I have got a question.'] },
        { prompt: 'Do you have a pen?', answers: ['Have you got a pen?'] },
        { prompt: 'She doesn’t have a bike.', answers: ['She hasn’t got a bike.'] },
        { prompt: 'They have a big house.', answers: ['They’ve got a big house.', 'They have got a big house.'] },
        { prompt: 'Does he have a girlfriend?', answers: ['Has he got a girlfriend?'] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'Do you have got a car?', answers: ['Have you got a car?', 'Do you have a car?'] },
        { prompt: 'She have got a dog.', answers: ['She has got a dog.'] },
        { prompt: 'I haven’t a brother.', answers: ['I haven’t got a brother.', 'I don’t have a brother.'] },
        { prompt: 'He’s got breakfast at seven.', answers: ['He has breakfast at seven.'] },
        { prompt: 'Has she a cold?', answers: ['Has she got a cold?', 'Does she have a cold?'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['Have', 'you', 'got', 'any', 'brothers?'], fr: 'As-tu des frères ?' },
        { words: ['My', 'cat', 'has', 'got', 'green', 'eyes.'], fr: 'Mon chat a les yeux verts.' },
        { words: ['We', 'don’t', 'have', 'much', 'money.'], fr: 'Nous n’avons pas beaucoup d’argent.' },
        { words: ['I', 'haven’t', 'got', 'my', 'keys.'], fr: 'Je n’ai pas mes clés.' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'J’ai deux sœurs.', answers: ['I have two sisters.', 'I’ve got two sisters.'] },
        { prompt: 'As-tu un stylo ?', answers: ['Have you got a pen?', 'Do you have a pen?'] },
        { prompt: 'Il n’a pas de voiture.', answers: ['He hasn’t got a car.', 'He doesn’t have a car.', 'He has no car.'] },
        { prompt: 'Elle a les cheveux courts.', answers: ['She has short hair.', 'She’s got short hair.'] },
        { prompt: 'Nous prenons le petit-déjeuner à huit heures.', answers: ['We have breakfast at eight.', 'We have breakfast at 8.', 'We have breakfast at eight o’clock.'] },
      ],
    },
  ],
})
