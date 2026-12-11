import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 15,
  title: "Can, could, be able to and be allowed to",
  summary: { en: "Distinguish can, could, be able to and be allowed to for ability, possibility and permission, including single past achievements." },
  lesson: [
    {
      title: "Ability",
      en: "Can / could express general ability. Be able to is used where can has no form (infinitive, perfect, future) and for a specific achievement in the past. Managed to and succeeded in also describe specific past achievements.",
      table: [
        ["General ability", "Specific achievement (one occasion)"],
        ["She could swim when she was four.", "The water was cold, but she was able to swim to the shore."],
        ["I could read before I went to school.", "After hours of searching, we managed to find the key."],
      ],
      examples: [
        { en: "In negative sentences, couldn’t is fine for both: I couldn’t find the key." },
        { en: "With verbs of perception (see, hear, smell) and understanding, could is used for specific occasions too: I could hear voices." },
        { en: "I’d love to be able to play the guitar. / I haven’t been able to sleep." },
      ],
    },
    {
      title: "Possibility and permission",
      en: "Can expresses general or theoretical possibility. Could expresses a particular possibility. For permission, can is informal, may is formal, and be allowed to is used for rules and in other tenses.",
      examples: [
        { en: "Snakes can be dangerous. (general)" },
        { en: "The road could be closed because of the snow. (a particular possibility)" },
        { en: "You can borrow my bike. / You may leave when you have finished. (formal)" },
        { en: "We weren’t allowed to use calculators in the exam." },
        { en: "For a specific past permission, use was allowed to, not could: I was allowed to see her yesterday." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with can, could, be able to, managed to or be allowed to in the correct form." },
      items: [
        { prompt: "I’ve never ___ understand physics.", blanks: [["been able to"]] },
        { prompt: "When I was young, I ___ run very fast.", blanks: [["could", "was able to"]] },
        { prompt: "Despite the fog, the pilot ___ land the plane safely.", blanks: [["was able to", "managed to"]] },
        { prompt: "You ___ smoke in here. It’s against the rules.", blanks: [["aren’t allowed to", "are not allowed to", "can’t", "cannot"]] },
        { prompt: "I’d like to ___ speak Chinese fluently.", blanks: [["be able to"]] },
        { prompt: "It was dark, but I ___ see a light in the distance.", blanks: [["could", "was able to"]] },
        { prompt: "Visitors ___ take photos in the museum, but not with flash.", blanks: [["are allowed to", "can", "may"]] },
        { prompt: "Will you ___ come to the meeting tomorrow?", blanks: [["be able to"]] },
        { prompt: "Yesterday the prisoner ___ see his lawyer.", blanks: [["was allowed to"]] },
        { prompt: "Take a coat. It ___ get cold later.", blanks: [["could", "can", "may", "might"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the more appropriate option." },
      items: [
        { prompt: "After three attempts, she ___ pass her driving test.", options: ["could", "was able to", "can", "was allowed"], answer: 1 },
        { prompt: "I ___ hear someone shouting outside.", options: ["was able to hearing", "could", "managed", "have been able"], answer: 1 },
        { prompt: "Sorry, I ___ come to your party. I’ll be away.", options: ["couldn’t", "won’t be able to", "can’t to", "haven’t been able"], answer: 1 },
        { prompt: "Children under 12 ___ enter without an adult.", options: ["can’t to", "aren’t allowed to", "don’t allowed to", "aren’t able"], answer: 1 },
        { prompt: "He ___ walk until he was two years old.", options: ["wasn’t able", "couldn’t", "can’t", "hasn’t been able"], answer: 1 },
        { prompt: "I haven’t ___ reach him all morning.", options: ["could", "been able to", "can", "allowed to"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I could pass the exam yesterday. It was hard, but I did it.", answers: ["I was able to pass the exam yesterday. It was hard, but I did it.", "I managed to pass the exam yesterday. It was hard, but I did it."] },
        { prompt: "I’d love to can play the piano.", answers: ["I’d love to be able to play the piano."] },
        { prompt: "She will can help you tomorrow.", answers: ["She will be able to help you tomorrow."] },
        { prompt: "We couldn’t to find a taxi.", answers: ["We couldn’t find a taxi."] },
        { prompt: "Yesterday I could see the doctor at last after waiting three hours.", answers: ["Yesterday I was allowed to see the doctor at last after waiting three hours.", "Yesterday I was able to see the doctor at last after waiting three hours."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the words in brackets." },
      items: [
        { prompt: "She succeeded in finishing the marathon. (managed)", answers: ["She managed to finish the marathon."] },
        { prompt: "It’s not permitted to park here. (allowed)", answers: ["You aren’t allowed to park here.", "You are not allowed to park here."] },
        { prompt: "I can’t speak French, but I’d like to. (be able to)", answers: ["I’d like to be able to speak French."] },
        { prompt: "It’s possible that the train will be late. (could)", answers: ["The train could be late."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "managed", "to", "fix", "the car."] },
        { words: ["We", "weren’t", "allowed", "to", "talk."] },
        { words: ["She", "has", "never", "been able", "to swim."] },
        { words: ["You", "may", "leave", "the room", "now."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["After a long search, the police were able", "to find the missing child."],
        ["When I was a child, I could", "climb any tree."],
        ["You’re not allowed", "to use your phone during the flight."],
        ["I’ve always wanted to be able", "to paint."],
        ["Lightning can", "strike the same place twice."],
      ],
    },
  ],
})
