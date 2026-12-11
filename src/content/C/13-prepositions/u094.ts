import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 94,
  title: "Two- and three-word verbs: word order",
  summary: { en: "Know word order with two- and three-word verbs: separable and inseparable phrasal verbs, pronoun position, and three-part verbs (look forward to)." },
  lesson: [
    {
      title: "Separable phrasal verbs",
      en: "With most transitive phrasal verbs (verb + adverb particle), a noun object can go before or after the particle, but a pronoun object must go before it. Long objects usually go after the particle.",
      table: [
        ["Noun object", "Pronoun object"],
        ["Turn off the light. / Turn the light off.", "Turn it off. (not turn off it)"],
        ["She brought up three children. / She brought three children up.", "She brought them up."],
        ["Fill in the form. / Fill the form in.", "Fill it in."],
      ],
      examples: [
        { en: "Long object at the end: Please fill in all the forms that you received yesterday." },
      ],
    },
    {
      title: "Inseparable and three-part verbs",
      en: "Prepositional verbs (verb + preposition) cannot be separated: the object always follows the preposition. Three-part verbs (verb + adverb + preposition) are also inseparable.",
      table: [
        ["Inseparable two-part verbs", "Three-part verbs"],
        ["look after the children / look after them", "look forward to the holiday / look forward to it"],
        ["get over an illness / get over it", "put up with the noise / put up with it"],
        ["come across an old photo / come across it", "run out of money / run out of it"],
      ],
      examples: [
        { en: "Some three-part verbs take an object after the verb as well: put something down to (= explain by), let somebody in on (a secret)." },
        { en: "Intransitive phrasal verbs have no object: The plane took off. / The car broke down." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete the sentences with the pronoun in the correct position." },
      items: [
        { prompt: "This music is too loud. Please turn ___ down. (it)", blanks: [["it"]] },
        { prompt: "I can’t find my glasses. Can you help me look ___? (for them)", blanks: [["for them"]] },
        { prompt: "Here’s the form. Please fill ___ in. (it)", blanks: [["it"]] },
        { prompt: "The children are tired. Could you look ___? (after them)", blanks: [["after them"]] },
        { prompt: "I’m looking forward ___ seeing you. (to)", blanks: [["to"]] },
        { prompt: "He’s very rude, but I put up ___ him. (with)", blanks: [["with"]] },
        { prompt: "These are your toys. Pick ___ up! (them)", blanks: [["them"]] },
        { prompt: "That’s my coat. Can you hand ___ to me? (it)", blanks: [["it"]] },
        { prompt: "I’ve run ___ sugar. Can you lend me some? (out of)", blanks: [["out of"]] },
        { prompt: "She’s ill, but she’ll soon get ___ it. (over)", blanks: [["over"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "I wrote the number down, but then I threw ___.", options: ["away it", "it away", "it off", "out it"], answer: 1 },
        { prompt: "Who looks ___ when you’re at work?", options: ["them after", "after them", "them after them", "after"], answer: 1 },
        { prompt: "I came ___ an old letter in the attic.", options: ["across it", "across", "it across", "over"], answer: 1 },
        { prompt: "Put ___ — it’s cold.", options: ["on your coat it", "your coat on", "your coat in", "on coat"], answer: 1 },
        { prompt: "We’ve run out ___ milk.", options: ["from", "of", "with", "for"], answer: 1 },
        { prompt: "I’m looking forward ___ the weekend.", options: ["for", "to", "at", "on"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the word order." },
      items: [
        { prompt: "Can you switch off it, please?", answers: ["Can you switch it off, please?"] },
        { prompt: "I looked the children after all day.", answers: ["I looked after the children all day."] },
        { prompt: "I’ll pick up you at eight.", answers: ["I’ll pick you up at eight."] },
        { prompt: "I can’t put with up this noise.", answers: ["I can’t put up with this noise."] },
        { prompt: "She brought up them alone.", answers: ["She brought them up alone."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Replace the noun with a pronoun (it / them / him / her)." },
      items: [
        { prompt: "Turn off the TV.", answers: ["Turn it off."] },
        { prompt: "I’ll look after your cat.", answers: ["I’ll look after it."] },
        { prompt: "She gave back the books.", answers: ["She gave them back."] },
        { prompt: "We’re looking forward to the party.", answers: ["We’re looking forward to it."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Please", "turn", "it", "down."] },
        { words: ["I", "can’t", "put", "up", "with him."] },
        { words: ["She", "looked", "after", "them", "well."] },
        { words: ["I’m", "looking", "forward", "to", "it."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["If you don’t know the word,", "look it up in the dictionary."],
        ["I’ve been ill, but I’m getting", "over it now."],
        ["We’ve run out", "of petrol."],
        ["I found these old photos —", "I came across them in a box."],
        ["I can’t stand the noise any more.", "I won’t put up with it."],
      ],
    },
  ],
})
