import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'C',
  number: 25,
  title: "Reporting with passives: it is believed that…",
  summary: { en: "Report beliefs and opinions with passive structures: it is believed that…, he is said to be…, she is thought to have…." },
  lesson: [
    {
      title: "It + passive + that-clause",
      en: "With reporting verbs such as believe, consider, expect, know, report, say, think, understand, we can use it + passive + that-clause. This is common in news and formal writing.",
      examples: [
        { en: "It is said that the house is haunted." },
        { en: "It is believed that the fire started in the kitchen." },
        { en: "It was reported that thousands of people had been evacuated." },
        { en: "It is expected that the minister will resign." },
      ],
    },
    {
      title: "Subject + passive + to-infinitive",
      en: "We can also make the person or thing the subject: subject + passive + to-infinitive. For present situations use to + infinitive; for ongoing actions to be + -ing; for past events to have + past participle.",
      table: [
        ["Time", "Structure"],
        ["present state", "He is said to be very rich."],
        ["action in progress", "She is thought to be working abroad."],
        ["past event", "The thieves are believed to have escaped by car."],
      ],
      examples: [
        { en: "With there: There are thought to be over 100 people trapped." },
        { en: "Some verbs are only used in one pattern: It is assumed that… (rarely He is assumed to…); He is rumoured to be… (rarely It is rumoured that…)." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete using the verb in brackets in a passive reporting structure." },
      items: [
        { prompt: "The singer ___ (say) to be planning a new tour.", blanks: [["is said"]] },
        { prompt: "It ___ (believe) that the painting is a fake.", blanks: [["is believed"]] },
        { prompt: "The prisoner ___ (think) to have escaped through the window.", blanks: [["is thought"]] },
        { prompt: "It ___ (report) yesterday that the company was in trouble.", blanks: [["was reported"]] },
        { prompt: "She is known ___ (be) an excellent teacher.", blanks: [["to be"]] },
        { prompt: "The ship is believed ___ (sink) in 1850.", blanks: [["to have sunk"]] },
        { prompt: "There ___ (think) to be more than 500 species of bird on the island.", blanks: [["are thought"]] },
        { prompt: "The minister is expected ___ (announce) new measures tomorrow.", blanks: [["to announce"]] },
        { prompt: "The fire is thought ___ (start) in the kitchen.", blanks: [["to have started"]] },
        { prompt: "He is reported ___ (live) in South America at the moment.", blanks: [["to be living"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "The castle is said ___ by a ghost.", options: ["to haunt", "to be haunted", "being haunted", "that it is haunted"], answer: 1 },
        { prompt: "It ___ that he left the country.", options: ["is believed to", "is believed", "believes", "is believing"], answer: 1 },
        { prompt: "The robbers are thought ___ the country.", options: ["to leave", "to have left", "having left", "to be left"], answer: 1 },
        { prompt: "Over 50 people ___ to have been injured.", options: ["are reporting", "are reported", "report", "reported that"], answer: 1 },
        { prompt: "She is believed ___ on a new novel.", options: ["to work it", "to be working", "working", "to have work"], answer: 1 },
        { prompt: "It ___ that prices will rise.", options: ["expects", "is expected", "is expecting", "expected to"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "He is said that he is very rich.", answers: ["He is said to be very rich.", "It is said that he is very rich."] },
        { prompt: "It is believed the minister to resign.", answers: ["It is believed that the minister will resign.", "The minister is believed to be resigning."] },
        { prompt: "The thief is thought to escape last night.", answers: ["The thief is thought to have escaped last night."] },
        { prompt: "There is believed to be many problems.", answers: ["There are believed to be many problems."] },
        { prompt: "She is known being a great cook.", answers: ["She is known to be a great cook."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Rewrite using the structure given." },
      items: [
        { prompt: "People say that he is a genius. (He is said…)", answers: ["He is said to be a genius."] },
        { prompt: "People believe that the plane crashed into the sea. (The plane is believed…)", answers: ["The plane is believed to have crashed into the sea."] },
        { prompt: "Everyone knows that she speaks five languages. (It is known…)", answers: ["It is known that she speaks five languages."] },
        { prompt: "Reporters think the actor is getting married. (The actor is thought…)", answers: ["The actor is thought to be getting married."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["It", "is", "thought", "that", "he lied."] },
        { words: ["She", "is", "said", "to", "be very kind."] },
        { words: ["They", "are", "believed", "to", "have left."] },
        { words: ["There", "are", "thought", "to be", "many victims."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["The president is expected", "to arrive tomorrow."],
        ["It is widely believed", "that the economy will recover."],
        ["The ancient city is thought", "to have been destroyed by an earthquake."],
        ["The suspect is said", "to be hiding in the mountains."],
        ["It has been reported", "that the airport will close."],
      ],
    },
  ],
})
