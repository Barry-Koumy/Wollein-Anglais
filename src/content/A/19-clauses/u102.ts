import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 102,
  title: 'Relatives sans pronom : the people we met',
  titleEn: 'Relative clauses without a pronoun',
  summary: {
    fr: 'Quand peut-on supprimer who / that / which ? Quand le pronom est complément : the book (that) I read.',
    en: 'You can leave out who/that/which when it is the object: the book (that) I read.',
  },
  lesson: [
    {
      title: 'Pronom sujet ou complément ?',
      titleEn: 'Subject or object pronoun?',
      fr: 'Regarde ce qui suit le pronom relatif :\n• s’il est suivi d’un verbe, il est sujet → on le garde : The man who lives here… (who = sujet de lives)\n• s’il est suivi d’un sujet (I, you, Tom…), il est complément → on peut le supprimer : The man (who) I met… (I = sujet de met)\nEn anglais courant, on le supprime très souvent.',
      en: 'Pronoun + verb = subject (keep it). Pronoun + subject = object (you can leave it out): the man (who) I met.',
      table: [
        ['On garde (sujet)', 'On peut supprimer (complément)'],
        ['the girl who called me', 'the girl (who) I called'],
        ['the cake that was on the table', 'the cake (that) you made'],
        ['the bus which leaves at 6', 'the bus (which) we took'],
      ],
      tableEn: [
        ['Keep it (subject)', 'Can leave out (object)'],
        ['the girl who called me', 'the girl (who) I called'],
        ['the cake that was on the table', 'the cake (that) you made'],
        ['the bus which leaves at 6', 'the bus (which) we took'],
      ],
      examples: [{ en: 'Did you like the people we met last night?', fr: 'Tu as aimé les gens que nous avons rencontrés hier soir ?' }],
    },
    {
      title: 'Avec une préposition',
      titleEn: 'With a preposition',
      fr: 'La préposition reste souvent à la fin de la relative, et on supprime le pronom :\n• the girl (who) I was talking to (la fille à qui je parlais)\n• the hotel (that) we stayed at (l’hôtel où nous avons séjourné)\n• the music (which) she listens to',
      en: 'The preposition usually goes at the end: the girl I was talking to, the hotel we stayed at.',
      examples: [{ en: 'Is this the key you were looking for?', fr: 'C’est la clé que tu cherchais ?' }],
    },
  ],
  exercises: [
    {
      type: 'choice',
      instruction: { fr: 'Peut-on supprimer le pronom relatif ?', en: 'Can you leave out the relative pronoun?' },
      items: [
        { prompt: 'The film that we watched was boring.', options: ['oui / yes', 'non / no'], answer: 0 },
        { prompt: 'The woman who works here is French.', options: ['oui / yes', 'non / no'], answer: 1 },
        { prompt: 'The shoes that I bought are too small.', options: ['oui / yes', 'non / no'], answer: 0 },
        { prompt: 'The dog which bit me was huge.', options: ['oui / yes', 'non / no'], answer: 1 },
        { prompt: 'The friend who I visited lives in Bath.', options: ['oui / yes', 'non / no'], answer: 0 },
        { prompt: 'The train which arrives at 5 is late.', options: ['oui / yes', 'non / no'], answer: 1 },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Relie les deux phrases sans pronom relatif.', en: 'Join the two sentences without a relative pronoun.' },
      items: [
        { prompt: 'I read a book. It was great. → The book…', answers: ['The book I read was great.'] },
        { prompt: 'We met some people. They were friendly. → The people…', answers: ['The people we met were friendly.'] },
        { prompt: 'You gave me a pen. I lost it. → I lost the pen…', answers: ['I lost the pen you gave me.'] },
        { prompt: 'She made a cake. It was delicious. → The cake…', answers: ['The cake she made was delicious.'] },
        { prompt: 'I was talking to a man. He is a doctor. → The man…', answers: ['The man I was talking to is a doctor.'] },
      ],
    },
    {
      type: 'gap',
      instruction: { fr: 'Complète avec la préposition finale : to, at, in, for, with.', en: 'Complete with the final preposition: to, at, in, for, with.' },
      items: [
        { prompt: 'The hotel we stayed ___ was lovely.', blanks: [['at', 'in']] },
        { prompt: 'Is this the job you applied ___?', blanks: [['for']] },
        { prompt: 'The friend I went on holiday ___ is Spanish.', blanks: [['with']] },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'The woman lives next door is a nurse.', answers: ['The woman who lives next door is a nurse.', 'The woman that lives next door is a nurse.'] },
        { prompt: 'The film I saw it was great.', answers: ['The film I saw was great.'] },
        { prompt: 'This is the house I grew up.', answers: ['This is the house I grew up in.'] },
        { prompt: 'The man helped me was kind.', answers: ['The man who helped me was kind.', 'The man that helped me was kind.'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['The', 'meal', 'we', 'had', 'was', 'excellent.'], fr: 'Le repas que nous avons pris était excellent.' },
        { words: ['Who', 'is', 'the', 'man', 'you', 'were', 'talking', 'to?'], fr: 'Qui est l’homme à qui tu parlais ?' },
        { words: ['I', 'found', 'the', 'keys', 'you', 'lost.'], fr: 'J’ai trouvé les clés que tu as perdues.' },
        { words: ['Is', 'this', 'the', 'song', 'you', 'like?'], fr: 'C’est la chanson que tu aimes ?' },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais, sans pronom relatif.', en: 'Translate into English, without a relative pronoun.' },
      items: [
        { prompt: 'le livre que je lis', answers: ['the book I’m reading', 'the book I am reading', 'the book I read'] },
        { prompt: 'les gens que nous avons rencontrés', answers: ['the people we met', 'the people we have met'] },
        { prompt: 'la maison où j’habite', answers: ['the house I live in'] },
        { prompt: 'Le gâteau que tu as fait est délicieux.', answers: ['The cake you made is delicious.', 'The cake you made was delicious.'] },
        { prompt: 'C’est le film que je voulais voir.', answers: ['It’s the film I wanted to see.', 'This is the film I wanted to see.', 'It’s the movie I wanted to see.', 'That’s the film I wanted to see.'] },
      ],
    },
  ],
})
