import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 24,
  title: "Using the passive: focus, style and agent",
  summary: { en: "Choose the passive to change focus, keep the topic, avoid an unknown or obvious agent, or sound formal; decide when to include by + agent." },
  lesson: [
    {
      title: "Why use the passive?",
      en: "We use the passive when the action or the person/thing affected is more important than who does it, when the agent is unknown or obvious, or to sound impersonal in formal and scientific writing.",
      examples: [
        { en: "My bike has been stolen. (agent unknown)" },
        { en: "The suspect was arrested last night. (obviously by the police)" },
        { en: "The samples were heated to 100°C. (scientific report)" },
        { en: "Mistakes were made. (impersonal — avoids blame)" },
      ],
    },
    {
      title: "Information flow and the agent",
      en: "In English we usually start a sentence with known information and end it with new information. The passive can help keep the topic at the start. We include by + agent when it is new or important information.",
      table: [
        ["Active (new info at start)", "Passive (topic kept, agent at end)"],
        ["Leonardo da Vinci painted the Mona Lisa.", "The Mona Lisa is in the Louvre. It was painted by Leonardo da Vinci."],
        ["A dog attacked the postman.", "The postman was attacked by a dog."],
      ],
      examples: [
        { en: "We don’t include vague agents: by someone, by people." },
      ],
    },
    {
      title: "Get-passive",
      en: "In informal English, get + past participle is often used for unplanned or unwelcome events, or for things that happen to people.",
      examples: [
        { en: "He got injured playing football." },
        { en: "Our car got stolen last night." },
        { en: "She got promoted last month." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with the active or passive form of the verb in brackets." },
      items: [
        { prompt: "My grandmother ___ (bear) in 1940.", blanks: [["was born"]] },
        { prompt: "The first telephone ___ (invent) by Alexander Graham Bell.", blanks: [["was invented"]] },
        { prompt: "The thief ___ (catch) and taken to the police station.", blanks: [["was caught"]] },
        { prompt: "Penicillin ___ (discover) by Alexander Fleming in 1928.", blanks: [["was discovered"]] },
        { prompt: "Dozens of people ___ (injure) in the accident.", blanks: [["were injured", "have been injured"]] },
        { prompt: "Shakespeare ___ (write) “Romeo and Juliet”.", blanks: [["wrote"]] },
        { prompt: "He ___ (get / sack) for being late every day.", blanks: [["got sacked"]] },
        { prompt: "The water ___ (heat) until it boils.", blanks: [["is heated"]] },
        { prompt: "This castle ___ (build) in the 12th century.", blanks: [["was built"]] },
        { prompt: "The new manager ___ (start) work on Monday.", blanks: [["starts", "will start", "is starting"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the more natural continuation." },
      items: [
        { prompt: "I love this song. ___", options: ["A famous band wrote it in 1975.", "It was written in 1975 by a famous band.", "1975 wrote it a famous band.", "A famous band was written it in 1975."], answer: 1 },
        { prompt: "Here’s the report. ___", options: ["The marketing team prepared it.", "It was prepared by the marketing team.", "The marketing team was prepared it.", "It prepared the marketing team."], answer: 1 },
        { prompt: "___ last night. Nobody knows who did it.", options: ["Someone broke the window", "The window was broken", "The window broke someone", "The window was breaking"], answer: 1 },
        { prompt: "The patient ___ yesterday.", options: ["operated", "was operated on", "was operated", "operated on"], answer: 1 },
        { prompt: "He ___ in a fight last week.", options: ["got hurting", "got hurt", "was hurting", "got hurted"], answer: 1 },
        { prompt: "English ___ in many countries.", options: ["speaks", "is spoken", "is speaking", "spoken"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "The window was broken by someone last night. (vague agent)", answers: ["The window was broken last night."] },
        { prompt: "My bag was stole on the train.", answers: ["My bag was stolen on the train."] },
        { prompt: "The suspect was arrested by the police yesterday. (obvious agent)", answers: ["The suspect was arrested yesterday."] },
        { prompt: "She got promote last year.", answers: ["She got promoted last year."] },
        { prompt: "The museum is visiting by millions of people every year.", answers: ["The museum is visited by millions of people every year."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite in the passive, including the agent only if it is important." },
      items: [
        { prompt: "A falling tree killed two people.", answers: ["Two people were killed by a falling tree."] },
        { prompt: "Somebody has cleaned the office.", answers: ["The office has been cleaned."] },
        { prompt: "J.K. Rowling wrote the Harry Potter books.", answers: ["The Harry Potter books were written by J.K. Rowling."] },
        { prompt: "People grow coffee in Brazil.", answers: ["Coffee is grown in Brazil."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["The", "car", "got", "damaged", "in the storm."] },
        { words: ["This", "bridge", "was", "designed", "by a woman."] },
        { words: ["The", "samples", "were", "tested", "in a laboratory."] },
        { words: ["Mistakes", "were", "made", "by", "the management."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The Eiffel Tower was designed", "by Gustave Eiffel’s company."],
        ["The results will be announced", "at the end of the week."],
        ["He got stopped", "by the police for speeding."],
        ["The mixture is then stirred", "for five minutes."],
        ["The suspect was released", "without charge."],
      ],
    },
  ],
})
