import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 84,
  title: "If (2): if… should, if… happen to, if it weren’t for",
  summary: { en: "Use if… should, if… happen to, if… were to, and if it weren’t / hadn’t been for to talk about unlikely conditions and dependence." },
  lesson: [
    {
      title: "Unlikely conditions: should, happen to, were to",
      en: "If… should, if… happen to and if… were to make a condition seem less likely or more tentative. If… should can be inverted in formal style (Should you…).",
      table: [
        ["Structure", "Example"],
        ["if… should", "If you should see Anna, tell her I called."],
        ["inverted should", "Should you need any help, please contact us."],
        ["if… happen to", "If you happen to be in town, drop in."],
        ["if… were to", "If the company were to close, 500 jobs would be lost."],
      ],
      examples: [
        { en: "Were to is often used for imaginary or unpleasant future situations, and in formal style can be inverted: Were the company to close… (formal)" },
      ],
    },
    {
      title: "If it weren’t for / if it hadn’t been for",
      en: "If it weren’t / wasn’t for + noun = without this (present situation). If it hadn’t been for + noun = without this (past situation). But for + noun is a formal alternative.",
      examples: [
        { en: "If it weren’t for my parents, I couldn’t afford university." },
        { en: "If it hadn’t been for the rain, we would have won." },
        { en: "But for your help, I would have failed. (formal)" },
        { en: "Inverted: Had it not been for the rain, we would have won." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete the sentences." },
      items: [
        { prompt: "If you ___ to see Mark, give him my regards.", blanks: [["happen"]] },
        { prompt: "___ you require further assistance, please call us.", blanks: [["Should"]] },
        { prompt: "If the government ___ to raise taxes, people would protest.", blanks: [["were"]] },
        { prompt: "If it ___ for my teacher, I would never have studied art.", blanks: [["hadn’t been", "had not been"]] },
        { prompt: "If it ___ for the noise, this would be a perfect flat.", blanks: [["weren’t", "wasn’t", "were not", "was not"]] },
        { prompt: "___ for your advice, I would have made a terrible mistake.", blanks: [["But"]] },
        { prompt: "If you ___ change your mind, let me know.", blanks: [["should", "happen to"]] },
        { prompt: "___ it not been for the doctor, she would have died.", blanks: [["Had"]] },
        { prompt: "If I ___ to win the lottery, I would give half to charity.", blanks: [["were"]] },
        { prompt: "If anyone ___ ask, I’m in a meeting.", blanks: [["should", "happens to"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "___ you have any questions, don’t hesitate to ask.", options: ["Would", "Should", "Were", "Had"], answer: 1 },
        { prompt: "If it ___ for the traffic, we’d be there by now.", options: ["wouldn’t be", "weren’t", "hadn’t been", "isn’t"], answer: 1 },
        { prompt: "If it ___ for her help, I would have failed.", options: ["weren’t", "hadn’t been", "wasn’t", "isn’t"], answer: 1 },
        { prompt: "If you ___ to find my wallet, please call me.", options: ["should", "happen", "were", "had"], answer: 1 },
        { prompt: "___ the plan to fail, we would lose everything.", options: ["Should", "Were", "Had", "If"], answer: 1 },
        { prompt: "___ your support, we couldn’t have done it.", options: ["Had", "But for", "Were it", "Should"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "If it wasn’t for the storm yesterday, we would have gone sailing.", answers: ["If it hadn’t been for the storm yesterday, we would have gone sailing."] },
        { prompt: "Should you will need help, call me.", answers: ["Should you need help, call me."] },
        { prompt: "If you happen see her, say hello.", answers: ["If you happen to see her, say hello."] },
        { prompt: "Were the president resign, there would be an election.", answers: ["Were the president to resign, there would be an election."] },
        { prompt: "Had it not for the map, we would have got lost.", answers: ["Had it not been for the map, we would have got lost."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the structure in brackets." },
      items: [
        { prompt: "If you need anything, please ask. (Should)", answers: ["Should you need anything, please ask."] },
        { prompt: "Without your help, I would have failed. (If it hadn’t been for)", answers: ["If it hadn’t been for your help, I would have failed."] },
        { prompt: "Without the internet, my job would be impossible. (If it weren’t for)", answers: ["If it weren’t for the internet, my job would be impossible."] },
        { prompt: "If the bridge collapsed, the town would be cut off. (were to)", answers: ["If the bridge were to collapse, the town would be cut off."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Should", "you", "need", "help,", "call us."] },
        { words: ["If", "it", "weren’t", "for", "you,", "I’d be lost."] },
        { words: ["If", "you", "happen", "to", "see him,", "say hi."] },
        { words: ["Had", "it", "not", "been", "for the rain,", "we’d have won."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["Should you wish to cancel,", "please contact us 24 hours in advance."],
        ["If it weren’t for my glasses,", "I couldn’t read a thing."],
        ["If it hadn’t been for the seat belt,", "he would have been killed."],
        ["If you happen to pass a post office,", "could you buy me some stamps?"],
        ["If the sea level were to rise by a metre,", "many cities would be flooded."],
      ],
    },
  ],
})
