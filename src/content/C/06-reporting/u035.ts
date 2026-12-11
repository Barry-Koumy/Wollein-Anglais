import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 35,
  title: "Tense choice in reporting",
  summary: { en: "Choose tenses in reported speech: back-shifting, and when it is optional or unnecessary (facts still true, present reporting verb)." },
  lesson: [
    {
      title: "Back-shifting after a past reporting verb",
      en: "When the reporting verb is in the past, we usually move the tense of the original words back: present → past, present perfect / past → past perfect, will → would.",
      table: [
        ["Original words", "Reported"],
        ["“I work in a bank.”", "She said she worked in a bank."],
        ["“I’ve lost my keys.”", "He said he had lost his keys."],
        ["“I saw the film.”", "She said she had seen the film. / she saw the film."],
        ["“We’ll be late.”", "They said they would be late."],
      ],
      examples: [
        { en: "Time and place words also change: today → that day, tomorrow → the next day, here → there." },
      ],
    },
    {
      title: "When back-shifting is not necessary",
      en: "If the situation is still true at the time of reporting, or is a general fact, we can keep the original tense. With a present reporting verb (says, has said), there is no back-shift.",
      examples: [
        { en: "She told me she lives in Madrid. (She still lives there.)" },
        { en: "The teacher said that the sun is a star. (general truth)" },
        { en: "Tom says he’s going to be late." },
        { en: "The past simple often stays the same, especially in speech: He said he saw her last week." },
        { en: "Modals could, would, should, might, ought to do not change." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete the reported sentences, using back-shifting where necessary." },
      items: [
        { prompt: "“I’m hungry.” → She said she ___ hungry.", blanks: [["was"]] },
        { prompt: "“We have finished.” → They said they ___ finished.", blanks: [["had"]] },
        { prompt: "“I will help you.” → He said he ___ help me.", blanks: [["would"]] },
        { prompt: "“I can’t swim.” → She said she ___ swim.", blanks: [["couldn’t", "could not"]] },
        { prompt: "“I’m leaving tomorrow.” → He said he was leaving the ___ day.", blanks: [["next", "following"]] },
        { prompt: "“I saw him yesterday.” → She said she ___ seen him the day before.", blanks: [["had"]] },
        { prompt: "“Water boils at 100°C.” → The teacher said that water ___ at 100°C.", blanks: [["boils", "boiled"]] },
        { prompt: "“I might be late.” → He said he ___ be late.", blanks: [["might"]] },
        { prompt: "“I’m working on a new project.” → She says she ___ working on a new project.", blanks: [["is", "’s"]] },
        { prompt: "“We are going to move.” → They said they ___ going to move.", blanks: [["were"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "“I like pizza.” He said he ___ pizza.", options: ["likes it", "liked", "had liked it", "like"], answer: 1 },
        { prompt: "“I’ve been to Rome.” She said she ___ to Rome.", options: ["has been it", "had been", "was going", "is been"], answer: 1 },
        { prompt: "“I’ll phone you.” He said he ___ me.", options: ["will phone it", "would phone", "phones", "has phoned"], answer: 1 },
        { prompt: "“I live in Oslo.” (She still lives there.) She told me she ___ in Oslo.", options: ["is living there", "lives", "live", "lived it"], answer: 1 },
        { prompt: "“Come here!” → He told me to come ___.", options: ["here", "there", "this", "that place here"], answer: 1 },
        { prompt: "“I should go.” She said she ___ go.", options: ["should have", "should", "shall", "had should"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "She said she will come to the party. (said yesterday, party was last night)", answers: ["She said she would come to the party."] },
        { prompt: "He told me he has lost his job. (reported a year later)", answers: ["He told me he had lost his job."] },
        { prompt: "They said they are arriving tomorrow. (said last week)", answers: ["They said they were arriving the next day."] },
        { prompt: "She said me she was tired.", answers: ["She told me she was tired.", "She said she was tired."] },
        { prompt: "He said that he can drive. (said years ago; he can’t now)", answers: ["He said that he could drive."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Report the sentences using the verb in the past." },
      items: [
        { prompt: "“I’m meeting Tom today,” she said.", answers: ["She said she was meeting Tom that day."] },
        { prompt: "“We have never been to Asia,” they said.", answers: ["They said they had never been to Asia."] },
        { prompt: "“I’ll finish it tomorrow,” he said.", answers: ["He said he would finish it the next day.", "He said he would finish it the following day."] },
        { prompt: "“I bought this coat last week,” she said.", answers: ["She said she had bought that coat the week before.", "She said she had bought the coat the previous week."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["He", "said", "he", "had", "been ill."] },
        { words: ["She", "told", "me", "she", "would call."] },
        { words: ["They", "said", "they", "were", "tired."] },
        { words: ["He", "says", "he", "is", "coming."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the direct speech with the reported speech." },
      pairs: [
        ["“I can’t come.”", "She said she couldn’t come."],
        ["“I’ve finished.”", "She said she had finished."],
        ["“I’ll be there.”", "She said she would be there."],
        ["“I’m busy.”", "She said she was busy."],
        ["“I may be late.”", "She said she might be late."],
      ],
    },
  ],
})
