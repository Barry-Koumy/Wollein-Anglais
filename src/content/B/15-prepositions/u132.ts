import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 132,
  title: "Verb + preposition (1): to and at",
  summary: { en: "Use verbs with to and at: talk to, listen to, belong to, happen to, look at, laugh at, aim at, throw at/to." },
  lesson: [
    {
      title: "Verb + to",
      en: "Some verbs are followed by to + object. We don’t use to with phone, call, answer, ask, thank, email or text.",
      table: [
        ["Verb + to", "No preposition"],
        ["talk / speak / listen / write to", "phone / call / email / text somebody"],
        ["explain something to", "answer somebody / a question"],
        ["belong to / happen to / apologise to", "thank somebody / ask somebody"],
      ],
      examples: [
        { en: "Who does this coat belong to?" },
        { en: "Can you explain the rule to me? (not explain me the rule)" },
        { en: "I’ll phone you tonight. (not phone to you)" },
        { en: "What happened to your car?" },
      ],
    },
    {
      title: "Verb + at",
      en: "Some verbs are followed by at. Look at, laugh at, stare at, glance at, aim / point at. Throw at = to hit; throw to = for someone to catch. Shout at = angry; shout to = so they can hear.",
      examples: [
        { en: "Why are you looking at me like that?" },
        { en: "Don’t laugh at him!" },
        { en: "Somebody threw a stone at the window." },
        { en: "Throw the ball to me!" },
        { en: "She shouted at the dog. / She shouted to me from the other side of the road." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with to, at or – (no preposition: type – or 0)." },
      items: [
        { prompt: "Can I speak ___ the manager, please?", blanks: [["to"]] },
        { prompt: "Look ___ that beautiful sunset!", blanks: [["at"]] },
        { prompt: "I’ll call ___ you this evening.", blanks: [["–", "-", "0", "x"]] },
        { prompt: "Who does this umbrella belong ___?", blanks: [["to"]] },
        { prompt: "Could you explain this word ___ me?", blanks: [["to"]] },
        { prompt: "Everybody laughed ___ his joke.", blanks: [["at"]] },
        { prompt: "Did she answer ___ your email?", blanks: [["–", "-", "0", "x"]] },
        { prompt: "I was listening ___ the radio.", blanks: [["to"]] },
        { prompt: "He pointed ___ the map.", blanks: [["at", "to"]] },
        { prompt: "Thank ___ you for the flowers.", blanks: [["–", "-", "0", "x"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "Please listen ___ me carefully.", options: ["at", "to", "–", "for"], answer: 1 },
        { prompt: "I texted ___ her yesterday.", options: ["to", "–", "at", "for"], answer: 1 },
        { prompt: "What happened ___ your arm?", options: ["at", "to", "with", "for"], answer: 1 },
        { prompt: "She threw the keys ___ me so I could catch them.", options: ["at", "to", "for", "on"], answer: 1 },
        { prompt: "He was staring ___ me.", options: ["to", "at", "–", "on"], answer: 1 },
        { prompt: "I need to apologise ___ my sister.", options: ["at", "to", "for", "–"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Can you explain me the problem?", answers: ["Can you explain the problem to me?"] },
        { prompt: "I’ll phone to you tomorrow.", answers: ["I’ll phone you tomorrow."] },
        { prompt: "Don’t shout to me — I’m not deaf!", answers: ["Don’t shout at me — I’m not deaf!"] },
        { prompt: "This bag belongs at Maria.", answers: ["This bag belongs to Maria."] },
        { prompt: "Listen me, please.", answers: ["Listen to me, please."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the verb in brackets." },
      items: [
        { prompt: "Please tell me what this word means. (explain)", answers: ["Please explain this word to me.", "Please explain what this word means to me."] },
        { prompt: "He said sorry to his friend. (apologise)", answers: ["He apologised to his friend.", "He apologized to his friend."] },
        { prompt: "Is this pen yours? (belong)", answers: ["Does this pen belong to you?"] },
        { prompt: "She gave the photo a quick look. (glance)", answers: ["She glanced at the photo."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Who", "were", "you", "talking", "to?"] },
        { words: ["Don’t", "laugh", "at", "me!"] },
        { words: ["I", "wrote", "to", "my", "grandmother."] },
        { words: ["She", "threw", "the ball", "to", "her dog."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["What’s happened", "to the printer? It isn’t working."],
        ["She smiled and pointed", "at the picture."],
        ["Let me explain", "the plan to you."],
        ["I sent an email", "to the company."],
        ["The children threw snowballs", "at each other."],
      ],
    },
  ],
})
