import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 72,
  title: "A/an or the?",
  summary: { en: "Use a/an when you mention something for the first time or don’t say which one; use the when it is clear which one you mean." },
  lesson: [
    {
      title: "A/an or the?",
      en: "We use a/an when we don’t say which thing or person we mean, or when we mention it for the first time. We use the when the listener knows which one we mean, because it has been mentioned or because the situation makes it clear.",
      table: [
        ["a/an (which one? not clear)", "the (it’s clear which)"],
        ["I have a car and a motorbike.", "The car is red. (the one I mentioned)"],
        ["Is there a bank near here?", "Can you take me to the bank? (the one we always use)"],
        ["She lives in a small flat.", "The flat is on the second floor."],
      ],
      examples: [
        { en: "I saw a film last night. The film was about a doctor." },
        { en: "Can you close the door, please? (the door of this room)" },
      ],
    },
    {
      title: "The with one obvious thing",
      en: "We use the when there is only one in the situation: the kitchen (in our house), the station (in our town), the government, the police, the floor, the ceiling.",
      examples: [
        { en: "Where’s Tom? — He’s in the garden." },
        { en: "Could you turn off the light?" },
        { en: "I’m going to the dentist tomorrow." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with a/an or the." },
      items: [
        { prompt: "I’ve got ___ cat and ___ dog.", blanks: [["a"], ["a"]] },
        { prompt: "___ cat is black and ___ dog is white.", blanks: [["The"], ["the"]] },
        { prompt: "Can you open ___ window? It’s hot in here.", blanks: [["the"]] },
        { prompt: "We stayed in ___ nice hotel in Lisbon.", blanks: [["a"]] },
        { prompt: "___ hotel had a beautiful pool.", blanks: [["The"]] },
        { prompt: "Is there ___ post office near here?", blanks: [["a"]] },
        { prompt: "Where’s ___ remote control? I can’t find it.", blanks: [["the"]] },
        { prompt: "She works in ___ office in the city centre.", blanks: [["an"]] },
        { prompt: "I need to go to ___ doctor. I’m not feeling well.", blanks: [["the", "a"]] },
        { prompt: "He bought ___ new jacket. ___ jacket was very expensive.", blanks: [["a"], ["The"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "Turn off ___ TV, please.", options: ["a", "the", "–", "an"], answer: 1 },
        { prompt: "I saw ___ interesting programme yesterday.", options: ["the", "an", "a", "–"], answer: 1 },
        { prompt: "We need ___ new sofa.", options: ["the", "a", "an", "–"], answer: 1 },
        { prompt: "Where are ___ keys? I left them on the table.", options: ["a", "the", "some", "–"], answer: 1 },
        { prompt: "I’m reading ___ book about Napoleon.", options: ["the", "a", "an", "–"], answer: 1 },
        { prompt: "Did you lock ___ front door?", options: ["a", "the", "an", "–"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Can you pass me a salt, please? (on the table)", answers: ["Can you pass me the salt, please?"] },
        { prompt: "I have the brother and a sister.", answers: ["I have a brother and a sister."] },
        { prompt: "I need to go to a bank where I always go.", answers: ["I need to go to the bank where I always go."] },
        { prompt: "She’s the teacher at my school. (one of many)", answers: ["She’s a teacher at my school."] },
        { prompt: "I bought a dress. A dress is blue.", answers: ["I bought a dress. The dress is blue."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Complete the second sentence with the." },
      items: [
        { prompt: "I bought a cake. ___ cake was delicious.", answers: ["The cake was delicious."] },
        { prompt: "There’s a woman at the door. ___ woman wants to speak to you.", answers: ["The woman wants to speak to you."] },
        { prompt: "I took a photo. ___ photo is on my phone.", answers: ["The photo is on my phone."] },
        { prompt: "We met a man in the park. ___ man was very friendly.", answers: ["The man was very friendly."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Could", "you", "close", "the", "door?"] },
        { words: ["I’ve", "got", "an", "idea."] },
        { words: ["The", "film", "was", "really", "long."] },
        { words: ["Is", "there", "a", "chemist", "near here?"] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I bought a lamp and a rug.", "The lamp was cheap."],
        ["Is there a supermarket near here?", "Yes, there’s one on the corner."],
        ["Where’s the bathroom?", "It’s the second door on the left."],
        ["I need a pen.", "Can I borrow yours?"],
        ["Can you feed the cat?", "She’s hungry."],
      ],
    },
  ],
})
