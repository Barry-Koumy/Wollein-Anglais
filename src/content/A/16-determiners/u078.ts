import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 78,
  title: 'Nobody, anyone, nothing…',
  titleEn: 'Nobody, anyone, nothing…',
  summary: {
    fr: 'Dire « personne » et « rien » : nobody / not… anybody, nothing / not… anything.',
    en: 'nobody = not… anybody; nothing = not… anything.',
  },
  lesson: [
    {
      title: 'Deux façons de dire la même chose',
      titleEn: 'Two ways to say the same thing',
      fr: '• nobody / no one = not… anybody / anyone (personne)\n• nothing = not… anything (rien)\n• nowhere = not… anywhere (nulle part)\nAvec nobody, nothing, nowhere, le verbe reste affirmatif :\n• I didn’t see anybody. = I saw nobody.\n• She didn’t say anything. = She said nothing.',
      en: 'nobody = not… anybody; nothing = not… anything; nowhere = not… anywhere. Verb stays positive with nobody/nothing.',
      table: [
        ['not + any-', 'no-'],
        ['I didn’t meet anyone.', 'I met no one.'],
        ['There isn’t anything here.', 'There’s nothing here.'],
        ['We didn’t go anywhere.', 'We went nowhere.'],
      ],
      tableEn: [
        ['not + any-', 'no-'],
        ['I didn’t meet anyone.', 'I met no one.'],
        ['There isn’t anything here.', 'There’s nothing here.'],
        ['We didn’t go anywhere.', 'We went nowhere.'],
      ],
      examples: [{ en: 'Nobody told me about the meeting.', fr: 'Personne ne m’a parlé de la réunion.' }],
    },
    {
      title: 'En début de phrase et en réponse',
      titleEn: 'At the start and in answers',
      fr: 'En sujet ou dans une réponse courte, on utilise nobody / nothing :\n• Nobody knows. (et non « Anybody doesn’t know »)\n• What did you buy? — Nothing.\n• Who was there? — Nobody.\nnobody / nothing sont suivis d’un verbe au singulier : Nobody likes him.',
      en: 'Use nobody/nothing as subject or short answer: Nobody knows. What did you see? — Nothing.',
      examples: [{ en: 'Nothing happened while you were away.', fr: 'Rien ne s’est passé pendant ton absence.' }],
    },
  ],
  exercises: [
    {
      type: 'transform',
      instruction: { fr: 'Réécris avec nobody, nothing ou nowhere.', en: 'Rewrite with nobody, nothing or nowhere.' },
      items: [
        { prompt: 'I didn’t see anybody.', answers: ['I saw nobody.', 'I saw no one.'] },
        { prompt: 'She didn’t eat anything.', answers: ['She ate nothing.'] },
        { prompt: 'We didn’t go anywhere.', answers: ['We went nowhere.'] },
        { prompt: 'There isn’t anybody at home.', answers: ['There is nobody at home.', 'There’s nobody at home.', 'There’s no one at home.'] },
        { prompt: 'He didn’t say anything.', answers: ['He said nothing.'] },
      ],
    },
    {
      type: 'choice',
      instruction: { fr: 'Choisis la bonne réponse.', en: 'Choose the correct answer.' },
      items: [
        { prompt: 'I can’t hear ___.', options: ['nothing', 'anything'], answer: 1 },
        { prompt: '___ came to the party.', options: ['Nobody', 'Anybody'], answer: 0 },
        { prompt: 'What’s in the box? — ___.', options: ['Nothing', 'Anything'], answer: 0 },
        { prompt: 'There’s ___ in the fridge. It’s empty.', options: ['nothing', 'anything'], answer: 0 },
        { prompt: 'I don’t know ___ in this town.', options: ['nobody', 'anybody'], answer: 1 },
        { prompt: 'Who called? — ___. It was a wrong number.', options: ['Nobody', 'Anybody'], answer: 0 },
        { prompt: 'She didn’t go ___ last weekend.', options: ['nowhere', 'anywhere'], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'I didn’t see nobody.', answers: ['I didn’t see anybody.', 'I saw nobody.', 'I didn’t see anyone.'] },
        { prompt: 'Anybody knows the answer.', answers: ['Nobody knows the answer.'] },
        { prompt: 'She doesn’t want nothing.', answers: ['She doesn’t want anything.', 'She wants nothing.'] },
        { prompt: 'Nobody don’t like him.', answers: ['Nobody likes him.'] },
        { prompt: 'There isn’t nothing to do.', answers: ['There isn’t anything to do.', 'There is nothing to do.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['Nobody', 'answered', 'the', 'phone.'], fr: 'Personne n’a répondu au téléphone.' },
        { words: ['I', 'didn’t', 'buy', 'anything.'], fr: 'Je n’ai rien acheté.' },
        { words: ['There', 'is', 'nothing', 'to', 'eat.'], fr: 'Il n’y a rien à manger.' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Personne ne sait.', answers: ['Nobody knows.', 'No one knows.'] },
        { prompt: 'Je ne vois rien.', answers: ['I can’t see anything.', 'I don’t see anything.', 'I see nothing.', 'I can see nothing.'] },
        { prompt: 'Il n’y a personne ici.', answers: ['There is nobody here.', 'There’s nobody here.', 'There isn’t anybody here.', 'There’s no one here.', 'There isn’t anyone here.'] },
        { prompt: 'Qu’as-tu fait ? — Rien.', answers: ['What did you do? — Nothing.', 'What did you do? Nothing.', 'What have you done? — Nothing.'] },
        { prompt: 'Nous ne sommes allés nulle part.', answers: ['We didn’t go anywhere.', 'We went nowhere.'] },
      ],
    },
  ],
})
