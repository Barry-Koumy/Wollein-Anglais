import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 37,
  title: "Modal verbs in reported speech",
  summary: { en: "Use modal verbs in reported speech: will → would, can → could, may → might, must → must / had to; and modals that do not change." },
  lesson: [
    {
      title: "Changes to modals",
      en: "After a past reporting verb, will, can, may and shall usually change to would, could, might and should. Must can stay the same or change to had to (for obligation).",
      table: [
        ["Direct", "Reported"],
        ["“I’ll be there.”", "She said she would be there."],
        ["“I can help.”", "He said he could help."],
        ["“It may rain.”", "They said it might rain."],
        ["“Shall I open the window?”", "He asked if he should open the window."],
        ["“You must wear a helmet.”", "She said I must / had to wear a helmet."],
      ],
      examples: [
      ],
    },
    {
      title: "Modals that don’t change",
      en: "Would, could, should, might, ought to, and modal + have + past participle do not change in reported speech. Must for deduction does not change to had to.",
      examples: [
        { en: "“I would love to come.” → She said she would love to come." },
        { en: "“You should rest.” → The doctor said I should rest." },
        { en: "“It might be true.” → He said it might be true." },
        { en: "“He must be tired.” → She said he must be tired. (deduction)" },
        { en: "“I could have won.” → He said he could have won." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete the reported sentences." },
      items: [
        { prompt: "“I can speak four languages.” → She said she ___ speak four languages.", blanks: [["could"]] },
        { prompt: "“We will meet you at six.” → They said they ___ meet us at six.", blanks: [["would"]] },
        { prompt: "“It may snow tonight.” → The forecast said it ___ snow.", blanks: [["might"]] },
        { prompt: "“You must sign here.” → The clerk said I ___ sign there.", blanks: [["had to", "must"]] },
        { prompt: "“Shall I call a taxi?” → He asked if he ___ call a taxi.", blanks: [["should"]] },
        { prompt: "“You should apologise.” → She said I ___ apologise.", blanks: [["should"]] },
        { prompt: "“I might be late.” → He said he ___ be late.", blanks: [["might"]] },
        { prompt: "“He must be at home — his car’s outside.” → She said he ___ be at home.", blanks: [["must"]] },
        { prompt: "“I would help if I could.” → He said he ___ help if he could.", blanks: [["would"]] },
        { prompt: "“You ought to see a dentist.” → She said I ___ see a dentist.", blanks: [["ought to", "should"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "“I can’t come.” She said she ___ come.", options: ["can’t", "couldn’t", "can", "won’t"], answer: 1 },
        { prompt: "“I’ll phone you.” He promised he ___ me.", options: ["will phone", "would phone", "phoned", "phones"], answer: 1 },
        { prompt: "“You must be hungry.” She said I ___ hungry.", options: ["had to be", "must be", "must have", "have to be"], answer: 1 },
        { prompt: "“We might go out.” They said they ___ go out.", options: ["may", "might", "might to", "will"], answer: 1 },
        { prompt: "“Can I borrow your pen?” He asked if he ___ borrow my pen.", options: ["can", "could", "may to", "will"], answer: 1 },
        { prompt: "“You should have told me.” She said I ___ told her.", options: ["should", "should have", "shall have", "have should"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "She said she can come tomorrow. (said last week)", answers: ["She said she could come the next day.", "She said she could come the following day."] },
        { prompt: "He said he will help us. (said yesterday; he didn’t help)", answers: ["He said he would help us."] },
        { prompt: "She said I must to be more careful.", answers: ["She said I must be more careful.", "She said I had to be more careful."] },
        { prompt: "He asked if he shall bring anything.", answers: ["He asked if he should bring anything."] },
        { prompt: "They said it mights rain.", answers: ["They said it might rain."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Report the sentences." },
      items: [
        { prompt: "“I can fix your computer,” he said.", answers: ["He said he could fix my computer."] },
        { prompt: "“We will be late,” they said.", answers: ["They said they would be late."] },
        { prompt: "“You must hand in your work on Friday,” the teacher told us.", answers: ["The teacher told us we had to hand in our work on Friday.", "The teacher told us we must hand in our work on Friday."] },
        { prompt: "“It may be dangerous,” she said.", answers: ["She said it might be dangerous."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["He", "said", "he", "could", "help."] },
        { words: ["She", "said", "it", "might", "rain."] },
        { words: ["They", "said", "we", "had", "to leave."] },
        { words: ["He", "asked", "if", "he", "should wait."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the direct speech with the reported speech." },
      pairs: [
        ["“I’ll come.”", "He said he would come."],
        ["“I can come.”", "He said he could come."],
        ["“I may come.”", "He said he might come."],
        ["“Shall I come?”", "He asked if he should come."],
        ["“I must leave.”", "He said he had to leave."],
      ],
    },
  ],
})
