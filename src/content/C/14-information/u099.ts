import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 99,
  title: "Inversion (1): after negative and restrictive adverbials",
  summary: { en: "Use inversion after negative and restrictive adverbials at the start of a sentence: Never have I…, Not only… but also, Hardly had…, Only then did…." },
  lesson: [
    {
      title: "Negative adverbials + inversion",
      en: "When a negative or restrictive adverbial comes at the beginning of a sentence for emphasis, the subject and auxiliary are inverted (as in a question). This is formal or literary.",
      table: [
        ["Adverbial", "Example"],
        ["Never (before)", "Never have I seen such a beautiful sunset."],
        ["Rarely / Seldom", "Rarely do we eat out these days."],
        ["Not only… but also", "Not only did she win, but she also broke the record."],
        ["Hardly / Scarcely… when", "Hardly had I sat down when the phone rang."],
        ["No sooner… than", "No sooner had we arrived than it started to rain."],
        ["At no time / Under no circumstances", "Under no circumstances should you open this door."],
      ],
      examples: [
        { en: "If there is no auxiliary, use do/does/did: Little did he know what was waiting for him." },
      ],
    },
    {
      title: "Only + inversion",
      en: "After only + time expression, only when, only if, only by, only after at the start, the inversion comes in the main clause.",
      examples: [
        { en: "Only then did I realise my mistake." },
        { en: "Only when you’ve finished can you go home." },
        { en: "Only by working hard will you succeed." },
        { en: "Not until later did she understand." },
        { en: "No inversion when only refers to the subject: Only Tom knew the answer." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the correct auxiliary and subject." },
      items: [
        { prompt: "Never ___ ___ seen such a terrible film. (I)", blanks: [["have", "had"], ["I"]] },
        { prompt: "Rarely ___ ___ go to the cinema these days. (we)", blanks: [["do"], ["we"]] },
        { prompt: "Not only ___ ___ late, but he also forgot the tickets. (he)", blanks: [["was"], ["he"]] },
        { prompt: "Hardly ___ ___ left when it started to rain. (we)", blanks: [["had"], ["we"]] },
        { prompt: "Under no circumstances ___ ___ leave the building. (you)", blanks: [["should", "must"], ["you"]] },
        { prompt: "Only then ___ ___ understand what had happened. (I)", blanks: [["did"], ["I"]] },
        { prompt: "No sooner ___ ___ arrived than the meeting started. (she)", blanks: [["had"], ["she"]] },
        { prompt: "Little ___ ___ know that he was being watched. (he)", blanks: [["did"], ["he"]] },
        { prompt: "Only when the rain stopped ___ ___ go outside. (we)", blanks: [["could", "did"], ["we"]] },
        { prompt: "Seldom ___ ___ seen such talent. (I)", blanks: [["have", "had"], ["I"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "Never ___ so embarrassed in my life.", options: ["I have been", "have I been", "I been have", "been I have"], answer: 1 },
        { prompt: "Not only ___ the exam, but she got the highest mark.", options: ["she passed", "did she pass", "passed she", "she did pass"], answer: 1 },
        { prompt: "Hardly ___ the house when it began to snow.", options: ["I had left", "had I left", "I left", "left I"], answer: 1 },
        { prompt: "Only by practising every day ___ improve.", options: ["you will", "will you", "you can will", "can will you"], answer: 1 },
        { prompt: "Little ___ that she would become famous.", options: ["she knew", "did she know", "knew she", "she did know"], answer: 1 },
        { prompt: "Under no circumstances ___ the door.", options: ["you should open", "should you open", "open you should", "you open"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "Never I have seen such a mess.", answers: ["Never have I seen such a mess."] },
        { prompt: "Not only she is clever, but she is also kind.", answers: ["Not only is she clever, but she is also kind."] },
        { prompt: "Hardly I had arrived when he called.", answers: ["Hardly had I arrived when he called."] },
        { prompt: "Only then I realised the truth.", answers: ["Only then did I realise the truth."] },
        { prompt: "Rarely he goes out at night.", answers: ["Rarely does he go out at night."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite beginning with the word(s) in brackets." },
      items: [
        { prompt: "I have never heard such nonsense. (Never)", answers: ["Never have I heard such nonsense."] },
        { prompt: "She sings well and she also dances well. (Not only)", answers: ["Not only does she sing well, but she also dances well."] },
        { prompt: "As soon as I got home, the phone rang. (No sooner)", answers: ["No sooner had I got home than the phone rang."] },
        { prompt: "You must not tell anyone under any circumstances. (Under no circumstances)", answers: ["Under no circumstances must you tell anyone.", "Under no circumstances should you tell anyone."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["Never", "have", "I", "felt", "so happy."] },
        { words: ["Rarely", "do", "we", "see", "him now."] },
        { words: ["Only", "then", "did", "she", "understand."] },
        { words: ["Little", "did", "they", "know", "the truth."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["No sooner had the film started", "than the power went off."],
        ["Not only did he lose his job,", "but his wife also left him."],
        ["Under no circumstances", "should you give your password to anyone."],
        ["Only when I saw her face", "did I understand how upset she was."],
        ["Seldom have I met", "such a generous person."],
      ],
    },
  ],
})
