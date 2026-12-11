import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'A',
  number: 48,
  title: 'How long does it take… ?',
  titleEn: 'How long does it take…?',
  summary: {
    fr: 'Parler du temps nécessaire pour faire quelque chose : It takes 20 minutes to get there.',
    en: 'Talking about how much time something needs with take.',
  },
  lesson: [
    {
      title: 'It takes + durée + to…',
      titleEn: 'It takes + time + to…',
      fr: 'Pour dire combien de temps il faut, on utilise it takes + durée + to + verbe.\n• It takes two hours to drive to Paris.\n• It took me ten minutes to find the key.\nOn peut ajouter une personne : It takes me / him / them…',
      en: 'It takes (someone) + time + to + verb: It took me an hour to get home.',
      examples: [
        { en: 'It takes about 15 minutes to walk to school.', fr: 'Il faut environ 15 minutes pour aller à l’école à pied.' },
        { en: 'It took us three days to paint the house.', fr: 'Il nous a fallu trois jours pour peindre la maison.' },
      ],
    },
    {
      title: 'La question',
      titleEn: 'The question',
      fr: 'How long does it take (you) to…? / How long did it take…?\n• How long does it take to cook rice?\n• How long did it take you to learn to drive?\nAu futur : How long will it take?',
      en: 'How long does it take (you) to…? / How long did it take…? / How long will it take?',
      table: [
        ['Temps', 'Question', 'Réponse'],
        ['Présent', 'How long does it take?', 'It takes an hour.'],
        ['Passé', 'How long did it take?', 'It took an hour.'],
        ['Futur', 'How long will it take?', 'It’ll take an hour.'],
      ],
      tableEn: [
        ['Tense', 'Question', 'Answer'],
        ['Present', 'How long does it take?', 'It takes an hour.'],
        ['Past', 'How long did it take?', 'It took an hour.'],
        ['Future', 'How long will it take?', 'It’ll take an hour.'],
      ],
      examples: [{ en: 'How long will it take to repair my car?', fr: 'Combien de temps faudra-t-il pour réparer ma voiture ?' }],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { fr: 'Complète avec takes, took ou will take.', en: 'Complete with takes, took or will take.' },
      items: [
        { prompt: 'It usually ___ me 20 minutes to get to work.', blanks: [['takes']] },
        { prompt: 'Yesterday it ___ me an hour because of the traffic.', blanks: [['took']] },
        { prompt: 'The repair ___ two days. It’ll be ready on Friday.', blanks: [['will take', '’ll take']] },
        { prompt: 'It ___ them five years to build the bridge.', blanks: [['took']] },
        { prompt: 'How long does it ___ to boil an egg?', blanks: [['take']] },
        { prompt: 'It ___ ages to download this film last night.', blanks: [['took']] },
      ],
    },
    {
      type: 'transform',
      instruction: { fr: 'Pose la question How long… ?', en: 'Ask the How long…? question.' },
      items: [
        { prompt: 'It takes two hours to fly to Madrid.', answers: ['How long does it take to fly to Madrid?'] },
        { prompt: 'It took me a week to read the book.', answers: ['How long did it take you to read the book?'] },
        { prompt: 'It takes ten minutes to walk to the station.', answers: ['How long does it take to walk to the station?'] },
        { prompt: 'It took them a year to learn French.', answers: ['How long did it take them to learn French?'] },
        { prompt: 'It will take an hour to fix it.', answers: ['How long will it take to fix it?'] },
      ],
    },
    {
      type: 'order',
      instruction: { fr: 'Remets les mots dans l’ordre.', en: 'Put the words in order.' },
      items: [
        { words: ['It', 'takes', 'me', 'ten', 'minutes', 'to', 'get', 'dressed.'], fr: 'Il me faut dix minutes pour m’habiller.' },
        { words: ['How', 'long', 'did', 'the', 'journey', 'take?'], fr: 'Combien de temps a duré le trajet ?' },
        { words: ['It', 'took', 'us', 'all', 'day.'], fr: 'Ça nous a pris toute la journée.' },
        { words: ['How', 'long', 'will', 'it', 'take?'], fr: 'Combien de temps ça va prendre ?' },
      ],
    },
    {
      type: 'correct',
      instruction: { fr: 'Corrige l’erreur.', en: 'Correct the mistake.' },
      items: [
        { prompt: 'It takes me one hour for go to work.', answers: ['It takes me one hour to go to work.', 'It takes me an hour to go to work.'] },
        { prompt: 'How long it takes to get there?', answers: ['How long does it take to get there?'] },
        { prompt: 'It taked me two days.', answers: ['It took me two days.'] },
        { prompt: 'How much time does it take you to cook it?', answers: ['How long does it take you to cook it?'] },
        { prompt: 'I take one hour to do my homework yesterday.', answers: ['It took me one hour to do my homework yesterday.', 'It took me an hour to do my homework yesterday.'] },
      ],
    },
    {
      type: 'translate',
      instruction: { fr: 'Traduis en anglais.', en: 'Translate into English.' },
      items: [
        { prompt: 'Il faut une heure pour aller à Lyon.', answers: ['It takes an hour to go to Lyon.', 'It takes one hour to go to Lyon.', 'It takes an hour to get to Lyon.'] },
        { prompt: 'Combien de temps faut-il ?', answers: ['How long does it take?'] },
        { prompt: 'Ça m’a pris trois jours.', answers: ['It took me three days.'] },
        { prompt: 'Ça prendra deux semaines.', answers: ['It will take two weeks.'] },
        { prompt: 'Combien de temps as-tu mis pour venir ?', answers: ['How long did it take you to come?', 'How long did it take you to get here?'] },
      ],
    },
  ],
})
