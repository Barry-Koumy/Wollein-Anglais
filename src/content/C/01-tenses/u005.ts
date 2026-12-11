import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 5,
  title: "Past perfect and past simple: sequencing",
  summary: { en: "Use the past perfect to show that one past event happened before another, and know when the past simple is enough." },
  lesson: [
    {
      title: "Earlier past",
      en: "We use the past perfect (had + past participle) when we are already talking about the past and want to refer back to an earlier time.",
      examples: [
        { en: "When I arrived at the party, Jane had gone home. (She left before I arrived.)" },
        { en: "When I arrived at the party, Jane went home. (She left after I arrived.)" },
        { en: "I didn’t recognise him. He had changed so much." },
        { en: "She told me she had never been to Asia." },
      ],
    },
    {
      title: "When the past simple is enough",
      en: "If the order of events is clear from the context or from words like after, before, as soon as, we often use the past simple for both events. The past perfect is needed when the order is not clear or when we want to emphasise it.",
      table: [
        ["Past simple + past simple", "Past perfect for emphasis"],
        ["After she finished university, she went abroad.", "After she had finished university, she went abroad."],
        ["I locked the door and went to bed.", "(sequence clear: no past perfect needed)"],
      ],
      examples: [
        { en: "We use the past perfect with already, just, never, by the time: By the time we got there, the film had started." },
      ],
    },
    {
      title: "Hopes, intentions and wishes not realised",
      en: "The past perfect of hope, expect, mean, intend, want, think is used for things that did not happen as planned.",
      examples: [
        { en: "I had hoped to finish by Friday, but there was too much work." },
        { en: "We had intended to stay longer, but it rained." },
        { en: "I had thought he was French, but he’s Belgian." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the past simple or past perfect of the verb in brackets." },
      items: [
        { prompt: "When we got to the cinema, the film ___ (already / start).", blanks: [["had already started"]] },
        { prompt: "She ___ (feel) much better after she had taken the medicine.", blanks: [["felt"]] },
        { prompt: "I ___ (never / see) such a beautiful beach before that holiday.", blanks: [["had never seen", "’d never seen"]] },
        { prompt: "By the time the police arrived, the thieves ___ (escape).", blanks: [["had escaped", "’d escaped"]] },
        { prompt: "He ___ (lose) his keys, so he couldn’t get in.", blanks: [["had lost", "’d lost"]] },
        { prompt: "We ___ (hope) to buy the house, but somebody else got it.", blanks: [["had hoped", "’d hoped"]] },
        { prompt: "As soon as she ___ (hear) the news, she called her mother.", blanks: [["heard", "had heard"]] },
        { prompt: "I recognised her because I ___ (meet) her once before.", blanks: [["had met", "’d met"]] },
        { prompt: "The match ___ (finish) by the time I turned on the TV.", blanks: [["had finished", "’d finished"]] },
        { prompt: "They ___ (live) in Spain for ten years before they moved here.", blanks: [["had lived", "’d lived"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the more appropriate option." },
      items: [
        { prompt: "When I got home, I found that someone ___ into the house.", options: ["broke", "had broken", "has broken", "was breaking"], answer: 1 },
        { prompt: "I ___ the book before I saw the film, so I knew the ending.", options: ["have read", "had read", "was reading", "read already"], answer: 1 },
        { prompt: "She ___ to call you, but she forgot.", options: ["has meant", "had meant", "means", "was mean"], answer: 1 },
        { prompt: "We ___ dinner and then went for a walk.", options: ["had had", "had", "have had", "were having"], answer: 1 },
        { prompt: "He was nervous because he ___ on a plane before.", options: ["didn’t fly", "had never flown", "hasn’t flown", "never flies"], answer: 1 },
        { prompt: "By the time I was 18, I ___ in five different countries.", options: ["lived", "had lived", "have lived", "was living"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "When I arrived, the meeting already started.", answers: ["When I arrived, the meeting had already started."] },
        { prompt: "I had seen him yesterday.", answers: ["I saw him yesterday."] },
        { prompt: "She said she has never been to London before.", answers: ["She said she had never been to London before."] },
        { prompt: "We were hungry because we didn’t eat all day.", answers: ["We were hungry because we hadn’t eaten all day."] },
        { prompt: "They left before I have arrived.", answers: ["They left before I arrived.", "They had left before I arrived."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the past perfect." },
      items: [
        { prompt: "First the train left. Then I arrived at the station. (When I…)", answers: ["When I arrived at the station, the train had left.", "When I arrived at the station, the train had already left."] },
        { prompt: "I wanted to call you, but I didn’t have time. (I had hoped)", answers: ["I had hoped to call you, but I didn’t have time."] },
        { prompt: "She finished her homework and then went out. (After she…)", answers: ["After she had finished her homework, she went out."] },
        { prompt: "It was my first time in a helicopter. (I had never…)", answers: ["I had never been in a helicopter before."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["I", "had", "never", "met", "him before."] },
        { words: ["The", "plane", "had", "already", "landed."] },
        { words: ["We", "had", "intended", "to", "stay longer."] },
        { words: ["By", "the", "time", "I", "arrived,", "she had left."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["I couldn’t pay for the meal", "because I had left my wallet at home."],
        ["The garden looked beautiful", "because it had rained the night before."],
        ["She had hoped to become a doctor,", "but she failed the entrance exam."],
        ["By the time the ambulance came,", "the man had recovered."],
        ["I didn’t want to see the film", "because I had already seen it."],
      ],
    },
  ],
})
