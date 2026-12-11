import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 4,
  title: "Past continuous and past simple: background and events",
  summary: { en: "Use the past continuous for background and unfinished actions, and the past simple for main events; know special uses with wonder and was going to." },
  lesson: [
    {
      title: "Background and events",
      en: "In narratives, the past continuous sets the scene and describes actions in progress at a time in the past; the past simple describes the main events, often in sequence.",
      examples: [
        { en: "The sun was shining and the birds were singing. Suddenly, a shot rang out." },
        { en: "I was cooking dinner when the lights went out." },
        { en: "While I was waiting for the bus, I saw an old friend." },
        { en: "When the guests arrived, she opened a bottle of wine. (= after they arrived — sequence)" },
        { en: "When the guests arrived, she was opening a bottle of wine. (= already in progress)" },
      ],
    },
    {
      title: "Repeated actions and two long actions",
      en: "We use the past simple for repeated past actions and completed actions. Two actions in progress at the same time can both be in the past continuous.",
      table: [
        ["Past simple", "Past continuous"],
        ["I phoned her five times yesterday.", "I was phoning her all evening. (emphasis on duration)"],
        ["She lived in Rome for six years. (finished)", "At that time, she was living in Rome. (temporary situation)"],
      ],
      examples: [
        { en: "While I was studying, my brother was playing loud music." },
      ],
    },
    {
      title: "Polite past continuous",
      en: "The past continuous can make requests and suggestions sound less direct, especially with wonder, think, hope.",
      examples: [
        { en: "I was wondering whether you’d like to join us." },
        { en: "We were thinking we might leave early." },
        { en: "I was hoping to talk to you about my salary." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the past simple or past continuous of the verb in brackets." },
      items: [
        { prompt: "It ___ (rain) heavily when we left the cinema.", blanks: [["was raining"]] },
        { prompt: "I ___ (read) in bed when I heard a strange noise.", blanks: [["was reading"]] },
        { prompt: "She ___ (fall) and hurt her ankle while she was jogging.", blanks: [["fell"]] },
        { prompt: "At 10 p.m. last night we ___ (watch) a documentary.", blanks: [["were watching"]] },
        { prompt: "When the phone rang, I ___ (answer) it immediately.", blanks: [["answered"]] },
        { prompt: "While my parents ___ (talk), I fell asleep.", blanks: [["were talking"]] },
        { prompt: "I ___ (wonder) if you could give me a lift.", blanks: [["was wondering"]] },
        { prompt: "He ___ (visit) his grandmother every Sunday when he was a child.", blanks: [["visited"]] },
        { prompt: "They ___ (play) tennis when it started to rain.", blanks: [["were playing"]] },
        { prompt: "The train ___ (leave) just as I arrived at the platform.", blanks: [["left"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the more appropriate option." },
      items: [
        { prompt: "I ___ my wallet while I was shopping.", options: ["was losing", "lost", "lose", "have lost"], answer: 1 },
        { prompt: "What ___ at 8 o’clock last night?", options: ["did you do", "were you doing", "have you done", "you were doing"], answer: 1 },
        { prompt: "She ___ to me when I was in hospital.", options: ["was writing every day", "wrote every day", "writes every day", "has written every day"], answer: 1 },
        { prompt: "When I opened the door, the children ___ on the sofa.", options: ["jumped", "were jumping", "jump", "have jumped"], answer: 1 },
        { prompt: "While I ___ in the garden, it started to snow.", options: ["worked", "was working", "have worked", "work"], answer: 1 },
        { prompt: "We ___ if you’d like to come to dinner on Friday.", options: ["wondered", "were wondering", "are wondering it", "have wondered"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "I was seeing an accident on my way to work.", answers: ["I saw an accident on my way to work."] },
        { prompt: "While she cooked, the phone was ringing.", answers: ["While she was cooking, the phone rang."] },
        { prompt: "When I arrived, they had dinner, so I waited in the living room.", answers: ["When I arrived, they were having dinner, so I waited in the living room."] },
        { prompt: "He was falling off his bike and broke his arm.", answers: ["He fell off his bike and broke his arm."] },
        { prompt: "What did you do when I called you? You sounded busy.", answers: ["What were you doing when I called you? You sounded busy."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Join the sentences using when or while." },
      items: [
        { prompt: "I was having a shower. The doorbell rang. (while)", answers: ["While I was having a shower, the doorbell rang.", "The doorbell rang while I was having a shower."] },
        { prompt: "We were driving home. We saw a fox. (when)", answers: ["We were driving home when we saw a fox.", "When we were driving home, we saw a fox."] },
        { prompt: "She was sleeping. Someone broke into the house. (while)", answers: ["Someone broke into the house while she was sleeping.", "While she was sleeping, someone broke into the house."] },
        { prompt: "I was walking in the park. I found a wallet. (when)", answers: ["I was walking in the park when I found a wallet."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["It", "was", "snowing", "when", "we woke up."] },
        { words: ["I", "was", "hoping", "to", "speak to you."] },
        { words: ["What", "were", "you", "doing", "at midnight?"] },
        { words: ["She", "broke", "her", "arm", "while skiing."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The sun was setting", "as we reached the top of the hill."],
        ["I was making a cake", "when I realised I had no eggs."],
        ["While the others were sleeping,", "he crept out of the house."],
        ["I was wondering", "if I could leave early today."],
        ["When the alarm rang,", "everyone left the building."],
      ],
    },
  ],
})
