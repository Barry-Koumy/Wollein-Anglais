import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 47,
  title: "Reported speech (1): he said that…",
  summary: { en: "Report what people said with said (that)… and move the verb back into the past when the situation has changed." },
  lesson: [
    {
      title: "Reported speech: the basic pattern",
      en: "When we report what somebody said, we often use said / told somebody + (that) + clause. The verb usually moves one step back into the past.",
      table: [
        ["Direct speech", "Reported speech"],
        ["“I am tired.”", "She said (that) she was tired."],
        ["“I’m working.”", "He said he was working."],
        ["“I’ve lost my key.”", "She said she had lost her key."],
        ["“I saw him.”", "He said he had seen him. / he saw him."],
        ["“I will help.”", "She said she would help."],
        ["“I can swim.”", "He said he could swim."],
      ],
      examples: [
        { en: "Tom said that he was leaving." },
        { en: "She told me that she didn’t like her job." },
      ],
    },
    {
      title: "Changes of pronouns, places and times",
      en: "Pronouns and time or place words often change, depending on the situation.",
      table: [
        ["Direct", "Reported"],
        ["today / tonight", "that day / that night"],
        ["tomorrow", "the next day / the following day"],
        ["yesterday", "the day before / the previous day"],
        ["here / this", "there / that"],
      ],
      examples: [
        { en: "“I’ll see you tomorrow,” said Ann. → Ann said she would see me the next day." },
        { en: "Say and tell: say something (to somebody); tell somebody something. He told me… (not He said me…)" },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete the reported speech." },
      items: [
        { prompt: "“I’m hungry.” → She said she ___ hungry.", blanks: [["was"]] },
        { prompt: "“I live in Rome.” → He said he ___ in Rome.", blanks: [["lived"]] },
        { prompt: "“We’re having a party.” → They said they ___ a party.", blanks: [["were having"]] },
        { prompt: "“I’ve finished.” → She said she ___ finished.", blanks: [["had"]] },
        { prompt: "“I will call you.” → He said he ___ call me.", blanks: [["would"]] },
        { prompt: "“I can’t come.” → She said she ___ come.", blanks: [["couldn’t", "could not", "couldn't"]] },
        { prompt: "“I don’t know.” → He said he ___ know.", blanks: [["didn’t", "did not", "didn't"]] },
        { prompt: "“I saw the film.” → She said she ___ the film.", blanks: [["had seen", "saw"]] },
        { prompt: "“We may be late.” → They said they ___ be late.", blanks: [["might"]] },
        { prompt: "“I’ll do it tomorrow.” → He said he would do it the ___ day.", blanks: [["next", "following"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "She ___ me she was busy.", options: ["said", "told", "say", "talked"], answer: 1 },
        { prompt: "He ___ that he would come.", options: ["told", "said", "told me that to", "says me"], answer: 1 },
        { prompt: "“I’m leaving today.” → She said she was leaving ___.", options: ["today", "that day", "yesterday", "the day before"], answer: 1 },
        { prompt: "“I’ve been ill.” → He said he ___ ill.", options: ["has been", "had been", "is", "will be"], answer: 1 },
        { prompt: "“I’ll help you.” → She said she ___ help me.", options: ["will", "would", "can", "shall"], answer: 1 },
        { prompt: "“I saw her yesterday.” → He said he had seen her ___.", options: ["yesterday", "the day before", "tomorrow", "the next day"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "She said me that she was tired.", answers: ["She told me that she was tired.", "She said that she was tired.", "She told me she was tired."] },
        { prompt: "He told that he lived in London.", answers: ["He said that he lived in London.", "He told me that he lived in London."] },
        { prompt: "“I can drive.” → She said she can drive yesterday, but she lied.", answers: ["She said she could drive yesterday, but she lied."] },
        { prompt: "They said they will come, but they didn’t.", answers: ["They said they would come, but they didn’t."] },
        { prompt: "He told to me that he was a doctor.", answers: ["He told me that he was a doctor.", "He told me he was a doctor."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Report what these people said, starting with the words given." },
      items: [
        { prompt: "“I’m very busy.” (Sam said…)", answers: ["Sam said he was very busy.", "Sam said that he was very busy."] },
        { prompt: "“We’ve bought a new car.” (They said…)", answers: ["They said they had bought a new car.", "They said that they had bought a new car."] },
        { prompt: "“I won’t be late.” (Lisa said…)", answers: ["Lisa said she wouldn’t be late.", "Lisa said that she wouldn’t be late.", "Lisa said she would not be late."] },
        { prompt: "“I don’t like coffee.” (He told me…)", answers: ["He told me he didn’t like coffee.", "He told me that he didn’t like coffee."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She", "told", "me", "she", "was", "pregnant."] },
        { words: ["He", "said", "that", "he", "had", "lost his job."] },
        { words: ["They", "said", "they", "would", "call back."] },
        { words: ["I", "told", "him", "I", "was", "sorry."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the direct speech with the reported speech." },
      pairs: [
        ["“I’m tired.”", "She said she was tired."],
        ["“I’ve been to Paris.”", "She said she had been to Paris."],
        ["“I’ll be there.”", "She said she would be there."],
        ["“I can’t swim.”", "She said she couldn’t swim."],
        ["“I must go.”", "She said she had to go."],
      ],
    },
  ],
})
