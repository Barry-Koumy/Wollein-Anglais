import { defineUnit } from '../../schema'

export default defineUnit({
  level: 'B',
  number: 48,
  title: "Reported speech (2): when to change the tense",
  summary: { en: "Learn when the tense does not need to change in reported speech, and how to report with say and tell correctly." },
  lesson: [
    {
      title: "When we don’t need to change the tense",
      en: "If the situation is still true now, we can keep the original tense. If the reporting verb is present (says, has said), the tense does not change.",
      examples: [
        { en: "“My brother lives in Canada.” → He said his brother lives in Canada. (He still does.)" },
        { en: "“The Earth is round.” → The teacher said the Earth is round." },
        { en: "Paul says he’s coming to the party. (present reporting verb)" },
        { en: "But if something was said and is no longer true, we must change it: “Ann is in hospital.” → (Later) You said Ann was in hospital, but she’s at home now!" },
      ],
    },
    {
      title: "Say and tell",
      en: "Tell must have a person object: tell somebody. Say does not need a person; if we include one we use to: say something to somebody. Common fixed phrases: tell the truth, tell a lie, tell a story, tell a joke, tell the time.",
      table: [
        ["say", "tell"],
        ["He said (that) he was tired.", "He told me (that) he was tired."],
        ["She said hello to me.", "She told me about her trip."],
        ["What did he say?", "What did he tell you?"],
      ],
      examples: [
        { en: "Tell somebody to do something reports an order: The doctor told me to rest." },
      ],
    },
  ],
  exercises: [
    {
      type: 'gap',
      instruction: { en: "Complete with say, said, tell or told." },
      items: [
        { prompt: "She ___ me she was going to be late.", blanks: [["told"]] },
        { prompt: "He ___ that he loved the film.", blanks: [["said"]] },
        { prompt: "Can you ___ me the time, please?", blanks: [["tell"]] },
        { prompt: "What did she ___ to you?", blanks: [["say"]] },
        { prompt: "I always ___ the truth.", blanks: [["tell"]] },
        { prompt: "They ___ goodbye and left.", blanks: [["said"]] },
        { prompt: "Don’t ___ anyone about this.", blanks: [["tell"]] },
        { prompt: "The children asked their grandmother to ___ them a story.", blanks: [["tell"]] },
        { prompt: "He ___ he was sorry.", blanks: [["said"]] },
        { prompt: "She ___ us to wait outside.", blanks: [["told"]] },
      ],
    },
    {
      type: 'choice',
      instruction: { en: "Choose the correct option." },
      items: [
        { prompt: "“Mark is in Spain.” (Mark is still there.) → She said Mark ___ in Spain.", options: ["is", "will be", "had", "be"], answer: 0 },
        { prompt: "He ___ he’s coming tonight.", options: ["tells", "says", "tell", "say"], answer: 1 },
        { prompt: "“I like jazz.” (I’m reporting this an hour later.) → She said she ___ jazz.", options: ["likes", "is liking", "had liked", "will like"], answer: 0 },
        { prompt: "She ___ a joke and everybody laughed.", options: ["said", "told", "spoke", "talked"], answer: 1 },
        { prompt: "You said the shop ___ open, but it’s closed!", options: ["is", "was", "had", "will"], answer: 1 },
        { prompt: "The teacher ___ us to be quiet.", options: ["said", "told", "said to", "talked"], answer: 1 },
      ],
    },
    {
      type: 'correct',
      instruction: { en: "Correct the mistake in each sentence." },
      items: [
        { prompt: "He said me a funny story.", answers: ["He told me a funny story."] },
        { prompt: "She told that she was happy.", answers: ["She said that she was happy.", "She said she was happy.", "She told me that she was happy."] },
        { prompt: "Can you say me where the station is?", answers: ["Can you tell me where the station is?"] },
        { prompt: "They said to me to wait.", answers: ["They told me to wait."] },
        { prompt: "He told hello to everyone.", answers: ["He said hello to everyone."] },
      ],
    },
    {
      type: 'transform',
      instruction: { en: "Report these orders and requests with told or asked + to-infinitive." },
      items: [
        { prompt: "“Sit down,” the teacher said to us.", answers: ["The teacher told us to sit down."] },
        { prompt: "“Please help me,” she said to him.", answers: ["She asked him to help her."] },
        { prompt: "“Don’t touch it,” he said to me.", answers: ["He told me not to touch it."] },
        { prompt: "“Please close the door,” Mum said to Tom.", answers: ["Mum asked Tom to close the door."] },
      ],
    },
    {
      type: 'order',
      instruction: { en: "Put the words in the correct order." },
      items: [
        { words: ["She", "told", "me", "not", "to", "worry."] },
        { words: ["He", "says", "he", "is", "feeling", "better."] },
        { words: ["Did", "you", "tell", "him", "the truth?"] },
        { words: ["They", "said", "goodbye", "to everyone."] },
      ],
    },
    {
      type: 'match',
      instruction: { en: "Match the sentence halves." },
      pairs: [
        ["She told us", "to switch off our phones."],
        ["He said", "that he was busy."],
        ["Please tell me", "the answer."],
        ["She said hello", "to me in the street."],
        ["Never tell", "a lie to your friends."],
      ],
    },
  ],
})
